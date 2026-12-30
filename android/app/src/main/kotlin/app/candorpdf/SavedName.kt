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
 */
class SavedName(private val context: Context, messenger: BinaryMessenger) {
    private val channel = MethodChannel(messenger, "saved_name")
    private val mainThread = Handler(Looper.getMainLooper())

    /** What the window for saving gave back last. Other windows can give something too, but never the same path. */
    private var last: Uri? = null

    init {
        channel.setMethodCallHandler { call, result ->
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

    fun close() = channel.setMethodCallHandler(null)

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
