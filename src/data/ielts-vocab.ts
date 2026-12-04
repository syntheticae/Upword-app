import type { OxfordWord } from "./oxford-3000";

export type IeltsSkill = "reading" | "listening" | "writing";

export const IELTS_SKILLS: ReadonlyArray<{ id: IeltsSkill; label: string }> = [
  { id: "reading", label: "Reading" },
  { id: "listening", label: "Listening" },
  { id: "writing", label: "Writing" },
];

export interface IeltsVocabWord extends OxfordWord {
  skills: IeltsSkill[];
  topic: string;
  synonyms: string[];
  spellingVariants?: string[];
}

export interface WordSrsRecord {
  box: number;
  nextReviewDate: number;
  lastReviewedDate?: number;
}

export interface VocabQuizQuestion<T extends OxfordWord = OxfordWord> {
  word: T;
  direction: "en-id" | "id-en";
  promptText: string;
  subLabel: string;
  options: [string, string, string, string];
  correctOption: string;
}

let cachedIeltsWords: IeltsVocabWord[] | null = null;
let loadingIeltsPromise: Promise<IeltsVocabWord[]> | null = null;

export async function loadIeltsVocabulary(): Promise<IeltsVocabWord[]> {
  if (cachedIeltsWords) return cachedIeltsWords;
  if (!loadingIeltsPromise) {
    loadingIeltsPromise = import("./ielts-vocab-complete.json").then((mod) => {
      cachedIeltsWords = (mod.default ?? mod) as unknown as IeltsVocabWord[];
      return cachedIeltsWords;
    });
  }
  return loadingIeltsPromise;
}

export function compactVocabMeaning(meaningId: string): string {
  const parts = meaningId
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length <= 2) return parts.join(", ");
  return `${parts[0]}, ${parts[1]}`;
}

export function normalizeEnglishSpelling(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[^a-z0-9\s'-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeUkUsVerbSuffix(normalized: string): string {
  if (normalized.length < 5) return normalized;
  return normalized
    .replace(/isations?$/i, (m) => (m.endsWith("s") ? "izations" : "ization"))
    .replace(/is(e|ed|es|ing)$/i, "iz$1");
}

export function checkEnglishWordTyping(
  userAnswer: string,
  word: Pick<OxfordWord, "word"> & { spellingVariants?: string[] },
): { isCorrect: boolean } {
  const cleanUser = normalizeEnglishSpelling(userAnswer);
  if (cleanUser.length < 2) return { isCorrect: false };

  const candidates = [word.word, ...(word.spellingVariants || [])]
    .map(normalizeEnglishSpelling)
    .filter((c) => c.length >= 2);

  if (candidates.includes(cleanUser)) {
    return { isCorrect: true };
  }

  const ukUsUser = normalizeUkUsVerbSuffix(cleanUser);
  if (candidates.some((c) => normalizeUkUsVerbSuffix(c) === ukUsUser)) {
    return { isCorrect: true };
  }

  return { isCorrect: false };
}

export function buildEnglishWordHint(word: string): string {
  const trimmed = word.trim();
  if (!trimmed) return "";

  const maskToken = (token: string): string => {
    const clean = token.replace(/[^a-zA-Z]/g, "");
    if (clean.length <= 2) return clean.replace(/./g, "_");
    if (clean.length <= 4) {
      return `${clean[0]} ${Array(clean.length - 1).fill("_").join(" ")}`;
    }
    return `${clean[0]} ${Array(clean.length - 2).fill("_").join(" ")} ${clean[clean.length - 1]}`;
  };

  const masked = trimmed
    .split(/\s+/)
    .map((part) => part.split("-").map(maskToken).join(" - "))
    .join("   ");

  const letterCount = trimmed.replace(/[^a-zA-Z]/g, "").length;
  return `${masked} (${letterCount} huruf)`;
}

export function buildClozeExample(exampleSentence: string | undefined, word: string): string | null {
  const sentence = (exampleSentence || "").trim();
  const target = word.trim();
  if (!sentence || target.length < 3) return null;

  const escaped = target.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const exactRe = new RegExp(`\\b${escaped}\\b`, "i");
  if (exactRe.test(sentence)) {
    return sentence.replace(exactRe, "_____");
  }

  if (target.length >= 5 && !/\s/.test(target)) {
    const stem = target.slice(0, Math.max(4, target.length - 2)).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const stemRe = new RegExp(`\\b${stem}[a-z]*\\b`, "i");
    if (stemRe.test(sentence)) {
      return sentence.replace(stemRe, "_____");
    }
  }

  return null;
}

function shuffleList<T>(items: readonly T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function primaryPos(pos: string): string {
  return (pos || "").split(",")[0].trim().toLowerCase();
}

function normalizeChoiceKey(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function hasSkillOverlap(a: OxfordWord, b: OxfordWord): boolean {
  const sa = (a as Partial<IeltsVocabWord>).skills;
  const sb = (b as Partial<IeltsVocabWord>).skills;
  if (!Array.isArray(sa) || !Array.isArray(sb)) return false;
  return sa.some((s) => sb.includes(s));
}

export function buildVocabQuizSession<T extends OxfordWord>(
  allWords: readonly T[],
  deck: Record<string, WordSrsRecord>,
  cefrFilter: string,
  count: number,
  direction: "en-id" | "id-en",
  opts?: {
    skillFilter?: "all" | IeltsSkill;
    forcedWords?: readonly T[];
    idToEnLabel?: string;
  },
): VocabQuizQuestion<T>[] {
  if (allWords.length < 4) return [];

  const skillFilter = opts?.skillFilter ?? "all";
  let pool = cefrFilter === "all" ? [...allWords] : allWords.filter((w) => w.cefr === cefrFilter);
  if (skillFilter !== "all") {
    const bySkill = pool.filter((w) =>
      Array.isArray((w as Partial<IeltsVocabWord>).skills)
        ? (w as Partial<IeltsVocabWord>).skills!.includes(skillFilter)
        : true,
    );
    if (bySkill.length >= 4) pool = bySkill;
  }
  const sourcePool = pool.length >= 4 ? pool : [...allWords];

  let chosenTargets: T[];
  if (opts?.forcedWords && opts.forcedWords.length > 0) {
    chosenTargets = shuffleList(opts.forcedWords);
  } else {
    const now = Date.now();
    const due = shuffleList(
      sourcePool.filter((w) => deck[w.id] && deck[w.id].nextReviewDate <= now),
    );
    const unseen = shuffleList(sourcePool.filter((w) => !deck[w.id]));
    const mastered = shuffleList(
      sourcePool.filter((w) => deck[w.id] && deck[w.id].nextReviewDate > now),
    );
    chosenTargets = [...due, ...unseen, ...mastered].slice(0, Math.min(count, sourcePool.length));
  }

  return chosenTargets.map((target) => {
    const targetPos = primaryPos(target.partOfSpeech);
    const targetLower = target.word.trim().toLowerCase();
    const targetSynonyms = new Set(
      [
        ...((target as Partial<IeltsVocabWord>).synonyms || []),
        ...((target as Partial<IeltsVocabWord>).spellingVariants || []),
      ].map((s) => s.trim().toLowerCase()),
    );
    const correctOption = direction === "en-id" ? compactVocabMeaning(target.meaningId) : target.word;
    const usedKeys = new Set<string>([
      normalizeChoiceKey(correctOption),
      normalizeChoiceKey(target.word),
    ]);

    const tiers = [
      allWords.filter(
        (w) =>
          w.id !== target.id &&
          hasSkillOverlap(w, target) &&
          w.cefr === target.cefr &&
          primaryPos(w.partOfSpeech) === targetPos,
      ),
      allWords.filter(
        (w) =>
          w.id !== target.id &&
          w.cefr === target.cefr &&
          primaryPos(w.partOfSpeech) === targetPos,
      ),
      allWords.filter((w) => w.id !== target.id && primaryPos(w.partOfSpeech) === targetPos),
      allWords.filter((w) => w.id !== target.id),
    ];

    const distractors: string[] = [];
    for (const tier of tiers) {
      if (distractors.length >= 3) break;
      const sample = shuffleList(tier);
      for (const cand of sample) {
        if (distractors.length >= 3) break;
        const candLower = cand.word.trim().toLowerCase();
        if (targetSynonyms.has(candLower)) continue;
        const candSyns = (cand as Partial<IeltsVocabWord>).synonyms || [];
        if (candSyns.some((s) => s.trim().toLowerCase() === targetLower)) continue;

        const label = direction === "en-id" ? compactVocabMeaning(cand.meaningId) : cand.word;
        const key = normalizeChoiceKey(label);
        if (!key || usedKeys.has(key)) continue;

        const targetFirst = normalizeChoiceKey(target.meaningId.split(",")[0] || "");
        const candFirst = normalizeChoiceKey(cand.meaningId.split(",")[0] || "");
        if (targetFirst && candFirst && targetFirst === candFirst) continue;

        usedKeys.add(key);
        distractors.push(label);
      }
    }

    const options = shuffleList([correctOption, ...distractors.slice(0, 3)]) as [
      string,
      string,
      string,
      string,
    ];

    return {
      word: target,
      direction,
      promptText: direction === "en-id" ? target.word : compactVocabMeaning(target.meaningId),
      subLabel:
        direction === "en-id"
          ? "Pilih atau ketik arti bahasa Indonesia paling tepat"
          : opts?.idToEnLabel || "Pilih atau ketik kata bahasa Inggris yang sesuai",
      options,
      correctOption,
    };
  });
}
