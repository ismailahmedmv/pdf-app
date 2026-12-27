package io.github.ismailahmedmv.pdfapp

import android.app.Activity
import android.content.Intent
import android.content.IntentSender
import android.content.pm.PackageManager
import com.google.mlkit.vision.documentscanner.GmsDocumentScannerOptions
import com.google.mlkit.vision.documentscanner.GmsDocumentScanning
import com.google.mlkit.vision.documentscanner.GmsDocumentScanningResult
import io.flutter.plugin.common.BinaryMessenger
import io.flutter.plugin.common.MethodChannel

/**
 * Opens the document scanner of Google Play services and gives Dart a picture of each page.
 *
 * The scanner runs in Play services, with the camera permission and the downloads of Play services,
 * so this app needs neither. It leaves the pictures in this app's private cache. Dart deletes them.
 */
class PaperScanner(private val activity: Activity, messenger: BinaryMessenger) {
    private val channel = MethodChannel(messenger, "paper_scanner")
    private var waiting: MethodChannel.Result? = null

    /** Pages that nobody waited for, because the system had stopped the app while the scanner was open. */
    private var late = emptyList<String>()

    init {
        channel.setMethodCallHandler { call, result ->
            when (call.method) {
                "scan" -> scan(result)
                "late" -> {
                    val pictures = late
                    late = emptyList()
                    result.success(pictures)
                }
                else -> result.notImplemented()
            }
        }
    }

    fun close() {
        channel.setMethodCallHandler(null)
        waiting = null
    }

    private fun scan(result: MethodChannel.Result) {
        if (!hasPlayServices()) {
            result.error("no_play_services", null, null)
            return
        }
        val options = GmsDocumentScannerOptions.Builder()
            .setScannerMode(GmsDocumentScannerOptions.SCANNER_MODE_FULL)
            .setGalleryImportAllowed(false)
            .setResultFormats(GmsDocumentScannerOptions.RESULT_FORMAT_JPEG)
            .build()
        GmsDocumentScanning.getClient(options).getStartScanIntent(activity)
            .addOnSuccessListener { scanner -> open(scanner, result) }
            .addOnFailureListener { result.error("not_started", it.message, null) }
    }

    private fun open(scanner: IntentSender, result: MethodChannel.Result) {
        try {
            activity.startIntentSenderForResult(scanner, REQUEST_CODE, null, 0, 0, 0)
            waiting = result
        } catch (error: IntentSender.SendIntentException) {
            result.error("not_started", error.message, null)
        }
    }

    /** Returns false when the answer is for someone else. */
    fun receive(requestCode: Int, resultCode: Int, data: Intent?): Boolean {
        if (requestCode != REQUEST_CODE) return false
        val pages = if (resultCode == Activity.RESULT_OK) {
            GmsDocumentScanningResult.fromActivityResultIntent(data)?.pages.orEmpty()
        } else {
            emptyList() // The person turned back.
        }
        val pictures = pages.mapNotNull { it.imageUri.path }
        val result = waiting
        waiting = null
        if (result != null) {
            result.success(pictures)
        } else if (pictures.isNotEmpty()) {
            late = late + pictures
            // Dart may be listening already. Otherwise it asks when it is ready.
            channel.invokeMethod("late", null)
        }
        return true
    }

    private fun hasPlayServices(): Boolean = try {
        activity.packageManager.getApplicationInfo("com.google.android.gms", 0).enabled
    } catch (_: PackageManager.NameNotFoundException) {
        false
    }

    private companion object {
        const val REQUEST_CODE = 0x5CA7
    }
}
