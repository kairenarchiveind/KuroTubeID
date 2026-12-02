/**
 * KuroTube Legal Documents Configuration (Part D: D-LEG-01 .. D-LEG-04)
 * Single source of truth for Terms of Service, Privacy Policy, and Community Guidelines.
 */

export const LEGAL_DOCUMENTS_VERSION = '2026.11.01';
export const LEGAL_LAST_UPDATED_ISO = '2026-11-01';
export const LEGAL_CONTACT_EMAIL = 'support@kurotube.app';
export const LEGAL_DPO_EMAIL = 'privacy@kurotube.app';
export const LEGAL_ABUSE_EMAIL = 'safety@kurotube.app';

export interface LegalSection {
  id: string;
  headingEn: string;
  headingId: string;
  paragraphsEn: string[];
  paragraphsId: string[];
}

export interface LegalDocSpec {
  slug: 'terms' | 'privacy' | 'guidelines';
  titleEn: string;
  titleId: string;
  subtitleEn: string;
  subtitleId: string;
  sections: LegalSection[];
}

export const LEGAL_DOCUMENTS: Record<'terms' | 'privacy' | 'guidelines', LegalDocSpec> = {
  terms: {
    slug: 'terms',
    titleEn: 'KuroTube Terms of Service',
    titleId: 'Ketentuan Layanan KuroTube',
    subtitleEn: 'Governing rules for using the KuroTube streaming platform, virtual rewards, and creator tools.',
    subtitleId: 'Aturan penggunaan platform streaming KuroTube, koin virtual, dan fitur kreator.',
    sections: [
      {
        id: 'acceptance',
        headingEn: '1. Acceptance & Eligibility',
        headingId: '1. Penerimaan & Kelayakan',
        paragraphsEn: [
          'By accessing or using KuroTube (com.kurotube.app), you agree to comply with these Terms of Service and all applicable local laws.',
          'You must be at least 13 years old (or the minimum digital consent age in your jurisdiction) or use a supervised Kids Profile managed by a parent or guardian.',
        ],
        paragraphsId: [
          'Dengan mengakses atau menggunakan KuroTube (com.kurotube.app), Anda menyetujui Ketentuan Layanan ini serta hukum yang berlaku.',
          'Anda harus berusia minimal 13 tahun atau menggunakan Profil Anak yang diawasi oleh orang tua atau wali.',
        ],
      },
      {
        id: 'user-content',
        headingEn: '2. Creator Content & Intellectual Property',
        headingId: '2. Konten Kreator & Hak Kekayaan Intelektual',
        paragraphsEn: [
          'Creators retain ownership of original anime animations, covers, vlogs, subtitles, and comments they upload to KuroTube.',
          'You grant KuroTube a non-exclusive license to host, transcode, caption, watermark (when enabled by you), and distribute your published videos across feeds and embeds.',
          'Do not upload unauthorized copyrighted episodes, malware, or misleading metadata.',
        ],
        paragraphsId: [
          'Kreator mempertahankan hak kepemilikan atas animasi orisinal, cover musik, vlog, takarir, dan komentar yang diunggah ke KuroTube.',
          'Anda memberikan lisensi non-eksklusif kepada KuroTube untuk menayangkan dan mendistribusikan video publik Anda.',
          'Dilarang mengunggah konten bajakan tanpa izin, malware, atau metadata yang menyesatkan.',
        ],
      },
      {
        id: 'virtual-coins',
        headingEn: '3. Virtual KuroCoins & Rewards',
        headingId: '3. Koin Virtual KuroCoin & Hadiah',
        paragraphsEn: [
          'KuroCoins and Watch-Time EXP are 100% virtual points earned through community participation and watch activity. They carry zero real-money monetary value and cannot be bought, sold, transferred externally, or redeemed for cash.',
        ],
        paragraphsId: [
          'KuroCoin dan Watch-Time EXP adalah poin virtual 100% tanpa nilai uang asli. Poin ini tidak dapat diperjualbelikan atau dicairkan ke uang tunai.',
        ],
      },
      {
        id: 'conduct',
        headingEn: '4. Anti-Harassment & Moderation',
        headingId: '4. Anti-Pelecehan & Moderasi',
        paragraphsEn: [
          'Accounts violating our Community Guidelines or bypassing recipient Anti-Harassment preferences may face content removal, comment restriction, temporary suspension, or permanent ban, subject to our in-app Appeals process.',
        ],
        paragraphsId: [
          'Akun yang melanggar Pedoman Komunitas atau menyalahgunakan fitur pesan dapat dikenai penghapusan konten, peringatan, atau penangguhan dengan hak pengajuan banding di Studio.',
        ],
      },
      {
        id: 'contact',
        headingEn: '5. Legal & Support Contact',
        headingId: '5. Kontak Legal & Dukungan',
        paragraphsEn: [
          `For terms inquiries or notices, contact ${LEGAL_CONTACT_EMAIL} or submit an in-app report via Settings -> Help and Policy -> Send Feedback.`,
        ],
        paragraphsId: [
          `Untuk pertanyaan terkait ketentuan layanan, hubungi ${LEGAL_CONTACT_EMAIL} atau kirim laporan melalui Pengaturan -> Bantuan & Kebijakan -> Kirim Masukan.`,
        ],
      },
    ],
  },
  privacy: {
    slug: 'privacy',
    titleEn: 'KuroTube Privacy Policy',
    titleId: 'Kebijakan Privasi KuroTube',
    subtitleEn: 'Transparent disclosure of how KuroTube handles account profiles, preferences, local storage, and security data.',
    subtitleId: 'Penjelasan transparan mengenai cara KuroTube menyimpan profil, preferensi, penyimpanan lokal, dan keamanan.',
    sections: [
      {
        id: 'data-collected',
        headingEn: '1. Information You Provide & Local-First Storage',
        headingId: '1. Data yang Anda Berikan & Penyimpanan Lokal',
        paragraphsEn: [
          'KuroTube stores your account profile (nickname, avatar, gender, date of birth, bio, UID), settings across all 12 core categories and Advanced tabs, watch history, playlists, and offline downloads locally on your device using IndexedDB and localStorage.',
          'Device-bound settings (SD card selection and local cache cleanup timestamps) remain strictly on this device and never overwrite other devices.',
        ],
        paragraphsId: [
          'KuroTube menyimpan profil akun, seluruh preferensi pengaturan, riwayat tontonan, playlist, dan unduhan offline di perangkat Anda menggunakan IndexedDB dan localStorage.',
          'Pengaturan khusus perangkat (Kartu SD dan pembersihan cache lokal) hanya berlaku di perangkat ini.',
        ],
      },
      {
        id: 'privacy-controls',
        headingEn: '2. Your Privacy & Safety Controls',
        headingId: '2. Kontrol Privasi & Keamanan Anda',
        paragraphsEn: [
          'You control visibility of subscriptions, liked videos, and playlists, Incognito browsing mode, History Auto-Delete windows (7/30/90 days), Private Vault PIN locking, DM smart filters, keyword blocklists, and Anti-Harassment restrictions.',
          'Account Security Notifications remain enabled by default and can still alert you during Do Not Disturb so unauthorized activity is never hidden.',
        ],
        paragraphsId: [
          'Anda mengontrol privasi daftar mengikuti, video disukai, Mode Samaran, Hapus Otomatis Riwayat, Brankas Pribadi, filter pesan pintar, daftar blokir kata kunci, dan pembatasan Anti-Pelecehan.',
        ],
      },
      {
        id: 'export-deletion',
        headingEn: '3. Data Export, Retention & Deletion',
        headingId: '3. Ekspor Data, Retensi & Penghapusan',
        paragraphsEn: [
          'You may export a complete JSON backup or OPML subscriptions file anytime in Settings -> Advanced -> Data and storage, or clear app cache space without affecting offline videos.',
          `Privacy and Data Protection questions may be sent to ${LEGAL_DPO_EMAIL}.`,
        ],
        paragraphsId: [
          'Anda dapat mengekspor cadangan lengkap JSON atau OPML kapan saja melalui Pengaturan -> Data & Penyimpanan.',
          `Pertanyaan privasi dapat dikirimkan ke ${LEGAL_DPO_EMAIL}.`,
        ],
      },
    ],
  },
  guidelines: {
    slug: 'guidelines',
    titleEn: 'KuroTube Community Guidelines',
    titleId: 'Pedoman Komunitas KuroTube',
    subtitleEn: 'Keeping KuroTube welcoming, spoiler-safe, and respectful for anime fans and creators.',
    subtitleId: 'Menjaga komunitas KuroTube tetap ramah, aman dari spoiler, dan saling menghargai.',
    sections: [
      {
        id: 'respect',
        headingEn: '1. Be Respectful & Zero Harassment',
        headingId: '1. Saling Menghargai & Anti-Pelecehan',
        paragraphsEn: [
          'No hate speech, doxxing, targeted harassment, or unwanted explicit DMs. Creators can restrict comments, opinions, and private messages to Followed accounts or block abusive users.',
        ],
        paragraphsId: [
          'Dilarang menyebarkan ujaran kebencian, doxxing, pelecehan terarah, atau spam pesan pribadi.',
        ],
      },
      {
        id: 'spoilers',
        headingEn: '2. Tag Anime & Manga Spoilers',
        headingId: '2. Tandai Spoiler Anime & Manga',
        paragraphsEn: [
          'Always toggle the Spoiler tag on comments, danmaku, or community posts containing recent episode plot twists so Spoiler Guard can protect fellow fans.',
        ],
        paragraphsId: [
          'Selalu aktifkan penanda Spoiler pada komentar, danmaku, atau postingan yang membocorkan alur episode terbaru.',
        ],
      },
      {
        id: 'safety-reporting',
        headingEn: '3. Reporting & Appeals',
        headingId: '3. Pelaporan & Banding',
        paragraphsEn: [
          `Report violations directly from any video, comment, or chat, or contact ${LEGAL_ABUSE_EMAIL}. Enforcement warnings and removals can be appealed cleanly inside Creator Studio.`,
        ],
        paragraphsId: [
          `Laporkan pelanggaran langsung dari video, komentar, atau obrolan, atau hubungi ${LEGAL_ABUSE_EMAIL}.`,
        ],
      },
    ],
  },
};
