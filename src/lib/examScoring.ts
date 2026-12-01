export type IeltsModule = "listening" | "academic-reading" | "gt-reading";
export type ToeflAdaptiveTier = "lower" | "upper";
export type ToeflItpSection = "listening" | "swe" | "reading";

export interface Toefl2026DualScore {
  band1to6: number;
  legacyScore120: number;
  cefr: string;
  description: string;
}

export interface ToeflItpTotalResult {
  total: number;
  cefr: string;
  lpdpTier: string;
}

export interface IeltsGapFillGradeResult {
  isCorrect: boolean;
  wordCountExceeded: boolean;
  wordCount: number;
}

const IELTS_ANCHOR_TABLES: Record<IeltsModule, ReadonlyArray<readonly [number, number]>> = {
  listening: [
    [39, 9.0],
    [37, 8.5],
    [35, 8.0],
    [32, 7.5],
    [30, 7.0],
    [26, 6.5],
    [23, 6.0],
    [18, 5.5],
    [16, 5.0],
    [13, 4.5],
    [10, 4.0],
    [8, 3.5],
    [6, 3.0],
    [4, 2.5],
    [3, 2.0],
    [2, 1.5],
    [1, 1.0],
  ],
  "academic-reading": [
    [39, 9.0],
    [37, 8.5],
    [35, 8.0],
    [33, 7.5],
    [30, 7.0],
    [27, 6.5],
    [23, 6.0],
    [19, 5.5],
    [15, 5.0],
    [13, 4.5],
    [10, 4.0],
    [8, 3.5],
    [6, 3.0],
    [4, 2.5],
    [3, 2.0],
    [2, 1.5],
    [1, 1.0],
  ],
  "gt-reading": [
    [40, 9.0],
    [39, 8.5],
    [37, 8.0],
    [36, 7.5],
    [34, 7.0],
    [32, 6.5],
    [30, 6.0],
    [27, 5.5],
    [23, 5.0],
    [19, 4.5],
    [15, 4.0],
    [12, 3.5],
    [9, 3.0],
    [6, 2.5],
    [3, 2.0],
    [2, 1.5],
    [1, 1.0],
  ],
};

/**
 * Converts a raw IELTS score (0..total) to the official 0.0-9.0 Band scale using
 * official 0-40 anchor tables with exact proportional scaling for any total > 0.
 */
export function convertIeltsRawToBand(
  correct: number,
  total: number,
  module: IeltsModule = "listening",
): number {
  if (!Number.isFinite(correct) || !Number.isFinite(total) || total <= 0 || correct <= 0) {
    return 0;
  }
  const safeCorrect = Math.min(total, correct);
  if (safeCorrect >= total) {
    return 9.0;
  }

  const scaled40 =
    total === 40
      ? Math.round(safeCorrect)
      : Math.max(1, Math.min(40, Math.round((safeCorrect / total) * 40)));

  const table = IELTS_ANCHOR_TABLES[module] ?? IELTS_ANCHOR_TABLES.listening;
  for (const [minRaw, band] of table) {
    if (scaled40 >= minRaw) {
      return band;
    }
  }
  return 0;
}

/**
 * Official IELTS overall band rounding: averages component bands and rounds
 * .25 up to .5 and .75 up to the next whole band.
 */
export function calculateOfficialIeltsOverall(bands: number[]): number {
  const valid = bands.filter((b) => Number.isFinite(b));
  if (valid.length === 0) return 0;
  const avg = Math.max(0, Math.min(9.0, valid.reduce((sum, b) => sum + b, 0) / valid.length));
  return Math.floor(avg * 2 + 0.5 + 1e-9) / 2;
}

interface ToeflConcordanceRow {
  min120: number;
  band1to6: number;
  cefr: string;
  description: string;
}

const TOEFL_2026_CONCORDANCE: ReadonlyArray<ToeflConcordanceRow> = [
  {
    min120: 114,
    band1to6: 6.0,
    cefr: "C2",
    description: "Band 6.0 (Proficient, Transisi 114-120) · Siap program doktoral & riset internasional.",
  },
  {
    min120: 107,
    band1to6: 5.5,
    cefr: "C1",
    description: "Band 5.5 (Advanced High, Transisi 107-113) · Sangat kompetitif untuk pascasarjana top.",
  },
  {
    min120: 95,
    band1to6: 5.0,
    cefr: "C1",
    description: "Band 5.0 (Advanced, Transisi 95-106) · Memenuhi standar pascasarjana & beasiswa global.",
  },
  {
    min120: 86,
    band1to6: 4.5,
    cefr: "B2",
    description: "Band 4.5 (Upper-Intermediate High, Transisi 86-94) · Kuat untuk studi internasional.",
  },
  {
    min120: 72,
    band1to6: 4.0,
    cefr: "B2",
    description: "Band 4.0 (Upper-Intermediate, Transisi 72-85) · Kompeten untuk studi sarjana internasional.",
  },
  {
    min120: 58,
    band1to6: 3.5,
    cefr: "B1",
    description: "Band 3.5 (Intermediate High, Transisi 58-71) · Perkuat inferensi akademik & sintaks kompleks.",
  },
  {
    min120: 44,
    band1to6: 3.0,
    cefr: "B1",
    description: "Band 3.0 (Intermediate, Transisi 44-57) · Perkuat kecepatan baca, kolokasi & ide pokok.",
  },
  {
    min120: 34,
    band1to6: 2.5,
    cefr: "A2",
    description: "Band 2.5 (Elementary High, Transisi 34-43) · Bangun kosakata inti dan struktur kalimat.",
  },
  {
    min120: 24,
    band1to6: 2.0,
    cefr: "A2",
    description: "Band 2.0 (Elementary, Transisi 24-33) · Perkuat tata bahasa dasar dan pemahaman bacaan pendek.",
  },
  {
    min120: 12,
    band1to6: 1.5,
    cefr: "A1",
    description: "Band 1.5 (Beginner High, Transisi 12-23) · Fokus kosakata frekuensi tinggi & kalimat sederhana.",
  },
  {
    min120: 0,
    band1to6: 1.0,
    cefr: "A1",
    description: "Band 1.0 (Beginner, Transisi 0-11) · Mulai dari fondasi dasar kosakata & struktur kalimat.",
  },
];

/**
 * Official ETS 2026 TOEFL iBT dual-score converter (1.0-6.0 scale + 0-120 transition concordance).
 * Caps the lower multistage adaptive branch cleanly at Band 4.0 (legacy 85).
 */
export function convertToefl2026ToDualScore(
  correct: number,
  total: number,
  adaptiveTier?: ToeflAdaptiveTier,
): Toefl2026DualScore {
  const ratio = total > 0 ? Math.max(0, Math.min(1, correct / total)) : 0;
  const rawLegacy = Math.round(ratio * 120);
  const cappedByLower = adaptiveTier === "lower" && rawLegacy > 85;
  const legacyScore120 = adaptiveTier === "lower" ? Math.min(85, rawLegacy) : rawLegacy;

  const row =
    TOEFL_2026_CONCORDANCE.find((entry) => legacyScore120 >= entry.min120) ??
    TOEFL_2026_CONCORDANCE[TOEFL_2026_CONCORDANCE.length - 1];

  return {
    band1to6: row.band1to6,
    legacyScore120,
    cefr: row.cefr,
    description: cappedByLower
      ? `${row.description} (Rute adaptif Lower Module 2 dibatasi pada maks Band 4.0.)`
      : row.description,
  };
}

/**
 * Official ETS TOEFL ITP Level 1 section scaled score:
 * Listening & SWE: 31..68, Reading: 31..67.
 */
export function convertToeflItpSection(
  correct: number,
  total: number,
  section: ToeflItpSection,
): number {
  const maxScaled = section === "reading" ? 67 : 68;
  const ratio = total > 0 ? Math.max(0, Math.min(1, correct / total)) : 0;
  return Math.round(31 + ratio * (maxScaled - 31));
}

/**
 * Official ETS TOEFL ITP Level 1 total score (310..677), CEFR cutoffs, and Indonesian LPDP/CPNS tier.
 */
export function calculateToeflItpTotal(
  listening: number,
  swe: number,
  reading: number,
): ToeflItpTotalResult {
  const l = Math.max(31, Math.min(68, listening));
  const s = Math.max(31, Math.min(68, swe));
  const r = Math.max(31, Math.min(68, reading));
  const total = Math.max(310, Math.min(677, Math.round(((l + s + r) * 10) / 3)));

  const cefr =
    total >= 627 ? "C1" : total >= 543 ? "B2" : total >= 460 ? "B1" : total >= 337 ? "A2" : "A1";

  const lpdpTier =
    total >= 550
      ? "S3/Beasiswa"
      : total >= 530
        ? "LPDP S3 DN"
        : total >= 500
          ? "LPDP S2 DN / Wisuda"
          : total >= 450
            ? "CPNS/BUMN"
            : "Fondasi";

  return { total, cefr, lpdpTier };
}

/**
 * Official ETS TOEFL ITP Structure & Written Expression (SWE) CEFR mapping.
 */
export function getToeflSweCefr(scaled: number): string {
  if (scaled >= 64) return "C1";
  if (scaled >= 53) return "B2";
  if (scaled >= 43) return "B1";
  if (scaled >= 32) return "A2";
  return "A1";
}

/**
 * Official IELTS Band to CEFR band mapping (6.0=B2, 7.0=C1, 8.5=C2).
 */
export function getIeltsBandCefr(band: number): string {
  if (band >= 8.5) return "C2";
  if (band >= 7.0) return "C1";
  if (band >= 5.5) return "B2";
  if (band >= 4.0) return "B1";
  if (band >= 3.5) return "A2";
  return "A1";
}

const CEFR_TO_IELTS: Record<string, string> = {
  A1: "2.5-3.0",
  A2: "3.5",
  B1: "4.0-5.0",
  B2: "5.5-6.5",
  C1: "7.0-8.0",
  C2: "8.5-9.0",
};

const CEFR_TO_TOEFL_2026: Record<string, string> = {
  A1: "1.0-1.5 (0-23)",
  A2: "2.0-2.5 (24-43)",
  B1: "3.0-3.5 (44-71)",
  B2: "4.0-4.5 (72-94)",
  C1: "5.0-5.5 (95-113)",
  C2: "6.0 (114-120)",
};

export function mapCefrToOfficialIelts(cefr: string): string {
  const key = (cefr || "").trim().toUpperCase().replace(/\+$/, "");
  return CEFR_TO_IELTS[key] ?? "4.0-5.0";
}

export function mapCefrToToefl2026(cefr: string): string {
  const key = (cefr || "").trim().toUpperCase().replace(/\+$/, "");
  return CEFR_TO_TOEFL_2026[key] ?? "3.0-3.5 (44-71)";
}

export const UK_US_SPELLING_PAIRS: ReadonlyArray<readonly [string, string]> = [
  ["colour", "color"],
  ["colours", "colors"],
  ["analyse", "analyze"],
  ["analysed", "analyzed"],
  ["analysing", "analyzing"],
  ["centre", "center"],
  ["centres", "centers"],
  ["programme", "program"],
  ["programmes", "programs"],
  ["organisation", "organization"],
  ["organisations", "organizations"],
  ["travelling", "traveling"],
  ["behaviour", "behavior"],
  ["behaviours", "behaviors"],
  ["labour", "labor"],
  ["metre", "meter"],
  ["metres", "meters"],
  ["defence", "defense"],
  ["favour", "favor"],
  ["honour", "honor"],
  ["neighbourhood", "neighborhood"],
  ["urbanisation", "urbanization"],
  ["globalisation", "globalization"],
  ["prioritise", "prioritize"],
  ["optimise", "optimize"],
  ["realise", "realize"],
  ["recognise", "recognize"],
];

const UK_TO_US_MAP = new Map<string, string>(UK_US_SPELLING_PAIRS);

function tokenizeGapFill(raw: string): string[] {
  const cleaned = (raw || "")
    .trim()
    .toLowerCase()
    .replace(/[\u2018\u2019`]/g, "'")
    .replace(/[.,!?;:"()[\]{}]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleaned) return [];
  return cleaned
    .split(" ")
    .map((tok) => tok.replace(/^['-]+|['-]+$/g, ""))
    .filter(Boolean);
}

function canonicalizeGapFill(raw: string): string {
  const tokens = tokenizeGapFill(raw);
  return tokens.map((tok) => UK_TO_US_MAP.get(tok) ?? tok).join(" ");
}

/**
 * Grades an IELTS Gap-Fill / Completion response with official word-limit enforcement
 * (hyphenated tokens count as 1 word), punctuation/whitespace normalization, and
 * UK/US spelling equivalence.
 */
export function gradeIeltsGapFill(
  userInput: string,
  acceptedAnswers: string[],
  maxWords?: number,
): IeltsGapFillGradeResult {
  const tokens = tokenizeGapFill(userInput);
  const wordCount = tokens.length;
  const wordCountExceeded = typeof maxWords === "number" && maxWords > 0 && wordCount > maxWords;

  if (wordCount === 0 || wordCountExceeded || acceptedAnswers.length === 0) {
    return { isCorrect: false, wordCountExceeded, wordCount };
  }

  const normalizedUser = tokens.map((tok) => UK_TO_US_MAP.get(tok) ?? tok).join(" ");
  const isCorrect = acceptedAnswers.some((ans) => canonicalizeGapFill(ans) === normalizedUser);

  return { isCorrect, wordCountExceeded: false, wordCount };
}
