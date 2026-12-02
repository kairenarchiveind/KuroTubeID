import type { HelpTopic } from '../helpTopics';

export const stage17ExtensionTopics: HelpTopic[] = [
  // 11. Memulai & Navigasi (Getting Started)
  {
    id: 'help-s17-getting-started-tour',
    category: 'Memulai & Navigasi',
    title: 'Cara Memulai dan Menavigasi Halaman Utama KuroTube',
    titleEn: 'How to Get Started and Navigate the KuroTube Home Page',
    summary: 'Panduan cepat menggunakan bilah navigasi, pencarian instan, dan tab Shorts, Langganan, serta Koleksi.',
    summaryEn: 'A quick guide to using the navigation bar, instant search, and the Shorts, Subscriptions, and Library tabs.',
    popular: true,
    steps: [
      {
        step: 1,
        title: 'Pilih Zona Konten di Beranda',
        titleEn: 'Select a Content Zone on Home',
        description: 'Gunakan tab kategori seperti Anime, Donghua, Musik, atau Gaming di bagian atas Beranda untuk menyaring feed secara real-time.',
        descriptionEn: 'Use category tabs such as Anime, Donghua, Music, or Gaming at the top of Home to filter the feed in real time.',
        keywords: ['beranda', 'navigasi', 'mulai', 'zona'],
        keywordsEn: ['home', 'navigation', 'getting started', 'zones'],
      },
      {
        step: 2,
        title: 'Gunakan Pintasan Keyboard "?"',
        titleEn: 'Use the "?" Keyboard Shortcut',
        description: 'Tekan tombol tanda tanya (?) pada keyboard kapan saja untuk melihat seluruh pintasan pemutar dan navigasi.',
        descriptionEn: 'Press the question mark (?) key at any time to view all player and navigation shortcuts.',
        keywords: ['pintasan', 'keyboard', 'shortcut'],
        keywordsEn: ['shortcut', 'keyboard', 'hotkeys'],
      },
    ],
  },
  {
    id: 'help-s17-getting-started-pwa',
    category: 'Memulai & Navigasi',
    title: 'Menginstal KuroTube sebagai Aplikasi Layar Utama (PWA)',
    titleEn: 'Installing KuroTube as a Home Screen App (PWA)',
    summary: 'Pasang KuroTube ke layar utama Android atau desktop untuk pengalaman layar penuh dan akses unduhan offline.',
    summaryEn: 'Install KuroTube to your Android or desktop home screen for a fullscreen experience and offline downloads access.',
    steps: [
      {
        step: 1,
        title: 'Buka Pengaturan -> Bantuan & Kebijakan -> Tentang KuroTube',
        titleEn: 'Go to Settings -> Help & Policy -> About KuroTube',
        description: 'Klik tombol Instal Aplikasi KuroTube atau gunakan ikon Install di bilah alamat browser.',
        descriptionEn: 'Tap the Install KuroTube App button or use the Install icon in your browser address bar.',
        keywords: ['pwa', 'install', 'aplikasi', 'offline'],
        keywordsEn: ['pwa', 'install', 'app', 'offline'],
      },
    ],
  },

  // 12. Langganan & Feed (Subscriptions & Feed)
  {
    id: 'help-s17-subs-manage',
    category: 'Langganan & Feed',
    title: 'Mengelola Langganan Kanal dan Filter Feed Terbaru',
    titleEn: 'Managing Channel Subscriptions and Latest Feed Filters',
    summary: 'Atur kanal favorit Anda, urutkan unggahan terbaru, dan impor/ekspor daftar langganan OPML.',
    summaryEn: 'Organize your favorite channels, sort the latest uploads, and import/export OPML subscription lists.',
    steps: [
      {
        step: 1,
        title: 'Buka Menu Langganan',
        titleEn: 'Open the Subscriptions Menu',
        description: 'Ketuk ikon Langganan di navigasi untuk melihat rilis terbaru khusus dari kanal yang Anda ikuti.',
        descriptionEn: 'Tap the Subscriptions icon in navigation to view the newest releases exclusively from channels you follow.',
        keywords: ['langganan', 'subscribe', 'feed'],
        keywordsEn: ['subscriptions', 'subscribe', 'feed'],
      },
      {
        step: 2,
        title: 'Portabilitas OPML',
        titleEn: 'OPML Portability',
        description: 'Masuk ke Pengaturan -> Lanjutan -> Penyimpanan & Data untuk mengekspor atau mengimpor daftar langganan OPML.',
        descriptionEn: 'Go to Settings -> Advanced -> Storage & Data to export or import OPML subscription lists.',
        keywords: ['opml', 'ekspor', 'impor', 'rss'],
        keywordsEn: ['opml', 'export', 'import', 'rss'],
      },
    ],
  },
  {
    id: 'help-s17-subs-rss',
    category: 'Langganan & Feed',
    title: 'Berlangganan Feed RSS 2.0 dan Atom 1.0 Kanal Publik',
    titleEn: 'Subscribing to Public Channel RSS 2.0 and Atom 1.0 Feeds',
    summary: 'Setiap kanal kreator memiliki tautan RSS/Atom resmi yang mengecualikan video privat dan Vault secara otomatis.',
    summaryEn: 'Every creator channel provides an official RSS/Atom feed link that automatically excludes private and Vault videos.',
    steps: [
      {
        step: 1,
        title: 'Salin Tautan RSS dari Profil Kanal',
        titleEn: 'Copy the RSS Link from the Channel Profile',
        description: 'Buka halaman kanal kreator lalu pilih opsi Feed RSS / Atom untuk disalin ke pembaca feed eksternal.',
        descriptionEn: 'Open a creator channel page and select the RSS / Atom Feed option to copy it into an external feed reader.',
        keywords: ['rss', 'atom', 'feed'],
        keywordsEn: ['rss', 'atom', 'feed'],
      },
    ],
  },

  // 13. Manajemen Waktu & Kesejahteraan (Time Management & Wellbeing)
  {
    id: 'help-s17-time-wellbeing-stats',
    category: 'Manajemen Waktu & Kesejahteraan',
    title: 'Membaca Grafik Statistik Waktu Tonton (Harian, Mingguan, Bulanan)',
    titleEn: 'Reading Watch Time Statistics Charts (Daily, Weekly, Monthly)',
    summary: 'Pantau total menit menonton, rata-rata harian, dan pembagian kategori melalui Pengaturan -> Manajemen Waktu.',
    summaryEn: 'Track total minutes watched, daily averages, and category breakdowns via Settings -> Time Management.',
    steps: [
      {
        step: 1,
        title: 'Pilih Rentang Hari, Minggu, atau Bulan',
        titleEn: 'Choose Day, Week, or Month Range',
        description: 'Buka Pengaturan -> 2) Manajemen Waktu lalu tekan tombol Hari, Minggu, atau Bulan di kartu Grafik Statistik.',
        descriptionEn: 'Go to Settings -> 2) Time Management and tap Day, Week, or Month on the Statistics Chart card.',
        keywords: ['waktu tonton', 'statistik', 'grafik', 'wellbeing'],
        keywordsEn: ['watch time', 'statistics', 'chart', 'wellbeing'],
      },
    ],
  },
  {
    id: 'help-s17-time-bedtime-shorts',
    category: 'Manajemen Waktu & Kesejahteraan',
    title: 'Mengaktifkan Pengingat Tidur, Istirahat, dan Batas Harian Shorts',
    titleEn: 'Enabling Bedtime Reminders, Break Alerts, and Daily Shorts Limits',
    summary: 'Tetapkan jadwal pengingat tidur (JJ:MM), pengingat jeda berkala, dan batas harian feed Shorts beserta PIN pembuka.',
    summaryEn: 'Set a bedtime reminder schedule (HH:MM), periodic break reminders, and a daily Shorts feed limit with unlock PIN.',
    steps: [
      {
        step: 1,
        title: 'Atur Jam Tidur dan Interval Jeda',
        titleEn: 'Configure Bedtime Hours and Break Interval',
        description: 'Aktifkan sakelar Pengingat Tidur dan pilih waktu mulai/selesai. Jika batas Shorts tercapai, buka kembali dengan PIN Kontrol Orang Tua jika diaktifkan.',
        descriptionEn: 'Toggle on Bedtime Reminder and choose start/end times. If the Shorts limit is reached, unlock it with your Parental Control PIN when enabled.',
        keywords: ['tidur', 'istirahat', 'shorts limit', 'pin'],
        keywordsEn: ['bedtime', 'break', 'shorts limit', 'pin'],
      },
    ],
  },

  // 14. Notifikasi & Ringkasan (Notifications)
  {
    id: 'help-s17-notif-master-dnd',
    category: 'Notifikasi & Ringkasan',
    title: 'Perbedaan Sakelar Utama Perangkat, Jangan Ganggu (DND), dan Keamanan Akun',
    titleEn: 'Differences Between Device Master Toggle, Do Not Disturb (DND), and Account Security',
    summary: 'Sakelar Utama membuka izin notifikasi OS perangkat, sementara Notifikasi Keamanan Akun tetap aktif meski DND menyala.',
    summaryEn: 'The Master Toggle manages device OS notification permission, while Account Security Alerts remain active even when DND is on.',
    steps: [
      {
        step: 1,
        title: 'Buka Pengaturan -> 3) Notifikasi',
        titleEn: 'Open Settings -> 3) Notifications',
        description: 'Klik baris paling atas untuk membuka izin OS. Gunakan DND untuk meredam notifikasi biasa tanpa memblokir peringatan keamanan akun.',
        descriptionEn: 'Tap the top row to manage OS permissions. Use DND to silence regular notifications without blocking critical account security alerts.',
        keywords: ['notifikasi', 'dnd', 'keamanan', 'izin'],
        keywordsEn: ['notifications', 'dnd', 'security', 'permissions'],
      },
    ],
  },
  {
    id: 'help-s17-notif-digest-quiet',
    category: 'Notifikasi & Ringkasan',
    title: 'Mengatur Ringkasan Terjadwal dan Jam Tenang (Quiet Hours)',
    titleEn: 'Configuring Scheduled Digests and Quiet Hours',
    summary: 'Gabungkan notifikasi kanal harian/mingguan menjadi satu ringkasan cerdas dan aktifkan Jam Tenang otomatis.',
    summaryEn: 'Bundle daily or weekly channel alerts into one smart digest and enable automatic Quiet Hours.',
    steps: [
      {
        step: 1,
        title: 'Aktifkan Ringkasan Terjadwal & Aturan Kanal',
        titleEn: 'Enable Scheduled Digest & Channel Rules',
        description: 'Masuk ke Pengaturan -> Notifikasi -> Ringkasan Terjadwal atau atur Jam Tenang di Pengaturan Lanjutan -> Notifikasi.',
        descriptionEn: 'Go to Settings -> Notifications -> Scheduled Digest or configure Quiet Hours in Advanced Settings -> Notifications.',
        keywords: ['digest', 'ringkasan', 'quiet hours'],
        keywordsEn: ['digest', 'summary', 'quiet hours'],
      },
    ],
  },

  // 15. Anti-Pelecehan & Keselamatan (Anti-Harassment & Safety)
  {
    id: 'help-s17-safety-antiharassment',
    category: 'Anti-Pelecehan & Keselamatan',
    title: 'Mengatur Siapa yang Bisa Berkomentar, Memberi Opini, dan Mengirim DM',
    titleEn: 'Controlling Who Can Comment, Reply, and Send Direct Messages',
    summary: 'Batasi interaksi ke Semua Orang atau Hanya Pengguna yang Diikuti secara terpisah melalui Pengaturan Pesan.',
    summaryEn: 'Restrict interactions to Everyone or Followed Users Only independently through Message Settings.',
    steps: [
      {
        step: 1,
        title: 'Buka Submenu Notifikasi Anti-Pelecehan',
        titleEn: 'Open the Anti-Harassment Controls Submenu',
        description: 'Buka Pengaturan -> 4) Pengaturan Pesan -> Notifikasi Anti-Pelecehan lalu atur masing-masing grup pilihan secara independen.',
        descriptionEn: 'Go to Settings -> 4) Message Settings -> Anti-Harassment Alerts and configure each interaction group independently.',
        keywords: ['anti-pelecehan', 'komentar', 'dm', 'blokir'],
        keywordsEn: ['anti-harassment', 'comments', 'dm', 'block'],
      },
    ],
  },
  {
    id: 'help-s17-safety-keywords-blocklist',
    category: 'Anti-Pelecehan & Keselamatan',
    title: 'Mengelola Kata Kunci Terblokir dan Daftar Blokir Akun',
    titleEn: 'Managing Blocked Keywords and Account Blocklists',
    summary: 'Saring kata spam secara otomatis, tambahkan kata khusus, atau cari & buka blokir akun dari daftar blokir.',
    summaryEn: 'Filter spam phrases automatically, add custom blocked words, or search and unblock accounts from your blocklist.',
    steps: [
      {
        step: 1,
        title: 'Kelola Kata Kunci & Daftar Blokir',
        titleEn: 'Manage Keywords & Blocklist',
        description: 'Di Pengaturan Pesan, buka Kelola Kata Kunci Daftar Blokir Bawaan untuk menyunting filter atau Manajemen Daftar Blokir untuk membuka blokir.',
        descriptionEn: 'In Message Settings, open Manage Default Blocklist Keywords to edit filters or Blocklist Management to unblock accounts.',
        keywords: ['kata kunci', 'spam', 'blocklist'],
        keywordsEn: ['keywords', 'spam', 'blocklist'],
      },
    ],
  },

  // 16. Aksesibilitas & Tampilan (Accessibility)
  {
    id: 'help-s17-a11y-player-contrast',
    category: 'Aksesibilitas & Tampilan',
    title: 'Mengaktifkan Pemutar Aksesibilitas, Kontras Tinggi AAA, dan AMOLED',
    titleEn: 'Enabling Accessibility Player, AAA High Contrast, and AMOLED Mode',
    summary: 'Sesuaikan tema Kontras Tinggi, ukuran teks hingga 150%, area sentuh 56px, dan pengurangan animasi.',
    summaryEn: 'Customize High Contrast themes, font scaling up to 150%, 56px touch targets, and reduced motion.',
    steps: [
      {
        step: 1,
        title: 'Aktifkan Pemutar Aksesibilitas & Studio Tema',
        titleEn: 'Enable Accessibility Player & Theme Studio',
        description: 'Buka Pengaturan -> 11) Aksesibilitas atau Pengaturan Lanjutan -> Tampilan & Tema untuk mengatur kontras, skala font, dan mode gerak.',
        descriptionEn: 'Go to Settings -> 11) Accessibility or Advanced Settings -> Display & Theme to customize contrast, font scale, and motion mode.',
        keywords: ['aksesibilitas', 'kontras tinggi', 'amoled', 'sdh'],
        keywordsEn: ['accessibility', 'high contrast', 'amoled', 'sdh'],
      },
    ],
  },
  {
    id: 'help-s17-a11y-ad-sign-sdh',
    category: 'Aksesibilitas & Tampilan',
    title: 'Menggunakan Jalur Deskripsi Audio (AD), Takarir SDH, dan Overlay Bahasa Isyarat',
    titleEn: 'Using Audio Description (AD), SDH Captions, and Sign Language Overlays',
    summary: 'Pemutar mendukung pengecilan audio latar saat AD aktif, pembesaran takarir, serta jendela overlay bahasa isyarat.',
    summaryEn: 'The player supports background audio ducking when AD is active, caption scaling, and a sign language overlay window.',
    steps: [
      {
        step: 1,
        title: 'Atur Preferensi Jalur Akses',
        titleEn: 'Configure Accessibility Track Preferences',
        description: 'Masuk ke Pengaturan -> Lanjutan -> Subtitle & Jalur Akses untuk memprioritaskan SDH, Deskripsi Audio, dan ukuran huruf takarir.',
        descriptionEn: 'Go to Settings -> Advanced -> Subtitles & Accessibility Tracks to prioritize SDH, Audio Description, and caption font size.',
        keywords: ['audio description', 'sdh', 'bahasa isyarat', 'subtitle'],
        keywordsEn: ['audio description', 'sdh', 'sign language', 'subtitles'],
      },
    ],
  },

  // 17. Klip, Catatan & X-Ray (Clips, Notes & X-Ray)
  {
    id: 'help-s17-clips-capture-watermark',
    category: 'Klip, Catatan & X-Ray',
    title: 'Mengambil Tangkapan Frame, Loop Video, dan Watermark Gambar',
    titleEn: 'Capturing Video Frames, Video Loops, and Image Watermarks',
    summary: 'Tangkap frame PNG/WebP atau loop video hingga 5 detik dengan watermark opsional dan dukungan berbagi cepat.',
    summaryEn: 'Capture PNG/WebP frames or up to 5-second video loops with optional watermarks and quick share support.',
    steps: [
      {
        step: 1,
        title: 'Konfigurasi Watermark & Bagikan Cepat',
        titleEn: 'Configure Watermarks & Quick Share',
        description: 'Di Pengaturan -> 5) Pengaturan Lainnya, pilih posisi Watermark Gambar (Nonaktif, Tengah, Kanan Bawah) sebelum mengambil tangkapan layar di pemutar.',
        descriptionEn: 'In Settings -> 5) Other Settings, choose your Image Watermark position (Off, Center, Bottom Right) before capturing frames in the player.',
        keywords: ['watermark', 'capture', 'screenshot', 'klip'],
        keywordsEn: ['watermark', 'capture', 'screenshot', 'clip'],
      },
    ],
  },
  {
    id: 'help-s17-xray-notes-capsule',
    category: 'Klip, Catatan & X-Ray',
    title: 'Menambahkan Catatan Timestamp, Kartu X-Ray, dan Time Capsule',
    titleEn: 'Adding Timestamp Notes, X-Ray Cards, and Time Capsules',
    summary: 'Tandai momen penting video dengan catatan pribadi, jelajahi info karakter lewat X-Ray, atau jadwalkan Time Capsule.',
    summaryEn: 'Bookmark key video moments with personal notes, browse character trivia via X-Ray, or schedule a Time Capsule.',
    steps: [
      {
        step: 1,
        title: 'Buka Tab Catatan atau X-Ray di Halaman Tonton',
        titleEn: 'Open the Notes or X-Ray Tab on the Watch Page',
        description: 'Saat menonton video, gunakan panel X-Ray & Catatan untuk menyimpan timestamp atau melihat fakta episode.',
        descriptionEn: 'While watching a video, use the X-Ray & Notes panel to save timestamps or inspect episode trivia.',
        keywords: ['xray', 'catatan', 'timestamp', 'capsule'],
        keywordsEn: ['xray', 'notes', 'timestamp', 'capsule'],
      },
    ],
  },

  // 18. Mode Belajar, Seri & Circle (Study Mode, Series Calendar & Circles)
  {
    id: 'help-s17-study-bilingual',
    category: 'Mode Belajar, Seri & Circle',
    title: 'Belajar Bahasa Jepang & Istilah Anime dengan Mode Belajar (Study Mode)',
    titleEn: 'Learning Japanese & Anime Terms with Study Mode',
    summary: 'Tampilkan takarir ganda (bilingual), ulangi segmen A-B loop, dan simpan kosakata baru ke dek latihan Anda.',
    summaryEn: 'Display dual bilingual subtitles, repeat segments with A-B looping, and save new vocabulary to your study deck.',
    steps: [
      {
        step: 1,
        title: 'Buka Halaman Study Mode (/study)',
        titleEn: 'Open the Study Mode Page (/study)',
        description: 'Pilih video ber-subtitle lalu aktifkan tampilan dual subtitle dan pengulangan kalimat.',
        descriptionEn: 'Choose a subtitled video and enable dual subtitle display and sentence looping.',
        keywords: ['study', 'belajar', 'subtitle ganda', 'kosakata'],
        keywordsEn: ['study', 'learning', 'dual subtitles', 'vocabulary'],
      },
    ],
  },
  {
    id: 'help-s17-series-circles',
    category: 'Mode Belajar, Seri & Circle',
    title: 'Melacak Jadwal Rilis Seri dan Bergabung dengan Komunitas Circle',
    titleEn: 'Tracking Series Release Schedules and Joining Circle Communities',
    summary: 'Lihat kalender rilis episode mingguan dan diskusikan teori episode terbaru bersama Circle penggemar.',
    summaryEn: 'View the weekly episode release calendar and discuss the latest episode theories with fan Circles.',
    steps: [
      {
        step: 1,
        title: 'Buka Kalender Rilis & Halaman Circle',
        titleEn: 'Open Release Calendar & Circles Pages',
        description: 'Gunakan menu Jadwal Rilis untuk mengaktifkan pengingat update anime/drama serta halaman Circle untuk ruang diskusi.',
        descriptionEn: 'Use the Release Calendar menu to enable anime/series update reminders and the Circles page for discussion rooms.',
        keywords: ['kalender', 'seri', 'circle', 'komunitas'],
        keywordsEn: ['calendar', 'series', 'circle', 'community'],
      },
    ],
  },
];
