import type { HelpTopic } from '../helpTopics';

export const playbackTopics: HelpTopic[] = [
  {
    id: 'art-nonton-1',
    category: 'Pemutaran Video',
    title: 'Panduan Menikmati Tayangan Anime 60FPS Ultra HD dan Pengaturan Resolusi',
    titleEn: 'Guide to Watching 60FPS Ultra HD Anime and Resolution Settings',
    summary:
      'KuroTube dirancang khusus untuk memutar konten anime dan animasi aksi dengan frame rate tinggi native 60FPS, menghasilkan gerakan animasi pertarungan dan efek visual yang jauh lebih halus dibandingkan pemutar konvensional.',
    summaryEn:
      'KuroTube is built to play anime and action animation at native 60FPS high frame rates, delivering noticeably smoother fight choreography and visual effects than standard players.',
    prerequisites:
      'Kecepatan koneksi internet minimal 10 Mbps untuk resolusi 1080p 60FPS dan 25 Mbps untuk 4K UHD.',
    prerequisitesEn:
      'Minimum internet connection speed of 10 Mbps for 1080p 60FPS and 25 Mbps for 4K UHD.',
    steps: [
      {
        step: 1,
        title: 'Buka Menu Pengaturan Pemutar Video',
        titleEn: 'Open Video Player Settings',
        description:
          'Saat video sedang diputar, ketuk permukaan layar untuk memunculkan antarmuka kontrol, lalu ketuk ikon Roda Gigi (Pengaturan) di sudut kanan atas pemutar.',
        descriptionEn:
          'While a video is playing, tap the screen to reveal the player controls, then tap the Gear (Settings) icon in the top-right corner.',
        keywords: ['Kontrol Pemutar', 'Ikon Roda Gigi', 'Pengaturan'],
        keywordsEn: ['Player Controls', 'Gear Icon', 'Settings'],
      },
      {
        step: 2,
        title: 'Pilih Menu Kualitas Video',
        titleEn: 'Select Video Quality Menu',
        description:
          'Pada menu pop-up yang muncul, pilih opsi Kualitas Video. Anda akan melihat daftar resolusi yang tersedia dengan label 60FPS.',
        descriptionEn:
          'In the pop-up menu, select Video Quality. You will see a list of available resolutions labeled with 60FPS.',
        keywords: ['Kualitas Video', 'Resolusi 60FPS', '1080p60'],
        keywordsEn: ['Video Quality', '60FPS Resolution', '1080p60'],
      },
      {
        step: 3,
        title: 'Terapkan Resolusi Pilihan',
        titleEn: 'Apply Preferred Resolution',
        description:
          'Pilih opsi 1080p 60FPS atau 4K 60FPS. Pemutar akan melakukan buffering transisi secara otomatis tanpa memutus pemutaran audio.',
        descriptionEn:
          'Select 1080p 60FPS or 4K 60FPS. The player transitions seamlessly without interrupting audio playback.',
        keywords: ['1080p 60FPS', '4K 60FPS', 'Buffering Transisi'],
        keywordsEn: ['1080p 60FPS', '4K 60FPS', 'Seamless Buffering'],
      },
    ],
    notes:
      'Jika koneksi internet Anda mengalami penurunan kecepatan sewaktu-waktu, sistem KuroTube secara cerdas akan mengaktifkan adaptif bitrate agar pemutaran tetap berjalan lancar.',
    notesEn:
      'If your internet speed fluctuates, KuroTube intelligently enables adaptive bitrate streaming to keep playback smooth.',
    popular: true,
  },
  {
    id: 'art-nonton-2',
    category: 'Pemutaran Video',
    title: 'Tata Cara Penggunaan Fitur Picture-in-Picture (PiP) dan Mini Player',
    titleEn: 'How to Use Picture-in-Picture (PiP) and Mini Player',
    summary:
      'Fitur Picture-in-Picture (PiP) memungkinkan pengguna menonton episode anime favorit dalam jendela melayang mini sambil membuka aplikasi lain atau menjelajahi menu beranda KuroTube.',
    summaryEn:
      'Picture-in-Picture (PiP) lets you watch anime episodes in a floating mini window while using other apps or browsing KuroTube.',
    prerequisites:
      'Izin Gambar-dalam-Gambar (PiP) telah diizinkan pada pengaturan sistem operasi perangkat Android Anda.',
    prerequisitesEn:
      'Picture-in-Picture (PiP) permission is enabled in your Android device system settings.',
    steps: [
      {
        step: 1,
        title: 'Aktifkan Video dalam Layar Penuh atau Standar',
        titleEn: 'Play Video in Standard or Fullscreen View',
        description:
          'Putar video anime pilihan Anda, lalu sentuh layar untuk menampilkan bilah kontrol pemutar.',
        descriptionEn:
          'Start playing your chosen anime video, then tap the screen to display the player control bar.',
        keywords: ['Bilah Kontrol', 'Video Anime'],
        keywordsEn: ['Control Bar', 'Anime Video'],
      },
      {
        step: 2,
        title: 'Tekan Ikon Picture-in-Picture',
        titleEn: 'Tap the Picture-in-Picture Icon',
        description:
          'Ketuk tombol ikon PiP (Layar Ganda) di baris tombol kontrol bawah pemutar, atau tekan tombol Home fisik perangkat Android Anda saat video berjalan.',
        descriptionEn:
          'Tap the PiP (dual-screen) button in the bottom player controls, or press your Android Home button/gesture while playback is active.',
        keywords: ['Ikon PiP', 'Layar Ganda', 'Tombol Home'],
        keywordsEn: ['PiP Icon', 'Dual Screen', 'Home Button'],
      },
      {
        step: 3,
        title: 'Atur Posisi dan Ukuran Jendela Mini',
        titleEn: 'Move and Resize the Mini Window',
        description:
          'Jendela video melayang dapat digeser ke sudut layar mana pun atau diperbesar dengan gestur cubit (pinch-to-zoom) dua jari.',
        descriptionEn:
          'Drag the floating window to any corner of your screen or resize it using a two-finger pinch-to-zoom gesture.',
        keywords: ['Jendela Melayang', 'Pinch-to-zoom'],
        keywordsEn: ['Floating Window', 'Pinch-to-zoom'],
      },
    ],
    notes:
      'Untuk menutup jendela PiP, cukup seret jendela video ke tanda silang di bagian bawah layar perangkat Anda.',
    notesEn:
      'To close the PiP window, simply drag it onto the dismiss X at the bottom of your screen.',
    popular: true,
  },
  {
    id: 'art-nonton-3',
    category: 'Pemutaran Video',
    title: 'Pengaturan Mode Teater (Theater Mode) dan Rotasi Otomatis Layar',
    titleEn: 'Theater Mode and Screen Auto-Rotation Settings',
    summary:
      'Mode Teater memberikan pengalaman menonton sinematik dengan memperlebar aspek rasio tampilan video ke batas maksimal layar tanpa menyembunyikan bilah komentar dan deskripsi video.',
    summaryEn:
      'Theater Mode provides a cinematic viewing frame by widening the player across the viewport without hiding comments or descriptions.',
    steps: [
      {
        step: 1,
        title: 'Buka Kontrol Tampilan Video',
        titleEn: 'Open Video Display Controls',
        description:
          'Sentuh layar video yang sedang berputar dan temukan ikon Mode Teater di bilah kanan kontrol.',
        descriptionEn:
          'Tap the playing video screen and locate the Theater Mode icon on the right side of the control bar.',
        keywords: ['Mode Teater', 'Kontrol Video'],
        keywordsEn: ['Theater Mode', 'Video Controls'],
      },
      {
        step: 2,
        title: 'Beralih ke Orientasi Layar Penuh Sinematik',
        titleEn: 'Switch to Cinematic Fullscreen Orientation',
        description:
          'Ketuk tombol Layar Penuh atau putar perangkat Anda ke posisi horizontal (landscape) jika fitur Auto-Rotate perangkat dalam keadaan aktif.',
        descriptionEn:
          'Tap the Fullscreen button or rotate your phone into landscape orientation if system Auto-Rotate is enabled.',
        keywords: ['Layar Penuh', 'Auto-Rotate', 'Landscape'],
        keywordsEn: ['Fullscreen', 'Auto-Rotate', 'Landscape'],
      },
    ],
    notes:
      'Anda dapat mengunci orientasi layar agar tidak berputar secara tidak sengaja melalui tombol Kunci Rotasi pada menu cepat pemutar.',
    notesEn:
      'You can lock screen orientation to prevent accidental rotation using the Rotation Lock toggle in the quick player menu.',
  },
  {
    id: 'art-nonton-4',
    category: 'Pemutaran Video',
    title: 'Konfigurasi Takarir (Subtitles), Sinkronisasi Waktu, dan Gaya Teks',
    titleEn: 'Configuring Subtitles, Timing Sync, and Text Styling',
    summary:
      'KuroTube mendukung takarir multi-bahasa resmi dan takarir berbasis komunitas dengan dukungan kustomisasi font anime yang nyaman dibaca di layar smartphone.',
    summaryEn:
      'KuroTube supports official and community multi-language subtitles with crisp, customizable typography tailored for smartphone screens.',
    steps: [
      {
        step: 1,
        title: 'Nyalakan Fitur Takarir (Closed Captions)',
        titleEn: 'Turn On Closed Captions',
        description:
          'Ketuk ikon CC pada bilah pemutar untuk mengaktifkan takarir secara langsung.',
        descriptionEn:
          'Tap the CC icon on the player bar to enable subtitles immediately.',
        keywords: ['Ikon CC', 'Closed Captions', 'Takarir'],
        keywordsEn: ['CC Icon', 'Closed Captions', 'Subtitles'],
      },
      {
        step: 2,
        title: 'Pilih Bahasa yang Tersedia',
        titleEn: 'Choose Available Language',
        description:
          'Pilih bahasa yang diinginkan, seperti Bahasa Indonesia atau English, pada daftar pilihan bahasa takarir.',
        descriptionEn:
          'Select your preferred language, such as Bahasa Indonesia or English, from the subtitle language list.',
        keywords: ['Bahasa Indonesia', 'English', 'Takarir Resmi'],
        keywordsEn: ['Indonesian', 'English', 'Official Subtitles'],
      },
      {
        step: 3,
        title: 'Sesuaikan Ukuran dan Latar Belakang Teks',
        titleEn: 'Adjust Text Size and Background Contrast',
        description:
          'Masuk ke Pengaturan Pemutar > Gaya Takarir untuk mengatur ukuran font (Kecil, Sedang, Besar) dan kontras bayangan teks.',
        descriptionEn:
          'Go to Player Settings > Subtitle Style to adjust font size (Small, Medium, Large) and drop-shadow contrast.',
        keywords: ['Gaya Takarir', 'Ukuran Font', 'Kontras Bayangan'],
        keywordsEn: ['Subtitle Style', 'Font Size', 'Drop Shadow'],
      },
    ],
    notes:
      'Jika takarir mengalami jeda beberapa milidetik dari suara karakter, gunakan penggeser Kalibrasi Takarir pada menu lanjutan.',
    notesEn:
      'If subtitles lag behind character dialogue by a few milliseconds, use the Subtitle Sync slider in the advanced menu.',
  },
  {
    id: 'art-nonton-5',
    category: 'Pemutaran Video',
    title: 'Pemilihan Trek Audio Ganda (Original Seiyuu vs Dubbing Indonesia)',
    titleEn: 'Selecting Dual Audio Tracks (Original Seiyuu vs. Indonesian Dub)',
    summary:
      'Beberapa judul anime di KuroTube dilengkapi dengan opsi trek audio multi-saluran, memungkinkan penonton memilih antara pengisi suara asli Jepang (Original Seiyuu) atau sulih suara resmi bahasa Indonesia.',
    summaryEn:
      'Selected anime titles on KuroTube include multi-track audio, allowing you to switch between original Japanese voice acting and official Indonesian dubbing.',
    steps: [
      {
        step: 1,
        title: 'Buka Menu Trek Audio',
        titleEn: 'Open Audio Track Menu',
        description:
          'Klik ikon Roda Gigi pada kontrol pemutar lalu pilih opsi Trek Audio.',
        descriptionEn:
          'Tap the Gear icon on the player controls and choose Audio Track.',
        keywords: ['Roda Gigi', 'Trek Audio'],
        keywordsEn: ['Gear Icon', 'Audio Track'],
      },
      {
        step: 2,
        title: 'Pilih Bahasa Suara Karakter',
        titleEn: 'Select Character Voice Language',
        description:
          'Pilih opsi Bahasa Jepang (Original) atau Bahasa Indonesia (Sulih Suara). Audio akan beralih seketika tanpa perlu memuat ulang video dari awal.',
        descriptionEn:
          'Choose Japanese (Original) or Indonesian (Dub). Audio switches instantly without restarting playback from the beginning.',
        keywords: ['Bahasa Jepang', 'Sulih Suara', 'Original Seiyuu'],
        keywordsEn: ['Japanese Audio', 'Dubbing', 'Original Seiyuu'],
      },
    ],
    notes:
      'Ketersediaan audio ganda bergantung pada lisensi masing-masing distributor anime yang diunggah ke platform.',
    notesEn:
      'Dual audio availability depends on the licensing terms of each anime distributor on the platform.',
  },
  {
    id: 'art-nonton-6',
    category: 'Pemutaran Video',
    title: 'Penghematan Kuota Data Seluler dan Optimalisasi Penggunaan Jaringan',
    titleEn: 'Saving Mobile Data and Optimizing Network Usage',
    summary:
      'Untuk menghemat pemakaian kuota saat bepergian atau menggunakan jaringan seluler terbatas, KuroTube menyediakan fitur Data Saver cerdas.',
    summaryEn:
      'To reduce mobile data usage while traveling or on metered networks, KuroTube offers a smart Data Saver mode.',
    steps: [
      {
        step: 1,
        title: 'Akses Pengaturan Aplikasi',
        titleEn: 'Open App Settings',
        description:
          'Buka menu Pengaturan melalui bilah samping atau ikon profil Anda.',
        descriptionEn:
          'Open Settings from the navigation sidebar or your profile icon.',
        keywords: ['Pengaturan', 'Data Saver'],
        keywordsEn: ['Settings', 'Data Saver'],
      },
      {
        step: 2,
        title: 'Aktifkan Mode Penghemat Kuota',
        titleEn: 'Enable Data Saver Mode',
        description:
          'Nyalakan sakelar Mode Penghemat Kuota. Fitur ini secara otomatis membatasi resolusi maksimum ke 480p saat mendeteksi koneksi seluler.',
        descriptionEn:
          'Turn on the Data Saver toggle. This automatically caps streaming resolution at 480p whenever a cellular network is detected.',
        keywords: ['Mode Penghemat Kuota', 'Resolusi 480p', 'Koneksi Seluler'],
        keywordsEn: ['Data Saver', '480p Cap', 'Cellular Network'],
      },
    ],
    notes:
      'Saat perangkat terhubung kembali ke jaringan Wi-Fi rumah, kualitas video akan secara otomatis kembali ke setelan tertinggi.',
    notesEn:
      'Once your device reconnects to Wi-Fi, video quality automatically returns to your highest preference.',
  },
  {
    id: 'art-nonton-7',
    category: 'Pemutaran Video',
    title: 'Tata Cara Mengunduh Video dan Menikmati Tayangan dalam Mode Offline',
    titleEn: 'How to Download Videos and Watch Offline',
    summary:
      'Pengguna dapat mengunduh video anime ke dalam penyimpanan lokal aplikasi untuk ditonton sewaktu-waktu di pesawat atau area tanpa sinyal seluler.',
    summaryEn:
      'You can save anime videos into local app storage to watch anytime on flights or in areas without mobile reception.',
    prerequisites:
      'Tersedia ruang penyimpanan bebas minimal 500 MB di memori internal perangkat Anda.',
    prerequisitesEn:
      'At least 500 MB of free internal storage space on your device.',
    steps: [
      {
        step: 1,
        title: 'Pilih Video yang Hendak Diunduh',
        titleEn: 'Select a Video to Download',
        description:
          'Buka halaman tonton video anime yang ingin Anda simpan secara lokal.',
        descriptionEn:
          'Open the watch page of the anime video you want to save locally.',
        keywords: ['Penyimpanan Lokal', 'Unduh Video'],
        keywordsEn: ['Local Storage', 'Download Video'],
      },
      {
        step: 2,
        title: 'Tekan Tombol Unduh',
        titleEn: 'Tap the Download Button',
        description:
          'Pada baris tombol di bawah judul video, tekan tombol Download (Unduh Offline). Pilih kualitas unduhan yang diinginkan (Standar 480p atau HD 720p).',
        descriptionEn:
          'In the action bar beneath the video title, tap Download (Offline). Choose your preferred download quality (Standard 480p or HD 720p).',
        keywords: ['Download', 'Unduh Offline', 'Kualitas Unduhan'],
        keywordsEn: ['Download', 'Offline Save', 'Download Quality'],
      },
      {
        step: 3,
        title: 'Akses Video di Menu Koleksi Offline',
        titleEn: 'Access Saved Videos in Offline Library',
        description:
          'Setelah proses penyimpanan selesai, video dapat diputar kapan saja melalui menu Koleksi Offline di tab Profil tanpa memerlukan kuota internet.',
        descriptionEn:
          'Once saved, videos can be played anytime from Offline Downloads in the Profile tab with zero mobile data required.',
        keywords: ['Koleksi Offline', 'Bebas Kuota'],
        keywordsEn: ['Offline Downloads', 'Zero Data'],
      },
    ],
    notes:
      'Video yang diunduh dilindungi enkripsi sistem dan tersimpan dengan aman di dalam direktori internal aplikasi KuroTube.',
    notesEn:
      'Downloaded videos are system-encrypted and stored securely inside KuroTube\'s internal app directory.',
    popular: true,
  },
  {
    id: 'art-nonton-8',
    category: 'Pemutaran Video',
    title: 'Mengubah Kecepatan Pemutaran Video dari 0.25x Hingga 2.0x',
    titleEn: 'Changing Video Playback Speed from 0.25x to 2.0x',
    summary:
      'Atur tempo pemutaran untuk menganalisis detail animasi sakuga secara gerak lambat atau mempercepat bagian rekap episode.',
    summaryEn:
      'Adjust playback speed to break down sakuga animation frames in slow motion or speed through episode recaps.',
    steps: [
      {
        step: 1,
        title: 'Buka Menu Kecepatan Putar',
        titleEn: 'Open Playback Speed Menu',
        description:
          'Ketuk ikon Roda Gigi di pemutar lalu pilih Kecepatan Pemutaran.',
        descriptionEn:
          'Tap the Gear icon in the player and select Playback Speed.',
        keywords: ['Kecepatan Putar', 'Slow Motion'],
        keywordsEn: ['Playback Speed', 'Slow Motion'],
      },
      {
        step: 2,
        title: 'Pilih Rasio Kecepatan yang Diinginkan',
        titleEn: 'Select Desired Speed Multiplier',
        description:
          'Pilih 0.25x, 0.5x, 1.0x (Normal), 1.25x, 1.5x, atau 2.0x. Pitch suara otomatis disesuaikan agar tetap terdengar alami.',
        descriptionEn:
          'Pick 0.25x, 0.5x, 1.0x (Normal), 1.25x, 1.5x, or 2.0x. Audio pitch is automatically preserved so voices stay natural.',
        keywords: ['2.0x', 'Pitch Audio'],
        keywordsEn: ['2.0x', 'Pitch Correction'],
      },
    ],
  },
  {
    id: 'art-nonton-9',
    category: 'Pemutaran Video',
    title: 'Menggunakan Gestur Ketuk Dua Kali untuk Maju dan Mundur Cepat',
    titleEn: 'Using Double-Tap Gestures to Fast-Forward and Rewind',
    summary:
      'Lewati adegan atau putar ulang dialog penting secara instan tanpa perlu menggeser bilah progres secara manual.',
    summaryEn:
      'Skip scenes or replay key dialogue lines instantly without manually dragging the progress bar.',
    steps: [
      {
        step: 1,
        title: 'Ketuk Dua Kali Sisi Kanan atau Kiri Layar',
        titleEn: 'Double-Tap the Right or Left Side',
        description:
          'Ketuk dua kali di sisi kanan pemutar untuk melompat maju 10 detik, atau sisi kiri untuk mundur 10 detik.',
        descriptionEn:
          'Double-tap the right side of the player to skip forward 10 seconds, or the left side to rewind 10 seconds.',
        keywords: ['Ketuk Dua Kali', 'Seek 10 Detik'],
        keywordsEn: ['Double Tap', 'Seek 10s'],
      },
      {
        step: 2,
        title: 'Ubah Durasi Lompatan Detik',
        titleEn: 'Customize Seek Step Duration',
        description:
          'Anda dapat menyesuaikan interval lompatan (5, 10, 15, atau 30 detik) melalui Pengaturan Pemutar.',
        descriptionEn:
          'You can customize the jump interval (5, 10, 15, or 30 seconds) inside Player Settings.',
        keywords: ['Interval Lompatan', 'Gestur Pemutar'],
        keywordsEn: ['Seek Interval', 'Player Gestures'],
      },
    ],
  },
  {
    id: 'art-nonton-10',
    category: 'Pemutaran Video',
    title: 'Mengatur Kecerahan Layar dan Volume Audio dengan Gestur Usap',
    titleEn: 'Adjusting Screen Brightness and Volume with Swipe Gestures',
    summary:
      'Saat menonton dalam mode layar penuh, usapan vertikal di sisi layar mengatur kecerahan dan volume tanpa membuka panel sistem.',
    summaryEn:
      'In fullscreen mode, vertical swipes on either side adjust brightness and audio volume without opening system panels.',
    steps: [
      {
        step: 1,
        title: 'Usap Sisi Kiri untuk Kecerahan',
        titleEn: 'Swipe Left Side for Brightness',
        description:
          'Dalam mode layar penuh, geser jari ke atas atau bawah di separuh kiri layar untuk mengubah tingkat kecerahan.',
        descriptionEn:
          'In fullscreen mode, swipe up or down on the left half of the screen to adjust display brightness.',
        keywords: ['Kecerahan Layar', 'Gestur Usap'],
        keywordsEn: ['Screen Brightness', 'Swipe Gesture'],
      },
      {
        step: 2,
        title: 'Usap Sisi Kanan untuk Volume Media',
        titleEn: 'Swipe Right Side for Media Volume',
        description:
          'Geser jari ke atas atau bawah di separuh kanan layar untuk menaikkan atau menurunkan volume media Android secara presisi.',
        descriptionEn:
          'Swipe up or down on the right half of the screen to raise or lower Android media volume smoothly.',
        keywords: ['Volume Media', 'Sinkronisasi Audio'],
        keywordsEn: ['Media Volume', 'Audio Sync'],
      },
    ],
  },
  {
    id: 'art-nonton-11',
    category: 'Pemutaran Video',
    title: 'Mengaktifkan Fitur Lewati Lagu Pembuka (Skip Intro) dan Penutup',
    titleEn: 'Enabling Skip Intro and Skip Outro Buttons',
    summary:
      'Saat maraton banyak episode, tombol Lewati Intro otomatis membantu Anda langsung masuk ke adegan utama cerita.',
    summaryEn:
      'During multi-episode marathons, the automatic Skip Intro button jumps you straight into the main story.',
    steps: [
      {
        step: 1,
        title: 'Aktifkan Penanda Intro di Pengaturan Pemutar',
        titleEn: 'Enable Intro Markers in Player Settings',
        description:
          'Masuk ke Pengaturan > Pemutaran Video dan nyalakan opsi Tampilkan Tombol Lewati Intro & Outro.',
        descriptionEn:
          'Go to Settings > Playback and enable Show Skip Intro & Outro Buttons.',
        keywords: ['Skip Intro', 'Outro', 'Maraton'],
        keywordsEn: ['Skip Intro', 'Outro', 'Binge Watch'],
      },
      {
        step: 2,
        title: 'Ketuk Tombol Lewati Saat Lagu Pembuka Dimulai',
        titleEn: 'Tap Skip When the Opening Theme Starts',
        description:
          'Tombol mengambang Lewati Intro akan muncul selama 8 detik pada awal sekuens lagu pembuka.',
        descriptionEn:
          'A floating Skip Intro button appears for 8 seconds at the beginning of the opening sequence.',
        keywords: ['Tombol Lewati', 'Sekuens Pembuka'],
        keywordsEn: ['Skip Button', 'Opening Sequence'],
      },
    ],
  },
  {
    id: 'art-nonton-12',
    category: 'Pemutaran Video',
    title: 'Menavigasi Bab Video (Video Chapters) dan Stempel Waktu Segmen',
    titleEn: 'Navigating Video Chapters and Segment Timestamps',
    summary:
      'Video panjang seperti ulasan anime atau kompilasi lagu memiliki penanda bab agar penonton dapat langsung melompat ke bagian tertentu.',
    summaryEn:
      'Long-form videos such as anime reviews or OST compilations feature chapter markers so you can jump straight to specific segments.',
    steps: [
      {
        step: 1,
        title: 'Lihat Segmen pada Bilah Progres',
        titleEn: 'View Segments on the Progress Bar',
        description:
          'Perhatikan pemisah garis pada bilah waktu merah/biru di bawah pemutar yang menandakan batas antar-bab.',
        descriptionEn:
          'Notice the divider ticks along the progress bar beneath the player marking boundaries between chapters.',
        keywords: ['Video Chapters', 'Segmen Bilah'],
        keywordsEn: ['Video Chapters', 'Progress Segments'],
      },
      {
        step: 2,
        title: 'Buka Daftar Bab Lengkap',
        titleEn: 'Open Full Chapter List',
        description:
          'Ketuk judul bab di dekat pengatur waktu untuk membuka daftar lengkap bab lengkap dengan gambar pratinjau.',
        descriptionEn:
          'Tap the chapter label next to the timer to view the complete chapter list with preview thumbnails.',
        keywords: ['Daftar Bab', 'Timestamps'],
        keywordsEn: ['Chapter List', 'Timestamps'],
      },
    ],
  },
  {
    id: 'art-nonton-13',
    category: 'Pemutaran Video',
    title: 'Mengaktifkan Mode Putar Ulang Otomatis (Loop) untuk Video Musik',
    titleEn: 'Enabling Auto Loop Mode for Music Videos',
    summary:
      'Dengarkan lagu tema anime, OST, atau remix favorit Anda berulang-ulang tanpa henti dengan mengaktifkan mode pengulangan.',
    summaryEn:
      'Listen to your favorite anime opening, OST, or remix on continuous repeat by enabling Loop mode.',
    steps: [
      {
        step: 1,
        title: 'Buka Opsi Lanjutan di Pemutar',
        titleEn: 'Open Player Additional Options',
        description:
          'Ketuk ikon Roda Gigi saat memutar video musik atau konten apa pun.',
        descriptionEn:
          'Tap the Gear icon while playing a music video or any clip.',
        keywords: ['Loop Video', 'Putar Ulang'],
        keywordsEn: ['Loop Video', 'Repeat Playback'],
      },
      {
        step: 2,
        title: 'Aktifkan Sakelar Putar Berulang',
        titleEn: 'Turn On the Loop Toggle',
        description:
          'Nyalakan opsi Putar Berulang (Loop). Video akan langsung mengulang dari detik ke-0 secara mulus saat selesai.',
        descriptionEn:
          'Turn on Loop. The video will seamlessly restart from 0:00 as soon as it finishes.',
        keywords: ['Musik Anime', 'Repeat'],
        keywordsEn: ['Anime Music', 'Repeat'],
      },
    ],
  },
  {
    id: 'art-nonton-14',
    category: 'Pemutaran Video',
    title: 'Mengatur Pemutaran Otomatis Episode Selanjutnya (Autoplay)',
    titleEn: 'Configuring Next-Episode Autoplay',
    summary:
      'Autoplay memutar episode berikutnya atau video terkait secara otomatis setelah hitung mundur 5 detik di akhir tayangan.',
    summaryEn:
      'Autoplay automatically queues and plays the next episode or related video after a 5-second countdown at the end.',
    steps: [
      {
        step: 1,
        title: 'Temukan Sakelar Autoplay di Atas Pemutar',
        titleEn: 'Locate the Autoplay Toggle Above the Player',
        description:
          'Pada bilah kontrol atas atau di atas daftar video berikutnya, lihat ikon sakelar Putar Otomatis.',
        descriptionEn:
          'In the top player overlay or above the Up Next list, locate the Autoplay toggle switch.',
        keywords: ['Autoplay', 'Episode Berikutnya'],
        keywordsEn: ['Autoplay', 'Next Episode'],
      },
      {
        step: 2,
        title: 'Nyalakan atau Matikan Sesuai Kebutuhan',
        titleEn: 'Toggle On or Off as Desired',
        description:
          'Ketuk sakelar untuk mengaktifkan pemutaran beruntun, atau matikan jika ingin pemutar berhenti setelah satu video selesai.',
        descriptionEn:
          'Toggle it on for continuous playback, or turn it off if you want playback to stop after a single video.',
        keywords: ['Sakelar Autoplay', 'Berhenti Otomatis'],
        keywordsEn: ['Autoplay Switch', 'Auto Stop'],
      },
    ],
  },
  {
    id: 'art-nonton-15',
    category: 'Pemutaran Video',
    title: 'Menggunakan Kunci Layar (Screen Lock) agar Tidak Tersentuh Tidak Sengaja',
    titleEn: 'Using Screen Lock to Prevent Accidental Touches',
    summary:
      'Kunci sentuhan menonaktifkan seluruh tombol dan gestur pemutar selama Anda memegang ponsel dengan posisi santai.',
    summaryEn:
      'Touch lock disables all player buttons and gestures while you hold your phone comfortably.',
    steps: [
      {
        step: 1,
        title: 'Ketuk Ikon Gembok di Layar Penuh',
        titleEn: 'Tap the Lock Icon in Fullscreen',
        description:
          'Masuk ke mode layar penuh lalu ketuk ikon Gembok (Kunci Layar) di bilah kontrol bawah.',
        descriptionEn:
          'Enter fullscreen mode and tap the Padlock (Screen Lock) icon on the bottom control bar.',
        keywords: ['Screen Lock', 'Kunci Layar'],
        keywordsEn: ['Screen Lock', 'Touch Lock'],
      },
      {
        step: 2,
        title: 'Buka Kunci dengan Ketukan Ganda',
        titleEn: 'Unlock with Tap and Hold',
        description:
          'Untuk memulihkan kontrol pemutar, ketuk layar sekali lalu tekan dan tahan tombol Buka Kunci selama 1 detik.',
        descriptionEn:
          'To restore player controls, tap the screen once and press and hold the Unlock button for 1 second.',
        keywords: ['Buka Kunci', 'Anti-Sentuh'],
        keywordsEn: ['Unlock', 'Accidental Touch Guard'],
      },
    ],
  },
  {
    id: 'art-nonton-16',
    category: 'Pemutaran Video',
    title: 'Mendengarkan Audio Video di Latar Belakang Saat Layar Mati',
    titleEn: 'Playing Video Audio in the Background with Screen Off',
    summary:
      'Putar podcast otaku, musik anisong, dan diskusi anime di latar belakang meski Anda beralih ke aplikasi chat atau mengunci layar ponsel.',
    summaryEn:
      'Keep listening to otaku podcasts, anisong tracks, and anime discussions in the background even when switching apps or locking your screen.',
    steps: [
      {
        step: 1,
        title: 'Aktifkan Pemutaran Latar Belakang',
        titleEn: 'Enable Background Play',
        description:
          'Buka Pengaturan > Pemutaran Video dan nyalakan opsi Putar Audio di Latar Belakang.',
        descriptionEn:
          'Go to Settings > Playback and enable Play Audio in Background.',
        keywords: ['Background Play', 'Layar Mati'],
        keywordsEn: ['Background Play', 'Screen Off'],
      },
      {
        step: 2,
        title: 'Kendalikan Melalui Notifikasi Media Android',
        titleEn: 'Control via Android Media Notification',
        description:
          'Saat aplikasi diminimalkan, Anda dapat menjeda atau mengganti trek langsung dari panel notifikasi sistem Android.',
        descriptionEn:
          'When the app is minimized, pause or skip tracks directly from the Android media notification shade.',
        keywords: ['Notifikasi Media', 'Audio Anisong'],
        keywordsEn: ['Media Notification', 'Anisong Audio'],
      },
    ],
  },
  {
    id: 'art-nonton-17',
    category: 'Pemutaran Video',
    title: 'Mengatur Antrean Putar Berikutnya (Up Next Queue) Tanpa Memutus Video',
    titleEn: 'Managing the Up Next Queue Without Interrupting Playback',
    summary:
      'Susun daftar video yang ingin ditonton berurutan dalam satu sesi sementara video utama tetap berjalan lancar.',
    summaryEn:
      'Build a sequential queue of videos for your viewing session while the current video keeps playing smoothly.',
    steps: [
      {
        step: 1,
        title: 'Ketuk Menu Tiga Titik pada Video Rekomendasi',
        titleEn: 'Tap the Three-Dot Menu on a Recommended Video',
        description:
          'Saat melihat daftar video di bawah pemutar, tekan ikon tiga titik di pojok kartu video.',
        descriptionEn:
          'While browsing suggested videos below the player, tap the three-dot menu on any video card.',
        keywords: ['Antrean Putar', 'Up Next'],
        keywordsEn: ['Play Queue', 'Up Next'],
      },
      {
        step: 2,
        title: 'Pilih Tambahkan ke Antrean',
        titleEn: 'Select Add to Queue',
        description:
          'Pilih Tambahkan ke Antrean untuk menyisipkan video ke urutan paling belakang, atau Putar Berikutnya untuk urutan pertama.',
        descriptionEn:
          'Pick Add to Queue to append to the end, or Play Next to place it immediately next in line.',
        keywords: ['Putar Berikutnya', 'Kelola Antrean'],
        keywordsEn: ['Play Next', 'Manage Queue'],
      },
    ],
  },
  {
    id: 'art-nonton-18',
    category: 'Pemutaran Video',
    title: 'Memperbesar Video Penuh ke Seluruh Layar Ponsel (Zoom-to-Fill)',
    titleEn: 'Expanding Video to Fill the Entire Phone Screen (Zoom-to-Fill)',
    summary:
      'Hilangkan bilah hitam di sisi kiri dan kanan pada ponsel berlayar memanjang (20:9 atau 21:9) menggunakan gestur cubit keluar.',
    summaryEn:
      'Eliminate black pillarbox bars on tall smartphone displays (20:9 or 21:9) with an outward pinch gesture.',
    steps: [
      {
        step: 1,
        title: 'Putar Video dalam Orientasi Landscape Penuh',
        titleEn: 'Enter Full Landscape Mode',
        description:
          'Masuk ke layar penuh terlebih dahulu agar area layar ponsel dimanfaatkan maksimal.',
        descriptionEn:
          'Enter fullscreen mode first so the full display canvas is active.',
        keywords: ['Zoom to Fill', 'Rasio 20:9'],
        keywordsEn: ['Zoom to Fill', '20:9 Aspect Ratio'],
      },
      {
        step: 2,
        title: 'Lakukan Gestur Cubit Keluar Dua Jari',
        titleEn: 'Perform a Two-Finger Pinch Out',
        description:
          'Rentangkan dua jari di permukaan video untuk mengisi penuh layar hingga tepi bezel, dan cubit ke dalam untuk kembali ke rasio asli 16:9.',
        descriptionEn:
          'Spread two fingers across the video to expand to the bezel edges, and pinch inward to revert to native 16:9.',
        keywords: ['Pinch Zoom', 'Rasio Asli'],
        keywordsEn: ['Pinch Zoom', 'Original Ratio'],
      },
    ],
  },
  {
    id: 'art-nonton-19',
    category: 'Pemutaran Video',
    title: 'Menonton Video Berformat HDR dan Pengaturan Rentang Dinamis Tinggi',
    titleEn: 'Watching HDR Videos and High Dynamic Range Settings',
    summary:
      'Pada layar OLED modern, tayangan bertanda HDR menampilkan kilau efek pertarungan anime yang lebih kontras dan warna lebih kaya.',
    summaryEn:
      'On modern OLED screens, HDR-tagged videos deliver richer colors and luminous contrast during anime battle effects.',
    prerequisites: 'Perangkat memiliki panel layar berkemampuan HDR10 atau OLED.',
    prerequisitesEn: 'Device features an HDR10-capable or OLED display panel.',
    steps: [
      {
        step: 1,
        title: 'Periksa Badge HDR di Menu Kualitas',
        titleEn: 'Check the HDR Badge in Quality Menu',
        description:
          'Ketuk ikon Roda Gigi > Kualitas Video dan pilih resolusi yang memiliki label HDR (misalnya 1080p60 HDR).',
        descriptionEn:
          'Tap Gear Icon > Video Quality and pick a resolution displaying the HDR badge (e.g., 1080p60 HDR).',
        keywords: ['HDR10', 'Layar OLED'],
        keywordsEn: ['HDR10', 'OLED Display'],
      },
      {
        step: 2,
        title: 'Sesuaikan Kecerahan Otomatis',
        titleEn: 'Allow Automatic Peak Brightness',
        description:
          'Pemutar secara otomatis menaikkan kecerahan puncak sementara agar detail warna gelap tetap terlihat jelas.',
        descriptionEn:
          'The player automatically boosts temporary peak brightness so dark-scene details remain clear.',
        keywords: ['Kecerahan Puncak', 'Kontras'],
        keywordsEn: ['Peak Brightness', 'Contrast'],
      },
    ],
  },
  {
    id: 'art-nonton-20',
    category: 'Pemutaran Video',
    title: 'Menyiarkan Video KuroTube ke Layar Televisi via Chromecast & Cast',
    titleEn: 'Casting KuroTube Videos to TV via Chromecast & Cast',
    summary:
      'Nikmati tontonan anime bersama keluarga di layar Smart TV menggunakan fitur transmisi nirkabel dalam satu jaringan Wi-Fi.',
    summaryEn:
      'Enjoy anime on your Smart TV with family using wireless casting over the same Wi-Fi network.',
    prerequisites: 'Ponsel dan Smart TV terhubung pada jaringan Wi-Fi yang sama.',
    prerequisitesEn: 'Both your phone and Smart TV are connected to the same Wi-Fi network.',
    steps: [
      {
        step: 1,
        title: 'Ketuk Ikon Cast di Sudut Pemutar',
        titleEn: 'Tap the Cast Icon in the Player Corner',
        description:
          'Sentuh layar pemutar video lalu ketuk ikon layar dengan sinyal Wi-Fi (Cast) di bagian atas.',
        descriptionEn:
          'Tap the video player and press the screen-with-Wi-Fi (Cast) icon at the top.',
        keywords: ['Chromecast', 'Smart TV'],
        keywordsEn: ['Chromecast', 'Smart TV'],
      },
      {
        step: 2,
        title: 'Pilih Perangkat Tujuan',
        titleEn: 'Choose Target Device',
        description:
          'Pilih nama Smart TV atau Chromecast yang muncul. Ponsel Anda kemudian berfungsi sebagai remote control pemutaran.',
        descriptionEn:
          'Select your Smart TV or Chromecast from the list. Your phone then acts as a playback remote.',
        keywords: ['Remote Control', 'Transmisi Nirkabel'],
        keywordsEn: ['Remote Control', 'Wireless Cast'],
      },
    ],
  },
  {
    id: 'art-nonton-21',
    category: 'Pemutaran Video',
    title: 'Menampilkan Statistik Teknis Pemutar (Stats for Nerds)',
    titleEn: 'Displaying Technical Player Diagnostics (Stats for Nerds)',
    summary:
      'Pantau informasi teknis real-time seperti resolusi aktif, frame terlewat (dropped frames), codec video, dan kecepatan buffer jaringan.',
    summaryEn:
      'Monitor real-time telemetry such as active resolution, dropped frames, video codec, and network buffer health.',
    steps: [
      {
        step: 1,
        title: 'Aktifkan Panel Diagnostik di Pengaturan',
        titleEn: 'Enable Diagnostics in Settings',
        description:
          'Masuk ke Pengaturan > Pemutaran Video > Statistik Teknis dan geser sakelar ke posisi aktif.',
        descriptionEn:
          'Go to Settings > Playback > Stats for Nerds and turn the toggle on.',
        keywords: ['Stats for Nerds', 'Dropped Frames'],
        keywordsEn: ['Stats for Nerds', 'Dropped Frames'],
      },
      {
        step: 2,
        title: 'Buka Overlay Statistik Saat Video Berputar',
        titleEn: 'Open Stats Overlay During Playback',
        description:
          'Ketuk menu titik tiga di pemutar lalu pilih Tampilkan Statistik Teknis untuk memantau bitrate serta kesehatan jaringan.',
        descriptionEn:
          'Tap the three-dot menu on the player and select Show Stats for Nerds to monitor bitrate and network health.',
        keywords: ['Codec AV1', 'Bitrate Jaringan'],
        keywordsEn: ['AV1 Codec', 'Network Bitrate'],
      },
    ],
  },
  {
    id: 'art-nonton-22',
    category: 'Pemutaran Video',
    title: 'Mengaktifkan Mode Ambient Sinematik di Sekeliling Pemutar',
    titleEn: 'Enabling Cinematic Ambient Mode Around the Player',
    summary:
      'Mode Ambient memancarkan pendar warna lembut yang menyesuaikan palet warna adegan anime di bawah bingkai video.',
    summaryEn:
      'Ambient Mode casts a subtle glow beneath the video frame that dynamically matches the anime scene\'s color palette.',
    steps: [
      {
        step: 1,
        title: 'Ketuk Pengaturan Tampilan Pemutar',
        titleEn: 'Open Player Display Settings',
        description:
          'Saat menonton dalam mode potret standar, buka ikon Roda Gigi pada kontrol pemutar.',
        descriptionEn:
          'While watching in standard portrait view, tap the Gear icon on the player controls.',
        keywords: ['Mode Ambient', 'Palet Warna'],
        keywordsEn: ['Ambient Mode', 'Color Palette'],
      },
      {
        step: 2,
        title: 'Nyalakan Efek Mode Ambient',
        titleEn: 'Turn On Ambient Mode',
        description:
          'Aktifkan Mode Ambient untuk memperhalus transisi antara bingkai video dan latar gelap OLED #00040C.',
        descriptionEn:
          'Enable Ambient Mode to soften the transition between the video frame and the dark OLED background.',
        keywords: ['Latar Gelap', 'Efek Sinematik'],
        keywordsEn: ['Dark Background', 'Cinematic Glow'],
      },
    ],
  },
  {
    id: 'art-nonton-23',
    category: 'Pemutaran Video',
    title: 'Menggunakan Pratinjau Thumbnail Cepat Saat Menggeser Timeline (Scrubbing)',
    titleEn: 'Using Thumbnail Previews When Scrubbing the Timeline',
    summary:
      'Lihat potongan gambar adegan secara langsung di atas jari Anda saat menggeser bilah progres waktu untuk menemukan adegan yang dicari.',
    summaryEn:
      'See live frame thumbnails right above your finger while dragging the timeline to locate the exact scene you want.',
    steps: [
      {
        step: 1,
        title: 'Sentuh dan Tahan Titik Progres Merah/Biru',
        titleEn: 'Touch and Hold the Scrubber Thumb',
        description:
          'Letakkan jari Anda pada indikator posisi waktu di pemutar video lalu geser perlahan ke kanan atau kiri.',
        descriptionEn:
          'Place your finger on the playback scrubber dot and slide gently left or right.',
        keywords: ['Timeline Scrubbing', 'Pratinjau Adegan'],
        keywordsEn: ['Timeline Scrubbing', 'Scene Preview'],
      },
      {
        step: 2,
        title: 'Geser ke Atas untuk Mode Presisi Halus',
        titleEn: 'Slide Upward for Fine Precision Seeking',
        description:
          'Tarik jari sedikit ke atas saat menggeser untuk memperbesar skala waktu hingga per satu detik.',
        descriptionEn:
          'Drag your finger slightly upward while scrubbing to zoom into single-second seeking precision.',
        keywords: ['Presisi Halus', 'Storyboard'],
        keywordsEn: ['Fine Precision', 'Storyboard'],
      },
    ],
  },
  {
    id: 'art-nonton-24',
    category: 'Pemutaran Video',
    title: 'Memutar Audio Berkualitas Tinggi (Hi-Res Audio) untuk Video Konser & MV',
    titleEn: 'Playing High-Resolution Audio for Concerts & Music Videos',
    summary:
      'Video bertanda Musik / MV menyediakan jalur audio bitrate tinggi guna menjaga kejernihan instrumen dan vokal seiyuu.',
    summaryEn:
      'Videos tagged Music / MV deliver high-bitrate audio streams to preserve instrument clarity and vocal nuance.',
    steps: [
      {
        step: 1,
        title: 'Pilih Kualitas Video HD atau Lebih Tinggi',
        titleEn: 'Select HD Video Quality or Higher',
        description:
          'Pastikan pemutar tidak berada di Mode Penghemat Kuota atau resolusi rendah 240p.',
        descriptionEn:
          'Make sure Data Saver mode or low 240p resolution is not active.',
        keywords: ['Hi-Res Audio', 'Anime MV'],
        keywordsEn: ['Hi-Res Audio', 'Anime MV'],
      },
      {
        step: 2,
        title: 'Aktifkan Opsi Audio Jernih di Pengaturan',
        titleEn: 'Enable High-Quality Audio Priority in Settings',
        description:
          'Pada Pengaturan > Pemutaran Video, pilih Prioritas Audio Berkualitas Tinggi untuk mengaktifkan streaming Opus/AAC bitrate penuh.',
        descriptionEn:
          'Under Settings > Playback, enable High-Quality Audio Priority for full-bitrate Opus/AAC streaming.',
        keywords: ['Codec Opus', 'AAC Bitrate'],
        keywordsEn: ['Opus Codec', 'AAC Bitrate'],
      },
    ],
  },
  {
    id: 'art-nonton-25',
    category: 'Pemutaran Video',
    title: 'Mengatur Volume Stabil (Stable Volume) agar Suara Tidak Mendadak Keras',
    titleEn: 'Enabling Stable Volume to Prevent Sudden Loudness Jumps',
    summary:
      'Menyeimbangkan perbedaan volume antara adegan dialog pelan dan ledakan aksi agar telinga tetap nyaman saat memakai earphone.',
    summaryEn:
      'Balances volume levels between quiet dialogue scenes and explosive action sequences for comfortable earphone listening.',
    steps: [
      {
        step: 1,
        title: 'Buka Pengaturan Pemutar Video',
        titleEn: 'Open Video Player Settings',
        description:
          'Ketuk ikon Roda Gigi pada video yang sedang diputar dan cari menu Tambahan.',
        descriptionEn:
          'Tap the Gear icon on the playing video and locate Additional Settings.',
        keywords: ['Stable Volume', 'Normalisasi Audio'],
        keywordsEn: ['Stable Volume', 'Audio Normalization'],
      },
      {
        step: 2,
        title: 'Nyalakan Sakelar Volume Stabil',
        titleEn: 'Turn On Stable Volume',
        description:
          'Aktifkan Volume Stabil sehingga rentang dinamis audio diratakan secara real-time selama tayangan berlangsung.',
        descriptionEn:
          'Turn on Stable Volume so dynamic range differences are leveled automatically in real time.',
        keywords: ['Rentang Dinamis', 'Earphone'],
        keywordsEn: ['Dynamic Range', 'Earphones'],
      },
    ],
  },
  {
    id: 'art-nonton-26',
    category: 'Pemutaran Video',
    title: 'Mengaktifkan Pengingat Tidur (Sleep Timer) Saat Menonton Malam Hari',
    titleEn: 'Setting a Sleep Timer for Late-Night Viewing',
    summary:
      'Atur waktu penghentian pemutaran otomatis agar video tidak terus menyala hingga pagi hari ketika Anda tertidur.',
    summaryEn:
      'Schedule automatic playback pause so videos don\'t keep running overnight if you fall asleep.',
    steps: [
      {
        step: 1,
        title: 'Pilih Menu Pengatur Waktu Tidur',
        titleEn: 'Open Sleep Timer Menu',
        description:
          'Ketuk ikon Roda Gigi di pemutar lalu pilih Pengatur Waktu Tidur (Sleep Timer).',
        descriptionEn:
          'Tap the Gear icon in the player and choose Sleep Timer.',
        keywords: ['Sleep Timer', 'Tidur Otomatis'],
        keywordsEn: ['Sleep Timer', 'Auto Pause'],
      },
      {
        step: 2,
        title: 'Tentukan Durasi Hitung Mundur',
        titleEn: 'Choose Countdown Duration',
        description:
          'Pilih 15 menit, 30 menit, 60 menit, atau Akhir Video. Pemutaran akan berhenti otomatis setelah durasi tercapai.',
        descriptionEn:
          'Select 15 minutes, 30 minutes, 60 minutes, or End of Video. Playback pauses automatically when the timer expires.',
        keywords: ['Hitung Mundur', 'Akhir Video'],
        keywordsEn: ['Countdown', 'End of Video'],
      },
    ],
  },
  {
    id: 'art-nonton-27',
    category: 'Pemutaran Video',
    title: 'Mengonfigurasi Pratinjau Video Otomatis di Halaman Beranda (Inline Preview)',
    titleEn: 'Configuring Automatic Home Feed Video Previews (Inline Preview)',
    summary:
      'Saat menggulir umpan beranda, video dapat memutar pratinjau bergerak secara senyap beserta takarir agar Anda bisa menilai isi video sebelum membukanya.',
    summaryEn:
      'As you scroll through the Home feed, cards can silently play a moving preview with captions so you can sample content before opening.',
    steps: [
      {
        step: 1,
        title: 'Buka Pengaturan Tampilan Beranda',
        titleEn: 'Open Home Feed Playback Settings',
        description:
          'Masuk ke Pengaturan > Tampilan & Aplikasi > Putar di Umpan Beranda.',
        descriptionEn:
          'Go to Settings > Appearance & App > Playback in Feeds.',
        keywords: ['Inline Preview', 'Umpan Beranda'],
        keywordsEn: ['Inline Preview', 'Home Feed'],
      },
      {
        step: 2,
        title: 'Pilih Mode Aktivasi Pratinjau',
        titleEn: 'Select Preview Activation Mode',
        description:
          'Pilih Selalu Aktif, Hanya via Wi-Fi untuk menghemat kuota seluler, atau Nonaktif.',
        descriptionEn:
          'Choose Always On, Wi-Fi Only to save mobile data, or Off.',
        keywords: ['Hanya Wi-Fi', 'Hemat Kuota'],
        keywordsEn: ['Wi-Fi Only', 'Save Data'],
      },
    ],
  },
  {
    id: 'art-nonton-28',
    category: 'Pemutaran Video',
    title: 'Mengikuti Jadwal Tayang Perdana (Premiere) Secara Real-Time',
    titleEn: 'Joining Scheduled Premieres in Real Time',
    summary:
      'Tayangan Premiere memungkinkan seluruh penggemar menonton episode atau MV baru secara serentak di detik yang sama bersama kreatornya.',
    summaryEn:
      'Premieres let fans watch a brand-new episode or music video together at the exact same second alongside the creator.',
    steps: [
      {
        step: 1,
        title: 'Ketuk Tombol Beri Tahu Saya pada Kartu Premiere',
        titleEn: 'Tap Notify Me on the Premiere Card',
        description:
          'Pada video yang masih dalam status hitung mundur, tekan Beri Tahu Saya untuk menerima pengingat 5 menit sebelum mulai.',
        descriptionEn:
          'On a countdown Premiere card, tap Notify Me to receive an alert 5 minutes before broadcast begins.',
        keywords: ['Premiere', 'Beri Tahu Saya'],
        keywordsEn: ['Premiere', 'Notify Me'],
      },
      {
        step: 2,
        title: 'Bergabung ke Ruang Tunggu dan Live Chat',
        titleEn: 'Join the Waiting Room and Live Chat',
        description:
          'Buka halaman tonton sebelum hitung mundur habis untuk menyapa kreator melalui ruang obrolan langsung.',
        descriptionEn:
          'Open the watch page before the countdown ends to chat live with other fans and the creator.',
        keywords: ['Ruang Tunggu', 'Live Chat'],
        keywordsEn: ['Waiting Room', 'Live Chat'],
      },
    ],
  },
  {
    id: 'art-nonton-29',
    category: 'Pemutaran Video',
    title: 'Mengaktifkan Subtitle Terjemahan Otomatis AI saat Bahasa Asli Tidak Tersedia',
    titleEn: 'Enabling AI Auto-Translated Subtitles When Your Language Is Missing',
    summary:
      'Gunakan penerjemah takarir cerdas berbasis AI untuk menerjemahkan teks Jepang atau Inggris ke Bahasa Indonesia secara langsung.',
    summaryEn:
      'Use smart AI subtitle translation to convert Japanese or English captions into your preferred language on the fly.',
    steps: [
      {
        step: 1,
        title: 'Aktifkan Takarir Terlebih Dahulu',
        titleEn: 'Turn On Subtitles First',
        description:
          'Ketuk ikon CC lalu buka Pengaturan > Takarir pada pemutar.',
        descriptionEn:
          'Tap the CC icon and open Player Settings > Subtitles.',
        keywords: ['Terjemahan Otomatis', 'AI Captions'],
        keywordsEn: ['Auto-Translate', 'AI Captions'],
      },
      {
        step: 2,
        title: 'Pilih Terjemahkan Otomatis ke Bahasa Pilihan',
        titleEn: 'Select Auto-Translate to Your Language',
        description:
          'Ketuk Terjemahkan Otomatis dan pilih bahasa target yang diinginkan dari daftar.',
        descriptionEn:
          'Tap Auto-Translate and choose your desired target language from the list.',
        keywords: ['Bahasa Target', 'Terjemahan AI'],
        keywordsEn: ['Target Language', 'AI Translation'],
      },
    ],
  },
  {
    id: 'art-nonton-30',
    category: 'Pemutaran Video',
    title: 'Mengatur Kualitas Bawaan Video untuk Wi-Fi dan Jaringan Seluler Secara Terpisah',
    titleEn: 'Setting Separate Default Video Quality for Wi-Fi and Mobile Data',
    summary:
      'Tetapkan profil kualitas otomatis agar pemutar selalu memilih 1080p60 di Wi-Fi dan resolusi hemat data saat memakai kuota seluler.',
    summaryEn:
      'Configure automatic quality profiles so the player defaults to 1080p60 on Wi-Fi and data-saving resolution on cellular networks.',
    steps: [
      {
        step: 1,
        title: 'Buka Menu Preferensi Kualitas Video',
        titleEn: 'Open Video Quality Preferences',
        description:
          'Navigasikan ke Pengaturan > Pemutaran Video > Preferensi Kualitas.',
        descriptionEn:
          'Navigate to Settings > Playback > Quality Preferences.',
        keywords: ['Preferensi Kualitas', 'Wi-Fi vs Seluler'],
        keywordsEn: ['Quality Preferences', 'Wi-Fi vs Cellular'],
      },
      {
        step: 2,
        title: 'Atur Profil untuk Setiap Jenis Jaringan',
        titleEn: 'Assign Profiles for Each Network Type',
        description:
          'Pilih Kualitas Gambar Lebih Tinggi untuk Wi-Fi dan Penghemat Data untuk Jaringan Seluler.',
        descriptionEn:
          'Pick Higher Picture Quality for Wi-Fi and Data Saver for Mobile Networks.',
        keywords: ['Profil Jaringan', 'Otomatis'],
        keywordsEn: ['Network Profile', 'Automatic'],
      },
    ],
  },
];
