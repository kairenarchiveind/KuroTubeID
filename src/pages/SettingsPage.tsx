import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronRight,
  CloudOff,
  Globe,
  Search,
  Sliders,
} from 'lucide-react';
import {
  ADVANCED_TABS,
  AdvancedTabSlug,
  CHECKLIST_ITEMS,
  SKETCH_CATEGORIES,
  SketchCategorySlug,
} from '../config/settingsSchema';
import { useSettingsState } from '../services/settingsService';
import { authService, AuthUser } from '../services';
import { useAppStore } from '../store/useAppStore';
import { enSeed, tx, txf } from '../i18n';
import { Button } from '../components/common/Button';
import { CATEGORY_ICONS } from '../components/settings/SettingsRowPrimitive';
import { SettingsCategories1to6 } from '../components/settings/SettingsCategories1to6';
import { SettingsCategories7to12 } from '../components/settings/SettingsCategories7to12';
import { AdvancedSecurityPrivacyPanel } from '../components/settings/AdvancedSecurityPrivacyPanel';
import { AdvancedMediaAppearancePanel } from '../components/settings/AdvancedMediaAppearancePanel';
import { TakoMascot } from '../components/mascot/TakoMascot';

const CATEGORIES_1_TO_6 = new Set<string>([
  'account-profile',
  'time-management',
  'notification',
  'message-settings',
  'other-settings',
  'quality',
]);

const CATEGORIES_7_TO_12 = new Set<string>([
  'playback',
  'data-saving',
  'downloads',
  'livestream',
  'accessibility',
  'help-and-policy',
]);

const SECURITY_PRIVACY_TABS = new Set<string>([
  'adv-account',
  'adv-privacy',
  'adv-security',
  'adv-parental-controls',
]);

const PARENT_CATEGORY_BY_ADVANCED_TAB: Partial<Record<AdvancedTabSlug, SketchCategorySlug>> = {
  'adv-account': 'account-profile',
  'adv-privacy': 'account-profile',
  'adv-security': 'account-profile',
  'adv-parental-controls': 'account-profile',
  'adv-notifications': 'notification',
  'adv-appearance': 'other-settings',
  'adv-data-storage': 'other-settings',
  'adv-audio': 'quality',
  'adv-player': 'playback',
  'adv-danmaku': 'playback',
  'adv-background-playback': 'playback',
  'adv-subtitles': 'accessibility',
  'adv-about': 'help-and-policy',
};

// Clean visual grouping preserving the exact 1..12 vertical order
const ROOT_SECTIONS: Array<{
  id: string;
  labelEn: string;
  labelId: string;
  slugs: SketchCategorySlug[];
}> = [
  {
    id: 'account',
    labelEn: enSeed.ui.settingsRootSections.account,
    labelId: 'Akun & Kesejahteraan',
    slugs: ['account-profile', 'time-management'],
  },
  {
    id: 'alerts',
    labelEn: enSeed.ui.settingsRootSections.alerts,
    labelId: 'Notifikasi & Pesan',
    slugs: ['notification', 'message-settings'],
  },
  {
    id: 'preferences',
    labelEn: enSeed.ui.settingsRootSections.preferences,
    labelId: 'Preferensi & Pemutaran',
    slugs: [
      'other-settings',
      'quality',
      'playback',
      'data-saving',
      'downloads',
      'livestream',
      'accessibility',
    ],
  },
  {
    id: 'support',
    labelEn: enSeed.ui.settingsRootSections.support,
    labelId: 'Bantuan & Kebijakan',
    slugs: ['help-and-policy'],
  },
];

export const SettingsPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const lang = useAppStore((s) => s.language);
  const t = (en: string, idText: string) => tx(lang, en, idText);

  const { settings, status } = useSettingsState();
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => authService.getCurrentUser());
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightId, setHighlightId] = useState<string | null>(null);
  const [isOnline, setIsOnline] = useState(() => (typeof navigator !== 'undefined' ? navigator.onLine : true));
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const unsub = authService.onAuthStateChanged((u) => setCurrentUser(u));
    return unsub;
  }, []);

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  // Jump & highlight target item when ?highlight=SNN-NN is passed
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const targetId = params.get('highlight');
    if (targetId) {
      setHighlightId(targetId);
      const timer = window.setTimeout(() => {
        const el =
          document.querySelector<HTMLElement>(`[data-testid="setting-${targetId}"]`) ||
          document.getElementById(`row-setting-${targetId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          el.focus({ preventScroll: true });
        }
      }, 120);
      return () => window.clearTimeout(timer);
    }
    setHighlightId(null);
    return undefined;
  }, [slug, location.search]);

  const activeCategory = useMemo(
    () => SKETCH_CATEGORIES.find((c) => c.slug === slug),
    [slug]
  );
  const activeAdvanced = useMemo(
    () => ADVANCED_TABS.find((a) => a.slug === slug),
    [slug]
  );
  const parentCategoryOfAdvanced = useMemo(() => {
    if (!activeAdvanced) return undefined;
    const parentSlug = PARENT_CATEGORY_BY_ADVANCED_TAB[activeAdvanced.slug];
    return parentSlug ? SKETCH_CATEGORIES.find((c) => c.slug === parentSlug) : undefined;
  }, [activeAdvanced]);

  const categoryBySlug = useMemo(
    () => new Map(SKETCH_CATEGORIES.map((c) => [c.slug, c])),
    []
  );

  // Move focus to heading and update document.title on route / slug change
  useEffect(() => {
    const pageLabel = activeCategory
      ? lang === 'id'
        ? activeCategory.titleId
        : activeCategory.titleEn
      : activeAdvanced
        ? lang === 'id'
          ? activeAdvanced.titleId
          : activeAdvanced.titleEn
        : tx(lang, "Settings", "Pengaturan");
    if (typeof document !== 'undefined') {
      document.title = `${pageLabel} — KuroTube`;
    }
    const timer = window.setTimeout(() => {
      headingRef.current?.focus({ preventScroll: true });
    }, 30);
    return () => window.clearTimeout(timer);
  }, [slug, activeCategory, activeAdvanced, lang]);

  // Instant search across all checklist items & nested sub-feature branches
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { items: [], adv: [] };
    const items = CHECKLIST_ITEMS.filter((item) => {
      const hay = [
        item.id,
        item.labelEn,
        item.labelId,
        item.descriptionEn,
        item.descriptionId,
        ...item.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
    const adv = ADVANCED_TABS.filter((tab) =>
      `${tab.titleEn} ${tab.titleId} ${tab.descriptionEn} ${tab.descriptionId}`.toLowerCase().includes(q)
    );
    return { items, adv };
  }, [searchQuery]);

  const handleJumpToSetting = (groupId: string, itemId?: string) => {
    setSearchQuery('');
    const suffix = itemId ? `?highlight=${encodeURIComponent(itemId)}` : '';
    navigate(`/settings/${groupId}${suffix}`);
  };

  // Unknown subpage slug guard
  if (slug && !activeCategory && !activeAdvanced) {
    return (
      <div className="w-full min-w-0 max-w-xl mx-auto px-4 py-12 text-center space-y-4">
        <TakoMascot expression="thinking" size={88} className="mx-auto" />
        <h1 className="text-xl font-bold text-white">
          {t('Settings Category Not Found', 'Kategori Pengaturan Tidak Ditemukan')}
        </h1>
        <Button variant="primary" onClick={() => navigate('/settings')}>
          {t('Back to Settings', 'Kembali ke Pengaturan')}
        </Button>
      </div>
    );
  }

  // =========================================================================
  // SUBPAGE VIEW (/settings/:slug) — Category or Nested Sub-feature Branch
  // =========================================================================
  if (slug) {
    const title = activeCategory
      ? lang === 'id'
        ? activeCategory.titleId
        : activeCategory.titleEn
      : lang === 'id'
        ? activeAdvanced!.titleId
        : activeAdvanced!.titleEn;

    const backTarget = parentCategoryOfAdvanced
      ? `/settings/${parentCategoryOfAdvanced.slug}`
      : '/settings';

    const backLabel = parentCategoryOfAdvanced
      ? lang === 'id'
        ? parentCategoryOfAdvanced.titleId
        : parentCategoryOfAdvanced.titleEn
      : t('Settings', 'Pengaturan');

    const highlightedSidebarSlug = activeCategory?.slug || parentCategoryOfAdvanced?.slug;

    return (
      <div className="w-full min-w-0 max-w-5xl mx-auto px-0 sm:px-6 pt-0 sm:pt-4 pb-12 space-y-2.5 sm:space-y-4">
        {/* Clean Mobile-Style Header Bar */}
        <header className="sticky top-14 sm:top-0 z-20 flex items-center justify-between gap-2 px-2.5 sm:px-0 py-1 bg-[#00040C]/95 backdrop-blur-md border-b border-[#1a2234] sm:border-b-0">
          <div className="flex items-center gap-1.5 min-w-0">
            <button
              type="button"
              data-testid="settings-back-button"
              aria-label={txf(lang, "backTo", "Kembali ke {backLabel}", { backLabel })}
              onClick={() => navigate(backTarget)}
              className="kuro-touch-target w-11 h-11 rounded-full flex items-center justify-center text-slate-200 hover:bg-[#141824] transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <div className="min-w-0">
              {parentCategoryOfAdvanced && (
                <button
                  type="button"
                  onClick={() => navigate(`/settings/${parentCategoryOfAdvanced.slug}`)}
                  className="text-[11px] font-medium text-[#38bdf8] hover:underline block truncate cursor-pointer"
                >
                  {lang === 'id'
                    ? parentCategoryOfAdvanced.titleId
                    : parentCategoryOfAdvanced.titleEn}
                </button>
              )}
              <h1
                ref={headingRef}
                tabIndex={-1}
                className="text-lg sm:text-xl font-bold text-white truncate focus:outline-none"
              >
                {title}
              </h1>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[248px_1fr] gap-5 items-start px-3 sm:px-0">
          {/* Desktop Sidebar: strictly ONLY the 12 main menus, unnumbered */}
          <nav
            aria-label={t('Settings categories', 'Kategori pengaturan')}
            className="hidden lg:block rounded-2xl border border-[#1e2638] bg-[#0e131e] py-1.5 divide-y divide-[#171e2e]/60 max-h-[78vh] overflow-y-auto no-scrollbar"
          >
            {SKETCH_CATEGORIES.map((cat) => {
              const IconComp = CATEGORY_ICONS[cat.iconName] || Sliders;
              const isCurrent = highlightedSidebarSlug === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => navigate(`/settings/${cat.slug}`)}
                  className={`kuro-touch-target w-full min-h-[46px] flex items-center gap-3 px-3.5 py-2 text-[13px] text-left transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-[#2596be]/15 text-white font-semibold border-l-2 border-[#38bdf8]'
                      : 'text-slate-300 hover:bg-[#151c2c] font-medium'
                  }`}
                >
                  <IconComp
                    className={`w-4 h-4 shrink-0 ${isCurrent ? 'text-[#38bdf8]' : 'text-slate-400'}`}
                    aria-hidden="true"
                  />
                  <span className="truncate">{lang === 'id' ? cat.titleId : cat.titleEn}</span>
                </button>
              );
            })}
          </nav>

          {/* Main Category Content */}
          <div className="min-w-0 space-y-5">
            {CATEGORIES_1_TO_6.has(slug) && (
              <SettingsCategories1to6
                categorySlug={slug}
                settings={settings}
                lang={lang}
                currentUser={currentUser}
                highlightSettingId={highlightId}
                onUserUpdated={setCurrentUser}
              />
            )}
            {CATEGORIES_7_TO_12.has(slug) && (
              <SettingsCategories7to12
                categorySlug={slug}
                settings={settings}
                lang={lang}
                highlightSettingId={highlightId}
                onNavigateTab={(tabSlug) => navigate(`/settings/${tabSlug}`)}
              />
            )}
            {SECURITY_PRIVACY_TABS.has(slug) && (
              <AdvancedSecurityPrivacyPanel
                tabSlug={slug as any}
                settings={settings}
                lang={lang}
                currentUser={currentUser}
                onUserUpdated={setCurrentUser}
              />
            )}
            {activeAdvanced && !SECURITY_PRIVACY_TABS.has(slug) && (
              <AdvancedMediaAppearancePanel
                tabSlug={
                  slug as Exclude<
                    AdvancedTabSlug,
                    'adv-account' | 'adv-privacy' | 'adv-security' | 'adv-parental-controls'
                  >
                }
                settings={settings}
                lang={lang}
                currentUser={currentUser}
              />
            )}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // ROOT SETTINGS LIST (/settings)
  // Clean unnumbered vertical menu with ONLY the 12 primary categories.
  // No numbers, no inline sub-feature previews, no external Advanced grid.
  // =========================================================================
  return (
    <div className="w-full min-w-0 max-w-2xl mx-auto pb-12">
      <h1 ref={headingRef} tabIndex={-1} className="sr-only">
        {t('Settings', 'Pengaturan')}
      </h1>

      <div className="px-3 sm:px-6 pt-3 space-y-4">
        {(!isOnline || status.syncStatus === 'offline_queued') && (
          <div
            role="status"
            data-testid="settings-offline-banner"
            className="flex items-center gap-3 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200"
          >
            <CloudOff className="w-4 h-4 shrink-0 text-amber-300" aria-hidden="true" />
            <span>
              {t(
                'You appear offline. Changes are saved locally and queued for sync when you reconnect.',
                'Anda sedang offline. Perubahan disimpan secara lokal dan diantrekan hingga koneksi kembali.'
              )}
            </span>
          </div>
        )}

        {status.syncStatus === 'error' && status.lastError && (
          <div
            role="alert"
            data-testid="settings-error-banner"
            className="rounded-xl border border-red-500/40 bg-red-500/15 px-3.5 py-2.5 text-xs text-red-200"
          >
            {status.lastError}
          </div>
        )}

        {status.isLoading && (
          <div className="flex items-center gap-3 rounded-xl border border-[#1e2638] bg-[#0e131e] px-3.5 py-3">
            <TakoMascot expression="thinking" size={38} />
            <div className="text-xs text-slate-300">
              {t('Loading your saved preferences...', 'Memuat preferensi tersimpan Anda...')}
            </div>
          </div>
        )}

        {/* Clean Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            type="search"
            data-testid="settings-search-input"
            aria-label={t('Search settings', 'Cari pengaturan')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('Search settings...', 'Cari pengaturan...')}
            className="w-full min-h-[46px] pl-10 pr-4 rounded-xl bg-[#0e131e] border border-[#1e2638] text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
          />

          {searchQuery.trim() && (
            <div className="mt-2 rounded-xl border border-[#1e2638] bg-[#0e131e] divide-y divide-[#1a2234] max-h-80 overflow-y-auto">
              {searchResults.items.length === 0 && searchResults.adv.length === 0 ? (
                <p className="text-xs text-slate-400 p-4 text-center">
                  {t('No matching settings found.', 'Pengaturan yang cocok tidak ditemukan.')}
                </p>
              ) : (
                <>
                  {searchResults.items.map((item) => {
                    const parentCat = categoryBySlug.get(item.groupId);
                    const parentName = parentCat
                      ? lang === 'id'
                        ? parentCat.titleId
                        : parentCat.titleEn
                      : item.groupId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleJumpToSetting(item.groupId, item.id)}
                        className="kuro-touch-target w-full min-h-[48px] flex items-center justify-between gap-2 px-3.5 py-2.5 hover:bg-[#151c2c] text-left cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-white truncate">
                            {lang === 'id' ? item.labelId : item.labelEn}
                          </div>
                          <div className="text-xs text-slate-400 truncate">{parentName}</div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
                      </button>
                    );
                  })}
                  {searchResults.adv.map((tab) => {
                    const parentSlug = PARENT_CATEGORY_BY_ADVANCED_TAB[tab.slug];
                    const parentCat = parentSlug ? categoryBySlug.get(parentSlug) : undefined;
                    const parentName = parentCat
                      ? lang === 'id'
                        ? parentCat.titleId
                        : parentCat.titleEn
                      : tab.slug === 'adv-language-region'
                        ? t('Account & Wellbeing', 'Akun & Kesejahteraan')
                        : '';
                    return (
                      <button
                        key={tab.slug}
                        type="button"
                        onClick={() => handleJumpToSetting(tab.slug)}
                        className="kuro-touch-target w-full min-h-[48px] flex items-center justify-between gap-2 px-3.5 py-2.5 hover:bg-[#151c2c] text-left cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-[#38bdf8] truncate">
                            {lang === 'id' ? tab.titleId : tab.titleEn}
                          </div>
                          <div className="text-xs text-slate-400 truncate">
                            {parentName ? `${parentName} · ` : ''}
                            {lang === 'id' ? tab.descriptionId : tab.descriptionEn}
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
                      </button>
                    );
                  })}
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Exact 12 Categories — Single Vertical List Grouped Cleanly, Zero Numbers, Zero Exposed Sub-features */}
      <div className="mt-3 sm:px-6 space-y-5">
        {ROOT_SECTIONS.map((section) => (
          <section key={section.id} aria-labelledby={`settings-section-${section.id}`}>
            <h2
              id={`settings-section-${section.id}`}
              className="px-4 sm:px-1 pb-2 text-xs font-semibold tracking-wide text-slate-400"
            >
              {lang === 'id' ? section.labelId : section.labelEn}
            </h2>
            <div className="bg-[#0e131e]/90 border-y sm:border border-[#1e2638] sm:rounded-2xl divide-y divide-[#182032] overflow-hidden">
              {section.slugs.map((catSlug) => {
                const cat = categoryBySlug.get(catSlug);
                if (!cat) return null;
                const IconComp = CATEGORY_ICONS[cat.iconName] || Sliders;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    data-testid={`settings-category-${cat.slug}`}
                    onClick={() => navigate(`/settings/${cat.slug}`)}
                    className="kuro-touch-target w-full min-h-[54px] flex items-center justify-between gap-3.5 px-4 py-3 text-left hover:bg-[#151c2c] active:bg-[#1a2336] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38bdf8]"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <IconComp className="w-5 h-5 text-slate-300 shrink-0" aria-hidden="true" />
                      <span className="text-[15px] font-medium text-slate-100 truncate">
                        {lang === 'id' ? cat.titleId : cat.titleEn}
                      </span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
                  </button>
                );
              })}
              {section.id === 'account' && (
                <button
                  type="button"
                  data-testid="settings-category-adv-language-region"
                  onClick={() => navigate('/settings/adv-language-region')}
                  className="kuro-touch-target w-full min-h-[54px] flex items-center justify-between gap-3.5 px-4 py-3 text-left hover:bg-[#151c2c] active:bg-[#1a2336] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38bdf8]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <Globe className="w-5 h-5 text-slate-300 shrink-0" aria-hidden="true" />
                    <span className="text-[15px] font-medium text-slate-100 truncate">
                      {t('Language', 'Bahasa')}
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
                </button>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
