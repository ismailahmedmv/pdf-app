package io.github.ismailahmedmv.pdfapp

import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.Handler
import android.os.Looper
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
 * Dart deletes each copy once it has read it. Everything except copying runs on the main thread.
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
        val uri = pdfIn(intent) ?: return
        worker.execute {
            val entry = copy(uri)
            mainThread.post { deliver(entry) }
        }
    }

    fun close() {
        isClosed = true
        channel.setMethodCallHandler(null)
        worker.shutdownNow()
        waiting.forEach(::deleteCopy)
        waiting.clear()
    }

    private fun deliver(entry: Map<String, Any>) {
        if (isClosed) {
            deleteCopy(entry)
            return
        }
        waiting.addLast(entry)
        channel.invokeMethod("available", null)
    }

    private fun deleteCopy(entry: Map<String, Any>) {
        (entry["path"] as? String)?.let { File(it).delete() }
    }

    private fun pdfIn(intent: Intent): Uri? = try {
        when (intent.action) {
            Intent.ACTION_VIEW -> intent.data
            Intent.ACTION_SEND -> sharedStream(intent)
            else -> null
        }
    } catch (_: RuntimeException) {
        null // Another app can put anything in an intent, including data that does not unpack.
    }

    private fun sharedStream(intent: Intent): Uri? =
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            intent.getParcelableExtra(Intent.EXTRA_STREAM, Uri::class.java)
        } else {
            @Suppress("DEPRECATION")
            intent.getParcelableExtra(Intent.EXTRA_STREAM)
        }

    private fun copy(uri: Uri): Map<String, Any> {
        val name = nameOf(uri)
        val copy = File(folder, "${UUID.randomUUID()}.pdf")
        return try {
            folder.mkdirs()
            open(uri).use { input -> copyWithLimit(input, copy) }
            mapOf("name" to name, "path" to copy.path, "temporary" to true)
        } catch (_: Exception) { // The other app's file provider runs our request and can fail in any way.
            copy.delete()
            mapOf("name" to name)
        }
    }

    private fun open(uri: Uri): InputStream {
        if (uri.scheme == "file" && isOurOwn(File(uri.path.orEmpty()))) throw SecurityException("Private file")
        return context.contentResolver.openInputStream(uri) ?: throw FileNotFoundException()
    }

    /** Another app must not be able to make this one open its private files. */
    private fun isOurOwn(file: File): Boolean =
        file.canonicalFile.startsWith(File(context.applicationInfo.dataDir).canonicalFile)

    private fun copyWithLimit(input: InputStream, target: File) {
        target.outputStream().use { output ->
            val buffer = ByteArray(256 * 1024)
            var total = 0L
            while (true) {
                val count = input.read(buffer)
                if (count < 0) return
                total += count
                if (total > MAX_FILE_SIZE) throw IOException("Too big")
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
        /** The whole file is held in memory while it is open, and phones stop apps that use much more. */
        const val MAX_FILE_SIZE = 500L * 1024 * 1024
    }
}
