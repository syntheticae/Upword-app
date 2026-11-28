import { revenueCatService } from "./revenueCatService";
import { clearAgendaReminders, syncSrsReviewNotification } from "./notifications";
import { setStudyVaultOwner } from "./studyVaultSyncService";

export const UPWORD_STORAGE_KEYS = {
  theme: "upword_theme",
  quizFontSize: "upword_quiz_font_size",
  reviewPrompt: "upword_review_prompt_v1",
  guestMode: "upword_guest_mode",
  onboarded: "upword_onboarded_v1",
  examPlan: "upword_exam_plan",
  guestProfile: "upword_guest_profile",
  guestAttempts: "upword_guest_attempts",
  progress: "upword_english_user_progress_v2",
  srsDeck: "upword_srs_deck",
  masteredVocab: "upword_mastered_vocab",
  diagnosticAnswers: "upword_diagnostic_answers",
  diagnosticSubmitted: "upword_diagnostic_submitted",
  mistakeVault: "upword_mistake_vault",
  writingAutosave: "upword_writing_autosave",
  quizPreferences: "upword_quiz_preferences_v1",
  linkedWebSessions: "upword_linked_web_sessions_v1",
} as const;

export function onboardedKeyForUser(userId?: string | null): string {
  const clean = userId && userId !== "guest" ? userId : "guest";
  return `upword_onboarded_${clean}`;
}

export function clearAllLocalUserSessionData(options?: {
  preserveTheme?: boolean;
  preserveGuestMode?: boolean;
  preserveAuthSession?: boolean;
}): void {
  if (typeof window === "undefined" || !window.localStorage) return;

  const preservedKeys = new Set<string>();
  if (options?.preserveTheme !== false) {
    preservedKeys.add(UPWORD_STORAGE_KEYS.theme);
    preservedKeys.add(UPWORD_STORAGE_KEYS.quizFontSize);
  }
  if (options?.preserveGuestMode) {
    preservedKeys.add(UPWORD_STORAGE_KEYS.guestMode);
  }

  const toRemove: string[] = [];
  for (let i = 0; i < localStorage.length; i += 1) {
    const key = localStorage.key(i);
    if (!key) continue;
    if (preservedKeys.has(key)) continue;
    if (options?.preserveAuthSession && (key.startsWith("sb-") || key.startsWith("upword_onboarded_"))) continue;

    if (key.startsWith("upword_") || key.startsWith("sb-")) {
      toRemove.push(key);
    }
  }

  for (const k of toRemove) {
    try {
      localStorage.removeItem(k);
    } catch {
      // ignore
    }
  }

  try {
    sessionStorage.clear();
  } catch {
    // ignore
  }
}

export async function performSessionTeardown(options?: {
  preserveTheme?: boolean;
}): Promise<void> {
  clearAllLocalUserSessionData({ preserveTheme: options?.preserveTheme ?? true });
  await Promise.all([
    Promise.resolve(setStudyVaultOwner(null)),
    revenueCatService.logOut(),
    syncSrsReviewNotification(0, false, ""),
    clearAgendaReminders(),
  ]);
}
