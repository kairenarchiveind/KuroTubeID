import type { HelpTopic } from '../helpTopics';

export const creatorTopics: HelpTopic[] = [
  {
    id: 'art-upload-1',
    category: 'Studio Kreator',
    title: 'Format dan Standar Spesifikasi File Video yang Didukung KuroTube Studio',
    titleEn: 'Supported Video File Formats and Specification Standards in KuroTube Studio',
    summary:
      'KuroCreator Studio mendukung berbagai format file video modern dengan efisiensi kompresi tinggi untuk menyajikan kualitas visual terbaik bagi komunitas.',
    summaryEn:
      'KuroCreator Studio supports a variety of modern video file formats with high compression efficiency to deliver the best visual quality for the community.',
    steps: [
      {
        step: 1,
        title: 'Pastikan Format Kontainer Sesuai',
        titleEn: 'Ensure Compatible Container Format',
        description:
          'Sistem mendukung kontainer file MP4, WebM, dan MKV. Sangat disarankan menggunakan codec video H.264, H.265 (HEVC), atau AV1 untuk efisiensi streaming maksimal.',
        descriptionEn:
          'The system supports MP4, WebM, and MKV file containers. We strongly recommend using H.264, H.265 (HEVC), or AV1 video codecs for maximum streaming efficiency.',
        keywords: ['MP4', 'WebM', 'MKV', 'Codec AV1', 'H.264'],
        keywordsEn: ['MP4', 'WebM', 'MKV', 'AV1 Codec', 'H.264'],
      },
      {
        step: 2,
        title: 'Periksa Rasio Aspek dan Resolusi',
        titleEn: 'Check Aspect Ratio and Resolution',
        description:
          'Gunakan rasio aspek 16:9 (horizontal) untuk video standar dengan resolusi minimal 1280x720 (720p) hingga 3840x2160 (4K).',
        descriptionEn:
          'Use a 16:9 (horizontal) aspect ratio for standard videos with a minimum resolution of 1280x720 (720p) up to 3840x2160 (4K).',
        keywords: ['Rasio 16:9', 'Resolusi 1080p', 'Resolusi 4K'],
        keywordsEn: ['16:9 Ratio', '1080p Resolution', '4K Resolution'],
      },
      {
        step: 3,
        title: 'Sesuaikan Pengaturan Frame Rate dan Audio',
        titleEn: 'Adjust Frame Rate and Audio Settings',
        description:
          'KuroTube mendukung frame rate hingga 60 FPS konstan. Untuk trek suara, gunakan codec AAC Stereo atau Opus dengan bitrate minimal 192 kbps.',
        descriptionEn:
          'KuroTube supports constant frame rates up to 60 FPS. For audio tracks, use AAC Stereo or Opus codecs with a minimum bitrate of 192 kbps.',
        keywords: ['60 FPS Konstan', 'AAC Stereo', 'Opus 192 kbps'],
        keywordsEn: ['Constant 60 FPS', 'AAC Stereo', 'Opus 192 kbps'],
      },
    ],
    notes:
      'Ukuran maksimal per berkas video yang dapat diunggah melalui KuroCreator Studio adalah 10 GB per video.',
    notesEn:
      'The maximum file size per video uploaded via KuroCreator Studio is 10 GB per video.',
    popular: true,
  },
  {
    id: 'art-upload-2',
    category: 'Studio Kreator',
    title: 'Panduan Memproduksi dan Mengunggah Video Pendek KuroShorts Vertikal',
    titleEn: 'Guide to Producing and Uploading Vertical KuroShorts Videos',
    summary:
      'KuroShorts adalah sarana ampuh bagi kreator untuk membagikan cuplikan sakuga anime, kompilasi meme, atau klip musik berdurasi hingga 60 detik dalam format vertikal.',
    summaryEn:
      'KuroShorts is a powerful way for creators to share anime sakuga clips, meme compilations, or music snippets up to 60 seconds long in vertical format.',
    steps: [
      {
        step: 1,
        title: 'Siapkan Video Format Vertikal',
        titleEn: 'Prepare a Vertical Video',
        description:
          'Pastikan video Anda memiliki rasio aspek vertikal 9:16 (resolusi 1080x1920) dengan durasi tidak melebihi 60 detik.',
        descriptionEn:
          'Make sure your video has a 9:16 vertical aspect ratio (1080x1920 resolution) and a duration not exceeding 60 seconds.',
        keywords: ['Format Vertikal 9:16', '1080x1920', 'Durasi 60 Detik'],
        keywordsEn: ['9:16 Vertical Format', '1080x1920', '60 Second Limit'],
      },
      {
        step: 2,
        title: 'Unggah Melalui Menu Buat Shorts',
        titleEn: 'Upload via Create Shorts Menu',
        description:
          'Ketuk tombol Tambah (+) di bilah navigasi utama, lalu pilih opsi Buat KuroShorts.',
        descriptionEn:
          'Tap the Add (+) button on the main navigation bar, then select Create KuroShorts.',
        keywords: ['Tombol Tambah (+)', 'KuroShorts'],
        keywordsEn: ['Add (+) Button', 'KuroShorts'],
      },
      {
        step: 3,
        title: 'Sematkan Tagar Relevan',
        titleEn: 'Include Relevant Hashtags',
        description:
          'Cantumkan tagar #KuroShorts dan kategori anime pada deskripsi agar video Anda direkomendasikan pada umpan Shorts penonton.',
        descriptionEn:
          'Include the #KuroShorts hashtag and anime category in the description so your video is recommended on viewers\' Shorts feeds.',
        keywords: ['#KuroShorts', 'Umpan Shorts', 'Kategori Anime'],
        keywordsEn: ['#KuroShorts', 'Shorts Feed', 'Anime Category'],
      },
    ],
    notes:
      'KuroShorts secara otomatis mendukung pemutaran putar berulang (looping) dengan sinkronisasi musik tanpa jeda.',
    notesEn:
      'KuroShorts automatically supports seamless looping playback with gapless music synchronization.',
  },
  {
    id: 'art-upload-3',
    category: 'Studio Kreator',
    title: 'Panduan Pembuatan dan Pemasangan Thumbnail Anime yang Menarik',
    titleEn: 'Guide to Creating and Setting Eye-Catching Anime Thumbnails',
    summary:
      'Gambar keluku (thumbnail) adalah elemen pertama yang dilihat calon penonton di beranda. Thumbnail berkualitas tinggi terbukti meningkatkan rasio klik-tayang (CTR) video Anda.',
    summaryEn:
      'The thumbnail is the first element prospective viewers see on the home feed. High-quality thumbnails are proven to boost your video\'s click-through rate (CTR).',
    steps: [
      {
        step: 1,
        title: 'Persiapkan Berkas Gambar Berkualitas Tinggi',
        titleEn: 'Prepare a High-Quality Image File',
        description:
          'Buat gambar berdimensi 1280x720 piksel (rasio 16:9) dengan ukuran berkas di bawah 5 MB berformat PNG atau WebP.',
        descriptionEn:
          'Create a 1280x720 pixel image (16:9 aspect ratio) under 5 MB in PNG or WebP format.',
        keywords: ['1280x720', 'Rasio 16:9', 'Format PNG'],
        keywordsEn: ['1280x720', '16:9 Ratio', 'PNG Format'],
      },
      {
        step: 2,
        title: 'Unggah Gambar pada Formulir Studio',
        titleEn: 'Upload the Image in the Studio Form',
        description:
          'Pada langkah detail unggah video, ketuk area Unggah Thumbnail Kustom dan pilih gambar dari penyimpanan perangkat.',
        descriptionEn:
          'In the video upload details step, tap the Upload Custom Thumbnail area and pick the image from your device storage.',
        keywords: ['Thumbnail Kustom', 'Formulir Studio'],
        keywordsEn: ['Custom Thumbnail', 'Studio Form'],
      },
    ],
    notes:
      'Hindari penggunaan gambar beresolusi rendah atau teks yang terlalu kecil agar tetap terbaca jelas di layar smartphone.',
    notesEn:
      'Avoid low-resolution images or overly small text so thumbnails remain crisp and legible on smartphone screens.',
  },
  {
    id: 'art-upload-4',
    category: 'Studio Kreator',
    title: 'Strategi Optimasi Judul, Tag Kategori, dan Deskripsi Video Anime',
    titleEn: 'Optimization Strategy for Anime Video Titles, Category Tags, and Descriptions',
    summary:
      'Pemanfaatan kata kunci anime yang tepat pada judul dan tag membantu algoritma KuroTube merekomendasikan karya Anda kepada audiens yang paling tepat.',
    summaryEn:
      'Using accurate anime keywords in titles and tags helps the KuroTube algorithm recommend your work to the right audience.',
    steps: [
      {
        step: 1,
        title: 'Tentukan Judul yang Informatif',
        titleEn: 'Write an Informative Title',
        description:
          'Sertakan judul anime, nomor episode atau tema video, serta label kualitas visual seperti [60FPS] atau [Anime MV].',
        descriptionEn:
          'Include the anime title, episode number or video theme, and visual quality tags such as [60FPS] or [Anime MV].',
        keywords: ['Judul Informatif', '[60FPS]', '[Anime MV]'],
        keywordsEn: ['Informative Title', '[60FPS]', '[Anime MV]'],
      },
      {
        step: 2,
        title: 'Pilih Kategori yang Relevan',
        titleEn: 'Select a Relevant Category',
        description:
          'Pilih kategori utama yang tepat (Musik, Anime MV, Gaming, Tutorial, atau Eksplorasi) pada menu tarik-turun kategori.',
        descriptionEn:
          'Select the appropriate primary category (Music, Anime MV, Gaming, Tutorial, or Exploration) from the category dropdown menu.',
        keywords: ['Kategori Utama', 'Anime MV', 'Musik'],
        keywordsEn: ['Primary Category', 'Anime MV', 'Music'],
      },
    ],
    notes:
      'Gunakan deskripsi untuk mencantumkan tautan media sosial kreator, kredit musik latar, dan stempel waktu (timestamps).',
    notesEn:
      'Use the description to list creator social links, background music credits, and chapter timestamps.',
  },
  {
    id: 'art-upload-5',
    category: 'Studio Kreator',
    title: 'Ketentuan Hak Cipta Anime, Lisensi Musik Latar, dan Sistem ContentID',
    titleEn: 'Anime Copyright Rules, Background Music Licensing, and the ContentID System',
    summary:
      'KuroTube menjunjung tinggi perlindungan hak kekayaan intelektual bagi pemegang lisensi studio anime dan komposer musik di seluruh dunia.',
    summaryEn:
      'KuroTube upholds intellectual property protection for anime studio licensors and music composers worldwide.',
    steps: [
      {
        step: 1,
        title: 'Pahami Kebijakan Penggunaan Wajar (Fair Use)',
        titleEn: 'Understand Fair Use Policy',
        description:
          'Karya AMV (Anime Music Video), ulasan, dan analisis visual diperbolehkan sejauh mengandung unsur transformasi kreatif dan tidak mengunggah ulang episode anime utuh tanpa izin.',
        descriptionEn:
          'AMVs (Anime Music Videos), reviews, and visual analyses are allowed as long as they contain creative transformation and do not re-upload full anime episodes without permission.',
        keywords: ['Fair Use', 'Transformasi Kreatif', 'Hak Cipta'],
        keywordsEn: ['Fair Use', 'Creative Transformation', 'Copyright'],
      },
      {
        step: 2,
        title: 'Pemeriksaan Otomatis ContentID',
        titleEn: 'Automated ContentID Scan',
        description:
          'Saat video diunggah, sistem pemindaian ContentID KuroTube akan mencocokkan audio dengan basis data lisensi. Jika terdeteksi musik berlisensi resmi, klaim hak cipta otomatis akan dibagikan dengan pemilik hak.',
        descriptionEn:
          'When a video is uploaded, KuroTube\'s ContentID scanner matches audio against our licensing database. If officially licensed music is detected, an automatic copyright claim is shared with the rights holder.',
        keywords: ['ContentID', 'Klaim Hak Cipta', 'Lisensi Musik'],
        keywordsEn: ['ContentID', 'Copyright Claim', 'Music License'],
      },
    ],
    notes:
      'Klaim hak cipta ContentID tidak akan membatasi pemutaran video Anda, kecuali pemilik hak cipta mengajukan permintaan penghapusan khusus.',
    notesEn:
      'A ContentID copyright claim will not restrict playback of your video unless the rights holder submits a specific takedown request.',
  },
  {
    id: 'art-upload-6',
    category: 'Studio Kreator',
    title: 'Menjadwalkan Tanggal dan Jam Publikasi Video Secara Otomatis',
    titleEn: 'Automatically Scheduling Video Publish Dates and Times',
    summary:
      'Unggah beberapa video sekaligus di akhir pekan lalu atur jadwal rilis otomatis agar saluran Anda konsisten tayang setiap hari.',
    summaryEn:
      'Upload multiple videos over the weekend and set automated release schedules so your channel stays consistent every day.',
    steps: [
      {
        step: 1,
        title: 'Buka Langkah Visibilitas saat Mengunggah',
        titleEn: 'Open the Visibility Step While Uploading',
        description:
          'Pada formulir Studio Unggah Video, masuk ke tahap akhir Visibilitas.',
        descriptionEn:
          'In the Studio Upload Video form, proceed to the final Visibility stage.',
        keywords: ['Jadwal Publikasi', 'Visibilitas'],
        keywordsEn: ['Publish Schedule', 'Visibility'],
      },
      {
        step: 2,
        title: 'Tentukan Tanggal, Jam, dan Zona Waktu',
        titleEn: 'Set Date, Time, and Time Zone',
        description:
          'Pilih opsi Jadwalkan, tentukan tanggal serta jam tayang terbaik audiens Anda, lalu tekan Simpan Jadwal.',
        descriptionEn:
          'Choose the Schedule option, set the date and optimal release hour for your audience, then tap Save Schedule.',
        keywords: ['Tayang Otomatis', 'Kalender Studio'],
        keywordsEn: ['Auto Publish', 'Studio Calendar'],
      },
    ],
  },
  {
    id: 'art-upload-7',
    category: 'Studio Kreator',
    title: 'Menyiapkan Tayangan Perdana (Premiere) untuk Rilis MV atau Episode Spesial',
    titleEn: 'Setting Up a Premiere for Music Video Releases or Special Episodes',
    summary:
      'Premiere menyatukan peluncuran video baru dengan live chat dan hitung mundur sinematik layaknya pemutaran bioskop bersama komunitas.',
    summaryEn:
      'Premiere pairs a new video launch with live chat and a cinematic countdown, turning the release into a shared theater event with your community.',
    steps: [
      {
        step: 1,
        title: 'Jadwalkan Video dan Centang Setel sebagai Premiere',
        titleEn: 'Schedule the Video and Check Set as Premiere',
        description:
          'Di menu Visibilitas unggahan, pilih Jadwalkan lalu centang kotak Setel sebagai Premiere.',
        descriptionEn:
          'In the upload Visibility menu, select Schedule and check the Set as Premiere box.',
        keywords: ['Set Premiere', 'Hitung Mundur'],
        keywordsEn: ['Set Premiere', 'Countdown'],
      },
      {
        step: 2,
        title: 'Pilih Tema Hitung Mundur dan Bagikan Tautan',
        titleEn: 'Choose a Countdown Theme and Share the Link',
        description:
          'Pilih tema visual hitung mundur 2 menit lalu bagikan tautan halaman tonton sebelum acara dimulai.',
        descriptionEn:
          'Pick a 2-minute visual countdown theme and share the watch page link before the event begins.',
        keywords: ['Tema Hitung Mundur', 'Halaman Tonton'],
        keywordsEn: ['Countdown Theme', 'Watch Page'],
      },
    ],
  },
  {
    id: 'art-upload-8',
    category: 'Studio Kreator',
    title: 'Mengunggah Berkas Takarir Multi-Bahasa Format SRT, VTT, atau ASS',
    titleEn: 'Uploading Multi-Language Subtitle Files in SRT, VTT, or ASS Format',
    summary:
      'Dukung audiens internasional dengan menambahkan beberapa berkas subtitle yang telah diterjemahkan ke berbagai bahasa.',
    summaryEn:
      'Support international audiences by attaching multiple subtitle files translated into different languages.',
    steps: [
      {
        step: 1,
        title: 'Buka Menu Subtitle di Detail Video Studio',
        titleEn: 'Open the Subtitles Menu in Studio Video Details',
        description:
          'Masuk ke Studio Kreator > Konten, pilih video yang diinginkan, lalu ketuk tab Subtitle.',
        descriptionEn:
          'Go to Creator Studio > Content, select the desired video, and tap the Subtitles tab.',
        keywords: ['Upload SRT', 'Subtitle ASS', 'VTT'],
        keywordsEn: ['Upload SRT', 'ASS Subtitle', 'VTT'],
      },
      {
        step: 2,
        title: 'Tambahkan Bahasa dan Unggah Berkas Teks',
        titleEn: 'Add Language and Upload Text File',
        description:
          'Ketuk Tambahkan Bahasa, pilih bahasa sasaran, lalu unggah file .srt atau .vtt yang sudah disinkronkan waktunya.',
        descriptionEn:
          'Tap Add Language, select the target language, and upload the time-synced .srt or .vtt file.',
        keywords: ['Multi-Bahasa', 'Sinkronisasi Waktu'],
        keywordsEn: ['Multi-Language', 'Time Sync'],
      },
    ],
  },
  {
    id: 'art-upload-9',
    category: 'Studio Kreator',
    title: 'Menambahkan Bab Video (Timestamps) di Deskripsi agar Mudah Dinavigasi',
    titleEn: 'Adding Video Chapters (Timestamps) in Descriptions for Easy Navigation',
    summary:
      'Penambahan stempel waktu berurutan di deskripsi otomatis membagi bilah pemutar menjadi segmen bab yang rapi.',
    summaryEn:
      'Adding sequential timestamps in the video description automatically splits the player scrubber into clean chapter segments.',
    steps: [
      {
        step: 1,
        title: 'Tulis Daftar Waktu Mulai dari 00:00',
        titleEn: 'Start the Timestamp List at 00:00',
        description:
          'Pada kotak deskripsi video di Studio, mulailah baris pertama daftar dengan 00:00 diikuti judul bab pembuka.',
        descriptionEn:
          'In the Studio video description box, start the first list line with 00:00 followed by the opening chapter title.',
        keywords: ['00:00', 'Video Chapters'],
        keywordsEn: ['00:00', 'Video Chapters'],
      },
      {
        step: 2,
        title: 'Cantumkan Minimal Tiga Stempel Waktu Berurutan',
        titleEn: 'Include at Least Three Sequential Timestamps',
        description:
          'Pastikan setiap bab berdurasi minimal 10 detik dan disusun secara berurutan menaik (misal 00:00, 01:25, 04:10).',
        descriptionEn:
          'Ensure each chapter is at least 10 seconds long and listed in ascending chronological order (e.g. 00:00, 01:25, 04:10).',
        keywords: ['Urutan Bab', 'Deskripsi Video'],
        keywordsEn: ['Chapter Order', 'Video Description'],
      },
    ],
  },
  {
    id: 'art-upload-10',
    category: 'Studio Kreator',
    title: 'Mengonfigurasi Layar Akhir (End Screen) untuk Rekomendasi Video Berikutnya',
    titleEn: 'Configuring End Screens to Recommend Next Videos',
    summary:
      'Manfaatkan 5 hingga 20 detik terakhir video untuk menampilkan tombol Subscribe serta tautan ke playlist atau video Anda yang lain.',
    summaryEn:
      'Use the final 5 to 20 seconds of a video to display a Subscribe button along with links to your other playlists or videos.',
    steps: [
      {
        step: 1,
        title: 'Buka Editor Layar Akhir di Studio',
        titleEn: 'Open the End Screen Editor in Studio',
        description:
          'Pilih video berdurasi minimal 25 detik di Studio Kreator lalu masuk ke menu Editor > Layar Akhir.',
        descriptionEn:
          'Select a video at least 25 seconds long in Creator Studio, then open Editor > End Screen.',
        keywords: ['End Screen', 'Layar Akhir'],
        keywordsEn: ['End Screen', 'Outro Cards'],
      },
      {
        step: 2,
        title: 'Tambahkan Elemen Video, Playlist, atau Tombol Subscribe',
        titleEn: 'Add Video, Playlist, or Subscribe Elements',
        description:
          'Pilih tata letak template yang tersedia, atur posisi kotak kartu, lalu tekan Simpan.',
        descriptionEn:
          'Pick an available template layout, adjust the card positions, and tap Save.',
        keywords: ['Elemen Subscribe', 'Template Kartu'],
        keywordsEn: ['Subscribe Element', 'Card Templates'],
      },
    ],
  },
  {
    id: 'art-upload-11',
    category: 'Studio Kreator',
    title: 'Mengatur Video Unggulan Saluran (Channel Trailer) untuk Pengunjung Baru',
    titleEn: 'Setting a Channel Trailer for New Visitors',
    summary:
      'Tampilkan video perkenalan atau karya terbaik Anda secara otomatis di bagian paling atas halaman kanal.',
    summaryEn:
      'Automatically showcase an introduction video or your best work at the very top of your channel page.',
    steps: [
      {
        step: 1,
        title: 'Buka Menu Penyesuaian Saluran di Studio',
        titleEn: 'Open Channel Customization in Studio',
        description:
          'Masuk ke Studio Kreator > Penyesuaian > Tata Letak.',
        descriptionEn:
          'Go to Creator Studio > Customization > Layout.',
        keywords: ['Channel Trailer', 'Tata Letak Saluran'],
        keywordsEn: ['Channel Trailer', 'Channel Layout'],
      },
      {
        step: 2,
        title: 'Pilih Video Trailer dan Video Unggulan Pelanggan',
        titleEn: 'Choose Trailer and Featured Video for Subscribers',
        description:
          'Tetapkan satu video untuk pengunjung yang belum berlangganan dan satu video terbaru bagi pelanggan setia.',
        descriptionEn:
          'Assign one video for non-subscribed visitors and one recent highlight video for returning subscribers.',
        keywords: ['Pengunjung Baru', 'Pelanggan Setia'],
        keywordsEn: ['New Visitors', 'Returning Subscribers'],
      },
    ],
  },
  {
    id: 'art-upload-12',
    category: 'Studio Kreator',
    title: 'Mengelola Draf Unggahan Video yang Tertunda atau Belum Selesai',
    titleEn: 'Managing Pending or Incomplete Video Upload Drafts',
    summary:
      'Berkas video yang sedang diunggah atau metadata yang belum lengkap tersimpan otomatis sebagai Draf hingga Anda siap menerbitkannya.',
    summaryEn:
      'Videos still uploading or missing required metadata are automatically saved as Drafts until you are ready to publish them.',
    steps: [
      {
        step: 1,
        title: 'Akses Filter Draf di Menu Konten',
        titleEn: 'Access the Drafts Filter in Content',
        description:
          'Buka Studio Kreator > Konten dan filter status visibilitas ke Draf.',
        descriptionEn:
          'Open Creator Studio > Content and filter the visibility status to Drafts.',
        keywords: ['Draf Unggahan', 'Status Konten'],
        keywordsEn: ['Upload Drafts', 'Content Status'],
      },
      {
        step: 2,
        title: 'Lanjutkan Pengeditan atau Hapus Draf',
        titleEn: 'Resume Editing or Delete Drafts',
        description:
          'Ketuk judul draf untuk melengkapi deskripsi, thumbnail, serta menentukan jadwal publikasi.',
        descriptionEn:
          'Tap the draft title to finish filling in the description, thumbnail, and publication schedule.',
        keywords: ['Lengkapi Metadata', 'Hapus Draf'],
        keywordsEn: ['Complete Metadata', 'Delete Draft'],
      },
    ],
  },
  {
    id: 'art-upload-13',
    category: 'Studio Kreator',
    title: 'Memperbarui Judul, Deskripsi, dan Thumbnail Setelah Video Dipublikasikan',
    titleEn: 'Updating Titles, Descriptions, and Thumbnails After Publishing',
    summary:
      'Lakukan optimasi atau uji coba pergantian thumbnail apabila rasio klik-tayang video terlihat masih bisa ditingkatkan.',
    summaryEn:
      'Optimize metadata or test updated thumbnails whenever a published video\'s click-through rate has room to grow.',
    steps: [
      {
        step: 1,
        title: 'Pilih Video dari Daftar Konten Studio',
        titleEn: 'Select the Video from Studio Content List',
        description:
          'Buka Studio Kreator > Konten lalu ketuk ikon Edit (pensil) pada video target.',
        descriptionEn:
          'Open Creator Studio > Content and tap the Edit (pencil) icon on the target video.',
        keywords: ['Edit Video', 'Optimasi CTR'],
        keywordsEn: ['Edit Video', 'CTR Optimization'],
      },
      {
        step: 2,
        title: 'Ubah Metadata dan Tekan Simpan',
        titleEn: 'Update Metadata and Tap Save',
        description:
          'Ganti gambar thumbnail atau perbaiki judul, lalu tekan Simpan di sudut kanan atas. Perubahan berlaku tanpa mereset jumlah tayangan.',
        descriptionEn:
          'Swap the thumbnail image or refine the title, then tap Save in the top-right corner. Changes apply without resetting view counts.',
        keywords: ['Ubah Thumbnail', 'Simpan Perubahan'],
        keywordsEn: ['Change Thumbnail', 'Save Changes'],
      },
    ],
  },
  {
    id: 'art-upload-14',
    category: 'Studio Kreator',
    title: 'Memotong Bagian Awal, Tengah, atau Akhir Video via Editor Studio',
    titleEn: 'Trimming Start, Middle, or End Video Segments via Studio Editor',
    summary:
      'Hapus bagian layar tunggu yang terlalu panjang atau segmen keliru pasca-live tanpa perlu menghapus dan mengunggah ulang video.',
    summaryEn:
      'Remove overly long waiting screens or post-livestream mistakes without having to delete and re-upload your video.',
    steps: [
      {
        step: 1,
        title: 'Buka Alat Pangkas (Trim & Cut) di Studio',
        titleEn: 'Open Trim & Cut Tool in Studio',
        description:
          'Masuk ke detail video di Studio Kreator lalu pilih menu Editor > Pangkas & Potong.',
        descriptionEn:
          'Go to video details in Creator Studio and choose Editor > Trim & Cut.',
        keywords: ['Trim & Cut', 'Editor Video'],
        keywordsEn: ['Trim & Cut', 'Video Editor'],
      },
      {
        step: 2,
        title: 'Tandai Rentang Waktu yang Dihapus dan Proses',
        titleEn: 'Mark Ranges to Remove and Process',
        description:
          'Seret pegangan potong biru atau buat pemisahan segmen tengah, pratinjau hasilnya, lalu klik Simpan untuk pemrosesan ulang di server.',
        descriptionEn:
          'Drag the blue trim handles or create middle splits, preview the result, and click Save to reprocess on the server.',
        keywords: ['Potong Tengah', 'Proses Server'],
        keywordsEn: ['Middle Cut', 'Server Processing'],
      },
    ],
  },
  {
    id: 'art-upload-15',
    category: 'Studio Kreator',
    title: 'Menerapkan Pembatasan Usia Konten (18+) dan Penandaan Audiens',
    titleEn: 'Applying Age Restrictions (18+) and Audience Labeling',
    summary:
      'Pastikan anime bertema dewasa, horor intens, atau adegan pertarungan berdarah ditandai secara tepat demi kepatuhan komunitas.',
    summaryEn:
      'Ensure mature-themed anime, intense horror, or graphic action scenes are labeled accurately for community compliance.',
    steps: [
      {
        step: 1,
        title: 'Buka Bagian Audiens pada Detail Unggahan',
        titleEn: 'Open the Audience Section in Upload Details',
        description:
          'Di formulir Studio unggah/edit video, gulir ke bagian Audiens & Pembatasan Usia.',
        descriptionEn:
          'In the Studio upload/edit form, scroll down to the Audience & Age Restriction section.',
        keywords: ['Pembatasan Usia', 'Konten 18+'],
        keywordsEn: ['Age Restriction', '18+ Content'],
      },
      {
        step: 2,
        title: 'Pilih Opsi Khusus Penonton Dewasa',
        titleEn: 'Select Mature Audience Only',
        description:
          'Aktifkan opsi Batasi video saya hanya untuk penonton berusia 18 tahun ke atas apabila diperlukan.',
        descriptionEn:
          'Enable the option to restrict your video to viewers aged 18 and over when appropriate.',
        keywords: ['Kepatuhan Komunitas', 'Filter Usia'],
        keywordsEn: ['Community Compliance', 'Age Filter'],
      },
    ],
  },
  {
    id: 'art-upload-16',
    category: 'Studio Kreator',
    title: 'Menambahkan Label Pengungkapan Promosi Berbayar dan Sponsor',
    titleEn: 'Adding Paid Promotion and Sponsorship Disclosure Labels',
    summary:
      'Transparansi kepada penonton wajib dilakukan apabila video Anda mengandung ulasan produk berbayar, sponsor gim, atau endorsement.',
    summaryEn:
      'Viewer transparency is required whenever your video includes paid product reviews, game sponsorships, or endorsements.',
    steps: [
      {
        step: 1,
        title: 'Buka Opsi Lanjutan di Detail Video',
        titleEn: 'Open Advanced Options in Video Details',
        description:
          'Masuk ke halaman Edit Video di Studio lalu ketuk Tampilkan Lebih Banyak.',
        descriptionEn:
          'Open the Edit Video page in Studio and tap Show More.',
        keywords: ['Promosi Berbayar', 'Sponsor'],
        keywordsEn: ['Paid Promotion', 'Sponsorship'],
      },
      {
        step: 2,
        title: 'Centang Video Mengandung Promosi Berbayar',
        titleEn: 'Check My Video Contains Paid Promotion',
        description:
          'Aktifkan kotak centang deklarasi agar label informasi singkat tampil di awal pemutaran video.',
        descriptionEn:
          'Enable the disclosure checkbox so a brief notice banner appears at the start of playback.',
        keywords: ['Deklarasi Sponsor', 'Transparansi'],
        keywordsEn: ['Sponsor Disclosure', 'Transparency'],
      },
    ],
  },
  {
    id: 'art-upload-17',
    category: 'Studio Kreator',
    title: 'Memahami Dasbor Analitik Tayangan, Waktu Tonton, dan Pertumbuhan Pelanggan',
    titleEn: 'Understanding the Views, Watch Time, and Subscriber Growth Analytics Dashboard',
    summary:
      'Pantau perkembangan saluran Anda secara real-time melalui grafik metrik utama di dasbor Studio Kreator.',
    summaryEn:
      'Track your channel growth in real time through key metric charts in the Creator Studio dashboard.',
    steps: [
      {
        step: 1,
        title: 'Buka Tab Analitik di Studio Kreator',
        titleEn: 'Open the Analytics Tab in Creator Studio',
        description:
          'Ketuk menu Analitik pada saluran Anda untuk melihat ringkasan performa 28 hari terakhir.',
        descriptionEn:
          'Tap the Analytics menu on your channel to view a 28-day performance overview.',
        keywords: ['Analitik Saluran', 'Jam Tonton'],
        keywordsEn: ['Channel Analytics', 'Watch Hours'],
      },
      {
        step: 2,
        title: 'Bandingkan Rentang Waktu 7, 28, atau 90 Hari',
        titleEn: 'Compare 7, 28, or 90-Day Ranges',
        description:
          'Gunakan pemilih periode di pojok kanan atas untuk mengevaluasi dampak setiap video terhadap lonjakan pelanggan.',
        descriptionEn:
          'Use the date-range picker in the top-right corner to evaluate how each upload drives subscriber spikes.',
        keywords: ['Metrik Utama', 'Pertumbuhan Pelanggan'],
        keywordsEn: ['Key Metrics', 'Subscriber Growth'],
      },
    ],
  },
  {
    id: 'art-upload-18',
    category: 'Studio Kreator',
    title: 'Membaca Grafik Retensi Penonton dan Titik Penurunan (Drop-off)',
    titleEn: 'Reading Audience Retention Graphs and Drop-off Points',
    summary:
      'Kurva retensi menunjukkan detik mana saja penonton paling sering melompat, menonton ulang, atau meninggalkan video Anda.',
    summaryEn:
      'The retention curve highlights the exact seconds where viewers skip ahead, replay, or leave your video.',
    steps: [
      {
        step: 1,
        title: 'Pilih Video Spesifik di Menu Analitik',
        titleEn: 'Select a Specific Video in Analytics',
        description:
          'Buka Analitik > Konten lalu pilih salah satu video berdurasi panjang untuk membuka detail retensi.',
        descriptionEn:
          'Open Analytics > Content and choose a full-length video to inspect retention details.',
        keywords: ['Grafik Retensi', 'Drop-off'],
        keywordsEn: ['Retention Graph', 'Drop-off'],
      },
      {
        step: 2,
        title: 'Identifikasi Puncak dan Lembah Grafik',
        titleEn: 'Identify Peaks and Valleys on the Chart',
        description:
          'Ketuk titik lonjakan (spike) untuk melihat adegan yang paling sering diputar ulang, serta perbaiki bagian yang menyebabkan banyak penonton keluar.',
        descriptionEn:
          'Tap spike points to spot the most replayed scenes and improve sections where viewers commonly drop off.',
        keywords: ['Momen Puncak', 'Evaluasi Konten'],
        keywordsEn: ['Peak Moments', 'Content Review'],
      },
    ],
  },
  {
    id: 'art-upload-19',
    category: 'Studio Kreator',
    title: 'Menganalisis Demografi Audiens dan Jam Aktif Penonton Saluran',
    titleEn: 'Analyzing Audience Demographics and Active Viewer Hours',
    summary:
      'Ketahui rentang usia, wilayah geografis, serta jam puncak ketika pelanggan Anda paling aktif membuka KuroTube.',
    summaryEn:
      'Learn age brackets, geographic regions, and the peak hours when your subscribers are most active on KuroTube.',
    steps: [
      {
        step: 1,
        title: 'Buka Sub-tab Pemirsa (Audience) di Analitik',
        titleEn: 'Open the Audience Sub-tab in Analytics',
        description:
          'Di halaman Analitik Studio Kreator, geser tab teratas ke bagian Pemirsa.',
        descriptionEn:
          'On the Creator Studio Analytics page, switch the top tab to Audience.',
        keywords: ['Demografi Audiens', 'Jam Aktif'],
        keywordsEn: ['Audience Demographics', 'Active Hours'],
      },
      {
        step: 2,
        title: 'Tinjau Peta Panas Waktu Aktif Penonton',
        titleEn: 'Review the Viewer Active Times Heatmap',
        description:
          'Lihat bar ungu gelap pada grafik Kapan Penonton Anda Membuka KuroTube untuk menentukan jadwal upload terbaik.',
        descriptionEn:
          'Look at the darkest purple bars on the "When Your Viewers Are on KuroTube" chart to pick optimal upload times.',
        keywords: ['Peta Panas', 'Jadwal Upload Optimal'],
        keywordsEn: ['Heatmap', 'Optimal Upload Schedule'],
      },
    ],
  },
  {
    id: 'art-upload-20',
    category: 'Studio Kreator',
    title: 'Mengekspor Laporan Analitik Saluran dalam Format CSV dan Lembar Kerja',
    titleEn: 'Exporting Channel Analytics Reports as CSV and Spreadsheets',
    summary:
      'Unduh data tabel performa video secara menyeluruh untuk keperluan presentasi kepada sponsor atau arsip tim produksi.',
    summaryEn:
      'Download complete video performance tables for sponsor decks or production team archives.',
    steps: [
      {
        step: 1,
        title: 'Masuk ke Mode Lanjutan Analitik Studio',
        titleEn: 'Enter Studio Analytics Advanced Mode',
        description:
          'Buka Analitik di Studio Kreator dan pilih tombol Lihat Lebih Banyak / Mode Lanjutan.',
        descriptionEn:
          'Open Analytics in Creator Studio and select View More / Advanced Mode.',
        keywords: ['Ekspor CSV', 'Laporan Sponsor'],
        keywordsEn: ['CSV Export', 'Sponsor Report'],
      },
      {
        step: 2,
        title: 'Ketuk Ikon Ekspor di Pojok Kanan Atas',
        titleEn: 'Tap the Export Icon in the Top Right',
        description:
          'Pilih format CSV (.csv) untuk mengunduh rincian metrik per video dalam rentang tanggal pilihan.',
        descriptionEn:
          'Select CSV (.csv) format to download per-video metric breakdowns for your selected date range.',
        keywords: ['Metrik Video', 'Unduh Laporan'],
        keywordsEn: ['Video Metrics', 'Download Report'],
      },
    ],
  },
  {
    id: 'art-upload-21',
    category: 'Studio Kreator',
    title: 'Memulai Siaran Langsung (Live Streaming) Gameplay atau Sesi Menggambar',
    titleEn: 'Starting a Live Stream for Gameplay or Drawing Sessions',
    summary:
      'Berinteraksi langsung dengan komunitas penggemar anime melalui streaming langsung beresolusi hingga 1080p 60FPS.',
    summaryEn:
      'Interact live with the anime fan community through live streams up to 1080p 60FPS.',
    prerequisites: 'Akun terverifikasi tanpa pelanggaran pedoman aktif dalam 90 hari terakhir.',
    prerequisitesEn: 'Verified account with no active guideline strikes in the past 90 days.',
    steps: [
      {
        step: 1,
        title: 'Buka Menu Siaran Langsung dari Tombol Buat (+)',
        titleEn: 'Open Go Live from the Create (+) Button',
        description:
          'Ketuk tombol Tambah (+) lalu pilih Mulai Siaran Langsung atau atur Stream Key dari dasbor Studio.',
        descriptionEn:
          'Tap the Add (+) button and pick Go Live, or configure your Stream Key from the Studio dashboard.',
        keywords: ['Live Streaming', 'Stream Key'],
        keywordsEn: ['Live Streaming', 'Stream Key'],
      },
      {
        step: 2,
        title: 'Konfigurasi Judul, Kategori, dan Perangkat Lunak RTMP',
        titleEn: 'Configure Title, Category, and RTMP Software',
        description:
          'Salin URL Server dan Stream Key ke OBS Studio atau pilih kamera ponsel untuk langsung mengudara.',
        descriptionEn:
          'Copy the Server URL and Stream Key into OBS Studio or select your mobile camera to go live immediately.',
        keywords: ['OBS Studio', 'RTMP', '60FPS Live'],
        keywordsEn: ['OBS Studio', 'RTMP', '60FPS Live'],
      },
    ],
  },
  {
    id: 'art-upload-22',
    category: 'Studio Kreator',
    title: 'Mengatur Latensi Ultra-Rendah (Ultra-Low Latency) saat Live Streaming',
    titleEn: 'Configuring Ultra-Low Latency for Live Streaming',
    summary:
      'Minimalkan jeda waktu antara ucapan Anda di mikrofon dan respons penonton di kolom Live Chat hingga kurang dari 2 detik.',
    summaryEn:
      'Minimize the delay between your mic audio and viewer responses in Live Chat to under 2 seconds.',
    steps: [
      {
        step: 1,
        title: 'Buka Ruang Kontrol Live di Studio',
        titleEn: 'Open the Live Control Room in Studio',
        description:
          'Sebelum menekan Mulai Live, gulir ke bagian Pengaturan Stream di Ruang Kontrol Siaran.',
        descriptionEn:
          'Before pressing Go Live, scroll to Stream Settings in the Live Control Room.',
        keywords: ['Ultra-Low Latency', 'Ruang Kontrol Live'],
        keywordsEn: ['Ultra-Low Latency', 'Live Control Room'],
      },
      {
        step: 2,
        title: 'Pilih Opsi Latensi Ultra-Rendah',
        titleEn: 'Select the Ultra-Low Latency Option',
        description:
          'Pilih Latensi Ultra-Rendah untuk obrolan interaktif cepat, atau Latensi Normal jika mengutamakan ketajaman visual 4K.',
        descriptionEn:
          'Choose Ultra-Low Latency for snappy real-time chat interaction, or Normal Latency if prioritizing 4K visual sharpness.',
        keywords: ['Respons Cepat', 'Live Chat'],
        keywordsEn: ['Fast Response', 'Live Chat'],
      },
    ],
  },
  {
    id: 'art-upload-23',
    category: 'Studio Kreator',
    title: 'Mengelola Arsip VOD Otomatis Setelah Siaran Langsung Berakhir',
    titleEn: 'Managing Automatic VOD Archives After a Live Stream Ends',
    summary:
      'Simpan rekaman siaran langsung sebagai video VOD yang dapat ditonton ulang oleh penonton yang melewatkan sesi live.',
    summaryEn:
      'Save live stream recordings as VOD videos so viewers who missed the broadcast can watch on demand.',
    steps: [
      {
        step: 1,
        title: 'Aktifkan Opsi Arsipkan Siaran sebagai Publik atau Tidak Publik',
        titleEn: 'Set Post-Stream Archive to Public or Unlisted',
        description:
          'Di Ruang Kontrol Live, atur visibilitas pasca-live ke Tidak Publik jika ingin memangkas bagian awal sebelum dipublikasikan.',
        descriptionEn:
          'In the Live Control Room, set post-stream visibility to Unlisted if you plan to trim the intro before making it public.',
        keywords: ['Arsip VOD', 'Pasca-Live'],
        keywordsEn: ['VOD Archive', 'Post-Live'],
      },
      {
        step: 2,
        title: 'Tunggu Pemrosesan Chat Replay Selesai',
        titleEn: 'Wait for Chat Replay Processing',
        description:
          'Rekaman obrolan langsung akan otomatis tersinkronisasi dengan video VOD dalam beberapa menit setelah siaran ditutup.',
        descriptionEn:
          'Live chat logs automatically sync with the VOD replay within a few minutes after the broadcast ends.',
        keywords: ['Chat Replay', 'VOD'],
        keywordsEn: ['Chat Replay', 'VOD'],
      },
    ],
  },
  {
    id: 'art-upload-24',
    category: 'Studio Kreator',
    title: 'Mengajukan Sanggahan (Dispute) atas Klaim Hak Cipta ContentID yang Keliru',
    titleEn: 'Disputing an Erroneous ContentID Copyright Claim',
    summary:
      'Jika video Anda menggunakan musik bebas royalti atau berlisensi resmi tetapi terkena klaim keliru, ajukan sengketa langsung melalui Studio.',
    summaryEn:
      'If your video uses royalty-free or properly licensed audio yet receives an inaccurate claim, submit a dispute directly in Studio.',
    steps: [
      {
        step: 1,
        title: 'Buka Detail Klaim pada Video Terkait',
        titleEn: 'Open Claim Details on the Affected Video',
        description:
          'Di Studio Kreator > Konten, ketuk label Klaim Hak Cipta pada kolom Pembatasan lalu pilih Lihat Detail.',
        descriptionEn:
          'In Creator Studio > Content, tap the Copyright Claim badge in the Restrictions column and choose View Details.',
        keywords: ['Sanggahan ContentID', 'Dispute'],
        keywordsEn: ['ContentID Dispute', 'Claim Appeal'],
      },
      {
        step: 2,
        title: 'Pilih Alasan Sengketa dan Lampirkan Lisensi',
        titleEn: 'Choose Dispute Reason and Attach License',
        description:
          'Pilih opsi Saya memiliki lisensi resmi atau Karya asli saya, masukkan bukti kode lisensi musik, lalu kirimkan.',
        descriptionEn:
          'Select "I hold an official license" or "Original work", attach your license proof code, and submit.',
        keywords: ['Bukti Lisensi', 'Bebas Royalti'],
        keywordsEn: ['License Proof', 'Royalty-Free'],
      },
    ],
  },
  {
    id: 'art-upload-25',
    category: 'Studio Kreator',
    title: 'Memahami Perbedaan Teguran Hak Cipta (Copyright Strike) dan Klaim Biasa',
    titleEn: 'Understanding Copyright Strikes vs. Standard Claims',
    summary:
      'Ketahui konsekuensi hukum serta langkah pemulihan apabila saluran menerima teguran penghapusan hak cipta resmi.',
    summaryEn:
      'Understand the legal implications and recovery steps if your channel receives a formal copyright takedown strike.',
    steps: [
      {
        step: 1,
        title: 'Periksa Panel Teguran di Dasbor Studio',
        titleEn: 'Check the Strikes Panel in Studio Dashboard',
        description:
          'Buka Dasbor Studio Kreator untuk melihat apakah terdapat teguran aktif beserta tanggal kedaluwarsanya.',
        descriptionEn:
          'Open the Creator Studio Dashboard to check for any active strikes and their expiration dates.',
        keywords: ['Copyright Strike', 'Teguran Aktif'],
        keywordsEn: ['Copyright Strike', 'Active Strike'],
      },
      {
        step: 2,
        title: 'Selesaikan Sekolah Hak Cipta atau Minta Pencabutan',
        titleEn: 'Complete Copyright School or Request Retraction',
        description:
          'Teguran berlaku selama 90 hari atau dapat dicabut lebih cepat jika pemilik hak menarik klaim atau permohonan banding diterima.',
        descriptionEn:
          'Strikes last 90 days or can be cleared sooner if the claimant retracts the notice or an appeal is upheld.',
        keywords: ['90 Hari', 'Pencabutan Klaim'],
        keywordsEn: ['90 Days', 'Claim Retraction'],
      },
    ],
  },
  {
    id: 'art-upload-26',
    category: 'Studio Kreator',
    title: 'Menggunakan Pustaka Audio Bebas Royalti KuroTube (KuroAudio Library)',
    titleEn: 'Using the KuroTube Royalty-Free Audio Library (KuroAudio Library)',
    summary:
      'Unduh ratusan musik latar instrumental lo-fi, orkestra anime, dan efek suara gratis tanpa khawatir klaim hak cipta.',
    summaryEn:
      'Download hundreds of free lo-fi instrumentals, anime orchestral tracks, and sound effects with zero copyright claim worries.',
    steps: [
      {
        step: 1,
        title: 'Buka Menu Pustaka Audio di Studio Kreator',
        titleEn: 'Open Audio Library in Creator Studio',
        description:
          'Masuk ke Studio Kreator lalu pilih ikon nada musik (Pustaka Audio) di menu navigasi.',
        descriptionEn:
          'Open Creator Studio and select the music note icon (Audio Library) from the navigation menu.',
        keywords: ['KuroAudio Library', 'Bebas Royalti'],
        keywordsEn: ['KuroAudio Library', 'Royalty-Free'],
      },
      {
        step: 2,
        title: 'Filter Berdasarkan Suasana dan Unduh Trek',
        titleEn: 'Filter by Mood and Download Tracks',
        description:
          'Saring berdasarkan genre, tempo, atau suasana hati, putar pratinjau, lalu unduh berkas audio WAV/MP3 berkualitas tinggi.',
        descriptionEn:
          'Filter by genre, tempo, or mood, preview the track, and download high-quality WAV or MP3 audio files.',
        keywords: ['Lo-fi Anime', 'Efek Suara'],
        keywordsEn: ['Anime Lo-fi', 'Sound Effects'],
      },
    ],
  },
  {
    id: 'art-upload-27',
    category: 'Studio Kreator',
    title: 'Menggunakan Template Deskripsi Bawaan untuk Mempercepat Proses Unggah',
    titleEn: 'Using Default Description Templates to Speed Up Uploads',
    summary:
      'Atur teks default seperti tautan donasi, kredit peralatan, dan tagar standar agar otomatis terisi di setiap unggahan video baru.',
    summaryEn:
      'Set default text such as donation links, gear credits, and standard hashtags to pre-fill on every new video upload.',
    steps: [
      {
        step: 1,
        title: 'Masuk ke Pengaturan Studio > Default Upload',
        titleEn: 'Go to Studio Settings > Upload Defaults',
        description:
          'Buka Studio Kreator > Pengaturan (ikon roda gigi) lalu pilih tab Default Upload.',
        descriptionEn:
          'Open Creator Studio > Settings (gear icon) and choose the Upload Defaults tab.',
        keywords: ['Default Upload', 'Template Deskripsi'],
        keywordsEn: ['Upload Defaults', 'Description Template'],
      },
      {
        step: 2,
        title: 'Simpan Teks Deskripsi dan Visibilitas Standar',
        titleEn: 'Save Default Description and Visibility',
        description:
          'Isi kerangka deskripsi serta pilih kategori dan bahasa video bawaan Anda lalu tekan Simpan.',
        descriptionEn:
          'Fill in your description boilerplate, select your default category and language, then tap Save.',
        keywords: ['Tagar Standar', 'Otomatisasi'],
        keywordsEn: ['Default Hashtags', 'Automation'],
      },
    ],
  },
  {
    id: 'art-upload-28',
    category: 'Studio Kreator',
    title: 'Menambahkan Kartu Info (Info Cards) di Tengah Pemutaran Video',
    titleEn: 'Adding Info Cards During Video Playback',
    summary:
      'Tampilkan tautan mengambang singkat di pojok kanan atas video saat Anda menyebutkan episode sebelumnya atau playlist terkait.',
    summaryEn:
      'Show a subtle floating link in the top-right corner of the video whenever you reference a previous episode or related playlist.',
    steps: [
      {
        step: 1,
        title: 'Pilih Menu Kartu di Editor Video Studio',
        titleEn: 'Select Cards in the Studio Video Editor',
        description:
          'Masuk ke detail video > Editor > Kartu Info.',
        descriptionEn:
          'Open video details > Editor > Info Cards.',
        keywords: ['Info Cards', 'Tautan Mengambang'],
        keywordsEn: ['Info Cards', 'Floating Links'],
      },
      {
        step: 2,
        title: 'Tentukan Detik Kemunculan dan Konten Tertaut',
        titleEn: 'Set Appearance Timestamp and Linked Content',
        description:
          'Geser penanda waktu ke momen saat Anda menyebut referensi, pilih Video atau Playlist, dan simpan.',
        descriptionEn:
          'Move the playhead to the exact moment you mention the reference, pick a Video or Playlist, and save.',
        keywords: ['Detik Kemunculan', 'Referensi Video'],
        keywordsEn: ['Trigger Timestamp', 'Video Reference'],
      },
    ],
  },
  {
    id: 'art-upload-29',
    category: 'Studio Kreator',
    title: 'Membuat Trailer Ringkas dan Mengelompokkan Bagian Saluran (Sections)',
    titleEn: 'Creating Channel Sections to Organize Your Channel Home',
    summary:
      'Tata tampilan beranda kanal Anda agar rapi dengan baris terpisah untuk Anime MV, KuroShorts, Seri Terpopuler, dan Unggahan Terbaru.',
    summaryEn:
      'Keep your channel homepage neatly organized with dedicated shelves for Anime MVs, KuroShorts, Popular Series, and Latest Uploads.',
    steps: [
      {
        step: 1,
        title: 'Buka Penyesuaian Tata Letak di Studio',
        titleEn: 'Open Layout Customization in Studio',
        description:
          'Navigasikan ke Studio Kreator > Penyesuaian > Tata Letak > Bagian Unggulan.',
        descriptionEn:
          'Navigate to Creator Studio > Customization > Layout > Featured Sections.',
        keywords: ['Sections', 'Beranda Kanal'],
        keywordsEn: ['Sections', 'Channel Home'],
      },
      {
        step: 2,
        title: 'Tambahkan dan Susun Ulang Baris Konten',
        titleEn: 'Add and Reorder Content Shelves',
        description:
          'Tekan Tambah Bagian, pilih kategori atau playlist tertentu, lalu seret pegangan untuk mengurutkannya.',
        descriptionEn:
          'Tap Add Section, pick a category or playlist, then drag the handle to rearrange row order.',
        keywords: ['Susun Baris', 'Playlist Unggulan'],
        keywordsEn: ['Reorder Rows', 'Featured Playlists'],
      },
    ],
  },
  {
    id: 'art-upload-30',
    category: 'Studio Kreator',
    title: 'Mengelola Opsi Visibilitas Video: Publik, Tidak Publik, dan Pribadi',
    titleEn: 'Managing Video Visibility: Public, Unlisted, and Private',
    summary:
      'Pahami kapan harus memilih status Tidak Publik (Unlisted) untuk dibagikan via tautan khusus vs Pribadi (Private) untuk arsip internal.',
    summaryEn:
      'Know when to use Unlisted for link-only previews versus Private for internal channel archives.',
    steps: [
      {
        step: 1,
        title: 'Pilih Status Saat Unggah atau Edit Konten',
        titleEn: 'Choose Visibility Status When Uploading or Editing',
        description:
          'Buka dropdown Visibilitas di halaman detail video dalam Studio Kreator.',
        descriptionEn:
          'Open the Visibility dropdown on the video details page inside Creator Studio.',
        keywords: ['Publik', 'Tidak Publik', 'Pribadi'],
        keywordsEn: ['Public', 'Unlisted', 'Private'],
      },
      {
        step: 2,
        title: 'Terapkan Visibilitas Sesuai Kebutuhan',
        titleEn: 'Apply the Visibility That Fits Your Needs',
        description:
          'Pilih Publik agar tampil di pencarian, Tidak Publik untuk pratinjau klien lewat tautan, atau Pribadi agar hanya dapat dilihat akun Anda.',
        descriptionEn:
          'Choose Public for search discovery, Unlisted for link-shared client previews, or Private so only your account can view it.',
        keywords: ['Unlisted', 'Pratinjau Klien'],
        keywordsEn: ['Unlisted', 'Client Preview'],
      },
    ],
  },
];
