import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
  Lightbulb,
  List,
  ListCheck,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { getLessonBySlug } from '@/data/tracks';
import { progressRepository } from '@/services/storage';
import { playTextToSpeech, stopTextToSpeech } from '@/services/speech';
import { recordMistakes } from '@/lib/mistakeBankService';
import { completeDailyMissionByAction } from '@/lib/dailyMissions';
import { SheetPortal } from '@/components/SheetPortal';
import { MultipleChoice } from '@/components/exercises/MultipleChoice';
import { FillInBlank } from '@/components/exercises/FillInBlank';
import { MatchingPairs } from '@/components/exercises/MatchingPairs';
import { ShadowingPlayer } from '@/components/exercises/ShadowingPlayer';
import { WritingRubric } from '@/components/exercises/WritingRubric';
import type { AttemptRecord } from '@/types';
import { clsx } from 'clsx';

export function LessonView({
  trackSlug,
  lessonSlug,
  hideTopBack = false,
  onBack,
  onRecordAttempt,
  onSelectLesson,
}: {
  trackSlug: string;
  lessonSlug: string;
  hideTopBack?: boolean;
  onBack?: () => void;
  onRecordAttempt?: (attempt: Omit<AttemptRecord, 'id' | 'created_at'>) => void;
  onSelectLesson?: (nextTrackSlug: string, nextLessonSlug: string) => void;
}) {
  const [activeTab, setActiveTab] = useState<'content' | 'practice' | 'summary'>('content');
  const [isCompleted, setIsCompleted] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showTranslations, setShowTranslations] = useState(true);
  const [tocOpen, setTocOpen] = useState(false);
  const [completedExercises, setCompletedExercises] = useState<Record<string, boolean>>({});
  const [correctExercises, setCorrectExercises] = useState<Record<string, boolean>>({});

  const lessonData = getLessonBySlug(trackSlug, lessonSlug);

  useEffect(() => {
    return () => {
      stopTextToSpeech();
    };
  }, []);

  useEffect(() => {
    setActiveTab('content');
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
        <p className="text-sm text-[var(--text-secondary)]">Pelajaran tidak ditemukan.</p>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-5 min-h-[44px] rounded-full text-xs bg-[var(--accent)] text-[var(--accent-ink)] font-bold cursor-pointer"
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
    completeDailyMissionByAction('modules');
    setIsCompleted(true);
    onRecordAttempt?.({
      attempt_type: 'exercise',
      subject_category: `${track.title} · ${lesson.title}`,
      score:
        exercises.length > 0 && doneCount > 0
          ? Math.round((correctCount / Math.max(1, doneCount)) * 100)
          : 100,
      total_questions: Math.max(1, exercises.length),
      correct_answers: exercises.length > 0 && doneCount > 0 ? correctCount : Math.max(1, exercises.length),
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
    mistakePayload?: { question: string; correctAnswer: string; userAnswer?: string; explanation?: string; options?: string[] },
  ) => {
    setCompletedExercises((prev) => ({ ...prev, [exId]: true }));
    setCorrectExercises((prev) => ({ ...prev, [exId]: isCorrect }));
    if (!isCorrect && mistakePayload) {
      recordMistakes([
        {
          id: `${lesson.id}-${exId}`,
          sourceType: 'lesson',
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

  return (
    <div className="space-y-5">
      {/* Compact Action Strip (no duplicate back button when rendered inside LearnScreen) */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {!hideTopBack && onBack && (
            <button
              type="button"
              onClick={onBack}
              className="flex items-center gap-1.5 px-3.5 min-h-[44px] rounded-full text-xs apple-sub-box text-[var(--text-primary)] font-semibold cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Kembali</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setTocOpen(true)}
            className="lg:hidden flex items-center gap-1.5 px-3.5 min-h-[44px] rounded-full text-xs apple-sub-box text-[var(--text-primary)] font-semibold cursor-pointer"
            aria-label="Buka daftar isi track"
          >
            <List className="w-4 h-4" />
            <span>Daftar Isi ({track.lessons.length})</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleToggleBookmark}
            aria-label={isBookmarked ? 'Hapus simpanan pelajaran' : 'Simpan pelajaran'}
            aria-pressed={isBookmarked}
            className={clsx(
              'flex items-center gap-1.5 px-3.5 min-h-[44px] rounded-full text-xs transition-all cursor-pointer font-semibold',
              isBookmarked
                ? 'bg-[var(--ctrl)] border border-[var(--line-strong)] text-[var(--text-primary)]'
                : 'apple-sub-box text-[var(--text-secondary)]',
            )}
          >
            <Bookmark className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} />
            <span className="hidden sm:inline">{isBookmarked ? 'Tersimpan' : 'Simpan'}</span>
          </button>
          <button
            type="button"
            onClick={() => void handleMarkComplete()}
            className={clsx(
              'flex items-center gap-1.5 px-4 min-h-[44px] rounded-full text-xs font-bold transition-all cursor-pointer',
              isCompleted
                ? 'bg-[var(--ctrl)] text-[var(--ok)] border border-[var(--line-strong)]'
                : 'bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90',
            )}
          >
            <CheckCircle className="w-4 h-4" />
            <span>{isCompleted ? 'Selesai' : 'Tandai Selesai'}</span>
          </button>
        </div>
      </div>

      {/* Lesson header card */}
      <div className="p-5 sm:p-7 rounded-3xl apple-card space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] px-3 py-1 rounded-full bg-[var(--ctrl)] border border-[var(--line-strong)] text-[var(--text-primary)] font-bold">
            Pelajaran {lesson.order}
          </span>
          <span className="text-[11px] px-3 py-1 rounded-full apple-sub-box text-[var(--text-secondary)] font-semibold">
            {track.badgeText}
          </span>
          <span className="flex items-center gap-1.5 text-[11px] px-3 py-1 rounded-full apple-sub-box text-[var(--text-primary)] font-semibold">
            <Clock className="w-3.5 h-3.5" />
            {lesson.readTimeMin} menit
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-serif font-bold leading-tight text-[var(--text-primary)] m-0">
          {lesson.title}
        </h1>

        <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] m-0">
          {lesson.summary}
        </p>

        {/* Sub-tabs */}
        <div className="chips-scroll" role="tablist" aria-label="Bagian materi pelajaran">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'content'}
            onClick={() => setActiveTab('content')}
            className={`chip-pill${activeTab === 'content' ? ' on' : ''}`}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Materi ({lesson.sections.length})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'practice'}
            onClick={() => setActiveTab('practice')}
            className={`chip-pill${activeTab === 'practice' ? ' on' : ''}`}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <ListCheck className="w-3.5 h-3.5" />
            <span>
              Latihan ({doneCount}/{exercises.length})
            </span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'summary'}
            onClick={() => setActiveTab('summary')}
            className={`chip-pill${activeTab === 'summary' ? ' on' : ''}`}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <Lightbulb className="w-3.5 h-3.5" />
            <span>Rangkuman</span>
          </button>
          <button
            type="button"
            onClick={() => setShowTranslations((v) => !v)}
            className={`chip-pill${showTranslations ? ' on' : ''}`}
          >
            {showTranslations ? 'Arti ID: Aktif' : 'Arti ID: Tutup'}
          </button>
        </div>
      </div>

      {/* 2-column desktop / single-column mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-8 space-y-5">
          {activeTab === 'content' && (
            <div className="space-y-5">
              <div className="p-5 rounded-3xl apple-sub-box space-y-3">
                <span className="eyebrow flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Target Pembelajaran
                </span>
                <ul className="space-y-2 m-0 p-0 list-none">
                  {lesson.objectives.map((obj, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                    >
                      <span className="font-bold mt-0.5 shrink-0 text-[var(--ok)]">✓</span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {lesson.sections.map((section) => (
                <div key={section.id} className="p-5 sm:p-6 rounded-3xl apple-card space-y-4">
                  <div className="space-y-1.5 pb-3 border-b border-[var(--line)]">
                    {section.badge && (
                      <span className="text-[11px] px-3 py-1 rounded-full font-bold inline-block bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--line-strong)]">
                        {section.badge}
                      </span>
                    )}
                    <h3 className="text-xl font-serif font-bold text-[var(--text-primary)] m-0">
                      {section.title}
                    </h3>
                  </div>

                  <div className="text-sm leading-relaxed whitespace-pre-line text-[var(--text-primary)]">
                    {section.content}
                  </div>

                  {section.ruleBox && (
                    <div className="p-4 rounded-2xl space-y-2 text-xs bg-[var(--ctrl)] border border-[var(--line-strong)]">
                      <div className="eyebrow">Rumus / Formula</div>
                      <div className="p-3 rounded-xl font-mono font-semibold apple-sub-box text-[var(--text-primary)]">
                        {section.ruleBox.formula}
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] m-0 leading-relaxed">
                        {section.ruleBox.explanation}
                      </p>
                      {section.ruleBox.pitfall && (
                        <p className="text-xs font-semibold text-[var(--bad)] m-0">
                          ⚠️ Jebakan Umum: {section.ruleBox.pitfall}
                        </p>
                      )}
                    </div>
                  )}

                  {section.examples && section.examples.length > 0 && (
                    <div className="space-y-2.5">
                      <span className="eyebrow block">Contoh Kalimat Riil</span>
                      {section.examples.map((ex, i) => (
                        <div key={i} className="p-4 rounded-2xl apple-sub-box space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-serif text-sm italic font-semibold text-[var(--text-primary)] m-0">
                              &ldquo;{ex.sentence}&rdquo;
                            </p>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => playTextToSpeech(ex.sentence, { rate: 0.78 })}
                                aria-label="Putar lambat"
                                className="min-h-[40px] px-2.5 rounded-full apple-card text-[11px] font-bold text-[var(--text-primary)] cursor-pointer"
                              >
                                0.8x
                              </button>
                              <button
                                type="button"
                                onClick={() => playTextToSpeech(ex.sentence)}
                                aria-label="Dengarkan pengucapan kalimat contoh"
                                className="min-w-[44px] min-h-[44px] rounded-full apple-card text-[var(--text-primary)] flex items-center justify-center cursor-pointer"
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                          {showTranslations && ex.translation && (
                            <p className="text-xs text-[var(--text-secondary)] m-0">
                              {ex.translation}
                            </p>
                          )}
                          {ex.explanation && (
                            <p className="text-xs text-[var(--text-tertiary)] m-0">
                              {ex.explanation}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {section.callout && (
                    <div
                      className={clsx(
                        'p-4 rounded-2xl text-xs sm:text-sm space-y-1 border',
                        section.callout.type === 'warning'
                          ? 'bg-[var(--ao-error-bg)] border-[var(--ao-error-border)] text-[var(--text-primary)]'
                          : 'apple-sub-box border-[var(--line)] text-[var(--text-primary)]',
                      )}
                    >
                      <h4 className="font-bold m-0">{section.callout.title}</h4>
                      <p className="leading-relaxed opacity-90 m-0">{section.callout.text}</p>
                    </div>
                  )}
                </div>
              ))}

              <div className="p-5 rounded-3xl apple-card flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="font-serif text-base font-bold text-[var(--text-primary)] m-0">
                    Sudah Memahami Kaidah?
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)] m-0 mt-1">
                    Uji pemahamanmu dengan {exercises.length} latihan interaktif.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('practice')}
                  className="px-5 min-h-[44px] rounded-full text-xs font-bold bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 transition-all flex items-center gap-2 cursor-pointer shrink-0 tactile-btn"
                >
                  <span>Mulai Latihan</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {activeTab === 'practice' && (
            <div className="space-y-5">
              {exercises.length === 0 ? (
                <div className="p-10 text-center rounded-3xl apple-card">
                  <p className="text-sm text-[var(--text-secondary)] m-0">
                    Latihan untuk modul ini sedang disiapkan.
                  </p>
                </div>
              ) : (
                exercises.map((exercise, idx) => (
                  <div key={exercise.id} className="p-5 sm:p-6 rounded-3xl apple-card space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-[var(--line)]">
                      <span className="eyebrow">
                        Soal {idx + 1} dari {exercises.length}
                      </span>
                      {completedExercises[exercise.id] && (
                        <span
                          className="text-xs font-bold"
                          style={{ color: correctExercises[exercise.id] ? 'var(--ok)' : 'var(--bad)' }}
                        >
                          {correctExercises[exercise.id] ? '✓ Benar' : '• Masuk Bank Khilaf'}
                        </span>
                      )}
                    </div>
                    {exercise.type === 'multiple-choice' && (
                      <MultipleChoice
                        exercise={exercise}
                        onAnswerSelected={(isCorrect) => {
                          const correctOpt = exercise.options.find((o) => o.id === exercise.correctAnswerId);
                          handleExerciseResult(exercise.id, isCorrect, {
                            question: exercise.question,
                            options: exercise.options.map((o) => o.text),
                            correctAnswer: correctOpt?.text || '',
                            explanation: correctOpt?.explanation || exercise.grammarTip,
                          });
                        }}
                      />
                    )}
                    {exercise.type === 'fill-blank' && (
                      <FillInBlank
                        exercise={exercise}
                        onAnswerChecked={(isCorrect) =>
                          handleExerciseResult(exercise.id, isCorrect, {
                            question: exercise.sentence,
                            correctAnswer: exercise.targets.map((t) => t.correctAnswers[0]).join(' / '),
                            explanation: exercise.explanation,
                          })
                        }
                      />
                    )}
                    {exercise.type === 'matching' && (
                      <MatchingPairs
                        exercise={exercise}
                        onAnswerChecked={(isCorrect) =>
                          handleExerciseResult(exercise.id, isCorrect, {
                            question: exercise.instruction,
                            correctAnswer: exercise.pairs.map((p) => `${p.left} -> ${p.right}`).join('; '),
                            explanation: exercise.explanation,
                          })
                        }
                      />
                    )}
                    {exercise.type === 'shadowing' && (
                      <ShadowingPlayer
                        exercise={exercise}
                        onCompleted={() => handleExerciseResult(exercise.id, true)}
                      />
                    )}
                    {exercise.type === 'writing-rubric' && (
                      <WritingRubric
                        exercise={exercise}
                        onSubmitted={(score, meta) => {
                          handleExerciseResult(exercise.id, true);
                          const maxScale = exercise.taskType.startsWith('TOEFL') ? 5 : 9;
                          const pct = Math.min(100, Math.max(20, Math.round((score / maxScale) * 100)));
                          onRecordAttempt?.({
                            attempt_type: 'exercise',
                            subject_category: exercise.title,
                            score: pct,
                            total_questions: exercise.criteria.length,
                            correct_answers: Math.round((pct / 100) * exercise.criteria.length),
                            time_taken_seconds: meta?.timeSpentSeconds || 60,
                            band_or_cefr: exercise.taskType.startsWith('TOEFL')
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

          {activeTab === 'summary' && (
            <div className="p-5 sm:p-6 rounded-3xl apple-card space-y-4">
              <div className="space-y-1.5 pb-3 border-b border-[var(--line)]">
                <span className="eyebrow">Executive Summary</span>
                <h3 className="text-xl font-serif font-bold text-[var(--text-primary)] m-0">
                  Poin Kunci yang Harus Diingat
                </h3>
              </div>
              <ul className="space-y-3 m-0 p-0 list-none">
                {lesson.keyTakeaways.map((point, idx) => (
                  <li
                    key={idx}
                    className="p-4 rounded-2xl apple-sub-box flex items-start gap-3 text-sm text-[var(--text-primary)]"
                  >
                    <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs shrink-0 mt-0.5 font-bold bg-[var(--accent)] text-[var(--accent-ink)]">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Prev / Next navigation */}
          <div className="pt-4 flex items-center justify-between gap-2 border-t border-[var(--line)]">
            {lesson.prevLessonId ? (
              <button
                type="button"
                onClick={() => {
                  const prev = track.lessons.find((l) => l.id === lesson.prevLessonId);
                  if (prev) onSelectLesson?.(track.slug, prev.slug);
                }}
                className="px-4 min-h-[44px] rounded-full text-xs flex items-center gap-2 apple-sub-box text-[var(--text-primary)] font-semibold tactile-btn cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Sebelumnya</span>
              </button>
            ) : (
              <div />
            )}

            {lesson.nextLessonId ? (
              <button
                type="button"
                onClick={() => {
                  const next = track.lessons.find((l) => l.id === lesson.nextLessonId);
                  if (next) onSelectLesson?.(track.slug, next.slug);
                }}
                className="px-5 min-h-[44px] rounded-full text-xs font-bold flex items-center gap-2 bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 tactile-btn cursor-pointer"
              >
                <span>Selanjutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onBack}
                className="px-5 min-h-[44px] rounded-full text-xs font-bold flex items-center gap-2 bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--line-strong)] tactile-btn cursor-pointer"
              >
                <span>Selesai Track</span>
                <CheckCircle className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Desktop Track Index Sidebar (hidden on mobile; mobile uses SheetPortal drawer) */}
        <div className="hidden lg:block lg:col-span-4 sticky top-20 space-y-4">
          <div className="p-5 rounded-3xl apple-card space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--line)]">
              <span className="eyebrow">Daftar Isi Track</span>
              <span className="text-xs font-bold text-[var(--text-primary)]">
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
                      'block w-full text-left p-3 rounded-2xl text-xs transition-all border tactile-btn cursor-pointer',
                      isCurrent
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-bold border-transparent'
                        : 'apple-sub-box border-[var(--line)] text-[var(--text-primary)]',
                    )}
                  >
                    <div className="flex items-center justify-between mb-1 opacity-75">
                      <span>{String(item.order).padStart(2, '0')}</span>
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

      {/* Mobile Track Table of Contents Bottom Sheet */}
      {tocOpen && (
        <SheetPortal>
          <div
            className="shade"
            onClick={() => setTocOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Daftar Isi Track"
          >
            <div className="sheet" onClick={(e) => e.stopPropagation()}>
              <div className="sheet-handle" aria-hidden="true" />
              <div className="between" style={{ alignItems: 'center', marginBottom: 14 }}>
                <div>
                  <span className="eyebrow">{track.title}</span>
                  <h2 style={{ margin: '2px 0 0', fontSize: 18, fontWeight: 650 }}>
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
                        'block w-full text-left p-3.5 rounded-2xl text-xs transition-all border',
                        isCurrent
                          ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-bold border-transparent'
                          : 'apple-sub-box border-[var(--line)] text-[var(--text-primary)]',
                      )}
                    >
                      <div className="flex items-center justify-between mb-1 opacity-75">
                        <span>Pelajaran {String(item.order).padStart(2, '0')}</span>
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
