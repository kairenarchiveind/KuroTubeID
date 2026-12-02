import React, { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ListPlus, Plus, Check, Lock, Globe } from 'lucide-react';
import { Modal } from '../common/Overlays';
import { Button } from '../common/Button';
import { AnimatedExpandablePanel, AnimatedFade } from '../common/MotionPrimitives';
import {
  createPlaylist,
  getUserPlaylists,
  toggleVideoInPlaylist,
} from '../../services/videoService';
import { useToastStore } from '../../store/useToastStore';
import { soundManager } from '../../services/soundManager';
import { useT } from '../../i18n';

interface PlaylistPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoId: string;
  videoTitle?: string;
}

export const PlaylistPickerModal: React.FC<PlaylistPickerModalProps> = ({
  isOpen,
  onClose,
  videoId,
  videoTitle,
}) => {
  const { t, tf } = useT();
  const addToast = useToastStore((s) => s.addToast);
  const [playlists, setPlaylists] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newVis, setNewVis] = useState<'public' | 'private'>('public');

  const loadPlaylists = async () => {
    setLoading(true);
    try {
      const list = await getUserPlaylists();
      setPlaylists(list);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadPlaylists();
      setShowCreate(false);
      setNewTitle('');
    }
  }, [isOpen, videoId]);

  const handleToggle = async (plId: string) => {
    try {
      const added = await toggleVideoInPlaylist(plId, videoId);
      if (added) {
        soundManager.playToggleOn();
      } else {
        soundManager.playToggleOff();
      }
      setPlaylists((prev) =>
        prev.map((p) =>
          p.id === plId
            ? {
                ...p,
                videoIds: added
                  ? [videoId, ...(p.videoIds || [])]
                  : (p.videoIds || []).filter((id: string) => id !== videoId),
              }
            : p
        )
      );
      addToast(
        added ? t('Added to playlist!', 'Ditambahkan ke playlist!') : t('Removed from playlist', 'Dihapus dari playlist'),
        'success'
      );
    } catch (err: any) {
      addToast(err?.message || t('Failed to update playlist', 'Gagal memperbarui playlist'), 'error');
    }
  };

  const handleCreatePlaylist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    try {
      const created = await createPlaylist(newTitle, newVis);
      await toggleVideoInPlaylist(created.id, videoId);
      soundManager.playConfirm();
      addToast(
        tf("playlistCreatedVideoSaved", "Playlist \"{title}\" dibuat & video disimpan!", { title: created.title }),
        'success'
      );
      setNewTitle('');
      setShowCreate(false);
      await loadPlaylists();
    } catch (err: any) {
      addToast(err?.message || t('Sign in to create a playlist', 'Masuk akun untuk membuat playlist'), 'error');
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="sm"
      title={
        <div className="flex items-center gap-2 text-[#38bdf8]">
          <ListPlus className="w-4 h-4" />
          <span>{t('Save to Playlist', 'Simpan ke Playlist')}</span>
        </div>
      }
    >
      <div className="space-y-3 font-['KuroFont']">
        {videoTitle && (
          <p className="text-[11px] text-slate-400 line-clamp-1">{videoTitle}</p>
        )}

        {loading ? (
          <div className="py-6 text-center text-xs text-slate-400">{t('Loading playlists...', 'Memuat playlist...')}</div>
        ) : playlists.length === 0 ? (
          <div className="p-4 rounded-xl bg-[#0e121a] border border-[#242e44] text-center text-xs text-slate-400">
            {t('No saved playlists yet. Create your first playlist below.', 'Belum ada playlist tersimpan. Buat playlist pertama Anda di bawah ini.')}
          </div>
        ) : (
          <div className="space-y-1.5 max-h-56 overflow-y-auto no-scrollbar">
            {playlists.map((pl) => {
              const checked = Boolean(pl.videoIds?.includes(videoId));
              return (
                <button
                  key={pl.id}
                  type="button"
                  data-sfx="none"
                  onClick={() => handleToggle(pl.id)}
                  className={`kuro-press w-full flex items-center justify-between gap-2 p-2.5 rounded-xl border text-left transition-colors duration-150 cursor-pointer ${
                    checked
                      ? 'bg-[#2596be]/15 border-[#38bdf8]/50 text-white'
                      : 'bg-[#0e121a] border-[#242e44] text-slate-300 hover:bg-[#1a2030]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                        checked ? 'bg-[#38bdf8] border-[#38bdf8] text-[#00040C]' : 'border-slate-500'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                    <span className="text-xs font-semibold truncate">{pl.title}</span>
                  </div>
                  <span className="text-slate-500 shrink-0">
                    {pl.visibility === 'private' ? (
                      <Lock className="w-3.5 h-3.5" />
                    ) : (
                      <Globe className="w-3.5 h-3.5" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        <AnimatedExpandablePanel isOpen={showCreate}>
          <form onSubmit={handleCreatePlaylist} className="p-3 rounded-xl bg-[#0e121a] border border-[#242e44] space-y-2.5">
            <input
              type="text"
              autoFocus
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder={t('New playlist name...', 'Nama playlist baru...')}
              className="w-full rounded-lg bg-[#141824] border border-[#242e44] focus:border-[#38bdf8] px-3 py-2 text-xs text-white outline-none"
            />
            <div className="flex items-center justify-between gap-2">
              <select
                value={newVis}
                onChange={(e) => setNewVis(e.target.value as 'public' | 'private')}
                className="rounded-lg bg-[#141824] border border-[#242e44] px-2 py-1.5 text-xs text-slate-200 outline-none"
              >
                <option value="public">{t('Public', 'Publik')}</option>
                <option value="private">{t('Private', 'Pribadi')}</option>
              </select>
              <div className="flex gap-1.5">
                <Button type="button" variant="ghost" size="sm" data-sfx="cancel" onClick={() => setShowCreate(false)}>
                  {t('Cancel', 'Batal')}
                </Button>
                <Button type="submit" variant="primary" size="sm" data-sfx="none">
                  {t('Create', 'Buat')}
                </Button>
              </div>
            </div>
          </form>
        </AnimatedExpandablePanel>

        <AnimatePresence initial={false}>
          {!showCreate && (
            <AnimatedFade>
              <button
                type="button"
                data-sfx="regular"
                onClick={() => setShowCreate(true)}
                className="kuro-press w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-dashed border-[#2596be]/50 text-xs font-bold text-[#38bdf8] hover:bg-[#2596be]/10 transition-colors duration-150 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{t('Create New Playlist', 'Buat Playlist Baru')}</span>
              </button>
            </AnimatedFade>
          )}
        </AnimatePresence>
      </div>
    </Modal>
  );
};
