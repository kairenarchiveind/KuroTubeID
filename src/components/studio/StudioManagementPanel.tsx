import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CommentDoc,
  CommunityPostDoc,
  DanmakuDoc,
  PlaylistDoc,
  VideoDoc,
} from '../../types';
import { ZONES, getLocalizedZoneList } from '../../data/zones';
import {
  bulkUpdateStudioVideos,
  deleteCommunityPost,
  deleteCreatorPlaylist,
  deleteStudioVideo,
  getChannelCommunityPosts,
  getCreatorCommentsAndDanmaku,
  getCreatorPlaylists,
  moderateCreatorComment,
  moderateCreatorDanmaku,
  saveCommunityPost,
  saveCreatorPlaylist,
} from '../../services/studioService';
import { useToastStore } from '../../store/useToastStore';
import {
  SearchIcon,
  EditIcon,
  TrashIcon,
  PinIcon,
  HeartIcon,
  EyeIcon,
  EyeOffIcon,
  BanIcon,
  PlaylistIcon,
  CommunityIcon,
  PlusIcon,
  CheckIcon,
} from '../icons/KuroIcons';
import { formatDurationSec } from '../../utils/mediaProcessor';
import { AnimatedTabContent } from '../common/MotionPrimitives';
import { StudioSeriesManager } from './StudioSeriesManager';
import { StudioContributionsReview } from './StudioContributionsReview';
import { soundManager } from '../../services/soundManager';
import { getIntlLocale, useT } from '../../i18n';

const STUDIO_MGMT_TABS = ['videos', 'series', 'contributions', 'moderation', 'playlists', 'community'] as const;

interface StudioManagementPanelProps {
  ownerUid: string;
  videos: VideoDoc[];
  onVideosUpdated: () => void;
  onEditVideo: (video: VideoDoc) => void;
}

export const StudioManagementPanel: React.FC<StudioManagementPanelProps> = ({
  ownerUid,
  videos,
  onVideosUpdated,
  onEditVideo,
}) => {
  const addToast = useToastStore((s) => s.addToast);
  const { language, t, tf } = useT();
  const locale = getIntlLocale(language);
  const [subTab, setSubTab] = useState<'videos' | 'series' | 'contributions' | 'moderation' | 'playlists' | 'community'>('videos');
  const [subTabDir, setSubTabDir] = useState<number>(1);

  // Video Filters & Bulk Selection
  const [search, setSearch] = useState('');
  const [visFilter, setVisFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [bulkVis, setBulkVis] = useState<VideoDoc['visibility']>('public');
  const [bulkZone, setBulkZone] = useState<string>(ZONES[0]?.id || 'anime');
  const [isBulkBusy, setIsBulkBusy] = useState(false);

  // Comments & Danmaku Moderation
  const [comments, setComments] = useState<(CommentDoc & { videoTitle?: string })[]>([]);
  const [danmakuList, setDanmakuList] = useState<(DanmakuDoc & { videoTitle?: string })[]>([]);
  const [modLoading, setModLoading] = useState(false);

  // Playlists
  const [playlists, setPlaylists] = useState<PlaylistDoc[]>([]);
  const [newPlTitle, setNewPlTitle] = useState('');
  const [newPlVis, setNewPlVis] = useState<PlaylistDoc['visibility']>('public');
  const [newPlVideoIds, setNewPlVideoIds] = useState<string[]>([]);

  // Community Posts
  const [posts, setPosts] = useState<CommunityPostDoc[]>([]);
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostImage, setNewPostImage] = useState<File | null>(null);

  const loadSecondaryData = useCallback(async () => {
    setModLoading(true);
    try {
      const [modRes, pls, commPosts] = await Promise.all([
        getCreatorCommentsAndDanmaku(ownerUid),
        getCreatorPlaylists(ownerUid),
        getChannelCommunityPosts(ownerUid),
      ]);
      setComments(modRes.comments);
      setDanmakuList(modRes.danmaku);
      setPlaylists(pls);
      setPosts(commPosts);
    } catch (err: any) {
      addToast(err?.message || t('Failed to load studio management data.', 'Gagal memuat data manajemen studio.'), 'error');
    } finally {
      setModLoading(false);
    }
  }, [ownerUid, addToast, t]);

  useEffect(() => {
    if (subTab === 'moderation' || subTab === 'playlists' || subTab === 'community') {
      loadSecondaryData();
    }
  }, [subTab, loadSecondaryData]);

  const filteredVideos = useMemo(() => {
    const q = search.trim().toLowerCase();
    return videos.filter((v) => {
      if (visFilter !== 'all' && v.visibility !== visFilter) return false;
      if (typeFilter !== 'all' && v.type !== typeFilter) return false;
      if (q && !v.title.toLowerCase().includes(q) && !(v.zone || '').toLowerCase().includes(q)) return false;
      return true;
    });
  }, [videos, search, visFilter, typeFilter]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleBulkApply = async (mode: 'visibility' | 'zone' | 'delete') => {
    if (selectedIds.length === 0 || isBulkBusy) return;
    setIsBulkBusy(true);
    try {
      if (mode === 'visibility') {
        await bulkUpdateStudioVideos(selectedIds, { visibility: bulkVis });
        soundManager.playConfirm();
        addToast(tf("visibilityUpdatedForVideos", "Visibilitas {selectedIdsCount} video diperbarui", { selectedIdsCount: selectedIds.length }), 'success');
      } else if (mode === 'zone') {
        await bulkUpdateStudioVideos(selectedIds, { zone: bulkZone });
        soundManager.playConfirm();
        addToast(tf("zoneUpdatedForVideos", "Zona {selectedIdsCount} video diperbarui", { selectedIdsCount: selectedIds.length }), 'success');
      } else {
        await bulkUpdateStudioVideos(selectedIds, { deleteAll: true });
        soundManager.playCancel();
        addToast(tf("videosDeleted", "{selectedIdsCount} video dihapus", { selectedIdsCount: selectedIds.length }), 'info');
      }
      setSelectedIds([]);
      onVideosUpdated();
    } catch (err: any) {
      addToast(err?.message || t('Failed to apply bulk action.', 'Gagal menerapkan aksi massal.'), 'error');
    } finally {
      setIsBulkBusy(false);
    }
  };

  const handleModerateComment = async (id: string, action: 'approve' | 'hide' | 'pin' | 'unpin' | 'heart' | 'delete' | 'block_user') => {
    const target = comments.find((x) => x.id === id);
    try {
      await moderateCreatorComment(id, action);
      if (action === 'delete' || action === 'block_user') {
        soundManager.playCancel();
      } else if (action === 'hide' || action === 'unpin') {
        soundManager.playToggleOff();
      } else if (action === 'approve' || action === 'pin') {
        soundManager.playToggleOn();
      } else if (action === 'heart') {
        if (target?.isHeartedByCreator) {
          soundManager.playToggleOff();
        } else {
          soundManager.playToggleOn();
        }
      }
      await loadSecondaryData();
      addToast(t('Comment moderation updated', 'Moderasi komentar diperbarui'), 'success');
    } catch (err: any) {
      addToast(err?.message || t('Failed to moderate comment.', 'Gagal memoderasi komentar.'), 'error');
    }
  };

  const handleModerateDanmaku = async (id: string, action: 'hide' | 'show' | 'delete' | 'block_user') => {
    try {
      await moderateCreatorDanmaku(id, action);
      if (action === 'delete' || action === 'block_user') {
        soundManager.playCancel();
      } else if (action === 'hide') {
        soundManager.playToggleOff();
      } else {
        soundManager.playToggleOn();
      }
      await loadSecondaryData();
      addToast(t('Danmaku moderation updated', 'Moderasi danmaku diperbarui'), 'success');
    } catch (err: any) {
      addToast(err?.message || t('Failed to moderate danmaku.', 'Gagal memoderasi danmaku.'), 'error');
    }
  };

  const handleCreatePlaylist = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await saveCreatorPlaylist({
        title: newPlTitle,
        visibility: newPlVis,
        videoIds: newPlVideoIds,
      });
      soundManager.playConfirm();
      setNewPlTitle('');
      setNewPlVideoIds([]);
      await loadSecondaryData();
      addToast(t('Playlist created', 'Playlist berhasil dibuat'), 'success');
    } catch (err: any) {
      addToast(err?.message || t('Failed to create playlist.', 'Gagal membuat playlist.'), 'error');
    }
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await saveCommunityPost({
        content: newPostContent,
        imageFile: newPostImage,
      });
      soundManager.playSend();
      setNewPostContent('');
      setNewPostImage(null);
      await loadSecondaryData();
      addToast(t('Community post published', 'Postingan komunitas diterbitkan'), 'success');
    } catch (err: any) {
      addToast(err?.message || t('Failed to publish post.', 'Gagal menerbitkan postingan.'), 'error');
    }
  };

  return (
    <div className="space-y-4 w-full min-w-0 font-['KuroFont']">
      {/* Sub-navigation */}
      <div className="grid grid-cols-2 gap-1.5 w-full min-w-0">
        {[
          { id: 'videos', label: t(`Content (${videos.length})`, `Konten (${videos.length})`) },
          { id: 'series', label: t('Series & Seasons', 'Serial & Season') },
          { id: 'contributions', label: t('Review Contributions', 'Review Kontribusi') },
          { id: 'moderation', label: t('Comments & Danmaku', 'Komentar & Danmaku') },
          { id: 'playlists', label: t('Playlists', 'Playlist') },
          { id: 'community', label: t('Community Posts', 'Postingan Dinamika') },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            data-sfx="regular"
            onClick={() => {
              const prevIdx = STUDIO_MGMT_TABS.indexOf(subTab);
              const nextIdx = STUDIO_MGMT_TABS.indexOf(tab.id as any);
              setSubTabDir(nextIdx >= prevIdx ? 1 : -1);
              setSubTab(tab.id as any);
            }}
            className={`kuro-press w-full min-w-0 min-h-[42px] px-2.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer truncate ${
              subTab === tab.id
                ? 'bg-[#183148] text-[#38bdf8] border-[#2596be]'
                : 'bg-[#101624] text-slate-300 border-[#242e44] hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <AnimatedTabContent tabKey={subTab} direction={subTabDir} className="w-full min-w-0">
      {/* 1. Videos Table / Cards + Bulk Editing */}
      {subTab === 'videos' && (
        <div className="space-y-3.5 w-full min-w-0">
          <div className="p-3 rounded-2xl bg-[#101624] border border-[#242e44] flex flex-col gap-2 w-full min-w-0">
            <div className="relative w-full min-w-0">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <SearchIcon size={16} />
              </span>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t('Search video title or zone...', 'Cari judul atau zona video...')}
                className="w-full min-w-0 min-h-[42px] rounded-xl bg-[#0b101b] border border-[#242e44] pl-9 pr-3 text-xs text-white outline-none focus:border-[#38bdf8]"
              />
            </div>
            <div className="grid grid-cols-2 gap-2 w-full min-w-0">
              <select
                value={visFilter}
                onChange={(e) => setVisFilter(e.target.value)}
                aria-label={t('Filter visibility', 'Filter visibilitas')}
                className="w-full min-w-0 min-h-[42px] rounded-xl bg-[#0b101b] border border-[#242e44] px-2.5 text-xs text-white"
              >
                <option value="all">{t('All Visibility', 'Semua Visibilitas')}</option>
                <option value="public">{t('Public', 'Publik')}</option>
                <option value="unlisted">{t('Unlisted', 'Unlisted')}</option>
                <option value="private">{t('Private', 'Pribadi')}</option>
                <option value="scheduled">{t('Scheduled', 'Terjadwal')}</option>
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                aria-label={t('Filter video type', 'Filter tipe video')}
                className="w-full min-w-0 min-h-[42px] rounded-xl bg-[#0b101b] border border-[#242e44] px-2.5 text-xs text-white"
              >
                <option value="all">{t('Videos & Shorts', 'Video & Shorts')}</option>
                <option value="video">{t('Regular Video', 'Video Reguler')}</option>
                <option value="short">Shorts</option>
              </select>
            </div>
          </div>

          {selectedIds.length > 0 && (
            <div className="p-3 rounded-2xl bg-[#152236] border border-[#38bdf8]/50 flex flex-wrap items-center gap-2 text-xs w-full min-w-0">
              <span className="font-bold text-[#38bdf8]">{selectedIds.length} {t('selected', 'terpilih')}</span>
              <select
                value={bulkVis}
                onChange={(e) => setBulkVis(e.target.value as any)}
                aria-label={t('Bulk change visibility', 'Ubah visibilitas massal')}
                className="min-h-[40px] rounded-lg bg-[#0b101b] border border-[#242e44] px-2.5 text-white"
              >
                <option value="public">{t('Public', 'Publik')}</option>
                <option value="unlisted">{t('Unlisted', 'Unlisted')}</option>
                <option value="private">{t('Private', 'Pribadi')}</option>
              </select>
              <button
                type="button"
                data-sfx="none"
                disabled={isBulkBusy}
                onClick={() => handleBulkApply('visibility')}
                className="min-h-[40px] px-3 rounded-lg bg-[#2596be] text-[#050811] font-bold cursor-pointer"
              >
                {t('Apply Visibility', 'Terapkan Visibilitas')}
              </button>
              <select
                value={bulkZone}
                onChange={(e) => setBulkZone(e.target.value)}
                aria-label={t('Bulk change zone', 'Ubah zona massal')}
                className="min-h-[40px] rounded-lg bg-[#0b101b] border border-[#242e44] px-2.5 text-white"
              >
                {getLocalizedZoneList(language).map((z) => (
                  <option key={z.id} value={z.id}>{z.nameEn}</option>
                ))}
              </select>
              <button
                type="button"
                data-sfx="none"
                disabled={isBulkBusy}
                onClick={() => handleBulkApply('zone')}
                className="min-h-[40px] px-3 rounded-lg bg-[#183148] text-[#38bdf8] border border-[#2596be]/40 font-bold cursor-pointer"
              >
                {t('Move Zone', 'Pindah Zona')}
              </button>
              <button
                type="button"
                data-sfx="none"
                disabled={isBulkBusy}
                onClick={() => handleBulkApply('delete')}
                className="min-h-[40px] px-3 rounded-lg bg-rose-500/15 text-rose-300 border border-rose-500/35 font-bold cursor-pointer"
              >
                {t('Delete Selected', 'Hapus Terpilih')}
              </button>
            </div>
          )}

          {filteredVideos.length === 0 ? (
            <div className="p-8 rounded-2xl bg-[#0a1222] border border-[#1d2c46] text-center space-y-2.5">
              <img
                src="./KuroCon.png"
                alt="Kuro Studio"
                decoding="sync"
                className="w-16 h-16 object-contain mx-auto"
              />
              <div className="text-sm font-bold text-white">{t('No Videos in This Filter', 'Belum Ada Video di Filter Ini')}</div>
              <p className="text-xs text-slate-400">
                {t(
                  'Upload videos via the Upload tab to manage details, subtitles, and release schedules here.',
                  'Unggah video melalui tab Unggah untuk mengelola detail, subtitle, dan jadwal rilisnya di sini.'
                )}
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {filteredVideos.map((v) => {
                const checked = selectedIds.includes(v.id);
                return (
                  <div
                    key={v.id}
                    className={`w-full min-w-0 p-3.5 rounded-2xl border transition-colors flex flex-col gap-2.5 ${
                      checked ? 'bg-[#142235] border-[#38bdf8]/60' : 'bg-[#101624] border-[#242e44]'
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0 flex-1">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => {
                          if (checked) {
                            soundManager.playToggleOff();
                          } else {
                            soundManager.playToggleOn();
                          }
                          toggleSelect(v.id);
                        }}
                        aria-label={tf("select", "Pilih {title}", { title: v.title })}
                        className="w-5 h-5 mt-0.5 accent-[#38bdf8] shrink-0 cursor-pointer"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                          <span className="text-xs font-bold text-white truncate min-w-0 flex-1">
                            {v.title}
                          </span>
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase bg-[#0b101b] text-[#38bdf8] border border-[#242e44] shrink-0">
                            {v.visibility}
                          </span>
                          {v.type === 'short' && (
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#f472b6]/15 text-[#f472b6] shrink-0">
                              SHORTS
                            </span>
                          )}
                          {v.partNumber && (
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/15 text-amber-300 shrink-0">
                              Part {v.partNumber}
                            </span>
                          )}
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-slate-400">
                          <span>{v.zone}</span>
                          <span>{v.durationFormatted || formatDurationSec(v.duration)}</span>
                          <span>{v.viewsCount || 0} {t('views', 'tayangan')}</span>
                          <span>{v.likesCount || 0} {t('likes', 'suka')}</span>
                          <span>{v.commentsCount || 0} {t('comments', 'komentar')}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 self-end">
                      <button
                        type="button"
                        data-sfx="navigation"
                        onClick={() => onEditVideo(v)}
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl bg-[#183148] hover:bg-[#1f405e] text-[#38bdf8] text-xs font-bold cursor-pointer"
                      >
                        <EditIcon size={15} />
                        <span>{t('Edit & Tracks', 'Edit & Track')}</span>
                      </button>
                      <button
                        type="button"
                        data-sfx="none"
                        onClick={async () => {
                          try {
                            await deleteStudioVideo(v.id);
                            soundManager.playCancel();
                            onVideosUpdated();
                            addToast(t('Video deleted', 'Video dihapus'), 'info');
                          } catch (err: any) {
                            addToast(err?.message || t('Failed to delete video.', 'Gagal menghapus video.'), 'error');
                          }
                        }}
                        title={t('Delete video', 'Hapus video')}
                        aria-label={tf("deleteText", "Hapus {title}", { title: v.title })}
                        className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-rose-500/10 text-rose-300 hover:bg-rose-500/20 cursor-pointer"
                      >
                        <TrashIcon size={15} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 2. Comments & Danmaku Moderation */}
      {subTab === 'moderation' && (
        <div className="grid grid-cols-1 gap-4 w-full min-w-0">
          <div className="p-4 rounded-2xl bg-[#101624] border border-[#242e44] space-y-3">
            <h4 className="text-sm font-bold text-white">{tf("commentsOnYourVideos", "Komentar di Video Anda ({commentsCount})", { commentsCount: comments.length })}</h4>
            {modLoading ? (
              <div className="h-24 rounded-xl bg-[#0b101b] animate-pulse" />
            ) : comments.length === 0 ? (
              <p className="text-xs text-slate-400">{t('No comments on your videos yet.', 'Belum ada komentar pada video Anda.')}</p>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                {comments.map((c) => (
                  <div key={c.id} className="p-3 rounded-xl bg-[#0b101b] border border-[#242e44] space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-bold text-[#38bdf8] truncate">{c.authorName}</span>
                      <span className="text-slate-400 truncate max-w-[160px]">{c.videoTitle}</span>
                    </div>
                    <p className={`text-xs ${c.isHidden ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
                      {c.text}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        data-sfx="none"
                        onClick={() => handleModerateComment(c.id, c.isHidden ? 'approve' : 'hide')}
                        title={c.isHidden ? t('Approve & show', 'Setujui & tampilkan') : t('Hide', 'Sembunyikan')}
                        aria-label={c.isHidden ? t('Show comment', 'Tampilkan komentar') : t('Hide comment', 'Sembunyikan komentar')}
                        className="min-h-[38px] px-2.5 rounded-lg bg-[#141a29] text-slate-200 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                      >
                        {c.isHidden ? <EyeIcon size={13} /> : <EyeOffIcon size={13} />}
                        <span>{c.isHidden ? t('Show', 'Tampilkan') : t('Hide', 'Sembunyikan')}</span>
                      </button>
                      <button
                        type="button"
                        data-sfx="none"
                        onClick={() => handleModerateComment(c.id, c.pinned ? 'unpin' : 'pin')}
                        className="min-h-[38px] px-2.5 rounded-lg bg-[#141a29] text-[#38bdf8] text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <PinIcon size={13} active={c.pinned} />
                        <span>{c.pinned ? t('Unpin', 'Lepas Pin') : t('Pin', 'Sematkan')}</span>
                      </button>
                      <button
                        type="button"
                        data-sfx="none"
                        onClick={() => handleModerateComment(c.id, 'heart')}
                        className="min-h-[38px] px-2.5 rounded-lg bg-[#141a29] text-[#f472b6] text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <HeartIcon size={13} active={c.isHeartedByCreator} />
                        <span>{t('Heart', 'Hati')}</span>
                      </button>
                      <button
                        type="button"
                        data-sfx="none"
                        onClick={() => handleModerateComment(c.id, 'block_user')}
                        className="min-h-[38px] px-2.5 rounded-lg bg-amber-500/15 text-amber-300 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <BanIcon size={13} />
                        <span>{t('Block User', 'Blokir Pengguna')}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="p-4 rounded-2xl bg-[#101624] border border-[#242e44] space-y-3">
            <h4 className="text-sm font-bold text-white">{tf("danmakuOnYourVideos", "Danmaku di Video Anda ({danmakuListCount})", { danmakuListCount: danmakuList.length })}</h4>
            {danmakuList.length === 0 ? (
              <p className="text-xs text-slate-400">{t('No danmaku on your videos yet.', 'Belum ada danmaku pada video Anda.')}</p>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                {danmakuList.map((d) => (
                  <div key={d.id} className="p-3 rounded-xl bg-[#0b101b] border border-[#242e44] flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[11px] text-slate-400">
                        {formatDurationSec(d.timeSec)} | {d.videoTitle}
                      </div>
                      <div className={`text-xs font-medium truncate ${d.isHidden ? 'text-slate-500 line-through' : 'text-white'}`}>
                        {d.text}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        data-sfx="none"
                        onClick={() => handleModerateDanmaku(d.id, d.isHidden ? 'show' : 'hide')}
                        title={d.isHidden ? t('Show danmaku', 'Tampilkan danmaku') : t('Hide danmaku', 'Sembunyikan danmaku')}
                        aria-label={d.isHidden ? t('Show danmaku', 'Tampilkan danmaku') : t('Hide danmaku', 'Sembunyikan danmaku')}
                        className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-[#141a29] text-slate-200 cursor-pointer"
                      >
                        {d.isHidden ? <EyeIcon size={15} /> : <EyeOffIcon size={15} />}
                      </button>
                      <button
                        type="button"
                        data-sfx="none"
                        onClick={() => handleModerateDanmaku(d.id, 'block_user')}
                        title={t('Block danmaku sender', 'Blokir pengirim danmaku')}
                        aria-label={t('Block danmaku sender', 'Blokir pengirim danmaku')}
                        className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-amber-500/15 text-amber-300 cursor-pointer"
                      >
                        <BanIcon size={15} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. Playlists Manager */}
      {subTab === 'playlists' && (
        <div className="grid grid-cols-1 gap-4 w-full min-w-0">
          <form onSubmit={handleCreatePlaylist} className="p-4 rounded-2xl bg-[#101624] border border-[#242e44] space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <PlaylistIcon size={18} className="text-[#38bdf8]" />
              <span>{t('Create New Playlist', 'Buat Playlist Baru')}</span>
            </div>
            <input
              type="text"
              value={newPlTitle}
              onChange={(e) => setNewPlTitle(e.target.value)}
              placeholder={t('Playlist name (e.g. Episodes 1-12 Collection)', 'Nama playlist (misal: Koleksi Episode 1-12)')}
              className="w-full min-h-[44px] rounded-xl bg-[#0b101b] border border-[#242e44] px-3 text-xs text-white outline-none focus:border-[#38bdf8]"
            />
            <select
              value={newPlVis}
              onChange={(e) => setNewPlVis(e.target.value as any)}
              aria-label={t('Playlist visibility', 'Visibilitas playlist')}
              className="w-full min-h-[44px] rounded-xl bg-[#0b101b] border border-[#242e44] px-3 text-xs text-white"
            >
              <option value="public">{t('Public', 'Publik')}</option>
              <option value="unlisted">{t('Unlisted', 'Unlisted')}</option>
              <option value="private">{t('Private', 'Pribadi')}</option>
            </select>
            {videos.length > 0 && (
              <div className="max-h-40 overflow-y-auto space-y-1 p-2 rounded-xl bg-[#0b101b] border border-[#242e44]">
                {videos.map((v) => (
                  <label key={v.id} data-sfx="none" className="flex items-center gap-2 text-xs text-slate-200 py-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newPlVideoIds.includes(v.id)}
                      onChange={() => {
                        const willCheck = !newPlVideoIds.includes(v.id);
                        if (willCheck) {
                          soundManager.playToggleOn();
                        } else {
                          soundManager.playToggleOff();
                        }
                        setNewPlVideoIds((prev) =>
                          prev.includes(v.id) ? prev.filter((x) => x !== v.id) : [...prev, v.id]
                        );
                      }}
                      className="accent-[#38bdf8]"
                    />
                    <span className="truncate">{v.title}</span>
                  </label>
                ))}
              </div>
            )}
            <button
              type="submit"
              data-sfx="none"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-[#2596be] hover:bg-[#38bdf8] text-[#050811] text-xs font-bold cursor-pointer"
            >
              <PlusIcon size={15} />
              <span>{t('Save Playlist', 'Simpan Playlist')}</span>
            </button>
          </form>

          <div className="p-4 rounded-2xl bg-[#101624] border border-[#242e44] space-y-3">
            <h4 className="text-sm font-bold text-white">{tf("yourPlaylists", "Playlist Anda ({playlistsCount})", { playlistsCount: playlists.length })}</h4>
            {playlists.length === 0 ? (
              <p className="text-xs text-slate-400">{t('No saved playlists yet.', 'Belum ada playlist tersimpan.')}</p>
            ) : (
              <div className="space-y-2">
                {playlists.map((pl) => (
                  <div key={pl.id} className="p-3 rounded-xl bg-[#0b101b] border border-[#242e44] flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-white truncate">{pl.title}</div>
                      <div className="text-[11px] text-slate-400">
                        {pl.videoIds?.length || 0} {t('videos', 'video')} | {pl.visibility}
                      </div>
                    </div>
                    <button
                      type="button"
                      data-sfx="none"
                      onClick={async () => {
                        try {
                          await deleteCreatorPlaylist(pl.id);
                          soundManager.playCancel();
                          await loadSecondaryData();
                          addToast(t('Playlist deleted', 'Playlist dihapus'), 'info');
                        } catch (err: any) {
                          addToast(err?.message || t('Failed to delete playlist.', 'Gagal menghapus playlist.'), 'error');
                        }
                      }}
                      title={t('Delete playlist', 'Hapus playlist')}
                      aria-label={tf("deletePlaylist", "Hapus playlist {title}", { title: pl.title })}
                      className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl text-rose-300 hover:bg-rose-500/15 cursor-pointer"
                    >
                      <TrashIcon size={15} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 4. Community Posts Manager */}
      {subTab === 'community' && (
        <div className="grid grid-cols-1 gap-4 w-full min-w-0">
          <form onSubmit={handleCreatePost} className="p-4 rounded-2xl bg-[#101624] border border-[#242e44] space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <CommunityIcon size={18} className="text-[#f472b6]" />
              <span>{t('Create Community Post', 'Buat Postingan Dinamika')}</span>
            </div>
            <textarea
              rows={4}
              value={newPostContent}
              onChange={(e) => setNewPostContent(e.target.value)}
              placeholder={t('Share latest episode announcements or greet your fans...', 'Bagikan pengumuman episode terbaru atau sapa penggemar Anda...')}
              className="w-full rounded-xl bg-[#0b101b] border border-[#242e44] focus:border-[#38bdf8] p-3 text-xs text-white outline-none"
            />
            <div className="flex flex-wrap items-center gap-2">
              <label data-sfx="confirm" className="min-h-[44px] px-3.5 rounded-xl bg-[#0b101b] border border-[#242e44] text-xs font-semibold text-slate-200 inline-flex items-center gap-2 cursor-pointer">
                <span>{newPostImage ? newPostImage.name : t('Attach Image (Optional)', 'Lampirkan Gambar (Opsional)')}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setNewPostImage(e.target.files?.[0] || null)}
                  className="sr-only"
                />
              </label>
              <button
                type="submit"
                data-sfx="none"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-gradient-to-r from-[#2596be] to-[#38bdf8] text-[#050811] text-xs font-bold cursor-pointer"
              >
                <CheckIcon size={15} />
                <span>{t('Publish Post', 'Terbitkan Postingan')}</span>
              </button>
            </div>
          </form>

          <div className="p-4 rounded-2xl bg-[#101624] border border-[#242e44] space-y-3">
            <h4 className="text-sm font-bold text-white">{tf("communityPosts", "Postingan Dinamika ({postsCount})", { postsCount: posts.length })}</h4>
            {posts.length === 0 ? (
              <p className="text-xs text-slate-400">{t('No community posts for your channel yet.', 'Belum ada postingan komunitas untuk kanal Anda.')}</p>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                {posts.map((p) => (
                  <div key={p.id} className="p-3 rounded-xl bg-[#0b101b] border border-[#242e44] flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs text-slate-200 whitespace-pre-wrap break-words">{p.content}</p>
                      <div className="mt-1 text-[10px] text-slate-400">
                        {new Date(p.createdAt).toLocaleString(locale)} | {p.likesCount} {t('likes', 'suka')}
                      </div>
                    </div>
                    <button
                      type="button"
                      data-sfx="none"
                      onClick={async () => {
                        try {
                          await deleteCommunityPost(p.id);
                          soundManager.playCancel();
                          await loadSecondaryData();
                          addToast(t('Post deleted', 'Postingan dihapus'), 'info');
                        } catch (err: any) {
                          addToast(err?.message || t('Failed to delete post.', 'Gagal menghapus postingan.'), 'error');
                        }
                      }}
                      title={t('Delete post', 'Hapus postingan')}
                      aria-label={t('Delete community post', 'Hapus postingan komunitas')}
                      className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl text-rose-300 hover:bg-rose-500/15 shrink-0 cursor-pointer"
                    >
                      <TrashIcon size={15} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
      {/* 5. Series & Seasons Manager (Stage 11 Feature 1) */}
      {subTab === 'series' && <StudioSeriesManager creatorVideos={videos} />}

      {/* 6. Community Contributions Review Queue (Stage 11 Feature 3) */}
      {subTab === 'contributions' && <StudioContributionsReview />}
      </AnimatedTabContent>
    </div>
  );
};
