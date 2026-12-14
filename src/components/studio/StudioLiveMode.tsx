import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence } from 'framer-motion';
import { acquireSharedAudioContext, releaseSharedAudioContext } from '../../utils/sharedAudioContext';
import {
  AudioLines,
  CalendarClock,
  Camera,
  Check,
  ChevronUp,
  Globe,
  Grid3X3,
  Link2,
  Loader2,
  Mic,
  MicOff,
  Pencil,
  Radio,
  RefreshCw,
  Settings,
  Share2,
  Sliders,
  Smartphone,
  Sparkles,
  Sun,
  Video,
  VideoOff,
  Wand2,
  X,
  Zap,
} from 'lucide-react';
import { AuthUser } from '../../services';
import { VideoDoc } from '../../types';
import { useMediaUrl } from '../../hooks/useMediaUrl';
import {
  acquireStudioCameraStream,
  applyHardwareTorch,
  applyLightingExposure,
} from '../../utils/studioCamera';
import { PremiereLivePanel } from './PremiereLivePanel';
import {
  AnimatedBackdrop,
  AnimatedBottomSheet,
  AnimatedExpandablePanel,
  AnimatedFade,
  AnimatedModalDialog,
} from '../common/MotionPrimitives';
import { soundManager } from '../../services/soundManager';
import type { SoundKey } from '../../config/sfxConfig';
import { updateSettingsGroup, useSettingsState } from '../../services/settingsService';
import { releaseExclusivePreviewVideo, releaseMediaElement } from '../../utils/videoCleanup';
import { useT } from '../../i18n';

interface StudioLiveModeProps {
  currentUser: AuthUser | null;
  videos: VideoDoc[];
  onClose: () => void;
  onEditVideo: (video: VideoDoc) => void;
  onRequireLogin: () => void;
  onModalOpenChange?: (open: boolean) => void;
}

export const StudioLiveMode: React.FC<StudioLiveModeProps> = ({
  currentUser,
  videos,
  onClose,
  onEditVideo,
  onRequireLogin,
  onModalOpenChange,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRafRef = useRef<number | null>(null);
  const isMountedRef = useRef(true);

  const attachVideoRef = useCallback((el: HTMLVideoElement | null) => {
    if (videoRef.current && videoRef.current !== el) {
      releaseMediaElement(videoRef.current);
    }
    videoRef.current = el;
  }, []);

  const { t, tf } = useT();
  const { settings: userSettings } = useSettingsState();
  const lsSettings = userSettings.livestream;
  const resolvedAvatar = useMediaUrl(currentUser?.avatarUrl);
  const hostName = currentUser?.displayName || t('KuroTube Creator', 'Kreator KuroTube');

  // Camera & Tool State
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');
  const [cameraStatus, setCameraStatus] = useState<'initializing' | 'live' | 'denied' | 'unavailable'>('initializing');
  const [cameraErrorMsg, setCameraErrorMsg] = useState<string | null>(null);
  const [streamVersion, setStreamVersion] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [hideLiveVideo, setHideLiveVideo] = useState(false);
  const [orientationMode, setOrientationMode] = useState<'portrait' | 'landscape'>('portrait');
  const [effectIdx, setEffectIdx] = useState(0);
  const [retouchOn, setRetouchOn] = useState(false);
  const [lightingOn, setLightingOn] = useState(false);
  const [gridOn, setGridOn] = useState(false);
  const [flashOn, setFlashOn] = useState(false);
  const [noiseSuppressionOn, setNoiseSuppressionOn] = useState(true);
  const [railCollapsed, setRailCollapsed] = useState(true);
  const [linkCopied, setLinkCopied] = useState(false);

  // Stream / Broadcast Metadata State
  const [streamTitle, setStreamTitle] = useState(() => tf("isLiveNow", "{hostName} sedang live sekarang!", { hostName }));
  const [streamTopic, setStreamTopic] = useState('');
  const hasEditedTitleRef = useRef(false);
  const [visibility, setVisibility] = useState<'unlisted' | 'public'>('unlisted');
  const [madeForKids, setMadeForKids] = useState(false);
  const [showEditSheet, setShowEditSheet] = useState(false);
  const [showLiveReadinessModal, setShowLiveReadinessModal] = useState(false);
  const [titleError, setTitleError] = useState<string | null>(null);

  // On-Device Practice Rehearsal State
  const [practiceModeActive, setPracticeModeActive] = useState(false);
  const [practiceElapsedSec, setPracticeElapsedSec] = useState(0);
  const [micLevelPct, setMicLevelPct] = useState(0);

  useEffect(() => {
    isMountedRef.current = true;
    releaseExclusivePreviewVideo();
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    onModalOpenChange?.(showEditSheet || showLiveReadinessModal);
  }, [showEditSheet, showLiveReadinessModal, onModalOpenChange]);

  useEffect(() => {
    return () => {
      onModalOpenChange?.(false);
    };
  }, [onModalOpenChange]);

  useEffect(() => {
    if (!hasEditedTitleRef.current) {
      setStreamTitle(tf("isLiveNow", "{hostName} sedang live sekarang!", { hostName }));
    }
  }, [hostName, t]);

  const startLiveCamera = useCallback(
    async (mode: 'user' | 'environment') => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((trk) => trk.stop());
        streamRef.current = null;
      }
      if (!isMountedRef.current) return;
      setCameraStatus('initializing');
      setCameraErrorMsg(null);

      const res = await acquireStudioCameraStream(mode, {
        wantAudio: true,
        noiseSuppression: noiseSuppressionOn,
      });

      if (!isMountedRef.current) {
        if (res.ok) res.stream.getTracks().forEach((trk) => trk.stop());
        return;
      }

      if (res.ok) {
        streamRef.current = res.stream;
        res.stream.getAudioTracks().forEach((trk) => {
          trk.enabled = !isMuted;
        });
        res.stream.getVideoTracks().forEach((trk) => {
          trk.enabled = !hideLiveVideo;
        });
        setCameraStatus('live');
        setCameraErrorMsg(null);
        setStreamVersion((v) => v + 1);
        if (flashOn) {
          void applyHardwareTorch(res.stream, true);
        }
        if (lightingOn) {
          void applyLightingExposure(res.stream, 1);
        }
      } else {
        setCameraStatus(res.reason);
        setCameraErrorMsg(res.message);
      }
    },
    [noiseSuppressionOn, isMuted, hideLiveVideo, flashOn, lightingOn]
  );

  useEffect(() => {
    let active = true;
    const init = async () => {
      if (active) {
        await startLiveCamera(facingMode);
      }
    };
    void init();
    return () => {
      active = false;
      if (streamRef.current) {
        void applyHardwareTorch(streamRef.current, false);
        streamRef.current.getTracks().forEach((trk) => trk.stop());
        streamRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [facingMode]);

  // Auto-boot camera when permissions update or app returns to foreground
  useEffect(() => {
    const retryIfNeeded = () => {
      if (cameraStatus !== 'live') {
        void startLiveCamera(facingMode);
      }
    };
    const handleVisibility = () => {
      if (document.visibilityState === 'visible' && cameraStatus !== 'live') {
        void startLiveCamera(facingMode);
      }
    };
    window.addEventListener('kurotube:android-permissions-updated', retryIfNeeded);
    window.addEventListener('focus', retryIfNeeded);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.removeEventListener('kurotube:android-permissions-updated', retryIfNeeded);
      window.removeEventListener('focus', retryIfNeeded);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [cameraStatus, facingMode, startLiveCamera]);

  // Bind MediaStream reliably via useLayoutEffect onto always-mounted <video>
  useLayoutEffect(() => {
    const videoEl = videoRef.current;
    const stream = streamRef.current;
    if (!videoEl || !stream) return;
    if (videoEl.srcObject !== stream) {
      videoEl.srcObject = stream;
    }
    videoEl.play().catch(() => {});
  }, [streamVersion, facingMode, hideLiveVideo]);

  useEffect(() => {
    if (streamRef.current) {
      streamRef.current.getAudioTracks().forEach((trk) => {
        trk.enabled = !isMuted;
      });
    }
  }, [isMuted]);

  useEffect(() => {
    if (streamRef.current) {
      streamRef.current.getVideoTracks().forEach((trk) => {
        trk.enabled = !hideLiveVideo;
      });
    }
  }, [hideLiveVideo]);

  useEffect(() => {
    if (cameraStatus === 'live') {
      void applyHardwareTorch(streamRef.current, flashOn);
    }
  }, [flashOn, cameraStatus]);

  useEffect(() => {
    if (cameraStatus === 'live') {
      void applyLightingExposure(streamRef.current, lightingOn ? 1 : 0);
    }
  }, [lightingOn, cameraStatus]);

  // Real local mic analyser & timer during Practice Rehearsal
  useEffect(() => {
    if (!practiceModeActive) {
      setPracticeElapsedSec(0);
      setMicLevelPct(0);
      if (analyserRafRef.current) cancelAnimationFrame(analyserRafRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current = null;
        releaseSharedAudioContext('studio-live-mic');
      }
      return;
    }

    const secTimer = window.setInterval(() => {
      setPracticeElapsedSec((s) => s + 1);
    }, 1000);

    if (streamRef.current && streamRef.current.getAudioTracks().length > 0) {
      try {
        const ctx = acquireSharedAudioContext('studio-live-mic');
        if (ctx) {
          const src = ctx.createMediaStreamSource(streamRef.current);
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 64;
          src.connect(analyser);
          audioCtxRef.current = ctx;
          const data = new Uint8Array(analyser.frequencyBinCount);

          const tick = () => {
            if (isMuted) {
              setMicLevelPct(0);
            } else {
              analyser.getByteFrequencyData(data);
              const avg = data.reduce((sum, n) => sum + n, 0) / Math.max(1, data.length);
              setMicLevelPct(Math.min(100, Math.round((avg / 140) * 100)));
            }
            analyserRafRef.current = requestAnimationFrame(tick);
          };
          tick();
        }
      } catch {}
    }

    return () => {
      window.clearInterval(secTimer);
      if (analyserRafRef.current) cancelAnimationFrame(analyserRafRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current = null;
        releaseSharedAudioContext('studio-live-mic');
      }
    };
  }, [practiceModeActive, isMuted]);

  const handleShareLiveLink = async () => {
    const channelHandle = currentUser?.username || 'kurotube';
    const url = `https://kurotube.app/#/channel/${channelHandle}`;
    if (typeof window !== 'undefined' && window.AndroidPlayer?.shareVideoLink?.(streamTitle, url)) {
      return;
    }
    if (navigator.share) {
      try {
        await navigator.share({
          title: streamTitle,
          text: t(`${hostName} on KuroTube Live`, `${hostName} di KuroTube Live`),
          url,
        });
        return;
      } catch {}
    }
    try {
      await navigator.clipboard.writeText(url);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 1800);
    } catch {}
  };

  const liveEffectNames = ['Normal', 'Vivid Pop', 'Warm Sunset'];
  const liveCssFilter = [
    effectIdx === 1 ? 'saturate(1.32) contrast(1.06)' : '',
    effectIdx === 2 ? 'sepia(0.18) hue-rotate(-12deg) saturate(1.18)' : '',
    retouchOn ? 'brightness(1.06) contrast(0.95) saturate(1.06)' : '',
    lightingOn ? 'brightness(1.25)' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="fixed inset-0 w-full h-full z-10 overflow-hidden bg-[#06080d] text-white font-['KuroFont'] select-none">
      {/* Live Camera Viewfinder Background */}
      <div
        className={`absolute inset-0 w-full h-full bg-[#070a10] flex items-center justify-center ${
          flashOn ? 'ring-8 ring-inset ring-white/45' : ''
        }`}
      >
        {/* Always-mounted live hardware camera <video> */}
        <video
          ref={attachVideoRef}
          autoPlay
          muted
          playsInline
          style={{
            ...(liveCssFilter ? { filter: liveCssFilter } : {}),
            ...(facingMode === 'user' ? { transform: 'scaleX(-1)' } : {}),
          }}
          className={`transition-opacity duration-200 ${
            orientationMode === 'landscape'
              ? 'w-full aspect-video object-cover rounded-xl border border-white/20 mx-3'
              : 'absolute inset-0 w-full h-full object-cover'
          } ${hideLiveVideo || cameraStatus !== 'live' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
        />

        {/* Camera Hidden Placeholder */}
        {hideLiveVideo && (
          <div className="flex flex-col items-center gap-3 text-center px-6 z-10">
            <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white/40 bg-[#141c2c] flex items-center justify-center shadow-2xl">
              {resolvedAvatar ? (
                <img src={resolvedAvatar} alt={hostName} className="w-full h-full object-cover" />
              ) : (
                <span className="text-3xl font-black text-white">
                  {hostName.charAt(0).toUpperCase()}
                </span>
              )}
            </div>
            <div className="text-sm font-bold text-white">{t('Camera hidden', 'Kamera disembunyikan')}</div>
            <div className="text-xs text-slate-400">
              {isMuted ? t('Microphone muted', 'Mikrofon dibisukan') : t('Local audio ready', 'Audio lokal siap')}
            </div>
          </div>
        )}

        {/* Initializing Camera */}
        {!hideLiveVideo && cameraStatus === 'initializing' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-[#070a10] z-10 px-6 text-center">
            <Loader2 className="w-8 h-8 text-[#38bdf8] animate-spin" />
            <span className="text-xs font-semibold text-slate-300">
              {t('Connecting Live camera...', 'Menghubungkan kamera Live...')}
            </span>
          </div>
        )}

        {/* Permission Required / Hardware Unavailable State (no static demo image) */}
        {!hideLiveVideo && (cameraStatus === 'denied' || cameraStatus === 'unavailable') && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#070a10] z-10 px-6 text-center pb-28">
            <div className="w-14 h-14 rounded-2xl bg-[#101828] border border-[#24324c] flex items-center justify-center text-[#38bdf8]">
              <Camera className="w-7 h-7" />
            </div>
            <div className="space-y-1 max-w-xs">
              <h3 className="text-sm font-bold text-white">
                {cameraStatus === 'denied'
                  ? t('Enable Camera & Microphone', 'Aktifkan Kamera & Mikrofon')
                  : t('Camera Unavailable', 'Kamera Tidak Tersedia')}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {cameraErrorMsg || t('Allow camera and microphone so Live preview stays active.', 'Izinkan kamera dan mikrofon agar pratinjau Live aktif.')}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <button
                type="button"
                data-sfx="confirm"
                onClick={() => {
                  if (cameraStatus === 'denied' && window.AndroidPermission?.requestOfficialPermissions) {
                    window.AndroidPermission.requestOfficialPermissions();
                  }
                  void startLiveCamera(facingMode);
                }}
                className="kuro-press min-h-[42px] px-4 rounded-full bg-white/85 hover:bg-white border border-white backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_2px_rgba(255,255,255,0.95),0_6px_20px_rgba(0,0,0,0.32)] text-[#050811] text-xs font-bold cursor-pointer inline-flex items-center gap-1.5"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>{cameraStatus === 'denied' ? t('Allow Camera', 'Izinkan Kamera') : t('Try Again', 'Coba Lagi')}</span>
              </button>
              {typeof window !== 'undefined' && window.AndroidPermission?.openAppSettings && (
                <button
                  type="button"
                  data-sfx="navigation"
                  onClick={() => window.AndroidPermission?.openAppSettings()}
                  className="kuro-press min-h-[42px] px-4 rounded-full bg-white/[0.18] hover:bg-white/[0.28] border border-white/35 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_1px_rgba(255,255,255,0.42),0_6px_18px_rgba(0,0,0,0.28)] text-white text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Settings className="w-3.5 h-3.5" />
                  <span>{t('Settings', 'Pengaturan')}</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Rule of Thirds Grid Guide */}
        {gridOn && !practiceModeActive && (
          <div className="absolute inset-6 border border-white/30 rounded-2xl grid grid-cols-3 grid-rows-3 pointer-events-none z-20">
            <div className="border-r border-b border-white/20" />
            <div className="border-r border-b border-white/20" />
            <div className="border-b border-white/20" />
            <div className="border-r border-b border-white/20" />
            <div className="border-r border-b border-white/20" />
            <div className="border-b border-white/20" />
            <div className="border-r border-white/20" />
            <div className="border-r border-white/20" />
          </div>
        )}

        {/* Explicit RGBA Dark Scrims */}
        <div
          className="absolute inset-x-0 top-0 h-28 pointer-events-none z-10"
          style={{
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-80 pointer-events-none z-10"
          style={{
            background: 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.62) 55%, rgba(0,0,0,0) 100%)',
          }}
        />
      </div>

      {/* Practice Mode Framing Grid & Live Mic Meter */}
      <AnimatePresence>
        {practiceModeActive && (
          <AnimatedFade
            key="live-practice-overlay"
            className="absolute inset-0 z-20 pointer-events-none"
          >
            <div className="absolute inset-6 border border-emerald-400/35 rounded-2xl grid grid-cols-3 grid-rows-3">
              <div className="border-r border-b border-emerald-400/20" />
              <div className="border-r border-b border-emerald-400/20" />
              <div className="border-b border-emerald-400/20" />
              <div className="border-r border-b border-emerald-400/20" />
              <div className="border-r border-b border-emerald-400/20" />
              <div className="border-b border-emerald-400/20" />
              <div className="border-r border-emerald-400/20" />
              <div className="border-r border-emerald-400/20" />
            </div>
            <div className="absolute top-16 left-4 right-24 flex items-center gap-2 bg-black/70 border border-emerald-500/40 rounded-full px-3 py-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] font-bold text-emerald-300">
                {t('PRACTICE MODE', 'MODE LATIHAN')} ({Math.floor(practiceElapsedSec / 60)}:
                {String(practiceElapsedSec % 60).padStart(2, '0')})
              </span>
              <div className="flex-1 h-1.5 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="w-full h-full bg-emerald-400 origin-left transition-transform duration-75"
                  style={{ transform: `scaleX(${Math.max(0, Math.min(1, micLevelPct / 100))})` }}
                />
              </div>
            </div>
          </AnimatedFade>
        )}
      </AnimatePresence>

      {/* Top Overlay: X | Active Status Chips | Share (Frosted Glassmorphism) */}
      <div className="absolute top-0 left-0 right-0 z-30 pt-3 px-3.5 flex items-center justify-between gap-2">
        <button
          type="button"
          data-sfx="cancel"
          onClick={onClose}
          aria-label={t('Close Live Broadcast', 'Tutup Siaran Live')}
          className="kuro-press w-10 h-10 rounded-full bg-white/[0.18] hover:bg-white/[0.28] border border-white/35 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),inset_0_-1px_2px_rgba(0,0,0,0.18),0_6px_18px_rgba(0,0,0,0.28)] flex items-center justify-center text-white transition-colors duration-150 cursor-pointer shrink-0"
        >
          <X className="w-5 h-5" />
        </button>

        {effectIdx > 0 && (
          <span className="px-2.5 py-1 rounded-full bg-white/[0.18] border border-white/35 backdrop-blur-xl text-[10px] font-semibold text-white pointer-events-none shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]">
            {liveEffectNames[effectIdx]}
          </span>
        )}

        <button
          type="button"
          data-sfx="confirm"
          onClick={handleShareLiveLink}
          aria-label={t('Share Stream Link', 'Bagikan Tautan Siaran')}
          className="kuro-press w-10 h-10 rounded-full bg-white/[0.18] hover:bg-white/[0.28] border border-white/35 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),inset_0_-1px_2px_rgba(0,0,0,0.18),0_6px_18px_rgba(0,0,0,0.28)] flex items-center justify-center text-white transition-colors duration-150 cursor-pointer shrink-0"
        >
          {linkCopied ? <Check className="w-4 h-4 text-emerald-300" /> : <Share2 className="w-4 h-4" />}
        </button>
      </div>

      {/* Right Vertical Collapsible Tool Rail (Multi-layered Frosted Glassmorphism) */}
      <div className="absolute right-2.5 top-[64px] z-30 flex flex-col justify-start">
        <div className="max-h-[calc(100dvh-336px)] rounded-2xl bg-slate-900/35 border border-white/30 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_1px_rgba(255,255,255,0.34),0_10px_28px_rgba(0,0,0,0.34)] flex flex-col items-center w-[58px] overflow-hidden">
          <div className="w-full flex-1 min-h-0 overflow-y-auto no-scrollbar py-1.5 px-1 flex flex-col items-center gap-1">
            <LiveRailBtn
              label={t('Flip', 'Balik')}
              sfx="regular"
              icon={<RefreshCw className="w-[15px] h-[15px]" />}
              onClick={() => setFacingMode((f) => (f === 'user' ? 'environment' : 'user'))}
            />
            <LiveRailBtn
              label={t('Mute', 'Bisukan')}
              sfx={isMuted ? 'toggleOn' : 'toggleOff'}
              active={isMuted}
              icon={isMuted ? <MicOff className="w-[15px] h-[15px]" /> : <Mic className="w-[15px] h-[15px]" />}
              onClick={() => setIsMuted((m) => !m)}
            />
            <LiveRailBtn
              label={t('Hide', 'Sembunyi')}
              sfx={hideLiveVideo ? 'toggleOn' : 'toggleOff'}
              active={hideLiveVideo}
              icon={hideLiveVideo ? <VideoOff className="w-[15px] h-[15px]" /> : <Video className="w-[15px] h-[15px]" />}
              onClick={() => setHideLiveVideo((h) => !h)}
            />
            <LiveRailBtn
              label={t('Effects', 'Efek')}
              sfx="regular"
              active={effectIdx > 0}
              icon={<Sparkles className="w-[15px] h-[15px]" />}
              onClick={() => setEffectIdx((i) => (i + 1) % liveEffectNames.length)}
            />
            <LiveRailBtn
              label={t('Lighting', 'Cahaya')}
              sfx={lightingOn ? 'toggleOff' : 'toggleOn'}
              active={lightingOn}
              icon={<Sun className="w-[15px] h-[15px]" />}
              onClick={() => setLightingOn((l) => !l)}
            />
            <LiveRailBtn
              label="Grid"
              sfx={gridOn ? 'toggleOff' : 'toggleOn'}
              active={gridOn}
              icon={<Grid3X3 className="w-[15px] h-[15px]" />}
              onClick={() => setGridOn((g) => !g)}
            />
            <LiveRailBtn
              label="Flash"
              sfx={flashOn ? 'toggleOff' : 'toggleOn'}
              active={flashOn}
              icon={<Zap className="w-[15px] h-[15px]" />}
              onClick={() => setFlashOn((f) => !f)}
            />

            <AnimatedExpandablePanel
              isOpen={!railCollapsed}
              className="w-full flex flex-col items-center gap-1 pt-1 border-t border-white/15"
            >
              <LiveRailBtn
                label={t('Orient', 'Orientasi')}
                sfx={orientationMode === 'landscape' ? 'toggleOff' : 'toggleOn'}
                active={orientationMode === 'landscape'}
                icon={<Smartphone className="w-[15px] h-[15px]" />}
                onClick={() => setOrientationMode((o) => (o === 'portrait' ? 'landscape' : 'portrait'))}
              />
              <LiveRailBtn
                label="Retouch"
                sfx={retouchOn ? 'toggleOff' : 'toggleOn'}
                active={retouchOn}
                icon={<Wand2 className="w-[15px] h-[15px]" />}
                onClick={() => setRetouchOn((r) => !r)}
              />
              <LiveRailBtn
                label={t('Live Audio', 'Audio Live')}
                sfx={noiseSuppressionOn ? 'toggleOff' : 'toggleOn'}
                active={!noiseSuppressionOn}
                icon={<AudioLines className="w-[15px] h-[15px]" />}
                onClick={() => {
                  const next = !noiseSuppressionOn;
                  setNoiseSuppressionOn(next);
                  if (streamRef.current) {
                    streamRef.current.getAudioTracks().forEach((trk) => {
                      trk.applyConstraints({
                        noiseSuppression: next,
                        echoCancellation: next,
                      }).catch(() => {});
                    });
                  }
                }}
              />
              <LiveRailBtn
                label={t('Practice', 'Latihan')}
                sfx={practiceModeActive ? 'toggleOff' : 'toggleOn'}
                active={practiceModeActive}
                icon={<Radio className="w-[15px] h-[15px]" />}
                onClick={() => setPracticeModeActive((prev) => !prev)}
              />
              <LiveRailBtn
                label={t('Details', 'Detail')}
                sfx="confirm"
                icon={<Sliders className="w-[15px] h-[15px]" />}
                onClick={() => {
                  setTitleError(null);
                  setShowEditSheet(true);
                }}
              />
            </AnimatedExpandablePanel>
          </div>

          <button
            type="button"
            data-testid="live_rail_toggle"
            data-sfx={railCollapsed ? 'confirm' : 'cancel'}
            onClick={() => setRailCollapsed((c) => !c)}
            className="kuro-press w-full py-1.5 border-t border-white/25 bg-white/[0.14] hover:bg-white/[0.24] backdrop-blur-lg flex flex-col items-center gap-0.5 text-[8.5px] font-semibold text-white cursor-pointer shrink-0 transition-colors"
          >
            <ChevronUp
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                railCollapsed ? 'rotate-180' : 'rotate-0'
              }`}
            />
            <span>{railCollapsed ? t('More', 'Buka') : t('Less', 'Tutup')}</span>
          </button>
        </div>
      </div>

      {/* Bottom Host Block + Two Full-Width Frosted Glass Pills above Mode Bar */}
      <div className="absolute bottom-20 left-0 right-0 z-30 px-4 space-y-2.5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-full overflow-hidden border border-white/40 bg-[#1a2235] flex items-center justify-center shrink-0">
              {resolvedAvatar ? (
                <img src={resolvedAvatar} alt={hostName} className="w-full h-full object-cover" />
              ) : (
                <span className="text-xs font-bold text-white">
                  {hostName.charAt(0).toUpperCase()}
                </span>
              )}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold text-white truncate">{streamTitle}</div>
              <div className="text-[11px] text-slate-300 truncate">
                {visibility === 'public' ? t('Public', 'Publik') : t('Unlisted', 'Tidak publik')} •{' '}
                {madeForKids ? t('Made for Kids', 'Dibuat untuk Anak-Anak') : t('Not Made for Kids', 'Tidak Dibuat untuk Anak-Anak')}
                {streamTopic.trim() ? ` • ${streamTopic.trim()}` : ''}
              </div>
            </div>
          </div>

          <button
            type="button"
            data-sfx="confirm"
            onClick={() => {
              setTitleError(null);
              setShowEditSheet(true);
            }}
            aria-label={t('Edit stream details', 'Edit detail siaran')}
            className="kuro-press w-9 h-9 rounded-full bg-white/[0.18] hover:bg-white/[0.28] border border-white/35 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_4px_14px_rgba(0,0,0,0.28)] flex items-center justify-center text-white shrink-0 transition-colors duration-150 cursor-pointer"
          >
            <Pencil className="w-4 h-4" />
          </button>
        </div>

        {/* Frosted Light-Glass Primary CTA: Live streaming */}
        <button
          type="button"
          data-testid="studio_live_streaming_btn"
          data-sfx="confirm"
          onClick={() => {
            if (!currentUser) {
              onRequireLogin();
              return;
            }
            setShowLiveReadinessModal(true);
          }}
          className="kuro-press w-full min-h-[46px] rounded-full bg-white/85 hover:bg-white border border-white backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_2px_rgba(255,255,255,0.95),0_8px_24px_rgba(0,0,0,0.34)] text-[#050811] text-sm font-bold transition-colors duration-150 cursor-pointer"
        >
          {t('Go Live', 'Live streaming')}
        </button>

        {/* Frosted Glass Secondary CTA: Mode latihan */}
        <button
          type="button"
          data-testid="studio_live_practice_btn"
          data-sfx={practiceModeActive ? 'toggleOff' : 'toggleOn'}
          onClick={() => setPracticeModeActive((prev) => !prev)}
          className={`kuro-press w-full min-h-[46px] rounded-full text-sm font-bold border backdrop-blur-xl backdrop-saturate-150 transition-colors duration-150 cursor-pointer ${
            practiceModeActive
              ? 'bg-emerald-500/35 hover:bg-emerald-500/45 border-emerald-300/80 text-emerald-100 shadow-[inset_0_1px_1px_rgba(255,255,255,0.42),0_8px_24px_rgba(16,185,129,0.28)]'
              : 'bg-white/[0.18] hover:bg-white/[0.28] border-white/35 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.42),0_6px_20px_rgba(0,0,0,0.3)]'
          }`}
        >
          {practiceModeActive ? t('Stop practice mode', 'Hentikan mode latihan') : t('Practice mode', 'Mode latihan')}
        </button>
      </div>

      {/* Portaled Modals & Sheets */}
      {typeof document !== 'undefined' &&
        createPortal(
          <>
            <AnimatePresence>
              {showEditSheet && (
                <AnimatedBackdrop
                  key="live-edit-sheet"
                  data-sfx="cancel"
                  className="fixed inset-0 z-[90] bg-black/80 flex items-end sm:items-center justify-center p-0 sm:p-4"
                  onClick={() => setShowEditSheet(false)}
                >
                  <AnimatedBottomSheet
                    ariaLabel={t('Broadcast & Premiere Details', 'Detail Siaran dan Premiere')}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full sm:max-w-md max-h-[88vh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-[#0e1422] border-t sm:border border-[#263450] overflow-hidden shadow-2xl"
                  >
                    <div className="pt-2.5 pb-1 flex justify-center sm:hidden shrink-0">
                      <div className="w-10 h-1 rounded-full bg-slate-600" />
                    </div>

                    <div className="px-5 py-3 border-b border-[#1c273d] flex items-center justify-between gap-3 shrink-0">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-xl bg-[#f472b6]/15 border border-[#f472b6]/35 flex items-center justify-center text-[#f472b6] shrink-0">
                          <Radio className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-sm sm:text-base font-bold text-white truncate">
                            {t('Broadcast & Premiere Details', 'Detail Siaran & Premiere')}
                          </h3>
                          <p className="text-[11px] text-slate-400 truncate">
                            {t('Set title, visibility, and audience compliance', 'Atur judul, visibilitas, dan kepatuhan audiens')}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        data-sfx="cancel"
                        onClick={() => setShowEditSheet(false)}
                        aria-label={t('Close Broadcast Details', 'Tutup Detail Siaran')}
                        className="kuro-press w-9 h-9 rounded-full bg-white/[0.18] hover:bg-white/[0.28] border border-white/35 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_1px_rgba(255,255,255,0.42)] flex items-center justify-center text-white cursor-pointer shrink-0"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="p-5 overflow-y-auto space-y-4">
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <label htmlFor="live-stream-title" className="text-xs font-bold text-slate-200">
                            {t('Broadcast Title', 'Judul Siaran')}
                          </label>
                          <span className="text-[11px] font-mono text-slate-400">
                            {streamTitle.length}/100
                          </span>
                        </div>
                        <input
                          id="live-stream-title"
                          type="text"
                          maxLength={100}
                          value={streamTitle}
                          onChange={(e) => {
                            hasEditedTitleRef.current = true;
                            setStreamTitle(e.target.value);
                            if (titleError) setTitleError(null);
                          }}
                          placeholder={t('Enter broadcast or Premiere title...', 'Masukkan judul siaran atau Premiere...')}
                          className="w-full min-h-[44px] rounded-xl bg-[#070b14] border border-[#24324c] px-3.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-[#38bdf8] transition-colors"
                        />
                        {titleError && (
                          <p className="text-[11px] font-semibold text-rose-400">{titleError}</p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="live-stream-topic" className="text-xs font-bold text-slate-200">
                          {t('Topic / Broadcast Note', 'Topik / Catatan Siaran')}{' '}
                          <span className="text-slate-500 font-normal">{t('(Optional)', '(Opsional)')}</span>
                        </label>
                        <input
                          id="live-stream-topic"
                          type="text"
                          maxLength={120}
                          value={streamTopic}
                          onChange={(e) => setStreamTopic(e.target.value)}
                          placeholder={t('Example: New Episode Q&A, Casual Chat...', 'Contoh: Q&A Episode Baru, Ngobrol Santai...')}
                          className="w-full min-h-[42px] rounded-xl bg-[#070b14] border border-[#24324c] px-3.5 text-xs text-white placeholder:text-slate-500 outline-none focus:border-[#38bdf8] transition-colors"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <div className="text-xs font-bold text-slate-200">{t('Broadcast Visibility', 'Visibilitas Siaran')}</div>
                        <div className="grid grid-cols-2 gap-2.5">
                          <button
                            type="button"
                            data-sfx="regular"
                            onClick={() => setVisibility('public')}
                            className={`kuro-press p-3 rounded-2xl border backdrop-blur-xl text-left flex flex-col gap-1 transition-colors cursor-pointer ${
                              visibility === 'public'
                                ? 'bg-white/85 text-[#050811] border-white shadow-[inset_0_1px_2px_rgba(255,255,255,0.95)]'
                                : 'bg-white/[0.1] text-slate-100 border-white/25 hover:bg-white/[0.16]'
                            }`}
                          >
                            <div className="flex items-center gap-1.5 text-xs font-bold">
                              <Globe className="w-4 h-4 shrink-0" />
                              <span>{t('Public', 'Publik')}</span>
                            </div>
                            <span
                              className={`text-[10px] leading-snug ${
                                visibility === 'public' ? 'text-slate-700' : 'text-slate-300'
                              }`}
                            >
                              {t('Anyone can discover', 'Semua pemirsa dapat menemukan')}
                            </span>
                          </button>

                          <button
                            type="button"
                            data-sfx="regular"
                            onClick={() => setVisibility('unlisted')}
                            className={`kuro-press p-3 rounded-2xl border backdrop-blur-xl text-left flex flex-col gap-1 transition-colors cursor-pointer ${
                              visibility === 'unlisted'
                                ? 'bg-white/85 text-[#050811] border-white shadow-[inset_0_1px_2px_rgba(255,255,255,0.95)]'
                                : 'bg-white/[0.1] text-slate-100 border-white/25 hover:bg-white/[0.16]'
                            }`}
                          >
                            <div className="flex items-center gap-1.5 text-xs font-bold">
                              <Link2 className="w-4 h-4 shrink-0" />
                              <span>{t('Unlisted', 'Tidak publik')}</span>
                            </div>
                            <span
                              className={`text-[10px] leading-snug ${
                                visibility === 'unlisted' ? 'text-slate-700' : 'text-slate-300'
                              }`}
                            >
                              {t('Via invite link only', 'Hanya lewat tautan undangan')}
                            </span>
                          </button>
                        </div>
                      </div>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={madeForKids}
                        data-sfx={madeForKids ? 'toggleOff' : 'toggleOn'}
                        onClick={() => setMadeForKids((k) => !k)}
                        className="w-full p-3.5 rounded-2xl bg-[#121a2d] border border-[#24324c] hover:border-slate-500 flex items-center justify-between gap-3 text-left cursor-pointer transition-colors"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-white">
                            {t('Made specifically for Kids', 'Dibuat khusus untuk Anak-Anak')}
                          </div>
                          <div className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                            {t('Restrict certain chat features per COPPA policy', 'Batasi fitur chat tertentu sesuai kebijakan COPPA')}
                          </div>
                        </div>
                        <span
                          className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                            madeForKids ? 'bg-white' : 'bg-slate-700'
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full shadow transition-transform ${
                              madeForKids ? 'translate-x-6 bg-[#050811]' : 'translate-x-1 bg-slate-200'
                            }`}
                          />
                        </span>
                      </button>

                      {/* Livestream Preferences Synced with Pengaturan Siaran Langsung (S10-01..S10-04) */}
                      <div className="rounded-2xl bg-[#121a2d] border border-[#24324c] p-3.5 space-y-2.5">
                        <div className="text-xs font-bold text-[#38bdf8]">
                          {t('Live Interaction & Moderation (Synced Settings)', 'Interaksi & Moderasi Live (Sinkron Pengaturan)')}
                        </div>
                        {(
                          [
                            {
                              key: 'holdForReview' as const,
                              label: t('Hold risky chat messages for review', 'Tahan pesan berisiko untuk ditinjau'),
                              val: lsSettings.holdForReview,
                            },
                            {
                              key: 'topFansLeaderboard' as const,
                              label: t('Show Top Fans leaderboard during live', 'Tampilkan daftar Top Fans saat live'),
                              val: lsSettings.topFansLeaderboard,
                            },
                            {
                              key: 'watchTimeXp' as const,
                              label: t('Grant watch-time EXP to viewers', 'Berikan EXP waktu tonton untuk penonton'),
                              val: lsSettings.watchTimeXp,
                            },
                            {
                              key: 'superchatAndStickerCelebrations' as const,
                              label: t('Show live milestone celebrations', 'Tampilkan perayaan pencapaian live'),
                              val: lsSettings.superchatAndStickerCelebrations,
                            },
                          ]
                        ).map((opt) => (
                          <button
                            key={opt.key}
                            type="button"
                            role="switch"
                            aria-checked={opt.val}
                            data-testid={`live_setting_${opt.key}`}
                            onClick={() => void updateSettingsGroup('livestream', { [opt.key]: !opt.val })}
                            className="w-full flex items-center justify-between gap-2 text-left text-xs text-slate-200 py-1 cursor-pointer"
                          >
                            <span>{opt.label}</span>
                            <span
                              className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                                opt.val ? 'bg-[#38bdf8]' : 'bg-slate-700'
                              }`}
                            >
                              <span
                                className={`inline-block h-3.5 w-3.5 transform rounded-full transition-transform ${
                                  opt.val ? 'translate-x-5 bg-[#050811]' : 'translate-x-1 bg-slate-200'
                                }`}
                              />
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="px-5 pt-3.5 pb-5 border-t border-[#1c273d] bg-[#0a0f1a] shrink-0">
                      <button
                        type="button"
                        data-testid="live_save_settings_btn"
                        data-sfx="none"
                        onClick={() => {
                          if (!streamTitle.trim()) {
                            setTitleError(t('Broadcast title cannot be empty.', 'Judul siaran tidak boleh kosong.'));
                            return;
                          }
                          soundManager.playConfirm();
                          setShowEditSheet(false);
                        }}
                        className="kuro-press w-full min-h-[46px] rounded-full bg-white/85 hover:bg-white border border-white backdrop-blur-xl shadow-[inset_0_1px_2px_rgba(255,255,255,0.95)] text-[#050811] text-sm font-bold cursor-pointer transition-colors"
                      >
                        {t('Save Settings', 'Simpan Pengaturan')}
                      </button>
                    </div>
                  </AnimatedBottomSheet>
                </AnimatedBackdrop>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {showLiveReadinessModal && (
                <AnimatedBackdrop
                  key="live-readiness-modal"
                  data-sfx="cancel"
                  className="fixed inset-0 z-[90] bg-black/80 flex items-end sm:items-center justify-center p-0 sm:p-4"
                  onClick={() => setShowLiveReadinessModal(false)}
                >
                  <AnimatedModalDialog
                    ariaLabel={t('Live Readiness & Premiere Schedule', 'Kesiapan Live dan Jadwal Premiere')}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full sm:max-w-lg max-h-[88vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#101624] border-t sm:border border-[#242e44] p-4 sm:p-5 pb-6 space-y-4 shadow-2xl"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Radio className="w-5 h-5 text-[#f472b6]" />
                        <h3 className="text-base font-bold text-white">
                          {t('Live Readiness & Premiere Schedule', 'Kesiapan Live & Jadwal Premiere')}
                        </h3>
                      </div>
                      <button
                        type="button"
                        data-sfx="cancel"
                        onClick={() => setShowLiveReadinessModal(false)}
                        aria-label={t('Close live modal', 'Tutup modal live')}
                        className="kuro-press w-9 h-9 rounded-full bg-white/[0.18] hover:bg-white/[0.28] border border-white/35 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_1px_rgba(255,255,255,0.42)] flex items-center justify-center text-white cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="p-3 rounded-2xl bg-[#090e1a] border border-[#1f2940] flex items-center justify-between gap-2 text-xs">
                      <div className="min-w-0">
                        <div className="font-bold text-white truncate">{streamTitle}</div>
                        <div className="text-[11px] text-slate-400">
                          {t('Camera:', 'Kamera:')}{' '}
                          {hideLiveVideo
                            ? t('Hidden', 'Disembunyikan')
                            : cameraStatus === 'live'
                            ? t('Active', 'Aktif')
                            : t('Permission required', 'Belum diizinkan')}{' '}
                          • {t('Audio:', 'Audio:')}{' '}
                          {isMuted ? t('Muted', 'Dibisukan') : t('Ready', 'Siap')} •{' '}
                          {visibility === 'public' ? t('Public', 'Publik') : t('Unlisted', 'Tidak publik')}
                        </div>
                      </div>
                      <button
                        type="button"
                        data-sfx="regular"
                        onClick={() => {
                          setShowLiveReadinessModal(false);
                          setShowEditSheet(true);
                        }}
                        className="kuro-press px-3 py-1.5 rounded-xl bg-white/[0.18] hover:bg-white/[0.28] border border-white/35 backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)] text-[11px] font-bold text-white shrink-0 cursor-pointer"
                      >
                        {t('Edit', 'Ubah')}
                      </button>
                    </div>

                    <PremiereLivePanel
                      videos={videos}
                      onEditVideo={(v) => {
                        setShowLiveReadinessModal(false);
                        onEditVideo(v);
                      }}
                    />

                    {videos.length > 0 && (
                      <button
                        type="button"
                        data-sfx="navigation"
                        onClick={() => {
                          setShowLiveReadinessModal(false);
                          onEditVideo(videos[0]);
                        }}
                        className="kuro-press w-full min-h-[44px] rounded-full bg-white/85 hover:bg-white border border-white backdrop-blur-xl shadow-[inset_0_1px_2px_rgba(255,255,255,0.95)] text-[#050811] text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <CalendarClock className="w-4 h-4" />
                        <span>{t('Schedule Latest Video as Premiere', 'Jadwalkan Video Terbaru sebagai Premiere')}</span>
                      </button>
                    )}
                  </AnimatedModalDialog>
                </AnimatedBackdrop>
              )}
            </AnimatePresence>
          </>,
          document.body
        )}
    </div>
  );
};

const LiveRailBtn: React.FC<{
  label: string;
  icon: React.ReactNode;
  active?: boolean;
  sfx?: SoundKey | 'none';
  onClick: () => void;
}> = ({ label, icon, active = false, sfx, onClick }) => (
  <button
    type="button"
    data-sfx={sfx}
    onClick={onClick}
    className="kuro-press w-full py-[3px] flex flex-col items-center gap-[3px] text-center cursor-pointer group shrink-0"
  >
    <div
      className={`w-[28px] h-[28px] rounded-full flex items-center justify-center border backdrop-blur-lg transition-colors ${
        active
          ? 'bg-white/85 text-[#050811] border-white shadow-[inset_0_1px_2px_rgba(255,255,255,0.95),0_4px_12px_rgba(255,255,255,0.25)]'
          : 'bg-white/[0.16] text-white border-white/30 group-hover:bg-white/[0.28] shadow-[inset_0_1px_1px_rgba(255,255,255,0.38)]'
      }`}
    >
      {icon}
    </div>
    <span className="text-[8.5px] font-medium text-white/95 leading-[1.1] max-w-[52px] truncate">
      {label}
    </span>
  </button>
);
