import { describe, expect, it } from "vitest";
import { UPWORD_CURRICULUM } from "@/data/upword-curriculum";
import { EXERCISE_TOPICS } from "@/data/structured-exercises-meta";
import { getFullTopicQuestionPoolAsync } from "@/data/structured-exercises-bank";
import { estimateHoursToNextCefr } from "@/lib/roadmapEngine";
import oxfordData from "@/data/oxford-3000-complete.json";

describe("Upword Full Audit Integrity Guards", () => {
  it("has zero duplicate question IDs across all 44 UPWORD_CURRICULUM modules", () => {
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
});
