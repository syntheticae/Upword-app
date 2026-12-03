import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { UPWORD_CURRICULUM, type CurriculumErrorTag } from "../../data/upword-curriculum";
import {
  CURRICULUM_META,
  LEGACY_MODULE_CREDIT_ALIASES,
  LEGACY_MODULE_REDIRECT_ONLY,
  OPTIONAL_ENRICHMENT_COUNT,
  RELOCATED_MODULE_TO_LESSON_SLUG,
  REQUIRED_CURRICULUM_META,
  ROADMAP_PHASES,
  normalizeActiveCompletedLessons,
  normalizeActiveCompletedTopics,
  resolveModuleId,
} from "../../data/curriculumMeta";
import { ALL_EXERCISES, TRACKS, getLessonBySlug, getTrackBySlug } from "../../data/tracks";
import { STRUCTURED_BANK_PART1 } from "../../data/structured-exercises-bank-part1";
import { STRUCTURED_BANK_PART2 } from "../../data/structured-exercises-bank-part2";
import {
  buildAssessmentBatteryQuestionsAsync,
  buildTopicExerciseQuestionsAsync,
} from "../../data/structured-exercises-bank";
import {
  ASSESSMENT_BATTERIES,
  EXERCISE_DOMAINS,
  EXERCISE_TOPICS,
} from "../../data/structured-exercises-meta";
import { LISTENING_TRACKS } from "../../data/listening-studio-data";
import { GRADED_INPUT_PASSAGES } from "../../data/graded-input-library";
import { MOCK_EXAMS } from "../../data/mock-exams";
import { MASTERY_STAGES, MASTERY_UNITS } from "../../data/mastery-units";
import { ieltsLessons } from "../../data/lessons/ielts-lessons";
import { toeflLessons } from "../../data/lessons/toefl-lessons";
import { convertIeltsRawToBand, convertToefl2026ToDualScore } from "../examScoring";
import { ERROR_TAG_META } from "../mistakeBankService";
import {
  CURRENT_ROADMAP_VERSION,
  generateRoadmap,
  reconcilePersistedRoadmap,
  type VersionedUserRoadmapProgress,
} from "../roadmapEngine";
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
    expect(UPWORD_CURRICULUM).toHaveLength(48);
    expect(CURRICULUM_META).toHaveLength(48);
    expect(REQUIRED_CURRICULUM_META).toHaveLength(45);
    expect(OPTIONAL_ENRICHMENT_COUNT).toBe(3);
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

  it("Wave 0 Credibility Guard: contains ZERO inflated scoring claims, archaic titles, or misleading copy across curriculum and core screens", () => {
    const appRoot = path.resolve(__dirname, "../../..");
    const targets = [
      "src/data/upword-curriculum.ts",
      "src/data/curriculumMeta.ts",
      "src/screens/LearnScreen.tsx",
      "src/screens/HomeScreen.tsx",
      "src/components/studios/ModulesView.tsx",
    ];
    const forbiddenPatterns: ReadonlyArray<{ label: string; regex: RegExp }> = [
      { label: "syarat mutlak", regex: /syarat mutlak/i },
      { label: "pemotongan ... band", regex: /pemotongan[^\n]{0,40}band/i },
      { label: "Band 5.5", regex: /Band\s+5\.5/i },
      { label: "Band 6.5 - 7.0", regex: /Band\s+6\.5\s*-\s*7\.0/i },
      { label: "TOEFL 110/120 claim", regex: /TOEFL[^\n]{0,20}(110|120)/i },
      { label: "primary investigator", regex: /primary investigator/i },
      { label: "Pronoun Declension", regex: /Pronoun Declension/i },
      { label: "tanpa pengulangan", regex: /tanpa pengulangan/i },
    ];

    const violations: string[] = [];
    for (const rel of targets) {
      const src = fs.readFileSync(path.join(appRoot, rel), "utf8");
      for (const { label, regex } of forbiddenPatterns) {
        const match = src.match(regex);
        if (match) {
          violations.push(`${rel}: matched "${label}" ("${match[0]}")`);
        }
      }
    }

    expect(violations).toEqual([]);
  });

  it("Wave 1 Production & ErrorTag Guard: enforces 100% valid errorTag, acceptedFixes, and 3-check freeProductionPrompt coverage", () => {
    const validTags = new Set(Object.keys(ERROR_TAG_META));

    for (const mod of UPWORD_CURRICULUM) {
      expect(mod.freeProductionPrompt, `Missing freeProductionPrompt in ${mod.id}`).toBeDefined();
      expect(
        mod.freeProductionPrompt?.instruction.trim().length,
        `Empty freeProductionPrompt.instruction in ${mod.id}`,
      ).toBeGreaterThan(10);
      expect(
        mod.freeProductionPrompt?.exampleStarter.trim().length,
        `Empty freeProductionPrompt.exampleStarter in ${mod.id}`,
      ).toBeGreaterThan(3);
      expect(
        mod.freeProductionPrompt?.targetSentenceCount,
        `Invalid targetSentenceCount in ${mod.id}`,
      ).toBeGreaterThanOrEqual(1);
      expect(
        mod.freeProductionPrompt?.rubricChecks,
        `freeProductionPrompt.rubricChecks must have exactly 3 items in ${mod.id}`,
      ).toHaveLength(3);
      for (const check of mod.freeProductionPrompt?.rubricChecks ?? []) {
        expect(check.trim().length, `Empty rubric check in ${mod.id}`).toBeGreaterThan(5);
      }

      expect(mod.questions.length, `No questions in ${mod.id}`).toBeGreaterThan(0);
      for (const q of mod.questions) {
        expect(
          Boolean(q.errorTag && validTags.has(q.errorTag)),
          `Invalid or missing errorTag "${String(q.errorTag)}" in ${mod.id}/${q.id}`,
        ).toBe(true);
      }

      expect(mod.errorCorrectionTasks.length, `No errorCorrectionTasks in ${mod.id}`).toBeGreaterThan(0);
      for (const task of mod.errorCorrectionTasks) {
        expect(
          Boolean(task.errorTag && validTags.has(task.errorTag)),
          `Invalid or missing errorTag "${String(task.errorTag)}" in ${mod.id}/${task.id}`,
        ).toBe(true);
        expect(
          Array.isArray(task.acceptedFixes) && task.acceptedFixes.length > 0,
          `Missing non-empty acceptedFixes in ${mod.id}/${task.id}`,
        ).toBe(true);
        for (const fix of task.acceptedFixes ?? []) {
          expect(fix.trim().length, `Empty acceptedFix in ${mod.id}/${task.id}`).toBeGreaterThan(0);
        }
      }
    }
  });

  it("Wave 2 Spiral Curriculum, A1-A2 De-Jargonization & Roadmap v2/v3->v4 Reconciliation Guard", () => {
    expect(UPWORD_CURRICULUM).toHaveLength(48);
    expect(CURRICULUM_META).toHaveLength(48);
    expect(REQUIRED_CURRICULUM_META).toHaveLength(45);
    expect(OPTIONAL_ENRICHMENT_COUNT).toBe(3);
    expect(ROADMAP_PHASES.map((p) => p.moduleIds.length)).toEqual([10, 12, 9, 10, 7]);

    const optionalMods = UPWORD_CURRICULUM.filter((m) => m.isOptionalEnrichment);
    const optionalIds = optionalMods.map((m) => m.id).sort();
    const expectedOptionalIds = [
      "modul-34-subjunctive-and-inversion",
      "modul-c1-causatives-clefts",
      "modul-c1-absolute-register",
    ].sort();
    expect(optionalIds).toEqual(expectedOptionalIds);
    expect(optionalMods.every((m) => m.stageNumber === 5)).toBe(true);
    expect(UPWORD_CURRICULUM.filter((m) => !m.isOptionalEnrichment)).toHaveLength(45);
    expect(
      CURRICULUM_META.filter((m) => m.isOptionalEnrichment)
        .map((m) => m.id)
        .sort(),
    ).toEqual(expectedOptionalIds);
    expect(
      CURRICULUM_META.filter((m) => m.isOptionalEnrichment).every((m) => m.cefrBand === "C1"),
    ).toBe(true);

    // Spiral prerequisite order: Prologs open A1, and Have/Has/Had comes strictly before Present Dimensions
    const curriculumIds = UPWORD_CURRICULUM.map((m) => m.id);
    const metaIds = CURRICULUM_META.map((m) => m.id);
    expect(curriculumIds[0]).toBe("modul-a1-prolog-grammar-map");
    expect(curriculumIds[1]).toBe("modul-a1-prolog-tenses-map");
    expect(curriculumIds.indexOf("modul-03-have-has-had-mastery")).toBeGreaterThanOrEqual(0);
    expect(curriculumIds.indexOf("modul-03-have-has-had-mastery")).toBeLessThan(
      curriculumIds.indexOf("modul-26-present-dimensions"),
    );
    expect(metaIds.indexOf("modul-03-have-has-had-mastery")).toBeLessThan(
      metaIds.indexOf("modul-26-present-dimensions"),
    );

    // A1-A2 De-Jargonization: zero research/linguistics jargon in body copy (excluding id & advancedTerminology)
    const cefrById = new Map(CURRICULUM_META.map((m) => [m.id, m.cefrBand]));
    const jargonRegex =
      /telemetry|epidemiological|meta-analysis|Nominative|Accusative|Expletive|Anaphoric/i;
    const jargonHits: string[] = [];

    for (const mod of UPWORD_CURRICULUM) {
      const band = cefrById.get(mod.id);
      if (band !== "A1" && band !== "A2") continue;
      const { id: _id, advancedTerminology: _adv, ...body } = mod;
      const serializedBody = JSON.stringify(body);
      const match = serializedBody.match(jargonRegex);
      if (match) {
        jargonHits.push(`${mod.id} (${band}): matched "${match[0]}"`);
      }
    }
    expect(jargonHits).toEqual([]);

    // Non-destructive v2/v3 -> v4 roadmap reconciliation preserves currentDayIndex and completed days
    expect(CURRENT_ROADMAP_VERSION).toBe(4);
    const generated = generateRoadmap("foundation-30", "A1");
    const legacyV3: VersionedUserRoadmapProgress = {
      ...generated,
      roadmapVersion: 3,
      currentDayIndex: 4,
      days: generated.days.map((d, idx) => ({
        ...d,
        isCurrentDay: idx === 4,
        isUnlocked: idx <= 4,
        isCompleted: idx < 4,
        tasks: d.tasks.map((t) => ({ ...t, completed: idx < 4 })),
      })),
    };

    const reconciled = reconcilePersistedRoadmap(legacyV3);
    expect(reconciled.roadmapVersion).toBe(4);
    expect(reconciled.currentDayIndex).toBe(4);
    expect(reconciled.days[4].isCurrentDay).toBe(true);
    for (let i = 0; i < 4; i += 1) {
      expect(reconciled.days[i].isCompleted).toBe(true);
      expect(reconciled.days[i].tasks.every((t) => t.completed)).toBe(true);
    }
  });

  it("Wave 3 Parallel Skills & Honest Duration Guard: every pairedSkills link resolves cleanly on iOS", () => {
    const validLabTools = new Set([
      "exercises",
      "quick-usage",
      "vault",
      "doctor",
      "ielts",
      "listening",
      "speaking",
      "graded-reading",
      "flashcards",
      "writing-pad",
      "phonetics",
      "syntax",
      "matrices",
      "collocations",
      "vocabulary",
    ]);

    expect(ROADMAP_PHASES).toHaveLength(5);
    for (const phase of ROADMAP_PHASES) {
      expect(phase.phaseDurationLabel).toMatch(/^~\d+\.\d+ jam materi inti$/);
      expect(phase.phaseDurationLabel).not.toMatch(/jam terbimbing/i);
      expect(
        phase.pairedSkills.length,
        `Phase ${phase.cefr} must declare at least 1 pairedSkills entry`,
      ).toBeGreaterThan(0);

      for (const skill of phase.pairedSkills) {
        if (skill.targetType === "lesson") {
          expect(skill.trackSlug, `Missing trackSlug for ${skill.id}`).toBeTruthy();
          expect(skill.lessonSlug, `Missing lessonSlug for ${skill.id}`).toBeTruthy();
          const resolved = getLessonBySlug(skill.trackSlug!, skill.lessonSlug!);
          expect(resolved, `Dead pairedSkills lesson link "${skill.id}" in ${phase.cefr}`).not.toBeNull();
        } else {
          expect(
            Boolean(skill.labTool && validLabTools.has(skill.labTool)),
            `Invalid pairedSkills labTool "${String(skill.labTool)}" in ${phase.cefr}`,
          ).toBe(true);
        }
      }
    }
  });

  it("enforces Semantic Alignment Gate v2: 16 repaired + 8 new modules match topic semantics, 48/48 carry usedInExams >= 2, zero TOEFL ITP leaks, and every module covers its question errorTags", () => {
    const REPAIRED_SEMANTIC_RULES: Record<string, { mustMatch: RegExp; mustNotMatch: RegExp }> = {
      "modul-12-stative-vs-dynamic-verbs": {
        mustMatch: /stative|stativity|linking|keadaan|persepsi/i,
        mustNotMatch: /ablaut pattern/i,
      },
      "modul-14-modals-auxiliaries": {
        mustMatch: /modal|needn't|semi-modal|used to|deontik|epistemik/i,
        mustNotMatch: /ciri semantis verba keadaan/i,
      },
      "modul-17-participle-adjectives": {
        mustMatch: /participle|-ed|-ing|compound/i,
        mustNotMatch: /FANBOYS/i,
      },
      "modul-18-comparative-superlative": {
        mustMatch: /comparative|komparatif|equative|that of/i,
        mustNotMatch: /verbal noun/i,
      },
      "modul-19-adverbs-placement": {
        mustMatch: /adverb|adverbia|flat adverb|stance|split infinitive/i,
        mustNotMatch: /separable phrasal verbs/i,
      },
      "modul-21-dependent-prepositions": {
        mustMatch: /dependent preposition|preposisi terikat|tanpa preposisi|capable of/i,
        mustNotMatch: /5 pola dasar/i,
      },
      "modul-22-clause-anatomy": {
        mustMatch: /clause|klausa|finite|complement|adjunct/i,
        mustNotMatch: /3 waktu x 4 aspek/i,
      },
      "modul-23-five-sentence-patterns": {
        mustMatch: /5 pola|S-V-O|S-V-IO-DO|S-V-O-OC|ditransitive/i,
        mustNotMatch: /jembatan waktu masa lalu ke masa kini/i,
      },
      "modul-24-subject-verb-agreement-advanced": {
        mustMatch: /intervening|as well as|one of the|proximity|collective/i,
        mustNotMatch: /transformasi aktif ke pasif/i,
      },
      "modul-25-sentence-errors-elimination": {
        mustMatch: /fragment|run-on|comma splice|semicolon|dangling/i,
        mustNotMatch: /zero & first conditionals/i,
      },
      "modul-29-passive-voice": {
        mustMatch: /passive|pasif|to be \+ v3|intransitif/i,
        mustNotMatch: /defining relative clauses/i,
      },
      "modul-30-conditionals-logic": {
        mustMatch: /conditional|kondisional|mixed|inversi kondisional/i,
        mustNotMatch: /negative & limiting adverbials/i,
      },
      "modul-31-conjunctions-transitions": {
        mustMatch: /FANBOYS|correlative|subordinat|conjunctive adverb|double conjunction/i,
        mustNotMatch: /teori theme and rheme/i,
      },
      "modul-32-relative-clauses": {
        mustMatch: /non-defining|whom|reduced relative|pied-piping/i,
        mustNotMatch: /zombie nouns/i,
      },
      "modul-33-noun-clauses-embedded-questions": {
        mustMatch: /noun clause|embedded question|what.*that|subject complement/i,
        mustNotMatch: /it-cleft/i,
      },
      "modul-34-subjunctive-and-inversion": {
        mustMatch: /subjunctive|inversi|inversion|not until|mandative/i,
        mustNotMatch: /kaidah paralelisme/i,
      },
    };

    const NEW_2026_SEMANTIC_RULES: Record<string, RegExp> = {
      "modul-a1-prolog-grammar-map": /noun|verb|adjective|adverb|s-v-o/i,
      "modul-a1-prolog-tenses-map": /3 waktu x 4 lensa|v1|v2|v3|v-ing/i,
      "modul-a2-spelling-word-formation": /infleksi|-ies|-tion|-ment|complete the words/i,
      "modul-b1-conditionals-basic": /zero conditional|first conditional|second conditional/i,
      "modul-b1-defining-relative-clauses": /defining relative|contact clause|who|which|whose/i,
      "modul-c1-parallelism-syntax": /parallelism|paralelisme|not only.*but also|broken parallelism/i,
      "modul-b2-discourse-cohesion": /theme-rheme|given-to-new|substitusi|do so|lexical chains/i,
      "modul-c1-absolute-register": /absolute structure|nominative absolute|with-absolutes|register/i,
    };

    const metaById = new Map(CURRICULUM_META.map((m) => [m.id, m]));
    for (const [id, rule] of Object.entries(REPAIRED_SEMANTIC_RULES)) {
      const mod = UPWORD_CURRICULUM.find((m) => m.id === id);
      expect(mod, `Missing repaired module ${id}`).toBeDefined();
      expect(mod!.contentRevision, `${id} must set contentRevision=2`).toBe(2);
      expect(metaById.get(id)?.contentRevision, `${id} meta must set contentRevision=2`).toBe(2);

      const surface = [
        mod!.coreConceptSummary,
        ...mod!.sections.map((s) => `${s.title ?? ""} ${s.formula ?? ""} ${s.explanation}`),
      ].join(" ");
      expect(surface, `${id} sections/summary must match topic keywords`).toMatch(rule.mustMatch);
      expect(surface, `${id} sections/summary must not retain shifted topic text`).not.toMatch(
        rule.mustNotMatch,
      );
    }

    for (const [id, mustMatch] of Object.entries(NEW_2026_SEMANTIC_RULES)) {
      const mod = UPWORD_CURRICULUM.find((m) => m.id === id);
      expect(mod, `Missing new 2026+ module ${id}`).toBeDefined();
      expect(metaById.get(id), `Missing curriculumMeta entry for ${id}`).toBeDefined();
      const surface = [
        mod!.coreConceptSummary,
        ...mod!.sections.map((s) => `${s.title ?? ""} ${s.formula ?? ""} ${s.explanation}`),
      ].join(" ");
      expect(surface, `${id} sections/summary must match topic keywords`).toMatch(mustMatch);
    }

    // 48/48 modules carry usedInExams (>= 2) with 1:1 curriculumMeta parity and zero legacy TOEFL ITP references
    for (const mod of UPWORD_CURRICULUM) {
      expect(
        Array.isArray(mod.usedInExams) && mod.usedInExams.length >= 2,
        `Module ${mod.id} must declare at least 2 usedInExams entries`,
      ).toBe(true);
      const meta = metaById.get(mod.id);
      expect(meta?.usedInExams, `Module ${mod.id} usedInExams must match curriculumMeta 1:1`).toEqual(
        mod.usedInExams,
      );
      const serialized = JSON.stringify(mod);
      expect(
        /\bTOEFL\s*ITP\b|\bITP\b|\bSWE\b/i.test(serialized),
        `Module ${mod.id} still contains a legacy TOEFL ITP / SWE reference`,
      ).toBe(false);
    }

    const ERROR_TAG_TEACHING_KEYWORDS: Record<CurriculumErrorTag, RegExp> = {
      "SUBJ-MISSING": /subjek|subject|dummy|there is|there are|it is/i,
      "CASE-SUBJ-OBJ": /subject pronoun|object pronoun|kata ganti|possessive|reflexive|reciprocal|\bme\b|\bhim\b|\bher\b/i,
      "TOBE-PLUS-VERB": /to be|am,\s*is,\s*are|was,\s*were|nominal|kata kerja bantu/i,
      "SVA-BASIC": /tunggal|jamak|singular|plural|-s\/-es|\bhas\b|\bis\b|\bare\b|agreement|kesesuaian/i,
      "SVA-INTERVENING": /intervening|sisipan|di tengah|each|every|neither|either|as well as|one of|subjek tunggal|agreement|\bhas\b/i,
      "DO-DOUBLE-MARK": /\bdo\b|\bdoes\b|\bdid\b|don't|v1 polos|penandaan ganda|bare infinitive/i,
      "ARTICLE-PLURAL": /article|artikel|countable|uncountable|jamak|plural|singular|quantifier|partitif|collective|objek/i,
      "PP-VS-PS": /present perfect|past simple|simple past|past perfect|have\/has|had \+ v3|\bv2\b|\bv3\b|since|\bfor\b|already|yet/i,
      "VERB-PATTERN": /verb|verba|kata kerja|gerund|infinitive|v-ing|to[- ]v1|modal|stative|causative|conditional|subjunctive|participle|phrasal/i,
      "FRAGMENT-RUNON": /fragment|run-on|comma splice|klausa|clause|konjungsi|penghubung|semicolon|titik koma|dangling|participle/i,
      "PASSIVE-VOICE": /passive|pasif|be \+ v3|intransitif|intransitive|participle|-ed\b/i,
      "CLAUSE-ORDER": /clause|klausa|inversion|inversi|urutan|posisi|order|question|pertanyaan|relative|conditional|subjunctive|cleft|reported|\bwhen\b|\bwhile\b|there is|pola|S-V/i,
      "WORD-FORM": /adjective|adjektiva|kata sifat|adverb|adverbia|preposition|preposisi|noun|nomina|participle|comparative|superlative|ordinal|cardinal|salam|kapital|possessive|\bits\b|suffix|hedging|collocation|kolokasi|linking/i,
      "PARALLELISM": /parallel|paralel|correlative|korelatif|comparative|komparatif|konjungsi|fanboys|that of|those of|the more/i,
    };

    for (const mod of UPWORD_CURRICULUM) {
      const tags = new Set<CurriculumErrorTag>();
      for (const q of mod.questions) {
        if (q.errorTag) tags.add(q.errorTag);
      }
      for (const task of mod.errorCorrectionTasks) {
        if (task.errorTag) tags.add(task.errorTag);
      }
      const teachingCorpus = [
        mod.coreConceptSummary,
        ...(mod.goldenRules ?? []),
        ...mod.sections.flatMap((s) => [
          s.title ?? "",
          s.explanation,
          s.formula ?? "",
          s.commonPitfall ?? "",
          s.contrastiveAnalysis?.linguisticReason ?? "",
        ]),
      ].join(" ");

      for (const tag of tags) {
        expect(
          teachingCorpus,
          `Module ${mod.id} tests errorTag ${tag} without matching teaching coverage in sections/summary/goldenRules`,
        ).toMatch(ERROR_TAG_TEACHING_KEYWORDS[tag]);
      }
    }
  });

  it("Anti-False-Credit Migration Gate: splits true credit merges from redirect-only legacy fallbacks and maps relocated modules to Tracks", () => {
    // Redirect-only retired modules NEVER transfer completion credit
    expect(
      normalizeActiveCompletedTopics([
        "modul-06-noun-types",
        "modul-11-core-verb-types",
        "modul-16-royal-order-adjectives",
      ]),
    ).toEqual([]);

    // True 1:1 merged modules cleanly transfer completion credit
    expect(
      normalizeActiveCompletedTopics([
        "modul-15-semi-modals-phrasals",
        "modul-13-linking-verbs",
      ]),
    ).toEqual(["modul-14-modals-auxiliaries", "modul-12-stative-vs-dynamic-verbs"]);

    // Legacy URL resolution still smoothly navigates without 404s
    expect(resolveModuleId("modul-11-core-verb-types")).toBe("modul-29-passive-voice");
    expect(resolveModuleId("modul-06-noun-types")).toBe("modul-24-subject-verb-agreement-advanced");
    expect(resolveModuleId("modul-16-royal-order-adjectives")).toBe(
      "modul-a1-imperatives-basic-connectors",
    );
    expect(Object.keys(LEGACY_MODULE_CREDIT_ALIASES).sort()).toEqual([
      "modul-00e-to-be-present-foundations",
      "modul-13-linking-verbs",
      "modul-15-semi-modals-phrasals",
    ]);
    expect(Object.keys(LEGACY_MODULE_REDIRECT_ONLY).sort()).toEqual([
      "modul-06-noun-types",
      "modul-11-core-verb-types",
      "modul-16-royal-order-adjectives",
    ]);

    // Relocated A1 dictation & pragmatics modules map to pronunciation-speaking track units
    expect(RELOCATED_MODULE_TO_LESSON_SLUG["modul-00b-numbers-colors-time"]).toBe(
      "spelling-numbers-dictation-survival",
    );
    expect(RELOCATED_MODULE_TO_LESSON_SLUG["modul-00c-greetings-social-expressions"]).toBe(
      "spoken-pragmatics-repair-and-circumlocution",
    );
    expect(
      normalizeActiveCompletedLessons([], [
        "modul-00b-numbers-colors-time",
        "modul-00c-greetings-social-expressions",
      ]).sort(),
    ).toEqual(["pron-01", "pron-05"]);
  });

  it("Interleaved Track Scheduling Gate: foundation-30 interleaves mandatory beginner tracks and ielts-60/toefl-60 schedule tracks within Week 1", () => {
    const f30 = generateRoadmap("foundation-30", "A1");
    expect(f30.roadmapVersion).toBe(4);
    expect(f30.days).toHaveLength(30);

    const f30TrackSlugs = f30.days
      .flatMap((d) => d.tasks)
      .filter((t) => t.targetTab === "tracks")
      .map((t) => t.targetOptions?.lessonSlug);
    expect(f30TrackSlugs).toContain("spelling-numbers-dictation-survival");
    expect(f30TrackSlugs).toContain("word-formation-prefixes-suffixes");
    expect(f30TrackSlugs).toContain("spoken-pragmatics-repair-and-circumlocution");

    const activeIds = new Set(CURRICULUM_META.map((m) => m.id));
    for (const day of f30.days) {
      const modTask = day.tasks.find((t) => t.targetTab === "modules");
      if (modTask?.targetOptions?.topicId) {
        expect(activeIds.has(modTask.targetOptions.topicId)).toBe(true);
      }
    }

    const ielts60 = generateRoadmap("ielts-60", "B1");
    expect(ielts60.days).toHaveLength(60);
    expect(
      ielts60.days.slice(0, 7).some((d) => d.tasks.some((t) => t.targetTab === "tracks")),
      "ielts-60 must schedule a tracks task within the first 7 days",
    ).toBe(true);

    const toefl60 = generateRoadmap("toefl-60", "B1");
    expect(toefl60.days).toHaveLength(60);
    expect(
      toefl60.days.slice(0, 7).some((d) => d.tasks.some((t) => t.targetTab === "tracks")),
      "toefl-60 must schedule a tracks task within the first 7 days",
    ).toBe(true);
  });

  it("2026+ Exercises & Assessments Reform Gate: 28 topics, 7 batteries, 48/48 module coverage, zero CEFR phase leakage, zero OSASCOMP/16 Tenses", () => {
    expect(EXERCISE_DOMAINS).toHaveLength(6);
    expect(EXERCISE_TOPICS).toHaveLength(28);
    expect(ASSESSMENT_BATTERIES).toHaveLength(7);

    // 100% coverage of all 48 reformed curriculum modules (0 orphans)
    const coveredModules = new Set(EXERCISE_TOPICS.flatMap((t) => t.curriculumModuleIds));
    const missingModules = CURRICULUM_META.map((m) => m.id).filter((id) => !coveredModules.has(id));
    expect(missingModules).toEqual([]);

    // Zero CEFR phase leakage in ASSESS-01..05
    const cefrByModuleId = new Map(CURRICULUM_META.map((m) => [m.id, m.cefrBand]));
    const topicById = new Map(EXERCISE_TOPICS.map((t) => [t.id, t]));
    const expectedBatteryCefr: Record<string, "A1" | "A2" | "B1" | "B2" | "C1"> = {
      "assess-foundation-a1-a2": "A1",
      "assess-elementary-a2": "A2",
      "assess-concordance-b1": "B1",
      "assess-tenses-b2": "B2",
      "assess-advanced-c1": "C1",
    };

    for (const [batteryId, expectedCefr] of Object.entries(expectedBatteryCefr)) {
      const battery = ASSESSMENT_BATTERIES.find((b) => b.id === batteryId);
      expect(battery, `Missing battery ${batteryId}`).toBeDefined();
      for (const topicId of battery!.topicIds) {
        const topic = topicById.get(topicId);
        expect(topic, `Battery ${batteryId} references unknown topic ${topicId}`).toBeDefined();
        for (const modId of topic!.curriculumModuleIds) {
          expect(
            cefrByModuleId.get(modId),
            `CEFR leakage: ${batteryId} (${expectedCefr}) pulled ${topicId} -> ${modId} (${cefrByModuleId.get(modId)})`,
          ).toBe(expectedCefr);
        }
      }
    }

    // ROADMAP_PHASES Phase 2 & MASTERY_STAGES stage-1 point to assess-elementary-a2
    const phase2 = ROADMAP_PHASES.find((p) => p.phaseNumber === 2);
    expect(phase2?.alignedBatteryIds).toEqual(["assess-elementary-a2"]);
    const stage1 = MASTERY_STAGES.find((s) => s.id === "stage-1");
    expect(stage1?.gateBatteryId).toBe("assess-elementary-a2");
    expect(stage1?.alignedBatteryIds).toEqual(["assess-elementary-a2"]);

    // All 46 MASTERY_UNITS reference valid topic IDs
    for (const unit of MASTERY_UNITS) {
      expect(
        topicById.has(unit.exerciseTopicId),
        `MASTERY_UNITS[${unit.id}] references unknown exerciseTopicId ${unit.exerciseTopicId}`,
      ).toBe(true);
    }

    // Zero legacy OSASCOMP / 16 Tenses / Level 0 in exercises & assessments metadata and banks
    const serializedMetaAndBank = JSON.stringify({
      EXERCISE_DOMAINS,
      EXERCISE_TOPICS,
      ASSESSMENT_BATTERIES,
      STRUCTURED_BANK_PART1,
      STRUCTURED_BANK_PART2,
    });
    expect(serializedMetaAndBank).not.toMatch(/osascomp/i);
    expect(serializedMetaAndBank).not.toMatch(/16\s+tenses/i);
    expect(serializedMetaAndBank).not.toMatch(/level\s+0/i);
  });

  it("contains ZERO em dashes (U+2014) or en dashes (U+2013) across curriculum, engine, lesson, and core UI files", () => {
    const appRoot = path.resolve(__dirname, "../../..");
    const lessonsDir = path.join(appRoot, "src/data/lessons");
    const lessonFiles = fs
      .readdirSync(lessonsDir)
      .filter((f) => f.endsWith(".ts"))
      .map((f) => path.join("src/data/lessons", f));

    const targets = [
      "src/data/upword-curriculum.ts",
      "src/data/curriculumMeta.ts",
      "src/data/mastery-units.ts",
      "src/data/structured-exercises-meta.ts",
      "src/data/structured-exercises-bank.ts",
      "src/data/structured-exercises-bank-part1.ts",
      "src/data/structured-exercises-bank-part2.ts",
      "src/lib/productionDrill.ts",
      "src/lib/roadmapEngine.ts",
      "src/lib/mistakeBankService.ts",
      "src/lib/adaptiveDiagnosticEngine.ts",
      "src/services/storage.ts",
      "src/stores/useAppStore.ts",
      "src/components/studios/ExercisesCatalogView.tsx",
      "src/components/studios/LessonView.tsx",
      "src/components/studios/ModulesView.tsx",
      "src/components/studios/VaultView.tsx",
      "src/components/studios/DiagnosticView.tsx",
      "src/screens/HomeScreen.tsx",
      "src/screens/LearnScreen.tsx",
      "src/screens/QuizScreen.tsx",
      "src/screens/QuizResultsScreen.tsx",
      "src/screens/LanguageLabScreen.tsx",
      "src/screens/ExamHubScreen.tsx",
      "src/screens/ProgresScreen.tsx",
      "src/screens/OnboardingScreen.tsx",
      "src/components/AuthSheetModal.tsx",
      "src/components/PaywallSheetModal.tsx",
      "src/components/search/SpotlightSearch.tsx",
      "src/App.tsx",
      "scripts/asc-manage.mjs",
      ".app-review-readiness.json",
      ...lessonFiles,
    ];

    for (const rel of targets) {
      const fullPath = path.join(appRoot, rel);
      const src = fs.readFileSync(fullPath, "utf8");
      expect(src.includes("\u2014"), `Found em dash (U+2014) in ${rel}`).toBe(false);
      expect(src.includes("\u2013"), `Found en dash (U+2013) in ${rel}`).toBe(false);
    }
  });
});
