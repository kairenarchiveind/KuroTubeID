import React, { useEffect, useState, useCallback, useMemo, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowBigUp,
  Hand,
  PlusCircle,
  CheckCircle2,
  Clock,
  XCircle,
  Upload,
  Search,
  X,
  ArrowRight,
} from 'lucide-react';
import {
  listContributionRequests,
  createContributionRequest,
  toggleRequestUpvote,
  claimContributionRequest,
  unclaimContributionRequest,
  getUserContributionSubmissions,
} from '../services/contributionService';
import { getPublicVideoDocs } from '../services/videoService';
import { WORLD_LANGUAGES, getWorldLanguageLabel } from '../data/worldLanguages';
import {
  ContributionRequestDoc,
  ContributionSubmissionDoc,
  ContributionType,
  VideoDoc,
} from '../types';
import { authService } from '../services';
import { useAppStore } from '../store/useAppStore';
import { useToastStore } from '../store/useToastStore';
import { ContributeTrackModal } from '../components/video/ContributeTrackModal';
import { CountryFlagIcon } from '../components/video/CountryFlagIcon';
import { eventBus } from '../services/local/eventBus';
import { soundManager } from '../services/soundManager';
import { logger } from '../utils/logger';
import {
  EmojiFireAura,
  EmojiHankoStamp,
  EmojiKuroWink,
  EmojiMicWave,
  EmojiScrollBounty,
  EmojiSparkleCluster,
  EmojiSpeechSub,
  EmojiTrophyCoin,
} from '../components/common/KuroCustomEmojis';
import { tx } from '../i18n';

const resolveSafeVideoThumb = (thumb?: string, idx = 0): string => {
  if (!thumb || thumb === './KuroCon.png') {
    const fallbacks = [
      './thumbnails/demo_vid_01.jpg',
      './thumbnails/demo_vid_03.jpg',
      './thumbnails/demo_vid_06.jpg',
      './thumbnails/demo_vid_07.jpg',
    ];
    return fallbacks[idx % fallbacks.length];
  }
  return thumb;
};

export const ContributionsPage: React.FC = () => {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const addToast = useToastStore((s) => s.addToast);
  const isId = language === 'id';

  const [activeTab, setActiveTab] = useState<'requests' | 'mine'>('requests');
  const [requests, setRequests] = useState<ContributionRequestDoc[]>([]);
  const [mySubmissions, setMySubmissions] = useState<ContributionSubmissionDoc[]>([]);
  const [publicVideos, setPublicVideos] = useState<VideoDoc[]>([]);
  const [typeFilter, setTypeFilter] = useState<'all' | ContributionType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const hasLoadedOnceRef = useRef(false);

  // New Quest Request Form
  const [showNewForm, setShowNewForm] = useState(false);
  const [reqVideoId, setReqVideoId] = useState('');
  const [reqType, setReqType] = useState<ContributionType>('subtitle');
  const [reqLang, setReqLang] = useState('id');
  const [reqNote, setReqNote] = useState('');

  // Fulfill Modal
  const [fulfillTarget, setFulfillTarget] = useState<ContributionRequestDoc | null>(null);

  const currentUser = authService.getCurrentUser();

  const loadAll = useCallback(async () => {
    if (!hasLoadedOnceRef.current) {
      setLoading(true);
    }
    try {
      const [reqs, vids, subs] = await Promise.all([
        listContributionRequests({ type: typeFilter }),
        getPublicVideoDocs({ type: 'video' }),
        currentUser ? getUserContributionSubmissions(currentUser.id) : Promise.resolve([]),
      ]);
      setRequests(reqs);
      setPublicVideos(vids);
      setMySubmissions(subs);
      if (!reqVideoId && vids.length > 0) setReqVideoId(vids[0].id);
      hasLoadedOnceRef.current = true;
    } catch (err) {
      logger.error('ContributionsPage', 'Failed loading contributions page', { err });
    } finally {
      setLoading(false);
    }
  }, [typeFilter, currentUser?.id, reqVideoId]);

  useEffect(() => {
    loadAll();
    const unsub = eventBus.subscribe((ev) => {
      if (
        ev.collection === 'contribution_requests' ||
        ev.collection === 'contribution_submissions'
      ) {
        loadAll();
      }
    });
    return unsub;
  }, [loadAll]);

  const videoById = useMemo(() => {
    const map = new Map<string, VideoDoc>();
    for (const v of publicVideos) {
      map.set(v.id, v);
    }
    return map;
  }, [publicVideos]);

  const selectedFormVideo = reqVideoId ? videoById.get(reqVideoId) : undefined;

  const handleCreateRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqVideoId) return;
    try {
      await createContributionRequest({
        videoId: reqVideoId,
        type: reqType,
        language: reqLang,
        note: reqNote.trim() || undefined,
      });
      soundManager.playConfirm();
      addToast(tx(language, "Quest request published!", "Quest kontribusi berhasil dibuka!"), 'success');
      setReqNote('');
      setShowNewForm(false);
      await loadAll();
    } catch (err: any) {
      addToast(
        err?.message || (tx(language, "Failed to create quest request.", "Gagal membuat permintaan.")),
        'error'
      );
    }
  };

  const handleUpvote = async (requestId: string) => {
    try {
      const target = requests.find((r) => r.id === requestId);
      const wasUpvoted = Boolean(currentUser && target?.upvoterUids.includes(currentUser.id));
      await toggleRequestUpvote(requestId);
      if (wasUpvoted) {
        soundManager.playToggleOff();
      } else {
        soundManager.playToggleOn();
      }
      await loadAll();
    } catch (err: any) {
      addToast(
        err?.message || (tx(language, "Sign in to upvote.", "Masuk untuk memberi upvote.")),
        'warning'
      );
    }
  };

  const handleClaimToggle = async (req: ContributionRequestDoc) => {
    try {
      if (req.claimedByUid === currentUser?.id) {
        await unclaimContributionRequest(req.id);
        soundManager.playCancel();
        addToast(tx(language, "Quest claim released.", "Klaim quest dilepaskan."), 'info');
      } else {
        await claimContributionRequest(req.id);
        soundManager.playConfirm();
        addToast(
          tx(language, "Quest claimed! Submit your track.", "Quest diklaim! Silakan kirim track Anda."),
          'success'
        );
      }
      await loadAll();
    } catch (err: any) {
      addToast(
        err?.message || (tx(language, "Failed to process quest claim.", "Gagal memproses klaim.")),
        'error'
      );
    }
  };

  const filteredRequests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return requests.filter((req) => {
      if (!q) return true;
      const langLabel = getWorldLanguageLabel(req.language).toLowerCase();
      return (
        req.videoTitle.toLowerCase().includes(q) ||
        req.requesterName.toLowerCase().includes(q) ||
        (req.note || '').toLowerCase().includes(q) ||
        langLabel.includes(q)
      );
    });
  }, [requests, searchQuery]);

  const boardStats = useMemo(() => {
    const openCount = requests.filter((r) => r.status === 'open').length;
    const claimedCount = requests.filter((r) => r.status === 'claimed').length;
    const totalUpvotes = requests.reduce((sum, r) => sum + (r.upvotes || 0), 0);
    return { openCount, claimedCount, totalUpvotes };
  }, [requests]);

  return (
    <div className="w-full min-w-0 bg-[#00040C] text-slate-100 pb-10">
      <div className="w-full min-w-0 max-w-6xl mx-auto px-3 sm:px-5 pt-3.5 flex flex-col gap-4 bg-[#00040C]">
        {/* Header Card (Clean full-width layout, removed reward badge pills & fixed button width) */}
        <section
          className="rounded-2xl bg-[#0a1222] border-2 border-[#1e3559] p-4 sm:p-5 flex flex-col gap-3.5"
          style={{ contain: 'layout style' }}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-col gap-1.5 min-w-0 flex-1">
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-2.5 flex-wrap">
                <EmojiMicWave size={24} />
                <span>
                  {tx(language, "Subtitle & Dubbing Quest Board", "Papan Quest Subtitle & Dubbing")}
                </span>
              </h1>

              <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                {tx(language, "Claim episode translation or voice-dubbing quests, upload your track, and earn guild bounties upon creator approval.", "Ambil misi terjemahan atau pengisian suara episode anime, unggah track SRT/VTT/Audio, dan raih hadiah guild setelah disetujui kreator.")}
              </p>
            </div>

            <button
              type="button"
              data-sfx={showNewForm ? 'cancel' : 'confirm'}
              data-testid="new_request_toggle_button"
              onClick={() => setShowNewForm((prev) => !prev)}
              className="w-full md:w-auto min-h-[44px] px-4 rounded-xl bg-[#2596be] text-[#020814] text-xs font-black flex items-center justify-center gap-2 shrink-0 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4 shrink-0" />
              <span>{tx(language, "Post New Quest", "Ajukan Permintaan Baru")}</span>
            </button>
          </div>

          {/* Guild Quest Telemetry Strip */}
          <div className="grid grid-cols-3 gap-2 pt-3 border-t-2 border-dashed border-[#182844]">
            <div className="rounded-xl bg-[#070d1a] border border-[#1d3052] px-2.5 sm:px-3 py-2 flex items-center gap-2 min-w-0">
              <EmojiSpeechSub size={18} />
              <div className="min-w-0">
                <div className="text-[10px] font-bold uppercase text-slate-400 truncate">
                  {tx(language, "Open", "Terbuka")}
                </div>
                <div className="text-sm font-black text-[#38bdf8] tabular-nums">
                  {boardStats.openCount}
                </div>
              </div>
            </div>
            <div className="rounded-xl bg-[#070d1a] border border-[#1d3052] px-2.5 sm:px-3 py-2 flex items-center gap-2 min-w-0">
              <EmojiMicWave size={18} />
              <div className="min-w-0">
                <div className="text-[10px] font-bold uppercase text-slate-400 truncate">
                  {tx(language, "Active", "Dikerjakan")}
                </div>
                <div className="text-sm font-black text-amber-300 tabular-nums">
                  {boardStats.claimedCount}
                </div>
              </div>
            </div>
            <div className="rounded-xl bg-[#070d1a] border border-[#1d3052] px-2.5 sm:px-3 py-2 flex items-center gap-2 min-w-0">
              <EmojiFireAura size={18} />
              <div className="min-w-0">
                <div className="text-[10px] font-bold uppercase text-slate-400 truncate">
                  {tx(language, "Votes", "Dukungan")}
                </div>
                <div className="text-sm font-black text-[#f472b6] tabular-nums">
                  {boardStats.totalUpvotes}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* New Quest Request Drawer */}
        {showNewForm && (
          <form
            onSubmit={handleCreateRequest}
            className="rounded-2xl bg-[#0a1222] border-2 border-[#38bdf8] p-4 sm:p-5 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-black text-white flex items-center gap-2">
                <EmojiScrollBounty size={17} />
                <span>{tx(language, "Create Track Quest", "Buka Permintaan Bahasa Baru")}</span>
              </h2>
              <button
                type="button"
                data-sfx="cancel"
                aria-label={tx(language, "Close form", "Tutup form")}
                onClick={() => setShowNewForm(false)}
                className="w-8 h-8 rounded-lg bg-[#070d1a] border border-[#1d2c46] flex items-center justify-center text-slate-400 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {selectedFormVideo && (
              <div className="rounded-xl bg-[#070d1a] border border-[#1d2c46] p-2.5 flex items-center gap-3">
                <img
                  src={resolveSafeVideoThumb(selectedFormVideo.thumbnailUrl)}
                  alt={selectedFormVideo.title}
                  loading="eager"
                  decoding="sync"
                  className="w-20 aspect-video object-cover rounded-lg bg-[#050912] shrink-0 block"
                />
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] font-bold text-[#7dd3fc] uppercase">
                    {tx(language, "Target Episode", "Episode Target")}
                  </div>
                  <div className="text-xs font-black text-white truncate">
                    {selectedFormVideo.title}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#101c33] border border-[#24385c] shrink-0">
                  <CountryFlagIcon countryOrLang={reqLang} className="w-5 h-3.5" />
                  <span className="text-[11px] font-black uppercase text-white">{reqLang}</span>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  {tx(language, "Target Video", "Video Target")}
                </label>
                <select
                  data-testid="req_video_select"
                  value={reqVideoId}
                  onChange={(e) => setReqVideoId(e.target.value)}
                  className="w-full min-h-[44px] px-3 rounded-xl bg-[#070b14] border-2 border-[#24324f] text-xs text-white focus:border-[#38bdf8] outline-none"
                >
                  {publicVideos.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  {tx(language, "Track Type", "Jenis Track")}
                </label>
                <select
                  data-testid="req_type_select"
                  value={reqType}
                  onChange={(e) => setReqType(e.target.value as ContributionType)}
                  className="w-full min-h-[44px] px-3 rounded-xl bg-[#070b14] border-2 border-[#24324f] text-xs text-white focus:border-[#38bdf8] outline-none"
                >
                  <option value="subtitle">{tx(language, "Subtitles", "Subtitle")}</option>
                  <option value="audio">{tx(language, "Audio Dubbing", "Dubbing Audio")}</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  {tx(language, "Language", "Bahasa")}
                </label>
                <select
                  data-testid="req_lang_select"
                  value={reqLang}
                  onChange={(e) => setReqLang(e.target.value)}
                  className="w-full min-h-[44px] px-3 rounded-xl bg-[#070b14] border-2 border-[#24324f] text-xs text-white focus:border-[#38bdf8] outline-none"
                >
                  {WORLD_LANGUAGES.slice(0, 50).map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.label} ({l.code})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <input
              type="text"
              value={reqNote}
              onChange={(e) => setReqNote(e.target.value)}
              placeholder={
                tx(language, "Context note or translation style...", "Catatan konteks dialog, istilah anime, atau gaya dubbing (opsional)...")
              }
              className="w-full min-h-[44px] px-3 rounded-xl bg-[#070b14] border-2 border-[#24324f] text-xs text-white placeholder:text-slate-500 focus:border-[#38bdf8] outline-none"
            />

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                data-sfx="cancel"
                onClick={() => setShowNewForm(false)}
                className="min-h-[42px] px-4 rounded-xl bg-[#070d1a] border border-[#24324f] text-xs font-semibold text-slate-300 cursor-pointer"
              >
                {tx(language, "Cancel", "Batal")}
              </button>
              <button
                type="submit"
                data-sfx="none"
                data-testid="req_submit_button"
                className="min-h-[42px] px-4 rounded-xl bg-[#2596be] text-[#020814] text-xs font-black cursor-pointer"
              >
                {tx(language, "Publish Request", "Publikasikan")}
              </button>
            </div>
          </form>
        )}

        {/* Full-Width Navigation Tabs, Search & Type Filters (Removed status filter row cleanly) */}
        <section
          className="flex flex-col gap-2.5 bg-[#00040C]"
          style={{ contain: 'layout style' }}
        >
          <div className="w-full grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#0a1222] border-2 border-[#1d2c46]">
            <button
              type="button"
              data-sfx="regular"
              data-testid="contrib_tab_requests"
              onClick={() => setActiveTab('requests')}
              className={`min-h-[40px] px-3 rounded-lg text-xs font-bold flex items-center justify-center cursor-pointer ${
                activeTab === 'requests'
                  ? 'bg-[#2596be] text-[#020814] font-black'
                  : 'text-slate-300'
              }`}
            >
              {tx(language, "Quest Board", "Papan Permintaan")} ({requests.length})
            </button>
            <button
              type="button"
              data-sfx="regular"
              data-testid="contrib_tab_mine"
              onClick={() => setActiveTab('mine')}
              className={`min-h-[40px] px-3 rounded-lg text-xs font-bold flex items-center justify-center cursor-pointer ${
                activeTab === 'mine'
                  ? 'bg-[#2596be] text-[#020814] font-black'
                  : 'text-slate-300'
              }`}
            >
              {tx(language, "My Submissions", "Kiriman Saya")} ({mySubmissions.length})
            </button>
          </div>

          {activeTab === 'requests' && (
            <>
              <div className="relative w-full min-w-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={tx(language, "Search video or language...", "Cari episode atau bahasa...")}
                  className="w-full min-h-[42px] pl-10 pr-9 rounded-xl bg-[#0a1222] border-2 border-[#1d2c46] text-xs text-white placeholder:text-slate-400 focus:border-[#38bdf8] outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    data-sfx="cancel"
                    aria-label={tx(language, "Clear search", "Hapus pencarian")}
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="w-full grid grid-cols-3 gap-2">
                {(['all', 'subtitle', 'audio'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    data-sfx="regular"
                    onClick={() => setTypeFilter(t)}
                    className={`min-h-[38px] px-2 rounded-xl border-2 text-xs font-bold whitespace-nowrap flex items-center justify-center gap-1.5 cursor-pointer ${
                      typeFilter === t
                        ? 'bg-[#132c47] border-[#38bdf8] text-[#7dd3fc]'
                        : 'bg-[#0a1222] border-[#1d2c46] text-slate-300'
                    }`}
                  >
                    {t === 'all' ? (
                      <EmojiSparkleCluster size={13} />
                    ) : t === 'subtitle' ? (
                      <EmojiSpeechSub size={14} />
                    ) : (
                      <EmojiMicWave size={14} />
                    )}
                    <span>
                      {t === 'all'
                        ? tx(language, "All", "Semua")
                        : t === 'subtitle'
                        ? 'Subtitle'
                        : 'Audio Dub'}
                    </span>
                  </button>
                ))}
              </div>
            </>
          )}
        </section>

        {/* Body */}
        {loading ? (
          <div className="flex flex-col gap-3 bg-[#00040C]">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-28 rounded-2xl bg-[#0a1222] border-2 border-[#1d2c46] flex items-center justify-center text-xs font-bold text-slate-400"
              >
                {tx(language, "Loading quest board...", "Memuat papan quest...")}
              </div>
            ))}
          </div>
        ) : activeTab === 'requests' ? (
          filteredRequests.length === 0 ? (
            <div className="rounded-2xl bg-[#0a1222] border-2 border-[#1d2c46] p-10 text-center flex flex-col items-center gap-2.5">
              <EmojiKuroWink size={42} />
              <p className="text-sm font-bold text-slate-200">
                {tx(language, "No requests matching this filter.", "Belum ada permintaan quest pada filter ini.")}
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3 bg-[#00040C]">
              {filteredRequests.map((req, idx) => {
                const upvoted = Boolean(currentUser && req.upvoterUids.includes(currentUser.id));
                const claimedByMe = Boolean(currentUser && req.claimedByUid === currentUser.id);
                const videoMeta = videoById.get(req.videoId);
                const thumbSrc = resolveSafeVideoThumb(videoMeta?.thumbnailUrl, idx);
                const stepStage =
                  req.status === 'fulfilled' ? 3 : req.status === 'claimed' ? 2 : 1;

                return (
                  <article
                    key={req.id}
                    data-testid={`contrib_req_${req.id}`}
                    className="rounded-2xl bg-[#0a1222] border-2 border-[#1f3457] p-3.5 sm:p-4 flex flex-col gap-3"
                    style={{ contain: 'layout style' }}
                  >
                    {/* Top Row: Thumbnail + Upvote neatly stacked on left so ZERO vertical empty gap, ample room for text on right */}
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-28 sm:w-36 flex flex-col gap-1.5 shrink-0">
                        <img
                          data-sfx="navigation"
                          onClick={() => navigate(`/watch/${req.videoId}`)}
                          src={thumbSrc}
                          alt={req.videoTitle}
                          loading="eager"
                          decoding="sync"
                          className="w-full aspect-video object-cover rounded-xl bg-[#060b16] border border-[#1d2e4c] cursor-pointer block"
                        />

                        <button
                          type="button"
                          data-sfx="none"
                          data-testid={`upvote_req_${req.id}`}
                          onClick={() => handleUpvote(req.id)}
                          className={`w-full min-h-[34px] px-2 rounded-xl border-2 flex items-center justify-center gap-1.5 cursor-pointer ${
                            upvoted
                              ? 'bg-[#132c47] border-[#38bdf8] text-[#38bdf8]'
                              : 'bg-[#070b14] border-[#24324f] text-slate-300'
                          }`}
                        >
                          <ArrowBigUp className={`w-4 h-4 ${upvoted ? 'fill-[#38bdf8]' : ''}`} />
                          <span className="text-xs font-black tabular-nums">{req.upvotes}</span>
                          <span className="text-[10px] font-bold">
                            {tx(language, "Vote", "Dukung")}
                          </span>
                        </button>
                      </div>

                      <div className="min-w-0 flex-1 flex flex-col gap-1.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="px-2 py-0.5 rounded-md bg-[#11203a] border border-[#223961] text-[10px] font-extrabold text-slate-100 inline-flex items-center gap-1.5">
                            {req.type === 'subtitle' ? (
                              <EmojiSpeechSub size={12} />
                            ) : (
                              <EmojiMicWave size={12} />
                            )}
                            <span>{req.type === 'subtitle' ? 'SUB' : 'DUB'}</span>
                            <CountryFlagIcon countryOrLang={req.language} className="w-4 h-3" />
                            <span className="truncate max-w-[120px]">
                              {getWorldLanguageLabel(req.language)}
                            </span>
                          </span>

                          <span
                            className={`px-2 py-0.5 rounded-md text-[10px] font-black border ${
                              req.status === 'fulfilled'
                                ? 'bg-[#063829] border-emerald-500 text-emerald-300'
                                : req.status === 'claimed'
                                ? 'bg-[#2b2009] border-amber-500 text-amber-300'
                                : 'bg-[#12253f] border-[#2596be] text-[#7dd3fc]'
                            }`}
                          >
                            {req.status.toUpperCase()}
                          </span>

                          <span className="px-2 py-0.5 rounded-md bg-[#241b0c] border border-amber-500 text-[10px] font-black text-amber-300 inline-flex items-center gap-1">
                            <EmojiTrophyCoin size={11} />
                            <span>{tx(language, "+30 Coins", "+30 Koin")}</span>
                          </span>
                        </div>

                        <Link
                          to={`/watch/${req.videoId}`}
                          className="block text-sm sm:text-base font-black text-white leading-snug line-clamp-2"
                        >
                          {req.videoTitle}
                        </Link>

                        <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                          {req.note || (tx(language, "Community requested", "Diminta oleh komunitas"))} •{' '}
                          <span className="text-[#7dd3fc] font-semibold">{req.requesterName}</span>
                          {req.claimedByName && (
                            <span className="text-amber-300 font-semibold">
                              {' '}
                              • {tx(language, "Claimed by", "Diklaim oleh")} {req.claimedByName}
                            </span>
                          )}
                        </p>
                      </div>
                    </div>

                    {/* Full-Width 50/50 Action Buttons Row — ZERO horizontal empty space */}
                    {req.status !== 'fulfilled' && (
                      <div className="grid grid-cols-2 gap-2 w-full">
                        <button
                          type="button"
                          data-sfx="none"
                          onClick={() => handleClaimToggle(req)}
                          className={`min-h-[42px] px-3 rounded-xl border-2 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                            claimedByMe
                              ? 'bg-[#2b2009] border-amber-500 text-amber-200'
                              : 'bg-[#070b14] border-[#24324f] text-slate-200'
                          }`}
                        >
                          <Hand className="w-3.5 h-3.5 shrink-0" />
                          <span>
                            {claimedByMe
                              ? tx(language, "Unclaim", "Lepas Klaim")
                              : tx(language, "Claim", "Klaim")}
                          </span>
                        </button>
                        <button
                          type="button"
                          data-sfx="confirm"
                          data-testid={`fulfill_req_${req.id}`}
                          onClick={() => setFulfillTarget(req)}
                          className="min-h-[42px] px-3 rounded-xl bg-[#2596be] text-[#020814] text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Upload className="w-3.5 h-3.5 shrink-0" />
                          <span>{tx(language, "Submit Track", "Kirim Track")}</span>
                        </button>
                      </div>
                    )}

                    {/* Balanced Full-Width Visual Quest Pipeline Bar */}
                    <div className="flex items-center justify-between gap-1 pt-2 border-t-2 border-dashed border-[#162540] text-[10px] font-bold w-full">
                      <span
                        className={`inline-flex items-center gap-1 ${
                          stepStage >= 1 ? 'text-[#38bdf8]' : 'text-slate-500'
                        }`}
                      >
                        <span className="w-2 h-2 rounded-full bg-[#38bdf8] shrink-0" />
                        1. {tx(language, "Open", "Terbuka")}
                      </span>
                      <ArrowRight className="w-3 h-3 text-slate-600 shrink-0" />
                      <span
                        className={`inline-flex items-center gap-1 ${
                          stepStage >= 2 ? 'text-amber-300' : 'text-slate-500'
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full shrink-0 ${
                            stepStage >= 2 ? 'bg-amber-300' : 'bg-slate-600'
                          }`}
                        />
                        2. {tx(language, "Claimed", "Klaim Translator")}
                      </span>
                      <ArrowRight className="w-3 h-3 text-slate-600 shrink-0" />
                      <span
                        className={`inline-flex items-center gap-1 ${
                          stepStage >= 3 ? 'text-emerald-300' : 'text-slate-500'
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full shrink-0 ${
                            stepStage >= 3 ? 'bg-emerald-400' : 'bg-slate-600'
                          }`}
                        />
                        3. {tx(language, "Approved (+50 EXP)", "Disetujui (+50 EXP)")}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )
        ) : mySubmissions.length === 0 ? (
          <div className="rounded-2xl bg-[#0a1222] border-2 border-[#1d2c46] p-10 text-center flex flex-col items-center gap-2.5">
            <EmojiKuroWink size={42} />
            <p className="text-xs sm:text-sm font-semibold text-slate-300">
              {tx(language, "You have not submitted any contributions yet.", "Anda belum mengirim kontribusi subtitle atau dubbing.")}
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3 bg-[#00040C]">
            {mySubmissions.map((sub, idx) => {
              const videoMeta = videoById.get(sub.videoId);
              const thumbSrc = resolveSafeVideoThumb(videoMeta?.thumbnailUrl, idx);
              return (
                <article
                  key={sub.id}
                  className="rounded-2xl bg-[#0a1222] border-2 border-[#1d2c46] p-3.5 sm:p-4 flex flex-col gap-3"
                  style={{ contain: 'layout style' }}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <img
                      data-sfx="navigation"
                      onClick={() => navigate(`/watch/${sub.videoId}`)}
                      src={thumbSrc}
                      alt={sub.videoTitle}
                      loading="eager"
                      decoding="sync"
                      className="w-28 aspect-video object-cover rounded-xl bg-[#060b16] border border-[#1d2e4c] shrink-0 cursor-pointer block"
                    />

                    <div className="flex flex-col gap-1.5 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="px-2.5 py-0.5 rounded-md bg-[#11203a] border border-[#223961] text-[10px] font-bold inline-flex items-center gap-1.5">
                          {sub.type === 'subtitle' ? (
                            <EmojiSpeechSub size={12} />
                          ) : (
                            <EmojiMicWave size={12} />
                          )}
                          <CountryFlagIcon countryOrLang={sub.language} className="w-4 h-3" />
                          <span>
                            {sub.type.toUpperCase()} • {sub.language.toUpperCase()} • v{sub.version}
                          </span>
                        </span>

                        <span
                          className={`px-2.5 py-0.5 rounded-md text-[10px] font-black inline-flex items-center gap-1 border ${
                            sub.status === 'approved'
                              ? 'bg-[#063829] border-emerald-500 text-emerald-300'
                              : sub.status === 'rejected'
                              ? 'bg-[#360d19] border-rose-500 text-rose-300'
                              : 'bg-[#2b2009] border-amber-500 text-amber-300'
                          }`}
                        >
                          {sub.status === 'approved' ? (
                            <EmojiHankoStamp size={12} />
                          ) : sub.status === 'rejected' ? (
                            <XCircle className="w-3 h-3" />
                          ) : (
                            <Clock className="w-3 h-3" />
                          )}
                          {sub.status.toUpperCase()}
                        </span>
                      </div>

                      <Link
                        to={`/watch/${sub.videoId}`}
                        className="block text-sm font-black text-white line-clamp-2"
                      >
                        {sub.videoTitle} — {sub.label}
                      </Link>

                      {sub.rejectionReason && (
                        <p className="text-xs text-rose-300">
                          {tx(language, "Rejection note:", "Alasan penolakan:")} {sub.rejectionReason}
                        </p>
                      )}
                    </div>
                  </div>

                  <Link
                    to={`/watch/${sub.videoId}`}
                    className="w-full min-h-[42px] px-4 rounded-xl bg-[#132c47] border-2 border-[#2596be] text-xs font-bold text-[#7dd3fc] flex items-center justify-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{tx(language, "View Video", "Lihat Video")}</span>
                  </Link>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {fulfillTarget && (
        <ContributeTrackModal
          open={Boolean(fulfillTarget)}
          videoId={fulfillTarget.videoId}
          videoTitle={fulfillTarget.videoTitle}
          initialType={fulfillTarget.type}
          initialLanguage={fulfillTarget.language}
          requestId={fulfillTarget.id}
          onClose={() => setFulfillTarget(null)}
          onSubmitted={() => {
            setFulfillTarget(null);
            loadAll();
          }}
        />
      )}
    </div>
  );
};
