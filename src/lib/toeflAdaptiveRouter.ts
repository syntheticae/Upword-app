import type { ToeflAdaptiveTier } from "./examScoring";

export interface ToeflAdaptiveRouteDecision {
  tier: ToeflAdaptiveTier;
  accuracyPct: number;
  reason: string;
}

const UPPER_THRESHOLD_RATIO = 0.6;

/**
 * Routes a TOEFL iBT 2026 examinee from Module 1 (Routing) to Module 2 (Upper or Lower)
 * using the 60% accuracy cutoff.
 */
export function routeToeflModule2(
  m1Correct: number,
  m1Total: number,
): ToeflAdaptiveRouteDecision {
  if (!Number.isFinite(m1Total) || m1Total <= 0) {
    return {
      tier: "lower",
      accuracyPct: 0,
      reason: "Module 1 belum memiliki soal valid; diarahkan ke jalur Lower (maks Band 4.0).",
    };
  }

  const safeCorrect = Math.max(0, Math.min(m1Total, Number.isFinite(m1Correct) ? m1Correct : 0));
  const ratio = safeCorrect / m1Total;
  const accuracyPct = Math.round(ratio * 100);

  if (ratio >= UPPER_THRESHOLD_RATIO) {
    return {
      tier: "upper",
      accuracyPct,
      reason: `Akurasi Module 1 mencapai ${accuracyPct}% (>= 60%): lanjut ke Module 2 Upper (buka potensi Band 4.5-6.0).`,
    };
  }

  return {
    tier: "lower",
    accuracyPct,
    reason: `Akurasi Module 1 ${accuracyPct}% (< 60%): diarahkan ke Module 2 Lower (fokus fondasi, batas maks Band 4.0).`,
  };
}
