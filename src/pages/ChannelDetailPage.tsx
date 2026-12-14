import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { logger } from '../utils/logger';
import {
  AnimatedBackdrop,
  AnimatedBottomSheet,
} from '../components/common/MotionPrimitives';
import {
  BarChart3,
  Check,
  ChevronDown,
  ChevronRight,
  Clapperboard,
  Clock,
  Download,
  Film,
  Layers,
  ListPlus,
  Lock,
  MoreVertical,
  PencilLine,
  Radio,
  Share2,
  Users,
  MessageCircle,
} from 'lucide-react';
import { authService, dataService, AuthUser } from '../services';
import { idbGetAll } from '../services/local/indexedDb';
import { ProfileEditModal } from '../components/profile/ProfileEditModal';
import { GuestAuthModal } from '../components/auth/GuestAuthModal';
import { BilibiliVideoItem, BilibiliVideoList } from '../components/channel/BilibiliVideoList';
import { ChannelAnalyticsModal } from '../components/channel/ChannelAnalyticsModal';
import { ChannelCommunityModal } from '../components/channel/ChannelCommunityModal';
import { ChannelAboutModal } from '../components/channel/ChannelAboutModal';
import { PlaybackProgressBar } from '../components/video/PlaybackProgressBar';
import { PlaylistPickerModal } from '../components/video/PlaylistPickerModal';
import { PlaylistDetailView, PlaylistStackedThumb } from '../components/video/PlaylistDetailView';
import {
  CreateCategoryFlowModal,
  FollowManagementSheet,
  SaveChannelToCategoriesSheet,
} from '../components/channel/SubscriptionManageSheets';
import {
  getChannelNotificationLevel,
  getSubscriptionCategories,
  setChannelNotificationLevel,
  SubscriptionCategory,
  SubscriptionNotificationLevel,
} from '../services/subscriptionCategoryService';
import { enSeed, getLocaleIntlTag, getLocaleUi, useT, tx, txf } from '../i18n';
import { useToastStore } from '../store/useToastStore';
import { safeMediaUrl, useMediaUrl } from '../hooks/useMediaUrl';
import { soundManager } from '../services/soundManager';
import { getFollowedChannels, toggleWatchLater, toVideoItem } from '../services/videoService';
import { getCreatorPlaylists } from '../services/studioService';
import {
  createOrOpenDirectConversation,
  getPostsFeed,
  getUserPostEngagementMap,
  publishDueScheduledPosts,
  subscribeSafetySets,
} from '../services/socialService';
import { ChannelDoc, CommunityPostDoc, PlaylistDoc, ReportDoc, VideoDoc, VideoItem } from '../types';
import { FollowButton } from '../components/common/InteractiveActionButtons';
import { StudioIcon } from '../components/icons/KuroIcons';
import { PostCard } from '../components/social/PostCard';
import { ComposerInitialMode, PostComposerModal } from '../components/social/PostComposerModal';
import { ExternalLinkModal } from '../components/common/ExternalLinkModal';
import { ReportModal } from '../components/video/ReportModal';
import { getPublicUserGamificationSummary } from '../services/gamificationService';
import { DEFAULT_ACHIEVEMENTS } from '../services/gamificationCatalog';
import { BadgeIcon } from '../components/gamification/BadgeIcon';
import { GamificationProfileDoc } from '../types';
import {
  getCachedUserSettings,
  getNetworkEnvironmentInfo,
  resolveEffectiveDownloadQuality,
} from '../services/settingsService';

function formatCompactMetric(count: number): string {
  if (!Number.isFinite(count) || count <= 0) return '0';
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (count >= 1_000) return `${(count / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  return String(Math.round(count));
}

const ChannelMediaImg: React.FC<{
  src?: string;
  alt: string;
  className?: string;
}> = React.memo(({ src, alt, className }) => {
  const resolved = useMediaUrl(src);
  const safeSrc = safeMediaUrl(resolved, src);
  if (!safeSrc) {
    return <div className={className} />;
  }
  return (
    <img
      src={safeSrc}
      alt={alt}
      loading="eager"
      decoding="sync"
      className={className}
    />
  );
});

interface VideoSample {
  id: string;
  title: string;
  channelName: string;
  views: string;
  viewsNum: number;
  commentsFormatted: string;
  commentsNum: number;
  date: string;
  timestamp: string;
  duration: string;
  thumbnailUrl: string;
  isPopular?: boolean;
  isPublic?: boolean;
}

type ChannelTabId = 'beranda' | 'video' | 'short' | 'live' | 'playlist' | 'postingan';

const CHANNEL_TABS: { id: ChannelTabId; uiKey: 'home' | 'video' | 'short' | 'live' | 'playlist' | 'posts'; enLabel: string; idLabel: string }[] = [
  { id: 'beranda', uiKey: 'home', enLabel: enSeed.ui.channelTabs.home, idLabel: 'Beranda' },
  { id: 'video', uiKey: 'video', enLabel: enSeed.ui.channelTabs.video, idLabel: 'Video' },
  { id: 'short', uiKey: 'short', enLabel: enSeed.ui.channelTabs.short, idLabel: 'Short' },
  { id: 'live', uiKey: 'live', enLabel: enSeed.ui.channelTabs.live, idLabel: 'Live' },
  { id: 'playlist', uiKey: 'playlist', enLabel: enSeed.ui.channelTabs.playlist, idLabel: 'Playlist' },
  { id: 'postingan', uiKey: 'posts', enLabel: enSeed.ui.channelTabs.posts, idLabel: 'Postingan' },
];

const DEFAULT_BANNER = './thumbnails/ch_banner_1.jpg';

const ChannelDetailPageInner: React.FC = () => {
  const { username } = useParams<{ username: string }>();
  const navigate = useNavigate();
  const { language, t, tf } = useT();
  const addToast = useToastStore((s) => s.addToast);
  const mountedRef = useRef(true);

  const [currentUser, setCurrentUser] = useState<AuthUser | null>(authService.getCurrentUser());
  const [channelData, setChannelData] = useState<any | null>(null);
  const [profileUser, setProfileUser] = useState<any | null>(null);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [subscribersCount, setSubscribersCount] = useState(0);
  const [dbChannelVideos, setDbChannelVideos] = useState<VideoSample[]>([]);
  const [dbChannelShorts, setDbChannelShorts] = useState<VideoSample[]>([]);
  const [ownerGamification, setOwnerGamification] = useState<GamificationProfileDoc | null>(null);

  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<ChannelTabId>(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam && ['beranda', 'video', 'short', 'live', 'playlist', 'postingan'].includes(tabParam)) {
      return tabParam as ChannelTabId;
    }
    return 'beranda';
  });
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState(false);
  const [isCommunityOpen, setIsCommunityOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isGuestAuthModalOpen, setIsGuestAuthModalOpen] = useState(false);
  const [selectedBerandaVideoOptions, setSelectedBerandaVideoOptions] = useState<VideoSample | null>(null);
  const [playlistVideoId, setPlaylistVideoId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [dbPlaylists, setDbPlaylists] = useState<PlaylistDoc[]>([]);
  const [dbCommunityPosts, setDbCommunityPosts] = useState<CommunityPostDoc[]>([]);
  const [postFilter, setPostFilter] = useState<'published' | 'scheduled' | 'pinned' | 'poll' | 'all'>('published');
  const [likedPostMap, setLikedPostMap] = useState<Record<string, boolean>>({});
  const [votedPollMap, setVotedPollMap] = useState<Record<string, string>>({});
  const [postComposerOpen, setPostComposerOpen] = useState(false);
  const [composerInitialMode, setComposerInitialMode] = useState<ComposerInitialMode>('default');
  const [editingPost, setEditingPost] = useState<CommunityPostDoc | null>(null);
  const [externalUrl, setExternalUrl] = useState<string | null>(null);
  const [reportTarget, setReportTarget] = useState<{
    targetType: ReportDoc['targetType'];
    targetId: string;
    targetTitle?: string;
  } | null>(null);
  const [followManageOpen, setFollowManageOpen] = useState(false);
  const [saveToCatOpen, setSaveToCatOpen] = useState(false);
  const [createCategoryOpen, setCreateCategoryOpen] = useState(false);
  const [notifLevel, setNotifLevel] = useState<SubscriptionNotificationLevel>('all');
  const [categories, setCategories] = useState<SubscriptionCategory[]>(() =>
    getSubscriptionCategories(authService.getCurrentUser()?.id)
  );
  const [followedChannelList, setFollowedChannelList] = useState<ChannelDoc[]>([]);
  const [playlistSort, setPlaylistSort] = useState<'recent' | 'az' | 'most_videos'>('recent');
  const [playlistSortMenuOpen, setPlaylistSortMenuOpen] = useState(false);
  const [playlistRowMenuId, setPlaylistRowMenuId] = useState<string | null>(null);
  const [activeDetailPlaylist, setActiveDetailPlaylist] = useState<PlaylistDoc | null>(null);
  const [allDbVideoMap, setAllDbVideoMap] = useState<Record<string, VideoItem>>({});
  const [communityPosts, setCommunityPosts] = useState<
    { id: string; author: string; avatar: string; text: string; createdAt: string; isCreator: boolean }[]
  >([
    {
      id: 'cp1',
      author: 'Hoshino Atelier',
      avatar: './thumbnails/avatar_crest.jpg',
      text: t(
        'Thank you for supporting this week\'s special episode release! Stay tuned for behind-the-scenes clips in the Videos & Shorts tab.',
        'Terima kasih sudah mendukung perilisan episode spesial minggu ini! Nantikan cuplikan di balik layar di tab Video & Short.'
      ),
      createdAt: t('2 hours ago', '2 jam lalu'),
      isCreator: true,
    },
  ]);

  const handleTabChange = useCallback((nextTab: ChannelTabId) => {
    setActiveTab((prev) => (nextTab === prev ? prev : nextTab));
  }, []);

  const cleanUsername = (username || '').replace(/^@/, '').toLowerCase();

  const loadProfile = useCallback(
    async (isCancelled?: () => boolean) => {
      setLoading(true);
      try {
        const [allUsers, allChannels, allVideos] = await Promise.all([
          idbGetAll<any>('users'),
          idbGetAll<any>('channels'),
          idbGetAll<VideoDoc>('videos'),
        ]);
        if (isCancelled?.() || !mountedRef.current) return;
        const safeUsers = Array.isArray(allUsers) ? allUsers : [];
        const safeChannels = Array.isArray(allChannels) ? allChannels : [];

        // Check channel handle or id first (supports demo channels & real channels)
        let matchedChannel = cleanUsername
          ? safeChannels.find(
              (c) =>
                (c?.handle ?? '').replace(/^@/, '').toLowerCase() === cleanUsername ||
                (c?.id ?? '').toLowerCase() === cleanUsername
            )
          : null;

        let targetUser = cleanUsername
          ? safeUsers.find((u) => (u?.username ?? '').toLowerCase() === cleanUsername)
          : currentUser;

        if (!targetUser && matchedChannel) {
          targetUser = {
            id: matchedChannel.ownerUid || matchedChannel.id,
            username: (matchedChannel.handle || cleanUsername).replace(/^@/, ''),
            displayName: matchedChannel.title,
            avatarUrl: matchedChannel.avatarUrl,
            bannerUrl: matchedChannel.bannerUrl,
            bio: matchedChannel.description,
            links: matchedChannel.links || [],
          };
        }

        if (!targetUser && safeUsers.length > 0) {
          targetUser =
            safeUsers.find((u) => u?.username === 'hoshino.atelier' || u?.username === 'kuro_studio') ||
            safeUsers[0];
        }

        if (targetUser) {
          setProfileUser(targetUser);
          const channel =
            matchedChannel ||
            safeChannels.find((c) => c.id === targetUser.id || c.ownerUid === targetUser.id);
          if (isCancelled?.() || !mountedRef.current) return;
          const chan = channel || {
            id: targetUser.id,
            ownerUid: targetUser.id,
            handle: `@${targetUser.username ?? 'user'}`,
            title: targetUser.displayName ?? 'Kuro Channel',
            description:
              targetUser.bio ||
              t(
                'High-quality animation, music video, and independent documentary channel.',
                'Saluran animasi, music video, dan dokumentasi independen berkualitas tinggi.'
              ),
            avatarUrl: targetUser.avatarUrl,
            bannerUrl: targetUser.bannerUrl || DEFAULT_BANNER,
            subscribersCount: 1010,
            videosCount: 0,
            viewsCount: 0,
            verified: true,
            links: targetUser.links || [],
          };
          setChannelData(chan);
          setSubscribersCount(chan.subscribersCount ?? 0);

          const ownerUid = chan.ownerUid || targetUser.id;

          // Load channel's real videos & shorts from IndexedDB
          const chDocs = (allVideos || []).filter(
            (v) => v.channelId === chan.id && v.moderationStatus !== 'removed'
          );
          const channelLongVideos = chDocs.filter((v) => v.type !== 'short');
          const popularCutoffViews = [...channelLongVideos]
            .sort((a, b) => (b.viewsCount || 0) - (a.viewsCount || 0))[1]?.viewsCount ?? 100000;

          setDbChannelVideos(
            channelLongVideos.map((v) => {
              const item = toVideoItem(v, language);
              const viewsNum = v.viewsCount || 0;
              const commentsNum = v.commentsCount || Math.max(12, Math.round(viewsNum * 0.004));
              return {
                id: item.id,
                title: item.title,
                channelName: item.channelName,
                views: formatCompactMetric(viewsNum),
                viewsNum,
                commentsFormatted: formatCompactMetric(commentsNum),
                commentsNum,
                date: v.createdAt || new Date().toISOString(),
                timestamp: item.timestamp,
                duration: item.duration,
                thumbnailUrl: item.thumbnailUrl,
                isPopular: viewsNum >= Math.min(popularCutoffViews, 50000) || viewsNum >= 100000,
                isPublic: v.visibility !== 'private',
              };
            })
          );
          setDbChannelShorts(
            chDocs
              .filter((v) => v.type === 'short')
              .map((v) => {
                const item = toVideoItem(v, language);
                const viewsNum = v.viewsCount || 0;
                const commentsNum = v.commentsCount || 0;
                return {
                  id: item.id,
                  title: item.title,
                  channelName: item.channelName,
                  views: `${viewsNum.toLocaleString(getLocaleIntlTag(language))}`,
                  viewsNum,
                  commentsFormatted: formatCompactMetric(commentsNum),
                  commentsNum,
                  date: v.createdAt || new Date().toISOString(),
                  timestamp: item.timestamp,
                  duration: item.duration,
                  thumbnailUrl: item.thumbnailUrl,
                  isPublic: v.visibility !== 'private',
                };
              })
          );

          if (currentUser && currentUser.id !== chan.id) {
            const subDoc = await dataService.getDocument('subscriptions', `${currentUser.id}_${chan.id}`);
            if (!isCancelled?.() && mountedRef.current) {
              setIsSubscribed(!!subDoc);
              const lvl = await getChannelNotificationLevel(chan.id, currentUser.id).catch(() => 'all' as const);
              if (mountedRef.current) setNotifLevel(lvl);
            }
          }

          // Load persisted Stage 7 playlists & Stage 8 Dynamics posts + safety state
          await publishDueScheduledPosts().catch(() => 0);
          const targetOwnerUid = chan.ownerUid || chan.id;
          const gamUid = ownerUid || targetOwnerUid;
          const [pls, posts, gamRes, followedChs] = await Promise.all([
            getCreatorPlaylists(targetOwnerUid).catch(() => []),
            getPostsFeed({ mode: 'channel', channelId: chan.id }).catch(() => []),
            gamUid ? getPublicUserGamificationSummary(gamUid).catch(() => null) : Promise.resolve(null),
            getFollowedChannels().catch(() => []),
          ]);
          const eng = posts.length > 0
            ? await getUserPostEngagementMap(posts.map((p) => p.id)).catch(() => ({ likedIds: {}, votedOptionByPost: {} }))
            : { likedIds: {}, votedOptionByPost: {} };
          const vidMap: Record<string, VideoItem> = {};
          for (const vd of allVideos || []) {
            if (vd?.id) vidMap[vd.id] = toVideoItem(vd, language);
          }
          if (!isCancelled?.() && mountedRef.current) {
            setOwnerGamification(gamRes?.profile ?? null);
            setDbPlaylists(pls);
            setDbCommunityPosts(posts);
            setLikedPostMap(eng.likedIds);
            setVotedPollMap(eng.votedOptionByPost);
            setFollowedChannelList(followedChs);
            setCategories(getSubscriptionCategories(currentUser?.id));
            setAllDbVideoMap(vidMap);
          }
        }
      } catch (e) {
        logger.error('ChannelDetailPage', 'Failed loading channel detail', { err: e });
      } finally {
        if (!isCancelled?.() && mountedRef.current) setLoading(false);
      }
    },
    [cleanUsername, currentUser, language]
  );

  useEffect(() => {
    mountedRef.current = true;
    let cancelled = false;
    loadProfile(() => cancelled);
    return () => {
      cancelled = true;
    };
  }, [loadProfile]);

  useEffect(() => {
    mountedRef.current = true;
    const unsub = authService.onAuthStateChanged((user) => {
      if (mountedRef.current) setCurrentUser(user);
    });
    return () => {
      mountedRef.current = false;
      unsub();
    };
  }, []);

  const DEMO_CREATOR_MODE_DEFAULT = true;
  const modeParam = searchParams.get('mode');
  const isOwner = Boolean(currentUser && profileUser && currentUser.id === profileUser.id);
  const isCreatorMode =
    modeParam === 'non-creator'
      ? false
      : modeParam === 'creator'
      ? true
      : isOwner ||
        (DEMO_CREATOR_MODE_DEFAULT &&
          !currentUser &&
          (!cleanUsername || cleanUsername === 'hoshino.atelier' || cleanUsername === 'kuro_studio'));

  const channelTitleText = channelData?.title ?? 'Hoshino Atelier';
  const resolvedBannerUrl = useMediaUrl(channelData?.bannerUrl);
  const resolvedAvatarUrl = useMediaUrl(channelData?.avatarUrl);
  const bannerSrc = safeMediaUrl(resolvedBannerUrl, channelData?.bannerUrl);
  const avatarSrc = safeMediaUrl(resolvedAvatarUrl, channelData?.avatarUrl);

  const handleToggleSubscribe = useCallback(async () => {
    if (!currentUser) {
      soundManager.playConfirm();
      setIsGuestAuthModalOpen(true);
      return;
    }
    if (!channelData) return;
    const targetChannelId = channelData.id || profileUser?.id;
    if (!targetChannelId) return;
    const subId = `${currentUser.id}_${targetChannelId}`;
    try {
      if (isSubscribed) {
        await dataService.deleteDocument('subscriptions', subId);
        if (!mountedRef.current) return;
        setIsSubscribed(false);
        soundManager.playToggleOff();
        const newCount = Math.max(0, (subscribersCount ?? 0) - 1);
        setSubscribersCount(newCount);
        await dataService.setDocument('channels', targetChannelId, { subscribersCount: newCount });
        if (mountedRef.current) {
          addToast(tf("unfollowed", "Berhenti mengikuti {channelTitleText}", { channelTitleText }), 'info');
        }
      } else {
        await dataService.createDocument(
          'subscriptions',
          {
            subscriberId: currentUser.id,
            channelId: targetChannelId,
            channelTitle: channelTitleText,
            channelAvatar: channelData.avatarUrl,
            notificationLevel: 'all',
            createdAt: new Date().toISOString(),
          },
          subId
        );
        if (!mountedRef.current) return;
        setIsSubscribed(true);
        soundManager.playToggleOn();
        const newCount = (subscribersCount ?? 0) + 1;
        setSubscribersCount(newCount);
        await dataService.setDocument('channels', targetChannelId, { subscribersCount: newCount });
        if (mountedRef.current) {
          addToast(tf("following", "Berhasil mengikuti {channelTitleText}", { channelTitleText }), 'success');
        }
      }
    } catch (err: any) {
      if (mountedRef.current) addToast(err?.message || t('Failed to update follow status', 'Gagal memproses aksi ikuti'), 'error');
    }
  }, [currentUser, profileUser, channelData, isSubscribed, subscribersCount, channelTitleText, addToast, t]);

  const handleShareChannel = useCallback(async () => {
    const shareUrl = `${window.location.origin}/#/${channelData?.handle || '@hoshino.atelier'}`;
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      }
    } catch {
      // ignore clipboard errors
    }
    addToast(t('Channel link copied to clipboard!', 'Tautan kanal disalin ke clipboard!'), 'success');
  }, [channelData?.handle, addToast, t]);

  const channelVideos: VideoSample[] = useMemo(
    () => [
      {
        id: 'cv1',
        title: t('Open Animation Collection #1 — Big Buck Bunny 4K', 'Koleksi Animasi Terbuka #1 — Big Buck Bunny 4K'),
        channelName: channelTitleText,
        views: '82.3K',
        viewsNum: 82300,
        commentsFormatted: '590',
        commentsNum: 590,
        date: '2026-11-08T10:00:00Z',
        timestamp: tx(language, "2 days ago", "2 hari lalu"),
        duration: '09:56',
        thumbnailUrl: './thumbnails/demo_vid_01.jpg',
        isPopular: true,
        isPublic: true,
      },
      {
        id: 'cv2',
        title: t('Open Animation Collection #2 — Sintel 4K Fantasy', 'Koleksi Animasi Terbuka #2 — Sintel 4K Fantasi'),
        channelName: channelTitleText,
        views: '64.7K',
        viewsNum: 64700,
        commentsFormatted: '425',
        commentsNum: 425,
        date: '2026-11-05T12:00:00Z',
        timestamp: tx(language, "5 days ago", "5 hari lalu"),
        duration: '14:48',
        thumbnailUrl: './thumbnails/demo_vid_03.jpg',
        isPopular: true,
        isPublic: true,
      },
      {
        id: 'cv3',
        title: t('Open Animation Collection #3 — Caminandes Llamigos', 'Koleksi Animasi Terbuka #3 — Caminandes Llamigos'),
        channelName: channelTitleText,
        views: '18.2K',
        viewsNum: 18200,
        commentsFormatted: '148',
        commentsNum: 148,
        date: '2026-10-28T09:00:00Z',
        timestamp: '10-28',
        duration: '02:30',
        thumbnailUrl: './thumbnails/demo_vid_04.jpg',
        isPopular: false,
        isPublic: true,
      },
      {
        id: 'cv4',
        title: t('Open Animation Collection #4 — Spring Mountain Prelude', 'Koleksi Animasi Terbuka #4 — Spring Mountain Prelude'),
        channelName: channelTitleText,
        views: '41.5K',
        viewsNum: 41500,
        commentsFormatted: '312',
        commentsNum: 312,
        date: '2026-10-20T15:00:00Z',
        timestamp: '10-20',
        duration: '07:44',
        thumbnailUrl: './thumbnails/demo_vid_07.jpg',
        isPopular: true,
        isPublic: true,
      },
    ],
    [channelTitleText, language, t]
  );

  const channelShorts: VideoSample[] = useMemo(
    () => [
      {
        id: 'cs1',
        title: t(
          '240 FPS Fast Motion Vertical Test — High Frame Precision',
          'Uji Gerak Cepat 240 FPS Vertikal — Presisi Frame Tinggi'
        ),
        channelName: channelTitleText || 'Hoshino Atelier',
        views: t('48.2K', '48,2 rb'),
        viewsNum: 48200,
        commentsFormatted: '310',
        commentsNum: 310,
        date: '2026-11-11T10:00:00Z',
        timestamp: t('1 day ago', '1 hari lalu'),
        duration: '00:10',
        thumbnailUrl: './thumbnails/demo_short_01.jpg',
        isPublic: true,
      },
      {
        id: 'cs2',
        title: t(
          '120 FPS Extreme Action — Slow Motion Clarity',
          'Aksi Ekstrem 120 FPS — Kejernihan Gerak Lambat'
        ),
        channelName: channelTitleText || 'Hoshino Atelier',
        views: t('31.7K', '31,7 rb'),
        viewsNum: 31700,
        commentsFormatted: '205',
        commentsNum: 205,
        date: '2026-11-09T10:00:00Z',
        timestamp: t('3 days ago', '3 hari lalu'),
        duration: '00:10',
        thumbnailUrl: './thumbnails/demo_short_02.jpg',
        isPublic: true,
      },
      {
        id: 'cs3',
        title: t(
          'Vertical Ocean Waves — HD Tropical Scenery',
          'Pantai Ombak Vertikal — Pemandangan Tropis HD'
        ),
        channelName: channelTitleText || 'Hoshino Atelier',
        views: t('19.4K', '19,4 rb'),
        viewsNum: 19400,
        commentsFormatted: '142',
        commentsNum: 142,
        date: '2026-11-06T10:00:00Z',
        timestamp: t('6 days ago', '6 hari lalu'),
        duration: '00:22',
        thumbnailUrl: './thumbnails/demo_short_03.jpg',
        isPublic: true,
      },
    ],
    [channelTitleText, t]
  );

  const mappedBilibiliVideos: BilibiliVideoItem[] = useMemo(
    () =>
      dbChannelVideos.map((v) => ({
        id: v.id,
        title: v.title,
        views: v.viewsNum,
        viewsFormatted: v.views,
        comments: v.commentsNum,
        commentsFormatted: v.commentsFormatted,
        date: v.date,
        dateLabel: v.timestamp,
        duration: v.duration,
        thumbnailUrl: v.thumbnailUrl,
        isPopular: v.isPopular,
        isPublic: v.isPublic !== false,
      })),
    [dbChannelVideos]
  );

  const { rawBio, collapsedBioText } = useMemo(() => {
    const raw = (channelData?.description ?? '').trim();
    const normalized = raw.replace(/\s+/g, ' ');
    const collapseLimit = 115;
    const needsClamp = normalized.length > collapseLimit;
    const collapsed = needsClamp
      ? normalized.slice(0, collapseLimit).replace(/\s+\S*$/, '')
      : normalized;
    return { rawBio: raw, collapsedBioText: collapsed };
  }, [channelData?.description]);

  const fanForumOpen = Boolean(
    profileUser?.preferences?.privacy?.allowFanPosts ?? channelData?.allowFanPosts
  );
  const canCompose = isOwner || fanForumOpen;

  useEffect(() => {
    if (!currentUser?.id) return;
    return subscribeSafetySets(currentUser.id, () => {
      loadProfile();
    });
  }, [currentUser?.id, loadProfile]);

  useEffect(() => {
    if (!selectedBerandaVideoOptions) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundManager.playCancel();
        setSelectedBerandaVideoOptions(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedBerandaVideoOptions]);

  const openFullComposer = useCallback(
    (mode: ComposerInitialMode = 'default') => {
      if (!currentUser) {
        soundManager.playConfirm();
        setIsGuestAuthModalOpen(true);
        return;
      }
      soundManager.playRegular();
      setEditingPost(null);
      setComposerInitialMode(mode);
      setPostComposerOpen(true);
    },
    [currentUser]
  );

  const handleStartDirectMessage = useCallback(async () => {
    if (!currentUser) {
      soundManager.playConfirm();
      setIsGuestAuthModalOpen(true);
      return;
    }
    const targetUid = channelData?.ownerUid || profileUser?.id;
    if (!targetUid || targetUid === currentUser.id) return;
    try {
      const conv = await createOrOpenDirectConversation(targetUid);
      soundManager.playNavigation();
      navigate(`/messages/${conv.id}`);
    } catch (err: any) {
      addToast(err?.message || t('Unable to open DM conversation.', 'Tidak dapat membuka percakapan DM.'), 'warning');
    }
  }, [currentUser, channelData?.ownerUid, profileUser?.id, navigate, addToast, t]);

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center text-slate-400 font-['KuroFont']"
        style={{ backgroundColor: '#01050e' }}
      >
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-semibold text-slate-300">{t('Loading Channel...', 'Memuat Kanal...')}</span>
        </div>
      </div>
    );
  }

  if (!channelData || !profileUser) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center text-slate-400 p-4 font-['KuroFont']"
        style={{ backgroundColor: '#01050e' }}
      >
        <h2 className="text-base font-bold text-white">{t('Channel Not Found', 'Kanal Tidak Ditemukan')}</h2>
        <button
          data-sfx="navigation"
          onClick={() => navigate('/profile')}
          className="mt-4 px-4 py-2 rounded-full bg-[#1c2333] text-white text-xs font-semibold"
        >
          {t('Back to Profile Menu', 'Kembali ke Menu Profil')}
        </button>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen w-full min-w-0 text-slate-100 font-['KuroFont'] pb-24 select-none overflow-x-hidden"
      style={{ backgroundColor: '#01050e' }}
    >
      <div
        className="w-full min-w-0 max-w-lg mx-auto overflow-x-hidden relative isolate"
        style={{ backgroundColor: '#01050e' }}
      >
        {/* Mobile Channel Banner */}
        <div
          className="relative w-full h-36 bg-[#0f172a] border-b border-[#1c2333] overflow-hidden"
          style={{ position: 'relative', zIndex: 1, contain: 'layout paint', transform: 'translateZ(0)' }}
        >
          {bannerSrc && (
            <img
              src={bannerSrc}
              alt="Channel Banner"
              loading="eager"
              decoding="sync"
              className="w-full h-full object-cover block"
            />
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-8"
            style={{ background: 'linear-gradient(to top, #01050e, transparent)' }}
          />
        </div>
        {/* Profile Header Row */}
        <div
          className="px-4 pt-3.5"
          style={{ position: 'relative', zIndex: 2, backgroundColor: '#01050e', contain: 'layout paint', isolation: 'isolate', transform: 'translateZ(0)' }}
        >
          <div className="flex items-start gap-3.5">
            <div className="shrink-0">
              {avatarSrc ? (
                <img
                  src={avatarSrc}
                  alt={channelTitleText}
                  loading="eager"
                  decoding="sync"
                  className="w-[72px] h-[72px] sm:w-20 sm:h-20 rounded-full object-cover border-2 border-[#24304d] bg-slate-800 block"
                />
              ) : (
                <div className="w-[72px] h-[72px] sm:w-20 sm:h-20 rounded-full border-2 border-[#24304d] bg-slate-800" />
              )}
            </div>

            <div className="flex-1 min-w-0 pt-0.5">
              <h1 className="text-2xl font-black text-white leading-tight tracking-tight break-words">
                {channelTitleText}
              </h1>
              <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-400 mt-0.5 leading-normal">
                <span className="font-semibold text-cyan-300 font-mono">{channelData.handle}</span>
                {ownerGamification?.showcasedBadgeIds?.slice(0, 3).map((bid) => {
                  const def = DEFAULT_ACHIEVEMENTS.find((a) => a.id === bid);
                  if (!def) return null;
                  return (
                    <span key={bid} title={tx(language, def.title, def.titleId)}>
                      <BadgeIcon iconKey={def.iconKey} rarity={def.rarity} unlocked size={12} className="!rounded-md" />
                    </span>
                  );
                })}
              </div>
              <button
                type="button"
                data-sfx="regular"
                className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mt-1.5 py-0.5 leading-normal cursor-pointer text-left hover:text-slate-200 transition-colors"
                onClick={() => {
                  if (!isOwner && Boolean(profileUser?.preferences?.privacy?.subscriptionsPrivate ?? channelData?.hideFollowedChannels)) {
                    addToast(
                      t(
                        'Followers & following list is private per privacy settings.',
                        'Daftar pengikut & mengikuti bersifat rahasia sesuai pengaturan privasi.'
                      ),
                      'info'
                    );
                    return;
                  }
                  addToast(t('Viewing followers list', 'Melihat daftar pengikut'), 'info');
                }}
              >
                <div className="flex -space-x-1.5 shrink-0">
                  <div className="h-4 w-4 rounded-full ring-1 ring-[#00040C] bg-cyan-500 text-[8px] flex items-center justify-center font-bold text-black">A</div>
                  <div className="h-4 w-4 rounded-full ring-1 ring-[#00040C] bg-pink-500 text-[8px] flex items-center justify-center font-bold text-white">B</div>
                  <div className="h-4 w-4 rounded-full ring-1 ring-[#00040C] bg-indigo-500 text-[8px] flex items-center justify-center font-bold text-white">C</div>
                </div>
                <span>
                  {txf(language, "kFollowers", "{value1} rb pengikut", { value1: tx(language, ((subscribersCount ?? 0) / 1000).toFixed(2), ((subscribersCount ?? 0) / 1000).toFixed(2).replace('.', ',')) })}
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                {Boolean(profileUser?.preferences?.privacy?.subscriptionsPrivate ?? channelData?.hideFollowedChannels) && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#12192b] border border-[#24304d] text-[10px] font-semibold text-slate-300">
                    <Lock className="w-2.5 h-2.5 text-[#38bdf8]" strokeWidth={2.3} />
                    <span>{t('Private Following List', 'Daftar Ikuti Rahasia')}</span>
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Profile Bio Row */}
        <div
          className="px-4 pt-3 text-xs text-slate-300 leading-relaxed"
          style={{ position: 'relative', zIndex: 3, backgroundColor: '#01050e', contain: 'layout paint', isolation: 'isolate', transform: 'translateZ(0)' }}
        >
          <p className="whitespace-pre-line break-words">
            {collapsedBioText}{' '}
            <button
              type="button"
              data-sfx="regular"
              onClick={() => setIsAboutOpen(true)}
              data-testid="channel-bio-toggle"
              className="inline font-bold text-white hover:text-cyan-400 cursor-pointer align-baseline"
            >
              ...{t('more', 'selengkapnya')}
            </button>
          </p>
        </div>

        {/* Channel Action Dock: 2 Modes (Mode Kreator vs Mode Non-Creator) */}
        <div
          className="px-4 pt-4 pb-3"
          style={{ position: 'relative', zIndex: 4, backgroundColor: '#01050e', contain: 'layout paint', isolation: 'isolate', transform: 'translateZ(0)' }}
        >
          {isCreatorMode ? (
            <div
              data-testid="channel-actions-creator"
              className="grid grid-cols-2 gap-2.5"
            >
              <button
                type="button"
                data-sfx="regular"
                onClick={() => setIsAnalyticsOpen(true)}
                className="group w-full min-h-[48px] py-2.5 px-3 rounded-xl bg-[#0e1526] hover:bg-[#192338] border border-[#22304d] hover:border-[#38bdf8]/60 transition-colors duration-150 flex items-center justify-center gap-2 text-xs font-bold text-white cursor-pointer"
              >
                <span className="w-6 h-6 rounded-lg bg-[#2596be]/20 border border-[#38bdf8]/30 flex items-center justify-center text-[#38bdf8] shrink-0">
                  <BarChart3 className="w-3.5 h-3.5" strokeWidth={2.3} />
                </span>
                <span className="truncate">{t('Analytics', 'Analitik')}</span>
              </button>

              <button
                type="button"
                data-sfx="regular"
                onClick={() => setIsEditModalOpen(true)}
                className="group w-full min-h-[48px] py-2.5 px-3 rounded-xl bg-[#0e1526] hover:bg-[#192338] border border-[#22304d] hover:border-[#38bdf8]/50 transition-colors duration-150 flex items-center justify-center gap-2 text-xs font-bold text-slate-100 cursor-pointer"
              >
                <span className="w-6 h-6 rounded-lg bg-slate-700/40 border border-slate-500/30 flex items-center justify-center text-slate-200 shrink-0">
                  <PencilLine className="w-3.5 h-3.5" strokeWidth={2.3} />
                </span>
                <span className="truncate">{t('Edit Channel', 'Edit Kanal')}</span>
              </button>

              <button
                type="button"
                data-sfx="regular"
                onClick={() => setIsCommunityOpen(true)}
                className="group w-full min-h-[48px] py-2.5 px-3 rounded-xl bg-[#0e1526] hover:bg-[#192338] border border-[#22304d] hover:border-[#f472b6]/50 transition-colors duration-150 flex items-center justify-center gap-2 text-xs font-bold text-slate-100 cursor-pointer"
              >
                <span className="w-6 h-6 rounded-lg bg-[#f472b6]/15 border border-[#f472b6]/30 flex items-center justify-center text-[#f472b6] shrink-0">
                  <Users className="w-3.5 h-3.5" strokeWidth={2.3} />
                </span>
                <span className="truncate">{t('Posts', 'Postingan')}</span>
              </button>

              <button
                type="button"
                data-sfx="confirm"
                onClick={handleShareChannel}
                className="group w-full min-h-[48px] py-2.5 px-3 rounded-xl bg-[#0e1526] hover:bg-[#192338] border border-[#22304d] hover:border-[#38bdf8]/50 transition-colors duration-150 flex items-center justify-center gap-2 text-xs font-bold text-slate-100 cursor-pointer"
              >
                <span className="w-6 h-6 rounded-lg bg-[#38bdf8]/15 border border-[#38bdf8]/30 flex items-center justify-center text-[#38bdf8] shrink-0">
                  <Share2 className="w-3.5 h-3.5" strokeWidth={2.3} />
                </span>
                <span className="truncate">{t('Share', 'Bagikan')}</span>
              </button>
            </div>
          ) : (
            <div
              data-testid="channel-actions-visitor"
              className="grid grid-cols-2 sm:grid-cols-4 gap-2"
            >
              <FollowButton
                isFollowing={isSubscribed}
                onClick={() => {
                  if (isSubscribed) {
                    setFollowManageOpen(true);
                  } else {
                    handleToggleSubscribe();
                  }
                }}
                followLabel={t('Follow', 'Ikuti')}
                followingLabel={t('Following', 'Mengikuti')}
                fullWidth
                size="md"
                sfx="none"
                className="rounded-xl"
                testId="channel_follow_button"
              />

              <button
                type="button"
                data-sfx="none"
                onClick={handleStartDirectMessage}
                data-testid="channel_message_button"
                className="kuro-press w-full min-h-[44px] py-2.5 px-2.5 rounded-xl bg-[#2596be]/20 hover:bg-[#2596be]/30 border border-[#38bdf8]/45 transition-colors duration-150 flex items-center justify-center gap-1.5 text-xs font-bold text-[#38bdf8] cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={2.3} />
                <span className="truncate">{t('Message', 'Pesan')}</span>
              </button>

              <button
                type="button"
                data-sfx="regular"
                onClick={() => {
                  setActiveTab('postingan');
                  setIsCommunityOpen(true);
                }}
                className="kuro-press w-full min-h-[44px] py-2.5 px-2.5 rounded-xl bg-[#121928] hover:bg-[#192338] border border-[#2a3854] hover:border-[#f472b6]/50 transition-colors duration-150 flex items-center justify-center gap-1.5 text-xs font-bold text-slate-100 cursor-pointer"
              >
                <Users className="w-3.5 h-3.5 text-[#f472b6] shrink-0" strokeWidth={2.3} />
                <span className="truncate">{t('Posts', 'Postingan')}</span>
              </button>

              <button
                type="button"
                data-sfx="confirm"
                onClick={handleShareChannel}
                className="kuro-press w-full min-h-[44px] py-2.5 px-2.5 rounded-xl bg-[#121928] hover:bg-[#192338] border border-[#2a3854] hover:border-[#38bdf8]/50 transition-colors duration-150 flex items-center justify-center gap-1.5 text-xs font-bold text-slate-100 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" strokeWidth={2.3} />
                <span className="truncate">{t('Share', 'Bagikan')}</span>
              </button>
            </div>
          )}
        </div>

        {/* Full-Width 6-Tab Navigation */}
        <div
          className="grid grid-cols-6 w-full border-b border-[#1f283d] mt-1"
          style={{ position: 'relative', zIndex: 5, backgroundColor: '#01050e', contain: 'layout paint', isolation: 'isolate', transform: 'translateZ(0)' }}
        >
          {CHANNEL_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                data-sfx="regular"
                onClick={() => handleTabChange(tab.id)}
                className={`w-full px-1 py-3 text-xs font-bold whitespace-nowrap transition-colors duration-150 relative cursor-pointer flex items-center justify-center text-center ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <span className="truncate">{getLocaleUi(language).channelTabs[tab.uiKey] || tab.enLabel}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-1.5 right-1.5 h-[2.5px] rounded-full bg-[#38bdf8]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div
          className="px-4 py-4 min-h-[420px]"
          style={{ position: 'relative', zIndex: 6, backgroundColor: '#01050e', contain: 'layout paint', isolation: 'isolate' }}
        >
          <div key={activeTab} className="w-full min-w-0">
              {activeTab === 'beranda' && (
                <div className="space-y-3.5">
                  {/* Featured Playlist Row Header */}
                  <div
                    data-sfx="regular"
                    className="space-y-1 cursor-pointer group"
                    onClick={() => handleTabChange('playlist')}
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-[#2596be]/20 border border-[#38bdf8]/35 flex items-center justify-center text-[#38bdf8] shrink-0">
                        <Clapperboard className="w-3.5 h-3.5" strokeWidth={2.2} />
                      </span>
                      <h3 className="text-sm font-black text-white group-hover:text-cyan-400 transition-colors">
                        Animation Full Collections
                      </h3>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 transition-colors shrink-0" strokeWidth={2.4} />
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      This Playlist Collects All Animation &amp; Preview Videos On This Channel.
                    </p>
                  </div>

                  {/* Video List Items - Unified AFTER Reference Row Style */}
                  <div className="divide-y divide-[#182030]">
                    {(dbChannelVideos.length > 0 ? dbChannelVideos : channelVideos).map((vid) => (
                      <div
                        key={vid.id}
                        data-sfx="navigation"
                        onClick={() => {
                          addToast(tf("playing", "Memutar: {title}", { title: vid.title }), 'info');
                          navigate(`/watch/${vid.id}`);
                        }}
                        className="relative flex gap-3 py-3 first:pt-1 group cursor-pointer items-stretch"
                        style={{ backgroundColor: '#01050e' }}
                      >
                        <div className="relative w-36 sm:w-44 aspect-video shrink-0">
                          <ChannelMediaImg
                            src={vid.thumbnailUrl}
                            alt={vid.title}
                            className="w-full h-full object-cover rounded-lg border border-[#1b253b] bg-[#0d1424] block"
                          />
                          {vid.isPopular && vid.isPublic !== false && (
                            <div className="absolute top-1 right-1 bg-[#ec4899] text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded tracking-tight leading-none">
                              {tx(language, "Popular", "Populer")}
                            </div>
                          )}
                          {vid.isPublic === false && (
                            <div className="absolute top-1 left-1 bg-amber-600/90 text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded flex items-center gap-0.5 tracking-tight leading-none">
                              <Lock className="w-2.5 h-2.5" />
                              <span>{tx(language, "Private", "Privat")}</span>
                            </div>
                          )}
                          <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-bold text-white tabular-nums leading-none">
                            {vid.duration}
                          </div>
                          <PlaybackProgressBar videoId={vid.id} />
                        </div>

                        <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                          <div className="min-w-0">
                            <h4 className="text-xs sm:text-sm font-semibold text-white leading-snug line-clamp-2 group-hover:text-[#38bdf8] transition-colors">
                              {vid.title}
                            </h4>
                            <div className="text-[11px] text-slate-400 mt-1 font-medium">
                              {vid.timestamp}
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-2 mt-1.5">
                            <div className="flex items-center gap-4 text-[11px] text-slate-400 font-medium">
                              <div className="flex items-center gap-1" title={t('Views', 'Tayangan')}>
                                <svg
                                  width="13"
                                  height="13"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="text-slate-400 group-hover:text-[#38bdf8] transition-colors"
                                >
                                  <rect x="2" y="5" width="20" height="14" rx="3" />
                                  <polygon points="10 9 15 12 10 15 10 9" fill="currentColor" />
                                </svg>
                                <span className="tabular-nums">{vid.views}</span>
                              </div>

                              <div className="flex items-center gap-1" title={t('Comments / Danmaku', 'Komentar / Danmaku')}>
                                <svg
                                  width="13"
                                  height="13"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="text-slate-400 group-hover:text-[#38bdf8] transition-colors"
                                >
                                  <rect x="3" y="4" width="18" height="13" rx="2" />
                                  <path d="M7 17v4l4-4h7" />
                                  <line x1="7" y1="8" x2="17" y2="8" />
                                  <line x1="7" y1="11" x2="13" y2="11" />
                                </svg>
                                <span className="tabular-nums">{vid.commentsFormatted}</span>
                              </div>
                            </div>

                            <button
                              type="button"
                              data-sfx="regular"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedBerandaVideoOptions(vid);
                              }}
                              aria-label={t('Video options', 'Opsi video')}
                              className="kuro-press p-1.5 -mr-1.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors duration-150 shrink-0 cursor-pointer"
                            >
                              <MoreVertical className="w-4 h-4" strokeWidth={2.2} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

          {activeTab === 'video' && (
            <BilibiliVideoList
              videos={mappedBilibiliVideos.length > 0 ? mappedBilibiliVideos : undefined}
              channelTitle={channelTitleText}
            />
          )}

          {activeTab === 'short' && (
            <div className="grid grid-cols-2 gap-2.5">
              {(dbChannelShorts.length > 0 ? dbChannelShorts : channelShorts).map((shortItem) => (
                <div
                  key={shortItem.id}
                  data-sfx="navigation"
                  onClick={() => {
                    addToast(tf("playingShort", "Memutar Short: {title}", { title: shortItem.title }), 'info');
                    navigate(`/shorts?start=${encodeURIComponent(shortItem.id)}`);
                  }}
                  className="rounded-2xl bg-[#0d1424] border border-[#1f283d] hover:border-[#38bdf8]/60 group cursor-pointer transition-colors duration-150 flex flex-col"
                >
                  <div className="relative aspect-[9/16] w-full">
                    <ChannelMediaImg
                      src={shortItem.thumbnailUrl}
                      alt={shortItem.title}
                      className="w-full h-full object-cover rounded-t-2xl block"
                    />
                    <PlaybackProgressBar videoId={shortItem.id} />
                  </div>
                  <div className="p-2.5 bg-[#090f1d] rounded-b-2xl border-t border-[#182136]">
                    <h4 className="text-xs font-bold text-white leading-snug line-clamp-2">
                      {shortItem.title}
                    </h4>
                    <p className="text-[10px] text-slate-300 mt-1">
                      {shortItem.views} {t('views', 'ditonton')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'live' && (
            <div className="text-center py-12 bg-[#0c1220]/80 border border-[#1f283d] rounded-2xl p-6">
              <div className="w-12 h-12 rounded-2xl bg-[#2596be]/15 border border-[#38bdf8]/35 text-[#38bdf8] flex items-center justify-center mx-auto mb-3 shadow-[0_0_18px_rgba(56,189,248,0.16)]">
                <Radio className="w-6 h-6" strokeWidth={2} />
              </div>
              <h3 className="text-xs font-bold text-white">{t('No Live Streams Right Now', 'Tidak Ada Live Streaming Saat Ini')}</h3>
              <p className="text-[11px] text-slate-400 mt-1">
                {t('Creator live streams will appear here automatically.', 'Live streaming kreator akan muncul secara otomatis di sini.')}
              </p>
            </div>
          )}

          {activeTab === 'playlist' && (() => {
            const hideSavedPlaylists =
              !isOwner && Boolean(profileUser?.preferences?.privacy?.savedPlaylistsPrivate);
            if (hideSavedPlaylists) {
              return (
                <div
                  data-testid="channel_playlists_private_notice"
                  className="text-center py-12 bg-[#0c1220]/80 border border-[#1f283d] rounded-2xl p-6 space-y-2"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#12192b] border border-[#24304d] text-[#38bdf8] flex items-center justify-center mx-auto">
                    <Lock className="w-6 h-6" strokeWidth={2} />
                  </div>
                  <h3 className="text-xs font-bold text-white">{t('Saved Playlists Are Private', 'Playlist Tersimpan Bersifat Privat')}</h3>
                  <p className="text-[11px] text-slate-400">
                    {t(
                      'The account owner has hidden saved playlists per their privacy preferences.',
                      'Pemilik akun menyembunyikan daftar playlist tersimpan sesuai preferensi privasi.'
                    )}
                  </p>
                </div>
              );
            }
            const visiblePlaylists = [...dbPlaylists]
              .filter((pl) => isOwner || pl.visibility !== 'private')
              .sort((a, b) => {
                if (playlistSort === 'az') return (a.title || '').localeCompare(b.title || '');
                if (playlistSort === 'most_videos') {
                  return (b.videoIds?.length || 0) - (a.videoIds?.length || 0);
                }
                return (
                  new Date(b.updatedAt || b.createdAt || 0).getTime() -
                  new Date(a.updatedAt || a.createdAt || 0).getTime()
                );
              });

            return visiblePlaylists.length > 0 ? (
              <div className="space-y-3">
                {/* Sort by Header (Image 6 After) */}
                <div className="relative inline-block">
                  <button
                    type="button"
                    data-sfx="regular"
                    onClick={() => setPlaylistSortMenuOpen((p) => !p)}
                    className="px-3 py-1.5 rounded-xl bg-[#11192c] hover:bg-[#18233d] border border-[#22304c] text-xs font-bold text-slate-100 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>
                      {playlistSort === 'recent'
                        ? tx(language, "Sort by", "Urutkan: Terbaru")
                        : playlistSort === 'az'
                          ? 'A - Z'
                          : tx(language, "Most videos", "Video terbanyak")}
                    </span>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-300" />
                  </button>

                  {playlistSortMenuOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-30"
                        onClick={() => setPlaylistSortMenuOpen(false)}
                      />
                      <div className="absolute left-0 top-10 z-40 w-44 rounded-xl bg-[#11192c] border border-[#24324f] shadow-2xl py-1 text-xs">
                        {(
                          [
                            { id: 'recent', label: tx(language, "Recently added", "Baru ditambahkan") },
                            { id: 'az', label: 'A - Z' },
                            { id: 'most_videos', label: tx(language, "Most videos", "Terbanyak") },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => {
                              setPlaylistSort(opt.id);
                              setPlaylistSortMenuOpen(false);
                            }}
                            className="w-full px-3 py-2 flex items-center justify-between text-slate-200 hover:bg-white/10 text-left cursor-pointer"
                          >
                            <span>{opt.label}</span>
                            {playlistSort === opt.id && (
                              <Check className="w-3.5 h-3.5 text-[#38bdf8]" />
                            )}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                {/* Stacked Thumbnail Playlist List (Image 6 After) */}
                <div className="space-y-2.5">
                  {visiblePlaylists.map((pl) => {
                    const firstVid = pl.videoIds?.[0] ? allDbVideoMap[pl.videoIds[0]] : undefined;
                    const coverThumb =
                      pl.thumbnailUrl ||
                      firstVid?.thumbnailUrl ||
                      dbChannelVideos[0]?.thumbnailUrl ||
                      channelVideos[0]?.thumbnailUrl;
                    const visText =
                      pl.visibility === 'private'
                        ? tx(language, "Private", "Privat")
                        : pl.visibility === 'unlisted'
                          ? tx(language, "Unlisted", "Tidak Publik")
                          : tx(language, "Public", "Publik");

                    return (
                      <div
                        key={pl.id}
                        data-sfx="navigation"
                        onClick={() => setActiveDetailPlaylist(pl)}
                        className="relative flex items-start gap-3 p-1.5 rounded-2xl hover:bg-[#0e1526] transition-colors cursor-pointer group"
                      >
                        <PlaylistStackedThumb
                          thumbnailUrl={coverThumb}
                          title={pl.title}
                          count={pl.videoIds.length}
                          className="w-32 sm:w-36"
                        />

                        <div className="flex-1 min-w-0 pt-2 space-y-1">
                          <h4 className="text-xs sm:text-sm font-bold text-white leading-snug line-clamp-2 group-hover:text-[#38bdf8] transition-colors">
                            {pl.title}
                          </h4>
                          <p className="text-[11px] text-slate-400">
                            {visText} • Playlist
                          </p>
                        </div>

                        <button
                          type="button"
                          data-sfx="regular"
                          onClick={(e) => {
                            e.stopPropagation();
                            setPlaylistRowMenuId((prev) => (prev === pl.id ? null : pl.id));
                          }}
                          aria-label={t('Playlist options', 'Opsi playlist')}
                          className="w-9 h-9 rounded-full text-slate-400 hover:text-white hover:bg-white/10 flex items-center justify-center shrink-0 mt-1 cursor-pointer"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>

                        {playlistRowMenuId === pl.id && (
                          <>
                            <div
                              className="fixed inset-0 z-30"
                              onClick={(e) => {
                                e.stopPropagation();
                                setPlaylistRowMenuId(null);
                              }}
                            />
                            <div
                              onClick={(e) => e.stopPropagation()}
                              className="absolute right-2 top-11 z-40 w-44 rounded-xl bg-[#11192c] border border-[#24324f] shadow-2xl py-1 text-xs"
                            >
                              <button
                                type="button"
                                onClick={() => {
                                  setPlaylistRowMenuId(null);
                                  setActiveDetailPlaylist(pl);
                                }}
                                className="w-full px-3 py-2 text-left text-slate-200 hover:bg-white/10 cursor-pointer"
                              >
                                {tx(language, "View playlist", "Lihat detail playlist")}
                              </button>
                              {pl.videoIds?.[0] && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setPlaylistRowMenuId(null);
                                    navigate(`/watch/${pl.videoIds[0]}?src=playlist`);
                                  }}
                                  className="w-full px-3 py-2 text-left text-[#38bdf8] hover:bg-white/10 cursor-pointer"
                                >
                                  {tx(language, "Play all", "Putar semua")}
                                </button>
                              )}
                            </div>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="text-center py-12 bg-[#0c1220]/80 border border-[#1f283d] rounded-2xl p-6 space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/15 border border-indigo-400/35 text-indigo-300 flex items-center justify-center mx-auto shadow-[0_0_18px_rgba(99,102,241,0.16)]">
                  <Layers className="w-6 h-6" strokeWidth={2} />
                </div>
                <h3 className="text-xs font-bold text-white">Animation Full Collections</h3>
                <p className="text-[11px] text-slate-400">
                  {t(
                    'Animation and series collections curated by the creator.',
                    'Koleksi animasi dan serial yang dikurasi oleh kreator.'
                  )}
                </p>
                {isOwner && (
                  <button
                    type="button"
                    data-sfx="navigation"
                    onClick={() => navigate('/studio')}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-[#2596be] text-[#050811] text-xs font-bold cursor-pointer"
                  >
                    <StudioIcon size={15} />
                    <span>{t('Manage Playlists in Studio', 'Kelola Playlist di Studio')}</span>
                  </button>
                )}
              </div>
            );
          })()}

          {activeTab === 'postingan' && (() => {
            const publishedPosts = dbCommunityPosts.filter((p) => p.status !== 'scheduled');
            const scheduledPosts = dbCommunityPosts.filter((p) => p.status === 'scheduled');
            const pinnedPosts = dbCommunityPosts.filter((p) => Boolean(p.pinned));
            const pollPosts = dbCommunityPosts.filter(
              (p) => Boolean(p.pollOptions && p.pollOptions.length > 0)
            );
            const filteredPosts =
              postFilter === 'published'
                ? publishedPosts
                : postFilter === 'scheduled'
                ? scheduledPosts
                : postFilter === 'pinned'
                ? pinnedPosts
                : postFilter === 'poll'
                ? pollPosts
                : dbCommunityPosts;

            const filterTabs: {
              id: 'published' | 'scheduled' | 'pinned' | 'poll' | 'all';
              label: string;
              count: number;
            }[] = [
              { id: 'published', label: t('Published', 'Dipublikasikan'), count: publishedPosts.length },
              { id: 'scheduled', label: t('Scheduled', 'Dijadwalkan'), count: scheduledPosts.length },
              { id: 'pinned', label: t('Pinned', 'Disematkan'), count: pinnedPosts.length },
              { id: 'poll', label: t('Polls', 'Polling'), count: pollPosts.length },
              { id: 'all', label: t('All', 'Semua'), count: dbCommunityPosts.length },
            ];

            return (
              <div className="space-y-3.5">
                {/* Scrollable Status & Category Filter Pills */}
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
                  {filterTabs.map((tab) => {
                    const active = postFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        data-sfx="regular"
                        onClick={() => setPostFilter(tab.id)}
                        className="kuro-press min-h-[34px] px-3.5 py-1.5 rounded-full text-xs font-extrabold inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors"
                        style={{
                          backgroundColor: active ? '#e2f4ff' : '#0f172a',
                          color: active ? '#04101f' : '#cbd5e1',
                          border: active ? '1px solid #38bdf8' : '1px solid #1e2d4a',
                        }}
                      >
                        <span>{tab.label}</span>
                        {tab.count > 0 && (
                          <span
                            className="px-1.5 py-0.2 rounded-full text-[10px] font-black tabular-nums"
                            style={{
                              backgroundColor: active ? '#0c233a' : '#182642',
                              color: active ? '#7dd3fc' : '#94a3b8',
                            }}
                          >
                            {tab.count}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Clean Pill Composer Trigger Bar -> Opens Full-Screen PostComposerModal */}
                {canCompose ? (
                  <div
                    className="rounded-2xl px-3 py-2.5 flex items-center gap-2.5 transition-colors"
                    style={{
                      backgroundColor: '#0c1322',
                      border: '1px solid #1e2d4a',
                    }}
                  >
                    <button
                      type="button"
                      data-sfx="regular"
                      onClick={() => openFullComposer('default')}
                      className="flex-1 min-w-0 flex items-center gap-2.5 text-left cursor-pointer py-1"
                    >
                      <span
                        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-[#38bdf8]"
                        style={{
                          backgroundColor: '#0e2038',
                          border: '1px solid #233b63',
                        }}
                      >
                        <PencilLine className="w-4 h-4" />
                      </span>
                      <span className="text-xs sm:text-sm text-slate-300 truncate">
                        {isOwner
                          ? t('Share a preview, theory, or next update...', 'Bagikan cuplikan, teori, atau pembaruan berikutnya...')
                          : t('Write a post or discussion for this channel...', 'Tulis postingan atau diskusi untuk kanal ini...')}
                      </span>
                    </button>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        data-sfx="regular"
                        aria-label={t('Create poll', 'Buat polling')}
                        onClick={() => openFullComposer('poll')}
                        className="kuro-press w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 hover:text-[#38bdf8] cursor-pointer"
                        style={{ backgroundColor: '#111a2e' }}
                      >
                        <BarChart3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        data-sfx="regular"
                        aria-label={t('Link video', 'Tautkan video')}
                        onClick={() => openFullComposer('video')}
                        className="kuro-press w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 hover:text-[#38bdf8] cursor-pointer"
                        style={{ backgroundColor: '#111a2e' }}
                      >
                        <Film className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        data-sfx="regular"
                        aria-label={t('Schedule post', 'Jadwalkan postingan')}
                        onClick={() => openFullComposer('schedule')}
                        className="kuro-press w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 hover:text-amber-300 cursor-pointer"
                        style={{ backgroundColor: '#111a2e' }}
                      >
                        <Clock className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="px-4 py-3 rounded-2xl bg-[#0c1220]/70 border border-[#1a243b] text-[11px] text-slate-400">
                    {t(
                      'The channel owner has temporarily disabled posts from followers.',
                      'Pemilik kanal menonaktifkan kiriman dari pengikut untuk sementara waktu.'
                    )}
                  </div>
                )}

                {fanForumOpen && (
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-400/25 text-[11px] text-emerald-300 font-semibold">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                    <span>
                      {t(
                        'Fan Forum Open — followers can also create posts.',
                        'Forum Penggemar Terbuka — pengikut dapat ikut membuat postingan.'
                      )}
                    </span>
                  </div>
                )}

                <div className="space-y-3">
                  {filteredPosts.map((post) => (
                    <PostCard
                      key={post.id}
                      post={post}
                      currentUid={currentUser?.id}
                      isAdmin={currentUser?.role === 'admin'}
                      canPin={isOwner}
                      pinScope="channel"
                      pinScopeId={channelData.id}
                      initialLiked={likedPostMap[post.id]}
                      initialVotedOptionId={votedPollMap[post.id]}
                      onExternalUrlClick={(url) => setExternalUrl(url)}
                      onEdit={(p) => {
                        setEditingPost(p);
                        setComposerInitialMode('default');
                        setPostComposerOpen(true);
                      }}
                      onReportPost={(p) =>
                        setReportTarget({
                          targetType: 'post',
                          targetId: p.id,
                          targetTitle: p.content.slice(0, 60) || t('Dynamic Post', 'Postingan Dinamika'),
                        })
                      }
                      onChanged={() => loadProfile()}
                    />
                  ))}

                  {dbCommunityPosts.length > 0 && filteredPosts.length === 0 && (
                    <div className="p-6 rounded-2xl bg-[#0c1220] border border-[#1e2942] text-center text-xs text-slate-400">
                      {t('No posts in this category yet.', 'Belum ada postingan pada kategori ini.')}
                    </div>
                  )}

                  {dbCommunityPosts.length === 0 &&
                    (postFilter === 'published' || postFilter === 'all') &&
                    communityPosts.map((post) => (
                      <div
                        key={post.id}
                        className="kuro-row-item p-4 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-2.5"
                      >
                        <div className="flex items-center gap-2.5">
                          <img
                            src={post.avatar}
                            alt={post.author}
                            loading="eager"
                            decoding="sync"
                            className="w-8 h-8 rounded-full object-cover border border-[#2a3550] block"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs sm:text-sm font-bold text-white truncate">
                                {post.author}
                              </span>
                              {post.isCreator && (
                                <span className="px-1.5 py-0.5 rounded bg-[#2596be]/20 border border-[#38bdf8]/40 text-[9px] font-bold text-[#38bdf8]">
                                  {t('Creator', 'Kreator')}
                                </span>
                              )}
                            </div>
                            <span className="text-[11px] text-slate-400 block">
                              {post.createdAt}
                            </span>
                          </div>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-100 leading-relaxed whitespace-pre-line break-words">
                          {post.text}
                        </p>
                      </div>
                    ))}
                </div>
              </div>
            );
          })()}
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {(currentUser || profileUser) && (
        <ProfileEditModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          currentUser={currentUser || profileUser}
          onProfileUpdated={(updated) => {
            setCurrentUser(updated);
            loadProfile();
          }}
        />
      )}

      {/* Channel Analytics Full-Screen Modal */}
      <ChannelAnalyticsModal
        isOpen={isAnalyticsOpen}
        onClose={() => setIsAnalyticsOpen(false)}
        channelId={channelData.id}
        ownerUid={channelData.ownerUid || profileUser?.id}
        channelTitle={channelTitleText}
        handle={channelData.handle || '@hoshino.atelier'}
        avatarUrl={avatarSrc || ''}
        subscribersCount={subscribersCount}
        onWatchVideo={(vidId) => navigate(`/watch/${vidId}`)}
      />

      {/* Channel Community Full-Screen Modal */}
      <ChannelCommunityModal
        isOpen={isCommunityOpen}
        onClose={() => setIsCommunityOpen(false)}
        channelTitle={channelTitleText}
        avatarUrl={avatarSrc || ''}
        isOwner={isOwner}
        currentUser={currentUser}
        allowFanPosts={fanForumOpen}
        userPosts={communityPosts}
        onPublishUserPost={(text) => {
          setCommunityPosts((prev) => [
            {
              id: `cp_${Date.now()}`,
              author: currentUser?.displayName || channelTitleText,
              avatar: avatarSrc || '',
              text,
              createdAt: t('Just now', 'Baru saja'),
              isCreator: Boolean(isOwner || !currentUser),
            },
            ...prev,
          ]);
        }}
        onRequireAuth={() => {
          setIsCommunityOpen(false);
          setIsGuestAuthModalOpen(true);
        }}
      />

      {/* Channel About (...selengkapnya) Full-Screen Modal */}
      <ChannelAboutModal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
        channelTitle={channelTitleText}
        handle={channelData.handle || '@hoshino.atelier'}
        description={rawBio}
        links={channelData.links || []}
        subscribersCount={subscribersCount}
        viewsCount={channelData.viewsCount ?? 23221}
        videosCount={dbChannelVideos.length + dbChannelShorts.length || channelData.videosCount || 24}
      />

      <PostComposerModal
        isOpen={postComposerOpen}
        onClose={() => {
          setPostComposerOpen(false);
          setEditingPost(null);
          setComposerInitialMode('default');
        }}
        channelId={channelData.id}
        authorName={currentUser?.displayName || channelTitleText}
        authorAvatar={currentUser?.avatarUrl || avatarSrc}
        initialMode={composerInitialMode}
        editingPost={editingPost}
        onSaved={() => loadProfile()}
      />

      <ExternalLinkModal
        url={externalUrl}
        onClose={() => setExternalUrl(null)}
      />

      <ReportModal
        isOpen={Boolean(reportTarget)}
        onClose={() => setReportTarget(null)}
        targetType={reportTarget?.targetType || 'video'}
        targetId={reportTarget?.targetId || ''}
        targetTitle={reportTarget?.targetTitle}
      />

      {/* Beranda Video Options Modal Sheet */}
      <AnimatePresence>
        {selectedBerandaVideoOptions && (
          <AnimatedBackdrop
            data-sfx="cancel"
            className="items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setSelectedBerandaVideoOptions(null)}
          >
            <AnimatedBottomSheet
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-[#121824] border border-[#212c40] rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl relative"
            >
              <div className="w-10 h-1 bg-slate-700 rounded-full mx-auto mb-4 sm:hidden" />
              <h3 className="text-xs font-bold text-white line-clamp-1 mb-3">
                {selectedBerandaVideoOptions.title}
              </h3>

              <div className="space-y-1 text-xs font-semibold text-slate-200">
                <button
                  type="button"
                  data-sfx="none"
                  onClick={async () => {
                    const picked = selectedBerandaVideoOptions;
                    setSelectedBerandaVideoOptions(null);
                    try {
                      const added = await toggleWatchLater(picked.id);
                      if (added) soundManager.playToggleOn();
                      else soundManager.playToggleOff();
                      addToast(
                        added
                          ? t('Saved to Watch Later', 'Disimpan ke Tonton Nanti')
                          : t('Removed from Watch Later', 'Dihapus dari Tonton Nanti'),
                        'success'
                      );
                    } catch {
                      soundManager.playToggleOn();
                      addToast(t('Added to Watch Later', 'Ditambahkan ke Tonton Nanti'), 'success');
                    }
                  }}
                  className="kuro-press w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#1a2334] text-left transition-colors duration-150 cursor-pointer"
                >
                  <Clock className="w-4 h-4 text-slate-300 shrink-0" strokeWidth={2.2} />
                  <span>{t('Save to Watch Later', 'Simpan ke Tonton Nanti')}</span>
                </button>
                <button
                  type="button"
                  data-sfx="none"
                  onClick={async () => {
                    const picked = selectedBerandaVideoOptions;
                    setSelectedBerandaVideoOptions(null);
                    const userSettings = getCachedUserSettings();
                    const net = getNetworkEnvironmentInfo();
                    const wifiOnly = Boolean(
                      userSettings.downloads.downloadOverWifiOnly ||
                        userSettings['data-saving'].onlyDownloadOverWifiOrUnrestricted
                    );
                    if (wifiOnly && net.isMeteredCellular) {
                      soundManager.playCancel();
                      addToast(
                        t(
                          'Download paused because "Download over Wi-Fi only" mode is active on cellular network.',
                          'Unduhan ditahan karena mode "Download lewat Wi-Fi saja" aktif pada jaringan seluler.'
                        ),
                        'warning'
                      );
                      return;
                    }
                    const effectivePx = resolveEffectiveDownloadQuality(userSettings);
                    let fileSizeBytes = 1310720;
                    try {
                      const res = await fetch('./KuropeningH.mp4');
                      if (res.ok) {
                        const blob = await res.blob();
                        if (blob.size > 0) fileSizeBytes = blob.size;
                      }
                    } catch {}
                    const mb = fileSizeBytes / (1024 * 1024);
                    const fileSizeFormatted =
                      mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.max(1, Math.round(fileSizeBytes / 1024))} KB`;
                    try {
                      const raw = localStorage.getItem('kurotube_offline_downloads');
                      const list = raw ? JSON.parse(raw) : [];
                      const exists = list.some((item: any) => item.id === picked.id);
                      if (!exists) {
                        list.unshift({
                          id: picked.id,
                          title: picked.title,
                          channelName: picked.channelName || channelTitleText || 'Hoshino Atelier',
                          duration: picked.duration,
                          fileSizeBytes,
                          fileSizeFormatted,
                          quality: `${effectivePx}p`,
                          downloadDate: t('Today', 'Hari ini'),
                          thumbnailUrl: picked.thumbnailUrl,
                          videoUrl: './KuropeningH.mp4',
                          category: 'original',
                        });
                        localStorage.setItem('kurotube_offline_downloads', JSON.stringify(list));
                        window.dispatchEvent(new CustomEvent('kurotube:downloads-updated'));
                      }
                    } catch (_) {}
                    soundManager.playConfirm();
                    addToast(
                      tf("videoDownloadedPToOfflineLibrary", "Video berhasil diunduh ({effectivePx}p) ke koleksi Offline!", { effectivePx }),
                      'success'
                    );
                  }}
                  className="kuro-press w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#1a2334] text-left transition-colors duration-150 text-cyan-300 cursor-pointer"
                >
                  <Download className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                  <span>{t('Download Video (Save Offline)', 'Download Video (Simpan Offline)')}</span>
                </button>
                <button
                  type="button"
                  data-sfx="confirm"
                  onClick={() => {
                    const picked = selectedBerandaVideoOptions;
                    setSelectedBerandaVideoOptions(null);
                    setPlaylistVideoId(picked.id);
                  }}
                  className="kuro-press w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#1a2334] text-left transition-colors duration-150 cursor-pointer"
                >
                  <ListPlus className="w-4 h-4 text-indigo-300 shrink-0" strokeWidth={2.2} />
                  <span>{t('Add to Playlist', 'Tambahkan ke Playlist')}</span>
                </button>
                <button
                  type="button"
                  data-sfx="confirm"
                  onClick={() => {
                    if (navigator.clipboard) {
                      navigator.clipboard.writeText(
                        `${window.location.origin}/#/watch/${selectedBerandaVideoOptions.id}`
                      );
                    }
                    addToast(t('Video link copied!', 'Tautan video berhasil disalin!'), 'success');
                    setSelectedBerandaVideoOptions(null);
                  }}
                  className="kuro-press w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#1a2334] text-left transition-colors duration-150 cursor-pointer"
                >
                  <Share2 className="w-4 h-4 text-[#38bdf8] shrink-0" strokeWidth={2.2} />
                  <span>{t('Share Video Link', 'Bagikan Tautan Video')}</span>
                </button>
              </div>

              <button
                type="button"
                data-sfx="cancel"
                onClick={() => setSelectedBerandaVideoOptions(null)}
                className="kuro-press w-full mt-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 cursor-pointer transition-colors duration-150"
              >
                {t('Close', 'Tutup')}
              </button>
            </AnimatedBottomSheet>
          </AnimatedBackdrop>
        )}
      </AnimatePresence>

      {/* Playlist Picker Modal */}
      <PlaylistPickerModal
        isOpen={Boolean(playlistVideoId)}
        videoId={playlistVideoId || ''}
        onClose={() => setPlaylistVideoId(null)}
      />

      {/* Guest Mode Auth Gate Modal */}
      <GuestAuthModal
        isOpen={isGuestAuthModalOpen}
        onClose={() => setIsGuestAuthModalOpen(false)}
        actionName={t('follow this channel', 'mengikuti kanal ini')}
      />

      {/* Follow Management Flow (Image 4: Following -> Add to category / Notifications / Unfollow) */}
      <FollowManagementSheet
        isOpen={followManageOpen}
        channel={channelData}
        notificationLevel={notifLevel}
        language={language}
        onClose={() => setFollowManageOpen(false)}
        onSelectNotificationLevel={async (lvl) => {
          if (!channelData) return;
          await setChannelNotificationLevel(channelData, lvl, currentUser?.id);
          setNotifLevel(lvl);
          soundManager.playConfirm();
          setFollowManageOpen(false);
          addToast(
            tx(language, "Notification preference updated.", "Preferensi notifikasi diperbarui."),
            'success'
          );
        }}
        onOpenSaveToCategory={() => {
          setFollowManageOpen(false);
          setSaveToCatOpen(true);
        }}
        onUnfollow={() => {
          setFollowManageOpen(false);
          handleToggleSubscribe();
        }}
      />

      <SaveChannelToCategoriesSheet
        isOpen={saveToCatOpen}
        channel={channelData}
        categories={categories}
        channelMap={new Map(followedChannelList.map((c) => [c.id, c]))}
        language={language}
        uid={currentUser?.id}
        onClose={() => setSaveToCatOpen(false)}
        onRequestNewCategory={() => {
          setSaveToCatOpen(false);
          setCreateCategoryOpen(true);
        }}
        onSaved={(nextCats) => {
          setCategories(nextCats);
          addToast(
            tx(language, "Channel saved to category!", "Kanal disimpan ke kategori!"),
            'success'
          );
        }}
      />

      <CreateCategoryFlowModal
        isOpen={createCategoryOpen}
        channels={
          followedChannelList.some((c) => c.id === channelData?.id)
            ? followedChannelList
            : channelData
              ? [channelData, ...followedChannelList]
              : followedChannelList
        }
        preselectedChannelIds={channelData?.id ? [channelData.id] : []}
        language={language}
        uid={currentUser?.id}
        onClose={() => setCreateCategoryOpen(false)}
        onCreated={() => {
          setCategories(getSubscriptionCategories(currentUser?.id));
          addToast(
            tx(language, "New category created!", "Kategori baru dibuat!"),
            'success'
          );
        }}
      />

      {/* Playlist Detail Overlay (Image 6 After Detail) */}
      <PlaylistDetailView
        isOpen={Boolean(activeDetailPlaylist)}
        playlist={activeDetailPlaylist}
        creatorName={channelTitleText}
        creatorAvatar={avatarSrc}
        isOwner={isOwner}
        language={language}
        fallbackVideos={
          (dbChannelVideos.length > 0 ? dbChannelVideos : channelVideos).map((v) => ({
            id: v.id,
            title: v.title,
            channelId: channelData.id,
            channelName: v.channelName,
            channelAvatar: avatarSrc || '',
            views: v.viewsNum,
            timestamp: v.timestamp,
            duration: v.duration,
            thumbnailUrl: v.thumbnailUrl,
            category: t('Animation', 'Animasi'),
            isVerified: true,
          }))
        }
        onClose={() => setActiveDetailPlaylist(null)}
        onPlayVideo={(vidId) => {
          setActiveDetailPlaylist(null);
          navigate(`/watch/${vidId}?src=playlist`);
        }}
        onPlaylistUpdated={() => loadProfile()}
      />
    </div>
  );
};

export const ChannelDetailPage = React.memo(ChannelDetailPageInner);
