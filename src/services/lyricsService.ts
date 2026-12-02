import { authService } from './index';
import {
  LyricLine,
  LyricWordSegment,
  ParsedLyricsTrack,
  TrackDoc,
} from '../types';
import { lt } from '../i18n/langHelper';

const LYRICS_OFFSET_PREFIX = 'kurotube_lyrics_offset_v1_';

function parseLrcTimestampToken(raw: string): number | null {
  const m = raw.trim().match(/^(\d{1,3}):(\d{1,2})(?:[.:](\d{1,3}))?$/);
  if (!m) return null;
  const mins = Number(m[1]);
  const secs = Number(m[2]);
  const fracRaw = m[3] || '0';
  if (!Number.isFinite(mins) || !Number.isFinite(secs) || secs >= 60) return null;
  const frac =
    fracRaw.length === 1
      ? Number(fracRaw) / 10
      : fracRaw.length === 2
      ? Number(fracRaw) / 100
      : Number(fracRaw) / 1000;
  return mins * 60 + secs + frac;
}

function parseVttTimestampToken(raw: string): number | null {
  const clean = raw.trim().replace(',', '.');
  const parts = clean.split(':');
  if (parts.length === 2) {
    const m = Number(parts[0]);
    const s = Number(parts[1]);
    if (Number.isFinite(m) && Number.isFinite(s)) return m * 60 + s;
  } else if (parts.length === 3) {
    const h = Number(parts[0]);
    const m = Number(parts[1]);
    const s = Number(parts[2]);
    if (Number.isFinite(h) && Number.isFinite(m) && Number.isFinite(s)) {
      return h * 3600 + m * 60 + s;
    }
  }
  return null;
}

function stripVttFormatting(text: string): string {
  return text
    .replace(/<\d{1,2}:\d{2}(?::\d{2})?(?:[.,]\d{1,3})?>/g, '')
    .replace(/<\/?[^>]+>/g, '')
    .trim();
}

function parseEnhancedLrcWords(
  body: string,
  _lineStartSec: number,
  lineEndSec: number
): { plainText: string; words?: LyricWordSegment[] } {
  const wordTagRegex = /<(\d{1,3}:\d{1,2}(?:[.:]\d{1,3})?)>/g;
  const matches = Array.from(body.matchAll(wordTagRegex));
  if (matches.length === 0) {
    return { plainText: body.trim() };
  }

  const segments: LyricWordSegment[] = [];
  let plainParts: string[] = [];

  for (let i = 0; i < matches.length; i++) {
    const currentMatch = matches[i];
    const startSec = parseLrcTimestampToken(currentMatch[1]);
    if (startSec === null) continue;

    const textStart = (currentMatch.index ?? 0) + currentMatch[0].length;
    const textEnd =
      i + 1 < matches.length ? matches[i + 1].index ?? body.length : body.length;
    const rawSegment = body.slice(textStart, textEnd);
    const cleaned = rawSegment.trim();
    if (!cleaned) continue;

    const nextTagSec =
      i + 1 < matches.length ? parseLrcTimestampToken(matches[i + 1][1]) : null;
    const endSec =
      nextTagSec !== null && nextTagSec > startSec
        ? nextTagSec
        : Math.max(startSec + 0.35, lineEndSec);

    segments.push({
      text: cleaned,
      startSec,
      endSec,
    });
    plainParts.push(cleaned);
  }

  if (segments.length === 0) {
    return { plainText: body.replace(wordTagRegex, '').trim() };
  }

  return {
    plainText: plainParts.join(' '),
    words: segments,
  };
}

/**
 * Parses LRC (standard & enhanced `<mm:ss.xx>`) or VTT (standard & `<00:ss.xx>` karaoke tags).
 * Produces explicit diagnostics without throwing on malformed input.
 */
export function parseLyricsContent(
  rawText: string,
  options?: { hintFormat?: 'lrc' | 'elrc' | 'vtt'; durationHintSec?: number }
): ParsedLyricsTrack {
  const normalized = (rawText || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  if (!normalized) {
    return {
      format: options?.hintFormat || 'lrc',
      lines: [],
      hasWordTiming: false,
      errors: ['Konten lirik kosong.'],
      warnings: [],
    };
  }

  const looksLikeVtt =
    options?.hintFormat === 'vtt' ||
    /^WEBVTT\b/i.test(normalized) ||
    /\d{2}:\d{2}[.:]\d{2,3}\s*-->\s*\d{2}:\d{2}/.test(normalized);

  if (looksLikeVtt) {
    return parseVttLyrics(normalized);
  }

  return parseLrcLyrics(normalized, options?.durationHintSec);
}

function parseLrcLyrics(normalized: string, durationHintSec?: number): ParsedLyricsTrack {
  const linesRaw = normalized.split('\n');
  const errors: string[] = [];
  const warnings: string[] = [];
  let lrcOffsetMs = 0;

  type RawEntry = { startSec: number; body: string; lineNum: number };
  const entries: RawEntry[] = [];
  const untimedLines: { text: string; lineNum: number }[] = [];

  for (let i = 0; i < linesRaw.length; i++) {
    const rawLine = linesRaw[i].trim();
    if (!rawLine) continue;

    // Metadata tags e.g. [ti:Song], [offset:250]
    const metaMatch = rawLine.match(/^\[([a-zA-Z]+):([^\]]*)\]$/);
    if (metaMatch) {
      const key = metaMatch[1].toLowerCase();
      if (key === 'offset') {
        const val = Number(metaMatch[2].trim());
        if (Number.isFinite(val)) lrcOffsetMs = val;
      }
      continue;
    }

    const tagRegex = /\[([^\]]+)\]/g;
    const tags = Array.from(rawLine.matchAll(tagRegex));
    const lastTag = tags[tags.length - 1];
    const body = lastTag
      ? rawLine.slice((lastTag.index ?? 0) + lastTag[0].length).trim()
      : rawLine;

    const validTimestamps: number[] = [];
    for (const t of tags) {
      const parsed = parseLrcTimestampToken(t[1]);
      if (parsed !== null) {
        validTimestamps.push(Math.max(0, parsed + lrcOffsetMs / 1000));
      } else {
        warnings.push(`Baris ${i + 1}: format timestamp "[${t[1]}]" tidak dikenali.`);
      }
    }

    if (validTimestamps.length === 0) {
      untimedLines.push({ text: rawLine, lineNum: i + 1 });
      continue;
    }

    if (!body) continue;
    for (const ts of validTimestamps) {
      entries.push({ startSec: ts, body, lineNum: i + 1 });
    }
  }

  if (entries.length === 0) {
    if (untimedLines.length > 0) {
      errors.push('Tidak ditemukan timestamp LRC yang valid ([mm:ss.xx]).');
      // Provide honest untimed fallback warning rather than fake synced lines
      return {
        format: 'lrc',
        lines: [],
        hasWordTiming: false,
        errors,
        warnings: [
          ...warnings,
          `${untimedLines.length} baris teks tanpa timestamp terdeteksi. Tambahkan format [mm:ss.xx] agar dapat disinkronkan.`,
        ],
      };
    }
    return {
      format: 'lrc',
      lines: [],
      hasWordTiming: false,
      errors: ['Format LRC tidak memiliki baris lirik bernilai waktu.'],
      warnings,
    };
  }

  entries.sort((a, b) => a.startSec - b.startSec);

  // Merge duplicate timestamps on consecutive lines as primary + secondary (romanization/translation)
  const mergedEntries: { startSec: number; primary: string; secondary?: string }[] = [];
  for (const entry of entries) {
    const prev = mergedEntries[mergedEntries.length - 1];
    if (prev && Math.abs(prev.startSec - entry.startSec) < 0.05 && !prev.secondary) {
      prev.secondary = entry.body;
    } else {
      mergedEntries.push({ startSec: entry.startSec, primary: entry.body });
    }
  }

  let hasWordTiming = false;
  const parsedLines: LyricLine[] = mergedEntries.map((item, idx) => {
    const nextStart = mergedEntries[idx + 1]?.startSec;
    const endSec =
      nextStart !== undefined && nextStart > item.startSec
        ? nextStart
        : Math.max(
            item.startSec + 4,
            durationHintSec && durationHintSec > item.startSec
              ? Math.min(durationHintSec, item.startSec + 6)
              : item.startSec + 4
          );

    // Also split "primary || secondary" inline notation if present
    let primaryRaw = item.primary;
    let secondaryRaw = item.secondary;
    if (!secondaryRaw && primaryRaw.includes('||')) {
      const [p1, p2] = primaryRaw.split('||').map((s) => s.trim());
      primaryRaw = p1;
      secondaryRaw = p2 || undefined;
    }

    const { plainText, words } = parseEnhancedLrcWords(primaryRaw, item.startSec, endSec);
    if (words && words.length > 0) hasWordTiming = true;

    return {
      id: `lyr_${idx}_${Math.round(item.startSec * 100)}`,
      startSec: item.startSec,
      endSec,
      text: plainText,
      secondaryText: secondaryRaw ? secondaryRaw.replace(/<\d{1,3}:\d{1,2}(?:[.:]\d{1,3})?>/g, '').trim() : undefined,
      words,
    };
  });

  if (untimedLines.length > 0) {
    warnings.push(`${untimedLines.length} baris tanpa timestamp dilewati.`);
  }

  return {
    format: hasWordTiming ? 'elrc' : 'lrc',
    lines: parsedLines,
    hasWordTiming,
    errors,
    warnings,
  };
}

function parseVttLyrics(normalized: string): ParsedLyricsTrack {
  const blocks = normalized.split(/\n{2,}/);
  const lines: LyricLine[] = [];
  const errors: string[] = [];
  const warnings: string[] = [];
  let hasWordTiming = false;

  for (let b = 0; b < blocks.length; b++) {
    const blockLines = blocks[b]
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    if (blockLines.length === 0) continue;
    if (/^WEBVTT/i.test(blockLines[0]) || /^NOTE\b/i.test(blockLines[0])) continue;

    const arrowIdx = blockLines.findIndex((l) => l.includes('-->'));
    if (arrowIdx === -1) {
      warnings.push(`Blok VTT #${b + 1} tidak memiliki timestamp "-->".`);
      continue;
    }

    const timingParts = blockLines[arrowIdx].split('-->');
    const startSec = parseVttTimestampToken(timingParts[0] || '');
    const endToken = (timingParts[1] || '').trim().split(/\s+/)[0];
    const endSec = parseVttTimestampToken(endToken);

    if (startSec === null || endSec === null || endSec <= startSec) {
      errors.push(`Blok VTT "${blockLines[arrowIdx]}" memiliki timestamp tidak valid.`);
      continue;
    }

    const contentLines = blockLines.slice(arrowIdx + 1);
    if (contentLines.length === 0) continue;

    const firstRaw = contentLines[0];
    const vttInlineMatches = Array.from(
      firstRaw.matchAll(/<(\d{1,2}:\d{2}(?::\d{2})?(?:[.,]\d{1,3})?)>/g)
    );
    let words: LyricWordSegment[] | undefined;
    if (vttInlineMatches.length > 0) {
      const segs: LyricWordSegment[] = [];
      for (let i = 0; i < vttInlineMatches.length; i++) {
        const m = vttInlineMatches[i];
        const wStart = parseVttTimestampToken(m[1]);
        if (wStart === null) continue;
        const from = (m.index ?? 0) + m[0].length;
        const to =
          i + 1 < vttInlineMatches.length
            ? vttInlineMatches[i + 1].index ?? firstRaw.length
            : firstRaw.length;
        const txt = stripVttFormatting(firstRaw.slice(from, to));
        if (!txt) continue;
        const nextWStart =
          i + 1 < vttInlineMatches.length
            ? parseVttTimestampToken(vttInlineMatches[i + 1][1])
            : null;
        segs.push({
          text: txt,
          startSec: wStart,
          endSec: nextWStart !== null && nextWStart > wStart ? nextWStart : endSec,
        });
      }
      if (segs.length > 0) {
        words = segs;
        hasWordTiming = true;
      }
    }

    const plainPrimary = stripVttFormatting(firstRaw);
    const secondary = contentLines.length > 1 ? stripVttFormatting(contentLines.slice(1).join(' ')) : undefined;

    if (!plainPrimary) continue;
    lines.push({
      id: `vtt_${lines.length}_${Math.round(startSec * 100)}`,
      startSec,
      endSec,
      text: plainPrimary,
      secondaryText: secondary || undefined,
      words,
    });
  }

  lines.sort((a, b) => a.startSec - b.startSec);
  if (lines.length === 0 && errors.length === 0) {
    errors.push('Tidak ditemukan baris lirik VTT dengan rentang waktu valid.');
  }

  return {
    format: 'vtt',
    lines,
    hasWordTiming,
    errors,
    warnings,
  };
}

export interface ActiveLyricState {
  activeLineIndex: number;
  activeLine: LyricLine | null;
  activeWordIndex: number;
  adjustedTimeSec: number;
}

/**
 * Pure sync lookup invariant across seeking, rate changes, buffering, and offset adjustments.
 * Positive offsetSec advances lyrics earlier (user sees lyrics earlier).
 */
export function findActiveLyricState(
  lines: LyricLine[],
  videoTimeSec: number,
  offsetSec = 0
): ActiveLyricState {
  const adjustedTimeSec = Math.max(0, (Number(videoTimeSec) || 0) + (Number(offsetSec) || 0));
  if (!lines.length) {
    return {
      activeLineIndex: -1,
      activeLine: null,
      activeWordIndex: -1,
      adjustedTimeSec,
    };
  }

  let activeLineIndex = -1;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (adjustedTimeSec >= line.startSec && adjustedTimeSec < line.endSec) {
      activeLineIndex = i;
      break;
    }
    if (adjustedTimeSec >= line.startSec && (i === lines.length - 1 || adjustedTimeSec < lines[i + 1].startSec)) {
      // Keep active during brief trailing gap if within line window
      if (adjustedTimeSec <= line.endSec + 0.15) {
        activeLineIndex = i;
      }
      break;
    }
  }

  const activeLine = activeLineIndex >= 0 ? lines[activeLineIndex] : null;
  let activeWordIndex = -1;

  if (activeLine?.words?.length) {
    for (let w = 0; w < activeLine.words.length; w++) {
      const word = activeLine.words[w];
      if (adjustedTimeSec >= word.startSec && adjustedTimeSec <= word.endSec) {
        activeWordIndex = w;
        break;
      }
      if (adjustedTimeSec >= word.startSec) {
        activeWordIndex = w;
      }
    }
  }

  return {
    activeLineIndex,
    activeLine,
    activeWordIndex,
    adjustedTimeSec,
  };
}

export function getLyricsOffset(videoId: string, trackId: string): number {
  if (typeof localStorage === 'undefined') return 0;
  try {
    const uid = authService.getCurrentUser()?.id || 'guest';
    const raw = localStorage.getItem(`${LYRICS_OFFSET_PREFIX}${uid}_${videoId}_${trackId}`);
    const parsed = Number(raw);
    return Number.isFinite(parsed) ? Math.max(-10, Math.min(10, parsed)) : 0;
  } catch {
    return 0;
  }
}

export function setLyricsOffset(videoId: string, trackId: string, offsetSec: number): number {
  const clamped = Math.round(Math.max(-10, Math.min(10, offsetSec)) * 100) / 100;
  if (typeof localStorage !== 'undefined') {
    try {
      const uid = authService.getCurrentUser()?.id || 'guest';
      localStorage.setItem(`${LYRICS_OFFSET_PREFIX}${uid}_${videoId}_${trackId}`, String(clamped));
    } catch {}
  }
  return clamped;
}

export function resetLyricsOffset(videoId: string, trackId: string): number {
  if (typeof localStorage !== 'undefined') {
    try {
      const uid = authService.getCurrentUser()?.id || 'guest';
      localStorage.removeItem(`${LYRICS_OFFSET_PREFIX}${uid}_${videoId}_${trackId}`);
    } catch {}
  }
  return 0;
}

/**
 * Strictly checks real audio track metadata for an instrumental/karaoke track.
 * Never fakes vocal removal if no instrumental track is provided.
 */
export function findInstrumentalAudioTrack(audioTracks: TrackDoc[]): TrackDoc | null {
  if (!audioTracks || audioTracks.length === 0) return null;
  const flagged = audioTracks.find((t) => t.type === 'audio' && Boolean(t.isInstrumental));
  if (flagged) return flagged;
  return (
    audioTracks.find(
      (t) =>
        t.type === 'audio' &&
        /\b(instrumental|karaoke|off[\s-]?vocal|no[\s-]?vocal)\b/i.test(
          `${t.label} ${t.language}`
        )
    ) || null
  );
}

export async function loadLyricsTrackContent(track: TrackDoc): Promise<string> {
  if (track.rawText && track.rawText.trim()) return track.rawText;
  if (!track.srcUrl) return '';
  const res = await fetch(track.srcUrl);
  if (!res.ok) {
    const lang = typeof document !== 'undefined' && document.documentElement.lang === 'en' ? 'en' : 'id';
    throw new Error(lt("Failed to load lyrics file.", "Gagal memuat berkas lirik.", lang));
  }
  return res.text();
}
