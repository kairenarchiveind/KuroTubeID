import type { HelpTopic } from '../helpTopics';

export const technicalTopics: HelpTopic[] = [
  {
    id: 'art-teknis-1',
    category: 'Bantuan Teknis',
    title: 'Langkah Penanganan Video Mengalami Buffering, Macet, atau Lambat Diputar',
    titleEn: 'Troubleshooting Video Buffering, Stuttering, or Slow Playback',
    summary:
      'Kendala video tersendat atau buffering umumnya dipengaruhi oleh fluktuasi bandwidth jaringan, tumpukan cache aplikasi, atau pemilihan resolusi yang melampaui kemampuan koneksi.',
    summaryEn:
      'Stuttering or buffering is usually caused by fluctuating network bandwidth, accumulated app cache, or a video resolution that exceeds your connection speed.',
    steps: [
      {
        step: 1,
        title: 'Periksa Stabilitas Sinyal Jaringan',
        titleEn: 'Check Network Signal Stability',
        description:
          'Pastikan indikator koneksi Wi-Fi atau sinyal 4G/5G Anda stabil. Anda dapat menguji dengan membuka laman web lain untuk memastikan ketersediaan kuota.',
        descriptionEn:
          'Ensure your Wi-Fi or 4G/5G signal is steady. You can test by opening another page to confirm active data availability.',
        keywords: ['Stabilitas Jaringan', 'Wi-Fi', 'Sinyal 4G/5G'],
        keywordsEn: ['Network Stability', 'Wi-Fi', '4G/5G Signal'],
      },
      {
        step: 2,
        title: 'Turunkan Resolusi Video Sementara',
        titleEn: 'Temporarily Lower Video Resolution',
        description:
          'Ketuk ikon Roda Gigi pada pemutar video, lalu turunkan resolusi dari 1080p 60FPS ke 720p atau 480p untuk mengurangi beban pemuatan data.',
        descriptionEn:
          'Tap the Gear icon on the player and step down resolution from 1080p 60FPS to 720p or 480p to lighten data loading.',
        keywords: ['Roda Gigi', 'Resolusi 720p', 'Resolusi 480p'],
        keywordsEn: ['Gear Icon', '720p Resolution', '480p Resolution'],
      },
      {
        step: 3,
        title: 'Muat Ulang Sesi Pemutar',
        titleEn: 'Reload Player Session',
        description:
          'Tarik layar ke bawah untuk menyegarkan halaman atau tutup pemutar dan buka kembali video yang sama.',
        descriptionEn:
          'Pull down on the screen to refresh the page, or close the player and reopen the video.',
        keywords: ['Segarkan Halaman', 'Muat Ulang'],
        keywordsEn: ['Refresh Page', 'Reload'],
      },
    ],
    notes:
      'Jika kendala terus berlanjut pada seluruh video, periksa apakah mode hemat daya perangkat sedang membatasi performa prosesor grafis (GPU).',
    notesEn:
      'If buffering persists across all videos, check whether your device Battery Saver mode is throttling GPU performance.',
  },
  {
    id: 'art-teknis-2',
    category: 'Bantuan Teknis',
    title: 'Solusi Suara Hilang atau Audio Tidak Sinkron dengan Gambar di Layar',
    titleEn: 'Fixing Missing Sound or Out-of-Sync Audio and Video',
    summary:
      'Masalah suara yang tidak bersuara atau tertinggal beberapa detik dari gerakan bibir karakter anime dapat diatasi dengan beberapa langkah kalibrasi audio perangkat keras.',
    summaryEn:
      'Silent playback or audio lagging a few seconds behind character lip-sync can be resolved with a few quick audio calibration steps.',
    steps: [
      {
        step: 1,
        title: 'Periksa Status Volume Media Fisik',
        titleEn: 'Check Physical Media Volume Level',
        description:
          'Tekan tombol Volume Naik fisik pada ponsel Anda. Pastikan slider volume media berada di atas 50% dan tidak dalam mode hening (Silent / Do Not Disturb).',
        descriptionEn:
          'Press your phone\'s physical Volume Up button. Ensure the media slider is above 50% and not muted or silenced by Do Not Disturb.',
        keywords: ['Volume Naik', 'Slider Media', 'Silent Mode'],
        keywordsEn: ['Volume Up', 'Media Slider', 'Silent Mode'],
      },
      {
        step: 2,
        title: 'Periksa Koneksi Perangkat Audio Bluetooth',
        titleEn: 'Check Bluetooth Audio Device Connection',
        description:
          'Jika Anda menggunakan earphone atau speaker nirkabel, pastikan codec latency rendah (AAC/aptX) aktif untuk mencegah latensi audio Bluetooth.',
        descriptionEn:
          'If using wireless earbuds or speakers, make sure a low-latency codec (AAC/aptX) is enabled to minimize Bluetooth audio lag.',
        keywords: ['Earphone Bluetooth', 'Low Latency', 'Codec AAC'],
        keywordsEn: ['Bluetooth Earphones', 'Low Latency', 'AAC Codec'],
      },
      {
        step: 3,
        title: 'Mulai Ulang Pemutar Video',
        titleEn: 'Resync the Video Player',
        description:
          'Geser mundur video 5 detik dengan mengetuk dua kali layar sebelah kiri untuk menyelaraskan kembali decoder audio dan video.',
        descriptionEn:
          'Rewind 5 seconds by double-tapping the left side of the screen to re-align the audio and video decoders.',
        keywords: ['Geser Mundur 5 Detik', 'Decoder Audio'],
        keywordsEn: ['Rewind 5 Seconds', 'Audio Decoder'],
      },
    ],
    notes:
      'Video pembuka intro KuroTube menggunakan audio stereo berdefinisi tinggi yang terintegrasi langsung dengan kartu suara perangkat.',
    notesEn:
      'KuroTube\'s opening sequence uses high-definition stereo audio directly integrated with your device audio hardware.',
  },
  {
    id: 'art-teknis-3',
    category: 'Bantuan Teknis',
    title: 'Tata Cara Membersihkan Cache Aplikasi dan Memperbarui Versi KuroTube',
    titleEn: 'How to Clear App Cache and Update Your KuroTube Version',
    summary:
      'Membersihkan berkas sementara (cache) secara berkala menjaga kinerja aplikasi KuroTube tetap ringan, responsif, dan mencegah terjadinya error antarmuka.',
    summaryEn:
      'Periodically clearing temporary cache files keeps KuroTube lightweight, snappy, and free of interface glitches.',
    steps: [
      {
        step: 1,
        title: 'Buka Pengaturan KuroTube',
        titleEn: 'Open KuroTube Settings',
        description: 'Masuk ke Pengaturan melalui bilah navigasi samping aplikasi.',
        descriptionEn: 'Open Settings from the application navigation sidebar.',
        keywords: ['Pengaturan', 'Cache Aplikasi'],
        keywordsEn: ['Settings', 'App Cache'],
      },
      {
        step: 2,
        title: 'Pilih Opsi Bersihkan Cache',
        titleEn: 'Select Clear Cache Option',
        description:
          'Gulir ke bagian Penyimpanan & Data, lalu tekan tombol Bersihkan Cache Aplikasi. Berkas thumbnail dan data sementara akan dihapus tanpa menghapus video unduhan offline Anda.',
        descriptionEn:
          'Scroll to Storage & Data and tap Clear App Cache. Temporary files and thumbnails are removed without deleting your offline downloads.',
        keywords: ['Bersihkan Cache', 'Penyimpanan & Data', 'Berkas Sementara'],
        keywordsEn: ['Clear Cache', 'Storage & Data', 'Temporary Files'],
      },
      {
        step: 3,
        title: 'Periksa Pembaruan Versi Terbaru',
        titleEn: 'Check for Latest Version Updates',
        description:
          'Pada bagian Tentang KuroTube, ketuk Periksa Pembaruan untuk memastikan Anda telah menikmati patch perbaikan terbaru dan stabilitas 60FPS.',
        descriptionEn:
          'Under About KuroTube, tap Check for Updates to verify you are running the latest bug fixes and 60FPS stability improvements.',
        keywords: ['Tentang KuroTube', 'Periksa Pembaruan', 'Stabilitas 60FPS'],
        keywordsEn: ['About KuroTube', 'Check Updates', '60FPS Stability'],
      },
    ],
    notes: 'Membersihkan cache tidak akan menghapus akun atau daftar tonton nanti Anda.',
    notesEn: 'Clearing cache never deletes your account or Watch Later queue.',
  },
  {
    id: 'art-teknis-4',
    category: 'Bantuan Teknis',
    title: 'Mengatasi Layar Video Gelap/Hitam Sementara Audio Masih Terdengar',
    titleEn: 'Fixing Black Video Screen While Audio Keeps Playing',
    summary:
      'Kondisi layar hitam tetapi suara tetap berjalan biasanya disebabkan kegagalan inisialisasi decoder video perangkat keras atau peralihan jendela PiP.',
    summaryEn:
      'A black picture with working audio is typically caused by a hardware video decoder initialization hiccup or a PiP window transition.',
    steps: [
      {
        step: 1,
        title: 'Ganti Resolusi Video Satu Tingkat untuk Memicu Reset Decoder',
        titleEn: 'Switch Resolution One Step to Reset Decoder',
        description:
          'Ketuk ikon Roda Gigi > Kualitas Video dan pilih resolusi berbeda (misal dari 1080p ke 720p) lalu kembalikan lagi.',
        descriptionEn:
          'Tap Gear Icon > Video Quality, select a different resolution (e.g., 1080p to 720p), then switch back.',
        keywords: ['Layar Hitam', 'Reset Decoder'],
        keywordsEn: ['Black Screen', 'Decoder Reset'],
      },
      {
        step: 2,
        title: 'Perbarui Android System WebView dan Restart Aplikasi',
        titleEn: 'Update Android System WebView and Restart App',
        description:
          'Pastikan Android System WebView di perangkat Anda mutakhir, lalu tutup paksa KuroTube dari Recent Apps dan buka ulang.',
        descriptionEn:
          'Ensure Android System WebView is up to date, then swipe KuroTube closed from Recent Apps and relaunch.',
        keywords: ['System WebView', 'Restart Aplikasi'],
        keywordsEn: ['System WebView', 'Restart App'],
      },
    ],
  },
  {
    id: 'art-teknis-5',
    category: 'Bantuan Teknis',
    title: 'Penanganan Aplikasi Tiba-Tiba Menutup Sendiri (Force Close / Crash)',
    titleEn: 'Handling Unexpected App Crashes (Force Close)',
    summary:
      'Atasi aplikasi keluar mendadak dengan memastikan kecukupan RAM bebas dan membersihkan cache komponen WebView yang korup.',
    summaryEn:
      'Prevent sudden crashes by freeing up background RAM and clearing corrupted WebView cache files.',
    steps: [
      {
        step: 1,
        title: 'Tutup Aplikasi Latar Belakang yang Berat',
        titleEn: 'Close Heavy Background Apps',
        description:
          'Sisakan ruang RAM bebas dan memori internal minimal 1 GB sebelum memutar video 4K 60FPS.',
        descriptionEn:
          'Leave adequate free RAM and at least 1 GB of free internal storage before playing 4K 60FPS streams.',
        keywords: ['Force Close', 'Memori RAM'],
        keywordsEn: ['Force Close', 'Device RAM'],
      },
      {
        step: 2,
        title: 'Hapus Cache Aplikasi dari Pengaturan Android',
        titleEn: 'Clear App Cache in Android Settings',
        description:
          'Buka Pengaturan Perangkat > Aplikasi > KuroTube > Penyimpanan > Hapus Cache (jangan tekan Hapus Data jika masih ada unduhan offline).',
        descriptionEn:
          'Go to Device Settings > Apps > KuroTube > Storage > Clear Cache (avoid Clear Data if you have offline downloads).',
        keywords: ['Hapus Cache Android', 'Stabilitas'],
        keywordsEn: ['Android Clear Cache', 'Stability'],
      },
    ],
  },
  {
    id: 'art-teknis-6',
    category: 'Bantuan Teknis',
    title: 'Mengatasi Masalah Layar Penuh Tidak Otomatis Berputar ke Landscape',
    titleEn: 'Fixing Fullscreen Not Rotating Automatically to Landscape',
    summary:
      'Jika menekan tombol layar penuh atau memiringkan ponsel tidak mengubah orientasi video, periksa kunci rotasi sistem Android.',
    summaryEn:
      'If pressing fullscreen or tilting your phone fails to switch orientation, check your Android system rotation lock.',
    steps: [
      {
        step: 1,
        title: 'Periksa Sakelar Rotasi Otomatis di Panel Cepat Android',
        titleEn: 'Check Auto-Rotate Toggle in Android Quick Settings',
        description:
          'Usap bilah status ponsel ke bawah dan pastikan tombol Rotasi Otomatis (Auto-Rotate) aktif.',
        descriptionEn:
          'Swipe down your status bar and verify that Auto-Rotate is turned on.',
        keywords: ['Auto-Rotate', 'Layar Penuh'],
        keywordsEn: ['Auto-Rotate', 'Fullscreen'],
      },
      {
        step: 2,
        title: 'Ketuk Ikon Kotak Layar Penuh Secara Manual',
        titleEn: 'Tap the Fullscreen Frame Icon Manually',
        description:
          'Tekan ikon persegi empat sudut di pojok kanan bawah pemutar untuk memaksa orientasi landscape penuh tanpa mengandalkan sensor giroskop.',
        descriptionEn:
          'Tap the corner-brackets fullscreen icon in the bottom-right player corner to force landscape without relying on the gyroscope.',
        keywords: ['Orientasi Landscape', 'Sensor Giroskop'],
        keywordsEn: ['Landscape Orientation', 'Gyroscope Sensor'],
      },
    ],
  },
  {
    id: 'art-teknis-7',
    category: 'Bantuan Teknis',
    title: 'Sinkronisasi Tombol Volume Fisik Ponsel dengan Slider Pemutar KuroTube',
    titleEn: 'Syncing Physical Phone Volume Buttons with KuroTube Player Slider',
    summary:
      'KuroTube mengintegrasikan kontrol AudioManager perangkat keras agar menekan tombol volume samping ponsel langsung menyinkronkan slider pemutar.',
    summaryEn:
      'KuroTube integrates hardware AudioManager events so pressing your phone\'s side volume keys stays in sync with the in-player volume bar.',
    steps: [
      {
        step: 1,
        title: 'Pastikan Aliran Audio Berada di Volume Media',
        titleEn: 'Ensure Volume Keys Control Media Stream',
        description:
          'Saat berada di dalam pemutar KuroTube, menekan tombol Volume Naik/Turun otomatis mengatur saluran STREAM_MUSIC.',
        descriptionEn:
          'Inside the KuroTube player, Volume Up/Down keys automatically control the Android media audio stream.',
        keywords: ['Volume Fisik', 'STREAM_MUSIC'],
        keywordsEn: ['Physical Volume', 'Media Stream'],
      },
      {
        step: 2,
        title: 'Periksa Mode Jangan Ganggu atau Batas Volume Aman',
        titleEn: 'Check Do Not Disturb or Safe Volume Limits',
        description:
          'Jika volume tidak mau naik melewati 70%, periksa dialog Batas Volume Aman Headphone dari sistem Android.',
        descriptionEn:
          'If volume stops increasing past 70%, check for Android\'s Safe Headphone Volume Limit warning prompt.',
        keywords: ['Batas Volume', 'Sinkronisasi'],
        keywordsEn: ['Volume Limit', 'Sync'],
      },
    ],
  },
  {
    id: 'art-teknis-8',
    category: 'Bantuan Teknis',
    title: 'Menangani Video Intro Pembuka Aplikasi yang Terhenti atau Lambat',
    titleEn: 'Handling Stalled or Slow App Opening Intro Animation',
    summary:
      'Animasi intro pembuka KuropeningH/KuropeningV menyesuaikan orientasi layar secara otomatis dengan batas pengaman 7,5 detik.',
    summaryEn:
      'The KuropeningH/KuropeningV launch intro adapts automatically to screen orientation with a 7.5-second safety timeout.',
    steps: [
      {
        step: 1,
        title: 'Tunggu Transisi Otomatis ke Halaman Utama',
        titleEn: 'Wait for Automatic Transition to Home',
        description:
          'Jika perangkat mengalami beban CPU tinggi saat startup, aplikasi otomatis melewati intro setelah beberapa detik menuju Beranda.',
        descriptionEn:
          'If CPU load is high at startup, the app automatically skips past the intro after a few seconds into Home.',
        keywords: ['Intro Aplikasi', 'Transisi Beranda'],
        keywordsEn: ['App Intro', 'Home Transition'],
      },
      {
        step: 2,
        title: 'Pastikan Orientasi Tetap Stabil Selama 3 Detik Awal',
        titleEn: 'Keep Device Orientation Steady for the First 3 Seconds',
        description:
          'Hindari memutar ponsel berulang kali saat video intro baru saja dimainkan agar pemutar native tidak memuat ulang aset video.',
        descriptionEn:
          'Avoid rotating your device repeatedly during the opening animation so the native player does not reload the asset.',
        keywords: ['Orientasi Awal', 'MediaPlayer'],
        keywordsEn: ['Initial Orientation', 'MediaPlayer'],
      },
    ],
  },
  {
    id: 'art-teknis-9',
    category: 'Bantuan Teknis',
    title: 'Mengatasi Proses Unggahan Video Terhenti di Persentase Tertentu',
    titleEn: 'Resolving Video Uploads Stuck at a Certain Percentage',
    summary:
      'Lanjutkan kembali unggahan file video besar yang terputus akibat pergantian jaringan atau ponsel masuk mode tidur.',
    summaryEn:
      'Resume large video uploads interrupted by network switches or device sleep mode.',
    steps: [
      {
        step: 1,
        title: 'Nonaktifkan Pengoptimalan Baterai Sementara Selama Upload',
        titleEn: 'Temporarily Keep Screen On / Unrestrict Battery While Uploading',
        description:
          'Jaga layar tetap menyala atau kecualikan KuroTube dari pembatasan latar belakang saat mengunggah file berukuran di atas 1 GB.',
        descriptionEn:
          'Keep the screen active or exempt KuroTube from background battery throttling when uploading files over 1 GB.',
        keywords: ['Upload Terhenti', 'Baterai'],
        keywordsEn: ['Upload Stuck', 'Battery'],
      },
      {
        step: 2,
        title: 'Lanjutkan dari Menu Draf Studio Kreator',
        titleEn: 'Resume from Creator Studio Drafts',
        description:
          'Pilih ulang berkas video yang sama di Studio; unggahan otomatis melanjutkan dari potongan segmen terakhir jika didukung.',
        descriptionEn:
          'Re-select the same video file in Studio; uploads automatically resume from the last completed chunk when supported.',
        keywords: ['Resume Upload', 'Draf Studio'],
        keywordsEn: ['Resume Upload', 'Studio Drafts'],
      },
    ],
  },
  {
    id: 'art-teknis-10',
    category: 'Bantuan Teknis',
    title: 'Solusi Gambar Thumbnail dan Avatar Saluran Gagal Dimuat di Beranda',
    titleEn: 'Fixing Thumbnails and Channel Avatars Failing to Load on Home',
    summary:
      'Atasi gambar abu-abu atau ikon foto rusak dengan memeriksa koneksi DNS dan penyegaran cache gambar.',
    summaryEn:
      'Fix gray placeholder boxes or broken image icons by checking DNS filters and refreshing the image cache.',
    steps: [
      {
        step: 1,
        title: 'Periksa Apakah DNS Pribadi atau Ad-Blocker Memblokir Aset',
        titleEn: 'Check Whether Private DNS or Ad-Blockers Block Assets',
        description:
          'Beberapa filter DNS ketat dapat menghalangi pemuatan aset gambar eksternal. Coba matikan sementara DNS kustom.',
        descriptionEn:
          'Aggressive DNS rules can block external image CDNs. Try temporarily switching off custom Private DNS.',
        keywords: ['Thumbnail Gagal', 'DNS Pribadi'],
        keywordsEn: ['Missing Thumbnails', 'Private DNS'],
      },
      {
        step: 2,
        title: 'Tarik Layar Beranda ke Bawah untuk Memuat Ulang',
        titleEn: 'Pull Down Home Screen to Reload',
        description:
          'Lakukan pull-to-refresh atau bersihkan cache gambar di Pengaturan > Penyimpanan & Data.',
        descriptionEn:
          'Pull to refresh or clear image cache under Settings > Storage & Data.',
        keywords: ['Pull to Refresh', 'Cache Gambar'],
        keywordsEn: ['Pull to Refresh', 'Image Cache'],
      },
    ],
  },
  {
    id: 'art-teknis-11',
    category: 'Bantuan Teknis',
    title: 'Mengurangi Konsumsi Baterai Berlebih saat Menonton Anime 60FPS',
    titleEn: 'Reducing Battery Drain While Watching 60FPS Anime',
    summary:
      'Streaming 60FPS dan 4K memerlukan kerja GPU tinggi; ikuti tips berikut agar baterai tetap awet saat menonton lama.',
    summaryEn:
      '60FPS and 4K decoding demand higher GPU throughput; follow these tips to preserve battery during long viewing sessions.',
    steps: [
      {
        step: 1,
        title: 'Gunakan Resolusi 720p atau 1080p Standar saat Baterai di Bawah 25%',
        titleEn: 'Use 720p or Standard 1080p Below 25% Battery',
        description:
          'Menurunkan resolusi dari 4K ke 1080p atau 720p memangkas konsumsi daya decoding secara signifikan.',
        descriptionEn:
          'Stepping down from 4K to 1080p or 720p cuts hardware video decoding power usage substantially.',
        keywords: ['Hemat Baterai', '60FPS'],
        keywordsEn: ['Save Battery', '60FPS'],
      },
      {
        step: 2,
        title: 'Aktifkan Tema Gelap OLED dan Turunkan Kecerahan',
        titleEn: 'Use OLED Dark Theme and Moderate Brightness',
        description:
          'Tema gelap #00040C mematikan piksel hitam pada layar OLED dan menjaga suhu ponsel tetap sejuk.',
        descriptionEn:
          'The #00040C dark theme turns off black OLED pixels and keeps your phone running cooler.',
        keywords: ['Layar OLED', 'Suhu Ponsel'],
        keywordsEn: ['OLED Display', 'Device Temperature'],
      },
    ],
  },
  {
    id: 'art-teknis-12',
    category: 'Bantuan Teknis',
    title: 'Mengatasi Ponsel Terasa Panas (Overheating) saat Live atau Streaming 4K',
    titleEn: 'Preventing Phone Overheating During Live Streams or 4K Playback',
    summary:
      'Cegah throttling performa dan patah-patah video akibat suhu perangkat meningkat selama sesi menonton panjang.',
    summaryEn:
      'Prevent thermal throttling and frame drops caused by device heat buildup during extended viewing sessions.',
    steps: [
      {
        step: 1,
        title: 'Lepaskan Casing Tebal dan Hindari Menonton Sambil Mengisi Daya Cepat',
        titleEn: 'Remove Thick Cases and Avoid Fast Charging While Watching',
        description:
          'Fast charging bersamaan dengan streaming 60FPS meningkatkan panas baterai secara drastis.',
        descriptionEn:
          'Fast charging simultaneously with 60FPS streaming dramatically increases battery heat.',
        keywords: ['Overheating', 'Thermal Throttling'],
        keywordsEn: ['Overheating', 'Thermal Throttling'],
      },
      {
        step: 2,
        title: 'Matikan Mode Ambient dan Turunkan Resolusi ke 720p60',
        titleEn: 'Turn Off Ambient Mode and Step Down to 720p60',
        description:
          'Beri jeda perangkat selama 5 menit atau kurangi beban grafis dengan menonaktifkan efek visual ekstra.',
        descriptionEn:
          'Give your phone a 5-minute cooldown or reduce GPU workload by disabling extra visual shaders.',
        keywords: ['Kurangi Beban GPU', '720p60'],
        keywordsEn: ['Reduce GPU Load', '720p60'],
      },
    ],
  },
  {
    id: 'art-teknis-13',
    category: 'Bantuan Teknis',
    title: 'Mengatasi Keterlambatan Suara (Audio Delay) pada TWS / Earphone Bluetooth',
    titleEn: 'Fixing Bluetooth Audio Delay on TWS Earbuds and Headphones',
    summary:
      'Jika suara tertinggal sepersekian detik saat memakai headset nirkabel, aktifkan mode latensi rendah perangkat audio Anda.',
    summaryEn:
      'If audio lags a fraction of a second behind video on wireless headphones, enable low-latency mode on your audio gear.',
    steps: [
      {
        step: 1,
        title: 'Aktifkan Mode Gaming / Low Latency di Aplikasi TWS Anda',
        titleEn: 'Turn On Game / Low Latency Mode in Your Earbuds App',
        description:
          'Sebagian besar TWS modern memiliki opsi Game Mode untuk memangkas delay audio Bluetooth dari 250ms ke di bawah 60ms.',
        descriptionEn:
          'Most modern TWS earbuds include a Game Mode that drops Bluetooth latency from ~250ms to under 60ms.',
        keywords: ['TWS Bluetooth', 'Game Mode'],
        keywordsEn: ['Bluetooth TWS', 'Game Mode'],
      },
      {
        step: 2,
        title: 'Ganti Codec Audio di Opsi Pengembang Android jika Perlu',
        titleEn: 'Switch Audio Codec in Android Settings If Needed',
        description:
          'Pastikan perangkat memakai codec AAC atau aptX Adaptive dan hindari interferensi Bluetooth di area padat sinyal 2.4GHz.',
        descriptionEn:
          'Use AAC or aptX Adaptive codecs where supported and reduce 2.4GHz wireless interference.',
        keywords: ['Codec AAC', 'aptX'],
        keywordsEn: ['AAC Codec', 'aptX'],
      },
    ],
  },
  {
    id: 'art-teknis-14',
    category: 'Bantuan Teknis',
    title: 'Penyesuaian Tampilan Layar Berponi (Notch / Punch-Hole) & Edge-to-Edge',
    titleEn: 'Adjusting Display Fit for Notches, Punch-Holes & Edge-to-Edge Screens',
    summary:
      'KuroTube mendukung penuh tampilan Edge-to-Edge Android sehingga status bar dan bilah navigasi berpadu rapi tanpa menutupi tombol.',
    summaryEn:
      'KuroTube fully supports Android Edge-to-Edge insets so status bars and navigation gestures never obscure interactive controls.',
    steps: [
      {
        step: 1,
        title: 'Gunakan Rasio Asli 16:9 Jika Notch Menutupi Takarir',
        titleEn: 'Use Native 16:9 Fit If a Camera Cutout Covers Subtitles',
        description:
          'Cubit ke dalam pada mode layar penuh untuk mengembalikan video ke bingkai aman jauh dari lubang kamera depan.',
        descriptionEn:
          'Pinch inward during fullscreen playback to return the video inside safe margins away from the front camera cutout.',
        keywords: ['Notch', 'Edge-to-Edge'],
        keywordsEn: ['Camera Cutout', 'Edge-to-Edge'],
      },
      {
        step: 2,
        title: 'Periksa Pengaturan Tampilan Layar Penuh Aplikasi di Android',
        titleEn: 'Check Android Fullscreen App Cutout Setting',
        description:
          'Di Pengaturan Android > Tampilan > Aplikasi Layar Penuh, pastikan KuroTube disetel Otomatis.',
        descriptionEn:
          'Under Android Settings > Display > Camera Cutout / Fullscreen Apps, ensure KuroTube is set to Auto.',
        keywords: ['Punch-Hole', 'Bilah Status'],
        keywordsEn: ['Punch-Hole', 'Status Bar'],
      },
    ],
  },
  {
    id: 'art-teknis-15',
    category: 'Bantuan Teknis',
    title: 'Menggunakan KuroTube dalam Mode Layar Terpisah (Split Screen / Multi-Window)',
    titleEn: 'Using KuroTube in Split-Screen and Multi-Window Mode',
    summary:
      'Tonton episode anime di separuh layar atas sambil mencatat atau membalas pesan di separuh layar bawah Android.',
    summaryEn:
      'Watch anime in the top half of your screen while taking notes or replying to messages in the bottom half on Android.',
    steps: [
      {
        step: 1,
        title: 'Buka Layar Recent Apps dan Ketuk Ikon Aplikasi KuroTube',
        titleEn: 'Open Recent Apps and Tap the KuroTube App Icon',
        description:
          'Tekan ikon logo KuroTube di atas kartu pratinjau aplikasi pada menu Recent Apps Android.',
        descriptionEn:
          'Tap the KuroTube icon above its preview card in the Android Recent Apps switcher.',
        keywords: ['Split Screen', 'Multi-Window'],
        keywordsEn: ['Split Screen', 'Multi-Window'],
      },
      {
        step: 2,
        title: 'Pilih Layar Terpisah dan Pilih Aplikasi Kedua',
        titleEn: 'Choose Split Screen and Pick a Second App',
        description:
          'Antarmuka KuroTube otomatis menyesuaikan ukuran kontainer sempit dengan tata letak responsif.',
        descriptionEn:
          'KuroTube\'s responsive UI automatically adapts to narrow container dimensions.',
        keywords: ['Tata Letak Responsif', 'Multitasking'],
        keywordsEn: ['Responsive Layout', 'Multitasking'],
      },
    ],
  },
  {
    id: 'art-teknis-16',
    category: 'Bantuan Teknis',
    title: 'Mengatasi Keyboard Virtual Menutupi Kolom Ketik Komentar atau Danmaku',
    titleEn: 'Fixing Virtual Keyboard Covering Comment or Danmaku Input Fields',
    summary:
      'Jika papan ketik menutup kolom input saat hendak mengirim komentar, lakukan penyesuaian scroll atau rotasi sementara.',
    summaryEn:
      'If the on-screen keyboard obscures the comment input box while typing, adjust scroll focus or switch orientation temporarily.',
    steps: [
      {
        step: 1,
        title: 'Gulir Halaman Komentar Sedikit ke Atas Sebelum Mengetik',
        titleEn: 'Scroll the Comment Drawer Up Slightly Before Typing',
        description:
          'Ketuk kotak komentar agar sistem otomatis menggulir kolom input ke area aman di atas keyboard.',
        descriptionEn:
          'Tap the comment box so the viewport scrolls the input cleanly above the soft keyboard.',
        keywords: ['Keyboard Virtual', 'Kolom Komentar'],
        keywordsEn: ['Soft Keyboard', 'Comment Box'],
      },
      {
        step: 2,
        title: 'Gunakan Mode Potret untuk Menulis Komentar Panjang',
        titleEn: 'Use Portrait Mode for Long Comments',
        description:
          'Putar ponsel ke posisi vertikal saat menulis balasan panjang agar area baca di atas keyboard lebih lega.',
        descriptionEn:
          'Hold the phone vertically when composing longer replies for maximum reading space above the keyboard.',
        keywords: ['Mode Potret', 'Mengetik'],
        keywordsEn: ['Portrait Mode', 'Typing'],
      },
    ],
  },
  {
    id: 'art-teknis-17',
    category: 'Bantuan Teknis',
    title: 'Memecahkan Masalah Video Muncul Pesan Error Pemutar atau Format Tidak Didukung',
    titleEn: 'Troubleshooting Player Error Messages or Unsupported Format Warnings',
    summary:
      'Atasi gangguan pemutaran akibat sesi token media kedaluwarsa atau pemutusan koneksi mendadak.',
    summaryEn:
      'Resolve playback errors caused by expired media stream tokens or sudden connection drops.',
    steps: [
      {
        step: 1,
        title: 'Ketuk Tombol Coba Lagi pada Overlay Error Pemutar',
        titleEn: 'Tap Retry on the Player Error Overlay',
        description:
          'Tekan Muat Ulang di tengah layar pemutar untuk meminta URL stream baru yang aktif.',
        descriptionEn:
          'Tap Reload in the center of the player to request a fresh, valid stream URL.',
        keywords: ['Error Pemutar', 'Muat Ulang'],
        keywordsEn: ['Player Error', 'Reload'],
      },
      {
        step: 2,
        title: 'Periksa Jam & Tanggal Sistem Android Anda',
        titleEn: 'Check Your Android System Date & Time',
        description:
          'Jam perangkat yang tidak sinkron (terlambat/terlalu cepat) dapat menyebabkan validasi sertifikat HTTPS streaming ditolak.',
        descriptionEn:
          'An out-of-sync device clock can cause HTTPS streaming certificate checks to fail.',
        keywords: ['Tanggal Otomatis', 'Sertifikat HTTPS'],
        keywordsEn: ['Automatic Time', 'HTTPS Certificate'],
      },
    ],
  },
  {
    id: 'art-teknis-18',
    category: 'Bantuan Teknis',
    title: 'Mengatasi Notifikasi Push Unggahan Baru Terlambat Masuk ke Ponsel',
    titleEn: 'Fixing Delayed Push Notifications for New Uploads',
    summary:
      'Pastikan sistem penghemat daya baterai Android tidak menidurkan layanan latar belakang penerima notifikasi KuroTube.',
    summaryEn:
      'Ensure Android battery optimization is not putting KuroTube\'s background notification listener to sleep.',
    steps: [
      {
        step: 1,
        title: 'Atur Penggunaan Baterai KuroTube ke Tidak Dibatasi',
        titleEn: 'Set KuroTube Battery Usage to Unrestricted',
        description:
          'Buka Pengaturan Perangkat > Aplikasi > KuroTube > Baterai lalu pilih Tidak Dibatasi (Unrestricted).',
        descriptionEn:
          'Open Device Settings > Apps > KuroTube > Battery and select Unrestricted.',
        keywords: ['Notifikasi Terlambat', 'Baterai Tidak Dibatasi'],
        keywordsEn: ['Delayed Notifications', 'Unrestricted Battery'],
      },
      {
        step: 2,
        title: 'Aktifkan Sinkronisasi Latar Belakang Sistem',
        titleEn: 'Allow Background Data Usage',
        description:
          'Pastikan Penghemat Data (Data Saver) sistem tidak memblokir data latar belakang bagi KuroTube.',
        descriptionEn:
          'Verify system Data Saver is not blocking background network data for KuroTube.',
        keywords: ['Data Latar Belakang', 'Push Notification'],
        keywordsEn: ['Background Data', 'Push Notification'],
      },
    ],
  },
  {
    id: 'art-teknis-19',
    category: 'Bantuan Teknis',
    title: 'Memeriksa Kompatibilitas VPN, Proxy, dan DNS Pribadi saat Streaming',
    titleEn: 'Checking VPN, Proxy, and Private DNS Compatibility While Streaming',
    summary:
      'Pemakaian server VPN jauh dapat menurunkan kecepatan transfer video 60FPS atau memicu verifikasi keamanan tambahan.',
    summaryEn:
      'Distant VPN tunnels can bottleneck 60FPS streaming throughput or trigger extra security challenges.',
    steps: [
      {
        step: 1,
        title: 'Matikan VPN Sementara Saat Mengalami Buffering Parah',
        titleEn: 'Pause VPN Temporarily During Heavy Buffering',
        description:
          'Hubungkan langsung ke jaringan ISP lokal Anda untuk memanfaatkan server CDN terdekat berlatensi rendah.',
        descriptionEn:
          'Connect directly through your local ISP to reach the nearest low-latency CDN edge server.',
        keywords: ['VPN', 'Server CDN Terdekat'],
        keywordsEn: ['VPN', 'Nearest CDN'],
      },
      {
        step: 2,
        title: 'Gunakan Split Tunneling Jika Tetap Memerlukan VPN',
        titleEn: 'Use Split Tunneling If VPN Is Required',
        description:
          'Kecualikan aplikasi KuroTube di pengaturan Split Tunneling VPN Anda agar streaming tetap berkecepatan penuh.',
        descriptionEn:
          'Bypass KuroTube in your VPN app\'s Split Tunneling list so video streams run at full speed.',
        keywords: ['Split Tunneling', 'Kecepatan Penuh'],
        keywordsEn: ['Split Tunneling', 'Full Speed'],
      },
    ],
  },
  {
    id: 'art-teknis-20',
    category: 'Bantuan Teknis',
    title: 'Mengatasi Glitch Grafis atau Patah-Patah UI di Perangkat GPU Lawas',
    titleEn: 'Fixing Visual Glitches or UI Stutter on Older GPUs',
    summary:
      'Optimalkan kelancaran animasi gulir antarmuka pada ponsel dengan spesifikasi menengah ke bawah.',
    summaryEn:
      'Optimize scrolling and animation smoothness on budget or older Android hardware.',
    steps: [
      {
        step: 1,
        title: 'Matikan Animasi Maskot dan Kurangi Efek Transisi',
        titleEn: 'Turn Off Mascot Animations and Reduce Motion',
        description:
          'Buka Pengaturan > Tampilan & Aplikasi dan matikan Animasi Maskot Tako untuk meringankan beban rendering.',
        descriptionEn:
          'Open Settings > Appearance & App and disable Tako Mascot Animations / Reduce Motion to ease UI rendering.',
        keywords: ['Glitch Grafis', 'GPU Lawas'],
        keywordsEn: ['Visual Glitch', 'Legacy GPU'],
      },
      {
        step: 2,
        title: 'Perbarui Android System WebView dari Play Store',
        titleEn: 'Update Android System WebView from Play Store',
        description:
          'Pembaruan komponen WebView menghadirkan perbaikan akselerasi perangkat keras Chromium terbaru.',
        descriptionEn:
          'Updating WebView installs the latest Chromium hardware acceleration fixes.',
        keywords: ['Update WebView', 'Akselerasi Hardware'],
        keywordsEn: ['Update WebView', 'Hardware Acceleration'],
      },
    ],
  },
  {
    id: 'art-teknis-21',
    category: 'Bantuan Teknis',
    title: 'Memulihkan Aplikasi jika Muncul Layar Kosong saat Membuka Halaman',
    titleEn: 'Recovering the App If a Blank Screen Appears on Navigation',
    summary:
      'Gunakan tombol Muat Ulang Bawaan atau pemulihan Error Boundary saat sebuah modul halaman gagal termuat.',
    summaryEn:
      'Use the built-in Reload button or Error Boundary recovery whenever a page module fails to load.',
    steps: [
      {
        step: 1,
        title: 'Ketuk Tombol Muat Ulang pada Banner Pemulihan',
        titleEn: 'Tap Reload on the Recovery Overlay',
        description:
          'Setiap halaman dilengkapi pelindung ErrorBoundary yang menyediakan tombol Coba Lagi atau Kembali ke Beranda.',
        descriptionEn:
          'Every view is protected by an ErrorBoundary offering Retry and Back to Home recovery actions.',
        keywords: ['Layar Kosong', 'ErrorBoundary'],
        keywordsEn: ['Blank Screen', 'ErrorBoundary'],
      },
      {
        step: 2,
        title: 'Tutup Aplikasi dari Recent Apps dan Luncurkan Ulang',
        titleEn: 'Close App from Recent Apps and Relaunch',
        description:
          'Menutup paksa aplikasi memuat ulang proses renderer WebView yang baru dan bersih.',
        descriptionEn:
          'Closing and reopening spawns a fresh WebView renderer process.',
        keywords: ['Renderer Baru', 'Recent Apps'],
        keywordsEn: ['Fresh Renderer', 'Recent Apps'],
      },
    ],
  },
  {
    id: 'art-teknis-22',
    category: 'Bantuan Teknis',
    title: 'Syarat Minimum Sistem Operasi Android dan Spesifikasi Perangkat',
    titleEn: 'Minimum Android OS Requirements and Device Specifications',
    summary:
      'Pastikan ponsel atau tablet Anda memenuhi spesifikasi minimum agar fitur 60FPS, Voice Search, dan KuroShorts berjalan optimal.',
    summaryEn:
      'Check that your phone or tablet meets baseline requirements for smooth 60FPS playback, Voice Search, and KuroShorts.',
    steps: [
      {
        step: 1,
        title: 'Periksa Versi Android Minimal (Android 7.0 / API 24)',
        titleEn: 'Verify Minimum Android Version (Android 7.0 / API 24)',
        description:
          'KuroTube mendukung perangkat mulai Android 7.0 Nougat ke atas, dengan performa optimal pada Android 10 hingga Android 16.',
        descriptionEn:
          'KuroTube supports Android 7.0 Nougat and newer, with peak performance on Android 10 through Android 16.',
        keywords: ['Android 7.0', 'API 24'],
        keywordsEn: ['Android 7.0', 'API 24'],
      },
      {
        step: 2,
        title: 'Pastikan Spesifikasi RAM dan Ruang Kosong Memadai',
        titleEn: 'Ensure Adequate RAM and Free Storage',
        description:
          'Direkomendasikan RAM minimal 3 GB dan ruang penyimpanan bebas minimal 500 MB untuk cache dan unduhan.',
        descriptionEn:
          'At least 3 GB of RAM and 500 MB of free storage are recommended for caching and offline downloads.',
        keywords: ['RAM 3 GB', 'Spesifikasi Minimum'],
        keywordsEn: ['3 GB RAM', 'Minimum Specs'],
      },
    ],
  },
  {
    id: 'art-teknis-23',
    category: 'Bantuan Teknis',
    title: 'Menangani Kendala Unggah Screenshot Laporan di Halaman Pusat Bantuan',
    titleEn: 'Troubleshooting Screenshot Attachment Uploads in Help Center',
    summary:
      'Jika lampiran screenshot ditolak saat mengirim formulir Hubungi Kami, periksa format berkas dan batas ukuran maksimal 5 MB.',
    summaryEn:
      'If a screenshot fails to attach on the Contact Us form, verify the image format and the 5 MB file size limit.',
    steps: [
      {
        step: 1,
        title: 'Pastikan Format Gambar adalah PNG, JPG, atau WebP',
        titleEn: 'Use PNG, JPG, or WebP Image Formats',
        description:
          'Hindari melampirkan file RAW atau dokumen PDF pada kolom screenshot Pusat Bantuan.',
        descriptionEn:
          'Avoid selecting RAW camera files or PDFs in the Help Center screenshot picker.',
        keywords: ['Lampiran Screenshot', 'Maksimal 5MB'],
        keywordsEn: ['Screenshot Attachment', '5MB Limit'],
      },
      {
        step: 2,
        title: 'Kompres Gambar Bila Ukurannya Melebihi 5 MB',
        titleEn: 'Resize or Crop Images Larger Than 5 MB',
        description:
          'Tangkapan layar standar ponsel umumnya berukuran 300 KB – 2 MB; pangkas bagian yang relevan jika file terlalu besar.',
        descriptionEn:
          'Standard phone screenshots are typically 300 KB–2 MB; crop to the relevant area if oversized.',
        keywords: ['Kompres Gambar', 'PNG JPG'],
        keywordsEn: ['Compress Image', 'PNG JPG'],
      },
    ],
  },
  {
    id: 'art-teknis-24',
    category: 'Bantuan Teknis',
    title: 'Menggunakan Tombol Kembali (Back) Android untuk Menutup Modal dan Laci',
    titleEn: 'Using the Android Back Button to Dismiss Modals and Drawers',
    summary:
      'Menekan tombol/gestur Kembali Android di halaman dalam secara bertahap menutup pemutar layar penuh, drawer, atau kembali ke beranda.',
    summaryEn:
      'Pressing the Android Back button or edge gesture cleanly exits fullscreen mode, closes open drawers, or navigates back to Home.',
    steps: [
      {
        step: 1,
        title: 'Tekan Kembali Sekali untuk Menutup Video Layar Penuh',
        titleEn: 'Press Back Once to Exit Fullscreen Video',
        description:
          'Saat menonton dalam mode landscape penuh, gestur kembali keluar ke tampilan pemutar standar.',
        descriptionEn:
          'While watching in landscape fullscreen, a back gesture exits smoothly back to the standard watch page.',
        keywords: ['Tombol Back', 'Navigasi Gestur'],
        keywordsEn: ['Back Button', 'Gesture Navigation'],
      },
      {
        step: 2,
        title: 'Tekan Kembali Kembali ke Halaman Sebelumnya',
        titleEn: 'Press Back to Return to the Previous Page',
        description:
          'Riwayat navigasi HashRouter terintegrasi penuh dengan tombol Back sistem Android.',
        descriptionEn:
          'In-app HashRouter navigation history integrates seamlessly with Android\'s system Back handling.',
        keywords: ['HashRouter', 'Back Navigation'],
        keywordsEn: ['HashRouter', 'Back Navigation'],
      },
    ],
  },
  {
    id: 'art-teknis-25',
    category: 'Bantuan Teknis',
    title: 'Menyertakan Informasi Diagnostik Lengkap Saat Menghubungi Dukungan',
    titleEn: 'Including Complete Diagnostic Info When Contacting Support',
    summary:
      'Bantu teknisi KuroTeam menyelesaikan bug lebih cepat dengan menyertakan versi aplikasi, model ponsel, dan langkah kejadian di laporan Anda.',
    summaryEn:
      'Help KuroTeam engineers resolve bugs faster by including your app version, device model, and reproduction steps.',
    steps: [
      {
        step: 1,
        title: 'Catat Versi Aplikasi di Pengaturan > Tentang',
        titleEn: 'Check App Version in Settings > About',
        description:
          'Lihat nomor versi KuroTube (misalnya v1.1.8+Stable.202611292200) serta model perangkat Android yang Anda gunakan.',
        descriptionEn:
          'Note the KuroTube build number (e.g., v1.1.8+Stable.202611292200) and your Android phone model.',
        keywords: ['Info Diagnostik', 'Versi Aplikasi'],
        keywordsEn: ['Diagnostic Info', 'App Version'],
      },
      {
        step: 2,
        title: 'Kirimkan Rincian di Formulir Hubungi Kami',
        titleEn: 'Submit Details in the Contact Us Form',
        description:
          'Jelaskan langkah sebelum error terjadi, pesan error yang muncul, serta lampirkan screenshot jika tersedia.',
        descriptionEn:
          'Describe the steps leading up to the error, the exact error text shown, and attach a screenshot if available.',
        keywords: ['Hubungi Kami', 'Laporan Bug'],
        keywordsEn: ['Contact Us', 'Bug Report'],
      },
    ],
  },
  {
    id: 'art-teknis-26',
    category: 'Bantuan Teknis',
    title: 'Memulihkan Database Penyimpanan Lokal (IndexedDB) Jika Terjadi Korup',
    titleEn: 'Recovering Corrupted Local Storage Database (IndexedDB)',
    summary:
      'Apabila data riwayat lokal atau sesi guest tidak dapat disimpan karena korup, lakukan inisialisasi ulang database lokal secara aman.',
    summaryEn:
      'If local watch history or guest session data fails to save due to storage corruption, safely re-initialize the local database.',
    steps: [
      {
        step: 1,
        title: 'Sinkronkan atau Catat Item Penting Terlebih Dahulu',
        titleEn: 'Sync or Note Important Items First',
        description:
          'Jika sudah login akun resmi, data cloud Anda tetap aman di server.',
        descriptionEn:
          'If signed in to an account, your synced data remains preserved safely.',
        keywords: ['IndexedDB Korup', 'Reset Lokal'],
        keywordsEn: ['Corrupted IndexedDB', 'Local Reset'],
      },
      {
        step: 2,
        title: 'Jalankan Pembersihan Cache & Data Sesi di Pengaturan',
        titleEn: 'Run Cache & Local Session Cleanup in Settings',
        description:
          'Buka Pengaturan > Penyimpanan & Data lalu pilih Reset Cache Lokal dan mulai ulang aplikasi.',
        descriptionEn:
          'Go to Settings > Storage & Data, choose Reset Local Cache, and relaunch the app.',
        keywords: ['Reset Database', 'Mulai Ulang'],
        keywordsEn: ['Reset Database', 'Relaunch'],
      },
    ],
  },
];
