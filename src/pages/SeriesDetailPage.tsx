import React, { useEffect, useState, useCallback, useRef } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Star,
  Bookmark,
  Play,
  CheckCircle2,
  Circle,
  MessageSquare,
  Send,
  ListVideo,
  BellPlus,
  Users,
} from 'lucide-react';
import {
  getSeriesDetail,
  toggleFollowSeries,
  setWatchlistStatus,
  submitSeriesRating,
  getSeriesDiscussion,
  addSeriesDiscussionComment,
  markEpisodeWatchedManual,
  SeriesDetailBundle,
} from '../services/seriesService';
import { CommentDoc, WatchlistStatus } from '../types';
import { useAppStore } from '../store/useAppStore';
import { useToastStore } from '../store/useToastStore';
import { authService } from '../services';
import { formatRelativeTime } from '../services/videoService';
import { eventBus } from '../services/local/eventBus';
import { soundManager } from '../services/soundManager';
import { logger } from '../utils/logger';
import {
  EmojiCrownGold,
  EmojiStarBurst,
} from '../components/common/KuroCustomEmojis';
import { getLocaleIntlTag, tx, txf } from '../i18n';

const resolveSafeCover = (url?: string): string => {
  if (!url || url === './KuroCon.png') return './thumbnails/banner_1.jpg';
  return url;
};

const resolveSafeAvatar = (url?: string): string => {
  if (!url || url === './KuroCon.png') return './thumbnails/avatar_crest.jpg';
  return url;
};

export const SeriesDetailPage: React.FC = () => {
  const { seriesId } = useParams<{ seriesId: string }>();
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const addToast = useToastStore((s) => s.addToast);

  const [bundle, setBundle] = useState<SeriesDetailBundle | null>(null);
  const [selectedSeasonId, setSelectedSeasonId] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'episodes' | 'discussion'>('episodes');
  const [discussion, setDiscussion] = useState<CommentDoc[]>([]);
  const [commentText, setCommentText] = useState('');
  const [loading, setLoading] = useState(true);
  const [submittingComment, setSubmittingComment] = useState(false);
  const hasLoadedOnceRef = useRef(false);

  const loadDetail = useCallback(async () => {
    if (!seriesId) return;
    if (!hasLoadedOnceRef.current) {
      setLoading(true);
    }
    try {
      const [detail, comments] = await Promise.all([
        getSeriesDetail(seriesId),
        getSeriesDiscussion(seriesId),
      ]);
      setBundle(detail);
      setDiscussion(comments);
      hasLoadedOnceRef.current = true;
      if (detail && detail.seasons.length > 0) {
        setSelectedSeasonId((prev) =>
          detail.seasons.some((s) => s.id === prev) ? prev : detail.seasons[0].id
        );
      }
    } catch (err) {
      logger.error('SeriesDetailPage', 'Failed loading series detail', { err });
    } finally {
      setLoading(false);
    }
  }, [seriesId]);

  useEffect(() => {
    hasLoadedOnceRef.current = false;
    loadDetail();
    const unsub = eventBus.subscribe((ev) => {
      if (
        ev.collection === 'series' ||
        ev.collection === 'series_seasons' ||
        ev.collection === 'series_episodes' ||
        ev.collection === 'series_ratings' ||
        ev.collection === 'series_follows' ||
        ev.collection === 'series_watchlist' ||
        ev.collection === 'episode_progress' ||
        ev.collection === 'comments'
      ) {
        loadDetail();
      }
    });
    return unsub;
  }, [loadDetail]);

  const handleToggleFollow = async () => {
    if (!seriesId) return;
    try {
      const res = await toggleFollowSeries(seriesId);
      if (res.following) {
        soundManager.playToggleOn();
      } else {
        soundManager.playToggleOff();
      }
      addToast(
        res.following
          ? tx(language, "Following series!", "Mengikuti serial ini! Jadwal episode akan muncul di kalender Anda.")
          : tx(language, "Unfollowed series.", "Berhenti mengikuti serial."),
        'success'
      );
      await loadDetail();
    } catch (err: any) {
      addToast(
        err?.message ||
          (tx(language, "Please sign in to follow this series.", "Silakan masuk untuk mengikuti serial.")),
        'warning'
      );
    }
  };

  const handleWatchlistChange = async (val: string) => {
    if (!seriesId) return;
    try {
      await setWatchlistStatus(seriesId, val ? (val as WatchlistStatus) : null);
      if (val) {
        soundManager.playToggleOn();
      } else {
        soundManager.playToggleOff();
      }
      addToast(tx(language, "Watchlist updated", "Watchlist diperbarui"), 'success');
      await loadDetail();
    } catch (err: any) {
      addToast(
        err?.message ||
          (tx(language, "Failed to update watchlist.", "Gagal memperbarui watchlist.")),
        'warning'
      );
    }
  };

  const handleRate = async (score: number) => {
    if (!seriesId) return;
    try {
      await submitSeriesRating(seriesId, score);
      soundManager.playConfirm();
      addToast(txf(language, "rated10", "Rating {score}/10 disimpan!", { score }), 'success');
      await loadDetail();
    } catch (err: any) {
      addToast(
        err?.message ||
          (tx(language, "Please sign in to submit a rating.", "Silakan masuk untuk memberi rating.")),
        'warning'
      );
    }
  };

  const handleToggleEpisodeWatched = async (videoId: string, currentlyWatched: boolean) => {
    if (!seriesId) return;
    try {
      await markEpisodeWatchedManual(videoId, !currentlyWatched);
      if (!currentlyWatched) {
        soundManager.playToggleOn();
      } else {
        soundManager.playToggleOff();
      }
      await loadDetail();
    } catch (err: any) {
      addToast(
        err?.message ||
          (tx(language, "Please sign in to mark episodes.", "Silakan masuk untuk menandai episode.")),
        'warning'
      );
    }
  };

  const handlePostDiscussion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!seriesId || !commentText.trim()) return;
    setSubmittingComment(true);
    try {
      await addSeriesDiscussionComment(seriesId, commentText.trim());
      soundManager.playSend();
      setCommentText('');
      const refreshed = await getSeriesDiscussion(seriesId);
      setDiscussion(refreshed);
      addToast(tx(language, "Discussion posted!", "Komentar seri terkirim!"), 'success');
    } catch (err: any) {
      addToast(
        err?.message ||
          (tx(language, "Failed to post series discussion.", "Gagal mengirim diskusi seri.")),
        'error'
      );
    } finally {
      setSubmittingComment(false);
    }
  };

  if (loading && !bundle) {
    return (
      <div className="w-full min-w-0 bg-[#00040C] text-slate-100 pb-10">
        <div className="w-full min-w-0 max-w-6xl mx-auto px-3 sm:px-5 pt-3.5 flex flex-col gap-4 bg-[#00040C]">
          <div className="h-72 rounded-2xl bg-[#0a1222] border-2 border-[#1d2c46]" />
        </div>
      </div>
    );
  }

  if (!bundle) {
    return (
      <div className="w-full min-w-0 bg-[#00040C] text-slate-100 pb-10">
        <div className="w-full min-w-0 max-w-6xl mx-auto px-3 sm:px-5 pt-6 flex flex-col items-center gap-4 text-center bg-[#00040C]">
          <p className="text-lg font-bold">
            {tx(language, "Series not found.", "Serial tidak ditemukan.")}
          </p>
          <Link
            to="/series"
            className="inline-flex min-h-[44px] px-5 items-center rounded-xl bg-[#2596be] text-[#020814] text-xs font-black"
          >
            {tx(language, "Back to Series Hub", "Kembali ke Pusat Serial")}
          </Link>
        </div>
      </div>
    );
  }

  const { series, seasons, userFollow, userWatchlist, userRating, ratingHistogram } = bundle;
  const activeSeason = seasons.find((s) => s.id === selectedSeasonId) || seasons[0];
  const allEpisodes = seasons.flatMap((s) => s.episodes);
  const nextToWatch = allEpisodes.find((e) => !e.progress?.watched) || allEpisodes[0];
  const maxBucket = Math.max(1, ...Object.values(ratingHistogram));
  const currentUser = authService.getCurrentUser();

  return (
    <div className="w-full min-w-0 bg-[#00040C] text-slate-100 pb-10">
      <div className="w-full min-w-0 max-w-6xl mx-auto px-3 sm:px-5 pt-3.5 flex flex-col gap-4 bg-[#00040C]">
        {/* Main Anime Series Header Card (Zero absolute overlays over images) */}
        <section
          className="rounded-2xl bg-[#0a1222] border-2 border-[#1d3354] p-4 sm:p-5 flex flex-col md:flex-row gap-4 md:gap-5"
          style={{ contain: 'layout style' }}
        >
          <div className="w-full md:w-72 flex flex-col gap-2 shrink-0">
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-[#060b16] border border-[#2596be] text-[10px] font-black text-[#7dd3fc]">
                {series.status === 'ongoing' ? (tx(language, "ON-AIR", "TAYANG")) : series.status.toUpperCase()}
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-[#070d1a] border border-amber-500 text-amber-300 text-xs font-black inline-flex items-center gap-1">
                <EmojiStarBurst size={12} />
                <span>{series.ratingAvg > 0 ? series.ratingAvg.toFixed(1) : '—'} / 10</span>
              </span>
            </div>
            <img
              src={resolveSafeCover(series.coverUrl)}
              alt={series.title}
              loading="eager"
              decoding="sync"
              onError={(e) => {
                e.currentTarget.src = './thumbnails/banner_1.jpg';
              }}
              className="w-full aspect-video rounded-xl object-cover bg-[#060b16] border border-[#24395c] block"
            />
          </div>

          <div className="flex-1 min-w-0 flex flex-col gap-3 bg-[#0a1222]">
            <div className="min-w-0">
              <h1 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2 flex-wrap">
                <span>{series.title}</span>
                <EmojiCrownGold size={20} />
              </h1>
              <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs text-slate-300">
                <Link
                  to={`/${(series.channelHandle || `@${series.channelId}`).replace(/^@/, '@')}`}
                  className="flex items-center gap-1.5 font-semibold"
                >
                  <img
                    src={resolveSafeAvatar(series.channelAvatar)}
                    alt={series.channelName}
                    loading="eager"
                    decoding="sync"
                    className="w-5 h-5 rounded-full object-cover border border-[#2596be] shrink-0"
                  />
                  <span>{series.channelName}</span>
                </Link>
                <span className="text-slate-500">•</span>
                <span>{seasons.length} Season</span>
                <span className="text-slate-500">•</span>
                <span>{allEpisodes.length} Episode</span>
                <span className="text-slate-500">•</span>
                <span>
                  {series.ratingCount} {tx(language, "ratings", "penilaian")}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{series.synopsis}</p>

            <div className="flex flex-wrap gap-1.5">
              {series.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded-md bg-[#0f1c34] border border-[#223659] text-[11px] font-semibold text-slate-300"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Action Buttons (Balanced Full-Width Grid) */}
            <div className="flex flex-col gap-2 pt-1">
              <div className="grid grid-cols-2 gap-2 w-full">
                {nextToWatch?.videoId && (
                  <button
                    type="button"
                    data-sfx="navigation"
                    data-testid="series_play_next_button"
                    onClick={() => navigate(`/watch/${nextToWatch.videoId}`)}
                    className="min-h-[42px] px-3 rounded-xl bg-[#2596be] text-[#020814] text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-[#020814]" />
                    <span>
                      {txf(language, "watchEp", "Tonton Ep {episodeNumber}", { episodeNumber: nextToWatch.episodeNumber })}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  data-sfx="none"
                  data-testid="series_follow_button"
                  onClick={handleToggleFollow}
                  className={`min-h-[42px] px-3 rounded-xl border-2 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                    !nextToWatch?.videoId ? 'col-span-2' : ''
                  } ${
                    userFollow
                      ? 'bg-[#063829] border-emerald-500 text-emerald-300'
                      : 'bg-[#070d1a] border-[#263a5c] text-white'
                  }`}
                >
                  {userFollow ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <BellPlus className="w-4 h-4 text-[#38bdf8]" />
                  )}
                  <span>{userFollow ? (tx(language, "Following", "Mengikuti")) : tx(language, "Follow", "Ikuti")}</span>
                  <span className="inline-flex items-center gap-0.5 text-slate-400">
                    <Users className="w-3 h-3" />
                    {series.followersCount}
                  </span>
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 bg-[#070d1a] border-2 border-[#263a5c] rounded-xl px-3 min-h-[42px] w-full">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
                  <Bookmark className="w-4 h-4 text-[#38bdf8] shrink-0" />
                  <span>{tx(language, "Watchlist Status", "Status Watchlist")}</span>
                </div>
                <select
                  data-testid="series_watchlist_select"
                  aria-label={tx(language, 'Watchlist status', 'Status watchlist')}
                  value={userWatchlist || ''}
                  onChange={(e) => handleWatchlistChange(e.target.value)}
                  className="bg-[#070d1a] text-xs font-black text-white outline-none text-right"
                >
                  <option value="">{tx(language, "+ Add Watchlist", "+ Tambah Watchlist")}</option>
                  <option value="watching">{tx(language, "Watching", "Sedang Ditonton")}</option>
                  <option value="plan_to_watch">{tx(language, "Plan to Watch", "Rencana Tonton")}</option>
                  <option value="completed">{tx(language, "Completed", "Selesai")}</option>
                  <option value="dropped">{tx(language, "Dropped", "Dihentikan")}</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Rating Picker + Community Distribution */}
        <section
          className="rounded-2xl bg-[#0a1222] border-2 border-[#1d2c46] p-4 grid grid-cols-1 md:grid-cols-2 gap-5"
          style={{ contain: 'layout style' }}
        >
          <div className="flex flex-col gap-2.5 bg-[#0a1222]">
            <h2 className="text-sm font-black text-white flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-300" />
              <span>{tx(language, "Your Rating (1–10)", "Beri Rating Anda (1–10)")}</span>
            </h2>
            <div className="grid grid-cols-5 gap-1.5">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
                const active = userRating?.score === num;
                return (
                  <button
                    key={num}
                    type="button"
                    data-sfx="none"
                    data-testid={`series_rate_btn_${num}`}
                    onClick={() => handleRate(num)}
                    className={`min-h-[36px] rounded-lg border-2 text-xs font-black cursor-pointer ${
                      active
                        ? 'bg-amber-400 text-[#020814] border-amber-300'
                        : 'bg-[#070d1a] border-[#1f3252] text-slate-300'
                    }`}
                  >
                    {num}
                  </button>
                );
              })}
            </div>
            {userRating && (
              <p className="text-[11px] text-amber-300 font-semibold">
                {txf(language, "yourCurrentRating10", "Rating Anda saat ini: {score}/10", { score: userRating.score })}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2 bg-[#0a1222]">
            <div className="text-xs font-bold text-slate-300">
              {tx(language, "Community Score Distribution", "Distribusi Skor Komunitas")}
            </div>
            <div className="grid grid-cols-10 gap-1.5 items-end h-16 pt-2">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((score) => {
                const count = ratingHistogram[score] || 0;
                const heightPct = Math.max(10, Math.round((count / maxBucket) * 100));
                return (
                  <div key={score} className="flex flex-col items-center gap-1 h-full justify-end">
                    <div
                      title={`${score}/10: ${count}`}
                      className="w-full rounded-t bg-[#2596be]"
                      style={{ height: `${heightPct}%` }}
                    />
                    <span className="text-[10px] font-bold text-slate-400">{score}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Episodes vs Series Discussion Tabs */}
        <div className="w-full grid grid-cols-2 gap-2 border-b border-[#182844] pb-3 bg-[#00040C]">
          <button
            type="button"
            data-sfx="regular"
            data-testid="series_tab_episodes"
            onClick={() => setActiveTab('episodes')}
            className={`min-h-[42px] px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'episodes'
                ? 'bg-[#2596be] text-[#020814] font-black'
                : 'bg-[#0a1222] border-2 border-[#1d2c46] text-slate-300'
            }`}
          >
            <ListVideo className="w-4 h-4 shrink-0" />
            <span>
              {tx(language, "Episodes", "Daftar Episode")} ({allEpisodes.length})
            </span>
          </button>
          <button
            type="button"
            data-sfx="regular"
            data-testid="series_tab_discussion"
            onClick={() => setActiveTab('discussion')}
            className={`min-h-[42px] px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'discussion'
                ? 'bg-[#2596be] text-[#020814] font-black'
                : 'bg-[#0a1222] border-2 border-[#1d2c46] text-slate-300'
            }`}
          >
            <MessageSquare className="w-4 h-4 shrink-0" />
            <span>
              {tx(language, "Discussion", "Diskusi Serial")} ({discussion.length})
            </span>
          </button>
        </div>

        {activeTab === 'episodes' ? (
          <div className="flex flex-col gap-3.5 bg-[#00040C]">
            {seasons.length > 0 && (
              <div
                className={`w-full grid gap-2 bg-[#00040C] ${
                  seasons.length === 1 ? 'grid-cols-1' : 'grid-cols-2'
                }`}
              >
                {seasons.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    data-sfx="regular"
                    data-testid={`season_tab_${s.seasonNumber}`}
                    onClick={() => setSelectedSeasonId(s.id)}
                    className={`w-full min-h-[38px] px-3.5 rounded-xl border-2 text-xs font-bold flex items-center justify-center text-center cursor-pointer ${
                      activeSeason?.id === s.id
                        ? 'bg-[#132c47] border-[#38bdf8] text-[#7dd3fc]'
                        : 'bg-[#0a1222] border-[#1d2c46] text-slate-300'
                    }`}
                  >
                    <span className="truncate">
                      Season {s.seasonNumber}: {s.title} ({s.episodes.length})
                    </span>
                  </button>
                ))}
              </div>
            )}

            {!activeSeason || activeSeason.episodes.length === 0 ? (
              <div className="rounded-2xl bg-[#0a1222] border-2 border-[#1d2c46] p-8 text-center text-xs text-slate-400">
                {tx(language, "No episodes added to this season yet.", "Belum ada episode di season ini.")}
              </div>
            ) : (
              <div className="flex flex-col gap-3 bg-[#00040C]">
                {activeSeason.episodes.map((ep) => {
                  const pct = Math.round((ep.progress?.progress || 0) * 100);
                  const watched = Boolean(ep.progress?.watched);
                  return (
                    <article
                      key={ep.id}
                      data-testid={`episode_row_${ep.id}`}
                      className="rounded-2xl bg-[#0a1222] border-2 border-[#1d2c46] p-3.5 flex flex-col gap-3"
                      style={{ contain: 'layout style' }}
                    >
                      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                        <img
                          data-sfx="navigation"
                          onClick={() => ep.videoId && navigate(`/watch/${ep.videoId}`)}
                          src={resolveSafeCover(ep.coverUrl || ep.video?.thumbnailUrl || series.coverUrl)}
                          alt={ep.title}
                          loading="eager"
                          decoding="sync"
                          onError={(e) => {
                            e.currentTarget.src = './thumbnails/demo_vid_01.jpg';
                          }}
                          className="w-full sm:w-44 aspect-video rounded-xl object-cover bg-[#060b16] border border-[#24395c] shrink-0 cursor-pointer block"
                        />

                        <div className="flex-1 min-w-0 flex flex-col gap-1.5 bg-[#0a1222] w-full">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <span className="px-2 py-0.5 rounded bg-[#060b16] border border-[#2596be] text-[10px] font-black text-[#7dd3fc]">
                              EP {ep.episodeNumber}
                            </span>
                            {watched && (
                              <span className="px-2 py-0.5 rounded bg-[#063829] border border-emerald-500 text-emerald-300 text-[10px] font-black shrink-0">
                                {tx(language, "Watched", "Selesai")}
                              </span>
                            )}
                          </div>

                          <h3
                            data-sfx="navigation"
                            onClick={() => ep.videoId && navigate(`/watch/${ep.videoId}`)}
                            className="text-sm font-black text-white cursor-pointer"
                          >
                            {ep.title}
                          </h3>
                          <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                            {ep.synopsis}
                          </p>
                          <div className="h-1.5 rounded-full bg-[#152238] w-full">
                            <div
                              className={`h-full rounded-full ${
                                watched ? 'bg-emerald-400' : 'bg-[#38bdf8]'
                              }`}
                              style={{ width: `${watched ? 100 : pct}%` }}
                            />
                          </div>
                          <div className="flex items-center gap-3 text-[11px] text-slate-400">
                            <span>
                              {tx(language, "Release:", "Rilis:")}{' '}
                              {new Date(ep.releaseDate || ep.createdAt).toLocaleDateString(
                                getLocaleIntlTag(language)
                              )}
                            </span>
                            {pct > 0 && !watched && <span>• {tx(language, 'Progress', 'Progres')} {pct}%</span>}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 w-full pt-1 border-t border-[#162540]">
                        <button
                          type="button"
                          data-sfx="none"
                          onClick={() => handleToggleEpisodeWatched(ep.videoId, watched)}
                          className={`min-h-[40px] px-3 rounded-xl border-2 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                            watched
                              ? 'bg-[#063829] border-emerald-500 text-emerald-300'
                              : 'bg-[#070d1a] border-[#223557] text-slate-300'
                          }`}
                        >
                          {watched ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <Circle className="w-4 h-4 text-slate-400" />
                          )}
                          <span>{watched ? (tx(language, "Watched", "Ditonton")) : tx(language, "Mark Watched", "Tandai Selesai")}</span>
                        </button>
                        <button
                          type="button"
                          data-sfx="navigation"
                          onClick={() => ep.videoId && navigate(`/watch/${ep.videoId}`)}
                          className="min-h-[40px] px-3 rounded-xl bg-[#2596be] text-[#020814] text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5 fill-[#020814]" />
                          <span>{tx(language, "Play", "Putar Episode")}</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-2xl bg-[#0a1222] border-2 border-[#1d2c46] p-4 sm:p-5 flex flex-col gap-4">
            <p className="text-xs text-slate-400">
              {tx(language, "Series-level discussion is separate from individual episode comments and danmaku.", "Diskusi tingkat serial terpisah dari komentar dan danmaku masing-masing episode.")}
            </p>

            {currentUser ? (
              <form onSubmit={handlePostDiscussion} className="flex gap-2">
                <input
                  type="text"
                  data-testid="series_discussion_input"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder={
                    tx(language, "Share theories or series-level review...", "Tulis teori, ulasan keseluruhan serial, atau diskusi...")
                  }
                  className="flex-1 min-w-0 min-h-[42px] px-3.5 rounded-xl bg-[#070d1a] border-2 border-[#24324f] text-xs text-white placeholder:text-slate-500 focus:border-[#38bdf8] outline-none"
                />
                <button
                  type="submit"
                  data-sfx="none"
                  data-testid="series_discussion_submit"
                  disabled={submittingComment || !commentText.trim()}
                  className="min-h-[42px] px-4 rounded-xl bg-[#2596be] disabled:opacity-40 text-[#020814] text-xs font-black flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{tx(language, "Post", "Kirim")}</span>
                </button>
              </form>
            ) : (
              <p className="text-xs text-slate-400">
                {tx(language, "Sign in to discuss this series.", "Masuk untuk ikut berdiskusi tentang serial ini.")}
              </p>
            )}

            <div className="flex flex-col gap-2.5 pt-1">
              {discussion.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-4">
                  {tx(language, "No discussions yet.", "Belum ada diskusi serial. Mulai percakapan pertama!")}
                </p>
              ) : (
                discussion.map((c) => (
                  <div
                    key={c.id}
                    className="p-3.5 rounded-xl bg-[#070d1a] border border-[#1d2c46] flex items-start gap-3"
                  >
                    <img
                      src={resolveSafeAvatar(c.authorAvatar)}
                      alt={c.authorName}
                      loading="eager"
                      decoding="sync"
                      className="w-8 h-8 rounded-full object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-bold text-white">{c.authorName}</span>
                        <span className="text-[10px] text-slate-500">
                          {formatRelativeTime(c.createdAt)}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 mt-1">{c.text}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
