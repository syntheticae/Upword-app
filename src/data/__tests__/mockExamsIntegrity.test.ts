import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  IELTS_SCORE_TABLE,
  MOCK_EXAMS,
  SAMPLE_MOCK_EXAMS,
  calculateIELTSBand,
  calculateTOEFL2026Band,
  calculateTOEFLScore,
  getMockExamsByType,
} from "../mock-exams";
import { IELTS_READING_QUESTIONS } from "../ielts-reading-practice";
import { ieltsExercises, ieltsLessons } from "../lessons/ielts-lessons";
import { toeflExercises, toeflLessons } from "../lessons/toefl-lessons";
import { toeflItpExercises, toeflItpLessons } from "../lessons/toefl-itp-lessons";
import { estimateListeningBand } from "../listening-studio-data";
import { gradeIeltsGapFill } from "../../lib/examScoring";

function countWords(text: string): number {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

describe("Mock Exams, Practice, TOEFL Exercises & Listening Data Integrity", () => {
  it("exposes backward-compatible exports and delegates scoring cleanly to examScoring", () => {
    expect(MOCK_EXAMS).toBe(SAMPLE_MOCK_EXAMS);
    expect(IELTS_SCORE_TABLE.length).toBeGreaterThanOrEqual(10);

    expect(calculateIELTSBand(0).bandScore).toBe(0);
    expect(calculateIELTSBand(40).bandScore).toBe(9.0);
    expect(calculateIELTSBand(30).bandScore).toBe(7.0);

    const t26Top = calculateTOEFL2026Band(20, 20);
    expect(t26Top.band1to6).toBe(6.0);
    expect(t26Top.legacyScore120).toBe(120);
    expect(t26Top.cefr).toBe("C2");

    const t26LowerCapped = calculateTOEFL2026Band(20, 20, "lower");
    expect(t26LowerCapped.band1to6).toBeLessThanOrEqual(4.0);

    const legacyWrapper = calculateTOEFLScore(18, 20);
    expect(legacyWrapper.band1to6).toBeGreaterThanOrEqual(5.0);
    expect(legacyWrapper.scoreOutOf120).toBeGreaterThanOrEqual(95);
  });

  it("ships 3 IELTS Academic, 3 TOEFL iBT 2026 adaptive, and 2 TOEFL ITP Level 1 packs", () => {
    expect(SAMPLE_MOCK_EXAMS).toHaveLength(8);
    expect(getMockExamsByType("ielts")).toHaveLength(3);
    expect(getMockExamsByType("toefl")).toHaveLength(3);
    expect(getMockExamsByType("toefl-itp")).toHaveLength(2);

    // Every IELTS pack has 2 passages (450-650 words), 18 questions, and mixed official item formats
    for (const exam of getMockExamsByType("ielts")) {
      expect(exam.sections).toHaveLength(2);
      expect(exam.title).not.toMatch(/\d+\s*Kata/i);
      expect(exam.description).not.toMatch(/\d+\s*Kata/i);

      const allQs = exam.sections.flatMap((s) => s.questions);
      expect(allQs.length).toBeGreaterThanOrEqual(16);
      expect(allQs.length).toBeLessThanOrEqual(20);
      expect(exam.totalQuestions).toBe(allQs.length);

      const formats = new Set(allQs.map((q) => q.itemFormat));
      expect(formats.has("tfng")).toBe(true);
      expect(formats.has("ynng")).toBe(true);
      expect(formats.has("matching")).toBe(true);
      expect(formats.has("gap-fill")).toBe(true);
      expect(formats.has("mcq-multi")).toBe(true);
      expect(formats.has("mcq-single")).toBe(true);

      for (const sec of exam.sections) {
        expect(sec.passage).toBeDefined();
        const words = countWords(sec.passage!.text);
        expect(sec.passage!.wordCount).toBe(words);
        expect(words).toBeGreaterThanOrEqual(450);
        expect(words).toBeLessThanOrEqual(650);
      }
    }

    // Every TOEFL iBT 2026 pack has M1 routing, M2 Lower, M2 Upper, and Writing Build a Sentence
    for (const exam of getMockExamsByType("toefl")) {
      const stages = exam.sections.map((s) => s.moduleStage);
      expect(stages).toContain("m1");
      expect(stages).toContain("m2-lower");
      expect(stages).toContain("m2-upper");

      const m1 = exam.sections.find((s) => s.moduleStage === "m1")!;
      expect(m1.questions.some((q) => q.itemFormat === "complete-words")).toBe(true);
      expect(m1.questions.some((q) => q.questionTypeLabel === "Read in Daily Life")).toBe(true);
      expect(m1.questions.some((q) => q.questionTypeLabel === "Read an Academic Passage")).toBe(true);

      const buildSec = exam.sections.find((s) =>
        s.questions.every((q) => q.itemFormat === "build-sentence"),
      );
      expect(buildSec).toBeDefined();
      expect(buildSec!.questions.length).toBeGreaterThanOrEqual(4);
    }

    // Every TOEFL ITP pack has 20 4-option SWE items + 2 Reading passages (12 MCQs)
    const itpPacks = getMockExamsByType("toefl-itp");
    let totalSwe = 0;
    for (const exam of itpPacks) {
      const sweSec = exam.sections[0];
      expect(sweSec.questions).toHaveLength(20);
      totalSwe += sweSec.questions.length;
      for (const q of sweSec.questions) {
        expect(q.options).toHaveLength(4);
        expect(q.itemFormat).toBe("mcq-single");
      }
      const writtenExpr = sweSec.questions.filter((q) => q.questionTypeLabel === "Written Expression");
      expect(writtenExpr.length).toBeGreaterThanOrEqual(10);
      for (const q of writtenExpr) {
        expect(q.prompt).toContain("[A]");
        expect(q.prompt).toContain("[B]");
        expect(q.prompt).toContain("[C]");
        expect(q.prompt).toContain("[D]");
      }
      const readingQs = exam.sections.slice(1).flatMap((s) => s.questions);
      expect(readingQs.length).toBeGreaterThanOrEqual(10);
    }
    expect(totalSwe).toBe(40);
  });

  it("verifies EVERY Reading evidenceQuote is an exact verbatim substring of its passage", () => {
    const missing: string[] = [];
    const mismatches: string[] = [];

    for (const exam of SAMPLE_MOCK_EXAMS) {
      for (const section of exam.sections) {
        if (!section.passage) continue;
        expect(section.passage.wordCount).toBe(countWords(section.passage.text));

        for (const q of section.questions) {
          if (q.section !== "reading" || q.itemFormat === "complete-words") continue;
          if (!q.evidenceQuote || !q.evidenceQuote.trim()) {
            missing.push(`${exam.id}/${q.id}`);
            continue;
          }
          if (!section.passage.text.includes(q.evidenceQuote)) {
            mismatches.push(`${exam.id}/${q.id}: "${q.evidenceQuote}"`);
          }
        }
      }
    }

    expect(missing).toEqual([]);
    expect(mismatches).toEqual([]);
  });

  it("validates every gap-fill, mcq-multi, complete-words, and build-sentence item contract", () => {
    for (const exam of SAMPLE_MOCK_EXAMS) {
      for (const section of exam.sections) {
        for (const q of section.questions) {
          if (q.itemFormat === "gap-fill") {
            expect(q.acceptedAnswers && q.acceptedAnswers.length > 0).toBe(true);
            for (const ans of q.acceptedAnswers!) {
              const graded = gradeIeltsGapFill(ans, q.acceptedAnswers!, q.maxWords);
              expect(graded.isCorrect, `gap-fill ${q.id} failed for "${ans}"`).toBe(true);
              expect(graded.wordCountExceeded, `gap-fill ${q.id} exceeded maxWords for "${ans}"`).toBe(false);
            }
          }

          if (q.itemFormat === "mcq-multi") {
            expect(q.options && q.options.length >= 4).toBe(true);
            expect(q.multiCorrectIndices && q.multiCorrectIndices.length === 2).toBe(true);
            const expectedIds = q.multiCorrectIndices!.map((idx) => q.options![idx].id);
            expect(q.correctAnswer).toEqual(expectedIds);
          }

          if (q.itemFormat === "complete-words") {
            expect(q.cTestParagraph).toBeTruthy();
            expect(q.cTestBlanks && q.cTestBlanks.length >= 5).toBe(true);
            for (const blank of q.cTestBlanks!) {
              expect(q.cTestParagraph).toContain(`{{${blank.id}}}`);
              expect(blank.prefix.length).toBeGreaterThanOrEqual(2);
              expect(blank.answers.length).toBeGreaterThanOrEqual(1);
            }
          }

          if (q.itemFormat === "build-sentence") {
            expect(q.acceptedSentence).toBeTruthy();
            expect(q.wordTiles && q.wordTiles.length >= 5).toBe(true);
            const expectedSorted = [...q.acceptedSentence!.split(" ")].sort();
            const tilesSorted = [...q.wordTiles!].sort();
            expect(tilesSorted, `build-sentence ${q.id} tile mismatch`).toEqual(expectedSorted);
            expect(q.wordTiles!.join(" "), `build-sentence ${q.id} not scrambled`).not.toBe(
              q.acceptedSentence,
            );
          }
        }
      }
    }
  });

  it("accepts both 'pumped hydro' and 'pumped hydro storage' for IELTS Reading sc-03 and all sc-01..sc-05 variants", () => {
    const sc03 = IELTS_READING_QUESTIONS.find((q) => q.id === "sc-03");
    expect(sc03).toBeDefined();
    expect(sc03?.acceptedAnswers).toContain("pumped hydro");
    expect(sc03?.acceptedAnswers).toContain("pumped hydro storage");
    expect(gradeIeltsGapFill("pumped hydro", sc03!.acceptedAnswers!, sc03!.maxWords).isCorrect).toBe(true);
    expect(
      gradeIeltsGapFill("pumped hydro storage", sc03!.acceptedAnswers!, sc03!.maxWords).isCorrect,
    ).toBe(true);

    const completionQs = IELTS_READING_QUESTIONS.filter((q) => q.type === "SentenceCompletion");
    expect(completionQs).toHaveLength(5);
    for (const q of completionQs) {
      expect(q.acceptedAnswers && q.acceptedAnswers.length >= 1).toBe(true);
      expect(gradeIeltsGapFill(q.correctAnswer, q.acceptedAnswers!, q.maxWords).isCorrect).toBe(true);
    }
  });

  it("populates 8 units and 32 exercises each across TOEFL iBT 2026, IELTS Band 7.0+, and TOEFL ITP Level 1 tracks", () => {
    expect(toeflLessons).toHaveLength(8);
    let toeflTotal = 0;
    for (const lesson of toeflLessons) {
      const list = toeflExercises[lesson.id];
      expect(list, `Missing exercises for ${lesson.id}`).toBeDefined();
      expect(list.length).toBeGreaterThanOrEqual(4);
      toeflTotal += list.length;
    }
    expect(toeflTotal).toBe(32);

    expect(ieltsLessons).toHaveLength(8);
    let ieltsTotal = 0;
    for (const lesson of ieltsLessons) {
      const list = ieltsExercises[lesson.id];
      expect(list, `Missing exercises for ${lesson.id}`).toBeDefined();
      expect(list.length).toBeGreaterThanOrEqual(4);
      ieltsTotal += list.length;
    }
    expect(ieltsTotal).toBe(32);

    expect(toeflItpLessons).toHaveLength(8);
    let itpTotal = 0;
    for (const lesson of toeflItpLessons) {
      const list = toeflItpExercises[lesson.id];
      expect(list, `Missing exercises for ${lesson.id}`).toBeDefined();
      expect(list.length).toBeGreaterThanOrEqual(4);
      itpTotal += list.length;
    }
    expect(itpTotal).toBe(32);
  });

  it("maps listening band estimator accurately to Band 9.0 (IELTS) and dual 1-6 / 0-120 (TOEFL)", () => {
    expect(estimateListeningBand(5, 5, "ielts")).toBe("IELTS Listening Band 9.0");
    expect(estimateListeningBand(0, 5, "ielts")).toBe("IELTS Listening Band 0.0");
    expect(estimateListeningBand(5, 5, "toefl")).toBe("TOEFL Listening Band 6.0 / Transisi 120/120");
    expect(estimateListeningBand(0, 5, "toefl")).toBe("TOEFL Listening Band 1.0 / Transisi 0/120");
  });

  it("contains ZERO em dashes (U+2014) across all authored exam data files", () => {
    const appRoot = path.resolve(__dirname, "../../..");
    const files = [
      "src/types/exam.ts",
      "src/data/mock-exams.ts",
      "src/data/ielts-reading-practice.ts",
      "src/data/lessons/ielts-lessons.ts",
      "src/data/lessons/toefl-lessons.ts",
      "src/data/lessons/toefl-itp-lessons.ts",
      "src/data/listening-studio-data.ts",
      "src/data/__tests__/mockExamsIntegrity.test.ts",
    ];
    for (const rel of files) {
      const src = fs.readFileSync(path.join(appRoot, rel), "utf8");
      expect(src.includes("\u2014"), `Found em dash in ${rel}`).toBe(false);
    }
  });
});
