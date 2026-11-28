import React, { useState, useEffect, useMemo } from "react";
import {
  AlertTriangle,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  GitBranch,
  RotateCcw,
  Sparkles,
  Stethoscope,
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
import { SheetPortal } from "@/components/SheetPortal";
import { useAppStore } from "@/stores/useAppStore";
import type { AttemptRecord } from "@/types";
import { clsx } from "clsx";

interface ModulesViewProps {
  initialTopicId?: string;
  onTopicChange?: (topicId: string) => void;
  onRecordAttempt?: (attempt: Omit<AttemptRecord, "id" | "created_at">) => void;
}

type ModuleViewTab = "quick" | "logic" | "practice";

const STAGE_PALETTE = ["c-crimson", "c-dune", "c-mauve", "c-rose", "c-graphite"] as const;

export function ModulesView({
  initialTopicId,
  onTopicChange,
  onRecordAttempt,
}: ModulesViewProps) {
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    initialTopicId || "modul-00a-alphabet-phonetics",
  );
  const [completedTopicIds, setCompletedTopicIds] = useState<string[]>([]);
  const [isModuleSelectorOpen, setIsModuleSelectorOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<ModuleViewTab>("quick");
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
    setUserAnswers({});
    setSubmittedQuiz({});
    setRevealedFixes({});
    setQuizFinished(false);
  }, [selectedTopicId]);

  const handleSelectTopic = (topicId: string) => {
    setSelectedTopicId(topicId);
    setLastViewedTopicId(topicId);
    progressRepository.updateLastViewedTopic(topicId);
    if (onTopicChange) onTopicChange(topicId);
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
    const newAnswers = { ...userAnswers, [qId]: choice };
    const newSubmitted = { ...submittedQuiz, [qId]: true };
    setUserAnswers(newAnswers);
    setSubmittedQuiz(newSubmitted);

    const allQuestions = currentTopic.questions ?? [];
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

  const practiceCount =
    (currentTopic.questions?.length ?? 0) + (currentTopic.errorCorrectionTasks?.length ?? 0);

  return (
    <div className="space-y-5">
      {/* Top Floating Control Bar */}
      <div className="p-3.5 sm:p-4 rounded-[26px] apple-card flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={() => setIsModuleSelectorOpen(true)}
          className="flex items-center gap-2 px-3.5 py-2 rounded-full apple-sub-box text-xs font-semibold hover:opacity-90 transition-all truncate max-w-xs sm:max-w-md cursor-pointer"
        >
          <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-[11px] font-bold">
            Modul {String(currentTopic.moduleNumber).padStart(2, "0")}
          </span>
          <span className="truncate text-[var(--text-primary)]">{currentTopic.title}</span>
          <ChevronDown className="w-3.5 h-3.5 text-[var(--text-tertiary)] shrink-0" />
        </button>

        <div className="flex items-center gap-2 flex-wrap">
          {/* US/UK Accent Pill */}
          <div className="apple-segmented-track">
            {(["en-US", "en-GB"] as const).map((acc) => (
              <button
                key={acc}
                type="button"
                onClick={() => {
                  setDialect(acc);
                  setPreferredDialect(acc);
                }}
                className={clsx(
                  "apple-segmented-btn",
                  dialect === acc && "apple-segmented-btn-active",
                )}
              >
                {acc === "en-US" ? "US" : "UK"}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleTopicCompleted}
            className={clsx(
              "flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer",
              isCurrentCompleted
                ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                : "apple-sub-box text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
            )}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{isCurrentCompleted ? "Selesai" : "Tandai Selesai"}</span>
          </button>

          <div className="flex items-center gap-1 apple-sub-box p-1 rounded-full">
            <button
              type="button"
              onClick={() => prevTopic && handleSelectTopic(prevTopic.id)}
              disabled={!prevTopic}
              className="w-8 h-8 rounded-full disabled:opacity-30 text-[var(--text-primary)] transition-colors cursor-pointer disabled:cursor-not-allowed flex items-center justify-center"
              aria-label="Topik Sebelumnya"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-[11px] px-1.5 font-bold text-[var(--text-primary)]">
              {currentTopicIndex + 1}/{UPWORD_CURRICULUM.length}
            </span>
            <button
              type="button"
              onClick={() => nextTopic && handleSelectTopic(nextTopic.id)}
              disabled={!nextTopic}
              className="w-8 h-8 rounded-full disabled:opacity-30 text-[var(--text-primary)] transition-colors cursor-pointer disabled:cursor-not-allowed flex items-center justify-center"
              aria-label="Topik Selanjutnya"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Jewel Liquid Glass Module Hero Card */}
      <div className={clsx(heroTone, "p-6 sm:p-7 rounded-[28px] space-y-4")}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-white/15 border border-white/20 text-[11px] font-bold">
              {currentTopic.levelBadge}
            </span>
            <span className="px-3 py-1 rounded-full bg-black/15 border border-white/15 text-[11px] font-semibold inline-flex items-center gap-1">
              <Clock className="w-3 h-3" /> ~{currentTopic.estimatedMinutes} mnt
            </span>
          </div>
          <button
            type="button"
            onClick={() => speak(currentTopic.title)}
            className="px-3 py-1.5 rounded-full bg-white/15 border border-white/25 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:bg-white/25 transition"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Dengar Judul</span>
          </button>
        </div>

        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider opacity-80 mb-1">
            {currentTopic.stageName}
          </p>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold leading-tight">
            {currentTopic.title}
          </h1>
          <p className="mt-2 text-xs sm:text-sm opacity-90 leading-relaxed max-w-3xl">
            {currentTopic.subtitle}
          </p>
        </div>

        {/* Golden Rules Quick Pills */}
        {currentTopic.goldenRules && currentTopic.goldenRules.length > 0 && (
          <div className="pt-3 border-t border-white/15 space-y-2">
            <span className="text-[10.5px] font-bold uppercase tracking-wider opacity-80 inline-flex items-center gap-1.5">
              <Sparkles className="w-3 h-3" /> Aturan Emas Modul Ini
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {currentTopic.goldenRules.slice(0, 4).map((rule, rIdx) => (
                <div
                  key={rIdx}
                  className="px-3.5 py-2.5 rounded-2xl bg-black/20 border border-white/15 text-xs leading-snug"
                >
                  {rule}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 3 Fast-Comprehension Segmented Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Mode belajar modul" className="apple-segmented-track">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "quick"}
            onClick={() => setActiveTab("quick")}
            className={clsx(
              "apple-segmented-btn inline-flex items-center gap-1.5",
              activeTab === "quick" && "apple-segmented-btn-active",
            )}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>1. Inti &amp; Rumus Cepat</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "logic"}
            onClick={() => setActiveTab("logic")}
            className={clsx(
              "apple-segmented-btn inline-flex items-center gap-1.5",
              activeTab === "logic" && "apple-segmented-btn-active",
            )}
          >
            <GitBranch className="w-3.5 h-3.5" />
            <span>2. Pohon Logika &amp; Skor</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "practice"}
            onClick={() => setActiveTab("practice")}
            className={clsx(
              "apple-segmented-btn inline-flex items-center gap-1.5",
              activeTab === "practice" && "apple-segmented-btn-active",
            )}
          >
            <Stethoscope className="w-3.5 h-3.5" />
            <span>3. Kuis &amp; Bedah ({practiceCount})</span>
          </button>
        </div>

        {activeTab === "quick" && (
          <button
            type="button"
            onClick={() => setShowTranslations((v) => !v)}
            className="px-3.5 py-1.5 rounded-full apple-sub-box text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
          >
            {showTranslations ? "Sembunyikan Arti ID" : "Tampilkan Arti ID"}
          </button>
        )}
      </div>

      {/* ============================================================
          TAB 1: INTI & RUMUS CEPAT
         ============================================================ */}
      {activeTab === "quick" && (
        <div className="space-y-4">
          {currentTopic.coreConceptSummary && (
            <div className="p-5 sm:p-6 rounded-[26px] apple-card space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full apple-sub-box text-[11px] font-bold text-[var(--text-primary)]">
                <Sparkles className="w-3 h-3" /> Ringkasan Konsep 30 Detik
              </span>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">
                {currentTopic.coreConceptSummary}
              </p>
            </div>
          )}

          {currentTopic.sections.map((sec, sIdx) => (
            <div
              key={sIdx}
              className="p-5 sm:p-6 rounded-[26px] apple-card space-y-4"
            >
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-[var(--line)]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-[11px] font-bold shrink-0">
                    {sec.stepNumber}
                  </span>
                  <h3 className="text-base sm:text-lg font-serif font-bold text-[var(--text-primary)] leading-snug">
                    {sec.title || `Langkah ${sec.stepNumber}`}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => speak(sec.title || `Step ${sec.stepNumber}`)}
                  className="w-9 h-9 rounded-full apple-sub-box text-[var(--text-primary)] flex items-center justify-center shrink-0 cursor-pointer"
                  aria-label="Putar judul langkah"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              <div className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">
                {sec.explanation}
              </div>

              {sec.formula && (
                <div className="px-4 py-3 rounded-2xl apple-sub-box border border-[var(--line-strong)] text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                  <span className="px-2 py-0.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-[10px] font-bold uppercase mr-2">
                    Rumus
                  </span>
                  {sec.formula}
                </div>
              )}

              {/* Side-by-side Contrastive Card (Wrong vs Right) */}
              {sec.contrastiveAnalysis && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/25 space-y-1.5">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-600 dark:text-rose-400">
                      <XCircle className="w-3.5 h-3.5" /> Hindari (Keliru)
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] line-through decoration-rose-500/60">
                      {sec.contrastiveAnalysis.incorrectSentence}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Gunakan (Tepat)
                      </span>
                      <button
                        type="button"
                        onClick={() => speak(sec.contrastiveAnalysis!.correctSentence)}
                        className="px-2.5 py-0.5 rounded-full apple-sub-box text-[10.5px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Volume2 className="w-3 h-3" /> Dengar
                      </button>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                      {sec.contrastiveAnalysis.correctSentence}
                    </p>
                    <p className="text-[11.5px] text-[var(--text-secondary)] leading-relaxed pt-1">
                      {sec.contrastiveAnalysis.linguisticReason}
                    </p>
                  </div>
                </div>
              )}

              {/* Interactive Audio Examples */}
              {sec.examples && sec.examples.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] block">
                    Contoh Kalimat &amp; Pelafalan ({dialect === "en-GB" ? "UK" : "US"})
                  </span>
                  <div className="space-y-2">
                    {sec.examples.map((ex, exIdx) => (
                      <div
                        key={exIdx}
                        className="p-3.5 rounded-2xl apple-sub-box flex items-start justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <span className="font-semibold text-xs sm:text-sm text-[var(--text-primary)] block leading-snug">
                            {ex.sentence}
                          </span>
                          {showTranslations && (
                            <span className="text-xs text-[var(--text-secondary)] block mt-1">
                              {ex.translation}
                            </span>
                          )}
                          {ex.note && (
                            <span className="text-[11px] text-[var(--text-tertiary)] block mt-1">
                              Catatan: {ex.note}
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => speak(ex.sentence)}
                          className="w-9 h-9 rounded-full apple-card text-[var(--text-primary)] flex items-center justify-center shrink-0 cursor-pointer"
                          title="Dengarkan pengucapan kalimat"
                          aria-label={`Dengarkan ${ex.sentence}`}
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {sec.commonPitfall && (
                <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-2.5 text-xs text-[var(--text-primary)]">
                  <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong>Jebakan Umum:</strong>{" "}
                    <span className="text-[var(--text-secondary)]">{sec.commonPitfall}</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* ============================================================
          TAB 2: POHON LOGIKA & SKOR UJIAN
         ============================================================ */}
      {activeTab === "logic" && (
        <div className="space-y-4">
          {/* Register Upgrade Ladder */}
          {currentTopic.registerLadder && (
            <div className="p-5 sm:p-6 rounded-[26px] apple-card space-y-4">
              <div>
                <span className="px-3 py-1 rounded-full apple-sub-box text-[11px] font-bold text-[var(--text-primary)]">
                  Tangga Elevasi Gaya Bahasa (Band 5 → Band 8+)
                </span>
                <p className="text-xs text-[var(--text-secondary)] mt-2">
                  Bandingkan cara menyampaikan ide yang sama dari obrolan santai hingga esai IELTS/TOEFL skor tinggi.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {[
                  {
                    label: "Santai (Informal)",
                    badge: "Band 5.5",
                    text: currentTopic.registerLadder.informal,
                    cardClass: "apple-sub-box",
                  },
                  {
                    label: "Standar (Clear)",
                    badge: "Band 6.5 - 7.0",
                    text: currentTopic.registerLadder.standard,
                    cardClass: "c-graphite",
                  },
                  {
                    label: "Akademis (High)",
                    badge: "Band 8.0+",
                    text: currentTopic.registerLadder.academicHigh,
                    cardClass: "c-mauve",
                  },
                ].map((rung) => (
                  <div
                    key={rung.label}
                    className={clsx(rung.cardClass, "p-4 rounded-2xl flex flex-col justify-between gap-3")}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider opacity-80">
                          {rung.label}
                        </span>
                        <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-black/15">
                          {rung.badge}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold leading-relaxed">
                        &ldquo;{rung.text}&rdquo;
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speak(rung.text)}
                      className={clsx(
                        "self-start px-3.5 min-h-[40px] rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer",
                        rung.cardClass === "apple-sub-box"
                          ? "apple-card text-[var(--text-primary)]"
                          : "bg-white/20 text-white",
                      )}
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Dengarkan
                    </button>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-2xl apple-sub-box text-xs text-[var(--text-secondary)] leading-relaxed">
                <strong className="text-[var(--text-primary)]">Analisis Kenaikan Skor:</strong>{" "}
                {currentTopic.registerLadder.analysis}
              </div>
            </div>
          )}

          {/* Decision Tree */}
          {currentTopic.decisionTree && currentTopic.decisionTree.length > 0 && (
            <div className="p-5 sm:p-6 rounded-[26px] apple-card space-y-4">
              <h3 className="text-lg font-serif font-bold text-[var(--text-primary)]">
                Pohon Keputusan Cepat (Cara Memilih Struktur Tanpa Ragu)
              </h3>
              <div className="space-y-4">
                {currentTopic.decisionTree.map((node, nIdx) => (
                  <div key={nIdx} className="p-4 rounded-2xl apple-sub-box space-y-3">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                        {node.step}
                      </span>
                      <p className="text-sm font-bold text-[var(--text-primary)] mt-0.5">
                        {node.question}
                      </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {node.branches.map((br, bIdx) => (
                        <div key={bIdx} className="p-3.5 rounded-2xl apple-card space-y-1">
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

          {/* IELTS & TOEFL Exam Bridge */}
          {currentTopic.examBridge && (
            <div className="p-5 sm:p-6 rounded-[26px] apple-card space-y-3">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[var(--text-primary)]" />
                <h3 className="text-lg font-serif font-bold text-[var(--text-primary)]">
                  Dampak ke Skor IELTS &amp; TOEFL
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs leading-relaxed">
                <div className="p-4 rounded-2xl apple-sub-box space-y-1">
                  <strong className="text-[var(--text-primary)] block">Aplikasi IELTS</strong>
                  <span className="text-[var(--text-secondary)]">
                    {currentTopic.examBridge.ieltsApplication}
                  </span>
                </div>
                <div className="p-4 rounded-2xl apple-sub-box space-y-1">
                  <strong className="text-[var(--text-primary)] block">Aplikasi TOEFL iBT</strong>
                  <span className="text-[var(--text-secondary)]">
                    {currentTopic.examBridge.toeflApplication}
                  </span>
                </div>
                <div className="p-4 rounded-2xl apple-sub-box space-y-1">
                  <strong className="text-[var(--text-primary)] block">Dampak Penilaian</strong>
                  <span className="text-[var(--text-secondary)]">
                    {currentTopic.examBridge.scoringImpact}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          TAB 3: KUIS & BEDAH KALIMAT
         ============================================================ */}
      {activeTab === "practice" && (
        <div className="space-y-5">
          {currentTopic.questions && currentTopic.questions.length > 0 && (
            <div className="space-y-4">
              {currentTopic.questions.map((q, qIdx) => {
                const selected = userAnswers[q.id];
                const isAnswered = submittedQuiz[q.id];
                const isCorrect = selected === q.correctAnswer;

                return (
                  <div
                    key={q.id}
                    className="p-5 sm:p-6 rounded-[26px] apple-card space-y-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full apple-sub-box text-[11px] font-bold text-[var(--text-primary)]">
                        Soal {qIdx + 1} · {q.difficulty}
                      </span>
                      <div className="flex items-center gap-2">
                        {isAnswered && (
                          <span
                            className={clsx(
                              "text-xs font-bold px-3 py-1 rounded-full",
                              isCorrect
                                ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300"
                                : "bg-rose-500/20 text-rose-700 dark:text-rose-300",
                            )}
                          >
                            {isCorrect ? "✓ Benar" : "✗ Belum Tepat"}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => speak(q.question)}
                          className="w-8 h-8 rounded-full apple-sub-box flex items-center justify-center text-[var(--text-primary)] cursor-pointer"
                          aria-label="Dengarkan soal"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base font-semibold text-[var(--text-primary)] leading-snug">
                      {q.question}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt) => {
                        const isOptionSelected = selected === opt;
                        const isOptionCorrect = opt === q.correctAnswer;

                        let buttonStyle =
                          "apple-sub-box text-[var(--text-primary)] hover:opacity-90";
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
                          buttonStyle =
                            "bg-[var(--accent)] text-[var(--accent-ink)] font-bold";
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => void handleAnswerSelect(q.id, opt)}
                            disabled={isAnswered}
                            className={clsx(
                              "px-4 py-3 rounded-2xl border text-left text-xs sm:text-sm transition-all cursor-pointer disabled:cursor-default",
                              buttonStyle,
                            )}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div className="p-4 rounded-2xl apple-sub-box space-y-1 text-xs">
                        <span className="font-bold text-[var(--text-primary)] block">
                          Pembahasan ({q.ruleReference}):
                        </span>
                        <p className="text-[var(--text-secondary)] leading-relaxed">
                          {q.explanation}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}

              {quizFinished && quizScore && (
                <div className="p-5 sm:p-6 rounded-[26px] c-dune space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                      <Trophy className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider opacity-80">
                        Hasil Latihan Modul
                      </p>
                      <h3 className="font-serif font-bold text-xl">
                        {quizScore.correct} / {quizScore.total} Benar ({quizScore.pct}%)
                      </h3>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={resetQuiz}
                      className="px-4 py-2 rounded-full bg-black/20 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Coba Lagi</span>
                    </button>
                    {nextTopic && (
                      <button
                        type="button"
                        onClick={() => handleSelectTopic(nextTopic.id)}
                        className="px-4 py-2 rounded-full bg-white text-[#111216] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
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
              <div className="p-5 sm:p-6 rounded-[26px] apple-card space-y-4">
                <div>
                  <span className="px-3 py-1 rounded-full apple-sub-box text-[11px] font-bold text-[var(--text-primary)]">
                    Bedah Kalimat (Temukan &amp; Perbaiki Kesalahan)
                  </span>
                </div>

                <div className="space-y-3">
                  {currentTopic.errorCorrectionTasks.map((task, idx) => {
                    const revealed = Boolean(revealedFixes[task.id]);
                    const pickedToken = spottedTokens[task.id];
                    const words = task.flawedSentence.split(/\s+/);
                    return (
                      <div key={task.id} className="p-4 rounded-2xl apple-sub-box space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-[11px] font-bold text-[var(--text-tertiary)]">
                              Kasus #{idx + 1} · Ketuk kata yang terasa salah ({task.flawLocation})
                            </span>
                            <div className="flex flex-wrap gap-1.5 mt-2">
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
                                      "px-2.5 min-h-[38px] rounded-xl text-sm font-semibold transition-all border cursor-pointer",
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
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedFixes((prev) => ({ ...prev, [task.id]: !prev[task.id] }))
                            }
                            className="px-4 min-h-[42px] rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold shrink-0 cursor-pointer"
                          >
                            {revealed ? "Tutup" : "Periksa"}
                          </button>
                        </div>

                        {revealed && (
                          <div className="p-3.5 rounded-2xl apple-card space-y-2 text-xs">
                            <div className="flex items-center justify-between gap-2">
                              <strong className="text-emerald-700 dark:text-emerald-400 text-sm">
                                ✓ {task.correctedSentence}
                              </strong>
                              <button
                                type="button"
                                onClick={() => speak(task.correctedSentence)}
                                className="px-3 min-h-[40px] rounded-full apple-sub-box text-xs font-bold inline-flex items-center gap-1 cursor-pointer shrink-0"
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
        </div>
      )}

      {/* Bottom Module Navigation */}
      <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
        {prevTopic ? (
          <button
            type="button"
            onClick={() => handleSelectTopic(prevTopic.id)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-full apple-card text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="truncate max-w-[200px] sm:max-w-xs">{prevTopic.title}</span>
          </button>
        ) : (
          <div />
        )}

        {nextTopic && (
          <button
            type="button"
            onClick={() => handleSelectTopic(nextTopic.id)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold hover:opacity-90 transition-all cursor-pointer"
          >
            <span className="truncate max-w-[200px] sm:max-w-xs">Lanjut: {nextTopic.title}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>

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
              <div className="pb-4 border-b border-[var(--line)] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[var(--text-primary)]" aria-hidden="true" />
                  <h3 className="font-serif text-lg font-bold text-[var(--text-primary)] m-0">
                    Katalog 40 Modul Pembelajaran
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

              <div className="flex-1 overflow-y-auto pt-4 space-y-5 no-scrollbar max-h-[62vh]">
                {stageGroups.map(({ stageName, topics }, sIdx) => (
                  <div key={stageName} className="space-y-2">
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
                              "px-3.5 min-h-[46px] py-2.5 rounded-2xl border text-left text-xs transition-all flex items-center justify-between gap-2 cursor-pointer",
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
