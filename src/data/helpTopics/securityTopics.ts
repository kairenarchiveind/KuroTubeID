import type { HelpTopic } from '../helpTopics';

export const securityTopics: HelpTopic[] = [
  {
    "id": "art-keamanan-1",
    "category": "Keamanan & Privasi",
    "title": "Tata Cara Mengaktifkan Verifikasi Dua Langkah (2FA) dengan OTP",
    "summary": "Autentikasi dua langkah melindungi akun KuroTube Anda dari akses tidak sah dengan mewajibkan verifikasi kode OTP setiap kali masuk dari perangkat baru.",
    "prerequisites": "Memiliki aplikasi autentikator (Google Authenticator / Microsoft Authenticator) atau nomor telepon seluler aktif.",
    "steps": [
      {
        "step": 1,
        "title": "Akses Menu Privasi & Keamanan",
        "description": "Buka Pengaturan > Keamanan Akun > Verifikasi 2 Langkah.",
        "keywords": [
          "Pengaturan",
          "Keamanan Akun",
          "Verifikasi 2 Langkah"
        ]
      },
      {
        "step": 2,
        "title": "Tautkan Aplikasi Autentikator",
        "description": "Pindai kode QR rahasia atau masukkan kunci teks ke aplikasi autentikator Anda.",
        "keywords": [
          "Kode QR Rahasia",
          "Google Authenticator"
        ]
      },
      {
        "step": 3,
        "title": "Verifikasi Kode 6 Digit Pertama",
        "description": "Masukkan 6 digit angka yang muncul pada aplikasi autentikator untuk mengonfirmasi aktivasi perlindungan akun.",
        "keywords": [
          "6 Digit OTP",
          "Konfirmasi Aktivasi"
        ]
      }
    ],
    "notes": "Simpan kode cadangan darurat (Backup Codes) di tempat yang aman jika sewaktu-waktu perangkat Anda hilang."
  },
  {
    "id": "art-keamanan-2",
    "category": "Keamanan & Privasi",
    "title": "Pengelolaan Riwayat Tontonan, Pencarian, dan Privasi Playlist",
    "summary": "KuroTube memberikan kendali penuh terhadap data riwayat penjelajahan Anda demi melindungi kerahasiaan tontonan anime pribadi.",
    "steps": [
      {
        "step": 1,
        "title": "Masuk ke Pengaturan Riwayat",
        "description": "Buka menu Riwayat Tontonan dari profil Anda, lalu ketuk tombol Opsi di pojok kanan atas.",
        "keywords": [
          "Riwayat Tontonan",
          "Opsi"
        ]
      },
      {
        "step": 2,
        "title": "Jeda atau Hapus Riwayat",
        "description": "Pilih Jeda Riwayat Tontonan jika ingin menonton tanpa tersimpan, atau pilih Hapus Seluruh Riwayat untuk mengosongkan log penjelajahan.",
        "keywords": [
          "Jeda Riwayat",
          "Hapus Seluruh Riwayat"
        ]
      }
    ],
    "notes": "Menghapus riwayat tontonan akan mengatur ulang preferensi rekomendasi video di halaman beranda Anda."
  },
  {
    "id": "art-keamanan-3",
    "category": "Keamanan & Privasi",
    "title": "Pengaturan Izin Akses Perangkat Android (Kamera, Mikrofon, dan Penyimpanan)",
    "summary": "KuroTube mematuhi prinsip Least Privilege di mana aplikasi hanya meminta izin yang mutlak diperlukan untuk mengoperasikan fitur-fitur tertentu.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Pengaturan Izin Aplikasi",
        "description": "Masuk ke menu Pengaturan > Izin Akses Aplikasi pada KuroTube, atau buka Pengaturan Sistem Perangkat > Aplikasi > KuroTube > Izin.",
        "keywords": [
          "Izin Akses Aplikasi",
          "Pengaturan Sistem"
        ]
      },
      {
        "step": 2,
        "title": "Kelola Izin Kamera dan Mikrofon",
        "description": "Izin Kamera dan Mikrofon hanya dibutuhkan saat Anda merekam video untuk diunggah ke studio kreator atau mengambil gambar foto profil.",
        "keywords": [
          "Izin Kamera",
          "Izin Mikrofon",
          "Studio Kreator"
        ]
      },
      {
        "step": 3,
        "title": "Kelola Izin Media dan Penyimpanan",
        "description": "Izin Penyimpanan digunakan untuk menyimpan berkas video unduhan offline agar dapat ditonton tanpa sambungan internet.",
        "keywords": [
          "Izin Penyimpanan",
          "Unduhan Offline"
        ]
      }
    ],
    "notes": "Anda dapat mencabut izin kapan saja tanpa mengganggu fungsi utama pemutaran video anime di KuroTube."
  },
  {
    "id": "art-keamanan-4",
    "category": "Keamanan & Privasi",
    "title": "Memantau dan Menghentikan Sesi Login Aktif di Perangkat Lain",
    "summary": "Periksa daftar seluruh ponsel, tablet, atau browser yang sedang terhubung ke akun Anda serta putus akses perangkat asing seketika.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Daftar Sesi Aktif di Pengaturan",
        "description": "Masuk ke Pengaturan > Akun & Keamanan dan gulir ke panel Perangkat & Sesi Aktif.",
        "keywords": [
          "Sesi Aktif",
          "Perangkat Asing"
        ]
      },
      {
        "step": 2,
        "title": "Ketuk Hentikan Sesi pada Perangkat Tidak Dikenal",
        "description": "Pilih ikon Logout/Hapus di samping perangkat yang mencurigakan, lalu segera ganti kata sandi akun Anda.",
        "keywords": [
          "Hentikan Sesi",
          "Ganti Sandi"
        ]
      }
    ]
  },
  {
    "id": "art-keamanan-5",
    "category": "Keamanan & Privasi",
    "title": "Menggunakan Kode Cadangan (Backup Codes) 2FA saat Kehilangan Ponsel",
    "summary": "Masuk ke akun Anda meskipun ponsel autentikator hilang atau rusak dengan memakai satu kali kode pemulihan cadangan 8 digit.",
    "steps": [
      {
        "step": 1,
        "title": "Pilih Opsi Gunakan Metode Lain di Layar OTP",
        "description": "Saat diminta memasukkan kode 2FA 6 digit, ketuk tautan Gunakan Kode Cadangan Darurat.",
        "keywords": [
          "Backup Codes",
          "OTP Hilang"
        ]
      },
      {
        "step": 2,
        "title": "Masukkan Salah Satu Kode Cadangan yang Disimpan",
        "description": "Ketikkan kode cadangan yang belum pernah dipakai, lalu segera buat set kode baru di Pengaturan Keamanan.",
        "keywords": [
          "Kode Darurat",
          "Buat Kode Baru"
        ]
      }
    ]
  },
  {
    "id": "art-keamanan-6",
    "category": "Keamanan & Privasi",
    "title": "Mengaktifkan Mode Penyamaran (Incognito Mode) saat Menonton",
    "summary": "Jelajahi dan tonton video tanpa meninggalkan jejak pada riwayat tontonan, riwayat pencarian, maupun algoritma rekomendasi Anda.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Menu Akun atau Tab Profil",
        "description": "Ketuk avatar profil Anda lalu pilih Aktifkan Mode Penyamaran.",
        "keywords": [
          "Incognito Mode",
          "Mode Penyamaran"
        ]
      },
      {
        "step": 2,
        "title": "Keluar dari Mode Penyamaran Setelah Selesai",
        "description": "Ikon topi penyamaran muncul di bar atas selama mode aktif. Ketuk kembali untuk mengakhiri sesi privat.",
        "keywords": [
          "Tanpa Jejak",
          "Sesi Privat"
        ]
      }
    ]
  },
  {
    "id": "art-keamanan-7",
    "category": "Keamanan & Privasi",
    "title": "Mengatur Privasi Daftar Langganan, Video Disukai, dan Playlist Tersimpan",
    "summary": "Sembunyikan daftar saluran yang Anda ikuti dan playlist favorit agar hanya Anda sendiri yang dapat melihatnya.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Tab Privasi & Data di Pengaturan",
        "description": "Masuk ke Pengaturan > Privasi & Data dan temukan sakelar Visibilitas Publik.",
        "keywords": [
          "Privasi Langganan",
          "Playlist Privat"
        ]
      },
      {
        "step": 2,
        "title": "Aktifkan Sakelar Rahasiakan Daftar Saya",
        "description": "Nyalakan Jadikan Semua Langganan Saya Pribadi, Video Disukai Pribadi, dan Playlist Tersimpan Pribadi.",
        "keywords": [
          "Sakelar Privasi",
          "Sembunyikan Daftar"
        ]
      }
    ]
  },
  {
    "id": "art-keamanan-8",
    "category": "Keamanan & Privasi",
    "title": "Mengaktifkan Mode Terbatas (Restricted Mode) untuk Menonton Bersama Keluarga",
    "summary": "Saring konten bertema dewasa, kekerasan ekstrem, dan komentar sensitif saat perangkat digunakan oleh anak-anak atau di ruang keluarga.",
    "steps": [
      {
        "step": 1,
        "title": "Masuk ke Pengaturan > Privasi & Data",
        "description": "Buka Pengaturan dan cari opsi Mode Terbatas (Restricted Mode).",
        "keywords": [
          "Restricted Mode",
          "Ramah Keluarga"
        ]
      },
      {
        "step": 2,
        "title": "Nyalakan Mode Terbatas dan Kunci dengan PIN",
        "description": "Aktifkan sakelar Mode Terbatas. Anda dapat mengunci pengaturan ini di perangkat sehingga tidak mudah dimatikan.",
        "keywords": [
          "Filter Konten",
          "Kunci PIN"
        ]
      }
    ]
  },
  {
    "id": "art-keamanan-9",
    "category": "Keamanan & Privasi",
    "title": "Mengelola Izin Mikrofon Khusus untuk Pencarian Suara (Voice Search)",
    "summary": "KuroTube hanya mengaktifkan mikrofon saat Anda menekan ikon mic pencarian suara dan tidak pernah merekam suara di latar belakang.",
    "steps": [
      {
        "step": 1,
        "title": "Berikan Izin Mikrofon saat Diminta Dialog Sistem",
        "description": "Saat pertama kali mengetuk ikon mikrofon di bilah pencarian, pilih Saat Aplikasi Digunakan pada dialog izin Android.",
        "keywords": [
          "Izin Mikrofon",
          "Voice Search"
        ]
      },
      {
        "step": 2,
        "title": "Tinjau atau Cabut Izin Kapan Saja",
        "description": "Jika sebelumnya ditolak, ketuk Buka Pengaturan Aplikasi di dialog peringatan atau lewat Pengaturan > Privasi.",
        "keywords": [
          "Cabut Izin",
          "Android Permission"
        ]
      }
    ]
  },
  {
    "id": "art-keamanan-10",
    "category": "Keamanan & Privasi",
    "title": "Menggunakan Android Photo Picker Tanpa Izin Akses Penyimpanan Luas",
    "summary": "Saat memilih avatar profil atau lampiran screenshot, KuroTube memakai pemilih foto aman bawaan Android sehingga aplikasi hanya mengakses gambar yang Anda pilih.",
    "steps": [
      {
        "step": 1,
        "title": "Ketuk Area Unggah Gambar di Profil atau Pusat Bantuan",
        "description": "Ketuk avatar profil saat mengedit profil atau kotak unggah screenshot laporan.",
        "keywords": [
          "Photo Picker",
          "Privasi Media"
        ]
      },
      {
        "step": 2,
        "title": "Pilih Satu Gambar dari Pemilih Sistem Android",
        "description": "Hanya foto yang Anda ketuk yang dibagikan ke aplikasi tanpa membuka akses seluruh folder galeri.",
        "keywords": [
          "Least Privilege",
          "Keamanan Galeri"
        ]
      }
    ]
  },
  {
    "id": "art-keamanan-11",
    "category": "Keamanan & Privasi",
    "title": "Menangani Peringatan Login dari Lokasi atau Perangkat Tidak Dikenal",
    "summary": "Langkah darurat yang harus segera dilakukan ketika Anda menerima email peringatan masuk dari perangkat baru yang bukan milik Anda.",
    "steps": [
      {
        "step": 1,
        "title": "Pilih Bukan Saya pada Email Peringatan Keamanan",
        "description": "Buka notifikasi keamanan KuroTeam Security dan tekan tombol Amankan Akun Saya.",
        "keywords": [
          "Login Mencurigakan",
          "Amankan Akun"
        ]
      },
      {
        "step": 2,
        "title": "Putus Semua Sesi, Ganti Sandi, dan Cek 2FA",
        "description": "Ubah kata sandi dengan kombinasi baru, hentikan seluruh sesi aktif di Pengaturan, dan periksa aplikasi autentikator.",
        "keywords": [
          "Putus Sesi",
          "Cek 2FA"
        ]
      }
    ]
  },
  {
    "id": "art-keamanan-12",
    "category": "Keamanan & Privasi",
    "title": "Melaporkan Saluran Tiruan (Impersonation) atau Pencurian Identitas Kreator",
    "summary": "Laporkan akun palsu yang menyamar menggunakan nama, foto, dan karya saluran Anda untuk menipu penonton.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Halaman Saluran Peniru dan Ketuk Tiga Titik",
        "description": "Masuk ke profil saluran tiruan lalu pilih Laporkan Pengguna.",
        "keywords": [
          "Impersonation",
          "Akun Palsu"
        ]
      },
      {
        "step": 2,
        "title": "Pilih Alasan Peniruan Identitas dan Sertakan Tautan Asli",
        "description": "Lampirkan URL saluran resmi Anda agar tim moderasi dapat memverifikasi kepemilikan dan menindak akun palsu.",
        "keywords": [
          "Verifikasi Asli",
          "Laporan Peniruan"
        ]
      }
    ]
  },
  {
    "id": "art-keamanan-13",
    "category": "Keamanan & Privasi",
    "title": "Mengajukan Penghapusan Video atas Pelanggaran Privasi atau Doxxing",
    "summary": "Jika video seseorang menampilkan informasi pribadi sensitif Anda tanpa izin (alamat rumah, nomor telepon, atau wajah), ajukan penghapusan privasi.",
    "steps": [
      {
        "step": 1,
        "title": "Catat URL Video dan Stempel Waktu Pelanggaran",
        "description": "Salin tautan video serta detik pasti di mana informasi pribadi Anda muncul.",
        "keywords": [
          "Anti-Doxxing",
          "Pelanggaran Privasi"
        ]
      },
      {
        "step": 2,
        "title": "Kirim Keluhan Privasi Melalui Pusat Bantuan",
        "description": "Pilih kategori Keamanan & Privasi pada formulir Hubungi Kami dan jelaskan bagian yang wajib diburamkan atau dihapus.",
        "keywords": [
          "Hapus Informasi Pribadi",
          "Keluhan Privasi"
        ]
      }
    ]
  },
  {
    "id": "art-keamanan-14",
    "category": "Keamanan & Privasi",
    "title": "Memverifikasi Keaslian Email Resmi dari KuroTeam Security",
    "summary": "Pastikan pesan email reset kata sandi atau pemberitahuan akun benar-benar berasal dari domain resmi KuroTube sebelum mengeklik tautan.",
    "steps": [
      {
        "step": 1,
        "title": "Periksa Alamat Pengirim Lengkap dan Sertifikat SPF/DKIM",
        "description": "Email resmi KuroTube selalu dikirim dari domain terverifikasi resmi dan tidak pernah meminta kata sandi Anda.",
        "keywords": [
          "Keaslian Email",
          "Domain Resmi"
        ]
      },
      {
        "step": 2,
        "title": "Gunakan Dev Mailbox atau Pusat Keamanan Jika Ragu",
        "description": "Hindari mengeklik tautan mencurigakan; buka langsung halaman Pengaturan di aplikasi untuk memeriksa status akun.",
        "keywords": [
          "Anti-Phishing",
          "Status Akun"
        ]
      }
    ]
  },
  {
    "id": "art-keamanan-15",
    "category": "Keamanan & Privasi",
    "title": "Mengatur Preferensi Izin Lokasi Regional (Opsional)",
    "summary": "Izin lokasi bersifat opsional dan hanya dipakai bila Anda mengaktifkan penemuan konten tren regional dan metode pembayaran lokal.",
    "steps": [
      {
        "step": 1,
        "title": "Tinjau Permintaan Lokasi di Pengaturan Izin",
        "description": "Masuk ke Pengaturan > Privasi & Data > Izin Akses Aplikasi dan periksa status Lokasi.",
        "keywords": [
          "Izin Lokasi",
          "Tren Regional"
        ]
      },
      {
        "step": 2,
        "title": "Pilih Wilayah Konten Secara Manual Tanpa GPS",
        "description": "Anda tetap dapat memilih negara tren konten secara manual di Pengaturan tanpa memberikan akses lokasi GPS perangkat.",
        "keywords": [
          "Wilayah Manual",
          "Tanpa GPS"
        ]
      }
    ]
  },
  {
    "id": "art-keamanan-16",
    "category": "Keamanan & Privasi",
    "title": "Mengelola Penyimpanan Lokal (LocalStorage & IndexedDB) di Perangkat",
    "summary": "Pelajari jenis data yang disimpan secara lokal di perangkat Anda serta bagaimana cara menghapusnya demi privasi penuh.",
    "steps": [
      {
        "step": 1,
        "title": "Pahami Data yang Disimpan Lokal",
        "description": "Data lokal mencakup preferensi tema, posisi terakhir pemutaran, serta cache profil agar aplikasi terbuka cepat saat offline.",
        "keywords": [
          "IndexedDB",
          "Data Lokal"
        ]
      },
      {
        "step": 2,
        "title": "Hapus Data Penjelajahan Lokal di Pengaturan",
        "description": "Buka Pengaturan > Penyimpanan & Data lalu pilih Bersihkan Data Lokal untuk mereset penyimpanan sesi browser/WebView.",
        "keywords": [
          "Bersihkan Data",
          "WebView"
        ]
      }
    ]
  },
  {
    "id": "art-keamanan-17",
    "category": "Keamanan & Privasi",
    "title": "Melindungi Anak dengan Pengawasan Orang Tua (Parental Controls)",
    "summary": "Kombinasikan Mode Terbatas, jeda riwayat, dan penguncian PIN agar pengalaman anak menonton konten animasi ramah anak tetap aman.",
    "steps": [
      {
        "step": 1,
        "title": "Aktifkan Mode Terbatas dan Kunci di Perangkat",
        "description": "Masuk ke Pengaturan > Privasi & Data, aktifkan Mode Terbatas, dan pasang kunci verifikasi perangkat.",
        "keywords": [
          "Parental Control",
          "Ramah Anak"
        ]
      },
      {
        "step": 2,
        "title": "Nonaktifkan Autoplay dan Batasi Durasi Harian",
        "description": "Matikan Autoplay serta atur Pengingat Jeda Istirahat tiap 30 menit untuk mengontrol waktu layar anak.",
        "keywords": [
          "Waktu Layar",
          "Batas Harian"
        ]
      }
    ]
  },
  {
    "id": "art-keamanan-18",
    "category": "Keamanan & Privasi",
    "title": "Menonaktifkan Iklan yang Dipersonalisasi Berdasarkan Riwayat Tontonan",
    "summary": "Atur preferensi privasi agar rekomendasi promosi tidak menggunakan riwayat pencarian atau kategori tontonan pribadi Anda.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Pengaturan > Privasi & Data",
        "description": "Gulir ke bagian Personalisasi & Analitik di halaman Privasi & Data.",
        "keywords": [
          "Personalisasi Iklan",
          "Privasi Data"
        ]
      },
      {
        "step": 2,
        "title": "Matikan Sakelar Personalisasi Promosi",
        "description": "Geser sakelar ke posisi Nonaktif untuk menampilkan promosi umum tanpa pelacakan minat.",
        "keywords": [
          "Nonaktifkan Pelacakan",
          "Privasi"
        ]
      }
    ]
  },
  {
    "id": "art-keamanan-19",
    "category": "Keamanan & Privasi",
    "title": "Menilai Keamanan Tautan Eksternal di Deskripsi Video Kreator",
    "summary": "KuroTube memberi halaman peringatan perantara saat Anda mengeklik tautan eksternal berisiko dari deskripsi atau komentar.",
    "steps": [
      {
        "step": 1,
        "title": "Periksa Domain Tujuan di Layar Konfirmasi Tautan",
        "description": "Saat mengeklik URL eksternal, baca nama domain lengkap yang ditampilkan oleh dialog pengalihan KuroTube.",
        "keywords": [
          "Tautan Eksternal",
          "Dialog Peringatan"
        ]
      },
      {
        "step": 2,
        "title": "Batalkan Jika Domain Terlihat Asing atau Menyerupai Situs Resmi",
        "description": "Tekan Kembali ke KuroTube apabila alamat tujuan memakai ejaan aneh atau ekstensi domain mencurigakan.",
        "keywords": [
          "Cegah Malware",
          "URL Palsu"
        ]
      }
    ]
  },
  {
    "id": "art-keamanan-20",
    "category": "Keamanan & Privasi",
    "title": "Meninjau Log Aktivitas Keamanan Akun dalam 30 Hari Terakhir",
    "summary": "Pantau riwayat perubahan kata sandi, tautan email, serta aktivitas login sensitif selama satu bulan terakhir.",
    "steps": [
      {
        "step": 1,
        "title": "Masuk ke Pengaturan > Akun & Keamanan",
        "description": "Buka bagian Aktivitas Keamanan Terbaru di tab Akun & Keamanan.",
        "keywords": [
          "Log Keamanan",
          "Audit Akun"
        ]
      },
      {
        "step": 2,
        "title": "Periksa Waktu, Jenis Perangkat, dan Tindakan",
        "description": "Verifikasi bahwa setiap peristiwa keamanan cocok dengan aktivitas Anda sendiri.",
        "keywords": [
          "Peristiwa Keamanan",
          "Riwayat Login"
        ]
      }
    ]
  },
  {
    "id": "art-keamanan-21",
    "category": "Keamanan & Privasi",
    "title": "Mengajukan Pemberitahuan Penghapusan Hak Cipta Resmi (DMCA Takedown)",
    "summary": "Pemilik hak cipta resmi dapat mengajukan permintaan penghapusan apabila karya video aslinya diunggah ulang secara utuh tanpa izin.",
    "steps": [
      {
        "step": 1,
        "title": "Siapkan Bukti Kepemilikan Karya Asli",
        "description": "Catat URL video asli milik Anda serta URL unggahan ulang yang melanggar beserta dokumen hak cipta.",
        "keywords": [
          "DMCA Takedown",
          "Hak Cipta"
        ]
      },
      {
        "step": 2,
        "title": "Kirimkan Formulir Pelanggaran Hak Cipta",
        "description": "Gunakan opsi Laporkan pada video terkait > Melanggar Hak Saya > Masalah Hak Cipta untuk ditindak tim legal.",
        "keywords": [
          "Tim Legal",
          "Unggah Ulang"
        ]
      }
    ]
  },
  {
    "id": "art-keamanan-22",
    "category": "Keamanan & Privasi",
    "title": "Melindungi Akun Kreator dari Pengambilalihan (Account Hijacking)",
    "summary": "Ikuti daftar periksa keamanan tingkat lanjut bagi saluran yang memiliki jumlah pelanggan besar dan saldo KuroCoin.",
    "steps": [
      {
        "step": 1,
        "title": "Wajibkan 2FA Berbasis Aplikasi Autentikator, Bukan SMS",
        "description": "Aplikasi autentikator jauh lebih kebal terhadap serangan pertukaran SIM (SIM swapping) dibandingkan OTP SMS.",
        "keywords": [
          "Anti-Hijacking",
          "Autentikator"
        ]
      },
      {
        "step": 2,
        "title": "Gunakan Email Khusus Terpisah untuk Pengelolaan Studio",
        "description": "Jangan cantumkan alamat email login utama sebagai email kontak bisnis publik di deskripsi saluran.",
        "keywords": [
          "Email Bisnis",
          "Keamanan Kreator"
        ]
      }
    ]
  },
  {
    "id": "art-keamanan-23",
    "category": "Keamanan & Privasi",
    "title": "Menghapus Riwayat Pencarian Secara Otomatis dan Manual",
    "summary": "Bersihkan saran riwayat kata kunci yang pernah Anda ketikkan di bilah pencarian KuroTube.",
    "steps": [
      {
        "step": 1,
        "title": "Ketuk Bilah Pencarian untuk Melihat Riwayat Terakhir",
        "description": "Ketuk kotak Cari di atas layar lalu tekan dan tahan salah satu kata kunci riwayat untuk menghapusnya satuan.",
        "keywords": [
          "Riwayat Pencarian",
          "Hapus Kata Kunci"
        ]
      },
      {
        "step": 2,
        "title": "Hapus Seluruh Riwayat Pencarian di Pengaturan",
        "description": "Buka Pengaturan > Privasi & Data dan tekan Hapus Riwayat Pencarian untuk membersihkan seluruh log seketika.",
        "keywords": [
          "Bersihkan Pencarian",
          "Log Pencarian"
        ]
      }
    ]
  },
  {
    "id": "art-keamanan-24",
    "category": "Keamanan & Privasi",
    "title": "Memahami Enkripsi Data dan Keamanan Koneksi Aplikasi KuroTube",
    "summary": "Seluruh komunikasi data autentikasi, transaksi KuroCoin, dan pesan dukungan dienkripsi menggunakan protokol TLS modern.",
    "steps": [
      {
        "step": 1,
        "title": "Enkripsi End-to-End Sesi Login & Pembayaran",
        "description": "Kredensial kata sandi tidak pernah disimpan dalam teks biasa dan seluruh pertukaran token berjalan lewat jalur terenkripsi.",
        "keywords": [
          "Enkripsi TLS",
          "Hash Kata Sandi"
        ]
      },
      {
        "step": 2,
        "title": "Jaga Versi Aplikasi Tetap Terbaru",
        "description": "Selalu perbarui KuroTube ke versi terbaru untuk memperoleh pembaruan sertifikat keamanan dan patch sistem.",
        "keywords": [
          "Patch Keamanan",
          "Versi Terbaru"
        ]
      }
    ]
  },
  {
    "id": "art-keamanan-25",
    "category": "Keamanan & Privasi",
    "title": "Mengelola Notifikasi Aplikasi Android dan Saluran Peringatan Sistem",
    "summary": "Atur izin POST_NOTIFICATIONS di Android 13 ke atas agar Anda hanya menerima kategori notifikasi yang benar-benar penting.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Pengaturan Notifikasi Sistem Android untuk KuroTube",
        "description": "Masuk ke Pengaturan Perangkat > Aplikasi > KuroTube > Notifikasi.",
        "keywords": [
          "Notifikasi Android",
          "Saluran Notifikasi"
        ]
      },
      {
        "step": 2,
        "title": "Matikan Saluran yang Tidak Diperlukan",
        "description": "Pilih kategori seperti Unggahan Langganan, Balasan Komentar, atau Info Keamanan secara terpisah.",
        "keywords": [
          "Kategori Notifikasi",
          "Android 13+"
        ]
      }
    ]
  },
  {
    "id": "art-keamanan-26",
    "category": "Keamanan & Privasi",
    "title": "Melaporkan Kerentanan Keamanan Teknis (Responsible Disclosure)",
    "summary": "Peneliti keamanan atau pengguna yang menemukan celah privasi atau bug keamanan dapat melaporkannya secara bertanggung jawab ke KuroTeam.",
    "steps": [
      {
        "step": 1,
        "title": "Dokumentasikan Langkah Reproduksi Secara Aman",
        "description": "Catat temuan teknis tanpa mengakses atau merusak data pengguna lain maupun melakukan pengujian beban agresif.",
        "keywords": [
          "Bug Bounty",
          "Celah Keamanan"
        ]
      },
      {
        "step": 2,
        "title": "Kirim Laporan Melalui Kategori Keamanan & Privasi",
        "description": "Kirimkan rincian laporan lewat Pusat Bantuan > Hubungi Kami agar tim keamanan segera menindaklanjuti.",
        "keywords": [
          "Tim Keamanan",
          "Responsible Disclosure"
        ]
      }
    ]
  }
];
