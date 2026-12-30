package app.candorpdf

import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Handler
import android.os.Looper
import android.provider.DocumentsContract
import android.provider.OpenableColumns
import io.flutter.plugin.common.BinaryMessenger
import io.flutter.plugin.common.MethodChannel
import kotlin.concurrent.thread

/**
 * Tells Dart what the person called a file in the system's window for saving.
 *
 * The package that opens this window gives only a part of the file's address, which has no name in it for many places.
 *
 * Also tells which files the person wanted to save when the system had stopped the app behind the window. What should
 * go in them is gone, or is kept as unfinished work.
 */
class SavedName(private val context: Context, messenger: BinaryMessenger) {
    private val channel = MethodChannel(messenger, "saved_name")
    private val mainThread = Handler(Looper.getMainLooper())

    /** What the window for saving gave back last. Other windows can give something too, but never the same path. */
    private var last: Uri? = null

    /** The names of files that were not saved. Empty when nobody says the name. */
    private var lost = emptyList<String>()
    private var isClosed = false

    init {
        channel.setMethodCallHandler { call, result ->
            if (call.method == "lost") {
                val names = lost
                lost = emptyList()
                return@setMethodCallHandler result.success(names)
            }
            if (call.method != "nameOf") return@setMethodCallHandler result.notImplemented()
            val file = (call.arguments as? String)?.let(::fileAt)
                ?: return@setMethodCallHandler result.success(null)
            // The app that has the file answers, and can take as long as it wants. Dart does not wait for that.
            thread(isDaemon = true, name = "Name of a file") {
                val name = context.shownNameOf(file)
                mainThread.post { result.success(name) }
            }
        }
    }

    fun remember(data: Intent?) {
        last = data?.data ?: last
    }

    /** The window has made an empty [file], or found one that is to be replaced. The person has turned back without one. */
    fun takeBack(file: Uri?) {
        if (file == null) return
        thread(isDaemon = true, name = "Taking back a file") {
            val name = context.shownNameOf(file).orEmpty()
            context.deleteIfEmpty(file)
            mainThread.post {
                if (isClosed) return@post
                lost = lost + name
                // Dart may be listening already. Otherwise it asks when it is ready.
                channel.invokeMethod("lost", null)
            }
        }
    }

    fun close() {
        isClosed = true
        channel.setMethodCallHandler(null)
    }

    /** The package may have given the file another name since, and then its address is a new one. */
    private fun fileAt(path: String): Uri? {
        val last = last ?: return null
        if (last.path == path) return last
        val start = "/document/"
        val authority = last.authority
        if (authority == null || !path.startsWith(start)) return null
        return DocumentsContract.buildDocumentUri(authority, path.removePrefix(start))
    }
}

/** The name that the app with the file shows for it. Null when it says none. */
fun Context.shownNameOf(uri: Uri): String? = try {
    contentResolver.query(uri, arrayOf(OpenableColumns.DISPLAY_NAME), null, null, null)?.use {
        if (it.moveToFirst()) it.getString(0) else null
    }
} catch (_: Exception) {
    null // The other app runs this request and can fail in any way.
}

/**
 * Leaves a file alone when something is in it, or may be: the person can have chosen an old file to replace. An app for
 * files online that has no connection may hand over nothing of it, but still knows its size.
 */
private fun Context.deleteIfEmpty(file: Uri) {
    try {
        val size = contentResolver.query(file, arrayOf(OpenableColumns.SIZE), null, null, null)?.use {
            if (it.moveToFirst() && !it.isNull(0)) it.getLong(0) else null
        }
        val hasNothing = contentResolver.openInputStream(file)?.use { it.read() < 0 }
        if (size == 0L && hasNothing == true) DocumentsContract.deleteDocument(contentResolver, file)
    } catch (_: Exception) {
        // The app that has the file can fail in any way. Then the empty file stays.
    }
}
