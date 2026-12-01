export function hashSeed(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

export function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function buildPermutation(length: number, seedKey: string): number[] {
  const safeLength = Math.max(0, Math.floor(length));
  const perm = Array.from({ length: safeLength }, (_, idx) => idx);
  if (safeLength < 2) return perm;

  const nextRandom = mulberry32(hashSeed(seedKey));
  for (let i = safeLength - 1; i > 0; i--) {
    const j = Math.floor(nextRandom() * (i + 1));
    const tmp = perm[i];
    perm[i] = perm[j];
    perm[j] = tmp;
  }
  return perm;
}

const TFNG_SET = new Set(["TRUE", "FALSE", "NOT GIVEN"]);
const YNNG_SET = new Set(["YES", "NO", "NOT GIVEN"]);

export function isOptionOrderLocked(options: readonly string[]): boolean {
  if (!options || options.length < 2) return true;

  const normalized = options.map((opt) => String(opt ?? "").trim().toUpperCase());
  if (
    normalized.every((opt) => TFNG_SET.has(opt)) ||
    normalized.every((opt) => YNNG_SET.has(opt))
  ) {
    return true;
  }

  for (const raw of options) {
    const text = String(raw ?? "");
    if (/^\s*\[[A-D]\]/i.test(text)) return true;
    if (/^\s*[ivx]{1,5}[.)]\s/i.test(text)) return true;
    if (/\b(?:all|none|both)\s+of\s+the\s+above\b/i.test(text)) return true;
    if (
      /\b(?:semua\s+(?:jawaban|pilihan|opsi)\s+benar|tidak\s+ada\s+(?:jawaban\s+)?yang\s+benar|keduanya\s+benar)\b/i.test(
        text,
      )
    ) {
      return true;
    }
  }

  const allPrefixedSequentialLetters = options.every((raw, idx) => {
    const expectedLetter = String.fromCharCode(65 + idx);
    return new RegExp(`^\\s*${expectedLetter}[.)]\\s`).test(String(raw ?? ""));
  });
  if (allPrefixedSequentialLetters) return true;

  return false;
}

export function shuffleOptionsWithPermutation<T>(
  items: readonly T[],
  perm: readonly number[],
): T[] {
  if (perm.length !== items.length) return [...items];
  return perm.map((sourceIdx) => items[sourceIdx]);
}

export function shuffleQuestionOptionsWithSeed<
  T extends {
    id?: string;
    question?: string;
    prompt?: string;
    options?: readonly string[];
    correctIndex?: number;
    correctAnswer?: string | string[];
    optionReasons?: readonly string[];
    fourLayer?: {
      optionBreakdown?: readonly unknown[];
    };
  },
>(q: T, seed: number | string): T {
  if (!q.options || isOptionOrderLocked(q.options) || Array.isArray(q.correctAnswer)) {
    return q;
  }

  const keyAnchor = q.id ?? q.question ?? q.prompt ?? "";
  const perm = buildPermutation(q.options.length, `${seed}:${keyAnchor}`);
  const nextOptions = shuffleOptionsWithPermutation(q.options, perm);

  const next: Record<string, unknown> = {
    ...q,
    options: nextOptions,
  };

  if (typeof q.correctIndex === "number") {
    const remappedIdx = perm.indexOf(q.correctIndex);
    next.correctIndex = remappedIdx >= 0 ? remappedIdx : q.correctIndex;
  }

  if (Array.isArray(q.optionReasons) && q.optionReasons.length === q.options.length) {
    next.optionReasons = shuffleOptionsWithPermutation(q.optionReasons, perm);
  }

  if (
    q.fourLayer &&
    Array.isArray(q.fourLayer.optionBreakdown) &&
    q.fourLayer.optionBreakdown.length === q.options.length
  ) {
    next.fourLayer = {
      ...q.fourLayer,
      optionBreakdown: shuffleOptionsWithPermutation(q.fourLayer.optionBreakdown, perm),
    };
  }

  return next as T;
}

export function shuffleLessonExerciseWithSeed<
  T extends {
    id: string;
    type: string;
    options?: readonly { id: string; text: string }[];
    correctAnswerId?: string;
  },
>(ex: T, seed: number | string): T {
  if (ex.type !== "multiple-choice" || !ex.options) {
    return ex;
  }

  const texts = ex.options.map((opt) => opt.text);
  if (isOptionOrderLocked(texts)) {
    return ex;
  }

  const perm = buildPermutation(ex.options.length, `${seed}:${ex.id}`);
  return {
    ...ex,
    options: shuffleOptionsWithPermutation(ex.options, perm),
  } as T;
}
