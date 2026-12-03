import type { HelpTopic } from '../helpTopics';

export const accountTopics: HelpTopic[] = [
  {
    "id": "art-akun-1",
    "category": "Akun & Profil",
    "title": "Tata Cara Pendaftaran Akun Baru dan Autentikasi Pengguna di KuroTube",
    "summary": "Layanan KuroTube menyediakan akses penjelajahan yang fleksibel bagi pengguna baru. Pengguna dapat memilih untuk mendaftar akun resmi menggunakan integrasi akun Google yang terverifikasi, atau menjelajahi seluruh konten secara instan melalui Mode Tamu tanpa keharusan melakukan pendaftaran di awal.",
    "prerequisites": "Perangkat terhubung dengan koneksi internet aktif dan memiliki akun Google aktif jika ingin menyinkronkan data antar-perangkat.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Menu Navigasi Pengguna",
        "description": "Pada halaman utama aplikasi KuroTube, ketuk ikon Profil Pengguna di pojok kanan atas atau usap layar dari kiri ke kanan untuk membuka bilah laci navigasi (Drawer Menu).",
        "keywords": [
          "Profil Pengguna",
          "Drawer Menu",
          "KuroTube"
        ]
      },
      {
        "step": 2,
        "title": "Pilih Metode Autentikasi yang Diinginkan",
        "description": "Tekan tombol Masuk dengan Google untuk melakukan sinkronisasi otomatis menggunakan kredensial Google Credential Manager, atau tekan tombol Jelajah sebagai Tamu jika Anda ingin langsung menonton video tanpa mengisi kredensial.",
        "keywords": [
          "Masuk dengan Google",
          "Credential Manager",
          "Jelajah sebagai Tamu"
        ]
      },
      {
        "step": 3,
        "title": "Konfirmasi Persetujuan dan Otorisasi Akun",
        "description": "Ikuti dialog otorisasi satu ketukan (One-Tap Sign In). Setelah proses verifikasi sistem selesai, profil pengguna Anda akan langsung aktif dengan akses ke fitur riwayat dan playlist.",
        "keywords": [
          "One-Tap Sign In",
          "Otorisasi Akun",
          "Profil Pengguna"
        ]
      }
    ],
    "notes": "Bagi pengguna Mode Tamu, seluruh data disimpan secara lokal di memori perangkat. Anda dapat menautkan akun Google resmi kapan saja melalui menu Pengaturan Akun tanpa kehilangan riwayat tontonan lokal Anda.",
    "popular": true
  },
  {
    "id": "art-akun-2",
    "category": "Akun & Profil",
    "title": "Panduan Pembaruan Nama Tampilan, Handle Pengguna, dan Foto Avatar Saluran",
    "summary": "Setiap kreator dan penikmat anime di KuroTube dapat menyesuaikan identitas visual salurannya guna membangun personal branding yang unik dan profesional di hadapan komunitas.",
    "prerequisites": "Akun pengguna telah masuk dan memiliki foto berformat JPG, PNG, atau WebP dengan rasio 1:1 untuk avatar.",
    "steps": [
      {
        "step": 1,
        "title": "Masuk ke Halaman Saluran Pengguna",
        "description": "Ketuk menu tab navigasi Profil di bilah navigasi bawah, lalu pilih opsi Saluran Anda.",
        "keywords": [
          "Profil",
          "Saluran Anda",
          "Identitas"
        ]
      },
      {
        "step": 2,
        "title": "Buka Antarmuka Pengeditan Identitas",
        "description": "Tekan tombol Edit Profil yang terletak di bawah kartu nama saluran Anda untuk membuka formulir pembaruan identitas.",
        "keywords": [
          "Edit Profil",
          "Formulir"
        ]
      },
      {
        "step": 3,
        "title": "Perbarui Data dan Unggah Avatar Baru",
        "description": "Ketikkan Nama Tampilan baru dan Handle Saluran unik (format @nama_pengguna). Ketuk ikon kamera pada lingkaran foto profil untuk memilih gambar avatar baru dari galeri perangkat Anda.",
        "keywords": [
          "Nama Tampilan",
          "Handle Saluran",
          "Avatar Galeri"
        ]
      },
      {
        "step": 4,
        "title": "Simpan Perubahan Data",
        "description": "Periksa kembali kecocokan teks bio dan foto yang dipilih, lalu tekan tombol Simpan Perubahan. Pembaruan akan segera diterapkan di seluruh jaringan KuroTube.",
        "keywords": [
          "Simpan Perubahan",
          "Jaringan KuroTube"
        ]
      }
    ],
    "notes": "Perubahan handle saluran hanya dapat dilakukan maksimal 2 kali dalam periode 14 hari untuk menjaga konsistensi tautan saluran Anda.",
    "popular": true
  },
  {
    "id": "art-akun-3",
    "category": "Akun & Profil",
    "title": "Prosedur Pemulihan Kata Sandi dan Penanganan Akun yang Terkunci",
    "summary": "Apabila pengguna mengalami kendala lupa kata sandi atau akun ditangguhkan sementara demi keamanan, sistem keamanan KuroTube menyediakan mekanisme pemulihan mandiri berbasis email terenkripsi.",
    "prerequisites": "Akses ke alamat kotak masuk email yang pertama kali didaftarkan pada akun KuroTube Anda.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Menu Pemulihan Akun",
        "description": "Pada jendela masuk aplikasi, tekan tautan teks bertuliskan Lupa Kata Sandi? di bawah kolom input.",
        "keywords": [
          "Lupa Kata Sandi?",
          "Pemulihan Akun"
        ]
      },
      {
        "step": 2,
        "title": "Kirimkan Permintaan Tautan Reset",
        "description": "Masukkan alamat email terdaftar pada kolom yang disediakan, lalu tekan tombol Kirim Tautan Pemulihan.",
        "keywords": [
          "Email Terdaftar",
          "Kirim Tautan Pemulihan"
        ]
      },
      {
        "step": 3,
        "title": "Verifikasi Melalui Tautan Keamanan",
        "description": "Buka aplikasi email Anda, temukan pesan resmi dari KuroTeam Security, dan klik tautan verifikasi khusus dalam batas waktu validitas 15 menit.",
        "keywords": [
          "KuroTeam Security",
          "Tautan Verifikasi",
          "Masa Berlaku 15 Menit"
        ]
      },
      {
        "step": 4,
        "title": "Buat Kata Sandi Baru yang Kuat",
        "description": "Tentukan kata sandi baru yang memuat minimal 8 karakter dengan kombinasi huruf kapital, angka, dan simbol khusus demi perlindungan optimal.",
        "keywords": [
          "Kata Sandi Kuat",
          "8 Karakter",
          "Kombinasi Simbol"
        ]
      }
    ],
    "notes": "Jika email pemulihan tidak tampak di folder kotak masuk utama, mohon periksa folder Spam atau Promosi pada penyedia layanan email Anda.",
    "popular": true
  },
  {
    "id": "art-akun-4",
    "category": "Akun & Profil",
    "title": "Mekanisme Pengelolaan Multi-Akun dan Beralih Profil Saluran Kreator",
    "summary": "Pengguna yang memiliki lebih dari satu saluran anime (misalnya saluran kurasi musik dan saluran konten gaming) dapat berpindah antar-akun dengan mudah tanpa perlu melakukan proses keluar masuk (logout-login) berulang kali.",
    "steps": [
      {
        "step": 1,
        "title": "Akses Menu Pengalih Akun",
        "description": "Buka bilah menu samping (Drawer), kemudian ketuk ikon panah kecil di samping nama profil utama Anda.",
        "keywords": [
          "Drawer",
          "Pengalih Akun",
          "Profil Utama"
        ]
      },
      {
        "step": 2,
        "title": "Pilih Akun Terdaftar atau Tambahkan Akun Baru",
        "description": "Ketuk nama saluran lain yang sudah tersimpan di daftar, atau tekan Tambah Akun Baru untuk mengaitkan akun tambahan ke perangkat.",
        "keywords": [
          "Tambah Akun Baru",
          "Daftar Saluran"
        ]
      },
      {
        "step": 3,
        "title": "Konfirmasi Pengalihan Sesi",
        "description": "Sistem akan langsung memuat konfigurasi, riwayat, dan hak akses dari saluran yang dipilih secara mulus dalam hitungan detik.",
        "keywords": [
          "Pengalihan Sesi",
          "Hak Akses"
        ]
      }
    ],
    "notes": "Preferensi notifikasi dikelola secara independen untuk masing-masing profil saluran."
  },
  {
    "id": "art-akun-5",
    "category": "Akun & Profil",
    "title": "Cara Verifikasi Alamat Email Baru Setelah Registrasi Akun",
    "summary": "Memverifikasi email memastikan Anda dapat memulihkan akun, menerima notifikasi keamanan, serta mengaktifkan fitur unggah dan komentar penuh di KuroTube.",
    "steps": [
      {
        "step": 1,
        "title": "Periksa Kotak Masuk Email Terdaftar",
        "description": "Buka kotak masuk email yang Anda daftarkan dan cari pesan verifikasi resmi bertajuk Konfirmasi Email KuroTube.",
        "keywords": [
          "Verifikasi Email",
          "Kotak Masuk"
        ]
      },
      {
        "step": 2,
        "title": "Klik Tombol Konfirmasi atau Salin Kode",
        "description": "Ketuk tombol Verifikasi Sekarang di dalam email atau masukkan 6 digit kode konfirmasi pada halaman verifikasi aplikasi.",
        "keywords": [
          "Kode Konfirmasi",
          "Verifikasi Sekarang"
        ]
      }
    ],
    "notes": "Tautan verifikasi email berlaku selama 24 jam dan dapat dikirim ulang melalui Pengaturan Akun."
  },
  {
    "id": "art-akun-6",
    "category": "Akun & Profil",
    "title": "Aturan Pemilihan Handle @username Unik dan Tautan Saluran Kustom",
    "summary": "Handle saluran memungkinkan penonton menemukan kanal Anda melalui pencarian langsung dengan awalan @ serta memberikan URL pendek yang rapi.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Pengaturan Handle di Edit Profil",
        "description": "Masuk ke Profil > Edit Profil dan temukan kolom Handle Saluran.",
        "keywords": [
          "Handle Saluran",
          "URL Pendek"
        ]
      },
      {
        "step": 2,
        "title": "Gunakan Karakter yang Diizinkan Sistem",
        "description": "Pilih 3 hingga 30 karakter menggunakan huruf kecil, angka, titik, garis bawah, atau tanda hubung tanpa spasi.",
        "keywords": [
          "Karakter Diizinkan",
          "Username Unik"
        ]
      }
    ],
    "notes": "Handle yang sudah diganti akan dilepas setelah masa tenggang 14 hari."
  },
  {
    "id": "art-akun-7",
    "category": "Akun & Profil",
    "title": "Mengunggah dan Menyesuaikan Banner Header Saluran Kreator",
    "summary": "Banner saluran memberikan identitas visual lebar di bagian atas halaman kanal Anda saat diakses dari ponsel maupun tablet.",
    "prerequisites": "Siapkan gambar beresolusi minimal 2048x1152 piksel dengan area aman teks di bagian tengah.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Halaman Kelola Kanal",
        "description": "Masuk ke halaman Saluran Anda lalu ketuk tombol Edit Profil atau ikon pensil di area banner.",
        "keywords": [
          "Banner Kanal",
          "Edit Profil"
        ]
      },
      {
        "step": 2,
        "title": "Pilih dan Pangkas Gambar Banner",
        "description": "Pilih gambar dari galeri, atur posisi area potong agar logo utama tetap terlihat di layar ponsel, lalu tekan Simpan.",
        "keywords": [
          "Pangkas Banner",
          "Area Aman"
        ]
      }
    ]
  },
  {
    "id": "art-akun-8",
    "category": "Akun & Profil",
    "title": "Menambahkan Deskripsi Bio, Jadwal Rilis, dan Tautan Media Sosial",
    "summary": "Melengkapi bagian Tentang Saluran membantu penonton baru mengetahui fokus konten anime Anda serta akun komunitas resmi lainnya.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Kolom Tentang pada Edit Profil",
        "description": "Masuk ke Profil > Edit Profil dan gulir ke bagian Deskripsi Saluran.",
        "keywords": [
          "Bio Saluran",
          "Tentang Saluran"
        ]
      },
      {
        "step": 2,
        "title": "Tambahkan Tautan Resmi dan Simpan",
        "description": "Tulis ringkasan kanal serta cantumkan maksimal 5 tautan eksternal terverifikasi seperti X, Discord, atau situs web kreator.",
        "keywords": [
          "Tautan Sosial",
          "Jadwal Rilis"
        ]
      }
    ]
  },
  {
    "id": "art-akun-9",
    "category": "Akun & Profil",
    "title": "Syarat dan Pengajuan Lencana Terverifikasi (Verified Badge) Saluran",
    "summary": "Lencana centang terverifikasi menandakan keaslian saluran resmi studio, vtuber, musisi anisong, atau kreator populer di KuroTube.",
    "prerequisites": "Memiliki minimal 10.000 pelanggan aktif, profil lengkap, serta riwayat unggahan orisinal yang konsisten.",
    "steps": [
      {
        "step": 1,
        "title": "Periksa Kelayakan di Studio Kreator",
        "description": "Buka menu Profil > Studio Kreator > Status Verifikasi untuk mengecek pemenuhan syarat otomatis.",
        "keywords": [
          "Verified Badge",
          "Status Verifikasi"
        ]
      },
      {
        "step": 2,
        "title": "Kirimkan Formulir Tinjauan Keaslian",
        "description": "Lampirkan bukti identitas merek atau tautan portofolio resmi, lalu tunggu peninjauan tim KuroTeam dalam 5-7 hari kerja.",
        "keywords": [
          "Tinjauan Keaslian",
          "KuroTeam"
        ]
      }
    ]
  },
  {
    "id": "art-akun-10",
    "category": "Akun & Profil",
    "title": "Perbedaan Fitur Mode Tamu (Guest Mode) dan Akun Terdaftar",
    "summary": "Pahami batasan fitur antara menjelajah sebagai Tamu dibandingkan masuk dengan akun resmi agar Anda dapat memilih mode penggunaan yang sesuai.",
    "steps": [
      {
        "step": 1,
        "title": "Cek Kemampuan Mode Tamu",
        "description": "Dalam Mode Tamu, Anda bebas menonton video 60FPS, mencari konten, dan menyimpan riwayat lokal pada satu perangkat.",
        "keywords": [
          "Mode Tamu",
          "Riwayat Lokal"
        ]
      },
      {
        "step": 2,
        "title": "Buka Fitur Penuh dengan Login",
        "description": "Masuk ke akun resmi untuk berlangganan saluran, mengirim Danmaku, bertransaksi KuroCoin, dan menyinkronkan playlist ke cloud.",
        "keywords": [
          "Akun Resmi",
          "Sinkronisasi Cloud"
        ]
      }
    ]
  },
  {
    "id": "art-akun-11",
    "category": "Akun & Profil",
    "title": "Migrasi Riwayat dan Daftar Simpan Lokal Mode Tamu ke Akun Baru",
    "summary": "Saat memutuskan membuat akun resmi setelah lama memakai Mode Tamu, seluruh tontonan terakhir Anda dapat digabungkan tanpa hilang.",
    "steps": [
      {
        "step": 1,
        "title": "Lakukan Login dari Sesi Tamu Aktif",
        "description": "Buka Drawer atau Profil saat masih berada di sesi Tamu, lalu tekan tombol Masuk atau Daftar Akun.",
        "keywords": [
          "Migrasi Data",
          "Sesi Tamu"
        ]
      },
      {
        "step": 2,
        "title": "Setujui Penggabungan Data Lokal",
        "description": "Saat dialog konfirmasi muncul, pilih Gabungkan Riwayat Lokal agar daftar Tonton Nanti dan riwayat perangkat tersimpan ke akun Anda.",
        "keywords": [
          "Gabungkan Riwayat",
          "Tonton Nanti"
        ]
      }
    ]
  },
  {
    "id": "art-akun-12",
    "category": "Akun & Profil",
    "title": "Mengganti Bahasa Antarmuka Aplikasi antara Indonesia dan Inggris",
    "summary": "KuroTube mendukung pergantian bahasa antarmuka secara langsung tanpa perlu memulai ulang aplikasi.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Tab Tampilan di Pengaturan",
        "description": "Ketuk menu Pengaturan dari bilah samping atau menu profil, lalu pilih tab Tampilan & Aplikasi.",
        "keywords": [
          "Pengaturan Bahasa",
          "Tampilan & Aplikasi"
        ]
      },
      {
        "step": 2,
        "title": "Pilih Bahasa Pilihan Anda",
        "description": "Pilih Bahasa Indonesia atau English pada pemilih bahasa. Seluruh label navigasi dan menu akan langsung diperbarui.",
        "keywords": [
          "Bahasa Indonesia",
          "English"
        ]
      }
    ]
  },
  {
    "id": "art-akun-13",
    "category": "Akun & Profil",
    "title": "Cara Mengajukan Penghapusan Akun Permanen dan Masa Tenggang 14 Hari",
    "summary": "Pengguna berhak menghapus akun beserta seluruh data pribadi secara permanen dengan perlindungan masa tenggang untuk mencegah ketidaksengajaan.",
    "steps": [
      {
        "step": 1,
        "title": "Akses Opsi Penghapusan di Pengaturan",
        "description": "Masuk ke Pengaturan > Akun & Keamanan dan gulir ke bagian Zona Berbahaya di paling bawah.",
        "keywords": [
          "Hapus Akun",
          "Zona Berbahaya"
        ]
      },
      {
        "step": 2,
        "title": "Konfirmasi Jadwal Penghapusan",
        "description": "Tekan Ajukan Penghapusan Akun dan ikuti verifikasi. Akun akan masuk masa tunggu 14 hari sebelum dihapus permanen.",
        "keywords": [
          "Masa Tenggang 14 Hari",
          "Penghapusan Permanen"
        ]
      }
    ],
    "notes": "Selama 14 hari masa tenggang, Anda dapat membatalkan proses kapan saja dengan login kembali."
  },
  {
    "id": "art-akun-14",
    "category": "Akun & Profil",
    "title": "Membatalkan Pengajuan Penghapusan Akun Sebelum Tenggat Berakhir",
    "summary": "Jika Anda berubah pikiran setelah menjadwalkan penutupan akun, pemulihan akun dapat dilakukan hanya dengan satu ketukan.",
    "steps": [
      {
        "step": 1,
        "title": "Masuk Kembali ke Akun Terjadwal",
        "description": "Login menggunakan email dan kata sandi akun Anda sebelum tanggal penghapusan yang tertera.",
        "keywords": [
          "Batalkan Hapus Akun",
          "Reaktivasi"
        ]
      },
      {
        "step": 2,
        "title": "Tekan Tombol Batalkan Penghapusan",
        "description": "Buka Pengaturan > Akun & Keamanan lalu tekan Batalkan Penghapusan Akun untuk mengaktifkan kembali seluruh layanan.",
        "keywords": [
          "Pemulihan Akun",
          "Reaktivasi"
        ]
      }
    ]
  },
  {
    "id": "art-akun-15",
    "category": "Akun & Profil",
    "title": "Mengunduh Salinan Arsip Data Pribadi dan Aktivitas Akun",
    "summary": "Fitur ekspor data memungkinkan Anda menyimpan cadangan riwayat tontonan, komentar, dan metadata video dalam format JSON atau CSV.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Menu Privasi & Data",
        "description": "Navigasikan ke Pengaturan > Privasi & Data dan pilih opsi Ekspor Data Saya.",
        "keywords": [
          "Ekspor Data",
          "Arsip Pribadi"
        ]
      },
      {
        "step": 2,
        "title": "Pilih Kategori Data dan Unduh Berkas",
        "description": "Centang data yang ingin diunduh lalu tekan Buat Arsip. Tautan unduhan akan dikirim ke email terverifikasi Anda.",
        "keywords": [
          "JSON",
          "CSV",
          "Unduh Arsip"
        ]
      }
    ]
  },
  {
    "id": "art-akun-16",
    "category": "Akun & Profil",
    "title": "Menautkan dan Mengganti Alamat Email Utama pada Akun KuroTube",
    "summary": "Mengganti email utama ke alamat baru memastikan seluruh notifikasi penting tetap sampai apabila email lama sudah tidak aktif.",
    "steps": [
      {
        "step": 1,
        "title": "Masuk ke Pengaturan Akun & Keamanan",
        "description": "Buka Pengaturan dan pilih kolom Email Terdaftar di bagian atas tab Akun & Keamanan.",
        "keywords": [
          "Ganti Email",
          "Email Utama"
        ]
      },
      {
        "step": 2,
        "title": "Verifikasi Kepemilikan Email Lama dan Baru",
        "description": "Konfirmasi perubahan melalui OTP yang dikirim ke email lama, lalu klik tautan aktivasi di kotak masuk email baru.",
        "keywords": [
          "Verifikasi Email Baru",
          "OTP"
        ]
      }
    ]
  },
  {
    "id": "art-akun-17",
    "category": "Akun & Profil",
    "title": "Mengelola Status Aktif Profil dan Ketersediaan di Komunitas",
    "summary": "Pengguna dapat mengatur apakah indikator titik hijau status online pada avatar tampil kepada kreator dan teman komunitas.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Pengaturan Privasi Profil",
        "description": "Masuk ke Profil > Pengaturan > Privasi & Data.",
        "keywords": [
          "Status Online",
          "Privasi Profil"
        ]
      },
      {
        "step": 2,
        "title": "Matikan atau Nyalakan Indikator Kehadiran",
        "description": "Geser sakelar Tampilkan Status Online sesuai preferensi kenyamanan privasi Anda.",
        "keywords": [
          "Indikator Hijau",
          "Privasi"
        ]
      }
    ]
  },
  {
    "id": "art-akun-18",
    "category": "Akun & Profil",
    "title": "Sinkronisasi Profil dan Preferensi Lintas Ponsel dan Tablet",
    "summary": "Semua daftar putar, posisi pemutaran terakhir, dan pengaturan tampilan tersinkron otomatis saat Anda masuk pada perangkat lain.",
    "steps": [
      {
        "step": 1,
        "title": "Gunakan Akun Google atau Email yang Sama",
        "description": "Pastikan kedua perangkat login menggunakan ID akun KuroTube yang identik.",
        "keywords": [
          "Sinkronisasi",
          "Multi-Perangkat"
        ]
      },
      {
        "step": 2,
        "title": "Tarik Layar untuk Menyegarkan Data",
        "description": "Lakukan pull-to-refresh di halaman Profil atau Beranda agar progres tontonan terbaru langsung termuat.",
        "keywords": [
          "Pull to Refresh",
          "Progres Tontonan"
        ]
      }
    ]
  },
  {
    "id": "art-akun-19",
    "category": "Akun & Profil",
    "title": "Mengubah Kata Sandi Akun Secara Berkala di Pengaturan Keamanan",
    "summary": "Pembaruan kata sandi rutin membantu menjaga akun kreator tetap terlindungi dari kebocoran kredensial di layanan pihak ketiga.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Formulir Ubah Kata Sandi",
        "description": "Masuk ke Pengaturan > Akun & Keamanan dan temukan panel Ubah Kata Sandi.",
        "keywords": [
          "Ubah Kata Sandi",
          "Keamanan Akun"
        ]
      },
      {
        "step": 2,
        "title": "Masukkan Sandi Lama dan Sandi Baru",
        "description": "Ketikkan kata sandi saat ini, masukkan kata sandi baru minimal 8 karakter beserta konfirmasinya, lalu tekan Simpan.",
        "keywords": [
          "Sandi Lama",
          "Sandi Baru"
        ]
      }
    ]
  },
  {
    "id": "art-akun-20",
    "category": "Akun & Profil",
    "title": "Mengatur Penayangan Kartu Profil Publik pada Halaman Saluran",
    "summary": "Kartu profil publik menampilkan jumlah pelanggan, total video, dan deskripsi singkat yang dapat dilihat oleh setiap pengunjung.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Pratinjau Saluran Publik",
        "description": "Masuk ke Profil lalu ketuk tombol Lihat Saluran untuk meninjau tampilan kanal Anda dari sisi penonton.",
        "keywords": [
          "Lihat Saluran",
          "Kartu Profil"
        ]
      },
      {
        "step": 2,
        "title": "Sesuaikan Tata Letak dan Visibilitas",
        "description": "Gunakan pengaturan privasi untuk menentukan apakah daftar saluran langganan dan video disukai ditampilkan di tab publik.",
        "keywords": [
          "Tab Publik",
          "Visibilitas"
        ]
      }
    ]
  },
  {
    "id": "art-akun-21",
    "category": "Akun & Profil",
    "title": "Menambahkan Nomor Telepon Cadangan untuk Pemulihan Darurat",
    "summary": "Nomor telepon seluler aktif menjadi jalur cadangan cepat apabila Anda kehilangan akses ke kotak masuk email utama.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Pengaturan Keamanan Akun",
        "description": "Navigasikan ke Pengaturan > Akun & Keamanan lalu pilih opsi Nomor Pemulihan.",
        "keywords": [
          "Nomor Telepon",
          "Pemulihan Darurat"
        ]
      },
      {
        "step": 2,
        "title": "Verifikasi Kode SMS 6 Digit",
        "description": "Masukkan nomor dengan kode negara (+62) dan ketikkan kode SMS verifikasi yang diterima.",
        "keywords": [
          "Kode SMS",
          "Verifikasi +62"
        ]
      }
    ]
  },
  {
    "id": "art-akun-22",
    "category": "Akun & Profil",
    "title": "Menangani Notifikasi Akun Dibekukan Sementara (Account Suspension)",
    "summary": "Ketahui alasan pembekuan akun sementara dan cara mengajukan banding resmi apabila pembatasan terjadi karena kesalahan deteksi sistem.",
    "steps": [
      {
        "step": 1,
        "title": "Baca Alasan Pelanggaran di Kotak Pemberitahuan",
        "description": "Periksa detail alasan pembatasan akun yang dikirimkan ke email terdaftar atau banner notifikasi saat login.",
        "keywords": [
          "Akun Dibekukan",
          "Pelanggaran Pedoman"
        ]
      },
      {
        "step": 2,
        "title": "Ajukan Banding Melalui Formulir Dukungan",
        "description": "Klik tombol Ajukan Banding dan jelaskan kronologi secara jelas agar tim moderator meninjau ulang status akun Anda.",
        "keywords": [
          "Ajukan Banding",
          "Moderator"
        ]
      }
    ]
  },
  {
    "id": "art-akun-23",
    "category": "Akun & Profil",
    "title": "Mengatur Preferensi Zona Waktu dan Format Tanggal Jadwal Tayang",
    "summary": "Penyesuaian zona waktu memastikan hitung mundur Premiere anime dan rilis episode baru tampil akurat sesuai lokasi Anda.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Pengaturan Tampilan & Aplikasi",
        "description": "Masuk ke Pengaturan > Tampilan & Aplikasi dan temukan menu Zona Waktu.",
        "keywords": [
          "Zona Waktu",
          "WIB WITA WIT"
        ]
      },
      {
        "step": 2,
        "title": "Aktifkan Deteksi Otomatis Perangkat",
        "description": "Pilih Ikuti Zona Waktu Sistem atau tentukan zona secara manual seperti Asia/Jakarta (GMT+7).",
        "keywords": [
          "GMT+7",
          "Jadwal Premiere"
        ]
      }
    ]
  },
  {
    "id": "art-akun-24",
    "category": "Akun & Profil",
    "title": "Mengelola Akun Khusus Bisnis, Agensi VTuber, dan Label Musik",
    "summary": "Akun merek memungkinkan beberapa manajer mengelola satu saluran resmi tanpa membagikan kata sandi pemilik utama.",
    "steps": [
      {
        "step": 1,
        "title": "Konversi ke Saluran Merek di Studio",
        "description": "Buka Studio Kreator > Pengaturan Saluran > Izin Akses Tim.",
        "keywords": [
          "Akun Merek",
          "Agensi VTuber"
        ]
      },
      {
        "step": 2,
        "title": "Undang Manajer atau Editor Terpercaya",
        "description": "Masukkan alamat email anggota tim dan tentukan peran mereka sebagai Pengelola, Editor, atau Peninjau Analitik.",
        "keywords": [
          "Peran Tim",
          "Editor Saluran"
        ]
      }
    ]
  },
  {
    "id": "art-akun-25",
    "category": "Akun & Profil",
    "title": "Mengatasi Gagal Login Google One-Tap di Perangkat Android",
    "summary": "Jika dialog masuk Google tidak muncul atau gagal memuat akun, ikuti langkah pemecahan masalah Credential Manager berikut.",
    "steps": [
      {
        "step": 1,
        "title": "Pastikan Layanan Google Play Terpasang dan Aktif",
        "description": "Periksa pembaruan Google Play Services di perangkat Android Anda serta pastikan minimal satu akun Google sudah tertaut di sistem.",
        "keywords": [
          "Google Play Services",
          "One-Tap"
        ]
      },
      {
        "step": 2,
        "title": "Gunakan Login Email Alternatif",
        "description": "Jika kendala berlanjut pada perangkat non-GMS, gunakan tombol Masuk dengan Email & Kata Sandi pada halaman login.",
        "keywords": [
          "Login Alternatif",
          "Email Password"
        ]
      }
    ]
  },
  {
    "id": "art-akun-26",
    "category": "Akun & Profil",
    "title": "Keluar (Logout) dari Akun Secara Aman di Perangkat Bersama",
    "summary": "Selalu akhiri sesi login Anda setelah menggunakan ponsel atau tablet pinjaman agar riwayat dan saldo KuroCoin tetap aman.",
    "steps": [
      {
        "step": 1,
        "title": "Buka Menu Akun di Pojok Kanan Atas",
        "description": "Ketuk avatar profil Anda di header atau buka tab Profil di bilah navigasi bawah.",
        "keywords": [
          "Logout",
          "Perangkat Bersama"
        ]
      },
      {
        "step": 2,
        "title": "Pilih Keluar dan Bersihkan Cache Sesi",
        "description": "Tekan tombol Keluar (Sign Out). Aplikasi akan menghapus token sesi aktif dan kembali ke Mode Tamu.",
        "keywords": [
          "Sign Out",
          "Token Sesi"
        ]
      }
    ]
  }
];
