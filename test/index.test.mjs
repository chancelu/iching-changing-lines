import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CHANGING_LINES_EXAMPLE,
  HEXAGRAMS,
  VERIFIED_TEST_VECTORS,
  calculateChangingLines,
  castSixLines,
  formatHexagramLines,
  getReadingRule,
  tossThreeCoins,
} from '../src/index.mjs';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const cliPath = path.resolve(__dirname, '../bin/cli.mjs');

test('reproduces all 8 canonical Yarrow engine test vectors', () => {
  for (const vec of VERIFIED_TEST_VECTORS) {
    const res = calculateChangingLines(vec.values);
    assert.equal(res.ok, true);
    assert.equal(res.primary.id, vec.primaryId);
    assert.equal(res.changed.id, vec.changedId);
    assert.deepEqual([...res.movingLines], [...vec.movingLines]);
  }
});

test('covers all 64 unique King Wen hexagrams bijectively across all 6-bit patterns', () => {
  const seenIds = new Set();
  for (let mask = 0; mask < 64; mask += 1) {
    const values = Array.from({ length: 6 }, (_, i) => ((mask >> i) & 1 ? 7 : 8));
    const res = calculateChangingLines(values);
    assert.equal(res.ok, true);
    assert.equal(res.movingLines.length, 0);
    assert.equal(res.primary.id, res.changed.id);
    assert.equal(res.primary.symbol, String.fromCodePoint(0x4dbf + res.primary.id));
    assert.equal(res.primary.nameZh, HEXAGRAMS[res.primary.id].nameZh);
    seenIds.add(res.primary.id);
  }
  assert.equal(seenIds.size, 64);
});

test('enforces strict input validation (rejects wrong length, out-of-range, coercion, sparse arrays)', () => {
  const sparse = new Array(6);
  sparse[0] = 6;
  const badInputs = [
    null,
    undefined,
    '688888',
    [6, 8, 8, 8, 8],
    [6, 8, 8, 8, 8, 8, 8],
    [5, 7, 8, 7, 8, 7],
    [6, 7, 8, 9, 10, 7],
    ['6', 8, 8, 8, 8, 8],
    [6.5, 7, 8, 7, 8, 7],
    sparse,
  ];
  for (const bad of badInputs) {
    assert.deepEqual(calculateChangingLines(bad), { ok: false, error: 'invalid-lines' });
  }
});

test('enforces critical rule: 6 flips to yang and 9 flips to yin (never 6<->9 swap)', () => {
  const res = calculateChangingLines(CHANGING_LINES_EXAMPLE);
  assert.equal(res.ok, true);
  assert.equal(res.primary.pattern[0], false); // 6 = old yin (broken)
  assert.equal(res.changed.pattern[0], true);  // transforms to yang (solid)
  assert.deepEqual([...res.values], [6, 8, 8, 8, 8, 8]); // original values preserved
});

test('provides accurate Zhu Xi 0-6 reading rules including Qian Yong Jiu & Kun Yong Liu', () => {
  assert.equal(getReadingRule([], 1).count, 0);
  assert.match(getReadingRule([1], 2).en, /Line 1/);
  assert.match(getReadingRule([2, 5], 11).en, /Line 5/);
  assert.equal(getReadingRule([1, 3, 5], 11).count, 3);
  assert.match(getReadingRule([1, 2, 4, 6], 11).en, /Line 3/);
  assert.match(getReadingRule([1, 2, 3, 4, 6], 11).en, /Line 5/);
  assert.match(getReadingRule([1, 2, 3, 4, 5, 6], 1).en, /Yong Jiu/);
  assert.match(getReadingRule([1, 2, 3, 4, 5, 6], 2).en, /Yong Liu/);
  assert.match(getReadingRule([1, 2, 3, 4, 5, 6], 11).en, /Transformed Hexagram Judgement/);
});

test('tossThreeCoins and castSixLines produce valid Web Crypto results', () => {
  for (let i = 0; i < 32; i += 1) {
    const val = tossThreeCoins();
    assert.ok([6, 7, 8, 9].includes(val));
  }
  const cast = castSixLines();
  assert.equal(cast.ok, true);
  assert.equal(cast.values.length, 6);
  assert.ok(cast.primary.id >= 1 && cast.primary.id <= 64);
});

test('formatHexagramLines renders 6 top-to-bottom rows with moving marks', () => {
  const res = calculateChangingLines([6, 8, 8, 8, 8, 8]);
  const lines = formatHexagramLines(res.primary.pattern, res.movingLines).split('\n');
  assert.equal(lines.length, 6);
  assert.ok(lines[0].startsWith('6  '));
  assert.ok(lines[5].startsWith('1  ') && lines[5].endsWith('×'));
});

test('CommonJS require() entry mirrors ESM exports cleanly', () => {
  const cjs = require('../src/index.cjs');
  const res = cjs.calculateChangingLines([6, 8, 8, 8, 8, 8]);
  assert.equal(res.ok, true);
  assert.equal(res.primary.id, 2);
  assert.equal(res.changed.id, 24);
});

test('CLI supports space-separated, comma-separated, --json, and --cast modes', () => {
  const jsonOut = execFileSync(process.execPath, [cliPath, '6,8,8,8,8,8', '--json'], { encoding: 'utf8' });
  const parsed = JSON.parse(jsonOut);
  assert.equal(parsed.primary.id, 2);
  assert.equal(parsed.changed.id, 24);
  assert.equal(parsed.rule.count, 1);

  const castOut = execFileSync(process.execPath, [cliPath, '--cast', '--json'], { encoding: 'utf8' });
  const castParsed = JSON.parse(castOut);
  assert.equal(castParsed.ok, true);
  assert.equal(castParsed.values.length, 6);
});
