package app.candorpdf

import android.content.Intent
import android.os.Bundle
import io.flutter.embedding.android.FlutterActivity
import io.flutter.embedding.engine.FlutterEngine

class MainActivity : FlutterActivity() {
    private var incomingFiles: IncomingFiles? = null
    private var paperScanner: PaperScanner? = null
    private var savedName: SavedName? = null

    /** The number of the window for saving while it is open. */
    private var saving: Int? = null

    /** The same, of an activity that the system has stopped. Nobody waits for the answer to that one. */
    private var lostSaving: Int? = null

    override fun configureFlutterEngine(flutterEngine: FlutterEngine) {
        super.configureFlutterEngine(flutterEngine)
        incomingFiles = IncomingFiles(this, flutterEngine.dartExecutor.binaryMessenger)
        paperScanner = PaperScanner(this, flutterEngine.dartExecutor.binaryMessenger)
        savedName = SavedName(this, flutterEngine.dartExecutor.binaryMessenger)
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        lostSaving = savedInstanceState?.getInt(SAVING, -1)?.takeIf { it >= 0 }
        // Coming back from the recent apps list repeats the old intent.
        val isRepeat = intent.flags and Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY != 0
        if (savedInstanceState == null && !isRepeat) incomingFiles?.receive(intent)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        incomingFiles?.receive(intent)
    }

    override fun startActivityForResult(intent: Intent, requestCode: Int, options: Bundle?) {
        super.startActivityForResult(intent, requestCode, options)
        if (intent.action == Intent.ACTION_CREATE_DOCUMENT) saving = requestCode
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        // The system can stop the app twice before the person comes back.
        (saving ?: lostSaving)?.let { outState.putInt(SAVING, it) }
    }

    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        if (paperScanner?.receive(requestCode, resultCode, data) == true) return
        if (requestCode == saving) {
            saving = null
        } else if (requestCode == lostSaving) {
            lostSaving = null
            savedName?.takeBack(data?.data)
            return
        }
        savedName?.remember(data)
        super.onActivityResult(requestCode, resultCode, data)
    }

    override fun onDestroy() {
        incomingFiles?.close()
        incomingFiles = null
        paperScanner?.close()
        paperScanner = null
        savedName?.close()
        savedName = null
        super.onDestroy()
    }

    private companion object {
        const val SAVING = "app.candorpdf.saving"
    }
}
