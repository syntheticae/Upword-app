import { UserProgress, QuizAttemptRecord, WritingSubmission, VaultItem, MockExamResult } from '@/types/user';
import { calculateNextReviewDate } from '@/lib/srsEngine';
import { UserRoadmapProgress, RoadmapTargetId } from '@/types/roadmap';
import {
  generateRoadmap,
  markRoadmapTaskCompleted,
  reconcilePersistedRoadmap,
  toggleRoadmapTask as toggleRoadmapTaskEngine,
  syncRoadmapWithExternalActivity,
} from '@/lib/roadmapEngine';
import { addDaysLocalISO, toLocalISO } from '@/lib/dateUtils';
import { emitStudyVaultDirty } from '@/lib/storageKeys';
import {
  advanceMistakeReview,
  recordMistakes,
  removeMistakeItem,
} from '@/lib/mistakeBankService';

export const STORAGE_KEYS = {
  PROGRESS: 'upword_english_user_progress_v2',
  LEGACY_V1: 'upword_english_user_progress_v1',
  LEGACY_TOPICS: 'upword_completed_topics_v1',
  APP_STATE: 'upword_app_state',
  SRS_DECK: 'upword_srs_deck',
  MASTERED_VOCAB: 'upword_mastered_vocab',
  DIAGNOSTIC_ANSWERS: 'upword_diagnostic_answers',
  DIAGNOSTIC_SUBMITTED: 'upword_diagnostic_submitted',
  MISTAKE_VAULT: 'upword_mistake_vault',
  WRITING_AUTOSAVE: 'upword_writing_autosave',
  ROADMAP: 'upword_smart_roadmap',
} as const;

const STORAGE_KEY = STORAGE_KEYS.PROGRESS;
const LEGACY_KEY_V1 = STORAGE_KEYS.LEGACY_V1;
const LEGACY_TOPICS_KEY = STORAGE_KEYS.LEGACY_TOPICS;

const DEFAULT_USER_PROGRESS: UserProgress = {
  userId: 'local_learner_01',
  displayName: '',
  level: 'Basic to Intermediate',
  completedLessons: [],
  completedTopics: [],
  lastViewedTopicId: undefined,
  bookmarkedLessons: [],
  quizAttempts: {},
  streak: {
    currentStreak: 0,
    longestStreak: 0,
    lastStudyDate: '',
    historyDates: [],
  },
  writingSubmissions: [],
  vaultItems: [],
  mockExamResults: [],
  stats: {
    totalMinutesStudied: 0,
    totalExercisesCompleted: 0,
    vocabularyMasteredCount: 0,
  },
  dailyGoalMinutes: 20,
  preferredDialect: 'en-US',
  hasCompletedOnboarding: false,
};

/**
 * Storage Service - Single Source of Truth for all user progress.
 *
 * Handles migration from v1 storage key and legacy completed topics.
 * Features an in-memory cache to prevent redundant JSON.parse calls across components.
 */
class LocalProgressRepository {
  private _cache: UserProgress | null = null;

  public clearCache(): void {
    this._cache = null;
  }

  private getLocalData(): UserProgress {
    if (this._cache) {
      return this._cache;
    }

    if (typeof window === 'undefined') return DEFAULT_USER_PROGRESS;

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = { ...DEFAULT_USER_PROGRESS, ...JSON.parse(stored) };
        if (!parsed.roadmap) {
          parsed.roadmap = generateRoadmap('foundation-30', parsed.level);
        } else {
          const reconciled = reconcilePersistedRoadmap(parsed.roadmap);
          if (reconciled !== parsed.roadmap) {
            parsed.roadmap = reconciled;
            try {
              localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
            } catch {
              // ignore storage quota errors; in-memory state still uses reconciled roadmap
            }
          }
        }
        this._cache = parsed;
        return parsed;
      }

      // - Migration from v1 storage -
      const v1 = localStorage.getItem(LEGACY_KEY_V1);
      const legacyTopics = localStorage.getItem(LEGACY_TOPICS_KEY);
      if (v1) {
        const parsed = JSON.parse(v1) as Partial<UserProgress>;
        const migrated: UserProgress = {
          ...DEFAULT_USER_PROGRESS,
          ...parsed,
          completedTopics: legacyTopics ? JSON.parse(legacyTopics) : (parsed.completedTopics ?? []),
          vaultItems: parsed.vaultItems ?? [],
          hasCompletedOnboarding: parsed.hasCompletedOnboarding ?? (!!parsed.displayName && parsed.displayName !== ''),
          roadmap: parsed.roadmap
            ? reconcilePersistedRoadmap(parsed.roadmap)
            : generateRoadmap('foundation-30', parsed.level),
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
        // Clean up legacy keys
        localStorage.removeItem(LEGACY_KEY_V1);
        localStorage.removeItem(LEGACY_TOPICS_KEY);
        this._cache = migrated;
        return migrated;
      }

      // - Fresh start (keep in memory until user makes a real mutation so cold boot never clobbers cloud sync) -
      const fresh = { ...DEFAULT_USER_PROGRESS };
      let shouldPersist = false;
      if (legacyTopics) {
        fresh.completedTopics = JSON.parse(legacyTopics);
        localStorage.removeItem(LEGACY_TOPICS_KEY);
        shouldPersist = true;
      }
      fresh.roadmap = generateRoadmap('foundation-30', fresh.level);
      if (shouldPersist) {
        fresh.updatedAt = new Date().toISOString();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
      }
      this._cache = fresh;
      return fresh;
    } catch (e) {
      console.warn('[Storage] Could not read user progress', e);
      return DEFAULT_USER_PROGRESS;
    }
  }

  private saveLocalData(data: UserProgress): void {
    const stamped: UserProgress = { ...data, updatedAt: new Date().toISOString() };
    this._cache = stamped;
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stamped));
      emitStudyVaultDirty();
    } catch (e) {
      console.warn('[Storage] Could not save user progress', e);
    }
  }

  // ─── Read ───────────────────────────────────────────────────────────────────

  async getProgress(): Promise<UserProgress> {
    return Promise.resolve(this.getLocalData());
  }

  async isLessonCompleted(lessonId: string): Promise<boolean> {
    return Promise.resolve(this.getLocalData().completedLessons.includes(lessonId));
  }

  async isTopicCompleted(topicId: string): Promise<boolean> {
    return Promise.resolve(this.getLocalData().completedTopics.includes(topicId));
  }

  // ─── Lessons (Tracks / Learn) ───────────────────────────────────────────────

  async markLessonComplete(lessonId: string): Promise<UserProgress> {
    const data = this.getLocalData();
    if (!data.completedLessons.includes(lessonId)) {
      data.completedLessons.push(lessonId);
      data.stats.totalExercisesCompleted += 1;
      this.updateStreakInternal(data);
      this.saveLocalData(data);
    }
    return Promise.resolve(data);
  }

  // ─── Topics (40-Modul Core Curriculum) ────────────────────────────────────

  async markTopicComplete(topicId: string): Promise<UserProgress> {
    const data = this.getLocalData();
    if (!data.completedTopics.includes(topicId)) {
      data.completedTopics.push(topicId);
      data.stats.totalExercisesCompleted += 1;
      if (data.roadmap) {
        data.roadmap = syncRoadmapWithExternalActivity(data.roadmap, { topicId });
      }
      this.updateStreakInternal(data);
      this.saveLocalData(data);
    }
    return Promise.resolve(data);
  }

  async markTopicsCompleteBatch(topicIds: string[]): Promise<UserProgress> {
    const data = this.getLocalData();
    const existing = new Set(data.completedTopics);
    const addedIds: string[] = [];

    for (const rawId of topicIds) {
      if (typeof rawId !== 'string') continue;
      const trimmed = rawId.trim();
      if (!trimmed || existing.has(trimmed)) continue;
      existing.add(trimmed);
      addedIds.push(trimmed);
    }

    if (addedIds.length > 0) {
      data.completedTopics = [...data.completedTopics, ...addedIds];
      data.stats.totalExercisesCompleted += addedIds.length;
      if (data.roadmap) {
        let nextRoadmap = data.roadmap;
        for (const topicId of addedIds) {
          nextRoadmap = syncRoadmapWithExternalActivity(nextRoadmap, { topicId });
        }
        data.roadmap = nextRoadmap;
      }
      this.updateStreakInternal(data);
      this.saveLocalData(data);
    }

    return Promise.resolve(data);
  }

  async unmarkTopicComplete(topicId: string): Promise<UserProgress> {
    const data = this.getLocalData();
    data.completedTopics = data.completedTopics.filter((id) => id !== topicId);
    this.saveLocalData(data);
    return Promise.resolve(data);
  }

  async updateLastViewedTopic(topicId: string): Promise<void> {
    const data = this.getLocalData();
    data.lastViewedTopicId = topicId;
    this.saveLocalData(data);
  }

  // ─── Vault (Unified Mistake Bank) ─────────────────────────────────────────

  async addToVault(
    items: Array<
      Omit<VaultItem, 'id' | 'addedAt' | 'reviewCount'> & {
        options?: string[];
        explanation?: string;
      }
    >,
  ): Promise<UserProgress> {
    const data = this.getLocalData();
    const now = new Date().toISOString();
    const canonicalInputs = items
      .filter((item) => item.sourceType !== 'flashcard')
      .map((item) => ({
        sourceType: (item.sourceType === 'module-quiz' ? 'module' : 'quiz') as 'module' | 'quiz',
        question: item.question,
        options: item.options,
        correctAnswer: item.correctAnswer,
        userAnswer: item.userAnswer,
        explanation: item.explanation,
        ruleCategory: item.topicTitle,
      }));
    if (canonicalInputs.length > 0) {
      recordMistakes(canonicalInputs);
    }
    for (const item of items) {
      const exists = data.vaultItems.some((v) => v.question === item.question && v.correctAnswer === item.correctAnswer);
      if (!exists) {
        data.vaultItems.unshift({
          ...item,
          id: 'vault_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
          addedAt: now,
          reviewCount: 0,
        });
      }
    }
    this.saveLocalData(data);
    return Promise.resolve(data);
  }

  async removeFromVault(vaultItemId: string): Promise<UserProgress> {
    removeMistakeItem(vaultItemId);
    const data = this.getLocalData();
    data.vaultItems = data.vaultItems.filter((v) => v.id !== vaultItemId);
    this.saveLocalData(data);
    return Promise.resolve(data);
  }

  async markVaultItemReviewed(vaultItemId: string): Promise<UserProgress> {
    advanceMistakeReview(vaultItemId, true, false);
    const data = this.getLocalData();
    const item = data.vaultItems.find((v) => v.id === vaultItemId);
    if (item) {
      item.reviewCount += 1;
      const nextTimestamp = calculateNextReviewDate(item.reviewCount);
      item.nextReviewAt = new Date(nextTimestamp).toISOString();
    }
    this.updateStreakInternal(data);
    this.saveLocalData(data);
    return Promise.resolve(data);
  }

  // ─── Onboarding ────────────────────────────────────────────────────────────

  async completeOnboarding(opts: {
    displayName: string;
    level: string;
    dailyGoalMinutes: number;
    preferredDialect: 'en-US' | 'en-GB';
  }): Promise<UserProgress> {
    const data = this.getLocalData();
    data.displayName = opts.displayName;
    data.level = opts.level;
    data.dailyGoalMinutes = opts.dailyGoalMinutes;
    data.preferredDialect = opts.preferredDialect;
    data.hasCompletedOnboarding = true;
    this.saveLocalData(data);
    return Promise.resolve(data);
  }

  // ─── Bookmarks ─────────────────────────────────────────────────────────────

  async toggleBookmark(lessonId: string): Promise<boolean> {
    const data = this.getLocalData();
    const index = data.bookmarkedLessons.indexOf(lessonId);
    let isBookmarked: boolean;
    if (index > -1) {
      data.bookmarkedLessons.splice(index, 1);
      isBookmarked = false;
    } else {
      data.bookmarkedLessons.push(lessonId);
      isBookmarked = true;
    }
    this.saveLocalData(data);
    return Promise.resolve(isBookmarked);
  }

  // ─── Quiz ──────────────────────────────────────────────────────────────────

  async saveQuizResult(record: QuizAttemptRecord): Promise<UserProgress> {
    const data = this.getLocalData();
    data.quizAttempts[record.lessonId] = record;
    if (!data.completedLessons.includes(record.lessonId) && record.percentage >= 60) {
      data.completedLessons.push(record.lessonId);
    }
    data.stats.totalExercisesCompleted += 1;
    this.updateStreakInternal(data);
    this.saveLocalData(data);
    return Promise.resolve(data);
  }

  // ─── Writing ────────────────────────────────────────────────────────────────

  async saveWritingSubmission(submission: WritingSubmission): Promise<UserProgress> {
    const data = this.getLocalData();
    data.writingSubmissions.unshift(submission);
    data.stats.totalExercisesCompleted += 1;
    this.updateStreakInternal(data);
    this.saveLocalData(data);
    return Promise.resolve(data);
  }

  // ─── Mock Exams ─────────────────────────────────────────────────────────────

  async saveMockExamResult(
    result: Omit<MockExamResult, 'id' | 'completedAt'>,
  ): Promise<UserProgress> {
    const data = this.getLocalData();
    data.mockExamResults.unshift({
      id: 'mock_' + Date.now(),
      completedAt: new Date().toISOString(),
      ...result,
    });
    this.updateStreakInternal(data);
    this.saveLocalData(data);
    return Promise.resolve(data);
  }

  // ─── Study Time ─────────────────────────────────────────────────────────────

  async addStudyTime(minutes: number): Promise<UserProgress> {
    const data = this.getLocalData();
    data.stats.totalMinutesStudied += minutes;
    this.updateStreakInternal(data);
    this.saveLocalData(data);
    return Promise.resolve(data);
  }

  // ─── Data Portability ───────────────────────────────────────────────────────

  async exportProgressJSON(): Promise<string> {
    return Promise.resolve(JSON.stringify(this.getLocalData(), null, 2));
  }

  async importProgressJSON(jsonString: string): Promise<boolean> {
    try {
      const parsed = JSON.parse(jsonString) as UserProgress;
      if (parsed && typeof parsed === 'object' && Array.isArray(parsed.completedLessons)) {
        // Ensure new fields exist on imported data
        const merged: UserProgress = {
          ...DEFAULT_USER_PROGRESS,
          ...parsed,
          roadmap: parsed.roadmap ? reconcilePersistedRoadmap(parsed.roadmap) : parsed.roadmap,
        };
        this.saveLocalData(merged);
        return Promise.resolve(true);
      }
      return Promise.resolve(false);
    } catch {
      return Promise.resolve(false);
    }
  }

  // ─── Profile & Data Management ─────────────────────────────────────────────

  async updateProfile(opts: {
    displayName?: string;
    level?: string;
    dailyGoalMinutes?: number;
    preferredDialect?: 'en-US' | 'en-GB';
  }): Promise<UserProgress> {
    const data = this.getLocalData();
    if (opts.displayName !== undefined) data.displayName = opts.displayName;
    if (opts.level !== undefined) data.level = opts.level;
    if (opts.dailyGoalMinutes !== undefined) data.dailyGoalMinutes = opts.dailyGoalMinutes;
    if (opts.preferredDialect !== undefined) data.preferredDialect = opts.preferredDialect;
    this.saveLocalData(data);
    return Promise.resolve(data);
  }

  async recordPracticeScore(correctCount: number, totalQuestions: number): Promise<UserProgress> {
    const data = this.getLocalData();
    data.stats.totalExercisesCompleted += totalQuestions;
    this.updateStreakInternal(data);
    this.saveLocalData(data);
    return Promise.resolve(data);
  }

  async updateVocabularyMasteredCount(count: number): Promise<UserProgress> {
    const data = this.getLocalData();
    data.stats.vocabularyMasteredCount = count;
    this.saveLocalData(data);
    return Promise.resolve(data);
  }

  // ─── Smart Roadmap ─────────────────────────────────────────────────────────

  async getRoadmap(): Promise<UserRoadmapProgress> {
    const data = this.getLocalData();
    if (!data.roadmap) {
      data.roadmap = generateRoadmap('foundation-30', data.level);
      this.saveLocalData(data);
    } else {
      const reconciled = reconcilePersistedRoadmap(data.roadmap);
      if (reconciled !== data.roadmap) {
        data.roadmap = reconciled;
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        } catch {
          // ignore storage quota errors; in-memory state still uses reconciled roadmap
        }
      }
    }
    return Promise.resolve(data.roadmap);
  }

  async completeRoadmapTask(taskId: string): Promise<UserProgress> {
    const data = this.getLocalData();
    if (!data.roadmap) {
      data.roadmap = generateRoadmap('foundation-30', data.level);
    }
    const alreadyDone = data.roadmap.days.some((d) =>
      d.tasks.some((t) => t.id === taskId && t.completed),
    );
    if (!alreadyDone) {
      data.roadmap = markRoadmapTaskCompleted(data.roadmap, taskId);
      data.stats.totalExercisesCompleted += 1;
      this.updateStreakInternal(data);
      this.saveLocalData(data);
    }
    return Promise.resolve(data);
  }

  async toggleRoadmapTask(taskId: string): Promise<UserProgress> {
    const data = this.getLocalData();
    if (!data.roadmap) {
      data.roadmap = generateRoadmap('foundation-30', data.level);
    }
    const { roadmap, becameCompleted } = toggleRoadmapTaskEngine(data.roadmap, taskId);
    data.roadmap = roadmap;
    if (becameCompleted) {
      data.stats.totalExercisesCompleted += 1;
      this.updateStreakInternal(data);
    }
    this.saveLocalData(data);
    return Promise.resolve(data);
  }

  async syncExternalRoadmapActivity(opts: {
    topicId?: string;
    practiceDone?: boolean;
    flashcardDone?: boolean;
  }): Promise<UserProgress> {
    const data = this.getLocalData();
    if (!data.roadmap) {
      data.roadmap = generateRoadmap('foundation-30', data.level);
    }
    const nextRoadmap = syncRoadmapWithExternalActivity(data.roadmap, opts);
    if (nextRoadmap !== data.roadmap) {
      data.roadmap = nextRoadmap;
      this.updateStreakInternal(data);
      this.saveLocalData(data);
    }
    return Promise.resolve(data);
  }

  async switchRoadmapTarget(targetId: RoadmapTargetId): Promise<UserProgress> {
    const data = this.getLocalData();
    data.roadmap = generateRoadmap(targetId, data.level);
    this.saveLocalData(data);
    return Promise.resolve(data);
  }

  async clearAllData(): Promise<void> {
    this._cache = null;
    if (typeof window === 'undefined') return;
    try {
      Object.values(STORAGE_KEYS).forEach((key) => {
        localStorage.removeItem(key);
      });
      const dynamicKeys: string[] = [];
      for (let i = 0; i < localStorage.length; i += 1) {
        const k = localStorage.key(i);
        if (k && k.startsWith(`${STORAGE_KEYS.WRITING_AUTOSAVE}_`)) {
          dynamicKeys.push(k);
        }
      }
      dynamicKeys.forEach((k) => localStorage.removeItem(k));
    } catch (e) {
      console.warn('[Storage] Could not clear all data', e);
    }
    return Promise.resolve();
  }

  // ─── Internal ───────────────────────────────────────────────────────────────

  private updateStreakInternal(data: UserProgress): void {
    const today = toLocalISO();
    if (!data.streak.historyDates.includes(today)) {
      data.streak.historyDates.push(today);
    }

    const lastDate = data.streak.lastStudyDate;
    if (lastDate === today) return;

    const yesterday = addDaysLocalISO(-1);
    if (lastDate === yesterday) {
      data.streak.currentStreak += 1;
    } else {
      data.streak.currentStreak = 1;
    }

    if (data.streak.currentStreak > data.streak.longestStreak) {
      data.streak.longestStreak = data.streak.currentStreak;
    }

    data.streak.lastStudyDate = today;
  }
}

export const progressRepository = new LocalProgressRepository();

export async function markTopicsCompleteBatchLocal(topicIds: string[]): Promise<UserProgress> {
  return progressRepository.markTopicsCompleteBatch(topicIds);
}
