import type { HelpTopic } from '../helpTopics';

export const accountTopics: HelpTopic[] = [
  {
    id: 'art-akun-1',
    category: 'Akun & Profil',
    title: 'Tata Cara Pendaftaran Akun Baru dan Autentikasi Pengguna di KuroTube',
    titleEn: 'How to Register a New Account and Authenticate on KuroTube',
    summary:
      'Layanan KuroTube menyediakan akses penjelajahan yang fleksibel bagi pengguna baru. Pengguna dapat memilih untuk mendaftar akun resmi menggunakan integrasi akun Google yang terverifikasi, atau menjelajahi seluruh konten secara instan melalui Mode Tamu tanpa keharusan melakukan pendaftaran di awal.',
    summaryEn:
      'KuroTube offers flexible onboarding for new viewers. You can register an official account using verified Google sign-in integration or browse content immediately via Guest Mode without registering up front.',
    prerequisites:
      'Perangkat terhubung dengan koneksi internet aktif dan memiliki akun Google aktif jika ingin menyinkronkan data antar-perangkat.',
    prerequisitesEn:
      'An active internet connection and an active Google account if you want to sync data across devices.',
    steps: [
      {
        step: 1,
        title: 'Buka Menu Navigasi Pengguna',
        titleEn: 'Open the User Navigation Menu',
        description:
          'Pada halaman utama aplikasi KuroTube, ketuk ikon Profil Pengguna di pojok kanan atas atau usap layar dari kiri ke kanan untuk membuka bilah laci navigasi (Drawer Menu).',
        descriptionEn:
          'On the KuroTube home page, tap the User Profile icon in the top-right corner or swipe from the left edge to open the navigation drawer.',
        keywords: ['Profil Pengguna', 'Drawer Menu', 'KuroTube'],
        keywordsEn: ['User Profile', 'Drawer Menu', 'KuroTube'],
      },
      {
        step: 2,
        title: 'Pilih Metode Autentikasi yang Diinginkan',
        titleEn: 'Choose Your Authentication Method',
        description:
          'Tekan tombol Masuk dengan Google untuk melakukan sinkronisasi otomatis menggunakan kredensial Google Credential Manager, atau tekan tombol Jelajah sebagai Tamu jika Anda ingin langsung menonton video tanpa mengisi kredensial.',
        descriptionEn:
          'Tap Sign in with Google for automatic sync via Google Credential Manager, or tap Browse as Guest if you want to start watching videos immediately without credentials.',
        keywords: ['Masuk dengan Google', 'Credential Manager', 'Jelajah sebagai Tamu'],
        keywordsEn: ['Sign in with Google', 'Credential Manager', 'Guest Mode'],
      },
      {
        step: 3,
        title: 'Konfirmasi Persetujuan dan Otorisasi Akun',
        titleEn: 'Confirm Consent and Account Authorization',
        description:
          'Ikuti dialog otorisasi satu ketukan (One-Tap Sign In). Setelah proses verifikasi sistem selesai, profil pengguna Anda akan langsung aktif dengan akses ke fitur riwayat dan playlist.',
        descriptionEn:
          'Follow the One-Tap Sign In authorization prompt. Once verification completes, your profile becomes active with access to history and playlists.',
        keywords: ['One-Tap Sign In', 'Otorisasi Akun', 'Profil Pengguna'],
        keywordsEn: ['One-Tap Sign In', 'Account Authorization', 'User Profile'],
      },
    ],
    notes:
      'Bagi pengguna Mode Tamu, seluruh data disimpan secara lokal di memori perangkat. Anda dapat menautkan akun Google resmi kapan saja melalui menu Pengaturan Akun tanpa kehilangan riwayat tontonan lokal Anda.',
    notesEn:
      'For Guest Mode users, all data is stored locally on your device. You can link an official Google account anytime in Account Settings without losing local watch history.',
    popular: true,
  },
  {
    id: 'art-akun-2',
    category: 'Akun & Profil',
    title: 'Panduan Pembaruan Nama Tampilan, Handle Pengguna, dan Foto Avatar Saluran',
    titleEn: 'Guide to Updating Display Name, User Handle, and Channel Avatar Photo',
    summary:
      'Setiap kreator dan penikmat anime di KuroTube dapat menyesuaikan identitas visual salurannya guna membangun personal branding yang unik dan profesional di hadapan komunitas.',
    summaryEn:
      'Every creator and anime fan on KuroTube can customize their channel identity to build a distinct and recognizable presence in the community.',
    prerequisites:
      'Akun pengguna telah masuk dan memiliki foto berformat JPG, PNG, atau WebP dengan rasio 1:1 untuk avatar.',
    prerequisitesEn:
      'Signed-in user account with a 1:1 JPG, PNG, or WebP image for the avatar.',
    steps: [
      {
        step: 1,
        title: 'Masuk ke Halaman Saluran Pengguna',
        titleEn: 'Open Your Channel Page',
        description:
          'Ketuk menu tab navigasi Profil di bilah navigasi bawah, lalu pilih opsi Saluran Anda.',
        descriptionEn:
          'Tap the Profile tab in the bottom navigation bar, then select Your Channel.',
        keywords: ['Profil', 'Saluran Anda', 'Identitas'],
        keywordsEn: ['Profile', 'Your Channel', 'Identity'],
      },
      {
        step: 2,
        title: 'Buka Antarmuka Pengeditan Identitas',
        titleEn: 'Open the Identity Editing Form',
        description:
          'Tekan tombol Edit Profil yang terletak di bawah kartu nama saluran Anda untuk membuka formulir pembaruan identitas.',
        descriptionEn:
          'Tap Edit Profile below your channel name card to open the profile editor.',
        keywords: ['Edit Profil', 'Formulir'],
        keywordsEn: ['Edit Profile', 'Form'],
      },
      {
        step: 3,
        title: 'Perbarui Data dan Unggah Avatar Baru',
        titleEn: 'Update Details and Upload a New Avatar',
        description:
          'Ketikkan Nama Tampilan baru dan Handle Saluran unik (format @nama_pengguna). Ketuk ikon kamera pada lingkaran foto profil untuk memilih gambar avatar baru dari galeri perangkat Anda.',
        descriptionEn:
          'Enter a new Display Name and unique Channel Handle (@username format). Tap the camera icon on your profile picture to choose a new avatar from your device.',
        keywords: ['Nama Tampilan', 'Handle Saluran', 'Avatar Galeri'],
        keywordsEn: ['Display Name', 'Channel Handle', 'Avatar'],
      },
      {
        step: 4,
        title: 'Simpan Perubahan Data',
        titleEn: 'Save Your Changes',
        description:
          'Periksa kembali kecocokan teks bio dan foto yang dipilih, lalu tekan tombol Simpan Perubahan. Pembaruan akan segera diterapkan di seluruh jaringan KuroTube.',
        descriptionEn:
          'Review your bio text and selected photo, then tap Save Changes. Updates apply immediately across KuroTube.',
        keywords: ['Simpan Perubahan', 'Jaringan KuroTube'],
        keywordsEn: ['Save Changes', 'KuroTube Network'],
      },
    ],
    notes:
      'Perubahan handle saluran hanya dapat dilakukan maksimal 2 kali dalam periode 14 hari untuk menjaga konsistensi tautan saluran Anda.',
    notesEn:
      'Channel handle changes are limited to twice every 14 days to keep your channel links consistent.',
    popular: true,
  },
  {
    id: 'art-akun-3',
    category: 'Akun & Profil',
    title: 'Prosedur Pemulihan Kata Sandi dan Penanganan Akun yang Terkunci',
    titleEn: 'Password Recovery Procedure and Handling Locked Accounts',
    summary:
      'Apabila pengguna mengalami kendala lupa kata sandi atau akun ditangguhkan sementara demi keamanan, sistem keamanan KuroTube menyediakan mekanisme pemulihan mandiri berbasis email terenkripsi.',
    summaryEn:
      'If you forget your password or your account is temporarily locked for safety, KuroTube provides encrypted email-based self-service recovery.',
    prerequisites:
      'Akses ke alamat kotak masuk email yang pertama kali didaftarkan pada akun KuroTube Anda.',
    prerequisitesEn:
      'Access to the inbox of the email address registered on your KuroTube account.',
    steps: [
      {
        step: 1,
        title: 'Buka Menu Pemulihan Akun',
        titleEn: 'Open Account Recovery',
        description:
          'Pada jendela masuk aplikasi, tekan tautan teks bertuliskan Lupa Kata Sandi? di bawah kolom input.',
        descriptionEn:
          'On the sign-in dialog, tap the Forgot Password? link beneath the input field.',
        keywords: ['Lupa Kata Sandi?', 'Pemulihan Akun'],
        keywordsEn: ['Forgot Password?', 'Account Recovery'],
      },
      {
        step: 2,
        title: 'Kirimkan Permintaan Tautan Reset',
        titleEn: 'Send a Reset Link Request',
        description:
          'Masukkan alamat email terdaftar pada kolom yang disediakan, lalu tekan tombol Kirim Tautan Pemulihan.',
        descriptionEn:
          'Enter your registered email address and tap Send Recovery Link.',
        keywords: ['Email Terdaftar', 'Kirim Tautan Pemulihan'],
        keywordsEn: ['Registered Email', 'Send Recovery Link'],
      },
      {
        step: 3,
        title: 'Verifikasi Melalui Tautan Keamanan',
        titleEn: 'Verify Using the Security Link',
        description:
          'Buka aplikasi email Anda, temukan pesan resmi dari KuroTeam Security, dan klik tautan verifikasi khusus dalam batas waktu validitas 15 menit.',
        descriptionEn:
          'Open your email app, locate the official message from KuroTeam Security, and click the verification link within its 15-minute validity window.',
        keywords: ['KuroTeam Security', 'Tautan Verifikasi', 'Masa Berlaku 15 Menit'],
        keywordsEn: ['KuroTeam Security', 'Verification Link', '15-Minute Expiry'],
      },
      {
        step: 4,
        title: 'Buat Kata Sandi Baru yang Kuat',
        titleEn: 'Create a Strong New Password',
        description:
          'Tentukan kata sandi baru yang memuat minimal 8 karakter dengan kombinasi huruf kapital, angka, dan simbol khusus demi perlindungan optimal.',
        descriptionEn:
          'Choose a new password with at least 8 characters combining uppercase letters, numbers, and special symbols.',
        keywords: ['Kata Sandi Kuat', '8 Karakter', 'Kombinasi Simbol'],
        keywordsEn: ['Strong Password', '8 Characters', 'Special Symbols'],
      },
    ],
    notes:
      'Jika email pemulihan tidak tampak di folder kotak masuk utama, mohon periksa folder Spam atau Promosi pada penyedia layanan email Anda.',
    notesEn:
      'If the recovery email is not in your primary inbox, check your Spam or Promotions folder.',
    popular: true,
  },
  {
    id: 'art-akun-4',
    category: 'Akun & Profil',
    title: 'Mekanisme Pengelolaan Multi-Akun dan Beralih Profil Saluran Kreator',
    titleEn: 'Managing Multiple Accounts and Switching Creator Channel Profiles',
    summary:
      'Pengguna yang memiliki lebih dari satu saluran anime (misalnya saluran kurasi musik dan saluran konten gaming) dapat berpindah antar-akun dengan mudah tanpa perlu melakukan proses keluar masuk (logout-login) berulang kali.',
    summaryEn:
      'Users managing multiple anime channels (such as music curation and gaming channels) can switch profiles seamlessly without repeatedly signing out and back in.',
    steps: [
      {
        step: 1,
        title: 'Akses Menu Pengalih Akun',
        titleEn: 'Open the Account Switcher',
        description:
          'Buka bilah menu samping (Drawer), kemudian ketuk ikon panah kecil di samping nama profil utama Anda.',
        descriptionEn:
          'Open the navigation drawer, then tap the small arrow next to your primary profile name.',
        keywords: ['Drawer', 'Pengalih Akun', 'Profil Utama'],
        keywordsEn: ['Drawer', 'Account Switcher', 'Primary Profile'],
      },
      {
        step: 2,
        title: 'Pilih Akun Terdaftar atau Tambahkan Akun Baru',
        titleEn: 'Select an Account or Add a New One',
        description:
          'Ketuk nama saluran lain yang sudah tersimpan di daftar, atau tekan Tambah Akun Baru untuk mengaitkan akun tambahan ke perangkat.',
        descriptionEn:
          'Tap another saved channel profile from the list, or tap Add Account to link an additional account.',
        keywords: ['Tambah Akun Baru', 'Daftar Saluran'],
        keywordsEn: ['Add Account', 'Channel List'],
      },
      {
        step: 3,
        title: 'Konfirmasi Pengalihan Sesi',
        titleEn: 'Confirm Session Switch',
        description:
          'Sistem akan langsung memuat konfigurasi, riwayat, dan hak akses dari saluran yang dipilih secara mulus dalam hitungan detik.',
        descriptionEn:
          'KuroTube immediately loads the configuration, history, and permissions of the chosen channel.',
        keywords: ['Pengalihan Sesi', 'Hak Akses'],
        keywordsEn: ['Session Switch', 'Permissions'],
      },
    ],
    notes: 'Preferensi notifikasi dikelola secara independen untuk masing-masing profil saluran.',
    notesEn: 'Notification preferences are managed independently for each channel profile.',
  },
  {
    id: 'art-akun-5',
    category: 'Akun & Profil',
    title: 'Cara Verifikasi Alamat Email Baru Setelah Registrasi Akun',
    titleEn: 'How to Verify a New Email Address After Registration',
    summary:
      'Memverifikasi email memastikan Anda dapat memulihkan akun, menerima notifikasi keamanan, serta mengaktifkan fitur unggah dan komentar penuh di KuroTube.',
    summaryEn:
      'Verifying your email lets you recover your account, receive security alerts, and unlock full upload and comment features on KuroTube.',
    steps: [
      {
        step: 1,
        title: 'Periksa Kotak Masuk Email Terdaftar',
        titleEn: 'Check Your Registered Email Inbox',
        description:
          'Buka kotak masuk email yang Anda daftarkan dan cari pesan verifikasi resmi bertajuk Konfirmasi Email KuroTube.',
        descriptionEn:
          'Open the inbox of your registered email and look for the official KuroTube Email Confirmation message.',
        keywords: ['Verifikasi Email', 'Kotak Masuk'],
        keywordsEn: ['Email Verification', 'Inbox'],
      },
      {
        step: 2,
        title: 'Klik Tombol Konfirmasi atau Salin Kode',
        titleEn: 'Click Confirm or Enter the Code',
        description:
          'Ketuk tombol Verifikasi Sekarang di dalam email atau masukkan 6 digit kode konfirmasi pada halaman verifikasi aplikasi.',
        descriptionEn:
          'Tap Verify Now inside the email or enter the 6-digit confirmation code in the app verification dialog.',
        keywords: ['Kode Konfirmasi', 'Verifikasi Sekarang'],
        keywordsEn: ['Confirmation Code', 'Verify Now'],
      },
    ],
    notes: 'Tautan verifikasi email berlaku selama 24 jam dan dapat dikirim ulang melalui Pengaturan Akun.',
    notesEn: 'Verification links remain valid for 24 hours and can be resent from Account Settings.',
  },
  {
    id: 'art-akun-6',
    category: 'Akun & Profil',
    title: 'Aturan Pemilihan Handle @username Unik dan Tautan Saluran Kustom',
    titleEn: 'Rules for Choosing a Unique @username Handle and Custom Channel Link',
    summary:
      'Handle saluran memungkinkan penonton menemukan kanal Anda melalui pencarian langsung dengan awalan @ serta memberikan URL pendek yang rapi.',
    summaryEn:
      'Channel handles let viewers find your channel directly with an @ prefix and give you a clean custom short URL.',
    steps: [
      {
        step: 1,
        title: 'Buka Pengaturan Handle di Edit Profil',
        titleEn: 'Open Handle Settings in Edit Profile',
        description:
          'Masuk ke Profil > Edit Profil dan temukan kolom Handle Saluran.',
        descriptionEn:
          'Go to Profile > Edit Profile and locate the Channel Handle field.',
        keywords: ['Handle Saluran', 'URL Pendek'],
        keywordsEn: ['Channel Handle', 'Short URL'],
      },
      {
        step: 2,
        title: 'Gunakan Karakter yang Diizinkan Sistem',
        titleEn: 'Use System-Allowed Characters',
        description:
          'Pilih 3 hingga 30 karakter menggunakan huruf kecil, angka, titik, garis bawah, atau tanda hubung tanpa spasi.',
        descriptionEn:
          'Use 3 to 30 characters with lowercase letters, numbers, dots, underscores, or hyphens without spaces.',
        keywords: ['Karakter Diizinkan', 'Username Unik'],
        keywordsEn: ['Allowed Characters', 'Unique Username'],
      },
    ],
    notes: 'Handle yang sudah diganti akan dilepas setelah masa tenggang 14 hari.',
    notesEn: 'Previously used handles are released after a 14-day cooldown period.',
  },
  {
    id: 'art-akun-7',
    category: 'Akun & Profil',
    title: 'Mengunggah dan Menyesuaikan Banner Header Saluran Kreator',
    titleEn: 'Uploading and Customizing Your Creator Channel Header Banner',
    summary:
      'Banner saluran memberikan identitas visual lebar di bagian atas halaman kanal Anda saat diakses dari ponsel maupun tablet.',
    summaryEn:
      'A channel banner provides wide visual branding at the top of your channel page across phones and tablets.',
    prerequisites: 'Siapkan gambar beresolusi minimal 2048x1152 piksel dengan area aman teks di bagian tengah.',
    prerequisitesEn: 'Prepare an image at least 2048x1152 pixels with important text centered in the safe area.',
    steps: [
      {
        step: 1,
        title: 'Buka Halaman Kelola Kanal',
        titleEn: 'Open Manage Channel',
        description:
          'Masuk ke halaman Saluran Anda lalu ketuk tombol Edit Profil atau ikon pensil di area banner.',
        descriptionEn:
          'Go to Your Channel and tap Edit Profile or the pencil icon on the banner area.',
        keywords: ['Banner Kanal', 'Edit Profil'],
        keywordsEn: ['Channel Banner', 'Edit Profile'],
      },
      {
        step: 2,
        title: 'Pilih dan Pangkas Gambar Banner',
        titleEn: 'Select and Crop the Banner Image',
        description:
          'Pilih gambar dari galeri, atur posisi area potong agar logo utama tetap terlihat di layar ponsel, lalu tekan Simpan.',
        descriptionEn:
          'Pick an image from your gallery, adjust the crop so the core artwork fits mobile viewports, and tap Save.',
        keywords: ['Pangkas Banner', 'Area Aman'],
        keywordsEn: ['Crop Banner', 'Safe Area'],
      },
    ],
  },
  {
    id: 'art-akun-8',
    category: 'Akun & Profil',
    title: 'Menambahkan Deskripsi Bio, Jadwal Rilis, dan Tautan Media Sosial',
    titleEn: 'Adding Bio Descriptions, Release Schedules, and Social Media Links',
    summary:
      'Melengkapi bagian Tentang Saluran membantu penonton baru mengetahui fokus konten anime Anda serta akun komunitas resmi lainnya.',
    summaryEn:
      'Filling out the About section helps new viewers understand your anime content focus and find your official community links.',
    steps: [
      {
        step: 1,
        title: 'Buka Kolom Tentang pada Edit Profil',
        titleEn: 'Open the About Field in Edit Profile',
        description:
          'Masuk ke Profil > Edit Profil dan gulir ke bagian Deskripsi Saluran.',
        descriptionEn:
          'Go to Profile > Edit Profile and scroll to Channel Description.',
        keywords: ['Bio Saluran', 'Tentang Saluran'],
        keywordsEn: ['Channel Bio', 'About Channel'],
      },
      {
        step: 2,
        title: 'Tambahkan Tautan Resmi dan Simpan',
        titleEn: 'Add Official Links and Save',
        description:
          'Tulis ringkasan kanal serta cantumkan maksimal 5 tautan eksternal terverifikasi seperti X, Discord, atau situs web kreator.',
        descriptionEn:
          'Write your channel summary and add up to 5 verified external links such as X, Discord, or your creator site.',
        keywords: ['Tautan Sosial', 'Jadwal Rilis'],
        keywordsEn: ['Social Links', 'Release Schedule'],
      },
    ],
  },
  {
    id: 'art-akun-9',
    category: 'Akun & Profil',
    title: 'Syarat dan Pengajuan Lencana Terverifikasi (Verified Badge) Saluran',
    titleEn: 'Eligibility and Applying for the Channel Verified Badge',
    summary:
      'Lencana centang terverifikasi menandakan keaslian saluran resmi studio, vtuber, musisi anisong, atau kreator populer di KuroTube.',
    summaryEn:
      'The verified checkmark confirms the authenticity of official studios, VTubers, anisong musicians, or popular creators on KuroTube.',
    prerequisites: 'Memiliki minimal 10.000 pelanggan aktif, profil lengkap, serta riwayat unggahan orisinal yang konsisten.',
    prerequisitesEn: 'At least 10,000 active subscribers, a complete profile, and consistent original uploads.',
    steps: [
      {
        step: 1,
        title: 'Periksa Kelayakan di Studio Kreator',
        titleEn: 'Check Eligibility in Creator Studio',
        description:
          'Buka menu Profil > Studio Kreator > Status Verifikasi untuk mengecek pemenuhan syarat otomatis.',
        descriptionEn:
          'Open Profile > Creator Studio > Verification Status to check automatic eligibility criteria.',
        keywords: ['Verified Badge', 'Status Verifikasi'],
        keywordsEn: ['Verified Badge', 'Verification Status'],
      },
      {
        step: 2,
        title: 'Kirimkan Formulir Tinjauan Keaslian',
        titleEn: 'Submit the Authenticity Review Form',
        description:
          'Lampirkan bukti identitas merek atau tautan portofolio resmi, lalu tunggu peninjauan tim KuroTeam dalam 5-7 hari kerja.',
        descriptionEn:
          'Attach brand identity proof or official portfolio links, and wait 5–7 business days for KuroTeam review.',
        keywords: ['Tinjauan Keaslian', 'KuroTeam'],
        keywordsEn: ['Authenticity Review', 'KuroTeam'],
      },
    ],
  },
  {
    id: 'art-akun-10',
    category: 'Akun & Profil',
    title: 'Perbedaan Fitur Mode Tamu (Guest Mode) dan Akun Terdaftar',
    titleEn: 'Feature Differences Between Guest Mode and Registered Accounts',
    summary:
      'Pahami batasan fitur antara menjelajah sebagai Tamu dibandingkan masuk dengan akun resmi agar Anda dapat memilih mode penggunaan yang sesuai.',
    summaryEn:
      'Understand the differences between browsing as a Guest and signing in with an official account so you can choose what suits your needs.',
    steps: [
      {
        step: 1,
        title: 'Cek Kemampuan Mode Tamu',
        titleEn: 'Check Guest Mode Capabilities',
        description:
          'Dalam Mode Tamu, Anda bebas menonton video 60FPS, mencari konten, dan menyimpan riwayat lokal pada satu perangkat.',
        descriptionEn:
          'In Guest Mode, you can freely watch 60FPS videos, search content, and keep local history on one device.',
        keywords: ['Mode Tamu', 'Riwayat Lokal'],
        keywordsEn: ['Guest Mode', 'Local History'],
      },
      {
        step: 2,
        title: 'Buka Fitur Penuh dengan Login',
        titleEn: 'Unlock Full Features by Signing In',
        description:
          'Masuk ke akun resmi untuk berlangganan saluran, mengirim Danmaku, bertransaksi KuroCoin, dan menyinkronkan playlist ke cloud.',
        descriptionEn:
          'Sign in to subscribe to channels, post Danmaku, use KuroCoin, and sync playlists to the cloud.',
        keywords: ['Akun Resmi', 'Sinkronisasi Cloud'],
        keywordsEn: ['Official Account', 'Cloud Sync'],
      },
    ],
  },
  {
    id: 'art-akun-11',
    category: 'Akun & Profil',
    title: 'Migrasi Riwayat dan Daftar Simpan Lokal Mode Tamu ke Akun Baru',
    titleEn: 'Migrating Guest Mode History and Saved Lists to a New Account',
    summary:
      'Saat memutuskan membuat akun resmi setelah lama memakai Mode Tamu, seluruh tontonan terakhir Anda dapat digabungkan tanpa hilang.',
    summaryEn:
      'When you upgrade from Guest Mode to an official account, your recent local watch history and saved lists merge cleanly.',
    steps: [
      {
        step: 1,
        title: 'Lakukan Login dari Sesi Tamu Aktif',
        titleEn: 'Sign In from an Active Guest Session',
        description:
          'Buka Drawer atau Profil saat masih berada di sesi Tamu, lalu tekan tombol Masuk atau Daftar Akun.',
        descriptionEn:
          'Open the Drawer or Profile while in a Guest session, then tap Sign In or Register.',
        keywords: ['Migrasi Data', 'Sesi Tamu'],
        keywordsEn: ['Data Migration', 'Guest Session'],
      },
      {
        step: 2,
        title: 'Setujui Penggabungan Data Lokal',
        titleEn: 'Approve Merging Local Data',
        description:
          'Saat dialog konfirmasi muncul, pilih Gabungkan Riwayat Lokal agar daftar Tonton Nanti dan riwayat perangkat tersimpan ke akun Anda.',
        descriptionEn:
          'When prompted, select Merge Local History to transfer Watch Later and device history to your account.',
        keywords: ['Gabungkan Riwayat', 'Tonton Nanti'],
        keywordsEn: ['Merge History', 'Watch Later'],
      },
    ],
  },
  {
    id: 'art-akun-12',
    category: 'Akun & Profil',
    title: 'Mengganti Bahasa Antarmuka Aplikasi antara Indonesia dan Inggris',
    titleEn: 'Switching App Interface Language Between Indonesian and English',
    summary:
      'KuroTube mendukung pergantian bahasa antarmuka secara langsung tanpa perlu memulai ulang aplikasi.',
    summaryEn:
      'KuroTube supports instant live language switching across the interface without restarting the app.',
    steps: [
      {
        step: 1,
        title: 'Buka Tab Tampilan di Pengaturan',
        titleEn: 'Open Display Settings',
        description:
          'Ketuk menu Pengaturan dari bilah samping atau menu profil, lalu pilih tab Tampilan & Aplikasi.',
        descriptionEn:
          'Open Settings from the sidebar or profile menu, then select Display & App.',
        keywords: ['Pengaturan Bahasa', 'Tampilan & Aplikasi'],
        keywordsEn: ['Language Settings', 'Display & App'],
      },
      {
        step: 2,
        title: 'Pilih Bahasa Pilihan Anda',
        titleEn: 'Select Your Preferred Language',
        description:
          'Pilih Bahasa Indonesia atau English pada pemilih bahasa. Seluruh label navigasi dan menu akan langsung diperbarui.',
        descriptionEn:
          'Choose English or Bahasa Indonesia in the language selector. All navigation labels and menus update immediately.',
        keywords: ['Bahasa Indonesia', 'English'],
        keywordsEn: ['Bahasa Indonesia', 'English'],
      },
    ],
  },
  {
    id: 'art-akun-13',
    category: 'Akun & Profil',
    title: 'Cara Mengajukan Penghapusan Akun Permanen dan Masa Tenggang 14 Hari',
    titleEn: 'How to Request Permanent Account Deletion and the 14-Day Grace Period',
    summary:
      'Pengguna berhak menghapus akun beserta seluruh data pribadi secara permanen dengan perlindungan masa tenggang untuk mencegah ketidaksengajaan.',
    summaryEn:
      'Users can permanently delete their account and personal data with a 14-day grace period protecting against accidental deletion.',
    steps: [
      {
        step: 1,
        title: 'Akses Opsi Penghapusan di Pengaturan',
        titleEn: 'Access Deletion Options in Settings',
        description:
          'Masuk ke Pengaturan > Akun & Keamanan dan gulir ke bagian Zona Berbahaya di paling bawah.',
        descriptionEn:
          'Go to Settings > Account & Security and scroll to the Danger Zone at the bottom.',
        keywords: ['Hapus Akun', 'Zona Berbahaya'],
        keywordsEn: ['Delete Account', 'Danger Zone'],
      },
      {
        step: 2,
        title: 'Konfirmasi Jadwal Penghapusan',
        titleEn: 'Confirm Deletion Schedule',
        description:
          'Tekan Ajukan Penghapusan Akun dan ikuti verifikasi. Akun akan masuk masa tunggu 14 hari sebelum dihapus permanen.',
        descriptionEn:
          'Tap Request Account Deletion and complete verification. The account enters a 14-day hold before permanent removal.',
        keywords: ['Masa Tenggang 14 Hari', 'Penghapusan Permanen'],
        keywordsEn: ['14-Day Grace Period', 'Permanent Deletion'],
      },
    ],
    notes: 'Selama 14 hari masa tenggang, Anda dapat membatalkan proses kapan saja dengan login kembali.',
    notesEn: 'During the 14-day grace period, you can cancel deletion anytime by signing back in.',
  },
  {
    id: 'art-akun-14',
    category: 'Akun & Profil',
    title: 'Membatalkan Pengajuan Penghapusan Akun Sebelum Tenggat Berakhir',
    titleEn: 'Canceling an Account Deletion Request Before the Deadline',
    summary:
      'Jika Anda berubah pikiran setelah menjadwalkan penutupan akun, pemulihan akun dapat dilakukan hanya dengan satu ketukan.',
    summaryEn:
      'If you change your mind after scheduling account closure, you can restore your account in one tap.',
    steps: [
      {
        step: 1,
        title: 'Masuk Kembali ke Akun Terjadwal',
        titleEn: 'Sign Back Into the Scheduled Account',
        description:
          'Login menggunakan email dan kata sandi akun Anda sebelum tanggal penghapusan yang tertera.',
        descriptionEn:
          'Sign in using your email and password before the scheduled deletion date.',
        keywords: ['Batalkan Hapus Akun', 'Reaktivasi'],
        keywordsEn: ['Cancel Account Deletion', 'Reactivation'],
      },
      {
        step: 2,
        title: 'Tekan Tombol Batalkan Penghapusan',
        titleEn: 'Tap Cancel Deletion',
        description:
          'Buka Pengaturan > Akun & Keamanan lalu tekan Batalkan Penghapusan Akun untuk mengaktifkan kembali seluruh layanan.',
        descriptionEn:
          'Open Settings > Account & Security and tap Cancel Account Deletion to restore full services.',
        keywords: ['Pemulihan Akun', 'Reaktivasi'],
        keywordsEn: ['Account Recovery', 'Reactivation'],
      },
    ],
  },
  {
    id: 'art-akun-15',
    category: 'Akun & Profil',
    title: 'Mengunduh Salinan Arsip Data Pribadi dan Aktivitas Akun',
    titleEn: 'Downloading a Copy of Your Personal Data and Activity Archive',
    summary:
      'Fitur ekspor data memungkinkan Anda menyimpan cadangan riwayat tontonan, komentar, dan metadata video dalam format JSON atau CSV.',
    summaryEn:
      'Data export lets you back up watch history, comments, and video metadata in JSON or CSV format.',
    steps: [
      {
        step: 1,
        title: 'Buka Menu Privasi & Data',
        titleEn: 'Open Privacy & Data Settings',
        description:
          'Navigasikan ke Pengaturan > Privasi & Data dan pilih opsi Ekspor Data Saya.',
        descriptionEn:
          'Navigate to Settings > Privacy & Data and choose Export My Data.',
        keywords: ['Ekspor Data', 'Arsip Pribadi'],
        keywordsEn: ['Export Data', 'Personal Archive'],
      },
      {
        step: 2,
        title: 'Pilih Kategori Data dan Unduh Berkas',
        titleEn: 'Choose Categories and Download File',
        description:
          'Centang data yang ingin diunduh lalu tekan Buat Arsip. Tautan unduhan akan dikirim ke email terverifikasi Anda.',
        descriptionEn:
          'Check the data categories to include and tap Create Archive. A download link is sent to your verified email.',
        keywords: ['JSON', 'CSV', 'Unduh Arsip'],
        keywordsEn: ['JSON', 'CSV', 'Download Archive'],
      },
    ],
  },
  {
    id: 'art-akun-16',
    category: 'Akun & Profil',
    title: 'Menautkan dan Mengganti Alamat Email Utama pada Akun KuroTube',
    titleEn: 'Linking and Changing the Primary Email Address on KuroTube',
    summary:
      'Mengganti email utama ke alamat baru memastikan seluruh notifikasi penting tetap sampai apabila email lama sudah tidak aktif.',
    summaryEn:
      'Updating your primary email ensures security alerts and notifications keep arriving if your old inbox is retired.',
    steps: [
      {
        step: 1,
        title: 'Masuk ke Pengaturan Akun & Keamanan',
        titleEn: 'Go to Account & Security Settings',
        description:
          'Buka Pengaturan dan pilih kolom Email Terdaftar di bagian atas tab Akun & Keamanan.',
        descriptionEn:
          'Open Settings and select Registered Email at the top of the Account & Security tab.',
        keywords: ['Ganti Email', 'Email Utama'],
        keywordsEn: ['Change Email', 'Primary Email'],
      },
      {
        step: 2,
        title: 'Verifikasi Kepemilikan Email Lama dan Baru',
        titleEn: 'Verify Ownership of Old and New Emails',
        description:
          'Konfirmasi perubahan melalui OTP yang dikirim ke email lama, lalu klik tautan aktivasi di kotak masuk email baru.',
        descriptionEn:
          'Confirm via the OTP sent to your old email, then click the activation link in your new inbox.',
        keywords: ['Verifikasi Email Baru', 'OTP'],
        keywordsEn: ['Verify New Email', 'OTP'],
      },
    ],
  },
  {
    id: 'art-akun-17',
    category: 'Akun & Profil',
    title: 'Mengelola Status Aktif Profil dan Ketersediaan di Komunitas',
    titleEn: 'Managing Profile Online Status and Community Availability',
    summary:
      'Pengguna dapat mengatur apakah indikator titik hijau status online pada avatar tampil kepada kreator dan teman komunitas.',
    summaryEn:
      'You can control whether the green online indicator dot on your avatar is visible to creators and friends.',
    steps: [
      {
        step: 1,
        title: 'Buka Pengaturan Privasi Profil',
        titleEn: 'Open Profile Privacy Settings',
        description:
          'Masuk ke Profil > Pengaturan > Privasi & Data.',
        descriptionEn:
          'Go to Profile > Settings > Privacy & Data.',
        keywords: ['Status Online', 'Privasi Profil'],
        keywordsEn: ['Online Status', 'Profile Privacy'],
      },
      {
        step: 2,
        title: 'Matikan atau Nyalakan Indikator Kehadiran',
        titleEn: 'Toggle Presence Indicator On or Off',
        description:
          'Geser sakelar Tampilkan Status Online sesuai preferensi kenyamanan privasi Anda.',
        descriptionEn:
          'Switch Show Online Status on or off based on your privacy preference.',
        keywords: ['Indikator Hijau', 'Privasi'],
        keywordsEn: ['Green Dot', 'Privacy'],
      },
    ],
  },
  {
    id: 'art-akun-18',
    category: 'Akun & Profil',
    title: 'Sinkronisasi Profil dan Preferensi Lintas Ponsel dan Tablet',
    titleEn: 'Syncing Profile and Preferences Across Phone and Tablet',
    summary:
      'Semua daftar putar, posisi pemutaran terakhir, dan pengaturan tampilan tersinkron otomatis saat Anda masuk pada perangkat lain.',
    summaryEn:
      'Playlists, playback progress, and display preferences automatically sync when you sign in on another device.',
    steps: [
      {
        step: 1,
        title: 'Gunakan Akun Google atau Email yang Sama',
        titleEn: 'Use the Same Google or Email Account',
        description:
          'Pastikan kedua perangkat login menggunakan ID akun KuroTube yang identik.',
        descriptionEn:
          'Verify both devices are signed into the identical KuroTube account ID.',
        keywords: ['Sinkronisasi', 'Multi-Perangkat'],
        keywordsEn: ['Sync', 'Multi-Device'],
      },
      {
        step: 2,
        title: 'Tarik Layar untuk Menyegarkan Data',
        titleEn: 'Pull Down to Refresh Data',
        description:
          'Lakukan pull-to-refresh di halaman Profil atau Beranda agar progres tontonan terbaru langsung termuat.',
        descriptionEn:
          'Pull down to refresh on Profile or Home to immediately load your latest watch progress.',
        keywords: ['Pull to Refresh', 'Progres Tontonan'],
        keywordsEn: ['Pull to Refresh', 'Watch Progress'],
      },
    ],
  },
  {
    id: 'art-akun-19',
    category: 'Akun & Profil',
    title: 'Mengubah Kata Sandi Akun Secara Berkala di Pengaturan Keamanan',
    titleEn: 'Changing Your Account Password Periodically in Security Settings',
    summary:
      'Pembaruan kata sandi rutin membantu menjaga akun kreator tetap terlindungi dari kebocoran kredensial di layanan pihak ketiga.',
    summaryEn:
      'Updating your password regularly helps protect creator accounts against credential leaks on third-party services.',
    steps: [
      {
        step: 1,
        title: 'Buka Formulir Ubah Kata Sandi',
        titleEn: 'Open the Change Password Form',
        description:
          'Masuk ke Pengaturan > Akun & Keamanan dan temukan panel Ubah Kata Sandi.',
        descriptionEn:
          'Go to Settings > Account & Security and find the Change Password panel.',
        keywords: ['Ubah Kata Sandi', 'Keamanan Akun'],
        keywordsEn: ['Change Password', 'Account Security'],
      },
      {
        step: 2,
        title: 'Masukkan Sandi Lama dan Sandi Baru',
        titleEn: 'Enter Current and New Passwords',
        description:
          'Ketikkan kata sandi saat ini, masukkan kata sandi baru minimal 8 karakter beserta konfirmasinya, lalu tekan Simpan.',
        descriptionEn:
          'Enter your current password, type a new password of at least 8 characters and confirm it, then tap Save.',
        keywords: ['Sandi Lama', 'Sandi Baru'],
        keywordsEn: ['Current Password', 'New Password'],
      },
    ],
  },
  {
    id: 'art-akun-20',
    category: 'Akun & Profil',
    title: 'Mengatur Penayangan Kartu Profil Publik pada Halaman Saluran',
    titleEn: 'Configuring Public Profile Cards on Your Channel Page',
    summary:
      'Kartu profil publik menampilkan jumlah pelanggan, total video, dan deskripsi singkat yang dapat dilihat oleh setiap pengunjung.',
    summaryEn:
      'Your public profile card displays subscriber count, total videos, and a short summary visible to visitors.',
    steps: [
      {
        step: 1,
        title: 'Buka Pratinjau Saluran Publik',
        titleEn: 'Preview Your Public Channel',
        description:
          'Masuk ke Profil lalu ketuk tombol Lihat Saluran untuk meninjau tampilan kanal Anda dari sisi penonton.',
        descriptionEn:
          'Open Profile and tap View Channel to inspect how visitors see your channel.',
        keywords: ['Lihat Saluran', 'Kartu Profil'],
        keywordsEn: ['View Channel', 'Profile Card'],
      },
      {
        step: 2,
        title: 'Sesuaikan Tata Letak dan Visibilitas',
        titleEn: 'Adjust Layout and Visibility',
        description:
          'Gunakan pengaturan privasi untuk menentukan apakah daftar saluran langganan dan video disukai ditampilkan di tab publik.',
        descriptionEn:
          'Use privacy toggles to decide whether your subscriptions list and liked videos appear on public tabs.',
        keywords: ['Tab Publik', 'Visibilitas'],
        keywordsEn: ['Public Tabs', 'Visibility'],
      },
    ],
  },
  {
    id: 'art-akun-21',
    category: 'Akun & Profil',
    title: 'Menambahkan Nomor Telepon Cadangan untuk Pemulihan Darurat',
    titleEn: 'Adding a Backup Phone Number for Emergency Recovery',
    summary:
      'Nomor telepon seluler aktif menjadi jalur cadangan cepat apabila Anda kehilangan akses ke kotak masuk email utama.',
    summaryEn:
      'An active mobile phone number serves as a fast fallback if you lose access to your primary email inbox.',
    steps: [
      {
        step: 1,
        title: 'Buka Pengaturan Keamanan Akun',
        titleEn: 'Open Account Security Settings',
        description:
          'Navigasikan ke Pengaturan > Akun & Keamanan lalu pilih opsi Nomor Pemulihan.',
        descriptionEn:
          'Navigate to Settings > Account & Security and choose Recovery Phone.',
        keywords: ['Nomor Telepon', 'Pemulihan Darurat'],
        keywordsEn: ['Phone Number', 'Emergency Recovery'],
      },
      {
        step: 2,
        title: 'Verifikasi Kode SMS 6 Digit',
        titleEn: 'Verify the 6-Digit SMS Code',
        description:
          'Masukkan nomor dengan kode negara (+62) dan ketikkan kode SMS verifikasi yang diterima.',
        descriptionEn:
          'Enter your phone number with country code (e.g. +62) and submit the 6-digit SMS code.',
        keywords: ['Kode SMS', 'Verifikasi +62'],
        keywordsEn: ['SMS Code', 'Country Code'],
      },
    ],
  },
  {
    id: 'art-akun-22',
    category: 'Akun & Profil',
    title: 'Menangani Notifikasi Akun Dibekukan Sementara (Account Suspension)',
    titleEn: 'Handling Temporary Account Suspension Notices',
    summary:
      'Ketahui alasan pembekuan akun sementara dan cara mengajukan banding resmi apabila pembatasan terjadi karena kesalahan deteksi sistem.',
    summaryEn:
      'Understand temporary suspension reasons and how to submit an official appeal if a restriction was triggered mistakenly.',
    steps: [
      {
        step: 1,
        title: 'Baca Alasan Pelanggaran di Kotak Pemberitahuan',
        titleEn: 'Read the Notice Reason',
        description:
          'Periksa detail alasan pembatasan akun yang dikirimkan ke email terdaftar atau banner notifikasi saat login.',
        descriptionEn:
          'Review the restriction details sent to your registered email or displayed in the sign-in banner.',
        keywords: ['Akun Dibekukan', 'Pelanggaran Pedoman'],
        keywordsEn: ['Account Suspended', 'Policy Violation'],
      },
      {
        step: 2,
        title: 'Ajukan Banding Melalui Formulir Dukungan',
        titleEn: 'Submit an Appeal via Support Form',
        description:
          'Klik tombol Ajukan Banding dan jelaskan kronologi secara jelas agar tim moderator meninjau ulang status akun Anda.',
        descriptionEn:
          'Tap Submit Appeal and clearly explain the context so moderators can review your account status.',
        keywords: ['Ajukan Banding', 'Moderator'],
        keywordsEn: ['Submit Appeal', 'Moderators'],
      },
    ],
  },
  {
    id: 'art-akun-23',
    category: 'Akun & Profil',
    title: 'Mengatur Preferensi Zona Waktu dan Format Tanggal Jadwal Tayang',
    titleEn: 'Setting Time Zone Preferences and Premiere Date Formats',
    summary:
      'Penyesuaian zona waktu memastikan hitung mundur Premiere anime dan rilis episode baru tampil akurat sesuai lokasi Anda.',
    summaryEn:
      'Time zone settings ensure anime Premiere countdowns and new episode release schedules reflect your local time accurately.',
    steps: [
      {
        step: 1,
        title: 'Buka Pengaturan Tampilan & Aplikasi',
        titleEn: 'Open Display & App Settings',
        description:
          'Masuk ke Pengaturan > Tampilan & Aplikasi dan temukan menu Zona Waktu.',
        descriptionEn:
          'Go to Settings > Display & App and locate Time Zone.',
        keywords: ['Zona Waktu', 'WIB WITA WIT'],
        keywordsEn: ['Time Zone', 'Local Time'],
      },
      {
        step: 2,
        title: 'Aktifkan Deteksi Otomatis Perangkat',
        titleEn: 'Enable Automatic Device Detection',
        description:
          'Pilih Ikuti Zona Waktu Sistem atau tentukan zona secara manual seperti Asia/Jakarta (GMT+7).',
        descriptionEn:
          'Choose Follow System Time Zone or manually select a zone such as Asia/Jakarta (GMT+7).',
        keywords: ['GMT+7', 'Jadwal Premiere'],
        keywordsEn: ['GMT+7', 'Premiere Schedule'],
      },
    ],
  },
  {
    id: 'art-akun-24',
    category: 'Akun & Profil',
    title: 'Mengelola Akun Khusus Bisnis, Agensi VTuber, dan Label Musik',
    titleEn: 'Managing Business, VTuber Agency, and Music Label Brand Accounts',
    summary:
      'Akun merek memungkinkan beberapa manajer mengelola satu saluran resmi tanpa membagikan kata sandi pemilik utama.',
    summaryEn:
      'Brand accounts allow multiple managers to operate an official channel without sharing the primary owner password.',
    steps: [
      {
        step: 1,
        title: 'Konversi ke Saluran Merek di Studio',
        titleEn: 'Convert to a Brand Channel in Studio',
        description:
          'Buka Studio Kreator > Pengaturan Saluran > Izin Akses Tim.',
        descriptionEn:
          'Open Creator Studio > Channel Settings > Team Permissions.',
        keywords: ['Akun Merek', 'Agensi VTuber'],
        keywordsEn: ['Brand Account', 'VTuber Agency'],
      },
      {
        step: 2,
        title: 'Undang Manajer atau Editor Terpercaya',
        titleEn: 'Invite Trusted Managers or Editors',
        description:
          'Masukkan alamat email anggota tim dan tentukan peran mereka sebagai Pengelola, Editor, atau Peninjau Analitik.',
        descriptionEn:
          'Enter team member emails and assign them roles as Manager, Editor, or Analytics Viewer.',
        keywords: ['Peran Tim', 'Editor Saluran'],
        keywordsEn: ['Team Roles', 'Channel Editor'],
      },
    ],
  },
  {
    id: 'art-akun-25',
    category: 'Akun & Profil',
    title: 'Mengatasi Gagal Login Google One-Tap di Perangkat Android',
    titleEn: 'Troubleshooting Google One-Tap Sign-In Failures on Android',
    summary:
      'Jika dialog masuk Google tidak muncul atau gagal memuat akun, ikuti langkah pemecahan masalah Credential Manager berikut.',
    summaryEn:
      'If the Google sign-in prompt fails to appear or load your account, follow these Credential Manager troubleshooting steps.',
    steps: [
      {
        step: 1,
        title: 'Pastikan Layanan Google Play Terpasang dan Aktif',
        titleEn: 'Ensure Google Play Services Are Installed and Active',
        description:
          'Periksa pembaruan Google Play Services di perangkat Android Anda serta pastikan minimal satu akun Google sudah tertaut di sistem.',
        descriptionEn:
          'Check for Google Play Services updates on your Android device and verify at least one Google account is signed in.',
        keywords: ['Google Play Services', 'One-Tap'],
        keywordsEn: ['Google Play Services', 'One-Tap'],
      },
      {
        step: 2,
        title: 'Gunakan Login Email Alternatif',
        titleEn: 'Use Alternative Email Sign-In',
        description:
          'Jika kendala berlanjut pada perangkat non-GMS, gunakan tombol Masuk dengan Email & Kata Sandi pada halaman login.',
        descriptionEn:
          'If issues persist on non-GMS devices, use Sign in with Email & Password on the login screen.',
        keywords: ['Login Alternatif', 'Email Password'],
        keywordsEn: ['Alternative Login', 'Email Password'],
      },
    ],
  },
  {
    id: 'art-akun-26',
    category: 'Akun & Profil',
    title: 'Keluar (Logout) dari Akun Secara Aman di Perangkat Bersama',
    titleEn: 'Signing Out Safely on Shared Devices',
    summary:
      'Selalu akhiri sesi login Anda setelah menggunakan ponsel atau tablet pinjaman agar riwayat dan saldo KuroCoin tetap aman.',
    summaryEn:
      'Always sign out after using a borrowed phone or tablet so your watch history and KuroCoin balance remain protected.',
    steps: [
      {
        step: 1,
        title: 'Buka Menu Akun di Pojok Kanan Atas',
        titleEn: 'Open the Account Menu in the Top-Right Corner',
        description:
          'Ketuk avatar profil Anda di header atau buka tab Profil di bilah navigasi bawah.',
        descriptionEn:
          'Tap your profile avatar in the header or open the Profile tab in the bottom navigation bar.',
        keywords: ['Logout', 'Perangkat Bersama'],
        keywordsEn: ['Sign Out', 'Shared Device'],
      },
      {
        step: 2,
        title: 'Pilih Keluar dan Bersihkan Cache Sesi',
        titleEn: 'Select Sign Out and Clear Session Cache',
        description:
          'Tekan tombol Keluar (Sign Out). Aplikasi akan menghapus token sesi aktif dan kembali ke Mode Tamu.',
        descriptionEn:
          'Tap Sign Out. The app clears your active session token and safely returns to Guest Mode.',
        keywords: ['Sign Out', 'Token Sesi'],
        keywordsEn: ['Sign Out', 'Session Token'],
      },
    ],
  },
];
