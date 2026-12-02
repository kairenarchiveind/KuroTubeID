import type { HelpTopic } from '../helpTopics';

export const walletTopics: HelpTopic[] = [
  {
    id: 'art-wallet-1',
    category: 'My KuroCoin & Monetisasi',
    title: 'Mengenal Mata Uang Digital My KuroCoin dan Nilai Tukarnya',
    titleEn: 'Understanding My KuroCoin Digital Currency and Exchange Rate',
    summary:
      'KuroCoin adalah mata uang digital resmi di KuroTube dengan nilai tetap 1 KuroCoin setara Rp 1.000 (atau $0.10) untuk transaksi dukungan kreator.',
    summaryEn:
      'KuroCoin is KuroTube\'s official digital currency, fixed at 1 KuroCoin = Rp 1,000 (or $0.10) for creator support transactions.',
    steps: [
      {
        step: 1,
        title: 'Akses Menu Dompet My KuroCoin',
        titleEn: 'Open My KuroCoin Wallet',
        description:
          'Buka bilah menu samping (Drawer) atau Sidebar lalu pilih menu My KuroCoin.',
        descriptionEn:
          'Open the navigation Drawer or Sidebar and select My KuroCoin.',
        keywords: ['My KuroCoin', 'Nilai Tukar'],
        keywordsEn: ['My KuroCoin', 'Exchange Rate'],
      },
      {
        step: 2,
        title: 'Pantau Saldo Aktif dan Riwayat Bulanan',
        titleEn: 'Monitor Active Balance and Monthly History',
        description:
          'Pada dasbor dompet, Anda dapat melihat Total KuroCoin, Saldo Dapat Ditarik, serta Saldo Sedang Ditinjau.',
        descriptionEn:
          'On the wallet dashboard, view Total KuroCoin, Withdrawable Balance, and Balance Under Review.',
        keywords: ['Total KuroCoin', 'Saldo Dapat Ditarik'],
        keywordsEn: ['Total KuroCoin', 'Withdrawable Balance'],
      },
    ],
  },
  {
    id: 'art-wallet-2',
    category: 'My KuroCoin & Monetisasi',
    title: 'Cara Membeli (Top Up) Paket KuroCoin Melalui Halaman Dompet',
    titleEn: 'How to Top Up KuroCoin Bundles from the Wallet Page',
    summary:
      'Isi saldo KuroCoin Anda dengan memilih paket nominal yang dilengkapi bonus koin tambahan untuk mengirim gift dan berlangganan VIP.',
    summaryEn:
      'Top up your KuroCoin balance with tiered bundles that include bonus coins for sending gifts and subscribing to VIP channels.',
    steps: [
      {
        step: 1,
        title: 'Tekan Tombol Beli KuroCoin di Dompet',
        titleEn: 'Tap Buy Coins in the Wallet',
        description:
          'Masuk ke halaman My KuroCoin lalu ketuk tombol Beli Coin.',
        descriptionEn:
          'Open the My KuroCoin page and tap the Buy Coins button.',
        keywords: ['Top Up', 'Beli Coin'],
        keywordsEn: ['Top Up', 'Buy Coins'],
      },
      {
        step: 2,
        title: 'Pilih Paket Koin dan Metode Pembayaran',
        titleEn: 'Choose Coin Bundle and Payment Method',
        description:
          'Pilih paket nominal yang sesuai, tentukan metode pembayaran QRIS atau E-Wallet, lalu selesaikan konfirmasi.',
        descriptionEn:
          'Select your desired bundle, choose QRIS or an E-Wallet payment method, and confirm.',
        keywords: ['Paket Koin', 'Bonus KuroCoin'],
        keywordsEn: ['Coin Bundle', 'Bonus KuroCoin'],
      },
    ],
  },
  {
    id: 'art-wallet-3',
    category: 'My KuroCoin & Monetisasi',
    title: 'Panduan Pembayaran Top Up Menggunakan Kode QRIS Dinamis',
    titleEn: 'Guide to Top-Up Payments Using Dynamic QRIS Codes',
    summary:
      'Sistem Dynamic QRIS KuroTube menghasilkan kode QR unik per transaksi yang dapat dipindai dari seluruh aplikasi perbankan dan dompet digital Indonesia.',
    summaryEn:
      'KuroTube\'s Dynamic QRIS system generates a unique QR code per transaction compatible with Indonesian banking apps and e-wallets.',
    steps: [
      {
        step: 1,
        title: 'Pilih Metode QRIS saat Checkout',
        titleEn: 'Choose QRIS at Checkout',
        description:
          'Pada modal pemilihan pembayaran Top Up, pilih opsi QRIS untuk memunculkan kode QR dinamis beserta nominal pasti.',
        descriptionEn:
          'In the Top Up payment modal, select QRIS to generate a dynamic QR code with the exact payable amount.',
        keywords: ['QRIS Dinamis', 'Scan QR'],
        keywordsEn: ['Dynamic QRIS', 'Scan QR'],
      },
      {
        step: 2,
        title: 'Pindai atau Unduh Gambar QR Sebelum Kedaluwarsa',
        titleEn: 'Scan or Save the QR Image Before Expiration',
        description:
          'Pindai kode QR menggunakan aplikasi mobile banking atau e-wallet Anda dalam batas waktu pembayaran yang tertera.',
        descriptionEn:
          'Scan the QR code using your mobile banking or e-wallet app within the displayed payment countdown.',
        keywords: ['Mobile Banking', 'Batas Waktu'],
        keywordsEn: ['Mobile Banking', 'Payment Window'],
      },
    ],
  },
  {
    id: 'art-wallet-4',
    category: 'My KuroCoin & Monetisasi',
    title: 'Tata Cara Transaksi Top Up Menggunakan Dompet Digital GoPay',
    titleEn: 'How to Top Up Using GoPay Digital Wallet',
    summary:
      'Selesaikan pengisian KuroCoin secara cepat menggunakan akun GoPay yang sudah terpasang di ponsel Android Anda.',
    summaryEn:
      'Complete KuroCoin top-ups quickly using the GoPay account linked on your Android phone.',
    steps: [
      {
        step: 1,
        title: 'Pilih GoPay di Daftar Metode Pembayaran',
        titleEn: 'Select GoPay from Payment Methods',
        description:
          'Pada layar pembelian KuroCoin, pilih logo GoPay lalu tekan Lanjutkan Pembayaran.',
        descriptionEn:
          'On the KuroCoin checkout screen, choose GoPay and tap Continue to Payment.',
        keywords: ['GoPay', 'Pembayaran Instan'],
        keywordsEn: ['GoPay', 'Instant Payment'],
      },
      {
        step: 2,
        title: 'Otorisasi PIN di Aplikasi Gojek',
        titleEn: 'Authorize with Your Gojek PIN',
        description:
          'Konfirmasi rincian tagihan yang muncul lalu masukkan PIN GoPay Anda hingga status transaksi berubah Selesai.',
        descriptionEn:
          'Confirm the invoice breakdown and enter your GoPay PIN until the transaction status updates to Completed.',
        keywords: ['PIN GoPay', 'Konfirmasi Tagihan'],
        keywordsEn: ['GoPay PIN', 'Confirm Charge'],
      },
    ],
  },
  {
    id: 'art-wallet-5',
    category: 'My KuroCoin & Monetisasi',
    title: 'Tata Cara Transaksi Top Up Menggunakan Dompet Digital DANA',
    titleEn: 'How to Top Up Using DANA Digital Wallet',
    summary:
      'Gunakan saldo DANA atau kartu bank tertaut di akun DANA Anda untuk membeli paket KuroCoin tanpa biaya tersembunyi.',
    summaryEn:
      'Use your DANA balance or linked bank card inside DANA to buy KuroCoin bundles with zero hidden fees.',
    steps: [
      {
        step: 1,
        title: 'Pilih Metode Pembayaran DANA',
        titleEn: 'Choose DANA Payment Method',
        description:
          'Ketuk opsi DANA pada jendela pembayaran My KuroCoin.',
        descriptionEn:
          'Tap DANA in the My KuroCoin payment selector.',
        keywords: ['DANA', 'Checkout'],
        keywordsEn: ['DANA', 'Checkout'],
      },
      {
        step: 2,
        title: 'Verifikasi Nomor dan PIN DANA',
        titleEn: 'Verify Phone Number and DANA PIN',
        description:
          'Ikuti pengalihan aman ke laman pembayaran DANA dan selesaikan verifikasi PIN untuk menerima koin instan.',
        descriptionEn:
          'Follow the secure redirect to DANA checkout and confirm your PIN to receive coins instantly.',
        keywords: ['PIN DANA', 'Koin Instan'],
        keywordsEn: ['DANA PIN', 'Instant Coins'],
      },
    ],
  },
  {
    id: 'art-wallet-6',
    category: 'My KuroCoin & Monetisasi',
    title: 'Tata Cara Transaksi Top Up Menggunakan Dompet Digital OVO',
    titleEn: 'How to Top Up Using OVO Digital Wallet',
    summary:
      'Lakukan pembayaran pembelian KuroCoin memakai nomor ponsel terdaftar OVO melalui notifikasi push aplikasi OVO.',
    summaryEn:
      'Pay for KuroCoin bundles using your OVO-registered phone number via OVO push notification approval.',
    steps: [
      {
        step: 1,
        title: 'Pilih OVO dan Masukkan Nomor Ponsel Terdaftar',
        titleEn: 'Select OVO and Enter Registered Phone Number',
        description:
          'Pilih OVO di layar pembayaran lalu ketik nomor HP yang terhubung dengan akun OVO Anda.',
        descriptionEn:
          'Select OVO on the payment screen and enter the mobile number linked to your OVO account.',
        keywords: ['OVO', 'Notifikasi Push'],
        keywordsEn: ['OVO', 'Push Notification'],
      },
      {
        step: 2,
        title: 'Konfirmasi Tagihan di Aplikasi OVO dalam 60 Detik',
        titleEn: 'Approve Payment in the OVO App Within 60 Seconds',
        description:
          'Buka notifikasi OVO yang masuk di ponsel Anda dan tekan Bayar sebelum batas waktu habis.',
        descriptionEn:
          'Open the incoming OVO push alert on your phone and tap Pay before the 60-second timer expires.',
        keywords: ['Konfirmasi OVO', '60 Detik'],
        keywordsEn: ['Confirm OVO', '60 Seconds'],
      },
    ],
  },
  {
    id: 'art-wallet-7',
    category: 'My KuroCoin & Monetisasi',
    title: 'Tata Cara Transaksi Top Up Menggunakan ShopeePay dan LinkAja',
    titleEn: 'How to Top Up Using ShopeePay and LinkAja',
    summary:
      'Dukung kreator anime favorit Anda menggunakan saldo ShopeePay maupun LinkAja secara praktis langsung dari halaman dompet.',
    summaryEn:
      'Support your favorite anime creators seamlessly using your ShopeePay or LinkAja balance directly from the wallet.',
    steps: [
      {
        step: 1,
        title: 'Pilih Logo ShopeePay atau LinkAja',
        titleEn: 'Select ShopeePay or LinkAja Logo',
        description:
          'Pada formulir Top Up KuroCoin, ketuk metode ShopeePay atau LinkAja lalu tekan Bayar Sekarang.',
        descriptionEn:
          'In the KuroCoin Top Up form, tap ShopeePay or LinkAja and press Pay Now.',
        keywords: ['ShopeePay', 'LinkAja'],
        keywordsEn: ['ShopeePay', 'LinkAja'],
      },
      {
        step: 2,
        title: 'Selesaikan Pembayaran di Aplikasi Dompet Terkait',
        titleEn: 'Complete Payment in the Linked Wallet App',
        description:
          'Masukkan PIN keamanan e-wallet Anda lalu kembali ke aplikasi KuroTube untuk melihat pembaruan saldo.',
        descriptionEn:
          'Enter your e-wallet security PIN and return to KuroTube to see your updated balance.',
        keywords: ['PIN Keamanan', 'Pembaruan Saldo'],
        keywordsEn: ['Security PIN', 'Balance Update'],
      },
    ],
  },
  {
    id: 'art-wallet-8',
    category: 'My KuroCoin & Monetisasi',
    title: 'Mengirimkan Gift Animasi dan Stiker Dukungan saat Siaran Langsung',
    titleEn: 'Sending Animated Gifts and Support Stickers During Live Streams',
    summary:
      'Tunjukkan dukungan nyata kepada streamer dan kreator anime saat live dengan mengirim hadiah animasi berhadiah KuroCoin.',
    summaryEn:
      'Show direct appreciation to streamers and anime creators during live broadcasts with animated KuroCoin gifts.',
    steps: [
      {
        step: 1,
        title: 'Ketuk Ikon Kotak Kado di Kolom Live Chat',
        titleEn: 'Tap the Gift Box Icon in Live Chat',
        description:
          'Saat menonton Live Streaming atau Premiere, tekan ikon hadiah di sisi kanan kotak ketik obrolan.',
        descriptionEn:
          'While watching a Live Stream or Premiere, tap the gift icon beside the live chat input.',
        keywords: ['Gift Animasi', 'Live Chat'],
        keywordsEn: ['Animated Gift', 'Live Chat'],
      },
      {
        step: 2,
        title: 'Pilih Jenis Gift dan Konfirmasi Kirim',
        titleEn: 'Pick a Gift and Confirm Send',
        description:
          'Pilih gift sesuai nominal KuroCoin lalu ketuk Kirim. Animasi spesial akan tampil di layar seluruh penonton.',
        descriptionEn:
          'Select a gift tier in KuroCoin and tap Send. A special animation plays on screen for everyone watching.',
        keywords: ['Kirim Gift', 'Dukungan Kreator'],
        keywordsEn: ['Send Gift', 'Creator Support'],
      },
    ],
  },
  {
    id: 'art-wallet-9',
    category: 'My KuroCoin & Monetisasi',
    title: 'Mengirim Pesan Sorotan Berwarna (Super Danmaku) di Video & Live',
    titleEn: 'Sending Highlighted Super Danmaku Messages in Videos & Live',
    summary:
      'Pesan sorotan membuat pertanyaan atau apresiasi Anda tetap menempel di bagian atas ruang obrolan dengan warna latar mencolok.',
    summaryEn:
      'Super Danmaku pins your question or shout-out to the top of chat with a vibrant highlighted background.',
    steps: [
      {
        step: 1,
        title: 'Pilih Opsi Pesan Sorotan di Menu Dukungan',
        titleEn: 'Choose Highlight Message in Support Menu',
        description:
          'Ketuk ikon KuroCoin di bilah Live Chat lalu pilih Pesan Sorotan.',
        descriptionEn:
          'Tap the KuroCoin icon in the Live Chat bar and select Super Danmaku / Highlight Message.',
        keywords: ['Super Danmaku', 'Pesan Sorotan'],
        keywordsEn: ['Super Danmaku', 'Highlight Message'],
      },
      {
        step: 2,
        title: 'Tulis Pesan, Tentukan Tingkatan Warna, dan Kirim',
        titleEn: 'Write Message, Choose Color Tier, and Send',
        description:
          'Semakin tinggi nominal KuroCoin yang dipilih, semakin lama pesan Anda disematkan di atas obrolan.',
        descriptionEn:
          'Higher KuroCoin tiers keep your highlighted message pinned at the top of chat for longer.',
        keywords: ['Tingkatan Warna', 'Sematkan Pesan'],
        keywordsEn: ['Color Tier', 'Pin Message'],
      },
    ],
  },
  {
    id: 'art-wallet-10',
    category: 'My KuroCoin & Monetisasi',
    title: 'Berlangganan Keanggotaan Saluran VIP (Channel Membership)',
    titleEn: 'Subscribing to VIP Channel Memberships',
    summary:
      'Dapatkan akses video khusus anggota, lencana kesetiaan di samping nama Anda, dan paket stiker khusus kreator lewat langganan bulanan.',
    summaryEn:
      'Unlock members-only videos, loyalty badges beside your name, and exclusive creator sticker packs through monthly memberships.',
    steps: [
      {
        step: 1,
        title: 'Ketuk Tombol Gabung (Join) di Halaman Saluran',
        titleEn: 'Tap the Join Button on a Channel Page',
        description:
          'Buka kanal kreator favorit Anda lalu tekan tombol Gabung di sebelah tombol Berlangganan.',
        descriptionEn:
          'Visit your favorite creator\'s channel and tap Join next to the Subscribe button.',
        keywords: ['Membership VIP', 'Tombol Gabung'],
        keywordsEn: ['VIP Membership', 'Join Button'],
      },
      {
        step: 2,
        title: 'Pilih Tingkatan VIP dan Konfirmasi KuroCoin',
        titleEn: 'Select VIP Tier and Confirm with KuroCoin',
        description:
          'Tinjau keuntungan tiap tingkatan (Tier) dan konfirmasikan pembayaran bulanan menggunakan saldo KuroCoin.',
        descriptionEn:
          'Review each Tier\'s perks and confirm monthly billing using your KuroCoin balance.',
        keywords: ['Tier VIP', 'Video Khusus Anggota'],
        keywordsEn: ['VIP Tier', 'Members-Only Videos'],
      },
    ],
  },
  {
    id: 'art-wallet-11',
    category: 'My KuroCoin & Monetisasi',
    title: 'Syarat dan Ketentuan Kelayakan Monetisasi bagi Kreator KuroTube',
    titleEn: 'Monetization Eligibility Requirements for KuroTube Creators',
    summary:
      'Ketahui ambang batas pelanggan, jam tonton, serta kepatuhan pedoman agar saluran Anda dapat mengaktifkan pendapatan KuroCoin.',
    summaryEn:
      'Learn the subscriber thresholds, watch-hour targets, and policy requirements needed to enable KuroCoin monetization.',
    steps: [
      {
        step: 1,
        title: 'Penuhi Ambang Batas 1.000 Pelanggan dan Jam Tonton',
        titleEn: 'Meet the 1,000 Subscriber and Watch-Hour Threshold',
        description:
          'Capai minimal 1.000 pelanggan serta 4.000 jam tonton video reguler atau 3 juta tayangan KuroShorts dalam 90 hari.',
        descriptionEn:
          'Reach at least 1,000 subscribers along with 4,000 regular watch hours or 3 million KuroShorts views in 90 days.',
        keywords: ['Syarat Monetisasi', '4.000 Jam Tonton'],
        keywordsEn: ['Monetization Requirements', '4,000 Watch Hours'],
      },
      {
        step: 2,
        title: 'Ajukan Peninjauan di Menu Penghasilan Studio',
        titleEn: 'Apply for Review in Studio Earn Tab',
        description:
          'Aktifkan 2FA, pastikan bebas teguran pedoman, lalu tekan Daftar Sekarang di tab Monetisasi Studio.',
        descriptionEn:
          'Enable 2FA, maintain zero active policy strikes, and tap Apply Now in the Studio Monetization tab.',
        keywords: ['Peninjauan Monetisasi', 'Studio Kreator'],
        keywordsEn: ['Monetization Review', 'Creator Studio'],
      },
    ],
  },
  {
    id: 'art-wallet-12',
    category: 'My KuroCoin & Monetisasi',
    title: 'Perbedaan Saldo Dapat Ditarik dan Saldo Sedang Ditinjau di Dompet',
    titleEn: 'Withdrawable Balance vs. Balance Under Review Explained',
    summary:
      'Pahami mengapa sebagian royalti atau hadiah yang baru masuk berstatus Ditinjau sebelum berpindah ke saldo siap cair.',
    summaryEn:
      'Understand why newly received gifts or royalties temporarily show as Under Review before moving to Withdrawable Balance.',
    steps: [
      {
        step: 1,
        title: 'Cek Rincian Saldo di Halaman My KuroCoin',
        titleEn: 'Check Balance Breakdown in My KuroCoin',
        description:
          'Perhatikan dua kartu status utama: KuroCoin Dapat Ditarik dan KuroCoin Sedang Ditinjau.',
        descriptionEn:
          'Check the two main balance cards: Withdrawable KuroCoin and KuroCoin Under Review.',
        keywords: ['Saldo Ditinjau', 'Kliring Keamanan'],
        keywordsEn: ['Under Review', 'Security Clearing'],
      },
      {
        step: 2,
        title: 'Tunggu Masa Kliring Keamanan 3x24 Jam',
        titleEn: 'Wait for the 72-Hour Security Clearing Window',
        description:
          'Pendapatan baru menjalani verifikasi anti-penipuan selama 1-3 hari kerja sebelum otomatis masuk ke Saldo Dapat Ditarik.',
        descriptionEn:
          'New creator earnings undergo anti-fraud verification for 1–3 business days before clearing into Withdrawable Balance.',
        keywords: ['Verifikasi Royalti', 'Siap Cair'],
        keywordsEn: ['Royalty Verification', 'Ready to Withdraw'],
      },
    ],
  },
  {
    id: 'art-wallet-13',
    category: 'My KuroCoin & Monetisasi',
    title: 'Prosedur Penarikan Saldo (Withdrawal) KuroCoin ke Rekening Bank Lokal',
    titleEn: 'Withdrawing KuroCoin Balance to a Local Bank Account',
    summary:
      'Cairkan pendapatan KuroCoin Anda menjadi Rupiah langsung ke rekening bank nasional Indonesia dalam waktu 1x24 jam kerja.',
    summaryEn:
      'Cash out your KuroCoin creator earnings directly into your bank account within 1 business day.',
    prerequisites: 'Saldo Dapat Ditarik memenuhi batas minimal penarikan dan identitas KYC sudah terverifikasi.',
    prerequisitesEn: 'Withdrawable Balance meets the minimum payout threshold and KYC identity verification is complete.',
    steps: [
      {
        step: 1,
        title: 'Tekan Tombol Tarik Saldo di Halaman My KuroCoin',
        titleEn: 'Tap Withdraw in My KuroCoin',
        description:
          'Buka menu My KuroCoin lalu pilih tombol Tarik Saldo.',
        descriptionEn:
          'Open My KuroCoin and tap the Withdraw button.',
        keywords: ['Withdrawal', 'Tarik Saldo'],
        keywordsEn: ['Withdrawal', 'Cash Out'],
      },
      {
        step: 2,
        title: 'Masukkan Jumlah Koin dan Rekening Bank Tujuan',
        titleEn: 'Enter Coin Amount and Destination Bank Account',
        description:
          'Pilih bank tujuan (BCA, Mandiri, BRI, BNI, dll), masukkan nomor rekening atas nama Anda sendiri, dan konfirmasi.',
        descriptionEn:
          'Select your bank (BCA, Mandiri, BRI, BNI, etc.), enter an account registered under your own name, and confirm.',
        keywords: ['Rekening Bank', 'Kliring Rupiah'],
        keywordsEn: ['Bank Account', 'Payout Clearing'],
      },
    ],
  },
  {
    id: 'art-wallet-14',
    category: 'My KuroCoin & Monetisasi',
    title: 'Prosedur Pencairan Saldo KuroCoin ke Akun E-Wallet Terverifikasi',
    titleEn: 'Withdrawing KuroCoin Balance to a Verified E-Wallet',
    summary:
      'Selain transfer bank, kreator juga dapat mencairkan penghasilan langsung ke saldo GoPay, DANA, atau OVO.',
    summaryEn:
      'In addition to bank transfers, creators can cash out earnings directly to GoPay, DANA, or OVO.',
    steps: [
      {
        step: 1,
        title: 'Pilih Kategori E-Wallet pada Formulir Tarik Saldo',
        titleEn: 'Choose E-Wallet in the Withdrawal Form',
        description:
          'Di halaman penarikan My KuroCoin, ubah metode tujuan menjadi E-Wallet.',
        descriptionEn:
          'On the My KuroCoin withdrawal screen, switch the payout method to E-Wallet.',
        keywords: ['Cairkan ke E-Wallet', 'GoPay DANA OVO'],
        keywordsEn: ['E-Wallet Payout', 'GoPay DANA OVO'],
      },
      {
        step: 2,
        title: 'Verifikasi Nomor HP Pemilik Akun',
        titleEn: 'Verify Account Holder Phone Number',
        description:
          'Pastikan akun e-wallet sudah berstatus premium/terverifikasi penuh agar limit pencairan tidak tertolak.',
        descriptionEn:
          'Ensure your e-wallet account is fully verified/upgraded so payout limits are not rejected.',
        keywords: ['Akun Premium', 'Nomor HP'],
        keywordsEn: ['Verified Wallet', 'Phone Number'],
      },
    ],
  },
  {
    id: 'art-wallet-15',
    category: 'My KuroCoin & Monetisasi',
    title: 'Verifikasi Identitas (KYC) Kreator Sebelum Penarikan Dana Pertama',
    titleEn: 'Creator Identity Verification (KYC) Before First Payout',
    summary:
      'Proses verifikasi identitas melindungi akun kreator dari pencairan ilegal dan memenuhi regulasi keuangan digital.',
    summaryEn:
      'Identity verification protects creator earnings against unauthorized withdrawals and complies with financial regulations.',
    steps: [
      {
        step: 1,
        title: 'Buka Formulir Verifikasi KYC di Pengaturan Dompet',
        titleEn: 'Open the KYC Form in Wallet Settings',
        description:
          'Masuk ke My KuroCoin > Verifikasi Identitas Kreator.',
        descriptionEn:
          'Go to My KuroCoin > Creator Identity Verification.',
        keywords: ['KYC Kreator', 'Keamanan Dana'],
        keywordsEn: ['Creator KYC', 'Funds Security'],
      },
      {
        step: 2,
        title: 'Unggah Dokumen Identitas Resmi yang Jelas',
        titleEn: 'Upload a Clear Government-Issued ID',
        description:
          'Foto KTP atau paspor dengan pencahayaan terang beserta verifikasi swafoto singkat. Proses tinjauan selesai dalam 24 jam.',
        descriptionEn:
          'Capture your ID card or passport in bright lighting along with a quick selfie check. Reviews complete within 24 hours.',
        keywords: ['Verifikasi KTP', 'Swafoto'],
        keywordsEn: ['ID Verification', 'Selfie Check'],
      },
    ],
  },
  {
    id: 'art-wallet-16',
    category: 'My KuroCoin & Monetisasi',
    title: 'Membaca Rincian Riwayat Transaksi Bulanan dan Unduh Invoice Resmi',
    titleEn: 'Viewing Monthly Transaction History and Official Invoices',
    summary:
      'Lacak seluruh pemasukan dan pengeluaran koin per bulan serta buka struk invoice digital lengkap dengan nomor pesanan.',
    summaryEn:
      'Track all incoming and outgoing KuroCoin activity by month and open digital invoices complete with order numbers.',
    steps: [
      {
        step: 1,
        title: 'Pilih Periode Bulan di Rincian KuroCoin Bulanan',
        titleEn: 'Select a Month Under Monthly KuroCoin Summary',
        description:
          'Pada halaman My KuroCoin, ketuk pemilih bulan atau tombol Lihat Semua Bulan untuk melihat histori lengkap.',
        descriptionEn:
          'On the My KuroCoin page, tap the month selector or View All Months to inspect your complete ledger.',
        keywords: ['Riwayat Bulanan', 'Filter Pemasukan'],
        keywordsEn: ['Monthly History', 'Income Filter'],
      },
      {
        step: 2,
        title: 'Ketuk Baris Transaksi untuk Membuka Invoice',
        titleEn: 'Tap Any Transaction Row to View Invoice',
        description:
          'Ketuk item transaksi mana saja untuk menampilkan modal Invoice Transaksi Resmi lengkap dengan nomor pesanan dan status.',
        descriptionEn:
          'Tap any transaction row to open the Official Transaction Invoice modal with full order ID and status.',
        keywords: ['Invoice Resmi', 'Nomor Pesanan'],
        keywordsEn: ['Official Invoice', 'Order Number'],
      },
    ],
  },
  {
    id: 'art-wallet-17',
    category: 'My KuroCoin & Monetisasi',
    title: 'Menangani Status Pembelian KuroCoin Tertunda atau Saldo Belum Masuk',
    titleEn: 'Resolving Pending KuroCoin Purchases or Missing Balance',
    summary:
      'Jika dana di rekening/e-wallet sudah terpotong tetapi KuroCoin belum bertambah, ikuti langkah pengecekan sinkronisasi berikut.',
    summaryEn:
      'If your bank or e-wallet was debited but your KuroCoin balance hasn\'t updated yet, follow these sync checks.',
    steps: [
      {
        step: 1,
        title: 'Tunggu 5 Menit dan Segarkan Halaman Dompet',
        titleEn: 'Wait 5 Minutes and Refresh the Wallet Page',
        description:
          'Tutup lalu buka kembali halaman My KuroCoin sambil memastikan nomor pesanan tercatat di riwayat transaksi.',
        descriptionEn:
          'Reopen My KuroCoin and check whether the order number appears in your transaction history.',
        keywords: ['Saldo Belum Masuk', 'Transaksi Tertunda'],
        keywordsEn: ['Missing Balance', 'Pending Order'],
      },
      {
        step: 2,
        title: 'Hubungi Dukungan dengan Bukti Invoice',
        titleEn: 'Contact Support with Your Payment Receipt',
        description:
          'Jika lebih dari 15 menit belum masuk, kirimkan nomor pesanan dan screenshot bukti bayar melalui formulir Pusat Bantuan.',
        descriptionEn:
          'If coins haven\'t arrived after 15 minutes, submit the order number and payment screenshot via Help Center.',
        keywords: ['Bukti Bayar', 'Dukungan Pembayaran'],
        keywordsEn: ['Payment Receipt', 'Billing Support'],
      },
    ],
  },
  {
    id: 'art-wallet-18',
    category: 'My KuroCoin & Monetisasi',
    title: 'Kebijakan Pengembalian Dana (Refund) dan Transaksi Tidak Sah',
    titleEn: 'Refund Policy and Unauthorized Transaction Disputes',
    summary:
      'Pelajari kondisi yang memenuhi syarat untuk pengembalian dana pembelian koin serta cara melapor apabila terjadi penyalahgunaan akun.',
    summaryEn:
      'Learn which coin purchases qualify for refunds and how to report unauthorized account charges.',
    steps: [
      {
        step: 1,
        title: 'Pastikan Koin Belum Digunakan',
        titleEn: 'Confirm Coins Remain Unused',
        description:
          'Permintaan pengembalian dana dapat diajukan maksimal 48 jam setelah pembelian selama koin masih utuh di saldo.',
        descriptionEn:
          'Refund requests may be filed within 48 hours of purchase provided the coin balance remains untouched.',
        keywords: ['Refund KuroCoin', '48 Jam'],
        keywordsEn: ['KuroCoin Refund', '48 Hours'],
      },
      {
        step: 2,
        title: 'Ajukan Tiket Pengembalian di Pusat Bantuan',
        titleEn: 'Submit a Refund Ticket in Help Center',
        description:
          'Sertakan ID Transaksi serta alasan pengajuan agar tim keuangan meninjau kelayakan refund.',
        descriptionEn:
          'Include the Transaction ID and reason so our billing team can review refund eligibility.',
        keywords: ['ID Transaksi', 'Tim Keuangan'],
        keywordsEn: ['Transaction ID', 'Billing Team'],
      },
    ],
  },
  {
    id: 'art-wallet-19',
    category: 'My KuroCoin & Monetisasi',
    title: 'Memahami Ketentuan Batas Minimum, Biaya Kliring, dan Pajak Penarikan',
    titleEn: 'Understanding Minimum Payouts, Clearing Fees, and Withdrawal Taxes',
    summary:
      'Ketahui nominal minimal penarikan saldo serta rincian potongan biaya layanan atau administrasi perbankan sebelum mencairkan dana.',
    summaryEn:
      'Review minimum withdrawal amounts and transparent clearing or bank fee breakdowns before initiating a payout.',
    steps: [
      {
        step: 1,
        title: 'Cek Ringkasan Rincian Sebelum Konfirmasi Tarik Saldo',
        titleEn: 'Inspect the Summary Before Confirming Withdrawal',
        description:
          'Pada formulir Tarik Saldo, sistem menampilkan secara transparan jumlah kotor, biaya kliring, dan nilai bersih diterima.',
        descriptionEn:
          'The Withdraw form clearly breaks down gross amount, clearing fee, and net payout before confirmation.',
        keywords: ['Minimum Penarikan', 'Biaya Kliring'],
        keywordsEn: ['Minimum Payout', 'Clearing Fee'],
      },
      {
        step: 2,
        title: 'Penuhi Ambang Batas Minimal 50 KuroCoin',
        titleEn: 'Meet the 50 KuroCoin Minimum Threshold',
        description:
          'Pastikan saldo dapat ditarik minimal 50 KuroCoin (Rp 50.000) agar tombol konfirmasi penarikan aktif.',
        descriptionEn:
          'Ensure your Withdrawable Balance is at least 50 KuroCoin (Rp 50,000 / $5.00) to enable payout confirmation.',
        keywords: ['50 KuroCoin', 'Nilai Bersih'],
        keywordsEn: ['50 KuroCoin', 'Net Payout'],
      },
    ],
  },
  {
    id: 'art-wallet-20',
    category: 'My KuroCoin & Monetisasi',
    title: 'Mengaktifkan PIN Keamanan Transaksi Khusus Dompet My KuroCoin',
    titleEn: 'Enabling a Dedicated Transaction Security PIN for My KuroCoin',
    summary:
      'Tambahkan lapisan PIN 6 digit setiap kali hendak mengirim gift bernilai besar, membeli koin, atau menarik saldo kreator.',
    summaryEn:
      'Add a 6-digit PIN requirement before sending high-value gifts, buying coins, or withdrawing creator payouts.',
    steps: [
      {
        step: 1,
        title: 'Buka Pengaturan Keamanan Dompet',
        titleEn: 'Open Wallet Security Settings',
        description:
          'Ketuk ikon roda gigi di pojok halaman My KuroCoin lalu pilih Atur PIN Dompet.',
        descriptionEn:
          'Tap the gear icon in My KuroCoin and select Set Wallet PIN.',
        keywords: ['PIN Dompet', 'Keamanan Transaksi'],
        keywordsEn: ['Wallet PIN', 'Transaction Security'],
      },
      {
        step: 2,
        title: 'Tetapkan 6 Digit PIN Unik',
        titleEn: 'Set a Unique 6-Digit PIN',
        description:
          'Masukkan kombinasi 6 angka yang tidak mudah ditebak serta hindari tanggal lahir untuk melindungi saldo Anda.',
        descriptionEn:
          'Choose a non-obvious 6-digit combination and avoid birthdates to keep your balance protected.',
        keywords: ['6 Digit PIN', 'Proteksi Saldo'],
        keywordsEn: ['6-Digit PIN', 'Balance Protection'],
      },
    ],
  },
  {
    id: 'art-wallet-21',
    category: 'My KuroCoin & Monetisasi',
    title: 'Memahami Skema Bagi Hasil Royalti Iklan dan Dukungan Penggemar',
    titleEn: 'Understanding Ad Revenue Share and Fan Support Splits',
    summary:
      'KuroTube memberikan porsi bagi hasil kompetitif kepada kreator atas iklan video, langganan VIP, serta gift KuroCoin.',
    summaryEn:
      'KuroTube offers creators a competitive revenue share across video ads, VIP memberships, and KuroCoin gifts.',
    steps: [
      {
        step: 1,
        title: 'Tinjau Persentase Pembagian Pendapatan di Studio',
        titleEn: 'Review Revenue Split Percentages in Studio',
        description:
          'Buka Studio Kreator > Penghasilan untuk membaca ringkasan rasio pendapatan bersih setiap fitur.',
        descriptionEn:
          'Open Creator Studio > Earn to inspect exact net revenue split ratios for each monetization stream.',
        keywords: ['Bagi Hasil', 'Royalti Iklan'],
        keywordsEn: ['Revenue Share', 'Ad Royalties'],
      },
      {
        step: 2,
        title: 'Pantau Estimasi Pendapatan Harian',
        titleEn: 'Monitor Daily Revenue Estimates',
        description:
          'Estimasi royalti diperbarui setiap 24 jam dan direkonsiliasi penuh pada akhir periode bulan kalender.',
        descriptionEn:
          'Estimated royalties update every 24 hours and finalize cleanly at the end of each calendar month.',
        keywords: ['Rekonsiliasi Bulanan', 'Penghasilan Bersih'],
        keywordsEn: ['Monthly Reconciliation', 'Net Earnings'],
      },
    ],
  },
  {
    id: 'art-wallet-22',
    category: 'My KuroCoin & Monetisasi',
    title: 'Membeli dan Mengirimkan Paket Stiker Anime Eksklusif dari Toko Komunitas',
    titleEn: 'Buying and Sending Exclusive Anime Sticker Packs from the Community Store',
    summary:
      'Gunakan saldo KuroCoin untuk membuka bundel stiker anime edisi terbatas yang dapat dipakai di seluruh kolom komentar KuroTube.',
    summaryEn:
      'Spend KuroCoin to unlock limited-edition anime sticker bundles usable across comment threads and live chats on KuroTube.',
    steps: [
      {
        step: 1,
        title: 'Buka Katalog Stiker di Menu Pemilih Stiker',
        titleEn: 'Open Sticker Catalog from the Sticker Picker',
        description:
          'Ketuk ikon stiker pada komentar lalu tekan ikon keranjang (+) untuk menjelajahi paket stiker premium.',
        descriptionEn:
          'Tap the sticker icon in comments and press the cart (+) button to browse premium packs.',
        keywords: ['Stiker Eksklusif', 'Toko Komunitas'],
        keywordsEn: ['Exclusive Stickers', 'Community Store'],
      },
      {
        step: 2,
        title: 'Tukar dengan KuroCoin dan Unduh Paket',
        titleEn: 'Redeem with KuroCoin and Download Pack',
        description:
          'Pilih bundel stiker favorit Anda, konfirmasikan pembelian KuroCoin, dan stiker langsung siap dipakai permanen.',
        descriptionEn:
          'Choose your favorite sticker pack, confirm the KuroCoin purchase, and start using them permanently.',
        keywords: ['Bundel Stiker', 'Tukar Koin'],
        keywordsEn: ['Sticker Bundle', 'Redeem Coins'],
      },
    ],
  },
  {
    id: 'art-wallet-23',
    category: 'My KuroCoin & Monetisasi',
    title: 'Mengelola Langganan VIP Aktif dan Membatalkan Perpanjangan Otomatis',
    titleEn: 'Managing Active VIP Memberships and Canceling Auto-Renewal',
    summary:
      'Lihat seluruh keanggotaan saluran yang sedang Anda ikuti dan hentikan perpanjangan bulan berikutnya kapan saja tanpa penalti.',
    summaryEn:
      'Review all active channel memberships and turn off next-month auto-renewal anytime without penalty.',
    steps: [
      {
        step: 1,
        title: 'Masuk ke Menu Langganan VIP di Halaman Dompet',
        titleEn: 'Open VIP Memberships in Your Wallet',
        description:
          'Buka My KuroCoin > Langganan Aktif atau buka tab Keanggotaan di Profil.',
        descriptionEn:
          'Go to My KuroCoin > Active Memberships or open the Memberships tab on your Profile.',
        keywords: ['Kelola Langganan', 'Perpanjangan Otomatis'],
        keywordsEn: ['Manage Memberships', 'Auto-Renewal'],
      },
      {
        step: 2,
        title: 'Pilih Batalkan Perpanjangan',
        titleEn: 'Select Cancel Renewal',
        description:
          'Ketuk saluran yang diinginkan lalu tekan Nonaktifkan Perpanjangan. Keuntungan VIP tetap aktif hingga akhir siklus tagihan.',
        descriptionEn:
          'Tap the channel and choose Disable Auto-Renewal. Your VIP perks remain active through the end of the current billing cycle.',
        keywords: ['Batalkan VIP', 'Siklus Tagihan'],
        keywordsEn: ['Cancel VIP', 'Billing Cycle'],
      },
    ],
  },
  {
    id: 'art-wallet-24',
    category: 'My KuroCoin & Monetisasi',
    title: 'Mengonversi Tampilan Nilai Mata Uang Dompet antara IDR dan USD',
    titleEn: 'Switching Wallet Display Currency Between IDR and USD',
    summary:
      'Tampilan estimasi nilai tukar KuroCoin otomatis menyesuaikan bahasa dan preferensi mata uang aplikasi Anda.',
    summaryEn:
      'Estimated KuroCoin fiat equivalents automatically adapt to your app language and currency preference.',
    steps: [
      {
        step: 1,
        title: 'Periksa Info Kurs di Halaman My KuroCoin',
        titleEn: 'Check Rate Info in My KuroCoin',
        description:
          'Ketuk ikon informasi (i) di header My KuroCoin untuk melihat padanan kurs Rp 1.000 maupun $0.10 per koin.',
        descriptionEn:
          'Tap the info (i) icon in the My KuroCoin header to view fixed equivalents of Rp 1,000 and $0.10 per coin.',
        keywords: ['Konversi IDR USD', 'Kurs Tetap'],
        keywordsEn: ['IDR USD Conversion', 'Fixed Rate'],
      },
      {
        step: 2,
        title: 'Ubah Preferensi Bahasa/Wilayah di Pengaturan',
        titleEn: 'Change Language or Currency Preference in Settings',
        description:
          'Beralih antara Bahasa Indonesia dan English di Pengaturan > Tampilan untuk mengganti format mata uang utama.',
        descriptionEn:
          'Switch between English and Indonesian in Settings > Display & Language to update the primary display currency.',
        keywords: ['Format Mata Uang', 'Pengaturan Wilayah'],
        keywordsEn: ['Currency Format', 'Region Settings'],
      },
    ],
  },
  {
    id: 'art-wallet-25',
    category: 'My KuroCoin & Monetisasi',
    title: 'Mengklaim Hadiah Event Musiman dan Kode Voucher Bonus KuroCoin',
    titleEn: 'Claiming Seasonal Event Rewards and KuroCoin Bonus Vouchers',
    summary:
      'Tukarkan kode kupon resmi dari event komunitas KuroCon atau promosi kreator untuk memperoleh bonus KuroCoin gratis.',
    summaryEn:
      'Redeem official promo codes from KuroCon community events or creator giveaways to claim bonus KuroCoin.',
    steps: [
      {
        step: 1,
        title: 'Buka Fitur Tukar Kode di Halaman My KuroCoin',
        titleEn: 'Open Redeem Code in My KuroCoin',
        description:
          'Gulir halaman My KuroCoin dan ketuk menu Tukar Kode Voucher.',
        descriptionEn:
          'Scroll down My KuroCoin and tap Redeem Voucher Code.',
        keywords: ['Kode Voucher', 'Bonus Event'],
        keywordsEn: ['Voucher Code', 'Event Bonus'],
      },
      {
        step: 2,
        title: 'Masukkan Kode Promo Resmi dan Klaim',
        titleEn: 'Enter Official Promo Code and Claim',
        description:
          'Ketikkan kode unik huruf kapital secara akurat sebelum masa berlaku event berakhir.',
        descriptionEn:
          'Enter the uppercase promo code accurately before the seasonal event window closes.',
        keywords: ['KuroCon', 'Klaim Bonus'],
        keywordsEn: ['KuroCon', 'Claim Bonus'],
      },
    ],
  },
  {
    id: 'art-wallet-26',
    category: 'My KuroCoin & Monetisasi',
    title: 'Mengenali Penipuan Generator KuroCoin Gratis dan Tautan Phishing',
    titleEn: 'Recognizing Free KuroCoin Generator Scams and Phishing Links',
    summary:
      'Lindungi akun Anda dengan tidak pernah memasukkan kata sandi atau kode OTP pada situs pihak ketiga yang menjanjikan KuroCoin gratis.',
    summaryEn:
      'Protect your account by never entering passwords or OTP codes on third-party sites promising free KuroCoin.',
    steps: [
      {
        step: 1,
        title: 'Waspadai Situs Generator dan DM Mencurigakan',
        titleEn: 'Beware of Generator Sites and Suspicious DMs',
        description:
          'KuroTeam tidak pernah mendistribusikan KuroCoin melalui situs eksternal yang meminta login akun atau transfer verifikasi.',
        descriptionEn:
          'KuroTeam never distributes KuroCoin through external websites asking for your login credentials or verification deposits.',
        keywords: ['Anti-Phishing', 'Penipuan Koin'],
        keywordsEn: ['Anti-Phishing', 'Coin Scam'],
      },
      {
        step: 2,
        title: 'Laporkan Akun Penipu ke Tim Keamanan',
        titleEn: 'Report Scam Accounts to Security',
        description:
          'Segera laporkan komentar atau pesan spam generator koin dan ubah kata sandi Anda jika terlanjur mengeklik tautan asing.',
        descriptionEn:
          'Immediately report spam comments promoting coin generators and change your password if you opened any suspicious link.',
        keywords: ['Laporan Phishing', 'Keamanan Dompet'],
        keywordsEn: ['Phishing Report', 'Wallet Security'],
      },
    ],
  },
];
