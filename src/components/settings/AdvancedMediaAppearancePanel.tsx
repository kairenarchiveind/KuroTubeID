import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  Bell,
  Check,
  Download,
  HelpCircle,
  Keyboard,
  Palette,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  DEFAULT_SHORTCUTS,
  FullUserSettingsState,
  MotionPreference,
  ShortcutBinding,
  ThemeMode,
} from '../../config/settingsSchema';
import { updateSettingsGroup } from '../../services/settingsService';
import { AuthUser } from '../../services';
import { useAppStore } from '../../store/useAppStore';
import { SUPPORTED_LANGUAGES } from '../../i18n/localeRegistry';
import { CountryFlagIcon } from '../video/CountryFlagIcon';
import { usePerformance } from '../../context/PerformanceContext';
import { useSound } from '../../hooks/useSound';
import { exportFullUserDataJson } from '../../services/wellbeingService';
import { exportSubscriptionsToOpml, triggerTextFileDownload } from '../../utils/libraryPortability';
import { getFollowedChannels } from '../../services/videoService';
import {
  generateDigestBundle,
  getNotificationPreferences,
  getWebPushCapabilityStatus,
  requestAndSaveWebPushPermission,
  saveNotificationPreferences,
} from '../../services/notificationDigestService';
import { autoCorrectForegroundForContrast, computeContrastRatio } from '../../utils/contrast';
import { useToastStore } from '../../store/useToastStore';
import { Language, NotificationPreferencesDoc, PerformanceMode } from '../../types';
import { Button } from '../common/Button';
import { RadioGroup, Slider, Switch } from '../common/Controls';
import { OpmlImportModal } from '../common/OpmlImportModal';
import { SettingsCard, SettingsToggleRow } from './SettingsRowPrimitive';
import { localizeEqPresetLabel, localizeShortcutActionLabel, tx, txf } from '../../i18n';

interface AdvMediaProps {
  tabSlug:
    | 'adv-appearance'
    | 'adv-language-region'
    | 'adv-player'
    | 'adv-audio'
    | 'adv-subtitles'
    | 'adv-danmaku'
    | 'adv-background-playback'
    | 'adv-data-storage'
    | 'adv-notifications'
    | 'adv-about';
  settings: FullUserSettingsState;
  lang: Language;
  currentUser: AuthUser | null;
}

export const AdvancedMediaAppearancePanel: React.FC<AdvMediaProps> = ({
  tabSlug,
  settings,
  lang,
  currentUser,
}) => {
  const navigate = useNavigate();
  const addToast = useToastStore((s) => s.addToast);
  const perf = usePerformance();
  const { enabled: sfxEnabled, masterVolume, setEnabled: setSfxEnabled, setMasterVolume } = useSound();
  const mascotAnim = useAppStore((s) => s.mascotAnimationEnabled);
  const toggleMascotAnim = useAppStore((s) => s.toggleMascotAnimation);
  const companion = useAppStore((s) => s.companionEnabled);
  const toggleCompanion = useAppStore((s) => s.toggleCompanionEnabled);

  const adv = settings.advanced;
  const t = (en: string, idText: string) => tx(lang, en, idText);

  const [capturingAction, setCapturingAction] = useState<ShortcutBinding['action'] | null>(null);
  const [shortcutHelpOpen, setShortcutHelpOpen] = useState(false);
  const [shortcutConflictMsg, setShortcutConflictMsg] = useState('');
  const [opmlOpen, setOpmlOpen] = useState(false);
  const [notifPrefs, setNotifPrefs] = useState<NotificationPreferencesDoc | null>(null);
  const [aiTranslationHelpOpen, setAiTranslationHelpOpen] = useState(false);
  const [inlineNotice, setInlineNotice] = useState<{ tone: 'success' | 'error' | 'info'; text: string } | null>(null);

  const pushNotice = (text: string, tone: 'success' | 'error' | 'info' = 'info') => {
    setInlineNotice({ tone, text });
    addToast(text, tone);
  };

  useEffect(() => {
    setInlineNotice(null);
  }, [tabSlug]);

  useEffect(() => {
    if (tabSlug === 'adv-notifications' && currentUser?.id) {
      void getNotificationPreferences(currentUser.id).then(setNotifPrefs).catch(() => {});
    }
  }, [tabSlug, currentUser?.id]);

  // Shortcut key remapping capture with conflict detection & swap (B-02)
  useEffect(() => {
    if (!capturingAction) return;
    const handler = (e: KeyboardEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.key === 'Escape') {
        setCapturingAction(null);
        return;
      }
      const keyName = e.key === ' ' ? 'Space' : e.key.toLowerCase();
      const targetCurrent = adv.keyboardShortcuts.find((s) => s.action === capturingAction);
      const conflictItem = adv.keyboardShortcuts.find(
        (s) => s.action !== capturingAction && s.key.toLowerCase() === keyName.toLowerCase()
      );
      const updated = adv.keyboardShortcuts.map((s) => {
        if (s.action === capturingAction) return { ...s, key: keyName };
        if (conflictItem && s.action === conflictItem.action && targetCurrent) {
          return { ...s, key: targetCurrent.key };
        }
        return s;
      });
      void updateSettingsGroup('advanced', { keyboardShortcuts: updated });
      setCapturingAction(null);
      if (conflictItem) {
        const conflictLabel = localizeShortcutActionLabel(conflictItem.action, lang);
        const msg = txf(lang, "swappedWith", "Menukar \"{keyName}\" dengan \"{conflictLabel}\".", { keyName: keyName.toUpperCase(), conflictLabel });
        setShortcutConflictMsg(msg);
        pushNotice(msg, 'info');
      } else {
        setShortcutConflictMsg('');
        pushNotice(txf(lang, "shortcutUpdatedTo", "Pintasan diubah menjadi \"{keyName}\"", { keyName }), 'success');
      }
    };
    window.addEventListener('keydown', handler, true);
    return () => window.removeEventListener('keydown', handler, true);
  }, [capturingAction, adv.keyboardShortcuts, lang]);

  if (tabSlug === 'adv-appearance') {
    const contrast = computeContrastRatio(adv.accentColor, adv.surfaceColor);
    const lowContrast = contrast < 4.5;

    return (
      <div className="space-y-4">
        <SettingsCard title={t('Appearance & Theme Studio', 'Tampilan & Studio Tema')}>
          <RadioGroup<ThemeMode>
            label={t('Color Theme', 'Tema Warna')}
            value={adv.theme}
            options={[
              { value: 'dark', label: t('Dark (Default)', 'Gelap (Bawaan)') },
              { value: 'light', label: t('Light', 'Terang') },
              { value: 'amoled', label: t('AMOLED Pure Black', 'Hitam Murni AMOLED') },
              { value: 'high_contrast', label: t('High Contrast (WCAG AAA)', 'Kontras Tinggi (WCAG AAA)') },
            ]}
            onChange={(theme) => void updateSettingsGroup('advanced', { theme })}
          />

          <RadioGroup<MotionPreference>
            label={t('Motion & Animations', 'Gerak & Animasi')}
            value={adv.motionMode}
            options={[
              { value: 'full', label: t('Full Animations', 'Animasi Penuh') },
              { value: 'reduced', label: t('Reduced Motion', 'Kurangi Gerakan') },
              { value: 'off', label: t('Off (No Transitions)', 'Nonaktif (Tanpa Transisi)') },
            ]}
            onChange={(motionMode) => void updateSettingsGroup('advanced', { motionMode })}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#242e44] bg-[#0e121a] p-3 space-y-2">
              <div className="text-xs font-bold text-slate-200">{t('Text Size Scaling', 'Ukuran Teks')}</div>
              <div className="flex flex-wrap gap-1.5">
                {[100, 115, 130, 150].map((pct) => (
                  <Button
                    key={pct}
                    size="sm"
                    variant={adv.fontScalePercent === pct ? 'primary' : 'secondary'}
                    onClick={() => void updateSettingsGroup('advanced', { fontScalePercent: pct })}
                  >
                    {pct}%
                  </Button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#242e44] bg-[#0e121a] p-3 space-y-2">
              <div className="text-xs font-bold text-slate-200">{t('Touch Target Size', 'Ukuran Area Sentuh')}</div>
              <div className="flex gap-2">
                {(['44px', '56px'] as const).map((sz) => (
                  <Button
                    key={sz}
                    size="sm"
                    variant={adv.touchTargetSize === sz ? 'primary' : 'secondary'}
                    onClick={() => void updateSettingsGroup('advanced', { touchTargetSize: sz })}
                  >
                    {sz === '44px' ? '44px (AA)' : t('56px (Large)', '56px (Besar)')}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#242e44] bg-[#0e121a] p-3 space-y-2">
            <div className="text-xs font-bold text-slate-200">{t('Layout Density', 'Kepadatan Tata Letak')}</div>
            <div className="flex flex-wrap gap-2">
              {([
                { value: 'comfortable', label: t('Comfortable (Default)', 'Nyaman (Bawaan)') },
                { value: 'compact', label: t('Compact', 'Padat') },
              ] as const).map((opt) => (
                <Button
                  key={opt.value}
                  size="sm"
                  data-testid={`adv_density_${opt.value}`}
                  variant={adv.density === opt.value ? 'primary' : 'secondary'}
                  onClick={() => void updateSettingsGroup('advanced', { density: opt.value })}
                >
                  {opt.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Theme Studio Customizer with WCAG AA Contrast Checker (B-05) */}
          <div className="rounded-xl border border-[#242e44] bg-[#0e121a] p-3.5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-white">
                <Palette className="w-4 h-4 text-[#38bdf8]" />
                <span>{t('Theme Studio (AA 4.5:1 Contrast Guard)', 'Studio Tema (Penjaga Kontras AA 4.5:1)')}</span>
              </div>
              <span className={`text-xs font-mono font-bold ${lowContrast ? 'text-amber-300' : 'text-emerald-400'}`}>
                {contrast}:1
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs text-slate-300 space-y-1">
                <span>{t('Accent Color', 'Warna Aksen')}</span>
                <input
                  type="color"
                  value={adv.accentColor}
                  onChange={(e) => void updateSettingsGroup('advanced', { accentColor: e.target.value })}
                  className="w-full h-11 rounded-lg bg-[#141824] border border-[#242e44] cursor-pointer"
                />
              </label>
              <label className="text-xs text-slate-300 space-y-1">
                <span>{t('Surface Color', 'Warna Permukaan')}</span>
                <input
                  type="color"
                  value={adv.surfaceColor}
                  onChange={(e) => void updateSettingsGroup('advanced', { surfaceColor: e.target.value })}
                  className="w-full h-11 rounded-lg bg-[#141824] border border-[#242e44] cursor-pointer"
                />
              </label>
            </div>

            {lowContrast && (
              <div
                role="alert"
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-500/50 bg-amber-500/15 p-2.5 text-xs text-amber-200"
              >
                <span className="flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  {txf(lang, "lowContrast1451", "Kontras rendah ({contrast}:1 < 4.5:1 WCAG AA).", { contrast })}
                </span>
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() => {
                    const fixed = autoCorrectForegroundForContrast(adv.accentColor, adv.surfaceColor, 4.5);
                    void updateSettingsGroup('advanced', { accentColor: fixed });
                  }}
                >
                  {t('Auto-fix Contrast', 'Perbaiki Kontras')}
                </Button>
              </div>
            )}
          </div>

          <SettingsToggleRow
            testId="adv_mascot_anim"
            label={t('Tako Mascot Animations', 'Animasi Maskot Tako')}
            checked={mascotAnim}
            onChange={() => toggleMascotAnim()}
          />
          <SettingsToggleRow
            testId="adv_mascot_companion"
            label={t('Corner Companion Buddy', 'Pendamping Sudut Tako')}
            checked={companion}
            onChange={() => toggleCompanion()}
          />
        </SettingsCard>
      </div>
    );
  }

  if (tabSlug === 'adv-language-region') {
    const languageOptions = SUPPORTED_LANGUAGES.map((meta) => ({
      code: meta.code,
      label: meta.nativeName,
      sublabel: meta.englishName,
      countryCode: meta.countryCode,
    }));

    return (
      <div className="space-y-5">
        <div className="space-y-1.5">
          <div className="px-1 flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-400">
              {t('App Language', 'Bahasa Aplikasi')}
            </span>
          </div>
          <div
            role="radiogroup"
            aria-label={t('App Language', 'Bahasa Aplikasi')}
            className="rounded-2xl border border-[#1e2638] bg-[#0e131e]/95 divide-y divide-[#1a2234] overflow-hidden"
          >
            {languageOptions.map((opt) => {
              const selected = adv.language === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  data-testid={`language-option-${opt.code}`}
                  onClick={() => void updateSettingsGroup('advanced', { language: opt.code })}
                  className={`kuro-touch-target w-full min-h-[54px] flex items-center justify-between gap-3 px-4 py-3 text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38bdf8] ${
                    selected ? 'bg-[#152033]' : 'hover:bg-[#151c2c] active:bg-[#1a2336]'
                  }`}
                >
                  <div className="min-w-0 flex items-center gap-3">
                    <CountryFlagIcon
                      countryOrLang={opt.countryCode}
                      className="w-6 h-[18px] shrink-0"
                    />
                    <div className="min-w-0 flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
                      <span
                        className={`text-[15px] font-medium truncate ${
                          selected ? 'text-white' : 'text-slate-200'
                        }`}
                      >
                        {opt.label}
                      </span>
                      {opt.sublabel !== opt.label && (
                        <span className="text-xs text-slate-400 truncate">
                          {opt.sublabel}
                        </span>
                      )}
                    </div>
                  </div>
                  {selected && (
                    <Check className="w-5 h-5 text-[#38bdf8] shrink-0" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="px-1 flex items-center gap-1.5">
            <span className="text-xs font-medium text-slate-400">
              {t('AI Translation', 'Terjemahan AI')}
            </span>
            <button
              type="button"
              data-testid="ai-translation-help-button"
              aria-label={t('About AI Translation', 'Tentang Terjemahan AI')}
              aria-expanded={aiTranslationHelpOpen}
              onClick={() => setAiTranslationHelpOpen((prev) => !prev)}
              className="p-1 -my-1 rounded-full text-slate-400 hover:text-slate-200 hover:bg-[#151c2c] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
            >
              <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {aiTranslationHelpOpen && (
            <div className="rounded-xl border border-[#242e44] bg-[#0e1524] px-3.5 py-2.5 text-xs text-slate-300 leading-relaxed">
              {t(
                'Automatically translates video titles, descriptions, and posts into your chosen App Language when supported.',
                'Menerjemahkan judul, deskripsi video, dan postingan secara otomatis ke Bahasa Aplikasi pilihan Anda bila tersedia.'
              )}
            </div>
          )}

          <div className="rounded-2xl border border-[#1e2638] bg-[#0e131e]/95 overflow-hidden">
            <div className="flex items-center justify-between gap-4 px-4 py-3.5">
              <div className="min-w-0 flex-1">
                <div className="text-[15px] font-medium text-slate-100">
                  {t('Always translate posts', 'Selalu terjemahkan postingan')}
                </div>
                <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                  {t(
                    'Posts will be translated into your selected language when possible.',
                    'Postingan akan diterjemahkan ke bahasa pilihan Anda bila tersedia.'
                  )}
                </p>
              </div>
              <Switch
                checked={Boolean(adv.alwaysTranslatePosts)}
                onChange={(alwaysTranslatePosts) =>
                  void updateSettingsGroup('advanced', { alwaysTranslatePosts })
                }
                ariaLabel={t('Always translate posts', 'Selalu terjemahkan postingan')}
                testId="setting-always-translate-posts"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (tabSlug === 'adv-player') {
    return (
      <SettingsCard title={t('Player & Remappable Keyboard Shortcuts', 'Pemutar & Pintasan Keyboard')}>
        <div className="rounded-xl border border-[#242e44] bg-[#0e121a] p-3.5 space-y-2">
          <div className="text-xs font-bold text-slate-200">{t('Default Playback Speed', 'Kecepatan Bawaan')}</div>
          <div className="flex flex-wrap gap-2">
            {[0.5, 0.75, 1, 1.25, 1.5, 2].map((spd) => (
              <Button
                key={spd}
                size="sm"
                variant={adv.defaultPlaybackSpeed === spd ? 'primary' : 'secondary'}
                onClick={() => void updateSettingsGroup('advanced', { defaultPlaybackSpeed: spd })}
              >
                {spd}x
              </Button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#242e44] bg-[#0e121a] p-3.5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <Keyboard className="w-4 h-4 text-[#38bdf8]" />
              <span>{t('Remappable Player Shortcuts', 'Kustomisasi Pintasan Pemutar')}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setShortcutHelpOpen((v) => !v)}
              >
                {shortcutHelpOpen ? t('Hide "?" Guide', 'Tutup Panduan "?"') : t('Shortcut "?" Guide', 'Panduan "?"')}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setShortcutConflictMsg('');
                  void updateSettingsGroup('advanced', {
                    keyboardShortcuts: DEFAULT_SHORTCUTS.map((s) => ({ ...s })),
                  });
                }}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {t('Reset', 'Reset')}
              </Button>
            </div>
          </div>

          {shortcutConflictMsg && (
            <div role="status" className="rounded-lg border border-amber-500/40 bg-amber-500/15 px-3 py-2 text-xs text-amber-200">
              {shortcutConflictMsg}
            </div>
          )}

          {shortcutHelpOpen && (
            <div className="rounded-lg border border-[#242e44] bg-[#141824] p-3 text-xs text-slate-300 space-y-1">
              <div className="font-bold text-white">{t('In-Player Shortcut Cheat Sheet', 'Panduan Pintasan Pemutar')}</div>
              <p className="text-slate-400">
                {t(
                  'Press "?" anytime in the video player to open all shortcuts. Click any row below and press a new key to remap (conflicts automatically swap).',
                  'Tekan "?" kapan saja di pemutar video untuk membuka daftar pintasan. Klik baris di bawah lalu tekan tombol baru (konflik otomatis bertukar).'
                )}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {adv.keyboardShortcuts.map((sc) => (
              <button
                key={sc.action}
                type="button"
                onClick={() => setCapturingAction(sc.action)}
                className="min-h-[44px] flex items-center justify-between px-3 rounded-xl border border-[#242e44] bg-[#141824] text-xs text-slate-200 hover:border-[#38bdf8] cursor-pointer"
              >
                <span>{localizeShortcutActionLabel(sc.action, lang)}</span>
                <kbd className="px-2 py-0.5 rounded bg-[#0e121a] border border-slate-600 font-mono text-[#38bdf8]">
                  {capturingAction === sc.action ? t('Press key...', 'Tekan tombol...') : sc.key.toUpperCase()}
                </kbd>
              </button>
            ))}
          </div>
        </div>
      </SettingsCard>
    );
  }

  if (tabSlug === 'adv-audio') {
    const eqBands = adv.audioEqualizerCustomBands || [0, 0, 0, 0, 0];
    const eqLabels = ['60Hz', '230Hz', '910Hz', '3.6kHz', '14kHz'];

    return (
      <SettingsCard title={t('Audio & Sound Effects', 'Audio & Efek Suara')}>
        <SettingsToggleRow
          testId="adv_sfx_enabled"
          label={t('UI Sound Effects (Kawaii SFX)', 'Efek Suara Antarmuka')}
          checked={sfxEnabled}
          onChange={(val) => setSfxEnabled(val)}
        />
        <Slider
          label={t('SFX Master Volume', 'Volume Efek Suara')}
          min={0}
          max={100}
          value={Math.round(masterVolume * 100)}
          valueText={`${Math.round(masterVolume * 100)}%`}
          onChange={(v) => setMasterVolume(v / 100)}
        />
        <SettingsToggleRow
          testId="adv_audio_norm"
          label={t('Volume Normalization', 'Normalisasi Volume Otomatis')}
          checked={adv.audioNormalization}
          onChange={(audioNormalization) => void updateSettingsGroup('advanced', { audioNormalization })}
        />
        <div className="space-y-3 rounded-xl border border-[#242e44] bg-[#0e121a] p-3.5">
          <div className="text-xs font-bold text-slate-200">{t('Equalizer Preset', 'Preset Equalizer')}</div>
          <div className="flex flex-wrap gap-2">
            {(['flat', 'anime_vocals', 'bass_boost', 'concert', 'night'] as const).map((eq) => (
              <Button
                key={eq}
                size="sm"
                variant={adv.audioEqualizerPreset === eq ? 'primary' : 'secondary'}
                onClick={() => void updateSettingsGroup('advanced', { audioEqualizerPreset: eq })}
              >
                {localizeEqPresetLabel(eq, lang)}
              </Button>
            ))}
          </div>
          <div className="pt-2 border-t border-[#242e44] space-y-2">
            <div className="text-xs font-semibold text-slate-300">{t('5-Band Custom Equalizer (dB)', 'Equalizer Kustom 5-Band (dB)')}</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {eqLabels.map((hz, idx) => (
                <Slider
                  key={hz}
                  label={hz}
                  min={-12}
                  max={12}
                  step={1}
                  value={eqBands[idx] ?? 0}
                  valueText={`${(eqBands[idx] ?? 0) >= 0 ? '+' : ''}${eqBands[idx] ?? 0} dB`}
                  onChange={(val) => {
                    const next = [...eqBands];
                    next[idx] = val;
                    void updateSettingsGroup('advanced', { audioEqualizerCustomBands: next });
                  }}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" size="sm" onClick={() => navigate('/study')}>
            {t('Open Study Mode (Bilingual Audio/Subs)', 'Buka Mode Belajar (Audio/Takarir)')}
          </Button>
          <Button variant="secondary" size="sm" onClick={() => navigate('/settings/notification?highlight=S03-16')}>
            {t('Watch on TV Alerts', 'Notifikasi Tonton di TV')}
          </Button>
        </div>
      </SettingsCard>
    );
  }

  if (tabSlug === 'adv-subtitles') {
    return (
      <SettingsCard title={t('Subtitles, SDH & Accessibility Tracks', 'Subtitle, SDH & Jalur Akses')}>
        <SettingsToggleRow
          testId="adv_sub_auto"
          label={t('Always show captions when available', 'Selalu tampilkan takarir jika tersedia')}
          checked={adv.subtitlesAutoEnable}
          onChange={(subtitlesAutoEnable) => {
            void updateSettingsGroup('advanced', { subtitlesAutoEnable });
          }}
        />
        <SettingsToggleRow
          testId="adv_sub_sdh"
          label={t('Prefer SDH Captions (Deaf/Hard-of-Hearing)', 'Utamakan Takarir SDH')}
          checked={adv.sdhCaptionsPreferred}
          onChange={(sdhCaptionsPreferred) => {
            void updateSettingsGroup('advanced', { sdhCaptionsPreferred });
          }}
        />
        <SettingsToggleRow
          testId="adv_sub_ad"
          label={t('Prefer Audio Description Track', 'Utamakan Jalur Deskripsi Audio')}
          checked={adv.audioDescriptionPreferred}
          onChange={(audioDescriptionPreferred) => {
            void updateSettingsGroup('advanced', { audioDescriptionPreferred });
          }}
        />
        <SettingsToggleRow
          testId="adv_sub_sign"
          label={t('Show Sign Language PIP Overlay when available', 'Tampilkan Overlay Bahasa Isyarat jika tersedia')}
          checked={adv.signLanguageOverlayPreferred}
          onChange={(signLanguageOverlayPreferred) =>
            void updateSettingsGroup('advanced', { signLanguageOverlayPreferred })
          }
        />
        <Slider
          label={t('Caption Font Size', 'Ukuran Font Takarir')}
          min={75}
          max={200}
          step={25}
          value={adv.subtitleFontSizePercent}
          valueText={`${adv.subtitleFontSizePercent}%`}
          onChange={(subtitleFontSizePercent) =>
            void updateSettingsGroup('advanced', { subtitleFontSizePercent })
          }
        />
      </SettingsCard>
    );
  }

  if (tabSlug === 'adv-danmaku') {
    return (
      <SettingsCard title="Danmaku">
        <SettingsToggleRow
          testId="adv_danmaku_default"
          label={t('Enable live Danmaku by default', 'Aktifkan Danmaku otomatis di pemutar')}
          checked={adv.danmakuDefaultEnabled}
          onChange={(danmakuDefaultEnabled) => void updateSettingsGroup('advanced', { danmakuDefaultEnabled })}
        />
        <Slider
          label={t('Danmaku Opacity', 'Opasitas Danmaku')}
          min={20}
          max={100}
          step={10}
          value={Math.round(adv.danmakuOpacity * 100)}
          valueText={`${Math.round(adv.danmakuOpacity * 100)}%`}
          onChange={(v) => void updateSettingsGroup('advanced', { danmakuOpacity: v / 100 })}
        />
      </SettingsCard>
    );
  }

  if (tabSlug === 'adv-background-playback') {
    return (
      <SettingsCard title={t('Background Playback', 'Pemutaran Latar Belakang')}>
        <SettingsToggleRow
          testId="adv_bg_play"
          label={t('Continue audio when switching tabs/minimizing', 'Lanjutkan pemutaran di latar belakang')}
          checked={adv.backgroundPlayback}
          onChange={(backgroundPlayback) => void updateSettingsGroup('advanced', { backgroundPlayback })}
        />
        <SettingsToggleRow
          testId="adv_audio_only"
          label={t('Audio-Only Bandwidth Mode', 'Mode Audio Saja')}
          checked={adv.audioOnlyMode}
          onChange={(audioOnlyMode) => void updateSettingsGroup('advanced', { audioOnlyMode })}
        />
      </SettingsCard>
    );
  }

  if (tabSlug === 'adv-data-storage') {
    return (
      <div className="space-y-4">
        <SettingsCard title={t('Performance Engine & Data Export/Import', 'Mesin Performa & Ekspor/Impor Data')}>
          <div className="flex flex-wrap gap-2">
            {([
              { id: 'auto', label: t('Auto', 'Otomatis') },
              { id: 'smooth', label: t('Smooth 60fps', 'Lancar 60fps') },
              { id: 'battery_saver', label: t('Battery Saver', 'Hemat Baterai') },
              { id: 'max_quality', label: t('Max Quality', 'Kualitas Maks') },
            ] as { id: PerformanceMode; label: string }[]).map((modeOpt) => (
              <Button
                key={modeOpt.id}
                size="sm"
                data-testid={`adv_perf_mode_${modeOpt.id}`}
                variant={perf.mode === modeOpt.id ? 'primary' : 'secondary'}
                onClick={() => perf.setMode(modeOpt.id)}
              >
                {modeOpt.label}
              </Button>
            ))}
          </div>
          <SettingsToggleRow
            testId="adv_perf_autodegrade"
            label={t('Auto FPS Watchdog Guard', 'Penjaga Stabilitas FPS Otomatis')}
            checked={perf.autoDegradeEnabled}
            onChange={(enabled) => perf.setAutoDegradeEnabled(enabled)}
          />
          <SettingsToggleRow
            testId="adv_perf_prefetch"
            label={t('Predictive Feed Prefetch', 'Pra-muat Umpan Prediktif')}
            checked={perf.prefetchEnabled}
            onChange={(enabled) => perf.setPrefetchEnabled(enabled)}
          />
          <div className="flex flex-wrap gap-2 pt-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={async () => {
                const json = await exportFullUserDataJson();
                triggerTextFileDownload(`kurotube-backup-${Date.now()}.json`, json, 'application/json');
                pushNotice(t('Account data exported', 'Data akun diekspor'), 'success');
              }}
            >
              <Download className="w-4 h-4" />
              {t('Export JSON', 'Ekspor JSON')}
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={async () => {
                const ch = currentUser ? await getFollowedChannels() : [];
                triggerTextFileDownload('kurotube-subs.opml', exportSubscriptionsToOpml(ch), 'text/xml');
                pushNotice(t('Subscriptions exported as OPML', 'Langganan diekspor sebagai OPML'), 'success');
              }}
            >
              {t('Export OPML', 'Ekspor OPML')}
            </Button>
            <Button variant="secondary" size="sm" onClick={() => setOpmlOpen(true)}>
              {t('Import OPML', 'Impor OPML')}
            </Button>
          </div>
          {inlineNotice && (
            <div
              data-testid="settings_inline_feedback"
              role="status"
              className="rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3 py-2 text-xs text-emerald-200 mt-2"
            >
              {inlineNotice.text}
            </div>
          )}
        </SettingsCard>
        <OpmlImportModal
          open={opmlOpen}
          followedChannelIds={[]}
          onClose={() => setOpmlOpen(false)}
          onImported={() => pushNotice(t('OPML imported', 'OPML diimpor'), 'success')}
        />
      </div>
    );
  }

  if (tabSlug === 'adv-notifications') {
    const cap = getWebPushCapabilityStatus(lang);
    return (
      <SettingsCard title={t('Smart Digest, Quiet Hours & Web Push', 'Ringkasan Cerdas, Jam Tenang & Push')}>
        <p className="text-xs text-slate-400">{cap.statusMessage}</p>
        {inlineNotice && (
          <div
            data-testid="settings_inline_feedback"
            role="status"
            className="rounded-xl border border-[#38bdf8]/40 bg-[#2596be]/15 px-3 py-2 text-xs text-sky-200"
          >
            {inlineNotice.text}
          </div>
        )}
        {currentUser && notifPrefs && (
          <div className="flex flex-wrap gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={async () => {
                await saveNotificationPreferences(currentUser.id, { quietHoursEnabled: !notifPrefs.quietHoursEnabled });
                setNotifPrefs(await getNotificationPreferences(currentUser.id));
              }}
            >
              <Bell className="w-4 h-4" />
              {notifPrefs.quietHoursEnabled ? t('Quiet Hours: ON', 'Jam Tenang: AKTIF') : t('Quiet Hours: OFF', 'Jam Tenang: NONAKTIF')}
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={async () => {
                await generateDigestBundle({ uid: currentUser.id, previewOnly: false });
                pushNotice(t('Digest generated', 'Ringkasan dibuat'), 'success');
              }}
            >
              <Sparkles className="w-4 h-4" />
              {t('Generate Digest Now', 'Buat Ringkasan Sekarang')}
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={async () => {
                const res = await requestAndSaveWebPushPermission(currentUser.id, lang);
                pushNotice(res.status.statusMessage, 'info');
              }}
            >
              {t('Enable Web Push', 'Aktifkan Web Push')}
            </Button>
          </div>
        )}
      </SettingsCard>
    );
  }

  // adv-about
  return (
    <SettingsCard title={t('Legal, Help & App Info', 'Legal, Bantuan & Info Aplikasi')}>
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" size="sm" onClick={() => navigate('/help')}>
          {t('Help Center (FAQ)', 'Pusat Bantuan (FAQ)')}
        </Button>
        <Button variant="secondary" size="sm" onClick={() => navigate('/terms')}>
          {t('Terms of Service', 'Ketentuan Layanan')}
        </Button>
        <Button variant="secondary" size="sm" onClick={() => navigate('/privacy')}>
          {t('Privacy Policy', 'Kebijakan Privasi')}
        </Button>
        <Button variant="secondary" size="sm" onClick={() => navigate('/guidelines')}>
          {t('Community Guidelines', 'Pedoman Komunitas')}
        </Button>
      </div>
    </SettingsCard>
  );
};
