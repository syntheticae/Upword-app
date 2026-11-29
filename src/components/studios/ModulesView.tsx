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
  Trophy,
  X,
} from "lucide-react";
import { UPWORD_CURRICULUM, LearningTopic } from "@/data/upword-curriculum";
import { resolveModuleId } from "@/data/curriculumMeta";
import { progressRepository } from "@/services/storage";
import { completeDailyMissionByAction } from "@/lib/dailyMissions";
import { recordMistakes } from "@/lib/mistakeBankService";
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

const STAGE_PALETTE = ["c-rose", "c-dune", "c-mauve", "c-graphite", "c-crimson"] as const;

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
  const [showModuleOverview, setShowModuleOverview] = useState(false);
  const [showTranslations, setShowTranslations] = useState(true);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [submittedQuiz, setSubmittedQuiz] = useState<Record<string, boolean>>({});
  const [revealedFixes, setRevealedFixes] = useState<Record<string, boolean>>({});
  const [spottedTokens, setSpottedTokens] = useState<Record<string, string>>({});
  const [quizFinished, setQuizFinished] = useState(false);

  const setLastViewedTopicId = useAppStore((s) => s.setLastViewedTopicId);

  useEffect(() => {
    progressRepository.getProgress().then((p) => {
      setCompletedTopicIds(
        Array.from(new Set((p.completedTopics ?? []).map((id) => resolveModuleId(id)))),
      );
    });
  }, []);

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
    setShowModuleOverview(false);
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
  const heroTone =
    STAGE_PALETTE[Math.max(0, (currentTopic.stageNumber || 1) - 1) % STAGE_PALETTE.length];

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
    <div className="space-y-4 module-reader-root" data-phase-tone={heroTone}>
      {/* Single Sticky Studio Top Bar */}
      <StudioTopBar
        onBack={() => onBack?.()}
        backLabel="Kembali ke daftar modul"
        centerSlot={
          <button
            type="button"
            onClick={() => setIsModuleSelectorOpen(true)}
            className="flex items-center gap-1.5 px-3 min-h-[36px] rounded-full bg-[var(--ctrl)] border border-[var(--line)] text-xs font-bold text-[var(--ink)] max-w-[210px] sm:max-w-xs"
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
              "w-9 h-9 rounded-full flex items-center justify-center transition-all border",
              isCurrentCompleted
                ? "gm-done-btn"
                : "bg-[var(--ctrl)] border-[var(--line)] text-[var(--mut)]",
            )}
          >
            <CheckCircle2 className="w-4 h-4" />
          </button>
        }
      />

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
        </div>

        {((currentTopic.goldenRules && currentTopic.goldenRules.length > 0) ||
          currentTopic.mentalModelIntro) && (
          <div className="pt-1 space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              {currentTopic.goldenRules && currentTopic.goldenRules.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setShowGoldenRules((v) => !v);
                    setShowModuleOverview(false);
                  }}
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
              )}

              {currentTopic.mentalModelIntro && (
                <button
                  type="button"
                  onClick={() => {
                    setShowModuleOverview((v) => !v);
                    setShowGoldenRules(false);
                  }}
                  aria-expanded={showModuleOverview}
                  className="px-3 min-h-[34px] rounded-full bg-black/25 border border-white/15 text-[11.5px] font-bold text-white inline-flex items-center gap-1.5"
                >
                  <span>Gambaran Modul</span>
                  {showModuleOverview ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              )}
            </div>

            {showGoldenRules && currentTopic.goldenRules && (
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

            {showModuleOverview && currentTopic.mentalModelIntro && (
              <div className="px-3.5 py-3 rounded-2xl bg-black/25 border border-white/15 text-xs leading-relaxed text-white/95 space-y-2 hero-ipa-scope">
                <RichMarkdown text={currentTopic.mentalModelIntro} className="text-white/90" />
              </div>
            )}
          </div>
        )}
      </article>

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
                  Perbandingan ungkapan yang sama dari santai hingga akademis Band 8+.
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
                    badge: "Band 6.5-7.0",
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
                <strong className="text-[var(--ink)]">Analisis Skor:</strong>{" "}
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
                  <span className="text-[var(--mut)]">{currentTopic.examBridge.scoringImpact}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: KUIS & BEDAH KALIMAT */}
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

              {quizFinished && quizScore && (
                <div className={clsx("p-5 rounded-[24px] sol", heroTone, "space-y-3.5")}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-black/25 flex items-center justify-center shrink-0">
                      <Trophy className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-white/80 m-0">
                        Hasil Latihan Modul
                      </p>
                      <h3 className="font-bold text-xl m-0 text-white">
                        {quizScore.correct} / {quizScore.total} Benar ({quizScore.pct}%)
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
                      <span>Ulangi Kuis</span>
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
              )}
            </div>
          )}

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
                          <span className="text-[11px] font-bold text-[var(--mut)]">
                            Kasus #{idx + 1} · {task.flawLocation}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedFixes((prev) => ({
                                ...prev,
                                [task.id]: !prev[task.id],
                              }))
                            }
                            className="px-3 min-h-[34px] rounded-full bg-[var(--cta)] text-[var(--ctat)] text-[11px] font-bold shrink-0"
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
                                    ? "gm-pill-active"
                                    : "apple-card border-[var(--line)] text-[var(--ink)]",
                                )}
                              >
                                {word}
                              </button>
                            );
                          })}
                        </div>

                        {revealed && (
                          <div className="p-3 rounded-2xl apple-card space-y-1.5 text-xs">
                            <strong className="gm-accent-text text-sm block">
                              ✓ {renderInlineMarkdown(task.correctedSentence)}
                            </strong>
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

          <div className="studio-bottombar">
            <button
              type="button"
              onClick={() => prevTopic && handleSelectTopic(prevTopic.id)}
              disabled={!prevTopic}
              className="px-4 min-h-[44px] rounded-2xl apple-sub-box text-xs font-bold text-[var(--ink)] inline-flex items-center gap-1 disabled:opacity-35"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Modul Prev</span>
            </button>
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
  );
}
