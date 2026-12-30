package app.candorpdf

import android.content.Intent
import android.os.Bundle
import io.flutter.embedding.android.FlutterActivity
import io.flutter.embedding.engine.FlutterEngine

class MainActivity : FlutterActivity() {
    private var incomingFiles: IncomingFiles? = null
    private var paperScanner: PaperScanner? = null
    private var savedName: SavedName? = null
    private var iconShortcuts: IconShortcuts? = null

    /** The windows of the system for choosing and saving that are open: their numbers and what they are for. */
    private val windows = mutableMapOf<Int, String>()

    /** The same, of an activity that the system has stopped. Nobody waits for the answers to those. */
    private val lostWindows = mutableMapOf<Int, String>()

    override fun configureFlutterEngine(flutterEngine: FlutterEngine) {
        super.configureFlutterEngine(flutterEngine)
        incomingFiles = IncomingFiles(this, flutterEngine.dartExecutor.binaryMessenger)
        paperScanner = PaperScanner(this, flutterEngine.dartExecutor.binaryMessenger)
        savedName = SavedName(this, flutterEngine.dartExecutor.binaryMessenger)
        iconShortcuts = IconShortcuts(this, flutterEngine.dartExecutor.binaryMessenger)
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        savedInstanceState?.getBundle(WINDOWS)?.let { kept ->
            for (number in kept.keySet()) lostWindows[number.toInt()] = kept.getString(number).orEmpty()
        }
        // Coming back from the recent apps list repeats the old intent.
        val isRepeat = intent.flags and Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY != 0
        if (savedInstanceState == null && !isRepeat) receive(intent)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        receive(intent)
    }

    private fun receive(intent: Intent) {
        incomingFiles?.receive(intent)
        iconShortcuts?.receive(intent)
    }

    override fun startActivityForResult(intent: Intent, requestCode: Int, options: Bundle?) {
        super.startActivityForResult(intent, requestCode, options)
        val action = intent.action
        if (action == Intent.ACTION_OPEN_DOCUMENT || action == Intent.ACTION_CREATE_DOCUMENT) {
            windows[requestCode] = action
            lostWindows.remove(requestCode)
        }
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        // The system can stop the app twice before the person comes back.
        val kept = Bundle()
        for ((number, action) in lostWindows + windows) kept.putString("$number", action)
        outState.putBundle(WINDOWS, kept)
    }

    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        if (paperScanner?.receive(requestCode, resultCode, data) == true) return
        if (windows.remove(requestCode) == null) {
            when (lostWindows.remove(requestCode)) {
                Intent.ACTION_OPEN_DOCUMENT -> return incomingFiles?.receiveChosen(data) ?: Unit
                Intent.ACTION_CREATE_DOCUMENT -> return savedName?.takeBack(data?.data) ?: Unit
            }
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
        iconShortcuts?.close()
        iconShortcuts = null
        super.onDestroy()
    }

    private companion object {
        const val WINDOWS = "app.candorpdf.windows"
    }
}
