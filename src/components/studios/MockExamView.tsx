import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Contrast,
  FileText,
  Filter,
  Flag,
  ListOrdered,
  Lock,
  RotateCcw,
  SearchCheck,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import confetti from "canvas-confetti";
import { clsx } from "clsx";
import { SAMPLE_MOCK_EXAMS, getMockExamsByType } from "@/data/mock-exams";
import type { ExamType, MockExamSection } from "@/types/exam";
import type { QuizFontSize } from "@/types";
import {
  calculateToeflItpTotal,
  convertIeltsRawToBand,
  convertToefl2026ToDualScore,
  convertToeflItpSection,
  getIeltsBandCefr,
} from "@/lib/examScoring";
import {
  routeToeflModule2,
  type ToeflAdaptiveRouteDecision,
} from "@/lib/toeflAdaptiveRouter";
import { recordMistakes } from "@/lib/mistakeBankService";
import { scrollToTop, useScrollToTop } from "@/lib/scroll";
import { UPWORD_STORAGE_KEYS } from "@/lib/storageKeys";
import { progressRepository } from "@/services/storage";
import { getPreferredDialect } from "@/services/speech";
import { ConfirmSheetModal } from "@/components/ConfirmSheetModal";
import { StudioTopBar } from "@/components/ui/StudioTopBar";
import { InteractivePassageReader } from "./InteractivePassageReader";
import {
  InteractiveExamItem,
  formatAnswerSummary,
  formatCorrectAnswerSummary,
  gradeMockQuestion,
  isQuestionAnswered,
} from "./InteractiveExamItem";
import {
  ScoreReportCard,
  type ScoreReportSummary,
} from "./ScoreReportCard";

type MockRunMode = "timed" | "practice";
type ExamContrastTheme =
  | "default"
  | "black-on-white"
  | "white-on-black"
  | "yellow-on-black";

const CONTRAST_OPTIONS: ReadonlyArray<{
  id: ExamContrastTheme;
  label: string;
  shortLabel: string;
}> = [
  { id: "default", label: "Tema Standar", shortLabel: "Default" },
  { id: "black-on-white", label: "Hitam di atas Putih", shortLabel: "B/W" },
  { id: "white-on-black", label: "Putih di atas Hitam", shortLabel: "W/B" },
  { id: "yellow-on-black", label: "Kuning di atas Hitam", shortLabel: "Y/B" },
];

const CONTRAST_STYLE_MAP: Record<
  ExamContrastTheme,
  React.CSSProperties | undefined
> = {
  default: undefined,
  "black-on-white": {
    ["--stage" as string]: "#f4f4f5",
    ["--surf" as string]: "#ffffff",
    ["--gcard" as string]: "#ffffff",
    ["--ink" as string]: "#09090b",
    ["--mut" as string]: "#18181b",
    ["--text-primary" as string]: "#09090b",
    ["--text-secondary" as string]: "#18181b",
    ["--text-tertiary" as string]: "#3f3f46",
    ["--accent" as string]: "#09090b",
    ["--accent-ink" as string]: "#ffffff",
    ["--cta" as string]: "#09090b",
    ["--ctat" as string]: "#ffffff",
    ["--line" as string]: "rgba(9, 9, 11, 0.24)",
    ["--line-strong" as string]: "rgba(9, 9, 11, 0.5)",
    ["--ctrl" as string]: "rgba(9, 9, 11, 0.08)",
    ["--gbd" as string]: "rgba(9, 9, 11, 0.24)",
    ["--glass-border" as string]: "rgba(9, 9, 11, 0.24)",
    backgroundColor: "#ffffff",
    color: "#09090b",
  },
  "white-on-black": {
    ["--stage" as string]: "#000000",
    ["--surf" as string]: "#09090b",
    ["--gcard" as string]: "#09090b",
    ["--ink" as string]: "#ffffff",
    ["--mut" as string]: "#f4f4f5",
    ["--text-primary" as string]: "#ffffff",
    ["--text-secondary" as string]: "#f4f4f5",
    ["--text-tertiary" as string]: "#d4d4d8",
    ["--accent" as string]: "#ffffff",
    ["--accent-ink" as string]: "#000000",
    ["--cta" as string]: "#ffffff",
    ["--ctat" as string]: "#000000",
    ["--line" as string]: "rgba(255, 255, 255, 0.32)",
    ["--line-strong" as string]: "rgba(255, 255, 255, 0.62)",
    ["--ctrl" as string]: "rgba(255, 255, 255, 0.14)",
    ["--gbd" as string]: "rgba(255, 255, 255, 0.32)",
    ["--glass-border" as string]: "rgba(255, 255, 255, 0.32)",
    backgroundColor: "#000000",
    color: "#ffffff",
  },
  "yellow-on-black": {
    ["--stage" as string]: "#000000",
    ["--surf" as string]: "#050505",
    ["--gcard" as string]: "#050505",
    ["--ink" as string]: "#fde047",
    ["--mut" as string]: "#fef08a",
    ["--text-primary" as string]: "#fde047",
    ["--text-secondary" as string]: "#fef08a",
    ["--text-tertiary" as string]: "#eab308",
    ["--accent" as string]: "#fde047",
    ["--accent-ink" as string]: "#000000",
    ["--cta" as string]: "#fde047",
    ["--ctat" as string]: "#000000",
    ["--line" as string]: "rgba(253, 224, 71, 0.36)",
    ["--line-strong" as string]: "rgba(253, 224, 71, 0.68)",
    ["--ctrl" as string]: "rgba(253, 224, 71, 0.14)",
    ["--gbd" as string]: "rgba(253, 224, 71, 0.36)",
    ["--glass-border" as string]: "rgba(253, 224, 71, 0.36)",
    backgroundColor: "#000000",
    color: "#fde047",
  },
};

function readStoredFontSize(): QuizFontSize {
  if (typeof window === "undefined") return "md";
  try {
    const raw = localStorage.getItem(UPWORD_STORAGE_KEYS.quizFontSize);
    if (raw === "sm" || raw === "md" || raw === "lg") return raw;
  } catch {
    // ignore
  }
  return "md";
}

function countWordsLive(text: string): number {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).filter(Boolean).length : 0;
}

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function getTargetSecondsPerQuestion(type: ExamType): number {
  if (type === "toefl-itp") return 50;
  if (type === "toefl") return 65;
  return 90;
}

export function MockExamView({
  examType,
  onBack,
  onRequestExit,
  onComplete,
}: {
  examType: string;
  hideInnerBack?: boolean;
  onBack?: () => void;
  onRequestExit?: () => void;
  onComplete?: (payload: {
    examId: string;
    examTitle: string;
    examType: ExamType;
    correctCount: number;
    totalCount: number;
    bandOrScore: string;
    cefr: string;
    timeTakenSeconds: number;
  }) => void;
}) {
  const normalizedType: ExamType =
    examType === "toefl" || examType === "toefl-itp" ? examType : "ielts";
  const availablePacks = useMemo(
    () => getMockExamsByType(normalizedType),
    [normalizedType],
  );
  const [selectedPackIdx, setSelectedPackIdx] = useState(0);
  const currentExam =
    availablePacks[selectedPackIdx] ||
    SAMPLE_MOCK_EXAMS.find((e) => e.type === normalizedType) ||
    SAMPLE_MOCK_EXAMS[0];

  const [quizFontSize, setQuizFontSizeState] = useState<QuizFontSize>(readStoredFontSize);
  const preferredDialect = useMemo(() => getPreferredDialect(), []);
  const [runMode, setRunMode] = useState<MockRunMode>("timed");
  const [contrastTheme, setContrastTheme] = useState<ExamContrastTheme>("default");
  const [activeSectionIdx, setActiveSectionIdx] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [checkedQuestionIds, setCheckedQuestionIds] = useState<Record<string, boolean>>({});
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>({});
  const [timeLeftSeconds, setTimeLeftSeconds] = useState(
    currentExam.totalTimeMinutes * 60,
  );
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [postSubmitView, setPostSubmitView] = useState<"report" | "review">("report");
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [pendingSectionTransition, setPendingSectionTransition] = useState<{
    targetIdx: number;
    isAdaptiveRouting: boolean;
    unansweredInCurrent: number;
  } | null>(null);
  const [adaptiveDecision, setAdaptiveDecision] =
    useState<ToeflAdaptiveRouteDecision | null>(null);
  const [module1Locked, setModule1Locked] = useState(false);
  const [mobileTab, setMobileTab] = useState<"passage" | "questions">("questions");
  const [focusedEvidenceQuote, setFocusedEvidenceQuote] = useState<string | null>(null);
  const [focusedEvidenceNonce, setFocusedEvidenceNonce] = useState(0);
  const [activeTypeFilter, setActiveTypeFilter] = useState<string | null>(null);
  const [scoreReport, setScoreReport] = useState<ScoreReportSummary | null>(null);
  const passagePaneRef = useRef<HTMLDivElement | null>(null);
  const questionBodyRef = useRef<HTMLDivElement | null>(null);

  useScrollToTop([
    selectedPackIdx,
    activeSectionIdx,
    currentQuestionIndex,
    isSubmitted,
    postSubmitView,
    mobileTab,
  ]);

  useEffect(() => {
    scrollToTop(questionBodyRef.current);
  }, [selectedPackIdx, activeSectionIdx, currentQuestionIndex]);

  useEffect(() => {
    scrollToTop(passagePaneRef.current);
  }, [selectedPackIdx, activeSectionIdx]);

  const setQuizFontSize = useCallback((size: QuizFontSize) => {
    setQuizFontSizeState(size);
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-quiz-font", size);
    }
    try {
      localStorage.setItem(UPWORD_STORAGE_KEYS.quizFontSize, size);
    } catch {
      // ignore
    }
  }, []);

  const hasAdaptiveModules = useMemo(
    () => currentExam.sections.some((s) => s.moduleStage === "m1"),
    [currentExam.sections],
  );

  // Ordered active sections (excluding unselected TOEFL 2026 Module 2 branch)
  const activeSections = useMemo<MockExamSection[]>(() => {
    if (!hasAdaptiveModules) {
      return currentExam.sections;
    }
    const m1 = currentExam.sections.find((s) => s.moduleStage === "m1");
    const m2Lower = currentExam.sections.find((s) => s.moduleStage === "m2-lower");
    const m2Upper = currentExam.sections.find((s) => s.moduleStage === "m2-upper");
    const trailing = currentExam.sections.filter((s) => !s.moduleStage);

    if (!adaptiveDecision) {
      return m1 ? [m1] : currentExam.sections;
    }
    const chosenM2 = adaptiveDecision.tier === "upper" ? m2Upper : m2Lower;
    return [m1, chosenM2, ...trailing].filter((s): s is MockExamSection => Boolean(s));
  }, [currentExam.sections, hasAdaptiveModules, adaptiveDecision]);

  const safeSectionIdx = Math.min(activeSectionIdx, Math.max(0, activeSections.length - 1));
  const currentSection = activeSections[safeSectionIdx] || currentExam.sections[0];
  const sectionQuestions = currentSection?.questions || [];
  const safeQuestionIdx = Math.min(
    currentQuestionIndex,
    Math.max(0, sectionQuestions.length - 1),
  );
  const currentQuestion = sectionQuestions[safeQuestionIdx];
  const passage = currentSection?.passage;
  const livePassageWordCount = useMemo(
    () => (passage ? countWordsLive(passage.text) : 0),
    [passage],
  );

  const allActiveQuestions = useMemo(
    () => activeSections.flatMap((sec) => sec.questions),
    [activeSections],
  );

  const expectedTotalQuestions = hasAdaptiveModules
    ? currentExam.totalQuestions
    : allActiveQuestions.length;

  const answeredCount = useMemo(
    () => allActiveQuestions.filter((q) => isQuestionAnswered(q, userAnswers[q.id])).length,
    [allActiveQuestions, userAnswers],
  );
  const unansweredCount = Math.max(0, expectedTotalQuestions - answeredCount);

  // Refs to avoid 1s setInterval churn & track per-question pacing accurately
  const timeLeftRef = useRef(timeLeftSeconds);
  timeLeftRef.current = timeLeftSeconds;
  const elapsedRef = useRef(elapsedSeconds);
  elapsedRef.current = elapsedSeconds;
  const activeQuestionIdRef = useRef<string | null>(currentQuestion?.id ?? null);
  activeQuestionIdRef.current = currentQuestion?.id ?? null;
  const questionSecondsRef = useRef<Record<string, number>>({});
  const submittedRef = useRef(false);
  const handleSubmitRef = useRef<() => Promise<void>>(async () => {});

  // Reset pack index when examType changes
  useEffect(() => {
    setSelectedPackIdx(0);
  }, [normalizedType]);

  // Reset session state whenever selected exam pack changes
  useEffect(() => {
    setActiveSectionIdx(0);
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setCheckedQuestionIds({});
    setFlaggedIds({});
    setTimeLeftSeconds(currentExam.totalTimeMinutes * 60);
    setElapsedSeconds(0);
    setIsSubmitted(false);
    submittedRef.current = false;
    setPostSubmitView("report");
    setConfirmSubmitOpen(false);
    setPendingSectionTransition(null);
    setAdaptiveDecision(null);
    setModule1Locked(false);
    setFocusedEvidenceQuote(null);
    setActiveTypeFilter(null);
    setScoreReport(null);
    setMobileTab("questions");
    questionSecondsRef.current = {};
  }, [currentExam.id, currentExam.totalTimeMinutes]);

  // Clear Locate & Explain highlight when switching section or question
  useEffect(() => {
    setFocusedEvidenceQuote(null);
  }, [safeSectionIdx, safeQuestionIdx]);

  const computeModule1Decision = useCallback((): ToeflAdaptiveRouteDecision | null => {
    if (!hasAdaptiveModules) return null;
    const m1 = currentExam.sections.find((s) => s.moduleStage === "m1");
    if (!m1) return null;
    let m1Correct = 0;
    for (const q of m1.questions) {
      if (gradeMockQuestion(q, userAnswers[q.id]).isCorrect) {
        m1Correct += 1;
      }
    }
    return routeToeflModule2(m1Correct, m1.questions.length);
  }, [hasAdaptiveModules, currentExam.sections, userAnswers]);

  const executeAdaptiveRoute = useCallback(() => {
    const decision = computeModule1Decision();
    if (!decision) return;
    setAdaptiveDecision(decision);
    if (runMode === "timed") {
      setModule1Locked(true);
    }
    setActiveSectionIdx(1);
    setCurrentQuestionIndex(0);
    setMobileTab("questions");
    setPendingSectionTransition(null);
  }, [computeModule1Decision, runMode]);

  const handleSubmit = useCallback(async () => {
    if (submittedRef.current || isSubmitted) return;
    submittedRef.current = true;

    // Resolve TOEFL 2026 adaptive branch automatically if submitted directly from Module 1
    let resolvedDecision = adaptiveDecision;
    let finalSections = activeSections;
    if (hasAdaptiveModules && !resolvedDecision) {
      resolvedDecision = computeModule1Decision();
      if (resolvedDecision) {
        setAdaptiveDecision(resolvedDecision);
        const m1 = currentExam.sections.find((s) => s.moduleStage === "m1");
        const m2Lower = currentExam.sections.find((s) => s.moduleStage === "m2-lower");
        const m2Upper = currentExam.sections.find((s) => s.moduleStage === "m2-upper");
        const trailing = currentExam.sections.filter((s) => !s.moduleStage);
        const chosenM2 = resolvedDecision.tier === "upper" ? m2Upper : m2Lower;
        finalSections = [m1, chosenM2, ...trailing].filter(
          (s): s is MockExamSection => Boolean(s),
        );
      }
    }

    const allQuestions = finalSections.flatMap((sec) => sec.questions);
    const totalCount = allQuestions.length;
    let correctCount = 0;

    const questionTypeAccuracy: Record<string, { correct: number; total: number }> = {};
    const detailedSectionBreakdown: Record<
      string,
      { correct: number; total: number; scaled?: number }
    > = {};
    const legacySectionBreakdown: Record<string, number> = {};
    const wrongMistakes: Array<{
      id: string;
      sourceType: "mock";
      question: string;
      options?: string[];
      correctAnswer: string;
      userAnswer: string;
      explanation: string;
      ruleCategory: string;
    }> = [];

    for (const sec of finalSections) {
      let secCorrect = 0;
      for (const q of sec.questions) {
        const rawVal = userAnswers[q.id];
        const graded = gradeMockQuestion(q, rawVal);
        const typeLabel = q.questionTypeLabel || q.skillTested || "Umum";
        if (!questionTypeAccuracy[typeLabel]) {
          questionTypeAccuracy[typeLabel] = { correct: 0, total: 0 };
        }
        questionTypeAccuracy[typeLabel].total += 1;

        if (graded.isCorrect) {
          correctCount += 1;
          secCorrect += 1;
          questionTypeAccuracy[typeLabel].correct += 1;
        } else {
          wrongMistakes.push({
            id: q.id,
            sourceType: "mock",
            question: q.prompt,
            options: q.options?.map((o) => o.text),
            correctAnswer: formatCorrectAnswerSummary(q),
            userAnswer: formatAnswerSummary(q, rawVal),
            explanation: q.explanation,
            ruleCategory: `${currentExam.title} · ${typeLabel}`,
          });
        }
      }
      const shortSecName = sec.sectionName.split(":")[0]?.trim() || sec.sectionName;
      if (currentExam.type !== "toefl-itp") {
        detailedSectionBreakdown[shortSecName] = {
          correct: secCorrect,
          total: sec.questions.length,
        };
        legacySectionBreakdown[shortSecName] = secCorrect;
      }
    }

    if (wrongMistakes.length > 0) {
      recordMistakes(wrongMistakes);
    }

    let bandOrScore = "";
    let cefr = "B1";
    let description = "";
    let ieltsBand: number | undefined;
    let band1to6: number | undefined;
    let legacyScore120: number | undefined;
    let itpTotal: number | undefined;
    let itpLpdpTier: string | undefined;

    if (currentExam.type === "ielts") {
      ieltsBand = convertIeltsRawToBand(correctCount, Math.max(1, totalCount), "academic-reading");
      cefr = getIeltsBandCefr(ieltsBand);
      bandOrScore = `Band ${ieltsBand.toFixed(1)}`;
      description = `Estimasi IELTS Academic Reading (${correctCount}/${totalCount} tepat, konversi proporsional skala 0-40).`;
    } else if (currentExam.type === "toefl-itp") {
      const sweQs = allQuestions.filter((q) => q.section === "structure");
      const readQs = allQuestions.filter((q) => q.section === "reading");
      const sweCorrect = sweQs.filter(
        (q) => gradeMockQuestion(q, userAnswers[q.id]).isCorrect,
      ).length;
      const readCorrect = readQs.filter(
        (q) => gradeMockQuestion(q, userAnswers[q.id]).isCorrect,
      ).length;

      const sweScaled = convertToeflItpSection(sweCorrect, Math.max(1, sweQs.length), "swe");
      const readScaled = convertToeflItpSection(readCorrect, Math.max(1, readQs.length), "reading");
      const listeningProxy = Math.round((sweScaled + readScaled) / 2);
      const itp = calculateToeflItpTotal(listeningProxy, sweScaled, readScaled);

      itpTotal = itp.total;
      cefr = itp.cefr;
      itpLpdpTier = itp.lpdpTier;
      bandOrScore = `${itp.total} / 677`;
      description = `Skor skala SWE ${sweScaled}/68 & Reading ${readScaled}/67 (Listening diproyeksikan setara rata-rata seksi).`;

      detailedSectionBreakdown["SWE (Structure)"] = {
        correct: sweCorrect,
        total: sweQs.length,
        scaled: sweScaled,
      };
      detailedSectionBreakdown["Reading Comp."] = {
        correct: readCorrect,
        total: readQs.length,
        scaled: readScaled,
      };
      legacySectionBreakdown["SWE (Structure)"] = sweCorrect;
      legacySectionBreakdown["Reading Comp."] = readCorrect;
    } else {
      const dual = convertToefl2026ToDualScore(
        correctCount,
        Math.max(1, totalCount),
        resolvedDecision?.tier,
      );
      band1to6 = dual.band1to6;
      legacyScore120 = dual.legacyScore120;
      cefr = dual.cefr;
      bandOrScore = `Band ${dual.band1to6.toFixed(1)} (${dual.legacyScore120}/120)`;
      description = dual.description;
    }

    const timeTakenSeconds =
      runMode === "timed"
        ? Math.max(1, currentExam.totalTimeMinutes * 60 - timeLeftRef.current)
        : Math.max(1, elapsedRef.current);

    const trackedSum = Object.values(questionSecondsRef.current).reduce((a, b) => a + b, 0);
    const pacingSeconds = Math.max(timeTakenSeconds, trackedSum);
    const avgSecPerQuestion = Math.round(pacingSeconds / Math.max(1, totalCount));

    const summary: ScoreReportSummary = {
      examId: currentExam.id,
      examTitle: currentExam.title,
      examType: currentExam.type,
      mode: runMode,
      correctCount,
      totalCount,
      bandOrScore,
      cefr,
      description,
      ieltsBand,
      band1to6,
      legacyScore120,
      adaptivePath: resolvedDecision?.tier,
      itpTotal,
      itpLpdpTier,
      sectionBreakdown: detailedSectionBreakdown,
      questionTypeAccuracy,
      timeTakenSeconds,
      avgSecPerQuestion,
      targetSecPerQuestion: getTargetSecondsPerQuestion(currentExam.type),
      completedAt: new Date().toISOString(),
    };

    setScoreReport(summary);
    setIsSubmitted(true);
    setModule1Locked(false);
    setPostSubmitView("report");
    setConfirmSubmitOpen(false);
    setPendingSectionTransition(null);
    setMobileTab("questions");

    await progressRepository.saveMockExamResult({
      examId: currentExam.id,
      examTitle: currentExam.title,
      examType: currentExam.type === "toefl" ? "toefl-ibt-2026" : currentExam.type,
      bandOrScore,
      sectionBreakdown: legacySectionBreakdown,
      mode: runMode === "timed" ? "timed" : "drill",
      band1to6,
      legacyScore120,
      itpTotal,
      questionTypeAccuracy,
      avgSecPerQuestion,
      adaptivePath: resolvedDecision?.tier,
    });

    onComplete?.({
      examId: currentExam.id,
      examTitle: currentExam.title,
      examType: currentExam.type,
      correctCount,
      totalCount,
      bandOrScore,
      cefr,
      timeTakenSeconds,
    });

    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.5 },
    });
  }, [
    isSubmitted,
    adaptiveDecision,
    activeSections,
    hasAdaptiveModules,
    computeModule1Decision,
    currentExam,
    userAnswers,
    runMode,
    onComplete,
  ]);

  handleSubmitRef.current = handleSubmit;

  const requestSubmit = useCallback(() => {
    if (isSubmitted) return;
    if (unansweredCount > 0 || (hasAdaptiveModules && !adaptiveDecision)) {
      setConfirmSubmitOpen(true);
    } else {
      void handleSubmit();
    }
  }, [isSubmitted, unansweredCount, hasAdaptiveModules, adaptiveDecision, handleSubmit]);

  const handleRestart = useCallback(() => {
    setActiveSectionIdx(0);
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setCheckedQuestionIds({});
    setFlaggedIds({});
    setTimeLeftSeconds(currentExam.totalTimeMinutes * 60);
    setElapsedSeconds(0);
    setIsSubmitted(false);
    submittedRef.current = false;
    setPostSubmitView("report");
    setConfirmSubmitOpen(false);
    setPendingSectionTransition(null);
    setAdaptiveDecision(null);
    setModule1Locked(false);
    setFocusedEvidenceQuote(null);
    setActiveTypeFilter(null);
    setScoreReport(null);
    setMobileTab("questions");
    questionSecondsRef.current = {};
  }, [currentExam.totalTimeMinutes]);

  // Single ref-stabilized 1s interval (zero interval churn)
  useEffect(() => {
    if (isSubmitted) return;
    const timer = window.setInterval(() => {
      const qId = activeQuestionIdRef.current;
      if (qId) {
        questionSecondsRef.current[qId] = (questionSecondsRef.current[qId] || 0) + 1;
      }

      if (runMode === "timed") {
        setTimeLeftSeconds((prev) => {
          if (prev <= 1) {
            window.setTimeout(() => {
              void handleSubmitRef.current();
            }, 0);
            return 0;
          }
          return prev - 1;
        });
      } else {
        setElapsedSeconds((prev) => prev + 1);
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isSubmitted, runMode, currentExam.id]);

  const handleAnswerChange = (questionId: string, nextValue: string) => {
    if (isSubmitted) return;
    if (runMode === "practice" && checkedQuestionIds[questionId]) return;
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: nextValue,
    }));
  };

  const toggleFlag = (questionId: string) => {
    if (isSubmitted) return;
    setFlaggedIds((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }));
  };

  const handleSectionSelect = (targetIdx: number) => {
    if (targetIdx === safeSectionIdx) return;
    if (!isSubmitted && runMode === "timed" && module1Locked && targetIdx === 0) {
      return;
    }

    const unansweredHere = sectionQuestions.filter(
      (q) => !isQuestionAnswered(q, userAnswers[q.id]),
    ).length;

    if (!isSubmitted && runMode === "timed" && targetIdx > safeSectionIdx && unansweredHere > 0) {
      setPendingSectionTransition({
        targetIdx,
        isAdaptiveRouting: false,
        unansweredInCurrent: unansweredHere,
      });
      return;
    }

    setActiveSectionIdx(targetIdx);
    setCurrentQuestionIndex(0);
    setMobileTab("questions");
  };

  const handleNextSectionClick = () => {
    const isLeavingM1Unrouted =
      hasAdaptiveModules && currentSection?.moduleStage === "m1" && !adaptiveDecision;

    const unansweredHere = sectionQuestions.filter(
      (q) => !isQuestionAnswered(q, userAnswers[q.id]),
    ).length;

    if (isLeavingM1Unrouted) {
      if (runMode === "timed" || unansweredHere > 0) {
        setPendingSectionTransition({
          targetIdx: 1,
          isAdaptiveRouting: true,
          unansweredInCurrent: unansweredHere,
        });
      } else {
        executeAdaptiveRoute();
      }
      return;
    }

    if (safeSectionIdx < activeSections.length - 1) {
      handleSectionSelect(safeSectionIdx + 1);
    }
  };

  const handleLocateEvidence = (quote?: string) => {
    if (!quote) return;
    setFocusedEvidenceQuote(quote);
    setFocusedEvidenceNonce((n) => n + 1);
    setMobileTab("passage");
  };

  const handlePracticeWeakestType = (typeLabel: string) => {
    setActiveTypeFilter(typeLabel);
    setPostSubmitView("review");
    for (let sIdx = 0; sIdx < activeSections.length; sIdx++) {
      const qIdx = activeSections[sIdx].questions.findIndex(
        (q) => (q.questionTypeLabel || q.skillTested || "Umum") === typeLabel,
      );
      if (qIdx !== -1) {
        setActiveSectionIdx(sIdx);
        setCurrentQuestionIndex(qIdx);
        setMobileTab("questions");
        return;
      }
    }
  };

  const isQuestionRevealed = Boolean(
    isSubmitted ||
      (runMode === "practice" && currentQuestion && checkedQuestionIds[currentQuestion.id]),
  );

  const isFiveMinWarning =
    runMode === "timed" && !isSubmitted && timeLeftSeconds > 0 && timeLeftSeconds <= 300;
  const isTenMinWarning =
    runMode === "timed" && !isSubmitted && timeLeftSeconds > 300 && timeLeftSeconds <= 600;

  const isOnFinalSection = hasAdaptiveModules
    ? Boolean(adaptiveDecision) && safeSectionIdx === activeSections.length - 1
    : safeSectionIdx === activeSections.length - 1;

  const fontSizeOptions: ReadonlyArray<{ id: QuizFontSize; label: string }> = [
    { id: "sm", label: "A-" },
    { id: "md", label: "Aa" },
    { id: "lg", label: "A+" },
  ];

  const textScaleClass =
    quizFontSize === "sm"
      ? "text-[13.5px]"
      : quizFontSize === "lg"
        ? "text-[17px]"
        : "text-[15px]";

  const filteredMatches = useMemo(() => {
    if (!activeTypeFilter) return [];
    const list: Array<{ sIdx: number; qIdx: number; qId: string; qNum: number }> = [];
    activeSections.forEach((sec, sIdx) => {
      sec.questions.forEach((q, qIdx) => {
        if ((q.questionTypeLabel || q.skillTested || "Umum") === activeTypeFilter) {
          list.push({ sIdx, qIdx, qId: q.id, qNum: q.questionNumber });
        }
      });
    });
    return list;
  }, [activeTypeFilter, activeSections]);

  const prevDisabled =
    safeQuestionIdx === 0 &&
    (safeSectionIdx === 0 ||
      (!isSubmitted &&
        runMode === "timed" &&
        module1Locked &&
        safeSectionIdx === 1));

  const handlePrevNav = () => {
    if (safeQuestionIdx > 0) {
      setCurrentQuestionIndex((prev) => Math.max(0, prev - 1));
    } else if (
      safeSectionIdx > 0 &&
      !(!isSubmitted && runMode === "timed" && module1Locked && safeSectionIdx === 1)
    ) {
      const prevIdx = safeSectionIdx - 1;
      setActiveSectionIdx(prevIdx);
      setCurrentQuestionIndex(
        Math.max(0, activeSections[prevIdx].questions.length - 1),
      );
    }
  };

  return (
    <div
      style={CONTRAST_STYLE_MAP[contrastTheme]}
      className={clsx(
        "space-y-3 rounded-2xl transition-colors",
        contrastTheme !== "default" && "exam-hc-surface p-2",
      )}
    >
      {contrastTheme !== "default" && (
        <style>{`
          .exam-hc-surface .apple-card,
          .exam-hc-surface .apple-sub-box,
          .exam-hc-surface .studio-topbar__back,
          .exam-hc-surface .studio-topbar__center > *,
          .exam-hc-surface .studio-topbar__right > :not([aria-hidden="true"]):not(.studio-topbar__cta) {
            background: var(--surf) !important;
            border-color: var(--line-strong) !important;
            box-shadow: none !important;
          }
          .exam-hc-surface .apple-segmented-track,
          .exam-hc-surface .sf {
            background: var(--ctrl) !important;
            border-color: var(--line-strong) !important;
          }
        `}</style>
      )}

      {/* Single Sticky iOS Studio Top Bar */}
      <StudioTopBar
        onBack={() => {
          if (!isSubmitted && onRequestExit) onRequestExit();
          else onBack?.();
        }}
        backLabel="Keluar dari simulasi"
        centerSlot={
          <div className="flex items-center gap-1.5 px-3 min-h-[36px] rounded-full text-xs font-bold text-[var(--ink)]">
            {!isSubmitted ? (
              runMode === "timed" ? (
                <span
                  role="status"
                  className={clsx(
                    "inline-flex items-center gap-1 px-2 py-0.5 rounded-full tabular-nums",
                    isFiveMinWarning
                      ? "bg-[var(--cta)] text-[var(--ctat)] animate-pulse"
                      : isTenMinWarning
                        ? "glass-state-notice"
                        : "text-[var(--ink)]",
                  )}
                >
                  {isFiveMinWarning || isTenMinWarning ? (
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  ) : (
                    <Clock className="w-3.5 h-3.5 shrink-0 text-[var(--mut)]" />
                  )}
                  <span>{formatClock(timeLeftSeconds)}</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[var(--mut)] tabular-nums">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>{formatClock(elapsedSeconds)}</span>
                </span>
              )
            ) : (
              <span className="truncate text-[var(--ink)] tabular-nums">
                {scoreReport?.bandOrScore || "Selesai"}
              </span>
            )}
            <span className="opacity-45">·</span>
            <span className="text-[var(--mut)] tabular-nums">
              {answeredCount}/{expectedTotalQuestions}
            </span>
          </div>
        }
        rightSlot={
          !isSubmitted ? (
            <button
              type="button"
              onClick={requestSubmit}
              className="studio-topbar__cta px-3.5 min-h-[38px] rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1 tactile-btn"
            >
              <Send className="w-3 h-3" />
              <span>Kumpul</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleRestart}
              className="px-3 min-h-[38px] rounded-full apple-sub-box text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 tactile-btn"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Ulangi</span>
            </button>
          )
        }
      />

      {/* Timer Warning Strip (10m / 5m) */}
      {(isFiveMinWarning || isTenMinWarning) && (
        <div
          role="alert"
          className={clsx(
            "px-3.5 py-2 rounded-2xl text-xs font-bold flex items-center gap-2 tabular-nums",
            isFiveMinWarning
              ? "glass-state-wrong text-[var(--ink)]"
              : "glass-state-notice",
          )}
        >
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>
            {isFiveMinWarning
              ? `Peringatan 5 Menit Terakhir: Sisa waktu ${formatClock(timeLeftSeconds)}. Segera periksa jawaban kosong.`
              : `Peringatan 10 Menit Terakhir: Sisa waktu ${formatClock(timeLeftSeconds)}.`}
          </span>
        </div>
      )}

      {/* Control Bar: Pack Switcher + Mode Toggle + CD-IELTS Inspera Font & Contrast Toolbar */}
      <div className="p-3 rounded-2xl apple-card space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Pack Switcher */}
          {availablePacks.length > 1 && (
            <div className="apple-segmented-track" role="tablist" aria-label="Pilih paket simulasi">
              {availablePacks.map((pack, pIdx) => (
                <button
                  key={pack.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedPackIdx === pIdx}
                  onClick={() => setSelectedPackIdx(pIdx)}
                  className={clsx(
                    "apple-segmented-btn",
                    selectedPackIdx === pIdx && "apple-segmented-btn-active",
                  )}
                >
                  Paket {pIdx + 1}
                </button>
              ))}
            </div>
          )}

          {/* Timed CBT vs Practice + Instant Check */}
          <div className="apple-segmented-track" role="group" aria-label="Mode simulasi ujian">
            <button
              type="button"
              disabled={isSubmitted || module1Locked}
              onClick={() => setRunMode("timed")}
              className={clsx(
                "apple-segmented-btn",
                runMode === "timed" && "apple-segmented-btn-active",
                (isSubmitted || module1Locked) && "opacity-55 cursor-not-allowed",
              )}
            >
              Simulasi CBT
            </button>
            <button
              type="button"
              disabled={isSubmitted || module1Locked}
              onClick={() => setRunMode("practice")}
              className={clsx(
                "apple-segmented-btn",
                runMode === "practice" && "apple-segmented-btn-active",
                (isSubmitted || module1Locked) && "opacity-55 cursor-not-allowed",
              )}
            >
              Latihan + Cek
            </button>
          </div>
        </div>

        {/* CD-IELTS Inspera Accessibility Bar: Font Size + 4 Contrast Themes */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[var(--line)]">
          <div className="apple-segmented-track" role="group" aria-label="Ukuran teks ujian">
            {fontSizeOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={quizFontSize === opt.id}
                onClick={() => setQuizFontSize(opt.id)}
                className={clsx(
                  "apple-segmented-btn !px-2.5",
                  quizFontSize === opt.id && "apple-segmented-btn-active",
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div
            className="apple-segmented-track"
            role="group"
            aria-label="Kontras layar ujian"
            title="Tema Kontras Tinggi CBT"
          >
            <span className="px-1.5 text-[var(--text-tertiary)] inline-flex items-center">
              <Contrast className="w-3.5 h-3.5" />
            </span>
            {CONTRAST_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                title={opt.label}
                aria-pressed={contrastTheme === opt.id}
                onClick={() => setContrastTheme(opt.id)}
                className={clsx(
                  "apple-segmented-btn !px-2.5",
                  contrastTheme === opt.id && "apple-segmented-btn-active",
                )}
              >
                {opt.shortLabel}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Post-Submit Mode Switcher (Mini-TRF Score Report vs Review + Locate & Explain) */}
      {isSubmitted && scoreReport && (
        <div className="p-3 rounded-2xl apple-card border border-[var(--accent)]/35 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <div className="apple-segmented-track" role="tablist" aria-label="Tampilan pasca-ujian">
              <button
                type="button"
                role="tab"
                aria-selected={postSubmitView === "report"}
                onClick={() => setPostSubmitView("report")}
                className={clsx(
                  "apple-segmented-btn inline-flex items-center gap-1",
                  postSubmitView === "report" && "apple-segmented-btn-active",
                )}
              >
                <Award className="w-3.5 h-3.5" />
                <span>Mini-TRF</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={postSubmitView === "review"}
                onClick={() => setPostSubmitView("review")}
                className={clsx(
                  "apple-segmented-btn inline-flex items-center gap-1",
                  postSubmitView === "review" && "apple-segmented-btn-active",
                )}
              >
                <SearchCheck className="w-3.5 h-3.5" />
                <span>Tinjau &amp; Bukti</span>
              </button>
            </div>

            {activeTypeFilter && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full glass-state-notice text-[11px] font-bold">
                <Filter className="w-3 h-3" />
                <span>
                  {activeTypeFilter} ({filteredMatches.length})
                </span>
                <button
                  type="button"
                  onClick={() => setActiveTypeFilter(null)}
                  aria-label="Hapus filter tipe soal"
                  className="cursor-pointer hover:opacity-75"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 text-xs font-bold tabular-nums">
            <span className="px-2.5 py-1 rounded-full bg-[var(--accent)] text-[var(--accent-ink)]">
              {scoreReport.bandOrScore}
            </span>
            <span className="px-2 py-1 rounded-full apple-sub-box text-[var(--text-primary)]">
              CEFR {scoreReport.cefr}
            </span>
          </div>
        </div>
      )}

      {/* Post-Submit Mini-TRF Full View */}
      {isSubmitted && scoreReport && postSubmitView === "report" ? (
        <div className="space-y-3 pb-8">
          <ScoreReportCard
            report={scoreReport}
            activeTypeFilter={activeTypeFilter}
            onPracticeWeakestType={handlePracticeWeakestType}
            onClearTypeFilter={() => setActiveTypeFilter(null)}
            onRestart={handleRestart}
            onBack={onBack}
          />
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setPostSubmitView("review")}
              className="min-h-[44px] px-5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-90 tactile-btn"
            >
              <SearchCheck className="w-4 h-4" />
              <span>Buka Pembahasan &amp; Temukan Bukti di Teks</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Single Section Switcher Bar (IELTS multi-passage, TOEFL 2026 adaptive, TOEFL ITP - zero duplicates) */}
          <div className="p-2.5 rounded-2xl apple-card space-y-2">
            <div className="chips-scroll" role="tablist" aria-label="Bagian simulasi ujian">
              {activeSections.map((sec, sIdx) => {
                const isLockedM1 =
                  !isSubmitted && runMode === "timed" && module1Locked && sIdx === 0;
                const secAnswered = sec.questions.filter((q) =>
                  isQuestionAnswered(q, userAnswers[q.id]),
                ).length;
                const shortLabel =
                  sec.moduleStage === "m1"
                    ? "Module 1 (Routing)"
                    : sec.moduleStage === "m2-upper"
                      ? "Module 2 (Upper)"
                      : sec.moduleStage === "m2-lower"
                        ? "Module 2 (Lower)"
                        : sec.sectionName.split(":")[0]?.trim() || `Bagian ${sIdx + 1}`;

                return (
                  <button
                    key={sec.id}
                    type="button"
                    role="tab"
                    aria-selected={sIdx === safeSectionIdx}
                    disabled={isLockedM1}
                    onClick={() => handleSectionSelect(sIdx)}
                    className={clsx(
                      "chip-pill",
                      sIdx === safeSectionIdx && "on",
                      isLockedM1 && "opacity-50 cursor-not-allowed",
                    )}
                    style={{ minHeight: 38, padding: "0 13px", fontSize: 12 }}
                  >
                    {isLockedM1 && <Lock className="w-3 h-3" />}
                    <span>{shortLabel}</span>
                    <span className="text-[10.5px] opacity-80 tabular-nums">
                      ({secAnswered}/{sec.questions.length})
                    </span>
                  </button>
                );
              })}

              {hasAdaptiveModules && !adaptiveDecision && (
                <>
                  <span
                    className="chip-pill opacity-60"
                    style={{ minHeight: 38, padding: "0 12px", fontSize: 11.5 }}
                  >
                    <Lock className="w-3 h-3" />
                    <span>Module 2 (Adaptif)</span>
                  </span>
                  <span
                    className="chip-pill opacity-60"
                    style={{ minHeight: 38, padding: "0 12px", fontSize: 11.5 }}
                  >
                    <Lock className="w-3 h-3" />
                    <span>Build a Sentence</span>
                  </span>
                </>
              )}
            </div>

            {adaptiveDecision && (
              <div
                className={clsx(
                  "px-3 py-1.5 rounded-xl text-[11.5px] font-bold border inline-flex items-center gap-1.5",
                  adaptiveDecision.tier === "upper"
                    ? "glass-state-ok"
                    : "glass-state-notice",
                )}
              >
                {adaptiveDecision.tier === "upper"
                  ? `Module 1: ${adaptiveDecision.accuracyPct}% -> Rute Upper (Band 4.5-6.0)`
                  : `Module 1: ${adaptiveDecision.accuracyPct}% -> Rute Lower (Maks Band 4.0)`}
              </div>
            )}
          </div>

          {/* Active Weakest-Type Filter Jump Strip */}
          {isSubmitted && activeTypeFilter && filteredMatches.length > 0 && (
            <div className="px-3.5 py-2.5 rounded-2xl glass-state-notice flex flex-wrap items-center gap-1.5 text-xs">
              <span className="font-bold text-[var(--text-primary)] mr-1">
                Lompat ke {activeTypeFilter}:
              </span>
              {filteredMatches.map((m) => (
                <button
                  key={m.qId}
                  type="button"
                  onClick={() => {
                    setActiveSectionIdx(m.sIdx);
                    setCurrentQuestionIndex(m.qIdx);
                    setMobileTab("questions");
                  }}
                  className={clsx(
                    "min-h-[36px] px-3 rounded-xl text-xs font-bold tabular-nums cursor-pointer transition",
                    m.sIdx === safeSectionIdx && m.qIdx === safeQuestionIdx
                      ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                      : "apple-card text-[var(--text-primary)]",
                  )}
                >
                  No. {m.qNum}
                </button>
              ))}
            </div>
          )}

          {/* Mobile 2-Way Passage / Questions Switcher (< lg only, when passage exists) */}
          {passage && (
            <div
              className="lg:hidden sf seg"
              role="tablist"
              aria-label="Pilih wacana atau soal"
              style={
                {
                  "--s": mobileTab === "passage" ? 0 : 1,
                  "--n": 2,
                  margin: "4px 0",
                } as React.CSSProperties
              }
            >
              <span className="th" aria-hidden="true" />
              <button
                type="button"
                role="tab"
                aria-selected={mobileTab === "passage"}
                className={mobileTab === "passage" ? "on" : undefined}
                onClick={() => setMobileTab("passage")}
              >
                <span className="inline-flex items-center justify-center gap-1.5">
                  <FileText className="w-3.5 h-3.5" />
                  <span>Teks Bacaan</span>
                </span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mobileTab === "questions"}
                className={mobileTab === "questions" ? "on" : undefined}
                onClick={() => setMobileTab("questions")}
              >
                <span className="inline-flex items-center justify-center gap-1.5">
                  <ListOrdered className="w-3.5 h-3.5" />
                  <span>Soal No. {currentQuestion?.questionNumber ?? safeQuestionIdx + 1}</span>
                </span>
              </button>
            </div>
          )}

          {/* Main Workspace: Split Pane on iPad Landscape/Desktop, Full-Width Single Pane on iPhone */}
          <div
            className={clsx(
              textScaleClass,
              passage
                ? "grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
                : "max-w-4xl w-full mx-auto",
            )}
          >
            {/* Left Pane: Academic Reading Passage */}
            {passage && (
              <section
                aria-label="Teks Bacaan Ujian"
                className={clsx(
                  "lg:col-span-7 pb-[calc(96px+env(safe-area-inset-bottom,0px))] lg:pb-0",
                  mobileTab === "questions" ? "hidden lg:block" : "block",
                )}
              >
                <div
                  ref={passagePaneRef}
                  className="rounded-3xl apple-card lg:max-h-[calc(100dvh-210px)] lg:overflow-y-auto overflow-hidden flex flex-col"
                >
                  <InteractivePassageReader
                    passageKey={`${currentExam.id}:${currentSection.id}`}
                    title={passage.title}
                    wordCount={livePassageWordCount}
                    text={passage.text}
                    preferredDialect={preferredDialect}
                    compactMobile
                    examMode={runMode === "timed" && !isSubmitted}
                    focusedEvidenceQuote={focusedEvidenceQuote}
                    focusedEvidenceNonce={focusedEvidenceNonce}
                  />
                </div>
              </section>
            )}

            {/* Right Pane (or Centered Full-Width Pane): Question Navigator + Interactive Item */}
            <section
              aria-label="Navigasi dan Soal Ujian"
              className={clsx(
                "space-y-3 pb-[calc(112px+env(safe-area-inset-bottom,0px))] lg:pb-4",
                passage ? "lg:col-span-5" : "w-full",
                passage && mobileTab === "passage" ? "hidden lg:block" : "block",
              )}
            >
              {/* Question Number Strip (44x44px iOS touch targets) + Flag */}
              <div className="p-3 rounded-3xl apple-card flex items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {sectionQuestions.map((q, idx) => {
                    const isAnswered = isQuestionAnswered(q, userAnswers[q.id]);
                    const isFlagged = Boolean(flaggedIds[q.id]);
                    const isCurrent = idx === safeQuestionIdx;
                    const isRevealed = isSubmitted || Boolean(checkedQuestionIds[q.id]);
                    const isRight =
                      isRevealed && gradeMockQuestion(q, userAnswers[q.id]).isCorrect;
                    const matchesFilter =
                      !activeTypeFilter ||
                      (q.questionTypeLabel || q.skillTested || "Umum") === activeTypeFilter;

                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => {
                          setCurrentQuestionIndex(idx);
                          setMobileTab("questions");
                        }}
                        aria-label={`Soal nomor ${q.questionNumber}${isFlagged ? ", ditandai ragu-ragu" : ""}`}
                        aria-current={isCurrent ? "step" : undefined}
                        className={clsx(
                          "w-11 h-11 rounded-xl text-xs font-bold tabular-nums transition-all flex items-center justify-center relative cursor-pointer tactile-btn",
                          !matchesFilter && "opacity-35",
                          isCurrent
                            ? "bg-[var(--accent)] text-[var(--accent-ink)] ring-2 ring-[var(--accent)]/40 shadow-xs"
                            : isRevealed
                              ? isRight
                                ? "glass-state-ok font-bold"
                                : "glass-state-wrong opacity-85"
                              : isFlagged
                                ? "glass-state-notice font-bold"
                                : isAnswered
                                  ? "bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--accent)]/35"
                                  : "apple-sub-box text-[var(--text-secondary)]",
                        )}
                      >
                        {q.questionNumber}
                        {!isSubmitted && isFlagged && !isCurrent && (
                          <span
                            aria-hidden="true"
                            className="w-2 h-2 rounded-full bg-[var(--ink)] absolute top-1 right-1"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {!isSubmitted && currentQuestion && (
                  <button
                    type="button"
                    onClick={() => toggleFlag(currentQuestion.id)}
                    aria-pressed={Boolean(flaggedIds[currentQuestion.id])}
                    className={clsx(
                      "min-h-[44px] px-3 rounded-xl text-xs font-bold inline-flex items-center gap-1 transition cursor-pointer shrink-0 tactile-btn",
                      flaggedIds[currentQuestion.id]
                        ? "glass-state-notice font-bold"
                        : "apple-sub-box text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                    )}
                  >
                    <Flag className="w-3.5 h-3.5" />
                    <span>Ragu</span>
                  </button>
                )}
              </div>

              {/* Active Question Card */}
              {currentQuestion && (
                <div className="rounded-3xl apple-card overflow-hidden flex flex-col lg:max-h-[calc(100dvh-290px)]">
                  <div
                    ref={questionBodyRef}
                    className="flex-1 min-h-0 lg:overflow-y-auto p-5 sm:p-6 pb-8 space-y-5"
                  >
                    {currentSection?.instructions && (
                      <div className="px-3.5 py-2.5 rounded-2xl apple-sub-box text-xs text-[var(--text-secondary)] leading-relaxed">
                        <strong className="text-[var(--text-primary)]">
                          {currentSection.sectionName}:
                        </strong>{" "}
                        {currentSection.instructions}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs px-3 py-1 rounded-full apple-sub-box text-[var(--text-primary)] font-bold tabular-nums">
                        Soal {currentQuestion.questionNumber} ({safeQuestionIdx + 1}/{sectionQuestions.length})
                      </span>
                      <span className="text-xs font-semibold text-[var(--text-tertiary)]">
                        {currentQuestion.questionTypeLabel || currentQuestion.skillTested}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] leading-snug m-0">
                      {currentQuestion.prompt}
                    </h3>

                    {/* Deterministic Interactive Item Engine (8 official item formats) */}
                    <InteractiveExamItem
                      question={currentQuestion}
                      value={userAnswers[currentQuestion.id] || ""}
                      showResult={isQuestionRevealed}
                      disableSpellcheck={runMode === "timed"}
                      onChange={(nextVal) => handleAnswerChange(currentQuestion.id, nextVal)}
                    />

                    {/* Practice Mode Instant Check */}
                    {runMode === "practice" && !isSubmitted && !isQuestionRevealed && (
                      <div className="pt-1">
                        <button
                          type="button"
                          disabled={!isQuestionAnswered(currentQuestion, userAnswers[currentQuestion.id])}
                          onClick={() =>
                            setCheckedQuestionIds((prev) => ({
                              ...prev,
                              [currentQuestion.id]: true,
                            }))
                          }
                          className="min-h-[44px] px-4 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed tactile-btn"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Periksa Jawaban Ini</span>
                        </button>
                      </div>
                    )}

                    {/* Explanation & 1-Click Locate & Explain */}
                    {isQuestionRevealed && (
                      <div className="p-4 rounded-2xl apple-sub-box border border-[var(--line)] text-xs space-y-2.5 animate-in fade-in duration-150">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[var(--text-primary)] uppercase tracking-wider font-bold">
                            Pembahasan Kunci Jawaban
                          </span>
                          {passage && currentQuestion.evidenceQuote && (
                            <button
                              type="button"
                              onClick={() => handleLocateEvidence(currentQuestion.evidenceQuote)}
                              className="min-h-[38px] px-3 rounded-full glass-state-ok text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-85 transition tactile-btn"
                            >
                              <SearchCheck className="w-3.5 h-3.5" />
                              <span>Temukan Bukti di Teks</span>
                            </button>
                          )}
                        </div>
                        <p className="text-[var(--text-secondary)] leading-relaxed m-0">
                          {currentQuestion.explanation}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Desktop/iPad Split-View Pinned Card Footer */}
                  <div className="hidden lg:flex shrink-0 px-5 py-3.5 border-t border-[var(--line)] items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={handlePrevNav}
                      disabled={prevDisabled}
                      className="min-h-[44px] px-4 rounded-full apple-sub-box text-xs font-semibold text-[var(--text-primary)] disabled:opacity-35 inline-flex items-center gap-1 tactile-btn cursor-pointer disabled:cursor-not-allowed"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Sebelumnya</span>
                    </button>

                    {safeQuestionIdx < sectionQuestions.length - 1 ? (
                      <button
                        type="button"
                        onClick={() =>
                          setCurrentQuestionIndex((prev) =>
                            Math.min(sectionQuestions.length - 1, prev + 1),
                          )
                        }
                        className="min-h-[44px] px-4 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 text-xs font-bold inline-flex items-center gap-1 shadow-xs tactile-btn cursor-pointer"
                      >
                        <span>Selanjutnya</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    ) : !isOnFinalSection ? (
                      <button
                        type="button"
                        onClick={handleNextSectionClick}
                        className="min-h-[44px] px-4 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 text-xs font-bold inline-flex items-center gap-1 shadow-xs tactile-btn cursor-pointer"
                      >
                        <span>
                          {hasAdaptiveModules &&
                          currentSection?.moduleStage === "m1" &&
                          !adaptiveDecision
                            ? "Lanjut Module 2 Adaptif"
                            : "Bagian Berikutnya"}
                        </span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    ) : !isSubmitted ? (
                      <button
                        type="button"
                        onClick={requestSubmit}
                        className="min-h-[44px] px-4 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 text-xs font-bold inline-flex items-center gap-1.5 shadow-xs tactile-btn cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Kumpulkan Ujian</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPostSubmitView("report")}
                        className="min-h-[44px] px-4 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer tactile-btn"
                      >
                        <Award className="w-3.5 h-3.5" />
                        <span>Laporan Skor</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </section>
          </div>

          {/* Mobile/Narrow iPad Fixed Bottom Navigation Dock (never overlaps options due to >=112px+safe-area bottom padding) */}
          {currentQuestion && !(passage && mobileTab === "passage") && (
            <div
              className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t border-[var(--line)] bg-[var(--stage)]/95 backdrop-blur-md px-4 pt-3 pb-[max(calc(env(safe-area-inset-bottom,0px)+12px),16px)] flex items-center justify-between gap-2.5"
              role="navigation"
              aria-label="Navigasi soal simulasi"
            >
              <button
                type="button"
                onClick={handlePrevNav}
                disabled={prevDisabled}
                className="min-h-[46px] px-4 rounded-2xl apple-sub-box text-xs font-semibold text-[var(--text-primary)] disabled:opacity-35 inline-flex items-center justify-center gap-1 tactile-btn shrink-0"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Sebelumnya</span>
              </button>

              {safeQuestionIdx < sectionQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentQuestionIndex((prev) =>
                      Math.min(sectionQuestions.length - 1, prev + 1),
                    )
                  }
                  className="flex-1 min-h-[46px] px-4 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center justify-center gap-1 shadow-xs tactile-btn"
                >
                  <span>Selanjutnya</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : !isOnFinalSection ? (
                <button
                  type="button"
                  onClick={handleNextSectionClick}
                  className="flex-1 min-h-[46px] px-4 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center justify-center gap-1 shadow-xs tactile-btn"
                >
                  <span className="truncate">
                    {hasAdaptiveModules &&
                    currentSection?.moduleStage === "m1" &&
                    !adaptiveDecision
                      ? "Lanjut Module 2 Adaptif"
                      : "Bagian Berikutnya"}
                  </span>
                  <ChevronRight className="w-4 h-4 shrink-0" />
                </button>
              ) : !isSubmitted ? (
                <button
                  type="button"
                  onClick={requestSubmit}
                  className="flex-1 min-h-[46px] px-4 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-xs tactile-btn"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Kumpulkan Ujian</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setPostSubmitView("report")}
                  className="flex-1 min-h-[46px] px-4 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center justify-center gap-1.5 tactile-btn"
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>Laporan Skor</span>
                </button>
              )}
            </div>
          )}
        </>
      )}

      {/* Section Transition & TOEFL 2026 Adaptive Routing Confirmation Sheet */}
      <ConfirmSheetModal
        isOpen={Boolean(pendingSectionTransition) && !isSubmitted}
        title={
          pendingSectionTransition?.isAdaptiveRouting
            ? "Lanjut ke Module 2 Adaptif?"
            : "Pindah ke Bagian Berikutnya?"
        }
        message={
          pendingSectionTransition?.isAdaptiveRouting
            ? `Jawaban Module 1 akan langsung dievaluasi untuk menentukan cabang Module 2 Upper (>= 60%) atau Lower (< 60%).${
                runMode === "timed"
                  ? " Pada Simulasi CBT, Module 1 akan terkunci setelah berpindah."
                  : ""
              }${
                pendingSectionTransition.unansweredInCurrent > 0
                  ? ` Saat ini masih ada ${pendingSectionTransition.unansweredInCurrent} soal kosong di Module 1.`
                  : ""
              }`
            : `Masih ada ${pendingSectionTransition?.unansweredInCurrent ?? 0} soal kosong di bagian ini. Kamu masih dapat kembali meninjaunya sebelum mengumpulkan ujian.`
        }
        confirmLabel="Lanjut Sekarang"
        cancelLabel="Periksa Kembali"
        onCancel={() => setPendingSectionTransition(null)}
        onConfirm={() => {
          if (!pendingSectionTransition) return;
          if (pendingSectionTransition.isAdaptiveRouting) {
            executeAdaptiveRoute();
          } else {
            setActiveSectionIdx(pendingSectionTransition.targetIdx);
            setCurrentQuestionIndex(0);
            setMobileTab("questions");
            setPendingSectionTransition(null);
          }
        }}
      />

      {/* Confirm Final Submission Sheet */}
      <ConfirmSheetModal
        isOpen={confirmSubmitOpen && !isSubmitted}
        title="Kumpulkan Lembar Simulasi?"
        message={
          unansweredCount > 0
            ? `Kamu telah menjawab ${answeredCount} dari ${expectedTotalQuestions} soal (masih ada ${unansweredCount} soal kosong). Soal yang kosong dihitung salah dan dicatat otomatis ke Mistake Review.`
            : `Semua ${expectedTotalQuestions} soal sudah dijawab. Siap melihat laporan Mini-TRF dan pembahasan?`
        }
        confirmLabel="Ya, Kumpulkan"
        cancelLabel="Lanjut Mengerjakan"
        onCancel={() => setConfirmSubmitOpen(false)}
        onConfirm={() => {
          setConfirmSubmitOpen(false);
          void handleSubmit();
        }}
      />
    </div>
  );
}
