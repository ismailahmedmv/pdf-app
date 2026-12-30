package app.candorpdf

import android.content.Intent
import android.os.Bundle
import io.flutter.embedding.android.FlutterActivity
import io.flutter.embedding.engine.FlutterEngine

class MainActivity : FlutterActivity() {
    private var incomingFiles: IncomingFiles? = null
    private var paperScanner: PaperScanner? = null
    private var savedName: SavedName? = null

    override fun configureFlutterEngine(flutterEngine: FlutterEngine) {
        super.configureFlutterEngine(flutterEngine)
        incomingFiles = IncomingFiles(this, flutterEngine.dartExecutor.binaryMessenger)
        paperScanner = PaperScanner(this, flutterEngine.dartExecutor.binaryMessenger)
        savedName = SavedName(this, flutterEngine.dartExecutor.binaryMessenger)
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        // Coming back from the recent apps list repeats the old intent.
        val isRepeat = intent.flags and Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY != 0
        if (savedInstanceState == null && !isRepeat) incomingFiles?.receive(intent)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        incomingFiles?.receive(intent)
    }

    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        if (paperScanner?.receive(requestCode, resultCode, data) == true) return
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
}
