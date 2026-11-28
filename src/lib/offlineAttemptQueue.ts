import { supabase } from "./supabase";
import type { AttemptRecord } from "../types";

function pendingKeyFor(userId: string): string {
  return `upword_pending_attempts_${userId}`;
}

function cacheKeyFor(userId: string): string {
  return `upword_cached_attempts_${userId}`;
}

export function mergeAttemptLists(...lists: AttemptRecord[][]): AttemptRecord[] {
  const byId = new Map<string, AttemptRecord>();
  for (const list of lists) {
    for (const item of list) {
      if (item && typeof item.id === "string" && item.id) {
        byId.set(item.id, item);
      }
    }
  }
  return Array.from(byId.values())
    .sort((a, b) => (b.created_at || "").localeCompare(a.created_at || ""))
    .slice(0, 120);
}

export function loadCachedUserAttempts(userId: string): AttemptRecord[] {
  if (typeof window === "undefined" || !userId) return [];
  try {
    const raw = localStorage.getItem(cacheKeyFor(userId));
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? (parsed as AttemptRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveCachedUserAttempts(userId: string, attempts: AttemptRecord[]): void {
  if (typeof window === "undefined" || !userId) return;
  try {
    localStorage.setItem(cacheKeyFor(userId), JSON.stringify(attempts.slice(0, 120)));
  } catch {
    // ignore
  }
}

export function loadPendingAttempts(userId: string): AttemptRecord[] {
  if (typeof window === "undefined" || !userId) return [];
  try {
    const raw = localStorage.getItem(pendingKeyFor(userId));
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? (parsed as AttemptRecord[]) : [];
  } catch {
    return [];
  }
}

export function enqueuePendingAttempt(userId: string, record: AttemptRecord): void {
  if (typeof window === "undefined" || !userId) return;
  const existing = loadPendingAttempts(userId);
  const next = mergeAttemptLists([record], existing).slice(0, 60);
  try {
    localStorage.setItem(pendingKeyFor(userId), JSON.stringify(next));
  } catch {
    // ignore
  }
}

export async function flushPendingAttempts(userId: string): Promise<number> {
  if (typeof window === "undefined" || !userId) return 0;
  const pending = loadPendingAttempts(userId);
  if (pending.length === 0) return 0;

  const remaining: AttemptRecord[] = [];
  let flushed = 0;

  for (const item of pending) {
    try {
      const { error } = await supabase.from("user_attempts").insert({
        user_id: userId,
        attempt_type: item.attempt_type,
        subject_category: item.subject_category,
        score: item.score,
        total_questions: item.total_questions,
        correct_answers: item.correct_answers,
        time_taken_seconds: item.time_taken_seconds,
        band_or_cefr: item.band_or_cefr ?? null,
      });
      if (error) {
        remaining.push(item);
      } else {
        flushed += 1;
      }
    } catch {
      remaining.push(item);
    }
  }

  try {
    if (remaining.length === 0) {
      localStorage.removeItem(pendingKeyFor(userId));
    } else {
      localStorage.setItem(pendingKeyFor(userId), JSON.stringify(remaining));
    }
  } catch {
    // ignore
  }
  return flushed;
}
