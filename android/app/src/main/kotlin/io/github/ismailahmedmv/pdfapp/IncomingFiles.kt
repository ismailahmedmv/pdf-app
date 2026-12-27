package io.github.ismailahmedmv.pdfapp

import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.os.Parcelable
import android.provider.OpenableColumns
import io.flutter.plugin.common.BinaryMessenger
import io.flutter.plugin.common.MethodChannel
import java.io.File
import java.io.FileNotFoundException
import java.io.IOException
import java.io.InputStream
import java.util.UUID
import java.util.concurrent.Executors

/**
 * Copies PDFs from other apps into the private cache and keeps them until Dart asks for them.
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

    init {
        // Left behind if the app was stopped before Dart read them.
        worker.execute { folder.deleteRecursively() }
        channel.setMethodCallHandler { call, result ->
            if (call.method == "next") result.success(waiting.removeFirstOrNull()) else result.notImplemented()
        }
    }

    fun receive(intent: Intent) {
        val files = filesIn(intent) ?: return
        worker.execute {
            var room = MAX_SIZE
            val entries = files.mapIndexed { index, file ->
                val entry = copy(file, room) + ("more" to (index < files.lastIndex))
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

    private fun copy(uri: Uri, room: Long): Map<String, Any> {
        val name = nameOf(uri)
        val copy = File(folder, "${UUID.randomUUID()}.pdf")
        val problem = try {
            folder.mkdirs()
            open(uri).use { input -> copyPdf(input, copy, room) }
        } catch (_: Exception) { // The other app's file provider runs our request and can fail in any way.
            "unreadable"
        }
        if (problem == null) return mapOf("name" to name, "path" to copy.path, "temporary" to true)
        copy.delete()
        return mapOf("name" to name, "problem" to problem)
    }

    private fun open(uri: Uri): InputStream {
        if (uri.scheme == "file" && isOurOwn(File(uri.path.orEmpty()))) throw SecurityException("Private file")
        return context.contentResolver.openInputStream(uri) ?: throw FileNotFoundException()
    }

    /** Another app must not be able to make this one open its private files. */
    private fun isOurOwn(file: File): Boolean =
        file.canonicalFile.startsWith(File(context.applicationInfo.dataDir).canonicalFile)

    /**
     * Returns what is wrong with the file, or null when it is copied. Looks at its start first, so that nobody waits
     * until a film is copied that is not a PDF.
     */
    private fun copyPdf(input: InputStream, target: File, room: Long): String? {
        val start = ByteArray(1024)
        var total = 0L
        while (total < start.size) {
            val count = input.read(start, total.toInt(), start.size - total.toInt())
            if (count <= 0) break
            total += count
        }
        if (total == 0L) return "empty"
        if ("%PDF-" !in String(start, 0, total.toInt(), Charsets.ISO_8859_1)) return "notPdf"
        target.outputStream().use { output ->
            output.write(start, 0, total.toInt())
            val buffer = ByteArray(256 * 1024)
            while (true) {
                val count = input.read(buffer)
                if (count < 0) return null
                total += count
                if (total > room) return "tooBig"
                if (Thread.currentThread().isInterrupted) throw IOException("Closed")
                output.write(buffer, 0, count)
            }
        }
    }

    private fun nameOf(uri: Uri): String {
        val shownName = try {
            context.contentResolver.query(uri, arrayOf(OpenableColumns.DISPLAY_NAME), null, null, null)?.use {
                if (it.moveToFirst()) it.getString(0) else null
            }
        } catch (_: Exception) {
            null
        }
        return shownName ?: uri.lastPathSegment?.substringAfterLast('/') ?: ""
    }

    private companion object {
        /** For all files that come together. They are held in memory, and phones stop apps that use much more. */
        const val MAX_SIZE = 500L * 1024 * 1024
    }
}
