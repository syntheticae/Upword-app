/**
 * Guided Active Production Recall engine:
 * Restricts typed recall strictly to curated productionSafe items (with explicit
 * lemma/form cues and acceptedAnswers) or single-word closed deterministic grammar slots,
 * while keeping all Assessments and Phase Pre-Tests 100% objective MCQ.
 */

const CONTRACTION_PAIRS: Array<[RegExp, string]> = [
  [/\bdon't\b/g, "do not"],
  [/\bdoesn't\b/g, "does not"],
  [/\bdidn't\b/g, "did not"],
  [/\bwon't\b/g, "will not"],
  [/\bcan't\b/g, "cannot"],
  [/\bcannot\b/g, "cannot"],
  [/\bisn't\b/g, "is not"],
  [/\baren't\b/g, "are not"],
  [/\bwasn't\b/g, "was not"],
  [/\bweren't\b/g, "were not"],
  [/\bhaven't\b/g, "have not"],
  [/\bhasn't\b/g, "has not"],
  [/\bhadn't\b/g, "had not"],
  [/\bshouldn't\b/g, "should not"],
  [/\bwouldn't\b/g, "would not"],
  [/\bcouldn't\b/g, "could not"],
  [/\bmustn't\b/g, "must not"],
  [/\bneedn't\b/g, "need not"],
  [/\bit's\b/g, "it is"],
  [/\bi'm\b/g, "i am"],
  [/\bthey're\b/g, "they are"],
  [/\bwe're\b/g, "we are"],
  [/\byou're\b/g, "you are"],
  [/\bhe's\b/g, "he is"],
  [/\bshe's\b/g, "she is"],
  [/\bthere's\b/g, "there is"],
  [/\bthat's\b/g, "that is"],
];

interface ClosedGrammarFamily {
  answers: ReadonlySet<string>;
  familyOptions: ReadonlySet<string>;
}

const CLOSED_GRAMMAR_FAMILIES: ReadonlyArray<ClosedGrammarFamily> = [
  {
    answers: new Set(["am", "is", "are", "was", "were"]),
    familyOptions: new Set(["am", "is", "are", "was", "were", "be", "been", "being"]),
  },
  {
    answers: new Set(["do", "does", "did"]),
    familyOptions: new Set(["do", "does", "did", "done", "doing", "don't", "doesn't", "didn't"]),
  },
  {
    answers: new Set(["have", "has", "had"]),
    familyOptions: new Set(["have", "has", "had", "having"]),
  },
  {
    answers: new Set(["a", "an"]),
    familyOptions: new Set(["a", "an"]),
  },
  {
    answers: new Set(["than"]),
    familyOptions: new Set(["than", "then", "when", "as", "that"]),
  },
  {
    answers: new Set(["since", "for"]),
    familyOptions: new Set(["since", "for", "from", "during"]),
  },
];

export interface ProductionEligibleQuestion {
  question: string;
  correctAnswer: string;
  options?: readonly string[];
  productionSafe?: boolean;
  productionCue?: string;
  acceptedAnswers?: readonly string[];
}

export function normalizeEnglishAnswer(raw: string): string {
  let clean = (raw || "")
    .trim()
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[.,!?;:"()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  for (const [pattern, expanded] of CONTRACTION_PAIRS) {
    clean = clean.replace(pattern, expanded);
  }
  return clean.replace(/\s+/g, " ").trim();
}

export function isProductionEligible(question: ProductionEligibleQuestion): boolean {
  const qText = question.question || "";
  const ans = (question.correctAnswer || "").trim();

  if (question.productionSafe === false) return false;
  if (!qText.includes("___")) return false;
  if (/\[A\][\s\S]*\[B\][\s\S]*\[C\][\s\S]*\[D\]/i.test(qText)) return false;
  if (!ans || ans.length > 36) return false;
  if (/^\[[A-D]\]/i.test(ans)) return false;
  if (/^\(?[A-D]\)[.)]?$/i.test(ans)) return false;
  if (/^[A-D]\.$/.test(ans)) return false;
  if (!/^[a-zA-Z0-9\s'-]+$/.test(ans)) return false;

  const words = ans.split(/\s+/).filter(Boolean);
  if (words.length < 1 || words.length > 4) return false;

  // Case A: Explicitly curated as productionSafe
  if (question.productionSafe === true) {
    if (words.length > 1) {
      return Boolean(question.productionCue && question.productionCue.trim().length > 0);
    }
    return true;
  }

  // Case B: Auto-safe ONLY for single-word answers in closed deterministic grammar families
  if (words.length !== 1) return false;
  const lowerAns = ans.toLowerCase();
  const matchedFamily = CLOSED_GRAMMAR_FAMILIES.find((fam) => fam.answers.has(lowerAns));
  if (!matchedFamily) return false;

  if (Array.isArray(question.options) && question.options.length > 0) {
    const allInFamily = question.options.every((opt) =>
      matchedFamily.familyOptions.has((opt || "").trim().toLowerCase()),
    );
    if (!allInFamily) return false;
  }

  return true;
}

export interface ProductionSlotOptions {
  isOfficialMcqAssessment?: boolean;
  assessmentId?: string;
}

const OFFICIAL_MCQ_ASSESSMENT_IDS = new Set([
  "assess-foundation-a1-a2",
  "assess-elementary-a2",
  "assess-concordance-b1",
  "assess-tenses-b2",
  "assess-advanced-c1",
  "assess-ielts-gra-lexis",
  "assess-toefl-swe",
]);

/**
 * Determines whether a slot can use Guided Production typing.
 * All Assessments and Phase Pre-Tests (isAssessmentMode === true) are 100% MCQ.
 * In Exercise mode, only items that pass isProductionEligible() are eligible.
 */
export function shouldUseProductionSlot(
  question: ProductionEligibleQuestion,
  _index: number,
  isAssessmentMode: boolean,
  options?: boolean | ProductionSlotOptions,
): boolean {
  if (isAssessmentMode) return false;

  if (typeof options === "boolean") {
    if (options) return false;
  } else if (options) {
    if (options.isOfficialMcqAssessment) return false;
    if (options.assessmentId && OFFICIAL_MCQ_ASSESSMENT_IDS.has(options.assessmentId)) {
      return false;
    }
  }

  return isProductionEligible(question);
}

/**
 * Builds an exact-length masked scaffold hint for each word.
 * 1-letter words ("a", "I") render as "_" (never "a_" or "I_").
 * 2+ letter words render first letter + exact remaining letter underscores.
 */
export function buildProductionHint(correctAnswer: string): string {
  const words = (correctAnswer || "").trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "";
  const masked = words.map((w) =>
    w.length <= 1 ? "_" : `${w[0]}${"_".repeat(w.length - 1)}`,
  );
  return `${words.length} kata · petunjuk: ${masked.join(" ")}`;
}

export function checkProductionAnswer(
  userInput: string,
  correctAnswer: string,
  acceptedAnswers?: readonly string[],
): boolean {
  if (!userInput || !correctAnswer) return false;
  const candidates = [correctAnswer, ...(acceptedAnswers ?? [])].filter(Boolean);
  const rawUser = userInput.trim().toLowerCase();
  const normUser = normalizeEnglishAnswer(userInput);

  for (const candidate of candidates) {
    if (rawUser === candidate.trim().toLowerCase()) return true;
    const normTarget = normalizeEnglishAnswer(candidate);
    if (normUser.length > 0 && normUser === normTarget) return true;
  }
  return false;
}
