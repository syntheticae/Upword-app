import { describe, expect, it } from "vitest";
import {
  AdaptiveAnswerRecord,
  AdaptiveQuestion,
  CEFR_ORDER,
  calculateOfficialIeltsOverall,
  calculateWeightedRubricScore,
  evaluateAdaptivePlacement,
  evaluateMultiSkillPlacement,
  nextAdaptiveDifficultyIndex,
  pickNextAdaptiveQuestion,
} from "../adaptiveDiagnosticEngine";

function makeQuestion(id: string, cefrBand: AdaptiveQuestion["cefrBand"], category = "Grammar"): AdaptiveQuestion {
  return {
    id,
    question: `Sample question ${id}`,
    options: ["A", "B", "C", "D"],
    correctAnswer: "A",
    explanation: "Sample explanation",
    category,
    cefrBand,
  };
}

describe("Adaptive CEFR Diagnostic, IELTS Overall & Weighted Rubric Engines", () => {
  it("steps adaptive difficulty index up on correct and down on wrong within [0..4]", () => {
    expect(nextAdaptiveDifficultyIndex(2, true)).toBe(3);
    expect(nextAdaptiveDifficultyIndex(4, true)).toBe(4);
    expect(nextAdaptiveDifficultyIndex(2, false)).toBe(1);
    expect(nextAdaptiveDifficultyIndex(0, false)).toBe(0);
  });

  it("picks unseen questions matching closest CEFR band", () => {
    const pool: AdaptiveQuestion[] = [
      makeQuestion("q-a1", "A1"),
      makeQuestion("q-b1", "B1"),
      makeQuestion("q-c1", "C1"),
    ];
    const used = new Set<string>(["q-b1"]);
    const picked = pickNextAdaptiveQuestion(pool, used, CEFR_ORDER.indexOf("B2"));
    expect(picked?.id).toBe("q-c1");
  });

  it("calibrates high-accuracy C1 trajectory and low-accuracy A1 trajectory accurately", () => {
    const strongRecords: AdaptiveAnswerRecord[] = Array.from({ length: 15 }, (_, i) => {
      const diff = Math.min(4, 2 + Math.floor(i / 2));
      return {
        question: makeQuestion(`s-${i}`, CEFR_ORDER[diff], "Syntax"),
        userAnswer: "A",
        isCorrect: true,
        difficultyIndex: diff,
      };
    });
    const strongResult = evaluateAdaptivePlacement(strongRecords);
    expect(strongResult.cefrLevel).toBe("C1");
    expect(strongResult.scorePct).toBe(100);
    expect(strongResult.weakCategories).toEqual([]);

    const beginnerRecords: AdaptiveAnswerRecord[] = Array.from({ length: 15 }, (_, i) => {
      const diff = Math.max(0, 2 - i);
      return {
        question: makeQuestion(`b-${i}`, CEFR_ORDER[diff], i % 2 === 0 ? "Tenses" : "Articles"),
        userAnswer: "B",
        isCorrect: i === 14,
        difficultyIndex: diff,
      };
    });
    const beginnerResult = evaluateAdaptivePlacement(beginnerRecords);
    expect(beginnerResult.cefrLevel).toBe("A1");
    expect(beginnerResult.weakCategories[0]).toBe("Tenses");
  });

  it("computes official Cambridge IELTS 4-skill rounding (.25 -> .5, .75 -> next integer)", () => {
    expect(calculateOfficialIeltsOverall(6.5, 6.5, 6.0, 6.0)).toBe(6.5); // 6.25 -> 6.5
    expect(calculateOfficialIeltsOverall(6.5, 7.0, 7.0, 6.5)).toBe(7.0); // 6.75 -> 7.0
    expect(calculateOfficialIeltsOverall(6.5, 6.5, 6.5, 6.0)).toBe(6.5); // 6.375 -> 6.5
    expect(calculateOfficialIeltsOverall(7.0, 7.5, 6.5, 6.5)).toBe(7.0); // 6.875 -> 7.0
    expect(calculateOfficialIeltsOverall(6.0, 6.0, 6.5, 6.0)).toBe(6.0); // 6.125 -> 6.0
  });

  it("computes weighted rubric scores with 0.5 rounding for IELTS and 0.1 rounding for TOEFL", () => {
    const ieltsCriteria = [
      { id: "tr", weightPercent: 25 },
      { id: "cc", weightPercent: 25 },
      { id: "lr", weightPercent: 25 },
      { id: "gra", weightPercent: 25 },
    ];
    expect(
      calculateWeightedRubricScore(ieltsCriteria, { tr: 7, cc: 7, lr: 7, gra: 9 }, true),
    ).toBe(7.5); // avg 7.5

    expect(
      calculateWeightedRubricScore(ieltsCriteria, { tr: 7, cc: 7, lr: 5, gra: 6 }, true),
    ).toBe(6.5); // avg 6.25 -> 6.5

    const weightedToefl = [
      { id: "dev", weightPercent: 60 },
      { id: "lang", weightPercent: 40 },
    ];
    expect(
      calculateWeightedRubricScore(weightedToefl, { dev: 5, lang: 3 }, false),
    ).toBe(4.2); // 5*0.6 + 3*0.4 = 4.2
  });

  it("evaluates 4-skill placement cleanly without penalizing skipped audio dimensions", () => {
    const grammarRecords: AdaptiveAnswerRecord[] = Array.from({ length: 8 }, (_, i) => ({
      question: makeQuestion(`ms-g-${i}`, "B2", "Clauses"),
      userAnswer: "A",
      isCorrect: i < 7,
      difficultyIndex: 3,
    }));
    const res = evaluateMultiSkillPlacement(
      [
        { dimension: "vocabulary", isCorrect: true, cefrBand: "B2" },
        { dimension: "vocabulary", isCorrect: true, cefrBand: "B2" },
        { dimension: "vocabulary", isCorrect: true, cefrBand: "B2" },
        { dimension: "vocabulary", isCorrect: false, cefrBand: "C1" },
        { dimension: "reading", isCorrect: true, cefrBand: "B2" },
        { dimension: "reading", isCorrect: true, cefrBand: "B2" },
        { dimension: "reading", isCorrect: true, cefrBand: "B2" },
      ],
      grammarRecords,
      { goalTrack: "toefl-ibt-2026", skippedDimensions: ["listening"] },
    );

    expect(["B2", "C1"]).toContain(res.overallCefr);
    expect(res.dimensions.find((d) => d.dimension === "listening")?.skipped).toBe(true);
    expect(res.recommendedTrackSlug).toBe("toefl-prep");
    expect(res.disclaimer).toMatch(/Non-Resmi/i);
  });
});
