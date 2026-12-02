import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Eye,
  Lightbulb,
  RotateCcw,
  Trophy,
  X,
} from "lucide-react";
import {
  UPWORD_CURRICULUM,
  type ErrorCorrectionTask,
  type LearningTopic,
} from "@/data/upword-curriculum";
import { normalizeActiveCompletedTopics, resolveModuleId } from "@/data/curriculumMeta";
import { progressRepository } from "@/services/storage";
import { completeDailyMissionByAction } from "@/lib/dailyMissions";
import { inferErrorTagFromCategory, recordMistakes } from "@/lib/mistakeBankService";
import {
  buildProductionHint,
  checkProductionAnswer,
  normalizeEnglishAnswer,
} from "@/lib/productionDrill";
import { shuffleQuestionOptionsWithSeed } from "@/lib/optionShuffle";
import { triggerSelectionHaptic, triggerSuccessHaptic } from "@/lib/haptics";
import { SheetPortal } from "@/components/SheetPortal";
import { StudioTopBar } from "@/components/ui/StudioTopBar";
import { FormulaDisplay, RichMarkdown, renderInlineMarkdown } from "@/components/ui/RichMarkdown";
import { useAppStore } from "@/stores/useAppStore";
import type { AttemptRecord } from "@/types";
import { clsx } from "clsx";

interface ModulesViewProps {
  initialTopicId?: string;
  onBack?: () => void;
  onTopicChange?: (topicId: string) => void;
  onRecordAttempt?: (attempt: Omit<AttemptRecord, "id" | "created_at">) => void;
}

type ModuleViewTab = "quick" | "logic" | "practice";
type ErrorCorrectionResult = "correct" | "wrong" | "revealed";

interface StoredFreeProduction {
  text: string;
  checks: [boolean, boolean, boolean];
}

const STAGE_PALETTE = ["c-rose", "c-dune", "c-mauve", "c-graphite", "c-crimson"] as const;
const REV_ACK_STORAGE_KEY = "upword_curriculum_rev_ack_v1";

function readRevisionAckMap(): Record<string, number> {
  if (typeof window === "undefined" || !window.localStorage) return {};
  try {
    const raw = window.localStorage.getItem(REV_ACK_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return {};
    const out: Record<string, number> = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof v === "number" && Number.isFinite(v)) out[k] = v;
    }
    return out;
  } catch {
    return {};
  }
}

function writeRevisionAck(topicId: string, revision: number): Record<string, number> {
  const next = { ...readRevisionAckMap(), [topicId]: revision };
  if (typeof window !== "undefined" && window.localStorage) {
    try {
      window.localStorage.setItem(REV_ACK_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  }
  return next;
}

function getFreeProdStorageKey(topicId: string): string {
  return `upword_free_prod_${topicId}`;
}

function loadFreeProduction(topicId: string): StoredFreeProduction {
  if (typeof window === "undefined" || !window.localStorage) {
    return { text: "", checks: [false, false, false] };
  }
  try {
    const raw = window.localStorage.getItem(getFreeProdStorageKey(topicId));
    if (!raw) return { text: "", checks: [false, false, false] };
    const parsed = JSON.parse(raw) as unknown;
    if (typeof parsed === "string") {
      return { text: parsed, checks: [false, false, false] };
    }
    if (parsed && typeof parsed === "object") {
      const obj = parsed as { text?: unknown; checks?: unknown };
      const text = typeof obj.text === "string" ? obj.text : "";
      const rawChecks = Array.isArray(obj.checks) ? obj.checks : [];
      return {
        text,
        checks: [Boolean(rawChecks[0]), Boolean(rawChecks[1]), Boolean(rawChecks[2])],
      };
    }
  } catch {
    try {
      const raw = window.localStorage.getItem(getFreeProdStorageKey(topicId));
      if (raw) return { text: raw, checks: [false, false, false] };
    } catch {
      // ignore storage read errors
    }
  }
  return { text: "", checks: [false, false, false] };
}

function saveFreeProduction(topicId: string, data: StoredFreeProduction): void {
  if (typeof window === "undefined" || !window.localStorage) return;
  try {
    window.localStorage.setItem(getFreeProdStorageKey(topicId), JSON.stringify(data));
  } catch {
    // ignore storage quota errors
  }
}

function matchesErrorCorrectionAnswer(userInput: string, task: ErrorCorrectionTask): boolean {
  const trimmed = userInput.trim();
  if (!trimmed) return false;
  const accepted = task.acceptedFixes ?? [task.correctedSentence];
  const candidates: string[] = [
    ...accepted,
    task.correctedSentence,
    ...(task.acceptedVariations ?? []),
  ];
  const normUser = normalizeEnglishAnswer(trimmed);
  return candidates.some((cand) => {
    const cleanCand = cand.replace(/\*/g, "").trim();
    if (!cleanCand) return false;
    return (
      checkProductionAnswer(trimmed, cleanCand) ||
      (normUser.length > 0 && normUser === normalizeEnglishAnswer(cleanCand))
    );
  });
}

export function ModulesView({
  initialTopicId,
  onBack,
  onTopicChange,
  onRecordAttempt,
}: ModulesViewProps) {
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    resolveModuleId(initialTopicId),
  );
  const [completedTopicIds, setCompletedTopicIds] = useState<string[]>([]);
  const [isModuleSelectorOpen, setIsModuleSelectorOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<ModuleViewTab>("quick");
  const [conceptStepIdx, setConceptStepIdx] = useState(0);
  const [viewAllSteps, setViewAllSteps] = useState(false);
  const [showGoldenRules, setShowGoldenRules] = useState(false);
  const [showTranslations, setShowTranslations] = useState(true);
  const [showAdvancedTerms, setShowAdvancedTerms] = useState(false);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [submittedQuiz, setSubmittedQuiz] = useState<Record<string, boolean>>({});
  const [ecInputs, setEcInputs] = useState<Record<string, string>>({});
  const [ecResults, setEcResults] = useState<Record<string, ErrorCorrectionResult>>({});
  const [ecHintShown, setEcHintShown] = useState<Record<string, boolean>>({});
  const [freeProdText, setFreeProdText] = useState("");
  const [freeProdChecks, setFreeProdChecks] = useState<[boolean, boolean, boolean]>([
    false,
    false,
    false,
  ]);
  const [attemptSeed, setAttemptSeed] = useState<number>(() => Date.now());
  const [revAckMap, setRevAckMap] = useState<Record<string, number>>(() => readRevisionAckMap());

  const filterActiveCompletedIds = useCallback(
    (ids: string[] | undefined) => normalizeActiveCompletedTopics(ids),
    [],
  );

  const setLastViewedTopicId = useAppStore((s) => s.setLastViewedTopicId);

  useEffect(() => {
    progressRepository.getProgress().then((p) => {
      setCompletedTopicIds(filterActiveCompletedIds(p.completedTopics));
    });
  }, [filterActiveCompletedIds]);

  useEffect(() => {
    const resolved = resolveModuleId(initialTopicId);
    if (initialTopicId && UPWORD_CURRICULUM.some((t) => t.id === resolved)) {
      setSelectedTopicId(resolved);
    }
  }, [initialTopicId]);

  useEffect(() => {
    setActiveTab("quick");
    setConceptStepIdx(0);
    setShowGoldenRules(false);
    setShowAdvancedTerms(false);
    setUserAnswers({});
    setSubmittedQuiz({});
    setEcInputs({});
    setEcResults({});
    setEcHintShown({});
    setAttemptSeed((s) => s + 1);
  }, [selectedTopicId]);

  const handleSelectTopic = (topicId: string) => {
    setSelectedTopicId(topicId);
    setLastViewedTopicId(topicId);
    progressRepository.updateLastViewedTopic(topicId);
    if (onTopicChange) onTopicChange(topicId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentTopicIndex = useMemo(() => {
    const idx = UPWORD_CURRICULUM.findIndex((t) => t.id === selectedTopicId);
    return idx >= 0 ? idx : 0;
  }, [selectedTopicId]);

  const currentTopic: LearningTopic =
    UPWORD_CURRICULUM[currentTopicIndex] || UPWORD_CURRICULUM[0];
  const prevTopic = currentTopicIndex > 0 ? UPWORD_CURRICULUM[currentTopicIndex - 1] : null;
  const nextTopic =
    currentTopicIndex < UPWORD_CURRICULUM.length - 1
      ? UPWORD_CURRICULUM[currentTopicIndex + 1]
      : null;

  const moduleQuestions = useMemo(
    () =>
      (currentTopic.questions ?? []).map((q) =>
        shuffleQuestionOptionsWithSeed(q, attemptSeed),
      ),
    [currentTopic, attemptSeed],
  );

  const ecTasks = useMemo(
    () => currentTopic.errorCorrectionTasks ?? [],
    [currentTopic],
  );

  useEffect(() => {
    const saved = loadFreeProduction(currentTopic.id);
    setFreeProdText(saved.text);
    setFreeProdChecks(saved.checks);
  }, [currentTopic.id]);

  const isCurrentCompleted = completedTopicIds.includes(currentTopic.id);
  const heroTone =
    STAGE_PALETTE[Math.max(0, (currentTopic.stageNumber || 1) - 1) % STAGE_PALETTE.length];

  const toggleTopicCompleted = async () => {
    void triggerSelectionHaptic();
    if (isCurrentCompleted) {
      const updated = await progressRepository.unmarkTopicComplete(currentTopic.id);
      setCompletedTopicIds(filterActiveCompletedIds(updated.completedTopics));
    } else {
      const updated = await progressRepository.markTopicComplete(currentTopic.id);
      setCompletedTopicIds(filterActiveCompletedIds(updated.completedTopics));
      completeDailyMissionByAction("modules");
    }
  };

  const finalizePracticeIfComplete = async (
    nextAnswers: Record<string, string>,
    nextSubmitted: Record<string, boolean>,
    nextEcResults: Record<string, ErrorCorrectionResult>,
  ) => {
    const totalItems = moduleQuestions.length + ecTasks.length;
    if (totalItems === 0) return;

    const allMcqDone = moduleQuestions.every((q) => Boolean(nextSubmitted[q.id]));
    const allEcDone = ecTasks.every((t) => Boolean(nextEcResults[t.id]));
    if (!allMcqDone || !allEcDone) return;

    const mcqCorrect = moduleQuestions.filter(
      (q) => nextAnswers[q.id] === q.correctAnswer,
    ).length;
    const ecCorrect = ecTasks.filter((t) => nextEcResults[t.id] === "correct").length;
    const totalCorrect = mcqCorrect + ecCorrect;
    const combinedPct = Math.round((totalCorrect / totalItems) * 100);

    if (combinedPct >= 80 && !isCurrentCompleted) {
      const updated = await progressRepository.markTopicComplete(currentTopic.id);
      setCompletedTopicIds(filterActiveCompletedIds(updated.completedTopics));
      completeDailyMissionByAction("modules");
    }

    onRecordAttempt?.({
      attempt_type: "exercise",
      subject_category: `Modul ${currentTopic.moduleNumber}: ${currentTopic.title}`,
      score: combinedPct,
      total_questions: totalItems,
      correct_answers: totalCorrect,
      time_taken_seconds: Math.max(45, totalItems * 22),
    });
  };

  const handleAnswerSelect = async (qId: string, choice: string) => {
    if (submittedQuiz[qId]) return;
    const targetQ = moduleQuestions.find((q) => q.id === qId);
    const isRightNow = targetQ ? choice === targetQ.correctAnswer : false;

    if (isRightNow) void triggerSuccessHaptic();
    else void triggerSelectionHaptic();

    const newAnswers = { ...userAnswers, [qId]: choice };
    const newSubmitted = { ...submittedQuiz, [qId]: true };
    setUserAnswers(newAnswers);
    setSubmittedQuiz(newSubmitted);

    if (targetQ && !isRightNow) {
      recordMistakes([
        {
          id: targetQ.id,
          sourceType: "module",
          question: targetQ.question,
          options: targetQ.options,
          correctAnswer: targetQ.correctAnswer,
          userAnswer: choice,
          explanation: targetQ.explanation,
          ruleCategory: currentTopic.title,
          moduleId: currentTopic.id,
          errorTag:
            targetQ.errorTag ?? inferErrorTagFromCategory(currentTopic.title, currentTopic.id),
        },
      ]);
    }

    await finalizePracticeIfComplete(newAnswers, newSubmitted, ecResults);
  };

  const handleCheckErrorCorrection = async (task: ErrorCorrectionTask) => {
    if (ecResults[task.id]) return;
    const userAttempt = (ecInputs[task.id] ?? "").trim();
    if (!userAttempt) return;

    const isCorrect = matchesErrorCorrectionAnswer(userAttempt, task);
    if (isCorrect) void triggerSuccessHaptic();
    else void triggerSelectionHaptic();

    const outcome: ErrorCorrectionResult = isCorrect ? "correct" : "wrong";
    const nextEcResults: Record<string, ErrorCorrectionResult> = {
      ...ecResults,
      [task.id]: outcome,
    };
    setEcResults(nextEcResults);

    if (!isCorrect) {
      recordMistakes([
        {
          id: `${currentTopic.id}-ec-${task.id}`,
          sourceType: "module",
          question: `Perbaiki kalimat: ${task.flawedSentence}`,
          correctAnswer: task.correctedSentence,
          userAnswer: userAttempt,
          explanation: task.linguisticExplanation,
          ruleCategory: currentTopic.title,
          moduleId: currentTopic.id,
          errorTag:
            task.errorTag ?? inferErrorTagFromCategory(currentTopic.title, currentTopic.id),
        },
      ]);
    }

    await finalizePracticeIfComplete(userAnswers, submittedQuiz, nextEcResults);
  };

  const handleRevealErrorCorrection = async (task: ErrorCorrectionTask) => {
    if (ecResults[task.id]) return;
    void triggerSelectionHaptic();
    const userAttempt = (ecInputs[task.id] ?? "").trim() || "(Melihat kunci jawaban)";
    const nextEcResults: Record<string, ErrorCorrectionResult> = {
      ...ecResults,
      [task.id]: "revealed",
    };
    setEcResults(nextEcResults);

    recordMistakes([
      {
        id: `${currentTopic.id}-ec-${task.id}`,
        sourceType: "module",
        question: `Perbaiki kalimat: ${task.flawedSentence}`,
        correctAnswer: task.correctedSentence,
        userAnswer: userAttempt,
        explanation: task.linguisticExplanation,
        ruleCategory: currentTopic.title,
        moduleId: currentTopic.id,
        errorTag:
          task.errorTag ?? inferErrorTagFromCategory(currentTopic.title, currentTopic.id),
      },
    ]);

    await finalizePracticeIfComplete(userAnswers, submittedQuiz, nextEcResults);
  };

  const retryWrongItems = () => {
    void triggerSelectionHaptic();
    const keptAnswers: Record<string, string> = {};
    const keptSubmitted: Record<string, boolean> = {};
    moduleQuestions.forEach((q) => {
      if (submittedQuiz[q.id] && userAnswers[q.id] === q.correctAnswer) {
        keptAnswers[q.id] = userAnswers[q.id];
        keptSubmitted[q.id] = true;
      }
    });

    const keptEcInputs: Record<string, string> = {};
    const keptEcResults: Record<string, ErrorCorrectionResult> = {};
    const keptEcHints: Record<string, boolean> = {};
    ecTasks.forEach((t) => {
      if (ecResults[t.id] === "correct") {
        keptEcInputs[t.id] = ecInputs[t.id] ?? t.correctedSentence;
        keptEcResults[t.id] = "correct";
        if (ecHintShown[t.id]) keptEcHints[t.id] = true;
      }
    });

    setUserAnswers(keptAnswers);
    setSubmittedQuiz(keptSubmitted);
    setEcInputs(keptEcInputs);
    setEcResults(keptEcResults);
    setEcHintShown(keptEcHints);
    setAttemptSeed((s) => s + 1);
  };

  const resetQuiz = () => {
    void triggerSelectionHaptic();
    setUserAnswers({});
    setSubmittedQuiz({});
    setEcInputs({});
    setEcResults({});
    setEcHintShown({});
    setAttemptSeed((s) => s + 1);
  };

  const handleFreeProdTextChange = (nextText: string) => {
    setFreeProdText(nextText);
    saveFreeProduction(currentTopic.id, { text: nextText, checks: freeProdChecks });
  };

  const handleToggleFreeProdCheck = (idx: 0 | 1 | 2) => {
    void triggerSelectionHaptic();
    const nextChecks: [boolean, boolean, boolean] = [
      freeProdChecks[0],
      freeProdChecks[1],
      freeProdChecks[2],
    ];
    nextChecks[idx] = !nextChecks[idx];
    setFreeProdChecks(nextChecks);
    saveFreeProduction(currentTopic.id, { text: freeProdText, checks: nextChecks });
  };

  const stageGroups = useMemo(() => {
    const map = new Map<string, LearningTopic[]>();
    UPWORD_CURRICULUM.forEach((topic) => {
      const list = map.get(topic.stageName) || [];
      list.push(topic);
      map.set(topic.stageName, list);
    });
    return Array.from(map.entries()).map(([stageName, topics]) => ({ stageName, topics }));
  }, []);

  const practiceSummary = useMemo(() => {
    const total = moduleQuestions.length + ecTasks.length;
    if (total === 0) return null;
    const mcqAttempted = moduleQuestions.filter((q) => Boolean(submittedQuiz[q.id])).length;
    const ecAttempted = ecTasks.filter((t) => Boolean(ecResults[t.id])).length;
    const attempted = mcqAttempted + ecAttempted;
    const mcqCorrect = moduleQuestions.filter(
      (q) => submittedQuiz[q.id] && userAnswers[q.id] === q.correctAnswer,
    ).length;
    const ecCorrect = ecTasks.filter((t) => ecResults[t.id] === "correct").length;
    const correct = mcqCorrect + ecCorrect;
    const pct = Math.round((correct / total) * 100);
    return {
      correct,
      total,
      attempted,
      wrongCount: total - correct,
      pct,
      allAttempted: attempted === total,
    };
  }, [moduleQuestions, ecTasks, submittedQuiz, userAnswers, ecResults]);

  const sections = currentTopic.sections ?? [];
  const safeStepIdx = Math.min(conceptStepIdx, Math.max(0, sections.length - 1));
  const displayedSections = viewAllSteps ? sections : sections.slice(safeStepIdx, safeStepIdx + 1);
  const practiceCount = moduleQuestions.length + ecTasks.length;

  const tabItems: Array<{ id: ModuleViewTab; label: string }> = [
    { id: "quick", label: "Belajar" },
    { id: "logic", label: "Logika" },
    { id: "practice", label: `Kuis (${practiceCount})` },
  ];
  const activeTabIdx = Math.max(
    0,
    tabItems.findIndex((t) => t.id === activeTab),
  );

  const passedMasteryGate =
    (practiceSummary?.total ?? 0) === 0 ||
    isCurrentCompleted ||
    Boolean(practiceSummary?.allAttempted && practiceSummary.pct >= 80);

  return (
    <div className="module-reader-root" data-phase-tone={heroTone}>
      {/* Single Sticky Studio Top Bar */}
      <StudioTopBar
        onBack={() => onBack?.()}
        backLabel="Kembali ke daftar modul"
        centerSlot={
          <button
            type="button"
            onClick={() => setIsModuleSelectorOpen(true)}
            className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[36px] rounded-full bg-[var(--ctrl)] border border-[var(--line)] text-xs font-bold text-[var(--ink)] max-w-[210px] sm:max-w-xs"
            aria-label={`Pilih dari ${UPWORD_CURRICULUM.length} modul`}
          >
            <span className="truncate">
              Modul {String(currentTopic.moduleNumber).padStart(2, "0")} · {currentTopicIndex + 1}/
              {UPWORD_CURRICULUM.length}
            </span>
            <ChevronDown className="w-3.5 h-3.5 shrink-0 opacity-70" />
          </button>
        }
        rightSlot={
          <button
            type="button"
            onClick={() => void toggleTopicCompleted()}
            aria-label={isCurrentCompleted ? "Batalkan tanda selesai" : "Tandai modul selesai"}
            aria-pressed={isCurrentCompleted}
            className={clsx(
              "w-[38px] h-[38px] rounded-full flex items-center justify-center transition-all border shrink-0",
              isCurrentCompleted
                ? "gm-done-btn"
                : "bg-[var(--ctrl)] border-[var(--line)] text-[var(--mut)]",
            )}
          >
            <CheckCircle2 className="w-4 h-4" />
          </button>
        }
      />

      <div className="space-y-4">
        {/* Focused Module Hero Card (Signature Gradient Glass) */}
        <article className={clsx("sol", heroTone, "p-5 rounded-[24px] space-y-2.5")}>
          <div className="flex items-center justify-between gap-2">
            <span className="chip" style={{ fontSize: 11 }}>
              {currentTopic.levelBadge}
            </span>
            <span
              className="inline-flex items-center gap-1 text-[11.5px] font-semibold"
              style={{ color: "rgba(255, 255, 255, 0.84)" }}
            >
              <Clock className="w-3.5 h-3.5" /> ~{currentTopic.estimatedMinutes}m
            </span>
          </div>

          <div>
            <h1 className="text-xl font-bold leading-snug m-0 text-white">{currentTopic.title}</h1>
            <p className="mt-1 text-xs leading-relaxed line-clamp-2 m-0 text-white/85">
              {currentTopic.subtitle}
            </p>
            {currentTopic.usedInExams && currentTopic.usedInExams.length > 0 && (
              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-white/80 mr-0.5">
                  Dipakai di:
                </span>
                {currentTopic.usedInExams.map((examLabel) => (
                  <span
                    key={examLabel}
                    className="px-2.5 py-0.5 rounded-full border text-[10.5px] font-semibold text-white"
                    style={{
                      background: "var(--card-pill-bg, rgba(0, 0, 0, 0.25))",
                      borderColor: "var(--card-pill-border, rgba(255, 255, 255, 0.18))",
                    }}
                  >
                    {examLabel}
                  </span>
                ))}
              </div>
            )}
          </div>

          {currentTopic.goldenRules && currentTopic.goldenRules.length > 0 && (
            <div className="pt-1 space-y-2.5">
              <button
                type="button"
                onClick={() => setShowGoldenRules((v) => !v)}
                aria-expanded={showGoldenRules}
                className="px-3 min-h-[34px] rounded-full bg-black/25 border border-white/15 text-[11.5px] font-bold text-white inline-flex items-center gap-1.5"
              >
                <span>Aturan Emas ({currentTopic.goldenRules.length})</span>
                {showGoldenRules ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>

              {showGoldenRules && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 hero-ipa-scope">
                  {currentTopic.goldenRules.slice(0, 4).map((rule, rIdx) => (
                    <div
                      key={rIdx}
                      className="px-3 py-2.5 rounded-2xl bg-black/25 border border-white/15 text-xs leading-relaxed text-white"
                    >
                      {renderInlineMarkdown(rule)}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </article>

        {/* Non-destructive Content Revision Review Banner */}
        {isCurrentCompleted &&
          (currentTopic.contentRevision ?? 1) >= 2 &&
          (revAckMap[currentTopic.id] ?? 0) < (currentTopic.contentRevision ?? 1) && (
            <div
              role="status"
              className="p-3.5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              style={{
                background: "rgba(245, 158, 11, 0.12)",
                borderColor: "rgba(245, 158, 11, 0.35)",
              }}
            >
              <div className="flex items-start gap-2.5 text-xs text-[var(--ink)] leading-relaxed">
                <AlertTriangle
                  className="w-4 h-4 shrink-0 mt-0.5"
                  style={{ color: "#d97706" }}
                />
                <span>
                  <strong className="font-bold">Materi Diperbarui:</strong> Materi modul ini baru diperbarui agar 100% selaras dengan judul dan latihan. Progres selesai kamu tetap tersimpan, namun sangat disarankan meninjau ulang materi terbaru.
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  void triggerSelectionHaptic();
                  setRevAckMap(
                    writeRevisionAck(currentTopic.id, currentTopic.contentRevision ?? 2),
                  );
                }}
                className="px-3.5 min-h-[36px] rounded-full text-xs font-bold text-white shrink-0"
                style={{ background: "#d97706" }}
              >
                Tandai Sudah Ditinjau
              </button>
            </div>
          )}

        {/* 3-Way Segmented Switch */}
        <div
          className="sf seg"
          role="tablist"
          aria-label="Mode belajar modul"
          style={{ "--s": activeTabIdx, "--n": 3, margin: "8px 0" } as React.CSSProperties}
        >
          <span className="th" aria-hidden="true" />
          {tabItems.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={activeTab === tab.id ? "on" : undefined}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: BELAJAR (Opsi 1 Interactive Gradient Matrix + Complete Module Material) */}
        {activeTab === "quick" && (
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-2 px-1">
              <span className="text-xs font-bold text-[var(--mut)]">
                {viewAllSteps
                  ? `Semua Konsep (${sections.length})`
                  : `Konsep ${safeStepIdx + 1} dari ${Math.max(1, sections.length)}`}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowTranslations((v) => !v)}
                  className={clsx(
                    "px-3 min-h-[34px] rounded-full text-[11.5px] font-semibold border",
                    showTranslations
                      ? "gm-pill-active"
                      : "apple-sub-box text-[var(--mut)]",
                  )}
                >
                  Arti ID
                </button>
                <button
                  type="button"
                  onClick={() => setViewAllSteps((v) => !v)}
                  className="px-3 min-h-[34px] rounded-full text-[11.5px] font-semibold apple-sub-box text-[var(--ink)]"
                >
                  {viewAllSteps ? "Per Langkah" : "Lihat Semua"}
                </button>
              </div>
            </div>

            {!viewAllSteps && sections.length > 1 && (
              <div className="hair" aria-hidden="true">
                <i
                  style={{
                    width: `${Math.round(((safeStepIdx + 1) / sections.length) * 100)}%`,
                    background: "var(--phase-grad)",
                  }}
                />
              </div>
            )}

            {/* Always-Visible Opening Prolog Modul (Step 1 or View All) */}
            {currentTopic.mentalModelIntro && (safeStepIdx === 0 || viewAllSteps) && (
              <section className="gm-prolog" aria-label="Prolog Modul">
                <span className="eyebrow gm-accent-text" style={{ margin: 0 }}>
                  Prolog Modul
                </span>
                <RichMarkdown
                  text={currentTopic.mentalModelIntro}
                  className="text-[var(--text-secondary)] text-[13.5px] leading-relaxed"
                />
              </section>
            )}

            {displayedSections.map((sec, idx) => (
              <div
                key={`${currentTopic.id}-${sec.stepNumber}-${idx}`}
                className="p-4 sm:p-5 rounded-[24px] apple-card space-y-4"
              >
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[var(--line)]">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="gm-step-pill shrink-0">
                      {sec.stepNumber}
                    </span>
                    <h3 className="text-base font-bold text-[var(--ink)] leading-snug m-0">
                      {sec.title || `Konsep ${sec.stepNumber}`}
                    </h3>
                  </div>
                </div>

                {/* Complete Module Material Prose (with automatic clean IPA pills) */}
                <RichMarkdown text={sec.explanation} className="text-[var(--text-secondary)]" />

                {/* Opsi 1: Interactive Gradient Matrix for Formulas & Sound Groups */}
                {sec.formula && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="eyebrow">Pola &amp; Rumus Interaktif</span>
                      <span className="text-[11px] font-bold gm-accent-text">Ketuk kotak</span>
                    </div>
                    <FormulaDisplay text={sec.formula} interactiveMatrix />
                  </div>
                )}

                {/* Restrained Contrast Card (Monochrome Muted -> Phase Gradient Glass Accent, Zero Red/Green) */}
                {sec.contrastiveAnalysis && (
                  <div className="gm-contrast">
                    <div className="gm-contrast__muted">
                      <span className="gm-contrast__tag">Hindari</span>
                      <p className="text-xs sm:text-sm font-semibold text-[var(--mut)] line-through m-0">
                        {renderInlineMarkdown(sec.contrastiveAnalysis.incorrectSentence)}
                      </p>
                    </div>

                    <div className="gm-contrast__accent">
                      <span className="gm-contrast__tag gm-accent-text">Bentuk Baku</span>
                      <p className="text-xs sm:text-sm font-bold text-[var(--ink)] m-0">
                        {renderInlineMarkdown(sec.contrastiveAnalysis.correctSentence)}
                      </p>
                      <p className="text-[11.5px] text-[var(--mut)] leading-relaxed pt-0.5 m-0">
                        {renderInlineMarkdown(sec.contrastiveAnalysis.linguisticReason)}
                      </p>
                    </div>
                  </div>
                )}

                {sec.examples && sec.examples.length > 0 && (
                  <div className="space-y-2">
                    <span className="eyebrow block">Contoh Kalimat</span>
                    <div className="space-y-2">
                      {sec.examples.map((ex, exIdx) => (
                        <div key={exIdx} className="p-3.5 rounded-2xl apple-sub-box space-y-1">
                          <span className="font-semibold text-xs sm:text-sm text-[var(--ink)] block leading-snug">
                            {renderInlineMarkdown(ex.sentence)}
                          </span>
                          {showTranslations && (
                            <span className="text-xs text-[var(--mut)] block">
                              {renderInlineMarkdown(ex.translation)}
                            </span>
                          )}
                          {ex.note && (
                            <span className="text-[11px] text-[var(--mut)] block opacity-90">
                              Catatan: {renderInlineMarkdown(ex.note)}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {sec.commonPitfall && (
                  <div className="gm-callout flex items-start gap-2.5 text-xs text-[var(--ink)]">
                    <AlertTriangle className="w-4 h-4 gm-accent-text shrink-0 mt-0.5" />
                    <div className="leading-relaxed">
                      <strong className="gm-accent-text">Catatan Kritis:</strong>{" "}
                      <span className="text-[var(--mut)]">
                        {renderInlineMarkdown(sec.commonPitfall)}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Wave 2: Collapsible Istilah Linguistik Lanjutan */}
            {currentTopic.advancedTerminology && currentTopic.advancedTerminology.length > 0 && (
              <div className="p-4 rounded-[24px] apple-card space-y-3">
                <button
                  type="button"
                  aria-expanded={showAdvancedTerms}
                  onClick={() => {
                    void triggerSelectionHaptic();
                    setShowAdvancedTerms((v) => !v);
                  }}
                  className="w-full flex items-center justify-between gap-2.5 text-left min-h-[36px]"
                >
                  <div className="flex flex-wrap items-center gap-2 min-w-0">
                    <BookOpen className="w-4 h-4 gm-accent-text shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-[var(--ink)]">
                      Istilah Linguistik Lanjutan
                    </span>
                    <span className="px-2 py-0.5 rounded-full apple-sub-box text-[10.5px] font-semibold text-[var(--mut)]">
                      {currentTopic.advancedTerminology.length} istilah
                    </span>
                  </div>
                  <ChevronDown
                    className={clsx(
                      "w-4 h-4 text-[var(--mut)] transition-transform shrink-0",
                      showAdvancedTerms && "rotate-180",
                    )}
                  />
                </button>

                {showAdvancedTerms && (
                  <div className="pt-3 border-t border-[var(--line)] grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {currentTopic.advancedTerminology.map((item, idx) => (
                      <div
                        key={`${item.term}-${idx}`}
                        className="p-3 rounded-2xl apple-sub-box space-y-1 text-xs"
                      >
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="font-bold text-[var(--ink)]">{item.term}</span>
                          <span className="text-[11px] font-semibold gm-accent-text">
                            ({item.plainLabel})
                          </span>
                        </div>
                        <p className="text-[11.5px] text-[var(--mut)] leading-relaxed m-0">
                          {renderInlineMarkdown(item.note)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Clean Docked Bottom Bar */}
            <div className="studio-bottombar">
              <button
                type="button"
                onClick={() => {
                  if (!viewAllSteps && safeStepIdx > 0) {
                    setConceptStepIdx((p) => Math.max(0, p - 1));
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  } else if (prevTopic) {
                    handleSelectTopic(prevTopic.id);
                  }
                }}
                disabled={!viewAllSteps && safeStepIdx === 0 && !prevTopic}
                className="px-4 min-h-[44px] rounded-2xl apple-sub-box text-xs font-bold text-[var(--ink)] inline-flex items-center gap-1 disabled:opacity-35 shrink-0"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{!viewAllSteps && safeStepIdx > 0 ? "Kembali" : "Prev"}</span>
              </button>

              {!viewAllSteps && safeStepIdx < sections.length - 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    setConceptStepIdx((p) => Math.min(sections.length - 1, p + 1));
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="flex-1 min-h-[44px] px-4 rounded-2xl gm-cta-grad text-xs font-bold inline-flex items-center justify-center gap-1.5"
                >
                  <span>
                    Konsep Berikutnya ({safeStepIdx + 2}/{sections.length})
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("practice");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="flex-1 min-h-[44px] px-4 rounded-2xl gm-cta-grad text-xs font-bold inline-flex items-center justify-center gap-1.5"
                >
                  <span>Mulai Kuis Modul ({practiceCount} Soal)</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: LOGIKA & SKOR UJIAN */}
        {activeTab === "logic" && (
          <div className="space-y-4">
            {currentTopic.registerLadder && (
              <div className="p-4 sm:p-5 rounded-[24px] apple-card space-y-3.5">
                <div>
                  <span className="eyebrow block">Tangga Gaya Bahasa</span>
                  <p className="text-xs text-[var(--mut)] mt-1 mb-0">
                    Perbandingan ungkapan yang sama dari obrolan santai hingga gaya akademik formal.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                  {[
                    {
                      label: "Santai / Obrolan",
                      badge: "Santai",
                      text: currentTopic.registerLadder.informal,
                      cardClass: "apple-sub-box",
                    },
                    {
                      label: "Standar / Umum",
                      badge: "Standar",
                      text: currentTopic.registerLadder.standard,
                      cardClass: "c-graphite",
                    },
                    {
                      label: "Akademik / Formal",
                      badge: "Akademik",
                      text: currentTopic.registerLadder.academicHigh,
                      cardClass: "c-mauve",
                    },
                  ].map((rung) => (
                    <div
                      key={rung.badge}
                      className={clsx(rung.cardClass, "p-3.5 rounded-2xl space-y-2")}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase opacity-80">
                          {rung.label}
                        </span>
                        <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-full bg-black/20">
                          {rung.badge}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold leading-relaxed m-0">
                        &ldquo;{rung.text}&rdquo;
                      </p>
                    </div>
                  ))}
                </div>

                <div className="p-3.5 rounded-2xl apple-sub-box text-xs text-[var(--mut)] leading-relaxed">
                  <strong className="text-[var(--ink)]">Analisis Gaya Bahasa:</strong>{" "}
                  {renderInlineMarkdown(currentTopic.registerLadder.analysis)}
                </div>
              </div>
            )}

            {currentTopic.decisionTree && currentTopic.decisionTree.length > 0 && (
              <div className="p-4 sm:p-5 rounded-[24px] apple-card space-y-3.5">
                <h3 className="text-base font-bold text-[var(--ink)] m-0">Pohon Keputusan Cepat</h3>
                <div className="space-y-3">
                  {currentTopic.decisionTree.map((node, nIdx) => (
                    <div key={nIdx} className="p-3.5 rounded-2xl apple-sub-box space-y-2.5">
                      <div>
                        <span className="eyebrow block">{node.step}</span>
                        <p className="text-sm font-bold text-[var(--ink)] mt-0.5 mb-0">
                          {node.question}
                        </p>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {node.branches.map((br, bIdx) => (
                          <div key={bIdx} className="p-3 rounded-2xl apple-card space-y-1">
                            <div className="text-[11px] font-bold text-[var(--mut)]">
                              JIKA: {renderInlineMarkdown(br.condition)}
                            </div>
                            <div className="text-xs font-bold text-[var(--ink)]">
                              → {renderInlineMarkdown(br.outcome)}
                            </div>
                            <div className="text-[11.5px] text-[var(--mut)]">
                              {renderInlineMarkdown(br.rule)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentTopic.examBridge && (
              <div className="p-4 sm:p-5 rounded-[24px] apple-card space-y-3">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-[var(--ink)]" />
                  <h3 className="text-base font-bold text-[var(--ink)] m-0">
                    Dampak ke Skor IELTS &amp; TOEFL
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs leading-relaxed">
                  <div className="p-3.5 rounded-2xl apple-sub-box space-y-1">
                    <strong className="text-[var(--ink)] block">Aplikasi IELTS</strong>
                    <span className="text-[var(--mut)]">
                      {currentTopic.examBridge.ieltsApplication}
                    </span>
                  </div>
                  <div className="p-3.5 rounded-2xl apple-sub-box space-y-1">
                    <strong className="text-[var(--ink)] block">Aplikasi TOEFL iBT</strong>
                    <span className="text-[var(--mut)]">
                      {currentTopic.examBridge.toeflApplication}
                    </span>
                  </div>
                  <div className="p-3.5 rounded-2xl apple-sub-box space-y-1">
                    <strong className="text-[var(--ink)] block">Dampak Penilaian</strong>
                    <span className="text-[var(--mut)]">
                      {currentTopic.examBridge.scoringImpact}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: KUIS, BEDAH KALIMAT AKTIF & PRODUKSI BEBAS */}
        {activeTab === "practice" && (
          <div className="space-y-4">
            {moduleQuestions.length > 0 && (
              <div className="space-y-3.5">
                {moduleQuestions.map((q, qIdx) => {
                  const selected = userAnswers[q.id];
                  const isAnswered = submittedQuiz[q.id];
                  const isCorrect = selected === q.correctAnswer;

                  return (
                    <div key={q.id} className="p-4 sm:p-5 rounded-[24px] apple-card space-y-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 rounded-full apple-sub-box text-[11px] font-bold text-[var(--ink)]">
                          Soal {qIdx + 1} · {q.difficulty}
                        </span>
                        {isAnswered && (
                          <span
                            className={clsx(
                              "text-[11px] font-bold px-2.5 py-0.5 rounded-full",
                              isCorrect
                                ? "gm-pill-active"
                                : "apple-sub-box text-[var(--mut)] border border-[var(--line)]",
                            )}
                          >
                            {isCorrect ? "✓ Tepat" : "Masuk Mistake Review"}
                          </span>
                        )}
                      </div>

                      <p className="text-sm sm:text-base font-semibold text-[var(--ink)] leading-snug m-0">
                        {renderInlineMarkdown(q.question)}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt) => {
                          const isOptionSelected = selected === opt;
                          const isOptionCorrect = opt === q.correctAnswer;

                          let buttonStyle = "apple-sub-box text-[var(--ink)]";
                          if (isAnswered) {
                            if (isOptionCorrect) {
                              buttonStyle = "gm-option-correct font-bold";
                            } else if (isOptionSelected) {
                              buttonStyle =
                                "apple-sub-box border-[var(--line-strong)] text-[var(--mut)] line-through";
                            } else {
                              buttonStyle = "apple-sub-box opacity-45";
                            }
                          } else if (isOptionSelected) {
                            buttonStyle = "gm-pill-active font-bold";
                          }

                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => void handleAnswerSelect(q.id, opt)}
                              disabled={isAnswered}
                              className={clsx(
                                "px-3.5 py-3 min-h-[44px] rounded-2xl border text-left text-xs sm:text-sm transition-all disabled:cursor-default",
                                buttonStyle,
                              )}
                            >
                              {renderInlineMarkdown(opt)}
                            </button>
                          );
                        })}
                      </div>

                      {isAnswered && (
                        <div className="p-3.5 rounded-2xl apple-sub-box space-y-1 text-xs">
                          <span className="font-bold text-[var(--ink)] block">
                            Pembahasan ({q.ruleReference}):
                          </span>
                          <RichMarkdown
                            text={q.explanation}
                            className="text-[var(--mut)] text-xs"
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Wave 1: Active Typing Bedah Kalimat */}
            {ecTasks.length > 0 && (
              <div className="p-4 sm:p-5 rounded-[24px] apple-card space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="eyebrow block" style={{ margin: 0 }}>
                    Bedah Kalimat Aktif · Ketik Perbaikan
                  </span>
                  <span className="text-[11px] font-bold text-[var(--mut)]">
                    {ecTasks.filter((t) => Boolean(ecResults[t.id])).length}/{ecTasks.length} dijawab
                  </span>
                </div>

                <div className="space-y-3">
                  {ecTasks.map((task, idx) => {
                    const inputValue = ecInputs[task.id] ?? "";
                    const result = ecResults[task.id];
                    const hintVisible = Boolean(ecHintShown[task.id]);
                    const isGraded = Boolean(result);

                    return (
                      <div key={task.id} className="p-3.5 rounded-2xl apple-sub-box space-y-3">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="min-w-0">
                            <span className="text-[11px] font-bold text-[var(--mut)] block">
                              Kasus #{idx + 1} · Fokus: {task.flawLocation}
                            </span>
                            <p className="text-sm font-semibold text-[var(--mut)] line-through mt-1 mb-0">
                              &ldquo;{renderInlineMarkdown(task.flawedSentence)}&rdquo;
                            </p>
                          </div>
                          {result && (
                            <span
                              className="text-[11px] font-bold px-2.5 py-0.5 rounded-full border shrink-0"
                              style={
                                result === "correct"
                                  ? {
                                      background: "color-mix(in srgb, var(--ok) 16%, transparent)",
                                      borderColor: "color-mix(in srgb, var(--ok) 45%, transparent)",
                                      color: "var(--ok)",
                                    }
                                  : {
                                      background: "var(--ao-error-bg)",
                                      borderColor: "var(--ao-error-border)",
                                      color: "var(--bad)",
                                    }
                              }
                            >
                              {result === "correct"
                                ? "✓ Tepat"
                                : result === "revealed"
                                  ? "Jawaban ditampilkan"
                                  : "Belum tepat"}
                            </span>
                          )}
                        </div>

                        <div className="space-y-2">
                          <input
                            type="text"
                            value={inputValue}
                            disabled={isGraded}
                            onChange={(e) =>
                              setEcInputs((prev) => ({ ...prev, [task.id]: e.target.value }))
                            }
                            onKeyDown={(e) => {
                              if (e.key === "Enter" && !isGraded && inputValue.trim()) {
                                e.preventDefault();
                                void handleCheckErrorCorrection(task);
                              }
                            }}
                            placeholder="Ketik kalimat perbaikan yang benar..."
                            aria-label={`Ketik perbaikan untuk kasus ${idx + 1}`}
                            className="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl apple-card border border-[var(--line)] text-sm text-[var(--ink)] placeholder:text-[var(--mut)] outline-none focus:border-[var(--line-strong)] disabled:opacity-75"
                          />

                          {!isGraded && (
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                disabled={!inputValue.trim()}
                                onClick={() => void handleCheckErrorCorrection(task)}
                                className="px-3.5 min-h-[38px] rounded-full gm-cta-grad text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-40"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>Cek Jawaban</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  void triggerSelectionHaptic();
                                  setEcHintShown((prev) => ({
                                    ...prev,
                                    [task.id]: !prev[task.id],
                                  }));
                                }}
                                className="px-3 min-h-[38px] rounded-full apple-card border border-[var(--line)] text-xs font-semibold text-[var(--ink)] inline-flex items-center gap-1"
                              >
                                <Lightbulb className="w-3.5 h-3.5" />
                                <span>Petunjuk</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => void handleRevealErrorCorrection(task)}
                                className="px-3 min-h-[38px] rounded-full apple-card border border-[var(--line)] text-xs font-semibold text-[var(--mut)] inline-flex items-center gap-1"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                <span>Tampilkan Jawaban</span>
                              </button>
                            </div>
                          )}
                        </div>

                        {!isGraded && hintVisible && (
                          <div className="px-3.5 py-2.5 rounded-xl apple-card text-xs text-[var(--mut)]">
                            <strong className="gm-accent-text">Petunjuk:</strong>{" "}
                            {buildProductionHint(task.correctedSentence)}
                          </div>
                        )}

                        {isGraded && (
                          <div
                            className="p-3.5 rounded-2xl border space-y-1.5 text-xs"
                            style={
                              result === "correct"
                                ? {
                                    background: "color-mix(in srgb, var(--ok) 12%, transparent)",
                                    borderColor: "color-mix(in srgb, var(--ok) 40%, transparent)",
                                  }
                                : {
                                    background: "var(--ao-error-bg)",
                                    borderColor: "var(--ao-error-border)",
                                  }
                            }
                          >
                            <strong
                              className="text-sm block"
                              style={{ color: result === "correct" ? "var(--ok)" : "var(--ink)" }}
                            >
                              ✓ {renderInlineMarkdown(task.correctedSentence)}
                            </strong>
                            {result === "wrong" && inputValue.trim() && (
                              <p className="text-[11.5px] m-0" style={{ color: "var(--bad)" }}>
                                Jawabanmu: <span className="line-through">{inputValue.trim()}</span>{" "}
                                · Masuk Mistake Review
                              </p>
                            )}
                            {result === "revealed" && (
                              <p className="text-[11.5px] text-[var(--mut)] m-0">
                                Dicatat ke Mistake Review untuk latihan ulang berjarak.
                              </p>
                            )}
                            <RichMarkdown
                              text={task.linguisticExplanation}
                              className="text-[var(--mut)] text-xs"
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Wave 1: 80% Mastery Gate Result & Targeted Remedial */}
            {practiceSummary && practiceSummary.allAttempted && (
              practiceSummary.pct >= 80 ? (
                <div className={clsx("p-5 rounded-[24px] sol", heroTone, "space-y-3.5")}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-black/25 flex items-center justify-center shrink-0">
                      <Trophy className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-white/80 m-0">
                        Target Penguasaan Tercapai (Minimal 80%)
                      </p>
                      <h3 className="font-bold text-xl m-0 text-white">
                        {practiceSummary.correct} / {practiceSummary.total} Benar (
                        {practiceSummary.pct}%)
                      </h3>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={resetQuiz}
                      className="px-4 py-2 min-h-[40px] rounded-full bg-black/25 text-white text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Ulangi Semua</span>
                    </button>
                    {nextTopic && (
                      <button
                        type="button"
                        onClick={() => handleSelectTopic(nextTopic.id)}
                        className="px-4 py-2 min-h-[40px] rounded-full bg-white text-[#09090b] text-xs font-bold inline-flex items-center gap-1.5"
                      >
                        <span>Lanjut Modul Berikutnya</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div
                  className="p-4 sm:p-5 rounded-[24px] apple-card border space-y-3.5"
                  style={{ borderColor: "var(--ao-error-border)" }}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                      style={{
                        background: "var(--ao-error-bg)",
                        color: "var(--bad)",
                      }}
                    >
                      <AlertTriangle className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <p
                        className="text-[11px] font-bold uppercase tracking-wider m-0"
                        style={{ color: "var(--bad)" }}
                      >
                        Belum Mencapai Target 80%
                      </p>
                      <h3 className="font-bold text-base text-[var(--ink)] m-0">
                        Skor penguasaan {practiceSummary.pct}% ({practiceSummary.correct}/
                        {practiceSummary.total} benar)
                      </h3>
                      <p className="text-xs text-[var(--mut)] leading-relaxed m-0">
                        Latih ulang khusus {practiceSummary.wrongCount} butir yang salah tanpa
                        mengulang soal yang sudah tepat agar modul ditandai tuntas.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={retryWrongItems}
                      className="px-4 py-2 min-h-[42px] rounded-full gm-cta-grad text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Latih Ulang Butir yang Salah ({practiceSummary.wrongCount})</span>
                    </button>
                    <button
                      type="button"
                      onClick={resetQuiz}
                      className="px-4 py-2 min-h-[42px] rounded-full apple-sub-box border border-[var(--line)] text-xs font-semibold text-[var(--ink)]"
                    >
                      Ulangi Semua Butir
                    </button>
                  </div>
                </div>
              )
            )}

            {/* Wave 1: Deterministic Non-AI Latihan Produksi Bebas */}
            {currentTopic.freeProductionPrompt && (
              <div className="p-4 sm:p-5 rounded-[24px] apple-card space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="eyebrow block" style={{ margin: 0 }}>
                    Latihan Produksi Bebas (Non-AI)
                  </span>
                  <span className="text-[11px] font-bold text-[var(--mut)]">
                    {freeProdChecks.filter(Boolean).length}/3 kriteria dicek
                    {freeProdText.trim() ? " · Tersimpan" : ""}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[var(--ink)] font-medium leading-relaxed m-0">
                  {renderInlineMarkdown(currentTopic.freeProductionPrompt.instruction)}
                </p>

                <div className="p-3 rounded-2xl apple-sub-box text-xs text-[var(--mut)]">
                  <strong className="text-[var(--ink)]">Contoh awalan:</strong>{" "}
                  <span className="italic">
                    &ldquo;{currentTopic.freeProductionPrompt.exampleStarter}&rdquo;
                  </span>
                </div>

                <textarea
                  rows={4}
                  value={freeProdText}
                  onChange={(e) => handleFreeProdTextChange(e.target.value)}
                  placeholder={`Tulis ${currentTopic.freeProductionPrompt.targetSentenceCount || 2} kalimat versi kamu sendiri di sini...`}
                  aria-label="Kolom latihan produksi bebas"
                  className="w-full p-3.5 rounded-2xl apple-sub-box border border-[var(--line)] text-sm text-[var(--ink)] placeholder:text-[var(--mut)] outline-none focus:border-[var(--line-strong)] resize-y leading-relaxed"
                />

                <div className="space-y-2">
                  <span className="eyebrow block">Rubrik Periksa Mandiri (3 Poin)</span>
                  <div className="space-y-2">
                    {currentTopic.freeProductionPrompt.rubricChecks
                      .slice(0, 3)
                      .map((checkText, idx) => {
                        const checkIdx = idx as 0 | 1 | 2;
                        const checked = freeProdChecks[checkIdx];
                        return (
                          <label
                            key={idx}
                            className={clsx(
                              "p-3 rounded-2xl border flex items-start gap-2.5 text-xs transition min-h-[44px]",
                              checked
                                ? "apple-sub-box border-[var(--line-strong)] text-[var(--ink)] font-semibold"
                                : "apple-sub-box border-transparent text-[var(--mut)]",
                            )}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => handleToggleFreeProdCheck(checkIdx)}
                              className="mt-0.5 rounded accent-[var(--accent)] shrink-0"
                            />
                            <span className="leading-relaxed">
                              {renderInlineMarkdown(checkText)}
                            </span>
                          </label>
                        );
                      })}
                  </div>
                </div>
              </div>
            )}

            <div className="studio-bottombar">
              <button
                type="button"
                onClick={() => prevTopic && handleSelectTopic(prevTopic.id)}
                disabled={!prevTopic}
                className="px-4 min-h-[44px] rounded-2xl apple-sub-box text-xs font-bold text-[var(--ink)] inline-flex items-center gap-1 disabled:opacity-35 shrink-0"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Modul Prev</span>
              </button>
              {nextTopic && !passedMasteryGate ? (
                <div className="flex-1 min-h-[44px] px-3.5 py-2 rounded-2xl apple-sub-box border border-[var(--line)] text-[11px] font-semibold text-[var(--mut)] flex items-center justify-center text-center leading-snug">
                  {practiceSummary?.allAttempted
                    ? `Skor ${practiceSummary.pct}% (min. 80%) · Latih ulang butir salah`
                    : `Selesaikan latihan (${practiceSummary?.attempted ?? 0}/${practiceSummary?.total ?? 0}) untuk lanjut`}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => nextTopic && handleSelectTopic(nextTopic.id)}
                  disabled={!nextTopic}
                  className="flex-1 min-h-[44px] px-4 rounded-2xl gm-cta-grad text-xs font-bold inline-flex items-center justify-center gap-1.5 disabled:opacity-35"
                >
                  <span className="truncate">
                    {nextTopic
                      ? `Lanjut: Modul ${nextTopic.moduleNumber}`
                      : `Semua ${UPWORD_CURRICULUM.length} Modul Selesai`}
                  </span>
                  <ChevronRight className="w-4 h-4 shrink-0" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Module Selector Sheet (Quick Navigation Picker) */}
        {isModuleSelectorOpen && (
          <SheetPortal>
            <div
              className="shade"
              onClick={() => setIsModuleSelectorOpen(false)}
              role="dialog"
              aria-modal="true"
              aria-label={`Katalog ${UPWORD_CURRICULUM.length} Modul Pembelajaran`}
            >
              <div
                className="sheet flex flex-col overflow-hidden"
                style={{ maxWidth: 680 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="sheet-handle" aria-hidden="true" />
                <div className="pb-3 border-b border-[var(--line)] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[var(--ink)]" aria-hidden="true" />
                    <h3 className="text-lg font-bold text-[var(--ink)] m-0">
                      Pilih dari {UPWORD_CURRICULUM.length} Modul
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsModuleSelectorOpen(false)}
                    aria-label="Tutup katalog modul"
                    className="sf round"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto pt-3 space-y-4 no-scrollbar max-h-[62vh]">
                  {stageGroups.map(({ stageName, topics }, sIdx) => (
                    <div key={stageName} className="space-y-1.5">
                      <span className="eyebrow block">
                        Fase {sIdx + 1}: {stageName}
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {topics.map((t) => {
                          const isSelected = t.id === selectedTopicId;
                          const isCompleted = completedTopicIds.includes(t.id);

                          return (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => {
                                handleSelectTopic(t.id);
                                setIsModuleSelectorOpen(false);
                              }}
                              className={clsx(
                                "px-3.5 min-h-[44px] py-2 rounded-2xl border text-left text-xs transition-all flex items-center justify-between gap-2",
                                isSelected
                                  ? "bg-[var(--cta)] text-[var(--ctat)] font-bold border-transparent"
                                  : "apple-sub-box text-[var(--ink)]",
                              )}
                            >
                              <div className="truncate">
                                <span className="opacity-70 mr-1.5">
                                  [{String(t.moduleNumber).padStart(2, "0")}]
                                </span>
                                <span>{t.title}</span>
                                {t.isOptionalEnrichment && (
                                  <span className="ml-1.5 text-[10px] opacity-75">
                                    (Opsional)
                                  </span>
                                )}
                              </div>
                              {isCompleted && (
                                <CheckCircle2 className="w-4 h-4 gm-accent-text shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SheetPortal>
        )}
      </div>
    </div>
  );
}
