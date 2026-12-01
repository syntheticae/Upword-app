import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import confetti from "canvas-confetti";
import { getLessonBySlug } from "@/data/tracks";
import { progressRepository } from "@/services/storage";
import { recordMistakes } from "@/lib/mistakeBankService";
import { completeDailyMissionByAction } from "@/lib/dailyMissions";
import { triggerSelectionHaptic, triggerSuccessHaptic } from "@/lib/haptics";
import { SheetPortal } from "@/components/SheetPortal";
import { StudioTopBar } from "@/components/ui/StudioTopBar";
import { FormulaDisplay, RichMarkdown, renderInlineMarkdown } from "@/components/ui/RichMarkdown";
import { MultipleChoice } from "@/components/exercises/MultipleChoice";
import { FillInBlank } from "@/components/exercises/FillInBlank";
import { MatchingPairs } from "@/components/exercises/MatchingPairs";
import { ShadowingPlayer } from "@/components/exercises/ShadowingPlayer";
import { WritingRubric } from "@/components/exercises/WritingRubric";
import type { AttemptRecord } from "@/types";
import { clsx } from "clsx";

type LessonViewTab = "content" | "practice" | "summary";

const STAGE_PALETTE = ["c-rose", "c-dune", "c-mauve", "c-graphite", "c-crimson"] as const;
type HeroTone = (typeof STAGE_PALETTE)[number];

function resolveTrackHeroTone(category?: string): HeroTone {
  switch (category) {
    case "pronunciation":
    case "conversation":
      return "c-rose";
    case "vocabulary":
      return "c-dune";
    case "reading-writing":
    case "reading":
    case "writing":
      return "c-mauve";
    case "ielts":
      return "c-crimson";
    case "toefl":
      return "c-graphite";
    case "toefl-itp":
    case "grammar":
      return "c-dune";
    default:
      return STAGE_PALETTE[0];
  }
}

export function LessonView({
  trackSlug,
  lessonSlug,
  onBack,
  onRecordAttempt,
  onSelectLesson,
}: {
  trackSlug: string;
  lessonSlug: string;
  hideTopBack?: boolean;
  onBack?: () => void;
  onRecordAttempt?: (attempt: Omit<AttemptRecord, "id" | "created_at">) => void;
  onSelectLesson?: (nextTrackSlug: string, nextLessonSlug: string) => void;
}) {
  const [activeTab, setActiveTab] = useState<LessonViewTab>("content");
  const [isCompleted, setIsCompleted] = useState(false);
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([]);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showTranslations, setShowTranslations] = useState(true);
  const [showObjectives, setShowObjectives] = useState(true);
  const [isUnitSelectorOpen, setIsUnitSelectorOpen] = useState(false);
  const [completedExercises, setCompletedExercises] = useState<Record<string, boolean>>({});
  const [correctExercises, setCorrectExercises] = useState<Record<string, boolean>>({});
  const [practiceResetSeed, setPracticeResetSeed] = useState(0);
  const sessionRecordedRef = useRef(false);

  const lessonData = getLessonBySlug(trackSlug, lessonSlug);

  const currentLessonIndex = useMemo(() => {
    if (!lessonData) return 0;
    const idx = lessonData.track.lessons.findIndex((l) => l.id === lessonData.lesson.id);
    return idx >= 0 ? idx : 0;
  }, [lessonData]);

  const prevLesson =
    lessonData && currentLessonIndex > 0
      ? lessonData.track.lessons[currentLessonIndex - 1]
      : null;

  const nextLesson =
    lessonData && currentLessonIndex < lessonData.track.lessons.length - 1
      ? lessonData.track.lessons[currentLessonIndex + 1]
      : null;

  const handleSelectUnit = useCallback(
    (targetLessonSlug: string) => {
      if (!lessonData) return;
      void triggerSelectionHaptic();
      window.scrollTo({ top: 0, behavior: "smooth" });
      onSelectLesson?.(lessonData.track.slug, targetLessonSlug);
    },
    [lessonData, onSelectLesson],
  );

  useEffect(() => {
    setActiveTab("content");
    setCompletedExercises({});
    setCorrectExercises({});
    sessionRecordedRef.current = false;
    if (lessonData?.lesson) {
      progressRepository.getProgress().then((data) => {
        const doneIds = data.completedLessons ?? [];
        setCompletedLessonIds(doneIds);
        setIsCompleted(doneIds.includes(lessonData.lesson.id));
        setIsBookmarked((data.bookmarkedLessons ?? []).includes(lessonData.lesson.id));
      });
    }
  }, [lessonData?.lesson.id]);

  if (!lessonData) {
    return (
      <div className="p-8 text-center space-y-4 max-w-md mx-auto rounded-3xl apple-card">
        <p className="text-sm text-[var(--mut)]">Pelajaran tidak ditemukan.</p>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-5 min-h-[44px] rounded-full text-xs bg-[var(--cta)] text-[var(--ctat)] font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Kurikulum</span>
        </button>
      </div>
    );
  }

  const { track, lesson, exercises } = lessonData;
  const heroTone = resolveTrackHeroTone(track.category);
  const doneCount = Object.keys(completedExercises).length;
  const correctCount = Object.values(correctExercises).filter(Boolean).length;
  const allExercisesDone = exercises.length > 0 && doneCount >= exercises.length;
  const practiceScorePct =
    exercises.length > 0 ? Math.round((correctCount / exercises.length) * 100) : 0;

  const handleMarkComplete = async () => {
    void triggerSuccessHaptic();
    const updated = await progressRepository.markLessonComplete(lesson.id);
    completeDailyMissionByAction("modules");
    setCompletedLessonIds(updated.completedLessons ?? []);
    setIsCompleted(true);

    if (!sessionRecordedRef.current) {
      sessionRecordedRef.current = true;
      const totalQ = Math.max(1, exercises.length);
      const answeredCount = Object.keys(completedExercises).length;
      const rightCount = Object.values(correctExercises).filter(Boolean).length;
      const pct =
        exercises.length > 0 && answeredCount > 0
          ? Math.round((rightCount / Math.max(1, answeredCount)) * 100)
          : 100;
      onRecordAttempt?.({
        attempt_type: "exercise",
        subject_category: `${track.title}: ${lesson.title}`,
        score: pct,
        total_questions: totalQ,
        correct_answers: exercises.length > 0 && answeredCount > 0 ? rightCount : totalQ,
        time_taken_seconds: Math.max(60, lesson.readTimeMin * 45),
      });
    }

    confetti({ particleCount: 70, spread: 65, origin: { y: 0.6 } });
  };

  const handleToggleBookmark = async () => {
    void triggerSelectionHaptic();
    const res = await progressRepository.toggleBookmark(lesson.id);
    setIsBookmarked(res);
  };

  const handleExerciseResult = async (
    exId: string,
    isCorrect: boolean,
    mistakePayload?: {
      question: string;
      correctAnswer: string;
      userAnswer?: string;
      explanation?: string;
      options?: string[];
    },
  ) => {
    if (isCorrect) void triggerSuccessHaptic();
    else void triggerSelectionHaptic();

    const nextCompleted = { ...completedExercises, [exId]: true };
    const nextCorrect = { ...correctExercises, [exId]: isCorrect };
    setCompletedExercises(nextCompleted);
    setCorrectExercises(nextCorrect);

    if (!isCorrect && mistakePayload) {
      recordMistakes([
        {
          id: `${lesson.id}-${exId}`,
          sourceType: "lesson",
          question: mistakePayload.question,
          options: mistakePayload.options,
          correctAnswer: mistakePayload.correctAnswer,
          userAnswer: mistakePayload.userAnswer,
          explanation: mistakePayload.explanation,
          ruleCategory: `${track.title}: ${lesson.title}`,
        },
      ]);
    }

    const allDone = exercises.length > 0 && exercises.every((ex) => nextCompleted[ex.id]);
    if (allDone && !sessionRecordedRef.current) {
      sessionRecordedRef.current = true;
      const rightCount = exercises.filter((ex) => nextCorrect[ex.id]).length;
      const pct = Math.round((rightCount / exercises.length) * 100);
      onRecordAttempt?.({
        attempt_type: "exercise",
        subject_category: `${track.title}: ${lesson.title}`,
        score: pct,
        total_questions: exercises.length,
        correct_answers: rightCount,
        time_taken_seconds: Math.max(60, exercises.length * 30),
      });
      if (pct >= 60 && !isCompleted) {
        const updated = await progressRepository.markLessonComplete(lesson.id);
        completeDailyMissionByAction("modules");
        setCompletedLessonIds(updated.completedLessons ?? []);
        setIsCompleted(true);
      }
    }
  };

  const handleResetPractice = () => {
    void triggerSelectionHaptic();
    setCompletedExercises({});
    setCorrectExercises({});
    sessionRecordedRef.current = false;
    setPracticeResetSeed((s) => s + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const tabItems: Array<{ id: LessonViewTab; label: string }> = [
    { id: "content", label: `Materi (${lesson.sections.length})` },
    { id: "practice", label: `Latihan (${doneCount}/${exercises.length})` },
    { id: "summary", label: "Rangkuman" },
  ];
  const activeTabIdx = Math.max(
    0,
    tabItems.findIndex((t) => t.id === activeTab),
  );

  return (
    <div className="module-reader-root" data-phase-tone={heroTone}>
      <StudioTopBar
        onBack={() => onBack?.()}
        backLabel="Kembali ke daftar jalur"
        centerSlot={
          <div className="inline-flex items-center gap-0.5 p-0.5 rounded-full bg-[var(--ctrl)] border border-[var(--line)] max-w-full">
            <button
              type="button"
              onClick={() => prevLesson && handleSelectUnit(prevLesson.slug)}
              disabled={!prevLesson}
              className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--ink)] disabled:opacity-30 shrink-0"
              aria-label="Unit sebelumnya"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsUnitSelectorOpen(true)}
              className="inline-flex items-center gap-1 px-2 h-8 rounded-full text-xs font-bold text-[var(--ink)] min-w-0"
              aria-label={`Pilih unit ${track.title} (${currentLessonIndex + 1} dari ${track.lessons.length})`}
            >
              <span className="truncate">
                Unit {currentLessonIndex + 1}/{track.lessons.length}
              </span>
              <ChevronDown className="w-3.5 h-3.5 shrink-0 opacity-70" />
            </button>
            <button
              type="button"
              onClick={() => nextLesson && handleSelectUnit(nextLesson.slug)}
              disabled={!nextLesson}
              className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--ink)] disabled:opacity-30 shrink-0"
              aria-label="Unit selanjutnya"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        }
        rightSlot={
          <>
            <button
              type="button"
              onClick={() => void handleToggleBookmark()}
              aria-label={isBookmarked ? "Hapus simpanan unit" : "Simpan unit"}
              aria-pressed={isBookmarked}
              className={clsx(
                "w-[38px] h-[38px] rounded-full flex items-center justify-center transition-all border shrink-0",
                isBookmarked
                  ? "gm-done-btn"
                  : "bg-[var(--ctrl)] border-[var(--line)] text-[var(--mut)]",
              )}
            >
              <Bookmark className="w-4 h-4" fill={isBookmarked ? "currentColor" : "none"} />
            </button>
            <button
              type="button"
              onClick={() => void handleMarkComplete()}
              aria-label={isCompleted ? "Unit selesai" : "Tandai unit selesai"}
              aria-pressed={isCompleted}
              className={clsx(
                "w-[38px] h-[38px] rounded-full flex items-center justify-center transition-all border shrink-0",
                isCompleted
                  ? "gm-done-btn"
                  : "bg-[var(--ctrl)] border-[var(--line)] text-[var(--mut)]",
              )}
            >
              <CheckCircle2 className="w-4 h-4" />
            </button>
          </>
        }
      />

      <div className="space-y-4">
        {/* Jewel Liquid Glass Lesson Hero Card */}
        <article className={clsx("sol", heroTone, "p-5 rounded-[24px] space-y-3")}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="chip" style={{ fontSize: 11 }}>
                {track.badgeText}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-black/25 border border-white/15 text-[11px] font-semibold text-white">
                {lesson.difficulty}
              </span>
              <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-white/85 px-1">
                <Clock className="w-3 h-3" />
                ~{lesson.readTimeMin} mnt
              </span>
            </div>

            {activeTab === "content" && (
              <button
                type="button"
                onClick={() => setShowTranslations((v) => !v)}
                className={clsx(
                  "px-3 min-h-[34px] rounded-full text-[11px] font-bold border transition-all",
                  showTranslations
                    ? "bg-white text-[#09090b] border-transparent"
                    : "bg-black/25 border-white/20 text-white",
                )}
              >
                {showTranslations ? "Arti ID: Aktif" : "Arti ID: Off"}
              </button>
            )}
          </div>

          <div className="hero-ipa-scope space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-white/80 m-0">
              {track.title} · Unit {currentLessonIndex + 1} dari {track.lessons.length}
            </p>
            <h1 className="text-xl sm:text-2xl font-bold leading-snug text-white m-0">
              {lesson.title}
            </h1>
            <RichMarkdown
              text={lesson.summary}
              className="!text-xs sm:!text-sm leading-relaxed text-white/90"
            />
          </div>

          {lesson.objectives && lesson.objectives.length > 0 && (
            <div className="pt-2 border-t border-white/15 space-y-2 hero-ipa-scope">
              <button
                type="button"
                onClick={() => setShowObjectives((v) => !v)}
                aria-expanded={showObjectives}
                className="px-3 min-h-[34px] rounded-full bg-black/25 border border-white/15 text-[11px] font-bold text-white inline-flex items-center gap-1.5"
              >
                <Sparkles className="w-3 h-3" />
                <span>Target Pembelajaran ({lesson.objectives.length})</span>
                {showObjectives ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>

              {showObjectives && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {lesson.objectives.map((obj, oIdx) => (
                    <div
                      key={oIdx}
                      className="px-3 py-2.5 rounded-2xl bg-black/25 border border-white/15 text-xs leading-relaxed text-white flex items-start gap-2"
                    >
                      <span className="font-bold shrink-0 mt-0.5">✓</span>
                      <span>{renderInlineMarkdown(obj)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </article>

        {/* 3-Way Segmented Switch */}
        <div
          className="sf seg"
          role="tablist"
          aria-label="Bagian materi unit"
          style={{ "--s": activeTabIdx, "--n": 3, margin: "6px 0" } as React.CSSProperties}
        >
          <span className="th" aria-hidden="true" />
          {tabItems.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={activeTab === tab.id ? "on" : undefined}
              onClick={() => {
                setActiveTab(tab.id);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-8 space-y-4">
            {/* TAB 1: MATERI */}
            {activeTab === "content" && (
              <div className="space-y-4">
                {lesson.sections.map((section, sIdx) => {
                  const hasMultiFormula = Boolean(
                    section.ruleBox?.formula && /\s+\|\s+/.test(section.ruleBox.formula.trim()),
                  );
                  return (
                    <article
                      key={section.id}
                      className="p-4 sm:p-5 rounded-[24px] apple-card space-y-4"
                    >
                      <div className="flex items-center gap-2.5 pb-3 border-b border-[var(--line)]">
                        <span className="gm-step-pill shrink-0">
                          {section.badge || String(sIdx + 1).padStart(2, "0")}
                        </span>
                        <h3 className="text-base sm:text-lg font-bold text-[var(--ink)] m-0 leading-snug">
                          {renderInlineMarkdown(section.title)}
                        </h3>
                      </div>

                      <RichMarkdown text={section.content} className="text-[var(--text-secondary)]" />

                      {section.ruleBox && (
                        <div className="p-4 rounded-2xl apple-sub-box border border-[var(--line)] space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="eyebrow">Pola &amp; Rumus Utama</span>
                            {hasMultiFormula && (
                              <span className="text-[11px] font-bold gm-accent-text">
                                Ketuk kotak untuk fokus
                              </span>
                            )}
                          </div>
                          <FormulaDisplay text={section.ruleBox.formula} interactiveMatrix />
                          {section.ruleBox.explanation && (
                            <RichMarkdown
                              text={section.ruleBox.explanation}
                              className="!text-xs text-[var(--mut)]"
                            />
                          )}
                          {section.ruleBox.pitfall && (
                            <div className="p-3 rounded-xl bg-[var(--ao-error-bg)] border border-[var(--ao-error-border)] flex items-start gap-2.5 text-xs text-[var(--ink)]">
                              <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                              <div className="space-y-0.5 min-w-0">
                                <span className="font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider text-[10.5px] block">
                                  Watch Out! Jebakan Umum
                                </span>
                                <RichMarkdown
                                  text={section.ruleBox.pitfall}
                                  className="!text-xs text-[var(--ink)]"
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {section.examples && section.examples.length > 0 && (
                        <div className="space-y-2">
                          <span className="eyebrow block">Contoh Kalimat</span>
                          <div className="space-y-2">
                            {section.examples.map((ex, i) => (
                              <div
                                key={i}
                                className={clsx(
                                  "p-3.5 rounded-2xl space-y-1",
                                  ex.isCorrect === false
                                    ? "bg-[var(--ao-error-bg)] border border-[var(--ao-error-border)]"
                                    : "apple-sub-box",
                                )}
                              >
                                <p
                                  className={clsx(
                                    "text-xs sm:text-sm font-semibold text-[var(--ink)] m-0 leading-snug",
                                    ex.isCorrect === false && "line-through opacity-85",
                                  )}
                                >
                                  {renderInlineMarkdown(ex.sentence)}
                                </p>
                                {showTranslations && ex.translation && (
                                  <p className="text-xs text-[var(--mut)] m-0">
                                    {renderInlineMarkdown(ex.translation)}
                                  </p>
                                )}
                                {ex.explanation && (
                                  <RichMarkdown
                                    text={ex.explanation}
                                    className="!text-[11.5px] text-[var(--text-tertiary)] pt-0.5"
                                  />
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {section.callout && (
                        <div
                          className={clsx(
                            "p-4 rounded-2xl flex items-start gap-3 text-xs sm:text-sm",
                            section.callout.type === "warning"
                              ? "bg-[var(--ao-error-bg)] border border-[var(--ao-error-border)] text-[var(--ink)]"
                              : section.callout.type === "tip" || section.callout.type === "exam-tip"
                                ? "gm-callout text-[var(--ink)]"
                                : "apple-sub-box border border-[var(--line-strong)] text-[var(--ink)]",
                          )}
                        >
                          {section.callout.type === "warning" ? (
                            <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                          ) : section.callout.type === "exam-tip" ? (
                            <Award className="w-4 h-4 gm-accent-text shrink-0 mt-0.5" />
                          ) : section.callout.type === "tip" ? (
                            <Sparkles className="w-4 h-4 gm-accent-text shrink-0 mt-0.5" />
                          ) : (
                            <Lightbulb className="w-4 h-4 gm-accent-text shrink-0 mt-0.5" />
                          )}
                          <div className="space-y-1 min-w-0 flex-1">
                            <h4 className="font-bold text-xs sm:text-sm text-[var(--ink)] m-0">
                              {renderInlineMarkdown(section.callout.title)}
                            </h4>
                            <RichMarkdown
                              text={section.callout.text}
                              className="!text-xs sm:!text-sm text-[var(--mut)]"
                            />
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}

                {exercises.length > 0 && (
                  <div className="p-5 rounded-[24px] apple-card flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <h4 className="text-base font-bold text-[var(--ink)] m-0">
                        Siap Uji Pemahaman Unit Ini?
                      </h4>
                      <p className="text-xs text-[var(--mut)] m-0 mt-1">
                        Kerjakan {exercises.length} latihan interaktif untuk mengunci materi dan mencatat evaluasi otomatis.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab("practice");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="px-5 min-h-[44px] rounded-full text-xs font-bold gm-cta-grad flex items-center gap-2 shrink-0 tactile-btn"
                    >
                      <span>Mulai Latihan ({exercises.length})</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: LATIHAN */}
            {activeTab === "practice" && (
              <div className="space-y-4">
                {exercises.length === 0 ? (
                  <div className="p-10 text-center rounded-[24px] apple-card">
                    <p className="text-sm text-[var(--mut)] m-0">
                      Latihan untuk unit ini sedang disiapkan.
                    </p>
                  </div>
                ) : (
                  <>
                    {exercises.map((exercise, idx) => {
                      const isDone = Boolean(completedExercises[exercise.id]);
                      const isRight = Boolean(correctExercises[exercise.id]);
                      return (
                        <div
                          key={`${exercise.id}-${practiceResetSeed}`}
                          className="p-4 sm:p-5 rounded-[24px] apple-card space-y-4"
                        >
                          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--line)]">
                            <span className="px-2.5 py-0.5 rounded-full apple-sub-box text-[11px] font-bold text-[var(--ink)]">
                              Soal {idx + 1} dari {exercises.length}
                            </span>
                            {isDone && (
                              <span
                                className={clsx(
                                  "text-[11px] font-bold px-2.5 py-0.5 rounded-full",
                                  isRight
                                    ? "gm-pill-active"
                                    : "apple-sub-box text-[var(--mut)] border border-[var(--line)]",
                                )}
                              >
                                {isRight ? "✓ Tepat" : "Masuk Mistake Review"}
                              </span>
                            )}
                          </div>

                          {exercise.type === "multiple-choice" && (
                            <MultipleChoice
                              exercise={exercise}
                              onAnswerSelected={(isCorrect, selectedId) => {
                                const correctOpt = exercise.options.find(
                                  (o) => o.id === exercise.correctAnswerId,
                                );
                                const selectedOpt = exercise.options.find(
                                  (o) => o.id === selectedId,
                                );
                                void handleExerciseResult(exercise.id, isCorrect, {
                                  question: exercise.question,
                                  options: exercise.options.map((o) => o.text),
                                  correctAnswer: correctOpt?.text || "",
                                  userAnswer: selectedOpt?.text,
                                  explanation: correctOpt?.explanation || exercise.grammarTip,
                                });
                              }}
                            />
                          )}

                          {exercise.type === "fill-blank" && (
                            <FillInBlank
                              exercise={exercise}
                              onAnswerChecked={(isCorrect) => {
                                void handleExerciseResult(exercise.id, isCorrect, {
                                  question: exercise.sentence,
                                  correctAnswer: exercise.targets
                                    .map((t) => t.correctAnswers[0])
                                    .join(" / "),
                                  explanation: exercise.explanation,
                                });
                              }}
                            />
                          )}

                          {exercise.type === "matching" && (
                            <MatchingPairs
                              exercise={exercise}
                              onAnswerChecked={(isCorrect) => {
                                void handleExerciseResult(exercise.id, isCorrect, {
                                  question: exercise.instruction,
                                  correctAnswer: exercise.pairs
                                    .map((p) => `${p.left} -> ${p.right}`)
                                    .join("; "),
                                  explanation: exercise.explanation,
                                });
                              }}
                            />
                          )}

                          {exercise.type === "shadowing" && (
                            <ShadowingPlayer
                              exercise={exercise}
                              onCompleted={() => {
                                void handleExerciseResult(exercise.id, true);
                              }}
                            />
                          )}

                          {exercise.type === "writing-rubric" && (
                            <WritingRubric
                              exercise={exercise}
                              onSubmitted={(score, meta) => {
                                void handleExerciseResult(exercise.id, true);
                                const maxScale = exercise.taskType.startsWith("TOEFL") ? 5 : 9;
                                const pct = Math.min(
                                  100,
                                  Math.max(20, Math.round((score / maxScale) * 100)),
                                );
                                onRecordAttempt?.({
                                  attempt_type: "exercise",
                                  subject_category: `${track.title}: ${exercise.title}`,
                                  score: pct,
                                  total_questions: exercise.criteria.length,
                                  correct_answers: Math.round(
                                    (pct / 100) * exercise.criteria.length,
                                  ),
                                  time_taken_seconds: meta?.timeSpentSeconds || 60,
                                  band_or_cefr: exercise.taskType.startsWith("TOEFL")
                                    ? `Score ${score.toFixed(1)}/5`
                                    : `Band ${score.toFixed(1)}`,
                                });
                              }}
                            />
                          )}
                        </div>
                      );
                    })}

                    {allExercisesDone && (
                      <div className={clsx("p-5 rounded-[24px] sol", heroTone, "space-y-3.5")}>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-black/25 flex items-center justify-center shrink-0">
                            <Trophy className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-white/80 m-0">
                              Hasil Latihan Unit
                            </p>
                            <h3 className="font-bold text-xl m-0 text-white">
                              {correctCount} / {exercises.length} Tepat ({practiceScorePct}%)
                            </h3>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={handleResetPractice}
                            className="px-4 min-h-[44px] rounded-full bg-black/25 border border-white/15 text-white text-xs font-bold inline-flex items-center gap-1.5"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Ulangi Latihan</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveTab("summary");
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            }}
                            className="px-4 min-h-[44px] rounded-full bg-white text-[#09090b] text-xs font-bold inline-flex items-center gap-1.5"
                          >
                            <span>Buka Rangkuman Inti</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}

            {/* TAB 3: RANGKUMAN */}
            {activeTab === "summary" && (
              <div className="space-y-4">
                <div className="p-4 sm:p-5 rounded-[24px] apple-card space-y-4">
                  <div className="space-y-1 pb-3 border-b border-[var(--line)]">
                    <span className="eyebrow gm-accent-text block">Intisari Eksekutif</span>
                    <h3 className="text-lg font-bold text-[var(--ink)] m-0">
                      Poin Kunci yang Wajib Dikuasai
                    </h3>
                  </div>
                  <ul className="space-y-2.5 m-0 p-0 list-none">
                    {lesson.keyTakeaways.map((point, idx) => (
                      <li
                        key={idx}
                        className="p-3.5 rounded-2xl apple-sub-box flex items-start gap-3 text-sm text-[var(--ink)]"
                      >
                        <span className="gm-step-pill shrink-0 mt-0.5">{idx + 1}</span>
                        <div className="min-w-0 flex-1">
                          <RichMarkdown text={point} className="text-[var(--ink)]" />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {!isCompleted && (
                  <div className="p-5 rounded-[24px] apple-card flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <h4 className="text-base font-bold text-[var(--ink)] m-0">
                        Tandai Unit Ini Selesai
                      </h4>
                      <p className="text-xs text-[var(--mut)] m-0 mt-1">
                        Simpan progres belajar unit ini ke Study Vault dan lanjut ke unit berikutnya.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleMarkComplete()}
                      className="px-5 min-h-[44px] rounded-full gm-cta-grad text-xs font-bold inline-flex items-center gap-2 shrink-0 tactile-btn"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Tandai Selesai</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Strictly Track-Scoped Mobile Safe-Area Bottom Navigation */}
            <div className="studio-bottombar">
              {prevLesson ? (
                <button
                  type="button"
                  onClick={() => handleSelectUnit(prevLesson.slug)}
                  className="px-4 min-h-[44px] rounded-2xl text-xs flex items-center gap-1.5 apple-sub-box text-[var(--ink)] font-bold tactile-btn shrink-0"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Sebelumnya</span>
                </button>
              ) : null}

              {nextLesson ? (
                <button
                  type="button"
                  onClick={() => handleSelectUnit(nextLesson.slug)}
                  className="flex-1 px-5 min-h-[44px] rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 gm-cta-grad tactile-btn min-w-0"
                >
                  <span className="truncate">Unit Berikutnya</span>
                  <ChevronRight className="w-4 h-4 shrink-0" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onBack}
                  className="flex-1 px-5 min-h-[44px] rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 gm-cta-grad tactile-btn"
                >
                  <span>Selesai Jalur</span>
                  <CheckCircle2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Desktop Track Index Sidebar */}
          <div className="hidden lg:block lg:col-span-4 sticky top-20 space-y-4">
            <div className="p-5 rounded-3xl apple-card space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--line)]">
                <span className="eyebrow">Daftar Unit Jalur</span>
                <span className="text-xs font-bold text-[var(--ink)]">
                  {track.lessons.length} Unit
                </span>
              </div>
              <div className="space-y-1.5 max-h-[60vh] overflow-y-auto pr-1 no-scrollbar">
                {track.lessons.map((item, idx) => {
                  const isCurrent = item.id === lesson.id;
                  const isUnitDone = completedLessonIds.includes(item.id);
                  return (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => handleSelectUnit(item.slug)}
                      className={clsx(
                        "block w-full text-left p-3 rounded-2xl text-xs transition-all border tactile-btn",
                        isCurrent
                          ? "gm-pill-active font-bold border-transparent"
                          : "apple-sub-box border-[var(--line)] text-[var(--ink)]",
                      )}
                    >
                      <div className="flex items-center justify-between mb-1 opacity-80">
                        <span>{String(idx + 1).padStart(2, "0")}</span>
                        <span className="inline-flex items-center gap-1">
                          <span>{item.readTimeMin}m</span>
                          {isUnitDone && (
                            <CheckCircle2
                              className={clsx(
                                "w-3.5 h-3.5",
                                isCurrent ? "text-white" : "gm-accent-text",
                              )}
                            />
                          )}
                        </span>
                      </div>
                      <span className="line-clamp-2 font-semibold text-xs leading-snug">
                        {item.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Track Unit Picker Bottom Sheet */}
      {isUnitSelectorOpen && (
        <SheetPortal>
          <div
            className="shade"
            onClick={() => setIsUnitSelectorOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`Daftar Unit ${track.title}`}
          >
            <div className="sheet" onClick={(e) => e.stopPropagation()}>
              <div className="sheet-handle" aria-hidden="true" />
              <div className="between" style={{ alignItems: "center", marginBottom: 14 }}>
                <div className="min-w-0">
                  <span className="eyebrow">{track.badgeText}</span>
                  <h2 style={{ margin: "2px 0 0", fontSize: 18, fontWeight: 700 }}>
                    {track.title} ({track.lessons.length} Unit)
                  </h2>
                </div>
                <button
                  type="button"
                  className="sf round"
                  aria-label="Tutup daftar unit"
                  onClick={() => setIsUnitSelectorOpen(false)}
                >
                  <X className="i" />
                </button>
              </div>
              <div className="space-y-2 max-h-[58vh] overflow-y-auto no-scrollbar">
                {track.lessons.map((item, idx) => {
                  const isCurrent = item.id === lesson.id;
                  const isUnitDone = completedLessonIds.includes(item.id);
                  return (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => {
                        setIsUnitSelectorOpen(false);
                        handleSelectUnit(item.slug);
                      }}
                      className={clsx(
                        "w-full text-left p-3.5 min-h-[52px] rounded-2xl text-xs transition-all border flex items-center justify-between gap-3",
                        isCurrent
                          ? "gm-pill-active font-bold border-transparent"
                          : "apple-sub-box border-[var(--line)] text-[var(--ink)]",
                      )}
                    >
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex items-center gap-2 opacity-80 text-[11px]">
                          <span>Unit {String(idx + 1).padStart(2, "0")}</span>
                          <span>·</span>
                          <span>{item.difficulty}</span>
                          <span>·</span>
                          <span>~{item.readTimeMin} mnt</span>
                        </div>
                        <span className="font-semibold text-sm block leading-snug">
                          {item.title}
                        </span>
                      </div>
                      {isUnitDone && (
                        <CheckCircle2
                          className={clsx(
                            "w-4 h-4 shrink-0",
                            isCurrent ? "text-white" : "gm-accent-text",
                          )}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </SheetPortal>
      )}
    </div>
  );
}
