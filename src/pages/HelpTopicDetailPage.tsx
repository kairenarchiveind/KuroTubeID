import React, { useState, useMemo, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Copy,
  Sliders,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import { helpTopics, localizeHelpTopic, HelpTopic } from '../data/helpTopics';
import { HelpCenterIcon } from '../components/icons/KuroIcons';
import { Badge } from '../components/common/Displays';
import { useToastStore } from '../store/useToastStore';
import { HelpTopicDrawer } from '../components/help/HelpTopicDrawer';
import { enSeed, getLocaleUi, translateHelpCategory, useT, type LocaleBundle } from '../i18n';

const HELPFUL_VOTES_KEY = 'kurotube_help_helpful_v1';

const CATEGORY_SETTINGS_MAP: Record<
  string,
  { path: string; uiKey: keyof LocaleBundle['ui']['helpCenter']['topicSettingsMap']; labelEn: string; labelId: string }
> = {
  'Pemutaran Video': { path: '/settings/playback', uiKey: 'Video Playback', labelEn: enSeed.ui.helpCenter.topicSettingsMap['Video Playback'], labelId: 'Pengaturan Pemutaran' },
  'Aksesibilitas & Tampilan': { path: '/settings/accessibility', uiKey: 'Accessibility & Display', labelEn: enSeed.ui.helpCenter.topicSettingsMap['Accessibility & Display'], labelId: 'Pengaturan Aksesibilitas' },
  'Koleksi & Offline': { path: '/settings/downloads', uiKey: 'Library & Offline', labelEn: enSeed.ui.helpCenter.topicSettingsMap['Library & Offline'], labelId: 'Pengaturan Unduhan' },
  'Notifikasi & Ringkasan': { path: '/settings/notification', uiKey: 'Notifications & Digest', labelEn: enSeed.ui.helpCenter.topicSettingsMap['Notifications & Digest'], labelId: 'Pengaturan Notifikasi' },
  'Keamanan & Privasi': { path: '/settings/adv-security', uiKey: 'Security & Privacy', labelEn: enSeed.ui.helpCenter.topicSettingsMap['Security & Privacy'], labelId: 'Keamanan & Privasi' },
  'Anti-Pelecehan & Keselamatan': { path: '/settings/message-settings', uiKey: 'Anti-Harassment & Safety', labelEn: enSeed.ui.helpCenter.topicSettingsMap['Anti-Harassment & Safety'], labelId: 'Keamanan Komentar' },
  'Manajemen Waktu & Kesejahteraan': { path: '/wellbeing', uiKey: 'Time Management & Wellbeing', labelEn: enSeed.ui.helpCenter.topicSettingsMap['Time Management & Wellbeing'], labelId: 'Kesejahteraan Digital' },
  'Interaksi & Komunitas': { path: '/settings/message-settings', uiKey: 'Interaction & Community', labelEn: enSeed.ui.helpCenter.topicSettingsMap['Interaction & Community'], labelId: 'Pengaturan Interaksi' },
  'Akun & Profil': { path: '/settings/adv-account', uiKey: 'Account & Profile', labelEn: enSeed.ui.helpCenter.topicSettingsMap['Account & Profile'], labelId: 'Pengaturan Akun' },
  'Langganan & Feed': { path: '/settings/playback', uiKey: 'Subscriptions & Feed', labelEn: enSeed.ui.helpCenter.topicSettingsMap['Subscriptions & Feed'], labelId: 'Pengaturan Feed' },
  'Studio Kreator': { path: '/studio', uiKey: 'Creator Studio', labelEn: enSeed.ui.helpCenter.topicSettingsMap['Creator Studio'], labelId: 'Buka Studio Kreator' },
  KuroShorts: { path: '/shorts', uiKey: 'KuroShorts', labelEn: enSeed.ui.helpCenter.topicSettingsMap.KuroShorts, labelId: 'Buka KuroShorts' },
  'Bantuan Teknis': { path: '/settings/help-and-policy', uiKey: 'Technical Support', labelEn: enSeed.ui.helpCenter.topicSettingsMap['Technical Support'], labelId: 'Bantuan & Diagnostik' },
};

function readHelpfulVotes(): Record<string, 'yes' | 'no'> {
  try {
    const raw = localStorage.getItem(HELPFUL_VOTES_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

const HelpTopicDetailPageInner: React.FC = () => {
  const { topicId } = useParams<{ topicId: string }>();
  const navigate = useNavigate();
  const addToast = useToastStore((s) => s.addToast);
  const { language, t, tf } = useT();
  const [feedback, setFeedback] = useState<'yes' | 'no' | null>(() =>
    topicId ? readHelpfulVotes()[topicId] || null : null
  );
  const [collapsedSteps, setCollapsedSteps] = useState<Record<number, boolean>>({});
  const [isTopicDrawerOpen, setIsTopicDrawerOpen] = useState(false);
  const [copiedSteps, setCopiedSteps] = useState(false);

  const rawTopic: HelpTopic | undefined = useMemo(
    () => helpTopics.find((item) => item.id === topicId),
    [topicId]
  );

  const topic: HelpTopic | undefined = useMemo(
    () => (rawTopic ? localizeHelpTopic(rawTopic, language) : undefined),
    [rawTopic, language]
  );

  const relatedTopics = useMemo(() => {
    if (!rawTopic) return [];
    return helpTopics
      .filter((item) => item.category === rawTopic.category && item.id !== rawTopic.id)
      .slice(0, 4)
      .map((item) => localizeHelpTopic(item, language));
  }, [rawTopic, language]);

  const settingsShortcut = topic ? CATEGORY_SETTINGS_MAP[topic.category] : undefined;

  const allCollapsed = useMemo(() => {
    if (!topic || !topic.steps.length) return false;
    return topic.steps.every((s) => Boolean(collapsedSteps[s.step]));
  }, [topic, collapsedSteps]);

  const handleToggleAllSteps = useCallback(() => {
    if (!topic) return;
    const nextState: Record<number, boolean> = {};
    const collapseAll = !allCollapsed;
    for (const s of topic.steps) {
      nextState[s.step] = collapseAll;
    }
    setCollapsedSteps(nextState);
  }, [topic, allCollapsed]);

  const handleCopyChecklist = useCallback(async () => {
    if (!topic) return;
    const text = [
      topic.title,
      `${t('Category', 'Kategori')}: ${translateHelpCategory(topic.category, language)}`,
      '',
      ...topic.steps.map((s) => `${s.step}. ${s.title}: ${s.description}`),
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSteps(true);
      addToast(t('Guide steps copied to clipboard.', 'Panduan langkah berhasil disalin ke papan klip.'), 'success');
      window.setTimeout(() => setCopiedSteps(false), 2000);
    } catch {
      addToast(t('Unable to copy guide right now.', 'Tidak dapat menyalin panduan saat ini.'), 'error');
    }
  }, [topic, addToast, language, t]);

  const handleBackToHelp = useCallback(() => navigate('/help'), [navigate]);

  const handleFeedback = useCallback(
    (isHelpful: boolean) => {
      const val: 'yes' | 'no' = isHelpful ? 'yes' : 'no';
      setFeedback(val);
      if (topicId) {
        try {
          const all = readHelpfulVotes();
          all[topicId] = val;
          localStorage.setItem(HELPFUL_VOTES_KEY, JSON.stringify(all));
        } catch {}
      }
      addToast(
        isHelpful
          ? t('Thank you for your feedback! Our team continues improving our guides.', 'Terima kasih atas tanggapan Anda! Tim kami terus meningkatkan kualitas panduan.')
          : t('Your feedback has been noted to improve this guide.', 'Masukan Anda kami catat untuk penyempurnaan panduan ini.'),
        'info'
      );
    },
    [addToast, topicId, t]
  );

  if (!topic) {
    return (
      <div className="w-full min-h-[calc(100vh-4rem)] bg-[#00040C] text-slate-100 font-['KuroFont',sans-serif] p-6 flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-slate-800 text-slate-400 flex items-center justify-center">
          <HelpCenterIcon size={32} />
        </div>
        <h2 className="text-xl font-bold text-white">{t('Topic Not Found', 'Topik Tidak Ditemukan')}</h2>
        <p className="text-xs sm:text-sm text-slate-400 max-w-md">
          {t('The help topic you are looking for may have been updated or moved.', 'Topik bantuan yang Anda cari mungkin telah diperbarui atau dipindahkan.')}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            data-sfx="navigation"
            onClick={handleBackToHelp}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-[#2596be] text-white font-bold text-xs hover:bg-[#38bdf8] transition-colors cursor-pointer"
          >
            {t('Back to Help Center', 'Kembali ke Pusat Bantuan')}
          </button>
          <button
            type="button"
            data-sfx="confirm"
            onClick={() => setIsTopicDrawerOpen(true)}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-[#1a2030] border border-[#242e44] hover:border-[#2596be]/60 text-[#38bdf8] font-bold text-xs transition-colors cursor-pointer"
          >
            {tf("browseAllTopics", "Jelajahi Semua Topik ({helpTopicsCount})", { helpTopicsCount: helpTopics.length })}
          </button>
        </div>

        <HelpTopicDrawer
          isOpen={isTopicDrawerOpen}
          onClose={() => setIsTopicDrawerOpen(false)}
          activeTopicId={topicId}
        />
      </div>
    );
  }

  return (
    <div className="w-full min-w-0 bg-[#00040C] text-slate-100 font-['KuroFont',sans-serif] pb-10">
      {/* Top Header */}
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
        <div className="w-full min-w-0 max-w-3xl mx-auto flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              data-sfx="navigation"
              onClick={handleBackToHelp}
              className="w-10 h-10 rounded-xl text-slate-400 hover:text-white hover:bg-[#1a243b] border border-[#242e44] flex items-center justify-center shrink-0 cursor-pointer"
              aria-label={t('Back to Help Center', 'Kembali ke Pusat Bantuan')}
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#11263c] border border-[#2596be] text-[#38bdf8] flex items-center justify-center shrink-0">
                <HelpCenterIcon size={18} active={true} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h1 className="text-sm sm:text-base font-bold text-white leading-tight truncate">
                    {t('Help Center', 'Pusat Bantuan')}
                  </h1>
                  <Badge variant="ocean" size="sm">
                    {t('Official Guide', 'Panduan Resmi')}
                  </Badge>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-slate-400 truncate">
                  <Link to="/help" className="hover:text-[#38bdf8]">
                    {t('Help', 'Bantuan')}
                  </Link>
                  <ChevronRight className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span className="truncate text-slate-300">{translateHelpCategory(topic.category, language)}</span>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            data-sfx="confirm"
            onClick={() => setIsTopicDrawerOpen(true)}
            className="flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-xl bg-[#11263c] hover:bg-[#173350] border border-[#2596be] text-[#38bdf8] text-xs font-bold cursor-pointer shrink-0"
            aria-label={t('Open Help Topic Explorer', 'Buka Penjelajah Topik Bantuan')}
          >
            <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{t('All Topics', 'Semua Topik')}</span>
            <span className="sm:hidden">{t('Topics', 'Topik')}</span>
            <span className="px-1.5 py-0.5 rounded-md bg-[#2596be] text-[10px] font-black text-[#00040C] tabular-nums">
              {helpTopics.length}
            </span>
          </button>
        </div>
      </header>

      {/* Main Document Content */}
      <div className="w-full min-w-0 max-w-3xl mx-auto px-3 sm:px-6 pt-4 space-y-5 bg-[#00040C]">
        <article
          className="rounded-3xl bg-[#0d1424] border border-[#1f2b44] p-4 sm:p-7 space-y-5"
          style={{
            position: 'relative',
            zIndex: 2,
            backgroundColor: '#0d1424',
            contain: 'layout paint',
            isolation: 'isolate',
            transform: 'translateZ(0)',
          }}
        >
          {/* Topic Title + Action Toolbar */}
          <div className="space-y-3 border-b border-[#242e44]/70 pb-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold text-[#38bdf8] bg-[#2596be]/15 border border-[#2596be]/30 px-2.5 py-1 rounded-lg uppercase tracking-wider">
                  {translateHelpCategory(topic.category, language)}
                </span>
                <span className="text-[11px] font-semibold text-slate-400 bg-[#0e121a] border border-[#242e44] px-2.5 py-1 rounded-lg">
                  {tf("guideSteps", "{stepsCount} langkah panduan", { stepsCount: topic.steps.length })}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {settingsShortcut && (
                  <button
                    type="button"
                    data-sfx="navigation"
                    onClick={() => navigate(settingsShortcut.path)}
                    className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#2596be] hover:bg-[#38bdf8] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Sliders className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {getLocaleUi(language).helpCenter.topicSettingsMap[settingsShortcut.uiKey] ||
                        t(settingsShortcut.labelEn, settingsShortcut.labelId)}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => void handleCopyChecklist()}
                  className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#0e121a] hover:border-[#38bdf8]/60 border border-[#242e44] text-slate-200 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedSteps ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[#38bdf8]" aria-hidden="true" />
                  )}
                  <span>{copiedSteps ? t('Copied', 'Tersalin') : t('Copy Steps', 'Salin Langkah')}</span>
                </button>
              </div>
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-white leading-snug tracking-tight font-['KuroFont']">
              {topic.title}
            </h2>
          </div>

          {/* Executive Summary */}
          <section className="space-y-2 bg-[#090f1d] p-4 sm:p-5 rounded-2xl border border-[#1f2b44]">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#38bdf8]" />
              <span>{t('Guide Summary', 'Ringkasan Panduan')}</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {topic.summary}
            </p>
          </section>

          {/* Prerequisites */}
          {topic.prerequisites && (
            <section className="space-y-2 bg-[#161b29] p-4 sm:p-5 rounded-2xl border border-amber-500/40">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <span>{t('Prerequisites & Requirements', 'Prasyarat & Ketentuan Awal')}</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {topic.prerequisites}
              </p>
            </section>
          )}

          {/* Step-by-Step Procedure */}
          <section className="space-y-4 pt-1">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-[#242e44]/60">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#38bdf8]" />
                <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">
                  {t('Step-by-Step Procedure', 'Prosedur Langkah-demi-Langkah')}
                </h3>
              </div>

              <button
                type="button"
                onClick={handleToggleAllSteps}
                className="text-xs font-bold text-[#38bdf8] hover:underline cursor-pointer"
              >
                {allCollapsed
                  ? t('Expand All Steps', 'Buka Semua Langkah')
                  : t('Collapse All Steps', 'Ringkas Semua Langkah')}
              </button>
            </div>

            <div className="space-y-3">
              {(topic.steps ?? []).map((s) => {
                const isExpanded = !collapsedSteps[s.step];
                return (
                  <div
                    key={s.step}
                    className="kuro-row-item rounded-2xl bg-[#090f1d] border border-[#1f2b44] transition-colors hover:border-[#2596be]/60"
                  >
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setCollapsedSteps((prev) => ({ ...prev, [s.step]: !prev[s.step] }))
                      }
                      className="w-full min-h-[48px] p-4 sm:p-5 flex items-center justify-between gap-3 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-7 h-7 rounded-xl bg-[#2596be] text-white font-black text-xs flex items-center justify-center shrink-0">
                          {s.step}
                        </span>
                        <h4 className="text-xs sm:text-sm font-bold text-white leading-tight">
                          {tf("step", "Langkah {step}: {title}", { step: s.step, title: s.title })}
                        </h4>
                      </div>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-[#38bdf8] shrink-0" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                      )}
                    </button>

                    {isExpanded && (
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed px-4 sm:px-5 pb-4 sm:pb-5 pl-14 sm:pl-15">
                        {s.description}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Official Notes */}
          {topic.notes && (
            <section className="space-y-2 bg-[#121c2c] p-4 sm:p-5 rounded-2xl border border-[#2596be]/40">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#38bdf8] flex items-center gap-2">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                <span>{t('Official Notes & KuroTeam Tips', 'Catatan Resmi & Saran KuroTeam')}</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {topic.notes}
              </p>
            </section>
          )}

          {/* Related Topics in Same Category */}
          {relatedTopics.length > 0 && (
            <section className="space-y-3 pt-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                {tf("relatedTopicsIn", "Topik Terkait di {value1}", { value1: translateHelpCategory(topic.category, language) })}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {relatedTopics.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    data-sfx="navigation"
                    onClick={() => navigate(`/help/${rel.id}`)}
                    className="text-left p-3.5 rounded-xl border border-[#242e44] bg-[#0e121a] hover:border-[#38bdf8]/60 transition-colors cursor-pointer flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-100 line-clamp-1">{rel.title}</div>
                      <div className="text-[11px] text-slate-400">{tf("steps", "{stepsCount} langkah", { stepsCount: rel.steps.length })}</div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#38bdf8] shrink-0" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Helpful Feedback Box */}
          <div className="pt-4 border-t border-[#1f2b44] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs bg-[#090f1d] p-4 rounded-2xl">
            <span className="text-slate-300 font-medium text-center sm:text-left">
              {t('Did this official guide help resolve your issue?', 'Apakah panduan resmi ini membantu memecahkan kendala Anda?')}
            </span>

            {feedback ? (
              <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>{t('Thank you for your feedback!', 'Terima kasih atas tanggapan Anda!')}</span>
              </span>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => handleFeedback(true)}
                  className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#1a2030] hover:bg-emerald-500/20 text-slate-200 hover:text-emerald-400 border border-[#242e44] hover:border-emerald-500/40 text-xs font-bold transition-colors cursor-pointer"
                >
                  <ThumbsUp className="w-3.5 h-3.5 shrink-0" />
                  <span>{t('Yes, Helpful', 'Ya, Membantu')}</span>
                </button>
                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => handleFeedback(false)}
                  className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#1a2030] hover:bg-rose-500/20 text-slate-200 hover:text-rose-400 border border-[#242e44] hover:border-rose-500/40 text-xs font-bold transition-colors cursor-pointer"
                >
                  <ThumbsDown className="w-3.5 h-3.5 shrink-0" />
                  <span>{t('Not Helpful', 'Belum Membantu')}</span>
                </button>
              </div>
            )}
          </div>

          {/* Back button to Help Center & Topic Drawer */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
            <button
              data-sfx="navigation"
              onClick={handleBackToHelp}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#1a2030] hover:bg-[#2596be]/20 text-slate-300 hover:text-[#38bdf8] border border-[#242e44] hover:border-[#2596be]/40 text-xs font-bold transition-colors flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{t('Back to Help Center', 'Kembali ke Pusat Bantuan')}</span>
            </button>
            <button
              type="button"
              data-sfx="confirm"
              onClick={() => setIsTopicDrawerOpen(true)}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#2596be]/15 hover:bg-[#2596be]/25 text-[#38bdf8] border border-[#2596be]/40 text-xs font-bold transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span>{tf("browseAllTopics", "Jelajahi Semua Topik ({helpTopicsCount})", { helpTopicsCount: helpTopics.length })}</span>
            </button>
          </div>

          {/* Required Ending Message */}
          <div className="mt-6 pt-4 border-t border-[#242e44]/40 text-center">
            <p className="text-center text-xs font-bold text-slate-400 font-['KuroFont',sans-serif] tracking-wider select-none">
              Made by KuroTeam
            </p>
          </div>
        </article>
      </div>

      <HelpTopicDrawer
        isOpen={isTopicDrawerOpen}
        onClose={() => setIsTopicDrawerOpen(false)}
        activeTopicId={topicId}
      />
    </div>
  );
};

export const HelpTopicDetailPage = React.memo(HelpTopicDetailPageInner);
