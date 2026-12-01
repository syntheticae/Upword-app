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
  records: AdaptiveAnswerRecord[],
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
