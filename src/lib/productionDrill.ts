/**
 * Active Production Recall engine (Roediger & Karpicke 2006):
 * Converts eligible fill-in-the-blank items into typed active recall (>= 50% of slots)
 * with tolerant contraction/whitespace normalization and first-letter scaffolding hints.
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
  [/\bit's\b/g, "it is"],
  [/\bi'm\b/g, "i am"],
  [/\bthey're\b/g, "they are"],
  [/\bwe're\b/g, "we are"],
  [/\byou're\b/g, "you are"],
  [/\bhe's\b/g, "he is"],
  [/\bshe's\b/g, "she is"],
];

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

export function isProductionEligible(question: {
  question: string;
  correctAnswer: string;
}): boolean {
  const qText = question.question || "";
  const ans = (question.correctAnswer || "").trim();
  if (!qText.includes("___")) return false;
  if (!ans || ans.length > 28) return false;
  if (/^\[?[A-D]\]?/i.test(ans) && ans.length <= 4) return false;
  const words = ans.split(/\s+/).filter(Boolean);
  if (words.length < 1 || words.length > 4) return false;
  return /^[a-zA-Z0-9\s'-]+$/.test(ans);
}

export interface ProductionSlotOptions {
  isOfficialMcqAssessment?: boolean;
  assessmentId?: string;
}

const OFFICIAL_MCQ_ASSESSMENT_IDS = new Set(["assess-toefl-swe"]);

/**
 * Ensures at least 50% of eligible items use active typed production recall
 * (50% interleaved in Assessments; ~67% in Topic/Unit Exercises), while
 * allowing official MCQ-only assessments (e.g. TOEFL ITP SWE) to opt out.
 */
export function shouldUseProductionSlot(
  question: { question: string; correctAnswer: string },
  index: number,
  isAssessmentMode: boolean,
  options?: boolean | ProductionSlotOptions,
): boolean {
  if (typeof options === "boolean") {
    if (options) return false;
  } else if (options) {
    if (options.isOfficialMcqAssessment) return false;
    if (options.assessmentId && OFFICIAL_MCQ_ASSESSMENT_IDS.has(options.assessmentId)) {
      return false;
    }
  }

  if (!isProductionEligible(question)) return false;
  if (isAssessmentMode) {
    return index % 2 === 0;
  }
  return index % 3 !== 2;
}

export function buildProductionHint(correctAnswer: string): string {
  const words = (correctAnswer || "").trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "";
  const masked = words.map((w) => (w.length <= 2 ? `${w[0]}_` : `${w[0]}${"_".repeat(Math.min(5, w.length - 1))}`));
  return `${words.length} kata · petunjuk: ${masked.join(" ")}`;
}

export function checkProductionAnswer(userInput: string, correctAnswer: string): boolean {
  if (!userInput || !correctAnswer) return false;
  const rawMatch = userInput.trim().toLowerCase() === correctAnswer.trim().toLowerCase();
  if (rawMatch) return true;
  const normUser = normalizeEnglishAnswer(userInput);
  const normTarget = normalizeEnglishAnswer(correctAnswer);
  return normUser.length > 0 && normUser === normTarget;
}
