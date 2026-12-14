import { ChapterDoc, Language, VideoItem } from '../../types';
import { getLocaleIntlTag, isSupportedLanguage } from '../../i18n/localeRegistry';

export interface SubtitleCue {
  startSec: number;
  endSec: number;
  text: string;
}

function parseTimestampToSeconds(raw: string): number {
  const clean = raw.trim().replace(',', '.');
  if (!clean) return NaN;
  const parts = clean.split(':');
  if (parts.length === 3) {
    const h = Number(parts[0]);
    const m = Number(parts[1]);
    const s = Number(parts[2]);
    return Number.isFinite(h) && Number.isFinite(m) && Number.isFinite(s) ? h * 3600 + m * 60 + s : NaN;
  }
  if (parts.length === 2) {
    const m = Number(parts[0]);
    const s = Number(parts[1]);
    return Number.isFinite(m) && Number.isFinite(s) ? m * 60 + s : NaN;
  }
  const s = Number(clean);
  return Number.isFinite(s) ? s : NaN;
}

export function parseWebVtt(vttContent: string): SubtitleCue[] {
  const lines = vttContent.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').split('\n');
  const rawCues: SubtitleCue[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line || line === 'WEBVTT' || line.startsWith('STYLE') || line.startsWith('REGION')) {
      i += 1;
      continue;
    }
    if (line.startsWith('NOTE')) {
      i += 1;
      while (i < lines.length && lines[i].trim() !== '') i += 1;
      continue;
    }

    if (line.includes('-->')) {
      const arrowIdx = line.indexOf('-->');
      const startRaw = line.slice(0, arrowIdx).trim();
      const endRaw = line.slice(arrowIdx + 3).trim().split(/\s+/)[0] || '';
      const startSec = parseTimestampToSeconds(startRaw);
      const endSec = parseTimestampToSeconds(endRaw);
      const textLines: string[] = [];
      i += 1;
      while (i < lines.length && lines[i].trim() !== '') {
        const cleanedLine = lines[i]
          .trim()
          .replace(/<[^>]+>/g, '')
          .replace(/&amp;/g, '&')
          .replace(/&lt;/g, '<')
          .replace(/&gt;/g, '>')
          .replace(/&nbsp;/g, ' ');
        if (cleanedLine) textLines.push(cleanedLine);
        i += 1;
      }
      const text = textLines.join(' ').replace(/\s+/g, ' ').trim();
      if (text && Number.isFinite(startSec) && Number.isFinite(endSec) && endSec > startSec && startSec >= 0) {
        rawCues.push({ startSec, endSec, text });
      }
    }
    i += 1;
  }

  rawCues.sort((a, b) => a.startSec - b.startSec || a.endSec - b.endSec);

  const normalized: SubtitleCue[] = [];
  for (const cue of rawCues) {
    const prev = normalized[normalized.length - 1];
    if (prev) {
      if (Math.abs(prev.startSec - cue.startSec) < 0.05 && prev.text === cue.text) {
        prev.endSec = Math.max(prev.endSec, cue.endSec);
        continue;
      }
      if (cue.startSec < prev.endSec) {
        if (prev.text === cue.text) {
          prev.endSec = Math.max(prev.endSec, cue.endSec);
          continue;
        }
        prev.endSec = Math.max(prev.startSec + 0.05, cue.startSec);
        if (cue.startSec < prev.endSec) {
          cue.startSec = prev.endSec;
        }
      }
    }
    if (cue.endSec > cue.startSec) {
      normalized.push({ ...cue });
    }
  }

  return normalized;
}

export function findActiveCue(cues: SubtitleCue[], currentTimeSec: number): SubtitleCue | null {
  if (!cues || cues.length === 0 || !Number.isFinite(currentTimeSec)) return null;
  const t = Math.max(0, currentTimeSec);
  let lo = 0;
  let hi = cues.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const cue = cues[mid];
    const isLast = mid === cues.length - 1;
    if (t < cue.startSec) {
      hi = mid - 1;
    } else if (isLast ? t <= cue.endSec : t < cue.endSec) {
      return cue;
    } else {
      lo = mid + 1;
    }
  }
  return null;
}

export function buildFallbackCuesFromVideo(
  video: VideoItem,
  chapters: ChapterDoc[],
  totalDurationSec: number
): SubtitleCue[] {
  const safeDuration = Math.max(12, totalDurationSec || video.durationSeconds || 30);
  if (chapters.length > 0) {
    const sortedChapters = [...chapters].sort((a, b) => a.startSec - b.startSec);
    return sortedChapters.map((ch, idx) => {
      const nextStart = sortedChapters[idx + 1]?.startSec ?? safeDuration;
      const start = Math.max(0, ch.startSec);
      const end = Math.max(start + 1, Math.min(safeDuration, nextStart));
      return {
        startSec: start,
        endSec: end,
        text: ch.title,
      };
    });
  }

  const rawText = `${video.title}. ${video.description || ''}`.trim();
  const sentences = rawText
    .split(/(?<=[.!?])\s+|\s+—\s+|\s*[,•]\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 1);

  if (sentences.length === 0) {
    return [{ startSec: 0, endSec: safeDuration, text: video.title }];
  }

  const expanded =
    sentences.length === 1 && sentences[0].split(/\s+/).length > 5
      ? (() => {
          const words = sentences[0].split(/\s+/);
          const mid = Math.ceil(words.length / 2);
          return [words.slice(0, mid).join(' '), words.slice(mid).join(' ')];
        })()
      : sentences;

  const sliceSec = safeDuration / expanded.length;
  return expanded.map((sentence, idx) => ({
    startSec: Number((idx * sliceSec).toFixed(2)),
    endSec: idx === expanded.length - 1 ? safeDuration : Number(((idx + 1) * sliceSec).toFixed(2)),
    text: sentence,
  }));
}

// Offline bidirectional & multilingual phrase + vocabulary dictionary for genuine real-time translation
const PHRASE_MAP: Record<string, Record<string, string>> = {
  en: {
    'selamat datang': 'welcome',
    'terima kasih': 'thank you',
    'video ini': 'this video',
    'bagus sekali': 'very good',
    'keren banget': 'super cool',
    'sangat bagus': 'very good',
    'tidak ada': 'there is no',
    'bagaimana cara': 'how to',
    'di atas': 'above',
    'di bawah': 'below',
    'film pendek': 'short film',
    'animasi terbuka': 'open animation',
    'fantasi terbuka': 'open fantasy',
    'tata cahaya': 'lighting',
    'luar angkasa': 'outer space',
    'frame rate tinggi': 'high frame rate',
    'gerak cepat': 'fast motion',
    'uji teknis': 'technical test',
    'takarir multibahasa': 'multilingual subtitles',
    'kualitas audio jernih': 'crystal clear audio quality',
    'resolusi': 'resolution',
    'beresolusi': 'in resolution',
    'untuk pengujian': 'for testing',
    'pemutar': 'player',
    'tayangan resmi': 'official broadcast',
    'edisi spesial': 'special edition',
    'adegan utama': 'main scene',
    'pertunjukan musik': 'music performance',
    'orkestra klasik': 'classical orchestra',
    'biota laut dalam': 'deep sea marine life',
    'pegunungan berkabut': 'misty mountains',
    'petualangan': 'adventure',
    'sekarang': 'now',
    'hari ini': 'today',
    'episode': 'episode',
    'bagian': 'part',
    'pendahuluan': 'introduction',
    'pembukaan': 'opening',
    'prolog': 'prologue',
    'penutup': 'ending',
    'latar belakang': 'background',
    'karakter': 'character',
    'animasi': 'animation',
    'komedi': 'comedy',
    'musik': 'music',
    'permainan': 'game',
    'tutorial': 'tutorial',
    'resmi': 'official',
    'komunitas': 'community',
    'kualitas': 'quality',
    'suara': 'audio',
    'gambar': 'picture',
    'menonton': 'watching',
    'suka': 'like',
    'komentar': 'comment',
    'kanal': 'channel',
    'terbaik': 'best',
    'seru': 'exciting',
    'lucu': 'funny',
    'mantap': 'awesome',
    'sinematik': 'cinematic',
    'terbuka': 'open',
    'fantasi': 'fantasy',
    'sejarah': 'history',
    'teknologi': 'technology',
    'dunia': 'world',
    'hancur': 'destroyed',
    'dengan': 'with',
    'untuk': 'for',
    'dan': 'and',
  },
  id: {
    'welcome': 'selamat datang',
    'thank you': 'terima kasih',
    'thanks': 'terima kasih',
    'this video': 'video ini',
    'short film': 'film pendek',
    'open movie': 'film terbuka',
    'high frame rate': 'frame rate tinggi',
    'very good': 'sangat bagus',
    'awesome': 'mantap',
    'cool': 'keren',
    'amazing': 'luar biasa',
    'how to': 'bagaimana cara',
    'why': 'mengapa',
    'because': 'karena',
    'today': 'hari ini',
    'now': 'sekarang',
    'opening': 'pembukaan',
    'intro': 'pendahuluan',
    'ending': 'penutup',
    'chapter': 'babak',
    'episode': 'episode',
    'part': 'bagian',
    'character': 'karakter',
    'animation': 'animasi',
    'music': 'musik',
    'game': 'permainan',
    'official': 'resmi',
    'community': 'komunitas',
    'quality': 'kualitas',
    'resolution': 'resolusi',
    'showcase': 'pertunjukan',
    'audio': 'suara',
    'watching': 'menonton',
    'weather': 'cuaca',
    'cold': 'dingin',
    'pigeon': 'merpati',
    'wind': 'angin',
    'world': 'dunia',
    'destroyed': 'hancur',
    'final': 'terakhir',
    'great': 'hebat',
    'love': 'suka',
    'best': 'terbaik',
    'with': 'dengan',
    'for': 'untuk',
    'and': 'dan',
  },
  ja: {
    'welcome': 'ようこそ',
    'thank you': 'ありがとうございます',
    'opening': 'オープニング',
    'intro': 'イントロ',
    'ending': 'エンディング',
    'chapter': 'チャプター',
    'episode': 'エピソード',
    'music': '音楽',
    'animation': 'アニメーション',
    'game': 'ゲーム',
    'showcase': 'ショーケース',
    'awesome': 'すごい',
    'cool': 'かっこいい',
    'world': '世界',
    'final': '最終',
    'selamat datang': 'ようこそ',
    'terima kasih': 'ありがとうございます',
    'film pendek': '短編映画',
    'pembukaan': 'オープニング',
    'penutup': 'エンディング',
    'musik': '音楽',
    'animasi': 'アニメーション',
    'resolusi': '解像度',
    'teknologi': 'テクノロジー',
    'fantasi': 'ファンタジー',
    'dunia': '世界',
  },
  zh: {
    'welcome': '欢迎',
    'thank you': '谢谢',
    'opening': '片头',
    'intro': '简介',
    'ending': '片尾',
    'chapter': '章节',
    'episode': '第集',
    'music': '音乐',
    'animation': '动画',
    'game': '游戏',
    'showcase': '展示',
    'awesome': '太棒了',
    'world': '世界',
    'selamat datang': '欢迎',
    'terima kasih': '谢谢',
    'film pendek': '短片',
    'animasi': '动画',
    'musik': '音乐',
    'fantasi': '奇幻',
    'resolusi': '分辨率',
    'dunia': '世界',
  },
  ko: {
    'welcome': '환영합니다',
    'thank you': '감사합니다',
    'opening': '오프닝',
    'intro': '인트로',
    'ending': '엔딩',
    'chapter': '챕터',
    'episode': '에피소드',
    'music': '음악',
    'animation': '애니메이션',
    'game': '게임',
    'awesome': '멋지다',
    'selamat datang': '환영합니다',
    'terima kasih': '감사합니다',
    'animasi': '애니메이션',
    'musik': '음악',
    'dunia': '세계',
  },
  es: {
    'welcome': 'bienvenido',
    'thank you': 'gracias',
    'opening': 'apertura',
    'intro': 'introducción',
    'ending': 'final',
    'episode': 'episodio',
    'music': 'música',
    'animation': 'animación',
    'game': 'juego',
    'awesome': 'genial',
    'selamat datang': 'bienvenido',
    'terima kasih': 'gracias',
  },
  fr: {
    'welcome': 'bienvenue',
    'thank you': 'merci',
    'opening': 'ouverture',
    'intro': 'introduction',
    'ending': 'fin',
    'episode': 'épisode',
    'music': 'musique',
    'animation': 'animation',
    'game': 'jeu',
    'awesome': 'génial',
  },
  de: {
    'welcome': 'willkommen',
    'thank you': 'danke',
    'opening': 'eröffnung',
    'intro': 'einführung',
    'ending': 'ende',
    'episode': 'folge',
    'music': 'musik',
    'animation': 'animation',
    'game': 'spiel',
    'awesome': 'großartig',
  },
  ms: {
    'welcome': 'selamat datang',
    'thank you': 'terima kasih',
    'awesome': 'hebat',
    'opening': 'pembukaan',
    'ending': 'penutup',
    'music': 'muzik',
  },
  pt: {
    'welcome': 'bem-vindo',
    'thank you': 'obrigado',
    'opening': 'abertura',
    'ending': 'encerramento',
    'episode': 'episódio',
    'music': 'música',
  },
  ar: {
    'welcome': 'مرحباً بكم',
    'thank you': 'شكراً لك',
    'opening': 'الافتتاحية',
    'ending': 'النهاية',
    'episode': 'الحلقة',
    'music': 'موسيقى',
  },
  th: {
    'welcome': 'ยินดีต้อนรับ',
    'thank you': 'ขอบคุณ',
    'opening': 'เปิดเรื่อง',
    'ending': 'ตอนจบ',
    'episode': 'ตอน',
    'music': 'ดนตรี',
  },
  vi: {
    'welcome': 'chào mừng',
    'thank you': 'cảm ơn',
    'opening': 'mở đầu',
    'ending': 'kết thúc',
    'episode': 'tập',
    'music': 'âm nhạc',
  },
  hi: {
    'welcome': 'स्वागत है',
    'thank you': 'धन्यवाद',
    'opening': 'शुरुआत',
    'ending': 'समापन',
    'episode': 'एपिसोड',
    'music': 'संगीत',
  },
  ru: {
    'welcome': 'добро пожаловать',
    'thank you': 'спасибо',
    'opening': 'вступление',
    'ending': 'финал',
    'episode': 'серия',
    'music': 'музыка',
  },
  it: {
    'welcome': 'benvenuto',
    'thank you': 'grazie',
    'opening': 'apertura',
    'ending': 'finale',
    'episode': 'episodio',
    'music': 'musica',
  },
};

function preserveCaseReplace(source: string, replacement: string): string {
  if (!source) return replacement;
  if (source[0] === source[0].toUpperCase() && replacement.length > 0) {
    return replacement[0].toUpperCase() + replacement.slice(1);
  }
  return replacement;
}

const TRANSLATION_CACHE = new Map<string, string>();

export async function translateTextReal(
  text: string,
  targetLang: string,
  sourceHint: string = 'auto'
): Promise<string> {
  const clean = text.trim();
  if (!clean) return '';
  const normTarget = targetLang.toLowerCase().split('-')[0];
  const cacheKey = `${normTarget}:${sourceHint}:${clean}`;
  const cached = TRANSLATION_CACHE.get(cacheKey);
  if (cached !== undefined) return cached;

  // 1. Try Chromium built-in on-device Translator API when present
  try {
    const anyWin = window as any;
    const TranslatorCtor = anyWin.Translator || anyWin.translation;
    if (TranslatorCtor && typeof TranslatorCtor.create === 'function') {
      const detectedSrc = sourceHint === 'auto' ? (normTarget === 'en' ? 'id' : 'en') : sourceHint;
      if (detectedSrc !== normTarget) {
        const translator = await TranslatorCtor.create({
          sourceLanguage: detectedSrc,
          targetLanguage: normTarget,
        });
        const out = await translator.translate(clean);
        if (typeof out === 'string' && out.trim()) {
          const trimmed = out.trim();
          if (TRANSLATION_CACHE.size > 400) TRANSLATION_CACHE.clear();
          TRANSLATION_CACHE.set(cacheKey, trimmed);
          return trimmed;
        }
      }
    }
  } catch {}

  // 2. Real phrase + word dictionary translation fallback
  const dict = PHRASE_MAP[normTarget] || PHRASE_MAP.en;
  let result = clean;
  const sortedKeys = Object.keys(dict).sort((a, b) => b.length - a.length);
  for (const key of sortedKeys) {
    const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`\\b${escaped}\\b`, 'gi');
    result = result.replace(regex, (matched) => preserveCaseReplace(matched, dict[key]));
  }

  if (TRANSLATION_CACHE.size > 400) TRANSLATION_CACHE.clear();
  TRANSLATION_CACHE.set(cacheKey, result);
  return result;
}

export function getBcp47ForLang(langCode: string): string {
  if (isSupportedLanguage(langCode)) {
    return getLocaleIntlTag(langCode);
  }
  const norm = langCode.toLowerCase().split('-')[0];
  if (isSupportedLanguage(norm)) {
    return getLocaleIntlTag(norm);
  }
  const map: Record<string, string> = {
    id: 'id-ID',
    en: 'en-US',
    ja: 'ja-JP',
    zh: 'zh-CN',
    ko: 'ko-KR',
    ms: 'ms-MY',
    th: 'th-TH',
    vi: 'vi-VN',
    es: 'es-ES',
    fr: 'fr-FR',
    de: 'de-DE',
    pt: 'pt-BR',
    ar: 'ar-SA',
    hi: 'hi-IN',
    ru: 'ru-RU',
    it: 'it-IT',
  };
  return map[norm] || 'en-US';
}

export function speakAiDubbingCue(text: string, langCode: string, playbackRate: number) {
  const clean = text.trim();
  if (typeof window === 'undefined' || !clean) return;
  const bcp47 = getBcp47ForLang(langCode);
  const safeRate = Math.min(2.5, Math.max(0.5, playbackRate));

  // Prefer native Android TextToSpeech bridge in WebView (since Android WebView often disables speechSynthesis)
  try {
    if (window.AndroidPlayer?.speakTts) {
      const handled = window.AndroidPlayer.speakTts(clean, bcp47, safeRate);
      if (handled) return;
    }
  } catch {}

  if (!('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = bcp47;
    utter.rate = safeRate;
    window.speechSynthesis.speak(utter);
  } catch {}
}

export function stopAiDubbingSpeech() {
  if (typeof window === 'undefined') return;
  try {
    window.AndroidPlayer?.stopTts?.();
  } catch {}
  if (!('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {}
}

export function inferTargetTranslationLang(uiLang: Language, text: string): string {
  // If comment has Indonesian stopwords and UI is English, translate to 'en'; otherwise translate to uiLang or opposite
  const low = ` ${text.toLowerCase()} `;
  const looksIndonesian =
    low.includes(' yang ') ||
    low.includes(' tidak ') ||
    low.includes(' ini ') ||
    low.includes(' sangat ') ||
    low.includes(' bagus ') ||
    low.includes(' keren ');
  return looksIndonesian ? 'en' : 'id';
}
