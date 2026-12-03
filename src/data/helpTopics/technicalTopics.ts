import type { HelpTopic } from '../helpTopics';

export const technicalTopics: HelpTopic[] = [
  {
    "id": "art-teknis-1",
    "category": "Bantuan Teknis",
    "title": "Langkah Penanganan Video Mengalami Buffering, Macet, atau Lambat Diputar",
    "summary": "Kendala video tersendat atau buffering umumnya dipengaruhi oleh fluktuasi bandwidth jaringan, tumpukan cache aplikasi, atau pemilihan resolusi yang melampaui kemampuan koneksi.",
    "steps": [
      {
        "step": 1,
        "title": "Periksa Stabilitas Sinyal Jaringan",
        "description": "Pastikan indikator koneksi Wi-Fi atau sinyal 4G/5G Anda stabil. Anda dapat menguji dengan membuka laman web lain untuk memastikan ketersediaan kuota.",
        "keywords": [
          "Stabilitas Jaringan",
          "Wi-Fi",
          "Sinyal 4G/5G"
        ]
      },
      {
        "step": 2,
        "title": "Turunkan Resolusi Video Sementara",
        "description": "Ketuk ikon Roda Gigi pada pemutar video, lalu turunkan resolusi dari 1080p 60FPS ke 720p atau 480p untuk mengurangi beban pemuatan data.",
        "keywords": [
          "Roda Gigi",
          "Resolusi 720p",
          "Resolusi 480p"
        ]
      },
      {
        "step": 3,
        "title": "Muat Ulang Sesi Pemutar",
        "description": "Tarik layar ke bawah untuk menyegarkan halaman atau tutup pemutar dan buka kembali video yang sama.",
        "keywords": [
          "Segarkan Halaman",
          "Muat Ulang"
        ]
      }
    ],
    "notes": "Jika kendala terus berlanjut pada seluruh video, periksa apakah mode hemat daya perangkat sedang membatasi performa prosesor grafis (GPU)."
  },
  {
    "id": "art-teknis-2",
    "category": "Bantuan Teknis",
    "title": "Solusi Suara Hilang atau Audio Tidak Sinkron dengan Gambar di Layar",
    "summary": "Masalah suara yang tidak bersuara atau tertinggal beberapa detik dari gerakan bibir karakter anime dapat diatasi dengan beberapa langkah kalibrasi audio perangkat keras.",
    "steps": [
      {
        "step": 1,
        "title": "Periksa Status Volume Media Fisik",
        "description": "Tekan tombol Volume Naik fisik pada ponsel Anda. Pastikan slider volume media berada di atas 50% dan tidak dalam mode hening (Silent / Do Not Disturb).",
        "keywords": [
          "Volume Naik",
          "Slider Media",
          "Silent Mode"
        ]
      },
      {
        "step": 2,
        "title": "Periksa Koneksi Perangkat Audio Bluetooth",
        "description": "Jika Anda menggunakan earphone atau speaker nirkabel, pastikan codec latency rendah (AAC/aptX) aktif untuk mencegah latensi audio Bluetooth.",
        "keywords": [
          "Earphone Bluetooth",
          "Low Latency",
          "Codec AAC"
        ]
      },
      {
        "step": 3,
        "title": "Mulai Ulang Pemutar Video",
        "description": "Geser mundur video 5 detik dengan mengetuk dua kali layar sebelah kiri untuk menyelaraskan kembali decoder audio dan video.",
        "keywords": [
          "Geser Mundur 5 Detik",
          "Decoder Audio"
        ]
      }
    ],
    "notes": "Video pembuka intro KuroTube menggunakan audio stereo berdefinisi tinggi yang terintegrasi langsung dengan kartu suara perangkat."
  },
  {
    "id": "art-teknis-3",
    "category": "Bantuan Teknis",
    "title": "Tata Cara Membersihkan Cache Aplikasi dan Memperbarui Versi KuroTube",
    "summary": "Membersihkan berkas sementara (cache) secara berkala menjaga kinerja aplikasi KuroTube tetap ringan, responsif, dan mencegah terjadinya error antarmuka.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Pengaturan KuroTube",
        "description": "Masuk ke Pengaturan melalui bilah navigasi samping aplikasi.",
        "keywords": [
          "Pengaturan",
          "Cache Aplikasi"
        ]
      },
      {
        "step": 2,
        "title": "Pilih Opsi Bersihkan Cache",
        "description": "Gulir ke bagian Penyimpanan & Data, lalu tekan tombol Bersihkan Cache Aplikasi. Berkas thumbnail dan data sementara akan dihapus tanpa menghapus video unduhan offline Anda.",
        "keywords": [
          "Bersihkan Cache",
          "Penyimpanan & Data",
          "Berkas Sementara"
        ]
      },
      {
        "step": 3,
        "title": "Periksa Pembaruan Versi Terbaru",
        "description": "Pada bagian Tentang KuroTube, ketuk Periksa Pembaruan untuk memastikan Anda telah menikmati patch perbaikan terbaru dan stabilitas 60FPS.",
        "keywords": [
          "Tentang KuroTube",
          "Periksa Pembaruan",
          "Stabilitas 60FPS"
        ]
      }
    ],
    "notes": "Membersihkan cache tidak akan menghapus akun atau daftar tonton nanti Anda."
  },
  {
    "id": "art-teknis-4",
    "category": "Bantuan Teknis",
    "title": "Mengatasi Layar Video Gelap/Hitam Sementara Audio Masih Terdengar",
    "summary": "Kondisi layar hitam tetapi suara tetap berjalan biasanya disebabkan kegagalan inisialisasi decoder video perangkat keras atau peralihan jendela PiP.",
    "steps": [
      {
        "step": 1,
        "title": "Ganti Resolusi Video Satu Tingkat untuk Memicu Reset Decoder",
        "description": "Ketuk ikon Roda Gigi > Kualitas Video dan pilih resolusi berbeda (misal dari 1080p ke 720p) lalu kembalikan lagi.",
        "keywords": [
          "Layar Hitam",
          "Reset Decoder"
        ]
      },
      {
        "step": 2,
        "title": "Perbarui Android System WebView dan Restart Aplikasi",
        "description": "Pastikan Android System WebView di perangkat Anda mutakhir, lalu tutup paksa KuroTube dari Recent Apps dan buka ulang.",
        "keywords": [
          "System WebView",
          "Restart Aplikasi"
        ]
      }
    ]
  },
  {
    "id": "art-teknis-5",
    "category": "Bantuan Teknis",
    "title": "Penanganan Aplikasi Tiba-Tiba Menutup Sendiri (Force Close / Crash)",
    "summary": "Atasi aplikasi keluar mendadak dengan memastikan kecukupan RAM bebas dan membersihkan cache komponen WebView yang korup.",
    "steps": [
      {
        "step": 1,
        "title": "Tutup Aplikasi Latar Belakang yang Berat",
        "description": "Sisakan ruang RAM bebas dan memori internal minimal 1 GB sebelum memutar video 4K 60FPS.",
        "keywords": [
          "Force Close",
          "Memori RAM"
        ]
      },
      {
        "step": 2,
        "title": "Hapus Cache Aplikasi dari Pengaturan Android",
        "description": "Buka Pengaturan Perangkat > Aplikasi > KuroTube > Penyimpanan > Hapus Cache (jangan tekan Hapus Data jika masih ada unduhan offline).",
        "keywords": [
          "Hapus Cache Android",
          "Stabilitas"
        ]
      }
    ]
  },
  {
    "id": "art-teknis-6",
    "category": "Bantuan Teknis",
    "title": "Mengatasi Masalah Layar Penuh Tidak Otomatis Berputar ke Landscape",
    "summary": "Jika menekan tombol layar penuh atau memiringkan ponsel tidak mengubah orientasi video, periksa kunci rotasi sistem Android.",
    "steps": [
      {
        "step": 1,
        "title": "Periksa Sakelar Rotasi Otomatis di Panel Cepat Android",
        "description": "Usap bilah status ponsel ke bawah dan pastikan tombol Rotasi Otomatis (Auto-Rotate) aktif.",
        "keywords": [
          "Auto-Rotate",
          "Layar Penuh"
        ]
      },
      {
        "step": 2,
        "title": "Ketuk Ikon Kotak Layar Penuh Secara Manual",
        "description": "Tekan ikon persegi empat sudut di pojok kanan bawah pemutar untuk memaksa orientasi landscape penuh tanpa mengandalkan sensor giroskop.",
        "keywords": [
          "Orientasi Landscape",
          "Sensor Giroskop"
        ]
      }
    ]
  },
  {
    "id": "art-teknis-7",
    "category": "Bantuan Teknis",
    "title": "Sinkronisasi Tombol Volume Fisik Ponsel dengan Slider Pemutar KuroTube",
    "summary": "KuroTube mengintegrasikan kontrol AudioManager perangkat keras agar menekan tombol volume samping ponsel langsung menyinkronkan slider pemutar.",
    "steps": [
      {
        "step": 1,
        "title": "Pastikan Aliran Audio Berada di Volume Media",
        "description": "Saat berada di dalam pemutar KuroTube, menekan tombol Volume Naik/Turun otomatis mengatur saluran STREAM_MUSIC.",
        "keywords": [
          "Volume Fisik",
          "STREAM_MUSIC"
        ]
      },
      {
        "step": 2,
        "title": "Periksa Mode Jangan Ganggu atau Batas Volume Aman",
        "description": "Jika volume tidak mau naik melewati 70%, periksa dialog Batas Volume Aman Headphone dari sistem Android.",
        "keywords": [
          "Batas Volume",
          "Sinkronisasi"
        ]
      }
    ]
  },
  {
    "id": "art-teknis-8",
    "category": "Bantuan Teknis",
    "title": "Menangani Video Intro Pembuka Aplikasi yang Terhenti atau Lambat",
    "summary": "Animasi intro pembuka KuropeningH/KuropeningV menyesuaikan orientasi layar secara otomatis dengan batas pengaman 7,5 detik.",
    "steps": [
      {
        "step": 1,
        "title": "Tunggu Transisi Otomatis ke Halaman Utama",
        "description": "Jika perangkat mengalami beban CPU tinggi saat startup, aplikasi otomatis melewati intro setelah beberapa detik menuju Beranda.",
        "keywords": [
          "Intro Aplikasi",
          "Transisi Beranda"
        ]
      },
      {
        "step": 2,
        "title": "Pastikan Orientasi Tetap Stabil Selama 3 Detik Awal",
        "description": "Hindari memutar ponsel berulang kali saat video intro baru saja dimainkan agar pemutar native tidak memuat ulang aset video.",
        "keywords": [
          "Orientasi Awal",
          "MediaPlayer"
        ]
      }
    ]
  },
  {
    "id": "art-teknis-9",
    "category": "Bantuan Teknis",
    "title": "Mengatasi Proses Unggahan Video Terhenti di Persentase Tertentu",
    "summary": "Lanjutkan kembali unggahan file video besar yang terputus akibat pergantian jaringan atau ponsel masuk mode tidur.",
    "steps": [
      {
        "step": 1,
        "title": "Nonaktifkan Pengoptimalan Baterai Sementara Selama Upload",
        "description": "Jaga layar tetap menyala atau kecualikan KuroTube dari pembatasan latar belakang saat mengunggah file berukuran di atas 1 GB.",
        "keywords": [
          "Upload Terhenti",
          "Baterai"
        ]
      },
      {
        "step": 2,
        "title": "Lanjutkan dari Menu Draf Studio Kreator",
        "description": "Pilih ulang berkas video yang sama di Studio; unggahan otomatis melanjutkan dari potongan segmen terakhir jika didukung.",
        "keywords": [
          "Resume Upload",
          "Draf Studio"
        ]
      }
    ]
  },
  {
    "id": "art-teknis-10",
    "category": "Bantuan Teknis",
    "title": "Solusi Gambar Thumbnail dan Avatar Saluran Gagal Dimuat di Beranda",
    "summary": "Atasi gambar abu-abu atau ikon foto rusak dengan memeriksa koneksi DNS dan penyegaran cache gambar.",
    "steps": [
      {
        "step": 1,
        "title": "Periksa Apakah DNS Pribadi atau Ad-Blocker Memblokir Aset",
        "description": "Beberapa filter DNS ketat dapat menghalangi pemuatan aset gambar eksternal. Coba matikan sementara DNS kustom.",
        "keywords": [
          "Thumbnail Gagal",
          "DNS Pribadi"
        ]
      },
      {
        "step": 2,
        "title": "Tarik Layar Beranda ke Bawah untuk Memuat Ulang",
        "description": "Lakukan pull-to-refresh atau bersihkan cache gambar di Pengaturan > Penyimpanan & Data.",
        "keywords": [
          "Pull to Refresh",
          "Cache Gambar"
        ]
      }
    ]
  },
  {
    "id": "art-teknis-11",
    "category": "Bantuan Teknis",
    "title": "Mengurangi Konsumsi Baterai Berlebih saat Menonton Anime 60FPS",
    "summary": "Streaming 60FPS dan 4K memerlukan kerja GPU tinggi; ikuti tips berikut agar baterai tetap awet saat menonton lama.",
    "steps": [
      {
        "step": 1,
        "title": "Gunakan Resolusi 720p atau 1080p Standar saat Baterai di Bawah 25%",
        "description": "Menurunkan resolusi dari 4K ke 1080p atau 720p memangkas konsumsi daya decoding secara signifikan.",
        "keywords": [
          "Hemat Baterai",
          "60FPS"
        ]
      },
      {
        "step": 2,
        "title": "Aktifkan Tema Gelap OLED dan Turunkan Kecerahan",
        "description": "Tema gelap #00040C mematikan piksel hitam pada layar OLED dan menjaga suhu ponsel tetap sejuk.",
        "keywords": [
          "Layar OLED",
          "Suhu Ponsel"
        ]
      }
    ]
  },
  {
    "id": "art-teknis-12",
    "category": "Bantuan Teknis",
    "title": "Mengatasi Ponsel Terasa Panas (Overheating) saat Live atau Streaming 4K",
    "summary": "Cegah throttling performa dan patah-patah video akibat suhu perangkat meningkat selama sesi menonton panjang.",
    "steps": [
      {
        "step": 1,
        "title": "Lepaskan Casing Tebal dan Hindari Menonton Sambil Mengisi Daya Cepat",
        "description": "Fast charging bersamaan dengan streaming 60FPS meningkatkan panas baterai secara drastis.",
        "keywords": [
          "Overheating",
          "Thermal Throttling"
        ]
      },
      {
        "step": 2,
        "title": "Matikan Mode Ambient dan Turunkan Resolusi ke 720p60",
        "description": "Beri jeda perangkat selama 5 menit atau kurangi beban grafis dengan menonaktifkan efek visual ekstra.",
        "keywords": [
          "Kurangi Beban GPU",
          "720p60"
        ]
      }
    ]
  },
  {
    "id": "art-teknis-13",
    "category": "Bantuan Teknis",
    "title": "Mengatasi Keterlambatan Suara (Audio Delay) pada TWS / Earphone Bluetooth",
    "summary": "Jika suara tertinggal sepersekian detik saat memakai headset nirkabel, aktifkan mode latensi rendah perangkat audio Anda.",
    "steps": [
      {
        "step": 1,
        "title": "Aktifkan Mode Gaming / Low Latency di Aplikasi TWS Anda",
        "description": "Sebagian besar TWS modern memiliki opsi Game Mode untuk memangkas delay audio Bluetooth dari 250ms ke di bawah 60ms.",
        "keywords": [
          "TWS Bluetooth",
          "Game Mode"
        ]
      },
      {
        "step": 2,
        "title": "Ganti Codec Audio di Opsi Pengembang Android jika Perlu",
        "description": "Pastikan perangkat memakai codec AAC atau aptX Adaptive dan hindari interferensi Bluetooth di area padat sinyal 2.4GHz.",
        "keywords": [
          "Codec AAC",
          "aptX"
        ]
      }
    ]
  },
  {
    "id": "art-teknis-14",
    "category": "Bantuan Teknis",
    "title": "Penyesuaian Tampilan Layar Berponi (Notch / Punch-Hole) & Edge-to-Edge",
    "summary": "KuroTube mendukung penuh tampilan Edge-to-Edge Android sehingga status bar dan bilah navigasi berpadu rapi tanpa menutupi tombol.",
    "steps": [
      {
        "step": 1,
        "title": "Gunakan Rasio Asli 16:9 Jika Notch Menutupi Takarir",
        "description": "Cubit ke dalam pada mode layar penuh untuk mengembalikan video ke bingkai aman jauh dari lubang kamera depan.",
        "keywords": [
          "Notch",
          "Edge-to-Edge"
        ]
      },
      {
        "step": 2,
        "title": "Periksa Pengaturan Tampilan Layar Penuh Aplikasi di Android",
        "description": "Di Pengaturan Android > Tampilan > Aplikasi Layar Penuh, pastikan KuroTube disetel Otomatis.",
        "keywords": [
          "Punch-Hole",
          "Bilah Status"
        ]
      }
    ]
  },
  {
    "id": "art-teknis-15",
    "category": "Bantuan Teknis",
    "title": "Menggunakan KuroTube dalam Mode Layar Terpisah (Split Screen / Multi-Window)",
    "summary": "Tonton episode anime di separuh layar atas sambil mencatat atau membalas pesan di separuh layar bawah Android.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Layar Recent Apps dan Ketuk Ikon Aplikasi KuroTube",
        "description": "Tekan ikon logo KuroTube di atas kartu pratinjau aplikasi pada menu Recent Apps Android.",
        "keywords": [
          "Split Screen",
          "Multi-Window"
        ]
      },
      {
        "step": 2,
        "title": "Pilih Layar Terpisah dan Pilih Aplikasi Kedua",
        "description": "Antarmuka KuroTube otomatis menyesuaikan ukuran kontainer sempit dengan tata letak responsif.",
        "keywords": [
          "Tata Letak Responsif",
          "Multitasking"
        ]
      }
    ]
  },
  {
    "id": "art-teknis-16",
    "category": "Bantuan Teknis",
    "title": "Mengatasi Keyboard Virtual Menutupi Kolom Ketik Komentar atau Danmaku",
    "summary": "Jika papan ketik menutup kolom input saat hendak mengirim komentar, lakukan penyesuaian scroll atau rotasi sementara.",
    "steps": [
      {
        "step": 1,
        "title": "Gulir Halaman Komentar Sedikit ke Atas Sebelum Mengetik",
        "description": "Ketuk kotak komentar agar sistem otomatis menggulir kolom input ke area aman di atas keyboard.",
        "keywords": [
          "Keyboard Virtual",
          "Kolom Komentar"
        ]
      },
      {
        "step": 2,
        "title": "Gunakan Mode Potret untuk Menulis Komentar Panjang",
        "description": "Putar ponsel ke posisi vertikal saat menulis balasan panjang agar area baca di atas keyboard lebih lega.",
        "keywords": [
          "Mode Potret",
          "Mengetik"
        ]
      }
    ]
  },
  {
    "id": "art-teknis-17",
    "category": "Bantuan Teknis",
    "title": "Memecahkan Masalah Video Muncul Pesan Error Pemutar atau Format Tidak Didukung",
    "summary": "Atasi gangguan pemutaran akibat sesi token media kedaluwarsa atau pemutusan koneksi mendadak.",
    "steps": [
      {
        "step": 1,
        "title": "Ketuk Tombol Coba Lagi pada Overlay Error Pemutar",
        "description": "Tekan Muat Ulang di tengah layar pemutar untuk meminta URL stream baru yang aktif.",
        "keywords": [
          "Error Pemutar",
          "Muat Ulang"
        ]
      },
      {
        "step": 2,
        "title": "Periksa Jam & Tanggal Sistem Android Anda",
        "description": "Jam perangkat yang tidak sinkron (terlambat/terlalu cepat) dapat menyebabkan validasi sertifikat HTTPS streaming ditolak.",
        "keywords": [
          "Tanggal Otomatis",
          "Sertifikat HTTPS"
        ]
      }
    ]
  },
  {
    "id": "art-teknis-18",
    "category": "Bantuan Teknis",
    "title": "Mengatasi Notifikasi Push Unggahan Baru Terlambat Masuk ke Ponsel",
    "summary": "Pastikan sistem penghemat daya baterai Android tidak menidurkan layanan latar belakang penerima notifikasi KuroTube.",
    "steps": [
      {
        "step": 1,
        "title": "Atur Penggunaan Baterai KuroTube ke Tidak Dibatasi",
        "description": "Buka Pengaturan Perangkat > Aplikasi > KuroTube > Baterai lalu pilih Tidak Dibatasi (Unrestricted).",
        "keywords": [
          "Notifikasi Terlambat",
          "Baterai Tidak Dibatasi"
        ]
      },
      {
        "step": 2,
        "title": "Aktifkan Sinkronisasi Latar Belakang Sistem",
        "description": "Pastikan Penghemat Data (Data Saver) sistem tidak memblokir data latar belakang bagi KuroTube.",
        "keywords": [
          "Data Latar Belakang",
          "Push Notification"
        ]
      }
    ]
  },
  {
    "id": "art-teknis-19",
    "category": "Bantuan Teknis",
    "title": "Memeriksa Kompatibilitas VPN, Proxy, dan DNS Pribadi saat Streaming",
    "summary": "Pemakaian server VPN jauh dapat menurunkan kecepatan transfer video 60FPS atau memicu verifikasi keamanan tambahan.",
    "steps": [
      {
        "step": 1,
        "title": "Matikan VPN Sementara Saat Mengalami Buffering Parah",
        "description": "Hubungkan langsung ke jaringan ISP lokal Anda untuk memanfaatkan server CDN terdekat berlatensi rendah.",
        "keywords": [
          "VPN",
          "Server CDN Terdekat"
        ]
      },
      {
        "step": 2,
        "title": "Gunakan Split Tunneling Jika Tetap Memerlukan VPN",
        "description": "Kecualikan aplikasi KuroTube di pengaturan Split Tunneling VPN Anda agar streaming tetap berkecepatan penuh.",
        "keywords": [
          "Split Tunneling",
          "Kecepatan Penuh"
        ]
      }
    ]
  },
  {
    "id": "art-teknis-20",
    "category": "Bantuan Teknis",
    "title": "Mengatasi Glitch Grafis atau Patah-Patah UI di Perangkat GPU Lawas",
    "summary": "Optimalkan kelancaran animasi gulir antarmuka pada ponsel dengan spesifikasi menengah ke bawah.",
    "steps": [
      {
        "step": 1,
        "title": "Matikan Animasi Maskot dan Kurangi Efek Transisi",
        "description": "Buka Pengaturan > Tampilan & Aplikasi dan matikan Animasi Maskot Tako untuk meringankan beban rendering.",
        "keywords": [
          "Glitch Grafis",
          "GPU Lawas"
        ]
      },
      {
        "step": 2,
        "title": "Perbarui Android System WebView dari Play Store",
        "description": "Pembaruan komponen WebView menghadirkan perbaikan akselerasi perangkat keras Chromium terbaru.",
        "keywords": [
          "Update WebView",
          "Akselerasi Hardware"
        ]
      }
    ]
  },
  {
    "id": "art-teknis-21",
    "category": "Bantuan Teknis",
    "title": "Memulihkan Aplikasi jika Muncul Layar Kosong saat Membuka Halaman",
    "summary": "Gunakan tombol Muat Ulang Bawaan atau pemulihan Error Boundary saat sebuah modul halaman gagal termuat.",
    "steps": [
      {
        "step": 1,
        "title": "Ketuk Tombol Muat Ulang pada Banner Pemulihan",
        "description": "Setiap halaman dilengkapi pelindung ErrorBoundary yang menyediakan tombol Coba Lagi atau Kembali ke Beranda.",
        "keywords": [
          "Layar Kosong",
          "ErrorBoundary"
        ]
      },
      {
        "step": 2,
        "title": "Tutup Aplikasi dari Recent Apps dan Luncurkan Ulang",
        "description": "Menutup paksa aplikasi memuat ulang proses renderer WebView yang baru dan bersih.",
        "keywords": [
          "Renderer Baru",
          "Recent Apps"
        ]
      }
    ]
  },
  {
    "id": "art-teknis-22",
    "category": "Bantuan Teknis",
    "title": "Syarat Minimum Sistem Operasi Android dan Spesifikasi Perangkat",
    "summary": "Pastikan ponsel atau tablet Anda memenuhi spesifikasi minimum agar fitur 60FPS, Voice Search, dan KuroShorts berjalan optimal.",
    "steps": [
      {
        "step": 1,
        "title": "Periksa Versi Android Minimal (Android 7.0 / API 24)",
        "description": "KuroTube mendukung perangkat mulai Android 7.0 Nougat ke atas, dengan performa optimal pada Android 10 hingga Android 16.",
        "keywords": [
          "Android 7.0",
          "API 24"
        ]
      },
      {
        "step": 2,
        "title": "Pastikan Spesifikasi RAM dan Ruang Kosong Memadai",
        "description": "Direkomendasikan RAM minimal 3 GB dan ruang penyimpanan bebas minimal 500 MB untuk cache dan unduhan.",
        "keywords": [
          "RAM 3 GB",
          "Spesifikasi Minimum"
        ]
      }
    ]
  },
  {
    "id": "art-teknis-23",
    "category": "Bantuan Teknis",
    "title": "Menangani Kendala Unggah Screenshot Laporan di Halaman Pusat Bantuan",
    "summary": "Jika lampiran screenshot ditolak saat mengirim formulir Hubungi Kami, periksa format berkas dan batas ukuran maksimal 5 MB.",
    "steps": [
      {
        "step": 1,
        "title": "Pastikan Format Gambar adalah PNG, JPG, atau WebP",
        "description": "Hindari melampirkan file RAW atau dokumen PDF pada kolom screenshot Pusat Bantuan.",
        "keywords": [
          "Lampiran Screenshot",
          "Maksimal 5MB"
        ]
      },
      {
        "step": 2,
        "title": "Kompres Gambar Bila Ukurannya Melebihi 5 MB",
        "description": "Tangkapan layar standar ponsel umumnya berukuran 300 KB – 2 MB; pangkas bagian yang relevan jika file terlalu besar.",
        "keywords": [
          "Kompres Gambar",
          "PNG JPG"
        ]
      }
    ]
  },
  {
    "id": "art-teknis-24",
    "category": "Bantuan Teknis",
    "title": "Menggunakan Tombol Kembali (Back) Android untuk Menutup Modal dan Laci",
    "summary": "Menekan tombol/gestur Kembali Android di halaman dalam secara bertahap menutup pemutar layar penuh, drawer, atau kembali ke beranda.",
    "steps": [
      {
        "step": 1,
        "title": "Tekan Kembali Sekali untuk Menutup Video Layar Penuh",
        "description": "Saat menonton dalam mode landscape penuh, gestur kembali keluar ke tampilan pemutar standar.",
        "keywords": [
          "Tombol Back",
          "Navigasi Gestur"
        ]
      },
      {
        "step": 2,
        "title": "Tekan Kembali Kembali ke Halaman Sebelumnya",
        "description": "Riwayat navigasi HashRouter terintegrasi penuh dengan tombol Back sistem Android.",
        "keywords": [
          "HashRouter",
          "Back Navigation"
        ]
      }
    ]
  },
  {
    "id": "art-teknis-25",
    "category": "Bantuan Teknis",
    "title": "Menyertakan Informasi Diagnostik Lengkap Saat Menghubungi Dukungan",
    "summary": "Bantu teknisi KuroTeam menyelesaikan bug lebih cepat dengan menyertakan versi aplikasi, model ponsel, dan langkah kejadian di laporan Anda.",
    "steps": [
      {
        "step": 1,
        "title": "Catat Versi Aplikasi di Pengaturan > Tentang",
        "description": "Lihat nomor versi KuroTube (misalnya v1.1.8+Stable.202611292200) serta model perangkat Android yang Anda gunakan.",
        "keywords": [
          "Info Diagnostik",
          "Versi Aplikasi"
        ]
      },
      {
        "step": 2,
        "title": "Kirimkan Rincian di Formulir Hubungi Kami",
        "description": "Jelaskan langkah sebelum error terjadi, pesan error yang muncul, serta lampirkan screenshot jika tersedia.",
        "keywords": [
          "Hubungi Kami",
          "Laporan Bug"
        ]
      }
    ]
  },
  {
    "id": "art-teknis-26",
    "category": "Bantuan Teknis",
    "title": "Memulihkan Database Penyimpanan Lokal (IndexedDB) Jika Terjadi Korup",
    "summary": "Apabila data riwayat lokal atau sesi guest tidak dapat disimpan karena korup, lakukan inisialisasi ulang database lokal secara aman.",
    "steps": [
      {
        "step": 1,
        "title": "Sinkronkan atau Catat Item Penting Terlebih Dahulu",
        "description": "Jika sudah login akun resmi, data cloud Anda tetap aman di server.",
        "keywords": [
          "IndexedDB Korup",
          "Reset Lokal"
        ]
      },
      {
        "step": 2,
        "title": "Jalankan Pembersihan Cache & Data Sesi di Pengaturan",
        "description": "Buka Pengaturan > Penyimpanan & Data lalu pilih Reset Cache Lokal dan mulai ulang aplikasi.",
        "keywords": [
          "Reset Database",
          "Mulai Ulang"
        ]
      }
    ]
  }
];
