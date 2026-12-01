import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { UPWORD_CURRICULUM } from "../../data/upword-curriculum";
import { CURRICULUM_META, resolveModuleId } from "../../data/curriculumMeta";
import { ALL_EXERCISES, TRACKS, getLessonBySlug, getTrackBySlug } from "../../data/tracks";
import { STRUCTURED_BANK_PART1 } from "../../data/structured-exercises-bank-part1";
import { STRUCTURED_BANK_PART2 } from "../../data/structured-exercises-bank-part2";
import {
  buildAssessmentBatteryQuestionsAsync,
  buildTopicExerciseQuestionsAsync,
} from "../../data/structured-exercises-bank";
import { EXERCISE_TOPICS } from "../../data/structured-exercises-meta";
import { LISTENING_TRACKS } from "../../data/listening-studio-data";
import { GRADED_INPUT_PASSAGES } from "../../data/graded-input-library";
import { MOCK_EXAMS } from "../../data/mock-exams";
import { MASTERY_UNITS } from "../../data/mastery-units";
import { ieltsLessons } from "../../data/lessons/ielts-lessons";
import { toeflLessons } from "../../data/lessons/toefl-lessons";
import { convertIeltsRawToBand, convertToefl2026ToDualScore } from "../examScoring";
import {
  isOptionOrderLocked,
  shuffleLessonExerciseWithSeed,
  shuffleQuestionOptionsWithSeed,
} from "../optionShuffle";
import { clearQuizDraft, readQuizDraft, writeQuizDraft } from "../quizDraft";
import type { MultipleChoiceExercise } from "../../types/exercise";

function assertBalancedFourSlotCounts(label: string, indices: number[], minShare = 0.2): void {
  const valid = indices.filter((idx) => idx >= 0 && idx < 4);
  expect(valid.length, `${label} must have valid 4-option items`).toBeGreaterThan(0);

  const counts = [0, 0, 0, 0];
  for (const idx of valid) {
    counts[idx] += 1;
  }

  for (let slot = 0; slot < 4; slot++) {
    const share = counts[slot] / valid.length;
    expect(
      share,
      `${label} slot ${String.fromCharCode(65 + slot)} share ${(share * 100).toFixed(1)}% (${counts[slot]}/${valid.length}) fell below ${minShare * 100}%`,
    ).toBeGreaterThanOrEqual(minShare);
  }
}

describe("Curriculum Architecture, Answer-Slot Balance, Score Parity & Dead-Link Integrity", () => {
  it("enforces >= 20% A/B/C/D answer-slot balance across all 6 question banks and zero single-index modules/tracks", () => {
    expect(UPWORD_CURRICULUM).toHaveLength(41);
    expect(CURRICULUM_META).toHaveLength(41);
    expect(TRACKS).toHaveLength(6);

    // 1. Core Roadmap (UPWORD_CURRICULUM)
    const curriculumIndices: number[] = [];
    for (const mod of UPWORD_CURRICULUM) {
      const modIndices: number[] = [];
      for (const q of mod.questions ?? []) {
        if (q.options.length === 4) {
          const idx = q.options.indexOf(q.correctAnswer);
          expect(idx, `Missing correctAnswer in ${mod.id}/${q.id}`).toBeGreaterThanOrEqual(0);
          curriculumIndices.push(idx);
          modIndices.push(idx);
        }
      }
      if (modIndices.length >= 4) {
        expect(
          new Set(modIndices).size,
          `Module ${mod.id} has all ${modIndices.length} answers clustered on a single option index`,
        ).toBeGreaterThan(1);
      }
    }
    assertBalancedFourSlotCounts("UPWORD_CURRICULUM", curriculumIndices);

    // 2. All 6 Specialization & Exam Tracks MCQs
    const allTrackIndices: number[] = [];
    for (const track of TRACKS) {
      const trackIndices: number[] = [];
      for (const lesson of track.lessons) {
        const exercises = ALL_EXERCISES[lesson.id] ?? [];
        for (const ex of exercises) {
          if (ex.type === "multiple-choice" && ex.options.length === 4) {
            const mcq = ex as MultipleChoiceExercise;
            const idx = mcq.options.findIndex((o) => o.id === mcq.correctAnswerId);
            expect(idx, `Missing correctAnswerId in ${lesson.id}/${mcq.id}`).toBeGreaterThanOrEqual(0);
            trackIndices.push(idx);
            allTrackIndices.push(idx);
          }
        }
      }
      expect(trackIndices.length, `Track ${track.id} must include 4-option MCQs`).toBeGreaterThanOrEqual(4);
      expect(
        new Set(trackIndices).size,
        `Track ${track.id} has all ${trackIndices.length} MCQs on a single option index`,
      ).toBeGreaterThan(1);
      assertBalancedFourSlotCounts(`Track ${track.id}`, trackIndices);
    }
    assertBalancedFourSlotCounts("ALL_6_TRACKS_MCQS", allTrackIndices);

    // 3. Structured Exercises Bank (part1 + part2)
    const structuredAll = [...STRUCTURED_BANK_PART1, ...STRUCTURED_BANK_PART2];
    const structuredIndices = structuredAll
      .filter((q) => q.options.length === 4)
      .map((q) => q.correctIndex);
    assertBalancedFourSlotCounts("structured-exercises-bank", structuredIndices);

    // 4. Listening Studio Data
    const listeningIndices = LISTENING_TRACKS.flatMap((t) =>
      t.questions
        .filter((q) => q.options.length === 4)
        .map((q) => q.options.indexOf(q.correctAnswer)),
    );
    assertBalancedFourSlotCounts("listening-studio-data", listeningIndices);

    // 5. Graded Input Library
    const gradedIndices = GRADED_INPUT_PASSAGES.flatMap((p) =>
      p.comprehensionQuestions
        .filter((q) => q.options.length === 4)
        .map((q) => q.options.indexOf(q.correctAnswer)),
    );
    assertBalancedFourSlotCounts("graded-input-library", gradedIndices);

    // 6. Mock Exams mcq-single
    const mockMcqSingleIndices: number[] = [];
    for (const exam of MOCK_EXAMS) {
      for (const sec of exam.sections) {
        for (const q of sec.questions) {
          if (q.itemFormat === "mcq-single" && q.options && q.options.length === 4) {
            const idx = q.options.findIndex(
              (o) => o.id === q.correctAnswer || o.text === q.correctAnswer,
            );
            expect(idx, `Invalid correctAnswer in ${exam.id}/${q.id}`).toBeGreaterThanOrEqual(0);
            mockMcqSingleIndices.push(idx);
          }
        }
      }
    }
    assertBalancedFourSlotCounts("mock-exams mcq-single", mockMcqSingleIndices);
  });

  it("maintains 1:1 score table parity between ielts-01 / toefl-01 lessons and examScoring.ts", () => {
    const ielts01 = ieltsLessons.find((l) => l.id === "ielts-01");
    expect(ielts01).toBeDefined();
    const ieltsContent = ielts01!.sections.map((s) => s.content).join("\n");

    // Verify examScoring anchor math matches lesson prose table rows
    expect(convertIeltsRawToBand(33, 40, "academic-reading")).toBe(7.5);
    expect(convertIeltsRawToBand(34, 40, "academic-reading")).toBe(7.5);
    expect(convertIeltsRawToBand(27, 40, "academic-reading")).toBe(6.5);
    expect(convertIeltsRawToBand(29, 40, "academic-reading")).toBe(6.5);
    expect(convertIeltsRawToBand(34, 40, "gt-reading")).toBe(7.0);
    expect(convertIeltsRawToBand(35, 40, "gt-reading")).toBe(7.0);

    expect(ieltsContent).toMatch(/\|\s*\*\*Band 7\.5\*\*\s*\|\s*33\s*-\s*34\s*\|\s*36\s*\|\s*32\s*-\s*34\s*\|/);
    expect(ieltsContent).toMatch(/\|\s*\*\*Band 7\.0\*\*\s*\|\s*30\s*-\s*32\s*\|\s*34\s*-\s*35\s*\|\s*30\s*-\s*31\s*\|/);
    expect(ieltsContent).toMatch(/\|\s*\*\*Band 6\.5\*\*\s*\|\s*27\s*-\s*29\s*\|\s*32\s*-\s*33\s*\|\s*26\s*-\s*29\s*\|/);

    const toefl01 = toeflLessons.find((l) => l.id === "toefl-01");
    expect(toefl01).toBeDefined();
    const toeflContent = toefl01!.sections.map((s) => s.content).join("\n");

    expect(convertToefl2026ToDualScore(114, 120).band1to6).toBe(6.0);
    expect(convertToefl2026ToDualScore(107, 120).band1to6).toBe(5.5);
    expect(convertToefl2026ToDualScore(95, 120).band1to6).toBe(5.0);
    expect(convertToefl2026ToDualScore(86, 120).band1to6).toBe(4.5);
    expect(convertToefl2026ToDualScore(72, 120).band1to6).toBe(4.0);

    expect(toeflContent).toMatch(/\|\s*\*\*Band 6\.0\*\*\s*\|\s*114\s*-\s*120\s*\|/);
    expect(toeflContent).toMatch(/\|\s*\*\*Band 5\.5\*\*\s*\|\s*107\s*-\s*113\s*\|/);
    expect(toeflContent).toMatch(/\|\s*\*\*Band 5\.0\*\*\s*\|\s*95\s*-\s*106\s*\|/);
    expect(toeflContent).toMatch(/\|\s*\*\*Band 4\.5\*\*\s*\|\s*86\s*-\s*94\s*\|/);
    expect(toeflContent).toMatch(/\|\s*\*\*Band 4\.0\*\*\s*\|\s*72\s*-\s*85\s*\|/);
  });

  it("guarantees zero dead links across MASTERY_UNITS, EXERCISE_TOPICS, and legacy conversation-english slugs", () => {
    const activeModuleIds = new Set(UPWORD_CURRICULUM.map((m) => m.id));
    const activeMetaIds = new Set(CURRICULUM_META.map((m) => m.id));
    expect(activeModuleIds).toEqual(activeMetaIds);

    for (const unit of MASTERY_UNITS) {
      const resolvedModId = resolveModuleId(unit.referenceModuleId);
      expect(
        activeModuleIds.has(resolvedModId),
        `MASTERY_UNITS[${unit.id}] referenceModuleId "${unit.referenceModuleId}" (resolved "${resolvedModId}") does not exist in active UPWORD_CURRICULUM`,
      ).toBe(true);

      if (unit.referenceTrackSlug) {
        const track = getTrackBySlug(unit.referenceTrackSlug);
        expect(
          track,
          `MASTERY_UNITS[${unit.id}] referenceTrackSlug "${unit.referenceTrackSlug}" failed to resolve`,
        ).toBeDefined();

        if (unit.referenceLessonSlug) {
          const lessonBundle = getLessonBySlug(unit.referenceTrackSlug, unit.referenceLessonSlug);
          expect(
            lessonBundle,
            `MASTERY_UNITS[${unit.id}] lesson link "${unit.referenceTrackSlug}/${unit.referenceLessonSlug}" failed to resolve`,
          ).not.toBeNull();
        }
      }
    }

    for (const topic of EXERCISE_TOPICS) {
      expect(
        topic.curriculumModuleIds.length,
        `EXERCISE_TOPICS[${topic.id}] must link to at least 1 active curriculum module`,
      ).toBeGreaterThan(0);
      for (const modId of topic.curriculumModuleIds) {
        expect(
          activeMetaIds.has(modId),
          `EXERCISE_TOPICS[${topic.id}] references missing module "${modId}"`,
        ).toBe(true);
      }
    }

    const legacyResolved = getLessonBySlug(
      "conversation-english",
      "everyday-introductions-and-small-talk",
    );
    expect(legacyResolved).not.toBeNull();
    expect(legacyResolved?.track.slug).toBe("pronunciation-speaking");
    expect(legacyResolved?.lesson).toBeDefined();
  });

  it("reconstructs exact draft questionIds and keeps optionShuffle aligned with fourLayer & locked items", async () => {
    const initialSample = await buildTopicExerciseQuestionsAsync("ex-zero-pronouns-tobe", 5);
    expect(initialSample.length).toBeGreaterThanOrEqual(4);
    const savedIds = [...initialSample.map((q) => q.id)].reverse();

    const resumedSample = await buildTopicExerciseQuestionsAsync(
      "ex-zero-pronouns-tobe",
      5,
      savedIds,
    );
    expect(resumedSample.map((q) => q.id)).toEqual(savedIds);

    const batteryInitial = await buildAssessmentBatteryQuestionsAsync("assess-foundation-a1-a2", 6);
    const batterySavedIds = [...batteryInitial.map((q) => q.id)].reverse();
    const batteryResumed = await buildAssessmentBatteryQuestionsAsync(
      "assess-foundation-a1-a2",
      6,
      batterySavedIds,
    );
    expect(batteryResumed.map((q) => q.id)).toEqual(batterySavedIds);

    const shuffledSample = resumedSample.map((q) => shuffleQuestionOptionsWithSeed(q, 20261201));
    for (let i = 0; i < resumedSample.length; i++) {
      const shuffledA = shuffledSample[i];
      const shuffledB = shuffleQuestionOptionsWithSeed(resumedSample[i], 20261201);
      expect(shuffledA.options).toEqual(shuffledB.options);
      expect(shuffledA.options).toContain(shuffledA.correctAnswer);
      if (shuffledA.fourLayer?.optionBreakdown?.length === shuffledA.options.length) {
        expect(shuffledA.fourLayer.optionBreakdown.map((b) => b.option)).toEqual(shuffledA.options);
      }
    }

    if (typeof window !== "undefined" && window.localStorage) {
      clearQuizDraft();
      writeQuizDraft({
        ownerId: "integrity-user",
        session: {
          source: "exercise",
          category: "Pronouns & To Be",
          title: "Pronouns & To Be",
          questions: shuffledSample,
          timeLimitMinutes: 10,
          topicId: "ex-zero-pronouns-tobe",
        },
        currentIndex: 1,
        answers: shuffledSample.map(() => null),
        flagged: [],
        startedAt: Date.now(),
        timeLeftSeconds: 540,
        attemptSeed: 20261201,
        questionIds: savedIds,
        savedAt: Date.now(),
      });
      const restored = readQuizDraft("integrity-user");
      expect(restored?.attemptSeed).toBe(20261201);
      expect(restored?.questionIds).toEqual(savedIds);
      expect(restored?.session.questions.map((q) => q.id)).toEqual(savedIds);
      clearQuizDraft();
    }

    // Locked SWE Part B [A]..[D] options never permute
    expect(isOptionOrderLocked(["[A] are", "[B] was", "[C] were", "[D] been"])).toBe(true);
    const sampleMcq: MultipleChoiceExercise = {
      id: "itp-lock-check",
      lessonId: "itp-06",
      type: "multiple-choice",
      title: "SWE Part B Lock Check",
      instruction: "Identify the error.",
      question: "The results [A] was [B] published [C] clearly [D] yesterday.",
      options: [
        { id: "a", text: "[A] was", explanation: "Plural subject requires were." },
        { id: "b", text: "[B] published", explanation: "Passive participle is valid." },
        { id: "c", text: "[C] clearly", explanation: "Adverb modifying published is valid." },
        { id: "d", text: "[D] yesterday", explanation: "Past time marker is valid." },
      ],
      correctAnswerId: "a",
      points: 10,
    };
    expect(shuffleLessonExerciseWithSeed(sampleMcq, 99999).options.map((o) => o.id)).toEqual([
      "a",
      "b",
      "c",
      "d",
    ]);
  });

  it("contains ZERO em dashes (U+2014) across upword-curriculum.ts, src/data/lessons/*.ts, and LessonView.tsx", () => {
    const appRoot = path.resolve(__dirname, "../../..");
    const lessonsDir = path.join(appRoot, "src/data/lessons");
    const lessonFiles = fs
      .readdirSync(lessonsDir)
      .filter((f) => f.endsWith(".ts"))
      .map((f) => path.join("src/data/lessons", f));

    const targets = [
      "src/data/upword-curriculum.ts",
      "src/components/studios/LessonView.tsx",
      ...lessonFiles,
    ];

    for (const rel of targets) {
      const fullPath = path.join(appRoot, rel);
      const src = fs.readFileSync(fullPath, "utf8");
      expect(src.includes("\u2014"), `Found em dash (U+2014) in ${rel}`).toBe(false);
    }
  });
});
