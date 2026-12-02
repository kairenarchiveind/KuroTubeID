import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  AudioLines,
  Camera,
  Captions,
  Headphones,
  ListVideo,
  Lock,
  MoreVertical,
  Pause,
  Play,
  RotateCcw,
  Send,
  Share2,
  SkipForward,
  ThumbsUp,
  Tv,
  Unlock,
} from 'lucide-react';
import { formatPlaybackTime } from '../../hooks/usePlaybackPosition';
import { CountryFlagIcon } from './CountryFlagIcon';
import {
  AudioFxPreset,
  DynamicRangeMode,
  EditPlayerConfig,
  ResolutionTier,
} from './playerCapabilities';
import { PlayerSheetId } from './PlayerSettingsSheets';
import { ChapterDoc, CommunitySuggestionDoc, Language } from '../../types';
import { VideoNote } from './playerCapabilities';
import { SeekBarMarkerLayer } from './SeekBarMarkerLayer';
import { tx } from '../../i18n';

function formatCompactLikes(num: number): string {
  if (!Number.isFinite(num) || num <= 0) return '0';
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  return String(num);
}

interface LandscapePlayerOverlayProps {
  title: string;
  language: Language;
  isPlaying: boolean;
  isLocked: boolean;
  isPipMode?: boolean;
  onToggleLock: () => void;
  onExitFullscreen: () => void;
  onTogglePlayPause: () => void;
  onNextEpisode: () => void;
  hasNextEpisode: boolean;
  currentTime: number;
  effectiveDuration: number;
  chapters?: ChapterDoc[];
  notes?: VideoNote[];
  skipMarkers?: CommunitySuggestionDoc[];
  onScrubChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onHoverScrub: (time: number | null, pct: number) => void;
  danmakuEnabled: boolean;
  onToggleDanmaku: () => void;
  danmakuInput: string;
  onChangeDanmakuInput: (val: string) => void;
  onSendDanmaku: (e: React.FormEvent) => void;
  reaction: 'like' | 'dislike' | null;
  likesCount: number;
  onToggleLike: () => void;
  onShareSystem: () => void;
  onTakeScreenshot: () => void;
  onOpenSheet: (sheet: PlayerSheetId) => void;
  playbackRate: number;
  selectedResolution: 'auto' | ResolutionTier;
  selectedDynamicRange: DynamicRangeMode;
  selectedSubtitleLangCode: string;
  subtitlesEnabled: boolean;
  dubbingActive?: boolean;
  audioFxPreset: AudioFxPreset;
  editConfig: EditPlayerConfig;
  controlsVisible: boolean;
  onSurfaceTap: () => void;
  onHudInteract?: () => void;
  onDanmuFocusChange?: (focused: boolean) => void;
  onScrubStart?: () => void;
  onScrubEnd?: () => void;
  zoomScale: number;
  zoomRotateDeg: number;
  onResetZoomRotate: () => void;
  backgroundPlay: boolean;
  onToggleBackgroundPlay: () => void;
  showCenterPlayButton?: boolean;
}

export const LandscapePlayerOverlay: React.FC<LandscapePlayerOverlayProps> = ({
  title,
  language,
  isPlaying,
  isLocked,
  isPipMode = false,
  onToggleLock,
  onExitFullscreen,
  onTogglePlayPause,
  onNextEpisode,
  hasNextEpisode,
  currentTime,
  effectiveDuration,
  chapters = [],
  notes = [],
  skipMarkers = [],
  onScrubChange,
  onHoverScrub,
  danmakuEnabled,
  onToggleDanmaku,
  danmakuInput,
  onChangeDanmakuInput,
  onSendDanmaku,
  reaction,
  likesCount,
  onToggleLike,
  onShareSystem,
  onTakeScreenshot,
  onOpenSheet,
  playbackRate,
  selectedResolution,
  selectedDynamicRange,
  selectedSubtitleLangCode,
  subtitlesEnabled,
  dubbingActive = false,
  audioFxPreset,
  editConfig,
  controlsVisible,
  onSurfaceTap,
  onHudInteract,
  onDanmuFocusChange,
  onScrubStart,
  onScrubEnd,
  zoomScale,
  zoomRotateDeg,
  onResetZoomRotate,
  backgroundPlay,
  onToggleBackgroundPlay,
  showCenterPlayButton = false,
}) => {
  const [danmuFocused, setDanmuFocused] = useState(false);
  const [clockLabel, setClockLabel] = useState(() => {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  });

  useEffect(() => {
    const update = () => {
      const d = new Date();
      setClockLabel(`${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`);
    };
    const id = window.setInterval(update, 15000);
    return () => window.clearInterval(id);
  }, []);

  if (isPipMode) return null;

  // Screen lock mode: capture taps to reveal unlock pill only
  if (isLocked) {
    return (
      <div
        onPointerDown={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
        onClick={onSurfaceTap}
        style={{
          paddingLeft: 'max(1rem, env(safe-area-inset-left, 0px))',
          paddingRight: 'max(1rem, env(safe-area-inset-right, 0px))',
        }}
        className="absolute inset-0 z-30 isolate overflow-hidden flex items-center justify-end pointer-events-auto"
      >
        {controlsVisible && (
          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-full bg-black/75 border border-white/15 text-[11px] font-bold text-slate-200 pointer-events-none shadow-lg">
              {tx(language, "Locked • Tap lock", "Terkunci • Ketuk gembok")}
            </span>
            <button
              type="button"
              data-sfx="toggleOn"
              data-testid="landscape_unlock_button"
              onPointerDown={(e) => e.stopPropagation()}
              onTouchStart={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                onToggleLock();
              }}
              aria-label={tx(language, "Unlock screen", "Buka kunci layar")}
              className="kuro-press w-12 h-12 rounded-full bg-black/85 border border-[#38bdf8]/75 text-[#38bdf8] flex items-center justify-center shadow-xl cursor-pointer"
            >
              <Lock className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    );
  }

  const progressPct =
    effectiveDuration > 0 ? Math.min(100, Math.max(0, (currentTime / effectiveDuration) * 100)) : 0;
  const speedText =
    Math.abs(playbackRate - 1.0) < 0.01
      ? tx(language, "Speed", "Kecepatan")
      : `${playbackRate.toFixed(2).replace(/\.?0+$/, '')}x`;

  const resText =
    selectedResolution === 'auto'
      ? 'Auto'
      : `${selectedResolution.toUpperCase()}${selectedDynamicRange === 'HDR' ? ' HDR' : ''}`;

  const isTransformModified = Math.abs(zoomScale - 1) > 0.03 || Math.abs(zoomRotateDeg) > 1;
  const safeHorizontalPadding: React.CSSProperties = {
    paddingLeft: 'max(0.75rem, env(safe-area-inset-left, 0px))',
    paddingRight: 'max(0.75rem, env(safe-area-inset-right, 0px))',
  };

  return (
    <div
      className={`absolute inset-0 z-30 isolate overflow-hidden flex flex-col justify-between transition-opacity duration-200 ${
        controlsVisible || danmuFocused ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      {/* Dedicated non-interactive top & bottom gradient scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 z-0 bg-gradient-to-b from-black/85 via-black/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 z-0 bg-gradient-to-t from-black/95 via-black/75 to-transparent"
      />

      {/* TOP BAR: Back + Title | Live Clock | Like + Share + Three-Dots (NO watching badge, NO avatar/+Follow, NO Coin) */}
      <div
        onPointerDown={(e) => {
          e.stopPropagation();
          onHudInteract?.();
        }}
        onTouchStart={(e) => e.stopPropagation()}
        style={safeHorizontalPadding}
        className="relative z-30 shrink-0 flex items-center justify-between gap-2 py-1 sm:py-2"
      >
        <div className="flex items-center gap-1.5 min-w-0 flex-1">
          <button
            type="button"
            data-sfx="cancel"
            data-testid="landscape_back_button"
            onClick={() => {
              onHudInteract?.();
              onExitFullscreen();
            }}
            aria-label={tx(language, "Exit fullscreen", "Keluar layar penuh")}
            className="w-10 h-10 rounded-full hover:bg-white/15 text-white flex items-center justify-center shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-xs sm:text-sm font-bold text-white truncate min-w-0 flex-1">{title}</h2>
        </div>

        {/* Center subtle clock */}
        <span className="inline-block shrink-0 px-1.5 text-[11px] font-bold text-slate-300/90 tabular-nums pointer-events-none">
          {clockLabel}
        </span>

        {/* Top-Right: Like + Share + MoreVertical */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            type="button"
            data-sfx="none"
            data-testid="landscape_like_button"
            onClick={() => {
              onHudInteract?.();
              onToggleLike();
            }}
            aria-label={tx(language, "Like", "Suka")}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer min-h-[36px] ${
              reaction === 'like'
                ? 'bg-[#2596be]/30 border-[#38bdf8] text-[#38bdf8]'
                : 'bg-black/45 border-white/15 text-white hover:bg-white/15'
            }`}
          >
            <ThumbsUp className={`w-4 h-4 ${reaction === 'like' ? 'fill-[#38bdf8]/30' : ''}`} />
            <span className="tabular-nums text-[11px]">{formatCompactLikes(likesCount)}</span>
          </button>

          {editConfig.showBackgroundToggle && (
            <button
              type="button"
              data-sfx={backgroundPlay ? 'toggleOff' : 'toggleOn'}
              data-testid="landscape_background_button"
              onClick={() => {
                onHudInteract?.();
                onToggleBackgroundPlay();
              }}
              aria-label={tx(language, "Background play", "Putar di latar belakang")}
              className={`w-10 h-10 rounded-full border flex items-center justify-center cursor-pointer transition-colors ${
                backgroundPlay
                  ? 'bg-[#2596be]/30 border-[#38bdf8] text-[#38bdf8]'
                  : 'border-transparent hover:bg-white/15 text-white'
              }`}
            >
              <Headphones className="w-4 h-4" />
            </button>
          )}

          {editConfig.showShare && (
            <button
              type="button"
              data-sfx="none"
              data-testid="landscape_share_button"
              onClick={() => {
                onHudInteract?.();
                onShareSystem();
              }}
              aria-label={tx(language, "Share", "Bagikan")}
              className="w-10 h-10 rounded-full hover:bg-white/15 text-white flex items-center justify-center cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            data-sfx="confirm"
            data-testid="landscape_settings_button"
            onClick={() => {
              onHudInteract?.();
              onOpenSheet('main');
            }}
            aria-label={tx(language, "Player settings", "Pengaturan pemutar")}
            className="w-10 h-10 rounded-full hover:bg-white/15 text-white flex items-center justify-center cursor-pointer"
          >
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* MIDDLE AREA: Reset View pill (when zoomed/rotated) + Side Gesture Indicators + Right Edge Rail (Camera + Lock) */}
      <div
        style={safeHorizontalPadding}
        className="relative z-20 flex-1 min-h-0 overflow-hidden flex items-center justify-between pointer-events-none"
      >
        {editConfig.showSideGestureBar && (
          <>
            <span
              aria-hidden="true"
              style={{ left: 'max(0.375rem, calc(env(safe-area-inset-left, 0px) * 0.5))' }}
              className="absolute top-1/2 -translate-y-1/2 w-1 h-12 rounded-full bg-white/25 pointer-events-none"
            />
            <span
              aria-hidden="true"
              style={{ right: 'max(0.375rem, calc(env(safe-area-inset-right, 0px) * 0.5))' }}
              className="hidden sm:block absolute top-1/2 -translate-y-1/2 w-1 h-12 rounded-full bg-white/25 pointer-events-none"
            />
          </>
        )}

        {/* Center Play button when paused so playback can start immediately from HUD */}
        {!isPlaying && showCenterPlayButton && controlsVisible && (
          <button
            type="button"
            data-sfx="confirm"
            data-testid="landscape_center_play_button"
            onPointerDown={(e) => {
              e.stopPropagation();
              onHudInteract?.();
            }}
            onTouchStart={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              onHudInteract?.();
              onTogglePlayPause();
            }}
            aria-label={tx(language, "Play video", "Putar video")}
            className="kuro-press pointer-events-auto absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-[#2596be]/90 hover:bg-[#38bdf8] text-white flex items-center justify-center shadow-[0_0_24px_rgba(37,150,190,0.55)] transition-colors duration-150 cursor-pointer"
          >
            <Play className="w-6 h-6 fill-white ml-0.5" />
          </button>
        )}

        <div
          onPointerDown={(e) => {
            e.stopPropagation();
            onHudInteract?.();
          }}
          onTouchStart={(e) => e.stopPropagation()}
          className="pointer-events-auto"
        >
          {isTransformModified && (
            <button
              type="button"
              data-sfx="cancel"
              onClick={() => {
                onHudInteract?.();
                onResetZoomRotate();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/75 border border-[#38bdf8]/60 text-[11px] font-extrabold text-[#38bdf8] shadow-lg cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>
                {Math.round(zoomScale * 100)}%
                {Math.abs(zoomRotateDeg) > 1 ? ` • ${Math.round(zoomRotateDeg)}°` : ''} •{' '}
                {tx(language, "Reset", "Reset")}
              </span>
            </button>
          )}
        </div>

        <div
          onPointerDown={(e) => {
            e.stopPropagation();
            onHudInteract?.();
          }}
          onTouchStart={(e) => e.stopPropagation()}
          className="flex flex-col items-center gap-1.5 sm:gap-2 pointer-events-auto pr-1"
        >
          {editConfig.showScreenshot && (
            <button
              type="button"
              data-sfx="confirm"
              data-testid="landscape_screenshot_button"
              onClick={() => {
                onHudInteract?.();
                onTakeScreenshot();
              }}
              aria-label={tx(language, "Screenshot frame", "Tangkap layar")}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/65 hover:bg-black/85 border border-white/20 text-white flex items-center justify-center cursor-pointer"
            >
              <Camera className="w-4 h-4" />
            </button>
          )}
          {editConfig.showLock && (
            <button
              type="button"
              data-sfx="toggleOff"
              data-testid="landscape_lock_button"
              onClick={() => {
                onHudInteract?.();
                onToggleLock();
              }}
              aria-label={tx(language, "Lock screen", "Kunci layar")}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/65 hover:bg-black/85 border border-white/20 text-white flex items-center justify-center cursor-pointer"
            >
              <Unlock className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div
        onPointerDown={(e) => {
          e.stopPropagation();
          onHudInteract?.();
        }}
        onTouchStart={(e) => e.stopPropagation()}
        style={{
          ...safeHorizontalPadding,
          paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom, 0px))',
        }}
        className="relative z-30 shrink-0 pt-1 space-y-1 sm:space-y-1.5"
      >
        {/* Timestamp label like 00:23/31:26 + Timeline Scrub */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-200 tabular-nums">
            <span>
              {formatPlaybackTime(currentTime)}/{formatPlaybackTime(effectiveDuration)}
            </span>
            {playbackRate !== 1.0 && (
              <span className="text-[#38bdf8]">{playbackRate.toFixed(2).replace(/\.?0+$/, '')}x</span>
            )}
          </div>

          <div
            onPointerDown={(e) => e.stopPropagation()}
            onTouchStart={(e) => e.stopPropagation()}
            className="relative flex items-center h-8 touch-none"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
              onHoverScrub(pct * (effectiveDuration || 0), pct * 100);
            }}
            onMouseLeave={() => onHoverScrub(null, 0)}
          >
            {/* Visual track + cyan progress fill + shared chapter/bookmark/skip marker layer */}
            <div className="w-full h-1 bg-white/25 rounded-full relative pointer-events-none">
              <div className="absolute inset-0 overflow-hidden rounded-full">
                <div
                  className="w-full h-full origin-left bg-gradient-to-r from-[#2596be] to-[#38bdf8] rounded-full"
                  style={{ transform: `scaleX(${progressPct / 100})` }}
                />
              </div>
              <SeekBarMarkerLayer
                durationSec={effectiveDuration}
                chapters={chapters}
                notes={notes}
                skipMarkers={skipMarkers}
              />
            </div>
            <input
              type="range"
              min={0}
              max={effectiveDuration > 0 ? effectiveDuration : 100}
              step={0.1}
              value={Math.min(currentTime, effectiveDuration || 100)}
              onPointerDown={(e) => {
                e.stopPropagation();
                onScrubStart?.();
                onHudInteract?.();
              }}
              onPointerUp={() => onScrubEnd?.()}
              onPointerCancel={() => onScrubEnd?.()}
              onTouchStart={(e) => {
                e.stopPropagation();
                onScrubStart?.();
                onHudInteract?.();
              }}
              onTouchEnd={() => onScrubEnd?.()}
              onTouchCancel={() => onScrubEnd?.()}
              onChange={(e) => {
                onHudInteract?.();
                onScrubChange(e);
              }}
              aria-label={tx(language, "Playback position", "Posisi pemutaran")}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer touch-none"
            />
            <span
              style={{ left: `calc(${progressPct}% - 7px)` }}
              className="pointer-events-none absolute w-3.5 h-3.5 rounded-full bg-white border-2 border-[#38bdf8] shadow-[0_0_8px_rgba(56,189,248,0.85)]"
            />
          </div>
        </div>

        {/* Bottom Action Row */}
        <div className="flex items-center justify-between gap-1.5 sm:gap-2">
          {/* Left: Play/Pause, Next, Danmu Toggle, Send danmu input */}
          <div className="flex items-center gap-1 sm:gap-1.5 min-w-0 shrink-0">
            <button
              type="button"
              data-sfx="confirm"
              data-testid="landscape_play_pause_button"
              onClick={() => {
                onHudInteract?.();
                onTogglePlayPause();
              }}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="w-9 h-9 rounded-full hover:bg-white/15 text-white flex items-center justify-center shrink-0 cursor-pointer"
            >
              {isPlaying ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white" />}
            </button>

            {hasNextEpisode && (
              <button
                type="button"
                data-sfx="navigation"
                data-testid="landscape_next_episode_button"
                onClick={() => {
                  onHudInteract?.();
                  onNextEpisode();
                }}
                aria-label={tx(language, "Next episode", "Episode berikutnya")}
                className="w-9 h-9 rounded-full hover:bg-white/15 text-white flex items-center justify-center shrink-0 cursor-pointer"
              >
                <SkipForward className="w-4 h-4 fill-white" />
              </button>
            )}

            {editConfig.showDanmu && (
              <>
                <button
                  type="button"
                  data-sfx={danmakuEnabled ? 'toggleOff' : 'toggleOn'}
                  data-testid="landscape_danmu_toggle"
                  onClick={() => {
                    onHudInteract?.();
                    onToggleDanmaku();
                  }}
                  aria-label="Toggle Danmaku"
                  className={`w-9 h-8 rounded-lg border text-xs font-bold flex items-center justify-center shrink-0 cursor-pointer ${
                    danmakuEnabled
                      ? 'bg-[#2596be]/25 border-[#38bdf8]/60 text-[#38bdf8]'
                      : 'bg-white/10 border-white/15 text-slate-400'
                  }`}
                >
                  <Tv className="w-4 h-4" />
                </button>

                <form
                  onSubmit={(e) => {
                    onHudInteract?.();
                    onSendDanmaku(e);
                  }}
                  className="flex items-center bg-white/12 border border-white/15 focus-within:border-[#38bdf8] rounded-full px-2.5 py-1 max-w-[140px] sm:max-w-[190px]"
                >
                  <input
                    type="text"
                    value={danmakuInput}
                    onFocus={() => {
                      setDanmuFocused(true);
                      onDanmuFocusChange?.(true);
                      onHudInteract?.();
                    }}
                    onBlur={() => {
                      setDanmuFocused(false);
                      onDanmuFocusChange?.(false);
                      onHudInteract?.();
                    }}
                    onChange={(e) => {
                      onHudInteract?.();
                      onChangeDanmakuInput(e.target.value);
                    }}
                    placeholder={tx(language, "Send danmu", "Kirim danmu")}
                    className="bg-transparent text-[11px] text-white placeholder-slate-300 outline-none w-16 sm:w-24"
                  />
                  {danmakuInput.trim() && (
                    <button
                      type="submit"
                      data-sfx="none"
                      data-testid="landscape_send_danmu_button"
                      aria-label="Send danmu"
                      className="text-[#38bdf8] ml-1 shrink-0 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  )}
                </form>
              </>
            )}
          </div>

          {/* Right: Translation & Subtitles, Episodes, Speed, Kuro FX, Resolution */}
          <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar min-w-0">
            {editConfig.showSubtitles && (
              <button
                type="button"
                data-sfx="regular"
                data-testid="landscape_subtitles_button"
                onClick={() => {
                  onHudInteract?.();
                  onOpenSheet('subtitles');
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-bold shrink-0 cursor-pointer whitespace-nowrap min-h-[36px] ${
                  subtitlesEnabled || dubbingActive
                    ? 'bg-[#2596be]/25 border border-[#38bdf8]/50 text-[#38bdf8]'
                    : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
              >
                {subtitlesEnabled ? (
                  <CountryFlagIcon countryOrLang={selectedSubtitleLangCode} className="w-4 h-3" />
                ) : (
                  <Captions className="w-3.5 h-3.5 text-[#38bdf8]" />
                )}
                <span className="sm:hidden">{tx(language, "Subtitles", "Subtitle")}</span>
                <span className="hidden sm:inline">
                  {tx(language, "Translation & Subtitles", "Terjemahan & Subtitle")}
                </span>
              </button>
            )}

            {editConfig.showEpisodes && (
              <button
                type="button"
                data-sfx="regular"
                data-testid="landscape_episodes_button"
                onClick={() => {
                  onHudInteract?.();
                  onOpenSheet('episodes');
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-bold text-white shrink-0 cursor-pointer whitespace-nowrap min-h-[36px]"
              >
                <ListVideo className="w-3.5 h-3.5 text-[#38bdf8] sm:hidden" />
                <span>{tx(language, "Episodes", "Episode")}</span>
              </button>
            )}

            {editConfig.showSpeed && (
              <button
                type="button"
                data-sfx="regular"
                data-testid="landscape_speed_button"
                onClick={() => {
                  onHudInteract?.();
                  onOpenSheet('speed');
                }}
                className={`px-2.5 py-1.5 rounded-full text-[11px] font-bold shrink-0 cursor-pointer tabular-nums whitespace-nowrap min-h-[36px] ${
                  Math.abs(playbackRate - 1.0) >= 0.01
                    ? 'bg-[#2596be]/25 border border-[#38bdf8]/50 text-[#38bdf8]'
                    : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
              >
                {speedText}
              </button>
            )}

            {editConfig.showAudioFx && (
              <button
                type="button"
                data-sfx="regular"
                data-testid="landscape_audiofx_button"
                onClick={() => {
                  onHudInteract?.();
                  onOpenSheet('audioFx');
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-bold shrink-0 cursor-pointer whitespace-nowrap min-h-[36px] ${
                  audioFxPreset !== 'standard'
                    ? 'bg-[#2596be]/25 border border-[#38bdf8]/50 text-[#38bdf8]'
                    : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
              >
                <AudioLines className="w-3.5 h-3.5 text-[#38bdf8]" />
                <span>
                  {audioFxPreset === 'standard'
                    ? 'Kuro FX'
                    : audioFxPreset === 'spatial'
                      ? 'Spatial'
                      : audioFxPreset === 'vocal'
                        ? 'Vocal'
                        : 'Bass+'}
                </span>
              </button>
            )}

            {editConfig.showQuality && (
              <button
                type="button"
                data-sfx="regular"
                data-testid="landscape_quality_button"
                onClick={() => {
                  onHudInteract?.();
                  onOpenSheet('quality');
                }}
                className="px-2.5 py-1.5 rounded-full bg-[#2596be]/30 border border-[#38bdf8]/50 text-[11px] font-extrabold text-[#38bdf8] shrink-0 cursor-pointer whitespace-nowrap min-h-[36px]"
              >
                {resText}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
