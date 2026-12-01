import { describe, expect, it } from "vitest";
import {
  CEFR_ORDER,
  calculateWeightedRubricScore,
  evaluateAdaptivePlacement,
  nextAdaptiveDifficultyIndex,
  pickNextAdaptiveQuestion,
  type AdaptiveAnswerRecord,
  type AdaptiveQuestion,
  type CefrBand,
} from "../adaptiveDiagnosticEngine";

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
