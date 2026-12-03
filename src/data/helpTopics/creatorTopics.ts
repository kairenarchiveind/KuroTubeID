import type { HelpTopic } from '../helpTopics';

export const creatorTopics: HelpTopic[] = [
  {
    "id": "art-upload-1",
    "category": "Studio Kreator",
    "title": "Format dan Standar Spesifikasi File Video yang Didukung KuroTube Studio",
    "summary": "KuroCreator Studio mendukung berbagai format file video modern dengan efisiensi kompresi tinggi untuk menyajikan kualitas visual terbaik bagi komunitas.",
    "steps": [
      {
        "step": 1,
        "title": "Pastikan Format Kontainer Sesuai",
        "description": "Sistem mendukung kontainer file MP4, WebM, dan MKV. Sangat disarankan menggunakan codec video H.264, H.265 (HEVC), atau AV1 untuk efisiensi streaming maksimal.",
        "keywords": [
          "MP4",
          "WebM",
          "MKV",
          "Codec AV1",
          "H.264"
        ]
      },
      {
        "step": 2,
        "title": "Periksa Rasio Aspek dan Resolusi",
        "description": "Gunakan rasio aspek 16:9 (horizontal) untuk video standar dengan resolusi minimal 1280x720 (720p) hingga 3840x2160 (4K).",
        "keywords": [
          "Rasio 16:9",
          "Resolusi 1080p",
          "Resolusi 4K"
        ]
      },
      {
        "step": 3,
        "title": "Sesuaikan Pengaturan Frame Rate dan Audio",
        "description": "KuroTube mendukung frame rate hingga 60 FPS konstan. Untuk trek suara, gunakan codec AAC Stereo atau Opus dengan bitrate minimal 192 kbps.",
        "keywords": [
          "60 FPS Konstan",
          "AAC Stereo",
          "Opus 192 kbps"
        ]
      }
    ],
    "notes": "Ukuran maksimal per berkas video yang dapat diunggah melalui KuroCreator Studio adalah 10 GB per video.",
    "popular": true
  },
  {
    "id": "art-upload-2",
    "category": "Studio Kreator",
    "title": "Panduan Memproduksi dan Mengunggah Video Pendek KuroShorts Vertikal",
    "summary": "KuroShorts adalah sarana ampuh bagi kreator untuk membagikan cuplikan sakuga anime, kompilasi meme, atau klip musik berdurasi hingga 60 detik dalam format vertikal.",
    "steps": [
      {
        "step": 1,
        "title": "Siapkan Video Format Vertikal",
        "description": "Pastikan video Anda memiliki rasio aspek vertikal 9:16 (resolusi 1080x1920) dengan durasi tidak melebihi 60 detik.",
        "keywords": [
          "Format Vertikal 9:16",
          "1080x1920",
          "Durasi 60 Detik"
        ]
      },
      {
        "step": 2,
        "title": "Unggah Melalui Menu Buat Shorts",
        "description": "Ketuk tombol Tambah (+) di bilah navigasi utama, lalu pilih opsi Buat KuroShorts.",
        "keywords": [
          "Tombol Tambah (+)",
          "KuroShorts"
        ]
      },
      {
        "step": 3,
        "title": "Sematkan Tagar Relevan",
        "description": "Cantumkan tagar #KuroShorts dan kategori anime pada deskripsi agar video Anda direkomendasikan pada umpan Shorts penonton.",
        "keywords": [
          "#KuroShorts",
          "Umpan Shorts",
          "Kategori Anime"
        ]
      }
    ],
    "notes": "KuroShorts secara otomatis mendukung pemutaran putar berulang (looping) dengan sinkronisasi musik tanpa jeda."
  },
  {
    "id": "art-upload-3",
    "category": "Studio Kreator",
    "title": "Panduan Pembuatan dan Pemasangan Thumbnail Anime yang Menarik",
    "summary": "Gambar keluku (thumbnail) adalah elemen pertama yang dilihat calon penonton di beranda. Thumbnail berkualitas tinggi terbukti meningkatkan rasio klik-tayang (CTR) video Anda.",
    "steps": [
      {
        "step": 1,
        "title": "Persiapkan Berkas Gambar Berkualitas Tinggi",
        "description": "Buat gambar berdimensi 1280x720 piksel (rasio 16:9) dengan ukuran berkas di bawah 5 MB berformat PNG atau WebP.",
        "keywords": [
          "1280x720",
          "Rasio 16:9",
          "Format PNG"
        ]
      },
      {
        "step": 2,
        "title": "Unggah Gambar pada Formulir Studio",
        "description": "Pada langkah detail unggah video, ketuk area Unggah Thumbnail Kustom dan pilih gambar dari penyimpanan perangkat.",
        "keywords": [
          "Thumbnail Kustom",
          "Formulir Studio"
        ]
      }
    ],
    "notes": "Hindari penggunaan gambar beresolusi rendah atau teks yang terlalu kecil agar tetap terbaca jelas di layar smartphone."
  },
  {
    "id": "art-upload-4",
    "category": "Studio Kreator",
    "title": "Strategi Optimasi Judul, Tag Kategori, dan Deskripsi Video Anime",
    "summary": "Pemanfaatan kata kunci anime yang tepat pada judul dan tag membantu algoritma KuroTube merekomendasikan karya Anda kepada audiens yang paling tepat.",
    "steps": [
      {
        "step": 1,
        "title": "Tentukan Judul yang Informatif",
        "description": "Sertakan judul anime, nomor episode atau tema video, serta label kualitas visual seperti [60FPS] atau [Anime MV].",
        "keywords": [
          "Judul Informatif",
          "[60FPS]",
          "[Anime MV]"
        ]
      },
      {
        "step": 2,
        "title": "Pilih Kategori yang Relevan",
        "description": "Pilih kategori utama yang tepat (Musik, Anime MV, Gaming, Tutorial, atau Eksplorasi) pada menu tarik-turun kategori.",
        "keywords": [
          "Kategori Utama",
          "Anime MV",
          "Musik"
        ]
      }
    ],
    "notes": "Gunakan deskripsi untuk mencantumkan tautan media sosial kreator, kredit musik latar, dan stempel waktu (timestamps)."
  },
  {
    "id": "art-upload-5",
    "category": "Studio Kreator",
    "title": "Ketentuan Hak Cipta Anime, Lisensi Musik Latar, dan Sistem ContentID",
    "summary": "KuroTube menjunjung tinggi perlindungan hak kekayaan intelektual bagi pemegang lisensi studio anime dan komposer musik di seluruh dunia.",
    "steps": [
      {
        "step": 1,
        "title": "Pahami Kebijakan Penggunaan Wajar (Fair Use)",
        "description": "Karya AMV (Anime Music Video), ulasan, dan analisis visual diperbolehkan sejauh mengandung unsur transformasi kreatif dan tidak mengunggah ulang episode anime utuh tanpa izin.",
        "keywords": [
          "Fair Use",
          "Transformasi Kreatif",
          "Hak Cipta"
        ]
      },
      {
        "step": 2,
        "title": "Pemeriksaan Otomatis ContentID",
        "description": "Saat video diunggah, sistem pemindaian ContentID KuroTube akan mencocokkan audio dengan basis data lisensi. Jika terdeteksi musik berlisensi resmi, klaim hak cipta otomatis akan dibagikan dengan pemilik hak.",
        "keywords": [
          "ContentID",
          "Klaim Hak Cipta",
          "Lisensi Musik"
        ]
      }
    ],
    "notes": "Klaim hak cipta ContentID tidak akan membatasi pemutaran video Anda, kecuali pemilik hak cipta mengajukan permintaan penghapusan khusus."
  },
  {
    "id": "art-upload-6",
    "category": "Studio Kreator",
    "title": "Menjadwalkan Tanggal dan Jam Publikasi Video Secara Otomatis",
    "summary": "Unggah beberapa video sekaligus di akhir pekan lalu atur jadwal rilis otomatis agar saluran Anda konsisten tayang setiap hari.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Langkah Visibilitas saat Mengunggah",
        "description": "Pada formulir Studio Unggah Video, masuk ke tahap akhir Visibilitas.",
        "keywords": [
          "Jadwal Publikasi",
          "Visibilitas"
        ]
      },
      {
        "step": 2,
        "title": "Tentukan Tanggal, Jam, dan Zona Waktu",
        "description": "Pilih opsi Jadwalkan, tentukan tanggal serta jam tayang terbaik audiens Anda, lalu tekan Simpan Jadwal.",
        "keywords": [
          "Tayang Otomatis",
          "Kalender Studio"
        ]
      }
    ]
  },
  {
    "id": "art-upload-7",
    "category": "Studio Kreator",
    "title": "Menyiapkan Tayangan Perdana (Premiere) untuk Rilis MV atau Episode Spesial",
    "summary": "Premiere menyatukan peluncuran video baru dengan live chat dan hitung mundur sinematik layaknya pemutaran bioskop bersama komunitas.",
    "steps": [
      {
        "step": 1,
        "title": "Jadwalkan Video dan Centang Setel sebagai Premiere",
        "description": "Di menu Visibilitas unggahan, pilih Jadwalkan lalu centang kotak Setel sebagai Premiere.",
        "keywords": [
          "Set Premiere",
          "Hitung Mundur"
        ]
      },
      {
        "step": 2,
        "title": "Pilih Tema Hitung Mundur dan Bagikan Tautan",
        "description": "Pilih tema visual hitung mundur 2 menit lalu bagikan tautan halaman tonton sebelum acara dimulai.",
        "keywords": [
          "Tema Hitung Mundur",
          "Halaman Tonton"
        ]
      }
    ]
  },
  {
    "id": "art-upload-8",
    "category": "Studio Kreator",
    "title": "Mengunggah Berkas Takarir Multi-Bahasa Format SRT, VTT, atau ASS",
    "summary": "Dukung audiens internasional dengan menambahkan beberapa berkas subtitle yang telah diterjemahkan ke berbagai bahasa.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Menu Subtitle di Detail Video Studio",
        "description": "Masuk ke Studio Kreator > Konten, pilih video yang diinginkan, lalu ketuk tab Subtitle.",
        "keywords": [
          "Upload SRT",
          "Subtitle ASS",
          "VTT"
        ]
      },
      {
        "step": 2,
        "title": "Tambahkan Bahasa dan Unggah Berkas Teks",
        "description": "Ketuk Tambahkan Bahasa, pilih bahasa sasaran, lalu unggah file .srt atau .vtt yang sudah disinkronkan waktunya.",
        "keywords": [
          "Multi-Bahasa",
          "Sinkronisasi Waktu"
        ]
      }
    ]
  },
  {
    "id": "art-upload-9",
    "category": "Studio Kreator",
    "title": "Menambahkan Bab Video (Timestamps) di Deskripsi agar Mudah Dinavigasi",
    "summary": "Penambahan stempel waktu berurutan di deskripsi otomatis membagi bilah pemutar menjadi segmen bab yang rapi.",
    "steps": [
      {
        "step": 1,
        "title": "Tulis Daftar Waktu Mulai dari 00:00",
        "description": "Pada kotak deskripsi video di Studio, mulailah baris pertama daftar dengan 00:00 diikuti judul bab pembuka.",
        "keywords": [
          "00:00",
          "Video Chapters"
        ]
      },
      {
        "step": 2,
        "title": "Cantumkan Minimal Tiga Stempel Waktu Berurutan",
        "description": "Pastikan setiap bab berdurasi minimal 10 detik dan disusun secara berurutan menaik (misal 00:00, 01:25, 04:10).",
        "keywords": [
          "Urutan Bab",
          "Deskripsi Video"
        ]
      }
    ]
  },
  {
    "id": "art-upload-10",
    "category": "Studio Kreator",
    "title": "Mengonfigurasi Layar Akhir (End Screen) untuk Rekomendasi Video Berikutnya",
    "summary": "Manfaatkan 5 hingga 20 detik terakhir video untuk menampilkan tombol Subscribe serta tautan ke playlist atau video Anda yang lain.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Editor Layar Akhir di Studio",
        "description": "Pilih video berdurasi minimal 25 detik di Studio Kreator lalu masuk ke menu Editor > Layar Akhir.",
        "keywords": [
          "End Screen",
          "Layar Akhir"
        ]
      },
      {
        "step": 2,
        "title": "Tambahkan Elemen Video, Playlist, atau Tombol Subscribe",
        "description": "Pilih tata letak template yang tersedia, atur posisi kotak kartu, lalu tekan Simpan.",
        "keywords": [
          "Elemen Subscribe",
          "Template Kartu"
        ]
      }
    ]
  },
  {
    "id": "art-upload-11",
    "category": "Studio Kreator",
    "title": "Mengatur Video Unggulan Saluran (Channel Trailer) untuk Pengunjung Baru",
    "summary": "Tampilkan video perkenalan atau karya terbaik Anda secara otomatis di bagian paling atas halaman kanal.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Menu Penyesuaian Saluran di Studio",
        "description": "Masuk ke Studio Kreator > Penyesuaian > Tata Letak.",
        "keywords": [
          "Channel Trailer",
          "Tata Letak Saluran"
        ]
      },
      {
        "step": 2,
        "title": "Pilih Video Trailer dan Video Unggulan Pelanggan",
        "description": "Tetapkan satu video untuk pengunjung yang belum berlangganan dan satu video terbaru bagi pelanggan setia.",
        "keywords": [
          "Pengunjung Baru",
          "Pelanggan Setia"
        ]
      }
    ]
  },
  {
    "id": "art-upload-12",
    "category": "Studio Kreator",
    "title": "Mengelola Draf Unggahan Video yang Tertunda atau Belum Selesai",
    "summary": "Berkas video yang sedang diunggah atau metadata yang belum lengkap tersimpan otomatis sebagai Draf hingga Anda siap menerbitkannya.",
    "steps": [
      {
        "step": 1,
        "title": "Akses Filter Draf di Menu Konten",
        "description": "Buka Studio Kreator > Konten dan filter status visibilitas ke Draf.",
        "keywords": [
          "Draf Unggahan",
          "Status Konten"
        ]
      },
      {
        "step": 2,
        "title": "Lanjutkan Pengeditan atau Hapus Draf",
        "description": "Ketuk judul draf untuk melengkapi deskripsi, thumbnail, serta menentukan jadwal publikasi.",
        "keywords": [
          "Lengkapi Metadata",
          "Hapus Draf"
        ]
      }
    ]
  },
  {
    "id": "art-upload-13",
    "category": "Studio Kreator",
    "title": "Memperbarui Judul, Deskripsi, dan Thumbnail Setelah Video Dipublikasikan",
    "summary": "Lakukan optimasi atau uji coba pergantian thumbnail apabila rasio klik-tayang video terlihat masih bisa ditingkatkan.",
    "steps": [
      {
        "step": 1,
        "title": "Pilih Video dari Daftar Konten Studio",
        "description": "Buka Studio Kreator > Konten lalu ketuk ikon Edit (pensil) pada video target.",
        "keywords": [
          "Edit Video",
          "Optimasi CTR"
        ]
      },
      {
        "step": 2,
        "title": "Ubah Metadata dan Tekan Simpan",
        "description": "Ganti gambar thumbnail atau perbaiki judul, lalu tekan Simpan di sudut kanan atas. Perubahan berlaku tanpa mereset jumlah tayangan.",
        "keywords": [
          "Ubah Thumbnail",
          "Simpan Perubahan"
        ]
      }
    ]
  },
  {
    "id": "art-upload-14",
    "category": "Studio Kreator",
    "title": "Memotong Bagian Awal, Tengah, atau Akhir Video via Editor Studio",
    "summary": "Hapus bagian layar tunggu yang terlalu panjang atau segmen keliru pasca-live tanpa perlu menghapus dan mengunggah ulang video.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Alat Pangkas (Trim & Cut) di Studio",
        "description": "Masuk ke detail video di Studio Kreator lalu pilih menu Editor > Pangkas & Potong.",
        "keywords": [
          "Trim & Cut",
          "Editor Video"
        ]
      },
      {
        "step": 2,
        "title": "Tandai Rentang Waktu yang Dihapus dan Proses",
        "description": "Seret pegangan potong biru atau buat pemisahan segmen tengah, pratinjau hasilnya, lalu klik Simpan untuk pemrosesan ulang di server.",
        "keywords": [
          "Potong Tengah",
          "Proses Server"
        ]
      }
    ]
  },
  {
    "id": "art-upload-15",
    "category": "Studio Kreator",
    "title": "Menerapkan Pembatasan Usia Konten (18+) dan Penandaan Audiens",
    "summary": "Pastikan anime bertema dewasa, horor intens, atau adegan pertarungan berdarah ditandai secara tepat demi kepatuhan komunitas.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Bagian Audiens pada Detail Unggahan",
        "description": "Di formulir Studio unggah/edit video, gulir ke bagian Audiens & Pembatasan Usia.",
        "keywords": [
          "Pembatasan Usia",
          "Konten 18+"
        ]
      },
      {
        "step": 2,
        "title": "Pilih Opsi Khusus Penonton Dewasa",
        "description": "Aktifkan opsi Batasi video saya hanya untuk penonton berusia 18 tahun ke atas apabila diperlukan.",
        "keywords": [
          "Kepatuhan Komunitas",
          "Filter Usia"
        ]
      }
    ]
  },
  {
    "id": "art-upload-16",
    "category": "Studio Kreator",
    "title": "Menambahkan Label Pengungkapan Promosi Berbayar dan Sponsor",
    "summary": "Transparansi kepada penonton wajib dilakukan apabila video Anda mengandung ulasan produk berbayar, sponsor gim, atau endorsement.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Opsi Lanjutan di Detail Video",
        "description": "Masuk ke halaman Edit Video di Studio lalu ketuk Tampilkan Lebih Banyak.",
        "keywords": [
          "Promosi Berbayar",
          "Sponsor"
        ]
      },
      {
        "step": 2,
        "title": "Centang Video Mengandung Promosi Berbayar",
        "description": "Aktifkan kotak centang deklarasi agar label informasi singkat tampil di awal pemutaran video.",
        "keywords": [
          "Deklarasi Sponsor",
          "Transparansi"
        ]
      }
    ]
  },
  {
    "id": "art-upload-17",
    "category": "Studio Kreator",
    "title": "Memahami Dasbor Analitik Tayangan, Waktu Tonton, dan Pertumbuhan Pelanggan",
    "summary": "Pantau perkembangan saluran Anda secara real-time melalui grafik metrik utama di dasbor Studio Kreator.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Tab Analitik di Studio Kreator",
        "description": "Ketuk menu Analitik pada saluran Anda untuk melihat ringkasan performa 28 hari terakhir.",
        "keywords": [
          "Analitik Saluran",
          "Jam Tonton"
        ]
      },
      {
        "step": 2,
        "title": "Bandingkan Rentang Waktu 7, 28, atau 90 Hari",
        "description": "Gunakan pemilih periode di pojok kanan atas untuk mengevaluasi dampak setiap video terhadap lonjakan pelanggan.",
        "keywords": [
          "Metrik Utama",
          "Pertumbuhan Pelanggan"
        ]
      }
    ]
  },
  {
    "id": "art-upload-18",
    "category": "Studio Kreator",
    "title": "Membaca Grafik Retensi Penonton dan Titik Penurunan (Drop-off)",
    "summary": "Kurva retensi menunjukkan detik mana saja penonton paling sering melompat, menonton ulang, atau meninggalkan video Anda.",
    "steps": [
      {
        "step": 1,
        "title": "Pilih Video Spesifik di Menu Analitik",
        "description": "Buka Analitik > Konten lalu pilih salah satu video berdurasi panjang untuk membuka detail retensi.",
        "keywords": [
          "Grafik Retensi",
          "Drop-off"
        ]
      },
      {
        "step": 2,
        "title": "Identifikasi Puncak dan Lembah Grafik",
        "description": "Ketuk titik lonjakan (spike) untuk melihat adegan yang paling sering diputar ulang, serta perbaiki bagian yang menyebabkan banyak penonton keluar.",
        "keywords": [
          "Momen Puncak",
          "Evaluasi Konten"
        ]
      }
    ]
  },
  {
    "id": "art-upload-19",
    "category": "Studio Kreator",
    "title": "Menganalisis Demografi Audiens dan Jam Aktif Penonton Saluran",
    "summary": "Ketahui rentang usia, wilayah geografis, serta jam puncak ketika pelanggan Anda paling aktif membuka KuroTube.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Sub-tab Pemirsa (Audience) di Analitik",
        "description": "Di halaman Analitik Studio Kreator, geser tab teratas ke bagian Pemirsa.",
        "keywords": [
          "Demografi Audiens",
          "Jam Aktif"
        ]
      },
      {
        "step": 2,
        "title": "Tinjau Peta Panas Waktu Aktif Penonton",
        "description": "Lihat bar ungu gelap pada grafik Kapan Penonton Anda Membuka KuroTube untuk menentukan jadwal upload terbaik.",
        "keywords": [
          "Peta Panas",
          "Jadwal Upload Optimal"
        ]
      }
    ]
  },
  {
    "id": "art-upload-20",
    "category": "Studio Kreator",
    "title": "Mengekspor Laporan Analitik Saluran dalam Format CSV dan Lembar Kerja",
    "summary": "Unduh data tabel performa video secara menyeluruh untuk keperluan presentasi kepada sponsor atau arsip tim produksi.",
    "steps": [
      {
        "step": 1,
        "title": "Masuk ke Mode Lanjutan Analitik Studio",
        "description": "Buka Analitik di Studio Kreator dan pilih tombol Lihat Lebih Banyak / Mode Lanjutan.",
        "keywords": [
          "Ekspor CSV",
          "Laporan Sponsor"
        ]
      },
      {
        "step": 2,
        "title": "Ketuk Ikon Ekspor di Pojok Kanan Atas",
        "description": "Pilih format CSV (.csv) untuk mengunduh rincian metrik per video dalam rentang tanggal pilihan.",
        "keywords": [
          "Metrik Video",
          "Unduh Laporan"
        ]
      }
    ]
  },
  {
    "id": "art-upload-21",
    "category": "Studio Kreator",
    "title": "Memulai Siaran Langsung (Live Streaming) Gameplay atau Sesi Menggambar",
    "summary": "Berinteraksi langsung dengan komunitas penggemar anime melalui streaming langsung beresolusi hingga 1080p 60FPS.",
    "prerequisites": "Akun terverifikasi tanpa pelanggaran pedoman aktif dalam 90 hari terakhir.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Menu Siaran Langsung dari Tombol Buat (+)",
        "description": "Ketuk tombol Tambah (+) lalu pilih Mulai Siaran Langsung atau atur Stream Key dari dasbor Studio.",
        "keywords": [
          "Live Streaming",
          "Stream Key"
        ]
      },
      {
        "step": 2,
        "title": "Konfigurasi Judul, Kategori, dan Perangkat Lunak RTMP",
        "description": "Salin URL Server dan Stream Key ke OBS Studio atau pilih kamera ponsel untuk langsung mengudara.",
        "keywords": [
          "OBS Studio",
          "RTMP",
          "60FPS Live"
        ]
      }
    ]
  },
  {
    "id": "art-upload-22",
    "category": "Studio Kreator",
    "title": "Mengatur Latensi Ultra-Rendah (Ultra-Low Latency) saat Live Streaming",
    "summary": "Minimalkan jeda waktu antara ucapan Anda di mikrofon dan respons penonton di kolom Live Chat hingga kurang dari 2 detik.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Ruang Kontrol Live di Studio",
        "description": "Sebelum menekan Mulai Live, gulir ke bagian Pengaturan Stream di Ruang Kontrol Siaran.",
        "keywords": [
          "Ultra-Low Latency",
          "Ruang Kontrol Live"
        ]
      },
      {
        "step": 2,
        "title": "Pilih Opsi Latensi Ultra-Rendah",
        "description": "Pilih Latensi Ultra-Rendah untuk obrolan interaktif cepat, atau Latensi Normal jika mengutamakan ketajaman visual 4K.",
        "keywords": [
          "Respons Cepat",
          "Live Chat"
        ]
      }
    ]
  },
  {
    "id": "art-upload-23",
    "category": "Studio Kreator",
    "title": "Mengelola Arsip VOD Otomatis Setelah Siaran Langsung Berakhir",
    "summary": "Simpan rekaman siaran langsung sebagai video VOD yang dapat ditonton ulang oleh penonton yang melewatkan sesi live.",
    "steps": [
      {
        "step": 1,
        "title": "Aktifkan Opsi Arsipkan Siaran sebagai Publik atau Tidak Publik",
        "description": "Di Ruang Kontrol Live, atur visibilitas pasca-live ke Tidak Publik jika ingin memangkas bagian awal sebelum dipublikasikan.",
        "keywords": [
          "Arsip VOD",
          "Pasca-Live"
        ]
      },
      {
        "step": 2,
        "title": "Tunggu Pemrosesan Chat Replay Selesai",
        "description": "Rekaman obrolan langsung akan otomatis tersinkronisasi dengan video VOD dalam beberapa menit setelah siaran ditutup.",
        "keywords": [
          "Chat Replay",
          "VOD"
        ]
      }
    ]
  },
  {
    "id": "art-upload-24",
    "category": "Studio Kreator",
    "title": "Mengajukan Sanggahan (Dispute) atas Klaim Hak Cipta ContentID yang Keliru",
    "summary": "Jika video Anda menggunakan musik bebas royalti atau berlisensi resmi tetapi terkena klaim keliru, ajukan sengketa langsung melalui Studio.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Detail Klaim pada Video Terkait",
        "description": "Di Studio Kreator > Konten, ketuk label Klaim Hak Cipta pada kolom Pembatasan lalu pilih Lihat Detail.",
        "keywords": [
          "Sanggahan ContentID",
          "Dispute"
        ]
      },
      {
        "step": 2,
        "title": "Pilih Alasan Sengketa dan Lampirkan Lisensi",
        "description": "Pilih opsi Saya memiliki lisensi resmi atau Karya asli saya, masukkan bukti kode lisensi musik, lalu kirimkan.",
        "keywords": [
          "Bukti Lisensi",
          "Bebas Royalti"
        ]
      }
    ]
  },
  {
    "id": "art-upload-25",
    "category": "Studio Kreator",
    "title": "Memahami Perbedaan Teguran Hak Cipta (Copyright Strike) dan Klaim Biasa",
    "summary": "Ketahui konsekuensi hukum serta langkah pemulihan apabila saluran menerima teguran penghapusan hak cipta resmi.",
    "steps": [
      {
        "step": 1,
        "title": "Periksa Panel Teguran di Dasbor Studio",
        "description": "Buka Dasbor Studio Kreator untuk melihat apakah terdapat teguran aktif beserta tanggal kedaluwarsanya.",
        "keywords": [
          "Copyright Strike",
          "Teguran Aktif"
        ]
      },
      {
        "step": 2,
        "title": "Selesaikan Sekolah Hak Cipta atau Minta Pencabutan",
        "description": "Teguran berlaku selama 90 hari atau dapat dicabut lebih cepat jika pemilik hak menarik klaim atau permohonan banding diterima.",
        "keywords": [
          "90 Hari",
          "Pencabutan Klaim"
        ]
      }
    ]
  },
  {
    "id": "art-upload-26",
    "category": "Studio Kreator",
    "title": "Menggunakan Pustaka Audio Bebas Royalti KuroTube (KuroAudio Library)",
    "summary": "Unduh ratusan musik latar instrumental lo-fi, orkestra anime, dan efek suara gratis tanpa khawatir klaim hak cipta.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Menu Pustaka Audio di Studio Kreator",
        "description": "Masuk ke Studio Kreator lalu pilih ikon nada musik (Pustaka Audio) di menu navigasi.",
        "keywords": [
          "KuroAudio Library",
          "Bebas Royalti"
        ]
      },
      {
        "step": 2,
        "title": "Filter Berdasarkan Suasana dan Unduh Trek",
        "description": "Saring berdasarkan genre, tempo, atau suasana hati, putar pratinjau, lalu unduh berkas audio WAV/MP3 berkualitas tinggi.",
        "keywords": [
          "Lo-fi Anime",
          "Efek Suara"
        ]
      }
    ]
  },
  {
    "id": "art-upload-27",
    "category": "Studio Kreator",
    "title": "Menggunakan Template Deskripsi Bawaan untuk Mempercepat Proses Unggah",
    "summary": "Atur teks default seperti tautan donasi, kredit peralatan, dan tagar standar agar otomatis terisi di setiap unggahan video baru.",
    "steps": [
      {
        "step": 1,
        "title": "Masuk ke Pengaturan Studio > Default Upload",
        "description": "Buka Studio Kreator > Pengaturan (ikon roda gigi) lalu pilih tab Default Upload.",
        "keywords": [
          "Default Upload",
          "Template Deskripsi"
        ]
      },
      {
        "step": 2,
        "title": "Simpan Teks Deskripsi dan Visibilitas Standar",
        "description": "Isi kerangka deskripsi serta pilih kategori dan bahasa video bawaan Anda lalu tekan Simpan.",
        "keywords": [
          "Tagar Standar",
          "Otomatisasi"
        ]
      }
    ]
  },
  {
    "id": "art-upload-28",
    "category": "Studio Kreator",
    "title": "Menambahkan Kartu Info (Info Cards) di Tengah Pemutaran Video",
    "summary": "Tampilkan tautan mengambang singkat di pojok kanan atas video saat Anda menyebutkan episode sebelumnya atau playlist terkait.",
    "steps": [
      {
        "step": 1,
        "title": "Pilih Menu Kartu di Editor Video Studio",
        "description": "Masuk ke detail video > Editor > Kartu Info.",
        "keywords": [
          "Info Cards",
          "Tautan Mengambang"
        ]
      },
      {
        "step": 2,
        "title": "Tentukan Detik Kemunculan dan Konten Tertaut",
        "description": "Geser penanda waktu ke momen saat Anda menyebut referensi, pilih Video atau Playlist, dan simpan.",
        "keywords": [
          "Detik Kemunculan",
          "Referensi Video"
        ]
      }
    ]
  },
  {
    "id": "art-upload-29",
    "category": "Studio Kreator",
    "title": "Membuat Trailer Ringkas dan Mengelompokkan Bagian Saluran (Sections)",
    "summary": "Tata tampilan beranda kanal Anda agar rapi dengan baris terpisah untuk Anime MV, KuroShorts, Seri Terpopuler, dan Unggahan Terbaru.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Penyesuaian Tata Letak di Studio",
        "description": "Navigasikan ke Studio Kreator > Penyesuaian > Tata Letak > Bagian Unggulan.",
        "keywords": [
          "Sections",
          "Beranda Kanal"
        ]
      },
      {
        "step": 2,
        "title": "Tambahkan dan Susun Ulang Baris Konten",
        "description": "Tekan Tambah Bagian, pilih kategori atau playlist tertentu, lalu seret pegangan untuk mengurutkannya.",
        "keywords": [
          "Susun Baris",
          "Playlist Unggulan"
        ]
      }
    ]
  },
  {
    "id": "art-upload-30",
    "category": "Studio Kreator",
    "title": "Mengelola Opsi Visibilitas Video: Publik, Tidak Publik, dan Pribadi",
    "summary": "Pahami kapan harus memilih status Tidak Publik (Unlisted) untuk dibagikan via tautan khusus vs Pribadi (Private) untuk arsip internal.",
    "steps": [
      {
        "step": 1,
        "title": "Pilih Status Saat Unggah atau Edit Konten",
        "description": "Buka dropdown Visibilitas di halaman detail video dalam Studio Kreator.",
        "keywords": [
          "Publik",
          "Tidak Publik",
          "Pribadi"
        ]
      },
      {
        "step": 2,
        "title": "Terapkan Visibilitas Sesuai Kebutuhan",
        "description": "Pilih Publik agar tampil di pencarian, Tidak Publik untuk pratinjau klien lewat tautan, atau Pribadi agar hanya dapat dilihat akun Anda.",
        "keywords": [
          "Unlisted",
          "Pratinjau Klien"
        ]
      }
    ]
  }
];
