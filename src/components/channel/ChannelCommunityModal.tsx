import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  Globe,
  Lock,
  MessageSquare,
  PencilLine,
  Pin,
  Search,
  Settings,
  Share2,
  SlidersHorizontal,
  Sparkles,
  ThumbsUp,
  X,
} from 'lucide-react';
import { AuthUser } from '../../services';
import { useAppStore } from '../../store/useAppStore';
import { useToastStore } from '../../store/useToastStore';
import { AudienceAnalyticsCarousel } from '../analytics/AudienceAnalyticsCarousel';
import {
  AnimatedBackdrop,
  AnimatedExpandablePanel,
  AnimatedFade,
  AnimatedModalDialog,
  AnimatedTabContent,
} from '../common/MotionPrimitives';
import { soundManager } from '../../services/soundManager';
import { enSeed, useT, txf } from '../../i18n';

export interface CommunityPostItem {
  id: string;
  author: string;
  avatar: string;
  text: string;
  createdAt: string;
  isCreator: boolean;
  likes: number;
  commentsCount: number;
  imageUrl?: string;
  pinned?: boolean;
  pollOptions?: { id: string; label: string; votes: number }[];
  sampleReplies?: { id: string; author: string; text: string; time: string }[];
}

interface ChannelCommunityModalProps {
  isOpen: boolean;
  onClose: () => void;
  channelTitle: string;
  avatarUrl: string;
  isOwner: boolean;
  currentUser: AuthUser | null;
  allowFanPosts: boolean;
  userPosts: { id: string; author: string; avatar: string; text: string; createdAt: string; isCreator: boolean }[];
  onPublishUserPost: (text: string) => void;
  onRequireAuth: () => void;
}

type CommunityFilterTab = 'teratas' | 'terbaru' | 'postingan_saya' | 'audiens';

const MEDIA_PRESETS_BY_LANG = {
  id: [
    { label: 'Keyframe Studio', url: './thumbnails/demo_vid_01.jpg' },
    { label: 'Neo Skyline', url: './thumbnails/demo_vid_08.jpg' },
    { label: 'Seni Konsep', url: './thumbnails/demo_vid_09.jpg' },
  ],
  en: [
    { label: 'Keyframe Studio', url: './thumbnails/demo_vid_01.jpg' },
    { label: 'Neo Skyline', url: './thumbnails/demo_vid_08.jpg' },
    { label: 'Concept Art', url: './thumbnails/demo_vid_09.jpg' },
  ],
};

export const ChannelCommunityModal: React.FC<ChannelCommunityModalProps> = React.memo(
  ({
    isOpen,
    onClose,
    channelTitle,
    avatarUrl,
    isOwner,
    currentUser,
    allowFanPosts,
    userPosts,
    onPublishUserPost,
    onRequireAuth,
  }) => {
    const addToast = useToastStore((s) => s.addToast);
    const { language, t, tf } = useT();
    const locale = language === 'en' ? 'en-US' : 'id-ID';

    const [filterTab, setFilterTab] = useState<CommunityFilterTab>('teratas');
    const [tabDirection, setTabDirection] = useState<number>(1);
    const [searchOpen, setSearchOpen] = useState(false);

    const handleSelectFilterTab = (nextTab: CommunityFilterTab) => {
      if (nextTab === filterTab) return;
      const order: CommunityFilterTab[] = ['teratas', 'terbaru', 'postingan_saya', 'audiens'];
      setTabDirection(order.indexOf(nextTab) >= order.indexOf(filterTab) ? 1 : -1);
      setFilterTab(nextTab);
    };
    const [searchQuery, setSearchQuery] = useState('');
    const [showSettingsPanel, setShowSettingsPanel] = useState(false);
    const [fanPostsEnabled, setFanPostsEnabled] = useState(allowFanPosts);
    const [dismissedTips, setDismissedTips] = useState<string[]>([]);

    const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
    const [pinnedPostId, setPinnedPostId] = useState<string>('demo_c1');
    const [pollVotes, setPollVotes] = useState<Record<string, string>>({});
    const [openReplyPostId, setOpenReplyPostId] = useState<string | null>(null);
    const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
    const [customReplies, setCustomReplies] = useState<
      Record<string, { id: string; author: string; text: string; time: string }[]>
    >({});

    const [composerOpen, setComposerOpen] = useState(false);
    const [composerText, setComposerText] = useState('');
    const [composerImageUrl, setComposerImageUrl] = useState<string | undefined>(undefined);
    const [localCreatedPosts, setLocalCreatedPosts] = useState<CommunityPostItem[]>([]);

    useEffect(() => {
      setFanPostsEnabled(allowFanPosts);
    }, [allowFanPosts]);

    useEffect(() => {
      if (!isOpen) return;
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          soundManager.playCancel();
          if (composerOpen) setComposerOpen(false);
          else onClose();
        }
      };
      window.addEventListener('keydown', onKeyDown);
      return () => window.removeEventListener('keydown', onKeyDown);
    }, [isOpen, composerOpen, onClose]);

    // 5 Curated Creator Demo Posts
    const demoPosts: CommunityPostItem[] = useMemo(
      () =>
        language === 'en'
          ? enSeed.communityDemoPosts.map((p) => ({
              ...p,
              author: channelTitle,
              avatar: avatarUrl,
              isCreator: true,
              pollOptions:
                'pollOptions' in p
                  ? p.pollOptions?.map((o) => ({ ...o }))
                  : undefined,
              sampleReplies: p.sampleReplies.map((r) => ({ ...r })),
            }))
          : [
              {
                id: 'demo_c1',
                author: channelTitle,
                avatar: avatarUrl,
                text: 'Di balik layar Episode 02 "Starlight Journey": proses pewarnaan langit senja dan tata cahaya efek neon kini memasuki tahap komposit akhir. Terima kasih untuk kesabaran kalian!',
                createdAt: '2 jam lalu',
                isCreator: true,
                likes: 428,
                commentsCount: 36,
                imageUrl: './thumbnails/demo_vid_01.jpg',
                sampleReplies: [
                  {
                    id: 'r1',
                    author: 'Renji Animation',
                    text: 'Detail gradasi cahayaynya terasa hidup sekali! Tidak sabar menunggu rilisnya.',
                    time: '1 jam lalu',
                  },
                  {
                    id: 'r2',
                    author: 'Mika_Ch',
                    text: 'Apakah nanti ada versi behind the scenes tim kompositing juga?',
                    time: '42 menit lalu',
                  },
                ],
              },
              {
                id: 'demo_c2',
                author: channelTitle,
                avatar: avatarUrl,
                text: 'Bantu kami menentukan konten spesial akhir bulan di KuroTube! Pilihan dengan suara terbanyak akan langsung diproduksi tim studio minggu depan.',
                createdAt: '1 hari lalu',
                isCreator: true,
                likes: 612,
                commentsCount: 84,
                pollOptions: [
                  { id: 'opt1', label: 'Cyber Sakura — Acoustic Remix MV', votes: 540 },
                  { id: 'opt2', label: 'Live Q&A Bersama Tim Animator', votes: 315 },
                  { id: 'opt3', label: 'Breakdown Rigging Karakter 3D', votes: 185 },
                ],
                sampleReplies: [
                  {
                    id: 'r3',
                    author: 'KaitoBeats',
                    text: 'Vote Acoustic Remix MV! Versi originalnya sudah diputar berulang kali.',
                    time: '18 jam lalu',
                  },
                ],
              },
              {
                id: 'demo_c3',
                author: channelTitle,
                avatar: avatarUrl,
                text: 'Arsip musik latar dan tema pembuka "Neo Tokyo Dream" dalam kualitas master audio sekarang dapat dinikmati langsung melalui daftar putar kanal.',
                createdAt: '4 hari lalu',
                isCreator: true,
                likes: 319,
                commentsCount: 27,
                imageUrl: './thumbnails/demo_vid_08.jpg',
                sampleReplies: [
                  {
                    id: 'r4',
                    author: 'SoraSynth',
                    text: 'Mastering bass dan pad ambient-nya bersih banget di headphone.',
                    time: '3 hari lalu',
                  },
                ],
              },
              {
                id: 'demo_c4',
                author: channelTitle,
                avatar: avatarUrl,
                text: 'Melampaui 1.000 pengikut bersama komunitas! Setiap masukan, komentar, dan dukungan kalian menjadi energi terbesar kami untuk terus menjaga kualitas produksi independen.',
                createdAt: '1 minggu lalu',
                isCreator: true,
                likes: 894,
                commentsCount: 112,
                sampleReplies: [
                  {
                    id: 'r5',
                    author: 'Hana_Art',
                    text: 'Selamat atas pencapaiannya! Terus berkarya untuk komunitas animasi.',
                    time: '5 hari lalu',
                  },
                ],
              },
              {
                id: 'demo_c5',
                author: channelTitle,
                avatar: avatarUrl,
                text: 'Kami sedang menyiapkan dukungan subtitel multi-bahasa terbaru untuk arsip episode klasik. Tulis bahasa atau perbaikan istilah terjemahan yang ingin kalian tambahkan di bawah.',
                createdAt: '2 minggu lalu',
                isCreator: true,
                likes: 245,
                commentsCount: 63,
                imageUrl: './thumbnails/demo_vid_09.jpg',
                sampleReplies: [
                  {
                    id: 'r6',
                    author: 'Natsume_Sub',
                    text: 'Subtitel Indonesia dan Jepang dual-line bakal membantu banget buat belajar!',
                    time: '1 minggu lalu',
                  },
                ],
              },
            ],
      [channelTitle, avatarUrl, language]
    );

    const mergedPosts: CommunityPostItem[] = useMemo(() => {
      const convertedExternal: CommunityPostItem[] = userPosts
        .filter((up) => up.id !== 'cp1')
        .map((up) => ({
          id: up.id,
          author: up.author,
          avatar: up.avatar || avatarUrl,
          text: up.text,
          createdAt: up.createdAt,
          isCreator: up.isCreator,
          likes: 1,
          commentsCount: 0,
        }));

      const all = [...localCreatedPosts, ...convertedExternal, ...demoPosts];
      const q = searchQuery.trim().toLowerCase();

      let filtered = q
        ? all.filter(
            (p) =>
              p.text.toLowerCase().includes(q) || p.author.toLowerCase().includes(q)
          )
        : all;

      if (filterTab === 'postingan_saya') {
        filtered = filtered.filter((p) => p.isCreator);
      } else if (filterTab === 'teratas') {
        filtered = [...filtered].sort((a, b) => {
          if (a.id === pinnedPostId) return -1;
          if (b.id === pinnedPostId) return 1;
          return b.likes - a.likes;
        });
      } else {
        filtered = [...filtered].sort((a, b) => {
          if (a.id === pinnedPostId) return -1;
          if (b.id === pinnedPostId) return 1;
          return 0;
        });
      }

      return filtered;
    }, [localCreatedPosts, userPosts, demoPosts, searchQuery, filterTab, pinnedPostId, avatarUrl]);

    const onboardingCards = useMemo(
      () => [
        {
          id: 'tip_welcome',
          icon: <Sparkles className="w-4 h-4 text-amber-300" strokeWidth={2.2} />,
          accent: 'from-[#1a150e] via-[#14110b] to-[#0d0b08] border-amber-500/25',
          title: t('Welcome Your Community', 'Sambut Komunitas Anda'),
          desc: t(
            'Invite followers to start a discussion by posting a ready-to-use studio welcome message.',
            'Ajak pengikut memulai diskusi dengan memposting pesan sambutan studio yang siap digunakan.'
          ),
          actionLabel: t('Use Template', 'Gunakan Template'),
          onAction: () => {
            setComposerText(
              txf(language, "helloEveryoneWelcomeToTheOfficial", "Halo semuanya! Selamat datang di ruang komunitas resmi {channelTitle}. Bagikan ide episode atau topik favorit kalian di sini!", { channelTitle })
            );
            setComposerOpen(true);
          },
        },
        {
          id: 'tip_pin',
          icon: <Pin className="w-4 h-4 text-cyan-300" strokeWidth={2.2} />,
          accent: 'from-[#0d1926] via-[#0a131f] to-[#080d16] border-cyan-500/25',
          title: t('Pin Featured Post', 'Sematkan Postingan Utama'),
          desc: t(
            'Highlight release schedules or your latest poll at the very top of the community feed.',
            'Sorot pengumuman jadwal rilis atau jajak pendapat terbaru di posisi paling atas umpan komunitas.'
          ),
          actionLabel: t('Manage Pin', 'Kelola Sematan'),
          onAction: () => {
            setPinnedPostId('demo_c1');
            addToast(
              t('Featured post pinned to top', 'Postingan utama disematkan di posisi teratas'),
              'info'
            );
          },
        },
        {
          id: 'tip_grow',
          icon: <Share2 className="w-4 h-4 text-pink-300" strokeWidth={2.2} />,
          accent: 'from-[#1c1021] via-[#140c18] to-[#0d0811] border-pink-500/25',
          title: t('Grow Your Community', 'Kembangkan Komunitas Anda'),
          desc: t(
            'Invite more fans to join by sharing your channel community hub link.',
            'Undang lebih banyak penggemar bergabung dengan membagikan tautan hub komunitas kanal.'
          ),
          actionLabel: t('Share Link', 'Bagikan Link'),
          onAction: async () => {
            try {
              if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(`${window.location.origin}/#/channel?tab=postingan`);
              }
            } catch {
              // ignore clipboard errors
            }
            addToast(
              t('Channel community link copied to clipboard!', 'Tautan komunitas kanal disalin ke clipboard!'),
              'success'
            );
          },
        },
      ],
      [channelTitle, addToast, language]
    );

    const visibleTips = onboardingCards.filter((c) => !dismissedTips.includes(c.id));

    const handleToggleLike = (postId: string) => {
      setLikedIds((prev) => ({ ...prev, [postId]: !prev[postId] }));
    };

    const handleSendReply = (postId: string) => {
      const draft = (replyDrafts[postId] ?? '').trim();
      if (!draft) return;
      if (!currentUser) {
        onRequireAuth();
        return;
      }
      setCustomReplies((prev) => ({
        ...prev,
        [postId]: [
          ...(prev[postId] ?? []),
          {
            id: `rep_${Date.now()}`,
            author: currentUser.displayName ?? t('User', 'Pengguna'),
            text: draft,
            time: t('Just now', 'Baru saja'),
          },
        ],
      }));
      setReplyDrafts((prev) => ({ ...prev, [postId]: '' }));
      soundManager.playSend();
      addToast(t('Reply added', 'Balasan komentar ditambahkan'), 'success');
    };

    const handleCreatePost = () => {
      const clean = composerText.trim();
      if (!clean) {
        addToast(t('Write your post content first', 'Tulis isi postingan terlebih dahulu'), 'error');
        return;
      }
      if (!currentUser && !isOwner) {
        onRequireAuth();
        return;
      }
      const newPost: CommunityPostItem = {
        id: `local_${Date.now()}`,
        author: currentUser?.displayName || channelTitle,
        avatar: currentUser?.avatarUrl || avatarUrl,
        text: clean,
        createdAt: t('Just now', 'Baru saja'),
        isCreator: Boolean(isOwner || !currentUser),
        likes: 1,
        commentsCount: 0,
        imageUrl: composerImageUrl,
      };
      setLocalCreatedPosts((prev) => [newPost, ...prev]);
      onPublishUserPost(clean);
      soundManager.playConfirm();
      setComposerText('');
      setComposerImageUrl(undefined);
      setComposerOpen(false);
      addToast(t('Community post published!', 'Postingan komunitas berhasil diterbitkan!'), 'success');
    };

    const modalContent = (
      <AnimatePresence>
        {isOpen && (
          <AnimatedBackdrop
            key="channel-community-overlay"
            data-sfx="cancel"
            className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-4 bg-black/84 font-['KuroFont'] select-none"
            onClick={onClose}
          >
            <AnimatedModalDialog
              key="channel-community-sheet"
              ariaLabel={tf("posts", "Postingan {channelTitle}", { channelTitle })}
              onClick={(e) => e.stopPropagation()}
              className="w-full h-full max-w-lg bg-[#050914] rounded-none sm:rounded-3xl shadow-[0_24px_60px_rgba(0,0,0,0.85)] relative flex flex-col overflow-hidden"
            >
              {/* Top App Bar */}
              <div className="px-4 py-3 border-b border-[#162038] bg-[#070d1c] flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <button
                    type="button"
                    data-sfx="cancel"
                    onClick={onClose}
                    aria-label={t('Back', 'Kembali')}
                    className="kuro-press w-9 h-9 rounded-full bg-[#10182b] hover:bg-[#192542] border border-[#22304f] flex items-center justify-center text-slate-200 hover:text-white transition-colors cursor-pointer shrink-0"
                  >
                    <ArrowLeft className="w-4 h-4" strokeWidth={2.3} />
                  </button>
                  <img
                    src={avatarUrl}
                    alt={channelTitle}
                    className="w-9 h-9 rounded-full object-cover border border-[#38bdf8]/40 shrink-0"
                  />
                  <div className="min-w-0">
                    <h2 className="text-sm font-black text-white leading-tight truncate">
                      {tf("postsBy", "Postingan {channelTitle}", { channelTitle })}
                    </h2>
                    <div className="flex items-center gap-1 text-[10px] text-slate-400 mt-0.5">
                      {fanPostsEnabled ? (
                        <Globe className="w-3 h-3 text-[#38bdf8]" strokeWidth={2.2} />
                      ) : (
                        <Lock className="w-3 h-3 text-amber-400" strokeWidth={2.2} />
                      )}
                      <span>
                        {fanPostsEnabled
                          ? t('Public • Open Forum', 'Publik • Forum Terbuka')
                          : t('Public • Creator Only', 'Publik • Khusus Kreator')}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    data-sfx={searchOpen ? 'cancel' : 'regular'}
                    onClick={() => setSearchOpen((prev) => !prev)}
                    aria-label={t('Search posts', 'Cari postingan')}
                    className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                      searchOpen
                        ? 'bg-[#2596be]/25 border-[#38bdf8]/60 text-[#38bdf8]'
                        : 'bg-[#10182b] border-[#22304f] text-slate-300 hover:text-white'
                    }`}
                  >
                    <Search className="w-4 h-4" strokeWidth={2.2} />
                  </button>
                  <button
                    type="button"
                    data-sfx={showSettingsPanel ? 'cancel' : 'regular'}
                    onClick={() => setShowSettingsPanel((prev) => !prev)}
                    aria-label={t('Community settings', 'Pengaturan komunitas')}
                    className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                      showSettingsPanel
                        ? 'bg-[#2596be]/25 border-[#38bdf8]/60 text-[#38bdf8]'
                        : 'bg-[#10182b] border-[#22304f] text-slate-300 hover:text-white'
                    }`}
                  >
                    <SlidersHorizontal className="w-4 h-4" strokeWidth={2.2} />
                  </button>
                </div>
              </div>

              {/* Scrollable Feed Body */}
              <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-3.5 space-y-3.5">
                {/* Inline Search Bar */}
                <AnimatedExpandablePanel isOpen={searchOpen}>
                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#0b1120] border border-[#243456]">
                    <Search className="w-3.5 h-3.5 text-[#38bdf8] shrink-0" strokeWidth={2.2} />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t('Search posts or topics...', 'Cari postingan atau topik...')}
                      className="flex-1 bg-transparent text-xs text-white placeholder-slate-500 outline-none"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        data-sfx="cancel"
                        onClick={() => setSearchQuery('')}
                        className="text-slate-400 hover:text-white cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </AnimatedExpandablePanel>

                {/* Community Settings Button (matching reference structure) */}
                <button
                  type="button"
                  data-sfx={showSettingsPanel ? 'cancel' : 'regular'}
                  onClick={() => setShowSettingsPanel((prev) => !prev)}
                  className="kuro-press w-full py-2.5 px-4 rounded-full bg-[#0d1527] hover:bg-[#131f38] border border-[#1f2e4d] text-xs font-bold text-slate-100 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Settings className="w-3.5 h-3.5 text-[#38bdf8]" strokeWidth={2.2} />
                  <span>{t('Community settings', 'Setelan komunitas')}</span>
                </button>

                {/* Collapsible Community Settings Card */}
                <AnimatedExpandablePanel isOpen={showSettingsPanel}>
                  <div className="p-3.5 rounded-2xl bg-[#0b1120] border border-[#223254] flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-white">
                        {t('Follower Discussion Forum', 'Forum Diskusi Pengikut')}
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        {t(
                          'Allow followers to participate by sending posts and replies',
                          'Izinkan pengikut berpartisipasi mengirim kiriman dan balasan'
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      data-sfx={fanPostsEnabled ? 'toggleOff' : 'toggleOn'}
                      onClick={() => {
                        setFanPostsEnabled((prev) => !prev);
                        addToast(
                          !fanPostsEnabled
                            ? t('Follower posts enabled', 'Kiriman pengikut diaktifkan')
                            : t('Creator-only posts mode active', 'Mode postingan khusus kreator aktif'),
                          'info'
                        );
                      }}
                      className={`kuro-press px-3 py-1.5 rounded-full text-[10px] font-bold border transition-colors cursor-pointer shrink-0 ${
                        fanPostsEnabled
                          ? 'bg-[#2596be]/20 border-[#38bdf8] text-[#38bdf8]'
                          : 'bg-[#121a2d] border-[#293757] text-slate-300'
                      }`}
                    >
                      {fanPostsEnabled ? t('Active', 'Aktif') : t('Creator Only', 'Kreator Saja')}
                    </button>
                  </div>
                </AnimatedExpandablePanel>

                {/* Filter Pill Tabs */}
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
                  {(
                    [
                      { id: 'teratas', label: t('Top', 'Teratas') },
                      { id: 'terbaru', label: t('Latest', 'Terbaru') },
                      { id: 'postingan_saya', label: t('My posts', 'Postingan saya') },
                      {
                        id: 'audiens',
                        label: t('Your Audience', 'Audiens Anda'),
                      },
                    ] as { id: CommunityFilterTab; label: string }[]
                  ).map((tab) => {
                    const active = filterTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        data-sfx="regular"
                        onClick={() => handleSelectFilterTab(tab.id)}
                        className={`kuro-press px-3.5 py-1.5 rounded-xl text-xs font-bold border whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                          active
                            ? 'bg-white text-[#050914] border-white shadow-sm'
                            : 'bg-[#0d1424] text-slate-300 border-[#1c2842] hover:border-[#38bdf8]/40'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <AnimatedTabContent tabKey={filterTab} direction={tabDirection} className="space-y-4">
                {/* Horizontal Onboarding / Action Cards Carousel (Zero Emojis) */}
                {filterTab !== 'audiens' && visibleTips.length > 0 && (
                  <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
                    {visibleTips.map((card) => (
                      <div
                        key={card.id}
                        className={`w-64 shrink-0 rounded-2xl bg-gradient-to-br ${card.accent} border p-3.5 flex flex-col justify-between gap-3 relative`}
                      >
                        <button
                          type="button"
                          data-sfx="cancel"
                          onClick={() => setDismissedTips((prev) => [...prev, card.id])}
                          aria-label={t('Dismiss card', 'Tutup kartu')}
                          className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-black/30 hover:bg-black/50 flex items-center justify-center text-slate-300 hover:text-white cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>

                        <div className="space-y-2 pr-5">
                          <div className="w-8 h-8 rounded-xl bg-black/35 border border-white/10 flex items-center justify-center">
                            {card.icon}
                          </div>
                          <h4 className="text-xs font-black text-white leading-snug">
                            {card.title}
                          </h4>
                          <p className="text-[11px] text-slate-300 leading-relaxed">
                            {card.desc}
                          </p>
                        </div>

                        <button
                          type="button"
                          data-sfx="confirm"
                          onClick={card.onAction}
                          className="w-full py-2 rounded-xl bg-white/12 hover:bg-white/20 border border-white/15 text-[11px] font-bold text-white transition-colors cursor-pointer"
                        >
                          {card.actionLabel}
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Your Audience: Advanced Audience Analytics Carousel */}
                {(filterTab === 'teratas' || filterTab === 'audiens') && (
                  <AudienceAnalyticsCarousel className="pt-0.5" />
                )}

                {/* 5 Creator Demo Posts + Live Created Feed */}
                {filterTab !== 'audiens' && (
                <div className="space-y-3">
                  {mergedPosts.map((post) => {
                    const isLiked = Boolean(likedIds[post.id]);
                    const totalLikes = post.likes + (isLiked ? 1 : 0);
                    const replies = [
                      ...(post.sampleReplies ?? []),
                      ...(customReplies[post.id] ?? []),
                    ];
                    const totalComments =
                      post.commentsCount + (customReplies[post.id]?.length ?? 0);
                    const selectedPollOption = pollVotes[post.id];
                    const totalPollVotes = (post.pollOptions ?? []).reduce(
                      (acc, opt) => acc + opt.votes + (selectedPollOption === opt.id ? 1 : 0),
                      0
                    );

                    return (
                      <article
                        key={post.id}
                        className="rounded-2xl bg-[#0b1120] border border-[#19243b] p-3.5 space-y-3"
                      >
                        {/* Post Header */}
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <img
                              src={post.avatar}
                              alt={post.author}
                              className="w-9 h-9 rounded-full object-cover border border-[#28385a] shrink-0"
                            />
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="px-2 py-0.5 rounded-full bg-white text-[#050914] text-[11px] font-black truncate max-w-[170px]">
                                  {post.author}
                                </span>
                                {post.id === pinnedPostId && (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#2596be]/20 border border-[#38bdf8]/40 text-[9px] font-bold text-[#38bdf8]">
                                    <Pin className="w-2.5 h-2.5" strokeWidth={2.4} />
                                    <span>{t('Pinned', 'Disematkan')}</span>
                                  </span>
                                )}
                              </div>
                              <span className="text-[10px] text-slate-400 block mt-0.5">
                                {post.createdAt}
                              </span>
                            </div>
                          </div>

                          <button
                            type="button"
                            data-sfx="confirm"
                            onClick={() => {
                              setPinnedPostId(post.id);
                              addToast(
                                t('Post pinned to top of feed', 'Postingan disematkan ke atas umpan'),
                                'info'
                              );
                            }}
                            aria-label={t('Pin post', 'Sematkan postingan')}
                            className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                              post.id === pinnedPostId
                                ? 'text-[#38bdf8] bg-[#2596be]/15'
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            <Pin className="w-3.5 h-3.5" strokeWidth={2.2} />
                          </button>
                        </div>

                        {/* Post Body Copy */}
                        <p className="text-xs text-slate-100 leading-relaxed whitespace-pre-line break-words">
                          {post.text}
                        </p>

                        {/* Optional Artwork / Attachment */}
                        {post.imageUrl && (
                          <div className="rounded-xl overflow-hidden bg-slate-900 border border-[#1d2b47]">
                            <img
                              src={post.imageUrl}
                              alt={post.author}
                              loading="lazy"
                              decoding="async"
                              className="w-full aspect-video object-cover"
                            />
                          </div>
                        )}

                        {/* Optional Interactive Creator Poll */}
                        {post.pollOptions && (
                          <div className="space-y-2 pt-0.5">
                            {post.pollOptions.map((opt) => {
                              const votes =
                                opt.votes + (selectedPollOption === opt.id ? 1 : 0);
                              const pct =
                                totalPollVotes > 0
                                  ? Math.round((votes / totalPollVotes) * 100)
                                  : 0;
                              const isChosen = selectedPollOption === opt.id;
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  data-sfx="confirm"
                                    onClick={() => {
                                      setPollVotes((prev) => ({
                                        ...prev,
                                        [post.id]: opt.id,
                                      }));
                                      addToast(tf("voted", "Memilih: {label}", { label: opt.label }), 'success');
                                    }}
                                    className={`relative w-full text-left px-3 py-2.5 rounded-xl border overflow-hidden transition-colors cursor-pointer ${
                                      isChosen
                                        ? 'border-[#38bdf8] bg-[#0e2038]'
                                        : 'border-[#202d4a] bg-[#070c18] hover:border-[#38bdf8]/45'
                                    }`}
                                  >
                                    {selectedPollOption && (
                                      <div
                                        className={`w-full origin-left absolute inset-y-0 left-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                          isChosen ? 'bg-[#2596be]/30' : 'bg-[#1a2744]/55'
                                        }`}
                                        style={{ transform: `scaleX(${pct / 100})` }}
                                      />
                                    )}
                                    <div className="relative z-10 flex items-center justify-between gap-2 text-xs">
                                      <span className="font-bold text-white flex items-center gap-1.5">
                                        {isChosen && (
                                          <Check className="w-3.5 h-3.5 text-[#38bdf8]" strokeWidth={2.5} />
                                        )}
                                        <span>{opt.label}</span>
                                      </span>
                                      {selectedPollOption && (
                                        <span className="font-black text-[#38bdf8] tabular-nums">
                                          {pct}%
                                        </span>
                                      )}
                                    </div>
                                  </button>
                                );
                              })}
                              <div className="text-[10px] text-slate-400">
                                {totalPollVotes.toLocaleString(locale)} {t('votes', 'suara')}
                              </div>
                            </div>
                          )}

                        {/* Actions Bar */}
                        <div className="flex items-center justify-between pt-2 border-t border-[#162038]">
                          <div className="flex items-center gap-4">
                            <button
                              type="button"
                              data-sfx={isLiked ? 'toggleOff' : 'toggleOn'}
                              onClick={() => handleToggleLike(post.id)}
                              className={`flex items-center gap-1.5 text-xs font-bold transition-colors cursor-pointer ${
                                isLiked
                                  ? 'text-[#38bdf8]'
                                  : 'text-slate-400 hover:text-white'
                              }`}
                            >
                              <ThumbsUp className="w-3.5 h-3.5" strokeWidth={2.2} />
                              <span className="tabular-nums">{totalLikes}</span>
                            </button>

                            <button
                              type="button"
                              data-sfx={openReplyPostId === post.id ? 'cancel' : 'regular'}
                              onClick={() =>
                                setOpenReplyPostId((prev) =>
                                  prev === post.id ? null : post.id
                                )
                              }
                              className={`flex items-center gap-1.5 text-xs font-bold transition-colors cursor-pointer ${
                                openReplyPostId === post.id
                                  ? 'text-[#38bdf8]'
                                  : 'text-slate-400 hover:text-white'
                              }`}
                            >
                              <MessageSquare className="w-3.5 h-3.5" strokeWidth={2.2} />
                              <span className="tabular-nums">{totalComments}</span>
                            </button>
                          </div>

                          <button
                            type="button"
                            data-sfx="confirm"
                            onClick={() =>
                              addToast(
                                t('Post link copied to clipboard', 'Tautan postingan disalin ke clipboard'),
                                'success'
                              )
                            }
                            className="flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-white cursor-pointer"
                          >
                            <Share2 className="w-3.5 h-3.5" strokeWidth={2.1} />
                            <span>{t('Share', 'Bagikan')}</span>
                          </button>
                        </div>

                        {/* Expandable Replies Thread */}
                        <AnimatedExpandablePanel isOpen={openReplyPostId === post.id}>
                          <div className="pt-2 border-t border-[#162038] space-y-2.5">
                            {replies.map((rep) => (
                              <div
                                key={rep.id}
                                className="px-3 py-2 rounded-xl bg-[#070c18] border border-[#151e34] text-[11px]"
                              >
                                <div className="flex items-center justify-between">
                                  <span className="font-bold text-[#38bdf8]">{rep.author}</span>
                                  <span className="text-[10px] text-slate-500">{rep.time}</span>
                                </div>
                                <p className="text-slate-200 mt-1 leading-relaxed">{rep.text}</p>
                              </div>
                            ))}

                            <div className="flex items-center gap-2">
                              <input
                                type="text"
                                value={replyDrafts[post.id] ?? ''}
                                onChange={(e) =>
                                  setReplyDrafts((prev) => ({
                                    ...prev,
                                    [post.id]: e.target.value,
                                  }))
                                }
                                placeholder={t('Write a reply...', 'Tulis balasan komentar...')}
                                className="flex-1 bg-[#070c18] border border-[#1d2b47] focus:border-[#38bdf8] rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 outline-none"
                              />
                              <button
                                type="button"
                                data-sfx="none"
                                onClick={() => handleSendReply(post.id)}
                                className="kuro-press px-3 py-2 rounded-xl bg-[#2596be] hover:bg-[#38bdf8] text-[#04111d] font-bold text-xs cursor-pointer transition-colors"
                              >
                                {t('Send', 'Kirim')}
                              </button>
                            </div>
                          </div>
                        </AnimatedExpandablePanel>
                      </article>
                    );
                  })}
                </div>
                )}
                </AnimatedTabContent>
              </div>

              {/* Composer Drawer (Inline over feed) */}
              <AnimatedExpandablePanel isOpen={composerOpen} className="shrink-0">
                <div className="px-4 py-3.5 border-t border-[#223456] bg-[#09101f] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-white">{t('New Post', 'Postingan Baru')}</span>
                    <button
                      type="button"
                      data-sfx="cancel"
                      onClick={() => setComposerOpen(false)}
                      className="text-slate-400 hover:text-white cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <textarea
                    rows={3}
                    value={composerText}
                    onChange={(e) => setComposerText(e.target.value)}
                    placeholder={t(
                      'Share announcements, production clips, or questions...',
                      'Bagikan pengumuman, cuplikan produksi, atau pertanyaan...'
                    )}
                    className="w-full bg-[#050914] border border-[#1f2e4d] focus:border-[#38bdf8] rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 outline-none resize-none"
                  />

                  <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                    <span className="text-[10px] font-bold text-slate-400 shrink-0">
                      {t('Visual:', 'Visual:')}
                    </span>
                    {MEDIA_PRESETS_BY_LANG[language === 'id' ? 'id' : 'en'].map((preset) => {
                      const chosen = composerImageUrl === preset.url;
                      return (
                        <button
                          key={preset.label}
                          type="button"
                          data-sfx={chosen ? 'toggleOff' : 'toggleOn'}
                          onClick={() =>
                            setComposerImageUrl(chosen ? undefined : preset.url)
                          }
                          className={`kuro-press px-2.5 py-1 rounded-lg text-[10px] font-bold border whitespace-nowrap transition-colors cursor-pointer ${
                            chosen
                              ? 'bg-[#2596be]/25 border-[#38bdf8] text-[#38bdf8]'
                              : 'bg-[#0e1629] border-[#223152] text-slate-300'
                          }`}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      data-sfx="cancel"
                      onClick={() => setComposerOpen(false)}
                      className="kuro-press px-4 py-2 rounded-xl bg-[#121a2e] text-slate-300 text-xs font-bold cursor-pointer"
                    >
                      {t('Cancel', 'Batal')}
                    </button>
                    <button
                      type="button"
                      data-sfx="none"
                      onClick={handleCreatePost}
                      className="kuro-press px-5 py-2 rounded-xl bg-gradient-to-r from-[#2596be] to-[#38bdf8] text-[#04121f] text-xs font-black cursor-pointer"
                    >
                      {t('Publish', 'Terbitkan')}
                    </button>
                  </div>
                </div>
              </AnimatedExpandablePanel>

              {/* Bottom Sticky "Buat postingan" CTA Bar */}
              <AnimatePresence initial={false}>
                {!composerOpen && (
                  <AnimatedFade className="px-4 py-3 border-t border-[#162038] bg-[#070d1c] shrink-0">
                    <button
                      type="button"
                      data-sfx="regular"
                      onClick={() => setComposerOpen(true)}
                      className="kuro-press w-full py-3 rounded-full bg-white hover:bg-slate-100 text-[#050914] font-black text-xs shadow-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <PencilLine className="w-4 h-4" strokeWidth={2.3} />
                      <span>{t('Create post', 'Buat postingan')}</span>
                    </button>
                  </AnimatedFade>
                )}
              </AnimatePresence>
            </AnimatedModalDialog>
          </AnimatedBackdrop>
        )}
      </AnimatePresence>
    );

    return typeof document !== 'undefined' ? createPortal(modalContent, document.body) : null;
  }
);
