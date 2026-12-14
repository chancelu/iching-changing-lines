export type ChangingLineValue = 6 | 7 | 8 | 9;
export type CastLineType = 'old_yin' | 'young_yang' | 'young_yin' | 'old_yang';

export interface HexagramEntry {
  readonly id: number;
  readonly nameZh: string;
  readonly nameEn: string;
}

export interface ChangingLinesHexagram extends HexagramEntry {
  /** Unicode hexagram character (U+4DC0..U+4DFF). */
  readonly symbol: string;
  /** Six booleans ordered bottom-to-top (Line 1 -> Line 6), where true = yang. */
  readonly pattern: readonly boolean[];
}

export interface ChangingLinesResult {
  readonly ok: true;
  /** Six coin totals (6 | 7 | 8 | 9), ordered bottom-to-top. */
  readonly values: readonly ChangingLineValue[];
  readonly castLines: readonly CastLineType[];
  readonly primary: ChangingLinesHexagram;
  readonly changed: ChangingLinesHexagram;
  /** One-based moving line positions (bottom = 1, top = 6). */
  readonly movingLines: readonly number[];
}

export interface ChangingLinesError {
  readonly ok: false;
  readonly error: 'invalid-lines';
}

export type ChangingLinesCalculation = ChangingLinesResult | ChangingLinesError;

export interface ReadingRule {
  readonly count: number;
  readonly en: string;
  readonly zh: string;
}

export interface VerifiedTestVector {
  readonly values: readonly ChangingLineValue[];
  readonly primaryId: number;
  readonly changedId: number;
  readonly movingLines: readonly number[];
}

export declare const CHANGING_LINES_EXAMPLE: readonly [6, 8, 8, 8, 8, 8];
export declare const HEXAGRAMS: readonly [null, ...HexagramEntry[]];
export declare const VERIFIED_TEST_VECTORS: readonly VerifiedTestVector[];

export declare function calculateChangingLines(input: unknown): ChangingLinesCalculation;
export declare function getReadingRule(movingLines: readonly number[], primaryId: number): ReadingRule;
export declare function tossThreeCoins(): ChangingLineValue;
export declare function castSixLines(): ChangingLinesResult;
export declare function formatHexagramLines(pattern: readonly boolean[], movingLines?: readonly number[]): string;
