import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Film,
  KeyRound,
  ListVideo,
  Lock,
  Plus,
  ShieldCheck,
  Trash2,
  Unlock,
} from 'lucide-react';
import { authService, dataService } from '../services';
import { VideoDoc } from '../types';
import {
  addPlaylistToVault,
  addVideoToVault,
  getOrCreatePrivateVault,
  getVaultLockStatus,
  lockVaultSession,
  removePlaylistFromVault,
  removeVideoFromVault,
  setVaultQuickHide,
  subscribeVault,
  verifyVaultAccessWithPin,
} from '../services/privacyVaultService';
import { getPublicVideoDocs, getUserPlaylists } from '../services/videoService';
import { useToastStore } from '../store/useToastStore';
import { soundManager } from '../services/soundManager';
import { useT } from '../i18n';

interface ResolvedVaultPlaylist {
  id: string;
  title: string;
  itemCount: number;
}

export const PrivateVaultPage: React.FC = () => {
  const navigate = useNavigate();
  const addToast = useToastStore((s) => s.addToast);
  const { t, tf } = useT();
  const currentUser = authService.getCurrentUser();

  const [loading, setLoading] = useState(true);
  const [hasPinConfigured, setHasPinConfigured] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [hideOnBackground, setHideOnBackground] = useState(true);

  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [verifying, setVerifying] = useState(false);

  const [quickHide, setQuickHide] = useState(true);
  const [vaultVideoIds, setVaultVideoIds] = useState<string[]>([]);
  const [vaultPlaylistIds, setVaultPlaylistIds] = useState<string[]>([]);
  const [resolvedVideos, setResolvedVideos] = useState<VideoDoc[]>([]);
  const [resolvedPlaylists, setResolvedPlaylists] = useState<ResolvedVaultPlaylist[]>([]);

  const [candidateVideos, setCandidateVideos] = useState<VideoDoc[]>([]);
  const [candidatePlaylists, setCandidatePlaylists] = useState<ResolvedVaultPlaylist[]>([]);
  const [pickerTab, setPickerTab] = useState<'videos' | 'playlists'>('videos');

  const loadVaultContents = useCallback(async () => {
    const uid = authService.getCurrentUser()?.id;
    if (!uid) return;
    const vaultDoc = await getOrCreatePrivateVault();
    setQuickHide(vaultDoc.quickHide);
    setVaultVideoIds(vaultDoc.videoIds);
    setVaultPlaylistIds(vaultDoc.playlistIds);

    const [vDocs, pDocs, allPubVids, userPls] = await Promise.all([
      Promise.all(
        vaultDoc.videoIds.map((id) =>
          dataService.getDocument<VideoDoc>('videos', id).catch(() => null)
        )
      ),
      Promise.all(
        vaultDoc.playlistIds.map((id) =>
          dataService.getDocument<any>('playlists', id).catch(() => null)
        )
      ),
      getPublicVideoDocs({ type: 'all', includeVaultHidden: true }).catch(() => []),
      getUserPlaylists(uid, { includeVaultHidden: true }).catch(() => []),
    ]);

    setResolvedVideos(vDocs.filter((v): v is VideoDoc => Boolean(v)));
    setResolvedPlaylists(
      pDocs
        .filter((p): p is any => Boolean(p))
        .map((p) => ({
          id: p.id,
          title: p.title || t('Untitled Playlist', 'Playlist Tanpa Judul'),
          itemCount: p.itemCount || p.videoIds?.length || 0,
        }))
    );

    setCandidateVideos(
      allPubVids.filter((v) => !vaultDoc.videoIds.includes(v.id)).slice(0, 24)
    );
    setCandidatePlaylists(
      userPls
        .filter((p) => !vaultDoc.playlistIds.includes(p.id))
        .map((p) => ({
          id: p.id,
          title: p.title || 'Playlist',
          itemCount: p.itemCount || p.videoIds?.length || 0,
        }))
    );
  }, []);

  const refreshLockState = useCallback(async () => {
    setLoading(true);
    try {
      const status = await getVaultLockStatus();
      setHasPinConfigured(status.hasPinConfigured);
      setIsUnlocked(status.isUnlocked);
      setHideOnBackground(status.hideOnBackground);
      if (status.hasPinConfigured && status.isUnlocked) {
        await loadVaultContents();
      }
    } finally {
      setLoading(false);
    }
  }, [loadVaultContents]);

  useEffect(() => {
    void refreshLockState();
    const unsub = subscribeVault(() => {
      void getVaultLockStatus().then((s) => {
        setHasPinConfigured(s.hasPinConfigured);
        setIsUnlocked(s.isUnlocked);
      });
    });

    // Auto-relock when app moves to background or user leaves Private Vault
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden' && hideOnBackground) {
        lockVaultSession(false);
        setIsUnlocked(false);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      unsub();
      document.removeEventListener('visibilitychange', handleVisibility);
      lockVaultSession(false);
    };
  }, [refreshLockState, hideOnBackground]);

  const handleUnlockSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinInput.trim()) return;
    setVerifying(true);
    setPinError('');
    try {
      const ok = await verifyVaultAccessWithPin(pinInput.trim());
      if (!ok) {
        soundManager.playCancel();
        setPinError(t('Incorrect PIN or does not match App Lock.', 'PIN salah atau tidak cocok dengan Kunci Aplikasi (Stage 13).'));
        return;
      }
      soundManager.playConfirm();
      setPinInput('');
      setIsUnlocked(true);
      await loadVaultContents();
    } catch (err: any) {
      setPinError(err?.message || t('Failed to verify PIN.', 'Gagal memverifikasi PIN.'));
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="min-h-screen w-full min-w-0 max-w-lg mx-auto px-3 pt-4 pb-28 font-['KuroFont'] text-slate-100 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#242e44]">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            data-sfx="cancel"
            onClick={() => navigate(-1)}
            aria-label={t('Back', 'Kembali')}
            className="kuro-press w-10 h-10 rounded-xl bg-[#141824] border border-[#242e44] flex items-center justify-center text-slate-300 hover:text-white cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <h1 className="text-base font-black text-white flex items-center gap-2 truncate">
              <Lock className="w-4 h-4 text-[#38bdf8] shrink-0" />
              <span>{t('Private Vault', 'Brankas Pribadi (Private Vault)')}</span>
            </h1>
            <p className="text-[11px] text-slate-400 truncate">
              {t('Protect and hide your selected videos and playlists', 'Lindungi dan sembunyikan video serta playlist pilihan Anda')}
            </p>
          </div>
        </div>

        {isUnlocked && (
          <button
            type="button"
            data-sfx="cancel"
            data-testid="vault_lock_now_btn"
            onClick={() => {
              lockVaultSession(false);
              setIsUnlocked(false);
              soundManager.playCancel();
              addToast(t('Private Vault locked.', 'Brankas Pribadi dikunci kembali.'), 'info');
            }}
            className="min-h-[38px] px-3 rounded-xl bg-rose-950/50 border border-rose-700/60 text-rose-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>{t('Lock', 'Kunci')}</span>
          </button>
        )}
      </div>

      {!currentUser ? (
        <div className="p-6 rounded-2xl bg-[#0e1526] border border-[#242e44] text-center space-y-3">
          <Lock className="w-8 h-8 text-[#38bdf8] mx-auto" />
          <h2 className="text-sm font-black text-white">{t('Sign In Required', 'Masuk Akun Diperlukan')}</h2>
          <p className="text-xs text-slate-400">
            {t(
              'Private Vault is tied to your account and protected by your App Lock PIN.',
              'Brankas Pribadi terikat pada akun Anda dan dilindungi oleh PIN Kunci Aplikasi.'
            )}
          </p>
          <button
            type="button"
            data-sfx="navigation"
            onClick={() => navigate('/login')}
            className="min-h-[44px] px-5 rounded-xl bg-[#2596be] text-white text-xs font-bold cursor-pointer"
          >
            {t('Sign In to Account', 'Masuk ke Akun')}
          </button>
        </div>
      ) : loading ? (
        <div className="p-6 rounded-2xl bg-[#0e1526] border border-[#242e44] text-center text-xs text-slate-400">
          {t('Checking App Lock status...', 'Memeriksa status Kunci Aplikasi...')}
        </div>
      ) : !hasPinConfigured ? (
        <div
          data-testid="vault_requires_app_lock_card"
          className="p-6 rounded-2xl bg-[#0e1526] border border-amber-500/40 space-y-3 text-center"
        >
          <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-400/40 text-amber-300 flex items-center justify-center mx-auto">
            <KeyRound className="w-6 h-6" />
          </div>
          <h2 className="text-sm font-black text-white">{t('Enable App Lock PIN First', 'Aktifkan PIN Kunci Aplikasi Terlebih Dahulu')}</h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            {t(
              'For consistent security, Private Vault shares your App Lock PIN — there is no separate PIN. Enable App Lock PIN in Account & Security Settings before opening the Vault.',
              'Demi keamanan yang konsisten, Brankas Pribadi menggunakan PIN Kunci Aplikasi yang sama — tidak ada PIN terpisah. Aktifkan App Lock PIN di Pengaturan Akun & Keamanan sebelum membuka Brankas.'
            )}
          </p>
          <button
            type="button"
            data-sfx="navigation"
            data-testid="vault_go_settings_pin_btn"
            onClick={() => navigate('/settings')}
            className="min-h-[44px] px-5 rounded-xl bg-gradient-to-r from-[#2596be] to-[#38bdf8] text-[#050811] text-xs font-black cursor-pointer"
          >
            {t('Set App Lock PIN in Settings', 'Atur App Lock PIN di Pengaturan')}
          </button>
        </div>
      ) : !isUnlocked ? (
        <form
          onSubmit={handleUnlockSubmit}
          data-testid="vault_pin_gate_form"
          className="p-5 rounded-2xl bg-[#0e1526] border border-[#242e44] space-y-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#2596be]/20 border border-[#38bdf8]/40 text-[#38bdf8] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-sm font-black text-white">{t('Enter App Lock PIN', 'Masukkan PIN Kunci Aplikasi')}</h2>
              <p className="text-[11px] text-slate-400">
                {t(
                  'Vault will automatically relock when you leave this page or switch apps.',
                  'Brankas akan otomatis dikunci ulang saat Anda meninggalkan halaman ini atau berpindah aplikasi.'
                )}
              </p>
            </div>
          </div>

          <input
            type="password"
            inputMode="numeric"
            value={pinInput}
            onChange={(e) => {
              setPinInput(e.target.value);
              setPinError('');
            }}
            data-testid="vault_pin_input"
            placeholder={t('Enter your App Lock PIN...', 'Masukkan PIN App Lock Anda...')}
            className="w-full min-h-[46px] rounded-xl bg-[#090d16] border border-[#242e44] focus:border-[#38bdf8] px-3.5 text-sm text-white outline-none tracking-widest"
          />

          {pinError && (
            <p className="text-xs font-bold text-rose-400" data-testid="vault_pin_error">
              {pinError}
            </p>
          )}

          <button
            type="submit"
            disabled={verifying || !pinInput.trim()}
            data-testid="vault_unlock_submit_btn"
            className="w-full min-h-[46px] rounded-xl bg-gradient-to-r from-[#2596be] to-[#38bdf8] disabled:opacity-40 text-[#050811] text-xs font-black inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Unlock className="w-4 h-4" />
            <span>{verifying ? t('Verifying...', 'Memverifikasi...') : t('Unlock Private Vault', 'Buka Brankas Pribadi')}</span>
          </button>
        </form>
      ) : (
        <div className="space-y-4" data-testid="vault_unlocked_panel">
          {/* Quick-Hide Toggle */}
          <div className="p-4 rounded-2xl bg-[#0e1526] border border-[#242e44] flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-xs font-black text-white flex items-center gap-1.5">
                {quickHide ? (
                  <EyeOff className="w-4 h-4 text-[#38bdf8]" />
                ) : (
                  <Eye className="w-4 h-4 text-slate-400" />
                )}
                <span>{t('Quick-Hide from All Feeds', 'Sembunyikan Cepat dari Semua Feed (Quick-Hide)')}</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                {quickHide
                  ? t(
                      'On: Vault items are hidden from Home, Search, History, Playlists, Subtitle Index & Miniplayer.',
                      'Aktif: Item di brankas tidak tampil di Beranda, Pencarian, Histori, Playlist, Indeks Subtitle, & Miniplayer.'
                    )
                  : t(
                      'Off: Items remain in this vault list but stay visible in main feeds.',
                      'Nonaktif: Item tetap tersimpan di daftar ini namun masih terlihat di feed utama.'
                    )}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={quickHide}
              data-testid="vault_quick_hide_toggle"
              onClick={async () => {
                const next = !quickHide;
                const doc = await setVaultQuickHide(next);
                setQuickHide(doc.quickHide);
                if (next) soundManager.playToggleOn();
                else soundManager.playToggleOff();
                addToast(
                  next ? t('Vault Quick-Hide enabled', 'Quick-Hide brankas aktif') : t('Vault Quick-Hide disabled', 'Quick-Hide brankas dimatikan'),
                  'info'
                );
              }}
              className={`w-12 h-6.5 rounded-full p-0.5 transition-colors flex items-center shrink-0 cursor-pointer ${
                quickHide ? 'bg-[#38bdf8]' : 'bg-slate-700'
              }`}
            >
              <span
                className={`w-5.5 h-5.5 rounded-full bg-white shadow transform transition-transform ${
                  quickHide ? 'translate-x-5' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>

          {/* Stored Videos in Vault */}
          <div className="p-4 rounded-2xl bg-[#0e1526] border border-[#242e44] space-y-2.5">
            <h2 className="text-xs font-black text-white flex items-center gap-2">
              <Film className="w-4 h-4 text-[#38bdf8]" />
              <span>{tf("hiddenVideos", "Video Tersembunyi ({vaultVideoIdsCount})", { vaultVideoIdsCount: vaultVideoIds.length })}</span>
            </h2>
            {resolvedVideos.length === 0 ? (
              <p className="text-xs text-slate-400">{t('No videos inside Private Vault yet.', 'Belum ada video di dalam Brankas Pribadi.')}</p>
            ) : (
              <div className="space-y-2">
                {resolvedVideos.map((v) => (
                  <div
                    key={v.id}
                    className="p-2.5 rounded-xl bg-[#090d16] border border-[#1f293d] flex items-center justify-between gap-2.5"
                  >
                    <button
                      type="button"
                      onClick={() => navigate(`/watch/${v.id}`)}
                      className="min-w-0 flex-1 text-left cursor-pointer"
                    >
                      <div className="text-xs font-bold text-white truncate">{v.title}</div>
                      <div className="text-[10px] text-slate-400 truncate">{v.channelName}</div>
                    </button>
                    <button
                      type="button"
                      data-sfx="cancel"
                      onClick={async () => {
                        await removeVideoFromVault(v.id);
                        soundManager.playCancel();
                        await loadVaultContents();
                        addToast(t('Video removed from Vault.', 'Video dikeluarkan dari Brankas.'), 'info');
                      }}
                      className="min-h-[34px] px-2.5 rounded-lg bg-rose-950/50 border border-rose-800/60 text-rose-200 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{t('Remove', 'Keluarkan')}</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Stored Playlists in Vault */}
          <div className="p-4 rounded-2xl bg-[#0e1526] border border-[#242e44] space-y-2.5">
            <h2 className="text-xs font-black text-white flex items-center gap-2">
              <ListVideo className="w-4 h-4 text-[#f472b6]" />
              <span>{tf("hiddenPlaylists", "Playlist Tersembunyi ({vaultPlaylistIdsCount})", { vaultPlaylistIdsCount: vaultPlaylistIds.length })}</span>
            </h2>
            {resolvedPlaylists.length === 0 ? (
              <p className="text-xs text-slate-400">{t('No playlists inside Private Vault yet.', 'Belum ada playlist di dalam Brankas Pribadi.')}</p>
            ) : (
              <div className="space-y-2">
                {resolvedPlaylists.map((p) => (
                  <div
                    key={p.id}
                    className="p-2.5 rounded-xl bg-[#090d16] border border-[#1f293d] flex items-center justify-between gap-2.5"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-white truncate">{p.title}</div>
                      <div className="text-[10px] text-slate-400">{p.itemCount} {t('videos', 'video')}</div>
                    </div>
                    <button
                      type="button"
                      data-sfx="cancel"
                      onClick={async () => {
                        await removePlaylistFromVault(p.id);
                        soundManager.playCancel();
                        await loadVaultContents();
                        addToast(t('Playlist removed from Vault.', 'Playlist dikeluarkan dari Brankas.'), 'info');
                      }}
                      className="min-h-[34px] px-2.5 rounded-lg bg-rose-950/50 border border-rose-800/60 text-rose-200 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{t('Remove', 'Keluarkan')}</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Picker to Add Items */}
          <div className="p-4 rounded-2xl bg-[#0e1526] border border-[#242e44] space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xs font-black text-white">{t('Add to Vault', 'Tambahkan ke Brankas')}</h2>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPickerTab('videos')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                    pickerTab === 'videos'
                      ? 'bg-[#2596be] text-white'
                      : 'bg-[#141b2c] text-slate-300'
                  }`}
                >
                  {t('Videos', 'Video')} ({candidateVideos.length})
                </button>
                <button
                  type="button"
                  onClick={() => setPickerTab('playlists')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                    pickerTab === 'playlists'
                      ? 'bg-[#2596be] text-white'
                      : 'bg-[#141b2c] text-slate-300'
                  }`}
                >
                  {t('Playlists', 'Playlist')} ({candidatePlaylists.length})
                </button>
              </div>
            </div>

            {pickerTab === 'videos' ? (
              <div className="space-y-2 max-h-64 overflow-y-auto no-scrollbar">
                {candidateVideos.length === 0 ? (
                  <p className="text-xs text-slate-400">{t('All videos are already in the Vault.', 'Semua video sudah berada di Brankas.')}</p>
                ) : (
                  candidateVideos.map((v) => (
                    <div
                      key={v.id}
                      className="p-2.5 rounded-xl bg-[#090d16] border border-[#1f293d] flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-slate-200 truncate">{v.title}</div>
                        <div className="text-[10px] text-slate-400 truncate">{v.channelName}</div>
                      </div>
                      <button
                        type="button"
                        data-sfx="confirm"
                        onClick={async () => {
                          await addVideoToVault(v.id);
                          soundManager.playConfirm();
                          await loadVaultContents();
                          addToast(t('Video added to Private Vault.', 'Video dimasukkan ke Brankas Pribadi.'), 'success');
                        }}
                        className="min-h-[34px] px-2.5 rounded-lg bg-[#2596be]/20 border border-[#38bdf8]/40 text-[#38bdf8] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer shrink-0"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{t('Save', 'Simpan')}</span>
                      </button>
                    </div>
                  ))
                )}
              </div>
            ) : (
              <div className="space-y-2 max-h-64 overflow-y-auto no-scrollbar">
                {candidatePlaylists.length === 0 ? (
                  <p className="text-xs text-slate-400">{t('No additional playlists available.', 'Tidak ada playlist tambahan tersedia.')}</p>
                ) : (
                  candidatePlaylists.map((p) => (
                    <div
                      key={p.id}
                      className="p-2.5 rounded-xl bg-[#090d16] border border-[#1f293d] flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-slate-200 truncate">{p.title}</div>
                        <div className="text-[10px] text-slate-400">{p.itemCount} {t('videos', 'video')}</div>
                      </div>
                      <button
                        type="button"
                        data-sfx="confirm"
                        onClick={async () => {
                          await addPlaylistToVault(p.id);
                          soundManager.playConfirm();
                          await loadVaultContents();
                          addToast(t('Playlist added to Private Vault.', 'Playlist dimasukkan ke Brankas Pribadi.'), 'success');
                        }}
                        className="min-h-[34px] px-2.5 rounded-lg bg-[#2596be]/20 border border-[#38bdf8]/40 text-[#38bdf8] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer shrink-0"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{t('Save', 'Simpan')}</span>
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
