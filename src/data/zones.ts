import { Language, ZoneDefinition } from '../types';
import { enSeed } from '../i18n/locales/en';
import { getLocaleZones, normalizeLanguage } from '../i18n/localeRegistry';

type ZoneBase = Omit<ZoneDefinition, 'nameEn' | 'descriptionEn' | 'taglineEn' | 'subCategories'> & {
  subCategories: Array<{ id: string; label: string }>;
};

const RAW_ZONES: ZoneBase[] = [
  {
    id: 'anime',
    name: 'Anime',
    description: 'Serial anime musiman, AMV, sakuga breakdown, dan ulasan episode terbaru.',
    tagline: 'Sakuga, AMV & Musiman',
    coverImage: './assets/aistudio/Anime_7503acb8.png',
    mood: 'hiburan',
    icon: 'anime',
    accentColor: '#38bdf8',
    gradient: 'from-cyan-500/20 via-sky-500/10 to-indigo-500/20',
    subCategories: [
      { id: 'serial-musiman', label: 'Serial Musiman' },
      { id: 'anime-mv', label: 'Anime MV / AMV' },
      { id: 'sakuga', label: 'Sakuga & Analisis' },
      { id: 'rekomendasi-anime', label: 'Rekomendasi & Review' },
    ],
  },
  {
    id: 'animasi',
    name: 'Animasi',
    description: 'Animasi orisinal 2D/3D, CGI, rigging karakter, hingga karya animator lokal.',
    tagline: '2D, 3D CGI & Indie',
    coverImage: './assets/aistudio/Animasi_67800886.png',
    mood: 'kreatif',
    icon: 'animasi',
    accentColor: '#a855f7',
    gradient: 'from-purple-500/20 via-fuchsia-500/10 to-indigo-500/20',
    subCategories: [
      { id: 'animasi-2d', label: 'Animasi 2D' },
      { id: 'animasi-3d', label: 'Animasi 3D & CGI' },
      { id: 'motion-graphics', label: 'Motion Graphics' },
      { id: 'indie-short', label: 'Animasi Pendek Indie' },
    ],
  },
  {
    id: 'musik',
    name: 'Musik',
    description: 'Cover J-Pop, orkestra soundtrack, lo-fi santai, gitar akustik, dan aransemen orisinal.',
    tagline: 'OST, Lo-Fi & Aransemen',
    coverImage: './assets/aistudio/Musik_295dc9a5.png',
    mood: 'hiburan',
    icon: 'musik',
    accentColor: '#f472b6',
    gradient: 'from-pink-500/20 via-rose-500/10 to-purple-500/20',
    subCategories: [
      { id: 'cover-akustik', label: 'Cover & Akustik' },
      { id: 'ost-orkestra', label: 'OST & Orkestra' },
      { id: 'lofi-chill', label: 'Lo-Fi & Santai' },
      { id: 'synth-elektronik', label: 'Synth & Elektronik' },
    ],
  },
  {
    id: 'tari',
    name: 'Tari',
    description: 'Koreografi cover idol, tari tradisional Nusantara, hingga freestyle modern.',
    tagline: 'Koreografi & Panggung',
    coverImage: './assets/aistudio/Tari_0a02702c.png',
    mood: 'hiburan',
    icon: 'tari',
    accentColor: '#fb7185',
    gradient: 'from-rose-500/20 via-pink-500/10 to-orange-500/20',
    subCategories: [
      { id: 'dance-cover', label: 'Koreografi Cover' },
      { id: 'tari-tradisional', label: 'Tari Tradisional' },
      { id: 'freestyle', label: 'Freestyle & Street' },
    ],
  },
  {
    id: 'game',
    name: 'Game',
    description: 'Gameplay seru, panduan boss fight, analisis lore, dan sorotan esports.',
    tagline: 'Esports, Lore & Gameplay',
    coverImage: './assets/aistudio/Game_6315be43.png',
    mood: 'hiburan',
    icon: 'game',
    accentColor: '#22c55e',
    gradient: 'from-emerald-500/20 via-teal-500/10 to-cyan-500/20',
    subCategories: [
      { id: 'walkthrough', label: 'Gameplay & Walkthrough' },
      { id: 'esports', label: 'Esports & Turnamen' },
      { id: 'review-game', label: 'Review & First Look' },
      { id: 'lore-rahasia', label: 'Lore & Rahasia' },
    ],
  },
  {
    id: 'pengetahuan',
    name: 'Pengetahuan',
    description: 'Sains populer, astronomi, sejarah budaya, bahasa Jepang, dan logika.',
    tagline: 'Sains, Sejarah & Bahasa',
    coverImage: './assets/aistudio/Pengetahuan_9a716fe2.png',
    mood: 'kreatif',
    icon: 'pengetahuan',
    accentColor: '#facc15',
    gradient: 'from-amber-500/20 via-yellow-500/10 to-orange-500/20',
    subCategories: [
      { id: 'sains-antariksa', label: 'Sains & Antariksa' },
      { id: 'sejarah-budaya', label: 'Sejarah & Budaya' },
      { id: 'bahasa', label: 'Belajar Bahasa' },
    ],
  },
  {
    id: 'teknologi',
    name: 'Teknologi',
    description: 'Pemrograman Web & Android, tutorial kreatif, review gadget, dan AI praktis.',
    tagline: 'Coding, Gadget & AI',
    coverImage: './assets/aistudio/Teknologi_e504a5c2.png',
    mood: 'kreatif',
    icon: 'teknologi',
    accentColor: '#06b6d4',
    gradient: 'from-cyan-500/20 via-blue-500/10 to-slate-500/20',
    subCategories: [
      { id: 'coding-ai', label: 'Pemrograman & AI' },
      { id: 'review-gadget', label: 'Review Gadget' },
      { id: 'uiux-kreatif', label: 'Desain & Kreatif' },
    ],
  },
  {
    id: 'gaya-hidup',
    name: 'Gaya Hidup',
    description: 'Vlog keseharian, meja belajar estetik, produktivitas, dan jalan-jalan.',
    tagline: 'Vlog, Setup & Travel',
    coverImage: './assets/aistudio/Gaya_Hidup_8dd725ab.png',
    mood: 'gaya',
    icon: 'gaya-hidup',
    accentColor: '#34d399',
    gradient: 'from-teal-500/20 via-emerald-500/10 to-green-500/20',
    subCategories: [
      { id: 'vlog-harian', label: 'Vlog Harian' },
      { id: 'produktivitas', label: 'Produktivitas & Desk Setup' },
      { id: 'travel', label: 'Travel & Eksplorasi' },
    ],
  },
  {
    id: 'kuliner',
    name: 'Kuliner',
    description: 'Resep ramen rumahan, jajanan kaki lima, dessert Jepang, dan racikan matcha.',
    tagline: 'Ramen, Resep & Matcha',
    coverImage: './assets/aistudio/Kuliner_6160cc9f.png',
    mood: 'gaya',
    icon: 'kuliner',
    accentColor: '#fb923c',
    gradient: 'from-orange-500/20 via-amber-500/10 to-red-500/20',
    subCategories: [
      { id: 'resep-rumahan', label: 'Resep Rumahan' },
      { id: 'kuliner-jepang', label: 'Kuliner Jepang & Asia' },
      { id: 'kafe-minuman', label: 'Kafe & Matcha' },
    ],
  },
  {
    id: 'hewan',
    name: 'Hewan',
    description: 'Tingkah lucu kucing, akuarium laut & gurita, serta edukasi satwa.',
    tagline: 'Satwa, Akuarium & Lucu',
    coverImage: './assets/aistudio/Hewan_759fae25.png',
    mood: 'gaya',
    icon: 'hewan',
    accentColor: '#60a5fa',
    gradient: 'from-blue-500/20 via-indigo-500/10 to-cyan-500/20',
    subCategories: [
      { id: 'kucing-anjing', label: 'Kucing & Peliharaan' },
      { id: 'biota-laut', label: 'Akuarium & Biota Laut' },
      { id: 'edukasi-satwa', label: 'Edukasi Satwa' },
    ],
  },
  {
    id: 'olahraga',
    name: 'Olahraga',
    description: 'Latihan kebugaran, bulutangkis, lari pagi, dan analisis pertandingan.',
    tagline: 'Arena, Raket & Fitness',
    coverImage: './assets/aistudio/Olahraga_2defe4eb.png',
    mood: 'gaya',
    icon: 'olahraga',
    accentColor: '#f59e0b',
    gradient: 'from-yellow-500/20 via-orange-500/10 to-rose-500/20',
    subCategories: [
      { id: 'workout', label: 'Workout & Kalistenik' },
      { id: 'raket-tim', label: 'Bulutangkis & Bola' },
    ],
  },
  {
    id: 'film',
    name: 'Film',
    description: 'Film pendek indie, bedah sinematografi, dan tata warna layar lebar.',
    tagline: 'Sinema, Studio & Indie',
    coverImage: './assets/aistudio/Film_363e4cab.png',
    mood: 'kreatif',
    icon: 'film',
    accentColor: '#818cf8',
    gradient: 'from-indigo-500/20 via-violet-500/10 to-sky-500/20',
    subCategories: [
      { id: 'film-pendek', label: 'Film Pendek' },
      { id: 'sinematografi', label: 'Sinematografi' },
    ],
  },
];

const EN_ZONE_KEY_MAP: Record<string, keyof typeof enSeed.zones.zones> = {
  anime: 'anime',
  animasi: 'animation',
  musik: 'music',
  tari: 'dance',
  game: 'games',
  pengetahuan: 'knowledge',
  teknologi: 'technology',
  'gaya-hidup': 'lifestyle',
  kuliner: 'food',
  hewan: 'animals',
  olahraga: 'sports',
  film: 'film',
};

const EN_SUBCATEGORY_KEY_MAP: Record<string, string> = {
  'serial-musiman': 'seasonal-series',
  'anime-mv': 'anime-mv',
  sakuga: 'sakuga',
  'rekomendasi-anime': 'anime-recommendations',
  'animasi-2d': 'animation-2d',
  'animasi-3d': 'animation-3d',
  'motion-graphics': 'motion-graphics',
  'indie-short': 'indie-short',
  'cover-akustik': 'cover-acoustic',
  'ost-orkestra': 'ost-orchestra',
  'lofi-chill': 'lofi-chill',
  'synth-elektronik': 'synth-electronic',
  'dance-cover': 'dance-cover',
  'tari-tradisional': 'traditional-dance',
  freestyle: 'freestyle',
  walkthrough: 'walkthrough',
  esports: 'esports',
  'review-game': 'game-reviews',
  'lore-rahasia': 'lore-secrets',
  'sains-antariksa': 'science-space',
  'sejarah-budaya': 'history-culture',
  bahasa: 'language',
  'coding-ai': 'coding-ai',
  'review-gadget': 'gadget-reviews',
  'uiux-kreatif': 'uiux-creative',
  'vlog-harian': 'daily-vlog',
  produktivitas: 'productivity',
  travel: 'travel',
  'resep-rumahan': 'home-recipes',
  'kuliner-jepang': 'japanese-asian-food',
  'kafe-minuman': 'cafe-drinks',
  'kucing-anjing': 'cats-dogs',
  'biota-laut': 'marine-life',
  'edukasi-satwa': 'wildlife-education',
  workout: 'workout',
  'raket-tim': 'badminton-football',
  'film-pendek': 'short-film',
  sinematografi: 'cinematography',
};

const EN_HOME_CHIP_KEY_MAP: Record<string, keyof typeof enSeed.zones.homeCategoryChips> = {
  all: 'all',
  anime: 'anime',
  animasi: 'animation',
  musik: 'music',
  game: 'games',
  pengetahuan: 'knowledge',
  teknologi: 'technology',
  kuliner: 'food',
  film: 'film',
  new_creators: 'new_creators',
};

export const ZONES: ZoneDefinition[] = RAW_ZONES.map((z) => {
  const enKey = EN_ZONE_KEY_MAP[z.id] || (z.id as keyof typeof enSeed.zones.zones);
  const enZ = enSeed.zones.zones[enKey];
  const enSubs = (enZ?.subCategories || {}) as Record<string, string>;
  return {
    ...z,
    nameEn: enZ?.name || z.name,
    descriptionEn: enZ?.description || z.description,
    taglineEn: enZ?.tagline || z.tagline,
    subCategories: z.subCategories.map((sc) => {
      const enSubKey = EN_SUBCATEGORY_KEY_MAP[sc.id] || sc.id;
      return {
        ...sc,
        labelEn: enSubs[enSubKey] || enSubs[sc.id] || sc.label,
      };
    }),
  };
});

const RAW_HOME_CATEGORY_CHIPS = [
  { id: 'all', label: 'Semua' },
  { id: 'anime', label: 'Anime' },
  { id: 'animasi', label: 'Animasi' },
  { id: 'musik', label: 'Musik' },
  { id: 'game', label: 'Game' },
  { id: 'pengetahuan', label: 'Pengetahuan' },
  { id: 'teknologi', label: 'Teknologi' },
  { id: 'kuliner', label: 'Kuliner' },
  { id: 'film', label: 'Film' },
  { id: 'new_creators', label: 'Kreator Baru' },
];

export const HOME_CATEGORY_CHIPS = RAW_HOME_CATEGORY_CHIPS.map((c) => {
  const enChipKey = EN_HOME_CHIP_KEY_MAP[c.id] || (c.id as keyof typeof enSeed.zones.homeCategoryChips);
  return {
    ...c,
    labelEn: enSeed.zones.homeCategoryChips[enChipKey] || c.label,
  };
});

export function getZoneById(zoneId?: string): ZoneDefinition | undefined {
  if (!zoneId) return undefined;
  return ZONES.find((z) => z.id === zoneId.toLowerCase());
}

export function getLocalizedZoneList(language?: Language | string | null): ZoneDefinition[] {
  const norm = normalizeLanguage(language);
  const locZones = getLocaleZones(norm);
  const zonesRecord = (locZones?.zones || {}) as Record<
    string,
    {
      name?: string;
      description?: string;
      tagline?: string;
      subCategories?: Record<string, string>;
    }
  >;
  return ZONES.map((z) => {
    const enKey = EN_ZONE_KEY_MAP[z.id] || z.id;
    const locZ = zonesRecord[enKey] || zonesRecord[z.id];
    const locSubs = locZ?.subCategories || {};
    return {
      ...z,
      nameEn: locZ?.name || z.nameEn,
      descriptionEn: locZ?.description || z.descriptionEn,
      taglineEn: locZ?.tagline || z.taglineEn,
      subCategories: z.subCategories.map((sc) => {
        const enSubKey = EN_SUBCATEGORY_KEY_MAP[sc.id] || sc.id;
        return {
          ...sc,
          labelEn: locSubs[enSubKey] || locSubs[sc.id] || sc.labelEn,
        };
      }),
    };
  });
}

export function getLocalizedHomeCategoryChips(language?: Language | string | null) {
  const norm = normalizeLanguage(language);
  const locChips = (getLocaleZones(norm)?.homeCategoryChips || {}) as Record<string, string>;
  return HOME_CATEGORY_CHIPS.map((c) => {
    const enChipKey = EN_HOME_CHIP_KEY_MAP[c.id] || c.id;
    return {
      ...c,
      labelEn: locChips[enChipKey] || c.labelEn,
    };
  });
}
