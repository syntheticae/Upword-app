import type { QuizSessionConfig } from "../types";

const QUIZ_DRAFT_KEY = "upword_quiz_draft_v1";

export interface UpwordQuizDraft {
  ownerId: string;
  session: QuizSessionConfig;
  currentIndex: number;
  answers: Array<string | null>;
  flagged: number[];
  startedAt: number;
  timeLeftSeconds: number | null;
  attemptSeed?: number;
  questionIds?: string[];
  savedAt: number;
}

export function readQuizDraft(ownerId: string): UpwordQuizDraft | null {
  if (typeof window === "undefined" || !window.localStorage) return null;
  try {
    const raw = localStorage.getItem(QUIZ_DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<UpwordQuizDraft>;
    if (
      !parsed ||
      parsed.ownerId !== ownerId ||
      !parsed.session ||
      !Array.isArray(parsed.session.questions) ||
      parsed.session.questions.length === 0 ||
      !Array.isArray(parsed.answers)
    ) {
      return null;
    }
    // Expire stale drafts older than 24 hours
    if (typeof parsed.savedAt === "number" && Date.now() - parsed.savedAt > 86_400_000) {
      localStorage.removeItem(QUIZ_DRAFT_KEY);
      return null;
    }
    return parsed as UpwordQuizDraft;
  } catch {
    return null;
  }
}

export function writeQuizDraft(draft: UpwordQuizDraft): void {
  if (typeof window === "undefined" || !window.localStorage) return;
  try {
    localStorage.setItem(
      QUIZ_DRAFT_KEY,
      JSON.stringify({ ...draft, savedAt: Date.now() }),
    );
  } catch {
    // ignore storage quota error
  }
}

export function clearQuizDraft(): void {
  if (typeof window === "undefined" || !window.localStorage) return;
  try {
    localStorage.removeItem(QUIZ_DRAFT_KEY);
  } catch {
    // ignore
  }
}
