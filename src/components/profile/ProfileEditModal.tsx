import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence } from 'framer-motion';
import { authService, storageService, AuthUser } from '../../services';
import { soundManager } from '../../services/soundManager';
import { useToastStore } from '../../store/useToastStore';
import {
  AnimatedBackdrop,
  AnimatedExpandablePanel,
  AnimatedFade,
  AnimatedModalDialog,
} from '../common/MotionPrimitives';
import { enSeed, useT } from '../../i18n';

interface ProfileEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: AuthUser;
  onProfileUpdated: (updated: AuthUser) => void;
}

const MASCOT_AVATARS = [
  { labelEn: enSeed.ui.profileMascotAvatars.cheerful, labelId: 'Tako Ceria', url: './thumbnails/avatar_crest.jpg' },
  { labelEn: enSeed.ui.profileMascotAvatars.gamer, labelId: 'Tako Gamer', url: './thumbnails/avatar_ch_1.jpg' },
  { labelEn: enSeed.ui.profileMascotAvatars.music, labelId: 'Tako Musik', url: './thumbnails/avatar_ch_2.jpg' },
  { labelEn: enSeed.ui.profileMascotAvatars.artist, labelId: 'Tako Seniman', url: './thumbnails/avatar_ch_3.jpg' },
  { labelEn: enSeed.ui.profileMascotAvatars.idol, labelId: 'Tako Idol', url: './thumbnails/avatar_ch_4.jpg' },
  { labelEn: enSeed.ui.profileMascotAvatars.mecha, labelId: 'Tako Mecha', url: './thumbnails/avatar_ch_5.jpg' }
];

const DEFAULT_BANNER = './thumbnails/ch_banner_1.jpg';

export const ProfileEditModal: React.FC<ProfileEditModalProps> = React.memo(({
  isOpen,
  onClose,
  currentUser,
  onProfileUpdated
}) => {
  const addToast = useToastStore((s) => s.addToast);
  const { t, tf } = useT();

  const [displayName, setDisplayName] = useState(currentUser.displayName);
  const [username, setUsername] = useState(currentUser.username);
  const [bio, setBio] = useState(currentUser.bio || '');
  const [avatarUrl, setAvatarUrl] = useState(currentUser.avatarUrl);
  const [bannerUrl, setBannerUrl] = useState(currentUser.bannerUrl || DEFAULT_BANNER);
  const [links, setLinks] = useState<{ title: string; url: string }[]>(currentUser.links || []);
  const [newLinkTitle, setNewLinkTitle] = useState('');
  const [newLinkUrl, setNewLinkUrl] = useState('');

  const [showAddKidsProfile, setShowAddKidsProfile] = useState(false);
  const [kidsName, setKidsName] = useState('');

  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [avatarProgress, setAvatarProgress] = useState(0);

  const [uploadingBanner, setUploadingBanner] = useState(false);
  const [bannerProgress, setBannerProgress] = useState(0);

  const [showSafeAreaGuide, setShowSafeAreaGuide] = useState(false);
  const [allowFanPosts, setAllowFanPosts] = useState<boolean>(
    currentUser.preferences?.privacy?.allowFanPosts ?? false
  );
  const [subscriptionsPrivate, setSubscriptionsPrivate] = useState<boolean>(
    currentUser.preferences?.privacy?.subscriptionsPrivate ?? false
  );
  const [saving, setSaving] = useState(false);

  const mountedRef = useRef(true);
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      setDisplayName(currentUser.displayName);
      setUsername(currentUser.username);
      setBio(currentUser.bio || '');
      setAvatarUrl(currentUser.avatarUrl);
      setBannerUrl(currentUser.bannerUrl || DEFAULT_BANNER);
      setLinks(currentUser.links || []);
      setShowAddKidsProfile(false);
      setKidsName('');
      setNewLinkTitle('');
      setNewLinkUrl('');
      setAllowFanPosts(currentUser.preferences?.privacy?.allowFanPosts ?? false);
      setSubscriptionsPrivate(currentUser.preferences?.privacy?.subscriptionsPrivate ?? false);

      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          soundManager.playCancel();
          onClose();
        }
      };
      window.addEventListener('keydown', onKeyDown);
      return () => window.removeEventListener('keydown', onKeyDown);
    }
  }, [isOpen, currentUser, onClose]);

  const handleAvatarFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadingAvatar(true);
      const compressed = await storageService.compressImage(file, 300, 300, 0.85);
      const res = await storageService.uploadBlob(
        `avatars/${currentUser.id}_${Date.now()}.jpg`,
        compressed,
        (p) => setAvatarProgress(p.progressPercent)
      );
      setAvatarUrl(res.downloadUrl);
      addToast(t('Avatar updated!', 'Avatar berhasil diperbarui!'), 'success');
    } catch (err: any) {
      addToast(t('Failed to process avatar: ', 'Gagal memproses avatar: ') + err.message, 'error');
    } finally {
      setUploadingAvatar(false);
      setAvatarProgress(0);
      e.target.value = '';
    }
  };

  const handleBannerFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const isGif =
      file.type === 'image/gif' || file.name.toLowerCase().endsWith('.gif');

    try {
      setUploadingBanner(true);

      if (isGif) {
        if (file.size > 15 * 1024 * 1024) {
          addToast(t('Maximum GIF file size is 15 MB', 'Ukuran file GIF maksimal 15 MB'), 'error');
          return;
        }
        const gifBlob =
          file.type === 'image/gif' ? file : new Blob([file], { type: 'image/gif' });
        const res = await storageService.uploadBlob(
          `banners/${currentUser.id}_${Date.now()}.gif`,
          gifBlob,
          (p) => setBannerProgress(p.progressPercent)
        );
        setBannerUrl(res.downloadUrl);
        addToast(t('Animated GIF banner uploaded!', 'Banner GIF animasi berhasil diunggah!'), 'success');
      } else {
        const compressed = await storageService.compressImage(file, 1280, 480, 0.82);
        const res = await storageService.uploadBlob(
          `banners/${currentUser.id}_${Date.now()}.jpg`,
          compressed,
          (p) => setBannerProgress(p.progressPercent)
        );
        setBannerUrl(res.downloadUrl);
        addToast(t('Channel banner updated!', 'Banner kanal berhasil diperbarui!'), 'success');
      }
    } catch (err: any) {
      addToast(t('Failed to process banner: ', 'Gagal memproses banner: ') + err.message, 'error');
    } finally {
      setUploadingBanner(false);
      setBannerProgress(0);
      e.target.value = '';
    }
  };

  const handleAddLink = () => {
    if (!newLinkTitle.trim() || !newLinkUrl.trim()) return;
    let url = newLinkUrl.trim();
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'https://' + url;
    }
    setLinks([...links, { title: newLinkTitle.trim(), url }]);
    setNewLinkTitle('');
    setNewLinkUrl('');
    soundManager.playConfirm();
  };

  const handleRemoveLink = (idx: number) => {
    setLinks(links.filter((_, i) => i !== idx));
  };

  const handleCreateKidsProfile = async () => {
    if (!kidsName.trim()) return;
    try {
      await authService.createSubProfile({
        name: kidsName.trim(),
        avatarUrl: './thumbnails/avatar_u_1.jpg',
        type: 'kids',
        contentRatingLimit: 'kids'
      });
      addToast(tf("kidsProfileCreated", "Profil anak \"{kidsName}\" berhasil dibuat!", { kidsName }), 'success');
      soundManager.playConfirm();
      setShowAddKidsProfile(false);
      setKidsName('');
      const updated = authService.getCurrentUser();
      if (updated) onProfileUpdated(updated);
    } catch (err: any) {
      addToast(err.message, 'error');
    }
  };

  const handleSave = useCallback(async () => {
    if (!displayName.trim()) {
      addToast(t('Channel name cannot be empty', 'Nama kanal tidak boleh kosong'), 'error');
      return;
    }
    setSaving(true);
    try {
      const updated = await authService.updateProfile({
        displayName,
        username,
        bio,
        avatarUrl,
        bannerUrl,
        links,
        preferences: {
          privacy: {
            allowFanPosts,
            subscriptionsPrivate
          }
        }
      });
      if (!mountedRef.current) return;
      soundManager.playConfirm();
      addToast(t('Profile and channel updated!', 'Profil dan channel berhasil diperbarui!'), 'success');
      onProfileUpdated(updated);
      onClose();
    } catch (err: any) {
      if (mountedRef.current) {
        addToast(err?.message || t('Failed to save profile', 'Gagal menyimpan profil'), 'error');
      }
    } finally {
      if (mountedRef.current) setSaving(false);
    }
  }, [displayName, username, bio, avatarUrl, bannerUrl, links, allowFanPosts, subscriptionsPrivate, addToast, onProfileUpdated, onClose, t]);

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <AnimatedBackdrop
          key="profile-edit-backdrop"
          data-sfx="cancel"
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-4 bg-black/84 font-['KuroFont'] select-none"
        >
          <AnimatedModalDialog
            key="profile-edit-sheet"
            ariaLabel={t('Edit Channel', 'Edit Kanal')}
            onClick={(e) => e.stopPropagation()}
            className="w-full h-full max-w-lg bg-[#0a0f1c] rounded-none sm:rounded-3xl shadow-[0_24px_60px_rgba(0,0,0,0.85)] relative flex flex-col overflow-hidden"
          >

            {/* Studio Header */}
            <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-[#182238] shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#2596be]/25 to-[#38bdf8]/10 border border-[#38bdf8]/35 flex items-center justify-center text-[#38bdf8] shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 20h9" />
                    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm sm:text-base font-black text-white leading-tight truncate">
                    {t('Edit Channel', 'Edit Kanal')}
                  </h2>
                  <p className="text-[10px] text-slate-400 truncate">
                    {t('Appearance, identity & studio links', 'Tampilan, identitas & tautan studio')}
                  </p>
                </div>
              </div>

              <button
                type="button"
                data-sfx="cancel"
                onClick={onClose}
                aria-label={t('Close', 'Tutup')}
                className="kuro-press w-8 h-8 rounded-full bg-[#141c2f] hover:bg-[#1c2640] border border-[#24314f] flex items-center justify-center text-slate-400 hover:text-white transition-colors duration-150 shrink-0 cursor-pointer"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto no-scrollbar px-4 sm:px-5 py-4 space-y-4">
              {/* 1. Live Channel Header Preview (Banner + Avatar) */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="text-[11px] font-bold text-slate-200 whitespace-nowrap">
                      Banner &amp; Avatar
                    </span>
                    <span className="px-1.5 py-0.5 rounded-md bg-[#141d31] border border-[#22304d] text-[9px] font-semibold text-slate-400 whitespace-nowrap">
                      16:9 • GIF
                    </span>
                  </div>

                  <button
                    type="button"
                    data-sfx={showSafeAreaGuide ? 'toggleOff' : 'toggleOn'}
                    onClick={() => setShowSafeAreaGuide(!showSafeAreaGuide)}
                    className={`kuro-press px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 whitespace-nowrap border transition-colors duration-150 cursor-pointer shrink-0 ${
                      showSafeAreaGuide
                        ? 'bg-[#2596be]/20 border-[#38bdf8]/60 text-[#38bdf8]'
                        : 'bg-[#111829] border-[#212d47] text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M8 3H5a2 2 0 0 0-2 2v3" />
                      <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
                      <path d="M3 16v3a2 2 0 0 0 2 2h3" />
                      <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
                    </svg>
                    <span>Safe Area</span>
                  </button>
                </div>

                {/* Live Studio Card */}
                <div className="rounded-2xl overflow-hidden bg-[#060913] border border-[#1a243b] shadow-lg">
                  {/* Banner Frame */}
                  <div className="relative h-28 sm:h-32 bg-slate-900 overflow-hidden">
                    <img
                      src={bannerUrl}
                      alt="Banner Preview"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060913] via-transparent to-black/25" />

                    {/* Safe area guide */}
                    <AnimatePresence initial={false}>
                      {showSafeAreaGuide && (
                        <AnimatedFade
                          key="safe-area-guide"
                          className="absolute inset-2 pointer-events-none rounded-xl border border-dashed border-amber-400/80 bg-amber-500/10 flex items-center justify-center"
                        >
                          <span className="px-2.5 py-0.5 bg-black/80 rounded-full text-[10px] font-bold text-amber-300 border border-amber-400/30">
                            {t('Banner Safe Area', 'Area Aman Banner')}
                          </span>
                        </AnimatedFade>
                      )}
                    </AnimatePresence>

                    {uploadingBanner && (
                      <div className="absolute inset-0 bg-black/75 flex flex-col items-center justify-center text-[11px] font-bold text-cyan-300">
                        <div className="w-5 h-5 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin mb-1" />
                        <span>{tf("uploading", "Mengunggah {bannerProgress}%", { bannerProgress })}</span>
                      </div>
                    )}

                    <label
                      data-sfx="confirm"
                      className="kuro-press absolute top-2.5 right-2.5 px-2.5 py-1.5 rounded-full bg-black/80 hover:bg-black/95 border border-white/15 text-[10px] font-bold text-white cursor-pointer transition-colors duration-150 flex items-center gap-1.5 shadow-md"
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                        <circle cx="12" cy="13" r="4" />
                      </svg>
                      <span>{t('Change Banner', 'Ganti Banner')}</span>
                      <input
                        type="file"
                        accept="image/gif,image/png,image/jpeg,image/webp,image/*"
                        onChange={handleBannerFile}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {/* Overlapping Avatar + Live Channel Summary */}
                  <div className="px-3.5 pb-3 -mt-7 relative z-10 flex items-end gap-3">
                    <label data-sfx="confirm" className="relative shrink-0 cursor-pointer group">
                      <div className="w-15 h-15 rounded-full p-[2px] bg-gradient-to-tr from-[#2596be] to-[#38bdf8] shadow-xl">
                        <img
                          src={avatarUrl}
                          alt="Avatar Preview"
                          decoding="async"
                          className="w-full h-full rounded-full object-cover border-2 border-[#060913] bg-slate-800"
                        />
                      </div>
                      {uploadingAvatar ? (
                        <div className="absolute inset-0 bg-black/75 rounded-full flex items-center justify-center text-[10px] font-bold text-cyan-300">
                          {avatarProgress}%
                        </div>
                      ) : (
                        <div className="absolute -bottom-0.5 -right-0.5 w-5.5 h-5.5 rounded-full bg-[#1b2438] border border-[#38bdf8]/60 flex items-center justify-center text-white shadow-md group-hover:bg-[#2596be] transition-colors">
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                            <circle cx="12" cy="13" r="4" />
                          </svg>
                        </div>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleAvatarFile}
                        className="hidden"
                      />
                    </label>

                    <div className="flex-1 min-w-0 pb-0.5">
                      <p className="text-sm font-black text-white leading-tight truncate">
                        {displayName.trim() || t('Channel Name', 'Nama Kanal')}
                      </p>
                      <p className="text-[11px] text-[#38bdf8] font-mono truncate">
                        @{username || 'handle'}
                      </p>
                    </div>
                  </div>

                  {/* Compact Avatar Upload & Preset Strip */}
                  <div className="px-3 py-2.5 bg-[#0c1220] border-t border-[#161f34] flex items-center gap-2.5">
                    <label data-sfx="confirm" className="kuro-press shrink-0 cursor-pointer px-2.5 py-1.5 rounded-xl bg-[#2596be]/15 border border-[#2596be]/45 text-[11px] font-bold text-[#38bdf8] hover:bg-[#2596be]/25 transition-colors duration-150 flex items-center gap-1.5 whitespace-nowrap">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="17 8 12 3 7 8" />
                        <line x1="12" y1="3" x2="12" y2="15" />
                      </svg>
                      <span>{t('Upload', 'Unggah')}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleAvatarFile}
                        className="hidden"
                      />
                    </label>

                    <div className="h-5 w-px bg-[#1f2942] shrink-0" />

                    <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 flex-1 min-w-0">
                      {MASCOT_AVATARS.map((m, idx) => {
                        const selected = avatarUrl === m.url;
                        const mascotLabel = t(m.labelEn, m.labelId);
                        return (
                          <button
                            key={idx}
                            type="button"
                            data-sfx="regular"
                            onClick={() => setAvatarUrl(m.url)}
                            title={mascotLabel}
                            className={`kuro-press shrink-0 p-0.5 rounded-full border-2 transition-[transform,border-color,opacity] duration-150 cursor-pointer ${
                              selected
                                ? 'border-[#38bdf8] scale-105 shadow-[0_0_8px_rgba(56,189,248,0.45)]'
                                : 'border-transparent opacity-65 hover:opacity-100'
                            }`}
                          >
                            <img src={m.url} alt={mascotLabel} loading="lazy" decoding="async" className="w-7 h-7 rounded-full object-cover" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. Identitas Kanal */}
              <div className="p-3.5 rounded-2xl bg-[#0c1220] border border-[#1a243b] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {t('Channel Identity', 'Identitas Kanal')}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                      {t('Channel Name', 'Nama Kanal')}
                    </label>
                    <input
                      type="text"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder={t('Channel display name', 'Nama tampilan kanal')}
                      className="w-full bg-[#060913] border border-[#1e2942] focus:border-[#38bdf8] rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                      Handle
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-xs font-mono">
                        @
                      </span>
                      <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_.-]/g, ''))}
                        placeholder="username"
                        className="w-full bg-[#060913] border border-[#1e2942] focus:border-[#38bdf8] rounded-xl pl-7 pr-3 py-2 text-xs text-white placeholder-slate-600 outline-none transition-colors font-mono"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[11px] font-semibold text-slate-300">
                      {t('Channel Bio', 'Bio Kanal')}
                    </label>
                    <span
                      className={`text-[10px] font-medium ${
                        (bio.trim() ? bio.trim().split(/\s+/).length : 0) >= 3000
                          ? 'text-amber-400'
                          : 'text-slate-500'
                      }`}
                    >
                      {bio.trim() ? bio.trim().split(/\s+/).length : 0}/3000 {t('words', 'kata')}
                    </span>
                  </div>
                  <textarea
                    rows={4}
                    value={bio}
                    onChange={(e) => {
                      const val = e.target.value;
                      const words = val.trim() ? val.trim().split(/\s+/) : [];
                      if (words.length <= 3000) {
                        setBio(val);
                      } else {
                        const match = val.match(/^(?:\s*\S+){0,3000}/);
                        setBio(match ? match[0] : words.slice(0, 3000).join(' '));
                        addToast(t('Channel bio max 3000 words', 'Bio kanal maksimal 3000 kata'), 'info');
                      }
                    }}
                    placeholder={t('Tell viewers about your channel and upload schedule...', 'Ceritakan tentang channel dan jadwal rilis Anda...')}
                    className="w-full bg-[#060913] border border-[#1e2942] focus:border-[#38bdf8] rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 outline-none resize-y transition-colors leading-relaxed"
                  />
                </div>
              </div>

              {/* 3. Tautan Eksternal */}
              <div className="p-3.5 rounded-2xl bg-[#0c1220] border border-[#1a243b] space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {t('Links', 'Tautan')}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-500">
                    {tf("links", "{linksCount} tautan", { linksCount: links.length })}
                  </span>
                </div>

                {links.length > 0 && (
                  <div className="space-y-1.5">
                    {links.map((link, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl bg-[#060913] border border-[#1a243b] text-xs"
                      >
                        <div className="flex items-center gap-2 min-w-0 flex-1">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                          </svg>
                          <span className="font-bold text-white text-[11px] shrink-0">{link.title}</span>
                          <span className="text-slate-400 text-[11px] truncate">{link.url}</span>
                        </div>
                        <button
                          type="button"
                          data-sfx="cancel"
                          onClick={() => handleRemoveLink(idx)}
                          aria-label={t('Remove link', 'Hapus tautan')}
                          className="w-6 h-6 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                        >
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="grid grid-cols-12 gap-2">
                  <input
                    type="text"
                    placeholder={t('Title', 'Judul')}
                    value={newLinkTitle}
                    onChange={(e) => setNewLinkTitle(e.target.value)}
                    className="col-span-4 bg-[#060913] border border-[#1e2942] focus:border-[#38bdf8] rounded-xl px-2.5 py-2 text-[11px] text-white placeholder-slate-600 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="https://..."
                    value={newLinkUrl}
                    onChange={(e) => setNewLinkUrl(e.target.value)}
                    className="col-span-5 bg-[#060913] border border-[#1e2942] focus:border-[#38bdf8] rounded-xl px-2.5 py-2 text-[11px] text-white placeholder-slate-600 outline-none"
                  />
                  <button
                    type="button"
                    data-sfx="none"
                    onClick={handleAddLink}
                    className="col-span-3 rounded-xl bg-[#162036] hover:bg-[#1f2d4a] border border-[#283757] text-[11px] font-bold text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {t('+ Add', '+ Tambah')}
                  </button>
                </div>
              </div>

              {/* 4. Interaksi & Visibilitas Kanal */}
              <div className="p-3.5 rounded-2xl bg-[#0c1220] border border-[#1a243b] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {t('Interaction & Visibility', 'Interaksi & Visibilitas')}
                  </span>
                </div>

                {/* Toggle 1: Forum Penggemar */}
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-bold text-white block leading-snug">
                      {t('Fan Forum', 'Forum Penggemar')}
                    </span>
                    <span className="text-[10px] text-slate-400 block leading-relaxed mt-0.5">
                      {t('Allow followers to submit posts in your Posts tab', 'Izinkan pengikut mengirim kiriman di tab Postingan')}
                    </span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    data-sfx={allowFanPosts ? 'toggleOff' : 'toggleOn'}
                    aria-checked={allowFanPosts}
                    aria-label={t('Fan Forum', 'Forum Penggemar')}
                    onClick={() => setAllowFanPosts((prev) => !prev)}
                    className={`relative shrink-0 w-11 h-6 rounded-full p-0.5 transition-colors duration-200 cursor-pointer border ${
                      allowFanPosts
                        ? 'bg-[#2596be] border-[#38bdf8] shadow-[0_0_12px_rgba(56,189,248,0.35)]'
                        : 'bg-[#1a2338] border-[#293552]'
                    }`}
                  >
                    <span
                      className={`block w-4.5 h-4.5 rounded-full shadow-md transition-transform duration-200 ${
                        allowFanPosts ? 'translate-x-5 bg-white' : 'translate-x-0 bg-slate-300'
                      }`}
                    />
                  </button>
                </div>

                <div className="h-px bg-[#161f34]" />

                {/* Toggle 2: Sembunyikan Daftar Ikuti */}
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-bold text-white block leading-snug">
                      {t('Hide Following List', 'Sembunyikan Daftar Ikuti')}
                    </span>
                    <span className="text-[10px] text-slate-400 block leading-relaxed mt-0.5">
                      {t('Channels you follow are hidden from visitors', 'Saluran yang Anda ikuti tidak terlihat oleh pengunjung')}
                    </span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    data-sfx={subscriptionsPrivate ? 'toggleOff' : 'toggleOn'}
                    aria-checked={subscriptionsPrivate}
                    aria-label={t('Hide Following List', 'Sembunyikan Daftar Ikuti')}
                    onClick={() => setSubscriptionsPrivate((prev) => !prev)}
                    className={`relative shrink-0 w-11 h-6 rounded-full p-0.5 transition-colors duration-200 cursor-pointer border ${
                      subscriptionsPrivate
                        ? 'bg-[#2596be] border-[#38bdf8] shadow-[0_0_12px_rgba(56,189,248,0.35)]'
                        : 'bg-[#1a2338] border-[#293552]'
                    }`}
                  >
                    <span
                      className={`block w-4.5 h-4.5 rounded-full shadow-md transition-transform duration-200 ${
                        subscriptionsPrivate ? 'translate-x-5 bg-white' : 'translate-x-0 bg-slate-300'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* 5. Multi-Profil (Mode Anak) */}
              <div className="p-3.5 rounded-2xl bg-[#0c1220] border border-[#1a243b]">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-white block truncate">{t('Kids Profile', 'Profil Anak')}</span>
                    <span className="text-[10px] text-slate-400 block truncate">
                      {t('Sub-profile with kid-friendly content filter', 'Sub-profil dengan filter konten ramah anak')}
                    </span>
                  </div>
                  <button
                    type="button"
                    data-sfx={showAddKidsProfile ? 'cancel' : 'confirm'}
                    onClick={() => setShowAddKidsProfile(!showAddKidsProfile)}
                    className="kuro-press shrink-0 px-3 py-1.5 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/40 text-[11px] font-bold hover:bg-purple-500/25 transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    {showAddKidsProfile ? t('Close', 'Tutup') : t('+ Kids Profile', '+ Profil Anak')}
                  </button>
                </div>

                <AnimatedExpandablePanel isOpen={showAddKidsProfile}>
                  <div className="mt-3 pt-3 border-t border-[#182238] flex items-center gap-2">
                    <input
                      type="text"
                      placeholder={t('Kids profile name...', 'Nama profil anak...')}
                      value={kidsName}
                      onChange={(e) => setKidsName(e.target.value)}
                      className="flex-1 min-w-0 bg-[#060913] border border-purple-500/35 focus:border-purple-400 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 outline-none"
                    />
                    <button
                      type="button"
                      data-sfx="none"
                      onClick={handleCreateKidsProfile}
                      className="kuro-press shrink-0 px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition-colors duration-150 cursor-pointer"
                    >
                      {t('Create', 'Buat')}
                    </button>
                  </div>
                </AnimatedExpandablePanel>
              </div>
            </div>

            {/* Sticky Footer Action Bar */}
            <div className="px-4 sm:px-5 py-3.5 border-t border-[#182238] bg-[#0a0f1c]/95 flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                data-sfx="cancel"
                onClick={onClose}
                className="kuro-press px-5 py-2.5 rounded-xl bg-[#141c2f] hover:bg-[#1c2640] border border-[#24314f] text-xs font-bold text-slate-300 transition-colors duration-150 cursor-pointer"
              >
                {t('Cancel', 'Batal')}
              </button>
              <button
                type="button"
                data-sfx="none"
                onClick={handleSave}
                disabled={saving}
                className="kuro-press flex-1 py-2.5 px-5 rounded-xl bg-gradient-to-r from-[#2596be] to-[#38bdf8] hover:opacity-95 text-white font-bold text-xs shadow-lg shadow-[#2596be]/25 disabled:opacity-50 transition-opacity duration-150 flex items-center justify-center gap-2 cursor-pointer"
              >
                {saving && (
                  <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                )}
                <span>{saving ? t('Saving...', 'Menyimpan...') : t('Save Changes', 'Simpan Perubahan')}</span>
              </button>
            </div>
          </AnimatedModalDialog>
        </AnimatedBackdrop>
      )}
    </AnimatePresence>
  );

  return typeof document !== 'undefined' ? createPortal(modalContent, document.body) : null;
});
