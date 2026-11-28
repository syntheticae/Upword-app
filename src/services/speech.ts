import { UPWORD_STORAGE_KEYS } from "../lib/storageKeys";

export type SpeechDialect = "en-US" | "en-GB" | "en-AU";

let activeUtterance: SpeechSynthesisUtterance | null = null;
let pendingTimer: number | undefined;
let cachedVoices: SpeechSynthesisVoice[] = [];

function primeVoices(): SpeechSynthesisVoice[] {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
  const list = window.speechSynthesis.getVoices();
  if (list.length > 0) {
    cachedVoices = list;
  } else if (cachedVoices.length === 0 && "onvoiceschanged" in window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = () => {
      cachedVoices = window.speechSynthesis.getVoices();
    };
  }
  return cachedVoices.length > 0 ? cachedVoices : list;
}

export function getPreferredDialect(): "en-US" | "en-GB" {
  if (typeof window === "undefined" || !window.localStorage) return "en-US";
  try {
    return localStorage.getItem(UPWORD_STORAGE_KEYS.speechDialect) === "en-GB"
      ? "en-GB"
      : "en-US";
  } catch {
    return "en-US";
  }
}

export function setPreferredDialect(dialect: "en-US" | "en-GB"): void {
  if (typeof window === "undefined" || !window.localStorage) return;
  try {
    localStorage.setItem(UPWORD_STORAGE_KEYS.speechDialect, dialect);
  } catch {
    // ignore
  }
}

/**
 * Native Web Speech API synthesis helper with iOS WKWebView stability guards:
 * - Reads user's global US/UK dialect preference automatically
 * - Keeps activeUtterance module-scoped to prevent JSC garbage collection mid-speech
 * - Avoids same-tick cancel()->speak() drop bug on WebKit
 */
export function playTextToSpeech(
  text: string,
  options?: {
    lang?: SpeechDialect;
    rate?: number;
    pitch?: number;
    onEnd?: () => void;
    onError?: (err: unknown) => void;
  },
): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window) || !text.trim()) {
    return false;
  }

  try {
    if (pendingTimer !== undefined) {
      window.clearTimeout(pendingTimer);
      pendingTimer = undefined;
    }

    const wasSpeaking = window.speechSynthesis.speaking || window.speechSynthesis.pending;
    window.speechSynthesis.cancel();
    activeUtterance = null;

    const targetLang = options?.lang || getPreferredDialect();
    const speakNow = () => {
      try {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = targetLang;
        utterance.rate = options?.rate ?? 0.94;
        utterance.pitch = options?.pitch ?? 1.0;

        const voices = primeVoices();
        const preferredVoice =
          voices.find(
            (v) =>
              v.lang.toLowerCase().startsWith(targetLang.toLowerCase()) &&
              !v.name.includes("Google"),
          ) ||
          voices.find((v) => v.lang.toLowerCase().startsWith(targetLang.toLowerCase())) ||
          voices.find((v) => v.lang.toLowerCase().startsWith("en"));

        if (preferredVoice) {
          utterance.voice = preferredVoice;
        }

        utterance.onend = () => {
          if (activeUtterance === utterance) activeUtterance = null;
          options?.onEnd?.();
        };
        utterance.onerror = (err) => {
          if (activeUtterance === utterance) activeUtterance = null;
          options?.onError?.(err);
        };

        activeUtterance = utterance;
        window.speechSynthesis.speak(utterance);
      } catch (e) {
        activeUtterance = null;
        options?.onError?.(e);
      }
    };

    if (wasSpeaking) {
      pendingTimer = window.setTimeout(() => {
        pendingTimer = undefined;
        speakNow();
      }, 35);
    } else {
      speakNow();
    }

    return true;
  } catch (e) {
    console.error("TTS error", e);
    return false;
  }
}

export const playNativeAudio = playTextToSpeech;

export function stopTextToSpeech(): void {
  if (typeof window === "undefined") return;
  if (pendingTimer !== undefined) {
    window.clearTimeout(pendingTimer);
    pendingTimer = undefined;
  }
  activeUtterance = null;
  if ("speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}
