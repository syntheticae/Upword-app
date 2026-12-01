import { describe, expect, it } from "vitest";
import type { QuizQuestionItem } from "@/types";
import type { Exercise, MultipleChoiceExercise } from "@/types/exercise";
import {
  buildPermutation,
  hashSeed,
  isOptionOrderLocked,
  mulberry32,
  shuffleLessonExerciseWithSeed,
  shuffleOptionsWithPermutation,
  shuffleQuestionOptionsWithSeed,
} from "../optionShuffle";
import { clearQuizDraft, readQuizDraft, writeQuizDraft } from "../quizDraft";

describe("optionShuffle deterministic seeded shuffler", () => {
  it("produces deterministic hashes and permutations for the same seed and varies across seed + 1", () => {
    expect(hashSeed("42:q-101")).toBe(hashSeed("42:q-101"));
    expect(hashSeed("42:q-101")).not.toBe(hashSeed("43:q-101"));

    const rngA = mulberry32(123456);
    const rngB = mulberry32(123456);
    expect([rngA(), rngA(), rngA()]).toEqual([rngB(), rngB(), rngB()]);

    const permSameA = buildPermutation(4, "100:mod-01-q1");
    const permSameB = buildPermutation(4, "100:mod-01-q1");
    expect(permSameA).toEqual(permSameB);
    expect([...permSameA].sort()).toEqual([0, 1, 2, 3]);

    // Across a batch of questions, incrementing seed from N to N + 1 changes option order
    const changedCount = Array.from({ length: 16 }, (_, idx) => {
      const p1 = buildPermutation(4, `1:${idx}`);
      const p2 = buildPermutation(4, `2:${idx}`);
      return JSON.stringify(p1) !== JSON.stringify(p2);
    }).filter(Boolean).length;
    expect(changedCount).toBeGreaterThanOrEqual(10);
  });

  it("remaps correctIndex and permutes fourLayer.optionBreakdown in exact lockstep", () => {
    const rawQuestion = {
      id: "q-sva-01",
      question: "Neither the director nor the analysts _____ signed the memo.",
      options: ["has", "have", "is", "was"],
      correctIndex: 1,
      correctAnswer: "have",
      optionReasons: [
        "Salah: mengikuti plural terdekat 'analysts'.",
        "Tepat: aturan kedekatan 'nor' mengikuti subjek jamak 'analysts' -> 'have'.",
        "Salah: To Be tidak bertemu V3 aktif 'signed' di sini.",
        "Salah: tunggal lampau tidak selaras.",
      ],
      fourLayer: {
        formula: "Neither A nor B + Verb (sesuai B terdekat).",
        forbiddenRule: "Jangan terpaku pada subjek pertama bila ada 'nor'.",
        sentenceAnatomy: "Neither [the director] nor [the analysts] + [have signed].",
        optionBreakdown: [
          { option: "has", isCorrect: false, reason: "Tunggal" },
          { option: "have", isCorrect: true, reason: "Jamak sesuai 'analysts'" },
          { option: "is", isCorrect: false, reason: "Bentuk pasif keliru" },
          { option: "was", isCorrect: false, reason: "Lampau tunggal" },
        ],
      },
    };

    for (let seed = 1; seed <= 20; seed++) {
      const shuffled = shuffleQuestionOptionsWithSeed(rawQuestion, seed);
      expect(shuffled.options).toHaveLength(4);
      expect(shuffled.options[shuffled.correctIndex]).toBe("have");
      expect(shuffled.options[shuffled.correctIndex]).toBe(shuffled.correctAnswer);

      // Every FourLayer breakdown slot matches the exact option at the same A/B/C/D index
      shuffled.options.forEach((opt, idx) => {
        expect(shuffled.fourLayer.optionBreakdown[idx].option).toBe(opt);
        expect(shuffled.fourLayer.optionBreakdown[idx].isCorrect).toBe(opt === "have");
      });
      expect(shuffled.optionReasons[shuffled.correctIndex]).toContain("Tepat:");
    }

    // Type-check compatibility with QuizQuestionItem directly
    const quizItem: QuizQuestionItem = {
      id: "qi-1",
      question: "She _____ to campus every Tuesday.",
      options: ["walk", "walks", "walking", "walked"],
      correctAnswer: "walks",
      fourLayer: rawQuestion.fourLayer,
    };
    const shuffledQuizItem = shuffleQuestionOptionsWithSeed(quizItem, 77);
    expect(shuffledQuizItem.options).toContain("walks");
    expect(shuffledQuizItem.fourLayer?.optionBreakdown).toHaveLength(4);
  });

  it("locks positional options ([A]..[D], TFNG, YNNG, Roman numerals, All/None of the above, multi-answer)", () => {
    expect(isOptionOrderLocked(["Only one"])).toBe(true);
    expect(
      isOptionOrderLocked(["[A] has", "[B] swiftly", "[C] analyze", "[D] datasets"]),
    ).toBe(true);
    expect(isOptionOrderLocked(["TRUE", "FALSE", "NOT GIVEN"])).toBe(true);
    expect(isOptionOrderLocked(["YES", "NO", "NOT GIVEN"])).toBe(true);
    expect(
      isOptionOrderLocked([
        "i. Coastal wind patterns",
        "ii. Thermal storage mass",
        "iii. Urban zoning laws",
        "iv. Subterranean aquifers",
      ]),
    ).toBe(true);
    expect(
      isOptionOrderLocked(["Noun clause", "Adverbial clause", "Relative clause", "All of the above"]),
    ).toBe(true);
    expect(
      isOptionOrderLocked(["Opsi pertama", "Opsi kedua", "Opsi ketiga", "Semua jawaban benar"]),
    ).toBe(true);
    expect(
      isOptionOrderLocked(["A student", "The library", "Every lecture", "Both researchers"]),
    ).toBe(false);

    const swePartB = {
      id: "q23-1",
      question: "The [A] committee [B] have [C] approved [D] the budget.",
      options: ["[A] committee", "[B] have", "[C] approved", "[D] the budget"],
      correctIndex: 1,
    };
    expect(shuffleQuestionOptionsWithSeed(swePartB, 99)).toBe(swePartB);

    const multiSelectQ = {
      id: "ip1-q8",
      prompt: "Choose TWO letters.",
      options: ["Benefit one", "Benefit two", "Benefit three", "Benefit four"],
      correctAnswer: ["b", "d"],
    };
    expect(shuffleQuestionOptionsWithSeed(multiSelectQ, 99)).toBe(multiSelectQ);

    expect(shuffleOptionsWithPermutation(["x", "y"], [0])).toEqual(["x", "y"]);
  });

  it("shuffles MultipleChoiceExercise options while keeping { id, text } paired for correctAnswerId grading", () => {
    const mcExercise: MultipleChoiceExercise = {
      id: "ex-vocab-1",
      lessonId: "vocab-01",
      type: "multiple-choice",
      title: "Academic Collocation",
      instruction: "Pilih kolokasi yang tepat.",
      points: 10,
      question: "Researchers _____ a longitudinal survey across five provinces.",
      options: [
        { id: "a", text: "made", explanation: "Kurang tepat untuk survey." },
        { id: "b", text: "conducted", explanation: "Kolokasi akademik baku." },
        { id: "c", text: "did", explanation: "Terlalu kasual." },
        { id: "d", text: "built", explanation: "Tidak lazim." },
      ],
      correctAnswerId: "b",
    };

    const seenFirstOptionIds = new Set<string>();
    for (let seed = 1; seed <= 24; seed++) {
      const shuffled = shuffleLessonExerciseWithSeed(mcExercise, seed);
      seenFirstOptionIds.add(shuffled.options[0].id);
      const winningOpt = shuffled.options.find((o) => o.id === shuffled.correctAnswerId);
      expect(winningOpt?.text).toBe("conducted");
      expect(winningOpt?.explanation).toBe("Kolokasi akademik baku.");
    }
    expect(seenFirstOptionIds.size).toBeGreaterThan(1);

    // Non-MCQ exercises pass through untouched in a discriminated Exercise[] array
    const mixed: Exercise[] = [
      mcExercise,
      {
        id: "ex-fill-1",
        lessonId: "vocab-01",
        type: "fill-blank",
        title: "Fill",
        instruction: "Isi bagian rumpang.",
        points: 10,
        sentence: "The committee {0} a consensus.",
        targets: [{ index: 0, correctAnswers: ["reached"] }],
        explanation: "Reach a consensus.",
      },
    ];
    const shuffledMixed = mixed.map((ex) => shuffleLessonExerciseWithSeed(ex, 5));
    expect(shuffledMixed[1]).toBe(mixed[1]);
  });

  it("preserves shuffled question option order and fourLayer alignment in UpwordQuizDraft persistence", () => {
    if (typeof window !== "undefined" && window.localStorage) {
      clearQuizDraft();
      const baseQuestion: QuizQuestionItem = {
        id: "qi-draft-1",
        question: "Neither the director nor the analysts _____ signed the memo.",
        options: ["has", "have", "is", "was"],
        correctAnswer: "have",
        fourLayer: {
          formula: "Neither A nor B + Verb (sesuai B terdekat).",
          forbiddenRule: "Jangan terpaku pada subjek pertama bila ada 'nor'.",
          sentenceAnatomy: "Neither [the director] nor [the analysts] + [have signed].",
          optionBreakdown: [
            { option: "has", isCorrect: false, reason: "Tunggal" },
            { option: "have", isCorrect: true, reason: "Jamak sesuai 'analysts'" },
            { option: "is", isCorrect: false, reason: "Bentuk pasif keliru" },
            { option: "was", isCorrect: false, reason: "Lampau tunggal" },
          ],
        },
      };
      const shuffled = shuffleQuestionOptionsWithSeed(baseQuestion, 7);
      writeQuizDraft({
        ownerId: "user-1",
        session: {
          source: "exercise",
          category: "SVA",
          title: "SVA Drill",
          questions: [shuffled],
          timeLimitMinutes: 10,
        },
        currentIndex: 0,
        answers: ["have"],
        flagged: [],
        startedAt: Date.now(),
        timeLeftSeconds: 555,
        savedAt: Date.now(),
      });
      const restored = readQuizDraft("user-1");
      expect(restored?.session.questions[0].options).toEqual(shuffled.options);
      expect(restored?.session.questions[0].fourLayer?.optionBreakdown).toEqual(
        shuffled.fourLayer?.optionBreakdown,
      );
      clearQuizDraft();
    }
  });
});
