import type { HelpTopic } from '../helpTopics';

export const securityTopics: HelpTopic[] = [
  {
    id: 'art-keamanan-1',
    category: 'Keamanan & Privasi',
    title: 'Tata Cara Mengaktifkan Verifikasi Dua Langkah (2FA) dengan OTP',
    titleEn: 'How to Enable Two-Step Verification (2FA) with OTP',
    summary:
      'Autentikasi dua langkah melindungi akun KuroTube Anda dari akses tidak sah dengan mewajibkan verifikasi kode OTP setiap kali masuk dari perangkat baru.',
    summaryEn:
      'Two-step verification protects your KuroTube account from unauthorized access by requiring an OTP code whenever signing in from a new device.',
    prerequisites:
      'Memiliki aplikasi autentikator (Google Authenticator / Microsoft Authenticator) atau nomor telepon seluler aktif.',
    prerequisitesEn:
      'An authenticator app (Google Authenticator / Microsoft Authenticator) or an active mobile phone number.',
    steps: [
      {
        step: 1,
        title: 'Akses Menu Privasi & Keamanan',
        titleEn: 'Open Privacy & Security Menu',
        description: 'Buka Pengaturan > Keamanan Akun > Verifikasi 2 Langkah.',
        descriptionEn: 'Go to Settings > Account Security > Two-Step Verification.',
        keywords: ['Pengaturan', 'Keamanan Akun', 'Verifikasi 2 Langkah'],
        keywordsEn: ['Settings', 'Account Security', '2-Step Verification'],
      },
      {
        step: 2,
        title: 'Tautkan Aplikasi Autentikator',
        titleEn: 'Link Your Authenticator App',
        description:
          'Pindai kode QR rahasia atau masukkan kunci teks ke aplikasi autentikator Anda.',
        descriptionEn:
          'Scan the secret QR code or enter the setup key into your authenticator app.',
        keywords: ['Kode QR Rahasia', 'Google Authenticator'],
        keywordsEn: ['Secret QR Code', 'Google Authenticator'],
      },
      {
        step: 3,
        title: 'Verifikasi Kode 6 Digit Pertama',
        titleEn: 'Verify Your First 6-Digit Code',
        description:
          'Masukkan 6 digit angka yang muncul pada aplikasi autentikator untuk mengonfirmasi aktivasi perlindungan akun.',
        descriptionEn:
          'Enter the 6-digit code displayed in your authenticator app to confirm account protection activation.',
        keywords: ['6 Digit OTP', 'Konfirmasi Aktivasi'],
        keywordsEn: ['6-Digit OTP', 'Confirm Activation'],
      },
    ],
    notes:
      'Simpan kode cadangan darurat (Backup Codes) di tempat yang aman jika sewaktu-waktu perangkat Anda hilang.',
    notesEn:
      'Store your emergency Backup Codes in a safe place in case you ever lose access to your device.',
  },
  {
    id: 'art-keamanan-2',
    category: 'Keamanan & Privasi',
    title: 'Pengelolaan Riwayat Tontonan, Pencarian, dan Privasi Playlist',
    titleEn: 'Managing Watch History, Search History, and Playlist Privacy',
    summary:
      'KuroTube memberikan kendali penuh terhadap data riwayat penjelajahan Anda demi melindungi kerahasiaan tontonan anime pribadi.',
    summaryEn:
      'KuroTube gives you complete control over your browsing history data to keep your personal anime watch activity private.',
    steps: [
      {
        step: 1,
        title: 'Masuk ke Pengaturan Riwayat',
        titleEn: 'Open History Settings',
        description:
          'Buka menu Riwayat Tontonan dari profil Anda, lalu ketuk tombol Opsi di pojok kanan atas.',
        descriptionEn:
          'Open Watch History from your profile, then tap the Options button in the top-right corner.',
        keywords: ['Riwayat Tontonan', 'Opsi'],
        keywordsEn: ['Watch History', 'Options'],
      },
      {
        step: 2,
        title: 'Jeda atau Hapus Riwayat',
        titleEn: 'Pause or Clear History',
        description:
          'Pilih Jeda Riwayat Tontonan jika ingin menonton tanpa tersimpan, atau pilih Hapus Seluruh Riwayat untuk mengosongkan log penjelajahan.',
        descriptionEn:
          'Select Pause Watch History to watch without recording entries, or Clear All History to wipe your viewing log.',
        keywords: ['Jeda Riwayat', 'Hapus Seluruh Riwayat'],
        keywordsEn: ['Pause History', 'Clear All History'],
      },
    ],
    notes:
      'Menghapus riwayat tontonan akan mengatur ulang preferensi rekomendasi video di halaman beranda Anda.',
    notesEn:
      'Clearing your watch history resets personalized video recommendations on your Home feed.',
  },
  {
    id: 'art-keamanan-3',
    category: 'Keamanan & Privasi',
    title: 'Pengaturan Izin Akses Perangkat Android (Kamera, Mikrofon, dan Penyimpanan)',
    titleEn: 'Managing Android Device Permissions (Camera, Microphone, and Storage)',
    summary:
      'KuroTube mematuhi prinsip Least Privilege di mana aplikasi hanya meminta izin yang mutlak diperlukan untuk mengoperasikan fitur-fitur tertentu.',
    summaryEn:
      'KuroTube adheres to the Least Privilege principle, requesting only permissions strictly required for specific user features.',
    steps: [
      {
        step: 1,
        title: 'Buka Pengaturan Izin Aplikasi',
        titleEn: 'Open App Permissions Settings',
        description:
          'Masuk ke menu Pengaturan > Izin Akses Aplikasi pada KuroTube, atau buka Pengaturan Sistem Perangkat > Aplikasi > KuroTube > Izin.',
        descriptionEn:
          'Go to Settings > App Permissions inside KuroTube, or open Android System Settings > Apps > KuroTube > Permissions.',
        keywords: ['Izin Akses Aplikasi', 'Pengaturan Sistem'],
        keywordsEn: ['App Permissions', 'System Settings'],
      },
      {
        step: 2,
        title: 'Kelola Izin Kamera dan Mikrofon',
        titleEn: 'Manage Camera and Microphone Access',
        description:
          'Izin Kamera dan Mikrofon hanya dibutuhkan saat Anda merekam video untuk diunggah ke studio kreator atau mengambil gambar foto profil.',
        descriptionEn:
          'Camera and Microphone permissions are only needed when recording uploads in Creator Studio, taking a profile photo, or using Voice Search.',
        keywords: ['Izin Kamera', 'Izin Mikrofon', 'Studio Kreator'],
        keywordsEn: ['Camera Permission', 'Microphone Permission', 'Creator Studio'],
      },
      {
        step: 3,
        title: 'Kelola Izin Media dan Penyimpanan',
        titleEn: 'Manage Media and Storage Access',
        description:
          'Izin Penyimpanan digunakan untuk menyimpan berkas video unduhan offline agar dapat ditonton tanpa sambungan internet.',
        descriptionEn:
          'Storage access is used solely for saving offline downloads and exporting user-requested captures.',
        keywords: ['Izin Penyimpanan', 'Unduhan Offline'],
        keywordsEn: ['Storage Permission', 'Offline Downloads'],
      },
    ],
    notes:
      'Anda dapat mencabut izin kapan saja tanpa mengganggu fungsi utama pemutaran video anime di KuroTube.',
    notesEn:
      'You can revoke optional permissions anytime without affecting core anime video playback in KuroTube.',
  },
  {
    id: 'art-keamanan-4',
    category: 'Keamanan & Privasi',
    title: 'Memantau dan Menghentikan Sesi Login Aktif di Perangkat Lain',
    titleEn: 'Monitoring and Ending Active Login Sessions on Other Devices',
    summary:
      'Periksa daftar seluruh ponsel, tablet, atau browser yang sedang terhubung ke akun Anda serta putus akses perangkat asing seketika.',
    summaryEn:
      'Inspect every phone, tablet, or browser currently signed in to your account and revoke unfamiliar devices immediately.',
    steps: [
      {
        step: 1,
        title: 'Buka Daftar Sesi Aktif di Pengaturan',
        titleEn: 'Open Active Sessions List in Settings',
        description:
          'Masuk ke Pengaturan > Akun & Keamanan dan gulir ke panel Perangkat & Sesi Aktif.',
        descriptionEn:
          'Go to Settings > Account & Security and scroll to the Devices & Active Sessions panel.',
        keywords: ['Sesi Aktif', 'Perangkat Asing'],
        keywordsEn: ['Active Sessions', 'Unfamiliar Device'],
      },
      {
        step: 2,
        title: 'Ketuk Hentikan Sesi pada Perangkat Tidak Dikenal',
        titleEn: 'Tap Sign Out on Any Unrecognized Device',
        description:
          'Pilih ikon Logout/Hapus di samping perangkat yang mencurigakan, lalu segera ganti kata sandi akun Anda.',
        descriptionEn:
          'Tap the Logout/Remove icon next to any suspicious device, then update your account password right away.',
        keywords: ['Hentikan Sesi', 'Ganti Sandi'],
        keywordsEn: ['End Session', 'Change Password'],
      },
    ],
  },
  {
    id: 'art-keamanan-5',
    category: 'Keamanan & Privasi',
    title: 'Menggunakan Kode Cadangan (Backup Codes) 2FA saat Kehilangan Ponsel',
    titleEn: 'Using 2FA Backup Codes If You Lose Your Phone',
    summary:
      'Masuk ke akun Anda meskipun ponsel autentikator hilang atau rusak dengan memakai satu kali kode pemulihan cadangan 8 digit.',
    summaryEn:
      'Sign in to your account even if your authenticator device is lost or broken by entering a single-use 8-digit backup recovery code.',
    steps: [
      {
        step: 1,
        title: 'Pilih Opsi Gunakan Metode Lain di Layar OTP',
        titleEn: 'Select Try Another Way on the OTP Screen',
        description:
          'Saat diminta memasukkan kode 2FA 6 digit, ketuk tautan Gunakan Kode Cadangan Darurat.',
        descriptionEn:
          'When prompted for a 6-digit 2FA code, tap the Use Emergency Backup Code link.',
        keywords: ['Backup Codes', 'OTP Hilang'],
        keywordsEn: ['Backup Codes', 'Lost OTP'],
      },
      {
        step: 2,
        title: 'Masukkan Salah Satu Kode Cadangan yang Disimpan',
        titleEn: 'Enter One of Your Saved Backup Codes',
        description:
          'Ketikkan kode cadangan yang belum pernah dipakai, lalu segera buat set kode baru di Pengaturan Keamanan.',
        descriptionEn:
          'Enter an unused backup code, then generate a fresh set inside Security Settings immediately.',
        keywords: ['Kode Darurat', 'Buat Kode Baru'],
        keywordsEn: ['Emergency Code', 'Generate New Codes'],
      },
    ],
  },
  {
    id: 'art-keamanan-6',
    category: 'Keamanan & Privasi',
    title: 'Mengaktifkan Mode Penyamaran (Incognito Mode) saat Menonton',
    titleEn: 'Turning On Incognito Mode While Watching',
    summary:
      'Jelajahi dan tonton video tanpa meninggalkan jejak pada riwayat tontonan, riwayat pencarian, maupun algoritma rekomendasi Anda.',
    summaryEn:
      'Browse and watch videos without leaving traces in your watch history, search history, or recommendation profile.',
    steps: [
      {
        step: 1,
        title: 'Buka Menu Akun atau Tab Profil',
        titleEn: 'Open Account Menu or Profile Tab',
        description:
          'Ketuk avatar profil Anda lalu pilih Aktifkan Mode Penyamaran.',
        descriptionEn:
          'Tap your profile avatar and select Turn On Incognito Mode.',
        keywords: ['Incognito Mode', 'Mode Penyamaran'],
        keywordsEn: ['Incognito Mode', 'Private Browsing'],
      },
      {
        step: 2,
        title: 'Keluar dari Mode Penyamaran Setelah Selesai',
        titleEn: 'Turn Off Incognito Mode When Done',
        description:
          'Ikon topi penyamaran muncul di bar atas selama mode aktif. Ketuk kembali untuk mengakhiri sesi privat.',
        descriptionEn:
          'The incognito hat icon stays visible in the top bar while active. Tap it anytime to end the private session.',
        keywords: ['Tanpa Jejak', 'Sesi Privat'],
        keywordsEn: ['No History Trace', 'Private Session'],
      },
    ],
  },
  {
    id: 'art-keamanan-7',
    category: 'Keamanan & Privasi',
    title: 'Mengatur Privasi Daftar Langganan, Video Disukai, dan Playlist Tersimpan',
    titleEn: 'Setting Privacy for Subscriptions, Liked Videos, and Saved Playlists',
    summary:
      'Sembunyikan daftar saluran yang Anda ikuti dan playlist favorit agar hanya Anda sendiri yang dapat melihatnya.',
    summaryEn:
      'Hide your subscribed channels and favorite playlists so only you can view them.',
    steps: [
      {
        step: 1,
        title: 'Buka Tab Privasi & Data di Pengaturan',
        titleEn: 'Open Privacy & Data in Settings',
        description:
          'Masuk ke Pengaturan > Privasi & Data dan temukan sakelar Visibilitas Publik.',
        descriptionEn:
          'Go to Settings > Privacy & Data and find the Public Visibility toggles.',
        keywords: ['Privasi Langganan', 'Playlist Privat'],
        keywordsEn: ['Subscription Privacy', 'Private Playlists'],
      },
      {
        step: 2,
        title: 'Aktifkan Sakelar Rahasiakan Daftar Saya',
        titleEn: 'Enable Keep My Lists Private Toggles',
        description:
          'Nyalakan Jadikan Semua Langganan Saya Pribadi, Video Disukai Pribadi, dan Playlist Tersimpan Pribadi.',
        descriptionEn:
          'Toggle on Keep all my subscriptions private, Keep liked videos private, and Keep saved playlists private.',
        keywords: ['Sakelar Privasi', 'Sembunyikan Daftar'],
        keywordsEn: ['Privacy Toggles', 'Hide Lists'],
      },
    ],
  },
  {
    id: 'art-keamanan-8',
    category: 'Keamanan & Privasi',
    title: 'Mengaktifkan Mode Terbatas (Restricted Mode) untuk Menonton Bersama Keluarga',
    titleEn: 'Enabling Restricted Mode for Family Viewing',
    summary:
      'Saring konten bertema dewasa, kekerasan ekstrem, dan komentar sensitif saat perangkat digunakan oleh anak-anak atau di ruang keluarga.',
    summaryEn:
      'Filter out mature themes, intense violence, and sensitive comments when sharing your device with kids or family.',
    steps: [
      {
        step: 1,
        title: 'Masuk ke Pengaturan > Privasi & Data',
        titleEn: 'Go to Settings > Privacy & Data',
        description:
          'Buka Pengaturan dan cari opsi Mode Terbatas (Restricted Mode).',
        descriptionEn:
          'Open Settings and look for the Restricted Mode option.',
        keywords: ['Restricted Mode', 'Ramah Keluarga'],
        keywordsEn: ['Restricted Mode', 'Family Safe'],
      },
      {
        step: 2,
        title: 'Nyalakan Mode Terbatas dan Kunci dengan PIN',
        titleEn: 'Turn On Restricted Mode and Lock with PIN',
        description:
          'Aktifkan sakelar Mode Terbatas. Anda dapat mengunci pengaturan ini di perangkat sehingga tidak mudah dimatikan.',
        descriptionEn:
          'Turn on the Restricted Mode switch. You can also lock this setting on the device so it cannot be casually disabled.',
        keywords: ['Filter Konten', 'Kunci PIN'],
        keywordsEn: ['Content Filter', 'PIN Lock'],
      },
    ],
  },
  {
    id: 'art-keamanan-9',
    category: 'Keamanan & Privasi',
    title: 'Mengelola Izin Mikrofon Khusus untuk Pencarian Suara (Voice Search)',
    titleEn: 'Managing Microphone Permission Exclusively for Voice Search',
    summary:
      'KuroTube hanya mengaktifkan mikrofon saat Anda menekan ikon mic pencarian suara dan tidak pernah merekam suara di latar belakang.',
    summaryEn:
      'KuroTube activates the microphone only when you press the Voice Search mic button and never records audio in the background.',
    steps: [
      {
        step: 1,
        title: 'Berikan Izin Mikrofon saat Diminta Dialog Sistem',
        titleEn: 'Grant Microphone Permission When Prompted',
        description:
          'Saat pertama kali mengetuk ikon mikrofon di bilah pencarian, pilih Saat Aplikasi Digunakan pada dialog izin Android.',
        descriptionEn:
          'The first time you tap the mic icon in the search bar, choose "While using the app" on the Android permission prompt.',
        keywords: ['Izin Mikrofon', 'Voice Search'],
        keywordsEn: ['Microphone Permission', 'Voice Search'],
      },
      {
        step: 2,
        title: 'Tinjau atau Cabut Izin Kapan Saja',
        titleEn: 'Review or Revoke Permission Anytime',
        description:
          'Jika sebelumnya ditolak, ketuk Buka Pengaturan Aplikasi di dialog peringatan atau lewat Pengaturan > Privasi.',
        descriptionEn:
          'If previously denied, tap Open App Settings in the prompt or go through Settings > Privacy.',
        keywords: ['Cabut Izin', 'Android Permission'],
        keywordsEn: ['Revoke Permission', 'Android Permission'],
      },
    ],
  },
  {
    id: 'art-keamanan-10',
    category: 'Keamanan & Privasi',
    title: 'Menggunakan Android Photo Picker Tanpa Izin Akses Penyimpanan Luas',
    titleEn: 'Using Android Photo Picker Without Broad Storage Permissions',
    summary:
      'Saat memilih avatar profil atau lampiran screenshot, KuroTube memakai pemilih foto aman bawaan Android sehingga aplikasi hanya mengakses gambar yang Anda pilih.',
    summaryEn:
      'When picking profile avatars or screenshot attachments, KuroTube uses Android\'s built-in Photo Picker so the app only accesses the image you select.',
    steps: [
      {
        step: 1,
        title: 'Ketuk Area Unggah Gambar di Profil atau Pusat Bantuan',
        titleEn: 'Tap Image Upload in Profile or Help Center',
        description:
          'Ketuk avatar profil saat mengedit profil atau kotak unggah screenshot laporan.',
        descriptionEn:
          'Tap your profile avatar while editing or the screenshot upload box in a support ticket.',
        keywords: ['Photo Picker', 'Privasi Media'],
        keywordsEn: ['Photo Picker', 'Media Privacy'],
      },
      {
        step: 2,
        title: 'Pilih Satu Gambar dari Pemilih Sistem Android',
        titleEn: 'Select an Image from Android System Picker',
        description:
          'Hanya foto yang Anda ketuk yang dibagikan ke aplikasi tanpa membuka akses seluruh folder galeri.',
        descriptionEn:
          'Only the chosen photo is shared with the app without granting access to your entire gallery.',
        keywords: ['Least Privilege', 'Keamanan Galeri'],
        keywordsEn: ['Least Privilege', 'Gallery Security'],
      },
    ],
  },
  {
    id: 'art-keamanan-11',
    category: 'Keamanan & Privasi',
    title: 'Menangani Peringatan Login dari Lokasi atau Perangkat Tidak Dikenal',
    titleEn: 'Handling Sign-In Alerts from Unknown Locations or Devices',
    summary:
      'Langkah darurat yang harus segera dilakukan ketika Anda menerima email peringatan masuk dari perangkat baru yang bukan milik Anda.',
    summaryEn:
      'Emergency steps to take right away if you receive a security alert about a sign-in from a device you don\'t recognize.',
    steps: [
      {
        step: 1,
        title: 'Pilih Bukan Saya pada Email Peringatan Keamanan',
        titleEn: 'Click Not Me in the Security Alert Email',
        description:
          'Buka notifikasi keamanan KuroTeam Security dan tekan tombol Amankan Akun Saya.',
        descriptionEn:
          'Open the KuroTeam Security alert email and tap Secure My Account.',
        keywords: ['Login Mencurigakan', 'Amankan Akun'],
        keywordsEn: ['Suspicious Login', 'Secure Account'],
      },
      {
        step: 2,
        title: 'Putus Semua Sesi, Ganti Sandi, dan Cek 2FA',
        titleEn: 'Revoke All Sessions, Change Password, and Verify 2FA',
        description:
          'Ubah kata sandi dengan kombinasi baru, hentikan seluruh sesi aktif di Pengaturan, dan periksa aplikasi autentikator.',
        descriptionEn:
          'Set a new password, end all active device sessions in Settings, and review your authenticator setup.',
        keywords: ['Putus Sesi', 'Cek 2FA'],
        keywordsEn: ['Revoke Sessions', 'Verify 2FA'],
      },
    ],
  },
  {
    id: 'art-keamanan-12',
    category: 'Keamanan & Privasi',
    title: 'Melaporkan Saluran Tiruan (Impersonation) atau Pencurian Identitas Kreator',
    titleEn: 'Reporting Channel Impersonation or Creator Identity Theft',
    summary:
      'Laporkan akun palsu yang menyamar menggunakan nama, foto, dan karya saluran Anda untuk menipu penonton.',
    summaryEn:
      'Report fake accounts pretending to use your channel name, avatar, and uploads to mislead viewers.',
    steps: [
      {
        step: 1,
        title: 'Buka Halaman Saluran Peniru dan Ketuk Tiga Titik',
        titleEn: 'Open the Impersonator Channel and Tap Three Dots',
        description:
          'Masuk ke profil saluran tiruan lalu pilih Laporkan Pengguna.',
        descriptionEn:
          'Navigate to the impersonator\'s channel profile and choose Report User.',
        keywords: ['Impersonation', 'Akun Palsu'],
        keywordsEn: ['Impersonation', 'Fake Account'],
      },
      {
        step: 2,
        title: 'Pilih Alasan Peniruan Identitas dan Sertakan Tautan Asli',
        titleEn: 'Choose Impersonation and Include Original Channel URL',
        description:
          'Lampirkan URL saluran resmi Anda agar tim moderasi dapat memverifikasi kepemilikan dan menindak akun palsu.',
        descriptionEn:
          'Include your official channel URL so moderators can verify ownership and act against the fake account.',
        keywords: ['Verifikasi Asli', 'Laporan Peniruan'],
        keywordsEn: ['Verify Ownership', 'Impersonation Report'],
      },
    ],
  },
  {
    id: 'art-keamanan-13',
    category: 'Keamanan & Privasi',
    title: 'Mengajukan Penghapusan Video atas Pelanggaran Privasi atau Doxxing',
    titleEn: 'Requesting Video Removal for Privacy Violations or Doxxing',
    summary:
      'Jika video seseorang menampilkan informasi pribadi sensitif Anda tanpa izin (alamat rumah, nomor telepon, atau wajah), ajukan penghapusan privasi.',
    summaryEn:
      'If someone\'s video exposes your sensitive personal details without consent (home address, phone number, or face), file a privacy removal request.',
    steps: [
      {
        step: 1,
        title: 'Catat URL Video dan Stempel Waktu Pelanggaran',
        titleEn: 'Note Video URL and Violation Timestamps',
        description:
          'Salin tautan video serta detik pasti di mana informasi pribadi Anda muncul.',
        descriptionEn:
          'Copy the video link and the exact timestamp range where your private information appears.',
        keywords: ['Anti-Doxxing', 'Pelanggaran Privasi'],
        keywordsEn: ['Anti-Doxxing', 'Privacy Violation'],
      },
      {
        step: 2,
        title: 'Kirim Keluhan Privasi Melalui Pusat Bantuan',
        titleEn: 'Submit Privacy Complaint via Help Center',
        description:
          'Pilih kategori Keamanan & Privasi pada formulir Hubungi Kami dan jelaskan bagian yang wajib diburamkan atau dihapus.',
        descriptionEn:
          'Select Security & Privacy in the Contact Us form and specify which segments must be blurred or removed.',
        keywords: ['Hapus Informasi Pribadi', 'Keluhan Privasi'],
        keywordsEn: ['Remove Personal Info', 'Privacy Complaint'],
      },
    ],
  },
  {
    id: 'art-keamanan-14',
    category: 'Keamanan & Privasi',
    title: 'Memverifikasi Keaslian Email Resmi dari KuroTeam Security',
    titleEn: 'Verifying Authentic Official Emails from KuroTeam Security',
    summary:
      'Pastikan pesan email reset kata sandi atau pemberitahuan akun benar-benar berasal dari domain resmi KuroTube sebelum mengeklik tautan.',
    summaryEn:
      'Confirm that password reset messages or account notices truly originate from KuroTube\'s official domain before clicking any link.',
    steps: [
      {
        step: 1,
        title: 'Periksa Alamat Pengirim Lengkap dan Sertifikat SPF/DKIM',
        titleEn: 'Check Full Sender Address and SPF/DKIM Verification',
        description:
          'Email resmi KuroTube selalu dikirim dari domain terverifikasi resmi dan tidak pernah meminta kata sandi Anda.',
        descriptionEn:
          'Official KuroTube emails are always sent from verified domains and will never ask for your password.',
        keywords: ['Keaslian Email', 'Domain Resmi'],
        keywordsEn: ['Email Authenticity', 'Official Domain'],
      },
      {
        step: 2,
        title: 'Gunakan Dev Mailbox atau Pusat Keamanan Jika Ragu',
        titleEn: 'Check In-App Security Center When Unsure',
        description:
          'Hindari mengeklik tautan mencurigakan; buka langsung halaman Pengaturan di aplikasi untuk memeriksa status akun.',
        descriptionEn:
          'Avoid clicking suspicious links; open Settings directly inside the app to verify account status.',
        keywords: ['Anti-Phishing', 'Status Akun'],
        keywordsEn: ['Anti-Phishing', 'Account Status'],
      },
    ],
  },
  {
    id: 'art-keamanan-15',
    category: 'Keamanan & Privasi',
    title: 'Mengatur Preferensi Izin Lokasi Regional (Opsional)',
    titleEn: 'Managing Optional Regional Location Preferences',
    summary:
      'Izin lokasi bersifat opsional dan hanya dipakai bila Anda mengaktifkan penemuan konten tren regional dan metode pembayaran lokal.',
    summaryEn:
      'Location permission is strictly optional and only used if you enable regional trend discovery and localized payment methods.',
    steps: [
      {
        step: 1,
        title: 'Tinjau Permintaan Lokasi di Pengaturan Izin',
        titleEn: 'Review Location Request in Permission Settings',
        description:
          'Masuk ke Pengaturan > Privasi & Data > Izin Akses Aplikasi dan periksa status Lokasi.',
        descriptionEn:
          'Go to Settings > Privacy & Data > App Permissions and inspect Location status.',
        keywords: ['Izin Lokasi', 'Tren Regional'],
        keywordsEn: ['Location Permission', 'Regional Trends'],
      },
      {
        step: 2,
        title: 'Pilih Wilayah Konten Secara Manual Tanpa GPS',
        titleEn: 'Select Content Region Manually Without GPS',
        description:
          'Anda tetap dapat memilih negara tren konten secara manual di Pengaturan tanpa memberikan akses lokasi GPS perangkat.',
        descriptionEn:
          'You can always select your content region manually in Settings without granting device GPS access.',
        keywords: ['Wilayah Manual', 'Tanpa GPS'],
        keywordsEn: ['Manual Region', 'No GPS Needed'],
      },
    ],
  },
  {
    id: 'art-keamanan-16',
    category: 'Keamanan & Privasi',
    title: 'Mengelola Penyimpanan Lokal (LocalStorage & IndexedDB) di Perangkat',
    titleEn: 'Managing Local Device Storage (LocalStorage & IndexedDB)',
    summary:
      'Pelajari jenis data yang disimpan secara lokal di perangkat Anda serta bagaimana cara menghapusnya demi privasi penuh.',
    summaryEn:
      'Learn what data is stored locally on your device and how to clear it anytime for complete privacy.',
    steps: [
      {
        step: 1,
        title: 'Pahami Data yang Disimpan Lokal',
        titleEn: 'Understand What Data Is Stored Locally',
        description:
          'Data lokal mencakup preferensi tema, posisi terakhir pemutaran, serta cache profil agar aplikasi terbuka cepat saat offline.',
        descriptionEn:
          'Local storage holds theme preferences, playback resume timestamps, and profile caches so the app opens fast offline.',
        keywords: ['IndexedDB', 'Data Lokal'],
        keywordsEn: ['IndexedDB', 'Local Data'],
      },
      {
        step: 2,
        title: 'Hapus Data Penjelajahan Lokal di Pengaturan',
        titleEn: 'Clear Local Browsing Data in Settings',
        description:
          'Buka Pengaturan > Penyimpanan & Data lalu pilih Bersihkan Data Lokal untuk mereset penyimpanan sesi browser/WebView.',
        descriptionEn:
          'Open Settings > Storage & Data and choose Clear Local Data to reset WebView/browser session storage.',
        keywords: ['Bersihkan Data', 'WebView'],
        keywordsEn: ['Clear Data', 'WebView'],
      },
    ],
  },
  {
    id: 'art-keamanan-17',
    category: 'Keamanan & Privasi',
    title: 'Melindungi Anak dengan Pengawasan Orang Tua (Parental Controls)',
    titleEn: 'Protecting Kids with Parental Controls',
    summary:
      'Kombinasikan Mode Terbatas, jeda riwayat, dan penguncian PIN agar pengalaman anak menonton konten animasi ramah anak tetap aman.',
    summaryEn:
      'Combine Restricted Mode, history pause, and PIN locks to keep kid-friendly anime viewing safe.',
    steps: [
      {
        step: 1,
        title: 'Aktifkan Mode Terbatas dan Kunci di Perangkat',
        titleEn: 'Enable Restricted Mode and Device Lock',
        description:
          'Masuk ke Pengaturan > Privasi & Data, aktifkan Mode Terbatas, dan pasang kunci verifikasi perangkat.',
        descriptionEn:
          'Go to Settings > Privacy & Data, enable Restricted Mode, and lock it with device verification.',
        keywords: ['Parental Control', 'Ramah Anak'],
        keywordsEn: ['Parental Control', 'Kid Friendly'],
      },
      {
        step: 2,
        title: 'Nonaktifkan Autoplay dan Batasi Durasi Harian',
        titleEn: 'Disable Autoplay and Set Daily Screen Limits',
        description:
          'Matikan Autoplay serta atur Pengingat Jeda Istirahat tiap 30 menit untuk mengontrol waktu layar anak.',
        descriptionEn:
          'Turn off Autoplay and set a Break Reminder every 30 minutes to manage daily screen time.',
        keywords: ['Waktu Layar', 'Batas Harian'],
        keywordsEn: ['Screen Time', 'Daily Limit'],
      },
    ],
  },
  {
    id: 'art-keamanan-18',
    category: 'Keamanan & Privasi',
    title: 'Menonaktifkan Iklan yang Dipersonalisasi Berdasarkan Riwayat Tontonan',
    titleEn: 'Disabling Personalized Ads Based on Watch History',
    summary:
      'Atur preferensi privasi agar rekomendasi promosi tidak menggunakan riwayat pencarian atau kategori tontonan pribadi Anda.',
    summaryEn:
      'Configure your privacy settings so promotional recommendations never rely on your personal search or watch history.',
    steps: [
      {
        step: 1,
        title: 'Buka Pengaturan > Privasi & Data',
        titleEn: 'Open Settings > Privacy & Data',
        description:
          'Gulir ke bagian Personalisasi & Analitik di halaman Privasi & Data.',
        descriptionEn:
          'Scroll to the Personalization & Analytics section on the Privacy & Data page.',
        keywords: ['Personalisasi Iklan', 'Privasi Data'],
        keywordsEn: ['Ad Personalization', 'Data Privacy'],
      },
      {
        step: 2,
        title: 'Matikan Sakelar Personalisasi Promosi',
        titleEn: 'Turn Off Promotional Personalization',
        description:
          'Geser sakelar ke posisi Nonaktif untuk menampilkan promosi umum tanpa pelacakan minat.',
        descriptionEn:
          'Toggle the switch Off to receive only generic promotions with zero interest tracking.',
        keywords: ['Nonaktifkan Pelacakan', 'Privasi'],
        keywordsEn: ['Disable Tracking', 'Privacy'],
      },
    ],
  },
  {
    id: 'art-keamanan-19',
    category: 'Keamanan & Privasi',
    title: 'Menilai Keamanan Tautan Eksternal di Deskripsi Video Kreator',
    titleEn: 'Evaluating Safety of External Links in Creator Video Descriptions',
    summary:
      'KuroTube memberi halaman peringatan perantara saat Anda mengeklik tautan eksternal berisiko dari deskripsi atau komentar.',
    summaryEn:
      'KuroTube shows an interstitial warning screen whenever you tap potentially risky external links in descriptions or comments.',
    steps: [
      {
        step: 1,
        title: 'Periksa Domain Tujuan di Layar Konfirmasi Tautan',
        titleEn: 'Inspect Target Domain on the Link Confirmation Screen',
        description:
          'Saat mengeklik URL eksternal, baca nama domain lengkap yang ditampilkan oleh dialog pengalihan KuroTube.',
        descriptionEn:
          'When tapping an external URL, check the full destination domain shown in KuroTube\'s redirect prompt.',
        keywords: ['Tautan Eksternal', 'Dialog Peringatan'],
        keywordsEn: ['External Link', 'Warning Dialog'],
      },
      {
        step: 2,
        title: 'Batalkan Jika Domain Terlihat Asing atau Menyerupai Situs Resmi',
        titleEn: 'Cancel If the Domain Looks Unfamiliar or Mimics Official Sites',
        description:
          'Tekan Kembali ke KuroTube apabila alamat tujuan memakai ejaan aneh atau ekstensi domain mencurigakan.',
        descriptionEn:
          'Tap Return to KuroTube if the destination uses lookalike spelling or a suspicious domain extension.',
        keywords: ['Cegah Malware', 'URL Palsu'],
        keywordsEn: ['Prevent Malware', 'Spoofed URL'],
      },
    ],
  },
  {
    id: 'art-keamanan-20',
    category: 'Keamanan & Privasi',
    title: 'Meninjau Log Aktivitas Keamanan Akun dalam 30 Hari Terakhir',
    titleEn: 'Reviewing Account Security Activity Logs for the Last 30 Days',
    summary:
      'Pantau riwayat perubahan kata sandi, tautan email, serta aktivitas login sensitif selama satu bulan terakhir.',
    summaryEn:
      'Audit password changes, email link updates, and sensitive sign-in events over the past month.',
    steps: [
      {
        step: 1,
        title: 'Masuk ke Pengaturan > Akun & Keamanan',
        titleEn: 'Go to Settings > Account & Security',
        description:
          'Buka bagian Aktivitas Keamanan Terbaru di tab Akun & Keamanan.',
        descriptionEn:
          'Open Recent Security Activity under the Account & Security tab.',
        keywords: ['Log Keamanan', 'Audit Akun'],
        keywordsEn: ['Security Log', 'Account Audit'],
      },
      {
        step: 2,
        title: 'Periksa Waktu, Jenis Perangkat, dan Tindakan',
        titleEn: 'Check Timestamp, Device Type, and Action',
        description:
          'Verifikasi bahwa setiap peristiwa keamanan cocok dengan aktivitas Anda sendiri.',
        descriptionEn:
          'Verify that every logged security event matches your own actions.',
        keywords: ['Peristiwa Keamanan', 'Riwayat Login'],
        keywordsEn: ['Security Events', 'Login History'],
      },
    ],
  },
  {
    id: 'art-keamanan-21',
    category: 'Keamanan & Privasi',
    title: 'Mengajukan Pemberitahuan Penghapusan Hak Cipta Resmi (DMCA Takedown)',
    titleEn: 'Submitting an Official Copyright Removal Notice (DMCA Takedown)',
    summary:
      'Pemilik hak cipta resmi dapat mengajukan permintaan penghapusan apabila karya video aslinya diunggah ulang secara utuh tanpa izin.',
    summaryEn:
      'Rights holders can submit a formal takedown notice if their original video work was re-uploaded in full without authorization.',
    steps: [
      {
        step: 1,
        title: 'Siapkan Bukti Kepemilikan Karya Asli',
        titleEn: 'Prepare Proof of Original Ownership',
        description:
          'Catat URL video asli milik Anda serta URL unggahan ulang yang melanggar beserta dokumen hak cipta.',
        descriptionEn:
          'Record your original video URL, the infringing re-upload URL, and supporting copyright documentation.',
        keywords: ['DMCA Takedown', 'Hak Cipta'],
        keywordsEn: ['DMCA Takedown', 'Copyright'],
      },
      {
        step: 2,
        title: 'Kirimkan Formulir Pelanggaran Hak Cipta',
        titleEn: 'Submit the Copyright Infringement Form',
        description:
          'Gunakan opsi Laporkan pada video terkait > Melanggar Hak Saya > Masalah Hak Cipta untuk ditindak tim legal.',
        descriptionEn:
          'Use Report on the video > Infringes My Rights > Copyright Issue so our legal team can review it.',
        keywords: ['Tim Legal', 'Unggah Ulang'],
        keywordsEn: ['Legal Team', 'Re-upload'],
      },
    ],
  },
  {
    id: 'art-keamanan-22',
    category: 'Keamanan & Privasi',
    title: 'Melindungi Akun Kreator dari Pengambilalihan (Account Hijacking)',
    titleEn: 'Protecting Creator Accounts Against Hijacking',
    summary:
      'Ikuti daftar periksa keamanan tingkat lanjut bagi saluran yang memiliki jumlah pelanggan besar dan saldo KuroCoin.',
    summaryEn:
      'Follow this advanced security checklist for channels with large subscriber bases and active KuroCoin balances.',
    steps: [
      {
        step: 1,
        title: 'Wajibkan 2FA Berbasis Aplikasi Autentikator, Bukan SMS',
        titleEn: 'Require App-Based 2FA Instead of SMS',
        description:
          'Aplikasi autentikator jauh lebih kebal terhadap serangan pertukaran SIM (SIM swapping) dibandingkan OTP SMS.',
        descriptionEn:
          'Authenticator apps are far more resilient against SIM-swapping attacks than SMS OTP.',
        keywords: ['Anti-Hijacking', 'Autentikator'],
        keywordsEn: ['Anti-Hijacking', 'Authenticator App'],
      },
      {
        step: 2,
        title: 'Gunakan Email Khusus Terpisah untuk Pengelolaan Studio',
        titleEn: 'Use a Separate Dedicated Email for Studio Management',
        description:
          'Jangan cantumkan alamat email login utama sebagai email kontak bisnis publik di deskripsi saluran.',
        descriptionEn:
          'Never list your primary sign-in email as your public business inquiry email on your channel page.',
        keywords: ['Email Bisnis', 'Keamanan Kreator'],
        keywordsEn: ['Business Email', 'Creator Security'],
      },
    ],
  },
  {
    id: 'art-keamanan-23',
    category: 'Keamanan & Privasi',
    title: 'Menghapus Riwayat Pencarian Secara Otomatis dan Manual',
    titleEn: 'Clearing Search History Automatically and Manually',
    summary:
      'Bersihkan saran riwayat kata kunci yang pernah Anda ketikkan di bilah pencarian KuroTube.',
    summaryEn:
      'Remove past keyword suggestions you typed into the KuroTube search bar.',
    steps: [
      {
        step: 1,
        title: 'Ketuk Bilah Pencarian untuk Melihat Riwayat Terakhir',
        titleEn: 'Tap the Search Bar to View Recent Queries',
        description:
          'Ketuk kotak Cari di atas layar lalu tekan dan tahan salah satu kata kunci riwayat untuk menghapusnya satuan.',
        descriptionEn:
          'Tap the Search box at the top of the screen and long-press any recent keyword to remove it individually.',
        keywords: ['Riwayat Pencarian', 'Hapus Kata Kunci'],
        keywordsEn: ['Search History', 'Remove Keyword'],
      },
      {
        step: 2,
        title: 'Hapus Seluruh Riwayat Pencarian di Pengaturan',
        titleEn: 'Clear All Search History in Settings',
        description:
          'Buka Pengaturan > Privasi & Data dan tekan Hapus Riwayat Pencarian untuk membersihkan seluruh log seketika.',
        descriptionEn:
          'Go to Settings > Privacy & Data and tap Clear Search History to wipe the entire log instantly.',
        keywords: ['Bersihkan Pencarian', 'Log Pencarian'],
        keywordsEn: ['Clear Search', 'Search Log'],
      },
    ],
  },
  {
    id: 'art-keamanan-24',
    category: 'Keamanan & Privasi',
    title: 'Memahami Enkripsi Data dan Keamanan Koneksi Aplikasi KuroTube',
    titleEn: 'Understanding Data Encryption and Connection Security in KuroTube',
    summary:
      'Seluruh komunikasi data autentikasi, transaksi KuroCoin, dan pesan dukungan dienkripsi menggunakan protokol TLS modern.',
    summaryEn:
      'All authentication traffic, KuroCoin transactions, and support messages are encrypted using modern TLS protocols.',
    steps: [
      {
        step: 1,
        title: 'Enkripsi End-to-End Sesi Login & Pembayaran',
        titleEn: 'Encrypted Login & Payment Sessions',
        description:
          'Kredensial kata sandi tidak pernah disimpan dalam teks biasa dan seluruh pertukaran token berjalan lewat jalur terenkripsi.',
        descriptionEn:
          'Password credentials are never stored in plain text and all token exchanges occur over encrypted channels.',
        keywords: ['Enkripsi TLS', 'Hash Kata Sandi'],
        keywordsEn: ['TLS Encryption', 'Password Hashing'],
      },
      {
        step: 2,
        title: 'Jaga Versi Aplikasi Tetap Terbaru',
        titleEn: 'Keep Your App Version Up to Date',
        description:
          'Selalu perbarui KuroTube ke versi terbaru untuk memperoleh pembaruan sertifikat keamanan dan patch sistem.',
        descriptionEn:
          'Keep KuroTube updated to receive the latest security certificate renewals and system patches.',
        keywords: ['Patch Keamanan', 'Versi Terbaru'],
        keywordsEn: ['Security Patch', 'Latest Version'],
      },
    ],
  },
  {
    id: 'art-keamanan-25',
    category: 'Keamanan & Privasi',
    title: 'Mengelola Notifikasi Aplikasi Android dan Saluran Peringatan Sistem',
    titleEn: 'Managing Android App Notifications and System Alert Channels',
    summary:
      'Atur izin POST_NOTIFICATIONS di Android 13 ke atas agar Anda hanya menerima kategori notifikasi yang benar-benar penting.',
    summaryEn:
      'Configure POST_NOTIFICATIONS on Android 13+ so you only receive the notification channels that matter to you.',
    steps: [
      {
        step: 1,
        title: 'Buka Pengaturan Notifikasi Sistem Android untuk KuroTube',
        titleEn: 'Open Android Notification Settings for KuroTube',
        description:
          'Masuk ke Pengaturan Perangkat > Aplikasi > KuroTube > Notifikasi.',
        descriptionEn:
          'Open Device Settings > Apps > KuroTube > Notifications.',
        keywords: ['Notifikasi Android', 'Saluran Notifikasi'],
        keywordsEn: ['Android Notifications', 'Notification Channels'],
      },
      {
        step: 2,
        title: 'Matikan Saluran yang Tidak Diperlukan',
        titleEn: 'Turn Off Unneeded Channels',
        description:
          'Pilih kategori seperti Unggahan Langganan, Balasan Komentar, atau Info Keamanan secara terpisah.',
        descriptionEn:
          'Toggle channels such as Subscription Uploads, Comment Replies, or Security Alerts independently.',
        keywords: ['Kategori Notifikasi', 'Android 13+'],
        keywordsEn: ['Notification Categories', 'Android 13+'],
      },
    ],
  },
  {
    id: 'art-keamanan-26',
    category: 'Keamanan & Privasi',
    title: 'Melaporkan Kerentanan Keamanan Teknis (Responsible Disclosure)',
    titleEn: 'Reporting Technical Security Vulnerabilities (Responsible Disclosure)',
    summary:
      'Peneliti keamanan atau pengguna yang menemukan celah privasi atau bug keamanan dapat melaporkannya secara bertanggung jawab ke KuroTeam.',
    summaryEn:
      'Security researchers or users who discover a privacy gap or security bug can report it responsibly to KuroTeam.',
    steps: [
      {
        step: 1,
        title: 'Dokumentasikan Langkah Reproduksi Secara Aman',
        titleEn: 'Document Reproduction Steps Safely',
        description:
          'Catat temuan teknis tanpa mengakses atau merusak data pengguna lain maupun melakukan pengujian beban agresif.',
        descriptionEn:
          'Record technical findings without accessing or altering other users\' data or running aggressive load tests.',
        keywords: ['Bug Bounty', 'Celah Keamanan'],
        keywordsEn: ['Bug Bounty', 'Security Vulnerability'],
      },
      {
        step: 2,
        title: 'Kirim Laporan Melalui Kategori Keamanan & Privasi',
        titleEn: 'Submit Report Under Security & Privacy',
        description:
          'Kirimkan rincian laporan lewat Pusat Bantuan > Hubungi Kami agar tim keamanan segera menindaklanjuti.',
        descriptionEn:
          'Send full details via Help Center > Contact Us so our security team can investigate promptly.',
        keywords: ['Tim Keamanan', 'Responsible Disclosure'],
        keywordsEn: ['Security Team', 'Responsible Disclosure'],
      },
    ],
  },
];
