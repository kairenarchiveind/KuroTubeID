import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Columns2,
  Link2,
  Link2Off,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { VideoDoc } from '../types';
import { getPublicVideoDocs } from '../services/videoService';
import { safeMediaUrl, useMediaUrl } from '../hooks/useMediaUrl';
import { formatTimestampSec } from '../utils/markdownAndTimestamps';
import { releaseMediaElement } from '../utils/videoCleanup';
import { useT } from '../i18n';

interface PaneProps {
  label: string;
  defaultMuted?: boolean;
  videos: VideoDoc[];
  selectedId: string;
  onSelectVideo: (id: string) => void;
  videoRef: React.RefObject<HTMLVideoElement | null>;
  syncMaster: boolean;
  onSyncPlay?: () => void;
  onSyncPause?: () => void;
  onSyncSeek?: (timeSec: number) => void;
}

const SplitVideoPane: React.FC<PaneProps> = ({
  label,
  defaultMuted = false,
  videos,
  selectedId,
  onSelectVideo,
  videoRef,
  syncMaster,
  onSyncPlay,
  onSyncPause,
  onSyncSeek,
}) => {
  const { t, tf } = useT();
  const selected = videos.find((v) => v.id === selectedId) || videos[0];
  const resolvedVideo = useMediaUrl(selected?.videoUrl);
  const videoSrc = safeMediaUrl(resolvedVideo, selected?.videoUrl);
  const [muted, setMuted] = useState(defaultMuted);
  const [speed, setSpeed] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = muted;
      videoRef.current.playbackRate = speed;
    }
  }, [muted, speed, videoSrc, videoRef]);

  const attachPaneVideoRef = useCallback(
    (el: HTMLVideoElement | null) => {
      const mutableRef = videoRef as React.MutableRefObject<HTMLVideoElement | null>;
      if (mutableRef.current && mutableRef.current !== el) {
        releaseMediaElement(mutableRef.current);
      }
      mutableRef.current = el;
    },
    [videoRef]
  );

  useEffect(() => {
    const el = videoRef.current;
    return () => {
      if (el) {
        releaseMediaElement(el);
      }
    };
  }, [videoSrc, videoRef]);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      if (syncMaster) onSyncPlay?.();
    } else {
      el.pause();
      if (syncMaster) onSyncPause?.();
    }
  };

  return (
    <div className="rounded-2xl bg-[#0c1220] border border-[#242e44] overflow-hidden flex flex-col">
      <div className="p-2.5 border-b border-[#1d263b] flex items-center justify-between gap-2">
        <span className="text-[11px] font-extrabold text-[#38bdf8] uppercase shrink-0">{label}</span>
        <select
          value={selected?.id || ''}
          onChange={(e) => onSelectVideo(e.target.value)}
          aria-label={tf("selectVideoFor", "Pilih video untuk {label}", { label })}
          className="flex-1 min-w-0 min-h-[40px] rounded-xl bg-[#141824] border border-[#242e44] px-2.5 text-xs text-white outline-none"
        >
          {videos.map((v) => (
            <option key={v.id} value={v.id}>
              {v.title} — {v.channelName}
            </option>
          ))}
        </select>
      </div>

      <div className="relative aspect-video bg-black">
        {videoSrc ? (
          <video
            ref={attachPaneVideoRef}
            src={videoSrc}
            playsInline
            muted={muted}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
            className="w-full h-full object-contain"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs text-slate-400">
            {t('Select a video to play', 'Pilih video untuk diputar')}
          </div>
        )}
      </div>

      <div className="p-2.5 space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-slate-400 w-10 shrink-0">
            {formatTimestampSec(currentTime)}
          </span>
          <input
            type="range"
            min={0}
            max={Math.max(1, duration)}
            value={Math.min(currentTime, duration || 1)}
            onChange={(e) => {
              const t = Number(e.target.value);
              if (videoRef.current) videoRef.current.currentTime = t;
              setCurrentTime(t);
              if (syncMaster) onSyncSeek?.(t);
            }}
            aria-label={`Seek ${label}`}
            className="flex-1 accent-[#38bdf8]"
          />
          <span className="text-[10px] font-mono text-slate-400 w-10 text-right shrink-0">
            {formatTimestampSec(duration)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              data-sfx="regular"
              onClick={togglePlay}
              aria-label={playing ? tf("pause", "Jeda {label}", { label }) : t(`Play ${label}`, `Putar ${label}`)}
              className="kuro-press min-w-[44px] min-h-[44px] rounded-xl bg-[#182235] text-white flex items-center justify-center cursor-pointer"
            >
              {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
            </button>
            <button
              type="button"
              data-sfx={muted ? 'toggleOn' : 'toggleOff'}
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? tf("unmute", "Aktifkan suara {label}", { label }) : t(`Mute ${label}`, `Bisukan ${label}`)}
              className="kuro-press min-w-[44px] min-h-[44px] rounded-xl bg-[#141824] border border-[#242e44] text-slate-200 flex items-center justify-center cursor-pointer"
            >
              {muted ? <VolumeX className="w-4 h-4 text-rose-300" /> : <Volume2 className="w-4 h-4 text-[#38bdf8]" />}
            </button>
          </div>

          <select
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            aria-label={tf("speed", "Kecepatan {label}", { label })}
            className="min-h-[44px] rounded-xl bg-[#141824] border border-[#242e44] px-2.5 text-xs font-bold text-white"
          >
            {[0.5, 0.75, 1, 1.25, 1.5, 2].map((r) => (
              <option key={r} value={r}>
                {r}x
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export const SplitViewPage: React.FC = () => {
  const navigate = useNavigate();
  const { t, tf } = useT();
  const [searchParams, setSearchParams] = useSearchParams();

  const [videos, setVideos] = useState<VideoDoc[]>([]);
  const [leftId, setLeftId] = useState(searchParams.get('left') || '');
  const [rightId, setRightId] = useState(searchParams.get('right') || '');
  const [syncMaster, setSyncMaster] = useState(true);

  const leftRef = useRef<HTMLVideoElement | null>(null);
  const rightRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    getPublicVideoDocs({ type: 'all' }).then((docs) => {
      setVideos(docs);
      if (!leftId && docs[0]) setLeftId(docs[0].id);
      if (!rightId && (docs[1] || docs[0])) setRightId((docs[1] || docs[0]).id);
    });
  }, []);

  useEffect(() => {
    const next = new URLSearchParams();
    if (leftId) next.set('left', leftId);
    if (rightId) next.set('right', rightId);
    setSearchParams(next, { replace: true });
  }, [leftId, rightId, setSearchParams]);

  const handleMasterPlayAll = () => {
    if (leftRef.current) void leftRef.current.play().catch(() => {});
    if (rightRef.current) void rightRef.current.play().catch(() => {});
  };

  const handleMasterPauseAll = () => {
    leftRef.current?.pause();
    rightRef.current?.pause();
  };

  const handleSyncSeekFromLeft = (t: number) => {
    if (syncMaster && rightRef.current) rightRef.current.currentTime = t;
  };
  const handleSyncSeekFromRight = (t: number) => {
    if (syncMaster && leftRef.current) leftRef.current.currentTime = t;
  };

  return (
    <div
      data-testid="split_view_page"
      className="w-full min-w-0 max-w-4xl mx-auto px-3 py-4 pb-24 font-['KuroFont'] space-y-4 overflow-x-hidden"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#242e44]">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            data-sfx="navigation"
            onClick={() => navigate(-1)}
            aria-label={t('Back', 'Kembali')}
            className="kuro-press min-w-[48px] min-h-[48px] rounded-xl bg-[#141824] border border-[#242e44] flex items-center justify-center text-slate-200 hover:bg-[#1a2234] cursor-pointer shrink-0 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <h1 className="text-lg font-extrabold text-white flex items-center gap-2">
              <Columns2 className="w-5 h-5 text-[#38bdf8] shrink-0" />
              <span>{t('Split Comparison View', 'Split View Pembanding')}</span>
            </h1>
            <p className="text-xs text-slate-400">
              {t(
                'Compare two videos side by side with optional Master Clock synchronization',
                'Bandingkan dua video berdampingan dengan opsi sinkronisasi Master Clock'
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            data-sfx={syncMaster ? 'toggleOff' : 'toggleOn'}
            onClick={() => setSyncMaster((s) => !s)}
            data-testid="split_sync_toggle"
            className={`kuro-press min-h-[48px] px-3.5 rounded-xl border text-xs font-extrabold flex items-center gap-2 cursor-pointer transition-colors ${
              syncMaster
                ? 'bg-[#2596be]/25 border-[#38bdf8]/60 text-[#38bdf8]'
                : 'bg-[#141824] border-[#242e44] text-slate-300'
            }`}
          >
            {syncMaster ? <Link2 className="w-4 h-4" /> : <Link2Off className="w-4 h-4" />}
            <span>{syncMaster ? t('Master Clock: Synced', 'Master Clock: Sinkron') : t('Master Clock: Free', 'Master Clock: Bebas')}</span>
          </button>

          <button
            type="button"
            data-sfx="regular"
            onClick={handleMasterPlayAll}
            className="kuro-press min-h-[48px] px-3.5 rounded-xl bg-white text-[#050811] text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{t('Play Both', 'Putar Keduanya')}</span>
          </button>
          <button
            type="button"
            data-sfx="regular"
            onClick={handleMasterPauseAll}
            className="kuro-press min-h-[48px] px-3.5 rounded-xl bg-[#141824] border border-[#242e44] text-slate-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Pause className="w-4 h-4" />
            <span>{t('Pause', 'Jeda')}</span>
          </button>
        </div>
      </div>

      {/* Dual Video Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SplitVideoPane
          label={t('Left Panel', 'Panel Kiri')}
          defaultMuted={false}
          videos={videos}
          selectedId={leftId}
          onSelectVideo={setLeftId}
          videoRef={leftRef}
          syncMaster={syncMaster}
          onSyncPlay={() => void rightRef.current?.play().catch(() => {})}
          onSyncPause={() => rightRef.current?.pause()}
          onSyncSeek={handleSyncSeekFromLeft}
        />
        <SplitVideoPane
          label={t('Right Panel', 'Panel Kanan')}
          defaultMuted={true}
          videos={videos}
          selectedId={rightId}
          onSelectVideo={setRightId}
          videoRef={rightRef}
          syncMaster={syncMaster}
          onSyncPlay={() => void leftRef.current?.play().catch(() => {})}
          onSyncPause={() => leftRef.current?.pause()}
          onSyncSeek={handleSyncSeekFromRight}
        />
      </div>
    </div>
  );
};
