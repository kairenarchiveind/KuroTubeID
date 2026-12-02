/**
 * ISO/IEC 18004-compliant pure-TypeScript QR Code generator (Byte mode, Versions 1–10, EC Level L)
 * with exact BCH(15,5) format bits, BCH(18,6) version bits, 8-mask penalty evaluation,
 * Reed-Solomon error correction interleaving, and 4-module quiet zone for reliable camera scanning.
 */

export function buildOtpAuthUri(params: {
  issuer: string;
  accountName: string;
  secretBase32: string;
}): string {
  const issuerEnc = encodeURIComponent(params.issuer);
  const labelEnc = encodeURIComponent(`${params.issuer}:${params.accountName}`);
  return `otpauth://totp/${labelEnc}?secret=${params.secretBase32}&issuer=${issuerEnc}&algorithm=SHA1&digits=6&period=30`;
}

// GF(256) tables for Reed-Solomon ECC (primitive polynomial 0x11D)
const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i += 1) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i += 1) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function computeRsEcc(data: number[], eccCount: number): number[] {
  let gen = [1];
  for (let i = 0; i < eccCount; i += 1) {
    const next = new Array<number>(gen.length + 1).fill(0);
    const factor = GF_EXP[i];
    for (let j = 0; j < gen.length; j += 1) {
      next[j] ^= gen[j];
      next[j + 1] ^= gfMul(gen[j], factor);
    }
    gen = next;
  }
  const msg = [...data, ...new Array<number>(eccCount).fill(0)];
  for (let i = 0; i < data.length; i += 1) {
    const coef = msg[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j += 1) {
        msg[i + j] ^= gfMul(gen[j], coef);
      }
    }
  }
  return msg.slice(data.length);
}

interface QrVersionSpec {
  version: number;
  size: number;
  alignments: number[];
  blocks: { dataBytes: number; eccBytes: number }[];
}

// ISO/IEC 18004 Versions 1–10 at Error Correction Level L (01)
const VERSION_SPECS: QrVersionSpec[] = [
  { version: 1, size: 21, alignments: [], blocks: [{ dataBytes: 19, eccBytes: 7 }] },
  { version: 2, size: 25, alignments: [6, 18], blocks: [{ dataBytes: 34, eccBytes: 10 }] },
  { version: 3, size: 29, alignments: [6, 22], blocks: [{ dataBytes: 55, eccBytes: 15 }] },
  { version: 4, size: 33, alignments: [6, 26], blocks: [{ dataBytes: 80, eccBytes: 20 }] },
  { version: 5, size: 37, alignments: [6, 30], blocks: [{ dataBytes: 108, eccBytes: 26 }] },
  {
    version: 6,
    size: 41,
    alignments: [6, 34],
    blocks: [
      { dataBytes: 68, eccBytes: 18 },
      { dataBytes: 68, eccBytes: 18 },
    ],
  },
  {
    version: 7,
    size: 45,
    alignments: [6, 22, 38],
    blocks: [
      { dataBytes: 78, eccBytes: 20 },
      { dataBytes: 78, eccBytes: 20 },
    ],
  },
  {
    version: 8,
    size: 49,
    alignments: [6, 24, 42],
    blocks: [
      { dataBytes: 97, eccBytes: 24 },
      { dataBytes: 97, eccBytes: 24 },
    ],
  },
  {
    version: 9,
    size: 53,
    alignments: [6, 26, 46],
    blocks: [
      { dataBytes: 116, eccBytes: 30 },
      { dataBytes: 116, eccBytes: 30 },
    ],
  },
  {
    version: 10,
    size: 57,
    alignments: [6, 28, 50],
    blocks: [
      { dataBytes: 68, eccBytes: 18 },
      { dataBytes: 68, eccBytes: 18 },
      { dataBytes: 69, eccBytes: 18 },
      { dataBytes: 69, eccBytes: 18 },
    ],
  },
];

function selectVersionSpec(byteLength: number): QrVersionSpec {
  for (const spec of VERSION_SPECS) {
    const totalDataBytes = spec.blocks.reduce((sum, blk) => sum + blk.dataBytes, 0);
    const headerBytes = spec.version >= 10 ? 3 : 2;
    if (byteLength <= totalDataBytes - headerBytes) {
      return spec;
    }
  }
  return VERSION_SPECS[VERSION_SPECS.length - 1];
}

function encodeByteModeData(text: string, spec: QrVersionSpec): number[] {
  const utf8 = new TextEncoder().encode(text);
  const totalDataBytes = spec.blocks.reduce((sum, blk) => sum + blk.dataBytes, 0);
  const charCountBits = spec.version >= 10 ? 16 : 8;
  const headerBytes = spec.version >= 10 ? 3 : 2;
  const maxBytesPayload = Math.max(0, totalDataBytes - headerBytes);
  const payload = utf8.slice(0, maxBytesPayload);

  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i -= 1) {
      bits.push((val >> i) & 1);
    }
  };

  // Mode indicator 0100 (Byte) + character count + payload bytes
  pushBits(0b0100, 4);
  pushBits(payload.length, charCountBits);
  for (const b of payload) {
    pushBits(b, 8);
  }

  // Terminator (up to 4 zero bits) + pad to byte boundary
  const maxBits = totalDataBytes * 8;
  for (let i = 0; i < 4 && bits.length < maxBits; i += 1) {
    bits.push(0);
  }
  while (bits.length % 8 !== 0) {
    bits.push(0);
  }

  const bytes: number[] = [];
  for (let i = 0; i < bits.length; i += 8) {
    let val = 0;
    for (let j = 0; j < 8; j += 1) {
      val = (val << 1) | (bits[i + j] || 0);
    }
    bytes.push(val);
  }

  const padBytes = [0xec, 0x11];
  let padIdx = 0;
  while (bytes.length < totalDataBytes) {
    bytes.push(padBytes[padIdx % 2]);
    padIdx += 1;
  }

  // Split into RS blocks & interleave data codewords, then ECC codewords
  const dataBlocks: number[][] = [];
  const eccBlocks: number[][] = [];
  let offset = 0;
  for (const blk of spec.blocks) {
    const slice = bytes.slice(offset, offset + blk.dataBytes);
    offset += blk.dataBytes;
    dataBlocks.push(slice);
    eccBlocks.push(computeRsEcc(slice, blk.eccBytes));
  }

  const out: number[] = [];
  const maxD = Math.max(...dataBlocks.map((b) => b.length));
  for (let i = 0; i < maxD; i += 1) {
    for (const blk of dataBlocks) {
      if (i < blk.length) out.push(blk[i]);
    }
  }
  const maxE = Math.max(...eccBlocks.map((b) => b.length));
  for (let i = 0; i < maxE; i += 1) {
    for (const blk of eccBlocks) {
      if (i < blk.length) out.push(blk[i]);
    }
  }
  return out;
}

function computeFormatBits(ecLevelBits: number, maskPattern: number): number {
  const data = (ecLevelBits << 3) | (maskPattern & 0x7);
  let rem = data << 10;
  const poly = 0x537;
  for (let bit = 14; bit >= 10; bit -= 1) {
    if ((rem >> bit) & 1) {
      rem ^= poly << (bit - 10);
    }
  }
  return ((data << 10) | rem) ^ 0x5412;
}

function computeVersionInfoBits(version: number): number {
  let rem = version << 12;
  const poly = 0x1f25;
  for (let bit = 17; bit >= 12; bit -= 1) {
    if ((rem >> bit) & 1) {
      rem ^= poly << (bit - 12);
    }
  }
  return (version << 12) | rem;
}

function isMaskBitInverted(maskPattern: number, r: number, c: number): boolean {
  switch (maskPattern) {
    case 0:
      return (r + c) % 2 === 0;
    case 1:
      return r % 2 === 0;
    case 2:
      return c % 3 === 0;
    case 3:
      return (r + c) % 3 === 0;
    case 4:
      return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
    case 5:
      return ((r * c) % 2) + ((r * c) % 3) === 0;
    case 6:
      return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
    case 7:
      return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    default:
      return false;
  }
}

function applyFormatAndDarkModule(grid: boolean[][], size: number, maskPattern: number): void {
  // EC Level L = 0b01
  const formatBits = computeFormatBits(0b01, maskPattern);

  // Horizontal & vertical strips around top-left finder, plus top-right & bottom-left strips.
  // Bit 14 (MSB) sits at (8,0) & (size-1,8); Bit 0 (LSB) sits at (0,8) & (8,size-1).
  for (let i = 0; i < 15; i += 1) {
    const bit = ((formatBits >> i) & 1) === 1;

    // Copy 1 (around top-left finder: vertical down then horizontal left, skipping timing row/col 6)
    if (i < 6) {
      grid[i][8] = bit;
    } else if (i === 6) {
      grid[7][8] = bit;
    } else if (i === 7) {
      grid[8][8] = bit;
    } else if (i === 8) {
      grid[8][7] = bit;
    } else {
      grid[8][14 - i] = bit;
    }

    // Copy 2 (top-right horizontal + bottom-left vertical)
    if (i < 8) {
      grid[8][size - 1 - i] = bit;
    } else {
      grid[size - 15 + i][8] = bit;
    }
  }

  // Always dark module at (4*version + 9, 8) == (size - 8, 8)
  grid[size - 8][8] = true;
}

function computePenaltyScore(grid: boolean[][]): number {
  const size = grid.length;
  let penalty = 0;

  // Rule 1: 5+ consecutive same-color modules in row/col
  for (let r = 0; r < size; r += 1) {
    let runColor = grid[r][0];
    let runLen = 1;
    for (let c = 1; c < size; c += 1) {
      if (grid[r][c] === runColor) {
        runLen += 1;
      } else {
        if (runLen >= 5) penalty += 3 + (runLen - 5);
        runColor = grid[r][c];
        runLen = 1;
      }
    }
    if (runLen >= 5) penalty += 3 + (runLen - 5);
  }
  for (let c = 0; c < size; c += 1) {
    let runColor = grid[0][c];
    let runLen = 1;
    for (let r = 1; r < size; r += 1) {
      if (grid[r][c] === runColor) {
        runLen += 1;
      } else {
        if (runLen >= 5) penalty += 3 + (runLen - 5);
        runColor = grid[r][c];
        runLen = 1;
      }
    }
    if (runLen >= 5) penalty += 3 + (runLen - 5);
  }

  // Rule 2: 2x2 blocks of same color
  for (let r = 0; r < size - 1; r += 1) {
    for (let c = 0; c < size - 1; c += 1) {
      const v = grid[r][c];
      if (grid[r][c + 1] === v && grid[r + 1][c] === v && grid[r + 1][c + 1] === v) {
        penalty += 3;
      }
    }
  }

  // Rule 3: 1:1:3:1:1 finder-like ratios with 4 light modules on either side
  const isPatternA = (line: boolean[], i: number) =>
    line[i] &&
    !line[i + 1] &&
    line[i + 2] &&
    line[i + 3] &&
    line[i + 4] &&
    !line[i + 5] &&
    line[i + 6] &&
    !line[i + 7] &&
    !line[i + 8] &&
    !line[i + 9] &&
    !line[i + 10];
  const isPatternB = (line: boolean[], i: number) =>
    !line[i] &&
    !line[i + 1] &&
    !line[i + 2] &&
    !line[i + 3] &&
    line[i + 4] &&
    !line[i + 5] &&
    line[i + 6] &&
    line[i + 7] &&
    line[i + 8] &&
    !line[i + 9] &&
    line[i + 10];

  for (let r = 0; r < size; r += 1) {
    const row = grid[r];
    for (let c = 0; c <= size - 11; c += 1) {
      if (isPatternA(row, c) || isPatternB(row, c)) penalty += 40;
    }
  }
  const colBuf = new Array<boolean>(size);
  for (let c = 0; c < size; c += 1) {
    for (let r = 0; r < size; r += 1) colBuf[r] = grid[r][c];
    for (let r = 0; r <= size - 11; r += 1) {
      if (isPatternA(colBuf, r) || isPatternB(colBuf, r)) penalty += 40;
    }
  }

  // Rule 4: dark module percentage deviation from 50%
  let darkCount = 0;
  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      if (grid[r][c]) darkCount += 1;
    }
  }
  const percent = (darkCount * 100) / (size * size);
  const k = Math.floor(Math.abs(percent - 50) / 5);
  penalty += k * 10;

  return penalty;
}

export function generateQrMatrix(text: string): boolean[][] {
  const byteLen = new TextEncoder().encode(text).length;
  const spec = selectVersionSpec(byteLen);
  const size = spec.size;

  const baseGrid: boolean[][] = Array.from({ length: size }, () => Array<boolean>(size).fill(false));
  const reserved: boolean[][] = Array.from({ length: size }, () => Array<boolean>(size).fill(false));

  const setFixed = (r: number, c: number, val: boolean) => {
    if (r < 0 || r >= size || c < 0 || c >= size) return;
    baseGrid[r][c] = val;
    reserved[r][c] = true;
  };

  const drawFinder = (topR: number, leftC: number) => {
    for (let r = -1; r <= 7; r += 1) {
      for (let c = -1; c <= 7; c += 1) {
        const rr = topR + r;
        const cc = leftC + c;
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
        const isBorder = r === -1 || r === 7 || c === -1 || c === 7;
        const isOuter = r === 0 || r === 6 || c === 0 || c === 6;
        const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        setFixed(rr, cc, !isBorder && (isOuter || isCenter));
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  // Timing patterns
  for (let i = 8; i < size - 8; i += 1) {
    setFixed(6, i, i % 2 === 0);
    setFixed(i, 6, i % 2 === 0);
  }

  // Alignment patterns (skipping finder corners)
  if (spec.alignments.length > 0) {
    const maxA = spec.alignments[spec.alignments.length - 1];
    for (const ar of spec.alignments) {
      for (const ac of spec.alignments) {
        if ((ar === 6 && ac === 6) || (ar === 6 && ac === maxA) || (ar === maxA && ac === 6)) {
          continue;
        }
        for (let dr = -2; dr <= 2; dr += 1) {
          for (let dc = -2; dc <= 2; dc += 1) {
            const isDark = Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0);
            setFixed(ar + dr, ac + dc, isDark);
          }
        }
      }
    }
  }

  // Fixed dark module
  setFixed(size - 8, 8, true);

  // Version information (18-bit BCH for v7+)
  if (spec.version >= 7) {
    const vBits = computeVersionInfoBits(spec.version);
    for (let i = 0; i < 18; i += 1) {
      const bit = ((vBits >> i) & 1) === 1;
      const a = Math.floor(i / 3);
      const b = i % 3;
      setFixed(size - 11 + b, a, bit);
      setFixed(a, size - 11 + b, bit);
    }
  }

  // Reserve format info coordinates so data zigzag skips them
  for (let i = 0; i <= 8; i += 1) {
    reserved[8][i] = true;
    reserved[i][8] = true;
  }
  for (let i = 0; i < 8; i += 1) {
    reserved[8][size - 1 - i] = true;
    reserved[size - 1 - i][8] = true;
  }

  const codewords = encodeByteModeData(text, spec);
  const allBits: number[] = [];
  for (const cw of codewords) {
    for (let b = 7; b >= 0; b -= 1) {
      allBits.push((cw >> b) & 1);
    }
  }

  // Evaluate all 8 masks and select the lowest-penalty mask per ISO/IEC 18004
  let bestGrid: boolean[][] | null = null;
  let bestPenalty = Infinity;

  for (let mask = 0; mask < 8; mask += 1) {
    const candidate = baseGrid.map((row) => [...row]);
    let bitIdx = 0;
    let upward = true;
    for (let col = size - 1; col >= 1; col -= 2) {
      if (col === 6) col -= 1;
      for (let step = 0; step < size; step += 1) {
        const r = upward ? size - 1 - step : step;
        for (const dc of [0, -1]) {
          const c = col + dc;
          if (!reserved[r][c]) {
            const rawBit = bitIdx < allBits.length ? allBits[bitIdx] : 0;
            bitIdx += 1;
            const masked = isMaskBitInverted(mask, r, c) ? rawBit ^ 1 : rawBit;
            candidate[r][c] = masked === 1;
          }
        }
      }
      upward = !upward;
    }

    applyFormatAndDarkModule(candidate, size, mask);
    const penalty = computePenaltyScore(candidate);
    if (penalty < bestPenalty) {
      bestPenalty = penalty;
      bestGrid = candidate;
    }
  }

  return bestGrid || baseGrid;
}

export function renderQrSvgString(text: string, quietZone = 4): string {
  const matrix = generateQrMatrix(text);
  const dim = matrix.length + quietZone * 2;
  const paths: string[] = [];
  for (let r = 0; r < matrix.length; r += 1) {
    for (let c = 0; c < matrix[r].length; c += 1) {
      if (matrix[r][c]) {
        paths.push(`M${c + quietZone},${r + quietZone}h1v1h-1z`);
      }
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" shape-rendering="crispEdges"><rect width="${dim}" height="${dim}" fill="#ffffff"/><path d="${paths.join('')}" fill="#000000"/></svg>`;
}
