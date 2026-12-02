import {
  calculateOfficialIeltsOverall as calculateOfficialIeltsOverallFromBands,
  mapCefrToOfficialIelts,
  mapCefrToToefl2026,
} from "./examScoring";

export type CefrBand = "A1" | "A2" | "B1" | "B2" | "C1";

export const CEFR_ORDER: CefrBand[] = ["A1", "A2", "B1", "B2", "C1"];

export interface AdaptiveQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  category: string;
  cefrBand: CefrBand;
}

export interface AdaptiveAnswerRecord {
  question: AdaptiveQuestion;
  userAnswer: string;
  isCorrect: boolean;
  difficultyIndex: number; // 0..4
}

export interface AdaptivePlacementResult {
  cefrLevel: CefrBand;
  scorePct: number;
  correctCount: number;
  totalQuestions: number;
  estimatedIeltsBand: string;
  estimatedToeflRange: string;
  weakCategories: string[];
  summaryId: string;
}

/**
 * Steps difficulty index (0=A1 .. 4=C1) up on correct answer, down on wrong answer.
 */
export function nextAdaptiveDifficultyIndex(
  currentIndex: number,
  wasCorrect: boolean,
): number {
  const clamped = Math.max(0, Math.min(CEFR_ORDER.length - 1, currentIndex));
  if (wasCorrect) return Math.min(CEFR_ORDER.length - 1, clamped + 1);
  return Math.max(0, clamped - 1);
}

/**
 * Picks next unseen question closest to targetDifficultyIndex (0..4).
 */
export function pickNextAdaptiveQuestion(
  pool: AdaptiveQuestion[],
  usedIds: Set<string>,
  targetDifficultyIndex: number,
  rng: () => number = Math.random,
): AdaptiveQuestion | null {
  const remaining = pool.filter((q) => !usedIds.has(q.id));
  if (remaining.length === 0) return null;

  for (let delta = 0; delta < CEFR_ORDER.length; delta += 1) {
    const candidates = remaining.filter((q) => {
      const idx = CEFR_ORDER.indexOf(q.cefrBand);
      return Math.abs(idx - targetDifficultyIndex) === delta;
    });
    if (candidates.length > 0) {
      return candidates[Math.floor(rng() * candidates.length)];
    }
  }
  return remaining[0];
}

const SUMMARY_BY_BAND: Record<CefrBand, string> = {
  A1: "Fokus bangun fondasi alfabet fonetik, urutan kata benda-sifat, dan tenses dasar melalui Jalur Fondasi 30 Hari.",
  A2: "Dasar kalimat sudah terbentuk; perkuat 16 tenses, modal auxiliaries, dan kosakata Oxford 3000 A2-B1.",
  B1: "Kamu siap melompat ke struktur akademis: fokus pada klausa kompleks, passive voice, dan kolokasi esai.",
  B2: "Kompetensi kuat untuk IELTS/TOEFL! Tajamkan hedging akademis, nominalisasi, dan ketepatan bacaan TFNG.",
  C1: "Penguasaan mahir! Pertahankan ketajaman pada subjunctive, inversi formal, nuansa diksi C1, dan simulasi berwaktu.",
};

/**
 * Computes calibrated CEFR placement from adaptive trajectory + weighted accuracy
 * using official IELTS and ETS 2026 TOEFL concordance mappings.
 */
export function evaluateAdaptivePlacement(
  records: readonly AdaptiveAnswerRecord[],
): AdaptivePlacementResult {
  const total = Math.max(1, records.length);
  const correctCount = records.filter((r) => r.isCorrect).length;
  const scorePct = Math.round((correctCount / total) * 100);

  let weightedSum = 0;
  let weightTotal = 0;
  const wrongByCategory = new Map<string, number>();

  records.forEach((rec, i) => {
    const recencyWeight = i >= Math.floor(total / 2) ? 1.4 : 1.0;
    const achievedLevel = rec.isCorrect
      ? rec.difficultyIndex + 0.65
      : Math.max(0, rec.difficultyIndex - 0.55);
    weightedSum += achievedLevel * recencyWeight;
    weightTotal += recencyWeight;

    if (!rec.isCorrect) {
      wrongByCategory.set(
        rec.question.category,
        (wrongByCategory.get(rec.question.category) || 0) + 1,
      );
    }
  });

  const avgLevel = weightTotal > 0 ? weightedSum / weightTotal : 2;
  let cefrIndex = Math.max(0, Math.min(4, Math.round(avgLevel)));
  if (scorePct >= 93 && cefrIndex < 4) cefrIndex = 4;
  if (scorePct <= 20 && cefrIndex > 0) cefrIndex = 0;

  const cefrLevel = CEFR_ORDER[cefrIndex];
  const weakCategories = Array.from(wrongByCategory.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([cat]) => cat);

  return {
    cefrLevel,
    scorePct,
    correctCount,
    totalQuestions: records.length,
    estimatedIeltsBand: `Band ${mapCefrToOfficialIelts(cefrLevel)}`,
    estimatedToeflRange: `TOEFL 2026 Band ${mapCefrToToefl2026(cefrLevel)}`,
    weakCategories,
    summaryId: SUMMARY_BY_BAND[cefrLevel],
  };
}

/**
 * Official IELTS overall band calculation (backward-compatible 4-arg wrapper
 * for Upword-app callers, delegating to examScoring.ts).
 */
export function calculateOfficialIeltsOverall(
  listening: number,
  reading: number,
  writing: number,
  speaking: number,
): number {
  return calculateOfficialIeltsOverallFromBands([listening, reading, writing, speaking]);
}

/**
 * Weighted rubric score calculator with official 0.5-increment rounding for IELTS.
 */
export function calculateWeightedRubricScore(
  criteria: Array<{ id: string; weightPercent?: number }>,
  scores: Record<string, number>,
  roundToHalf = true,
): number {
  const rated = criteria.filter((c) => typeof scores[c.id] === "number");
  if (rated.length === 0) return 0;

  let weightedSum = 0;
  let totalWeight = 0;
  for (const c of rated) {
    const w = c.weightPercent && c.weightPercent > 0 ? c.weightPercent : 100 / criteria.length;
    weightedSum += (scores[c.id] || 0) * w;
    totalWeight += w;
  }

  const raw = totalWeight > 0 ? weightedSum / totalWeight : 0;
  if (roundToHalf) {
    return Math.round(raw * 2) / 2;
  }
  return Math.round(raw * 10) / 10;
}

export type DiagnosticSkillDimension = "grammar" | "vocabulary" | "reading" | "listening";

export type DiagnosticGoalTrack =
  | "ielts-academic"
  | "ielts-gt"
  | "toefl-ibt-2026"
  | "toefl-itp";

export type ExamGoalTrack = DiagnosticGoalTrack;

export interface MultiSkillItemRecord {
  dimension: DiagnosticSkillDimension;
  isCorrect: boolean;
  cefrBand?: CefrBand;
}

export interface SkillDimensionResult {
  dimension: DiagnosticSkillDimension;
  label: string;
  correctCount: number;
  totalCount: number;
  scorePct: number;
  estimatedCefr: CefrBand;
  skipped: boolean;
}

export interface MultiSkillPlacementResult {
  overallCefr: CefrBand;
  overallScorePct: number;
  estimatedIeltsBand: string;
  estimatedToefl2026: string;
  estimatedToeflItp: string;
  dimensions: SkillDimensionResult[];
  weakestDimension: DiagnosticSkillDimension;
  recommendedPhaseCefr: CefrBand;
  recommendedTrackSlug: string;
  disclaimer: string;
}

const DIMENSION_ORDER: readonly DiagnosticSkillDimension[] = [
  "grammar",
  "vocabulary",
  "reading",
  "listening",
];

const DIMENSION_LABELS: Record<DiagnosticSkillDimension, string> = {
  grammar: "Tata Bahasa & Struktur",
  vocabulary: "Kosakata (Vocabulary)",
  reading: "Membaca (Mini-Reading)",
  listening: "Menyimak (Mini-Listening)",
};

const DIMENSION_WEIGHTS: Record<DiagnosticSkillDimension, number> = {
  grammar: 35,
  vocabulary: 25,
  reading: 20,
  listening: 20,
};

/** Official ETS TOEFL ITP Level 1 CEFR cutoffs (310-677), aligned with calculateToeflItpTotal. */
const CEFR_TO_TOEFL_ITP_RANGE: Record<CefrBand, string> = {
  A1: "310-336",
  A2: "337-459",
  B1: "460-542",
  B2: "543-626",
  C1: "627-677",
};

const PLACEMENT_DISCLAIMER =
  "Estimasi Penempatan Awal (Non-Resmi): hasil ini merupakan perkiraan cepat lintas skill untuk menentukan titik mulai belajar, bukan skor sertifikat resmi IELTS atau ETS TOEFL.";

function scorePctToCefr(scorePct: number): CefrBand {
  if (scorePct >= 88) return "C1";
  if (scorePct >= 72) return "B2";
  if (scorePct >= 55) return "B1";
  if (scorePct >= 35) return "A2";
  return "A1";
}

function resolveRecommendedTrackSlug(
  goalTrack: DiagnosticGoalTrack | undefined,
  weakestDimension: DiagnosticSkillDimension,
): string {
  switch (goalTrack) {
    case "ielts-academic":
    case "ielts-gt":
      return "ielts-prep";
    case "toefl-ibt-2026":
      return "toefl-prep";
    case "toefl-itp":
      return "toefl-itp-prep";
    default:
      break;
  }

  switch (weakestDimension) {
    case "vocabulary":
      return "vocabulary-mastery";
    case "listening":
      return "pronunciation-speaking";
    case "reading":
    case "grammar":
    default:
      return "reading-writing-workshop";
  }
}

/**
 * Evaluates a 4-dimension placement check (Grammar CAT + Vocabulary + Mini-Reading + Mini-Listening)
 * while excluding skipped dimensions so skipping audio never penalizes the learner.
 */
export function evaluateMultiSkillPlacement(
  records: readonly MultiSkillItemRecord[],
  grammarRecords: readonly AdaptiveAnswerRecord[],
  options?: {
    goalTrack?: DiagnosticGoalTrack;
    skippedDimensions?: readonly DiagnosticSkillDimension[];
  },
): MultiSkillPlacementResult {
  const skippedSet = new Set<DiagnosticSkillDimension>(options?.skippedDimensions ?? []);

  const dimensions: SkillDimensionResult[] = DIMENSION_ORDER.map((dimension) => {
    const label = DIMENSION_LABELS[dimension];
    if (skippedSet.has(dimension)) {
      return {
        dimension,
        label,
        correctCount: 0,
        totalCount: 0,
        scorePct: 0,
        estimatedCefr: "A1",
        skipped: true,
      };
    }

    if (dimension === "grammar" && grammarRecords.length > 0) {
      const grammarEval = evaluateAdaptivePlacement(grammarRecords);
      return {
        dimension,
        label,
        correctCount: grammarEval.correctCount,
        totalCount: grammarEval.totalQuestions,
        scorePct: grammarEval.scorePct,
        estimatedCefr: grammarEval.cefrLevel,
        skipped: false,
      };
    }

    const dimRecords = records.filter((rec) => rec.dimension === dimension);
    if (dimRecords.length === 0) {
      return {
        dimension,
        label,
        correctCount: 0,
        totalCount: 0,
        scorePct: 0,
        estimatedCefr: "A1",
        skipped: true,
      };
    }

    const correctCount = dimRecords.filter((rec) => rec.isCorrect).length;
    const totalCount = dimRecords.length;
    const scorePct = Math.round((correctCount / totalCount) * 100);
    return {
      dimension,
      label,
      correctCount,
      totalCount,
      scorePct,
      estimatedCefr: scorePctToCefr(scorePct),
      skipped: false,
    };
  });

  const tested = dimensions.filter((d) => !d.skipped && d.totalCount > 0);

  let overallCefr: CefrBand = "A1";
  let overallScorePct = 0;
  let weakestDimension: DiagnosticSkillDimension = "grammar";

  if (tested.length > 0) {
    let weightSum = 0;
    let cefrWeightedSum = 0;
    let pctWeightedSum = 0;

    for (const dim of tested) {
      const w = DIMENSION_WEIGHTS[dim.dimension];
      weightSum += w;
      cefrWeightedSum += CEFR_ORDER.indexOf(dim.estimatedCefr) * w;
      pctWeightedSum += dim.scorePct * w;
    }

    const cefrIdx = Math.max(0, Math.min(CEFR_ORDER.length - 1, Math.round(cefrWeightedSum / weightSum)));
    overallCefr = CEFR_ORDER[cefrIdx];
    overallScorePct = Math.round(pctWeightedSum / weightSum);

    const weakest = tested.reduce((lowest, current) => {
      if (current.scorePct !== lowest.scorePct) {
        return current.scorePct < lowest.scorePct ? current : lowest;
      }
      const curIdx = CEFR_ORDER.indexOf(current.estimatedCefr);
      const lowIdx = CEFR_ORDER.indexOf(lowest.estimatedCefr);
      return curIdx < lowIdx ? current : lowest;
    });
    weakestDimension = weakest.dimension;
  }

  return {
    overallCefr,
    overallScorePct,
    estimatedIeltsBand: `Band ${mapCefrToOfficialIelts(overallCefr)}`,
    estimatedToefl2026: `TOEFL 2026 Band ${mapCefrToToefl2026(overallCefr)}`,
    estimatedToeflItp: `TOEFL ITP ${CEFR_TO_TOEFL_ITP_RANGE[overallCefr]}`,
    dimensions,
    weakestDimension,
    recommendedPhaseCefr: overallCefr,
    recommendedTrackSlug: resolveRecommendedTrackSlug(options?.goalTrack, weakestDimension),
    disclaimer: PLACEMENT_DISCLAIMER,
  };
}
