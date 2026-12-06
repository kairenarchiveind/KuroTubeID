package com.kurotube.app

import android.Manifest
import android.annotation.SuppressLint
import android.app.PictureInPictureParams
import android.content.BroadcastReceiver
import android.content.ContentValues
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.pm.ActivityInfo
import android.content.pm.PackageManager
import android.content.res.AssetFileDescriptor
import android.content.res.Configuration
import android.database.ContentObserver
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Rect
import android.hardware.Sensor
import android.hardware.SensorEvent
import android.hardware.SensorEventListener
import android.hardware.SensorManager
import android.media.AudioAttributes
import android.media.AudioFocusRequest
import android.media.AudioManager
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Environment
import android.os.Handler
import android.os.Looper
import android.os.StatFs
import android.provider.MediaStore
import android.provider.Settings
import androidx.core.app.NotificationManagerCompat
import android.speech.RecognitionListener
import android.speech.RecognizerIntent
import android.speech.SpeechRecognizer
import android.speech.tts.TextToSpeech
import android.util.Base64
import android.util.Log
import android.util.Rational
import android.view.KeyEvent
import android.view.PixelCopy
import android.view.View
import android.view.ViewGroup
import android.view.WindowManager
import android.webkit.ConsoleMessage
import android.webkit.GeolocationPermissions
import android.webkit.JavascriptInterface
import android.webkit.PermissionRequest
import android.webkit.RenderProcessGoneDetail
import android.webkit.ServiceWorkerClient
import android.webkit.ServiceWorkerController
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import androidx.activity.SystemBarStyle
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.ComposeView
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.ViewCompositionStrategy
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.core.content.ContextCompat
import androidx.core.content.edit
import androidx.core.graphics.Insets
import androidx.core.graphics.createBitmap
import androidx.core.graphics.drawable.toDrawable
import androidx.core.graphics.toColorInt
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.lifecycle.lifecycleScope
import com.kurotube.app.ui.theme.MyApplicationTheme
import java.io.ByteArrayInputStream
import java.io.ByteArrayOutputStream
import java.io.File
import java.io.FileOutputStream
import java.io.FilterInputStream
import java.io.InputStream
import java.util.Locale
import java.util.concurrent.Executors
import kotlin.coroutines.resume
import kotlin.math.sqrt
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.suspendCancellableCoroutine
import org.json.JSONObject

internal fun resolveDeviceMusicVolumeRatio(context: Context, audioManager: AudioManager): Float {
  return try {
    val current = audioManager.getStreamVolume(AudioManager.STREAM_MUSIC)
    val max = audioManager.getStreamMaxVolume(AudioManager.STREAM_MUSIC)
    if (current <= 0) return 0f
    val baseRatio = if (max > 0) (current.toFloat() / max.toFloat()).coerceIn(0f, 2.0f) else 1.0f
    if (baseRatio > 1.0f || current < max) {
      return baseRatio
    }

    // When STREAM_MUSIC is at 100% (current >= max), inspect safe OEM/system volume boost flags
    val resolver = context.contentResolver
    val levelKeys = listOf(
      "volume_boost_level",
      "audio_boost_level",
      "music_volume_boost",
      "media_volume_boost",
      "volume_boost",
      "extra_volume",
      "speaker_boost",
      "sound_boost"
    )
    for (key in levelKeys) {
      val sysVal = try { Settings.System.getInt(resolver, key, -1) } catch (_: Throwable) { -1 }
      val globVal = if (sysVal < 0) try { Settings.Global.getInt(resolver, key, -1) } catch (_: Throwable) { -1 } else sysVal
      val v = if (globVal >= 0) globVal else try { Settings.Secure.getInt(resolver, key, -1) } catch (_: Throwable) { -1 }
      if (v in 101..200) {
        return (v.toFloat() / 100f).coerceIn(1.0f, 2.0f)
      }
      if (v in 2..100) {
        return (1.0f + (v.toFloat() / 100f)).coerceIn(1.0f, 2.0f)
      }
      if (v == 1) {
        return 2.0f
      }
    }

    val params = try {
      audioManager.getParameters("volume_boost;extra_volume;speaker_boost").lowercase(Locale.US)
    } catch (_: Throwable) {
      ""
    }
    if (
      params.contains("volume_boost=1") ||
      params.contains("volume_boost=on") ||
      params.contains("volume_boost=true") ||
      params.contains("extra_volume=1") ||
      params.contains("speaker_boost=1")
    ) {
      return 2.0f
    }

    baseRatio
  } catch (_: Exception) {
    1.0f
  }
}

class VolumeBridge(
  private val appContext: Context,
  private val getWebView: () -> WebView?
) {
  private val audioManager = appContext.getSystemService(Context.AUDIO_SERVICE) as AudioManager

  @JavascriptInterface
  fun getVolume(): Float {
    return resolveDeviceMusicVolumeRatio(appContext, audioManager)
  }

  @JavascriptInterface
  fun setVolume(ratio: Float) {
    try {
      val clampedRatio = ratio.coerceIn(0f, 2.0f)
      val max = audioManager.getStreamMaxVolume(AudioManager.STREAM_MUSIC)
      val streamRatio = clampedRatio.coerceIn(0f, 1.0f)
      val target = (streamRatio * max).toInt()
      audioManager.setStreamVolume(AudioManager.STREAM_MUSIC, target, AudioManager.FLAG_SHOW_UI)
      val finalRatio = if (clampedRatio > 1.0f && max > 0 && target >= max) {
        clampedRatio
      } else {
        resolveDeviceMusicVolumeRatio(appContext, audioManager)
      }
      getWebView()?.post {
        getWebView()?.evaluateJavascript(
          "window.onDeviceVolumeChange && window.onDeviceVolumeChange($finalRatio);",
          null
        )
      }
    } catch (_: Exception) {}
  }

  @JavascriptInterface
  fun isAvailable(): Boolean = true
}

class PermissionBridge(private val activity: MainActivity) {
  @JavascriptInterface
  fun requestOfficialPermissions() {
    activity.runOnUiThread {
      activity.requestOfficialAndroidPermissions()
    }
  }

  @JavascriptInterface
  fun requestCameraPermission() {
    activity.runOnUiThread {
      activity.requestCameraPermission()
    }
  }

  @JavascriptInterface
  fun requestMicrophonePermission() {
    activity.runOnUiThread {
      activity.requestMicrophonePermission()
    }
  }

  @JavascriptInterface
  fun requestStoragePermission() {
    activity.runOnUiThread {
      activity.requestStoragePermission()
    }
  }

  @JavascriptInterface
  fun requestAllFilesAccess() {
    activity.runOnUiThread {
      activity.requestAllFilesAccessPermission()
    }
  }

  @JavascriptInterface
  fun requestPhonePermission() {
    activity.runOnUiThread {
      activity.requestPhonePermission()
    }
  }

  @JavascriptInterface
  fun requestContactsPermission() {
    activity.runOnUiThread {
      activity.requestContactsPermission()
    }
  }

  @JavascriptInterface
  fun requestNotificationPermission() {
    activity.runOnUiThread {
      activity.requestNotificationPermission()
    }
  }

  @JavascriptInterface
  fun requestLocationPermission() {
    activity.runOnUiThread {
      activity.requestLocationPermission()
    }
  }

  @JavascriptInterface
  fun requestCalendarPermission() {
    activity.runOnUiThread {
      activity.requestCalendarPermission()
    }
  }

  @JavascriptInterface
  fun requestSensorsPermission() {
    activity.runOnUiThread {
      activity.requestSensorsPermission()
    }
  }

  @JavascriptInterface
  fun openAppSettings(): Boolean {
    return try {
      val intent = Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS).apply {
        data = Uri.fromParts("package", activity.packageName, null)
        flags = Intent.FLAG_ACTIVITY_NEW_TASK
      }
      activity.startActivity(intent)
      true
    } catch (e: Exception) {
      Log.e("KuroTube-Perm", "Error opening app settings", e)
      false
    }
  }

  @JavascriptInterface
  fun openNotificationSettings(): Boolean {
    return try {
      val intent = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
        Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).apply {
          putExtra(Settings.EXTRA_APP_PACKAGE, activity.packageName)
          flags = Intent.FLAG_ACTIVITY_NEW_TASK
        }
      } else {
        Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS).apply {
          data = Uri.fromParts("package", activity.packageName, null)
          flags = Intent.FLAG_ACTIVITY_NEW_TASK
        }
      }
      activity.startActivity(intent)
      true
    } catch (e: Exception) {
      Log.e("KuroTube-Perm", "Error opening notification settings", e)
      openAppSettings()
    }
  }

  @JavascriptInterface
  fun hasNotificationPermission(): Boolean {
    return activity.hasNotificationPermissionCompat()
  }

  @JavascriptInterface
  fun getStorageSummaryJson(): String {
    return try {
      val dataDir = Environment.getDataDirectory()
      val intStat = StatFs(dataDir.path)
      val intTotal = intStat.totalBytes
      val intFree = intStat.availableBytes

      var hasSd = false
      var sdTotal = 0L
      var sdFree = 0L
      val extDirs = activity.getExternalFilesDirs(null)
      for (dir in extDirs) {
        if (dir != null && Environment.isExternalStorageRemovable(dir)) {
          val sdStat = StatFs(dir.path)
          hasSd = true
          sdTotal = sdStat.totalBytes
          sdFree = sdStat.availableBytes
          break
        }
      }
      """{"internalTotalBytes":$intTotal,"internalFreeBytes":$intFree,"hasSdCard":$hasSd,"sdTotalBytes":$sdTotal,"sdFreeBytes":$sdFree}"""
    } catch (_: Exception) {
      """{"internalTotalBytes":0,"internalFreeBytes":0,"hasSdCard":false,"sdTotalBytes":0,"sdFreeBytes":0}"""
    }
  }

  @JavascriptInterface
  fun hasCameraPermission(): Boolean = activity.hasCameraPermissionCompat()

  @JavascriptInterface
  fun hasAudioPermission(): Boolean = activity.hasAudioPermissionCompat()

  @JavascriptInterface
  fun hasStoragePermission(): Boolean = activity.hasStoragePermissionCompat()

  @JavascriptInterface
  fun hasAllFilesAccess(): Boolean = activity.hasAllFilesAccessCompat()

  @JavascriptInterface
  fun hasPhonePermission(): Boolean = activity.hasPhonePermissionCompat()

  @JavascriptInterface
  fun hasContactsPermission(): Boolean = activity.hasContactsPermissionCompat()

  @JavascriptInterface
  fun hasLocationPermission(): Boolean = activity.hasLocationPermissionCompat()

  @JavascriptInterface
  fun hasCalendarPermission(): Boolean = activity.hasCalendarPermissionCompat()

  @JavascriptInterface
  fun hasSensorsPermission(): Boolean = activity.hasSensorsPermissionCompat()

  @JavascriptInterface
  fun getPermissionStatusesJson(): String = activity.buildPermissionStatusesJson()

  @JavascriptInterface
  fun setAppLanguage(langTag: String?) {
    activity.updateAppLanguage(langTag)
  }

  @JavascriptInterface
  fun syncNativeStrings(json: String?) {
    activity.updateNativeEnStrings(json)
  }

  @JavascriptInterface
  fun syncNativeEnStrings(json: String?) {
    activity.updateNativeEnStrings(json)
  }

  @JavascriptInterface
  fun isAvailable(): Boolean = true
}

class TelemetryBridge(private val activity: MainActivity) {
  @JavascriptInterface
  fun getSensorTelemetryJson(): String = activity.buildSensorTelemetryJson()

  @JavascriptInterface
  fun isAvailable(): Boolean = true
}

class SplashBridge(
  private val activity: MainActivity,
  private val onReady: () -> Unit
) {
  @JavascriptInterface
  fun onSplashReady() {
    onReady()
  }

  @JavascriptInterface
  fun setFullScreen(fullScreen: Boolean) {
    activity.setImmersiveFullScreen(fullScreen)
  }

  @JavascriptInterface
  fun setScreenOrientation(landscape: Boolean) {
    activity.setPlayerOrientation(landscape)
  }

  @JavascriptInterface
  fun onIntroDone() {
    activity.onIntroFinished()
  }

  @JavascriptInterface
  fun hasNativeIntro(): Boolean = false

  @JavascriptInterface
  fun isNativeIntroDone(): Boolean = activity.isNativeIntroCompleted()

  @JavascriptInterface
  fun setOpeningBackground(colorHex: String?, fileName: String?) {
    activity.applyAndCacheOpeningBackground(colorHex, fileName)
  }

  @JavascriptInterface
  fun getCachedOpeningBackground(fileName: String?): String {
    return activity.getCachedOpeningBackgroundHex(fileName)
  }

  @JavascriptInterface
  fun requestIntroAudioFocus(): Boolean {
    return activity.requestIntroAudioFocus()
  }

  @JavascriptInterface
  fun abandonIntroAudioFocus() {
    activity.abandonIntroAudioFocus()
  }

  @JavascriptInterface
  fun isAvailable(): Boolean = true
}

class VoiceSearchBridge(private val activity: MainActivity) {
  @JavascriptInterface
  fun startListening(langTag: String?) {
    val resolved = langTag?.takeIf { it.isNotBlank() } ?: activity.getActiveLanguageTag()
    activity.requestVoiceSearch(resolved)
  }

  @JavascriptInterface
  fun stopListening() {
    activity.stopNativeVoiceSearch()
  }

  @JavascriptInterface
  fun isAvailable(): Boolean {
    return try {
      SpeechRecognizer.isRecognitionAvailable(activity)
    } catch (_: Exception) {
      false
    }
  }
}

class PlayerBridge(private val activity: MainActivity) {
  @JavascriptInterface
  fun enterPictureInPicture(aspectWidth: Int, aspectHeight: Int): Boolean {
    return activity.enterNativePip(aspectWidth, aspectHeight)
  }

  @JavascriptInterface
  fun saveScreenshotDataUrl(dataUrl: String?, fileName: String?): Boolean {
    return activity.saveScreenshotToGallery(dataUrl.orEmpty(), fileName.orEmpty())
  }

  @JavascriptInterface
  fun captureWebViewScreenshot(fileName: String?): Boolean {
    return activity.captureWebViewScreenshotToGallery(fileName.orEmpty())
  }

  @JavascriptInterface
  fun shareVideoLink(title: String?, url: String?): Boolean {
    return activity.shareTextLink(title.orEmpty(), url.orEmpty())
  }

  @JavascriptInterface
  fun speakTts(text: String?, langTag: String?, rate: Float): Boolean {
    return activity.speakNativeTts(text.orEmpty(), langTag.orEmpty(), rate)
  }

  @JavascriptInterface
  fun stopTts() {
    activity.stopNativeTts()
  }

  @JavascriptInterface
  fun setBackgroundPlayEnabled(enabled: Boolean) {
    activity.setBackgroundPlay(enabled)
  }

  @JavascriptInterface
  fun setExternalAutoPipEnabled(enabled: Boolean) {
    activity.setExternalAutoPip(enabled)
  }

  @JavascriptInterface
  fun setActivePlaybackState(playing: Boolean) {
    activity.setActivePlayback(playing)
  }

  @JavascriptInterface
  fun setScreenBrightness(ratio: Float) {
    activity.setWindowBrightness(ratio)
  }

  @JavascriptInterface
  fun getScreenBrightness(): Float {
    return activity.getWindowBrightness()
  }

  @JavascriptInterface
  fun isAvailable(): Boolean = true
}

internal class KuroTtsController(private val appContext: Context) {
  private var textToSpeech: TextToSpeech? = null
  private var isTtsReady = false
  private var pendingSpeak: Triple<String, String, Float>? = null

  fun speak(text: String, langTag: String, rate: Float) {
    val clean = text.trim()
    if (clean.isEmpty()) return
    if (textToSpeech == null) {
      pendingSpeak = Triple(clean, langTag, rate)
      textToSpeech = TextToSpeech(appContext) { status ->
        if (status == TextToSpeech.SUCCESS) {
          isTtsReady = true
          pendingSpeak?.let { (t, l, r) ->
            pendingSpeak = null
            speak(t, l, r)
          }
        }
      }
      return
    }
    if (!isTtsReady) {
      pendingSpeak = Triple(clean, langTag, rate)
      return
    }
    try {
      val locale = if (langTag.isNotBlank()) Locale.forLanguageTag(langTag) else Locale.US
      textToSpeech?.language = locale
      textToSpeech?.setSpeechRate(rate.coerceIn(0.5f, 2.5f))
      textToSpeech?.speak(clean, TextToSpeech.QUEUE_FLUSH, null, "kuro_dub_${System.currentTimeMillis()}")
    } catch (e: Exception) {
      Log.e("KuroTube-TTS", "TTS speak error", e)
    }
  }

  fun stop() {
    pendingSpeak = null
    try {
      textToSpeech?.stop()
    } catch (_: Exception) {}
  }

  fun shutdown() {
    pendingSpeak = null
    isTtsReady = false
    try {
      textToSpeech?.stop()
      textToSpeech?.shutdown()
    } catch (_: Exception) {}
    textToSpeech = null
  }
}

internal class KuroVoiceSearchController(
  private val activity: ComponentActivity,
  private val getLocalizedString: (String, Int) -> String,
  private val resolveBcp47Tag: (String?) -> String,
  private val dispatchJs: (String) -> Unit
) {
  private var speechRecognizer: SpeechRecognizer? = null
  private var lastRmsEmitMs: Long = 0L

  fun start(langTag: String) {
    try {
      lastRmsEmitMs = 0L
      speechRecognizer?.destroy()
      speechRecognizer = SpeechRecognizer.createSpeechRecognizer(activity).apply {
        setRecognitionListener(object : RecognitionListener {
          override fun onReadyForSpeech(params: Bundle?) {
            dispatchJs("window.onAndroidVoiceSearchState && window.onAndroidVoiceSearchState('listening');")
          }

          override fun onBeginningOfSpeech() {
            dispatchJs("window.onAndroidVoiceSearchState && window.onAndroidVoiceSearchState('speech_start');")
          }

          override fun onRmsChanged(rmsdB: Float) {
            val now = System.currentTimeMillis()
            if (now - lastRmsEmitMs < 50L) return
            lastRmsEmitMs = now
            val normalized = ((rmsdB + 2f) / 12f).coerceIn(0f, 1f)
            dispatchJs("window.onAndroidVoiceSearchRms && window.onAndroidVoiceSearchRms($normalized);")
          }

          override fun onBufferReceived(buffer: ByteArray?) {}
          override fun onEndOfSpeech() {}

          override fun onError(error: Int) {
            val (code, msg) = when (error) {
              SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS ->
                "permission_denied" to getLocalizedString("voicePermissionDenied", R.string.voice_permission_denied)
              SpeechRecognizer.ERROR_NO_MATCH ->
                "no_match" to getLocalizedString("voiceNoMatch", R.string.voice_no_match)
              SpeechRecognizer.ERROR_SPEECH_TIMEOUT ->
                "timeout" to getLocalizedString("voiceTimeout", R.string.voice_timeout)
              SpeechRecognizer.ERROR_AUDIO ->
                "audio_error" to getLocalizedString("voiceAudioError", R.string.voice_audio_error)
              SpeechRecognizer.ERROR_NETWORK, SpeechRecognizer.ERROR_NETWORK_TIMEOUT ->
                "network_error" to getLocalizedString("voiceNetworkError", R.string.voice_network_error)
              else ->
                "unknown" to getLocalizedString("voiceUnknownError", R.string.voice_unknown_error).replace("{error}", error.toString())
            }
            val quotedMsg = JSONObject.quote(msg)
            dispatchJs("window.onAndroidVoiceSearchError && window.onAndroidVoiceSearchError('$code', $quotedMsg);")
          }

          override fun onResults(results: Bundle?) {
            val matches = results?.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION)
            val text = matches?.firstOrNull()?.trim().orEmpty()
            val quoted = JSONObject.quote(text)
            dispatchJs("window.onAndroidVoiceSearchResult && window.onAndroidVoiceSearchResult($quoted, true);")
          }

          override fun onPartialResults(partialResults: Bundle?) {
            val matches = partialResults?.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION)
            val text = matches?.firstOrNull()?.trim().orEmpty()
            if (text.isNotEmpty()) {
              val quoted = JSONObject.quote(text)
              dispatchJs("window.onAndroidVoiceSearchResult && window.onAndroidVoiceSearchResult($quoted, false);")
            }
          }

          override fun onEvent(eventType: Int, params: Bundle?) {}
        })
      }

      val intent = Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).apply {
        putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
        putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true)
        putExtra(RecognizerIntent.EXTRA_LANGUAGE, resolveBcp47Tag(langTag))
        putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, activity.packageName)
      }
      speechRecognizer?.startListening(intent)
    } catch (e: Exception) {
      Log.e("KuroTube-Voice", "Failed starting SpeechRecognizer", e)
      val errMsg = getLocalizedString("voiceStartFailed", R.string.voice_start_failed)
      dispatchJs("window.onAndroidVoiceSearchError && window.onAndroidVoiceSearchError('unavailable', ${JSONObject.quote(errMsg)});")
    }
  }

  fun stop() {
    try {
      speechRecognizer?.stopListening()
    } catch (_: Exception) {}
    dispatchJs("window.onAndroidVoiceSearchState && window.onAndroidVoiceSearchState('stopped');")
  }

  fun destroy() {
    try {
      speechRecognizer?.destroy()
    } catch (e: Exception) {
      Log.e("KuroTube-Voice", "Error destroying speech recognizer", e)
    }
    speechRecognizer = null
  }
}

class MainActivity : ComponentActivity() {
  private var rootContainer: FrameLayout? = null
  private var webViewContainer: FrameLayout? = null
  private var overlayComposeView: ComposeView? = null
  private var webView: WebView? = null
  private var customView: View? = null
  private var customViewCallback: WebChromeClient.CustomViewCallback? = null
  private var volumeObserver: ContentObserver? = null
  private var volumeReceiver: BroadcastReceiver? = null
  private lateinit var voiceController: KuroVoiceSearchController
  private lateinit var ttsController: KuroTtsController
  private var backgroundPlayEnabled = false
  @Volatile private var externalAutoPipEnabled = true
  @Volatile private var activePlaybackPlaying = false
  private var pendingVoiceLanguage: String = "en"
  private var isRequesting = false
  private var isRequestingSensors = false
  private var pendingWebPermissionRequest: PermissionRequest? = null
  private var pendingGeolocationOrigin: String? = null
  private var pendingGeolocationCallback: GeolocationPermissions.Callback? = null
  private var sensorManager: SensorManager? = null
  private var activeSensorCount: Int = 0
  @Volatile private var lastMotionTimestampMs: Long = 0L
  @Volatile private var lastMotionDelta: Float = 0f
  private var lastAccelNorm: Float = SensorManager.GRAVITY_EARTH
  private var sensorListenerRegistered: Boolean = false

  private val sensorEventListener = object : SensorEventListener {
    override fun onSensorChanged(event: SensorEvent?) {
      if (event == null) return
      if (event.sensor.type == Sensor.TYPE_ACCELEROMETER && event.values.size >= 3) {
        val x = event.values[0]
        val y = event.values[1]
        val z = event.values[2]
        val norm = sqrt((x * x + y * y + z * z).toDouble()).toFloat()
        val delta = kotlin.math.abs(norm - lastAccelNorm)
        lastAccelNorm = norm
        if (delta > 0.75f) {
          lastMotionDelta = delta
          lastMotionTimestampMs = System.currentTimeMillis()
        }
      } else if (event.sensor.type == Sensor.TYPE_STEP_DETECTOR || event.sensor.type == Sensor.TYPE_STEP_COUNTER) {
        lastMotionDelta = 1.2f
        lastMotionTimestampMs = System.currentTimeMillis()
      }
    }

    override fun onAccuracyChanged(sensor: Sensor?, accuracy: Int) = Unit
  }

  private val isFullScreenState = mutableStateOf(false)
  private val isWebContentReadyState = mutableStateOf(false)
  private val isNativeIntroDoneState = mutableStateOf(false)
  private val webErrorState = mutableStateOf<String?>(null)
  private val appLanguageState = mutableStateOf("en")
  private val nativeEnStrings = mutableStateMapOf<String, String>()
  @Volatile private var lastNativeSyncMs: Long = 0L

  private var triedFileFallback = false
  private var crashCount = 0
  private var watchdogJob: Job? = null
  private var isSplashPlaying = true
  private var activeOpeningBgHex: String = "#00040C"
  private var activeOpeningBgInt: Int = "#00040C".toColorInt()
  private var introAudioFocusRequest: AudioFocusRequest? = null
  private val introAudioFocusListener = AudioManager.OnAudioFocusChangeListener { }

  internal fun normalizeLangTag(raw: String?): String {
    val clean = raw?.trim()?.lowercase(Locale.US)?.replace('_', '-').orEmpty()
    if (clean.isEmpty()) return "en"
    if (SUPPORTED_LANGS.contains(clean)) return clean
    if (clean == "in" || clean.startsWith("id-") || clean.startsWith("in-")) return "id"
    if (clean == "zh-cn" || clean == "zh-hans" || clean.startsWith("zh-")) return "zh"
    if (clean == "jp" || clean.startsWith("ja-")) return "ja"
    val base = clean.substringBefore('-')
    return if (SUPPORTED_LANGS.contains(base)) base else "en"
  }

  internal fun toBcp47Tag(langTag: String?): String {
    return when (normalizeLangTag(langTag)) {
      "id" -> "id-ID"
      "ar" -> "ar-SA"
      "es" -> "es-ES"
      "hi" -> "hi-IN"
      "ja" -> "ja-JP"
      "ko" -> "ko-KR"
      "nl" -> "nl-NL"
      "pt" -> "pt-BR"
      "ru" -> "ru-RU"
      "th" -> "th-TH"
      "zh" -> "zh-CN"
      else -> "en-US"
    }
  }

  private fun resolveInitialLanguageTagFromContext(ctx: Context): String {
    return try {
      val prefs = ctx.getSharedPreferences(PREFS_LANG, Context.MODE_PRIVATE)
      val saved = prefs.getString(KEY_APP_LANG, null)
      if (!saved.isNullOrBlank()) {
        normalizeLangTag(saved)
      } else {
        "en"
      }
    } catch (_: Exception) {
      "en"
    }
  }

  private fun resolveInitialLanguageTag(): String {
    return resolveInitialLanguageTagFromContext(this)
  }

  override fun attachBaseContext(newBase: Context) {
    val initialLang = resolveInitialLanguageTagFromContext(newBase)
    super.attachBaseContext(createLocalizedContext(newBase, initialLang))
  }

  internal fun createLocalizedContext(base: Context, langTag: String): Context {
    return try {
      val normalized = normalizeLangTag(langTag)
      val locale = when (normalized) {
        "zh" -> Locale.SIMPLIFIED_CHINESE
        "en" -> Locale.US
        else -> Locale.forLanguageTag(toBcp47Tag(normalized))
      }
      val config = Configuration(base.resources.configuration)
      config.setLocale(locale)
      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
        config.setLocales(android.os.LocaleList(locale))
      }
      base.createConfigurationContext(config)
    } catch (_: Exception) {
      base
    }
  }

  private fun localizedResources(): android.content.res.Resources {
    return createLocalizedContext(this, appLanguageState.value).resources
  }

  private fun loadCachedNativeEnStrings(expectedLang: String) {
    try {
      val prefs = getSharedPreferences(PREFS_NATIVE_I18N, Context.MODE_PRIVATE)
      val syncedLang = prefs.getString(KEY_NATIVE_LANG, "en")
      if (syncedLang != expectedLang) return
      val rawJson = prefs.getString(KEY_NATIVE_EN_JSON, null) ?: return
      val obj = JSONObject(rawJson)
      val keys = obj.keys()
      while (keys.hasNext()) {
        val k = keys.next()
        val v = obj.optString(k, "")
        if (v.isNotBlank()) {
          nativeEnStrings[k] = v
        }
      }
    } catch (_: Exception) {}
  }

  fun updateNativeEnStrings(rawJson: String?) {
    if (rawJson.isNullOrBlank()) return
    try {
      val obj = JSONObject(rawJson)
      lastNativeSyncMs = System.currentTimeMillis()
      getSharedPreferences(PREFS_NATIVE_I18N, Context.MODE_PRIVATE).edit {
        putString(KEY_NATIVE_EN_JSON, rawJson)
        putString(KEY_NATIVE_LANG, appLanguageState.value)
      }
      runOnUiThread {
        nativeEnStrings.clear()
        val keys = obj.keys()
        while (keys.hasNext()) {
          val k = keys.next()
          val v = obj.optString(k, "")
          if (v.isNotBlank()) {
            nativeEnStrings[k] = v
          }
        }
      }
    } catch (_: Exception) {}
  }

  internal fun nativeString(key: String, resId: Int): String {
    nativeEnStrings[key]?.takeIf { it.isNotBlank() }?.let { return it }
    return try {
      localizedResources().getString(resId)
    } catch (_: Exception) {
      getString(resId)
    }
  }

  fun getActiveLanguageTag(): String = appLanguageState.value

  fun updateAppLanguage(langTag: String?) {
    val resolved = normalizeLangTag(langTag)
    try {
      getSharedPreferences(PREFS_LANG, Context.MODE_PRIVATE).edit {
        putString(KEY_APP_LANG, resolved)
      }
      getSharedPreferences(PREFS_NATIVE_I18N, Context.MODE_PRIVATE).edit {
        putString(KEY_NATIVE_LANG, resolved)
      }
    } catch (_: Exception) {}
    runOnUiThread {
      if (appLanguageState.value != resolved) {
        if (System.currentTimeMillis() - lastNativeSyncMs > 1500L) {
          nativeEnStrings.clear()
        }
        appLanguageState.value = resolved
      }
      pendingVoiceLanguage = resolved
    }
  }

  fun isNativeIntroCompleted(): Boolean = isNativeIntroDoneState.value

  fun isWebContentReady(): Boolean = isWebContentReadyState.value

  fun getActiveOpeningBgHex(): String = activeOpeningBgHex

  private fun sanitizeNonBlackHex(rawHex: String?): String {
    val clean = rawHex?.trim()?.uppercase(Locale.US).orEmpty()
    if (!Regex("^#[0-9A-F]{6}$").matches(clean) || clean == "#000000") {
      return "#00040C"
    }
    return clean
  }

  fun getCachedOpeningBackgroundHex(fileName: String?): String {
    return try {
      val prefs = getSharedPreferences(PREFS_OPENING_BG, Context.MODE_PRIVATE)
      val perFile = if (!fileName.isNullOrBlank()) prefs.getString("bg_$fileName", null) else null
      val chosen = perFile ?: prefs.getString("bg_last", "#00040C")
      sanitizeNonBlackHex(chosen)
    } catch (_: Exception) {
      "#00040C"
    }
  }

  fun applyAndCacheOpeningBackground(colorHex: String?, fileName: String?) {
    val safeHex = sanitizeNonBlackHex(colorHex)
    val parsedColor = try {
      safeHex.toColorInt()
    } catch (_: Exception) {
      "#00040C".toColorInt()
    }
    try {
      val prefs = getSharedPreferences(PREFS_OPENING_BG, Context.MODE_PRIVATE)
      prefs.edit().apply {
        if (!fileName.isNullOrBlank()) {
          putString("bg_$fileName", safeHex)
        }
        putString("bg_last", safeHex)
        apply()
      }
    } catch (_: Exception) {}

    activeOpeningBgHex = safeHex
    activeOpeningBgInt = parsedColor
    runOnUiThread {
      applyNativeSystemColors(parsedColor)
    }
  }

  private fun applyNativeSystemColors(colorInt: Int) {
    try {
      window.setBackgroundDrawable(colorInt.toDrawable())
      window.decorView.setBackgroundColor(colorInt)
      @Suppress("DEPRECATION")
      window.statusBarColor = colorInt
      @Suppress("DEPRECATION")
      window.navigationBarColor = colorInt
      val controller = WindowCompat.getInsetsController(window, window.decorView)
      controller.isAppearanceLightStatusBars = false
      controller.isAppearanceLightNavigationBars = false
      rootContainer?.setBackgroundColor(colorInt)
      webViewContainer?.setBackgroundColor(colorInt)
      webView?.setBackgroundColor(colorInt)
    } catch (e: Exception) {
      Log.e("KuroTube-BG", "Failed applying native opening background", e)
    }
  }

  fun requestIntroAudioFocus(): Boolean {
    return try {
      val audioManager = getSystemService(Context.AUDIO_SERVICE) as AudioManager
      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
        val req = introAudioFocusRequest ?: AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN_TRANSIENT)
          .setAudioAttributes(
            AudioAttributes.Builder()
              .setUsage(AudioAttributes.USAGE_MEDIA)
              .setContentType(AudioAttributes.CONTENT_TYPE_MOVIE)
              .build()
          )
          .setOnAudioFocusChangeListener(introAudioFocusListener)
          .build()
          .also { introAudioFocusRequest = it }
        audioManager.requestAudioFocus(req) == AudioManager.AUDIOFOCUS_REQUEST_GRANTED
      } else {
        @Suppress("DEPRECATION")
        audioManager.requestAudioFocus(
          introAudioFocusListener,
          AudioManager.STREAM_MUSIC,
          AudioManager.AUDIOFOCUS_GAIN_TRANSIENT
        ) == AudioManager.AUDIOFOCUS_REQUEST_GRANTED
      }
    } catch (e: Exception) {
      Log.w("KuroTube-Audio", "Failed requesting intro audio focus", e)
      false
    }
  }

  fun abandonIntroAudioFocus() {
    try {
      val audioManager = getSystemService(Context.AUDIO_SERVICE) as AudioManager
      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
        introAudioFocusRequest?.let { audioManager.abandonAudioFocusRequest(it) }
      } else {
        @Suppress("DEPRECATION")
        audioManager.abandonAudioFocus(introAudioFocusListener)
      }
    } catch (_: Exception) {}
  }

  fun hasActiveCustomView(): Boolean = customView != null

  fun setImmersiveFullScreen(fullScreen: Boolean) {
    runOnUiThread {
      val changed = isFullScreenState.value != fullScreen
      if (changed) {
        isFullScreenState.value = fullScreen
      }
      if (fullScreen) {
        webViewContainer?.let { host ->
          if (host.paddingLeft != 0 || host.paddingTop != 0 || host.paddingRight != 0 || host.paddingBottom != 0) {
            host.setPadding(0, 0, 0, 0)
          }
          host.requestLayout()
        }
        webView?.let { wv ->
          wv.scrollTo(0, 0)
          wv.requestLayout()
        }
      }
      try {
        val windowInsetsController = WindowCompat.getInsetsController(window, window.decorView)
        if (fullScreen) {
          windowInsetsController.systemBarsBehavior =
            WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
          windowInsetsController.hide(WindowInsetsCompat.Type.systemBars())
        } else {
          windowInsetsController.show(WindowInsetsCompat.Type.systemBars())
        }
      } catch (e: Exception) {
        Log.e("KuroTube-Fullscreen", "Error toggling full screen: $fullScreen", e)
      }
      if (changed || fullScreen) {
        rootContainer?.let {
          ViewCompat.requestApplyInsets(it)
          it.requestLayout()
        }
        notifyWebViewportChanged(dispatchResizeOnDelayedPasses = true)
      }
    }
  }

  fun setPlayerOrientation(landscape: Boolean) {
    runOnUiThread {
      if (isInMultiWindowMode) return@runOnUiThread
      try {
        requestedOrientation = if (landscape) {
          ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE
        } else {
          ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED
        }
      } catch (e: Exception) {
        Log.e("KuroTube-Orientation", "Error setting orientation: $landscape", e)
      }
    }
  }

  fun setBackgroundPlay(enabled: Boolean) {
    backgroundPlayEnabled = enabled
  }

  fun setExternalAutoPip(enabled: Boolean) {
    externalAutoPipEnabled = enabled
    updatePictureInPictureParams()
  }

  fun setActivePlayback(playing: Boolean) {
    activePlaybackPlaying = playing
    updatePictureInPictureParams()
  }

  fun setWindowBrightness(ratio: Float) {
    runOnUiThread {
      try {
        val lp = window.attributes
        lp.screenBrightness = ratio.coerceIn(0.05f, 1.0f)
        window.attributes = lp
      } catch (e: Exception) {
        Log.e("KuroTube-Brightness", "Error setting brightness", e)
      }
    }
  }

  fun getWindowBrightness(): Float {
    return try {
      val b = window.attributes.screenBrightness
      if (b < 0f) 0.7f else b.coerceIn(0.05f, 1.0f)
    } catch (_: Exception) {
      0.7f
    }
  }

  private fun computePipSourceRectHint(): Rect {
    val rect = Rect()
    val wv = webView
    if (wv != null && wv.getGlobalVisibleRect(rect) && !rect.isEmpty) {
      return rect
    }
    return Rect(0, 0, 16, 9)
  }

  private fun computePipRational(aspectWidth: Int = 16, aspectHeight: Int = 9): Rational {
    val safeW = if (aspectWidth > 0) aspectWidth else 16
    val safeH = if (aspectHeight > 0) aspectHeight else 9
    val clampedRatio = (safeW.toFloat() / safeH.toFloat()).coerceIn(0.45f, 2.35f)
    return if (clampedRatio >= 1f) {
      Rational((clampedRatio * 100).toInt(), 100)
    } else {
      Rational(100, (100f / clampedRatio).toInt().coerceAtLeast(42))
    }
  }

  private fun updatePictureInPictureParams(aspectWidth: Int = 16, aspectHeight: Int = 9) {
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.S) return
    if (!packageManager.hasSystemFeature(PackageManager.FEATURE_PICTURE_IN_PICTURE)) return
    runOnUiThread {
      try {
        val builder = PictureInPictureParams.Builder()
          .setAspectRatio(computePipRational(aspectWidth, aspectHeight))
          .setSourceRectHint(computePipSourceRectHint())
          .setAutoEnterEnabled(externalAutoPipEnabled && activePlaybackPlaying && !isSplashPlaying)
        setPictureInPictureParams(builder.build())
      } catch (_: Throwable) {}
    }
  }

  fun enterNativePip(aspectWidth: Int, aspectHeight: Int): Boolean {
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return false
    if (!packageManager.hasSystemFeature(PackageManager.FEATURE_PICTURE_IN_PICTURE)) return false
    return try {
      val rational = computePipRational(aspectWidth, aspectHeight)
      runOnUiThread {
        try {
          val builder = PictureInPictureParams.Builder()
            .setAspectRatio(rational)
          if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            builder
              .setSourceRectHint(computePipSourceRectHint())
              .setAutoEnterEnabled(true)
          }
          enterPictureInPictureMode(builder.build())
        } catch (e: Exception) {
          Log.e("KuroTube-PiP", "Failed entering PiP mode", e)
        }
      }
      true
    } catch (e: Exception) {
      Log.e("KuroTube-PiP", "Error preparing PiP mode", e)
      false
    }
  }

  fun saveScreenshotToGallery(dataUrl: String, requestedName: String): Boolean {
    return try {
      val commaIdx = dataUrl.indexOf(',')
      val base64Part = if (commaIdx >= 0) dataUrl.substring(commaIdx + 1) else dataUrl
      val bytes = Base64.decode(base64Part, Base64.DEFAULT)
      savePngBytesToGallery(bytes, requestedName)
    } catch (e: Exception) {
      Log.e("KuroTube-Shot", "Failed saving screenshot", e)
      false
    }
  }

  private fun savePngBytesToGallery(bytes: ByteArray, requestedName: String): Boolean {
    return try {
      if (bytes.isEmpty()) return false
      val cleanName = requestedName.ifBlank { "kurotube_shot_${System.currentTimeMillis()}.png" }
        .replace(Regex("[^a-zA-Z0-9._-]"), "_")
      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
        val values = ContentValues().apply {
          put(MediaStore.Images.Media.DISPLAY_NAME, cleanName)
          put(MediaStore.Images.Media.MIME_TYPE, "image/png")
          put(MediaStore.Images.Media.RELATIVE_PATH, "${Environment.DIRECTORY_PICTURES}/KuroTube")
          put(MediaStore.Images.Media.IS_PENDING, 1)
        }
        val resolver = contentResolver
        val uri = resolver.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, values) ?: return false
        resolver.openOutputStream(uri)?.use { it.write(bytes) } ?: return false
        values.clear()
        values.put(MediaStore.Images.Media.IS_PENDING, 0)
        resolver.update(uri, values, null, null)
        true
      } else {
        val baseDir = getExternalFilesDir(Environment.DIRECTORY_PICTURES) ?: filesDir
        val targetDir = File(baseDir, "KuroTube").apply { mkdirs() }
        val outFile = File(targetDir, cleanName)
        FileOutputStream(outFile).use { it.write(bytes) }
        true
      }
    } catch (e: Exception) {
      Log.e("KuroTube-Shot", "Failed writing screenshot bytes", e)
      false
    }
  }

  fun captureWebViewScreenshotToGallery(requestedName: String): Boolean {
    val wv = webView ?: return false
    runOnUiThread {
      try {
        val w = wv.width
        val h = wv.height
        if (w <= 0 || h <= 0) return@runOnUiThread
        val bitmap = createBitmap(w, h)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
          val loc = IntArray(2)
          wv.getLocationInWindow(loc)
          val rect = Rect(loc[0], loc[1], loc[0] + w, loc[1] + h)
          PixelCopy.request(
            window,
            rect,
            bitmap,
            { copyResult ->
              if (copyResult == PixelCopy.SUCCESS) {
                Executors.newSingleThreadExecutor().execute {
                  try {
                    val out = ByteArrayOutputStream()
                    bitmap.compress(Bitmap.CompressFormat.PNG, 100, out)
                    savePngBytesToGallery(out.toByteArray(), requestedName)
                  } catch (e: Exception) {
                    Log.e("KuroTube-Shot", "Failed compressing PixelCopy bitmap", e)
                  } finally {
                    bitmap.recycle()
                  }
                }
              } else {
                bitmap.recycle()
              }
            },
            Handler(Looper.getMainLooper())
          )
        } else {
          val canvas = Canvas(bitmap)
          wv.draw(canvas)
          Executors.newSingleThreadExecutor().execute {
            try {
              val out = ByteArrayOutputStream()
              bitmap.compress(Bitmap.CompressFormat.PNG, 100, out)
              savePngBytesToGallery(out.toByteArray(), requestedName)
            } catch (e: Exception) {
              Log.e("KuroTube-Shot", "Failed saving fallback screenshot", e)
            } finally {
              bitmap.recycle()
            }
          }
        }
      } catch (e: Exception) {
        Log.e("KuroTube-Shot", "Failed capturing WebView screenshot", e)
      }
    }
    return true
  }

  fun shareTextLink(title: String, url: String): Boolean {
    val shareText = if (title.isNotBlank()) "$title\n$url" else url
    if (shareText.isBlank()) return false
    return try {
      runOnUiThread {
        try {
          val appTitle = getString(R.string.app_name)
          val sendIntent = Intent(Intent.ACTION_SEND).apply {
            type = "text/plain"
            putExtra(Intent.EXTRA_SUBJECT, title.ifBlank { appTitle })
            putExtra(Intent.EXTRA_TEXT, shareText)
          }
          val fallbackShareTitle = nativeString("shareTitle", R.string.share_title)
          val chooser = Intent.createChooser(sendIntent, title.ifBlank { fallbackShareTitle })
          startActivity(chooser)
        } catch (e: Exception) {
          Log.e("KuroTube-Share", "Failed launching native share chooser", e)
        }
      }
      true
    } catch (e: Exception) {
      Log.e("KuroTube-Share", "Error preparing share intent", e)
      false
    }
  }

  fun speakNativeTts(text: String, langTag: String, rate: Float): Boolean {
    if (text.trim().isEmpty()) return false
    runOnUiThread { ttsController.speak(text, langTag, rate) }
    return true
  }

  fun stopNativeTts() {
    ttsController.stop()
  }

  private fun refreshWebViewLayout(wv: WebView, dispatchResize: Boolean = false) {
    val parentView = wv.parent as? View
    if (parentView != null && parentView.visibility != View.VISIBLE) {
      parentView.visibility = View.VISIBLE
    }
    if (!hasActiveCustomView() && wv.visibility != View.VISIBLE) {
      wv.visibility = View.VISIBLE
    }
    if (wv.alpha != 1f) {
      wv.alpha = 1f
    }
    val inFullScreen = isFullScreenState.value
    if (inFullScreen && (wv.scrollX != 0 || wv.scrollY != 0)) {
      wv.scrollTo(0, 0)
    }
    wv.onResume()
    wv.resumeTimers()
    parentView?.requestLayout()
    wv.requestLayout()
    wv.invalidate()
    wv.postInvalidateOnAnimation()
    if (dispatchResize) {
      val scrollReset = if (inFullScreen) "window.scrollTo(0, 0);" else ""
      wv.evaluateJavascript(
        "(function(){ try { $scrollReset window.dispatchEvent(new Event('resize')); } catch(e){} })()",
        null
      )
    }
  }

  fun onIntroFinished() {
    runOnUiThread {
      if (!isNativeIntroDoneState.value) {
        isNativeIntroDoneState.value = true
      }
      isSplashPlaying = false
      abandonIntroAudioFocus()
      markWebReady()
      if (isFullScreenState.value) {
        setImmersiveFullScreen(false)
      }
      val baseColorHex = "#00040C"
      val baseColorInt = baseColorHex.toColorInt()
      if (activeOpeningBgHex != baseColorHex || activeOpeningBgInt != baseColorInt) {
        activeOpeningBgHex = baseColorHex
        activeOpeningBgInt = baseColorInt
        applyNativeSystemColors(baseColorInt)
      }
      webView?.let { wv ->
        if (!hasActiveCustomView()) {
          wv.visibility = View.VISIBLE
        }
        wv.alpha = 1f
        wv.onResume()
        wv.resumeTimers()
        wv.requestFocus()
        refreshWebViewLayout(wv, dispatchResize = false)
      }
      updatePictureInPictureParams()
      dispatchJs("window.onAndroidNativeIntroDone && window.onAndroidNativeIntroDone();")
      triggerInitialOfficialPermissionsIfNeeded()
    }
  }

  private fun triggerInitialOfficialPermissionsIfNeeded() {
    try {
      val prefs = getSharedPreferences(PREFS_PERM, Context.MODE_PRIVATE)
      if (!prefs.getBoolean(KEY_INITIAL_PERMS_REQUESTED, false)) {
        prefs.edit { putBoolean(KEY_INITIAL_PERMS_REQUESTED, true) }
        webView?.postDelayed({ requestOfficialAndroidPermissions() }, 350L)
          ?: requestOfficialAndroidPermissions()
      }
    } catch (_: Throwable) {}
  }

  private fun registerHardwareTelemetrySensors() {
    if (sensorListenerRegistered) return
    try {
      val mgr = sensorManager ?: (getSystemService(Context.SENSOR_SERVICE) as? SensorManager)?.also {
        sensorManager = it
      } ?: return
      var count = 0
      mgr.getDefaultSensor(Sensor.TYPE_ACCELEROMETER)?.let { accel ->
        if (mgr.registerListener(sensorEventListener, accel, SensorManager.SENSOR_DELAY_NORMAL)) {
          count++
        }
      }
      mgr.getDefaultSensor(Sensor.TYPE_STEP_DETECTOR)?.let { step ->
        if (mgr.registerListener(sensorEventListener, step, SensorManager.SENSOR_DELAY_NORMAL)) {
          count++
        }
      }
      activeSensorCount = count
      sensorListenerRegistered = count > 0
    } catch (_: Throwable) {
      sensorListenerRegistered = false
    }
  }

  private fun unregisterHardwareTelemetrySensors() {
    if (!sensorListenerRegistered) return
    try {
      sensorManager?.unregisterListener(sensorEventListener)
    } catch (_: Throwable) {}
    sensorListenerRegistered = false
  }

  fun buildSensorTelemetryJson(): String {
    return try {
      val now = System.currentTimeMillis()
      val moving = lastMotionTimestampMs > 0L && (now - lastMotionTimestampMs) <= 10_000L
      JSONObject().apply {
        put("active", sensorListenerRegistered || activeSensorCount > 0)
        put("moving", moving)
        put("motionDelta", if (moving) lastMotionDelta.toDouble() else 0.0)
        put("sensorCount", activeSensorCount)
        put("sensorsPermGranted", hasSensorsPermissionCompat())
      }.toString()
    } catch (_: Exception) {
      """{"active":false,"moving":false,"motionDelta":0,"sensorCount":0,"sensorsPermGranted":false}"""
    }
  }

  fun hasCameraPermissionCompat(): Boolean {
    return ContextCompat.checkSelfPermission(
      this,
      Manifest.permission.CAMERA
    ) == PackageManager.PERMISSION_GRANTED
  }

  fun hasAudioPermissionCompat(): Boolean {
    return ContextCompat.checkSelfPermission(
      this,
      Manifest.permission.RECORD_AUDIO
    ) == PackageManager.PERMISSION_GRANTED
  }

  fun hasAllFilesAccessCompat(): Boolean {
    return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
      try {
        Environment.isExternalStorageManager()
      } catch (_: Throwable) {
        false
      }
    } else {
      hasStoragePermissionCompat()
    }
  }

  fun hasStoragePermissionCompat(): Boolean {
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
      try {
        if (Environment.isExternalStorageManager()) return true
      } catch (_: Throwable) {}
    }
    return if (Build.VERSION.SDK_INT >= 33) {
      ContextCompat.checkSelfPermission(this, Manifest.permission.READ_MEDIA_IMAGES) == PackageManager.PERMISSION_GRANTED ||
        ContextCompat.checkSelfPermission(this, Manifest.permission.READ_MEDIA_VIDEO) == PackageManager.PERMISSION_GRANTED
    } else {
      ContextCompat.checkSelfPermission(this, Manifest.permission.READ_EXTERNAL_STORAGE) == PackageManager.PERMISSION_GRANTED
    }
  }

  fun hasPhonePermissionCompat(): Boolean {
    return ContextCompat.checkSelfPermission(
      this,
      Manifest.permission.READ_PHONE_STATE
    ) == PackageManager.PERMISSION_GRANTED
  }

  fun hasContactsPermissionCompat(): Boolean {
    return ContextCompat.checkSelfPermission(
      this,
      Manifest.permission.READ_CONTACTS
    ) == PackageManager.PERMISSION_GRANTED
  }

  fun hasLocationPermissionCompat(): Boolean {
    return ContextCompat.checkSelfPermission(
      this,
      Manifest.permission.ACCESS_FINE_LOCATION
    ) == PackageManager.PERMISSION_GRANTED ||
      ContextCompat.checkSelfPermission(
        this,
        Manifest.permission.ACCESS_COARSE_LOCATION
      ) == PackageManager.PERMISSION_GRANTED
  }

  fun hasCalendarPermissionCompat(): Boolean {
    return ContextCompat.checkSelfPermission(
      this,
      Manifest.permission.READ_CALENDAR
    ) == PackageManager.PERMISSION_GRANTED
  }

  fun hasSensorsPermissionCompat(): Boolean {
    val bodySensors = ContextCompat.checkSelfPermission(
      this,
      Manifest.permission.BODY_SENSORS
    ) == PackageManager.PERMISSION_GRANTED
    val activityRec = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
      ContextCompat.checkSelfPermission(
        this,
        Manifest.permission.ACTIVITY_RECOGNITION
      ) == PackageManager.PERMISSION_GRANTED
    } else {
      true
    }
    return bodySensors && activityRec
  }

  private fun hasAnySensorPermissionCompat(): Boolean {
    val bodySensors = ContextCompat.checkSelfPermission(
      this,
      Manifest.permission.BODY_SENSORS
    ) == PackageManager.PERMISSION_GRANTED
    val activityRec = Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q &&
      ContextCompat.checkSelfPermission(
        this,
        Manifest.permission.ACTIVITY_RECOGNITION
      ) == PackageManager.PERMISSION_GRANTED
    return bodySensors || activityRec
  }

  fun hasNotificationPermissionCompat(): Boolean {
    return try {
      val enabled = NotificationManagerCompat.from(this).areNotificationsEnabled()
      if (Build.VERSION.SDK_INT >= 33) {
        enabled && ContextCompat.checkSelfPermission(
          this,
          Manifest.permission.POST_NOTIFICATIONS
        ) == PackageManager.PERMISSION_GRANTED
      } else {
        enabled
      }
    } catch (_: Exception) {
      false
    }
  }

  fun buildPermissionStatusesJson(): String {
    val allFiles = hasAllFilesAccessCompat()
    val storageMode = when {
      allFiles -> "all_files"
      Build.VERSION.SDK_INT >= 30 -> "scoped_media"
      else -> "legacy_storage"
    }
    return try {
      JSONObject().apply {
        put("camera", hasCameraPermissionCompat())
        put("audio", hasAudioPermissionCompat())
        put("storage", hasStoragePermissionCompat())
        put("allFilesAccess", allFiles)
        put("phone", hasPhonePermissionCompat())
        put("contacts", hasContactsPermissionCompat())
        put("location", hasLocationPermissionCompat())
        put("calendar", hasCalendarPermissionCompat())
        put("sensors", hasSensorsPermissionCompat())
        put("notifications", hasNotificationPermissionCompat())
        put("storageMode", storageMode)
        put("sdkInt", Build.VERSION.SDK_INT)
      }.toString()
    } catch (_: Exception) {
      """{"camera":false,"audio":false,"storage":false,"allFilesAccess":false,"phone":false,"contacts":false,"location":false,"calendar":false,"sensors":false,"notifications":false,"storageMode":"$storageMode","sdkInt":${Build.VERSION.SDK_INT}}"""
    }
  }

  private fun dispatchPermissionStatusesToWeb() {
    val payload = buildPermissionStatusesJson()
    dispatchJs(
      "window.dispatchEvent(new CustomEvent('kurotube:android-permissions-updated', { detail: $payload }));"
    )
  }

  private val allFilesAccessLauncher = registerForActivityResult(
    ActivityResultContracts.StartActivityForResult()
  ) { _ ->
    Log.d("KuroTube-Perm", "All files access result: ${hasAllFilesAccessCompat()}")
    dispatchPermissionStatusesToWeb()
  }

  private val officialPermissionsLauncher = registerForActivityResult(
    ActivityResultContracts.RequestMultiplePermissions()
  ) { permissions ->
    isRequesting = false
    Log.d("KuroTube-Perm", "Official Android permissions result: $permissions")
    dispatchPermissionStatusesToWeb()
    maybePromptAllFilesAccessOnFirstLaunch()
  }

  private val storagePermissionsLauncher = registerForActivityResult(
    ActivityResultContracts.RequestMultiplePermissions()
  ) { permissions ->
    Log.d("KuroTube-Perm", "Storage permissions result: $permissions")
    dispatchPermissionStatusesToWeb()
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R && !hasAllFilesAccessCompat()) {
      requestAllFilesAccessPermission()
    }
  }

  private val singleGroupPermissionsLauncher = registerForActivityResult(
    ActivityResultContracts.RequestMultiplePermissions()
  ) { permissions ->
    isRequestingSensors = false
    Log.d("KuroTube-Perm", "Group permissions result: $permissions")
    if (hasAnySensorPermissionCompat()) {
      registerHardwareTelemetrySensors()
    }
    dispatchPermissionStatusesToWeb()
  }

  private val cameraPermissionLauncher = registerForActivityResult(
    ActivityResultContracts.RequestPermission()
  ) { granted ->
    Log.d("KuroTube-Perm", "Camera permission result: $granted")
    dispatchPermissionStatusesToWeb()
  }

  private val microphonePermissionLauncher = registerForActivityResult(
    ActivityResultContracts.RequestPermission()
  ) { granted ->
    Log.d("KuroTube-Perm", "Microphone permission result: $granted")
    dispatchPermissionStatusesToWeb()
  }

  private val notificationPermissionLauncher = registerForActivityResult(
    ActivityResultContracts.RequestPermission()
  ) { granted ->
    Log.d("KuroTube-Perm", "Notification permission result: $granted")
    dispatchPermissionStatusesToWeb()
  }

  private val webMediaPermissionLauncher = registerForActivityResult(
    ActivityResultContracts.RequestMultiplePermissions()
  ) { _ ->
    val pending = pendingWebPermissionRequest
    pendingWebPermissionRequest = null
    val hasCamera = hasCameraPermissionCompat()
    val hasAudio = hasAudioPermissionCompat()

    if (pending != null) {
      val resources = pending.resources ?: emptyArray()
      val granted = mutableListOf<String>()
      if (resources.contains(PermissionRequest.RESOURCE_VIDEO_CAPTURE) && hasCamera) {
        granted.add(PermissionRequest.RESOURCE_VIDEO_CAPTURE)
      }
      if (resources.contains(PermissionRequest.RESOURCE_AUDIO_CAPTURE) && hasAudio) {
        granted.add(PermissionRequest.RESOURCE_AUDIO_CAPTURE)
      }
      if (granted.isNotEmpty()) {
        pending.grant(granted.toTypedArray())
      } else {
        pending.deny()
      }
    }
    dispatchPermissionStatusesToWeb()
  }

  private val locationPermissionsLauncher = registerForActivityResult(
    ActivityResultContracts.RequestMultiplePermissions()
  ) { permissions ->
    Log.d("KuroTube-Perm", "Location permissions result: $permissions")
    val geoCallback = pendingGeolocationCallback
    val geoOrigin = pendingGeolocationOrigin
    pendingGeolocationCallback = null
    pendingGeolocationOrigin = null
    if (geoCallback != null) {
      geoCallback.invoke(geoOrigin, hasLocationPermissionCompat(), false)
    }
    dispatchPermissionStatusesToWeb()
  }

  private val voicePermissionLauncher = registerForActivityResult(
    ActivityResultContracts.RequestPermission()
  ) { granted ->
    if (granted) {
      voiceController.start(pendingVoiceLanguage)
    } else {
      val deniedMsg = nativeString("voicePermissionDenied", R.string.voice_permission_denied)
      dispatchJs("window.onAndroidVoiceSearchError && window.onAndroidVoiceSearchError('permission_denied', ${JSONObject.quote(deniedMsg)});")
    }
  }

  private var filePathCallback: ValueCallback<Array<Uri>>? = null
  private val fileChooserLauncher = registerForActivityResult(
    ActivityResultContracts.StartActivityForResult()
  ) { result ->
    val callback = filePathCallback
    filePathCallback = null
    if (callback != null) {
      val uris = if (result.resultCode == RESULT_OK && result.data != null) {
        val data = result.data!!
        val clipData = data.clipData
        if (clipData != null && clipData.itemCount > 0) {
          Array(clipData.itemCount) { i -> clipData.getItemAt(i).uri }
        } else if (data.data != null) {
          arrayOf(data.data!!)
        } else {
          null
        }
      } else {
        null
      }
      callback.onReceiveValue(uris)
    }
  }

  private fun dispatchJs(script: String) {
    val targetWebView = webView ?: return
    targetWebView.post {
      try {
        targetWebView.evaluateJavascript(script, null)
      } catch (e: Exception) {
        Log.e("KuroTube-JS", "Error dispatching JS event", e)
      }
    }
  }

  fun requestVoiceSearch(langTag: String) {
    runOnUiThread {
      pendingVoiceLanguage = langTag
      if (!SpeechRecognizer.isRecognitionAvailable(this)) {
        val unavailableMsg = nativeString("voiceRecognizerUnavailable", R.string.voice_recognizer_unavailable)
        dispatchJs("window.onAndroidVoiceSearchError && window.onAndroidVoiceSearchError('unavailable', ${JSONObject.quote(unavailableMsg)});")
        return@runOnUiThread
      }
      val hasAudioPermission = ContextCompat.checkSelfPermission(
        this,
        Manifest.permission.RECORD_AUDIO
      ) == PackageManager.PERMISSION_GRANTED
      if (hasAudioPermission) {
        voiceController.start(langTag)
      } else {
        voicePermissionLauncher.launch(Manifest.permission.RECORD_AUDIO)
      }
    }
  }

  fun stopNativeVoiceSearch() {
    runOnUiThread { voiceController.stop() }
  }

  fun handleShowFileChooser(
    callback: ValueCallback<Array<Uri>>?,
    params: WebChromeClient.FileChooserParams?
  ): Boolean {
    filePathCallback?.onReceiveValue(null)
    filePathCallback = callback
    return try {
      val accepts = params?.acceptTypes?.joinToString(",")?.lowercase() ?: ""
      val wantsVideo = accepts.contains("video")
      val wantsAudio =
        accepts.contains("audio") ||
        accepts.contains(".mp3") ||
        accepts.contains(".wav") ||
        accepts.contains(".m4a") ||
        accepts.contains(".ogg")
      val wantsImage = accepts.contains("image")
      val wantsSubtitle =
        accepts.contains("vtt") ||
        accepts.contains("srt") ||
        accepts.contains("ass") ||
        accepts.contains("ssa") ||
        accepts.contains("text/")

      val allowMultiple = params?.mode == WebChromeClient.FileChooserParams.MODE_OPEN_MULTIPLE
      val wantsAll = accepts.isBlank() || accepts.contains("*/*")
      val contentIntent = Intent(Intent.ACTION_GET_CONTENT).apply {
        addCategory(Intent.CATEGORY_OPENABLE)
        if (allowMultiple) {
          putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true)
        }
        when {
          wantsVideo && !wantsImage && !wantsAll -> {
            type = "video/*"
            putExtra(Intent.EXTRA_MIME_TYPES, arrayOf("video/mp4", "video/webm", "video/x-matroska", "video/*"))
          }
          wantsAudio && !wantsImage && !wantsAll -> {
            type = "audio/*"
            putExtra(Intent.EXTRA_MIME_TYPES, arrayOf("audio/mpeg", "audio/wav", "audio/mp4", "audio/ogg", "audio/*"))
          }
          wantsVideo && wantsImage -> {
            type = "*/*"
            putExtra(Intent.EXTRA_MIME_TYPES, arrayOf("video/*", "image/*"))
          }
          wantsImage && !wantsAll && !wantsSubtitle -> {
            type = "image/*"
            putExtra(
              Intent.EXTRA_MIME_TYPES,
              arrayOf("image/png", "image/jpeg", "image/heic", "image/heif", "image/gif", "image/webp")
            )
          }
          else -> {
            type = "*/*"
          }
        }
      }
      val chooserTitle = when {
        wantsAll -> nativeString("chooserAll", R.string.chooser_all)
        wantsVideo && wantsImage -> nativeString("chooserVideoOrImage", R.string.chooser_video_or_image)
        wantsVideo -> nativeString("chooserVideo", R.string.chooser_video)
        wantsAudio -> nativeString("chooserAudio", R.string.chooser_audio)
        wantsSubtitle -> nativeString("chooserSubtitle", R.string.chooser_subtitle)
        wantsImage -> nativeString("chooserImage", R.string.chooser_image)
        else -> nativeString("chooserFile", R.string.chooser_file)
      }
      fileChooserLauncher.launch(Intent.createChooser(contentIntent, chooserTitle))
      true
    } catch (e: Exception) {
      Log.e("KuroTube-File", "Error launching file chooser", e)
      filePathCallback?.onReceiveValue(null)
      filePathCallback = null
      false
    }
  }

  internal fun buildMandatoryFirstLaunchPermissionList(sdkInt: Int = Build.VERSION.SDK_INT): List<String> {
    val list = mutableListOf<String>()
    // Mandatory on first launch ONLY: Camera, Microphone, File Manager (Photos & Videos)
    // Optional permissions (Contacts, Phone, Music & Audio, Physical Activity, Body Sensors,
    // Location, Calendar, Notifications) stay declared in AndroidManifest.xml and are not prompted at launch.
    list.add(Manifest.permission.CAMERA)
    list.add(Manifest.permission.RECORD_AUDIO)
    if (sdkInt >= 33) {
      list.add(Manifest.permission.READ_MEDIA_IMAGES)
      list.add(Manifest.permission.READ_MEDIA_VIDEO)
    } else {
      list.add(Manifest.permission.READ_EXTERNAL_STORAGE)
      list.add(Manifest.permission.WRITE_EXTERNAL_STORAGE)
    }
    return list
  }

  internal fun buildSensorsPermissionList(sdkInt: Int = Build.VERSION.SDK_INT): List<String> {
    val perms = mutableListOf(Manifest.permission.BODY_SENSORS)
    if (sdkInt >= Build.VERSION_CODES.Q) {
      perms.add(Manifest.permission.ACTIVITY_RECOGNITION)
    }
    return perms
  }

  private fun buildOrderedRuntimePermissionList(): List<String> {
    return buildMandatoryFirstLaunchPermissionList()
  }

  private fun maybePromptAllFilesAccessOnFirstLaunch() {
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.R) return
    if (hasAllFilesAccessCompat()) return
    try {
      val prefs = getSharedPreferences(PREFS_PERM, Context.MODE_PRIVATE)
      if (!prefs.getBoolean(KEY_ALL_FILES_PROMPTED, false)) {
        prefs.edit { putBoolean(KEY_ALL_FILES_PROMPTED, true) }
        requestAllFilesAccessPermission()
      }
    } catch (_: Throwable) {}
  }

  fun requestAllFilesAccessPermission() {
    runOnUiThread {
      if (Build.VERSION.SDK_INT < Build.VERSION_CODES.R) {
        requestStoragePermission()
        return@runOnUiThread
      }
      if (hasAllFilesAccessCompat()) {
        dispatchPermissionStatusesToWeb()
        return@runOnUiThread
      }
      try {
        val appSpecificIntent = Intent(
          Settings.ACTION_MANAGE_APP_ALL_FILES_ACCESS_PERMISSION,
          Uri.parse("package:$packageName")
        )
        allFilesAccessLauncher.launch(appSpecificIntent)
      } catch (_: Throwable) {
        try {
          allFilesAccessLauncher.launch(Intent(Settings.ACTION_MANAGE_ALL_FILES_ACCESS_PERMISSION))
        } catch (e: Throwable) {
          Log.e("KuroTube-Perm", "Error opening all files access settings", e)
        }
      }
    }
  }

  fun requestStoragePermission() {
    runOnUiThread {
      try {
        val perms = if (Build.VERSION.SDK_INT >= 33) {
          listOf(
            Manifest.permission.READ_MEDIA_IMAGES,
            Manifest.permission.READ_MEDIA_VIDEO
          )
        } else {
          listOf(
            Manifest.permission.READ_EXTERNAL_STORAGE,
            Manifest.permission.WRITE_EXTERNAL_STORAGE
          )
        }
        val ungranted = perms.filter {
          ContextCompat.checkSelfPermission(this, it) != PackageManager.PERMISSION_GRANTED
        }
        if (ungranted.isNotEmpty()) {
          storagePermissionsLauncher.launch(ungranted.toTypedArray())
        } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R && !hasAllFilesAccessCompat()) {
          requestAllFilesAccessPermission()
        } else {
          dispatchPermissionStatusesToWeb()
        }
      } catch (e: Throwable) {
        Log.e("KuroTube-Perm", "Error requesting storage permission", e)
      }
    }
  }

  fun requestPhonePermission() {
    runOnUiThread {
      try {
        if (!hasPhonePermissionCompat()) {
          singleGroupPermissionsLauncher.launch(arrayOf(Manifest.permission.READ_PHONE_STATE))
        } else {
          dispatchPermissionStatusesToWeb()
        }
      } catch (e: Throwable) {
        Log.e("KuroTube-Perm", "Error requesting phone permission", e)
      }
    }
  }

  fun requestContactsPermission() {
    runOnUiThread {
      try {
        if (!hasContactsPermissionCompat()) {
          singleGroupPermissionsLauncher.launch(arrayOf(Manifest.permission.READ_CONTACTS))
        } else {
          dispatchPermissionStatusesToWeb()
        }
      } catch (e: Throwable) {
        Log.e("KuroTube-Perm", "Error requesting contacts permission", e)
      }
    }
  }

  fun requestCalendarPermission() {
    runOnUiThread {
      try {
        if (!hasCalendarPermissionCompat()) {
          singleGroupPermissionsLauncher.launch(arrayOf(Manifest.permission.READ_CALENDAR))
        } else {
          dispatchPermissionStatusesToWeb()
        }
      } catch (e: Throwable) {
        Log.e("KuroTube-Perm", "Error requesting calendar permission", e)
      }
    }
  }

  fun requestSensorsPermission() {
    runOnUiThread {
      if (isRequestingSensors || isRequesting) return@runOnUiThread
      try {
        val perms = buildSensorsPermissionList()
        val ungranted = perms.filter {
          ContextCompat.checkSelfPermission(this, it) != PackageManager.PERMISSION_GRANTED
        }
        if (ungranted.isNotEmpty()) {
          isRequestingSensors = true
          singleGroupPermissionsLauncher.launch(ungranted.toTypedArray())
        } else {
          registerHardwareTelemetrySensors()
          dispatchPermissionStatusesToWeb()
        }
      } catch (e: Throwable) {
        isRequestingSensors = false
        Log.e("KuroTube-Perm", "Error requesting sensors permission", e)
      }
    }
  }

  fun requestOfficialAndroidPermissions() {
    runOnUiThread {
      if (isRequesting) return@runOnUiThread
      try {
        getSharedPreferences(PREFS_PERM, Context.MODE_PRIVATE).edit {
          putBoolean(KEY_INITIAL_PERMS_REQUESTED, true)
        }
        val orderedList = buildOrderedRuntimePermissionList()
        val ungranted = orderedList.filter {
          ContextCompat.checkSelfPermission(this, it) != PackageManager.PERMISSION_GRANTED
        }
        if (ungranted.isNotEmpty()) {
          isRequesting = true
          officialPermissionsLauncher.launch(ungranted.toTypedArray())
        } else {
          dispatchPermissionStatusesToWeb()
          maybePromptAllFilesAccessOnFirstLaunch()
        }
      } catch (e: Throwable) {
        isRequesting = false
        Log.e("KuroTube-Perm", "Error requesting official Android permissions", e)
      }
    }
  }

  fun requestCameraPermission() {
    runOnUiThread {
      try {
        if (!hasCameraPermissionCompat()) {
          cameraPermissionLauncher.launch(Manifest.permission.CAMERA)
        } else {
          dispatchPermissionStatusesToWeb()
        }
      } catch (e: Throwable) {
        Log.e("KuroTube-Perm", "Error requesting camera permission", e)
      }
    }
  }

  fun requestMicrophonePermission() {
    runOnUiThread {
      try {
        if (!hasAudioPermissionCompat()) {
          microphonePermissionLauncher.launch(Manifest.permission.RECORD_AUDIO)
        } else {
          dispatchPermissionStatusesToWeb()
        }
      } catch (e: Throwable) {
        Log.e("KuroTube-Perm", "Error requesting microphone permission", e)
      }
    }
  }

  fun requestNotificationPermission() {
    runOnUiThread {
      try {
        if (Build.VERSION.SDK_INT >= 33 &&
          ContextCompat.checkSelfPermission(
            this,
            Manifest.permission.POST_NOTIFICATIONS
          ) != PackageManager.PERMISSION_GRANTED
        ) {
          notificationPermissionLauncher.launch(Manifest.permission.POST_NOTIFICATIONS)
        } else if (!NotificationManagerCompat.from(this).areNotificationsEnabled()) {
          PermissionBridge(this).openNotificationSettings()
        } else {
          dispatchPermissionStatusesToWeb()
        }
      } catch (e: Throwable) {
        Log.e("KuroTube-Perm", "Error requesting notification permission", e)
      }
    }
  }

  fun requestLocationPermission() {
    runOnUiThread {
      try {
        val locationPermissions = arrayOf(
          Manifest.permission.ACCESS_FINE_LOCATION,
          Manifest.permission.ACCESS_COARSE_LOCATION
        )
        val ungranted = locationPermissions.filter {
          ContextCompat.checkSelfPermission(this, it) != PackageManager.PERMISSION_GRANTED
        }
        if (ungranted.isNotEmpty()) {
          locationPermissionsLauncher.launch(ungranted.toTypedArray())
        } else {
          dispatchPermissionStatusesToWeb()
        }
      } catch (e: Throwable) {
        Log.e("KuroTube-Perm", "Error requesting location permission", e)
      }
    }
  }

  fun markWebReady() {
    runOnUiThread {
      watchdogJob?.cancel()
      watchdogJob = null
      webErrorState.value = null
      if (!isWebContentReadyState.value) {
        isWebContentReadyState.value = true
      }
      overlayComposeView?.let { ov ->
        ov.visibility = View.GONE
        ov.isClickable = false
        ov.isFocusable = false
      }
    }
  }

  private fun queryMusicVolumeRatio(): Float {
    return try {
      val audioManager = getSystemService(Context.AUDIO_SERVICE) as AudioManager
      resolveDeviceMusicVolumeRatio(this, audioManager)
    } catch (_: Exception) {
      1.0f
    }
  }

  private fun dispatchDeviceVolumeToWeb() {
    val ratio = queryMusicVolumeRatio()
    dispatchJs("window.onDeviceVolumeChange && window.onDeviceVolumeChange($ratio);")
  }

  override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    val initialLang = resolveInitialLanguageTag()
    loadCachedNativeEnStrings(initialLang)
    appLanguageState.value = initialLang
    pendingVoiceLanguage = initialLang
    ttsController = KuroTtsController(applicationContext)
    voiceController = KuroVoiceSearchController(
      activity = this,
      getLocalizedString = { key, resId -> nativeString(key, resId) },
      resolveBcp47Tag = { tag -> toBcp47Tag(tag) },
      dispatchJs = { dispatchJs(it) }
    )

    try {
      WebView.setWebContentsDebuggingEnabled(true)
    } catch (_: Throwable) {}

    val cachedBgHex = getCachedOpeningBackgroundHex(null)
    val baseBarColor = try {
      cachedBgHex.toColorInt()
    } catch (_: Exception) {
      "#00040C".toColorInt()
    }
    activeOpeningBgHex = cachedBgHex
    activeOpeningBgInt = baseBarColor
    enableEdgeToEdge(
      statusBarStyle = SystemBarStyle.dark(baseBarColor),
      navigationBarStyle = SystemBarStyle.dark(baseBarColor)
    )
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
      try {
        val lp = window.attributes
        lp.layoutInDisplayCutoutMode = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
          WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS
        } else {
          WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES
        }
        window.attributes = lp
      } catch (_: Throwable) {}
    }
    applyNativeSystemColors(baseBarColor)
    volumeControlStream = AudioManager.STREAM_MUSIC

    volumeObserver = object : ContentObserver(Handler(Looper.getMainLooper())) {
      override fun onChange(selfChange: Boolean) {
        super.onChange(selfChange)
        dispatchDeviceVolumeToWeb()
      }
    }
    try {
      contentResolver.registerContentObserver(Settings.System.CONTENT_URI, true, volumeObserver!!)
    } catch (e: Throwable) {
      Log.e("KuroTube-Vol", "Failed registering volume observer", e)
    }

    volumeReceiver = object : BroadcastReceiver() {
      override fun onReceive(context: Context?, intent: Intent?) {
        val streamType = intent?.getIntExtra("android.media.EXTRA_VOLUME_STREAM_TYPE", -1) ?: -1
        if (streamType == -1 || streamType == AudioManager.STREAM_MUSIC) {
          dispatchDeviceVolumeToWeb()
        }
      }
    }
    try {
      ContextCompat.registerReceiver(
        this,
        volumeReceiver,
        IntentFilter("android.media.VOLUME_CHANGED_ACTION"),
        ContextCompat.RECEIVER_EXPORTED
      )
    } catch (e: Throwable) {
      Log.e("KuroTube-Vol", "Failed registering volume broadcast receiver", e)
    }

    onBackPressedDispatcher.addCallback(
      this,
      object : OnBackPressedCallback(true) {
        override fun handleOnBackPressed() {
          if (customView != null) {
            hideCustomView()
          } else if (isFullScreenState.value) {
            val wv = webView
            if (wv != null) {
              wv.evaluateJavascript(
                "(function(){ try { return Boolean(window.onAndroidFullscreenBack && window.onAndroidFullscreenBack()); } catch(e) { return false; } })()"
              ) { result ->
                if (result != "true") {
                  setImmersiveFullScreen(false)
                  setPlayerOrientation(false)
                  if (wv.canGoBack()) {
                    wv.goBack()
                  }
                }
              }
            } else {
              setImmersiveFullScreen(false)
              setPlayerOrientation(false)
            }
          } else if (webView?.canGoBack() == true) {
            webView?.goBack()
          } else {
            isEnabled = false
            onBackPressedDispatcher.onBackPressed()
          }
        }
      }
    )

    val isLandscape = resources.configuration.orientation == Configuration.ORIENTATION_LANDSCAPE
    if (isLandscape && !isInMultiWindowMode) {
      isFullScreenState.value = true
      try {
        val windowInsetsController = WindowCompat.getInsetsController(window, window.decorView)
        windowInsetsController.systemBarsBehavior =
          WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
        windowInsetsController.hide(WindowInsetsCompat.Type.systemBars())
      } catch (_: Exception) {}
    }

    val rootLayout = FrameLayout(this).apply {
      setBackgroundColor(baseBarColor)
      layoutParams = ViewGroup.LayoutParams(
        ViewGroup.LayoutParams.MATCH_PARENT,
        ViewGroup.LayoutParams.MATCH_PARENT
      )
    }
    rootContainer = rootLayout

    val webHost = FrameLayout(this).apply {
      setBackgroundColor(baseBarColor)
      layoutParams = FrameLayout.LayoutParams(
        ViewGroup.LayoutParams.MATCH_PARENT,
        ViewGroup.LayoutParams.MATCH_PARENT
      )
    }
    webViewContainer = webHost
    rootLayout.addView(webHost)

    val composeOverlay = ComposeView(this).apply {
      visibility = View.VISIBLE
      isClickable = false
      isFocusable = false
      layoutParams = FrameLayout.LayoutParams(
        ViewGroup.LayoutParams.MATCH_PARENT,
        ViewGroup.LayoutParams.MATCH_PARENT
      )
      setViewCompositionStrategy(ViewCompositionStrategy.DisposeOnViewTreeLifecycleDestroyed)
      setContent {
        val activeLang by appLanguageState
        val baseContext = LocalContext.current
        val localizedContext = remember(activeLang, baseContext) {
          createLocalizedContext(baseContext, activeLang)
        }
        CompositionLocalProvider(
          LocalContext provides localizedContext,
          LocalConfiguration provides localizedContext.resources.configuration
        ) {
          MyApplicationTheme(darkTheme = true, dynamicColor = false) {
            val webError by webErrorState
            val isWebReady by isWebContentReadyState

            LaunchedEffect(webError, isWebReady) {
              val showErr = webError != null
              val showLoading = !showErr && !isWebReady
              val shouldShow = showErr || showLoading
              visibility = if (shouldShow) View.VISIBLE else View.GONE
              isClickable = showErr
              isFocusable = showErr
            }

            if (webError != null) {
              val defaultMascot = remember(activeLang, localizedContext) {
                localizedContext.getString(R.string.mascot_logo_desc)
              }
              val defaultTitle = remember(activeLang, localizedContext) {
                localizedContext.getString(R.string.error_load_title)
              }
              val defaultFallback = remember(activeLang, localizedContext) {
                localizedContext.getString(R.string.error_load_fallback)
              }
              val defaultRetry = remember(activeLang, localizedContext) {
                localizedContext.getString(R.string.action_retry)
              }
              KuroTubeNativeErrorOverlay(
                errorDetail = webError,
                mascotDesc = nativeEnStrings["mascotLogoDesc"]?.takeIf { it.isNotBlank() } ?: defaultMascot,
                titleText = nativeEnStrings["errorLoadTitle"]?.takeIf { it.isNotBlank() } ?: defaultTitle,
                fallbackText = nativeEnStrings["errorLoadFallback"]?.takeIf { it.isNotBlank() } ?: defaultFallback,
                retryText = nativeEnStrings["actionRetry"]?.takeIf { it.isNotBlank() } ?: defaultRetry,
                onRetry = { retryLoadWebApp() }
              )
            } else if (!isWebReady) {
              KuroTubeNativeLoadingOverlay()
            }
          }
        }
      }
    }
    overlayComposeView = composeOverlay
    rootLayout.addView(composeOverlay)

    ViewCompat.setOnApplyWindowInsetsListener(rootLayout) { _, windowInsets ->
      val insets = if (isFullScreenState.value) {
        Insets.NONE
      } else {
        windowInsets.getInsets(WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.ime())
      }
      if (
        webHost.paddingLeft != insets.left ||
        webHost.paddingTop != insets.top ||
        webHost.paddingRight != insets.right ||
        webHost.paddingBottom != insets.bottom
      ) {
        webHost.setPadding(insets.left, insets.top, insets.right, insets.bottom)
      }
      WindowInsetsCompat.CONSUMED
    }

    setContentView(rootLayout)
    ViewCompat.requestApplyInsets(rootLayout)
    try {
      ServiceWorkerController.getInstance().setServiceWorkerClient(
        object : ServiceWorkerClient() {
          override fun shouldInterceptRequest(request: WebResourceRequest): WebResourceResponse? {
            return interceptKuroAssetRequest(applicationContext, request)
          }
        }
      )
    } catch (_: Throwable) {}
    mountNewWebView()
    updatePictureInPictureParams()
  }

  private fun mountNewWebView() {
    val host = webViewContainer ?: return
    val previous = webView
    if (previous != null) {
      cleanupWebViewInstance(previous, detachFromParent = true)
    }
    host.removeAllViews()
    try {
      val wv = createKuroWebView(this)
      webView = wv
      host.addView(
        wv,
        FrameLayout.LayoutParams(
          ViewGroup.LayoutParams.MATCH_PARENT,
          ViewGroup.LayoutParams.MATCH_PARENT
        )
      )
      startInitialLoad(wv)
      startMountWatchdog(wv)
    } catch (t: Throwable) {
      Log.e("KuroTube-Web", "Failed initializing WebView", t)
      showWebError(t.localizedMessage ?: localizedResources().getString(R.string.error_load_fallback))
    }
  }

  private fun notifyWebViewportChanged(dispatchResizeOnDelayedPasses: Boolean = false) {
    webView?.let { wv ->
      wv.post {
        try {
          if (webView === wv) {
            refreshWebViewLayout(wv, dispatchResize = true)
          }
        } catch (_: Exception) {}
      }
      wv.postDelayed({
        try {
          if (webView === wv) {
            refreshWebViewLayout(wv, dispatchResize = dispatchResizeOnDelayedPasses)
          }
        } catch (_: Exception) {}
      }, 100L)
      wv.postDelayed({
        try {
          if (webView === wv) {
            refreshWebViewLayout(wv, dispatchResize = dispatchResizeOnDelayedPasses)
          }
        } catch (_: Exception) {}
      }, 280L)
    }
  }

  override fun onConfigurationChanged(newConfig: Configuration) {
    super.onConfigurationChanged(newConfig)
    val isLandscape = newConfig.orientation == Configuration.ORIENTATION_LANDSCAPE
    if (isSplashPlaying) {
      setImmersiveFullScreen(isLandscape && !isInMultiWindowMode)
    } else if (isFullScreenState.value && !isInMultiWindowMode) {
      setImmersiveFullScreen(true)
    } else {
      rootContainer?.let {
        ViewCompat.requestApplyInsets(it)
        it.requestLayout()
      }
    }
    webViewContainer?.requestLayout()
    if (isFullScreenState.value) {
      webView?.scrollTo(0, 0)
    }
    notifyWebViewportChanged(dispatchResizeOnDelayedPasses = true)
  }

  override fun onMultiWindowModeChanged(isInMultiWindowMode: Boolean, newConfig: Configuration) {
    super.onMultiWindowModeChanged(isInMultiWindowMode, newConfig)
    if (isInMultiWindowMode) {
      setImmersiveFullScreen(false)
    }
    notifyWebViewportChanged()
  }

  override fun onKeyDown(keyCode: Int, event: KeyEvent?): Boolean {
    if (keyCode == KeyEvent.KEYCODE_VOLUME_UP || keyCode == KeyEvent.KEYCODE_VOLUME_DOWN) {
      window.decorView.postDelayed({
        dispatchDeviceVolumeToWeb()
      }, 50)
    }
    return super.onKeyDown(keyCode, event)
  }

  private fun showCustomView(view: View, callback: WebChromeClient.CustomViewCallback) {
    if (customView != null) {
      callback.onCustomViewHidden()
      return
    }
    customView = view
    customViewCallback = callback
    val decorView = window.decorView as FrameLayout
    decorView.addView(
      view,
      FrameLayout.LayoutParams(
        ViewGroup.LayoutParams.MATCH_PARENT,
        ViewGroup.LayoutParams.MATCH_PARENT
      )
    )
    webView?.visibility = View.GONE
  }

  private fun hideCustomView() {
    if (customView == null) return
    val decorView = window.decorView as FrameLayout
    decorView.removeView(customView)
    customView = null
    customViewCallback?.onCustomViewHidden()
    customViewCallback = null
    webView?.visibility = View.VISIBLE
  }

  override fun onResume() {
    super.onResume()
    registerHardwareTelemetrySensors()
    Log.i(
      "KuroTube-Lifecycle",
      "MainActivity resumed (introDone=${isNativeIntroDoneState.value}, webReady=${isWebContentReadyState.value})"
    )
    webView?.let { wv ->
      if (!hasActiveCustomView() && wv.visibility != View.VISIBLE) {
        wv.visibility = View.VISIBLE
      }
      wv.alpha = 1f
      wv.onResume()
      wv.resumeTimers()
      wv.post {
        if (webView === wv) {
          refreshWebViewLayout(wv, dispatchResize = false)
          dispatchPermissionStatusesToWeb()
          dispatchDeviceVolumeToWeb()
        }
      }
    }
  }

  override fun onWindowFocusChanged(hasFocus: Boolean) {
    super.onWindowFocusChanged(hasFocus)
    if (hasFocus) {
      webView?.let { wv ->
        wv.post {
          if (webView === wv) {
            refreshWebViewLayout(wv, dispatchResize = false)
          }
        }
      }
    }
  }

  override fun onPictureInPictureModeChanged(
    isInPictureInPictureMode: Boolean,
    newConfig: Configuration
  ) {
    super.onPictureInPictureModeChanged(isInPictureInPictureMode, newConfig)
    dispatchJs("window.onAndroidPipChanged && window.onAndroidPipChanged($isInPictureInPictureMode);")
    notifyWebViewportChanged()
  }

  override fun onUserLeaveHint() {
    super.onUserLeaveHint()
    if (
      externalAutoPipEnabled &&
      activePlaybackPlaying &&
      !isSplashPlaying &&
      Build.VERSION.SDK_INT >= Build.VERSION_CODES.O &&
      packageManager.hasSystemFeature(PackageManager.FEATURE_PICTURE_IN_PICTURE) &&
      !isInPictureInPictureMode
    ) {
      enterNativePip(16, 9)
    }
  }

  override fun onPause() {
    super.onPause()
    unregisterHardwareTelemetrySensors()
    val keepPlaying = backgroundPlayEnabled || isInPictureInPictureMode
    if (!keepPlaying) {
      webView?.onPause()
    }
  }

  override fun onDestroy() {
    super.onDestroy()
    abandonIntroAudioFocus()
    watchdogJob?.cancel()
    watchdogJob = null
    volumeObserver?.let {
      try {
        contentResolver.unregisterContentObserver(it)
      } catch (_: Throwable) {}
      volumeObserver = null
    }
    volumeReceiver?.let {
      try {
        unregisterReceiver(it)
      } catch (_: Throwable) {}
      volumeReceiver = null
    }
    ttsController.shutdown()
    voiceController.destroy()
    cleanupWebViewInstance(webView, detachFromParent = true)
    webView = null
  }

  private fun cleanupWebViewInstance(wv: WebView?, detachFromParent: Boolean) {
    if (wv == null) return
    try {
      wv.stopLoading()
      if (detachFromParent) {
        (wv.parent as? ViewGroup)?.removeView(wv)
      }
      wv.destroy()
    } catch (e: Exception) {
      Log.e("KuroTube", "Error destroying webview", e)
    }
    if (webView === wv) {
      webView = null
    }
  }

  private fun retryLoadWebApp() {
    runOnUiThread {
      webErrorState.value = null
      crashCount = 0
      triedFileFallback = false
      isWebContentReadyState.value = false
      overlayComposeView?.let { ov ->
        ov.visibility = View.VISIBLE
        ov.isClickable = false
        ov.isFocusable = false
      }
      mountNewWebView()
    }
  }

  private fun showWebError(message: String) {
    runOnUiThread {
      webErrorState.value = message
      overlayComposeView?.let { ov ->
        if (ov.parent == null) {
          rootContainer?.addView(ov)
        }
        ov.visibility = View.VISIBLE
        ov.isClickable = true
        ov.isFocusable = true
      }
    }
  }

  private fun startInitialLoad(wv: WebView) {
    wv.post {
      if (webView !== wv) return@post
      try {
        if (hasBundledIndexHtml(this)) {
          Log.d("KuroTube-Web", "Loading bundled app via virtual host https://kurotube.app/")
          wv.loadUrl("https://kurotube.app/")
        } else {
          showWebError(nativeString("assetMissingError", R.string.asset_missing_error))
        }
      } catch (e: Exception) {
        Log.e("KuroTube-Web", "Failed loading virtual host, falling back to file asset", e)
        triedFileFallback = true
        wv.loadUrl("file:///android_asset/index.html")
      }
    }
  }

  private data class WebMountProbeResult(
    val visible: Boolean,
    val bootError: String?,
    val readyState: String
  )

  private suspend fun checkWebMountStatus(wv: WebView): WebMountProbeResult {
    return suspendCancellableCoroutine { cont ->
      wv.post {
        try {
          wv.evaluateJavascript(VISIBLE_CHECK_JS) { rawJson ->
            val parsed = try {
              val unwrapped = if (rawJson != null && rawJson.startsWith("\"")) {
                JSONObject("{\"v\":$rawJson}").optString("v")
              } else {
                rawJson
              }
              JSONObject(unwrapped ?: "{}")
            } catch (_: Throwable) {
              JSONObject()
            }
            val ready = parsed.optBoolean("ready", false)
            val bootError = parsed.optString("bootError", "").takeIf { it.isNotBlank() && it != "null" }
            val readyState = parsed.optString("readyState", "")
            if (cont.isActive) {
              cont.resume(WebMountProbeResult(visible = ready, bootError = bootError, readyState = readyState))
            }
          }
        } catch (_: Throwable) {
          if (cont.isActive) cont.resume(WebMountProbeResult(visible = false, bootError = null, readyState = ""))
        }
      }
    }
  }

  private fun startMountWatchdog(wv: WebView) {
    watchdogJob?.cancel()
    watchdogJob = lifecycleScope.launch {
      // Check fast (~3.3s max) on virtual host https://kurotube.app/ before falling back to local file:// asset
      for (attempt in 0 until 14) {
        if (webView !== wv || isWebContentReadyState.value || webErrorState.value != null) return@launch
        delay(if (attempt == 0) 60L else 250L)
        val probe = checkWebMountStatus(wv)
        if (probe.visible) {
          forceRepaintAndSignalReady(wv)
          return@launch
        }
        if (!probe.bootError.isNullOrBlank()) {
          showWebError(
            nativeString("appLoadErrorPrefix", R.string.app_load_error_prefix)
              .replace("{detail}", probe.bootError)
          )
          return@launch
        }
      }

      if (webView === wv && !isWebContentReadyState.value && webErrorState.value == null && !triedFileFallback) {
        triedFileFallback = true
        Log.w("KuroTube-Web", "Watchdog fallback to file:///android_asset/index.html")
        wv.post {
          if (webView === wv && !isWebContentReadyState.value) {
            wv.loadUrl("file:///android_asset/index.html")
          }
        }
      }

      for (attempt in 0 until 32) {
        if (webView !== wv || isWebContentReadyState.value || webErrorState.value != null) return@launch
        delay(250L)
        val probe = checkWebMountStatus(wv)
        if (probe.visible) {
          forceRepaintAndSignalReady(wv)
          return@launch
        }
        if (!probe.bootError.isNullOrBlank()) {
          showWebError(
            nativeString("appLoadErrorPrefix", R.string.app_load_error_prefix)
              .replace("{detail}", probe.bootError)
          )
          return@launch
        }
      }

      if (webView === wv && !isWebContentReadyState.value && webErrorState.value == null) {
        showWebError(nativeString("appUnresponsiveError", R.string.app_unresponsive_error))
      }
    }
  }

  @SuppressLint("WebViewApiAvailability")
  private fun forceRepaintAndSignalReady(wv: WebView) {
    wv.post {
      if (webView !== wv) return@post
      watchdogJob?.cancel()
      watchdogJob = null
      refreshWebViewLayout(wv, dispatchResize = false)
      webErrorState.value = null
      try {
        wv.postVisualStateCallback(
          System.nanoTime(),
          object : WebView.VisualStateCallback() {
            override fun onComplete(requestId: Long) {
              markWebReady()
            }
          }
        )
        wv.postDelayed({ markWebReady() }, 120L)
        return@post
      } catch (_: Throwable) {}
      wv.postDelayed({ markWebReady() }, 40L)
    }
  }

  @SuppressLint("SetJavaScriptEnabled")
  private fun createKuroWebView(ctx: Context): WebView {
    return WebView(ctx).apply {
      visibility = View.VISIBLE
      alpha = 1f
      isFocusable = true
      isFocusableInTouchMode = true
      overScrollMode = View.OVER_SCROLL_NEVER
      isVerticalScrollBarEnabled = false
      isHorizontalScrollBarEnabled = false
      layoutParams = ViewGroup.LayoutParams(
        ViewGroup.LayoutParams.MATCH_PARENT,
        ViewGroup.LayoutParams.MATCH_PARENT
      )
      setBackgroundColor(activeOpeningBgInt)
      setLayerType(View.LAYER_TYPE_NONE, null)

      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
        try {
          setRendererPriorityPolicy(WebView.RENDERER_PRIORITY_IMPORTANT, false)
        } catch (_: Throwable) {}
      }

      settings.apply {
        javaScriptEnabled = true
        domStorageEnabled = true
        @Suppress("DEPRECATION")
        databaseEnabled = true
        allowFileAccess = true
        allowContentAccess = true
        @Suppress("DEPRECATION")
        allowFileAccessFromFileURLs = true
        @Suppress("DEPRECATION")
        allowUniversalAccessFromFileURLs = true
        mediaPlaybackRequiresUserGesture = false
        mixedContentMode = WebSettings.MIXED_CONTENT_ALWAYS_ALLOW
        useWideViewPort = true
        loadWithOverviewMode = false
        setSupportZoom(false)
        builtInZoomControls = false
        displayZoomControls = false
        textZoom = 100
        defaultTextEncodingName = "utf-8"
        cacheMode = WebSettings.LOAD_DEFAULT
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
          safeBrowsingEnabled = false
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
          isAlgorithmicDarkeningAllowed = false
        }
      }

      addOnAttachStateChangeListener(object : View.OnAttachStateChangeListener {
        override fun onViewAttachedToWindow(v: View) {
          onResume()
          resumeTimers()
          requestLayout()
        }

        override fun onViewDetachedFromWindow(v: View) = Unit
      })

      addJavascriptInterface(VolumeBridge(ctx) { webView }, "AndroidVolume")
      addJavascriptInterface(PermissionBridge(this@MainActivity), "AndroidPermission")
      addJavascriptInterface(TelemetryBridge(this@MainActivity), "AndroidTelemetry")
      addJavascriptInterface(
        SplashBridge(this@MainActivity) {
          forceRepaintAndSignalReady(this)
        },
        "AndroidSplash"
      )
      addJavascriptInterface(VoiceSearchBridge(this@MainActivity), "AndroidVoiceSearch")
      addJavascriptInterface(PlayerBridge(this@MainActivity), "AndroidPlayer")

      webChromeClient = object : WebChromeClient() {
        override fun getDefaultVideoPoster(): Bitmap {
          return createBitmap(1, 1)
        }

        override fun onPermissionRequest(request: PermissionRequest?) {
          if (request == null) return
          runOnUiThread {
            val resources = request.resources ?: emptyArray()
            val wantsCamera = resources.contains(PermissionRequest.RESOURCE_VIDEO_CAPTURE)
            val wantsAudio = resources.contains(PermissionRequest.RESOURCE_AUDIO_CAPTURE)
            val hasCamera = ContextCompat.checkSelfPermission(
              ctx,
              Manifest.permission.CAMERA
            ) == PackageManager.PERMISSION_GRANTED
            val hasAudio = ContextCompat.checkSelfPermission(
              ctx,
              Manifest.permission.RECORD_AUDIO
            ) == PackageManager.PERMISSION_GRANTED

            val missingAndroidPermissions = mutableListOf<String>()
            if (wantsCamera && !hasCamera) {
              missingAndroidPermissions.add(Manifest.permission.CAMERA)
            }
            if (wantsAudio && !hasAudio) {
              missingAndroidPermissions.add(Manifest.permission.RECORD_AUDIO)
            }

            if (missingAndroidPermissions.isNotEmpty()) {
              pendingWebPermissionRequest?.deny()
              pendingWebPermissionRequest = request
              webMediaPermissionLauncher.launch(missingAndroidPermissions.toTypedArray())
              return@runOnUiThread
            }

            val granted = mutableListOf<String>()
            if (wantsCamera && hasCamera) {
              granted.add(PermissionRequest.RESOURCE_VIDEO_CAPTURE)
            }
            if (wantsAudio && hasAudio) {
              granted.add(PermissionRequest.RESOURCE_AUDIO_CAPTURE)
            }

            if (granted.isNotEmpty()) {
              request.grant(granted.toTypedArray())
            } else {
              request.deny()
            }
          }
        }

        override fun onGeolocationPermissionsShowPrompt(
          origin: String?,
          callback: GeolocationPermissions.Callback?
        ) {
          if (callback == null) return
          runOnUiThread {
            if (hasLocationPermissionCompat()) {
              callback.invoke(origin, true, false)
            } else {
              pendingGeolocationCallback?.invoke(pendingGeolocationOrigin, false, false)
              pendingGeolocationOrigin = origin
              pendingGeolocationCallback = callback
              locationPermissionsLauncher.launch(
                arrayOf(
                  Manifest.permission.ACCESS_FINE_LOCATION,
                  Manifest.permission.ACCESS_COARSE_LOCATION
                )
              )
            }
          }
        }

        override fun onShowCustomView(view: View, callback: CustomViewCallback) {
          showCustomView(view, callback)
        }

        override fun onHideCustomView() {
          hideCustomView()
        }

        override fun onShowFileChooser(
          webView: WebView?,
          filePathCallback: ValueCallback<Array<Uri>>?,
          fileChooserParams: FileChooserParams?
        ): Boolean {
          return handleShowFileChooser(filePathCallback, fileChooserParams)
        }

        override fun onConsoleMessage(consoleMessage: ConsoleMessage): Boolean {
          Log.d(
            "KuroTube-JS",
            "${consoleMessage.message()} [${consoleMessage.sourceId()}:${consoleMessage.lineNumber()}]"
          )
          return true
        }
      }

      webViewClient = buildKuroWebViewClient(ctx)
    }
  }

  private fun buildKuroWebViewClient(ctx: Context): WebViewClient {
    return object : WebViewClient() {
      override fun onRenderProcessGone(
        view: WebView,
        detail: RenderProcessGoneDetail
      ): Boolean {
        val didCrash = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
          detail.didCrash()
        } else {
          false
        }
        Log.e("KuroTube-Web", "onRenderProcessGone detected (crash: $didCrash)")
        cleanupWebViewInstance(view, detachFromParent = true)
        crashCount++
        if (crashCount <= 2) {
          triedFileFallback = false
          isWebContentReadyState.value = false
          webViewContainer?.post { mountNewWebView() }
        } else {
          showWebError(nativeString("rendererStoppedError", R.string.renderer_stopped_error))
        }
        return true
      }

      override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
        Log.d("KuroTube-Web", "shouldOverrideUrlLoading: ${request.url}")
        return false
      }

      override fun shouldInterceptRequest(
        view: WebView,
        request: WebResourceRequest
      ): WebResourceResponse? {
        return interceptKuroAssetRequest(ctx, request)
      }

      override fun onScaleChanged(view: WebView, oldScale: Float, newScale: Float) {
        super.onScaleChanged(view, oldScale, newScale)
        val baseDensity = ctx.resources.displayMetrics.density
        if (baseDensity > 0f && kotlin.math.abs(newScale - baseDensity) > baseDensity * 0.03f) {
          view.post {
            view.evaluateJavascript(
              "(function(){var m=document.querySelector('meta[name=\"viewport\"]');if(m){m.setAttribute('content','width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover');}})();",
              null
            )
          }
        }
      }

      override fun onPageStarted(view: WebView, url: String?, favicon: Bitmap?) {
        super.onPageStarted(view, url, favicon)
        Log.d("KuroTube-Web", "Page started loading: $url")
      }

      override fun onPageCommitVisible(view: WebView, url: String?) {
        super.onPageCommitVisible(view, url)
        if (!hasActiveCustomView()) {
          view.visibility = View.VISIBLE
        }
        view.requestLayout()
      }

      override fun onPageFinished(view: WebView, url: String?) {
        super.onPageFinished(view, url)
        Log.d("KuroTube-Web", "Page finished loading: $url")
        if (url == null || url == "about:blank") return
        view.post { dispatchDeviceVolumeToWeb() }
        fun checkMounted(remainingChecks: Int) {
          if (webView !== view || isWebContentReadyState.value) return
          view.evaluateJavascript(VISIBLE_CHECK_JS) { rawJson ->
            val parsed = try {
              val unwrapped = if (rawJson != null && rawJson.startsWith("\"")) {
                JSONObject("{\"v\":$rawJson}").optString("v")
              } else {
                rawJson
              }
              JSONObject(unwrapped ?: "{}")
            } catch (_: Throwable) {
              JSONObject()
            }
            val ready = parsed.optBoolean("ready", false)
            val bootError = parsed.optString("bootError", "").takeIf { it.isNotBlank() && it != "null" }
            if (ready) {
              forceRepaintAndSignalReady(view)
            } else if (!bootError.isNullOrBlank()) {
              showWebError(
                nativeString("appLoadErrorPrefix", R.string.app_load_error_prefix)
                  .replace("{detail}", bootError)
              )
            } else if (remainingChecks > 0) {
              view.postDelayed({ checkMounted(remainingChecks - 1) }, 200L)
            }
          }
        }
        view.post { checkMounted(remainingChecks = 20) }
      }

      override fun onReceivedHttpError(
        view: WebView,
        request: WebResourceRequest,
        errorResponse: WebResourceResponse
      ) {
        if (request.isForMainFrame) {
          Log.e("KuroTube-Web", "MainFrame HTTP ${errorResponse.statusCode} on ${request.url}")
        }
      }

      override fun onReceivedError(
        view: WebView,
        request: WebResourceRequest,
        error: WebResourceError
      ) {
        if (request.isForMainFrame) {
          val desc = error.description?.toString() ?: "Unknown error"
          Log.e("KuroTube-Web", "MainFrame WebResourceError on ${request.url}: $desc")
          if (!triedFileFallback && request.url.toString().startsWith("https://kurotube.app")) {
            triedFileFallback = true
            view.loadUrl("file:///android_asset/index.html")
          } else {
            showWebError(desc)
          }
        }
      }
    }
  }

  companion object {
    private val SUPPORTED_LANGS = setOf("en", "id", "ar", "es", "hi", "ja", "ko", "nl", "pt", "ru", "th", "zh")
    private const val PREFS_OPENING_BG = "kurotube_opening_prefs"
    private const val PREFS_LANG = "kurotube_lang_prefs"
    private const val PREFS_NATIVE_I18N = "kurotube_native_i18n_prefs"
    private const val KEY_APP_LANG = "app_language"
    private const val KEY_NATIVE_EN_JSON = "en_native_json"
    private const val KEY_NATIVE_LANG = "native_strings_lang"
    private const val PREFS_PERM = "kurotube_permission_prefs"
    private const val KEY_INITIAL_PERMS_REQUESTED = "initial_perms_requested"
    private const val KEY_ALL_FILES_PROMPTED = "all_files_prompted"
    private const val VISIBLE_CHECK_JS =
      "(function(){ try { var be=window.__kuroBootError||null; var m=Boolean(window.__kuroAppMounted); var rs=document.readyState||''; var r=document.getElementById('root'); if(!r) return JSON.stringify({ready:false,count:-1,readyState:rs,mounted:m,bootError:be}); var rect=r.getBoundingClientRect(); var cnt=r.childElementCount||0; var vis=false; if(cnt>0 && rect.width>0 && rect.height>0){ for(var i=0;i<r.children.length;i++){ var c=r.children[i]; var cr=c.getBoundingClientRect(); var cs=window.getComputedStyle(c); if(cr.width>0 && cr.height>0 && cs.display!=='none' && cs.visibility!=='hidden' && parseFloat(cs.opacity||'1')>0){ vis=true; break; } } } if(!vis && m && cnt>0) vis=true; return JSON.stringify({ready:vis,count:cnt,readyState:rs,mounted:m,bootError:be}); } catch(e){ return JSON.stringify({ready:false,count:-1,readyState:'',mounted:false,bootError:String(e&&e.message||e)}); } })()"
  }
}

@Volatile
private var cachedIndexHtmlBytes: ByteArray? = null

private fun loadBundledIndexHtmlBytes(context: Context): ByteArray? {
  cachedIndexHtmlBytes?.let { return it }
  val candidates = listOf("index.html", "dist/index.html")
  for (path in candidates) {
    try {
      val bytes = context.assets.open(path).use { it.readBytes() }
      if (bytes.isNotEmpty()) {
        cachedIndexHtmlBytes = bytes
        return bytes
      }
    } catch (_: Exception) {}
  }
  return null
}

private fun hasBundledIndexHtml(context: Context): Boolean {
  if (cachedIndexHtmlBytes != null) return true
  val candidates = listOf("index.html", "dist/index.html")
  for (path in candidates) {
    try {
      context.assets.open(path).use { return true }
    } catch (_: Exception) {}
  }
  return false
}



private fun interceptKuroAssetRequest(
  ctx: Context,
  request: WebResourceRequest
): WebResourceResponse? {
  val url = request.url
  if (url.host == "cdn.jsdelivr.net" && url.path?.endsWith("KuroFont.woff2") == true) {
    try {
      val stream = ctx.assets.open("KuroFont.woff2")
      return WebResourceResponse("font/woff2", null, stream)
    } catch (_: Exception) {}
  }

  if (url.host?.equals("kurotube.app", ignoreCase = true) == true) {
    val rawPath = url.path?.removePrefix("/") ?: ""
    if (rawPath == "sw.js") {
      val unregisterJs =
        "self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.registration.unregister()));"
      val swBytes = unregisterJs.toByteArray(Charsets.UTF_8)
      return WebResourceResponse(
        "application/javascript",
        "UTF-8",
        200,
        "OK",
        mapOf(
          "Content-Type" to "application/javascript; charset=utf-8",
          "Cache-Control" to "no-store, no-cache, must-revalidate",
          "Content-Length" to swBytes.size.toString(),
          "Access-Control-Allow-Origin" to "*"
        ),
        ByteArrayInputStream(swBytes)
      )
    }
    val mimeType = when {
      rawPath.endsWith(".png") -> "image/png"
      rawPath.endsWith(".jpg") || rawPath.endsWith(".jpeg") -> "image/jpeg"
      rawPath.endsWith(".svg") -> "image/svg+xml"
      rawPath.endsWith(".webp") -> "image/webp"
      rawPath.endsWith(".mp4") -> "video/mp4"
      rawPath.endsWith(".webm") -> "video/webm"
      rawPath.endsWith(".mp3") -> "audio/mpeg"
      rawPath.endsWith(".wav") -> "audio/wav"
      rawPath.endsWith(".ogg") -> "audio/ogg"
      rawPath.endsWith(".json") -> "application/json"
      rawPath.endsWith(".css") -> "text/css"
      rawPath.endsWith(".js") || rawPath.endsWith(".mjs") -> "application/javascript"
      rawPath.endsWith(".woff2") -> "font/woff2"
      rawPath.endsWith(".woff") -> "font/woff"
      rawPath.endsWith(".ttf") -> "font/ttf"
      rawPath.endsWith(".html") || rawPath.isEmpty() -> "text/html"
      else -> "application/octet-stream"
    }

    val isBinary = mimeType.startsWith("video/") ||
      mimeType.startsWith("audio/") ||
      mimeType.startsWith("image/") ||
      mimeType.startsWith("font/")

    val webpPath = if (rawPath.endsWith(".png", ignoreCase = true)) {
      rawPath.dropLast(4) + ".webp"
    } else null

    val candidatePaths = listOfNotNull(
      if (rawPath.isEmpty()) "index.html" else null,
      if (rawPath.isEmpty()) "dist/index.html" else null,
      rawPath.takeIf { it.isNotEmpty() },
      webpPath,
      "dist/$rawPath".takeIf { rawPath.isNotEmpty() },
      "assets/$rawPath".takeIf { rawPath.isNotEmpty() },
      webpPath?.let { "assets/$it" },
      "dist/assets/$rawPath".takeIf { rawPath.isNotEmpty() },
      if (rawPath.endsWith("KuropeningH.mp4")) "KuropeningH.mp4" else null,
      if (rawPath.endsWith("KuropeningV.mp4")) "KuropeningV.mp4" else null,
      if (rawPath.endsWith("introsfx.mp3")) "introsfx.mp3" else null,
      if (rawPath.endsWith("KuroFont.woff2")) "KuroFont.woff2" else null,
      if (rawPath.endsWith("KuroLogo.png") || rawPath.contains("KuroLogo_")) "KuroLogo.png" else null,
      if (rawPath.endsWith("KuroCoin.png") || rawPath.contains("KuroCoin_")) "KuroCoin.png" else null,
      if (rawPath.endsWith("KuroApp.png")) "KuroApp.png" else null,
      if (rawPath.endsWith("KuroCon.png") || rawPath.contains("KuroCon_d7671897") || rawPath.contains("KuroCon_7f86e241") || rawPath.endsWith("favicon.png") || rawPath.endsWith("icon_transparent.png") || rawPath.endsWith("icon_trimmed.png")) "KuroCon.png" else null,
      if (rawPath.endsWith("KuroCon_clean.png")) "KuroCon_clean.png" else null,
      if (rawPath.endsWith("icon.png")) "icon.png" else null
    )

    val rangeHeader = request.requestHeaders
      ?.entries
      ?.firstOrNull { it.key.equals("Range", ignoreCase = true) }
      ?.value

    for (candidate in candidatePaths) {
      val resolvedMimeType = if (candidate.endsWith(".webp", ignoreCase = true)) "image/webp" else mimeType
      try {
        var afd: AssetFileDescriptor? = null
        try {
          afd = ctx.assets.openFd(candidate)
        } catch (_: Exception) {}

        if (isBinary && rangeHeader != null && rangeHeader.startsWith("bytes=", ignoreCase = true)) {
          val totalSizeLong: Long
          var bufferedBytes: ByteArray? = null
          if (afd != null && afd.length >= 0) {
            totalSizeLong = afd.length
          } else {
            bufferedBytes = ctx.assets.open(candidate).use { it.readBytes() }
            totalSizeLong = bufferedBytes.size.toLong()
          }

          if (totalSizeLong > 0L) {
            val rangeValue = rangeHeader.substringAfter("=").substringBefore(",").trim()
            val parts = rangeValue.split("-")
            val start: Long
            val end: Long
            if (parts[0].isEmpty() && parts.size > 1 && parts[1].isNotEmpty()) {
              val suffix = parts[1].toLongOrNull() ?: totalSizeLong
              start = (totalSizeLong - suffix).coerceAtLeast(0L)
              end = totalSizeLong - 1L
            } else {
              start = parts[0].toLongOrNull() ?: 0L
              end = if (parts.size > 1 && parts[1].isNotEmpty()) {
                (parts[1].toLongOrNull() ?: (totalSizeLong - 1L)).coerceAtMost(totalSizeLong - 1L)
              } else {
                totalSizeLong - 1L
              }
            }
            if (start < 0L || start >= totalSizeLong || end < start) {
              afd?.close()
              return WebResourceResponse(
                resolvedMimeType,
                null,
                416,
                "Range Not Satisfiable",
                mapOf(
                  "Content-Range" to "bytes */$totalSizeLong",
                  "Access-Control-Allow-Origin" to "*"
                ),
                ByteArrayInputStream(ByteArray(0))
              )
            }
            val chunkLen = (end - start + 1L).coerceAtLeast(0L)
            val rangeStream: InputStream = if (afd != null) {
              val rawStream = afd.createInputStream()
              var skipped = 0L
              while (skipped < start) {
                val s = rawStream.skip(start - skipped)
                if (s <= 0L) {
                  if (rawStream.read() == -1) break
                  skipped += 1L
                } else {
                  skipped += s
                }
              }
              object : FilterInputStream(rawStream) {
                private var remaining = chunkLen
                override fun read(): Int {
                  if (remaining <= 0L) return -1
                  val b = super.read()
                  if (b != -1) remaining -= 1L
                  return b
                }
                override fun read(b: ByteArray, off: Int, len: Int): Int {
                  if (remaining <= 0L) return -1
                  val toRead = len.toLong().coerceAtMost(remaining).toInt()
                  val n = super.read(b, off, toRead)
                  if (n > 0) remaining -= n.toLong()
                  return n
                }
                override fun close() {
                  try {
                    super.close()
                  } finally {
                    try { afd.close() } catch (_: Exception) {}
                  }
                }
              }
            } else {
              val src = bufferedBytes!!
              ByteArrayInputStream(src, start.toInt(), chunkLen.toInt())
            }
            val headers = mutableMapOf(
              "Content-Type" to resolvedMimeType,
              "Content-Range" to "bytes $start-$end/$totalSizeLong",
              "Content-Length" to chunkLen.toString(),
              "Accept-Ranges" to "bytes",
              "Cache-Control" to "public, max-age=3600",
              "Access-Control-Allow-Origin" to "*"
            )
            return WebResourceResponse(
              resolvedMimeType,
              null,
              206,
              "Partial Content",
              headers,
              rangeStream
            )
          } else {
            afd?.close()
          }
        }

        val isHtmlCandidate = candidate == "index.html" || candidate == "dist/index.html"
        val contentLengthHeader: String?
        val stream: InputStream = if (isHtmlCandidate) {
          afd?.close()
          val bytes = loadBundledIndexHtmlBytes(ctx)
            ?: ctx.assets.open(candidate).use { it.readBytes() }
          contentLengthHeader = bytes.size.toString()
          ByteArrayInputStream(bytes)
        } else if (afd != null && afd.length >= 0) {
          contentLengthHeader = afd.length.toString()
          val rawStream = afd.createInputStream()
          object : FilterInputStream(rawStream) {
            override fun close() {
              try {
                super.close()
              } finally {
                try { afd.close() } catch (_: Exception) {}
              }
            }
          }
        } else {
          afd?.close()
          contentLengthHeader = null
          ctx.assets.open(candidate)
        }

        val contentTypeHeader = if (isBinary) resolvedMimeType else "$resolvedMimeType; charset=utf-8"
        val cacheControl = if (resolvedMimeType == "text/html") {
          "no-store, no-cache, must-revalidate"
        } else {
          "public, max-age=3600"
        }
        val headers = mutableMapOf(
          "Content-Type" to contentTypeHeader,
          "Cache-Control" to cacheControl,
          "Access-Control-Allow-Origin" to "*"
        )
        if (isBinary) {
          headers["Accept-Ranges"] = "bytes"
        }
        if (contentLengthHeader != null) {
          headers["Content-Length"] = contentLengthHeader
        }
        val encoding = if (isBinary) null else "UTF-8"
        return WebResourceResponse(
          resolvedMimeType,
          encoding,
          200,
          "OK",
          headers,
          stream
        )
      } catch (_: Exception) {}
    }

    return WebResourceResponse(
      "text/plain",
      "UTF-8",
      404,
      "Not Found",
      mapOf("Access-Control-Allow-Origin" to "*"),
      ByteArrayInputStream(ByteArray(0))
    )
  }
  return null
}

@Composable
fun KuroTubeNativeErrorOverlay(
  errorDetail: String? = null,
  mascotDesc: String = stringResource(id = R.string.mascot_logo_desc),
  titleText: String = stringResource(id = R.string.error_load_title),
  fallbackText: String = stringResource(id = R.string.error_load_fallback),
  retryText: String = stringResource(id = R.string.action_retry),
  onRetry: () -> Unit
) {
  Box(
    modifier = Modifier
      .fillMaxSize()
      .background(androidx.compose.ui.graphics.Color(0xFF00040C))
      .padding(24.dp)
      .testTag("native_error_overlay"),
    contentAlignment = Alignment.Center
  ) {
    Column(
      horizontalAlignment = Alignment.CenterHorizontally,
      verticalArrangement = Arrangement.Center,
      modifier = Modifier.widthIn(max = 420.dp)
    ) {
      Image(
        painter = painterResource(id = R.drawable.kuroapp),
        contentDescription = mascotDesc,
        contentScale = ContentScale.Fit,
        modifier = Modifier
          .size(84.dp)
          .clip(RoundedCornerShape(20.dp))
      )
      Spacer(modifier = Modifier.height(16.dp))
      Text(
        text = titleText,
        color = androidx.compose.ui.graphics.Color.White,
        style = MaterialTheme.typography.titleLarge,
        fontWeight = FontWeight.Bold,
        textAlign = TextAlign.Center
      )
      Spacer(modifier = Modifier.height(8.dp))
      Text(
        text = errorDetail?.takeIf { it.isNotBlank() } ?: fallbackText,
        color = androidx.compose.ui.graphics.Color(0xFF94A3B8),
        style = MaterialTheme.typography.bodyMedium,
        textAlign = TextAlign.Center
      )
      Spacer(modifier = Modifier.height(20.dp))
      Button(
        onClick = onRetry,
        colors = ButtonDefaults.buttonColors(
          containerColor = androidx.compose.ui.graphics.Color(0xFF2596BE),
          contentColor = androidx.compose.ui.graphics.Color.White
        ),
        modifier = Modifier
          .height(48.dp)
          .testTag("retry_webview_button")
      ) {
        Text(
          text = retryText,
          fontWeight = FontWeight.SemiBold
        )
      }
    }
  }
}

@Composable
fun KuroTubeNativeLoadingOverlay() {
  Box(
    modifier = Modifier
      .fillMaxSize()
      .background(androidx.compose.ui.graphics.Color(0xFF00040C))
      .testTag("native_loading_overlay")
  )
}
