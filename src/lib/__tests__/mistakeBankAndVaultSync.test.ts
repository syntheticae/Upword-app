// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";
import {
  advanceMistakeReview,
  clearMistakeVault,
  getBookmarkedItems,
  getMistakeItems,
  recordMistakes,
  resetMistakeBankMigrationFlag,
  saveMistakeNote,
  toggleQuestionBookmark,
} from "../mistakeBankService";
import { mergeUserProgressSnapshots } from "../studyVaultSyncService";
import { clearAllLocalUserSessionData } from "../sessionCleanup";
import { UPWORD_STORAGE_KEYS } from "../storageKeys";
import { addDaysLocalISO, isLocalDateDueOrPast, toLocalISO } from "../dateUtils";
import { useAppStore } from "../../stores/useAppStore";

describe("Unified Mistake Bank, Cloud Vault Merge & Session Teardown", () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    resetMistakeBankMigrationFlag();
    useAppStore.getState().resetStore();
  });

  it("formats local ISO dates and checks due status accurately", () => {
    const fixed = new Date(2026, 4, 9); // May 9, 2026 local
    expect(toLocalISO(fixed)).toBe("2026-05-09");
    expect(addDaysLocalISO(3, fixed)).toBe("2026-05-12");
    expect(isLocalDateDueOrPast("2026-05-08", "2026-05-09")).toBe(true);
    expect(isLocalDateDueOrPast("2026-05-09", "2026-05-09")).toBe(true);
    expect(isLocalDateDueOrPast("2026-05-10", "2026-05-09")).toBe(false);
  });

  it("migrates legacy progress.vaultItems into unified mistake bank once without duplicates", () => {
    localStorage.setItem(
      UPWORD_STORAGE_KEYS.progress,
      JSON.stringify({
        vaultItems: [
          {
            id: "legacy-1",
            sourceType: "module-quiz",
            question: "She ___ to Paris last year.",
            correctAnswer: "went",
            userAttempt: "goed",
            explanation: "Past simple irregular verb of go is went.",
            topicTitle: "Past Simple",
          },
        ],
      }),
    );

    const items = getMistakeItems();
    expect(items).toHaveLength(1);
    expect(items[0].sourceType).toBe("module");
    expect(items[0].correctAnswer).toBe("went");
    expect(items[0].srsStage).toBe(1);
  });

  it("deduplicates repeated mistakes, advances SRS, graduates mastery, and preserves bookmarks", () => {
    recordMistakes([
      {
        id: "q1",
        sourceType: "quiz",
        question: "Neither the teacher nor the students ___ ready.",
        options: ["is", "are", "was", "be"],
        correctAnswer: "are",
        userAnswer: "is",
        explanation: "Proximity rule matches plural 'students'.",
        ruleCategory: "Subject-Verb Agreement",
      },
    ]);

    // Recording same question again increments wrongCount instead of creating a duplicate
    recordMistakes([
      {
        sourceType: "quiz",
        question: "Neither the teacher nor the students ___ ready.",
        correctAnswer: "are",
        userAnswer: "was",
      },
    ]);

    let list = getMistakeItems();
    expect(list).toHaveLength(1);
    expect(list[0].wrongCount).toBe(2);

    // Bookmark + personal note
    expect(
      toggleQuestionBookmark({
        sourceType: "quiz",
        question: list[0].question,
        correctAnswer: list[0].correctAnswer,
      }),
    ).toBe(true);
    saveMistakeNote(list[0].id, "Cek subjek terdekat!");
    expect(getBookmarkedItems()).toHaveLength(1);
    expect(getMistakeItems()[0].userNote).toBe("Cek subjek terdekat!");

    // Advance from stage 1 -> 2 -> 3 -> 4 -> graduate
    let res = advanceMistakeReview(list[0].id, true, true);
    expect(res.nextStage).toBe(2);
    res = advanceMistakeReview(list[0].id, true, true);
    expect(res.nextStage).toBe(3);
    res = advanceMistakeReview(list[0].id, true, true);
    expect(res.nextStage).toBe(4);
    res = advanceMistakeReview(list[0].id, true, true);
    expect(res.graduated).toBe(true);

    // Bookmarked item stays preserved with isMistake = false
    list = getMistakeItems();
    expect(list).toHaveLength(1);
    expect(list[0].isMistake).toBe(false);
    expect(list[0].isBookmarked).toBe(true);

    // Clearing mistake vault retains bookmarks
    const afterClear = clearMistakeVault();
    expect(afterClear).toHaveLength(1);
    expect(afterClear[0].isBookmarked).toBe(true);
  });

  it("merges cloud and local progress non-destructively so empty local never wipes cloud", () => {
    const remote = {
      completedTopics: ["mod-1", "mod-2"],
      completedLessons: ["les-1"],
      writingSubmissions: [
        {
          id: "sub-remote",
          exerciseId: "wp-1",
          promptTitle: "Remote Essay",
          taskType: "IELTS-Task-2",
          submittedText: "Sample remote essay content.",
          wordCount: 260,
          timeSpentSeconds: 900,
          criteriaScores: { tr: 7, cc: 7, lr: 7, gra: 7 },
          overallScore: 7,
          submittedAt: "2026-05-01T10:00:00.000Z",
        },
      ],
      stats: {
        totalMinutesStudied: 120,
        totalExercisesCompleted: 18,
        vocabularyMasteredCount: 45,
      },
      streak: {
        currentStreak: 5,
        longestStreak: 9,
        lastStudyDate: "2026-05-08",
        historyDates: ["2026-05-07", "2026-05-08"],
      },
      updatedAt: "2026-05-08T10:00:00.000Z",
    };

    // Case 1: Empty fresh local device must return remote intact
    const freshLocal = {
      completedTopics: [],
      completedLessons: [],
      stats: { totalMinutesStudied: 0, totalExercisesCompleted: 0, vocabularyMasteredCount: 0 },
      updatedAt: new Date().toISOString(),
    };
    const mergedFresh = mergeUserProgressSnapshots(freshLocal, remote, remote.updatedAt);
    expect(mergedFresh.completedTopics).toEqual(["mod-1", "mod-2"]);
    expect(mergedFresh.writingSubmissions).toHaveLength(1);

    // Case 2: Both have meaningful progress -> union without data loss
    const activeLocal = {
      completedTopics: ["mod-2", "mod-3"],
      completedLessons: ["les-2"],
      stats: { totalMinutesStudied: 80, totalExercisesCompleted: 24, vocabularyMasteredCount: 30 },
      streak: {
        currentStreak: 6,
        longestStreak: 6,
        lastStudyDate: "2026-05-09",
        historyDates: ["2026-05-09"],
      },
      updatedAt: "2026-05-09T09:00:00.000Z",
    };
    const mergedBoth = mergeUserProgressSnapshots(activeLocal, remote, remote.updatedAt);
    expect(mergedBoth.completedTopics?.sort()).toEqual(["mod-1", "mod-2", "mod-3"]);
    expect(mergedBoth.completedLessons?.sort()).toEqual(["les-1", "les-2"]);
    expect(mergedBoth.stats?.totalMinutesStudied).toBe(120);
    expect(mergedBoth.stats?.totalExercisesCompleted).toBe(24);
    expect(mergedBoth.streak?.longestStreak).toBe(9);
    expect(mergedBoth.streak?.historyDates).toEqual(["2026-05-07", "2026-05-08", "2026-05-09"]);
  });

  it("clears user session keys on teardown while preserving reviewPrompt and theme", () => {
    localStorage.setItem(UPWORD_STORAGE_KEYS.progress, '{"completedTopics":["mod-1"]}');
    localStorage.setItem(UPWORD_STORAGE_KEYS.mistakeVault, '[{"id":"m1"}]');
    localStorage.setItem(UPWORD_STORAGE_KEYS.theme, "dark");
    localStorage.setItem(UPWORD_STORAGE_KEYS.reviewPrompt, '{"promptedAt":"2026-05-01"}');
    localStorage.setItem("upword_writing_autosave_wp-1", "draft essay");
    useAppStore.getState().setLastViewedTopicId("mod-15");

    clearAllLocalUserSessionData({ preserveTheme: true });

    expect(localStorage.getItem(UPWORD_STORAGE_KEYS.progress)).toBeNull();
    expect(localStorage.getItem(UPWORD_STORAGE_KEYS.mistakeVault)).toBeNull();
    expect(localStorage.getItem("upword_writing_autosave_wp-1")).toBeNull();
    expect(localStorage.getItem(UPWORD_STORAGE_KEYS.theme)).toBe("dark");
    expect(localStorage.getItem(UPWORD_STORAGE_KEYS.reviewPrompt)).toBe('{"promptedAt":"2026-05-01"}');
    expect(useAppStore.getState().lastViewedTopicId).toBe("modul-00a-alphabet-phonetics");
  });
});
