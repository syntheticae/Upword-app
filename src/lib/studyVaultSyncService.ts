import { supabase } from "./supabase";
import { UPWORD_STORAGE_KEYS } from "./sessionCleanup";
import type { ExamPlan } from "../types";
import type { UserProgress } from "../types/user";

export const VAULT_DIRTY_EVENT = "upword:vault-dirty";

interface UpwordStudyVaultRow {
  user_id: string;
  progress_snapshot: Partial<UserProgress> | null;
  mistake_vault: unknown[] | null;
  writing_submissions: unknown[] | null;
  exam_plan: Partial<ExamPlan> | null;
  updated_at: string;
}

let activeOwnerId: string | null = null;
let pushTimer: number | undefined;

export function setStudyVaultOwner(userId: string | null): void {
  if (activeOwnerId === userId) return;
  if (pushTimer !== undefined && typeof window !== "undefined") {
    window.clearTimeout(pushTimer);
    pushTimer = undefined;
  }
  activeOwnerId = userId;
}

export function emitStudyVaultDirty(): void {
  if (typeof window === "undefined" || typeof window.dispatchEvent !== "function") return;
  window.dispatchEvent(new CustomEvent(VAULT_DIRTY_EVENT));
}

export async function pullStudyVault(userId: string): Promise<void> {
  if (!userId || userId === "guest" || typeof window === "undefined") return;
  try {
    const { data, error } = await supabase
      .from("user_study_vault")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle();

    if (error || !data) return;
    const row = data as UpwordStudyVaultRow;

    if (row.progress_snapshot && Object.keys(row.progress_snapshot).length > 0) {
      const localRaw = localStorage.getItem(UPWORD_STORAGE_KEYS.progress);
      const localParsed = localRaw ? (JSON.parse(localRaw) as Partial<UserProgress>) : {};
      const mergedCompletedLessons = Array.from(
        new Set([
          ...(localParsed.completedLessons || []),
          ...(row.progress_snapshot.completedLessons || []),
        ]),
      );
      const mergedCompletedTopics = Array.from(
        new Set([
          ...(localParsed.completedTopics || []),
          ...(row.progress_snapshot.completedTopics || []),
        ]),
      );
      const merged = {
        ...row.progress_snapshot,
        ...localParsed,
        completedLessons: mergedCompletedLessons,
        completedTopics: mergedCompletedTopics,
      };
      localStorage.setItem(UPWORD_STORAGE_KEYS.progress, JSON.stringify(merged));
    }

    if (Array.isArray(row.mistake_vault) && row.mistake_vault.length > 0) {
      const localMistakesRaw = localStorage.getItem(UPWORD_STORAGE_KEYS.mistakeVault);
      const localMistakes = localMistakesRaw ? (JSON.parse(localMistakesRaw) as Array<{ id?: string }>) : [];
      const byId = new Map<string, unknown>();
      for (const item of row.mistake_vault as Array<{ id?: string }>) {
        if (item?.id) byId.set(item.id, item);
      }
      for (const item of localMistakes) {
        if (item?.id) byId.set(item.id, item);
      }
      localStorage.setItem(UPWORD_STORAGE_KEYS.mistakeVault, JSON.stringify([...byId.values()]));
    }

    if (row.exam_plan && typeof row.exam_plan.examDate === "string") {
      const localPlanRaw = localStorage.getItem(UPWORD_STORAGE_KEYS.examPlan);
      if (!localPlanRaw) {
        localStorage.setItem(UPWORD_STORAGE_KEYS.examPlan, JSON.stringify(row.exam_plan));
      }
    }
  } catch {
    // ignore offline sync error
  }
}

export async function pushStudyVaultNow(userId: string): Promise<void> {
  if (!userId || userId === "guest" || typeof window === "undefined") return;
  try {
    const progressRaw = localStorage.getItem(UPWORD_STORAGE_KEYS.progress);
    const mistakesRaw = localStorage.getItem(UPWORD_STORAGE_KEYS.mistakeVault);
    const examPlanRaw = localStorage.getItem(UPWORD_STORAGE_KEYS.examPlan);

    const progressSnapshot = progressRaw ? (JSON.parse(progressRaw) as Partial<UserProgress>) : {};
    const mistakeVault = mistakesRaw ? (JSON.parse(mistakesRaw) as unknown[]) : [];
    const writingSubmissions = Array.isArray(progressSnapshot.writingSubmissions)
      ? progressSnapshot.writingSubmissions.slice(0, 40)
      : [];
    const examPlan = examPlanRaw ? (JSON.parse(examPlanRaw) as Partial<ExamPlan>) : {};

    await supabase.from("user_study_vault").upsert(
      {
        user_id: userId,
        progress_snapshot: progressSnapshot,
        mistake_vault: mistakeVault.slice(0, 200),
        writing_submissions: writingSubmissions,
        exam_plan: examPlan,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id" },
    );
  } catch {
    // ignore offline sync error
  }
}

export function scheduleStudyVaultPush(userId: string | null): void {
  if (!userId || userId === "guest" || typeof window === "undefined") return;
  if (pushTimer !== undefined) {
    window.clearTimeout(pushTimer);
  }
  pushTimer = window.setTimeout(() => {
    pushTimer = undefined;
    void pushStudyVaultNow(userId);
  }, 1500);
}
