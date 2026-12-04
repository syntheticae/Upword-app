import { describe, expect, it } from "vitest";
import ieltsRaw from "@/data/ielts-vocab-complete.json";
import {
  buildClozeExample,
  buildEnglishWordHint,
  buildVocabQuizSession,
  checkEnglishWordTyping,
  compactVocabMeaning,
  loadIeltsVocabulary,
  type IeltsSkill,
  type IeltsVocabWord,
} from "@/data/ielts-vocab";

describe("IELTS High-Frequency Vocabulary Integrity & Quiz Engine", () => {
  const entries = ieltsRaw as unknown as IeltsVocabWord[];

  it("contains exactly 1,000 unique IELTS entries with valid schema, skills, and CEFR spread", () => {
    expect(entries).toHaveLength(1000);

    const seenIds = new Set<string>();
    const seenWords = new Set<string>();
    const skillCounts: Record<IeltsSkill, number> = {
      reading: 0,
      listening: 0,
      writing: 0,
    };
    const cefrCounts: Record<string, number> = { B1: 0, B2: 0, C1: 0, C2: 0 };

    for (let idx = 0; idx < entries.length; idx += 1) {
      const item = entries[idx];
      const expectedId = `ielts-${String(idx + 1).padStart(4, "0")}`;
      expect(item.id).toBe(expectedId);
      expect(seenIds.has(item.id)).toBe(false);
      seenIds.add(item.id);

      const normWord = item.word.trim().toLowerCase();
      expect(normWord.length).toBeGreaterThanOrEqual(2);
      expect(seenWords.has(normWord)).toBe(false);
      seenWords.add(normWord);

      expect(["B1", "B2", "C1", "C2"]).toContain(item.cefr);
      cefrCounts[item.cefr] = (cefrCounts[item.cefr] || 0) + 1;

      expect(Array.isArray(item.skills)).toBe(true);
      expect(item.skills.length).toBeGreaterThanOrEqual(1);
      for (const sk of item.skills) {
        expect(["reading", "listening", "writing"]).toContain(sk);
        skillCounts[sk] += 1;
      }

      expect(item.topic.trim().length).toBeGreaterThan(0);
      expect(item.partOfSpeech.trim().length).toBeGreaterThan(0);
      expect(item.ipa.trim().length).toBeGreaterThan(0);
      expect(item.meaningId.trim().length).toBeGreaterThan(0);
      expect(item.meaningEn.trim().length).toBeGreaterThan(0);
      expect(item.exampleSentence.trim().length).toBeGreaterThan(8);
      expect(Array.isArray(item.synonyms) && item.synonyms.length >= 1).toBe(true);
      expect(Array.isArray(item.collocations) && item.collocations.length >= 1).toBe(true);
      expect(Array.isArray(item.acceptableAnswers) && item.acceptableAnswers.length >= 1).toBe(true);
    }

    expect(skillCounts.reading).toBeGreaterThanOrEqual(300);
    expect(skillCounts.listening).toBeGreaterThanOrEqual(300);
    expect(skillCounts.writing).toBeGreaterThanOrEqual(300);
    expect(cefrCounts.B2 + cefrCounts.C1).toBeGreaterThanOrEqual(500);
  });

  it("contains zero em/en dashes, zero fake /word/ IPA, and zero boilerplate sentences", () => {
    const violations: string[] = [];
    for (const item of entries) {
      const joined = [
        item.word,
        item.ipa,
        item.meaningId,
        item.meaningEn,
        item.exampleSentence,
        item.topic,
        ...item.synonyms,
        ...item.collocations,
      ].join(" | ");

      if (/[\u2014\u2013]/.test(joined)) {
        violations.push(`dash:${item.id}`);
      }
      if (item.ipa.toLowerCase() === `/${item.word.trim().toLowerCase()}/`) {
        violations.push(`fake-ipa:${item.id}`);
      }
      if (
        /Understanding the usage of/i.test(item.exampleSentence) ||
        /The standard lexical meaning of/i.test(item.meaningEn)
      ) {
        violations.push(`boilerplate:${item.id}`);
      }
    }
    expect(violations).toEqual([]);
  });

  it("loads async vocabulary bundle and validates English typing grader, cloze builder, and letter hints", async () => {
    const loaded = await loadIeltsVocabulary();
    expect(loaded).toHaveLength(1000);

    expect(checkEnglishWordTyping("  MITIGATE ", { word: "mitigate" }).isCorrect).toBe(true);
    expect(
      checkEnglishWordTyping("analyse", { word: "analyze", spellingVariants: ["analyse"] }).isCorrect,
    ).toBe(true);
    expect(checkEnglishWordTyping("optimisation", { word: "optimization" }).isCorrect).toBe(true);
    expect(checkEnglishWordTyping("a", { word: "analyze" }).isCorrect).toBe(false);
    expect(checkEnglishWordTyping("wrong", { word: "mitigate" }).isCorrect).toBe(false);

    const shortHint = buildEnglishWordHint("bias");
    expect(shortHint).toContain("4 huruf");
    expect(shortHint).not.toMatch(/\ba_/);

    const longHint = buildEnglishWordHint("mitigate");
    expect(longHint.startsWith("m ")).toBe(true);
    expect(longHint).toContain("(8 huruf)");

    const cloze = buildClozeExample(
      "Governments should mitigate flood risks before monsoon season.",
      "mitigate",
    );
    expect(cloze).toBe("Governments should _____ flood risks before monsoon season.");
    expect(compactVocabMeaning("mengurangi, meredakan, meringankan")).toBe("mengurangi, meredakan");
  });

  it("builds 4-option MCQ/Typing sessions across all IELTS skills without synonym distractors", () => {
    const skills: Array<"all" | IeltsSkill> = ["all", "reading", "listening", "writing"];
    const directions: Array<"en-id" | "id-en"> = ["en-id", "id-en"];

    for (const skill of skills) {
      for (const dir of directions) {
        const session = buildVocabQuizSession(entries, {}, "all", 15, dir, {
          skillFilter: skill,
        });
        expect(session).toHaveLength(15);

        for (const q of session) {
          if (skill !== "all") {
            expect(q.word.skills).toContain(skill);
          }
          expect(q.options).toHaveLength(4);
          expect(new Set(q.options).size).toBe(4);
          expect(q.options).toContain(q.correctOption);

          if (dir === "id-en") {
            const forbidden = new Set([
              ...q.word.synonyms.map((s) => s.trim().toLowerCase()),
              ...(q.word.spellingVariants || []).map((v) => v.trim().toLowerCase()),
            ]);
            for (const opt of q.options) {
              if (opt === q.correctOption) continue;
              expect(forbidden.has(opt.trim().toLowerCase())).toBe(false);
            }
          }
        }
      }
    }
  });
});
