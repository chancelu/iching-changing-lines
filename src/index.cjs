'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Keep CommonJS 100% single-sourced from src/index.mjs with zero runtime dependencies.
const esmSource = fs.readFileSync(path.join(__dirname, 'index.mjs'), 'utf8');
const cjsSource = `${esmSource
  .replace(/export const /g, 'const ')
  .replace(/export function /g, 'function ')}\nmodule.exports = { CHANGING_LINES_EXAMPLE, HEXAGRAMS, VERIFIED_TEST_VECTORS, calculateChangingLines, getReadingRule, tossThreeCoins, castSixLines, formatHexagramLines };`;

const sandbox = { module: { exports: {} }, exports: {}, globalThis };
vm.runInNewContext(cjsSource, sandbox, { filename: 'src/index.cjs' });
module.exports = sandbox.module.exports;
