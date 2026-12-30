package app.candorpdf

import android.content.Context
import android.content.Intent
import android.content.pm.ShortcutInfo
import android.content.pm.ShortcutManager
import android.graphics.drawable.Icon
import android.os.Build
import io.flutter.plugin.common.BinaryMessenger
import io.flutter.plugin.common.MethodChannel

/**
 * The shortcuts that show when the person holds the icon of the app, from Android 7.1 on.
 *
 * Dart names them, because the app can be in another language than the device. That is why they are not in the manifest,
 * and also because Android closes the whole app before it starts a shortcut from there.
 */
class IconShortcuts(private val context: Context, messenger: BinaryMessenger) {
    private val channel = MethodChannel(messenger, "icon_shortcuts")

    /** What the person has chosen and Dart has not asked for yet. */
    private var chosen: String? = null

    init {
        channel.setMethodCallHandler { call, result ->
            when (call.method) {
                "name" -> {
                    name(call.arguments<List<List<String>>>().orEmpty())
                    result.success(null)
                }
                "chosen" -> {
                    val shortcut = chosen
                    chosen = null
                    result.success(shortcut)
                }
                else -> result.notImplemented()
            }
        }
    }

    /** Any app can send this. It does no more than a tap on a button of the home screen. */
    fun receive(intent: Intent) {
        val action = intent.action ?: return
        if (!action.startsWith(ACTION)) return
        chosen = action.removePrefix(ACTION)
        // Dart may be listening already. Otherwise it asks when it is ready.
        channel.invokeMethod("chosen", null)
    }

    fun close() = channel.setMethodCallHandler(null)

    /** [names] has the id and the name of each, in the order in which they are shown. */
    private fun name(names: List<List<String>>) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.N_MR1) return
        val shortcuts = names.mapIndexedNotNull { rank, (id, name) ->
            val picture = pictures[id] ?: return@mapIndexedNotNull null
            ShortcutInfo.Builder(context, id)
                .setShortLabel(name)
                .setIcon(Icon.createWithResource(context, picture))
                .setIntent(Intent(ACTION + id).setClass(context, MainActivity::class.java))
                .setRank(rank)
                .build()
        }
        try {
            context.getSystemService(ShortcutManager::class.java)?.dynamicShortcuts = shortcuts
        } catch (_: RuntimeException) {
            // Some phones have none, or allow fewer. The app works without them.
        }
    }

    private companion object {
        const val ACTION = "app.candorpdf.shortcut."
        val pictures = mapOf(
            "scan" to R.drawable.shortcut_scan,
            "open" to R.drawable.shortcut_open,
            "sign" to R.drawable.shortcut_sign,
        )
    }
}
