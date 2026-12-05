import type { en } from './en';

export const id: typeof en = {
  common: {
    appName: 'KuroTube',
    tagline: 'Platform Streaming Video Modern',
    searchPlaceholder: 'Cari di KuroTube',
    upload: 'Unggah',
    notifications: 'Notifikasi',
    profile: 'Profil',
    login: 'Masuk',
    logout: 'Keluar',
    guest: 'Tamu',
    settings: 'Pengaturan',
    language: 'Bahasa',
    theme: 'Tema',
    dark: 'Gelap',
    light: 'Terang',
    close: 'Tutup',
    cancel: 'Batal',
    confirm: 'Konfirmasi',
    retry: 'Coba Lagi',
    loading: 'Memuat...',
    empty: 'Belum ada konten',
    errorTitle: 'Terjadi Kesalahan',
    errorDesc: 'Maaf, terjadi kesalahan sistem. Silakan coba lagi nanti.',
    backToHome: 'Kembali ke Beranda',
    pageNotFound: 'Halaman Tidak Ditemukan',
    pageNotFoundDesc: 'Kuro sudah mencari hingga ke dasar lautan, tetapi tidak menemukan halaman ini.',
    viewAll: 'Lihat Semua',
  },
  nav: {
    home: 'Beranda',
    shorts: 'Shorts',
    subscriptions: 'Ikuti',
    profile: 'Kamu',
    history: 'Riwayat',
    playlists: 'Daftar Putar',
    watchLater: 'Tonton Nanti',
    likedVideos: 'Video yang Disukai',
    wallet: 'Dompet Koin Virtual',
    rewards: 'Hadiah Kuro',
    shop: 'KuroShop',
    helpCenter: 'Pusat Bantuan',
    styleGuide: 'Panduan Gaya (Dev)',
  },
  kuroCoin: {
    title: 'Koin Virtual KuroTube',
    totalCoins: 'Saldo Koin Virtual',
    coinRate: 'Bersifat Virtual • Tanpa Mata Uang Asli',
    withdrawal: 'KuroShop',
    withdrawableBalance: 'Total yang Diperoleh',
    balanceUnderReview: 'Total yang Dibelanjakan',
    monthlyDetails: 'Riwayat Koin & EXP Bulanan',
    income: 'Diperoleh',
    expenditure: 'Dibelanjakan',
    viewAllMonths: 'Lihat Semua Bulan',
    noRecords: 'Belum ada aktivitas koin atau EXP yang tercatat untuk periode ini.',
    buyCoins: 'Check-In Harian & Misi',
    topUp: 'Dapatkan Koin',
    exchangeRateNote: 'KuroCoins 100% virtual. Dapatkan melalui waktu menonton, komentar, check-in harian, misi, dan interaksi dengan kreator — tanpa pembayaran uang asli atau penarikan tunai.',
    withdrawalNotice: 'Belanjakan Koin Virtual di KuroShop untuk bingkai avatar, gaya danmaku, paket stiker, dan kostum maskot Kuro.',
  },
  header: {
    searchAria: 'Bilah pencarian',
    uploadTooltip: 'Unggah video baru',
    notificationsTooltip: 'Notifikasi aktivitas',
    mascotTooltip: 'Halo! Aku Tako, maskot KuroTube!',
    mascotAnimationToggle: 'Animasi Maskot',
    voiceListening: 'Mendengarkan...',
    voiceListeningPlaceholder: 'Mendengarkan... silakan bicara',
    voiceSearchStart: 'Mulai pencarian suara',
    voiceSearchStop: 'Hentikan pencarian suara',
    voiceSearchNoMatch: 'Tidak dapat mengenali ucapan. Silakan coba lagi.',
    voiceSearchPermissionDenied: 'Izin mikrofon diperlukan untuk pencarian suara.',
    voiceSearchUnavailable: 'Pencarian suara tidak tersedia di perangkat ini.',
  },
  home: {
    heroTitle: 'Selamat Datang di KuroTube!',
    heroSubtitle: 'Tempat berkumpul para pecinta anime dan kreator konten. Tonton video orisinal 60FPS dengan estetika anime yang modern.',
    exploreBtn: 'Jelajahi Konten',
    featuredTitle: 'Video Unggulan',
    latestUploads: 'Unggahan Terbaru',
    categoryAll: 'Semua',
    categoryAnime: 'Anime MV',
    categoryGaming: 'Gaming & Walkthrough',
    categoryMusic: 'Cover & Remix',
    categoryTutorial: 'Tutorial Animasi',
    categoryVlog: 'Vlog Otaku',
  },
  stages: {
    stage1: 'Tahap 1: Fondasi & Sistem Desain (Aktif)',
    stage2: 'Tahap 2: Pemutar Video & Halaman Tonton',
    stage3: 'Tahap 3: Pencarian & Filter Lanjutan',
    stage4: 'Tahap 4: Kuro Shorts Vertikal 60FPS',
    stage5: 'Tahap 5: Riwayat, Daftar Putar & Koleksi',
    stage6: 'Tahap 6: Ikuti & Kanal',
    stage7: 'Tahap 7: Autentikasi & Akun Pengguna',
    stage8: 'Tahap 8: Studio Kreator & Manajemen Video',
    stage9: 'Tahap 9: Unggah Video & Alur Pemrosesan',
    stage10: 'Tahap 10: Komentar, Danmaku & Interaksi',
    stage11: 'Tahap 11: Takarir Cerdas AI Otomatis',
    stage12: 'Tahap 12: Koin Kreator & Tip',
    stage13: 'Tahap 13: Cache Offline & Mode Sinkronisasi',
  },
  styleguide: {
    title: 'Sistem Desain & Etalase Token KuroTube',
    subtitle: 'Etalase lengkap token desain, tipografi, set ikon SVG kustom, dan komponen UI dasar.',
    colorsSection: '1. Palet Warna & Token Tema',
    typographySection: '2. Tipografi & KuroFont',
    mascotSection: '3. Maskot Tako (Gurita Biru Chibi) 6 Ekspresi',
    iconsSection: '4. Set Ikon SVG Kustom (26 Ikon dengan Mikro-animasi)',
    componentsSection: '5. Komponen UI Dasar yang Dapat Digunakan Ulang',
  },
};

export const idNative = {
  appName: "KuroTube",
  mascotLogoDesc: "Logo KuroTube",
  errorLoadTitle: "Gagal Memuat Halaman",
  errorLoadFallback: "KuroTube mengalami kesalahan saat memuat antarmuka. Ketuk tombol di bawah untuk mencoba lagi.",
  actionRetry: "Muat Ulang",
  bootFailedTitle: "Gagal Memulai KuroTube",
  bootReload: "Muat Ulang",
  shareTitle: "Bagikan",
  voicePermissionDenied: "Izin mikrofon ditolak",
  voiceNoMatch: "Tidak ada ucapan yang cocok",
  voiceTimeout: "Waktu habis untuk ucapan",
  voiceAudioError: "Kesalahan perekaman audio",
  voiceNetworkError: "Kesalahan jaringan",
  voiceUnknownError: "Kesalahan ucapan {error}",
  voiceRecognizerUnavailable: "Pengenalan ucapan tidak tersedia",
  voiceStartFailed: "Gagal memulai pengenal ucapan",
  chooserAll: "Pilih Berkas (Video, Foto, Audio, Dokumen)",
  chooserVideoOrImage: "Pilih Video atau Gambar",
  chooserVideo: "Pilih Video",
  chooserAudio: "Pilih Audio",
  chooserSubtitle: "Pilih Berkas Subtitle",
  chooserImage: "Pilih Gambar / GIF",
  chooserFile: "Pilih Berkas",
  assetMissingError: "Berkas index.html bawaan tidak ditemukan di aset.",
  appLoadErrorPrefix: "Gagal memuat aplikasi: {detail}",
  appUnresponsiveError: "Konten aplikasi tidak merespons.",
  rendererStoppedError: "Renderer WebView berhenti secara tidak terduga.",
} as const;


export interface IdHelpStepSeed {
  title: string;
  description: string;
  keywords?: string[];
}

export interface IdHelpTopicSeed {
  title: string;
  summary: string;
  prerequisites?: string;
  notes?: string;
  steps: IdHelpStepSeed[];
}

export const idVideos = {
  "items": {
    "v1": {
      "title": "Besar Buck Bunny 4K 60FPS — Etalase Film Terbuka Blender [Ultra HD]",
      "timestamp": "2 jam yang lalu"
    },
    "v2": {
      "title": "Uji Gerak Cepat 240 FPS Asli — Uji Kejernihan Frame Rate Tinggi",
      "timestamp": "5 jam yang lalu"
    },
    "v3": {
      "title": "Sintel 4K Master — Film Pendek Fantasi Terbuka [60FPS]",
      "timestamp": "1 hari yang lalu"
    },
    "v4": {
      "title": "Caminandes: Llamigos — Animasi Komedi Patagonia [1080p]",
      "timestamp": "2 hari yang lalu"
    },
    "v5": {
      "title": "Simfoni Orkestra Klasik — Konser Simfoni Studio HD",
      "timestamp": "3 hari yang lalu"
    },
    "v6": {
      "title": "Lautan (Contoh Video.js) — Eksplorasi Kehidupan Laut Dalam HD",
      "timestamp": "4 hari yang lalu"
    },
    "v7": {
      "title": "Spring — Film Pendek Animasi Fantasi Pegunungan [4K]",
      "timestamp": "5 hari yang lalu"
    },
    "v8": {
      "title": "Tur Stasiun Luar Angkasa ISS Ultra HD [4K 50FPS NASA]",
      "timestamp": "1 minggu yang lalu"
    },
    "v9": {
      "title": "Tears of Steel 4K — Produksi VFX Fiksi Ilmiah Sinematik [60FPS]",
      "timestamp": "1 minggu yang lalu"
    },
    "h1": {
      "title": "Sintel 4K Master — Fitur Animasi Terbuka & Adegan Kunci",
      "timestamp": "2 hari yang lalu",
      "description": "Film animasi fantasi sumber terbuka resmi yang disajikan dalam 4K dengan dukungan subtitle multibahasa.",
      "likesFormatted": "28.4K"
    },
    "h2": {
      "title": "Besar Buck Bunny 4K 60FPS — Edisi Spesial Studio Renderworks",
      "timestamp": "Kemarin",
      "description": "Film pendek animasi sumber terbuka dalam 4K 60FPS untuk pengujian pemutaran KuroTube.",
      "likesFormatted": "42.1K"
    },
    "h3": {
      "title": "Spring — Prolog Pegunungan & Pencahayaan Volumetrik",
      "timestamp": "4 hari yang lalu",
      "description": "Film pendek animasi puitis berlatar pegunungan berkabut dengan pencahayaan volumetrik sinematik.",
      "likesFormatted": "9.8K"
    },
    "h4": {
      "title": "Uji Gerak Cepat 240 FPS Asli — Etalase Frame Rate Tinggi",
      "timestamp": "2 jam yang lalu",
      "description": "Uji gerak teknis 240 FPS asli untuk memeriksa kehalusan frame dan respons pemutar.",
      "likesFormatted": "31.2K"
    },
    "bv1": {
      "title": "Orisinal Studio KuroTube — Besar Buck Bunny 4K 60FPS",
      "timestamp": "22 jam yang lalu",
      "description": "Etalase animasi 4K 60FPS sumber terbuka.",
      "likesFormatted": "24.6K"
    },
    "bv2": {
      "title": "Hibiki Soundcraft — Konser Simfoni Master Studio HD",
      "timestamp": "7 hari yang lalu",
      "description": "Pertunjukan musik orkestra dengan audio studio yang sangat jernih.",
      "likesFormatted": "41.0K"
    },
    "bv3": {
      "title": "Di Balik Layar: Rigging & Alur Kerja Animasi Caminandes",
      "timestamp": "10-28",
      "description": "Bedah rigging karakter 3D terbuka, pencahayaan, dan compositing.",
      "likesFormatted": "8.2K"
    },
    "bv4": {
      "title": "Suasana Senja & Sesi Santai Studio Akustik",
      "timestamp": "10-20",
      "description": "Musik akustik yang menenangkan untuk belajar dan bekerja dengan audio jernih.",
      "likesFormatted": "53.9K"
    },
    "bv5": {
      "title": "Tears of Steel 4K — Bedah Fiksi Ilmiah & Compositing VFX",
      "timestamp": "10-12",
      "description": "Etalase produksi film VFX fiksi ilmiah terbuka dalam resolusi 4K.",
      "likesFormatted": "14.1K"
    },
    "bv6": {
      "title": "Arsip Film Terbuka: Elephants Dream 1080p Remaster",
      "timestamp": "09-30",
      "description": "Proyek film sumber terbuka klasik Blender Foundation dalam resolusi HD.",
      "likesFormatted": "4.7K"
    },
    "bv7": {
      "title": "Tur Stasiun Luar Angkasa ISS Ultra HD [4K 50FPS]",
      "timestamp": "09-15",
      "description": "Rekaman dokumenter resmi NASA 4K 50FPS dari orbit Bumi.",
      "likesFormatted": "67.3K"
    },
    "bv8": {
      "title": "Lumba-lumba & Terumbu Karang — Dokumenter Pelagis",
      "timestamp": "Kemarin",
      "description": "Rekaman satwa laut dalam kualitas HD yang tajam.",
      "likesFormatted": "310"
    },
    "bv9": {
      "title": "Ekspedisi Gletser Kutub & Lanskap Es",
      "timestamp": "08-20",
      "description": "Dokumenter lanskap gletser dan dinamika iklim kutub.",
      "likesFormatted": "1.9K"
    },
    "bv10": {
      "title": "Lautan & Pantai Senja — Kompilasi Relaksasi Visual",
      "timestamp": "06-10",
      "description": "Ombak laut dan pemandangan pantai yang tenang dalam resolusi HD.",
      "likesFormatted": "38.5K"
    },
    "cv1": {
      "title": "Koleksi Animasi Terbuka #1 — Besar Buck Bunny 4K",
      "timestamp": "1 thn yang lalu",
      "description": "Arsip animasi 4K 60FPS berlisensi terbuka.",
      "likesFormatted": "142"
    },
    "cv2": {
      "title": "Koleksi Animasi Terbuka #2 — Fantasi Sintel 4K",
      "timestamp": "1 thn yang lalu",
      "description": "Edisi bersubtitle Indonesia dan Jepang untuk Sintel 4K.",
      "likesFormatted": "295"
    },
    "cv3": {
      "title": "Koleksi Animasi Terbuka #3 — Caminandes Llamigos",
      "timestamp": "11 bln yang lalu",
      "description": "Animasi komedi ringan yang cocok untuk semua usia.",
      "likesFormatted": "410"
    },
    "cv4": {
      "title": "Koleksi Animasi Terbuka #4 — Prelude Pegunungan Spring",
      "timestamp": "9 bln yang lalu",
      "description": "Kisah seorang gembala dan roh hutan di pegunungan berkabut.",
      "likesFormatted": "520"
    },
    "cs1": {
      "title": "Uji Gerak Cepat Vertikal 240 FPS — Presisi Frame Tinggi",
      "timestamp": "1 hari yang lalu",
      "description": "Uji frame rate tinggi 240 FPS dalam format Shorts vertikal.",
      "likesFormatted": "5.4K"
    },
    "cs2": {
      "title": "Aksi Ekstrem 120 FPS — Kejernihan Gerak Lambat",
      "timestamp": "3 hari yang lalu",
      "description": "Klip aksi cepat 120 FPS asli untuk pengujian kejernihan vertikal.",
      "likesFormatted": "3.9K"
    },
    "cs3": {
      "title": "Ombak Laut Vertikal — Pemandangan Pantai Tropis HD",
      "timestamp": "6 hari yang lalu",
      "description": "Rekaman pantai vertikal resolusi tinggi berlisensi terbuka.",
      "likesFormatted": "2.1K"
    }
  },
  "fallback": {
    "feedDescription": "{title} — Disajikan dalam kualitas tinggi di KuroTube. Posisi pemutaran terakhir Anda tersimpan otomatis sehingga Anda dapat melanjutkan kapan saja.",
    "feedLikesFormatted": "24.8K",
    "latestReleaseTitle": "Rilisan Video KuroTube Terbaru [Etalase Studio]",
    "streamTitle": "Siaran KuroTube — Video #{id}",
    "justNowTimestamp": "Baru saja",
    "defaultDescription": "Siaran resmi KuroTube dengan pelacakan posisi pemutaran penyimpanan lokal otomatis.",
    "defaultLikesFormatted": "12.4K"
  }
};

export const idLegal: Record<'terms' | 'privacy' | 'guidelines', {
  title: string;
  subtitle: string;
  sections: Record<string, { heading: string; paragraphs: string[] }>;
}> = {
  "terms": {
    "title": "Ketentuan Layanan KuroTube",
    "subtitle": "Aturan yang mengatur penggunaan platform siaran KuroTube, hadiah virtual, dan perangkat kreator.",
    "sections": {
      "acceptance": {
        "heading": "1. Penerimaan & Kelayakan",
        "paragraphs": [
          "Dengan mengakses atau menggunakan KuroTube, Anda setuju untuk mematuhi Ketentuan Layanan ini dan semua hukum setempat yang berlaku.",
          "Anda harus berusia minimal 13 tahun (atau usia persetujuan digital minimum di wilayah Anda) atau menggunakan Profil Anak yang diawasi orang tua atau wali."
        ]
      },
      "user-content": {
        "heading": "2. Konten Kreator & Kekayaan Intelektual",
        "paragraphs": [
          "Kreator tetap memiliki hak atas animasi anime orisinal, cover, vlog, subtitle, dan komentar yang mereka unggah ke KuroTube.",
          "Anda memberikan KuroTube lisensi non-eksklusif untuk menyimpan, mengonversi, memberi takarir, memberi watermark (jika Anda aktifkan), dan mendistribusikan video terbitan Anda di berbagai umpan dan embed.",
          "Jangan mengunggah episode berhak cipta tanpa izin, malware, atau metadata yang menyesatkan."
        ]
      },
      "virtual-coins": {
        "heading": "3. KuroCoins Virtual & Hadiah",
        "paragraphs": [
          "KuroCoins dan EXP Waktu Tonton adalah 100% poin virtual yang diperoleh lewat partisipasi komunitas dan aktivitas menonton. Poin ini tidak memiliki nilai uang asli dan tidak dapat dibeli, dijual, ditransfer ke luar, atau ditukar dengan uang tunai."
        ]
      },
      "conduct": {
        "heading": "4. Anti-Perundungan & Moderasi",
        "paragraphs": [
          "Akun yang melanggar Panduan Komunitas kami atau melewati preferensi Anti-Perundungan penerima dapat dikenai penghapusan konten, pembatasan komentar, penangguhan sementara, atau pemblokiran permanen, sesuai proses Banding dalam aplikasi."
        ]
      },
      "contact": {
        "heading": "5. Kontak Hukum & Dukungan",
        "paragraphs": [
          "Untuk pertanyaan atau pemberitahuan terkait ketentuan, hubungi dukungan@kurotube.aplikasi atau kirim laporan dalam aplikasi melalui Pengaturan -> Bantuan dan Kebijakan -> Kirim Masukan."
        ]
      }
    }
  },
  "privacy": {
    "title": "Kebijakan Privasi KuroTube",
    "subtitle": "Pengungkapan transparan tentang cara KuroTube menangani profil akun, preferensi, penyimpanan lokal, dan data keamanan.",
    "sections": {
      "data-collected": {
        "heading": "1. Informasi yang Anda Berikan & Penyimpanan Lokal-Utama",
        "paragraphs": [
          "KuroTube menyimpan profil akun Anda (nama panggilan, avatar, jenis kelamin, tanggal lahir, bio, UID), pengaturan di semua 12 kategori inti dan tab Lanjutan, riwayat tonton, daftar putar, dan unduhan luring secara lokal di perangkat Anda menggunakan IndexedDB dan localStorage.",
          "Pengaturan yang terikat perangkat (pemilihan kartu SD dan stempel waktu pembersihan cache lokal) tetap hanya di perangkat ini dan tidak pernah menimpa perangkat lain."
        ]
      },
      "privacy-controls": {
        "heading": "2. Kontrol Privasi & Keamanan Anda",
        "paragraphs": [
          "Anda mengontrol visibilitas langganan, video yang disukai, dan daftar putar, mode penjelajahan Incognito, jendela Hapus Otomatis Riwayat (7/30/90 hari), penguncian PIN Brankas Pribadi, filter cerdas DM, daftar blokir kata kunci, dan pembatasan Anti-Perundungan.",
          "Notifikasi Keamanan Akun tetap aktif secara bawaan dan tetap dapat memberi peringatan selama Jangan Ganggu agar aktivitas tidak sah tidak pernah tersembunyi."
        ]
      },
      "export-deletion": {
        "heading": "3. Ekspor, Penyimpanan & Penghapusan Data",
        "paragraphs": [
          "Anda dapat mengekspor cadangan JSON lengkap atau berkas langganan OPML kapan saja di Pengaturan -> Lanjutan -> Data dan penyimpanan, atau membersihkan ruang cache aplikasi tanpa memengaruhi video luring.",
          "Pertanyaan tentang Privasi dan Perlindungan Data dapat dikirim ke privasi@kurotube.aplikasi."
        ]
      }
    }
  },
  "guidelines": {
    "title": "Panduan Komunitas KuroTube",
    "subtitle": "Menjaga KuroTube tetap ramah, aman dari spoiler, dan saling menghormati bagi penggemar anime dan kreator.",
    "sections": {
      "respect": {
        "heading": "1. Bersikap Hormat & Tanpa Perundungan",
        "paragraphs": [
          "Tanpa ujaran kebencian, doxxing, perundungan tertarget, atau DM eksplisit yang tidak diinginkan. Kreator dapat membatasi komentar, opini, dan pesan pribadi hanya untuk akun yang Diikuti atau memblokir pengguna yang kasar."
        ]
      },
      "spoilers": {
        "heading": "2. Tandai Spoiler Anime & Manga",
        "paragraphs": [
          "Selalu aktifkan tag Spoiler pada komentar, danmaku, atau postingan komunitas yang berisi plot twist episode terbaru agar Spoiler Guard dapat melindungi sesama penggemar."
        ]
      },
      "safety-reporting": {
        "heading": "3. Pelaporan & Banding",
        "paragraphs": [
          "Laporkan pelanggaran langsung dari video, komentar, atau chat apa pun, atau hubungi safety@kurotube.aplikasi. Peringatan penegakan dan penghapusan dapat diajukan banding dengan mudah di dalam Kreator Studio."
        ]
      }
    }
  }
};

export const idZones = {
  "zones": {
    "anime": {
      "name": "Anime",
      "description": "Serial anime musiman, AMV, bedah sakuga, dan ulasan episode terbaru.",
      "tagline": "Sakuga, AMV & Musiman",
      "subCategories": {
        "serial-musiman": "Serial Musiman",
        "anime-mv": "Anime MV / AMV",
        "sakuga": "Sakuga & Analisis",
        "rekomendasi-anime": "Rekomendasi"
      }
    },
    "animasi": {
      "name": "Animasi",
      "description": "Animasi 2D/3D orisinal, CGI, rigging karakter, dan etalase animator independen.",
      "tagline": "2D, 3D CGI & Indie",
      "subCategories": {
        "animasi-2d": "Animasi 2D",
        "animasi-3d": "3D & CGI",
        "motion-graphics": "Grafik Bergerak",
        "indie-short": "Film Pendek Indie"
      }
    },
    "musik": {
      "name": "Musik",
      "description": "Cover J-Pop, soundtrack orkestra, lo-fi yang menenangkan, gitar akustik, dan aransemen orisinal.",
      "tagline": "OST, Lo-Fi & Cover",
      "subCategories": {
        "cover-akustik": "Cover & Akustik",
        "ost-orkestra": "OST & Orkestra",
        "lofi-chill": "Lo-Fi & Santai",
        "synth-elektronik": "Synth & Elektronik"
      }
    },
    "tari": {
      "name": "Dance",
      "description": "Cover tari idol, tari tradisional Nusantara, dan freestyle jalanan modern.",
      "tagline": "Koreografi & Panggung",
      "subCategories": {
        "dance-cover": "Cover Tari",
        "tari-tradisional": "Tari Tradisional",
        "freestyle": "Freestyle & Jalanan"
      }
    },
    "game": {
      "name": "Permainan",
      "description": "Gameplay seru, panduan melawan bos, bedah lore mendalam, dan sorotan esports.",
      "tagline": "Esports, Lore & Utama",
      "subCategories": {
        "walkthrough": "Gameplay & Panduan Bermain",
        "esports": "Esports",
        "review-game": "Ulasan",
        "lore-rahasia": "Lore & Rahasia"
      }
    },
    "pengetahuan": {
      "name": "Knowledge",
      "description": "Sains populer, astronomi, sejarah budaya, bahasa Jepang, dan logika.",
      "tagline": "Sains, Sejarah & Bahasa",
      "subCategories": {
        "sains-antariksa": "Sains & Antariksa",
        "sejarah-budaya": "Sejarah & Budaya",
        "bahasa": "Belajar Bahasa"
      }
    },
    "teknologi": {
      "name": "Teknologi",
      "description": "Coding Web & Android, tutorial kreatif, ulasan gadget, dan AI praktis.",
      "tagline": "Coding, Gadget & AI",
      "subCategories": {
        "coding-ai": "Coding & AI",
        "review-gadget": "Ulasan Gadget",
        "uiux-kreatif": "Desain & Kreatif"
      }
    },
    "gaya-hidup": {
      "name": "Lifestyle",
      "description": "Vlog harian, setup meja estetik, rutinitas produktivitas, dan travel.",
      "tagline": "Vlog, Setup & Travel",
      "subCategories": {
        "vlog-harian": "Vlog Harian",
        "produktivitas": "Produktivitas",
        "travel": "Travel"
      }
    },
    "kuliner": {
      "name": "Kuliner",
      "description": "Resep ramen rumahan, jajanan kaki lima, hidangan penutup Jepang, dan kerajinan matcha.",
      "tagline": "Ramen, Resep & Kafe",
      "subCategories": {
        "resep-rumahan": "Resep Rumahan",
        "kuliner-jepang": "Makanan Jepang & Asia",
        "kafe-minuman": "Kafe & Minuman"
      }
    },
    "hewan": {
      "name": "Animals",
      "description": "Momen kucing yang menggemaskan, akuarium laut & gurita, dan edukasi satwa liar.",
      "tagline": "Hewan Peliharaan, Laut & Satwa Liar",
      "subCategories": {
        "kucing-anjing": "Hewan Peliharaan",
        "biota-laut": "Kehidupan Laut",
        "edukasi-satwa": "Satwa Liar"
      }
    },
    "olahraga": {
      "name": "Olahraga",
      "description": "Latihan kebugaran, bulu tangkis, lari pagi, dan analisis pertandingan.",
      "tagline": "Arena, Raket & Fit",
      "subCategories": {
        "workout": "Latihan",
        "raket-tim": "Bulu Tangkis & Sepak Bola"
      }
    },
    "film": {
      "name": "Film",
      "description": "Film pendek indie, bedah sinematografi, dan warna grading sinema.",
      "tagline": "Sinema, Studio & Indie",
      "subCategories": {
        "film-pendek": "Film Pendek",
        "sinematografi": "Sinematografi"
      }
    }
  },
  "homeCategoryChips": {
    "all": "Semua",
    "anime": "Anime",
    "animasi": "Animasi",
    "musik": "Musik",
    "game": "Permainan",
    "pengetahuan": "Sains",
    "teknologi": "Teknologi",
    "kuliner": "Kuliner",
    "film": "Film",
    "new_creators": "Kreator Baru"
  }
};

export const idSettingsSchema: {
  categories: Record<string, string>;
  checklist: Record<string, { label: string; description: string; submenuGroupLabel?: string }>;
  advancedTabs: Record<string, { title: string; description: string }>;
  validation: Record<string, string>;
} = {
  "categories": {
    "account-profile": "Profil Akun",
    "time-management": "Manajemen Waktu",
    "notification": "Notifikasi",
    "message-settings": "Pengaturan Pesan",
    "other-settings": "Pengaturan Lainnya",
    "quality": "Kualitas",
    "playback": "Pemutaran",
    "data-saving": "Penghematan Data",
    "downloads": "Unduhan",
    "livestream": "Siaran Langsung",
    "accessibility": "Aksesibilitas",
    "help-and-policy": "Bantuan dan Kebijakan"
  },
  "checklist": {
    "S01-01": {
      "label": "Avatar",
      "description": "Unggah, potong persegi, atau hapus foto profil (maks 5 MB JPG/PNG/WebP)."
    },
    "S01-02": {
      "label": "Nama Panggilan",
      "description": "2–24 karakter, difilter dari kata kasar, jeda 7 hari antar perubahan."
    },
    "S01-03": {
      "label": "Jenis Kelamin",
      "description": "Pilih Laki-laki, Perempuan, Non-biner, atau Tidak ingin menjawab."
    },
    "S01-04": {
      "label": "Tanggal Lahir",
      "description": "Pemilih tanggal yang mudah diakses; tanpa tanggal di masa depan; meminta konfirmasi saat diubah."
    },
    "S01-05": {
      "label": "Tanda Tangan Pribadi",
      "description": "Bio multi-baris hingga 120 karakter dengan penghitung langsung."
    },
    "S01-06": {
      "label": "UID (Identifikasi Unik)",
      "description": "Pengenal akun hanya baca dengan tombol salin sekali ketuk."
    },
    "S01-07": {
      "label": "Profil Kode QR",
      "description": "Kode QR profil yang dapat dipakai luring dengan simpan, bagikan, dan salin tautan."
    },
    "S02-01": {
      "label": "Statistik Grafik",
      "description": "Grafik waktu tonton harian, mingguan, dan bulanan dengan rincian per kategori dan tabel data yang mudah diakses."
    },
    "S02-02": {
      "label": "Ingatkan saya saat waktunya tidur",
      "description": "Pengingat santai selama jendela tidur Anda dengan tunda 10 menit dan tutup."
    },
    "S02-03": {
      "label": "Ingatkan saya untuk istirahat",
      "description": "Menjeda pemutaran aktif pada interval yang dipilih (15–90 menit) dengan Lanjutkan atau Tutup."
    },
    "S02-04": {
      "label": "Batas Umpan Shorts",
      "description": "Menampilkan kartu berhenti Tako saat waktu tonton Shorts harian mencapai batas."
    },
    "S03-01": {
      "label": "Sakelar Utama",
      "description": "Membuka pengaturan izin notifikasi OS perangkat atau browser."
    },
    "S03-02": {
      "label": "Jangan Ganggu",
      "description": "Membisukan notifikasi non-kritis sambil tetap mengaktifkan peringatan Keamanan Akun."
    },
    "S03-03": {
      "label": "Notifikasi Interaksi [suka, komentar, @]",
      "description": "Terima notifikasi saat pengguna menyukai, mengomentari, atau menyebut @ konten Anda."
    },
    "S03-04": {
      "label": "Ringkasan Terjadwal",
      "description": "Kumpulkan pembaruan ke dalam ringkasan notifikasi terjadwal."
    },
    "S03-05": {
      "label": "Langganan",
      "description": "Beri tahu saat kreator yang Anda langgani mengunggah video baru atau pemutaran perdana."
    },
    "S03-06": {
      "label": "Pengingat Pembaruan Anime/Drama",
      "description": "Beri tahu saat rilisan anime atau drama yang Anda ikuti terbit."
    },
    "S03-07": {
      "label": "Pengingat Pembaruan Serial",
      "description": "Beri tahu tentang episode atau musim baru untuk serial yang diikuti."
    },
    "S03-08": {
      "label": "Pengingat Pembaruan Konten Pencarian",
      "description": "Peringatan untuk topik pencarian tersimpan dan unggahan baru yang cocok."
    },
    "S03-09": {
      "label": "Pengingat Langganan/Terjadwal Lainnya",
      "description": "Pengingat tambahan dari kanal yang diikuti dan pemutaran perdana."
    },
    "S03-10": {
      "label": "Video yang Direkomendasikan",
      "description": "Rekomendasi video pilihan yang sesuai minat Anda."
    },
    "S03-11": {
      "label": "Cara Berkarya yang Direkomendasikan",
      "description": "Inspirasi kreator, template tren, dan tantangan remix."
    },
    "S03-12": {
      "label": "Aktivitas di Kanal Saya",
      "description": "Pencapaian pelanggan, keterlibatan komunitas, dan sebutan kanal."
    },
    "S03-13": {
      "label": "Aktivitas di Komentar Saya",
      "description": "Balasan, hati kreator, dan suka pada komentar yang Anda posting."
    },
    "S03-14": {
      "label": "Konten Promosi dan Penawaran",
      "description": "Pengumuman hanya bagi yang ikut serta untuk acara musiman dan kampanye unggulan."
    },
    "S03-15": {
      "label": "Sebutan",
      "description": "Beri tahu saat kreator atau pengguna lain menyebut @ handle Anda."
    },
    "S03-16": {
      "label": "Pembaruan Produk",
      "description": "Rilisan fitur, peningkatan, dan pengumuman platform."
    },
    "S03-17": {
      "label": "Tonton di TV",
      "description": "Notifikasi saat melakukan casting atau memasangkan dengan perangkat Pintar TV."
    },
    "S03-18": {
      "label": "Nonaktifkan Suara & Getaran",
      "description": "Tampilkan notifikasi senyap tanpa bunyi lonceng notifikasi atau getaran haptik."
    },
    "S03-19": {
      "label": "Sedang Diputar",
      "description": "Tampilkan notifikasi kontrol media yang persisten selama pemutaran latar."
    },
    "S03-20": {
      "label": "Orang Lain Menggunakan Ulang Konten Saya",
      "description": "Beri tahu saat penonton membuat klip, reaksi, atau duet dari video Anda."
    },
    "S03-21": {
      "label": "Notifikasi Layanan Unggahan",
      "description": "Peringatan untuk penyelesaian unggahan, kesiapan encoding, dan hasil QA pra-penerbangan."
    },
    "S03-22": {
      "label": "Notifikasi Layanan Nilai Tambah",
      "description": "Lencana kreator, hadiah misi musiman, dan pembaruan koin virtual."
    },
    "S03-23": {
      "label": "Notifikasi Keamanan Akun",
      "description": "Peringatan penting untuk login perangkat baru, perubahan kata sandi/PIN, dan MFA."
    },
    "S03-24": {
      "label": "Pengingat Banner Atas Dalam Aplikasi",
      "description": "Tampilkan banner notifikasi atas yang tidak menghalangi saat menjelajahi KuroTube."
    },
    "S04-01": {
      "label": "Notifikasi",
      "description": "Aktifkan atau bisukan notifikasi pesan langsung dan ruang chat yang masuk."
    },
    "S04-02": {
      "label": "Filter Cerdas Pesan Langsung",
      "description": "Filter spam, tautan mencurigakan, dan ledakan pengirim tidak dikenal secara otomatis."
    },
    "S04-03": {
      "label": "Kelola Kata Kunci Daftar Blokir Pesan Bawaan",
      "description": "Tambah, aktifkan/nonaktifkan, hapus, atau atur ulang kata kunci yang otomatis menyembunyikan pesan yang cocok."
    },
    "S04-04": {
      "label": "Balasan & @",
      "description": "Pilih siapa yang dapat memberi tahu atau menghubungi Anda melalui balasan dan sebutan @."
    },
    "S04-05": {
      "label": "Suka",
      "description": "Pilih suka dari siapa yang memicu notifikasi pada video dan komentar Anda."
    },
    "S04-06": {
      "label": "Pengikut Baru",
      "description": "Ringkasan Terbaru, Tidak Pernah, atau Ingatkan Saya untuk pengikut baru."
    },
    "S04-07": {
      "label": "Ciutkan Pesan Pengguna yang Disebut",
      "description": "Ciutkan pesan utas multi-sebutan menjadi pratinjau ringkas yang dapat diperluas."
    },
    "S04-08": {
      "label": "Manajemen Daftar Blokir",
      "description": "Lihat dan buka blokir pengguna yang diblokir; tersinkron langsung dengan pengguna yang diblokir di Privasi."
    },
    "S04-09": {
      "label": "Notifikasi Anti-Perundungan",
      "description": "Batasi secara terpisah siapa yang dapat memposting komentar, opini, atau mengirim pesan pribadi."
    },
    "S05-01": {
      "label": "Bersihkan Ruang Penyimpanan",
      "description": "Rebut kembali sampul cache dan data sementara tanpa menghapus unduhan atau akun."
    },
    "S05-02": {
      "label": "Pengaturan Watermark Gambar",
      "description": "Pilih Nonaktif, Tengah Gambar, atau Kanan Bawah untuk gambar yang diekspor/dibagikan."
    },
    "S05-03": {
      "label": "Siapkan Otomatis Paket Instalasi di Wi-Fi",
      "description": "Siapkan pembaruan shell aplikasi terlebih dahulu hanya saat terhubung ke Wi-Fi tanpa kuota."
    },
    "S05-04": {
      "label": "Lompat Otomatis Papan Klip",
      "description": "Tampilkan prompt banner eksplisit saat Anda menempel/fokus dengan tautan KuroTube."
    },
    "S05-05": {
      "label": "Berbagi Cepat Tangkapan Layar",
      "description": "Tombol berbagi cepat setelah tangkapan frame pemutar (mematuhi aturan Brankas/Incognito)."
    },
    "S05-06": {
      "label": "Pengatur Waktu",
      "description": "Jeda pemutaran otomatis setelah Nonaktif, 15, 30, 60, 120 menit, atau durasi Kustom."
    },
    "S06-01": {
      "label": "Kualitas Video di Jaringan Seluler",
      "description": "Otomatis (Direkomendasikan), Kualitas Gambar Lebih Tinggi, atau Hemat Data pada data seluler."
    },
    "S06-02": {
      "label": "Kualitas Video di Wi-Fi",
      "description": "Submenu radio: Otomatis (Direkomendasikan), Kualitas Gambar Lebih Tinggi, atau Hemat Data."
    },
    "S06-03": {
      "label": "Kualitas Audio",
      "description": "Pilih preferensi aliran audio Kualitas Audio Lebih Tinggi atau Normal."
    },
    "S07-01": {
      "label": "Putar Otomatis Video Berikutnya",
      "description": "Secara otomatis lanjut ke video atau episode berikutnya saat pemutaran selesai."
    },
    "S07-02": {
      "label": "Ketuk Dua Kali untuk Mencari",
      "description": "Interval pencarian dari 5 hingga 60 detik (langkah 5 detik), digunakan untuk ketuk dua kali dan tombol panah."
    },
    "S07-03": {
      "label": "Perbesar agar Pas Layar",
      "description": "Mode aspek video bawaan mengisi viewport tanpa bilah letterbox hitam."
    },
    "S07-04": {
      "label": "Gambar-dalam-Gambar",
      "description": "Izinkan pemutaran Gambar-dalam-Gambar mengambang jika didukung browser/perangkat Anda."
    },
    "S08-01": {
      "label": "Mode Hemat Data",
      "description": "Sakelar utama yang menerapkan batas hemat data pada siaran dan unduhan."
    },
    "S08-02": {
      "label": "Kurangi Kualitas Unduhan Cerdas",
      "description": "Batasi unduhan cerdas latar belakang yang direkomendasikan hingga 360p."
    },
    "S08-03": {
      "label": "Kurangi Kualitas Unduhan",
      "description": "Batasi unduhan luring secara otomatis hingga 480p atau lebih rendah."
    },
    "S08-04": {
      "label": "Hanya Unduh melalui Wi-Fi atau Data Tanpa Batas",
      "description": "Jeda unduhan pada jaringan seluler berbayar kecuali secara eksplisit ditimpa."
    },
    "S08-05": {
      "label": "Unggah Hanya melalui Wi-Fi",
      "description": "Antrekan unggahan video kreator pada jaringan seluler hingga Wi-Fi tersedia."
    },
    "S08-06": {
      "label": "Pemutaran Senyap jika Umpan Hanya melalui Wi-Fi",
      "description": "Nonaktifkan pratinjau hover/inline animasi data seluler; muat hanya di Wi-Fi."
    },
    "S08-07": {
      "label": "Pilih Kualitas untuk Setiap Video",
      "description": "Minta pilihan kualitas pada pemutaran seluler alih-alih menggunakan otomatis bawaan."
    },
    "S08-08": {
      "label": "Pengingat Penggunaan Data Seluler",
      "description": "Beri tahu saat siaran bitrate tinggi menggunakan data seluler dalam jumlah besar."
    },
    "S08-09": {
      "label": "Kurangi Kualitas Video",
      "description": "Batasi bitrate/resolusi pemutaran secara dinamis untuk menghemat bandwidth."
    },
    "S09-01": {
      "label": "Kualitas Unduhan",
      "description": "Resolusi luring bawaan: 144p, 240p, 360p, 480p, 720p, 1080p, atau 1440p."
    },
    "S09-02": {
      "label": "Unduh Hanya melalui Wi-Fi",
      "description": "Wajibkan koneksi Wi-Fi sebelum memulai unduhan video baru."
    },
    "S09-03": {
      "label": "Unduhan yang Direkomendasikan",
      "description": "Izinkan KuroTube menyarankan atau mengantrekan pilihan luring cerdas di Wi-Fi."
    },
    "S09-04": {
      "label": "Gunakan Kartu SD",
      "description": "Simpan video luring ke penyimpanan SD yang dapat dilepas saat tersedia di Android."
    },
    "S09-05": {
      "label": "Hapus Semua Unduhan",
      "description": "Hapus semua video luring dengan prompt konfirmasi yang menampilkan jumlah dan ukuran yang dibebaskan."
    },
    "S09-06": {
      "label": "Penyimpanan Tersedia",
      "description": "Bilah visual Penyimpanan Internal (dan Kartu SD jika ada) menggunakan kuota penyimpanan nyata."
    },
    "S10-01": {
      "label": "Tahan untuk Ditinjau",
      "description": "Tahan secara otomatis pesan langsung chat yang ditandai atau berpotensi tidak pantas."
    },
    "S10-02": {
      "label": "Penggemar Teratas (Papan Peringkat)",
      "description": "Tampilkan papan peringkat Penggemar Teratas selama siaran langsung dan pemutaran perdana kanal."
    },
    "S10-03": {
      "label": "EXP Waktu Tonton",
      "description": "Dapatkan dan berikan EXP waktu tonton langsung untuk lencana musiman."
    },
    "S10-04": {
      "label": "Perayaan Superchat & Stiker",
      "description": "Tampilkan animasi perayaan untuk stiker superchat virtual di langsung chat."
    },
    "S11-01": {
      "label": "Pemutar Aksesibilitas",
      "description": "Jaga kontrol pemutar tetap terlihat lebih lama dengan kontrol lewati/takarir yang jelas dan dapat difokuskan."
    },
    "S12-01": {
      "label": "Bantuan",
      "description": "Buka Tanya jawab Pusat Bantuan dengan pencarian instan dan panduan topik."
    },
    "S12-02": {
      "label": "Kebijakan Privasi KuroTube",
      "description": "Baca cara KuroTube melindungi akun, data lokal, dan kontrol privasi Anda.",
      "submenuGroupLabel": "Pusat Informasi"
    },
    "S12-03": {
      "label": "Ketentuan Layanan KuroTube",
      "description": "Tinjau aturan penggunaan, kepemilikan kreator, dan panduan koin virtual.",
      "submenuGroupLabel": "Pusat Informasi"
    },
    "S12-04": {
      "label": "Kirim Masukan",
      "description": "Kirim laporan bug atau saran langsung ke basis data untuk ditinjau Admin.",
      "submenuGroupLabel": "Pusat Informasi"
    },
    "S12-05": {
      "label": "Tentang KuroTube",
      "description": "Versi aplikasi, hash build, lisensi sumber terbuka, instalasi PWA, dan Panduan Komunitas.",
      "submenuGroupLabel": "Pusat Informasi"
    }
  },
  "advancedTabs": {
    "adv-account": {
      "title": "Akun",
      "description": "Sub-profil, identitas terhubung, dan status penghapusan"
    },
    "adv-appearance": {
      "title": "Tampilan",
      "description": "Gelap, Terang, AMOLED, Kontras Tinggi, Studio Tema & gerakan"
    },
    "adv-language-region": {
      "title": "Bahasa",
      "description": "Bahasa aplikasi dan terjemahan postingan AI"
    },
    "adv-player": {
      "title": "Pemutar",
      "description": "Kecepatan, pengulangan, pintasan keyboard yang dapat dipetakan ulang, dan gestur"
    },
    "adv-audio": {
      "title": "Audio",
      "description": "SFX, preset equalizer, normalisasi volume, dan trek audio"
    },
    "adv-subtitles": {
      "title": "Subtitle",
      "description": "Ukuran takarir, opasitas latar, bilingual, SDH, AD & Bahasa Isyarat"
    },
    "adv-danmaku": {
      "title": "Danmaku",
      "description": "Kepadatan, opasitas, kecepatan danmaku, dan tautan Spoiler Guard"
    },
    "adv-background-playback": {
      "title": "Pemutaran latar",
      "description": "Mode hanya audio dan kontrol putar latar"
    },
    "adv-data-storage": {
      "title": "Data dan penyimpanan",
      "description": "Hapus otomatis riwayat, pembersihan cache, tingkat kinerja, ekspor/impor"
    },
    "adv-notifications": {
      "title": "Notifikasi",
      "description": "Jam tenang, zona waktu, batas frekuensi, dan Ringkasan Cerdas"
    },
    "adv-privacy": {
      "title": "Privasi",
      "description": "Incognito, Brankas Pribadi, langganan, suka, dan daftar blokir"
    },
    "adv-security": {
      "title": "Keamanan",
      "description": "Kata sandi, 2FA/TOTP, Passkeys, PIN Kunci Aplikasi, sesi aktif & log audit"
    },
    "adv-parental-controls": {
      "title": "Kontrol orang tua",
      "description": "Mode Anak, laporan anak mingguan, dan kunci PIN Shorts/waktu"
    },
    "adv-about": {
      "title": "Tentang",
      "description": "Ketentuan, Kebijakan Privasi, Panduan Komunitas, Masukan, Lisensi"
    }
  },
  "validation": {
    "nicknameLength": "Nama Panggilan harus 2 hingga 24 karakter",
    "nicknameProhibited": "Nama Panggilan mengandung kata yang dicadangkan atau dilarang",
    "payloadObject": "Payload pengaturan harus berupa objek",
    "invalidGender": "Pilihan jenis kelamin tidak sah",
    "futureDob": "Tanggal lahir tidak boleh di masa depan",
    "signatureMax": "Panjang maksimum tanda tangan pribadi adalah 120 karakter",
    "invalidCertification": "Status sertifikasi tidak sah",
    "breakIntervalRange": "Interval istirahat harus antara 5 dan 240 menit",
    "shortsLimitRange": "Batas Shorts harus antara 5 dan 360 menit",
    "invalidRepliesAudience": "Tidak sah Balasan & @ audience option",
    "invalidLikesAudience": "Tidak sah Suka audience option",
    "invalidFollowersOption": "Tidak sah Pengikut Baru option",
    "invalidFieldAudience": "Nilai audiens {field} tidak sah",
    "invalidBlocklistArray": "Array kata kunci daftar blokir tidak sah",
    "invalidWatermark": "Penempatan watermark tidak sah",
    "invalidDefaultImageQuality": "Kualitas gambar bawaan tidak sah",
    "invalidTimerOption": "Opsi pengatur waktu tidak sah",
    "customTimerRange": "Menit pengatur waktu kustom harus antara 1 dan 600",
    "invalidSleepReminder": "Opsi pengingat tidur tidak sah",
    "invalidMobileQuality": "Kualitas jaringan seluler tidak sah",
    "invalidWifiQuality": "Kualitas Wi-Fi tidak sah",
    "invalidAudioQuality": "Kualitas audio tidak sah",
    "doubleTapRange": "Pencarian ketuk dua kali harus 5 hingga 60 detik (langkah 5)",
    "invalidSingleColAutoplay": "Opsi putar otomatis kolom tunggal tidak sah",
    "invalidHomepageAutoplay": "Opsi putar otomatis beranda tidak sah",
    "invalidPipSize": "Opsi ukuran PiP tidak sah",
    "invalidAudioDynamic": "Mode dinamis audio tidak sah",
    "invalidColorFilter": "Mode filter warna tidak sah",
    "invalidDownloadRes": "Resolusi unduhan tidak sah",
    "invalidHideControlsDelay": "Penundaan sembunyikan kontrol pemutar tidak sah",
    "invalidThemeMode": "Mode tema tidak sah",
    "invalidMotionMode": "Mode gerakan tidak sah",
    "invalidLanguage": "Pilihan bahasa tidak sah",
    "invalidAiTranslation": "Pengaturan terjemahan AI tidak sah",
    "fontScaleRange": "Skala font harus antara 85% dan 200%",
    "unknownGroup": "Grup pengaturan tidak dikenal: {groupId}"
  }
};

export const idHelpTopics: Record<string, IdHelpTopicSeed> = {
  "art-akun-1": {
    "title": "Cara Mendaftarkan Akun Baru dan Autentikasi di KuroTube",
    "summary": "KuroTube menawarkan onboarding fleksibel bagi penonton baru. Anda dapat mendaftarkan akun resmi menggunakan integrasi masuk Google terverifikasi atau langsung menjelajahi konten lewat Mode Tamu tanpa mendaftar terlebih dahulu.",
    "prerequisites": "Koneksi internet aktif dan akun Google aktif jika Anda ingin menyinkronkan data antar perangkat.",
    "notes": "Untuk pengguna Mode Tamu, semua data disimpan secara lokal di perangkatmu. Kamu dapat menautkan akun Google resmi kapan saja di Pengaturan Akun tanpa kehilangan riwayat tonton lokal.",
    "steps": [
      {
        "title": "Buka Menu Navigasi Pengguna",
        "description": "Di halaman beranda KuroTube, ketuk ikon Profil Pengguna di pojok kanan atas atau geser dari tepi kiri untuk membuka laci navigasi.",
        "keywords": [
          "Profil Pengguna",
          "Menu Laci",
          "KuroTube"
        ]
      },
      {
        "title": "Pilih Metode Autentikasi Anda",
        "description": "Ketuk Masuk dengan Google untuk sinkronisasi otomatis lewat Google Credential Manager, atau ketuk Jelajahi sebagai Tamu jika Anda ingin langsung menonton video tanpa kredensial.",
        "keywords": [
          "Masuk dengan Google",
          "Pengelola Kredensial",
          "Mode Tamu"
        ]
      },
      {
        "title": "Konfirmasi Persetujuan dan Otorisasi Akun",
        "description": "Ikuti prompt otorisasi Masuk Sekali Ketuk. Setelah verifikasi selesai, profil Anda menjadi aktif dengan akses ke riwayat dan daftar putar.",
        "keywords": [
          "Masuk Satu Ketukan",
          "Otorisasi Akun",
          "Profil Pengguna"
        ]
      }
    ]
  },
  "art-akun-2": {
    "title": "Panduan Memperbarui Nama Tampilan, Handle Pengguna, dan Foto Avatar Kanal",
    "summary": "Setiap kreator dan penggemar anime di KuroTube dapat menyesuaikan identitas kanal mereka untuk membangun kehadiran yang khas dan mudah dikenali di komunitas.",
    "prerequisites": "Akun pengguna yang sudah masuk dengan gambar 1:1 JPG, PNG, atau WebP untuk avatar.",
    "notes": "Perubahan handle kanal dibatasi dua kali setiap 14 hari agar tautan kanal Anda tetap konsisten.",
    "steps": [
      {
        "title": "Buka Halaman Kanal Anda",
        "description": "Ketuk tab Profil di bilah navigasi bawah, lalu pilih Kanal Anda.",
        "keywords": [
          "Profil",
          "Kanalmu",
          "Identitas"
        ]
      },
      {
        "title": "Buka Formulirulir Pengeditan Identitas",
        "description": "Ketuk Edit Profil di bawah kartu nama kanal Anda untuk membuka editor profil.",
        "keywords": [
          "Edit Profil",
          "Formulir"
        ]
      },
      {
        "title": "Perbarui Detail dan Unggah Avatar Baru",
        "description": "Masukkan Nama Tampilan baru dan Handle Kanal yang unik (format @nama pengguna). Ketuk ikon kamera pada foto profil Anda untuk memilih avatar baru dari perangkat.",
        "keywords": [
          "Nama Tampilan",
          "Handle Kanal",
          "Avatar"
        ]
      },
      {
        "title": "Simpan Perubahan Anda",
        "description": "Periksa teks bio dan foto yang dipilih, lalu ketuk Simpan Perubahan. Pembaruan langsung berlaku di seluruh KuroTube.",
        "keywords": [
          "Simpan Perubahan",
          "Jaringan KuroTube"
        ]
      }
    ]
  },
  "art-akun-3": {
    "title": "Prosedur Pemulihan Kata Sandi dan Penanganan Akun Terkunci",
    "summary": "Jika Anda lupa kata sandi atau akun Anda terkunci sementara demi keamanan, KuroTube menyediakan pemulihan mandiri berbasis surel terenkripsi.",
    "prerequisites": "Akses ke kotak masuk alamat surel yang terdaftar pada akun KuroTube Anda.",
    "notes": "Jika surel pemulihan tidak ada di kotak masuk utama Anda, periksa folder Spam atau Promosi.",
    "steps": [
      {
        "title": "Buka Pemulihan Akun",
        "description": "Pada dialog masuk, ketuk tautan Lupa Kata Sandi? di bawah kolom input.",
        "keywords": [
          "Lupa Kata Sandi?",
          "Pemulihan Akun"
        ]
      },
      {
        "title": "Kirim Permintaan Tautan Reset",
        "description": "Masukkan alamat surel terdaftar Anda dan ketuk Kirim Tautan Pemulihan.",
        "keywords": [
          "Surel Terdaftar",
          "Kirim Tautan Pemulihan"
        ]
      },
      {
        "title": "Verifikasi Menggunakan Tautan Keamanan",
        "description": "Buka aplikasi emailmu, temukan pesan resmi dari Keamanan KuroTeam, dan klik tautan verifikasi dalam jendela validitas 15 menitnya.",
        "keywords": [
          "Keamanan KuroTeam",
          "Tautan Verifikasi",
          "Kedaluwarsa 15 Menit"
        ]
      },
      {
        "title": "Buat Kata Sandi Baru yang Kuat",
        "description": "Pilih kata sandi baru dengan minimal 8 karakter yang menggabungkan huruf besar, angka, dan simbol khusus.",
        "keywords": [
          "Kata Sandi Kuat",
          "8 Karakter",
          "Simbol Khusus"
        ]
      }
    ]
  },
  "art-akun-4": {
    "title": "Mengelola Banyak Akun dan Beralih Profil Kanal Kreator",
    "summary": "Pengguna yang mengelola banyak kanal anime (seperti kanal kurasi musik dan permainan) dapat beralih profil dengan lancar tanpa berulang kali keluar dan masuk.",
    "notes": "Preferensi notifikasi dikelola secara terpisah untuk setiap profil kanal.",
    "steps": [
      {
        "title": "Buka Pengalih Akun",
        "description": "Buka laci navigasi, lalu ketuk panah kecil di samping nama profil utama Anda.",
        "keywords": [
          "Laci",
          "Pengalih Akun",
          "Profil Utama"
        ]
      },
      {
        "title": "Pilih Akun atau Tambah yang Baru",
        "description": "Ketuk profil kanal tersimpan lain dari daftar, atau ketuk Tambah Akun untuk menautkan akun tambahan.",
        "keywords": [
          "Tambah Akun",
          "Daftar Kanal"
        ]
      },
      {
        "title": "Konfirmasi Pergantian Sesi",
        "description": "KuroTube langsung memuat konfigurasi, riwayat, dan izin kanal yang dipilih.",
        "keywords": [
          "Beralih Sesi",
          "Izin"
        ]
      }
    ]
  },
  "art-akun-5": {
    "title": "Cara Memverifikasi Alamat Surel Baru Setelah Pendaftaran",
    "summary": "Memverifikasi surel Anda memungkinkan Anda memulihkan akun, menerima peringatan keamanan, dan membuka fitur unggah dan komentar lengkap di KuroTube.",
    "notes": "Tautan verifikasi tetap berlaku selama 24 jam dan dapat dikirim ulang dari Pengaturan Akun.",
    "steps": [
      {
        "title": "Periksa Kotak Masuk Surel Terdaftar Anda",
        "description": "Buka kotak masuk surel terdaftar Anda dan cari pesan Konfirmasi Surel KuroTube resmi.",
        "keywords": [
          "Verifikasi Surel",
          "Kotak Masuk"
        ]
      },
      {
        "title": "Klik Konfirmasi atau Masukkan Kode",
        "description": "Ketuk Verifikasi Sekarang di dalam surel atau masukkan kode konfirmasi 6 digit dalam dialog verifikasi aplikasi.",
        "keywords": [
          "Kode Konfirmasi",
          "Verifikasi Sekarang"
        ]
      }
    ]
  },
  "art-akun-6": {
    "title": "Aturan Memilih Handle @nama pengguna yang Unik dan Tautan Kanal Kustom",
    "summary": "Handle kanal memungkinkan penonton menemukan kanal Anda langsung dengan awalan @ dan memberi Anda URL pendek kustom yang rapi.",
    "notes": "Handle yang pernah digunakan dilepas setelah masa jeda 14 hari.",
    "steps": [
      {
        "title": "Buka Pengaturan Handle di Edit Profil",
        "description": "Buka Profil > Edit Profil dan temukan kolom Handle Kanal.",
        "keywords": [
          "Handle Kanal",
          "URL Pendek"
        ]
      },
      {
        "title": "Gunakan Karakter yang Diizinkan Sistem",
        "description": "Gunakan 3 hingga 30 karakter dengan huruf kecil, angka, titik, garis bawah, atau tanda hubung tanpa spasi.",
        "keywords": [
          "Karakter yang Diizinkan",
          "Nama Pengguna Unik"
        ]
      }
    ]
  },
  "art-akun-7": {
    "title": "Mengunggah dan Menyesuaikan Banner Header Kanal Kreator Anda",
    "summary": "Banner kanal memberikan branding visual lebar di bagian atas halaman kanal Anda di ponsel dan tablet.",
    "prerequisites": "Siapkan gambar minimal 2048x1152 piksel dengan teks penting di tengah area aman.",
    "steps": [
      {
        "title": "Buka Kelola Kanal",
        "description": "Buka Kanalmu dan ketuk Edit Profil atau ikon pensil di area banner.",
        "keywords": [
          "Banner Kanal",
          "Edit Profil"
        ]
      },
      {
        "title": "Pilih dan Potong Gambar Banner",
        "description": "Pilih gambar dari galeri Anda, sesuaikan potongan agar karya utama pas dengan viewport seluler, dan ketuk Simpan.",
        "keywords": [
          "Potong Banner",
          "Area Aman"
        ]
      }
    ]
  },
  "art-akun-8": {
    "title": "Menambahkan Deskripsi Bio, Jadwal Rilis, dan Tautan Media Sosial",
    "summary": "Mengisi bagian Tentang membantu penonton baru memahami fokus konten animemu dan menemukan tautan komunitas resmimu.",
    "steps": [
      {
        "title": "Buka Kolom Tentang di Edit Profil",
        "description": "Buka Profil > Edit Profil dan gulir ke Deskripsi Kanal.",
        "keywords": [
          "Bio Kanal",
          "Tentang Kanal"
        ]
      },
      {
        "title": "Tambah Tautan Resmi dan Simpan",
        "description": "Tulis ringkasan kanal Anda dan tambahkan hingga 5 tautan eksternal terverifikasi seperti X, Discord, atau situs kreator Anda.",
        "keywords": [
          "Tautan Sosial",
          "Jadwal Rilis"
        ]
      }
    ]
  },
  "art-akun-9": {
    "title": "Kelayakan dan Pengajuan Lencana Terverifikasi Kanal",
    "summary": "Tanda centang terverifikasi mengonfirmasi keaslian studio resmi, VTuber, musisi anisong, atau kreator populer di KuroTube.",
    "prerequisites": "Minimal 10.000 pelanggan aktif, profil lengkap, dan unggahan orisinal yang konsisten.",
    "steps": [
      {
        "title": "Periksa Kelayakan di Kreator Studio",
        "description": "Buka Profil > Kreator Studio > Status Verifikasi untuk memeriksa kriteria kelayakan otomatis.",
        "keywords": [
          "Lencana Terverifikasi",
          "Status Verifikasi"
        ]
      },
      {
        "title": "Kirim Formulir Tinjauan Keaslianulir",
        "description": "Lampirkan bukti identitas merek atau tautan portofolio resmi, dan tunggu 5–7 hari kerja untuk ditinjau KuroTeam.",
        "keywords": [
          "Tinjauan Keaslian",
          "KuroTeam"
        ]
      }
    ]
  },
  "art-akun-10": {
    "title": "Perbedaan Fitur Antara Mode Tamu dan Akun Terdaftar",
    "summary": "Pahami perbedaan antara menjelajah sebagai Tamu dan masuk dengan akun resmi agar Anda dapat memilih yang sesuai kebutuhan Anda.",
    "steps": [
      {
        "title": "Periksa Kemampuan Mode Tamu",
        "description": "Di Mode Tamu, kamu dapat menonton video 60FPS secara bebas, mencari konten, dan menyimpan riwayat lokal di satu perangkat.",
        "keywords": [
          "Mode Tamu",
          "Riwayat Lokal"
        ]
      },
      {
        "title": "Buka Fitur Lengkap dengan Masuk",
        "description": "Masuk untuk berlangganan kanal, memposting Danmaku, menggunakan KuroCoin, dan menyinkronkan daftar putar ke cloud.",
        "keywords": [
          "Akun Resmi",
          "Sinkronisasi Cloud"
        ]
      }
    ]
  },
  "art-akun-11": {
    "title": "Memigrasikan Riwayat Mode Tamu dan Daftar Tersimpan ke Akun Baru",
    "summary": "Saat kamu meningkatkan dari Mode Tamu ke akun resmi, riwayat tonton lokal terbarumu dan daftar tersimpan digabungkan dengan rapi.",
    "steps": [
      {
        "title": "Masuk dari Sesi Tamu yang Aktif",
        "description": "Buka Laci atau Profil saat dalam sesi Tamu, lalu ketuk Masuk atau Daftar.",
        "keywords": [
          "Migrasi Data",
          "Sesi Tamu"
        ]
      },
      {
        "title": "Setujui Penggabungan Data Lokal",
        "description": "Saat diminta, pilih Gabungkan Riwayat Lokal untuk memindahkan Tonton Nanti dan riwayat perangkat ke akun Anda.",
        "keywords": [
          "Gabungkan Riwayat",
          "Tonton Nanti"
        ]
      }
    ]
  },
  "art-akun-12": {
    "title": "Mengubah Bahasa Antarmuka Aplikasi Antara Bahasa Indonesia dan Inggris",
    "summary": "KuroTube mendukung peralihan bahasa langsung secara instan di seluruh antarmuka tanpa memulai ulang aplikasi.",
    "steps": [
      {
        "title": "Buka Pengaturan Tampilan",
        "description": "Buka Pengaturan dari bilah samping atau menu profil, lalu pilih Tampilan & Aplikasi.",
        "keywords": [
          "Pengaturan Bahasa",
          "Tampilan & Aplikasi"
        ]
      },
      {
        "title": "Pilih Bahasa Pilihanmu",
        "description": "Pilih English atau Bahasa Indonesia dalam pemilih bahasa. Semua label navigasi dan menu langsung diperbarui.",
        "keywords": [
          "Bahasa Indonesia",
          "Inggris"
        ]
      }
    ]
  },
  "art-akun-13": {
    "title": "Cara Meminta Penghapusan Akun Permanen dan Masa Tenggang 14 Hari",
    "summary": "Pengguna dapat menghapus akun dan data pribadi mereka secara permanen dengan masa tenggang 14 hari yang melindungi dari penghapusan tidak sengaja.",
    "notes": "Selama masa tenggang 14 hari, Anda dapat membatalkan penghapusan kapan saja dengan masuk kembali.",
    "steps": [
      {
        "title": "Akses Opsi Penghapusan di Pengaturan",
        "description": "Buka Pengaturan > Akun & Keamanan dan gulir ke Zona Bahaya di bagian bawah.",
        "keywords": [
          "Hapus Akun",
          "Zona Bahaya"
        ]
      },
      {
        "title": "Konfirmasi Jadwal Penghapusan",
        "description": "Ketuk Minta Penghapusan Akun dan selesaikan verifikasi. Akun memasuki masa tunggu 14 hari sebelum penghapusan permanen.",
        "keywords": [
          "Masa Tenggang 14 Hari",
          "Penghapusan Permanen"
        ]
      }
    ]
  },
  "art-akun-14": {
    "title": "Membatalkan Permintaan Penghapusan Akun Sebelum Batas Waktu",
    "summary": "Jika Anda berubah pikiran setelah menjadwalkan penutupan akun, Anda dapat memulihkan akun Anda dalam satu ketukan.",
    "steps": [
      {
        "title": "Masuk Kembali ke Akun yang Dijadwalkan",
        "description": "Masuk menggunakan surel dan kata sandi Anda sebelum tanggal penghapusan yang dijadwalkan.",
        "keywords": [
          "Batalkan Penghapusan Akun",
          "Reaktivasi"
        ]
      },
      {
        "title": "Ketuk Batalkan Penghapusan",
        "description": "Buka Pengaturan > Akun & Keamanan dan ketuk Batalkan Penghapusan Akun untuk memulihkan semua layanan.",
        "keywords": [
          "Pemulihan Akun",
          "Reaktivasi"
        ]
      }
    ]
  },
  "art-akun-15": {
    "title": "Mengunduh Salinan Data Pribadi dan Arsip Aktivitas Anda",
    "summary": "Ekspor data memungkinkan Anda mencadangkan riwayat tonton, komentar, dan metadata video dalam format JSON atau CSV.",
    "steps": [
      {
        "title": "Buka Pengaturan Privasi & Data",
        "description": "Buka Pengaturan > Privasi & Data dan pilih Ekspor Data Saya.",
        "keywords": [
          "Ekspor Data",
          "Arsip Pribadi"
        ]
      },
      {
        "title": "Pilih Kategori dan Unduh Berkas",
        "description": "Centang kategori data yang akan disertakan dan ketuk Buat Arsip. Tautan unduhan dikirim ke surel terverifikasi Anda.",
        "keywords": [
          "JSON",
          "CSV",
          "Unduh Arsip"
        ]
      }
    ]
  },
  "art-akun-16": {
    "title": "Menautkan dan Mengubah Alamat Surel Utama di KuroTube",
    "summary": "Memperbarui surel utama Anda memastikan peringatan keamanan dan notifikasi tetap tiba jika kotak masuk lama Anda tidak lagi digunakan.",
    "steps": [
      {
        "title": "Buka Pengaturan Akun & Keamanan",
        "description": "Buka Pengaturan dan pilih Surel Terdaftar di bagian atas tab Akun & Keamanan.",
        "keywords": [
          "Ubah Surel",
          "Surel Utama"
        ]
      },
      {
        "title": "Verifikasi Kepemilikan Surel Lama dan Baru",
        "description": "Konfirmasi melalui OTP yang dikirim ke surel lama Anda, lalu klik tautan aktivasi di kotak masuk baru Anda.",
        "keywords": [
          "Verifikasi Surel Baru",
          "OTP"
        ]
      }
    ]
  },
  "art-akun-17": {
    "title": "Mengelola Status Daring Profil dan Ketersediaan Komunitas",
    "summary": "Anda dapat mengontrol apakah titik indikator daring hijau pada avatar Anda terlihat oleh kreator dan teman.",
    "steps": [
      {
        "title": "Buka Pengaturan Privasi Profil",
        "description": "Buka Profil > Pengaturan > Privasi & Data.",
        "keywords": [
          "Status Daring",
          "Privasi Profil"
        ]
      },
      {
        "title": "Aktifkan atau Nonaktifkan Indikator Kehadiran",
        "description": "Aktifkan atau nonaktifkan Tampilkan Status Daring sesuai preferensi privasi Anda.",
        "keywords": [
          "Titik Hijau",
          "Privasi"
        ]
      }
    ]
  },
  "art-akun-18": {
    "title": "Menyinkronkan Profil dan Preferensi Antar Ponsel dan Tablet",
    "summary": "Daftar putar, progres pemutaran, dan preferensi tampilan otomatis tersinkron saat Anda masuk di perangkat lain.",
    "steps": [
      {
        "title": "Gunakan Akun Google atau Surel yang Sama",
        "description": "Pastikan kedua perangkat masuk ke ID akun KuroTube yang sama.",
        "keywords": [
          "Sinkronisasi",
          "Multi-Perangkat"
        ]
      },
      {
        "title": "Tarik ke Bawah untuk Memperbarui Data",
        "description": "Tarik ke bawah untuk memperbarui di Profil atau Beranda agar langsung memuat progres tonton terbaru Anda.",
        "keywords": [
          "Tarik untuk Menyegarkan",
          "Progres Tontonan"
        ]
      }
    ]
  },
  "art-akun-19": {
    "title": "Mengubah Kata Sandi Akun Secara Berkala di Pengaturan Keamanan",
    "summary": "Memperbarui kata sandi secara berkala membantu melindungi akun kreator dari kebocoran kredensial pada layanan pihak ketiga.",
    "steps": [
      {
        "title": "Buka Formulir Ubah Kata Sandiulir",
        "description": "Buka Pengaturan > Akun & Keamanan dan temukan panel Ubah Kata Sandi.",
        "keywords": [
          "Ubah Kata Sandi",
          "Keamanan Akun"
        ]
      },
      {
        "title": "Masukkan Kata Sandi Lama dan Baru",
        "description": "Masukkan kata sandi lama Anda, ketik kata sandi baru minimal 8 karakter dan konfirmasikan, lalu ketuk Simpan.",
        "keywords": [
          "Kata Sandi Saat Ini",
          "Kata Sandi Baru"
        ]
      }
    ]
  },
  "art-akun-20": {
    "title": "Mengonfigurasi Kartu Profil Publik di Halaman Kanalmu",
    "summary": "Kartu profil publik Anda menampilkan jumlah pelanggan, total video, dan ringkasan singkat yang terlihat oleh pengunjung.",
    "steps": [
      {
        "title": "Pratinjau Kanal Publik Anda",
        "description": "Buka Profil dan ketuk Lihat Kanal untuk memeriksa tampilan kanal Anda bagi pengunjung.",
        "keywords": [
          "Lihat Kanal",
          "Kartu Profil"
        ]
      },
      {
        "title": "Sesuaikan Tata Letak dan Visibilitas",
        "description": "Gunakan sakelar privasi untuk menentukan apakah daftar langganan dan video yang disukai Anda muncul di tab publik.",
        "keywords": [
          "Tab Publik",
          "Visibilitas"
        ]
      }
    ]
  },
  "art-akun-21": {
    "title": "Menambahkan Nomor Telepon Cadangan untuk Pemulihan Darurat",
    "summary": "Nomor ponsel aktif berfungsi sebagai cadangan cepat jika Anda kehilangan akses ke kotak masuk surel utama.",
    "steps": [
      {
        "title": "Buka Pengaturan Keamanan Akun",
        "description": "Buka Pengaturan > Akun & Keamanan dan pilih Telepon Pemulihan.",
        "keywords": [
          "Nomor Telepon",
          "Pemulihan Darurat"
        ]
      },
      {
        "title": "Verifikasi Kode SMS 6 Digit",
        "description": "Masukkan nomor telepon Anda dengan kode negara (mis. +62) dan kirim kode SMS 6 digit.",
        "keywords": [
          "Kode SMS",
          "Kode Negara"
        ]
      }
    ]
  },
  "art-akun-22": {
    "title": "Handling Temporary Akun Suspension Notices",
    "summary": "Pahami alasan penangguhan sementara dan cara mengajukan banding resmi jika pembatasan dipicu secara keliru.",
    "steps": [
      {
        "title": "Baca Alasan Pemberitahuan",
        "description": "Tinjau detail pembatasan yang dikirim ke surel terdaftar Anda atau ditampilkan di banner masuk.",
        "keywords": [
          "Akun Ditangguhkan",
          "Pelanggaran Kebijakan"
        ]
      },
      {
        "title": "Ajukan Banding melalui Formulir Dukunganulir",
        "description": "Ketuk Ajukan Banding dan jelaskan konteksnya dengan jelas agar moderator dapat meninjau status akun Anda.",
        "keywords": [
          "Kirim Banding",
          "Moderator"
        ]
      }
    ]
  },
  "art-akun-23": {
    "title": "Mengatur Preferensi Zona Waktu dan Format Tanggal Tayang Perdana",
    "summary": "Pengaturan zona waktu memastikan hitung mundur Pemutaran Perdana anime dan jadwal rilis episode baru mencerminkan waktu lokal Anda secara akurat.",
    "steps": [
      {
        "title": "Buka Pengaturan Tampilan & Aplikasi",
        "description": "Buka Pengaturan > Tampilan & Aplikasi dan temukan Zona Waktu.",
        "keywords": [
          "Zona Waktu",
          "Waktu Lokal"
        ]
      },
      {
        "title": "Aktifkan Deteksi Perangkat Otomatis",
        "description": "Pilih Ikuti Zona Waktu Sistem atau pilih zona secara manual seperti Asia/Jakarta (GMT+7).",
        "keywords": [
          "GMT+7",
          "Jadwal Tayang Perdana"
        ]
      }
    ]
  },
  "art-akun-24": {
    "title": "Mengelola Akun Merek Bisnis, Agensi VTuber, dan Label Musik",
    "summary": "Akun merek memungkinkan banyak pengelola mengoperasikan kanal resmi tanpa membagikan kata sandi pemilik utama.",
    "steps": [
      {
        "title": "Ubah menjadi Kanal Merek di Studio",
        "description": "Buka Kreator Studio > Pengaturan Kanal > Izin Tim.",
        "keywords": [
          "Akun Merek",
          "Agensi VTuber"
        ]
      },
      {
        "title": "Undang Manajer atau Editor Tepercaya",
        "description": "Masukkan surel anggota tim dan tetapkan peran mereka sebagai Manajer, Editor, atau Penampil Analitik.",
        "keywords": [
          "Peran Tim",
          "Editor Kanal"
        ]
      }
    ]
  },
  "art-akun-25": {
    "title": "Mengatasi Kegagalan Masuk Sekali Ketuk Google di Android",
    "summary": "Jika prompt masuk Google gagal muncul atau memuat akun Anda, ikuti langkah pemecahan masalah Credential Manager ini.",
    "steps": [
      {
        "title": "Pastikan Layanan Google Putar Terpasang dan Aktif",
        "description": "Periksa pembaruan Layanan Google Putar di perangkat Android Anda dan pastikan setidaknya satu akun Google sudah masuk.",
        "keywords": [
          "Google Putar Services",
          "Satu Ketukan"
        ]
      },
      {
        "title": "Gunakan Masuk Surel Alternatif",
        "description": "Jika masalah berlanjut pada perangkat non-GMS, gunakan Masuk dengan Surel & Kata Sandi pada layar login.",
        "keywords": [
          "Login Alternatif",
          "Kata Sandi Surel"
        ]
      }
    ]
  },
  "art-akun-26": {
    "title": "Keluar dengan Aman di Perangkat Bersama",
    "summary": "Selalu keluar setelah menggunakan ponsel atau tablet pinjaman agar riwayat tonton dan saldo KuroCoin Anda tetap terlindungi.",
    "steps": [
      {
        "title": "Buka Menu Akun di Pojok Kanan Atas",
        "description": "Ketuk avatar profil Anda di header atau buka tab Profil di bilah navigasi bawah.",
        "keywords": [
          "Keluar",
          "Perangkat Bersama"
        ]
      },
      {
        "title": "Pilih Keluar dan Hapus Cache Sesi",
        "description": "Ketuk Keluar. Aplikasi menghapus token sesi aktifmu dan kembali dengan aman ke Mode Tamu.",
        "keywords": [
          "Keluar",
          "Token Sesi"
        ]
      }
    ]
  },
  "art-nonton-1": {
    "title": "Panduan Menonton Anime 60FPS Ultra HD dan Pengaturan Resolusi",
    "summary": "KuroTube dibuat untuk memutar anime dan animasi aksi pada frame rate tinggi 60FPS asli, memberikan koreografi pertarungan dan efek visual yang terasa jauh lebih halus daripada pemutar standar.",
    "prerequisites": "Kecepatan koneksi internet minimum 10 Mbps untuk 1080p 60FPS dan 25 Mbps untuk 4K UHD.",
    "notes": "Jika kecepatan internet Anda berfluktuasi, KuroTube secara cerdas mengaktifkan siaran bitrate adaptif agar pemutaran tetap lancar.",
    "steps": [
      {
        "title": "Buka Pengaturan Pemutar Video",
        "description": "Saat video diputar, ketuk layar untuk menampilkan kontrol pemutar, lalu ketuk ikon Gir (Pengaturan) di pojok kanan atas.",
        "keywords": [
          "Kontrol Pemutar",
          "Ikon Roda Gigi",
          "Pengaturan"
        ]
      },
      {
        "title": "Pilih Menu Kualitas Video",
        "description": "Di menu pop-naik, pilih Kualitas Video. Kamu akan melihat daftar resolusi yang tersedia dengan label 60FPS.",
        "keywords": [
          "Kualitas Video",
          "Resolusi 60FPS",
          "1080p60"
        ]
      },
      {
        "title": "Terapkan Resolusi Pilihan",
        "description": "Pilih 1080p 60FPS atau 4K 60FPS. Pemutar bertransisi dengan mulus tanpa mengganggu pemutaran audio.",
        "keywords": [
          "1080p 60FPS",
          "4K 60FPS",
          "Buffering Mulus"
        ]
      }
    ]
  },
  "art-nonton-2": {
    "title": "Cara Menggunakan Gambar-in-Gambar (PiP) dan Mini Player",
    "summary": "Gambar-in-Gambar (PiP) memungkinkanmu menonton episode anime di jendela mini melayang sambil menggunakan aplikasi lain atau menjelajahi KuroTube.",
    "prerequisites": "Izin Gambar-in-Gambar (PiP) diaktifkan di pengaturan sistem perangkat Android-mu.",
    "notes": "Untuk menutup jendela PiP, cukup seret ke X tutup di bagian bawah layar Anda.",
    "steps": [
      {
        "title": "Putar Video dalam Tampilan Standar atau Layar Penuh",
        "description": "Mulai putar video anime pilihan Anda, lalu ketuk layar untuk menampilkan bilah kontrol pemutar.",
        "keywords": [
          "Bilah Kontrol",
          "Video Anime"
        ]
      },
      {
        "title": "Ketuk Ikon Gambar-in-Gambar",
        "description": "Ketuk tombol PiP (layar ganda) di kontrol pemutar bawah, atau tekan tombol/gestur Beranda Android Anda saat pemutaran aktif.",
        "keywords": [
          "Ikon PiP",
          "Layar Ganda",
          "Tombol Beranda"
        ]
      },
      {
        "title": "Pindahkan dan Ubah Ukuran Jendela Mini",
        "description": "Seret jendela mengambang ke sudut layar mana pun atau ubah ukurannya menggunakan gestur cubit dua jari.",
        "keywords": [
          "Jendela Melayang",
          "Cubit untuk Zoom"
        ]
      }
    ]
  },
  "art-nonton-3": {
    "title": "Mode Teater dan Pengaturan Rotasi Otomatis Layar",
    "summary": "Mode Teater memberikan bingkai tontonan sinematik dengan memperlebar pemutar di seluruh viewport tanpa menyembunyikan komentar atau deskripsi.",
    "notes": "Anda dapat mengunci orientasi layar untuk mencegah rotasi tidak sengaja menggunakan sakelar Kunci Rotasi di menu pemutar cepat.",
    "steps": [
      {
        "title": "Buka Kontrol Tampilan Video",
        "description": "Ketuk layar video yang sedang diputar dan temukan ikon Mode Teater di sisi kanan bilah kontrol.",
        "keywords": [
          "Mode Teater",
          "Kontrol Video"
        ]
      },
      {
        "title": "Beralih ke Orientasi Layar Penuh Sinematik",
        "description": "Ketuk tombol Layar Penuh atau putar ponsel Anda ke orientasi lanskap jika Rotasi Otomatis sistem diaktifkan.",
        "keywords": [
          "Layar Penuh",
          "Putar Otomatis",
          "Lanskap"
        ]
      }
    ]
  },
  "art-nonton-4": {
    "title": "Mengonfigurasi Subtitel, Sinkronisasi Waktu, dan Gaya Teks",
    "summary": "KuroTube mendukung subtitle multi-bahasa resmi dan komunitas dengan tipografi tajam yang dapat disesuaikan untuk layar ponsel.",
    "notes": "Jika subtitle tertinggal dari dialog karakter beberapa milidetik, gunakan slider Sinkronisasi Subtitle di menu lanjutan.",
    "steps": [
      {
        "title": "Aktifkan Takarir Tertutup",
        "description": "Ketuk ikon CC pada bilah pemutar untuk mengaktifkan subtitle segera.",
        "keywords": [
          "Ikon CC",
          "Teks Tertutup",
          "Subtitel"
        ]
      },
      {
        "title": "Pilih Bahasa yang Tersedia",
        "description": "Pilih bahasa pilihan Anda, seperti Bahasa Indonesia atau English, dari daftar bahasa subtitle.",
        "keywords": [
          "Indonesia",
          "Inggris",
          "Subtitel Resmi"
        ]
      },
      {
        "title": "Sesuaikan Ukuran Teks dan Kontras Latar",
        "description": "Buka Pengaturan Pemutar > Gaya Subtitel untuk menyesuaikan ukuran font (Kecil, Sedang, Besar) dan kontras bayangan.",
        "keywords": [
          "Gaya Subtitel",
          "Ukuran Font",
          "Bayangan"
        ]
      }
    ]
  },
  "art-nonton-5": {
    "title": "Memilih Trek Audio Ganda (Seiyuu Orisinal vs. Dub Indonesia)",
    "summary": "Judul anime tertentu di KuroTube menyertakan audio multi-trek, memungkinkan Anda beralih antara akting suara Jepang orisinal dan sulih suara Indonesia resmi.",
    "notes": "Ketersediaan audio ganda bergantung pada ketentuan lisensi setiap distributor anime di platform.",
    "steps": [
      {
        "title": "Buka Menu Trek Audio",
        "description": "Ketuk ikon Gir pada kontrol pemutar dan pilih Trek Audio.",
        "keywords": [
          "Ikon Roda Gigi",
          "Trek Audio"
        ]
      },
      {
        "title": "Pilih Bahasa Suara Karakter",
        "description": "Pilih Jepang (Orisinal) atau Indonesia (Dub). Audio langsung beralih tanpa memulai ulang pemutaran dari awal.",
        "keywords": [
          "Audio Jepang",
          "Sulih Suara",
          "Seiyuu Asli"
        ]
      }
    ]
  },
  "art-nonton-6": {
    "title": "Menghemat Data Seluler dan Mengoptimalkan Penggunaan Jaringan",
    "summary": "Untuk mengurangi penggunaan data seluler saat bepergian atau di jaringan berbayar, KuroTube menawarkan mode Hemat Data yang cerdas.",
    "notes": "Setelah perangkat Anda tersambung kembali ke Wi-Fi, kualitas video otomatis kembali ke preferensi tertinggi Anda.",
    "steps": [
      {
        "title": "Buka Pengaturan Aplikasi",
        "description": "Buka Pengaturan dari bilah samping navigasi atau ikon profil Anda.",
        "keywords": [
          "Pengaturan",
          "Penghemat Data"
        ]
      },
      {
        "title": "Aktifkan Mode Hemat Data",
        "description": "Aktifkan sakelar Hemat Data. Ini otomatis membatasi resolusi siaran hingga 480p setiap kali jaringan seluler terdeteksi.",
        "keywords": [
          "Penghemat Data",
          "Batas 480p",
          "Jaringan Seluler"
        ]
      }
    ]
  },
  "art-nonton-7": {
    "title": "Cara Mengunduh Video dan Menonton Luring",
    "summary": "Anda dapat menyimpan video anime ke penyimpanan lokal aplikasi untuk ditonton kapan saja di pesawat atau di area tanpa sinyal seluler.",
    "prerequisites": "Minimal 500 MB ruang penyimpanan internal kosong di perangkat Anda.",
    "notes": "Video yang diunduh terenkripsi sistem dan tersimpan aman di dalam direktori aplikasi internal KuroTube.",
    "steps": [
      {
        "title": "Pilih Video untuk Diunduh",
        "description": "Buka halaman tonton video anime yang ingin kamu simpan secara lokal.",
        "keywords": [
          "Penyimpanan Lokal",
          "Unduh Video"
        ]
      },
      {
        "title": "Ketuk Tombol Unduh",
        "description": "Di bilah aksi di bawah judul video, ketuk Unduh (Luring). Pilih kualitas unduhan yang kamu inginkan (Standar 480p atau HD 720p).",
        "keywords": [
          "Unduh",
          "Simpan Luring",
          "Kualitas Unduhan"
        ]
      },
      {
        "title": "Akses Video Tersimpan di Perpustakaan Luring",
        "description": "Setelah tersimpan, video dapat diputar kapan saja dari Unduhan Luring di tab Profil tanpa memerlukan data seluler sama sekali.",
        "keywords": [
          "Unduhan Luring",
          "Tanpa Data"
        ]
      }
    ]
  },
  "art-nonton-8": {
    "title": "Mengubah Kecepatan Pemutaran Video dari 0,25x hingga 2,0x",
    "summary": "Sesuaikan kecepatan pemutaran untuk membedah frame animasi sakuga dalam gerak lambat atau mempercepat rekap episode.",
    "steps": [
      {
        "title": "Buka Menu Kecepatan Pemutaran",
        "description": "Ketuk ikon Gir di pemutar dan pilih Kecepatan Pemutaran.",
        "keywords": [
          "Kecepatan Pemutaran",
          "Gerak Lambat"
        ]
      },
      {
        "title": "Pilih Pengali Kecepatan yang Diinginkan",
        "description": "Pilih 0,25x, 0,5x, 1,0x (Normal), 1,25x, 1,5x, atau 2,0x. Nada audio dipertahankan secara otomatis sehingga suara tetap natural.",
        "keywords": [
          "2.0x",
          "Koreksi Nada"
        ]
      }
    ]
  },
  "art-nonton-9": {
    "title": "Menggunakan Gestur Ketuk Dua Kali untuk Maju Cepat dan Mundur",
    "summary": "Lewati adegan atau putar ulang dialog penting secara instan tanpa menyeret bilah progres secara manual.",
    "steps": [
      {
        "title": "Ketuk Dua Kali Sisi Kanan atau Kiri",
        "description": "Ketuk dua kali sisi kanan pemutar untuk melompat maju 10 detik, atau sisi kiri untuk mundur 10 detik.",
        "keywords": [
          "Ketuk Dua Kali",
          "Lompat 10 Detik"
        ]
      },
      {
        "title": "Sesuaikan Durasi Lompatan",
        "description": "Kamu dapat menyesuaikan interval lompatan (5, 10, 15, atau 30 detik) di Pengaturan Pemutar.",
        "keywords": [
          "Interval Lompatan",
          "Gestur Pemutar"
        ]
      }
    ]
  },
  "art-nonton-10": {
    "title": "Mengatur Kecerahan Layar dan Volume dengan Gestur Usap",
    "summary": "Dalam mode layar penuh, usapan vertikal di kedua sisi mengatur kecerahan dan volume audio tanpa membuka panel sistem.",
    "steps": [
      {
        "title": "Usap Sisi Kiri untuk Kecerahan",
        "description": "Dalam mode layar penuh, usap ke atas atau ke bawah pada separuh kiri layar untuk mengatur kecerahan tampilan.",
        "keywords": [
          "Kecerahan Layar",
          "Gestur Usap"
        ]
      },
      {
        "title": "Usap Sisi Kanan untuk Volume Media",
        "description": "Usap ke atas atau ke bawah pada separuh kanan layar untuk menaikkan atau menurunkan volume media Android dengan halus.",
        "keywords": [
          "Volume Media",
          "Sinkronisasi Audio"
        ]
      }
    ]
  },
  "art-nonton-11": {
    "title": "Mengaktifkan Tombol Lewati Intro dan Lewati Outro",
    "summary": "Saat maraton multi-episode, tombol Lewati Intro otomatis membawamu langsung ke cerita utama.",
    "steps": [
      {
        "title": "Aktifkan Penanda Intro di Pengaturan Pemutar",
        "description": "Buka Pengaturan > Pemutaran dan aktifkan Tampilkan Tombol Lewati Intro & Outro.",
        "keywords": [
          "Lewati Intro",
          "Outro",
          "Maraton Nonton"
        ]
      },
      {
        "title": "Ketuk Lewati Saat Lagu Pembuka Dimulai",
        "description": "Tombol Lewati Intro melayang muncul selama 8 detik di awal lagu pembuka.",
        "keywords": [
          "Tombol Lewati",
          "Urutan Pembuka"
        ]
      }
    ]
  },
  "art-nonton-12": {
    "title": "Menavigasi Bab Video dan Stempel Waktu Segmen",
    "summary": "Video berdurasi panjang seperti ulasan anime atau kompilasi OST memiliki penanda bab sehingga kamu dapat langsung melompat ke segmen tertentu.",
    "steps": [
      {
        "title": "Lihat Segmen di Bilah Progres",
        "description": "Perhatikan tanda pembatas di sepanjang bilah progres di bawah pemutar yang menandai batas antar bab.",
        "keywords": [
          "Bab Video",
          "Segmen Progres"
        ]
      },
      {
        "title": "Buka Daftar Bab Lengkap",
        "description": "Ketuk label bab di samping pengatur waktu untuk melihat daftar bab lengkap beserta pratinjau sampul.",
        "keywords": [
          "Daftar Bab",
          "Stempel Waktu"
        ]
      }
    ]
  },
  "art-nonton-13": {
    "title": "Mengaktifkan Mode Putar Ulang Otomatis untuk Video Musik",
    "summary": "Dengarkan lagu pembuka anime, OST, atau remix favoritmu secara berulang terus-menerus dengan mengaktifkan mode Putar Ulang.",
    "steps": [
      {
        "title": "Buka Opsi Tambahan Pemutar",
        "description": "Ketuk ikon Gir saat memutar video musik atau klip apa pun.",
        "keywords": [
          "Putar Ulang Video",
          "Pemutaran Berulang"
        ]
      },
      {
        "title": "Aktifkan Sakelar Putar Ulang",
        "description": "Aktifkan Putar Ulang. Video akan dimulai lagi dari 0:00 secara mulus begitu selesai.",
        "keywords": [
          "Musik Anime",
          "Ulangi"
        ]
      }
    ]
  },
  "art-nonton-14": {
    "title": "Mengonfigurasi Putar Otomatis Episode Berikutnya",
    "summary": "Putar Otomatis secara otomatis mengantrekan dan memutar episode berikutnya atau video terkait setelah hitung mundur 5 detik di akhir.",
    "steps": [
      {
        "title": "Temukan Sakelar Putar Otomatis di Atas Pemutar",
        "description": "Di lapisan atas pemutar atau di atas daftar Putar Berikutnya, temukan sakelar Putar Otomatis.",
        "keywords": [
          "Putar Otomatis",
          "Episode Berikutnya"
        ]
      },
      {
        "title": "Aktifkan atau Nonaktifkan Sesuai Keinginan",
        "description": "Aktifkan sakelar itu untuk pemutaran terus-menerus, atau nonaktifkan jika kamu ingin pemutaran berhenti setelah satu video.",
        "keywords": [
          "Putar Otomatis sakelar",
          "Berhenti Otomatis"
        ]
      }
    ]
  },
  "art-nonton-15": {
    "title": "Menggunakan layar Lock ke cegah Accidental Touches",
    "summary": "Touch lock disables semua pemutar tombol dan gestur saat kamu hold mu telepon comfortably.",
    "steps": [
      {
        "title": "Ketuk Lock ikon di Fullscreen",
        "description": "Masuk ke mode layar penuh dan ketuk ikon Gembok (Kunci Layar) di bilah kontrol bawah.",
        "keywords": [
          "layar Lock",
          "Touch Lock"
        ]
      },
      {
        "title": "Unlock dengan Ketuk dan Hold",
        "description": "ke restore pemutar controls, ketuk layar setelah dan press dan hold Unlock tombol untuk 1 detik.",
        "keywords": [
          "Unlock",
          "Accidental Touch Guard"
        ]
      }
    ]
  },
  "art-nonton-16": {
    "title": "memutar Video audio di Background dengan layar Mati",
    "summary": "jaga mendengarkan ke otaku podcasts, anisong tracks, dan anime discussions di background even saat switching aplikasi atau locking mu layar.",
    "steps": [
      {
        "title": "Aktifkan Background Putar",
        "description": "Buka ke Pengaturan > pemutaran dan aktifkan Putar audio di Background.",
        "keywords": [
          "Putar di Latar",
          "layar Mati"
        ]
      },
      {
        "title": "Control via Android Media notifikasi",
        "description": "Saat aplikasi diminimalkan, jeda atau lewati trek langsung dari bayangan notifikasi media Android.",
        "keywords": [
          "Media notifikasi",
          "Audio Anisong"
        ]
      }
    ]
  },
  "art-nonton-17": {
    "title": "Mengelola Naik berikutnya Queue tanpa Interrupting pemutaran",
    "summary": "Build sequential queue dari video untuk mu viewing session saat saat ini video menjaga memutar dengan halus.",
    "steps": [
      {
        "title": "Ketuk Tiga-Dot menu di direkomendasikan Video",
        "description": "saat browsing suggested video di bawah pemutar, ketuk tiga-dot menu di apa pun video kartu.",
        "keywords": [
          "Antrean Putar",
          "Naik berikutnya"
        ]
      },
      {
        "title": "Pilih Tambah ke Queue",
        "description": "Pick Tambah ke Queue ke append ke akhir, atau Putar berikutnya ke place itu immediately berikutnya di line.",
        "keywords": [
          "Putar Berikutnya",
          "Kelola Queue"
        ]
      }
    ]
  },
  "art-nonton-18": {
    "title": "Expanding Video ke Fill seluruh Telepon layar (Zoom-to-Fill)",
    "summary": "Eliminate black pillarbox bars di tinggi smartphone displays (20:9 atau 21:9) dengan outward pinch gestur.",
    "steps": [
      {
        "title": "Masuk ke Mode Lanskap Penuh",
        "description": "Masuk ke mode layar penuh dulu agar seluruh kanvas tampilan aktif.",
        "keywords": [
          "Zoom ke Penuh",
          "20:9 Aspect Ratio"
        ]
      },
      {
        "title": "Perform Dua-Finger Pinch Keluar",
        "description": "Spread dua fingers melintasi video ke expand ke bezel edges, dan pinch inward ke revert ke native 16:9.",
        "keywords": [
          "Zoom Cubit",
          "asli Ratio"
        ]
      }
    ]
  },
  "art-nonton-19": {
    "title": "menonton HDR video dan tinggi Dynamic Range Pengaturan",
    "summary": "di modern OLED layar, HDR-tagged video deliver richer warna dan luminous kontras selama anime battle efek.",
    "prerequisites": "Perangkat fitur HDR10-capable atau OLED tampilan panel.",
    "steps": [
      {
        "title": "periksa HDR Lencana di kualitas menu",
        "description": "Ketuk Gear ikon > Video kualitas dan pick resolusi displaying HDR lencana (e.g., 1080p60 HDR).",
        "keywords": [
          "HDR10",
          "OLED tampilan"
        ]
      },
      {
        "title": "izinkan otomatis Peak kecerahan",
        "description": "Pemutar secara otomatis meningkatkan kecerahan puncak sementara agar detail adegan gelap tetap jelas.",
        "keywords": [
          "Peak kecerahan",
          "Kontras"
        ]
      }
    ]
  },
  "art-nonton-20": {
    "title": "Casting KuroTube video ke TV via Chromecast & Cast",
    "summary": "Nikmati anime di Pintar TV-mu bersama keluarga menggunakan casting nirkabel lewat jaringan Wi-Fi yang sama.",
    "prerequisites": "Keduanya mu telepon dan Pintar TV adalah terhubung ke sama Wi-Fi jaringan.",
    "steps": [
      {
        "title": "Ketuk Cast ikon di Pemutar Sudut",
        "description": "Ketuk pemutar video dan tekan ikon layar-dengan-Wi-Fi (Cast) di atas.",
        "keywords": [
          "Chromecast",
          "Pintar TV"
        ]
      },
      {
        "title": "Pilih Target Perangkat",
        "description": "Pilih mu Pintar TV atau Chromecast dari daftar. telepon lalu acts sebagai pemutaran remote.",
        "keywords": [
          "Remote Control",
          "Wireless Cast"
        ]
      }
    ]
  },
  "art-nonton-21": {
    "title": "Displaying Technical Pemutar Diagnostics (Stats untuk Nerds)",
    "summary": "Pantau telemetri waktu nyata seperti resolusi aktif, frame yang terlewat, codec video, dan kesehatan buffer jaringan.",
    "steps": [
      {
        "title": "Aktifkan Diagnostics di Pengaturan",
        "description": "Buka ke Pengaturan > pemutaran > Stats untuk Nerds dan aktifkan sakelar di.",
        "keywords": [
          "Stats untuk Nerds",
          "Frame yang Terlewat"
        ]
      },
      {
        "title": "Buka Stats Overlay selama pemutaran",
        "description": "Ketuk menu tiga titik di pemutar dan pilih Tampilkan Statistik untuk Nerds untuk memantau bitrate dan kesehatan jaringan.",
        "keywords": [
          "AV1 Codec",
          "Bitrate Jaringan"
        ]
      }
    ]
  },
  "art-nonton-22": {
    "title": "Mengaktifkan Cinematic Ambient mode Around Pemutar",
    "summary": "Mode Ambient memancarkan cahaya lembut di bawah frame video yang secara dinamis menyesuaikan palet warna adegan anime.",
    "steps": [
      {
        "title": "Buka Pemutar tampilan Pengaturan",
        "description": "saat menonton di standar portrait lihat, ketuk Gear ikon di pemutar controls.",
        "keywords": [
          "Ambient mode",
          "Warna Palette"
        ]
      },
      {
        "title": "Aktifkan di Ambient mode",
        "description": "Aktifkan Mode Ambient untuk melembutkan transisi antara frame video dan latar OLED gelap.",
        "keywords": [
          "Gelap Background",
          "Cinematic Glow"
        ]
      }
    ]
  },
  "art-nonton-23": {
    "title": "Menggunakan sampul Previews saat Scrubbing Timeline",
    "summary": "lihat langsung frame sampul kanan di atas mu finger saat dragging timeline ke temukan tepat adegan kamu ingin.",
    "steps": [
      {
        "title": "Touch dan Hold Scrubber Thumb",
        "description": "Place mu finger di pemutaran scrubber dot dan slide gently kiri atau kanan.",
        "keywords": [
          "Timeline Scrubbing",
          "Adegan pratinjau"
        ]
      },
      {
        "title": "Slide Upward untuk Fine Precision Seeking",
        "description": "Seret jarimu sedikit ke atas saat scrubbing untuk memperbesar ke presisi pencarian per detik.",
        "keywords": [
          "Fine Precision",
          "Storyboard"
        ]
      }
    ]
  },
  "art-nonton-24": {
    "title": "Memutar Audio Resolusi Tinggi untuk Konser & Video Musik",
    "summary": "Video musik / MV yang diberi tag menyajikan aliran audio bitrate tinggi untuk menjaga kejernihan instrumen dan nuansa vokal.",
    "steps": [
      {
        "title": "Pilih HD Video kualitas atau Higher",
        "description": "Pastikan mode Penghemat Data atau resolusi rendah 240p tidak aktif.",
        "keywords": [
          "Audio Hi-Res",
          "MV Anime"
        ]
      },
      {
        "title": "Aktifkan Tinggi-Kualitas audio Priority di Pengaturan",
        "description": "Di Pengaturan > Pemutaran, aktifkan Prioritas Audio Berkualitas Tinggi untuk siaran Opus/AAC bitrate penuh.",
        "keywords": [
          "Opus Codec",
          "AAC Bitrate"
        ]
      }
    ]
  },
  "art-nonton-25": {
    "title": "Mengaktifkan Stabil volume ke cegah Mendadak Loudness Jumps",
    "summary": "Saldo volume level antara tenang dialogue adegan dan explosive action sequences untuk comfortable earphone mendengarkan.",
    "steps": [
      {
        "title": "Buka Video Pemutar Pengaturan",
        "description": "Ketuk Gear ikon di memutar video dan temukan Additional Pengaturan.",
        "keywords": [
          "Stabil volume",
          "Normalisasi Audio"
        ]
      },
      {
        "title": "Aktifkan di Stabil volume",
        "description": "Aktifkan Stabil Volume agar perbedaan rentang dinamis diratakan secara otomatis secara waktu nyata.",
        "keywords": [
          "Dynamic Range",
          "Earphones"
        ]
      }
    ]
  },
  "art-nonton-26": {
    "title": "mengatur Sleep pengatur waktu untuk Terlambat-Malam Viewing",
    "summary": "Jadwalkan jeda pemutaran otomatis agar video tidak terus berjalan semalaman jika kamu tertidur.",
    "steps": [
      {
        "title": "Buka Sleep pengatur waktu menu",
        "description": "Ketuk Gear ikon di pemutar dan pilih Sleep pengatur waktu.",
        "keywords": [
          "Sleep pengatur waktu",
          "Jeda Otomatis"
        ]
      },
      {
        "title": "Pilih hitung mundur Durasi",
        "description": "Pilih 15 menit, 30 menit, 60 menit, atau akhir dari Video. pemutaran menjeda secara otomatis saat pengatur waktu expires.",
        "keywords": [
          "hitung mundur",
          "Akhir Video"
        ]
      }
    ]
  },
  "art-nonton-27": {
    "title": "Mengonfigurasi otomatis Beranda Umpan Video Previews (Inline pratinjau)",
    "summary": "Saat kamu menggulir umpan Beranda, kartu dapat memutar pratinjau bergerak tanpa suara dengan teks agar kamu dapat mencicipi konten sebelum membukanya.",
    "steps": [
      {
        "title": "Buka Beranda Umpan pemutaran Pengaturan",
        "description": "Buka ke Pengaturan > Appearance & Aplikasi > pemutaran di Umpan.",
        "keywords": [
          "Inline pratinjau",
          "Umpan Beranda"
        ]
      },
      {
        "title": "Pilih pratinjau Activation mode",
        "description": "Pilih Selalu Aktif, Hanya Wi-Fi untuk menghemat data seluler, atau Nonaktif.",
        "keywords": [
          "Wi-Fi hanya",
          "Hemat Data"
        ]
      }
    ]
  },
  "art-nonton-28": {
    "title": "Joining Terjadwal Tayang perdana di Nyata waktu",
    "summary": "Tayang Perdana memungkinkan penggemar menonton episode atau video musik baru bersama-sama pada detik yang persis sama bersama kreator.",
    "steps": [
      {
        "title": "Ketuk Notify Aku di Tayang perdana Kartu",
        "description": "di hitung mundur Tayang perdana kartu, ketuk Notify Aku ke receive alert 5 menit sebelum siaran begins.",
        "keywords": [
          "Tayang Perdana",
          "Notify Aku"
        ]
      },
      {
        "title": "Join Waiting Room dan langsung Chat",
        "description": "Buka tonton halaman sebelum hitung mundur berakhir ke chat langsung dengan lain fans dan kreator.",
        "keywords": [
          "Waiting Room",
          "langsung Chat"
        ]
      }
    ]
  },
  "art-nonton-29": {
    "title": "Mengaktifkan AI Otomatis-Translated subtitel saat Bahasa adalah Missing",
    "summary": "Gunakan terjemahan subtitel AI pintar untuk mengubah teks Jepang atau Inggris ke bahasa pilihanmu secara langsung.",
    "steps": [
      {
        "title": "Aktifkan di subtitel pertama",
        "description": "Ketuk CC ikon dan terbuka Pemutar Pengaturan > subtitel.",
        "keywords": [
          "Terjemahan Otomatis",
          "Teks AI"
        ]
      },
      {
        "title": "Pilih Otomatis-Translate ke Bahasa",
        "description": "Ketuk Otomatis-Translate dan pilih mu desired target bahasa dari daftar.",
        "keywords": [
          "Bahasa Target",
          "AI Translation"
        ]
      }
    ]
  },
  "art-nonton-30": {
    "title": "Mengatur Kualitas Video Bawaan yang Berbeda untuk Wi-Fi dan Data Seluler",
    "summary": "Konfigurasi profil kualitas otomatis agar pemutar secara bawaan menggunakan 1080p60 di Wi-Fi dan resolusi hemat data di jaringan seluler.",
    "steps": [
      {
        "title": "Buka Video kualitas Preferences",
        "description": "Buka Pengaturan > Pemutaran > Preferensi Kualitas.",
        "keywords": [
          "kualitas Preferences",
          "Wi-Fi vs Seluler"
        ]
      },
      {
        "title": "Assign Profil untuk setiap Jaringan Type",
        "description": "Pick Higher Gambar kualitas untuk Wi-Fi dan Data Saver untuk seluler Jaringan.",
        "keywords": [
          "Profil Jaringan",
          "otomatis"
        ]
      }
    ]
  },
  "art-shorts-1": {
    "title": "Bagaimana ke jelajahi 60FPS Vertikal Umpan di KuroShorts",
    "summary": "KuroShorts menyajikan klip vertikal 60FPS yang gesit dan dapat kamu usap dengan halus ke atas atau ke bawah.",
    "steps": [
      {
        "title": "Buka Shorts tab di Navigation",
        "description": "Ketuk KuroShorts ikon di bawah navigation bar di phones atau kiri sidebar di tablets.",
        "keywords": [
          "Shorts tab",
          "Vertikal Navigation"
        ]
      },
      {
        "title": "usap Vertically antara Klip",
        "description": "usap naik ke advance ke berikutnya klip atau usap turun ke return ke sebelumnya satu.",
        "keywords": [
          "Vertikal usap",
          "60FPS Klip"
        ]
      }
    ]
  },
  "art-shorts-2": {
    "title": "Reusing tren audio dan musik dari Lain KuroShort",
    "summary": "Cicipi trek anisong viral atau klip suara dari Shorts yang ada langsung ke kreasi vertikalmu sendiri.",
    "steps": [
      {
        "title": "Ketuk Spinning audio Disc pada bawah kanan",
        "description": "saat menonton Pendek, ketuk rotating musik disc ikon di bawah-benar sudut.",
        "keywords": [
          "Cakram Audio",
          "tren Sound"
        ]
      },
      {
        "title": "Pilih Gunakan ini Sound",
        "description": "Di halaman detail suara, ketuk Gunakan Suara Ini untuk membuka kamera Shorts yang sudah dimuat dengan trek tersebut.",
        "keywords": [
          "Gunakan ini Sound",
          "Shorts Camera"
        ]
      }
    ]
  },
  "art-shorts-3": {
    "title": "Adding Timed Text Overlays di KuroShorts Editor",
    "summary": "Tambah dialogue teks atau punchline overlays itu appear dan disappear pada tepat momen di mu Pendek.",
    "steps": [
      {
        "title": "Buka Shorts Editing layar",
        "description": "setelah selecting atau merekam mu vertikal klip, ketuk Text (Aa) tool.",
        "keywords": [
          "Timed Text",
          "Editor Shorts"
        ]
      },
      {
        "title": "Sesuaikan Text tampilan Durasi",
        "description": "Type mu text, ketuk text bubble, dan pilih Timing ke drag mulai dan akhir poin along timeline.",
        "keywords": [
          "Timeline",
          "Text Timing"
        ]
      }
    ]
  },
  "art-shorts-4": {
    "title": "Linking Panjang-Form terkait Video di dalam KuroShort",
    "summary": "Send Shorts penonton straight ke mu lengkap episode atau panjang-form anime MV menggunakan clickable terkait Video tautan.",
    "steps": [
      {
        "title": "Buka Shorts Unggah Details",
        "description": "Di layar detail unggahan sebelum menerbitkan Shorts-mu, ketuk Video Terkait.",
        "keywords": [
          "Video Terkait",
          "Tautan Shorts"
        ]
      },
      {
        "title": "Pilih lengkap Video dari Kanal",
        "description": "Pick relevant penuh-length video. clickable tautan chip muncul kanan di atas Pendek judul.",
        "keywords": [
          "Tautan Shorts",
          "Promosi Video"
        ]
      }
    ]
  },
  "art-shorts-5": {
    "title": "Applying Warna Filter dan anime Efek di Shorts Recorder",
    "summary": "Enhance mu footage dengan warna grading presets sukai cyberpunk neon, sakura pastel, atau cinematic anime kontras.",
    "steps": [
      {
        "title": "Buka Filter Panel di Shorts Camera",
        "description": "Ketuk Filter ikon di kanan toolbar dari Shorts camera interface.",
        "keywords": [
          "Filter Anime",
          "Neon Cyberpunk"
        ]
      },
      {
        "title": "pratinjau dan Pilih Preset",
        "description": "Usap preset secara langsung dan ketuk tampilan favoritmu sebelum merekam.",
        "keywords": [
          "Sakura Pastel",
          "Warna Grading"
        ]
      }
    ]
  },
  "art-shorts-6": {
    "title": "Menggunakan Green layar dengan kustom anime Backgrounds",
    "summary": "Replace mu fisik background dengan foto atau klip dari mu gallery saat filming anime reaksi.",
    "steps": [
      {
        "title": "Pilih Green layar di Shorts Camera",
        "description": "Ketuk Green layar ikon di sisi toolbar dari Shorts camera.",
        "keywords": [
          "Layar Hijau",
          "Background"
        ]
      },
      {
        "title": "Pick Background Media dan Sesuaikan Position",
        "description": "Pilih backdrop dari mu perangkat, lalu pinch dan drag ke resize atau reposition yourself.",
        "keywords": [
          "Reaksi Anime",
          "Backdrop"
        ]
      }
    ]
  },
  "art-shorts-7": {
    "title": "Balancing asli audio dan Background musik volume di Shorts",
    "summary": "Pastikan suara komentarmu tetap jernih dan mudah dipahami di atas trek latar anisong yang energik.",
    "steps": [
      {
        "title": "Buka volume Mixer di Shorts Editor",
        "description": "saat editing mu klip, ketuk audio Mixer slider ikon.",
        "keywords": [
          "Mixer Audio",
          "Narration volume"
        ]
      },
      {
        "title": "Saldo asli Sound dan musik Track Sliders",
        "description": "Atur asli Sound ke 85–100% dan bawah musik Track volume ke around 20–35%.",
        "keywords": [
          "Trek Musik",
          "asli Sound"
        ]
      }
    ]
  },
  "art-shorts-8": {
    "title": "Aku-remix Video Panjang KuroTube Menjadi Klip Shorts",
    "summary": "Ubah momen panjang yang ikonik menjadi klip KuroShorts dengan atribusi otomatis kembali ke kreator asli.",
    "steps": [
      {
        "title": "Ketuk Remix di bawah Source Video",
        "description": "Saat menonton video yang mendukung remix, ketuk Remix dan pilih Potong menjadi Pendek.",
        "keywords": [
          "Remix Shorts",
          "Atribusi Otomatis"
        ]
      },
      {
        "title": "Pilih Naik ke 60-Detik segmen",
        "description": "Drag selector box ke tangkap naik ke 60 detik, lalu proceed ke editor.",
        "keywords": [
          "Trim Klip",
          "60 detik"
        ]
      }
    ]
  },
  "art-shorts-9": {
    "title": "Selecting kustom Cover Frame untuk KuroShort",
    "summary": "Pilih frame paling tajam dari video vertikalmu untuk mewakilinya di grid kanal dan pencarian.",
    "steps": [
      {
        "title": "Ketuk Pencil ikon di Cover pratinjau",
        "description": "Di layar detail unggah Shorts, ketuk ikon pensil di atas pratinjau sampul sampul.",
        "keywords": [
          "Cover Frame",
          "Shorts sampul"
        ]
      },
      {
        "title": "Scrub ke Ideal Frame dan Konfirmasi",
        "description": "Slide scrubber ke clearest frame dan ketuk Selesai.",
        "keywords": [
          "Frame Picker",
          "Kanal profil"
        ]
      }
    ]
  },
  "art-shorts-10": {
    "title": "Pausing, Scrubbing, dan Viewing Komentar di Shorts Pemutar",
    "summary": "pelajari cepat controls di vertikal Shorts pemutar, including membaca membalas dan scrubbing ke momen.",
    "steps": [
      {
        "title": "Ketuk Setelahnya untuk Jeda dan Lanjut",
        "description": "Ketuk tengah dari layar ke jeda pemutaran dan reveal bawah timeline scrubber.",
        "keywords": [
          "Jeda Shorts",
          "Bilah Seek"
        ]
      },
      {
        "title": "Ketuk Komentar di kanan Action Column",
        "description": "Ketuk komentar bubble di kanan sisi ke terbuka komentar sheet saat pemutaran continues.",
        "keywords": [
          "Shorts Komentar",
          "komentar Sheet"
        ]
      }
    ]
  },
  "art-shorts-11": {
    "title": "Saving favorit Sounds untuk Upcoming Shorts Projects",
    "summary": "Tandai klip musik atau dialog populer ke koleksi pribadimu agar siap saat kamu merekam.",
    "steps": [
      {
        "title": "Buka Shorts audio Detail halaman",
        "description": "Ketuk lagu judul atau sound name pada bawah dari Shorts pemutar.",
        "keywords": [
          "Simpan Suara",
          "musik Collection"
        ]
      },
      {
        "title": "Ketuk Tambah ke Favorites",
        "description": "Ketuk ikon Bookmark untuk menyimpan trek di bawah tab Tersimpan di pemilih suaramu.",
        "keywords": [
          "Audio Bookmark",
          "tersimpan tab"
        ]
      }
    ]
  },
  "art-shorts-12": {
    "title": "Menggunakan Hands-Gratis hitung mundur Merekam Timers",
    "summary": "Pengatur waktu hitung mundur 3 dtk atau 10 dtk memungkinkan cosplayer dan kreator dance cover bersiap tanpa memegang perangkat.",
    "steps": [
      {
        "title": "Ketuk Stopwatch ikon di Shorts Camera",
        "description": "di kanan camera toolbar, ketuk pengatur waktu sebelum starting mu ambil.",
        "keywords": [
          "Camera pengatur waktu",
          "Cosplay Cover"
        ]
      },
      {
        "title": "Pilih hitung mundur Delay dan berhenti Poin",
        "description": "Pick 3s atau 10s delay dan drag marker ke atur di mana merekam secara otomatis berhenti.",
        "keywords": [
          "hitung mundur",
          "Berhenti Otomatis"
        ]
      }
    ]
  },
  "art-shorts-13": {
    "title": "Merekam Shorts Multi-Segmen dan Membatalkan Klip Terakhir",
    "summary": "Rekam beberapa pengambilan menjadi satu Pendek dan batalkan pengambilan terakhirmu tanpa kehilangan klip sebelumnya.",
    "steps": [
      {
        "title": "Ketuk atau Hold Rekam untuk setiap segmen",
        "description": "Rekam pertama segmen, jeda, ubah camera angle, dan rekam mu berikutnya segmen.",
        "keywords": [
          "Multi-Segmen",
          "Klip Transition"
        ]
      },
      {
        "title": "Gunakan Undo Jika Pengambilan Gambar Salah",
        "description": "Ketuk curved Undo arrow berikutnya ke rekam tombol ke discard hanya paling terbaru segmen.",
        "keywords": [
          "Undo Klip",
          "sebelumnya Klip"
        ]
      }
    ]
  },
  "art-shorts-14": {
    "title": "Menggunakan Align Tool untuk Seamless Cosplay Transitions",
    "summary": "Overlay Align menampilkan bayangan samar dari frame terakhir klip sebelumnya agar pergantian outfit sejajar dengan mulus.",
    "steps": [
      {
        "title": "Rekam Opening ambil pertama",
        "description": "Film mu awal ambil di position, lalu jeda merekam.",
        "keywords": [
          "Align Tool",
          "Cosplay Transition"
        ]
      },
      {
        "title": "sakelar di Align Ghost Overlay",
        "description": "Ketuk Align ikon di camera toolbar ke match mu pose ke sebelumnya frame.",
        "keywords": [
          "Ghost Overlay",
          "Pose"
        ]
      }
    ]
  },
  "art-shorts-15": {
    "title": "Adding Voiceover setelah Editing Shorts Klip",
    "summary": "Rekam komentar atau narasi di atas potongan sakuga setelah timeline visualmu tersusun.",
    "steps": [
      {
        "title": "Buka Post-Tangkap Edit layar",
        "description": "Konfirmasi tangkap di camera layar dan ketuk Microphone (Voiceover) ikon pada bawah.",
        "keywords": [
          "Voiceover",
          "Narration"
        ]
      },
      {
        "title": "Rekam Voiceover Along Timeline",
        "description": "Move playhead di mana kamu ingin ke bicara dan hold microphone tombol ke rekam.",
        "keywords": [
          "Timeline",
          "Voice Merekam"
        ]
      }
    ]
  },
  "art-shorts-16": {
    "title": "membaca Performance & Retention Analytics untuk KuroShorts",
    "summary": "Track Viewed vs. Swiped Away metrics di Studio ke measure bagaimana effectively mu pertama 3 detik hook penonton.",
    "steps": [
      {
        "title": "Buka Shorts Konten tab di Kreator Studio",
        "description": "Buka ke Kreator Studio > Konten > Shorts dan pilih klip.",
        "keywords": [
          "Shorts Analytics",
          "Viewed vs Swiped"
        ]
      },
      {
        "title": "Evaluate Retention dan Loop Rate",
        "description": "periksa percentage dari penonton finishing Pendek dan average putar ulang replays.",
        "keywords": [
          "penonton Retention",
          "Loop Rate"
        ]
      }
    ]
  },
  "art-shorts-17": {
    "title": "Memberi Umpan Balik Saat Rekomendasi Shorts Tidak Sesuai Minatmu",
    "summary": "Bantu umpan KuroShorts menyaring klip di luar topik agar rekomendasi berfokus pada genre anime favoritmu.",
    "steps": [
      {
        "title": "Buka Tiga Titik di Pendek",
        "description": "Ketuk tiga-dot menu ikon saat viewing Pendek.",
        "keywords": [
          "Tidak Tertarik",
          "Shorts Personalization"
        ]
      },
      {
        "title": "Pilih Tidak Tertarik atau Jangan Rekomendasikan Kanal",
        "description": "pemutar skips klip dan immediately tunes mu Shorts taste profil.",
        "keywords": [
          "Jangan Rekomendasikan",
          "Umpan Algorithm"
        ]
      }
    ]
  },
  "art-shorts-18": {
    "title": "Mengaktifkan Teks Otomatis untuk Pemutaran KuroShorts",
    "summary": "Ikuti spoken Shorts dengan otomatis teks even saat menonton dibisukan di publik.",
    "steps": [
      {
        "title": "Ketuk Tiga Titik di Shorts layar",
        "description": "Di dalam pemutar Shorts, ketuk tiga titik dan pilih Teks.",
        "keywords": [
          "Teks Shorts",
          "Dibisukan mode"
        ]
      },
      {
        "title": "Pilih tersedia keterangan Bahasa",
        "description": "Pilih English atau Bahasa Indonesia ke tampilkan synchronized teks di atas judul area.",
        "keywords": [
          "Transcription",
          "Accessibility"
        ]
      }
    ]
  },
  "art-shorts-19": {
    "title": "Adding Interactive Poll Stiker di dalam KuroShorts",
    "summary": "Tanya penonton ke vote di favorit characters atau berikutnya episode ideas langsung via interactive Shorts poll stiker.",
    "steps": [
      {
        "title": "Pilih Poll atau Q& Stiker di Editor",
        "description": "Ketuk Stiker ikon di Shorts edit layar setelah merekam.",
        "keywords": [
          "Poll Stiker",
          "penonton Interaksi"
        ]
      },
      {
        "title": "Fill di Pertanyaan dan Jawaban Choices",
        "description": "Masukkan prompt singkat dengan 2 hingga 4 pilihan dan posisikan di dalam area layar yang aman.",
        "keywords": [
          "cepat Poll",
          "Area Aman"
        ]
      }
    ]
  },
  "art-shorts-20": {
    "title": "Membagikan KuroShorts Klip ke Messaging Aplikasi atau Sosial Media",
    "summary": "Bagikan direct tautan atau export vertikal klip dengan mu kanal watermark untuk cross-platform promotion.",
    "steps": [
      {
        "title": "Ketuk Bagikan Arrow di Shorts layar",
        "description": "Ketuk Bagikan arrow di benar-hand action column.",
        "keywords": [
          "Bagikan Shorts",
          "Salin Tautan"
        ]
      },
      {
        "title": "Pick Target Aplikasi atau Copy Pendek Tautan",
        "description": "Pilih apa pun installed sosial aplikasi atau ketuk Copy Tautan.",
        "keywords": [
          "URL Pendek",
          "Cross-Promotion"
        ]
      }
    ]
  },
  "art-shorts-21": {
    "title": "Menyinkronkan Klip Cuts secara otomatis ke musik Beats",
    "summary": "Otomatis-Beat Sync trims sequence dari foto atau anime cuts secara otomatis ke match tempo dari mu chosen track.",
    "steps": [
      {
        "title": "Pilih beberapa Gallery Klip untuk Shorts",
        "description": "Ketuk Gallery di Shorts camera dan pick 3 ke 10 klip atau foto.",
        "keywords": [
          "Sinkronisasi Beat Otomatis",
          "AMV Shorts"
        ]
      },
      {
        "title": "Aktifkan Otomatis Beat Sync",
        "description": "Pilih trek musikmu pertama, lalu alihkan Sinkron ke Beat agar potongan menempel rapi ke irama.",
        "keywords": [
          "Lagu Beat",
          "Transisi Otomatis"
        ]
      }
    ]
  },
  "art-shorts-22": {
    "title": "Fixing Blurry KuroShorts kualitas setelah Unggah",
    "summary": "hindari excessive recompression dan tunggu untuk server-samping HD/60FPS encoding ke selesai cleanly.",
    "steps": [
      {
        "title": "Export pada 1080x1920 dengan Sufficient Bitrate",
        "description": "Export pada 12–18 Mbps pada 60FPS menggunakan MP4 H.264 sebelum mengunggah ke Shorts.",
        "keywords": [
          "Video Buram",
          "18 Mbps Bitrate"
        ]
      },
      {
        "title": "Tunggu untuk HD Memproses sebelum Publishing",
        "description": "jaga mu unggah Tidak Terdaftar untuk 5–10 menit hingga HD 60FPS transcoding finishes sebelum switching ke Publik.",
        "keywords": [
          "HD Memproses",
          "Visibilitas Publik"
        ]
      }
    ]
  },
  "art-upload-1": {
    "title": "Format Berkas Video yang Didukung dan Standar Spesifikasi di KuroTube Studio",
    "summary": "KuroCreator Studio mendukung berbagai format berkas video modern dengan efisiensi kompresi tinggi untuk menyajikan kualitas visual terbaik bagi komunitas.",
    "notes": "maksimum berkas ukuran per video diunggah via KuroCreator Studio adalah 10 GB per video.",
    "steps": [
      {
        "title": "pastikan Kompatibel Container Format",
        "description": "Sistem mendukung wadah berkas MP4, WebM, dan MKV. Kami sangat menyarankan menggunakan codec video H.264, H.265 (HEVC), atau AV1 untuk efisiensi siaran maksimum.",
        "keywords": [
          "MP4",
          "WebM",
          "MKV",
          "AV1 Codec",
          "H.264"
        ]
      },
      {
        "title": "periksa Aspect Ratio dan resolusi",
        "description": "Gunakan 16:9 (horizontal) aspect ratio untuk standar video dengan minimum resolusi dari 1280x720 (720p) naik ke 3840x2160 (4K).",
        "keywords": [
          "16:9 Ratio",
          "1080p resolusi",
          "4K resolusi"
        ]
      },
      {
        "title": "Sesuaikan Frame Rate dan Pengaturan Audio",
        "description": "KuroTube mendukung frame rate konstan hingga 60 FPS. Untuk trek audio, gunakan codec AAC Stereo atau Opus dengan bitrate minimum 192 kbps.",
        "keywords": [
          "Konstan 60 FPS",
          "AAC Stereo",
          "Opus 192 kbps"
        ]
      }
    ]
  },
  "art-upload-2": {
    "title": "Panduan Memproduksi dan Mengunggah Video KuroShorts Vertikal",
    "summary": "KuroShorts adalah kuat way untuk kreator ke bagikan anime sakuga klip, meme compilations, atau musik snippets naik ke 60 detik panjang di vertikal format.",
    "notes": "KuroShorts secara otomatis mendukung seamless looping pemutaran dengan gapless musik synchronization.",
    "steps": [
      {
        "title": "Siapkan Video Vertikal",
        "description": "Pastikan videomu memiliki rasio aspek vertikal 9:16 (resolusi 1080x1920) dan durasi tidak melebihi 60 detik.",
        "keywords": [
          "9:16 Vertikal Format",
          "1080x1920",
          "60 Detik Batas"
        ]
      },
      {
        "title": "Unggah via Buat Shorts menu",
        "description": "Ketuk Tambah (+) tombol di utama navigation bar, lalu pilih Buat KuroShorts.",
        "keywords": [
          "Tambah (+) tombol",
          "KuroShorts"
        ]
      },
      {
        "title": "Sertakan Hashtag yang Relevan",
        "description": "Sertakan tagar #KuroShorts dan kategori anime di deskripsi agar videomu direkomendasikan di umpan Shorts penonton.",
        "keywords": [
          "#KuroShorts",
          "Shorts Umpan",
          "Kategori Anime"
        ]
      }
    ]
  },
  "art-upload-3": {
    "title": "Panduan ke membuat dan mengatur Eye-Catching anime Sampul",
    "summary": "Sampul adalah elemen pertama yang dilihat calon penonton di umpan beranda. Sampul berkualitas tinggi terbukti meningkatkan rasio klik videomu.",
    "notes": "Hindari gambar resolusi rendah atau teks terlalu kecil agar sampul tetap tajam dan terbaca di layar ponsel.",
    "steps": [
      {
        "title": "Siapkan Berkas Gambar Berkualitas Tinggi",
        "description": "Buat gambar 1280x720 piksel (rasio aspek 16:9) di bawah 5 MB dalam format PNG atau WebP.",
        "keywords": [
          "1280x720",
          "16:9 Ratio",
          "PNG Format"
        ]
      },
      {
        "title": "Unggah Gambar di Studio Form",
        "description": "Di langkah detail unggahan video, ketuk area Unggah Sampul Kustom dan pilih gambar dari penyimpanan perangkatmu.",
        "keywords": [
          "kustom sampul",
          "Formulir Studio"
        ]
      }
    ]
  },
  "art-upload-4": {
    "title": "Optimization Strategy untuk anime Video Judul, Kategori Tag, dan Deskripsi",
    "summary": "Menggunakan akurat anime kata kunci di judul dan tag membantu KuroTube algorithm recommend mu berfungsi ke kanan penonton.",
    "notes": "Gunakan deskripsi ke daftar kreator sosial tautan, background musik credits, dan bab timestamps.",
    "steps": [
      {
        "title": "Write Informative judul",
        "description": "Include anime judul, episode nomor atau video tema, dan visual kualitas tag such sebagai [60FPS] atau [anime MV].",
        "keywords": [
          "Informative judul",
          "[60FPS]",
          "[anime MV]"
        ]
      },
      {
        "title": "Pilih Relevant Kategori",
        "description": "Pilih appropriate utama kategori (musik, anime MV, Permainan, Tutorial, atau Exploration) dari kategori dropdown menu.",
        "keywords": [
          "Kategori Utama",
          "MV Anime",
          "musik"
        ]
      }
    ]
  },
  "art-upload-5": {
    "title": "Aturan Hak Cipta Anime, Lisensi Musik Latar, dan Sistem ContentID",
    "summary": "KuroTube upholds intellectual property protection untuk anime studio licensors dan musik composers worldwide.",
    "notes": "Klaim hak cipta ContentID tidak akan membatasi pemutaran videomu kecuali pemegang hak mengajukan permintaan takedown tertentu.",
    "steps": [
      {
        "title": "pahami Fair Gunakan Kebijakan",
        "description": "AMV (Video Musik Anime), ulasan, dan analisis visual diizinkan selama mengandung transformasi kreatif dan tidak mengunggah ulang episode anime lengkap tanpa izin.",
        "keywords": [
          "Fair Gunakan",
          "Creative Transformation",
          "Hak cipta"
        ]
      },
      {
        "title": "Pemindaian ContentID Otomatis",
        "description": "Saat video diunggah, pemindai ContentID KuroTube mencocokkan audio dengan basis data lisensi kami. Jika musik berlisensi resmi terdeteksi, klaim hak cipta otomatis dibagikan dengan pemegang hak.",
        "keywords": [
          "ContentID",
          "Klaim Hak Cipta",
          "musik Lisensi"
        ]
      }
    ]
  },
  "art-upload-6": {
    "title": "secara otomatis Scheduling Video Publish Dates dan Times",
    "summary": "Unggah beberapa video selama akhir pekan dan atur jadwal rilis otomatis agar kanalmu tetap konsisten setiap hari.",
    "steps": [
      {
        "title": "Buka Visibility Langkah saat Mengunggah",
        "description": "di Studio Unggah Video form, proceed ke akhir Visibility tahap.",
        "keywords": [
          "Jadwal Terbit",
          "Visibilitas"
        ]
      },
      {
        "title": "Atur tanggal, waktu, dan waktu Zone",
        "description": "Pilih opsi Jadwal, atur tanggal dan jam rilis optimal untuk audiensmu, lalu ketuk Simpan Jadwal.",
        "keywords": [
          "Terbit Otomatis",
          "Studio Calendar"
        ]
      }
    ]
  },
  "art-upload-7": {
    "title": "mengatur Naik Tayang perdana untuk musik Video Releases atau khusus episode",
    "summary": "Tayang Perdana memasangkan peluncuran video baru dengan chat langsung dan hitung mundur sinematik, mengubah rilis menjadi acara teater bersama komunitasmu.",
    "steps": [
      {
        "title": "Schedule Video dan periksa Atur sebagai Tayang perdana",
        "description": "di unggah Visibility menu, pilih Schedule dan periksa Atur sebagai Tayang perdana box.",
        "keywords": [
          "Atur Tayang Perdana",
          "hitung mundur"
        ]
      },
      {
        "title": "Pilih hitung mundur Tema dan Bagikan Tautan",
        "description": "Pick 2-menit visual hitung mundur tema dan bagikan tonton halaman tautan sebelum acara begins.",
        "keywords": [
          "hitung mundur Tema",
          "Tonton halaman"
        ]
      }
    ]
  },
  "art-upload-8": {
    "title": "Mengunggah Multi-Bahasa subtitel Berkas di SRT, VTT, atau ASS Format",
    "summary": "Dukung audiens internasional dengan melampirkan beberapa berkas subtitel yang diterjemahkan ke bahasa yang berbeda.",
    "steps": [
      {
        "title": "Buka subtitel menu di Studio Video Details",
        "description": "Buka Kreator Studio > Konten, pilih video yang diinginkan, dan ketuk tab subtitel.",
        "keywords": [
          "Unggah SRT",
          "ASS subtitel",
          "VTT"
        ]
      },
      {
        "title": "Tambah Bahasa dan Unggah Text Berkas",
        "description": "Ketuk Tambah Bahasa, pilih target bahasa, dan unggah waktu-tersinkron.srt atau.vtt berkas.",
        "keywords": [
          "Multi-Bahasa",
          "Sinkronisasi Waktu"
        ]
      }
    ]
  },
  "art-upload-9": {
    "title": "Adding Bab Video (Stempel Waktu) di Deskripsi untuk mudah Navigation",
    "summary": "Menambahkan stempel waktu berurutan di deskripsi video secara otomatis membagi scrubber pemutar menjadi segmen bab yang rapi.",
    "steps": [
      {
        "title": "mulai Timestamp daftar pada 00:00",
        "description": "di Studio video deskripsi box, mulai pertama daftar line dengan 00:00 diikuti oleh opening bab judul.",
        "keywords": [
          "00:00",
          "Bab Video"
        ]
      },
      {
        "title": "Include pada Least Tiga Sequential Stempel Waktu",
        "description": "pastikan setiap bab adalah pada least 10 detik panjang dan listed di ascending chronological pesanan (e.g. 00:00, 01:25, 04:10).",
        "keywords": [
          "bab Pesanan",
          "Deskripsi Video"
        ]
      }
    ]
  },
  "art-upload-10": {
    "title": "Mengonfigurasi Layar Akhir untuk Merekomendasikan Video Berikutnya",
    "summary": "Gunakan akhir 5 ke 20 detik dari video ke tampilan berlangganan tombol along dengan tautan ke mu lain daftar putar atau video.",
    "steps": [
      {
        "title": "Buka akhir layar Editor di Studio",
        "description": "Pilih video pada least 25 detik panjang di Kreator Studio, lalu terbuka Editor > akhir layar.",
        "keywords": [
          "akhir layar",
          "Outro Kartu"
        ]
      },
      {
        "title": "Tambah Video, Daftar Putar, atau berlangganan Elements",
        "description": "Pilih tata letak template yang tersedia, sesuaikan posisi kartu, dan ketuk Simpan.",
        "keywords": [
          "berlangganan Element",
          "Template Kartu"
        ]
      }
    ]
  },
  "art-upload-11": {
    "title": "mengatur Kanal Cuplikan untuk baru Visitors",
    "summary": "secara otomatis showcase introduction video atau mu terbaik berfungsi pada very atas dari mu kanal halaman.",
    "steps": [
      {
        "title": "Buka Kanal Customization di Studio",
        "description": "Buka ke Kreator Studio > Customization > Layout.",
        "keywords": [
          "Kanal Cuplikan",
          "Kanal Layout"
        ]
      },
      {
        "title": "Pilih Cuplikan dan Video Unggulan untuk Pelanggan",
        "description": "Assign satu video untuk non-subscribed visitors dan satu terbaru sorotan video untuk returning subscribers.",
        "keywords": [
          "baru Visitors",
          "Returning Subscribers"
        ]
      }
    ]
  },
  "art-upload-12": {
    "title": "Mengelola menunggu atau Belum lengkap Video Unggah Draf",
    "summary": "Video yang masih diunggah atau kekurangan metadata yang wajib diisi otomatis tersimpan sebagai Draf sampai kamu siap menerbitkannya.",
    "steps": [
      {
        "title": "Access Draf Filter di Konten",
        "description": "Buka Kreator Studio > Konten dan filter visibility status ke Draf.",
        "keywords": [
          "Unggah Draf",
          "Status Konten"
        ]
      },
      {
        "title": "Lanjutkan Editing atau hapus Draf",
        "description": "Ketuk draf judul ke selesai filling di deskripsi, sampul, dan publication schedule.",
        "keywords": [
          "lengkap Metadata",
          "hapus draf"
        ]
      }
    ]
  },
  "art-upload-13": {
    "title": "Updating Judul, Deskripsi, dan Sampul setelah Publishing",
    "summary": "Optimalkan metadata atau uji sampul yang diperbarui kapan pun rasio klik video yang diterbitkan masih bisa tumbuh.",
    "steps": [
      {
        "title": "Pilih Video dari Daftar Konten Studio",
        "description": "Buka Kreator Studio > Konten dan ketuk ikon Edit (pensil) di video target.",
        "keywords": [
          "Edit Video",
          "CTR Optimization"
        ]
      },
      {
        "title": "Perbarui Metadata dan Ketuk Simpan",
        "description": "Tukar gambar sampul atau sempurnakan judul, lalu ketuk Simpan di pojok kanan atas. Perubahan berlaku tanpa mengatur ulang jumlah tayangan.",
        "keywords": [
          "Ubah sampul",
          "Simpan Perubahan"
        ]
      }
    ]
  },
  "art-upload-14": {
    "title": "Trimming mulai, Tengah, atau akhir Video segmen via Studio Editor",
    "summary": "Hapus layar tunggu yang terlalu panjang atau kesalahan pasca-siaran langsung tanpa harus menghapus dan mengunggah ulang videomu.",
    "steps": [
      {
        "title": "Buka Trim & Potong Tool di Studio",
        "description": "Buka detail video di Kreator Studio dan pilih Editor > Pangkas & Potong.",
        "keywords": [
          "Trim & Potong",
          "Editor Video"
        ]
      },
      {
        "title": "Tandai Rentang untuk Dihapus dan Diproses",
        "description": "Seret gagang trim biru atau buat potongan tengah, pratinjau hasilnya, dan klik Simpan untuk memproses ulang di server.",
        "keywords": [
          "Tengah Potong",
          "Server Memproses"
        ]
      }
    ]
  },
  "art-upload-15": {
    "title": "Applying Age Restrictions (18+) dan penonton Labeling",
    "summary": "pastikan mature-themed anime, intense horror, atau graphic action adegan adalah labeled accurately untuk komunitas compliance.",
    "steps": [
      {
        "title": "Buka penonton bagian di Unggah Details",
        "description": "di Studio unggah/edit form, scroll turun ke penonton & Age Restriction bagian.",
        "keywords": [
          "Age Restriction",
          "18+ Konten"
        ]
      },
      {
        "title": "Pilih Mature penonton hanya",
        "description": "Aktifkan opsi untuk membatasi videomu ke penonton berusia 18 tahun ke atas bila sesuai.",
        "keywords": [
          "Komunitas Compliance",
          "Age Filter"
        ]
      }
    ]
  },
  "art-upload-16": {
    "title": "Adding Dibayar Promotion dan Sponsorship Disclosure Label",
    "summary": "Transparansi penonton wajib ada kapan pun videomu menyertakan ulasan produk berbayar, sponsorship permainan, atau endorsement.",
    "steps": [
      {
        "title": "Buka Opsi Lanjutan di Detail Video",
        "description": "Buka Edit Video halaman di Studio dan ketuk Tampilkan lebih.",
        "keywords": [
          "Dibayar Promotion",
          "Sponsorship"
        ]
      },
      {
        "title": "periksa saya Video berisi Dibayar Promotion",
        "description": "Aktifkan kotak centang pengungkapan agar spanduk pemberitahuan singkat muncul saat pemutaran dimulai.",
        "keywords": [
          "Sponsor Disclosure",
          "Transparency"
        ]
      }
    ]
  },
  "art-upload-17": {
    "title": "Understanding Tayangan, Tonton waktu, dan Pelanggan Growth Analytics Dashboard",
    "summary": "Lacak pertumbuhan kanalmu secara waktu nyata lewat grafik metrik utama di dasbor Kreator Studio.",
    "steps": [
      {
        "title": "Buka Analytics tab di Kreator Studio",
        "description": "Ketuk Analytics menu di mu kanal ke lihat 28-hari performance overview.",
        "keywords": [
          "Kanal Analytics",
          "Tonton jam"
        ]
      },
      {
        "title": "Compare 7, 28, atau 90-hari Ranges",
        "description": "Gunakan tanggal-range picker di atas-benar sudut ke evaluate bagaimana setiap unggah drives pelanggan spikes.",
        "keywords": [
          "Key Metrics",
          "Pelanggan Growth"
        ]
      }
    ]
  },
  "art-upload-18": {
    "title": "membaca penonton Retention Graphs dan Drop-mati Poin",
    "summary": "Kurva retensi menyoroti detik persis saat penonton melompat maju, memutar ulang, atau meninggalkan videomu.",
    "steps": [
      {
        "title": "Pilih tertentu Video di Analytics",
        "description": "Buka Analytics > Konten dan pilih video panjang untuk memeriksa detail retensi.",
        "keywords": [
          "Retention Graph",
          "Penurunan"
        ]
      },
      {
        "title": "Identify Peaks dan Valleys di Chart",
        "description": "Ketuk spike poin ke spot paling replayed adegan dan improve bagian di mana penonton commonly drop mati.",
        "keywords": [
          "Peak Momen",
          "Konten Review"
        ]
      }
    ]
  },
  "art-upload-19": {
    "title": "Analyzing penonton Demographics dan aktif penonton jam",
    "summary": "pelajari age brackets, geographic regions, dan peak jam saat mu subscribers adalah paling aktif di KuroTube.",
    "steps": [
      {
        "title": "Buka penonton Sub-tab di Analytics",
        "description": "di Kreator Studio Analytics halaman, sakelar atas tab ke penonton.",
        "keywords": [
          "penonton Demographics",
          "aktif jam"
        ]
      },
      {
        "title": "Review penonton aktif Times Heatmap",
        "description": "Lihat bilah ungu paling gelap di grafik \"Saat Penontonmu Ada di KuroTube\" untuk memilih waktu unggah yang optimal.",
        "keywords": [
          "Heatmap",
          "Jadwal Unggah Optimal"
        ]
      }
    ]
  },
  "art-upload-20": {
    "title": "Exporting Kanal Analytics melaporkan sebagai CSV dan Spreadsheets",
    "summary": "Unduh lengkap video performance tables untuk sponsor decks atau production tim archives.",
    "steps": [
      {
        "title": "Masuk ke Mode Lanjutan Analitik Studio",
        "description": "Buka Analytics di Kreator Studio dan pilih Lihat lebih / lanjutan mode.",
        "keywords": [
          "Ekspor CSV",
          "Sponsor Laporkan"
        ]
      },
      {
        "title": "Ketuk Export ikon di atas kanan",
        "description": "Pilih CSV (.csv) format ke unduh per-video metric breakdowns untuk mu dipilih tanggal range.",
        "keywords": [
          "Metrik Video",
          "Unduh Laporkan"
        ]
      }
    ]
  },
  "art-upload-21": {
    "title": "Starting langsung siaran untuk Gameplay atau Drawing Sessions",
    "summary": "Berinteraksi langsung dengan komunitas penggemar anime lewat siaran langsung hingga 1080p 60FPS.",
    "prerequisites": "terverifikasi akun dengan tidak aktif guideline strikes di past 90 hari.",
    "steps": [
      {
        "title": "Buka Buka langsung dari Buat (+) tombol",
        "description": "Ketuk Tambah (+) tombol dan pick Buka langsung, atau konfigurasi mu siaran Key dari Studio dashboard.",
        "keywords": [
          "langsung siaran",
          "siaran Key"
        ]
      },
      {
        "title": "konfigurasi judul, Kategori, dan RTMP Software",
        "description": "Salin URL Server dan Kunci Siaran ke OBS Studio atau pilih kamera selulermu untuk langsung siaran.",
        "keywords": [
          "OBS Studio",
          "RTMP",
          "60FPS langsung"
        ]
      }
    ]
  },
  "art-upload-22": {
    "title": "Mengonfigurasi Ultra-Rendah Latency untuk langsung siaran",
    "summary": "Minimalkan jeda antara audio mic-mu dan respons penonton di Chat Langsung hingga di bawah 2 detik.",
    "steps": [
      {
        "title": "Buka langsung Control Room di Studio",
        "description": "sebelum pressing Buka langsung, scroll ke siaran Pengaturan di langsung Control Room.",
        "keywords": [
          "Ultra-Rendah Latency",
          "Ruang Kontrol Langsung"
        ]
      },
      {
        "title": "Pilih Ultra-Rendah Latency opsi",
        "description": "Pilih Latensi Ultra-Rendah untuk interaksi chat waktu nyata yang responsif, atau Latensi normal jika mengutamakan ketajaman visual 4K.",
        "keywords": [
          "cepat Response",
          "langsung Chat"
        ]
      }
    ]
  },
  "art-upload-23": {
    "title": "Mengelola otomatis VOD Archives setelah langsung siaran berakhir",
    "summary": "Simpan rekaman siaran langsung sebagai video VOD agar penonton yang melewatkan siaran dapat menonton sesuai permintaan.",
    "steps": [
      {
        "title": "Atur Post-Siaran Archive ke Publik atau Tidak Terdaftar",
        "description": "Di Ruang Kontrol Langsung, atur visibilitas pasca-siaran ke Tidak Terdaftar jika kamu berencana memangkas intro sebelum menjadikannya publik.",
        "keywords": [
          "Arsip VOD",
          "Post-Langsung"
        ]
      },
      {
        "title": "Tunggu untuk Chat Replay Memproses",
        "description": "langsung chat log secara otomatis sync dengan VOD replay dalam sedikit menit setelah siaran berakhir.",
        "keywords": [
          "Chat Replay",
          "VOD"
        ]
      }
    ]
  },
  "art-upload-24": {
    "title": "Membantah Klaim Hak Cipta ContentID yang Keliru",
    "summary": "Jika videomu menggunakan audio bebas royalti atau berlisensi resmi namun menerima klaim yang tidak akurat, kirim bantahan langsung di Studio.",
    "steps": [
      {
        "title": "Buka Detail Klaim di Video Terdampak",
        "description": "Di Kreator Studio > Konten, ketuk lencana Klaim Hak Cipta di kolom Pembatasan dan pilih Lihat Detail.",
        "keywords": [
          "ContentID Dispute",
          "Banding Klaim"
        ]
      },
      {
        "title": "Pilih Dispute Alasan dan Attach Lisensi",
        "description": "Pilih \"I hold an resmi lisensi\" atau \"Asli kerja\", lampirkan kode bukti lisensimu, dan kirim.",
        "keywords": [
          "Lisensi Proof",
          "Royalti-Gratis"
        ]
      }
    ]
  },
  "art-upload-25": {
    "title": "Understanding Hak cipta Strikes vs. standar Claims",
    "summary": "Pahami implikasi hukum dan langkah pemulihan jika kanalmu menerima teguran takedown hak cipta resmi.",
    "steps": [
      {
        "title": "periksa Strikes Panel di Studio Dashboard",
        "description": "Buka Kreator Studio Dashboard ke periksa untuk apa pun aktif strikes dan mereka expiration dates.",
        "keywords": [
          "Hak cipta Strike",
          "aktif Strike"
        ]
      },
      {
        "title": "lengkap Hak cipta School atau Request Retraction",
        "description": "Strike berlaku 90 hari atau dapat dihapus lebih cepat jika pengklaim menarik pemberitahuan atau banding dikabulkan.",
        "keywords": [
          "90 hari",
          "Claim Retraction"
        ]
      }
    ]
  },
  "art-upload-26": {
    "title": "Menggunakan KuroTube Royalti-Gratis audio Library (KuroAudio Library)",
    "summary": "Unduh ratusan instrumental lo-fi gratis, trek orkestra anime, dan efek suara tanpa khawatir klaim hak cipta.",
    "steps": [
      {
        "title": "Buka audio Library di Kreator Studio",
        "description": "Buka Kreator Studio dan pilih musik catatan ikon (audio Library) dari navigation menu.",
        "keywords": [
          "KuroAudio Library",
          "Royalti-Gratis"
        ]
      },
      {
        "title": "Filter oleh Mood dan Unduh Tracks",
        "description": "Filter berdasarkan genre, tempo, atau mood, pratinjau trek, dan unduh berkas audio WAV atau MP3 berkualitas tinggi.",
        "keywords": [
          "Lo-fi Anime",
          "Sound Efek"
        ]
      }
    ]
  },
  "art-upload-27": {
    "title": "Menggunakan bawaan deskripsi Template ke kecepatan Naik Unggahan",
    "summary": "Atur bawaan text such sebagai donation tautan, gear credits, dan standar hashtags ke pre-fill di setiap baru video unggah.",
    "steps": [
      {
        "title": "Buka Pengaturan Unggahan Bawaan di Studio",
        "description": "Buka Kreator Studio > Pengaturan (ikon roda gigi) dan pilih tab Unggahan Bawaan.",
        "keywords": [
          "Unggahan Bawaan",
          "deskripsi Template"
        ]
      },
      {
        "title": "Simpan Deskripsi dan Visibilitas Bawaan",
        "description": "Isi boilerplate deskripsimu, pilih kategori dan bahasa bawaan-mu, lalu ketuk Simpan.",
        "keywords": [
          "bawaan Hashtags",
          "Automation"
        ]
      }
    ]
  },
  "art-upload-28": {
    "title": "Adding Info Kartu selama Video pemutaran",
    "summary": "Tampilkan subtle floating tautan di atas-benar sudut dari video whenever kamu reference sebelumnya episode atau terkait daftar putar.",
    "steps": [
      {
        "title": "Pilih Kartu di Studio Video Editor",
        "description": "Buka detail video > Editor > Kartu Info.",
        "keywords": [
          "Info Kartu",
          "Tautan Melayang"
        ]
      },
      {
        "title": "Atur Appearance Timestamp dan Linked Konten",
        "description": "Pindahkan playhead ke momen persis saat kamu menyebut referensi, pilih Video atau Daftar putar, dan simpan.",
        "keywords": [
          "Trigger Timestamp",
          "Referensi Video"
        ]
      }
    ]
  },
  "art-upload-29": {
    "title": "membuat Kanal Bagian ke Organize Beranda Kanal",
    "summary": "jaga mu kanal homepage neatly organized dengan dedicated shelves untuk anime MVs, KuroShorts, populer serial, dan terbaru Unggahan.",
    "steps": [
      {
        "title": "Buka Kustomisasi Tata Letak di Studio",
        "description": "Buka Studio Kreator > Kustomisasi > Tata Letak > Bagian Unggulan.",
        "keywords": [
          "Bagian",
          "Beranda Kanal"
        ]
      },
      {
        "title": "Tambah dan Susun Ulang Rak Konten",
        "description": "Ketuk Tambah Bagian, pilih kategori atau daftar putar, lalu seret gagang untuk menyusun ulang urutan baris.",
        "keywords": [
          "Susun Ulang Baris",
          "Daftar Putar Unggulan"
        ]
      }
    ]
  },
  "art-upload-30": {
    "title": "Mengelola Visibilitas Video: Publik, Tidak Terdaftar, dan Pribadi",
    "summary": "Ketahui kapan menggunakan Tidak Terdaftar untuk pratinjau hanya tautan versus Pribadi untuk arsip kanal internal.",
    "steps": [
      {
        "title": "Pilih Status Visibilitas Saat Mengunggah atau Mengedit",
        "description": "Buka menu tarik-turun Visibilitas di halaman detail video di dalam Studio Kreator.",
        "keywords": [
          "Publik",
          "Tidak Terdaftar",
          "Pribadi"
        ]
      },
      {
        "title": "Terapkan Visibilitas yang Sesuai dengan Kebutuhanmu",
        "description": "Pilih Publik untuk ditemukan lewat pencarian, Tidak Terdaftar untuk pratinjau klien yang dibagikan lewat tautan, atau Pribadi agar hanya akunmu yang dapat melihatnya.",
        "keywords": [
          "Tidak Terdaftar",
          "Pratinjau Klien"
        ]
      }
    ]
  },
  "art-komentar-1": {
    "title": "Panduan Menggunakan Danmaku (Komentar Layar Melayang Nyata-Waktu)",
    "summary": "Danmaku membuat komentar penonton meluncur langsung di atas bingkai video pada stempel waktu yang tepat, menciptakan suasana nonton bareng yang seru.",
    "notes": "Komentar Danmaku dimoderasi secara otomatis untuk mencegah kata kasar atau spam menghalangi video.",
    "steps": [
      {
        "title": "Aktifkan Lapisan Layar Danmaku",
        "description": "Ketuk ikon balon obrolan Danmaku di bilah pemutar bawah untuk menampilkan atau menyembunyikan komentar melayang.",
        "keywords": [
          "Sakelar Danmaku",
          "Komentar Melayang",
          "Bilah Pemutar"
        ]
      },
      {
        "title": "Kirim Komentar Danmaku-mu",
        "description": "Ketik pesan atau reaksimu di kolom input Danmaku di bawah video dan ketuk Kirim. Komentarmu akan meluncur pada stempel waktu yang tepat itu.",
        "keywords": [
          "Input Danmaku",
          "Reaksi Nyata-Waktu",
          "Stempel Waktu Video"
        ]
      },
      {
        "title": "Sesuaikan Kepadatan dan Kecepatan Danmaku",
        "description": "Buka Pengaturan > Pengaturan Danmaku untuk mengatur opasitas teks, kecepatan gulir, dan jumlah baris maksimum yang terlihat.",
        "keywords": [
          "Opasitas Teks",
          "Kecepatan Gulir",
          "Baris Maks"
        ]
      }
    ]
  },
  "art-komentar-2": {
    "title": "Moderasi Komentar, Tag Spoiler, dan Filter Kata Kasar",
    "summary": "Kreator memiliki kendali penuh untuk menjaga kolom komentar tetap bersih, ramah, dan bebas dari spoiler anime yang tidak diinginkan.",
    "notes": "Penonton juga dapat menyembunyikan komentar bertag [SPOILER] dengan mengaktifkan perlindungan anti-spoiler di pengaturan profil mereka.",
    "steps": [
      {
        "title": "Buka Pengaturan Komunitas Kreator",
        "description": "Buka KuroCreator Studio > Pengaturan > Filter Komunitas.",
        "keywords": [
          "KuroCreator Studio",
          "Komunitas Filter"
        ]
      },
      {
        "title": "Tambah Kata yang Diblokir",
        "description": "Tambahkan kata kunci spoiler karakter atau istilah tidak pantas ke daftar blokir otomatis.",
        "keywords": [
          "Kata yang Diblokir",
          "Filter Spoiler",
          "Daftar Blokir"
        ]
      }
    ]
  },
  "art-komentar-3": {
    "title": "Melaporkan Komentar Negatif, Ujaran Kebencian, dan Spam",
    "summary": "KuroTube dibangun atas dasar saling menghormati. Pengguna dapat melaporkan pelecehan, penipuan, atau ujaran kebencian untuk moderasi yang cepat.",
    "notes": "Identitas pelapor tetap dirahasiakan secara ketat dan tidak pernah diungkapkan kepada akun yang dilaporkan.",
    "steps": [
      {
        "title": "Buka Menu pada Komentar Target",
        "description": "Ketuk ikon tiga titik vertikal di samping komentar yang ingin kamu laporkan.",
        "keywords": [
          "Tiga Titik",
          "Menu Komentar"
        ]
      },
      {
        "title": "Pilih Alasan Laporan",
        "description": "Pilih kategori pelanggaran: Spam atau Penipuan, Ujaran Kebencian, Spoiler Tanpa Tanda, atau Pelecehan.",
        "keywords": [
          "Alasan Laporan",
          "Spam",
          "Ujaran Kebencian"
        ]
      },
      {
        "title": "Kirim Laporan ke Moderator",
        "description": "Ketuk Kirim Laporan. Moderator KuroTube akan meninjau dan mengambil tindakan dalam 24 jam.",
        "keywords": [
          "Kirim Laporan",
          "Moderasi KuroTeam"
        ]
      }
    ]
  },
  "art-komentar-4": {
    "title": "Menyematkan Komentar Teratas di Video Kanalmu",
    "summary": "Kreator dapat menyematkan komentar penting di bagian atas utas untuk koreksi, tautan kredit, atau pengumuman.",
    "steps": [
      {
        "title": "Temukan Komentar yang Akan Disematkan",
        "description": "Buka utas komentar di video kanalmu dan ketuk ikon tiga titik di samping komentar.",
        "keywords": [
          "Sematkan Komentar",
          "Komentar Teratas"
        ]
      },
      {
        "title": "Pilih Sematkan",
        "description": "Konfirmasi penyematan. Hanya satu komentar yang dapat disematkan per video dalam satu waktu.",
        "keywords": [
          "Komentar Teratas",
          "Konfirmasi"
        ]
      }
    ]
  },
  "art-komentar-5": {
    "title": "Memberi Hati Kreator dan Membalas Penonton",
    "summary": "Soroti komentar penonton yang bagus menggunakan lencana Hati Kreator yang menampilkan avatar kanalmu.",
    "steps": [
      {
        "title": "Ketuk Ikon Hati di Bawah Komentar Penonton",
        "description": "Saat masuk sebagai pemilik kanal, ketuk ikon hati di samping tombol jempol ke atas.",
        "keywords": [
          "Hati Kreator",
          "Apresiasi"
        ]
      },
      {
        "title": "Notifikasi Otomatis untuk Penonton",
        "description": "Komentator menerima notifikasi yang menunjukkan komentarnya diberi hati oleh kreator.",
        "keywords": [
          "Notifikasi Hati",
          "Interaksi"
        ]
      }
    ]
  },
  "art-komentar-6": {
    "title": "Membuat Teks, Gambar, dan Postingan GIF di Kanal Tab Komunitas",
    "summary": "Bagikan pembaruan di balik layar, sketsa karya seni, atau meme dengan pelanggan tanpa mengunggah video lengkap.",
    "steps": [
      {
        "title": "Buka Tab Komunitas di Kanal",
        "description": "Buka Kanal, beralih ke tab Komunitas, dan ketuk Buat Postingan.",
        "keywords": [
          "Tab Komunitas",
          "Postingan GIF"
        ]
      },
      {
        "title": "Lampirkan Gambar atau GIF dan Publikasikan",
        "description": "Tulis pembaruan, lampirkan hingga 5 gambar atau animasi GIF, dan ketuk Postingan.",
        "keywords": [
          "Gambar Komunitas",
          "Pembaruan Kanal"
        ]
      }
    ]
  },
  "art-komentar-7": {
    "title": "Menjalankan Teks dan Jajak Pendapat Bergambar di Tab Komunitas",
    "summary": "Biarkan audiens memilih judul anime yang akan Anda ulas berikutnya lewat jajak pendapat instan.",
    "steps": [
      {
        "title": "Pilih Mode Jajak Pendapat di Komposer Komunitas",
        "description": "Di kanal tab Komunitas, ketuk ikon Jajak Pendapat di bawah bilah alat.",
        "keywords": [
          "Jajak Pendapat Komunitas",
          "Voting"
        ]
      },
      {
        "title": "Tambahkan 2 hingga 5 Pilihan dan Publikasikan",
        "description": "Masukkan pertanyaan dan hingga 5 pilihan (dengan opsional gambar), lalu ketuk Postingan.",
        "keywords": [
          "Jajak Pendapat Bergambar",
          "Pilihan Jawaban"
        ]
      }
    ]
  },
  "art-komentar-8": {
    "title": "Mengaktifkan Mode Lambat di Langsung Chat",
    "summary": "Cegah chat banjir saat ribuan penonton berbicara bersamaan dengan menambahkan waktu jeda di antara pesan.",
    "steps": [
      {
        "title": "Buka Pengaturan Chat di Ruang Kontrol Langsung",
        "description": "Di Langsung Siaran atau Tayang perdana kontrol, ketuk gir ikon di dalam panel Langsung Chat.",
        "keywords": [
          "Mode Lambat",
          "Langsung Chat"
        ]
      },
      {
        "title": "Pilih Waktu jeda Interval di Detik",
        "description": "Aktifkan di Mode Lambat dan pilih 5s, 15s, 30s, atau 60s di antara pesan.",
        "keywords": [
          "Interval Pesan",
          "Moderasi Langsung"
        ]
      }
    ]
  },
  "art-komentar-9": {
    "title": "Mengaktifkan Subscribers-Only Langsung Chat",
    "summary": "Jaga langsung conversations terfokus dan terlindungi dari spam bot oleh membatasi chat ke kanal pelanggan.",
    "steps": [
      {
        "title": "Buka Langsung Chat Peserta Pengaturan",
        "description": "Ketuk tiga titik menu pada atas dari langsung chat kotak selama siaran.",
        "keywords": [
          "Hanya Pelanggan",
          "Anti-Bot"
        ]
      },
      {
        "title": "Aktifkan Mode Hanya Pelanggan & Durasi Minimum",
        "description": "Pilih Pelanggan Hanya dan diatur minimum langganan usia (seperti sebagai 10 menit atau 1 hari).",
        "keywords": [
          "Persyaratan Langganan",
          "Chat yang Dikelola"
        ]
      }
    ]
  },
  "art-komentar-10": {
    "title": "Assigning Komunitas Moderators ke Supervise Langsung Chat",
    "summary": "Beri tepercaya komunitas anggota izin ke hapus melanggar aturan pesan atau timeout spammer.",
    "steps": [
      {
        "title": "Tambahkan Handle Pengguna ke Daftar Moderator",
        "description": "Buka Kreator Studio > Pengaturan > Komunitas > Moderator.",
        "keywords": [
          "Moderator Chat",
          "Ikon Kunci Inggris"
        ]
      },
      {
        "title": "Pilih Moderator Standar atau Pengelola",
        "description": "Tempel mereka kanal URL atau @pegangan. Moderators tampilkan khusus biru lencana di samping mereka nama di langsung chat.",
        "keywords": [
          "Lencana Moderator",
          "Timeout"
        ]
      }
    ]
  },
  "art-komentar-11": {
    "title": "Menggunakan [SPOILER] Tag dan Episode Discussion Etiquette",
    "summary": "Lindungi penonton yang belum menonton episode terbaru dengan menandai detail alur dengan tag spoiler.",
    "steps": [
      {
        "title": "Mulai Komentar dengan [SPOILER] Tandai",
        "description": "Ketik [SPOILER] pada awal dari komentar sebelum writing terbaru anime atau manga alur detail.",
        "keywords": [
          "Tag Spoiler",
          "Etika Komunitas"
        ]
      },
      {
        "title": "Teks Secara otomatis Blurs Hingga Diketuk",
        "description": "komentar ditampilkan behind ketuk-to-reveal lapisan sehingga penonton adalah tidak spoiled tidak sengaja.",
        "keywords": [
          "Lapisan Buram",
          "Ketuk untuk Mengungkap"
        ]
      }
    ]
  },
  "art-komentar-12": {
    "title": "Mengaktifkan Pribadi Anti-Spoiler Protection di Komentar & Danmaku",
    "summary": "Secara otomatis sembunyikan spoiler-tagged komentar dan diblokir kata kunci saat mengejar di yang sedang tayang anime serial.",
    "steps": [
      {
        "title": "Buka Privasi & Komunitas Pengaturan",
        "description": "Buka Pengaturan > Privasi & Data > Filter Anti-Spoiler.",
        "keywords": [
          "Anti-Spoiler",
          "Perlindungan Penonton"
        ]
      },
      {
        "title": "Aktifkan Mode Bebas Spoiler",
        "description": "Sakelar di Sembunyikan Spoiler Komentar sehingga berisiko komentar stay diciutkan kecuali pilih ke ungkap mereka.",
        "keywords": [
          "Sembunyikan Spoiler",
          "Komentar yang Diciutkan"
        ]
      }
    ]
  },
  "art-komentar-13": {
    "title": "Menambahkan Interactive Stempel waktu Di dalam Komentar",
    "summary": "Tautan tepat adegan waktu di komentar sehingga pembaca dapat loncat langsung ke itu momen di satu ketuk.",
    "steps": [
      {
        "title": "Ketik MM:SS Waktu Format di Komentar",
        "description": "Tulis stempel waktu suka 03:45 atau 12:08 di dalam komentar teks.",
        "keywords": [
          "Stempel Waktu Komentar",
          "Format 03:45"
        ]
      },
      {
        "title": "Postingan ke Convert ke Clickable Biru Tautan",
        "description": "KuroTube turns stempel waktu ke clickable biru pencarian tautan untuk video pemutar.",
        "keywords": [
          "Tautan Biru",
          "Lompat ke Adegan"
        ]
      }
    ]
  },
  "art-komentar-14": {
    "title": "Pemformatan Bold, Italic, dan Strikethrough Teks di Komentar",
    "summary": "Sorot kunci poin di anime ulasan atau dialog kutipan menggunakan sederhana teks pemformatan sintaks.",
    "steps": [
      {
        "title": "Mengakhiri Kata dengan Pemformatan Simbol",
        "description": "Mengakhiri teks dengan tanda bintang (*bold*), garis bawah (_italic_), atau tanda hubung (-strikethrough-).",
        "keywords": [
          "Format Teks",
          "Tebal Miring"
        ]
      },
      {
        "title": "Postingan dan Periksa Rendered Gaya",
        "description": "Sekaligus diposting, komentar menampilkan dengan diterapkan pemformatan.",
        "keywords": [
          "Gaya Komentar",
          "Tinjau"
        ]
      }
    ]
  },
  "art-komentar-15": {
    "title": "Timing Keluar dan Menyembunyikan Pengguna Dari Kanal",
    "summary": "Jaga diskusi damai oleh menyembunyikan mengganggu pengguna sehingga mereka komentar tidak longer muncul di video.",
    "steps": [
      {
        "title": "Ketuk Tiga Dots di Mengganggu Komentar",
        "description": "Buka pilihan berikutnya ke pengguna mengirim spam atau hinaan.",
        "keywords": [
          "Blokir Pengguna",
          "Sembunyikan Pengguna"
        ]
      },
      {
        "title": "Pilih Sembunyikan Pengguna dari Kanal",
        "description": "Pilih Sembunyikan Pengguna dari Kanal. Komentar mereka selanjutnya tidak terlihat oleh penonton lain di video Anda.",
        "keywords": [
          "Sembunyikan Kanal",
          "Keamanan Komunitas"
        ]
      }
    ]
  },
  "art-komentar-16": {
    "title": "Mengirim Tako Maskot Expression Stiker di Langsung Chat & Komentar",
    "summary": "Menampilkan antusiasme menggunakan resmi animasi stiker dari Tako, lucu biru maskot, dengan 12 ekspresi.",
    "steps": [
      {
        "title": "Ketuk Stiker Ikon di Pesan Input Kotak",
        "description": "Di dalam komentar atau Langsung Chat bilah, ketuk stiker ikon di kanan samping.",
        "keywords": [
          "Stiker Tako",
          "Ekspresi Maskot"
        ]
      },
      {
        "title": "Pilih Tako Stiker dan Kirim",
        "description": "Pilih ekspresi seperti sebagai Suka, Bersemangat, Thumbs-Naik, atau Terkejut ke masukkan mereka ke chat.",
        "keywords": [
          "Tako Chibi",
          "Langsung Chat"
        ]
      }
    ]
  },
  "art-komentar-17": {
    "title": "Mentioning Kreator atau Pengguna dengan @pegangan Tag",
    "summary": "Tandai teman atau kreator di diskusi sehingga mereka terima langsung balasan notifikasi.",
    "steps": [
      {
        "title": "Ketik @ Diikuti oleh Pegangan Nama",
        "description": "Saat menulis komentar atau balasan, ketik @ diikuti oleh pertama huruf dari nama pengguna.",
        "keywords": [
          "Sebutan",
          "@handle"
        ]
      },
      {
        "title": "Pilih Akun dari Autocomplete",
        "description": "Ketuk yang cocok akun di pop-daftar ke tautan mention notifikasi dengan benar.",
        "keywords": [
          "Pelengkapan Otomatis",
          "Notifikasi Tag"
        ]
      }
    ]
  },
  "art-komentar-18": {
    "title": "Customizing Danmaku Warna dan Layar Position (Atas/Bawah)",
    "summary": "Gaya Danmaku pesan sebagai disematkan atas/bawah takarir untuk terjemahan catatan atau khusus reaksi.",
    "steps": [
      {
        "title": "Ketuk Palet Ikon Di samping Danmaku Input",
        "description": "Saat mengetik Danmaku komentar di bawah pemutar, ketuk warna palet ikon.",
        "keywords": [
          "Warna Danmaku",
          "Posisi Teks"
        ]
      },
      {
        "title": "Pilih Warna dan Mode Tampilan",
        "description": "Pilih teks warna (putih, sian, sakura, emas) dan pilih Gulir, Tetap Atas, atau Tetap Bawah mode.",
        "keywords": [
          "Sian",
          "Sakura",
          "Mode Tampilan"
        ]
      }
    ]
  },
  "art-komentar-19": {
    "title": "Meninjau Komentar Ditahan untuk Tinjau di Kreator Studio",
    "summary": "Komentar yang berisi mencurigakan tautan atau sensitif istilah adalah ditahan hingga setujui atau hapus mereka.",
    "steps": [
      {
        "title": "Buka Komentar di Kreator Studio",
        "description": "Buka Kreator Studio > Komunitas > tab Ditahan untuk Ditinjau.",
        "keywords": [
          "Ditahan untuk Ditinjau",
          "Antrean Moderasi"
        ]
      },
      {
        "title": "Setujui, Hapus, atau Tandai sebagai Spam",
        "description": "Ketuk tanda centang ke publikasikan komentar atau sampah ikon ke hapus itu secara permanen.",
        "keywords": [
          "Setujui Komentar",
          "Hapus Spam"
        ]
      }
    ]
  },
  "art-komentar-20": {
    "title": "Mengaktifkan atau Disabling Komentar di Spesifik Video",
    "summary": "Kreator dapat jeda komentar di individual video atau wajib persetujuan sebelum publishing.",
    "steps": [
      {
        "title": "Buka Video Detail di Studio",
        "description": "Pilih target video di Kreator Studio > Konten dan buka Komentar & Rating.",
        "keywords": [
          "Nonaktifkan Komentar",
          "Moderasi Ketat"
        ]
      },
      {
        "title": "Pilih Kebijakan Visibilitas Komentar",
        "description": "Pilih Izinkan Semua, Tahan Berpotensi Tidak pantas Komentar, Tahan Semua, atau Nonaktifkan Komentar.",
        "keywords": [
          "Tahan Semua",
          "Pengaturan Video"
        ]
      }
    ]
  },
  "art-komentar-21": {
    "title": "Mengurutkan Komentar oleh Atas atau Terbaru Pertama",
    "summary": "Sakelar komentar mengurutkan ke baca paling banyak dipilih diskusi atau monitor terbaru langsung reaksi secara kronologis.",
    "steps": [
      {
        "title": "Ketuk Urutkan Oleh di Komentar Header",
        "description": "Di bawah video pemutar, ketuk Urutkan ikon di samping Komentar judul.",
        "keywords": [
          "Urutkan Komentar",
          "Teratas vs Terbaru"
        ]
      },
      {
        "title": "Pilih Komentar Teratas atau Terbaru",
        "description": "Pilih Terbaru Pertama ke lihat yang masuk komentar di terbalik kronologis urutkan.",
        "keywords": [
          "Kronologis",
          "Diskusi Teratas"
        ]
      }
    ]
  },
  "art-komentar-22": {
    "title": "Membuat dan Membagikan 5–60 Detik Video Klip",
    "summary": "Aktifkan lucu momen atau epik anime adegan ke dapat diulang 5–60 detik dapat dibagikan klip.",
    "steps": [
      {
        "title": "Ketuk Gunting (Klip) Tombol Di bawah Pemutar",
        "description": "Saat menonton video, gulir tindakan baris di bawah judul dan ketuk Buat Klip.",
        "keywords": [
          "Buat Klip",
          "Momen Epik"
        ]
      },
      {
        "title": "Pilih Rentang Waktu, Tambahkan Judul, dan Bagikan",
        "description": "Diatur durasi di antara 5 dan 60 detik, judul klip, dan ketuk Bagikan Klip.",
        "keywords": [
          "Tautan Klip",
          "Rentang 60 Detik"
        ]
      }
    ]
  },
  "art-komentar-23": {
    "title": "Bagaimana Suka dan Dislike Memengaruhi Rekomendasi",
    "summary": "Suka dan Dislike sinyal menyesuaikan Beranda rekomendasi saat memberikan pribadi kreator umpan balik.",
    "steps": [
      {
        "title": "Ketuk Thumbs Naik ke Simpan ke Yang disukai Video",
        "description": "Video suka adalah secara otomatis yang disimpan ke Yang disukai Video daftar putar di Perpustakaan.",
        "keywords": [
          "Video yang Disukai",
          "Tombol Suka"
        ]
      },
      {
        "title": "Dislike Jumlah Tetap Pribadi",
        "description": "Dislike jumlah tetap pribadi untuk kreator evaluasi di Studio dan adalah tersembunyi secara publik.",
        "keywords": [
          "Umpan Balik Pribadi",
          "Tidak Suka"
        ]
      }
    ]
  },
  "art-komentar-24": {
    "title": "Mengelola Komentar Balasan dan Komunitas Aktivitas Notifikasi",
    "summary": "Pilih apakah ke terima peringatan untuk balasan, sebutan, atau komunitas jajak pendapat dari yang dilanggan kanal.",
    "steps": [
      {
        "title": "Buka Aplikasi Notifikasi Pengaturan",
        "description": "Ketuk lonceng ikon, lalu ketuk gir ikon di Notifikasi halaman.",
        "keywords": [
          "Peringatan Balasan",
          "Lonceng Notifikasi"
        ]
      },
      {
        "title": "Aktifkan Notifikasi Kategori",
        "description": "Aktifkan Balasan ke ku komentar, Sebutan, dan Komunitas Postingan sebagai sesuai keinginan.",
        "keywords": [
          "Sebutan",
          "Postingan Komunitas"
        ]
      }
    ]
  },
  "art-komentar-25": {
    "title": "Menambahkan Kata yang Diblokir Kustom untuk Moderasi Chat Langsung",
    "summary": "Secara otomatis filter eksternal tautan, gambling spam, dan profanity menggunakan kanal-lebar blocklists.",
    "steps": [
      {
        "title": "Buka Diblokir Kata di Komunitas Pengaturan",
        "description": "Buka Kreator Studio > Pengaturan > Komunitas > Filter Otomatis.",
        "keywords": [
          "Kata yang Diblokir",
          "Filter Otomatis"
        ]
      },
      {
        "title": "Terpisah Kata kunci oleh Commas dan Aktifkan Blokir Tautan",
        "description": "Masukkan comma-separated diblokir istilah dan aktifkan Blokir URLs di baru komentar.",
        "keywords": [
          "Blokir URL",
          "Anti-Spam"
        ]
      }
    ]
  },
  "art-komentar-26": {
    "title": "Requesting Tinjau Jika Komentar Adalah Mistakenly Dihapus",
    "summary": "Jika respectful anime komentar adalah ditahan due ke salah-positif kata kunci yang cocok, dapat submit itu untuk tinjau.",
    "steps": [
      {
        "title": "Periksa Komentar Removal Notice",
        "description": "Buka sistem notice regarding ditahan atau dihapus komentar dan tinjau flagged part.",
        "keywords": [
          "Tinjauan Komentar",
          "Filter AI"
        ]
      },
      {
        "title": "Submit Teks Banding ke Komunitas Dukungan",
        "description": "Gunakan formulir kontak Pusat Bantuan di bawah Komentar & Danmaku dengan cuplikan pesanmu.",
        "keywords": [
          "Banding Komentar",
          "Pusat Bantuan"
        ]
      }
    ]
  },
  "art-wallet-1": {
    "title": "Memahami Ku KuroCoin Digital Currency dan Exchange Rate",
    "summary": "KuroCoin adalah KuroTube's resmi digital currency, tetap pada 1 KuroCoin = Rp 1,000 (atau $0.10) untuk kreator dukungan transaksi.",
    "steps": [
      {
        "title": "Buka Ku KuroCoin Dompet",
        "description": "Buka navigasi Laci atau Bilah samping dan pilih Ku KuroCoin.",
        "keywords": [
          "KuroCoin Saya",
          "Nilai Tukar"
        ]
      },
      {
        "title": "Monitor Aktif Seimbangkan dan Bulanan Riwayat",
        "description": "Di dasbor dompet, lihat Total KuroCoin, Saldo yang Dapat Ditarik, dan Saldo yang Sedang Ditinjau.",
        "keywords": [
          "Total KuroCoin",
          "Saldo yang Dapat Dicairkan"
        ]
      }
    ]
  },
  "art-wallet-2": {
    "title": "Bagaimana ke Atas Naik KuroCoin Bundles dari Dompet Halaman",
    "summary": "Atas KuroCoin seimbangkan dengan tiered bundles itu include bonus koin untuk mengirim hadiah dan subscribing ke VIP kanal.",
    "steps": [
      {
        "title": "Ketuk Beli Koin di Dompet",
        "description": "Buka Ku KuroCoin halaman dan ketuk Beli Koin tombol.",
        "keywords": [
          "Atas Naik",
          "Beli Koin"
        ]
      },
      {
        "title": "Pilih Koin Bundle dan Pembayaran Method",
        "description": "Pilih sesuai keinginan bundle, pilih QRIS atau E-Dompet pembayaran method, dan konfirmasi.",
        "keywords": [
          "Paket Koin",
          "Bonus KuroCoin"
        ]
      }
    ]
  },
  "art-wallet-3": {
    "title": "Panduan ke Atas-Naik Pembayaran Menggunakan Dynamic QRIS Kode",
    "summary": "KuroTube's Dynamic QRIS sistem generates unik QR kode per transaksi kompatibel dengan Indonesian banking aplikasi dan e-dompet.",
    "steps": [
      {
        "title": "Pilih QRIS saat Checkout",
        "description": "Di Atas Naik pembayaran modal, pilih QRIS ke buat dynamic QR kode dengan tepat payable jumlah.",
        "keywords": [
          "QRIS Dinamis",
          "Pindai QR"
        ]
      },
      {
        "title": "Scan atau Simpan QR Gambar Sebelum Expiration",
        "description": "Pindai kode QR menggunakan aplikasi mobile banking atau e-dompet-mu dalam hitung mundur pembayaran yang ditampilkan.",
        "keywords": [
          "Mobile Banking",
          "Jendela Pembayaran"
        ]
      }
    ]
  },
  "art-wallet-4": {
    "title": "Bagaimana ke Atas Naik Menggunakan GoPay Digital Dompet",
    "summary": "Lengkap KuroCoin atas-ups dengan cepat menggunakan GoPay akun linked di Android telepon.",
    "steps": [
      {
        "title": "Pilih GoPay dari Pembayaran Methods",
        "description": "Di KuroCoin checkout layar, pilih GoPay dan ketuk Lanjutkan ke Pembayaran.",
        "keywords": [
          "GoPay",
          "Pembayaran Instan"
        ]
      },
      {
        "title": "Authorize dengan Gojek PIN",
        "description": "Konfirmasi faktur breakdown dan masukkan GoPay PIN hingga transaksi status pembaruan ke Selesai.",
        "keywords": [
          "PIN GoPay",
          "Konfirmasi Biaya"
        ]
      }
    ]
  },
  "art-wallet-5": {
    "title": "Bagaimana ke Atas Naik Menggunakan DANA Digital Dompet",
    "summary": "Gunakan DANA seimbangkan atau linked bank kartu di dalam DANA ke beli KuroCoin bundles dengan nol tersembunyi biaya.",
    "steps": [
      {
        "title": "Pilih Metode Pembayaran DANA",
        "description": "Ketuk DANA di Ku KuroCoin pembayaran selector.",
        "keywords": [
          "DANA",
          "Checkout"
        ]
      },
      {
        "title": "Periksa Telepon Nomor dan DANA PIN",
        "description": "Ikuti amankan redirect ke DANA checkout dan konfirmasi PIN ke terima koin instantly.",
        "keywords": [
          "PIN DANA",
          "Koin Instan"
        ]
      }
    ]
  },
  "art-wallet-6": {
    "title": "Bagaimana ke Atas Naik Menggunakan OVO Digital Dompet",
    "summary": "Bayar untuk KuroCoin bundles menggunakan OVO-registered telepon nomor melalui OVO push notifikasi persetujuan.",
    "steps": [
      {
        "title": "Pilih OVO dan Masukkan Registered Telepon Nomor",
        "description": "Pilih OVO di pembayaran layar dan masukkan seluler nomor linked ke OVO akun.",
        "keywords": [
          "OVO",
          "Notifikasi Push"
        ]
      },
      {
        "title": "Setujui Pembayaran di Aplikasi OVO Dalam 60 Detik",
        "description": "Buka yang masuk OVO push peringatan di telepon dan ketuk Bayar sebelum 60-detik timer expires.",
        "keywords": [
          "Konfirmasi OVO",
          "60 Detik"
        ]
      }
    ]
  },
  "art-wallet-7": {
    "title": "Bagaimana ke Atas Naik Menggunakan ShopeePay dan LinkAja",
    "summary": "Dukungan favorit anime kreator seamlessly menggunakan ShopeePay atau LinkAja seimbangkan langsung dari dompet.",
    "steps": [
      {
        "title": "Pilih ShopeePay atau LinkAja Logo",
        "description": "Di KuroCoin Atas Naik form, ketuk ShopeePay atau LinkAja dan tekan Bayar Sekarang.",
        "keywords": [
          "ShopeePay",
          "LinkAja"
        ]
      },
      {
        "title": "Lengkap Pembayaran di Linked Dompet Aplikasi",
        "description": "Masukkan e-dompet keamanan PIN dan return ke KuroTube ke lihat diperbarui seimbangkan.",
        "keywords": [
          "PIN Keamanan",
          "Pembaruan Saldo"
        ]
      }
    ]
  },
  "art-wallet-8": {
    "title": "Mengirim Animasi Hadiah dan Dukungan Stiker Selama Langsung Streams",
    "summary": "Menampilkan langsung appreciation ke streamers dan anime kreator selama langsung siaran dengan animasi KuroCoin hadiah.",
    "steps": [
      {
        "title": "Ketuk Hadiah Kotak Ikon di Langsung Chat",
        "description": "Saat menonton Langsung Siaran atau Tayang perdana, ketuk hadiah ikon di samping langsung chat input.",
        "keywords": [
          "Hadiah Animasi",
          "Langsung Chat"
        ]
      },
      {
        "title": "Pilih Hadiah dan Konfirmasi Kirim",
        "description": "Pilih hadiah tingkat di KuroCoin dan ketuk Kirim. khusus animation plays di layar untuk semua orang menonton.",
        "keywords": [
          "Kirim Hadiah",
          "Dukungan Kreator"
        ]
      }
    ]
  },
  "art-wallet-9": {
    "title": "Mengirim Pesan Super Danmaku yang Disorot di Video & Siaran Langsung",
    "summary": "Super Danmaku pins pertanyaan atau shout-keluar ke atas dari chat dengan vibrant highlighted latar belakang.",
    "steps": [
      {
        "title": "Pilih Sorot Pesan di Dukungan Menu",
        "description": "Ketuk KuroCoin ikon di Langsung Chat bilah dan pilih Super Danmaku / Sorot Pesan.",
        "keywords": [
          "Super Danmaku",
          "Sorot Pesan"
        ]
      },
      {
        "title": "Tulis Pesan, Pilih Warna Tingkat, dan Kirim",
        "description": "Higher KuroCoin tingkat jaga highlighted pesan disematkan pada atas dari chat untuk longer.",
        "keywords": [
          "Tingkat Warna",
          "Pin Pesan"
        ]
      }
    ]
  },
  "art-wallet-10": {
    "title": "Subscribing ke VIP Kanal Keanggotaan",
    "summary": "Unlock anggota-only video, loyalty lencana di samping nama, dan exclusive kreator stiker packs melalui bulanan keanggotaan.",
    "steps": [
      {
        "title": "Ketuk Join Tombol di Kanal Halaman",
        "description": "Visit favorit creator's kanal dan ketuk Join berikutnya ke Subscribe tombol.",
        "keywords": [
          "Keanggotaan VIP",
          "Tombol Gabung"
        ]
      },
      {
        "title": "Pilih Tingkat VIP dan Konfirmasi dengan KuroCoin",
        "description": "Tinjau setiap Tier's keuntungan dan konfirmasi bulanan penagihan menggunakan KuroCoin seimbangkan.",
        "keywords": [
          "Tingkat VIP",
          "Video Khusus Anggota"
        ]
      }
    ]
  },
  "art-wallet-11": {
    "title": "Monetization Eligibility Requirements untuk KuroTube Kreator",
    "summary": "Learn pelanggan thresholds, tonton-jam targets, dan kebijakan requirements needed ke aktifkan KuroCoin monetization.",
    "steps": [
      {
        "title": "Temui 1,000 Pelanggan dan Tonton-Jam Threshold",
        "description": "Menuju pada paling sedikit 1,000 pelanggan di sepanjang dengan 4,000 teratur tonton jam atau 3 million KuroShorts tayangan di 90 hari.",
        "keywords": [
          "Persyaratan Monetisasi",
          "4.000 Jam Tayang"
        ]
      },
      {
        "title": "Apply untuk Tinjau di Studio Earn Tab",
        "description": "Aktifkan 2FA, maintain nol aktif kebijakan strikes, dan ketuk Apply Sekarang di Studio Monetization tab.",
        "keywords": [
          "Tinjauan Monetisasi",
          "Kreator Studio"
        ]
      }
    ]
  },
  "art-wallet-12": {
    "title": "Saldo yang Dapat Ditarik vs. Saldo yang Sedang Ditinjau Dijelaskan",
    "summary": "Pahami mengapa hadiah atau royalti yang baru diterima sementara tampil sebagai Sedang Ditinjau sebelum berpindah ke Saldo yang Dapat Ditarik.",
    "steps": [
      {
        "title": "Periksa Seimbangkan Breakdown di Ku KuroCoin",
        "description": "Periksa dua kartu saldo utama: KuroCoin yang Dapat Ditarik dan KuroCoin yang Sedang Ditinjau.",
        "keywords": [
          "Sedang Ditinjau",
          "Kliring Keamanan"
        ]
      },
      {
        "title": "Tunggu untuk 72-Jam Keamanan Menghapus Jendela",
        "description": "Baru kreator penghasilan undergo anti-fraud verifikasi untuk 1–3 business hari sebelum menghapus ke Withdrawable Seimbangkan.",
        "keywords": [
          "Verifikasi Royalti",
          "Siap Dicairkan"
        ]
      }
    ]
  },
  "art-wallet-13": {
    "title": "Menarik KuroCoin Seimbangkan ke Lokal Bank Akun",
    "summary": "Cairkan penghasilan kreator KuroCoin-mu langsung ke rekening bankmu dalam 1 hari kerja.",
    "prerequisites": "Withdrawable Seimbangkan meets minimum payout threshold dan KYC identitas verifikasi adalah lengkap.",
    "steps": [
      {
        "title": "Ketuk Tarik di Ku KuroCoin",
        "description": "Buka Ku KuroCoin dan ketuk Tarik tombol.",
        "keywords": [
          "Penarikan",
          "Cairkan"
        ]
      },
      {
        "title": "Masukkan Koin Jumlah dan Destination Bank Akun",
        "description": "Pilih bankmu (BCA, Mandiri, BRI, BNI, dll.), masukkan akun yang terdaftar atas namamu sendiri, dan konfirmasi.",
        "keywords": [
          "Rekening Bank",
          "Kliring Pencairan"
        ]
      }
    ]
  },
  "art-wallet-14": {
    "title": "Menarik KuroCoin Seimbangkan ke Terverifikasi E-Dompet",
    "summary": "Di addition ke bank transfers, kreator dapat tunai keluar penghasilan langsung ke GoPay, DANA, atau OVO.",
    "steps": [
      {
        "title": "Pilih E-Dompet di Penarikan Form",
        "description": "Di Ku KuroCoin penarikan layar, sakelar payout method ke E-Dompet.",
        "keywords": [
          "Pencairan E-Dompet",
          "GoPay DANA OVO"
        ]
      },
      {
        "title": "Verifikasi Nomor Telepon Pemegang Akun",
        "description": "Ensure e-dompet akun adalah fully terverifikasi/upgraded sehingga payout batas adalah tidak ditolak.",
        "keywords": [
          "Dompet Terverifikasi",
          "Nomor Telepon"
        ]
      }
    ]
  },
  "art-wallet-15": {
    "title": "Verifikasi Identitas Kreator (KYC) Sebelum Pencairan Pertama",
    "summary": "Identitas verifikasi protects kreator penghasilan dengan unauthorized withdrawals dan complies dengan financial regulations.",
    "steps": [
      {
        "title": "Buka KYC Form di Dompet Pengaturan",
        "description": "Buka KuroCoin Saya > Verifikasi Identitas Kreator.",
        "keywords": [
          "KYC Kreator",
          "Keamanan Dana"
        ]
      },
      {
        "title": "Unggahan Hapus Government-Issued ID",
        "description": "Tangkap kartu ID atau paspormu dalam pencahayaan terang bersama pemeriksaan selfie cepat. Ulasan selesai dalam 24 jam.",
        "keywords": [
          "ID Verifikasi",
          "Verifikasi Selfie"
        ]
      }
    ]
  },
  "art-wallet-16": {
    "title": "Menonton Bulanan Transaksi Riwayat dan Resmi Faktur",
    "summary": "Jejak semua yang masuk dan outgoing KuroCoin aktivitas oleh bulan dan buka digital faktur lengkap dengan urutkan nomor.",
    "steps": [
      {
        "title": "Pilih Bulan di Ringkasan KuroCoin Bulanan",
        "description": "Di Ku KuroCoin halaman, ketuk bulan selector atau Lihat Semua Bulan ke inspect lengkap ledger.",
        "keywords": [
          "Riwayat Bulanan",
          "Filter Pendapatan"
        ]
      },
      {
        "title": "Ketuk Apa pun Transaksi Baris ke Lihat Faktur",
        "description": "Ketuk apa pun transaksi baris ke buka Resmi Transaksi Faktur modal dengan penuh urutkan ID dan status.",
        "keywords": [
          "Faktur Resmi",
          "Nomor Pesanan"
        ]
      }
    ]
  },
  "art-wallet-17": {
    "title": "Resolving Tertunda KuroCoin Pembelian atau Missing Seimbangkan",
    "summary": "Jika bank atau e-dompet sudah didebit tetapi saldo KuroCoin belum diperbarui, ikuti pemeriksaan sinkronisasi ini.",
    "steps": [
      {
        "title": "Tunggu 5 Menit dan Segarkan Dompet Halaman",
        "description": "Buka kembali Ku KuroCoin dan periksa apakah urutkan nomor appears di transaksi riwayat.",
        "keywords": [
          "Saldo Hilang",
          "Pesanan Tertunda"
        ]
      },
      {
        "title": "Kontak Dukungan dengan Pembayaran Kuitansi",
        "description": "Jika koin haven't arrived setelah 15 menit, submit urutkan nomor dan pembayaran screenshot melalui Bantuan Tengah.",
        "keywords": [
          "Bukti Pembayaran",
          "Dukungan Penagihan"
        ]
      }
    ]
  },
  "art-wallet-18": {
    "title": "Pengembalian dana Kebijakan dan Unauthorized Transaksi Disputes",
    "summary": "Learn yang koin pembelian qualify untuk pengembalian dana dan bagaimana ke laporkan unauthorized akun charges.",
    "steps": [
      {
        "title": "Konfirmasikan Koin Masih Belum Dipakai",
        "description": "Permintaan pengembalian dana dapat diajukan dalam 48 jam setelah pembelian asalkan saldo koin tetap tidak tersentuh.",
        "keywords": [
          "Pengembalian Dana KuroCoin",
          "48 Jam"
        ]
      },
      {
        "title": "Submit Pengembalian dana Ticket di Bantuan Tengah",
        "description": "Sertakan ID Transaksi dan alasan agar tim penagihan kami dapat meninjau kelayakan pengembalian dana.",
        "keywords": [
          "ID Transaksi",
          "Tim Penagihan"
        ]
      }
    ]
  },
  "art-wallet-19": {
    "title": "Memahami Minimum Payouts, Menghapus Biaya, dan Penarikan Taxes",
    "summary": "Tinjau minimum penarikan amounts dan transparan menghapus atau bank biaya breakdowns sebelum initiating payout.",
    "steps": [
      {
        "title": "Inspect Ringkasan Sebelum Confirming Penarikan",
        "description": "Tarik form clearly breaks turun gross jumlah, menghapus biaya, dan net payout sebelum confirmation.",
        "keywords": [
          "Pencairan Minimum",
          "Biaya Kliring"
        ]
      },
      {
        "title": "Temui 50 KuroCoin Minimum Threshold",
        "description": "Ensure Withdrawable Seimbangkan adalah pada paling sedikit 50 KuroCoin (Rp 50,000 / $5.00) ke aktifkan payout confirmation.",
        "keywords": [
          "50 KuroCoin",
          "Pencairan Bersih"
        ]
      }
    ]
  },
  "art-wallet-20": {
    "title": "Mengaktifkan Dedicated Transaksi Keamanan PIN untuk Ku KuroCoin",
    "summary": "Tambahkan 6-digit PIN requirement sebelum mengirim tinggi-nilai hadiah, membeli koin, atau menarik kreator payouts.",
    "steps": [
      {
        "title": "Buka Dompet Keamanan Pengaturan",
        "description": "Ketuk gir ikon di Ku KuroCoin dan pilih Diatur Dompet PIN.",
        "keywords": [
          "PIN Dompet",
          "Keamanan Transaksi"
        ]
      },
      {
        "title": "Diatur Unik 6-Digit PIN",
        "description": "Pilih non-jelas 6-digit combination dan avoid birthdates ke jaga seimbangkan terlindungi.",
        "keywords": [
          "PIN 6 Digit",
          "Perlindungan Saldo"
        ]
      }
    ]
  },
  "art-wallet-21": {
    "title": "Memahami Ad Pendapatan Bagikan dan Fan Dukungan Splits",
    "summary": "KuroTube penawaran kreator competitive pendapatan bagikan melintasi video ads, VIP keanggotaan, dan KuroCoin hadiah.",
    "steps": [
      {
        "title": "Tinjau Pendapatan Split Percentages di Studio",
        "description": "Buka Kreator Studio > Earn ke inspect tepat net pendapatan split ratios untuk setiap monetization siaran.",
        "keywords": [
          "Bagi Hasil",
          "Royalti Iklan"
        ]
      },
      {
        "title": "Monitor Harian Pendapatan Estimates",
        "description": "Estimated royalti pembaruan setiap 24 jam dan finalize cleanly pada selesai dari setiap calendar bulan.",
        "keywords": [
          "Rekonsiliasi Bulanan",
          "Penghasilan Bersih"
        ]
      }
    ]
  },
  "art-wallet-22": {
    "title": "Membeli dan Mengirim Exclusive Anime Stiker Packs dari Komunitas Store",
    "summary": "Spend KuroCoin ke unlock terbatas-edition anime stiker bundles usable melintasi komentar threads dan langsung chats di KuroTube.",
    "steps": [
      {
        "title": "Buka Stiker Catalog dari Stiker Pemilih",
        "description": "Ketuk stiker ikon di komentar dan tekan cart (+) tombol ke browse premium packs.",
        "keywords": [
          "Stiker Eksklusif",
          "Toko Komunitas"
        ]
      },
      {
        "title": "Tukarkan dengan KuroCoin dan Unduh Pack",
        "description": "Pilih favorit stiker pack, konfirmasi KuroCoin pembelian, dan mulai menggunakan mereka secara permanen.",
        "keywords": [
          "Paket Stiker",
          "Tukarkan Koin"
        ]
      }
    ]
  },
  "art-wallet-23": {
    "title": "Mengelola Aktif VIP Keanggotaan dan Canceling Perpanjangan otomatis",
    "summary": "Tinjau semua keanggotaan kanal aktif dan matikan perpanjangan otomatis bulan depan kapan saja tanpa penalti.",
    "steps": [
      {
        "title": "Buka VIP Keanggotaan di Dompet",
        "description": "Buka KuroCoin Saya > Keanggotaan Aktif atau buka tab Keanggotaan di Profil.",
        "keywords": [
          "Kelola Keanggotaan",
          "Perpanjangan Otomatis"
        ]
      },
      {
        "title": "Pilih Batalkan Perpanjangan",
        "description": "Ketuk kanal dan pilih Nonaktifkan Perpanjangan Otomatis. Keuntungan VIP-mu tetap aktif hingga akhir siklus penagihan saat ini.",
        "keywords": [
          "Batalkan VIP",
          "Siklus Penagihan"
        ]
      }
    ]
  },
  "art-wallet-24": {
    "title": "Switching Dompet Tampilkan Currency Di antara IDR dan USD",
    "summary": "Perkiraan nilai fiat KuroCoin menyesuaikan otomatis dengan bahasa dan preferensi mata uang aplikasi Anda.",
    "steps": [
      {
        "title": "Periksa Rate Info di Ku KuroCoin",
        "description": "Ketuk info (i) ikon di Ku KuroCoin header ke lihat tetap equivalents dari Rp 1,000 dan $0.10 per koin.",
        "keywords": [
          "IDR USD Conversion",
          "Kurs Tetap"
        ]
      },
      {
        "title": "Ubah Preferensi Bahasa atau Mata Uang di Pengaturan",
        "description": "Sakelar di antara English dan Indonesian di Pengaturan > Tampilkan & Bahasa ke pembaruan utama tampilkan currency.",
        "keywords": [
          "Format Mata Uang",
          "Pengaturan Wilayah"
        ]
      }
    ]
  },
  "art-wallet-25": {
    "title": "Claiming Seasonal Acara Hadiah dan KuroCoin Bonus Voucher",
    "summary": "Tukarkan resmi promo kode dari KuroCon komunitas acara atau kreator giveaways ke klaim bonus KuroCoin.",
    "steps": [
      {
        "title": "Buka Tukarkan Kode di Ku KuroCoin",
        "description": "Gulir turun Ku KuroCoin dan ketuk Tukarkan Voucher Kode.",
        "keywords": [
          "Kode Voucher",
          "Bonus Acara"
        ]
      },
      {
        "title": "Masukkan Resmi Promo Kode dan Klaim",
        "description": "Masukkan uppercase promo kode accurately sebelum seasonal acara jendela closes.",
        "keywords": [
          "KuroCon",
          "Klaim Bonus"
        ]
      }
    ]
  },
  "art-wallet-26": {
    "title": "Recognizing Kosong KuroCoin Generator Scams dan Phishing Tautan",
    "summary": "Lindungi akun oleh tidak pernah entering passwords atau OTP kode di third-party sites promising kosong KuroCoin.",
    "steps": [
      {
        "title": "Beware dari Generator Sites dan Mencurigakan DMs",
        "description": "KuroTeam tidak pernah distributes KuroCoin melalui eksternal situs web asking untuk login credentials atau verifikasi deposits.",
        "keywords": [
          "Anti-Phishing",
          "Penipuan Koin"
        ]
      },
      {
        "title": "Laporkan Scam Akun ke Keamanan",
        "description": "Segera laporkan spam komentar promoting koin generators dan ubah kata sandi jika dibuka apa pun mencurigakan tautan.",
        "keywords": [
          "Laporan Phishing",
          "Keamanan Dompet"
        ]
      }
    ]
  },
  "art-koleksi-1": {
    "title": "Bagaimana ke Buat Baru Anime Daftar putar dan Tambahkan Video",
    "summary": "Atur pembuka tema, favorit episode, atau animation tutorial ke rapi bertema daftar putar.",
    "steps": [
      {
        "title": "Ketuk Simpan di Pemutar atau Video Kartu",
        "description": "Pilih Simpan / Tambahkan ke Daftar putar ikon di bawah pemutar atau di dalam video kartu tiga titik menu.",
        "keywords": [
          "Buat Daftar Putar",
          "Simpan Video"
        ]
      },
      {
        "title": "Ketuk + Baru Daftar putar dan Masukkan Judul",
        "description": "Masukkan daftar putar nama, pilih privasi level (Publik, Tidak terdaftar, atau Pribadi), dan ketuk Buat.",
        "keywords": [
          "Daftar Putar Baru",
          "Privasi Daftar Putar"
        ]
      }
    ]
  },
  "art-koleksi-2": {
    "title": "Mengurutkan Ulang Video Daftar Putar dan Mengatur Sampul Sampul Kustom",
    "summary": "Urutkan episode secara berurutan atau diatur terbaik video bingkai sebagai daftar putar sampul sampul.",
    "steps": [
      {
        "title": "Buka Daftar putar Detail di Perpustakaan",
        "description": "Buka Daftar Putar dari bilah samping dan buka daftar putar yang ingin edit.",
        "keywords": [
          "Urutan Video",
          "Detail Daftar Putar"
        ]
      },
      {
        "title": "Seret Handles Di samping Video ke Susun ulang",
        "description": "Tekan dan seret dua garis pegangan di samping apa pun butir ke susun ulang, atau pilih Diatur sebagai Daftar putar Sampul dari tiga titik menu.",
        "keywords": [
          "Seret dan Lepas",
          "Sampul Daftar Putar"
        ]
      }
    ]
  },
  "art-koleksi-3": {
    "title": "Inviting Teman ke Co-Manage Collaborative Daftar putar",
    "summary": "Collaborative daftar putar izinkan banyak pengguna ke tambahkan musik video atau anime rekomendasi ke sama bersama daftar.",
    "steps": [
      {
        "title": "Buka Edit Daftar putar Pengaturan dan Aktifkan Kolaborasi",
        "description": "Ketuk pencil ikon di daftar putar dan buka Kolaborator.",
        "keywords": [
          "Daftar Putar Kolaboratif",
          "Undang Teman"
        ]
      },
      {
        "title": "Bagikan Kolaborator Undang Tautan",
        "description": "Aktifkan Kolaborator Dapat Tambahkan Video di dan salin undang tautan ke kirim ke teman.",
        "keywords": [
          "Tautan Undangan",
          "Kolaborator"
        ]
      }
    ]
  },
  "art-koleksi-4": {
    "title": "Menggunakan Tonton Nanti ke Simpan Video untuk Antrean",
    "summary": "Tandai video menarik dengan cepat di Beranda ke Tonton Nanti agar kamu tidak kehilangan jejaknya saat sibuk.",
    "steps": [
      {
        "title": "Ketuk Clock Ikon atau Tiga titik Menu",
        "description": "Buka tiga titik menu di apa pun video kartu dan pilih Simpan ke Tonton Nanti.",
        "keywords": [
          "Tonton Nanti",
          "Simpan Antrean"
        ]
      },
      {
        "title": "Hapus Video yang Ditonton",
        "description": "Buka Tonton Nanti dan pilih Hapus Yang ditonton Video ke jaga antrean rapi.",
        "keywords": [
          "Hapus yang Ditonton",
          "Antrean Tontonan"
        ]
      }
    ]
  },
  "art-koleksi-5": {
    "title": "Melanjutkan Pemutaran Secara otomatis Dari Di mana Ditinggalkan Mati",
    "summary": "KuroTube mengingat stempel waktu pemutaran terakhirmu sehingga video dilanjutkan tepat di tempat kamu berhenti saat dibuka kembali.",
    "steps": [
      {
        "title": "Periksa Kemajuan Bilah di Video Sampul",
        "description": "Sebagian yang ditonton video tampilkan sian kemajuan bilah di sepanjang bawah tepi dari sampul.",
        "keywords": [
          "Lanjutkan Pemutaran",
          "Posisi Terakhir"
        ]
      },
      {
        "title": "Ketuk Video ke Lanjutkan Secara otomatis",
        "description": "Buka kembali video dari Beranda atau Riwayat ke pilih segera dari yang disimpan stempel waktu.",
        "keywords": [
          "Bilah Kemajuan",
          "Lanjutkan"
        ]
      }
    ]
  },
  "art-koleksi-6": {
    "title": "Mengelola Yang disukai Video Daftar dan Memfilter oleh Kategori",
    "summary": "Kunjungi kembali setiap anime MV, OST, atau tinjau yang disukai di satu teratur perpustakaan halaman.",
    "steps": [
      {
        "title": "Buka Yang disukai Video di Perpustakaan",
        "description": "Ketuk Yang disukai Video di Bilah samping atau Navigasi Laci.",
        "keywords": [
          "Video yang Disukai",
          "Perpustakaan"
        ]
      },
      {
        "title": "Putar Semua Secara berurutan atau Shuffle",
        "description": "Ketuk Putar Semua atau Shuffle ke putar melalui favorit continuously.",
        "keywords": [
          "Putar Semua",
          "Acak"
        ]
      }
    ]
  },
  "art-koleksi-7": {
    "title": "Mengunduh Seluruh Daftar putar Luring untuk Panjang Perjalanan",
    "summary": "Simpan waktu sebelum penerbangan atau kereta perjalanan oleh mengunduh seluruh daftar putar dari episode di satu ketuk.",
    "steps": [
      {
        "title": "Buka Daftar putar ke Unduh",
        "description": "Buka apa pun daftar putar detail halaman yang berisi luring-eligible video.",
        "keywords": [
          "Unduh Daftar Putar",
          "Travel"
        ]
      },
      {
        "title": "Ketuk Unduh di Daftar putar Header",
        "description": "Ketuk downward arrow ikon pada atas dari daftar putar dan pilih preferred resolusi.",
        "keywords": [
          "Resolusi Luring",
          "Unduh Massal"
        ]
      }
    ]
  },
  "art-koleksi-8": {
    "title": "Membatasi Luring Unduhan ke Wi-Fi Hanya",
    "summary": "Cegah besar episode unduhan dari menguras seluler data oleh membatasi unduhan ke Wi-Fi jaringan.",
    "steps": [
      {
        "title": "Buka Aplikasi Unduh Pengaturan",
        "description": "Buka Profil > Unduhan dan ketuk ikon Gir di kanan atas.",
        "keywords": [
          "Hanya Wi-Fi",
          "Pengaturan Unduhan"
        ]
      },
      {
        "title": "Aktifkan Unduhan Hanya via Wi-Fi",
        "description": "Sakelar di Unduh melalui Wi-Fi Hanya sehingga antrean jeda secara otomatis di seluler data.",
        "keywords": [
          "Jeda Otomatis",
          "Hemat Data"
        ]
      }
    ]
  },
  "art-koleksi-9": {
    "title": "Menggunakan Cerdas Unduhan Tailored ke Interests",
    "summary": "Cerdas Unduhan secara otomatis menyimpan mendatang episode atau terkurasi pilihan saat mengisi daya di Wi-Fi.",
    "steps": [
      {
        "title": "Aktifkan Cerdas Unduhan di Unduhan",
        "description": "Buka Unduhan > Pengaturan dan aktifkan di Cerdas Unduhan.",
        "keywords": [
          "Unduhan Cerdas",
          "Otomatis"
        ]
      },
      {
        "title": "Diatur Maksimum Penyimpanan Batas",
        "description": "Diatur penyimpanan batas (seperti sebagai 2 GB atau 5 GB) sehingga perangkat penyimpanan tidak pernah penuh tanpa diduga.",
        "keywords": [
          "Batas Penyimpanan",
          "Penyimpanan Perangkat"
        ]
      }
    ]
  },
  "art-koleksi-10": {
    "title": "Memperbarui Luring Video Lisensi Setelah 30 Hari",
    "summary": "Luring yang disimpan video wajib singkat internet periksa setiap 30 hari ke periksa lisensi validitas.",
    "steps": [
      {
        "title": "Hubungkan ke Aktif Internet Koneksi",
        "description": "Hubungkan telepon ke Wi-Fi atau seluler data untuk beberapa detik dan buka KuroTube.",
        "keywords": [
          "Lisensi Luring",
          "30 Hari"
        ]
      },
      {
        "title": "Buka Unduhan untuk Otomatis Perpanjangan",
        "description": "unduhan daftar secara otomatis memperbarui luring pemutaran sertifikat untuk lain 30 hari.",
        "keywords": [
          "Perbarui Sertifikat",
          "Unduhan"
        ]
      }
    ]
  },
  "art-koleksi-11": {
    "title": "Deleting Spesifik Yang diunduh Video atau Freeing Luring Penyimpanan",
    "summary": "Kosongkan ruang penyimpanan Android dengan menghapus video yang diunduh yang sudah selesai kamu tonton.",
    "steps": [
      {
        "title": "Buka Unduhan Halaman",
        "description": "Buka Profil > Unduhan untuk melihat ukuran berkas setiap video yang disimpan.",
        "keywords": [
          "Hapus Unduhan",
          "Penyimpanan Gratis"
        ]
      },
      {
        "title": "Ketuk Tiga Dots dan Pilih Hapus dari Unduhan",
        "description": "Kamu juga dapat mengetuk Hapus Semua Unduhan di Pengaturan Unduhan untuk menghapus semua berkas yang disimpan sekaligus.",
        "keywords": [
          "Ukuran Berkas",
          "Hapus Semua"
        ]
      }
    ]
  },
  "art-koleksi-12": {
    "title": "Choosing Standard vs. HD Kualitas untuk Luring Unduhan",
    "summary": "Seimbangkan unduh berkas ukuran dengan yang tersedia perangkat penyimpanan sebelum menyimpan video luring.",
    "steps": [
      {
        "title": "Buka Unduh Kualitas Pengaturan",
        "description": "Buka Unduhan > Pengaturan > Kualitas Unduhan.",
        "keywords": [
          "Kualitas Unduhan",
          "480p vs 720p"
        ]
      },
      {
        "title": "Pilih Tanya Setiap Kali atau Atur Kualitas Bawaan",
        "description": "Pilih 480p untuk ringkas berkas (~120 MB per episode) atau 720p/1080p untuk jernih HD pemutaran.",
        "keywords": [
          "Ukuran Ringkas",
          "Tanya Setiap Kali"
        ]
      }
    ]
  },
  "art-koleksi-13": {
    "title": "Mengelola Yang dilanggan Kanal dan Rilis Lonceng Notifikasi",
    "summary": "Kelola anime kanal ikuti dan pilih yang ones kirim instan lonceng peringatan di baru unggahan.",
    "steps": [
      {
        "title": "Buka Langganan dan Ketuk Semua",
        "description": "Buka Langganan dan ketuk Semua atau Kelola pada atas kanan dari kanal baris.",
        "keywords": [
          "Langganan",
          "Notifikasi Lonceng"
        ]
      },
      {
        "title": "Pilih Semua, Yang dipersonalisasi, atau Tidak ada di Lonceng Ikon",
        "description": "Ketuk lonceng ikon di samping setiap kanal ke sesuaikan instan unggahan notifikasi.",
        "keywords": [
          "Semua Notifikasi",
          "Kelola Kanal"
        ]
      }
    ]
  },
  "art-koleksi-14": {
    "title": "Memfilter Langganan Umpan oleh Panjang Video, Shorts, atau Langsung",
    "summary": "Gunakan filter chip di Langganan ke fokus di penuh episode tanpa mencampur di pendek klip.",
    "steps": [
      {
        "title": "Buka Langganan Halaman",
        "description": "Ketuk Langganan di utama navigasi.",
        "keywords": [
          "Filter Langganan",
          "Video Panjang"
        ]
      },
      {
        "title": "Ketuk Filter Chip Di atas Video Umpan",
        "description": "Pilih Hari ini, Lanjutkan Menonton, Belum ditonton, Langsung, atau Postingan.",
        "keywords": [
          "Belum Ditonton",
          "Chip Filter"
        ]
      }
    ]
  },
  "art-koleksi-15": {
    "title": "Menghapus Satu Video dari Tonton Riwayat Tanpa Menghapus Semuanya",
    "summary": "Hapus video yang tidak sengaja diklik agar tidak memengaruhi rekomendasi anime Berandamu.",
    "steps": [
      {
        "title": "Buka Tonton Riwayat",
        "description": "Buka Profil atau bilah samping dan pilih Riwayat.",
        "keywords": [
          "Hapus Riwayat",
          "Satu Butir"
        ]
      },
      {
        "title": "Ketuk Tiga Dots dan Pilih Hapus dari Tonton Riwayat",
        "description": "video adalah segera dihapus dari riwayat dan dikeluarkan dari mendatang rekomendasi.",
        "keywords": [
          "Rekomendasi Bersih",
          "Menu Tiga Titik"
        ]
      }
    ]
  },
  "art-koleksi-16": {
    "title": "Mengaktifkan Tonton Istirahat Pengingat",
    "summary": "Lindungi mata selama larut malam anime maraton dengan otomatis istirahat peringatan pada yang dipilih interval.",
    "steps": [
      {
        "title": "Buka Waktu Yang ditonton Pengaturan di Profil",
        "description": "Buka Pengaturan > Tampilan & Aplikasi > Ingatkan Saya untuk Istirahat.",
        "keywords": [
          "Istirahat Menonton",
          "Kesehatan Mata"
        ]
      },
      {
        "title": "Diatur Istirahat Pengingat Frekuensi",
        "description": "Pilih setiap 30, 60, atau 90 menit. Pemutaran dengan lembut menjeda ke menampilkan istirahat pengingat.",
        "keywords": [
          "Interval Istirahat",
          "Sehat Marathon"
        ]
      }
    ]
  },
  "art-koleksi-17": {
    "title": "Menjadwalkan Waktu tidur Pengingat",
    "summary": "Diatur waktu tidur mulai dan selesai waktu sehingga KuroTube mengingatkan ke mengakhiri larut malam menonton.",
    "steps": [
      {
        "title": "Buka Waktu tidur Pengingat Pengaturan",
        "description": "Buka Pengaturan > Tampilan & Aplikasi > Ingatkan Saya Saat Waktu Tidur.",
        "keywords": [
          "Pengingat Waktu Tidur",
          "Jadwal Tidur"
        ]
      },
      {
        "title": "Diatur Mulai Waktu dan Tunggu Hingga Video Selesai",
        "description": "Masukkan tidur jam dan aktifkan Tunggu hingga video selesai sebelum menampilkan pengingat.",
        "keywords": [
          "Tunggu Hingga Selesai",
          "Jam Tidur"
        ]
      }
    ]
  },
  "art-koleksi-18": {
    "title": "Menambahkan Satu Video ke Banyak Daftar putar pada Sekaligus",
    "summary": "Assign satu video ke Favorit Musik dan Animation References bersamaan dari satu dialog.",
    "steps": [
      {
        "title": "Buka Simpan ke Daftar putar Dialog",
        "description": "Ketuk Simpan di bawah pemutar atau di video kartu menu.",
        "keywords": [
          "Multi-Daftar Putar",
          "Kotak Centang"
        ]
      },
      {
        "title": "Centang Semua Daftar Putar Tujuan",
        "description": "Pilih kotak centang di samping setiap daftar putar yang kamu inginkan, lalu tutup modal.",
        "keywords": [
          "Pilih Daftar Putar",
          "Simpan Cepat"
        ]
      }
    ]
  },
  "art-koleksi-19": {
    "title": "Mencari untuk Spesifik Video Di dalam Panjang Tonton Riwayat",
    "summary": "Temukan video yang ditonton minggu lalu tanpa manual menggulir melalui ratusan dari entri.",
    "steps": [
      {
        "title": "Buka Riwayat dan Ketuk Cari Riwayat Bilah",
        "description": "Buka Riwayat dan ketuk Cari riwayat tontonan di bagian atas.",
        "keywords": [
          "Riwayat Pencarian",
          "Filter Tanggal"
        ]
      },
      {
        "title": "Ketik Anime Judul atau Kreator Kata kunci",
        "description": "daftar filter secara dinamis ke menampilkan yang cocok lampau video.",
        "keywords": [
          "Kata Kunci Riwayat",
          "Cari Video"
        ]
      }
    ]
  },
  "art-koleksi-20": {
    "title": "Membagikan Publik Daftar putar ke Komunitas dan Sosial Media",
    "summary": "Bagikan terkurasi daftar dari terbaik anime pembuka tema dengan teman melalui satu bersih daftar putar tautan.",
    "steps": [
      {
        "title": "Diatur Daftar putar Privasi ke Publik atau Tidak terdaftar",
        "description": "Buka daftar putar dan periksa itu adalah tidak diatur ke Pribadi sehingga orang lain dapat lihat itu.",
        "keywords": [
          "Bagikan Daftar Putar",
          "Publik"
        ]
      },
      {
        "title": "Ketuk Bagikan di Daftar putar Header",
        "description": "Ketuk Bagikan ikon dan salin tautan atau kirim langsung ke pesan aplikasi.",
        "keywords": [
          "Salin Tautan",
          "Kurasi Anime"
        ]
      }
    ]
  },
  "art-koleksi-21": {
    "title": "Menyimpan Lain Creator’s Daftar putar ke Perpustakaan",
    "summary": "Ikuti terkurasi daftar putar dari lain kanal sehingga baru episode muncul secara otomatis di Perpustakaan.",
    "steps": [
      {
        "title": "Buka Daftar putar di Creator’s Kanal",
        "description": "Pilih Daftar putar tab di apa pun kanal halaman dan buka daftar putar ingin.",
        "keywords": [
          "Simpan Eksternal Daftar putar",
          "Perpustakaan"
        ]
      },
      {
        "title": "Ketuk Tambahkan (+) Simpan ke Perpustakaan",
        "description": "Ketuk Simpan Daftar putar sehingga itu tetap dapat diakses di Perpustakaan menu.",
        "keywords": [
          "Perpustakaan",
          "Pembaruan Otomatis"
        ]
      }
    ]
  },
  "art-koleksi-22": {
    "title": "Fixing Luring Unduhan Macet pada 0% atau Dijeda",
    "summary": "Jika unduh antrean stall despite aktif koneksi, segarkan antrean dan periksa perangkat penyimpanan dan Wi-Fi pengaturan.",
    "steps": [
      {
        "title": "Periksa Wi-Fi Hanya Pengaturan dan Kosong Penyimpanan",
        "description": "Pastikan Hanya Wi-Fi tidak memblokir unduhan seluler dan verifikasi setidaknya 500 MB ruang kosong.",
        "keywords": [
          "Antrean Macet",
          "Unduhan 0%"
        ]
      },
      {
        "title": "Jeda dan Lanjutkan Unduh Antrean",
        "description": "Ketuk stalled butir di Unduhan, pilih Jeda lalu Lanjutkan, atau hapus dan re-unduh.",
        "keywords": [
          "Jeda dan Lanjutkan",
          "Unduh Ulang"
        ]
      }
    ]
  },
  "art-koleksi-23": {
    "title": "Menggunakan Waktu Yang ditonton Kartu ke Jejak Menonton Aktivitas",
    "summary": "Lihat harian dan mingguan total tonton durasi metrik langsung dari Profil menu.",
    "steps": [
      {
        "title": "Buka Waktu Yang ditonton di Profil Tab",
        "description": "Buka Profil tab dan pilih Waktu Yang ditonton.",
        "keywords": [
          "Waktu Ditonton",
          "Statistik Harian"
        ]
      },
      {
        "title": "Tinjau Grafik 7 Hari Terakhir",
        "description": "Periksa harian rata-rata tonton menit dan sesuaikan istirahat pengingat dari sama layar.",
        "keywords": [
          "Grafik Mingguan",
          "Kontrol Waktu"
        ]
      }
    ]
  },
  "art-koleksi-24": {
    "title": "Mengakses Unduhan Lokal dengan Cepat Saat Sepenuhnya Luring",
    "summary": "Gunakan cepat pintasan ke menuju Unduhan halaman bahkan saat perangkat memiliki nol jaringan konektivitas.",
    "steps": [
      {
        "title": "Buka KuroTube Saat Luring",
        "description": "Saat terputus, aplikasi menampilkan Luring spanduk dengan langsung pintasan tombol ke Unduhan.",
        "keywords": [
          "Mode Pesawat",
          "Pintasan Luring"
        ]
      },
      {
        "title": "Ketuk Buka Unduhan",
        "description": "Pilih apa pun yang disimpan video ke putar segera dengan HD kualitas dan lokal subtitel.",
        "keywords": [
          "Putar Luring",
          "Subtitel Lokal"
        ]
      }
    ]
  },
  "art-keamanan-1": {
    "title": "Bagaimana ke Aktifkan Dua-Langkah Verifikasi (2FA) dengan OTP",
    "summary": "Dua-langkah verifikasi protects KuroTube akun dari unauthorized akses oleh requiring OTP kode whenever signing di dari baru perangkat.",
    "prerequisites": "authenticator aplikasi (Google Authenticator / Microsoft Authenticator) atau aktif seluler telepon nomor.",
    "notes": "Store darurat Cadangan Kode di aman place di case ever kehilangan akses ke perangkat.",
    "steps": [
      {
        "title": "Buka Privasi & Keamanan Menu",
        "description": "Buka Pengaturan > Keamanan Akun > Verifikasi Dua Langkah.",
        "keywords": [
          "Pengaturan",
          "Keamanan Akun",
          "Verifikasi 2 Langkah"
        ]
      },
      {
        "title": "Hubungkan Aplikasi Authenticator Anda",
        "description": "Scan secret QR kode atau masukkan pengaturan kunci ke authenticator aplikasi.",
        "keywords": [
          "Kode QR Rahasia",
          "Google Authenticator"
        ]
      },
      {
        "title": "Periksa Pertama 6-Digit Kode",
        "description": "Masukkan 6-digit kode displayed di authenticator aplikasi ke konfirmasi akun protection activation.",
        "keywords": [
          "OTP 6 Digit",
          "Konfirmasi Aktivasi"
        ]
      }
    ]
  },
  "art-keamanan-2": {
    "title": "Mengelola Tonton Riwayat, Cari Riwayat, dan Daftar putar Privasi",
    "summary": "KuroTube memberi lengkap kontrol melalui penjelajahan riwayat data ke jaga pribadi anime tonton aktivitas pribadi.",
    "notes": "Menghapus tonton riwayat mengatur ulang yang dipersonalisasi video rekomendasi di Beranda umpan.",
    "steps": [
      {
        "title": "Buka Riwayat Pengaturan",
        "description": "Buka Tonton Riwayat dari profil, lalu ketuk Pilihan tombol di atas-benar sudut.",
        "keywords": [
          "Riwayat Tontonan",
          "Opsi"
        ]
      },
      {
        "title": "Jeda atau Hapus Riwayat",
        "description": "Pilih Jeda Riwayat Tontonan untuk menonton tanpa mencatat entri, atau Hapus Semua Riwayat untuk menghapus log tontonan Anda.",
        "keywords": [
          "Jeda Riwayat",
          "Hapus Semua Riwayat"
        ]
      }
    ]
  },
  "art-keamanan-3": {
    "title": "Mengelola Android Perangkat Izin (Camera, Mikrofon, dan Penyimpanan)",
    "summary": "KuroTube mematuhi prinsip Hak Istimewa Paling Sedikit, hanya meminta izin yang benar-benar diperlukan untuk fitur pengguna tertentu.",
    "notes": "dapat revoke opsional izin kapan saja tanpa affecting core anime video pemutaran di KuroTube.",
    "steps": [
      {
        "title": "Buka Aplikasi Izin Pengaturan",
        "description": "Buka Pengaturan > Izin Aplikasi di dalam KuroTube, atau buka Pengaturan Sistem Android > Aplikasi > KuroTube > Izin.",
        "keywords": [
          "Izin Aplikasi",
          "Pengaturan Sistem"
        ]
      },
      {
        "title": "Kelola Akses Kamera dan Mikrofon",
        "description": "Camera dan Mikrofon izin adalah hanya needed saat mencatat unggahan di Kreator Studio, taking profil foto, atau menggunakan Suara Cari.",
        "keywords": [
          "Izin Kamera",
          "Izin Mikrofon",
          "Kreator Studio"
        ]
      },
      {
        "title": "Kelola Akses Media dan Penyimpanan",
        "description": "Penyimpanan akses adalah used solely untuk menyimpan luring unduhan dan exporting pengguna-requested captures.",
        "keywords": [
          "Izin Penyimpanan",
          "Unduhan Luring"
        ]
      }
    ]
  },
  "art-keamanan-4": {
    "title": "Monitoring dan Akhir Aktif Login Sesi di Lain Perangkat",
    "summary": "Inspect setiap telepon, tablet, atau browser currently signed di ke akun dan revoke unfamiliar perangkat segera.",
    "steps": [
      {
        "title": "Buka Aktif Sesi Daftar di Pengaturan",
        "description": "Buka Pengaturan > Akun & Keamanan dan gulir ke panel Perangkat & Sesi Aktif.",
        "keywords": [
          "Sesi Aktif",
          "Perangkat Tidak Dikenal"
        ]
      },
      {
        "title": "Ketuk Keluar di Perangkat yang Tidak Dikenali",
        "description": "Ketuk ikon Keluar/Hapus di samping perangkat mencurigakan apa pun, lalu perbarui kata sandi akunmu segera.",
        "keywords": [
          "Akhiri Sesi",
          "Ubah Kata Sandi"
        ]
      }
    ]
  },
  "art-keamanan-5": {
    "title": "Menggunakan 2FA Cadangan Kode Jika Kehilangan Telepon",
    "summary": "Masuk ke akunmu meski perangkat authenticator-mu hilang atau rusak dengan memasukkan kode pemulihan cadangan sekali pakai 8 digit.",
    "steps": [
      {
        "title": "Pilih Coba Lain Way di OTP Layar",
        "description": "Saat saat diminta untuk 6-digit 2FA kode, ketuk Gunakan Darurat Cadangan Kode tautan.",
        "keywords": [
          "Kode Cadangan",
          "OTP Hilang"
        ]
      },
      {
        "title": "Masukkan Satu dari Yang disimpan Cadangan Kode",
        "description": "Masukkan yang belum dipakai cadangan kode, lalu buat baru diatur di dalam Keamanan Pengaturan segera.",
        "keywords": [
          "Kode Darurat",
          "Buat Kode Baru"
        ]
      }
    ]
  },
  "art-keamanan-6": {
    "title": "Turning Di Incognito Mode Saat Menonton",
    "summary": "Browse dan tonton video tanpa meninggalkan jejak di tonton riwayat, cari riwayat, atau rekomendasi profil.",
    "steps": [
      {
        "title": "Buka Akun Menu atau Profil Tab",
        "description": "Ketuk avatar profil dan pilih Aktifkan Di Incognito Mode.",
        "keywords": [
          "Incognito Mode",
          "Penjelajahan Pribadi"
        ]
      },
      {
        "title": "Aktifkan Mati Incognito Mode Saat Selesai",
        "description": "incognito topi ikon stays terlihat di atas bilah saat aktif. Ketuk itu kapan saja ke selesai pribadi sesi.",
        "keywords": [
          "Tanpa Jejak Riwayat",
          "Sesi Pribadi"
        ]
      }
    ]
  },
  "art-keamanan-7": {
    "title": "Setting Privasi untuk Langganan, Yang disukai Video, dan Yang disimpan Daftar putar",
    "summary": "Sembunyikan yang dilanggan kanal dan favorit daftar putar sehingga hanya dapat lihat mereka.",
    "steps": [
      {
        "title": "Buka Privasi & Data di Pengaturan",
        "description": "Buka Pengaturan > Privasi & Data dan cari tombol Visibilitas Publik.",
        "keywords": [
          "Privasi Langganan",
          "Daftar Putar Pribadi"
        ]
      },
      {
        "title": "Aktifkan Jaga Ku Daftar Pribadi Tombol",
        "description": "Aktifkan di Jaga semua ku langganan pribadi, Jaga yang disukai video pribadi, dan Jaga yang disimpan daftar putar pribadi.",
        "keywords": [
          "Tombol Privasi",
          "Sembunyikan Daftar"
        ]
      }
    ]
  },
  "art-keamanan-8": {
    "title": "Mengaktifkan Restricted Mode untuk Keluarga Menonton",
    "summary": "Filter keluar dewasa tema, intens kekerasan, dan sensitif komentar saat membagikan perangkat dengan anak atau keluarga.",
    "steps": [
      {
        "title": "Buka Pengaturan > Privasi & Data",
        "description": "Buka Pengaturan dan cari untuk Restricted Mode opsi.",
        "keywords": [
          "Mode Terbatas",
          "Aman untuk Keluarga"
        ]
      },
      {
        "title": "Aktifkan Mode Terbatas dan Kunci dengan PIN",
        "description": "Aktifkan sakelar Mode Terbatas. Kamu juga dapat mengunci pengaturan ini di perangkat sehingga tidak dapat diubah sembarangan.",
        "keywords": [
          "Filter Konten",
          "Kunci PIN"
        ]
      }
    ]
  },
  "art-keamanan-9": {
    "title": "Mengelola Mikrofon Izin Exclusively untuk Suara Cari",
    "summary": "KuroTube activates mikrofon hanya saat tekan Suara Cari mic tombol dan tidak pernah mencatat audio di latar belakang.",
    "steps": [
      {
        "title": "Beri Mikrofon Izin Saat Saat diminta",
        "description": "pertama waktu ketuk mic ikon di cari bilah, pilih \"Saat menggunakan aplikasi\" di Android izin prompt.",
        "keywords": [
          "Izin Mikrofon",
          "Pencarian Suara"
        ]
      },
      {
        "title": "Tinjau atau Revoke Izin Kapan saja",
        "description": "Jika previously ditolak, ketuk Buka Aplikasi Pengaturan di prompt atau buka melalui Pengaturan > Privasi.",
        "keywords": [
          "Cabut Izin",
          "Izin Android"
        ]
      }
    ]
  },
  "art-keamanan-10": {
    "title": "Menggunakan Android Foto Pemilih Tanpa Luas Penyimpanan Izin",
    "summary": "Saat memilih profil avatar atau screenshot lampiran, KuroTube uses Android's bawaan Foto Pemilih sehingga aplikasi hanya mengakses gambar pilih.",
    "steps": [
      {
        "title": "Ketuk Gambar Unggahan di Profil atau Bantuan Tengah",
        "description": "Ketuk avatar profil saat editing atau screenshot unggahan kotak di dukungan ticket.",
        "keywords": [
          "Pemilih Foto",
          "Privasi Media"
        ]
      },
      {
        "title": "Pilih Gambar dari Android Sistem Pemilih",
        "description": "Hanya yang dipilih foto adalah bersama dengan aplikasi tanpa memberikan akses ke seluruh galeri.",
        "keywords": [
          "Hak Akses Minimal",
          "Keamanan Galeri"
        ]
      }
    ]
  },
  "art-keamanan-11": {
    "title": "Handling Sign-In Peringatan dari Tidak dikenal Lokasi atau Perangkat",
    "summary": "Langkah darurat yang harus segera diambil jika kamu menerima peringatan keamanan tentang masuk dari perangkat yang tidak kamu kenali.",
    "steps": [
      {
        "title": "Klik Bukan Saya di Surel Peringatan Keamanan",
        "description": "Buka KuroTeam Keamanan peringatan surel dan ketuk Amankan Ku Akun.",
        "keywords": [
          "Login Mencurigakan",
          "Amankan Akun"
        ]
      },
      {
        "title": "Revoke Semua Sesi, Ubah Kata sandi, dan Periksa 2FA",
        "description": "Diatur baru kata sandi, selesai semua aktif perangkat sesi di Pengaturan, dan tinjau authenticator pengaturan.",
        "keywords": [
          "Cabut Sesi",
          "Verifikasi 2FA"
        ]
      }
    ]
  },
  "art-keamanan-12": {
    "title": "Reporting Kanal Impersonation atau Kreator Identitas Theft",
    "summary": "Laporkan palsu akun pretending ke gunakan kanal nama, avatar, dan unggahan ke mislead penonton.",
    "steps": [
      {
        "title": "Buka Impersonator Kanal dan Ketuk Tiga Dots",
        "description": "Navigate ke impersonator's kanal profil dan pilih Laporkan Pengguna.",
        "keywords": [
          "Impersonation",
          "Akun Palsu"
        ]
      },
      {
        "title": "Pilih Peniruan Identitas dan Sertakan URL Kanal Asli",
        "description": "Include resmi kanal URL sehingga moderators dapat periksa ownership dan act dengan palsu akun.",
        "keywords": [
          "Verifikasi Kepemilikan",
          "Laporan Peniruan Identitas"
        ]
      }
    ]
  },
  "art-keamanan-13": {
    "title": "Meminta Penghapusan video karena Pelanggaran Privasi atau Doxxing",
    "summary": "Jika video seseorang mengekspos detail pribadi sensitifmu tanpa persetujuan (alamat rumah, nomor telepon, atau wajah), ajukan permintaan penghapusan privasi.",
    "steps": [
      {
        "title": "Catat URL video dan Stempel Waktu Pelanggaran",
        "description": "Salin tautan video dan rentang stempel waktu persis saat informasi pribadimu muncul.",
        "keywords": [
          "Anti-Doxxing",
          "Pelanggaran Privasi"
        ]
      },
      {
        "title": "Kirim Keluhan Privasi melalui Pusat Bantuan",
        "description": "Pilih Keamanan & Privasi di formulir Hubungi Kami dan tentukan segmen mana yang harus diburamkan atau dihapus.",
        "keywords": [
          "Hapus Info Pribadi",
          "Keluhan Privasi"
        ]
      }
    ]
  },
  "art-keamanan-14": {
    "title": "Memverifikasi surel Resmi Asli dari Keamanan KuroTeam",
    "summary": "Pastikan pesan reset kata sandi atau pemberitahuan akun benar-benar berasal dari domain resmi KuroTube sebelum mengklik tautan apa pun.",
    "steps": [
      {
        "title": "Periksa Alamat Pengirim Lengkap dan Verifikasi SPF/DKIM",
        "description": "surel resmi KuroTube selalu dikirim dari domain terverifikasi dan tidak akan pernah meminta kata sandimu.",
        "keywords": [
          "Keaslian Surel",
          "domain Resmi"
        ]
      },
      {
        "title": "Periksa Pusat Keamanan Dalam Aplikasi Jika Ragu",
        "description": "Hindari mengklik tautan mencurigakan; buka Pengaturan langsung di dalam aplikasi untuk memverifikasi status akun.",
        "keywords": [
          "Anti-Phishing",
          "Status Akun"
        ]
      }
    ]
  },
  "art-keamanan-15": {
    "title": "Mengelola Preferensi Lokasi regional Opsional",
    "summary": "Izin lokasi sepenuhnya opsional dan hanya digunakan jika kamu mengaktifkan penemuan tren regional dan metode pembayaran lokal.",
    "steps": [
      {
        "title": "Tinjau Permintaan Lokasi di Pengaturan Izin",
        "description": "Buka Pengaturan > Privasi & data > Izin Aplikasi dan periksa status Lokasi.",
        "keywords": [
          "Izin Lokasi",
          "Tren Regional"
        ]
      },
      {
        "title": "Pilih Wilayah Konten Secara Manual Tanpa GPS",
        "description": "Anda selalu dapat memilih wilayah konten secara manual di Pengaturan tanpa memberikan akses GPS perangkat.",
        "keywords": [
          "Wilayah Manual",
          "Tanpa GPS"
        ]
      }
    ]
  },
  "art-keamanan-16": {
    "title": "Mengelola Penyimpanan Perangkat Lokal (LocalStorage & IndexedDB)",
    "summary": "Pelajari data apa yang disimpan secara lokal di perangkat Anda dan cara menghapusnya kapan saja untuk privasi penuh.",
    "steps": [
      {
        "title": "Pahami Data Apa yang Disimpan Secara Lokal",
        "description": "Penyimpanan lokal menyimpan preferensi tema, stempel waktu lanjutan pemutaran, dan cache profil agar aplikasi terbuka cepat saat luring.",
        "keywords": [
          "IndexedDB",
          "Data Lokal"
        ]
      },
      {
        "title": "Hapus Data Penjelajahan Lokal di Pengaturan",
        "description": "Buka Pengaturan > Penyimpanan & Data dan pilih Hapus Data Lokal untuk mengatur ulang penyimpanan sesi WebView/peramban.",
        "keywords": [
          "Hapus Data",
          "WebView"
        ]
      }
    ]
  },
  "art-keamanan-17": {
    "title": "Melindungi Anak dengan Kontrol Orang Tua",
    "summary": "Gabungkan Mode Terbatas, jeda riwayat, dan kunci PIN agar tontonan anime ramah anak tetap aman.",
    "steps": [
      {
        "title": "Aktifkan Mode Terbatas dan Kunci Perangkat",
        "description": "Buka Pengaturan > Privasi & Data, aktifkan Mode Terbatas, dan kunci dengan verifikasi perangkat.",
        "keywords": [
          "Kontrol Orang Tua",
          "Ramah Anak"
        ]
      },
      {
        "title": "Nonaktifkan Putar Otomatis dan Atur Batas Layar Harian",
        "description": "Matikan Putar Otomatis dan atur Pengingat Istirahat setiap 30 menit untuk mengelola waktu layar harian.",
        "keywords": [
          "Waktu Layar",
          "Batas Harian"
        ]
      }
    ]
  },
  "art-keamanan-18": {
    "title": "Menonaktifkan Iklan yang Dipersonalisasi Berdasarkan Riwayat Tontonan",
    "summary": "Atur pengaturan privasi Anda agar rekomendasi promosi tidak pernah bergantung pada riwayat pencarian atau tontonan pribadi Anda.",
    "steps": [
      {
        "title": "Buka Pengaturan > Privasi & Data",
        "description": "Gulir ke bagian Personalisasi & Analitik di halaman Privasi & Data.",
        "keywords": [
          "Personalisasi Iklan",
          "Privasi Data"
        ]
      },
      {
        "title": "Matikan Personalisasi Promosi",
        "description": "Matikan sakelar untuk hanya menerima promosi umum tanpa pelacakan minat apa pun.",
        "keywords": [
          "Nonaktifkan Pelacakan",
          "Privasi"
        ]
      }
    ]
  },
  "art-keamanan-19": {
    "title": "Menilai Keamanan Tautan Eksternal di Deskripsi Video Kreator",
    "summary": "KuroTube menampilkan layar peringatan interstisial setiap kali Anda mengetuk tautan eksternal yang berpotensi berisiko di deskripsi atau komentar.",
    "steps": [
      {
        "title": "Periksa domain Tujuan di Layar Konfirmasi Tautan",
        "description": "Saat mengetuk URL eksternal, periksa domain tujuan lengkap yang ditampilkan di perintah pengalihan KuroTube.",
        "keywords": [
          "Tautan Eksternal",
          "Dialog Peringatan"
        ]
      },
      {
        "title": "Batalkan Jika Domain Terlihat Asing atau Meniru Situs Resmi",
        "description": "Ketuk Kembali ke KuroTube jika tujuan menggunakan ejaan mirip atau ekstensi domain yang mencurigakan.",
        "keywords": [
          "Cegah Malware",
          "URL Palsu"
        ]
      }
    ]
  },
  "art-keamanan-20": {
    "title": "Meninjau Log Aktivitas Keamanan Akun 30 Hari Terakhir",
    "summary": "Audit perubahan kata sandi, pembaruan tautan surel, dan peristiwa masuk yang sensitif selama sebulan terakhir.",
    "steps": [
      {
        "title": "Buka Pengaturan > Akun & Keamanan",
        "description": "Buka Aktivitas Keamanan Terkini di bawah tab Akun & Keamanan.",
        "keywords": [
          "Log Keamanan",
          "Audit Akun"
        ]
      },
      {
        "title": "Periksa Stempel Waktu, Jenis Perangkat, dan Tindakan",
        "description": "Verifikasi bahwa setiap peristiwa keamanan yang tercatat cocok dengan tindakan Anda sendiri.",
        "keywords": [
          "Peristiwa Keamanan",
          "Riwayat Masuk"
        ]
      }
    ]
  },
  "art-keamanan-21": {
    "title": "Mengajukan Pemberitahuan Penghapusan Hak Cipta Resmi (DMCA Takedown)",
    "summary": "Pemegang hak dapat mengajukan pemberitahuan penghapusan formal jika karya video asli mereka diunggah ulang secara penuh tanpa otorisasi.",
    "steps": [
      {
        "title": "Siapkan Bukti Kepemilikan Asli",
        "description": "Catat URL video asli Anda, URL unggahan ulang yang melanggar, dan dokumentasi hak cipta pendukung.",
        "keywords": [
          "DMCA Takedown",
          "Hak Cipta"
        ]
      },
      {
        "title": "Kirimkan Formulir Pelanggaran Hak Cipta",
        "description": "Gunakan Laporkan pada video > Melanggar Hak Saya > Masalah Hak Cipta agar tim hukum kami dapat meninjaunya.",
        "keywords": [
          "Tim Hukum",
          "Unggah Ulang"
        ]
      }
    ]
  },
  "art-keamanan-22": {
    "title": "Melindungi Akun Kreator dari Pembajakan",
    "summary": "Ikuti daftar periksa keamanan lanjutan ini untuk kanal dengan basis pelanggan besar dan saldo Koin Kuro yang aktif.",
    "steps": [
      {
        "title": "Wajibkan 2FA Berbasis Aplikasi, Bukan SMS",
        "description": "Aplikasi authenticator jauh lebih tahan terhadap serangan penukaran SIM daripada OTP SMS.",
        "keywords": [
          "Anti-Pembajakan",
          "Aplikasi Authenticator"
        ]
      },
      {
        "title": "Gunakan Surel Khusus Terpisah untuk Pengelolaan Studio",
        "description": "Jangan pernah mencantumkan surel masuk utama Anda sebagai surel pertanyaan bisnis publik Anda di halaman kanal Anda.",
        "keywords": [
          "Surel Bisnis",
          "Keamanan Kreator"
        ]
      }
    ]
  },
  "art-keamanan-23": {
    "title": "Menghapus Riwayat Pencarian Secara Otomatis dan Manual",
    "summary": "Hapus saran kata kunci lampau yang Anda ketik ke bilah pencarian KuroTube.",
    "steps": [
      {
        "title": "Ketuk Bilah Pencarian untuk Melihat Kueri Terkini",
        "description": "Ketuk kotak Pencarian di atas layar dan tekan lama kata kunci terkini apa pun untuk menghapusnya satu per satu.",
        "keywords": [
          "Riwayat Pencarian",
          "Hapus Kata Kunci"
        ]
      },
      {
        "title": "Hapus Semua Riwayat Pencarian di Pengaturan",
        "description": "Buka Pengaturan > Privasi & Data dan ketuk Hapus Riwayat Pencarian untuk menghapus seluruh log seketika.",
        "keywords": [
          "Hapus Pencarian",
          "Log Pencarian"
        ]
      }
    ]
  },
  "art-keamanan-24": {
    "title": "Memahami Enkripsi Data dan Keamanan Koneksi di KuroTube",
    "summary": "Semua lalu lintas autentikasi, transaksi Koin Kuro, dan pesan dukungan dienkripsi menggunakan protokol TLS modern.",
    "steps": [
      {
        "title": "Sesi Masuk & Pembayaran Terenkripsi",
        "description": "Kredensial kata sandi tidak pernah disimpan dalam teks biasa dan semua pertukaran token terjadi melalui kanal terenkripsi.",
        "keywords": [
          "Enkripsi TLS",
          "Hashing Kata Sandi"
        ]
      },
      {
        "title": "Jaga Versi Aplikasi Anda Tetap Terbaru",
        "description": "Jaga KuroTube tetap diperbarui untuk menerima pembaruan sertifikat keamanan terbaru dan patch sistem.",
        "keywords": [
          "Patch Keamanan",
          "Versi Terbaru"
        ]
      }
    ]
  },
  "art-keamanan-25": {
    "title": "Mengelola Notifikasi Aplikasi Android dan Kanal Peringatan Sistem",
    "summary": "Konfigurasikan POST_Notifikasi di Android 13+ agar Anda hanya menerima kanal notifikasi yang penting bagi Anda.",
    "steps": [
      {
        "title": "Buka Pengaturan Notifikasi Android untuk KuroTube",
        "description": "Buka Pengaturan Perangkat > Aplikasi > KuroTube > Notifikasi.",
        "keywords": [
          "Notifikasi Android",
          "Kanal Notifikasi"
        ]
      },
      {
        "title": "Matikan Kanal yang Tidak Diperlukan",
        "description": "Aktifkan/nonaktifkan kanal seperti Unggahan Langganan, Balasan Komentar, atau Peringatan Keamanan secara terpisah.",
        "keywords": [
          "Kategori Notifikasi",
          "Android 13+"
        ]
      }
    ]
  },
  "art-keamanan-26": {
    "title": "Melaporkan Kerentanan Keamanan Teknis (Pengungkapan Bertanggung Jawab)",
    "summary": "Peneliti keamanan atau pengguna yang menemukan celah privasi atau bug keamanan dapat melaporkannya secara bertanggung jawab ke KuroTeam.",
    "steps": [
      {
        "title": "Dokumentasikan Langkah Reproduksi dengan Aman",
        "description": "Catat temuan teknis tanpa mengakses atau mengubah data pengguna lain atau menjalankan uji beban agresif.",
        "keywords": [
          "Bug Bounty",
          "Kerentanan Keamanan"
        ]
      },
      {
        "title": "Kirimkan Laporan di bawah Keamanan & Privasi",
        "description": "Kirim detail lengkap melalui Pusat Bantuan > Hubungi Kami agar tim keamanan kami dapat menyelidikinya dengan segera.",
        "keywords": [
          "Tim Keamanan",
          "Responsible Disclosure"
        ]
      }
    ]
  },
  "art-cari-1": {
    "title": "Tips Menemukan Judul Anime, OST, dan Kreator dengan Kata Kunci Tertentu",
    "summary": "Gunakan bilah pencarian cerdas KuroTube untuk menemukan video berdasarkan judul lagu, nama karakter, pengisi suara, atau kanal kreator.",
    "steps": [
      {
        "title": "Ketuk Kaca Pembesar di Header Atas",
        "description": "Masukkan judul anime atau nama kreator di bilah Pencarian KuroTube dan pilih dari saran instan.",
        "keywords": [
          "Cari KuroTube",
          "Kata Kunci"
        ]
      },
      {
        "title": "Gunakan Tanda Kutip untuk Pencocokan Frasa Persis",
        "description": "Bungkus frasa dalam tanda kutip ganda (misalnya \"Opening 60FPS\") untuk menemukan urutan kata yang persis.",
        "keywords": [
          "Frasa Persis",
          "Operator Pencarian"
        ]
      }
    ]
  },
  "art-cari-2": {
    "title": "Menggunakan Pencarian Suara dalam Bahasa Inggris dan Bahasa Indonesia",
    "summary": "Temukan video anime favorit tanpa menggunakan tangan dengan mengucapkan judul melalui pengenalan ucapan Android bawaan.",
    "prerequisites": "Izin mikrofon diberikan dan pengenalan ucapan Google diaktifkan.",
    "steps": [
      {
        "title": "Ketuk Ikon Mikrofon di Samping Bilah Pencarian",
        "description": "Ketuk ikon mikrofon untuk meluncurkan indikator mendengarkan Tako.",
        "keywords": [
          "Pencarian Suara",
          "Ikon Mikrofon"
        ]
      },
      {
        "title": "Ucapkan Kata Kunci Anda dengan Jelas",
        "description": "Ucapkan judul anime atau nama kreator dengan lantang. Transkripsi langsung mengisi hasil pencarian secara otomatis.",
        "keywords": [
          "Transkripsi Suara",
          "Waktu Nyata"
        ]
      }
    ]
  },
  "art-cari-3": {
    "title": "Memfilter Hasil Pencarian berdasarkan Kategori, Durasi, dan Kualitas 60FPS",
    "summary": "Persempit hasil pencarian ke video berdurasi penuh, klip Shorts, atau unggahan 60FPS dan 4K terverifikasi.",
    "steps": [
      {
        "title": "Buka Panel Filter pada Hasil Pencarian",
        "description": "Setelah menjalankan pencarian, ketuk Filter di bawah bilah pencarian.",
        "keywords": [
          "Filter Pencarian",
          "60FPS"
        ]
      },
      {
        "title": "Terapkan Kriteria Gabungan",
        "description": "Pilih tanggal unggahan (Minggu Ini/Bulan Ini), jenis (Video/Kanal/Daftar Putar), dan lencana HD/60FPS.",
        "keywords": [
          "Tanggal Unggahan",
          "Kriteria Filter"
        ]
      }
    ]
  },
  "art-cari-4": {
    "title": "Menemukan Kanal Langsung dengan Pencarian @handle",
    "summary": "Mengetik @ diikuti handle kreator memunculkan kartu kanal resmi mereka tepat di atas.",
    "steps": [
      {
        "title": "Mulai Pencarian Anda dengan @",
        "description": "Ketik misalnya @kuroteam atau @kreator_name ke bilah pencarian.",
        "keywords": [
          "Pencarian @handle",
          "Kanal Resmi"
        ]
      },
      {
        "title": "Ketuk Kartu Kanal di Atas",
        "description": "Kartu kanal yang cocok dengan jumlah pelanggan dan tombol Berlangganan muncul pertama.",
        "keywords": [
          "Kartu Kanal",
          "Hasil Teratas"
        ]
      }
    ]
  },
  "art-cari-5": {
    "title": "Menjelajahi Konten berdasarkan #Hashtag Tren Komunitas",
    "summary": "Ketuk hashtag biru di atas judul atau di dalam deskripsi untuk menelusuri umpan kurasi topik anime yang cocok.",
    "steps": [
      {
        "title": "Ketuk Hashtag di Halaman Tontonan atau Pencarian",
        "description": "Ketuk tag seperti #AnimeMV, #Sakuga, atau #KuroShorts di bawah pemutar video.",
        "keywords": [
          "#Tag",
          "Hashtag"
        ]
      },
      {
        "title": "Jelajahi Halaman Hashtag Kurasi",
        "description": "Halaman hashtag menampilkan unggahan paling populer dan terbaru yang menggunakan tag tersebut.",
        "keywords": [
          "Kurasi Tag",
          "Tren"
        ]
      }
    ]
  },
  "art-cari-6": {
    "title": "Bertemu Tako Maskot Interaktif di Menu Aplikasi",
    "summary": "Tako si gurita biru chibi yang lucu adalah maskot resmi KuroTube yang menampilkan 12 ekspresi animasi dan efek suara.",
    "steps": [
      {
        "title": "Ketuk Tako di Header atau Drawer Navigasi",
        "description": "Ketuk Tako di bilah atas atau di dalam panggung maskot di Drawer Navigasi.",
        "keywords": [
          "Maskot Tako",
          "12 Ekspresi"
        ]
      },
      {
        "title": "Siklus Ekspresi dan Efek Suara yang Menyenangkan",
        "description": "Setiap ketukan berganti melalui reaksi animasi seperti Senang, Mengedip, Cinta, dan Bersemangat.",
        "keywords": [
          "Animasi Tako",
          "SFX Maskot"
        ]
      }
    ]
  },
  "art-cari-7": {
    "title": "Mengalihkan Animasi Maskot Tako untuk Menghemat Baterai",
    "summary": "Jika Anda lebih suka antarmuka statis tanpa gerakan maskot di menu, matikan animasi Tako dalam satu ketukan.",
    "steps": [
      {
        "title": "Buka Pengaturan > Tampilan & Aplikasi",
        "description": "Buka Pengaturan dan buka Tampilan & Aplikasi.",
        "keywords": [
          "Animasi Maskot",
          "Hemat Baterai"
        ]
      },
      {
        "title": "Alihkan Animasi Maskot",
        "description": "Aktifkan atau nonaktifkan Animasi Maskot kapan saja sesuai preferensi visual Anda.",
        "keywords": [
          "Alihan Animasi",
          "Preferensi Tampilan"
        ]
      }
    ]
  },
  "art-cari-8": {
    "title": "Menggunakan Chip Kategori Beranda untuk Berpindah Topik dengan Cepat",
    "summary": "Bilah kategori di atas Beranda memungkinkan Anda memfilter umpan Anda ke MV Anime, Permainan, Cover Musik, atau Vlog secara instan.",
    "steps": [
      {
        "title": "Gulir Bilah Kategori di Atas Beranda",
        "description": "Di Beranda, geser secara horizontal melintasi chip seperti Semua, MV Anime, Permainan, Cover Musik, dan Tutorial.",
        "keywords": [
          "Chip Kategori",
          "Umpan Beranda"
        ]
      },
      {
        "title": "Ketuk Kategori yang Anda Inginkan",
        "description": "Umpan video diperbarui seketika; ketuk Semua untuk kembali ke umpan Beranda campuran Anda.",
        "keywords": [
          "Filter Beranda",
          "MV Anime"
        ]
      }
    ]
  },
  "art-cari-9": {
    "title": "Menyembunyikan Video yang Tidak Diinginkan dengan Tidak Tertarik",
    "summary": "Beri tahu rekomendasi Beranda saat Anda tidak menyukai topik yang disarankan agar saran mendatang menjadi lebih tajam.",
    "steps": [
      {
        "title": "Ketuk Tiga Titik pada Kartu Video Beranda",
        "description": "Buka menu tiga titik pada kartu video apa pun yang ingin Anda hapus dari Beranda.",
        "keywords": [
          "Tidak Tertarik",
          "Umpan Beranda"
        ]
      },
      {
        "title": "Pilih Tidak Tertarik dan Alasan Opsional",
        "description": "Video menghilang seketika dan Anda dapat memberikan umpan balik seperti Sudah ditonton atau Bukan minat saya.",
        "keywords": [
          "Alasan Rekomendasi",
          "Sesuaikan Umpan"
        ]
      }
    ]
  },
  "art-cari-10": {
    "title": "Menghentikan Rekomendasi dari Kanal Tertentu",
    "summary": "Jika kanal yang tidak Anda ikuti terus muncul di saran Anda, bisukan rekomendasinya dengan mudah.",
    "steps": [
      {
        "title": "Buka Tiga Titik pada Video Apa Pun dari Kanal Itu",
        "description": "Ketuk ikon tiga titik pada kartu di Beranda atau Berikutnya.",
        "keywords": [
          "Jangan Rekomendasikan",
          "Bisukan Kanal"
        ]
      },
      {
        "title": "Pilih Jangan Rekomendasikan Kanal",
        "description": "Video dari kanal itu berhenti muncul di saran Beranda kecuali Anda mencarinya.",
        "keywords": [
          "Umpan Bersih",
          "Preferensi"
        ]
      }
    ]
  },
  "art-cari-11": {
    "title": "Cara Kerja Rekomendasi Beranda KuroTube dan Cara Mengatur Ulangnya",
    "summary": "Pelajari sinyal apa yang membentuk umpan Beranda Anda dan cara mengatur ulang profil rekomendasi Anda dari awal.",
    "steps": [
      {
        "title": "Pahami Sinyal Rekomendasi Utama",
        "description": "Saran mencerminkan riwayat tontonan, kanal yang dilanggan, tingkat penyelesaian tontonan, dan video yang disukai.",
        "keywords": [
          "Algoritma Beranda",
          "Sinyal Minat"
        ]
      },
      {
        "title": "Atur Ulang Rekomendasi dengan Menghapus Riwayat",
        "description": "Buka Pengaturan > Privasi & Data dan hapus Riwayat Tontonan & Pencarian untuk memulai dari awal.",
        "keywords": [
          "Atur Ulang Algoritma",
          "Segarkan Umpan"
        ]
      }
    ]
  },
  "art-cari-12": {
    "title": "Mengaktifkan dan Menyesuaikan Tema Gelap OLED (#00040C)",
    "summary": "KuroTube menampilkan tema gelap OLED yang dalam dengan aksen sian (#2596adalah) untuk tontonan malam yang nyaman dan penghematan daya AMOLED.",
    "steps": [
      {
        "title": "Buka Tema di Pengaturan Tampilan",
        "description": "Buka Pengaturan > Tampilan & Aplikasi > Tema Aplikasi.",
        "keywords": [
          "Tema Gelap OLED",
          "AMOLED"
        ]
      },
      {
        "title": "Pilih Gelap, Terang, atau Ikuti Sistem",
        "description": "Pilih Mode Gelap untuk kontras OLED #00040C yang sangat dalam pada layar yang kompatibel.",
        "keywords": [
          "Mode Gelap",
          "Kontras Nyaman"
        ]
      }
    ]
  },
  "art-cari-13": {
    "title": "Menggunakan KuroTube dengan Pembaca Layar TalkBack Android",
    "summary": "Semua butir navigasi, ikon tindakan, dan kartu video menyertakan label deskriptif untuk pengguna pembaca layar Android.",
    "steps": [
      {
        "title": "Aktifkan TalkBack di Pengaturan Aksesibilitas Android",
        "description": "Aktifkan pembaca layar Android di pengaturan aksesibilitas sistem perangkat Anda.",
        "keywords": [
          "TalkBack",
          "Aksesibilitas"
        ]
      },
      {
        "title": "Geser ke Kiri atau Kanan untuk Menavigasi Kontrol Interaktif",
        "description": "TalkBack mengumumkan judul video, durasi, nama kanal, dan fungsi kontrol pemutar.",
        "keywords": [
          "Pembaca Layar",
          "Navigasi Suara"
        ]
      }
    ]
  },
  "art-cari-14": {
    "title": "Menyesuaikan Skala Font Sistem & Dalam Aplikasi untuk Membaca Lebih Mudah",
    "summary": "KuroTube menghormati penskalaan font sistem dan menyediakan ukuran teks khusus untuk keterbacaan yang mudah.",
    "steps": [
      {
        "title": "Sesuaikan Ukuran Font di Pengaturan Tampilan Perangkat",
        "description": "Buka Pengaturan Android > Tampilan > Ukuran & Gaya Font untuk menskalakan teks UI.",
        "keywords": [
          "Skala Font",
          "Keterbacaan"
        ]
      },
      {
        "title": "Skalakan Teks Pemutar Secara Terpisah",
        "description": "Di dalam pemutar, ketuk Gir > Subtitel > Ukuran Font untuk mengubah ukuran teks secara terpisah.",
        "keywords": [
          "Ukuran Subtitel",
          "Teks Besar"
        ]
      }
    ]
  },
  "art-cari-15": {
    "title": "Memutar Lagu Cover & OST Anime dengan Mode Musik",
    "summary": "Video Musik & Cover membawa lencana catatan dan mendukung daftar putar berkelanjutan dan mendengarkan di latar belakang.",
    "steps": [
      {
        "title": "Pilih Musik / Cover & Remix di Beranda",
        "description": "Ketuk chip Cover & Remix di atas Beranda atau cari anisong favorit Anda.",
        "keywords": [
          "Mode Musik",
          "Cover & Remix"
        ]
      },
      {
        "title": "Aktifkan Putar Latar Belakang atau Ulangi",
        "description": "Antrekan video musik secara berurutan atau aktifkan audio latar belakang untuk mendengarkan saat menggunakan aplikasi lain.",
        "keywords": [
          "Anisong",
          "Daftar Putar Musik"
        ]
      }
    ]
  },
  "art-cari-16": {
    "title": "Menemukan Rilisan Anime Baru melalui Unggulan & Tren",
    "summary": "Ikuti potongan sakuga segar, AMV teratas mingguan, dan diskusi tren di seluruh komunitas.",
    "steps": [
      {
        "title": "Periksa Video Unggulan di Atas Beranda",
        "description": "Buka Beranda untuk menelusuri Video Unggulan yang dikurasi berdasarkan kualitas visual dan keterlibatan yang meningkat.",
        "keywords": [
          "Video Unggulan",
          "Anime Tren"
        ]
      },
      {
        "title": "Jelajahi Tren Kategori",
        "description": "Gunakan chip kategori untuk memeriksa pilihan tren di Musik, Permainan, dan MV Anime.",
        "keywords": [
          "Bagan Tren",
          "Jelajahi"
        ]
      }
    ]
  },
  "art-cari-17": {
    "title": "Menggunakan Tata Letak Navigasi Adaptif di Tablet dan Perangkat Lipat",
    "summary": "Pada layar lebar, tablet, dan perangkat lipat, KuroTube secara otomatis mengadaptasi navigasi bawah menjadi Rel Navigasi samping.",
    "steps": [
      {
        "title": "Putar Tablet atau Buka Perangkat Lipat Anda",
        "description": "Setelah lebar layar melewati titik henti tablet, navigasi utama berpindah dengan rapi ke tepi kiri.",
        "keywords": [
          "Tata Letak Tablet",
          "Perangkat Lipat"
        ]
      },
      {
        "title": "Ciutkan atau Perluas Bilah Samping agar Pas",
        "description": "Ketuk ikon menu kiri atas untuk memperluas label bilah samping atau memadatkannya menjadi ikon.",
        "keywords": [
          "Bilah Samping Ringkas",
          "Layar Besar"
        ]
      }
    ]
  },
  "art-cari-18": {
    "title": "Mengonfigurasi Bahasa Konten dan Preferensi Rekomendasi Regional",
    "summary": "Sesuaikan wilayah konten Anda saat Anda menginginkan umpan tren yang disesuaikan untuk kreator Indonesia, Jepang, atau Global.",
    "steps": [
      {
        "title": "Buka Pengaturan > Tampilan & Aplikasi",
        "description": "Gulir ke Lokasi & Bahasa Konten di dalam pengaturan Tampilan & Aplikasi.",
        "keywords": [
          "Wilayah Konten",
          "Kreator Jepang"
        ]
      },
      {
        "title": "Pilih Wilayah Tren Pilihan Anda",
        "description": "Pilih Indonesia, Jepang, atau Global agar umpan Beranda Anda mencerminkan wilayah yang Anda pilih.",
        "keywords": [
          "Indonesia",
          "Global"
        ]
      }
    ]
  },
  "art-cari-19": {
    "title": "Menggunakan Saran Pencarian Cepat dan Kata Kunci Populer",
    "summary": "Saat Anda mengetik hanya satu atau dua kata, pelengkapan otomatis menyarankan serial anime yang cocok dan topik tren.",
    "steps": [
      {
        "title": "Mulai Mengetik di Bilah Pencarian KuroTube",
        "description": "Ketik beberapa huruf pertama judul anime sebelum menekan Cari.",
        "keywords": [
          "Saran Pencarian",
          "Pelengkapan Otomatis"
        ]
      },
      {
        "title": "Ketuk Saran atau Gunakan Panah Persempit",
        "description": "Ketuk saran apa pun untuk mencari seketika, atau ketuk ikon panah untuk mempersempitnya lebih lanjut.",
        "keywords": [
          "Persempit Kueri",
          "Pencarian Cepat"
        ]
      }
    ]
  },
  "art-cari-20": {
    "title": "Menonaktifkan Saran Pencarian Berdasarkan Riwayat Lampau",
    "summary": "Jaga bilah pencarian Anda tetap bersih di layar bersama dengan menjeda penyimpanan riwayat kata kunci lampau.",
    "steps": [
      {
        "title": "Buka Pengaturan > Privasi & Data",
        "description": "Buka Privasi & Data dan gulir ke pengaturan Riwayat Pencarian.",
        "keywords": [
          "Jeda Riwayat Pencarian",
          "Bilah Pencarian Bersih"
        ]
      },
      {
        "title": "Aktifkan Jeda Riwayat Pencarian",
        "description": "Aktifkan Jeda Riwayat Pencarian agar kueri mendatang tidak disimpan sebagai saran.",
        "keywords": [
          "Privasi Pencarian",
          "Jeda"
        ]
      }
    ]
  },
  "art-cari-21": {
    "title": "Mengaktifkan Mode Fokus Bebas Gangguan di Halaman Tontonan",
    "summary": "Sembunyikan rekomendasi samping dan komentar sementara saat membenamkan diri dalam episode dramatis.",
    "steps": [
      {
        "title": "Pilih Mode Teater atau Layar Penuh di Pemutar",
        "description": "Ketuk Mode Teater untuk menyorot viewport video lebar.",
        "keywords": [
          "Mode Fokus",
          "Bebas Gangguan"
        ]
      },
      {
        "title": "Matikan Danmaku Sementara Jika Diperlukan",
        "description": "Ketuk alihan Danmaku untuk menghapus teks melayang selama adegan emosional utama.",
        "keywords": [
          "Sembunyikan Danmaku",
          "Mode Sinematik"
        ]
      }
    ]
  },
  "art-cari-22": {
    "title": "Memahami Lencana Terverifikasi dan Label Musik pada Kartu Video",
    "summary": "Pelajari arti tanda centang terverifikasi, lencana not musik, dan tag 60FPS/Langsung di seluruh kartu video.",
    "steps": [
      {
        "title": "Mengidentifikasi Tanda Centang Biru dan Lencana Not Musik",
        "description": "Tanda centang biru menandai kanal terverifikasi resmi, sedangkan not musik menandai rilisan artis resmi.",
        "keywords": [
          "Lencana Terverifikasi",
          "Label Musik"
        ]
      },
      {
        "title": "Periksa Lencana Resolusi dan Durasi pada Sampul",
        "description": "Sudut kanan bawah sampul menampilkan total durasi, atau Langsung merah saat siaran langsung.",
        "keywords": [
          "Lencana Langsung",
          "Durasi Video"
        ]
      }
    ]
  },
  "art-cari-23": {
    "title": "Menggunakan Tindakan Cepat Tekan Lama pada Kartu Video",
    "summary": "Simpan ke Tonton Nanti atau salin tautan lebih cepat dengan menekan dan menahan kartu video apa pun di Beranda.",
    "steps": [
      {
        "title": "Tekan dan Tahan Kartu Video Apa Pun selama 1 Detik",
        "description": "Di Beranda atau umpan pencarian, tekan dan tahan judul atau sampul.",
        "keywords": [
          "Tekan Lama",
          "Menu Konteks"
        ]
      },
      {
        "title": "Pilih Tindakan Cepat dari Menu",
        "description": "Pilih Simpan ke Tonton Nanti, Tambahkan ke Antrean, Simpan ke Daftar Putar, atau Bagikan.",
        "keywords": [
          "Tindakan Cepat",
          "Antrean"
        ]
      }
    ]
  },
  "art-cari-24": {
    "title": "Melaporkan Hasil Pencarian atau Prediksi Pelengkapan Otomatis yang Tidak Pantas",
    "summary": "Bantu menjaga pencarian tetap bersih dengan melaporkan prediksi pelengkapan otomatis yang menyesatkan atau melanggar kebijakan.",
    "steps": [
      {
        "title": "Tekan Lama Saran Pencarian Bermasalah",
        "description": "Di dalam saran pelengkapan otomatis, tekan dan tahan baris prediksi yang tidak pantas.",
        "keywords": [
          "Laporkan Prediksi",
          "Pelengkapan Otomatis"
        ]
      },
      {
        "title": "Pilih Laporkan Prediksi Pencarian",
        "description": "Pilih alasan laporan dan kirim agar tim kualitas pencarian kami dapat meninjau dan memfilternya.",
        "keywords": [
          "Kualitas Pencarian",
          "Filter Saran"
        ]
      }
    ]
  },
  "art-teknis-1": {
    "title": "Mengatasi Buffering Video, Tersendat, atau Pemutaran Lambat",
    "summary": "Tersendat atau buffering biasanya disebabkan oleh bandwidth jaringan yang berfluktuasi, cache aplikasi yang menumpuk, atau resolusi video yang melebihi kecepatan koneksi Anda.",
    "notes": "Jika buffering berlanjut di semua video, periksa apakah mode Penghemat Baterai perangkat Anda membatasi kinerja GPU.",
    "steps": [
      {
        "title": "Periksa Stabilitas Sinyal Jaringan",
        "description": "Pastikan sinyal Wi-Fi atau 4G/5G Anda stabil. Anda dapat mengujinya dengan membuka halaman lain untuk mengonfirmasi ketersediaan data aktif.",
        "keywords": [
          "Stabilitas Jaringan",
          "Wi-Fi",
          "Sinyal 4G/5G"
        ]
      },
      {
        "title": "Turunkan Resolusi Video Sementara",
        "description": "Ketuk ikon Gir pada pemutar dan turunkan resolusi dari 1080p 60FPS ke 720p atau 480p untuk meringankan pemuatan data.",
        "keywords": [
          "Ikon Gir",
          "Resolusi 720p",
          "Resolusi 480p"
        ]
      },
      {
        "title": "Muat Ulang Sesi Pemutar",
        "description": "Tarik ke bawah pada layar untuk menyegarkan halaman, atau tutup pemutar dan buka kembali video.",
        "keywords": [
          "Segarkan Halaman",
          "Muat Ulang"
        ]
      }
    ]
  },
  "art-teknis-2": {
    "title": "Memperbaiki Suara Hilang atau Audio dan Video Tidak Sinkron",
    "summary": "Pemutaran senyap atau audio tertinggal beberapa detik di belakang sinkronisasi bibir karakter dapat diselesaikan dengan beberapa langkah kalibrasi audio cepat.",
    "notes": "Urutan pembuka KuroTube menggunakan audio stereo definisi tinggi yang terintegrasi langsung dengan perangkat keras audio perangkat Anda.",
    "steps": [
      {
        "title": "Periksa Tingkat Volume Media Fisik",
        "description": "Tekan tombol Volume Naik fisik ponsel Anda. Pastikan penggeser media di atas 50% dan tidak dibisukan atau disenyapkan oleh Jangan Ganggu.",
        "keywords": [
          "Volume Naik",
          "Penggeser Media",
          "Mode Senyap"
        ]
      },
      {
        "title": "Periksa Koneksi Perangkat Audio Bluetooth",
        "description": "Jika menggunakan earbud atau speaker nirkabel, pastikan codec latensi rendah (AAC/aptX) diaktifkan untuk meminimalkan jeda audio Bluetooth.",
        "keywords": [
          "Earphone Bluetooth",
          "Latensi Rendah",
          "Codec AAC"
        ]
      },
      {
        "title": "Sinkronkan Ulang Pemutar Video",
        "description": "Mundurkan 5 detik dengan mengetuk dua kali sisi kiri layar untuk menyelaraskan kembali decoder audio dan video.",
        "keywords": [
          "Mundurkan 5 Detik",
          "Decoder Audio"
        ]
      }
    ]
  },
  "art-teknis-3": {
    "title": "Cara Menghapus Cache Aplikasi dan Memperbarui Versi KuroTube Anda",
    "summary": "Menghapus berkas cache sementara secara berkala menjaga KuroTube tetap ringan, responsif, dan bebas dari gangguan antarmuka.",
    "notes": "Menghapus cache tidak pernah menghapus akun atau antrean Tonton Nanti Anda.",
    "steps": [
      {
        "title": "Buka Pengaturan KuroTube",
        "description": "Buka Pengaturan dari bilah samping navigasi aplikasi.",
        "keywords": [
          "Pengaturan",
          "Cache Aplikasi"
        ]
      },
      {
        "title": "Pilih Opsi Hapus Cache",
        "description": "Gulir ke Penyimpanan & Data dan ketuk Hapus Cache Aplikasi. Berkas sementara dan sampul dihapus tanpa menghapus unduhan luring Anda.",
        "keywords": [
          "Hapus Cache",
          "Penyimpanan & Data",
          "Berkas Sementara"
        ]
      },
      {
        "title": "Periksa Pembaruan Versi Terbaru",
        "description": "Di bawah Tentang KuroTube, ketuk Periksa Pembaruan untuk memverifikasi Anda menjalankan perbaikan bug terbaru dan peningkatan stabilitas 60FPS.",
        "keywords": [
          "Tentang KuroTube",
          "Periksa Pembaruan",
          "Stabilitas 60FPS"
        ]
      }
    ]
  },
  "art-teknis-4": {
    "title": "Memperbaiki Layar Video Hitam Saat Audio Terus Berputar",
    "summary": "Gambar hitam dengan audio yang berfungsi biasanya disebabkan oleh gangguan inisialisasi decoder video perangkat keras atau transisi jendela PiP.",
    "steps": [
      {
        "title": "Alihkan Resolusi Satu Langkah untuk Mengatur Ulang Decoder",
        "description": "Ketuk Ikon Gir > Kualitas Video, pilih resolusi berbeda (misalnya 1080p ke 720p), lalu alihkan kembali.",
        "keywords": [
          "Layar Hitam",
          "Atur Ulang Decoder"
        ]
      },
      {
        "title": "Perbarui WebView Sistem Android dan Mulai Ulang Aplikasi",
        "description": "Pastikan WebView Sistem Android sudah terbaru, lalu geser KuroTube hingga tertutup dari Aplikasi Terkini dan luncurkan kembali.",
        "keywords": [
          "WebView Sistem",
          "Mulai Ulang Aplikasi"
        ]
      }
    ]
  },
  "art-teknis-5": {
    "title": "Menangani Crash Aplikasi Tak Terduga (Tutup Paksa)",
    "summary": "Cegah crash mendadak dengan membebaskan RAM latar belakang dan menghapus berkas cache WebView yang rusak.",
    "steps": [
      {
        "title": "Tutup Aplikasi Latar Belakang yang Berat",
        "description": "Sisakan RAM kosong yang memadai dan sedikitnya 1 GB penyimpanan internal kosong sebelum memutar siaran 4K 60FPS.",
        "keywords": [
          "Tutup Paksa",
          "RAM Perangkat"
        ]
      },
      {
        "title": "Hapus Cache Aplikasi di Pengaturan Android",
        "description": "Buka Pengaturan Perangkat > Aplikasi > KuroTube > Penyimpanan > Hapus Cache (hindari Hapus Data jika Anda memiliki unduhan luring).",
        "keywords": [
          "Hapus Cache Android",
          "Stabilitas"
        ]
      }
    ]
  },
  "art-teknis-6": {
    "title": "Memperbaiki Layar Penuh yang Tidak Berputar Otomatis ke Lanskap",
    "summary": "Jika menekan layar penuh atau memiringkan ponsel Anda gagal mengalihkan orientasi, periksa kunci rotasi sistem Android Anda.",
    "steps": [
      {
        "title": "Periksa Alihan Putar Otomatis di Pengaturan Cepat Android",
        "description": "Geser ke bawah bilah status Anda dan verifikasi bahwa Putar Otomatis diaktifkan.",
        "keywords": [
          "Putar Otomatis",
          "Layar Penuh"
        ]
      },
      {
        "title": "Ketuk Ikon Bingkai Layar Penuh Secara Manual",
        "description": "Ketuk ikon layar penuh kurung sudut di sudut kanan bawah pemutar untuk memaksa lanskap tanpa mengandalkan giroskop.",
        "keywords": [
          "Orientasi Lanskap",
          "Sensor Giroskop"
        ]
      }
    ]
  },
  "art-teknis-7": {
    "title": "Menyinkronkan Tombol Volume Fisik Ponsel dengan Penggeser Pemutar KuroTube",
    "summary": "KuroTube mengintegrasikan peristiwa AudioManager perangkat keras sehingga menekan tombol volume samping ponsel Anda tetap sinkron dengan bilah volume dalam pemutar.",
    "steps": [
      {
        "title": "Pastikan Tombol Volume Mengontrol Aliran Media",
        "description": "Di dalam pemutar KuroTube, tombol Volume Naik/Turun secara otomatis mengontrol aliran audio media Android.",
        "keywords": [
          "Volume Fisik",
          "Aliran Media"
        ]
      },
      {
        "title": "Periksa Jangan Ganggu atau Batas Volume Aman",
        "description": "Jika volume berhenti naik melewati 70%, periksa prompt peringatan Batas Volume Headphone Aman Android.",
        "keywords": [
          "Batas Volume",
          "Sinkron"
        ]
      }
    ]
  },
  "art-teknis-8": {
    "title": "Menangani Animasi Intro Pembukaan Aplikasi yang Macet atau Lambat",
    "summary": "Intro peluncuran KuropeningH/KuropeningV menyesuaikan secara otomatis dengan orientasi layar dengan batas waktu keamanan 7,5 detik.",
    "steps": [
      {
        "title": "Tunggu Transisi Otomatis ke Beranda",
        "description": "Jika beban CPU tinggi saat startup, aplikasi secara otomatis melewati intro setelah beberapa detik ke Beranda.",
        "keywords": [
          "Intro Aplikasi",
          "Transisi Beranda"
        ]
      },
      {
        "title": "Jaga Orientasi Perangkat Tetap Stabil selama 3 Detik Pertama",
        "description": "Hindari memutar perangkat Anda berulang kali selama animasi pembukaan agar pemutar native tidak memuat ulang aset.",
        "keywords": [
          "Orientasi Awal",
          "MediaPlayer"
        ]
      }
    ]
  },
  "art-teknis-9": {
    "title": "Mengatasi Unggahan Video yang Macet pada Persentase Tertentu",
    "summary": "Lanjutkan unggahan video besar yang terputus oleh peralihan jaringan atau mode tidur perangkat.",
    "steps": [
      {
        "title": "Jaga Layar Tetap Menyala Sementara / Bebaskan Baterai Saat Mengunggah",
        "description": "Jaga layar tetap aktif atau kecualikan KuroTube dari pembatasan baterai latar belakang saat mengunggah berkas di atas 1 GB.",
        "keywords": [
          "Unggahan Macet",
          "Baterai"
        ]
      },
      {
        "title": "Lanjutkan dari Draf Kreator Studio",
        "description": "Pilih kembali berkas video yang sama di Studio; unggahan secara otomatis dilanjutkan dari potongan terakhir yang selesai saat didukung.",
        "keywords": [
          "Lanjutkan Unggahan",
          "Draf Studio"
        ]
      }
    ]
  },
  "art-teknis-10": {
    "title": "Memperbaiki Sampul dan Avatar Kanal yang Gagal Dimuat di Beranda",
    "summary": "Perbaiki kotak placeholder abu-abu atau ikon gambar rusak dengan memeriksa filter DNS dan menyegarkan cache gambar.",
    "steps": [
      {
        "title": "Periksa Apakah DNS Pribadi atau Pemblokir Iklan Memblokir Aset",
        "description": "Aturan DNS yang agresif dapat memblokir CDN gambar eksternal. Coba matikan sementara DNS Pribadi kustom.",
        "keywords": [
          "Sampul Hilang",
          "DNS Pribadi"
        ]
      },
      {
        "title": "Tarik ke Bawah Layar Beranda untuk Memuat Ulang",
        "description": "Tarik untuk menyegarkan atau hapus cache gambar di bawah Pengaturan > Penyimpanan & Data.",
        "keywords": [
          "Tarik untuk Menyegarkan",
          "Cache Gambar"
        ]
      }
    ]
  },
  "art-teknis-11": {
    "title": "Mengurangi Pengurasan Baterai Saat Menonton Anime 60FPS",
    "summary": "Dekode 60FPS dan 4K menuntut throughput GPU yang lebih tinggi; ikuti tips ini untuk menghemat baterai selama sesi menonton yang panjang.",
    "steps": [
      {
        "title": "Gunakan 720p atau 1080p Standar di Bawah Baterai 25%",
        "description": "Menurunkan dari 4K ke 1080p atau 720p memangkas penggunaan daya dekode video perangkat keras secara substansial.",
        "keywords": [
          "Hemat Baterai",
          "60FPS"
        ]
      },
      {
        "title": "Gunakan Tema Gelap OLED dan Kecerahan Sedang",
        "description": "Tema gelap #00040C mematikan piksel OLED hitam dan menjaga ponsel Anda tetap berjalan lebih dingin.",
        "keywords": [
          "Layar OLED",
          "Suhu Perangkat"
        ]
      }
    ]
  },
  "art-teknis-12": {
    "title": "Mencegah Ponsel Terlalu Panas Selama Siaran Langsung atau Pemutaran 4K",
    "summary": "Cegah pembatasan termal dan penurunan frame yang disebabkan oleh penumpukan panas perangkat selama sesi menonton yang diperpanjang.",
    "steps": [
      {
        "title": "Lepaskan Casing Tebal dan Hindari Pengisian Cepat Saat Menonton",
        "description": "Pengisian cepat bersamaan dengan siaran 60FPS secara dramatis meningkatkan panas baterai.",
        "keywords": [
          "Terlalu Panas",
          "Pembatasan Termal"
        ]
      },
      {
        "title": "Matikan Mode Ambien dan Turunkan ke 720p60",
        "description": "Beri ponsel Anda waktu pendinginan 5 menit atau kurangi beban kerja GPU dengan menonaktifkan shader visual tambahan.",
        "keywords": [
          "Kurangi Beban GPU",
          "720p60"
        ]
      }
    ]
  },
  "art-teknis-13": {
    "title": "Memperbaiki Jeda Audio Bluetooth pada Earbud dan Headphone TWS",
    "summary": "Jika audio tertinggal sepersekian detik di belakang video pada headphone nirkabel, aktifkan mode latensi rendah pada perangkat audio Anda.",
    "steps": [
      {
        "title": "Aktifkan Mode Permainan / Latensi Rendah di Aplikasi Earbud Anda",
        "description": "Sebagian besar earbud TWS modern menyertakan Mode Permainan yang menurunkan latensi Bluetooth dari ~250ms menjadi di bawah 60ms.",
        "keywords": [
          "Bluetooth TWS",
          "Mode Permainan"
        ]
      },
      {
        "title": "Alihkan Codec Audio di Pengaturan Android Jika Diperlukan",
        "description": "Gunakan codec AAC atau aptX Adaptive jika didukung dan kurangi interferensi nirkabel 2.4GHz.",
        "keywords": [
          "Codec AAC",
          "aptX"
        ]
      }
    ]
  },
  "art-teknis-14": {
    "title": "Menyesuaikan Kesesuaian Tampilan untuk Notch, Punch-Hole & Layar Tepi-to-Tepi",
    "summary": "KuroTube mendukung sepenuhnya inset Tepi-to-Tepi Android sehingga bilah status dan gestur navigasi tidak pernah menutupi kontrol interaktif.",
    "steps": [
      {
        "title": "Gunakan Kesesuaian 16:9 Native Jika Potongan Kamera Menutupi Subtitel",
        "description": "Cubit ke dalam selama pemutaran layar penuh untuk mengembalikan video ke dalam margin aman yang jauh dari potongan kamera depan.",
        "keywords": [
          "Potongan Kamera",
          "Tepi-to-Tepi"
        ]
      },
      {
        "title": "Periksa Pengaturan Potongan Aplikasi Layar Penuh Android",
        "description": "Di bawah Pengaturan Android > Tampilan > Potongan Kamera / Aplikasi Layar Penuh, pastikan KuroTube diatur ke Otomatis.",
        "keywords": [
          "Punch-Hole",
          "Bilah Status"
        ]
      }
    ]
  },
  "art-teknis-15": {
    "title": "Menggunakan KuroTube dalam Mode Layar Terpisah dan Multi-Jendela",
    "summary": "Tonton anime di separuh atas layar Anda sambil mencatat atau membalas pesan di separuh bawah di Android.",
    "steps": [
      {
        "title": "Buka Aplikasi Terkini dan Ketuk Ikon Aplikasi KuroTube",
        "description": "Ketuk ikon KuroTube di atas kartu pratinjaunya di pengalih Aplikasi Terkini Android.",
        "keywords": [
          "Layar Terpisah",
          "Multi-Jendela"
        ]
      },
      {
        "title": "Pilih Layar Terpisah dan Pilih Aplikasi Kedua",
        "description": "UI responsif KuroTube secara otomatis menyesuaikan dengan dimensi kontainer yang sempit.",
        "keywords": [
          "Tata Letak Responsif",
          "Multitasking"
        ]
      }
    ]
  },
  "art-teknis-16": {
    "title": "Memperbaiki Keyboard Virtual yang Menutupi Bidang Input Komentar atau Danmaku",
    "summary": "Jika keyboard di layar menutupi kotak input komentar saat mengetik, sesuaikan fokus gulir atau alihkan orientasi sementara.",
    "steps": [
      {
        "title": "Gulir Laci Komentar Sedikit ke Atas Sebelum Mengetik",
        "description": "Ketuk kotak komentar agar viewport menggulir input dengan rapi di atas keyboard lunak.",
        "keywords": [
          "Keyboard Lunak",
          "Kotak Komentar"
        ]
      },
      {
        "title": "Gunakan Mode Potret untuk Komentar Panjang",
        "description": "Pegang ponsel secara vertikal saat menyusun balasan yang lebih panjang untuk ruang baca maksimum di atas keyboard.",
        "keywords": [
          "Mode Potret",
          "Mengetik"
        ]
      }
    ]
  },
  "art-teknis-17": {
    "title": "Mengatasi Pesan Kesalahan Pemutar atau Peringatan Format Tidak Didukung",
    "summary": "Atasi kesalahan pemutaran yang disebabkan oleh token aliran media yang kedaluwarsa atau penurunan koneksi mendadak.",
    "steps": [
      {
        "title": "Ketuk Coba Lagi pada Overlay Kesalahan Pemutar",
        "description": "Ketuk Muat Ulang di tengah pemutar untuk meminta URL aliran baru yang sah.",
        "keywords": [
          "Kesalahan Pemutar",
          "Muat Ulang"
        ]
      },
      {
        "title": "Periksa Tanggal & Waktu Sistem Android Anda",
        "description": "Jam perangkat yang tidak sinkron dapat menyebabkan pemeriksaan sertifikat siaran HTTPS gagal.",
        "keywords": [
          "Waktu Otomatis",
          "Sertifikat HTTPS"
        ]
      }
    ]
  },
  "art-teknis-18": {
    "title": "Memperbaiki Notifikasi Push yang Tertunda untuk Unggahan Baru",
    "summary": "Pastikan optimasi baterai Android tidak menidurkan pendengar notifikasi latar belakang KuroTube.",
    "steps": [
      {
        "title": "Atur Penggunaan Baterai KuroTube ke Tidak Terbatas",
        "description": "Buka Pengaturan Perangkat > Aplikasi > KuroTube > Baterai dan pilih Tidak Terbatas.",
        "keywords": [
          "Notifikasi Tertunda",
          "Baterai Tidak Terbatas"
        ]
      },
      {
        "title": "Izinkan Penggunaan Data Latar Belakang",
        "description": "Verifikasi Penghemat Data sistem tidak memblokir data jaringan latar belakang untuk KuroTube.",
        "keywords": [
          "Data Latar Belakang",
          "Notifikasi Push"
        ]
      }
    ]
  },
  "art-teknis-19": {
    "title": "Memeriksa Kompatibilitas VPN, Proxy, dan DNS Pribadi Saat Siaran",
    "summary": "Terowongan VPN yang jauh dapat menghambat throughput siaran 60FPS atau memicu tantangan keamanan tambahan.",
    "steps": [
      {
        "title": "Jeda VPN Sementara Selama Buffering Berat",
        "description": "Hubungkan langsung melalui ISP lokal Anda untuk mencapai server tepi CDN latensi rendah terdekat.",
        "keywords": [
          "VPN",
          "CDN Terdekat"
        ]
      },
      {
        "title": "Gunakan Split Tunneling Jika VPN Diperlukan",
        "description": "Lewati KuroTube dalam daftar Split Tunneling aplikasi VPN Anda agar aliran video berjalan dengan kecepatan penuh.",
        "keywords": [
          "Split Tunneling",
          "Kecepatan Penuh"
        ]
      }
    ]
  },
  "art-teknis-20": {
    "title": "Memperbaiki Gangguan Visual atau UI Tersendat pada GPU Lama",
    "summary": "Optimalkan kelancaran pengguliran dan animasi pada perangkat keras Android murah atau lama.",
    "steps": [
      {
        "title": "Matikan Animasi Maskot dan Kurangi Gerakan",
        "description": "Buka Pengaturan > Penampilan & Aplikasi dan nonaktifkan Animasi Maskot Tako / Kurangi Gerakan untuk meringankan rendering UI.",
        "keywords": [
          "Gangguan Visual",
          "GPU Lama"
        ]
      },
      {
        "title": "Perbarui WebView Sistem Android dari Putar Store",
        "description": "Memperbarui WebView memasang perbaikan akselerasi perangkat keras Chromium terbaru.",
        "keywords": [
          "Perbarui WebView",
          "Akselerasi Perangkat Keras"
        ]
      }
    ]
  },
  "art-teknis-21": {
    "title": "Memulihkan Aplikasi Jika Layar Kosong Muncul pada Navigasi",
    "summary": "Gunakan tombol Muat Ulang bawaan atau pemulihan Galat Boundary kapan pun modul halaman gagal dimuat.",
    "steps": [
      {
        "title": "Ketuk Muat Ulang pada Overlay Pemulihan",
        "description": "Setiap tampilan dilindungi oleh ErrorBoundary yang menawarkan tindakan pemulihan Coba Lagi dan Kembali ke Beranda.",
        "keywords": [
          "Layar Kosong",
          "ErrorBoundary"
        ]
      },
      {
        "title": "Tutup Aplikasi dari Aplikasi Terkini dan Luncurkan Ulang",
        "description": "Menutup dan membuka kembali menghasilkan proses renderer WebView baru yang segar.",
        "keywords": [
          "Renderer Segar",
          "Aplikasi Terkini"
        ]
      }
    ]
  },
  "art-teknis-22": {
    "title": "Persyaratan OS Android Minimum dan Spesifikasi Perangkat",
    "summary": "Periksa ponsel atau tablet Anda memenuhi persyaratan dasar untuk pemutaran 60FPS yang lancar, Pencarian Suara, dan KuroShorts.",
    "steps": [
      {
        "title": "Verifikasi Versi Android Minimum (Android 7.0 / API 24)",
        "description": "KuroTube mendukung Android 7.0 Nougat dan yang lebih baru, dengan kinerja puncak pada Android 10 hingga Android 16.",
        "keywords": [
          "Android 7.0",
          "API 24"
        ]
      },
      {
        "title": "Pastikan RAM dan Penyimpanan Kosong yang Memadai",
        "description": "Sedikitnya 3 GB RAM dan 500 MB penyimpanan kosong direkomendasikan untuk caching dan unduhan luring.",
        "keywords": [
          "RAM 3 GB",
          "Spesifikasi Minimum"
        ]
      }
    ]
  },
  "art-teknis-23": {
    "title": "Mengatasi Unggahan Lampiran Tangkapan Layar di Pusat Bantuan",
    "summary": "Jika tangkapan layar gagal dilampirkan pada formulir Hubungi Kami, verifikasi format gambar dan batas ukuran berkas 5 MB.",
    "steps": [
      {
        "title": "Gunakan Format Gambar PNG, JPG, atau WebP",
        "description": "Hindari memilih berkas kamera RAW atau PDF di pemilih tangkapan layar Pusat Bantuan.",
        "keywords": [
          "Lampiran Tangkapan Layar",
          "Batas 5MB"
        ]
      },
      {
        "title": "Ubah Ukuran atau Pangkas Gambar yang Lebih Besar dari 5 MB",
        "description": "Tangkapan layar ponsel standar biasanya 300 KB-2 MB; pangkas ke area yang relevan jika terlalu besar.",
        "keywords": [
          "Kompres Gambar",
          "PNG JPG"
        ]
      }
    ]
  },
  "art-teknis-24": {
    "title": "Menggunakan Tombol Kembali Android untuk Menutup Modal dan Laci",
    "summary": "Menekan tombol Kembali Android atau gestur tepi keluar dengan rapi dari mode layar penuh, menutup laci yang terbuka, atau menavigasi kembali ke Beranda.",
    "steps": [
      {
        "title": "Tekan Kembali Sekali untuk Keluar dari Video Layar Penuh",
        "description": "Saat menonton dalam layar penuh lanskap, gestur kembali keluar dengan lancar kembali ke halaman tontonan standar.",
        "keywords": [
          "Tombol Kembali",
          "Navigasi Gestur"
        ]
      },
      {
        "title": "Tekan Kembali untuk Kembali ke Halaman Sebelumnya",
        "description": "Riwayat navigasi HashRouter dalam aplikasi terintegrasi secara mulus dengan penanganan Kembali sistem Android.",
        "keywords": [
          "HashRouter",
          "Navigasi Kembali"
        ]
      }
    ]
  },
  "art-teknis-25": {
    "title": "Menyertakan Info Diagnostik Lengkap Saat Menghubungi Dukungan",
    "summary": "Bantu teknisi KuroTeam menyelesaikan bug lebih cepat dengan menyertakan versi aplikasi, model perangkat, dan langkah reproduksi Anda.",
    "steps": [
      {
        "title": "Periksa Versi Aplikasi di Pengaturan > Tentang",
        "description": "Catat nomor build KuroTube (misalnya v1.1.8+Stabil.202611292200) dan model ponsel Android Anda.",
        "keywords": [
          "Info Diagnostik",
          "Versi Aplikasi"
        ]
      },
      {
        "title": "Kirimkan Detail dalam Formulir Hubungi Kami",
        "description": "Jelaskan langkah-langkah yang mengarah ke kesalahan, teks kesalahan persis yang ditampilkan, dan lampirkan tangkapan layar jika tersedia.",
        "keywords": [
          "Hubungi Kami",
          "Laporan Bug"
        ]
      }
    ]
  },
  "art-teknis-26": {
    "title": "Memulihkan Basis data Penyimpanan Lokal yang Rusak (IndexedDB)",
    "summary": "Jika riwayat tontonan lokal atau data sesi tamu gagal disimpan karena kerusakan penyimpanan, inisialisasi ulang basis data lokal dengan aman.",
    "steps": [
      {
        "title": "Sinkronkan atau Catat Butir Penting Terlebih Dahulu",
        "description": "Jika masuk ke akun, data tersinkron Anda tetap terjaga dengan aman.",
        "keywords": [
          "IndexedDB Rusak",
          "Atur Ulang Lokal"
        ]
      },
      {
        "title": "Jalankan Pembersihan Cache & Sesi Lokal di Pengaturan",
        "description": "Buka Pengaturan > Penyimpanan & Data, pilih Atur Ulang Cache Lokal, dan luncurkan ulang aplikasi.",
        "keywords": [
          "Atur Ulang Basis data",
          "Luncurkan Ulang"
        ]
      }
    ]
  },
  "help-s17-getting-started-tour": {
    "title": "Cara Memulai dan Menavigasi Halaman Beranda KuroTube",
    "summary": "Panduan cepat untuk menggunakan bilah navigasi, pencarian instan, dan tab Shorts, Langganan, dan Perpustakaan.",
    "steps": [
      {
        "title": "Pilih Zona Konten di Beranda",
        "description": "Gunakan tab kategori seperti Anime, Donghua, Musik, atau Permainan di atas Beranda untuk memfilter umpan secara waktu nyata.",
        "keywords": [
          "Beranda",
          "Navigasi",
          "Memulai",
          "Zona"
        ]
      },
      {
        "title": "Gunakan Pintasan Keyboard \"?\"",
        "description": "Tekan tombol tanda tanya (?) kapan saja untuk melihat semua pintasan pemutar dan navigasi.",
        "keywords": [
          "Pintasan",
          "Keyboard",
          "Hotkey"
        ]
      }
    ]
  },
  "help-s17-getting-started-pwa": {
    "title": "Menginstal KuroTube sebagai Aplikasi Layar Beranda (PWA)",
    "summary": "Instal KuroTube ke layar beranda Android atau desktop Anda untuk pengalaman layar penuh dan akses unduhan luring.",
    "steps": [
      {
        "title": "Buka Pengaturan -> Bantuan & Kebijakan -> Tentang KuroTube",
        "description": "Ketuk tombol Instal Aplikasi KuroTube atau gunakan ikon Instal di bilah alamat peramban Anda.",
        "keywords": [
          "PWA",
          "Instal",
          "Aplikasi",
          "Luring"
        ]
      }
    ]
  },
  "help-s17-subs-manage": {
    "title": "Mengelola Langganan Kanal dan Filter Umpan Terbaru",
    "summary": "Atur kanal favorit Anda, urutkan unggahan terbaru, dan impor/ekspor daftar langganan OPML.",
    "steps": [
      {
        "title": "Buka Menu Langganan",
        "description": "Ketuk ikon Langganan di navigasi untuk melihat rilisan terbaru secara eksklusif dari kanal yang Anda ikuti.",
        "keywords": [
          "Langganan",
          "Berlangganan",
          "Umpan"
        ]
      },
      {
        "title": "Portabilitas OPML",
        "description": "Buka Pengaturan -> Lanjutan -> Penyimpanan & Data untuk mengekspor atau mengimpor daftar langganan OPML.",
        "keywords": [
          "OPML",
          "Ekspor",
          "Impor",
          "RSS"
        ]
      }
    ]
  },
  "help-s17-subs-rss": {
    "title": "Berlangganan Umpan RSS 2.0 dan Atom 1.0 Kanal Publik",
    "summary": "Setiap kanal kreator menyediakan tautan umpan RSS/Atom resmi yang secara otomatis mengecualikan video pribadi dan Brankas.",
    "steps": [
      {
        "title": "Salin Tautan RSS dari Profil Kanal",
        "description": "Buka halaman kanal kreator dan pilih opsi Umpan RSS / Atom untuk menyalinnya ke pembaca umpan eksternal.",
        "keywords": [
          "RSS",
          "Atom",
          "Umpan"
        ]
      }
    ]
  },
  "help-s17-time-wellbeing-stats": {
    "title": "Membaca Bagan Statistik Waktu Tontonan (Harian, Mingguan, Bulanan)",
    "summary": "Lacak total menit yang ditonton, rata-rata harian, dan rincian kategori melalui Pengaturan -> Manajemen Waktu.",
    "steps": [
      {
        "title": "Pilih Rentang Hari, Minggu, atau Bulan",
        "description": "Buka Pengaturan -> 2) Manajemen Waktu dan ketuk Hari, Minggu, atau Bulan pada kartu Bagan Statistik.",
        "keywords": [
          "Waktu Tontonan",
          "Statistik",
          "Bagan",
          "Kesejahteraan"
        ]
      }
    ]
  },
  "help-s17-time-bedtime-shorts": {
    "title": "Mengaktifkan Pengingat Waktu Tidur, Peringatan Istirahat, dan Batas Shorts Harian",
    "summary": "Atur jadwal pengingat waktu tidur (JJ:MM), pengingat istirahat berkala, dan batas umpan Shorts harian dengan PIN buka kunci.",
    "steps": [
      {
        "title": "Konfigurasikan Jam Waktu Tidur dan Interval Istirahat",
        "description": "Aktifkan Pengingat Waktu Tidur dan pilih waktu mulai/selesai. Jika batas Shorts tercapai, buka kuncinya dengan PIN Kontrol Orang Tua Anda saat diaktifkan.",
        "keywords": [
          "Waktu Tidur",
          "Istirahat",
          "Batas Shorts",
          "PIN"
        ]
      }
    ]
  },
  "help-s17-notif-master-dnd": {
    "title": "Perbedaan Antara Alihan Utama Perangkat, Jangan Ganggu (DND), dan Keamanan Akun",
    "summary": "Alihan Utama mengelola izin notifikasi OS perangkat, sedangkan Peringatan Keamanan Akun tetap aktif bahkan saat DND menyala.",
    "steps": [
      {
        "title": "Buka Pengaturan -> 3) Notifikasi",
        "description": "Ketuk baris atas untuk mengelola izin OS. Gunakan DND untuk membisukan notifikasi reguler tanpa memblokir peringatan keamanan akun yang kritis.",
        "keywords": [
          "Notifikasi",
          "DND",
          "Keamanan",
          "Izin"
        ]
      }
    ]
  },
  "help-s17-notif-digest-quiet": {
    "title": "Mengonfigurasi Ringkasan Terjadwal dan Jam Tenang",
    "summary": "Bundel peringatan kanal harian atau mingguan ke dalam satu ringkasan cerdas dan aktifkan Jam Tenang otomatis.",
    "steps": [
      {
        "title": "Aktifkan Ringkasan Terjadwal & Aturan Kanal",
        "description": "Buka Pengaturan -> Notifikasi -> Ringkasan Terjadwal atau konfigurasikan Jam Tenang di Pengaturan Lanjutan -> Notifikasi.",
        "keywords": [
          "Ringkasan",
          "Ringkasan",
          "Jam Tenang"
        ]
      }
    ]
  },
  "help-s17-safety-antiharassment": {
    "title": "Mengontrol Siapa yang Dapat Berkomentar, Membalas, dan Mengirim Pesan Langsung",
    "summary": "Batasi interaksi ke Semua Orang atau Hanya Pengguna yang Diikuti secara independen melalui Pengaturan Pesan.",
    "steps": [
      {
        "title": "Buka Submenu Kontrol Anti-Pelecehan",
        "description": "Buka Pengaturan -> 4) Pengaturan Pesan -> Peringatan Anti-Pelecehan dan konfigurasikan setiap grup interaksi secara independen.",
        "keywords": [
          "Anti-Pelecehan",
          "Komentar",
          "DM",
          "Blokir"
        ]
      }
    ]
  },
  "help-s17-safety-keywords-blocklist": {
    "title": "Mengelola Kata Kunci yang Diblokir dan Daftar Blokir Akun",
    "summary": "Filter frasa spam secara otomatis, tambahkan kata yang diblokir kustom, atau cari dan batalkan pemblokiran akun dari daftar blokir Anda.",
    "steps": [
      {
        "title": "Kelola Kata Kunci & Daftar Blokir",
        "description": "Di Pengaturan Pesan, buka Kelola Kata Kunci Daftar Blokir Bawaan untuk mengedit filter atau Manajemen Daftar Blokir untuk membatalkan pemblokiran akun.",
        "keywords": [
          "Kata Kunci",
          "Spam",
          "Daftar Blokir"
        ]
      }
    ]
  },
  "help-s17-a11y-player-contrast": {
    "title": "Mengaktifkan Pemutar Aksesibilitas, Kontras Tinggi AAA, dan Mode AMOLED",
    "summary": "Sesuaikan tema Kontras Tinggi, penskalaan font hingga 150%, target sentuh 56px, dan gerakan yang dikurangi.",
    "steps": [
      {
        "title": "Aktifkan Pemutar Aksesibilitas & Studio Tema",
        "description": "Buka Pengaturan -> 11) Aksesibilitas atau Pengaturan Lanjutan -> Tampilan & Tema untuk menyesuaikan kontras, skala font, dan mode gerakan.",
        "keywords": [
          "Aksesibilitas",
          "Kontras Tinggi",
          "AMOLED",
          "SDH"
        ]
      }
    ]
  },
  "help-s17-a11y-ad-sign-sdh": {
    "title": "Menggunakan Deskripsi Audio (AD), Teks SDH, dan Overlay Bahasa Isyarat",
    "summary": "Pemutar mendukung penurunan audio latar belakang saat AD aktif, penskalaan teks, dan jendela overlay bahasa isyarat.",
    "steps": [
      {
        "title": "Konfigurasikan Preferensi Trek Aksesibilitas",
        "description": "Buka Pengaturan -> Lanjutan -> Subtitel & Trek Aksesibilitas untuk memprioritaskan SDH, Deskripsi Audio, dan ukuran font teks.",
        "keywords": [
          "Deskripsi Audio",
          "SDH",
          "Bahasa Isyarat",
          "Subtitel"
        ]
      }
    ]
  },
  "help-s17-clips-capture-watermark": {
    "title": "Menangkap Bingkai Video, Loop Video, dan Watermark Gambar",
    "summary": "Tangkap bingkai PNG/WebP atau loop video hingga 5 detik dengan watermark opsional dan dukungan berbagi cepat.",
    "steps": [
      {
        "title": "Konfigurasikan Watermark & Berbagi Cepat",
        "description": "Di Pengaturan -> 5) Pengaturan Lainnya, pilih posisi Watermark Gambar Anda (Mati, Tengah, Kanan Bawah) sebelum menangkap bingkai di pemutar.",
        "keywords": [
          "watermark",
          "tangkap",
          "screenshot",
          "klip"
        ]
      }
    ]
  },
  "help-s17-xray-notes-capsule": {
    "title": "Menambahkan Catatan Stempel Waktu, Kartu X-Ray, dan Kapsul Waktu",
    "summary": "Tandai momen video penting dengan catatan pribadi, jelajahi trivia karakter melalui X-Ray, atau jadwalkan Kapsul Waktu.",
    "steps": [
      {
        "title": "Buka Tab Catatan atau X-Ray di Halaman Tontonan",
        "description": "Saat menonton video, gunakan panel X-Ray & Catatan untuk menyimpan stempel waktu atau melihat trivia episode.",
        "keywords": [
          "xray",
          "catatan",
          "stempel waktu",
          "kapsul"
        ]
      }
    ]
  },
  "help-s17-study-bilingual": {
    "title": "Belajar Bahasa Jepang & Istilah Anime dengan Mode Belajar",
    "summary": "Tampilkan subtitel dwibahasa ganda, ulangi segmen dengan pengulangan A-B, dan simpan kosakata baru ke dek belajar Anda.",
    "steps": [
      {
        "title": "Buka Halaman Mode Belajar (/study)",
        "description": "Pilih video bersubtitel dan aktifkan tampilan subtitel ganda serta pengulangan kalimat.",
        "keywords": [
          "belajar",
          "pembelajaran",
          "subtitle ganda",
          "kosakata"
        ]
      }
    ]
  },
  "help-s17-series-circles": {
    "title": "Melacak Jadwal Rilis Serial dan Bergabung dengan Komunitas Lingkaran",
    "summary": "Lihat kalender rilis episode mingguan dan diskusikan teori episode terbaru dengan Lingkaran penggemar.",
    "steps": [
      {
        "title": "Buka Halaman Kalender Rilis & Lingkaran",
        "description": "Gunakan menu Kalender Rilis untuk mengaktifkan pengingat pembaruan anime/serial dan halaman Lingkaran untuk ruang diskusi.",
        "keywords": [
          "kalender",
          "serial",
          "Lingkaran",
          "komunitas"
        ]
      }
    ]
  }
};

export const idCatalogs = {
  "costumeThemeLabels": {
    "all": "Semua Tema",
    "classic": "Klasik & Ikonik",
    "sports": "Arena Olahraga",
    "professions": "Profesi",
    "fantasy": "Fantasi & RPG",
    "scifi": "Fiksi Ilmiah & Siber",
    "matsuri": "Matsuri Jepang",
    "music": "Musik & Idol",
    "culinary": "Kuliner & Kafe",
    "cozy": "Nyaman & Hewan",
    "adventure": "Petualangan & Musiman"
  },
  "costumes": {
    "sailor_cap": {
      "name": "Topi Pelaut Pelabuhan",
      "description": "Topi pelaut biru dongker-putih yang rapi dengan ekspresi ceria semilir angin laut dan sapu tangan leher."
    },
    "sakura_bow": {
      "name": "Pita Festival Sakura",
      "description": "Pita merah muda meriah dengan tatapan idol merona dan senyum bunga."
    },
    "cyber_visor": {
      "name": "Visor Siber Neon",
      "description": "Visor AR cyan futuristis dengan tatapan optik piksel dan seringai siber."
    },
    "oni_mask": {
      "name": "Topeng Kitsune Matsuri",
      "description": "Topeng festival musiman terbatas dengan seringai nakal dan properti lentera."
    },
    "crown_aurora": {
      "name": "Mahkota Aurora Berdaulat",
      "description": "Mahkota kristal emas yang dibuat untuk Penguasa Laut dengan mata agung yang tenang."
    },
    "kuro_director": {
      "name": "Sutradara Studio Kuro",
      "description": "Baret studio, properti clapperboard, dan fokus sutradara kreatif yang tajam."
    },
    "classic_gent": {
      "name": "Tako Gentleman yang Rapi",
      "description": "Monokel emas mengilap, seringai kumis rapi, dan dasi kupu-kupu."
    },
    "star_guardian": {
      "name": "Kuro Penjaga Cahaya Bintang",
      "description": "Baret surgawi dengan kacamata bintang bercahaya dan tongkat ajaib."
    },
    "hero_red_scarf": {
      "name": "Penyerang Syal Keadilan",
      "description": "Syal merah tua tebal yang berkibar dengan mata keadilan yang membara."
    },
    "football_striker": {
      "name": "Pesepak Bola Striker Ace",
      "description": "Tatapan striker garang, ikat kepala, kerah jersey, dan bola sepak siap untuk kickoff!"
    },
    "football_keeper": {
      "name": "Kiper Sarung Tangan Emas",
      "description": "Sipitan mata kiper yang fokus, topi kiper, dan penyelamatan bola yang terentang."
    },
    "football_referee": {
      "name": "Peluit Wasit Pertandingan",
      "description": "Mata wasit tegas dengan peluit yang ditiup dan kartu kuning/merah yang siap."
    },
    "basketball_mvp": {
      "name": "MVP Slam Dunk",
      "description": "Seringai penentu kemenangan yang bersemangat dengan ikat kepala lapangan dan bola basket yang berputar."
    },
    "tennis_ace": {
      "name": "Ace Tenis Grand Slam",
      "description": "Kedipan keren di balik visor matahari yang rapi sambil mengayunkan raket tenis."
    },
    "badminton_smash": {
      "name": "Pro Smash Shuttlecock",
      "description": "Fokus bulu tangkis secepat kilat dengan tetes keringat dan raket shuttle bulu."
    },
    "baseball_batter": {
      "name": "Slugger Beranda Jalankan",
      "description": "Kedipan slugger nakal dengan topi batting dan tongkat beranda-jalankan kayu."
    },
    "boxing_champ": {
      "name": "Juara Kelas Berat",
      "description": "Mata petarung ring garang, keberanian berplester, pelindung kepala empuk & sarung tangan tinju merah."
    },
    "karate_blackbelt": {
      "name": "Master Sabuk Hitam Dojo",
      "description": "Fokus bela diri yang tenang, hachimaki putih-merah, dan medali emas kejuaraan."
    },
    "swimmer_splash": {
      "name": "Perenang Gaya Kupu-Kupu Laut",
      "description": "Mata cipratan ceria di balik kacamata renang berwarna dan topi renang."
    },
    "cyclist_aero": {
      "name": "Pesepeda Sprint Tur",
      "description": "Helm sepeda aerodinamis, visor olahraga ramping, dan seringai energik."
    },
    "racer_f1": {
      "name": "Pembalap Formula Apex",
      "description": "Helm balap pro dengan visor berwarna dan bendera kemenangan kotak-kotak!"
    },
    "surfer_wave": {
      "name": "Peselancar Gelombang Pasang",
      "description": "Kacamata hitam santai, kerah lei tropis, dan papan selancar cerah."
    },
    "skater_street": {
      "name": "Skater Kickflip Jalanan",
      "description": "Topi skate terbalik, seringai bergigi, hoodie, dan skateboard jalanan."
    },
    "archery_ranger": {
      "name": "Pemanah Busur Presisi",
      "description": "Bidikkan satu mata setajam laser dengan kerah quiver dan busur kayu."
    },
    "gym_lifter": {
      "name": "Pengangkat Tentakel Besi",
      "description": "Wajah bertekad yang berkeringat mengangkat dumbbell baja yang berat!"
    },
    "fencer_duelist": {
      "name": "Duelis Anggar Kerajaan",
      "description": "Tatapan fokus aristokrat dengan foil anggar yang rapi dan pose kemenangan."
    },
    "master_chef": {
      "name": "Koki Master Bintang Lima",
      "description": "Senyum merona bahagia di bawah toque koki putih tinggi sambil mengocok sup."
    },
    "detective_noir": {
      "name": "Detektif Petunjuk Misteri",
      "description": "Alis penasaran, tatapan monokel, topi deerstalker, dan kaca pembesar."
    },
    "astronaut_cosmos": {
      "name": "Astronaut Luar Angkasa Dalam",
      "description": "Mata lebar berbintang di dalam helm luar angkasa yang berkilau sambil memegang suar laser."
    },
    "doctor_care": {
      "name": "Dr. Tako Pahlawan Medis",
      "description": "Senyum baik yang menenangkan dengan reflektor cermin kepala, stetoskop, dan kit perawatan."
    },
    "firefighter_rescue": {
      "name": "Pemadam Kebakaran Penyelamat Api",
      "description": "Tatapan pemadam kebakaran tak kenal takut di bawah helm penyelamat kuning dengan selang air."
    },
    "police_patrol": {
      "name": "Petugas Patroli Pelabuhan",
      "description": "Mata patroli tajam di balik kacamata penerbang keren, topi peaked, dan peluit."
    },
    "pilot_sky": {
      "name": "Kapten Langit Penerbang",
      "description": "Kacamata penerbang tampan pada topi penerbangan dengan lencana sayap emas dan kompas."
    },
    "scholar_grad": {
      "name": "Lulusan Kehormatan Teratas",
      "description": "Kacamata bulat rajin, topi wisuda, dasi merah tua, dan tumpukan buku."
    },
    "painter_atelier": {
      "name": "Pelukis Kanvas Atelier",
      "description": "Mata artistik melamun, baret beludru, dan kuas cat berwarna-warni."
    },
    "engineer_mech": {
      "name": "Mekanik Pit Mecha",
      "description": "Seringai lebar bernoda oli dengan kacamata las, helm keselamatan, dan kunci pas."
    },
    "photo_journalist": {
      "name": "Reporter Kamera Scoop",
      "description": "Senyum kilat kamera yang waspada dengan topi pers dan kamera DSLR yang siap."
    },
    "plumber_tako": {
      "name": "Pengrajin Perbaiki Pipa",
      "description": "Seringai lebar ceria konyol dengan kumis tebal dan properti penyedot yang terpercaya."
    },
    "arcane_wizard": {
      "name": "Penyihir Bintang Arcane",
      "description": "Mata mistis bercahaya di bawah topi runcing berbintang sambil memegang tongkat Arcane."
    },
    "paladin_knight": {
      "name": "Paladin Crest Perak",
      "description": "Mata mulia bertekad di balik crest helm baja dengan pedang & perisai."
    },
    "viking_raider": {
      "name": "Viking Badai Nordik",
      "description": "Seringai lebar taring mengaum di bawah helm bertanduk melengkung dan perisai perang kayu."
    },
    "celestial_angel": {
      "name": "Malaikat Halo Seraphim",
      "description": "Mata murni bahagia di bawah halo emas melayang dengan kilau penyembuhan."
    },
    "imp_rascal": {
      "name": "Imp Nakal Merah Tua",
      "description": "Seringai lebar tajam jenaka dengan tanduk merah tua lucu dan labu ramuan bercahaya."
    },
    "potion_witch": {
      "name": "Penyihir Seduhan Tengah Malam",
      "description": "Kedipan licik seperti kucing di bawah topi penyihir lebar sambil menyeduh elixir berbuih."
    },
    "alchemist_sage": {
      "name": "Alkemis Tome Agung",
      "description": "Kacamata penasaran memindai buku mantra kuno terbuka berisi rune bercahaya."
    },
    "elven_oracle": {
      "name": "Orakel Peri Cahaya Bulan",
      "description": "Mata kosmik tenang yang dibingkai lingkaran emas dan bola kristal melayang."
    },
    "royal_jester": {
      "name": "Badut Pengadilan Karnaval",
      "description": "Mata spiral-pusing konyol, lidah blep jenaka, dan topi badut bel kembar!"
    },
    "dragon_tamer": {
      "name": "Penjinak Naga Bara",
      "description": "Mata celah naga menyala dengan syal berapi dan bola api kristal."
    },
    "unicorn_dreamer": {
      "name": "Pemimpi Unicorn Pastel",
      "description": "Mata berkilau hati di bawah tanduk unicorn mutiara dan syal bunga."
    },
    "pirate_corsair": {
      "name": "Kapten Tujuh Lautan",
      "description": "Seringai lebar bajak laut berani dengan topi tricorne, trim emas, dan koin harta mengilap!"
    },
    "esports_pro": {
      "name": "Juara Arena Esports",
      "description": "Mata gamer sangat fokus dengan headset neon RGB dan kontroler pro nirkabel."
    },
    "mecha_pilot": {
      "name": "Pilot Mecha Rangka Gundam",
      "description": "Tatapan tempur Zero-G mengenakan crest mecha sirip-V dan kerah taktis."
    },
    "vr_metaverse": {
      "name": "Penyelam Metaverse VR",
      "description": "Headset VR futuristis ramping bercahaya neon pink dengan mulut terbuka takjub."
    },
    "android_ai": {
      "name": "Unit Android Holo-Core",
      "description": "Optik piksel digital, antena siber kembar, dan tablet holo melayang."
    },
    "pixel_arcade": {
      "name": "Anak Arcade 8-Bit Retro",
      "description": "Kacamata piksel nakal, topi, dan kontroler konsol retro siap untuk skor tertinggi."
    },
    "cyber_hacker": {
      "name": "Netrunner Grid Neon",
      "description": "Optik penglihatan malam misterius yang membobol firewall pada dek holografik."
    },
    "galactic_ranger": {
      "name": "Ranger Laser Starfleet",
      "description": "Seringai kosmik berani, holo-halo melayang, dan blaster plasma!"
    },
    "alien_ufo": {
      "name": "Pengunjung UFO Kosmik",
      "description": "Mata rasa ingin tahu alien raksasa berkilau, antena bercahaya, dan bola antariksa."
    },
    "steampunk_inventor": {
      "name": "Penemu Gigi Kuningan",
      "description": "Penemu monocle-goggle eksentrik menggenggam kunci pas kuningan yang berkilau."
    },
    "cyber_idol_v2": {
      "name": "Bintang Hologram Vocaloid",
      "description": "Headphone siber neon kembar bercahaya dengan tatapan idol bintang berkilau."
    },
    "time_traveler": {
      "name": "Pelancong Portal Chrono",
      "description": "Tatapan spiral terkejut menyaksikan waktu membengkok melalui kompas saku emas."
    },
    "shogun_kabuto": {
      "name": "Shogun Kabuto Merah Tua",
      "description": "Tatapan samurai memerintah di bawah kabuto bulan sabit emas dan katana."
    },
    "shinobi_shadow": {
      "name": "Ninja Bayangan Tengah Malam",
      "description": "Mata shinobi tajam di bawah pelindung ikat kepala logam dan shuriken yang berputar."
    },
    "kitsune_shrine": {
      "name": "Rubah Kuil Inari",
      "description": "Mata celah rubah licik jenaka dengan telinga rubah putih-merah dan omikuji keberuntungan."
    },
    "ronin_wandering": {
      "name": "Ronin Jerami Pengembara",
      "description": "Tatapan tabah setengah tertutup yang keren dinaungi topi kasa bambu lebar."
    },
    "taiko_drummer": {
      "name": "Ketukan Taiko Matsuri",
      "description": "Hype festival yang meledak dengan ikat kepala matsuri terpelintir dan stik drum kembar!"
    },
    "maiko_sakura": {
      "name": "Penari Kanzashi Kyoto",
      "description": "Kerah kimono anggun, jepit rambut kanzashi bunga, dan kipas lipat yang dilukis."
    },
    "onsen_relax": {
      "name": "Handuk Onsen Mata Air Panas",
      "description": "Senyum mengantuk bahagia yang dikukus dengan handuk putih terlipat di kepala dan matcha."
    },
    "ramen_yatai": {
      "name": "Master Ramen Yatai",
      "description": "Tatapan berbintang menggugah selera mengenakan crest mangkuk ramen yang menggemaskan & sumpit!"
    },
    "daruma_luck": {
      "name": "Daruma Keberuntungan Emas",
      "description": "Alis jimat keberuntungan galak yang membawa keberuntungan dengan lentera festival."
    },
    "tengu_wind": {
      "name": "Roh Tengu Gunung",
      "description": "Roh gunung nakal dengan pesona topeng oni merah dan kipas angin suci."
    },
    "sushi_chef_edo": {
      "name": "Pengrajin Sushi Edo",
      "description": "Ikat kepala terpelintir yang rapi, kerah kimono, dan nampan sushi salmon segar!"
    },
    "idol_center": {
      "name": "Idol Bintang Panggung Utama",
      "description": "Mata cahaya bintang memukau, tiara berkilau, pita, dan mik konser bercahaya!"
    },
    "rock_shredder": {
      "name": "Penghancur Rock Elektrik",
      "description": "Kedipan rockstar liar dengan kacamata bintang dan gitar elektrik merah tua menyala!"
    },
    "dj_club_spin": {
      "name": "DJ Turntable Neon",
      "description": "Senyum penjatuh beat groovy mengenakan headphone DJ studio dan memegang piring hitam."
    },
    "symphony_maestro": {
      "name": "Maestro Orkestra Agung",
      "description": "Keanggunan musikal yang halus dengan topi konduktor, dasi kupu-kupu, dan tongkat baton."
    },
    "violin_virtuoso": {
      "name": "Pemain Biola Cahaya Bulan",
      "description": "Ekspresi mata tertutup penuh jiwa memainkan biola kayu yang dipoles."
    },
    "jazz_trumpeter": {
      "name": "Kuningan Jazz Tengah Malam",
      "description": "Alunan soulful halus dengan kacamata gelap, baret, dan terompet emas!"
    },
    "fan_wotagei": {
      "name": "Lightstick Penggemar Super",
      "description": "Pendukung idol bermata hati yang bersorak keras dengan lightstick dua warna bercahaya!"
    },
    "karaoke_diva": {
      "name": "Superstar Karaoke Pop",
      "description": "Bernyanyi sepenuh hati dengan kacamata berbentuk hati dan mikrofon nirkabel!"
    },
    "lofi_chill": {
      "name": "Beat Belajar Lo-Fi",
      "description": "Suasana mengantuk damai di bawah headphone nyaman dengan cangkir kopi mengepul."
    },
    "drum_punk": {
      "name": "Drummer Punk Garasi",
      "description": "Seringai lebar taring pemberontak, pipi berplester, klip berduri, dan stik drum."
    },
    "boba_lover": {
      "name": "Penggemar Boba Gula Aren",
      "description": "Pipi menggembung menyeruput teh boba mutiara di bawah topi cangkir boba yang menggemaskan!"
    },
    "french_baker": {
      "name": "Pembuat Croissant Paris",
      "description": "Senyum hangat gembira, baret beri, celemek, dan baguette emas renyah!"
    },
    "cafe_barista": {
      "name": "Barista Seni Latte",
      "description": "Kedipan kafe menawan dengan visor barista hijau, celemek, dan cangkir latte."
    },
    "patissier_sweet": {
      "name": "Patissier Kue Stroberi",
      "description": "Mata penuh hati menghias kue manis dengan pita krim & pengocok."
    },
    "icecream_summer": {
      "name": "Penyendok Cone Gelato",
      "description": "Blep bahagia segar menjilati cone es krim dua scoop yang menjulang!"
    },
    "pizza_party": {
      "name": "Malam Pizza Keju",
      "description": "Seringai lebar keju bersemangat memegang potongan pizza pepperoni panas meleleh!"
    },
    "matcha_master": {
      "name": "Tuan Rumah Matcha Seremonial",
      "description": "Keramahan tradisional yang tenang menyajikan teh matcha Uji berbusa."
    },
    "onigiri_picnic": {
      "name": "Onigiri Piknik Pagi",
      "description": "Mulut lucu gaya roti pagi yang terburu-buru menggigit onigiri rumput laut!"
    },
    "taiyaki_festival": {
      "name": "Camilan Taiyaki Manis",
      "description": "Mata berkilau bahagia ngiler memegang taiyaki berbentuk ikan emas hangat."
    },
    "takoyaki_grill": {
      "name": "Pembalik Takoyaki Osaka",
      "description": "Sipitan mata koki mendesis bangga dengan wajan membalik bola gurita panas!"
    },
    "neko_black_cat": {
      "name": "Telinga Neko Tengah Malam",
      "description": "Mata celah kucing nakal, kumis, kalung lonceng, dan mainan bola benang!"
    },
    "usagi_bunny": {
      "name": "Kelinci Pastel Berbulu",
      "description": "Telinga kelinci lemas yang menggemaskan, perona pipi merah muda malu, dan pita stroberi."
    },
    "panda_bamboo": {
      "name": "Panda Bambu Mengantuk",
      "description": "Mata mengantuk menggemaskan di dalam hoodie panda bulat sambil memeluk bantal nyaman."
    },
    "frog_rainy": {
      "name": "Katak Hari Hujan",
      "description": "Hoodie katak bulat ceria yang tetap kering dengan payung daun hijau raksasa!"
    },
    "shiba_inu": {
      "name": "Hoodie Shiba Inu Setia",
      "description": "Mata anak anjing bersemangat melenting di dalam hoodie Shiba emas berbulu!"
    },
    "bear_honey": {
      "name": "Beruang Teddy Madu Hangat",
      "description": "Hoodie beruang teddy manis, bintik lembut, dan stoples madu yang menetes!"
    },
    "penguin_chilly": {
      "name": "Penguin Dingin Kutub",
      "description": "Tudung penguin bulat lucu dengan syal musim dingin dan bebek karet kuning mencicit!"
    },
    "dino_chomp": {
      "name": "Dino Gigit Kecil",
      "description": "Raungan dino bergigi garang namun lucu di dalam onesie dinosaurus hijau berduri!"
    },
    "bumble_bee": {
      "name": "Lebah Madu Berdengung",
      "description": "Mata rasa ingin tahu bercahaya, antena bobble kembar, dan stoples madu emas manis."
    },
    "sleepy_pajama": {
      "name": "Piyama Bintang Tengah Malam",
      "description": "Senyum setengah tidur nyaman dengan masker tidur awan yang didorong ke atas & bantal berbulu!"
    },
    "sprout_chill": {
      "name": "Tunas Daun Damai",
      "description": "Senyum tertutup tenang Zen dengan tunas daun hijau kecil segar di atas kepala."
    },
    "arctic_parka": {
      "name": "Parka Penjelajah Arktik",
      "description": "Kacamata salju pada tudung penjelajah bertrim bulu sambil memegang teropong kuningan."
    },
    "safari_ranger": {
      "name": "Pramuka Safari Hutan",
      "description": "Mata pramuka penasaran di bawah helm pith yang mengintip melalui teropong."
    },
    "cowboy_sheriff": {
      "name": "Sheriff Wild West Tako",
      "description": "Tatapan buntu menyipit licik dengan topi koboi lebar dan lencana bintang emas!"
    },
    "deep_diver": {
      "name": "Penyelam Scuba Abyssal",
      "description": "Keajaiban bawah air bermata lebar berbuih dengan masker selam dan koin harta!"
    },
    "angler_fisher": {
      "name": "Pemancing Dermaga Pelabuhan",
      "description": "Seringai lebar damai sabar dengan topi matahari jerami dan pancing yang dilempar ke laut!"
    },
    "santa_holiday": {
      "name": "Santa Musim Dingin Kuro",
      "description": "Senyum Santa ceria berpipi merah muda dengan janggut-kumis berbulu & kotak hadiah!"
    },
    "halloween_pumpkin": {
      "name": "Lentera Labu Seram",
      "description": "Seringai lebar lentera labu seram-lucu jenaka membawa ember permen atau kerjain!"
    },
    "spring_botanist": {
      "name": "Florist Padang Rumput Musim Semi",
      "description": "Senyum berseri lembut di bawah mahkota bunga dikepang sambil memegang buket segar."
    },
    "autumn_cozy": {
      "name": "Rajutan Maple Musim Gugur",
      "description": "Kedipan hangat nyaman dalam beanie rajutan menggenggam latte labu mengepul!"
    },
    "mountaineer_peak": {
      "name": "Pendaki Puncak Summit",
      "description": "Seringai lebar kemenangan diterpa angin di puncak gunung tinggi dengan kompas ekspedisi."
    },
    "campfire_camper": {
      "name": "Kemping Malam Berbintang",
      "description": "Mata takjub menyaksikan kunang-kunang dengan beanie hangat dan lentera bercahaya."
    },
    "aurora_voyager": {
      "name": "Pengelana Es Aurora",
      "description": "Penjelajah tudung mahkota prisma memukau memegang bola kristal utara yang bersinar!"
    }
  },
  "gamificationLevels": {
    "0": {
      "name": "Driftling",
      "perks": [
        "Batas perolehan hingga 30 Koin Virtual/hari",
        "2 warna Danmaku (Putih, Biru Langit)",
        "Batas komentar 150 karakter"
      ]
    },
    "1": {
      "name": "Wavewalker",
      "perks": [
        "Batas perolehan 50 Koin Virtual/hari",
        "3 warna Danmaku + komentar 300 karakter",
        "Membuka Bingkai Avatar di Toko Kuro"
      ]
    },
    "2": {
      "name": "Cendekia Karang",
      "perks": [
        "Batas perolehan 80 Koin Virtual/hari",
        "4 warna Danmaku + gaya Neon Glow",
        "Batas komentar 500 karakter"
      ]
    },
    "3": {
      "name": "Penjelajah Dalam",
      "perks": [
        "Batas perolehan 120 Koin Virtual/hari",
        "5 warna Danmaku + gaya Pixel Retro",
        "Komentar 800 karakter & pakaian Maskot tambahan"
      ]
    },
    "4": {
      "name": "Pengrajin Abisal",
      "perks": [
        "Batas perolehan 175 Koin Virtual/hari",
        "6 warna Danmaku + gaya Gradien Sakura",
        "Komentar 1.200 karakter + aura lencana Prestige"
      ]
    },
    "5": {
      "name": "Maestro Luminary",
      "perks": [
        "Batas perolehan 250 Koin Virtual/hari",
        "Semua 7 warna Danmaku + gaya Aurora Emas",
        "Komentar 1.600 karakter + Semua tier Toko Kuro terbuka"
      ]
    },
    "6": {
      "name": "Penguasa Laut",
      "perks": [
        "Batas perolehan maksimum 400 Koin Virtual/hari",
        "Lencana Mahkota Sovereign Lv6 & komentar 2.000 karakter",
        "Kelayakan pakaian maskot Crown Aurora eksklusif"
      ]
    }
  },
  "checkinRewards": {
    "1": "Hari 1",
    "2": "Hari 2",
    "3": "Hari 3 + Beku",
    "4": "Hari 4",
    "5": "Hari 5",
    "6": "Hari 6",
    "7": "Hari 7 Grand"
  },
  "seasonalEvents": {
    "evt_sakura_wave_2026": {
      "title": "Kuro Matsuri: Sakura Wave",
      "description": "Rayakan festival pemutaran perdana anime musim gugur dengan misi musiman dan lencana Sakura Wave terbatas!",
      "badgeText": "Acara TERBATAS"
    }
  },
  "missions": {
    "mis_daily_checkin": {
      "title": "Periksa-In Harbor Harian",
      "description": "Selesaikan streak periksa-in harian Anda sekali hari ini."
    },
    "mis_daily_watch3": {
      "title": "Tonton 3 Video",
      "description": "Tonton 3 video atau Shorts unik hari ini."
    },
    "mis_daily_comment1": {
      "title": "Tinggalkan Komentar yang Bermakna",
      "description": "Posting minimal 1 komentar di video apa pun hari ini."
    },
    "mis_daily_share1": {
      "title": "Bagikan Video",
      "description": "Bagikan 1 video via chat atau tautan hari ini."
    },
    "mis_weekly_watch10": {
      "title": "Penjelajah Maraton Mingguan",
      "description": "Tonton 10 video selama minggu ini."
    },
    "mis_weekly_comments5": {
      "title": "Suara Komunitas Mingguan",
      "description": "Tinggalkan 5 komentar di seluruh KuroTube minggu ini."
    },
    "mis_weekly_follow2": {
      "title": "Temukan Kreator Baru",
      "description": "Ikuti 2 kanal minggu ini."
    },
    "mis_once_first_follow": {
      "title": "Sekutu Kru Pertama",
      "description": "Ikuti kanal kreator KuroTube pertama Anda."
    },
    "mis_once_first_upload": {
      "title": "Debut Kreator",
      "description": "Unggah video atau Pendek pertama Anda di Studio."
    },
    "mis_seasonal_matsuri_watch": {
      "title": "Maraton Menonton Matsuri",
      "description": "Tonton 5 video selama festival musiman Kuro Matsuri."
    }
  },
  "achievements": {
    "ach_watch_1": {
      "title": "Percikan Pertama",
      "description": "Tonton video pertama Anda."
    },
    "ach_watch_10": {
      "title": "Penggemar Anime",
      "description": "Tonton total 10 video."
    },
    "ach_watch_25": {
      "title": "Maratoner Serial",
      "description": "Tonton total 25 video."
    },
    "ach_watch_50": {
      "title": "Arsiparis Otaku",
      "description": "Tonton total 50 video."
    },
    "ach_min_30": {
      "title": "Penyelam Setengah Jam",
      "description": "Kumpulkan 30 menit menonton."
    },
    "ach_min_120": {
      "title": "Penjelajah Aliran Dalam",
      "description": "Kumpulkan 120 menit menonton."
    },
    "ach_cmt_1": {
      "title": "Riak Pertama",
      "description": "Posting komentar pertama Anda."
    },
    "ach_cmt_10": {
      "title": "Komentator Aktif",
      "description": "Posting 10 komentar."
    },
    "ach_cmt_30": {
      "title": "Penjaga Lore",
      "description": "Posting 30 komentar."
    },
    "ach_follow_1": {
      "title": "Rekrut Kru",
      "description": "Ikuti 1 kanal."
    },
    "ach_follow_5": {
      "title": "Pendukung Lingkaran",
      "description": "Ikuti 5 kanal."
    },
    "ach_follow_12": {
      "title": "Pelindung Kreator",
      "description": "Ikuti 12 kanal."
    },
    "ach_share_1": {
      "title": "Suar Sinyal",
      "description": "Bagikan 1 video."
    },
    "ach_share_10": {
      "title": "Penyiar Gelombang",
      "description": "Bagikan 10 video."
    },
    "ach_contrib_1": {
      "title": "Sekutu Suara & Syair",
      "description": "Miliki 1 subtitel atau sulih suara komunitas yang disetujui."
    },
    "ach_contrib_5": {
      "title": "Guild Lokalisasi Master",
      "description": "Miliki 5 subtitel atau sulih suara komunitas yang disetujui."
    },
    "ach_up_1": {
      "title": "Pemutaran Perdana Pertama",
      "description": "Unggah 1 video ke Studio."
    },
    "ach_up_5": {
      "title": "Sutradara yang Meroket",
      "description": "Unggah 5 video."
    },
    "ach_up_15": {
      "title": "Legenda Studio",
      "description": "Unggah 15 video."
    },
    "ach_like_5": {
      "title": "Percikan Aplaus",
      "description": "Terima 5 suka di video Anda."
    },
    "ach_like_25": {
      "title": "Favorit Penonton",
      "description": "Terima 25 suka di video Anda."
    },
    "ach_like_100": {
      "title": "Auteur Terkenal",
      "description": "Terima 100 suka di video Anda."
    },
    "ach_str_3": {
      "title": "Pasang yang Stabil",
      "description": "Capai streak periksa-in 3 hari."
    },
    "ach_str_7": {
      "title": "Jangkar Mingguan",
      "description": "Capai streak periksa-in 7 hari."
    },
    "ach_str_14": {
      "title": "Arus Tak Terputus",
      "description": "Capai streak periksa-in 14 hari."
    },
    "ach_str_30": {
      "title": "Penjelajah Abadi",
      "description": "Capai streak periksa-in 30 hari."
    },
    "ach_lvl_2": {
      "title": "Promosi Reef",
      "description": "Capai Level 2 (Reef Scholar)."
    },
    "ach_lvl_4": {
      "title": "Kenaikan Abyssal",
      "description": "Capai Level 4 (Abyssal Artisan)."
    },
    "ach_lvl_6": {
      "title": "Penguasa Laut",
      "description": "Capai Level Maksimum 6."
    },
    "ach_mis_1": {
      "title": "Pemula Bounty",
      "description": "Klaim 1 hadiah misi."
    },
    "ach_mis_10": {
      "title": "Master Tugas",
      "description": "Klaim 10 hadiah misi."
    },
    "ach_coins_200": {
      "title": "Pengumpul Mutiara",
      "description": "Kumpulkan 200 Koin Virtual seumur hidup."
    },
    "ach_coins_1000": {
      "title": "Brankas Tenggelam",
      "description": "Kumpulkan 1.000 Koin Virtual seumur hidup."
    },
    "ach_cos_1": {
      "title": "Kosmetik Pertama",
      "description": "Miliki 1 butir kosmetik dari Toko Kuro."
    },
    "ach_cos_5": {
      "title": "Fashionista Kuro",
      "description": "Miliki 5 butir kosmetik."
    },
    "ach_seasonal_sakura_wave": {
      "title": "Pembawa Sakura Wave",
      "description": "Lencana terbatas yang diperoleh selama Kuro Matsuri: Sakura Wave."
    }
  },
  "shopBaseItems": {
    "frame_ocean": {
      "name": "Bingkai Cyan Pasang Surut",
      "description": "Bingkai cyan laut dalam bercahaya untuk avatar Anda."
    },
    "frame_sakura": {
      "name": "Bingkai Bunga Sakura",
      "description": "Cincin avatar gradasi pink sakura-indigo yang lembut."
    },
    "frame_cyber_gold": {
      "name": "Bingkai Penguasa Surya",
      "description": "Bingkai halo cyber emas prestisius."
    },
    "frame_aurora": {
      "name": "Bingkai Matriks Aurora",
      "description": "Kilau aurora zamrud dan cyan elektrik."
    },
    "theme_obsidian": {
      "name": "Tema Gelombang Obsidian",
      "description": "Latar aksen biru tua yang tajam di profil Anda."
    },
    "theme_sakura_night": {
      "name": "Tema Senja Sakura",
      "description": "Aksen kartu senja bunga sakura."
    },
    "theme_abyss_neon": {
      "name": "Grid Neon Abyssal",
      "description": "Kilau cakrawala aqua-violet elektrik."
    },
    "danmu_neon_glow": {
      "name": "Danmaku Kilau Neon",
      "description": "Menambahkan kilau cyber yang tajam di sekitar danmaku terbang Anda."
    },
    "danmu_pixel_retro": {
      "name": "Danmaku Arcade Piksel",
      "description": "Gaya danmaku berbingkai arcade retro yang tajam."
    },
    "danmu_sakura_gradient": {
      "name": "Danmaku Gradasi Sakura",
      "description": "Kaligrafi danmaku dua warna pink-langit."
    },
    "danmu_gold_aurora": {
      "name": "Danmaku Aurora Emas",
      "description": "Gaya danmaku emas bercahaya yang prestisius."
    },
    "pack_kuro_party": {
      "name": "Paket Stiker Pesta Kuro",
      "description": "Membuka stiker komentar Pesta & Cahaya Bintang."
    },
    "pack_sakura_chibi": {
      "name": "Stiker Chibi Sakura",
      "description": "Membuka stiker komentar Mekar & Encore."
    },
    "item_streak_freeze": {
      "name": "Kristal Beku Streak",
      "description": "Melindungi streak periksa-in harian Anda jika Anda melewatkan 1 hari."
    }
  },
  "shopCarousel": {
    "mascot_outfit": {
      "title": "Maskot Kustom",
      "subtitle": "Dandani Tako dengan 115 outfit & ekspresi bertema unik.",
      "badge": "MASKOT"
    },
    "sticker_pack": {
      "title": "Paket Stiker",
      "subtitle": "110 paket stiker ekspresif untuk utas komentar video.",
      "badge": "STIKER"
    },
    "consumable": {
      "title": "Butir Utilitas",
      "subtitle": "125 perisai streak, elixir EXP & butir utilitas harian.",
      "badge": "Butir"
    },
    "danmaku_style": {
      "title": "Gaya Danmaku",
      "subtitle": "105 gaya danmaku neon, retro & aurora melayang.",
      "badge": "DANMAKU"
    },
    "profile_theme": {
      "title": "Tema Profil",
      "subtitle": "120 latar kartu profil atmosferik & palet kilau.",
      "badge": "TEMA"
    },
    "avatar_frame": {
      "title": "Bingkai Avatar",
      "subtitle": "105 bingkai cincin bercahaya untuk profil & papan peringkat Anda.",
      "badge": "BINGKAI"
    }
  },
  "consumableFamilies": {
    "exp_elixir": {
      "name": "Elixir EXP",
      "effect": "Mempercepat perolehan EXP menonton dan misi"
    },
    "coin_magnet": {
      "name": "Magnet Koin",
      "effect": "Menarik bonus Koin Virtual dari aktivitas harian"
    },
    "streak_charm": {
      "name": "Jimat Streak",
      "effect": "Memperkuat momentum periksa-in dengan panas Ember"
    },
    "danmu_boost": {
      "name": "Peningkat Danmaku",
      "effect": "Meningkatkan visibilitas komentar langsung di sepanjang siaran video"
    },
    "upload_turbo": {
      "name": "Turbo Kreator",
      "effect": "Meningkatkan hadiah rilis Studio pada pemutaran perdana"
    },
    "premiere_pass": {
      "name": "Tiket Pemutaran Perdana",
      "effect": "Memberikan keseruan pemutaran perdana baris depan di ruang langsung"
    },
    "live_beacon": {
      "name": "Suar Panggung",
      "effect": "Menyebarkan riak dukungan langsung yang energik ke host"
    },
    "quest_scroll": {
      "name": "Gulungan Misi",
      "effect": "Membuka catatan panduan yang jelas untuk tugas harian"
    },
    "badge_polish": {
      "name": "Semir Crest",
      "effect": "Menambahkan kilau seremonial pada lencana profil yang dipamerkan"
    },
    "aegis_core": {
      "name": "Inti Aegis",
      "effect": "Melindungi periksa-in harbor berturut-turut dari keterlambatan"
    },
    "echo_amp": {
      "name": "Amp Akustik",
      "effect": "Menyesuaikan kejernihan soundtrack di ruang mendengarkan"
    },
    "archive_key": {
      "name": "Kunci Brankas",
      "effect": "Membuka brankas kolektor kurasi untuk kenang-kenangan musiman"
    },
    "lucky_pearl": {
      "name": "Mutiara Pelabuhan",
      "effect": "Memancarkan keberuntungan samudra langka ke seluruh peti hadiah"
    }
  },
  "consumableTiers": {
    "drop": {
      "name": "Embun",
      "duration": "Sprint 30 mnt"
    },
    "ripple": {
      "name": "Riak",
      "duration": "Sesi 1 jam"
    },
    "tide": {
      "name": "Pasang",
      "duration": "Lari 2 jam"
    },
    "pulse": {
      "name": "Denyut",
      "duration": "Blok 4 jam"
    },
    "crest": {
      "name": "Crest",
      "duration": "Shift 6 jam"
    },
    "surge": {
      "name": "Gelombang",
      "duration": "Rentang 12 jam"
    },
    "prism": {
      "name": "Prisma",
      "duration": "1 hari penuh"
    },
    "nova": {
      "name": "Nova",
      "duration": "2 hari"
    },
    "aurora": {
      "name": "Aurora",
      "duration": "3 hari"
    },
    "sovereign": {
      "name": "Penguasa",
      "duration": "7 hari"
    }
  },
  "consumableNameTemplate": "{famName} {tierName} ({roman})",
  "consumableDescriptionTemplate": "{effect} sebesar +{powerPct}% selama {duration}.",
  "danmuFamilies": {
    "laser": {
      "name": "Cyan Laser",
      "phrase": "HYPER SYNC"
    },
    "hologram": {
      "name": "Violet Holo",
      "phrase": "HOLO Tahap"
    },
    "koi": {
      "name": "Koi Merah Tua",
      "phrase": "FESTIVAL Kena"
    },
    "starburst": {
      "name": "Emas Starburst",
      "phrase": "ENCORE MAX"
    },
    "mech": {
      "name": "HUD Mecha",
      "phrase": "UNIT-01 Siap"
    },
    "frost": {
      "name": "Mint Gletser",
      "phrase": "CRYSTAL Jelas"
    },
    "tempest": {
      "name": "Indigo Badai",
      "phrase": "STORM SURGE"
    },
    "ember": {
      "name": "Bara Senja",
      "phrase": "BLAZING Adegan"
    },
    "lofi": {
      "name": "Lo-Fi Kaset",
      "phrase": "CHILL 60FPS"
    },
    "prism": {
      "name": "Lime Prisma",
      "phrase": "PERFECT LOOP"
    },
    "celestial": {
      "name": "Mawar Surgawi",
      "phrase": "STARLIGHT CHAT"
    }
  },
  "danmuTreatments": {
    "stream": {
      "name": "Aliran",
      "desc": "Luncuran pil kontras tinggi yang bersih untuk"
    },
    "surge": {
      "name": "Gelombang",
      "desc": "Garis tepi berenergi yang tajam yang disetel untuk"
    },
    "wave": {
      "name": "Gelombang",
      "desc": "Sapuan samudra dua warna halus yang membawa"
    },
    "dash": {
      "name": "Meluncur",
      "desc": "Jejak garis kecepatan aerodinamis yang menyoroti"
    },
    "burst": {
      "name": "Ledakan",
      "desc": "Lencana mekar tengah bercahaya yang memperkuat"
    },
    "spark": {
      "name": "Percikan",
      "desc": "Spanduk komentar langsung bertepi percikan dalam"
    },
    "ribbon": {
      "name": "Pita",
      "desc": "Luminous festival pita calligraphy in"
    },
    "flash": {
      "name": "Kilat",
      "desc": "Kapsul sorotan pemutaran perdana tajam strobo dalam"
    },
    "drift": {
      "name": "Hanyut",
      "desc": "Atmospheric cinema marquee Bingkai crafted in"
    },
    "echo": {
      "name": "Gema Penguasa",
      "desc": "Papan nama siaran aura kembar prestisius dalam"
    }
  },
  "danmuItemNameTemplate": "{famName} {treatmentName} Danmaku",
  "danmuItemDescTemplate": "{treatmentDesc} tipografi aura {famNameLower}.",
  "stickerUniverses": {
    "harbor": {
      "name": "Kru Pelabuhan",
      "chips": [
        "Ahoy!",
        "Berlayar!",
        "Siap!"
      ]
    },
    "boba": {
      "name": "Boba Matcha",
      "chips": [
        "Seruput!",
        "Matcha!",
        "Enak!"
      ]
    },
    "console": {
      "name": "Arcade Retro",
      "chips": [
        "1Naik!",
        "Combo!",
        "GGWP!"
      ]
    },
    "idol": {
      "name": "Panggung Encore",
      "chips": [
        "Encore!",
        "Sorotan!",
        "Bravo!"
      ]
    },
    "cyber": {
      "name": "Cyber Vektor",
      "chips": [
        "Sinkron!",
        "Ping!",
        "Dorong!"
      ]
    },
    "kotatsu": {
      "name": "Kotatsu Musim Dingin",
      "chips": [
        "Nyaman!",
        "Hangat!",
        "Hangat!"
      ]
    },
    "taiko": {
      "name": "Taiko Matsuri",
      "chips": [
        "Don!",
        "Matsuri!",
        "Semangat!"
      ]
    },
    "cosmos": {
      "name": "Tako Astro",
      "chips": [
        "Orbit!",
        "Nova!",
        "Warp!"
      ]
    },
    "atelier": {
      "name": "Atelier Piksel",
      "chips": [
        "Sketsa!",
        "Muse!",
        "Gambar!"
      ]
    },
    "dojo": {
      "name": "Dojo Shinobi",
      "chips": [
        "Cepat!",
        "Meluncur!",
        "Fokus!"
      ]
    },
    "lofi": {
      "name": "Lo-Fi Hujan",
      "chips": [
        "Santai!",
        "Suasana!",
        "Beat!"
      ]
    },
    "reef": {
      "name": "Terumbu Abyssal",
      "chips": [
        "Cipratan!",
        "Menyelam!",
        "Mutiara!"
      ]
    }
  },
  "stickerEditions": {
    "set": {
      "name": "Atur Ekspresif",
      "editionWords": [
        "Kegembiraan",
        "Kedipan",
        "Hai!"
      ],
      "desc": "Membuka chip komentar animasi untuk"
    },
    "moods": {
      "name": "Suasana Harian",
      "editionWords": [
        "Seruput",
        "Santai",
        "Catatan"
      ],
      "desc": "Reaksi penonton sehari-hari yang terinspirasi oleh"
    },
    "trio": {
      "name": "Trio Chibi",
      "editionWords": [
        "Trio",
        "Gelombang",
        "Imut"
      ],
      "desc": "lucu tiga-lencana collector stiker sheet in"
    },
    "party": {
      "name": "Pesta Menonton",
      "editionWords": [
        "Popcorn",
        "Tonton",
        "Gabung!"
      ],
      "desc": "Sorakan pemutaran perdana & menonton bersama yang menampilkan"
    },
    "emotes": {
      "name": "Emote Langsung",
      "editionWords": [
        "Langsung!",
        "Obrolan",
        "Gema"
      ],
      "desc": "Stempel reaksi gaya obrolan langsung yang tajam untuk"
    },
    "stamps": {
      "name": "Stempel Pengrajin",
      "editionWords": [
        "Stempel",
        "Segel",
        "Tinta"
      ],
      "desc": "Lencana persetujuan kreator bergaya yang dibuat untuk"
    },
    "cheers": {
      "name": "Regu Sorak",
      "editionWords": [
        "Sorak!",
        "Gelombang",
        "Angkat"
      ],
      "desc": "Stiker dukungan fandom berenergi tinggi dari"
    },
    "drops": {
      "name": "Tetes Encore",
      "editionWords": [
        "Jatuh!",
        "Kilat",
        "Encore"
      ],
      "desc": "Stiker komentar edisi encore kolektor untuk"
    },
    "deluxe": {
      "name": "Kotak Deluxe",
      "editionWords": [
        "Mahkota",
        "Foil",
        "VIP"
      ],
      "desc": "Kit stiker deluxe bertrim foil khas dari"
    }
  },
  "stickerItemNameTemplate": "{univName} {edName}",
  "stickerItemDescTemplate": "{edDesc} koleksi {univName}.",
  "frameSeries": {
    "arcane": {
      "name": "Iris Arcane",
      "hue": "kilau violet-cyan"
    },
    "solaris": {
      "name": "Blaze Solaris",
      "hue": "semburan amber-merah tua"
    },
    "glacier": {
      "name": "Embun Beku Gletser",
      "hue": "crystalline Es blue"
    },
    "blossom": {
      "name": "Bunga Persik",
      "hue": "kabut mawar kelopak"
    },
    "jade": {
      "name": "Lentera Giok",
      "hue": "giok zamrud bercahaya"
    },
    "nebula": {
      "name": "Hanyutan Nebula",
      "hue": "kosmik magenta indigo"
    },
    "voltage": {
      "name": "Lime Voltase",
      "hue": "Elektrik lime-tehl"
    },
    "crimson": {
      "name": "Oni Merah Tua",
      "hue": "emas rubi & pernis"
    },
    "coral": {
      "name": "Laguna Karang",
      "hue": "reef peach-tehl"
    },
    "prism": {
      "name": "Spektrum Prisma",
      "hue": "pelangi optik tiga pita"
    },
    "midnight": {
      "name": "Indigo Cahaya Bulan",
      "hue": "Tengah Malam sapphire tide"
    }
  },
  "frameCrafts": {
    "crest": {
      "name": "Crest",
      "desc": "Sculpted emblem ring crafted dengan"
    },
    "orbit": {
      "name": "Orbit",
      "desc": "Bezel orbital jalur ganda yang dilapisi dalam"
    },
    "prism": {
      "name": "Prisma",
      "desc": "Bingkai potongan kristal bias yang memancarkan"
    },
    "halo": {
      "name": "Halo",
      "desc": "Lembut-diffused luminous Halo glazed in"
    },
    "vortex": {
      "name": "Pusaran",
      "desc": "Swirling dalam-saat ini rim spinning dengan"
    },
    "filigree": {
      "name": "Filigri",
      "desc": "Fine Pengrajin filigree trim inlaid dengan"
    },
    "beacon": {
      "name": "Suar",
      "desc": "Pelabuhan lighthouse beacon ring pulsing"
    },
    "lattice": {
      "name": "Kisi",
      "desc": "Pita kisi geometris presisi yang dianyam dari"
    },
    "sigil": {
      "name": "Sigil",
      "desc": "Archivist Arcane sigil ring sealed in"
    },
    "crown": {
      "name": "Diadem",
      "desc": "Sovereign tiered diadem Bingkai forged dengan"
    }
  },
  "frameItemNameTemplate": "{seriesName} {craftName} Bingkai",
  "frameItemDescTemplate": "{craftDesc} {hue}.",
  "themeBiomes": {
    "harbor": {
      "name": "Pelabuhan Cahaya Bulan",
      "region": "coastal lentera piers"
    },
    "kagero": {
      "name": "Panggung Kagero",
      "region": "sorotan synth studio"
    },
    "polar": {
      "name": "Menara Kutub",
      "region": "Arktik crystal spires"
    },
    "courtyard": {
      "name": "Halaman Bunga",
      "region": "kelopak sakura yang melayang"
    },
    "arcade": {
      "name": "Arcade Beludru",
      "region": "Retro cabinet scanlines"
    },
    "trench": {
      "name": "Parit Karang",
      "region": "arus terumbu bioluminesen"
    },
    "loft": {
      "name": "Loteng Cahaya Bintang",
      "region": "Tengah Malam rooftop constellations"
    },
    "bamboo": {
      "name": "Kabut Bambu",
      "region": "kabut hutan giok yang tenang"
    },
    "shibuya": {
      "name": "Persimpangan Neon",
      "region": "persimpangan cyber licin hujan"
    },
    "observatory": {
      "name": "Kubah Komet",
      "region": "cakrawala astronomi kaca"
    },
    "shrine": {
      "name": "Torii Merah Tua",
      "region": "amber festival Kuil langkah"
    },
    "vault": {
      "name": "Brankas Obsidian",
      "region": "ruang basal gelap bersegi"
    }
  },
  "themeMoods": {
    "dusk": {
      "name": "Senja",
      "mood": "Hangat sunset amber glow"
    },
    "midnight": {
      "name": "Tengah Malam",
      "mood": "tenang Tengah Malam azure sheen"
    },
    "aurora": {
      "name": "Aurora",
      "mood": "shifting emerald Langit pitas"
    },
    "horizon": {
      "name": "Cakrawala",
      "mood": "gradasi fajar layar lebar yang tajam"
    },
    "mirage": {
      "name": "Fatamorgana",
      "mood": "kabut vaporwave berwarna-warni"
    },
    "glow": {
      "name": "Denyut",
      "mood": "aura kontur neon ritmis"
    },
    "frost": {
      "name": "Embun Beku",
      "mood": "frosted sapphire Es sheen"
    },
    "prism": {
      "name": "Prisma",
      "mood": "pembiasan cahaya terbelah spektrum"
    },
    "eclipse": {
      "name": "Gerhana",
      "mood": "tepi korona surya yang dramatis"
    },
    "sovereign": {
      "name": "Surgawi",
      "mood": "suasana cahaya bintang berlapis emas yang agung"
    }
  },
  "themeItemNameTemplate": "{biomeName} {moodName} Tema",
  "themeItemDescTemplate": "Latar profil yang memadukan {region} dengan {mood}.",
  "checkinDayVisuals": {
    "1": "Fajar Pelabuhan • Langkah pertama streak mingguan Anda",
    "2": "Padang Langit Terbuka • Boost koin & EXP harian",
    "3": "Gletser Arktik • Hadiah koin & EXP Hari 3",
    "4": "Lab Lensa Prisma • Hadiah Koin Virtual yang meningkat",
    "5": "Panggung Simfoni Holo • Boost EXP kreator & penonton",
    "6": "Cakrawala Malam Aurora • Selangkah lagi menuju Hari Grand",
    "7": "Aurora Samudra • Hadiah Grand +90 Koin & +100 EXP"
  },
  "levelTierVisuals": {
    "0": "Perairan selancar terbuka di cakrawala awal",
    "1": "Menjelajahi langit cerah bersama kru Anda",
    "2": "Arsitektur terumbu geometris yang bercahaya",
    "3": "Menyelam jauh ke parit kutub kristal",
    "4": "Ruang simfoni hologram abyssal",
    "5": "Ruang bintang optik presisi kurator",
    "6": "Penguasa Samudra di bawah Aurora Borealis"
  },
  "shopVisualMap": {
    "frame_ocean": "Kilau crest cyan laut dalam yang tajam",
    "frame_sakura": "Cincin bunga senja yang lembut",
    "frame_cyber_gold": "Halo optik emas presisi",
    "frame_aurora": "Kilau aurora kutub zamrud",
    "theme_obsidian": "Kartu biru glasial obsidian pekat",
    "theme_sakura_night": "Tema cakrawala senja violet",
    "theme_abyss_neon": "Matriks geometris abyssal bercahaya",
    "danmu_neon_glow": "Kilau danmaku neon hologram",
    "danmu_pixel_retro": "Gaya danmaku berbingkai arcade klasik",
    "danmu_sakura_gradient": "Kaligrafi danmaku halus dari bunga ke langit",
    "danmu_gold_aurora": "Aura emas bercahaya di atas langit kutub",
    "pack_kuro_party": "Stiker pesta ceria untuk komentar",
    "pack_sakura_chibi": "Stiker chibi festival untuk komentar",
    "outfit_sailor_cap": "Siap berlayar melintasi perairan terbuka",
    "outfit_sakura_bow": "Gaya pita bunga musim gugur",
    "outfit_cyber_visor": "Optik AR futuristik dari Lab Vektor",
    "outfit_oni_mask": "Topeng panggung Kuro Matsuri terbatas",
    "outfit_crown_aurora": "Mahkota penguasa kristal aurora kerajaan",
    "item_streak_freeze": "Perisai glasial yang melindungi streak harian Anda"
  },
  "shopCategoryFallbacks": {
    "avatar_frame": "Bingkai avatar bercahaya",
    "profile_theme": "Tema adegan kartu profil",
    "danmaku_style": "Efek teks Danmaku langsung",
    "sticker_pack": "Paket stiker komentar komunitas",
    "mascot_outfit": "Aksesori maskot Kuro eksklusif",
    "default": "Butir utilitas progres harian"
  }
};

export const idServices = {
  "moods": {
    "chill": {
      "label": "Santai",
      "tagline": "Tempo santai untuk melepas penat"
    },
    "hype": {
      "label": "Semangat",
      "tagline": "Aksi berenergi tinggi dan penuh momentum"
    },
    "focus": {
      "label": "Fokus",
      "tagline": "Kerja mendalam dan konsentrasi mantap"
    },
    "cozy": {
      "label": "Nyaman",
      "tagline": "Suasana hangat dan menenangkan"
    },
    "emotional": {
      "label": "Emosional",
      "tagline": "Kisah tulus dan alur yang mengharukan"
    },
    "funny": {
      "label": "Lucu",
      "tagline": "Komedi ringan dan tawa"
    },
    "dark": {
      "label": "Gelap",
      "tagline": "Misteri, thriller, dan intrik larut malam"
    },
    "educational": {
      "label": "Edukasi",
      "tagline": "Wawasan, sains, dan pembahasan mendalam"
    }
  },
  "moodPeriods": {
    "morning": "Pagi yang Fokus",
    "midday": "Penemuan Siang Hari",
    "evening": "Santai Sore",
    "night": "Larut Malam"
  },
  "xrayCategories": {
    "character": "Karakter",
    "voice_actor": "Pengisi Suara",
    "music_track": "Lagu",
    "location": "Lokasi",
    "trivia": "Trivia"
  },
  "contrastPresets": {
    "high_contrast_dark": "Kontras Tinggi Gelap",
    "high_contrast_yellow": "Kontras Tinggi Kuning",
    "light_box": "Kotak Terang",
    "default": "Bawaan"
  },
  "duetSupport": {
    "noMediaDevices": "Browser ini tidak menyediakan pengambilan kamera/mikrofon (getUserMedia).",
    "noMediaRecorder": "Browser ini tidak mendukung MediaRecorder untuk perekaman duet.",
    "noCaptureStream": "Browser ini tidak mendukung canvas.captureStream untuk komposisi duet."
  },
  "policyAntiHarassment": {
    "blocked": "Anda tidak dapat berinteraksi dengan kreator ini karena akun Anda ada di daftar blokir mereka.",
    "mentionDisabled": "Pengguna ini telah mengaktifkan Anti-Pelecehan Satu Klik dan tidak menerima mention @.",
    "oneClickFollowedOnly": "Dilindungi Anti-Pelecehan Satu Klik (hanya akun yang diikuti).",
    "disabledAll": "Pengguna ini telah menonaktifkan interaksi ini di Pengaturan Pesan mereka.",
    "followedOnly": "Terbatas untuk akun yang diikuti pengguna ini (pengaturan Anti-Pelecehan)."
  },
  "security": {
    "webAuthn": {
      "insecureContext": "Passkey WebAuthn memerlukan origin HTTPS yang aman atau localhost.",
      "unsupported": "WebAuthn tidak tersedia di WebView atau browser ini.",
      "supported": "Passkey WebAuthn didukung di perangkat ini."
    },
    "appCheck": {
      "configuredLabel": "Kunci reCAPTCHA Tersedia (Runtime Klien Lokal)",
      "localLabel": "Mode IndexedDB Lokal Saja; Tanpa Penegakan Aplikasi Periksa Server",
      "configuredDetail": "VITE_RECAPTCHA_SITE_KEY telah dikonfigurasi, sementara persistensi aktif berjalan di IndexedDB lokal tanpa endpoint penegakan server Firebase jarak jauh.",
      "localDetail": "KuroTube berjalan dalam mode IndexedDB / WebView lokal; token Firebase Aplikasi Periksa tidak ditegakkan server di sini."
    },
    "checkup": {
      "passwordTitle": "Kredensial Kata Sandi",
      "passwordDescHasPwd": "Kata sandi akun dilindungi dengan PBKDF2 SHA-256.",
      "passwordDescGoogle": "Akun masuk via Google tanpa kata sandi lokal.",
      "passwordVerified": "Terverifikasi",
      "passwordReview": "Tinjau",
      "mfaTitle": "Verifikasi Dua Langkah (TOTP / Passkey)",
      "mfaDesc": "Melindungi proses masuk dan tindakan sensitif dengan kode 6 digit atau Passkey perangkat.",
      "statusEnabled": "Diaktifkan",
      "statusDisabled": "Dinonaktifkan",
      "recoveryTitle": "Kode Pemulihan Cadangan",
      "recoveryDesc": "Simpan kode cadangan sekali pakai jika authenticator Anda hilang.",
      "recoveryRemaining": "{count} Tersisa",
      "sessionsTitle": "Kebersihan Sesi Aktif",
      "sessionsDesc": "Cabut perangkat lama atau tidak dikenal yang tidak digunakan lebih dari 30 hari.",
      "sessionsClean": "Bersih",
      "sessionsStale": "{count} Kedaluwarsa",
      "appLockTitle": "Kunci Aplikasi Lokal (PIN)",
      "appLockDesc": "Mengunci layar aplikasi saat berjalan di latar belakang atau setelah tidak aktif."
    }
  },
  "demoChannelTaglines": {
    "demo_ch_1": "Sinema 3D Terbuka, Cel-Shading & Rigging",
    "demo_ch_2": "Sesi Synth, OST & Pertunjukan Akustik",
    "demo_ch_3": "Dokumenter Satwa Liar 4K, Aurora Borealis & Antariksa",
    "demo_ch_4": "Lab Gerak Lambat 4K UHD, 240 FPS & Gerak Presisi",
    "demo_ch_5": "Sci-Fi 4K, Perjalanan Indah & Dokumenter Dunia"
  }
};

export const idAnalytics = {
  "cards": {
    "geography": {
      "title": "Geografi",
      "subtitle": "Porsi penonton berdasarkan wilayah",
      "expandLabel": "Lihat semua negara",
      "collapseLabel": "Tampilkan lebih sedikit negara",
      "rows": {
        "id": {
          "label": "Indonesia"
        },
        "us": {
          "label": "Amerika Serikat"
        },
        "jp": {
          "label": "Jepang"
        },
        "in": {
          "label": "India"
        },
        "br": {
          "label": "Brasil"
        },
        "de": {
          "label": "Jerman"
        },
        "other": {
          "label": "Negara lainnya"
        }
      },
      "expandedRows": {
        "my": "Malaysia",
        "ph": "Filipina",
        "gb": "Britania Raya",
        "kr": "Korea Selatan"
      }
    },
    "gender": {
      "title": "Jenis Kelamin",
      "subtitle": "Distribusi jenis kelamin penonton",
      "rows": {
        "male": {
          "label": "Laki-laki"
        },
        "female": {
          "label": "Perempuan"
        },
        "user_specified": {
          "label": "Ditentukan pengguna"
        }
      }
    },
    "traffic_sources": {
      "title": "Cara Penonton Menemukan Kanal Ini",
      "subtitle": "Sumber utama akuisisi lalu lintas",
      "rows": {
        "yt_search": {
          "label": "Pencarian YouTube"
        },
        "suggested": {
          "label": "Video yang Disarankan"
        },
        "browse": {
          "label": "Fitur Jelajah"
        },
        "external": {
          "label": "Sumber Eksternal"
        },
        "channel_pages": {
          "label": "Halaman Kanal"
        },
        "playlists": {
          "label": "Daftar Putar"
        },
        "notifications": {
          "label": "Notifikasi"
        },
        "other_sources": {
          "label": "Sumber Lainnya"
        }
      }
    },
    "device_type": {
      "title": "Jenis Perangkat",
      "subtitle": "Perangkat yang digunakan untuk menonton kanal Anda",
      "rows": {
        "phone": {
          "label": "Telepon"
        },
        "laptop": {
          "label": "Laptop"
        },
        "desktop": {
          "label": "Desktop"
        },
        "television": {
          "label": "Televisi"
        },
        "tablet": {
          "label": "Tablet"
        }
      }
    },
    "age": {
      "title": "Usia",
      "subtitle": "Rincian kelompok usia penonton",
      "rows": {
        "13_17": {
          "label": "13–17"
        },
        "18_24": {
          "label": "18–24"
        },
        "25_34": {
          "label": "25–34"
        },
        "35_44": {
          "label": "35–44"
        },
        "45_54": {
          "label": "45–54"
        },
        "55_64": {
          "label": "55–64"
        },
        "65_plus": {
          "label": "65+"
        }
      }
    },
    "subtitle_languages": {
      "title": "Bahasa Subtitel/CC Teratas",
      "subtitle": "Jalur teks yang paling sering diaktifkan",
      "rows": {
        "cc_en": {
          "label": "Inggris"
        },
        "cc_id": {
          "label": "Indonesia"
        },
        "cc_jp": {
          "label": "Jepang"
        },
        "cc_es": {
          "label": "Spanyol"
        },
        "cc_ko": {
          "label": "Korea"
        },
        "cc_pt": {
          "label": "Portugis"
        },
        "cc_cn": {
          "label": "Tionghoa"
        },
        "cc_th": {
          "label": "Thailand"
        },
        "cc_sa": {
          "label": "Arab"
        },
        "cc_other": {
          "label": "Bahasa Lainnya"
        }
      }
    },
    "subscriber_watch_time": {
      "title": "Waktu Tonton Pengikut",
      "subtitle": "Pembagian waktu tonton berdasarkan status mengikuti",
      "rows": {
        "subscribed": {
          "label": "Mengikuti"
        },
        "not_subscribed": {
          "label": "Tidak mengikuti"
        }
      }
    },
    "returning_vs_new": {
      "title": "Penonton Kembali vs. Baru",
      "subtitle": "Retensi penonton setia vs. jangkauan baru",
      "rows": {
        "returning": {
          "label": "Penonton Kembali"
        },
        "new": {
          "label": "Penonton Baru"
        }
      }
    },
    "viewer_activity": {
      "title": "Aktivitas Penonton",
      "subtitle": "Indeks aktivitas harian relatif (skala 0–100)",
      "peakBadge": "Puncak: Sabtu (96)",
      "rows": {
        "mon": {
          "label": "Senin",
          "shortLabel": "Sen"
        },
        "tue": {
          "label": "Selasa",
          "shortLabel": "Sel"
        },
        "wed": {
          "label": "Rabu",
          "shortLabel": "Rab"
        },
        "thu": {
          "label": "Kamis",
          "shortLabel": "Kam"
        },
        "fri": {
          "label": "Jumat",
          "shortLabel": "Jum"
        },
        "sat": {
          "label": "Sabtu",
          "shortLabel": "Sab"
        },
        "sun": {
          "label": "Minggu",
          "shortLabel": "Min"
        }
      }
    },
    "active_hours": {
      "title": "Jam Menonton Teraktif",
      "subtitle": "Indeks kepadatan menonton relatif per blok 4 jam",
      "peakBadge": "Puncak: 20:00–24:00",
      "rows": {
        "h00_04": {
          "label": "00:00–04:00",
          "shortLabel": "00-04"
        },
        "h04_08": {
          "label": "04:00–08:00",
          "shortLabel": "04-08"
        },
        "h08_12": {
          "label": "08:00–12:00",
          "shortLabel": "08-12"
        },
        "h12_16": {
          "label": "12:00–16:00",
          "shortLabel": "12-16"
        },
        "h16_20": {
          "label": "16:00–20:00",
          "shortLabel": "16-20"
        },
        "h20_24": {
          "label": "20:00–24:00",
          "shortLabel": "20-24"
        }
      }
    },
    "viewer_interests": {
      "title": "Minat Penonton",
      "subtitle": "Kategori konten terpopuler di kalangan penonton",
      "rows": {
        "gaming": {
          "label": "Permainan"
        },
        "technology": {
          "label": "Teknologi"
        },
        "entertainment": {
          "label": "Hiburan"
        },
        "animation": {
          "label": "Animasi"
        },
        "music": {
          "label": "Musik"
        },
        "education": {
          "label": "Edukasi"
        }
      }
    },
    "operating_systems": {
      "title": "Sistem Operasi",
      "subtitle": "Platform yang digunakan di seluruh sesi penonton",
      "rows": {
        "android": {
          "label": "Android"
        },
        "windows": {
          "label": "Jendela"
        },
        "ios": {
          "label": "iOS"
        },
        "macos": {
          "label": "macOS"
        },
        "linux": {
          "label": "Linux"
        },
        "os_other": {
          "label": "Lainnya"
        }
      }
    },
    "average_duration": {
      "title": "Rata-rata Durasi Menonton",
      "subtitle": "Distribusi panjang sesi penonton",
      "peakBadge": "Titik ideal: 5–10 mnt",
      "rows": {
        "under_1": {
          "label": "Di bawah 1 menit",
          "shortLabel": "<1m"
        },
        "1_3": {
          "label": "1–3 menit",
          "shortLabel": "1-3m"
        },
        "3_5": {
          "label": "3–5 menit",
          "shortLabel": "3-5m"
        },
        "5_10": {
          "label": "5–10 menit",
          "shortLabel": "5-10m"
        },
        "10_20": {
          "label": "10–20 menit",
          "shortLabel": "10-20m"
        },
        "over_20": {
          "label": "Lebih dari 20 menit",
          "shortLabel": ">20m"
        }
      }
    },
    "viewing_frequency": {
      "title": "Frekuensi Menonton",
      "subtitle": "Seberapa sering penonton kembali menonton",
      "rows": {
        "daily": {
          "label": "Harian"
        },
        "several_week": {
          "label": "Beberapa kali seminggu"
        },
        "weekly": {
          "label": "Mingguan"
        },
        "several_month": {
          "label": "Beberapa kali sebulan"
        },
        "rarely": {
          "label": "Jarang"
        }
      }
    },
    "content_discovery": {
      "title": "Penemuan Konten",
      "subtitle": "Cara penonton menemukan video individual",
      "rows": {
        "search_results": {
          "label": "Hasil Pencarian"
        },
        "recommendations": {
          "label": "Rekomendasi"
        },
        "home_feed": {
          "label": "Umpan Beranda"
        },
        "shared_links": {
          "label": "Tautan Dibagikan"
        },
        "disc_playlists": {
          "label": "Daftar Putar"
        },
        "channel_profile": {
          "label": "Profil Kanal"
        }
      }
    },
    "audience_engagement": {
      "title": "Keterlibatan Penonton",
      "subtitle": "Rincian tindakan interaksi penonton",
      "rows": {
        "likes": {
          "label": "Suka"
        },
        "comments": {
          "label": "Komentar"
        },
        "shares": {
          "label": "Bagikan"
        },
        "playlist_saves": {
          "label": "Simpanan Daftar Putar"
        },
        "other_interactions": {
          "label": "Interaksi Lainnya"
        }
      }
    },
    "location_type": {
      "title": "Jenis Lokasi Penonton",
      "subtitle": "Lingkungan geografis penonton",
      "rows": {
        "urban": {
          "label": "Perkotaan"
        },
        "suburban": {
          "label": "Pinggiran Kota"
        },
        "rural": {
          "label": "Pedesaan"
        }
      }
    },
    "audience_language": {
      "title": "Bahasa Penonton",
      "subtitle": "Bahasa utama yang diucapkan/dipilih (terlepas dari subtitel)",
      "rows": {
        "lang_en": {
          "label": "Inggris"
        },
        "lang_id": {
          "label": "Indonesia"
        },
        "lang_jp": {
          "label": "Jepang"
        },
        "lang_es": {
          "label": "Spanyol"
        },
        "lang_ko": {
          "label": "Korea"
        },
        "lang_pt": {
          "label": "Portugis"
        },
        "lang_cn": {
          "label": "Tionghoa"
        },
        "lang_th": {
          "label": "Thailand"
        },
        "lang_sa": {
          "label": "Arab"
        },
        "lang_other": {
          "label": "Lainnya"
        }
      }
    }
  },
  "peakActivityBadgeTemplate": "Puncak: {label} ({value})",
  "peakHourBadgeTemplate": "Puncak: {range}"
};

export const idUi = {
  onboardingInterests: {
    Anime: "Anime Musiman",
    Gaming: "Permainan & Esports",
    Music: "Musik & J-Pop",
    VTuber: "YouTuber Virtual",
    Tech: "Teknologi & Coding",
    Art: "Ilustrasi & Desain",
    Cosplay: "Cosplay & Acara",
    Tutorial: "Tips & Tutorial",
  },
  channelVideoFilters: {
    terbaru: "Terbaru",
    terpopuler: "Terpopuler",
    terlama: "Terlama",
    publik: "Publik",
    tidak_publik: "Pribadi",
  },
  badgeRarityLabels: {
    common: "Umum",
    rare: "Langka",
    epic: "Epik",
    legendary: "Legendaris",
    limited: "Terbatas",
  },
  profileMascotAvatars: {
    cheerful: "Tako Ceria",
    gamer: "Tako Gamer",
    music: "Tako Musik",
    artist: "Tako Seniman",
    idol: "Tako Idola",
    mecha: "Tako Mecha",
  },
  settingsFeedbackCategories: {
    other: "Umum",
    playback: "Pemutar & Danmaku",
    accessibility: "Subtitel & UI",
    bug: "Bug & Gangguan",
    feature: "Saran Fitur",
    safety: "Keamanan & Privasi",
  },
  postComposer: {
    vibes: {
      update: "Perbarui",
      sakuga: "Sakuga",
      musik: "Musik",
      diskusi: "Diskusi",
      bts: "Di Balik Layar",
    },
    templates: {
      rilis: {
        label: "Pengumuman Rilis",
        text: "Episode terbaru sudah rilis! Adegan mana yang paling bikin merinding? #rilisbaru #anime",
      },
      tanya: {
        label: "Tanya Penggemar",
        text: "Siapa yang dapat suara Anda untuk momen atau karakter terbaik minggu ini? Bagikan pendapat Anda di komentar! #anime",
      },
      sakuga: {
        label: "Sorotan Sakuga",
        text: "Bedah animasi frame demi frame dari adegan klimaks favorit kami. Detail gerakannya luar biasa! #sakuga",
      },
      bts: {
        label: "Di Balik Layar",
        text: "Intip proses produksi minggu ini sebelum masuk tahap render akhir! #behindthescenes",
      },
    },
  },
  preflightQa: {
    capability: {
      confirmed: "Terkonfirmasi",
      estimated: "Perkiraan",
      unsupported: "Tidak Didukung",
    },
    severity: {
      critical: "Kritis (Menghambat Publikasi)",
      warning: "Peringatan (Dapat Diabaikan)",
      informational: "Informatif",
    },
  },
  studioGalleryClips: {
    clip_spring_opener: "Pembuka Sinematik Horizontal KuroTube",
    clip_synth_session: "Sesi Audio Studio Synth & Langsung",
    clip_elephants_reel: "Reel Animasi Mecha & Render 3D",
    clip_sakura_concert: "Sorotan Festival Malam Kuro Matsuri",
    clip_glacier_expedition: "Dokumenter Laut & Kutub Arktik",
    clip_vertical_short: "Klip Shorts Vertikal KuroTube",
    clip_moon_tycho: "Timelapse Kawah Bulan Tycho HD",
    clip_fractal_cube: "Simulasi Shader Kubus Fraktal 60FPS",
    clip_ocean_splash: "Gerak Lambat Ombak Laut 120FPS",
    clip_short_cosplay: "Teaser Kostum Karakter KuroTube",
    clip_bbb_nest: "Cutscene Animasi Pagi Klasik",
    clip_kangaroo_wild: "Klip Satwa Liar & Alam Australia",
  },
  studioPostingPicks: {
    pick_1: "Festival Kuro Matsuri",
    pick_2: "Klip Animasi Studio",
    pick_3: "Sorotan Pendek Sakura",
  },
  studioShortsMode: {
    audioSakuraBeat: "Lo-Fi Gelombang Sakura",
    backdrops: {
      none: "Tanpa Latar",
      stage_sakura: "Panggung Festival",
      stage_glacier: "Gletser Nordik",
      stage_aurora: "Aurora Borealis",
    },
  },
  playerFeedbackIssues: {
    endless_buffering: "Buffering tanpa henti",
    playback_stuttering: "Pemutaran tersendat",
    page_hijacking: "Pembajakan halaman",
    progress_not_working: "Bilah progres tidak berfungsi",
    black_screen: "Layar hitam",
    av_out_of_sync: "Audio/video tidak sinkron",
    danmu_not_displayed: "Danmu tidak tampil",
    poor_quality: "Kualitas video buruk",
  },
  reportReasons: {
    spam: "Spam atau konten menyesatkan",
    copyright: "Pelanggaran hak cipta / unggah ulang",
    harassment: "Ujaran kebencian atau pelecehan",
    inappropriate: "Konten dewasa / kekerasan eksplisit",
    other: "Lainnya",
  },
  timelineReactions: {
    hype: "Semangat",
    funny: "Lucu",
    amazed: "Takjub",
    moved: "Tersentuh",
    love: "Suka",
    awesome: "Keren",
  },
  channelTabs: {
    beranda: "Beranda",
    video: "Video",
    short: "Shorts",
    live: "Langsung",
    playlist: "Daftar Putar",
    postingan: "Postingan",
  },
  downloadFilterTabs: {
    all: "Semua",
    anime: "Anime",
    original: "Orisinal",
    mv: "MV & Musik",
  },
  helpCenter: {
    quickTags: {
      Danmaku: "Danmaku",
      Subtitle: "Subtitel",
      "60FPS": "60FPS",
      Download: "Unduh",
      PiP: "PiP",
      Akun: "Akun",
    },
    categories: {
      Akun: "Akun & Profil",
      "Menonton video": "Pemutaran & 60FPS",
      "Mengunggah video": "Studio Kreator",
      Komentar: "Komentar & Danmaku",
      "Keamanan & privasi": "Keamanan & Privasi",
      "Masalah teknis": "Bug & Teknis",
      Lainnya: "Lainnya",
    },
    topicSettingsMap: {
      "Pemutaran Video": "Pengaturan Pemutaran",
      "Aksesibilitas & Tampilan": "Pengaturan Aksesibilitas",
      "Koleksi & Offline": "Pengaturan Unduhan",
      "Notifikasi & Ringkasan": "Pengaturan Notifikasi",
      "Keamanan & Privasi": "Keamanan & Privasi",
      "Anti-Pelecehan & Keselamatan": "Keamanan Komentar",
      "Manajemen Waktu & Kesejahteraan": "Kesejahteraan Digital",
      "Interaksi & Komunitas": "Pengaturan Interaksi",
      "Akun & Profil": "Pengaturan Akun",
      "Langganan & Feed": "Pengaturan Umpan",
      "Studio Kreator": "Buka Studio Kreator",
      KuroShorts: "Buka KuroShorts",
      "Bantuan Teknis": "Bantuan & Diagnostik",
    },
  },
  homeFeedTabs: {
    recommended: "Direkomendasikan",
    popular: "Terpopuler",
    latest: "Terbaru",
    following: "Mengikuti",
  },
  memoriesTimezones: {
    "Asia/Jakarta": "Jakarta (WIB)",
    "Asia/Makassar": "Makassar (WITA)",
    "Asia/Jayapura": "Jayapura (WIT)",
    "Asia/Singapore": "Singapura (SGT)",
    "Asia/Tokyo": "Tokyo (JST)",
    "America/Los_Angeles": "Los Angeles (PT)",
    "America/New_York": "Baru York (ET)",
    "Europe/London": "London (UK)",
    UTC: "UTC",
  },
  notificationFilters: {
    all: "Semua",
    comments: "Komentar",
    mentions: "Sebutan",
    subscriptions: "Mengikuti",
  },
  rewardsTabs: {
    overview: "Periksa-In",
    missions: "Misi",
    badges: "Lencana",
  },
  seriesWatchlistLabels: {
    watching: "Sedang Ditonton",
    plan_to_watch: "Rencana Tonton",
    completed: "Selesai",
    dropped: "Ditinggalkan",
  },
  settingsRootSections: {
    account: "Akun & Kesejahteraan",
    alerts: "Notifikasi & Pesan",
    preferences: "Preferensi & Pemutaran",
    support: "Dukungan & Kebijakan",
  },
  shopPage: {
    categories: {
      all: "Semua",
      mascot_outfit: "Pakaian",
      avatar_frame: "Bingkai",
      profile_theme: "Tema",
      danmaku_style: "Danmaku",
      sticker_pack: "Stiker",
      consumable: "Butir Utilitas",
    },
    sortOptions: {
      featured: "Unggulan",
      price_asc: "Harga Terendah",
      price_desc: "Harga Tertinggi",
      rarity: "Rarity Tertinggi",
    },
    mascotExpressions: {
      happy: "Bahagia",
      excited: "Bersemangat",
      angry: "Marah",
      sad: "Sedih",
      love: "Suka",
      winking: "Kedipan",
      surprised: "Terkejut",
      scared: "Takut",
      sleeping: "Mengantuk",
      "thumbs-up": "Bagus",
      costume: "Bawaan",
    },
    frameBackdrops: {
      void: "Gelap",
      ocean: "Samudra",
      sakura: "Sakura",
    },
  },
  shortsFeedbackIssues: {
    stutter: "Video tersendat / buffering",
    audioSync: "Audio tidak sinkron",
    blurry: "Kualitas video buram",
    subtitles: "Subtitel tidak cocok",
    buttons: "Tombol tidak merespons",
    layout: "Masalah tata letak layar",
  },
} as const;

export const idSeed = {
  notifications: {
    n1: {
      author: "Kagero Renderworks",
      title: "Kagero Renderworks",
      message: "Diunggah: Besar Buck Bunny 4K 60fps — Film Animasi Buka-Source Blender.",
      timeAgo: "16 jam lalu",
    },
    n2: {
      author: "Vektor Optik Lab",
      title: "Vektor Optik Lab",
      message: "Diunggah: Tes Gerak Cepat 240 FPS & Benchmark 120 FPS Asli.",
      timeAgo: "5 jam lalu",
    },
    n3: {
      author: "Untuk Anda",
      title: "Untuk Anda",
      message: "Selang Waktu Aurora Borealis — Langit Hijau Cahaya Utara 1080p",
      timeAgo: "35 mnt lalu",
    },
    n4: {
      author: "Untuk Anda",
      title: "Untuk Anda",
      message: "Hyperbubble — Synthesizer untuk Natal [MV Resmi HD]",
      timeAgo: "7 jam lalu",
    },
    n5: {
      author: "Anda menerima 6 suka",
      title: "Anda menerima 6 suka",
        message: "\"Detail animasi 60 FPS sangat tajam!\" di Besar Buck Bunny 4K",
      timeAgo: "2 jam lalu",
    },
    n6: {
      author: "KuroTube Sistem",
      title: "KuroTube Perbarui v1.1.7",
      message: "Katalog video 4K & 240 FPS dan dukungan multi-jendela kini aktif!",
      timeAgo: "4 jam lalu",
    },
    n7: {
      author: "Nadia Kirana",
      title: "Nadia Kirana",
      message: "Membalas komentar Anda: \"Setuju banget, adegan hutan musim semi-nya memukau!\"",
      timeAgo: "1 hari lalu",
    },
    n8: {
      author: "Bagas Prakoso",
      title: "Bagas Prakoso",
      message: "Menyebut Anda dalam komentar: \"@takokuro lihat demo 240 FPS ini\"",
      timeAgo: "2 hari lalu",
    },
    welcome: {
      senderName: "KuroTube Sistem",
      title: "Selamat Datang di KuroTube!",
      message: "Akun kreator Anda sudah siap. Jelajahi fitur profil, analitik, dan unggah karya terbaik Anda.",
    },
  },
  simulatedNotifications: {
    justNow: "Baru saja",
    uploadSintel: "Diunggah: Review Film Buka Film Sintel 1080p Blender!",
    mentionFractal: "Menyebut Anda dalam komentar: \"@takokuro lihat fraktal 4K 50fps baru ini!\"",
    premiereWildlife: "Memulai Tayang perdana 4K 60FPS: Dokumenter Satwa Liar Dunia",
    likedSynth: "Menyukai komentar Anda: \"Suara synth analog Hyperbubble luar biasa\"",
  },
  relativeTime: {
    justNow: "Baru saja",
    yesterday: "Kemarin",
    lastWeek: "Minggu lalu",
    lastMonth: "Bulan lalu",
    today: "Hari Ini",
    secondsAgo: "{count} dtk lalu",
    minutesAgo: "{count} mnt lalu",
    hoursAgo: "{count} jam lalu",
    daysAgo: "{count} hari lalu",
    weeksAgo: "{count} minggu lalu",
    monthsAgo: "{count} bulan lalu",
    yearsAgo: "{count} tahun lalu",
  },
  notificationDigest: {
    forYou: "Untuk Anda",
    receivedLikes: "Anda menerima {count} suka",
    dailyDigest: "Ringkasan Harian",
    weeklyDigest: "Ringkasan Mingguan",
    digestSummary: "Ringkasan Digest",
    digestSuffix: "Ringkasan",
    digestCount: "{cadence} Ringkasan: {count} pembaruan",
    updatesFromChannels: "{count} pembaruan dari {channels} kanal ({cadence}).",
    noNewUpdates: "Tidak ada pembaruan baru untuk ringkasan {cadence} ({period}).",
    uploadedPrefix: "Diunggah: ",
    mentionedPrefix: "Menyebut Anda dalam komentar: ",
    repliedPrefix: "Membalas komentar Anda: ",
    likedPrefix: "Menyukai komentar Anda: ",
    premierePrefix: "Memulai Tayang perdana 4K 60FPS: ",
    summaryUpdates: "Anda memiliki {count} pembaruan dalam ringkasan ini.",
  },
  eqPresets: {
    flat: "Datar",
    anime_ost: "Anime OST",
    anime_vocals: "Vokal Anime",
    voice: "Penguat Suara",
    bass_boost: "Penguat Bass",
    concert: "Konser",
    night: "Mode Malam",
  },
  shortcutActions: {
    play_pause: "Putar / Jeda",
    seek_back: "Mundur",
    seek_forward: "Maju",
    mute: "Bisukan Audio",
    fullscreen: "Layar Penuh",
    theater: "Mode Teater",
    captions: "Teks / Subtitel",
    danmaku: "Alihkan Danmaku",
    pip: "Gambar-dalam-Gambar",
    volume_up: "Naikkan Volume",
    volume_down: "Turunkan Volume",
    help: "Pintasan Keyboard",
  },
  helpCategories: {
    Semua: "Semua",
    "Aksesibilitas & Tampilan": "Aksesibilitas & Tampilan",
    "Akun & Profil": "Akun & Profil",
    "Anti-Pelecehan & Keselamatan": "Anti-Pelecehan & Keselamatan",
    "Bantuan Teknis": "Dukungan Teknis",
    "Interaksi & Komunitas": "Interaksi & Komunitas",
    "Keamanan & Privasi": "Keamanan & Privasi",
    Klip: "Klip",
    "Klip, Catatan & X-Ray": "Klip, Catatan & X-Ray",
    "Koleksi & Offline": "Perpustakaan & Luring",
    KuroShorts: "KuroShorts",
    "Langganan & Feed": "Langganan & Umpan",
    "Manajemen Waktu & Kesejahteraan": "Manajemen Waktu & Kesejahteraan",
    "Memulai & Navigasi": "Memulai & Navigasi",
    "Mode Belajar": "Mode Belajar",
    "Mode Belajar, Seri & Circle": "Mode Belajar, Serial & Lingkaran",
    "My KuroCoin & Monetisasi": "KuroCoin Saya & Monetisasi",
    "Notifikasi & Ringkasan": "Notifikasi & Ringkasan",
    "Pemutaran Video": "Pemutaran Video",
    "Pencarian & Personalisasi": "Pencarian & Personalisasi",
    "Studio Kreator": "Studio Kreator",
  },
  seedUsers: {
    adminBio: "Administrator Platform KuroTube resmi. Mengawasi keamanan dan stabilitas komunitas.",
    creatorBio: "Kanal Kreator KuroTube resmi. Merilis konten berkualitas setiap Sabtu!",
    modBio: "Moderator komunitas KuroTube.",
    viewerBio: "Penggemar anime garis keras & penonton setia KuroTube.",
  },
  demoSeed: {
    deletingProgress: "Menghapus dokumen demo di {collection}...",
    deletingMediaProgress: "Membersihkan berkas media di Storage /demo/...",
    deletingDone: "Selesai! Menghapus {deletedDocs} dokumen dan {deletedFiles} berkas /demo/.",
    chapterIntro: "Pembuka & Intro",
    chapterMain: "Adegan Utama",
    chapterOutro: "Ringkasan & Outro",
    danmakuSmooth: "Siaran {quality} asli • {fps} FPS sangat halus!",
    danmakuSync: "Audio dan visual tersinkron sempurna!",
    pinnedComment: "Siaran berlisensi terbuka resmi {quality} ({fps} FPS) — langsung diputar dengan lancar!",
    demoGenerationAborted: "Pembuatan data demo dibatalkan.",
    preparingUsers: "Menyiapkan akun penonton demo {index}/{total}: {name}",
    preparingChannels: "Menyiapkan kanal demo {index}/{total}: {name}",
    preparingVideos: "Menyiapkan video {index}/{total}: {title}...",
    preparingShorts: "Menyiapkan Pendek {index}/{total}: {title}...",
    preparingBanners: "Menyiapkan banner unggulan & daftar putar demo...",
    fillDone: "Selesai! {videos} video buka-source 16:9 & {shorts} Shorts siap ditonton.",
    playlistTitle: "Koleksi Video Bebas Hak Cipta: 4K 60fps, 240fps & Animasi",
    playlistDesc: "Daftar putar kurasi film Blender 4K buka-source, benchmark gerak 240 FPS, MV CC-BY, dan eksplorasi alam.",
    banners: {
      b1Title: "Besar Buck Bunny 4K 60fps — Film Terbuka CC-BY",
      b1Subtitle: "Tonton animasi 3D Blender Foundation dalam Ultra HD 4K 60 FPS atau 360p hemat data.",
      b2Title: "Zona Musik: MV Synth Hyperbubble & Pertunjukan CC-BY",
      b2Subtitle: "Nikmati video musik synthesizer analog Creative Commons resmi dengan audio yang jernih.",
      b3Title: "Lab Gerak 240 FPS & Pemandangan Dunia 4K",
      b3Subtitle: "Uji pemutar dengan siaran 240 FPS asli, fraktal 4K 50 FPS, dan Aurora Borealis Penuh HD.",
    },
  },
  demoVtt: {
    welcome: "Selamat Datang di KuroTube: {title}",
    opening: "Urutan pembuka yang menampilkan pembingkaian visual yang tajam dan audio yang seimbang.",
    mainScene: "Menampilkan adegan utama yang tersinkron akurat dengan pemutaran.",
    motionClarity: "Perhatikan kejernihan gerak, gradasi warna, dan transisi adegan yang halus.",
    adaptivePlayback: "Pemutaran adaptif menjaga subtitel tetap selaras dengan setiap stempel waktu.",
    switchTracks: "Beralih antara trek Demo atau terjemahan AI kapan saja dari menu subtitel.",
    closing: "Mendekati segmen penutup dan sorotan ringkasan.",
    thanks: "Terima kasih telah menonton {title} di KuroTube.",
  },
  stage11Seed: {
    serAzureSynopsis: "Ekspedisi penjelajah samudra cyberpunk melalui reruntuhan menara tenggelam untuk memulihkan fragmen memori dunia yang hilang.",
    serSakuraSynopsis: "Serial anime musikal tentang duo produser synth elektronik yang memadukan melodi tradisional dengan beat modern.",
    ssnAzure1Synopsis: "Awal penurunan ke zona abyssal pertama.",
    ssnAzure2Synopsis: "Konfrontasi di inti menara pada kedalaman 8.000 meter.",
    epAz101Title: "Gerbang Samudra Biru",
    epAz101Synopsis: "Kuro membuka segel menara samudra pertama dan menemukan sinyal vokal misterius.",
    epAz102Title: "Gema di Koridor Kaca",
    epAz102Synopsis: "Pertemuan pertama dengan penjaga koridor bawah air.",
    epAz201Title: "Kebangkitan Reaktor Neon",
    epAz201Synopsis: "Memasuki musim kedua dengan sistem navigasi baru dan tantangan kembar.",
    epSk101Title: "Nada Pertama di Shibuya",
    epSk101Synopsis: "Pertunjukan panggung atap debut saat senja.",
    relAzEp3Title: "Simfoni Arus Dalam",
    relSkEp2Title: "Resonansi Malam Musim Semi",
    relAzEp4Title: "Cahaya di Ujung Parit",
    reqJaNote: "Subtitel Jepang lengkap dibutuhkan dengan pengaturan waktu dialog pembuka.",
    reqIdNote: "Dubbing sulih suara Indonesia untuk narasi lore episode 2.",
    ievDecisionTitle: "Persimpangan Menara Azure",
    ievDecisionPrompt: "Pilih rute penyelaman untuk adegan berikutnya:",
    ievChoiceKoridor: "Masuk Koridor Kaca (0:14)",
    ievChoiceReaktor: "Menyelam ke Reaktor Neon (0:02)",
    ievQuizTitle: "Kuis Lore Samudra",
    ievQuizPrompt: "Apa sumber energi utama di dalam Menara Azure Dalam?",
    ievQuizExplanation: "Inti Resonansi Biru menjaga stabilitas tekanan laut dalam.",
    ievQuizChoiceA: "Inti Resonansi Biru",
    ievQuizChoiceB: "Kristal Vulkanik Merah",
    ievQuizChoiceC: "Turbin Awan Selatan",
  },
  communityDemoPosts: [
    {
      id: "demo_c1",
      text: "Di balik layar Episode 02 \"Starlight Journey\": pewarnaan langit senja dan pencahayaan kilau neon kini telah masuk compositing akhir. Terima kasih atas kesabaran kalian semua!",
      createdAt: "2 jam lalu",
      likes: 428,
      commentsCount: 36,
      imageUrl: "./sampul/demo_vid_01.jpg",
      sampleReplies: [
        {
          id: "r1",
          author: "Renji Animation",
          text: "Gradasi pencahayaannya terlihat begitu hidup! Tidak sabar menunggu rilisnya.",
          time: "1 jam lalu",
        },
        {
          id: "r2",
          author: "Mika_Ch",
          text: "Apakah akan ada bedah di balik layar dari tim compositing juga?",
          time: "42 mnt lalu",
        },
      ],
    },
    {
      id: "demo_c2",
      text: "Bantu kami memilih spesial akhir bulan di KuroTube! Opsi pemenang akan langsung masuk produksi bersama tim studio minggu depan.",
      createdAt: "1 hari lalu",
      likes: 612,
      commentsCount: 84,
      pollOptions: [
        { id: "opt1", label: "Cyber Sakura — MV Remix Akustik", votes: 540 },
        { id: "opt2", label: "Tanya Jawab Langsung Bersama Tim Animasi", votes: 315 },
        { id: "opt3", label: "Bedah Rigging Karakter 3D", votes: 185 },
      ],
      sampleReplies: [
        {
          id: "r3",
          author: "KaitoBeats",
          text: "Memilih MV Remix Akustik! Sudah memutar yang asli berulang-ulang.",
          time: "18 jam lalu",
        },
      ],
    },
    {
      id: "demo_c3",
      text: "Arsip skor latar dan tema pembuka untuk \"Neo Tokyo Dream\" kini tersedia dalam kualitas audio master langsung di dalam daftar putar kanal.",
      createdAt: "4 hari lalu",
      likes: 319,
      commentsCount: 27,
      imageUrl: "./sampul/demo_vid_08.jpg",
      sampleReplies: [
        {
          id: "r4",
          author: "SoraSynth",
          text: "Mastering bass dan pad ambient terdengar sangat jernih di headphone.",
          time: "3 hari lalu",
        },
      ],
    },
    {
      id: "demo_c4",
      text: "Melewati 1.000 pengikut bersama komunitas! Setiap komentar, masukan, dan dukungan memicu komitmen kami pada kualitas animasi independen.",
      createdAt: "1 minggu lalu",
      likes: 894,
      commentsCount: 112,
      sampleReplies: [
        {
          id: "r5",
          author: "Hana_Art",
          text: "Selamat atas pencapaiannya! Terus berkarya untuk komunitas animasi.",
          time: "5 hari lalu",
        },
      ],
    },
    {
      id: "demo_c5",
      text: "Kami menyiapkan dukungan subtitel multi-bahasa baru untuk arsip episode klasik kami. Tulis permintaan bahasa atau perbaikan glosarium apa pun yang ingin ditambahkan di bawah.",
      createdAt: "2 minggu lalu",
      likes: 245,
      commentsCount: 63,
      imageUrl: "./sampul/demo_vid_09.jpg",
      sampleReplies: [
        {
          id: "r6",
          author: "Natsume_Sub",
          text: "Subtitel dua baris Indonesia dan Jepang akan sangat membantu untuk belajar!",
          time: "1 minggu lalu",
        },
      ],
    },
  ],
  calendar: {
    daysEn: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    daysShortEn: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Duduk"],
    monthsEn: [
      "January",
      "February",
      "March",
      "April",
      "Dapat",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ],
  },
  takoCompanion: {
    petQuotesEn: [
      "Ehehehe~ geli! (⁄ ⁄•⁄ω⁄•⁄ ⁄)",
      "Kuro sayang kamu! ♡ ( ˶ˆᗜˆ˵ ) ♡",
      "Terima kasih sudah mengelusku! ( ˶ˆᗜˆ˵ )ﾉ",
    ],
    moodNamesEn: {
      happy: "Senang! (≧▽≦)♡",
      sad: "Sedih... (╥﹏╥)",
      scared: "Kaget! (⊙д⊙)",
      angry: "Berapi-api! (ง •̀_•́)ง",
      jealous: "Cemburu! (¬_¬')",
      love: "Penuh cinta! ᥫ᭡(˶ᵔ ᵕ ᵔ˶)",
      excited: "Super semangat! ヽ(>∀<☆)ノ",
      winking: "Mengedip! (｡•̀ᴗ-)✧",
      thinking: "Memikirkan anime... (￣ω￣;)",
      "thumbs-up": "Keren! (๑˃ᴗ˂)ﻭ",
    },
  },
  studioShorts: {
    effectLabelsEn: ["Tidak Efek", "Kuro HUD", "Sakura Frame", "Studio Vignette"],
  },
  videos: idVideos,
  legal: idLegal,
  zones: idZones,
  settingsSchema: idSettingsSchema,
  helpTopics: idHelpTopics,
  catalogs: idCatalogs,
  services: idServices,
  analytics: idAnalytics,
  ui: idUi,
} as const;

export const idDynamic: Record<string, string> = {
  welcomeUser: "Selamat Datang, {username}",
  videosAvailable: "{count} video tersedia",
  downloadedFile: "Mengunduh {fileName}",
  externalLinkWarning: "Anda meninggalkan {brand} menuju situs pihak ketiga. Pastikan Anda mempercayai domain ini sebelum memasukkan informasi pribadi atau kata sandi.",
  channelNoVideosInCategory: "Tidak ada video ditemukan dalam \"{category}\".",
  memoriesWatchedYearsAgoOne: "{channelName} • Ditonton {yearsAgo} tahun lalu",
  memoriesWatchedYearsAgoOther: "{channelName} • Ditonton {yearsAgo} tahun lalu",
  memoriesYearsAgoGroupOne: "{yearsAgo} Tahun Lalu ({year})",
  memoriesYearsAgoGroupOther: "{yearsAgo} Tahun Lalu ({year})",
  memoriesYearsAgoHeaderOne: "{yearsAgo} Tahun Lalu • {year}",
  memoriesYearsAgoHeaderOther: "{yearsAgo} Tahun Lalu • {year}",
  memoriesItemCountOne: "{count} kenangan",
  memoriesItemCountOther: "{count} kenangan",
  wantTo: "Ingin {resolvedAction}?",
  stepOf3AccountPersonalization: "Langkah {step} dari 3: Personalisasi Akun",
  copiedToClipboard: "{label} disalin ke clipboard",
  views: "{formattedViews} tayangan",
  followers: "{formattedSubs} pengikut",
  posts: "{channelTitle} Postingan",
  postsBy: "Postingan oleh {channelTitle}",
  voted: "Memilih: {label}",
  inviteCodeCopied: "Kode undangan {inviteCode} disalin!",
  approved: "{displayName} disetujui.",
  roleChangedTo: "Peran diubah menjadi {nextRole}.",
  feedUrlCopied: "URL umpan {format} disalin",
  xmlFileDownloaded: "Berkas XML {format} diunduh",
  subscribeRssOrAtomFor: "Berlangganan RSS atau Atom untuk {targetTitle}",
  rssAtomFeed: "Umpan RSS & Atom {targetTitle}",
  totalPublicItems: "Total butir publik: {totalItems}",
  xmlPreview: "Pratinjau XML ({format})",
  downloadXml: "Unduh .{format}.xml",
  opmlImportFollowedDuplicateFailed: "Impor OPML: +{subscribedCount} diikuti, {duplicateCount} duplikat, {failedCount} gagal",
  xxeAntiSsrfValidationActiveMax: "Validasi XXE & anti-SSRF aktif • Maks {value1} outline per impor",
  extraOutlinesExceededTheLimitAnd: "{truncatedCount} outline tambahan melampaui batas {maxLimit} dan dilewati.",
  confirmImportChannels: "Konfirmasi Impor ({readyCount} Kanal)",
  importResultSucceededDuplicateFailed: "Hasil Impor: {subscribedCount} berhasil • {duplicateCount} duplikat • {failedCount} gagal",
  retryFailedItems: "Coba Lagi {retryableFailedItemsCount} Butir Gagal",
  guides: "{helpTopicsCount} Panduan",
  searchFromHelpGuidesEG: "Cari dari {helpTopicsCount} panduan bantuan (mis. 4K, subtitel, akun, unduhan)...",
  tryChangingYourSearchKeywordOr: "Coba ubah kata kunci pencarian Anda atau pilih kategori lain dari {helpTopicsCount} topik yang tersedia.",
  showAll: "Tampilkan Semua ({helpTopicsCount})",
  steps: "{stepsCount} langkah",
  loadMoreRemaining: "Muat Lainnya ({visibleCount} tersisa)",
  kidsProfileCreated: "Profil anak \"{kidsName}\" dibuat!",
  uploading: "Mengunggah {bannerProgress}%",
  links: "{linksCount} tautan",
  swappedWith: "Menukar \"{keyName}\" dengan \"{conflictLabel}\".",
  shortcutUpdatedTo: "Pintasan diperbarui menjadi \"{keyName}\"",
  lowContrast1451: "Kontras rendah ({contrast}:1 < 4,5:1 WCAG AA).",
  securityScore100: "Skor Keamanan: {score}/100",
  activeSessions: "Sesi Aktif ({sessionsCount})",
  youCanChangeYourNicknameAgain: "Anda dapat mengubah nama panggilan lagi dalam {cooldownDaysLeft} hari.",
  cooldownNoteD: "Catatan cooldown: {cooldownDaysLeft}h",
  saveDateOfBirthAs: "Simpan tanggal lahir sebagai \"{value1}\"?",
  avgMinDaily: "Rata-rata {avgMinutes} mnt harian",
  everyMin: "Setiap {breakIntervalMinutes} mnt",
  getAllYourNotificationsAsA: "Dapatkan semua notifikasi Anda sebagai ringkasan harian pada {value1}. Ketuk untuk menyesuaikan waktu pengiriman.",
  silenceNotificationsDuringTapToCustomize: "Bisukan notifikasi selama {value1} – {value2}. Ketuk untuk menyesuaikan waktu.",
  currentBrowserPermission: "Izin Browser Saat Ini: {notifPerm}",
  browserNotificationPermission: "Izin notifikasi browser: {res}",
  cleared: "Dibersihkan {value1}",
  thisClearsTemporaryThumbnailsSearchCache: "Ini membersihkan sampul sementara, cache pencarian, dan cache runtime (~{value1}). Unduhan luring tersimpan dan login akun Anda tetap utuh.",
  effectiveCapP: "Batas efektif: {effectiveRes}p",
  removeDownloadedVideoSFromThis: "Hapus {count} video yang diunduh ({value2}) dari perangkat ini? Bookmark daring dan daftar putar tetap utuh.",
  feedbackReceivedRefThankYouFor: "Masukan diterima (Ref: {feedbackSubmittedRef}). Terima kasih telah membantu meningkatkan KuroTube!",
  updated: "Diperbarui {name}",
  muted: "{authorName} dibisukan.",
  blocked: "{authorName} diblokir.",
  postIn: "Postingan di {circleName}",
  imageAttachments9: "Lampiran Gambar ({totalImages}/9)",
  pollOptions5: "Opsi Poll ({pollOptionsCount}/5)",
  option: "Opsi {value1}",
  attachScene: "Lampirkan adegan {value1}",
  scene: "Adegan {value1}",
  startAt: "Mulai pada {formattedTs}",
  experimentStatusUpdated: "Status eksperimen diperbarui ({action}).",
  passedWithNoCriticalIssuesWarning: "Lulus tanpa masalah kritis ({warning} peringatan)",
  aspectResolutionContrastHeuristicsOverlapCps: "Heuristik aspek/resolusi/kontras + tumpang tindih & batas {subtitleMaxCpsWarn} CPS",
  contributionApprovedAddedAsAnOfficial: "Kontribusi \"{label}\" disetujui & ditambahkan sebagai trek resmi! (+50 EXP untuk {contributorName})",
  xRayCardApprovedPublished: "Kartu X-Ray \"{title}\" disetujui & diterbitkan.",
  editDetails: "Edit detail {title}",
  play: "Putar {title}",
  searchLanguagesEnglishIndonesian: "Cari {WORLD_LANGUAGESCount}+ bahasa (Inggris, Indonesia, 日本語, العربية...)",
  close: "Tutup {title}",
  videos: "{value1} video",
  originalVideoLanguageLanguages: "Bahasa Video Asli ({WORLD_LANGUAGESCount}+ Bahasa)",
  lyrics: "Lirik ({value1})",
  dubbing: "{value1} Dubbing",
  version: "{value1} Versi",
  supports1UpToGlobalLanguages: "Mendukung >1 hingga {WORLD_LANGUAGESCount}+ bahasa global",
  lyrics_2: "Lirik ({lyricsCount})",
  languages: "{WORLD_LANGUAGESCount}+ bahasa",
  captionValidationCuesMaxChSec: "Validasi Teks: {cuesCount} cue • Maks {maxCps} karakter/dtk",
  orAutoGenerateAiSubtitlesIn: "Atau buat otomatis Subtitel AI dalam salah satu dari {WORLD_LANGUAGESCount}+ bahasa:",
  generateAiSubtitles: "Buat Subtitel AI ({value1})",
  lines: "{linesCount} baris",
  previewS: "Pratinjau @ {value1} dtk",
  tipUploadRepeatedlyToAddUp: "Tip: Unggah berulang kali untuk menambahkan hingga {WORLD_LANGUAGESCount}+ bahasa, atau pilih beberapa berkas sekaligus (sufiks seperti ",
  tipAddVideoVersionsInUp: "Tip: Tambahkan versi video dalam hingga {WORLD_LANGUAGESCount}+ bahasa atau unggah beberapa berkas sekaligus.",
  attachedTracks: "Trek Terlampir ({tracksCount})",
  deleteTrack: "Hapus trek {label}",
  uploadThumbnailsForUpToViewer: "Unggah sampul untuk hingga {WORLD_LANGUAGESCount}+ bahasa penonton (Opsional)",
  uploadYourOwnCustomThumbnailImages: "Unggah gambar sampul kustom Anda sendiri per bahasa (hingga {WORLD_LANGUAGESCount}+ bahasa global). Sampul di umpan & pemutar otomatis menyesuaikan bahasa aplikasi atau perangkat penonton.",
  addLanguageThumbnailAttached: "Tambah Sampul Bahasa ({entriesCount} terlampir)",
  replaceThumbnailImage: "Ganti Gambar Sampul ({selectedLang})",
  thumbnailTranslations: "Terjemahan Sampul ({entriesCount})",
  replaceImage: "Ganti gambar {langCode}",
  deleteThumbnailTranslation: "Hapus terjemahan sampul {langCode}",
  noActiveWebhookIsSubscribedTo: "Tidak ada webhook aktif yang berlangganan {eventType}.",
  webhookSDelivered: "{delivered} webhook terkirim.",
  uploading_2: "Mengunggah {value1}%...",
  isLiveNow: "{hostName} sedang langsung sekarang!",
  visibilityUpdatedForVideos: "Visibilitas diperbarui untuk {selectedIdsCount} video",
  zoneUpdatedForVideos: "Zona diperbarui untuk {selectedIdsCount} video",
  videosDeleted: "{selectedIdsCount} video dihapus",
  select: "Pilih {title}",
  deleteText: "Hapus {title}",
  commentsOnYourVideos: "Komentar di Video Anda ({commentsCount})",
  danmakuOnYourVideos: "Danmaku di Video Anda ({danmakuListCount})",
  yourPlaylists: "Daftar putar Anda ({playlistsCount})",
  deletePlaylist: "Hapus daftar putar {title}",
  communityPosts: "Postingan Komunitas ({postsCount})",
  seriesCreated: "Serial \"{title}\" dibuat!",
  seasonAdded: "Musim {nextNum} ditambahkan!",
  seasonTitle: "Judul Musim {value1}",
  remixFrom: "Remix dari {value1}{title}{value3}",
  audioSpeedX: "Audio: {selectedAudioTitle} ({artist}) • Kecepatan {speedMultiplier}x",
  remixOf: "Remix dari {title}",
  shortsDurationSeconds15To180: "Durasi Shorts {durationLimitSec} detik (15 hingga 180 detik)",
  uploadIsReadyToEditDetails: "Unggahan \"{title}\" siap untuk edit detail",
  uploadSPausedTapResumeTo: "{interruptedCount} unggahan dijeda. Ketuk Lanjutkan untuk melanjutkan potongan tersimpan.",
  languageThumbnailReadyToSave: "Sampul bahasa ({langCode}) siap disimpan",
  languageThumbnailsReadyToSave: "{addedCount} sampul bahasa siap disimpan",
  thumbnailTranslationRemoved: "Terjemahan sampul ({langCode}) dihapus",
  playlistCreated: "Daftar putar \"{title}\" dibuat",
  trackAdded: "Trek {type} \"{label}\" ditambahkan",
  lyricsTrackSaved: "Trek lirik \"{label}\" disimpan!",
  audioDescription: "Deskripsi Audio {langDisplay}",
  signLanguage: "Bahasa Isyarat {langDisplay}",
  multiLanguageTracksAdded: "{createdListCount} trek {type} multi-bahasa ditambahkan",
  aiSubtitlesGenerated: "Subtitel AI ({label}) dibuat",
  more: "{value1} (+{value2} lagi)",
  tags: "Tag ({parsedTagCount})",
  mentioning: "Menyebut {value1}",
  sponsoredBy: "Disponsori oleh {paidPromotionBrand}",
  multiLanguage: "Multi-bahasa ({WORLD_LANGUAGESCount}+)",
  subtitles: "{subtitleTracksListCount} subtitel ({value2})",
  tracks: "{audioTracksListCount} trek ({value2})",
  videos_2: "{videoTracksListCount} video ({value2})",
  languages_2: "{localizedLangCodesCount} bahasa ({value2})",
  chapters: "{chaptersCount} bab • {title}",
  cardsEndScreens: "{videoCardsCount} kartu • {endScreensCount} layar akhir",
  criticalIssuesBlockingPublish: "{criticalCount} masalah kritis menghalangi publikasi",
  warnings: "{warningCount} peringatan {value2}",
  cardPublishedToXRay: "Kartu \"{title}\" diterbitkan ke X-Ray!",
  endSecondsMaxS: "Akhir (detik, maks {value1} dtk)",
  activeChapters: "Bab Aktif ({mergedChaptersCount})",
  communitySuggestions: "Saran Komunitas ({pendingOrOtherCount})",
  playlistCreatedVideoSaved: "Daftar putar \"{title}\" dibuat & video disimpan!",
  scanWithAPhoneCameraTo: "Pindai dengan kamera ponsel untuk membuka video langsung{value1}.",
  sendReaction: "Kirim reaksi {label}",
  capacityParticipantsMinToTalk: "Kapasitas {previewCount}/{VOICE_ROOM_MAX_PEERS} peserta (min {VOICE_ROOM_MIN_PEERS} untuk berbicara)",
  microphone: "Mikrofon {value1}",
  waitingForOtherParticipantsToJoin: "Menunggu peserta lain bergabung (min {VOICE_ROOM_MIN_PEERS} peserta untuk panggilan aktif).",
  doneDemoVideosShortsCreated: "Selesai! {createdVideos} video demo & {createdShorts} Shorts dibuat.",
  demoDocsFilesDeleted: "{deletedDocs} dokumen demo & {deletedFiles} berkas dihapus.",
  feedbackStatusUpdatedTo: "Status masukan diperbarui menjadi \"{nextStatus}\".",
  videoPublished: "Video \"{title}\" diterbitkan!",
  olderDemoVideosDetectedPress: "{demoStatus} video demo lama terdeteksi. Tekan ",
  filterShopItems: "Filter {gShopItemsCount} butir toko...",
  unfollowed: "Berhenti mengikuti {channelTitleText}",
  following: "Mengikuti {channelTitleText}",
  playing: "Memutar: {title}",
  playingShort: "Memutar Pendek: {title}",
  videoDownloadedPToOfflineLibrary: "Video diunduh ({effectivePx}p) ke perpustakaan Luring!",
  membersOwner: "{membersCount} anggota • #{topicTag} • Pemilik: {ownerName}",
  shareAPostIn: "Bagikan postingan di {name}...",
  writeAMessageSlowModeS: "Tulis pesan (mode lambat {slowModeSec} dtk)...",
  roomCreated: "Ruang #{name} dibuat!",
  circleCreated: "Lingkaran \"{name}\" dibuat!",
  membersPosts: "{membersCount} anggota • {postsCount} postingan • #{topicTag}",
  likeClip: "Sukai klip {title}",
  shareClip: "Bagikan klip {title}",
  deleteClip: "Hapus klip {title}",
  removedFromOfflineStorage: "\"{title}\" dihapus dari penyimpanan luring",
  playingAllOfflineVideosVideos: "Memutar semua video luring ({filteredVideosCount} video)",
  offlineSuggestionsMatchingYourQualityPreference: "Saran luring yang sesuai preferensi kualitas Anda ({effectiveDownloadPx}p)",
  allOfflineVideosWillBeRemoved: "Semua {videosCount} video luring ({totalUsedFormatted}) akan dihapus dari penyimpanan lokal di perangkat ini.",
  noTopicsMatchedTryAnotherKeyword: "Tidak ada topik yang cocok dengan \"{searchQuery}\". Coba kata kunci lain, jelajahi semua panduan, atau gunakan formulir kontak di bawah.",
  browseAllTopics: "Jelajahi Semua Topik ({helpTopicsCount})",
  browseAllKurotubeHelpGuides: "Jelajahi Semua {helpTopicsCount} Panduan Bantuan KuroTube",
  exploreFullscreenDirectoryWithCategoryFilters: "Jelajahi direktori layar penuh dengan {helpCategoriesCount} filter kategori dan pencarian instan",
  reportSavedRefThankYou: "Laporan disimpan (Ref: {submittedTicketRef}). Terima kasih!",
  guideSteps: "{stepsCount} langkah panduan",
  step: "Langkah {step}: {title}",
  relatedTopicsIn: "Topik Terkait di {value1}",
  noNonDemoActivityHistoryYet: "Belum ada riwayat aktivitas non-demo di {year}. Tonton video unggahan asli, buat klip, atau simpan catatan untuk mengisi KuroWrapped Anda secara otomatis.",
  versionUpdated: "Versi {value1} · Diperbarui {value2}",
  memoriesFromPastYearS: "{totalItems} kenangan dari {groupsCount} tahun lalu",
  noMemoriesForYet: "Belum ada kenangan untuk {monthDayLabel}",
  noMemoriesInThisCategoryFor: "Tidak ada kenangan dalam kategori ini untuk {monthDayLabel}.",
  memoryCardPreview: "Pratinjau Kartu Kenangan {year}",
  blocked_2: "{name} diblokir.",
  notificationsFromMuted: "Notifikasi dari \"{author}\" dibisukan",
  channelRuleForUpdated: "Aturan kanal untuk {author} diperbarui.",
  noNotificationsFoundFor: "Tidak ada notifikasi ditemukan untuk \"{searchKeyword}\".",
  muteNotifications: "Bisukan notifikasi {author}",
  hiddenVideos: "Video Tersembunyi ({vaultVideoIdsCount})",
  hiddenPlaylists: "Daftar putar Tersembunyi ({vaultPlaylistIdsCount})",
  backTo: "Kembali ke {backLabel}",
  duetFrom: "Duet dari {originalChannelName}",
  comments: "Komentar ({commentsCount})",
  maximumSourceResolution: "Resolusi sumber maksimum ({sourceWidth}×{sourceHeight})",
  selectVideoFor: "Pilih video untuk {label}",
  pause: "Jeda {label}",
  unmute: "Bunyikan {label}",
  speed: "Kecepatan {label}",
  mascotAnimation: "Animasi Maskot {value1}",
  expressionSelected: "Ekspresi dipilih: {expr}",
  postsDiscussingThisTopic: "{postsCount} postingan membahas topik ini",
  noPostsYetFor: "Belum ada postingan untuk #{cleanTag}",
  beTheFirstToStartA: "Jadilah yang pertama memulai diskusi dengan #{cleanTag}.",
  limitM: "Batas {dailyLimitMinutes} mnt",
  dailyLimitOfMinutesReachedToday: "Batas harian {dailyLimitMinutes} menit tercapai hari ini. Pertimbangkan istirahat sejenak.",
  gentleReminderAfterExceedingDailyDuration: "Pengingat lembut setelah melampaui durasi harian ({dailyLimitMinutes} mnt)",
  kuroBreakReminderMin: "Pengingat Istirahat Kuro ({breakIntervalMinutes} mnt)",
  switchedTo: "Beralih ke @{username} ({role})",
  role: "Peran @{username} -> {newRole}",
  deleteDocument: "Hapus dokumen {path}?",
  collectionIsEmpty: "Koleksi \"{activeCollection}\" kosong.",
  inbox: "Kotak Masuk ({emailsCount})",
  invalidTimestampOnLine: "Stempel waktu tidak sah pada baris \"{line}\".",
  linesExceedTheReadingSpeedThreshold: "{fastCuesCount} baris melampaui ambang kecepatan baca {maxCpsThreshold} karakter/dtk (maks {maxCps} karakter/dtk).",
  aRequestForThisVideoAlready: "Permintaan {type} ({cleanLang}) untuk video ini sudah ada di papan.",
  thisRequestIsCurrentlyBeingWorked: "Permintaan ini sedang dikerjakan oleh {value1}.",
  requestTimedOutAfterMs: "Permintaan waktu habis setelah {timeoutMs}ms",
  attemptLimitReachedDeliveryMovedTo: "Batas percobaan ({maxAttempts}/{maxAttempts2}) tercapai — pengiriman dipindahkan ke status Meninggal Letter.",
  requiresAtLeastLevelToUnlock: "Membutuhkan minimal Level {minLevel} untuk membuka butir ini.",
  accountTemporarilyLockedDueToToo: "Akun terkunci sementara karena terlalu banyak percobaan gagal. Coba lagi dalam {remainingMinutes} menit.",
  tooManyFailedAttemptsAccountLocked: "Terlalu banyak percobaan gagal. Akun terkunci selama {LOCKOUT_MINUTES} menit.",
  incorrectPasswordRemainingAttempts: "Kata sandi salah. Sisa percobaan: {attempts}",
  usernameIsAlreadyTakenPleaseChoose: "Nama pengguna @{username} sudah dipakai. Pilih nama pengguna lain.",
  emailIsAlreadyRegisteredPleaseSign: "Surel {email} sudah terdaftar. Masuk atau gunakan surel lain.",
  usernameIsAlreadyTaken: "Nama pengguna @{cleanUsername} sudah dipakai.",
  securityPolicyAccessDeniedOn: "[Kebijakan Keamanan] Akses ditolak pada {collection}:{action} - {message}",
  documentSizeKbExceedsTheKb: "Ukuran dokumen ({value1} KB) melampaui batas {maxDocumentSizeKb} KB",
  roleDoesNotHavePermissionFor: "Peran '{currentRole}' tidak memiliki izin untuk tindakan '{action}'",
  totpVerificationTemporarilyLockedMinUse: "Verifikasi TOTP terkunci sementara ({mins} mnt). Gunakan Passkey atau Kode Pemulihan.",
  kurotubeReleaseScheduleForEpisode: "Jadwal rilis KuroTube untuk {seriesTitle} Episode {episodeNumber}",
  repostedSPost: "Memposting ulang postingan @{authorName}",
  officialCommunityForFans: "Komunitas resmi untuk penggemar {cleanName}.",
  youAreMutedInThisCircle: "Anda dibisukan di Lingkaran ini ({mins} mnt tersisa).",
  messageContainsABlockedWordIn: "Pesan mengandung kata yang diblokir di Lingkaran ini ({value1}).",
  slowModeEnabledSWaitS: "Mode lambat diaktifkan ({slowModeSec} dtk). Tunggu {waitSec} dtk lagi.",
  yourAppealWasApproved: "Banding Anda disetujui ({value1}).",
  yourAccountIsCurrentlySuspendedSubmit: "Akun Anda sedang ditangguhkan ({value1}). Kirim banding di tab Banding.",
  pleaseSelectAValidFile: "Pilih berkas {value1} yang sah.",
  invalidTimezone: "Zona waktu tidak sah: {timezone}",
  uploadedBy: "{cleanTitle} — Diunggah oleh {title}.",
  commentExceedsTheLevelCharacterLimit: "Komentar melampaui batas karakter Level {realLevel} ({cleanCount}/{maxChars} karakter). Tingkatkan Level EXP Anda untuk komentar yang lebih panjang.",
  multiPartSeriesParts: "Serial Multi-Bagian ({partDocsCount} Bagian)",
  endTimeSExceedsVideoDuration: "Waktu akhir ({value1} dtk) melampaui durasi video ({value2} dtk).",
  timeRangeOverlapsWithOtherCard: "Rentang waktu tumpang tindih dengan {overlappingCount} kartu lain ({value2}).",
  viewAllDetails: "Lihat semua {totalCount} detail",
  playingAllVideos: "Memutar semua ({displayedVideosCount} video)",
  videoDownloadedPToOfflineCollection: "Video diunduh ({effectivePx}p) ke koleksi Luring!",
  m: "{val}M",
  k: "{val}K",
  hrs: "{formatted} jam",
  mAgo: "{mins}m lalu",
  hAgo: "{hrs}h lalu",
  dAgo: "{days}d lalu",
  wAgo: "{weeks}w lalu",
  moAgo: "{months}mo lalu",
  helloEveryoneWelcomeToTheOfficial: "Halo semua! Selamat datang di ruang komunitas resmi {channelTitle}. Bagikan ide episode atau topik favorit Anda di sini!",
  seekS: "Cari -/+ {doubleTapSeekSeconds} dtk",
  unlocked: "{unlockedCount}/{achievementsCount} Terbuka",
  all: "Semua ({achievementsCount})",
  unlocked_2: "Terbuka ({unlockedCount})",
  unlockedOn: "Terbuka pada {unlockedDateText}",
  pinToProfileShowcase3: "Sematkan ke Etalase Profil ({showcasedIdsCount}/3)",
  day: "HARI {day}",
  d: "H{day}",
  claimDayReward: "Klaim Hadiah Hari {activeDayNumber}",
  lvDanmaku: "Lv.{level} Danmaku!",
  previewColor: "Pratinjau warna {hex}",
  missions: "{filteredMissionsCount} Misi",
  switchedTo_2: "Beralih ke {displayName}!",
  switchedToProfile: "Beralih ke profil: {value1}",
  profilesInThisAccount: "Profil di Akun Ini ({displayName})",
  kuroRecommends: "Kuro merekomendasikan: \"{title}\"!",
  kuroMood: "Suasana Kuro: {next}",
  activeWatchSessionM: "Sesi menonton aktif: {value1} mnt",
  pet: "Hewan Peliharaan ({petCount})",
  levelExp: "Level {level} EXP",
  enterPinForToUnlock: "Masukkan PIN untuk {displayName} untuk membuka",
  sLoopReadyToSave: "Loop {durationSec} dtk ({extension}) siap disimpan!",
  sMax5s: "{loopDuration} dtk (maks 5 dtk)",
  recordingLoop: "Merekam Loop... {value1}%",
  recordSLoop: "Rekam Loop {loopDuration} dtk",
  save: "Simpan {extension}",
  sClipIsReadyToShare: "Klip {spanSec} dtk ({value2} - {value3}) siap dibagikan!",
  imageAttached: "Gambar {extBadge} Terlampir",
  revealAll: "Tampilkan Semua ({hiddenSpoilerCount})",
  scheduledTimeCapsules: "Kapsul Waktu Terjadwal ({timeCapsulesCount})",
  totalReplies: "Total {totalReplyCount} Balasan",
  contributionSubmittedForCreatorReview: "Kontribusi {trackType} ({language}) dikirim untuk ditinjau kreator!",
  votedFor: "Memilih \"{title}\"",
  playReel: "Putar Reel ({playableClipsCount})",
  clipByLikes: "Klip oleh {creatorName} • {value2} suka",
  step_2: "Langkah {value1}",
  switchedToInstrumentalTrack: "Beralih ke trek instrumental: {label}",
  totalEpisodes: "Total {episodesCount} episode",
  bookmarkLabelAt: "Label bookmark pada {value1}",
  selectColor: "Pilih warna {hex}",
  writeMarkdownNoteAtBoldCode: "Tulis catatan Markdown pada {value1}... (**tebal**, `code`, - daftar)",
  qrCodeFor: "Kode QR untuk {title}",
  by: "oleh {creatorName}",
  showingInfoAt: "Menampilkan info pada {value1}",
  infoCardsAcrossThisVideo: "{publishedCardsCount} kartu info di seluruh video ini",
  all_2: "Semua ({publishedCardsCount})",
  kFollowers: "{value1}K pengikut",
  resume: "Lanjutkan {resumeLabel}",
  watched: "{progressPct}% ditonton",
  importCompletePlaylistsChannels: "Impor selesai: +{importedPlaylists} daftar putar, +{res} kanal",
  playlistCreated_2: "Daftar putar \"{clean}\" dibuat!",
  releases: "{dayItemsCount} Rilis • {value2}",
  noScheduledEpisodesFor: "Tidak ada episode terjadwal untuk {value1}.",
  frameOwnedBonusCoins: " (Bingkai dimiliki: +{value1} Koin bonus)",
  dayCheckInCoinsExp: "Hari {streakDays} Periksa-In! +{rewardCoins} Koin, +{rewardExp} EXP{freezeNote}{fallbackNote}",
  missionClaimedCoinsExp: "Misi diklaim! +{rewardCoins} Koin & +{rewardExp} EXP",
  showcaseUpdated3: "Etalase diperbarui ({nextCount}/3)",
  searchResults: "Hasil pencarian: \"{query}\"",
  resultsFoundAcrossTitleDescriptionTags: "{totalCount} hasil ditemukan (di judul, deskripsi, tag, dan nama kanal)",
  rated10: "Dinilai {score}/10!",
  watchEp: "Tonton Ep {episodeNumber}",
  yourCurrentRating10: "Rating Anda saat ini: {score}/10",
  purchasedWithVirtualCoins: "Membeli \"{name}\" dengan Koin Virtual!",
  activated: "Mengaktifkan \"{itemTitle}\"!{bonusSuffix}",
  collectionItems: "Koleksi: {size} / {all} butir",
  streakShieldXArmed: "Perisai Streak: {freezeReserveCount}x Siap",
  activeX: "Aktif x{consumableQty}",
  armedX: "Siap x{consumableQty}",
  buyMoreX: "Beli Lagi ({consumableQty}x)",
  loadMoreRemaining_2: "Muat Lainnya ({displayedItemsCount} tersisa)",
  sentStickerX: "Mengirim stiker \"{selectedLabel}\" ({value2}x)",
  ownedX: "Dimiliki: {itemQty}x",
  active: "Aktif ({badgeTag})",
  useX: "Gunakan ({itemQty}x)",
  youVeWatchedMinutesOfShorts: "Anda telah menonton {value1} menit Shorts hari ini (batas: {tmSettings} mnt).",
  mobileDataActiveCappedAtP: "Data seluler aktif · Dibatasi pada {maxResolutionPx}p",
  intervalDEf: "Interval {value1}h • EF {value2}",
  mViews: "{val}Jt tayangan",
  kViews: "{val}Rb tayangan",
  views_2: "{n} tayangan",
  following_2: "Mengikuti {title}!",
  unfollowed_2: "Berhenti mengikuti {title}",
  manage: "Kelola {title}",
  dailyLimitOfMinReachedMin: "Batas harian {dailyLimitMinutes} mnt tercapai ({todayMinutes} mnt hari ini). Pertimbangkan istirahat sejenak.",
  playbackPreferencesRememberedFor: "Preferensi pemutaran diingat untuk {channelName}",
  remotePlaybackReadyTapBelowTo: "Pemutaran Jarak Jauh siap ({value1}). Ketuk di bawah untuk memilih layar target.",
  savedOffline: "Disimpan luring ({fileSizeFormatted})",
  spoilerDanmakuHiddenShow: "{hiddenDanmuCount} Danmaku Spoiler tersembunyi • Tampilkan",
  fastReadCps: "Baca cepat • {cueCps} cps",
  skipped: "Dilewati {label}",
  resumedFrom: "Dilanjutkan dari {value1}",
  sleepTimerSetForMin: "Timer tidur diatur untuk {val} mnt",
  kuroAudioFxProfileSavedWeb: "Kuro Audio FX: {preset} (profil disimpan; EQ Web Audio aktif di siaran lokal)",
  kuroAudioFx: "Kuro Audio FX: {preset}",
  subtitles_2: "Subtitel: {value1}",
  aiSubtitles: "Subtitel AI: {code}",
  pathMap: "Peta Jalur ({stepsCount})",
  sendDanmuAt: "Kirim danmu pada {value1}...",
  blocked_3: "{authorName} diblokir",
  muted_2: "{authorName} dibisukan",
  clippedByFromOriginalVideo: "dipotong oleh {creatorName} dari video asli",
  following_3: "Mengikuti {title}",
  streamingOverCellularPEnableData: "Siaran melalui seluler ({maxResolutionPx}p). Aktifkan Penghemat Data di Pengaturan untuk menghemat data seluler.",
  messagesHeldForModeratorReviewS10: "{heldPremiereChatsCount} pesan ditahan untuk ditinjau moderator (S10-01).",
  by_2: "oleh {contributorName}",
  reportTrack: "Laporkan trek {label}",
  allZones: "Semua Zona ({ZONESCount})",
  topZone: "Zona {nameEn} Teratas",
  zone: "Zona {nameEn}",
  seriesInZone: "Serial di Zona {nameEn}",
  circlesInZone: "Lingkaran di Zona {nameEn}",
  twoStepVerificationPassedWelcomeBack: "Verifikasi dua langkah berhasil. Selamat datang kembali, {displayName}!",
  signedInWithGoogleAs: "Masuk dengan Google sebagai {displayName}!",
  welcomeBackToKurotube: "Selamat datang kembali di KuroTube, {displayName}!",
  clipYouMadeFrom: "Klip yang Anda buat dari {videoTitle}",
  favoriteClipFrom: "Klip favorit dari {videoTitle}",
  badgeExp: "Lencana +{rewardExp} EXP",
  totalMemoriesSavedOnKurotube: "Total {itemsCount} kenangan disimpan di KuroTube",
  invalidIanaTimeZoneValidExample: "Zona waktu IANA tidak sah: \"{nextTz}\". Contoh sah: Asia/Jakarta.",
  from: "{uniqueItemsCount} {noun} dari {author}",
  noNewUpdatesForDigest: "Tidak ada pembaruan baru untuk ringkasan {value1} ({periodKey}).",
  updatesFromChannels: "{entriesCount} pembaruan dari {size} kanal ({value3}).",
  digestUpdates: "{value1} Ringkasan: {entriesCount} pembaruan",
  dHM: "{days}h {hours}j {mins}mnt",
  hMS: "{hours}j {mins}mnt {secs}dtk",
  mS: "{mins} mnt {secs} dtk",
  mAgo_2: "{diffMin}m lalu",
  hAgo_2: "{diffHour}h lalu",
  dAgo_2: "{diffDay}d lalu",
  wAgo_2: "{diffWeek}w lalu",
  moAgo_2: "{diffMonth}mo lalu",
  yAgo: "{diffYear}y lalu",
  minsHrs: "{totalMinutes} mnt ({totalHours} jam)",
  daysVideos: "{activeDays} hari • {videosCount} video",
  clipsNotes: "{clipsCreatedCount} klip • {notesSavedCount} catatan",
  views_3: "{views} tayangan",
  mSubscribers: "{val}Jt pelanggan",
  kSubscribers: "{val}Rb pelanggan",
  subscribers: "{count} pelanggan",
  formatNotSupportedMedia: "Format \"{name}\" tidak didukung. Gunakan MP4, WebM, MOV, MKV, atau M4V.",
  fileZeroBytesMedia: "Berkas \"{name}\" 0 byte atau rusak.",
  fileSizeExceedsLimitMedia: "Ukuran \"{name}\" ({size}) melampaui batas unggahan {maxSize}.",
  fileAlreadyInQueueMedia: "Berkas \"{name}\" dengan ukuran yang sama sudah ada dalam antrean.",
  etaSecondsLeft: "{secs} dtk tersisa",
  etaMinsSecs: "{mins} mnt {secs} dtk",
  etaHoursMins: "{hours} jam {mins} mnt",
  studyVocabAlreadyExists: "\"{word}\" sudah ada — catatan & konteks diperbarui!",
  studyVocabSaved: "\"{word}\" disimpan ke Kosakata & Kartu Flash!",
};

export const idPhrases = {
  navigation: {
    msg_1Champion: "#1 Juara",
    msg_12ZoneCategories: "12 Kategori Zona",
    adminDashboard: "Dasbor Admin",
    adminPanel: "Panel Admin",
    adminPanelUpload: "Panel Admin & Unggah",
    allCircles: "Semua Lingkaran →",
    allSeries: "Semua Serial →",
    allZones: "Semua Zona",
    antiCheatVerifiedRespectsPrivacyOpt: "Anti-cheat terverifikasi & menghormati pengaturan opt-keluar privasi.",
    backFromSearch: "Kembali dari pencarian",
    bedtimeMode: "Mode Waktu Tidur",
    bottomNavigationError: "Kesalahan Navigasi Bawah",
    channelProfile: "Kanal & Profil",
    closeIncognitoInfo: "Tutup info samaran",
    creatorStudio: "Studio Kreator",
    creatorsLikes: "Kreator (Suka)",
    creatorsViews: "Kreator (Tayangan)",
    demoSeederModerationBanners: "Demo Seeder, Moderasi & Banner",
    drawerMenuError: "Kesalahan Menu Laci",
    exitIncognitoMode: "Keluar dari Mode Samaran",
    exitedIncognitoMode: "Keluar dari Mode Samaran",
    explore: "Jelajahi",
    explore12CuratedContentCategoriesTop: "Jelajahi 12 kategori konten kurasi & papan peringkat teratas.",
    failedToLoadPage: "Gagal Memuat Halaman",
    gamificationOverlayError: "Kesalahan Overlay Gamifikasi",
    guest: "Tamu",
    guestMode: "Mode Tamu",
    headerError: "Kesalahan Header",
    incognito: "Samaran",
    incognitoModeActive: "Mode Samaran Aktif",
    incognitoModeStatus: "Status Mode Samaran",
    introSplashError: "Kesalahan Splash Intro",
    kurotubeAnimeMusicCreativeVideo: "KuroTube — Anime, Musik & Video Kreatif",
    kurotubeHome: "Beranda KuroTube",
    leaderboard: "Papan Peringkat",
    localDataEmailInspector: "Inspektur data lokal & surel",
    mainNavigation: "Navigasi Utama",
    manageVideosBranding: "Kelola video & branding",
    memories: "Kenangan",
    messages: "Pesan",
    miniplayerError: "Kesalahan Miniplayer",
    monthly: "Bulanan",
    mostCommented: "Paling Banyak Dikomentari",
    multiAccountKidsProfile: "Multi-akun & Profil Anak",
    myNotes: "Catatan Saya",
    navigationDrawer: "Laci Navigasi",
    noVerifiedLeaderboardEntriesForThis: "Belum ada entri papan peringkat terverifikasi untuk filter ini.",
    noVideosAvailableToRankIn: "Belum ada video yang dapat diberi peringkat dalam kategori ini.",
    noVideosFoundInThisSub: "Belum ada video ditemukan dalam subkategori ini.",
    openMessages: "Buka Pesan",
    openNavigationDrawer: "Buka Laci Navigasi",
    openNotifications: "Buka Notifikasi",
    openZone: "Buka Zona",
    privacySettings: "Pengaturan Privasi",
    profile: "Profil",
    rankings: "Peringkat",
    releaseSchedule: "Jadwal Rilis",
    removeHistory: "Hapus riwayat",
    searchHistory: "Riwayat Pencarian",
    searchSuggestions: "Saran Pencarian",
    skipToMainContent: "Lewati ke konten utama",
    subCategories: "subkategori",
    switchText: "Beralih",
    system: "Sistem",
    timeManagement: "Manajemen Waktu",
    topVideos: "Video Teratas",
    topZoneSeries: "Serial Zona Teratas",
    trackContributions: "Lacak Kontribusi",
    trackTopScoringVideosAcrossAll: "Lacak video skor teratas di semua 12 zona",
    trendingSearches: "Pencarian Tren",
    uploadAiSubtitlesAnalytics: "Unggah, subtitel AI & analitik",
    userProfileMenu: "Menu Profil Pengguna",
    videosFound: "video ditemukan",
    viewHub: "Lihat Hub",
    viewWeeklyTopRankings: "Lihat Peringkat Teratas Mingguan",
    viewersExp: "Penonton (EXP)",
    youHaveSignedOutOfYour: "Anda telah keluar dari akun Anda.",
    yourCollection: "Koleksi Anda",
    zonesRankings: "Zona & Peringkat",
  },
  settings: {
    current: "(Saat Ini)",
    msg_2faSessionsPin: "2FA, sesi, PIN",
    msg_48DigitPin: "PIN 4–8 digit",
    msg_5BandCustomEqualizerDb: "Equalizer Kustom 5-Band (dB)",
    msg_6DigitCode: "kode 6 digit",
    msg_7Days: "7 Hari",
    msg_7DayWatchActivity: "Aktivitas Menonton 7 Hari",
    aboutAiDubbing: "Tentang Dubbing AI",
    aboutAiTranslation: "Tentang Terjemahan AI",
    aboutKurotube: "Tentang KuroTube",
    accentColor: "Warna Aksen",
    accessibility: "Aksesibilitas",
    accessibilityPlayer: "Pemutar aksesibilitas",
    accountSubProfiles: "Akun & Sub-Profil",
    accountWellbeing: "Akun & Kesejahteraan",
    accountDataExported: "Data akun diekspor",
    accountSecurity: "Keamanan Akun",
    accountSecurityNotification: "Notifikasi keamanan akun",
    accountUnblocked: "Akun dibuka blokirnya",
    activeDaysVideos: "HARI AKTIF & VIDEO",
    activeMode: "Mode aktif:",
    activityOnMyChannel: "Aktivitas di kanalku",
    activityOnMyComments: "Aktivitas di komentarku",
    add: "Tambah",
    addAShortBio: "Tambah bio singkat...",
    addBlockedKeyword: "Tambah kata kunci yang diblokir...",
    addPasskey: "Tambah Passkey",
    addToVault: "Tambah ke Brankas",
    admin: "Admin",
    advancedSettings: "Pengaturan Lanjutan",
    advancedSettingsHdrFps: "Pengaturan Lanjutan (HDR & FPS)",
    after10Seconds: "Setelah 10 detik",
    after30Seconds: "Setelah 30 detik",
    after5Seconds: "Setelah 5 detik",
    afterAddingMessagesContainingBlockedWords: "Setelah ditambahkan, pesan yang mengandung kata yang diblokir tidak akan lagi diterima",
    afterEnablingMessagesFromNonFollowers: "Setelah diaktifkan, pesan dari bukan pengikut akan dilipat ke folder pesan bukan pengikut",
    afterEnablingOnlyReceivePrivateMessages: "Setelah diaktifkan, hanya terima pesan pribadi, danmu, dan komentar dari pengguna yang diikuti, dan tidak lagi menerima sebutan @.",
    afterTurningOffTheAppHomepage: "Setelah dimatikan, beranda Aplikasi tidak akan lagi menampilkan pengingat numerik.",
    aiTranslation: "Terjemahan AI",
    all: "Semua",
    allBlockedAccountsUnblocked: "Semua akun yang diblokir dibuka blokirnya",
    allNotes: "Semua Catatan",
    allOfflineDownloadsDeleted: "Semua unduhan luring dihapus.",
    allResolutions: "Semua Resolusi",
    allVideosAreAlreadyInThe: "Semua video sudah ada di Brankas.",
    allowTimelineReactionsAndStickerResponses: "Izinkan reaksi linimasa dan balasan stiker di komentarmu",
    alwaysAutoPlay: "Selalu Putar Otomatis",
    alwaysShowCaptionsWhenAvailable: "Selalu tampilkan teks saat tersedia",
    alwaysTranslatePosts: "Selalu terjemahkan postingan",
    alwaysZoomSoThatVideosFill: "Selalu perbesar agar video memenuhi layar dalam layar penuh",
    animeDramaUpdateReminders: "Pengingat pembaruan anime/drama",
    antiHarassmentInteraction: "Anti-Pelecehan & Interaksi",
    appSharingPreferences: "Preferensi Aplikasi & Berbagi",
    appLanguage: "Bahasa Aplikasi",
    appLockPin: "PIN Kunci Aplikasi",
    appLockPinSaved: "PIN Kunci Aplikasi disimpan",
    appearanceThemeStudio: "Tampilan & Studio Tema",
    appliesToDoubleTapLeftRight: "Berlaku untuk gestur ketuk ganda kiri/kanan dan panah cari keyboard (5–60 detik).",
    applyForCertification: "Ajukan Sertifikasi",
    asc: "Naik",
    aspectRatio: "Rasio Aspek",
    attachDiagnosticLogSummary: "Lampirkan ringkasan log diagnostik",
    attachScreenshot: "Lampirkan Tangkapan Layar",
    attachedScreenshotPreview: "Pratinjau tangkapan layar terlampir",
    audioSoundEffects: "Audio & Efek Suara",
    audioDescription: "Deskripsi Audio",
    audioMode: "Mode Audio",
    audioQuality: "Kualitas audio",
    audioOnlyBandwidthMode: "Mode Bandwidth Hanya Audio",
    auditEntries: "Entri audit",
    autoHighQualityOnWiFi: "Otomatis (Kualitas tinggi di Wi-Fi, normal di data seluler)",
    autoFpsWatchdogGuard: "Penjaga FPS Otomatis",
    autoFixContrast: "Perbaiki Kontras Otomatis",
    autoFullscreenOnVideoPage: "Layar penuh otomatis di halaman video",
    autoFullscreenPlaybackOnVideoPage: "Pemutaran layar penuh otomatis di halaman video",
    autoPlayNext: "Otomatis-putar Berikutnya",
    autoPlayOnVideoPage: "Putar otomatis di halaman video",
    autoPlaySingleColumnVideosIn: "Putar otomatis video kolom tunggal di halaman dinamis/aktivitas",
    autoPlayUnderMobileData: "Putar Otomatis dengan data seluler",
    autoPrepareInstallationPackagesOnWi: "Siapkan Paket Instalasi Otomatis di Wi-Fi",
    automaticallyAdjustsSettingsToSaveMobile: "Menyesuaikan pengaturan secara otomatis untuk menghemat data seluler",
    automaticallyOpensAMiniWindowWhen: "Membuka jendela mini secara otomatis saat keluar dari aplikasi untuk terus memutar video/siaran langsung",
    automaticallyTranslatesVideoTitlesDescriptionsAnd: "Menerjemahkan judul video, deskripsi, dan postingan secara otomatis ke Bahasa Aplikasi pilihanmu saat didukung.",
    autoplayNextVideo: "Putar otomatis video berikutnya",
    autoplaySettings: "Pengaturan Putar Otomatis",
    availableStorage: "Penyimpanan tersedia",
    availableStorageUsed: "Penyimpanan tersedia terpakai",
    avatar: "Avatar",
    avatarCroppedAndUpdated: "Avatar dipotong dan diperbarui",
    avatarRemoved: "Avatar dihapus",
    back: "Kembali",
    backToHelpPolicy: "Kembali ke Bantuan & Kebijakan",
    backToResolution: "Kembali ke resolusi",
    backToSettings: "Kembali ke pengaturan",
    backToSettings_2: "Kembali to Pengaturan",
    backgroundPlay: "Putar di Latar Belakang",
    backgroundPlayback: "Pemutaran Latar Belakang",
    backspace: "Backspace",
    bedtimeModeDimUiPauseAutoplay: "Mode Waktu Tidur (Redupkan UI & Jeda Putar Otomatis)",
    bedtimeScheduleSaved: "Jadwal waktu tidur disimpan",
    bedtimeSnoozedFor10Minutes: "Waktu tidur ditunda selama 10 menit",
    bilingualSubtitles: "Subtitel Dwibahasa",
    bio: "Bio",
    bioSaved: "Bio disimpan",
    blocked: "Diblokir",
    blocklist: "Daftar Blokir",
    blueYellowFilter: "Filter Biru/Kuning",
    blurEpisodeSpoilersDanmakuPlotLeaks: "Buramkan spoiler episode & bocoran plot danmaku secara otomatis.",
    breakTimeLimits: "Istirahat & batas waktu",
    breakReminderInterval: "Interval pengingat istirahat",
    breakReminderUpdated: "Pengingat istirahat diperbarui",
    buildLoyaltyPointsDuringBroadcastsTo: "Kumpulkan poin loyalitas selama siaran untuk naik ke papan pendukung kanal dan tampilkan lencana tingkat. Menonaktifkan ini menyembunyikan peringkat dan lencanamu yang terbuka.",
    bypassesDnd: "Melewati DND",
    cacheDownloads: "Cache & unduhan",
    cancel: "Batal",
    canvasIsUnavailable: "Kanvas tidak tersedia.",
    captionFileContentIsEmpty: "Isi berkas teks kosong.",
    captionFontSize: "Ukuran Font Teks",
    capture: "Tangkap",
    castExternalPlayback: "Cast & Pemutaran Eksternal",
    castToTvExternalDisplay: "Cast ke TV / Layar Eksternal",
    category: "Kategori",
    centerOfImage: "Tengah gambar",
    certificationRequestSubmittedForReview: "Permintaan sertifikasi dikirim untuk ditinjau.",
    changePassword: "Ubah Kata Sandi",
    channel: "Kanal",
    channelSettings: "Pengaturan kanal",
    charging: "Mengisi daya",
    chartRange: "Rentang grafik",
    chatMessages: "Pesan obrolan",
    checkForUpdates: "Periksa Pembaruan",
    checkingAppLockStatus: "Memeriksa status Kunci Aplikasi...",
    chooseDemoDubbingEmbeddedAudioTrack: "Pilih dubbing Demo (trek audio tersemat) atau Dubbing AI (sulih suara terjemahan langsung). Pilihan dubbing tidak pernah mengubah pengaturan subtitel.",
    choosePhoto: "Pilih Foto",
    clearCache: "Hapus Cache",
    clearStorageSpace: "Bersihkan Ruang Penyimpanan",
    clip: "Klip",
    clipboardAutoJump: "Lompat Otomatis Clipboard",
    clipsNotes: "KLIP & CATATAN",
    close: "Tutup",
    closeOpenModalOrMenu: "Tutup modal atau menu yang terbuka",
    collapseUnfollowedUserMessages: "Ciutkan pesan pengguna yang tidak diikuti",
    collectSteadyAccountExpBonusesWhile: "Kumpulkan bonus EXP akun yang stabil saat menonton siaran KuroTube yang aktif.",
    colorBookmarks: "Bookmark Warna",
    colorFilters: "Filter Warna",
    colorTheme: "Tema Warna",
    comment: "Komentar",
    communityChaptersSkip: "Bab Komunitas & Lewati",
    communityGuidelines: "Panduan Komunitas",
    compact: "Ringkas",
    completedKurotubeProfileNickname: "Profil & nama panggilan KuroTube selesai",
    confirm: "Konfirmasi",
    confirmDateOfBirth: "Konfirmasi Tanggal Lahir",
    contactEmailOptional: "Surel Kontak (opsional)",
    contacts: "Kontak",
    contentRecommendation: "Rekomendasi Konten",
    continueAudioWhenSwitchingTabsMinimizing: "Lanjutkan audio saat berpindah tab/memperkecil",
    continuePlayingVideoAudioWhenThe: "Lanjutkan memutar audio video saat layar terkunci atau aplikasi di latar belakang",
    continuousCare: "Perawatan Berkelanjutan",
    copied: "Disalin",
    copyLink: "Salin Tautan",
    copyLinkForExternalPlayer: "Salin Tautan untuk Pemutar Eksternal",
    copyVideoLink: "Salin Tautan Video",
    cornerCompanionBuddy: "Teman Pendamping Sudut",
    couldNotAccessClipboard: "Tidak dapat mengakses clipboard.",
    couldNotCheckUpdatesRightNow: "Tidak dapat memeriksa pembaruan saat ini.",
    creator: "Kreator",
    creatorAssistant: "Asisten Kreator",
    cropProfileAvatar: "Potong Avatar Profil",
    currentPassword: "Kata sandi saat ini",
    currentlyActive: "Sedang Aktif",
    custom: "Kustom",
    customMinutes: "menit kustom",
    customMinutes1600: "Menit kustom (1–600):",
    customSpeed: "Kecepatan Kustom",
    custom_2: "Kustom:",
    customizePlaybackKeysAnytimeUnderSettings: "Sesuaikan tombol pemutaran kapan saja di Pengaturan → Pemutaran → Pemutar.",
    customizeQuietSoundsWindow: "Sesuaikan Jendela Suara Tenang",
    customizeScheduledDigestTime: "Sesuaikan Waktu Ringkasan Terjadwal",
    dailyDeliveryTime: "Waktu Pengiriman Harian",
    dailyLimit: "Batas harian",
    dailyLimitDuration: "Durasi batas harian",
    dailyLimitSettingsSaved: "Pengaturan batas harian disimpan",
    dailyWatchLimit: "Batas Tontonan Harian",
    danmakuOpacity: "Opasitas Danmaku",
    danmuQuickSelectFeature: "Fitur Pilih Cepat Danmu",
    danmuSettings: "Pengaturan Danmu",
    danmuToggleStatusChangesWillSync: "Perubahan status alihan danmu akan disinkronkan ke semua video di perangkat ini",
    dataMonitoringControl: "Pemantauan & kontrol data",
    dataSavingMode: "Mode hemat data",
    dateOfBirth: "Tanggal Lahir",
    dateOfBirthUpdated: "Tanggal lahir diperbarui",
    day: "Hari",
    defaultImageQuality: "Kualitas Gambar Bawaan",
    defaultKidsProfileRatingLimit: "Batas Rating Profil Anak Bawaan",
    defaultPipSize: "Ukuran PiP bawaan",
    defaultPlaybackSpeed: "Kecepatan Pemutaran Bawaan",
    defaultSettings: "Pengaturan bawaan",
    deleteAllDownloads: "Hapus semua unduhan",
    deleteAllDownloads_2: "Hapus Semua Unduhan?",
    deleteNote: "Hapus catatan",
    desc: "Turun",
    describeWhatHappenedOrWhatYou: "Jelaskan apa yang terjadi atau apa saranmu...",
    details: "Detail",
    deuteranopiaGreenWeak: "Deuteranopia (Lemah Hijau)",
    deviceLabel: "Label perangkat",
    deviceNotificationSettings: "Pengaturan Notifikasi Perangkat",
    diagnosticSnapshotCopiedToClipboard: "Cuplikan diagnostik disalin ke clipboard.",
    digest: "Ringkasan",
    digestGenerated: "Ringkasan dibuat",
    digitalWellbeing: "Kesejahteraan Digital",
    directMessageReadReceipts: "Tanda Baca Pesan Langsung",
    directMessageSmartFilter: "Filter Cerdas Pesan Langsung",
    disable: "Nonaktifkan",
    disableSoundsVibrations: "Nonaktifkan suara & getaran",
    disableTotp: "Nonaktifkan TOTP",
    disabled: "Dinonaktifkan",
    dismiss: "Tutup",
    dismissNotification: "Tutup notifikasi",
    display: "Tampilan",
    displayAccessibilityControlsInThePlayer: "Tampilkan kontrol aksesibilitas di pemutar",
    displayArea: "Area Tampilan",
    displayQuickMediaPlaybackStatusIn: "Tampilkan status pemutaran media cepat di bilah notifikasi.",
    doNotDisturb: "Jangan Ganggu",
    doNotRemind: "Jangan Ingatkan",
    done: "Selesai",
    doubleClickThePipToAdjust: "Klik ganda PiP untuk menyesuaikan ukurannya",
    doubleTapToSeek: "Ketuk ganda untuk mencari",
    download: "Unduh",
    downloadHelp: "Bantuan unduhan",
    downloadOverWiFiOnly: "Unduh hanya lewat Wi-Fi",
    downloadQuality: "Kualitas unduhan",
    downloadVideosToSdCard: "Unduh video ke kartu SD",
    dynamicRangeSdrHdr: "Rentang Dinamis (SDR / HDR)",
    editPlayer: "Edit Pemutar",
    editShortcuts: "Edit pintasan",
    eligibilityChecklist: "Daftar Periksa Kelayakan",
    enableAppLockPinFirst: "Aktifkan PIN Kunci Aplikasi Dulu",
    enableBedtimeSchedule: "Aktifkan jadwal waktu tidur",
    enableBreakReminder: "Aktifkan pengingat istirahat",
    enableClickableSubtitlesForFeedback: "Aktifkan subtitel yang dapat diklik untuk masukan",
    enableDailyLimit: "Aktifkan batas harian",
    enableDanmu: "Aktifkan Danmu",
    enableEnhancedSecurity: "Aktifkan Keamanan yang Ditingkatkan",
    enableGyroscopeRotation: "Aktifkan rotasi giroskop",
    enableHttpsPlayback: "Aktifkan Pemutaran HTTPS",
    enableKeywordFilter: "Aktifkan filter kata kunci",
    enableLiveDanmakuByDefault: "Aktifkan Danmaku langsung secara bawaan",
    enableToMoveSubtitles: "Aktifkan untuk memindahkan subtitel",
    enableWebPush: "Aktifkan Push Web",
    enabled: "Diaktifkan",
    endOfEpisode: "Akhir episode",
    endOfEps: "Akhir Eps",
    endTime: "Waktu Akhir",
    endTimeHhMm: "Waktu Akhir (JJ:MM)",
    enhancedStageWidthClarity: "Lebar panggung & kejernihan yang ditingkatkan",
    enterAppLockPin: "Masukkan PIN Kunci Aplikasi",
    enterParentalAppLockPin: "Masukkan PIN Orang Tua / Kunci Aplikasi",
    enterYourAppLockPin: "Masukkan PIN Kunci Aplikasi-mu...",
    episodes: "Episode",
    equalizerPreset: "Preset Equalizer",
    error: "Kesalahan",
    everyone: "Semua Orang",
    exportJson: "Ekspor JSON",
    exportOpml: "Ekspor OPML",
    externalAutoPip: "PiP Otomatis Eksternal",
    eyeProtectionMode: "Mode Perlindungan Mata",
    failedProcessingAvatarImage: "Gagal memproses gambar avatar.",
    failedSubmittingFeedback: "Gagal mengirim masukan.",
    failedToGenerateKurowrappedCard: "Gagal membuat kartu KuroWrapped.",
    failedToVerifyPin: "Gagal memverifikasi PIN.",
    fast: "Cepat",
    favoriteCreators: "KREATOR FAVORIT",
    feedbackCategory: "Kategori masukan",
    feedbackSavedAdminsCanReviewIt: "Masukan disimpan! Admin dapat meninjaunya di Panel Admin.",
    female: "Perempuan",
    fill: "Isi",
    filterHoldSuspiciousMessages: "Filter & tahan pesan mencurigakan",
    filterBlockedUsers: "Filter pengguna yang diblokir",
    filterBlockedUsers_2: "Filter pengguna yang diblokir...",
    filterOpenSourceLicenses: "Filter lisensi buka-source",
    filterPackages: "Filter paket...",
    findAnswersToYourQuestionsAbout: "Temukan jawaban atas pertanyaanmu tentang mengunduh video",
    fineTuneSpeed01x80x: "Atur Kecepatan (0,1x–8,0x)",
    fit: "Pas",
    focusedMidRangeDialogueClarity: "Kejernihan dialog mid-range yang terfokus",
    followed: "Diikuti",
    followedUsers: "Pengguna yang Diikuti",
    followingNotifications: "Notifikasi mengikuti",
    fontSize: "Ukuran Font",
    forColorBlindness: "Untuk buta warna",
    forConsistentSecurityPrivateVaultShares: "Demi keamanan yang konsisten, Brankas Pribadi berbagi PIN Kunci Aplikasi-mu — tidak ada PIN terpisah. Aktifkan PIN Kunci Aplikasi di Pengaturan Akun & Keamanan sebelum membuka Brankas.",
    frameRateFps: "Kecepatan Bingkai (FPS)",
    free: "gratis",
    full: "Penuh",
    fullShareTimestampQrEmbed: "Bagikan Penuh, QR Stempel Waktu & Sematkan",
    gender: "Jenis Kelamin",
    generateDigestNow: "Buat Ringkasan Sekarang",
    gotIt: "Mengerti",
    grayscale: "Skala Abu-abu",
    greenRedFilter: "Filter Hijau/Merah",
    half: "Setengah",
    helpCenterFaq: "Pusat Bantuan (Tanya jawab)",
    hideGuide: "Sembunyikan \"?\" Panduan",
    hideFineTune01x80x: "Sembunyikan Atur Halus (0,1x–8,0x)",
    hidePlayerControls: "Sembunyikan kontrol pemutar",
    high: "Tinggi",
    historyAutoDelete: "Hapus Otomatis Riwayat",
    homepageAutoPlay: "Putar Otomatis Beranda",
    horizontal: "Horizontal",
    ignore: "Abaikan",
    imageWatermarkSettings: "Pengaturan watermark gambar",
    importOpml: "Impor OPML",
    inReview: "Sedang Ditinjau",
    inAppMini: "Mini Dalam Aplikasi",
    inAppNotificationBanner: "Banner notifikasi dalam aplikasi",
    inAppTopBannerReminders: "Pengingat banner atas dalam aplikasi",
    inPlayerShortcutCheatSheet: "Lembar Curang Pintasan Dalam Pemutar",
    incognitoActive: "Samaran aktif",
    incognitoBrowsingMode: "Mode Jelajah Samaran",
    incorrectAppLockPin: "PIN Kunci Aplikasi salah.",
    incorrectPinOrDoesNotMatch: "PIN salah atau tidak cocok dengan Kunci Aplikasi.",
    incorrectPin: "PIN salah.",
    informationCenter: "Pusat Informasi",
    installKurotubeApp: "Instal Aplikasi KuroTube",
    interactionNotification: "Notifikasi Interaksi",
    interactionNotifications: "Notifikasi Interaksi",
    internalAutoPip: "PiP Otomatis Internal",
    invalidCode: "Kode tidak sah",
    invalidDate: "Tanggal tidak sah",
    ipLocationDisplay: "Tampilan Lokasi IP",
    issueDescription: "Deskripsi Masalah",
    keepEnabled: "Tetap Diaktifkan",
    keepLikedVideosPrivate: "Jaga video yang disukai tetap pribadi",
    keepSavedPlaylistsPrivate: "Jaga daftar putar tersimpan tetap pribadi",
    keepSubscriptionsPrivate: "Jaga langganan tetap pribadi",
    keyboardShortcuts: "Pintasan Keyboard",
    kidsProfileWeeklyReport: "Laporan Mingguan Profil Anak",
    kurotubeRealStatsNoDemoData: "KuroTube • Statistik Nyata (Tanpa Data Demo)",
    kurotubeCertification: "Sertifikasi KuroTube",
    kurotubeCertificationConfirmsAuthenticCreatorsOriginal: "Sertifikasi KuroTube mengonfirmasi kreator autentik, kanal asli, dan mitra tepercaya.",
    kurotubeLinkDetected: "Tautan KuroTube terdeteksi",
    kurotubeLocked: "KuroTube Terkunci",
    kurotubeViewer: "Penonton KuroTube",
    language: "Bahasa",
    large: "Besar",
    largeSubtitles: "Subtitel Besar",
    last7Days: "7 hari terakhir",
    layoutDensity: "Kepadatan Tata Letak",
    legalHelpAppInfo: "Legal, Bantuan & Info Aplikasi",
    like: "Suka",
    likes: "Suka",
    listLoop: "Putar berulang daftar",
    liveChat: "Obrolan langsung",
    liveGiftStickerHighlights: "Sorotan hadiah & stiker langsung",
    liveSensorActive: "Sensor Langsung Aktif",
    liveWatchExpBonus: "Bonus EXP tontonan langsung",
    loadingYourSavedPreferences: "Memuat preferensi tersimpanmu...",
    lock: "Kunci",
    lockNow: "Kunci Sekarang",
    longPressToSpeedUp: "Tekan lama untuk mempercepat",
    loopPlayback: "Pemutaran berulang",
    low: "Rendah",
    male: "Laki-laki",
    manageNotificationDeliveryForEachSubscribed: "Kelola pengiriman notifikasi untuk setiap kanal yang dilanggan.",
    manageSubProfilesAccount: "Kelola Sub-Profil & Akun",
    manualBedtimeModeTurnedOff: "Mode Waktu Tidur Manual dimatikan",
    markerColor: "Warna penanda:",
    masterSwitchForReceivingNotifications: "Saklar utama untuk menerima notifikasi",
    maxAvatarSizeIs5Mb: "Ukuran avatar maks 5 MB.",
    medium: "Sedang",
    mentions: "Sebutan",
    messageBlocklistKeywords: "Kata Kunci Daftar Blokir Pesan",
    messageReceptionSettings: "Pengaturan Penerimaan Pesan",
    min: "mnt",
    minDay: "mnt/hari",
    minutes: "menit",
    minutes_2: "Menit",
    mirrorFlip: "Balik Cermin",
    mobileDataUsageReminder: "Pengingat penggunaan data seluler",
    morePlaybackSettings: "Pengaturan pemutaran lainnya",
    motionAnimations: "Gerak & Animasi",
    motionActive: "Gerak Aktif",
    mutedPlaybackInFeedsOverWi: "Pemutaran dibisukan di umpan hanya lewat Wi-Fi",
    never: "Tidak Pernah",
    neverMind: "Tidak Jadi",
    newBadges: "Lencana baru",
    newFollowers: "Pengikut Baru",
    newPasswordMin8Chars: "Kata sandi baru (min 8 karakter)",
    newVersionAvailable: "Versi baru tersedia",
    nickname: "Nama Panggilan",
    nicknameMustBe224Characters: "Nama panggilan harus 2–24 karakter.",
    nicknameSaved: "Nama panggilan disimpan",
    no: "Tidak",
    noAdditionalPlaylistsAvailable: "Tidak ada daftar putar tambahan yang tersedia.",
    noBlockedAccountsYet: "Belum ada akun yang diblokir.",
    noKidsProfileConfiguredYetCreate: "Belum ada profil Anak yang dikonfigurasi. Buat sub-profil Anak di halaman Profil untuk memantau laporan mingguan khusus anak.",
    noLoop: "Tanpa pengulangan",
    noMatchingSettingsFound: "Tidak ada pengaturan yang cocok ditemukan.",
    noNotesOrBookmarksSavedYet: "Belum ada catatan atau bookmark yang disimpan.",
    noPlaylistsInsidePrivateVaultYet: "Belum ada daftar putar di dalam Brankas Pribadi.",
    noRealActivityYet: "Belum ada aktivitas nyata",
    noValidWebvttSrtTimestampCues: "Tidak ada cue stempel waktu WebVTT/SRT yang sah ditemukan (format: HH:MM:SS.mmm --> HH:MM:SS.mmm).",
    noVideosInsidePrivateVaultYet: "Belum ada video di dalam Brankas Pribadi.",
    nonBinary: "Non-biner",
    normal: "Normal",
    normalLessDataFasterLoading: "Normal (Data lebih sedikit, pemuatan lebih cepat)",
    notInterested: "Tidak Tertarik",
    notesMarkdown: "Catatan (Markdown)",
    notesBookmarks: "Catatan & Bookmark",
    notifications: "Notifikasi",
    notifyMeAboutActivityFromThe: "Beri tahu aku tentang aktivitas dari kanal yang kulanggan",
    notifyMeAboutCommentsAndOther: "Beri tahu aku tentang komentar dan aktivitas lain di kanalku atau videoku",
    notifyMeAboutRepliesLikesAnd: "Beri tahu aku tentang balasan, suka, dan aktivitas lain di komentarku, dan aktivitas di postinganku di kanal lain",
    notifyMeOfNewProductUpdates: "Beri tahu aku tentang pembaruan produk dan pengumuman baru",
    notifyMeOfPromotionalContentAnd: "Beri tahu aku tentang konten promosi dan penawaran, seperti keuntungan khusus anggota",
    notifyMeOfSuggestedPostsFor: "Beri tahu aku tentang postingan yang disarankan untuk kanalku",
    notifyMeOfVideosIMight: "Beri tahu aku tentang video yang mungkin kusukai berdasarkan yang kutonton",
    notifyMeWhenIReceiveA: "Beri tahu aku saat menerima lencana baru",
    notifyMeWhenOthersMentionMy: "Beri tahu aku saat orang lain menyebut kanalku",
    notifyMeWhenOthersShareRemix: "Beri tahu aku saat orang lain membagikan, aku-remix, atau menanggapi kontenku di kanal mereka",
    notifyMeWithRecommendedTrendsAnd: "Beri tahu aku dengan tren yang direkomendasikan dan cara membuat",
    nowPlaying: "Sedang diputar",
    off: "Mati",
    offerAQuickPromptToOpen: "Tawarkan prompt cepat untuk membuka tautan video KuroTube yang terdeteksi di clipboard-mu.",
    offlineStorage: "Penyimpanan Luring",
    onAndroidThisActionLaunchesOs: "Di Android, tindakan ini meluncurkan Pengaturan Notifikasi Aplikasi OS secara langsung. Di browser web, minta izin di bawah atau gunakan pengaturan situs.",
    onVaultItemsAreHiddenFrom: "Aktif: Butir Brankas disembunyikan dari Beranda, Cari, Riwayat, Daftar putar, Indeks Subtitel & Miniplayer.",
    onceEnabledYourCommentsAndReplies: "Setelah diaktifkan, komentar dan balasanmu di kolom komentar akan menampilkan lokasi IP-mu",
    oneClickAntiHarassment: "Anti-Pelecehan Sekali Klik",
    ongoingSafeguarding: "Pengamanan Berkelanjutan",
    onlyDownloadOverWiFiAnd: "Hanya unduh lewat Wi-Fi dan data seluler tanpa batas",
    opacity: "Opasitas",
    open: "Buka",
    openCreatorStudio: "Buka Studio Kreator",
    openKeyboardShortcuts: "Buka Pintasan Keyboard",
    openKidsWeeklyReportWellbeing: "Buka Laporan Mingguan Anak & Kesejahteraan",
    openPrivateVault: "Buka Brankas Pribadi",
    openStudyModeBilingualAudioSubs: "Buka Mode Belajar (Audio/Subtitel Dwibahasa)",
    openSourceLicenses: "Lisensi Buka-Source",
    opensAMiniWindowWhenNavigating: "Membuka jendela mini saat bernavigasi ke halaman dalam aplikasi lain untuk melanjutkan pemutaran video",
    opmlImported: "OPML diimpor",
    optOutOfPublicLeaderboards: "Keluar dari papan peringkat publik",
    originalBalancedAudioOutput: "Output audio seimbang asli",
    other: "Lainnya",
    otherNotifications: "Notifikasi Lainnya",
    otherSettings: "Pengaturan Lainnya",
    otherSubscriptionScheduledReminders: "Pengingat langganan/terjadwal lainnya",
    othersReusingMyContent: "Orang lain menggunakan ulang kontenku",
    parentalControlsKidsMode: "Kontrol Orang Tua & Mode Anak",
    parentalPinProtectionIsEnabledEnter: "Perlindungan PIN Orang Tua diaktifkan. Masukkan PIN-mu untuk mengurangi atau menonaktifkan batas waktu.",
    parentalPinRequirementDisabled: "Persyaratan PIN Orang Tua dinonaktifkan.",
    passkeyAdded: "Passkey ditambahkan",
    passkeyUnavailable: "Passkey tidak tersedia.",
    passkeyVerificationCancelled: "Verifikasi passkey dibatalkan.",
    passkeys: "Passkey",
    passwordChanged: "Kata sandi diubah",
    pauseLocalWatchSearchHistoryWhile: "Jeda riwayat tontonan & pencarian lokal saat menjelajah",
    performanceEngineDataExportImport: "Mesin Performa & Ekspor/Impor Data",
    pictureInPicture: "Gambar-dalam-gambar",
    pictureInPicture_2: "Gambar-dalam-Gambar",
    pinProtectionKidsWeeklySummaryAnd: "Perlindungan PIN, ringkasan mingguan Anak, dan penegakan waktu tidur",
    pinToDisable: "PIN untuk menonaktifkan",
    pinchToRotateOrZoom: "Cubit untuk memutar atau memperbesar",
    pipPlayback: "Pemutaran PiP",
    pipSubtitlesAudio: "PiP, subtitel, audio",
    playPauseVideo: "Putar / Jeda video",
    playbackFeedback: "Masukan Pemutaran",
    playbackSettings: "Pengaturan Pemutaran",
    playbackSpeed: "Kecepatan Pemutaran",
    playerDanmaku: "Pemutar & Danmaku",
    playerRemappableKeyboardShortcuts: "Pemutar & Pintasan Keyboard yang Dapat Di-remap",
    playlistAddedToPrivateVault: "Daftar putar ditambahkan ke Brankas Pribadi.",
    playlistRemovedFromVault: "Daftar putar dihapus dari Brankas.",
    playlists: "Daftar putar",
    pleaseEnterADetailedMessageMin: "Masukkan pesan terperinci (min 8 karakter).",
    pleaseEnterASubjectMin3: "Masukkan subjek (min 3 karakter).",
    pleaseModifyNotificationSettingsForKurotube: "Ubah pengaturan notifikasi untuk KuroTube di Pengaturan perangkatmu - Notifikasi",
    pleaseSelectAJpegPngOr: "Pilih gambar JPEG, PNG, atau WebP.",
    postSuggestions: "Saran postingan",
    postsWillBeTranslatedIntoYour: "Postingan akan diterjemahkan ke bahasa pilihanmu bila memungkinkan.",
    preCacheAppUpdatesAndOffline: "Pra-cache pembaruan aplikasi dan bundel worker luring hanya di Wi-Fi tanpa meteran.",
    predictiveFeedPrefetch: "Pra-ambil Umpan Prediktif",
    preferAudioDescriptionTrack: "Utamakan Trek Deskripsi Audio",
    preferSdhCaptionsDeafHardOf: "Utamakan Teks SDH (Tuli/Kurang Dengar)",
    pressAnytimeInTheVideoPlayer: "Tekan \"?\" kapan saja di pemutar video untuk membuka semua pintasan. Klik baris mana pun di bawah dan tekan tombol baru untuk aku-remap (konflik otomatis bertukar).",
    pressKey: "Tekan tombol...",
    privacyVault: "Privasi & Brankas",
    privacyPolicy: "Kebijakan Privasi",
    privateMessageNotifications: "Notifikasi pesan pribadi",
    privateVault: "Brankas Pribadi",
    privateVaultIsTiedToYour: "Brankas Pribadi terikat ke akunmu dan dilindungi oleh PIN Kunci Aplikasi-mu.",
    privateVaultLocked: "Brankas Pribadi terkunci.",
    productUpdates: "Pembaruan produk",
    profileAvatar: "Avatar profil",
    profileLinkCopied: "Tautan profil disalin",
    profilePhoto: "Foto Profil",
    profileQrCode: "Kode QR Profil",
    promotionalContentAndOfferings: "Konten promosi dan penawaran",
    promotions: "Promosi",
    promptRemotePlaybackDevice: "Minta Perangkat Pemutaran Jarak Jauh",
    protanopiaRedWeak: "Protanopia (Lemah Merah)",
    protectAndHideYourSelectedVideos: "Lindungi dan sembunyikan video dan daftar putar pilihanmu",
    qrCodeProfile: "Profil Kode QR",
    queueFlaggedOrSpammyLiveChat: "Antrekan pesan obrolan langsung yang ditandai atau spam untuk persetujuan host sebelum muncul di siaran",
    quickHideFromAllFeeds: "Sembunyikan Cepat dari Semua Umpan",
    quietHoursOn: "Jam Tenang: AKTIF",
    reactionManagement: "Manajemen Reaksi",
    ready: "Siap",
    realTimeActivityPulse1sInterval: "Denyut Aktivitas Nyata-Waktu (Interval 1 dtk)",
    realTimeDeviceScreenSensors: "Sensor Perangkat & Layar Nyata-Waktu",
    receiveNotifications: "Terima Notifikasi",
    receiveNotificationsForNewFollowers: "Terima notifikasi untuk pengikut baru?",
    recommendPotentiallyInterestingContent: "Rekomendasikan konten yang berpotensi menarik",
    recommendationsForYou: "Rekomendasi untukmu",
    recommendedDownloads: "Unduhan yang direkomendasikan",
    recommendedVideos: "Video yang direkomendasikan",
    recommendedWaysToCreate: "Cara yang direkomendasikan untuk membuat",
    redGreenFilter: "Filter Merah/Hijau",
    reduceDownloadQuality: "Kurangi kualitas unduhan",
    reduceSmartDownloadsQuality: "Kurangi kualitas unduhan Cerdas",
    reduceVideoQuality: "Kurangi kualitas video",
    refresh: "Segarkan",
    regenerateRecoveryCodes: "Buat Ulang Kode Pemulihan",
    remappablePlayerShortcuts: "Pintasan Pemutar yang Dapat Di-remap",
    rememberDanmuToggleStatus: "Ingat status alihan danmu",
    rememberPrefsForChannel: "Ingat Preferensi untuk Kanal",
    remindMeToTakeABreak: "Ingatkan aku untuk istirahat",
    remindMeWhenItSTime: "Ingatkan aku saat waktunya tidur",
    reminders: "Pengingat",
    remindersBedtimeMode: "Pengingat & Mode Waktu Tidur",
    remove: "Hapus",
    replies: "Balasan & @",
    report: "Laporkan",
    reportCommunityAudioTrack: "Laporkan trek audio komunitas",
    reportCommunitySubtitleTrack: "Laporkan trek subtitel komunitas",
    reportThisCommunitySubtitle: "Laporkan subtitel komunitas ini",
    reportThisCommunityTrack: "Laporkan trek komunitas ini",
    requestBrowserNotificationPermission: "Minta Izin Notifikasi Browser",
    requireAppPinForTimeContent: "Wajibkan PIN Aplikasi untuk override waktu/konten",
    reset: "Atur Ulang",
    resolution: "Resolusi",
    restoreDefaultKeywords: "Pulihkan Kata Kunci Bawaan",
    revoke: "Cabut",
    revokeOthers: "Cabut yang Lain",
    rightBottomOfImage: "Kanan bawah gambar",
    role: "Peran",
    sample: "Contoh",
    save: "Simpan",
    saveQr: "Simpan QR",
    saved: "Disimpan",
    saving: "Menyimpan...",
    schedule: "Jadwal",
    scheduledDigest: "Ringkasan terjadwal",
    screen: "Layar",
    screenshotAttached: "Tangkapan layar terlampir",
    screenshotMustBe5MbOr: "Tangkapan layar harus 5 MB atau lebih kecil.",
    screenshotQuickSharing: "Berbagi Cepat Tangkapan Layar",
    scrollSpeed: "Kecepatan Gulir",
    sdCard: "Kartu SD",
    sdCardStorageUsed: "Penyimpanan kartu SD terpakai",
    sdhTracksShouldIncludeSoundEffect: "Trek SDH harus menyertakan tag efek suara [seperti ini] atau nama pembicara (NAMA:).",
    searchContentUpdateReminder: "Pengingat pembaruan konten pencarian",
    searchSettings: "Pengaturan pencarian",
    searchSettings_2: "Pengaturan pencarian...",
    seconds: "detik",
    secret: "Rahasia",
    securityAlertsWarnYouAboutUnrecognized: "Peringatan keamanan memperingatkanmu tentang login yang tidak dikenali, perubahan kata sandi, dan perubahan 2FA bahkan saat Jangan Ganggu aktif. Yakin?",
    securityCenter: "Pusat Keamanan",
    seeOriginal: "Lihat Asli",
    seekDuration: "Durasi cari",
    selectFilter: "Pilih filter",
    selectQualityForEveryVideo: "Pilih kualitas untuk setiap video",
    selfServiceTools: "Alat Mandiri",
    sendDanmu: "Kirim danmu",
    sending: "Mengirim...",
    sensorsWatch: "Sensor & Tontonan",
    sent: "Terkirim",
    series: "Serial",
    seriesUpdateReminders: "Pengingat pembaruan serial",
    serviceNotifications: "Notifikasi layanan",
    session: "Sesi",
    set: "Atur",
    setAppLockPinInSettings: "Atur PIN Kunci Aplikasi di Pengaturan",
    setHowLongYouCanScroll: "Atur berapa lama kamu bisa menggulir umpan video Shorts setiap hari",
    setPin: "Atur PIN",
    setUpTotp2fa: "Siapkan TOTP 2FA",
    settings: "Pengaturan",
    settingsCategories: "Kategori pengaturan",
    settingsCategoryNotFound: "Kategori Pengaturan Tidak Ditemukan",
    sfxMasterVolume: "Volume Master SFX",
    share: "Bagikan",
    shortBookmarkDescriptionOptional: "Deskripsi bookmark singkat (opsional)...",
    shortSummaryOfYourFeedback: "Ringkasan singkat masukanmu",
    shortTermProtection: "Perlindungan Jangka Pendek",
    shortsFeedLimit: "Batas umpan Shorts",
    showAQuickShareBarAfter: "Tampilkan bilah bagikan cepat setelah menangkap bingkai video dalam pemutar.",
    showHighlightedChatNoticesWhenViewers: "Tampilkan pemberitahuan obrolan yang disorot saat penonton mencapai tonggak hadiah KuroCoin atau stiker animasi.",
    showSignLanguagePipOverlayWhen: "Tampilkan Overlay PIP Bahasa Isyarat saat tersedia",
    signIn: "Masuk",
    signInRequired: "Perlu Masuk",
    signInToAccount: "Masuk ke Akun",
    signInToCustomizePerChannel: "Masuk untuk menyesuaikan peringatan notifikasi per kanal.",
    signInToImportSubscriptionsOr: "Masuk untuk mengimpor langganan atau daftar putar.",
    signInToManage2faPasskeys: "Masuk untuk mengelola 2FA, passkey, dan sesi perangkat aktif.",
    signInToManageLinkedIdentities: "Masuk untuk mengelola identitas tertaut dan sub-profil.",
    signInToOpenPrivateVault: "Masuk untuk membuka Brankas Pribadi.",
    signLanguage: "Bahasa Isyarat",
    signOut: "Keluar",
    signOutAccount: "Keluar dari akun",
    signedInKurotubeAccountInGood: "Akun KuroTube yang masuk dalam keadaan baik",
    singleEpisode: "Episode Tunggal",
    singleColumnVideoAutoplay: "Putar Otomatis Video Kolom Tunggal",
    singleTapDanmuToLikeOr: "Ketuk sekali danmu untuk menyukai atau melaporkan",
    sleepReminder: "Pengingat Tidur",
    sleepTimer: "Pengatur Waktu Tidur",
    sleepTimerEndedPlaybackPaused: "Pengatur waktu tidur berakhir — pemutaran dijeda.",
    slow: "Lambat",
    small: "Kecil",
    smartDigestQuietHoursWebPush: "Ringkasan Cerdas, Jam Tenang & Push Web",
    snooze10m: "Tunda 10 mnt",
    social: "Sosial",
    someFeaturesMayNotDisplayOn: "Beberapa fitur mungkin tidak tampil di layar karena properti video yang berbeda",
    source: "Sumber",
    speed: "Kecepatan",
    spoilerGuard: "Penjaga Spoiler",
    startPlaybackWhenEnteringVideoDetails: "Mulai pemutaran saat masuk detail video",
    startTime: "Waktu Mulai",
    startTimeHhMm: "Waktu Mulai (JJ:MM)",
    stretch: "Regangkan",
    subject: "Subjek",
    submit: "Kirim",
    submitEncounteredPlaybackIssuesWeLl: "Kirim masalah pemutaran yang ditemui, kami akan perbaiki secepatnya meow~",
    subscriptionReservationNotifications: "Notifikasi langganan/reservasi",
    subscriptions: "Langganan",
    subscriptionsExportedAsOpml: "Langganan diekspor sebagai OPML",
    subtitleAiDubbing: "Subtitel & Dubbing AI",
    subtitleFeedbackMode: "Mode Masukan Subtitel",
    subtitleRepositioning: "Reposisioning subtitel",
    subtitleSettings: "Pengaturan Subtitel",
    subtitles: "Subtitel",
    subtitlesSdhAccessibilityTracks: "Subtitel, SDH & Trek Aksesibilitas",
    suggestVideosIMightLikeTo: "Sarankan video yang mungkin kusukai untuk ditonton di TV.",
    supporterRanksLevelBadges: "Peringkat pendukung & lencana level",
    surfaceColor: "Warna Permukaan",
    switchBetweenHalfFullScreenPlayer: "Beralih antara pemutar setengah/layar penuh via giroskop",
    switchProfileVerifyIdentityOrManage: "Beralih profil, verifikasi identitas, atau kelola status akun",
    takoMascotAnimations: "Animasi Maskot Tako",
    tapDanmuToLikeCopyEtc: "Ketuk danmu untuk menyukai, menyalin, dll.",
    tapHereToManageNotificationSettings: "Ketuk di sini untuk mengelola pengaturan notifikasi untuk setiap kanal yang dilanggan",
    tappingHomeButtonWhileWatchingContinues: "Mengetuk tombol Beranda saat menonton melanjutkan pemutaran di pemutar mini di atas aplikasi lain",
    termsOfService: "Ketentuan Layanan",
    textSizeScaling: "Penskalaan Ukuran Teks",
    thatNicknameIsAlreadyTaken: "Nama panggilan itu sudah dipakai.",
    themeStudioAa451: "Studio Tema (Penjaga Kontras AA 4,5:1)",
    timer: "Pengatur Waktu",
    today: "Hari Ini",
    todaySScreenWatchTime24: "Waktu Layar & Tontonan Hari Ini (24 Jam)",
    toggleCaptions: "Alihkan Teks",
    toggleDanmaku: "Alihkan Danmaku",
    toggleDanmu: "Alihkan Danmu",
    toggleFullscreen: "Alihkan Layar Penuh",
    toggleMute: "Alihkan Bisukan",
    toggleTheaterMode: "Alihkan Mode Teater",
    top: "Teratas",
    topSafeZones: "Zona aman teratas",
    topZones: "ZONA TERATAS",
    totalWatchTimeReal: "TOTAL WAKTU TONTONAN (NYATA)",
    totpCodeToDisable: "Kode TOTP untuk menonaktifkan",
    totpDisabled: "TOTP dinonaktifkan.",
    totpEnabled: "TOTP diaktifkan!",
    touchTargetSize: "Ukuran Target Sentuh",
    translationSubtitles: "Terjemahan & Subtitel",
    triggersKuroMascotBreakSuggestionsDuring: "Memicu saran istirahat maskot Kuro selama menonton terus-menerus",
    tritanopiaBlueWeak: "Tritanopia (Lemah Biru)",
    turnOff: "Matikan",
    turnOffAccountSecurityNotification: "Matikan Notifikasi Keamanan Akun?",
    turnOffBedtimeModeNow: "Matikan Mode Waktu Tidur Sekarang",
    twoFingerDoubleTapToToggle: "Ketuk ganda dua jari untuk mengalihkan danmu",
    uiSoundEffectsKawaiiSfx: "Efek Suara UI (SFX Kawaii)",
    uidCopied: "UID disalin",
    ultraHd: "Ultra HD",
    unblock: "Buka Blokir",
    unblockAll: "Buka Blokir Semua",
    unfollowedUserMessageAlerts: "Peringatan Pesan Pengguna yang Tidak Diikuti",
    unlockWithPasskey: "Buka dengan Passkey",
    unset: "Tidak Diatur",
    untitledPlaylist: "Daftar putar Tanpa Judul",
    updatePassword: "Perbarui Kata Sandi",
    updateReadyReloadToApply: "Pembaruan siap — muat ulang untuk menerapkan!",
    updateRemindersForFollowedCreators: "Pengingat pembaruan untuk kreator yang diikuti",
    updates: "Pembaruan",
    uploadAJpegPngOrWebp: "Unggah foto JPEG, PNG, atau WebP (maks 5 MB). Kamu bisa memotongnya sebelum menyimpan.",
    uploadOverWiFiOnly: "Unggah hanya lewat Wi-Fi",
    uploadServiceNotification: "Notifikasi Layanan Unggahan",
    useJpegPngOrWebpScreenshot: "Gunakan tangkapan layar JPEG, PNG, atau WebP.",
    useSdCard: "Gunakan kartu SD",
    used: "terpakai",
    usedForAgeRestrictedContentVerification: "Digunakan untuk verifikasi konten terbatas usia.",
    valueAddedServiceNotifications: "Notifikasi layanan nilai tambah",
    vaultQuickHideEnabled: "Sembunyikan Cepat Brankas diaktifkan",
    vaultWillAutomaticallyRelockWhenYou: "Brankas akan terkunci otomatis saat kamu meninggalkan halaman ini atau berpindah aplikasi.",
    verificationUnderReview: "Verifikasi Sedang Ditinjau",
    verified: "Terverifikasi",
    verifiedCreatorAccount: "Akun Kreator Terverifikasi",
    verify: "Verifikasi",
    verifyParentalAppLockPin: "Verifikasi PIN Orang Tua / Kunci Aplikasi",
    verifying: "Memverifikasi...",
    vertical: "Vertikal",
    videoAddedToPrivateVault: "Video ditambahkan ke Brankas Pribadi.",
    videoNotes: "Catatan Video",
    videoQualityOnMobileNetworks: "Kualitas video di jaringan seluler",
    videoQualityOnWiFi: "Kualitas video di Wi-Fi",
    videoRemovedFromVault: "Video dihapus dari Brankas.",
    videoShareCode: "Kode Bagikan Video",
    videoSourceDisplaySupportCheck: "Pemeriksaan Dukungan Sumber Video & Tampilan",
    videos: "video",
    videos_2: "Video",
    volumeNormalization: "Normalisasi Volume",
    warmLowFrequencyPunch: "Pukulan frekuensi rendah yang hangat",
    watch: "Tonton",
    watchLater: "Tonton Nanti",
    watchOnTv: "Tonton di TV",
    watchOnTvAlerts: "Peringatan Tonton di TV",
    watchTimeStatistics: "Statistik waktu tontonan",
    watched: "Sudah Ditonton",
    watchedThisWeek: "Ditonton minggu ini",
    watchedToday: "Ditonton hari ini",
    watermarkLivePreview: "Pratinjau Langsung Watermark",
    week: "Minggu",
    weeklyTotal: "Total mingguan",
    whenAutoplayIsEnabledASuggested: "Saat putar otomatis aktif, video yang disarankan akan diputar berikutnya secara otomatis.",
    whenEnabledNoPushNotificationsWill: "Saat aktif, tidak ada notifikasi push yang diterima selama jam Jangan Ganggu",
    whenEnabledSuspectedHarassmentAndInappropriate: "Saat aktif, dugaan pelecehan dan percakapan tidak pantas akan diblokir otomatis",
    whenEnabledWatermarksWillBeAdded: "Saat aktif, watermark akan ditambahkan ke gambar yang diposting di dinamika dan komentar",
    whenEnabledYouWillReceivePush: "Saat aktif, kamu akan menerima notifikasi push saat menggunakan aplikasi",
    whetherToReceiveNotificationsForLikes: "Apakah menerima notifikasi untuk suka dan tindakan serupa",
    whoCanPostComments: "Siapa yang bisa memposting komentar",
    whoCanPostDanmu: "Siapa yang bisa memposting danmu",
    whoCanSendPrivateMessages: "Siapa yang bisa mengirim pesan pribadi",
    wiFiOnly: "Hanya Wi-Fi",
    writeAShortBioOrAnime: "Tulis bio singkat atau kutipan anime...",
    yes: "Ya",
    youAppearOfflineChangesAreSaved: "Kamu tampak luring. Perubahan disimpan lokal dan diantrekan untuk sinkron saat tersambung kembali.",
    youAreOnTheLatestVersion: "Kamu sudah menggunakan versi terbaru (v1.1.8+Stabil.202611292200).",
    youHaveNotSubscribedToAny: "Kamu belum berlangganan kanal apa pun.",
    youWillReceiveNotificationsForComments: "Kamu akan menerima notifikasi komentar, danmu (komentar berjalan), dll. dari orang-orang ini",
    yourChannel: "Kanalmu",
    yourScheduledDailyDigestIsReady: "Ringkasan harian terjadwalmu sudah siap di Notifikasi.",
    zoom: "Perbesar",
    zoomToFillScreen: "Perbesar untuk memenuhi layar",
  },
  actions: {
  },
  dialogs: {
    actionConfirmed: "Tindakan dikonfirmasi!",
    audioEchoWarning: "Peringatan Gema Audio",
    closeContributionModal: "Tutup modal kontribusi",
    closeFeedDialog: "Tutup dialog umpan",
    closeModal: "Tutup modal",
    closeOpmlImportModal: "Tutup modal impor OPML",
    closeShareDialog: "Tutup dialog bagikan",
    confirmKurotubeAction: "Konfirmasi Tindakan KuroTube",
    deleteDocument: "Hapus dokumen",
    deleteEmail: "Hapus surel",
    deleteVocabulary: "Hapus kosakata",
    deviceStorageQuotaIsFullDelete: "Kuota penyimpanan perangkat penuh. Hapus video lokal atau unduhan lama lalu coba lagi.",
    dialog: "Dialog",
    documentDeleted: "Dokumen dihapus",
    emailDeleted: "Surel dihapus",
    externalLinkWarning: "Peringatan Tautan Eksternal",
    failedToRemoveVideo: "Gagal menghapus video.",
    highlightVoteRemoved: "Suara sorotan dihapus.",
    noteDeleted: "Catatan dihapus",
    openDemoModal: "Buka Modal Demo",
    overlaysModalDrawerToastSystem: "Sistem Overlay, Modal, Drawer & Toast:",
    passkeyRegistrationWasCancelledOrFailed: "Pendaftaran passkey dibatalkan atau gagal.",
    removeFromPlaylist: "Hapus dari daftar putar",
    removedFromSaved: "Dihapus dari tersimpan",
    signInToCancelATime: "Masuk untuk membatalkan kapsul waktu.",
    signInToDeleteClips: "Masuk untuk menghapus klip.",
    signInToDeleteComments: "Masuk untuk menghapus komentar.",
    signInToRemoveYourVote: "Masuk untuk menghapus votemu.",
    takoAlwaysMakesSureDialogsLook: "Tako selalu memastikan dialog terlihat rapi di perangkat seluler dan tablet!",
    takoNoticedAnUnexpectedIssueLoading: "Tako menemukan masalah tak terduga saat memuat tampilan ini. Gunakan tindakan di bawah untuk memulihkan.",
    thisIsAKurotubeModalDialog: "Ini adalah dialog modal KuroTube dengan animasi pegas 60FPS yang halus, penguncian scroll, dan tata letak tombol yang konsisten.",
    videoRemovedFromPlaylist: "Video dihapus dari daftar putar.",
    vocabularyDeleted: "Kosakata dihapus.",
    warningQualityLoweredDueToNetwork: "Peringatan: Kualitas diturunkan karena jaringan!",
    youDoNotHavePermissionTo: "Kamu tidak memiliki izin untuk membatalkan kapsul waktu ini.",
    youDoNotHavePermissionTo_2: "Kamu tidak memiliki izin untuk menghapus komentar ini.",
  },
  notifications: {
    simulate: "+ Simulasi",
    allNotificationsCleared: "Semua notifikasi dihapus",
    allNotificationsMarkedAsRead: "Semua notifikasi ditandai sudah dibaca",
    allWatchActivityAndCreatorUpdates: "Semua aktivitas tontonan dan pembaruan kreator akan muncul di sini.",
    browserNotificationPermissionIsDeniedEnable: "Izin notifikasi browser ditolak. Aktifkan di pengaturan situs browsermu.",
    building: "Membangun...",
    bundleIntoDigest: "Gabungkan ke Ringkasan",
    clearAll: "Hapus Semua",
    clearNotifications: "Hapus notifikasi",
    clearSearch: "Hapus Pencarian",
    digestIsCurrentlyPausedOrSnoozed: "Ringkasan saat ini dijeda atau ditunda.",
    digestSnoozedFor2Hours: "Ringkasan ditunda selama 2 jam.",
    hideThisNotification: "Sembunyikan notifikasi ini",
    items: "butir",
    justNow: "Baru saja",
    loadingMoreNotifications: "Memuat notifikasi lainnya...",
    localNotificationPermissionIsAvailableBut: "Izin notifikasi lokal tersedia, tetapi push latar belakang VAPID / FCM tidak dikonfigurasi di runtime lokal ini — push latar belakang jarak jauh saat tertutup membutuhkan deployment server.",
    markAllAsRead: "Tandai semua sudah dibaca",
    markAsUnread: "Tandai belum dibaca",
    moveToDigest: "Pindah ke Ringkasan",
    muteChannel: "Bisukan Kanal",
    newText: "baru",
    newEpisodes: "episode baru",
    newNotificationReceived: "Notifikasi baru diterima!",
    newVideos: "video baru",
    noMatchingResults: "Tidak ada hasil yang cocok",
    noUnreadNotifications: "Tidak ada notifikasi yang belum dibaca",
    notificationHidden: "Notifikasi disembunyikan",
    notificationOptions: "Opsi Notifikasi",
    notificationRemoved: "Notifikasi dihapus",
    notificationSettings: "Pengaturan notifikasi",
    notificationsCleared: "Notifikasi dihapus",
    openFull: "Buka Penuh →",
    optionsMenu: "Menu Opsi",
    priority: "Prioritas",
    priority_2: "Prioritas: ",
    quietHoursActive: "Jam Tenang Aktif",
    quietHoursFormatMustBeHh: "Format jam tenang harus JJ:mm (00:00 - 23:59).",
    readAll: "Baca Semua",
    removeChannelPriority: "Hapus Prioritas Kanal",
    removePriority: "Hapus Prioritas",
    searchNotifications: "Cari Notifikasi",
    searchNotifications_2: "Cari notifikasi...",
    signInToSaveChannelRules: "Masuk untuk menyimpan aturan kanal.",
    signInToYourAccountTo: "Masuk ke akunmu untuk menyimpan preferensi notifikasi.",
    simulateIncomingNotification: "Simulasikan notifikasi masuk",
    smartDigest: "Ringkasan Cerdas",
    snooze2h: "Tunda 2j",
    tapToCollapse: "Ketuk untuk menciutkan",
    thisBrowserAndroidWebviewDoesNot: "Browser / WebView Android ini tidak mendukung Web Notifikasi API. Peringatan tetap akan dikirim ke notifikasi dalam aplikasimu.",
    unread: "Belum Dibaca",
    viewAllNotifications: "Lihat Semua Notifikasi",
    watchNow: "Tonton Sekarang",
    webPushIsReadyToReceive: "Web Push siap menerima notifikasi saat diizinkan.",
  },
  states: {
    aBExperimentNotFound: "Eksperimen A/B tidak ditemukan.",
    aBVariantNotFound: "Varian A/B tidak ditemukan.",
    clipNotFoundOrHiddenBy: "Klip tidak ditemukan atau disembunyikan oleh moderasi.",
    commentOrPhotoCannotBeEmpty: "Komentar atau foto tidak boleh kosong.",
    componentFailedToLoad: "Komponen gagal dimuat",
    danmakuTextCannotBeEmpty: "Teks danmaku tidak boleh kosong.",
    deviceIsStillOfflineCheckWi: "Perangkat masih luring. Periksa Wi-Fi atau mode pesawat.",
    duetRecordingFileIsEmptyOr: "Berkas rekaman duet kosong atau belum direkam.",
    emptyFile0BytesPleaseChoose: "Berkas kosong (0 byte). Pilih berkas video yang sah.",
    failedToChangeRole: "Gagal mengubah peran",
    failedToCopyJson: "Gagal menyalin JSON",
    failedToDownloadFeed: "Gagal mengunduh umpan.",
    failedToExportData: "Gagal mengekspor data: ",
    failedToJoinVoiceChat: "Gagal bergabung ke obrolan suara.",
    failedToLoadBundledDemoVideo: "Gagal memuat aset video demo bawaan",
    failedToLoadImageForCompression: "Gagal memuat gambar untuk kompresi",
    failedToLoadVideoSegment: "Gagal memuat segmen video!",
    failedToLoadXmlFeed: "Gagal memuat umpan XML.",
    failedToOpenMicrophone: "Gagal membuka mikrofon.",
    failedToPublishReactionDuet: "Gagal menerbitkan Duet Reaksi.",
    failedToReadOpmlFile: "Gagal membaca berkas OPML.",
    failedToRecordCardReview: "Gagal merekam ulasan kartu.",
    failedToRunOpmlImport: "Gagal menjalankan impor OPML.",
    failedToSubmitContribution: "Gagal mengirim kontribusi.",
    failedToSubmitHighlightVote: "Gagal mengirim suara sorotan.",
    failedToSubmitReportPleaseSign: "Gagal mengirim laporan. Masuk dulu.",
    failedToSubmitSuggestion: "Gagal mengirim saran.",
    failedToUpdatePlaylist: "Gagal memperbarui daftar putar",
    failedToVote: "Gagal memberi suara.",
    inboxEmpty: "Kotak Masuk Kosong",
    inputWithError: "Input dengan Kesalahan",
    interactiveEventNotFoundForThis: "Acara interaktif tidak ditemukan untuk video ini.",
    kurotubeIsEngineeredWith60fpsPerformance: "KuroTube dirancang dengan performa 60FPS, isolasi Galat Boundary, dukungan multi-bahasa, dan tata letak responsif di ponsel, tablet, desktop, dan layar ultrawide.",
    loadingOembed: "Memuat oEmbed...",
    loadingPlaylists: "Memuat daftar putar...",
    loadingTopicPosts: "Memuat postingan topik...",
    loadingXmlFeed: "Memuat umpan XML...",
    loadingYourStudyDeck: "Memuat deck belajarmu...",
    loading: "Memuat...",
    noCommunityMarkerSuggestionsForThis: "Belum ada saran penanda komunitas untuk video ini.",
    noMomentClipsForThisEpisode: "Belum ada klip momen untuk episode ini",
    noNotesOrBookmarksYet: "Belum ada catatan atau bookmark",
    noPasskeysRegisteredOnThisAccount: "Belum ada Passkey yang terdaftar di akun ini.",
    noPublicItemsAvailableForThis: "Belum ada butir publik yang tersedia untuk umpan ini.",
    noSavedPlaylistsYetCreateYour: "Belum ada daftar putar tersimpan. Buat daftar putar pertamamu di bawah.",
    noSavedVocabularyYet: "Belum Ada Kosakata Tersimpan",
    noVideosFromFollowedChannelsYet: "Belum Ada Video dari Kanal yang Diikuti",
    noVideosInDatabaseYet: "Belum Ada Video di Basis data",
    noteContentOrBookmarkLabelCannot: "Isi catatan atau label bookmark tidak boleh kosong.",
    offlineModeNoInternetConnectionShowing: "Mode Luring — Tidak ada koneksi internet. Menampilkan data lokal yang tersimpan.",
    originalSourceVideoNotFound: "Video sumber asli tidak ditemukan.",
    playlistNameCannotBeEmpty: "Nama daftar putar tidak boleh kosong.",
    playlistNotFound: "Daftar putar tidak ditemukan.",
    schemaValidationFailed: "Validasi skema gagal",
    sourceVideoNotFound: "Video sumber tidak ditemukan.",
    studyCardNotFound: "Kartu belajar tidak ditemukan.",
    suggestionNotFound: "Saran tidak ditemukan.",
    thisPlaylistHasNoVideosYet: "Daftar putar ini belum ada videonya.",
    timeCapsuleCommentCannotBeEmpty: "Komentar kapsul waktu tidak boleh kosong.",
    timeCapsuleNotFound: "Kapsul waktu tidak ditemukan.",
    uploadingContribution: "Mengunggah kontribusi...",
    useVideoOptionsToDownloadOffline: "Gunakan opsi video untuk mengunduh luring.",
    userSessionNotFound: "Sesi pengguna tidak ditemukan.",
    vocabularyEntryNotFound: "Entri kosakata tidak ditemukan.",
    wordOrPhraseCannotBeEmpty: "Kata atau frasa tidak boleh kosong.",
  },
  player: {
    follow: "+ Ikuti",
    msg_1DayAgo: "1 hari yang lalu",
    about: "Tentang",
    active: "aktif",
    adaptsToVideoSourceResolutionScreen: "Menyesuaikan dengan resolusi sumber video & layar",
    advanceLyrics025Seconds: "Majukan lirik 0,25 detik",
    audioDubbingTrack: "Trek Dubbing Audio",
    audioModeActive: "Mode Audio Aktif",
    audioTrackChanged: "Trek audio diubah.",
    authenticationRequired: "Autentikasi diperlukan.",
    backToHome: "Kembali ke Beranda",
    backToMenu: "Kembali ke menu",
    backgroundPlay: "Putar di latar belakang",
    backgroundPlayDisabled: "Putar di latar belakang nonaktif",
    backgroundPlayEnabled: "Putar di latar belakang aktif",
    beTheFirstToComment: "Jadi yang pertama berkomentar!",
    beTheFirstToSuggest: "Jadi yang pertama menyarankan",
    bedtimeModeActiveAutoplayPaused: "Mode waktu tidur aktif — putar otomatis dijeda.",
    best560SecondHighlightMomentsStraight: "Momen sorotan terbaik 5–60 detik langsung dari pemutar asli",
    bookmarkSaved: "Bookmark disimpan!",
    brightness: "Kecerahan",
    browserWirelessDisplayPickerAvailable: "Pemilih tampilan nirkabel browser tersedia.",
    bufferingVideo: "Mem-buffer video",
    by: "oleh",
    canvasStreamIsNotSupportedOn: "Siaran kanvas tidak didukung di perangkat ini.",
    captionFileIsInvalidAndCould: "Berkas teks tidak sah dan tidak dapat diuraikan sepenuhnya.",
    cardTitleEGCharacterName: "Judul kartu (mis. Nama karakter, judul OST...)",
    castTargetPromptCompleted: "Prompt target cast selesai.",
    cellularNetworkDetectedChoosePlaybackQuality: "Jaringan seluler terdeteksi — pilih kualitas pemutaran.",
    character: "Karakter",
    checkingAudioDubbingTracks: "Memeriksa trek dubbing audio...",
    clearScreen: "Bersihkan Layar",
    clearSearch: "Hapus pencarian",
    clearXRaySearch: "Hapus pencarian X-Ray",
    clipContainsSpoilers: "Klip Mengandung Spoiler",
    clipDeleted: "Klip dihapus.",
    clipLinkCopiedToClipboard: "Tautan klip disalin ke clipboard!",
    clip: "Klip:",
    clippedBy: "Diklip oleh",
    closeCard: "Tutup kartu",
    closeComments: "Tutup komentar",
    closeDescription: "Tutup deskripsi",
    closeDetails: "Tutup detail",
    closeEndScreen: "Tutup Layar Akhir",
    closeFeedback: "Tutup masukan",
    closeLyricsPanel: "Tutup panel lirik",
    closeMenu: "Tutup menu",
    closeMiniplayer: "Tutup miniplayer",
    closeSignLanguageWindow: "Tutup jendela bahasa isyarat",
    closeXRay: "Tutup X-Ray",
    commentDeleted: "Komentar dihapus",
    commentPosted: "Komentar diposting!",
    commentReported: "Komentar dilaporkan",
    communityClips: "Klip Komunitas",
    communityTrackContributors: "Kontributor Trek Komunitas",
    containsSpoiler: "Mengandung Spoiler",
    containsSpoilers: "Mengandung Spoiler",
    contributionsHub: "Hub Kontribusi →",
    copyFailed: "Penyalinan gagal",
    createShortNow: "Buat Pendek Sekarang",
    creatorAuthenticationRequired: "Autentikasi kreator diperlukan.",
    creatorsCanUploadLrcEnhancedLrc: "Kreator dapat mengunggah berkas .LRC, LRC yang Ditingkatkan (<mm:ss.xx>), atau .VTT lewat Manajer Trek Studio.",
    dailyShortsLimitReached: "Batas Harian Shorts Tercapai",
    danmakuIsDisabledByTheCreator: "Danmaku dinonaktifkan oleh kreator.",
    danmuColor: "Warna Danmu:",
    danmuCopied: "Danmu disalin",
    danmuDisabled: "Danmu Nonaktif",
    danmuLiked: "Danmu disukai",
    danmuPosted: "Danmu diposting!",
    danmuReported: "Danmu dilaporkan",
    danmuSent: "Danmu terkirim!",
    danmuUnliked: "Danmu batal disukai",
    defaultView: "Tampilan Bawaan",
    delayLyrics025Seconds: "Tunda lirik 0,25 detik",
    describeTypoTranslationFixOrTiming: "Jelaskan salah ketik, perbaikan terjemahan, atau offset waktu...",
    describeYourFeedbackOrIssue: "Jelaskan masukan atau masalahmu...",
    dislike: "Tidak Suka",
    dismissReminder: "Tutup pengingat",
    donTRecommendThisChannel: "Jangan rekomendasikan kanal ini",
    downloadBlockedWiFiOnlyDownload: "Unduhan diblokir: Kebijakan unduhan hanya Wi-Fi aktif di seluler.",
    editedApprovedByOwner: "Diedit & disetujui oleh pemilik.",
    embedUnavailable: "Sematkan Tidak Tersedia",
    embeddingIsNotAllowedForThis: "Penyematan tidak diizinkan untuk video ini.",
    endS: "Akhir (d)",
    endSeconds: "Akhir (detik)",
    endScreenRecommendations: "Rekomendasi Layar Akhir",
    endTimeMustBeGreaterThan: "Waktu akhir harus lebih besar dari waktu mulai.",
    enterParentalPin: "Masukkan PIN Orang Tua",
    errorLoadingMedia: "Kesalahan memuat media.",
    exitFullscreen: "Keluar dari layar penuh",
    exitFullscreenKaraokeView: "Keluar dari tampilan karaoke layar penuh",
    expandPlayer: "Perluas pemutar",
    factDescriptionOrContextForThis: "Deskripsi fakta atau konteks untuk stempel waktu ini...",
    failedSendingFeedback: "Gagal mengirim masukan",
    failedToCancelTimeCapsule: "Gagal membatalkan kapsul waktu.",
    failedToCaptureVideoFrame: "Gagal menangkap bingkai video.",
    failedToCreateScreenshotImageFile: "Gagal membuat berkas gambar tangkapan layar.",
    failedToDeleteClip: "Gagal menghapus klip.",
    failedToLoadEmbedPlayer: "Gagal memuat pemutar sematan.",
    failedToLoadLyricsFile: "Gagal memuat berkas lirik.",
    failedToLoadLyricsTrack: "Gagal memuat trek lirik.",
    failedToLoadShortVideo: "Gagal memuat video Pendek",
    failedToPostComment: "Gagal memposting komentar",
    failedToRecordVideoLoop: "Gagal merekam putaran video.",
    failedToRestartInteractiveStoryPath: "Gagal memulai ulang jalur cerita interaktif.",
    failedToSaveNote: "Gagal menyimpan catatan.",
    failedToSaveOffline: "Gagal menyimpan luring",
    failedToScheduleTimeCapsule: "Gagal menjadwalkan kapsul waktu.",
    failedToSendXRaySuggestion: "Gagal mengirim saran X-Ray.",
    failedToUpdateTimeCapsule: "Gagal memperbarui kapsul waktu.",
    featuredClip: "Klip Unggulan",
    follow_2: "Ikuti",
    followYourFavoriteCreatorsSoTheir: "Ikuti kreator favoritmu agar video pendek mereka muncul di tab ini.",
    followers: "Pengikut",
    following: "Mengikuti",
    frameSavedToDevice: "Bingkai disimpan ke perangkat.",
    fullscreen: "Layar Penuh",
    fullscreenKaraokeMode: "Mode karaoke layar penuh",
    fullscreenKaraokeMode_2: "Mode Karaoke Layar Penuh",
    hiddenFromRecommendations: "Disembunyikan dari rekomendasi",
    highlights: "Sorotan",
    highlightsReelFinishedPlaying: "Reel Sorotan selesai diputar.",
    includeActiveSubtitleOverlay: "Sertakan overlay subtitel aktif",
    instrumentalMode: "Mode Instrumental",
    instrumentalUnavailable: "Instrumental Tidak Tersedia",
    invalidCaptionFile: "Berkas teks tidak sah:",
    invalidVideoId: "ID video tidak sah.",
    invalidXRayCardCategory: "Kategori kartu X-Ray tidak sah.",
    invalidXRayCardImageUrl: "URL gambar kartu X-Ray tidak sah.",
    jumpTo: "Lompat ke",
    kurotubeClip: "Klip KuroTube",
    likeClip: "Sukai klip",
    likeShort: "Sukai Pendek",
    linkCopiedToClipboard: "Tautan disalin ke clipboard",
    linkMustBeAValidHttp: "Tautan harus berupa URL http(s) yang sah atau rute internal (/tonton/...).",
    loadingAndParsingLyrics: "Memuat dan menguraikan lirik...",
    loadingKurotubeEmbedPlayer: "Memuat pemutar sematan KuroTube...",
    loadingKurotubeShorts916: "Memuat KuroTube Shorts 9:16...",
    loadingSubtitleLanguages: "Memuat bahasa subtitel...",
    loadingVideo: "Memuat video...",
    locationSetting: "Lokasi / Pengaturan",
    lockScreen: "Kunci layar",
    lockedTapLock: "Terkunci • Ketuk kunci",
    loopMax5s: "Putar Ulang (Maks 5 dtk)",
    loopDuration: "Durasi Putar Ulang",
    loopThisLine: "Putar Ulang Baris Ini:",
    lyrics: "Lirik",
    lyricsFileContentIsEmptyOr: "Isi berkas lirik kosong atau tidak dapat dibaca.",
    lyricsFormatWarnings: "Peringatan Format Lirik",
    manageTimeSettings: "Kelola Pengaturan Waktu",
    markDanmuAsSpoiler: "Tandai Danmu sebagai Spoiler",
    markdownNoteSaved: "Catatan Markdown disimpan!",
    markedAsNotInterested: "Ditandai sebagai Tidak Tertarik",
    mediarecorderRecordingIsNotSupportedOn: "Perekaman MediaRecorder tidak didukung di browser ini.",
    minimizeToMiniplayer: "Perkecil ke Miniplayer",
    musicOst: "Musik / OST",
    newText: "Baru",
    nextEpisode: "Episode berikutnya",
    noCastDevicesFoundOnCurrent: "Tidak ada perangkat Cast yang ditemukan di jaringan saat ini.",
    noClipsPublishedYet: "Belum ada klip yang diterbitkan",
    noInstrumentalAudioTrackProvidedBy: "Tidak ada trek audio instrumental yang disediakan kreator.",
    noLiveShortsRightNow: "Tidak Ada Shorts Langsung Saat Ini",
    noLyricsTrackYet: "Belum ada trek lirik",
    noMessagesInTheWaitingRoom: "Belum ada pesan di ruang tunggu. Sapa kreator dan penonton lain!",
    noNativeCastReceiverAvailableIn: "Tidak ada penerima Cast asli yang tersedia di WebView ini.",
    noShortsFromFollowedChannelsYet: "Belum Ada Shorts dari Kanal yang Diikuti",
    noSyncedLyricsHaveBeenAdded: "Belum ada lirik tersinkron yang ditambahkan ke video ini.",
    noValidTimestampedLyricLinesFound: "Tidak ada baris lirik berstempel waktu yang sah ditemukan di trek ini.",
    noXRayCardsMatchYour: "Tidak ada kartu X-Ray yang cocok dengan filtermu.",
    notInterested: "Tidak tertarik",
    noteTheCreatorHasNotUploaded: "Catatan: Kreator belum mengunggah trek audio instrumental khusus untuk video ini.",
    nowShowing: "SEDANG TAYANG",
    onlyTheVideoOwnerCanEdit: "Hanya pemilik video yang dapat mengedit kartu X-Ray resmi.",
    onlyTheVideoOwnerCanModerate: "Hanya pemilik video yang dapat memoderasi saran kartu X-Ray.",
    openAnyVideoAndPressThe: "Buka video apa pun dan tekan tombol Klip di pemutar untuk memangkas segmen 5–60 detik.",
    openSourceVideo: "Buka Video Sumber",
    original: "Asli",
    originalAudio: "Audio asli",
    originalAudio_2: "Audio Asli",
    originalBy: "Asli oleh ",
    originalVideo: "Video Asli",
    originalVideoResolutionStream: "Siaran resolusi video asli",
    ownerDisabledCapturesForThisVideo: "Pemilik menonaktifkan tangkapan untuk video ini.",
    pauseVideo: "Jeda video",
    pictureInPictureIsDisabledIn: "Gambar-dalam-Gambar dinonaktifkan di Pengaturan Pemutaran.",
    pictureInPictureUnavailable: "Gambar-dalam-Gambar tidak tersedia",
    playClipSegment: "Putar Segmen Klip",
    playShort: "Putar Pendek",
    playVideo: "Putar video",
    playbackEnded: "Pemutaran berakhir.",
    playbackFeedbackSubmitted: "Masukan pemutaran dikirim!",
    playbackPosition: "Posisi pemutaran",
    playerSettings: "Pengaturan pemutar",
    playingVideo: "Memutar video.",
    position: "Posisi",
    premiereLive: "Tayang perdana Langsung",
    premiereWaitingRoom: "RUANG TUNGGU Tayang perdana",
    preparingMedia: "Menyiapkan media...",
    quickShare: "Bagikan Cepat",
    readyToScanForRemotePlayback: "Siap memindai untuk Pemutaran Jarak Jauh / tampilan eksternal.",
    recordedLoopOutputIsEmptyEnsure: "Output putaran yang direkam kosong. Pastikan video sedang diputar dan mendukung CORS.",
    reference: "Referensi",
    rejectedByVideoOwner: "Ditolak oleh pemilik video.",
    releaseToMinimize: "Lepas untuk Memperkecil",
    resetLyricsOffset: "Atur ulang offset lirik",
    resizeSignLanguageWindow: "Ubah ukuran jendela bahasa isyarat",
    restart: "Mulai Ulang",
    retakeFrame: "Ambil Ulang Bingkai",
    revealClip: "Tampilkan Klip",
    revealVideo: "Tampilkan Video",
    sceneXRay: "X-Ray Adegan",
    scheduledPremiere: "Tayang perdana terjadwal:",
    screenLockedTapLockToUnlock: "Layar terkunci. Ketuk kunci untuk membuka.",
    screenshotFrame: "Bingkai tangkapan layar",
    screenshotQuickSharingIsActive: "Berbagi Cepat Tangkapan Layar aktif",
    searchCharactersVoiceActorsMusicOr: "Cari karakter, pengisi suara, musik, atau trivia...",
    searchClipTitleSourceVideoOr: "Cari judul klip, video sumber, atau kreator...",
    searchClips: "Cari klip",
    searchShorts: "Cari Shorts",
    searchTitleCreatorOrTag: "Cari judul, kreator, atau #tag...",
    segments: "Segmen",
    selectAudioTrack: "Pilih Trek Audio",
    selectLyricsTrack: "Pilih trek lirik",
    selectSubtitles: "Pilih Subtitel",
    send: "Kirim",
    sendComment: "Kirim komentar",
    sendFeedback: "Kirim masukan",
    sendShortsFeedback: "Kirim Masukan Shorts",
    sent: "Terkirim!",
    settingsMenu: "Menu pengaturan",
    shareClip: "Bagikan klip",
    shortDescription: "Deskripsi Pendek",
    shortNotFound: "Pendek Tidak Ditemukan",
    shortSubtitleOptionalEGCv: "Subtitel pendek (opsional, mis. CV: Hiroshi Kamiya)",
    shortXRayCardDescriptionIs: "Deskripsi kartu X-Ray pendek wajib diisi.",
    shortsOptions: "Opsi Shorts",
    shortsVideoOptions: "Opsi Video Shorts",
    showAllShorts: "Tampilkan Semua Shorts",
    showScreenUi: "Tampilkan UI Layar",
    showShort: "Tampilkan Pendek",
    showUi: "Tampilkan UI",
    sign: "Tanda",
    signInToBlock: "Masuk untuk memblokir",
    signInToFollow: "Masuk untuk mengikuti",
    signInToLikeClips: "Masuk untuk menyukai klip.",
    signInToReact: "Masuk untuk bereaksi",
    signInToReport: "Masuk untuk melaporkan",
    signInToSaveStoryChoices: "Masuk untuk menyimpan pilihan cerita.",
    signInToSendPremiereChat: "Masuk untuk mengirim obrolan Tayang perdana.",
    signInWithAnActiveAccount: "Masuk dengan akun aktif untuk mengelola kartu X-Ray.",
    signInWithAnActiveAccount_2: "Masuk dengan akun aktif untuk mengirim saran kartu X-Ray.",
    signLanguageInterpreter: "Juru Bahasa Isyarat",
    signLanguageWindowUseArrowKeys: "Jendela Bahasa Isyarat (gunakan tombol panah untuk bergerak)",
    skip: "Lewati",
    sleepModeActiveAutoPlayPaused: "Mode tidur aktif — putar otomatis dijeda.",
    sleepTimerFinishedPlaybackPaused: "Pengatur waktu tidur selesai, pemutaran dijeda.",
    spoilerGuardActiveTapToReveal: "Spoiler Guard aktif — ketuk video untuk menampilkan",
    spoilerGuardIsHidingThisShort: "Spoiler Guard menyembunyikan Pendek ini untuk melindungi pengalaman menontonmu.",
    spoilerHeavyVideo: "Video Penuh Spoiler",
    startS: "Mulai (d)",
    startAndEndTimesMustBe: "Waktu mulai dan akhir harus berupa angka non-negatif.",
    stopLoop: "Hentikan Putar Ulang",
    style: "Gaya:",
    subOff: "Sub Nonaktif",
    submitToModerationQueue: "Kirim ke Antrean Moderasi",
    submittingSuggestion: "Mengirim Saran...",
    subtitleFeedback: "Masukan Subtitel",
    subtitleFeedbackSent: "Masukan subtitel terkirim!",
    subtitlesChanged: "Subtitel diubah.",
    subtitlesOff: "Subtitel nonaktif",
    suggestCard: "Sarankan Kartu",
    suggestXRayCardToCreator: "Sarankan Kartu X-Ray ke Kreator",
    switchToVideo: "Beralih ke Video",
    switchedBackToOriginalVocals: "Kembali ke vokal asli",
    switchedToOriginalAudioText: "Beralih ke audio & teks asli",
    syncAdjustment: "Penyesuaian Sinkron",
    syncedLyricsKaraoke: "Lirik Tersinkron & Karaoke",
    syncedLyricsKaraokeMode: "Mode Lirik Tersinkron & Karaoke",
    tapPlayToStartPlayback: "Ketuk Putar untuk memulai pemutaran",
    tapToReveal: "Ketuk untuk menampilkan",
    tapToRevealClip: "Ketuk untuk Menampilkan Klip",
    tapToRevealThisXRay: "Ketuk untuk menampilkan info X-Ray ini",
    theVideoOwnerDisabledFrameLoop: "Pemilik video menonaktifkan tangkapan bingkai & putaran untuk video ini.",
    theaterMode: "Mode Teater",
    thisSdhSubtitleTrackHasA: "Trek subtitel SDH ini memiliki format stempel waktu yang rusak atau tidak sah.",
    thisVideoDoesNotHaveAny: "Video ini belum memiliki trek bahasa subtitel apa pun.",
    thisVideoIsMarkedAsSpoiler: "Video ini ditandai penuh spoiler oleh kreatornya.",
    thisVideoOnlyProvidesOriginalAudio: "Video ini hanya menyediakan audio asli tanpa trek audio dubbing tambahan.",
    thisWebviewDoesNotExposeNative: "WebView ini tidak mengekspos Remote Playback API asli. Salin tautan di bawah untuk membukanya di TV atau pemutar eksternal.",
    timeCapsuleCancelled: "Kapsul waktu dibatalkan.",
    timeCapsuleScheduled: "Kapsul waktu dijadwalkan!",
    timeCapsuleUpdated: "Kapsul waktu diperbarui.",
    toChat: "Ke Obrolan",
    toggleSignLanguagePip: "Alihkan PiP Bahasa Isyarat",
    toggleSubtitles: "Alihkan subtitel",
    translation: "Terjemahan",
    trending: "Tren",
    tryAgain: "Coba Lagi",
    unavailable: "Tidak tersedia",
    unlockScreen: "Buka kunci layar",
    unlockViaLevelOrCoinShop: "Buka lewat Level atau Toko Koin",
    unlockWithPin: "Buka dengan PIN",
    unmute: "Bunyikan",
    upNext: "Berikutnya",
    uploaded: "Diunggah",
    verifiedCreator: "Kreator Terverifikasi",
    verifyPinExtend: "Verifikasi PIN & Perpanjang",
    videoEnded: "Video berakhir",
    videoFailedToLoadCheckConnection: "Video gagal dimuat. Periksa koneksi atau muat ulang.",
    videoFramePreview: "Pratinjau bingkai video",
    videoIsNotReadyToCapture: "Video belum siap ditangkap.",
    videoLoopSaved: "Putaran video disimpan.",
    videoMiniplayer: "Miniplayer video",
    videoPaused: "Video dijeda",
    videoPaused_2: "Video dijeda.",
    videoPlaying: "Video sedang diputar",
    videoQuality: "Kualitas video",
    videoSceneXRay: "X-Ray Adegan Video",
    videoSourceDoesNotAllowCanvas: "Sumber video tidak mengizinkan perekaman kanvas (CORS).",
    videoSourceIsRestrictedByCors: "Sumber video dibatasi oleh CORS sehingga bingkai tidak dapat diekspor.",
    viewOriginal: "Lihat Asli",
    viewReset: "Atur Ulang Tampilan",
    vocalsOffInstrumental: "Vokal: Nonaktif (Instrumental)",
    voiceActor: "Pengisi Suara",
    volume: "Volume",
    waitingRoomActive: "Ruang Tunggu Aktif",
    watchFull: "Tonton Penuh",
    watchLater: "Tonton nanti",
    watchOnKurotube: "Tonton di KuroTube",
    watchPartyRoom: "Ruang Pesta Tontonan",
    watching: "menonton",
    webpCompact: "WebP (Ringkas)",
    willPauseAtEndOfEpisode: "Akan dijeda di akhir episode",
    writeAComment: "Tulis komentar...",
    writeALiveChatMessage: "Tulis pesan obrolan langsung...",
    xRayCardSuggestionNotFound: "Saran kartu X-Ray tidak ditemukan.",
    xRayCardSuggestionSentTo: "Saran kartu X-Ray dikirim ke antrean tinjauan kreator.",
    xRayCardTitleIsRequired: "Judul kartu X-Ray wajib diisi.",
    xRayCardTitleMustBe: "Judul kartu X-Ray harus 80 karakter atau kurang.",
    xRayVideoInfo: "Info Video X-Ray",
  },
  downloads: {
    allOfflineVideosRemoved: "Semua video luring dihapus",
    allOfflineVideosWereRemovedDownload: "Semua video luring dihapus. Unduh video favoritmu untuk ditonton tanpa data seluler.",
    deleteAllDownloadedVideos: "Hapus semua video yang diunduh?",
    downloadPausedBecauseDownloadOverWi: "Unduhan dijeda karena \"Unduh lewat Wi-Fi saja\" aktif di koneksi seluler.",
    downloaded: "Diunduh",
    downloads: "Unduhan",
    fileSize: "Ukuran Berkas",
    formatCodec: "Format & Codec",
    free: "Gratis",
    internalAppStorage: "Penyimpanan Aplikasi Internal",
    loadingMoreDownloadedVideos: "Memuat video yang diunduh lainnya...",
    manage: "Kelola",
    noDownloadedVideosYet: "Belum Ada Video yang Diunduh",
    noOfflineVideosToPlay: "Tidak ada video luring untuk diputar",
    offlineDemoDownloadsRestored: "Unduhan demo luring dipulihkan",
    offlineFileDetails: "Detail Berkas Luring",
    offlineVideoOptions: "Opsi video luring",
    playAll: "Putar Semua",
    playOfflineVideo: "Putar Video Luring",
    playingOffline: "Memutar luring",
    removeFromOfflineStorage: "Hapus dari Penyimpanan Luring",
    restoreOfflineDemoCollection: "Pulihkan Koleksi Demo Luring",
    smartRecommendedDownloads: "Unduhan Cerdas yang Direkomendasikan",
    storage: "Penyimpanan",
    targetQuality: "Kualitas Target",
    title: "Judul",
    videosBelowCanBePlayedAnytime: "Video di bawah dapat diputar kapan saja tanpa koneksi internet atau data seluler.",
    wiFiOnlyOn: "Hanya Wi-Fi Aktif",
    yesDeleteAll: "Ya, Hapus Semua",
  },
  community: {
    attachment: "[Lampiran]",
    add: "+ Tambah",
    addWatchlist: "+ Tambah Daftar Tonton",
    msg_1Hour: "+1 Jam",
    msg_30Coins: "+30 Koin",
    msg_1TapFill: "Isi 1-Ketukan",
    msg_100Completed: "100% selesai",
    msg_15Seconds: "15 detik",
    msg_2DaysAgo: "2 hari yang lalu",
    msg_25VotingOptions: "2–5 opsi voting",
    msg_30Seconds: "30 detik",
    msg_5DaysAgo: "5 hari yang lalu",
    msg_5Seconds: "5 detik",
    msg_60Seconds: "60 detik",
    accept: "Terima",
    acceptRequest: "Terima permintaan",
    accountIsRestricted: "Akun dibatasi.",
    activeTitles: "Judul Aktif",
    addAShortNoteOptional: "Tambah catatan singkat (opsional)...",
    addChannels: "Tambah Kanal",
    addPoll: "Tambah jajak pendapat",
    addToCategory: "Tambah ke kategori",
    addToPlaylist: "Tambah ke Daftar putar",
    addYourQuoteComment: "Tambah komentar kutipanmu...",
    addedToWatchLater: "Ditambahkan ke Tonton Nanti",
    airing: "SEDANG TAYANG",
    airingNow: "Sedang Tayang",
    allHours: "Semua Jam",
    allSubscriptions: "Semua langganan",
    allowFollowersToParticipateBySending: "Izinkan pengikut berpartisipasi dengan mengirim postingan dan balasan",
    allowFollowersToSubmitPostsIn: "Izinkan pengikut mengirim postingan di tab Postinganmu",
    analytics: "Analitik",
    animatedGifBannerUploaded: "Banner GIF animasi diunggah!",
    animationAndSeriesCollectionsCuratedBy: "Koleksi animasi dan serial yang dikurasi oleh kreator.",
    animeSeries: "Anime / Serial",
    animeFanClubsCuratedTopicsChat: "Klub penggemar anime, topik terkurasi, ruang obrolan & acara pesta tontonan.",
    appearanceIdentityStudioLinks: "Tampilan, identitas & tautan studio",
    approved50Exp: "Disetujui (+50 EXP)",
    archiveChat: "Arsipkan obrolan",
    attachImage: "Lampirkan gambar",
    attachKurotubeVideo: "Lampirkan video KuroTube",
    attachPhoto: "Lampirkan foto",
    attachVideo: "Lampirkan video",
    attachedVideo: "Video terlampir",
    attachment_2: "Lampiran",
    audioDubbing: "Dubbing Audio",
    autoPublish: "Terbitkan otomatis",
    autoPublishSchedule: "Jadwal Terbitkan Otomatis",
    automaticallySyncedForEveryVideoAnd: "Disinkronkan otomatis untuk setiap video dan Pendek yang kamu tonton.",
    avatarUpdated: "Avatar diperbarui!",
    backToCircleDirectory: "Kembali ke Direktori Lingkaran",
    backToMessagesList: "Kembali ke daftar pesan",
    backToProfileMenu: "Kembali ke Menu Profil",
    backToSeriesHub: "Kembali ke Hub Serial",
    backToToday: "Kembali ke Hari Ini",
    banFromCircle: "Blokir dari Lingkaran",
    bannedMembers: "Anggota yang Diblokir",
    bannerSafeArea: "Area Aman Banner",
    beFriendlyRespectFellowMembersNo: "Bersikap ramah & hormati sesama anggota\\nTanpa spoiler tanpa tag",
    beFriendlyAndRespectFellowMembers: "Bersikap ramah dan hormati sesama anggota.",
    blockUser: "Blokir pengguna",
    bookmarkFavoriteTimestamp: "Bookmark stempel waktu favorit",
    bookmarkMomentStartSec: "Bookmark Momen Mulai (dtk)",
    braveSoulGoForgeThoseTrending: "Jiwa berani! Ayo buat komentar tren itu!",
    broadcasts: "siaran",
    byPopularity: "Berdasarkan popularitas",
    calendar: "Kalender",
    cannotSanctionTheCircleOwner: "Tidak dapat memberi sanksi pada pemilik Lingkaran.",
    cannotSendMessageDueToAn: "Tidak dapat mengirim pesan karena ada blokir aktif.",
    cannotStartAConversationBecauseOne: "Tidak dapat memulai percakapan karena satu pihak memblokir pihak lain.",
    canvasIsUnavailableInNonBrowser: "Kanvas tidak tersedia di lingkungan non-browser.",
    capsuleTimezone: "Zona waktu kapsul",
    categories: "Kategori",
    categoriesMenu: "Menu kategori",
    categoriesOfChannels: "Kategori kanal",
    categorizeThisChannelForEasierAccess: "Kategorikan kanal ini untuk akses yang lebih mudah",
    categoryDeleted: "Kategori dihapus.",
    categoryFilter: "Filter kategori:",
    categoryNameCannotBeEmpty: "Nama kategori tidak boleh kosong.",
    categoryOptions: "Opsi kategori",
    categoryTitle: "Judul kategori...",
    categoryUpdated: "Kategori diperbarui!",
    ch: "ch",
    changeBanner: "Ubah Banner",
    changeWatchlistStatus: "Ubah status daftar tonton",
    channelBannerUpdated: "Banner kanal diperbarui!",
    channelBio: "Bio Kanal",
    channelBioMax3000Words: "Bio kanal maks 3000 kata",
    channelCategoriesUpdated: "Kategori kanal diperbarui!",
    channelClub: "Klub Kanal",
    channelCommunityLinkCopiedToClipboard: "Tautan komunitas kanal disalin ke clipboard!",
    channelDisplayName: "Nama tampilan kanal",
    channelIdentity: "Identitas Kanal",
    channelLinkCopiedToClipboard: "Tautan kanal disalin ke clipboard!",
    channelName: "Nama Kanal",
    channelNameCannotBeEmpty: "Nama kanal tidak boleh kosong",
    channelNotFound: "Kanal Tidak Ditemukan",
    channelSavedToCategory: "Kanal disimpan ke kategori!",
    channelUrl: "URL Kanal",
    channels: "kanal",
    channelsSelected: "kanal dipilih",
    channelsYouFollowAreHiddenFrom: "Kanal yang kamu ikuti disembunyikan dari pengunjung",
    chatAttachment: "Lampiran obrolan",
    chatRoomIsQuietSayHello: "Ruang obrolan sepi. Sapa anggota!",
    chatRoomModerationRules: "Moderasi & Aturan Ruang Obrolan",
    chatRooms: "Ruang Obrolan",
    choosePhotoFromDevice: "Pilih foto dari perangkat",
    chooseVideoToSend: "Pilih Video untuk Dikirim",
    circleBanRemoved: "Blokir Lingkaran dihapus.",
    circleCategory: "Kategori Lingkaran",
    circleInviteCode: "Kode Undangan Lingkaran",
    circleModerationSettingsSaved: "Pengaturan moderasi Lingkaran disimpan!",
    circleName: "Nama Lingkaran",
    circleNameIsRequired: "Nama Lingkaran wajib diisi.",
    circleNotFound: "Lingkaran tidak ditemukan.",
    circleOwnerCannotLeaveBeforeDeleting: "Pemilik Lingkaran tidak dapat keluar sebelum menghapus atau mentransfer kepemilikan.",
    circleRules: "Aturan Lingkaran",
    circleRules1PerLine: "Aturan Lingkaran (1 per baris)",
    circlesCommunities: "Lingkaran & Komunitas",
    claimEpisodeTranslationOrVoiceDubbing: "Klaim misi terjemahan episode atau dubbing suara, unggah trekmu, dan dapatkan hadiah guild setelah persetujuan kreator.",
    claimedBy: "Diklaim oleh",
    classicBroadcastAlmanac: "Almanak Siaran Klasik",
    clipsMoments: "Klip & Momen",
    closeComposer: "Tutup penyusun",
    closeForm: "Tutup formulir",
    closeImage: "Tutup gambar",
    closeOptions: "Tutup opsi",
    closePreview: "Tutup Pratinjau",
    collapseReplies: "Ciutkan balasan",
    collectionOfVideosYouHaveLiked: "Koleksi video yang kamu sukai.",
    commentCannotBeEmpty: "Komentar tidak boleh kosong.",
    commentOptions: "Opsi komentar",
    commentsDanmaku: "Komentar / Danmaku",
    commentsAreTurnedOffByThe: "Komentar dimatikan oleh kreator untuk video ini.",
    communityRequested: "Diminta komunitas",
    communityScoreDistribution: "Distribusi Skor Komunitas",
    communitySettings: "Pengaturan komunitas",
    completed: "Selesai",
    connectedLinks: "Tautan Terhubung",
    contextNoteOrTranslationStyle: "Catatan konteks atau gaya terjemahan...",
    contributionNotFound: "Kontribusi tidak ditemukan.",
    contributionsAreDisabledByTheVideo: "Kontribusi dinonaktifkan oleh pemilik video.",
    conversationArchived: "Percakapan diarsipkan.",
    conversationNotFound: "Percakapan tidak ditemukan.",
    conversations: "Percakapan",
    copyInviteCode: "Salin kode undangan",
    create: "Buat",
    createCategory: "Buat kategori",
    createCircle: "Buat Lingkaran",
    createGroup: "Buat Grup",
    createGroupChat: "Buat obrolan grup",
    createGroupChatMax50: "Buat Obrolan Grup (Maks 50)",
    createNewChatRoom: "Buat Ruang Obrolan Baru",
    createNewCommunityCircle: "Buat Lingkaran Komunitas Baru",
    createNewPlaylist: "Buat daftar putar baru",
    createPoll: "Buat jajak pendapat",
    createPoll_2: "Buat Jajak Pendapat",
    createPost: "Buat postingan",
    createTrackQuest: "Buat Misi Trek",
    createYourFirstCircleForAnime: "Buat Lingkaran pertamamu untuk anime, topik diskusi, atau klub penggemar kanal!",
    creatorViewerOnKurotube: "Kreator & penonton di KuroTube.",
    creatorLiveStreamsWillAppearHere: "Siaran langsung kreator akan muncul di sini secara otomatis.",
    creatorQuickTemplates: "Template Cepat Kreator",
    curatedMultiSeasonEpisodesAutoTracked: "Episode multi-musim terkurasi, progres yang dilacak otomatis, dan manajemen daftar tonton.",
    curatedVideoAndAnimationCreatorOn: "Kreator video dan animasi terkurasi di KuroTube.",
    daytime: "Siang Hari",
    decline: "Tolak",
    declineRequest: "Tolak permintaan",
    deleteCategory: "Hapus kategori",
    deleteComment: "Hapus komentar",
    deleteMessage: "Hapus pesan",
    deletePost: "Hapus Postingan",
    demoteToMember: "Turunkan ke anggota",
    describeTheFocusOfThisCircle: "Jelaskan fokus lingkaran ini...",
    directMessages: "Pesan Langsung",
    discoverSeries: "Jelajahi Serial",
    discussion: "Diskusi",
    discussionPosted: "Diskusi diposting!",
    dislikeComment: "Tidak sukai komentar",
    dismissCard: "Tutup kartu",
    doesNotMeetSyncOrAudio: "Belum memenuhi standar sinkron atau kualitas audio.",
    downloadPausedBecauseDownloadOverWi: "Unduhan dijeda karena \"Unduh lewat Wi-Fi saja\" aktif di jaringan seluler.",
    downloadPausedBecauseDownloadOverWi_2: "Unduhan dijeda karena mode \"Unduh lewat Wi-Fi saja\" aktif di jaringan seluler.",
    downloadPngMemoryCard: "Unduh kartu kenangan PNG",
    downloadVideoSaveOffline: "Unduh Video (Simpan Luring)",
    dropped: "Dihentikan",
    dubbingAudioFormatMustBeMp3: "Format audio dubbing harus .mp3, .wav, .ogg, .webm, .m4a, atau .mp4.",
    dynamicPost: "Postingan Dinamis",
    earlier: "Sebelumnya",
    editCategory: "Edit kategori",
    editCategory_2: "Edit Kategori",
    editChannel: "Edit Kanal",
    editMessage: "Edit pesan",
    editPost: "Edit postingan",
    editPost_2: "Edit Postingan",
    editTimeCapsule: "Edit Kapsul Waktu",
    edited: "diedit",
    editingMessage: "Mengedit pesan...",
    emojiReaction: "Reaksi emoji",
    enterACircleInviteCode: "Masukkan kode undangan Lingkaran.",
    episodeTitleAndReferenceVideoAre: "Judul episode dan video referensi wajib diisi.",
    episodes: "episode",
    episodesWatched: "episode ditonton",
    eventNotFound: "Acara tidak ditemukan.",
    eventTitle: "Judul Acara",
    exampleMangaSpoilers: "contoh: manga-spoilers",
    exampleMechaAnimeFanClub: "Contoh: Klub Penggemar Anime Mecha",
    exampleSpecialEpisodeWatchParty: "Contoh: Pesta Tontonan Episode Spesial",
    exploreCircles: "Jelajahi Lingkaran",
    exploreVideos: "Jelajahi Video",
    failedToCreateCircle: "Gagal membuat Lingkaran.",
    failedToCreateEvent: "Gagal membuat acara.",
    failedToCreateGroup: "Gagal membuat grup.",
    failedToCreateQuestRequest: "Gagal membuat permintaan misi.",
    failedToCreateRoom: "Gagal membuat ruangan.",
    failedToExportMemoryCard: "Gagal mengekspor kartu kenangan.",
    failedToGenerateMemoryPng: "Gagal membuat PNG kenangan.",
    failedToImportPlaylistsJson: "Gagal mengimpor JSON daftar putar.",
    failedToInitialize2dCanvasContext: "Gagal menginisialisasi konteks Kanvas 2D.",
    failedToPostSeriesDiscussion: "Gagal memposting diskusi serial.",
    failedToProcessAvatar: "Gagal memproses avatar: ",
    failedToProcessBanner: "Gagal memproses banner: ",
    failedToProcessQuestClaim: "Gagal memproses klaim misi.",
    failedToQuoteRepost: "Gagal mengutip repost.",
    failedToRenderMemoryCardPreview: "Gagal merender pratinjau kartu kenangan.",
    failedToRepost: "Gagal merepost.",
    failedToSavePost: "Gagal menyimpan postingan.",
    failedToSaveProfile: "Gagal menyimpan profil",
    failedToSaveSettings: "Gagal menyimpan pengaturan.",
    failedToSendChatRoomMessage: "Gagal mengirim pesan ruang obrolan.",
    failedToSendComment: "Gagal mengirim komentar.",
    failedToSendMessage: "Gagal mengirim pesan.",
    failedToSendToThisUser: "Gagal mengirim ke pengguna ini.",
    failedToShareVideoToChat: "Gagal membagikan video ke obrolan.",
    failedToUnfollow: "Gagal berhenti mengikuti",
    failedToUpdateFollowStatus: "Gagal memperbarui status mengikuti",
    failedToUpdateMembership: "Gagal memperbarui keanggotaan.",
    failedToUpdateWatchlist: "Gagal memperbarui daftar tonton.",
    fanForum: "Forum Penggemar",
    fanForumOpenFollowersCanAlso: "Forum Penggemar Terbuka — pengikut juga dapat membuat postingan.",
    featuredAnimatedSeriesOnKurotube: "Serial animasi unggulan di KuroTube.",
    featuredPostPinnedToTop: "Postingan unggulan disematkan ke atas",
    flashbackOfWatchedVideosMomentClips: "Kilas balik video yang ditonton, klip momen & lencana dari tahun-tahun sebelumnya",
    followAtLeast1SeriesFirst: "Ikuti setidaknya 1 serial dulu untuk mengekspor jadwal ke kalendermu (.ics).",
    followCreatorsFirstToAddThem: "Ikuti kreator dulu untuk menambahkannya ke kategori.",
    followThisChannel: "ikuti kanal ini",
    followYourFavoriteCreatorsBelowSo: "Ikuti kreator favoritmu di bawah agar mereka muncul di daftar langganan dan kategorimu.",
    followedChannelsHaveNoVideoUploads: "Kanal yang diikuti belum memiliki unggahan video.",
    followerDiscussionForum: "Forum Diskusi Pengikut",
    followerPostsEnabled: "Postingan pengikut diaktifkan",
    followersFollowingListIsPrivatePer: "Daftar pengikut & mengikuti bersifat pribadi sesuai pengaturan privasi.",
    followingSeries: "Mengikuti serial!",
    fullSchedule: "Jadwal Lengkap",
    gallery: "Galeri",
    generalTopic: "Topik Umum",
    generateNewCode: "Buat kode baru",
    group: "Grup",
    groupChat: "Obrolan Grup",
    groupChatNameIsRequired: "Nama obrolan grup wajib diisi.",
    groupChatName: "Nama obrolan grup...",
    groupChatsSupportUpTo50: "Obrolan grup mendukung hingga 50 anggota.",
    haveAnInviteCodeEnterCode: "Punya kode undangan? Masukkan kode...",
    hideFollowingList: "Sembunyikan Daftar Mengikuti",
    hideSceneStrip: "Sembunyikan Strip Adegan",
    hideSpoilers: "Sembunyikan Spoiler",
    highQualityAnimationMusicVideoAnd: "Kanal animasi berkualitas tinggi, video musik, dan dokumenter independen.",
    history: "Riwayat",
    historyOptions: "Opsi riwayat",
    image: "Gambar",
    imagePreview: "Pratinjau gambar",
    importJson: "Impor JSON",
    inProgress: "Sedang Berjalan",
    incognitoModeIsActiveCurrentWatches: "Mode Samaran aktif: tontonan saat ini dan butir Brankas Pribadi tidak pernah ditambahkan ke Kenangan.",
    incomingMessageRequests: "Permintaan Pesan Masuk",
    independentCreativeChannelOnKurotubeShowcasing: "Kanal kreatif independen di KuroTube yang menampilkan animasi asli, video musik J-pop, dokumenter di balik layar, dan karya visual eksklusif.",
    interactionVisibility: "Interaksi & Visibilitas",
    invalidChatRoomName: "Nama ruang obrolan tidak sah.",
    invalidReleaseTime: "Waktu rilis tidak sah.",
    invalidSeasonForThisSeries: "Musim tidak sah untuk serial ini.",
    inviteCodeIsInvalidOrExpired: "Kode undangan tidak sah atau kedaluwarsa.",
    inviteCodeUpdated: "Kode undangan diperbarui.",
    isNotSomeoneYouFollowAccept: "bukan seseorang yang kamu ikuti. Terima permintaan pesan?",
    isTyping: "sedang mengetik...",
    join: "Gabung",
    joinRequestSentToModerators: "Permintaan gabung dikirim ke moderator!",
    joinRequests: "Permintaan Gabung",
    joinRoom: "Gabung Ruangan",
    joinThisCircleFirstToSend: "Gabung Lingkaran ini dulu untuk mengirim pesan.",
    joinedOnOct142025: "Bergabung pada 14 Okt 2025",
    k: "K",
    kickMember: "Keluarkan anggota",
    kidsProfileName: "Nama profil anak...",
    kurotubeStickers: "Stiker KuroTube",
    kurotubeUser: "Pengguna KuroTube",
    languageAndSubtitleSupportIsAvailable: "Dukungan bahasa dan subtitel tersedia dalam Bahasa Indonesia, English (Kita), English (UK), Japanese, Korean, Mandarin, Español, Français, Deutsch, Português, Arabic, Thai, Tiếng Việt, dan Russian.",
    languageAndTrackLabelAreRequired: "Bahasa dan label trek wajib diisi.",
    languageCodeIsRequired: "Kode bahasa wajib diisi.",
    latest: "Terbaru",
    latestAnimation: "Animasi Terbaru",
    levelTier: "Tingkat Level",
    library: "Pustaka",
    liked: "Disukai",
    likedClip: "Klip yang Disukai",
    likedVideos: "Video yang disukai",
    likedVideos_2: "Video yang Disukai",
    linkCopied: "Tautan disalin!",
    linkVideo: "Tautkan video",
    links: "Tautan",
    loadingChannel: "Memuat Kanal...",
    loadingCircle: "Memuat Lingkaran...",
    loadingCircles: "Memuat Lingkaran...",
    loadingComments: "Memuat komentar...",
    loadingMemoriesArchive: "Memuat arsip kenangan...",
    loadingQuestBoard: "Memuat papan misi...",
    loadingSchedule: "Memuat jadwal...",
    loadingSeries: "Memuat serial...",
    m: "M",
    managePlaylistsInStudio: "Kelola Daftar putar di Studio",
    markAsSpoiler: "Tandai sebagai Spoiler",
    markCommentAsSpoiler: "Tandai komentar sebagai spoiler",
    markWatched: "Tandai Sudah Ditonton",
    maximum9ImagesPerPost: "Maksimal 9 gambar per postingan.",
    maximumGifFileSizeIs15: "Ukuran berkas GIF maksimal 15 MB",
    member: "Anggota",
    memberBannedFromCircle: "Anggota diblokir dari Lingkaran.",
    memberKicked: "Anggota dikeluarkan.",
    members: "Anggota",
    membersList: "Daftar Anggota",
    memoriesCategoryFilter: "Filter kategori Kenangan",
    memoriesTimezone: "Zona waktu Kenangan",
    memoryCardIsReadyToShare: "Kartu kenangan siap dibagikan!",
    memoryCardSharingCancelled: "Pembagian kartu kenangan dibatalkan.",
    message: "Pesan",
    messageFilteredSmartFilterBlockedWords: "Pesan difilter (Filter Cerdas / Kata yang Diblokir) — Ketuk untuk menampilkan",
    messageRequestAccepted: "Permintaan pesan diterima!",
    messageRequestDeclined: "Permintaan pesan ditolak.",
    messageUpdated: "Pesan diperbarui.",
    more: "lainnya",
    moreInfo: "Info Selengkapnya",
    moreOptions: "Opsi lainnya",
    mostRelevant: "Paling relevan",
    mostVideos: "Video terbanyak",
    mostViewed: "Paling banyak ditonton",
    music: "Musik",
    muteChatNotifications: "Bisukan notifikasi obrolan",
    muteRemoved: "Bisukan dihapus.",
    muteUser: "Bisukan pengguna",
    myCircles: "Lingkaran Saya",
    myClip: "Klip Saya",
    mySubmissions: "Kiriman Saya",
    new1On1Chat: "Obrolan 1-lawan-1 baru",
    newCategory: "Kategori baru",
    newCategory_2: "Kategori Baru",
    newCategoryCreated: "Kategori baru dibuat!",
    newPlaylist: "Daftar putar Baru",
    newPost: "Postingan Baru",
    newRoom: "Ruangan Baru",
    newestReleases: "Rilisan terbaru",
    next: "Berikutnya",
    nextDate: "Tanggal berikutnya",
    nextDay: "Hari berikutnya",
    nextMonth: "Bulan berikutnya",
    next_2: "Berikutnya:",
    night: "Malam",
    noCategoriesYetTapNewCategory: "Tidak kategori belum. Ketuk \"+ Baru kategori\" untuk membuat satu.",
    noChannelCategoriesYet: "Belum ada kategori kanal.",
    noChannelsInThisCategoryYet: "Belum ada kanal di kategori ini.",
    noCirclesFoundYet: "Belum Ada Lingkaran yang Ditemukan",
    noCommentsYetBeTheFirst: "Belum ada komentar. Jadi yang pertama berkomentar!",
    noCommentsYetBeTheFirst_2: "Belum ada komentar. Jadi yang pertama!",
    noConversationsInThisTabYet: "Belum ada percakapan di tab ini.",
    noDiscussionsYet: "Belum ada diskusi.",
    noEpisodesAddedToThisSeason: "Belum ada episode yang ditambahkan ke musim ini.",
    noFollowedChannelsYet: "Belum Ada Kanal yang Diikuti",
    noHistoryMatchesYourFilters: "Tidak ada riwayat yang cocok dengan filtermu.",
    noLiveStreamsRightNow: "Tidak Ada Siaran Langsung Saat Ini",
    noMatchingCategories: "Tidak ada kategori yang cocok.",
    noMatchingSeriesFound: "Tidak ada serial yang cocok ditemukan.",
    noMessagesYet: "Belum ada pesan",
    noMessagesYetStartAConversation: "Belum ada pesan. Mulai percakapan atau bagikan video favoritmu!",
    noPostsInThisCategoryYet: "Belum ada postingan di kategori ini.",
    noPostsInThisCircleYet: "Belum ada postingan di Lingkaran ini.",
    noRequestsMatchingThisFilter: "Tidak ada permintaan yang cocok dengan filter ini.",
    noScheduledEpisodesMatchThisFilter: "Tidak ada episode terjadwal yang cocok dengan filter ini.",
    noSpamHarmfulLinksOrUnmarked: "Tidak ada spam, tautan berbahaya, atau spoiler tanpa tanda.",
    noVideos: "Tidak Ada Video",
    noVideosInThisCollectionYet: "Belum ada video di koleksi ini.",
    noVideosToPlay: "Tidak ada video untuk diputar",
    noWatchActivityYet: "Belum ada aktivitas menonton.",
    noWatchPartyEventsScheduledYet: "Belum ada acara Pesta Tontonan yang dijadwalkan.",
    noWatchlistItemsInThisStatus: "Tidak ada butir daftar tonton dalam status ini.",
    none: "Tidak Ada",
    notAuthorizedToDeleteThisMessage: "Tidak diizinkan menghapus pesan ini.",
    notAuthorizedToEditThisPost: "Tidak diizinkan mengedit postingan ini.",
    notificationPreferenceUpdated: "Preferensi notifikasi diperbarui.",
    off0s: "Nonaktif (0 dtk)",
    offAir: "Mati-Air",
    oldestReleases: "Rilisan terlama",
    onKurotube: "di KuroTube",
    onAir: "Nyala-AIR",
    ongoing: "Berlangsung",
    onlyCreatorsOrAdminsCanManage: "Hanya kreator atau admin yang dapat mengelola serial.",
    onlyTheCircleOwnerCanChange: "Hanya pemilik Lingkaran yang dapat mengubah peran moderator.",
    onlyTheCircleOwnerOrModerators: "Hanya pemilik Lingkaran atau moderator yang dapat melakukan tindakan ini.",
    onlyTheClaimerOrAnAdmin: "Hanya pengklaim atau admin yang dapat melepas klaim ini.",
    onlyTheVideoOwnerCanChange: "Hanya pemilik video yang dapat mengubah izin kontribusi.",
    onlyTheVideoOwnerOrAn: "Hanya pemilik video atau admin yang dapat menyetujui/menolak kontribusi ini.",
    openHistory: "Buka Riwayat",
    openVideoDetails: "Buka Detail Video",
    originalPostNotFound: "Postingan asli tidak ditemukan.",
    pauseHistory: "Jeda Riwayat",
    pendingApproval: "Menunggu Persetujuan",
    personalized: "Dipersonalisasi",
    photo: "Foto",
    photoGallery: "Galeri Foto",
    pin: "Sematkan",
    pinChat: "Sematkan obrolan",
    pinPost: "Sematkan postingan",
    planToWatch: "Rencana untuk Ditonton",
    playAll: "Putar semua",
    playInShorts: "Putar di Shorts",
    playNow: "Putar sekarang",
    playlistMenu: "Menu daftar putar",
    playlistName: "Nama daftar putar...",
    playlistOptions: "Opsi daftar putar",
    playlistTitle: "Judul Daftar putar",
    playlistsExportedToJson: "Daftar putar diekspor ke JSON!",
    pleaseSignInFirstToSave: "Silakan masuk dulu untuk menyimpan ke daftar tonton.",
    pleaseSignInFirstToSubmit: "Silakan masuk dulu untuk mengirim kontribusi.",
    pleaseSignInFirst: "Silakan masuk dulu.",
    pleaseSignInToFollowThis: "Silakan masuk untuk mengikuti ini serial.",
    pleaseSignInToMarkEpisodes: "Silakan masuk untuk menandai episode.",
    pleaseSignInToSubmitA: "Silakan masuk untuk mengirim rating.",
    pollNotFound: "Jajak Pendapat tidak ditemukan.",
    postContainsSpoilers: "Postingan Mengandung Spoiler",
    postContentCannotBeEmpty: "Isi postingan tidak boleh kosong.",
    postDeleted: "Postingan dihapus.",
    postLinkCopiedToClipboard: "Tautan postingan disalin ke clipboard",
    postLinkCopied: "Tautan postingan disalin!",
    postNewQuest: "Posting Misi Baru",
    postNotFound: "Postingan tidak ditemukan.",
    postOptions: "Opsi postingan",
    postPinnedToTopOfFeed: "Postingan disematkan ke atas umpan",
    postPinned: "Postingan disematkan.",
    postScheduledForAutomaticPublishing: "Postingan dijadwalkan untuk penerbitan otomatis.",
    postUpdated: "Postingan diperbarui.",
    posting: "Memposting...",
    posts: "Postingan",
    prev: "Sebelumnya",
    previousDate: "Tanggal sebelumnya",
    previousDay: "Hari sebelumnya",
    previousMonth: "Bulan sebelumnya",
    privateApprovalCode: "Pribadi (Persetujuan / Kode)",
    privateFollowingList: "Daftar Mengikuti Pribadi",
    privateVideos: "Video pribadi",
    profileAndChannelUpdated: "Profil dan kanal diperbarui!",
    publicInstantJoin: "Publik (Gabung Instan)",
    publicOpenForum: "Publik • Buka Forum",
    publicVideos: "Video publik",
    publish: "Terbitkan",
    publishEvent: "Terbitkan acara",
    publishFailed: "Penerbitan Gagal",
    publishRequest: "Permintaan Penerbitan",
    questBoard: "Papan Misi",
    questClaimReleased: "Klaim misi dilepas.",
    questClaimedSubmitYourTrack: "Misi diklaim! Kirim trekmu.",
    questRequestPublished: "Permintaan misi diterbitkan!",
    quoteRepostPublished: "Repost kutipan diterbitkan!",
    ratingScoreMustBeBetween1: "Skor rating harus antara 1 dan 10.",
    ratings: "rating",
    recentConversations: "Percakapan Terbaru",
    recentlyAdded: "Baru ditambahkan",
    recentlyFollowed: "Baru diikuti",
    recentlySubscribed: "Baru berlangganan",
    referenceVideoNotFoundInDatabase: "Video referensi tidak ditemukan di basis data.",
    refreshMemories: "Segarkan kenangan",
    rejectionNote: "Catatan penolakan:",
    relatedZone: "Zona Terkait",
    releaseCalendar: "Kalender Rilis",
    releaseScheduleNotFound: "Jadwal rilis tidak ditemukan.",
    release: "Rilis:",
    released: "Dirilis",
    remind: "Ingatkan",
    remindMe: "Ingatkan Saya",
    reminded: "Diingatkan",
    reminderEnabledYouWillBeNotified: "Pengingat aktif! Kamu akan diberi tahu saat dirilis.",
    reminderRemoved: "Pengingat dihapus.",
    reminderTurnedOff: "Pengingat dimatikan.",
    removeAttachedVideo: "Hapus video terlampir",
    removeFromHistory: "Hapus dari riwayat",
    removeFromHistory_2: "Hapus dari Riwayat",
    removeLink: "Hapus tautan",
    removeNewImage: "Hapus gambar baru",
    removeOption: "Hapus opsi",
    removedFromWatchHistory: "Dihapus dari riwayat tonton",
    removedFromWatchLater: "Dihapus dari Tonton Nanti",
    reply: "Balas",
    replyAdded: "Balas ditambahkan",
    replyToMessage: "Balas ke pesan",
    replyingTo: "Membalas",
    reportCircle: "Laporkan Lingkaran",
    reportMessage: "Laporkan pesan",
    reportPost: "Laporkan Postingan",
    repost: "Repost",
    repostPreview: "Pratinjau repost",
    repostedToFeed: "Direpost ke umpan!",
    requestDeclined: "Permintaan ditolak.",
    requestNotFound: "Permintaan tidak ditemukan.",
    requestToJoin: "Permintaan untuk Gabung",
    resetDraft: "Atur ulang draf",
    resetDraft_2: "Reset Draf",
    resumeHistory: "Lanjutkan Riwayat",
    rsvpCancelled: "RSVP dibatalkan.",
    rules1PerLine: "Aturan (1 per baris)",
    saveChanges: "Simpan Perubahan",
    saveChannelToCategory: "Simpan kanal ke kategori",
    saveChannelTo: "Simpan kanal ke...",
    saveToWatchLater: "Simpan ke Tonton Nanti",
    savedOffline: "Disimpan luring",
    savedPlaylistsArePrivate: "Daftar putar Tersimpan Bersifat Pribadi",
    savedTitles: "Judul Tersimpan",
    savedToWatchLater: "Disimpan ke Tonton Nanti",
    scheduleAsTimeCapsuleConfidentialUntil: "Jadwalkan sebagai Kapsul Waktu (Rahasia hingga dibuka)",
    schedulePost: "Jadwalkan postingan",
    scheduleRelease: "Jadwalkan Rilis",
    scheduleWatchParty: "Jadwalkan Pesta Tontonan",
    searchCategories: "Cari kategori",
    searchCategories_2: "Cari kategori...",
    searchCategory: "Cari kategori",
    searchCircleNameOrTopic: "Cari nama lingkaran atau #topik...",
    searchConversations: "Cari percakapan",
    searchConversations_2: "Cari percakapan...",
    searchInChat: "Cari di obrolan",
    searchKurotubeVideosToAttach: "Cari video KuroTube untuk dilampirkan...",
    searchMessagesOrVideoTitles: "Cari pesan atau judul video...",
    searchNameOrUsername: "Cari nama atau @nama pengguna...",
    searchPosts: "Cari postingan",
    searchPostsOrTopics: "Cari postingan atau topik...",
    searchSeriesOrTag: "Cari serial atau #tag...",
    searchUsersToDm: "Cari pengguna untuk DM...",
    searchVideoOrLanguage: "Cari video atau bahasa...",
    searchVideoTitle: "Cari judul video...",
    searchVideoTitlesOrCreatorsIn: "Cari judul video atau kreator di riwayat...",
    seasonNotFound: "Musim tidak ditemukan.",
    seasonTitleIsRequired: "Judul musim wajib diisi.",
    seasonsArchiveWatchlist: "Arsip Musim & Daftar Tonton",
    selectAVideoForWatchParty: "Pilih video untuk Pesta Tontonan.",
    selectAtLeast1OtherMember: "Pilih setidaknya 1 anggota lain untuk membuat obrolan grup.",
    selectOrStartAChat: "Pilih atau Mulai Obrolan",
    selectVideo: "Pilih Video",
    sendMessage: "Kirim pesan",
    sendRealTime1On1: "Kirim pesan 1-lawan-1 nyata-waktu atau buat grup hingga 50 anggota dengan berbagi video KuroTube.",
    sendRoomMessage: "Kirim pesan ruangan",
    seriesCatalog: "Katalog Serial",
    seriesNotFound: "Serial tidak ditemukan.",
    seriesSpotlight: "SOROTAN SERIAL",
    seriesTitleIsRequired: "Judul serial wajib diisi.",
    seriesLevelDiscussionIsSeparateFrom: "Diskusi tingkat serial terpisah dari komentar episode individual dan danmaku.",
    shareAClipAnimeTheoryOr: "Bagikan klip, teori anime, atau pembaruan berikutnya...",
    shareAPreviewTheoryOrNext: "Bagikan pratinjau, teori, atau pembaruan berikutnya...",
    shareAnnouncementsProductionClipsOrQuestions: "Bagikan pengumuman, klip produksi, atau pertanyaan...",
    shareLink: "Bagikan Tautan",
    shareMemoryCard: "Bagikan kartu kenangan",
    sharePost: "Bagikan postingan",
    shareTheoriesOrSeriesLevelReview: "Bagikan teori atau ulasan tingkat serial...",
    shareToDynamicPostsFeed: "Bagikan ke Umpan Postingan Dinamis",
    shareVideoLink: "Bagikan Tautan Video",
    shareVideoToChatPost: "Bagikan video ke Chat / Postingan",
    showAllCategories: "Tampilkan Semua Kategori",
    showOrHideSceneStrip: "Tampilkan atau sembunyikan strip adegan",
    shows: "Acara",
    signInToClaimRequests: "Masuk untuk mengklaim permintaan.",
    signInToCreateAPlaylist: "Masuk untuk membuat daftar putar.",
    signInToCreateASubtitle: "Masuk untuk membuat permintaan subtitel/dubbing.",
    signInToDiscussThisSeries: "Masuk untuk mendiskusikan serial ini.",
    signInToEnableReleaseReminders: "Masuk untuk mengaktifkan pengingat rilis.",
    signInToExportFollowedSeries: "Masuk untuk mengekspor kalender serial yang diikuti.",
    signInToFollowThisSeries: "Masuk untuk mengikuti ini serial.",
    signInToLikePosts: "Masuk untuk menyukai postingan.",
    signInToManageYourWatchlist: "Masuk untuk mengelola Daftar Tonton-mu",
    signInToMarkEpisodeProgress: "Masuk untuk menandai progres episode.",
    signInToRateThisSeries: "Masuk untuk memberi rating serial ini.",
    signInToReviewContributions: "Masuk untuk meninjau kontribusi.",
    signInToSave: "Masuk untuk menyimpan",
    signInToSaveToWatch: "Masuk untuk menyimpan ke Tonton Nanti",
    signInToSaveToYour: "Masuk untuk menyimpan ke daftar tonton-mu.",
    signInToSendVideosTo: "Masuk untuk mengirim video ke obrolan langsung atau grup.",
    signInToSharePosts: "Masuk untuk membagikan postingan.",
    signInToUpvoteRequests: "Masuk untuk memberi upvote pada permintaan.",
    signInToUpvote: "Masuk untuk memberi upvote.",
    signInToViewFollowedChannels: "Masuk untuk Melihat Kanal yang Diikuti",
    signInToVoteInPolls: "Masuk untuk memberi suara di jajak pendapat.",
    signInToYourKurotubeAccount: "Masuk ke akun KuroTube-mu untuk mengirim pesan langsung dan bergabung ke obrolan grup nyata-waktu.",
    simulcastReleaseCalendar: "Kalender Rilis Simulcast",
    slowModeSeconds: "Mode Lambat (detik)",
    sortBy: "Urutkan",
    start1On1Chat: "Mulai Obrolan 1-lawan-1",
    startWatchingAnyVideoOrShort: "Mulai menonton video atau Pendek apa pun — aktivitasmu akan muncul di sini.",
    startsAt: "Mulai pada",
    subProfileWithKidFriendlyContent: "Sub-profil dengan filter konten ramah anak",
    submitTrack: "Kirim trek",
    subscriptionOptions: "Opsi langganan",
    subscriptionsExportedToOpml: "Langganan diekspor ke OPML",
    subscriptionsFeed: "Umpan Langganan",
    subtitleDubbingQuestBoard: "Papan Misi Subtitel & Dubbing",
    subtitleFileHasNoValidDialogue: "Berkas subtitel tidak memiliki isyarat dialog yang sah.",
    subtitleFormatMustBeVttSrt: "Format subtitel harus .vtt, .srt, atau .ass/.ssa.",
    tapAnyHighlightedDateToInspect: "Ketuk tanggal yang disorot untuk memeriksa rilisan",
    tapCardForProfileFullCatalog: "Ketuk kartu untuk profil & katalog lengkap",
    targetEpisode: "Episode Target",
    targetUserNotFound: "Target pengguna tidak ditemukan.",
    targetVideo: "Target video",
    targetVideoNotFound: "Target video tidak ditemukan.",
    tellViewersAboutYourChannelAnd: "Beri tahu penonton tentang kanalmu dan jadwal unggah...",
    the15MinutePostEditWindow: "Jendela edit postingan 15 menit telah kedaluwarsa.",
    theAccountOwnerHasHiddenSaved: "Pemilik akun menyembunyikan daftar putar tersimpan sesuai preferensi privasinya.",
    theChannelOwnerHasTemporarilyDisabled: "Pemilik kanal menonaktifkan sementara postingan dari pengikut.",
    theCreatorDisabledCommunityContributionsFor: "Kreator menonaktifkan kontribusi komunitas untuk video ini.",
    thisRequestHasAlreadyBeenFulfilled: "Permintaan ini sudah dipenuhi.",
    thisUserDoesNotAcceptIncoming: "Pengguna ini tidak menerima pesan masuk.",
    timeCapsule: "Kapsul Waktu",
    timeCapsuleMode: "Mode Kapsul Waktu",
    timeCapsuleUnlockTime: "Waktu buka kapsul waktu",
    timeCapsuleCommentContentIsLocked: "Isi komentar kapsul waktu terkunci hingga waktu buka.",
    today: "HARI INI",
    toggleWatchlist: "Alihkan Daftar Tonton",
    tomorrow1200: "Besok 12:00",
    tonight1900: "Malam Ini 19:00",
    topComments: "Komentar Teratas",
    topRated: "Rating Tertinggi",
    topic: "Topik",
    topicTag: "Tag Topik",
    totalEpisodes: "Total Episode",
    trackType: "Jenis Trek",
    translateComment: "Terjemahkan komentar",
    tryChangingYourSearchKeywordsOr: "Coba ubah kata kunci pencarian atau pilih filter \"Semua\".",
    unableToOpenConversation: "Tidak dapat membuka percakapan.",
    unableToOpenDmConversation: "Tidak dapat membuka percakapan DM.",
    unclaim: "Batalkan Klaim",
    unfollow: "Berhenti Mengikuti",
    unfollowedSeries: "Berhenti mengikuti serial.",
    unsupportedFormatChoosePngJpgJpeg: "Format tidak didukung. Pilih .png, .jpg, .jpeg, .heic, atau .gif",
    upTo9Images: "Hingga 9 gambar",
    uploadImage: "Unggah gambar",
    user: "Pengguna",
    videoFeed: "Umpan Video",
    videoLinkCopied: "Tautan video disalin!",
    videoOptions: "Opsi video",
    videoRemovedFromWatchHistory: "Video dihapus dari riwayat tonton.",
    videoSentToNewChat: "Video dikirim ke obrolan baru!",
    videoSharedToConversation: "Video dibagikan ke percakapan!",
    videoSharedToDynamicPostsFeed: "Video dibagikan ke umpan Postingan Dinamis!",
    videosYouSavedToWatchLater: "Video yang kamu simpan untuk ditonton nanti.",
    videosYouWatchWillAutomaticallyAppear: "Video yang kamu tonton akan otomatis muncul di sini.",
    viewChannel: "Lihat Kanal →",
    viewFullWeeklySchedule: "Lihat Jadwal Mingguan Lengkap",
    viewKurowrapped: "Lihat KuroWrapped",
    viewPlaylist: "Lihat daftar putar",
    viewPlaylistDetails: "Lihat detail daftar putar",
    viewSeries: "Lihat Serial",
    viewVideo: "Lihat Video",
    viewVideoFeed: "Lihat Umpan Video",
    viewer: "penonton",
    viewingFollowersList: "Melihat daftar pengikut",
    visual: "Visual:",
    vote: "Beri Suara",
    votes: "suara",
    votes_2: "Suara",
    watchHistory: "Riwayat Tonton",
    watchHistoryIsEmpty: "Riwayat tonton kosong",
    watchHistoryRecordingPaused: "Perekaman riwayat tonton dijeda.",
    watchHistoryRecordingResumed: "Perekaman riwayat tonton dilanjutkan.",
    watchParty: "Pesta Tontonan",
    watchPartyEventTitleIsRequired: "Judul acara Pesta Tontonan wajib diisi.",
    watchPartyScheduleCreated: "Jadwal Pesta Tontonan dibuat!",
    watchSeries: "Tonton Serial",
    watching: "menonton",
    watchlist: "Daftar Tonton",
    watchlistCompletion: "Penyelesaian Daftar Tonton",
    watchlistStatus: "Status daftar tonton",
    watchlistStatus_2: "Status Daftar Tonton",
    watchlistUpdated: "Daftar Tonton diperbarui",
    whenYouWatchAnimeCreateHighlight: "Saat kamu menonton anime, membuat klip sorotan, atau membuka lencana hari ini, momen itu akan muncul lagi pada tanggal ini tahun depan.",
    wordFilterCommaSeparated: "Filter Kata (dipisahkan koma)",
    words: "kata",
    writeAConfidentialMessageForThe: "Tulis pesan rahasia untuk masa depan...",
    writeAMessageOrAttachMedia: "Tulis pesan atau lampirkan media dulu.",
    writeAMessageAttachAnImage: "Tulis pesan, lampirkan gambar, atau pilih video untuk dikirim.",
    writeAMessage: "Tulis pesan...",
    writeAReply: "Tulis balasan...",
    writeYourPostContentFirst: "Tulis isi postinganmu dulu",
    yesterday: "Kemarin",
    you: "Kamu",
    youAreBannedFromThisCircle: "Kamu diblokir dari Lingkaran ini.",
    youAreNotAMemberOf: "Kamu bukan anggota percakapan ini.",
    youCannotBlockOrMuteYour: "Kamu tidak dapat memblokir atau membisukan akunmu sendiri.",
    youCannotEditThisMessage: "Kamu tidak dapat mengedit pesan ini.",
    youCannotMessageYourOwnAccount: "Kamu tidak dapat mengirim pesan ke akunmu sendiri.",
    youDoNotHavePermissionTo: "Kamu tidak memiliki izin untuk mengedit serial milik kreator lain.",
    youHaveNotSubmittedAnyContributions: "Kamu belum mengirim kontribusi apa pun.",
    youLeftTheCircle: "Kamu keluar dari Lingkaran.",
    yourAccountIsCurrentlyRestricted: "Akunmu saat ini dibatasi.",
    yourAccountIsSuspendedAndCannot: "Akunmu ditangguhkan dan tidak dapat melakukan interaksi sosial.",
    yourCategory: "Kategorimu",
    yourCustomPlaylistsAndWatchLater: "Daftar putar kustommu dan koleksi Tonton Nanti.",
    yourRating110: "Ratingmu (1–10)",
  },
  studio: {
    sfxDetected: " • [SFX] terdeteksi",
    speakerLabelsDetected: " • Label pembicara terdeteksi",
    areAutoDetected: " terdeteksi otomatis).",
    atOnce: " sekaligus.",
    selectChannelVideo: "-- Pilih Video Kanal --",
    optional: "(Opsional)",
    addEpisodeToSeason: "+ Tambah Episode ke Musim",
    addOption: "+ Tambah Opsi",
    msg_1LivekitCloudRunWebrtcSfu: "1. LiveKit / Cloud Jalankan WebRTC SFU: siaran langsung latensi rendah langsung dari kamera dengan token ruangan per kreator.",
    msg_100Standard: "100 (Standar)",
    msg_2MuxLiveOrLivepeerStudio: "2. Mux Langsung atau Livepeer Studio: menerima siaran RTMP dari aplikasi OBS/seluler dan mendistribusikan URL HLS (.m3u8) ke pemutar KuroTube.",
    msg_250Strict: "250 (Ketat)",
    msg_3MeanwhileUseThePremiereFeature: "3. Sementara itu, gunakan fitur Tayang perdana di atas untuk pesta tontonan tersinkron dengan ruang tunggu dan obrolan langsung asli.",
    msg_30QuickTest: "30 (Tes Cepat)",
    aRevokedApiKeyCannotBe: "Kunci API yang dicabut tidak dapat dirotasi. Buat kunci baru.",
    aRevokedWebhookCannotBeRe: "Webhook yang dicabut tidak dapat diaktifkan lagi.",
    aBExperimentStarted: "Eksperimen A/B dimulai!",
    aBExperiments: "Eksperimen A/B",
    aBExperimentsTitleThumbnail: "Eksperimen A/B (Judul & Sampul)",
    aVDurationDelta: "Delta Durasi A/V",
    accountSuspensionBan: "Penangguhan Akun (Blokir)",
    activeEventsOnVideo: "Acara Aktif di Video",
    activeThumbnailPreview: "Pratinjau sampul aktif",
    addCard: "Tambah Kartu",
    addChapter: "Tambah Bab",
    addCharacterVoiceActorMusicLocation: "Tambah detail karakter, pengisi suara, musik, lokasi & trivia di timeline",
    addDescription: "Tambah deskripsi",
    addDetails: "Tambah detail",
    addEndScreen: "Tambah Layar Akhir",
    addEventToTimeline: "Tambah Acara ke Timeline",
    addFromGallery: "Tambah dari galeri",
    addOption_2: "Tambah Opsi",
    addRecordingLocationAndChooseA: "Tambah lokasi perekaman dan pilih zona kategori KuroTube",
    addShortsAudio: "Tambah Audio Shorts",
    addToPlaylist: "Tambah ke daftar putar",
    addVideoInfoTrivia: "Tambah info video & trivia",
    addVideoInteractions: "Tambah interaksi video",
    addWebhookSubscription: "Tambah Langganan Webhook",
    additionalEvidenceNoteOptional: "Catatan Bukti Tambahan (Opsional)",
    adminOnly: "Hanya admin.",
    ageRestriction18Only: "Batasan usia (hanya 18+)",
    aiContentDisclosed: "Konten AI diungkapkan",
    allAlbums: "Semua album",
    allChannelVideos: "Semua Video Kanal",
    allInteractionsDisabled: "Semua interaksi dinonaktifkan",
    allTime: "Semua waktu",
    allVisibility: "Semua Visibilitas",
    allowCamera: "Izinkan Kamera",
    allowCameraAndMicrophoneAccessTo: "Izinkan akses kamera dan mikrofon untuk mulai merekam Shorts.",
    allowCameraAndMicrophoneSoLive: "Izinkan kamera dan mikrofon agar pratinjau Langsung tetap aktif.",
    allowEmbeddingEmbedOembed: "Izinkan Penyematan (Embed & oEmbed)",
    allowOtherCreatorsToUseAudio: "Izinkan kreator lain menggunakan audio atau klip untuk remix Shorts.",
    allowPartnerCreatorsToCollaborateAnd: "Izinkan kreator mitra untuk berkolaborasi dan menautkan video ini.",
    allowReactionBarAndFloatingReactions: "Izinkan bilah reaksi dan reaksi melayang di sepanjang timeline video.",
    allowReactionDuets: "Izinkan Duet Reaksi",
    allowTheDislikeFeedbackButtonTo: "Izinkan tombol masukan tidak suka muncul di bawah pemutar.",
    allowThisVideoToBeEmbedded: "Izinkan video ini disematkan di situs eksternal lewat embed tanpa chrome, oEmbed, dan RSS.",
    allowViewersToCapturePngWebp: "Izinkan penonton menangkap bingkai PNG/WebP atau merekam putaran pendek dari video ini.",
    allowViewersToClip560s: "Izinkan penonton mengklip segmen 5-60 dtk untuk dibagikan di halaman Klip.",
    allowViewersToRecordSideBy: "Izinkan penonton merekam video reaksi berdampingan atau Gambar-dalam-Gambar dengan kredit sumber asli.",
    allowViewersToSubmitCommunitySubtitles: "Izinkan penonton mengirim subtitel komunitas atau trek dubbing untuk video ini.",
    allowViewersToWriteAndDiscuss: "Izinkan penonton menulis dan berdiskusi di kolom komentar.",
    alreadyLiveAiredNow: "Sudah Langsung / Tayang Sekarang",
    alteredOrSyntheticAiContent: "Konten AI yang diubah atau sintetis",
    alternativeVideoResolution: "Resolusi video alternatif",
    alternativeVideoTrackLabel: "Label trek video alternatif",
    anAiUsageDisclosureLabelWill: "Label pengungkapan Penggunaan AI akan dilampirkan ke detail video.",
    anIssueOccurredWhileLoadingThe: "Terjadi masalah saat memuat panel KuroTube Studio.",
    analyticsTimeRange: "Rentang waktu analitik",
    analyzingVideo: "Menganalisis video...",
    anyoneCanDiscover: "Siapa pun dapat menemukan",
    apiWebhookUsageMetricsLiveData: "Metrik Penggunaan API & Webhook (Data Langsung)",
    apiKeyCreatedSaveItNow: "Kunci API dibuat. Simpan sekarang karena hanya ditampilkan sekali.",
    apiKeyName: "Nama Kunci API",
    apiKeyNameCannotBeEmpty: "Nama kunci API tidak boleh kosong.",
    apiKeyNotFoundOrDoes: "Kunci API tidak ditemukan atau bukan milikmu.",
    apiKeyPermanentlyRevoked: "Kunci API dicabut permanen.",
    apiKeyRotatedThePreviousKey: "Kunci API dirotasi. Kunci sebelumnya langsung dinonaktifkan.",
    appealApproved: "Banding Disetujui",
    appealReason: "Alasan Banding",
    appealReasonIsRequired: "Alasan banding wajib diisi.",
    appealRecordNotFound: "Catatan banding tidak ditemukan.",
    appealSentToAdminModerationTeam: "Banding dikirim ke tim moderasi Admin",
    appears: "Muncul",
    applyVisibility: "Terapkan Visibilitas",
    applyWinner: "Terapkan Pemenang",
    approvePublishCard: "Setujui & Terbitkan Kartu",
    approveShow: "Setujui & tampilkan",
    asset: "Aset:",
    attachYourChannelVideoOptional: "Lampirkan Video Kanalmu (opsional)",
    attributes: "Atribut",
    audience: "Audiens",
    audienceRetentionCurvePerSecond: "Kurva Retensi Audiens (Per Detik)",
    audioDescriptionAd: "Deskripsi Audio (AD)",
    audioDescriptionAdTracksMustBe: "Trek Deskripsi Audio (AD) harus bertipe audio.",
    audioDubbingInstrumentalTrack: "Trek Dubbing Audio / Instrumental",
    audioDubbingLanguage: "Bahasa dubbing audio",
    audioDubbingTracks: "Trek Dubbing Audio",
    audioSyncOffsetMilliseconds: "Offset sinkron audio milidetik",
    audioTrackLabel: "Label trek audio",
    audioTrackLabelEGEnglish: "Label trek audio (mis. Dub Inggris / Deskripsi Audio)",
    audio: "Audio:",
    auditHistory: "Riwayat Audit",
    authenticationScopes: "Autentikasi & Cakupan",
    authenticationIsRequiredToManageThe: "Autentikasi diperlukan untuk mengelola Kreator API.",
    autoSelectTimerSeconds: "Timer Pilih Otomatis (Detik)",
    avgLatency: "Latensi Rata-rata",
    avgViews: "rata-rata penayangan",
    avgWatch: "Rata-rata Tonton:",
    back1Second: "Mundur 1 detik",
    backFromDescription: "Kembali dari deskripsi",
    backToStudioCameraGallery: "Kembali ke Kamera & Galeri Studio",
    backdrop: "Latar",
    bearerApiKeyForEndpointTest: "Kunci API Bearer untuk uji endpoint",
    bestPublishingHours: "Jam Penerbitan Terbaik",
    blockDanmakuSender: "Blokir pengirim danmaku",
    blockUser: "Blokir Pengguna",
    brandSponsorPartnerNameOptional: "Nama Mitra Brand / Sponsor (Opsional)",
    broadcastPremiereDetails: "Detail Siaran & Tayang perdana",
    broadcastTitle: "Judul Siaran",
    broadcastTitleCannotBeEmpty: "Judul siaran tidak boleh kosong.",
    broadcastVisibility: "Visibilitas Siaran",
    browserWebviewWebrtcSupport: "Dukungan WebRTC Browser/WebView:",
    bulkChangeVisibility: "Ubah visibilitas massal",
    bulkChangeZone: "Ubah zona massal",
    by: "Oleh",
    calloutText: "Teks callout",
    calls: "panggilan",
    cameraHidden: "Kamera tersembunyi",
    cameraIsNotReadyEnableCamera: "Kamera belum siap. Aktifkan izin kamera untuk merekam.",
    camera: "Kamera:",
    cancelCheck: "Batalkan Pemeriksaan",
    cancelEdit: "Batalkan Edit",
    cancelTimer: "Batalkan Timer",
    cannotRotateTheSecretOnA: "Tidak dapat merotasi secret pada webhook yang dicabut.",
    cardTargetVideo: "Video target kartu",
    cardsEndScreens: "Kartu & Layar Akhir",
    changeSchedule: "Ubah Jadwal",
    channelAnalytics: "Analitik Kanal",
    chapter: "Bab",
    chapterEditorTimeline: "Editor Bab (Timeline)",
    chapterMarker: "Penanda bab",
    chapterName: "Nama bab",
    chapterTitle: "Judul bab",
    checkCancelledYouCanRetryAnytime: "Pemeriksaan dibatalkan. Kamu dapat mencoba lagi kapan saja tanpa kehilangan perubahan draf.",
    checkVideoQualityBeforePublishing: "Periksa kualitas video sebelum menerbitkan",
    checksMetadataThumbnailSubtitleOverlapSpeed: "Memeriksa metadata, sampul, tumpang tindih/kecepatan subtitel, bingkai video gelap, dan level audio di perangkat sebelum menerbitkan. Hanya masalah kritis yang memblokir penerbitan; draf pribadi selalu dapat disimpan.",
    choiceOptions24Options: "Opsi Pilihan (2–4 opsi)",
    chooseARecordingLimitFrom15: "Pilih batas perekaman dari 15 hingga 180 detik",
    chooseAVideoFrameOrUpload: "Pilih bingkai video atau unggah gambar kustom",
    chooseFileFromDevice: "Pilih berkas dari perangkat...",
    chooseMp3AudioFromDevice: "Pilih MP3 / Audio dari Perangkat",
    chunkedUploadQueue: "Antrean Unggah Bertahap",
    cleanChannelStatus: "Status Kanal Bersih",
    clearLanguageSearch: "Hapus pencarian bahasa",
    clearLocation: "Hapus Lokasi",
    clicks: "Klik:",
    clipLinkCopied: "Tautan klip disalin!",
    clipPublished: "Klip diterbitkan!",
    clipTitle: "Klip Judul",
    closeAudioPicker: "Tutup pemilih audio",
    closeBroadcastDetails: "Tutup Detail Siaran",
    closeDurationModal: "Tutup modal durasi",
    closeKurotubeStudio: "Tutup KuroTube Studio",
    closeLiveBroadcast: "Tutup Siaran Langsung",
    closeLiveModal: "Tutup modal langsung",
    closePost: "Tutup Postingan",
    closeShortsCamera: "Tutup Kamera Shorts",
    collaboration: "Kolaborasi",
    collaborationCommentsClipsReactionDuetRemix: "Kolaborasi, Komentar, Klip, Duet Reaksi, Remix & Danmaku",
    commaSeparatedTagsAnimeAction: "Tag dipisahkan koma (Anime, Aksi...)",
    commentModerationUpdated: "Moderasi komentar diperbarui",
    comments: "komentar",
    comments_2: "Komentar",
    community: "Komunitas",
    communityViewerPermissions: "Izin Komunitas & Penonton",
    communityContributionReviewQueue: "Antrean Tinjauan Kontribusi Komunitas",
    communityContributionsSubDub: "Kontribusi Komunitas (Sub & Dub)",
    communityGuidelinesViolation: "Pelanggaran pedoman komunitas",
    communityPostPublished: "Postingan komunitas diterbitkan",
    communityPostPublished_2: "Postingan komunitas diterbitkan!",
    confirmReject: "Konfirmasi Tolak",
    connectingDeviceCamera: "Menghubungkan kamera perangkat...",
    connectingLiveCamera: "Menghubungkan kamera Langsung...",
    contentIsIntendedForGeneralAudiences: "Konten ditujukan untuk audiens umum, remaja, atau dewasa.",
    contributionRejectedWithReasonSentTo: "Kontribusi ditolak dengan alasan dikirim ke pengirim.",
    contributor: "Kontributor:",
    controlWhoCanSeeThisVideo: "Atur siapa yang dapat melihat video ini",
    copiedToClipboard: "Disalin ke papan klip",
    copy: "Salin",
    copyClipLink: "Salin Tautan Klip",
    copyCurl: "Salin cURL",
    copyTheLinkAboveManually: "Salin tautan di atas secara manual.",
    correct: "Benar",
    couldNotDecodeInThisBrowser: "Tidak dapat didekode di browser ini",
    coverImageUrl: "URL Gambar Sampul",
    createATitleTypeToMention: "Buat judul (ketik @ untuk menyebut kanal)",
    createAVertical916Upload: "Buat unggahan vertikal 9:16",
    createClip: "Buat Klip",
    createClip560s: "Buat Klip (5–60 dtk)",
    createCommunityPost: "Buat Postingan Komunitas",
    createNewApiKey: "Buat Kunci API Baru",
    createNewPlaylist: "Buat Daftar putar Baru",
    createNewSeries: "Buat Serial Baru",
    createPost: "Buat Postingan",
    creating: "Membuat...",
    creatorApiRestEndpointTester: "Penguji Endpoint REST Kreator API",
    creatorApiWebhooksIntegrationAnalytics: "Kreator API, Webhook & Analitik Integrasi",
    creatorChannelNotFoundForThis: "Kanal kreator tidak ditemukan untuk akun ini.",
    creatorOriginalWork: "Karya Asli Kreator",
    creatorStudioMenu: "Menu Studio Kreator",
    critical: "Kritis",
    criticalIssuesFoundDuringPreFlight: "Masalah kritis ditemukan selama pemeriksaan QA Pre-Flight.",
    customThumbnailPngJpgWebp: "Sampul kustom (PNG / JPG / WebP)",
    d: "d",
    danmakuModerationUpdated: "Moderasi danmaku diperbarui",
    decisionPointBranch: "Titik Keputusan (Cabang)",
    decisionTypeToAppeal: "Jenis Keputusan untuk Banding",
    declarePaidSponsorshipsOrBrandPartnerships: "Deklarasikan sponsorship berbayar atau kemitraan brand",
    defaultPublicationZone: "Zona Publikasi Bawaan",
    deleteCard: "Hapus kartu",
    deleteChapter: "Hapus bab",
    deleteCommunityPost: "Hapus postingan komunitas",
    deleteEndScreen: "Hapus layar akhir",
    deletePlaylist: "Hapus daftar putar",
    deletePost: "Hapus postingan",
    deleteSelected: "Hapus yang Dipilih",
    deleteSeries: "Hapus Serial",
    deleteVideo: "Hapus video",
    delta: "Delta",
    devicePhoto: "Foto Perangkat",
    directViewersToOtherEpisodesOr: "Arahkan penonton ke episode atau video lain di kanalmu",
    disableC: "Nonaktifkan C",
    displayFloatingLiveCommentsDirectlyOver: "Tampilkan komentar langsung melayang langsung di atas pemutar video.",
    doNotAttachAVideo: "Jangan lampirkan video",
    doesNotMeetTrackQualityStandards: "Tidak memenuhi standar kualitas trek.",
    donTShowThisVideoTo: "Jangan tampilkan video ini ke penonton di bawah 18 tahun.",
    draft: "DRAF",
    draftHidden: "Draf (tersembunyi)",
    draftSaved: "Draf disimpan",
    dragClipEnd: "Seret akhir klip",
    dragClipStart: "Seret awal klip",
    dragTheScrubberToPreviewLyrics: "Seret scrubber untuk pratinjau waktu lirik...",
    dubbedAlternativeVersion: "Versi Dubbing / Alternatif",
    eGOriginalWorkLicensePermission: "mis. izin lisensi karya asli atau konteks klip",
    edit: "Edit",
    editApprove: "Edit & Setujui",
    editApproveXRaySuggestion: "Edit & Setujui Saran X-Ray",
    editTracks: "Edit & Trek",
    editStreamDetails: "Edit detail siaran",
    editThumbnail: "Edit Sampul",
    editVideoThumbnail: "Edit sampul video",
    editXRayCard: "Edit Kartu X-Ray",
    effects: "Efek",
    enableADisclosureLabelIfVisuals: "Aktifkan label pengungkapan jika visual, suara, atau adegan realistis dibuat menggunakan AI.",
    enableCameraMicrophone: "Aktifkan Kamera & Mikrofon",
    enableIfTheVideoCoversPlot: "Aktifkan jika video membahas akhir plot; penonton dengan Spoiler Guard aktif akan mendapat peringatan sebelum melihat pratinjau/komentar.",
    end: "Akhir",
    endScreenTargetVideo: "Video target layar akhir",
    endScreens: "Layar Akhir",
    endpointsCopyExamples: "Endpoint & Contoh Salinan",
    enterAtLeast2PollOptions: "Masukkan setidaknya 2 opsi jajak pendapat.",
    enterBroadcastOrPremiereTitle: "Masukkan judul siaran atau Tayang perdana...",
    episodeAddedToSeason: "Episode ditambahkan ke musim!",
    episodeTitle: "Judul Episode",
    errorsRateLimit: "Galat / Batas Laju",
    eventType: "Jenis Acara",
    events: "Acara:",
    exampleEpicClimaxBattleMoment: "Contoh: Momen pertarungan klimaks epik!",
    exampleNewEpisodeQACasual: "Contoh: Q&A Episode Baru, Obrolan Santai...",
    exampleStudioAnimediaId: "Contoh: Studio Animedia ID",
    experiments: "eksperimen",
    explainWhyThisModerationDecisionShould: "Jelaskan mengapa keputusan moderasi ini harus dipertimbangkan ulang...",
    failedToAddEpisode: "Gagal menambahkan episode.",
    failedToAddSeason: "Gagal menambahkan musim.",
    failedToApplyBulkAction: "Gagal menerapkan tindakan massal.",
    failedToApplyWinner: "Gagal menerapkan pemenang.",
    failedToApproveContribution: "Gagal menyetujui kontribusi.",
    failedToCopyText: "Gagal menyalin teks.",
    failedToCreateApiKey: "Gagal membuat kunci API.",
    failedToCreateClip: "Gagal membuat klip.",
    failedToCreatePlaylist: "Gagal membuat daftar putar.",
    failedToCreateSeries: "Gagal membuat serial.",
    failedToCreateWebhook: "Gagal membuat webhook.",
    failedToDeletePlaylist: "Gagal menghapus daftar putar.",
    failedToDeletePost: "Gagal menghapus postingan.",
    failedToDeleteSeries: "Gagal menghapus serial.",
    failedToDeleteTrack: "Gagal menghapus trek.",
    failedToDeleteXRayCard: "Gagal menghapus kartu X-Ray.",
    failedToGenerateAiSubtitles: "Gagal membuat subtitel AI.",
    failedToImportShortVideo: "Gagal mengimpor video Pendek.",
    failedToLoadStudioApiData: "Gagal memuat data Studio API.",
    failedToLoadStudioManagementData: "Gagal memuat data manajemen studio.",
    failedToModerateComment: "Gagal memoderasi komentar.",
    failedToModerateDanmaku: "Gagal memoderasi danmaku.",
    failedToPrepareVideoDraft: "Gagal menyiapkan draf video.",
    failedToProcessGalleryVideo: "Gagal memproses video galeri.",
    failedToProcessSuggestion: "Gagal memproses saran.",
    failedToProcessXRaySuggestion: "Gagal memproses saran X-Ray.",
    failedToPublishPost: "Gagal menerbitkan postingan.",
    failedToReachWebhookEndpointCheck: "Gagal mencapai endpoint webhook (periksa CORS / konektivitas server).",
    failedToReadVideoFileMetadata: "Gagal membaca metadata berkas video.",
    failedToRejectContribution: "Gagal menolak kontribusi.",
    failedToReorderCards: "Gagal menyusun ulang kartu.",
    failedToRevokeApiKey: "Gagal mencabut kunci API.",
    failedToRevokeWebhook: "Gagal mencabut webhook.",
    failedToRollbackToBaseline: "Gagal mengembalikan ke baseline.",
    failedToRotateApiKey: "Gagal merotasi kunci API.",
    failedToRotateWebhookSecret: "Gagal merotasi secret webhook.",
    failedToRunPreFlightQa: "Gagal menjalankan analisis media QA Pre-Flight.",
    failedToSaveABExperiment: "Gagal menyimpan eksperimen A/B.",
    failedToSaveInteractiveEvent: "Gagal menyimpan acara interaktif.",
    failedToSaveLyrics: "Gagal menyimpan lirik.",
    failedToSaveReleaseSchedule: "Gagal menyimpan jadwal rilis.",
    failedToSaveShortRecording: "Gagal menyimpan rekaman Pendek.",
    failedToSaveVideoChanges: "Gagal menyimpan perubahan video.",
    failedToSaveXRayCard: "Gagal menyimpan kartu X-Ray.",
    failedToSaveXRayEdit: "Gagal menyimpan edit X-Ray.",
    failedToSubmitAppeal: "Gagal mengirim banding.",
    failedToTriggerWebhookEvent: "Gagal memicu acara webhook.",
    failedToUpdateExperimentStatus: "Gagal memperbarui status eksperimen.",
    failedToUpdateStatus: "Gagal memperbarui status.",
    failedToUpdateWebhookStatus: "Gagal memperbarui status webhook.",
    failedToUploadTrack: "Gagal mengunggah trek.",
    failedToUploadVideoFile: "Gagal mengunggah berkas video.",
    filterAnalyticsVideo: "Filter video analitik",
    filterAttachedTracksList: "Filter daftar trek terlampir",
    filterLanguages: "Filter bahasa...",
    filterThumbnailTranslationsList: "Filter daftar terjemahan sampul",
    filterTracks: "Filter trek...",
    filterVideoType: "Filter jenis video",
    filterVisibility: "Filter visibilitas",
    filters: "Filter",
    fixSuggestion: "Saran perbaikan:",
    flip: "Balik",
    forward1Second: "Maju 1 detik",
    frameLoopCapture: "Tangkapan Bingkai & Putaran",
    frameSamplingUnsupportedCorsBlocked: "Pengambilan sampel bingkai tidak didukung / CORS diblokir",
    generatingThumbnailSprite: "Membuat sampul & sprite...",
    goLive: "Mulai Langsung",
    h: "h",
    heart: "Hati",
    hidden: "tersembunyi",
    hideDraft: "Sembunyikan draf",
    homeCardPreview: "Pratinjau Kartu Beranda",
    httpsYourDomainComWebhook: "https://domain-kamu.com/webhook",
    iHaveReviewedTheNonCritical: "Saya telah meninjau peringatan non-kritis di bawah dan tetap ingin mengizinkan penerbitan video ini.",
    importLrcVttFileToPreview: "Impor Berkas .LRC / .VTT untuk Pratinjau",
    impressions: "Tayangan:",
    inClientWebviewSpaModeHttp: "Dalam mode WebView/SPA klien, pengiriman HTTP POST ke endpoint eksternal menggunakan fetch langsung dan tunduk pada kebijakan CORS endpoint tujuan. Dalam deployment Cloud Functions, pengiriman berjalan server-ke-server tanpa batas CORS.",
    inVideoCards: "Kartu Dalam Video",
    indonesianDubbing: "Dubbing Indonesia",
    integrationNameEGObsAutomation: "Nama integrasi (mis. Otomasi OBS)",
    interactiveEventSaved: "Acara interaktif disimpan!",
    interactiveTimelineEditor: "Editor Timeline Interaktif",
    interactiveVideoBranchingQuizPoll: "Video Interaktif (Percabangan, Kuis, Jajak Pendapat)",
    interactiveVideoAnalytics: "Analitik Video Interaktif",
    intro: "Intro",
    invalidFile: "Berkas tidak sah.",
    invalidShortVideoFormat: "Format video Pendek tidak sah.",
    isThisVideoMadeForKids: "Apakah video ini dibuat untuk anak-anak? (Wajib)",
    issueApiKey: "Terbitkan Kunci API",
    jumpSec: "Lompat (dtk)",
    kuroAnalytics: "Analitik Kuro",
    kurotubeCreator: "Kreator KuroTube",
    kurotubeCreatorChannel: "Kanal kreator KuroTube.",
    kurotubeGuest: "Tamu KuroTube",
    kurotubeStudioEncounteredAnError: "KuroTube Studio Mengalami Galat",
    kurotubeStudioManagementTools: "Alat Manajemen KuroTube Studio",
    kurotubeStudioModes: "Mode KuroTube Studio",
    kurotubeStudioOnlyDisplaysRealMetrics: "KuroTube Studio hanya menampilkan metrik asli dari penayangan, waktu tonton, komentar, dan langgananmu. Unggah dan tonton videomu untuk mulai merekam telemetri.",
    kurotubeZoneCategory: "Zona / Kategori KuroTube",
    last30Days: "30 Hari Terakhir",
    last7Days: "7 Hari Terakhir",
    last90Days: "90 Hari Terakhir",
    lastUsed: "Terakhir digunakan:",
    licenseDistributionRights: "Lisensi & Hak Distribusi",
    lighting: "Pencahayaan",
    likes: "suka",
    limit: "Batas",
    liveAudio: "Audio Langsung",
    liveInteractionModerationSyncedSettings: "Interaksi Langsung & Moderasi (Pengaturan Tersinkron)",
    liveReadinessPremiereSchedule: "Kesiapan Langsung & Jadwal Tayang perdana",
    liveStreamingStatus: "Status Siaran Langsung",
    liveTelemetryStatisticalVerdict: "Telemetri Langsung & Putusan Statistik",
    location: "Lokasi",
    locationContentZone: "Lokasi & Zona Konten",
    locationZone: "Lokasi • Zona",
    lyricsJapanese: "Lirik (Jepang)",
    lyricsContentOrFileIsEmpty: "Isi atau berkas lirik kosong.",
    lyricsLabelEGRomajiEnglish: "Label lirik (mis. Romaji + Terjemahan Inggris)",
    lyricsLanguage: "Bahasa lirik",
    lyricsTrackLabel: "Label trek lirik",
    madeForKids: "Dibuat untuk Anak",
    madeSpecificallyForKids: "Dibuat khusus untuk Anak",
    mainThumbnail: "Sampul Utama",
    manageContentPlaylists: "Kelola Konten & Daftar putar",
    manageInteractionsCollaboration: "Kelola Interaksi & Kolaborasi",
    manageSha256HashedApiKeys: "Kelola kunci API hash SHA-256, endpoint REST terbatas laju, dan webhook bertanda tangan HMAC-SHA256.",
    manageStudio: "Kelola Studio",
    markAsInstrumentalTrackFor1: "Tandai sebagai Trek Instrumental (untuk mode Karaoke 1-ketukan)",
    markAsSpoilerFollowsSpoilerGuard: "Tandai sebagai Spoiler (mengikuti aturan Spoiler Guard)",
    markClipAsSpoiler: "Tandai Klip sebagai Spoiler",
    markThisVideoAsGreatFor: "Tandai video ini bagus untuk latihan bahasa dengan Mode Belajar, tangkapan kosakata subtitel & pengulangan baris.",
    markVideoAsSpoilerHeavy: "Tandai Video sebagai Penuh Spoiler",
    max3ThumbnailVariants2Title: "Maks 3 varian sampul & 2 varian judul • signifikansi Z-test 95% + pagar retensi",
    maxRetries: "Maks percobaan ulang:",
    mediaMetadataCheckBeforePublishing: "Pemeriksaan media & metadata sebelum menerbitkan",
    mentionChannel: "Sebut kanal",
    messageCannotBeEmpty: "Pesan tidak boleh kosong.",
    mic: "Mik",
    microphoneMuted: "Mikrofon dibisukan",
    minSamplesVariant: "Min Sampel/Varian:",
    moderationWarning: "Peringatan Moderasi",
    more: "Selengkapnya",
    moveDown: "Pindah ke bawah",
    moveUp: "Pindah ke atas",
    moveZone: "Pindah Zona",
    mp4WebmMovOrMkvAutomatically: "MP4, WEBM, MOV, atau MKV • Otomatis membuka layar Tambah detail",
    multiPartSeries: "Serial Multi-Bagian",
    mute: "Bisukan",
    muted: "Dibisukan",
    myVideoContainsPaidPromotion: "Videoku mengandung promosi berbayar",
    newApiKeyShownOnceOnly: "Kunci API Baru (Hanya Ditampilkan Sekali)",
    newEpisodeDraftViaApi: "Draf Episode Baru via API",
    newPlaylistName: "Nama daftar putar baru",
    newPlaylistVisibility: "Visibilitas daftar putar baru",
    newSeries: "Serial Baru",
    newShort: "Pendek Baru",
    newUpdateFromKurotubeStudio: "Pembaruan baru dari KuroTube Studio!",
    newUpload: "Unggahan Baru",
    newUploadsAndInteractionsAreDisabled: "Unggahan dan interaksi baru dinonaktifkan hingga Admin menyetujui bandingmu.",
    newVideo: "Video Baru",
    noActiveABExperimentsYet: "Belum ada eksperimen A/B aktif. Buka editor video di Video Saya untuk mulai pengujian varian.",
    noApiKeysYetCreateYour: "Belum ada kunci API. Buat kunci pertamamu di atas untuk mengakses endpoint REST Kreator.",
    noChaptersYetClickAddChapter: "Belum ada bab. Klik Tambah Bab untuk membagi segmen video.",
    noCommentsOnYourVideosYet: "Belum ada komentar di videomu.",
    noCommunityPostsForYourChannel: "Belum ada postingan komunitas untuk kanalmu.",
    noCommunityXRaySuggestionsAwaiting: "Tidak ada saran X-Ray komunitas yang menunggu peninjauan.",
    noCompletePlaybackSessionsYetTo: "Belum ada sesi pemutaran lengkap untuk membuat kurva retensi. Tonton salah satu videomu di halaman Tonton selama beberapa detik untuk merekam sampel asli.",
    noDanmakuOnYourVideosYet: "Belum ada danmaku di videomu.",
    noEndScreenVideoRecommendationsYet: "Belum ada rekomendasi video layar akhir.",
    noIncomingContributionsForYourVideos: "Belum ada kontribusi masuk untuk videomu.",
    noInteractiveCardsScheduledAtAny: "Belum ada kartu interaktif yang dijadwalkan pada stempel waktu apa pun.",
    noInteractiveEventsDecisionQuizPoll: "Belum ada acara interaktif (Keputusan/Kuis/Jajak Pendapat) atau respons penonton yang direkam.",
    noInteractiveEventsYet: "Belum ada acara interaktif.",
    noMatchingChannelsFound: "Tidak ada kanal yang cocok ditemukan.",
    noPlaylistsYetCreateYourFirst: "Belum ada daftar putar. Buat daftar putar pertamamu di bawah.",
    noPremiereSchedulesYet: "Belum Ada Jadwal Tayang perdana",
    noRealAnalyticsDataYet: "Belum Ada Data Analitik Asli",
    noSavedPlaylistsYet: "Belum ada daftar putar tersimpan.",
    noSessionRecordsInThisCategory: "Belum ada catatan sesi di kategori ini.",
    noValidLyricsTimestampsFoundUse: "Tidak ditemukan stempel waktu lirik yang sah (gunakan format LRC [mm:ss.xx] atau VTT).",
    noValidSubtitleTimeCuesFound: "Tidak ditemukan isyarat waktu subtitel yang sah (mendukung VTT, SRT, ASS).",
    noVideosInThisFilter: "Tidak Ada Video di Filter Ini",
    noVideosOnThisChannelYet: "Belum ada video di kanal ini",
    noWebhookEventDeliveriesYet: "Belum ada pengiriman acara webhook.",
    noXRayCardSuggestionsSubmitted: "Belum ada saran Kartu X-Ray yang dikirim untuk videomu.",
    noXRayCardsForThis: "Belum ada kartu X-Ray untuk video ini.",
    noItIsNotMadeFor: "Tidak, video ini tidak dibuat untuk anak-anak",
    nodeJsExpressWebhookHmacSha256: "Verifikasi HMAC-SHA256 webhook Node.js / Express",
    nonCriticalWarningsAcknowledgedVideoIs: "Peringatan non-kritis diakui. Video siap diterbitkan.",
    officialAnimatedSeries: "Serial animasi resmi.",
    on: "AKTIF",
    onlyAdminsOrModeratorsCanExecute: "Hanya Admin atau Moderator yang dapat menjalankan tindakan moderasi.",
    onlyAdminsOrModeratorsCanProcess: "Hanya Admin atau Moderator yang dapat memproses banding.",
    onlyTheSha256HashIs: "Hanya hash SHA-256 yang disimpan di basis data. Rotasi kunci jika hilang.",
    openAnyVideoInTheContent: "Buka video apa pun di tab Konten atau Edit & Trek, lalu atur Visibilitas ke Terjadwal / Tayang perdana.",
    openQa: "Buka QA",
    openWaitingRoom: "Buka Ruang Tunggu",
    option: "Opsi",
    optionalImageUrlHttpsOr: "URL gambar opsional (https://... atau ./...)",
    optionalLinkHttpsOrWatch: "Tautan opsional (https://... atau /tonton/...)",
    orient: "Orientasi",
    originalVideoLanguage: "Bahasa Video Asli",
    paidPromotionBrand: "Promosi berbayar & brand",
    pasteYourBearerApiKeyKrt: "Tempel kunci API Bearer-mu (krt_langsung_...)",
    pathsCompleted: "jalur selesai",
    pause: "Jeda",
    paused: "Dijeda",
    percentageOfViewersRetainedUpTo: "Persentase penonton yang bertahan hingga setiap stempel waktu berdasarkan sampel pemutaran asli.",
    personalizedAdsCertainFeaturesWillBe: "Iklan yang dipersonalisasi & fitur tertentu akan dibatasi demi keselamatan anak.",
    pick: "Pilih",
    pickAQuickPhotoOrUpload: "Pilih foto cepat atau unggah dari galeri:",
    pickDeviceVideo: "Pilih Video Perangkat",
    pickVideoFromGalleryDeviceStorage: "Pilih video dari galeri / penyimpanan perangkat",
    playlistCreated: "Daftar putar dibuat",
    playlistDeleted: "Daftar putar dihapus",
    playlistNameEGEpisodes1: "Nama daftar putar (mis. Koleksi Episode 1-12)",
    playlistNameEGFavoriteAnime: "Nama daftar putar (mis., Anime Favorit 2026)",
    playlistTitleCannotBeEmpty: "Judul daftar putar tidak boleh kosong.",
    playlistVisibility: "Visibilitas daftar putar",
    pleaseSignInFirstToAccess: "Silakan masuk dulu untuk mengakses KuroTube Studio.",
    pleaseWriteYourAppealReasonFirst: "Silakan tulis alasan bandingmu dulu.",
    poll: "Jajak Pendapat",
    pollOptions: "Opsi Jajak Pendapat",
    popularChoicePaths: "Jalur Pilihan Populer:",
    post: "Postingan",
    postAttachment: "Lampiran postingan",
    postDeleted: "Postingan dihapus",
    practice: "Latihan",
    practiceMode: "MODE LATIHAN",
    preFlightQaAnalysisCancelledVideo: "Analisis QA Pre-Flight dibatalkan. Draf video tetap aman.",
    preFlightQaCompletedWithSome: "QA Pre-Flight selesai dengan beberapa peringatan non-kritis.",
    preFlightQaReady: "QA Pre-Flight Siap",
    prePublishPreFlightQa: "QA Pre-Flight Pra-Terbit",
    premiereVideosFeatureACountdownWaiting: "Video Tayang perdana menampilkan ruang tunggu hitung mundur dan obrolan langsung nyata-waktu sebelum pemutaran dimulai.",
    premieresScheduledReleases: "Tayang perdana & Rilisan Terjadwal",
    preparingAddDetailsScreen: "Menyiapkan layar Tambah detail...",
    preparingThumbnails: "Menyiapkan sampul...",
    preview: "Pratinjau",
    previewFrom: "Pratinjau dari",
    primaryThumbnailDefault: "Sampul Utama (Bawaan)",
    private: "Pribadi",
    privateVideoDraftTitle: "Judul draf video pribadi",
    privateDraft: "pribadi/draf",
    proposer: "Pengusul:",
    public: "publik",
    public_2: "Publik",
    publicCommunityCircleFeed: "Publik • Umpan Komunitas & Lingkaran",
    publishClip: "Terbitkan Klip",
    publishPost: "Terbitkan Postingan",
    publishVideosToCompareReleaseHour: "Terbitkan video untuk membandingkan performa jam rilis.",
    published: "Diterbitkan",
    publishing: "Menerbitkan...",
    qaReportIsStaleReRun: "Laporan QA kedaluwarsa • Jalankan ulang sebelum menerbitkan",
    questionOrInteractiveChoicePrompt: "Pertanyaan atau prompt pilihan interaktif...",
    queueHistory: "Antrean & Riwayat",
    quizAccuracy: "Akurasi Kuis:",
    quizAnswerExplanationShownAfterViewer: "Penjelasan jawaban kuis ditampilkan setelah penonton menjawab...",
    quotaOnDeviceProcessing: "Kuota & Pemrosesan di Perangkat",
    range: "rentang",
    range15180Seconds: "rentang 15–180 detik",
    rateLimitErrorSchemaWebhookHmac: "Batas Laju, Skema Galat & Verifikasi HMAC Webhook",
    reRunQa: "Jalankan Ulang QA",
    readyToEditDetails: "Siap mengedit detail",
    readyToSaveOnUploadSave: "Siap disimpan saat Unggah/Simpan",
    realMultiViewerLiveStreamingIs: "Siaran langsung multi-penonton asli tidak disimulasikan atau dipalsukan di lingkungan WebView lokal ini karena penyiaran RTMP/HLS atau WebRTC memerlukan server ingest eksternal dan SFU/CDN.",
    realTimeAnalytics: "Analitik Nyata-Waktu",
    realTimeDanmaku: "Danmaku Nyata-Waktu",
    realTimeTimelineReactions: "Reaksi Timeline Nyata-Waktu",
    reason: "Alasan:",
    recentContent: "Konten Terbaru",
    recommendedProductionIntegrationOptions: "Opsi Integrasi Produksi yang Direkomendasikan:",
    recordingOutputIsEmptyMakeSure: "Output rekaman kosong. Pastikan kamera aktif atau impor video dari galeri.",
    redeliverySucceeded: "Pengiriman ulang berhasil!",
    refreshAnalytics: "Segarkan analitik",
    regardlessOfYourLocationYouAre: "Terlepas dari lokasimu, kamu secara hukum wajib mematuhi Children's Daring Privasi Protection Act (COPPA) & Pedoman Komunitas KuroTube.",
    regardlessOfYourLocationYouRe: "Terlepas dari lokasimu, kamu secara hukum wajib mematuhi Children's Daring Privasi Protection Act (COPPA). Beri tahu kami apakah kontenmu dibuat untuk anak-anak.",
    regularVideo: "Video Reguler",
    releaseScheduleAddedToCalendar: "Jadwal rilis ditambahkan ke Kalender!",
    reload: "Muat Ulang",
    reloadStudio: "Muat Ulang Studio",
    remixCreation: "Pembuatan Remix",
    removeAudio: "Hapus Audio",
    removeFromQueue: "Hapus dari antrean",
    removeImage: "Hapus gambar",
    removePoll: "Hapus Jajak Pendapat",
    replace: "Ganti",
    reportNotFound: "Laporan tidak ditemukan.",
    reselectFile: "Pilih ulang berkas",
    responses: "tanggapan",
    restrictCertainChatFeaturesPerCoppa: "Batasi fitur obrolan tertentu sesuai kebijakan COPPA",
    resume: "Lanjutkan",
    retouch: "Retus",
    retry: "Coba Lagi",
    retryFailed: "Percobaan ulang gagal.",
    retryAfterWaitSecondsWhenHttp: "Retry-Setelah: Tunggu beberapa detik saat HTTP 429 RATE_Terbatas dikembalikan",
    reviewCommunitySubtitlesDubbingAndX: "Tinjau saran subtitel komunitas, sulih suara, dan Kartu Info X-Ray sebelum menerbitkan ke halaman tonton.",
    reviewerNote: "Catatan Peninjau:",
    revoked: "Dicabut",
    rollbackBaseline: "Kembalikan ke Baseline",
    rotate: "Putar",
    rotateSecret: "Rotasi Secret",
    rtcpeerconnectionAvailable: "RTCPeerConnection Tersedia",
    runABTest: "Jalankan Uji A/B",
    running: "Berjalan...",
    s: "dtk",
    savePublishCard: "Simpan & Terbitkan Kartu",
    savePublishLyricsTrack: "Simpan & Terbitkan Trek Lirik",
    saveCardChanges: "Simpan Perubahan Kartu",
    saveDraft: "Simpan Draf",
    saveNewSeries: "Simpan Serial Baru",
    savePlaylist: "Simpan Daftar Putar",
    savePrivateDraft: "Simpan Draf Pribadi",
    saveSchedule: "Simpan Jadwal",
    saveSettings: "Simpan Pengaturan",
    saveThisVideoToYourChannel: "Simpan video ini ke koleksi daftar putar atau serial kanalmu",
    saveWebhook: "Simpan Webhook",
    sceneContextDescription: "Deskripsi konteks adegan...",
    schedulePremiere: "Jadwalkan & Tayang Perdana",
    scheduleEpisodeRelease: "Jadwalkan Rilis Episode",
    scheduleLatestVideoAsPremiere: "Jadwalkan Video Terbaru sebagai Tayang Perdana",
    scheduleNotSet: "Jadwal belum diatur",
    scheduled: "Dijadwalkan",
    scheduledReleaseTime: "Waktu rilis terjadwal",
    scheduledReleaseTime_2: "Waktu Rilis Terjadwal",
    sdhDeafHohSfxSpeakers: "SDH (Tuli/HoH: [SFX] & Pembicara)",
    sdhTracksMustBeOfType: "Trek SDH harus bertipe subtitle.",
    searchAiCaptionTargetLanguage: "Cari bahasa target teks AI...",
    searchOrTypeCityCountryE: "Cari atau ketik kota / negara (mis. Tokyo, Jepang)",
    searchVideoTitleOrZone: "Cari judul video atau zona...",
    searchingChannels: "Mencari kanal...",
    seasonsFor: "Musim untuk",
    sec: "dtk",
    second: "Detik",
    secondsBeforeEnd: "Detik sebelum berakhir",
    select916ShortsVideo: "Pilih Video Shorts 9:16",
    selectASeasonAndVideoFirst: "Pilih musim dan video terlebih dahulu.",
    selectAValidScheduledBroadcastTime: "Pilih waktu siaran terjadwal yang sah.",
    selectAnImageFilePngJpg: "Pilih berkas gambar (PNG/JPG/WebP) untuk sampul.",
    selectAnImageFilePngJpg_2: "Pilih berkas gambar (PNG/JPG/WebP) untuk terjemahan sampul.",
    selectAtLeastOneValidApi: "Pilih setidaknya satu cakupan izin API yang sah.",
    selectAtLeastOneWebhookEvent: "Pilih setidaknya satu jenis acara webhook.",
    selectAudience: "Pilih audiens",
    selectFiles: "Pilih Berkas",
    selectHd169VideoFile: "Pilih berkas video HD / 16:9 dari perangkat",
    selectLanguageForThumbnailTranslation: "Pilih bahasa untuk terjemahan sampul",
    selectManually: "Pilih Manual",
    selectMultiPartEpisodes: "Pilih Episode Multi-Bagian",
    selectRemovedVideo: "Pilih Video yang Dihapus",
    selectRestEndpoint: "Pilih Endpoint REST",
    selectVideoFile: "Pilih berkas video",
    selectVideoFilesToUpload: "Pilih berkas video untuk diunggah",
    selected: "dipilih",
    seriesDeleted: "Serial dihapus.",
    seriesId: "ID Serial",
    seriesTitleEGAzureHorizon: "Judul serial (mis. Azure Horizon)",
    sessions: "sesi",
    setAsPremiere: "Jadikan Tayang Perdana",
    setTitleVisibilityAndAudienceCompliance: "Atur judul, visibilitas, dan kepatuhan audiens",
    setUpPremiereCountdown: "Siapkan hitung mundur tayang perdana",
    shareLatestEpisodeAnnouncementsOrGreet: "Bagikan pengumuman episode terbaru atau sapa penggemar...",
    shareStreamLink: "Bagikan Tautan Siaran",
    shortSeriesSynopsis: "Sinopsis serial singkat...",
    shortsVertical916: "Shorts (Vertikal 9:16)",
    shortsVideoDuration: "Durasi Video Shorts",
    shortsVideoDurationSlider15To: "Penggeser durasi video Shorts 15 hingga 180 detik",
    show: "Tampilkan",
    showComment: "Tampilkan komentar",
    showCountdownLiveChatRoomBefore: "Tampilkan hitung mundur & ruang obrolan langsung sebelum video diputar.",
    showDanmaku: "Tampilkan danmaku",
    showDislikeCount: "Tampilkan jumlah dislike",
    showLess: "Tampilkan lebih sedikit",
    shownWhenAViewerSLanguage: "Ditampilkan saat bahasa penonton tidak memiliki sampul lokal.",
    sign: "SIGN",
    signInNow: "Masuk Sekarang",
    signInToDeleteVideos: "Masuk untuk menghapus video.",
    signInToKurotubeStudio: "Masuk ke KuroTube Studio",
    signInToManageUploadQueues: "Masuk untuk mengelola antrean unggahan, konten video, analitik retensi, dan Tayang perdana kanal.",
    signInToSubmitAnAppeal: "Masuk untuk mengajukan banding.",
    signLanguageInterpreterPip: "Juru Bahasa Isyarat (PiP)",
    signLanguageTracksMustBeOf: "Trek Bahasa Isyarat harus bertipe video.",
    someTracksFailedToUpload: "Beberapa trek gagal diunggah.",
    splitEpisodeSegmentsSoViewersCan: "Bagi segmen episode agar penonton dapat melompat ke momen penting",
    standardDubbingAudio: "Sulih Suara / Audio Standar",
    standardKurotubeLicense: "Lisensi Standar KuroTube",
    standardSubtitles: "Subtitle Standar",
    standardVideoVersion: "Versi Video Standar",
    start: "Mulai",
    startSeconds: "Mulai (detik)",
    startPart: "Mulai Bagian",
    startTimeForChapter: "Waktu mulai bab",
    stop: "Berhenti",
    stopPracticeMode: "Hentikan mode latihan",
    stopShortsRecording: "Hentikan perekaman Shorts",
    storageUsed: "Penyimpanan digunakan:",
    studioComplianceQuality: "Kepatuhan & Kualitas Studio",
    studyFriendly: "Ramah Belajar",
    studyFriendly_2: "Ramah Belajar",
    submitModerationAppeal: "Ajukan Banding Moderasi",
    subtitleFileIsEmpty: "Berkas subtitel kosong.",
    subtitleLabel: "Label subtitel",
    subtitleLabelAutoFilledByLanguage: "Label subtitel (diisi otomatis berdasarkan bahasa)",
    subtitleLanguage: "Bahasa subtitel",
    subtitlesVttSrtAssAiCaptions: "Subtitel (VTT / SRT / ASS) & Teks AI",
    subtitlesAudio: "Subtitel & Audio",
    subtitlesLyricsAudioVideo: "Subtitel, Lirik, Audio & Video",
    suchAsPaidProductPlacementSponsorships: "Seperti penempatan produk berbayar, sponsorship, atau endorsement.",
    syncedLyricsKaraokeLrcEnhancedLrc: "Lirik Tersinkron & Karaoke (LRC / Enhanced LRC / VTT)",
    tapUploadAboveToSelectA: "Ketuk Unggah di atas untuk memilih video dan melengkapi detail penerbitannya.",
    targetAiSubtitleLanguage: "Bahasa subtitel AI target",
    tellViewersAboutYourVideoTimestamps: "Beri tahu penonton tentang videomu, stempel waktu, kredit, atau #tag",
    testNewUploadEvent: "Uji Acara baru_unggah",
    testThumbnailsTitlesWithStatisticalSignificance: "Uji sampul & judul dengan signifikansi statistik",
    testTitlesAndThumbnails: "Uji judul dan sampul",
    theVideoOwnerDisabledClipCreation: "Pemilik video menonaktifkan pembuatan klip untuk video ini.",
    thereAreNoActiveWarningsOr: "Tidak ada peringatan aktif atau sanksi moderasi di akunmu.",
    thumbnailSubtitles: "Sampul & Subtitel",
    thumbnailBUrlData: "URL / data Sampul B",
    thumbnailCUrlData: "URL / data Sampul C",
    thumbnailTranslations: "Terjemahan Sampul",
    thumbnailVariantC: "Varian Sampul C",
    time: "Waktu:",
    timestampSeconds: "Timestamp (Detik)",
    titleEGFrierenSawanoHiroyuki: "Judul (mis. Frieren, Sawano Hiroyuki — OST)",
    titleThumbnailABExperiment: "Eksperimen A/B Judul & Sampul",
    titleThumbnailABExperiments: "Eksperimen A/B Judul & Sampul",
    titleThumbnailRolledBackToBaseline: "Judul & sampul dikembalikan ke baseline.",
    titleThumbnailOrTrackListChanged: "Judul, sampul, atau daftar trek berubah sejak laporan QA terakhir. Jalankan ulang QA sebelum menerbitkan agar hasilnya akurat.",
    to: "ke",
    toHelpViewersDiscoverYourVideo: "untuk membantu penonton menemukan videomu.",
    topicBroadcastNote: "Topik / Catatan Siaran",
    totalCalls: "Total Panggilan",
    totalDuration: "Total Durasi:",
    totalViews: "total penayangan",
    trackRemoved: "Trek Dihapus",
    trackVersionHistory: "Riwayat Versi Trek",
    unlisted: "tidak terdaftar",
    unlisted_2: "Tidak Terdaftar",
    unpin: "Lepas Sematan",
    unsupportedVideoFormat: "Format video tidak didukung.",
    upcomingEpisodeTitle: "Judul Episode Mendatang",
    upload: "Unggah",
    upload1OrMultipleAudioDubs: "Unggah 1 atau Beberapa Dub Audio",
    upload1OrMultipleVideoDub: "Unggah 1 atau Beberapa Trek Dub Video",
    upload1OrMultipleVttSrt: "Unggah 1 atau Beberapa Berkas VTT / SRT / ASS",
    uploadFailed: "Unggah gagal",
    uploadFormat: "Format Unggahan",
    uploadFromGallery: "Unggah dari galeri",
    uploadNow: "Unggah Sekarang",
    uploadSequentialAnimeTutorialEpisodes: "Unggah episode anime / tutorial berurutan",
    uploadVideosViaTheUploadTab: "Unggah video lewat tab Unggah untuk mengelola detail, subtitel, dan jadwal rilis di sini.",
    uploadingDetails: "Mengunggah detail...",
    uploadingVideo: "Mengunggah video...",
    uploadsAreAutomaticallyPausedBecauseUpload: "Unggahan dijeda otomatis karena mode \"Unggah lewat Wi-Fi saja\" aktif.",
    uploadsAreSplitInto256Kb: "Unggahan dibagi menjadi potongan 256 KB agar dapat dilanjutkan dengan aman jika terputus. Kandidat sampul dan sprite seek diekstrak langsung di perangkat sebelum membuka layar Tambah detail.",
    usage: "Penggunaan:",
    useTheEditButtonOnEach: "Gunakan tombol edit pada setiap video untuk mengelola Visibilitas, Audiens COPPA, sebutan @kanal di judul, Promosi Berbayar, Bab Timeline, Subtitel AI, dan Layar Akhir.",
    useTheSliderOrLeftRight: "Gunakan penggeser atau tombol panah kiri/kanan pada penanda untuk menggeser detik.",
    userIsNotAuthenticated: "Pengguna tidak terautentikasi.",
    userNotFound: "Pengguna tidak ditemukan.",
    variantBThumbnail: "Sampul Varian B",
    variantBTitleMax2Title: "Judul Varian B (Maks 2 varian judul total)",
    versionHistory: "Riwayat Versi",
    viaInviteLinkOnly: "Hanya lewat tautan undangan",
    videoCards: "Kartu Video",
    videoChapters: "Bab Video",
    videoDeleted: "Video Dihapus",
    videoDescriptionUpTo10000Characters: "Deskripsi video hingga 10000 karakter",
    videoDetailsUploadedSaved: "Detail video diunggah & disimpan",
    videoDubbingTrackLanguageVersion: "Trek Sulih Suara Video / Versi Bahasa",
    videoDubbingTrackLanguage: "Bahasa trek sulih suara video",
    videoDubbingTracks: "Trek Sulih Suara Video",
    videoFrameOptions: "Opsi Bingkai Video",
    videoFrameSampling: "Pengambilan Sampel Bingkai Video",
    videoLocation: "Video Lokasi",
    videoMoodVibeMoodDiscovery: "Mood / Vibe Video (Penemuan Mood)",
    videoMoodSpoilerProtectionAiLanguage: "Mood Video, Perlindungan Spoiler, AI, Bahasa & Tag",
    videoNotFound: "Video tidak ditemukan.",
    videoPassedAllPreFlightQa: "Video lolos semua pemeriksaan QA Pre-Flight!",
    videoPreview: "Pratinjau Video",
    videoReadyCompleteDetailsBeforePublishing: "Video siap! Lengkapi detail sebelum menerbitkan.",
    videoRemoval: "Penghapusan Video",
    videoSyncOffsetMilliseconds: "Offset sinkron video milidetik",
    videoTagsCommaSeparatedMax20: "Tag Video (Dipisahkan koma, maks 20)",
    videoTitleIsRequired: "Judul video wajib diisi.",
    videoTitleMustBe100Characters: "Judul video harus 100 karakter atau kurang.",
    videoTrackLabel: "Label trek video",
    videosCommentsCommunityPosts: "video, komentar & postingan komunitas",
    viewAll: "Lihat semua",
    viewerClipping: "Klip Penonton",
    viewerSuggestions: "Saran Penonton",
    viewers: "penonton",
    views: "penayangan",
    visibility: "Visibilitas",
    warningHistoryAppealStatus: "Riwayat Peringatan & Status Banding",
    warnings: "Peringatan",
    webhookCreatedCopyYourHmacSigning: "Webhook dibuat. Salin secret penandatanganan HMAC-mu sekarang.",
    webhookDeliveryLogNotFound: "Webhook delivery log tidak ditemukan.",
    webhookDeliveryLogsMax5Retries: "Log Pengiriman Webhook (Maks 5 Percobaan Ulang + Meninggal Letter)",
    webhookEnabled: "Webhook diaktifkan.",
    webhookEndpointUrl: "URL Endpoint Webhook",
    webhookEndpointUrlIsInvalidOr: "URL endpoint webhook tidak sah atau diblokir.",
    webhookHmacSigningSecretShownOnce: "Secret Penandatanganan HMAC Webhook (Hanya Ditampilkan Sekali)",
    webhookName: "Nama Webhook",
    webhookNameEGDiscordRelay: "Nama webhook (mis. Relay Discord)",
    webhookNameCannotBeEmpty: "Nama webhook tidak boleh kosong.",
    webhookNotFound: "Webhook tidak ditemukan.",
    webhookRevoked: "Webhook Dicabut.",
    webhookSigningSecretRotated: "Secret penandatanganan webhook dirotasi.",
    webhooksOkDlq: "Webhook (OK / DLQ)",
    webvttStoredInBlob: "WebVTT disimpan di blob.",
    whatAreYouWorkingOnShare: "Apa yang sedang kamu kerjakan? Bagikan klip, jajak pendapat, atau rilisan terbarumu...",
    winningVariantAppliedToVideo: "Varian pemenang diterapkan ke video!",
    writeAClearRejectionReasonFor: "Tulis alasan penolakan yang jelas untuk kontributor...",
    writeAMessageOrAttachA: "Tulis pesan atau lampirkan foto/video dulu.",
    writeFullEpisodeSynopsisKeyChapter: "Tulis sinopsis episode lengkap, stempel waktu bab kunci, kredit musik, tautan referensi, atau @sebut kanal kolaborator...",
    xKurotubeDeliveryEventIdUse: "X-KuroTube-Delivery: <acara_id> (gunakan sebagai kunci idempotensi)",
    xRatelimitLimitMaximumRequestsPer: "X-RateLimit-Batas: Permintaan maksimum per menit untuk kunci API",
    xRatelimitRemainingRemainingQuotaIn: "X-RateLimit-Remaining: Sisa kuota di jendela aktif",
    xRatelimitResetEpochSecondsWhen: "X-RateLimit-Reset: Detik epoch saat kuota diatur ulang",
    xRayCardCategory: "Kategori kartu X-Ray",
    xRayCardEditedPublished: "Kartu X-Ray diedit & diterbitkan.",
    xRayCardUpdated: "Kartu X-Ray diperbarui.",
    xRayInfoCards: "Kartu Info X-Ray",
    xRayInfoCardsCommunitySuggestions: "Kartu Info X-Ray & Saran Komunitas",
    xRayPublishStatus: "Status terbit X-Ray",
    xRaySuggestionEditedPublished: "Saran X-Ray diedit & diterbitkan.",
    xRaySuggestions: "Saran X-Ray",
    yesItIsMadeForKids: "Ya, video ini dibuat untuk anak-anak",
    youCanChoose1ImageFor: "Kamu dapat memilih 1 gambar untuk bahasa yang dipilih, atau memilih beberapa berkas bernama ",
    youDoNotHaveAnySeries: "Kamu belum memiliki serial apa pun. Buat serial pertamamu di atas!",
    youDoNotHavePermissionTo: "Kamu tidak memiliki izin untuk menghapus video ini.",
    youDoNotHavePermissionTo_2: "Kamu tidak memiliki izin untuk mengedit video ini.",
    yourAccountIsSuspendedBanned: "Akunmu Ditangguhkan (Diblokir)",
    zone: "Zona:",
  },
  moderation: {
    accountsToManageDemoSeederModeration: " akun untuk mengelola demo seeder, moderasi, umpan balik pengguna, dan keamanan.",
    demoBadgeOnCards: "Lencana \"DEMO\" di Kartu",
    demoBadgeShown: "\"DEMO\" lencana Ditampilkan.",
    demoFiles: "Berkas /demo/",
    accessDeniedAdminOnly: "Akses Ditolak • Hanya Admin",
    accountAppeal: "Banding Akun",
    accountBanLifted: "Larangan akun dicabut.",
    actionReasonNoteForWarningBan: "Catatan alasan tindakan (untuk peringatan / larangan)...",
    active: "Aktif",
    actor: "Aktor:",
    addHomeBanner: "Tambah Banner Beranda",
    addShopItemVirtualCoins: "Tambah Butir Toko (Koin Virtual)",
    adminConsole: "Konsol Admin",
    adminPermissionRequired: "Izin Admin Diperlukan",
    allDemoDocuments: "Semua dokumen demo",
    andThe: "dan",
    appealApprovedAccountContentRestored: "Banding disetujui & akun/konten dipulihkan.",
    appealRejected: "Banding ditolak.",
    approve: "Setujui",
    approvedByAdmin: "Disetujui oleh admin",
    auto: "Otomatis",
    avatarFrame: "Bingkai Avatar",
    badgeEGNew: "Lencana (mis. BARU)",
    badgeLabel: "Label Lencana",
    banAccount: "Larangan Akun",
    banned: "DILARANG",
    bannerDeleted: "Banner dihapus.",
    banners: "Banner",
    bannersList: "Daftar Banner",
    browser: "Peramban:",
    coinPrice: "Harga Koin",
    coinReward: "Hadiah Koin",
    coinShopItemAdded: "Butir Toko Koin ditambahkan!",
    coins: "Koin",
    consumableItem: "Butir Habis Pakai",
    cosmeticItemName: "Nama butir kosmetik...",
    create5FeaturedCreatorChannelsKagero: "Buat 5 kanal kreator unggulan (Kagero Renderworks, Hibiki Soundcraft, Pelagic & Polar, Vektor Optik Lab, Sinema Senja Archive), 14 video asli (360p–4K, 24–240 FPS), 12 Shorts, sulih suara opsional, subtitel VTT, bab & danmaku.",
    createSeasonalEvent: "Buat Acara Musiman",
    daily: "Harian",
    dailyCheckIn: "Periksa-in Harian",
    danmakuStyle: "Gaya Danmaku",
    deleteText: "Hapus",
    deleteAll: "Hapus Semua",
    deleteAllDemo: "Hapus semua demo",
    deleteAllDemoData: "Hapus Semua Data Demo?",
    deleteDemo: "HAPUS DEMO",
    demoChannels: "Kanal Demo",
    demoDataGenerationCancelled: "Pembuatan data demo dibatalkan.",
    demoDataStatus: "Status Data Demo",
    demoSeederQuickUploadModerationFeedback: "Demo seeder, unggah cepat, moderasi, umpan balik & keamanan.",
    demoVideos: "video demo",
    description: "Deskripsi",
    device: "Perangkat:",
    durationDays: "Durasi (hari)",
    eventAccentColor: "Warna aksen acara",
    eventDeleted: "Acara dihapus.",
    event: "Acara:",
    evidence: "Bukti:",
    exampleKurotubeEpisode1Teaser: "Contoh: Teaser Episode 1 KuroTube",
    excluded: "dikecualikan.",
    expReward: "Hadiah EXP",
    failedToAddShopItem: "Gagal menambahkan butir toko.",
    failedToApproveAppeal: "Gagal menyetujui banding.",
    failedToApproveVideo: "Gagal menyetujui video.",
    failedToBanTargetAccount: "Gagal melarang akun target.",
    failedToDeleteBanner: "Gagal menghapus banner.",
    failedToDeleteDemoData: "Gagal menghapus data demo.",
    failedToDeleteEvent: "Gagal menghapus acara.",
    failedToDeleteMission: "Gagal menghapus misi.",
    failedToDeleteReportTarget: "Gagal menghapus target laporan.",
    failedToDeleteShopItem: "Gagal menghapus butir toko.",
    failedToDeleteVideo: "Gagal menghapus video.",
    failedToDismissReport: "Gagal menutup laporan.",
    failedToHideVideo: "Gagal menyembunyikan video.",
    failedToPopulateDemoData: "Gagal mengisi data demo.",
    failedToRejectAppeal: "Gagal menolak banding.",
    failedToSaveBanner: "Gagal menyimpan banner.",
    failedToSaveEvent: "Gagal menyimpan acara.",
    failedToSaveMission: "Gagal menyimpan misi.",
    failedToSendWarning: "Gagal mengirim peringatan.",
    failedToUpdateBadgeSetting: "Gagal memperbarui pengaturan lencana.",
    failedToUpdateBannerStatus: "Gagal memperbarui status banner.",
    failedToUpdateEventStatus: "Gagal memperbarui status acara.",
    failedToUpdateFeedbackStatus: "Gagal memperbarui status umpan balik.",
    failedToUpdateItemStatus: "Gagal memperbarui status butir.",
    failedToUpdateMissionStatus: "Gagal memperbarui status misi.",
    failedToUpdateUserBanStatus: "Gagal memperbarui status larangan pengguna.",
    failedToUploadVideo: "Gagal mengunggah video.",
    featured: "UNGGULAN",
    featuredContentCuratedByKurotubeAdmins: "Konten unggulan yang dikurasi oleh admin KuroTube.",
    feedback: "Umpan Balik",
    feedbackBugReportsInbox: "Kotak Masuk Umpan Balik & Laporan Bug",
    feedbackScreenshotAttachment: "Lampiran tangkapan layar umpan balik",
    fillDemoData: "Isi data demo",
    folderWillBeDeletedYourReal: "folder akan dihapus. Video aslimu tetap aman.",
    followChannel: "Ikuti Kanal",
    hide: "Sembunyikan",
    highlightTitle: "Judul sorotan...",
    home: "Beranda",
    homeBannerAdded: "Banner beranda ditambahkan.",
    ifEmptyAFrameIsAutomatically: "Jika kosong, bingkai otomatis diambil dari video.",
    imageUrlOptional: "URL Gambar (opsional)",
    items: "Butir",
    kuroOutfit: "Outfit Kuro",
    kurotubeAdminPanel: "Panel Admin KuroTube",
    limitedSeasonalEvents: "Acara Musiman Terbatas",
    loadingAnalyticsSummary: "Memuat ringkasan analitik...",
    manageMissions: "Kelola Misi",
    markAsShort916: "Tandai sebagai Pendek (9:16)",
    markAsSpoilerHeavy: "Tandai sebagai Penuh Spoiler",
    markDemoVideosOnTheFeed: "Tandai video demo di umpan.",
    markResolved: "Tandai Terselesaikan",
    markReviewed: "Tandai Ditinjau",
    mediaSize: "Ukuran Media",
    minLevel: "Level Min",
    missionDeleted: "Misi dihapus.",
    missionTitleEGWatch5: "Judul misi (mis. Tonton 5 Video Anime)...",
    moderation: "Moderasi",
    newMissionAdded: "Misi baru ditambahkan!",
    noAppealsSubmittedYet: "Belum ada banding yang dikirim.",
    noBannersSavedYet: "Belum ada banner yang disimpan.",
    noMatchingAuditLogEntriesYet: "Belum ada entri log audit yang cocok.",
    noNonDemoAccountsRegisteredYet: "Belum ada akun non-demo yang terdaftar.",
    noReportsMatchThisFilter: "Tidak ada laporan yang cocok dengan filter ini.",
    noSeasonalEventLinkGeneral: "Tidak ada tautan acara musiman (Umum)",
    noUserFeedbackMatchesTheFilter: "Tidak ada umpan balik pengguna yang cocok dengan filter.",
    noVideosInDatabaseYet: "Belum ada video di basis data.",
    oneTime: "Satu Kali",
    openOnly: "Hanya Buka",
    openReports: "Laporan Terbuka",
    or: "atau",
    originalVideoSourcesOfflineFallback: "Sumber Video Asli & Fallback Luring",
    password: "Kata Sandi:",
    pending: "menunggu",
    phase: "Fase:",
    play: "Putar",
    postComment: "Posting Komentar",
    previewToken: "Token Pratinjau",
    profileTheme: "Tema Profil",
    publishVideo: "Terbitkan Video",
    quickInitial1VideoTitleUpload: "Unggahan awal cepat 1 video + judul sebelum Studio Tahap 7.",
    quickUploadAdmin: "Unggah Cepat (Admin)",
    readOnlyChronologicalTrailForSign: "Jejak kronologis hanya-baca untuk masuk, 2FA, pencabutan sesi, dan batas laju.",
    realAnalyticsNonDemo: "Analitik Asli (Non-Demo)",
    realChannels: "Kanal Asli",
    realVideos: "Video Asli",
    reject: "Tolak",
    rejectedByAdmin: "Ditolak oleh admin",
    reloadAnalytics: "Muat Ulang Analitik",
    reportDismissed: "Laporan ditutup.",
    reportsQueue: "Antrean Laporan",
    reviewAppeals: "Tinjau Banding",
    reviewerNote: "Catatan peninjau...",
    role: "Peran:",
    routeZonesAnime: "Rute (/zones/anime)",
    route: "Rute:",
    royaltyFreeVideoCatalog: "Katalog Video Bebas Royalti",
    safeToReRunWithoutDuplicates: "Aman dijalankan ulang tanpa duplikat. Hapus data demo setelah video asli diunggah di Studio (Tahap 7).",
    saveBanner: "Simpan Banner",
    saveMission: "Simpan Misi",
    searchActionUidUsernameOrSummary: "Cari tindakan, UID, nama pengguna, atau ringkasan...",
    seasonal: "Musiman",
    seasonalEventNameEGWinter: "Nama Acara Musiman (mis. Gala Terumbu Musim Dingin)...",
    seasonalEventSaved: "Acara musiman disimpan!",
    security: "Keamanan",
    securityAuditLogImmutable: "Log Audit Keamanan (Tidak Dapat Diubah)",
    selectAVideoAndEnterA: "Pilih video dan masukkan judul dulu.",
    sender: "Pengirim:",
    shareVideo: "Bagikan Video",
    shopItemDeleted: "Butir toko dihapus.",
    shortEventDescription: "Deskripsi acara singkat...",
    shortSubtitle: "Subtitel singkat...",
    shortVideoSummary: "Ringkasan video singkat...",
    showingUserFeedbackSubmittedFromSettings: "Menampilkan umpan balik pengguna yang dikirim dari Pengaturan (S12-04) dan Pusat Bantuan.",
    stickerPack: "Paket Stiker",
    subCategory: "Sub-Kategori",
    switchAccount: "Ganti Akun",
    tagsCommaSeparated: "Tag (dipisahkan koma)",
    target: "Target",
    targetAccountBanned: "Akun target dilarang.",
    targetDeletedTakenDown: "Target dihapus/ditakedown.",
    testAccount: "Akun uji:",
    thisPageIsOnlyAvailableFor: "Halaman ini hanya tersedia untuk ",
    thumbnailOptional: "Sampul (Opsional)",
    toContinue: "untuk melanjutkan:",
    toUpdateToTheLatestSeekable: "untuk memperbarui ke format seekable terbaru.",
    total: "total",
    type: "Jenis",
    typeHapusDemoOrDeleteDemo: "Ketik HAPUS DEMO atau Hapus DEMO untuk mengonfirmasi.",
    unban: "Batalkan Larangan",
    until: "hingga",
    uploadVideo: "Unggah Video",
    userModeration: "Moderasi Pengguna",
    usesOfficialRoyaltyFreeHttpsStreaming: "Menggunakan sumber siaran HTTPS bebas royalti resmi (Wikimedia Commons, Internet Archive, Blender Foundation, Video.js) dengan fallback otomatis ke klip lokal saat luring.",
    videoApproved: "Video disetujui.",
    videoDeleted: "Video dihapus.",
    videoFileMp4Webm: "Berkas Video (MP4/WebM) *",
    videoHidden: "Video disembunyikan.",
    videoMoodOptional: "Mood Video (Opsional)",
    videoTitle: "Judul Video *",
    videosShorts: "Video & Shorts",
    videosList: "Daftar Video",
    views: "Penayangan",
    virtualCoinShop: "Toko Koin Virtual",
    warn: "Peringatkan",
    warningSentToUser: "Peringatan dikirim ke pengguna.",
    warnings: "Peringatan:",
    watchMinutes: "Menit Tonton",
    watchVideos: "Tonton Video",
    weekly: "Mingguan",
    zone: "Zona",
  },
  accessibility: {
    poseExpressionVariants: "(Varian Pose/Ekspresi)",
    aBExperimentsRequire2To: "Eksperimen A/B memerlukan 2 hingga 3 varian.",
    buttonsButtonRippleEffect: "Tombol (Tombol & Efek Ripple):",
    closeDrawer: "Tutup laci",
    closeDrawer_2: "Tutup Laci",
    closeReactionDuet: "Tutup Duet Reaksi",
    closeVoting: "Tutup Voting",
    dangerButtonClicked: "Tombol bahaya diklik!",
    ghostButtonClicked: "Tombol ghost diklik!",
    iconbuttonClicked: "IconButton diklik",
    localAccountVerificationEmailUseThe: "Surel verifikasi akun lokal. Gunakan token atau tombol di bawah untuk melanjutkan.",
    maximum2TitleVariants: "Maksimal 2 varian judul.",
    maximum3ThumbnailVariants: "Maksimal 3 varian sampul.",
    openAdminPanel: "Buka Panel Admin",
    openAnyVideoAndTapThe: "Buka video apa pun dan ketuk tombol Belajar di bawah pemutar untuk menangkap kata dari subtitel.",
    openAnyVideoPlayerToCreate: "Buka pemutar video apa pun untuk membuat catatan stempel waktu Markdown atau bookmark warna di bilah seek.",
    openSlideDrawerDemo: "Buka Demo Laci Geser",
    openVoting: "Buka Voting",
    outlineButtonClicked: "Tombol outline diklik!",
    primaryButtonClicked: "Tombol utama diklik!",
    secondaryButtonClicked: "Tombol sekunder diklik!",
    toggle: "Alihkan",
    toggleAllIcons: "Alihkan Semua Ikon",
    uploadedSintel1080pBlenderOpenMovie: "Diunggah: Ulasan Film Terbuka Sintel 1080p Blender!",
  },
  routes: {
    applicationError: "Galat Aplikasi",
    failedToLoadAdminPanel: "Gagal Memuat Panel Admin",
    failedToLoadChannel: "Gagal Memuat Kanal",
    failedToLoadCircleDetails: "Gagal Memuat Detail Lingkaran",
    failedToLoadClipDetails: "Gagal Memuat Detail Klip",
    failedToLoadClips: "Gagal Memuat Klip",
    failedToLoadCommunityCircles: "Gagal Memuat Lingkaran Komunitas",
    failedToLoadCommunityGuidelines: "Gagal Memuat Pedoman Komunitas",
    failedToLoadContributionsHub: "Gagal Memuat Hub Kontribusi",
    failedToLoadConversation: "Gagal Memuat Percakapan",
    failedToLoadDataInspector: "Gagal Memuat Inspektur Data",
    failedToLoadDevMailbox: "Gagal Memuat Kotak Surat Dev",
    failedToLoadDigitalWellbeing: "Gagal Memuat Kesejahteraan Digital",
    failedToLoadDownloads: "Gagal Memuat Unduhan",
    failedToLoadEmbedPlayer: "Gagal Memuat Pemutar Embed",
    failedToLoadFollowing: "Gagal Memuat Mengikuti",
    failedToLoadHelpCenter: "Gagal Memuat Pusat Bantuan",
    failedToLoadHelpTopic: "Gagal Memuat Topik Bantuan",
    failedToLoadHistory: "Gagal Memuat Riwayat",
    failedToLoadHome: "Gagal Memuat Beranda",
    failedToLoadKuroReward: "Gagal Memuat Kuro Hadiah",
    failedToLoadKuroShop: "Gagal Memuat Kuro Shop",
    failedToLoadKurotubeStudio: "Gagal Memuat KuroTube Studio",
    failedToLoadKurowrapped: "Gagal Memuat KuroWrapped",
    failedToLoadLikedVideos: "Gagal Memuat Video yang Disukai",
    failedToLoadMessages: "Gagal Memuat Pesan",
    failedToLoadMyNotes: "Gagal Memuat Catatan Saya",
    failedToLoadNotifications: "Gagal Memuat Notifikasi",
    failedToLoadOnThisDay: "Gagal Memuat Kenangan Pada Hari Ini",
    failedToLoadPasswordRecovery: "Gagal Memuat Pemulihan Kata Sandi",
    failedToLoadPasswordReset: "Gagal Memuat Atur Ulang Kata Sandi",
    failedToLoadPlaylists: "Gagal Memuat Daftar putar",
    failedToLoadPrivacyPolicy: "Gagal Memuat Kebijakan Privasi",
    failedToLoadPrivateVault: "Gagal Memuat Brankas Pribadi",
    failedToLoadProfile: "Gagal Memuat Profil",
    failedToLoadRegistrationPage: "Gagal Memuat Halaman Pendaftaran",
    failedToLoadReleaseSchedule: "Gagal Memuat Jadwal Rilis",
    failedToLoadSearchResults: "Gagal Memuat Hasil Pencarian",
    failedToLoadSeriesDetails: "Gagal Memuat Detail Serial",
    failedToLoadSeriesHub: "Gagal Memuat Hub Serial",
    failedToLoadSettings: "Gagal Memuat Pengaturan",
    failedToLoadShorts: "Gagal Memuat Shorts",
    failedToLoadSignInPage: "Gagal Memuat Halaman Masuk",
    failedToLoadSplitView: "Gagal Memuat Tampilan Bagi",
    failedToLoadStudyMode: "Gagal Memuat Mode Belajar",
    failedToLoadStyleGuide: "Gagal Memuat Panduan Gaya",
    failedToLoadTermsOfService: "Gagal Memuat Ketentuan Layanan",
    failedToLoadTopic: "Gagal Memuat Topik",
    failedToLoadVideoPlayer: "Gagal Memuat Pemutar Video",
    failedToLoadVirtualCoinAccount: "Gagal Memuat Akun Koin Virtual",
    failedToLoadWatchLater: "Gagal Memuat Tonton Nanti",
    failedToLoadZones: "Gagal Memuat Zona",
    pageNotFound: "Halaman Tidak Ditemukan",
  },
  gamification: {
    msg_1StreakShield: " (+1 Perisai Streak)",
    streakFreezeActive: " (Streak Freeze aktif!)",
    buy: "+ Beli",
    buyMore: "+ Beli Lebih Banyak",
    msg_1StreakFreezeCrystal: "+1 Kristal Streak Freeze",
    avatarFrame: "+Bingkai Avatar",
    msg_1DayMissed1StreakFreeze: "1 hari terlewat — 1 Streak Freeze akan melindungi streak-mu secara otomatis hari ini.",
    accountIsInactiveOrRestricted: "Akun tidak aktif atau dibatasi.",
    activeBoostsNone: "Boost aktif: Tidak ada",
    activity: "Aktivitas",
    allLevels: "Semua Level",
    alreadyCheckedInToday: "Sudah periksa-in hari ini.",
    angry: "Marah",
    autoArmed: "Otomatis Dipersenjatai",
    avatarPreview: "Pratinjau Avatar",
    awesome: "Keren!",
    badgeUnlocked: "LENCANA TERBUKA!",
    best: "Terbaik",
    bonusTidalCyanFrame: "Bonus: Bingkai Tidal Cyan",
    buy_2: "Beli",
    buyNow: "Beli Sekarang",
    cancelChangeMethod: "Batalkan & Ubah Metode",
    categorySpotlight: "Sorotan Kategori",
    checkStatusSimulatePaymentSuccess: "Periksa Status / Simulasikan Keberhasilan Pembayaran",
    checkInFailed: "Periksa-in gagal",
    checkedInToday: "Periksa-In Hari Ini",
    claim: "Klaim",
    claimed: "Diklaim",
    claiming: "Mengklaim...",
    closeBadgeDetails: "Tutup detail lencana",
    closeCelebration: "Tutup perayaan",
    closeDialog: "Tutup dialog",
    closePreview: "Tutup pratinjau",
    coinsDayCap: "Batas Koin/Hari",
    common: "Umum",
    completeTargetToUnlock: "Selesaikan Target untuk Membuka",
    copied: "Disalin!",
    current: "Saat Ini",
    d7Grand: "D7 • Grand",
    dailyCheckIn: "Periksa-In Harian",
    dailyCoinCap: "Batas Koin Harian",
    date: "Tanggal",
    detail: "Detail",
    downloadQr: "Unduh QR",
    epic: "Epik",
    equip: "Pasang",
    equipNow: "Pasang Sekarang",
    equipped: "Terpasang",
    equippedCosmeticUpdated: "Kosmetik terpasang diperbarui!",
    excited: "Antusias",
    failedToClaimMission: "Gagal mengklaim misi",
    failedToEquipItem: "Gagal memasang butir",
    failedToUpdateProfileShowcase: "Gagal memperbarui etalase profil",
    failedToUseItem: "Gagal menggunakan butir",
    filterMonth: "Filter bulan",
    fireShot: "Tembakan Api",
    frame: "Bingkai",
    framePreview: "Pratinjau Bingkai",
    happy: "Senang",
    instantQrisAllEWallets: "QRIS Instan (Semua E-Dompet)",
    insufficientVirtualCoinsBalance: "Saldo Koin Virtual tidak cukup.",
    itemIsNotAvailableInThe: "Butir tidak tersedia di toko.",
    itemNotOwnedInInventory: "Butir tidak dimiliki di inventaris.",
    jealous: "Cemburu",
    kuroInteractive: "Kuro (Interaktif)",
    kuroCostume: "Kostum Kuro",
    kuroMascot: "Maskot Kuro",
    kuroRewardNavigation: "Navigasi Kuro Hadiah",
    kuroShop: "Toko Kuro",
    kuroShopCategories: "Kategori Toko Kuro",
    kuroShopCategoryCarousel: "Karosel Kategori Toko Kuro",
    kyuuuTapKuroToChat: "Kyuuu~! Ketuk Kuro untuk mengobrol!",
    ledger: "Buku Besar",
    ledgerEntryDetails: "Detail Entri Buku Besar",
    legendary: "Legendaris",
    levelUp: "NAIK LEVEL!",
    levels06Roadmap: "Peta Jalan Level 0–6",
    limited: "Terbatas",
    limitedEvent: "ACARA TERBATAS",
    list: "Daftar",
    locked: "Terkunci",
    love: "Cinta",
    maxLevel: "Level Maks",
    minimize: "Minimalkan",
    missed2DaysCheckInRestarts: "Terlewat 2+ hari — periksa-in dimulai ulang dari Hari 1.",
    missionNotFound: "Misi tidak ditemukan.",
    missionProgressHasNotReachedThe: "Progres misi belum mencapai target.",
    missionRewardHasAlreadyBeenClaimed: "Hadiah misi sudah diklaim untuk periode ini.",
    mood: "Suasana Hati",
    needCoins: "Butuh Koin",
    newPerksUnlocked: "Perk Baru Terbuka:",
    nextItem: "Butir berikutnya",
    noActiveMissions: "Tidak Ada Misi Aktif",
    noBadgesInThisCategory: "Tidak Ada Lencana di Kategori Ini",
    noMatchingOutfitsOrItemsFound: "Tidak ada outfit atau butir yang cocok ditemukan.",
    noPublicCatalogVideosFoundYet: "Belum ada video katalog publik yang ditemukan.",
    noUnlockedBadgesYet: "Belum Ada Lencana yang Terbuka",
    notOwned0x: "Tidak dimiliki (0x)",
    on: "Aktif",
    onlyAdminsCanDeleteCatalogItems: "Hanya Admin yang dapat menghapus butir katalog.",
    onlyAdminsCanManageSeasonalEvents: "Hanya Admin yang dapat mengelola acara musiman.",
    onlyAdminsCanModifyMissions: "Hanya Admin yang dapat mengubah misi.",
    onlyAdminsCanModifyShopItems: "Hanya Admin yang dapat mengubah butir toko.",
    openKuroBuddy: "Buka Kuro Buddy",
    outOfStockPurchaseOneFirst: "Stok habis. Beli satu dulu di Toko Kuro.",
    owned: "Dimiliki",
    pet: "Hewan Peliharaan",
    pinned: "Disematkan",
    pressFireShotToPreviewLive: "Tekan \"Fire Shot\" untuk pratinjau danmaku terbang langsung",
    previewOnProfileCardBackdrop: "Pratinjau di latar kartu profil",
    previousItem: "Butir sebelumnya",
    progress: "Progres",
    purchaseFailed: "Pembelian gagal",
    rare: "Langka",
    readyToday: "Siap Hari Ini",
    recommend: "Rekomendasikan",
    removeFromShowcase: "Hapus dari Etalase",
    rest: "Istirahat",
    rewardsOutfits: "Hadiah & Outfit",
    sad: "Sedih",
    scared: "Takut",
    searchLedger: "Cari buku besar...",
    searchOutfitsFramesDanmakuStickers: "Cari outfit, bingkai, danmaku, stiker...",
    selectKuroMood: "Pilih Mood Kuro:",
    serverVerified: "Terverifikasi Server",
    shopItemNotFound: "Butir toko tidak ditemukan.",
    showAll: "Tampilkan Semua",
    showAllBadges: "Tampilkan Semua Lencana",
    signInIsRequired: "Masuk diperlukan.",
    signInToEarnLevel06: "Masuk untuk mendapatkan EXP Level 0–6, streak Periksa-In Harian, misi, dan 34 lencana bergambar.",
    signInToEquipItems: "Masuk untuk memasang butir.",
    signInToPreviewAndUnlock: "Masuk untuk mempratinjau dan membuka outfit Kuro, bingkai avatar, tema profil, dan butir utilitas dengan Koin Virtual.",
    signInToTrackYourVirtual: "Masuk untuk melacak saldo Koin Virtual & EXP-mu.",
    signInWithAnActiveAccount: "Masuk dengan akun aktif untuk mengklaim misi.",
    signInWithAnActiveAccount_2: "Masuk dengan akun aktif untuk melakukan periksa-in harian.",
    signInWithAnActiveAccount_3: "Masuk dengan akun aktif untuk berbelanja.",
    signInWithAnActiveAccount_4: "Masuk dengan akun aktif untuk menggunakan butir utilitas.",
    sort: "Urutkan:",
    statusUnlocked: "Status: Terbuka!",
    streakFreezeCrystalWorksAutomaticallyTo: "Kristal Streak Freeze bekerja otomatis untuk melindungi streak-mu jika kamu melewatkan 1 hari.",
    streakFreezeCrystals: "Kristal Streak Freeze",
    supportedByAllEWalletsMobile: "Didukung Semua E-Dompet & Mobile Banking",
    table: "Tabel",
    tapKuroToSeeReactions: "Ketuk Kuro untuk melihat reaksi!",
    tapKuro: "Ketuk Kuro!",
    tapLevel: "Ketuk level",
    tapTakoOrPickAnExpression: "Ketuk Tako atau pilih ekspresi di bawah!",
    theme: "TEMA",
    thisSeasonalEditionItemIsNo: "Butir edisi musiman ini sudah tidak aktif.",
    tickle: "Gelitiki",
    timestamp: "Stempel Waktu",
    toggleKuroBuddyPanel: "Alihkan panel Kuro Buddy",
    totalPayment: "Total Pembayaran",
    tryText: "Coba",
    trySelectingAnotherMissionFilter: "Coba pilih filter misi lain.",
    unlockThisBadgeFirstToShowcase: "Buka lencana ini dulu untuk menampilkannya.",
    unlocked: "Terbuka",
    upcoming: "Mendatang",
    use: "Gunakan",
    utilityItemNotFound: "Butir utilitas tidak ditemukan.",
    validFor: "Berlaku untuk:",
    verifiedLedgerEntries: "entri buku besar terverifikasi",
    verifyingBankIndonesiaQris: "Memverifikasi QRIS Bank Indonesia...",
    viewEventMissions: "Lihat Misi Acara",
    virtualCoins: "Koin Virtual",
    watchVideosPostCommentsOrCheck: "Tonton video, posting komentar, atau periksa-in setiap hari untuk membuka lencana pertamamu.",
    yaaawnKuroIsTakingA5: "Yaaawn... Kuro sedang tidur siang 5 menit... Zzz",
    youAlreadyOwnThisCosmeticItem: "Kamu sudah memiliki butir kosmetik ini.",
  },
  auth: {
    msg: ".",
    msg_127001Local: "127.0.0.1 (Lokal)",
    accountCreatedPleasePersonalizeYourProfile: "Akun dibuat! Silakan personalisasi profilmu.",
    accountEmailAddress: "Alamat Surel Akun",
    accountNotFoundToComplete2fa: "Akun tidak ditemukan untuk menyelesaikan verifikasi 2FA.",
    addAnotherAccount: "Tambah Akun Lain",
    alreadyHaveAnAccount: "Sudah punya akun?",
    anErrorOccurredWhileProcessingThe: "Terjadi kesalahan saat memproses permintaan.",
    and: "dan",
    animeFanContentCreatorOnKurotube: "Penggemar anime & kreator konten di KuroTube!",
    appTheme: "Tema Aplikasi",
    appearanceLanguage: "Tampilan & Bahasa",
    available: "Tersedia",
    backToSignIn: "Kembali ke Masuk",
    becauseKurotubeRunsOnALocal: "Karena KuroTube berjalan di backend lokal Tahap 2, surel simulasi telah dikirim ke ",
    checkingAvailability: "Memeriksa ketersediaan...",
    chooseAGoogleAccount: "Pilih akun Google",
    chooseAnActiveKurotubeAccount: "Pilih akun KuroTube yang aktif",
    chooseYourProfileAvatar: "Pilih Avatar Profilmu",
    chooseYourVisualThemeAndApp: "Pilih tema visual dan bahasa aplikasimu",
    closeAccountSwitcher: "Tutup pengalih akun",
    closeSignIn: "Tutup masuk",
    confirmNewPassword: "Konfirmasi Kata Sandi Baru",
    connecting: "Menghubungkan...",
    continue: "Lanjutkan",
    continueThisAction: "lanjutkan tindakan ini",
    continueToKurotubeWithOneTap: "Lanjut ke KuroTube dengan satu ketukan:",
    continueWatchingAsGuest: "Lanjut Menonton sebagai Tamu",
    continueWithThisEmail: "Lanjutkan dengan surel ini",
    createAStrongNewPasswordFor: "Buat kata sandi baru yang kuat untuk akun KuroTube-mu",
    createKurotubeAccount: "Buat Akun KuroTube",
    createNewAccount: "Buat Akun Baru",
    creatingAccount: "Membuat akun...",
    currentPasswordIsIncorrect: "Kata sandi saat ini salah",
    darkTheme: "Tema Gelap",
    dateOfBirthMin13Years: "Tanggal Lahir (Min. 13 tahun)",
    demoAccountsAreForInteractionSimulation: "Akun demo hanya untuk simulasi interaksi dan tidak dapat digunakan untuk masuk.",
    demoAccountsCannotBeUsedTo: "Akun demo tidak dapat digunakan untuk masuk.",
    devMailboxDevMailbox: "Kotak Surat Dev (/dev/mailbox)",
    displayName: "Nama Tampilan",
    emailAddress: "Alamat Surel",
    emailOrUsername: "Surel atau nama pengguna",
    emailOrUsernameNotFound: "Surel atau nama pengguna tidak ditemukan",
    enterOneOfYourUnusedSingle: "Masukkan salah satu kode pemulihan sekali pakai yang belum terpakai (mis. ABCD-1234).",
    enterThe6DigitCodeFrom: "Masukkan kode 6 digit dari aplikasi authenticator-mu.",
    enterYourEmailOrUsername: "Masukkan surel atau nama penggunamu...",
    enterYourPassword: "Masukkan kata sandimu...",
    enterYourRegisteredEmailToReceive: "Masukkan surel terdaftarmu untuk menerima tautan pemulihan",
    exampleSakuraHaruka: "Contoh: Sakura Haruka",
    failedToResetPassword: "Gagal mengatur ulang kata sandi",
    failedToSwitchAccount: "Gagal mengganti akun",
    failedToSwitchProfile: "Gagal mengganti profil",
    fair: "Cukup",
    finishEnterHome: "Selesai & Masuk Beranda",
    forgotPassword: "Lupa kata sandi?",
    forgotPassword_2: "Lupa Kata Sandi?",
    googleSignInFailedPleaseTry: "Masuk Google gagal. Silakan coba lagi.",
    hidePassword: "Sembunyikan kata sandi",
    iAgreeToKurotube: "Saya setuju dengan KuroTube",
    invalidAuthenticatorCode: "Kode authenticator tidak sah.",
    invalidEmailAddressFormat: "Format alamat surel tidak sah",
    invalidOrAlreadyUsedRecoveryCode: "Kode pemulihan tidak sah atau sudah digunakan.",
    joinTheLargestCommunityOfAnime: "Bergabunglah dengan komunitas kreator dan penonton anime terbesar",
    kidsProfile: "Profil Anak",
    kurotubeUsersMustBeAtLeast: "Pengguna KuroTube harus berusia minimal 13 tahun.",
    kurotubeWillTailorVideoRecommendationsOn: "KuroTube akan menyesuaikan rekomendasi video di umpan berandamu",
    lightTheme: "Tema Terang",
    minimum8Characters: "Minimal 8 karakter...",
    mustBeSignedIn: "Harus masuk",
    mustBeSignedInToChange: "Harus masuk untuk mengubah kata sandi",
    mustBeSignedInToUpdate: "Harus masuk untuk memperbarui profil",
    nameEmailCom: "name@surel.com",
    nameGmailCom: "name@gmail.com",
    newPassword: "Kata Sandi Baru",
    newPasswordMustBeAtLeast: "Kata sandi baru harus minimal 8 karakter",
    newToKurotubeCommunity: "Baru di Komunitas KuroTube?",
    noSavedAccountsYetSignIn: "Belum ada akun tersimpan. Masuk untuk menambahkan akun.",
    openDevMailbox: "Buka Kotak Surat Dev",
    or: "ATAU",
    password: "Kata Sandi",
    passwordConfirmationDoesNotMatch: "Konfirmasi kata sandi tidak cocok",
    passwordMustBeAtLeast8: "Kata sandi harus minimal 8 karakter",
    passwordResetLinkSentToDev: "Tautan atur ulang kata sandi dikirim ke /dev/mailbox!",
    passwordResetTokenIsInvalidOr: "Token atur ulang kata sandi tidak sah atau kedaluwarsa.",
    passwordStrength: "Kekuatan kata sandi:",
    passwordUpdatedPleaseSignIn: "Kata sandi diperbarui! Silakan masuk.",
    pickAFavoritePresetCharacterOr: "Pilih karakter preset favorit atau unggah fotomu sendiri",
    pleaseEnterAValidEmailAddress: "Silakan masukkan alamat surel yang sah",
    pleaseEnterYourDateOfBirth: "Silakan masukkan tanggal lahirmu (Kebijakan Usia)",
    pleaseEnterYourDisplayName: "Silakan masukkan nama tampilanmu",
    pleaseEnterYourKurotubeAccountDetails: "Silakan masukkan detail akun KuroTube-mu.",
    pleaseEnterYourKurotubeEmailOr: "Silakan masukkan surel atau nama pengguna KuroTube-mu",
    pleaseEnterYourPassword: "Silakan masukkan kata sandimu",
    primaryLanguage: "Bahasa Utama",
    profileNotFound: "Profil tidak ditemukan",
    quickSignInAsNakamaGoogle: "Masuk Cepat sebagai Nakama Google",
    recovery: "Pemulihan",
    recoveryLinkSent: "Tautan Pemulihan Terkirim!",
    registrationFailedPleaseTryAgain: "Pendaftaran gagal. Silakan coba lagi.",
    rememberMe: "Ingat saya",
    repeatNewPassword: "Ulangi kata sandi baru...",
    resetPassword: "Atur Ulang Kata Sandi",
    resetTokenNotFoundPleaseCheck: "Token atur ulang tidak ditemukan. Silakan periksa tautanmu lagi.",
    savedAccounts: "Akun Tersimpan",
    selectedAccountWasNotFound: "Akun yang dipilih tidak ditemukan",
    showPassword: "Tampilkan kata sandi",
    signIn: "Masuk",
    signInFailedPleaseVerifyYour: "Masuk gagal. Silakan verifikasi kredensialmu.",
    signInHere: "Masuk di sini",
    signInToKurotube: "Masuk ke KuroTube",
    signInWithGoogle: "Masuk dengan Google",
    signInWithYourKurotubeAccount: "Masuk dengan akun KuroTube-mu untuk berinteraksi, menyimpan riwayat tonton, dan mendukung kreator favoritmu!",
    signOutOfAllAccounts: "Keluar dari Semua Akun",
    signUp: "Daftar",
    signUpNow: "Daftar Sekarang",
    signedOutOfAllAccounts: "Keluar dari semua akun",
    signingIn: "Masuk...",
    strong: "Kuat",
    switchAccountProfile: "Ganti Akun & Profil",
    termsOfServiceV10: "Ketentuan Layanan v1.0",
    twoStepVerification: "Verifikasi Dua Langkah",
    twoStepVerification2faIsRequired: "Verifikasi dua langkah (2FA) diperlukan untuk akun ini.",
    uniqueUsername: "Nama Pengguna Unik",
    updating: "Memperbarui...",
    uploadCustomPhoto: "Unggah Foto Kustom",
    userNotFound: "Pengguna tidak ditemukan",
    usernameIsInvalidOrAlreadyTaken: "Nama pengguna tidak sah atau sudah dipakai",
    verificationFailedPleaseCheckYourCode: "Verifikasi gagal. Silakan periksa kodemu.",
    verificationToken: "Token Verifikasi",
    verificationTokenIsInvalidOrExpired: "Token verifikasi tidak sah atau kedaluwarsa.",
    verifySignIn: "Verifikasi & Masuk",
    verifyUsingYourRegisteredWebauthnPasskey: "Verifikasi menggunakan passkey WebAuthn terdaftar atau biometrik perangkatmu.",
    verifyWithPasskey: "Verifikasi dengan Passkey",
    verifyingPasskey: "Memverifikasi Passkey...",
    veryStrongSecure: "Sangat Kuat (Aman)",
    veryWeak: "Sangat Lemah",
    welcomeToKurotube: "Selamat Datang di KuroTube!",
    whatAreYourInterests: "Apa Minatmu?",
    youMustAgreeToTheKurotube: "Kamu harus menyetujui Ketentuan Layanan KuroTube.",
    yourEmailHasBeenVerifiedPlease: "Emailmu telah diverifikasi! Silakan masuk.",
  },
  analytics: {
    activeDays: "hari aktif",
    activityIndex0100: "Indeks Aktivitas (0–100)",
    additionalCountriesBreakdown: "Rincian Negara Tambahan",
    audienceAnalyticsCards: "Kartu analitik audiens",
    backToYourAudience: "Kembali ke Audiensmu",
    clipsCreated: "Klip dibuat",
    completeBreakdown: "Rincian Lengkap",
    downloadPngCard: "Unduh Kartu PNG",
    failedToRenderKurowrappedCard: "Gagal merender kartu KuroWrapped.",
    favoriteChannels: "Kanal Favorit",
    hourlyViewingDensity: "Kepadatan Menonton Per Jam",
    hrs: "jam",
    index0100: "Indeks 0–100",
    kurowrappedCardIsReadyToShare: "Kartu KuroWrapped siap dibagikan!",
    latestCreation: "Kreasi Terbaru",
    latestRelease: "Rilisan Terbaru",
    nextAudienceCard: "Kartu audiens berikutnya",
    notesSaved: "Catatan tersimpan",
    onThisDayMemories: "Kenangan Pada Hari Ini",
    openFullBreakdown: "Buka rincian lengkap",
    peak: "Puncak",
    previousAudienceCard: "Kartu audiens sebelumnya",
    recentActivity: "Aktivitas Terbaru",
    selectKurowrappedYear: "Pilih tahun KuroWrapped",
    selected: "Dipilih",
    sessionDurationDistribution: "Distribusi Durasi Sesi",
    shareCard: "Bagikan Kartu",
    shares: "Bagikan",
    swipeTapAnyCardForFull: "Geser & ketuk kartu apa pun untuk detail lengkap",
    topVideosLiveStreams: "Video & Siaran Langsung Teratas",
    topZones: "Zona Teratas",
    totalFollowers: "Total Pengikut",
    videosDays: "Video & Hari",
    viewCategoryDetails: "Lihat detail kategori",
    viewWatchesClipsAchievementsFromThis: "Lihat tontonan, klip & pencapaian dari hari ini di tahun-tahun lalu",
    watchTime: "Waktu tonton",
    watchTime_2: "Waktu Tonton",
    weeklyActivityDistribution: "Distribusi Aktivitas Mingguan",
    window: "Jendela",
    yourAudience: "Audiensmu",
  },
  search: {
    allDurations: "Semua Durasi",
    allQualities: "Semua Kualitas",
    allTypes: "Semua Jenis",
    anytime: "Kapan Saja",
    channels: "Kanal",
    communityCircles: "Lingkaran Komunitas",
    contentChannels: "Konten & Kanal",
    duration: "Durasi",
    episode: "Episode",
    exploreSearchContent: "Jelajahi & Cari Konten",
    followers: "pengikut",
    hasSubtitlesVtt: "Ada Subtitel (VTT)",
    highestRated: "Peringkat Tertinggi",
    insideVideoSubtitles: "Di Dalam Video (Subtitel)",
    long10Min: "Panjang (> 10 mnt)",
    medium110Min: "Sedang (1 - 10 mnt)",
    members: "anggota",
    mostPopular: "Paling Populer",
    mostRelevant: "Paling Relevan",
    multiAudioDubbed: "Multi-Audio / Disulih Suara",
    newest: "Terbaru",
    noMatchingResults: "Tidak Ada Hasil yang Cocok",
    quality: "Kualitas",
    resetFilters: "Atur Ulang Filter",
    season: "Musim",
    seasons: "Musim",
    seriesSeasons: "Serial & Musim",
    short1Min: "Pendek (< 1 mnt)",
    showAllContent: "Tampilkan Semua Konten",
    sortResults: "Urutkan hasil",
    thisMonth: "Bulan Ini",
    thisWeek: "Minggu Ini",
    thisYear: "Tahun Ini",
    tryDifferentKeywordsOrAdjustDuration: "Coba kata kunci lain atau sesuaikan filter durasi, kualitas, dan tanggal unggah.",
    typeWordsOrDialogueSpokenInside: "Ketik kata atau dialog yang diucapkan di dalam video di bilah pencarian di atas untuk melompat langsung ke momen itu.",
    uploadDate: "Tanggal Unggah",
    videoMood: "Mood Video",
    videos: "VIDEO",
    visitChannel: "Kunjungi Kanal",
  },
  legalAndHelp: {
    activeSessions2faPrivacy: "Sesi aktif, 2FA & privasi",
    allTopics: "Semua Topik",
    backToHelpCenter: "Kembali ke Pusat Bantuan",
    clickToUploadScreenshot: "Klik untuk mengunggah tangkapan layar",
    closeTopicExplorer: "Tutup Penjelajah Topik",
    configurePipCaptionsDanmaku: "Konfigurasi PiP, teks & danmaku",
    contactUs: "Hubungi Kami",
    describeYourIssueInDetailIncluding: "Jelaskan masalahmu secara detail, termasuk kapan terjadi atau pesan galat apa pun...",
    didThisOfficialGuideHelpResolve: "Apakah panduan resmi ini membantu menyelesaikan masalahmu?",
    documentTableOfContents: "Daftar isi dokumen",
    expandAllSteps: "Perluas Semua Langkah",
    failedToSendSupportMessage: "Gagal mengirim pesan dukungan.",
    findGuidesFor60fpsPlaybackDanmaku: "Temukan panduan untuk pemutaran 60FPS, danmaku, teks, pengaturan akun, dan penyimpanan luring.",
    guideCategories: "Kategori Panduan",
    guideStepsCopiedToClipboard: "Langkah panduan disalin ke clipboard.",
    guideSummary: "Ringkasan Panduan",
    guidelines: "Pedoman",
    help: "Bantuan",
    helpPolicySettings: "Pengaturan Bantuan & Kebijakan",
    helpCategories: "Kategori Bantuan",
    helpCenter: "Pusat Bantuan",
    helpSettings: "Pengaturan Bantuan",
    helpTopicExplorer: "Penjelajah Topik Bantuan",
    helpTopicSearchResults: "Hasil Pencarian Topik Bantuan",
    howCanWeHelp: "Bagaimana kami dapat membantu?",
    issueCategory: "Kategori Masalah:",
    issueDescription: "Deskripsi Masalah:",
    kurotubeHelpCenter: "Pusat Bantuan KuroTube",
    kurotubeHelpTopicExplorer: "Penjelajah Topik Bantuan KuroTube",
    loadingMoreTopics: "Memuat lebih banyak topik...",
    manageCacheResolution: "Kelola cache & resolusi",
    maximumScreenshotSizeIs5mb: "Ukuran tangkapan layar maksimal 5MB",
    noMatchingTopicsFound: "Tidak Ada Topik yang Cocok Ditemukan",
    notHelpful: "Tidak Membantu",
    of: "dari",
    officialGuide: "Panduan Resmi",
    officialNotesKuroteamTips: "Catatan Resmi & Tips KuroTeam",
    officialPolicyLegalDocuments: "Kebijakan Resmi & Dokumen Hukum",
    offlineDownloads: "Unduhan Luring",
    openHelpTopicExplorer: "Buka Penjelajah Topik Bantuan",
    openTopicExplorer: "Buka Penjelajah Topik",
    playerAudio: "Pemutar & Audio",
    pleaseDescribeYourIssueMin8: "Silakan jelaskan masalahmu (min 8 karakter)",
    pngJpgUpTo5mb: "PNG, JPG hingga 5MB",
    popular: "Populer",
    popularSearches: "Pencarian populer:",
    prerequisitesRequirements: "Prasyarat & Persyaratan",
    print: "Cetak",
    privacy: "Privasi",
    questionsAboutThisPolicyContactKurotube: "Ada pertanyaan tentang kebijakan ini? Hubungi Dukungan KuroTube.",
    quickJump: "Lompat Cepat",
    quickSelfService: "Layanan Mandiri Cepat",
    readGuide: "Baca Panduan",
    removeScreenshot: "Hapus tangkapan layar",
    reportAnIssue: "Laporkan Masalah",
    screenshotAttachmentOptional: "Lampiran Tangkapan Layar (Opsional):",
    screenshotPreview: "Pratinjau Tangkapan Layar",
    searchHelpTopics: "Cari topik bantuan",
    searchTopicsDanmakuSubtitlesPip: "Cari topik (danmaku, subtitel, PiP)...",
    selectACategoryOrSearchStep: "Pilih kategori atau cari panduan langkah demi langkah",
    sendHelpMessage: "Kirim Pesan Bantuan",
    sendTicketScreenshots: "Kirim tiket & tangkapan layar",
    sendingReport: "Mengirim Laporan...",
    show8PopularTopics: "Tampilkan 8 Topik Populer",
    showing: "Menampilkan",
    stepByStepProcedure: "Prosedur Langkah demi Langkah",
    stillNeedHelpSendAnIssue: "Masih butuh bantuan? Kirim laporan masalah ke tim dukungan resmi KuroTube.",
    supportMessageSavedTheKurotubeSupport: "Pesan dukungan tersimpan! Tim dukungan & Admin KuroTube dapat meninjaunya.",
    terms: "Ketentuan",
    thankYouForYourFeedback: "Terima kasih atas umpan balikmu!",
    thankYouForYourFeedbackOur: "Terima kasih atas umpan balikmu! Tim kami terus menyempurnakan panduan kami.",
    theHelpTopicYouAreLooking: "Topik bantuan yang kamu cari mungkin telah diperbarui atau dipindahkan.",
    topicNotFound: "Topik Tidak Ditemukan",
    topics: "topik",
    topics_2: "Topik",
    unableToCopyGuideRightNow: "Tidak dapat menyalin panduan sekarang.",
    viewGuide: "Lihat Panduan",
    yesHelpful: "Ya, Membantu",
  },
  misc: {
    more: "...selengkapnya",
    clickToTestActiveStateMicro: "(Klik untuk menguji status aktif & animasi mikro)",
    noManualMeaningAdded: "(Tidak ada makna manual yang ditambahkan)",
    you: "(Kamu)",
    importFontsCssActive: "@import fonts.css aktif",
    msg_1ColorPaletteDesignTokens: "1. Palet Warna & Token Desain",
    msg_2TypographyKurofontShowcase: "2. Tipografi & Etalase KuroFont",
    msg_3TakoMascotChibiBlueOctopus: "3. Maskot Tako (Gurita Biru Chibi)",
    msg_4CustomSvgIconSet26: "4. Atur Ikon SVG Kustom (26 Ikon Seragam)",
    msg_5ReusableBaseUiComponents: "5. Komponen UI Dasar yang Dapat Digunakan Ulang",
    msg_6DigitCodeDoesNotMatch: "Kode 6 digit tidak cocok. Pastikan jam perangkat akurat dan coba lagi.",
    accountIsRestrictedFromCreatingTime: "Akun dibatasi untuk membuat kapsul waktu.",
    addedToPlaylist: "Ditambahkan ke daftar putar!",
    additionalDetailsOptional: "Detail Tambahan (Opsional)",
    allAnimeModernColorTokensKurofont: "Semua token warna anime-modern, tipografi KuroFont, maskot Tako (6 pose), 26 ikon SVG seragam dengan animasi mikro, dan komponen dasar yang dapat digunakan ulang untuk tahap mendatang.",
    animation: "Animasi",
    animeVideoTitle: "Judul Video Anime",
    appLockPinMustBe4: "PIN Aplikasi Lock harus 4 hingga 8 digit.",
    approveSuggestion: "Setujui saran",
    approved: "Disetujui",
    approvedSkipSegments: "Segmen Lewati yang Disetujui",
    audioSyncCalibration: "Kalibrasi Sinkron Audio",
    audioVolumeLevel: "Level Volume Audio",
    authenticationIsRequiredForThisAction: "Autentikasi diperlukan untuk tindakan ini.",
    autoCommunity: "Komunitas Otomatis",
    autoSync: "Sinkron otomatis",
    autoplayMustBeMutedMuted1: "Putar Otomatis (harus dibisukan / dibisukan=1)",
    autoplayNextVideo: "Putar Otomatis Video Berikutnya",
    avatarsBadgesChipsVideoCard: "Avatar, Lencana, Chip & Kartu Video:",
    backToFullEpisode: "Kembali ke Episode Lengkap",
    blockedUrl: "URL Diblokir",
    browserDoesNotSupportDuetRecording: "Peramban Tidak Mendukung Perekaman Duet",
    canvas2dContextIsUnavailable: "Konteks Canvas 2D tidak tersedia",
    canvasCapturestreamIsNotSupportedIn: "canvas.captureStream tidak didukung di WebView ini",
    cardRescheduledForTomorrow1Day: "Kartu dijadwalkan ulang untuk besok (interval 1 hari).",
    changesSavedSuccessfully: "Perubahan berhasil disimpan!",
    chapterOrSkipMarkerLabelIs: "Label bab atau penanda lewati wajib diisi.",
    chapterTitleEGMainDiscussion: "Judul bab (mis., Diskusi Utama)",
    checkbox: "Kotak Centang",
    chooseOpmlXmlFile: "Pilih Berkas .opml / .xml",
    clear: "Hapus",
    clearMailbox: "Kosongkan kotak surat",
    clipTitleIsRequired: "Judul klip wajib diisi.",
    clipsHighlightsAreDisabledByThe: "Klip & Sorotan dinonaktifkan oleh kreator di video ini.",
    commentsAreDisabledOnThisVideo: "Komentar dinonaktifkan di video ini.",
    communityChaptersSkipMarkers: "Bab Komunitas & Penanda Lewati",
    communityCircle: "Lingkaran Komunitas",
    communityContribution: "Kontribusi Komunitas",
    communityHighlights: "Sorotan Komunitas",
    communityHighlightsAreTurnedOffBy: "Sorotan Komunitas dimatikan oleh kreator untuk video ini.",
    communityTrack: "Trek Komunitas",
    compareTwoVideosSideBySide: "Bandingkan dua video berdampingan dengan sinkronisasi Jam Master opsional",
    configureIceStunTurn: "Konfigurasi ICE STUN Putar",
    contentCategory: "Kategori Konten",
    contentIsLoadedDirectlyFromThe: "Konten dimuat langsung dari basis data lokal. Masuk sebagai Admin untuk mengunggah video atau mengisi data demo.",
    continueOpening: "Lanjut Membuka",
    continuePlayback: "Lanjut Memutar",
    continueWatchingSeries: "Lanjut Menonton Serial",
    contribute: "Berkontribusi",
    contributeSubtitleAudioDub: "Kontribusikan Subtitel / Dub Audio",
    contributionsAreDisabledForThisVideo: "Kontribusi dinonaktifkan untuk video ini.",
    controlOriginal: "Kontrol (Asli)",
    copyHtmlTags: "Salin Tag HTML",
    copyIframe: "Salin Iframe",
    copyJson: "Salin JSON",
    copyUrlManuallyFromTheField: "Salin URL secara manual dari kolom.",
    createFirstClip: "Buat Klip Pertama",
    createYourFavoriteMomentClipFirst: "Buat klip momen favoritmu dulu agar komunitas dapat memilih dan membuat Reel Sorotan.",
    creatorCurated: "Dikurasi Kreator",
    dataExportedToJson: "Data diekspor ke JSON",
    databaseResetToDemoData: "Basis data diatur ulang ke data demo",
    decisionPoint: "Titik Keputusan",
    defaultAudio: "Audio Bawaan",
    defaultEmbedAudioTrack: "Trek audio embed bawaan",
    defaultEmbedSubtitle: "Subtitel embed bawaan",
    defaultMicrophone: "Mikrofon Bawaan",
    describeTheContextOrTimestampOf: "Jelaskan konteks atau stempel waktu masalah...",
    describeThisEpisodeOrSongLyrics: "Jelaskan episode atau lirik lagu ini...",
    destinationDomain: "Domain Tujuan",
    devMailbox: "Kotak Surat Dev",
    disableHighlightsTab: "Nonaktifkan Tab Sorotan",
    documentId: "ID Dokumen",
    documents: "Dokumen",
    downloadQrSvg: "Unduh QR SVG",
    dueDate: "Tanggal Jatuh Tempo",
    dueNow: "Jatuh Tempo Sekarang",
    duplicate: "Duplikat",
    editPlaylist: "Ubah Daftar putar",
    editVocabulary: "Edit kosakata",
    embedDisabledRestricted: "Embed Dinonaktifkan / Dibatasi",
    embedUrl: "URL Embed",
    enableDefaultSubtitles: "Aktifkan Subtitel Bawaan",
    endSec: "Akhir (dtk)",
    enterAValidPinToDisable: "Masukkan PIN yang sah untuk menonaktifkan Aplikasi Lock.",
    exampleCyberSakuraEpisode01: "Contoh: Cyber Sakura Episode 01...",
    exampleEnglishFansub: "Contoh: Inggris (Fansub)",
    experimentConfigurationSavedAndStarted: "Konfigurasi eksperimen disimpan dan dimulai.",
    exploreRecommended: "Jelajahi yang Direkomendasikan",
    exported: "Diekspor:",
    feedIsUnavailable: "Umpan tidak tersedia.",
    feedUrl: "URL Umpan",
    followYourFavoriteCreatorsSoTheir: "Ikuti kreator favoritmu agar unggahan terbaru mereka muncul di tab Mengikuti.",
    formInputsTextControls: "Input Formulir & Kontrol Teks:",
    from: "Dari:",
    gearClicked: "Gear diklik",
    goHome: "Ke Beranda",
    heightPx: "Tinggi (px)",
    hoverForTooltip: "Arahkan untuk Tooltip",
    iceServerConfigurationPublicStunOptional: "Konfigurasi Server ICE (STUN Publik & Putar Opsional)",
    iframeHtmlCode: "Kode HTML Iframe",
    importOpml20SubscriptionsWith: "Impor Langganan OPML 2.0 (Dengan Pratinjau)",
    indexeddbIsNotSupportedInThis: "IndexedDB tidak didukung di lingkungan ini",
    infoNotificationDisplayed: "Notifikasi info ditampilkan!",
    interactiveDrawer: "Laci Interaktif",
    interactiveEventsMustHaveBetween2: "Acara interaktif harus memiliki 2 hingga 4 pilihan.",
    internetConnectionRestored: "Koneksi internet dipulihkan!",
    invalidChoice: "Pilihan tidak sah.",
    invalidClipTimeRange: "Rentang waktu klip tidak sah.",
    invalidDateTimeFormatUseYyyy: "Format tanggal/waktu tidak sah. Gunakan YYYY-MM-DDTHH:mm",
    invalidEventTimestamp: "Stempel waktu acara tidak sah.",
    invalidIanaTimezone: "Zona waktu IANA tidak sah.",
    invalidMoodSelection: "Pilihan mood tidak sah.",
    invalidOpmlFileOrBlockedBy: "Berkas OPML tidak sah atau diblokir pemeriksaan keamanan.",
    invalidSettingsValue: "Nilai pengaturan tidak sah.",
    invalidUrlFormat: "Format URL tidak sah",
    jsonCopied: "JSON disalin",
    kurotubeFeaturedHighlights: "Sorotan Unggulan KuroTube",
    kurotubeFeedRefreshed: "Umpan KuroTube disegarkan!",
    kurotubeMyNotesBookmarks: "Catatan & Bookmark Saya di KuroTube",
    kurotubeNeedsCameraAndMicrophonePermission: "KuroTube memerlukan izin kamera dan mikrofon untuk merekam reaksimu bersama video asli. Kamera tidak akan merekam otomatis hingga kamu menekan Rekam.",
    kurotubeShareLink: "Tautan bagikan KuroTube",
    kurotubeOriginal60fpsAnimeVideoStreaming: "KuroTube: Siaran Video Anime Asli 60FPS",
    learning: "Belajar",
    leave: "Tinggalkan",
    leftPanel: "Panel Kiri",
    less: "lebih sedikit",
    lightMode: "Mode Terang",
    likedYourCommentHyperbubbleAnalogSynth: "Disukai Anda komentar: \"Hyperbubble analog synth sounds amazing\"",
    link: "Tautan:",
    localDbRoleSimulationJsonExport: "DB Lokal, simulasi peran & ekspor JSON",
    localVerificationOrPasswordResetEmails: "Surel verifikasi lokal atau atur ulang kata sandi akan muncul di sini.",
    m: "mnt",
    mailboxCleared: "Kotak surat dikosongkan",
    markerAppliedDirectlyToVideo: "Penanda diterapkan langsung ke video!",
    markerApprovedMergedIntoVideo: "Penanda disetujui & digabung ke video!",
    masterClockSynced: "Jam Master: Tersinkron",
    mastered: "Dikuasai",
    meaning: "Arti",
    mediarecorderIsUnavailableInThisBrowser: "MediaRecorder tidak tersedia di peramban ini",
    mentionedYouInACommentTakokuro: "Menyebutmu dalam komentar: \"@takokuro lihat fraktal 4K 50fps Baru ini!\"",
    micMuted: "Mic Dibisukan",
    microphonePermissionDeniedEnableRecordAudio: "Izin mikrofon ditolak. Aktifkan Rekam_AUDIO di pengaturan Android/peramban.",
    millisecondSyncCalibration: "Kalibrasi sinkron milidetik",
    moveHighlightDown: "Pindahkan sorotan ke bawah",
    moveHighlightUp: "Pindahkan sorotan ke atas",
    myNotesBookmarks: "Catatan & Bookmark Saya",
    newPlaylistName: "Nama daftar putar baru...",
    nextEp: "Ep Berikutnya",
    nextSlide: "Slide berikutnya",
    noDefaultSubtitle: "Tidak Ada Subtitel Bawaan",
    noMatchingVocabularyFound: "Tidak ada kosakata yang cocok ditemukan.",
    noVideoSegmentsToStitch: "Tidak ada segmen video untuk digabungkan",
    noVideosInThisCategory: "Tidak Ada Video di Kategori Ini",
    notAuthorizedToApplyWinner: "Tidak diizinkan untuk menerapkan pemenang.",
    notAuthorizedToModifyThisExperiment: "Tidak diizinkan untuk mengubah eksperimen ini.",
    notAuthorizedToRollBackExperiment: "Tidak diizinkan untuk mengembalikan eksperimen.",
    notesExportedToJsonJson: "Catatan diekspor ke JSON (.json)",
    notesExportedToMarkdownMd: "Catatan diekspor ke Markdown (.md)",
    notesForCreatorOptional: "Catatan untuk Kreator (Opsional)",
    notification: "Notifikasi",
    now: "Sekarang",
    oembed10EndpointResponse: "Respons Endpoint oEmbed 1.0",
    officialKurotubeChannel: "Kanal resmi KuroTube.",
    onlyAdminAccountsAreAllowedTo: "Hanya akun Admin yang diizinkan menggunakan fitur unggah cepat ini.",
    onlyScheduledTimeCapsulesCanBe: "Hanya kapsul waktu terjadwal yang dapat diedit.",
    onlyTheVideoCreatorCanManage: "Hanya kreator video yang dapat mengelola Sorotan.",
    onlyTheVideoOwnerCanCreate: "Hanya pemilik video yang dapat membuat eksperimen A/B.",
    onlyTheVideoOwnerCanManage: "Hanya pemilik video yang dapat mengelola reaksi linimasa.",
    onlyTheVideoOwnerOrAdmin: "Hanya pemilik video atau admin yang dapat menyetujui saran.",
    onlyTheVideoOwnerOrAdmin_2: "Hanya pemilik video atau admin yang dapat mengelola acara interaktif.",
    oopsSomethingWentWrong: "Ups! Terjadi kesalahan",
    opml20SubscriptionImport: "Impor Langganan OPML 2.0",
    opmlXmlContents: "Isi XML OPML",
    options: "Opsi",
    originalVideo: "Video asli",
    pasteOpml20FileContents: "Paste OPML 2.0 berkas konten di sini (e.g. <opml Versi=\"2.0\"><body><outline ... /></body></opml>)",
    personalMarkdownNotesTimestampMarkersSaved: "Catatan Markdown pribadi & penanda stempel waktu disimpan lokal dan terindeks pencarian",
    playAt: "Putar di",
    playBoth: "Putar Keduanya",
    playlistLinkCopied: "Tautan daftar putar disalin!",
    playlistSavedToYourLibrary: "Daftar putar disimpan ke pustakamu",
    pleaseSelectATrackFileFirst: "Silakan pilih berkas trek dulu.",
    pleaseSignInFirstToReport: "Silakan masuk dulu untuk melaporkan konten.",
    previewXml: "Pratinjau XML",
    previousSlide: "Slide sebelumnya",
    privateFeed: "Umpan Pribadi",
    privateOrScheduledVideosCannotBe: "Video pribadi atau terjadwal tidak dapat diembed atau dibagikan lewat embed.",
    proposeNewMarker: "Usulkan Penanda Baru",
    publicFeedUrl: "URL Umpan Publik",
    publicModerationApprovedContentOnly: "Hanya konten yang disetujui moderasi publik",
    publishReactionDuet: "Terbitkan Duet Reaksi",
    pullDownToRefreshFeed: "Tarik ke bawah untuk menyegarkan umpan",
    questionOrPromptTextIsRequired: "Teks pertanyaan atau prompt wajib diisi.",
    reEnableHighlights: "Aktifkan Kembali Sorotan",
    reaction: "Reaksi",
    reactionDuetNotAllowed: "Duet Reaksi Tidak Diizinkan",
    reactionDuetPublishedWithOriginalVideo: "Duet Reaksi diterbitkan dengan atribusi video asli!",
    reactionDuetStudio: "Studio Duet Reaksi",
    reactionDuetTitle: "Judul Duet Reaksi",
    reactions: "reaksi",
    readingRomaji: "Bacaan / Romaji",
    readyToAdd: "Siap ditambahkan",
    readyToTalk: "Siap berbicara",
    reconnect: "Sambung Ulang",
    reedSolomonQrCode: "Kode QR Reed-Solomon",
    refreshingVideosFromDatabase: "Menyegarkan video dari basis data...",
    rejectSuggestion: "Tolak saran",
    releaseToRefreshFeed: "Lepaskan untuk menyegarkan umpan",
    reportContent: "Laporkan Konten",
    requestingCameraPermission: "Meminta Izin Kamera...",
    resetTheEntireLocalDatabaseAnd: "Atur ulang seluruh basis data lokal dan muat ulang data demo?",
    restartHere: "Mulai ulang di sini",
    restoreAutomaticSelection: "Pulihkan Pilihan Otomatis",
    retake: "Ambil Ulang",
    rightPanel: "Panel Kanan",
    rss20Atom10: "Umpan RSS 2.0 & Atom 1.0",
    rssAtomFeedsAreOnlyAvailable: "Umpan RSS/Atom hanya tersedia untuk koleksi publik",
    rtcpeerconnectionIsUnavailableInThisWebview: "RTCPeerConnection tidak tersedia di lingkungan WebView ini.",
    saveConfiguration: "Simpan Konfigurasi",
    savePlaylist: "Simpan daftar putar",
    saveToPlaylist: "Simpan ke Daftar putar",
    saveVocabularyFromTheVideoPlayer: "Simpan kosakata dari pemutar video, berlatih dengan Flashcard SM-2, dan ekspor deck CSV Anki-mu.",
    searchLanguageEnglishIndonesia: "Cari bahasa (English, Indonesia, 日本語...)",
    searchMyNotes: "Cari catatan saya",
    searchNoteTextBookmarkLabelsOr: "Cari teks catatan, label bookmark, atau judul video...",
    searchWordReadingMeaning: "Cari kata, bacaan, arti...",
    selectADocumentToViewJson: "Pilih dokumen untuk melihat detail JSON.",
    selectAVideoToPlay: "Pilih video untuk diputar",
    selectAnEmailToRead: "Pilih surel untuk dibaca",
    selectAnOpmlFileOrPaste: "Pilih berkas OPML atau tempel isi XML OPML dulu.",
    selectMicrophone: "Pilih mikrofon",
    selectReportReason: "Pilih Alasan Laporan",
    selectRole: "Pilih peran",
    shareEmbedVideo: "Bagikan & Embed Video",
    shareLink: "Bagikan tautan",
    sharePlaylist: "Bagikan daftar putar",
    shareQrEmbed: "Bagikan, QR & Embed",
    showAnswer: "Tampilkan Jawaban",
    showPlayerControls: "Tampilkan kontrol pemutar",
    sideBySide: "Berdampingan",
    signInAsOwnerOrAdmin: "Masuk sebagai pemilik atau admin untuk meninjau saran.",
    signInFirst: "Masuk dulu.",
    signInForStudyMode: "Masuk untuk Mode Belajar",
    signInToApplyTheExperiment: "Masuk untuk menerapkan pemenang eksperimen.",
    signInToChooseABranch: "Masuk untuk memilih cabang atau kuis interaktif.",
    signInToConfigure2faAuthenticator: "Masuk untuk mengonfigurasi authenticator 2FA.",
    signInToConfigureVideoHighlights: "Masuk untuk mengonfigurasi Sorotan Video.",
    signInToCreateAPlaylist: "Masuk untuk membuat daftar putar",
    signInToCreateAndPublish: "Masuk untuk membuat dan menerbitkan klip.",
    signInToEditATime: "Masuk untuk mengedit kapsul waktu.",
    signInToEnableAppLock: "Masuk untuk mengaktifkan Aplikasi Lock.",
    signInToFollowChannels: "Masuk untuk mengikuti kanal.",
    signInToLikeThisVideo: "Masuk untuk menyukai video ini.",
    signInToManageAB: "Masuk untuk mengelola Eksperimen A/B.",
    signInToPostAComment: "Masuk untuk posting komentar.",
    signInToReactToComments: "Masuk untuk bereaksi ke komentar.",
    signInToRegisterAPasskey: "Masuk untuk mendaftarkan Passkey.",
    signInToRollBack: "Masuk untuk mengembalikan.",
    signInToSaveToWatch: "Masuk untuk menyimpan ke Tonton Nanti.",
    signInToScheduleATime: "Masuk untuk menjadwalkan kapsul waktu.",
    signInToSendDanmaku: "Masuk untuk mengirim danmaku.",
    signInToSendTimelineReactions: "Masuk untuk mengirim reaksi linimasa.",
    signInToSuggestChaptersOr: "Masuk untuk menyarankan bab atau penanda lewati.",
    signInToUpdateExperimentStatus: "Masuk untuk memperbarui status eksperimen.",
    signInToVoteForThe: "Masuk untuk memilih momen terbaik.",
    signInToVoteOnThis: "Masuk untuk memilih mood video ini.",
    signInWithAnActiveAccount: "Masuk dengan akun aktif untuk menerbitkan Duet Reaksi.",
    signInWithAnActiveAccount_2: "Masuk dengan akun aktif untuk menyimpan kosakata Mode Belajar.",
    simulatedVerificationPasswordResetEmails: "Surel verifikasi & atur ulang kata sandi simulasi",
    slider: "Penggeser",
    sm2Flashcards: "Flashcard SM-2",
    sortVocabulary: "Urutkan kosakata",
    speaking: "Berbicara",
    speakingReleaseToMute: "Berbicara (Lepaskan untuk bisukan)",
    splitComparisonView: "Tampilan Perbandingan Bagi",
    spoilerGuardAheadOfYourWatch: "Penjaga Spoiler: di depan progres tontonmu (Ketuk untuk mengungkap)",
    startSec: "Mulai (dtk)",
    startAtSpecificTimeT: "Mulai pada waktu tertentu (?t=)",
    startDuetRecording: "Mulai Perekaman Duet",
    startRecommendedVideosAutomatically: "Mulai video yang direkomendasikan secara otomatis",
    startSeconds: "Detik mulai",
    started4k60fpsPremiereWorldWildlife: "Memulai Tayang perdana 4K 60FPS: Dokumenter Satwa Liar Dunia",
    stopReviewDuet: "Hentikan & Tinjau Duet",
    storageFullWhileAssemblingVideoFree: "Penyimpanan penuh saat merakit video. Kosongkan ruang lokal dan coba lagi.",
    studyModeStudySm2: "Mode Belajar (Belajar & SM-2)",
    submitContribution: "Ajukan Kontribusi",
    submitReport: "Ajukan Laporan",
    submitTrackContribution: "Ajukan Kontribusi Trek",
    subscribeChannel: "LANGGANAN KANAL",
    subtitleCapturedVocabularySpacedRepetitionFlashcards: "Kosakata yang ditangkap dari subtitel & flashcard pengulangan berjarak",
    successToast: "Toast Sukses",
    suggestChaptersSkipIntroOutroVote: "Sarankan bab, lewati intro/outro, pilih, atau setujui sebagai pemilik",
    suggestionRejected: "Saran ditolak.",
    switchTestAccount: "Ganti Akun Uji",
    switchToAdminDemoAccount: "Ganti ke Akun Admin / Demo",
    tabs: "Tab",
    takoMascotKawaiiModernComponents: "Maskot Tako & Komponen Kawaii-Modern",
    tapCardToRevealMeaningReading: "Ketuk kartu untuk mengungkap arti, bacaan & kalimat konteks",
    targetLanguage: "Bahasa Target",
    technicalDetails: "Detail teknis",
    theCreatorHasDisabledCommunityContributions: "Kreator telah menonaktifkan kontribusi komunitas untuk video ini.",
    theHighlightsTabIsDisabledFor: "Tab Sorotan dinonaktifkan untuk video ini.",
    theOriginalCreatorDisabledReactionDuet: "Kreator asli menonaktifkan izin Duet Reaksi untuk video ini.",
    theOriginalVideoCreatorDisabledReaction: "Kreator video asli menonaktifkan izin Duet Reaksi untuk video ini.",
    theVideoOwnerHasDisabledEmbedding: "Pemilik video telah menonaktifkan embedding untuk konten ini.",
    theVotingPeriodForBestMoments: "Periode voting untuk momen terbaik di video ini telah ditutup.",
    thisDeviceBrowserDoesNotSupport: "Perangkat/peramban ini tidak mendukung input mikrofon WebRTC.",
    thisIsAFriendlyAnimeTooltip: "Ini tooltip anime yang ramah!",
    thisSideDrawerCanBeUsed: "Laci samping ini dapat digunakan untuk daftar putar, antrean tonton-nanti, atau pengaturan cepat.",
    thisTotpCodeHasAlreadyBeen: "Kode TOTP ini sudah digunakan. Tunggu kode 30 detik berikutnya.",
    thisVideoIsUnavailableForEmbedding: "Video ini tidak tersedia untuk embedding karena status moderasi.",
    tied: "Seri",
    timeCapsuleIsNoLongerIn: "Kapsul waktu sudah tidak berstatus terjadwal.",
    timeCapsuleLengthMustBe1500: "Panjang kapsul waktu harus 1500 karakter atau kurang.",
    timeCapsuleTextMustBe1: "Teks kapsul waktu harus 1 hingga 1500 karakter.",
    timeCapsuleUnlockTimeMustBe: "Waktu buka kapsul waktu harus di masa depan.",
    timedOutReadingVideoMetadataOr: "Waktu habis membaca metadata video atau berkas rusak.",
    timelineReactionsAreDisabledByThe: "Reaksi linimasa dinonaktifkan oleh pemilik video.",
    timingSyncNotesTranslationGlossaryOr: "Catatan sinkron waktu, glosarium terjemahan, atau kredit...",
    to: "Ke:",
    tokenCode: "Kode Token",
    totpAuthenticatorIsNotActiveOn: "Authenticator TOTP tidak aktif di akun ini.",
    totpCodeOrPasswordVerificationIs: "Verifikasi kode TOTP atau kata sandi diperlukan untuk menonaktifkan 2FA.",
    trackLabel: "Label Trek",
    trendingTopics: "Topik Tren",
    trimClipBeforePublishing: "Pangkas Klip Sebelum Menerbitkan",
    tryPickingAnotherCategoryOrReset: "Coba pilih kategori lain atau atur ulang filter ke Semua.",
    turnTurnYourdomainCom3478Optional: "putar:putar.yourdomain.com:3478 (opsional)",
    unknownLimitedContainerMetadataInBrowser: "Tidak Diketahui (metadata container terbatas di peramban)",
    unlockTimeMustBeInThe: "Waktu buka harus di masa depan.",
    unlockingNow: "Membuka sekarang",
    unmatched: "Tidak Cocok",
    unrecognizedEncryptedTotpKeyFormat: "Format kunci TOTP terenkripsi tidak dikenali.",
    unsupportedPhotoFormatUsePngJpg: "Format foto tidak didukung. Gunakan .png, .jpg, .jpeg, .heic, atau .gif.",
    unsupportedReactionEmoji: "Emoji reaksi tidak didukung.",
    uploadAudioDubFileMp3Wav: "Unggah Berkas Dub Audio (.mp3, .wav, .ogg, .m4a, .webm)",
    uploadSubtitleFileVttSrtAss: "Unggah Berkas Subtitel (.vtt, .srt, .ass)",
    useHeadphonesEarphonesWhileRecordingSo: "Gunakan headphone/earphone saat merekam agar suara video asli tidak masuk kembali ke mikrofonmu.",
    userAvatar: "Avatar Pengguna",
    usesPublicStunByDefaultFor: "Menggunakan STUN publik secara bawaan untuk P2P. Untuk NAT ketat antar jaringan, masukkan kredensial Putar-mu sendiri (jangan pernah hardcoded di aplikasi).",
    validationGoesHere: "Validasi di sini...",
    verification: "Verifikasi",
    verifyAccount: "Verifikasi Akun",
    video: "video",
    videoCardClicked: "Kartu Video diklik!",
    videoDescriptionSynopsis: "Deskripsi & Sinopsis Video",
    videoFileCouldNotBeDecoded: "Berkas video tidak dapat didekode oleh pemutar peramban.",
    videoIsUnavailableForHighlightVoting: "Video tidak tersedia untuk voting sorotan.",
    videoIsUnavailableForTimeCapsules: "Video tidak tersedia untuk kapsul waktu.",
    videoLinkQrCode: "Kode QR tautan video",
    viewAllCategories: "Lihat Semua Kategori",
    viewerReactionDensityMapOnTimeline: "Peta kepadatan reaksi penonton di linimasa",
    vocabulary: "Kosakata",
    vocabularyUpdated: "Kosakata diperbarui.",
    voiceRoomAccessDenied: "Akses ruang suara ditolak.",
    voteForTopMomentClipsFrom: "Pilih klip momen teratas dari episode ini untuk ditampilkan di Reel Sorotan.",
    votingClosed: "Voting Ditutup",
    votingOpen: "Voting Dibuka",
    watchNow: "TONTON SEKARANG",
    watchRoomVoiceChat: "Obrolan Suara Ruang Tonton",
    widthPx: "Lebar (px)",
    word: "Kata",
    youDoNotHavePermissionTo: "Kamu tidak memiliki izin untuk mengedit kapsul waktu ini.",
    yourAccountIsRestrictedFromVoting: "Akunmu dibatasi untuk voting.",
    yourReportHasBeenSentTo: "Laporanmu telah dikirim ke tim moderasi KuroTube.",
    yourStoryPathMap: "Peta Jalur Ceritamu",
    daySun: "Min",
    dayMon: "Sen",
    dayTue: "Sel",
    dayWed: "Rab",
    dayThu: "Kam",
    dayFri: "Jum",
    daySat: "Sab",
    sleepModeActiveAutoplayPaused: "Mode tidur aktif — putar otomatis dijeda.",
    loopRecordingEmptyCors: "Rekaman loop kosong. Pastikan video sedang diputar dan mendukung CORS.",
    noEffect: "Tidak Ada Efek",
    kuroHud: "HUD Kuro",
    sakuraFrame: "Bingkai Sakura",
    studioVignette: "Vignette Studio",
    calculating: "Menghitung...",
    fileWord: "berkas",
    msg_28Days: "28 Hari",
    welcomeYourCommunity: "Sambut Komunitasmu",
    inviteFollowersToStartADiscussion: "Undang pengikut untuk memulai diskusi dengan memposting pesan sambutan studio siap pakai.",
    useTemplate: "Gunakan Template",
    pinFeaturedPost: "Sematkan Postingan Unggulan",
    highlightReleaseSchedulesOrYourLatest: "Soroti jadwal rilis atau jajak pendapat terbarumu di paling atas umpan komunitas.",
    managePin: "Kelola Sematan",
    growYourCommunity: "Kembangkan Komunitasmu",
    inviteMoreFansToJoinBy: "Undang lebih banyak penggemar untuk bergabung dengan membagikan tautan hub komunitas kanalmu.",
    publicCreatorOnly: "Publik • Hanya Kreator",
    creatorOnlyPostsModeActive: "Mode postingan hanya kreator aktif",
    creatorOnly: "Hanya Kreator",
    myPosts: "Postinganku",
    saveModerationSettings: "Simpan Pengaturan Moderasi",
    promoteToModerator: "Promosikan ke Moderator",
    memberMutedFor15Minutes: "Anggota dibisukan selama 15 menit.",
    mute15Minutes: "Bisukan 15 menit",
    notFound: "Tidak Ditemukan",
    noNotifications: "Tidak ada notifikasi",
    tapToExpand: "Ketuk untuk memperluas",
    mentionMessageCollapsedTapToShow: "Pesan sebutan (@) diciutkan — Ketuk untuk menampilkan",
    kidsProfile: "+ Profil Anak",
    darkDefault: "Gelap (Bawaan)",
    light: "Terang",
    amoledPureBlack: "Hitam Murni AMOLED",
    highContrastWcagAaa: "Kontras Tinggi (WCAG AAA)",
    fullAnimations: "Animasi Penuh",
    reducedMotion: "Gerakan Berkurang",
    offNoTransitions: "Nonaktif (Tanpa Transisi)",
    msg_56pxLarge: "56px (Besar)",
    comfortableDefault: "Nyaman (Bawaan)",
    shortcutGuide: "Panduan Pintasan \"?\"",
    smooth60fps: "Mulus 60fps",
    batterySaver: "Penghemat Baterai",
    maxQuality: "Kualitas Maks",
    quietHoursOff: "Jam Tenang: NONAKTIF",
    viewer: "Penonton",
    incognitoOff: "Mode Incognito nonaktif",
    msg_2faTotpPasskeysAppLockPin: "2FA/TOTP, Passkey, PIN Aplikasi Lock & Sesi",
    preferNotToSay: "Lebih suka tidak menjawab",
    apply: "Terapkan",
    thatNicknameIsReservedOrDisallowed: "Nama panggilan itu dicadangkan atau tidak diizinkan.",
    saveAvatar: "Simpan Avatar",
    month: "Bulan",
    standby: "Siaga",
    deviceSettings: "Pengaturan Perangkat",
    disabledAll: "Nonaktifkan Semua",
    highBetterQualityClearerImages: "Tinggi (Kualitas lebih baik, gambar lebih jernih)",
    autoRecommended: "Otomatis (direkomendasikan)",
    adjustsToGiveYouTheBest: "Menyesuaikan untuk memberimu pengalaman terbaik sesuai kondisimu",
    higherPictureQuality: "Kualitas gambar lebih tinggi",
    usesMoreData: "Menggunakan lebih banyak data",
    dataSaver: "Penghemat data",
    lowerPictureQuality: "Kualitas gambar lebih rendah",
    higherAudioQuality: "Kualitas audio lebih tinggi",
    availableForSomeVideosWithKurotube: "Tersedia untuk beberapa video dengan KuroTube Premium. Menggunakan lebih banyak data.",
    usesLessData: "Menggunakan lebih sedikit data",
    enableAutoPlay: "Aktifkan Putar Otomatis",
    autoPlayOnWiFiData: "Putar Otomatis di Wi-Fi/Bebas Data/Seluler",
    default: "Bawaan",
    browserPictureInPictureApiIs: "API Gambar-in-Gambar peramban tidak tersedia di peramban ini; mini-player cadangan tetap aktif.",
    standardMode: "Mode Standar",
    autoBalanceVolumeBetweenDifferentVideos: "Seimbangkan volume otomatis antar video yang berbeda",
    highDynamicMode: "Mode Dinamis Tinggi",
    retainMoreSoundDetailsButVolume: "Pertahankan lebih banyak detail suara, tetapi volumenya lebih kecil",
    downloadVideosToSdCardNo: "Unduh video ke kartu SD (tidak ada kartu SD yang dapat dilepas terdeteksi di perangkat ini)",
    supporterRanksTierBadges: "Peringkat Pendukung & Lencana Tier",
    activeViewersBuildChannelLoyaltyPoints: "Penonton aktif mengumpulkan poin loyalitas kanal selama siaran langsung KuroTube untuk muncul di papan pendukung teratas dan menampilkan lencana tier kanal. Mematikan ini menyembunyikan peringkatmu di papan dan menonaktifkan lencana tier.",
    liveWatchExpBonus: "Bonus EXP Tonton Langsung",
    yourKurotubeAccountSteadilyEarnsBonus: "Akun KuroTube-mu terus mendapatkan bonus EXP saat aktif menonton siaran langsung yang sedang berlangsung.",
    liveGiftStickerHighlights: "Sorotan Hadiah & Stiker Langsung",
    animatedStickerMilestonesAndKurocoinSupport: "Tonggak stiker animasi dan hadiah dukungan Koin Kuro yang dikirim selama siaran muncul sebagai pemberitahuan yang disorot di umpan chat siaran.",
    copyDiagnosticInfo: "Salin Info Diagnostik",
    submitFeedback: "Ajukan Umpan Balik",
    notYetCertified: "Belum Tersertifikasi",
    msg_15Minutes: "15 menit",
    msg_30Minutes: "30 menit",
    msg_60Minutes: "60 menit",
    msg_120Minutes: "120 menit",
    postUnpinned: "Postingan dilepas pin.",
    readMore: "...Baca selengkapnya",
    postPublishedSuccessfully: "Postingan berhasil diterbitkan!",
    showSceneStrip: "Tampilkan Strip Adegan",
    controlA: "Kontrol (A)",
    variantB: "Varian B",
    variantC: "Varian C",
    aBExperimentDraftSaved: "Draf eksperimen A/B tersimpan.",
    addVariantC: "+ Tambah Varian C",
    optionAExploreNorthCorridor: "Opsi A — Jelajahi Koridor Utara",
    optionBReturnToMainDeck: "Opsi B — Kembali ke Dek Utama",
    startingPreFlightQa: "Memulai QA Pre-Flight...",
    startPreFlightQa: "Mulai QA Pre-Flight",
    allChecksPassedWithNoWarnings: "Semua pemeriksaan lulus tanpa peringatan",
    requiresAudioDecodeVideoMetadata: "Memerlukan decode audio + metadata video",
    totalViews: "Total Tayangan",
    avgWatchTime: "Rata-rata Waktu Tonton",
    interactionsReactions: "Interaksi & Reaksi",
    channelFollowers: "Pengikut Kanal",
    trafficSources: "Sumber Lalu Lintas",
    viewerDevices: "Perangkat Penonton",
    estimatedRegionCountryLocale: "Perkiraan Wilayah / Negara (Lokal)",
    submitAppealRequest: "Ajukan Permintaan Banding",
    showMore: "Tampilkan lebih banyak",
    anyoneCanSearchForAndView: "Siapa pun dapat mencari dan melihat",
    anyoneWithTheLinkCanView: "Siapa pun yang memiliki tautan dapat melihat",
    onlyYouAndPeopleYouChoose: "Hanya kamu dan orang yang kamu pilih dapat melihat",
    pickADateAndTimeTo: "Pilih tanggal dan waktu untuk membuat videomu publik atau Tayang Perdana",
    private: "pribadi",
    createAdd: "Buat & Tambah",
    webhookPaused: "Webhook dijeda.",
    deliveryAttemptedAndLoggedCheckEndpoint: "Pengiriman dicoba dan dicatat (periksa CORS/server endpoint jika statusnya mencoba lagi).",
    usageTester: "Penggunaan & Penguji",
    documentation: "Dokumentasi",
    neverUsed: "Tidak pernah digunakan",
    enable: "Aktifkan",
    sendRequest: "Kirim Permintaan",
    localAudioReady: "Audio lokal siap",
    cameraUnavailable: "Kamera Tidak Tersedia",
    less_2: "Lebih sedikit",
    notMadeForKids: "Tidak Dibuat untuk Anak-anak",
    practiceMode: "Mode latihan",
    holdRiskyChatMessagesForReview: "Tahan pesan chat berisiko untuk ditinjau",
    showTopFansLeaderboardDuringLive: "Tampilkan papan peringkat Penggemar Teratas selama langsung",
    grantWatchTimeExpToViewers: "Beri EXP waktu tonton ke penonton",
    showLiveMilestoneCelebrations: "Tampilkan perayaan tonggak langsung",
    permissionRequired: "Izin diperlukan",
    reviewContributions: "Tinjau Kontribusi",
    commentsDanmaku: "Komentar & Danmaku",
    communityPosts: "Postingan Komunitas",
    hideComment: "Sembunyikan komentar",
    hideDanmaku: "Sembunyikan danmaku",
    attachImageOptional: "Lampirkan Gambar (Opsional)",
    shortsVideo: "Video Shorts",
    manageContent: "Kelola Konten",
    retentionViewsPerformance: "Retensi, tayangan & performa",
    uploadQueue: "Antrean Unggah",
    chunkedMultiPartUploads: "Unggahan chunk & multi-bagian",
    premiereSchedule: "Jadwal Tayang Perdana",
    configureCountdownWaitingRoom: "Konfigurasi hitung mundur & ruang tunggu",
    statusAppeals: "Status & Banding",
    policyAccountReviews: "Ulasan kebijakan & akun",
    deviceAudio: "Audio Perangkat",
    addSound: "Tambah suara",
    startShortsRecording: "Mulai perekaman Shorts",
    heldWiFiOnlyUploadIs: "Ditahan (unggah hanya Wi-Fi diaktifkan di Pengaturan Penghematan Data)",
    auto169HdRatioDetection: "Otomatis (16:9 HD / Deteksi Rasio)",
    selectVideosToUpload: "Pilih video untuk diunggah",
    recommendedForRegularVideosAutoShorts: "Direkomendasikan untuk video reguler & Shorts otomatis",
    publishedDirectlyToTheKurotubeShorts: "Diterbitkan langsung ke umpan Shorts KuroTube",
    groupSequentialEpisodesP1P2Etc: "Kelompokkan episode berurutan (P1, P2, dst.)",
    watchRelatedEpisode: "Tonton episode terkait",
    aiDisclosure: "Pengungkapan AI",
    tags: "Tag",
    includesPaidPromotion: "Termasuk promosi berbayar",
    uploadSubtitlesOrAutoGenerate: "Unggah Subtitel atau Buat Otomatis",
    manageMultiLanguageDubbing: "Kelola sulih suara multi-bahasa",
    manageVideoVersions: "Kelola versi video",
    thumbnailsPerLanguage: "Sampul per bahasa",
    manageVideoChapters: "Kelola bab video",
    passedAllPreFlightQaChecks: "Lulus semua pemeriksaan QA Pre-Flight",
    xRayCardAdded: "Kartu X-Ray ditambahkan.",
    addNewXRayCard: "Tambah Kartu X-Ray Baru",
    addXRayCard: "Tambah Kartu X-Ray",
    suggestionSubmittedForCommunityVotingOwner: "Saran dikirim untuk voting komunitas & persetujuan pemilik.",
    labelEGAnimeIntroEnd: "Label (mis., Intro Anime / Kredit Akhir)",
    pending: "Tertunda",
    removedFromPlaylist: "Dihapus dari daftar putar",
    linkQr: "Tautan & QR",
    embed: "Embed",
    signInToSaveStudyVocabulary: "Masuk untuk menyimpan kosakata belajar.",
    captureVocabularyLoopLine: "Tangkap Kosakata & Ulangi Baris",
    saveVocabularyStudyMode: "Simpan Kosakata (Mode Belajar)",
    moment: "Momen",
    closeVocabularyForm: "Tutup formulir kosakata",
    loopThisLine: "Ulangi Baris Ini",
    repeatSegment: "Ulangi segmen",
    loopActive: "Loop Aktif",
    loopLine: "Loop Baris",
    tapAWordFromTheActive: "Ketuk kata dari subtitel aktif atau edit langsung:",
    wordPhrase: "Kata / Frasa",
    eGNakama: "mis. ありがとう / nakama...",
    readingOptional: "Bacaan (Opsional)",
    eGArigatou: "mis. arigatou",
    meaningTranslation: "Arti / Terjemahan",
    eGThankYou: "mis. Terima kasih",
    additionalNotesOptional: "Catatan Tambahan (Opsional)",
    usageContextOrGrammarNotes: "Konteks penggunaan atau catatan tata bahasa...",
    openStudy: "Buka /study",
    saveToFlashcards: "Simpan ke Flashcard",
    signInToUseWatchLater: "Masuk untuk menggunakan Tonton Nanti",
    videoLinkCopiedToClipboard: "Tautan video disalin ke clipboard!",
    unableToCopyLink: "Tidak dapat menyalin tautan",
    videoHiddenFromYourRecommendations: "Video disembunyikan dari rekomendasi kamu",
    reportVideo: "Laporkan Video",
    study: "Belajar",
    joinVoice: "Gabung Suara",
    holdPttOrVKey: "Tahan PTT (atau tombol V)",
    micActive: "Mic Aktif",
    listen: "Dengarkan",
    copyOrderNo: "Salin Tidak. Pesanan",
    demoBadgeHidden: "Lencana \"DEMO\" disembunyikan.",
    startingDemoDataGeneration: "Memulai pembuatan data demo...",
    seeder: "Seeder",
    gamification: "Gamifikasi",
    allStatuses: "Semua Status",
    video_2: "Video",
    removedVideo: "Video Dihapus",
    accountBanned: "Akun diblokir.",
    info: "Info",
    warning: "Peringatan",
    thankYouForSupportingThisWeek: "Terima kasih telah mendukung rilis episode spesial minggu ini! Nantikan klip di balik layar di tab Video & Shorts.",
    msg_2HoursAgo: "2 jam lalu",
    openAnimationCollection1BigBuck: "Buka Koleksi Animasi #1 — Besar Buck Bunny 4K",
    openAnimationCollection2Sintel4k: "Buka Koleksi Animasi #2 — Sintel 4K Fantasy",
    openAnimationCollection3CaminandesLlamigos: "Buka Koleksi Animasi #3 — Caminandes Llamigos",
    openAnimationCollection4SpringMountain: "Buka Koleksi Animasi #4 — Spring Mountain Prelude",
    msg_240FpsFastMotionVerticalTest: "Uji Gerak Cepat Vertikal 240 FPS — Presisi Frame Tinggi",
    msg_482k: "48,2 rb",
    msg_120FpsExtremeActionSlowMotion: "Aksi Ekstrem 120 FPS — Kejernihan Gerak Lambat",
    msg_317k: "31,7 rb",
    msg_3DaysAgo: "3 hari lalu",
    verticalOceanWavesHdTropicalScenery: "Gelombang Laut Vertikal — Pemandangan Tropis HD",
    msg_194k: "19,4 rb",
    msg_6DaysAgo: "6 hari lalu",
    polls: "Jajak Pendapat",
    writeAPostOrDiscussionFor: "Tulis postingan atau diskusi untuk kanal ini...",
    joinCircle: "Gabung Lingkaran",
    sendAMessageToTheChat: "Kirim pesan ke ruang chat...",
    joinCircleToSendMessages: "Gabung Lingkaran untuk mengirim pesan",
    rsvpConfirmed: "RSVP dikonfirmasi!",
    watchPartyReminderEnabled: "Pengingat Tonton Party diaktifkan!",
    wiFiCellular: "Wi-Fi & Seluler",
    popularTopics: "Topik Populer",
    yourFeedbackHasBeenNotedTo: "Umpan balikmu telah dicatat untuk menyempurnakan panduan ini.",
    copySteps: "Salin Langkah",
    collapseAllSteps: "Ciutkan Semua Langkah",
    kurowrappedCardDownloaded: "Kartu KuroWrapped diunduh!",
    memoryCardDownloaded: "Kartu memori diunduh.",
    clips: "Klip",
    badges: "Lencana",
    tapArrowsToBrowseOtherDates: "Ketuk panah untuk menjelajahi tanggal lain",
    allActive: "Semua Aktif",
    archive: "Arsip",
    personal: "Pribadi",
    directChat: "Chat Langsung",
    unarchived: "Dibatalkan arsipnya.",
    notes: "Catatan",
    note: "Catatan",
    importantPriority: "Penting & Prioritas",
    readyToPreview: "Siap Dipratinjau",
    buildDigest: "Buat Ringkasan",
    newVideoAlertsFromChannelsYou: "Peringatan video baru dari kanal yang kamu ikuti, balasan komentar, dan interaksi akan muncul di sini secara nyata waktu.",
    setPriority: "Atur Prioritas",
    markAsRead: "Tandai sebagai dibaca",
    markChannelPriority: "Tandai Prioritas Kanal",
    unlockPrivateVault: "Buka Brankas Pribadi",
    offItemsRemainInThisVault: "Nonaktif: Butir tetap di daftar brankas ini tetapi tetap terlihat di umpan utama.",
    vaultQuickHideDisabled: "Sembunyikan Cepat Brankas dinonaktifkan",
    wellbeing: "Kesejahteraan",
    lockedByAppLockPin: "Terkunci oleh PIN Aplikasi Lock",
    playVideo: "Putar Video",
    pauseShort: "Jeda Pendek",
    youGuest: "Kamu (Tamu)",
    noShortsVideos916Yet: "Belum Ada Video Shorts (9:16)",
    resetFiltersToGetBackTo: "Atur ulang filter untuk kembali menikmati semua Shorts KuroTube.",
    sendFeedback: "Kirim Umpan Balik",
    masterClockFree: "Jam Master: Bebas",
    content: "Konten",
    premiere: "Tayang Perdana",
    appeals: "Banding",
    allDueCardsCompleted: "Semua Kartu Jatuh Tempo Selesai!",
    theSm2AlgorithmHasScheduled: "Algoritma SM-2 telah menjadwalkan sesi tinjauan berikutnya berdasarkan penguasaanmu.",
    again: "Lagi",
    msg_1Day: "1 hari",
    hard: "Sulit",
    good: "Bagus",
    easy: "Mudah",
    msg_1TokensColors: "1. Token & Warna",
    msg_2TypographyKurofont: "2. Tipografi (KuroFont)",
    msg_3TakoMascot6Poses: "3. Maskot Tako (6 Pose)",
    msg_426SvgIconSet: "4. Atur Ikon SVG 26",
    msg_5BaseUiComponents: "5. Komponen UI Dasar",
    darkMode: "Mode Gelap",
    sensorReady: "Sensor Siap",
    network: "Jaringan",
    power: "Daya",
    bedtimeModeActiveNow: "Mode Waktu Tidur aktif sekarang",
    enableBedtimeModeNowTestUi: "Aktifkan Mode Waktu Tidur Sekarang (Uji UI Redup)",
    kidsProfileAvailable: "Profil Anak Tersedia",
    sendRecoveryLink: "Kirim Tautan Pemulihan",
    saveNewPassword: "Simpan Kata Sandi Baru",
    passwordReset: "Atur Ulang Kata Sandi",
    localAccountPasswordResetRequestClick: "Permintaan atur ulang kata sandi akun lokal. Klik tombol di bawah untuk mengatur ulang kata sandimu.",
    experimentConfigurationSaved: "Konfigurasi eksperimen tersimpan.",
    videoTitleAndThumbnailRestoredTo: "Judul dan sampul video dipulihkan ke baseline pra-eksperimen.",
    newTrackContributionPendingReview: "Kontribusi Trek Baru Menunggu Tinjauan",
    trackContributionRejected: "Kontribusi Trek Ditolak",
    trackContributionApproved50Exp: "Kontribusi Trek Disetujui! (+50 EXP)",
    channelNotFound: "Kanal tidak ditemukan.",
    privateOrUnlistedPlaylistsAreNot: "Daftar putar pribadi atau tidak terdaftar tidak diekspos lewat umpan publik.",
    kurotubePlaylist: "Daftar putar KuroTube",
    channelNotFoundInLocalKurotube: "Kanal tidak ditemukan di direktori KuroTube lokal.",
    alreadySubscribed: "Sudah berlangganan.",
    signInToImportOpmlSubscriptions: "Masuk untuk mengimpor langganan OPML.",
    simulatedTemporaryFailureWhileWritingSubscription: "Kegagalan sementara simulasi saat menulis langganan.",
    channelIsNoLongerAvailable: "Kanal sudah tidak tersedia.",
    failedToSubscribeToThisChannel: "Gagal berlangganan kanal ini.",
    dailyCheckIn: "periksa-in harian",
    missionRewardClaim: "klaim hadiah misi",
    highlightVote: "vote sorotan",
    msg_127001Local2fa: "127.0.0.1 (Lokal + 2FA)",
    verifyYourKurotubeAccount: "Verifikasi Akun KuroTube-mu",
    ifTheEmailIsRegisteredA: "Jika surel terdaftar, tautan atur ulang telah dikirim ke kotak masukmu (periksa /dev/mailbox).",
    resetYourKurotubePassword: "Atur Ulang Kata Sandi KuroTube-mu",
    passwordResetLinkHasBeenSent: "Tautan atur ulang kata sandi telah dikirim ke /dev/mailbox!",
    autoSummaryHighQualityAnimeAnd: "Ringkasan otomatis: Konten anime dan permainan berkualitas tinggi yang dipersembahkan KuroTube.",
    usernameMustBe330Characters: "Nama pengguna harus 3-30 karakter (huruf kecil, angka, _, ., -)",
    invalidEmailFormat: "Format surel tidak sah",
    videoTitleCannotBeEmpty: "Judul video tidak boleh kosong",
    videoTitleMax100Characters: "Judul video maks 100 karakter",
    commentCannotBeEmpty: "Komentar tidak boleh kosong",
    commentMax2000Characters: "Komentar maks 2.000 karakter",
    clipTitleIsRequired_2: "Judul klip wajib diisi",
    clipDurationMustBeBetween5: "Durasi klip harus 5 hingga 60 detik",
    seriesTitleIsRequired: "Judul serial wajib diisi",
    seasonTitleIsRequired: "Judul musim wajib diisi",
    episodeTitleAndVideoReferenceAre: "Judul episode dan referensi video wajib diisi",
    invalidWatchlistStatus: "Status daftar tonton tidak sah",
    seriesRatingMustBeBetween1: "Rating serial harus 1 hingga 10",
    releaseScheduleMustHaveATitle: "Jadwal rilis harus memiliki judul dan waktu ISO UTC yang sah",
    subtitleAudioContributionDataIsIncomplete: "Data kontribusi subtitel/audio tidak lengkap",
    contributionRequestMustIncludeVideoType: "Permintaan kontribusi harus menyertakan video, jenis, dan bahasa",
    interactiveEventMustHaveAPrompt: "Acara interaktif harus memiliki prompt dan 2-4 pilihan",
    invalidTimelineReactionEmojiOrTimestamp: "Emoji atau stempel waktu reaksi linimasa tidak sah",
    securityAuditLogRequiresUidAction: "Log audit keamanan memerlukan uid, action, dan ringkasan.",
    sensitiveDataCannotBeStoredIn: "Data sensitif tidak boleh disimpan di log audit.",
    mfaCredentialsRequireOwnerUid: "Kredensial MFA memerlukan pemilik uid.",
    mfaSecretsPinsOrRecoveryCodes: "Secret MFA, PIN, atau kode pemulihan tidak boleh disimpan dalam teks biasa.",
    invalidSpoilerProgress: "Progres spoiler tidak sah.",
    xRayCardRequiresVideoidAnd: "Kartu X-Ray memerlukan videoId dan judul.",
    xRayCardTimeRangeMust: "Rentang waktu kartu X-Ray harus memenuhi 0 <= startSec < endSec.",
    xRaySuggestionRequiresATitle: "Saran X-Ray memerlukan judul.",
    invalidXRaySuggestionCategory: "Kategori saran X-Ray tidak sah.",
    invalidXRaySuggestionTimeRange: "Rentang waktu saran X-Ray tidak sah.",
    vocabularyEntryRequiresAWordAnd: "Entri kosakata memerlukan kata dan referensi video.",
    invalidVocabularyTimestamp: "Stempel waktu kosakata tidak sah.",
    sm2StudyCardMustLink: "Kartu belajar SM-2 harus menautkan ke entri kosakata.",
    sm2EaseFactorMinimumIs: "Faktor kemudahan minimum SM-2 adalah 1,3.",
    invalidSm2Interval: "Interval SM-2 tidak sah.",
    invalidPrivateVaultStructure: "Struktur Brankas Pribadi tidak sah.",
    timeCapsuleRequiresVideoAuthorUnlock: "Kapsul waktu memerlukan video, penulis, waktu buka, dan zona waktu.",
    timeCapsuleContentMustBe1: "Isi kapsul waktu harus 1 hingga 1500 karakter.",
    invalidTimeCapsuleUnlockTimeFormat: "Format waktu buka kapsul waktu tidak sah.",
    invalidWatchRoomVoiceParticipantData: "Data peserta suara Tonton Room tidak sah.",
    incompleteWebrtcSignal: "Sinyal WebRTC tidak lengkap.",
    aBExperimentRequiresAtLeast: "Eksperimen A/B memerlukan minimal 2 varian dan referensi video.",
    maximum3ThumbnailVariantsAnd2: "Maksimal 3 varian sampul dan 2 varian judul per eksperimen A/B.",
    invalidABExperimentTelemetry: "Telemetri eksperimen A/B tidak sah.",
    invalidABEventType: "Jenis acara A/B tidak sah.",
    invalidCommunityHighlightVote: "Vote sorotan komunitas tidak sah.",
    invalidVideoHighlightConfiguration: "Konfigurasi sorotan video tidak sah.",
    invalidHighlightMode: "Mode sorotan tidak sah.",
    invalidPreFlightQaReport: "Laporan QA Pre-Flight tidak sah.",
    settingsDocumentRequiresUidAndGroupid: "Dokumen pengaturan memerlukan uid dan groupId.",
    unsupportedSettingsSchemaVersion: "Versi skema pengaturan tidak didukung.",
    feedbackCategoryIsRequired: "Kategori umpan balik wajib diisi.",
    feedbackMessageMustBeBetween5: "Pesan umpan balik harus 5 hingga 4000 karakter.",
    kurotubeSecurity: "Keamanan KuroTube",
    newDeviceLoginDetected: "Login Perangkat Baru Terdeteksi",
    totp2faAuthenticatorEnabledOnAccount: "Authenticator TOTP 2FA diaktifkan di akun.",
    totp2faAuthenticatorDisabled: "Authenticator TOTP 2FA dinonaktifkan.",
    totpChallengeVerifiedSuccessfully: "Tantangan TOTP berhasil diverifikasi.",
    msg_10NewSingleUseRecoveryCodes: "10 kode pemulihan sekali pakai baru telah dibuat.",
    invalidOrAlreadyUsedRecoveryCode: "Kode pemulihan tidak sah atau sudah digunakan.",
    webauthnPasskeyVerificationSucceeded: "Verifikasi Passkey WebAuthn berhasil.",
    passkeyRemovedFromAccount: "Passkey dihapus dari akun.",
    appLockDisabled: "Aplikasi Lock dinonaktifkan.",
    appLockUnlockedWithPin: "Aplikasi Lock dibuka dengan PIN.",
    appLockPinAttemptFailed: "Percobaan PIN Aplikasi Lock gagal.",
    directMessage: "pesan langsung",
    image: "[Gambar]",
    messageDeleted: "Pesan dihapus",
    dynamicsPost: "postingan dynamics",
    postComment: "komentar postingan",
    casualHangoutForCircleMembers: "Nongkrong santai untuk anggota lingkaran",
    episodeTheoriesLoreRecommendations: "Teori episode, lore & rekomendasi",
    yourCircleMembershipRequestHasBeen: "Permintaan keanggotaan Lingkaran kamu telah diterima.",
    circleRoomMessage: "pesan ruang lingkaran",
    messageDeletedByModerator: "Pesan dihapus oleh moderator",
    messageRemovedByModerator: "Pesan dihapus oleh moderator",
    kurotubeModeration: "Moderasi KuroTube",
    accountWarning: "Peringatan Akun",
    accountSuspended: "Akun Ditangguhkan",
    kurotubeAppealsTeam: "Tim Banding KuroTube",
    appealRejected: "Banding Ditolak",
    timeCapsule: "kapsul waktu",
    timeCapsuleUnlocked: "Kapsul Waktu Terbuka",
    videoWasRemovedOrHiddenBy: "Video dihapus atau disembunyikan oleh moderasi sebelum kapsul terbuka.",
    videoCommentsWereDisabledByThe: "Komentar video dinonaktifkan oleh kreator saat waktu buka tiba.",
    timelineReactions: "reaksi linimasa",
    directMessage_2: "Pesan Langsung",
    videoReaction: "reaksi video",
    videoComment: "komentar video",
    commentReaction: "reaksi komentar",
    videosSavedToWatchLater: "Video disimpan ke tonton nanti.",
    signInToJoinWatchRoom: "Masuk untuk bergabung ke Obrolan Suara Tonton Room.",
    yourAccountIsRestrictedFromAccessing: "Akunmu dibatasi untuk mengakses obrolan suara.",
    thisPrivateCircleWatchPartyRoom: "Ruang Tonton Party Lingkaran pribadi ini hanya dapat diakses anggota Lingkaran.",
    approvedByOwner: "Disetujui oleh pemilik.",
    xmlDocumentsWithExternalDoctypeEntity: "Dokumen XML dengan DOCTYPE/ENTITY eksternal ditolak demi keamanan (penjaga XXE).",
    unsafeXmlurl: "xmlUrl tidak aman.",
    unsafeHtmlurl: "htmlUrl tidak aman.",
    unrecognizedFileFormatUseAValid: "Format berkas tidak dikenali. Gunakan berkas JSON atau OPML yang sah.",
  },
};
