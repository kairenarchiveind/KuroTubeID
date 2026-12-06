import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  Users,
  ListVideo,
  Film,
  X,
  Check,
  Sparkles,
  Tv,
  Star,
} from 'lucide-react';
import {
  getAppConfig,
  searchContent,
  SearchFilters,
  SearchResults,
} from '../services/videoService';
import { VideoCard } from '../components/video/VideoCard';
import { VirtualWindowList } from '../components/common/WindowedList';
import { useAppStore } from '../store/useAppStore';
import { safeMediaUrl, useMediaUrl } from '../hooks/useMediaUrl';
import { soundManager } from '../services/soundManager';
import { useInitialListStaggerAllowed } from '../config/transitions';
import {
  AnimatedExpandablePanel,
  AnimatedListItem,
  AnimatedTabContent,
} from '../components/common/MotionPrimitives';
import { TakoMascot } from '../components/mascot/TakoMascot';
import { InsideVideoSearchResult, searchInsideVideos } from '../services/subtitleSearchIndex';
import { formatTimestampSec } from '../utils/markdownAndTimestamps';
import { MOOD_DEFINITIONS } from '../services/moodService';
import { MoodIcon } from '../components/video/MoodIcon';
import { Language, MoodId } from '../types';
import { tx, txf } from '../i18n';

const ChannelResultRow: React.FC<{ channel: any; language: Language; onClick: () => void }> = ({
  channel,
  language,
  onClick,
}) => {
  const resolvedAvatar = useMediaUrl(channel.avatarUrl);
  const avatar = safeMediaUrl(resolvedAvatar, channel.avatarUrl);
  const isId = language === 'id';
  return (
    <div
      data-sfx="navigation"
      onClick={onClick}
      className="kuro-press p-4 rounded-2xl bg-[#0c1220] hover:bg-[#141b2e] border border-[#242e44] flex items-center justify-between gap-4 cursor-pointer transition-colors duration-150"
    >
      <div className="flex items-center gap-3.5 min-w-0">
        {avatar ? (
          <img
            src={avatar}
            alt={channel.title}
            className="w-14 h-14 rounded-full object-cover border border-[#2596be]/40 bg-slate-900 shrink-0"
          />
        ) : (
          <div className="w-14 h-14 rounded-full border border-[#2596be]/40 bg-slate-900 shrink-0" />
        )}
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <h3 className="text-sm font-extrabold text-white truncate">{channel.title}</h3>
            {channel.verified && (
              <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#2596be]/25 border border-[#38bdf8]/40 text-[#38bdf8] shrink-0">
                <Check className="w-2.5 h-2.5 stroke-[3]" />
              </span>
            )}
            {channel.isDemo && (
              <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[9px] font-black">
                DEMO
              </span>
            )}
          </div>
          <p className="text-xs text-slate-400">
            {channel.handle} • {(channel.subscribersCount || 0).toLocaleString(isId ? 'id-ID' : 'en-US')}{' '}
            {tx(language, "followers", "pengikut")} • {channel.videosCount || 0} {tx(language, "videos", "video")}
          </p>
          <p className="text-xs text-slate-300 mt-1 line-clamp-1">{channel.description}</p>
        </div>
      </div>

      <span className="px-3.5 py-1.5 rounded-full bg-[#2596be]/20 border border-[#38bdf8]/40 text-[#38bdf8] text-xs font-bold shrink-0">
        {tx(language, "Visit Channel", "Kunjungi Kanal")}
      </span>
    </div>
  );
};

export const SearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const isId = language === 'id';
  const query = searchParams.get('q') || '';

  const [filters, setFilters] = useState<SearchFilters>({
    type: 'all',
    duration: 'all',
    uploadDate: 'all',
    quality: 'all',
    hasSubtitles: false,
    hasDubbing: false,
    hasAudioDescription: false,
    studyFriendlyOnly: false,
    moods: [],
    sort: 'relevance',
  });
  const [showFilters, setShowFilters] = useState(false);
  const [results, setResults] = useState<SearchResults>({
    videos: [],
    channels: [],
    playlists: [],
    circles: [],
  });
  const [searchMode, setSearchMode] = useState<'content' | 'inside_video'>('content');
  const [insideHits, setInsideHits] = useState<InsideVideoSearchResult[]>([]);
  const [showDemoBadge, setShowDemoBadge] = useState(true);
  const [loading, setLoading] = useState(false);

  const runSearch = useCallback(async () => {
    setLoading(true);
    try {
      const cfg = await getAppConfig();
      setShowDemoBadge(cfg.showDemoBadge !== false);
      if (searchMode === 'inside_video') {
        const hits = await searchInsideVideos(query, language, 50);
        setInsideHits(hits);
      } else {
        const res = await searchContent(query, filters, language);
        setResults(res);
      }
    } finally {
      setLoading(false);
    }
  }, [query, filters, language, searchMode]);

  useEffect(() => {
    runSearch();
  }, [runSearch]);

  const activeFilterCount =
    (filters.type !== 'all' ? 1 : 0) +
    (filters.duration !== 'all' ? 1 : 0) +
    (filters.uploadDate !== 'all' ? 1 : 0) +
    (filters.quality !== 'all' ? 1 : 0) +
    (filters.hasSubtitles ? 1 : 0) +
    (filters.hasDubbing ? 1 : 0) +
    (filters.hasAudioDescription ? 1 : 0) +
    (filters.studyFriendlyOnly ? 1 : 0) +
    (filters.moods && filters.moods.length > 0 ? 1 : 0);

  const totalCount =
    searchMode === 'inside_video'
      ? insideHits.length
      : results.videos.length +
        results.channels.length +
        results.playlists.length +
        (results.circles?.length || 0) +
        (results.series?.length || 0);
  const allowResultStagger = useInitialListStaggerAllowed(!loading && totalCount > 0);

  return (
    <div className="w-full min-w-0 max-w-lg mx-auto px-3 py-4 pb-24 font-['KuroFont'] space-y-4 overflow-x-hidden">
      {/* Search Header + Filter Toggle */}
      <div className="flex flex-col gap-3 pb-3 border-b border-[#242e44]">
        <div className="flex items-center gap-2.5 min-w-0">
          <Search className="w-5 h-5 text-[#38bdf8] shrink-0" />
          <div className="min-w-0 flex-1">
            <h1 className="text-base font-extrabold text-white truncate">
              {query
                ? txf(language, "searchResults", "Hasil pencarian: \"{query}\"", { query })
                : tx(language, "Explore & Search Content", "Eksplorasi & Pencarian Konten")}
            </h1>
            <p className="text-xs text-slate-400 break-words">
              {txf(language, "resultsFoundAcrossTitleDescriptionTags", "{totalCount} hasil ditemukan (mencakup judul, deskripsi, tag, dan nama kanal)", { totalCount })}
            </p>
          </div>
        </div>

        {/* Result Mode Tabs (Stage 10E: Inside Video Subtitle Search integrated into existing Search) */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            data-sfx="regular"
            onClick={() => setSearchMode('content')}
            data-testid="search_mode_content"
            className={`min-h-[44px] px-3 rounded-xl text-xs font-extrabold border cursor-pointer transition-colors kuro-press ${
              searchMode === 'content'
                ? 'bg-[#38bdf8] text-[#050811] border-[#38bdf8]'
                : 'bg-[#141824] border-[#242e44] text-slate-300'
            }`}
          >
            {tx(language, "Content & Channels", "Konten & Kanal")}
          </button>
          <button
            type="button"
            data-sfx="regular"
            onClick={() => setSearchMode('inside_video')}
            data-testid="search_mode_inside_video"
            className={`min-h-[44px] px-3 rounded-xl text-xs font-extrabold border cursor-pointer transition-colors kuro-press ${
              searchMode === 'inside_video'
                ? 'bg-[#38bdf8] text-[#050811] border-[#38bdf8]'
                : 'bg-[#141824] border-[#242e44] text-slate-300'
            }`}
          >
            {tx(language, "Inside Video (Subtitles)", "Dalam Video (Subtitle)")}
          </button>
        </div>

        {searchMode === 'content' && (
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              data-sfx={showFilters ? 'toggleOff' : 'toggleOn'}
              onClick={() => setShowFilters((p) => !p)}
              className={`kuro-press inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                showFilters || activeFilterCount > 0
                  ? 'bg-[#2596be]/20 border-[#38bdf8]/50 text-[#38bdf8]'
                  : 'bg-[#141824] border-[#242e44] text-slate-200 hover:bg-[#1a2234]'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>{tx(language, "Filters", "Filter")}</span>
              {activeFilterCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-[#38bdf8] text-[#00040C] text-[10px] font-black leading-none">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <select
              value={filters.sort}
              onChange={(e) => setFilters((f) => ({ ...f, sort: e.target.value as any }))}
              aria-label={tx(language, "Sort results", "Urutkan hasil")}
              className="flex-1 min-w-0 rounded-xl bg-[#141824] border border-[#242e44] px-3 py-2 text-xs font-bold text-slate-200 outline-none"
            >
              <option value="relevance">{tx(language, "Most Relevant", "Paling Relevan")}</option>
              <option value="newest">{tx(language, "Newest", "Terbaru")}</option>
              <option value="popular">{tx(language, "Most Popular", "Terpopuler")}</option>
              <option value="rating">{tx(language, "Highest Rated", "Rating Tertinggi")}</option>
            </select>
          </div>
        )}
      </div>

      {/* Expandable Filter Panel */}
      <AnimatedExpandablePanel
        isOpen={showFilters}
        className="p-3.5 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-4"
      >
          <div className="grid grid-cols-2 gap-2.5">
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-400 uppercase">{tx(language, "Type", "Tipe")}</label>
              <select
                value={filters.type}
                onChange={(e) => setFilters((f) => ({ ...f, type: e.target.value as any }))}
                className="w-full rounded-xl bg-[#141824] border border-[#242e44] px-2.5 py-2 text-xs text-white outline-none"
              >
                <option value="all">{tx(language, "All Types", "Semua Tipe")}</option>
                <option value="video">{tx(language, "Videos", "Video")}</option>
                <option value="series">{tx(language, "Series & Seasons", "Serial & Season")}</option>
                <option value="channel">{tx(language, "Channels", "Kanal")}</option>
                <option value="playlist">{tx(language, "Playlists", "Playlist")}</option>
                <option value="circle">{tx(language, "Community Circles", "Circle Komunitas")}</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-400 uppercase">{tx(language, "Duration", "Durasi")}</label>
              <select
                value={filters.duration}
                onChange={(e) => setFilters((f) => ({ ...f, duration: e.target.value as any }))}
                className="w-full rounded-xl bg-[#141824] border border-[#242e44] px-2.5 py-2 text-xs text-white outline-none"
              >
                <option value="all">{tx(language, "All Durations", "Semua Durasi")}</option>
                <option value="short">{tx(language, "Short (< 1 min)", "Pendek (< 1 menit)")}</option>
                <option value="medium">{tx(language, "Medium (1 - 10 min)", "Sedang (1 - 10 menit)")}</option>
                <option value="long">{tx(language, "Long (> 10 min)", "Panjang (> 10 menit)")}</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-400 uppercase">
                {tx(language, "Upload Date", "Tanggal Unggah")}
              </label>
              <select
                value={filters.uploadDate}
                onChange={(e) => setFilters((f) => ({ ...f, uploadDate: e.target.value as any }))}
                className="w-full rounded-xl bg-[#141824] border border-[#242e44] px-2.5 py-2 text-xs text-white outline-none"
              >
                <option value="all">{tx(language, "Anytime", "Kapan Saja")}</option>
                <option value="today">{tx(language, "Today", "Hari Ini")}</option>
                <option value="week">{tx(language, "This Week", "Minggu Ini")}</option>
                <option value="month">{tx(language, "This Month", "Bulan Ini")}</option>
                <option value="year">{tx(language, "This Year", "Tahun Ini")}</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-400 uppercase">{tx(language, "Quality", "Kualitas")}</label>
              <select
                value={filters.quality}
                onChange={(e) => setFilters((f) => ({ ...f, quality: e.target.value as any }))}
                className="w-full rounded-xl bg-[#141824] border border-[#242e44] px-2.5 py-2 text-xs text-white outline-none"
              >
                <option value="all">{tx(language, "All Qualities", "Semua Kualitas")}</option>
                <option value="144p">144p+</option>
                <option value="240p">240p+</option>
                <option value="360p">360p+</option>
                <option value="480p">480p+</option>
                <option value="540p">540p+</option>
                <option value="720p">HD (720p+)</option>
                <option value="768p">768p+</option>
                <option value="1080p">Full HD (1080p+)</option>
                <option value="1440p">QHD (1440p+)</option>
                <option value="2160p">4K Ultra HD (2160p+)</option>
                <option value="4230p">8K Cinema (4230p)</option>
                <option value="hdr">HDR</option>
              </select>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-[#242e44]">
            <label className="text-[11px] font-bold text-slate-400 uppercase block">
              {tx(language, "Video Mood", "Mood & Nuansa Video")}
            </label>
            <div className="flex flex-wrap gap-1.5" data-testid="search_mood_filters">
              {MOOD_DEFINITIONS.map((m) => {
                const selected = Boolean(filters.moods?.includes(m.id));
                return (
                  <button
                    key={m.id}
                    type="button"
                    data-sfx={selected ? 'toggleOff' : 'toggleOn'}
                    data-testid={`search_mood_chip_${m.id}`}
                    onClick={() =>
                      setFilters((f) => {
                        const prev = f.moods || [];
                        const next: MoodId[] = prev.includes(m.id)
                          ? prev.filter((id) => id !== m.id)
                          : [...prev, m.id];
                        return { ...f, moods: next };
                      })
                    }
                    className={`kuro-press inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-bold border cursor-pointer transition-colors ${
                      selected
                        ? `${m.badgeBgClass} ${m.badgeBorderClass} ${m.badgeTextClass}`
                        : 'bg-[#141824] border-[#242e44] text-slate-300 hover:bg-[#1a2234]'
                    }`}
                  >
                    <MoodIcon mood={m.id} className="w-3.5 h-3.5" />
                    <span>{language === 'id' ? m.labelId : m.labelEn}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#242e44]">
            <div className="flex flex-wrap items-center gap-4">
              <label data-sfx="none" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(filters.hasSubtitles)}
                  onChange={(e) => {
                    if (e.target.checked) soundManager.playToggleOn();
                    else soundManager.playToggleOff();
                    setFilters((f) => ({ ...f, hasSubtitles: e.target.checked }));
                  }}
                  className="accent-[#38bdf8]"
                />
                <span>{tx(language, "Has Subtitles (VTT)", "Ada Subtitle (VTT)")}</span>
              </label>

              <label data-sfx="none" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(filters.hasDubbing)}
                  onChange={(e) => {
                    if (e.target.checked) soundManager.playToggleOn();
                    else soundManager.playToggleOff();
                    setFilters((f) => ({ ...f, hasDubbing: e.target.checked }));
                  }}
                  className="accent-[#38bdf8]"
                />
                <span>{tx(language, "Multi-Audio / Dubbed", "Multi-Audio / Dubbing")}</span>
              </label>

              <label data-sfx="none" className="inline-flex items-center gap-2 text-xs font-semibold text-sky-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(filters.hasAudioDescription)}
                  data-testid="search_audio_description_checkbox"
                  onChange={(e) => {
                    if (e.target.checked) soundManager.playToggleOn();
                    else soundManager.playToggleOff();
                    setFilters((f) => ({ ...f, hasAudioDescription: e.target.checked }));
                  }}
                  className="accent-sky-400"
                />
                <span>{tx(language, "Audio Description (AD)", "Deskripsi Audio (AD)")}</span>
              </label>

              <label data-sfx="none" className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(filters.studyFriendlyOnly)}
                  data-testid="search_study_friendly_checkbox"
                  onChange={(e) => {
                    if (e.target.checked) soundManager.playToggleOn();
                    else soundManager.playToggleOff();
                    setFilters((f) => ({ ...f, studyFriendlyOnly: e.target.checked }));
                  }}
                  className="accent-emerald-400"
                />
                <span>{tx(language, "Study-Friendly", "Ramah Belajar (Study)")}</span>
              </label>
            </div>

            {activeFilterCount > 0 && (
              <button
                type="button"
                data-sfx="cancel"
                onClick={() =>
                  setFilters({
                    type: 'all',
                    duration: 'all',
                    uploadDate: 'all',
                    quality: 'all',
                    hasSubtitles: false,
                    hasDubbing: false,
                    hasAudioDescription: false,
                    studyFriendlyOnly: false,
                    moods: [],
                    sort: filters.sort,
                  })
                }
                className="inline-flex items-center gap-1 text-xs font-bold text-rose-400 hover:underline cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>{tx(language, "Reset Filters", "Reset Filter")}</span>
              </button>
            )}
          </div>
      </AnimatedExpandablePanel>

      {loading ? (
        <div className="grid grid-cols-1 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <VideoCard key={i} isLoading />
          ))}
        </div>
      ) : (
        <AnimatedTabContent
          tabKey={`${totalCount === 0 ? 'empty' : 'results'}_${searchMode}_${query}_${filters.type}_${filters.sort}_${filters.duration}_${filters.quality}_${filters.studyFriendlyOnly ? 'study' : ''}_${(filters.moods || []).join(',')}`}
          direction={searchMode === 'inside_video' ? 1 : -1}
          className="space-y-6"
        >
        {totalCount === 0 ? (
        <div className="max-w-md mx-auto my-12 p-6 rounded-3xl bg-[#0c1220] border border-[#242e44] text-center space-y-3">
          <div className="flex justify-center">
            <TakoMascot expression="thinking" size={96} interactive />
          </div>
          <h2 className="text-base font-extrabold text-white">
            {tx(language, "No Matching Results", "Tidak Ada Hasil Cocok")}
          </h2>
          <p className="text-xs text-slate-400">
            {tx(language, "Try different keywords or adjust duration, quality, and upload date filters.", "Coba kata kunci lain atau ubah filter durasi, kualitas, dan tanggal unggah.")}
          </p>
          {query && (
            <button
              type="button"
              data-sfx="cancel"
              onClick={() => setSearchParams({})}
              className="kuro-press px-4 py-2 rounded-xl bg-[#2596be] text-white text-xs font-bold cursor-pointer transition-colors duration-150"
            >
              {tx(language, "Show All Content", "Tampilkan Semua Konten")}
            </button>
          )}
        </div>
        ) : searchMode === 'inside_video' ? (
        <div className="space-y-3" data-testid="inside_video_results">
          {!query.trim() ? (
            <div className="p-6 rounded-2xl bg-[#0c1220] border border-[#242e44] text-center text-xs text-slate-300">
              {tx(language, "Type words or dialogue spoken inside videos in the search bar above to jump straight to that moment.", "Ketik kata atau dialog yang diucapkan di dalam video pada kotak pencarian di atas untuk melompat tepat ke momennya.")}
            </div>
          ) : (
            <VirtualWindowList
              items={insideHits}
              estimateItemHeight={105}
              gapPx={12}
              overscan={4}
              maxMountedItems={32}
              virtualizeThreshold={20}
              testId="search_inside_virtual_list"
              className="space-y-3"
              getItemKey={(hit) => `${hit.videoId}_${hit.trackId}_${hit.startSec}`}
              renderItem={(hit, index) => (
                <AnimatedListItem index={index} allowStagger={allowResultStagger}>
                  <button
                    type="button"
                    data-sfx="navigation"
                    onClick={() => navigate(`/watch/${hit.videoId}?t=${Math.floor(hit.startSec)}`)}
                    data-testid={`inside_hit_${hit.videoId}_${Math.floor(hit.startSec)}`}
                    className="w-full text-left p-3.5 rounded-2xl bg-[#0c1220] hover:bg-[#141b2e] border border-[#242e44] hover:border-[#38bdf8]/50 space-y-1.5 transition-colors kuro-press cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-white truncate flex-1">
                        {hit.video.title}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-[#2596be]/20 border border-[#38bdf8]/40 text-[#38bdf8] font-mono text-[11px] font-bold shrink-0">
                        {formatTimestampSec(hit.startSec)}
                      </span>
                    </div>
                    <p className="text-xs text-slate-200 leading-snug bg-[#141824] px-2.5 py-2 rounded-xl border border-[#1f293d]">
                      &ldquo;{hit.snippet}&rdquo;
                    </p>
                    <div className="flex items-center justify-between text-[10px] text-slate-400">
                      <span>{hit.video.channelName}</span>
                      <span className="uppercase font-bold">Subtitle: {hit.language}</span>
                    </div>
                  </button>
                </AnimatedListItem>
              )}
            />
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Series Section (Stage 11) */}
          {(results.series?.length || 0) > 0 && (
            <div className="space-y-2.5">
              <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
                <Tv className="w-4 h-4 text-[#38bdf8]" />
                <span>{tx(language, "Series", "Serial")} ({results.series!.length})</span>
              </h2>
              <div className="grid grid-cols-1 gap-2.5">
                {results.series!.map((ser) => (
                  <div
                    key={ser.id}
                    data-sfx="navigation"
                    data-testid={`search_series_card_${ser.id}`}
                    onClick={() => navigate(`/series/${ser.id}`)}
                    className="kuro-press p-3.5 rounded-2xl bg-[#0c1220] hover:bg-[#141b2e] border border-[#242e44] hover:border-[#38bdf8]/50 flex items-center gap-3 cursor-pointer transition-colors"
                  >
                    <img
                      src={ser.coverUrl}
                      alt={ser.title}
                      className="w-20 aspect-video rounded-xl object-cover shrink-0 border border-white/10"
                    />
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-extrabold text-white truncate">{ser.title}</h3>
                        <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-amber-300 shrink-0">
                          <Star className="w-3 h-3 fill-amber-300" />
                          {ser.ratingAvg > 0 ? ser.ratingAvg.toFixed(1) : '—'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 line-clamp-1">{ser.synopsis}</p>
                      <div className="text-[10px] text-[#38bdf8] font-bold">
                        {ser.seasonsCount} {tx(language, ser.seasonsCount === 1 ? 'Season' : 'Seasons', 'Season')} • {ser.episodesCount} {tx(language, ser.episodesCount === 1 ? 'Episode' : 'Episodes', 'Episode')}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Channels Section */}
          {results.channels.length > 0 && (
            <div className="space-y-2.5">
              <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
                <Users className="w-4 h-4 text-[#38bdf8]" />
                <span>{tx(language, "Channels", "Kanal")} ({results.channels.length})</span>
              </h2>
              <div className="space-y-2.5">
                {results.channels.map((ch) => (
                  <ChannelResultRow
                    key={ch.id}
                    channel={ch}
                    language={language}
                    onClick={() => navigate(`/channel/${ch.handle.replace(/^@/, '')}`)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Playlists Section */}
          {results.playlists.length > 0 && (
            <div className="space-y-2.5">
              <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
                <ListVideo className="w-4 h-4 text-pink-400" />
                <span>{tx(language, "Playlists", "Playlist")} ({results.playlists.length})</span>
              </h2>
              <div className="grid grid-cols-1 gap-3">
                {results.playlists.map((pl) => (
                  <div
                    key={pl.id}
                    data-sfx="navigation"
                    onClick={() => {
                      const firstId = pl.videoIds?.[0];
                      if (firstId) navigate(`/watch/${firstId}`);
                    }}
                    className="kuro-press p-4 rounded-2xl bg-[#0c1220] hover:bg-[#141b2e] border border-[#242e44] cursor-pointer space-y-1.5 transition-colors duration-150"
                  >
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-pink-500/20 text-pink-300 text-[10px] font-bold">
                        {pl.itemCount || pl.videoIds?.length || 0} {tx(language, "VIDEOS", "VIDEO")}
                      </span>
                      {pl.isDemo && showDemoBadge && (
                        <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[9px] font-black">
                          DEMO
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm font-bold text-white line-clamp-1">{pl.title}</h3>
                    <p className="text-xs text-slate-400 line-clamp-2">{pl.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Circles Section */}
          {(results.circles?.length || 0) > 0 && (
            <div className="space-y-2.5">
              <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#f472b6]" />
                <span>{tx(language, "Community Circles", "Circle Komunitas")} ({results.circles.length})</span>
              </h2>
              <div className="grid grid-cols-1 gap-2.5">
                {results.circles.map((circle) => (
                  <div
                    key={circle.id}
                    data-sfx="navigation"
                    onClick={() => navigate(`/circles/${circle.id}`)}
                    data-testid={`search_circle_card_${circle.id}`}
                    className="kuro-press p-3.5 rounded-2xl bg-[#0c1220] hover:bg-[#141b2e] border border-[#242e44] hover:border-[#f472b6]/50 flex items-center justify-between gap-3 cursor-pointer transition-colors duration-150"
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="px-2 py-0.5 rounded-full bg-[#f472b6]/15 border border-[#f472b6]/35 text-[#f472b6] text-[9px] font-black uppercase">
                          {circle.type}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-[#131d33] border border-[#243250] text-slate-300 text-[9px] font-bold uppercase">
                          {circle.visibility === 'private' ? (tx(language, "Private", "Privat")) : (tx(language, "Public", "Publik"))}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          • {circle.membersCount || 1} {tx(language, "members", "anggota")}
                        </span>
                      </div>
                      <h3 className="text-sm font-extrabold text-white truncate">{circle.name}</h3>
                      {circle.description && (
                        <p className="text-xs text-slate-400 line-clamp-1">{circle.description}</p>
                      )}
                    </div>
                    <span className="px-3 py-1.5 rounded-full bg-[#f472b6]/20 border border-[#f472b6]/40 text-[#f472b6] text-xs font-bold shrink-0">
                      {tx(language, "Open", "Buka")}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Videos Section */}
          {results.videos.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
                <Film className="w-4 h-4 text-[#38bdf8]" />
                <span>{tx(language, "Videos & Shorts", "Video & Shorts")} ({results.videos.length})</span>
              </h2>
              <VirtualWindowList
                items={results.videos}
                estimateItemHeight={310}
                gapPx={20}
                overscan={3}
                maxMountedItems={32}
                virtualizeThreshold={18}
                testId="search_videos_virtual_list"
                className="grid grid-cols-1 gap-y-5"
                getItemKey={(v) => v.id}
                renderItem={(v, index) => (
                  <AnimatedListItem index={index} allowStagger={allowResultStagger}>
                    <VideoCard
                      video={v}
                      showDemoBadge={showDemoBadge}
                      mobileRounded
                      onClick={() => navigate(`/watch/${v.id}`)}
                    />
                  </AnimatedListItem>
                )}
              />
            </div>
          )}
        </div>
        )}
        </AnimatedTabContent>
      )}
    </div>
  );
};
