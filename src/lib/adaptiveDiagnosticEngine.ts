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
): AdaptiveQuestion | null {
  const remaining = pool.filter((q) => !usedIds.has(q.id));
  if (remaining.length === 0) return null;

  for (let delta = 0; delta < CEFR_ORDER.length; delta += 1) {
    const candidates = remaining.filter((q) => {
      const idx = CEFR_ORDER.indexOf(q.cefrBand);
      return Math.abs(idx - targetDifficultyIndex) === delta;
    });
    if (candidates.length > 0) {
      return candidates[Math.floor(Math.random() * candidates.length)];
    }
  }
  return remaining[0];
}

/**
 * Computes calibrated CEFR placement from adaptive trajectory + weighted accuracy.
 */
export function evaluateAdaptivePlacement(
  records: AdaptiveAnswerRecord[],
): AdaptivePlacementResult {
  const total = Math.max(1, records.length);
  const correctCount = records.filter((r) => r.isCorrect).length;
  const scorePct = Math.round((correctCount / total) * 100);

  // Weighted score gives higher credit to correct answers at harder CEFR bands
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

  const metaByBand: Record<
    CefrBand,
    { ielts: string; toefl: string; summary: string }
  > = {
    A1: {
      ielts: "Band 4.0 – 4.5",
      toefl: "Skor 30 – 45",
      summary:
        "Fokus bangun fondasi alfabet fonetik, urutan kata benda-sifat, dan tenses dasar melalui Jalur Fondasi 30 Hari.",
    },
    A2: {
      ielts: "Band 5.0 – 5.5",
      toefl: "Skor 46 – 64",
      summary:
        "Dasar kalimat sudah terbentuk; perkuat 16 tenses, modal auxiliaries, dan kosakata Oxford 3000 A2–B1.",
    },
    B1: {
      ielts: "Band 6.0 – 6.5",
      toefl: "Skor 65 – 84",
      summary:
        "Kamu siap melompat ke struktur akademis: fokus pada klausa kompleks, passive voice, dan kolokasi esai.",
    },
    B2: {
      ielts: "Band 7.0 – 7.5",
      toefl: "Skor 85 – 104",
      summary:
        "Kompetensi kuat untuk IELTS/TOEFL! Tajamkan hedging akademis, nominalisasi, dan ketepatan bacaan TFNG.",
    },
    C1: {
      ielts: "Band 8.0 – 9.0",
      toefl: "Skor 105 – 120",
      summary:
        "Penguasaan mahir! Pertahankan ketajaman pada subjunctive, inversi formal, nuansa diksi C1, dan simulasi berwaktu.",
    },
  };

  return {
    cefrLevel,
    scorePct,
    correctCount,
    totalQuestions: records.length,
    estimatedIeltsBand: metaByBand[cefrLevel].ielts,
    estimatedToeflRange: metaByBand[cefrLevel].toefl,
    weakCategories,
    summaryId: metaByBand[cefrLevel].summary,
  };
}

/**
 * Official Cambridge IELTS overall band calculation:
 * Average of 4 skills rounded to nearest 0.5 (.25 -> .5, .75 -> next whole band).
 */
export function calculateOfficialIeltsOverall(
  listening: number,
  reading: number,
  writing: number,
  speaking: number,
): number {
  const avg = (listening + reading + writing + speaking) / 4;
  return Math.round(avg * 2) / 2;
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
