// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  CEFR_ORDER,
  calculateWeightedRubricScore,
  evaluateAdaptivePlacement,
  evaluateMultiSkillPlacement,
  nextAdaptiveDifficultyIndex,
  pickNextAdaptiveQuestion,
  type AdaptiveAnswerRecord,
  type AdaptiveQuestion,
  type CefrBand,
  type ExamGoalTrack,
  type MultiSkillItemRecord,
} from "../adaptiveDiagnosticEngine";
import { calculateToeflItpTotal } from "../examScoring";
import { VAULT_DIRTY_EVENT } from "../storageKeys";
import { markTopicsCompleteBatchLocal, progressRepository } from "../../services/storage";

function makeQuestion(id: string, cefrBand: CefrBand, category = "Grammar"): AdaptiveQuestion {
  return {
    id,
    question: `Sample question ${id}`,
    options: ["A", "B", "C", "D"],
    correctAnswer: "A",
    explanation: "Sample explanation.",
    category,
    cefrBand,
  };
}

describe("adaptiveDiagnosticEngine - 15-Q CAT adaptive diagnostic", () => {
  it("steps difficulty index up on correct and down on wrong within 0..4", () => {
    expect(nextAdaptiveDifficultyIndex(2, true)).toBe(3);
    expect(nextAdaptiveDifficultyIndex(4, true)).toBe(4);
    expect(nextAdaptiveDifficultyIndex(2, false)).toBe(1);
    expect(nextAdaptiveDifficultyIndex(0, false)).toBe(0);
  });

  it("picks unseen questions closest to the target CEFR difficulty and returns null when exhausted", () => {
    const pool: AdaptiveQuestion[] = [
      makeQuestion("q-a1", "A1"),
      makeQuestion("q-b1", "B1"),
      makeQuestion("q-c1", "C1"),
    ];
    const used = new Set<string>();

    const first = pickNextAdaptiveQuestion(pool, used, 2); // target B1
    expect(first?.id).toBe("q-b1");
    used.add("q-b1");

    const fallback = pickNextAdaptiveQuestion(pool, used, 3); // target B2 -> nearest C1 (delta 1)
    expect(fallback?.id).toBe("q-c1");
    used.add("q-c1");
    used.add("q-a1");

    expect(pickNextAdaptiveQuestion(pool, used, 0)).toBeNull();
  });

  it("uses official non-inflated CEFR-to-IELTS mapping and tracks weak categories", () => {
    const makeRecords = (cefrIndex: number, allCorrect: boolean): AdaptiveAnswerRecord[] => {
      const band = CEFR_ORDER[cefrIndex];
      return Array.from({ length: 15 }, (_, idx) => ({
        question: makeQuestion(`q-${idx}`, band, idx < 3 ? "Subjunctive" : "Tenses"),
        userAnswer: allCorrect ? "A" : "B",
        isCorrect: allCorrect,
        difficultyIndex: cefrIndex,
      }));
    };

    const a1Res = evaluateAdaptivePlacement(makeRecords(0, false));
    expect(a1Res.cefrLevel).toBe("A1");
    expect(a1Res.estimatedIeltsBand).toBe("Band 2.5-3.0");
    expect(a1Res.estimatedToeflRange).toContain("1.0-1.5");
    expect(a1Res.summaryId).not.toContain("\u2014");
    expect(a1Res.weakCategories[0]).toBe("Tenses");

    const b2Records: AdaptiveAnswerRecord[] = Array.from({ length: 15 }, (_, idx) => ({
      question: makeQuestion(`b2-${idx}`, "B2", idx % 2 === 0 ? "Clauses" : "Passive"),
      userAnswer: idx % 3 === 0 ? "B" : "A",
      isCorrect: idx % 3 !== 0,
      difficultyIndex: 3,
    }));
    const b2Res = evaluateAdaptivePlacement(b2Records);
    expect(b2Res.cefrLevel).toBe("B2");
    expect(b2Res.estimatedIeltsBand).toBe("Band 5.5-6.5");
    expect(b2Res.estimatedToeflRange).toContain("4.0-4.5");

    const c1Res = evaluateAdaptivePlacement(makeRecords(4, true));
    expect(c1Res.cefrLevel).toBe("C1");
    expect(c1Res.estimatedIeltsBand).toBe("Band 7.0-8.0");
    expect(c1Res.estimatedToeflRange).toContain("5.0-5.5");
  });

  it("computes weighted rubric scores with 0.5 rounding", () => {
    const score = calculateWeightedRubricScore(
      [
        { id: "task1", weightPercent: 33.33 },
        { id: "task2", weightPercent: 66.67 },
      ],
      { task1: 6.0, task2: 7.5 },
      true,
    );
    expect(score).toBe(7.0);
  });
});

function makeGrammarRecords(cefrIndex: number, allCorrect: boolean, count = 8): AdaptiveAnswerRecord[] {
  const band = CEFR_ORDER[cefrIndex];
  return Array.from({ length: count }, (_, idx) => ({
    question: makeQuestion(`g-${idx}`, band, "Grammar"),
    userAnswer: allCorrect ? "A" : "B",
    isCorrect: allCorrect,
    difficultyIndex: cefrIndex,
  }));
}

describe("adaptiveDiagnosticEngine - Multi-Skill Placement (4 dimensions)", () => {
  it("evaluates all 4 skill dimensions with official IELTS/TOEFL 2026/TOEFL ITP concordance and honest disclaimer", () => {
    const grammarRecords: AdaptiveAnswerRecord[] = Array.from({ length: 8 }, (_, idx) => ({
      question: makeQuestion(`b2-${idx}`, "B2", "Clauses"),
      userAnswer: idx % 4 === 0 ? "B" : "A",
      isCorrect: idx % 4 !== 0,
      difficultyIndex: 3,
    }));
    const multiRecords: MultiSkillItemRecord[] = [
      // Vocabulary: 3/4 = 75% -> B2
      { dimension: "vocabulary", isCorrect: true },
      { dimension: "vocabulary", isCorrect: true },
      { dimension: "vocabulary", isCorrect: true },
      { dimension: "vocabulary", isCorrect: false },
      // Reading: 2/3 = 67% -> B1 (weakest!)
      { dimension: "reading", isCorrect: true },
      { dimension: "reading", isCorrect: true },
      { dimension: "reading", isCorrect: false },
      // Listening: 3/3 = 100% -> C1
      { dimension: "listening", isCorrect: true },
      { dimension: "listening", isCorrect: true },
      { dimension: "listening", isCorrect: true },
    ];

    const res = evaluateMultiSkillPlacement(multiRecords, grammarRecords);
    expect(res.dimensions).toHaveLength(4);
    expect(res.dimensions.every((d) => !d.skipped)).toBe(true);

    const byDim = new Map(res.dimensions.map((d) => [d.dimension, d]));
    expect(byDim.get("grammar")?.estimatedCefr).toBe("B2");
    expect(byDim.get("vocabulary")?.estimatedCefr).toBe("B2");
    expect(byDim.get("reading")?.estimatedCefr).toBe("B1");
    expect(byDim.get("listening")?.estimatedCefr).toBe("C1");

    expect(res.overallCefr).toBe("B2");
    expect(res.recommendedPhaseCefr).toBe("B2");
    expect(res.weakestDimension).toBe("reading");
    expect(res.recommendedTrackSlug).toBe("reading-writing-workshop");
    expect(res.estimatedIeltsBand).toBe("Band 5.5-6.5");
    expect(res.estimatedToefl2026).toContain("4.0-4.5 (72-94)");
    expect(res.estimatedToeflItp).toBe("TOEFL ITP 543-626");
    expect(calculateToeflItpTotal(58, 58, 58).cefr).toBe("B2");
    expect(res.disclaimer).toContain("Estimasi Penempatan Awal (Non-Resmi)");
    expect(res.disclaimer).not.toContain("\u2014");
    expect(res.disclaimer).not.toContain("\u2013");
  });

  it("excludes skipped Listening gracefully without penalizing overall CEFR or picking it as weakest", () => {
    const grammarRecords = makeGrammarRecords(4, true, 8); // C1, 100%
    const recordsWithoutListening: MultiSkillItemRecord[] = [
      // Vocabulary: 4/4 = 100% -> C1
      { dimension: "vocabulary", isCorrect: true },
      { dimension: "vocabulary", isCorrect: true },
      { dimension: "vocabulary", isCorrect: true },
      { dimension: "vocabulary", isCorrect: true },
      // Reading: 2/3 = 67% -> B1
      { dimension: "reading", isCorrect: true },
      { dimension: "reading", isCorrect: true },
      { dimension: "reading", isCorrect: false },
    ];

    const res = evaluateMultiSkillPlacement(recordsWithoutListening, grammarRecords, {
      skippedDimensions: ["listening"],
    });

    const listening = res.dimensions.find((d) => d.dimension === "listening");
    expect(listening?.skipped).toBe(true);
    expect(listening?.totalCount).toBe(0);
    expect(res.overallCefr).toBe("C1");
    expect(res.overallScorePct).toBe(92);
    expect(res.weakestDimension).toBe("reading");
    expect(res.estimatedToeflItp).toBe("TOEFL ITP 627-677");
  });

  it("recommends goal-specific exam tracks when goalTrack is set and skill tracks otherwise", () => {
    const grammarA2 = makeGrammarRecords(1, true, 8);
    const records: MultiSkillItemRecord[] = [
      { dimension: "vocabulary", isCorrect: false },
      { dimension: "vocabulary", isCorrect: false },
      { dimension: "vocabulary", isCorrect: true },
      { dimension: "vocabulary", isCorrect: false },
      { dimension: "reading", isCorrect: true },
      { dimension: "reading", isCorrect: true },
      { dimension: "reading", isCorrect: false },
      { dimension: "listening", isCorrect: true },
      { dimension: "listening", isCorrect: true },
      { dimension: "listening", isCorrect: true },
    ];

    const ieltsGoal: ExamGoalTrack = "ielts-academic";
    expect(
      evaluateMultiSkillPlacement(records, grammarA2, { goalTrack: ieltsGoal })
        .recommendedTrackSlug,
    ).toBe("ielts-prep");
    expect(
      evaluateMultiSkillPlacement(records, grammarA2, { goalTrack: "ielts-gt" })
        .recommendedTrackSlug,
    ).toBe("ielts-prep");
    expect(
      evaluateMultiSkillPlacement(records, grammarA2, { goalTrack: "toefl-ibt-2026" })
        .recommendedTrackSlug,
    ).toBe("toefl-prep");
    expect(
      evaluateMultiSkillPlacement(records, grammarA2, { goalTrack: "toefl-itp" })
        .recommendedTrackSlug,
    ).toBe("toefl-itp-prep");

    // Without goalTrack, routes to weakest tested dimension's skill track
    expect(evaluateMultiSkillPlacement(records, grammarA2).recommendedTrackSlug).toBe(
      "vocabulary-mastery",
    );

    // When listening is weakest and not skipped, routes to pronunciation-speaking
    const weakListeningRecords: MultiSkillItemRecord[] = [
      { dimension: "vocabulary", isCorrect: true },
      { dimension: "vocabulary", isCorrect: true },
      { dimension: "reading", isCorrect: true },
      { dimension: "reading", isCorrect: true },
      { dimension: "listening", isCorrect: false },
      { dimension: "listening", isCorrect: false },
      { dimension: "listening", isCorrect: false },
    ];
    expect(evaluateMultiSkillPlacement(weakListeningRecords, grammarA2).recommendedTrackSlug).toBe(
      "pronunciation-speaking",
    );
  });
});

describe("progressRepository.markTopicsCompleteBatch - atomic phase completion", () => {
  beforeEach(() => {
    localStorage.clear();
    progressRepository.clearCache();
  });

  it("unions valid topic IDs in a single save and emits VAULT_DIRTY_EVENT exactly once", async () => {
    await progressRepository.markTopicComplete("modul-01-subject-pronouns");

    const dirtyHandler = vi.fn();
    window.addEventListener(VAULT_DIRTY_EVENT, dirtyHandler);
    try {
      const updated = await markTopicsCompleteBatchLocal([
        "modul-01-subject-pronouns",
        "modul-02-to-be-foundations",
        "modul-05-subject-verb-agreement-fundamental",
        "modul-02-to-be-foundations",
        "   ",
        "",
      ]);

      expect(updated.completedTopics).toEqual([
        "modul-01-subject-pronouns",
        "modul-02-to-be-foundations",
        "modul-05-subject-verb-agreement-fundamental",
      ]);
      expect(dirtyHandler).toHaveBeenCalledTimes(1);

      // Re-running with already-completed IDs must be a clean no-op with 0 extra dirty events
      await progressRepository.markTopicsCompleteBatch([
        "modul-01-subject-pronouns",
        "modul-02-to-be-foundations",
      ]);
      expect(dirtyHandler).toHaveBeenCalledTimes(1);
    } finally {
      window.removeEventListener(VAULT_DIRTY_EVENT, dirtyHandler);
    }
  });
});
