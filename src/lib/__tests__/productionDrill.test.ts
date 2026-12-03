import { describe, expect, it } from "vitest";
import {
  buildProductionHint,
  checkProductionAnswer,
  isProductionEligible,
  shouldUseProductionSlot,
} from "../productionDrill";
import {
  ASSESSMENT_BATTERIES,
  EXERCISE_TOPICS,
} from "../../data/structured-exercises-meta";
import {
  buildAssessmentBatteryQuestionsAsync,
  getFullTopicQuestionPoolAsync,
} from "../../data/structured-exercises-bank";
import { STRUCTURED_BANK_PART1 } from "../../data/structured-exercises-bank-part1";
import { STRUCTURED_BANK_PART2 } from "../../data/structured-exercises-bank-part2";

describe("productionDrill - Zero Blind Recall, Exact Hints & 100% MCQ Assessments", () => {
  const closedBeQuestion = {
    question: "Neither the director nor the researchers ___ present at the symposium.",
    correctAnswer: "were",
    options: ["was", "were", "is", "are"],
  };

  const curatedVerbQuestion = {
    question: "The airline avoided _____ the flight until visibility improved.",
    correctAnswer: "canceling",
    options: ["cancel", "to cancel", "canceled", "canceling"],
    productionSafe: true,
    productionCue: "Kata dasar: cancel (setelah avoid -> Gerund)",
    acceptedAnswers: ["cancelling"],
  };

  it("fixes buildProductionHint for 1-letter words (no a_/I_) and removes 5-underscore cap", () => {
    expect(buildProductionHint("a great deal of")).toBe("4 kata · petunjuk: _ g____ d___ o_");
    expect(buildProductionHint("a")).toBe("1 kata · petunjuk: _");
    expect(buildProductionHint("I")).toBe("1 kata · petunjuk: _");
    expect(buildProductionHint("collaborating")).toBe("1 kata · petunjuk: c____________");
    expect(buildProductionHint("are being stored")).toBe("3 kata · petunjuk: a__ b____ s_____");
    expect(buildProductionHint("")).toBe("");
  });

  it("rejects unflagged multi-word phrases, open lexical items, and [A]-[D] error prompts", () => {
    expect(
      isProductionEligible({
        question: "The consultant provided _____ valuable advice before we signed the contract.",
        correctAnswer: "a great deal of",
        options: ["many", "a great deal of", "a", "several"],
      }),
    ).toBe(false);

    expect(
      isProductionEligible({
        question: "The architect designed _____ for the riverside campus.",
        correctAnswer: "a modern glass building",
        options: [
          "a building modern glass",
          "a modern glass building",
          "a glass modern building",
          "building modern a glass",
        ],
      }),
    ).toBe(false);

    expect(
      isProductionEligible({
        question: "Raka has finished the mock reading test, and _____.",
        correctAnswer: "so has Nadia",
        options: ["so did Nadia", "Nadia does too", "neither has Nadia", "so has Nadia"],
      }),
    ).toBe(false);

    expect(
      isProductionEligible({
        question: "She ___ to school daily.",
        correctAnswer: "goes",
        options: ["goes", "go", "went", "gone"],
      }),
    ).toBe(false);

    // Multi-word curated item without productionCue must still be rejected
    expect(
      isProductionEligible({
        question: "The rare manuscripts _____ carefully right now.",
        correctAnswer: "are being stored",
        productionSafe: true,
      }),
    ).toBe(false);

    // [A][B][C][D] prompts are never eligible
    expect(
      isProductionEligible({
        question: "[A] Almost universities [B] now ___ [C] to submit [D] transcripts.",
        correctAnswer: "are",
        productionSafe: true,
        productionCue: "to be",
      }),
    ).toBe(false);

    // Explicit productionSafe: false overrides even closed grammar words
    expect(
      isProductionEligible({
        ...closedBeQuestion,
        productionSafe: false,
      }),
    ).toBe(false);
  });

  it("allows closed deterministic 1-word grammar items and curated productionSafe items with cues", () => {
    expect(isProductionEligible(closedBeQuestion)).toBe(true);
    expect(
      isProductionEligible({
        question: "She waited for _____ hour.",
        correctAnswer: "an",
        options: ["a", "an"],
      }),
    ).toBe(true);
    expect(
      isProductionEligible({
        question: "They have lived here _____ ten years.",
        correctAnswer: "for",
        options: ["since", "for", "from", "during"],
      }),
    ).toBe(true);
    // Reject mixed open options even when answer happens to be a closed word
    expect(
      isProductionEligible({
        question: "The result _____ unexpected.",
        correctAnswer: "is",
        options: ["is", "runs", "quickly", "table"],
      }),
    ).toBe(false);

    expect(isProductionEligible(curatedVerbQuestion)).toBe(true);
    expect(
      isProductionEligible({
        question: "The rare manuscripts _____ carefully in a vault right now.",
        correctAnswer: "are being stored",
        productionSafe: true,
        productionCue: "Kata dasar: store (Present Continuous Passive jamak)",
      }),
    ).toBe(true);
  });

  it("enforces 100% MCQ on all Assessments & Phase Pre-Tests (shouldUseProductionSlot === false)", async () => {
    for (let idx = 0; idx < 10; idx += 1) {
      expect(shouldUseProductionSlot(closedBeQuestion, idx, true)).toBe(false);
      expect(shouldUseProductionSlot(curatedVerbQuestion, idx, true)).toBe(false);
      expect(
        shouldUseProductionSlot(curatedVerbQuestion, idx, true, {
          assessmentId: "assess-foundation-a1-a2",
        }),
      ).toBe(false);
      expect(
        shouldUseProductionSlot(curatedVerbQuestion, idx, true, {
          isOfficialMcqAssessment: true,
        }),
      ).toBe(false);
    }

    // Exercise mode uses isProductionEligible cleanly
    expect(shouldUseProductionSlot(closedBeQuestion, 0, false)).toBe(true);
    expect(shouldUseProductionSlot(closedBeQuestion, 2, false)).toBe(true);
    expect(shouldUseProductionSlot(curatedVerbQuestion, 0, false)).toBe(true);
    expect(
      shouldUseProductionSlot(
        {
          question: "The consultant provided _____ valuable advice.",
          correctAnswer: "a great deal of",
        },
        0,
        false,
      ),
    ).toBe(false);

    // Every question drawn from all 7 Assessment Batteries returns false in assessment mode
    for (const battery of ASSESSMENT_BATTERIES) {
      const qs = await buildAssessmentBatteryQuestionsAsync(battery.id);
      expect(qs).toHaveLength(battery.questionCount);
      qs.forEach((q, idx) => {
        expect(
          shouldUseProductionSlot(q, idx, true, { assessmentId: battery.id }),
          `Assessment ${battery.id} item ${q.id} must NEVER trigger typed recall`,
        ).toBe(false);
      });
    }
  });

  it("supports acceptedAnswers and tolerant contraction/punctuation normalization in checkProductionAnswer", () => {
    expect(checkProductionAnswer("cancelling", "canceling", ["cancelling"])).toBe(true);
    expect(checkProductionAnswer("  BE ANONYMISED. ", "be anonymized", ["be anonymised"])).toBe(true);
    expect(checkProductionAnswer("that", "who", ["that"])).toBe(true);
    expect(checkProductionAnswer("doesn't", "does not")).toBe(true);
    expect(checkProductionAnswer("cannot", "can't")).toBe(true);
    expect(checkProductionAnswer("wrong", "canceling", ["cancelling"])).toBe(false);
  });

  it("verifies zero multi-word unflagged recall and zero a_/I_ hint bugs across all 28 topics", async () => {
    const rawAll = [...STRUCTURED_BANK_PART1, ...STRUCTURED_BANK_PART2];
    const curatedSafeCount = rawAll.filter((q) => q.productionSafe === true).length;
    expect(curatedSafeCount).toBeGreaterThanOrEqual(45);

    // Known legacy anomaly items must NEVER be production-eligible
    const blockedIds = ["q04-1", "q03-4", "q13-5", "q13-6", "q15-4"];
    for (const id of blockedIds) {
      const item = rawAll.find((q) => q.id === id);
      expect(item, `Expected item ${id} to exist in bank`).toBeDefined();
      const eligible = isProductionEligible({
        question: item!.question,
        correctAnswer: item!.options[item!.correctIndex],
        options: item!.options,
        productionSafe: item!.productionSafe,
        productionCue: item!.productionCue,
      });
      expect(eligible, `Item ${id} must NOT be eligible for blind typed recall`).toBe(false);
    }

    for (const topic of EXERCISE_TOPICS) {
      const pool = await getFullTopicQuestionPoolAsync(topic.id);
      for (const q of pool) {
        const words = q.correctAnswer.trim().split(/\s+/).filter(Boolean);
        if (isProductionEligible(q) && words.length > 1) {
          expect(
            q.productionSafe === true && Boolean(q.productionCue?.trim()),
            `Multi-word item ${q.id} (${q.correctAnswer}) passed isProductionEligible without productionSafe + productionCue`,
          ).toBe(true);
        }
        const hint = buildProductionHint(q.correctAnswer);
        const maskedTokens = hint.replace(/^\d+\s+kata\s+·\s+petunjuk:\s*/, "").split(/\s+/).filter(Boolean);
        expect(maskedTokens.length, `Hint word count mismatch for ${q.id}`).toBe(words.length);
        words.forEach((word, wIdx) => {
          const token = maskedTokens[wIdx];
          if (word.length === 1) {
            expect(token, `1-letter word "${word}" in ${q.id} must mask to "_" (got "${token}")`).toBe("_");
          } else {
            expect(
              token,
              `Word "${word}" in ${q.id} must preserve exact length without truncation`,
            ).toBe(`${word[0]}${"_".repeat(word.length - 1)}`);
          }
        });
      }
    }
  });
});
