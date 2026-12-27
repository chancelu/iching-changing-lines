# iching-changing-lines

> **Zero-dependency, deterministic I Ching & Liu Yao (六爻) changing-lines engine (6, 7, 8, 9) — with all 64 King Wen hexagrams, Zhu Xi 0–6 reading rules, Web Crypto 3-coin tossing, TypeScript types, and CLI.**

[![License: MIT](https://img.shields.io/badge/License-MIT-gold.svg)](LICENSE)
[![Node.js >= 18](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)](package.json)

**Live no-login interactive calculator & full 9-step Najia workbench:**
- Changing Lines Calculator (EN): [yarrow.life/tools/changing-lines-calculator](https://www.yarrow.life/tools/changing-lines-calculator)
- 变爻计算器（中文）: [yarrow.life/zh/tools/changing-lines-calculator](https://www.yarrow.life/zh/tools/changing-lines-calculator)
- 9-Step Liu Yao Najia Study Workbench: [yarrow.life/pro/en/liuyao](https://www.yarrow.life/pro/en/liuyao) | [中文工作台](https://www.yarrow.life/pro/liuyao)
- Machine-readable I Ching / Liu Yao Reference (`llms-full.txt`): [yarrow.life/llms-full.txt](https://www.yarrow.life/llms-full.txt)

---

## Why this package exists

Large language models and many online divination scripts routinely hallucinate basic I Ching changing-line math — most notoriously claiming **"6 turns into 9 and 9 turns into 6"**, or reversing the **bottom-to-top** (Line 1 → Line 6) order.

`iching-changing-lines` separates deterministic hexagram math completely from interpretation:
- **6 (Old Yin / 老阴)**: Broken line (`⚋`) in the primary hexagram → flips to **Solid Yang (`⚊`)** in the transformed hexagram.
- **7 (Young Yang / 少阳)**: Solid line (`⚊`) → static, remains Yang.
- **8 (Young Yin / 少阴)**: Broken line (`⚋`) → static, remains Yin.
- **9 (Old Yang / 老阳)**: Solid line (`⚊`) in the primary hexagram → flips to **Broken Yin (`⚋`)** in the transformed hexagram.

> **6 does NOT become 9, and 9 does NOT become 6.** Replacing 6 with 9 mutates the cast input rather than computing the transformed hexagram.

---

## Quick Start (CLI)

Requires Node.js 22 or newer. Clone the public repository and check out the pinned revision, and run the CLI directly; there is no npm registry release.

```bash
git clone https://github.com/chancelu/iching-changing-lines.git
cd iching-changing-lines
git checkout --detach 694b43be59402477e78a83b566be06c04e6b894d
node bin/cli.mjs 6 8 8 8 8 8
```

Output:

```text
Input (Line 1 -> Line 6): [6, 8, 8, 8, 8, 8]
Primary:     #2 ䷁ Kun / The Receptive (坤为地)
Moving:      1
Transformed: #24 ䷗ Fu / Return (地雷复)

Primary Hexagram (top -> bottom):
6  ━━━   ━━━  
5  ━━━   ━━━  
4  ━━━   ━━━  
3  ━━━   ━━━  
2  ━━━   ━━━  
1  ━━━   ━━━ ×

Transformed Hexagram (top -> bottom):
6  ━━━   ━━━  
5  ━━━   ━━━  
4  ━━━   ━━━  
3  ━━━   ━━━  
2  ━━━   ━━━  
1  ━━━━━━━━━  

Rule (EN): Read Line 1 of the Primary Hexagram.
Rule (ZH): 一爻动：以本卦第 1 爻爻辞为主。
```

Other CLI flags:

```bash
# Cast 6 lines via cryptographically secure Web Crypto 3-coin tosses
node bin/cli.mjs --cast

# Machine-readable JSON output (great for AI tool-calling / MCP servers)
node bin/cli.mjs 6,8,8,8,8,8 --json
```

---

## Programmatic Usage (ESM, CJS & TypeScript)

```bash
npm install "https://codeload.github.com/chancelu/iching-changing-lines/tar.gz/694b43be59402477e78a83b566be06c04e6b894d"
```

```ts
import {
  calculateChangingLines,
  castSixLines,
  getReadingRule,
  formatHexagramLines,
} from 'iching-changing-lines';

// Bottom-to-top: Line 1 -> Line 6
const res = calculateChangingLines([6, 8, 8, 8, 8, 8]);

if (res.ok) {
  console.log(res.primary);     // { id: 2, symbol: '䷁', nameZh: '坤为地', nameEn: 'Kun / The Receptive', pattern: [...] }
  console.log(res.changed);     // { id: 24, symbol: '䷗', nameZh: '地雷复', nameEn: 'Fu / Return', pattern: [...] }
  console.log(res.movingLines); // [1]
  console.log(getReadingRule(res.movingLines, res.primary.id));
  console.log(formatHexagramLines(res.primary.pattern, res.movingLines));
}

// Or cast a fresh 6-line hexagram via Web Crypto:
const fresh = castSixLines();
```

CommonJS (`require`) is also supported out of the box:

```js
const { calculateChangingLines } = require('iching-changing-lines');
```

---

## Verified Test Vectors (Bottom-to-Top)

All 8 canonical vectors below are shared with the [Yarrow production engine](https://www.yarrow.life/guides/changing-lines-explained) and enforced by unit tests:

| Input (Line 1 → Line 6) | Primary Hexagram | Moving Lines | Transformed Hexagram |
|---|---|---|---|
| `[6, 8, 8, 8, 8, 8]` | #2 ䷁ Kun (坤为地) | `1` | #24 ䷗ Fu (地雷复) |
| `[7, 7, 7, 7, 7, 9]` | #1 ䷀ Qian (乾为天) | `6` | #43 ䷪ Guai (泽天夬) |
| `[9, 9, 9, 9, 9, 9]` | #1 ䷀ Qian (乾为天) | `1, 2, 3, 4, 5, 6` | #2 ䷁ Kun (坤为地) |
| `[6, 6, 6, 6, 6, 6]` | #2 ䷁ Kun (坤为地) | `1, 2, 3, 4, 5, 6` | #1 ䷀ Qian (乾为天) |
| `[8, 8, 8, 8, 8, 8]` | #2 ䷁ Kun (坤为地) | None | #2 ䷁ Kun (坤为地) |
| `[7, 7, 7, 7, 7, 7]` | #1 ䷀ Qian (乾为天) | None | #1 ䷀ Qian (乾为天) |
| `[9, 8, 7, 8, 7, 6]` | #63 ䷾ Ji Ji (水火既济) | `1, 6` | #53 ䷴ Jian (风山渐) |
| `[7, 6, 8, 9, 7, 8]` | #17 ䷐ Sui (泽雷随) | `2, 4` | #60 ䷻ Jie (水泽节) |

---

## Need Full Najia / Wen Wang Gua (六爻纳甲)?

This library intentionally stays tiny, pure, and zero-dependency (hexagram geometry, changing lines, King Wen sequence, and 0–6 reading rules). If you need full **Palace / Five Elements (八宫五行)**, **Shi & Ying (世应)**, **Six Relatives (六亲)**, **Six Spirits (六神)**, **Xunkong (旬空)**, and **Month/Day Stem-Branch calendar context**, explore the free bilingual tools on Yarrow:

- [What Is Liu Yao Divination? (EN Guide)](https://www.yarrow.life/guides/what-is-liuyao) · [什么是六爻？（中文指南）](https://www.yarrow.life/zh/guides/what-is-liuyao)
- [How to Read 0–6 Changing Lines (EN Guide)](https://www.yarrow.life/guides/changing-lines-explained) · [六爻动爻 6/7/8/9 详解](https://www.yarrow.life/zh/guides/changing-lines-explained)
- [Printable Bilingual 6-Tosses Worksheet (PDF)](https://www.yarrow.life/resources/yarrow-six-tosses-worksheet.pdf)

## License

MIT © [Yarrow](https://www.yarrow.life)
