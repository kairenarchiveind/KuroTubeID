import type { HelpTopic } from '../helpTopics';

export const collectionTopics: HelpTopic[] = [
  {
    id: 'art-koleksi-1',
    category: 'Koleksi & Offline',
    title: 'Cara Membuat Playlist Anime Baru dan Menambahkan Video ke Daftar',
    titleEn: 'How to Create a New Anime Playlist and Add Videos',
    summary:
      'Kelompokkan lagu pembuka, episode favorit, atau tutorial animasi ke dalam playlist tematik yang rapi.',
    summaryEn:
      'Organize opening themes, favorite episodes, or animation tutorials into neat themed playlists.',
    steps: [
      {
        step: 1,
        title: 'Ketuk Tombol Simpan di Halaman Pemutar atau Kartu Video',
        titleEn: 'Tap Save on the Player or Video Card',
        description:
          'Pilih ikon Simpan / Tambah ke Playlist di bawah pemutar video atau dari menu tiga titik kartu video.',
        descriptionEn:
          'Choose the Save / Add to Playlist icon below the player or inside a video card three-dot menu.',
        keywords: ['Buat Playlist', 'Simpan Video'],
        keywordsEn: ['Create Playlist', 'Save Video'],
      },
      {
        step: 2,
        title: 'Tekan + Playlist Baru dan Beri Judul',
        titleEn: 'Tap + New Playlist and Enter a Title',
        description:
          'Masukkan nama playlist, tentukan privasi (Publik, Tidak Publik, atau Pribadi), lalu tekan Buat.',
        descriptionEn:
          'Enter a playlist name, pick a privacy level (Public, Unlisted, or Private), and tap Create.',
        keywords: ['Playlist Baru', 'Privasi Playlist'],
        keywordsEn: ['New Playlist', 'Playlist Privacy'],
      },
    ],
  },
  {
    id: 'art-koleksi-2',
    category: 'Koleksi & Offline',
    title: 'Mengubah Urutan Video dan Menetapkan Thumbnail Playlist Kustom',
    titleEn: 'Reordering Playlist Videos and Setting a Custom Cover Thumbnail',
    summary:
      'Atur urutan episode dari awal hingga akhir atau tetapkan video terkeren sebagai gambar sampul utama playlist Anda.',
    summaryEn:
      'Order episodes sequentially or set your best video frame as the playlist cover thumbnail.',
    steps: [
      {
        step: 1,
        title: 'Buka Halaman Detail Playlist di Tab Koleksi',
        titleEn: 'Open Playlist Details in Library',
        description:
          'Masuk ke menu Playlist dari bilah samping lalu buka playlist yang hendak disunting.',
        descriptionEn:
          'Go to Playlists from the sidebar and open the playlist you wish to edit.',
        keywords: ['Urutan Video', 'Detail Playlist'],
        keywordsEn: ['Video Order', 'Playlist Details'],
      },
      {
        step: 2,
        title: 'Seret Pegangan di Samping Video untuk Mengurutkan',
        titleEn: 'Drag Handles Beside Videos to Reorder',
        description:
          'Tahan dan seret ikon dua garis di kiri setiap item untuk memindah posisi, atau pilih menu tiga titik > Jadikan Thumbnail Playlist.',
        descriptionEn:
          'Press and drag the two-line handle beside any item to reorder, or select Set as Playlist Thumbnail from the three-dot menu.',
        keywords: ['Drag and Drop', 'Thumbnail Playlist'],
        keywordsEn: ['Drag and Drop', 'Playlist Thumbnail'],
      },
    ],
  },
  {
    id: 'art-koleksi-3',
    category: 'Koleksi & Offline',
    title: 'Mengundang Teman untuk Mengelola Playlist Kolaboratif Bersama',
    titleEn: 'Inviting Friends to Co-Manage a Collaborative Playlist',
    summary:
      'Playlist kolaboratif memungkinkan beberapa pengguna menambahkan video musik atau rekomendasi anime ke dalam satu daftar yang sama.',
    summaryEn:
      'Collaborative playlists allow multiple users to add music videos or anime recommendations to the same shared list.',
    steps: [
      {
        step: 1,
        title: 'Buka Pengaturan Edit Playlist dan Aktifkan Kolaborasi',
        titleEn: 'Open Edit Playlist Settings and Enable Collaboration',
        description:
          'Ketuk ikon pensil pada playlist Anda lalu masuk ke menu Kolaborator.',
        descriptionEn:
          'Tap the pencil icon on your playlist and open Collaborators.',
        keywords: ['Playlist Kolaboratif', 'Undang Teman'],
        keywordsEn: ['Collaborative Playlist', 'Invite Friends'],
      },
      {
        step: 2,
        title: 'Bagikan Tautan Undangan Kolaborator',
        titleEn: 'Share the Collaborator Invite Link',
        description:
          'Aktifkan sakelar Kolaborator Dapat Menambahkan Video lalu salin tautan undangan untuk dikirimkan ke teman.',
        descriptionEn:
          'Toggle Collaborators Can Add Videos on and copy the invite link to send to friends.',
        keywords: ['Tautan Undangan', 'Kolaborator'],
        keywordsEn: ['Invite Link', 'Collaborators'],
      },
    ],
  },
  {
    id: 'art-koleksi-4',
    category: 'Koleksi & Offline',
    title: 'Menggunakan Daftar Tonton Nanti (Watch Later) untuk Menyimpan Antrean',
    titleEn: 'Using Watch Later to Save Videos for Your Queue',
    summary:
      'Simpan video menarik yang muncul di beranda dengan cepat ke daftar Tonton Nanti agar tidak hilang saat Anda sibuk.',
    summaryEn:
      'Quickly bookmark interesting videos on Home to Watch Later so you do not lose track of them when busy.',
    steps: [
      {
        step: 1,
        title: 'Ketuk Ikon Jam di Pojok Thumbnail atau Menu Tiga Titik',
        titleEn: 'Tap the Clock Icon or Three-Dot Menu',
        description:
          'Tekan menu titik tiga pada kartu video mana saja lalu pilih Simpan ke Tonton Nanti.',
        descriptionEn:
          'Open the three-dot menu on any video card and choose Save to Watch Later.',
        keywords: ['Tonton Nanti', 'Watch Later'],
        keywordsEn: ['Watch Later', 'Save Queue'],
      },
      {
        step: 2,
        title: 'Bersihkan Video yang Sudah Selesai Ditonton',
        titleEn: 'Clear Watched Videos',
        description:
          'Buka menu Tonton Nanti lalu pilih Hapus Video yang Sudah Ditonton agar daftar tetap ringkas.',
        descriptionEn:
          'Open Watch Later and select Remove Watched Videos to keep your queue tidy.',
        keywords: ['Hapus Selesai', 'Antrean Tonton'],
        keywordsEn: ['Remove Watched', 'Watch Queue'],
      },
    ],
  },
  {
    id: 'art-koleksi-5',
    category: 'Koleksi & Offline',
    title: 'Melanjutkan Pemutaran Otomatis dari Posisi Terakhir yang Ditonton',
    titleEn: 'Resuming Playback Automatically From Where You Left Off',
    summary:
      'KuroTube merekam detik terakhir pemutaran Anda sehingga video langsung melanjutkan tepat dari momen terakhir saat dibuka kembali.',
    summaryEn:
      'KuroTube remembers your last playback timestamp so videos resume right where you left off when reopened.',
    steps: [
      {
        step: 1,
        title: 'Perhatikan Garis Progres pada Thumbnail Video',
        titleEn: 'Check the Progress Bar on Video Thumbnails',
        description:
          'Video yang pernah ditonton sebagian menampilkan garis warna cyan di tepi bawah thumbnail.',
        descriptionEn:
          'Partially watched videos display a cyan progress bar along the bottom edge of the thumbnail.',
        keywords: ['Resume Playback', 'Posisi Terakhir'],
        keywordsEn: ['Resume Playback', 'Last Position'],
      },
      {
        step: 2,
        title: 'Ketuk Video untuk Melanjutkan Otomatis',
        titleEn: 'Tap the Video to Resume Automatically',
        description:
          'Buka kembali video dari Beranda atau Riwayat untuk langsung meneruskan dari detik yang tersimpan.',
        descriptionEn:
          'Reopen the video from Home or History to pick up immediately from the saved timestamp.',
        keywords: ['Garis Progres', 'Lanjutkan'],
        keywordsEn: ['Progress Bar', 'Resume'],
      },
    ],
  },
  {
    id: 'art-koleksi-6',
    category: 'Koleksi & Offline',
    title: 'Mengelola Daftar Video Disukai dan Menyaring Berdasarkan Kategori',
    titleEn: 'Managing Your Liked Videos List and Filtering by Category',
    summary:
      'Temukan kembali anime MV, OST, atau ulasan yang pernah Anda beri jempol suka di satu halaman terorganisir.',
    summaryEn:
      'Revisit every anime MV, OST, or review you liked in one organized library page.',
    steps: [
      {
        step: 1,
        title: 'Buka Menu Video Disukai di Koleksi Anda',
        titleEn: 'Open Liked Videos in Library',
        description:
          'Ketuk menu Video Disukai dari Sidebar atau Drawer navigasi.',
        descriptionEn:
          'Tap Liked Videos in the Sidebar or Navigation Drawer.',
        keywords: ['Video Disukai', 'Koleksi'],
        keywordsEn: ['Liked Videos', 'Library'],
      },
      {
        step: 2,
        title: 'Putar Semua Secara Beruntun atau Acak',
        titleEn: 'Play All Sequentially or Shuffle',
        description:
          'Tekan tombol Putar Semua atau Acak (Shuffle) untuk memutar seluruh video favorit seperti pemutar musik.',
        descriptionEn:
          'Tap Play All or Shuffle to play through your favorites continuously.',
        keywords: ['Putar Semua', 'Shuffle'],
        keywordsEn: ['Play All', 'Shuffle'],
      },
    ],
  },
  {
    id: 'art-koleksi-7',
    category: 'Koleksi & Offline',
    title: 'Mengunduh Seluruh Isi Playlist Sekaligus untuk Perjalanan Jauh',
    titleEn: 'Downloading an Entire Playlist Offline for Long Trips',
    summary:
      'Hemat waktu sebelum naik pesawat atau kereta dengan mengunduh satu playlist episode lengkap dalam satu ketukan.',
    summaryEn:
      'Save time before flights or train rides by downloading an entire playlist of episodes in a single tap.',
    steps: [
      {
        step: 1,
        title: 'Buka Halaman Playlist yang Ingin Diunduh',
        titleEn: 'Open the Playlist to Download',
        description:
          'Masuk ke halaman detail playlist mana pun yang berisi video pendukung mode offline.',
        descriptionEn:
          'Open any playlist detail page containing offline-eligible videos.',
        keywords: ['Unduh Playlist', 'Perjalanan'],
        keywordsEn: ['Download Playlist', 'Travel'],
      },
      {
        step: 2,
        title: 'Ketuk Ikon Unduh di Header Playlist',
        titleEn: 'Tap Download in the Playlist Header',
        description:
          'Tekan ikon panah ke bawah (Unduh Playlist) di bagian atas daftar lalu pilih kualitas resolusi yang diinginkan.',
        descriptionEn:
          'Tap the downward arrow icon at the top of the playlist and pick your preferred resolution.',
        keywords: ['Resolusi Offline', 'Batch Download'],
        keywordsEn: ['Offline Resolution', 'Batch Download'],
      },
    ],
  },
  {
    id: 'art-koleksi-8',
    category: 'Koleksi & Offline',
    title: 'Mengatur Agar Unduhan Offline Hanya Berjalan Melalui Jaringan Wi-Fi',
    titleEn: 'Restricting Offline Downloads to Wi-Fi Only',
    summary:
      'Cegah kuota seluler Anda habis mendadak akibat unduhan episode berukuran besar dengan membatasi unduhan khusus di Wi-Fi.',
    summaryEn:
      'Prevent large episode downloads from draining cellular data by limiting downloads to Wi-Fi networks.',
    steps: [
      {
        step: 1,
        title: 'Buka Pengaturan Unduhan Aplikasi',
        titleEn: 'Open App Download Settings',
        description:
          'Masuk ke Profil > Hasil Download lalu ketuk ikon Roda Gigi di pojok kanan atas.',
        descriptionEn:
          'Go to Profile > Downloads and tap the Gear icon in the top right.',
        keywords: ['Hanya Wi-Fi', 'Pengaturan Download'],
        keywordsEn: ['Wi-Fi Only', 'Download Settings'],
      },
      {
        step: 2,
        title: 'Nyalakan Sakelar Unduh Melalui Wi-Fi Saja',
        titleEn: 'Enable Download over Wi-Fi Only',
        description:
          'Aktifkan Unduh hanya lewat Wi-Fi sehingga antrean otomatis terjeda saat perangkat beralih ke paket data.',
        descriptionEn:
          'Switch on Download over Wi-Fi Only so queues pause automatically on cellular data.',
        keywords: ['Jeda Otomatis', 'Hemat Kuota'],
        keywordsEn: ['Auto Pause', 'Save Data'],
      },
    ],
  },
  {
    id: 'art-koleksi-9',
    category: 'Koleksi & Offline',
    title: 'Menggunakan Fitur Unduhan Cerdas (Smart Downloads) Sesuai Minat',
    titleEn: 'Using Smart Downloads Tailored to Your Interests',
    summary:
      'Smart Downloads secara otomatis menyimpan episode lanjutan atau video rekomendasi pilihan saat ponsel terisi daya dan tersambung Wi-Fi.',
    summaryEn:
      'Smart Downloads automatically saves upcoming episodes or curated picks while charging on Wi-Fi.',
    steps: [
      {
        step: 1,
        title: 'Aktifkan Smart Downloads di Halaman Download',
        titleEn: 'Enable Smart Downloads in Downloads',
        description:
          'Buka menu Hasil Download > Pengaturan dan nyalakan Unduhan Cerdas.',
        descriptionEn:
          'Open Downloads > Settings and turn on Smart Downloads.',
        keywords: ['Smart Downloads', 'Otomatis'],
        keywordsEn: ['Smart Downloads', 'Automatic'],
      },
      {
        step: 2,
        title: 'Batasi Kuota Penyimpanan Maksimal',
        titleEn: 'Set a Maximum Storage Cap',
        description:
          'Atur batas ruang penyimpanan (misalnya 2 GB atau 5 GB) agar memori internal ponsel tidak pernah penuh.',
        descriptionEn:
          'Set a storage cap (such as 2 GB or 5 GB) so your device storage never fills up unexpectedly.',
        keywords: ['Batas Memori', 'Ruang Penyimpanan'],
        keywordsEn: ['Storage Cap', 'Device Storage'],
      },
    ],
  },
  {
    id: 'art-koleksi-10',
    category: 'Koleksi & Offline',
    title: 'Memperbarui Lisensi Video Offline yang Kedaluwarsa Setelah 30 Hari',
    titleEn: 'Renewing Offline Video Licenses After 30 Days',
    summary:
      'Video yang disimpan secara offline memerlukan sinkronisasi singkat dengan internet setiap 30 hari untuk memverifikasi status lisensi.',
    summaryEn:
      'Offline saved videos require a brief internet check every 30 days to verify license validity.',
    steps: [
      {
        step: 1,
        title: 'Hubungkan Perangkat ke Koneksi Internet Aktif',
        titleEn: 'Connect to an Active Internet Connection',
        description:
          'Sambungkan ponsel ke Wi-Fi atau data seluler selama beberapa detik dan buka aplikasi KuroTube.',
        descriptionEn:
          'Connect your phone to Wi-Fi or mobile data for a few seconds and launch KuroTube.',
        keywords: ['Lisensi Offline', '30 Hari'],
        keywordsEn: ['Offline License', '30 Days'],
      },
      {
        step: 2,
        title: 'Buka Menu Hasil Download untuk Pembaruan Otomatis',
        titleEn: 'Open Downloads for Automatic Renewal',
        description:
          'Daftar unduhan akan otomatis memperbarui sertifikat pemutaran offline sehingga siap ditonton 30 hari ke depan.',
        descriptionEn:
          'Your downloads list automatically refreshes offline playback certificates for another 30 days.',
        keywords: ['Perbarui Sertifikat', 'Hasil Download'],
        keywordsEn: ['Renew Certificate', 'Downloads'],
      },
    ],
  },
  {
    id: 'art-koleksi-11',
    category: 'Koleksi & Offline',
    title: 'Menghapus Video Unduhan Tertentu atau Mengosongkan Memori Offline',
    titleEn: 'Deleting Specific Downloaded Videos or Freeing Offline Storage',
    summary:
      'Bebaskan ruang penyimpanan ponsel Android Anda dengan menghapus video unduhan yang sudah selesai ditonton.',
    summaryEn:
      'Free up Android storage space by removing downloaded videos you have already finished watching.',
    steps: [
      {
        step: 1,
        title: 'Buka Halaman Hasil Download',
        titleEn: 'Open the Downloads Page',
        description:
          'Masuk ke Profil > Hasil Download untuk melihat ukuran file setiap video yang tersimpan.',
        descriptionEn:
          'Go to Profile > Downloads to view the file size of each saved video.',
        keywords: ['Hapus Unduhan', 'Kosongkan Memori'],
        keywordsEn: ['Delete Download', 'Free Storage'],
      },
      {
        step: 2,
        title: 'Ketuk Menu Tiga Titik dan Pilih Hapus dari Download',
        titleEn: 'Tap Three Dots and Choose Remove from Downloads',
        description:
          'Anda juga dapat menekan Hapus Semua Hasil Download di Pengaturan Download untuk membersihkan seluruh file sekaligus.',
        descriptionEn:
          'You can also tap Delete All Downloads in Download Settings to clear all saved files at once.',
        keywords: ['Ukuran File', 'Hapus Semua'],
        keywordsEn: ['File Size', 'Delete All'],
      },
    ],
  },
  {
    id: 'art-koleksi-12',
    category: 'Koleksi & Offline',
    title: 'Memilih Kualitas Standar vs HD pada File Unduhan Offline',
    titleEn: 'Choosing Standard vs. HD Quality for Offline Downloads',
    summary:
      'Sesuaikan ukuran berkas unduhan dengan kapasitas ruang bebas memori perangkat Anda sebelum mulai mengunduh.',
    summaryEn:
      'Balance download file size against available device storage before saving videos offline.',
    steps: [
      {
        step: 1,
        title: 'Buka Pengaturan Kualitas Download',
        titleEn: 'Open Download Quality Settings',
        description:
          'Masuk ke Hasil Download > Pengaturan > Kualitas Download.',
        descriptionEn:
          'Go to Downloads > Settings > Download Quality.',
        keywords: ['Kualitas Download', '480p vs 720p'],
        keywordsEn: ['Download Quality', '480p vs 720p'],
      },
      {
        step: 2,
        title: 'Pilih Tanya Setiap Kali atau Tetapkan Kualitas Bawaan',
        titleEn: 'Select Ask Each Time or Set a Default Quality',
        description:
          'Pilih 480p untuk ukuran ringan (~120 MB per episode) atau 720p/1080p untuk ketajaman maksimal.',
        descriptionEn:
          'Choose 480p for compact files (~120 MB per episode) or 720p/1080p for crisp HD playback.',
        keywords: ['Ukuran Ringan', 'Tanya Setiap Kali'],
        keywordsEn: ['Compact Size', 'Ask Each Time'],
      },
    ],
  },
  {
    id: 'art-koleksi-13',
    category: 'Koleksi & Offline',
    title: 'Mengelola Daftar Saluran Langganan (Subscriptions) dan Pemberitahuan',
    titleEn: 'Managing Subscribed Channels and Release Bell Notifications',
    summary:
      'Atur saluran anime dan kreator yang Anda ikuti serta tentukan mana yang berhak mengirim notifikasi bel seketika saat rilis.',
    summaryEn:
      'Manage the anime channels you follow and pick which ones send instant bell alerts on new uploads.',
    steps: [
      {
        step: 1,
        title: 'Buka Tab Langganan lalu Ketuk Semua',
        titleEn: 'Open Subscriptions and Tap All',
        description:
          'Pilih tab Langganan dan tekan tombol Semua atau Kelola di kanan atas daftar saluran.',
        descriptionEn:
          'Open Subscriptions and tap All or Manage at the top right of your channel row.',
        keywords: ['Langganan', 'Bel Notifikasi'],
        keywordsEn: ['Subscriptions', 'Bell Notification'],
      },
      {
        step: 2,
        title: 'Pilih Opsi Lonceng Semua, Dipersonalisasi, atau Tidak Ada',
        titleEn: 'Pick All, Personalized, or None on the Bell Icon',
        description:
          'Ketuk ikon lonceng di samping tiap saluran untuk mengaktifkan notifikasi instan khusus saluran terfavorit Anda.',
        descriptionEn:
          'Tap the bell icon beside each channel to customize instant upload notifications.',
        keywords: ['Semua Notifikasi', 'Kelola Saluran'],
        keywordsEn: ['All Notifications', 'Manage Channels'],
      },
    ],
  },
  {
    id: 'art-koleksi-14',
    category: 'Koleksi & Offline',
    title: 'Menyaring Umpan Langganan Berdasarkan Video Panjang, Shorts, atau Live',
    titleEn: 'Filtering the Subscriptions Feed by Long Videos, Shorts, or Live',
    summary:
      'Gunakan chip filter di halaman Langganan agar Anda dapat berfokus melihat unggahan episode terbaru tanpa tercampur klip pendek.',
    summaryEn:
      'Use filter chips on Subscriptions to focus on full episodes without mixing in short clips.',
    steps: [
      {
        step: 1,
        title: 'Buka Halaman Langganan',
        titleEn: 'Open the Subscriptions Page',
        description:
          'Ketuk tab Langganan dari navigasi utama aplikasi.',
        descriptionEn:
          'Tap Subscriptions in main navigation.',
        keywords: ['Filter Langganan', 'Video Panjang'],
        keywordsEn: ['Subscriptions Filter', 'Long Videos'],
      },
      {
        step: 2,
        title: 'Ketuk Chip Filter di Atas Daftar Video',
        titleEn: 'Tap a Filter Chip Above the Video Feed',
        description:
          'Pilih chip Hari Ini, Lanjutkan Menonton, Belum Ditonton, Live, atau Postingan.',
        descriptionEn:
          'Pick Today, Continue Watching, Unwatched, Live, or Posts.',
        keywords: ['Belum Ditonton', 'Chip Filter'],
        keywordsEn: ['Unwatched', 'Filter Chips'],
      },
    ],
  },
  {
    id: 'art-koleksi-15',
    category: 'Koleksi & Offline',
    title: 'Menghapus Satu Item Spesifik dari Riwayat Tontonan Tanpa Menghapus Semua',
    titleEn: 'Removing a Single Video from Watch History Without Clearing Everything',
    summary:
      'Hapus video tertentu yang tidak sengaja diklik agar tidak memengaruhi rekomendasi anime di halaman beranda Anda.',
    summaryEn:
      'Remove accidentally clicked videos so they do not influence your Home anime recommendations.',
    steps: [
      {
        step: 1,
        title: 'Buka Halaman Riwayat Tontonan',
        titleEn: 'Open Watch History',
        description:
          'Masuk ke Profil atau bilah samping lalu pilih Riwayat.',
        descriptionEn:
          'Open Profile or the sidebar and select History.',
        keywords: ['Hapus Riwayat', 'Item Tunggal'],
        keywordsEn: ['Remove History', 'Single Item'],
      },
      {
        step: 2,
        title: 'Ketuk Tiga Titik di Video Target dan Pilih Hapus dari Riwayat',
        titleEn: 'Tap Three Dots and Choose Remove from Watch History',
        description:
          'Video segera dihapus dari daftar riwayat serta tidak lagi diperhitungkan oleh mesin rekomendasi.',
        descriptionEn:
          'The video is immediately removed from your history and excluded from future recommendations.',
        keywords: ['Bersihkan Rekomendasi', 'Menu Tiga Titik'],
        keywordsEn: ['Clean Recommendations', 'Three-Dot Menu'],
      },
    ],
  },
  {
    id: 'art-koleksi-16',
    category: 'Koleksi & Offline',
    title: 'Mengaktifkan Pengingat Jeda Istirahat Menonton (Watch Break Reminder)',
    titleEn: 'Enabling Watch Break Reminders',
    summary:
      'Jaga kesehatan mata saat maraton anime di malam hari dengan pengingat jeda otomatis setiap durasi tertentu.',
    summaryEn:
      'Protect your eyes during late-night anime marathons with automatic break prompts at chosen intervals.',
    steps: [
      {
        step: 1,
        title: 'Buka Pengaturan Waktu Menonton di Profil',
        titleEn: 'Open Time Watched Settings in Profile',
        description:
          'Masuk ke Pengaturan > Tampilan & Aplikasi > Ingatkan Saya untuk Istirahat.',
        descriptionEn:
          'Go to Settings > Display & App > Remind Me to Take a Break.',
        keywords: ['Watch Break', 'Kesehatan Mata'],
        keywordsEn: ['Watch Break', 'Eye Health'],
      },
      {
        step: 2,
        title: 'Tentukan Frekuensi Pengingat Jeda',
        titleEn: 'Set the Break Reminder Frequency',
        description:
          'Pilih interval setiap 30 menit, 60 menit, atau 90 menit. Pemutar akan jeda lembut menampilkan pengingat istirahat.',
        descriptionEn:
          'Choose every 30, 60, or 90 minutes. Playback gently pauses to show a break reminder.',
        keywords: ['Interval Jeda', 'Maraton Sehat'],
        keywordsEn: ['Break Interval', 'Healthy Marathon'],
      },
    ],
  },
  {
    id: 'art-koleksi-17',
    category: 'Koleksi & Offline',
    title: 'Mengaktifkan Pengingat Waktu Tidur (Bedtime Reminder) Terjadwal',
    titleEn: 'Scheduling a Bedtime Reminder',
    summary:
      'Tetapkan jam mulai dan selesai waktu tidur agar aplikasi mengingatkan Anda menutup tayangan saat larut malam.',
    summaryEn:
      'Set bedtime start and end times so KuroTube reminds you to wrap up late-night viewing.',
    steps: [
      {
        step: 1,
        title: 'Masuk ke Pengaturan Pengingat Waktu Tidur',
        titleEn: 'Open Bedtime Reminder Settings',
        description:
          'Buka Pengaturan > Tampilan & Aplikasi > Ingatkan Saya Jika Sudah Waktunya Tidur.',
        descriptionEn:
          'Go to Settings > Display & App > Remind Me When It Is Bedtime.',
        keywords: ['Bedtime Reminder', 'Jadwal Tidur'],
        keywordsEn: ['Bedtime Reminder', 'Sleep Schedule'],
      },
      {
        step: 2,
        title: 'Atur Jam Mulai dan Opsi Tunggu Video Selesai',
        titleEn: 'Set Start Time and Wait Until Video Finishes',
        description:
          'Masukkan rentang jam tidur dan centang Tunggu hingga video selesai sebelum menampilkan pengingat.',
        descriptionEn:
          'Enter your sleep hours and enable Wait until video finishes before displaying the reminder.',
        keywords: ['Tunggu Video Selesai', 'Jam Tidur'],
        keywordsEn: ['Wait Until Finish', 'Bedtime Hours'],
      },
    ],
  },
  {
    id: 'art-koleksi-18',
    category: 'Koleksi & Offline',
    title: 'Menambahkan Satu Video ke Beberapa Playlist Sekaligus',
    titleEn: 'Adding a Single Video to Multiple Playlists at Once',
    summary:
      'Kategorikan satu video ke dalam daftar Musik Favorit sekaligus daftar Referensi Animasi hanya dalam satu dialog.',
    summaryEn:
      'Assign one video to Favorite Music and Animation References simultaneously from a single dialog.',
    steps: [
      {
        step: 1,
        title: 'Buka Dialog Simpan ke Playlist',
        titleEn: 'Open Save to Playlist Dialog',
        description:
          'Ketuk tombol Simpan di bawah pemutar video atau pada menu kartu video.',
        descriptionEn:
          'Tap Save below the player or in a video card menu.',
        keywords: ['Multi-Playlist', 'Kotak Centang'],
        keywordsEn: ['Multi-Playlist', 'Checkboxes'],
      },
      {
        step: 2,
        title: 'Centang Semua Playlist Tujuan',
        titleEn: 'Check All Target Playlists',
        description:
          'Ketuk kotak centang di samping setiap nama playlist yang diinginkan lalu tutup jendela.',
        descriptionEn:
          'Select the checkboxes beside every playlist you want, then close the modal.',
        keywords: ['Centang Playlist', 'Simpan Cepat'],
        keywordsEn: ['Select Playlists', 'Quick Save'],
      },
    ],
  },
  {
    id: 'art-koleksi-19',
    category: 'Koleksi & Offline',
    title: 'Mencari Video Tertentu di dalam Riwayat Tontonan yang Panjang',
    titleEn: 'Searching for a Specific Video Inside a Long Watch History',
    summary:
      'Temukan video yang pernah Anda tonton berminggu-minggu lalu tanpa menggulir ratusan daftar secara manual.',
    summaryEn:
      'Find videos you watched weeks ago without manually scrolling through hundreds of entries.',
    steps: [
      {
        step: 1,
        title: 'Buka Halaman Riwayat dan Ketuk Bilah Cari Riwayat',
        titleEn: 'Open History and Tap the Search History Bar',
        description:
          'Masuk ke menu Riwayat lalu ketuk kotak pencarian Telusuri riwayat tontonan di bagian atas.',
        descriptionEn:
          'Go to History and tap Search watch history at the top.',
        keywords: ['Cari Riwayat', 'Filter Tanggal'],
        keywordsEn: ['Search History', 'Date Filter'],
      },
      {
        step: 2,
        title: 'Ketik Kata Kunci Judul Anime atau Nama Kreator',
        titleEn: 'Type Anime Title or Creator Keywords',
        description:
          'Daftar otomatis tersaring menampilkan hanya tontonan terdahulu yang cocok dengan kata kunci Anda.',
        descriptionEn:
          'The list filters dynamically to show matching past videos.',
        keywords: ['Kata Kunci Riwayat', 'Temukan Video'],
        keywordsEn: ['History Keywords', 'Find Video'],
      },
    ],
  },
  {
    id: 'art-koleksi-20',
    category: 'Koleksi & Offline',
    title: 'Membagikan Daftar Putar Publik ke Komunitas dan Media Sosial',
    titleEn: 'Sharing Public Playlists to Communities and Social Media',
    summary:
      'Bagikan kurasi daftar lagu pembuka anime terbaik Anda kepada teman melalui satu tautan playlist yang rapi.',
    summaryEn:
      'Share your curated list of best anime opening themes with friends via a single clean playlist link.',
    steps: [
      {
        step: 1,
        title: 'Pastikan Privasi Playlist Disetel Publik atau Tidak Publik',
        titleEn: 'Set Playlist Privacy to Public or Unlisted',
        description:
          'Buka halaman playlist Anda dan pastikan statusnya bukan Pribadi agar orang lain dapat membukanya.',
        descriptionEn:
          'Open your playlist and verify it is not set to Private so others can view it.',
        keywords: ['Bagikan Playlist', 'Publik'],
        keywordsEn: ['Share Playlist', 'Public'],
      },
      {
        step: 2,
        title: 'Ketuk Tombol Bagikan di Header Playlist',
        titleEn: 'Tap Share in the Playlist Header',
        description:
          'Tekan ikon Bagikan lalu salin tautan atau kirim langsung ke aplikasi perpesanan.',
        descriptionEn:
          'Tap the Share icon and copy the link or send directly to messaging apps.',
        keywords: ['Salin Tautan', 'Kurasi Anime'],
        keywordsEn: ['Copy Link', 'Anime Curation'],
      },
    ],
  },
  {
    id: 'art-koleksi-21',
    category: 'Koleksi & Offline',
    title: 'Menyimpan Playlist Milik Kreator Lain ke Halaman Koleksi Anda',
    titleEn: 'Saving Another Creator’s Playlist to Your Library',
    summary:
      'Ikuti daftar putar kurasi dari saluran lain agar selalu muncul di halaman Playlist Anda setiap kali kreator menambah episode baru.',
    summaryEn:
      'Follow curated playlists from other channels so new episodes appear automatically in your Library.',
    steps: [
      {
        step: 1,
        title: 'Buka Playlist di Halaman Saluran Kreator',
        titleEn: 'Open the Playlist on the Creator’s Channel',
        description:
          'Pilih tab Playlist di halaman saluran mana pun dan buka daftar putar yang diminati.',
        descriptionEn:
          'Select the Playlists tab on any channel page and open the playlist you want.',
        keywords: ['Simpan Playlist Lain', 'Koleksi'],
        keywordsEn: ['Save External Playlist', 'Library'],
      },
      {
        step: 2,
        title: 'Ketuk Ikon Tambah (+) Simpan ke Perpustakaan',
        titleEn: 'Tap Add (+) Save to Library',
        description:
          'Tekan ikon Simpan Playlist agar daftar tersebut muncul permanen di menu Koleksi Anda.',
        descriptionEn:
          'Tap Save Playlist so it remains accessible in your Library menu.',
        keywords: ['Perpustakaan', 'Update Otomatis'],
        keywordsEn: ['Library', 'Auto Update'],
      },
    ],
  },
  {
    id: 'art-koleksi-22',
    category: 'Koleksi & Offline',
    title: 'Mengatasi Proses Unduhan Offline yang Berhenti atau Terjebak di 0%',
    titleEn: 'Fixing Offline Downloads Stuck at 0% or Paused',
    summary:
      'Jika antrean download tidak bergerak meski internet aktif, lakukan penyegaran antrean dan pemeriksaan ruang perangkat.',
    summaryEn:
      'If download queues stall despite an active connection, refresh the queue and check device storage and Wi-Fi settings.',
    steps: [
      {
        step: 1,
        title: 'Periksa Pengaturan Hanya Wi-Fi dan Sisa Memori',
        titleEn: 'Check Wi-Fi Only Settings and Free Storage',
        description:
          'Pastikan sakelar Hanya Wi-Fi tidak menghalangi jika Anda memakai data seluler, serta sisa penyimpanan minimal 500 MB.',
        descriptionEn:
          'Make sure Wi-Fi Only is not blocking cellular downloads and verify at least 500 MB free space.',
        keywords: ['Antrean Macet', 'Download 0%'],
        keywordsEn: ['Stalled Queue', 'Download 0%'],
      },
      {
        step: 2,
        title: 'Jeda lalu Lanjutkan Antrean Download',
        titleEn: 'Pause and Resume the Download Queue',
        description:
          'Ketuk item yang tertahan di Hasil Download, pilih Jeda lalu Lanjutkan, atau Hapus dan mulai unduh ulang.',
        descriptionEn:
          'Tap the stalled item in Downloads, select Pause then Resume, or remove and re-download.',
        keywords: ['Jeda dan Lanjut', 'Unduh Ulang'],
        keywordsEn: ['Pause and Resume', 'Re-download'],
      },
    ],
  },
  {
    id: 'art-koleksi-23',
    category: 'Koleksi & Offline',
    title: 'Menggunakan Kartu Waktu Tonton (Time Watched) untuk Mengukur Aktivitas',
    titleEn: 'Using the Time Watched Card to Track Viewing Activity',
    summary:
      'Lihat statistik durasi total menonton harian dan mingguan Anda langsung dari menu Profil.',
    summaryEn:
      'View daily and weekly total watch duration metrics directly from your Profile menu.',
    steps: [
      {
        step: 1,
        title: 'Buka Menu Waktu Menonton di Tab Profil',
        titleEn: 'Open Time Watched in the Profile Tab',
        description:
          'Masuk ke tab Profil lalu pilih kartu Waktu Menonton.',
        descriptionEn:
          'Open the Profile tab and select Time Watched.',
        keywords: ['Waktu Menonton', 'Statistik Harian'],
        keywordsEn: ['Time Watched', 'Daily Stats'],
      },
      {
        step: 2,
        title: 'Tinjau Grafik 7 Hari Terakhir',
        titleEn: 'Review the Last 7 Days Chart',
        description:
          'Pantau rata-rata menit menonton per hari serta kelola pengingat jeda istirahat dari layar yang sama.',
        descriptionEn:
          'Check your daily average watch minutes and adjust break reminders from the same screen.',
        keywords: ['Grafik Mingguan', 'Kontrol Waktu'],
        keywordsEn: ['Weekly Chart', 'Time Control'],
      },
    ],
  },
  {
    id: 'art-koleksi-24',
    category: 'Koleksi & Offline',
    title: 'Mengimpor Video Lokal dari Hasil Download ke Tontonan Offline Cepat',
    titleEn: 'Accessing Local Downloads Quickly While Completely Offline',
    summary:
      'Akses pintasan menuju halaman Hasil Download bahkan ketika perangkat Anda tidak memiliki koneksi internet sama sekali.',
    summaryEn:
      'Use quick shortcuts to reach your Downloads page even when your device has zero network connectivity.',
    steps: [
      {
        step: 1,
        title: 'Buka Aplikasi KuroTube saat Offline',
        titleEn: 'Open KuroTube While Offline',
        description:
          'Saat tidak ada jaringan, aplikasi menampilkan banner Anda Sedang Offline bersama tombol pintasan ke unduhan.',
        descriptionEn:
          'When disconnected, the app shows an Offline banner with a direct shortcut button to Downloads.',
        keywords: ['Mode Pesawat', 'Pintasan Offline'],
        keywordsEn: ['Airplane Mode', 'Offline Shortcut'],
      },
      {
        step: 2,
        title: 'Ketuk Buka Hasil Download',
        titleEn: 'Tap Open Downloads',
        description:
          'Pilih video tersimpan mana saja untuk langsung memutar dengan kualitas HD dan takarir lokal.',
        descriptionEn:
          'Pick any saved video to play immediately with HD quality and local subtitles.',
        keywords: ['Putar Offline', 'Takarir Lokal'],
        keywordsEn: ['Play Offline', 'Local Subtitles'],
      },
    ],
  },
];
