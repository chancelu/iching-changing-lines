#!/usr/bin/env node
import {
  calculateChangingLines,
  castSixLines,
  formatHexagramLines,
  getReadingRule,
} from '../src/index.mjs';

const args = process.argv.slice(2);
const wantJson = args.includes('--json');
const wantCast = args.includes('--cast');
const wantHelp = args.includes('--help') || args.includes('-h');
const rawValues = args.filter((a) => !a.startsWith('-'));

function printHelp() {
  process.stdout.write(`iching-changing-lines — Deterministic I Ching & Liu Yao changing-lines calculator

Usage:
  npx iching-changing-lines <l1> <l2> <l3> <l4> <l5> <l6>   Calculate from 6 bottom-to-top values (6, 7, 8, 9)
  npx iching-changing-lines 6,8,8,8,8,8                     Comma-separated input also supported
  npx iching-changing-lines --cast                          Toss 3 coins 6 times via Web Crypto
  npx iching-changing-lines 6 8 8 8 8 8 --json              Machine-readable JSON output

Rule reminder:
  6 = Old Yin (changes to Yang)   |  7 = Young Yang (static)
  8 = Young Yin (static)          |  9 = Old Yang (changes to Yin)
  (6 does NOT become 9; 9 does NOT become 6.)

Interactive calculator & 9-step Najia workbench:
  https://www.yarrow.life/tools/changing-lines-calculator
`);
}

if (wantHelp || (!wantCast && rawValues.length === 0)) {
  printHelp();
  process.exit(0);
}

let result;
if (wantCast) {
  result = castSixLines();
} else {
  const tokens = rawValues.length === 1 && rawValues[0].includes(',')
    ? rawValues[0].split(',')
    : rawValues;
  const nums = tokens.map((token) => Number(token.trim()));
  result = calculateChangingLines(nums);
}

if (!result.ok) {
  process.stderr.write('Error: Provide exactly 6 values from {6, 7, 8, 9}, ordered bottom-to-top (Line 1 -> Line 6).\n');
  process.exit(1);
}

const rule = getReadingRule(result.movingLines, result.primary.id);

if (wantJson) {
  process.stdout.write(`${JSON.stringify({ ...result, rule }, null, 2)}\n`);
  process.exit(0);
}

const movingDisplay = result.movingLines.length ? result.movingLines.join(', ') : 'None (static)';
process.stdout.write(`
Input (Line 1 -> Line 6): [${result.values.join(', ')}]
Primary:     #${result.primary.id} ${result.primary.symbol} ${result.primary.nameEn} (${result.primary.nameZh})
Moving:      ${movingDisplay}
Transformed: #${result.changed.id} ${result.changed.symbol} ${result.changed.nameEn} (${result.changed.nameZh})

Primary Hexagram (top -> bottom):
${formatHexagramLines(result.primary.pattern, result.movingLines)}

Transformed Hexagram (top -> bottom):
${formatHexagramLines(result.changed.pattern)}

Rule (EN): ${rule.en}
Rule (ZH): ${rule.zh}

Full Najia chart & interactive verifier: https://www.yarrow.life/tools/changing-lines-calculator
`);
