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

export type ErrorTagId =
  | "SUBJ-MISSING"
  | "CASE-SUBJ-OBJ"
  | "TOBE-PLUS-VERB"
  | "SVA-BASIC"
  | "SVA-INTERVENING"
  | "DO-DOUBLE-MARK"
  | "ARTICLE-PLURAL"
  | "PP-VS-PS"
  | "VERB-PATTERN"
  | "FRAGMENT-RUNON"
  | "PASSIVE-VOICE"
  | "CLAUSE-ORDER"
  | "WORD-FORM"
  | "PARALLELISM";

export interface ErrorTagMeta {
  label: string;
  shortLabel: string;
  recommendedModuleId: string;
}

export const ERROR_TAG_META: Record<ErrorTagId, ErrorTagMeta> = {
  "SUBJ-MISSING": {
    label: "Subjek Hilang & Dummy It/There",
    shortLabel: "Subjek Hilang",
    recommendedModuleId: "modul-01-subject-pronouns",
  },
  "CASE-SUBJ-OBJ": {
    label: "Kasus Pronoun Subjek vs Objek",
    shortLabel: "Subjek vs Objek",
    recommendedModuleId: "modul-01b-object-pronouns",
  },
  "TOBE-PLUS-VERB": {
    label: "To Be + Kata Kerja Aktif",
    shortLabel: "To Be + Verb",
    recommendedModuleId: "modul-02-to-be-foundations",
  },
  "SVA-BASIC": {
    label: "Kesesuaian Subjek-Verb Dasar (-s/-es)",
    shortLabel: "SVA Dasar",
    recommendedModuleId: "modul-05-subject-verb-agreement-fundamental",
  },
  "SVA-INTERVENING": {
    label: "SVA Lanjutan & Frasa Sisipan",
    shortLabel: "SVA Sisipan",
    recommendedModuleId: "modul-24-subject-verb-agreement-advanced",
  },
  "DO-DOUBLE-MARK": {
    label: "Double Marking Do/Does/Did",
    shortLabel: "Do/Does/Did",
    recommendedModuleId: "modul-04-do-does-did-operator",
  },
  "ARTICLE-PLURAL": {
    label: "Artikel (a/an/the) & Uncountable",
    shortLabel: "Artikel & Jamak",
    recommendedModuleId: "modul-08-articles-system",
  },
  "PP-VS-PS": {
    label: "Past Simple vs Present Perfect",
    shortLabel: "Past vs Perfect",
    recommendedModuleId: "modul-a2-past-simple-vs-present-perfect",
  },
  "VERB-PATTERN": {
    label: "Pola Kata Kerja (V-ing / To V / Modal)",
    shortLabel: "Pola Verb",
    recommendedModuleId: "modul-b1-gerunds-infinitives",
  },
  "FRAGMENT-RUNON": {
    label: "Fragment, Run-on & Comma Splice",
    shortLabel: "Fragment/Run-on",
    recommendedModuleId: "modul-a2-core-verb-patterns-and-clauses",
  },
  "PASSIVE-VOICE": {
    label: "Bentuk & Makna Passive Voice",
    shortLabel: "Passive Voice",
    recommendedModuleId: "modul-29-passive-voice",
  },
  "CLAUSE-ORDER": {
    label: "Urutan Klausa, Relative & Inversi",
    shortLabel: "Urutan Klausa",
    recommendedModuleId: "modul-33-noun-clauses-embedded-questions",
  },
  "WORD-FORM": {
    label: "Kelas Kata & Preposisi Terikat",
    shortLabel: "Kelas Kata",
    recommendedModuleId: "modul-21-dependent-prepositions",
  },
  PARALLELISM: {
    label: "Struktur Paralel & Kohesi Kalimat",
    shortLabel: "Paralelisme",
    recommendedModuleId: "modul-31-conjunctions-transitions",
  },
};

export interface ErrorTagSummary {
  tag: ErrorTagId;
  label: string;
  shortLabel: string;
  count: number;
  dueCount: number;
  recommendedModuleId: string;
}

const MODULE_ID_TO_ERROR_TAG: Record<string, ErrorTagId> = {
  "modul-01-subject-pronouns": "SUBJ-MISSING",
  "modul-01c-dummy-it-there": "SUBJ-MISSING",
  "modul-01b-object-pronouns": "CASE-SUBJ-OBJ",
  "modul-09-pronoun-declension-advanced": "CASE-SUBJ-OBJ",
  "modul-02-to-be-foundations": "TOBE-PLUS-VERB",
  "modul-00e-to-be-present-foundations": "TOBE-PLUS-VERB",
  "modul-05-subject-verb-agreement-fundamental": "SVA-BASIC",
  "modul-24-subject-verb-agreement-advanced": "SVA-INTERVENING",
  "modul-04-do-does-did-operator": "DO-DOUBLE-MARK",
  "modul-00d-5w1h-basic-questions": "DO-DOUBLE-MARK",
  "modul-06-noun-types": "ARTICLE-PLURAL",
  "modul-07-countable-uncountable": "ARTICLE-PLURAL",
  "modul-08-articles-system": "ARTICLE-PLURAL",
  "modul-10-quantifiers-distributives": "ARTICLE-PLURAL",
  "modul-a2-past-simple-vs-present-perfect": "PP-VS-PS",
  "modul-03-have-has-had-mastery": "PP-VS-PS",
  "modul-26-present-dimensions": "PP-VS-PS",
  "modul-27-past-dimensions": "PP-VS-PS",
  "modul-28-future-dimensions": "PP-VS-PS",
  "modul-b2-perfect-continuous-future-perfect": "PP-VS-PS",
  "modul-b1-gerunds-infinitives": "VERB-PATTERN",
  "modul-11-core-verb-types": "VERB-PATTERN",
  "modul-12-stative-vs-dynamic-verbs": "VERB-PATTERN",
  "modul-14-modals-auxiliaries": "VERB-PATTERN",
  "modul-15-semi-modals-phrasals": "VERB-PATTERN",
  "modul-a2-core-verb-patterns-and-clauses": "FRAGMENT-RUNON",
  "modul-a1-imperatives-basic-connectors": "FRAGMENT-RUNON",
  "modul-22-clause-anatomy": "FRAGMENT-RUNON",
  "modul-23-five-sentence-patterns": "FRAGMENT-RUNON",
  "modul-25-sentence-errors-elimination": "FRAGMENT-RUNON",
  "modul-29-passive-voice": "PASSIVE-VOICE",
  "modul-30-conditionals-logic": "CLAUSE-ORDER",
  "modul-32-relative-clauses": "CLAUSE-ORDER",
  "modul-33-noun-clauses-embedded-questions": "CLAUSE-ORDER",
  "modul-34-subjunctive-and-inversion": "CLAUSE-ORDER",
  "modul-b1-reported-speech": "CLAUSE-ORDER",
  "modul-c1-causatives-clefts": "CLAUSE-ORDER",
  "modul-00b-numbers-colors-time": "WORD-FORM",
  "modul-13-linking-verbs": "WORD-FORM",
  "modul-16-royal-order-adjectives": "WORD-FORM",
  "modul-17-participle-adjectives": "WORD-FORM",
  "modul-18-comparative-superlative": "WORD-FORM",
  "modul-19-adverbs-placement": "WORD-FORM",
  "modul-20-prepositions-hierarchy": "WORD-FORM",
  "modul-21-dependent-prepositions": "WORD-FORM",
  "modul-31-conjunctions-transitions": "PARALLELISM",
  "modul-35-participle-clauses-register-mastery": "PARALLELISM",
  "modul-a1-prolog-grammar-map": "CLAUSE-ORDER",
  "modul-a1-prolog-tenses-map": "PP-VS-PS",
  "modul-a2-spelling-word-formation": "WORD-FORM",
  "modul-b1-conditionals-basic": "CLAUSE-ORDER",
  "modul-b1-defining-relative-clauses": "CLAUSE-ORDER",
  "modul-c1-parallelism-syntax": "PARALLELISM",
  "modul-b2-discourse-cohesion": "PARALLELISM",
  "modul-c1-absolute-register": "PARALLELISM",
};

const CATEGORY_KEYWORD_RULES: ReadonlyArray<readonly [RegExp, ErrorTagId]> = [
  [/intervening|proximity|sva lanjutan|agreement lanjutan|frasa sisipan/i, "SVA-INTERVENING"],
  [/subject[- ]verb|\bsva\b|kesesuaian subjek|simple present/i, "SVA-BASIC"],
  [/do\/does\/did|do,\s*does,\s*did|double mark|auxiliary operator|operator.*do|5w1h|pertanyaan dasar/i, "DO-DOUBLE-MARK"],
  [/\bto be\b|am,\s*is,\s*are|nominal vs verbal|kalimat nominal/i, "TOBE-PLUS-VERB"],
  [/object pronoun|subject vs object|kasus.*pronoun|pronoun.*(objek|declension|possessive|reflexive|kepemilikan)|i\/me|he\/him|who\/whom/i, "CASE-SUBJ-OBJ"],
  [/dummy it|dummy there|expletive|subject pronoun|subjek inti|subjek hilang|tanpa subjek/i, "SUBJ-MISSING"],
  [/\barticle|artikel|\bcountable\b|uncountable|quantifier|distributive|partitive|noun types|plural/i, "ARTICLE-PLURAL"],
  [/present perfect|past simple|past dimension|present dimension|future dimension|perfect continuous|have,\s*has,\s*had|have\/has\/had|\btenses?\b/i, "PP-VS-PS"],
  [/\bpassive\b|kalimat pasif/i, "PASSIVE-VOICE"],
  [/fragment|run-on|run on|comma splice|sentence error|clause anatomy|anatomi klausa|sentence pattern|pola kalimat|imperative/i, "FRAGMENT-RUNON"],
  [/parallel|paralel|conjunction|fanboys|transisi|transition|kohesi|cohesion|participle clause/i, "PARALLELISM"],
  [/embedded question|noun clause|relative clause|inversion|inversi|subjunctive|reported speech|conditional|cleft|causative|clause order|urutan klausa/i, "CLAUSE-ORDER"],
  [/gerund|infinitive|verb pattern|pola kata kerja|modal|semi-modal|stative|dynamic verb|ergative|transitive/i, "VERB-PATTERN"],
  [/word form|kelas kata|preposition|preposisi|adjective|adverb|linking verb|comparative|superlative|participle adj|collocation|kolokasi/i, "WORD-FORM"],
];

function parseErrorTag(raw: unknown): ErrorTagId | undefined {
  if (typeof raw !== "string") return undefined;
  const candidate = raw.trim().toUpperCase();
  return Object.prototype.hasOwnProperty.call(ERROR_TAG_META, candidate)
    ? (candidate as ErrorTagId)
    : undefined;
}

export function inferErrorTagFromCategory(
  ruleCategory?: string,
  moduleId?: string,
): ErrorTagId | undefined {
  if (typeof moduleId === "string" && moduleId.trim()) {
    const mapped = MODULE_ID_TO_ERROR_TAG[moduleId.trim().toLowerCase()];
    if (mapped) return mapped;
  }

  if (typeof ruleCategory !== "string" || !ruleCategory.trim()) {
    return undefined;
  }

  const directTag = parseErrorTag(ruleCategory);
  if (directTag) return directTag;

  for (const [pattern, tag] of CATEGORY_KEYWORD_RULES) {
    if (pattern.test(ruleCategory)) {
      return tag;
    }
  }

  return undefined;
}

export interface UnifiedMistakeItem {
  id: string;
  sourceType: MistakeSourceType;
  question: string;
  options?: string[];
  correctAnswer: string;
  userAnswer: string;
  explanation: string;
  ruleCategory: string;
  errorTag?: ErrorTagId;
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
  errorTag?: ErrorTagId;
  moduleId?: string;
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
    case "prep":
      return "collocation";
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
  } else if (typeof raw.nextReviewDate === "number" && Number.isFinite(raw.nextReviewDate)) {
    nextReviewAt = toLocalISO(new Date(raw.nextReviewDate));
  }

  const options = Array.isArray(raw.options)
    ? raw.options.map((o) => String(o)).filter(Boolean)
    : undefined;

  const ruleCategory = String(
    raw.ruleCategory ?? raw.topicTitle ?? raw.category ?? raw.title ?? "Tata Bahasa & Akademis",
  ).trim();
  const rawModuleId = typeof raw.moduleId === "string" ? raw.moduleId : undefined;
  const errorTag =
    parseErrorTag(raw.errorTag) ?? inferErrorTagFromCategory(ruleCategory, rawModuleId);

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
    ruleCategory,
    ...(errorTag ? { errorTag } : {}),
    isMistake: raw.isMistake !== false,
    isBookmarked: Boolean(raw.isBookmarked),
    userNote:
      typeof raw.userNote === "string" && raw.userNote.trim() ? raw.userNote.trim() : undefined,
    srsStage: stage,
    nextReviewAt,
    addedAt,
    updatedAt,
    wrongCount: Math.max(1, Number(raw.wrongCount ?? raw.timesMissed) || 1),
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

export function getTopErrorTags(
  items: readonly UnifiedMistakeItem[],
  limit = 3,
  todayISO = toLocalISO(),
): ErrorTagSummary[] {
  const maxItems = Math.max(0, Math.floor(limit));
  if (maxItems === 0 || items.length === 0) return [];

  const buckets = new Map<ErrorTagId, { count: number; dueCount: number }>();

  for (const item of items) {
    if (!item.isMistake) continue;
    const tag = parseErrorTag(item.errorTag) ?? inferErrorTagFromCategory(item.ruleCategory);
    if (!tag) continue;

    const prev = buckets.get(tag) ?? { count: 0, dueCount: 0 };
    prev.count += Math.max(1, Number(item.wrongCount) || 1);
    if (isLocalDateDueOrPast(item.nextReviewAt, todayISO)) {
      prev.dueCount += 1;
    }
    buckets.set(tag, prev);
  }

  return Array.from(buckets.entries())
    .map(([tag, stats]) => {
      const meta = ERROR_TAG_META[tag];
      return {
        tag,
        label: meta.label,
        shortLabel: meta.shortLabel,
        count: stats.count,
        dueCount: stats.dueCount,
        recommendedModuleId: meta.recommendedModuleId,
      };
    })
    .sort((a, b) => {
      if (b.dueCount !== a.dueCount) return b.dueCount - a.dueCount;
      if (b.count !== a.count) return b.count - a.count;
      return a.tag.localeCompare(b.tag);
    })
    .slice(0, maxItems);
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
      const nextRuleCategory = input.ruleCategory?.trim() || existing.ruleCategory;
      const resolvedTag =
        parseErrorTag(input.errorTag) ??
        existing.errorTag ??
        inferErrorTagFromCategory(nextRuleCategory, input.moduleId);
      byKey.set(key, {
        ...existing,
        sourceType: input.sourceType || existing.sourceType,
        options: input.options && input.options.length >= 2 ? input.options : existing.options,
        userAnswer: input.userAnswer?.trim() || existing.userAnswer,
        explanation: input.explanation?.trim() || existing.explanation,
        ruleCategory: nextRuleCategory,
        ...(resolvedTag ? { errorTag: resolvedTag } : {}),
        isMistake: true,
        srsStage: 1,
        nextReviewAt: todayISO,
        updatedAt: nowISO,
        wrongCount: existing.wrongCount + 1,
      });
    } else {
      const ruleCategory = input.ruleCategory?.trim() || "Tata Bahasa & Akademis";
      const resolvedTag =
        parseErrorTag(input.errorTag) ?? inferErrorTagFromCategory(ruleCategory, input.moduleId);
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
        ruleCategory,
        ...(resolvedTag ? { errorTag: resolvedTag } : {}),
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
      const resolvedTag =
        parseErrorTag(input.errorTag) ??
        existing.errorTag ??
        inferErrorTagFromCategory(input.ruleCategory || existing.ruleCategory, input.moduleId);
      nextList[idx] = {
        ...existing,
        options: input.options?.length ? input.options : existing.options,
        explanation: input.explanation || existing.explanation,
        ...(resolvedTag ? { errorTag: resolvedTag } : {}),
        isBookmarked: nextBookmarked,
        updatedAt: nowISO,
      };
    }
    saveItemsInternal(nextList);
    return nextBookmarked;
  }

  const ruleCategory = input.ruleCategory?.trim() || "Bookmark Soal";
  const resolvedTag =
    parseErrorTag(input.errorTag) ?? inferErrorTagFromCategory(ruleCategory, input.moduleId);
  const created: UnifiedMistakeItem = {
    id: input.id?.trim() || `bk_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    sourceType: input.sourceType,
    question: input.question.trim(),
    options: input.options && input.options.length >= 2 ? input.options : undefined,
    correctAnswer: input.correctAnswer.trim(),
    userAnswer: input.userAnswer?.trim() || "",
    explanation: input.explanation?.trim() || "",
    ruleCategory,
    ...(resolvedTag ? { errorTag: resolvedTag } : {}),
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
    if (!prev) {
      byKey.set(key, item);
    } else if (item.updatedAt >= prev.updatedAt) {
      const mergedTag = item.errorTag ?? prev.errorTag;
      byKey.set(key, mergedTag ? { ...item, errorTag: mergedTag } : item);
    } else {
      const mergedTag = prev.errorTag ?? item.errorTag;
      byKey.set(key, mergedTag ? { ...prev, errorTag: mergedTag } : prev);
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
