/// <reference types="vite/client" />

interface Window {
  AndroidVolume?: {
    getVolume: () => number;
    setVolume: (ratio: number) => void;
    isAvailable?: () => boolean;
  };
  AndroidPermission?: {
    requestOfficialPermissions?: () => void;
    requestCameraPermission?: () => void;
    requestMicrophonePermission?: () => void;
    requestStoragePermission?: () => void;
    requestAllFilesAccess?: () => void;
    requestPhonePermission?: () => void;
    requestContactsPermission?: () => void;
    requestLocationPermission?: () => void;
    requestCalendarPermission?: () => void;
    requestSensorsPermission?: () => void;
    requestNotificationPermission?: () => void;
    hasCameraPermission?: () => boolean;
    hasAudioPermission?: () => boolean;
    hasStoragePermission?: () => boolean;
    hasAllFilesAccess?: () => boolean;
    hasPhonePermission?: () => boolean;
    hasContactsPermission?: () => boolean;
    hasLocationPermission?: () => boolean;
    hasCalendarPermission?: () => boolean;
    hasSensorsPermission?: () => boolean;
    hasNotificationPermission?: () => boolean;
    getPermissionStatusesJson?: () => string;
    getStorageSummaryJson?: () => string;
    setAppLanguage?: (langTag: string) => void;
    syncNativeEnStrings?: (json: string) => void;
    syncNativeStrings?: (json: string) => void;
    openAppSettings: () => boolean;
    openNotificationSettings?: () => boolean;
    isAvailable?: () => boolean;
  };
  AndroidTelemetry?: {
    getSensorTelemetryJson?: () => string;
    isAvailable?: () => boolean;
  };
  AndroidVoiceSearch?: {
    startListening: (langTag?: string) => void;
    stopListening: () => void;
    isAvailable: () => boolean;
  };
  AndroidSplash?: {
    onSplashReady: () => void;
    setFullScreen?: (fullScreen: boolean) => void;
    setScreenOrientation?: (landscape: boolean) => void;
    onIntroDone?: () => void;
    hasNativeIntro?: () => boolean;
    isNativeIntroDone?: () => boolean;
    setOpeningBackground?: (colorHex: string, fileName: string) => void;
    getCachedOpeningBackground?: (fileName: string) => string;
    requestIntroAudioFocus?: () => boolean;
    abandonIntroAudioFocus?: () => void;
    isAvailable?: () => boolean;
  };
  AndroidPlayer?: {
    enterPictureInPicture?: (aspectWidth: number, aspectHeight: number) => boolean;
    saveScreenshotDataUrl?: (dataUrl: string, fileName: string) => boolean;
    captureWebViewScreenshot?: (fileName: string) => boolean;
    shareVideoLink?: (title: string, url: string) => boolean;
    speakTts?: (text: string, langTag: string, rate: number) => boolean;
    stopTts?: () => void;
    setBackgroundPlayEnabled?: (enabled: boolean) => void;
    setExternalAutoPipEnabled?: (enabled: boolean) => void;
    setActivePlaybackState?: (playing: boolean) => void;
    setScreenBrightness?: (ratio: number) => void;
    getScreenBrightness?: () => number;
    isAvailable?: () => boolean;
  };
  onDeviceVolumeChange?: (ratio: number) => void;
  onAndroidPipChanged?: (isInPip: boolean) => void;
  onAndroidFullscreenBack?: () => boolean;
  onAndroidVoiceSearchState?: (state: string) => void;
  onAndroidVoiceSearchRms?: (level: number) => void;
  onAndroidVoiceSearchResult?: (transcript: string, isFinal: boolean) => void;
  onAndroidVoiceSearchError?: (code: string, message: string) => void;
  SpeechRecognition?: any;
  webkitSpeechRecognition?: any;
}
