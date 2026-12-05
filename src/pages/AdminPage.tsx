import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldAlert,
  Database,
  Upload,
  Flag,
  Image as ImageIcon,
  BarChart3,
  Trash2,
  Play,
  CheckCircle2,
  XCircle,
  Eye,
  EyeOff,
  Sparkles,
  Plus,
  Loader2,
  AlertTriangle,
  Trophy,
  Calendar,
  ShoppingBag,
  Target,
  ShieldCheck,
  MessageSquare,
} from 'lucide-react';
import { authService, dataService, AuthUser } from '../services';
import {
  deleteAllDemoData,
  DemoStatusSummary,
  fillDemoData,
  getDemoStatus,
} from '../services/demoSeed';
import {
  adminUploadVideo,
  deleteFeaturedBanner,
  deleteVideo,
  getAllVideosForAdmin,
  getAppConfig,
  getFeaturedBanners,
  getRealAnalyticsSummary,
  getReportsForAdmin,
  moderateVideo,
  RealAnalyticsSummary,
  saveFeaturedBanner,
  setAppConfig,
} from '../services/videoService';
import { ZONES } from '../data/zones';
import {
  AppealDoc,
  BadgeRarity,
  DemoSeedProgress,
  FeaturedBannerDoc,
  MissionActionType,
  MissionDefinitionDoc,
  MissionPeriod,
  MoodId,
  ReportDoc,
  SeasonalEventDoc,
  SecurityAuditLogDoc,
  ShopCategory,
  ShopItemDoc,
  VideoDoc,
} from '../types';
import { MOOD_DEFINITIONS } from '../services/moodService';
import {
  getLocalizedMissionText,
  getLocalizedSeasonalEventText,
  getLocalizedShopItemText,
} from '../services/gamificationCatalog';
import { MoodIcon } from '../components/video/MoodIcon';
import { getSecurityAuditLogsForAdmin } from '../services/securityService';
import { useToastStore } from '../store/useToastStore';
import { Button } from '../components/common/Button';
import { Modal } from '../components/common/Overlays';
import { formatViews } from '../utils';
import { idbGetAll, idbPut } from '../services/local/indexedDb';
import { FeedbackDoc } from '../services/settingsService';
import { TakoMascot } from '../components/mascot/TakoMascot';
import { logger } from '../utils/logger';
import {
  adminDeleteGamificationItem,
  adminSaveMissionDefinition,
  adminSaveSeasonalEventDefinition,
  adminSaveShopItemDefinition,
  fetchGamificationState,
} from '../services/gamificationService';
import {
  adminExecuteReportAction,
  getAllAppealsForAdmin,
  getAllReportsEnhanced,
  getAllUsersForModeration,
  resolveAppealDecision,
  toggleUserBanDirect,
} from '../services/studioAnalyticsService';
import {
  AppealIcon,
  BanIcon,
  CheckIcon,
  CloseIcon,
  ReportIcon,
  ShieldIcon,
  TrashIcon,
  WarnIcon,
} from '../components/icons/KuroIcons';
import { AnimatedTabContent } from '../components/common/MotionPrimitives';
import { soundManager } from '../services/soundManager';
import { useT } from '../i18n';

type AdminTab = 'demo' | 'upload' | 'moderation' | 'banners' | 'gamification' | 'analytics' | 'security' | 'feedback';
const ADMIN_TAB_ORDER: AdminTab[] = ['demo', 'upload', 'moderation', 'banners', 'gamification', 'analytics', 'security', 'feedback'];

export const AdminPage: React.FC = () => {
  const navigate = useNavigate();
  const addToast = useToastStore((s) => s.addToast);
  const { language, t, tf } = useT();

  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => authService.getCurrentUser());
  const [activeTab, setActiveTab] = useState<AdminTab>('demo');
  const [tabDir, setTabDir] = useState<number>(1);

  // Demo seed state
  const [demoStatus, setDemoStatus] = useState<DemoStatusSummary>({
    hasDemoData: false,
    demoVideosCount: 0,
    demoShortsCount: 0,
    demoChannelsCount: 0,
    demoUsersCount: 0,
    demoStorageFilesCount: 0,
    demoStorageBytes: 0,
    outdatedDemoVideosCount: 0,
  });
  const [showDemoBadge, setShowDemoBadge] = useState(true);
  const [seedProgress, setSeedProgress] = useState<DemoSeedProgress | null>(null);
  const [isSeeding, setIsSeeding] = useState(false);
  const [isConfirmDeleteOpen, setIsConfirmDeleteOpen] = useState(false);
  const [deleteConfirmPhrase, setDeleteConfirmPhrase] = useState('');
  const abortRef = useRef<AbortController | null>(null);

  // Simple upload state
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadDesc, setUploadDesc] = useState('');
  const [uploadZone, setUploadZone] = useState(ZONES[0].id);
  const [uploadSub, setUploadSub] = useState(ZONES[0].subCategories[0].id);
  const [uploadTags, setUploadTags] = useState('anime, kurotube, orisinal');
  const [uploadIsShort, setUploadIsShort] = useState(false);
  const [uploadMood, setUploadMood] = useState<MoodId | undefined>(undefined);
  const [uploadSpoilerHeavy, setUploadSpoilerHeavy] = useState(false);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [thumbFile, setThumbFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  // Stage 13 Security Audit Logs & Stage 17 Feedback Inbox state
  const [securityLogs, setSecurityLogs] = useState<SecurityAuditLogDoc[]>([]);
  const [secSeverityFilter, setSecSeverityFilter] = useState<'all' | 'info' | 'warning' | 'critical'>('all');
  const [secSearch, setSecSearch] = useState('');
  const [feedbackList, setFeedbackList] = useState<FeedbackDoc[]>([]);
  const [feedbackStatusFilter, setFeedbackStatusFilter] = useState<'all' | 'open' | 'reviewed' | 'resolved'>('all');
  const [feedbackCategoryFilter, setFeedbackCategoryFilter] = useState<'all' | FeedbackDoc['category']>('all');

  // Moderation & reports state
  const [allVideos, setAllVideos] = useState<VideoDoc[]>([]);
  const [reports, setReports] = useState<ReportDoc[]>([]);
  const [appeals, setAppeals] = useState<AppealDoc[]>([]);
  const [moderationUsers, setModerationUsers] = useState<any[]>([]);
  const [reportTypeFilter, setReportTypeFilter] = useState<'all' | 'video' | 'comment' | 'channel' | 'user' | 'post' | 'message' | 'circle'>('all');
  const [reportStatusFilter, setReportStatusFilter] = useState<'open' | 'all'>('open');
  const [modReasonNote, setModReasonNote] = useState('');
  const [appealReviewerNote, setAppealReviewerNote] = useState<Record<string, string>>({});
  const [banners, setBanners] = useState<FeaturedBannerDoc[]>([]);
  const [analytics, setAnalytics] = useState<RealAnalyticsSummary | null>(null);

  // New banner form
  const [bannerTitle, setBannerTitle] = useState('');
  const [bannerSubtitle, setBannerSubtitle] = useState('');
  const [bannerBadge, setBannerBadge] = useState('SOROTAN');
  const [bannerTargetUrl, setBannerTargetUrl] = useState('/');
  const [bannerImageUrl, setBannerImageUrl] = useState('');

  // Stage 9 Gamification Admin state
  const [gMissions, setGMissions] = useState<MissionDefinitionDoc[]>([]);
  const [gShopItems, setGShopItems] = useState<ShopItemDoc[]>([]);
  const [gShopQuery, setGShopQuery] = useState('');
  const [gEvents, setGEvents] = useState<SeasonalEventDoc[]>([]);

  const [newEvtTitle, setNewEvtTitle] = useState('');
  const [newEvtDesc, setNewEvtDesc] = useState('');
  const [newEvtBadgeText, setNewEvtBadgeText] = useState('SEASONAL EVENT');
  const [newEvtAccent, setNewEvtAccent] = useState('#f472b6');
  const [newEvtDays, setNewEvtDays] = useState(14);

  const [newMisTitle, setNewMisTitle] = useState('');
  const [newMisPeriod, setNewMisPeriod] = useState<MissionPeriod>('daily');
  const [newMisAction, setNewMisAction] = useState<MissionActionType>('watch_videos');
  const [newMisTarget, setNewMisTarget] = useState(3);
  const [newMisExp, setNewMisExp] = useState(30);
  const [newMisCoins, setNewMisCoins] = useState(20);
  const [newMisEventId, setNewMisEventId] = useState('');

  const [newShopName, setNewShopName] = useState('');
  const [newShopCategory, setNewShopCategory] = useState<ShopCategory>('avatar_frame');
  const [newShopPrice, setNewShopPrice] = useState(100);
  const [newShopRarity, setNewShopRarity] = useState<BadgeRarity>('rare');
  const [newShopMinLvl, setNewShopMinLvl] = useState<0 | 1 | 2 | 3 | 4 | 5 | 6>(1);
  const [newShopToken, setNewShopToken] = useState('from-cyan-400 via-sky-500 to-blue-500');

  useEffect(() => {
    const unsub = authService.onAuthStateChanged((u) => setCurrentUser(u));
    return unsub;
  }, []);

  const refreshAdminData = useCallback(async () => {
    try {
      await fetchGamificationState().catch(() => null);
      const [status, cfg, vids, reps, apps, usersList, bans, stats, mList, sList, eList, secList, fbList] = await Promise.all([
        getDemoStatus(),
        getAppConfig(),
        getAllVideosForAdmin(),
        getAllReportsEnhanced().catch(() => getReportsForAdmin()),
        getAllAppealsForAdmin().catch(() => []),
        getAllUsersForModeration().catch(() => []),
        getFeaturedBanners(false),
        getRealAnalyticsSummary(),
        idbGetAll<MissionDefinitionDoc>('mission_definitions').catch(() => []),
        idbGetAll<ShopItemDoc>('shop_items').catch(() => []),
        idbGetAll<SeasonalEventDoc>('seasonal_events').catch(() => []),
        getSecurityAuditLogsForAdmin(250).catch(() => []),
        idbGetAll<FeedbackDoc>('feedback').catch(() => []),
      ]);
      setDemoStatus(status);
      setShowDemoBadge(cfg.showDemoBadge !== false);
      setAllVideos(vids);
      setReports(reps as ReportDoc[]);
      setAppeals(apps);
      setModerationUsers(usersList);
      setBanners(bans);
      setAnalytics(stats);
      setGMissions(mList);
      setGShopItems(sList);
      setGEvents(eList);
      setSecurityLogs(secList);
      const sortedFeedback = [...fbList].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      setFeedbackList(sortedFeedback);
    } catch (e) {
      logger.error('AdminPage', 'Failed refreshing admin data', { err: e });
    }
  }, []);

  useEffect(() => {
    if (currentUser?.role === 'admin') {
      refreshAdminData();
    }
  }, [currentUser, refreshAdminData]);

  const handleToggleDemoBadge = async () => {
    const next = !showDemoBadge;
    setShowDemoBadge(next);
    try {
      await setAppConfig({ showDemoBadge: next });
      if (next) soundManager.playToggleOn();
      else soundManager.playToggleOff();
      addToast(
        next ? t('"DEMO" badge shown.', 'Badge "DEMO" ditampilkan.') : t('"DEMO" badge hidden.', 'Badge "DEMO" disembunyikan.'),
        'success'
      );
    } catch (err: any) {
      setShowDemoBadge(!next);
      addToast(err?.message || t('Failed to update badge setting.', 'Gagal memperbarui pengaturan badge.'), 'error');
    }
  };

  const handleFillDemoData = async () => {
    if (isSeeding) return;
    const ac = new AbortController();
    abortRef.current = ac;
    setIsSeeding(true);
    setSeedProgress({
      phase: 'users',
      current: 0,
      total: 40,
      percent: 0,
      message: t('Starting demo data generation...', 'Memulai pembuatan data demo...'),
    });

    try {
      const result = await fillDemoData((prog) => {
        setSeedProgress(prog);
      }, ac.signal);
      soundManager.playConfirm();
      addToast(
        tf("doneDemoVideosShortsCreated", "Selesai! {createdVideos} video & {createdShorts} Short demo dibuat.", { createdVideos: result.createdVideos, createdShorts: result.createdShorts }),
        'success'
      );
      await refreshAdminData();
    } catch (err: any) {
      if (err?.message?.includes('dibatalkan') || err?.message?.toLowerCase().includes('cancel')) {
        addToast(t('Demo data generation cancelled.', 'Pembuatan data demo dibatalkan.'), 'warning');
      } else {
        addToast(err?.message || t('Failed to populate demo data.', 'Gagal mengisi data demo.'), 'error');
      }
    } finally {
      setIsSeeding(false);
      abortRef.current = null;
    }
  };

  const handleConfirmDeleteDemo = async () => {
    const normalized = deleteConfirmPhrase.trim().toUpperCase();
    if (normalized !== 'HAPUS DEMO' && normalized !== 'DELETE DEMO') {
      addToast(t('Type HAPUS DEMO or DELETE DEMO to confirm.', 'Ketik HAPUS DEMO atau DELETE DEMO untuk konfirmasi.'), 'warning');
      return;
    }
    setIsConfirmDeleteOpen(false);
    setDeleteConfirmPhrase('');
    setIsSeeding(true);
    try {
      const res = await deleteAllDemoData((prog) => setSeedProgress(prog));
      soundManager.playCancel();
      addToast(
        tf("demoDocsFilesDeleted", "{deletedDocs} dokumen & {deletedFiles} file demo dihapus.", { deletedDocs: res.deletedDocs, deletedFiles: res.deletedFiles }),
        'success'
      );
      await refreshAdminData();
    } catch (err: any) {
      addToast(err?.message || t('Failed to delete demo data.', 'Gagal menghapus data demo.'), 'error');
    } finally {
      setIsSeeding(false);
    }
  };

  const handleUpdateFeedbackStatus = async (item: FeedbackDoc, nextStatus: FeedbackDoc['status']) => {
    try {
      const updated: FeedbackDoc = { ...item, status: nextStatus };
      await idbPut('feedback', updated);
      await dataService.setDocument('feedback', item.id, { status: nextStatus }).catch(() => undefined);
      setFeedbackList((prev) => prev.map((f) => (f.id === item.id ? updated : f)));
      soundManager.playConfirm();
      addToast(tf("feedbackStatusUpdatedTo", "Status masukan diubah ke \"{nextStatus}\".", { nextStatus }), 'success');
    } catch (err: any) {
      addToast(err?.message || t('Failed to update feedback status.', 'Gagal memperbarui status masukan.'), 'error');
    }
  };

  const handleSimpleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!videoFile || !uploadTitle.trim()) {
      addToast(t('Select a video and enter a title first.', 'Pilih video dan isi judul dahulu.'), 'warning');
      return;
    }
    setUploading(true);
    try {
      const tags = uploadTags
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean);
      const created = await adminUploadVideo({
        title: uploadTitle,
        description: uploadDesc,
        videoFile,
        thumbnailFile: thumbFile,
        zone: uploadZone,
        subCategory: uploadSub,
        tags,
        isShort: uploadIsShort,
        mood: uploadMood,
        spoilerHeavy: uploadSpoilerHeavy,
      });
      soundManager.playConfirm();
      addToast(tf("videoPublished", "Video \"{title}\" dipublikasikan!", { title: created.title }), 'success');
      setUploadTitle('');
      setUploadDesc('');
      setUploadMood(undefined);
      setUploadSpoilerHeavy(false);
      setVideoFile(null);
      setThumbFile(null);
      await refreshAdminData();
    } catch (err: any) {
      addToast(err?.message || t('Failed to upload video.', 'Gagal mengunggah video.'), 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleAddBanner = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bannerTitle.trim()) return;
    try {
      const fallbackImg = allVideos.find((v) => v.thumbnailUrl)?.thumbnailUrl || '';
      await saveFeaturedBanner({
        title: bannerTitle.trim(),
        subtitle: bannerSubtitle.trim() || t('Featured content curated by KuroTube admins.', 'Konten pilihan admin KuroTube.'),
        imageUrl: bannerImageUrl.trim() || fallbackImg,
        targetUrl: bannerTargetUrl.trim() || '/',
        badgeText: bannerBadge.trim() || t('FEATURED', 'SOROTAN'),
        order: banners.length + 1,
        enabled: true,
        isDemo: false,
      });
      soundManager.playConfirm();
      setBannerTitle('');
      setBannerSubtitle('');
      setBannerImageUrl('');
      addToast(t('Home banner added.', 'Banner Beranda ditambahkan.'), 'success');
      await refreshAdminData();
    } catch (err: any) {
      addToast(err?.message || t('Failed to save banner.', 'Gagal menyimpan banner.'), 'error');
    }
  };

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="w-full max-w-md mx-auto my-8 px-3 font-['KuroFont']" data-testid="admin_permission_denied">
        <div className="p-5 rounded-3xl bg-[#0c1220] border border-[#242e44] text-center space-y-3.5 shadow-xl">
          <div className="flex justify-center">
            <TakoMascot expression="scared" size={88} interactive />
          </div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-500/15 border border-rose-500/40 text-rose-300 text-[11px] font-bold">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>{t('Access Denied • Admin Only', 'Akses Ditolak • Khusus Admin')}</span>
          </div>
          <h1 className="text-base font-extrabold text-white">{t('Admin Permission Required', 'Izin Admin Diperlukan')}</h1>
          <p className="text-xs text-slate-400 leading-relaxed">
            {t('This page is only available for ', 'Halaman ini hanya tersedia untuk akun ')}
            <span className="text-amber-300 font-bold">admin</span>
            {t(' accounts to manage demo seeder, moderation, user feedback, and security.', ' untuk mengelola demo seeder, moderasi, masukan pengguna, dan keamanan.')}
          </p>
          <div className="p-3 rounded-xl bg-[#141824] border border-[#242e44] text-[11px] text-slate-300 break-words">
            {t('Test account:', 'Akun uji:')} <span className="text-[#38bdf8] font-bold">kuro_admin</span> • {t('Password:', 'Sandi:')}{' '}
            <code className="text-amber-300">Password123!</code>
          </div>
          <div className="flex flex-wrap justify-center gap-2 pt-1">
            <Button variant="secondary" size="sm" sfx="navigation" className="min-h-[44px]" onClick={() => navigate('/')}>
              {t('Home', 'Beranda')}
            </Button>
            <Button variant="primary" size="sm" sfx="navigation" className="min-h-[44px]" onClick={() => navigate('/dev/data')}>
              {t('Switch Account', 'Switch Akun')}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const selectedZoneObj = ZONES.find((z) => z.id === uploadZone) || ZONES[0];

  return (
    <div className="w-full min-w-0 max-w-lg mx-auto px-3 py-4 pb-24 font-['KuroFont'] space-y-4 overflow-x-hidden">
      {/* Compact Mobile Header */}
      <div className="p-3.5 rounded-2xl bg-gradient-to-br from-[#141b2d] via-[#0e1424] to-[#0a0f1c] border border-[#242e44] space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300 text-[9px] font-black uppercase tracking-wider">
              {t('Admin Console', 'Admin Console')}
            </span>
            <h1 className="text-lg font-black text-white mt-1 leading-tight">{t('KuroTube Admin Panel', 'Panel Admin KuroTube')}</h1>
            <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
              {t('Demo seeder, quick upload, moderation, feedback & security.', 'Demo seeder, upload cepat, moderasi, masukan & keamanan.')}
            </p>
          </div>
          <Button variant="secondary" size="sm" sfx="navigation" onClick={() => navigate('/')} className="shrink-0 !px-3 !py-1.5 !text-[11px] min-h-[44px]">
            {t('Home', 'Beranda')}
          </Button>
        </div>
      </div>

      {/* Neat Wrapping Mobile Tab Menu */}
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5 w-full min-w-0">
        {(
          [
            { id: 'demo', label: t('Seeder', 'Seeder'), icon: <Database className="w-3.5 h-3.5 shrink-0" /> },
            { id: 'upload', label: t('Upload', 'Upload'), icon: <Upload className="w-3.5 h-3.5 shrink-0" /> },
            { id: 'moderation', label: `${t('Moderation', 'Moderasi')} (${allVideos.length})`, icon: <Flag className="w-3.5 h-3.5 shrink-0" /> },
            { id: 'banners', label: `${t('Banners', 'Banner')} (${banners.length})`, icon: <ImageIcon className="w-3.5 h-3.5 shrink-0" /> },
            { id: 'gamification', label: t('Gamification', 'Gamifikasi'), icon: <Trophy className="w-3.5 h-3.5 shrink-0" /> },
            { id: 'analytics', label: t('Analytics', 'Analitik'), icon: <BarChart3 className="w-3.5 h-3.5 shrink-0" /> },
            { id: 'security', label: `${t('Security', 'Keamanan')} (${securityLogs.length})`, icon: <ShieldCheck className="w-3.5 h-3.5 shrink-0" /> },
            { id: 'feedback', label: `${t('Feedback', 'Masukan')} (${feedbackList.length})`, icon: <MessageSquare className="w-3.5 h-3.5 shrink-0" /> },
          ] as { id: AdminTab; label: string; icon: React.ReactNode }[]
        ).map((tab, idx) => (
          <button
            key={tab.id}
            type="button"
            data-sfx="regular"
            onClick={() => {
              const prevIdx = ADMIN_TAB_ORDER.indexOf(activeTab);
              setTabDir(idx >= prevIdx ? 1 : -1);
              setActiveTab(tab.id);
            }}
            className={`kuro-press min-w-0 flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl text-[11px] font-bold transition-colors duration-150 cursor-pointer ${
              activeTab === tab.id
                ? 'bg-[#2596be] text-white shadow-md shadow-[#2596be]/25'
                : 'bg-[#141824] text-slate-300 hover:text-white border border-[#242e44]'
            }`}
          >
            {tab.icon}
            <span className="truncate">{tab.label}</span>
          </button>
        ))}
      </div>

      <AnimatedTabContent tabKey={activeTab} direction={tabDir} className="space-y-3.5 min-w-0">
      {/* TAB 1: DEMO SEEDER */}
      {activeTab === 'demo' && (
        <div className="space-y-3.5 min-w-0">
          <div className="p-4 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-3.5 min-w-0">
            <div>
              <h2 className="text-sm font-extrabold text-white flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#38bdf8] shrink-0" />
                <span>{t('Royalty-Free Video Catalog', 'Katalog Video Bebas Hak Cipta')}</span>
              </h2>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                {t(
                  'Create 5 featured creator channels (Kagero Renderworks, Hibiki Soundcraft, Pelagic & Polar, Vektor Optik Lab, Sinema Senja Archive), 14 original videos (360p–4K, 24–240 FPS), 12 Shorts, optional dubbing, VTT subtitles, chapters & danmaku.',
                  'Buat 5 kanal kreator unggulan (Kagero Renderworks, Hibiki Soundcraft, Pelagic & Polar, Vektor Optik Lab, Sinema Senja Archive), 14 video asli (360p–4K, 24–240 FPS), 12 Short, dubbing opsional, takarir VTT, chapter & danmaku.'
                )}
              </p>
            </div>

            {/* Source & Streaming Note */}
            <div className="p-3 rounded-xl bg-[#141b2e] border border-[#2596be]/30 space-y-1">
              <div className="text-[11px] font-bold text-[#38bdf8]">{t('Original Video Sources & Offline Fallback', 'Sumber Video Asli & Fallback Offline')}</div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                {t(
                  'Uses official royalty-free HTTPS streaming sources (Wikimedia Commons, Internet Archive, Blender Foundation, Video.js) with automatic fallback to local clips when offline.',
                  'Menggunakan sumber streaming HTTPS resmi bebas hak cipta (Wikimedia Commons, Internet Archive, Blender Foundation, Video.js) dengan fallback otomatis ke klip lokal bila offline.'
                )}
              </p>
            </div>

            {/* Progress Bar */}
            {seedProgress && (
              <div className="p-3 rounded-xl bg-[#141824] border border-[#242e44] space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-bold text-[#38bdf8] flex items-center gap-1.5 min-w-0">
                    {isSeeding && <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />}
                    <span className="truncate">{seedProgress.message}</span>
                  </span>
                  <span className="font-black text-white tabular-nums shrink-0">{seedProgress.percent}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full w-full origin-left bg-gradient-to-r from-[#2596be] to-[#38bdf8] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ transform: `scaleX(${Math.max(0, Math.min(1, seedProgress.percent / 100))})` }}
                  />
                </div>
                <div className="text-[10px] text-slate-400">
                  {t('Phase:', 'Tahap:')} {seedProgress.phase} ({seedProgress.current}/{seedProgress.total})
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col gap-2 pt-0.5">
              <Button
                variant="primary"
                size="md"
                sfx="none"
                onClick={handleFillDemoData}
                isLoading={isSeeding}
                disabled={isSeeding}
                leftIcon={<Play className="w-4 h-4 fill-white" />}
                className="w-full"
              >
                {t('Fill demo data', 'Fill demo data (Isi Data Demo)')}
              </Button>

              <div className="flex gap-2">
                {isSeeding && (
                  <Button
                    variant="ghost"
                    size="sm"
                    sfx="cancel"
                    onClick={() => abortRef.current?.abort()}
                    className="flex-1"
                  >
                    {t('Cancel', 'Batalkan')}
                  </Button>
                )}

                <Button
                  variant="danger"
                  size="sm"
                  sfx="confirm"
                  onClick={() => {
                    setDeleteConfirmPhrase('');
                    setIsConfirmDeleteOpen(true);
                  }}
                  disabled={isSeeding || !demoStatus.hasDemoData}
                  leftIcon={<Trash2 className="w-3.5 h-3.5" />}
                  className="flex-1 min-h-[44px]"
                >
                  {t('Delete all demo', 'Hapus semua demo')}
                </Button>
              </div>
            </div>

            {/* Badge Toggle */}
            <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#242e44]">
              <div className="min-w-0">
                <div className="text-xs font-bold text-white">{t('"DEMO" Badge on Cards', 'Badge "DEMO" di Kartu')}</div>
                <div className="text-[10px] text-slate-400 leading-snug">
                  {t('Mark demo videos on the feed.', 'Tandai video demo pada feed.')}
                </div>
              </div>
              <button
                type="button"
                data-sfx="none"
                onClick={handleToggleDemoBadge}
                className={`px-3 py-1.5 rounded-full text-[11px] font-bold border transition-colors cursor-pointer shrink-0 ${
                  showDemoBadge
                    ? 'bg-amber-500/20 border-amber-400/50 text-amber-300'
                    : 'bg-slate-800 border-slate-700 text-slate-400'
                }`}
              >
                {showDemoBadge ? t('Active', 'Aktif') : t('Off', 'Nonaktif')}
              </button>
            </div>
          </div>

          {/* Demo Status Card */}
          <div className="p-4 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-2.5">
            <h3 className="text-xs font-extrabold text-white uppercase tracking-wide">{t('Demo Data Status', 'Status Data Demo')}</h3>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2.5 rounded-xl bg-[#141824] border border-[#242e44]">
                <div className="text-[10px] text-slate-400">{t('Videos & Shorts', 'Video & Short')}</div>
                <div className="text-lg font-black text-white mt-0.5">
                  {demoStatus.demoVideosCount + demoStatus.demoShortsCount}
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-[#141824] border border-[#242e44]">
                <div className="text-[10px] text-slate-400">{t('Demo Channels', 'Kanal Demo')}</div>
                <div className="text-lg font-black text-[#38bdf8] mt-0.5">{demoStatus.demoChannelsCount}</div>
              </div>
              <div className="p-2.5 rounded-xl bg-[#141824] border border-[#242e44]">
                <div className="text-[10px] text-slate-400">{t('/demo/ Files', 'File /demo/')}</div>
                <div className="text-lg font-black text-emerald-400 mt-0.5">{demoStatus.demoStorageFilesCount}</div>
              </div>
              <div className="p-2.5 rounded-xl bg-[#141824] border border-[#242e44]">
                <div className="text-[10px] text-slate-400">{t('Media Size', 'Ukuran Media')}</div>
                <div className="text-lg font-black text-amber-300 mt-0.5">
                  {(demoStatus.demoStorageBytes / (1024 * 1024)).toFixed(1)} MB
                </div>
              </div>
            </div>
            {demoStatus.outdatedDemoVideosCount > 0 && (
              <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-400/40 text-[11px] text-amber-200 leading-snug">
                {tf("olderDemoVideosDetectedPress", "{demoStatus} video demo versi lama terdeteksi. Tekan ", { demoStatus: demoStatus.outdatedDemoVideosCount })}
                <strong>Fill demo data</strong>{' '}
                {t('to update to the latest seekable format.', 'untuk memperbarui ke format seekable terbaru.')}
              </div>
            )}
            <p className="text-[10px] text-slate-400 leading-relaxed">
              {t(
                'Safe to re-run without duplicates. Delete demo data after real videos are uploaded in Studio (Stage 7).',
                'Aman dijalankan ulang tanpa duplikat. Hapus data demo setelah video asli diunggah di Studio (Stage 7).'
              )}
            </p>
          </div>
        </div>
      )}

      {/* TAB 2: SIMPLE ADMIN UPLOAD */}
      {activeTab === 'upload' && (
        <form
          onSubmit={handleSimpleUpload}
          className="p-4 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-3.5 min-w-0"
        >
          <div>
            <h2 className="text-sm font-extrabold text-white">{t('Quick Upload (Admin)', 'Upload Cepat (Admin)')}</h2>
            <p className="text-[11px] text-slate-400 mt-0.5">
              {t('Quick initial 1 video + title upload before Studio Stage 7.', 'Upload awal 1 video + judul sebelum Studio Stage 7.')}
            </p>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-200">{t('Video Title *', 'Judul Video *')}</label>
            <input
              type="text"
              required
              maxLength={100}
              value={uploadTitle}
              onChange={(e) => setUploadTitle(e.target.value)}
              placeholder={t('Example: KuroTube Episode 1 Teaser', 'Contoh: Teaser Episode Perdana KuroTube')}
              className="w-full rounded-xl bg-[#141824] border border-[#242e44] focus:border-[#38bdf8] px-3 py-2 text-xs text-white outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-200">{t('Description', 'Deskripsi')}</label>
            <textarea
              rows={2}
              value={uploadDesc}
              onChange={(e) => setUploadDesc(e.target.value)}
              placeholder={t('Short video summary...', 'Ringkasan singkat isi video...')}
              className="w-full rounded-xl bg-[#141824] border border-[#242e44] focus:border-[#38bdf8] px-3 py-2 text-xs text-white outline-none resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="space-y-1 min-w-0">
              <label className="block text-xs font-bold text-slate-200">{t('Zone', 'Zona')}</label>
              <select
                value={uploadZone}
                onChange={(e) => {
                  const z = ZONES.find((item) => item.id === e.target.value);
                  setUploadZone(e.target.value);
                  if (z?.subCategories[0]) setUploadSub(z.subCategories[0].id);
                }}
                className="w-full rounded-xl bg-[#141824] border border-[#242e44] px-2.5 py-2 text-xs text-white outline-none"
              >
                {ZONES.map((z) => (
                  <option key={z.id} value={z.id}>
                    {z.icon} {language === 'id' ? z.name : z.nameEn}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1 min-w-0">
              <label className="block text-xs font-bold text-slate-200">{t('Sub-Category', 'Sub-Kategori')}</label>
              <select
                value={uploadSub}
                onChange={(e) => setUploadSub(e.target.value)}
                className="w-full rounded-xl bg-[#141824] border border-[#242e44] px-2.5 py-2 text-xs text-white outline-none"
              >
                {selectedZoneObj.subCategories.map((sub) => (
                  <option key={sub.id} value={sub.id}>
                    {sub.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-200">{t('Tags (comma separated)', 'Tag (pisahkan koma)')}</label>
            <input
              type="text"
              value={uploadTags}
              onChange={(e) => setUploadTags(e.target.value)}
              className="w-full rounded-xl bg-[#141824] border border-[#242e44] focus:border-[#38bdf8] px-3 py-2 text-xs text-white outline-none"
            />
          </div>

          <div className="space-y-2.5">
            <div className="p-3 rounded-xl bg-[#141824] border border-[#242e44] space-y-1.5">
              <label className="block text-xs font-bold text-slate-200">{t('Video File (MP4/WebM) *', 'File Video (MP4/WebM) *')}</label>
              <input
                type="file"
                accept="video/*"
                required
                onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
                className="w-full text-[11px] text-slate-300 file:mr-2.5 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:bg-[#2596be]/20 file:text-[#38bdf8] file:font-bold"
              />
              {videoFile && <p className="text-[10px] text-emerald-400 truncate">{videoFile.name}</p>}
            </div>

            <div className="p-3 rounded-xl bg-[#141824] border border-[#242e44] space-y-1.5">
              <label className="block text-xs font-bold text-slate-200">{t('Thumbnail (Optional)', 'Thumbnail (Opsional)')}</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setThumbFile(e.target.files?.[0] || null)}
                className="w-full text-[11px] text-slate-300 file:mr-2.5 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:bg-slate-800 file:text-slate-200 file:font-bold"
              />
              <p className="text-[10px] text-slate-400">{t('If empty, a frame is automatically captured from the video.', 'Jika kosong, frame otomatis diambil dari video.')}</p>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-200">{t('Video Mood (Optional)', 'Mood Video (Opsional)')}</label>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5">
              <button
                type="button"
                data-sfx="regular"
                onClick={() => setUploadMood(undefined)}
                className={`px-2 py-1.5 rounded-lg border text-[11px] font-bold cursor-pointer ${
                  !uploadMood
                    ? 'bg-[#2596be]/20 border-[#38bdf8] text-[#38bdf8]'
                    : 'bg-[#141824] border-[#242e44] text-slate-300'
                }`}
              >
                {t('Auto', 'Otomatis')}
              </button>
              {MOOD_DEFINITIONS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  data-sfx="regular"
                  onClick={() => setUploadMood(m.id)}
                  className={`px-2 py-1.5 rounded-lg border text-[11px] font-bold flex items-center gap-1.5 cursor-pointer ${
                    uploadMood === m.id
                      ? `${m.badgeBgClass} ${m.badgeBorderClass} ${m.badgeTextClass}`
                      : 'bg-[#141824] border-[#242e44] text-slate-300'
                  }`}
                >
                  <MoodIcon mood={m.id} className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{language === 'id' ? m.labelId : m.labelEn}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label data-sfx="none" className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={uploadIsShort}
                onChange={(e) => {
                  const checked = e.target.checked;
                  setUploadIsShort(checked);
                  if (checked) soundManager.playToggleOn();
                  else soundManager.playToggleOff();
                }}
                className="accent-[#38bdf8]"
              />
              <span>{t('Mark as Short (9:16)', 'Tandai sebagai Short (9:16)')}</span>
            </label>

            <label data-sfx="none" className="flex items-center gap-2 text-xs text-amber-200 cursor-pointer">
              <input
                type="checkbox"
                checked={uploadSpoilerHeavy}
                onChange={(e) => {
                  const checked = e.target.checked;
                  setUploadSpoilerHeavy(checked);
                  if (checked) soundManager.playToggleOn();
                  else soundManager.playToggleOff();
                }}
                className="accent-amber-400"
              />
              <span>{t('Mark as Spoiler-Heavy', 'Tandai Penuh Spoiler (Spoiler Heavy)')}</span>
            </label>
          </div>

          <Button type="submit" variant="primary" size="md" sfx="none" isLoading={uploading} leftIcon={<Upload className="w-4 h-4" />} className="w-full">
            {t('Publish Video', 'Publikasikan Video')}
          </Button>
        </form>
      )}

      {/* TAB 3: MODERATION, REPORTS, USER WARN/BAN & APPEALS (Stage 7 Part F) */}
      {activeTab === 'moderation' && (() => {
        const filteredReports = reports.filter((r) => {
          const matchType = reportTypeFilter === 'all' || r.targetType === reportTypeFilter;
          const isOpen = r.status === 'open' || r.status === 'reviewed';
          const matchStatus = reportStatusFilter === 'all' || isOpen;
          return matchType && matchStatus;
        });
        const pendingAppealsCount = appeals.filter((a) => a.status === 'pending').length;

        return (
        <div className="space-y-3.5 min-w-0">
          {/* 1. Reports Queue */}
          <div className="p-4 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-3 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ReportIcon size={16} className="text-rose-400" />
                <h2 className="text-xs font-extrabold text-white uppercase tracking-wide">
                  {t('Reports Queue', 'Antrean Laporan')} ({filteredReports.length})
                </h2>
              </div>
              <button
                type="button"
                data-sfx="regular"
                onClick={() => setReportStatusFilter((p) => (p === 'open' ? 'all' : 'open'))}
                className="px-2.5 py-1 rounded-lg bg-[#141824] border border-[#242e44] text-[10px] font-bold text-[#38bdf8] cursor-pointer"
              >
                {reportStatusFilter === 'open' ? t('Open Only', 'Hanya Terbuka') : t('All Statuses', 'Semua Status')}
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: t('All', 'Semua') },
                  { id: 'video', label: t('Video', 'Video') },
                  { id: 'comment', label: t('Comment', 'Komentar') },
                  { id: 'post', label: t('Post', 'Postingan') },
                  { id: 'message', label: t('Message', 'Pesan') },
                  { id: 'circle', label: 'Circle' },
                  { id: 'user', label: t('User', 'Pengguna') },
                  { id: 'channel', label: t('Channel', 'Kanal') },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  data-sfx="regular"
                  onClick={() => setReportTypeFilter(f.id)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border cursor-pointer ${
                    reportTypeFilter === f.id
                      ? 'bg-[#2596be]/20 border-[#38bdf8] text-[#38bdf8]'
                      : 'bg-[#141824] border-[#242e44] text-slate-400'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <input
              type="text"
              value={modReasonNote}
              onChange={(e) => setModReasonNote(e.target.value)}
              placeholder={t('Action reason note (for warning / ban)...', 'Catatan alasan tindakan (untuk peringatan / ban)...')}
              className="w-full rounded-xl bg-[#141824] border border-[#242e44] focus:border-[#38bdf8] px-3 py-2 text-xs text-white outline-none"
            />

            {filteredReports.length === 0 ? (
              <p className="text-xs text-slate-400">{t('No reports match this filter.', 'Tidak ada laporan pada filter ini.')}</p>
            ) : (
              <div className="space-y-2 max-h-[380px] overflow-y-auto no-scrollbar">
                {filteredReports.map((rep) => (
                  <div
                    key={rep.id}
                    className="p-3 rounded-xl bg-[#141824] border border-[#242e44] space-y-2.5"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                        <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold uppercase text-[9px]">
                          {rep.reason}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-[#0c1220] border border-[#242e44] text-[#38bdf8] uppercase text-[9px] font-bold">
                          {rep.targetType}
                        </span>
                        <span className="text-slate-300 font-semibold truncate max-w-[180px]">
                          {rep.targetTitle || rep.targetId}
                        </span>
                        <span className="text-slate-500 uppercase text-[9px] font-bold">
                          {rep.status}
                          {rep.resolutionAction ? ` (${rep.resolutionAction})` : ''}
                        </span>
                      </div>
                      {rep.detail && <p className="text-xs text-slate-300 break-words">{rep.detail}</p>}
                    </div>

                    {(rep.status === 'open' || rep.status === 'reviewed') && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                        {(rep.targetType === 'video' ||
                          rep.targetType === 'comment' ||
                          rep.targetType === 'post' ||
                          rep.targetType === 'message' ||
                          rep.targetType === 'circle') && (
                          <button
                            type="button"
                            data-sfx="none"
                            onClick={async () => {
                              try {
                                await adminExecuteReportAction({
                                  reportId: rep.id,
                                  action: 'delete_target',
                                  reasonNote: modReasonNote,
                                });
                                soundManager.playCancel();
                                addToast(t('Target deleted/taken down.', 'Target dihapus/diturunkan.'), 'success');
                                await refreshAdminData();
                              } catch (err: any) {
                                addToast(err?.message || t('Failed to delete report target.', 'Gagal menghapus target laporan.'), 'error');
                              }
                            }}
                            className="min-h-[40px] px-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <TrashIcon size={13} />
                            <span>{t('Delete', 'Hapus')}</span>
                          </button>
                        )}
                        <button
                          type="button"
                          data-sfx="none"
                          onClick={async () => {
                            try {
                              await adminExecuteReportAction({
                                reportId: rep.id,
                                action: 'warn_user',
                                reasonNote: modReasonNote || rep.reason,
                              });
                              soundManager.playConfirm();
                              addToast(t('Warning sent to user.', 'Peringatan dikirim ke pengguna.'), 'warning');
                              await refreshAdminData();
                            } catch (err: any) {
                              addToast(err?.message || t('Failed to send warning.', 'Gagal mengirim peringatan.'), 'error');
                            }
                          }}
                          className="min-h-[40px] px-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <WarnIcon size={13} />
                          <span>{t('Warn', 'Peringatan')}</span>
                        </button>
                        <button
                          type="button"
                          data-sfx="none"
                          onClick={async () => {
                            try {
                              await adminExecuteReportAction({
                                reportId: rep.id,
                                action: 'ban_user',
                                reasonNote: modReasonNote || rep.reason,
                              });
                              soundManager.playCancel();
                              addToast(t('Target account banned.', 'Akun target dibanned.'), 'error');
                              await refreshAdminData();
                            } catch (err: any) {
                              addToast(err?.message || t('Failed to ban target account.', 'Gagal mem-ban akun target.'), 'error');
                            }
                          }}
                          className="min-h-[40px] px-2 rounded-xl bg-rose-700/30 hover:bg-rose-700/40 border border-rose-500/50 text-rose-200 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <BanIcon size={13} />
                          <span>{t('Ban Account', 'Ban Akun')}</span>
                        </button>
                        <button
                          type="button"
                          data-sfx="none"
                          onClick={async () => {
                            try {
                              await adminExecuteReportAction({
                                reportId: rep.id,
                                action: 'dismiss',
                                reasonNote: modReasonNote,
                              });
                              soundManager.playCancel();
                              addToast(t('Report dismissed.', 'Laporan diabaikan.'), 'info');
                              await refreshAdminData();
                            } catch (err: any) {
                              addToast(err?.message || t('Failed to dismiss report.', 'Gagal mengabaikan laporan.'), 'error');
                            }
                          }}
                          className="min-h-[40px] px-2 rounded-xl bg-[#0c1220] hover:bg-slate-800 border border-[#242e44] text-slate-300 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <CloseIcon size={13} />
                          <span>{t('Dismiss', 'Abaikan')}</span>
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 2. Appeals Review Queue */}
          <div className="p-4 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-2.5 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <AppealIcon size={16} className="text-[#38bdf8]" />
                <h2 className="text-xs font-extrabold text-white uppercase tracking-wide">
                  {t('Review Appeals', 'Tinjau Banding')} ({pendingAppealsCount} {t('pending', 'menunggu')} / {appeals.length} {t('total', 'total')})
                </h2>
              </div>
            </div>
            {appeals.length === 0 ? (
              <p className="text-xs text-slate-400">{t('No appeals submitted yet.', 'Belum ada pengajuan banding.')}</p>
            ) : (
              <div className="space-y-2 max-h-[340px] overflow-y-auto no-scrollbar">
                {appeals.map((ap) => (
                  <div
                    key={ap.id}
                    className="p-3 rounded-xl bg-[#141824] border border-[#242e44] space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-xs font-bold text-white">
                        {ap.userName} ({ap.targetType === 'ban' ? t('Account Appeal', 'Banding Akun') : t('Removed Video', 'Video Dihapus')})
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          ap.status === 'approved'
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : ap.status === 'rejected'
                            ? 'bg-rose-500/20 text-rose-300'
                            : 'bg-amber-500/20 text-amber-300'
                        }`}
                      >
                        {ap.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300">{ap.reason}</p>
                    {ap.evidenceNote && (
                      <p className="text-[11px] text-slate-400">{t('Evidence:', 'Bukti:')} {ap.evidenceNote}</p>
                    )}
                    {ap.status === 'pending' && (
                      <div className="space-y-2 pt-1">
                        <input
                          type="text"
                          value={appealReviewerNote[ap.id] || ''}
                          onChange={(e) =>
                            setAppealReviewerNote((prev) => ({ ...prev, [ap.id]: e.target.value }))
                          }
                          placeholder={t('Reviewer note...', 'Catatan peninjau...')}
                          className="w-full rounded-xl bg-[#0c1220] border border-[#242e44] px-3 py-1.5 text-xs text-white outline-none"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            data-sfx="none"
                            onClick={async () => {
                              try {
                                await resolveAppealDecision(
                                  ap.id,
                                  'approved',
                                  appealReviewerNote[ap.id] || t('Approved by admin', 'Disetujui admin')
                                );
                                soundManager.playConfirm();
                                addToast(t('Appeal approved & account/content restored.', 'Banding disetujui & akun/konten dipulihkan.'), 'success');
                                await refreshAdminData();
                              } catch (err: any) {
                                addToast(err?.message || t('Failed to approve appeal.', 'Gagal menyetujui banding.'), 'error');
                              }
                            }}
                            className="min-h-[40px] px-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <CheckIcon size={14} />
                            <span>{t('Approve', 'Setujui')}</span>
                          </button>
                          <button
                            type="button"
                            data-sfx="none"
                            onClick={async () => {
                              try {
                                await resolveAppealDecision(
                                  ap.id,
                                  'rejected',
                                  appealReviewerNote[ap.id] || t('Rejected by admin', 'Ditolak admin')
                                );
                                soundManager.playCancel();
                                addToast(t('Appeal rejected.', 'Banding ditolak.'), 'info');
                                await refreshAdminData();
                              } catch (err: any) {
                                addToast(err?.message || t('Failed to reject appeal.', 'Gagal menolak banding.'), 'error');
                              }
                            }}
                            className="min-h-[40px] px-3 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <CloseIcon size={14} />
                            <span>{t('Reject', 'Tolak')}</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 3. User Accounts Moderation */}
          <div className="p-4 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-2.5 min-w-0">
            <div className="flex items-center gap-2">
              <ShieldIcon size={16} className="text-[#38bdf8]" />
              <h2 className="text-xs font-extrabold text-white uppercase tracking-wide">
                {t('User Moderation', 'Moderasi Pengguna')} ({moderationUsers.length})
              </h2>
            </div>
            {moderationUsers.length === 0 ? (
              <p className="text-xs text-slate-400">{t('No non-demo accounts registered yet.', 'Belum ada akun non-demo terdaftar.')}</p>
            ) : (
              <div className="space-y-2 max-h-[260px] overflow-y-auto no-scrollbar">
                {moderationUsers.map((u) => (
                  <div
                    key={u.id}
                    className="p-2.5 rounded-xl bg-[#141824] border border-[#242e44] flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-white truncate">
                        {u.displayName} (@{u.username})
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {t('Role:', 'Role:')} {u.role} | {t('Warnings:', 'Peringatan:')} {u.warningsCount || 0} |{' '}
                        <span className={u.isBanned ? 'text-rose-400 font-bold' : 'text-emerald-400'}>
                          {u.isBanned ? t('BANNED', 'DIBANNED') : t('Active', 'Aktif')}
                        </span>
                      </div>
                    </div>
                    {u.id !== currentUser.id && (
                      <button
                        type="button"
                        data-sfx="none"
                        onClick={async () => {
                          try {
                            await toggleUserBanDirect(u.id, !u.isBanned);
                            if (u.isBanned) soundManager.playConfirm();
                            else soundManager.playCancel();
                            addToast(
                              u.isBanned ? t('Account ban lifted.', 'Ban akun dicabut.') : t('Account banned.', 'Akun dibanned.'),
                              'info'
                            );
                            await refreshAdminData();
                          } catch (err: any) {
                            addToast(err?.message || t('Failed to update user ban status.', 'Gagal mengubah status ban pengguna.'), 'error');
                          }
                        }}
                        className={`min-h-[38px] px-3 rounded-xl text-[11px] font-bold border cursor-pointer shrink-0 ${
                          u.isBanned
                            ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                            : 'bg-rose-500/20 border-rose-500/40 text-rose-300'
                        }`}
                      >
                        {u.isBanned ? t('Unban', 'Cabut Ban') : t('Ban Account', 'Ban Akun')}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="p-4 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-2.5 min-w-0">
            <h2 className="text-xs font-extrabold text-white uppercase tracking-wide">
              {t('Videos List', 'Daftar Video')} ({allVideos.length})
            </h2>
            {allVideos.length === 0 ? (
              <p className="text-xs text-slate-400">{t('No videos in database yet.', 'Belum ada video di database.')}</p>
            ) : (
              <div className="space-y-2 max-h-[420px] overflow-y-auto no-scrollbar">
                {allVideos.map((vid) => (
                  <div
                    key={vid.id}
                    className="p-2.5 rounded-xl bg-[#141824] border border-[#242e44] flex items-center justify-between gap-2.5"
                  >
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-center gap-1.5 min-w-0">
                        {vid.isDemo && (
                          <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[9px] font-black shrink-0">
                            DEMO
                          </span>
                        )}
                        <span className="text-xs font-bold text-white truncate">{vid.title}</span>
                      </div>
                      <div className="text-[10px] text-slate-400 truncate">
                        {vid.channelName} • {formatViews(vid.viewsCount, language)} •{' '}
                        <span className={vid.moderationStatus === 'approved' ? 'text-emerald-400' : 'text-rose-400'}>
                          {vid.moderationStatus}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        data-sfx="navigation"
                        onClick={() => navigate(`/watch/${vid.id}`)}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                        title={t('Play', 'Putar')}
                      >
                        <Play className="w-3.5 h-3.5" />
                      </button>
                      {vid.moderationStatus !== 'approved' ? (
                        <button
                          type="button"
                          data-sfx="none"
                          onClick={async () => {
                            try {
                              await moderateVideo(vid.id, 'approved', 'public');
                              soundManager.playConfirm();
                              addToast(t('Video approved.', 'Video disetujui.'), 'success');
                              await refreshAdminData();
                            } catch (err: any) {
                              addToast(err?.message || t('Failed to approve video.', 'Gagal menyetujui video.'), 'error');
                            }
                          }}
                          className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 cursor-pointer"
                          title={t('Approve', 'Setujui')}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          data-sfx="none"
                          onClick={async () => {
                            try {
                              await moderateVideo(vid.id, 'flagged', 'private');
                              soundManager.playToggleOff();
                              addToast(t('Video hidden.', 'Video disembunyikan.'), 'warning');
                              await refreshAdminData();
                            } catch (err: any) {
                              addToast(err?.message || t('Failed to hide video.', 'Gagal menyembunyikan video.'), 'error');
                            }
                          }}
                          className="p-1.5 rounded-lg bg-amber-500/20 text-amber-300 cursor-pointer"
                          title={t('Hide', 'Sembunyikan')}
                        >
                          <XCircle className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <button
                        type="button"
                        data-sfx="none"
                        onClick={async () => {
                          try {
                            await deleteVideo(vid.id);
                            soundManager.playCancel();
                            addToast(t('Video deleted.', 'Video dihapus.'), 'info');
                            await refreshAdminData();
                          } catch (err: any) {
                            addToast(err?.message || t('Failed to delete video.', 'Gagal menghapus video.'), 'error');
                          }
                        }}
                        className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400 cursor-pointer"
                        title={t('Delete', 'Hapus')}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        );
      })()}

      {/* TAB 4: BANNERS */}
      {activeTab === 'banners' && (
        <div className="space-y-3.5 min-w-0">
          <form onSubmit={handleAddBanner} className="p-4 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-2.5">
            <h2 className="text-xs font-extrabold text-white uppercase tracking-wide">{t('Add Home Banner', 'Tambah Banner Beranda')}</h2>
            <input
              type="text"
              required
              value={bannerTitle}
              onChange={(e) => setBannerTitle(e.target.value)}
              placeholder={t('Highlight title...', 'Judul sorotan...')}
              className="w-full rounded-xl bg-[#141824] border border-[#242e44] px-3 py-2 text-xs text-white outline-none"
            />
            <input
              type="text"
              value={bannerSubtitle}
              onChange={(e) => setBannerSubtitle(e.target.value)}
              placeholder={t('Short subtitle...', 'Subjudul singkat...')}
              className="w-full rounded-xl bg-[#141824] border border-[#242e44] px-3 py-2 text-xs text-white outline-none"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={bannerBadge}
                onChange={(e) => setBannerBadge(e.target.value)}
                placeholder={t('Badge (e.g. NEW)', 'Badge (mis. BARU)')}
                className="w-full rounded-xl bg-[#141824] border border-[#242e44] px-3 py-2 text-xs text-white outline-none"
              />
              <input
                type="text"
                value={bannerTargetUrl}
                onChange={(e) => setBannerTargetUrl(e.target.value)}
                placeholder={t('Route (/zones/anime)', 'Rute (/zones/anime)')}
                className="w-full rounded-xl bg-[#141824] border border-[#242e44] px-3 py-2 text-xs text-white outline-none"
              />
            </div>
            <input
              type="text"
              value={bannerImageUrl}
              onChange={(e) => setBannerImageUrl(e.target.value)}
              placeholder={t('Image URL (optional)', 'URL gambar (opsional)')}
              className="w-full rounded-xl bg-[#141824] border border-[#242e44] px-3 py-2 text-xs text-white outline-none"
            />
            <Button type="submit" variant="primary" size="sm" sfx="none" leftIcon={<Plus className="w-4 h-4" />} className="w-full">
              {t('Save Banner', 'Simpan Banner')}
            </Button>
          </form>

          <div className="p-4 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-2.5">
            <h2 className="text-xs font-extrabold text-white uppercase tracking-wide">
              {t('Banners List', 'Daftar Banner')} ({banners.length})
            </h2>
            {banners.length === 0 ? (
              <p className="text-xs text-slate-400">{t('No banners saved yet.', 'Belum ada banner tersimpan.')}</p>
            ) : (
              <div className="space-y-2">
                {banners.map((b) => (
                  <div key={b.id} className="p-2.5 rounded-xl bg-[#141824] border border-[#242e44] flex items-center justify-between gap-2.5">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[9px] font-black text-[#38bdf8]">{b.badgeText}</span>
                        {b.isDemo && <span className="text-[9px] text-amber-300 font-bold">DEMO</span>}
                      </div>
                      <div className="text-xs font-bold text-white truncate">{b.title}</div>
                      <div className="text-[10px] text-slate-400 truncate">{b.targetUrl}</div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        data-sfx="none"
                        onClick={async () => {
                          try {
                            const next = !b.enabled;
                            await saveFeaturedBanner({ ...b, enabled: next });
                            if (next) soundManager.playToggleOn();
                            else soundManager.playToggleOff();
                            await refreshAdminData();
                          } catch (err: any) {
                            addToast(err?.message || t('Failed to update banner status.', 'Gagal mengubah status banner.'), 'error');
                          }
                        }}
                        className="p-1.5 rounded-lg bg-slate-800 text-slate-200 cursor-pointer"
                        title={b.enabled ? t('Disable', 'Nonaktifkan') : t('Enable', 'Aktifkan')}
                      >
                        {b.enabled ? <Eye className="w-4 h-4 text-emerald-400" /> : <EyeOff className="w-4 h-4 text-slate-500" />}
                      </button>
                      <button
                        type="button"
                        data-sfx="none"
                        onClick={async () => {
                          try {
                            await deleteFeaturedBanner(b.id);
                            soundManager.playCancel();
                            addToast(t('Banner deleted.', 'Banner dihapus.'), 'info');
                            await refreshAdminData();
                          } catch (err: any) {
                            addToast(err?.message || t('Failed to delete banner.', 'Gagal menghapus banner.'), 'error');
                          }
                        }}
                        className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4B: GAMIFICATION, MISSIONS, COIN SHOP & SEASONAL EVENTS (Stage 9) */}
      {activeTab === 'gamification' && (
        <div className="space-y-4 min-w-0">
          {/* Section H: Seasonal Events Admin */}
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!newEvtTitle.trim()) return;
              try {
                const startAt = new Date().toISOString();
                const endAt = new Date(Date.now() + Math.max(1, newEvtDays) * 86400000).toISOString();
                await adminSaveSeasonalEventDefinition({
                  title: newEvtTitle.trim(),
                  titleId: newEvtTitle.trim(),
                  description: newEvtDesc.trim() || 'Limited-time KuroTube seasonal festival.',
                  descriptionId: newEvtDesc.trim() || 'Festival musiman terbatas KuroTube.',
                  badgeText: newEvtBadgeText.trim() || 'SEASONAL',
                  accentColor: newEvtAccent || '#f472b6',
                  startAt,
                  endAt,
                  enabled: true,
                });
                soundManager.playConfirm();
                setNewEvtTitle('');
                setNewEvtDesc('');
                addToast(t('Seasonal event saved!', 'Event musiman disimpan!'), 'success');
                await refreshAdminData();
              } catch (err: any) {
                addToast(err?.message || t('Failed to save event.', 'Gagal menyimpan event.'), 'error');
              }
            }}
            className="p-4 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-2.5"
          >
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#f472b6]" />
              <h2 className="text-xs font-extrabold text-white uppercase tracking-wide">
                {t('Limited Seasonal Events', 'Event Musiman Terbatas')} ({gEvents.length})
              </h2>
            </div>
            <input
              type="text"
              required
              value={newEvtTitle}
              onChange={(e) => setNewEvtTitle(e.target.value)}
              placeholder={t('Seasonal Event Name (e.g. Winter Reef Gala)...', 'Nama Event Musiman (mis. Winter Reef Gala)...')}
              className="w-full rounded-xl bg-[#141824] border border-[#242e44] px-3 py-2 text-xs text-white outline-none"
            />
            <input
              type="text"
              value={newEvtDesc}
              onChange={(e) => setNewEvtDesc(e.target.value)}
              placeholder={t('Short event description...', 'Deskripsi singkat event...')}
              className="w-full rounded-xl bg-[#141824] border border-[#242e44] px-3 py-2 text-xs text-white outline-none"
            />
            <div className="grid grid-cols-3 gap-2">
              <input
                type="text"
                value={newEvtBadgeText}
                onChange={(e) => setNewEvtBadgeText(e.target.value)}
                placeholder={t('Badge Label', 'Label Badge')}
                className="rounded-xl bg-[#141824] border border-[#242e44] px-2.5 py-2 text-xs text-white outline-none"
              />
              <input
                type="color"
                value={newEvtAccent}
                onChange={(e) => setNewEvtAccent(e.target.value)}
                aria-label={t('Event accent color', 'Warna aksen event')}
                className="w-full h-9 rounded-xl bg-[#141824] border border-[#242e44] p-1 cursor-pointer"
              />
              <input
                type="number"
                min={1}
                max={90}
                value={newEvtDays}
                onChange={(e) => setNewEvtDays(Number(e.target.value) || 7)}
                placeholder={t('Duration (days)', 'Durasi (hari)')}
                className="rounded-xl bg-[#141824] border border-[#242e44] px-2.5 py-2 text-xs text-white outline-none"
              />
            </div>
            <Button type="submit" variant="primary" size="sm" sfx="none" leftIcon={<Plus className="w-4 h-4" />} className="w-full">
              {t('Create Seasonal Event', 'Buat Event Musiman')}
            </Button>

            {gEvents.length > 0 && (
              <div className="space-y-1.5 pt-2 max-h-48 overflow-y-auto no-scrollbar">
                {gEvents.map((ev) => (
                  <div
                    key={ev.id}
                    className="p-2.5 rounded-xl bg-[#141824] border border-[#242e44] flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: ev.accentColor }}
                        />
                        <span className="text-xs font-bold text-white truncate">
                          {language === 'id' ? (ev.titleId || ev.title) : (ev.title || ev.titleId)}
                        </span>
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {ev.badgeText} • {t('until', 's.d.')} {new Date(ev.endAt).toLocaleDateString(language === 'id' ? 'id-ID' : 'en-US')}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        data-sfx="none"
                        onClick={async () => {
                          try {
                            const next = !ev.enabled;
                            await adminSaveSeasonalEventDefinition({ ...ev, enabled: next });
                            if (next) soundManager.playToggleOn();
                            else soundManager.playToggleOff();
                            await refreshAdminData();
                          } catch (err: any) {
                            addToast(err?.message || t('Failed to update event status.', 'Gagal mengubah status event.'), 'error');
                          }
                        }}
                        className="p-1.5 rounded-lg bg-slate-800 text-slate-200 cursor-pointer"
                      >
                        {ev.enabled ? <Eye className="w-3.5 h-3.5 text-emerald-400" /> : <EyeOff className="w-3.5 h-3.5 text-slate-500" />}
                      </button>
                      <button
                        type="button"
                        data-sfx="none"
                        onClick={async () => {
                          try {
                            await adminDeleteGamificationItem('seasonal_events', ev.id);
                            soundManager.playCancel();
                            addToast(t('Event deleted.', 'Event dihapus.'), 'info');
                            await refreshAdminData();
                          } catch (err: any) {
                            addToast(err?.message || t('Failed to delete event.', 'Gagal menghapus event.'), 'error');
                          }
                        }}
                        className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </form>

          {/* Section C: Mission Definitions Admin */}
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!newMisTitle.trim()) return;
              try {
                await adminSaveMissionDefinition({
                  title: newMisTitle.trim(),
                  titleId: newMisTitle.trim(),
                  description: `Complete ${newMisTarget}x ${newMisAction.replace('_', ' ')}`,
                  descriptionId: `Selesaikan target ${newMisTarget}x aksi ${newMisAction.replace('_', ' ')}.`,
                  period: newMisPeriod,
                  actionType: newMisAction,
                  targetCount: newMisTarget,
                  rewardExp: newMisExp,
                  rewardCoins: newMisCoins,
                  seasonalEventId: newMisEventId || undefined,
                  enabled: true,
                });
                soundManager.playConfirm();
                setNewMisTitle('');
                addToast(t('New mission added!', 'Misi baru ditambahkan!'), 'success');
                await refreshAdminData();
              } catch (err: any) {
                addToast(err?.message || t('Failed to save mission.', 'Gagal menyimpan misi.'), 'error');
              }
            }}
            className="p-4 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-2.5"
          >
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-[#38bdf8]" />
              <h2 className="text-xs font-extrabold text-white uppercase tracking-wide">
                {t('Manage Missions', 'Kelola Misi')} ({gMissions.length})
              </h2>
            </div>
            <input
              type="text"
              required
              value={newMisTitle}
              onChange={(e) => setNewMisTitle(e.target.value)}
              placeholder={t('Mission title (e.g. Watch 5 Anime Videos)...', 'Judul misi (mis. Tonton 5 Video Anime)...')}
              className="w-full rounded-xl bg-[#141824] border border-[#242e44] px-3 py-2 text-xs text-white outline-none"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={newMisPeriod}
                onChange={(e) => setNewMisPeriod(e.target.value as MissionPeriod)}
                className="rounded-xl bg-[#141824] border border-[#242e44] px-2.5 py-2 text-xs text-white outline-none"
              >
                <option value="daily">{t('Daily', 'Harian (Daily)')}</option>
                <option value="weekly">{t('Weekly', 'Mingguan (Weekly)')}</option>
                <option value="one_time">{t('One-Time', 'Sekali (One-Time)')}</option>
                <option value="seasonal">{t('Seasonal', 'Musiman (Seasonal)')}</option>
              </select>
              <select
                value={newMisAction}
                onChange={(e) => setNewMisAction(e.target.value as MissionActionType)}
                className="rounded-xl bg-[#141824] border border-[#242e44] px-2.5 py-2 text-xs text-white outline-none"
              >
                <option value="watch_videos">{t('Watch Videos', 'Tonton Video')}</option>
                <option value="watch_minutes">{t('Watch Minutes', 'Menit Menonton')}</option>
                <option value="post_comment">{t('Post Comment', 'Tulis Komentar')}</option>
                <option value="follow_channel">{t('Follow Channel', 'Ikuti Kanal')}</option>
                <option value="share_video">{t('Share Video', 'Bagikan Video')}</option>
                <option value="upload_video">{t('Upload Video', 'Unggah Video')}</option>
                <option value="daily_checkin">{t('Daily Check-in', 'Check-in Harian')}</option>
              </select>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <input
                type="number"
                min={1}
                value={newMisTarget}
                onChange={(e) => setNewMisTarget(Number(e.target.value) || 1)}
                placeholder={t('Target', 'Target')}
                className="rounded-xl bg-[#141824] border border-[#242e44] px-2.5 py-2 text-xs text-white outline-none"
              />
              <input
                type="number"
                min={0}
                value={newMisExp}
                onChange={(e) => setNewMisExp(Number(e.target.value) || 0)}
                placeholder={t('EXP Reward', 'Hadiah EXP')}
                className="rounded-xl bg-[#141824] border border-[#242e44] px-2.5 py-2 text-xs text-white outline-none"
              />
              <input
                type="number"
                min={0}
                value={newMisCoins}
                onChange={(e) => setNewMisCoins(Number(e.target.value) || 0)}
                placeholder={t('Coin Reward', 'Hadiah Koin')}
                className="rounded-xl bg-[#141824] border border-[#242e44] px-2.5 py-2 text-xs text-white outline-none"
              />
            </div>
            {gEvents.length > 0 && (
              <select
                value={newMisEventId}
                onChange={(e) => setNewMisEventId(e.target.value)}
                className="w-full rounded-xl bg-[#141824] border border-[#242e44] px-2.5 py-2 text-xs text-white outline-none"
              >
                <option value="">{t('No seasonal event link (General)', 'Tanpa ikatan event musiman (Umum)')}</option>
                {gEvents.map((ev) => (
                  <option key={ev.id} value={ev.id}>
                    {t('Event:', 'Event:')} {language === 'id' ? (ev.titleId || ev.title) : (ev.title || ev.titleId)}
                  </option>
                ))}
              </select>
            )}
            <Button type="submit" variant="primary" size="sm" sfx="none" leftIcon={<Plus className="w-4 h-4" />} className="w-full">
              {t('Save Mission', 'Simpan Misi')}
            </Button>

            <div className="space-y-1.5 pt-2 max-h-56 overflow-y-auto no-scrollbar">
              {gMissions.map((m) => (
                <div
                  key={m.id}
                  className="p-2.5 rounded-xl bg-[#141824] border border-[#242e44] flex items-center justify-between gap-2"
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-white truncate">
                      {language === 'id' ? (m.titleId || m.title) : (m.title || m.titleId)}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      {m.period} • {t('Target', 'Target')} {m.targetCount} • +{m.rewardExp} EXP / +{m.rewardCoins} {t('Coins', 'Koin')}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      data-sfx="none"
                      onClick={async () => {
                        try {
                          const next = !m.enabled;
                          await adminSaveMissionDefinition({ ...m, enabled: next });
                          if (next) soundManager.playToggleOn();
                          else soundManager.playToggleOff();
                          await refreshAdminData();
                        } catch (err: any) {
                          addToast(err?.message || t('Failed to update mission status.', 'Gagal mengubah status misi.'), 'error');
                        }
                      }}
                      className="p-1.5 rounded-lg bg-slate-800 text-slate-200 cursor-pointer"
                    >
                      {m.enabled ? <Eye className="w-3.5 h-3.5 text-emerald-400" /> : <EyeOff className="w-3.5 h-3.5 text-slate-500" />}
                    </button>
                    <button
                      type="button"
                      data-sfx="none"
                      onClick={async () => {
                        try {
                          await adminDeleteGamificationItem('mission_definitions', m.id);
                          soundManager.playCancel();
                          addToast(t('Mission deleted.', 'Misi dihapus.'), 'info');
                          await refreshAdminData();
                        } catch (err: any) {
                          addToast(err?.message || t('Failed to delete mission.', 'Gagal menghapus misi.'), 'error');
                        }
                      }}
                      className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </form>

          {/* Section E: Virtual Coin Shop Items Admin */}
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!newShopName.trim()) return;
              try {
                await adminSaveShopItemDefinition({
                  name: newShopName.trim(),
                  nameId: newShopName.trim(),
                  description: 'Virtual-only shop cosmetic curated by KuroTube admins.',
                  descriptionId: 'Kosmetik koin virtual eksklusif dikurasi oleh admin KuroTube.',
                  category: newShopCategory,
                  priceCoins: newShopPrice,
                  rarity: newShopRarity,
                  minLevel: newShopMinLvl,
                  previewToken: newShopToken.trim() || 'from-cyan-400 via-sky-500 to-blue-500',
                  enabled: true,
                });
                soundManager.playConfirm();
                setNewShopName('');
                addToast(t('Coin Shop item added!', 'Item Toko Koin ditambahkan!'), 'success');
                await refreshAdminData();
              } catch (err: any) {
                addToast(err?.message || t('Failed to add shop item.', 'Gagal menambah item toko.'), 'error');
              }
            }}
            className="p-4 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-2.5"
          >
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-amber-400" />
              <h2 className="text-xs font-extrabold text-white uppercase tracking-wide">
                {t('Virtual Coin Shop', 'Toko Koin Virtual')} ({gShopItems.length} {t('Items', 'Item')})
              </h2>
            </div>
            <input
              type="text"
              required
              value={newShopName}
              onChange={(e) => setNewShopName(e.target.value)}
              placeholder={t('Cosmetic item name...', 'Nama item kosmetik...')}
              className="w-full rounded-xl bg-[#141824] border border-[#242e44] px-3 py-2 text-xs text-white outline-none"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={newShopCategory}
                onChange={(e) => setNewShopCategory(e.target.value as ShopCategory)}
                className="rounded-xl bg-[#141824] border border-[#242e44] px-2.5 py-2 text-xs text-white outline-none"
              >
                <option value="avatar_frame">{t('Avatar Frame', 'Bingkai Avatar')}</option>
                <option value="profile_theme">{t('Profile Theme', 'Tema Profil')}</option>
                <option value="danmaku_style">{t('Danmaku Style', 'Gaya Danmaku')}</option>
                <option value="sticker_pack">{t('Sticker Pack', 'Paket Stiker')}</option>
                <option value="mascot_outfit">{t('Kuro Outfit', 'Kostum Kuro')}</option>
                <option value="consumable">{t('Consumable Item', 'Item Konsumabel')}</option>
              </select>
              <select
                value={newShopRarity}
                onChange={(e) => setNewShopRarity(e.target.value as BadgeRarity)}
                className="rounded-xl bg-[#141824] border border-[#242e44] px-2.5 py-2 text-xs text-white outline-none"
              >
                <option value="common">Common</option>
                <option value="rare">Rare</option>
                <option value="epic">Epic</option>
                <option value="legendary">Legendary</option>
                <option value="limited">Limited</option>
              </select>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <input
                type="number"
                min={5}
                value={newShopPrice}
                onChange={(e) => setNewShopPrice(Number(e.target.value) || 50)}
                placeholder={t('Coin Price', 'Harga Koin')}
                className="rounded-xl bg-[#141824] border border-[#242e44] px-2.5 py-2 text-xs text-white outline-none"
              />
              <input
                type="number"
                min={0}
                max={6}
                value={newShopMinLvl}
                onChange={(e) => setNewShopMinLvl(Math.min(6, Math.max(0, Number(e.target.value) || 0)) as 0 | 1 | 2 | 3 | 4 | 5 | 6)}
                placeholder={t('Min Level', 'Min Level')}
                className="rounded-xl bg-[#141824] border border-[#242e44] px-2.5 py-2 text-xs text-white outline-none"
              />
              <input
                type="text"
                value={newShopToken}
                onChange={(e) => setNewShopToken(e.target.value)}
                placeholder={t('Preview Token', 'Preview Token')}
                className="rounded-xl bg-[#141824] border border-[#242e44] px-2.5 py-2 text-xs text-white outline-none"
              />
            </div>
            <Button type="submit" variant="primary" size="sm" sfx="none" leftIcon={<Plus className="w-4 h-4" />} className="w-full">
              {t('Add Shop Item (Virtual Coins)', 'Tambah Item Toko (Koin Virtual)')}
            </Button>

            <div className="pt-2 flex items-center gap-2">
              <input
                type="text"
                value={gShopQuery}
                onChange={(e) => setGShopQuery(e.target.value)}
                placeholder={tf("filterShopItems", "Filter {gShopItemsCount} item toko...", { gShopItemsCount: gShopItems.length })}
                className="flex-1 rounded-xl bg-[#141824] border border-[#242e44] px-2.5 py-1.5 text-xs text-white outline-none"
              />
            </div>

            <div className="space-y-1.5 pt-1 max-h-56 overflow-y-auto no-scrollbar">
              {gShopItems
                .filter((it) => {
                  const q = gShopQuery.trim().toLowerCase();
                  if (!q) return true;
                  return `${it.nameId || ''} ${it.name} ${it.category} ${it.id}`.toLowerCase().includes(q);
                })
                .slice(0, 30)
                .map((it) => (
                <div
                  key={it.id}
                  className="p-2.5 rounded-xl bg-[#141824] border border-[#242e44] flex items-center justify-between gap-2"
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-white truncate">
                      {language === 'id' ? (it.nameId || it.name) : (it.name || it.nameId)}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      {it.category} • {it.priceCoins} {t('Coins', 'Koin')} • Min Lv{it.minLevel}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      data-sfx="none"
                      onClick={async () => {
                        try {
                          const next = !it.enabled;
                          await adminSaveShopItemDefinition({ ...it, enabled: next });
                          if (next) soundManager.playToggleOn();
                          else soundManager.playToggleOff();
                          await refreshAdminData();
                        } catch (err: any) {
                          addToast(err?.message || t('Failed to update item status.', 'Gagal mengubah status item.'), 'error');
                        }
                      }}
                      className="p-1.5 rounded-lg bg-slate-800 text-slate-200 cursor-pointer"
                    >
                      {it.enabled ? <Eye className="w-3.5 h-3.5 text-emerald-400" /> : <EyeOff className="w-3.5 h-3.5 text-slate-500" />}
                    </button>
                    <button
                      type="button"
                      data-sfx="none"
                      onClick={async () => {
                        try {
                          await adminDeleteGamificationItem('shop_items', it.id);
                          soundManager.playCancel();
                          addToast(t('Shop item deleted.', 'Item toko dihapus.'), 'info');
                          await refreshAdminData();
                        } catch (err: any) {
                          addToast(err?.message || t('Failed to delete shop item.', 'Gagal menghapus item toko.'), 'error');
                        }
                      }}
                      className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </form>
        </div>
      )}

      {/* TAB 5: REAL ANALYTICS (EXCLUDING DEMO DATA) */}
      {activeTab === 'analytics' && (
        analytics ? (
        <div className="p-4 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-3 min-w-0">
          <div>
            <h2 className="text-sm font-extrabold text-white">{t('Real Analytics (Non-Demo)', 'Analitik Nyata (Non-Demo)')}</h2>
            <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
              {analytics.demoVideosCount} {t('demo videos', 'video demo')} (<code className="text-amber-300">isDemo</code>) {t('excluded.', 'dikecualikan.')}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3 rounded-xl bg-[#141824] border border-[#242e44]">
              <div className="text-[10px] text-slate-400">{t('Real Videos', 'Video Asli')}</div>
              <div className="text-xl font-black text-white mt-0.5">{analytics.totalVideos}</div>
            </div>
            <div className="p-3 rounded-xl bg-[#141824] border border-[#242e44]">
              <div className="text-[10px] text-slate-400">{t('Real Channels', 'Kanal Asli')}</div>
              <div className="text-xl font-black text-[#38bdf8] mt-0.5">{analytics.totalChannels}</div>
            </div>
            <div className="p-3 rounded-xl bg-[#141824] border border-[#242e44]">
              <div className="text-[10px] text-slate-400">{t('Views', 'Penayangan')}</div>
              <div className="text-xl font-black text-emerald-400 mt-0.5">{analytics.totalViews}</div>
            </div>
            <div className="p-3 rounded-xl bg-[#141824] border border-[#242e44]">
              <div className="text-[10px] text-slate-400">{t('Likes', 'Suka')}</div>
              <div className="text-xl font-black text-pink-400 mt-0.5">{analytics.totalLikes}</div>
            </div>
            <div className="col-span-2 p-3 rounded-xl bg-[#141824] border border-[#242e44]">
              <div className="text-[10px] text-slate-400">{t('Open Reports', 'Laporan Terbuka')}</div>
              <div className="text-xl font-black text-amber-300 mt-0.5">{analytics.openReportsCount}</div>
            </div>
          </div>
        </div>
        ) : (
        <div className="p-6 rounded-2xl bg-[#0c1220] border border-[#242e44] text-center space-y-2">
          <Loader2 className="w-5 h-5 text-[#38bdf8] animate-spin mx-auto" />
          <p className="text-xs text-slate-400">{t('Loading analytics summary...', 'Memuat ringkasan analitik...')}</p>
          <Button variant="secondary" size="sm" sfx="regular" onClick={refreshAdminData}>
            {t('Reload Analytics', 'Muat Ulang Analitik')}
          </Button>
        </div>
        )
      )}

      {/* TAB 6: SECURITY AUDIT LOG VIEWER (STAGE 13 — IMMUTABLE READ-ONLY) */}
      {activeTab === 'security' && (() => {
        const q = secSearch.trim().toLowerCase();
        const filteredLogs = securityLogs.filter((log) => {
          if (secSeverityFilter !== 'all' && log.severity !== secSeverityFilter) return false;
          if (!q) return true;
          return (
            log.action.toLowerCase().includes(q) ||
            log.summary.toLowerCase().includes(q) ||
            (log.actorName || '').toLowerCase().includes(q) ||
            log.uid.toLowerCase().includes(q)
          );
        });

        return (
          <div
            data-testid="admin_security_audit_panel"
            className="p-4 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-3 min-w-0"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-extrabold text-white flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#38bdf8]" />
                  <span>{t('Security Audit Log (Immutable)', 'Log Audit Keamanan (Immutable)')}</span>
                </h2>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {t(
                    'Read-only chronological trail for sign-ins, 2FA, session revocations, and rate limits.',
                    'Jejak kronologis baca-saja untuk login, 2FA, pencabutan sesi, dan batas laju.'
                  )}
                </p>
              </div>
              <Button variant="secondary" size="sm" sfx="regular" onClick={refreshAdminData}>
                {t('Refresh', 'Segarkan')}
              </Button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: t('All', 'Semua') },
                  { id: 'info', label: t('Info', 'Info') },
                  { id: 'warning', label: t('Warning', 'Peringatan') },
                  { id: 'critical', label: t('Critical', 'Kritis') },
                ] as const
              ).map((sev) => (
                <button
                  key={sev.id}
                  type="button"
                  data-sfx="regular"
                  onClick={() => setSecSeverityFilter(sev.id)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border cursor-pointer ${
                    secSeverityFilter === sev.id
                      ? 'bg-[#2596be]/20 border-[#38bdf8] text-[#38bdf8]'
                      : 'bg-[#141824] border-[#242e44] text-slate-400'
                  }`}
                >
                  {sev.label}
                </button>
              ))}
            </div>

            <input
              type="search"
              value={secSearch}
              onChange={(e) => setSecSearch(e.target.value)}
              placeholder={t('Search action, UID, username, or summary...', 'Cari aksi, UID, nama pengguna, atau ringkasan...')}
              className="w-full rounded-xl bg-[#141824] border border-[#242e44] focus:border-[#38bdf8] px-3 py-2 text-xs text-white outline-none"
            />

            {filteredLogs.length === 0 ? (
              <div className="p-6 rounded-xl bg-[#141824] border border-dashed border-[#242e44] text-center text-xs text-slate-400">
                {t('No matching audit log entries yet.', 'Belum ada catatan log audit yang cocok.')}
              </div>
            ) : (
              <div className="space-y-2 max-h-[420px] overflow-y-auto no-scrollbar pr-0.5">
                {filteredLogs.map((log) => (
                  <div
                    key={log.id}
                    className="p-3 rounded-xl bg-[#141824] border border-[#242e44] space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span
                          className={`px-1.5 py-0.5 rounded text-[9px] font-black uppercase ${
                            log.severity === 'critical'
                              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                              : log.severity === 'warning'
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                              : 'bg-sky-500/15 text-sky-300 border border-sky-500/30'
                          }`}
                        >
                          {log.severity}
                        </span>
                        <span className="text-[11px] font-mono font-bold text-white truncate">
                          {log.action}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400 shrink-0">
                        {new Date(log.createdAt).toLocaleString(language === 'id' ? 'id-ID' : 'en-US')}
                      </span>
                    </div>
                    <p className="text-xs text-slate-200 leading-snug">{log.summary}</p>
                    <div className="flex flex-wrap items-center gap-2 text-[10px] text-slate-400">
                      <span>{t('Actor:', 'Aktor:')} {log.actorName || log.uid}</span>
                      {log.deviceName && <span>• {t('Device:', 'Perangkat:')} {log.deviceName}</span>}
                      {log.browser && <span>• {t('Browser:', 'Browser:')} {log.browser}</span>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })()}

      {/* TAB 8: FEEDBACK INBOX */}
      {activeTab === 'feedback' && (() => {
        const filteredFeedback = feedbackList.filter((item) => {
          if (feedbackStatusFilter !== 'all' && item.status !== feedbackStatusFilter) return false;
          if (feedbackCategoryFilter !== 'all' && item.category !== feedbackCategoryFilter) return false;
          return true;
        });

        return (
          <div className="p-4 rounded-2xl bg-[#0c1220] border border-[#242e44] space-y-3" data-testid="admin_feedback_inbox">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-extrabold text-white flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-[#38bdf8]" />
                  <span>{t('Feedback & Bug Reports Inbox', 'Kotak Masuk Masukan & Laporan Bug')}</span>
                </h2>
                <p className="text-[11px] text-slate-400">
                  {t(
                    'Showing user feedback submitted from Settings (S12-04) and Help Center.',
                    'Menampilkan masukan pengguna dari Pengaturan (S12-04) dan Pusat Bantuan.'
                  )}
                </p>
              </div>
              <Button variant="secondary" size="sm" sfx="regular" className="min-h-[44px]" onClick={refreshAdminData}>
                {t('Refresh', 'Segarkan')}
              </Button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(['all', 'open', 'reviewed', 'resolved'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  data-sfx="regular"
                  onClick={() => setFeedbackStatusFilter(st)}
                  className={`min-h-[40px] px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase cursor-pointer ${
                    feedbackStatusFilter === st
                      ? 'bg-[#2596be] text-white'
                      : 'bg-[#141824] text-slate-300 border border-[#242e44]'
                  }`}
                >
                  {st}
                </button>
              ))}
              {(['all', 'bug', 'feature', 'playback', 'accessibility', 'safety', 'other'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  data-sfx="regular"
                  onClick={() => setFeedbackCategoryFilter(cat)}
                  className={`min-h-[40px] px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase cursor-pointer ${
                    feedbackCategoryFilter === cat
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#141824] text-slate-400 border border-[#242e44]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {filteredFeedback.length === 0 ? (
              <div className="p-6 rounded-xl bg-[#141824] border border-dashed border-[#242e44] text-center space-y-2">
                <div className="flex justify-center">
                  <TakoMascot expression="thinking" size={72} interactive />
                </div>
                <p className="text-xs text-slate-400">{t('No user feedback matches the filter.', 'Belum ada masukan pengguna yang cocok dengan filter.')}</p>
              </div>
            ) : (
              <div className="space-y-2.5 max-h-[520px] overflow-y-auto no-scrollbar pr-0.5">
                {filteredFeedback.map((fb) => (
                  <div
                    key={fb.id}
                    className="p-3 rounded-xl bg-[#141824] border border-[#242e44] space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-500/30 text-[10px] font-black uppercase">
                          {fb.category}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                            fb.status === 'resolved'
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                              : fb.status === 'reviewed'
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                              : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                          }`}
                        >
                          {fb.status}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400">
                        {new Date(fb.createdAt).toLocaleString(language === 'id' ? 'id-ID' : 'en-US')}
                      </span>
                    </div>

                    {fb.subject && (
                      <div className="text-xs font-bold text-cyan-200">{fb.subject}</div>
                    )}

                    <p className="text-xs text-white leading-relaxed whitespace-pre-wrap break-words">
                      {fb.message}
                    </p>

                    {fb.screenshotDataUrl && (
                      <img
                        src={fb.screenshotDataUrl}
                        alt={t('Feedback screenshot attachment', 'Lampiran tangkapan layar masukan')}
                        className="max-h-36 rounded-lg border border-[#242e44] object-contain bg-black/40"
                      />
                    )}

                    {fb.diagnosticsSummary && (
                      <pre className="p-2 rounded-lg bg-[#0a0f1c] border border-[#1f2940] text-[10px] text-slate-400 overflow-x-auto whitespace-pre-wrap">
                        {fb.diagnosticsSummary}
                      </pre>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[#1e283e]">
                      <span className="text-[10px] text-slate-400">
                        {t('Sender:', 'Pengirim:')} {fb.authorName || fb.uid || 'guest'} • {t('Route:', 'Rute:')} {fb.routePath || '-'}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        <Button
                          variant="secondary"
                          size="sm"
                          sfx="regular"
                          className="min-h-[40px]"
                          disabled={fb.status === 'reviewed'}
                          onClick={() => handleUpdateFeedbackStatus(fb, 'reviewed')}
                        >
                          {t('Mark Reviewed', 'Tandai Ditinjau')}
                        </Button>
                        <Button
                          variant="primary"
                          size="sm"
                          sfx="confirm"
                          className="min-h-[40px]"
                          disabled={fb.status === 'resolved'}
                          onClick={() => handleUpdateFeedbackStatus(fb, 'resolved')}
                        >
                          {t('Mark Resolved', 'Tandai Selesai')}
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })()}
      </AnimatedTabContent>

      {/* Confirmation Modal for Deleting All Demo Data */}
      <Modal
        isOpen={isConfirmDeleteOpen}
        onClose={() => {
          setIsConfirmDeleteOpen(false);
          setDeleteConfirmPhrase('');
        }}
        size="sm"
        title={
          <div className="flex items-center gap-2 text-rose-400">
            <AlertTriangle className="w-5 h-5" />
            <span>{t('Delete All Demo Data?', 'Hapus Semua Data Demo?')}</span>
          </div>
        }
      >
        <div className="space-y-4 font-['KuroFont']">
          <p className="text-xs text-slate-300 leading-relaxed">
            {t('All demo documents', 'Seluruh dokumen demo')} (<code className="text-amber-300">isDemo</code>) {t('and the', 'dan folder')} <code className="text-amber-300">/demo/</code> {t('folder will be deleted. Your real videos remain safe.', 'akan dihapus. Video asli Anda tetap aman.')}
          </p>
          <div className="space-y-1.5">
            <label htmlFor="delete_demo_confirm_input" className="block text-[11px] font-bold text-slate-200">
              {t('Type', 'Ketik')} <code className="text-amber-300">HAPUS DEMO</code> {t('or', 'atau')} <code className="text-amber-300">DELETE DEMO</code> {t('to continue:', 'untuk melanjutkan:')}
            </label>
            <input
              id="delete_demo_confirm_input"
              data-testid="admin_delete_demo_confirm_input"
              type="text"
              value={deleteConfirmPhrase}
              onChange={(e) => setDeleteConfirmPhrase(e.target.value)}
              placeholder={t('DELETE DEMO', 'HAPUS DEMO')}
              className="w-full min-h-[44px] rounded-xl bg-[#141824] border border-[#242e44] focus:border-rose-400 px-3 py-2 text-xs text-white outline-none"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button
              variant="ghost"
              size="sm"
              sfx="cancel"
              className="min-h-[44px]"
              onClick={() => {
                setIsConfirmDeleteOpen(false);
                setDeleteConfirmPhrase('');
              }}
            >
              {t('Cancel', 'Batal')}
            </Button>
            <Button
              variant="danger"
              size="sm"
              sfx="none"
              className="min-h-[44px]"
              data-testid="admin_confirm_delete_demo_btn"
              disabled={
                deleteConfirmPhrase.trim().toUpperCase() !== 'HAPUS DEMO' &&
                deleteConfirmPhrase.trim().toUpperCase() !== 'DELETE DEMO'
              }
              onClick={handleConfirmDeleteDemo}
            >
              {t('Delete All', 'Hapus Semua')}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
