import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { UPWORD_CURRICULUM } from "@/data/upword-curriculum";
import { EXERCISE_TOPICS } from "@/data/structured-exercises-meta";
import { getFullTopicQuestionPoolAsync } from "@/data/structured-exercises-bank";
import {
  evaluateVocabSizeSession,
  sampleVocabSizeSession,
  VOCAB_SIZE_ALL_ITEMS,
} from "@/data/vocab-size-test";
import {
  QUICK_USAGE_BANK,
  QUICK_USAGE_CATEGORIES,
  sampleQuickUsageQuestions,
} from "@/data/quick-usage-drills";
import { estimateHoursToNextCefr } from "@/lib/roadmapEngine";
import oxfordData from "@/data/oxford-3000-complete.json";

describe("Upword Full Audit Integrity Guards", () => {
  it("has zero duplicate question IDs across all 48 UPWORD_CURRICULUM modules (45 required + 3 optional C1)", () => {
    expect(UPWORD_CURRICULUM).toHaveLength(48);
    expect(UPWORD_CURRICULUM.filter((m) => !m.isOptionalEnrichment)).toHaveLength(45);
    expect(UPWORD_CURRICULUM.filter((m) => m.isOptionalEnrichment)).toHaveLength(3);
    const seen = new Set<string>();
    const duplicates: string[] = [];
    for (const mod of UPWORD_CURRICULUM) {
      for (const q of mod.questions || []) {
        if (seen.has(q.id)) duplicates.push(`${mod.id}:${q.id}`);
        seen.add(q.id);
      }
    }
    expect(duplicates).toEqual([]);
  });

  it("has zero duplicate question IDs across all 24 structured exercise topic pools", async () => {
    const seen = new Set<string>();
    const duplicates: string[] = [];
    for (const topic of EXERCISE_TOPICS) {
      const qs = await getFullTopicQuestionPoolAsync(topic.id);
      for (const q of qs) {
        if (seen.has(q.id)) duplicates.push(`${topic.id}:${q.id}`);
        seen.add(q.id);
      }
    }
    expect(duplicates).toEqual([]);
  });

  it("parses CEFR levels accurately without falling through to C1 on unrecognized strings", () => {
    expect(estimateHoursToNextCefr("CEFR B1").currentCefr).toBe("B1");
    expect(estimateHoursToNextCefr("CEFR B1").nextCefr).toBe("B2");
    expect(estimateHoursToNextCefr("Unassigned", "A1").currentCefr).toBe("A1");
    expect(estimateHoursToNextCefr("Unassigned", "A1").nextCefr).toBe("A2");
    expect(estimateHoursToNextCefr("Foundation", "A1").currentCefr).toBe("A1");
    expect(estimateHoursToNextCefr("Pra-A1").nextCefr).toBe("A1");
    expect(estimateHoursToNextCefr("C1").nextCefr).toBe("C1+ / Band 8.5");
  });

  it("contains zero fake /word/ IPA or template boilerplate sentences in Oxford 3000 dataset", () => {
    const entries = oxfordData as Array<{
      word: string;
      ipa?: string;
      exampleSentence?: string;
      meaningEn?: string;
      collocations?: string[];
    }>;
    let fakeIpa = 0;
    let boilerplateEx = 0;
    let boilerplateMeaning = 0;
    let realIpaCount = 0;

    for (const w of entries) {
      const lw = w.word.trim().toLowerCase();
      const ipa = (w.ipa || "").trim();
      if (ipa) {
        if (ipa.toLowerCase() === `/${lw}/`) fakeIpa += 1;
        else realIpaCount += 1;
      }
      if (/Understanding the usage of ['"].+['"] is essential for CEFR/i.test(w.exampleSentence || "")) {
        boilerplateEx += 1;
      }
      if (/The standard lexical meaning of/i.test(w.meaningEn || "")) {
        boilerplateMeaning += 1;
      }
    }

    expect(fakeIpa).toBe(0);
    expect(boilerplateEx).toBe(0);
    expect(boilerplateMeaning).toBe(0);
    expect(realIpaCount).toBeGreaterThan(2850);
  });

  it("provides a 60-item balanced Vocabulary Level Test pool with 25/50 sampling", () => {
    expect(VOCAB_SIZE_ALL_ITEMS).toHaveLength(60);
    const seen = new Set(VOCAB_SIZE_ALL_ITEMS.map((i) => i.id));
    expect(seen.size).toBe(60);
    for (const item of VOCAB_SIZE_ALL_ITEMS) {
      expect(item.options).toHaveLength(4);
      expect(new Set(item.options).size).toBe(4);
      expect(item.options).toContain(item.correctMeaningId);
    }

    const std = sampleVocabSizeSession("standard");
    const ext = sampleVocabSizeSession("extended");
    expect(std).toHaveLength(25);
    expect(ext).toHaveLength(50);

    const perfectExt = evaluateVocabSizeSession(
      ext,
      Object.fromEntries(ext.map((i) => [i.id, i.correctMeaningId])),
    );
    expect(perfectExt.estimatedWordFamilies).toBe(7000);
    expect(perfectExt.estimatedCefrLexis).toBe("C1");
  });

  it("provides 100 valid Quick Usage & Pattern MCQ drills across all 6 categories without em dashes", () => {
    expect(QUICK_USAGE_CATEGORIES).toHaveLength(6);
    expect(QUICK_USAGE_BANK).toHaveLength(100);
    const ids = new Set<string>();
    for (const q of QUICK_USAGE_BANK) {
      expect(ids.has(q.id), `duplicate ${q.id}`).toBe(false);
      ids.add(q.id);
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size, `duplicate options in ${q.id}`).toBe(4);
      expect(q.options, `correctAnswer missing in ${q.id}`).toContain(q.correctAnswer);
      expect(q.formula.trim().length).toBeGreaterThan(5);
      expect(q.whyRight.trim().length).toBeGreaterThan(10);
      expect(q.prompt).not.toContain("\u2014");
      expect(q.whyRight).not.toContain("\u2014");
    }
    expect(sampleQuickUsageQuestions("since-for-traps", 10)).toHaveLength(10);
    expect(sampleQuickUsageQuestions("all", 30)).toHaveLength(30);
  });

  it("enforces full-bleed Auth/Onboarding top gradient and keyboard-safe bottom sheet layout rules", () => {
    const css = fs.readFileSync(path.resolve(__dirname, "../../index.css"), "utf8");
    expect(css).toContain(".phone.phone-fullbleed::before");
    expect(css).toContain("--vv-keyboard-inset");
    expect(css).toContain(".glass-stage-card");
    expect(css).toContain(".glass-opt-btn");
  });
});
