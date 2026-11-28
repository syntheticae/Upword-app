import { UPWORD_STORAGE_KEYS } from "./sessionCleanup";
import { requestNativeAppReview } from "./widgetBridge";

export type ReviewMilestone = "passed_target" | "retest_improved" | "exam_completed";

export interface ReviewPromptState {
  lastPromptAt: number;
  promptTimestamps: number[];
}

export const REVIEW_MIN_SESSIONS = 3;
export const REVIEW_COOLDOWN_MS = 90 * 24 * 60 * 60 * 1000;
const YEAR_MS = 365 * 24 * 60 * 60 * 1000;
const MAX_PROMPTS_PER_YEAR = 3;

const ALLOWED_MILESTONES = new Set<ReviewMilestone>([
  "passed_target",
  "retest_improved",
  "exam_completed",
]);

export function loadReviewPromptState(): ReviewPromptState {
  if (typeof window === "undefined" || !window.localStorage) {
    return { lastPromptAt: 0, promptTimestamps: [] };
  }
  try {
    const raw = localStorage.getItem(UPWORD_STORAGE_KEYS.reviewPrompt);
    if (!raw) return { lastPromptAt: 0, promptTimestamps: [] };
    const parsed = JSON.parse(raw) as Partial<ReviewPromptState>;
    const promptTimestamps = Array.isArray(parsed.promptTimestamps)
      ? parsed.promptTimestamps.filter((n): n is number => typeof n === "number" && Number.isFinite(n))
      : [];
    return {
      lastPromptAt: typeof parsed.lastPromptAt === "number" && Number.isFinite(parsed.lastPromptAt)
        ? parsed.lastPromptAt
        : 0,
      promptTimestamps,
    };
  } catch {
    return { lastPromptAt: 0, promptTimestamps: [] };
  }
}

export function saveReviewPromptState(state: ReviewPromptState): void {
  if (typeof window === "undefined" || !window.localStorage) return;
  try {
    localStorage.setItem(UPWORD_STORAGE_KEYS.reviewPrompt, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export function shouldRequestReview(
  state: ReviewPromptState,
  milestone: ReviewMilestone,
  completedSessions: number,
  nowMs = Date.now(),
): boolean {
  if (!ALLOWED_MILESTONES.has(milestone)) return false;
  if (completedSessions < REVIEW_MIN_SESSIONS) return false;
  if (state.lastPromptAt > 0 && nowMs - state.lastPromptAt < REVIEW_COOLDOWN_MS) return false;
  const recentYear = state.promptTimestamps.filter((t) => nowMs - t < YEAR_MS);
  if (recentYear.length >= MAX_PROMPTS_PER_YEAR) return false;
  return true;
}

export function recordReviewPromptTriggered(
  state: ReviewPromptState,
  nowMs = Date.now(),
): ReviewPromptState {
  const promptTimestamps = [...state.promptTimestamps.filter((t) => nowMs - t < YEAR_MS), nowMs];
  return {
    lastPromptAt: nowMs,
    promptTimestamps,
  };
}

export async function maybeRequestReviewForMilestone(
  milestone: ReviewMilestone,
  completedSessions: number,
  nowMs = Date.now(),
): Promise<boolean> {
  const current = loadReviewPromptState();
  if (!shouldRequestReview(current, milestone, completedSessions, nowMs)) {
    return false;
  }
  const requested = await requestNativeAppReview();
  if (requested) {
    saveReviewPromptState(recordReviewPromptTriggered(current, nowMs));
  }
  return requested;
}
