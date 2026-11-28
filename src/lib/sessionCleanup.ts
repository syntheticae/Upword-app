import { revenueCatService } from "./revenueCatService";
import { clearAgendaReminders, syncSrsReviewNotification } from "./notifications";
import { setStudyVaultOwner } from "./studyVaultSyncService";
import { publishWidgetSnapshot } from "./widgetBridge";
import { resetMistakeBankMigrationFlag } from "./mistakeBankService";
import { progressRepository } from "../services/storage";
import { useAppStore } from "../stores/useAppStore";
import { UPWORD_STORAGE_KEYS } from "./storageKeys";

export { UPWORD_STORAGE_KEYS };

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

  const preservedKeys = new Set<string>([UPWORD_STORAGE_KEYS.reviewPrompt]);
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

  progressRepository.clearCache();
  resetMistakeBankMigrationFlag();
  useAppStore.getState().resetStore();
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
    publishWidgetSnapshot(null),
  ]);
}
