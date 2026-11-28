import React, { useState, useEffect, useMemo } from "react";
import {
  AlertTriangle,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  RotateCcw,
  Sparkles,
  Trophy,
  Volume2,
  X,
  XCircle,
} from "lucide-react";
import { UPWORD_CURRICULUM, LearningTopic } from "@/data/upword-curriculum";
import { progressRepository } from "@/services/storage";
import {
  getPreferredDialect,
  playTextToSpeech,
  setPreferredDialect,
  stopTextToSpeech,
} from "@/services/speech";
import { completeDailyMissionByAction } from "@/lib/dailyMissions";
import { recordMistakes } from "@/lib/mistakeBankService";
import { triggerSelectionHaptic, triggerSuccessHaptic } from "@/lib/haptics";
import { SheetPortal } from "@/components/SheetPortal";
import { StudioTopBar } from "@/components/ui/StudioTopBar";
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

const STAGE_PALETTE = ["c-crimson", "c-dune", "c-mauve", "c-rose", "c-graphite"] as const;

export function ModulesView({
  initialTopicId,
  onBack,
  onTopicChange,
  onRecordAttempt,
}: ModulesViewProps) {
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    initialTopicId || "modul-00a-alphabet-phonetics",
  );
  const [completedTopicIds, setCompletedTopicIds] = useState<string[]>([]);
  const [isModuleSelectorOpen, setIsModuleSelectorOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<ModuleViewTab>("quick");
  const [conceptStepIdx, setConceptStepIdx] = useState(0);
  const [viewAllSteps, setViewAllSteps] = useState(false);
  const [showGoldenRules, setShowGoldenRules] = useState(false);
  const [showTranslations, setShowTranslations] = useState(true);
  const [dialect, setDialect] = useState<"en-US" | "en-GB">(() => getPreferredDialect());
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [submittedQuiz, setSubmittedQuiz] = useState<Record<string, boolean>>({});
  const [revealedFixes, setRevealedFixes] = useState<Record<string, boolean>>({});
  const [spottedTokens, setSpottedTokens] = useState<Record<string, string>>({});
  const [quizFinished, setQuizFinished] = useState(false);

  const setLastViewedTopicId = useAppStore((s) => s.setLastViewedTopicId);

  useEffect(() => {
    return () => {
      stopTextToSpeech();
    };
  }, []);

  useEffect(() => {
    progressRepository.getProgress().then((p) => {
      setCompletedTopicIds(p.completedTopics ?? []);
    });
  }, []);

  useEffect(() => {
    if (initialTopicId && UPWORD_CURRICULUM.some((t) => t.id === initialTopicId)) {
      setSelectedTopicId(initialTopicId);
    }
  }, [initialTopicId]);

  useEffect(() => {
    setActiveTab("quick");
    setConceptStepIdx(0);
    setShowGoldenRules(false);
    setUserAnswers({});
    setSubmittedQuiz({});
    setRevealedFixes({});
    setSpottedTokens({});
    setQuizFinished(false);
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

  const isCurrentCompleted = completedTopicIds.includes(currentTopic.id);
  const heroTone = STAGE_PALETTE[currentTopic.stageNumber % STAGE_PALETTE.length];

  const toggleTopicCompleted = async () => {
    void triggerSelectionHaptic();
    if (isCurrentCompleted) {
      const updated = await progressRepository.unmarkTopicComplete(currentTopic.id);
      setCompletedTopicIds(updated.completedTopics ?? []);
    } else {
      const updated = await progressRepository.markTopicComplete(currentTopic.id);
      setCompletedTopicIds(updated.completedTopics ?? []);
      completeDailyMissionByAction("modules");
    }
  };

  const handleAnswerSelect = async (qId: string, choice: string) => {
    if (submittedQuiz[qId]) return;
    const allQuestions = currentTopic.questions ?? [];
    const targetQ = allQuestions.find((q) => q.id === qId);
    const isRightNow = targetQ ? choice === targetQ.correctAnswer : false;

    if (isRightNow) void triggerSuccessHaptic();
    else void triggerSelectionHaptic();

    const newAnswers = { ...userAnswers, [qId]: choice };
    const newSubmitted = { ...submittedQuiz, [qId]: true };
    setUserAnswers(newAnswers);
    setSubmittedQuiz(newSubmitted);

    // Immediately sync wrong answers to Unified Bank Khilaf SRS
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
        },
      ]);
    }

    const allAnswered = allQuestions.every((q) => newSubmitted[q.id]);
    if (allAnswered && allQuestions.length > 0) {
      setQuizFinished(true);
      const correctCount = allQuestions.filter((q) => newAnswers[q.id] === q.correctAnswer).length;
      const pct = Math.round((correctCount / allQuestions.length) * 100);
      const wrongItems = allQuestions
        .filter((q) => newAnswers[q.id] !== q.correctAnswer)
        .map((q) => ({
          sourceType: "module-quiz" as const,
          question: q.question,
          options: q.options,
          correctAnswer: q.correctAnswer,
          userAnswer: newAnswers[q.id],
          explanation: q.explanation,
          topicTitle: currentTopic.title,
        }));
      if (wrongItems.length > 0) {
        await progressRepository.addToVault(wrongItems);
      }
      if (pct >= 80 && !isCurrentCompleted) {
        const updated = await progressRepository.markTopicComplete(currentTopic.id);
        setCompletedTopicIds(updated.completedTopics ?? []);
        completeDailyMissionByAction("modules");
      }
      onRecordAttempt?.({
        attempt_type: "exercise",
        subject_category: `Modul ${currentTopic.moduleNumber}: ${currentTopic.title}`,
        score: pct,
        total_questions: allQuestions.length,
        correct_answers: correctCount,
        time_taken_seconds: Math.max(45, allQuestions.length * 20),
      });
    }
  };

  const resetQuiz = () => {
    setUserAnswers({});
    setSubmittedQuiz({});
    setQuizFinished(false);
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

  const quizScore = useMemo(() => {
    const questions = currentTopic.questions ?? [];
    if (questions.length === 0) return null;
    const correct = questions.filter((q) => userAnswers[q.id] === q.correctAnswer).length;
    return {
      correct,
      total: questions.length,
      pct: Math.round((correct / questions.length) * 100),
    };
  }, [userAnswers, currentTopic]);

  const speak = (text: string) => {
    playTextToSpeech(text, { lang: dialect, rate: 0.92 });
  };

  const sections = currentTopic.sections ?? [];
  const safeStepIdx = Math.min(conceptStepIdx, Math.max(0, sections.length - 1));
  const displayedSections = viewAllSteps ? sections : sections.slice(safeStepIdx, safeStepIdx + 1);
  const practiceCount =
    (currentTopic.questions?.length ?? 0) + (currentTopic.errorCorrectionTasks?.length ?? 0);

  const tabItems: Array<{ id: ModuleViewTab; label: string }> = [
    { id: "quick", label: "Belajar" },
    { id: "logic", label: "Logika" },
    { id: "practice", label: `Kuis (${practiceCount})` },
  ];
  const activeTabIdx = Math.max(
    0,
    tabItems.findIndex((t) => t.id === activeTab),
  );

  return (
    <div className="space-y-4">
      {/* Single Sticky Studio Top Bar (Replaces Triple-Stacked Headers) */}
      <StudioTopBar
        onBack={() => onBack?.()}
        backLabel="Kembali ke daftar modul"
        centerSlot={
          <button
            type="button"
            onClick={() => setIsModuleSelectorOpen(true)}
            className="flex items-center gap-1.5 px-3 min-h-[36px] rounded-full bg-[var(--ctrl)] border border-[var(--line)] text-xs font-bold text-[var(--ink)] max-w-[200px] sm:max-w-xs"
            aria-label="Pilih dari 40 modul"
          >
            <span className="truncate">
              Modul {String(currentTopic.moduleNumber).padStart(2, "0")} · {currentTopicIndex + 1}/
              {UPWORD_CURRICULUM.length}
            </span>
            <ChevronDown className="w-3.5 h-3.5 shrink-0 opacity-70" />
          </button>
        }
        rightSlot={
          <>
            <button
              type="button"
              onClick={() => {
                const nextAcc = dialect === "en-US" ? "en-GB" : "en-US";
                setDialect(nextAcc);
                setPreferredDialect(nextAcc);
              }}
              aria-label={`Aksen audio ${dialect === "en-GB" ? "Inggris" : "Amerika"}`}
              className="px-2.5 min-h-[36px] rounded-full bg-[var(--ctrl)] border border-[var(--line)] text-[11px] font-bold text-[var(--ink)]"
            >
              {dialect === "en-GB" ? "UK" : "US"}
            </button>
            <button
              type="button"
              onClick={() => void toggleTopicCompleted()}
              aria-label={isCurrentCompleted ? "Batalkan tanda selesai" : "Tandai modul selesai"}
              aria-pressed={isCurrentCompleted}
              className={clsx(
                "w-9 h-9 rounded-full flex items-center justify-center transition-colors border",
                isCurrentCompleted
                  ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-700 dark:text-emerald-300"
                  : "bg-[var(--ctrl)] border-[var(--line)] text-[var(--mut)]",
              )}
            >
              <CheckCircle2 className="w-4 h-4" />
            </button>
          </>
        }
      />

      {/* Compact Module Hero Card */}
      <div className={clsx(heroTone, "p-4 sm:p-5 rounded-[24px] space-y-2.5")}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-[10.5px] font-bold truncate">
              {currentTopic.levelBadge}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-black/15 text-[10.5px] font-semibold inline-flex items-center gap-1 shrink-0">
              <Clock className="w-3 h-3" /> ~{currentTopic.estimatedMinutes}m
            </span>
          </div>
          <button
            type="button"
            onClick={() => speak(currentTopic.title)}
            aria-label="Dengarkan judul modul"
            className="w-8 h-8 rounded-full bg-white/15 border border-white/25 text-white flex items-center justify-center shrink-0"
          >
            <Volume2 className="w-3.5 h-3.5" />
          </button>
        </div>

        <div>
          <h1 className="text-xl sm:text-2xl font-serif font-bold leading-snug m-0">
            {currentTopic.title}
          </h1>
          <p className="mt-1 text-xs opacity-90 leading-relaxed line-clamp-2 m-0">
            {currentTopic.subtitle}
          </p>
        </div>

        {/* Collapsible Golden Rules Pill (keeps lesson content above the fold) */}
        {currentTopic.goldenRules && currentTopic.goldenRules.length > 0 && (
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setShowGoldenRules((v) => !v)}
              aria-expanded={showGoldenRules}
              className="px-3 py-1.5 rounded-full bg-black/20 border border-white/15 text-[11px] font-bold text-white inline-flex items-center gap-1.5"
            >
              <Sparkles className="w-3 h-3" />
              <span>Aturan Emas ({currentTopic.goldenRules.length})</span>
              {showGoldenRules ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>

            {showGoldenRules && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2.5">
                {currentTopic.goldenRules.slice(0, 4).map((rule, rIdx) => (
                  <div
                    key={rIdx}
                    className="px-3 py-2 rounded-2xl bg-black/22 border border-white/15 text-xs leading-snug"
                  >
                    {rule}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Single-Row 3-Way Liquid Glass Segmented Control (Never wraps into oval blob) */}
      <div
        className="glass seg"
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

      {/* ============================================================
          TAB 1: BELAJAR (Micro-Step Interactive Cards)
         ============================================================ */}
      {activeTab === "quick" && (
        <div className="space-y-3.5">
          {/* Compact Step Utility Row */}
          <div className="flex items-center justify-between gap-2 px-1">
            <span className="text-xs font-bold text-[var(--text-secondary)]">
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
                    ? "bg-[var(--accent)] text-[var(--accent-ink)] border-transparent"
                    : "apple-sub-box text-[var(--text-secondary)]",
                )}
              >
                Arti ID
              </button>
              <button
                type="button"
                onClick={() => setViewAllSteps((v) => !v)}
                className="px-3 min-h-[34px] rounded-full text-[11.5px] font-semibold apple-sub-box text-[var(--text-primary)]"
              >
                {viewAllSteps ? "Per Langkah" : "Lihat Semua"}
              </button>
            </div>
          </div>

          {/* Step Hairline Progress */}
          {!viewAllSteps && sections.length > 1 && (
            <div className="hair" aria-hidden="true">
              <i style={{ width: `${Math.round(((safeStepIdx + 1) / sections.length) * 100)}%` }} />
            </div>
          )}

          {/* 30-Second Core Concept Summary (Only on Step 1 or All View) */}
          {currentTopic.coreConceptSummary && (viewAllSteps || safeStepIdx === 0) && (
            <div className="p-4 rounded-[22px] apple-card space-y-1.5">
              <span className="inline-flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                <Sparkles className="w-3 h-3" /> Inti 30 Detik
              </span>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed whitespace-pre-line m-0">
                {currentTopic.coreConceptSummary}
              </p>
            </div>
          )}

          {/* Focused Concept Card(s) */}
          {displayedSections.map((sec, idx) => (
            <div
              key={`${currentTopic.id}-${sec.stepNumber}-${idx}`}
              className="p-4 sm:p-5 rounded-[24px] apple-card space-y-3.5"
            >
              <div className="flex items-center justify-between gap-2.5 pb-2.5 border-b border-[var(--line)]">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-[11px] font-bold shrink-0">
                    {sec.stepNumber}
                  </span>
                  <h3 className="text-base font-serif font-bold text-[var(--text-primary)] leading-snug m-0">
                    {sec.title || `Konsep ${sec.stepNumber}`}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => speak(sec.title || `Step ${sec.stepNumber}`)}
                  className="w-9 h-9 rounded-full apple-sub-box text-[var(--text-primary)] flex items-center justify-center shrink-0"
                  aria-label="Putar judul langkah"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              <div className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">
                {sec.explanation}
              </div>

              {sec.formula && (
                <div className="px-3.5 py-2.5 rounded-2xl apple-sub-box border border-[var(--line-strong)] text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                  <span className="px-2 py-0.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-[10px] font-bold uppercase mr-2">
                    Rumus
                  </span>
                  {sec.formula}
                </div>
              )}

              {/* Contrastive Wrong vs Right Card */}
              {sec.contrastiveAnalysis && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/25 space-y-1">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-600 dark:text-rose-400">
                      <XCircle className="w-3.5 h-3.5" /> Keliru
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] line-through decoration-rose-500/60 m-0">
                      {sec.contrastiveAnalysis.incorrectSentence}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Tepat
                      </span>
                      <button
                        type="button"
                        onClick={() => speak(sec.contrastiveAnalysis!.correctSentence)}
                        className="px-2.5 py-0.5 rounded-full apple-sub-box text-[10.5px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1"
                      >
                        <Volume2 className="w-3 h-3" /> Dengar
                      </button>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] m-0">
                      {sec.contrastiveAnalysis.correctSentence}
                    </p>
                    <p className="text-[11.5px] text-[var(--text-secondary)] leading-relaxed pt-0.5 m-0">
                      {sec.contrastiveAnalysis.linguisticReason}
                    </p>
                  </div>
                </div>
              )}

              {/* Interactive Audio Examples */}
              {sec.examples && sec.examples.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] block">
                    Ketuk Contoh untuk Mendengar ({dialect === "en-GB" ? "UK" : "US"})
                  </span>
                  <div className="space-y-2">
                    {sec.examples.map((ex, exIdx) => (
                      <button
                        key={exIdx}
                        type="button"
                        onClick={() => speak(ex.sentence)}
                        className="w-full text-left p-3 rounded-2xl apple-sub-box flex items-start justify-between gap-2.5 active:scale-[0.99] transition-transform"
                      >
                        <div className="min-w-0">
                          <span className="font-semibold text-xs sm:text-sm text-[var(--text-primary)] block leading-snug">
                            {ex.sentence}
                          </span>
                          {showTranslations && (
                            <span className="text-xs text-[var(--text-secondary)] block mt-0.5">
                              {ex.translation}
                            </span>
                          )}
                          {ex.note && (
                            <span className="text-[11px] text-[var(--text-tertiary)] block mt-0.5">
                              Catatan: {ex.note}
                            </span>
                          )}
                        </div>
                        <span className="w-8 h-8 rounded-full apple-card text-[var(--text-primary)] flex items-center justify-center shrink-0">
                          <Volume2 className="w-3.5 h-3.5" />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {sec.commonPitfall && (
                <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-2 text-xs text-[var(--text-primary)]">
                  <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong>Jebakan Umum:</strong>{" "}
                    <span className="text-[var(--text-secondary)]">{sec.commonPitfall}</span>
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Sticky Micro-Step Bottom Bar */}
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
              className="px-4 min-h-[44px] rounded-2xl apple-sub-box text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 disabled:opacity-35 shrink-0"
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
                className="flex-1 min-h-[44px] px-4 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center justify-center gap-1.5"
              >
                <span>Konsep Berikutnya ({safeStepIdx + 2}/{sections.length})</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setActiveTab("practice");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="flex-1 min-h-[44px] px-4 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center justify-center gap-1.5"
              >
                <span>Mulai Kuis Modul ({practiceCount} Soal)</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* ============================================================
          TAB 2: LOGIKA & SKOR UJIAN
         ============================================================ */}
      {activeTab === "logic" && (
        <div className="space-y-4">
          {currentTopic.registerLadder && (
            <div className="p-4 sm:p-5 rounded-[24px] apple-card space-y-3.5">
              <div>
                <span className="eyebrow block">Tangga Elevasi Gaya Bahasa</span>
                <p className="text-xs text-[var(--text-secondary)] mt-1 mb-0">
                  Bandingkan penyampaian ide yang sama dari santai hingga IELTS/TOEFL Band 8+.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                {[
                  {
                    label: "Santai",
                    badge: "Band 5.5",
                    text: currentTopic.registerLadder.informal,
                    cardClass: "apple-sub-box",
                  },
                  {
                    label: "Standar",
                    badge: "Band 6.5–7.0",
                    text: currentTopic.registerLadder.standard,
                    cardClass: "c-graphite",
                  },
                  {
                    label: "Akademis",
                    badge: "Band 8.0+",
                    text: currentTopic.registerLadder.academicHigh,
                    cardClass: "c-mauve",
                  },
                ].map((rung) => (
                  <div
                    key={rung.label}
                    className={clsx(rung.cardClass, "p-3.5 rounded-2xl flex flex-col justify-between gap-2.5")}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[11px] font-bold uppercase opacity-80">{rung.label}</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-black/15">
                          {rung.badge}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold leading-relaxed m-0">
                        &ldquo;{rung.text}&rdquo;
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speak(rung.text)}
                      className={clsx(
                        "self-start px-3 min-h-[36px] rounded-full text-xs font-bold inline-flex items-center gap-1.5",
                        rung.cardClass === "apple-sub-box"
                          ? "apple-card text-[var(--text-primary)]"
                          : "bg-white/20 text-white",
                      )}
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Dengar
                    </button>
                  </div>
                ))}
              </div>

              <div className="p-3.5 rounded-2xl apple-sub-box text-xs text-[var(--text-secondary)] leading-relaxed">
                <strong className="text-[var(--text-primary)]">Analisis Kenaikan Skor:</strong>{" "}
                {currentTopic.registerLadder.analysis}
              </div>
            </div>
          )}

          {currentTopic.decisionTree && currentTopic.decisionTree.length > 0 && (
            <div className="p-4 sm:p-5 rounded-[24px] apple-card space-y-3.5">
              <h3 className="text-base font-serif font-bold text-[var(--text-primary)] m-0">
                Pohon Keputusan Cepat
              </h3>
              <div className="space-y-3">
                {currentTopic.decisionTree.map((node, nIdx) => (
                  <div key={nIdx} className="p-3.5 rounded-2xl apple-sub-box space-y-2.5">
                    <div>
                      <span className="text-[10.5px] font-bold uppercase text-[var(--text-tertiary)]">
                        {node.step}
                      </span>
                      <p className="text-sm font-bold text-[var(--text-primary)] mt-0.5 mb-0">
                        {node.question}
                      </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {node.branches.map((br, bIdx) => (
                        <div key={bIdx} className="p-3 rounded-2xl apple-card space-y-1">
                          <div className="text-[11px] font-bold text-[var(--text-tertiary)]">
                            JIKA: {br.condition}
                          </div>
                          <div className="text-xs font-bold text-[var(--text-primary)]">
                            → {br.outcome}
                          </div>
                          <div className="text-[11.5px] text-[var(--text-secondary)]">
                            {br.rule}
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
                <Award className="w-4 h-4 text-[var(--text-primary)]" />
                <h3 className="text-base font-serif font-bold text-[var(--text-primary)] m-0">
                  Dampak ke Skor IELTS &amp; TOEFL
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs leading-relaxed">
                <div className="p-3.5 rounded-2xl apple-sub-box space-y-1">
                  <strong className="text-[var(--text-primary)] block">Aplikasi IELTS</strong>
                  <span className="text-[var(--text-secondary)]">{currentTopic.examBridge.ieltsApplication}</span>
                </div>
                <div className="p-3.5 rounded-2xl apple-sub-box space-y-1">
                  <strong className="text-[var(--text-primary)] block">Aplikasi TOEFL iBT</strong>
                  <span className="text-[var(--text-secondary)]">{currentTopic.examBridge.toeflApplication}</span>
                </div>
                <div className="p-3.5 rounded-2xl apple-sub-box space-y-1">
                  <strong className="text-[var(--text-primary)] block">Dampak Penilaian</strong>
                  <span className="text-[var(--text-secondary)]">{currentTopic.examBridge.scoringImpact}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          TAB 3: KUIS & BEDAH KALIMAT (Auto-synced to Bank Khilaf)
         ============================================================ */}
      {activeTab === "practice" && (
        <div className="space-y-4">
          {currentTopic.questions && currentTopic.questions.length > 0 && (
            <div className="space-y-3.5">
              {currentTopic.questions.map((q, qIdx) => {
                const selected = userAnswers[q.id];
                const isAnswered = submittedQuiz[q.id];
                const isCorrect = selected === q.correctAnswer;

                return (
                  <div key={q.id} className="p-4 sm:p-5 rounded-[24px] apple-card space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full apple-sub-box text-[11px] font-bold text-[var(--text-primary)]">
                        Soal {qIdx + 1} · {q.difficulty}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {isAnswered && (
                          <span
                            className={clsx(
                              "text-[11px] font-bold px-2.5 py-0.5 rounded-full",
                              isCorrect
                                ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300"
                                : "bg-rose-500/20 text-rose-700 dark:text-rose-300",
                            )}
                          >
                            {isCorrect ? "✓ Tepat" : "Masuk Bank Khilaf"}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => speak(q.question)}
                          className="w-8 h-8 rounded-full apple-sub-box flex items-center justify-center text-[var(--text-primary)]"
                          aria-label="Dengarkan soal"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base font-semibold text-[var(--text-primary)] leading-snug m-0">
                      {q.question}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt) => {
                        const isOptionSelected = selected === opt;
                        const isOptionCorrect = opt === q.correctAnswer;

                        let buttonStyle = "apple-sub-box text-[var(--text-primary)]";
                        if (isAnswered) {
                          if (isOptionCorrect) {
                            buttonStyle =
                              "bg-emerald-500/18 border-emerald-500/60 text-[var(--text-primary)] font-bold";
                          } else if (isOptionSelected) {
                            buttonStyle =
                              "bg-rose-500/18 border-rose-500/60 text-[var(--text-primary)]";
                          } else {
                            buttonStyle = "apple-sub-box opacity-50";
                          }
                        } else if (isOptionSelected) {
                          buttonStyle = "bg-[var(--accent)] text-[var(--accent-ink)] font-bold";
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
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div className="p-3.5 rounded-2xl apple-sub-box space-y-1 text-xs">
                        <span className="font-bold text-[var(--text-primary)] block">
                          Pembahasan ({q.ruleReference}):
                        </span>
                        <p className="text-[var(--text-secondary)] leading-relaxed m-0">
                          {q.explanation}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}

              {quizFinished && quizScore && (
                <div className="p-5 rounded-[24px] c-dune space-y-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                      <Trophy className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider opacity-80 m-0">
                        Hasil Latihan Modul
                      </p>
                      <h3 className="font-serif font-bold text-xl m-0">
                        {quizScore.correct} / {quizScore.total} Benar ({quizScore.pct}%)
                      </h3>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={resetQuiz}
                      className="px-4 py-2 min-h-[40px] rounded-full bg-black/20 text-white text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Ulangi Kuis</span>
                    </button>
                    {nextTopic && (
                      <button
                        type="button"
                        onClick={() => handleSelectTopic(nextTopic.id)}
                        className="px-4 py-2 min-h-[40px] rounded-full bg-white text-[#111216] text-xs font-bold inline-flex items-center gap-1.5"
                      >
                        <span>Lanjut Modul Berikutnya</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Error Correction Tasks (Bedah Kalimat) */}
          {currentTopic.errorCorrectionTasks &&
            currentTopic.errorCorrectionTasks.length > 0 && (
              <div className="p-4 sm:p-5 rounded-[24px] apple-card space-y-3.5">
                <span className="eyebrow block">Bedah Kalimat · Ketuk Kata yang Salah</span>
                <div className="space-y-3">
                  {currentTopic.errorCorrectionTasks.map((task, idx) => {
                    const revealed = Boolean(revealedFixes[task.id]);
                    const pickedToken = spottedTokens[task.id];
                    const words = task.flawedSentence.split(/\s+/);
                    return (
                      <div key={task.id} className="p-3.5 rounded-2xl apple-sub-box space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold text-[var(--text-tertiary)]">
                            Kasus #{idx + 1} · {task.flawLocation}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedFixes((prev) => ({ ...prev, [task.id]: !prev[task.id] }))
                            }
                            className="px-3 min-h-[34px] rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-[11px] font-bold shrink-0"
                          >
                            {revealed ? "Tutup" : "Kunci"}
                          </button>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {words.map((word, wIdx) => {
                            const tokKey = `${wIdx}:${word}`;
                            const isPicked = pickedToken === tokKey;
                            return (
                              <button
                                key={tokKey}
                                type="button"
                                onClick={() => {
                                  setSpottedTokens((prev) => ({ ...prev, [task.id]: tokKey }));
                                  setRevealedFixes((prev) => ({ ...prev, [task.id]: true }));
                                }}
                                className={clsx(
                                  "px-2.5 min-h-[38px] rounded-xl text-sm font-semibold transition-all border",
                                  isPicked
                                    ? "bg-rose-500/20 border-rose-500 text-rose-700 dark:text-rose-300"
                                    : "apple-card border-[var(--line)] text-[var(--text-primary)]",
                                )}
                              >
                                {word}
                              </button>
                            );
                          })}
                        </div>

                        {revealed && (
                          <div className="p-3 rounded-2xl apple-card space-y-1.5 text-xs">
                            <div className="flex items-center justify-between gap-2">
                              <strong className="text-emerald-700 dark:text-emerald-400 text-sm">
                                ✓ {task.correctedSentence}
                              </strong>
                              <button
                                type="button"
                                onClick={() => speak(task.correctedSentence)}
                                className="px-2.5 min-h-[36px] rounded-full apple-sub-box text-[11px] font-bold inline-flex items-center gap-1 shrink-0"
                                aria-label="Dengarkan kalimat perbaikan"
                              >
                                <Volume2 className="w-3.5 h-3.5" /> Dengar
                              </button>
                            </div>
                            <p className="text-[var(--text-secondary)] leading-relaxed m-0">
                              {task.linguisticExplanation}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          {/* Sticky Bottom Module Navigation */}
          <div className="studio-bottombar">
            <button
              type="button"
              onClick={() => prevTopic && handleSelectTopic(prevTopic.id)}
              disabled={!prevTopic}
              className="px-4 min-h-[44px] rounded-2xl apple-sub-box text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 disabled:opacity-35"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Modul Prev</span>
            </button>
            <button
              type="button"
              onClick={() => nextTopic && handleSelectTopic(nextTopic.id)}
              disabled={!nextTopic}
              className="flex-1 min-h-[44px] px-4 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center justify-center gap-1.5 disabled:opacity-35"
            >
              <span className="truncate">
                {nextTopic ? `Lanjut: Modul ${nextTopic.moduleNumber}` : "Semua 40 Modul Selesai"}
              </span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      )}

      {/* Module Selector Sheet (SheetPortal) */}
      {isModuleSelectorOpen && (
        <SheetPortal>
          <div
            className="shade"
            onClick={() => setIsModuleSelectorOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Katalog 40 Modul Pembelajaran"
          >
            <div
              className="sheet flex flex-col overflow-hidden"
              style={{ maxWidth: 680 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sheet-handle" aria-hidden="true" />
              <div className="pb-3 border-b border-[var(--line)] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[var(--text-primary)]" aria-hidden="true" />
                  <h3 className="font-serif text-lg font-bold text-[var(--text-primary)] m-0">
                    Pilih dari 40 Modul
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
                      Tahap {sIdx}: {stageName}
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
                                ? "bg-[var(--accent)] text-[var(--accent-ink)] font-bold border-transparent"
                                : "apple-sub-box text-[var(--text-primary)]",
                            )}
                          >
                            <div className="truncate">
                              <span className="opacity-70 mr-1.5">
                                [{String(t.moduleNumber).padStart(2, "0")}]
                              </span>
                              <span>{t.title}</span>
                            </div>
                            {isCompleted && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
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
  );
}
