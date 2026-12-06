import React, { useEffect, useState } from 'react';
import { Bell, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import {
  DefaultImageQuality,
  FullUserSettingsState,
  GenderOption,
  NewFollowerNotice,
  PlaybackTimerOption,
  ReplyLikeAudience,
  WatermarkPlacement,
} from '../../config/settingsSchema';
import { authService, AuthUser } from '../../services';
import { idbGetAll } from '../../services/local/indexedDb';
import {
  getNotificationPreferences,
  setChannelNotificationRule,
} from '../../services/notificationDigestService';
import { updateSettingsGroup } from '../../services/settingsService';
import { ChannelNotificationRuleMode, Language } from '../../types';
import { Button } from '../common/Button';
import { RadioGroup, Switch } from '../common/Controls';
import { Modal } from '../common/Overlays';
import { CompactListActionRow, SettingsSectionGroup } from './SettingsRowPrimitive';
import { tx, txf } from '../../i18n';

interface BaseProps {
  lang: Language;
}

export const ChannelNotificationRulesModal: React.FC<
  BaseProps & {
    isOpen: boolean;
    onClose: () => void;
    currentUser: AuthUser | null;
    onNotice: (text: string, tone?: 'success' | 'error' | 'info') => void;
  }
> = ({ isOpen, onClose, lang, currentUser, onNotice }) => {
  const t = (en: string, idText: string) => tx(lang, en, idText);
  const uid = currentUser?.id || '';
  const [channels, setChannels] = useState<Array<{ id: string; name: string }>>([]);
  const [rules, setRules] = useState<Record<string, ChannelNotificationRuleMode>>({});

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    const load = async () => {
      const [subs, chs, prefs] = await Promise.all([
        idbGetAll<{ subscriberId: string; channelId?: string; channelName?: string }>('subscriptions').catch(() => []),
        idbGetAll<{ id: string; name?: string }>('channels').catch(() => []),
        uid ? getNotificationPreferences(uid).catch(() => null) : Promise.resolve(null),
      ]);
      if (!active) return;
      const chMap = new Map(chs.map((c) => [c.id, c.name || c.id]));
      const mySubs = subs.filter((s) => !uid || s.subscriberId === uid);
      const list = mySubs
        .map((s) => ({
          id: s.channelId || '',
          name: s.channelName || chMap.get(s.channelId || '') || s.channelId || t('Channel', 'Kanal'),
        }))
        .filter((x) => Boolean(x.id));
      setChannels(list);
      const nextRules: Record<string, ChannelNotificationRuleMode> = {};
      if (prefs?.channelRules) {
        Object.values(prefs.channelRules).forEach((r) => {
          nextRules[r.channelId] = r.rule;
        });
      }
      setRules(nextRules);
    };
    void load();
    return () => {
      active = false;
    };
  }, [isOpen, uid]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={t('Channel settings', 'Pengaturan channel')} size="lg">
      <div className="space-y-3">
        <p className="text-xs text-slate-400">
          {t(
            'Manage notification delivery for each subscribed channel.',
            'Kelola pengiriman notifikasi untuk setiap channel yang Anda ikuti.'
          )}
        </p>
        {!uid ? (
          <p className="text-xs text-slate-400 py-6 text-center">
            {t(
              'Sign in to customize per-channel notification alerts.',
              'Masuk ke akun untuk mengatur notifikasi per channel.'
            )}
          </p>
        ) : channels.length === 0 ? (
          <p className="text-xs text-slate-400 py-6 text-center">
            {t('You have not subscribed to any channels yet.', 'Anda belum mengikuti channel mana pun.')}
          </p>
        ) : (
          <div className="space-y-2 max-h-80 overflow-y-auto">
            {channels.map((ch) => {
              const mode: ChannelNotificationRuleMode = rules[ch.id] || 'all';
              return (
                <div
                  key={ch.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#242e44] bg-[#0e121a] p-3"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Bell className="w-4 h-4 text-[#38bdf8] shrink-0" aria-hidden="true" />
                    <span className="text-sm font-medium text-white truncate">{ch.name}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {(['all', 'digest', 'mute'] as ChannelNotificationRuleMode[]).map((opt) => (
                      <Button
                        key={opt}
                        size="sm"
                        variant={mode === opt ? 'primary' : 'secondary'}
                        onClick={async () => {
                          await setChannelNotificationRule({
                            uid,
                            channelId: ch.id,
                            channelName: ch.name,
                            rule: opt,
                          });
                          setRules((prev) => ({ ...prev, [ch.id]: opt }));
                          onNotice(txf(lang, "updated", "{name} diperbarui", { name: ch.name }), 'success');
                        }}
                      >
                        {opt === 'all' ? t('All', 'Semua') : opt === 'digest' ? t('Digest', 'Ringkasan') : t('Mute', 'Bisukan')}
                      </Button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Modal>
  );
};

export const CertificationStatusModal: React.FC<
  BaseProps & {
    isOpen: boolean;
    onClose: () => void;
    currentUser: AuthUser | null;
    status: 'unverified' | 'pending' | 'verified';
    onNotice: (text: string, tone?: 'success' | 'error' | 'info') => void;
    onNavigateStudio: () => void;
  }
> = ({ isOpen, onClose, lang, currentUser, status, onNotice, onNavigateStudio }) => {
  const t = (en: string, idText: string) => tx(lang, en, idText);
  const hasProfile = Boolean(currentUser?.displayName);
  const effectiveStatus = currentUser?.isVerified ? 'verified' : status;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={t('KuroTube Certification', 'Sertifikasi KuroTube')}>
      <div className="space-y-4 text-sm text-slate-300">
        <div className="flex items-center gap-3 rounded-xl border border-[#242e44] bg-[#0e121a] p-3.5">
          <ShieldCheck
            className={`w-6 h-6 shrink-0 ${
              effectiveStatus === 'verified' ? 'text-emerald-400' : 'text-[#38bdf8]'
            }`}
            aria-hidden="true"
          />
          <div>
            <div className="font-semibold text-white">
              {effectiveStatus === 'verified'
                ? t('Verified Creator Account', 'Akun Kreator Terverifikasi')
                : effectiveStatus === 'pending'
                  ? t('Verification Under Review', 'Pengajuan Sedang Ditinjau')
                  : t('Not Yet Certified', 'Belum Tersertifikasi')}
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {t(
                'KuroTube Certification confirms authentic creators, original channels, and trusted partners.',
                'Sertifikasi KuroTube menandai kreator asli, channel resmi, dan mitra terpercaya di KuroTube.'
              )}
            </p>
          </div>
        </div>

        <div className="space-y-2 rounded-xl border border-[#242e44] bg-[#090d16] p-3.5 text-xs">
          <div className="font-semibold text-slate-200">{t('Eligibility Checklist', 'Syarat Kelayakan')}</div>
          <div className="flex items-center gap-2 text-slate-300">
            <CheckCircle2 className={`w-4 h-4 ${hasProfile ? 'text-emerald-400' : 'text-slate-600'}`} aria-hidden="true" />
            <span>{t('Completed KuroTube profile & nickname', 'Profil & nama panggilan KuroTube lengkap')}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <CheckCircle2
              className={`w-4 h-4 ${authService.getCurrentUser() ? 'text-emerald-400' : 'text-slate-600'}`}
              aria-hidden="true"
            />
            <span>{t('Signed-in KuroTube account in good standing', 'Akun KuroTube aktif dan patuh pedoman')}</span>
          </div>
        </div>

        <div className="flex flex-wrap justify-end gap-2">
          <Button variant="secondary" onClick={onNavigateStudio}>
            {t('Open Creator Studio', 'Buka Studio Kreator')}
          </Button>
          {effectiveStatus === 'unverified' && (
            <Button
              variant="primary"
              onClick={async () => {
                await updateSettingsGroup('account-profile', { creatorCertificationStatus: 'pending' });
                onNotice(
                  t('Certification request submitted for review.', 'Pengajuan sertifikasi KuroTube dikirim.'),
                  'success'
                );
                onClose();
              }}
            >
              {t('Apply for Certification', 'Ajukan Sertifikasi')}
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
};

export const AntiHarassmentSubmenuModal: React.FC<
  BaseProps & {
    isOpen: boolean;
    onClose: () => void;
    msg: FullUserSettingsState['message-settings'];
  }
> = ({ isOpen, onClose, lang, msg }) => {
  const t = (en: string, idText: string) => tx(lang, en, idText);
  const [editingRule, setEditingRule] = useState<'comments' | 'opinion' | 'dm' | null>(null);
  const labelFor = (val: 'everyone' | 'followed') =>
    val === 'followed' ? t('Followed', 'Yang Diikuti') : t('Everyone', 'Semua orang');

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {
        setEditingRule(null);
        onClose();
      }}
      title={t('Anti-Harassment & Interaction', 'Anti-Pelecehan & Interaksi')}
      size="lg"
    >
      <div className="space-y-4">
        <SettingsSectionGroup title={t('Short-term Protection', 'Perlindungan Jangka Pendek')}>
          <div className="px-4 py-3 flex items-center justify-between gap-3">
            <span className="text-sm font-medium text-slate-100">
              {t('One-click Anti-Harassment', 'Anti-Pelecehan Sekali Klik')}
            </span>
            <Switch
              checked={Boolean(msg.oneClickAntiHarassment)}
              ariaLabel={t('One-click Anti-Harassment', 'Anti-Pelecehan Sekali Klik')}
              testId="s04-09-one-click"
              onChange={(oneClickAntiHarassment) =>
                void updateSettingsGroup('message-settings', { oneClickAntiHarassment })
              }
            />
          </div>
        </SettingsSectionGroup>
        <p className="text-xs text-slate-400 px-1 leading-relaxed">
          {t(
            'After enabling, only receive private messages, danmu, and comments from followed users, and no longer receive @ mentions.',
            'Saat aktif, hanya terima pesan pribadi, danmu, dan komentar dari pengguna yang diikuti, dan nonaktifkan sebutan @.'
          )}
        </p>

        <SettingsSectionGroup title={t('Continuous Care', 'Perlindungan Berkelanjutan')}>
          <CompactListActionRow
            label={t('Who can post comments', 'Siapa yang boleh berkomentar')}
            valueLabel={labelFor(msg.whoCanPostComments)}
            onClick={() => setEditingRule(editingRule === 'comments' ? null : 'comments')}
          />
          {editingRule === 'comments' && (
            <div className="p-3.5 bg-[#090d16]">
              <RadioGroup<'everyone' | 'followed'>
                value={msg.whoCanPostComments}
                testIdPrefix="s04-09-comments"
                options={[
                  { value: 'everyone', label: t('Everyone', 'Semua orang') },
                  { value: 'followed', label: t('Followed', 'Yang Diikuti') },
                ]}
                onChange={(whoCanPostComments) => {
                  void updateSettingsGroup('message-settings', { whoCanPostComments });
                  setEditingRule(null);
                }}
              />
            </div>
          )}

          <CompactListActionRow
            label={t('Who can post danmu', 'Siapa yang boleh mengirim danmu')}
            valueLabel={labelFor(msg.whoCanPostOpinion)}
            onClick={() => setEditingRule(editingRule === 'opinion' ? null : 'opinion')}
          />
          {editingRule === 'opinion' && (
            <div className="p-3.5 bg-[#090d16]">
              <RadioGroup<'everyone' | 'followed'>
                value={msg.whoCanPostOpinion}
                testIdPrefix="s04-09-opinion"
                options={[
                  { value: 'everyone', label: t('Everyone', 'Semua orang') },
                  { value: 'followed', label: t('Followed', 'Yang Diikuti') },
                ]}
                onChange={(whoCanPostOpinion) => {
                  void updateSettingsGroup('message-settings', { whoCanPostOpinion });
                  setEditingRule(null);
                }}
              />
            </div>
          )}

          <CompactListActionRow
            label={t('Who can send private messages', 'Siapa yang boleh mengirim pesan pribadi')}
            valueLabel={labelFor(msg.whoCanSendPrivateMessages)}
            onClick={() => setEditingRule(editingRule === 'dm' ? null : 'dm')}
          />
          {editingRule === 'dm' && (
            <div className="p-3.5 bg-[#090d16]">
              <RadioGroup<'everyone' | 'followed'>
                value={msg.whoCanSendPrivateMessages}
                testIdPrefix="s04-09-dm"
                options={[
                  { value: 'everyone', label: t('Everyone', 'Semua orang') },
                  { value: 'followed', label: t('Followed', 'Yang Diikuti') },
                ]}
                onChange={(whoCanSendPrivateMessages) => {
                  void updateSettingsGroup('message-settings', { whoCanSendPrivateMessages });
                  setEditingRule(null);
                }}
              />
            </div>
          )}
        </SettingsSectionGroup>
      </div>
    </Modal>
  );
};

export const OtherSettingsPickers: React.FC<
  BaseProps & {
    other: FullUserSettingsState['other-settings'];
    nickname: string;
    watermarkOpen: boolean;
    onCloseWatermark: () => void;
    imageQualityOpen: boolean;
    onCloseImageQuality: () => void;
    timerOpen: boolean;
    onCloseTimer: () => void;
    sleepReminderOpen: boolean;
    onCloseSleepReminder: () => void;
  }
> = ({
  lang,
  other,
  nickname,
  watermarkOpen,
  onCloseWatermark,
  imageQualityOpen,
  onCloseImageQuality,
  timerOpen,
  onCloseTimer,
  sleepReminderOpen,
  onCloseSleepReminder,
}) => {
  const t = (en: string, idText: string) => tx(lang, en, idText);

  return (
    <>
      <Modal
        isOpen={watermarkOpen}
        onClose={onCloseWatermark}
        title={t('Image watermark settings', 'Pengaturan watermark gambar')}
      >
        <div className="space-y-4">
          <p className="text-xs text-slate-400">
            {t(
              'When enabled, watermarks will be added to images posted in dynamics and comments',
              'Saat diaktifkan, watermark akan ditambahkan ke gambar yang diposting di komentar dan aktivitas.'
            )}
          </p>
          <RadioGroup<WatermarkPlacement>
            value={other.imageWatermarkPlacement}
            testIdPrefix="s05-02"
            options={[
              { value: 'disabled', label: t('Disabled', 'Nonaktif') },
              { value: 'center', label: t('Center of image', 'Tengah gambar') },
              { value: 'right_bottom', label: t('Right bottom of image', 'Kanan bawah gambar') },
            ]}
            onChange={(imageWatermarkPlacement) =>
              void updateSettingsGroup('other-settings', { imageWatermarkPlacement })
            }
          />
          <div className="relative h-28 rounded-xl border border-[#242e44] bg-gradient-to-br from-[#141824] via-[#1b2438] to-[#0f172a] overflow-hidden flex items-center justify-center">
            <span className="text-[11px] text-slate-400">
              {t('Watermark Live Preview', 'Pratinjau Langsung Watermark')}
            </span>
            {other.imageWatermarkPlacement === 'center' && (
              <span className="absolute inset-0 flex items-center justify-center text-sm font-black tracking-wide text-white/60 pointer-events-none">
                KuroTube @{nickname}
              </span>
            )}
            {other.imageWatermarkPlacement === 'right_bottom' && (
              <span className="absolute bottom-2.5 right-3 text-xs font-bold text-white/80 bg-black/50 px-2 py-0.5 rounded pointer-events-none">
                KuroTube @{nickname}
              </span>
            )}
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={imageQualityOpen}
        onClose={onCloseImageQuality}
        title={t('Default Image Quality', 'Kualitas Gambar Bawaan')}
      >
        <RadioGroup<DefaultImageQuality>
          value={other.defaultImageQuality}
          testIdPrefix="other-image-quality"
          options={[
            {
              value: 'high',
              label: t('High', 'Tinggi'),
              description: t('High (Better quality, clearer images)', 'Tinggi (Kualitas lebih baik, gambar lebih jernih)'),
            },
            {
              value: 'normal',
              label: t('Normal', 'Normal'),
              description: t('Normal (Less data, faster loading)', 'Normal (Hemat kuota, muat lebih cepat)'),
            },
            {
              value: 'auto',
              label: t('Auto', 'Otomatis'),
              description: t(
                'Auto (High quality on Wi-Fi, normal on mobile data)',
                'Otomatis (Tinggi saat Wi-Fi, normal saat data seluler)'
              ),
            },
          ]}
          onChange={(defaultImageQuality) => {
            void updateSettingsGroup('other-settings', { defaultImageQuality });
            onCloseImageQuality();
          }}
        />
      </Modal>

      <Modal isOpen={timerOpen} onClose={onCloseTimer} title={t('Timer', 'Timer Pemutaran')}>
        <div className="space-y-3">
          <RadioGroup<PlaybackTimerOption>
            value={other.playbackTimerOption}
            testIdPrefix="s05-06"
            options={[
              { value: 'disabled', label: t('Disabled', 'Nonaktif') },
              { value: '15', label: t('15 minutes', '15 menit') },
              { value: '30', label: t('30 minutes', '30 menit') },
              { value: '60', label: t('60 minutes', '60 menit') },
              { value: '120', label: t('120 minutes', '120 menit') },
              { value: 'custom', label: t('Custom', 'Kustom') },
            ]}
            onChange={(playbackTimerOption) =>
              void updateSettingsGroup('other-settings', { playbackTimerOption })
            }
          />
          {other.playbackTimerOption === 'custom' && (
            <label className="flex items-center gap-2 text-xs text-slate-300 pt-1">
              <Clock className="w-4 h-4 text-[#38bdf8]" aria-hidden="true" />
              <span>{t('Custom minutes (1–600):', 'Menit kustom (1–600):')}</span>
              <input
                type="number"
                min={1}
                max={600}
                value={other.playbackTimerCustomMinutes}
                onChange={(e) =>
                  void updateSettingsGroup('other-settings', {
                    playbackTimerCustomMinutes: Math.max(1, Math.min(600, Number(e.target.value) || 30)),
                  })
                }
                className="w-24 min-h-[44px] px-2.5 rounded-xl bg-[#141824] border border-[#242e44] text-white"
              />
            </label>
          )}
        </div>
      </Modal>

      <Modal
        isOpen={sleepReminderOpen}
        onClose={onCloseSleepReminder}
        title={t('Sleep Reminder', 'Pengingat Tidur')}
      >
        <RadioGroup<'disabled' | '21:00' | '22:00' | '23:00' | '00:00'>
          value={other.sleepReminderOption}
          testIdPrefix="other-sleep-reminder"
          options={[
            { value: 'disabled', label: t('Do Not Remind', 'Jangan Ingatkan') },
            { value: '21:00', label: '21:00' },
            { value: '22:00', label: '22:00' },
            { value: '23:00', label: '23:00' },
            { value: '00:00', label: '00:00' },
          ]}
          onChange={(sleepReminderOption) => {
            void updateSettingsGroup('other-settings', { sleepReminderOption });
            if (sleepReminderOption === 'disabled') {
              void updateSettingsGroup('time-management', { bedtimeReminderEnabled: false });
            } else {
              const hh = Number(sleepReminderOption.split(':')[0]) || 22;
              void updateSettingsGroup('time-management', {
                bedtimeReminderEnabled: true,
                bedtimeStartHour: hh,
                bedtimeStartMinute: 0,
              });
            }
            onCloseSleepReminder();
          }}
        />
      </Modal>
    </>
  );
};

export type InteractionAudienceModalKey = 'replies' | 'likes' | 'followers' | 'gender' | null;

export const SimpleChoicePickerModal: React.FC<
  BaseProps & {
    activeModal: InteractionAudienceModalKey;
    onClose: () => void;
    gender: GenderOption;
    msg: FullUserSettingsState['message-settings'];
  }
> = ({ lang, activeModal, onClose, gender, msg }) => {
  const t = (en: string, idText: string) => tx(lang, en, idText);
  if (!activeModal) return null;

  const title =
    activeModal === 'gender'
      ? t('Gender', 'Jenis kelamin')
      : activeModal === 'replies'
        ? t('Replies & @', 'Balasan & @')
        : activeModal === 'likes'
          ? t('Likes', 'Suka')
          : t('New Followers', 'Pengikut Baru');

  return (
    <Modal isOpen={true} onClose={onClose} title={title}>
      {activeModal === 'gender' && (
        <RadioGroup<GenderOption>
          value={gender}
          testIdPrefix="gender"
          options={[
            { value: 'male', label: t('Male', 'Laki-laki') },
            { value: 'female', label: t('Female', 'Perempuan') },
            { value: 'non_binary', label: t('Non-binary', 'Non-biner') },
            { value: 'prefer_not_to_say', label: t('Prefer not to say', 'Memilih tidak menyebutkan') },
          ]}
          onChange={(nextGender) => {
            void updateSettingsGroup('account-profile', { gender: nextGender });
            onClose();
          }}
        />
      )}
      {activeModal === 'replies' && (
        <RadioGroup<ReplyLikeAudience>
          value={msg.repliesAndMentions}
          testIdPrefix="s04-04"
          options={[
            { value: 'everyone', label: t('Everyone', 'Semua orang') },
            { value: 'followed_users', label: t('Followed Users', 'Pengguna yang Diikuti') },
            { value: 'disabled_all', label: t('Disabled All', 'Nonaktifkan Semua') },
          ]}
          onChange={(repliesAndMentions) => {
            void updateSettingsGroup('message-settings', { repliesAndMentions });
            onClose();
          }}
        />
      )}
      {activeModal === 'likes' && (
        <RadioGroup<ReplyLikeAudience>
          value={msg.likesNotification}
          testIdPrefix="s04-05"
          options={[
            { value: 'everyone', label: t('Everyone', 'Semua orang') },
            { value: 'followed_users', label: t('Followed Users', 'Pengguna yang Diikuti') },
            { value: 'disabled_all', label: t('Disabled All', 'Nonaktifkan Semua') },
          ]}
          onChange={(likesNotification) => {
            void updateSettingsGroup('message-settings', { likesNotification });
            onClose();
          }}
        />
      )}
      {activeModal === 'followers' && (
        <RadioGroup<NewFollowerNotice>
          value={msg.newFollowers}
          testIdPrefix="s04-06"
          options={[
            { value: 'recent_notification', label: t('Receive Notifications', 'Terima Notifikasi') },
            { value: 'never', label: t('Never Mind', 'Abaikan') },
            { value: 'remind_me', label: t('Remind Me', 'Ingatkan Saya') },
          ]}
          onChange={(newFollowers) => {
            void updateSettingsGroup('message-settings', { newFollowers });
            onClose();
          }}
        />
      )}
    </Modal>
  );
};
