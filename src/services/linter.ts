import { calculateOfficialIeltsOverall, UK_US_SPELLING_PAIRS } from '../lib/examScoring';

export interface LintIssue {
  id: string;
  type: 'l1-error' | 'weak-word' | 'grammar' | 'style';
  severity: 'error' | 'warning' | 'suggestion';
  phrase: string;
  startPos: number;
  endPos: number;
  message: string;
  replacementSuggestion?: string;
  linguisticRationale: string;
}

export interface WritingMetrics {
  wordCount: number;
  sentenceCount: number;
  avgSentenceLength: number;
  lexicalDiversityPercent: number; // Unique non-stop words / total words
  repetitiveWords: Array<{ word: string; count: number; academicAlternatives: string[] }>;
  issues: LintIssue[];
}

const COMMON_STOP_WORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'with', 'by',
  'of', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had',
  'do', 'does', 'did', 'that', 'this', 'these', 'those', 'it', 'its', 'they', 'them',
  'their', 'we', 'us', 'our', 'you', 'your', 'he', 'him', 'his', 'she', 'her',
  'as', 'if', 'when', 'than', 'so', 'can', 'will', 'would', 'could', 'should',
]);

const L1_RULES: Array<{
  pattern: RegExp;
  message: string;
  replacement?: string;
  rationale: string;
  type: 'l1-error' | 'grammar';
}> = [
  {
    pattern: /\bdiscuss\s+about\b/gi,
    message: 'Hindari preposisi "about" setelah verba "discuss".',
    replacement: 'discuss',
    rationale: '"Discuss" adalah Transitive Verb murni dan langsung mengambil direct object tanpa "about". (Interferensi L1: "berdiskusi tentang").',
    type: 'l1-error',
  },
  {
    pattern: /\bwas\s+happened\b/gi,
    message: '"Happen" adalah kata kerja intransitif dan tidak boleh dipasifkan.',
    replacement: 'happened',
    rationale: 'Verba intransitif tidak memiliki objek penderita sehingga tidak bisa berbentuk "was happened" ❌.',
    type: 'grammar',
  },
  {
    pattern: /\bwas\s+occurred\b/gi,
    message: '"Occur" adalah kata kerja intransitif dan tidak boleh dipasifkan.',
    replacement: 'occurred',
    rationale: 'Bentuk pasif "was occurred" adalah salah satu kesalahan paling fatal dalam esai IELTS/TOEFL.',
    type: 'grammar',
  },
  {
    pattern: /\balthough\b[\s\S]{1,60}\bbut\b/gi,
    message: 'Double Conjunction: Jangan gunakan "although" dan "but" dalam satu kalimat.',
    replacement: 'Although ... (hapus "but")',
    rationale: 'Menggabungkan konjungsi subordinatif (*Although*) dan koordinatif (*but*) secara bersamaan menghasilkan kalimat majemuk cacat.',
    type: 'l1-error',
  },
  {
    pattern: /\beven\s+though\b[\s\S]{1,60}\bbut\b/gi,
    message: 'Double Conjunction: Jangan gunakan "even though" dan "but" dalam satu kalimat.',
    replacement: 'Even though ... (hapus "but")',
    rationale: 'Pilih salah satu: gunakan "Even though [klausa], [klausa utama]" ATAU "[klausa], but [klausa]".',
    type: 'l1-error',
  },
  {
    pattern: /\bthe\s+reason\s+is\s+because\b/gi,
    message: 'Redundansi: Gunakan "the reason is that".',
    replacement: 'the reason is that',
    rationale: 'Kata "reason" dan "because" sama-sama menyatakan kausalitas. Pola preskriptif baku adalah "the reason is that...".',
    type: 'grammar',
  },
  {
    pattern: /\bsuperior\s+than\b/gi,
    message: 'Adjektiva Latin "superior" berkolokasi dengan "to", bukan "than".',
    replacement: 'superior to',
    rationale: 'Kata sifat berakhiran -ior asal Latin (*superior, inferior, senior, prior*) wajib berpasangan dengan "to".',
    type: 'grammar',
  },
  {
    pattern: /\binferior\s+than\b/gi,
    message: 'Adjektiva Latin "inferior" berkolokasi dengan "to", bukan "than".',
    replacement: 'inferior to',
    rationale: 'Gunakan preposisi "to": *inferior to*.',
    type: 'grammar',
  },
  {
    pattern: /\bexplain\s+(?:me|him|her|them|us)\s+/gi,
    message: 'Verba "explain" tidak mengikuti pola Ditransitive (SVOO).',
    replacement: 'explain to me / explain [something] to me',
    rationale: 'Struktur yang benar adalah "explain something to someone", bukan "explain me something".',
    type: 'l1-error',
  },
  {
    pattern: /\bless\s+(?:students|people|problems|factors|reasons|cases|countries)\b/gi,
    message: 'Countable noun menuntut quantifier "fewer", bukan "less".',
    replacement: 'fewer',
    rationale: 'Gunakan "fewer" untuk kata benda yang dapat dihitung (countable) dan "less" untuk uncountable.',
    type: 'grammar',
  },
  {
    pattern: /\b(informations|furnitures|equipments|evidences|advices)\b/gi,
    message: 'Uncountable Noun Absolut tidak boleh memiliki akhiran jamak -s.',
    replacement: 'information / furniture / equipment / evidence / advice',
    rationale: 'Kata-kata ini tidak pernah dijamakkan. Gunakan partitif seperti "pieces of evidence" atau "items of equipment".',
    type: 'l1-error',
  },
  {
    pattern: /\bin\s+the\s+other\s+hand\b/gi,
    message: 'Idiom baku bahasa Inggris adalah "on the other hand".',
    replacement: 'on the other hand',
    rationale: 'Preposisi baku untuk idiom pertentangan adalah **ON** the other hand (Interferensi L1: "di sisi lain" ➔ *in the other hand ❌*).',
    type: 'l1-error',
  },
  {
    pattern: /\bdepend\s+of\b/gi,
    message: 'Kolokasi preposisi terikat untuk "depend" adalah "on".',
    replacement: 'depend on',
    rationale: 'Verba depend selalu berkolokasi dengan ON (*depend on*, bukan *depend of*).',
    type: 'grammar',
  },
  {
    pattern: /\binterested\s+for\b/gi,
    message: 'Preposisi terikat untuk "interested" adalah "in".',
    replacement: 'interested in',
    rationale: 'Adjektiva interested berkolokasi dengan IN (*interested in*, bukan *interested for*).',
    type: 'grammar',
  },
  {
    pattern: /\bevery\s+(?:students|people|individuals|members|citizens)\b/gi,
    message: 'Determiner "every" wajib diikuti kata benda tunggal (singular).',
    replacement: 'every student / each individual',
    rationale: '"Every" dan "Each" selalu bersubjek singular concord.',
    type: 'grammar',
  },
];

const WEAK_WORDS_MAP: Record<string, { alternatives: string[]; note: string }> = {
  'very good': { alternatives: ['exemplary', 'exceptional', 'commendable', 'superb'], note: 'Gunakan kosakata bernuansa formal.' },
  'very bad': { alternatives: ['detrimental', 'catastrophic', 'adverse', 'deplorable'], note: 'Tingkatkan akurasi leksikal.' },
  'very big': { alternatives: ['substantial', 'immense', 'colossal', 'monumental'], note: 'Hindari modifikasi berlebih dengan "very".' },
  'very important': { alternatives: ['paramount', 'crucial', 'pivotal', 'imperative'], note: 'Kata akademis berbobot tinggi untuk esai Band 7.5+.' },
  'a lot of': { alternatives: ['numerous', 'a substantial proportion of', 'a multitude of', 'an abundance of'], note: '"A lot of" bernada informal untuk penulisan akademik.' },
  'thing': { alternatives: ['element', 'dimension', 'factor', 'phenomenon', 'aspect'], note: 'Kata "thing" terlalu ambigu dalam konteks akademis.' },
  'things': { alternatives: ['elements', 'dimensions', 'factors', 'phenomena', 'aspects'], note: 'Ganti dengan istilah spesifik.' },
  'bad': { alternatives: ['suboptimal', 'flawed', 'unfavorable', 'detrimental'], note: 'Pertimbangkan kata sifat presisi.' },
  'good': { alternatives: ['beneficial', 'advantageous', 'favorable', 'constructive'], note: 'Tingkatkan register penulisan.' },
  'get': { alternatives: ['acquire', 'obtain', 'secure', 'derive', 'procure'], note: '"Get" bernada lisan/percakapan sehari-hari.' },
};

const UK_SPELLING_WORDS = new Set(UK_US_SPELLING_PAIRS.map(([uk]) => uk));
const US_SPELLING_WORDS = new Set(UK_US_SPELLING_PAIRS.map(([, us]) => us));

function detectMixedUkUsSpelling(text: string): {
  ukHits: string[];
  usHits: string[];
  warning: string;
} | null {
  const tokens = text.toLowerCase().match(/[a-z'-]+/g) ?? [];
  const ukSet = new Set<string>();
  const usSet = new Set<string>();

  for (const tok of tokens) {
    if (UK_SPELLING_WORDS.has(tok)) ukSet.add(tok);
    if (US_SPELLING_WORDS.has(tok)) usSet.add(tok);
  }

  if (ukSet.size === 0 || usSet.size === 0) return null;
  const ukHits = Array.from(ukSet);
  const usHits = Array.from(usSet);
  return {
    ukHits,
    usHits,
    warning: `Konsistensi ejaan: terdeteksi campuran UK (${ukHits.slice(0, 2).join(', ')}) dan US (${usHits.slice(0, 2).join(', ')}). Pilih satu standar secara konsisten.`,
  };
}

function countCopiedPromptWords(essayTokens: string[], promptText?: string): number {
  if (!promptText) return 0;
  const promptTokens = promptText.toLowerCase().match(/[a-z0-9'-]+/g) ?? [];
  if (promptTokens.length < 5 || essayTokens.length < 5) return 0;

  const promptFiveGrams = new Set<string>();
  for (let i = 0; i <= promptTokens.length - 5; i += 1) {
    promptFiveGrams.add(promptTokens.slice(i, i + 5).join(' '));
  }

  const copiedIndices = new Set<number>();
  for (let i = 0; i <= essayTokens.length - 5; i += 1) {
    const ngram = essayTokens.slice(i, i + 5).join(' ');
    if (promptFiveGrams.has(ngram)) {
      for (let offset = 0; offset < 5; offset += 1) {
        copiedIndices.add(i + offset);
      }
    }
  }
  return copiedIndices.size;
}

export function analyzeAcademicText(text: string): WritingMetrics {
  const trimmed = text.trim();
  if (!trimmed) {
    return {
      wordCount: 0,
      sentenceCount: 0,
      avgSentenceLength: 0,
      lexicalDiversityPercent: 0,
      repetitiveWords: [],
      issues: [],
    };
  }

  // 1. Word tokens and sentences
  const words: string[] = trimmed.match(/[a-zA-Z0-9'-]+/g) ?? [];
  const sentences = trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  const wordCount = words.length;
  const sentenceCount = Math.max(1, sentences.length);
  const avgSentenceLength = Math.round((wordCount / sentenceCount) * 10) / 10;

  // 2. Lexical diversity
  const lowerWords = words.map((w) => w.toLowerCase());
  const contentWords = lowerWords.filter((w) => !COMMON_STOP_WORDS.has(w) && w.length > 2);
  const uniqueContentWords = new Set(contentWords);
  const lexicalDiversityPercent = contentWords.length > 0
    ? Math.round((uniqueContentWords.size / contentWords.length) * 100)
    : 100;

  // 3. Repetitive words
  const frequencyMap: Record<string, number> = {};
  contentWords.forEach((w) => {
    frequencyMap[w] = (frequencyMap[w] || 0) + 1;
  });

  const repetitiveWords: Array<{ word: string; count: number; academicAlternatives: string[] }> = [];
  Object.entries(frequencyMap).forEach(([word, count]) => {
    if (count >= 4) {
      repetitiveWords.push({
        word,
        count,
        academicAlternatives: ['sinonim akademis kontekstual', 'variasi frasa pronominal'],
      });
    }
  });
  repetitiveWords.sort((a, b) => b.count - a.count);

  // 4. Lint issues scan
  const issues: LintIssue[] = [];

  // L1 & Grammar scans
  L1_RULES.forEach((rule, idx) => {
    let match;
    const regex = new RegExp(rule.pattern.source, 'gi');
    while ((match = regex.exec(trimmed)) !== null) {
      issues.push({
        id: `l1-${idx}-${match.index}`,
        type: rule.type,
        severity: rule.type === 'grammar' ? 'error' : 'warning',
        phrase: match[0],
        startPos: match.index,
        endPos: match.index + match[0].length,
        message: rule.message,
        replacementSuggestion: rule.replacement,
        linguisticRationale: rule.rationale,
      });
    }
  });

  // Weak words scan
  Object.entries(WEAK_WORDS_MAP).forEach(([phrase, data], idx) => {
    const regex = new RegExp(`\\b${phrase}\\b`, 'gi');
    let match;
    while ((match = regex.exec(trimmed)) !== null) {
      issues.push({
        id: `weak-${idx}-${match.index}`,
        type: 'weak-word',
        severity: 'suggestion',
        phrase: match[0],
        startPos: match.index,
        endPos: match.index + match[0].length,
        message: `Frasa "${match[0]}" bernada informal untuk standar IELTS/TOEFL.`,
        replacementSuggestion: data.alternatives.join(', '),
        linguisticRationale: data.note,
      });
    }
  });

  // UK/US spelling consistency scan
  const mixedSpelling = detectMixedUkUsSpelling(trimmed);
  if (mixedSpelling) {
    const firstVariant = mixedSpelling.usHits[0] || mixedSpelling.ukHits[0];
    const startPos = Math.max(0, trimmed.toLowerCase().indexOf(firstVariant));
    issues.push({
      id: 'style-uk-us-consistency',
      type: 'style',
      severity: 'warning',
      phrase: `${mixedSpelling.ukHits[0]} / ${mixedSpelling.usHits[0]}`,
      startPos,
      endPos: startPos + firstVariant.length,
      message: mixedSpelling.warning,
      replacementSuggestion: 'Gunakan satu ragam ejaan (UK atau US) sepanjang esai.',
      linguisticRationale:
        'IELTS dan TOEFL menerima ejaan UK maupun US, tetapi mencampur keduanya dalam satu tulisan menurunkan konsistensi Lexical Resource.',
    });
  }

  return {
    wordCount,
    sentenceCount,
    avgSentenceLength,
    lexicalDiversityPercent,
    repetitiveWords: repetitiveWords.slice(0, 5),
    issues,
  };
}

export interface EssayUpgradeSuggestion {
  original: string;
  replacement: string;
  reason: string;
}

export interface EssayBandEvaluation {
  overallBand: number;
  scores: {
    tr: number;
    cc: number;
    lr: number;
    gra: number;
  };
  criterionNotes: {
    tr: string;
    cc: string;
    lr: string;
    gra: string;
  };
  paragraphCount: number;
  cohesiveDevicesFound: string[];
  recommendedTermsUsed: string[];
  longSentencesCount: number;
  upgradeSuggestions: EssayUpgradeSuggestion[];
  effectiveWordCount: number;
  copiedPromptWordCount: number;
  spellingConsistencyWarning?: string;
}

const COHESIVE_DEVICES = [
  'on the one hand',
  'on the other hand',
  'in conclusion',
  'in addition',
  'for instance',
  'for example',
  'as a result',
  'furthermore',
  'moreover',
  'however',
  'consequently',
  'therefore',
  'nevertheless',
  'nonetheless',
  'although',
  'whereas',
  'despite',
  'firstly',
  'secondly',
  'finally',
];

const COMPLEX_GRAMMAR_PATTERNS = [
  /\b(although|whereas|while|despite|provided that|unless)\b/i,
  /\b(which|whose|whereby|whom)\b/i,
  /\b(not only[\s\S]{1,60}but also)\b/i,
  /\b(by\s+[a-z]+ing)\b/i,
  /\b(it is\s+(essential|crucial|imperative|evident)\s+that)\b/i,
  /\b(would|could|should|might)\s+(have\s+)?[a-z]+/i,
];

const INFORMAL_CONTRACTIONS: Array<{ pattern: RegExp; original: string; replacement: string; reason: string }> = [
  { pattern: /\bdon't\b/i, original: "don't", replacement: 'do not', reason: 'Hindari kontraksi informal dalam esai akademik.' },
  { pattern: /\bcan't\b/i, original: "can't", replacement: 'cannot', reason: 'Gunakan bentuk penuh "cannot" untuk register formal.' },
  { pattern: /\bwon't\b/i, original: "won't", replacement: 'will not', reason: 'Hindari kontraksi informal dalam esai akademik.' },
  { pattern: /\bisn't\b/i, original: "isn't", replacement: 'is not', reason: 'Gunakan bentuk penuh untuk nada objektif.' },
  { pattern: /\bit's\b/i, original: "it's", replacement: 'it is', reason: 'Hindari kontraksi informal dalam IELTS/TOEFL Writing.' },
];

function clampHalfBand(value: number, min = 1.0, max = 8.5): number {
  return Math.max(min, Math.min(max, Math.round(value * 2) / 2));
}

/**
 * Maps an IELTS Writing band (1.0..9.0) cleanly onto the TOEFL 0.5..5.0 rubric scale in 0.5 steps.
 */
export function convertBandToToefl5Scale(band: number): number {
  if (!Number.isFinite(band) || band <= 0) return 0;
  const clamped = Math.max(1.0, Math.min(9.0, band));
  const scaled = 0.5 + ((clamped - 1.0) / 8.0) * 4.5;
  return Math.max(0.5, Math.min(5.0, Math.round(scaled * 2) / 2));
}

const TASK1_OVERVIEW_PATTERN =
  /\b(overall|in general|broadly|summary|in summary|to summarize|generally speaking)\b/i;
const TASK1_PERSONAL_OPINION_PATTERN =
  /\b(i believe|in my opinion|i think|in my view|personally)\b/i;

export function evaluateEssayBand(
  text: string,
  options?: {
    minWordCount?: number;
    recommendedTerms?: string[];
    promptText?: string;
    taskType?: 'task1' | 'task2' | string;
  },
): EssayBandEvaluation {
  const trimmed = text.trim();
  const minWordCount = options?.minWordCount ?? 250;
  const recommendedTerms = options?.recommendedTerms ?? [];
  const isTask1 = Boolean(options?.taskType && /task\s*1|task1/i.test(options.taskType));
  const metrics = analyzeAcademicText(trimmed);
  const lower = trimmed.toLowerCase();

  const words: string[] = trimmed.match(/[a-zA-Z0-9'-]+/g) ?? [];
  const lowerTokens = words.map((w) => w.toLowerCase());
  const copiedPromptWordCount = countCopiedPromptWords(lowerTokens, options?.promptText);
  const effectiveWordCount = Math.max(0, metrics.wordCount - copiedPromptWordCount);
  const mixedSpelling = detectMixedUkUsSpelling(trimmed);

  const paragraphs = trimmed
    .split(/\n\s*\n+/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
  const paragraphCount = paragraphs.length;

  const sentences = trimmed
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  const longSentencesCount = sentences.filter(
    (s) => (s.match(/[a-zA-Z0-9'-]+/g) || []).length > 36,
  ).length;

  const cohesiveDevicesFound = COHESIVE_DEVICES.filter((d) => lower.includes(d));
  const recommendedTermsUsed = recommendedTerms.filter((term) => {
    const tLow = term.toLowerCase();
    const firstWord = tLow.split(/\s+/)[0] || '';
    return lower.includes(tLow) || (firstWord.length >= 5 && lower.includes(firstWord));
  });

  // May 2023 IELTS Writing rule: <= 20 effective words (after discounting copied prompt n-grams) -> Band 1.0
  if (effectiveWordCount <= 20) {
    const copiedClause =
      copiedPromptWordCount > 0
        ? ` (${copiedPromptWordCount} kata terdeteksi menyalin langsung dari prompt dan didiskon).`
        : '.';
    const shortNote = `Jumlah kata efektif (${effectiveWordCount} kata) tidak melebihi batas minimum 20 kata sesuai aturan IELTS Mei 2023${copiedClause}`;
    return {
      overallBand: 1.0,
      scores: { tr: 1.0, cc: 1.0, lr: 1.0, gra: 1.0 },
      criterionNotes: {
        tr: shortNote,
        cc: shortNote,
        lr: mixedSpelling ? `${shortNote} ${mixedSpelling.warning}` : shortNote,
        gra: shortNote,
      },
      paragraphCount,
      cohesiveDevicesFound,
      recommendedTermsUsed,
      longSentencesCount,
      upgradeSuggestions: [],
      effectiveWordCount,
      copiedPromptWordCount,
      spellingConsistencyWarning: mixedSpelling?.warning,
    };
  }

  const grammarAndL1Errors = metrics.issues.filter(
    (i) => i.type === 'grammar' || i.type === 'l1-error',
  );
  const weakWordIssues = metrics.issues.filter((i) => i.type === 'weak-word');
  const complexPatternHits = COMPLEX_GRAMMAR_PATTERNS.filter((re) => re.test(trimmed)).length;

  // 1. Task Response / Task Achievement (TR/TA)
  const wordRatio = effectiveWordCount / Math.max(100, minWordCount);
  let tr = 5.0;
  if (wordRatio >= 0.55) tr += 0.5;
  if (wordRatio >= 0.85) tr += 1.0;
  if (wordRatio >= 1.0) tr += 0.5;
  if (paragraphCount >= 3) tr += 0.5;
  if (paragraphCount >= 4) tr += 0.5;

  const task1HasOverview = isTask1 ? TASK1_OVERVIEW_PATTERN.test(trimmed) : true;
  const task1HasOpinion = isTask1 ? TASK1_PERSONAL_OPINION_PATTERN.test(trimmed) : false;

  if (isTask1) {
    if (task1HasOverview) {
      tr += 0.5;
    } else {
      tr = Math.min(5.5, tr - 1.0);
    }
    if (task1HasOpinion) {
      tr -= 1.0;
    }
  } else if (/\b(in my view|i believe|in conclusion|to summarize|to conclude|argue that)\b/i.test(trimmed)) {
    tr += 0.5;
  }
  if (effectiveWordCount < 60) tr = Math.min(tr, 4.5);

  // 2. Coherence & Cohesion (CC)
  let cc = 5.0;
  if (paragraphCount >= 3) cc += 1.0;
  if (paragraphCount >= 4) cc += 0.5;
  if (cohesiveDevicesFound.length >= 2) cc += 0.5;
  if (cohesiveDevicesFound.length >= 4) cc += 0.5;
  if (cohesiveDevicesFound.length >= 6) cc += 0.5;
  if (metrics.avgSentenceLength >= 13 && metrics.avgSentenceLength <= 26) cc += 0.5;
  if (paragraphCount <= 1 && effectiveWordCount >= 120) cc -= 0.5;
  if (effectiveWordCount < 60) cc = Math.min(cc, 4.5);

  // 3. Lexical Resource (LR)
  const academicLenWords = words.filter((w) => w.length >= 7).length;
  const academicRatio = words.length > 0 ? academicLenWords / words.length : 0;
  let lr = 5.0;
  if (metrics.lexicalDiversityPercent >= 50) lr += 0.5;
  if (metrics.lexicalDiversityPercent >= 62) lr += 0.5;
  if (academicRatio >= 0.18) lr += 0.5;
  if (academicRatio >= 0.26) lr += 1.0;
  if (recommendedTermsUsed.length >= 1) lr += 0.5;
  if (recommendedTermsUsed.length >= 2) lr += 0.5;
  if (weakWordIssues.length >= 2) lr -= 0.5;
  if (metrics.repetitiveWords.length >= 2) lr -= 0.5;
  if (mixedSpelling) lr -= 0.5;
  if (effectiveWordCount < 60) lr = Math.min(lr, 4.5);

  // 4. Grammatical Range & Accuracy (GRA)
  let gra = 5.5;
  if (complexPatternHits >= 2) gra += 0.5;
  if (complexPatternHits >= 4) gra += 1.0;
  if (complexPatternHits >= 5) gra += 0.5;
  if (metrics.avgSentenceLength >= 15 && metrics.avgSentenceLength <= 26) gra += 0.5;
  if (grammarAndL1Errors.length >= 1) gra -= 0.5;
  if (grammarAndL1Errors.length >= 3) gra -= 1.0;
  if (longSentencesCount >= 2) gra -= 0.5;
  if (effectiveWordCount < 60) gra = Math.min(gra, 4.5);

  const scores = {
    tr: clampHalfBand(tr),
    cc: clampHalfBand(cc),
    lr: clampHalfBand(lr),
    gra: clampHalfBand(gra),
  };
  const overallBand = calculateOfficialIeltsOverall([
    scores.tr,
    scores.cc,
    scores.lr,
    scores.gra,
  ]);

  // Build 1-click upgrade suggestions
  const upgradeSuggestions: EssayUpgradeSuggestion[] = [];
  const seenOrig = new Set<string>();

  for (const issue of metrics.issues) {
    if (!issue.replacementSuggestion) continue;
    if (issue.type === 'style') continue;
    const key = issue.phrase.toLowerCase();
    if (seenOrig.has(key)) continue;
    const firstRep = issue.replacementSuggestion
      .split(/[/(,;]/)[0]
      .replace(/^"|"$/g, '')
      .trim();
    if (firstRep && firstRep.length <= 45 && !firstRep.includes('...')) {
      seenOrig.add(key);
      upgradeSuggestions.push({
        original: issue.phrase,
        replacement: firstRep,
        reason: issue.message,
      });
    }
  }

  for (const item of INFORMAL_CONTRACTIONS) {
    if (item.pattern.test(trimmed) && !seenOrig.has(item.original)) {
      seenOrig.add(item.original);
      upgradeSuggestions.push({
        original: item.original,
        replacement: item.replacement,
        reason: item.reason,
      });
    }
  }

  const trNotesParts: string[] = [];
  if (copiedPromptWordCount > 0) {
    trNotesParts.push(`${copiedPromptWordCount} kata salinan langsung dari prompt didiskon (efektif ${effectiveWordCount} kata).`);
  }
  if (isTask1 && !task1HasOverview) {
    trNotesParts.push('Task 1 wajib memiliki Overview eksplisit ("Overall,", "In general,", "Broadly,"), jika tidak Task Achievement tertahan maks Band 5.5.');
  }
  if (isTask1 && task1HasOpinion) {
    trNotesParts.push('Hindari opini pribadi ("I believe", "In my opinion", "I think") pada laporan data objektif Task 1.');
  }
  if (trNotesParts.length === 0) {
    trNotesParts.push(
      effectiveWordCount < minWordCount
        ? `Jumlah kata efektif (${effectiveWordCount}/${minWordCount}) masih di bawah target. Tambahkan contoh konkret & kalimat dampak di paragraf isi.`
        : paragraphCount < 3
          ? `Target kata tercapai (${effectiveWordCount} kata), tetapi pisahkan menjadi 4 paragraf (Intro, Body 1, Body 2, Kesimpulan).`
          : `Panjang esai (${effectiveWordCount} kata) dan struktur ${paragraphCount} paragraf sudah memenuhi ekspektasi ${isTask1 ? 'Task Achievement' : 'Task Response'}.`,
    );
  }

  const baseLrNote =
    weakWordIssues.length > 0
      ? `Terdapat ${weakWordIssues.length} frasa informal. Terapkan upgrade C1 di bawah untuk mengangkat presisi leksikal (keragaman saat ini ${metrics.lexicalDiversityPercent}%).`
      : `Keragaman kosakata ${metrics.lexicalDiversityPercent}% dengan ${recommendedTermsUsed.length} istilah high-yield terpakai.`;

  const criterionNotes = {
    tr: trNotesParts.join(' '),
    cc:
      cohesiveDevicesFound.length < 3
        ? `Baru terdeteksi ${cohesiveDevicesFound.length} penanda kohesi. Tambahkan variasi seperti "On the other hand,", "For instance,", dan "Consequently,". `
        : `Alur antarparagraf ditopang ${cohesiveDevicesFound.length} penanda kohesi akademis (${cohesiveDevicesFound.slice(0, 3).join(', ')}).`,
    lr: mixedSpelling ? `${baseLrNote} ${mixedSpelling.warning}` : baseLrNote,
    gra:
      grammarAndL1Errors.length > 0
        ? `Terdeteksi ${grammarAndL1Errors.length} jebakan grammar/L1${longSentencesCount > 0 ? ` dan ${longSentencesCount} kalimat >36 kata` : ''}. Perbaiki dulu agar akurasi naik ke Band 7.5+.`
        : longSentencesCount > 0
          ? `Bebas jebakan L1, namun pecah ${longSentencesCount} kalimat yang terlalu panjang (>36 kata) agar lebih jernih.`
          : `Kombinasi ${complexPatternHits} pola kalimat kompleks (rata-rata ${metrics.avgSentenceLength} kata/kalimat) tanpa jebakan L1.`,
  };

  return {
    overallBand,
    scores,
    criterionNotes,
    paragraphCount,
    cohesiveDevicesFound,
    recommendedTermsUsed,
    longSentencesCount,
    upgradeSuggestions: upgradeSuggestions.slice(0, 6),
    effectiveWordCount,
    copiedPromptWordCount,
    spellingConsistencyWarning: mixedSpelling?.warning,
  };
}
