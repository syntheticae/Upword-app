import type { FourLayerExplanation, QuizQuestionItem } from "../types";
import {
  getAssessmentBatteryById,
  getExerciseTopicById,
  type ExerciseTopicMeta,
} from "./structured-exercises-meta";
import {
  hydrateRawQuestion,
  STRUCTURED_BANK_PART1,
  type RawFourLayerQuestion,
} from "./structured-exercises-bank-part1";
import { STRUCTURED_BANK_PART2 } from "./structured-exercises-bank-part2";

const ALL_RAW_QUESTIONS: RawFourLayerQuestion[] = [
  ...STRUCTURED_BANK_PART1,
  ...STRUCTURED_BANK_PART2,
];

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildFourLayerForCurriculumQuestion(
  question: {
    question: string;
    options: string[];
    correctAnswer: string;
    explanation: string;
    ruleReference?: string;
  },
  topic: ExerciseTopicMeta,
): FourLayerExplanation {
  const formula =
    question.ruleReference?.trim() ||
    topic.cheatSheet.coreFormula[0] ||
    topic.focusRule;
  const forbiddenRule =
    topic.cheatSheet.forbiddenRules[0] ||
    `Perhatikan kekeliruan umum pada topik ${topic.shortTitle}: periksa kembali pasangan kelas kata dan struktur kalimat.`;
  const sentenceAnatomy =
    question.explanation?.trim() ||
    `Pindai inti subjek, kata kerja utama, dan kata pemicu pada topik ${topic.shortTitle}.`;

  const optionBreakdown = question.options.map((opt) => {
    const isCorrect =
      opt.trim().toLowerCase() === question.correctAnswer.trim().toLowerCase();
    return {
      option: opt,
      isCorrect,
      reason: isCorrect
        ? `Jawaban tepat: sesuai dengan rumus inti (${formula}).`
        : `Kurang tepat: tidak memenuhi kaidah ${topic.focusRule} pada konteks kalimat ini.`,
    };
  });

  return {
    formula,
    forbiddenRule,
    sentenceAnatomy,
    optionBreakdown,
  };
}

/**
 * Synchronous getter for the dedicated 4-layer hand-crafted question pool of a topic.
 */
export function getCoreTopicQuestionsSync(topicId: string): QuizQuestionItem[] {
  const topic = getExerciseTopicById(topicId);
  const label = topic ? `${topic.code}. ${topic.shortTitle}` : topicId;
  return ALL_RAW_QUESTIONS.filter((q) => q.topicId === topicId).map((q) =>
    hydrateRawQuestion(q, label),
  );
}

/**
 * Builds the full merged question pool (dedicated 4-layer questions + enriched UPWORD_CURRICULUM items)
 * for any of the 28 structured Exercise topics. Guarantees >= 8 (typically 10-18) 4-layer questions per topic.
 */
export async function getFullTopicQuestionPoolAsync(topicId: string): Promise<QuizQuestionItem[]> {
  const topic = getExerciseTopicById(topicId);
  if (!topic) return [];

  const coreItems = getCoreTopicQuestionsSync(topicId);
  const seenPrompts = new Set(coreItems.map((q) => q.question.trim().toLowerCase()));

  const { UPWORD_CURRICULUM } = await import("./upword-curriculum");
  const mappedModules = UPWORD_CURRICULUM.filter((mod) =>
    topic.curriculumModuleIds.includes(mod.id),
  );

  const enrichedCurriculum: QuizQuestionItem[] = [];
  const label = `${topic.code}. ${topic.shortTitle}`;

  for (const mod of mappedModules) {
    for (const q of mod.questions || []) {
      const key = q.question.trim().toLowerCase();
      if (seenPrompts.has(key) || !Array.isArray(q.options) || q.options.length < 2) {
        continue;
      }
      seenPrompts.add(key);
      const fourLayer = buildFourLayerForCurriculumQuestion(q, topic);
      const extQ = q as typeof q & {
        productionSafe?: boolean;
        productionCue?: string;
        acceptedAnswers?: string[];
      };
      enrichedCurriculum.push({
        id: `${topic.id}-cur-${q.id}`,
        topicId: topic.id,
        category: label,
        question: q.question,
        options: [...q.options],
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
        fourLayer,
        ...(extQ.productionSafe !== undefined ? { productionSafe: extQ.productionSafe } : {}),
        ...(extQ.productionCue ? { productionCue: extQ.productionCue } : {}),
        ...(extQ.acceptedAnswers?.length ? { acceptedAnswers: [...extQ.acceptedAnswers] } : {}),
      });
    }
  }

  return [...coreItems, ...enrichedCurriculum];
}

/**
 * Samples `count` questions for a topic Exercise session, prioritizing core 4-layer questions
 * and smoothly topping up with enriched curriculum questions when needed.
 */
export async function buildTopicExerciseQuestionsAsync(
  topicId: string,
  requestedCount?: number,
  preferredQuestionIds?: readonly string[],
): Promise<QuizQuestionItem[]> {
  const topic = getExerciseTopicById(topicId);
  if (!topic) return [];

  const count = requestedCount ?? topic.defaultQuestionCount;
  const fullPool = await getFullTopicQuestionPoolAsync(topicId);

  if (preferredQuestionIds && preferredQuestionIds.length > 0) {
    const byId = new Map(fullPool.map((q) => [q.id, q]));
    const reconstructed = preferredQuestionIds
      .map((id) => byId.get(id))
      .filter((q): q is QuizQuestionItem => Boolean(q));
    if (reconstructed.length > 0) {
      return reconstructed;
    }
  }

  const coreItems = shuffleArray(getCoreTopicQuestionsSync(topicId));
  const coreIds = new Set(coreItems.map((c) => c.id));
  const extraItems = shuffleArray(fullPool.filter((q) => !coreIds.has(q.id)));

  const combined = [...coreItems, ...extraItems];
  return combined.slice(0, Math.min(count, combined.length));
}

/**
 * Builds a balanced Assessment Battery question set across all `battery.topicIds`,
 * guaranteeing every question carries `topicId` and full `fourLayer` explanations.
 */
export async function buildAssessmentBatteryQuestionsAsync(
  batteryId: string,
  requestedCount?: number,
  preferredQuestionIds?: readonly string[],
): Promise<QuizQuestionItem[]> {
  const battery = getAssessmentBatteryById(batteryId);
  if (!battery) return [];

  const targetCount = requestedCount ?? battery.questionCount;
  const topicPools = await Promise.all(
    battery.topicIds.map(async (tid) => ({
      topicId: tid,
      items: shuffleArray(await getFullTopicQuestionPoolAsync(tid)),
    })),
  );

  if (preferredQuestionIds && preferredQuestionIds.length > 0) {
    const byId = new Map<string, QuizQuestionItem>();
    for (const tp of topicPools) {
      for (const item of tp.items) {
        byId.set(item.id, item);
      }
    }
    const reconstructed = preferredQuestionIds
      .map((id) => byId.get(id))
      .filter((q): q is QuizQuestionItem => Boolean(q));
    if (reconstructed.length > 0) {
      return reconstructed;
    }
  }

  const selected: QuizQuestionItem[] = [];
  const usedIds = new Set<string>();
  const cursors = topicPools.map(() => 0);

  // Round-robin balanced pick across every topic in the battery
  let progress = true;
  while (selected.length < targetCount && progress) {
    progress = false;
    for (let i = 0; i < topicPools.length && selected.length < targetCount; i++) {
      const pool = topicPools[i].items;
      while (cursors[i] < pool.length) {
        const candidate = pool[cursors[i]++];
        if (!usedIds.has(candidate.id)) {
          usedIds.add(candidate.id);
          selected.push(candidate);
          progress = true;
          break;
        }
      }
    }
  }

  return shuffleArray(selected);
}

export function getAllCoreStructuredQuestionsCount(): number {
  return ALL_RAW_QUESTIONS.length;
}
