import React, { useState, useCallback } from 'react';
import { Sun, Moon, Palette, Type, Zap, Layers } from 'lucide-react';
import { TakoMascot } from '../components/mascot/TakoMascot';
import { KuroLogo } from '../components/mascot/KuroLogo';
import {
  HomeIcon,
  ShortsIcon,
  SubscriptionsIcon,
  HistoryIcon,
  PlaylistIcon,
  WatchLaterIcon,
  LikeIcon,
  DislikeIcon,
  CoinIcon,
  FavoriteIcon,
  ShareIcon,
  DownloadIcon,
  SettingsIcon,
  NotificationsIcon,
  SearchIcon,
  UploadIcon,
  MicIcon,
  SubtitlesIcon,
  DubbingIcon,
  VideoTracksIcon,
  QualityIcon,
  SpeedIcon,
  PipIcon,
  FullscreenIcon,
  TheaterModeIcon,
  DanmakuIcon,
} from '../components/icons/KuroIcons';
import { Button, IconButton } from '../components/common/Button';
import { Input, Textarea, Select } from '../components/common/FormInputs';
import { Switch, Checkbox, Slider, Tabs } from '../components/common/Controls';
import { Modal, Drawer, Tooltip } from '../components/common/Overlays';
import { Avatar, Badge, Chip } from '../components/common/Displays';
import { VideoCard } from '../components/video/VideoCard';
import { useAppStore } from '../store/useAppStore';
import { useToastStore } from '../store/useToastStore';
import { MascotExpression, VideoItem } from '../types';
import { useT } from '../i18n';

const EXPRESSIONS: MascotExpression[] = [
  'happy',
  'sad',
  'scared',
  'angry',
  'jealous',
  'winking',
  'love',
  'excited',
  'thinking',
  'surprised',
  'sleeping',
  'thumbs-up',
];

const ICON_CATALOG = [
  { name: 'home', label: '1. Home', comp: HomeIcon },
  { name: 'shorts', label: '2. Shorts', comp: ShortsIcon },
  { name: 'subscriptions', label: '3. Subscriptions', comp: SubscriptionsIcon },
  { name: 'history', label: '4. History', comp: HistoryIcon },
  { name: 'playlist', label: '5. Playlist', comp: PlaylistIcon },
  { name: 'watchLater', label: '6. Watch Later', comp: WatchLaterIcon },
  { name: 'like', label: '7. Like (Burst)', comp: LikeIcon },
  { name: 'dislike', label: '8. Dislike', comp: DislikeIcon },
  { name: 'coin', label: '9. Coin (Spin)', comp: CoinIcon },
  { name: 'favorite', label: '10. Favorite (Star)', comp: FavoriteIcon },
  { name: 'share', label: '11. Share', comp: ShareIcon },
  { name: 'download', label: '12. Download', comp: DownloadIcon },
  { name: 'settings', label: '13. Settings (Gear)', comp: SettingsIcon },
  { name: 'notifications', label: '14. Notifications (Bell)', comp: NotificationsIcon },
  { name: 'search', label: '15. Search', comp: SearchIcon },
  { name: 'upload', label: '16. Upload (Cloud)', comp: UploadIcon },
  { name: 'mic', label: '17. Mic', comp: MicIcon },
  { name: 'subtitles', label: '18. Subtitles (CC)', comp: SubtitlesIcon },
  { name: 'dubbing', label: '19. Dubbing (Audio)', comp: DubbingIcon },
  { name: 'videoTracks', label: '20. Video Tracks', comp: VideoTracksIcon },
  { name: 'quality', label: '21. Quality (HD)', comp: QualityIcon },
  { name: 'speed', label: '22. Speed (Gauge)', comp: SpeedIcon },
  { name: 'pip', label: '23. PiP', comp: PipIcon },
  { name: 'fullscreen', label: '24. Fullscreen', comp: FullscreenIcon },
  { name: 'theaterMode', label: '25. Theater Mode', comp: TheaterModeIcon },
  { name: 'danmaku', label: '26. Danmaku (Chat)', comp: DanmakuIcon },
];

const DEMO_VIDEO: VideoItem = {
  id: 'demo1',
  title: 'Big Buck Bunny 4K 60FPS — Blender Open Movie Showcase [Ultra HD]',
  channelName: 'Kagero Renderworks',
  channelAvatar: './thumbnails/avatar_ch_1.jpg',
  views: 1250000,
  timestamp: '1 hari lalu',
  duration: '09:56',
  thumbnailUrl: './thumbnails/demo_vid_01.jpg',
  category: 'Animasi',
  isVerified: true,
};

const STYLEGUIDE_TABS = [
  { id: 'tokens', label: '1. Tokens & Warna' },
  { id: 'typography', label: '2. Tipografi (KuroFont)' },
  { id: 'mascot', label: '3. Maskot Tako (6 Pose)' },
  { id: 'icons', label: '4. Set 26 Ikon SVG' },
  { id: 'components', label: '5. Komponen UI Dasar' },
];

const SELECT_CATEGORY_OPTIONS = [
  { value: 'anime', label: 'Anime MV' },
  { value: 'gaming', label: 'Gaming & Walkthrough' },
  { value: 'remix', label: 'Music Cover & Remix' },
];

const StyleGuidePageInner: React.FC = () => {
  const theme = useAppStore((s) => s.theme);
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  const mascotAnimationEnabled = useAppStore((s) => s.mascotAnimationEnabled);
  const toggleMascotAnimation = useAppStore((s) => s.toggleMascotAnimation);
  const addToast = useToastStore((s) => s.addToast);
  const { t, language, tf } = useT();

  const styleGuideTabs = React.useMemo(
    () => [
      { id: 'tokens', label: t('1. Tokens & Colors', '1. Tokens & Warna') },
      { id: 'typography', label: t('2. Typography (KuroFont)', '2. Tipografi (KuroFont)') },
      { id: 'mascot', label: t('3. Tako Mascot (6 Poses)', '3. Maskot Tako (6 Pose)') },
      { id: 'icons', label: t('4. 26 SVG Icon Set', '4. Set 26 Ikon SVG') },
      { id: 'components', label: t('5. Base UI Components', '5. Komponen UI Dasar') },
    ],
    [t]
  );

  // Component Demo States
  const [selectedMascotExpr, setSelectedMascotExpr] = useState<MascotExpression>('happy');
  const [activeTab, setActiveTab] = useState<string>('tokens');
  const [switchVal, setSwitchVal] = useState<boolean>(true);
  const [checkboxVal, setCheckboxVal] = useState<boolean>(true);
  const [sliderVal, setSliderVal] = useState<number>(60);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [activeIcons, setActiveIcons] = useState<Record<string, boolean>>({
    like: true,
    home: true,
    coin: true,
    favorite: true,
  });

  const toggleIconActive = useCallback((name: string) => {
    setActiveIcons((prev) => ({ ...prev, [name]: !prev[name] }));
  }, []);

  const handleToggleMascotAnimation = useCallback(() => {
    toggleMascotAnimation();
    addToast(
      tf("mascotAnimation", "Animasi Maskot {value1}", { value1: t(!mascotAnimationEnabled ? 'On' : 'Off', !mascotAnimationEnabled ? 'Aktif' : 'Mati') }),
      'info'
    );
  }, [toggleMascotAnimation, addToast, mascotAnimationEnabled, t]);

  const handleToggleAllIcons = useCallback(() => {
    setActiveIcons((prev) => {
      if (Object.keys(prev).length > 20) return {};
      const full: Record<string, boolean> = {};
      ICON_CATALOG.forEach((item) => {
        full[item.name] = true;
      });
      return full;
    });
  }, []);

  return (
    <div className="w-full min-w-0 max-w-lg mx-auto px-3 py-5 pb-24 space-y-6 font-['KuroFont'] overflow-x-hidden">
      {/* Header */}
      <div className="border-b border-[#242e44] pb-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="ocean">KuroTube Design System</Badge>
              <Badge variant="sakura">Stage 1 of 13</Badge>
              <Badge variant="neutral">/dev/styleguide</Badge>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-['KuroFont']">
              KuroTube Design Tokens & UI Showcase
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              sfx={theme === 'dark' ? 'toggleOff' : 'toggleOn'}
              onClick={toggleTheme}
            >
              <span className="inline-flex items-center gap-1.5">
                {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-sky-400" />}
                <span>{theme === 'dark' ? t('Light Mode', 'Mode Terang') : t('Dark Mode', 'Mode Gelap')}</span>
              </span>
            </Button>
            <Button
              variant="secondary"
              size="sm"
              sfx={mascotAnimationEnabled ? 'toggleOff' : 'toggleOn'}
              onClick={handleToggleMascotAnimation}
            >
              {t('Animation', 'Animasi')}: {mascotAnimationEnabled ? 'ON' : 'OFF'}
            </Button>
          </div>
        </div>

        <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
          {t(
            'All anime-modern color tokens, KuroFont typography, Tako mascot (6 poses), 26 uniform SVG icons with micro-animations, and reusable base components for upcoming stages.',
            'Semua token warna anime-modern, tipografi KuroFont, maskot Tako (6 pose), 26 ikon SVG seragam dengan mikro-animasi, dan komponen dasar yang dapat digunakan kembali untuk tahap-tahap berikutnya.'
          )}
        </p>

        {/* Navigation Tabs */}
        <div className="pt-2">
          <Tabs
            tabs={styleGuideTabs}
            activeTab={activeTab}
            onChange={setActiveTab}
          />
        </div>
      </div>

      {/* 1. COLOR TOKENS & PALETTE */}
      {(activeTab === 'tokens' || activeTab === 'all') && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2 font-['KuroFont']">
            <Palette className="w-5 h-5 text-[#38bdf8] shrink-0" />
            <span>{t('1. Color Palette & Design Tokens', '1. Palet Warna & Token Desain')}</span>
            <span className="text-xs text-slate-400 font-normal">(Semi anime-modern)</span>
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl bg-[#0e121a] border border-[#242e44] space-y-2">
              <div className="w-full h-12 rounded-xl bg-[#0e121a] border border-[#242e44]" />
              <div className="text-sm font-bold text-white font-['KuroFont']">Dark Base</div>
              <div className="text-xs text-slate-400 font-mono">#0e121a (Warm Charcoal)</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#141824] border border-[#242e44] space-y-2">
              <div className="w-full h-12 rounded-xl bg-[#141824] border border-[#242e44]" />
              <div className="text-sm font-bold text-white font-['KuroFont']">Dark Surface</div>
              <div className="text-xs text-slate-400 font-mono">#141824 (Cards & Modals)</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#141824] border border-[#242e44] space-y-2">
              <div className="w-full h-12 rounded-xl bg-[#2596be] shadow-md shadow-[#2596be]/30" />
              <div className="text-sm font-bold text-white font-['KuroFont']">Ocean Blue (Main)</div>
              <div className="text-xs text-[#38bdf8] font-mono">#2596be / #38bdf8 (Mascot)</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#141824] border border-[#242e44] space-y-2">
              <div className="w-full h-12 rounded-xl bg-[#f472b6] shadow-md shadow-[#f472b6]/30" />
              <div className="text-sm font-bold text-white font-['KuroFont']">Sakura Pink (Sec)</div>
              <div className="text-xs text-[#f472b6] font-mono">#f472b6 (Anime Accent)</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#141824] border border-[#242e44] space-y-2">
              <div className="w-full h-12 rounded-xl bg-[#fbbf24] shadow-md shadow-[#fbbf24]/30" />
              <div className="text-sm font-bold text-white font-['KuroFont']">Warm Yellow</div>
              <div className="text-xs text-[#fbbf24] font-mono">#fbbf24 (Coin & Star)</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#141824] border border-[#242e44] space-y-2">
              <div className="w-full h-12 rounded-xl bg-[#242e44]" />
              <div className="text-sm font-bold text-white font-['KuroFont']">Subtle Border</div>
              <div className="text-xs text-slate-400 font-mono">#242e44 (Crisp Borders)</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#141824] border border-[#242e44] space-y-2 col-span-2">
              <div className="w-full h-12 rounded-xl bg-gradient-to-r from-[#2596be] via-[#38bdf8] to-[#f472b6]" />
              <div className="text-sm font-bold text-white font-['KuroFont']">KuroBrand Signature Gradient</div>
              <div className="text-xs text-slate-400 font-mono">Ocean Blue → Light Cyan → Sakura Pink</div>
            </div>
          </div>
        </section>
      )}

      {/* 2. TYPOGRAPHY & KUROFONT */}
      {(activeTab === 'typography' || activeTab === 'all') && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2 font-['KuroFont']">
            <Type className="w-5 h-5 text-[#38bdf8] shrink-0" />
            <span>{t('2. Typography & KuroFont Showcase', '2. Tipografi & KuroFont Showcase')}</span>
            <span className="text-xs text-emerald-400 font-normal">
              ({t('@import fonts.css active', '@import fonts.css aktif')})
            </span>
          </h2>

          <div className="p-6 rounded-2xl bg-[#141824] border border-[#242e44] space-y-4">
            <div>
              <span className="text-xs text-slate-400 font-mono">Tailwind font-['KuroFont'] Display Heading (32px):</span>
              <div className="text-3xl font-extrabold text-white font-['KuroFont']">
                {t('KuroTube: Original 60FPS Anime Video Streaming', 'KuroTube: Streaming Video Anime Orisinal 60FPS')}
              </div>
            </div>

            <div>
              <span className="text-xs text-slate-400 font-mono">Component Title font-['KuroFont'] (20px):</span>
              <div className="text-xl font-bold text-[#38bdf8] font-['KuroFont']">
                {t('Tako Mascot & Kawaii-Modern Components', 'Maskot Tako & Komponen Berbasis Kawaii-Modern')}
              </div>
            </div>

            <div>
              <span className="text-xs text-slate-400 font-mono">Body font-['KuroFont'] Regular (14px):</span>
              <div className="text-sm text-slate-300 font-['KuroFont'] leading-relaxed">
                {t(
                  'KuroTube is engineered with 60FPS performance, Error Boundary isolation, multi-language support, and responsive layouts across phones, tablets, desktops, and ultrawide screens.',
                  'KuroTube dirancang khusus dengan performa 60FPS, isolasi Error Boundary, dukungan multi-bahasa (default Bahasa Indonesia), serta tata letak responsif dari layar ponsel, tablet, desktop hingga ultrawide.'
                )}
              </div>
            </div>

            <div>
              <span className="text-xs text-slate-400 font-mono">Button Label font-['KuroFont'] Bold (12px Uppercase):</span>
              <div className="flex gap-2 pt-1">
                <span className="px-3 py-1 bg-[#2596be] text-white text-xs font-bold rounded-lg font-['KuroFont']">
                  {t('WATCH NOW', 'TONTON SEKARANG')}
                </span>
                <span className="px-3 py-1 bg-[#f472b6] text-white text-xs font-bold rounded-lg font-['KuroFont']">
                  {t('SUBSCRIBE CHANNEL', 'LANGGANAN CHANNEL')}
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. MASCOT TAKO (CHIBI OCTOPUS) 6 EXPRESSIONS */}
      {(activeTab === 'mascot' || activeTab === 'all') && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white flex items-center gap-2 font-['KuroFont']">
              <TakoMascot expression="winking" size={24} hideDialogueAndEmojis ignoreGlobalMood />
              <span>{t('3. Tako Mascot (Chibi Blue Octopus)', '3. Maskot Tako (Chibi Blue Octopus)')}</span>
              <span className="text-xs text-[#38bdf8] font-normal">
                {t('(Pose/Expression Variants)', '(6 Varian Pose/Ekspresi)')}
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {EXPRESSIONS.map((expr) => (
              <div
                key={expr}
                data-sfx="regular"
                onClick={() => {
                  setSelectedMascotExpr(expr);
                  addToast(tf("expressionSelected", "Ekspresi dipilih: {expr}", { expr }), 'info');
                }}
                className={`p-4 rounded-2xl bg-[#141824] border transition-colors cursor-pointer flex flex-col items-center justify-center gap-2 group ${
                  selectedMascotExpr === expr
                    ? 'border-[#2596be] ring-2 ring-[#2596be]/30 shadow-lg shadow-[#2596be]/20'
                    : 'border-[#242e44] hover:border-slate-600'
                }`}
              >
                <TakoMascot expression={expr} size={90} interactive={true} />
                <span className="text-xs font-bold text-slate-200 capitalize font-['KuroFont'] group-hover:text-[#38bdf8]">
                  {expr}
                </span>
              </div>
            ))}
          </div>

          {/* Logo Variations */}
          <div className="p-6 rounded-2xl bg-[#141824] border border-[#242e44] space-y-3">
            <div className="text-sm font-bold text-slate-300 font-['KuroFont']">
              Logo KuroTube (Mascot + Bold Wordmark):
            </div>
            <div className="flex flex-wrap items-center gap-8">
              <KuroLogo mascotSize={32} />
              <KuroLogo mascotSize={42} />
              <KuroLogo mascotSize={52} />
            </div>
          </div>
        </section>
      )}

      {/* 4. CUSTOM SVG ICONS (ALL 26 WITH MICRO-ANIMATIONS) */}
      {(activeTab === 'icons' || activeTab === 'all') && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold text-white flex items-center gap-2 font-['KuroFont']">
              <Zap className="w-5 h-5 text-[#fbbf24] shrink-0" />
              <span>{t('4. Custom SVG Icon Set (26 Uniform Icons)', '4. Set Ikon Kustom SVG (26 Ikon Seragam)')}</span>
              <span className="text-xs text-slate-400 font-normal">
                {t('(Click to test active state & micro-animation)', '(Klik untuk uji active state & mikro-animasi)')}
              </span>
            </h2>
            <Button
              variant="outline"
              size="sm"
              onClick={handleToggleAllIcons}
            >
              {t('Toggle All Icons', 'Toggle Semua Ikon')}
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {ICON_CATALOG.map((item) => {
              const Icon = item.comp;
              const isActive = !!activeIcons[item.name];

              return (
                <div
                  key={item.name}
                  data-sfx="regular"
                  onClick={() => toggleIconActive(item.name)}
                  className={`p-3 rounded-2xl bg-[#141824] border flex flex-col items-center justify-center gap-2 transition-colors cursor-pointer select-none group ${
                    isActive
                      ? 'border-[#2596be] bg-[#2596be]/10 text-[#38bdf8]'
                      : 'border-[#242e44] text-slate-300 hover:border-slate-500 hover:text-white'
                  }`}
                >
                  <div className="h-8 flex items-center justify-center">
                    <Icon size={26} active={isActive} />
                  </div>
                  <span className="text-[11px] font-semibold text-center font-['KuroFont'] truncate w-full">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 5. REUSABLE BASE COMPONENTS */}
      {(activeTab === 'components' || activeTab === 'all') && (
        <section className="space-y-8">
          <h2 className="text-xl font-bold text-white flex items-center gap-2 font-['KuroFont']">
            <Layers className="w-5 h-5 text-[#f472b6] shrink-0" />
            <span>{t('5. Reusable Base UI Components', '5. Komponen UI Dasar yang Dapat Digunakan Kembali')}</span>
          </h2>

          {/* Buttons & IconButtons */}
          <div className="p-6 rounded-2xl bg-[#141824] border border-[#242e44] space-y-4">
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider font-['KuroFont']">
              {t('Buttons (Button & Ripple Effect):', 'Tombol (Button & Ripple Effect):')}
            </h3>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary" onClick={() => addToast(t('Primary button clicked!', 'Tombol Primary diklik!'), 'success')}>
                Primary Button
              </Button>
              <Button variant="secondary" onClick={() => addToast(t('Secondary button clicked!', 'Tombol Secondary diklik!'), 'info')}>
                Secondary Button
              </Button>
              <Button variant="outline" onClick={() => addToast(t('Outline button clicked!', 'Tombol Outline diklik!'), 'info')}>
                Outline Button
              </Button>
              <Button variant="ghost" onClick={() => addToast(t('Ghost button clicked!', 'Tombol Ghost diklik!'), 'info')}>
                Ghost Button
              </Button>
              <Button variant="danger" onClick={() => addToast(t('Danger button clicked!', 'Tombol Danger diklik!'), 'error')}>
                Danger Button
              </Button>
              <Button isLoading={true}>{t('Loading...', 'Memuat...')}</Button>
              <IconButton aria-label="Mic" onClick={() => addToast(t('IconButton clicked', 'IconButton diklik'), 'info')}>
                <MicIcon size={20} />
              </IconButton>
              <IconButton aria-label="Settings" onClick={() => addToast(t('Gear clicked', 'Gear diklik'), 'info')}>
                <SettingsIcon size={20} />
              </IconButton>
            </div>
          </div>

          {/* Form Inputs */}
          <div className="p-6 rounded-2xl bg-[#141824] border border-[#242e44] space-y-4">
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider font-['KuroFont']">
              {t('Form Inputs & Text Controls:', 'Form Input & Kontrol Teks:')}
            </h3>
            <div className="grid grid-cols-1 gap-4">
              <Input
                label={t('Anime Video Title', 'Judul Video Anime')}
                placeholder={t('Example: Cyber Sakura Episode 01...', 'Misal: Cyber Sakura Episode 01...')}
                leftIcon={<SearchIcon size={18} />}
              />
              <Select
                label={t('Content Category', 'Kategori Konten')}
                options={SELECT_CATEGORY_OPTIONS}
              />
              <Input
                label={t('Input with Error', 'Input dengan Error')}
                placeholder={t('Validation goes here...', 'Ada validasi di sini...')}
                error={t('Invalid URL format', 'Format URL tidak valid')}
              />
            </div>
            <Textarea
              label={t('Video Description & Synopsis', 'Deskripsi Video & Sinopsis')}
              placeholder={t('Describe this episode or song lyrics...', 'Ceritakan tentang episode ini atau lirik lagu...')}
            />
          </div>

          {/* Interactive Controls */}
          <div className="p-6 rounded-2xl bg-[#141824] border border-[#242e44] space-y-4">
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider font-['KuroFont']">
              Switches, Checkboxes, Sliders & Tabs:
            </h3>
            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-3">
                <Switch
                  checked={switchVal}
                  onChange={setSwitchVal}
                  label={t('Autoplay Next Video', 'Autoplay Video Berikutnya')}
                  description={t('Start recommended videos automatically', 'Memulai video rekomendasi otomatis')}
                />
              </div>

              <div className="space-y-3">
                <Checkbox
                  checked={checkboxVal}
                  onChange={setCheckboxVal}
                  label={t('Enable Default Subtitles', 'Aktifkan Subtitle Bahasa Indonesia')}
                />
              </div>

              <div>
                <Slider
                  label={t('Audio Volume Level', 'Tingkat Volume Audio')}
                  value={sliderVal}
                  onChange={setSliderVal}
                  min={0}
                  max={100}
                />
              </div>
            </div>
          </div>

          {/* Overlays, Feedback, and Toasts */}
          <div className="p-6 rounded-2xl bg-[#141824] border border-[#242e44] space-y-4">
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider font-['KuroFont']">
              {t('Overlays, Modal, Drawer & Toast System:', 'Overlays, Modal, Drawer & Sistem Toast:')}
            </h3>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary" sfx="confirm" onClick={() => setIsModalOpen(true)}>
                {t('Open Demo Modal', 'Buka Modal Demo')}
              </Button>
              <Button variant="outline" sfx="confirm" onClick={() => setIsDrawerOpen(true)}>
                {t('Open Slide Drawer Demo', 'Buka Slide Drawer Demo')}
              </Button>

              <Tooltip content={t('This is a friendly anime tooltip!', 'Ini adalah tooltip ramah anime!')}>
                <Button variant="ghost">{t('Hover for Tooltip', 'Hover Untuk Tooltip')}</Button>
              </Tooltip>

              <Button
                variant="outline"
                size="sm"
                onClick={() => addToast(t('Info notification displayed!', 'Notifikasi info berhasil ditampilkan!'), 'info')}
              >
                Toast Info
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => addToast(t('Changes saved successfully!', 'Berhasil menyimpan perubahan!'), 'success')}
              >
                {t('Success Toast', 'Toast Sukses')}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => addToast(t('Warning: Quality lowered due to network!', 'Peringatan: Kualitas diturunkan karena jaringan!'), 'warning')}
              >
                Toast Warning
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => addToast(t('Failed to load video segment!', 'Gagal memuat segmen video!'), 'error')}
              >
                Toast Error
              </Button>
            </div>
          </div>

          {/* Displays: Avatar, Badges, Chips & Video Card */}
          <div className="p-6 rounded-2xl bg-[#141824] border border-[#242e44] space-y-4">
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider font-['KuroFont']">
              {t('Avatars, Badges, Chips & Video Card:', 'Avatars, Badges, Chips & Kartu Video:')}
            </h3>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <Avatar size="sm" src="./thumbnails/avatar_crest.jpg" />
                <Avatar size="md" online={true} src="./thumbnails/avatar_crest.jpg" />
                <Avatar size="lg" online={false} fallbackText="TK" />
              </div>

              <div className="flex items-center gap-2">
                <Badge variant="ocean">Ocean</Badge>
                <Badge variant="sakura">Sakura</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="live">LIVE</Badge>
              </div>

              <div className="flex items-center gap-2">
                <Chip label="Anime MV" active={true} />
                <Chip label="Soundtrack" />
              </div>
            </div>

            <div className="pt-3 max-w-sm">
              <span className="text-xs text-slate-400 font-mono mb-2 block">
                Video Card (16:9 + Hover Preview Slot + 60FPS Badge):
              </span>
              <VideoCard
                video={DEMO_VIDEO}
                onClick={() => addToast(t('Video Card clicked!', 'Video Card diklik!'), 'info')}
              />
            </div>
          </div>
        </section>
      )}

      {/* Modal Demo */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={t('Confirm KuroTube Action', 'Konfirmasi Tindakan KuroTube')}
        footer={
          <>
            <Button variant="ghost" sfx="cancel" onClick={() => setIsModalOpen(false)}>
              {t('Cancel', 'Batal')}
            </Button>
            <Button
              variant="primary"
              sfx="confirm"
              onClick={() => {
                setIsModalOpen(false);
                addToast(t('Action confirmed!', 'Tindakan berhasil dikonfirmasi!'), 'success');
              }}
            >
              {t('Continue', 'Lanjutkan')}
            </Button>
          </>
        }
      >
        <div className="space-y-3 font-['KuroFont']">
          <p className="text-sm text-slate-300">
            {t(
              'This is a KuroTube modal dialog with smooth 60FPS spring animation, scroll locking, and consistent button layout.',
              'Ini adalah modal dialog KuroTube dengan animasi spring smooth 60FPS, penanganan scrolling yang terkunci, dan tata letak tombol konsisten.'
            )}
          </p>
          <div className="flex items-center gap-3 p-3 rounded-xl bg-[#0e121a] border border-[#242e44]">
            <TakoMascot expression="thinking" size={48} />
            <div className="text-xs text-slate-300">
              {t(
                'Tako always makes sure dialogs look clean on mobile and tablet devices!',
                'Tako selalu memastikan dialog tampak bersih di perangkat mobile dan tablet!'
              )}
            </div>
          </div>
        </div>
      </Modal>

      {/* Drawer Demo */}
      <Drawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title={t('Interactive Drawer', 'Drawer Interaktif')}
        position="right"
      >
        <div className="space-y-4 font-['KuroFont']">
          <p className="text-sm text-slate-300">
            {t(
              'This side drawer can be used for playlists, watch-later queues, or quick settings.',
              'Drawer samping ini dapat digunakan untuk playlist, antrean video tonton nanti, atau opsi pengaturan cepat.'
            )}
          </p>
          <Button variant="primary" sfx="cancel" className="w-full" onClick={() => setIsDrawerOpen(false)}>
            {t('Close Drawer', 'Tutup Drawer')}
          </Button>
        </div>
      </Drawer>
    </div>
  );
};

export const StyleGuidePage = React.memo(StyleGuidePageInner);
