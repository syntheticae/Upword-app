import { describe, expect, it } from "vitest";
import { shouldUseProductionSlot } from "../productionDrill";

describe("productionDrill - official MCQ assessment opt-out", () => {
  const eligibleQuestion = {
    question: "Neither the director nor the researchers ___ present at the symposium.",
    correctAnswer: "were",
  };

  it("preserves default active production recall for normal drills and generic assessments", () => {
    expect(shouldUseProductionSlot(eligibleQuestion, 0, false)).toBe(true);
    expect(shouldUseProductionSlot(eligibleQuestion, 1, false)).toBe(true);
    expect(shouldUseProductionSlot(eligibleQuestion, 2, false)).toBe(false);
    expect(shouldUseProductionSlot(eligibleQuestion, 0, true)).toBe(true);
    expect(shouldUseProductionSlot(eligibleQuestion, 1, true)).toBe(false);
    expect(
      shouldUseProductionSlot(eligibleQuestion, 0, true, { assessmentId: "assess-foundation-a1" }),
    ).toBe(true);
  });

  it("disables typed production slots for official TOEFL ITP SWE MCQ assessments", () => {
    for (let idx = 0; idx < 10; idx += 1) {
      expect(
        shouldUseProductionSlot(eligibleQuestion, idx, true, { isOfficialMcqAssessment: true }),
      ).toBe(false);
      expect(
        shouldUseProductionSlot(eligibleQuestion, idx, true, { assessmentId: "assess-toefl-swe" }),
      ).toBe(false);
      expect(shouldUseProductionSlot(eligibleQuestion, idx, true, true)).toBe(false);
    }
  });
});
