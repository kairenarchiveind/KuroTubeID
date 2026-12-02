import React, { useMemo, useState } from 'react';
import {
  Clock,
  ExternalLink,
  Eye,
  Film,
  Layers,
  MapPin,
  Mic,
  Music,
  Plus,
  Search,
  ShieldAlert,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import {
  Language,
  SpoilerGuardSettings,
  XRayCardCategory,
  XRayCardDoc,
} from '../../types';
import {
  XRAY_CATEGORY_META,
  evaluateXRayCardSpoiler,
  findActiveXRayCards,
  sanitizeXRayUrl,
  searchXRayCards,
  submitXRaySuggestion,
} from '../../services/xrayService';
import { formatPlaybackTime } from '../../hooks/usePlaybackPosition';
import { useToastStore } from '../../store/useToastStore';
import { soundManager } from '../../services/soundManager';
import { AnimatedBackdrop, AnimatedBottomSheet } from '../common/MotionPrimitives';
import { tx, txf } from '../../i18n';

interface XRayPanelProps {
  videoId: string;
  videoTitle: string;
  durationSec: number;
  currentTimeSec: number;
  cards: XRayCardDoc[];
  spoilerSettings: SpoilerGuardSettings;
  maxReachedSec: number;
  language: Language;
  isDrawerOpen: boolean;
  onOpenDrawer: () => void;
  onCloseDrawer: () => void;
  onSeekTo: (sec: number) => void;
  onSuggestionCreated?: () => void;
}

const CATEGORIES: ('all' | XRayCardCategory)[] = [
  'all',
  'character',
  'voice_actor',
  'music_track',
  'location',
  'trivia',
];

function CategoryIcon({ category, className = 'w-3.5 h-3.5' }: { category: XRayCardCategory; className?: string }) {
  switch (category) {
    case 'character':
      return <User className={className} />;
    case 'voice_actor':
      return <Mic className={className} />;
    case 'music_track':
      return <Music className={className} />;
    case 'location':
      return <MapPin className={className} />;
    case 'trivia':
    default:
      return <Sparkles className={className} />;
  }
}

export const XRayPanel: React.FC<XRayPanelProps> = ({
  videoId,
  videoTitle,
  durationSec,
  currentTimeSec,
  cards,
  spoilerSettings,
  maxReachedSec,
  language,
  isDrawerOpen,
  onOpenDrawer,
  onCloseDrawer,
  onSeekTo,
  onSuggestionCreated,
}) => {
  const addToast = useToastStore((s) => s.addToast);
  const [revealedIds, setRevealedIds] = useState<Set<string>>(() => new Set());
  const [selectedCard, setSelectedCard] = useState<XRayCardDoc | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<'all' | XRayCardCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestOpen, setSuggestOpen] = useState(false);

  // Suggestion form state
  const [sugCategory, setSugCategory] = useState<XRayCardCategory>('character');
  const [sugTitle, setSugTitle] = useState('');
  const [sugSubtitle, setSugSubtitle] = useState('');
  const [sugDescription, setSugDescription] = useState('');
  const [sugStartSec, setSugStartSec] = useState<number>(Math.max(0, Math.floor(currentTimeSec)));
  const [sugEndSec, setSugEndSec] = useState<number>(Math.max(5, Math.floor(currentTimeSec) + 15));
  const [sugSubmitting, setSugSubmitting] = useState(false);

  const publishedCards = useMemo(
    () => cards.filter((c) => c.status !== 'draft'),
    [cards]
  );

  const activeCards = useMemo(
    () => findActiveXRayCards(publishedCards, currentTimeSec),
    [publishedCards, currentTimeSec]
  );

  const filteredCards = useMemo(() => {
    const byQuery = searchXRayCards(publishedCards, searchQuery);
    if (categoryFilter === 'all') return byQuery;
    return byQuery.filter((c) => c.category === categoryFilter);
  }, [publishedCards, searchQuery, categoryFilter]);

  const revealCard = (cardId: string) => {
    setRevealedIds((prev) => new Set([...prev, cardId]));
    soundManager.playToggleOn();
  };

  const openSuggestForm = () => {
    const cur = Math.max(0, Math.floor(currentTimeSec));
    setSugStartSec(cur);
    setSugEndSec(Math.min(Math.max(cur + 15, 5), Math.max(30, Math.floor(durationSec || cur + 30))));
    setSuggestOpen(true);
  };

  const handleSubmitSuggestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sugSubmitting) return;
    setSugSubmitting(true);
    try {
      const mergedDesc = [sugSubtitle.trim(), sugDescription.trim()]
        .filter(Boolean)
        .join('\n');
      await submitXRaySuggestion({
        videoId,
        category: sugCategory,
        title: sugTitle,
        description: mergedDesc,
        startSec: sugStartSec,
        endSec: sugEndSec,
      });
      soundManager.playConfirm();
      addToast(
        tx(language, "X-Ray card suggestion sent to creator review queue.", "Saran X-Ray dikirim ke antrean moderasi kreator."),
        'success'
      );
      setSugTitle('');
      setSugSubtitle('');
      setSugDescription('');
      setSuggestOpen(false);
      onSuggestionCreated?.();
    } catch (err: any) {
      addToast(
        err?.message ||
          (tx(language, "Failed to send X-Ray suggestion.", "Gagal mengirim saran X-Ray.")),
        'error'
      );
    } finally {
      setSugSubmitting(false);
    }
  };

  return (
    <>
      {/* Live Active X-Ray Scene Strip (visible in About panel above/near action tools) */}
      {(activeCards.length > 0 || publishedCards.length > 0) && (
        <div
          data-testid="xray_live_strip"
          className="p-3 rounded-2xl bg-[#091224] border border-[#1a2947] space-y-2.5"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-6 h-6 rounded-lg bg-[#2596be]/20 border border-[#38bdf8]/40 text-[#38bdf8] flex items-center justify-center shrink-0">
                <Layers className="w-3.5 h-3.5" />
              </span>
              <div className="min-w-0">
                <div className="text-xs font-extrabold text-white flex items-center gap-1.5">
                  <span>{tx(language, "Scene X-Ray", "X-Ray Adegan")}</span>
                  {activeCards.length > 0 && (
                    <span className="px-1.5 py-0.5 rounded bg-[#2596be]/25 text-[#38bdf8] text-[10px] font-black tabular-nums">
                      {activeCards.length} {tx(language, "active", "aktif")}
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-slate-400 truncate">
                  {activeCards.length > 0
                    ? txf(language, "showingInfoAt", "Menampilkan info di {value1}", { value1: formatPlaybackTime(currentTimeSec) })
                    : txf(language, "infoCardsAcrossThisVideo", "{publishedCardsCount} kartu info sepanjang video", { publishedCardsCount: publishedCards.length })}
                </p>
              </div>
            </div>

            <button
              type="button"
              data-sfx="regular"
              data-testid="xray_open_drawer_btn"
              onClick={onOpenDrawer}
              className="min-h-[36px] px-3 rounded-xl bg-[#101c34] hover:bg-[#17284a] border border-[#24385c] text-[11px] font-bold text-[#38bdf8] shrink-0 cursor-pointer"
            >
              {txf(language, "all_2", "Semua ({publishedCardsCount})", { publishedCardsCount: publishedCards.length })}
            </button>
          </div>

          {activeCards.length > 0 && (
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-0.5">
              {activeCards.map((card) => {
                const meta = XRAY_CATEGORY_META[card.category];
                const spoilerEval = evaluateXRayCardSpoiler(card, {
                  settings: spoilerSettings,
                  maxReachedSec,
                  isManuallyRevealed: revealedIds.has(card.id),
                });

                if (spoilerEval.shouldConceal) {
                  return (
                    <button
                      key={card.id}
                      type="button"
                      data-sfx="toggleOn"
                      onClick={() => revealCard(card.id)}
                      data-testid={`xray_spoiler_chip_${card.id}`}
                      className="min-w-[190px] max-w-[230px] shrink-0 p-2.5 rounded-xl bg-amber-950/35 border border-amber-500/45 text-left space-y-1 cursor-pointer"
                    >
                      <div className="flex items-center gap-1.5 text-[10px] font-black text-amber-300">
                        <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                        <span>{spoilerEval.badgeLabel}</span>
                      </div>
                      <p className="text-[11px] text-slate-300">
                        {tx(language, "Tap to reveal this X-Ray info", "Ketuk untuk membuka info X-Ray ini")}
                      </p>
                    </button>
                  );
                }

                return (
                  <button
                    key={card.id}
                    type="button"
                    data-sfx="regular"
                    onClick={() => {
                      setSelectedCard(card);
                      onOpenDrawer();
                    }}
                    data-testid={`xray_active_card_${card.id}`}
                    className="min-w-[205px] max-w-[240px] shrink-0 p-2.5 rounded-xl bg-[#0e192e] hover:bg-[#162745] border border-[#23375a] text-left flex items-center gap-2.5 cursor-pointer transition-colors"
                  >
                    {card.imageUrl ? (
                      <img
                        src={card.imageUrl}
                        alt={card.title}
                        className="w-10 h-10 rounded-lg object-cover border border-white/10 shrink-0"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-lg bg-[#162642] border border-[#27406b] text-[#38bdf8] flex items-center justify-center shrink-0">
                        <CategoryIcon category={card.category} className="w-4 h-4" />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <span className="text-[9px] font-black uppercase tracking-wider text-[#38bdf8] block truncate">
                        {language === 'en' ? meta.labelEn : meta.labelId}
                      </span>
                      <div className="text-xs font-extrabold text-white truncate">{card.title}</div>
                      {card.description && (
                        <div className="text-[10px] text-slate-400 truncate">{card.description}</div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Searchable Full X-Ray Timeline & Detail Drawer */}
      {isDrawerOpen && (
        <AnimatedBackdrop
          data-sfx="cancel"
          className="fixed inset-0 z-[95] bg-black/80 flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={onCloseDrawer}
        >
          <AnimatedBottomSheet
            ariaLabel={tx(language, "Video Scene X-Ray", "X-Ray Adegan Video")}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-lg max-h-[86dvh] rounded-t-3xl sm:rounded-3xl bg-[#0b1322] border border-[#223454] flex flex-col overflow-hidden text-slate-100 shadow-2xl"
          >
            {/* Header */}
            <div className="px-4 py-3.5 border-b border-[#1c2b47] flex items-center justify-between gap-2 shrink-0">
              <div className="min-w-0">
                <h2 className="text-sm font-black text-white flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#38bdf8] shrink-0" />
                  <span>{tx(language, "X-Ray Video Info", "X-Ray Info Video")}</span>
                </h2>
                <p className="text-[11px] text-slate-400 truncate">{videoTitle}</p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  data-sfx="regular"
                  data-testid="xray_suggest_toggle_btn"
                  onClick={() => (suggestOpen ? setSuggestOpen(false) : openSuggestForm())}
                  className="min-h-[36px] px-3 rounded-xl bg-[#2596be]/20 hover:bg-[#2596be]/30 border border-[#38bdf8]/40 text-[11px] font-bold text-[#38bdf8] inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{tx(language, "Suggest Card", "Sarankan Kartu")}</span>
                </button>
                <button
                  type="button"
                  data-sfx="cancel"
                  aria-label={tx(language, "Close X-Ray", "Tutup X-Ray")}
                  onClick={onCloseDrawer}
                  className="w-9 h-9 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
              {/* Viewer Suggestion Form */}
              {suggestOpen && (
                <form
                  onSubmit={handleSubmitSuggestion}
                  data-testid="xray_suggest_form"
                  className="p-3.5 rounded-2xl bg-[#0e192e] border border-[#2c4470] space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-extrabold text-white">
                      {tx(language, "Suggest X-Ray Card to Creator", "Sarankan Kartu X-Ray ke Kreator")}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setSuggestOpen(false)}
                      className="text-[11px] text-slate-400 hover:text-white cursor-pointer"
                    >
                      {tx(language, "Cancel", "Batal")}
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={sugCategory}
                      onChange={(e) => setSugCategory(e.target.value as XRayCardCategory)}
                      className="rounded-xl bg-[#070d18] border border-[#24385c] px-2.5 py-2 text-xs text-white outline-none"
                    >
                      <option value="character">{tx(language, "Character", "Karakter")}</option>
                      <option value="voice_actor">{tx(language, "Voice Actor", "Pengisi Suara")}</option>
                      <option value="music_track">{tx(language, "Music / OST", "Musik / OST")}</option>
                      <option value="location">{tx(language, "Location / Setting", "Lokasi / Latar")}</option>
                      <option value="trivia">Trivia</option>
                    </select>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="number"
                        min={0}
                        value={sugStartSec}
                        onChange={(e) => setSugStartSec(Math.max(0, Number(e.target.value) || 0))}
                        aria-label={tx(language, "Start (seconds)", "Mulai (detik)")}
                        placeholder={tx(language, "Start (s)", "Mulai (s)")}
                        className="w-1/2 rounded-xl bg-[#070d18] border border-[#24385c] px-2 py-2 text-xs text-white outline-none tabular-nums"
                      />
                      <input
                        type="number"
                        min={1}
                        value={sugEndSec}
                        onChange={(e) => setSugEndSec(Math.max(0, Number(e.target.value) || 0))}
                        aria-label={tx(language, "End (seconds)", "Selesai (detik)")}
                        placeholder={tx(language, "End (s)", "Akhir (s)")}
                        className="w-1/2 rounded-xl bg-[#070d18] border border-[#24385c] px-2 py-2 text-xs text-white outline-none tabular-nums"
                      />
                    </div>
                  </div>

                  <input
                    type="text"
                    required
                    value={sugTitle}
                    onChange={(e) => setSugTitle(e.target.value)}
                    placeholder={
                      tx(language, "Card title (e.g. Character name, OST title...)", "Judul kartu (mis. Levi Ackerman, OST Judul...)")
                    }
                    className="w-full rounded-xl bg-[#070d18] border border-[#24385c] px-3 py-2 text-xs text-white outline-none"
                  />
                  <input
                    type="text"
                    value={sugSubtitle}
                    onChange={(e) => setSugSubtitle(e.target.value)}
                    placeholder={
                      tx(language, "Short subtitle (optional, e.g. CV: Hiroshi Kamiya)", "Subjudul singkat (opsional, mis. CV: Hiroshi Kamiya)")
                    }
                    className="w-full rounded-xl bg-[#070d18] border border-[#24385c] px-3 py-2 text-xs text-white outline-none"
                  />
                  <textarea
                    rows={2}
                    required
                    value={sugDescription}
                    onChange={(e) => setSugDescription(e.target.value)}
                    placeholder={
                      tx(language, "Fact description or context for this timestamp...", "Deskripsi fakta atau konteks pada menit ini...")
                    }
                    className="w-full rounded-xl bg-[#070d18] border border-[#24385c] px-3 py-2 text-xs text-white outline-none resize-none"
                  />

                  <button
                    type="submit"
                    disabled={sugSubmitting || !sugTitle.trim() || !sugDescription.trim()}
                    data-testid="xray_suggest_submit_btn"
                    className="w-full min-h-[42px] rounded-xl bg-gradient-to-r from-[#2596be] to-[#38bdf8] text-[#050811] text-xs font-black disabled:opacity-40 cursor-pointer"
                  >
                    {sugSubmitting
                      ? tx(language, "Submitting Suggestion...", "Mengirim Saran...")
                      : tx(language, "Submit to Moderation Queue", "Kirim ke Antrean Moderasi")}
                  </button>
                </form>
              )}

              {/* Detail View when a card is tapped */}
              {selectedCard && (() => {
                const meta = XRAY_CATEGORY_META[selectedCard.category];
                const safeHref = sanitizeXRayUrl(selectedCard.linkUrl);
                return (
                  <div
                    data-testid="xray_card_detail_view"
                    className="p-3.5 rounded-2xl bg-[#101c34] border border-[#38bdf8]/45 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        {selectedCard.imageUrl ? (
                          <img
                            src={selectedCard.imageUrl}
                            alt={selectedCard.title}
                            className="w-12 h-12 rounded-xl object-cover border border-white/15 shrink-0"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-xl bg-[#18294a] border border-[#2b487d] text-[#38bdf8] flex items-center justify-center shrink-0">
                            <CategoryIcon category={selectedCard.category} className="w-5 h-5" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <span className="text-[10px] font-black uppercase text-[#38bdf8]">
                            {language === 'en' ? meta.labelEn : meta.labelId}
                          </span>
                          <h3 className="text-sm font-black text-white truncate">{selectedCard.title}</h3>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedCard(null)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-white cursor-pointer"
                        aria-label={tx(language, "Close details", "Tutup detail")}
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs text-slate-200 leading-relaxed whitespace-pre-line">
                      {selectedCard.description}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <button
                        type="button"
                        data-sfx="navigation"
                        onClick={() => {
                          onSeekTo(selectedCard.startSec);
                          onCloseDrawer();
                        }}
                        className="min-h-[36px] px-3 rounded-xl bg-[#2596be]/20 border border-[#38bdf8]/40 text-[11px] font-bold text-[#38bdf8] inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Clock className="w-3.5 h-3.5" />
                        <span>
                          {tx(language, "Jump to", "Lompat ke")}{' '}
                          {formatPlaybackTime(selectedCard.startSec)} – {formatPlaybackTime(selectedCard.endSec)}
                        </span>
                      </button>

                      {safeHref && (
                        <a
                          href={safeHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[36px] px-3 rounded-xl bg-white/10 hover:bg-white/15 text-[11px] font-bold text-white inline-flex items-center gap-1"
                        >
                          <span>{tx(language, "Reference", "Referensi")}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })()}

              {/* Search Input & Category Pills */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 rounded-xl bg-[#070d18] border border-[#1e2f4f] px-3 py-2">
                  <Search className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    data-testid="xray_search_input"
                    placeholder={
                      tx(language, "Search characters, voice actors, music, or trivia...", "Cari karakter, pengisi suara, lagu, atau trivia...")
                    }
                    className="flex-1 bg-transparent text-xs text-white placeholder-slate-500 outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label={tx(language, "Clear X-Ray search", "Hapus pencarian X-Ray")}
                      className="text-slate-400 hover:text-white cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                  {CATEGORIES.map((cat) => {
                    const active = categoryFilter === cat;
                    const label =
                      cat === 'all'
                        ? tx(language, "All", "Semua")
                        : language === 'en'
                          ? XRAY_CATEGORY_META[cat].labelEn
                          : XRAY_CATEGORY_META[cat].labelId;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategoryFilter(cat)}
                        className={`shrink-0 px-2.5 py-1.5 rounded-xl text-[11px] font-bold border cursor-pointer transition-colors ${
                          active
                            ? 'bg-[#2596be]/25 border-[#38bdf8] text-[#38bdf8]'
                            : 'bg-[#101829] border-[#1f2f4d] text-slate-300'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Timeline List */}
              {filteredCards.length === 0 ? (
                <div className="p-6 rounded-2xl bg-[#0e1628] border border-[#1d2c4a] text-center space-y-2">
                  <Film className="w-6 h-6 text-slate-500 mx-auto" />
                  <p className="text-xs font-bold text-slate-300">
                    {publishedCards.length === 0
                      ? tx(language, "No X-Ray cards for this video yet.", "Belum ada kartu X-Ray untuk video ini.")
                      : tx(language, "No X-Ray cards match your filter.", "Tidak ada kartu X-Ray yang cocok dengan filter.")}
                  </p>
                  <button
                    type="button"
                    onClick={openSuggestForm}
                    className="px-3 py-1.5 rounded-xl bg-[#2596be]/20 border border-[#38bdf8]/40 text-[11px] font-bold text-[#38bdf8] cursor-pointer"
                  >
                    {tx(language, "Be the first to suggest", "Jadilah yang pertama menyarankan")}
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  {filteredCards.map((card) => {
                    const isNowActive =
                      currentTimeSec >= card.startSec && currentTimeSec <= card.endSec;
                    const meta = XRAY_CATEGORY_META[card.category];
                    const spoilerEval = evaluateXRayCardSpoiler(card, {
                      settings: spoilerSettings,
                      maxReachedSec,
                      isManuallyRevealed: revealedIds.has(card.id),
                    });

                    if (spoilerEval.shouldConceal) {
                      return (
                        <button
                          key={card.id}
                          type="button"
                          onClick={() => revealCard(card.id)}
                          className="w-full p-3 rounded-2xl bg-amber-950/30 border border-amber-500/40 text-left flex items-center justify-between gap-3 cursor-pointer"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 text-[11px] font-black text-amber-300">
                              <ShieldAlert className="w-3.5 h-3.5" />
                              <span>{spoilerEval.badgeLabel}</span>
                            </div>
                            <p className="text-[11px] text-slate-400 mt-0.5">
                              {formatPlaybackTime(card.startSec)} – {formatPlaybackTime(card.endSec)} •{' '}
                              {tx(language, "Tap to reveal", "Ketuk untuk lihat")}
                            </p>
                          </div>
                          <Eye className="w-4 h-4 text-amber-300 shrink-0" />
                        </button>
                      );
                    }

                    return (
                      <div
                        key={card.id}
                        className={`p-3 rounded-2xl border flex items-start justify-between gap-2.5 transition-colors ${
                          isNowActive
                            ? 'bg-[#10223d] border-[#38bdf8]/60'
                            : 'bg-[#0e1729] border-[#1d2d4a]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedCard(card)}
                          className="flex items-start gap-2.5 text-left min-w-0 flex-1 cursor-pointer"
                        >
                          <div className="w-9 h-9 rounded-xl bg-[#162642] border border-[#263f6b] text-[#38bdf8] flex items-center justify-center shrink-0 mt-0.5">
                            <CategoryIcon category={card.category} className="w-4 h-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-[10px] font-black uppercase text-[#38bdf8]">
                                {language === 'en' ? meta.labelEn : meta.labelId}
                              </span>
                              {isNowActive && (
                                <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[9px] font-black">
                                  {tx(language, "NOW SHOWING", "SEDANG TAMPIL")}
                                </span>
                              )}
                            </div>
                            <div className="text-xs font-extrabold text-white truncate">{card.title}</div>
                            <p className="text-[11px] text-slate-300 line-clamp-2 mt-1">
                              {card.description}
                            </p>
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            onSeekTo(card.startSec);
                            onCloseDrawer();
                          }}
                          className="px-2.5 py-1.5 rounded-xl bg-[#152238] hover:bg-[#1e3152] border border-[#2a426b] text-[10px] font-mono font-bold text-[#38bdf8] shrink-0 cursor-pointer"
                        >
                          {formatPlaybackTime(card.startSec)}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </AnimatedBottomSheet>
        </AnimatedBackdrop>
      )}
    </>
  );
};
