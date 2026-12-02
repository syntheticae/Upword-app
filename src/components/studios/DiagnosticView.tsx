import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Award,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  FastForward,
  Headphones,
  Info,
  RotateCcw,
  SkipForward,
  Sparkles,
  Target,
  XCircle,
} from "lucide-react";
import { UPWORD_CURRICULUM } from "@/data/upword-curriculum";
import { CURRICULUM_META, ROADMAP_PHASES } from "@/data/curriculumMeta";
import {
  VOCAB_SIZE_ALL_ITEMS,
  type VocabFreqBand,
  type VocabSizeItem,
} from "@/data/vocab-size-test";
import {
  IELTS_PASSAGES,
  IELTS_READING_QUESTIONS,
  type IELTSPassage,
  type IELTSReadingQuestion,
} from "@/data/ielts-reading-practice";
import {
  LISTENING_TRACKS,
  type ListeningQuestion,
  type ListeningTrack,
} from "@/data/listening-studio-data";
import { LISTENING_AUDIO_MANIFEST } from "@/data/listening-audio-manifest";
import { getTrackBySlug } from "@/data/tracks";
import {
  CEFR_ORDER,
  evaluateMultiSkillPlacement,
  nextAdaptiveDifficultyIndex,
  pickNextAdaptiveQuestion,
  type AdaptiveAnswerRecord,
  type AdaptiveQuestion,
  type CefrBand,
  type DiagnosticGoalTrack,
  type DiagnosticSkillDimension,
  type MultiSkillItemRecord,
  type MultiSkillPlacementResult,
} from "@/lib/adaptiveDiagnosticEngine";
import {
  hashSeed,
  mulberry32,
  shuffleQuestionOptionsWithSeed,
} from "@/lib/optionShuffle";
import {
  inferErrorTagFromCategory,
  recordMistakes,
  type ErrorTagId,
  type RecordMistakeInput,
} from "@/lib/mistakeBankService";
import { applyPlacementSkipToMasteryPath } from "@/lib/masteryPathService";
import { progressRepository } from "@/services/storage";
import { triggerSelectionHaptic, triggerSuccessHaptic } from "@/lib/haptics";
import { ConfirmSheetModal } from "@/components/ConfirmSheetModal";
import type { AttemptRecord } from "@/types";
import { clsx } from "clsx";

const DIAGNOSTIC_RESULT_KEY = "upword_diagnostic_cat_result_v2";
const DEFAULT_LISTENING_AUDIO_SRC = "/audio/listening/listen-ielts-sec3.mp3";

const GRAMMAR_COUNT = 8;
const VOCAB_COUNT = 4;
const READING_COUNT = 3;
const LISTENING_COUNT = 3;
const TOTAL_QUESTIONS = GRAMMAR_COUNT + VOCAB_COUNT + READING_COUNT + LISTENING_COUNT;
const START_DIFFICULTY_INDEX = 2; // Start CAT at B1

type PlacementStage =
  | "setup"
  | "grammar"
  | "vocabulary"
  | "reading"
  | "listening"
  | "results";

interface GoalTrackConfig {
  id: DiagnosticGoalTrack;
  label: string;
  badge: string;
  subtitle: string;
  englishGoal: string;
  scorePresets: string[];
  defaultScore: string;
}

interface SampledVocabQuestion {
  item: VocabSizeItem;
  cefrBand: CefrBand;
  options: string[];
}

interface VocabAnswerRecord {
  entry: SampledVocabQuestion;
  userAnswer: string;
  isCorrect: boolean;
}

interface ReviewRow {
  id: string;
  dimension: DiagnosticSkillDimension;
  dimensionLabel: string;
  tag: string;
  question: string;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  explanation: string;
}

interface StoredMultiSkillPlacement {
  version: 3;
  result: MultiSkillPlacementResult;
  goalTrack: DiagnosticGoalTrack;
  targetScore: string;
  reviewRows: ReviewRow[];
  appliedLevel?: boolean;
  appliedSkippedCount?: number;
}

const GOAL_TRACKS: GoalTrackConfig[] = [
  {
    id: "ielts-academic",
    label: "IELTS Academic",
    badge: "Akademis & Beasiswa",
    subtitle: "Skala 1.0-9.0 · S1/S2/S3, LPDP & riset",
    englishGoal: "IELTS Academic",
    scorePresets: ["Band 6.5", "Band 7.0", "Band 7.5+"],
    defaultScore: "Band 7.0",
  },
  {
    id: "ielts-gt",
    label: "IELTS General Training",
    badge: "Karier & Migrasi",
    subtitle: "Skala 1.0-9.0 · Kerja global & imigrasi",
    englishGoal: "IELTS General Training",
    scorePresets: ["Band 6.5", "Band 7.0", "Band 7.5+"],
    defaultScore: "Band 6.5",
  },
  {
    id: "toefl-ibt-2026",
    label: "TOEFL iBT 2026",
    badge: "Adaptif 1.0-6.0",
    subtitle: "Format 2026 · Band 1.0-6.0 & 0-120",
    englishGoal: "TOEFL iBT 2026",
    scorePresets: ["Band 4.5", "Band 5.0", "Band 5.5+"],
    defaultScore: "Band 5.0",
  },
  {
    id: "toefl-itp",
    label: "TOEFL ITP Level 1",
    badge: "Institusional",
    subtitle: "Skala 310-677 · CPNS, BUMN & kampus",
    englishGoal: "TOEFL ITP Level 1",
    scorePresets: ["500", "550", "600+"],
    defaultScore: "550",
  },
];

const WEEKLY_HOUR_PRESETS = [3, 5, 7, 10];

// 4 curated vocabulary tiers spanning A2 through C1
const VOCAB_TIERS: Array<{ band: VocabFreqBand; cefrBand: CefrBand }> = [
  { band: "NGSL-2K", cefrBand: "A2" },
  { band: "NGSL-3K", cefrBand: "B1" },
  { band: "AWL", cefrBand: "B2" },
  { band: "MID-6K", cefrBand: "C1" },
];

const SHORT_DIM_LABEL: Record<DiagnosticSkillDimension, string> = {
  grammar: "Grammar",
  vocabulary: "Kosakata",
  reading: "Reading",
  listening: "Listening",
};

const STAGE_STEPS: Array<{
  id: Exclude<PlacementStage, "setup" | "results">;
  label: string;
  count: number;
}> = [
  { id: "grammar", label: "1. Grammar", count: GRAMMAR_COUNT },
  { id: "vocabulary", label: "2. Kosakata", count: VOCAB_COUNT },
  { id: "reading", label: "3. Reading", count: READING_COUNT },
  { id: "listening", label: "4. Listening", count: LISTENING_COUNT },
];

function getGoalConfig(track: DiagnosticGoalTrack): GoalTrackConfig {
  return GOAL_TRACKS.find((item) => item.id === track) || GOAL_TRACKS[0];
}

function loadStoredPlacement(): StoredMultiSkillPlacement | null {
  if (typeof window === "undefined" || !window.localStorage) return null;
  try {
    const raw = localStorage.getItem(DIAGNOSTIC_RESULT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredMultiSkillPlacement> | null;
    if (
      parsed &&
      parsed.version === 3 &&
      parsed.result &&
      typeof parsed.result.overallCefr === "string" &&
      Array.isArray(parsed.result.dimensions)
    ) {
      return {
        version: 3,
        result: parsed.result,
        goalTrack: parsed.goalTrack || "ielts-academic",
        targetScore: parsed.targetScore || "Band 7.0",
        reviewRows: Array.isArray(parsed.reviewRows) ? parsed.reviewRows : [],
        appliedLevel: Boolean(parsed.appliedLevel),
        appliedSkippedCount: Number(parsed.appliedSkippedCount) || 0,
      };
    }
    return null;
  } catch {
    return null;
  }
}

function saveStoredPlacement(payload: StoredMultiSkillPlacement): void {
  if (typeof window === "undefined" || !window.localStorage) return;
  try {
    localStorage.setItem(DIAGNOSTIC_RESULT_KEY, JSON.stringify(payload));
  } catch {
    // ignore storage quota errors
  }
}

function buildDiagnosticQuestionPool(seed: number): {
  pool: AdaptiveQuestion[];
  moduleIdByQuestionId: Map<string, string>;
  errorTagByQuestionId: Map<string, ErrorTagId>;
} {
  const metaBandById = new Map<string, CefrBand>(
    CURRICULUM_META.map((m) => [m.id, m.cefrBand]),
  );
  const stageFallbackBands: CefrBand[] = ["A1", "A2", "B1", "B2", "C1"];
  const pool: AdaptiveQuestion[] = [];
  const moduleIdByQuestionId = new Map<string, string>();
  const errorTagByQuestionId = new Map<string, ErrorTagId>();

  for (const tier of CEFR_ORDER) {
    const mods = UPWORD_CURRICULUM.filter((mod) => {
      const band =
        metaBandById.get(mod.id) ??
        stageFallbackBands[Math.max(0, Math.min(4, (mod.stageNumber ?? 1) - 1))];
      return band === tier;
    });
    for (const mod of mods) {
      (mod.questions || []).forEach((q, idx) => {
        const id = `cat-${tier}-${mod.id}-${q.id}-${idx}`;
        const rawItem: AdaptiveQuestion = {
          id,
          question: q.question,
          options: q.options,
          correctAnswer: q.correctAnswer,
          explanation: q.explanation,
          category: mod.title,
          cefrBand: tier,
        };
        moduleIdByQuestionId.set(id, mod.id);
        const tag = q.errorTag ?? inferErrorTagFromCategory(mod.title, mod.id);
        if (tag) {
          errorTagByQuestionId.set(id, tag);
        }
        pool.push(shuffleQuestionOptionsWithSeed(rawItem, seed));
      });
    }
  }
  return { pool, moduleIdByQuestionId, errorTagByQuestionId };
}

function sampleVocabQuestions(seed: number): SampledVocabQuestion[] {
  return VOCAB_TIERS.map(({ band, cefrBand }) => {
    const candidates = VOCAB_SIZE_ALL_ITEMS.filter((item) => item.band === band);
    const rng = mulberry32(hashSeed(`${seed}:vocab:${band}`));
    const chosen = candidates[Math.floor(rng() * candidates.length)] || VOCAB_SIZE_ALL_ITEMS[0];
    const shuffled = shuffleQuestionOptionsWithSeed(
      {
        id: chosen.id,
        question: chosen.word,
        options: chosen.options,
        correctAnswer: chosen.correctMeaningId,
      },
      seed,
    );
    return {
      item: chosen,
      cefrBand,
      options: shuffled.options ?? [...chosen.options],
    };
  });
}

function sampleReadingBundle(seed: number): {
  passage: IELTSPassage;
  questions: IELTSReadingQuestion[];
} {
  const withOptions = IELTS_PASSAGES.map((passage) => ({
    passage,
    questions: IELTS_READING_QUESTIONS.filter(
      (q) =>
        q.passageId === passage.id &&
        Array.isArray(q.options) &&
        q.options.length >= 2,
    ),
  })).filter((entry) => entry.questions.length >= READING_COUNT);

  const concise = withOptions.filter((entry) =>
    entry.questions.every((q) => (q.options?.length ?? 0) <= 5),
  );
  const pool = concise.length > 0 ? concise : withOptions;
  const rng = mulberry32(hashSeed(`${seed}:reading`));
  const picked = pool[Math.floor(rng() * pool.length)] || withOptions[0];

  const indices = picked.questions.map((_, i) => i);
  for (let i = indices.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  const chosenQuestions = indices
    .slice(0, READING_COUNT)
    .sort((a, b) => a - b)
    .map((idx) => shuffleQuestionOptionsWithSeed(picked.questions[idx], seed));

  return { passage: picked.passage, questions: chosenQuestions };
}

function sampleListeningBundle(
  seed: number,
  goalTrack: DiagnosticGoalTrack,
): {
  track: ListeningTrack;
  audioSrc: string;
  questions: ListeningQuestion[];
} {
  const isToefl = goalTrack === "toefl-ibt-2026" || goalTrack === "toefl-itp";
  const preferredIelts = LISTENING_TRACKS.find(
    (t) => t.id === "listen-ielts-sec3" && t.questions.length >= LISTENING_COUNT,
  );
  const toeflTracks = LISTENING_TRACKS.filter(
    (t) => t.examStyle === "toefl" && t.questions.length >= LISTENING_COUNT,
  );
  const rng = mulberry32(hashSeed(`${seed}:listening:${goalTrack}`));
  const track = isToefl && toeflTracks.length > 0
    ? toeflTracks[Math.floor(rng() * toeflTracks.length)]
    : preferredIelts || LISTENING_TRACKS[0];

  const sorted = [...track.questions].sort((a, b) => a.questionNumber - b.questionNumber);
  const maxStart = Math.max(0, sorted.length - LISTENING_COUNT);
  const startIdx = maxStart > 0 ? Math.floor(rng() * (maxStart + 1)) : 0;
  const questions = sorted
    .slice(startIdx, startIdx + LISTENING_COUNT)
    .map((q) => shuffleQuestionOptionsWithSeed(q, seed));

  const audioSrc =
    LISTENING_AUDIO_MANIFEST[track.id]?.src || DEFAULT_LISTENING_AUDIO_SRC;

  return { track, audioSrc, questions };
}

export interface DiagnosticViewProps {
  onRecordAttempt?: (attempt: Omit<AttemptRecord, "id" | "created_at">) => void;
  onCalibrateCefr?: (cefrLevel: string) => void;
  onOpenRoadmap?: () => void;
  onOpenLesson?: (trackSlug: string, lessonSlug: string) => void;
  onUpdateGoal?: (opts: {
    englishGoal: string;
    targetBand: string;
    dailyMinutesGoal?: number;
    examDate?: string;
  }) => void;
  onTopicsBatchCompleted?: () => void;
}

export function DiagnosticView({
  onRecordAttempt,
  onCalibrateCefr,
  onOpenRoadmap,
  onOpenLesson,
  onUpdateGoal,
  onTopicsBatchCompleted,
}: DiagnosticViewProps = {}) {
  const initialStored = useMemo(() => loadStoredPlacement(), []);

  const [sessionSeed, setSessionSeed] = useState<number>(() => Date.now());
  const [stage, setStage] = useState<PlacementStage>(() =>
    initialStored ? "results" : "setup",
  );
  const [savedPlacement, setSavedPlacement] = useState<StoredMultiSkillPlacement | null>(
    initialStored,
  );

  // Step 0: Goal Setup state
  const [goalTrack, setGoalTrack] = useState<DiagnosticGoalTrack>(
    () => initialStored?.goalTrack || "ielts-academic",
  );
  const [targetScore, setTargetScore] = useState<string>(
    () => initialStored?.targetScore || getGoalConfig("ielts-academic").defaultScore,
  );
  const [targetExamDate, setTargetExamDate] = useState<string>("");
  const [weeklyHours, setWeeklyHours] = useState<number>(5);

  // Deterministic sampled bundles per sessionSeed
  const {
    pool: grammarPool,
    moduleIdByQuestionId,
    errorTagByQuestionId,
  } = useMemo(() => buildDiagnosticQuestionPool(sessionSeed), [sessionSeed]);
  const vocabQuestions = useMemo(() => sampleVocabQuestions(sessionSeed), [sessionSeed]);
  const readingBundle = useMemo(() => sampleReadingBundle(sessionSeed), [sessionSeed]);
  const listeningBundle = useMemo(
    () => sampleListeningBundle(sessionSeed, goalTrack),
    [sessionSeed, goalTrack],
  );

  // Stage 1: Grammar CAT state
  const [grammarRecords, setGrammarRecords] = useState<AdaptiveAnswerRecord[]>([]);
  const [difficultyIndex, setDifficultyIndex] = useState<number>(START_DIFFICULTY_INDEX);
  const [currentGrammarQ, setCurrentGrammarQ] = useState<AdaptiveQuestion | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  // Stage 2: Vocab state
  const [vocabIndex, setVocabIndex] = useState<number>(0);
  const [vocabRecords, setVocabRecords] = useState<VocabAnswerRecord[]>([]);

  // Stage 3: Reading state
  const [readingAnswers, setReadingAnswers] = useState<Record<string, string>>({});

  // Stage 4: Listening state
  const [listeningAnswers, setListeningAnswers] = useState<Record<string, string>>({});
  const [skippedDimensions, setSkippedDimensions] = useState<DiagnosticSkillDimension[]>([]);

  // Results & Retake UI state
  const [applyingSkip, setApplyingSkip] = useState(false);
  const [appliedLevel, setAppliedLevel] = useState<boolean>(
    () => Boolean(initialStored?.appliedLevel),
  );
  const [appliedSkippedCount, setAppliedSkippedCount] = useState<number>(
    () => initialStored?.appliedSkippedCount ?? 0,
  );
  const [retakeConfirmOpen, setRetakeConfirmOpen] = useState(false);

  const usedIdsRef = useRef<Set<string>>(new Set());
  const startedAtRef = useRef<number>(Date.now());
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const submittedRef = useRef<boolean>(false);

  const pauseAudioElement = useCallback(() => {
    const el = audioRef.current;
    if (el) {
      el.pause();
    }
  }, []);

  useEffect(() => {
    if (stage !== "listening") {
      pauseAudioElement();
    }
  }, [stage, pauseAudioElement]);

  useEffect(() => {
    return () => {
      pauseAudioElement();
    };
  }, [pauseAudioElement]);

  const handleSelectGoalTrack = (nextTrack: DiagnosticGoalTrack) => {
    void triggerSelectionHaptic();
    setGoalTrack(nextTrack);
    setTargetScore(getGoalConfig(nextTrack).defaultScore);
  };

  const handleStartPlacement = () => {
    void triggerSelectionHaptic();
    const cfg = getGoalConfig(goalTrack);
    const dailyMinutesGoal = Math.max(15, Math.round((weeklyHours * 60) / 7));

    onUpdateGoal?.({
      englishGoal: cfg.englishGoal,
      targetBand: targetScore,
      dailyMinutesGoal,
      examDate: targetExamDate || undefined,
    });

    const nextSeed = Math.max(Date.now(), sessionSeed + 1);
    const { pool: freshPool } = buildDiagnosticQuestionPool(nextSeed);
    const firstQ = pickNextAdaptiveQuestion(
      freshPool,
      new Set(),
      START_DIFFICULTY_INDEX,
      mulberry32(hashSeed(`${nextSeed}:cat:0`)),
    );

    usedIdsRef.current = new Set(firstQ ? [firstQ.id] : []);
    startedAtRef.current = Date.now();
    submittedRef.current = false;

    setSessionSeed(nextSeed);
    setGrammarRecords([]);
    setDifficultyIndex(START_DIFFICULTY_INDEX);
    setCurrentGrammarQ(firstQ);
    setSelectedOption(null);
    setVocabIndex(0);
    setVocabRecords([]);
    setReadingAnswers({});
    setListeningAnswers({});
    setSkippedDimensions([]);
    setAppliedLevel(false);
    setAppliedSkippedCount(0);
    setStage("grammar");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const finalizeSession = useCallback(
    async (params: {
      finalGrammar: AdaptiveAnswerRecord[];
      finalVocab: VocabAnswerRecord[];
      finalReading: Record<string, string>;
      finalListening: Record<string, string>;
      finalSkipped: DiagnosticSkillDimension[];
    }) => {
      if (submittedRef.current) return;
      submittedRef.current = true;
      pauseAudioElement();
      void triggerSuccessHaptic();

      const itemRecords: MultiSkillItemRecord[] = [];
      for (const rec of params.finalGrammar) {
        itemRecords.push({
          dimension: "grammar",
          isCorrect: rec.isCorrect,
          cefrBand: rec.question.cefrBand,
        });
      }
      for (const rec of params.finalVocab) {
        itemRecords.push({
          dimension: "vocabulary",
          isCorrect: rec.isCorrect,
          cefrBand: rec.entry.cefrBand,
        });
      }
      for (const q of readingBundle.questions) {
        const ans = params.finalReading[q.id];
        if (!ans) continue;
        itemRecords.push({
          dimension: "reading",
          isCorrect: ans === q.correctAnswer,
        });
      }
      if (!params.finalSkipped.includes("listening")) {
        for (const q of listeningBundle.questions) {
          const ans = params.finalListening[q.id];
          if (!ans) continue;
          itemRecords.push({
            dimension: "listening",
            isCorrect: ans === q.correctAnswer,
          });
        }
      }

      const placement = evaluateMultiSkillPlacement(itemRecords, params.finalGrammar, {
        goalTrack,
        skippedDimensions: params.finalSkipped,
      });

      const reviewRows: ReviewRow[] = [];
      const wrongMistakes: RecordMistakeInput[] = [];

      for (const rec of params.finalGrammar) {
        reviewRows.push({
          id: rec.question.id,
          dimension: "grammar",
          dimensionLabel: "Grammar",
          tag: `CEFR ${rec.question.cefrBand}`,
          question: rec.question.question,
          userAnswer: rec.userAnswer,
          correctAnswer: rec.question.correctAnswer,
          isCorrect: rec.isCorrect,
          explanation: rec.question.explanation,
        });
        if (!rec.isCorrect) {
          const modId = moduleIdByQuestionId.get(rec.question.id);
          const errorTag =
            errorTagByQuestionId.get(rec.question.id) ??
            inferErrorTagFromCategory(rec.question.category, modId);
          wrongMistakes.push({
            id: rec.question.id,
            sourceType: "diagnostic",
            question: rec.question.question,
            options: rec.question.options,
            correctAnswer: rec.question.correctAnswer,
            userAnswer: rec.userAnswer,
            explanation: rec.question.explanation,
            ruleCategory: `CEFR ${rec.question.cefrBand} · ${rec.question.category}`,
            moduleId: modId,
            ...(errorTag ? { errorTag } : {}),
          });
        }
      }

      for (const rec of params.finalVocab) {
        const expl = `"${rec.entry.item.word}" (${rec.entry.item.band}) berarti "${rec.entry.item.correctMeaningId}".`;
        reviewRows.push({
          id: rec.entry.item.id,
          dimension: "vocabulary",
          dimensionLabel: "Kosakata",
          tag: rec.entry.item.band,
          question: `"${rec.entry.item.word}" - ${rec.entry.item.contextSentence}`,
          userAnswer: rec.userAnswer,
          correctAnswer: rec.entry.item.correctMeaningId,
          isCorrect: rec.isCorrect,
          explanation: expl,
        });
        if (!rec.isCorrect) {
          const ruleCategory = `Kosakata ${rec.entry.item.band} · Word Form`;
          const errorTag = inferErrorTagFromCategory(ruleCategory) ?? "WORD-FORM";
          wrongMistakes.push({
            id: `diag-vocab-${rec.entry.item.id}`,
            sourceType: "diagnostic",
            question: `Arti kata "${rec.entry.item.word}" (${rec.entry.item.band}): ${rec.entry.item.contextSentence}`,
            options: rec.entry.options,
            correctAnswer: rec.entry.item.correctMeaningId,
            userAnswer: rec.userAnswer,
            explanation: expl,
            ruleCategory,
            errorTag,
          });
        }
      }

      for (const q of readingBundle.questions) {
        const userAnswer = params.finalReading[q.id];
        if (!userAnswer) continue;
        const isCorrect = userAnswer === q.correctAnswer;
        reviewRows.push({
          id: q.id,
          dimension: "reading",
          dimensionLabel: "Reading",
          tag: q.type,
          question: q.questionText,
          userAnswer,
          correctAnswer: q.correctAnswer,
          isCorrect,
          explanation: q.strategyWalkthrough,
        });
        if (!isCorrect) {
          const ruleCategory = `Mini-Reading · ${q.type}`;
          const errorTag = inferErrorTagFromCategory(ruleCategory);
          wrongMistakes.push({
            id: `diag-read-${q.id}`,
            sourceType: "diagnostic",
            question: `[${readingBundle.passage.title}] ${q.questionText}`,
            options: q.options,
            correctAnswer: q.correctAnswer,
            userAnswer,
            explanation: q.strategyWalkthrough,
            ruleCategory,
            ...(errorTag ? { errorTag } : {}),
          });
        }
      }

      if (!params.finalSkipped.includes("listening")) {
        for (const q of listeningBundle.questions) {
          const userAnswer = params.finalListening[q.id];
          if (!userAnswer) continue;
          const isCorrect = userAnswer === q.correctAnswer;
          reviewRows.push({
            id: q.id,
            dimension: "listening",
            dimensionLabel: "Listening",
            tag: q.skillTag,
            question: q.prompt,
            userAnswer,
            correctAnswer: q.correctAnswer,
            isCorrect,
            explanation: q.explanation,
          });
          if (!isCorrect) {
            const ruleCategory = `Mini-Listening · ${q.skillTag}`;
            const errorTag = inferErrorTagFromCategory(ruleCategory);
            wrongMistakes.push({
              id: `diag-listen-${q.id}`,
              sourceType: "diagnostic",
              question: `[${listeningBundle.track.title}] ${q.prompt}`,
              options: q.options,
              correctAnswer: q.correctAnswer,
              userAnswer,
              explanation: q.explanation,
              ruleCategory,
              ...(errorTag ? { errorTag } : {}),
            });
          }
        }
      }

      if (wrongMistakes.length > 0) {
        recordMistakes(wrongMistakes);
      }

      const stored: StoredMultiSkillPlacement = {
        version: 3,
        result: placement,
        goalTrack,
        targetScore,
        reviewRows,
        appliedLevel: false,
        appliedSkippedCount: 0,
      };
      setSkippedDimensions(params.finalSkipped);
      setSavedPlacement(stored);
      setAppliedLevel(false);
      setAppliedSkippedCount(0);
      setStage("results");
      saveStoredPlacement(stored);
      window.scrollTo({ top: 0, behavior: "smooth" });

      const testedTotal = placement.dimensions.reduce(
        (sum, d) => sum + (d.skipped ? 0 : d.totalCount),
        0,
      );
      const testedCorrect = placement.dimensions.reduce(
        (sum, d) => sum + (d.skipped ? 0 : d.correctCount),
        0,
      );
      const timeTakenSeconds = Math.max(
        15,
        Math.round((Date.now() - startedAtRef.current) / 1000),
      );

      await progressRepository.recordPracticeScore(
        testedCorrect,
        Math.max(1, testedTotal),
      );
      onCalibrateCefr?.(placement.overallCefr);
      onRecordAttempt?.({
        attempt_type: "diagnostic",
        subject_category: `Placement Multi-Skill (${getGoalConfig(goalTrack).label} · CEFR ${placement.overallCefr})`,
        score: placement.overallScorePct,
        total_questions: Math.max(1, testedTotal),
        correct_answers: testedCorrect,
        time_taken_seconds: timeTakenSeconds,
        band_or_cefr: `CEFR ${placement.overallCefr} · ${placement.estimatedIeltsBand}`,
      });
    },
    [
      pauseAudioElement,
      readingBundle,
      listeningBundle,
      goalTrack,
      targetScore,
      moduleIdByQuestionId,
      errorTagByQuestionId,
      onCalibrateCefr,
      onRecordAttempt,
    ],
  );

  // Stage 1: Grammar CAT handler
  const handleConfirmGrammar = () => {
    if (!currentGrammarQ || !selectedOption || stage !== "grammar") return;
    void triggerSelectionHaptic();
    const isCorrect =
      selectedOption.trim().toLowerCase() ===
      currentGrammarQ.correctAnswer.trim().toLowerCase();
    const updatedRecords: AdaptiveAnswerRecord[] = [
      ...grammarRecords,
      {
        question: currentGrammarQ,
        userAnswer: selectedOption,
        isCorrect,
        difficultyIndex,
      },
    ];
    setGrammarRecords(updatedRecords);
    setSelectedOption(null);

    if (updatedRecords.length >= GRAMMAR_COUNT) {
      setStage("vocabulary");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const nextDiff = nextAdaptiveDifficultyIndex(difficultyIndex, isCorrect);
    setDifficultyIndex(nextDiff);
    const nextQ = pickNextAdaptiveQuestion(
      grammarPool,
      usedIdsRef.current,
      nextDiff,
      mulberry32(hashSeed(`${sessionSeed}:cat:${updatedRecords.length}`)),
    );
    if (!nextQ) {
      setStage("vocabulary");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    usedIdsRef.current.add(nextQ.id);
    setCurrentGrammarQ(nextQ);
  };

  // Stage 2: Vocab handler
  const handleConfirmVocab = () => {
    const entry = vocabQuestions[vocabIndex];
    if (!entry || !selectedOption || stage !== "vocabulary") return;
    void triggerSelectionHaptic();
    const updated: VocabAnswerRecord[] = [
      ...vocabRecords,
      {
        entry,
        userAnswer: selectedOption,
        isCorrect: selectedOption === entry.item.correctMeaningId,
      },
    ];
    setVocabRecords(updated);
    setSelectedOption(null);

    if (vocabIndex + 1 >= vocabQuestions.length) {
      setStage("reading");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setVocabIndex((prev) => prev + 1);
  };

  // Stage 3: Mini-Reading handler
  const readingAnsweredCount = readingBundle.questions.filter(
    (q) => Boolean(readingAnswers[q.id]),
  ).length;

  const handleConfirmReading = () => {
    if (stage !== "reading" || readingAnsweredCount < readingBundle.questions.length) return;
    void triggerSelectionHaptic();
    setStage("listening");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Stage 4: Mini-Listening handlers
  const listeningAnsweredCount = listeningBundle.questions.filter(
    (q) => Boolean(listeningAnswers[q.id]),
  ).length;

  const handleSkipListening = () => {
    void triggerSelectionHaptic();
    const nextSkipped: DiagnosticSkillDimension[] = skippedDimensions.includes("listening")
      ? skippedDimensions
      : [...skippedDimensions, "listening"];
    void finalizeSession({
      finalGrammar: grammarRecords,
      finalVocab: vocabRecords,
      finalReading: readingAnswers,
      finalListening: {},
      finalSkipped: nextSkipped,
    });
  };

  const handleFinishListening = () => {
    if (stage !== "listening" || listeningAnsweredCount < listeningBundle.questions.length) {
      return;
    }
    void finalizeSession({
      finalGrammar: grammarRecords,
      finalVocab: vocabRecords,
      finalReading: readingAnswers,
      finalListening: listeningAnswers,
      finalSkipped: skippedDimensions.filter((d) => d !== "listening"),
    });
  };

  const activeResult = savedPlacement?.result ?? null;

  const phasesBelowLevel = useMemo(() => {
    if (!activeResult) return [];
    const placedIdx = CEFR_ORDER.indexOf(activeResult.overallCefr);
    return ROADMAP_PHASES.filter((phase) => CEFR_ORDER.indexOf(phase.cefr) < placedIdx);
  }, [activeResult]);

  const belowLevelModuleIds = useMemo(
    () => phasesBelowLevel.flatMap((phase) => phase.moduleIds),
    [phasesBelowLevel],
  );

  const recommendedTrack = useMemo(
    () => (activeResult ? getTrackBySlug(activeResult.recommendedTrackSlug) : undefined),
    [activeResult],
  );
  const recommendedLesson = recommendedTrack?.lessons[0];

  const handleApplySkipBelowLevel = async () => {
    if (!activeResult || applyingSkip || appliedLevel) return;
    setApplyingSkip(true);
    void triggerSuccessHaptic();
    try {
      if (belowLevelModuleIds.length > 0) {
        await progressRepository.markTopicsCompleteBatch(belowLevelModuleIds);
      }
      applyPlacementSkipToMasteryPath(activeResult.overallCefr);
      onTopicsBatchCompleted?.();
      setAppliedLevel(true);
      setAppliedSkippedCount(belowLevelModuleIds.length);
      if (savedPlacement) {
        const updatedStored: StoredMultiSkillPlacement = {
          ...savedPlacement,
          appliedLevel: true,
          appliedSkippedCount: belowLevelModuleIds.length,
        };
        setSavedPlacement(updatedStored);
        saveStoredPlacement(updatedStored);
      }
    } finally {
      setApplyingSkip(false);
    }
  };

  const handleRetakeToSetup = () => {
    pauseAudioElement();
    setRetakeConfirmOpen(false);
    submittedRef.current = false;
    setStage("setup");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // =========================================================================
  // STEP 0: GOAL & TARGET SETUP SCREEN
  // =========================================================================
  if (stage === "setup") {
    const activeGoalCfg = getGoalConfig(goalTrack);

    return (
      <div className="space-y-4">
        <div className="sol c-mauve hc" style={{ minHeight: 196 }}>
          <div className="between" style={{ alignItems: "center" }}>
            <span className="chip">
              <Sparkles className="w-3.5 h-3.5" /> Multi-Skill · 18 Soal
            </span>
            <span className="chip">A1 - C1</span>
          </div>
          <div style={{ marginTop: 14 }}>
            <h1 className="text-2xl sm:text-3xl font-bold m-0 text-white">
              Tes Penempatan 4 Dimensi
            </h1>
            <p className="text-xs sm:text-sm opacity-90 mt-2 leading-relaxed m-0">
              Ukur Grammar adaptif (8 soal), Kosakata A2-C1 (4 soal), Mini-Reading (3 soal), dan
              Mini-Listening (3 soal, bisa dilewati jika di tempat sunyi).
            </p>
          </div>
        </div>

        <div className="sf sol space-y-5" style={{ padding: 18 }}>
          {/* 1. Target Tes */}
          <div className="space-y-2.5">
            <span className="eyebrow flex items-center gap-1.5" style={{ margin: 0 }}>
              <Target className="w-3.5 h-3.5" /> 1. Pilih Target Ujian
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {GOAL_TRACKS.map((item) => {
                const active = item.id === goalTrack;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectGoalTrack(item.id)}
                    className={clsx(
                      "p-3.5 rounded-2xl border text-left transition space-y-1 min-h-[44px]",
                      active
                        ? "bg-[var(--cta)] text-[var(--ctat)] border-transparent"
                        : "apple-sub-box border-[var(--line)] text-[var(--ink)]",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold">{item.label}</span>
                      <span
                        className={clsx(
                          "px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0",
                          active ? "bg-black/20" : "apple-card text-[var(--mut)]",
                        )}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <p
                      className={clsx(
                        "text-[11.5px] m-0 leading-snug",
                        active ? "opacity-85" : "text-[var(--mut)]",
                      )}
                    >
                      {item.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Target Skor */}
          <div className="space-y-2">
            <span className="eyebrow block" style={{ margin: 0 }}>
              2. Target Skor ({activeGoalCfg.label})
            </span>
            <div className="flex flex-wrap gap-2">
              {activeGoalCfg.scorePresets.map((preset) => {
                const active = targetScore === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      void triggerSelectionHaptic();
                      setTargetScore(preset);
                    }}
                    className={clsx("chip-pill", active && "on")}
                  >
                    {preset}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Target Tanggal & Jam Belajar / Minggu */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <label className="block space-y-1.5">
              <span className="eyebrow inline-flex items-center gap-1.5" style={{ margin: 0 }}>
                <Calendar className="w-3.5 h-3.5" /> Tanggal Tes (Opsional)
              </span>
              <input
                type="date"
                value={targetExamDate}
                onChange={(e) => setTargetExamDate(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl apple-sub-box border border-[var(--line)] text-sm text-[var(--ink)] outline-none"
              />
            </label>

            <div className="space-y-1.5">
              <span className="eyebrow inline-flex items-center gap-1.5" style={{ margin: 0 }}>
                <Clock className="w-3.5 h-3.5" /> Jam Belajar / Minggu
              </span>
              <div className="grid grid-cols-4 gap-1.5">
                {WEEKLY_HOUR_PRESETS.map((hrs) => {
                  const active = weeklyHours === hrs;
                  return (
                    <button
                      key={hrs}
                      type="button"
                      onClick={() => {
                        void triggerSelectionHaptic();
                        setWeeklyHours(hrs);
                      }}
                      className={clsx(
                        "min-h-[44px] rounded-xl text-xs font-bold border transition",
                        active
                          ? "bg-[var(--cta)] text-[var(--ctat)] border-transparent"
                          : "apple-sub-box border-[var(--line)] text-[var(--ink)]",
                      )}
                    >
                      {hrs} jam
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 4-Section Summary Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {STAGE_STEPS.map((step) => (
              <div key={step.id} className="apple-sub-box p-2.5 rounded-2xl text-center">
                <div className="text-xs font-bold text-[var(--ink)]">{step.label}</div>
                <div className="text-[11px] text-[var(--mut)] mt-0.5">{step.count} soal</div>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-2 text-[11.5px] text-[var(--mut)] leading-relaxed">
            <Info className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              Estimasi Penempatan Awal (Non-Resmi) untuk menentukan titik mulai belajar yang paling
              efisien di Roadmap Upword.
            </span>
          </div>

          <button type="button" className="cta" style={{ marginTop: 4 }} onClick={handleStartPlacement}>
            <span>Mulai Placement 4 Dimensi (18 Soal)</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // =========================================================================
  // RESULTS SCREEN: 4-DIMENSION BREAKDOWN + 1-CLICK SKIP BELOW LEVEL
  // =========================================================================
  if (stage === "results" && activeResult) {
    const resultGoalCfg = getGoalConfig(savedPlacement?.goalTrack || goalTrack);
    const resultTargetScore = savedPlacement?.targetScore || targetScore;
    const reviewRows = savedPlacement?.reviewRows ?? [];
    const skippedPhaseRange =
      phasesBelowLevel.length > 0
        ? `${phasesBelowLevel[0].cefr}${
            phasesBelowLevel.length > 1
              ? `-${phasesBelowLevel[phasesBelowLevel.length - 1].cefr}`
              : ""
          }`
        : null;

    return (
      <div className="space-y-4">
        {/* Hero Placement Summary Card */}
        <div className="sol c-dune hc" style={{ minHeight: 228 }}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="chip">
              <Award className="w-3.5 h-3.5" /> Estimasi Penempatan Awal (Non-Resmi)
            </span>
            <span className="chip">Skor {activeResult.overallScorePct}%</span>
          </div>

          <div style={{ marginTop: 14 }} className="space-y-2.5">
            <div className="between" style={{ alignItems: "flex-end" }}>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider opacity-80">
                  Level Penempatan CEFR
                </div>
                <div className="big" style={{ fontSize: "clamp(60px, 18vw, 84px)" }}>
                  {activeResult.overallCefr}
                </div>
              </div>
              <span className="chip">
                {resultGoalCfg.label} · {resultTargetScore}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="chip">IELTS {activeResult.estimatedIeltsBand}</span>
              <span className="chip">{activeResult.estimatedToefl2026}</span>
              <span className="chip">{activeResult.estimatedToeflItp}</span>
            </div>

            <p className="text-[11.5px] opacity-85 leading-relaxed m-0">
              {activeResult.disclaimer}
            </p>
          </div>
        </div>

        {/* 4-Dimension Skill Breakdown */}
        <div className="grid grid-cols-2 gap-2.5">
          {activeResult.dimensions.map((dim) => {
            const isWeakest = !dim.skipped && dim.dimension === activeResult.weakestDimension;
            return (
              <div
                key={dim.dimension}
                className="sf sol space-y-2"
                style={{
                  padding: 14,
                  borderColor: isWeakest ? "var(--line-strong)" : undefined,
                }}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span className="text-xs font-bold text-[var(--ink)]">
                    {SHORT_DIM_LABEL[dim.dimension]}
                  </span>
                  {dim.skipped ? (
                    <span className="px-2 py-0.5 rounded-full apple-sub-box text-[10px] font-bold text-[var(--mut)]">
                      Dilewati
                    </span>
                  ) : isWeakest ? (
                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                      style={{
                        background: "var(--ao-error-bg)",
                        color: "var(--bad)",
                      }}
                    >
                      Prioritas
                    </span>
                  ) : (
                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                      style={{
                        background: "color-mix(in srgb, var(--ok) 15%, transparent)",
                        color: "var(--ok)",
                      }}
                    >
                      {dim.estimatedCefr}
                    </span>
                  )}
                </div>

                {dim.skipped ? (
                  <div className="space-y-1">
                    <div className="text-base font-bold text-[var(--mut)]">Dilewati</div>
                    <p className="text-[11px] text-[var(--mut)] leading-snug m-0">
                      Tanpa penalti skor akhir.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-1">
                      <span className="text-2xl font-bold text-[var(--ink)]">{dim.scorePct}%</span>
                      <span className="text-[11px] font-semibold text-[var(--mut)]">
                        {dim.correctCount}/{dim.totalCount} benar
                      </span>
                    </div>
                    <div className="hair">
                      <i
                        style={{
                          width: `${Math.max(8, dim.scorePct)}%`,
                          background: isWeakest ? "var(--bad)" : "var(--ok)",
                        }}
                      />
                    </div>
                    <div className="text-[10.5px] text-[var(--mut)] truncate">{dim.label}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Action Panel: 1-Click Skip Below Level + Roadmap + Recommended Track */}
        <div className="sf sol space-y-2.5" style={{ padding: 18 }}>
          <button
            type="button"
            disabled={appliedLevel || applyingSkip}
            onClick={() => void handleApplySkipBelowLevel()}
            className="cta"
            style={{ marginTop: 0 }}
          >
            {appliedLevel ? (
              <>
                <Check className="w-4 h-4" />
                <span>
                  Fase di Bawah Level Diterapkan
                  {appliedSkippedCount > 0 ? ` (${appliedSkippedCount} Modul Dilewati)` : ""}
                </span>
              </>
            ) : (
              <>
                <FastForward className="w-4 h-4" />
                <span>Lewati Fase di Bawah Level ({activeResult.overallCefr})</span>
              </>
            )}
          </button>

          <p className="mut text-[11.5px] leading-relaxed m-0">
            {skippedPhaseRange
              ? `Menandai otomatis fase ${skippedPhaseRange} (${belowLevelModuleIds.length} modul) selesai agar langsung belajar di Fase ${activeResult.overallCefr}.`
              : "Menyetel titik mulai langsung dari Fase 1 (CEFR A1)."}
          </p>

          {onOpenLesson && recommendedTrack && recommendedLesson && (
            <button
              type="button"
              className="cta-soft"
              onClick={() => onOpenLesson(recommendedTrack.slug, recommendedLesson.slug)}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span className="truncate">Track Rekomendasi: {recommendedTrack.title}</span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </button>
          )}

          {onOpenRoadmap && (
            <button type="button" className="cta-soft" onClick={onOpenRoadmap}>
              <span>Buka Peta Belajar Level {activeResult.overallCefr}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            className="cta-soft"
            onClick={() => setRetakeConfirmOpen(true)}
          >
            <RotateCcw className="w-4 h-4" />
            <span>Uji Ulang Placement 4 Dimensi</span>
          </button>
        </div>

        {/* Unified Answer Review */}
        {reviewRows.length > 0 && (
          <div className="sf sol space-y-3" style={{ padding: 18 }}>
            <div className="between" style={{ alignItems: "center" }}>
              <strong className="text-sm text-[var(--ink)]">
                Pembahasan ({reviewRows.length} Butir)
              </strong>
              <span className="text-[11px] text-[var(--mut)]">
                Soal keliru masuk Mistake Review
              </span>
            </div>

            <div className="space-y-2.5">
              {reviewRows.map((row, idx) => (
                <div key={`${row.id}-${idx}`} className="p-3.5 rounded-2xl apple-sub-box space-y-1.5 text-xs">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-0.5 min-w-0">
                      <span className="px-2 py-0.5 rounded-full apple-card text-[10px] font-bold text-[var(--mut)] inline-block">
                        {row.dimensionLabel} · {row.tag}
                      </span>
                      <p className="font-bold text-[var(--ink)] leading-snug m-0 pt-1">
                        {idx + 1}. {row.question}
                      </p>
                    </div>
                    {row.isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--ok)" }} />
                    ) : (
                      <XCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--bad)" }} />
                    )}
                  </div>
                  {!row.isCorrect && (
                    <div className="text-[11.5px]">
                      <span style={{ color: "var(--bad)" }}>Pilihanmu: {row.userAnswer}</span> ·{" "}
                      <strong style={{ color: "var(--ok)" }}>Kunci: {row.correctAnswer}</strong>
                    </div>
                  )}
                  <p className="text-[11.5px] text-[var(--mut)] leading-relaxed m-0">
                    {row.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <ConfirmSheetModal
          isOpen={retakeConfirmOpen}
          title="Ulangi Placement 4 Dimensi?"
          message="Kamu akan kembali ke pengaturan target ujian dan mengerjakan paket soal baru."
          confirmLabel="Mulai Ulang"
          cancelLabel="Batal"
          onCancel={() => setRetakeConfirmOpen(false)}
          onConfirm={handleRetakeToSetup}
        />
      </div>
    );
  }

  // =========================================================================
  // ACTIVE TEST STAGES (1: GRAMMAR, 2: VOCAB, 3: READING, 4: LISTENING)
  // =========================================================================
  const activeStageIdx = STAGE_STEPS.findIndex((s) => s.id === stage);
  const completedCount =
    grammarRecords.length +
    vocabRecords.length +
    readingAnsweredCount +
    (skippedDimensions.includes("listening") ? LISTENING_COUNT : listeningAnsweredCount);
  const progressPct = Math.min(100, Math.round((completedCount / TOTAL_QUESTIONS) * 100));

  return (
    <div className="space-y-4">
      {/* 4-Section Stepper Strip */}
      <div className="chips-scroll" aria-label="Tahap tes penempatan">
        {STAGE_STEPS.map((step, idx) => {
          const isCurrent = step.id === stage;
          const isDone = idx < activeStageIdx;
          return (
            <span
              key={step.id}
              className={clsx("chip-pill gap-1.5", isCurrent && "on")}
              style={
                isDone
                  ? {
                      background: "color-mix(in srgb, var(--ok) 15%, transparent)",
                      borderColor: "color-mix(in srgb, var(--ok) 45%, transparent)",
                      color: "var(--ok)",
                    }
                  : undefined
              }
            >
              {isDone && <Check className="w-3 h-3" />}
              <span>{step.label}</span>
              <span className="opacity-75 text-[11px]">({step.count})</span>
            </span>
          );
        })}
      </div>

      <div className="hair">
        <i style={{ width: `${Math.max(5, progressPct)}%` }} />
      </div>

      {/* SECTION 1: GRAMMAR CAT (8 ADAPTIVE QUESTIONS) */}
      {stage === "grammar" && currentGrammarQ && (
        <div className="space-y-4">
          <div className="between" style={{ alignItems: "center" }}>
            <span className="eyebrow">
              Grammar {grammarRecords.length + 1} dari {GRAMMAR_COUNT}
            </span>
            <span className="tag">Adaptif: CEFR {CEFR_ORDER[difficultyIndex]}</span>
          </div>

          <div className="q-stage">
            <div className="qn">
              <span className="truncate">{currentGrammarQ.category}</span>
            </div>
            <p className="q">{currentGrammarQ.question}</p>
          </div>

          <div>
            {currentGrammarQ.options.map((opt, i) => {
              const isPicked = selectedOption === opt;
              return (
                <button
                  key={`${currentGrammarQ.id}-${i}`}
                  type="button"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    setSelectedOption(opt);
                  }}
                  className={`opt${isPicked ? " sel" : ""}`}
                >
                  <span className="badge">{String.fromCharCode(65 + i)}</span>
                  <span style={{ flex: 1 }}>{opt}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="cta"
            disabled={!selectedOption}
            onClick={handleConfirmGrammar}
          >
            <span>
              {grammarRecords.length + 1 < GRAMMAR_COUNT
                ? "Konfirmasi & Soal Berikutnya"
                : "Lanjut ke Bagian 2: Kosakata"}
            </span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* SECTION 2: VOCABULARY (4 ITEMS ACROSS A2-C1) */}
      {stage === "vocabulary" && vocabQuestions[vocabIndex] && (
        <div className="space-y-4">
          {(() => {
            const entry = vocabQuestions[vocabIndex];
            return (
              <>
                <div className="between" style={{ alignItems: "center" }}>
                  <span className="eyebrow">
                    Kosakata {vocabIndex + 1} dari {VOCAB_COUNT}
                  </span>
                  <span className="tag">
                    {entry.item.band} · {entry.cefrBand}
                  </span>
                </div>

                <div className="q-stage space-y-2">
                  <div className="qn">
                    <span>Pilih arti bahasa Indonesia yang paling tepat</span>
                  </div>
                  <p className="q" style={{ fontSize: 24, marginBottom: 4 }}>
                    {entry.item.word}
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--mut)] italic m-0 leading-relaxed">
                    &ldquo;{entry.item.contextSentence}&rdquo;
                  </p>
                </div>

                <div>
                  {entry.options.map((opt, i) => {
                    const isPicked = selectedOption === opt;
                    return (
                      <button
                        key={`${entry.item.id}-${i}`}
                        type="button"
                        onClick={() => {
                          void triggerSelectionHaptic();
                          setSelectedOption(opt);
                        }}
                        className={`opt${isPicked ? " sel" : ""}`}
                      >
                        <span className="badge">{String.fromCharCode(65 + i)}</span>
                        <span style={{ flex: 1 }}>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  className="cta"
                  disabled={!selectedOption}
                  onClick={handleConfirmVocab}
                >
                  <span>
                    {vocabIndex + 1 < vocabQuestions.length
                      ? "Konfirmasi & Kata Berikutnya"
                      : "Lanjut ke Bagian 3: Mini-Reading"}
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            );
          })()}
        </div>
      )}

      {/* SECTION 3: MINI-READING (1 PASSAGE + 3 ACADEMIC QUESTIONS) */}
      {stage === "reading" && (
        <div className="space-y-4">
          <article className="sf sol space-y-3" style={{ padding: 18 }}>
            <div className="between" style={{ alignItems: "center" }}>
              <span className="tag">Mini-Reading · {readingBundle.passage.topic}</span>
              <span className="text-xs font-semibold text-[var(--mut)]">
                {readingAnsweredCount}/{READING_COUNT} terjawab
              </span>
            </div>
            <h2 className="text-lg font-bold text-[var(--ink)] leading-snug m-0">
              {readingBundle.passage.title}
            </h2>
            <div className="space-y-3 text-sm text-[var(--ink)] leading-relaxed">
              {readingBundle.passage.body.split("\n\n").map((para, idx) => (
                <p key={idx} className="m-0">
                  {para}
                </p>
              ))}
            </div>
          </article>

          <div className="space-y-3">
            {readingBundle.questions.map((q, qIdx) => {
              const chosen = readingAnswers[q.id];
              return (
                <div key={q.id} className="sf sol space-y-3" style={{ padding: 16 }}>
                  <div className="between" style={{ alignItems: "center" }}>
                    <span className="eyebrow" style={{ margin: 0 }}>
                      Reading {qIdx + 1}/{READING_COUNT} · {q.type}
                    </span>
                    {chosen && (
                      <CheckCircle2 className="w-4 h-4" style={{ color: "var(--ok)" }} />
                    )}
                  </div>
                  <p className="text-sm font-bold text-[var(--ink)] leading-snug m-0">
                    {q.questionText}
                  </p>
                  <div>
                    {(q.options || []).map((opt, optIdx) => {
                      const active = chosen === opt;
                      return (
                        <button
                          key={`${q.id}-${optIdx}`}
                          type="button"
                          onClick={() => {
                            void triggerSelectionHaptic();
                            setReadingAnswers((prev) => ({ ...prev, [q.id]: opt }));
                          }}
                          className={`opt${active ? " sel" : ""}`}
                        >
                          <span className="badge">{String.fromCharCode(65 + optIdx)}</span>
                          <span style={{ flex: 1 }}>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            className="cta"
            disabled={readingAnsweredCount < readingBundle.questions.length}
            onClick={handleConfirmReading}
          >
            <span>Lanjut ke Bagian 4: Mini-Listening</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* SECTION 4: MINI-LISTENING (REAL OFFLINE MP3 + QUIET-PLACE SKIP) */}
      {stage === "listening" && (
        <div className="space-y-4">
          <div className="sf sol space-y-3.5" style={{ padding: 18 }}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="tag">
                <Headphones className="w-3.5 h-3.5" /> {listeningBundle.track.sectionBadge}
              </span>
              <span className="text-xs font-semibold text-[var(--mut)]">
                {listeningBundle.track.formatLabel} · CEFR {listeningBundle.track.cefrLevel}
              </span>
            </div>

            <div>
              <h2 className="text-lg font-bold text-[var(--ink)] leading-snug m-0">
                {listeningBundle.track.title}
              </h2>
              <p className="text-xs text-[var(--mut)] mt-1 mb-0 leading-relaxed">
                {listeningBundle.track.subtitle}
              </p>
            </div>

            <div className="p-3 rounded-2xl apple-sub-box space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[var(--ink)]">
                <Headphones className="w-4 h-4 shrink-0" />
                <span>Putar Rekaman Audio Offline</span>
              </div>
              <audio
                ref={audioRef}
                key={listeningBundle.track.id}
                controls
                preload="metadata"
                playsInline
                src={listeningBundle.audioSrc}
                className="w-full"
              />
            </div>

            <button
              type="button"
              onClick={handleSkipListening}
              className="cta-soft"
            >
              <SkipForward className="w-4 h-4 shrink-0" />
              <span>Lewati Bagian Audio (Tempat Sunyi / Tanpa Earphone)</span>
            </button>
          </div>

          <div className="space-y-3">
            {listeningBundle.questions.map((q, qIdx) => {
              const chosen = listeningAnswers[q.id];
              return (
                <div key={q.id} className="sf sol space-y-3" style={{ padding: 16 }}>
                  <div className="between" style={{ alignItems: "center" }}>
                    <span className="eyebrow" style={{ margin: 0 }}>
                      Listening {qIdx + 1}/{LISTENING_COUNT} · {q.skillTag}
                    </span>
                    {chosen && (
                      <CheckCircle2 className="w-4 h-4" style={{ color: "var(--ok)" }} />
                    )}
                  </div>
                  <p className="text-sm font-bold text-[var(--ink)] leading-snug m-0">
                    {q.prompt}
                  </p>
                  <div>
                    {q.options.map((opt, optIdx) => {
                      const active = chosen === opt;
                      return (
                        <button
                          key={`${q.id}-${optIdx}`}
                          type="button"
                          onClick={() => {
                            void triggerSelectionHaptic();
                            setListeningAnswers((prev) => ({ ...prev, [q.id]: opt }));
                          }}
                          className={`opt${active ? " sel" : ""}`}
                        >
                          <span className="badge">{String.fromCharCode(65 + optIdx)}</span>
                          <span style={{ flex: 1 }}>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            className="cta"
            disabled={listeningAnsweredCount < listeningBundle.questions.length}
            onClick={handleFinishListening}
          >
            <span>Selesai &amp; Lihat Hasil Placement</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
