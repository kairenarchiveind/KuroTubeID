/**
 * WebM Seekability, Duration & Cue-Index Utility
 * ---------------------------------------------
 * Browser MediaRecorder emits WebM streams with unknown Segment/Cluster sizes and
 * without `Info.Duration` (0x4489) or `Cues` (0x1C53BB6B), causing HTMLVideoElement
 * to report Infinity duration and breaking timeline seeking in Android WebView / Chrome.
 *
 * This module:
 * 1. Detects the best supported MediaRecorder MIME type (video+audio or video-only).
 * 2. Parses EBML `Segment -> Info`, `Tracks`, and ALL `Cluster`s (including unknown-size Clusters).
 * 3. Extracts normalized, keyframe-aligned GOP units from 1 or more recorded clips.
 * 4. Builds a deterministic multi-cluster WebM up to `targetDurationSec` with:
 *    - Exact `Info -> Duration` (scaled cleanly to `TimecodeScale`)
 *    - `SeekHead` (0x114D9B74) pointing to `Info`, `Tracks`, `Cues`, and first `Cluster`
 *    - `Cues` (0x1C53BB6B) seek index placed BEFORE Clusters for instant O(1) scrubbing
 *    - Monotonic `Cluster.Timecode` (0xE7) aligned cleanly across every cluster boundary
 */

import { logger } from './logger';
import { lt } from '../i18n/langHelper';

export function pickDemoRecorderMimeType(withAudio = true): { mimeType: string; isWebm: boolean; hasAudio: boolean } {
  if (typeof MediaRecorder === 'undefined') {
    return { mimeType: 'video/webm', isWebm: true, hasAudio: false };
  }

  const candidates = withAudio
    ? [
        { mimeType: 'video/webm;codecs=vp8,opus', isWebm: true, hasAudio: true },
        { mimeType: 'video/webm;codecs=vp9,opus', isWebm: true, hasAudio: true },
        { mimeType: 'video/webm;codecs=vp8', isWebm: true, hasAudio: false },
        { mimeType: 'video/webm', isWebm: true, hasAudio: false },
        { mimeType: 'video/mp4;codecs=avc1.42E01E,mp4a.40.2', isWebm: false, hasAudio: true },
        { mimeType: 'video/mp4', isWebm: false, hasAudio: false },
      ]
    : [
        { mimeType: 'video/webm;codecs=vp8', isWebm: true, hasAudio: false },
        { mimeType: 'video/webm;codecs=vp9', isWebm: true, hasAudio: false },
        { mimeType: 'video/webm', isWebm: true, hasAudio: false },
        { mimeType: 'video/mp4;codecs=avc1.42E01E', isWebm: false, hasAudio: false },
        { mimeType: 'video/mp4', isWebm: false, hasAudio: false },
      ];

  for (const c of candidates) {
    try {
      if (MediaRecorder.isTypeSupported(c.mimeType)) {
        return c;
      }
    } catch {
      // ignore unsupported check
    }
  }
  return { mimeType: 'video/webm', isWebm: true, hasAudio: false };
}

function readVint(buf: Uint8Array, offset: number): { value: number; length: number; isUnknown: boolean } | null {
  if (offset >= buf.length) return null;
  const first = buf[offset];
  if (first === 0) return null;
  let mask = 0x80;
  let length = 1;
  while (length <= 8 && (first & mask) === 0) {
    mask >>= 1;
    length++;
  }
  if (length > 8 || offset + length > buf.length) return null;

  let value = first & ~mask;
  let allOnes = value === mask - 1;
  for (let i = 1; i < length; i++) {
    const b = buf[offset + i];
    if (b !== 0xff) allOnes = false;
    value = value * 256 + b;
  }
  return { value, length, isUnknown: allOnes };
}

function readId(buf: Uint8Array, offset: number): { id: number; length: number } | null {
  if (offset >= buf.length) return null;
  const first = buf[offset];
  if (first === 0) return null;
  let mask = 0x80;
  let length = 1;
  while (length <= 4 && (first & mask) === 0) {
    mask >>= 1;
    length++;
  }
  if (length > 4 || offset + length > buf.length) return null;

  let id = 0;
  for (let i = 0; i < length; i++) {
    id = id * 256 + buf[offset + i];
  }
  return { id, length };
}

function readUintBE(buf: Uint8Array, offset: number, len: number): number {
  let v = 0;
  for (let i = 0; i < len; i++) {
    v = v * 256 + buf[offset + i];
  }
  return v;
}

function encodeVint4(val: number): Uint8Array {
  // 4-byte EBML VINT: leading bits 0001xxxx (0x10000000 | val)
  const out = new Uint8Array(4);
  const v = Math.max(0, Math.floor(val));
  out[0] = 0x10 | ((v >>> 24) & 0x0f);
  out[1] = (v >>> 16) & 0xff;
  out[2] = (v >>> 8) & 0xff;
  out[3] = v & 0xff;
  return out;
}

function encodeVintMin(val: number): Uint8Array {
  const v = Math.max(0, Math.floor(val));
  if (v < 0x7f) return new Uint8Array([0x80 | v]);
  if (v < 0x3fff) return new Uint8Array([0x40 | (v >>> 8), v & 0xff]);
  return encodeVint4(v);
}

function encodeFloat64BE(num: number): Uint8Array {
  const out = new Uint8Array(8);
  const dv = new DataView(out.buffer);
  dv.setFloat64(0, num, false);
  return out;
}

function encodeUint32BE(num: number): Uint8Array {
  const out = new Uint8Array(4);
  const dv = new DataView(out.buffer);
  dv.setUint32(0, Math.max(0, Math.floor(num)), false);
  return out;
}

function concatBytes(parts: Uint8Array[]): Uint8Array {
  let total = 0;
  for (const p of parts) total += p.length;
  const out = new Uint8Array(total);
  let pos = 0;
  for (const p of parts) {
    out.set(p, pos);
    pos += p.length;
  }
  return out;
}

const KNOWN_TOP_LEVEL_SEGMENT_CHILDREN = new Set<number>([
  0x114d9b74, // SeekHead
  0x1549a966, // Info
  0x1654ae6b, // Tracks
  0x1f43b675, // Cluster
  0x1c53bb6b, // Cues
  0x1941a469, // Attachments
  0x1043a770, // Chapters
  0x1254c367, // Tags
]);

const KNOWN_CLUSTER_CHILD_IDS = new Set<number>([
  0xe7, // Timecode
  0xa7, // Position
  0xab, // PrevSize
  0xa3, // SimpleBlock
  0xa0, // BlockGroup
  0x5854, // SilentTracks
  0xec, // Void
  0xbf, // CRC-32
]);

interface ParsedBlock {
  bytes: Uint8Array; // Full element bytes including ID + size + body
  trackNum: number;
  absTimecodeTicks: number;
  isKeyframe: boolean;
  isSimpleBlock: boolean;
  relTsOffsetInEl: number;
}

interface ParsedWebmClip {
  headerPlusPreSegment: Uint8Array;
  infoChildrenRaw: Uint8Array[];
  timecodeScaleNs: number;
  tracksEl: Uint8Array;
  primaryVideoTrackNum: number;
  gopPayload: Uint8Array;
  gopDurationTicks: number;
}

function parseTracksInfo(bytes: Uint8Array, tracksBodyStart: number, tracksEnd: number): {
  videoTrackNums: Set<number>;
  primaryVideoTrackNum: number;
} {
  const videoTrackNums = new Set<number>();
  let primaryVideoTrackNum = 1;
  let pos = tracksBodyStart;

  while (pos < tracksEnd) {
    const eid = readId(bytes, pos);
    if (!eid) break;
    const esize = readVint(bytes, pos + eid.length);
    if (!esize || esize.isUnknown) break;
    const eBody = pos + eid.length + esize.length;
    const eEnd = Math.min(tracksEnd, eBody + esize.value);

    if (eid.id === 0xae) {
      // TrackEntry
      let tc = eBody;
      let trackNum = -1;
      let trackType = -1;
      while (tc < eEnd) {
        const fid = readId(bytes, tc);
        if (!fid) break;
        const fsize = readVint(bytes, tc + fid.length);
        if (!fsize || fsize.isUnknown) break;
        const fBody = tc + fid.length + fsize.length;
        const fEnd = Math.min(eEnd, fBody + fsize.value);
        if (fid.id === 0xd7 && fsize.value >= 1 && fsize.value <= 4) {
          trackNum = readUintBE(bytes, fBody, fsize.value);
        } else if (fid.id === 0x83 && fsize.value >= 1 && fsize.value <= 4) {
          trackType = readUintBE(bytes, fBody, fsize.value);
        }
        if (fEnd <= tc) break;
        tc = fEnd;
      }
      if (trackType === 1 && trackNum > 0) {
        videoTrackNums.add(trackNum);
        if (videoTrackNums.size === 1) {
          primaryVideoTrackNum = trackNum;
        }
      }
    }
    if (eEnd <= pos) break;
    pos = eEnd;
  }

  if (videoTrackNums.size === 0) {
    videoTrackNums.add(1);
  }
  return { videoTrackNums, primaryVideoTrackNum };
}

function parseBlockHeader(elBytes: Uint8Array): {
  trackNum: number;
  relTs: number;
  flags: number;
  relTsOffsetInEl: number;
} | null {
  const idInfo = readId(elBytes, 0);
  if (!idInfo) return null;
  const sizeInfo = readVint(elBytes, idInfo.length);
  if (!sizeInfo) return null;
  const bodyStart = idInfo.length + sizeInfo.length;

  if (idInfo.id === 0xa3) {
    // SimpleBlock body: [track VINT][int16 relTs][flags]
    const trk = readVint(elBytes, bodyStart);
    if (!trk || bodyStart + trk.length + 3 > elBytes.length) return null;
    const relOffset = bodyStart + trk.length;
    const relTs = new DataView(elBytes.buffer, elBytes.byteOffset + relOffset, 2).getInt16(0, false);
    const flags = elBytes[relOffset + 2];
    return { trackNum: trk.value, relTs, flags, relTsOffsetInEl: relOffset };
  }

  if (idInfo.id === 0xa0) {
    // BlockGroup: find inner Block (0xA1)
    let bc = bodyStart;
    while (bc < elBytes.length) {
      const bid = readId(elBytes, bc);
      if (!bid) break;
      const bsize = readVint(elBytes, bc + bid.length);
      if (!bsize || bsize.isUnknown) break;
      const bBody = bc + bid.length + bsize.length;
      const bEnd = Math.min(elBytes.length, bBody + bsize.value);
      if (bid.id === 0xa1) {
        const trk = readVint(elBytes, bBody);
        if (!trk || bBody + trk.length + 3 > bEnd) return null;
        const relOffset = bBody + trk.length;
        const relTs = new DataView(elBytes.buffer, elBytes.byteOffset + relOffset, 2).getInt16(0, false);
        const flags = elBytes[relOffset + 2];
        return { trackNum: trk.value, relTs, flags, relTsOffsetInEl: relOffset };
      }
      if (bEnd <= bc) break;
      bc = bEnd;
    }
  }

  return null;
}

function parseWebmClip(bytes: Uint8Array, fallbackDurationMs: number): ParsedWebmClip | null {
  if (bytes.length < 32 || bytes[0] !== 0x1a || bytes[1] !== 0x45 || bytes[2] !== 0xdf || bytes[3] !== 0xa3) {
    return null;
  }

  const ebmlHeaderId = readId(bytes, 0);
  if (!ebmlHeaderId) return null;
  const ebmlHeaderSize = readVint(bytes, ebmlHeaderId.length);
  if (!ebmlHeaderSize) return null;
  const segmentOffset = ebmlHeaderId.length + ebmlHeaderSize.length + ebmlHeaderSize.value;

  const segId = readId(bytes, segmentOffset);
  if (!segId || segId.id !== 0x18538067) return null;
  const segSize = readVint(bytes, segmentOffset + segId.length);
  if (!segSize) return null;

  const segmentDataStart = segmentOffset + segId.length + segSize.length;
  const segmentEnd = segSize.isUnknown ? bytes.length : Math.min(bytes.length, segmentDataStart + segSize.value);

  let cursor = segmentDataStart;
  let infoBodyStart = -1;
  let infoEnd = -1;
  let tracksStart = -1;
  let tracksBodyStart = -1;
  let tracksEnd = -1;

  interface ClusterSlice {
    bodyStart: number;
    end: number;
    timecode: number;
  }
  const clusters: ClusterSlice[] = [];

  while (cursor < segmentEnd) {
    const childId = readId(bytes, cursor);
    if (!childId) break;
    const childSize = readVint(bytes, cursor + childId.length);
    if (!childSize) break;
    const bodyStart = cursor + childId.length + childSize.length;

    let end: number;
    if (!childSize.isUnknown) {
      end = Math.min(segmentEnd, bodyStart + childSize.value);
    } else if (childId.id === 0x1f43b675) {
      // Unknown-size Cluster: advance child-by-child until next top-level Segment element or EOF
      let cc = bodyStart;
      while (cc < segmentEnd) {
        const subId = readId(bytes, cc);
        if (!subId) break;
        if (KNOWN_TOP_LEVEL_SEGMENT_CHILDREN.has(subId.id)) {
          break;
        }
        if (!KNOWN_CLUSTER_CHILD_IDS.has(subId.id)) {
          break;
        }
        const subSize = readVint(bytes, cc + subId.length);
        if (!subSize || subSize.isUnknown) break;
        const subEnd = Math.min(segmentEnd, cc + subId.length + subSize.length + subSize.value);
        if (subEnd <= cc) break;
        cc = subEnd;
      }
      end = cc;
    } else {
      break;
    }

    if (childId.id === 0x1549a966) {
      infoBodyStart = bodyStart;
      infoEnd = end;
    } else if (childId.id === 0x1654ae6b) {
      tracksStart = cursor;
      tracksBodyStart = bodyStart;
      tracksEnd = end;
    } else if (childId.id === 0x1f43b675) {
      clusters.push({ bodyStart, end, timecode: 0 });
    }

    if (end <= cursor) break;
    cursor = end;
  }

  if (infoBodyStart === -1 || tracksStart === -1 || clusters.length === 0) {
    return null;
  }

  // Parse Info children & TimecodeScale (0x2AD7B1, default 1,000,000 ns)
  let timecodeScaleNs = 1_000_000;
  const infoChildrenRaw: Uint8Array[] = [];
  let ic = infoBodyStart;
  while (ic < infoEnd) {
    const cid = readId(bytes, ic);
    if (!cid) break;
    const csize = readVint(bytes, ic + cid.length);
    if (!csize || csize.isUnknown) break;
    const cBody = ic + cid.length + csize.length;
    const cEnd = Math.min(infoEnd, cBody + csize.value);

    if (cid.id === 0x2ad7b1 && csize.value >= 1 && csize.value <= 4) {
      timecodeScaleNs = readUintBE(bytes, cBody, csize.value) || 1_000_000;
    }
    if (cid.id !== 0x4489) {
      infoChildrenRaw.push(bytes.slice(ic, cEnd));
    }
    if (cEnd <= ic) break;
    ic = cEnd;
  }

  const { videoTrackNums, primaryVideoTrackNum } = parseTracksInfo(bytes, tracksBodyStart, tracksEnd);
  const ticksPerMs = 1_000_000 / timecodeScaleNs;

  // Flatten ALL blocks across all clusters into absolute ticks
  const allBlocks: ParsedBlock[] = [];
  for (const cl of clusters) {
    let clTimecode = 0;
    let cc = cl.bodyStart;
    while (cc < cl.end) {
      const sid = readId(bytes, cc);
      if (!sid) break;
      const ssize = readVint(bytes, cc + sid.length);
      if (!ssize || ssize.isUnknown) break;
      const sBody = cc + sid.length + ssize.length;
      const sEnd = Math.min(cl.end, sBody + ssize.value);

      if (sid.id === 0xe7 && ssize.value >= 1 && ssize.value <= 4) {
        clTimecode = readUintBE(bytes, sBody, ssize.value);
      } else if (sid.id === 0xa3 || sid.id === 0xa0) {
        const slice = bytes.slice(cc, sEnd);
        const hdr = parseBlockHeader(slice);
        if (hdr) {
          const isVideo = videoTrackNums.has(hdr.trackNum);
          const isKeyframe = isVideo ? (hdr.flags & 0x80) !== 0 : false;
          allBlocks.push({
            bytes: slice,
            trackNum: hdr.trackNum,
            absTimecodeTicks: clTimecode + hdr.relTs,
            isKeyframe,
            isSimpleBlock: sid.id === 0xa3,
            relTsOffsetInEl: hdr.relTsOffsetInEl,
          });
        }
      }
      if (sEnd <= cc) break;
      cc = sEnd;
    }
  }

  if (allBlocks.length === 0) return null;

  // Locate first video keyframe so every tiled cluster starts with clean keyframe decoding
  const firstVideoKfIdx = allBlocks.findIndex((b) => videoTrackNums.has(b.trackNum) && b.isKeyframe);
  const startIdx = firstVideoKfIdx >= 0 ? firstVideoKfIdx : 0;
  const gopBlocks = allBlocks.slice(startIdx);
  if (gopBlocks.length === 0) return null;

  const baseTick = gopBlocks[0].absTimecodeTicks;
  let maxRelTick = 0;
  const normalizedBlockBytes: Uint8Array[] = [];

  for (const blk of gopBlocks) {
    const newRel = Math.max(0, Math.min(32000, blk.absTimecodeTicks - baseTick));
    if (newRel > maxRelTick) maxRelTick = newRel;
    const copy = blk.bytes.slice();
    new DataView(copy.buffer, copy.byteOffset + blk.relTsOffsetInEl, 2).setInt16(0, newRel, false);
    normalizedBlockBytes.push(copy);
  }

  const minExpectedTicks = Math.round(Math.max(400, fallbackDurationMs) * ticksPerMs);
  const gopDurationTicks = Math.max(
    Math.round(500 * ticksPerMs),
    Math.min(Math.round(12000 * ticksPerMs), Math.max(maxRelTick + Math.round(50 * ticksPerMs), minExpectedTicks))
  );

  return {
    headerPlusPreSegment: bytes.slice(0, segmentOffset),
    infoChildrenRaw,
    timecodeScaleNs,
    tracksEl: bytes.slice(tracksStart, tracksEnd),
    primaryVideoTrackNum,
    gopPayload: concatBytes(normalizedBlockBytes),
    gopDurationTicks,
  };
}

function buildCuePointEl(tcTicks: number, videoTrackNum: number, clusterPosRelToSegmentData: number): Uint8Array {
  // CuePoint (0xBB) = 19 bytes total:
  //   0xBB 0x91 (len 17)
  //     CueTime (0xB3): 0xB3 0x84 <uint32 tcTicks> (6 bytes)
  //     CueTrackPositions (0xB7): 0xB7 0x89 (len 9)
  //       CueTrack (0xF7): 0xF7 0x81 <uint8 videoTrackNum> (3 bytes)
  //       CueClusterPosition (0xF1): 0xF1 0x84 <uint32 clusterPos> (6 bytes)
  const out = new Uint8Array(19);
  const dv = new DataView(out.buffer);
  out[0] = 0xbb;
  out[1] = 0x91;
  out[2] = 0xb3;
  out[3] = 0x84;
  dv.setUint32(4, Math.max(0, Math.floor(tcTicks)), false);
  out[8] = 0xb7;
  out[9] = 0x89;
  out[10] = 0xf7;
  out[11] = 0x81;
  out[12] = Math.max(1, Math.min(127, videoTrackNum));
  out[13] = 0xf1;
  out[14] = 0x84;
  dv.setUint32(15, Math.max(0, Math.floor(clusterPosRelToSegmentData)), false);
  return out;
}

function buildSeekEl(elementId4Bytes: number, positionRelToSegmentData: number): Uint8Array {
  // Seek (0x4DBB) = 17 bytes total
  const out = new Uint8Array(17);
  const dv = new DataView(out.buffer);
  out[0] = 0x4d;
  out[1] = 0xbb;
  out[2] = 0x8e; // len 14
  out[3] = 0x53;
  out[4] = 0xab;
  out[5] = 0x84;
  dv.setUint32(6, elementId4Bytes, false);
  out[10] = 0x53;
  out[11] = 0xac;
  out[12] = 0x84;
  dv.setUint32(13, Math.max(0, Math.floor(positionRelToSegmentData)), false);
  return out;
}

/**
 * Stitches one or more MediaRecorder WebM clips into a single seekable, full-duration WebM
 * with exact Info.Duration, SeekHead, and Cues index pointing to every keyframe Cluster.
 */
export async function stitchAndMakeSeekableDemoWebm(
  clips: { blob: Blob; recordedMs: number }[],
  targetDurationSec: number
): Promise<Blob> {
  if (clips.length === 0) {
    throw new Error(lt('No video segments to stitch', 'Tidak ada segmen video untuk digabungkan'));
  }
  const fallbackBlob = clips[0].blob;
  try {
    const parsedClips: ParsedWebmClip[] = [];
    for (const c of clips) {
      const bytes = new Uint8Array(await c.blob.arrayBuffer());
      const parsed = parseWebmClip(bytes, c.recordedMs);
      if (parsed) parsedClips.push(parsed);
    }

    if (parsedClips.length === 0) {
      return fallbackBlob;
    }

    const baseClip = parsedClips[0];
    const ticksPerMs = 1_000_000 / baseClip.timecodeScaleNs;
    const totalTargetTicks = Math.max(
      baseClip.gopDurationTicks,
      Math.round(targetDurationSec * 1000 * ticksPerMs)
    );

    // Build Info element with exact Duration (in TimecodeScale ticks)
    const infoElChildren = [
      ...baseClip.infoChildrenRaw,
      new Uint8Array([0x44, 0x89, 0x88]),
      encodeFloat64BE(totalTargetTicks),
    ];
    const newInfoBody = concatBytes(infoElChildren);
    const newInfoEl = concatBytes([
      new Uint8Array([0x15, 0x49, 0xa9, 0x66]),
      encodeVint4(newInfoBody.length),
      newInfoBody,
    ]);
    const tracksEl = baseClip.tracksEl;

    // Plan cluster schedule across [0 .. totalTargetTicks], assigning clips across timeline progress
    const clusterPlan: { clip: ParsedWebmClip; tcTicks: number }[] = [];
    let currentTick = 0;
    const maxClusters = 240;

    while (currentTick < totalTargetTicks && clusterPlan.length < maxClusters) {
      const progress = Math.min(0.999, currentTick / Math.max(1, totalTargetTicks));
      const clipIdx = Math.min(parsedClips.length - 1, Math.floor(progress * parsedClips.length));
      const chosenClip = parsedClips[clipIdx];
      clusterPlan.push({ clip: chosenClip, tcTicks: currentTick });
      currentTick += chosenClip.gopDurationTicks;
    }

    if (clusterPlan.length === 0) {
      clusterPlan.push({ clip: baseClip, tcTicks: 0 });
    }

    // Precompute deterministic layout sizes so SeekHead and Cues point to exact offsets:
    // SegmentData = [SeekHead (4 entries = 4+4+68 = 76 bytes)] + [Info] + [Tracks] + [Cues] + [Clusters...]
    const seekHeadBodyLen = 4 * 17; // 68 bytes for Info, Tracks, Cues, Cluster 0
    const seekHeadLen = 4 + 4 + seekHeadBodyLen; // 76 bytes
    const infoOffset = seekHeadLen;
    const tracksOffset = infoOffset + newInfoEl.length;
    const cuesOffset = tracksOffset + tracksEl.length;
    const cuesBodyLen = clusterPlan.length * 19;
    const cuesLen = 4 + 4 + cuesBodyLen;
    const firstClusterOffset = cuesOffset + cuesLen;

    const clusterElements: Uint8Array[] = [];
    const cuePoints: Uint8Array[] = [];
    let runningOffset = firstClusterOffset;

    for (const item of clusterPlan) {
      const timecodeEl = concatBytes([
        new Uint8Array([0xe7, 0x84]),
        encodeUint32BE(item.tcTicks),
      ]);
      const clusterBodyLen = timecodeEl.length + item.clip.gopPayload.length;
      const clusterHeader = concatBytes([
        new Uint8Array([0x1f, 0x43, 0xb6, 0x75]),
        encodeVint4(clusterBodyLen),
        timecodeEl,
      ]);
      const clusterTotalLen = clusterHeader.length + item.clip.gopPayload.length;

      cuePoints.push(
        buildCuePointEl(item.tcTicks, baseClip.primaryVideoTrackNum, runningOffset)
      );
      clusterElements.push(clusterHeader, item.clip.gopPayload);
      runningOffset += clusterTotalLen;
    }

    const seekHeadEl = concatBytes([
      new Uint8Array([0x11, 0x4d, 0x9b, 0x74]),
      encodeVint4(seekHeadBodyLen),
      buildSeekEl(0x1549a966, infoOffset),
      buildSeekEl(0x1654ae6b, tracksOffset),
      buildSeekEl(0x1c53bb6b, cuesOffset),
      buildSeekEl(0x1f43b675, firstClusterOffset),
    ]);

    const cuesEl = concatBytes([
      new Uint8Array([0x1c, 0x53, 0xbb, 0x6b]),
      encodeVint4(cuesBodyLen),
      ...cuePoints,
    ]);

    const segmentChildren = concatBytes([
      seekHeadEl,
      newInfoEl,
      tracksEl,
      cuesEl,
      ...clusterElements,
    ]);

    const finalBytes = concatBytes([
      baseClip.headerPlusPreSegment,
      new Uint8Array([0x18, 0x53, 0x80, 0x67]),
      encodeVint4(segmentChildren.length),
      segmentChildren,
    ]);

    // Encode minimal sanity check: unused helper silence prevention
    void encodeVintMin;

    return new Blob([finalBytes as BlobPart], { type: 'video/webm' });
  } catch (err) {
    logger.warn('webmFixer', 'WebM stitcher fallback to raw MediaRecorder blob', { err });
    return fallbackBlob;
  }
}

export async function makeSeekableDemoWebm(
  rawBlob: Blob,
  targetDurationSec: number,
  recordedClipDurationMs: number
): Promise<Blob> {
  return stitchAndMakeSeekableDemoWebm(
    [{ blob: rawBlob, recordedMs: recordedClipDurationMs }],
    targetDurationSec
  );
}
