import { Haptics, ImpactStyle, NotificationType } from "@capacitor/haptics";

const HAPTICS_KEY = "upword_haptics_enabled";

export function isHapticsEnabled(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(HAPTICS_KEY) !== "false";
  } catch {
    return true;
  }
}

export function setHapticsEnabled(enabled: boolean): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(HAPTICS_KEY, enabled ? "true" : "false");
  } catch {
    // ignore
  }
}

export async function triggerHaptic(
  style: "light" | "medium" | "heavy" = "light",
): Promise<void> {
  if (!isHapticsEnabled()) return;
  try {
    const impactStyle =
      style === "heavy"
        ? ImpactStyle.Heavy
        : style === "medium"
          ? ImpactStyle.Medium
          : ImpactStyle.Light;
    await Haptics.impact({ style: impactStyle });
  } catch {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(style === "heavy" ? 20 : style === "medium" ? 12 : 6);
    }
  }
}

export async function triggerSelectionHaptic(): Promise<void> {
  if (!isHapticsEnabled()) return;
  try {
    await Haptics.selectionStart();
    await Haptics.selectionChanged();
    await Haptics.selectionEnd();
  } catch {
    await triggerHaptic("light");
  }
}

export async function triggerSuccessHaptic(): Promise<void> {
  if (!isHapticsEnabled()) return;
  try {
    await Haptics.notification({ type: NotificationType.Success });
  } catch {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate([10, 25, 12]);
    }
  }
}

export async function triggerWarningHaptic(): Promise<void> {
  if (!isHapticsEnabled()) return;
  try {
    await Haptics.notification({ type: NotificationType.Warning });
  } catch {
    await triggerHaptic("medium");
  }
}
