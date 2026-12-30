package app.candorpdf

import android.app.ActivityManager
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.os.Parcelable
import android.os.SystemClock
import io.flutter.plugin.common.BinaryMessenger
import io.flutter.plugin.common.MethodChannel
import java.io.File
import java.io.FileNotFoundException
import java.io.InputStream
import java.io.InterruptedIOException
import java.util.UUID
import java.util.concurrent.ExecutionException
import java.util.concurrent.Executors
import java.util.concurrent.FutureTask
import java.util.concurrent.TimeUnit
import java.util.concurrent.TimeoutException
import kotlin.concurrent.thread

/**
 * Copies PDFs and pictures from other apps into the private cache and keeps them until Dart asks for them. Also those
 * that the person has chosen for this app when nobody waited for them any more.
 *
 * Other files can come too, because many apps do not say what they send. Those are not copied, only reported. Dart
 * deletes each copy once it has read it. Everything except copying runs on the main thread.
 */
class IncomingFiles(private val context: Context, messenger: BinaryMessenger) {
    private val channel = MethodChannel(messenger, "incoming_files")
    private val mainThread = Handler(Looper.getMainLooper())
    private val worker = Executors.newSingleThreadExecutor()
    private val folder = File(context.cacheDir, "incoming")
    private val waiting = ArrayDeque<Map<String, Any>>()
    private var isClosed = false

    /** How many times files were handed over that are still being copied. */
    private var coming = 0

    init {
        // Left behind if the app was stopped before Dart read them.
        worker.execute { folder.deleteRecursively() }
        channel.setMethodCallHandler { call, result ->
            if (call.method == "next") result.success(next()) else result.notImplemented()
        }
    }

    /** Null when there is nothing. While files are still being copied Dart hears that instead, so that it can show it. */
    private fun next(): Map<String, Any>? =
        waiting.removeFirstOrNull() ?: if (coming > 0) mapOf("coming" to true) else null

    fun receive(intent: Intent) {
        filesIn(intent)?.let { copy(it) }
    }

    /**
     * Takes what the person has chosen in a window of the system when the app had been stopped behind it. [answer] has
     * nothing in it when they turned back.
     */
    fun receiveChosen(answer: Intent?) {
        val several = answer?.clipData?.let { list -> List(list.itemCount) { list.getItemAt(it).uri } }
        val files = several?.filterNotNull() ?: listOfNotNull(answer?.data)
        if (files.isNotEmpty()) copy(files, wereChosen = true)
    }

    private fun copy(files: List<Uri>, wereChosen: Boolean = false) {
        coming++
        channel.invokeMethod("available", null) // Dart asks for the next one then, and hears that it is coming.
        worker.execute {
            val roomForAll = roomInMemory()
            var room = roomForAll
            val entries = files.mapIndexed { index, file ->
                val entry = take(file, room, if (room < roomForAll) "tooMuch" else "tooBigForMemory") +
                    mapOf("more" to (index < files.lastIndex), "chosen" to wereChosen)
                room -= (entry["path"] as? String)?.let { File(it).length() } ?: 0
                entry
            }
            // An app can also send nothing but words.
            mainThread.post { deliver(entries.ifEmpty { listOf(mapOf("name" to "")) }) }
        }
    }

    fun close() {
        isClosed = true
        channel.setMethodCallHandler(null)
        worker.shutdownNow()
        waiting.forEach(::deleteCopy)
        waiting.clear()
    }

    private fun deliver(entries: List<Map<String, Any>>) {
        coming--
        if (isClosed) {
            entries.forEach(::deleteCopy)
            return
        }
        waiting.addAll(entries)
        channel.invokeMethod("available", null)
    }

    private fun deleteCopy(entry: Map<String, Any>) {
        (entry["path"] as? String)?.let { File(it).delete() }
    }

    /** Null when the intent is about something else, such as starting the app. */
    private fun filesIn(intent: Intent): List<Uri>? = try {
        when (intent.action) {
            Intent.ACTION_VIEW -> listOfNotNull(intent.data)
            Intent.ACTION_SEND -> listOfNotNull(sharedFile(intent))
            Intent.ACTION_SEND_MULTIPLE -> sharedFiles(intent)
            else -> null
        }
    } catch (_: RuntimeException) {
        emptyList() // Another app can put anything in an intent, including data that does not unpack.
    }

    // Android 13 has the new functions too, but there they fail for some files.

    private fun sharedFile(intent: Intent): Uri? =
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.UPSIDE_DOWN_CAKE) {
            intent.getParcelableExtra(Intent.EXTRA_STREAM, Uri::class.java)
        } else {
            @Suppress("DEPRECATION")
            intent.getParcelableExtra<Parcelable>(Intent.EXTRA_STREAM) as? Uri
        }

    private fun sharedFiles(intent: Intent): List<Uri> =
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.UPSIDE_DOWN_CAKE) {
            intent.getParcelableArrayListExtra(Intent.EXTRA_STREAM, Uri::class.java)
        } else {
            @Suppress("DEPRECATION")
            intent.getParcelableArrayListExtra<Parcelable>(Intent.EXTRA_STREAM)
        }.orEmpty().filterIsInstance<Uri>()

    /**
     * For all files that come together, because they are held in memory. Opening one takes four times its size for a
     * moment, and this makes that a third of what the phone has. Phones stop apps that use much more.
     */
    private fun roomInMemory(): Long {
        val memory = ActivityManager.MemoryInfo()
        context.getSystemService(ActivityManager::class.java).getMemoryInfo(memory)
        return minOf(memory.totalMem / 12, MAX_SIZE)
    }

    private fun take(uri: Uri, room: Long, whenOver: String): Map<String, Any> {
        val copying = Copying(uri, room, whenOver)
        val problem = copying.finish()
        if (problem == null) {
            return mapOf("name" to copying.name, "path" to copying.target.path, "temporary" to true)
        }
        copying.target.delete()
        return mapOf("name" to copying.name, "problem" to problem)
    }

    /**
     * One file that is being copied. The app that has the file answers every step, and can let any of them wait for
     * ever. So the steps have a thread of their own, which is left behind when nothing comes for too long.
     *
     * [whenOver] is the problem of a file that is larger than [room].
     */
    private inner class Copying(private val uri: Uri, private val room: Long, private val whenOver: String) {
        val target = File(folder, "${UUID.randomUUID()}")

        @Volatile
        var name = ""
            private set

        @Volatile
        private var input: InputStream? = null

        /** Until when to wait for the next step. */
        @Volatile
        private var patienceEnds = SystemClock.uptimeMillis() + PATIENCE

        /** Returns what is wrong with the file, or null when it is copied. */
        fun finish(): String? {
            val work = FutureTask { copy() }
            // A read that never ends must not keep the app running.
            thread(isDaemon = true, name = "Copy of a file") { work.run() }
            try {
                while (true) {
                    val patience = patienceEnds - SystemClock.uptimeMillis()
                    try {
                        // Looks again after a while, because the next step may have less patience.
                        return work.get(minOf(patience, PATIENCE), TimeUnit.MILLISECONDS)
                    } catch (_: TimeoutException) {
                        if (patience <= 0) break
                    }
                }
            } catch (_: ExecutionException) {
                // The other app's file provider runs our request and can fail in any way.
            } catch (_: InterruptedException) {
                Thread.currentThread().interrupt() // By [close]. The files after this one must not wait either.
            }
            work.cancel(true)
            try {
                input?.close() // Ends most reads that wait.
            } catch (_: Exception) {
                // Nobody needs it any more.
            }
            return "unreadable"
        }

        private fun copy(): String? {
            name = nameOf(uri)
            tellNews(PATIENCE_TO_OPEN)
            folder.mkdirs()
            return open(uri).use {
                input = it
                tellNews()
                copyFrom(it)
            }
        }

        /** Ends this thread when nobody waits for it any more. The next step may take as long as [patience]. */
        private fun tellNews(patience: Long = PATIENCE) {
            if (Thread.currentThread().isInterrupted) throw InterruptedIOException()
            patienceEnds = SystemClock.uptimeMillis() + patience
        }

        /** Looks at the start first, so that nobody waits until a film is copied that the app cannot use. */
        private fun copyFrom(input: InputStream): String? {
            val start = ByteArray(1024)
            var total = 0L
            while (total < start.size) {
                val count = input.read(start, total.toInt(), start.size - total.toInt())
                tellNews()
                if (count <= 0) break
                total += count
            }
            if (total == 0L) return "empty"
            val text = String(start, 0, total.toInt(), Charsets.ISO_8859_1)
            if ("%PDF-" !in text && !startsPicture(text)) return "notPdf"
            target.outputStream().use { output ->
                output.write(start, 0, total.toInt())
                val buffer = ByteArray(256 * 1024)
                while (true) {
                    val count = input.read(buffer)
                    tellNews()
                    if (count < 0) return null
                    total += count
                    if (total > room) return whenOver
                    output.write(buffer, 0, count)
                }
            }
        }
    }

    private fun open(uri: Uri): InputStream {
        if (uri.scheme == "file" && isOurOwn(File(uri.path.orEmpty()))) throw SecurityException("Private file")
        return context.contentResolver.openInputStream(uri) ?: throw FileNotFoundException()
    }

    /** Another app must not be able to make this one open its private files. */
    private fun isOurOwn(file: File): Boolean =
        file.canonicalFile.startsWith(File(context.applicationInfo.dataDir).canonicalFile)

    private fun nameOf(uri: Uri): String =
        context.shownNameOf(uri) ?: uri.lastPathSegment?.substringAfterLast('/') ?: ""

    /** The kinds of pictures that Android can read. Dart knows them the same way. */
    private fun startsPicture(text: String): Boolean =
        text.startsWith("\u00FF\u00D8\u00FF") || // JPEG
            text.startsWith("\u0089PNG") ||
            text.startsWith("GIF8") ||
            (text.startsWith("RIFF") && text.startsWith("WEBP", 8)) ||
            (text.startsWith("BM") && text.startsWith("\u0000\u0000\u0000\u0000", 6)) ||
            // Photos of newer phones. Films begin like them, but with other names here.
            (text.startsWith("ftyp", 4) && PHOTOS.any { text.startsWith(it, 8) })

    private companion object {
        /** Also on phones with much memory, because changing a file takes far more than opening it. */
        const val MAX_SIZE = 500L * 1024 * 1024

        /** How long to wait for the next piece of a file, in milliseconds. */
        const val PATIENCE = 30_000L

        /** Longer, because an app for files online may first download all of it. */
        const val PATIENCE_TO_OPEN = 5 * 60_000L

        val PHOTOS = listOf("heic", "heix", "heim", "heis", "hevc", "mif1", "msf1", "avif")
    }
}
