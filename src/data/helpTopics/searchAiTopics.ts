import type { HelpTopic } from '../helpTopics';

export const searchAiTopics: HelpTopic[] = [
  {
    id: 'art-cari-1',
    category: 'Pencarian & Personalisasi',
    title: 'Tips Mencari Judul Anime, OST, dan Kreator dengan Kata Kunci Spesifik',
    titleEn: 'Tips for Finding Anime Titles, OSTs, and Creators With Specific Keywords',
    summary:
      'Gunakan bilah pencarian pintar KuroTube untuk menemukan video berdasarkan judul lagu, nama karakter, seiyuu, hingga nama saluran kreator.',
    summaryEn:
      'Use KuroTube’s smart search bar to locate videos by song title, character name, voice actor, or creator channel.',
    steps: [
      {
        step: 1,
        title: 'Ketuk Ikon Kaca Pembesar di Header Atas',
        titleEn: 'Tap the Magnifying Glass in the Top Header',
        description:
          'Ketik judul anime atau nama kreator di bilah Search KuroTube dan pilih saran lengkapi-otomatis yang muncul.',
        descriptionEn:
          'Enter an anime title or creator name in the KuroTube Search bar and pick from instant suggestions.',
        keywords: ['Search KuroTube', 'Kata Kunci'],
        keywordsEn: ['Search KuroTube', 'Keywords'],
      },
      {
        step: 2,
        title: 'Gunakan Tanda Kutip untuk Pencarian Frasa Persis',
        titleEn: 'Use Quotes for Exact Phrase Matching',
        description:
          'Apit judul dengan tanda kutip ganda (misal "Opening 60FPS") untuk menampilkan hasil yang memuat urutan kata persis.',
        descriptionEn:
          'Wrap phrases in double quotes (e.g., "Opening 60FPS") to find exact word sequences.',
        keywords: ['Frasa Persis', 'Operator Pencarian'],
        keywordsEn: ['Exact Phrase', 'Search Operators'],
      },
    ],
  },
  {
    id: 'art-cari-2',
    category: 'Pencarian & Personalisasi',
    title: 'Menggunakan Pencarian Suara (Voice Search) Bahasa Indonesia dan Inggris',
    titleEn: 'Using Voice Search in English and Indonesian',
    summary:
      'Cari video anime favorit cukup dengan mengucapkan judulnya lewat fitur pengenalan suara bawaan Android.',
    summaryEn:
      'Find favorite anime videos hands-free by speaking titles through built-in Android speech recognition.',
    prerequisites: 'Izin mikrofon perangkat telah disetujui dan pengenalan suara Google aktif.',
    prerequisitesEn: 'Microphone permission granted and Google speech recognition enabled.',
    steps: [
      {
        step: 1,
        title: 'Ketuk Ikon Mikrofon di Samping Bilah Pencarian',
        titleEn: 'Tap the Microphone Icon Beside the Search Bar',
        description:
          'Tekan ikon mikrofon untuk membuka indikator suara Tako mendengarkan.',
        descriptionEn:
          'Tap the microphone icon to launch Tako’s listening indicator.',
        keywords: ['Voice Search', 'Ikon Mikrofon'],
        keywordsEn: ['Voice Search', 'Microphone Icon'],
      },
      {
        step: 2,
        title: 'Ucapkan Kata Kunci dengan Jelas',
        titleEn: 'Speak Your Keywords Clearly',
        description:
          'Sebutkan judul anime atau nama kreator. Teks transkripsi langsung mengisi pencarian secara real-time.',
        descriptionEn:
          'Say the anime title or creator name aloud. Live transcription populates search results automatically.',
        keywords: ['Transkripsi Suara', 'Real-Time'],
        keywordsEn: ['Voice Transcription', 'Real-Time'],
      },
    ],
  },
  {
    id: 'art-cari-3',
    category: 'Pencarian & Personalisasi',
    title: 'Menyaring Hasil Pencarian Berdasarkan Kategori, Durasi, dan Kualitas 60FPS',
    titleEn: 'Filtering Search Results by Category, Duration, and 60FPS Quality',
    summary:
      'Persempit ratusan hasil pencarian menjadi video berdurasi panjang, klip Shorts, atau tayangan khusus 60FPS dan 4K.',
    summaryEn:
      'Narrow search results to full-length videos, Shorts clips, or verified 60FPS and 4K uploads.',
    steps: [
      {
        step: 1,
        title: 'Buka Panel Filter di Halaman Hasil Pencarian',
        titleEn: 'Open the Filter Panel on Search Results',
        description:
          'Setelah melakukan pencarian, ketuk tombol Filter di bawah bilah pencarian.',
        descriptionEn:
          'After running a search, tap Filter below the search bar.',
        keywords: ['Filter Pencarian', '60FPS'],
        keywordsEn: ['Search Filters', '60FPS'],
      },
      {
        step: 2,
        title: 'Terapkan Kombinasi Kriteria',
        titleEn: 'Apply Combined Criteria',
        description:
          'Pilih tanggal unggah (Minggu Ini/Bulan Ini), jenis (Video/Saluran/Playlist), serta fitur HD/60FPS.',
        descriptionEn:
          'Choose upload date (This Week/This Month), type (Video/Channel/Playlist), and HD/60FPS badges.',
        keywords: ['Tanggal Unggah', 'Kriteria Filter'],
        keywordsEn: ['Upload Date', 'Filter Criteria'],
      },
    ],
  },
  {
    id: 'art-cari-4',
    category: 'Pencarian & Personalisasi',
    title: 'Mencari Saluran Secara Langsung Menggunakan Awalan @handle',
    titleEn: 'Finding Channels Directly With @handle Search',
    summary:
      'Mengetik simbol @ diikuti handle kreator membawa Anda langsung ke kartu saluran resmi tanpa tersesat di hasil video serupa.',
    summaryEn:
      'Typing @ followed by a creator handle surfaces their official channel card right at the top.',
    steps: [
      {
        step: 1,
        title: 'Awali Pencarian dengan Simbol @',
        titleEn: 'Start Your Search With @',
        description:
          'Ketik misalnya @kuroteam atau @nama_kreator di bilah pencarian.',
        descriptionEn:
          'Type for example @kuroteam or @creator_name into the search bar.',
        keywords: ['Pencarian @handle', 'Saluran Resmi'],
        keywordsEn: ['@handle Search', 'Official Channel'],
      },
      {
        step: 2,
        title: 'Ketuk Kartu Profil Saluran yang Muncul Teratas',
        titleEn: 'Tap the Channel Card at the Top',
        description:
          'Kartu saluran dengan jumlah pelanggan dan tombol Subscribe langsung tampil di peringkat teratas.',
        descriptionEn:
          'The matching channel card with subscriber count and Subscribe button appears first.',
        keywords: ['Kartu Saluran', 'Peringkat Atas'],
        keywordsEn: ['Channel Card', 'Top Result'],
      },
    ],
  },
  {
    id: 'art-cari-5',
    category: 'Pencarian & Personalisasi',
    title: 'Menjelajahi Konten Berdasarkan Tagar (#Hashtag) Tren Komunitas',
    titleEn: 'Exploring Content by Community Trending #Hashtags',
    summary:
      'Ketuk tagar biru di atas judul atau di dalam deskripsi video untuk menemukan semua karya kreator bertema serupa.',
    summaryEn:
      'Tap blue hashtags above titles or inside descriptions to browse curated feeds of matching anime topics.',
    steps: [
      {
        step: 1,
        title: 'Ketuk Tagar pada Halaman Tonton atau Pencarian',
        titleEn: 'Tap a Hashtag on Watch or Search Pages',
        description:
          'Ketuk tagar seperti #AnimeMV, #Sakuga, atau #KuroShorts di bawah pemutar video.',
        descriptionEn:
          'Tap tags like #AnimeMV, #Sakuga, or #KuroShorts beneath the video player.',
        keywords: ['Tagar #', 'Hashtag'],
        keywordsEn: ['#Tag', 'Hashtag'],
      },
      {
        step: 2,
        title: 'Jelajahi Halaman Kurasi Tagar',
        titleEn: 'Explore the Curated Hashtag Page',
        description:
          'Halaman tagar menampilkan video terpopuler dan unggahan paling baru yang memakai tagar tersebut.',
        descriptionEn:
          'The hashtag page showcases the most popular and newest uploads using that tag.',
        keywords: ['Kurasi Tagar', 'Tren'],
        keywordsEn: ['Tag Curation', 'Trending'],
      },
    ],
  },
  {
    id: 'art-cari-6',
    category: 'Pencarian & Personalisasi',
    title: 'Mengenal Maskot Interaktif Tako dan Cara Berinteraksi di Menu',
    titleEn: 'Meeting Tako the Interactive Mascot in App Menus',
    summary:
      'Tako si gurita biru chibi adalah maskot resmi KuroTube yang bereaksi dengan 12 ekspresi animasi serta suara kawaii.',
    summaryEn:
      'Tako the cute chibi blue octopus is KuroTube’s official mascot featuring 12 animated expressions and sound effects.',
    steps: [
      {
        step: 1,
        title: 'Ketuk Avatar Maskot Tako di Header atau Drawer',
        titleEn: 'Tap Tako in the Header or Navigation Drawer',
        description:
          'Sentuh gambar Tako di bagian atas halaman atau di panggung maskot dalam Drawer menu.',
        descriptionEn:
          'Tap Tako at the top bar or inside the mascot stage in the Navigation Drawer.',
        keywords: ['Maskot Tako', '12 Ekspresi'],
        keywordsEn: ['Tako Mascot', '12 Expressions'],
      },
      {
        step: 2,
        title: 'Ganti Ekspresi dan Dengarkan Efek Suara',
        titleEn: 'Cycle Expressions and Playful Sound Effects',
        description:
          'Setiap ketukan menampilkan ekspresi baru (Happy, Winking, Love, Excited, dll) dengan respons animasi interaktif.',
        descriptionEn:
          'Each tap cycles through animated reactions like Happy, Winking, Love, and Excited.',
        keywords: ['Animasi Tako', 'Efek Suara Kawaii'],
        keywordsEn: ['Tako Animation', 'Mascot SFX'],
      },
    ],
  },
  {
    id: 'art-cari-7',
    category: 'Pencarian & Personalisasi',
    title: 'Menghidupkan atau Mematikan Animasi Maskot Tako untuk Hemat Baterai',
    titleEn: 'Toggling Tako Mascot Animations to Save Battery',
    summary:
      'Jika Anda lebih menyukai tampilan antarmuka statis tanpa gerak animasi maskot di menu, matikan animasi Tako dengan satu ketukan.',
    summaryEn:
      'If you prefer a static interface without mascot motion in menus, turn Tako animations off in one tap.',
    steps: [
      {
        step: 1,
        title: 'Buka Pengaturan > Tampilan & Aplikasi',
        titleEn: 'Open Settings > Display & App',
        description:
          'Masuk ke menu Pengaturan lalu pilih tab Tampilan & Aplikasi.',
        descriptionEn:
          'Open Settings and go to Display & App.',
        keywords: ['Animasi Maskot', 'Hemat Baterai'],
        keywordsEn: ['Mascot Animation', 'Save Battery'],
      },
      {
        step: 2,
        title: 'Geser Sakelar Animasi Maskot Tako',
        titleEn: 'Toggle Mascot Animations',
        description:
          'Nonaktifkan atau aktifkan kembali sakelar Animasi Maskot kapan saja sesuai kenyamanan visual Anda.',
        descriptionEn:
          'Switch Mascot Animations on or off anytime according to your visual preference.',
        keywords: ['Sakelar Animasi', 'Preferensi Tampilan'],
        keywordsEn: ['Animation Toggle', 'Display Preference'],
      },
    ],
  },
  {
    id: 'art-cari-8',
    category: 'Pencarian & Personalisasi',
    title: 'Menggunakan Chip Kategori Beranda untuk Berpindah Topik Cepat',
    titleEn: 'Using Home Category Chips to Switch Topics Quickly',
    summary:
      'Baris pill kategori di bagian atas Beranda membantu Anda langsung memfilter umpan menjadi Anime MV, Gaming, Cover Musik, atau Vlog.',
    summaryEn:
      'The category bar at the top of Home lets you filter your feed into Anime MV, Gaming, Music Covers, or Vlogs instantly.',
    steps: [
      {
        step: 1,
        title: 'Geser Horizontal Baris Kategori di Atas Beranda',
        titleEn: 'Scroll the Category Bar at the Top of Home',
        description:
          'Di halaman Beranda, usap baris kategori (Semua, Anime MV, Game & Walkthrough, Cover & Remix, Tutorial Animasi).',
        descriptionEn:
          'On Home, swipe horizontally across chips like All, Anime MV, Gaming, Music Covers, and Tutorials.',
        keywords: ['Chip Kategori', 'Beranda'],
        keywordsEn: ['Category Chips', 'Home Feed'],
      },
      {
        step: 2,
        title: 'Ketuk Kategori Pilihan',
        titleEn: 'Tap Your Desired Category',
        description:
          'Umpan video langsung diperbarui menampilkan hanya kategori tersebut; ketuk Semua untuk kembali ke umpan campuran.',
        descriptionEn:
          'The video feed updates right away; tap All to return to your blended Home feed.',
        keywords: ['Filter Beranda', 'Anime MV'],
        keywordsEn: ['Home Filter', 'Anime MV'],
      },
    ],
  },
  {
    id: 'art-cari-9',
    category: 'Pencarian & Personalisasi',
    title: 'Menghilangkan Video yang Kurang Diminati dengan Opsi Tidak Tertarik',
    titleEn: 'Hiding Unwanted Videos With Not Interested',
    summary:
      'Beri tahu algoritma beranda saat ada jenis video yang tidak ingin Anda lihat lagi agar rekomendasi makin akurat.',
    summaryEn:
      'Tell Home recommendations when you dislike a suggested topic so future suggestions become sharper.',
    steps: [
      {
        step: 1,
        title: 'Ketuk Ikon Tiga Titik di Kartu Video Beranda',
        titleEn: 'Tap Three Dots on a Home Video Card',
        description:
          'Temukan video di beranda yang ingin Anda singkirkan lalu tekan menu titik tiga.',
        descriptionEn:
          'Open the three-dot menu on any video card you want to remove from Home.',
        keywords: ['Tidak Tertarik', 'Umpan Beranda'],
        keywordsEn: ['Not Interested', 'Home Feed'],
      },
      {
        step: 2,
        title: 'Pilih Tidak Tertarik dan Beri Alasan Opsional',
        titleEn: 'Choose Not Interested and Optional Reason',
        description:
          'Video segera menghilang dan Anda dapat memilih alasan seperti Saya sudah menonton video ini atau Tidak suka temanya.',
        descriptionEn:
          'The video disappears immediately and you can provide feedback like Already watched or Not my interest.',
        keywords: ['Alasan Rekomendasi', 'Perbaiki Umpan'],
        keywordsEn: ['Recommendation Reason', 'Tune Feed'],
      },
    ],
  },
  {
    id: 'art-cari-10',
    category: 'Pencarian & Personalisasi',
    title: 'Menghentikan Rekomendasi dari Saluran Tertentu di Beranda',
    titleEn: 'Stopping Recommendations From a Specific Channel',
    summary:
      'Jika saluran tertentu terus muncul di rekomendasi beranda padahal Anda tidak mengikutinya, blokir rekomendasinya dengan mudah.',
    summaryEn:
      'If an unfollowed channel keeps appearing in your suggestions, mute its recommendations easily.',
    steps: [
      {
        step: 1,
        title: 'Buka Menu Tiga Titik pada Video Saluran Tersebut',
        titleEn: 'Open Three Dots on Any Video From That Channel',
        description:
          'Ketuk ikon tiga titik di kanan bawah kartu video pada umpan Beranda atau saran halaman tonton.',
        descriptionEn:
          'Tap the three-dot icon on the card in Home or Up Next.',
        keywords: ['Jangan Rekomendasikan', 'Blokir Saluran'],
        keywordsEn: ['Do Not Recommend', 'Mute Channel'],
      },
      {
        step: 2,
        title: 'Pilih Jangan Rekomendasikan Saluran Ini',
        titleEn: 'Select Don’t Recommend Channel',
        description:
          'Video dari kreator tersebut tidak lagi muncul di feed rekomendasi Anda kecuali Anda mencarinya secara manual.',
        descriptionEn:
          'Videos from that channel stop appearing in Home suggestions unless you search for them.',
        keywords: ['Feed Bersih', 'Preferensi'],
        keywordsEn: ['Clean Feed', 'Preferences'],
      },
    ],
  },
  {
    id: 'art-cari-11',
    category: 'Pencarian & Personalisasi',
    title: 'Cara Kerja Mesin Rekomendasi Beranda KuroTube dan Cara Meresetnya',
    titleEn: 'How KuroTube Home Recommendations Work and How to Reset Them',
    summary:
      'Pelajari sinyal apa yang memengaruhi daftar video di Beranda serta cara memulai ulang profil minat dari nol.',
    summaryEn:
      'Learn what signals shape your Home feed and how to reset your recommendation profile from scratch.',
    steps: [
      {
        step: 1,
        title: 'Pahami Faktor Penentu Rekomendasi',
        titleEn: 'Understand Key Recommendation Signals',
        description:
          'Beranda dipengaruhi oleh riwayat tontonan, saluran yang Anda langgani, durasi menonton hingga selesai, serta video yang disukai.',
        descriptionEn:
          'Suggestions reflect watch history, subscribed channels, watch completion rate, and liked videos.',
        keywords: ['Algoritma Beranda', 'Sinyal Minat'],
        keywordsEn: ['Home Algorithm', 'Interest Signals'],
      },
      {
        step: 2,
        title: 'Reset Rekomendasi Melalui Penghapusan Riwayat',
        titleEn: 'Reset Recommendations by Clearing History',
        description:
          'Masuk ke Pengaturan > Privasi & Data lalu bersihkan Riwayat Tontonan dan Pencarian jika ingin menyegarkan minat beranda.',
        descriptionEn:
          'Open Settings > Privacy & Data and clear Watch & Search History to start fresh.',
        keywords: ['Reset Algoritma', 'Segarkan Minat'],
        keywordsEn: ['Reset Algorithm', 'Refresh Feed'],
      },
    ],
  },
  {
    id: 'art-cari-12',
    category: 'Pencarian & Personalisasi',
    title: 'Mengaktifkan dan Mengatur Tampilan Tema Gelap OLED (#00040C)',
    titleEn: 'Enabling and Customizing the OLED Dark Theme (#00040C)',
    summary:
      'KuroTube dirancang dengan tema Gelap OLED beraksen biru cyan (#2596be) agar nyaman dipandang berjam-jam dan hemat baterai layar AMOLED.',
    summaryEn:
      'KuroTube features a deep OLED dark theme with cyan accents (#2596be) for comfortable night viewing and AMOLED power savings.',
    steps: [
      {
        step: 1,
        title: 'Buka Menu Tema di Pengaturan Tampilan',
        titleEn: 'Open Theme in Display Settings',
        description:
          'Masuk ke Pengaturan > Tampilan & Aplikasi > Tema Tampilan.',
        descriptionEn:
          'Go to Settings > Display & App > App Theme.',
        keywords: ['Tema Gelap OLED', 'AMOLED'],
        keywordsEn: ['OLED Dark Theme', 'AMOLED'],
      },
      {
        step: 2,
        title: 'Pilih Mode Gelap, Terang, atau Ikuti Sistem',
        titleEn: 'Choose Dark, Light, or Follow System',
        description:
          'Pilih Mode Gelap untuk kontras hitam pekat maksimal #00040C pada layar ponsel OLED Anda.',
        descriptionEn:
          'Select Dark Mode for ultra-deep #00040C OLED contrast on compatible screens.',
        keywords: ['Mode Gelap', 'Kontras Nyaman'],
        keywordsEn: ['Dark Mode', 'Comfortable Contrast'],
      },
    ],
  },
  {
    id: 'art-cari-13',
    category: 'Pencarian & Personalisasi',
    title: 'Menggunakan Aplikasi dengan Pembaca Layar Android (TalkBack)',
    titleEn: 'Using KuroTube With Android TalkBack Screen Reader',
    summary:
      'Seluruh tombol navigasi, ikon aksi, dan kartu video di KuroTube dilengkapi deskripsi aksesibilitas untuk pengguna tunanetra.',
    summaryEn:
      'All navigation items, action icons, and video cards include descriptive labels for Android screen-reader users.',
    steps: [
      {
        step: 1,
        title: 'Aktifkan TalkBack di Pengaturan Aksesibilitas Android',
        titleEn: 'Enable TalkBack in Android Accessibility Settings',
        description:
          'Nyalakan layanan pembaca layar Android dari pengaturan sistem perangkat Anda.',
        descriptionEn:
          'Turn on Android’s screen reader in your device system accessibility settings.',
        keywords: ['TalkBack', 'Aksesibilitas'],
        keywordsEn: ['TalkBack', 'Accessibility'],
      },
      {
        step: 2,
        title: 'Geser Kanan atau Kiri untuk Berpindah Elemen Interaktif',
        titleEn: 'Swipe Left or Right to Navigate Interactive Controls',
        description:
          'Pembaca layar akan membacakan judul video, durasi, nama saluran, serta fungsi setiap tombol kontrol pemutar.',
        descriptionEn:
          'TalkBack announces video titles, durations, channel names, and player control functions.',
        keywords: ['Pembaca Layar', 'Navigasi Suara'],
        keywordsEn: ['Screen Reader', 'Spoken Navigation'],
      },
    ],
  },
  {
    id: 'art-cari-14',
    category: 'Pencarian & Personalisasi',
    title: 'Menyesuaikan Skala Ukuran Huruf Sistem agar Teks Mudah Dibaca',
    titleEn: 'Adjusting System & In-App Font Scale for Easier Reading',
    summary:
      'Tata letak KuroTube mendukung penskalaan ukuran font sistem Android sehingga judul video, takarir, dan panduan tetap terbaca jelas.',
    summaryEn:
      'KuroTube respects system font scaling and provides dedicated caption sizing for effortless readability.',
    steps: [
      {
        step: 1,
        title: 'Atur Ukuran Font di Pengaturan Tampilan Perangkat',
        titleEn: 'Adjust Font Size in Device Display Settings',
        description:
          'Buka Pengaturan Android > Tampilan > Ukuran & Gaya Font dan sesuaikan skala teks.',
        descriptionEn:
          'Open Android Settings > Display > Font Size & Style to scale UI text.',
        keywords: ['Skala Font', 'Keterbacaan'],
        keywordsEn: ['Font Scale', 'Readability'],
      },
      {
        step: 2,
        title: 'Atur Ukuran Takarir Secara Terpisah di Pemutar',
        titleEn: 'Scale Player Captions Independently',
        description:
          'Di dalam pemutar video, ketuk Roda Gigi > Takarir > Ukuran Teks untuk memperbesar subtitle secara independen.',
        descriptionEn:
          'Inside the player, tap Gear > Subtitles > Font Size to resize captions separately.',
        keywords: ['Ukuran Subtitle', 'Teks Besar'],
        keywordsEn: ['Subtitle Size', 'Large Text'],
      },
    ],
  },
  {
    id: 'art-cari-15',
    category: 'Pencarian & Personalisasi',
    title: 'Mengelompokkan dan Memutar Lagu Cover & Anime OST dengan Mode Musik',
    titleEn: 'Playing Cover Songs & Anime OSTs With Music Mode',
    summary:
      'Video bertanda Musik / Cover memiliki lencana nada khusus serta fitur putar beruntun layaknya aplikasi pemutar musik.',
    summaryEn:
      'Music & Cover videos carry a note badge and support continuous playlist and background listening.',
    steps: [
      {
        step: 1,
        title: 'Pilih Kategori Cover & Remix di Beranda',
        titleEn: 'Select Music / Cover & Remix on Home',
        description:
          'Ketuk chip Cover & Remix di baris kategori atas beranda atau cari judul lagu anisong favorit.',
        descriptionEn:
          'Tap the Cover & Remix chip at the top of Home or search for your favorite anisong.',
        keywords: ['Mode Musik', 'Cover & Remix'],
        keywordsEn: ['Music Mode', 'Cover & Remix'],
      },
      {
        step: 2,
        title: 'Aktifkan Putar Latar Belakang atau Loop',
        titleEn: 'Enable Background Play or Loop',
        description:
          'Putar video musik secara beruntun dalam playlist atau aktifkan mode latar belakang untuk mendengarkan sambil membuka aplikasi lain.',
        descriptionEn:
          'Queue music videos sequentially or turn on background audio to listen while using other apps.',
        keywords: ['Anisong', 'Playlist Musik'],
        keywordsEn: ['Anisong', 'Music Playlist'],
      },
    ],
  },
  {
    id: 'art-cari-16',
    category: 'Pencarian & Personalisasi',
    title: 'Menemukan Video Anime Baru Melalui Bagian Video Unggulan dan Tren',
    titleEn: 'Discovering New Anime Releases via Featured & Trending',
    summary:
      'Pantau rilisan sakuga terbaru, AMV populer minggu ini, dan video yang sedang hangat dibicarakan oleh komunitas KuroTube.',
    summaryEn:
      'Keep up with fresh sakuga cuts, weekly top AMVs, and trending discussions across the community.',
    steps: [
      {
        step: 1,
        title: 'Lihat Bagian Video Unggulan di Atas Beranda',
        titleEn: 'Check Featured Videos at the Top of Home',
        description:
          'Buka halaman Beranda dan perhatikan deretan Video Unggulan yang dikurasi berdasarkan kualitas dan lonjakan penayangan.',
        descriptionEn:
          'Open Home to browse Featured Videos curated by visual quality and rising engagement.',
        keywords: ['Video Unggulan', 'Trending Anime'],
        keywordsEn: ['Featured Videos', 'Trending Anime'],
      },
      {
        step: 2,
        title: 'Buka Halaman Eksplorasi untuk Melihat Tren per Kategori',
        titleEn: 'Explore Category Trends',
        description:
          'Gunakan filter kategori untuk mengecek peringkat tren di bidang Musik, Gaming, dan Anime MV.',
        descriptionEn:
          'Use category chips to check trending picks across Music, Gaming, and Anime MV.',
        keywords: ['Peringkat Tren', 'Eksplorasi'],
        keywordsEn: ['Trending Charts', 'Explore'],
      },
    ],
  },
  {
    id: 'art-cari-17',
    category: 'Pencarian & Personalisasi',
    title: 'Menggunakan Navigasi Tata Letak Adaptif pada Tablet dan Ponsel Lipat',
    titleEn: 'Using Adaptive Navigation Layouts on Tablets and Foldables',
    summary:
      'Pada layar lebar atau tablet, KuroTube otomatis mengganti bilah bawah menjadi Navigation Rail / Sidebar samping agar nyaman dijangkau.',
    summaryEn:
      'On wide screens, tablets, and foldables, KuroTube automatically adapts bottom navigation into a side Navigation Rail.',
    steps: [
      {
        step: 1,
        title: 'Putar Tablet ke Mode Landscape atau Buka Layar Lipat',
        titleEn: 'Rotate Tablet or Unfold Your Foldable Device',
        description:
          'Saat lebar layar melampaui batas tablet, menu navigasi utama berpindah ke sisi kiri layar.',
        descriptionEn:
          'Once screen width crosses the tablet breakpoint, primary navigation moves cleanly to the left edge.',
        keywords: ['Tablet Layout', 'Foldable'],
        keywordsEn: ['Tablet Layout', 'Foldable'],
      },
      {
        step: 2,
        title: 'Lipat atau Perluas Sidebar Sesuai Ruang Baca',
        titleEn: 'Collapse or Expand the Sidebar to Fit',
        description:
          'Ketuk ikon garis tiga di pojok kiri atas untuk memperluas teks menu sidebar atau meringkasnya menjadi ikon saja.',
        descriptionEn:
          'Tap the top-left menu icon to expand sidebar labels or compact them to icons.',
        keywords: ['Sidebar Compact', 'Layar Lebar'],
        keywordsEn: ['Compact Sidebar', 'Large Screen'],
      },
    ],
  },
  {
    id: 'art-cari-18',
    category: 'Pencarian & Personalisasi',
    title: 'Mengatur Preferensi Bahasa Konten Video dan Rekomendasi Wilayah',
    titleEn: 'Configuring Content Language and Regional Recommendation Preferences',
    summary:
      'Sesuaikan negara atau wilayah konten apabila Anda ingin melihat lebih banyak unggahan kreator Indonesia, Jepang, atau Global.',
    summaryEn:
      'Adjust your content region when you want trending feeds tailored to Indonesia, Japan, or Global creators.',
    steps: [
      {
        step: 1,
        title: 'Buka Pengaturan > Tampilan & Aplikasi',
        titleEn: 'Open Settings > Display & App',
        description:
          'Gulir ke bagian Lokasi & Bahasa Konten di tab Tampilan & Aplikasi.',
        descriptionEn:
          'Scroll to Location & Content Language inside Display & App settings.',
        keywords: ['Lokasi Konten', 'Kreator Jepang'],
        keywordsEn: ['Content Region', 'Japanese Creators'],
      },
      {
        step: 2,
        title: 'Pilih Wilayah Tren Pilihan Anda',
        titleEn: 'Select Your Preferred Trending Region',
        description:
          'Pilih Indonesia, Jepang, atau Global agar halaman beranda dan daftar tren menyesuaikan preferensi wilayah.',
        descriptionEn:
          'Pick Indonesia, Japan, or Global so your Home feed reflects your chosen region.',
        keywords: ['Indonesia', 'Global'],
        keywordsEn: ['Indonesia', 'Global'],
      },
    ],
  },
  {
    id: 'art-cari-19',
    category: 'Pencarian & Personalisasi',
    title: 'Menggunakan Saran Pencarian Cepat dan Kata Kunci Populer',
    titleEn: 'Using Fast Search Suggestions and Popular Keywords',
    summary:
      'Saat mengetik satu atau dua kata di bilah pencarian, sistem otomatis menyarankan judul serial dan topik yang sedang banyak dicari.',
    summaryEn:
      'As you type just a word or two, autocomplete suggests matching anime series and trending topics.',
    steps: [
      {
        step: 1,
        title: 'Mulai Ketik di Kotak Search KuroTube',
        titleEn: 'Start Typing in the KuroTube Search Bar',
        description:
          'Masukkan beberapa huruf pertama judul anime tanpa menekan Enter terlebih dahulu.',
        descriptionEn:
          'Type the first few letters of an anime title before hitting Search.',
        keywords: ['Saran Pencarian', 'Autocomplete'],
        keywordsEn: ['Search Suggestions', 'Autocomplete'],
      },
      {
        step: 2,
        title: 'Ketuk Panah Sisipkan atau Pilih Langsung Hasil Saran',
        titleEn: 'Tap a Suggestion or Use the Refine Arrow',
        description:
          'Ketuk teks saran untuk mencari langsung, atau tekan ikon panah diagonal di kanan untuk menambahkan kata lanjutan.',
        descriptionEn:
          'Tap any suggestion to search right away, or tap the arrow icon to refine it further.',
        keywords: ['Sisipkan Kata', 'Cepat'],
        keywordsEn: ['Refine Query', 'Fast Search'],
      },
    ],
  },
  {
    id: 'art-cari-20',
    category: 'Pencarian & Personalisasi',
    title: 'Menonaktifkan Saran Pencarian Otomatis Berdasarkan Riwayat Lama',
    titleEn: 'Disabling Search Suggestions Based on Past History',
    summary:
      'Jaga kotak pencarian tetap bersih jika perangkat sering dilihat orang lain dengan mematikan tampilan riwayat kata kunci.',
    summaryEn:
      'Keep your search bar clean on shared screens by pausing past keyword history storage.',
    steps: [
      {
        step: 1,
        title: 'Masuk ke Pengaturan > Privasi & Data',
        titleEn: 'Go to Settings > Privacy & Data',
        description:
          'Buka tab Privasi & Data dan gulir ke pengaturan Riwayat Pencarian.',
        descriptionEn:
          'Open Privacy & Data and scroll to Search History settings.',
        keywords: ['Jeda Pencarian', 'Kotak Search Bersih'],
        keywordsEn: ['Pause Search History', 'Clean Search Bar'],
      },
      {
        step: 2,
        title: 'Aktifkan Jeda Riwayat Pencarian',
        titleEn: 'Enable Pause Search History',
        description:
          'Nyalakan sakelar Jeda Riwayat Pencarian sehingga pencarian mendatang tidak disimpan sebagai saran.',
        descriptionEn:
          'Turn on Pause Search History so future queries are not stored as suggestions.',
        keywords: ['Privasi Pencarian', 'Jeda'],
        keywordsEn: ['Search Privacy', 'Pause'],
      },
    ],
  },
  {
    id: 'art-cari-21',
    category: 'Pencarian & Personalisasi',
    title: 'Mengaktifkan Mode Fokus Bebas Gangguan pada Halaman Tonton',
    titleEn: 'Enabling Distraction-Free Focus Mode on the Watch Page',
    summary:
      'Sembunyikan sementara bilah komentar dan deretan video rekomendasi samping saat Anda ingin menghayati episode dramatis.',
    summaryEn:
      'Hide side recommendations and comments temporarily while immersing yourself in dramatic episodes.',
    steps: [
      {
        step: 1,
        title: 'Pilih Mode Teater atau Layar Penuh di Pemutar',
        titleEn: 'Select Theater Mode or Fullscreen in the Player',
        description:
          'Ketuk tombol Mode Teater untuk memusatkan perhatian penuh ke bingkai video di bagian atas layar.',
        descriptionEn:
          'Tap Theater Mode to spotlight the wide video viewport.',
        keywords: ['Mode Fokus', 'Tanpa Gangguan'],
        keywordsEn: ['Focus Mode', 'Distraction-Free'],
      },
      {
        step: 2,
        title: 'Matikan Danmaku Sementara jika Diperlukan',
        titleEn: 'Toggle Off Danmaku Temporarily If Needed',
        description:
          'Ketuk ikon balon Danmaku agar tidak ada teks komentar melayang di atas adegan penting.',
        descriptionEn:
          'Tap the Danmaku toggle to clear floating text during key emotional scenes.',
        keywords: ['Sembunyikan Danmaku', 'Mode Sinematik'],
        keywordsEn: ['Hide Danmaku', 'Cinematic Mode'],
      },
    ],
  },
  {
    id: 'art-cari-22',
    category: 'Pencarian & Personalisasi',
    title: 'Memahami Lencana Verifikasi Kreator dan Label Musik Resmi pada Kartu Video',
    titleEn: 'Understanding Verified Badges and Music Labels on Video Cards',
    summary:
      'Ketahui arti ikon centang terverifikasi, lencana nada musik, serta label 60FPS di samping informasi video.',
    summaryEn:
      'Learn what verified checkmarks, music-note badges, and 60FPS/LIVE tags mean across video cards.',
    steps: [
      {
        step: 1,
        title: 'Kenali Ikon Centang Biru dan Nada Musik',
        titleEn: 'Identify Blue Checkmarks and Music Note Badges',
        description:
          'Centang biru menandakan saluran resmi terverifikasi, sedangkan ikon not balok menandakan video audio/musik resmi.',
        descriptionEn:
          'A blue checkmark marks an official verified channel, while a music note marks official artist releases.',
        keywords: ['Lencana Verifikasi', 'Label Musik'],
        keywordsEn: ['Verified Badge', 'Music Label'],
      },
      {
        step: 2,
        title: 'Perhatikan Label Resolusi dan Durasi di Thumbnail',
        titleEn: 'Check Resolution and Duration Badges on Thumbnails',
        description:
          'Pojok kanan bawah thumbnail menampilkan durasi total video, sedangkan warna merah menandakan siaran LIVE aktif.',
        descriptionEn:
          'The bottom-right thumbnail corner shows total duration, or red LIVE when streaming live.',
        keywords: ['Badge LIVE', 'Durasi Video'],
        keywordsEn: ['LIVE Badge', 'Video Duration'],
      },
    ],
  },
  {
    id: 'art-cari-23',
    category: 'Pencarian & Personalisasi',
    title: 'Menggunakan Pintasan Tekan Lama pada Kartu Video untuk Aksi Cepat',
    titleEn: 'Using Long-Press Quick Actions on Video Cards',
    summary:
      'Simpan video ke Tonton Nanti atau bagikan tautannya lebih cepat dengan menahan jari pada kartu video di Beranda.',
    summaryEn:
      'Save to Watch Later or copy links faster by pressing and holding any video card on Home.',
    steps: [
      {
        step: 1,
        title: 'Tekan dan Tahan Kartu Video Selama 1 Detik',
        titleEn: 'Press and Hold Any Video Card for 1 Second',
        description:
          'Pada daftar beranda atau hasil pencarian, sentuh agak lama judul atau thumbnail video.',
        descriptionEn:
          'On Home or search feeds, press and hold the title or thumbnail.',
        keywords: ['Tekan Lama', 'Menu Konteks'],
        keywordsEn: ['Long Press', 'Context Menu'],
      },
      {
        step: 2,
        title: 'Pilih Aksi Cepat dari Menu yang Muncul',
        titleEn: 'Choose a Quick Action From the Menu',
        description:
          'Pilih Simpan ke Tonton Nanti, Tambahkan ke Antrean, Simpan ke Playlist, atau Bagikan.',
        descriptionEn:
          'Pick Save to Watch Later, Add to Queue, Save to Playlist, or Share.',
        keywords: ['Aksi Cepat', 'Antrean'],
        keywordsEn: ['Quick Actions', 'Queue'],
      },
    ],
  },
  {
    id: 'art-cari-24',
    category: 'Pencarian & Personalisasi',
    title: 'Melaporkan Hasil Pencarian atau Saran Autocomplete yang Tidak Pantas',
    titleEn: 'Reporting Inappropriate Search Results or Autocomplete Predictions',
    summary:
      'Bantu menjaga kualitas pencarian KuroTube dengan melaporkan kata saran atau hasil pencarian yang menyesatkan dan melanggar pedoman.',
    summaryEn:
      'Help keep search clean by reporting misleading or policy-violating autocomplete predictions.',
    steps: [
      {
        step: 1,
        title: 'Tekan Lama Saran Kata Kunci yang Bermasalah',
        titleEn: 'Long-Press the Problematic Search Suggestion',
        description:
          'Di daftar saran pencarian otomatis, tekan dan tahan baris saran yang mengandung unsur tidak pantas.',
        descriptionEn:
          'Inside autocomplete suggestions, press and hold the inappropriate prediction row.',
        keywords: ['Laporkan Saran', 'Autocomplete'],
        keywordsEn: ['Report Prediction', 'Autocomplete'],
      },
      {
        step: 2,
        title: 'Pilih Laporkan Prediksi Pencarian',
        titleEn: 'Select Report Search Prediction',
        description:
          'Pilih alasan pelaporan lalu kirimkan agar tim kualitas pencarian segera meninjau dan menyaringnya.',
        descriptionEn:
          'Pick a report reason and submit so our search quality team can review and filter it.',
        keywords: ['Kualitas Pencarian', 'Filter Saran'],
        keywordsEn: ['Search Quality', 'Filter Suggestions'],
      },
    ],
  },
];
