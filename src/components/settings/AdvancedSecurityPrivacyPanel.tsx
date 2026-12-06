import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Activity,
  Fingerprint,
  KeyRound,
  Lock,
  LogOut,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Trash2,
} from 'lucide-react';
import { FullUserSettingsState } from '../../config/settingsSchema';
import { updateSettingsGroup } from '../../services/settingsService';
import { authService, AuthUser } from '../../services';
import { updateGamificationPreferences } from '../../services/gamificationService';
import {
  beginTotpSetup,
  confirmTotpSetup,
  disableAppLock,
  disableTotp,
  enableOrUpdateAppLockPin,
  EnrichedSessionItem,
  evaluateSecurityCheckup,
  getAppCheckStatus,
  getMfaCredentialDoc,
  getUserSecurityAuditLogs,
  getWebAuthnCapability,
  listEnrichedSessions,
  lockAppNow,
  regenerateRecoveryCodes,
  registerPasskey,
  removePasskey,
  revokeAllOtherSessions,
  revokeSessionAndLog,
  SecurityCheckupSummary,
  verifyAppLockPin,
} from '../../services/securityService';
import {
  getHistoryAutoDeletePeriod,
  isIncognitoActive,
  purgeExpiredHistoryNow,
  setHistoryAutoDeletePeriod,
  toggleIncognito,
} from '../../services/privacyVaultService';
import {
  getSpoilerSettings,
  saveSpoilerSettings,
} from '../../services/spoilerGuardService';
import { HistoryAutoDeletePeriod, Language, MfaCredentialDoc, SecurityAuditLogDoc } from '../../types';
import { renderQrSvgString } from '../../utils/qrSvg';
import { useToastStore } from '../../store/useToastStore';
import { tx, txf } from '../../i18n';
import { Button } from '../common/Button';
import { Switch } from '../common/Controls';
import { Modal } from '../common/Overlays';
import { SettingsCard, SettingsToggleRow } from './SettingsRowPrimitive';

interface AdvSecurityProps {
  tabSlug: 'adv-account' | 'adv-privacy' | 'adv-security' | 'adv-parental-controls';
  settings: FullUserSettingsState;
  lang: Language;
  currentUser: AuthUser | null;
  onUserUpdated?: (user: AuthUser | null) => void;
}

export const AdvancedSecurityPrivacyPanel: React.FC<AdvSecurityProps> = ({
  tabSlug,
  settings,
  lang,
  currentUser,
  onUserUpdated,
}) => {
  const navigate = useNavigate();
  const addToast = useToastStore((s) => s.addToast);
  const t = (en: string, idText: string) => tx(lang, en, idText);
  const adv = settings.advanced;

  const [mfaDoc, setMfaDoc] = useState<MfaCredentialDoc | null>(null);
  const [sessions, setSessions] = useState<EnrichedSessionItem[]>([]);
  const [checkup, setCheckup] = useState<SecurityCheckupSummary | null>(null);
  const [auditLogs, setAuditLogs] = useState<SecurityAuditLogDoc[]>([]);
  const [totpDraft, setTotpDraft] = useState<{ secretBase32: string; otpAuthUri: string } | null>(null);
  const [totpVerifyCode, setTotpVerifyCode] = useState('');
  const [totpDisableCode, setTotpDisableCode] = useState('');
  const [passkeyLabel, setPasskeyLabel] = useState('');
  const [appLockPin, setAppLockPin] = useState('');
  const [appLockDisablePin, setAppLockDisablePin] = useState('');
  const [freshCodes, setFreshCodes] = useState<string[] | null>(null);
  const [newPassword, setNewPassword] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');

  const [incognito, setIncognito] = useState(() => isIncognitoActive());
  const [autoDel, setAutoDel] = useState<HistoryAutoDeletePeriod>(() =>
    getHistoryAutoDeletePeriod(currentUser?.id)
  );
  const [spoiler, setSpoiler] = useState(() => getSpoilerSettings(currentUser?.id));
  const [inlineNotice, setInlineNotice] = useState<{ tone: 'success' | 'error' | 'info'; text: string } | null>(null);
  const [pinGateOpen, setPinGateOpen] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const pendingPinActionRef = React.useRef<(() => void) | null>(null);

  const pushNotice = (text: string, tone: 'success' | 'error' | 'info' = 'info') => {
    setInlineNotice({ tone, text });
    addToast(text, tone);
  };

  useEffect(() => {
    setInlineNotice(null);
  }, [tabSlug]);

  const runWithParentalPinCheck = async (action: () => void) => {
    if (!adv.parentalPinEnabled || !currentUser?.id) {
      action();
      return;
    }
    const mfa = mfaDoc || (await getMfaCredentialDoc(currentUser.id).catch(() => null));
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

  const appCheck = getAppCheckStatus();
  const webAuthn = getWebAuthnCapability();

  useEffect(() => {
    if (!currentUser || (tabSlug !== 'adv-security' && tabSlug !== 'adv-account')) return;
    void Promise.all([
      getMfaCredentialDoc(currentUser.id).catch(() => null),
      listEnrichedSessions().catch(() => []),
      evaluateSecurityCheckup(currentUser.id).catch(() => null),
      getUserSecurityAuditLogs(currentUser.id, 15).catch(() => []),
    ]).then(([mfa, sess, chk, logs]) => {
      setMfaDoc(mfa);
      setSessions(sess);
      setCheckup(chk);
      setAuditLogs(logs);
    });
  }, [currentUser, tabSlug]);

  if (tabSlug === 'adv-account') {
    return (
      <SettingsCard
        title={t('Account & Sub-Profiles', 'Akun & Sub-Profil')}
        subtitle={t('Switch profile, verify identity, or manage account status', 'Kelola sub-profil dan status akun')}
      >
        {!currentUser ? (
          <div className="space-y-3">
            <p className="text-xs text-slate-400">
              {t('Sign in to manage linked identities and sub-profiles.', 'Masuk untuk mengelola sub-profil dan akun.')}
            </p>
            <Button variant="primary" size="sm" onClick={() => navigate('/login')}>
              {t('Sign In', 'Masuk')}
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="rounded-xl border border-[#242e44] bg-[#0e121a] p-3.5 text-xs text-slate-300 space-y-1">
              <div><strong className="text-white">{currentUser.displayName}</strong> (@{currentUser.username})</div>
              <div className="text-slate-400">
                {currentUser.email} · {t('Role', 'Peran')}:{' '}
                {currentUser.role === 'admin'
                  ? t('Admin', 'Admin')
                  : currentUser.role === 'creator'
                    ? t('Creator', 'Kreator')
                    : t('Viewer', 'Penonton')}
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" onClick={() => navigate('/profile')}>
                {t('Manage Sub-Profiles & Account', 'Kelola Sub-Profil & Akun')}
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={async () => {
                  await authService.logout();
                  onUserUpdated?.(null);
                  navigate('/');
                }}
              >
                <LogOut className="w-4 h-4" />
                {t('Sign Out', 'Keluar')}
              </Button>
            </div>
          </div>
        )}
      </SettingsCard>
    );
  }

  if (tabSlug === 'adv-privacy') {
    return (
      <div className="space-y-4">
        {renderInlineBanner()}
        <SettingsCard title={t('Privacy & Vault', 'Privasi & Brankas Pribadi')}>
          <SettingsToggleRow
            testId="adv_incognito_toggle"
            label={t('Incognito Browsing Mode', 'Mode Samaran (Incognito)')}
            description={t('Pause local watch & search history while browsing', 'Jeda pencatatan riwayat tontonan & pencarian')}
            checked={incognito}
            onChange={() => {
              const next = toggleIncognito();
              setIncognito(next);
              pushNotice(next ? t('Incognito active', 'Mode Samaran aktif') : t('Incognito off', 'Mode Samaran nonaktif'), 'info');
            }}
          />
          <SettingsToggleRow
            testId="adv_privacy_subs"
            label={t('Keep subscriptions private', 'Jadikan daftar mengikuti privat')}
            checked={adv.subscriptionsPrivate}
            onChange={(subscriptionsPrivate) => void updateSettingsGroup('advanced', { subscriptionsPrivate })}
          />
          <SettingsToggleRow
            testId="adv_privacy_likes"
            label={t('Keep liked videos private', 'Jadikan video disukai privat')}
            checked={adv.likedVideosPrivate}
            onChange={(likedVideosPrivate) => void updateSettingsGroup('advanced', { likedVideosPrivate })}
          />
          <SettingsToggleRow
            testId="adv_privacy_playlists"
            label={t('Keep saved playlists private', 'Jadikan playlist tersimpan privat')}
            checked={adv.savedPlaylistsPrivate}
            onChange={(savedPlaylistsPrivate) => void updateSettingsGroup('advanced', { savedPlaylistsPrivate })}
          />
          <SettingsToggleRow
            testId="adv_privacy_read_receipts"
            label={t('Direct Message Read Receipts', 'Laporan Dibaca Pesan Langsung')}
            checked={adv.readReceiptsEnabled}
            onChange={(readReceiptsEnabled) => void updateSettingsGroup('advanced', { readReceiptsEnabled })}
          />
          <SettingsToggleRow
            testId="adv_privacy_leaderboard_optout"
            label={t('Opt out of public leaderboards', 'Keluar dari papan peringkat publik')}
            checked={adv.optOutLeaderboard}
            onChange={(optOutLeaderboard) => {
              void updateSettingsGroup('advanced', { optOutLeaderboard });
              void updateGamificationPreferences({ optOutLeaderboard }).catch(() => {});
            }}
          />

          <div className="rounded-xl border border-[#242e44] bg-[#0e121a] p-3.5 space-y-2">
            <div className="text-xs font-bold text-slate-200">{t('History Auto-Delete', 'Hapus Otomatis Riwayat')}</div>
            <div className="flex flex-wrap gap-2">
              {(['never', '7d', '30d', '90d'] as HistoryAutoDeletePeriod[]).map((p) => (
                <Button
                  key={p}
                  size="sm"
                  variant={autoDel === p ? 'primary' : 'secondary'}
                  onClick={() => {
                    setAutoDel(setHistoryAutoDeletePeriod(p, currentUser?.id));
                    void purgeExpiredHistoryNow();
                  }}
                >
                  {p === 'never' ? t('Off', 'Nonaktif') : p}
                </Button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[#242e44] bg-[#0e121a] p-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-200">{t('Spoiler Guard', 'Penjaga Spoiler')}</span>
              <Switch
                checked={spoiler.enabled}
                onChange={(enabled) => setSpoiler(saveSpoilerSettings({ enabled }, currentUser?.id))}
              />
            </div>
            <p className="text-xs text-slate-400">
              {t('Blur episode spoilers & danmaku plot leaks automatically.', 'Kaburkan spoiler episode & danmaku otomatis.')}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" size="sm" onClick={() => navigate('/vault')}>
              <Lock className="w-4 h-4" />
              {t('Open Private Vault', 'Buka Brankas Pribadi')}
            </Button>
          </div>
        </SettingsCard>
      </div>
    );
  }

  if (tabSlug === 'adv-parental-controls') {
    const tierRank: Record<'kids' | 'pg13' | 'all', number> = { kids: 0, pg13: 1, all: 2 };
    return (
      <div className="space-y-4">
        {renderInlineBanner()}
        <SettingsCard
          title={t('Parental Controls & Kids Mode', 'Kontrol Orang Tua & Mode Anak')}
          subtitle={t('PIN protection, Kids weekly summary, and bedtime enforcement', 'Kunci PIN, laporan mingguan anak, dan jadwal tidur')}
        >
          <SettingsToggleRow
            testId="adv_parental_pin"
            label={t('Require App PIN for time/content overrides', 'Wajibkan PIN untuk ubah batas waktu & konten')}
            checked={adv.parentalPinEnabled}
            onChange={(parentalPinEnabled) => {
              if (!parentalPinEnabled) {
                void runWithParentalPinCheck(() => {
                  void updateSettingsGroup('advanced', { parentalPinEnabled: false });
                  pushNotice(t('Parental PIN requirement disabled.', 'Kewajiban PIN orang tua dimatikan.'), 'info');
                });
                return;
              }
              void updateSettingsGroup('advanced', { parentalPinEnabled });
            }}
          />
          <div className="rounded-xl border border-[#242e44] bg-[#0e121a] p-3.5 space-y-2">
            <div className="text-xs font-bold text-slate-200">{t('Default Kids Profile Rating Limit', 'Batas Rating Profil Anak')}</div>
            <div className="flex flex-wrap gap-2">
              {(['kids', 'pg13', 'all'] as const).map((tier) => (
                <Button
                  key={tier}
                  size="sm"
                  variant={adv.kidsProfileDefaultLimit === tier ? 'primary' : 'secondary'}
                  onClick={() => {
                    if (tierRank[tier] > tierRank[adv.kidsProfileDefaultLimit]) {
                      void runWithParentalPinCheck(() => {
                        void updateSettingsGroup('advanced', { kidsProfileDefaultLimit: tier });
                      });
                      return;
                    }
                    void updateSettingsGroup('advanced', { kidsProfileDefaultLimit: tier });
                  }}
                >
                  {tier.toUpperCase()}
                </Button>
              ))}
            </div>
          </div>
          <Button variant="secondary" size="sm" onClick={() => navigate('/wellbeing')}>
            <Activity className="w-4 h-4" />
            {t('Open Kids Weekly Report & Wellbeing', 'Buka Laporan Mingguan Anak & Kesejahteraan')}
          </Button>
        </SettingsCard>

        <Modal
          isOpen={pinGateOpen}
          onClose={() => {
            setPinGateOpen(false);
            pendingPinActionRef.current = null;
          }}
          title={t('Verify Parental / App Lock PIN', 'Verifikasi PIN Kontrol Orang Tua')}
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
            <input
              type="password"
              inputMode="numeric"
              maxLength={8}
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value.replace(/\D/g, '').slice(0, 8))}
              placeholder={t('4–8 digit PIN', 'PIN 4–8 digit')}
              className="w-full min-h-[44px] px-3 rounded-xl bg-[#0e121a] border border-[#242e44] text-sm text-white text-center tracking-widest"
            />
            {pinError && <p role="alert" className="text-xs text-red-300">{pinError}</p>}
            <div className="flex justify-end gap-2">
              <Button type="button" variant="ghost" onClick={() => setPinGateOpen(false)}>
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

  // adv-security
  return (
    <div className="space-y-4">
      {renderInlineBanner()}
      <SettingsCard
        title={t('Security Center', 'Pusat Keamanan')}
        subtitle={
          checkup
            ? txf(lang, "securityScore100", "Skor Keamanan: {score}/100", { score: checkup.score })
            : t('2FA/TOTP, Passkeys, App Lock PIN & Sessions', '2FA/TOTP, Passkey, PIN Kunci Aplikasi & Sesi')
        }
      >
        {!currentUser ? (
          <p className="text-xs text-slate-400">
            {t('Sign in to manage 2FA, passkeys, and active device sessions.', 'Masuk ke akun untuk mengelola 2FA, passkey, dan sesi.')}
          </p>
        ) : (
          <div className="space-y-4">
            {/* Password update */}
            <div className="rounded-xl border border-[#242e44] bg-[#0e121a] p-3.5 space-y-2">
              <div className="text-xs font-bold text-white flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-[#38bdf8]" />
                <span>{t('Change Password', 'Ubah Kata Sandi')}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder={t('Current password', 'Kata sandi saat ini')}
                  className="min-h-[44px] px-3 rounded-xl bg-[#141824] border border-[#242e44] text-xs text-white"
                />
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder={t('New password (min 8 chars)', 'Kata sandi baru (min 8 karakter)')}
                  className="min-h-[44px] px-3 rounded-xl bg-[#141824] border border-[#242e44] text-xs text-white"
                />
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={async () => {
                  try {
                    await authService.changePassword({ currentPassword, newPassword });
                    setCurrentPassword('');
                    setNewPassword('');
                    pushNotice(t('Password changed', 'Kata sandi diperbarui'), 'success');
                  } catch (err: any) {
                    pushNotice(err?.message || t('Error', 'Kesalahan'), 'error');
                  }
                }}
              >
                {t('Update Password', 'Perbarui Kata Sandi')}
              </Button>
            </div>

            {/* TOTP 2FA */}
            <div className="rounded-xl border border-[#242e44] bg-[#0e121a] p-3.5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#38bdf8]" />
                  <span className="text-xs font-bold text-white">2FA / TOTP Authenticator</span>
                </div>
                <span className="text-[11px] font-bold text-[#38bdf8]">
                  {mfaDoc?.totpEnabled ? t('Enabled', 'Aktif') : t('Disabled', 'Nonaktif')}
                </span>
              </div>
              {!mfaDoc?.totpEnabled ? (
                !totpDraft ? (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={async () => {
                      const draft = await beginTotpSetup();
                      setTotpDraft(draft);
                    }}
                  >
                    {t('Set Up TOTP 2FA', 'Aktifkan 2FA TOTP')}
                  </Button>
                ) : (
                  <div className="space-y-2.5">
                    <div
                      className="w-36 h-36 bg-white p-2 rounded-xl"
                      dangerouslySetInnerHTML={{ __html: renderQrSvgString(totpDraft.otpAuthUri, 2) }}
                    />
                    <div className="text-[11px] font-mono text-slate-300">
                      {t('Secret', 'Kunci Rahasia')}: {totpDraft.secretBase32}
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={totpVerifyCode}
                        onChange={(e) => setTotpVerifyCode(e.target.value.slice(0, 6))}
                        placeholder={t('6-digit code', 'Kode 6 digit')}
                        className="min-h-[44px] px-3 rounded-xl bg-[#141824] border border-[#242e44] text-xs text-white"
                      />
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={async () => {
                          try {
                            const res = await confirmTotpSetup({ secretBase32: totpDraft.secretBase32, code: totpVerifyCode });
                            setFreshCodes(res.recoveryCodes);
                            setTotpDraft(null);
                            setMfaDoc(await getMfaCredentialDoc(currentUser.id));
                            pushNotice(t('TOTP enabled!', 'TOTP aktif!'), 'success');
                          } catch (err: any) {
                            pushNotice(err?.message || t('Invalid code', 'Kode tidak valid'), 'error');
                          }
                        }}
                      >
                        {t('Verify', 'Verifikasi')}
                      </Button>
                    </div>
                  </div>
                )
              ) : (
                <div className="flex flex-wrap gap-2">
                  <input
                    type="text"
                    value={totpDisableCode}
                    onChange={(e) => setTotpDisableCode(e.target.value.slice(0, 6))}
                    placeholder={t('TOTP code to disable', 'Kode TOTP untuk menonaktifkan')}
                    className="min-h-[44px] px-3 rounded-xl bg-[#141824] border border-[#242e44] text-xs text-white"
                  />
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={async () => {
                      try {
                        await disableTotp({ totpCode: totpDisableCode });
                        setTotpDisableCode('');
                        setMfaDoc(await getMfaCredentialDoc(currentUser.id));
                        pushNotice(t('TOTP disabled.', 'TOTP dinonaktifkan.'), 'info');
                      } catch (err: any) {
                        pushNotice(err?.message || t('Error', 'Kesalahan'), 'error');
                      }
                    }}
                  >
                    {t('Disable TOTP', 'Matikan TOTP')}
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={async () => setFreshCodes(await regenerateRecoveryCodes())}
                  >
                    {t('Regenerate Recovery Codes', 'Buat Ulang Kode Pemulihan')}
                  </Button>
                </div>
              )}
              {freshCodes && (
                <div className="p-2.5 rounded-lg bg-[#141824] text-[11px] font-mono text-amber-200">
                  {freshCodes.join(' · ')}
                </div>
              )}
            </div>

            {/* Passkeys */}
            <div className="rounded-xl border border-[#242e44] bg-[#0e121a] p-3.5 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-white">
                <Fingerprint className="w-4 h-4 text-[#38bdf8]" />
                <span>
                  {t('Passkeys', 'Passkey')} (WebAuthn · {webAuthn.supported ? t('Ready', 'Siap') : t('Unavailable', 'Tidak tersedia')})
                </span>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={passkeyLabel}
                  onChange={(e) => setPasskeyLabel(e.target.value)}
                  placeholder={t('Device label', 'Label perangkat')}
                  className="flex-1 min-h-[44px] px-3 rounded-xl bg-[#141824] border border-[#242e44] text-xs text-white"
                />
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={async () => {
                    try {
                      await registerPasskey(passkeyLabel);
                      setPasskeyLabel('');
                      setMfaDoc(await getMfaCredentialDoc(currentUser.id));
                      pushNotice(t('Passkey added', 'Passkey ditambahkan'), 'success');
                    } catch (err: any) {
                      pushNotice(err?.message || t('Error', 'Kesalahan'), 'error');
                    }
                  }}
                >
                  {t('Add Passkey', 'Tambah Passkey')}
                </Button>
              </div>
              {(mfaDoc?.webauthnCredentials || []).map((pk) => (
                <div key={pk.credentialId} className="flex items-center justify-between text-xs text-slate-300">
                  <span>{pk.label}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={async () => {
                      await removePasskey(pk.credentialId);
                      setMfaDoc(await getMfaCredentialDoc(currentUser.id));
                    }}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              ))}
            </div>

            {/* App Lock PIN */}
            <div className="rounded-xl border border-[#242e44] bg-[#0e121a] p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white">{t('App Lock PIN', 'PIN Kunci Aplikasi')}</span>
                <span className="text-[11px] text-[#38bdf8]">
                  {mfaDoc?.appLockEnabled ? t('Enabled', 'Aktif') : t('Disabled', 'Nonaktif')}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <input
                  type="password"
                  value={appLockPin}
                  onChange={(e) => setAppLockPin(e.target.value.replace(/\D/g, '').slice(0, 8))}
                  placeholder={t('4–8 digit PIN', 'PIN 4–8 digit')}
                  className="min-h-[44px] px-3 rounded-xl bg-[#141824] border border-[#242e44] text-xs text-white"
                />
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={async () => {
                    try {
                      await enableOrUpdateAppLockPin(appLockPin, 5, true);
                      setAppLockPin('');
                      setMfaDoc(await getMfaCredentialDoc(currentUser.id));
                      pushNotice(t('App Lock PIN saved', 'PIN Kunci Aplikasi disimpan'), 'success');
                    } catch (err: any) {
                      pushNotice(err?.message || t('Error', 'Kesalahan'), 'error');
                    }
                  }}
                >
                  {t('Set PIN', 'Atur PIN')}
                </Button>
                {mfaDoc?.appLockEnabled && (
                  <>
                    <Button variant="ghost" size="sm" onClick={() => lockAppNow('manual')}>
                      {t('Lock Now', 'Kunci Sekarang')}
                    </Button>
                    <input
                      type="password"
                      value={appLockDisablePin}
                      onChange={(e) => setAppLockDisablePin(e.target.value.replace(/\D/g, '').slice(0, 8))}
                      placeholder={t('PIN to disable', 'PIN untuk matikan')}
                      className="min-h-[44px] px-2.5 rounded-xl bg-[#141824] border border-[#242e44] text-xs text-white"
                    />
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={async () => {
                        await disableAppLock(false, appLockDisablePin);
                        setAppLockDisablePin('');
                        setMfaDoc(await getMfaCredentialDoc(currentUser.id));
                      }}
                    >
                      {t('Disable', 'Matikan')}
                    </Button>
                  </>
                )}
              </div>
            </div>

            {/* Active Sessions */}
            <div className="rounded-xl border border-[#242e44] bg-[#0e121a] p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4 text-[#38bdf8]" />
                  {txf(lang, "activeSessions", "Sesi Aktif ({sessionsCount})", { sessionsCount: sessions.length })}
                </span>
                {sessions.length > 1 && (
                  <Button variant="ghost" size="sm" onClick={async () => { await revokeAllOtherSessions(); setSessions(await listEnrichedSessions()); }}>
                    {t('Revoke Others', 'Cabut Lainnya')}
                  </Button>
                )}
              </div>
              {sessions.slice(0, 5).map((s) => (
                <div key={s.id} className="flex items-center justify-between text-xs text-slate-300">
                  <span>{s.displayDevice} {s.isCurrent ? t('(Current)', '(Saat ini)') : ''}</span>
                  {!s.isCurrent && (
                    <Button variant="ghost" size="sm" onClick={async () => { await revokeSessionAndLog(s.id); setSessions(await listEnrichedSessions()); }}>
                      {t('Revoke', 'Cabut')}
                    </Button>
                  )}
                </div>
              ))}
            </div>

            <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-[#38bdf8]" />
              <span>App Check: {appCheck.mode} · {t('Audit entries', 'Entri audit')}: {auditLogs.length}</span>
            </div>
          </div>
        )}
      </SettingsCard>
    </div>
  );
};
