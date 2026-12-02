import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ArrowLeft, BookOpen, ChevronRight, Sparkles, X } from 'lucide-react';
import { HelpCenterIcon, SearchIcon } from '../icons/KuroIcons';
import { useDebounce } from '../../hooks/useDebounce';
import { helpTopics, helpCategories, localizeHelpTopic, HelpTopic } from '../../data/helpTopics';
import { AnimatedFullscreenOverlay } from '../common/MotionPrimitives';
import { soundManager } from '../../services/soundManager';
import { translateHelpCategory, useT } from '../../i18n';

export interface HelpTopicDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeTopicId?: string;
}

const INITIAL_BATCH = 36;
const BATCH_STEP = 36;

const HelpTopicDrawerInner: React.FC<HelpTopicDrawerProps> = ({
  isOpen,
  onClose,
  activeTopicId,
}) => {
  const navigate = useNavigate();
  const { language, t, tf } = useT();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH);

  const debouncedQuery = useDebounce(searchQuery, 120);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  // Precompute category counts once from deduplicated helpTopics
  const categoryItems = useMemo(() => {
    const counts = new Map<string, number>();
    for (const topic of helpTopics) {
      counts.set(topic.category, (counts.get(topic.category) ?? 0) + 1);
    }
    return [
      { label: 'Semua', count: helpTopics.length },
      ...helpCategories.map((cat) => ({
        label: cat,
        count: counts.get(cat) ?? 0,
      })),
    ];
  }, []);

  // Filter topics by category and search query
  const filteredTopics: HelpTopic[] = useMemo(() => {
    const q = (debouncedQuery ?? '').trim().toLowerCase();
    return helpTopics
      .filter((topic) => {
        if (selectedCategory !== 'Semua' && topic.category !== selectedCategory) {
          return false;
        }
        const localized = localizeHelpTopic(topic, language);
        if (!q) return true;

        if (localized.title.toLowerCase().includes(q) || topic.title.toLowerCase().includes(q)) return true;
        if (topic.category.toLowerCase().includes(q)) return true;
        if (translateHelpCategory(topic.category, language).toLowerCase().includes(q)) return true;
        if (localized.summary.toLowerCase().includes(q) || topic.summary.toLowerCase().includes(q)) return true;

        return localized.steps.some(
          (step) =>
            step.title.toLowerCase().includes(q) ||
            step.description.toLowerCase().includes(q) ||
            step.keywords?.some((kw) => kw.toLowerCase().includes(q))
        );
      })
      .map((topic) => localizeHelpTopic(topic, language));
  }, [selectedCategory, debouncedQuery, language]);

  // Reset pagination batch and scroll to top of list whenever filters change
  useEffect(() => {
    setVisibleCount(INITIAL_BATCH);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [selectedCategory, debouncedQuery]);

  // Lock body scroll and close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    setVisibleCount((prev) => Math.max(INITIAL_BATCH, prev));
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        soundManager.playCancel();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const visibleTopics = useMemo(
    () => filteredTopics.slice(0, visibleCount),
    [filteredTopics, visibleCount]
  );

  const hasMore = visibleCount < filteredTopics.length;

  const handleLoadMore = useCallback(() => {
    setVisibleCount((prev) => Math.min(filteredTopics.length, prev + BATCH_STEP));
  }, [filteredTopics.length]);

  // Observe sentinel for automatic incremental loading while scrolling
  useEffect(() => {
    if (!isOpen || !hasMore) return;
    const el = sentinelRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisibleCount((prev) =>
            Math.min(filteredTopics.length, prev + BATCH_STEP)
          );
        }
      },
      { root: scrollContainerRef.current, rootMargin: '220px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isOpen, hasMore, filteredTopics.length, visibleTopics.length]);

  const handleSelectTopic = useCallback(
    (topicId: string) => {
      onClose();
      navigate(`/help/${topicId}`);
    },
    [navigate, onClose]
  );

  const handleResetFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('Semua');
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <AnimatedFullscreenOverlay
          key="help-topic-fullscreen-explorer"
          ariaLabel={t('KuroTube Help Topic Explorer', 'Penjelajah Topik Bantuan KuroTube')}
          className="fixed inset-0 z-[75] bg-[#00040C] text-slate-100 flex flex-col font-['KuroFont',sans-serif] overflow-hidden"
        >
          {/* Full-screen Centered Top Bar */}
          <header className="shrink-0 bg-[#0b1120] border-b border-[#242e44] px-3 sm:px-6 py-3">
            <div className="w-full min-w-0 max-w-4xl mx-auto flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
                <button
                  type="button"
                  data-sfx="cancel"
                  onClick={onClose}
                  aria-label={t('Close Topic Explorer', 'Tutup Penjelajah Topik')}
                  className="w-11 h-11 rounded-xl bg-[#141c2f] hover:bg-[#1c2842] border border-[#242e44] text-slate-200 hover:text-white flex items-center justify-center shrink-0 transition-colors duration-150 cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div className="w-10 h-10 rounded-xl bg-[#2596be]/20 border border-[#2596be]/40 text-[#38bdf8] hidden xs:flex sm:flex items-center justify-center shrink-0">
                  <HelpCenterIcon size={20} active={true} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-sm sm:text-lg font-black text-white tracking-tight truncate">
                      {t('Help Topic Explorer', 'Penjelajah Topik Bantuan')}
                    </h2>
                    <span className="px-2 py-0.5 rounded-full bg-[#2596be]/20 border border-[#38bdf8]/40 text-[#38bdf8] text-[11px] font-black shrink-0">
                      {tf("guides", "{helpTopicsCount} Panduan", { helpTopicsCount: helpTopics.length })}
                    </span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-400 truncate">
                    {t('Select a category or search step-by-step guides', 'Pilih kategori atau cari solusi langkah-demi-langkah')}
                  </p>
                </div>
              </div>

              <button
                type="button"
                data-sfx="cancel"
                onClick={onClose}
                aria-label={t('Back', 'Kembali')}
                className="w-11 h-11 rounded-xl bg-[#141c2f] hover:bg-rose-500/15 border border-[#242e44] hover:border-rose-400/40 text-slate-300 hover:text-rose-300 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </header>

          {/* Sticky Search & Category Filters */}
          <div className="shrink-0 bg-[#050914] border-b border-[#242e44]/80 px-3 sm:px-6 py-3.5">
            <div className="w-full min-w-0 max-w-4xl mx-auto space-y-3">
              {/* Search Bar */}
              <div className="relative flex items-center">
                <div className="absolute left-3.5 text-slate-400 pointer-events-none">
                  <SearchIcon size={17} />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={tf("searchFromHelpGuidesEG", "Cari dari {helpTopicsCount} topik panduan (mis. 4K, subtitle, akun, download)...", { helpTopicsCount: helpTopics.length })}
                  aria-label={t('Search help topics', 'Cari topik bantuan')}
                  className="w-full min-h-[44px] bg-[#141824] border border-[#242e44] focus:border-[#38bdf8] rounded-2xl py-2.5 pl-11 pr-11 text-xs sm:text-sm text-white placeholder-slate-500 outline-none transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    data-sfx="cancel"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2 w-9 h-9 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 flex items-center justify-center cursor-pointer"
                    aria-label={t('Clear search', 'Bersihkan pencarian')}
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Category Chips */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
                {categoryItems.map((cat) => {
                  const isSelected = selectedCategory === cat.label;
                  return (
                    <button
                      key={cat.label}
                      type="button"
                      data-sfx="regular"
                      onClick={() => setSelectedCategory(cat.label)}
                      className={`shrink-0 min-h-[36px] px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors duration-150 cursor-pointer flex items-center gap-2 ${
                        isSelected
                          ? 'bg-[#2596be] text-white border-[#38bdf8]'
                          : 'bg-[#141824] text-slate-300 border-[#242e44] hover:border-[#38bdf8]/50 hover:text-white'
                      }`}
                    >
                      <span>{translateHelpCategory(cat.label, language)}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-md font-black ${
                          isSelected
                            ? 'bg-black/25 text-white'
                            : 'bg-[#0b1120] text-slate-400'
                        }`}
                      >
                        {cat.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Status Bar */}
              <div className="flex items-center justify-between gap-2 text-xs text-slate-400 px-0.5">
                <span>
                  {t('Showing', 'Menampilkan')}{' '}
                  <strong className="text-white">{visibleTopics.length}</strong> {t('of', 'dari')}{' '}
                  <strong className="text-[#38bdf8]">{filteredTopics.length}</strong>{' '}
                  {t('topics', 'topik')}
                </span>
                {(selectedCategory !== 'Semua' || searchQuery.trim().length > 0) && (
                  <button
                    type="button"
                    data-sfx="cancel"
                    onClick={handleResetFilters}
                    className="text-[#38bdf8] hover:text-sky-300 font-bold cursor-pointer px-2 py-1 rounded-lg hover:bg-[#2596be]/15"
                  >
                    {t('Reset Filters', 'Reset Filter')}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Responsive Topic Grid Viewport */}
          <div
            ref={scrollContainerRef}
            className="flex-1 overflow-y-auto overscroll-contain px-3 sm:px-6 py-4"
          >
            <div className="w-full min-w-0 max-w-4xl mx-auto pb-12">
              {filteredTopics.length === 0 ? (
                <div className="max-w-md mx-auto my-8 p-7 rounded-3xl bg-[#141824] border border-[#242e44] text-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-slate-800 text-slate-400 mx-auto flex items-center justify-center">
                    <SearchIcon size={22} />
                  </div>
                  <h3 className="text-sm font-black text-white">
                    {t('No Matching Topics Found', 'Tidak Ada Topik yang Cocok')}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {tf("tryChangingYourSearchKeywordOr", "Coba ubah kata kunci pencarian atau pilih kategori lain dari {helpTopicsCount} topik yang tersedia.", { helpTopicsCount: helpTopics.length })}
                  </p>
                  <button
                    type="button"
                    data-sfx="cancel"
                    onClick={handleResetFilters}
                    className="min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold bg-[#2596be] hover:bg-[#38bdf8] text-white transition-colors cursor-pointer"
                  >
                    {tf("showAll", "Tampilkan Semua ({helpTopicsCount})", { helpTopicsCount: helpTopics.length })}
                  </button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {visibleTopics.map((topic, index) => {
                      const isActive = topic.id === activeTopicId;
                      return (
                        <button
                          key={topic.id}
                          type="button"
                          data-sfx="navigation"
                          onClick={() => handleSelectTopic(topic.id)}
                          className={`text-left p-4 rounded-2xl border transition-[background-color,border-color] duration-150 cursor-pointer group flex flex-col justify-between gap-3 min-h-[140px] ${
                            isActive
                              ? 'bg-[#13253a] border-[#38bdf8]'
                              : 'bg-[#101624] hover:bg-[#172033] border-[#242e44] hover:border-[#38bdf8]/60'
                          }`}
                        >
                          <div className="space-y-2.5 w-full">
                            <div className="flex items-center justify-between gap-2 w-full">
                              <div className="flex items-center gap-1.5 min-w-0">
                                <span className="text-[10px] font-black text-slate-400 bg-[#0b1120] border border-[#242e44] px-2 py-0.5 rounded-md shrink-0 tabular-nums">
                                  #{index + 1}
                                </span>
                                <span className="text-[10px] font-bold text-[#38bdf8] bg-[#2596be]/15 border border-[#2596be]/30 px-2 py-0.5 rounded-md truncate">
                                  {translateHelpCategory(topic.category, language)}
                                </span>
                              </div>
                              <div className="flex items-center gap-1 shrink-0">
                                {isActive && (
                                  <span className="text-[10px] font-black text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded-md">
                                    {t('Open', 'Dibuka')}
                                  </span>
                                )}
                                {topic.popular && (
                                  <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-[#38bdf8] bg-[#2596be]/15 border border-[#38bdf8]/30 px-1.5 py-0.5 rounded-md">
                                    <Sparkles className="w-2.5 h-2.5" />
                                    <span>{t('Popular', 'Populer')}</span>
                                  </span>
                                )}
                              </div>
                            </div>

                            <h3
                              className={`text-sm font-bold leading-snug line-clamp-2 ${
                                isActive
                                  ? 'text-[#38bdf8]'
                                  : 'text-white group-hover:text-[#38bdf8]'
                              }`}
                            >
                              {topic.title}
                            </h3>

                            <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                              {topic.summary}
                            </p>
                          </div>

                          <div className="flex items-center justify-between pt-2.5 border-t border-[#242e44]/70 text-[11px] font-semibold text-slate-400 w-full">
                            <span className="inline-flex items-center gap-1.5">
                              <BookOpen className="w-3.5 h-3.5 text-[#38bdf8]" />
                              <span>{tf("steps", "{stepsCount} langkah", { stepsCount: topic.steps.length })}</span>
                            </span>
                            <span className="inline-flex items-center gap-1 text-[#38bdf8] font-bold">
                              <span>{t('Read Guide', 'Baca Panduan')}</span>
                              <ChevronRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {hasMore && (
                    <div ref={sentinelRef} className="pt-6 flex justify-center">
                      <button
                        type="button"
                        data-sfx="regular"
                        onClick={handleLoadMore}
                        className="min-h-[48px] px-6 py-2.5 rounded-2xl bg-[#141824] hover:bg-[#1a2438] border border-[#242e44] hover:border-[#38bdf8]/60 text-xs font-bold text-[#38bdf8] transition-colors cursor-pointer"
                      >
                        {tf("loadMoreRemaining", "Muat Lebih Banyak ({visibleCount} tersisa)", { visibleCount: filteredTopics.length - visibleCount })}
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </AnimatedFullscreenOverlay>
      )}
    </AnimatePresence>
  );
};

export const HelpTopicDrawer = React.memo(HelpTopicDrawerInner);
