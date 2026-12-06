package com.kurotube.app

import android.content.Context
import android.content.res.Resources
import android.graphics.Color
import android.os.Build
import android.util.TypedValue
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.compose.ui.test.onNodeWithTag
import androidx.test.core.app.ApplicationProvider
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.Robolectric
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config

@RunWith(RobolectricTestRunner::class)
@Config(sdk = [36])
class ExampleRobolectricTest {

  @get:Rule
  val composeTestRule = createAndroidComposeRule<MainActivity>()

  @Test
  fun `read string from context`() {
    val context = ApplicationProvider.getApplicationContext<Context>()
    val appName = context.getString(R.string.app_name)
    assertEquals("KuroTube", appName)
    assertEquals("Failed to Load Page", context.getString(R.string.error_load_title))
    assertTrue("Expected com.kurotube.app applicationId prefix", BuildConfig.APPLICATION_ID.startsWith("com.kurotube.app"))
    assertEquals(BuildConfig.APPLICATION_ID, context.packageName)
    assertEquals("1.1.8+Stable.202611292200", BuildConfig.VERSION_NAME)
  }

  @Test
  fun `bundled web assets exist and contain root element`() {
    val context = ApplicationProvider.getApplicationContext<Context>()
    val html = context.assets.open("index.html").bufferedReader().use { it.readText() }
    assertTrue("Expected root div in bundled index.html", html.contains("id=\"root\""))
    assertTrue("Expected classic IIFE script tag in bundled index.html", html.contains("<script>(function(){"))
    assertTrue("Bundled classic script must not contain import.meta", !html.contains("import.meta"))
    assertTrue("Expected version 1.1.8+Stable.202611292200 in bundled index.html", html.contains("1.1.8+Stable.202611292200"))
    assertTrue("Expected voice listening indicator in bundled index.html", html.contains("voice-listening-indicator"))
    assertTrue("Expected AndroidVoiceSearch bridge hook in bundled index.html", html.contains("AndroidVoiceSearch"))
    assertTrue("Expected creator channel actions in bundled index.html", html.contains("channel-actions-creator"))
    assertTrue("Expected non-creator channel actions in bundled index.html", html.contains("channel-actions-visitor"))
    assertTrue("Expected interactive thumbnail card in bundled index.html", html.contains("video_thumbnail_card"))
    assertTrue("Expected interactive thumbnail scrubber in bundled index.html", html.contains("thumb_interactive_scrubber"))
    assertTrue("Expected upgraded demo channel names in bundled index.html", html.contains("Kagero Renderworks") && html.contains("Hibiki Soundcraft") && html.contains("Pelagic & Polar"))
    assertTrue("Expected landscape horizontal player controls in bundled index.html", html.contains("landscape_center_play_button") && html.contains("landscape_background_button"))
    assertTrue("Expected Android fullscreen back hook in bundled index.html", html.contains("onAndroidFullscreenBack"))
    assertTrue("Expected opening selector & BG detector hooks in bundled index.html", html.contains("opening_splash_container") && html.contains("home_underlay_wrapper"))
    assertTrue("Expected sliding bottom nav indicator & GPU drawer hooks in bundled index.html", html.contains("bottom_nav_active_indicator") && html.contains("mobile_drawer_panel"))
    assertTrue("Expected 6-category KuroShop carousel hook in bundled index.html", html.contains("shop_category_carousel"))
  }

  @Test
  fun `manifest declares RECORD_AUDIO permission for voice search`() {
    val context = ApplicationProvider.getApplicationContext<Context>()
    val pkgInfo = context.packageManager.getPackageInfo(
      context.packageName,
      android.content.pm.PackageManager.GET_PERMISSIONS
    )
    val permissions = pkgInfo.requestedPermissions?.toList().orEmpty()
    assertTrue("Expected RECORD_AUDIO permission", permissions.contains(android.Manifest.permission.RECORD_AUDIO))
  }

  private fun findHostedWebView(activity: MainActivity): android.webkit.WebView? {
    fun scan(view: android.view.View): android.webkit.WebView? {
      if (view is android.webkit.WebView) return view
      if (view is android.view.ViewGroup) {
        for (i in 0 until view.childCount) {
          scan(view.getChildAt(i))?.let { return it }
        }
      }
      return null
    }
    return scan(activity.window.decorView)
  }

  @Test
  fun `launch MainActivity displays WebView without native logo intro overlay`() {
    composeTestRule.waitForIdle()
    val wv = findHostedWebView(composeTestRule.activity)
    assertTrue("Expected native-hosted WebView to be attached", wv != null && wv.isAttachedToWindow)
    assertEquals(android.view.View.VISIBLE, wv!!.visibility)
    assertEquals(1f, wv.alpha, 0.001f)
    assertEquals(android.view.View.LAYER_TYPE_NONE, wv.layerType)
    assertTrue("Expected JavaScript enabled", wv.settings.javaScriptEnabled)
    assertTrue("Expected DOM storage enabled", wv.settings.domStorageEnabled)
    assertFalse("Expected unmuted opening playback allowed without gesture", wv.settings.mediaPlaybackRequiresUserGesture)
    composeTestRule.onNodeWithTag("native_intro_overlay").assertDoesNotExist()
    composeTestRule.onNodeWithTag("native_intro_video").assertDoesNotExist()
    composeTestRule.onNodeWithTag("native_error_overlay").assertDoesNotExist()
  }

  @Test
  fun `onIntroFinished keeps WebView visible and loads virtual host`() {
    composeTestRule.waitForIdle()
    composeTestRule.activityRule.scenario.onActivity { activity ->
      activity.onIntroFinished()
    }
    composeTestRule.waitForIdle()

    val wv = findHostedWebView(composeTestRule.activity)
    assertTrue("Expected WebView to remain attached", wv != null && wv.isAttachedToWindow)
    assertEquals(android.view.View.VISIBLE, wv!!.visibility)
    assertEquals(1f, wv.alpha, 0.001f)
    assertTrue("Expected WebView parent to be visible", (wv.parent as? android.view.View)?.visibility == android.view.View.VISIBLE)

    val client = wv.webViewClient
    val response = client.shouldInterceptRequest(
      wv,
      object : android.webkit.WebResourceRequest {
        override fun getUrl(): android.net.Uri = android.net.Uri.parse("https://kurotube.app/")
        override fun isForMainFrame(): Boolean = true
        override fun isRedirect(): Boolean = false
        override fun hasGesture(): Boolean = false
        override fun getMethod(): String = "GET"
        override fun getRequestHeaders(): Map<String, String> = emptyMap()
      }
    )
    assertTrue("Expected non-null intercepted response for https://kurotube.app/", response != null)
    assertEquals(200, response!!.statusCode)
    assertEquals("text/html", response.mimeType)
    val body = response.data.bufferedReader().use { it.readText() }
    assertTrue("Expected root div in intercepted index.html", body.contains("id=\"root\""))
  }

  @Test
  fun `all 14 opening video assets are bundled valid MP4s and served same-origin`() {
    val context = ApplicationProvider.getApplicationContext<Context>()
    val assetPaths = listOf(
      "KuropeningH.mp4",
      "KuropeningV.mp4",
      "assets/aistudio/KuroopeningV720_a1932b90.mp4",
      "assets/aistudio/KuroopeningV1440_1306c1f8.mp4",
      "assets/aistudio/KuroopeningH720_48ca5bd7.mp4",
      "assets/aistudio/KuroopeningH1440_46ffb293.mp4",
      "assets/aistudio/Kuroopening1920x1200_32cbcd02.mp4",
      "assets/aistudio/Kuroopening2000x1200_06100cd5.mp4",
      "assets/aistudio/Kuroopening2560x1600_0a5a9f96.mp4",
      "assets/aistudio/Kuroopening2360x1640_30d91090.mp4",
      "assets/aistudio/Kuroopening2160x1620_28168cfd.mp4",
      "assets/aistudio/Kuroopening2266x1488_d67e0c5f.mp4",
      "assets/aistudio/Kuroopening2420x1668_91012482.mp4",
      "assets/aistudio/Kuroopening2316x1512_e2324993.mp4",
    )

    composeTestRule.waitForIdle()
    val wv = findHostedWebView(composeTestRule.activity)!!
    val client = wv.webViewClient

    assetPaths.forEach { assetName ->
      val header = ByteArray(12)
      val bytesRead = context.assets.open(assetName).use { it.read(header) }
      assertEquals("Expected readable header in $assetName", 12, bytesRead)
      val boxType = String(header, 4, 4, Charsets.US_ASCII)
      assertEquals("Expected ISO BMFF ftyp header in $assetName", "ftyp", boxType)

      val reqUrl = "https://kurotube.app/$assetName"
      val resp = client.shouldInterceptRequest(
        wv,
        object : android.webkit.WebResourceRequest {
          override fun getUrl(): android.net.Uri = android.net.Uri.parse(reqUrl)
          override fun isForMainFrame(): Boolean = false
          override fun isRedirect(): Boolean = false
          override fun hasGesture(): Boolean = false
          override fun getMethod(): String = "GET"
          override fun getRequestHeaders(): Map<String, String> = mapOf("Range" to "bytes=0-1023")
        }
      )
      assertTrue("Expected intercepted MP4 response for $reqUrl", resp != null && (resp.statusCode == 206 || resp.statusCode == 200))
      assertEquals("video/mp4", resp!!.mimeType)
      resp.data.close()
    }
  }

  @Test
  fun `cached OPENING_BG persists across launches and rejects pure black`() {
    composeTestRule.waitForIdle()
    val activity = composeTestRule.activity
    assertEquals("#00040C", activity.getActiveOpeningBgHex())

    // Pure black is rejected and falls back to #00040C
    activity.applyAndCacheOpeningBackground("#000000", "KuroopeningV720_a1932b90.mp4")
    composeTestRule.waitForIdle()
    assertEquals("#00040C", activity.getActiveOpeningBgHex())

    // Tablet #00010A is cached and applied early on next launch
    activity.applyAndCacheOpeningBackground("#00010A", "Kuroopening2560x1600_0a5a9f96.mp4")
    composeTestRule.waitForIdle()
    assertEquals("#00010A", activity.getActiveOpeningBgHex())
    assertEquals("#00010A", activity.getCachedOpeningBackgroundHex("Kuroopening2560x1600_0a5a9f96.mp4"))

    val relaunched = Robolectric.buildActivity(MainActivity::class.java).setup().get()
    assertEquals("#00010A", relaunched.getActiveOpeningBgHex())
    val decorBg = (relaunched.window.decorView.background as? android.graphics.drawable.ColorDrawable)?.color
    assertEquals(Color.parseColor("#00010A"), decorBg)
    if (Build.VERSION.SDK_INT < 35) {
      @Suppress("DEPRECATION")
      assertEquals(Color.parseColor("#00010A"), relaunched.window.statusBarColor)
      @Suppress("DEPRECATION")
      assertEquals(Color.parseColor("#00010A"), relaunched.window.navigationBarColor)
    }
    relaunched.finish()
  }

  @Test
  fun `splash theme uses transparent icon and zero duration in API 31`() {
    composeTestRule.waitForIdle()
    val theme: Resources.Theme = composeTestRule.activity.theme
    val tv = TypedValue()
    assertTrue(theme.resolveAttribute(android.R.attr.windowSplashScreenBackground, tv, true))
    assertEquals(Color.parseColor("#00040C"), tv.data)

    val iconTv = TypedValue()
    assertTrue(theme.resolveAttribute(android.R.attr.windowSplashScreenAnimatedIcon, iconTv, true))
    assertEquals(R.drawable.splash_empty, iconTv.resourceId)

    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
      val durTv = TypedValue()
      @Suppress("DEPRECATION")
      assertTrue(theme.resolveAttribute(android.R.attr.windowSplashScreenAnimationDuration, durTv, true))
      assertEquals(0, durTv.data)
    }
  }

  @Test
  fun `launcher intent resolves MainActivity class`() {
    val context = ApplicationProvider.getApplicationContext<Context>()
    val pm = context.packageManager
    val launchIntent = pm.getLaunchIntentForPackage(context.packageName)
    assertTrue("Expected non-null launch intent", launchIntent != null)
    assertEquals(MainActivity::class.java.name, launchIntent!!.component?.className)
    val mainActivityClass = Class.forName("com.kurotube.app.MainActivity")
    assertEquals(MainActivity::class.java, mainActivityClass)

    val launcherQuery = android.content.Intent(android.content.Intent.ACTION_MAIN).apply {
      addCategory(android.content.Intent.CATEGORY_LAUNCHER)
      setPackage(context.packageName)
    }
    val resolved = pm.queryIntentActivities(launcherQuery, 0)
    assertEquals("Expected exactly one LAUNCHER activity", 1, resolved.size)
    val activityInfo = resolved.first().activityInfo
    assertTrue("Expected launcher activity to be exported", activityInfo.exported)
    val launcherLabel = resolved.first().loadLabel(pm).toString()
    assertEquals("KuroTube", launcherLabel)

    val sortedApps = listOf("Gmail", "Maps", launcherLabel).sortedWith(String.CASE_INSENSITIVE_ORDER)
    assertEquals(listOf("Gmail", "KuroTube", "Maps"), sortedApps)
  }

  @Test
  fun `launcher icon resources decode cleanly with safe dimensions`() {
    val context = ApplicationProvider.getApplicationContext<Context>()
    val launcherDrawable = androidx.core.content.ContextCompat.getDrawable(context, R.mipmap.ic_launcher)
    val roundLauncherDrawable = androidx.core.content.ContextCompat.getDrawable(context, R.mipmap.ic_launcher_round)
    val foregroundDrawable = androidx.core.content.ContextCompat.getDrawable(context, R.drawable.ic_launcher_foreground)
    val logoDrawable = androidx.core.content.ContextCompat.getDrawable(context, R.drawable.ic_launcher_logo)
    val inAppDrawable = androidx.core.content.ContextCompat.getDrawable(context, R.drawable.kuroapp)

    assertTrue("Expected ic_launcher drawable", launcherDrawable != null)
    assertTrue("Expected ic_launcher_round drawable", roundLauncherDrawable != null)
    assertTrue("Expected ic_launcher_foreground drawable", foregroundDrawable != null)
    assertTrue("Expected ic_launcher_logo drawable", logoDrawable != null)
    assertTrue("Expected in-app kuroapp drawable", inAppDrawable != null)

    assertTrue(
      "Expected nodpi launcher logo width <= 512px to prevent launcher bitmap bloat, got ${logoDrawable!!.intrinsicWidth}",
      logoDrawable.intrinsicWidth in 1..512 && logoDrawable.intrinsicHeight in 1..512
    )
  }

  @Test
  fun `window insets pad webHost once and are consumed to prevent double bottom nav gap`() {
    composeTestRule.waitForIdle()
    val wv = findHostedWebView(composeTestRule.activity)!!
    val webHost = wv.parent as android.view.View
    val rootLayout = webHost.parent as android.view.View

    val rawInsets = androidx.core.view.WindowInsetsCompat.Builder()
      .setInsets(
        androidx.core.view.WindowInsetsCompat.Type.systemBars(),
        androidx.core.graphics.Insets.of(0, 72, 0, 144)
      )
      .build()

    val dispatched = androidx.core.view.ViewCompat.dispatchApplyWindowInsets(rootLayout, rawInsets)
    assertTrue("Expected rootLayout to consume WindowInsets so WebView avoids double inset", dispatched.isConsumed)
    assertEquals(72, webHost.paddingTop)
    assertEquals(144, webHost.paddingBottom)
  }

  @Test
  fun `immersive fullscreen clears webHost system bar insets and resets scroll to zero`() {
    composeTestRule.waitForIdle()
    val activity = composeTestRule.activity
    val wv = findHostedWebView(activity)!!
    val webHost = wv.parent as android.view.View
    val rootLayout = webHost.parent as android.view.View

    val rawInsets = androidx.core.view.WindowInsetsCompat.Builder()
      .setInsets(
        androidx.core.view.WindowInsetsCompat.Type.systemBars(),
        androidx.core.graphics.Insets.of(0, 96, 0, 144)
      )
      .build()

    androidx.core.view.ViewCompat.dispatchApplyWindowInsets(rootLayout, rawInsets)
    assertEquals(96, webHost.paddingTop)
    assertEquals(144, webHost.paddingBottom)

    composeTestRule.activityRule.scenario.onActivity { act ->
      wv.scrollTo(0, 286)
      act.setImmersiveFullScreen(true)
      androidx.core.view.ViewCompat.dispatchApplyWindowInsets(rootLayout, rawInsets)
    }
    composeTestRule.waitForIdle()

    assertEquals(0, webHost.paddingLeft)
    assertEquals(0, webHost.paddingTop)
    assertEquals(0, webHost.paddingRight)
    assertEquals(0, webHost.paddingBottom)
    assertEquals(0, wv.scrollY)
  }

  @Test
  fun `default app language is English and updateAppLanguage updates and persists across relaunches for all 12 languages`() {
    composeTestRule.waitForIdle()
    val activity = composeTestRule.activity
    assertEquals("en", activity.getActiveLanguageTag())
    assertEquals("en", activity.normalizeLangTag("fr-FR"))
    assertEquals("en", activity.normalizeLangTag(""))
    assertEquals("zh", activity.normalizeLangTag("zh_CN"))
    assertEquals("id", activity.normalizeLangTag("in_ID"))
    assertEquals("zh-CN", activity.toBcp47Tag("zh"))
    assertEquals("ja-JP", activity.toBcp47Tag("ja"))

    val supported = listOf("en", "id", "ar", "es", "hi", "ja", "ko", "nl", "pt", "ru", "th", "zh")
    supported.forEach { lang ->
      activity.updateAppLanguage(lang)
      composeTestRule.waitForIdle()
      assertEquals(lang, activity.getActiveLanguageTag())
    }

    val bridge = PermissionBridge(activity)
    bridge.syncNativeStrings("""{"actionRetry":"再読み込み"}""")
    bridge.setAppLanguage("ja")
    composeTestRule.waitForIdle()
    assertEquals("ja", activity.getActiveLanguageTag())
    assertEquals("再読み込み", activity.nativeString("actionRetry", R.string.action_retry))

    val relaunchedJa = Robolectric.buildActivity(MainActivity::class.java).setup().get()
    assertEquals("ja", relaunchedJa.getActiveLanguageTag())
    assertEquals("再読み込み", relaunchedJa.nativeString("actionRetry", R.string.action_retry))
    relaunchedJa.updateAppLanguage("zh_CN")
    composeTestRule.waitForIdle()
    assertEquals("zh", relaunchedJa.getActiveLanguageTag())
    assertEquals("重新加载", relaunchedJa.nativeString("actionRetry", R.string.action_retry))
    relaunchedJa.updateAppLanguage("en")
    relaunchedJa.finish()

    val relaunchedEn = Robolectric.buildActivity(MainActivity::class.java).setup().get()
    assertEquals("en", relaunchedEn.getActiveLanguageTag())
    relaunchedEn.finish()
  }

  @Test
  @Config(sdk = [36], qualifiers = "ko-rKR")
  fun `fresh launch under Korean system locale defaults to English native strings`() {
    val controller = Robolectric.buildActivity(MainActivity::class.java).setup()
    val act = controller.get()
    assertEquals("en", act.getActiveLanguageTag())
    assertEquals("Failed to Load Page", act.nativeString("errorLoadTitle", R.string.error_load_title))
    assertEquals("Reload", act.nativeString("actionRetry", R.string.action_retry))
    assertEquals(
      "Failed to load application: boom",
      act.nativeString("appLoadErrorPrefix", R.string.app_load_error_prefix).replace("{detail}", "boom")
    )
    act.finish()
  }

  @Test
  fun `manifest declares ordered primary and secondary device permissions including full storage and sensors`() {
    val context = ApplicationProvider.getApplicationContext<Context>()
    val pkgInfo = context.packageManager.getPackageInfo(
      context.packageName,
      android.content.pm.PackageManager.GET_PERMISSIONS
    )
    val permissions = pkgInfo.requestedPermissions?.toList().orEmpty()
    // Primary: Camera, Microphone, Storage / Media / Full device access
    assertTrue("Expected CAMERA permission", permissions.contains(android.Manifest.permission.CAMERA))
    assertTrue("Expected RECORD_AUDIO permission", permissions.contains(android.Manifest.permission.RECORD_AUDIO))
    assertTrue("Expected READ_MEDIA_IMAGES permission", permissions.contains("android.permission.READ_MEDIA_IMAGES"))
    assertTrue("Expected READ_MEDIA_VIDEO permission", permissions.contains("android.permission.READ_MEDIA_VIDEO"))
    assertTrue("Expected READ_MEDIA_AUDIO permission", permissions.contains("android.permission.READ_MEDIA_AUDIO"))
    if (Build.VERSION.SDK_INT <= 32) {
      assertTrue("Expected READ_EXTERNAL_STORAGE permission", permissions.contains(android.Manifest.permission.READ_EXTERNAL_STORAGE))
    }
    assertTrue("Expected MANAGE_EXTERNAL_STORAGE permission", permissions.contains("android.permission.MANAGE_EXTERNAL_STORAGE"))

    // Remaining: Phone, Contacts, Location, Calendar, Sensors, Notifications
    assertTrue("Expected READ_PHONE_STATE permission", permissions.contains(android.Manifest.permission.READ_PHONE_STATE))
    assertTrue("Expected READ_CONTACTS permission", permissions.contains(android.Manifest.permission.READ_CONTACTS))
    assertTrue("Expected ACCESS_FINE_LOCATION permission", permissions.contains(android.Manifest.permission.ACCESS_FINE_LOCATION))
    assertTrue("Expected ACCESS_COARSE_LOCATION permission", permissions.contains(android.Manifest.permission.ACCESS_COARSE_LOCATION))
    assertTrue("Expected READ_CALENDAR permission", permissions.contains(android.Manifest.permission.READ_CALENDAR))
    assertTrue("Expected BODY_SENSORS permission", permissions.contains(android.Manifest.permission.BODY_SENSORS))
    assertTrue("Expected ACTIVITY_RECOGNITION permission", permissions.contains("android.permission.ACTIVITY_RECOGNITION"))
    assertTrue("Expected POST_NOTIFICATIONS permission", permissions.contains(android.Manifest.permission.POST_NOTIFICATIONS))
  }

  @Test
  fun `PermissionBridge and TelemetryBridge return structured status json`() {
    composeTestRule.waitForIdle()
    val activity = composeTestRule.activity
    val bridge = PermissionBridge(activity)
    assertTrue(bridge.isAvailable())
    val json = org.json.JSONObject(bridge.getPermissionStatusesJson())
    assertTrue(json.has("camera"))
    assertTrue(json.has("audio"))
    assertTrue(json.has("storage"))
    assertTrue(json.has("allFilesAccess"))
    assertTrue(json.has("phone"))
    assertTrue(json.has("contacts"))
    assertTrue(json.has("location"))
    assertTrue(json.has("calendar"))
    assertTrue(json.has("sensors"))
    assertTrue(json.has("notifications"))
    assertTrue(json.has("storageMode"))

    val telemetry = TelemetryBridge(activity)
    assertTrue(telemetry.isAvailable())
    val telJson = org.json.JSONObject(telemetry.getSensorTelemetryJson())
    assertTrue(telJson.has("active"))
    assertTrue(telJson.has("moving"))
    assertTrue(telJson.has("sensorsPermGranted"))
  }

  @Test
  fun `first launch mandatory permissions exclude optional groups and sensors list targets Digital Health`() {
    composeTestRule.waitForIdle()
    val activity = composeTestRule.activity

    val mandatoryApi33 = activity.buildMandatoryFirstLaunchPermissionList(33)
    assertEquals(
      listOf(
        android.Manifest.permission.CAMERA,
        android.Manifest.permission.RECORD_AUDIO,
        "android.permission.READ_MEDIA_IMAGES",
        "android.permission.READ_MEDIA_VIDEO"
      ),
      mandatoryApi33
    )
    assertFalse("Music & audio must be optional", mandatoryApi33.contains("android.permission.READ_MEDIA_AUDIO"))
    assertFalse("Contacts must be optional", mandatoryApi33.contains(android.Manifest.permission.READ_CONTACTS))
    assertFalse("Phone must be optional", mandatoryApi33.contains(android.Manifest.permission.READ_PHONE_STATE))
    assertFalse("Location must be optional", mandatoryApi33.contains(android.Manifest.permission.ACCESS_FINE_LOCATION))
    assertFalse("Calendar must be optional", mandatoryApi33.contains(android.Manifest.permission.READ_CALENDAR))
    assertFalse("Body sensors must not prompt at first launch", mandatoryApi33.contains(android.Manifest.permission.BODY_SENSORS))
    assertFalse("Physical activity must not prompt at first launch", mandatoryApi33.contains("android.permission.ACTIVITY_RECOGNITION"))

    val mandatoryApi30 = activity.buildMandatoryFirstLaunchPermissionList(30)
    assertEquals(
      listOf(
        android.Manifest.permission.CAMERA,
        android.Manifest.permission.RECORD_AUDIO,
        android.Manifest.permission.READ_EXTERNAL_STORAGE,
        android.Manifest.permission.WRITE_EXTERNAL_STORAGE
      ),
      mandatoryApi30
    )

    val sensorsApi33 = activity.buildSensorsPermissionList(33)
    assertEquals(
      listOf(
        android.Manifest.permission.BODY_SENSORS,
        "android.permission.ACTIVITY_RECOGNITION"
      ),
      sensorsApi33
    )
  }
}
