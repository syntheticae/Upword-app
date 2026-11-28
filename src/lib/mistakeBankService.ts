import { UPWORD_STORAGE_KEYS, emitStudyVaultDirty } from "./storageKeys";
import { addDaysLocalISO, isLocalDateDueOrPast, toLocalISO } from "./dateUtils";

export const MISTAKES_UPDATED_EVENT = "upword:mistakes-updated";

export type MistakeSourceType =
  | "quiz"
  | "module"
  | "doctor"
  | "ielts"
  | "collocation"
  | "mock"
  | "diagnostic"
  | "lesson";

export interface UnifiedMistakeItem {
  id: string;
  sourceType: MistakeSourceType;
  question: string;
  options?: string[];
  correctAnswer: string;
  userAnswer: string;
  explanation: string;
  ruleCategory: string;
  isMistake: boolean;
  isBookmarked?: boolean;
  userNote?: string;
  srsStage: 1 | 2 | 3 | 4 | 5;
  nextReviewAt: string; // YYYY-MM-DD local date
  addedAt: string; // ISO timestamp
  updatedAt: string; // ISO timestamp
  wrongCount: number;
}

export interface RecordMistakeInput {
  id?: string;
  sourceType: MistakeSourceType;
  question: string;
  options?: string[];
  correctAnswer: string;
  userAnswer?: string;
  explanation?: string;
  ruleCategory?: string;
}

const SRS_INTERVAL_DAYS: Record<1 | 2 | 3 | 4 | 5, number> = {
  1: 1,
  2: 3,
  3: 7,
  4: 14,
  5: 30,
};

let migratedOnce = false;

export function resetMistakeBankMigrationFlag(): void {
  migratedOnce = false;
}

function normalizeTextKey(question: string, correctAnswer: string): string {
  return `${question.trim().toLowerCase()}::${correctAnswer.trim().toLowerCase()}`;
}

function clampStage(raw: unknown): 1 | 2 | 3 | 4 | 5 {
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 1) return 1;
  if (n >= 5) return 5;
  return Math.round(n) as 1 | 2 | 3 | 4 | 5;
}

function normalizeSourceType(raw: unknown): MistakeSourceType {
  switch (raw) {
    case "quiz":
    case "module":
    case "doctor":
    case "ielts":
    case "collocation":
    case "mock":
    case "diagnostic":
    case "lesson":
      return raw;
    case "module-quiz":
      return "module";
    case "practice":
      return "quiz";
    default:
      return "quiz";
  }
}

function normalizeRawEntry(raw: Record<string, unknown>): UnifiedMistakeItem | null {
  const question = String(raw.question ?? raw.prompt ?? "").trim();
  const correctAnswer = String(raw.correctAnswer ?? "").trim();
  if (!question || !correctAnswer) return null;

  const addedAt =
    typeof raw.addedAt === "string"
      ? raw.addedAt
      : typeof raw.timestamp === "number"
        ? new Date(raw.timestamp).toISOString()
        : new Date().toISOString();

  const updatedAt = typeof raw.updatedAt === "string" ? raw.updatedAt : addedAt;
  const stage = clampStage(
    raw.srsStage ?? (typeof raw.reviewCount === "number" ? Number(raw.reviewCount) + 1 : 1),
  );

  let nextReviewAt = toLocalISO();
  if (typeof raw.nextReviewAt === "string" && raw.nextReviewAt.length >= 10) {
    nextReviewAt = raw.nextReviewAt.slice(0, 10);
  } else if (typeof raw.nextReviewAt === "number" && Number.isFinite(raw.nextReviewAt)) {
    nextReviewAt = toLocalISO(new Date(raw.nextReviewAt));
  }

  const options = Array.isArray(raw.options)
    ? raw.options.map((o) => String(o)).filter(Boolean)
    : undefined;

  return {
    id:
      typeof raw.id === "string" && raw.id.trim()
        ? raw.id
        : `mk_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    sourceType: normalizeSourceType(raw.sourceType ?? raw.type),
    question,
    options: options && options.length >= 2 ? options : undefined,
    correctAnswer,
    userAnswer: String(raw.userAnswer ?? raw.userAttempt ?? "").trim(),
    explanation: String(
      raw.explanation ?? "Pelajari kembali kaidah dan contoh kalimat yang tepat.",
    ).trim(),
    ruleCategory: String(raw.ruleCategory ?? raw.topicTitle ?? "Tata Bahasa & Akademis").trim(),
    isMistake: raw.isMistake !== false,
    isBookmarked: Boolean(raw.isBookmarked),
    userNote: typeof raw.userNote === "string" && raw.userNote.trim() ? raw.userNote.trim() : undefined,
    srsStage: stage,
    nextReviewAt,
    addedAt,
    updatedAt,
    wrongCount: Math.max(1, Number(raw.wrongCount) || 1),
  };
}

function dispatchMistakesUpdated(): void {
  if (typeof window !== "undefined" && typeof window.dispatchEvent === "function") {
    window.dispatchEvent(new CustomEvent(MISTAKES_UPDATED_EVENT));
  }
  emitStudyVaultDirty();
}

function saveItemsInternal(items: UnifiedMistakeItem[]): void {
  if (typeof window === "undefined" || !window.localStorage) return;
  try {
    const trimmed = items.slice(0, 250);
    localStorage.setItem(UPWORD_STORAGE_KEYS.mistakeVault, JSON.stringify(trimmed));
  } catch {
    // ignore storage quota errors
  }
  dispatchMistakesUpdated();
}

export function getMistakeItems(): UnifiedMistakeItem[] {
  if (typeof window === "undefined" || !window.localStorage) return [];
  try {
    const rawVault = localStorage.getItem(UPWORD_STORAGE_KEYS.mistakeVault);
    const parsedVault = rawVault ? (JSON.parse(rawVault) as unknown) : [];
    const byKey = new Map<string, UnifiedMistakeItem>();

    if (Array.isArray(parsedVault)) {
      for (const entry of parsedVault) {
        if (!entry || typeof entry !== "object") continue;
        const norm = normalizeRawEntry(entry as Record<string, unknown>);
        if (!norm) continue;
        byKey.set(normalizeTextKey(norm.question, norm.correctAnswer), norm);
      }
    }

    // One-time merge from legacy progress.vaultItems so zero user data is split or lost
    let absorbedLegacy = false;
    if (!migratedOnce) {
      migratedOnce = true;
      const rawProgress = localStorage.getItem(UPWORD_STORAGE_KEYS.progress);
      if (rawProgress) {
        try {
          const parsedProgress = JSON.parse(rawProgress) as { vaultItems?: unknown[] };
          if (Array.isArray(parsedProgress.vaultItems) && parsedProgress.vaultItems.length > 0) {
            for (const legacy of parsedProgress.vaultItems) {
              if (!legacy || typeof legacy !== "object") continue;
              const rec = legacy as Record<string, unknown>;
              if (rec.sourceType === "flashcard") continue;
              const norm = normalizeRawEntry(rec);
              if (!norm) continue;
              const key = normalizeTextKey(norm.question, norm.correctAnswer);
              if (!byKey.has(key)) {
                byKey.set(key, norm);
                absorbedLegacy = true;
              }
            }
          }
        } catch {
          // ignore malformed legacy progress
        }
      }
    }

    const list = Array.from(byKey.values()).sort((a, b) =>
      b.updatedAt.localeCompare(a.updatedAt),
    );

    if (absorbedLegacy) {
      localStorage.setItem(UPWORD_STORAGE_KEYS.mistakeVault, JSON.stringify(list.slice(0, 250)));
    }
    return list;
  } catch {
    return [];
  }
}

export function getMistakeCount(): number {
  return getMistakeItems().filter((item) => item.isMistake).length;
}

export function getDueMistakes(todayISO = toLocalISO()): UnifiedMistakeItem[] {
  return getMistakeItems().filter(
    (item) => item.isMistake && isLocalDateDueOrPast(item.nextReviewAt, todayISO),
  );
}

export function getBookmarkedItems(): UnifiedMistakeItem[] {
  return getMistakeItems().filter((item) => item.isBookmarked);
}

export function recordMistakes(inputs: RecordMistakeInput[]): UnifiedMistakeItem[] {
  if (!inputs.length) return getMistakeItems();
  const current = getMistakeItems();
  const byKey = new Map<string, UnifiedMistakeItem>(
    current.map((item) => [normalizeTextKey(item.question, item.correctAnswer), item]),
  );
  const nowISO = new Date().toISOString();
  const todayISO = toLocalISO();

  for (const input of inputs) {
    const q = input.question.trim();
    const ans = input.correctAnswer.trim();
    if (!q || !ans) continue;
    const key = normalizeTextKey(q, ans);
    const existing = byKey.get(key);
    if (existing) {
      byKey.set(key, {
        ...existing,
        sourceType: input.sourceType || existing.sourceType,
        options: input.options && input.options.length >= 2 ? input.options : existing.options,
        userAnswer: input.userAnswer?.trim() || existing.userAnswer,
        explanation: input.explanation?.trim() || existing.explanation,
        ruleCategory: input.ruleCategory?.trim() || existing.ruleCategory,
        isMistake: true,
        srsStage: 1,
        nextReviewAt: todayISO,
        updatedAt: nowISO,
        wrongCount: existing.wrongCount + 1,
      });
    } else {
      byKey.set(key, {
        id:
          input.id?.trim() ||
          `mk_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        sourceType: input.sourceType,
        question: q,
        options: input.options && input.options.length >= 2 ? input.options : undefined,
        correctAnswer: ans,
        userAnswer: input.userAnswer?.trim() || "",
        explanation:
          input.explanation?.trim() ||
          "Pelajari kembali struktur, kolokasi, dan aturan tata bahasa pada soal ini.",
        ruleCategory: input.ruleCategory?.trim() || "Tata Bahasa & Akademis",
        isMistake: true,
        isBookmarked: false,
        srsStage: 1,
        nextReviewAt: todayISO,
        addedAt: nowISO,
        updatedAt: nowISO,
        wrongCount: 1,
      });
    }
  }

  const next = Array.from(byKey.values()).sort((a, b) =>
    b.updatedAt.localeCompare(a.updatedAt),
  );
  saveItemsInternal(next);
  return next;
}

export function toggleQuestionBookmark(input: RecordMistakeInput): boolean {
  const current = getMistakeItems();
  const key = normalizeTextKey(input.question, input.correctAnswer);
  const idx = current.findIndex(
    (item) => normalizeTextKey(item.question, item.correctAnswer) === key,
  );
  const nowISO = new Date().toISOString();

  if (idx >= 0) {
    const existing = current[idx];
    const nextBookmarked = !existing.isBookmarked;
    const nextList = [...current];
    if (!nextBookmarked && !existing.isMistake && !existing.userNote) {
      nextList.splice(idx, 1);
    } else {
      nextList[idx] = {
        ...existing,
        options: input.options?.length ? input.options : existing.options,
        explanation: input.explanation || existing.explanation,
        isBookmarked: nextBookmarked,
        updatedAt: nowISO,
      };
    }
    saveItemsInternal(nextList);
    return nextBookmarked;
  }

  const created: UnifiedMistakeItem = {
    id: input.id?.trim() || `bk_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    sourceType: input.sourceType,
    question: input.question.trim(),
    options: input.options && input.options.length >= 2 ? input.options : undefined,
    correctAnswer: input.correctAnswer.trim(),
    userAnswer: input.userAnswer?.trim() || "",
    explanation: input.explanation?.trim() || "",
    ruleCategory: input.ruleCategory?.trim() || "Bookmark Soal",
    isMistake: false,
    isBookmarked: true,
    srsStage: 1,
    nextReviewAt: toLocalISO(),
    addedAt: nowISO,
    updatedAt: nowISO,
    wrongCount: 0,
  };
  saveItemsInternal([created, ...current]);
  return true;
}

export function isQuestionBookmarked(question: string, correctAnswer: string): boolean {
  const key = normalizeTextKey(question, correctAnswer);
  return getMistakeItems().some(
    (item) => normalizeTextKey(item.question, item.correctAnswer) === key && Boolean(item.isBookmarked),
  );
}

export function saveMistakeNote(id: string, rawNote: string): UnifiedMistakeItem[] {
  const note = rawNote.trim().slice(0, 280);
  const nowISO = new Date().toISOString();
  const next = getMistakeItems().map((item) =>
    item.id === id ? { ...item, userNote: note || undefined, updatedAt: nowISO } : item,
  );
  saveItemsInternal(next);
  return next;
}

export function advanceMistakeReview(
  id: string,
  wasCorrect: boolean,
  graduateOnMastery = false,
): { items: UnifiedMistakeItem[]; graduated: boolean; nextStage: number } {
  const nowISO = new Date().toISOString();
  let graduated = false;
  let nextStage = 1;

  const current = getMistakeItems();
  const next: UnifiedMistakeItem[] = [];

  for (const item of current) {
    if (item.id !== id) {
      next.push(item);
      continue;
    }

    if (wasCorrect) {
      if (graduateOnMastery && item.srsStage >= 4) {
        graduated = true;
        nextStage = 5;
        if (item.isBookmarked || item.userNote) {
          next.push({
            ...item,
            isMistake: false,
            srsStage: 5,
            nextReviewAt: addDaysLocalISO(30),
            updatedAt: nowISO,
          });
        }
        continue;
      }
      const bumped = clampStage(item.srsStage + 1);
      nextStage = bumped;
      next.push({
        ...item,
        srsStage: bumped,
        nextReviewAt: addDaysLocalISO(SRS_INTERVAL_DAYS[bumped]),
        updatedAt: nowISO,
      });
    } else {
      nextStage = 1;
      next.push({
        ...item,
        isMistake: true,
        srsStage: 1,
        nextReviewAt: toLocalISO(),
        wrongCount: item.wrongCount + 1,
        updatedAt: nowISO,
      });
    }
  }

  saveItemsInternal(next);
  return { items: next, graduated, nextStage };
}

export function removeMistakeItem(id: string): UnifiedMistakeItem[] {
  const next = getMistakeItems().filter((item) => item.id !== id);
  saveItemsInternal(next);
  return next;
}

export function clearMistakeVault(): UnifiedMistakeItem[] {
  const retainedBookmarks = getMistakeItems()
    .filter((item) => item.isBookmarked)
    .map((item) => ({ ...item, isMistake: false }));
  saveItemsInternal(retainedBookmarks);
  return retainedBookmarks;
}

export function mergeCloudMistakeVault(remoteRaw: unknown[]): UnifiedMistakeItem[] {
  const local = getMistakeItems();
  const byKey = new Map<string, UnifiedMistakeItem>();

  for (const entry of remoteRaw) {
    if (!entry || typeof entry !== "object") continue;
    const norm = normalizeRawEntry(entry as Record<string, unknown>);
    if (!norm) continue;
    byKey.set(normalizeTextKey(norm.question, norm.correctAnswer), norm);
  }

  for (const item of local) {
    const key = normalizeTextKey(item.question, item.correctAnswer);
    const prev = byKey.get(key);
    if (!prev || item.updatedAt >= prev.updatedAt) {
      byKey.set(key, item);
    }
  }

  const merged = Array.from(byKey.values())
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 250);

  if (typeof window !== "undefined" && window.localStorage) {
    try {
      localStorage.setItem(UPWORD_STORAGE_KEYS.mistakeVault, JSON.stringify(merged));
    } catch {
      // ignore
    }
    window.dispatchEvent(new CustomEvent(MISTAKES_UPDATED_EVENT));
  }
  return merged;
}
