import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Check,
  ChevronRight,
  FileText,
  HardDrive,
  MessageSquarePlus,
  ShieldCheck,
  Sliders,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { HelpCenterIcon, SearchIcon } from '../components/icons/KuroIcons';
import { Button } from '../components/common/Button';
import { useWindowedItems } from '../components/common/WindowedList';
import { useDebounce } from '../hooks/useDebounce';
import { useToastStore } from '../store/useToastStore';
import { helpTopics, helpCategories, localizeHelpTopic, HelpTopic } from '../data/helpTopics';
import { HelpTopicDrawer } from '../components/help/HelpTopicDrawer';
import { soundManager } from '../services/soundManager';
import { submitUserFeedback, FeedbackDoc } from '../services/settingsService';
import { enSeed, translateHelpCategory, useT } from '../i18n';

const QUICK_SEARCH_TAGS = [
  { query: 'Danmaku', en: enSeed.ui.helpCenter.quickTags.Danmaku, id: 'Danmaku' },
  { query: 'Subtitle', en: enSeed.ui.helpCenter.quickTags.Subtitle, id: 'Subtitle' },
  { query: '60FPS', en: enSeed.ui.helpCenter.quickTags['60FPS'], id: '60FPS' },
  { query: 'Download', en: enSeed.ui.helpCenter.quickTags.Download, id: 'Download' },
  { query: 'PiP', en: enSeed.ui.helpCenter.quickTags.PiP, id: 'PiP' },
  { query: 'Akun', en: enSeed.ui.helpCenter.quickTags.Akun, id: 'Akun' },
];

const CONTACT_CATEGORY_OPTIONS = [
  { value: 'Akun', labelEn: enSeed.ui.helpCenter.categories.Akun, labelId: 'Akun & Profil', span: 'col-span-2' },
  { value: 'Menonton video', labelEn: enSeed.ui.helpCenter.categories['Menonton video'], labelId: 'Pemutaran & 60FPS', span: 'col-span-2' },
  { value: 'Mengunggah video', labelEn: enSeed.ui.helpCenter.categories['Mengunggah video'], labelId: 'Studio Kreator', span: 'col-span-2' },
  { value: 'Komentar', labelEn: enSeed.ui.helpCenter.categories.Komentar, labelId: 'Komentar & Danmaku', span: 'col-span-3' },
  { value: 'Keamanan & privasi', labelEn: enSeed.ui.helpCenter.categories['Keamanan & privasi'], labelId: 'Keamanan & Privasi', span: 'col-span-3' },
  { value: 'Masalah teknis', labelEn: enSeed.ui.helpCenter.categories['Masalah teknis'], labelId: 'Bug & Teknis', span: 'col-span-3' },
  { value: 'Lainnya', labelEn: enSeed.ui.helpCenter.categories.Lainnya, labelId: 'Lainnya', span: 'col-span-3' },
];

function highlightText(text: string, query: string): React.ReactNode {
  const q = query.trim();
  if (!q) return text;
  const idx = text.toLowerCase().indexOf(q.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="bg-[#38bdf8]/30 text-white rounded px-0.5">{text.slice(idx, idx + q.length)}</mark>
      {text.slice(idx + q.length)}
    </>
  );
}

const HelpCenterPageInner: React.FC = () => {
  const navigate = useNavigate();
  const addToast = useToastStore((s) => s.addToast);
  const { language, t, tf } = useT();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [isTopicDrawerOpen, setIsTopicDrawerOpen] = useState(false);
  const debouncedQuery = useDebounce(searchQuery, 150);

  // Contact Us Form State
  const [contactCategory, setContactCategory] = useState('Masalah teknis');
  const [contactMessage, setContactMessage] = useState('');
  const [screenshotPreview, setScreenshotPreview] = useState<string | null>(null);
  const [isSubmittingContact, setIsSubmittingContact] = useState(false);
  const [submittedTicketRef, setSubmittedTicketRef] = useState<string | null>(null);

  const mountedRef = useRef(true);
  const readerRef = useRef<FileReader | null>(null);
  const contactSectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (readerRef.current && readerRef.current.readyState === FileReader.LOADING) {
        try {
          readerRef.current.abort();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  const categoryCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const topic of helpTopics) {
      map.set(topic.category, (map.get(topic.category) ?? 0) + 1);
    }
    return map;
  }, []);

  // In non-search/all mode: show the 8 popular topics; when category or query active: filter across all help topics
  const displayedTopics: HelpTopic[] = useMemo(() => {
    const query = (debouncedQuery ?? '').toLowerCase().trim();
    if (!query && selectedCategory === 'Semua') {
      return helpTopics
        .filter((topic) => topic.popular)
        .slice(0, 8)
        .map((topic) => localizeHelpTopic(topic, language));
    }
    return helpTopics
      .filter((topic) => {
        if (selectedCategory !== 'Semua' && topic.category !== selectedCategory) return false;
        const localized = localizeHelpTopic(topic, language);
        if (!query) return true;
        const matchTitle =
          (localized.title ?? '').toLowerCase().includes(query) ||
          (topic.title ?? '').toLowerCase().includes(query);
        const matchCategory =
          (topic.category ?? '').toLowerCase().includes(query) ||
          translateHelpCategory(topic.category ?? '', language).toLowerCase().includes(query);
        const matchSummary =
          (localized.summary ?? '').toLowerCase().includes(query) ||
          (topic.summary ?? '').toLowerCase().includes(query);
        const matchSteps = (localized.steps ?? []).some(
          (s) =>
            (s.title ?? '').toLowerCase().includes(query) ||
            (s.description ?? '').toLowerCase().includes(query) ||
            s.keywords?.some((k) => k.toLowerCase().includes(query))
        );
        return matchTitle || matchCategory || matchSummary || matchSteps;
      })
      .map((topic) => localizeHelpTopic(topic, language));
  }, [debouncedQuery, selectedCategory, language]);

  const { visibleItems: visibleTopics, hasMore, sentinelRef } = useWindowedItems(
    displayedTopics,
    12,
    12
  );

  const handleClearSearch = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('Semua');
  }, []);

  const handleOpenTopic = useCallback((id: string) => navigate(`/help/${id}`), [navigate]);

  const handleScreenshotChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      if (file.size > 5 * 1024 * 1024) {
        addToast(t('Maximum screenshot size is 5MB', 'Ukuran screenshot maksimal 5MB'), 'warning');
        return;
      }
      if (readerRef.current && readerRef.current.readyState === FileReader.LOADING) {
        try {
          readerRef.current.abort();
        } catch {
          // ignore
        }
      }
      const reader = new FileReader();
      readerRef.current = reader;
      reader.onload = () => {
        if (!mountedRef.current) return;
        setScreenshotPreview(typeof reader.result === 'string' ? reader.result : null);
        addToast(t('Screenshot attached', 'Screenshot berhasil dilampirkan'), 'success');
      };
      reader.readAsDataURL(file);
    },
    [addToast, t]
  );

  const handleSubmitContact = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (contactMessage.trim().length < 8) {
        addToast(
          t('Please describe your issue (min 8 characters)', 'Mohon tuliskan pesan kendala Anda (min 8 karakter)'),
          'warning'
        );
        return;
      }

      const categoryMap: Record<string, FeedbackDoc['category']> = {
        Akun: 'other',
        'Menonton video': 'playback',
        'Mengunggah video': 'feature',
        Komentar: 'other',
        'Keamanan & privasi': 'safety',
        'Masalah teknis': 'bug',
        Lainnya: 'other',
      };

      setIsSubmittingContact(true);
      const selectedOpt = CONTACT_CATEGORY_OPTIONS.find((opt) => opt.value === contactCategory);
      const localizedSubjectCat = selectedOpt ? t(selectedOpt.labelEn, selectedOpt.labelId) : contactCategory;
      try {
        const saved = await submitUserFeedback({
          category: categoryMap[contactCategory] || 'bug',
          subject: `${t('Help Center', 'Pusat Bantuan')}: ${localizedSubjectCat}`,
          message: contactMessage.trim(),
          screenshotDataUrl: screenshotPreview || undefined,
        });
        if (!mountedRef.current) return;
        setContactMessage('');
        setScreenshotPreview(null);
        setSubmittedTicketRef(saved?.id || `KT-${Date.now().toString(36).toUpperCase()}`);
        soundManager.playConfirm();
        addToast(
          t(
            'Support message saved! The KuroTube support & Admin team can review it.',
            'Pesan bantuan tersimpan! Tim dukungan & Admin KuroTube dapat meninjaunya.'
          ),
          'success'
        );
      } catch (err: any) {
        if (mountedRef.current) {
          addToast(err?.message || t('Failed to send support message.', 'Gagal mengirim pesan bantuan.'), 'error');
        }
      } finally {
        if (mountedRef.current) {
          setIsSubmittingContact(false);
        }
      }
    },
    [contactCategory, contactMessage, screenshotPreview, addToast, t]
  );

  return (
    <div className="w-full min-w-0 bg-[#00040C] text-slate-100 font-['KuroFont',sans-serif] pb-10">
      {/* Top Support Bar (isolated opaque WebView surface) */}
      <header
        className="w-full bg-[#0b1120] border-b border-[#242e44] px-3 sm:px-6 py-3"
        style={{
          position: 'relative',
          zIndex: 1,
          backgroundColor: '#0b1120',
          contain: 'layout paint',
          isolation: 'isolate',
          transform: 'translateZ(0)',
        }}
      >
        <div className="w-full min-w-0 max-w-3xl mx-auto flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <div className="w-9 h-9 rounded-xl bg-[#11263c] border border-[#2596be] text-[#38bdf8] flex items-center justify-center shrink-0">
              <HelpCenterIcon size={18} active={true} />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-extrabold text-white truncate leading-tight">
                {t('KuroTube Help Center', 'Pusat Bantuan KuroTube')}
              </h1>
            </div>
          </div>
        </div>
      </header>

      <div className="w-full min-w-0 max-w-3xl mx-auto px-3 sm:px-6 pt-4 flex flex-col gap-5 bg-[#00040C]">
        {/* Hero Search Box */}
        <section
          className="rounded-3xl bg-[#0e1628] border border-[#223250] p-4 sm:p-7 text-center flex flex-col gap-4"
          style={{
            position: 'relative',
            zIndex: 2,
            backgroundColor: '#0e1628',
            contain: 'layout paint',
            isolation: 'isolate',
            transform: 'translateZ(0)',
          }}
        >
          <div className="max-w-xl mx-auto space-y-2">
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              {t('How can we help?', 'Ada yang bisa kami bantu?')}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              {t(
                'Find guides for 60FPS playback, danmaku, captions, account settings, and offline storage.',
                'Cari panduan seputar pemutaran 60FPS, danmaku, takarir, akun, hingga penyimpanan offline.'
              )}
            </p>
          </div>

          {/* Search Bar */}
          <div className="w-full max-w-xl mx-auto relative flex items-center">
            <div className="absolute left-3.5 text-slate-400 pointer-events-none">
              <SearchIcon size={18} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('Search topics (danmaku, subtitles, PiP)...', 'Cari topik (danmaku, subtitle, PiP)...')}
              aria-label={t('Search help topics', 'Cari topik bantuan')}
              className="w-full min-h-[46px] bg-[#080d18] border border-[#243452] hover:border-[#2596be] focus:border-[#38bdf8] rounded-2xl py-2.5 pl-10 pr-10 text-xs sm:text-sm text-white placeholder-slate-500 outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                data-sfx="cancel"
                onClick={handleClearSearch}
                className="absolute right-2 w-8 h-8 rounded-xl text-slate-400 hover:text-white hover:bg-[#1a243b] flex items-center justify-center cursor-pointer"
                aria-label={t('Clear search', 'Bersihkan pencarian')}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick Trending Keywords */}
          <div className="flex flex-col gap-2 pt-0.5">
            <div className="text-[11px] font-semibold text-slate-400">
              {t('Popular searches:', 'Pencarian populer:')}
            </div>
            <div className="grid grid-cols-3 gap-1.5 w-full max-w-sm mx-auto sm:max-w-none sm:flex sm:flex-wrap sm:items-center sm:justify-center">
              {QUICK_SEARCH_TAGS.map((tag) => (
                <button
                  key={tag.query}
                  type="button"
                  onClick={() => setSearchQuery(t(tag.en, tag.id))}
                  className="min-h-[34px] px-3 py-1 rounded-full bg-[#090f1d] hover:bg-[#12273f] border border-[#24324d] hover:border-[#38bdf8] text-[11px] font-semibold text-slate-300 hover:text-[#38bdf8] cursor-pointer"
                >
                  {t(tag.en, tag.id)}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Self-Service Quick Tools Grid */}
        <section
          className="flex flex-col gap-3 bg-[#00040C]"
          style={{
            position: 'relative',
            zIndex: 3,
            backgroundColor: '#00040C',
            contain: 'layout paint',
            isolation: 'isolate',
            transform: 'translateZ(0)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-1.5 px-0.5 bg-[#00040C]">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" aria-hidden="true" />
              <span>{t('Quick Self-Service', 'Layanan Mandiri Cepat')}</span>
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 items-stretch bg-[#00040C]">
            <button
              type="button"
              data-sfx="navigation"
              onClick={() => navigate('/settings/playback')}
              className="flex flex-col justify-between text-left rounded-2xl border border-[#1f2b44] bg-[#0d1424] hover:bg-[#121c33] hover:border-[#38bdf8] p-3.5 gap-2.5 cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-[#10253c] border border-[#2596be] text-[#38bdf8] flex items-center justify-center shrink-0">
                <Sliders className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="space-y-0.5 min-w-0">
                <div className="text-xs font-bold text-white leading-snug">{t('Player & Audio', 'Pemutar & Audio')}</div>
                <div className="text-[11px] text-slate-400 leading-snug">{t('Configure PiP, captions & danmaku', 'Atur PiP, takarir & danmaku')}</div>
              </div>
            </button>

            <button
              type="button"
              data-sfx="navigation"
              onClick={() => navigate('/settings/downloads')}
              className="flex flex-col justify-between text-left rounded-2xl border border-[#1f2b44] bg-[#0d1424] hover:bg-[#121c33] hover:border-[#38bdf8] p-3.5 gap-2.5 cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-[#0e2a24] border border-emerald-500 text-emerald-400 flex items-center justify-center shrink-0">
                <HardDrive className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="space-y-0.5 min-w-0">
                <div className="text-xs font-bold text-white leading-snug">{t('Offline Downloads', 'Unduhan Offline')}</div>
                <div className="text-[11px] text-slate-400 leading-snug">{t('Manage cache & resolution', 'Kelola cache & resolusi')}</div>
              </div>
            </button>

            <button
              type="button"
              data-sfx="navigation"
              onClick={() => navigate('/settings/adv-security')}
              className="flex flex-col justify-between text-left rounded-2xl border border-[#1f2b44] bg-[#0d1424] hover:bg-[#121c33] hover:border-[#38bdf8] p-3.5 gap-2.5 cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-[#2a200d] border border-amber-500 text-amber-400 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="space-y-0.5 min-w-0">
                <div className="text-xs font-bold text-white leading-snug">{t('Account Security', 'Keamanan Akun')}</div>
                <div className="text-[11px] text-slate-400 leading-snug">{t('Active sessions, 2FA & privacy', 'Sesi aktif, 2FA & privasi')}</div>
              </div>
            </button>

            <button
              type="button"
              data-sfx="navigation"
              onClick={() => contactSectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="flex flex-col justify-between text-left rounded-2xl border border-[#1f2b44] bg-[#0d1424] hover:bg-[#121c33] hover:border-[#38bdf8] p-3.5 gap-2.5 cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-[#10253c] border border-[#38bdf8] text-[#38bdf8] flex items-center justify-center shrink-0">
                <MessageSquarePlus className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="space-y-0.5 min-w-0">
                <div className="text-xs font-bold text-white leading-snug">{t('Report an Issue', 'Lapor Kendala')}</div>
                <div className="text-[11px] text-slate-400 leading-snug">{t('Send ticket & screenshots', 'Kirim tiket & tangkapan layar')}</div>
              </div>
            </button>
          </div>
        </section>

        {/* Category Pills across all 18 Help Categories */}
        <section
          className="flex flex-col gap-2.5 bg-[#00040C]"
          style={{
            position: 'relative',
            zIndex: 4,
            backgroundColor: '#00040C',
            contain: 'layout paint',
            isolation: 'isolate',
            transform: 'translateZ(0)',
          }}
        >
          <div className="flex items-center justify-between gap-2 px-0.5 bg-[#00040C]">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-200">
              {t('Guide Categories', 'Kategori Panduan')}
            </h3>
          </div>
          <div
            className="flex items-center gap-2 flex-nowrap overflow-x-auto no-scrollbar bg-[#00040C] py-0.5"
            role="tablist"
            aria-label={t('Help Categories', 'Kategori Bantuan')}
          >
            {['Semua', ...helpCategories].map((cat) => {
              const count = cat === 'Semua' ? helpTopics.length : (categoryCounts.get(cat) ?? 0);
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap border cursor-pointer inline-flex items-center gap-2 ${
                    active
                      ? 'bg-[#2596be] text-white border-[#38bdf8]'
                      : 'bg-[#0d1424] text-slate-300 border-[#1f2b44] hover:border-[#38bdf8] hover:text-white'
                  }`}
                >
                  <span>{translateHelpCategory(cat, language)}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] font-black tabular-nums ${
                      active ? 'bg-[#0b3f57] text-white' : 'bg-[#070b14] text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Topics Section (8 Popular in Non-Search mode, all unique topics in Search & Topic Drawer) */}
        <section
          className="flex flex-col gap-3.5 bg-[#00040C]"
          style={{
            position: 'relative',
            zIndex: 5,
            backgroundColor: '#00040C',
            contain: 'layout paint',
            isolation: 'isolate',
            transform: 'translateZ(0)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#1f2b44] bg-[#00040C]">
            <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#38bdf8]" />
              <span>
                {debouncedQuery
                  ? t('Help Topic Search Results', 'Hasil Pencarian Topik Bantuan')
                  : selectedCategory !== 'Semua'
                    ? translateHelpCategory(selectedCategory, language)
                    : t('Popular Topics', 'Topik Populer')}
              </span>
            </h3>
          </div>

          {displayedTopics.length === 0 ? (
            <div className="p-8 rounded-3xl bg-[#141824] border border-[#242e44] text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-800 text-slate-400 mx-auto flex items-center justify-center">
                <SearchIcon size={24} />
              </div>
              <h4 className="text-sm font-bold text-white">{t('Topic Not Found', 'Topik Tidak Ditemukan')}</h4>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                {tf("noTopicsMatchedTryAnotherKeyword", "Tidak ada topik yang cocok dengan \"{searchQuery}\". Coba kata kunci lain, jelajahi semua panduan, atau gunakan formulir kontak di bawah.", { searchQuery })}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  data-sfx="cancel"
                  onClick={handleClearSearch}
                  className="min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold bg-[#2596be]/20 text-[#38bdf8] border border-[#2596be]/40 hover:bg-[#2596be]/30 transition-colors cursor-pointer"
                >
                  {t('Show 8 Popular Topics', 'Tampilkan 8 Topik Populer')}
                </button>
                <button
                  type="button"
                  data-sfx="confirm"
                  onClick={() => setIsTopicDrawerOpen(true)}
                  className="min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold bg-[#1a2030] text-slate-200 border border-[#242e44] hover:border-[#2596be]/60 hover:text-[#38bdf8] transition-colors cursor-pointer"
                >
                  {tf("browseAllTopics", "Jelajahi Semua Topik ({helpTopicsCount})", { helpTopicsCount: helpTopics.length })}
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-stretch bg-[#00040C]">
                {visibleTopics.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    data-sfx="navigation"
                    onClick={() => handleOpenTopic(topic.id)}
                    className="w-full text-left p-4 sm:p-5 rounded-2xl bg-[#0d1424] hover:bg-[#121c33] border border-[#1f2b44] hover:border-[#38bdf8] cursor-pointer group flex flex-col justify-between gap-3 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold text-[#38bdf8] bg-[#10253c] border border-[#2596be] px-2 py-0.5 rounded-md uppercase tracking-wider truncate">
                          {translateHelpCategory(topic.category, language)}
                        </span>
                        {topic.popular && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#38bdf8] bg-[#10253c] border border-[#38bdf8] px-1.5 py-0.5 rounded-md shrink-0">
                            <Star className="w-2.5 h-2.5 fill-current shrink-0" />
                            <span>{t('Popular', 'Populer')}</span>
                          </span>
                        )}
                      </div>

                      <h4 className="text-xs sm:text-sm font-bold text-slate-100 group-hover:text-[#38bdf8] line-clamp-2 leading-snug">
                        {highlightText(topic.title, debouncedQuery)}
                      </h4>

                      <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                        {highlightText(topic.summary, debouncedQuery)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2.5 border-t border-[#1f2b44] font-medium w-full">
                      <span className="inline-flex items-center gap-1.5 group-hover:text-slate-200">
                        <BookOpen className="w-3.5 h-3.5 text-[#38bdf8]" aria-hidden="true" />
                        <span>{tf("steps", "{stepsCount} langkah", { stepsCount: topic.steps.length })}</span>
                      </span>
                      <div className="flex items-center gap-1 text-[#38bdf8] font-bold">
                        <span>{t('View Guide', 'Solusi')}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              {hasMore && (
                <div ref={sentinelRef} className="h-8 flex items-center justify-center text-xs text-slate-500 bg-[#00040C]">
                  {t('Loading more topics...', 'Memuat topik lainnya...')}
                </div>
              )}

              {!debouncedQuery && selectedCategory === 'Semua' && (
                <button
                  type="button"
                  data-sfx="confirm"
                  onClick={() => setIsTopicDrawerOpen(true)}
                  className="w-full p-4 sm:p-5 rounded-2xl bg-[#111c32] hover:bg-[#162440] border border-[#223250] hover:border-[#38bdf8] flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer group"
                >
                  <div className="text-left space-y-1">
                    <div className="text-sm font-extrabold text-white group-hover:text-[#38bdf8]">
                      {tf("browseAllKurotubeHelpGuides", "Jelajahi Semua {helpTopicsCount} Topik Panduan KuroTube", { helpTopicsCount: helpTopics.length })}
                    </div>
                    <div className="text-xs text-slate-400">
                      {tf("exploreFullscreenDirectoryWithCategoryFilters", "Telusuri tampilan layar penuh dengan filter {helpCategoriesCount} kategori dan pencarian instan", { helpCategoriesCount: helpCategories.length })}
                    </div>
                  </div>
                  <span className="w-full sm:w-auto justify-center shrink-0 min-h-[42px] inline-flex items-center px-4 py-2 rounded-xl bg-[#2596be] group-hover:bg-[#38bdf8] text-white text-xs font-bold">
                    {t('Open Topic Explorer', 'Buka Penjelajah Topik')}
                  </span>
                </button>
              )}
            </>
          )}
        </section>

        {/* "Hubungi Kami" (Contact Us) Section with Feedback Form */}
        <section
          ref={contactSectionRef}
          id="help-contact-form"
          className="rounded-3xl bg-[#0d1424] border border-[#1f2b44] p-4 sm:p-6 space-y-4"
          style={{
            position: 'relative',
            zIndex: 6,
            backgroundColor: '#0d1424',
            contain: 'layout paint',
            isolation: 'isolate',
            transform: 'translateZ(0)',
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div className="space-y-1">
              <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <MessageSquarePlus className="w-5 h-5 text-[#38bdf8]" aria-hidden="true" />
                <span>{t('Contact Us', 'Hubungi Kami')}</span>
              </h3>
              <p className="text-xs text-slate-400">
                {t(
                  'Still need help? Send an issue report to the official KuroTube support team.',
                  'Belum menemukan jawaban? Kirimkan pesan laporan kendala kepada tim dukungan resmi KuroTube.'
                )}
              </p>
            </div>
            <Link
              to="/settings/help-and-policy"
              className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl bg-[#090f1d] border border-[#1f2b44] hover:border-[#38bdf8]/60 text-xs font-semibold text-[#38bdf8]"
            >
              <span>{t('Help Settings', 'Pengaturan Bantuan')}</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {submittedTicketRef && (
            <div
              role="status"
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3.5 py-2.5 text-xs text-emerald-200"
            >
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>{tf("reportSavedRefThankYou", "Laporan tersimpan (Ref: {submittedTicketRef}). Terima kasih!", { submittedTicketRef })}</span>
              </div>
              <button
                type="button"
                onClick={() => setSubmittedTicketRef(null)}
                className="text-[11px] font-bold underline cursor-pointer"
              >
                {t('Close', 'Tutup')}
              </button>
            </div>
          )}

          <form onSubmit={handleSubmitContact} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                {t('Issue Category:', 'Kategori Kendala:')}
              </label>
              <div className="grid grid-cols-6 gap-2">
                {CONTACT_CATEGORY_OPTIONS.map((opt) => {
                  const active = contactCategory === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setContactCategory(opt.value)}
                      className={`${opt.span} w-full min-h-[38px] px-2 sm:px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold border transition-colors cursor-pointer flex items-center justify-center text-center leading-tight ${
                        active
                          ? 'bg-[#2596be] text-white border-[#38bdf8]'
                          : 'bg-[#0e121a] text-slate-300 border-[#242e44] hover:border-[#38bdf8]/60'
                      }`}
                    >
                      {t(opt.labelEn, opt.labelId)}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">
                {t('Issue Description:', 'Deskripsi Kendala:')}
              </label>
              <textarea
                rows={4}
                value={contactMessage}
                onChange={(e) => setContactMessage(e.target.value)}
                placeholder={t(
                  'Describe your issue in detail, including when it occurred or any error messages...',
                  'Jelaskan kendala Anda secara rinci, termasuk waktu kejadian atau pesan error yang muncul...'
                )}
                className="w-full bg-[#0e121a] border border-[#242e44] rounded-xl p-3.5 text-xs sm:text-sm text-white placeholder-slate-500 outline-none focus:border-[#38bdf8] resize-y"
              />
            </div>

            {/* Optional Screenshot Upload */}
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">
                {t('Screenshot Attachment (Optional):', 'Lampiran Screenshot (Opsional):')}
              </label>

              {screenshotPreview ? (
                <div className="relative inline-block rounded-xl border border-[#242e44] max-w-xs">
                  <img
                    src={screenshotPreview}
                    alt={t('Screenshot Preview', 'Pratinjau Screenshot')}
                    loading="eager"
                    decoding="sync"
                    className="max-h-40 w-auto object-cover rounded-xl"
                  />
                  <button
                    type="button"
                    data-sfx="cancel"
                    onClick={() => setScreenshotPreview(null)}
                    className="absolute top-2 right-2 p-1 rounded-full bg-black/80 text-white hover:bg-red-500 transition-colors"
                    aria-label={t('Remove screenshot', 'Hapus tangkapan layar')}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <label data-sfx="confirm" className="flex flex-col items-center justify-center p-4 rounded-xl border border-dashed border-[#243452] hover:border-[#2596be] bg-[#090f1d] cursor-pointer transition-colors text-center group">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-slate-400 group-hover:text-[#38bdf8] transition-colors mb-1"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                  <span className="text-xs text-slate-300 group-hover:text-white font-medium">
                    {t('Click to upload screenshot', 'Klik untuk unggah screenshot')}
                  </span>
                  <span className="text-[10px] text-slate-500">
                    {t('PNG, JPG up to 5MB', 'PNG, JPG hingga 5MB')}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleScreenshotChange}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            <Button
              type="submit"
              variant="primary"
              size="md"
              data-sfx="none"
              disabled={isSubmittingContact}
              className="w-full justify-center !h-11"
            >
              {isSubmittingContact ? (
                <span>{t('Sending Report...', 'Mengirim Laporan...')}</span>
              ) : (
                <span>{t('Send Help Message', 'Kirim Pesan Bantuan')}</span>
              )}
            </Button>
          </form>
        </section>

        {/* Policy & Legal Hub Footer */}
        <footer
          className="rounded-2xl border border-[#1f2b44] bg-[#0d1424] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          style={{
            position: 'relative',
            zIndex: 7,
            backgroundColor: '#0d1424',
            contain: 'layout paint',
            isolation: 'isolate',
            transform: 'translateZ(0)',
          }}
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
            <FileText className="w-4 h-4 text-[#38bdf8] shrink-0" aria-hidden="true" />
            <span>{t('Official Policy & Legal Documents', 'Dokumen Kebijakan & Legal Resmi')}</span>
          </div>
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full sm:w-auto">
            <Link
              to="/privacy"
              className="min-h-[40px] w-full sm:w-auto inline-flex items-center justify-center text-center px-3.5 py-2 rounded-xl bg-[#090f1d] border border-[#1f2b44] hover:border-[#38bdf8] text-xs font-semibold text-slate-200"
            >
              {t('Privacy Policy', 'Kebijakan Privasi')}
            </Link>
            <Link
              to="/terms"
              className="min-h-[40px] w-full sm:w-auto inline-flex items-center justify-center text-center px-3.5 py-2 rounded-xl bg-[#090f1d] border border-[#1f2b44] hover:border-[#38bdf8] text-xs font-semibold text-slate-200"
            >
              {t('Terms of Service', 'Ketentuan Layanan')}
            </Link>
            <Link
              to="/guidelines"
              className="col-span-2 sm:col-span-1 min-h-[40px] w-full sm:w-auto inline-flex items-center justify-center text-center px-3.5 py-2 rounded-xl bg-[#090f1d] border border-[#1f2b44] hover:border-[#38bdf8] text-xs font-semibold text-slate-200"
            >
              {t('Community Guidelines', 'Pedoman Komunitas')}
            </Link>
          </div>
        </footer>
      </div>

      <HelpTopicDrawer
        isOpen={isTopicDrawerOpen}
        onClose={() => setIsTopicDrawerOpen(false)}
      />
    </div>
  );
};

export const HelpCenterPage = React.memo(HelpCenterPageInner);
