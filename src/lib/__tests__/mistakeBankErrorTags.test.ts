// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";
import {
  ERROR_TAG_META,
  getMistakeItems,
  getTopErrorTags,
  inferErrorTagFromCategory,
  mergeCloudMistakeVault,
  recordMistakes,
  resetMistakeBankMigrationFlag,
  type ErrorTagId,
  type UnifiedMistakeItem,
} from "../mistakeBankService";
import { UPWORD_STORAGE_KEYS } from "../storageKeys";

const CANONICAL_ERROR_TAGS: ErrorTagId[] = [
  "SUBJ-MISSING",
  "CASE-SUBJ-OBJ",
  "TOBE-PLUS-VERB",
  "SVA-BASIC",
  "SVA-INTERVENING",
  "DO-DOUBLE-MARK",
  "ARTICLE-PLURAL",
  "PP-VS-PS",
  "VERB-PATTERN",
  "FRAGMENT-RUNON",
  "PASSIVE-VOICE",
  "CLAUSE-ORDER",
  "WORD-FORM",
  "PARALLELISM",
];

function makeMistakeItem(overrides: Partial<UnifiedMistakeItem>): UnifiedMistakeItem {
  return {
    id: `mk_${Math.random().toString(36).slice(2, 8)}`,
    sourceType: "module",
    question: "Sample question",
    correctAnswer: "Sample answer",
    userAnswer: "Wrong answer",
    explanation: "Sample explanation",
    ruleCategory: "Tata Bahasa & Akademis",
    isMistake: true,
    srsStage: 1,
    nextReviewAt: "2026-12-01",
    addedAt: "2026-12-01T08:00:00.000Z",
    updatedAt: "2026-12-01T08:00:00.000Z",
    wrongCount: 1,
    ...overrides,
  };
}

describe("mistakeBankService - ErrorTag taxonomy, legacy hydration & Top-3 SRS ranking", () => {
  beforeEach(() => {
    localStorage.clear();
    resetMistakeBankMigrationFlag();
  });

  it("defines complete metadata for all 14 canonical ErrorTagId values with zero em/en dashes", () => {
    expect(Object.keys(ERROR_TAG_META).sort()).toEqual([...CANONICAL_ERROR_TAGS].sort());

    for (const tag of CANONICAL_ERROR_TAGS) {
      const meta = ERROR_TAG_META[tag];
      expect(meta.label.trim().length).toBeGreaterThan(3);
      expect(meta.shortLabel.trim().length).toBeGreaterThan(2);
      expect(meta.recommendedModuleId).toMatch(/^modul-/);
      expect(meta.label).not.toContain("\u2014");
      expect(meta.label).not.toContain("\u2013");
      expect(meta.shortLabel).not.toContain("\u2014");
      expect(meta.shortLabel).not.toContain("\u2013");
    }

    expect(ERROR_TAG_META["SUBJ-MISSING"].recommendedModuleId).toBe("modul-01-subject-pronouns");
    expect(ERROR_TAG_META["CASE-SUBJ-OBJ"].recommendedModuleId).toBe("modul-01b-object-pronouns");
    expect(ERROR_TAG_META["TOBE-PLUS-VERB"].recommendedModuleId).toBe("modul-02-to-be-foundations");
    expect(ERROR_TAG_META["PP-VS-PS"].recommendedModuleId).toBe("modul-a2-past-simple-vs-present-perfect");
    expect(ERROR_TAG_META["FRAGMENT-RUNON"].recommendedModuleId).toBe("modul-a2-core-verb-patterns-and-clauses");
  });

  it("infers errorTag cleanly from moduleId and Indonesian/English ruleCategory keywords", () => {
    expect(inferErrorTagFromCategory(undefined, "modul-01b-object-pronouns")).toBe("CASE-SUBJ-OBJ");
    expect(inferErrorTagFromCategory(undefined, "modul-01-subject-pronouns")).toBe("SUBJ-MISSING");
    expect(inferErrorTagFromCategory(undefined, "modul-02-to-be-foundations")).toBe("TOBE-PLUS-VERB");
    expect(inferErrorTagFromCategory(undefined, "modul-a2-past-simple-vs-present-perfect")).toBe("PP-VS-PS");
    expect(inferErrorTagFromCategory(undefined, "modul-a2-core-verb-patterns-and-clauses")).toBe("FRAGMENT-RUNON");

    expect(inferErrorTagFromCategory("Subject-Verb Agreement Lanjutan (Intervening Phrases)")).toBe("SVA-INTERVENING");
    expect(inferErrorTagFromCategory("Simple Present & Kesesuaian Subjek-Predikat Dasar")).toBe("SVA-BASIC");
    expect(inferErrorTagFromCategory("Fondasi Auxiliary Operator: DO, DOES, DID")).toBe("DO-DOUBLE-MARK");
    expect(inferErrorTagFromCategory("The Article System: A, An, The vs Zero Article")).toBe("ARTICLE-PLURAL");
    expect(inferErrorTagFromCategory("Past Simple vs Present Perfect")).toBe("PP-VS-PS");
    expect(inferErrorTagFromCategory("Gerunds (V-ing) vs To-Infinitives")).toBe("VERB-PATTERN");
    expect(inferErrorTagFromCategory("Sentence Errors Elimination: Fragments & Comma Splices")).toBe("FRAGMENT-RUNON");
    expect(inferErrorTagFromCategory("Passive Voice Transformation")).toBe("PASSIVE-VOICE");
    expect(inferErrorTagFromCategory("Noun Clauses & Embedded Questions")).toBe("CLAUSE-ORDER");
    expect(inferErrorTagFromCategory("Dependent Prepositions & Fixed Collocations")).toBe("WORD-FORM");
    expect(inferErrorTagFromCategory("Coordinating Conjunctions & Parallel Structure")).toBe("PARALLELISM");

    // Generic fallback category must stay undefined rather than misclassifying
    expect(inferErrorTagFromCategory("Tata Bahasa & Akademis")).toBeUndefined();
    expect(inferErrorTagFromCategory(undefined, undefined)).toBeUndefined();
  });

  it("hydrates legacy stored mistakes without errorTag safely and infers when category matches", () => {
    const legacyStored = [
      {
        id: "legacy_1",
        sourceType: "module",
        question: "I am agree with the plan.",
        correctAnswer: "I agree with the plan.",
        userAnswer: "I am agree with the plan.",
        ruleCategory: "Kata Kerja To Be & Kalimat Nominal vs Verbal",
        srsStage: 2,
        nextReviewAt: "2026-12-01",
        addedAt: "2026-11-20T10:00:00.000Z",
        updatedAt: "2026-11-25T10:00:00.000Z",
        wrongCount: 2,
      },
      {
        id: "legacy_2",
        sourceType: "quiz",
        question: "Generic legacy item",
        correctAnswer: "Answer B",
        userAnswer: "Answer A",
        ruleCategory: "Tata Bahasa & Akademis",
        srsStage: 1,
        nextReviewAt: "2026-12-01",
        addedAt: "2026-11-21T10:00:00.000Z",
        updatedAt: "2026-11-24T10:00:00.000Z",
        wrongCount: 1,
      },
      {
        id: "legacy_bad_tag",
        sourceType: "quiz",
        question: "Corrupted tag item",
        correctAnswer: "She went home.",
        userAnswer: "She did went home.",
        ruleCategory: "Auxiliary Operator: DO, DOES, DID",
        errorTag: "INVALID-LEGACY-TAG",
        srsStage: 1,
        nextReviewAt: "2026-12-01",
        addedAt: "2026-11-22T10:00:00.000Z",
        updatedAt: "2026-11-23T10:00:00.000Z",
        wrongCount: 1,
      },
    ];
    localStorage.setItem(UPWORD_STORAGE_KEYS.mistakeVault, JSON.stringify(legacyStored));

    const items = getMistakeItems();
    expect(items).toHaveLength(3);

    const byId = new Map(items.map((item) => [item.id, item]));
    expect(byId.get("legacy_1")?.errorTag).toBe("TOBE-PLUS-VERB");
    expect(byId.get("legacy_2")?.errorTag).toBeUndefined();
    expect(byId.get("legacy_bad_tag")?.errorTag).toBe("DO-DOUBLE-MARK");
  });

  it("preserves explicit errorTag and falls back to category/module inference in recordMistakes", () => {
    const saved = recordMistakes([
      {
        sourceType: "module",
        question: "Between you and I, the report is late.",
        correctAnswer: "Between you and me, the report is late.",
        userAnswer: "Between you and I",
        ruleCategory: "Tata Bahasa & Akademis",
        errorTag: "CASE-SUBJ-OBJ",
      },
      {
        sourceType: "module",
        question: "I live here since 2020.",
        correctAnswer: "I have lived here since 2020.",
        userAnswer: "I live here since 2020.",
        ruleCategory: "Past Simple vs Present Perfect",
      },
      {
        sourceType: "module",
        question: "She don't like coffee.",
        correctAnswer: "She doesn't like coffee.",
        userAnswer: "She don't like coffee.",
        moduleId: "modul-04-do-does-did-operator",
      },
    ]);

    const byAnswer = new Map(saved.map((item) => [item.correctAnswer, item]));
    expect(byAnswer.get("Between you and me, the report is late.")?.errorTag).toBe("CASE-SUBJ-OBJ");
    expect(byAnswer.get("I have lived here since 2020.")?.errorTag).toBe("PP-VS-PS");
    expect(byAnswer.get("She doesn't like coffee.")?.errorTag).toBe("DO-DOUBLE-MARK");

    // Re-recording the same mistake without errorTag must preserve existing explicit tag
    const updated = recordMistakes([
      {
        sourceType: "module",
        question: "Between you and I, the report is late.",
        correctAnswer: "Between you and me, the report is late.",
        userAnswer: "Between you and I",
        ruleCategory: "Tata Bahasa & Akademis",
      },
    ]);
    const repeat = updated.find((item) => item.correctAnswer === "Between you and me, the report is late.");
    expect(repeat?.errorTag).toBe("CASE-SUBJ-OBJ");
    expect(repeat?.wrongCount).toBe(2);
  });

  it("preserves errorTag across mergeCloudMistakeVault even when a newer v1.0 remote lacks errorTag", () => {
    localStorage.setItem(
      UPWORD_STORAGE_KEYS.mistakeVault,
      JSON.stringify([
        makeMistakeItem({
          id: "local_1",
          question: "The data was analyze carefully.",
          correctAnswer: "The data was analyzed carefully.",
          ruleCategory: "Tata Bahasa & Akademis",
          errorTag: "PASSIVE-VOICE",
          updatedAt: "2026-12-01T10:00:00.000Z",
        }),
      ]),
    );

    const merged = mergeCloudMistakeVault([
      {
        id: "remote_1",
        sourceType: "module",
        question: "The data was analyze carefully.",
        correctAnswer: "The data was analyzed carefully.",
        userAnswer: "The data was analyze carefully.",
        ruleCategory: "Tata Bahasa & Akademis",
        srsStage: 2,
        nextReviewAt: "2026-12-04",
        addedAt: "2026-12-01T08:00:00.000Z",
        updatedAt: "2026-12-02T09:00:00.000Z",
        wrongCount: 2,
      },
      {
        id: "remote_2",
        sourceType: "diagnostic",
        question: "Is raining outside.",
        correctAnswer: "It is raining outside.",
        userAnswer: "Is raining outside.",
        ruleCategory: "Tata Bahasa & Akademis",
        errorTag: "SUBJ-MISSING",
        srsStage: 1,
        nextReviewAt: "2026-12-02",
        addedAt: "2026-12-02T08:00:00.000Z",
        updatedAt: "2026-12-02T08:00:00.000Z",
        wrongCount: 1,
      },
    ]);

    const passive = merged.find((item) => item.correctAnswer === "The data was analyzed carefully.");
    const subj = merged.find((item) => item.correctAnswer === "It is raining outside.");

    expect(passive?.srsStage).toBe(2);
    expect(passive?.errorTag).toBe("PASSIVE-VOICE");
    expect(subj?.errorTag).toBe("SUBJ-MISSING");
  });

  it("ranks getTopErrorTags by dueCount desc then count desc, skipping non-mistake items", () => {
    const today = "2026-12-02";
    const items: UnifiedMistakeItem[] = [
      // TOBE-PLUS-VERB: 2 due items, total wrongCount = 4
      makeMistakeItem({
        errorTag: "TOBE-PLUS-VERB",
        nextReviewAt: "2026-12-01",
        wrongCount: 3,
      }),
      makeMistakeItem({
        errorTag: "TOBE-PLUS-VERB",
        nextReviewAt: "2026-12-02",
        wrongCount: 1,
      }),
      // PP-VS-PS: 1 due item, total wrongCount = 5 (legacy inferred from ruleCategory!)
      makeMistakeItem({
        errorTag: undefined,
        ruleCategory: "Past Simple vs Present Perfect",
        nextReviewAt: "2026-12-02",
        wrongCount: 5,
      }),
      // SVA-BASIC: 1 due item, total wrongCount = 2
      makeMistakeItem({
        errorTag: "SVA-BASIC",
        nextReviewAt: "2026-11-30",
        wrongCount: 2,
      }),
      // PASSIVE-VOICE: 0 due items (future review), total wrongCount = 9
      makeMistakeItem({
        errorTag: "PASSIVE-VOICE",
        nextReviewAt: "2026-12-20",
        wrongCount: 9,
      }),
      // Mastered / bookmark-only item (isMistake: false) must be skipped
      makeMistakeItem({
        errorTag: "WORD-FORM",
        isMistake: false,
        isBookmarked: true,
        nextReviewAt: "2026-11-01",
        wrongCount: 10,
      }),
    ];

    const top3 = getTopErrorTags(items, 3, today);
    expect(top3).toHaveLength(3);
    expect(top3.map((entry) => entry.tag)).toEqual(["TOBE-PLUS-VERB", "PP-VS-PS", "SVA-BASIC"]);

    expect(top3[0]).toEqual({
      tag: "TOBE-PLUS-VERB",
      label: ERROR_TAG_META["TOBE-PLUS-VERB"].label,
      shortLabel: ERROR_TAG_META["TOBE-PLUS-VERB"].shortLabel,
      count: 4,
      dueCount: 2,
      recommendedModuleId: "modul-02-to-be-foundations",
    });
    expect(top3[1].count).toBe(5);
    expect(top3[1].dueCount).toBe(1);
    expect(top3[2].count).toBe(2);
    expect(top3[2].dueCount).toBe(1);

    // Asking for 5 includes non-due PASSIVE-VOICE at #4, but still excludes mastered WORD-FORM
    const top5 = getTopErrorTags(items, 5, today);
    expect(top5.map((entry) => entry.tag)).toEqual([
      "TOBE-PLUS-VERB",
      "PP-VS-PS",
      "SVA-BASIC",
      "PASSIVE-VOICE",
    ]);
  });
});
