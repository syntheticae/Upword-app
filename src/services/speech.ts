import { Capacitor, registerPlugin } from "@capacitor/core";
import { UPWORD_STORAGE_KEYS } from "../lib/storageKeys";

export type SpeechDialect = "en-US" | "en-GB" | "en-AU";

interface UpwordSpeechPlugin {
  speak(options: { text: string; lang: string; rate?: number; pitch?: number }): Promise<{ spoken?: boolean; interrupted?: boolean }>;
  stop(): Promise<void>;
}

const UpwordSpeech = registerPlugin<UpwordSpeechPlugin>("UpwordSpeech");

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
  if (typeof window === "undefined" || !text.trim()) {
    return false;
  }

  const targetLang = options?.lang || getPreferredDialect();

  // Prefer native iOS AVSpeechSynthesizer bridge on Capacitor (offline, reliable, ignores silent switch)
  if (Capacitor.isNativePlatform()) {
    void UpwordSpeech.speak({
      text: text.trim(),
      lang: targetLang,
      rate: options?.rate ?? 0.94,
      pitch: options?.pitch ?? 1.0,
    })
      .then((res) => {
        if (!res?.interrupted) options?.onEnd?.();
      })
      .catch((err) => {
        options?.onError?.(err);
      });
    return true;
  }

  if (!("speechSynthesis" in window)) {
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
  if (Capacitor.isNativePlatform()) {
    void UpwordSpeech.stop().catch(() => {});
  }
  if ("speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

export interface DialogueSegment {
  speaker: string;
  role: "A" | "B";
  lang: "en-US" | "en-GB";
  pitch?: number;
  rate?: number;
  text: string;
}

export function playDialogueSequence(
  segments: DialogueSegment[],
  options?: {
    rateMultiplier?: number;
    startIndex?: number;
    onSegmentChange?: (index: number) => void;
    onComplete?: () => void;
    onError?: () => void;
  },
): () => void {
  if (
    typeof window === "undefined" ||
    !("speechSynthesis" in window) ||
    segments.length === 0
  ) {
    options?.onError?.();
    return () => {};
  }

  let cancelled = false;
  let seqTimer: number | undefined;
  const speed = options?.rateMultiplier ?? 1.0;
  stopTextToSpeech();

  const speakAt = (index: number) => {
    if (cancelled) return;
    if (index >= segments.length) {
      activeUtterance = null;
      options?.onComplete?.();
      return;
    }

    const seg = segments[index];
    options?.onSegmentChange?.(index);

    try {
      const utterance = new SpeechSynthesisUtterance(seg.text);
      utterance.lang = seg.lang;
      utterance.rate = Math.max(0.7, Math.min(1.25, (seg.rate ?? 0.95) * speed));
      utterance.pitch = seg.pitch ?? (seg.role === "A" ? 0.94 : 1.08);

      const voices = primeVoices();
      const matched = voices.filter((v) =>
        v.lang.toLowerCase().startsWith(seg.lang.toLowerCase()),
      );
      const fallback = voices.filter((v) => v.lang.toLowerCase().startsWith("en"));
      const pool = matched.length > 0 ? matched : fallback;
      if (pool.length > 0) {
        utterance.voice = seg.role === "B" && pool.length > 1 ? pool[1] : pool[0];
      }

      utterance.onend = () => {
        if (cancelled) return;
        seqTimer = window.setTimeout(() => speakAt(index + 1), 220);
      };
      utterance.onerror = () => {
        if (!cancelled) options?.onError?.();
      };

      activeUtterance = utterance;
      window.speechSynthesis.speak(utterance);
    } catch {
      if (!cancelled) options?.onError?.();
    }
  };

  seqTimer = window.setTimeout(
    () => speakAt(Math.max(0, options?.startIndex ?? 0)),
    40,
  );

  return () => {
    cancelled = true;
    if (seqTimer !== undefined) window.clearTimeout(seqTimer);
    stopTextToSpeech();
  };
}
