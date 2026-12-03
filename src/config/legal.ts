/**
 * KuroTube Legal Documents Configuration (Part D: D-LEG-01 .. D-LEG-04)
 * Single source of truth for Terms of Service, Privacy Policy, and Community Guidelines.
 */

import { enSeed } from '../i18n/locales/en';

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
    titleEn: enSeed.legal.terms.title,
    titleId: 'Ketentuan Layanan KuroTube',
    subtitleEn: enSeed.legal.terms.subtitle,
    subtitleId: 'Aturan penggunaan platform streaming KuroTube, koin virtual, dan fitur kreator.',
    sections: [
      {
        id: 'acceptance',
        headingEn: enSeed.legal.terms.sections.acceptance.heading,
        headingId: '1. Penerimaan & Kelayakan',
        paragraphsEn: enSeed.legal.terms.sections.acceptance.paragraphs,
        paragraphsId: [
          'Dengan mengakses atau menggunakan KuroTube (com.kurotube.app), Anda menyetujui Ketentuan Layanan ini serta hukum yang berlaku.',
          'Anda harus berusia minimal 13 tahun atau menggunakan Profil Anak yang diawasi oleh orang tua atau wali.',
        ],
      },
      {
        id: 'user-content',
        headingEn: enSeed.legal.terms.sections['user-content'].heading,
        headingId: '2. Konten Kreator & Hak Kekayaan Intelektual',
        paragraphsEn: enSeed.legal.terms.sections['user-content'].paragraphs,
        paragraphsId: [
          'Kreator mempertahankan hak kepemilikan atas animasi orisinal, cover musik, vlog, takarir, dan komentar yang diunggah ke KuroTube.',
          'Anda memberikan lisensi non-eksklusif kepada KuroTube untuk menayangkan dan mendistribusikan video publik Anda.',
          'Dilarang mengunggah konten bajakan tanpa izin, malware, atau metadata yang menyesatkan.',
        ],
      },
      {
        id: 'virtual-coins',
        headingEn: enSeed.legal.terms.sections['virtual-coins'].heading,
        headingId: '3. Koin Virtual KuroCoin & Hadiah',
        paragraphsEn: enSeed.legal.terms.sections['virtual-coins'].paragraphs,
        paragraphsId: [
          'KuroCoin dan Watch-Time EXP adalah poin virtual 100% tanpa nilai uang asli. Poin ini tidak dapat diperjualbelikan atau dicairkan ke uang tunai.',
        ],
      },
      {
        id: 'conduct',
        headingEn: enSeed.legal.terms.sections.conduct.heading,
        headingId: '4. Anti-Pelecehan & Moderasi',
        paragraphsEn: enSeed.legal.terms.sections.conduct.paragraphs,
        paragraphsId: [
          'Akun yang melanggar Pedoman Komunitas atau menyalahgunakan fitur pesan dapat dikenai penghapusan konten, peringatan, atau penangguhan dengan hak pengajuan banding di Studio.',
        ],
      },
      {
        id: 'contact',
        headingEn: enSeed.legal.terms.sections.contact.heading,
        headingId: '5. Kontak Legal & Dukungan',
        paragraphsEn: enSeed.legal.terms.sections.contact.paragraphs,
        paragraphsId: [
          `Untuk pertanyaan terkait ketentuan layanan, hubungi ${LEGAL_CONTACT_EMAIL} atau kirim laporan melalui Pengaturan -> Bantuan & Kebijakan -> Kirim Masukan.`,
        ],
      },
    ],
  },
  privacy: {
    slug: 'privacy',
    titleEn: enSeed.legal.privacy.title,
    titleId: 'Kebijakan Privasi KuroTube',
    subtitleEn: enSeed.legal.privacy.subtitle,
    subtitleId: 'Penjelasan transparan mengenai cara KuroTube menyimpan profil, preferensi, penyimpanan lokal, dan keamanan.',
    sections: [
      {
        id: 'data-collected',
        headingEn: enSeed.legal.privacy.sections['data-collected'].heading,
        headingId: '1. Data yang Anda Berikan & Penyimpanan Lokal',
        paragraphsEn: enSeed.legal.privacy.sections['data-collected'].paragraphs,
        paragraphsId: [
          'KuroTube menyimpan profil akun, seluruh preferensi pengaturan, riwayat tontonan, playlist, dan unduhan offline di perangkat Anda menggunakan IndexedDB dan localStorage.',
          'Pengaturan khusus perangkat (Kartu SD dan pembersihan cache lokal) hanya berlaku di perangkat ini.',
        ],
      },
      {
        id: 'privacy-controls',
        headingEn: enSeed.legal.privacy.sections['privacy-controls'].heading,
        headingId: '2. Kontrol Privasi & Keamanan Anda',
        paragraphsEn: enSeed.legal.privacy.sections['privacy-controls'].paragraphs,
        paragraphsId: [
          'Anda mengontrol privasi daftar mengikuti, video disukai, Mode Samaran, Hapus Otomatis Riwayat, Brankas Pribadi, filter pesan pintar, daftar blokir kata kunci, dan pembatasan Anti-Pelecehan.',
        ],
      },
      {
        id: 'export-deletion',
        headingEn: enSeed.legal.privacy.sections['export-deletion'].heading,
        headingId: '3. Ekspor Data, Retensi & Penghapusan',
        paragraphsEn: enSeed.legal.privacy.sections['export-deletion'].paragraphs,
        paragraphsId: [
          'Anda dapat mengekspor cadangan lengkap JSON atau OPML kapan saja melalui Pengaturan -> Data & Penyimpanan.',
          `Pertanyaan privasi dapat dikirimkan ke ${LEGAL_DPO_EMAIL}.`,
        ],
      },
    ],
  },
  guidelines: {
    slug: 'guidelines',
    titleEn: enSeed.legal.guidelines.title,
    titleId: 'Pedoman Komunitas KuroTube',
    subtitleEn: enSeed.legal.guidelines.subtitle,
    subtitleId: 'Menjaga komunitas KuroTube tetap ramah, aman dari spoiler, dan saling menghargai.',
    sections: [
      {
        id: 'respect',
        headingEn: enSeed.legal.guidelines.sections.respect.heading,
        headingId: '1. Saling Menghargai & Anti-Pelecehan',
        paragraphsEn: enSeed.legal.guidelines.sections.respect.paragraphs,
        paragraphsId: [
          'Dilarang menyebarkan ujaran kebencian, doxxing, pelecehan terarah, atau spam pesan pribadi.',
        ],
      },
      {
        id: 'spoilers',
        headingEn: enSeed.legal.guidelines.sections.spoilers.heading,
        headingId: '2. Tandai Spoiler Anime & Manga',
        paragraphsEn: enSeed.legal.guidelines.sections.spoilers.paragraphs,
        paragraphsId: [
          'Selalu aktifkan penanda Spoiler pada komentar, danmaku, atau postingan yang membocorkan alur episode terbaru.',
        ],
      },
      {
        id: 'safety-reporting',
        headingEn: enSeed.legal.guidelines.sections['safety-reporting'].heading,
        headingId: '3. Pelaporan & Banding',
        paragraphsEn: enSeed.legal.guidelines.sections['safety-reporting'].paragraphs,
        paragraphsId: [
          `Laporkan pelanggaran langsung dari video, komentar, atau obrolan, atau hubungi ${LEGAL_ABUSE_EMAIL}.`,
        ],
      },
    ],
  },
};
