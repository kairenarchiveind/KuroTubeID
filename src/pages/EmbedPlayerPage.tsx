import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import {
  AudioLines,
  ExternalLink,
  HandMetal,
  Lock,
  Pause,
  Play,
  Subtitles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { getVideoDetails } from '../services/videoService';
import { evaluateEmbedAccess, parseEmbedSearchParams } from '../services/embedShareService';
import {
  computeAccessibilityPlaybackVolume,
  createPlayerAnnouncementIfNeeded,
  formatTrackRoleLabel,
  getContrastPresetStyles,
  getSubtitleReadabilityPrefs,
  LiveAnnouncementEvent,
  parseAndValidateSdhText,
} from '../services/accessibilityTracksService';
import { idbGet } from '../services/local/indexedDb';
import { ChannelDoc, TrackDoc, VideoDoc } from '../types';
import { useMediaUrl } from '../hooks/useMediaUrl';
import { releaseMediaElement } from '../utils/videoCleanup';
import { useT } from '../i18n';

export const EmbedPlayerPage: React.FC = () => {
  const { videoId } = useParams<{ videoId: string }>();
  const location = useLocation();
  const { language, t } = useT();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const adAudioRef = useRef<HTMLAudioElement | null>(null);
  const signVideoRef = useRef<HTMLVideoElement | null>(null);

  const attachVideoRef = useCallback((el: HTMLVideoElement | null) => {
    if (videoRef.current && videoRef.current !== el) {
      releaseMediaElement(videoRef.current);
    }
    videoRef.current = el;
  }, []);

  const attachAdAudioRef = useCallback((el: HTMLAudioElement | null) => {
    if (adAudioRef.current && adAudioRef.current !== el) {
      releaseMediaElement(adAudioRef.current);
    }
    adAudioRef.current = el;
  }, []);

  const attachSignVideoRef = useCallback((el: HTMLVideoElement | null) => {
    if (signVideoRef.current && signVideoRef.current !== el) {
      releaseMediaElement(signVideoRef.current);
    }
    signVideoRef.current = el;
  }, []);

  const [video, setVideo] = useState<VideoDoc | null>(null);
  const [tracks, setTracks] = useState<TrackDoc[]>([]);
  const [channel, setChannel] = useState<ChannelDoc | null>(null);
  const [loading, setLoading] = useState(true);
  const [accessError, setAccessError] = useState<string | null>(null);

  const embedParams = useMemo(
    () => parseEmbedSearchParams(location.search, video?.duration),
    [location.search, video?.duration]
  );

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(embedParams.muted);
  const [currentTime, setCurrentTime] = useState(embedParams.startSec);
  const [duration, setDuration] = useState(0);
  const [selectedAudioTrackId, setSelectedAudioTrackId] = useState<string>('default');
  const [selectedSubTrackId, setSelectedSubTrackId] = useState<string>('off');
  const [showSignPip, setShowSignPip] = useState(false);
  const [announcement, setAnnouncement] = useState<LiveAnnouncementEvent | null>(null);
  const prefs = useMemo(() => getSubtitleReadabilityPrefs(), []);

  const announce = useCallback((key: string, text: string, politeness: 'polite' | 'assertive' = 'polite') => {
    setAnnouncement((prev) =>
      createPlayerAnnouncementIfNeeded({ key, text, politeness, previous: prev }) || prev
    );
  }, []);

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!videoId) {
        setAccessError(t('Invalid video ID.', 'Video ID tidak valid.'));
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const detail = await getVideoDetails(videoId);
        if (!active) return;
        const ch = detail.video?.channelId
          ? await idbGet<ChannelDoc>('channels', detail.video.channelId).catch(() => null)
          : null;
        if (!active) return;
        const evalRes = evaluateEmbedAccess(
          {
            video: detail.video
              ? {
                  id: detail.video.id,
                  visibility: detail.video.visibility,
                  moderationStatus: detail.video.moderationStatus,
                  allowEmbeds: detail.video.allowEmbeds,
                  status: detail.video.status,
                }
              : null,
            channel: ch,
          },
          language
        );
        if (!evalRes.allowed) {
          setAccessError(
            evalRes.reason || t('Embedding is not allowed for this video.', 'Embed tidak diizinkan untuk video ini.')
          );
          setVideo(null);
          setLoading(false);
          return;
        }
        setAccessError(null);
        setVideo(detail.video);
        setChannel(ch);
        setTracks(detail.tracks || []);

        if (embedParams.audioLang) {
          const matchedAudio = (detail.tracks || []).find(
            (tr) => tr.type === 'audio' && tr.language.toLowerCase() === embedParams.audioLang!.toLowerCase()
          );
          if (matchedAudio) setSelectedAudioTrackId(matchedAudio.id);
        }
        if (embedParams.subLang) {
          const matchedSub = (detail.tracks || []).find(
            (tr) => tr.type === 'subtitle' && tr.language.toLowerCase() === embedParams.subLang!.toLowerCase()
          );
          if (matchedSub) setSelectedSubTrackId(matchedSub.id);
        }
      } catch (err: any) {
        if (active) setAccessError(err?.message || t('Failed to load embed player.', 'Gagal memuat pemutar embed.'));
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, [embedParams.audioLang, embedParams.subLang, videoId, language]);

  const resolvedVideoSrc = useMediaUrl(video?.videoUrl || '');
  const activeAudioTrack = useMemo(
    () => tracks.find((t) => t.id === selectedAudioTrackId && t.type === 'audio') || null,
    [selectedAudioTrackId, tracks]
  );
  const signLangTrack = useMemo(
    () => tracks.find((t) => t.type === 'video' && t.accessibilityRole === 'sign_language') || null,
    [tracks]
  );
  const activeSubTrack = useMemo(
    () => tracks.find((t) => t.id === selectedSubTrackId && t.type === 'subtitle') || null,
    [selectedSubTrackId, tracks]
  );

  const parsedSdh = useMemo(() => {
    if (!activeSubTrack?.rawText) return null;
    return parseAndValidateSdhText(activeSubTrack.rawText, prefs.maxCpsThreshold);
  }, [activeSubTrack?.rawText, prefs.maxCpsThreshold]);

  const activeCueText = useMemo(() => {
    if (!parsedSdh?.valid) return '';
    const cue = parsedSdh.cues.find((c) => currentTime >= c.startSec && currentTime <= c.endSec);
    return cue?.text || '';
  }, [currentTime, parsedSdh]);

  // Apply non-cumulative ducking when Audio Description is active
  useEffect(() => {
    const vEl = videoRef.current;
    if (!vEl) return;
    const adActive = activeAudioTrack?.accessibilityRole === 'audio_description';
    vEl.muted = embedParams.autoplay ? true : isMuted;
    vEl.volume = computeAccessibilityPlaybackVolume({
      userBaselineVolume: 1,
      audioDescriptionActive: Boolean(adActive),
      duckOriginalAudioOnAd: prefs.duckOriginalAudioOnAd,
      adDuckLevel: prefs.adDuckLevel,
    });
  }, [activeAudioTrack, embedParams.autoplay, isMuted, prefs.adDuckLevel, prefs.duckOriginalAudioOnAd]);

  useEffect(() => {
    if (embedParams.autoplay) {
      setIsMuted(true);
    }
  }, [embedParams.autoplay]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play().catch(() => {});
      void adAudioRef.current?.play().catch(() => {});
      void signVideoRef.current?.play().catch(() => {});
    } else {
      v.pause();
      adAudioRef.current?.pause();
      signVideoRef.current?.pause();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen w-full bg-black text-white flex items-center justify-center text-xs">
        {t('Loading KuroTube embed player...', 'Memuat pemutar embed KuroTube...')}
      </div>
    );
  }

  if (accessError || !video) {
    const isPrivacyBlocked =
      accessError?.toLowerCase().includes('privat') ||
      accessError?.toLowerCase().includes('private');
    return (
      <div
        className="min-h-screen w-full bg-[#050811] text-slate-200 flex flex-col items-center justify-center p-6 text-center gap-3"
        data-testid="embed_restricted_state"
      >
        <div className="w-12 h-12 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-300">
          <Lock className="w-6 h-6" />
        </div>
        <h1 className="text-sm font-bold text-white">
          {t('Embed Unavailable', 'Penyematan Tidak Tersedia')}
        </h1>
        <p className="text-xs text-slate-400 max-w-md">{accessError}</p>
        {videoId && !isPrivacyBlocked && (
          <a
            href={`#/watch/${encodeURIComponent(videoId)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[40px] px-4 rounded-full bg-white text-[#050811] text-xs font-bold inline-flex items-center gap-1.5"
          >
            <span>{t('Watch on KuroTube', 'Tonton di KuroTube')}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    );
  }

  const subStyle = getContrastPresetStyles(prefs.contrastPreset);
  const audioTracks = tracks.filter((t) => t.type === 'audio');
  const subtitleTracks = tracks.filter((t) => t.type === 'subtitle');

  return (
    <div className="relative w-full h-screen min-h-[240px] bg-black text-white overflow-hidden select-none">
      {/* Screen reader live region */}
      <div className="sr-only" aria-live={announcement?.politeness || 'polite'} aria-atomic="true">
        {announcement?.text || ''}
      </div>

      <video
        ref={attachVideoRef}
        src={resolvedVideoSrc}
        poster={video.thumbnailUrl}
        playsInline
        autoPlay={embedParams.autoplay}
        muted={embedParams.autoplay ? true : isMuted}
        onLoadedMetadata={(e) => {
          const el = e.currentTarget;
          setDuration(el.duration || video.duration || 0);
          if (embedParams.startSec > 0) {
            el.currentTime = embedParams.startSec;
          }
        }}
        onTimeUpdate={(e) => {
          const t = e.currentTarget.currentTime;
          setCurrentTime(t);
          if (adAudioRef.current && Math.abs(adAudioRef.current.currentTime - t) > 0.35) {
            adAudioRef.current.currentTime = Math.max(0, t + (activeAudioTrack?.syncOffsetMs || 0) / 1000);
          }
          if (signVideoRef.current && Math.abs(signVideoRef.current.currentTime - t) > 0.35) {
            signVideoRef.current.currentTime = Math.max(0, t + (signLangTrack?.syncOffsetMs || 0) / 1000);
          }
        }}
        onPlay={() => {
          setIsPlaying(true);
          announce('play', t('Playing video.', 'Memutar video.'));
        }}
        onPause={() => {
          setIsPlaying(false);
          announce('pause', t('Video paused.', 'Video dijeda.'));
        }}
        onEnded={() => {
          setIsPlaying(false);
          announce('ended', t('Playback ended.', 'Pemutaran selesai.'));
        }}
        onError={() => announce('error', t('Error loading media.', 'Terjadi kesalahan memuat media.'), 'assertive')}
        onClick={togglePlay}
        className="w-full h-full object-contain bg-black cursor-pointer"
      />

      {activeAudioTrack && (
        <audio ref={attachAdAudioRef} src={activeAudioTrack.srcUrl} preload="metadata" />
      )}

      {/* Sign Language Synchronized PiP */}
      {showSignPip && signLangTrack && (
        <div
          className="absolute top-3 right-3 w-28 sm:w-36 aspect-video rounded-xl overflow-hidden border-2 border-sky-400 bg-black shadow-lg z-20"
          aria-label={t('Sign Language Interpreter', 'Interpreter Bahasa Isyarat')}
        >
          <video
            ref={attachSignVideoRef}
            src={signLangTrack.srcUrl}
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Subtitle / SDH Readability Overlay */}
      {activeSubTrack && (
        <div className="absolute bottom-14 left-4 right-4 flex justify-center pointer-events-none z-10">
          {parsedSdh && !parsedSdh.valid ? (
            <div className="px-3 py-1 rounded bg-rose-950/90 border border-rose-500/40 text-[11px] text-rose-200">
              {t('Invalid caption file:', 'Berkas caption tidak valid:')} {parsedSdh.errors[0]}
            </div>
          ) : activeCueText ? (
            <div
              className="px-3 py-1.5 rounded-lg text-xs sm:text-sm text-center max-w-[90%]"
              style={{
                color: subStyle.textColor,
                backgroundColor: subStyle.bgColor,
                border: `1px solid ${subStyle.borderColor}`,
                letterSpacing: `${prefs.letterSpacingEm}em`,
                lineHeight: prefs.lineHeight,
              }}
            >
              {activeCueText}
            </div>
          ) : null}
        </div>
      )}

      {/* Chromeless Top Title Bar */}
      {embedParams.controls && (
        <div className="absolute top-0 inset-x-0 px-3 py-2 bg-gradient-to-b from-black/80 to-transparent flex items-center justify-between gap-2 z-20">
          <div className="min-w-0">
            <div className="text-xs font-bold text-white truncate">{video.title}</div>
            <div className="text-[10px] text-slate-300 truncate">{channel?.title || video.channelName}</div>
          </div>
          <a
            href={`#/watch/${encodeURIComponent(video.id)}${Math.floor(currentTime) > 0 ? `?t=${Math.floor(currentTime)}` : ''}`}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[34px] px-2.5 rounded-full bg-white/15 hover:bg-white/25 text-[11px] font-bold text-white inline-flex items-center gap-1 shrink-0"
          >
            <span>KuroTube</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      )}

      {/* Chromeless Bottom Controls */}
      {embedParams.controls && (
        <div className="absolute bottom-0 inset-x-0 px-3 py-2 bg-gradient-to-t from-black/90 via-black/60 to-transparent flex items-center justify-between gap-2 z-20">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? t('Pause', 'Jeda') : t('Play', 'Putar')}
              className="min-w-[38px] min-h-[38px] rounded-full bg-white/15 hover:bg-white/25 inline-flex items-center justify-center cursor-pointer"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setIsMuted((m) => !m)}
              aria-label={isMuted ? t('Unmute', 'Bunyikan') : t('Mute', 'Bisukan')}
              className="min-w-[38px] min-h-[38px] rounded-full bg-white/15 hover:bg-white/25 inline-flex items-center justify-center cursor-pointer"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <span className="text-[11px] font-mono text-slate-200 px-1">
              {Math.floor(currentTime)}s / {Math.floor(duration || video.duration || 0)}s
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {audioTracks.length > 0 && (
              <div className="inline-flex items-center gap-1 bg-white/10 rounded-lg px-1.5">
                <AudioLines className="w-3.5 h-3.5 text-sky-300" />
                <select
                  aria-label={t('Select Audio Track', 'Pilih Track Audio')}
                  value={selectedAudioTrackId}
                  onChange={(e) => {
                    setSelectedAudioTrackId(e.target.value);
                    announce('audio_track', t('Audio track changed.', 'Track audio diganti.'));
                  }}
                  className="min-h-[34px] bg-transparent text-[11px] text-white outline-none"
                >
                  <option value="default" className="bg-zinc-900">
                    {t('Original Audio', 'Audio Asli')}
                  </option>
                  {audioTracks.map((tr) => (
                    <option key={tr.id} value={tr.id} className="bg-zinc-900">
                      {formatTrackRoleLabel(tr, language)}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {subtitleTracks.length > 0 && (
              <div className="inline-flex items-center gap-1 bg-white/10 rounded-lg px-1.5">
                <Subtitles className="w-3.5 h-3.5 text-pink-300" />
                <select
                  aria-label={t('Select Subtitles', 'Pilih Subtitle')}
                  value={selectedSubTrackId}
                  onChange={(e) => {
                    setSelectedSubTrackId(e.target.value);
                    announce('sub_track', t('Subtitles changed.', 'Subtitle diganti.'));
                  }}
                  className="min-h-[34px] bg-transparent text-[11px] text-white outline-none"
                >
                  <option value="off" className="bg-zinc-900">
                    {t('Sub Off', 'Sub Nonaktif')}
                  </option>
                  {subtitleTracks.map((tr) => (
                    <option key={tr.id} value={tr.id} className="bg-zinc-900">
                      {formatTrackRoleLabel(tr, language)}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {signLangTrack && (
              <button
                type="button"
                onClick={() => setShowSignPip((s) => !s)}
                aria-label={t('Toggle Sign Language PiP', 'Toggle Bahasa Isyarat PiP')}
                className={`min-h-[34px] px-2 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                  showSignPip ? 'bg-sky-500 text-black' : 'bg-white/15 text-white'
                }`}
              >
                <HandMetal className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t('Sign', 'Isyarat')}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default EmbedPlayerPage;
