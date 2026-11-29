import { supabase } from "./supabase";
import { UPWORD_STORAGE_KEYS, VAULT_DIRTY_EVENT, emitStudyVaultDirty } from "./storageKeys";
import { mergeCloudMistakeVault } from "./mistakeBankService";
import { loadMasteryMap, type MasteryProgressMap } from "./masteryPathService";
import { readSavedVocabSize, type VocabSizeResult } from "../data/vocab-size-test";
import type { ExamPlan } from "../types";
import type { UserProgress, WritingSubmission } from "../types/user";

export { VAULT_DIRTY_EVENT, emitStudyVaultDirty };
export const GUEST_VAULT_PENDING_KEY = "upword_vault_guest_upgrade";

interface UpwordStudyVaultRow {
  user_id: string;
  progress_snapshot: Partial<UserProgress> | null;
  mistake_vault: unknown[] | null;
  writing_submissions: WritingSubmission[] | null;
  exam_plan: Partial<ExamPlan> | null;
  srs_deck?: Record<string, unknown> | null;
  mastered_vocab?: Record<string, boolean> | null;
  mastery_units?: MasteryProgressMap | null;
  vocab_size?: VocabSizeResult | null;
  updated_at: string;
}

interface VaultSession {
  ownerId: string | null;
  controller: AbortController;
  pushTimer?: number;
}

let session: VaultSession = {
  ownerId: null,
  controller: new AbortController(),
};

export function setStudyVaultOwner(userId: string | null): void {
  if (session.ownerId === userId) return;
  if (session.pushTimer !== undefined && typeof window !== "undefined") {
    window.clearTimeout(session.pushTimer);
  }
  session.controller.abort();
  session = {
    ownerId: userId,
    controller: new AbortController(),
  };
}

function toEpoch(iso?: string | null): number {
  if (!iso) return 0;
  const ms = Date.parse(iso);
  return Number.isFinite(ms) ? ms : 0;
}

function hasMeaningfulProgress(p?: Partial<UserProgress> | null): boolean {
  if (!p) return false;
  return (
    (p.completedLessons?.length ?? 0) > 0 ||
    (p.completedTopics?.length ?? 0) > 0 ||
    (p.writingSubmissions?.length ?? 0) > 0 ||
    (p.mockExamResults?.length ?? 0) > 0 ||
    (p.stats?.totalExercisesCompleted ?? 0) > 0 ||
    (p.stats?.totalMinutesStudied ?? 0) > 0 ||
    (p.streak?.currentStreak ?? 0) > 0 ||
    Boolean(p.hasCompletedOnboarding)
  );
}

export function mergeUserProgressSnapshots(
  local: Partial<UserProgress> | null | undefined,
  remote: Partial<UserProgress> | null | undefined,
  remoteUpdatedAt?: string | null,
): Partial<UserProgress> {
  const localObj = local || {};
  const remoteObj = remote || {};
  const localMeaningful = hasMeaningfulProgress(localObj);
  const remoteMeaningful = hasMeaningfulProgress(remoteObj);

  if (!remoteMeaningful && localMeaningful) {
    return localObj;
  }
  if (!localMeaningful && remoteMeaningful) {
    return remoteObj;
  }

  const localTs = toEpoch(localObj.updatedAt);
  const remoteTs = Math.max(toEpoch(remoteObj.updatedAt), toEpoch(remoteUpdatedAt));
  const localWinsScalar = localTs > 0 && localTs >= remoteTs;

  const mergedCompletedLessons = Array.from(
    new Set([...(remoteObj.completedLessons || []), ...(localObj.completedLessons || [])]),
  );
  const mergedCompletedTopics = Array.from(
    new Set([...(remoteObj.completedTopics || []), ...(localObj.completedTopics || [])]),
  );
  const mergedBookmarks = Array.from(
    new Set([...(remoteObj.bookmarkedLessons || []), ...(localObj.bookmarkedLessons || [])]),
  );

  // Merge writing submissions by id
  const writingMap = new Map<string, WritingSubmission>();
  for (const w of remoteObj.writingSubmissions || []) {
    if (w?.id) writingMap.set(w.id, w);
  }
  for (const w of localObj.writingSubmissions || []) {
    if (w?.id) writingMap.set(w.id, w);
  }
  const mergedWriting = Array.from(writingMap.values())
    .sort((a, b) => (b.submittedAt || "").localeCompare(a.submittedAt || ""))
    .slice(0, 60);

  // Merge mock exam results by id
  const mockMap = new Map<string, NonNullable<UserProgress["mockExamResults"]>[number]>();
  for (const m of remoteObj.mockExamResults || []) {
    if (m?.id) mockMap.set(m.id, m);
  }
  for (const m of localObj.mockExamResults || []) {
    if (m?.id) mockMap.set(m.id, m);
  }
  const mergedMocks = Array.from(mockMap.values())
    .sort((a, b) => (b.completedAt || "").localeCompare(a.completedAt || ""))
    .slice(0, 60);

  // Merge streak & historyDates
  const mergedHistoryDates = Array.from(
    new Set([...(remoteObj.streak?.historyDates || []), ...(localObj.streak?.historyDates || [])]),
  ).sort();
  const remoteLast = remoteObj.streak?.lastStudyDate || "";
  const localLast = localObj.streak?.lastStudyDate || "";
  const mergedStreak = {
    currentStreak:
      localLast >= remoteLast
        ? Math.max(localObj.streak?.currentStreak || 0, remoteLast === localLast ? remoteObj.streak?.currentStreak || 0 : 0)
        : remoteObj.streak?.currentStreak || 0,
    longestStreak: Math.max(
      localObj.streak?.longestStreak || 0,
      remoteObj.streak?.longestStreak || 0,
    ),
    lastStudyDate: localLast >= remoteLast ? localLast : remoteLast,
    historyDates: mergedHistoryDates,
  };

  const mergedStats = {
    totalMinutesStudied: Math.max(
      localObj.stats?.totalMinutesStudied || 0,
      remoteObj.stats?.totalMinutesStudied || 0,
    ),
    totalExercisesCompleted: Math.max(
      localObj.stats?.totalExercisesCompleted || 0,
      remoteObj.stats?.totalExercisesCompleted || 0,
    ),
    vocabularyMasteredCount: Math.max(
      localObj.stats?.vocabularyMasteredCount || 0,
      remoteObj.stats?.vocabularyMasteredCount || 0,
    ),
  };

  const base = localWinsScalar ? { ...remoteObj, ...localObj } : { ...localObj, ...remoteObj };
  return {
    ...base,
    completedLessons: mergedCompletedLessons,
    completedTopics: mergedCompletedTopics,
    bookmarkedLessons: mergedBookmarks,
    quizAttempts: { ...(remoteObj.quizAttempts || {}), ...(localObj.quizAttempts || {}) },
    writingSubmissions: mergedWriting,
    mockExamResults: mergedMocks,
    streak: mergedStreak,
    stats: mergedStats,
    roadmap: localWinsScalar
      ? localObj.roadmap || remoteObj.roadmap
      : remoteObj.roadmap || localObj.roadmap,
    updatedAt: new Date(Math.max(localTs, remoteTs, Date.now())).toISOString(),
  };
}

export async function pullStudyVault(
  userId: string,
): Promise<{ examPlan?: Partial<ExamPlan> } | null> {
  if (!userId || userId === "guest" || typeof window === "undefined") return null;
  const { signal } = session.controller;
  try {
    const { data, error } = await supabase
      .from("user_study_vault")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle();

    if (signal.aborted || session.ownerId !== userId) return null;

    if (error) return null;

    if (!data) {
      // First login on cloud: seed cloud if user already has local progress
      const localRaw = localStorage.getItem(UPWORD_STORAGE_KEYS.progress);
      const localParsed = localRaw ? (JSON.parse(localRaw) as Partial<UserProgress>) : null;
      if (localStorage.getItem(GUEST_VAULT_PENDING_KEY) !== userId && (hasMeaningfulProgress(localParsed) || [
        UPWORD_STORAGE_KEYS.masteryUnits, UPWORD_STORAGE_KEYS.vocabSize,
        UPWORD_STORAGE_KEYS.srsDeck, UPWORD_STORAGE_KEYS.mistakeVault,
      ].some((key) => localStorage.getItem(key)))) {
        scheduleStudyVaultPush(userId);
      }
      return {};
    }

    const row = data as UpwordStudyVaultRow;

    if (row.mastery_units) {
      const merged = { ...row.mastery_units };
      for (const [id, local] of Object.entries(loadMasteryMap())) {
        const remote = merged[id];
        merged[id] = remote ? {
          unitId: id,
          bestScore: Math.max(local.bestScore, remote.bestScore),
          passed: local.passed || remote.passed,
          inputDone: local.inputDone || remote.inputDone,
          outputDone: local.outputDone || remote.outputDone,
          chunksSaved: local.chunksSaved || remote.chunksSaved,
          skippedByPlacement: local.skippedByPlacement || remote.skippedByPlacement,
          updatedAt: toEpoch(local.updatedAt) >= toEpoch(remote.updatedAt) ? local.updatedAt : remote.updatedAt,
        } : local;
      }
      localStorage.setItem(UPWORD_STORAGE_KEYS.masteryUnits, JSON.stringify(merged));
    }
    const localVocabSize = readSavedVocabSize();
    if (row.vocab_size && toEpoch(row.vocab_size.completedAt) > toEpoch(localVocabSize?.completedAt)) {
      localStorage.setItem(UPWORD_STORAGE_KEYS.vocabSize, JSON.stringify(row.vocab_size));
    }

    if (row.progress_snapshot && Object.keys(row.progress_snapshot).length > 0) {
      const localRaw = localStorage.getItem(UPWORD_STORAGE_KEYS.progress);
      const localParsed = localRaw ? (JSON.parse(localRaw) as Partial<UserProgress>) : null;
      const remoteWithWriting: Partial<UserProgress> = {
        ...row.progress_snapshot,
        writingSubmissions:
          Array.isArray(row.writing_submissions) && row.writing_submissions.length > 0
            ? row.writing_submissions
            : row.progress_snapshot.writingSubmissions,
      };
      const merged = mergeUserProgressSnapshots(localParsed, remoteWithWriting, row.updated_at);
      localStorage.setItem(UPWORD_STORAGE_KEYS.progress, JSON.stringify(merged));
    }

    if (Array.isArray(row.mistake_vault) && row.mistake_vault.length > 0) {
      mergeCloudMistakeVault(row.mistake_vault);
    }

    if (row.srs_deck && typeof row.srs_deck === "object" && Object.keys(row.srs_deck).length > 0) {
      const localSrsRaw = localStorage.getItem(UPWORD_STORAGE_KEYS.srsDeck);
      const localSrs = localSrsRaw ? (JSON.parse(localSrsRaw) as Record<string, Record<string, unknown>>) : {};
      const mergedSrs: Record<string, unknown> = { ...row.srs_deck };
      for (const [k, v] of Object.entries(localSrs)) {
        const remoteCard = mergedSrs[k] as { lastReviewed?: number } | undefined;
        const localCard = v as { lastReviewed?: number } | undefined;
        if (!remoteCard || (localCard?.lastReviewed || 0) >= (remoteCard.lastReviewed || 0)) {
          mergedSrs[k] = v;
        }
      }
      localStorage.setItem(UPWORD_STORAGE_KEYS.srsDeck, JSON.stringify(mergedSrs));
    }

    if (
      row.mastered_vocab &&
      typeof row.mastered_vocab === "object" &&
      Object.keys(row.mastered_vocab).length > 0
    ) {
      const localVocabRaw = localStorage.getItem(UPWORD_STORAGE_KEYS.masteredVocab);
      const localVocab = localVocabRaw ? (JSON.parse(localVocabRaw) as Record<string, boolean>) : {};
      localStorage.setItem(
        UPWORD_STORAGE_KEYS.masteredVocab,
        JSON.stringify({ ...row.mastered_vocab, ...localVocab }),
      );
    }

    let pulledExamPlan: Partial<ExamPlan> | undefined;
    if (row.exam_plan && typeof row.exam_plan.examDate === "string") {
      const localPlanRaw = localStorage.getItem(UPWORD_STORAGE_KEYS.examPlan);
      if (!localPlanRaw) {
        localStorage.setItem(UPWORD_STORAGE_KEYS.examPlan, JSON.stringify(row.exam_plan));
        pulledExamPlan = row.exam_plan;
      } else {
        pulledExamPlan = JSON.parse(localPlanRaw) as Partial<ExamPlan>;
      }
    }

    return { examPlan: pulledExamPlan };
  } catch {
    return null;
  }
}

export async function pushStudyVaultNow(userId: string): Promise<void> {
  if (!userId || userId === "guest" || typeof window === "undefined") return;
  if (session.ownerId !== userId) return;
  try {
    const guestHandoff = localStorage.getItem(GUEST_VAULT_PENDING_KEY) === userId;
    const { signal } = session.controller;
    if (guestHandoff && !await pullStudyVault(userId)) return;
    if (signal.aborted || session.ownerId !== userId) return;
    const progressRaw = localStorage.getItem(UPWORD_STORAGE_KEYS.progress);
    const mistakesRaw = localStorage.getItem(UPWORD_STORAGE_KEYS.mistakeVault);
    const examPlanRaw = localStorage.getItem(UPWORD_STORAGE_KEYS.examPlan);
    const srsRaw = localStorage.getItem(UPWORD_STORAGE_KEYS.srsDeck);
    const vocabRaw = localStorage.getItem(UPWORD_STORAGE_KEYS.masteredVocab);

    const progressSnapshot = progressRaw ? (JSON.parse(progressRaw) as Partial<UserProgress>) : {};
    const mistakeVault = mistakesRaw ? (JSON.parse(mistakesRaw) as unknown[]) : [];
    const writingSubmissions = Array.isArray(progressSnapshot.writingSubmissions)
      ? progressSnapshot.writingSubmissions.slice(0, 40)
      : [];
    const examPlan = examPlanRaw ? (JSON.parse(examPlanRaw) as Partial<ExamPlan>) : {};
    const srsDeck = srsRaw ? (JSON.parse(srsRaw) as Record<string, unknown>) : {};
    const masteredVocab = vocabRaw ? (JSON.parse(vocabRaw) as Record<string, boolean>) : {};

    const snapshot = {
      user_id: userId,
      progress_snapshot: progressSnapshot,
      mistake_vault: mistakeVault.slice(0, 250),
      writing_submissions: writingSubmissions,
      exam_plan: examPlan,
      srs_deck: srsDeck,
      mastered_vocab: masteredVocab,
      updated_at: new Date().toISOString(),
    };
    const vocabSize = readSavedVocabSize();
    const extras = {
      ...(localStorage.getItem(UPWORD_STORAGE_KEYS.masteryUnits) ? { mastery_units: loadMasteryMap() } : {}),
      ...(vocabSize ? { vocab_size: vocabSize } : {}),
    };
    const table = supabase.from("user_study_vault");
    const { error } = await table.upsert({ ...snapshot, ...extras }, { onConflict: "user_id" }).abortSignal(signal);
    if (!error && guestHandoff && !signal.aborted) {
      localStorage.removeItem(GUEST_VAULT_PENDING_KEY);
    } else if (error?.code === "PGRST204" && !signal.aborted) {
      await table.upsert(snapshot, { onConflict: "user_id" }).abortSignal(signal);
    }
  } catch {
    // ignore offline sync error; next dirty/online event will retry
  }
}

export function scheduleStudyVaultPush(userId: string | null): void {
  if (!userId || userId === "guest" || typeof window === "undefined") return;
  if (session.ownerId !== userId) return;
  if (session.pushTimer !== undefined) {
    window.clearTimeout(session.pushTimer);
  }
  session.pushTimer = window.setTimeout(() => {
    session.pushTimer = undefined;
    void pushStudyVaultNow(userId);
  }, 1500);
}
