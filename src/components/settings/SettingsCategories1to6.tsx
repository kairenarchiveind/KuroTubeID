import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  BarChart3,
  Camera,
  Copy,
  Download,
  Plus,
  QrCode,
  Search,
  Share2,
  Smartphone,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  AudioQualityMode,
  DEFAULT_MESSAGE_BLOCKLIST_KEYWORDS,
  FullUserSettingsState,
  NetworkQualityMode,
  validateNicknameText,
} from '../../config/settingsSchema';
import {
  clearAppCacheSpace,
  getDeviceStorageSummary,
  getNetworkEnvironmentInfo,
  resolveEffectivePlaybackQuality,
  updateSettingsGroup,
} from '../../services/settingsService';
import { authService, AuthUser, storageService } from '../../services';
import { idbGetAll } from '../../services/local/indexedDb';
import { getBlockedAndMutedUsers, unblockOrUnmuteUser } from '../../services/socialService';
import {
  aggregateWellbeingLogsForDays,
  getDateKey,
  getWellbeingDashboardSummary,
  WELLBEING_UPDATED_EVENT,
} from '../../services/wellbeingService';
import {
  formatSecondsCompact,
  getRealtimeTelemetrySnapshot,
  REALTIME_TELEMETRY_EVENT,
} from '../../services/realtimeTelemetryService';
import { PLAYBACK_UPDATED_EVENT } from '../../hooks/usePlaybackPosition';
import { Language, UserBlockDoc, WellbeingLogDoc } from '../../types';
import { renderQrSvgString } from '../../utils/qrSvg';
import { useToastStore } from '../../store/useToastStore';
import { tx, txf } from '../../i18n';
import { Button } from '../common/Button';
import { RadioGroup, Slider, Switch } from '../common/Controls';
import { Modal } from '../common/Overlays';
import {
  CompactListActionRow,
  CompactListToggleRow,
  formatBytesDisplay,
  SettingsCard,
  SettingsSectionGroup,
} from './SettingsRowPrimitive';
import {
  AntiHarassmentSubmenuModal,
  CertificationStatusModal,
  ChannelNotificationRulesModal,
  InteractionAudienceModalKey,
  OtherSettingsPickers,
  SimpleChoicePickerModal,
} from './SettingsExtrasModals';
import { getMfaCredentialDoc, verifyAppLockPin } from '../../services/securityService';
import {
  openDeviceNotificationSettings,
  readDevicePermissionsSnapshot,
  requestSingleDevicePermission,
} from '../../utils/devicePermissions';

interface CategoryPanelProps {
  categorySlug: string;
  settings: FullUserSettingsState;
  lang: Language;
  currentUser: AuthUser | null;
  highlightSettingId?: string | null;
  onUserUpdated?: (user: AuthUser | null) => void;
}

export const SettingsCategories1to6: React.FC<CategoryPanelProps> = ({
  categorySlug,
  settings,
  lang,
  currentUser,
  highlightSettingId,
  onUserUpdated,
}) => {
  const navigate = useNavigate();
  const addToast = useToastStore((s) => s.addToast);
  const t = (en: string, idText: string) => tx(lang, en, idText);

  // Category 1 states
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const cropCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [avatarModalOpen, setAvatarModalOpen] = useState(false);
  const [avatarCropSrc, setAvatarCropSrc] = useState<string | null>(null);
  const [avatarCropZoom, setAvatarCropZoom] = useState(1);
  const [avatarCropOffsetX, setAvatarCropOffsetX] = useState(0);
  const [avatarCropOffsetY, setAvatarCropOffsetY] = useState(0);
  const [avatarCropSaving, setAvatarCropSaving] = useState(false);
  const [nicknameModalOpen, setNicknameModalOpen] = useState(false);
  const [nicknameDraft, setNicknameDraft] = useState(settings['account-profile'].nickname);
  const [nicknameError, setNicknameError] = useState('');
  const [dobModalOpen, setDobModalOpen] = useState(false);
  const [dobDraft, setDobDraft] = useState(settings['account-profile'].dob);
  const [dobConfirmOpen, setDobConfirmOpen] = useState(false);
  const [bioModalOpen, setBioModalOpen] = useState(false);
  const [sigDraft, setSigDraft] = useState(settings['account-profile'].personalSignature);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [certModalOpen, setCertModalOpen] = useState(false);

  const uidText = currentUser?.id || 'guest_local';
  const qrPayload = `https://kurotube.app/#/@${currentUser?.username || uidText}`;
  const qrSvg = useMemo(() => renderQrSvgString(qrPayload, 4), [qrPayload]);

  // Category 2 states
  const [statRange, setStatRange] = useState<'day' | 'week' | 'month'>('week');
  const [rawWellbeingLogs, setRawWellbeingLogs] = useState<WellbeingLogDoc[]>([]);
  const [wellbeingStats, setWellbeingStats] = useState<{
    todayMinutes: number;
    weeklyTotalMinutes: number;
    dailyBars: Array<{ dateKey: string; label: string; minutes: number }>;
    topZones: Array<{ zone: string; minutes: number }>;
  }>({ todayMinutes: 0, weeklyTotalMinutes: 0, dailyBars: [], topZones: [] });
  const [telemetrySnap, setTelemetrySnap] = useState(() =>
    getRealtimeTelemetrySnapshot(currentUser?.id)
  );
  const [focusedBarIdx, setFocusedBarIdx] = useState<number | null>(null);
  const promptedTimeSensorsRef = useRef(false);

  // Category 3 states
  const [permTick, setPermTick] = useState(0);
  const [nativeNotifModalOpen, setNativeNotifModalOpen] = useState(false);
  const [securityOffConfirmOpen, setSecurityOffConfirmOpen] = useState(false);
  const [digestTimeModalOpen, setDigestTimeModalOpen] = useState(false);
  const [quietSoundsModalOpen, setQuietSoundsModalOpen] = useState(false);
  const [channelRulesModalOpen, setChannelRulesModalOpen] = useState(false);

  useEffect(() => {
    const bump = () => setPermTick((x) => x + 1);
    window.addEventListener('kurotube:android-permissions-updated', bump);
    window.addEventListener('focus', bump);
    return () => {
      window.removeEventListener('kurotube:android-permissions-updated', bump);
      window.removeEventListener('focus', bump);
    };
  }, []);

  // Category 4 states
  const [keywordsOpen, setKeywordsOpen] = useState(false);
  const [newKeyword, setNewKeyword] = useState('');
  const [blocklistOpen, setBlocklistOpen] = useState(false);
  const [blockedUsers, setBlockedUsers] = useState<UserBlockDoc[]>([]);
  const [blockSearch, setBlockSearch] = useState('');
  const [antiHarassmentOpen, setAntiHarassmentOpen] = useState(false);
  const [choiceModalKey, setChoiceModalKey] = useState<InteractionAudienceModalKey>(null);

  // Category 5 states
  const [clearStorageModalOpen, setClearStorageModalOpen] = useState(false);
  const [reclaimableBytes, setReclaimableBytes] = useState(0);
  const [watermarkModalOpen, setWatermarkModalOpen] = useState(false);
  const [imageQualityModalOpen, setImageQualityModalOpen] = useState(false);
  const [timerModalOpen, setTimerModalOpen] = useState(false);
  const [sleepReminderModalOpen, setSleepReminderModalOpen] = useState(false);

  // Shared inline feedback & Parental PIN gate
  const [inlineNotice, setInlineNotice] = useState<{ tone: 'success' | 'error' | 'info'; text: string } | null>(null);
  const [pinGateOpen, setPinGateOpen] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const pendingPinActionRef = useRef<(() => void) | null>(null);

  const pushNotice = (text: string, tone: 'success' | 'error' | 'info' = 'info') => {
    setInlineNotice({ tone, text });
    addToast(text, tone);
  };

  useEffect(() => {
    setInlineNotice(null);
  }, [categorySlug]);

  const runWithParentalPinCheck = async (action: () => void) => {
    if (!settings.advanced.parentalPinEnabled || !currentUser?.id) {
      action();
      return;
    }
    const mfa = await getMfaCredentialDoc(currentUser.id).catch(() => null);
    if (!mfa?.appLockEnabled) {
      action();
      return;
    }
    pendingPinActionRef.current = action;
    setPinInput('');
    setPinError('');
    setPinGateOpen(true);
  };

  const renderInlineBanner = () =>
    inlineNotice ? (
      <div
        data-testid="settings_inline_feedback"
        role={inlineNotice.tone === 'error' ? 'alert' : 'status'}
        className={`rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
          inlineNotice.tone === 'error'
            ? 'border-red-500/40 bg-red-500/15 text-red-200'
            : inlineNotice.tone === 'success'
              ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200'
              : 'border-[#38bdf8]/40 bg-[#2596be]/15 text-sky-200'
        }`}
      >
        {inlineNotice.text}
      </div>
    ) : null;

  useEffect(() => {
    setNicknameDraft(settings['account-profile'].nickname);
    setNicknameError('');
    setDobDraft(settings['account-profile'].dob);
    setSigDraft(settings['account-profile'].personalSignature);
  }, [
    settings['account-profile'].nickname,
    settings['account-profile'].dob,
    settings['account-profile'].personalSignature,
  ]);

  useEffect(() => {
    const refreshTimeManagement = () => {
      setTelemetrySnap(getRealtimeTelemetrySnapshot(currentUser?.id));
      void Promise.all([
        getWellbeingDashboardSummary(lang),
        currentUser?.id
          ? idbGetAll<WellbeingLogDoc>('wellbeing_logs')
              .then((all) => all.filter((l) => l.uid === currentUser.id))
              .catch(() => [] as WellbeingLogDoc[])
          : Promise.resolve([] as WellbeingLogDoc[]),
      ])
        .then(([res, logs]) => {
          setRawWellbeingLogs(logs);
          setWellbeingStats({
            todayMinutes: res.todayMinutes,
            weeklyTotalMinutes: res.weeklyTotalMinutes,
            dailyBars: res.dailyBars,
            topZones: res.topZones,
          });
        })
        .catch(() => {
          setRawWellbeingLogs([]);
          setWellbeingStats({ todayMinutes: 0, weeklyTotalMinutes: 0, dailyBars: [], topZones: [] });
        });
    };

    if (categorySlug === 'time-management') {
      if (!promptedTimeSensorsRef.current && typeof window !== 'undefined') {
        const bridge = window.AndroidPermission;
        if (bridge && typeof bridge.requestSensorsPermission === 'function') {
          const alreadyGranted =
            typeof bridge.hasSensorsPermission === 'function'
              ? Boolean(bridge.hasSensorsPermission())
              : false;
          if (!alreadyGranted) {
            promptedTimeSensorsRef.current = true;
            try {
              bridge.requestSensorsPermission();
            } catch {}
          }
        }
      }
      refreshTimeManagement();
      const onTelemetry = () => setTelemetrySnap(getRealtimeTelemetrySnapshot(currentUser?.id));
      const onDataUpdated = () => refreshTimeManagement();
      window.addEventListener(REALTIME_TELEMETRY_EVENT, onTelemetry);
      window.addEventListener(WELLBEING_UPDATED_EVENT, onDataUpdated);
      window.addEventListener(PLAYBACK_UPDATED_EVENT, onDataUpdated);
      window.addEventListener('kurotube:android-permissions-updated', onTelemetry);
      return () => {
        window.removeEventListener(REALTIME_TELEMETRY_EVENT, onTelemetry);
        window.removeEventListener(WELLBEING_UPDATED_EVENT, onDataUpdated);
        window.removeEventListener(PLAYBACK_UPDATED_EVENT, onDataUpdated);
        window.removeEventListener('kurotube:android-permissions-updated', onTelemetry);
      };
    } else {
      promptedTimeSensorsRef.current = false;
    }
    if (categorySlug === 'message-settings') {
      void getBlockedAndMutedUsers()
        .then((all) => setBlockedUsers(all.filter((b) => b.mode === 'block')))
        .catch(() => setBlockedUsers([]));
    } else if (categorySlug === 'other-settings') {
      void getDeviceStorageSummary()
        .then((s) => setReclaimableBytes(s.reclaimableCacheBytes))
        .catch(() => setReclaimableBytes(0));
    }
  }, [categorySlug, currentUser?.id, lang]);

  // Draw live square crop preview whenever crop params change
  useEffect(() => {
    if (!avatarCropSrc || !cropCanvasRef.current) return;
    const canvas = cropCanvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const img = new Image();
    img.onload = () => {
      const size = 240;
      canvas.width = size;
      canvas.height = size;
      ctx.clearRect(0, 0, size, size);
      const baseScale = Math.max(size / Math.max(1, img.width), size / Math.max(1, img.height));
      const scale = baseScale * avatarCropZoom;
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      const maxDx = Math.max(0, (drawW - size) / 2);
      const maxDy = Math.max(0, (drawH - size) / 2);
      const dx = (size - drawW) / 2 + (avatarCropOffsetX / 100) * maxDx;
      const dy = (size - drawH) / 2 + (avatarCropOffsetY / 100) * maxDy;
      ctx.drawImage(img, dx, dy, drawW, drawH);
    };
    img.src = avatarCropSrc;
  }, [avatarCropSrc, avatarCropZoom, avatarCropOffsetX, avatarCropOffsetY]);

  // =====================================================================
  // CATEGORY 1: ACCOUNT PROFILE (1_3e573acd.png top)
  // =====================================================================
  if (categorySlug === 'account-profile') {
    const profile = settings['account-profile'];
    const avatarSrc = profile.avatarUrl || currentUser?.avatarUrl || '';

    const genderLabel =
      profile.gender === 'male'
        ? t('Male', 'Pria')
        : profile.gender === 'female'
          ? t('Female', 'Wanita')
          : profile.gender === 'non_binary'
            ? t('Non-binary', 'Non-biner')
            : t('Prefer not to say', 'Tidak disebutkan');

    const certStatusLabel = currentUser?.isVerified
      ? t('Verified', 'Terverifikasi')
      : profile.creatorCertificationStatus === 'pending'
        ? t('In Review', 'Ditinjau')
        : t('Apply', 'Belum');

    const handleAvatarFile = async (file: File | undefined) => {
      if (!file) return;
      const allowedMimes = new Set(['image/jpeg', 'image/png', 'image/webp']);
      if (!allowedMimes.has(file.type)) {
        pushNotice(
          t('Please select a JPEG, PNG, or WebP image.', 'Pilih gambar berformat JPEG, PNG, atau WebP.'),
          'error'
        );
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        pushNotice(t('Max avatar size is 5 MB.', 'Ukuran maksimal avatar adalah 5 MB.'), 'error');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        setAvatarModalOpen(false);
        setAvatarCropSrc(String(reader.result || ''));
        setAvatarCropZoom(1);
        setAvatarCropOffsetX(0);
        setAvatarCropOffsetY(0);
      };
      reader.readAsDataURL(file);
    };

    const handleConfirmCroppedAvatar = async () => {
      if (!avatarCropSrc) return;
      setAvatarCropSaving(true);
      try {
        const img = await new Promise<HTMLImageElement>((resolve, reject) => {
          const el = new Image();
          el.onload = () => resolve(el);
          el.onerror = () => reject(new Error('Failed loading image'));
          el.src = avatarCropSrc;
        });
        const outCanvas = document.createElement('canvas');
        const outSize = 512;
        outCanvas.width = outSize;
        outCanvas.height = outSize;
        const ctx = outCanvas.getContext('2d');
        if (!ctx) throw new Error('Canvas unavailable');

        const baseScale = Math.max(outSize / Math.max(1, img.width), outSize / Math.max(1, img.height));
        const scale = baseScale * avatarCropZoom;
        const drawW = img.width * scale;
        const drawH = img.height * scale;
        const maxDx = Math.max(0, (drawW - outSize) / 2);
        const maxDy = Math.max(0, (drawH - outSize) / 2);
        const dx = (outSize - drawW) / 2 + (avatarCropOffsetX / 100) * maxDx;
        const dy = (outSize - drawH) / 2 + (avatarCropOffsetY / 100) * maxDy;
        ctx.drawImage(img, dx, dy, drawW, drawH);

        const blob = await new Promise<Blob>((resolve, reject) => {
          outCanvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Blob encode failed'))), 'image/jpeg', 0.88);
        });
        const fileForCompress = new File([blob], 'avatar.jpg', { type: 'image/jpeg' });
        const compressed = await storageService.compressImage(fileForCompress, 512, 512, 0.88);
        const dataUrl = await new Promise<string>((resolve) => {
          const r = new FileReader();
          r.onload = () => resolve(String(r.result || ''));
          r.readAsDataURL(compressed);
        });
        await updateSettingsGroup('account-profile', { avatarUrl: dataUrl }, { immediateFlush: true });
        if (currentUser) {
          const updated = await authService.updateProfile({ avatarUrl: dataUrl });
          onUserUpdated?.(updated);
        }
        setAvatarCropSrc(null);
        pushNotice(t('Avatar cropped and updated', 'Avatar dipotong & diperbarui'), 'success');
      } catch {
        pushNotice(t('Failed processing avatar image.', 'Gagal memproses gambar avatar.'), 'error');
      } finally {
        setAvatarCropSaving(false);
      }
    };

    const cooldownDaysLeft = (() => {
      if (!profile.nicknameLastChangedAt) return 0;
      const elapsedMs = Date.now() - Date.parse(profile.nicknameLastChangedAt);
      const sevenDays = 7 * 24 * 3600 * 1000;
      return elapsedMs < sevenDays ? Math.ceil((sevenDays - elapsedMs) / (24 * 3600 * 1000)) : 0;
    })();

    const saveNickname = async () => {
      setNicknameError('');
      const trimmed = nicknameDraft.trim();
      if (trimmed === profile.nickname) {
        setNicknameModalOpen(false);
        return;
      }
      if (cooldownDaysLeft > 0) {
        const msg = txf(lang, "youCanChangeYourNicknameAgain", "Anda dapat mengubah nama panggilan lagi dalam {cooldownDaysLeft} hari.", { cooldownDaysLeft });
        setNicknameError(msg);
        return;
      }
      const check = validateNicknameText(trimmed);
      if (!check.valid) {
        setNicknameError(
          check.error?.includes('2 to 24')
            ? t('Nickname must be 2–24 characters.', 'Nama panggilan harus 2–24 karakter.')
            : t('That nickname is reserved or disallowed.', 'Nama panggilan tersebut dilarang atau terpesan.')
        );
        return;
      }
      const existingUsers = await idbGetAll<{ id: string; displayName?: string }>('users').catch(() => []);
      const conflict = existingUsers.some(
        (u) => u.id !== currentUser?.id && (u.displayName || '').trim().toLowerCase() === trimmed.toLowerCase()
      );
      if (conflict) {
        setNicknameError(t('That nickname is already taken.', 'Nama panggilan tersebut sudah digunakan.'));
        return;
      }
      const res = await updateSettingsGroup(
        'account-profile',
        { nickname: trimmed, nicknameLastChangedAt: new Date().toISOString() },
        { immediateFlush: true }
      );
      if (!res.ok) {
        setNicknameError(res.error || t('Error', 'Kesalahan'));
        return;
      }
      if (currentUser) {
        const updated = await authService.updateProfile({ displayName: trimmed });
        onUserUpdated?.(updated);
      }
      setNicknameModalOpen(false);
      pushNotice(t('Nickname saved', 'Nama panggilan disimpan'), 'success');
    };

    const confirmSaveDob = async () => {
      const res = await updateSettingsGroup('account-profile', { dob: dobDraft }, { immediateFlush: true });
      setDobConfirmOpen(false);
      setDobModalOpen(false);
      if (!res.ok) {
        pushNotice(res.error || t('Invalid date', 'Tanggal tidak valid'), 'error');
        return;
      }
      if (currentUser && dobDraft) {
        const updated = await authService.updateProfile({ dob: dobDraft });
        onUserUpdated?.(updated);
      }
      pushNotice(t('Date of birth updated', 'Tanggal lahir diperbarui'), 'success');
    };

    return (
      <div className="space-y-4">
        {renderInlineBanner()}

        <input
          ref={avatarInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="sr-only"
          onChange={(e) => void handleAvatarFile(e.target.files?.[0])}
        />

        <SettingsSectionGroup>
          {/* S01-01 Avatar */}
          <CompactListActionRow
            testId="setting-S01-01"
            label={t('Avatar', 'Foto profil')}
            highlighted={highlightSettingId === 'S01-01'}
            onClick={() => setAvatarModalOpen(true)}
            trailing={
              <div className="w-11 h-11 rounded-full overflow-hidden border border-[#38bdf8]/50 bg-[#141824] flex items-center justify-center shrink-0">
                {avatarSrc ? (
                  <img src={avatarSrc} alt={t('Profile avatar', 'Foto profil')} className="w-full h-full object-cover" />
                ) : (
                  <Camera className="w-5 h-5 text-slate-400" aria-hidden="true" />
                )}
              </div>
            }
          />

          {/* S01-02 Nickname */}
          <CompactListActionRow
            testId="setting-S01-02"
            label={t('Nickname', 'Nama panggilan')}
            valueLabel={profile.nickname}
            highlighted={highlightSettingId === 'S01-02'}
            onClick={() => {
              setNicknameDraft(profile.nickname);
              setNicknameError('');
              setNicknameModalOpen(true);
            }}
          />

          {/* S01-03 Gender */}
          <CompactListActionRow
            testId="setting-S01-03"
            label={t('Gender', 'Jenis kelamin')}
            valueLabel={genderLabel}
            highlighted={highlightSettingId === 'S01-03'}
            onClick={() => setChoiceModalKey('gender')}
          />

          {/* S01-04 Date of Birth */}
          <CompactListActionRow
            testId="setting-S01-04"
            label={t('Date of Birth', 'Tanggal lahir')}
            valueLabel={profile.dob || t('Unset', 'Belum diatur')}
            highlighted={highlightSettingId === 'S01-04'}
            onClick={() => {
              setDobDraft(profile.dob);
              setDobModalOpen(true);
            }}
          />

          {/* S01-05 Personal Signature / Bio */}
          <CompactListActionRow
            testId="setting-S01-05"
            label={t('Bio', 'Bio')}
            valueLabel={profile.personalSignature || t('Add a short bio...', 'Tulis bio singkat...')}
            highlighted={highlightSettingId === 'S01-05'}
            onClick={() => {
              setSigDraft(profile.personalSignature);
              setBioModalOpen(true);
            }}
          />

          {/* S01-06 UID (Read-only + Copy) */}
          <CompactListActionRow
            testId="setting-S01-06"
            label="UID"
            hideChevron
            highlighted={highlightSettingId === 'S01-06'}
            trailing={<span className="text-xs font-mono text-[#38bdf8] truncate max-w-[180px]">{uidText}</span>}
            onClick={async () => {
              try {
                await navigator.clipboard?.writeText(uidText);
                pushNotice(t('UID copied', 'UID disalin'), 'success');
              } catch {
                pushNotice(`UID: ${uidText}`, 'info');
              }
            }}
          />

          {/* S01-07 QR Code Profile */}
          <CompactListActionRow
            testId="setting-S01-07"
            label={t('QR Code Profile', 'Kartu nama QR code')}
            highlighted={highlightSettingId === 'S01-07'}
            trailing={<QrCode className="w-5 h-5 text-slate-300" aria-hidden="true" />}
            onClick={() => setQrModalOpen(true)}
          />
        </SettingsSectionGroup>

        {/* KuroTube Certification (replaces third-party branding from screenshot) */}
        <SettingsSectionGroup>
          <CompactListActionRow
            testId="setting-account-certification"
            label={t('KuroTube Certification', 'Sertifikasi KuroTube')}
            valueLabel={certStatusLabel}
            onClick={() => setCertModalOpen(true)}
          />
        </SettingsSectionGroup>

        {/* Avatar Options Modal */}
        <Modal
          isOpen={avatarModalOpen}
          onClose={() => setAvatarModalOpen(false)}
          title={t('Profile Photo', 'Foto profil')}
        >
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-[#38bdf8]/60 bg-[#141824] flex items-center justify-center shrink-0">
                {avatarSrc ? (
                  <img src={avatarSrc} alt={t('Profile avatar', 'Foto profil')} className="w-full h-full object-cover" />
                ) : (
                  <Camera className="w-7 h-7 text-slate-400" aria-hidden="true" />
                )}
              </div>
              <p className="text-xs text-slate-400">
                {t(
                  'Upload a JPEG, PNG, or WebP photo (max 5 MB). You can crop it before saving.',
                  'Unggah foto JPEG, PNG, atau WebP (maks 5 MB). Anda dapat memotongnya sebelum disimpan.'
                )}
              </p>
            </div>
            <div className="flex flex-wrap justify-end gap-2">
              {avatarSrc && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={async () => {
                    await updateSettingsGroup('account-profile', { avatarUrl: '' }, { immediateFlush: true });
                    if (currentUser) {
                      const updated = await authService.updateProfile({ avatarUrl: '' });
                      onUserUpdated?.(updated);
                    }
                    setAvatarModalOpen(false);
                    pushNotice(t('Avatar removed', 'Avatar dihapus'), 'info');
                  }}
                >
                  <Trash2 className="w-4 h-4" />
                  {t('Remove', 'Hapus')}
                </Button>
              )}
              <Button
                variant="primary"
                size="md"
                testId="avatar_upload_button"
                onClick={() => avatarInputRef.current?.click()}
              >
                <Upload className="w-4 h-4" />
                {t('Choose Photo', 'Pilih Foto')}
              </Button>
            </div>
          </div>
        </Modal>

        {/* Nickname Modal */}
        <Modal
          isOpen={nicknameModalOpen}
          onClose={() => setNicknameModalOpen(false)}
          title={t('Nickname', 'Nama panggilan')}
          footer={
            <>
              <Button variant="ghost" onClick={() => setNicknameModalOpen(false)}>
                {t('Cancel', 'Batal')}
              </Button>
              <Button variant="primary" onClick={() => void saveNickname()}>
                {t('Save', 'Simpan')}
              </Button>
            </>
          }
        >
          <div className="space-y-3">
            {cooldownDaysLeft > 0 && (
              <p className="text-xs text-amber-300">
                {txf(lang, "cooldownNoteD", "Catatan jeda: {cooldownDaysLeft}h", { cooldownDaysLeft })}
              </p>
            )}
            <input
              type="text"
              maxLength={24}
              value={nicknameDraft}
              onChange={(e) => {
                setNicknameDraft(e.target.value);
                if (nicknameError) setNicknameError('');
              }}
              className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#141824] border border-[#242e44] text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
            />
            {nicknameError && (
              <p role="alert" className="text-xs text-red-300">
                {nicknameError}
              </p>
            )}
          </div>
        </Modal>

        {/* Gender Choice Modal */}
        <SimpleChoicePickerModal
          lang={lang}
          activeModal={choiceModalKey}
          onClose={() => setChoiceModalKey(null)}
          gender={profile.gender}
          msg={settings['message-settings']}
        />

        {/* DOB Modal */}
        <Modal
          isOpen={dobModalOpen}
          onClose={() => setDobModalOpen(false)}
          title={t('Date of Birth', 'Tanggal lahir')}
          footer={
            <>
              <Button variant="ghost" onClick={() => setDobModalOpen(false)}>
                {t('Cancel', 'Batal')}
              </Button>
              <Button variant="primary" onClick={() => setDobConfirmOpen(true)}>
                {t('Save', 'Simpan')}
              </Button>
            </>
          }
        >
          <div className="space-y-2">
            <p className="text-xs text-slate-400">
              {t('Used for age-restricted content verification.', 'Digunakan untuk verifikasi konten batas usia.')}
            </p>
            <input
              type="date"
              max={new Date().toISOString().slice(0, 10)}
              value={dobDraft}
              onChange={(e) => setDobDraft(e.target.value)}
              className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#141824] border border-[#242e44] text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
            />
          </div>
        </Modal>

        {/* Bio Modal */}
        <Modal
          isOpen={bioModalOpen}
          onClose={() => setBioModalOpen(false)}
          title={t('Bio', 'Bio')}
          footer={
            <>
              <Button variant="ghost" onClick={() => setBioModalOpen(false)}>
                {t('Cancel', 'Batal')}
              </Button>
              <Button
                variant="primary"
                onClick={async () => {
                  await updateSettingsGroup('account-profile', { personalSignature: sigDraft.trim() });
                  if (currentUser) {
                    const updated = await authService.updateProfile({ bio: sigDraft.trim() });
                    onUserUpdated?.(updated);
                  }
                  setBioModalOpen(false);
                  pushNotice(t('Bio saved', 'Bio disimpan'), 'success');
                }}
              >
                {t('Save', 'Simpan')}
              </Button>
            </>
          }
        >
          <div className="space-y-2">
            <div className="flex justify-end text-xs tabular-nums text-slate-400">{sigDraft.length}/120</div>
            <textarea
              rows={3}
              maxLength={120}
              value={sigDraft}
              onChange={(e) => setSigDraft(e.target.value)}
              placeholder={t('Write a short bio or anime quote...', 'Tulis bio singkat atau kutipan anime...')}
              className="w-full p-3 rounded-xl bg-[#141824] border border-[#242e44] text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
            />
          </div>
        </Modal>

        <Modal
          isOpen={dobConfirmOpen}
          onClose={() => setDobConfirmOpen(false)}
          title={t('Confirm Date of Birth', 'Konfirmasi Tanggal Lahir')}
          initialFocusSelector="[data-testid='dob-cancel-btn']"
          footer={
            <>
              <Button variant="ghost" testId="dob-cancel-btn" onClick={() => setDobConfirmOpen(false)}>
                {t('Cancel', 'Batal')}
              </Button>
              <Button variant="primary" onClick={() => void confirmSaveDob()}>
                {t('Confirm', 'Konfirmasi')}
              </Button>
            </>
          }
        >
          <p className="text-sm text-slate-300">
            {txf(lang, "saveDateOfBirthAs", "Simpan tanggal lahir menjadi \"{value1}\"?", { value1: tx(lang, dobDraft || 'Unset', dobDraft || 'Belum diatur') })}
          </p>
        </Modal>

        <Modal
          isOpen={qrModalOpen}
          onClose={() => setQrModalOpen(false)}
          title={t('QR Code Profile', 'Kartu nama QR code')}
        >
          <div className="flex flex-col items-center gap-4 text-center">
            <div
              className="w-56 h-56 rounded-2xl bg-white p-3 shadow-lg [&>svg]:w-full [&>svg]:h-full"
              aria-label={t('Profile QR Code', 'Kode QR Profil')}
              dangerouslySetInnerHTML={{ __html: qrSvg }}
            />
            <div>
              <div className="text-base font-bold text-white">{profile.nickname}</div>
              <div className="text-xs font-mono text-slate-400">UID: {uidText}</div>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={async () => {
                  await navigator.clipboard?.writeText(qrPayload).catch(() => {});
                  pushNotice(t('Profile link copied', 'Tautan profil disalin'), 'success');
                }}
              >
                <Copy className="w-4 h-4" />
                {t('Copy Link', 'Salin Tautan')}
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  const blob = new Blob([qrSvg], { type: 'image/svg+xml' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `kurotube-qr-${uidText}.svg`;
                  a.click();
                  URL.revokeObjectURL(url);
                }}
              >
                <Download className="w-4 h-4" />
                {t('Save QR', 'Simpan QR')}
              </Button>
              {typeof navigator !== 'undefined' && typeof navigator.share === 'function' && (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => void navigator.share({ title: profile.nickname, url: qrPayload }).catch(() => {})}
                >
                  <Share2 className="w-4 h-4" />
                  {t('Share', 'Bagikan')}
                </Button>
              )}
            </div>
          </div>
        </Modal>

        <CertificationStatusModal
          isOpen={certModalOpen}
          onClose={() => setCertModalOpen(false)}
          lang={lang}
          currentUser={currentUser}
          status={profile.creatorCertificationStatus}
          onNotice={pushNotice}
          onNavigateStudio={() => {
            setCertModalOpen(false);
            navigate('/studio');
          }}
        />

        {/* S01-01 Avatar Square Crop Modal */}
        <Modal
          isOpen={Boolean(avatarCropSrc)}
          onClose={() => setAvatarCropSrc(null)}
          title={t('Crop Profile Avatar', 'Potong Avatar Profil')}
          footer={
            <>
              <Button variant="ghost" onClick={() => setAvatarCropSrc(null)}>
                {t('Cancel', 'Batal')}
              </Button>
              <Button
                variant="primary"
                testId="avatar_crop_save_button"
                disabled={avatarCropSaving}
                onClick={() => void handleConfirmCroppedAvatar()}
              >
                {avatarCropSaving ? t('Saving...', 'Menyimpan...') : t('Save Avatar', 'Simpan Avatar')}
              </Button>
            </>
          }
        >
          <div className="space-y-4">
            <div className="flex justify-center">
              <div className="relative w-60 h-60 rounded-2xl overflow-hidden border-2 border-[#38bdf8]/60 bg-black">
                <canvas ref={cropCanvasRef} width={240} height={240} className="w-60 h-60 block" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2 rounded-full border-2 border-dashed border-white/70"
                />
              </div>
            </div>
            <Slider
              label={t('Zoom', 'Perbesaran')}
              min={100}
              max={300}
              step={10}
              value={Math.round(avatarCropZoom * 100)}
              valueText={`${avatarCropZoom.toFixed(1)}x`}
              onChange={(v) => setAvatarCropZoom(v / 100)}
            />
            <div className="grid grid-cols-2 gap-3">
              <Slider
                label={t('Horizontal', 'Horizontal')}
                min={-100}
                max={100}
                step={5}
                value={avatarCropOffsetX}
                valueText={`${avatarCropOffsetX}%`}
                onChange={setAvatarCropOffsetX}
              />
              <Slider
                label={t('Vertical', 'Vertikal')}
                min={-100}
                max={100}
                step={5}
                value={avatarCropOffsetY}
                valueText={`${avatarCropOffsetY}%`}
                onChange={setAvatarCropOffsetY}
              />
            </div>
          </div>
        </Modal>
      </div>
    );
  }

  // =====================================================================
  // CATEGORY 2: TIME MANAGEMENT (1_3e573acd.png bottom)
  // =====================================================================
  if (categorySlug === 'time-management') {
    const tm = settings['time-management'];
    const daysCount = statRange === 'day' ? 1 : statRange === 'month' ? 30 : 7;
    const rangeAgg = aggregateWellbeingLogsForDays(rawWellbeingLogs, daysCount, new Date(), lang);
    const logByDateSec = new Map(rawWellbeingLogs.map((l) => [l.dateKey, l.totalSec || 0]));

    const baseBars =
      statRange === 'week' && wellbeingStats.dailyBars.length > 0
        ? wellbeingStats.dailyBars
        : statRange === 'month'
          ? rangeAgg.dailyBars.slice(-14)
          : rangeAgg.dailyBars.slice(statRange === 'day' ? -1 : -7);

    const barsToRender = baseBars.map((bar) => {
      const dbSec = logByDateSec.get(bar.dateKey) || 0;
      const sensorScreenSec = telemetrySnap.dailyScreenSeconds[bar.dateKey] || 0;
      const sensorWatchSec = telemetrySnap.dailyWatchSeconds[bar.dateKey] || 0;
      const combinedSec = Math.max(dbSec, sensorWatchSec, sensorScreenSec);
      return {
        ...bar,
        seconds: combinedSec,
        minutes: Math.round(combinedSec / 60),
      };
    });

    const todayKey = getDateKey();
    const todayCombinedSec = Math.max(
      logByDateSec.get(todayKey) || 0,
      telemetrySnap.todayWatchSeconds,
      telemetrySnap.todayScreenSeconds
    );
    const todayLiveMinutes = Math.round(todayCombinedSec / 60);

    const weeklyAgg = aggregateWellbeingLogsForDays(rawWellbeingLogs, 7, new Date(), lang);
    const weeklyCombinedSec = weeklyAgg.dailyBars.reduce((acc, b) => {
      const dbSec = logByDateSec.get(b.dateKey) || 0;
      const sSec = telemetrySnap.dailyScreenSeconds[b.dateKey] || 0;
      const wSec = telemetrySnap.dailyWatchSeconds[b.dateKey] || 0;
      return acc + Math.max(dbSec, wSec, sSec);
    }, 0);
    const weeklyLiveMinutes = Math.round(weeklyCombinedSec / 60);

    const totalRangeSec = rangeAgg.dailyBars.reduce((acc, b) => {
      const dbSec = logByDateSec.get(b.dateKey) || 0;
      const sSec = telemetrySnap.dailyScreenSeconds[b.dateKey] || 0;
      const wSec = telemetrySnap.dailyWatchSeconds[b.dateKey] || 0;
      return acc + Math.max(dbSec, wSec, sSec);
    }, 0);
    const totalRangeMinutes = Math.round(totalRangeSec / 60);
    const avgMinutes = Math.round(totalRangeMinutes / Math.max(1, daysCount));
    const maxSec = Math.max(900, ...barsToRender.map((b) => b.seconds));
    const maxMin = Math.max(15, Math.ceil(maxSec / 60));
    const yTop = maxMin;
    const yMid = Math.round((maxMin * 2) / 3);
    const yLow = Math.round(maxMin / 3);

    const pad2 = (n: number) => String(Math.max(0, Math.floor(n))).padStart(2, '0');
    const startTimeVal = `${pad2(tm.bedtimeStartHour)}:${pad2(tm.bedtimeStartMinute || 0)}`;
    const endTimeVal = `${pad2(tm.bedtimeEndHour)}:${pad2(tm.bedtimeEndMinute || 0)}`;

    return (
      <div className="space-y-4">
        {renderInlineBanner()}

        {/* Watch time summary & bar chart (S02-01) */}
        <SettingsCard>
          <div data-testid="setting-S02-01" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-2 min-w-0">
                <BarChart3 className="w-5 h-5 text-[#38bdf8] shrink-0" aria-hidden="true" />
                <span className="text-sm sm:text-base font-bold text-slate-100">
                  {txf(lang, "avgMinDaily", "Rata-rata {avgMinutes} mnt setiap hari", { avgMinutes })}
                </span>
              </div>
              <div
                className="inline-flex items-center gap-1 rounded-xl border border-[#1e2638] bg-[#090d16] p-1 shrink-0"
                role="group"
                aria-label={t('Chart range', 'Rentang grafik')}
              >
                {(['day', 'week', 'month'] as const).map((r) => {
                  const active = statRange === r;
                  return (
                    <button
                      key={r}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setStatRange(r);
                        setFocusedBarIdx(null);
                      }}
                      className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${
                        active
                          ? 'bg-[#2596be] text-white shadow-sm'
                          : 'text-slate-400 hover:text-slate-100 hover:bg-[#141824]'
                      }`}
                    >
                      {r === 'day' ? t('Day', 'Hari') : r === 'week' ? t('Week', 'Minggu') : t('Month', 'Bulan')}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Real-Time Sensor Telemetry Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#090d16] border border-[#1a2234] text-[11px] text-slate-300">
              <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                {telemetrySnap.isUserActive ? t('Live Sensor Active', 'Sensor Layar Aktif') : t('Standby', 'Siaga')} • {telemetrySnap.fps} FPS
              </span>
              <span className="text-slate-400 tabular-nums">
                {t('Session', 'Sesi')}: {formatSecondsCompact(telemetrySnap.sessionSeconds, lang)} • {t('Watch', 'Tonton')}: {formatSecondsCompact(telemetrySnap.todayWatchSeconds, lang)}
              </span>
            </div>

            <div className="relative pt-2 pb-1">
              <div className="flex items-end gap-2">
                <div
                  className="flex-1 grid gap-1.5 items-end h-32 border-b border-[#242e44] relative"
                  style={{ gridTemplateColumns: `repeat(${Math.max(1, barsToRender.length)}, minmax(0, 1fr))` }}
                >
                  <div className="pointer-events-none absolute inset-x-0 top-0 border-t border-dashed border-[#1e2638]" />
                  <div className="pointer-events-none absolute inset-x-0 top-1/3 border-t border-dashed border-[#1e2638]" />
                  <div className="pointer-events-none absolute inset-x-0 top-2/3 border-t border-dashed border-[#1e2638]" />

                  {barsToRender.map((bar, idx) => {
                    const pct = bar.seconds > 0 ? Math.max(8, Math.round((bar.seconds / maxSec) * 100)) : 2;
                    return (
                      <button
                        key={bar.dateKey}
                        type="button"
                        onFocus={() => setFocusedBarIdx(idx)}
                        onClick={() => setFocusedBarIdx(idx)}
                        aria-label={`${bar.dateKey}: ${bar.minutes} ${t('minutes', 'menit')}`}
                        className="relative z-10 flex flex-col items-center justify-end h-full gap-1 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] rounded-lg"
                      >
                        {focusedBarIdx === idx && bar.seconds > 0 && (
                          <span className="text-[10px] text-[#38bdf8] tabular-nums">
                            {formatSecondsCompact(bar.seconds, lang)}
                          </span>
                        )}
                        <span
                          className={`w-full max-w-[24px] rounded-t-md transition-all duration-300 ${
                            bar.seconds > 0 ? 'bg-gradient-to-t from-[#2596be] to-[#38bdf8]' : 'bg-[#242e44]/60'
                          }`}
                          style={{ height: `${pct}%` }}
                        />
                      </button>
                    );
                  })}
                </div>
                <div className="flex flex-col justify-between h-32 text-[10px] text-slate-400 tabular-nums shrink-0 pl-1">
                  <span>{yTop} {t('min', 'mnt')}</span>
                  <span>{yMid} {t('min', 'mnt')}</span>
                  <span>{yLow} {t('min', 'mnt')}</span>
                </div>
              </div>
              <div
                className="grid gap-1.5 pt-1.5 pr-12"
                style={{ gridTemplateColumns: `repeat(${Math.max(1, barsToRender.length)}, minmax(0, 1fr))` }}
              >
                {barsToRender.map((bar) => (
                  <span key={`lbl-${bar.dateKey}`} className="text-[10px] text-slate-400 text-center truncate">
                    {bar.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="divide-y divide-[#1a2234] border-t border-[#1a2234]">
              <div className="flex items-center justify-between py-2.5 text-sm">
                <span className="text-slate-200 font-medium">{t('Today', 'Hari ini')}</span>
                <span className="text-slate-300 tabular-nums">
                  {todayCombinedSec > 0 && todayCombinedSec < 60
                    ? formatSecondsCompact(todayCombinedSec, lang)
                    : `${todayLiveMinutes} ${t('min', 'mnt')}`}
                </span>
              </div>
              <div className="flex items-center justify-between py-2.5 text-sm">
                <span className="text-slate-200 font-medium">{t('Last 7 days', '7 hari terakhir')}</span>
                <span className="text-slate-300 tabular-nums">
                  {weeklyCombinedSec > 0 && weeklyCombinedSec < 60
                    ? formatSecondsCompact(weeklyCombinedSec, lang)
                    : `${weeklyLiveMinutes} ${t('min', 'mnt')}`}
                </span>
              </div>
            </div>

            <table className="sr-only">
              <caption>{t('Watch time statistics', 'Statistik waktu tonton')}</caption>
              <thead>
                <tr>
                  <th>{t('Day', 'Hari')}</th>
                  <th>{t('Minutes', 'Menit')}</th>
                </tr>
              </thead>
              <tbody>
                {barsToRender.map((b) => (
                  <tr key={b.dateKey}>
                    <td>{b.dateKey}</td>
                    <td>{b.minutes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SettingsCard>

        {/* Pengingat / Reminders */}
        <SettingsSectionGroup title={t('Reminders', 'Pengingat')}>
          <CompactListToggleRow
            testId="setting-S02-02"
            label={t("Remind me when it's time to sleep", 'Ingatkan jika saatnya tidur')}
            subtitle={tm.bedtimeReminderEnabled ? `${startTimeVal} – ${endTimeVal}` : t('Off', 'Nonaktif')}
            checked={tm.bedtimeReminderEnabled}
            highlighted={highlightSettingId === 'S02-02'}
            onChange={(bedtimeReminderEnabled) => {
              if (!bedtimeReminderEnabled) {
                void runWithParentalPinCheck(() => {
                  void updateSettingsGroup('time-management', { bedtimeReminderEnabled: false });
                  void updateSettingsGroup('other-settings', { sleepReminderOption: 'disabled' });
                });
                return;
              }
              const hourMap: Record<number, '21:00' | '22:00' | '23:00' | '00:00'> = {
                21: '21:00',
                22: '22:00',
                23: '23:00',
                0: '00:00',
              };
              const mapped = hourMap[tm.bedtimeStartHour] || '22:00';
              void updateSettingsGroup('time-management', { bedtimeReminderEnabled });
              void updateSettingsGroup('other-settings', { sleepReminderOption: mapped });
            }}
          />
          {tm.bedtimeReminderEnabled && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 bg-[#090d16]">
              <label className="text-xs text-slate-300 space-y-1">
                <span>{t('Start Time (HH:MM)', 'Waktu Mulai (JJ:MM)')}</span>
                <input
                  type="time"
                  data-testid="bedtime-start-input"
                  value={startTimeVal}
                  onChange={(e) => {
                    const [hh, mm] = (e.target.value || '22:00').split(':').map(Number);
                    if (Number.isFinite(hh) && Number.isFinite(mm)) {
                      const clampedHh = Math.max(0, Math.min(23, hh));
                      const hourMap: Record<number, '21:00' | '22:00' | '23:00' | '00:00'> = {
                        21: '21:00',
                        22: '22:00',
                        23: '23:00',
                        0: '00:00',
                      };
                      void updateSettingsGroup('time-management', {
                        bedtimeStartHour: clampedHh,
                        bedtimeStartMinute: Math.max(0, Math.min(59, mm)),
                      });
                      if (hourMap[clampedHh]) {
                        void updateSettingsGroup('other-settings', { sleepReminderOption: hourMap[clampedHh] });
                      }
                    }
                  }}
                  className="w-full min-h-[44px] px-3 rounded-xl bg-[#0e121a] border border-[#242e44] text-white"
                />
              </label>
              <label className="text-xs text-slate-300 space-y-1">
                <span>{t('End Time (HH:MM)', 'Waktu Selesai (JJ:MM)')}</span>
                <input
                  type="time"
                  data-testid="bedtime-end-input"
                  value={endTimeVal}
                  onChange={(e) => {
                    const [hh, mm] = (e.target.value || '06:00').split(':').map(Number);
                    if (Number.isFinite(hh) && Number.isFinite(mm)) {
                      void updateSettingsGroup('time-management', {
                        bedtimeEndHour: Math.max(0, Math.min(23, hh)),
                        bedtimeEndMinute: Math.max(0, Math.min(59, mm)),
                      });
                    }
                  }}
                  className="w-full min-h-[44px] px-3 rounded-xl bg-[#0e121a] border border-[#242e44] text-white"
                />
              </label>
            </div>
          )}

          <CompactListToggleRow
            testId="setting-S02-03"
            label={t('Remind me to take a break', 'Ingatkan untuk stop menonton')}
            subtitle={
              tm.breakReminderEnabled
                ? txf(lang, "everyMin", "Setiap {breakIntervalMinutes} mnt", { breakIntervalMinutes: tm.breakIntervalMinutes })
                : t('Off', 'Nonaktif')
            }
            checked={tm.breakReminderEnabled}
            highlighted={highlightSettingId === 'S02-03'}
            onChange={(breakReminderEnabled) => {
              if (!breakReminderEnabled) {
                void runWithParentalPinCheck(() => {
                  void updateSettingsGroup('time-management', { breakReminderEnabled: false });
                });
                return;
              }
              void updateSettingsGroup('time-management', { breakReminderEnabled });
            }}
          />
          {tm.breakReminderEnabled && (
            <div className="flex flex-wrap gap-2 p-3.5 bg-[#090d16]">
              {[15, 30, 45, 60, 90].map((mins) => (
                <Button
                  key={mins}
                  size="sm"
                  variant={tm.breakIntervalMinutes === mins ? 'primary' : 'secondary'}
                  onClick={() => {
                    if (mins > tm.breakIntervalMinutes) {
                      void runWithParentalPinCheck(() => {
                        void updateSettingsGroup('time-management', { breakIntervalMinutes: mins });
                      });
                      return;
                    }
                    void updateSettingsGroup('time-management', { breakIntervalMinutes: mins });
                  }}
                >
                  {mins} {t('min', 'mnt')}
                </Button>
              ))}
            </div>
          )}
        </SettingsSectionGroup>

        {/* Batas harian / Daily limit */}
        <SettingsSectionGroup title={t('Daily limit', 'Batas harian')}>
          <CompactListToggleRow
            testId="setting-S02-04"
            label={t('Shorts feed limit', 'Batas feed Shorts')}
            subtitle={t(
              'Set how long you can scroll the Shorts video feed each day',
              'Tetapkan berapa lama Anda dapat men-scroll video Shorts setiap hari'
            )}
            checked={tm.shortsFeedLimitEnabled}
            highlighted={highlightSettingId === 'S02-04'}
            onChange={(shortsFeedLimitEnabled) => {
              if (!shortsFeedLimitEnabled) {
                void runWithParentalPinCheck(() => {
                  void updateSettingsGroup('time-management', { shortsFeedLimitEnabled: false });
                });
                return;
              }
              void updateSettingsGroup('time-management', { shortsFeedLimitEnabled });
            }}
          />
          {tm.shortsFeedLimitEnabled && (
            <div className="flex flex-wrap items-center gap-2 p-3.5 bg-[#090d16]">
              {[15, 30, 60].map((mins) => (
                <Button
                  key={mins}
                  size="sm"
                  variant={tm.shortsFeedLimitMinutes === mins ? 'primary' : 'secondary'}
                  onClick={() => {
                    if (mins > tm.shortsFeedLimitMinutes) {
                      void runWithParentalPinCheck(() => {
                        void updateSettingsGroup('time-management', { shortsFeedLimitMinutes: mins });
                      });
                      return;
                    }
                    void updateSettingsGroup('time-management', { shortsFeedLimitMinutes: mins });
                  }}
                >
                  {mins} {t('min/day', 'mnt/hari')}
                </Button>
              ))}
              <label className="text-xs text-slate-300 flex items-center gap-1.5">
                <span>{t('Custom:', 'Kustom:')}</span>
                <input
                  type="number"
                  min={5}
                  max={360}
                  value={tm.shortsFeedLimitMinutes}
                  onChange={(e) => {
                    const nextVal = Math.max(5, Math.min(360, Number(e.target.value) || 30));
                    if (nextVal > tm.shortsFeedLimitMinutes) {
                      void runWithParentalPinCheck(() => {
                        void updateSettingsGroup('time-management', { shortsFeedLimitMinutes: nextVal });
                      });
                      return;
                    }
                    void updateSettingsGroup('time-management', { shortsFeedLimitMinutes: nextVal });
                  }}
                  className="w-20 min-h-[44px] px-2.5 rounded-xl bg-[#0e121a] border border-[#242e44] text-white"
                />
              </label>
            </div>
          )}
        </SettingsSectionGroup>

        <Modal
          isOpen={pinGateOpen}
          onClose={() => {
            setPinGateOpen(false);
            pendingPinActionRef.current = null;
          }}
          title={t('Enter Parental / App Lock PIN', 'Masukkan PIN Kontrol Orang Tua')}
        >
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setPinError('');
              const ok = await verifyAppLockPin(pinInput.trim());
              if (!ok) {
                setPinError(t('Incorrect PIN.', 'PIN tidak sesuai.'));
                return;
              }
              const act = pendingPinActionRef.current;
              pendingPinActionRef.current = null;
              setPinGateOpen(false);
              act?.();
            }}
            className="space-y-3"
          >
            <p className="text-xs text-slate-400">
              {t(
                'Parental PIN protection is enabled. Enter your PIN to reduce or disable time limits.',
                'Kunci PIN orang tua aktif. Masukkan PIN untuk melonggarkan atau mematikan batas waktu.'
              )}
            </p>
            <input
              type="password"
              inputMode="numeric"
              maxLength={8}
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value.replace(/\D/g, '').slice(0, 8))}
              placeholder={t('4–8 digit PIN', 'PIN 4–8 digit')}
              className="w-full min-h-[44px] px-3 rounded-xl bg-[#0e121a] border border-[#242e44] text-sm text-white text-center tracking-widest"
            />
            {pinError && (
              <p role="alert" className="text-xs text-red-300">
                {pinError}
              </p>
            )}
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setPinGateOpen(false);
                  pendingPinActionRef.current = null;
                }}
              >
                {t('Cancel', 'Batal')}
              </Button>
              <Button type="submit" variant="primary">
                {t('Verify', 'Verifikasi')}
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    );
  }

  // =====================================================================
  // CATEGORY 3: NOTIFICATION (2_b6ef3de0.png — exact sections + S03-01..24)
  // =====================================================================
  if (categorySlug === 'notification') {
    const notif = settings.notification;
    void permTick;
    const permSnap = readDevicePermissionsSnapshot();
    const notifPerm = permSnap.notifications;

    const handleOpenDeviceNotificationSettings = () => {
      if (permSnap.isAndroidNative) {
        if (notifPerm !== 'granted') {
          void requestSingleDevicePermission('notifications');
          return;
        }
        if (openDeviceNotificationSettings()) {
          return;
        }
      }
      setNativeNotifModalOpen(true);
    };

    return (
      <div className="space-y-4">
        {renderInlineBanner()}

        {/* Master Switch + Do Not Disturb */}
        <SettingsSectionGroup>
          <CompactListActionRow
            testId="setting-S03-01"
            label={t('Master switch for receiving notifications', 'Sakelar utama notifikasi')}
            subtitle={t(
              "Please modify notification settings for KuroTube in your device's Settings - Notifications",
              'Ubah izin notifikasi KuroTube di Pengaturan Perangkat - Notifikasi'
            )}
            badge={
              notifPerm === 'granted'
                ? t('Enabled', 'Aktif')
                : notifPerm === 'denied'
                  ? t('Blocked', 'Diblokir')
                  : t('Device Settings', 'Perangkat')
            }
            highlighted={highlightSettingId === 'S03-01'}
            onClick={handleOpenDeviceNotificationSettings}
          />
          <CompactListToggleRow
            testId="setting-S03-02"
            label={t('Do Not Disturb', 'Jangan Ganggu')}
            subtitle={t(
              'When enabled, no push notifications will be received during Do Not Disturb hours',
              'Saat aktif, notifikasi push disenyapkan selama jam Jangan Ganggu'
            )}
            checked={notif.doNotDisturb}
            highlighted={highlightSettingId === 'S03-02'}
            onChange={(doNotDisturb) => void updateSettingsGroup('notification', { doNotDisturb })}
          />
        </SettingsSectionGroup>

        {/* Interaction Notification (Like / Comment / @) */}
        <SettingsSectionGroup title={t('Interaction Notification', 'Notifikasi Interaksi')}>
          <div id="row-setting-S03-03" data-testid="setting-S03-03" className="divide-y divide-[#1a2234]">
            <CompactListToggleRow
              testId="setting-S03-like"
              label={t('Like', 'Suka')}
              checked={notif.interactionLike}
              highlighted={highlightSettingId === 'S03-03'}
              onChange={(interactionLike) =>
                void updateSettingsGroup('notification', {
                  interactionLike,
                  interactionNotification: interactionLike || notif.interactionComment || notif.interactionMention,
                })
              }
            />
            <CompactListToggleRow
              testId="setting-S03-comment"
              label={t('Comment', 'Komentar')}
              checked={notif.interactionComment}
              onChange={(interactionComment) =>
                void updateSettingsGroup('notification', {
                  interactionComment,
                  interactionNotification: notif.interactionLike || interactionComment || notif.interactionMention,
                })
              }
            />
            <CompactListToggleRow
              testId="setting-S03-at"
              label="@"
              checked={notif.interactionMention}
              onChange={(interactionMention) =>
                void updateSettingsGroup('notification', {
                  interactionMention,
                  interactionNotification: notif.interactionLike || notif.interactionComment || interactionMention,
                })
              }
            />
          </div>
        </SettingsSectionGroup>

        {/* Private message notifications */}
        <SettingsSectionGroup title={t('Private message notifications', 'Notifikasi pesan pribadi')}>
          <CompactListToggleRow
            testId="setting-S03-chat-messages"
            label={t('Chat messages', 'Pesan obrolan')}
            checked={settings['message-settings'].messageNotifications}
            onChange={(messageNotifications) =>
              void updateSettingsGroup('message-settings', { messageNotifications })
            }
          />
        </SettingsSectionGroup>

        {/* Following notifications */}
        <SettingsSectionGroup title={t('Following notifications', 'Notifikasi mengikuti')}>
          <CompactListToggleRow
            testId="setting-S03-followed-creators"
            label={t('Update reminders for followed creators', 'Pengingat pembaruan kreator yang diikuti')}
            checked={notif.followedCreatorsUpdates}
            onChange={(followedCreatorsUpdates) =>
              void updateSettingsGroup('notification', { followedCreatorsUpdates })
            }
          />
        </SettingsSectionGroup>

        {/* Content Recommendation */}
        <SettingsSectionGroup title={t('Content Recommendation', 'Rekomendasi Konten')}>
          <CompactListToggleRow
            testId="setting-S03-interesting-content"
            label={t('Recommend potentially interesting content', 'Rekomendasikan konten yang mungkin menarik')}
            checked={notif.potentiallyInterestingContent}
            onChange={(potentiallyInterestingContent) =>
              void updateSettingsGroup('notification', { potentiallyInterestingContent })
            }
          />
        </SettingsSectionGroup>

        {/* Subscription/reservation notifications */}
        <SettingsSectionGroup title={t('Subscription/reservation notifications', 'Notifikasi langganan & reservasi')}>
          <CompactListToggleRow
            testId="setting-S03-06"
            label={t('Anime/drama update reminders', 'Pengingat pembaruan anime/drama')}
            checked={notif.animeDramaUpdates}
            highlighted={highlightSettingId === 'S03-06'}
            onChange={(animeDramaUpdates) => void updateSettingsGroup('notification', { animeDramaUpdates })}
          />
          <CompactListToggleRow
            testId="setting-S03-07"
            label={t('Series update reminders', 'Pengingat pembaruan serial')}
            checked={notif.seriesUpdates}
            highlighted={highlightSettingId === 'S03-07'}
            onChange={(seriesUpdates) => void updateSettingsGroup('notification', { seriesUpdates })}
          />
          <CompactListToggleRow
            testId="setting-S03-08"
            label={t('Search content update reminder', 'Pengingat pembaruan konten pencarian')}
            checked={notif.searchContentUpdates}
            highlighted={highlightSettingId === 'S03-08'}
            onChange={(searchContentUpdates) =>
              void updateSettingsGroup('notification', { searchContentUpdates })
            }
          />
          <CompactListToggleRow
            testId="setting-S03-09"
            label={t('Other subscription/scheduled reminders', 'Pengingat langganan & jadwal lainnya')}
            checked={notif.otherSubscriptionReminders}
            highlighted={highlightSettingId === 'S03-09'}
            onChange={(otherSubscriptionReminders) =>
              void updateSettingsGroup('notification', { otherSubscriptionReminders })
            }
          />
        </SettingsSectionGroup>

        {/* Scheduled digest, Quiet Sounds, Now Playing */}
        <SettingsSectionGroup>
          <CompactListToggleRow
            testId="setting-S03-04"
            label={t('Scheduled digest', 'Ringkasan terjadwal')}
            subtitle={txf(lang, "getAllYourNotificationsAsA", "Terima ringkasan notifikasi harian pukul {value1}. Ketuk untuk ubah waktu.", { value1: notif.scheduledDigestTime || '19:00' })}
            checked={notif.scheduledDigest}
            highlighted={highlightSettingId === 'S03-04'}
            onLabelClick={() => setDigestTimeModalOpen(true)}
            onChange={(scheduledDigest) => void updateSettingsGroup('notification', { scheduledDigest })}
          />
          <CompactListToggleRow
            testId="setting-S03-18"
            label={t('Disable sounds & vibrations', 'Nonaktifkan suara & getar')}
            subtitle={txf(lang, "silenceNotificationsDuringTapToCustomize", "Senyapkan notifikasi selama {value1} – {value2}. Ketuk untuk ubah waktu.", { value1: notif.quietSoundsStart || '22:00', value2: notif.quietSoundsEnd || '07:00' })}
            checked={notif.disableSoundsAndVibrations}
            highlighted={highlightSettingId === 'S03-18'}
            onLabelClick={() => setQuietSoundsModalOpen(true)}
            onChange={(disableSoundsAndVibrations) =>
              void updateSettingsGroup('notification', { disableSoundsAndVibrations })
            }
          />
          <CompactListToggleRow
            testId="setting-S03-19"
            label={t('Now playing', 'Sedang diputar')}
            subtitle={t(
              'Display quick media playback status in the notification bar.',
              'Tampilkan kontrol pemutaran media di bilah notifikasi.'
            )}
            checked={notif.nowPlaying}
            highlighted={highlightSettingId === 'S03-19'}
            onChange={(nowPlaying) => void updateSettingsGroup('notification', { nowPlaying })}
          />
        </SettingsSectionGroup>

        {/* Updates */}
        <SettingsSectionGroup title={t('Updates', 'Pembaruan')}>
          <CompactListToggleRow
            testId="setting-S03-05"
            label={t('Subscriptions', 'Langganan')}
            subtitle={t(
              "Notify me about activity from the channels I'm subscribed to",
              'Beri tahu saya tentang aktivitas dari channel yang saya ikuti'
            )}
            checked={notif.subscriptions}
            highlighted={highlightSettingId === 'S03-05'}
            onChange={(subscriptions) => void updateSettingsGroup('notification', { subscriptions })}
          />
          <CompactListActionRow
            testId="setting-S03-channel-settings"
            label={t('Channel settings', 'Pengaturan channel')}
            subtitle={t(
              'Tap here to manage notification settings for each subscribed channel',
              'Ketuk di sini untuk mengatur notifikasi per channel yang diikuti'
            )}
            onClick={() => setChannelRulesModalOpen(true)}
          />
        </SettingsSectionGroup>

        {/* Your channel */}
        <SettingsSectionGroup title={t('Your channel', 'Channel Anda')}>
          <CompactListToggleRow
            testId="setting-S03-12"
            label={t('Activity on my channel', 'Aktivitas di channel saya')}
            subtitle={t(
              'Notify me about comments and other activity on my channel or videos',
              'Beri tahu tentang komentar dan aktivitas di channel atau video saya'
            )}
            checked={notif.activityOnMyChannel}
            highlighted={highlightSettingId === 'S03-12'}
            onChange={(activityOnMyChannel) =>
              void updateSettingsGroup('notification', { activityOnMyChannel })
            }
          />
          <CompactListToggleRow
            testId="setting-S03-20"
            label={t('Others reusing my content', 'Orang lain menggunakan konten saya')}
            subtitle={t(
              'Notify me when others share, remix, or respond to my content on their channels',
              'Beri tahu saat kreator lain membagikan atau merespons konten saya'
            )}
            checked={notif.othersReusingMyContent}
            highlighted={highlightSettingId === 'S03-20'}
            onChange={(othersReusingMyContent) =>
              void updateSettingsGroup('notification', { othersReusingMyContent })
            }
          />
          <CompactListToggleRow
            testId="setting-S03-new-badges"
            label={t('New badges', 'Lencana baru')}
            subtitle={t('Notify me when I receive a new badge', 'Beri tahu saya saat menerima lencana baru')}
            checked={notif.newBadgesNotification}
            onChange={(newBadgesNotification) =>
              void updateSettingsGroup('notification', { newBadgesNotification })
            }
          />
        </SettingsSectionGroup>

        {/* Social */}
        <SettingsSectionGroup title={t('Social', 'Sosial')}>
          <CompactListToggleRow
            testId="setting-S03-13"
            label={t('Activity on my comments', 'Aktivitas pada komentar saya')}
            subtitle={t(
              'Notify me about replies, likes, and other activity on my comments, and activity on my posts on other channels',
              'Beri tahu tentang balasan, suka, dan aktivitas pada komentar saya'
            )}
            checked={notif.activityOnMyComments}
            highlighted={highlightSettingId === 'S03-13'}
            onChange={(activityOnMyComments) =>
              void updateSettingsGroup('notification', { activityOnMyComments })
            }
          />
          <CompactListToggleRow
            testId="setting-S03-15"
            label={t('Mentions', 'Sebutan (@)')}
            subtitle={t('Notify me when others mention my channel', 'Beri tahu saya saat orang lain menyebut channel saya')}
            checked={notif.mentions}
            highlighted={highlightSettingId === 'S03-15'}
            onChange={(mentions) => void updateSettingsGroup('notification', { mentions })}
          />
        </SettingsSectionGroup>

        {/* Recommendations for you */}
        <SettingsSectionGroup title={t('Recommendations for you', 'Rekomendasi untuk Anda')}>
          <CompactListToggleRow
            testId="setting-S03-11"
            label={t('Recommended ways to create', 'Saran cara berkreasi')}
            subtitle={t(
              'Notify me with recommended trends and ways to create',
              'Beri tahu tentang tren dan ide konten baru untuk dibuat'
            )}
            checked={notif.recommendedWaysToCreate}
            highlighted={highlightSettingId === 'S03-11'}
            onChange={(recommendedWaysToCreate) =>
              void updateSettingsGroup('notification', { recommendedWaysToCreate })
            }
          />
          <CompactListToggleRow
            testId="setting-S03-10"
            label={t('Recommended videos', 'Video rekomendasi')}
            subtitle={t(
              'Notify me of videos I might like based on what I watch',
              'Beri tahu tentang video yang sesuai minat tontonan saya'
            )}
            checked={notif.recommendedVideos}
            highlighted={highlightSettingId === 'S03-10'}
            onChange={(recommendedVideos) => void updateSettingsGroup('notification', { recommendedVideos })}
          />
          <CompactListToggleRow
            testId="setting-S03-post-suggestions"
            label={t('Post suggestions', 'Saran postingan')}
            subtitle={t('Notify me of suggested posts for my channel', 'Beri tahu tentang saran postingan untuk channel saya')}
            checked={notif.postSuggestions}
            onChange={(postSuggestions) => void updateSettingsGroup('notification', { postSuggestions })}
          />
          <CompactListToggleRow
            testId="setting-S03-17"
            label={t('Watch on TV', 'Tonton di TV')}
            subtitle={t('Suggest videos I might like to watch on TV.', 'Sarankan video yang cocok ditonton di layar TV.')}
            checked={notif.watchOnTv}
            highlighted={highlightSettingId === 'S03-17'}
            onChange={(watchOnTv) => void updateSettingsGroup('notification', { watchOnTv })}
          />
        </SettingsSectionGroup>

        {/* Promotions */}
        <SettingsSectionGroup title={t('Promotions', 'Promosi')}>
          <CompactListToggleRow
            testId="setting-S03-16"
            label={t('Product updates', 'Pembaruan produk')}
            subtitle={t(
              'Notify me of new product updates and announcements',
              'Beri tahu tentang pembaruan fitur dan pengumuman KuroTube'
            )}
            checked={notif.productUpdates}
            highlighted={highlightSettingId === 'S03-16'}
            onChange={(productUpdates) => void updateSettingsGroup('notification', { productUpdates })}
          />
          <CompactListToggleRow
            testId="setting-S03-14"
            label={t('Promotional content and offerings', 'Konten promosi dan penawaran')}
            subtitle={t(
              'Notify me of promotional content and offerings, like members-only perks',
              'Beri tahu tentang penawaran dan keuntungan khusus anggota'
            )}
            checked={notif.promotionalContentAndOffers}
            highlighted={highlightSettingId === 'S03-14'}
            onChange={(promotionalContentAndOffers) =>
              void updateSettingsGroup('notification', { promotionalContentAndOffers })
            }
          />
        </SettingsSectionGroup>

        {/* Creator Assistant */}
        <SettingsSectionGroup title={t('Creator Assistant', 'Asisten Kreator')}>
          <CompactListToggleRow
            testId="setting-S03-21"
            label={t('Upload Service Notification', 'Notifikasi Layanan Unggahan')}
            checked={notif.uploadServiceNotifications}
            highlighted={highlightSettingId === 'S03-21'}
            onChange={(uploadServiceNotifications) =>
              void updateSettingsGroup('notification', { uploadServiceNotifications })
            }
          />
        </SettingsSectionGroup>

        {/* Service notifications */}
        <SettingsSectionGroup title={t('Service notifications', 'Notifikasi layanan')}>
          <CompactListToggleRow
            testId="setting-S03-22"
            label={t('Value-added service notifications', 'Notifikasi layanan nilai tambah')}
            checked={notif.valueAddedServiceNotifications}
            highlighted={highlightSettingId === 'S03-22'}
            onChange={(valueAddedServiceNotifications) =>
              void updateSettingsGroup('notification', { valueAddedServiceNotifications })
            }
          />
        </SettingsSectionGroup>

        {/* Other Notifications */}
        <SettingsSectionGroup title={t('Other Notifications', 'Notifikasi Lainnya')}>
          <CompactListToggleRow
            testId="setting-S03-23"
            label={t('Account security notification', 'Notifikasi keamanan akun')}
            badge={t('Bypasses DND', 'Lewati DND')}
            checked={notif.accountSecurityNotification}
            highlighted={highlightSettingId === 'S03-23'}
            onChange={(next) => {
              if (!next) {
                setSecurityOffConfirmOpen(true);
                return;
              }
              void updateSettingsGroup('notification', { accountSecurityNotification: true });
            }}
          />
          <CompactListToggleRow
            testId="setting-S03-other-notifs"
            label={t('Other Notifications', 'Notifikasi Lainnya')}
            checked={notif.otherNotifications}
            onChange={(otherNotifications) => void updateSettingsGroup('notification', { otherNotifications })}
          />
        </SettingsSectionGroup>

        {/* In-app notification banner */}
        <SettingsSectionGroup title={t('In-app notification banner', 'Spanduk notifikasi dalam aplikasi')}>
          <CompactListToggleRow
            testId="setting-S03-24"
            label={t('In-app top banner reminders', 'Pengingat spanduk atas dalam aplikasi')}
            subtitle={t(
              'When enabled, you will receive push notifications while using the app',
              'Saat diaktifkan, Anda akan menerima banner notifikasi saat menggunakan aplikasi'
            )}
            checked={notif.inAppTopBannerReminder}
            highlighted={highlightSettingId === 'S03-24'}
            onChange={(inAppTopBannerReminder) =>
              void updateSettingsGroup('notification', { inAppTopBannerReminder })
            }
          />
        </SettingsSectionGroup>

        {/* Notification Modals */}
        <Modal
          isOpen={nativeNotifModalOpen}
          onClose={() => setNativeNotifModalOpen(false)}
          title={t('Device Notification Settings', 'Pengaturan Notifikasi Perangkat')}
        >
          <div className="space-y-3 text-sm text-slate-300">
            <div className="flex items-center gap-2 text-[#38bdf8] font-semibold">
              <Smartphone className="w-5 h-5" />
              <span>{txf(lang, "currentBrowserPermission", "Izin Browser Saat Ini: {notifPerm}", { notifPerm })}</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              {t(
                'On Android, this action launches OS App Notification Settings directly. In a web browser, request permission below or use site settings.',
                'Di Android, tombol ini membuka Pengaturan Notifikasi Aplikasi OS. Di browser web, minta izin di bawah atau ubah di pengaturan situs.'
              )}
            </p>
            {typeof window !== 'undefined' && 'Notification' in window && (
              <Button
                variant="primary"
                onClick={async () => {
                  const res = await window.Notification.requestPermission().catch(() => 'denied');
                  pushNotice(txf(lang, "browserNotificationPermission", "Status izin browser: {res}", { res }), 'info');
                  setNativeNotifModalOpen(false);
                }}
              >
                {t('Request Browser Notification Permission', 'Minta Izin Notifikasi Browser')}
              </Button>
            )}
          </div>
        </Modal>

        <Modal
          isOpen={digestTimeModalOpen}
          onClose={() => setDigestTimeModalOpen(false)}
          title={t('Customize Scheduled Digest Time', 'Ubah Waktu Ringkasan Terjadwal')}
        >
          <div className="space-y-3">
            <label className="text-xs text-slate-300 block space-y-1.5">
              <span>{t('Daily Delivery Time', 'Waktu Pengiriman Harian')}</span>
              <input
                type="time"
                value={notif.scheduledDigestTime || '19:00'}
                onChange={(e) =>
                  void updateSettingsGroup('notification', { scheduledDigestTime: e.target.value || '19:00' })
                }
                className="w-full min-h-[44px] px-3 rounded-xl bg-[#0e121a] border border-[#242e44] text-white"
              />
            </label>
          </div>
        </Modal>

        <Modal
          isOpen={quietSoundsModalOpen}
          onClose={() => setQuietSoundsModalOpen(false)}
          title={t('Customize Quiet Sounds Window', 'Atur Jam Senyap Notifikasi')}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="text-xs text-slate-300 space-y-1">
              <span>{t('Start Time', 'Mulai')}</span>
              <input
                type="time"
                value={notif.quietSoundsStart || '22:00'}
                onChange={(e) =>
                  void updateSettingsGroup('notification', { quietSoundsStart: e.target.value || '22:00' })
                }
                className="w-full min-h-[44px] px-3 rounded-xl bg-[#0e121a] border border-[#242e44] text-white"
              />
            </label>
            <label className="text-xs text-slate-300 space-y-1">
              <span>{t('End Time', 'Selesai')}</span>
              <input
                type="time"
                value={notif.quietSoundsEnd || '07:00'}
                onChange={(e) =>
                  void updateSettingsGroup('notification', { quietSoundsEnd: e.target.value || '07:00' })
                }
                className="w-full min-h-[44px] px-3 rounded-xl bg-[#0e121a] border border-[#242e44] text-white"
              />
            </label>
          </div>
        </Modal>

        <ChannelNotificationRulesModal
          isOpen={channelRulesModalOpen}
          onClose={() => setChannelRulesModalOpen(false)}
          lang={lang}
          currentUser={currentUser}
          onNotice={pushNotice}
        />

        <Modal
          isOpen={securityOffConfirmOpen}
          onClose={() => setSecurityOffConfirmOpen(false)}
          title={t('Turn off Account Security Notification?', 'Matikan Notifikasi Keamanan Akun?')}
          initialFocusSelector="[data-testid='keep-security-alert-btn']"
          footer={
            <>
              <Button
                variant="primary"
                testId="keep-security-alert-btn"
                onClick={() => setSecurityOffConfirmOpen(false)}
              >
                {t('Keep Enabled', 'Tetap Aktif')}
              </Button>
              <Button
                variant="danger"
                onClick={() => {
                  void updateSettingsGroup('notification', { accountSecurityNotification: false });
                  setSecurityOffConfirmOpen(false);
                }}
              >
                {t('Turn Off', 'Matikan')}
              </Button>
            </>
          }
        >
          <p className="text-sm text-slate-300">
            {t(
              'Security alerts warn you about unrecognized logins, password changes, and 2FA changes even when Do Not Disturb is active. Are you sure?',
              'Notifikasi keamanan memberi tahu login baru, perubahan kata sandi, dan 2FA meski Mode Jangan Ganggu aktif. Yakin ingin mematikan?'
            )}
          </p>
        </Modal>
      </div>
    );
  }

  // =====================================================================
  // CATEGORY 4: MESSAGE SETTINGS (3_58147428.png)
  // =====================================================================
  if (categorySlug === 'message-settings') {
    const msg = settings['message-settings'];

    const audienceLabel = (v: 'everyone' | 'followed_users' | 'disabled_all') =>
      v === 'everyone'
        ? t('Everyone', 'Semua orang')
        : v === 'followed_users'
          ? t('Followed Users', 'Pengguna Diikuti')
          : t('Disabled All', 'Nonaktif Semua');

    const followersLabel =
      msg.newFollowers === 'recent_notification'
        ? t('Receive Notifications', 'Terima Notifikasi')
        : msg.newFollowers === 'never'
          ? t('Never Mind', 'Abaikan')
          : t('Remind Me', 'Ingatkan Saya');

    const addKeyword = () => {
      const clean = newKeyword.trim().toLowerCase();
      if (!clean) return;
      if (!msg.blocklistKeywords.includes(clean)) {
        void updateSettingsGroup('message-settings', {
          blocklistKeywords: [...msg.blocklistKeywords, clean],
        });
      }
      setNewKeyword('');
    };

    return (
      <div className="space-y-4">
        {renderInlineBanner()}

        {/* S04-01 Notifications */}
        <SettingsSectionGroup>
          <CompactListToggleRow
            testId="setting-S04-01"
            label={t('Notifications', 'Notifikasi')}
            subtitle={t(
              'After turning off, the APP homepage will no longer display numeric reminders.',
              'Setelah dimatikan, halaman beranda tidak lagi menampilkan angka pengingat.'
            )}
            checked={msg.messageNotifications}
            highlighted={highlightSettingId === 'S04-01'}
            onChange={(messageNotifications) => void updateSettingsGroup('message-settings', { messageNotifications })}
          />
        </SettingsSectionGroup>

        {/* Message Reception Settings (S04-02, S04-03) */}
        <SettingsSectionGroup title={t('Message Reception Settings', 'Pengaturan Penerimaan Pesan')}>
          <CompactListToggleRow
            testId="setting-S04-02"
            label={t('Direct Message Smart Filter', 'Filter Cerdas Pesan Langsung')}
            subtitle={t(
              'When enabled, suspected harassment and inappropriate conversations will be automatically blocked',
              'Saat aktif, pesan terindikasi pelecehan atau tidak pantas diblokir otomatis'
            )}
            checked={msg.directMessagesSmartFilter}
            highlighted={highlightSettingId === 'S04-02'}
            onChange={(directMessagesSmartFilter) =>
              void updateSettingsGroup('message-settings', { directMessagesSmartFilter })
            }
          />
          <CompactListActionRow
            testId="setting-S04-03"
            label={t('Message Blocklist Keywords', 'Kata Kunci Blokir Pesan')}
            subtitle={t(
              'After adding, messages containing blocked words will no longer be accepted',
              'Setelah ditambahkan, pesan berisi kata terblokir tidak akan diterima'
            )}
            valueLabel={`${msg.blocklistKeywords.length}`}
            highlighted={highlightSettingId === 'S04-03'}
            onClick={() => setKeywordsOpen(true)}
          />
        </SettingsSectionGroup>

        {/* Interaction Notifications (S04-04, S04-05, S04-06 + Reaction Management) */}
        <SettingsSectionGroup title={t('Interaction Notifications', 'Notifikasi Interaksi')}>
          <CompactListActionRow
            testId="setting-S04-04"
            label={t('Replies & @', 'Balasan & @')}
            subtitle={t(
              'You will receive notifications for comments, danmu (bullet comment), etc. from these people',
              'Anda akan menerima notifikasi komentar dan danmu dari kelompok ini'
            )}
            valueLabel={audienceLabel(msg.repliesAndMentions)}
            highlighted={highlightSettingId === 'S04-04'}
            onClick={() => setChoiceModalKey('replies')}
          />
          <CompactListActionRow
            testId="setting-S04-05"
            label={t('Likes', 'Suka')}
            subtitle={t(
              'Whether to receive notifications for likes and similar actions',
              'Apakah ingin menerima notifikasi untuk suka dan reaksi serupa'
            )}
            valueLabel={audienceLabel(msg.likesNotification)}
            highlighted={highlightSettingId === 'S04-05'}
            onClick={() => setChoiceModalKey('likes')}
          />
          <CompactListActionRow
            testId="setting-S04-06"
            label={t('New Followers', 'Pengikut Baru')}
            subtitle={t('Receive notifications for new followers?', 'Terima notifikasi untuk pengikut baru?')}
            valueLabel={followersLabel}
            highlighted={highlightSettingId === 'S04-06'}
            onClick={() => setChoiceModalKey('followers')}
          />
          <CompactListToggleRow
            testId="setting-S04-reaction-management"
            label={t('Reaction Management', 'Pengelolaan Reaksi')}
            subtitle={t(
              'Allow timeline reactions and sticker responses on your comments',
              'Izinkan reaksi timeline dan respons stiker pada komentar Anda'
            )}
            checked={msg.reactionManagementEnabled}
            onChange={(reactionManagementEnabled) =>
              void updateSettingsGroup('message-settings', { reactionManagementEnabled })
            }
          />
        </SettingsSectionGroup>

        {/* Unfollowed User Message Alerts (S04-07) */}
        <SettingsSectionGroup title={t('Unfollowed User Message Alerts', 'Peringatan Pesan Pengguna Tak Diikuti')}>
          <CompactListToggleRow
            testId="setting-S04-07"
            label={t('Collapse unfollowed user messages', 'Lipat pesan pengguna tak diikuti')}
            subtitle={t(
              'After enabling, messages from non-followers will be folded into the non-follower messages folder',
              'Saat aktif, pesan dari akun yang tidak diikuti masuk ke folder non-pengikut'
            )}
            checked={msg.collapseMentionedUserMessages}
            highlighted={highlightSettingId === 'S04-07'}
            onChange={(collapseMentionedUserMessages) =>
              void updateSettingsGroup('message-settings', { collapseMentionedUserMessages })
            }
          />
        </SettingsSectionGroup>

        {/* Contacts (S04-08) */}
        <SettingsSectionGroup title={t('Contacts', 'Kontak')}>
          <CompactListActionRow
            testId="setting-S04-08"
            label={t('Blocklist', 'Daftar Blokir')}
            valueLabel={`${blockedUsers.length}`}
            highlighted={highlightSettingId === 'S04-08'}
            onClick={() => setBlocklistOpen(true)}
          />
        </SettingsSectionGroup>

        {/* Ongoing Safeguarding (S04-09) */}
        <SettingsSectionGroup title={t('Ongoing Safeguarding', 'Perlindungan Berkelanjutan')}>
          <CompactListActionRow
            testId="setting-S04-09"
            label={t('Anti-Harassment & Interaction', 'Anti-Pelecehan & Interaksi')}
            highlighted={highlightSettingId === 'S04-09'}
            onClick={() => setAntiHarassmentOpen(true)}
          />
        </SettingsSectionGroup>

        <SimpleChoicePickerModal
          lang={lang}
          activeModal={choiceModalKey}
          onClose={() => setChoiceModalKey(null)}
          gender={settings['account-profile'].gender}
          msg={msg}
        />

        {/* S04-03 Keywords Submenu */}
        <Modal
          isOpen={keywordsOpen}
          onClose={() => setKeywordsOpen(false)}
          title={t('Message Blocklist Keywords', 'Kata Kunci Blokir Pesan')}
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300">
                {t('Enable keyword filter', 'Aktifkan filter kata kunci')}
              </span>
              <Switch
                checked={msg.blocklistKeywordsEnabled}
                onChange={(blocklistKeywordsEnabled) =>
                  void updateSettingsGroup('message-settings', { blocklistKeywordsEnabled })
                }
              />
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={newKeyword}
                onChange={(e) => setNewKeyword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addKeyword();
                  }
                }}
                placeholder={t('Add blocked keyword...', 'Tambah kata terblokir...')}
                className="flex-1 min-h-[44px] px-3 rounded-xl bg-[#0e121a] border border-[#242e44] text-sm text-white"
              />
              <Button variant="primary" size="md" onClick={addKeyword}>
                <Plus className="w-4 h-4" />
                {t('Add', 'Tambah')}
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {msg.blocklistKeywords.map((kw) => (
                <button
                  key={kw}
                  type="button"
                  onClick={() =>
                    void updateSettingsGroup('message-settings', {
                      blocklistKeywords: msg.blocklistKeywords.filter((k) => k !== kw),
                    })
                  }
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1e2638] border border-[#2e3b56] text-xs text-slate-200 hover:border-red-400 cursor-pointer"
                >
                  <span>{kw}</span>
                  <span aria-hidden="true">×</span>
                </button>
              ))}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() =>
                void updateSettingsGroup('message-settings', {
                  blocklistKeywords: [...DEFAULT_MESSAGE_BLOCKLIST_KEYWORDS],
                })
              }
            >
              {t('Restore Default Keywords', 'Pulihkan Kata Kunci Bawaan')}
            </Button>
          </div>
        </Modal>

        {/* S04-08 Blocklist Submenu */}
        <Modal
          isOpen={blocklistOpen}
          onClose={() => setBlocklistOpen(false)}
          title={t('Blocklist', 'Daftar Blokir')}
        >
          {blockedUsers.length === 0 ? (
            <p className="text-sm text-slate-400 text-center py-4">
              {t('No blocked accounts yet.', 'Belum ada akun yang diblokir.')}
            </p>
          ) : (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative flex-1 min-w-[180px]">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                  <input
                    type="search"
                    value={blockSearch}
                    onChange={(e) => setBlockSearch(e.target.value)}
                    placeholder={t('Filter blocked users...', 'Cari akun diblokir...')}
                    aria-label={t('Filter blocked users', 'Cari akun diblokir')}
                    className="w-full min-h-[44px] pl-9 pr-3 rounded-xl bg-[#0e121a] border border-[#242e44] text-xs text-white"
                  />
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={async () => {
                    for (const b of blockedUsers) {
                      await unblockOrUnmuteUser(b.targetUid);
                    }
                    setBlockedUsers([]);
                    pushNotice(t('All blocked accounts unblocked', 'Semua blokir dibuka'), 'success');
                  }}
                >
                  {t('Unblock All', 'Buka Semua')}
                </Button>
              </div>
              <div className="space-y-2 max-h-72 overflow-y-auto">
                {blockedUsers
                  .filter((b) => {
                    const q = blockSearch.trim().toLowerCase();
                    if (!q) return true;
                    return `${b.targetName || ''} ${b.targetUsername || ''}`.toLowerCase().includes(q);
                  })
                  .map((b) => (
                    <div
                      key={b.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#242e44] bg-[#0e121a] p-3"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-white truncate">
                          {b.targetName || b.targetUsername}
                        </div>
                        <div className="text-xs text-slate-400">@{b.targetUsername}</div>
                      </div>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={async () => {
                          await unblockOrUnmuteUser(b.targetUid);
                          setBlockedUsers((prev) => prev.filter((x) => x.id !== b.id));
                          pushNotice(t('Account unblocked', 'Blokir dibuka'), 'success');
                        }}
                      >
                        {t('Unblock', 'Buka Blokir')}
                      </Button>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </Modal>

        <AntiHarassmentSubmenuModal
          isOpen={antiHarassmentOpen}
          onClose={() => setAntiHarassmentOpen(false)}
          lang={lang}
          msg={msg}
        />
      </div>
    );
  }

  // =====================================================================
  // CATEGORY 5: OTHER SETTINGS (4_a896eeea.png)
  // =====================================================================
  if (categorySlug === 'other-settings') {
    const other = settings['other-settings'];

    const watermarkLabel =
      other.imageWatermarkPlacement === 'center'
        ? t('Center of image', 'Tengah gambar')
        : other.imageWatermarkPlacement === 'right_bottom'
          ? t('Right bottom of image', 'Kanan bawah gambar')
          : t('Disabled', 'Nonaktif');

    const imgQualityLabel =
      other.defaultImageQuality === 'normal'
        ? t('Normal (Less data, faster loading)', 'Normal (Hemat kuota)')
        : other.defaultImageQuality === 'auto'
          ? t('Auto (High quality on Wi-Fi, normal on mobile data)', 'Otomatis (Tinggi di Wi-Fi)')
          : t('High (Better quality, clearer images)', 'Tinggi (Gambar lebih jernih)');

    const timerLabel =
      other.playbackTimerOption === 'disabled'
        ? t('Disabled', 'Nonaktif')
        : other.playbackTimerOption === 'custom'
          ? `${other.playbackTimerCustomMinutes} ${t('minutes', 'menit')}`
          : `${other.playbackTimerOption} ${t('minutes', 'menit')}`;

    const sleepLabel =
      other.sleepReminderOption === 'disabled'
        ? t('Do Not Remind', 'Jangan Ingatkan')
        : other.sleepReminderOption;

    return (
      <div className="space-y-4">
        {renderInlineBanner()}

        <SettingsSectionGroup>
          {/* S05-01 Clear Storage Space */}
          <CompactListActionRow
            testId="setting-S05-01"
            label={t('Clear Storage Space', 'Bersihkan Ruang Penyimpanan')}
            valueLabel={formatBytesDisplay(reclaimableBytes)}
            highlighted={highlightSettingId === 'S05-01'}
            onClick={() => setClearStorageModalOpen(true)}
          />

          {/* S05-02 Image watermark settings */}
          <CompactListActionRow
            testId="setting-S05-02"
            label={t('Image watermark settings', 'Pengaturan watermark gambar')}
            subtitle={watermarkLabel}
            highlighted={highlightSettingId === 'S05-02'}
            onClick={() => setWatermarkModalOpen(true)}
          />

          {/* Default Image Quality */}
          <CompactListActionRow
            testId="setting-default-image-quality"
            label={t('Default Image Quality', 'Kualitas Gambar Bawaan')}
            subtitle={imgQualityLabel}
            onClick={() => setImageQualityModalOpen(true)}
          />

          {/* IP Location Display */}
          <CompactListToggleRow
            testId="setting-ip-location-display"
            label={t('IP Location Display', 'Tampilan Lokasi IP')}
            subtitle={t(
              'Once enabled, your comments and replies in the comment section will display your IP location',
              'Saat diaktifkan, komentar dan balasan Anda akan menampilkan wilayah IP Anda'
            )}
            checked={other.ipLocationDisplayEnabled}
            onChange={(ipLocationDisplayEnabled) =>
              void updateSettingsGroup('other-settings', { ipLocationDisplayEnabled })
            }
          />

          {/* Picture-in-picture (synced with playback.pictureInPictureEnabled) */}
          <CompactListToggleRow
            testId="setting-other-pip"
            label={t('Picture-in-picture', 'Picture-in-picture')}
            subtitle={t(
              'Tapping Home button while watching continues playback in a miniature player on top of other apps',
              'Menekan tombol Beranda saat menonton melanjutkan pemutaran di pemutar mini'
            )}
            checked={settings.playback.pictureInPictureEnabled}
            onChange={(pictureInPictureEnabled) =>
              void updateSettingsGroup('playback', { pictureInPictureEnabled })
            }
          />

          {/* S05-06 Timer */}
          <CompactListActionRow
            testId="setting-S05-06"
            label={t('Timer', 'Timer')}
            subtitle={timerLabel}
            highlighted={highlightSettingId === 'S05-06'}
            onClick={() => setTimerModalOpen(true)}
          />

          {/* Sleep Reminder */}
          <CompactListActionRow
            testId="setting-sleep-reminder"
            label={t('Sleep Reminder', 'Pengingat Tidur')}
            subtitle={sleepLabel}
            onClick={() => setSleepReminderModalOpen(true)}
          />
        </SettingsSectionGroup>

        {/* Retain S05-03..05 checklist preferences cleanly in secondary section */}
        <SettingsSectionGroup title={t('App & Sharing Preferences', 'Preferensi Aplikasi & Berbagi')}>
          <CompactListToggleRow
            testId="setting-S05-03"
            label={t('Auto-Prepare Installation Packages on Wi-Fi', 'Siapkan Paket Instalasi Otomatis via Wi-Fi')}
            subtitle={t(
              'Pre-cache app updates and offline worker bundles only on unmetered Wi-Fi.',
              'Pra-unduh pembaruan aplikasi dan berkas offline hanya melalui Wi-Fi.'
            )}
            checked={other.autoPreparePackagesOnWifi}
            highlighted={highlightSettingId === 'S05-03'}
            onChange={(autoPreparePackagesOnWifi) =>
              void updateSettingsGroup('other-settings', { autoPreparePackagesOnWifi })
            }
          />
          <CompactListToggleRow
            testId="setting-S05-04"
            label={t('Clipboard Auto-Jump', 'Lompat Otomatis Papan Klip')}
            subtitle={t(
              'Offer a quick prompt to open KuroTube video links detected in your clipboard.',
              'Tampilkan pintasan cepat saat tautan video KuroTube terdeteksi di papan klip.'
            )}
            checked={other.clipboardAutoJump}
            highlighted={highlightSettingId === 'S05-04'}
            onChange={(clipboardAutoJump) => void updateSettingsGroup('other-settings', { clipboardAutoJump })}
          />
          <CompactListToggleRow
            testId="setting-S05-05"
            label={t('Screenshot Quick Sharing', 'Berbagi Cepat Tangkapan Layar')}
            subtitle={t(
              'Show a quick share bar after capturing an in-player video frame.',
              'Tampilkan bilah berbagi cepat setelah mengambil tangkapan layar video.'
            )}
            checked={other.screenshotQuickSharing}
            highlighted={highlightSettingId === 'S05-05'}
            onChange={(screenshotQuickSharing) =>
              void updateSettingsGroup('other-settings', { screenshotQuickSharing })
            }
          />
        </SettingsSectionGroup>

        <OtherSettingsPickers
          lang={lang}
          other={other}
          nickname={settings['account-profile'].nickname}
          watermarkOpen={watermarkModalOpen}
          onCloseWatermark={() => setWatermarkModalOpen(false)}
          imageQualityOpen={imageQualityModalOpen}
          onCloseImageQuality={() => setImageQualityModalOpen(false)}
          timerOpen={timerModalOpen}
          onCloseTimer={() => setTimerModalOpen(false)}
          sleepReminderOpen={sleepReminderModalOpen}
          onCloseSleepReminder={() => setSleepReminderModalOpen(false)}
        />

        <Modal
          isOpen={clearStorageModalOpen}
          onClose={() => setClearStorageModalOpen(false)}
          title={t('Clear Storage Space', 'Bersihkan Ruang Penyimpanan')}
          initialFocusSelector="[data-testid='clear-cache-cancel']"
          footer={
            <>
              <Button variant="ghost" testId="clear-cache-cancel" onClick={() => setClearStorageModalOpen(false)}>
                {t('Cancel', 'Batal')}
              </Button>
              <Button
                variant="primary"
                onClick={async () => {
                  const res = await clearAppCacheSpace();
                  setClearStorageModalOpen(false);
                  setReclaimableBytes(0);
                  pushNotice(
                    txf(lang, "cleared", "Dibersihkan {value1}", { value1: formatBytesDisplay(res.freedBytes) }),
                    'success'
                  );
                }}
              >
                {t('Clear Cache', 'Bersihkan Cache')}
              </Button>
            </>
          }
        >
          <p className="text-sm text-slate-300">
            {txf(lang, "thisClearsTemporaryThumbnailsSearchCache", "Ini menghapus thumbnail sementara dan cache runtime (~{value1}). Unduhan offline dan sesi login Anda tetap aman.", { value1: formatBytesDisplay(reclaimableBytes) })}
          </p>
        </Modal>
      </div>
    );
  }

  // =====================================================================
  // CATEGORY 6: QUALITY (5_02aed730.png — all 3 RadioGroups visible inline)
  // =====================================================================
  const q = settings.quality;
  const net = getNetworkEnvironmentInfo();
  const resolved = resolveEffectivePlaybackQuality(settings, net);

  return (
    <div className="space-y-4">
      {renderInlineBanner()}

      {/* S06-01 Video quality on mobile networks */}
      <SettingsCard>
        <div data-testid="setting-S06-01">
          <RadioGroup<NetworkQualityMode>
            label={t('Video quality on mobile networks', 'Kualitas video di jaringan seluler')}
            value={q.mobileNetworkQuality}
            testIdPrefix="s06-01"
            options={[
              {
                value: 'auto',
                label: t('Auto (recommended)', 'Otomatis (disarankan)'),
                description: t(
                  'Adjusts to give you the best experience for your conditions',
                  'Menyesuaikan untuk pengalaman terbaik sesuai kondisi jaringan'
                ),
              },
              {
                value: 'higher',
                label: t('Higher picture quality', 'Kualitas gambar lebih tinggi'),
                description: t('Uses more data', 'Menggunakan lebih banyak data'),
              },
              {
                value: 'data_saver',
                label: t('Data saver', 'Penghemat data'),
                description: t('Lower picture quality', 'Kualitas gambar lebih rendah'),
              },
            ]}
            onChange={(mobileNetworkQuality) => void updateSettingsGroup('quality', { mobileNetworkQuality })}
          />
        </div>
      </SettingsCard>

      {/* S06-02 Video quality on Wi-Fi */}
      <SettingsCard>
        <div data-testid="setting-S06-02">
          <RadioGroup<NetworkQualityMode>
            label={t('Video quality on Wi-Fi', 'Kualitas video di Wi-Fi')}
            value={q.wifiQuality}
            testIdPrefix="s06-02"
            options={[
              {
                value: 'auto',
                label: t('Auto (recommended)', 'Otomatis (disarankan)'),
                description: t(
                  'Adjusts to give you the best experience for your conditions',
                  'Menyesuaikan untuk pengalaman terbaik sesuai kondisi jaringan'
                ),
              },
              {
                value: 'higher',
                label: t('Higher picture quality', 'Kualitas gambar lebih tinggi'),
                description: t('Uses more data', 'Menggunakan lebih banyak data'),
              },
              {
                value: 'data_saver',
                label: t('Data saver', 'Penghemat data'),
                description: t('Lower picture quality', 'Kualitas gambar lebih rendah'),
              },
            ]}
            onChange={(wifiQuality) => void updateSettingsGroup('quality', { wifiQuality })}
          />
        </div>
      </SettingsCard>

      {/* S06-03 Audio quality */}
      <SettingsCard>
        <div data-testid="setting-S06-03">
          <RadioGroup<AudioQualityMode>
            label={t('Audio quality', 'Kualitas audio')}
            value={q.audioQuality}
            testIdPrefix="s06-03"
            options={[
              {
                value: 'higher',
                label: t('Higher audio quality', 'Kualitas audio lebih tinggi'),
                description: t(
                  'Available for some videos with KuroTube Premium. Uses more data.',
                  'Tersedia untuk beberapa video dengan KuroTube Premium. Menggunakan lebih banyak data.'
                ),
              },
              {
                value: 'normal',
                label: t('Normal', 'Normal'),
                description: t('Uses less data', 'Menggunakan lebih sedikit data'),
              },
            ]}
            onChange={(audioQuality) => void updateSettingsGroup('quality', { audioQuality })}
          />
        </div>
      </SettingsCard>

      {resolved.appliedCaps.length > 0 && (
        <div className="flex items-start gap-2 rounded-xl border border-[#2596be]/40 bg-[#2596be]/10 p-3 text-xs text-slate-200">
          <AlertTriangle className="w-4 h-4 text-[#38bdf8] shrink-0 mt-0.5" aria-hidden="true" />
          <span>{resolved.appliedCaps.join(' · ')}</span>
        </div>
      )}
    </div>
  );
};
