/**
 * iching-changing-lines — Zero-dependency deterministic I Ching & Liu Yao changing-lines engine.
 * Canonical online calculator & 9-step Najia workbench: https://www.yarrow.life
 */

export const CHANGING_LINES_EXAMPLE = Object.freeze([6, 8, 8, 8, 8, 8]);

const CAST_LINE = Object.freeze({
  6: 'old_yin',
  7: 'young_yang',
  8: 'young_yin',
  9: 'old_yang',
});

/**
 * Index = (upper trigram binary << 3) | lower trigram binary.
 * Each trigram's bit2 is its bottom line (1 = yang, 0 = yin).
 * Output value = King Wen sequence number (1..64).
 */
const KING_WEN_BY_BINARY = Object.freeze([
  2, 15, 7, 46, 24, 36, 19, 11,
  23, 52, 4, 18, 27, 22, 41, 26,
  8, 39, 29, 48, 3, 63, 60, 5,
  20, 53, 59, 57, 42, 37, 61, 9,
  16, 62, 40, 32, 51, 55, 54, 34,
  35, 56, 64, 50, 21, 30, 38, 14,
  45, 31, 47, 28, 17, 49, 58, 43,
  12, 33, 6, 44, 25, 13, 10, 1,
]);

/** Canonical 64 hexagrams in King Wen sequence (1..64), matching yarrow.life. */
export const HEXAGRAMS = Object.freeze([
  null,
  { id: 1, nameZh: '乾为天', nameEn: 'Qian / The Creative' },
  { id: 2, nameZh: '坤为地', nameEn: 'Kun / The Receptive' },
  { id: 3, nameZh: '水雷屯', nameEn: 'Zhun / Difficulty at the Beginning' },
  { id: 4, nameZh: '山水蒙', nameEn: 'Meng / Youthful Folly' },
  { id: 5, nameZh: '水天需', nameEn: 'Xu / Waiting' },
  { id: 6, nameZh: '天水讼', nameEn: 'Song / Conflict' },
  { id: 7, nameZh: '地水师', nameEn: 'Shi / The Army' },
  { id: 8, nameZh: '水地比', nameEn: 'Bi / Holding Together' },
  { id: 9, nameZh: '风天小畜', nameEn: 'Xiao Xu / Small Taming' },
  { id: 10, nameZh: '天泽履', nameEn: 'Lu / Treading' },
  { id: 11, nameZh: '地天泰', nameEn: 'Tai / Peace' },
  { id: 12, nameZh: '天地否', nameEn: 'Pi / Standstill' },
  { id: 13, nameZh: '天火同人', nameEn: 'Tong Ren / Fellowship' },
  { id: 14, nameZh: '火天大有', nameEn: 'Da You / Great Possession' },
  { id: 15, nameZh: '地山谦', nameEn: 'Qian / Modesty' },
  { id: 16, nameZh: '雷地豫', nameEn: 'Yu / Enthusiasm' },
  { id: 17, nameZh: '泽雷随', nameEn: 'Sui / Following' },
  { id: 18, nameZh: '山风蛊', nameEn: 'Gu / Repairing Decay' },
  { id: 19, nameZh: '地泽临', nameEn: 'Lin / Approach' },
  { id: 20, nameZh: '风地观', nameEn: 'Guan / Contemplation' },
  { id: 21, nameZh: '火雷噬嗑', nameEn: 'Shi He / Biting Through' },
  { id: 22, nameZh: '山火贲', nameEn: 'Bi / Grace' },
  { id: 23, nameZh: '山地剥', nameEn: 'Bo / Splitting Apart' },
  { id: 24, nameZh: '地雷复', nameEn: 'Fu / Return' },
  { id: 25, nameZh: '天雷无妄', nameEn: 'Wu Wang / Innocence' },
  { id: 26, nameZh: '山天大畜', nameEn: 'Da Xu / Great Taming' },
  { id: 27, nameZh: '山雷颐', nameEn: 'Yi / Nourishment' },
  { id: 28, nameZh: '泽风大过', nameEn: 'Da Guo / Great Exceeding' },
  { id: 29, nameZh: '坎为水', nameEn: 'Kan / The Abysmal' },
  { id: 30, nameZh: '离为火', nameEn: 'Li / The Clinging' },
  { id: 31, nameZh: '泽山咸', nameEn: 'Xian / Influence' },
  { id: 32, nameZh: '雷风恒', nameEn: 'Heng / Duration' },
  { id: 33, nameZh: '天山遁', nameEn: 'Dun / Retreat' },
  { id: 34, nameZh: '雷天大壮', nameEn: 'Da Zhuang / Great Power' },
  { id: 35, nameZh: '火地晋', nameEn: 'Jin / Progress' },
  { id: 36, nameZh: '地火明夷', nameEn: 'Ming Yi / Darkening of the Light' },
  { id: 37, nameZh: '风火家人', nameEn: 'Jia Ren / The Family' },
  { id: 38, nameZh: '火泽睽', nameEn: 'Kui / Opposition' },
  { id: 39, nameZh: '水山蹇', nameEn: 'Jian / Obstruction' },
  { id: 40, nameZh: '雷水解', nameEn: 'Jie / Release' },
  { id: 41, nameZh: '山泽损', nameEn: 'Sun / Decrease' },
  { id: 42, nameZh: '风雷益', nameEn: 'Yi / Increase' },
  { id: 43, nameZh: '泽天夬', nameEn: 'Guai / Breakthrough' },
  { id: 44, nameZh: '天风姤', nameEn: 'Gou / Coming to Meet' },
  { id: 45, nameZh: '泽地萃', nameEn: 'Cui / Gathering Together' },
  { id: 46, nameZh: '地风升', nameEn: 'Sheng / Pushing Upward' },
  { id: 47, nameZh: '泽水困', nameEn: 'Kun / Oppression' },
  { id: 48, nameZh: '水风井', nameEn: 'Jing / The Well' },
  { id: 49, nameZh: '泽火革', nameEn: 'Ge / Revolution' },
  { id: 50, nameZh: '火风鼎', nameEn: 'Ding / The Cauldron' },
  { id: 51, nameZh: '震为雷', nameEn: 'Zhen / The Arousing' },
  { id: 52, nameZh: '艮为山', nameEn: 'Gen / Keeping Still' },
  { id: 53, nameZh: '风山渐', nameEn: 'Jian / Development' },
  { id: 54, nameZh: '雷泽归妹', nameEn: 'Gui Mei / The Marrying Maiden' },
  { id: 55, nameZh: '雷火丰', nameEn: 'Feng / Abundance' },
  { id: 56, nameZh: '火山旅', nameEn: 'Lu / The Wanderer' },
  { id: 57, nameZh: '巽为风', nameEn: 'Xun / The Gentle' },
  { id: 58, nameZh: '兑为泽', nameEn: 'Dui / The Joyous' },
  { id: 59, nameZh: '风水涣', nameEn: 'Huan / Dispersion' },
  { id: 60, nameZh: '水泽节', nameEn: 'Jie / Limitation' },
  { id: 61, nameZh: '风泽中孚', nameEn: 'Zhong Fu / Inner Truth' },
  { id: 62, nameZh: '雷山小过', nameEn: 'Xiao Guo / Small Exceeding' },
  { id: 63, nameZh: '水火既济', nameEn: 'Ji Ji / After Completion' },
  { id: 64, nameZh: '火水未济', nameEn: 'Wei Ji / Before Completion' },
]);

/** Official 8 engine-verified test vectors (bottom-to-top, Line 1 -> Line 6). */
export const VERIFIED_TEST_VECTORS = Object.freeze([
  { values: [6, 8, 8, 8, 8, 8], primaryId: 2, changedId: 24, movingLines: [1] },
  { values: [7, 7, 7, 7, 7, 9], primaryId: 1, changedId: 43, movingLines: [6] },
  { values: [9, 9, 9, 9, 9, 9], primaryId: 1, changedId: 2, movingLines: [1, 2, 3, 4, 5, 6] },
  { values: [6, 6, 6, 6, 6, 6], primaryId: 2, changedId: 1, movingLines: [1, 2, 3, 4, 5, 6] },
  { values: [8, 8, 8, 8, 8, 8], primaryId: 2, changedId: 2, movingLines: [] },
  { values: [7, 7, 7, 7, 7, 7], primaryId: 1, changedId: 1, movingLines: [] },
  { values: [9, 8, 7, 8, 7, 6], primaryId: 63, changedId: 53, movingLines: [1, 6] },
  { values: [7, 6, 8, 9, 7, 8], primaryId: 17, changedId: 60, movingLines: [2, 4] },
]);

function hexagramFromPattern(pattern) {
  const bit = (index) => (pattern[index] ? 1 : 0);
  const lower = (bit(0) << 2) | (bit(1) << 1) | bit(2);
  const upper = (bit(3) << 2) | (bit(4) << 1) | bit(5);
  const id = KING_WEN_BY_BINARY[(upper << 3) | lower];
  const entry = HEXAGRAMS[id];
  return {
    id,
    symbol: String.fromCodePoint(0x4dbf + id),
    nameZh: entry.nameZh,
    nameEn: entry.nameEn,
    pattern: Object.freeze([...pattern]),
  };
}

/**
 * Deterministic calculation of primary hexagram, moving lines, and transformed hexagram.
 * Input must be an array of 6 integers (6 | 7 | 8 | 9), ordered bottom-to-top (Line 1 -> Line 6).
 *
 * Critical rule:
 * - 6 (old yin)  -> broken in primary, flips to SOLID yang in transformed.
 * - 7 (young yang) -> solid in primary, stays solid.
 * - 8 (young yin)  -> broken in primary, stays broken.
 * - 9 (old yang) -> solid in primary, flips to BROKEN yin in transformed.
 * (6 does NOT become 9, and 9 does NOT become 6.)
 */
export function calculateChangingLines(input) {
  if (!Array.isArray(input) || input.length !== 6) {
    return { ok: false, error: 'invalid-lines' };
  }
  const values = [];
  for (let index = 0; index < 6; index += 1) {
    const value = input[index];
    if (!Object.hasOwn(input, index) || (value !== 6 && value !== 7 && value !== 8 && value !== 9)) {
      return { ok: false, error: 'invalid-lines' };
    }
    values.push(value);
  }

  const primaryPattern = values.map((v) => v === 7 || v === 9);
  const changedPattern = values.map((v) => v === 6 || v === 7);
  const movingLines = values.flatMap((v, index) => (v === 6 || v === 9 ? [index + 1] : []));

  return {
    ok: true,
    values: Object.freeze(values),
    castLines: Object.freeze(values.map((v) => CAST_LINE[v])),
    primary: hexagramFromPattern(primaryPattern),
    changed: hexagramFromPattern(changedPattern),
    movingLines: Object.freeze(movingLines),
  };
}

/**
 * Zhu Xi (朱熹《易学启蒙》) traditional text-reading guidance for 0 to 6 changing lines.
 */
export function getReadingRule(movingLines, primaryId) {
  const count = movingLines.length;
  if (count === 0) {
    return {
      count: 0,
      en: 'Read the Primary Hexagram Judgement (no changing lines).',
      zh: '静卦无动爻：以本卦卦辞为主。',
    };
  }
  if (count === 1) {
    return {
      count: 1,
      en: `Read Line ${movingLines[0]} of the Primary Hexagram.`,
      zh: `一爻动：以本卦第 ${movingLines[0]} 爻爻辞为主。`,
    };
  }
  if (count === 2) {
    const upper = Math.max(...movingLines);
    return {
      count: 2,
      en: `Read both changing lines (${movingLines.join(', ')}) in the Primary Hexagram, prioritizing the upper Line ${upper}.`,
      zh: `二爻动（第 ${movingLines.join('、')} 爻）：合看两动爻爻辞，以上位第 ${upper} 爻为主。`,
    };
  }
  if (count === 3) {
    return {
      count: 3,
      en: 'Read both Primary and Transformed Hexagram Judgements (Primary as context, Transformed as direction).',
      zh: '三爻动：合看本卦卦辞（贞）与变卦卦辞（悔）。',
    };
  }
  if (count === 4 || count === 5) {
    const staticLines = [1, 2, 3, 4, 5, 6].filter((pos) => !movingLines.includes(pos));
    const focus = Math.min(...staticLines);
    return {
      count,
      en: count === 4
        ? `Read the two static lines (${staticLines.join(', ')}) in the Transformed Hexagram, prioritizing the lower Line ${focus}.`
        : `Read the single static Line ${focus} in the Transformed Hexagram.`,
      zh: count === 4
        ? `四爻动：看变卦二静爻（第 ${staticLines.join('、')} 爻），以下位第 ${focus} 爻为主。`
        : `五爻动：以变卦唯一静爻（第 ${focus} 爻）爻辞为主。`,
    };
  }
  if (primaryId === 1) {
    return {
      count: 6,
      en: 'All six lines change in Qian (#1): read Yong Jiu (用九).',
      zh: '乾卦六爻全动：读「用九」爻辞。',
    };
  }
  if (primaryId === 2) {
    return {
      count: 6,
      en: 'All six lines change in Kun (#2): read Yong Liu (用六).',
      zh: '坤卦六爻全动：读「用六」爻辞。',
    };
  }
  return {
    count: 6,
    en: 'All six lines change: read the Transformed Hexagram Judgement.',
    zh: '六爻全动：以变卦卦辞为主。',
  };
}

/**
 * Cryptographically secure three-coin toss using Web Crypto (`globalThis.crypto.getRandomValues`).
 * Heads = 3, Tails = 2 -> yields 6 (1/8), 7 (3/8), 8 (3/8), or 9 (1/8).
 */
export function tossThreeCoins() {
  const bytes = new Uint8Array(3);
  globalThis.crypto.getRandomValues(bytes);
  let total = 0;
  for (let i = 0; i < 3; i += 1) {
    total += bytes[i] % 2 === 1 ? 3 : 2;
  }
  return total;
}

/** Cast six bottom-to-top lines using Web Crypto and compute the full changing-lines result. */
export function castSixLines() {
  const values = Array.from({ length: 6 }, () => tossThreeCoins());
  return calculateChangingLines(values);
}

/** Render a hexagram pattern (bottom-to-top) as readable top-to-bottom Unicode lines. */
export function formatHexagramLines(pattern, movingLines = []) {
  const movingSet = new Set(movingLines);
  const rows = [];
  for (let i = 5; i >= 0; i -= 1) {
    const pos = i + 1;
    const isYang = Boolean(pattern[i]);
    const bar = isYang ? '━━━━━━━━━' : '━━━   ━━━';
    const mark = movingSet.has(pos) ? (isYang ? ' ○' : ' ×') : '  ';
    rows.push(`${pos}  ${bar}${mark}`);
  }
  return rows.join('\n');
}
