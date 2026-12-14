import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Clock,
  Copy,
  Download,
  ExternalLink,
  FileText,
  HardDrive,
  HelpCircle,
  Info,
  MessageSquarePlus,
  RefreshCw,
  ShieldCheck,
  Sliders,
  Terminal,
  Upload,
} from 'lucide-react';
import {
  AudioDynamicMode,
  ChecklistSettingItem,
  CHECKLIST_ITEMS,
  ColorFilterMode,
  DownloadResolution,
  FullUserSettingsState,
  HideControlsDelay,
  HomepageAutoplayMode,
  PipSizeOption,
  SingleColumnAutoplayMode,
} from '../../config/settingsSchema';
import {
  DeviceStorageSummary,
  FeedbackDoc,
  getDeviceStorageSummary,
  resolveEffectiveDownloadQuality,
  submitUserFeedback,
  updateSettingsGroup,
} from '../../services/settingsService';
import { useToastStore } from '../../store/useToastStore';
import { enSeed, getLocaleUi, tx, txf, type LocaleBundle } from '../../i18n';
import type { Language } from '../../types';
import { Button } from '../common/Button';
import { RadioGroup, Slider } from '../common/Controls';
import { Modal } from '../common/Overlays';
import {
  CompactListActionRow,
  CompactListToggleRow,
  formatBytesDisplay,
  SettingsActionRow,
  SettingsCard,
  SettingsSectionGroup,
} from './SettingsRowPrimitive';

interface CategoryPanel7to12Props {
  categorySlug: string;
  settings: FullUserSettingsState;
  lang: Language;
  highlightSettingId?: string | null;
  onNavigateTab?: (slug: string) => void;
}

const labelOf = (item: ChecklistSettingItem, lang: Language) =>
  tx(lang, item.labelEn, item.labelId);
const descOf = (item: ChecklistSettingItem, lang: Language) =>
  tx(lang, item.descriptionEn, item.descriptionId);

export const SettingsCategories7to12: React.FC<CategoryPanel7to12Props> = ({
  categorySlug,
  settings,
  lang,
  highlightSettingId,
}) => {
  const navigate = useNavigate();
  const addToast = useToastStore((s) => s.addToast);
  const t = (en: string, idText: string) => tx(lang, en, idText);
  const items = useMemo(
    () => CHECKLIST_ITEMS.filter((i) => i.groupId === categorySlug).sort((a, b) => a.orderIndex - b.orderIndex),
    [categorySlug]
  );

  // Category 7 Playback modals
  const [playbackModal, setPlaybackModal] = useState<
    'single_col' | 'homepage_autoplay' | 'double_tap' | 'pip_size' | 'color_filters' | null
  >(null);

  // Category 9 Downloads state
  const [storageSummary, setStorageSummary] = useState<DeviceStorageSummary | null>(null);
  const [dlQualityOpen, setDlQualityOpen] = useState(false);
  const [deleteAllOpen, setDeleteAllOpen] = useState(false);
  const [downloadStats, setDownloadStats] = useState<{ count: number; totalBytes: number }>({
    count: 0,
    totalBytes: 0,
  });

  // Category 10 Livestream info modal
  const [livestreamInfoModal, setLivestreamInfoModal] = useState<'S10-02' | 'S10-03' | 'S10-04' | null>(null);

  // Category 11 Accessibility hide controls modal
  const [hideControlsOpen, setHideControlsOpen] = useState(false);

  // Category 12 Help & Policy states
  const [feedbackCat, setFeedbackCat] = useState<FeedbackDoc['category']>('bug');
  const [feedbackSubject, setFeedbackSubject] = useState('');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [feedbackEmail, setFeedbackEmail] = useState('');
  const [feedbackScreenshot, setFeedbackScreenshot] = useState<string | null>(null);
  const [attachDiagnostics, setAttachDiagnostics] = useState(true);
  const [feedbackSubmitting, setFeedbackSubmitting] = useState(false);
  const [feedbackError, setFeedbackError] = useState('');
  const [feedbackSubmittedRef, setFeedbackSubmittedRef] = useState<string | null>(null);
  const [diagCopied, setDiagCopied] = useState(false);
  const [feedbackSubViewOpen, setFeedbackSubViewOpen] = useState(false);
  const [aboutModalOpen, setAboutModalOpen] = useState(false);
  const [updateCheckStatus, setUpdateCheckStatus] = useState<string>('');
  const [licenseSearch, setLicenseSearch] = useState('');
  const [inlineNotice, setInlineNotice] = useState<{ tone: 'success' | 'error' | 'info'; text: string } | null>(null);

  const pushNotice = (text: string, tone: 'success' | 'error' | 'info' = 'info') => {
    setInlineNotice({ tone, text });
    addToast(text, tone);
  };

  useEffect(() => {
    setInlineNotice(null);
    setFeedbackSubViewOpen(false);
  }, [categorySlug]);

  useEffect(() => {
    if (!feedbackSubViewOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFeedbackSubViewOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [feedbackSubViewOpen]);

  useEffect(() => {
    if (categorySlug === 'downloads') {
      void getDeviceStorageSummary()
        .then((res) => setStorageSummary(res))
        .catch(() => setStorageSummary(null));
      try {
        const raw = localStorage.getItem('kurotube_offline_downloads');
        const list = raw ? JSON.parse(raw) : [];
        if (Array.isArray(list)) {
          const totalBytes = list.reduce(
            (sum: number, item: any) =>
              sum +
              (Number(item?.fileSizeBytes) || Number(item?.sizeBytes) || Number(item?.size) || 25 * 1024 * 1024),
            0
          );
          setDownloadStats({ count: list.length, totalBytes });
        }
      } catch {
        setDownloadStats({ count: 0, totalBytes: 0 });
      }
    }
  }, [categorySlug]);

  // =====================================================================
  // CATEGORY 7: PLAYBACK (Matches screenshot 6_248441bc.png)
  // =====================================================================
  if (categorySlug === 'playback') {
    const pb = settings.playback;
    const pipSupported = typeof document !== 'undefined' && Boolean(document.pictureInPictureEnabled);

    const singleColLabel =
      pb.singleColumnFeedAutoplay === 'wifi_only'
        ? t('Wi-Fi Only', 'Hanya Wi-Fi')
        : pb.singleColumnFeedAutoplay === 'off'
          ? t('Off', 'Nonaktif')
          : t('Enable Auto-Play', 'Aktifkan Putar Otomatis');

    const homeAutoplayLabel =
      pb.homepageAutoplayMode === 'always'
        ? t('Always Auto-Play', 'Selalu Putar Otomatis')
        : pb.homepageAutoplayMode === 'off'
          ? t('Off', 'Nonaktif')
          : t('Auto-Play on Wi-Fi/Data-Free/Mobile', 'Putar Otomatis di Wi-Fi/Bebas Kuota/Seluler');

    const pipSizeLabel =
      pb.defaultPipSize === 'compact'
        ? t('Compact', 'Ringkas')
        : pb.defaultPipSize === 'large'
          ? t('Large', 'Besar')
          : t('Default', 'Bawaan');

    const colorFilterLabel =
      pb.colorFiltersMode === 'grayscale'
        ? t('Grayscale', 'Skala Abu-abu')
        : pb.colorFiltersMode === 'protanopia'
          ? t('Protanopia (Red-Weak)', 'Protanopia (Lemah Merah)')
          : pb.colorFiltersMode === 'deuteranopia'
            ? t('Deuteranopia (Green-Weak)', 'Deuteranopia (Lemah Hijau)')
            : pb.colorFiltersMode === 'tritanopia'
              ? t('Tritanopia (Blue-Weak)', 'Tritanopia (Lemah Biru)')
              : t('Off', 'Nonaktif');

    return (
      <div className="space-y-4">
        <SettingsSectionGroup title={t('Autoplay Settings', 'Pengaturan Putar Otomatis')}>
          <CompactListToggleRow
            testId="playback-autoplay-mobile"
            label={t('Auto-Play under mobile data', 'Putar Otomatis dengan data seluler')}
            checked={Boolean(pb.autoplayUnderMobileData)}
            onChange={(autoplayUnderMobileData) =>
              void updateSettingsGroup('playback', { autoplayUnderMobileData })
            }
          />
          <CompactListToggleRow
            testId="playback-autoplay-videopage"
            label={t('Auto-play on video page', 'Putar otomatis di halaman video')}
            subtitle={t('Start playback when entering video details', 'Mulai pemutaran saat membuka halaman detail video')}
            checked={Boolean(pb.autoplayOnVideoPage)}
            onChange={(autoplayOnVideoPage) =>
              void updateSettingsGroup('playback', { autoplayOnVideoPage })
            }
          />
          <CompactListToggleRow
            testId="playback-auto-fullscreen"
            label={t('Auto-fullscreen on video page', 'Layar penuh otomatis di halaman video')}
            subtitle={t('Auto-fullscreen playback on video page', 'Pemutaran layar penuh otomatis di halaman video')}
            checked={Boolean(pb.autoFullscreenOnVideoPage)}
            onChange={(autoFullscreenOnVideoPage) =>
              void updateSettingsGroup('playback', { autoFullscreenOnVideoPage })
            }
          />
          <CompactListActionRow
            testId="playback-single-column"
            label={t(
              'Auto-play videos in dynamic pages',
              'Putar otomatis video di halaman aktivitas'
            )}
            subtitle={singleColLabel}
            onClick={() => setPlaybackModal('single_col')}
          />
          <CompactListActionRow
            testId="playback-homepage-autoplay"
            label={t('Homepage Auto-play', 'Putar Otomatis Beranda')}
            subtitle={homeAutoplayLabel}
            onClick={() => setPlaybackModal('homepage_autoplay')}
          />
          <CompactListToggleRow
            testId="setting-S07-01"
            label={t('Autoplay next video', 'Putar otomatis video berikutnya')}
            subtitle={t(
              'When autoplay is enabled, a suggested video will automatically play next.',
              'Saat putar otomatis aktif, video yang disarankan akan diputar otomatis berikutnya.'
            )}
            checked={pb.autoplayNextVideo}
            highlighted={highlightSettingId === 'S07-01'}
            onChange={(autoplayNextVideo) =>
              void updateSettingsGroup('playback', { autoplayNextVideo })
            }
          />
          <CompactListActionRow
            testId="setting-S07-02"
            label={t('Double-tap to seek', 'Ketuk dua kali untuk lewati')}
            subtitle={`${pb.doubleTapSeekSeconds} ${t('seconds', 'detik')}`}
            hideChevron
            highlighted={highlightSettingId === 'S07-02'}
            onClick={() => setPlaybackModal('double_tap')}
          />
          <CompactListToggleRow
            testId="setting-S07-03"
            label={t('Zoom to fill screen', 'Perbesar untuk mengisi layar')}
            subtitle={t(
              'Always zoom so that videos fill the screen in full screen',
              'Selalu perbesar agar video memenuhi layar saat mode layar penuh'
            )}
            checked={pb.zoomToFitScreen}
            highlighted={highlightSettingId === 'S07-03'}
            onChange={(zoomToFitScreen) =>
              void updateSettingsGroup('playback', { zoomToFitScreen })
            }
          />
          <CompactListToggleRow
            testId="setting-S07-04"
            label={t('Picture-in-picture', 'Picture-in-picture')}
            subtitle={
              pipSupported
                ? t(
                    'Tapping Home button while watching continues playback in a miniature player on top of other apps',
                    'Menekan tombol Beranda saat menonton melanjutkan pemutaran di pemutar mini di atas aplikasi lain'
                  )
                : t(
                    'Browser Picture-in-Picture API is unavailable on this browser; fallback mini-player stays active.',
                    'API Picture-in-Picture browser tidak tersedia di perangkat ini; pemutar mini dalam aplikasi tetap aktif.'
                  )
            }
            checked={pb.pictureInPictureEnabled}
            highlighted={highlightSettingId === 'S07-04'}
            onChange={(pictureInPictureEnabled) =>
              void updateSettingsGroup('playback', { pictureInPictureEnabled })
            }
          />
        </SettingsSectionGroup>

        <SettingsSectionGroup title={t('PiP Playback', 'Pemutaran PiP')}>
          <CompactListToggleRow
            testId="playback-external-pip"
            label={t('External Auto PiP', 'PiP Otomatis Eksternal')}
            subtitle={t(
              'Automatically opens a mini window when switching out of the app to continue playing videos/live streams',
              'Membuka jendela mini secara otomatis saat beralih keluar aplikasi untuk melanjutkan video/siaran langsung'
            )}
            checked={Boolean(pb.externalAutoPip)}
            onChange={(externalAutoPip) =>
              void updateSettingsGroup('playback', { externalAutoPip })
            }
          />
          <CompactListToggleRow
            testId="playback-internal-pip"
            label={t('Internal Auto PiP', 'PiP Otomatis Internal')}
            subtitle={t(
              'Opens a mini window when navigating to other in-app pages to continue video playback',
              'Membuka jendela mini saat berpindah ke halaman lain di aplikasi untuk melanjutkan pemutaran video'
            )}
            checked={Boolean(pb.internalAutoPip)}
            onChange={(internalAutoPip) =>
              void updateSettingsGroup('playback', { internalAutoPip })
            }
          />
          <CompactListActionRow
            testId="playback-pip-size"
            label={t('Default PiP size', 'Ukuran PiP bawaan')}
            subtitle={t('Double-click the PiP to adjust its size', 'Ketuk dua kali PiP untuk menyesuaikan ukurannya')}
            valueLabel={pipSizeLabel}
            onClick={() => setPlaybackModal('pip_size')}
          />
        </SettingsSectionGroup>

        <SettingsSectionGroup title={t('Background Play', 'Putar di Latar Belakang')}>
          <CompactListToggleRow
            testId="playback-background-play"
            label={t('Background Play', 'Putar di Latar Belakang')}
            subtitle={t(
              'Continue playing video audio when the screen is locked or the app is in the background',
              'Lanjutkan memutar audio video saat layar terkunci atau aplikasi berada di latar belakang'
            )}
            checked={Boolean(settings.advanced.backgroundPlayback)}
            onChange={(backgroundPlayback) =>
              void updateSettingsGroup('advanced', { backgroundPlayback })
            }
          />
        </SettingsSectionGroup>

        <SettingsSectionGroup title={t('Danmu Settings', 'Pengaturan Danmu')}>
          <CompactListToggleRow
            testId="playback-remember-danmu"
            label={t('Remember danmu toggle status', 'Ingat status sakelar danmu')}
            subtitle={t(
              'Danmu toggle status changes will sync to all videos on this device',
              'Perubahan status sakelar danmu akan disinkronkan ke semua video di perangkat ini'
            )}
            checked={Boolean(pb.rememberDanmuStatus)}
            onChange={(rememberDanmuStatus) =>
              void updateSettingsGroup('playback', { rememberDanmuStatus })
            }
          />
          <CompactListToggleRow
            testId="playback-danmu-quick"
            label={t('Danmu Quick Select Feature', 'Fitur Pilih Cepat Danmu')}
            subtitle={t('Tap danmu to like, copy, etc.', 'Ketuk danmu untuk menyukai, menyalin, dll.')}
            checked={Boolean(pb.danmuQuickSelect)}
            onChange={(danmuQuickSelect) =>
              void updateSettingsGroup('playback', { danmuQuickSelect })
            }
          />
        </SettingsSectionGroup>

        <SettingsSectionGroup title={t('Subtitle Settings', 'Pengaturan Subtitle')}>
          <CompactListToggleRow
            testId="playback-subtitle-feedback"
            label={t('Subtitle Feedback Mode', 'Mode Masukan Subtitle')}
            subtitle={t('Enable clickable subtitles for feedback', 'Aktifkan subtitle yang dapat diklik untuk masukan')}
            checked={Boolean(pb.subtitleFeedbackMode)}
            onChange={(subtitleFeedbackMode) =>
              void updateSettingsGroup('playback', { subtitleFeedbackMode })
            }
          />
          <CompactListToggleRow
            testId="playback-subtitle-reposition"
            label={t('Subtitle repositioning', 'Atur ulang posisi subtitle')}
            subtitle={t('Enable to move subtitles', 'Aktifkan untuk menggeser posisi subtitle')}
            checked={Boolean(pb.subtitleRepositioning)}
            onChange={(subtitleRepositioning) =>
              void updateSettingsGroup('playback', { subtitleRepositioning })
            }
          />
        </SettingsSectionGroup>

        <SettingsSectionGroup title={t('Other Settings', 'Pengaturan Lainnya')}>
          <CompactListToggleRow
            testId="playback-gyroscope"
            label={t('Enable gyroscope rotation', 'Aktifkan rotasi giroskop')}
            subtitle={t(
              'Switch between half/full screen player via gyroscope',
              'Beralih antara pemutar setengah/layar penuh melalui giroskop'
            )}
            checked={Boolean(pb.gyroscopeRotation)}
            onChange={(gyroscopeRotation) =>
              void updateSettingsGroup('playback', { gyroscopeRotation })
            }
          />
          <div className="p-3.5">
            <RadioGroup<AudioDynamicMode>
              value={pb.audioDynamicMode}
              testIdPrefix="playback-audio-dynamic"
              options={[
                {
                  value: 'standard',
                  label: t('Standard Mode', 'Mode Standar'),
                  description: t(
                    'Auto-balance volume between different videos',
                    'Seimbangkan volume otomatis antar video yang berbeda'
                  ),
                },
                {
                  value: 'high_dynamic',
                  label: t('High Dynamic Mode', 'Mode Dinamis Tinggi'),
                  description: t(
                    'Retain more sound details, but volume is smaller',
                    'Pertahankan lebih banyak detail suara, tetapi volume lebih pelan'
                  ),
                },
              ]}
              onChange={(audioDynamicMode) =>
                void updateSettingsGroup('playback', { audioDynamicMode })
              }
            />
          </div>
          <CompactListToggleRow
            testId="playback-eye-protection"
            label={t('Eye Protection Mode', 'Mode Perlindungan Mata')}
            checked={Boolean(pb.eyeProtectionMode)}
            onChange={(eyeProtectionMode) =>
              void updateSettingsGroup('playback', { eyeProtectionMode })
            }
          />
          <CompactListToggleRow
            testId="playback-color-filters"
            label={t('Color Filters', 'Filter Warna')}
            subtitle={`${t('Active mode:', 'Mode aktif:')} ${colorFilterLabel}`}
            extraLinkLabel={t('Select filter', 'Pilih filter')}
            onExtraLinkClick={() => setPlaybackModal('color_filters')}
            onLabelClick={() => setPlaybackModal('color_filters')}
            checked={pb.colorFiltersMode !== 'off'}
            onChange={(enabled) =>
              void updateSettingsGroup('playback', {
                colorFiltersMode: enabled
                  ? pb.colorFiltersMode === 'off'
                    ? 'grayscale'
                    : pb.colorFiltersMode
                  : 'off',
              })
            }
          />
          <CompactListToggleRow
            testId="playback-https"
            label={t('Enable HTTPS Playback', 'Aktifkan Pemutaran HTTPS')}
            subtitle={t('Enable Enhanced Security', 'Aktifkan Keamanan Ditingkatkan')}
            checked={Boolean(pb.httpsPlaybackEnabled)}
            onChange={(httpsPlaybackEnabled) =>
              void updateSettingsGroup('playback', { httpsPlaybackEnabled })
            }
          />
        </SettingsSectionGroup>

        {/* Playback Modals */}
        <Modal
          isOpen={playbackModal === 'single_col'}
          onClose={() => setPlaybackModal(null)}
          title={t('Single-column Video Autoplay', 'Putar Otomatis Video Satu Kolom')}
        >
          <RadioGroup<SingleColumnAutoplayMode>
            value={pb.singleColumnFeedAutoplay}
            testIdPrefix="playback-single-col"
            options={[
              { value: 'enable', label: t('Enable Auto-Play', 'Aktifkan Putar Otomatis') },
              { value: 'wifi_only', label: t('Wi-Fi Only', 'Hanya Wi-Fi') },
              { value: 'off', label: t('Off', 'Nonaktif') },
            ]}
            onChange={(singleColumnFeedAutoplay) => {
              void updateSettingsGroup('playback', { singleColumnFeedAutoplay });
              setPlaybackModal(null);
            }}
          />
        </Modal>

        <Modal
          isOpen={playbackModal === 'homepage_autoplay'}
          onClose={() => setPlaybackModal(null)}
          title={t('Homepage Auto-play', 'Putar Otomatis Beranda')}
        >
          <RadioGroup<HomepageAutoplayMode>
            value={pb.homepageAutoplayMode}
            testIdPrefix="playback-home-auto"
            options={[
              {
                value: 'wifi_only',
                label: t('Auto-Play on Wi-Fi/Data-Free/Mobile', 'Putar Otomatis di Wi-Fi/Bebas Kuota/Seluler'),
              },
              { value: 'always', label: t('Always Auto-Play', 'Selalu Putar Otomatis') },
              { value: 'off', label: t('Off', 'Nonaktif') },
            ]}
            onChange={(homepageAutoplayMode) => {
              void updateSettingsGroup('playback', { homepageAutoplayMode });
              setPlaybackModal(null);
            }}
          />
        </Modal>

        <Modal
          isOpen={playbackModal === 'double_tap'}
          onClose={() => setPlaybackModal(null)}
          title={t('Double-tap to seek', 'Ketuk dua kali untuk lewati')}
        >
          <div className="space-y-4 py-1">
            <Slider
              testId="setting-S07-02-slider"
              label={t('Seek duration', 'Durasi lompatan')}
              value={pb.doubleTapSeekSeconds}
              min={5}
              max={60}
              step={5}
              valueText={`${pb.doubleTapSeekSeconds} ${t('seconds', 'detik')}`}
              onChange={(val) =>
                void updateSettingsGroup('playback', {
                  doubleTapSeekSeconds: Math.max(5, Math.min(60, Math.round(val / 5) * 5)),
                })
              }
            />
            <p className="text-xs text-slate-400">
              {t(
                'Applies to double-tap left/right gestures and keyboard seek arrows (5–60 seconds).',
                'Berlaku untuk gestur ketuk ganda kiri/kanan dan tombol panah keyboard (5–60 detik).'
              )}
            </p>
            <div className="flex justify-end">
              <Button variant="primary" size="sm" onClick={() => setPlaybackModal(null)}>
                {t('Done', 'Selesai')}
              </Button>
            </div>
          </div>
        </Modal>

        <Modal
          isOpen={playbackModal === 'pip_size'}
          onClose={() => setPlaybackModal(null)}
          title={t('Default PiP size', 'Ukuran PiP bawaan')}
        >
          <RadioGroup<PipSizeOption>
            value={pb.defaultPipSize}
            testIdPrefix="playback-pip-size-opt"
            options={[
              { value: 'default', label: t('Default', 'Bawaan') },
              { value: 'compact', label: t('Compact', 'Ringkas') },
              { value: 'large', label: t('Large', 'Besar') },
            ]}
            onChange={(defaultPipSize) => {
              void updateSettingsGroup('playback', { defaultPipSize });
              setPlaybackModal(null);
            }}
          />
        </Modal>

        <Modal
          isOpen={playbackModal === 'color_filters'}
          onClose={() => setPlaybackModal(null)}
          title={t('Color Filters', 'Filter Warna')}
        >
          <RadioGroup<ColorFilterMode>
            value={pb.colorFiltersMode}
            testIdPrefix="playback-color-filter-opt"
            options={[
              { value: 'off', label: t('Off', 'Nonaktif') },
              { value: 'grayscale', label: t('Grayscale', 'Skala Abu-abu') },
              { value: 'protanopia', label: t('Protanopia (Red-Weak)', 'Protanopia (Lemah Merah)') },
              { value: 'deuteranopia', label: t('Deuteranopia (Green-Weak)', 'Deuteranopia (Lemah Hijau)') },
              { value: 'tritanopia', label: t('Tritanopia (Blue-Weak)', 'Tritanopia (Lemah Biru)') },
            ]}
            onChange={(colorFiltersMode) => {
              void updateSettingsGroup('playback', { colorFiltersMode });
              setPlaybackModal(null);
            }}
          />
        </Modal>
      </div>
    );
  }

  // =====================================================================
  // CATEGORY 8: DATA SAVING (Matches screenshot 7_9036f861.png top)
  // =====================================================================
  if (categorySlug === 'data-saving') {
    const ds = settings['data-saving'];

    return (
      <div className="space-y-4">
        <SettingsSectionGroup>
          <CompactListToggleRow
            testId="setting-S08-01"
            label={t('Data saving mode', 'Mode hemat kuota')}
            subtitle={t(
              'Automatically adjusts settings to save mobile data',
              'Menyesuaikan pengaturan secara otomatis untuk menghemat data seluler'
            )}
            checked={ds.dataSavingMode}
            highlighted={highlightSettingId === 'S08-01'}
            onChange={(dataSavingMode) =>
              void updateSettingsGroup('data-saving', { dataSavingMode })
            }
          />
        </SettingsSectionGroup>

        <SettingsSectionGroup title={t('Default settings', 'Pengaturan default')}>
          <CompactListToggleRow
            testId="setting-S08-09"
            label={t('Reduce video quality', 'Turunkan kualitas video')}
            checked={ds.reduceVideoQuality}
            highlighted={highlightSettingId === 'S08-09'}
            onChange={(reduceVideoQuality) =>
              void updateSettingsGroup('data-saving', { reduceVideoQuality })
            }
          />
          <CompactListToggleRow
            testId="setting-S08-03"
            label={t('Reduce download quality', 'Turunkan kualitas download')}
            checked={ds.reduceDownloadQuality}
            highlighted={highlightSettingId === 'S08-03'}
            onChange={(reduceDownloadQuality) =>
              void updateSettingsGroup('data-saving', { reduceDownloadQuality })
            }
          />
          <CompactListToggleRow
            testId="setting-S08-02"
            label={t('Reduce Smart downloads quality', 'Turunkan kualitas download cerdas')}
            checked={ds.reduceSmartDownloadQuality}
            highlighted={highlightSettingId === 'S08-02'}
            onChange={(reduceSmartDownloadQuality) =>
              void updateSettingsGroup('data-saving', { reduceSmartDownloadQuality })
            }
          />
          <CompactListToggleRow
            testId="setting-S08-04"
            label={t(
              'Only download over Wi-Fi and unrestricted mobile data',
              'Download hanya melalui Wi-Fi dan data seluler tanpa batas'
            )}
            checked={ds.onlyDownloadOverWifiOrUnrestricted}
            highlighted={highlightSettingId === 'S08-04'}
            onChange={(onlyDownloadOverWifiOrUnrestricted) =>
              void updateSettingsGroup('data-saving', { onlyDownloadOverWifiOrUnrestricted })
            }
          />
          <CompactListToggleRow
            testId="setting-S08-05"
            label={t('Upload over Wi-Fi only', 'Unggah hanya melalui Wi-Fi')}
            checked={ds.uploadOverWifiOnly}
            highlighted={highlightSettingId === 'S08-05'}
            onChange={(uploadOverWifiOnly) =>
              void updateSettingsGroup('data-saving', { uploadOverWifiOnly })
            }
          />
          <CompactListToggleRow
            testId="setting-S08-06"
            label={t('Muted playback in feeds over Wi-Fi only', 'Putar bisu di feed hanya melalui Wi-Fi')}
            checked={ds.mutedPlaybackIfFeedsOverWifiOnly}
            highlighted={highlightSettingId === 'S08-06'}
            onChange={(mutedPlaybackIfFeedsOverWifiOnly) =>
              void updateSettingsGroup('data-saving', { mutedPlaybackIfFeedsOverWifiOnly })
            }
          />
        </SettingsSectionGroup>

        <SettingsSectionGroup title={t('Data monitoring & control', 'Pemantauan & kontrol data')}>
          <CompactListToggleRow
            testId="setting-S08-07"
            label={t('Select quality for every video', 'Pilih kualitas untuk setiap video')}
            checked={ds.selectQualityForEveryVideo}
            highlighted={highlightSettingId === 'S08-07'}
            onChange={(selectQualityForEveryVideo) =>
              void updateSettingsGroup('data-saving', { selectQualityForEveryVideo })
            }
          />
          <CompactListToggleRow
            testId="setting-S08-08"
            label={t('Mobile data usage reminder', 'Pengingat penggunaan data seluler')}
            checked={ds.mobileDataUsageReminder}
            highlighted={highlightSettingId === 'S08-08'}
            onChange={(mobileDataUsageReminder) =>
              void updateSettingsGroup('data-saving', { mobileDataUsageReminder })
            }
          />
        </SettingsSectionGroup>
      </div>
    );
  }

  // =====================================================================
  // CATEGORY 9: DOWNLOADS (Matches screenshot 7_9036f861.png bottom, strict A-ORD-02)
  // =====================================================================
  if (categorySlug === 'downloads') {
    const dl = settings.downloads;
    const effectiveRes = resolveEffectiveDownloadQuality(settings);
    const resolutions: DownloadResolution[] = [144, 240, 360, 480, 720, 1080, 1440];

    const qualityLabel = (res: DownloadResolution) => {
      if (res <= 240) return `${t('Low', 'Rendah')} (${res}p)`;
      if (res <= 480) return `${t('Medium', 'Sedang')} (${res}p)`;
      if (res <= 720) return `${t('High', 'Tinggi')} (${res}p)`;
      return `${t('Ultra HD', 'Ultra HD')} (${res}p)`;
    };

    const internalTotal = storageSummary?.internalTotalBytes || 32 * 1024 * 1024 * 1024;
    const internalUsed = storageSummary?.internalUsedBytes || 0;
    const internalFree = storageSummary?.internalFreeBytes ?? Math.max(0, internalTotal - internalUsed);
    const internalPct = Math.min(100, Math.max(2, Math.round((internalUsed / Math.max(1, internalTotal)) * 100)));

    const sdTotal = storageSummary?.sdTotalBytes || 0;
    const sdUsed = storageSummary?.sdUsedBytes || 0;
    const sdFree = storageSummary?.sdFreeBytes || 0;
    const sdPct = sdTotal > 0 ? Math.min(100, Math.max(2, Math.round((sdUsed / sdTotal) * 100))) : 0;

    const handleDeleteAllDownloads = async () => {
      try {
        localStorage.setItem('kurotube_offline_downloads', '[]');
        if (typeof caches !== 'undefined') {
          const names = await caches.keys().catch(() => []);
          for (const n of names) {
            if (n.toLowerCase().includes('downloads')) {
              await caches.delete(n).catch(() => false);
            }
          }
        }
        window.dispatchEvent(new Event('kurotube:downloads-updated'));
        setDownloadStats({ count: 0, totalBytes: 0 });
        const refreshed = await getDeviceStorageSummary().catch(() => null);
        if (refreshed) setStorageSummary(refreshed);
        pushNotice(t('All offline downloads deleted.', 'Semua unduhan offline dihapus.'), 'success');
      } finally {
        setDeleteAllOpen(false);
      }
    };

    return (
      <div className="space-y-4">
        {inlineNotice && (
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
        )}

        <SettingsSectionGroup title={t('Download', 'Download')}>
          {/* 1. S09-01 Download quality */}
          <CompactListActionRow
            testId="setting-S09-01"
            label={t('Download quality', 'Kualitas download')}
            subtitle={
              effectiveRes !== dl.downloadQuality
                ? `${qualityLabel(dl.downloadQuality)} · ${txf(lang, "effectiveCapP", "Batas efektif: {effectiveRes}p", { effectiveRes })}`
                : qualityLabel(dl.downloadQuality)
            }
            hideChevron
            highlighted={highlightSettingId === 'S09-01'}
            onClick={() => setDlQualityOpen(true)}
          />

          {/* 2. S09-02 Download over Wi-Fi only */}
          <CompactListToggleRow
            testId="setting-S09-02"
            label={t('Download over Wi-Fi only', 'Download melalui Wi-Fi saja')}
            checked={dl.downloadOverWifiOnly}
            highlighted={highlightSettingId === 'S09-02'}
            onChange={(downloadOverWifiOnly) =>
              void updateSettingsGroup('downloads', { downloadOverWifiOnly })
            }
          />

          {/* 3. S09-03 Recommended downloads */}
          <CompactListToggleRow
            testId="setting-S09-03"
            label={t('Recommended downloads', 'Rekomendasikan download')}
            checked={dl.recommendedDownloads}
            highlighted={highlightSettingId === 'S09-03'}
            onChange={(recommendedDownloads) =>
              void updateSettingsGroup('downloads', { recommendedDownloads })
            }
          />

          {/* 4. S09-04 Use SD card */}
          <CompactListToggleRow
            testId="setting-S09-04"
            label={t('Use SD card', 'Gunakan kartu SD')}
            subtitle={
              storageSummary?.hasSdCard
                ? t('Download videos to SD card', 'Download video ke kartu SD')
                : t(
                    'Download videos to SD card (no removable SD card detected on this device)',
                    'Download video ke kartu SD (kartu SD eksternal tidak terdeteksi di perangkat ini)'
                  )
            }
            checked={Boolean(storageSummary?.hasSdCard && settings.device.useSdCard)}
            disabled={!storageSummary?.hasSdCard}
            highlighted={highlightSettingId === 'S09-04'}
            onChange={(useSdCard) => void updateSettingsGroup('device', { useSdCard })}
          />

          {/* Download help */}
          <CompactListActionRow
            testId="setting-S09-download-help"
            label={t('Download help', 'Bantuan mendownload')}
            subtitle={t(
              'Find answers to your questions about downloading videos',
              'Temukan jawaban untuk pertanyaan Anda tentang mendownload video'
            )}
            hideChevron
            onClick={() => navigate('/help')}
          />

          {/* 5. S09-05 Delete all downloads */}
          <CompactListActionRow
            testId="setting-S09-05"
            label={t('Delete all downloads', 'Hapus semua hasil download')}
            valueLabel={
              downloadStats.count > 0
                ? `${downloadStats.count} (${formatBytesDisplay(downloadStats.totalBytes)})`
                : undefined
            }
            hideChevron
            highlighted={highlightSettingId === 'S09-05'}
            onClick={() => setDeleteAllOpen(true)}
          />
        </SettingsSectionGroup>

        {/* 6. S09-06 Available storage LAST (A-ORD-02) */}
        <SettingsSectionGroup>
          <div data-testid="setting-S09-06" className="p-4 space-y-5">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-100">
                <HardDrive className="w-4 h-4 text-[#38bdf8]" aria-hidden="true" />
                <span>{t('Available storage', 'Penyimpanan tersedia')}</span>
              </div>
              <div
                role="progressbar"
                aria-label={t('Available storage used', 'Penyimpanan tersedia terpakai')}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={internalPct}
                aria-valuetext={`${formatBytesDisplay(internalUsed)} ${t('used', 'digunakan')}, ${internalFree > 0 ? formatBytesDisplay(internalFree) : '0 GB'} ${t('free', 'kosong')}`}
                className="h-3 w-full rounded-full border border-[#242e44] bg-[#141824] overflow-hidden"
              >
                <div
                  className="h-full bg-gradient-to-r from-[#2596be] to-[#38bdf8]"
                  style={{ width: `${internalPct}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-xs text-slate-300 tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#38bdf8]" aria-hidden="true" />
                  {formatBytesDisplay(internalUsed)} {t('used', 'digunakan')}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  {internalFree > 0 ? formatBytesDisplay(internalFree) : '0 GB'} {t('free', 'kosong')}
                  <span className="w-2.5 h-2.5 rounded-xs bg-slate-500" aria-hidden="true" />
                </span>
              </div>
            </div>

            {storageSummary?.hasSdCard && (
              <div className="space-y-2.5 border-t border-[#1a2234] pt-4" data-testid="sd-card-storage-diagram">
                <div className="text-sm font-semibold text-slate-100">{t('SD Card', 'Kartu SD')}</div>
                <div
                  role="progressbar"
                  aria-label={t('SD card storage used', 'Penyimpanan kartu SD terpakai')}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={sdPct}
                  aria-valuetext={`${formatBytesDisplay(sdUsed)} ${t('used', 'digunakan')}, ${sdFree > 0 ? formatBytesDisplay(sdFree) : '0 GB'} ${t('free', 'kosong')}`}
                  className="h-3 w-full rounded-full border border-[#242e44] bg-[#141824] overflow-hidden"
                >
                  <div
                    className="h-full bg-gradient-to-r from-[#2596be] to-[#38bdf8]"
                    style={{ width: `${sdPct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-slate-300 tabular-nums">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-xs bg-[#38bdf8]" aria-hidden="true" />
                    {formatBytesDisplay(sdUsed)} {t('used', 'digunakan')}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    {sdFree > 0 ? formatBytesDisplay(sdFree) : '0 GB'} {t('free', 'kosong')}
                    <span className="w-2.5 h-2.5 rounded-xs bg-slate-500" aria-hidden="true" />
                  </span>
                </div>
              </div>
            )}
          </div>
        </SettingsSectionGroup>

        {/* Download Quality Picker Modal */}
        <Modal
          isOpen={dlQualityOpen}
          onClose={() => setDlQualityOpen(false)}
          title={t('Download quality', 'Kualitas download')}
        >
          <div className="space-y-3">
            <RadioGroup<string>
              value={String(dl.downloadQuality)}
              testIdPrefix="s09-01-opt"
              options={resolutions.map((res) => ({
                value: String(res),
                label: qualityLabel(res),
              }))}
              onChange={(val) => {
                void updateSettingsGroup('downloads', {
                  downloadQuality: Number(val) as DownloadResolution,
                });
                setDlQualityOpen(false);
              }}
            />
          </div>
        </Modal>

        <Modal
          isOpen={deleteAllOpen}
          onClose={() => setDeleteAllOpen(false)}
          title={t('Delete All Downloads?', 'Hapus Semua Unduhan?')}
          initialFocusSelector="[data-testid='delete-downloads-no']"
          footer={
            <>
              <Button
                variant="secondary"
                testId="delete-downloads-no"
                onClick={() => setDeleteAllOpen(false)}
              >
                {t('No', 'Tidak')}
              </Button>
              <Button
                variant="danger"
                testId="delete-downloads-yes"
                onClick={() => void handleDeleteAllDownloads()}
              >
                {t('Yes', 'Ya')}
              </Button>
            </>
          }
        >
          <p className="text-sm text-slate-300">
            {txf(lang, "removeDownloadedVideoSFromThis", "Hapus {count} video unduhan ({value2}) dari perangkat ini? Daftar simpan & playlist online tetap aman.", { count: downloadStats.count, value2: formatBytesDisplay(downloadStats.totalBytes) })}
          </p>
        </Modal>
      </div>
    );
  }

  // =====================================================================
  // CATEGORY 10: LIVESTREAM (KuroTube-tailored descriptions for S10-01 .. S10-04)
  // =====================================================================
  if (categorySlug === 'livestream') {
    const ls = settings.livestream;
    const infoCopy: Record<'S10-02' | 'S10-03' | 'S10-04', { title: string; body: string }> = {
      'S10-02': {
        title: t('Supporter Ranks & Tier Badges', 'Peringkat Pendukung & Lencana Level'),
        body: t(
          'Active viewers build channel loyalty points during KuroTube live broadcasts to appear on the top supporter board and display channel tier badges. Turning this off hides your rank on the board and disables tier badges.',
          'Penonton aktif mengumpulkan poin dukungan saat siaran berlangsung di KuroTube untuk tampil di papan pendukung teratas dan memakai lencana level. Menonaktifkan opsi ini akan menyembunyikan peringkat serta lencana Anda.'
        ),
      },
      'S10-03': {
        title: t('Live Watch EXP Bonus', 'Bonus EXP Menonton Live'),
        body: t(
          'Your KuroTube account steadily earns bonus EXP while actively watching ongoing live streams.',
          'Akun KuroTube Anda memperoleh tambahan poin EXP secara berkala selama aktif mengikuti tayangan siaran langsung.'
        ),
      },
      'S10-04': {
        title: t('Live Gift & Sticker Highlights', 'Sorotan Hadiah & Stiker Live'),
        body: t(
          'Animated sticker milestones and KuroCoin support gifts sent during a broadcast appear as highlighted notices in the stream chat feed.',
          'Apresiasi berupa stiker animasi maupun kiriman KuroCoin selama siaran akan ditampilkan sebagai sorotan khusus di ruang obrolan.'
        ),
      },
    };

    return (
      <div className="space-y-4">
        <SettingsSectionGroup title={t('Live chat', 'Obrolan langsung')}>
          <CompactListToggleRow
            testId="setting-S10-01"
            label={t('Filter & hold suspicious messages', 'Saring & tahan pesan mencurigakan')}
            subtitle={t(
              'Queue flagged or spammy live chat messages for host approval before they appear on stream',
              'Tahan otomatis pesan obrolan yang terindikasi spam atau tidak pantas agar host meninjau sebelum tampil'
            )}
            checked={ls.holdForReview}
            highlighted={highlightSettingId === 'S10-01'}
            onChange={(holdForReview) =>
              void updateSettingsGroup('livestream', { holdForReview })
            }
          />
          <CompactListToggleRow
            testId="setting-S10-02"
            label={t('Supporter ranks & level badges', 'Peringkat pendukung & lencana level')}
            subtitle={t(
              'Build loyalty points during broadcasts to climb the channel supporter board and show tier badges. Disabling this hides your rank and unlocked badges.',
              'Kumpulkan poin dukungan selama siaran untuk naik ke papan pendukung teratas dan memakai lencana level. Jika dimatikan, peringkat dan lencana Anda disembunyikan.'
            )}
            extraLinkLabel={t('Details', 'Detail')}
            onExtraLinkClick={() => setLivestreamInfoModal('S10-02')}
            checked={ls.topFansLeaderboard}
            highlighted={highlightSettingId === 'S10-02'}
            onChange={(topFansLeaderboard) =>
              void updateSettingsGroup('livestream', { topFansLeaderboard })
            }
          />
          <CompactListToggleRow
            testId="setting-S10-03"
            label={t('Live watch EXP bonus', 'Bonus EXP menonton live')}
            subtitle={t(
              'Collect steady account EXP bonuses while tuned in to active KuroTube streams.',
              'Dapatkan tambahan EXP akun secara berkala selama Anda menyaksikan siaran langsung di KuroTube.'
            )}
            extraLinkLabel={t('Details', 'Detail')}
            onExtraLinkClick={() => setLivestreamInfoModal('S10-03')}
            checked={ls.watchTimeXp}
            highlighted={highlightSettingId === 'S10-03'}
            onChange={(watchTimeXp) =>
              void updateSettingsGroup('livestream', { watchTimeXp })
            }
          />
          <CompactListToggleRow
            testId="setting-S10-04"
            label={t('Live gift & sticker highlights', 'Sorotan hadiah & stiker live')}
            subtitle={t(
              'Show highlighted chat notices when viewers reach KuroCoin gift or animated sticker milestones.',
              'Tampilkan sorotan khusus di ruang obrolan saat penonton mengirim dukungan KuroCoin atau stiker animasi.'
            )}
            extraLinkLabel={t('Details', 'Detail')}
            onExtraLinkClick={() => setLivestreamInfoModal('S10-04')}
            checked={ls.superchatAndStickerCelebrations}
            highlighted={highlightSettingId === 'S10-04'}
            onChange={(superchatAndStickerCelebrations) =>
              void updateSettingsGroup('livestream', { superchatAndStickerCelebrations })
            }
          />
        </SettingsSectionGroup>

        <Modal
          isOpen={livestreamInfoModal !== null}
          onClose={() => setLivestreamInfoModal(null)}
          title={livestreamInfoModal ? infoCopy[livestreamInfoModal].title : ''}
        >
          {livestreamInfoModal && (
            <div className="space-y-4">
              <p className="text-sm text-slate-300 leading-relaxed">{infoCopy[livestreamInfoModal].body}</p>
              <div className="flex justify-end">
                <Button variant="primary" size="sm" onClick={() => setLivestreamInfoModal(null)}>
                  {t('Got it', 'Mengerti')}
                </Button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    );
  }

  // =====================================================================
  // CATEGORY 11: ACCESSIBILITY (Matches screenshot 8_918c5bd6.png bottom)
  // =====================================================================
  if (categorySlug === 'accessibility') {
    const acc = settings.accessibility;
    const hideControlsLabel = (val: HideControlsDelay) => {
      if (val === '5s') return t('After 5 seconds', 'Setelah 5 detik');
      if (val === '10s') return t('After 10 seconds', 'Setelah 10 detik');
      if (val === '30s') return t('After 30 seconds', 'Setelah 30 detik');
      return t('Never', 'Tidak pernah');
    };

    return (
      <div className="space-y-4">
        <SettingsSectionGroup title={t('Accessibility', 'Aksesibilitas')}>
          <CompactListToggleRow
            testId="setting-S11-01"
            label={t('Accessibility player', 'Pemutar aksesibilitas')}
            subtitle={t(
              'Display accessibility controls in the player',
              'Tampilkan kontrol aksesibilitas di pemutar'
            )}
            checked={acc.accessibilityPlayer}
            highlighted={highlightSettingId === 'S11-01'}
            onChange={(accessibilityPlayer) =>
              void updateSettingsGroup('accessibility', { accessibilityPlayer })
            }
          />
          <CompactListActionRow
            testId="setting-S11-hide-controls"
            label={t('Hide player controls', 'Sembunyikan kontrol pemutar')}
            subtitle={acc.accessibilityPlayer ? hideControlsLabel(acc.hidePlayerControlsDelay) : t('Never', 'Tidak pernah')}
            disabled={!acc.accessibilityPlayer}
            hideChevron
            onClick={() => setHideControlsOpen(true)}
          />
        </SettingsSectionGroup>

        <Modal
          isOpen={hideControlsOpen}
          onClose={() => setHideControlsOpen(false)}
          title={t('Hide player controls', 'Sembunyikan kontrol pemutar')}
        >
          <RadioGroup<HideControlsDelay>
            value={acc.hidePlayerControlsDelay}
            testIdPrefix="s11-hide-controls"
            options={[
              { value: 'never', label: t('Never', 'Tidak pernah') },
              { value: '5s', label: t('After 5 seconds', 'Setelah 5 detik') },
              { value: '10s', label: t('After 10 seconds', 'Setelah 10 detik') },
              { value: '30s', label: t('After 30 seconds', 'Setelah 30 detik') },
            ]}
            onChange={(hidePlayerControlsDelay) => {
              void updateSettingsGroup('accessibility', { hidePlayerControlsDelay });
              setHideControlsOpen(false);
            }}
          />
        </Modal>
      </div>
    );
  }

  // =====================================================================
  // CATEGORY 12: HELP AND POLICY (STRICT A-ORD-03 ORDER: S12-01 + Information Center)
  // =====================================================================
  const handleFeedbackScreenshot = (file: File | undefined) => {
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      pushNotice(t('Use JPEG, PNG, or WebP screenshot.', 'Gunakan tangkapan layar JPEG, PNG, atau WebP.'), 'error');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      pushNotice(t('Screenshot must be 5 MB or smaller.', 'Ukuran maksimal tangkapan layar 5 MB.'), 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setFeedbackScreenshot(String(reader.result || ''));
    reader.readAsDataURL(file);
  };

  const buildDiagnosticsSnapshot = () => {
    const netOnline = typeof navigator !== 'undefined' ? navigator.onLine : true;
    const ua = typeof navigator !== 'undefined' ? navigator.userAgent.slice(0, 72) : 'node';
    return `KuroTube v1.1.8+Stable.202611292200 | ${settings.advanced.theme} | danmaku=${settings.advanced.danmakuDefaultEnabled ? 'on' : 'off'} | autoplay=${settings.playback.autoplayOnVideoPage ? 'on' : 'off'} | online=${netOnline} | ${ua}`;
  };

  const handleCopyDiagnostics = async () => {
    const snapshot = buildDiagnosticsSnapshot();
    try {
      await navigator.clipboard.writeText(snapshot);
      setDiagCopied(true);
      pushNotice(t('Diagnostic snapshot copied to clipboard.', 'Ringkasan diagnostik disalin ke papan klip.'), 'success');
      window.setTimeout(() => setDiagCopied(false), 2000);
    } catch {
      pushNotice(t('Could not access clipboard.', 'Tidak dapat mengakses papan klip.'), 'error');
    }
  };

  const handleSubmitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackError('');
    if (feedbackSubject.trim().length < 3) {
      setFeedbackError(t('Please enter a subject (min 3 characters).', 'Masukkan subjek (min 3 karakter).'));
      return;
    }
    if (feedbackMessage.trim().length < 8) {
      setFeedbackError(t('Please enter a detailed message (min 8 characters).', 'Masukkan pesan detail (min 8 karakter).'));
      return;
    }

    const diagnosticsSummary = attachDiagnostics ? buildDiagnosticsSnapshot() : undefined;

    setFeedbackSubmitting(true);
    try {
      const saved = await submitUserFeedback({
        category: feedbackCat,
        subject: feedbackSubject,
        message: feedbackMessage,
        contactEmail: feedbackEmail || undefined,
        screenshotDataUrl: feedbackScreenshot || undefined,
        diagnosticsSummary,
      });
      setFeedbackSubject('');
      setFeedbackMessage('');
      setFeedbackScreenshot(null);
      setFeedbackSubmittedRef(saved?.id || `KT-${Date.now().toString(36).toUpperCase()}`);
      pushNotice(
        t('Feedback saved! Admins can review it in Admin Panel.', 'Masukan tersimpan! Admin dapat meninjaunya di Panel Admin.'),
        'success'
      );
    } catch (err: any) {
      setFeedbackError(err?.message || t('Failed submitting feedback.', 'Gagal mengirim masukan.'));
    } finally {
      setFeedbackSubmitting(false);
    }
  };

  const ossLicenses = [
    { name: 'React & React DOM', license: 'MIT License' },
    { name: 'React Router', license: 'MIT License' },
    { name: 'Tailwind CSS', license: 'MIT License' },
    { name: 'Lucide Icons', license: 'ISC License' },
    { name: 'Framer Motion', license: 'MIT License' },
    { name: 'Zustand', license: 'MIT License' },
    { name: 'hls.js', license: 'Apache-2.0 License' },
  ].filter((item) =>
    `${item.name} ${item.license}`.toLowerCase().includes(licenseSearch.trim().toLowerCase())
  );

  const handleCheckForUpdates = async () => {
    try {
      if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg) {
          await reg.update();
          setUpdateCheckStatus(
            reg.waiting
              ? t('Update ready — reload to apply!', 'Pembaruan siap — muat ulang untuk menerapkan!')
              : t('You are on the latest version (v1.1.8+Stable.202611292200).', 'Anda menggunakan versi terbaru (v1.1.8+Stable.202611292200).')
          );
          return;
        }
      }
      setUpdateCheckStatus(t('You are on the latest version (v1.1.8+Stable.202611292200).', 'Anda menggunakan versi terbaru (v1.1.8+Stable.202611292200).'));
    } catch {
      setUpdateCheckStatus(t('Could not check updates right now.', 'Tidak dapat memeriksa pembaruan saat ini.'));
    }
  };

  const feedbackCategoryChips: { value: FeedbackDoc['category']; labelEn: string; labelId: string }[] = [
    { value: 'other', labelEn: enSeed.ui.settingsFeedbackCategories.other, labelId: 'Umum' },
    { value: 'playback', labelEn: enSeed.ui.settingsFeedbackCategories.playback, labelId: 'Pemutar & Danmaku' },
    { value: 'accessibility', labelEn: enSeed.ui.settingsFeedbackCategories.accessibility, labelId: 'Takarir & Tampilan' },
    { value: 'bug', labelEn: enSeed.ui.settingsFeedbackCategories.bug, labelId: 'Bug & Crash' },
    { value: 'feature', labelEn: enSeed.ui.settingsFeedbackCategories.feature, labelId: 'Saran Fitur' },
    { value: 'safety', labelEn: enSeed.ui.settingsFeedbackCategories.safety, labelId: 'Keamanan & Privasi' },
  ];

  return (
    <div className="space-y-4">
      {inlineNotice && (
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
      )}

      <SettingsCard>
        {/* 1. S12-01 Help (Standalone Row 1 — Strict A-ORD-03) */}
        <SettingsActionRow
          testId="setting-S12-01"
          label={labelOf(items[0], lang)}
          description={descOf(items[0], lang)}
          valueLabel={t('Open', 'Buka')}
          icon={<HelpCircle className="w-5 h-5" />}
          highlighted={highlightSettingId === 'S12-01'}
          onClick={() => navigate('/help')}
        />

        {/* Symmetrical Self-Service Quick Actions Grid */}
        <div className="rounded-2xl border border-[#1e2638] bg-[#0a0f18]/90 p-3.5 sm:p-4 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
              <Terminal className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t('Self-Service Tools', 'Layanan Mandiri')}</span>
            </div>
            <button
              type="button"
              onClick={() => void handleCopyDiagnostics()}
              className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[36px] rounded-xl border border-[#242e44] bg-[#141824] hover:border-[#38bdf8]/60 text-[11px] font-semibold text-slate-200 cursor-pointer transition-colors shrink-0"
            >
              {diagCopied ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-[#38bdf8]" aria-hidden="true" />
              )}
              <span>{diagCopied ? t('Copied', 'Tersalin') : t('Copy Diagnostic Info', 'Salin Info Diagnostik')}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <button
              type="button"
              onClick={() => navigate('/settings/playback')}
              className="kuro-press h-full min-h-[104px] flex flex-col justify-between text-left rounded-xl border border-[#1e2638] bg-[#121826] hover:border-[#38bdf8]/60 hover:bg-[#161f33] p-3.5 transition-colors cursor-pointer"
            >
              <div className="w-8 h-8 rounded-xl bg-[#2596be]/15 border border-[#38bdf8]/30 flex items-center justify-center">
                <Sliders className="w-4 h-4 text-[#38bdf8]" aria-hidden="true" />
              </div>
              <div className="space-y-0.5 pt-2">
                <div className="text-xs font-bold text-white leading-snug">
                  {t('Player & Danmaku', 'Pemutar & Danmaku')}
                </div>
                <div className="text-[11px] text-slate-400 leading-snug">
                  {t('PiP, subtitles, audio', 'PiP, takarir, audio')}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('/settings/downloads')}
              className="kuro-press h-full min-h-[104px] flex flex-col justify-between text-left rounded-xl border border-[#1e2638] bg-[#121826] hover:border-[#38bdf8]/60 hover:bg-[#161f33] p-3.5 transition-colors cursor-pointer"
            >
              <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center">
                <HardDrive className="w-4 h-4 text-emerald-400" aria-hidden="true" />
              </div>
              <div className="space-y-0.5 pt-2">
                <div className="text-xs font-bold text-white leading-snug">
                  {t('Offline Storage', 'Penyimpanan Offline')}
                </div>
                <div className="text-[11px] text-slate-400 leading-snug">
                  {t('Cache & downloads', 'Cache & unduhan')}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('/settings/adv-security')}
              className="kuro-press h-full min-h-[104px] flex flex-col justify-between text-left rounded-xl border border-[#1e2638] bg-[#121826] hover:border-[#38bdf8]/60 hover:bg-[#161f33] p-3.5 transition-colors cursor-pointer"
            >
              <div className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-amber-400" aria-hidden="true" />
              </div>
              <div className="space-y-0.5 pt-2">
                <div className="text-xs font-bold text-white leading-snug">
                  {t('Account Security', 'Keamanan Akun')}
                </div>
                <div className="text-[11px] text-slate-400 leading-snug">
                  {t('2FA, sessions, PIN', '2FA, sesi, PIN')}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('/wellbeing')}
              className="kuro-press h-full min-h-[104px] flex flex-col justify-between text-left rounded-xl border border-[#1e2638] bg-[#121826] hover:border-[#38bdf8]/60 hover:bg-[#161f33] p-3.5 transition-colors cursor-pointer"
            >
              <div className="w-8 h-8 rounded-xl bg-[#2596be]/15 border border-[#38bdf8]/30 flex items-center justify-center">
                <Clock className="w-4 h-4 text-[#38bdf8]" aria-hidden="true" />
              </div>
              <div className="space-y-0.5 pt-2">
                <div className="text-xs font-bold text-white leading-snug">
                  {t('Digital Wellbeing', 'Kesejahteraan Digital')}
                </div>
                <div className="text-[11px] text-slate-400 leading-snug">
                  {t('Break & time limits', 'Jeda & batas waktu')}
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Symmetrical Information Center Stack */}
        <div className="rounded-2xl border border-[#1e2638] bg-[#0a0f18]/90 p-3.5 sm:p-4 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t('Information Center', 'Pusat Informasi')}</span>
            </div>
            <button
              type="button"
              onClick={() => navigate('/guidelines')}
              className="inline-flex items-center gap-1.5 min-h-[32px] px-2.5 rounded-lg text-[11px] font-semibold text-slate-300 hover:text-[#38bdf8] hover:bg-[#141824] cursor-pointer transition-colors"
            >
              <span>{t('Community Guidelines', 'Pedoman Komunitas')}</span>
              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-2.5">
            {/* 2. S12-02 KuroTube Privacy Policy */}
            <SettingsActionRow
              testId="setting-S12-02"
              label={labelOf(items[1], lang)}
              description={descOf(items[1], lang)}
              icon={<FileText className="w-5 h-5" />}
              highlighted={highlightSettingId === 'S12-02'}
              onClick={() => navigate('/privacy')}
            />

            {/* 3. S12-03 KuroTube Terms of Service */}
            <SettingsActionRow
              testId="setting-S12-03"
              label={labelOf(items[2], lang)}
              description={descOf(items[2], lang)}
              icon={<FileText className="w-5 h-5" />}
              highlighted={highlightSettingId === 'S12-03'}
              onClick={() => navigate('/terms')}
            />

            {/* 4. S12-04 Send Feedback (Sub-menu row -> opens full UI) */}
            <SettingsActionRow
              testId="setting-S12-04"
              label={labelOf(items[3], lang)}
              description={descOf(items[3], lang)}
              valueLabel={feedbackSubmittedRef ? t('Sent', 'Terkirim') : t('Open', 'Buka')}
              icon={<MessageSquarePlus className="w-5 h-5" />}
              highlighted={highlightSettingId === 'S12-04'}
              onClick={() => {
                setFeedbackError('');
                setFeedbackSubViewOpen(true);
              }}
            />

            {/* 5. S12-05 About KuroTube (Clean row without long description) */}
            <SettingsActionRow
              testId="setting-S12-05"
              label={labelOf(items[4], lang)}
              valueLabel="v1.1.8+Stable.202611292200"
              icon={<Info className="w-5 h-5" />}
              highlighted={highlightSettingId === 'S12-05'}
              onClick={() => setAboutModalOpen(true)}
            />
          </div>
        </div>
      </SettingsCard>

      {/* Full UI View: Send Feedback (Opened from S12-04 sub-menu) */}
      {feedbackSubViewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={labelOf(items[3], lang)}
          className="fixed inset-0 z-50 bg-[#050811] overflow-y-auto"
        >
          <div className="sticky top-0 z-10 border-b border-[#1a2234] bg-[#070b14]/95 backdrop-blur-md">
            <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  data-testid="feedback_back_button"
                  onClick={() => setFeedbackSubViewOpen(false)}
                  aria-label={t('Back to Help & Policy', 'Kembali ke Bantuan & Kebijakan')}
                  className="kuro-touch-target w-11 h-11 rounded-xl border border-[#242e44] bg-[#121826] hover:border-[#38bdf8]/60 text-slate-200 flex items-center justify-center cursor-pointer transition-colors shrink-0"
                >
                  <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <div className="min-w-0">
                  <h2 className="text-base sm:text-lg font-bold text-white truncate">
                    {labelOf(items[3], lang)}
                  </h2>
                  <p className="text-xs text-slate-400 truncate">
                    {descOf(items[3], lang)}
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-[#121826] border border-[#242e44] text-slate-300 shrink-0">
                v1.1.8+Stable.202611292200
              </span>
            </div>
          </div>

          <div className="max-w-2xl mx-auto px-4 py-5 pb-12">
            <form
              id="feedback"
              data-testid="feedback_full_form"
              onSubmit={(e) => void handleSubmitFeedback(e)}
              className="rounded-2xl border border-[#1e2638] bg-[#0e131e] p-4 sm:p-6 space-y-5 shadow-xl"
            >
              {feedbackSubmittedRef && (
                <div
                  role="status"
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3.5 py-3 text-xs text-emerald-200"
                >
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                    <span>
                      {txf(lang, "feedbackReceivedRefThankYouFor", "Masukan diterima (Ref: {feedbackSubmittedRef}). Terima kasih telah membantu menyempurnakan KuroTube!", { feedbackSubmittedRef })}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFeedbackSubmittedRef(null)}
                    className="text-[11px] font-bold underline cursor-pointer"
                  >
                    {t('Dismiss', 'Tutup')}
                  </button>
                </div>
              )}

              {feedbackError && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-500/40 bg-red-500/15 px-3.5 py-2.5 text-xs text-red-200"
                >
                  {feedbackError}
                </div>
              )}

              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-300">
                  {t('Category', 'Kategori')}
                </div>
                <div className="flex flex-wrap gap-2" role="group" aria-label={t('Feedback category', 'Kategori masukan')}>
                  {feedbackCategoryChips.map((chip) => {
                    const active = feedbackCat === chip.value;
                    return (
                      <button
                        key={chip.value}
                        type="button"
                        onClick={() => setFeedbackCat(chip.value)}
                        aria-pressed={active}
                        className={`min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#2596be] text-white border-[#38bdf8]'
                            : 'bg-[#090d16] text-slate-300 border-[#242e44] hover:border-[#38bdf8]/60'
                        }`}
                      >
                        {getLocaleUi(lang).settingsFeedbackCategories[
                          chip.value as keyof LocaleBundle['ui']['settingsFeedbackCategories']
                        ] || chip.labelEn}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <label className="text-xs text-slate-300 space-y-1.5 block">
                  <span>{t('Subject', 'Subjek')}</span>
                  <input
                    type="text"
                    maxLength={120}
                    value={feedbackSubject}
                    onChange={(e) => setFeedbackSubject(e.target.value)}
                    placeholder={t('Short summary of your feedback', 'Ringkasan singkat masukan Anda')}
                    className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#090d16] border border-[#242e44] text-white focus:border-[#38bdf8] outline-none"
                  />
                </label>

                <label className="text-xs text-slate-300 space-y-1.5 block">
                  <span>{t('Contact Email (optional)', 'Email Kontak (opsional)')}</span>
                  <input
                    type="email"
                    value={feedbackEmail}
                    onChange={(e) => setFeedbackEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#090d16] border border-[#242e44] text-white focus:border-[#38bdf8] outline-none"
                  />
                </label>
              </div>

              <label className="text-xs text-slate-300 space-y-1.5 block">
                <span>{t('Details', 'Detail')}</span>
                <textarea
                  rows={5}
                  maxLength={2000}
                  value={feedbackMessage}
                  onChange={(e) => setFeedbackMessage(e.target.value)}
                  placeholder={t('Describe what happened or what you suggest...', 'Jelaskan kendala atau saran Anda...')}
                  className="w-full p-3.5 rounded-xl bg-[#090d16] border border-[#242e44] text-white focus:border-[#38bdf8] outline-none"
                />
              </label>

              {attachDiagnostics && (
                <div className="rounded-xl border border-[#242e44] bg-[#070b14] px-3.5 py-2.5 text-[11px] font-mono text-slate-400 break-all">
                  {buildDiagnosticsSnapshot()}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer min-h-[44px]">
                  <input
                    type="checkbox"
                    checked={attachDiagnostics}
                    onChange={(e) => setAttachDiagnostics(e.target.checked)}
                    className="w-4 h-4 accent-[#38bdf8]"
                  />
                  <span>{t('Attach diagnostic log summary', 'Sertakan ringkasan log diagnostik')}</span>
                </label>

                <label className="inline-flex items-center gap-2 px-3.5 min-h-[44px] rounded-xl border border-[#242e44] bg-[#090d16] text-xs font-semibold text-slate-200 cursor-pointer hover:border-[#38bdf8]">
                  <Upload className="w-3.5 h-3.5 text-[#38bdf8]" aria-hidden="true" />
                  <span>{t('Attach Screenshot', 'Lampirkan Tangkapan Layar')}</span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="sr-only"
                    onChange={(e) => handleFeedbackScreenshot(e.target.files?.[0])}
                  />
                </label>
              </div>

              {feedbackScreenshot && (
                <div className="flex items-center gap-3 rounded-xl border border-[#242e44] bg-[#090d16] p-2.5">
                  <img
                    src={feedbackScreenshot}
                    alt={t('Attached screenshot preview', 'Pratinjau lampiran')}
                    className="w-16 h-12 object-cover rounded-lg border border-slate-700"
                  />
                  <span className="text-xs text-slate-300 flex-1">{t('Screenshot attached', 'Tangkapan layar terlampir')}</span>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => setFeedbackScreenshot(null)}
                  >
                    {t('Remove', 'Hapus')}
                  </Button>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-[#1a2234]">
                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  onClick={() => setFeedbackSubViewOpen(false)}
                >
                  {t('Back', 'Kembali')}
                </Button>
                <Button type="submit" variant="primary" size="md" disabled={feedbackSubmitting}>
                  {feedbackSubmitting ? t('Sending...', 'Mengirim...') : t('Submit Feedback', 'Kirim Masukan')}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Modal
        isOpen={aboutModalOpen}
        onClose={() => setAboutModalOpen(false)}
        title={t('About KuroTube', 'Tentang KuroTube')}
      >
        <div className="space-y-4 text-sm text-slate-300">
          <div className="rounded-xl border border-[#242e44] bg-[#0e121a] p-3.5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-base font-bold text-white">KuroTube v1.1.8+Stable.202611292200</div>
                <div className="text-xs font-mono text-[#38bdf8]">App ID: com.kurotube.app</div>
              </div>
              <Button variant="secondary" size="sm" onClick={() => void handleCheckForUpdates()}>
                <RefreshCw className="w-3.5 h-3.5" />
                {t('Check for Updates', 'Periksa Pembaruan')}
              </Button>
            </div>
            {updateCheckStatus && (
              <p className="text-xs text-emerald-300" role="status">
                {updateCheckStatus}
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" size="sm" onClick={() => { setAboutModalOpen(false); navigate('/guidelines'); }}>
              {t('Community Guidelines', 'Pedoman Komunitas')}
            </Button>
            <Button variant="secondary" size="sm" onClick={() => { setAboutModalOpen(false); navigate('/privacy'); }}>
              {t('Privacy Policy', 'Kebijakan Privasi')}
            </Button>
            <Button variant="secondary" size="sm" onClick={() => { setAboutModalOpen(false); navigate('/terms'); }}>
              {t('Terms of Service', 'Ketentuan Layanan')}
            </Button>
          </div>

          <div className="rounded-xl border border-[#242e44] bg-[#0e121a] p-3.5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-200">
                {t('Open-Source Licenses', 'Lisensi Sumber Terbuka')}
              </div>
              <input
                type="search"
                value={licenseSearch}
                onChange={(e) => setLicenseSearch(e.target.value)}
                placeholder={t('Filter packages...', 'Cari paket...')}
                aria-label={t('Filter open-source licenses', 'Cari lisensi sumber terbuka')}
                className="min-h-[36px] px-2.5 rounded-lg bg-[#141824] border border-[#242e44] text-xs text-white"
              />
            </div>
            <ul className="space-y-1 text-xs text-slate-400 max-h-36 overflow-y-auto">
              {ossLicenses.map((pkg) => (
                <li key={pkg.name} className="flex items-center justify-between border-b border-[#1c2436] pb-1">
                  <span className="text-slate-200">{pkg.name}</span>
                  <span className="font-mono text-[#38bdf8]">{pkg.license}</span>
                </li>
              ))}
            </ul>
          </div>

          <Button
            variant="primary"
            size="md"
            onClick={() => {
              window.dispatchEvent(new Event('kurotube:trigger-pwa-install'));
              setAboutModalOpen(false);
            }}
          >
            <Download className="w-4 h-4" />
            {t('Install KuroTube App', 'Instal Aplikasi KuroTube')}
          </Button>
        </div>
      </Modal>
    </div>
  );
};
