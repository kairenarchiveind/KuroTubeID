import type { HelpTopic } from '../helpTopics';

export const communityTopics: HelpTopic[] = [
  {
    id: 'art-komentar-1',
    category: 'Interaksi & Komunitas',
    title: 'Panduan Penggunaan Fitur Danmaku (Komentar Layar Melayang Real-Time)',
    titleEn: 'Guide to Using Danmaku (Real-Time Floating Screen Comments)',
    summary:
      'Danmaku adalah fitur interaksi khas komunitas anime di mana komentar penonton meluncur tepat di atas bingkai video pada detik kejadian tertentu, menciptakan nuansa menonton bersama yang seru.',
    summaryEn:
      'Danmaku lets viewer comments glide directly across the video frame at exact timestamps, creating an exciting shared watch-party atmosphere.',
    steps: [
      {
        step: 1,
        title: 'Nyalakan Tampilan Danmaku pada Layar',
        titleEn: 'Turn On Danmaku Screen Overlay',
        description:
          'Ketuk ikon balon percakapan Danmaku di bilah bawah pemutar video untuk menampilkan atau menyembunyikan komentar melayang.',
        descriptionEn:
          'Tap the Danmaku speech-bubble icon on the bottom player bar to show or hide floating comments.',
        keywords: ['Balon Danmaku', 'Komentar Melayang', 'Bilah Pemutar'],
        keywordsEn: ['Danmaku Toggle', 'Floating Comments', 'Player Bar'],
      },
      {
        step: 2,
        title: 'Kirim Komentar Danmaku Anda',
        titleEn: 'Send Your Danmaku Comment',
        description:
          'Ketik pesan atau reaksi Anda pada kolom input Danmaku di bawah video, lalu tekan Kirim. Komentar Anda akan meluncur pada detik saat Anda mengetik.',
        descriptionEn:
          'Type your message or reaction in the Danmaku input field below the video and tap Send. Your comment scrolls across at that exact timestamp.',
        keywords: ['Input Danmaku', 'Reaksi Real-Time', 'Detik Video'],
        keywordsEn: ['Danmaku Input', 'Real-Time Reaction', 'Video Timestamp'],
      },
      {
        step: 3,
        title: 'Sesuaikan Kepadatan dan Kecepatan Danmaku',
        titleEn: 'Customize Danmaku Density and Speed',
        description:
          'Buka Pengaturan > Pengaturan Danmaku untuk mengatur opasitas teks, kecepatan luncur, dan jumlah maksimal baris komentar.',
        descriptionEn:
          'Go to Settings > Danmaku Settings to configure text opacity, scroll speed, and maximum visible rows.',
        keywords: ['Opasitas Teks', 'Kecepatan Luncur', 'Batas Baris'],
        keywordsEn: ['Text Opacity', 'Scroll Speed', 'Max Rows'],
      },
    ],
    notes:
      'Komentar Danmaku dimoderasi secara otomatis oleh sistem kecerdasan buatan untuk mencegah kata-kata kotor atau spam yang mengganggu pandangan penonton.',
    notesEn:
      'Danmaku comments are moderated automatically to prevent profanity or spam from obstructing the video.',
    popular: true,
  },
  {
    id: 'art-komentar-2',
    category: 'Interaksi & Komunitas',
    title: 'Pengaturan Moderasi Komentar, Tagar Spoiler, dan Filter Kata Kasar',
    titleEn: 'Comment Moderation, Spoiler Tags, and Profanity Filtering',
    summary:
      'Kreator memiliki kendali penuh untuk menjaga kolom komentar salurannya tetap bersih, ramah, dan bebas dari bocoran cerita (spoiler) anime yang tidak diinginkan.',
    summaryEn:
      'Creators have full control to keep comment sections clean, welcoming, and free from unwanted anime spoilers.',
    steps: [
      {
        step: 1,
        title: 'Buka Pengaturan Komunitas Kreator',
        titleEn: 'Open Creator Community Settings',
        description:
          'Masuk ke KuroCreator Studio > Pengaturan > Filter Komunitas.',
        descriptionEn:
          'Go to KuroCreator Studio > Settings > Community Filters.',
        keywords: ['KuroCreator Studio', 'Filter Komunitas'],
        keywordsEn: ['KuroCreator Studio', 'Community Filters'],
      },
      {
        step: 2,
        title: 'Tambahkan Kata yang Diblokir',
        titleEn: 'Add Blocked Words',
        description:
          'Masukkan daftar kata kunci spoiler nama karakter atau kata tidak pantas ke dalam daftar hitam filter otomatis.',
        descriptionEn:
          'Add character spoiler keywords or inappropriate terms to the automatic blocklist.',
        keywords: ['Kata Diblokir', 'Filter Spoiler', 'Daftar Hitam'],
        keywordsEn: ['Blocked Words', 'Spoiler Filter', 'Blocklist'],
      },
    ],
    notes:
      'Penonton juga dapat menyembunyikan komentar yang diberi tag [SPOILER] dengan mengaktifkan proteksi anti-spoiler di profil mereka.',
    notesEn:
      'Viewers can also hide [SPOILER]-tagged comments by enabling anti-spoiler protection in their profile settings.',
  },
  {
    id: 'art-komentar-3',
    category: 'Interaksi & Komunitas',
    title: 'Prosedur Pelaporan Komentar Negatif, Ujaran Kebencian, dan Spam',
    titleEn: 'Reporting Negative Comments, Hate Speech, and Spam',
    summary:
      'Komunitas KuroTube dibangun atas dasar saling menghargai. Pengguna berhak melaporkan segala bentuk intimidasi, penipuan, atau pelecehan demi tindakan disipliner tegas.',
    summaryEn:
      'KuroTube is built on mutual respect. Users can report harassment, scams, or hate speech for prompt moderation.',
    steps: [
      {
        step: 1,
        title: 'Pilih Titik Menu pada Komentar Terkait',
        titleEn: 'Open the Menu on the Target Comment',
        description:
          'Tekan ikon tiga titik vertikal di samping komentar yang ingin dilaporkan.',
        descriptionEn:
          'Tap the vertical three-dot icon beside the comment you want to report.',
        keywords: ['Tiga Titik', 'Menu Komentar'],
        keywordsEn: ['Three Dots', 'Comment Menu'],
      },
      {
        step: 2,
        title: 'Pilih Alasan Pelaporan',
        titleEn: 'Select a Report Reason',
        description:
          'Pilih salah satu kategori pelanggaran: Spam atau Penipuan, Ujaran Kebencian, Spoiler Tanpa Izin, atau Pelecehan.',
        descriptionEn:
          'Pick an infringement category: Spam or Scam, Hate Speech, Unmarked Spoiler, or Harassment.',
        keywords: ['Alasan Pelaporan', 'Spam', 'Ujaran Kebencian'],
        keywordsEn: ['Report Reason', 'Spam', 'Hate Speech'],
      },
      {
        step: 3,
        title: 'Kirim Laporan ke Tim Pengawas',
        titleEn: 'Submit Report to Moderators',
        description:
          'Tekan Kirim Laporan. Tim moderasi KuroTube akan meninjau dan mengambil tindakan dalam tempo kurang dari 1x24 jam.',
        descriptionEn:
          'Tap Submit Report. KuroTube moderators review and take action within 24 hours.',
        keywords: ['Kirim Laporan', 'Moderasi KuroTeam'],
        keywordsEn: ['Submit Report', 'KuroTeam Moderation'],
      },
    ],
    notes:
      'Identitas pelapor bersifat rahasia penuh dan tidak akan pernah diberitahukan kepada akun yang dilaporkan.',
    notesEn:
      'Reporter identities remain strictly confidential and are never disclosed to the reported account.',
  },
  {
    id: 'art-komentar-4',
    category: 'Interaksi & Komunitas',
    title: 'Menyematkan Komentar Teratas (Pin Comment) pada Video Saluran',
    titleEn: 'Pinning a Top Comment on Your Channel Video',
    summary:
      'Kreator dapat menyematkan komentar penting di posisi paling atas kolom komentar untuk ralat informasi, tautan kredit, atau diskusi hangat.',
    summaryEn:
      'Creators can pin an important comment at the top of the thread for corrections, credit links, or announcements.',
    steps: [
      {
        step: 1,
        title: 'Temukan Komentar yang Ingin Disematkan',
        titleEn: 'Locate the Comment to Pin',
        description:
          'Buka kolom komentar pada video saluran Anda lalu ketuk ikon tiga titik di sebelah kanan komentar pilihan.',
        descriptionEn:
          'Open the comment thread on your channel video and tap the three-dot icon beside the comment.',
        keywords: ['Pin Comment', 'Sematkan Komentar'],
        keywordsEn: ['Pin Comment', 'Top Comment'],
      },
      {
        step: 2,
        title: 'Pilih Sematkan (Pin)',
        titleEn: 'Select Pin',
        description:
          'Konfirmasi penyematan. Hanya satu komentar yang dapat disematkan per video pada satu waktu.',
        descriptionEn:
          'Confirm pinning. Only one comment can be pinned per video at a time.',
        keywords: ['Komentar Teratas', 'Konfirmasi'],
        keywordsEn: ['Top Comment', 'Confirm'],
      },
    ],
  },
  {
    id: 'art-komentar-5',
    category: 'Interaksi & Komunitas',
    title: 'Memberikan Tanda Hati Kreator (Creator Heart) dan Membalas Penonton',
    titleEn: 'Giving a Creator Heart and Replying to Viewers',
    summary:
      'Apresiasi komentar terbaik dari penonton menggunakan lencana Hati Kreator yang dilengkapi ikon avatar saluran Anda.',
    summaryEn:
      'Highlight great viewer comments using the Creator Heart badge featuring your channel avatar.',
    steps: [
      {
        step: 1,
        title: 'Ketuk Ikon Hati di Bawah Komentar Penonton',
        titleEn: 'Tap the Heart Icon Under a Viewer Comment',
        description:
          'Saat login sebagai pemilik saluran, ketuk ikon hati di samping tombol jempol pada komentar penggemar.',
        descriptionEn:
          'While signed in as the channel owner, tap the heart icon next to the thumbs-up button.',
        keywords: ['Creator Heart', 'Apresiasi'],
        keywordsEn: ['Creator Heart', 'Appreciation'],
      },
      {
        step: 2,
        title: 'Notifikasi Otomatis ke Penonton',
        titleEn: 'Automatic Notification to the Viewer',
        description:
          'Penonton akan menerima notifikasi khusus bahwa komentarnya telah diberi tanda hati oleh kreator.',
        descriptionEn:
          'The commenter receives a notification showing their comment was hearted by the creator.',
        keywords: ['Notifikasi Hati', 'Interaksi'],
        keywordsEn: ['Heart Notification', 'Interaction'],
      },
    ],
  },
  {
    id: 'art-komentar-6',
    category: 'Interaksi & Komunitas',
    title: 'Membuat Postingan Teks, Gambar, dan GIF di Tab Komunitas Saluran',
    titleEn: 'Creating Text, Image, and GIF Posts in Your Channel Community Tab',
    summary:
      'Bagikan pembaruan di balik layar, sketsa ilustrasi, atau meme kepada pelanggan di tab Komunitas tanpa harus mengunggah video baru.',
    summaryEn:
      'Share behind-the-scenes updates, artwork sketches, or memes with subscribers without uploading a full video.',
    steps: [
      {
        step: 1,
        title: 'Buka Tab Komunitas pada Halaman Kanal Anda',
        titleEn: 'Open the Community Tab on Your Channel',
        description:
          'Masuk ke halaman Saluran Anda lalu geser tab ke Komunitas dan ketuk kolom Buat Postingan.',
        descriptionEn:
          'Open Your Channel, switch to the Community tab, and tap Create Post.',
        keywords: ['Tab Komunitas', 'Postingan GIF'],
        keywordsEn: ['Community Tab', 'GIF Posts'],
      },
      {
        step: 2,
        title: 'Lampirkan Gambar atau GIF dan Publikasikan',
        titleEn: 'Attach Images or GIFs and Publish',
        description:
          'Tulis teks pembaruan, pilih hingga 5 gambar atau GIF animasi, lalu tekan Posting.',
        descriptionEn:
          'Write your update, attach up to 5 images or animated GIFs, and tap Post.',
        keywords: ['Gambar Komunitas', 'Pembaruan Saluran'],
        keywordsEn: ['Community Images', 'Channel Updates'],
      },
    ],
  },
  {
    id: 'art-komentar-7',
    category: 'Interaksi & Komunitas',
    title: 'Mengadakan Jajak Pendapat (Polling) Teks dan Gambar di Tab Komunitas',
    titleEn: 'Running Text and Image Polls in the Community Tab',
    summary:
      'Libatkan audiens menentukan judul anime yang akan direview selanjutnya lewat pemungutan suara instan.',
    summaryEn:
      'Let your audience vote on which anime title you should review next with instant polls.',
    steps: [
      {
        step: 1,
        title: 'Pilih Mode Polling di Pembuat Postingan Komunitas',
        titleEn: 'Choose Poll Mode in Community Composer',
        description:
          'Di halaman tab Komunitas saluran Anda, ketuk ikon grafik batang (Polling) di baris alat bawah.',
        descriptionEn:
          'On your channel Community tab, tap the Poll icon in the bottom toolbar.',
        keywords: ['Polling Komunitas', 'Pemungutan Suara'],
        keywordsEn: ['Community Poll', 'Voting'],
      },
      {
        step: 2,
        title: 'Isi 2 hingga 5 Opsi Pilihan dan Terbitkan',
        titleEn: 'Add 2 to 5 Options and Publish',
        description:
          'Tulis pertanyaan utama serta opsi jawaban (bisa disertai gambar per opsi) lalu tekan Posting.',
        descriptionEn:
          'Enter your question and up to 5 choices (with optional images), then tap Post.',
        keywords: ['Polling Gambar', 'Opsi Jawaban'],
        keywordsEn: ['Image Poll', 'Answer Choices'],
      },
    ],
  },
  {
    id: 'art-komentar-8',
    category: 'Interaksi & Komunitas',
    title: 'Mengatur Mode Lambat (Slow Mode) pada Obrolan Langsung (Live Chat)',
    titleEn: 'Enabling Slow Mode in Live Chat',
    summary:
      'Cegah banjir pesan yang terlalu cepat saat ribuan penonton mengobrol serentak dengan membatasi jeda antar-pesan per pengguna.',
    summaryEn:
      'Prevent chat flooding when thousands of viewers talk simultaneously by adding a cooldown between messages.',
    steps: [
      {
        step: 1,
        title: 'Buka Pengaturan Obrolan di Ruang Kontrol Live',
        titleEn: 'Open Chat Settings in Live Control Room',
        description:
          'Pada menu Live Streaming atau Premiere, ketuk ikon roda gigi di panel Live Chat.',
        descriptionEn:
          'In Live Streaming or Premiere controls, tap the gear icon inside the Live Chat panel.',
        keywords: ['Slow Mode', 'Live Chat'],
        keywordsEn: ['Slow Mode', 'Live Chat'],
      },
      {
        step: 2,
        title: 'Tentukan Interval Detik Antar-Pesan',
        titleEn: 'Select the Cooldown Interval in Seconds',
        description:
          'Aktifkan Mode Lambat lalu pilih interval 5 detik, 15 detik, 30 detik, atau 60 detik.',
        descriptionEn:
          'Turn on Slow Mode and choose 5s, 15s, 30s, or 60s between messages.',
        keywords: ['Interval Pesan', 'Moderasi Live'],
        keywordsEn: ['Message Interval', 'Live Moderation'],
      },
    ],
  },
  {
    id: 'art-komentar-9',
    category: 'Interaksi & Komunitas',
    title: 'Mengaktifkan Obrolan Khusus Pelanggan (Subscribers-Only Chat)',
    titleEn: 'Enabling Subscribers-Only Live Chat',
    summary:
      'Berikan ruang obrolan yang lebih fokus dan terlindungi dari spam bot dengan membatasi obrolan khusus bagi yang sudah berlangganan.',
    summaryEn:
      'Keep live conversations focused and protected from spam bots by restricting chat to channel subscribers.',
    steps: [
      {
        step: 1,
        title: 'Masuk ke Pengaturan Peserta Live Chat',
        titleEn: 'Open Live Chat Participant Settings',
        description:
          'Ketuk menu tiga titik di header kotak obrolan langsung saat siaran berlangsung.',
        descriptionEn:
          'Tap the three-dot menu at the top of the live chat box during a stream.',
        keywords: ['Subscribers Only', 'Anti-Bot'],
        keywordsEn: ['Subscribers Only', 'Anti-Bot'],
      },
      {
        step: 2,
        title: 'Aktifkan Mode Khusus Pelanggan dan Durasi Minimal',
        titleEn: 'Turn On Subscribers-Only Mode & Minimum Duration',
        description:
          'Pilih Khusus Pelanggan dan tentukan syarat lama berlangganan (misalnya minimal 10 menit atau 1 hari).',
        descriptionEn:
          'Select Subscribers Only and set the minimum subscription age (such as 10 minutes or 1 day).',
        keywords: ['Syarat Langganan', 'Obrolan Terkendali'],
        keywordsEn: ['Subscription Requirement', 'Managed Chat'],
      },
    ],
  },
  {
    id: 'art-komentar-10',
    category: 'Interaksi & Komunitas',
    title: 'Menunjuk Moderator Komunitas untuk Membantu Mengawasi Live Chat',
    titleEn: 'Assigning Community Moderators to Supervise Live Chat',
    summary:
      'Berikan wewenang khusus kepada anggota terpercaya untuk menghapus pesan pelanggar atau membisukan (timeout) pengganggu.',
    summaryEn:
      'Grant trusted community members permission to remove rule-breaking messages or timeout spammers.',
    steps: [
      {
        step: 1,
        title: 'Tambahkan Handle Pengguna di Daftar Moderator',
        titleEn: 'Add a User Handle to the Moderator List',
        description:
          'Masuk ke Studio Kreator > Pengaturan > Komunitas > Moderator.',
        descriptionEn:
          'Go to Creator Studio > Settings > Community > Moderators.',
        keywords: ['Moderator Chat', 'Ikon Kunci Pas'],
        keywordsEn: ['Chat Moderator', 'Wrench Icon'],
      },
      {
        step: 2,
        title: 'Pilih Peran Moderator Standar atau Pengelola',
        titleEn: 'Choose Standard or Managing Moderator',
        description:
          'Tempel URL atau @handle akun mereka. Moderator akan memiliki lencana biru khusus di samping namanya saat live chat.',
        descriptionEn:
          'Paste their channel URL or @handle. Moderators display a special blue badge beside their name in live chat.',
        keywords: ['Lencana Moderator', 'Timeout'],
        keywordsEn: ['Moderator Badge', 'Timeout'],
      },
    ],
  },
  {
    id: 'art-komentar-11',
    category: 'Interaksi & Komunitas',
    title: 'Menggunakan Tagar [SPOILER] dan Etika Penulisan Diskusi Episode Baru',
    titleEn: 'Using [SPOILER] Tags and Episode Discussion Etiquette',
    summary:
      'Lindungi penonton yang belum sempat menyaksikan episode terbaru dengan memformat teks bocoran cerita memakai penanda spoiler.',
    summaryEn:
      'Protect viewers who have not watched the latest episode yet by marking plot details with spoiler tags.',
    steps: [
      {
        step: 1,
        title: 'Awali Komentar dengan Tag [SPOILER]',
        titleEn: 'Start Comments with the [SPOILER] Tag',
        description:
          'Ketikkan [SPOILER] di awal kalimat sebelum menuliskan detail alur episode terbaru atau manga.',
        descriptionEn:
          'Type [SPOILER] at the beginning of your comment before writing recent anime or manga plot details.',
        keywords: ['Tag Spoiler', 'Etika Komunitas'],
        keywordsEn: ['Spoiler Tag', 'Community Etiquette'],
      },
      {
        step: 2,
        title: 'Teks Otomatis Tertutup Lapisan Buram',
        titleEn: 'Text Automatically Blurs Until Tapped',
        description:
          'Komentar Anda akan tampil dengan lapisan sensor klik-untuk-buka sehingga tidak membocorkan cerita secara paksa.',
        descriptionEn:
          'Your comment renders behind a tap-to-reveal overlay so viewers are not spoiled accidentally.',
        keywords: ['Lapisan Buram', 'Klik Untuk Buka'],
        keywordsEn: ['Blur Overlay', 'Tap to Reveal'],
      },
    ],
  },
  {
    id: 'art-komentar-12',
    category: 'Interaksi & Komunitas',
    title: 'Mengaktifkan Perlindungan Anti-Spoiler Pribadi di Kolom Komentar & Danmaku',
    titleEn: 'Enabling Personal Anti-Spoiler Protection in Comments & Danmaku',
    summary:
      'Sembunyikan otomatis seluruh komentar bertanda spoiler maupun kata kunci terlarang saat Anda sedang mengikuti serial anime baru.',
    summaryEn:
      'Automatically hide spoiler-tagged comments and blocked keywords while catching up on ongoing anime series.',
    steps: [
      {
        step: 1,
        title: 'Buka Pengaturan Privasi & Komunitas',
        titleEn: 'Open Privacy & Community Settings',
        description:
          'Masuk ke Pengaturan > Privasi & Data > Filter Anti-Spoiler.',
        descriptionEn:
          'Go to Settings > Privacy & Data > Anti-Spoiler Filter.',
        keywords: ['Anti-Spoiler', 'Proteksi Penonton'],
        keywordsEn: ['Anti-Spoiler', 'Viewer Protection'],
      },
      {
        step: 2,
        title: 'Aktifkan Mode Bebas Spoiler',
        titleEn: 'Turn On Spoiler-Free Mode',
        description:
          'Nyalakan sakelar Sembunyikan Komentar Spoiler agar komentar berisiko otomatis terlipat hingga Anda memilih membukanya.',
        descriptionEn:
          'Switch on Hide Spoiler Comments so risky remarks stay collapsed unless you choose to reveal them.',
        keywords: ['Sembunyikan Spoiler', 'Komentar Terlipat'],
        keywordsEn: ['Hide Spoilers', 'Collapsed Comments'],
      },
    ],
  },
  {
    id: 'art-komentar-13',
    category: 'Interaksi & Komunitas',
    title: 'Menambahkan Stempel Waktu (Timestamp) Interaktif di Dalam Komentar',
    titleEn: 'Adding Interactive Timestamps Inside Comments',
    summary:
      'Tautkan detik adegan spesifik di komentar Anda sehingga pembaca dapat langsung melompat ke momen tersebut dengan satu ketukan.',
    summaryEn:
      'Link exact scene times in your comments so readers can jump straight to that moment in one tap.',
    steps: [
      {
        step: 1,
        title: 'Ketik Format Waktu Menit:Detik di Komentar',
        titleEn: 'Type MM:SS Time Format in Your Comment',
        description:
          'Tuliskan angka waktu persis seperti 03:45 atau 12:08 di dalam pesan komentar Anda.',
        descriptionEn:
          'Write timestamps like 03:45 or 12:08 inside your comment text.',
        keywords: ['Timestamp Komentar', 'Format 03:45'],
        keywordsEn: ['Comment Timestamp', 'Format 03:45'],
      },
      {
        step: 2,
        title: 'Kirim Komentar untuk Menjadikan Tautan Biru',
        titleEn: 'Post to Convert into Clickable Blue Links',
        description:
          'Sistem otomatis mengubah angka waktu menjadi tautan biru yang dapat diklik untuk melompat di pemutar video.',
        descriptionEn:
          'KuroTube turns timestamps into clickable blue seek links for the video player.',
        keywords: ['Tautan Biru', 'Lompat Adegan'],
        keywordsEn: ['Blue Link', 'Jump Scene'],
      },
    ],
  },
  {
    id: 'art-komentar-14',
    category: 'Interaksi & Komunitas',
    title: 'Memformat Teks Tebal, Miring, dan Coret pada Komentar KuroTube',
    titleEn: 'Formatting Bold, Italic, and Strikethrough Text in Comments',
    summary:
      'Tonjolkan poin penting dalam ulasan anime atau perjelas kutipan dialog di kolom komentar dengan sintaks pemformatan sederhana.',
    summaryEn:
      'Highlight key points in anime reviews or dialogue quotes using simple text formatting syntax.',
    steps: [
      {
        step: 1,
        title: 'Gunakan Simbol Pemformatan di Sekeliling Kata',
        titleEn: 'Wrap Words with Formatting Symbols',
        description:
          'Apit teks dengan tanda bintang (*tebal*), garis bawah (_miring_), atau garis hubung (-coret-).',
        descriptionEn:
          'Wrap text with asterisks (*bold*), underscores (_italic_), or hyphens (-strikethrough-).',
        keywords: ['Format Teks', 'Tebal Miring'],
        keywordsEn: ['Text Formatting', 'Bold Italic'],
      },
      {
        step: 2,
        title: 'Kirim dan Periksa Tampilan Hasil',
        titleEn: 'Post and Verify Rendered Style',
        description:
          'Setelah komentar dipublikasikan, teks akan tampil sesuai gaya pemformatan yang diterapkan.',
        descriptionEn:
          'Once posted, your comment displays with the applied formatting.',
        keywords: ['Gaya Komentar', 'Ulasan'],
        keywordsEn: ['Comment Style', 'Review'],
      },
    ],
  },
  {
    id: 'art-komentar-15',
    category: 'Interaksi & Komunitas',
    title: 'Membisukan (Timeout) dan Menyembunyikan Pengguna dari Saluran Anda',
    titleEn: 'Timing Out and Hiding Users From Your Channel',
    summary:
      'Jaga ketenangan ruang komentar dengan memblokir akun pengganggu agar pesannya tidak tampil lagi di seluruh video Anda.',
    summaryEn:
      'Keep discussions peaceful by hiding disruptive users so their comments no longer appear on your videos.',
    steps: [
      {
        step: 1,
        title: 'Ketuk Menu Tiga Titik pada Komentar Pelanggar',
        titleEn: 'Tap Three Dots on the Disruptive Comment',
        description:
          'Buka opsi di samping nama pengguna yang mengirim spam atau penghinaan.',
        descriptionEn:
          'Open the options next to the user sending spam or insults.',
        keywords: ['Blokir Pengguna', 'Sembunyikan'],
        keywordsEn: ['Block User', 'Hide User'],
      },
      {
        step: 2,
        title: 'Pilih Sembunyikan Pengguna dari Saluran',
        titleEn: 'Choose Hide User from Channel',
        description:
          'Pilih Sembunyikan Pengguna. Komentar mereka tidak lagi terlihat oleh penonton lain pada saluran Anda.',
        descriptionEn:
          'Select Hide User from Channel. Their future comments stay invisible to other viewers on your videos.',
        keywords: ['Shadowban Saluran', 'Keamanan Komunitas'],
        keywordsEn: ['Channel Hide', 'Community Safety'],
      },
    ],
  },
  {
    id: 'art-komentar-16',
    category: 'Interaksi & Komunitas',
    title: 'Mengirimkan Stiker Ekspresi Maskot Tako di Live Chat dan Komentar',
    titleEn: 'Sending Tako Mascot Expression Stickers in Live Chat & Comments',
    summary:
      'Ekspresikan antusiasme Anda menggunakan paket stiker resmi Tako sang gurita biru lucu dengan 12 ekspresi animasi.',
    summaryEn:
      'Show your enthusiasm using official animated stickers of Tako, the cute blue mascot, with 12 expressions.',
    steps: [
      {
        step: 1,
        title: 'Ketuk Ikon Stiker di Kolom Input Pesan',
        titleEn: 'Tap the Sticker Icon in the Message Input Box',
        description:
          'Di bilah pengetikan komentar atau Live Chat, pilih ikon stiker di ujung kanan kotak input.',
        descriptionEn:
          'Inside the comment or Live Chat bar, tap the sticker icon on the right side.',
        keywords: ['Stiker Tako', 'Ekspresi Maskot'],
        keywordsEn: ['Tako Stickers', 'Mascot Expressions'],
      },
      {
        step: 2,
        title: 'Pilih Paket Stiker Tako dan Kirim',
        titleEn: 'Pick a Tako Sticker and Send',
        description:
          'Pilih ekspresi seperti Love, Excited, Thumbs-Up, atau Surprised untuk langsung menyisipkannya ke percakapan.',
        descriptionEn:
          'Choose expressions such as Love, Excited, Thumbs-Up, or Surprised to drop them into chat.',
        keywords: ['Tako Chibi', 'Live Chat'],
        keywordsEn: ['Tako Chibi', 'Live Chat'],
      },
    ],
  },
  {
    id: 'art-komentar-17',
    category: 'Interaksi & Komunitas',
    title: 'Menyebut Kreator atau Pengguna Lain dengan Fitur Mention (@handle)',
    titleEn: 'Mentioning Creators or Users with @handle Tags',
    summary:
      'Tandai akun teman atau kreator di dalam diskusi agar mereka mendapatkan notifikasi balasan langsung.',
    summaryEn:
      'Tag friends or creators in discussions so they receive direct reply notifications.',
    steps: [
      {
        step: 1,
        title: 'Ketik Simbol @ Diikuti Nama Handle',
        titleEn: 'Type @ Followed by the Handle Name',
        description:
          'Saat menulis komentar atau balasan, ketik @ diikuti beberapa huruf pertama nama pengguna.',
        descriptionEn:
          'While composing a comment or reply, type @ followed by the first letters of the username.',
        keywords: ['Mention', '@handle'],
        keywordsEn: ['Mention', '@handle'],
      },
      {
        step: 2,
        title: 'Pilih Akun dari Daftar Saran Otomatis',
        titleEn: 'Select the Account from Autocomplete',
        description:
          'Ketuk akun yang sesuai dari menu pop-up untuk memastikan tautan mention terhubung dengan benar.',
        descriptionEn:
          'Tap the matching account in the popup list to link the mention notification properly.',
        keywords: ['Saran Otomatis', 'Notifikasi Tag'],
        keywordsEn: ['Autocomplete', 'Tag Notification'],
      },
    ],
  },
  {
    id: 'art-komentar-18',
    category: 'Interaksi & Komunitas',
    title: 'Menggunakan Kustomisasi Warna dan Posisi Teks Danmaku (Atas/Bawah)',
    titleEn: 'Customizing Danmaku Colors and Screen Position (Top/Bottom)',
    summary:
      'Atur gaya pesan Danmaku Anda agar tampil sebagai teks tetap di atas atau bawah layar untuk catatan terjemahan atau reaksi khusus.',
    summaryEn:
      'Style your Danmaku message as pinned top/bottom captions for translation notes or special reactions.',
    steps: [
      {
        step: 1,
        title: 'Ketuk Ikon Palet di Samping Kolom Input Danmaku',
        titleEn: 'Tap the Palette Icon Beside Danmaku Input',
        description:
          'Saat menulis komentar Danmaku di bawah pemutar, tekan ikon roda warna.',
        descriptionEn:
          'When typing a Danmaku comment below the player, tap the color palette icon.',
        keywords: ['Warna Danmaku', 'Posisi Teks'],
        keywordsEn: ['Danmaku Colors', 'Text Position'],
      },
      {
        step: 2,
        title: 'Pilih Warna dan Mode Gerak',
        titleEn: 'Choose Color and Display Mode',
        description:
          'Pilih warna teks (putih, cyan, sakura, emas) serta mode Meluncur, Atas Tetap, atau Bawah Tetap.',
        descriptionEn:
          'Pick a text color (white, cyan, sakura, gold) and choose Scroll, Fixed Top, or Fixed Bottom mode.',
        keywords: ['Cyan', 'Sakura', 'Mode Gerak'],
        keywordsEn: ['Cyan', 'Sakura', 'Display Mode'],
      },
    ],
  },
  {
    id: 'art-komentar-19',
    category: 'Interaksi & Komunitas',
    title: 'Meninjau Komentar yang Ditahan untuk Peninjauan di Studio Kreator',
    titleEn: 'Reviewing Comments Held for Review in Creator Studio',
    summary:
      'Komentar yang mengandung tautan mencurigakan atau kata sensitif ditahan sementara oleh sistem hingga Anda menyetujui atau menghapusnya.',
    summaryEn:
      'Comments containing suspicious links or sensitive terms are held until you approve or remove them.',
    steps: [
      {
        step: 1,
        title: 'Buka Tab Komentar di Studio Kreator',
        titleEn: 'Open Comments in Creator Studio',
        description:
          'Masuk ke Studio Kreator > Komunitas > pilih tab Ditahan untuk Ditinjau.',
        descriptionEn:
          'Go to Creator Studio > Community > Held for Review tab.',
        keywords: ['Ditahan untuk Ditinjau', 'Antrean Moderasi'],
        keywordsEn: ['Held for Review', 'Moderation Queue'],
      },
      {
        step: 2,
        title: 'Setujui, Hapus, atau Tandai sebagai Spam',
        titleEn: 'Approve, Delete, or Mark as Spam',
        description:
          'Ketuk ikon centang untuk menampilkan komentar di video, atau ikon tempat sampah untuk menghapusnya permanen.',
        descriptionEn:
          'Tap the checkmark to publish the comment or the trash icon to remove it permanently.',
        keywords: ['Setujui Komentar', 'Hapus Spam'],
        keywordsEn: ['Approve Comment', 'Delete Spam'],
      },
    ],
  },
  {
    id: 'art-komentar-20',
    category: 'Interaksi & Komunitas',
    title: 'Mengaktifkan atau Menonaktifkan Kolom Komentar per Video Spesifik',
    titleEn: 'Enabling or Disabling Comments on Specific Videos',
    summary:
      'Kreator dapat menutup sementara kolom komentar pada video tertentu atau mengatur komentar agar tampil hanya setelah disetujui.',
    summaryEn:
      'Creators can pause comments on an individual video or require approval before publishing.',
    steps: [
      {
        step: 1,
        title: 'Buka Detail Pengaturan Video di Studio',
        titleEn: 'Open Video Details in Studio',
        description:
          'Pilih video target di Studio Kreator > Konten lalu masuk ke bagian Komentar & Rating.',
        descriptionEn:
          'Select the target video in Creator Studio > Content and open Comments & Ratings.',
        keywords: ['Nonaktifkan Komentar', 'Moderasi Ketat'],
        keywordsEn: ['Disable Comments', 'Strict Moderation'],
      },
      {
        step: 2,
        title: 'Pilih Kebijakan Visibilitas Komentar',
        titleEn: 'Select Comment Visibility Policy',
        description:
          'Pilih Izinkan Semua, Tahan Komentar Berpotensi Tidak Pantas, Tahan Semua, atau Nonaktifkan Komentar.',
        descriptionEn:
          'Choose Allow All, Hold Potentially Inappropriate Comments, Hold All, or Disable Comments.',
        keywords: ['Tahan Semua', 'Pengaturan Video'],
        keywordsEn: ['Hold All', 'Video Settings'],
      },
    ],
  },
  {
    id: 'art-komentar-21',
    category: 'Interaksi & Komunitas',
    title: 'Mengurutkan Komentar Berdasarkan Teratas (Top) atau Terbaru (Newest)',
    titleEn: 'Sorting Comments by Top or Newest First',
    summary:
      'Ubah urutan tampilan komentar untuk membaca diskusi paling populer terlebih dahulu atau memantau reaksi penonton paling baru.',
    summaryEn:
      'Switch comment sorting to read top-voted discussions or monitor the freshest live reactions chronologically.',
    steps: [
      {
        step: 1,
        title: 'Ketuk Tombol Urutkan di Header Kolom Komentar',
        titleEn: 'Tap Sort By in the Comment Header',
        description:
          'Di bawah kotak pemutar video, ketuk ikon garis bertingkat (Urutkan) di sebelah judul Komentar.',
        descriptionEn:
          'Below the video player, tap the Sort icon beside the Comments heading.',
        keywords: ['Urutkan Komentar', 'Top vs Newest'],
        keywordsEn: ['Sort Comments', 'Top vs Newest'],
      },
      {
        step: 2,
        title: 'Pilih Komentar Teratas atau Terbaru Lebih Dulu',
        titleEn: 'Choose Top Comments or Newest First',
        description:
          'Ketuk Terbaru Lebih Dulu untuk memantau pesan yang baru saja masuk secara kronologis.',
        descriptionEn:
          'Select Newest First to view incoming comments in reverse chronological order.',
        keywords: ['Kronologis', 'Diskusi Populer'],
        keywordsEn: ['Chronological', 'Top Discussions'],
      },
    ],
  },
  {
    id: 'art-komentar-22',
    category: 'Interaksi & Komunitas',
    title: 'Membuat dan Membagikan Potongan Klip (Clip) Berdurasi 5-60 Detik',
    titleEn: 'Creating and Sharing 5–60 Second Video Clips',
    summary:
      'Abadikan adegan lucu atau momen epik dari video panjang menjadi tautan klip pendek yang dapat diputar berulang oleh teman.',
    summaryEn:
      'Turn funny moments or epic anime scenes into loopable 5–60 second shareable clips.',
    steps: [
      {
        step: 1,
        title: 'Ketuk Tombol Gunting (Klip) di Bawah Pemutar',
        titleEn: 'Tap the Scissors (Clip) Button Below the Player',
        description:
          'Saat menonton video, geser baris tombol aksi di bawah judul dan pilih Buat Klip.',
        descriptionEn:
          'While watching a video, scroll the action row beneath the title and tap Create Clip.',
        keywords: ['Buat Klip', 'Momen Epik'],
        keywordsEn: ['Create Clip', 'Epic Moment'],
      },
      {
        step: 2,
        title: 'Pilih Rentang Waktu, Beri Judul, dan Bagikan',
        titleEn: 'Select Time Range, Add Title, and Share',
        description:
          'Atur panjang klip antara 5 hingga 60 detik, tambahkan judul klip, lalu tekan Bagikan Klip.',
        descriptionEn:
          'Set a duration between 5 and 60 seconds, title your clip, and tap Share Clip.',
        keywords: ['Tautan Klip', 'Rentang 60 Detik'],
        keywordsEn: ['Clip Link', '60-Second Range'],
      },
    ],
  },
  {
    id: 'art-komentar-23',
    category: 'Interaksi & Komunitas',
    title: 'Memahami Pengaruh Tombol Suka dan Tidak Suka terhadap Rekomendasi',
    titleEn: 'How Like and Dislike Affect Recommendations',
    summary:
      'Interaksi tombol Suka dan Tidak Suka membantu sistem memahami kualitas tayangan sekaligus memberi umpan balik anonim kepada kreator.',
    summaryEn:
      'Like and Dislike signals tune your Home recommendations while providing private creator feedback.',
    steps: [
      {
        step: 1,
        title: 'Ketuk Jempol ke Atas untuk Menyimpan ke Daftar Disukai',
        titleEn: 'Tap Thumbs Up to Save to Liked Videos',
        description:
          'Video yang Anda sukai otomatis dikumpulkan ke playlist Video Disukai di halaman Koleksi Anda.',
        descriptionEn:
          'Videos you like are automatically saved to your Liked Videos playlist in Library.',
        keywords: ['Video Disukai', 'Tombol Suka'],
        keywordsEn: ['Liked Videos', 'Like Button'],
      },
      {
        step: 2,
        title: 'Gunakan Tidak Suka Secara Privat',
        titleEn: 'Dislike Counts Remain Private',
        description:
          'Jumlah Tidak Suka bersifat privat hanya untuk evaluasi kreator di Studio dan tidak ditampilkan ke publik.',
        descriptionEn:
          'Dislike counts remain private for creator evaluation in Studio and are hidden publicly.',
        keywords: ['Evaluasi Privat', 'Tidak Suka'],
        keywordsEn: ['Private Feedback', 'Dislike'],
      },
    ],
  },
  {
    id: 'art-komentar-24',
    category: 'Interaksi & Komunitas',
    title: 'Mengelola Notifikasi Balasan Komentar dan Aktivitas Komunitas',
    titleEn: 'Managing Comment Reply and Community Activity Notifications',
    summary:
      'Pilih apakah Anda ingin menerima pemberitahuan setiap kali ada balasan baru, mention, atau jajak pendapat dari saluran langganan.',
    summaryEn:
      'Choose whether to receive alerts for replies, mentions, or community polls from subscribed channels.',
    steps: [
      {
        step: 1,
        title: 'Buka Pengaturan Notifikasi Aplikasi',
        titleEn: 'Open App Notification Settings',
        description:
          'Ketuk ikon lonceng lalu ketuk ikon roda gigi di halaman Notifikasi.',
        descriptionEn:
          'Tap the bell icon, then tap the gear icon on the Notifications page.',
        keywords: ['Notifikasi Balasan', 'Lonceng'],
        keywordsEn: ['Reply Alerts', 'Notification Bell'],
      },
      {
        step: 2,
        title: 'Atur Sakelar Kategori Pemberitahuan',
        titleEn: 'Toggle Notification Categories',
        description:
          'Aktifkan atau matikan opsi Balasan atas komentar saya, Sebutan (@mention), dan Postingan Komunitas.',
        descriptionEn:
          'Toggle Replies to my comments, Mentions, and Community Posts as desired.',
        keywords: ['Sebutan', 'Postingan Komunitas'],
        keywordsEn: ['Mentions', 'Community Posts'],
      },
    ],
  },
  {
    id: 'art-komentar-25',
    category: 'Interaksi & Komunitas',
    title: 'Menambahkan Daftar Kata Terlarang Kustom (Blocked Words) untuk Live Chat',
    titleEn: 'Adding Custom Blocked Words for Live Chat Moderation',
    summary:
      'Saring otomatis tautan eksternal, spam promosi judi, dan kata kasar menggunakan daftar blokir di tingkat saluran.',
    summaryEn:
      'Automatically filter external links, gambling spam, and profanity using channel-wide blocklists.',
    steps: [
      {
        step: 1,
        title: 'Buka Daftar Blokir di Pengaturan Komunitas',
        titleEn: 'Open Blocked Words in Community Settings',
        description:
          'Masuk ke Studio Kreator > Pengaturan > Komunitas > Filter Otomatis.',
        descriptionEn:
          'Go to Creator Studio > Settings > Community > Automated Filters.',
        keywords: ['Blocked Words', 'Filter Otomatis'],
        keywordsEn: ['Blocked Words', 'Automated Filters'],
      },
      {
        step: 2,
        title: 'Pisahkan Kata Kunci dengan Tanda Koma dan Aktifkan Blokir Tautan',
        titleEn: 'Separate Keywords by Commas and Enable Block Links',
        description:
          'Masukkan kata terlarang dipisahkan koma dan centang opsi Blokir Tautan (URL) di komentar baru.',
        descriptionEn:
          'Enter comma-separated blocked terms and enable Block URLs in new comments.',
        keywords: ['Blokir URL', 'Anti-Spam'],
        keywordsEn: ['Block URLs', 'Anti-Spam'],
      },
    ],
  },
  {
    id: 'art-komentar-26',
    category: 'Interaksi & Komunitas',
    title: 'Mengajukan Peninjauan Ulang Jika Komentar Anda Dihapus Keliru oleh Filter AI',
    titleEn: 'Requesting a Review If Your Comment Was Mistakenly Removed',
    summary:
      'Apabila komentar diskusi anime yang sopan tertahan akibat kesalahpahaman kata oleh sistem otomatis, Anda dapat melaporkannya untuk evaluasi.',
    summaryEn:
      'If a respectful anime comment was held due to false-positive keyword matching, you can submit it for review.',
    steps: [
      {
        step: 1,
        title: 'Periksa Notifikasi Penghapusan Komentar',
        titleEn: 'Check the Comment Removal Notice',
        description:
          'Buka pemberitahuan sistem mengenai komentar yang tertahan atau dihapus dan tinjau bagian yang ditandai.',
        descriptionEn:
          'Open the system notice regarding the held or removed comment and review the flagged part.',
        keywords: ['Tinjauan Komentar', 'Filter AI'],
        keywordsEn: ['Comment Review', 'AI Filter'],
      },
      {
        step: 2,
        title: 'Kirimkan Banding Teks ke Dukungan Komunitas',
        titleEn: 'Submit a Text Appeal to Community Support',
        description:
          'Gunakan formulir Pusat Bantuan kategori Komentar & Danmaku sambil menyertakan cuplikan pesan Anda.',
        descriptionEn:
          'Use the Help Center contact form under Comments & Danmaku with a snippet of your message.',
        keywords: ['Banding Komentar', 'Pusat Bantuan'],
        keywordsEn: ['Comment Appeal', 'Help Center'],
      },
    ],
  },
];
