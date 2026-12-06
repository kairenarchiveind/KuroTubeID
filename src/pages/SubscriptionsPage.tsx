import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import {
  Bell,
  BellOff,
  BellRing,
  Bookmark,
  Check,
  ChevronDown,
  Download,
  ExternalLink,
  Film,
  MoreHorizontal,
  MoreVertical,
  Pencil,
  Play,
  Plus,
  Search,
  Share2,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { ChannelDoc, Language, VideoItem } from '../types';
import {
  getAppConfig,
  getFollowedChannels,
  getSubscriptionsFeed,
  resolveLocalizedThumbnail,
  toggleSubscribeChannel,
  toggleWatchLater,
} from '../services/videoService';
import {
  publishDueScheduledPosts,
  subscribeSafetySets,
} from '../services/socialService';
import { dataService, authService, AuthUser } from '../services';
import { VideoCard } from '../components/video/VideoCard';
import { safeMediaUrl, useMediaUrl } from '../hooks/useMediaUrl';
import { TakoMascot } from '../components/mascot/TakoMascot';
import { useAppStore } from '../store/useAppStore';
import { useToastStore } from '../store/useToastStore';
import { useInitialListStaggerAllowed } from '../config/transitions';
import {
  AnimatedBackdrop,
  AnimatedBottomSheet,
  AnimatedListItem,
} from '../components/common/MotionPrimitives';
import { FollowButton } from '../components/common/InteractiveActionButtons';
import { soundManager } from '../services/soundManager';
import { OpmlImportModal } from '../components/common/OpmlImportModal';
import { exportSubscriptionsToOpml, triggerTextFileDownload } from '../utils/libraryPortability';
import {
  deleteSubscriptionCategory,
  getCachedChannelNotificationMap,
  getSubscriptionCategories,
  setChannelNotificationLevel,
  SUB_CATEGORIES_UPDATED_EVENT,
  SubscriptionCategory,
  SubscriptionNotificationLevel,
} from '../services/subscriptionCategoryService';
import {
  CategoryCollageThumb,
  CreateCategoryFlowModal,
  FollowManagementSheet,
  SaveChannelToCategoriesSheet,
} from '../components/channel/SubscriptionManageSheets';
import { tx, txf } from '../i18n';

function formatShortGridViews(views: number, lang: Language): string {
  const n = Math.max(0, Number(views) || 0);
  if (n >= 1_000_000) {
    const val = (n / 1_000_000).toFixed(1).replace(/\.0$/, '');
    return txf(lang, "mViews", "{val} jt x ditonton", { val });
  }
  if (n >= 1_000) {
    const val = (n / 1_000).toFixed(1).replace(/\.0$/, '');
    return txf(lang, "kViews", "{val} rb x ditonton", { val });
  }
  return txf(lang, "views_2", "{n} x ditonton", { n });
}

const ChannelRowAvatar: React.FC<{ src?: string; title: string }> = ({ src, title }) => {
  const resolved = useMediaUrl(src);
  const safeSrc = safeMediaUrl(resolved, src);
  const initials = (title || 'KR')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');

  if (!safeSrc) {
    return (
      <div className="w-10 h-10 rounded-full bg-[#151e32] border border-[#253454] flex items-center justify-center text-xs font-black text-[#38bdf8] shrink-0">
        {initials || 'KR'}
      </div>
    );
  }

  return (
    <img
      src={safeSrc}
      alt={title}
      decoding="async"
      className="w-10 h-10 rounded-full object-cover bg-slate-900 border border-[#24324f] shrink-0"
    />
  );
};

const SubscriptionShortCard: React.FC<{
  video: VideoItem;
  language: Language;
  onOpenShort: () => void;
  onOpenOptions: () => void;
}> = ({ video, language, onOpenShort, onOpenOptions }) => {
  const localizedRawThumb = resolveLocalizedThumbnail(
    video.thumbnailUrl,
    video.localizedThumbnails,
    language
  );
  const resolvedThumb = useMediaUrl(localizedRawThumb);
  const thumbUrl = safeMediaUrl(resolvedThumb, localizedRawThumb);

  return (
    <div
      role="button"
      tabIndex={0}
      data-sfx="navigation"
      onClick={onOpenShort}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenShort();
        }
      }}
      data-testid={`subs_short_card_${video.id}`}
      className="relative aspect-[9/16] rounded-xl bg-[#0c1220] border border-[#1a2234] cursor-pointer overflow-hidden flex flex-col justify-end"
    >
      {thumbUrl ? (
        <img
          src={thumbUrl}
          alt={video.title}
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 w-full h-full bg-[#12192b]" />
      )}

      {/* Top-right 3-dot options button */}
      <button
        type="button"
        data-sfx="regular"
        onClick={(e) => {
          e.stopPropagation();
          onOpenOptions();
        }}
        aria-label={tx(language, "Video options", "Opsi video")}
        data-testid={`subs_short_options_${video.id}`}
        className="absolute top-1.5 right-1.5 z-10 w-9 h-9 rounded-full bg-black/45 text-white flex items-center justify-center cursor-pointer kuro-press"
      >
        <MoreHorizontal className="w-5 h-5" />
      </button>

      {/* Bottom dark gradient scrim + 2-line title + view count */}
      <div className="relative z-10 pt-10 pb-2.5 px-2.5 bg-gradient-to-t from-black/90 via-black/55 to-transparent space-y-0.5">
        <h3 className="text-[13px] font-bold text-white leading-snug line-clamp-2">
          {video.title}
        </h3>
        <p className="text-[11px] font-medium text-slate-200 truncate">
          {formatShortGridViews(video.views, language)}
        </p>
      </div>
    </div>
  );
};

const DiscoverChannelCard: React.FC<{
  ch: ChannelDoc;
  isFollowing: boolean;
  language: Language;
  onOpenChannel: () => void;
  onFollow: () => void;
}> = ({ ch, isFollowing, language, onOpenChannel, onFollow }) => {
  const isEn = language === 'en';
  const resolvedAvatar = useMediaUrl(ch.avatarUrl);
  const resolvedBanner = useMediaUrl(ch.bannerUrl);
  const avatar = safeMediaUrl(resolvedAvatar, ch.avatarUrl);
  const banner = safeMediaUrl(resolvedBanner, ch.bannerUrl);
  const initials = (ch.title || 'KR')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');

  const subText =
    typeof ch.subscribersCount === 'number' && ch.subscribersCount > 0
      ? ch.subscribersCount >= 1_000_000
        ? `${(ch.subscribersCount / 1_000_000).toFixed(1).replace(/\.0$/, '')}${tx(language, "M", " jt")}`
        : ch.subscribersCount >= 1000
          ? `${(ch.subscribersCount / 1000).toFixed(1).replace(/\.0$/, '')}${tx(language, "K", " rb")}`
          : `${ch.subscribersCount}`
      : '0';

  return (
    <div
      onClick={onOpenChannel}
      role="button"
      tabIndex={0}
      data-sfx="navigation"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenChannel();
        }
      }}
      data-testid={`discover_channel_card_${ch.id}`}
      className="rounded-3xl bg-[#0c1220] border border-[#242e44] hover:border-[#38bdf8]/50 overflow-hidden cursor-pointer transition-colors kuro-press"
    >
      <div className="relative h-20 bg-[#141a29]">
        {banner ? (
          <img src={banner} alt={ch.title} decoding="async" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-[#13223a]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c1220] via-black/30 to-transparent" />
      </div>

      <div className="px-4 pb-4 -mt-6 relative space-y-2.5">
        <div className="flex items-end justify-between gap-2">
          <div className="flex items-end gap-2.5 min-w-0">
            <div className="w-12 h-12 rounded-2xl border-2 border-[#0c1220] bg-[#182238] overflow-hidden shrink-0 flex items-center justify-center">
              {avatar ? (
                <img src={avatar} alt={ch.title} decoding="async" className="w-full h-full object-cover" />
              ) : (
                <span className="text-sm font-black text-[#38bdf8]">{initials || 'KR'}</span>
              )}
            </div>
            <div className="min-w-0 pb-0.5">
              <div className="flex items-center gap-1">
                <h3 className="text-sm font-extrabold text-white truncate">{ch.title}</h3>
                {ch.verified && (
                  <span
                    className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full bg-[#38bdf8] text-[#050811] shrink-0"
                    title={tx(language, "Verified Creator", "Kreator Terverifikasi")}
                  >
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-400 truncate">
                {ch.handle} • {subText} {tx(language, "followers", "pengikut")}
              </p>
            </div>
          </div>

          <FollowButton
            isFollowing={isFollowing}
            size="xs"
            sfx="none"
            followLabel={tx(language, "Follow", "Ikuti")}
            followingLabel={tx(language, "Following", "Mengikuti")}
            testId="discover_follow_button"
            onClick={(e) => {
              e.stopPropagation();
              onFollow();
            }}
          />
        </div>

        <p className="text-[11px] text-slate-300 leading-relaxed line-clamp-2">
          {ch.description ||
            (tx(language, "Curated video and animation creator on KuroTube.", "Kreator video dan animasi terkurasi di KuroTube."))}
        </p>

        <div className="flex items-center justify-between pt-2 border-t border-[#1c263b] text-[10px] font-bold">
          <span className="text-slate-400">
            {tx(language, "Tap card for profile & full catalog", "Ketuk kartu untuk profil & katalog lengkap")}
          </span>
          <span className="text-[#38bdf8]">{tx(language, "View Channel →", "Lihat Kanal →")}</span>
        </div>
      </div>
    </div>
  );
};

export const SubscriptionsPage: React.FC = () => {
  const navigate = useNavigate();
  const language = useAppStore((s) => s.language);
  const addToast = useToastStore((s) => s.addToast);
  const isId = language === 'id';

  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => authService.getCurrentUser());
  const [channels, setChannels] = useState<ChannelDoc[]>([]);
  const [discoverChannels, setDiscoverChannels] = useState<ChannelDoc[]>([]);
  const [allFeedVideos, setAllFeedVideos] = useState<VideoItem[]>([]);
  const [showDemoBadge, setShowDemoBadge] = useState(true);
  const [loading, setLoading] = useState(true);
  const [actionShort, setActionShort] = useState<VideoItem | null>(null);
  const [opmlImportOpen, setOpmlImportOpen] = useState(false);

  // Image 3 upgraded views: 'subscriptions' (All subscriptions) | 'categories' (View all) | 'feed'
  const [viewMode, setViewMode] = useState<'subscriptions' | 'categories' | 'feed'>('subscriptions');
  const [headerMenuOpen, setHeaderMenuOpen] = useState(false);

  // Categories & Notification state
  const [categories, setCategories] = useState<SubscriptionCategory[]>(() =>
    getSubscriptionCategories(authService.getCurrentUser()?.id)
  );
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [channelSort, setChannelSort] = useState<'relevant' | 'az' | 'recent'>('relevant');
  const [channelSortMenuOpen, setChannelSortMenuOpen] = useState(false);
  const [notifMap, setNotifMap] = useState<Record<string, SubscriptionNotificationLevel>>(() =>
    getCachedChannelNotificationMap(authService.getCurrentUser()?.id)
  );

  // Categories page state
  const [catSort, setCatSort] = useState<'recent' | 'az'>('recent');
  const [catSortMenuOpen, setCatSortMenuOpen] = useState(false);
  const [catSearchOpen, setCatSearchOpen] = useState(false);
  const [catSearchQuery, setCatSearchQuery] = useState('');
  const [catRowMenuId, setCatRowMenuId] = useState<string | null>(null);

  // Modals / Sheets
  const [manageChannel, setManageChannel] = useState<ChannelDoc | null>(null);
  const [saveToCatChannel, setSaveToCatChannel] = useState<ChannelDoc | null>(null);
  const [createCategoryOpen, setCreateCategoryOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<SubscriptionCategory | null>(null);
  const [createCategoryPreselect, setCreateCategoryPreselect] = useState<string[]>([]);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      await publishDueScheduledPosts().catch(() => 0);
      const [cfg, followed, feed, allCh] = await Promise.all([
        getAppConfig(),
        getFollowedChannels(),
        getSubscriptionsFeed('all', language),
        dataService.queryDocuments<ChannelDoc>('channels', { limit: 25 }),
      ]);
      setShowDemoBadge(cfg.showDemoBadge !== false);
      setChannels(followed);
      setAllFeedVideos(feed);
      setDiscoverChannels(allCh.docs);
      const uid = authService.getCurrentUser()?.id;
      setCategories(getSubscriptionCategories(uid));
      setNotifMap(getCachedChannelNotificationMap(uid));
    } finally {
      setLoading(false);
    }
  }, [language]);

  useEffect(() => {
    const unsub = authService.onAuthStateChanged((u) => {
      setCurrentUser(u);
      setCategories(getSubscriptionCategories(u?.id));
      setNotifMap(getCachedChannelNotificationMap(u?.id));
    });
    return unsub;
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData, currentUser]);

  useEffect(() => {
    const syncCats = () => setCategories(getSubscriptionCategories(currentUser?.id));
    window.addEventListener(SUB_CATEGORIES_UPDATED_EVENT, syncCats);
    return () => window.removeEventListener(SUB_CATEGORIES_UPDATED_EVENT, syncCats);
  }, [currentUser?.id]);

  // Real-time safety refresh when block/mute changes
  useEffect(() => {
    if (!currentUser?.id) return;
    return subscribeSafetySets(currentUser.id, () => {
      loadData();
    });
  }, [currentUser?.id, loadData]);

  const channelMap = useMemo(() => {
    const map = new Map<string, ChannelDoc>();
    for (const c of discoverChannels) map.set(c.id, c);
    for (const c of channels) map.set(c.id, c);
    return map;
  }, [channels, discoverChannels]);

  const activeCategoryFilter = useMemo(
    () => categories.find((c) => c.id === selectedCategoryId) || null,
    [categories, selectedCategoryId]
  );

  const displayedChannels = useMemo(() => {
    let list = [...channels];
    if (activeCategoryFilter) {
      const idSet = new Set(activeCategoryFilter.channelIds);
      list = list.filter((c) => idSet.has(c.id));
    }
    if (channelSort === 'az') {
      list.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
    } else if (channelSort === 'recent') {
      list.reverse();
    }
    return list;
  }, [channels, activeCategoryFilter, channelSort]);

  const displayedCategories = useMemo(() => {
    let list = [...categories];
    const q = catSearchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter((c) => c.title.toLowerCase().includes(q));
    }
    if (catSort === 'az') {
      list.sort((a, b) => a.title.localeCompare(b.title));
    } else {
      list.sort(
        (a, b) =>
          new Date(b.updatedAt || b.createdAt).getTime() -
          new Date(a.updatedAt || a.createdAt).getTime()
      );
    }
    return list;
  }, [categories, catSort, catSearchQuery]);

  const shortVideos = useMemo(
    () => allFeedVideos.filter((v) => v.isShort),
    [allFeedVideos]
  );

  const regularVideos = useMemo(
    () => allFeedVideos.filter((v) => !v.isShort),
    [allFeedVideos]
  );

  const allowFeedStagger = useInitialListStaggerAllowed(
    !loading && (allFeedVideos.length > 0 || discoverChannels.length > 0)
  );

  const handleExportOpml = () => {
    const opml = exportSubscriptionsToOpml(
      channels.map((c) => ({
        channelId: c.id,
        title: c.title,
        handle: c.handle,
      }))
    );
    triggerTextFileDownload(
      `kurotube-subscriptions-${Date.now()}.opml`,
      opml,
      'text/xml;charset=utf-8'
    );
    soundManager.playConfirm();
    addToast(
      tx(language, "Subscriptions exported to OPML", "Daftar langganan diekspor ke OPML"),
      'success'
    );
  };

  return (
    <div className="w-full min-w-0 max-w-lg mx-auto px-3 py-3 pb-24 font-['KuroFont'] space-y-4 overflow-x-hidden">
      {viewMode === 'categories' ? (
        <>
          {/* Categories Header — NO back arrow per Image 3 red X */}
          <div className="flex items-center justify-between gap-2">
            <h1 className="text-lg font-black text-white tracking-tight">
              {tx(language, "Categories", "Kategori")}
            </h1>

            <div className="flex items-center gap-1.5 relative">
              <button
                type="button"
                data-sfx="navigation"
                onClick={() => setViewMode('subscriptions')}
                className="px-3 py-1.5 rounded-full bg-[#131d33] hover:bg-[#1a2844] border border-[#243454] text-xs font-bold text-[#38bdf8] cursor-pointer"
              >
                {tx(language, "All subscriptions", "Semua Diikuti")}
              </button>

              <button
                type="button"
                data-sfx="regular"
                onClick={() => setHeaderMenuOpen((p) => !p)}
                aria-label={tx(language, "Categories menu", "Menu kategori")}
                className="w-9 h-9 rounded-full hover:bg-[#141d31] text-slate-200 flex items-center justify-center cursor-pointer"
              >
                <MoreVertical className="w-5 h-5" />
              </button>

              {headerMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setHeaderMenuOpen(false)}
                  />
                  <div className="absolute right-0 top-10 z-40 w-48 rounded-2xl bg-[#11192c] border border-[#24324f] shadow-2xl py-1 text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        setHeaderMenuOpen(false);
                        setEditingCategory(null);
                        setCreateCategoryPreselect([]);
                        setCreateCategoryOpen(true);
                      }}
                      className="w-full px-3.5 py-2.5 flex items-center gap-2 text-slate-200 hover:bg-white/10 text-left cursor-pointer"
                    >
                      <Plus className="w-4 h-4 text-[#38bdf8]" />
                      <span>{tx(language, "Create category", "Buat kategori baru")}</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Sort + Search Bar Row */}
          <div className="flex items-center justify-between gap-2">
            <div className="relative">
              <button
                type="button"
                data-sfx="regular"
                onClick={() => setCatSortMenuOpen((p) => !p)}
                className="px-3 py-1.5 rounded-xl bg-[#131c30] hover:bg-[#19253f] border border-[#24324d] text-xs font-bold text-slate-100 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>
                  {catSort === 'recent'
                    ? tx(language, "Recently added", "Baru ditambahkan")
                    : 'A - Z'}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-300" />
              </button>

              {catSortMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setCatSortMenuOpen(false)}
                  />
                  <div className="absolute left-0 top-10 z-40 w-44 rounded-xl bg-[#11192c] border border-[#24324f] shadow-2xl py-1 text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        setCatSort('recent');
                        setCatSortMenuOpen(false);
                      }}
                      className="w-full px-3 py-2 flex items-center justify-between text-slate-200 hover:bg-white/10 text-left cursor-pointer"
                    >
                      <span>{tx(language, "Recently added", "Baru ditambahkan")}</span>
                      {catSort === 'recent' && <Check className="w-3.5 h-3.5 text-[#38bdf8]" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCatSort('az');
                        setCatSortMenuOpen(false);
                      }}
                      className="w-full px-3 py-2 flex items-center justify-between text-slate-200 hover:bg-white/10 text-left cursor-pointer"
                    >
                      <span>A - Z</span>
                      {catSort === 'az' && <Check className="w-3.5 h-3.5 text-[#38bdf8]" />}
                    </button>
                  </div>
                </>
              )}
            </div>

            <button
              type="button"
              data-sfx="regular"
              onClick={() => setCatSearchOpen((p) => !p)}
              aria-label={tx(language, "Search categories", "Cari kategori")}
              className={`w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                catSearchOpen
                  ? 'bg-[#2596be]/20 text-[#38bdf8]'
                  : 'text-slate-300 hover:bg-[#141d31]'
              }`}
            >
              <Search className="w-4 h-4" />
            </button>
          </div>

          {catSearchOpen && (
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#0e1526] border border-[#24324d]">
              <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <input
                type="text"
                autoFocus
                value={catSearchQuery}
                onChange={(e) => setCatSearchQuery(e.target.value)}
                placeholder={tx(language, "Search categories...", "Cari kategori...")}
                className="flex-1 bg-transparent text-xs text-white outline-none"
              />
              {catSearchQuery && (
                <button
                  type="button"
                  onClick={() => setCatSearchQuery('')}
                  className="text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}

          {displayedCategories.length === 0 ? (
            <div className="p-8 rounded-3xl bg-[#0c1220] border border-[#242e44] text-center space-y-3">
              <p className="text-xs text-slate-400">
                {catSearchQuery
                  ? tx(language, "No matching categories.", "Tidak ada kategori yang cocok.")
                  : tx(language, "No channel categories yet.", "Belum ada kategori kanal. Buat kategori untuk mengelompokkan kreator favorit Anda.")}
              </p>
              <button
                type="button"
                data-sfx="confirm"
                onClick={() => {
                  setEditingCategory(null);
                  setCreateCategoryPreselect([]);
                  setCreateCategoryOpen(true);
                }}
                className="px-4 py-2 rounded-xl bg-[#2596be] hover:bg-[#38bdf8] text-[#050811] text-xs font-black cursor-pointer"
              >
                + {tx(language, "Create category", "Buat kategori")}
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {displayedCategories.map((cat) => (
                <div
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategoryId(cat.id);
                    setViewMode('subscriptions');
                  }}
                  className="relative flex items-start gap-3 p-1.5 rounded-2xl hover:bg-[#0e1526] transition-colors cursor-pointer group"
                >
                  <CategoryCollageThumb
                    category={cat}
                    channelMap={channelMap}
                    sizeClass="w-32 aspect-video"
                  />
                  <div className="flex-1 min-w-0 pt-1 space-y-0.5">
                    <h3 className="text-xs sm:text-sm font-bold text-white line-clamp-2 group-hover:text-[#38bdf8] transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      {cat.privacy === 'private'
                        ? tx(language, "Private", "Privat")
                        : tx(language, "Public", "Publik")}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {cat.channelIds.length} {tx(language, "channels", "kanal")}
                    </p>
                  </div>

                  <button
                    type="button"
                    data-sfx="regular"
                    onClick={(e) => {
                      e.stopPropagation();
                      setCatRowMenuId((prev) => (prev === cat.id ? null : cat.id));
                    }}
                    aria-label={tx(language, "Category options", "Opsi kategori")}
                    className="w-9 h-9 rounded-full text-slate-400 hover:text-white hover:bg-white/10 flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>

                  {catRowMenuId === cat.id && (
                    <>
                      <div
                        className="fixed inset-0 z-30"
                        onClick={(e) => {
                          e.stopPropagation();
                          setCatRowMenuId(null);
                        }}
                      />
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="absolute right-2 top-11 z-40 w-44 rounded-xl bg-[#11192c] border border-[#24324f] shadow-2xl py-1 text-xs"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setCatRowMenuId(null);
                            setEditingCategory(cat);
                            setCreateCategoryPreselect(cat.channelIds);
                            setCreateCategoryOpen(true);
                          }}
                          className="w-full px-3 py-2 flex items-center gap-2 text-slate-200 hover:bg-white/10 text-left cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5 text-[#38bdf8]" />
                          <span>{tx(language, "Edit category", "Edit kategori")}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setCatRowMenuId(null);
                            deleteSubscriptionCategory(cat.id, currentUser?.id);
                            if (selectedCategoryId === cat.id) setSelectedCategoryId(null);
                            addToast(tx(language, "Category deleted.", "Kategori dihapus."), 'info');
                          }}
                          className="w-full px-3 py-2 flex items-center gap-2 text-rose-300 hover:bg-rose-500/10 text-left cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{tx(language, "Delete category", "Hapus kategori")}</span>
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </>
      ) : viewMode === 'feed' ? (
        <>
          <div className="flex items-center justify-between gap-2">
            <h1 className="text-lg font-black text-white flex items-center gap-2">
              <Film className="w-5 h-5 text-[#38bdf8]" />
              <span>{tx(language, "Subscriptions Feed", "Feed Langganan")}</span>
            </h1>
            <button
              type="button"
              data-sfx="navigation"
              onClick={() => setViewMode('subscriptions')}
              className="px-3 py-1.5 rounded-full bg-[#131d33] hover:bg-[#1a2844] border border-[#243454] text-xs font-bold text-[#38bdf8] cursor-pointer"
            >
              {tx(language, "All subscriptions", "Semua Diikuti")}
            </button>
          </div>

          {allFeedVideos.length === 0 ? (
            <div className="p-8 rounded-3xl bg-[#0c1220] border border-[#242e44] text-center text-xs text-slate-400">
              {tx(language, "Followed channels have no video uploads yet.", "Kanal yang diikuti belum memiliki unggahan video.")}
            </div>
          ) : (
            <div className="space-y-5">
              {shortVideos.length > 0 && (
                <div className="grid grid-cols-2 gap-2">
                  {shortVideos.map((v, index) => (
                    <AnimatedListItem key={v.id} index={index} allowStagger={allowFeedStagger}>
                      <SubscriptionShortCard
                        video={v}
                        language={language}
                        onOpenShort={() => navigate(`/shorts?start=${encodeURIComponent(v.id)}`)}
                        onOpenOptions={() => setActionShort(v)}
                      />
                    </AnimatedListItem>
                  ))}
                </div>
              )}
              {regularVideos.length > 0 && (
                <div className="grid grid-cols-1 gap-y-5">
                  {regularVideos.map((v, index) => (
                    <AnimatedListItem key={v.id} index={index} allowStagger={allowFeedStagger}>
                      <VideoCard
                        video={v}
                        showDemoBadge={showDemoBadge}
                        mobileRounded
                        feedContext="single_column"
                        onClick={() => navigate(`/watch/${v.id}`)}
                      />
                    </AnimatedListItem>
                  ))}
                </div>
              )}
            </div>
          )}
        </>
      ) : (
        <>
          {/* All subscriptions Header (NO back arrow per Image 3 red X) */}
          <div className="flex items-center justify-between gap-2">
            <h1 className="text-lg font-black text-white tracking-tight">
              {tx(language, "All subscriptions", "Semua Diikuti")}
            </h1>

            <div className="flex items-center gap-1.5 relative">
              {channels.length > 0 && (
                <button
                  type="button"
                  data-sfx="navigation"
                  onClick={() => setViewMode('feed')}
                  className="px-3 py-1.5 rounded-full bg-[#131c30] hover:bg-[#19253f] border border-[#24324d] text-[11px] font-bold text-[#38bdf8] cursor-pointer"
                >
                  {tx(language, "Video Feed", "Feed Video")}
                </button>
              )}

              <button
                type="button"
                data-sfx="regular"
                data-testid="subs_header_more_btn"
                onClick={() => setHeaderMenuOpen((p) => !p)}
                aria-label={tx(language, "Subscription options", "Opsi langganan")}
                className="w-9 h-9 rounded-full hover:bg-[#141d31] text-slate-200 flex items-center justify-center cursor-pointer"
              >
                <MoreVertical className="w-5 h-5" />
              </button>

              {headerMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setHeaderMenuOpen(false)}
                  />
                  <div className="absolute right-0 top-10 z-40 w-52 rounded-2xl bg-[#11192c] border border-[#24324f] shadow-2xl py-1 text-xs">
                    {channels.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setHeaderMenuOpen(false);
                          setViewMode('feed');
                        }}
                        className="w-full px-3.5 py-2.5 flex items-center gap-2.5 text-slate-200 hover:bg-white/10 text-left cursor-pointer"
                      >
                        <Film className="w-4 h-4 text-[#38bdf8]" />
                        <span>{tx(language, "View Video Feed", "Lihat Feed Video & Shorts")}</span>
                      </button>
                    )}
                    {currentUser && (
                      <>
                        <button
                          type="button"
                          data-testid="subs_export_opml_btn"
                          onClick={() => {
                            setHeaderMenuOpen(false);
                            handleExportOpml();
                          }}
                          className="w-full px-3.5 py-2.5 flex items-center gap-2.5 text-slate-200 hover:bg-white/10 text-left cursor-pointer"
                        >
                          <Download className="w-4 h-4 text-[#38bdf8]" />
                          <span>{tx(language, "Export OPML", "Ekspor OPML")}</span>
                        </button>
                        <button
                          type="button"
                          data-testid="subs_import_opml_btn"
                          onClick={() => {
                            setHeaderMenuOpen(false);
                            setOpmlImportOpen(true);
                          }}
                          className="w-full px-3.5 py-2.5 flex items-center gap-2.5 text-slate-200 hover:bg-white/10 text-left cursor-pointer"
                        >
                          <Upload className="w-4 h-4 text-[#f472b6]" />
                          <span>{tx(language, "Import OPML", "Impor OPML")}</span>
                        </button>
                      </>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Your category horizontal strip */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-black text-white">
                {tx(language, "Your category", "Kategori Anda")}
              </h2>
              <button
                type="button"
                data-sfx="navigation"
                data-testid="subs_view_all_categories_btn"
                onClick={() => setViewMode('categories')}
                className="text-xs font-bold text-[#38bdf8] hover:text-[#7dd3fc] cursor-pointer"
              >
                {tx(language, "View all", "Lihat semua")}
              </button>
            </div>

            <div className="flex items-start gap-3 overflow-x-auto no-scrollbar pb-1">
              {/* + Create category card */}
              <button
                type="button"
                data-sfx="regular"
                data-testid="subs_create_category_card"
                onClick={() => {
                  setEditingCategory(null);
                  setCreateCategoryPreselect([]);
                  setCreateCategoryOpen(true);
                }}
                className="w-28 shrink-0 text-left space-y-1.5 cursor-pointer group"
              >
                <div className="w-28 aspect-video rounded-xl bg-[#0e1526] group-hover:bg-[#152038] border border-dashed border-[#2b3b5c] flex items-center justify-center transition-colors">
                  <Plus className="w-6 h-6 text-white" />
                </div>
                <div className="text-xs font-bold text-white leading-tight truncate">
                  {tx(language, "Create category", "Buat kategori")}
                </div>
                <div className="text-[10px] text-slate-400 truncate">
                  {tx(language, "Categories of channels", "Kelompokkan kanal")}
                </div>
              </button>

              {categories.map((cat) => {
                const isSelected = selectedCategoryId === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    data-sfx="regular"
                    onClick={() =>
                      setSelectedCategoryId((prev) => (prev === cat.id ? null : cat.id))
                    }
                    className={`w-28 shrink-0 text-left space-y-1.5 cursor-pointer rounded-xl transition-opacity ${
                      selectedCategoryId && !isSelected ? 'opacity-65 hover:opacity-100' : ''
                    }`}
                  >
                    <div
                      className={`rounded-xl ${
                        isSelected ? 'ring-2 ring-[#38bdf8] ring-offset-2 ring-offset-[#00040C]' : ''
                      }`}
                    >
                      <CategoryCollageThumb
                        category={cat}
                        channelMap={channelMap}
                        sizeClass="w-28 aspect-video"
                      />
                    </div>
                    <div className="text-xs font-bold text-white leading-tight truncate">
                      {cat.title}
                    </div>
                    <div className="text-[10px] text-slate-400 truncate">
                      {cat.privacy === 'private'
                        ? tx(language, "Private", "Privat")
                        : tx(language, "Public", "Publik")}{' '}
                      • {cat.channelIds.length} {tx(language, "ch", "kanal")}
                    </div>
                  </button>
                );
              })}
            </div>

            {activeCategoryFilter && (
              <div className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-[#112238] border border-[#2596be]/40 text-xs">
                <span className="text-slate-200 font-semibold truncate">
                  {tx(language, "Category filter:", "Filter kategori:")}{' '}
                  <strong className="text-[#38bdf8]">{activeCategoryFilter.title}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedCategoryId(null)}
                  className="text-slate-300 hover:text-white ml-2 shrink-0 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {loading ? (
            <div className="space-y-2.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="h-14 rounded-2xl bg-[#0c1220] border border-[#1a2234] animate-pulse"
                />
              ))}
            </div>
          ) : channels.length === 0 ? (
            <div className="space-y-5">
              <div className="p-6 rounded-3xl bg-[#0c1220] border border-[#242e44] text-center space-y-3">
                <div className="flex justify-center">
                  <TakoMascot expression="happy" size={90} interactive />
                </div>
                <h2 className="text-base font-extrabold text-white">
                  {currentUser
                    ? tx(language, "No Followed Channels Yet", "Belum Ada Kanal yang Diikuti")
                    : tx(language, "Sign In to View Followed Channels", "Masuk untuk Melihat Daftar Mengikuti")}
                </h2>
                <p className="text-xs text-slate-400 max-w-md mx-auto">
                  {tx(language, "Follow your favorite creators below so they appear right in your subscriptions list and categories.", "Ikuti kreator favorit Anda di bawah ini agar muncul langsung di daftar Mengikuti & kategori Anda.")}
                </p>
              </div>

              {discoverChannels.length > 0 && (
                <div className="grid grid-cols-1 gap-3">
                  {discoverChannels.map((ch) => (
                    <DiscoverChannelCard
                      key={ch.id}
                      ch={ch}
                      language={language}
                      isFollowing={channels.some((f) => f.id === ch.id)}
                      onOpenChannel={() => navigate(`/channel/${ch.handle.replace(/^@/, '')}`)}
                      onFollow={async () => {
                        try {
                          const next = await toggleSubscribeChannel(ch);
                          if (next) soundManager.playToggleOn();
                          else soundManager.playToggleOff();
                          addToast(
                            next
                              ? txf(language, "following_2", "Mengikuti {title}!", { title: ch.title })
                              : txf(language, "unfollowed_2", "Berhenti mengikuti {title}", { title: ch.title }),
                            next ? 'success' : 'info'
                          );
                          loadData();
                        } catch (err: any) {
                          addToast(
                            err?.message || (tx(language, "Sign in to follow", "Masuk akun untuk mengikuti")),
                            'warning'
                          );
                        }
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-2">
              {/* Sort Dropdown Row */}
              <div className="relative inline-block">
                <button
                  type="button"
                  data-sfx="regular"
                  onClick={() => setChannelSortMenuOpen((p) => !p)}
                  className="px-3 py-1.5 rounded-xl bg-[#131c30] hover:bg-[#19253f] border border-[#24324d] text-xs font-bold text-slate-100 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>
                    {channelSort === 'relevant'
                      ? tx(language, "Most relevant", "Paling relevan")
                      : channelSort === 'az'
                        ? 'A - Z'
                        : tx(language, "Recently followed", "Baru diikuti")}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-300" />
                </button>

                {channelSortMenuOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-30"
                      onClick={() => setChannelSortMenuOpen(false)}
                    />
                    <div className="absolute left-0 top-10 z-40 w-44 rounded-xl bg-[#11192c] border border-[#24324f] shadow-2xl py-1 text-xs">
                      {(
                        [
                          { id: 'relevant', label: tx(language, "Most relevant", "Paling relevan") },
                          { id: 'az', label: 'A - Z' },
                          { id: 'recent', label: tx(language, "Recently followed", "Baru diikuti") },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setChannelSort(opt.id);
                            setChannelSortMenuOpen(false);
                          }}
                          className="w-full px-3 py-2 flex items-center justify-between text-slate-200 hover:bg-white/10 text-left cursor-pointer"
                        >
                          <span>{opt.label}</span>
                          {channelSort === opt.id && (
                            <Check className="w-3.5 h-3.5 text-[#38bdf8]" />
                          )}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Followed Channels Vertical List */}
              {displayedChannels.length === 0 ? (
                <div className="p-6 rounded-2xl bg-[#0c1220] border border-[#1f2c48] text-center text-xs text-slate-400">
                  {tx(language, "No channels in this category yet.", "Belum ada kanal di kategori ini.")}
                </div>
              ) : (
                <div className="divide-y divide-[#141d30]">
                  {displayedChannels.map((ch) => {
                    const notifLevel = notifMap[ch.id] || 'all';
                    return (
                      <div
                        key={ch.id}
                        className="flex items-center justify-between gap-3 py-2.5 px-1 rounded-xl hover:bg-[#0d1424] transition-colors"
                      >
                        <button
                          type="button"
                          data-sfx="navigation"
                          onClick={() => navigate(`/channel/${ch.handle.replace(/^@/, '')}`)}
                          className="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer"
                        >
                          <ChannelRowAvatar src={ch.avatarUrl} title={ch.title} />
                          <div className="min-w-0">
                            <div className="text-xs sm:text-sm font-bold text-white truncate">
                              {ch.title}
                            </div>
                            <div className="text-[11px] text-slate-400 truncate">{ch.handle}</div>
                          </div>
                        </button>

                        <button
                          type="button"
                          data-sfx="regular"
                          data-testid={`subs_channel_manage_${ch.id}`}
                          onClick={() => setManageChannel(ch)}
                          aria-label={txf(language, "manage", "Kelola {title}", { title: ch.title })}
                          className="kuro-press min-h-[38px] px-2.5 rounded-full bg-[#141d31] hover:bg-[#1c2842] border border-[#24324d] text-slate-200 inline-flex items-center gap-1 shrink-0 cursor-pointer"
                        >
                          {notifLevel === 'all' ? (
                            <BellRing className="w-4 h-4 text-[#38bdf8]" />
                          ) : notifLevel === 'none' ? (
                            <BellOff className="w-4 h-4 text-slate-400" />
                          ) : (
                            <Bell className="w-4 h-4 text-slate-200" />
                          )}
                          <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* Short Card Action Options Bottom Sheet */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {actionShort && (
              <AnimatedBackdrop
                key="subs_action_short_backdrop"
                data-sfx="cancel"
                className="fixed inset-0 z-[95] bg-black/75 flex items-end justify-center font-['KuroFont']"
                onClick={() => setActionShort(null)}
              >
                <AnimatedBottomSheet
                  ariaLabel={actionShort.title}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-lg rounded-t-3xl bg-[#0e1422] border-t border-[#24324d] p-4 space-y-2"
                >
                  <div className="flex items-center justify-between pb-2 border-b border-[#1c263b]">
                    <div className="min-w-0 pr-2">
                      <div className="text-xs font-black text-white truncate">{actionShort.title}</div>
                      <div className="text-[11px] text-slate-400 truncate">
                        {actionShort.channelName}
                      </div>
                    </div>
                    <button
                      type="button"
                      data-sfx="cancel"
                      onClick={() => setActionShort(null)}
                      aria-label={tx(language, "Close options", "Tutup opsi")}
                      className="w-8 h-8 rounded-full bg-[#1a2236] text-slate-300 flex items-center justify-center shrink-0 cursor-pointer kuro-press"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    data-sfx="navigation"
                    onClick={() => {
                      const id = actionShort.id;
                      setActionShort(null);
                      navigate(`/shorts?start=${encodeURIComponent(id)}`);
                    }}
                    className="kuro-press w-full min-h-[44px] px-3 rounded-xl hover:bg-[#182136] flex items-center gap-3 text-xs font-bold text-white cursor-pointer transition-colors"
                  >
                    <Play className="w-4 h-4 text-[#38bdf8]" />
                    <span>{tx(language, "Play in Shorts", "Putar di Shorts")}</span>
                  </button>

                  <button
                    type="button"
                    data-sfx="navigation"
                    onClick={() => {
                      const id = actionShort.id;
                      setActionShort(null);
                      navigate(`/watch/${id}`);
                    }}
                    className="kuro-press w-full min-h-[44px] px-3 rounded-xl hover:bg-[#182136] flex items-center gap-3 text-xs font-bold text-white cursor-pointer transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 text-[#38bdf8]" />
                    <span>{tx(language, "Open Video Details", "Buka Detail Video")}</span>
                  </button>

                  <button
                    type="button"
                    data-sfx="none"
                    onClick={async () => {
                      const target = actionShort;
                      setActionShort(null);
                      try {
                        const added = await toggleWatchLater(target.id);
                        if (added) soundManager.playToggleOn();
                        else soundManager.playToggleOff();
                        addToast(
                          added
                            ? tx(language, "Saved to Watch Later", "Disimpan ke Tonton Nanti")
                            : tx(language, "Removed from Watch Later", "Dihapus dari Tonton Nanti"),
                          'info'
                        );
                      } catch (err: any) {
                        addToast(
                          err?.message || (tx(language, "Sign in to save", "Masuk akun untuk menyimpan")),
                          'warning'
                        );
                      }
                    }}
                    className="kuro-press w-full min-h-[44px] px-3 rounded-xl hover:bg-[#182136] flex items-center gap-3 text-xs font-bold text-white cursor-pointer transition-colors"
                  >
                    <Bookmark className="w-4 h-4 text-amber-300" />
                    <span>{tx(language, "Save to Watch Later", "Simpan ke Tonton Nanti")}</span>
                  </button>

                  <button
                    type="button"
                    data-sfx="confirm"
                    onClick={async () => {
                      const id = actionShort.id;
                      setActionShort(null);
                      const url = `${window.location.origin}/#/watch/${id}`;
                      await navigator.clipboard?.writeText(url).catch(() => {});
                      addToast(tx(language, "Link copied!", "Tautan disalin!"), 'success');
                    }}
                    className="w-full min-h-[44px] px-3 rounded-xl hover:bg-[#182136] flex items-center gap-3 text-xs font-bold text-white cursor-pointer kuro-press transition-colors"
                  >
                    <Share2 className="w-4 h-4 text-emerald-300" />
                    <span>{tx(language, "Share Link", "Bagikan Tautan")}</span>
                  </button>
                </AnimatedBottomSheet>
              </AnimatedBackdrop>
            )}
          </AnimatePresence>,
          document.body
        )}

      {/* Follow Management Sheet (Add to category / Notifications / Unfollow) */}
      <FollowManagementSheet
        isOpen={Boolean(manageChannel)}
        channel={manageChannel}
        notificationLevel={manageChannel ? notifMap[manageChannel.id] || 'all' : 'all'}
        language={language}
        onClose={() => setManageChannel(null)}
        onSelectNotificationLevel={async (lvl) => {
          if (!manageChannel) return;
          await setChannelNotificationLevel(manageChannel, lvl, currentUser?.id);
          setNotifMap((prev) => ({ ...prev, [manageChannel.id]: lvl }));
          soundManager.playConfirm();
          setManageChannel(null);
          addToast(
            tx(language, "Notification preference updated.", "Preferensi notifikasi diperbarui."),
            'success'
          );
        }}
        onOpenSaveToCategory={() => {
          const ch = manageChannel;
          setManageChannel(null);
          if (ch) setSaveToCatChannel(ch);
        }}
        onUnfollow={async () => {
          const ch = manageChannel;
          setManageChannel(null);
          if (!ch) return;
          try {
            await toggleSubscribeChannel(ch);
            soundManager.playToggleOff();
            addToast(txf(language, "unfollowed_2", "Berhenti mengikuti {title}", { title: ch.title }), 'info');
            loadData();
          } catch (err: any) {
            addToast(err?.message || (tx(language, "Failed to unfollow", "Gagal berhenti mengikuti")), 'error');
          }
        }}
      />

      {/* Save Channel To Categories Sheet */}
      <SaveChannelToCategoriesSheet
        isOpen={Boolean(saveToCatChannel)}
        channel={saveToCatChannel}
        categories={categories}
        channelMap={channelMap}
        language={language}
        uid={currentUser?.id}
        onClose={() => setSaveToCatChannel(null)}
        onRequestNewCategory={() => {
          const preselect = saveToCatChannel ? [saveToCatChannel.id] : [];
          setSaveToCatChannel(null);
          setEditingCategory(null);
          setCreateCategoryPreselect(preselect);
          setCreateCategoryOpen(true);
        }}
        onSaved={(nextCats) => {
          setCategories(nextCats);
          addToast(tx(language, "Channel categories updated!", "Kategori kanal diperbarui!"), 'success');
        }}
      />

      {/* Create / Edit Category Step Flow Modal */}
      <CreateCategoryFlowModal
        isOpen={createCategoryOpen}
        channels={channels.length > 0 ? channels : discoverChannels}
        preselectedChannelIds={createCategoryPreselect}
        editingCategory={editingCategory}
        language={language}
        uid={currentUser?.id}
        onClose={() => {
          setCreateCategoryOpen(false);
          setEditingCategory(null);
        }}
        onCreated={() => {
          setCategories(getSubscriptionCategories(currentUser?.id));
          addToast(
            editingCategory
              ? tx(language, "Category updated!", "Kategori diperbarui!")
              : tx(language, "New category created!", "Kategori baru dibuat!"),
            'success'
          );
        }}
      />

      <OpmlImportModal
        open={opmlImportOpen}
        followedChannelIds={channels.map((c) => c.id)}
        onClose={() => setOpmlImportOpen(false)}
        onImported={() => {
          loadData();
        }}
      />
    </div>
  );
};
