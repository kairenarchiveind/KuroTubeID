import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Award,
  Check,
  Flame,
  Lock,
  Pin,
  PinOff,
  Play,
  RotateCcw,
  Scissors,
  Settings2,
  ShieldAlert,
  Square,
  ThumbsUp,
} from 'lucide-react';
import {
  castHighlightVote,
  removeHighlightVote,
  restoreAutomaticHighlights,
  saveHighlightConfig,
  setHighlightVotingWindow,
  toggleHighlightPinClip,
} from '../../services/highlightsService';
import { useToastStore } from '../../store/useToastStore';
import {
  ClipDoc,
  HighlightConfigDoc,
  HighlightLeaderboardEntry,
  Language,
  VideoDoc,
  VideoItem,
} from '../../types';
import { formatDurationSec } from '../../utils/mediaProcessor';
import { tx, txf } from '../../i18n';

interface HighlightsTabPanelProps {
  video: VideoDoc | VideoItem;
  config: HighlightConfigDoc;
  entries: HighlightLeaderboardEntry[];
  votingOpen: boolean;
  isOwnerOrAdmin: boolean;
  language: Language;
  activeReelClipId: string | null;
  isReelPlaying: boolean;
  onPlayReel: (clips: ClipDoc[], startIndex?: number) => void;
  onStopReel: () => void;
  onCreateClipRequest: () => void;
  onRefresh: () => Promise<void>;
}

export const HighlightsTabPanel: React.FC<HighlightsTabPanelProps> = ({
  video,
  config,
  entries,
  votingOpen,
  isOwnerOrAdmin,
  language,
  activeReelClipId,
  isReelPlaying,
  onPlayReel,
  onStopReel,
  onCreateClipRequest,
  onRefresh,
}) => {
  const addToast = useToastStore((s) => s.addToast);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [revealedSpoilers, setRevealedSpoilers] = useState<Record<string, boolean>>({});
  const [showOwnerControls, setShowOwnerControls] = useState(false);

  const playableClips = entries.map((e) => e.clip);

  const handleVote = async (entry: HighlightLeaderboardEntry) => {
    setBusyId(entry.clip.id);
    try {
      if (entry.hasViewerVoted) {
        await removeHighlightVote(video.id);
        addToast(tx(language, "Highlight vote removed.", "Vote highlight dibatalkan."), 'info');
      } else {
        await castHighlightVote(video.id, entry.clip.id);
        addToast(
          txf(language, "votedFor", "Vote diberikan ke \"{title}\"", { title: entry.clip.title }),
          'success'
        );
      }
      await onRefresh();
    } catch (err: any) {
      addToast(
        err?.message ||
          (tx(language, "Failed to submit highlight vote.", "Gagal memproses vote highlight.")),
        'warning'
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleMoveCurated = async (clipId: string, dir: -1 | 1) => {
    const currentOrder =
      config.mode === 'curated' && config.curatedClipIds.length > 0
        ? [...config.curatedClipIds]
        : entries.map((e) => e.clip.id);

    // Ensure all visible ids exist in array
    entries.forEach((e) => {
      if (!currentOrder.includes(e.clip.id)) currentOrder.push(e.clip.id);
    });

    const idx = currentOrder.indexOf(clipId);
    const nextIdx = idx + dir;
    if (idx < 0 || nextIdx < 0 || nextIdx >= currentOrder.length) return;
    [currentOrder[idx], currentOrder[nextIdx]] = [currentOrder[nextIdx], currentOrder[idx]];

    await saveHighlightConfig(video, {
      mode: 'curated',
      curatedClipIds: currentOrder,
    });
    await onRefresh();
  };

  if (video.allowClipping === false || !config.enabled) {
    return (
      <div className="px-3 sm:px-4 py-8 text-center space-y-3">
        <div className="p-5 rounded-2xl bg-[#091224] border border-[#1a2946] space-y-2">
          <Lock className="w-6 h-6 text-slate-400 mx-auto" />
          <p className="text-xs font-bold text-slate-200">
            {tx(language, "Community Highlights are turned off by the creator for this video.", "Sorotan Komunitas (Highlights) dinonaktifkan oleh kreator untuk video ini.")}
          </p>
          {isOwnerOrAdmin && video.allowClipping !== false && (
            <button
              type="button"
              onClick={async () => {
                await saveHighlightConfig(video, { enabled: true });
                await onRefresh();
              }}
              className="mt-2 min-h-[38px] px-4 rounded-xl bg-[#2596be] text-xs font-bold text-white cursor-pointer"
            >
              {tx(language, "Re-enable Highlights", "Aktifkan Kembali Highlights")}
            </button>
          )}
        </div>
      </div>
    );
  }

  const isEn = language === 'en';

  return (
    <div data-testid="highlights_tab_panel" className="px-3 sm:px-4 pt-3 pb-24 space-y-3.5">
      {/* Reel Header & Playback Strip */}
      <div className="p-3.5 rounded-2xl bg-[#0a1326] border border-[#1d3054] space-y-2.5">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-sm font-black text-white flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-[#38bdf8]" />
                <span>{tx(language, "Community Highlights", "Sorotan Komunitas")}</span>
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-[#2596be]/20 border border-[#38bdf8]/40 text-[10px] font-black text-[#38bdf8]">
                {config.mode === 'curated'
                  ? tx(language, "Creator Curated", "Dikurasi Kreator")
                  : tx(language, "Auto Community", "Otomatis Komunitas")}
              </span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                  votingOpen
                    ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
                    : 'bg-slate-800 border-slate-600 text-slate-300'
                }`}
              >
                {votingOpen
                  ? tx(language, "Voting Open", "Voting Terbuka")
                  : tx(language, "Voting Closed", "Voting Ditutup")}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">
              {tx(language, "Vote for top moment clips from this episode to feature in the Highlights Reel.", "Pilih klip momen terbaik dari episode ini untuk disusun ke dalam Highlights Reel.")}
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            {isOwnerOrAdmin && (
              <button
                type="button"
                data-sfx="regular"
                data-testid="highlights_owner_settings_btn"
                onClick={() => setShowOwnerControls((v) => !v)}
                className="min-h-[38px] px-2.5 rounded-xl bg-[#111e38] border border-[#243961] text-[11px] font-bold text-slate-200 inline-flex items-center gap-1 cursor-pointer"
              >
                <Settings2 className="w-3.5 h-3.5 text-[#38bdf8]" />
                <span>{tx(language, "Manage", "Kelola")}</span>
              </button>
            )}

            {playableClips.length > 0 && (
              isReelPlaying ? (
                <button
                  type="button"
                  data-sfx="cancel"
                  data-testid="highlights_stop_reel_btn"
                  onClick={onStopReel}
                  className="min-h-[38px] px-3 rounded-xl bg-rose-950/70 border border-rose-500/50 text-xs font-extrabold text-rose-200 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Square className="w-3.5 h-3.5" />
                  <span>{tx(language, "Back to Full Episode", "Kembali ke Full Episode")}</span>
                </button>
              ) : (
                <button
                  type="button"
                  data-sfx="confirm"
                  data-testid="highlights_play_reel_btn"
                  onClick={() => onPlayReel(playableClips, 0)}
                  className="min-h-[38px] px-3.5 rounded-xl bg-[#2596be] hover:bg-[#38bdf8] text-xs font-extrabold text-white inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>{txf(language, "playReel", "Putar Reel ({playableClipsCount})", { playableClipsCount: playableClips.length })}</span>
                </button>
              )
            )}
          </div>
        </div>

        {/* Owner Curation Drawer */}
        {isOwnerOrAdmin && showOwnerControls && (
          <div
            data-testid="highlights_owner_drawer"
            className="pt-2.5 border-t border-[#182949] flex flex-wrap items-center gap-2 text-[11px]"
          >
            <button
              type="button"
              onClick={async () => {
                await setHighlightVotingWindow(video, votingOpen ? 'closed' : 'open');
                await onRefresh();
              }}
              className="min-h-[34px] px-2.5 rounded-lg bg-[#12203b] border border-[#263e6b] text-slate-200 font-bold cursor-pointer"
            >
              {votingOpen
                ? tx(language, "Close Voting", "Tutup Voting")
                : tx(language, "Open Voting", "Buka Voting")}
            </button>
            <button
              type="button"
              onClick={async () => {
                await saveHighlightConfig(video, { enabled: false });
                await onRefresh();
              }}
              className="min-h-[34px] px-2.5 rounded-lg bg-rose-950/60 border border-rose-500/40 text-rose-200 font-bold cursor-pointer"
            >
              {tx(language, "Disable Highlights Tab", "Nonaktifkan Tab Highlights")}
            </button>
            {config.mode === 'curated' && (
              <button
                type="button"
                onClick={async () => {
                  await restoreAutomaticHighlights(video);
                  await onRefresh();
                }}
                className="min-h-[34px] px-2.5 rounded-lg bg-emerald-950/50 border border-emerald-500/40 text-emerald-200 font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{tx(language, "Restore Automatic Selection", "Pulihkan Seleksi Otomatis")}</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Empty State */}
      {entries.length === 0 ? (
        <div className="p-6 rounded-2xl bg-[#091224] border border-[#1a2946] text-center space-y-2.5">
          <Scissors className="w-6 h-6 text-[#38bdf8] mx-auto" />
          <p className="text-xs font-bold text-white">
            {tx(language, "No moment clips for this episode yet", "Belum ada klip momen untuk episode ini")}
          </p>
          <p className="text-[11px] text-slate-400">
            {tx(language, "Create your favorite moment clip first so the community can vote and build a Highlights Reel.", "Buat klip momen favoritmu dulu agar komunitas dapat memvoting dan menyusunnya ke Highlights Reel.")}
          </p>
          <button
            type="button"
            data-sfx="confirm"
            onClick={onCreateClipRequest}
            className="min-h-[40px] px-4 rounded-xl bg-[#2596be] text-xs font-bold text-white cursor-pointer"
          >
            {tx(language, "Create First Clip", "Buat Klip Pertama")}
          </button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {entries.map((entry, index) => {
            const c = entry.clip;
            const isPlayingThis = isReelPlaying && activeReelClipId === c.id;
            const conceal = entry.spoilerMasked && !revealedSpoilers[c.id];
            return (
              <div
                key={c.id}
                data-testid={`highlight_entry_${c.id}`}
                className={`p-3 rounded-2xl border transition-colors space-y-2 ${
                  isPlayingThis
                    ? 'bg-[#0e203d] border-[#38bdf8]'
                    : 'bg-[#091224] border-[#1a2946]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-xl bg-[#101e38] border border-[#243b66] flex items-center justify-center shrink-0">
                      <span className="text-xs font-black text-[#38bdf8] tabular-nums">
                        #{entry.rank}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {entry.isPinned && (
                          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-amber-500/20 border border-amber-400/40 text-[9px] font-black text-amber-300">
                            <Pin className="w-2.5 h-2.5" />
                            <span>{tx(language, "Pinned", "Disematkan")}</span>
                          </span>
                        )}
                        {entry.isTied && (
                          <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[9px] font-bold text-slate-300">
                            {tx(language, "Tied", "Seri")}
                          </span>
                        )}
                        <span className="text-[10px] font-mono text-[#38bdf8]">
                          {formatDurationSec(c.startSec)} – {formatDurationSec(c.endSec)}
                        </span>
                      </div>

                      {conceal ? (
                        <button
                          type="button"
                          onClick={() => setRevealedSpoilers((prev) => ({ ...prev, [c.id]: true }))}
                          className="mt-1 inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-500/15 border border-amber-400/40 text-[11px] font-bold text-amber-200 cursor-pointer"
                        >
                          <ShieldAlert className="w-3.5 h-3.5" />
                          <span>
                            {tx(language, "Spoiler Guard: ahead of your watch progress (Tap to reveal)", "Spoiler Guard: melewati progres tontonanmu (Ketuk untuk lihat)")}
                          </span>
                        </button>
                      ) : (
                        <p className="text-xs font-extrabold text-white mt-0.5 line-clamp-2">
                          {c.title}
                        </p>
                      )}
                      <p className="text-[10px] text-slate-400 mt-0.5">
                        {txf(language, "clipByLikes", "Klip oleh {creatorName} • {value2} suka klip", { creatorName: c.creatorName, value2: c.likesCount || 0 })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      data-sfx="confirm"
                      onClick={() => onPlayReel(playableClips, index)}
                      className="min-h-[36px] px-2.5 rounded-xl bg-[#122240] hover:bg-[#193059] border border-[#264173] text-[11px] font-bold text-white inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Play className="w-3 h-3 fill-white" />
                      <span>{tx(language, "Play", "Putar")}</span>
                    </button>

                    <button
                      type="button"
                      data-sfx="none"
                      disabled={busyId === c.id || (!votingOpen && !entry.hasViewerVoted)}
                      data-testid={`highlight_vote_btn_${c.id}`}
                      onClick={() => void handleVote(entry)}
                      className={`min-h-[36px] px-2.5 rounded-xl border text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50 ${
                        entry.hasViewerVoted
                          ? 'bg-[#2596be] border-[#38bdf8] text-white'
                          : 'bg-[#101c34] hover:bg-[#17284a] border-[#253b64] text-slate-200'
                      }`}
                    >
                      {entry.hasViewerVoted ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <ThumbsUp className="w-3.5 h-3.5" />
                      )}
                      <span className="tabular-nums">{entry.votesCount}</span>
                    </button>
                  </div>
                </div>

                {/* Owner Curation Row */}
                {isOwnerOrAdmin && showOwnerControls && (
                  <div className="pt-1.5 border-t border-[#15223d] flex items-center justify-between gap-2 text-[10px]">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={async () => {
                          await toggleHighlightPinClip(video, c.id);
                          await onRefresh();
                        }}
                        className="px-2 py-1 rounded-lg bg-[#101c34] border border-[#243961] text-slate-200 inline-flex items-center gap-1 cursor-pointer"
                      >
                        {entry.isPinned ? <PinOff className="w-3 h-3" /> : <Pin className="w-3 h-3" />}
                        <span>
                          {entry.isPinned ? (tx(language, "Unpin", "Lepas Sematan")) : tx(language, "Pin", "Sematkan")}
                        </span>
                      </button>
                      <button
                        type="button"
                        disabled={index === 0}
                        onClick={() => void handleMoveCurated(c.id, -1)}
                        aria-label={tx(language, "Move highlight up", "Naikkan urutan highlight")}
                        className="p-1.5 rounded-lg bg-[#101c34] border border-[#243961] text-slate-200 disabled:opacity-40 cursor-pointer"
                      >
                        <ArrowUp className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        disabled={index === entries.length - 1}
                        onClick={() => void handleMoveCurated(c.id, 1)}
                        aria-label={tx(language, "Move highlight down", "Turunkan urutan highlight")}
                        className="p-1.5 rounded-lg bg-[#101c34] border border-[#243961] text-slate-200 disabled:opacity-40 cursor-pointer"
                      >
                        <ArrowDown className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="text-slate-400 inline-flex items-center gap-1">
                      <Award className="w-3 h-3 text-[#38bdf8]" />
                      <span>{entry.sourceMode === 'curated' ? 'Manual' : tx(language, "Auto", "Otomatis")}</span>
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
