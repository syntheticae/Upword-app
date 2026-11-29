import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
  List,
  X,
} from "lucide-react";
import confetti from "canvas-confetti";
import { getLessonBySlug } from "@/data/tracks";
import { progressRepository } from "@/services/storage";
import { recordMistakes } from "@/lib/mistakeBankService";
import { completeDailyMissionByAction } from "@/lib/dailyMissions";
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
  const [activeTab, setActiveTab] = useState<"content" | "practice" | "summary">("content");
  const [isCompleted, setIsCompleted] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showTranslations, setShowTranslations] = useState(true);
  const [tocOpen, setTocOpen] = useState(false);
  const [completedExercises, setCompletedExercises] = useState<Record<string, boolean>>({});
  const [correctExercises, setCorrectExercises] = useState<Record<string, boolean>>({});

  const lessonData = getLessonBySlug(trackSlug, lessonSlug);

  useEffect(() => {
    setActiveTab("content");
    setCompletedExercises({});
    setCorrectExercises({});
    if (lessonData?.lesson) {
      progressRepository.isLessonCompleted(lessonData.lesson.id).then(setIsCompleted);
      progressRepository.getProgress().then((data) => {
        setIsBookmarked(data.bookmarkedLessons.includes(lessonData.lesson.id));
      });
    }
  }, [lessonData]);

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
  const doneCount = Object.keys(completedExercises).length;
  const correctCount = Object.values(correctExercises).filter(Boolean).length;

  const handleMarkComplete = async () => {
    await progressRepository.markLessonComplete(lesson.id);
    completeDailyMissionByAction("modules");
    setIsCompleted(true);
    onRecordAttempt?.({
      attempt_type: "exercise",
      subject_category: `${track.title} · ${lesson.title}`,
      score:
        exercises.length > 0 && doneCount > 0
          ? Math.round((correctCount / Math.max(1, doneCount)) * 100)
          : 100,
      total_questions: Math.max(1, exercises.length),
      correct_answers:
        exercises.length > 0 && doneCount > 0 ? correctCount : Math.max(1, exercises.length),
      time_taken_seconds: Math.max(60, lesson.readTimeMin * 60),
    });
    confetti({ particleCount: 70, spread: 65, origin: { y: 0.6 } });
  };

  const handleToggleBookmark = async () => {
    const res = await progressRepository.toggleBookmark(lesson.id);
    setIsBookmarked(res);
  };

  const handleExerciseResult = (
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
    setCompletedExercises((prev) => ({ ...prev, [exId]: true }));
    setCorrectExercises((prev) => ({ ...prev, [exId]: isCorrect }));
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
          ruleCategory: lesson.title,
        },
      ]);
    }
  };

  const tabItems: Array<{ id: "content" | "practice" | "summary"; label: string }> = [
    { id: "content", label: `Materi (${lesson.sections.length})` },
    { id: "practice", label: `Latihan (${doneCount}/${exercises.length})` },
    { id: "summary", label: "Rangkuman" },
  ];
  const activeTabIdx = Math.max(
    0,
    tabItems.findIndex((t) => t.id === activeTab),
  );

  return (
    <div className="space-y-4">
      <StudioTopBar
        onBack={() => onBack?.()}
        backLabel="Kembali ke daftar jalur"
        centerSlot={
          <button
            type="button"
            onClick={() => setTocOpen(true)}
            className="flex items-center gap-1.5 px-3 min-h-[36px] rounded-full bg-[var(--ctrl)] border border-[var(--line)] text-xs font-bold text-[var(--ink)] max-w-[190px]"
            aria-label="Buka daftar isi jalur"
          >
            <List className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">
              Pelajaran {lesson.order}/{track.lessons.length}
            </span>
          </button>
        }
        rightSlot={
          <>
            <button
              type="button"
              onClick={handleToggleBookmark}
              aria-label={isBookmarked ? "Hapus simpanan pelajaran" : "Simpan pelajaran"}
              aria-pressed={isBookmarked}
              className={clsx(
                "w-9 h-9 rounded-full flex items-center justify-center border",
                isBookmarked
                  ? "bg-[var(--cta)] text-[var(--ctat)] border-transparent"
                  : "bg-[var(--ctrl)] border-[var(--line)] text-[var(--mut)]",
              )}
            >
              <Bookmark className="w-4 h-4" fill={isBookmarked ? "currentColor" : "none"} />
            </button>
            <button
              type="button"
              onClick={() => void handleMarkComplete()}
              aria-label={isCompleted ? "Pelajaran selesai" : "Tandai pelajaran selesai"}
              className={clsx(
                "w-9 h-9 rounded-full flex items-center justify-center border",
                isCompleted
                  ? "bg-emerald-500/20 text-[var(--ok)] border-emerald-500/40"
                  : "bg-[var(--ctrl)] border-[var(--line)] text-[var(--mut)]",
              )}
            >
              <CheckCircle className="w-4 h-4" />
            </button>
          </>
        }
      />

      {/* Clean Monochrome Lesson Header Card */}
      <div className="p-4 sm:p-5 rounded-3xl apple-card space-y-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="chip">{track.badgeText}</span>
          <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[var(--mut)] px-1">
            <Clock className="w-3 h-3" />
            {lesson.readTimeMin} mnt
          </span>
          {activeTab === "content" && (
            <button
              type="button"
              onClick={() => setShowTranslations((v) => !v)}
              className={clsx(
                "ml-auto px-3 min-h-[32px] rounded-full text-[11px] font-bold border",
                showTranslations
                  ? "bg-[var(--cta)] text-[var(--ctat)] border-transparent"
                  : "apple-sub-box text-[var(--mut)]",
              )}
            >
              Arti ID
            </button>
          )}
        </div>

        <h1 className="text-xl sm:text-2xl font-bold leading-snug text-[var(--ink)] m-0">
          {lesson.title}
        </h1>

        <p className="text-xs sm:text-sm leading-relaxed text-[var(--mut)] m-0">{lesson.summary}</p>
      </div>

      {/* 3-Way Segmented Switch */}
      <div
        className="sf seg"
        role="tablist"
        aria-label="Bagian materi pelajaran"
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
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-8 space-y-4">
          {activeTab === "content" && (
            <div className="space-y-4">
              <div className="p-4 sm:p-5 rounded-3xl apple-sub-box space-y-2.5">
                <span className="eyebrow block">Target Pembelajaran</span>
                <ul className="space-y-2 m-0 p-0 list-none">
                  {lesson.objectives.map((obj, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--ink)]"
                    >
                      <span className="font-bold shrink-0 text-[var(--ok)]">✓</span>
                      <span>{renderInlineMarkdown(obj)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {lesson.sections.map((section) => (
                <article
                  key={section.id}
                  className="p-4 sm:p-5 rounded-3xl apple-card space-y-4"
                >
                  <div className="space-y-1.5 pb-3 border-b border-[var(--line)]">
                    {section.badge && <span className="chip">{section.badge}</span>}
                    <h3 className="text-lg font-bold text-[var(--ink)] m-0 leading-snug">
                      {section.title}
                    </h3>
                  </div>

                  {/* Proper Markdown Parser (GFM Tables, Bold, Italic, Lists, Headings) */}
                  <RichMarkdown text={section.content} />

                  {section.ruleBox && (
                    <div className="p-4 rounded-2xl space-y-2.5 text-xs bg-[var(--ctrl)] border border-[var(--line-strong)]">
                      <span className="eyebrow block">Rumus Utama</span>
                      <FormulaDisplay text={section.ruleBox.formula} />
                      <RichMarkdown
                        text={section.ruleBox.explanation}
                        className="text-xs text-[var(--mut)]"
                      />
                      {section.ruleBox.pitfall && (
                        <div className="p-2.5 rounded-xl bg-[var(--ao-error-bg)] border border-[var(--ao-error-border)] text-xs text-[var(--ink)]">
                          <strong className="text-[var(--bad)]">Jebakan Umum: </strong>
                          {renderInlineMarkdown(section.ruleBox.pitfall)}
                        </div>
                      )}
                    </div>
                  )}

                  {section.examples && section.examples.length > 0 && (
                    <div className="space-y-2">
                      <span className="eyebrow block">Contoh Kalimat</span>
                      {section.examples.map((ex, i) => (
                        <div key={i} className="p-3.5 rounded-2xl apple-sub-box space-y-1">
                          <p className="text-sm font-semibold text-[var(--ink)] m-0 leading-snug">
                            &ldquo;{renderInlineMarkdown(ex.sentence)}&rdquo;
                          </p>
                          {showTranslations && ex.translation && (
                            <p className="text-xs text-[var(--mut)] m-0">{ex.translation}</p>
                          )}
                          {ex.explanation && (
                            <div className="pt-1">
                              <FormulaDisplay
                                text={ex.explanation}
                                className="text-xs text-[var(--mut)]"
                              />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {section.callout && (
                    <div
                      className={clsx(
                        "p-4 rounded-2xl text-xs sm:text-sm space-y-1 border",
                        section.callout.type === "warning"
                          ? "bg-[var(--ao-error-bg)] border-[var(--ao-error-border)] text-[var(--ink)]"
                          : "apple-sub-box border-[var(--line)] text-[var(--ink)]",
                      )}
                    >
                      <h4 className="font-bold m-0">{section.callout.title}</h4>
                      <RichMarkdown
                        text={section.callout.text}
                        className="text-xs sm:text-sm text-[var(--mut)]"
                      />
                    </div>
                  )}
                </article>
              ))}

              <div className="p-5 rounded-3xl apple-card flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="text-base font-bold text-[var(--ink)] m-0">
                    Siap Uji Pemahaman?
                  </h4>
                  <p className="text-xs text-[var(--mut)] m-0 mt-1">
                    Kerjakan {exercises.length} latihan interaktif untuk mengunci materi ini.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("practice");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="px-5 min-h-[44px] rounded-full text-xs font-bold bg-[var(--cta)] text-[var(--ctat)] flex items-center gap-2 shrink-0 tactile-btn"
                >
                  <span>Mulai Latihan</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {activeTab === "practice" && (
            <div className="space-y-4">
              {exercises.length === 0 ? (
                <div className="p-10 text-center rounded-3xl apple-card">
                  <p className="text-sm text-[var(--mut)] m-0">
                    Latihan untuk pelajaran ini sedang disiapkan.
                  </p>
                </div>
              ) : (
                exercises.map((exercise, idx) => (
                  <div key={exercise.id} className="p-4 sm:p-5 rounded-3xl apple-card space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-[var(--line)]">
                      <span className="eyebrow">
                        Soal {idx + 1} dari {exercises.length}
                      </span>
                      {completedExercises[exercise.id] && (
                        <span
                          className="text-xs font-bold"
                          style={{
                            color: correctExercises[exercise.id] ? "var(--ok)" : "var(--bad)",
                          }}
                        >
                          {correctExercises[exercise.id] ? "✓ Benar" : "• Masuk Ulang Salah"}
                        </span>
                      )}
                    </div>
                    {exercise.type === "multiple-choice" && (
                      <MultipleChoice
                        exercise={exercise}
                        onAnswerSelected={(isCorrect) => {
                          const correctOpt = exercise.options.find(
                            (o) => o.id === exercise.correctAnswerId,
                          );
                          handleExerciseResult(exercise.id, isCorrect, {
                            question: exercise.question,
                            options: exercise.options.map((o) => o.text),
                            correctAnswer: correctOpt?.text || "",
                            explanation: correctOpt?.explanation || exercise.grammarTip,
                          });
                        }}
                      />
                    )}
                    {exercise.type === "fill-blank" && (
                      <FillInBlank
                        exercise={exercise}
                        onAnswerChecked={(isCorrect) =>
                          handleExerciseResult(exercise.id, isCorrect, {
                            question: exercise.sentence,
                            correctAnswer: exercise.targets
                              .map((t) => t.correctAnswers[0])
                              .join(" / "),
                            explanation: exercise.explanation,
                          })
                        }
                      />
                    )}
                    {exercise.type === "matching" && (
                      <MatchingPairs
                        exercise={exercise}
                        onAnswerChecked={(isCorrect) =>
                          handleExerciseResult(exercise.id, isCorrect, {
                            question: exercise.instruction,
                            correctAnswer: exercise.pairs
                              .map((p) => `${p.left} -> ${p.right}`)
                              .join("; "),
                            explanation: exercise.explanation,
                          })
                        }
                      />
                    )}
                    {exercise.type === "shadowing" && (
                      <ShadowingPlayer
                        exercise={exercise}
                        onCompleted={() => handleExerciseResult(exercise.id, true)}
                      />
                    )}
                    {exercise.type === "writing-rubric" && (
                      <WritingRubric
                        exercise={exercise}
                        onSubmitted={(score, meta) => {
                          handleExerciseResult(exercise.id, true);
                          const maxScale = exercise.taskType.startsWith("TOEFL") ? 5 : 9;
                          const pct = Math.min(
                            100,
                            Math.max(20, Math.round((score / maxScale) * 100)),
                          );
                          onRecordAttempt?.({
                            attempt_type: "exercise",
                            subject_category: exercise.title,
                            score: pct,
                            total_questions: exercise.criteria.length,
                            correct_answers: Math.round((pct / 100) * exercise.criteria.length),
                            time_taken_seconds: meta?.timeSpentSeconds || 60,
                            band_or_cefr: exercise.taskType.startsWith("TOEFL")
                              ? `Score ${score.toFixed(1)}/5`
                              : `Band ${score.toFixed(1)}`,
                          });
                        }}
                      />
                    )}
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === "summary" && (
            <div className="p-4 sm:p-5 rounded-3xl apple-card space-y-4">
              <div className="space-y-1 pb-3 border-b border-[var(--line)]">
                <span className="eyebrow">Rangkuman Inti</span>
                <h3 className="text-lg font-bold text-[var(--ink)] m-0">
                  Poin Kunci yang Harus Diingat
                </h3>
              </div>
              <ul className="space-y-2.5 m-0 p-0 list-none">
                {lesson.keyTakeaways.map((point, idx) => (
                  <li
                    key={idx}
                    className="p-3.5 rounded-2xl apple-sub-box flex items-start gap-3 text-sm text-[var(--ink)]"
                  >
                    <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs shrink-0 mt-0.5 font-bold bg-[var(--cta)] text-[var(--ctat)]">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{renderInlineMarkdown(point)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="studio-bottombar">
            {lesson.prevLessonId ? (
              <button
                type="button"
                onClick={() => {
                  const prev = track.lessons.find((l) => l.id === lesson.prevLessonId);
                  if (prev) onSelectLesson?.(track.slug, prev.slug);
                }}
                className="px-4 min-h-[44px] rounded-2xl text-xs flex items-center gap-1.5 apple-sub-box text-[var(--ink)] font-semibold tactile-btn shrink-0"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Sebelumnya</span>
              </button>
            ) : null}

            {lesson.nextLessonId ? (
              <button
                type="button"
                onClick={() => {
                  const next = track.lessons.find((l) => l.id === lesson.nextLessonId);
                  if (next) onSelectLesson?.(track.slug, next.slug);
                }}
                className="flex-1 px-5 min-h-[44px] rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 bg-[var(--cta)] text-[var(--ctat)] tactile-btn"
              >
                <span>Pelajaran Berikutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onBack}
                className="flex-1 px-5 min-h-[44px] rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 bg-[var(--cta)] text-[var(--ctat)] tactile-btn"
              >
                <span>Selesai Jalur</span>
                <CheckCircle className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Desktop Track Index Sidebar */}
        <div className="hidden lg:block lg:col-span-4 sticky top-20 space-y-4">
          <div className="p-5 rounded-3xl apple-card space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--line)]">
              <span className="eyebrow">Daftar Isi Jalur</span>
              <span className="text-xs font-bold text-[var(--ink)]">
                {track.lessons.length} Pelajaran
              </span>
            </div>
            <div className="space-y-1.5 max-h-[60vh] overflow-y-auto pr-1 no-scrollbar">
              {track.lessons.map((item) => {
                const isCurrent = item.id === lesson.id;
                return (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => onSelectLesson?.(track.slug, item.slug)}
                    className={clsx(
                      "block w-full text-left p-3 rounded-2xl text-xs transition-all border tactile-btn",
                      isCurrent
                        ? "bg-[var(--cta)] text-[var(--ctat)] font-bold border-transparent"
                        : "apple-sub-box border-[var(--line)] text-[var(--ink)]",
                    )}
                  >
                    <div className="flex items-center justify-between mb-1 opacity-75">
                      <span>{String(item.order).padStart(2, "0")}</span>
                      <span>{item.readTimeMin}m</span>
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

      {/* Mobile Track Table of Contents Picker */}
      {tocOpen && (
        <SheetPortal>
          <div
            className="shade"
            onClick={() => setTocOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Daftar Isi Jalur"
          >
            <div className="sheet" onClick={(e) => e.stopPropagation()}>
              <div className="sheet-handle" aria-hidden="true" />
              <div className="between" style={{ alignItems: "center", marginBottom: 14 }}>
                <div>
                  <span className="eyebrow">{track.title}</span>
                  <h2 style={{ margin: "2px 0 0", fontSize: 18, fontWeight: 700 }}>
                    Daftar Isi ({track.lessons.length} Pelajaran)
                  </h2>
                </div>
                <button
                  type="button"
                  className="sf round"
                  aria-label="Tutup daftar isi"
                  onClick={() => setTocOpen(false)}
                >
                  <X className="i" />
                </button>
              </div>
              <div className="space-y-2 max-h-[55vh] overflow-y-auto no-scrollbar">
                {track.lessons.map((item) => {
                  const isCurrent = item.id === lesson.id;
                  return (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => {
                        setTocOpen(false);
                        onSelectLesson?.(track.slug, item.slug);
                      }}
                      className={clsx(
                        "block w-full text-left p-3.5 rounded-2xl text-xs transition-all border",
                        isCurrent
                          ? "bg-[var(--cta)] text-[var(--ctat)] font-bold border-transparent"
                          : "apple-sub-box border-[var(--line)] text-[var(--ink)]",
                      )}
                    >
                      <div className="flex items-center justify-between mb-1 opacity-75">
                        <span>Pelajaran {String(item.order).padStart(2, "0")}</span>
                        <span>{item.readTimeMin} mnt</span>
                      </div>
                      <span className="font-semibold text-sm">{item.title}</span>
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
