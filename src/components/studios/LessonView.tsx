
import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  ListCheck,
  Lightbulb,
  CheckCircle,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Volume2,
  Sparkles,
  ArrowLeft,
  Clock,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { getLessonBySlug } from '@/data/tracks';
import { progressRepository } from '@/services/storage';
import { playTextToSpeech } from '@/services/speech';
import { MultipleChoice } from '@/components/exercises/MultipleChoice';
import { FillInBlank } from '@/components/exercises/FillInBlank';
import { MatchingPairs } from '@/components/exercises/MatchingPairs';
import { ShadowingPlayer } from '@/components/exercises/ShadowingPlayer';
import { WritingRubric } from '@/components/exercises/WritingRubric';
import { clsx } from 'clsx';

export function LessonView({
  trackSlug,
  lessonSlug,
  onBack,
  onSelectLesson,
}: {
  trackSlug: string;
  lessonSlug: string;
  onBack?: () => void;
  onSelectLesson?: (nextTrackSlug: string, nextLessonSlug: string) => void;
}) {
  const [activeTab, setActiveTab] = useState<'content' | 'practice' | 'summary'>('content');
  const [isCompleted, setIsCompleted] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const lessonData = getLessonBySlug(trackSlug, lessonSlug);

  useEffect(() => {
    setActiveTab('content');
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
        <p className="text-sm font-mono text-[var(--text-tertiary)]">Pelajaran tidak ditemukan.</p>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 transition-all cursor-pointer font-bold"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Kurikulum</span>
        </button>
      </div>
    );
  }

  const { track, lesson, exercises } = lessonData;

  const handleMarkComplete = async () => {
    await progressRepository.markLessonComplete(lesson.id);
    setIsCompleted(true);
    confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
  };

  const handleToggleBookmark = async () => {
    const res = await progressRepository.toggleBookmark(lesson.id);
    setIsBookmarked(res);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono apple-sub-box text-[var(--text-primary)] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke {track.title}</span>
        </button>

        <div className="flex items-center gap-2">
          {/* Bookmark */}
          <button
            type="button"
            onClick={handleToggleBookmark}
            className={clsx(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer font-medium',
              isBookmarked
                ? 'bg-[var(--ctrl)] border border-[var(--accent)]/35 text-[var(--text-primary)]'
                : 'apple-sub-box text-[var(--text-tertiary)] hover:text-[var(--text-primary)] dark:hover:text-white'
            )}
          >
            <Bookmark className="w-3.5 h-3.5" fill={isBookmarked ? 'currentColor' : 'none'} />
            <span className="hidden sm:inline">{isBookmarked ? 'Tersimpan' : 'Simpan'}</span>
          </button>
          {/* Mark complete */}
          <button
            type="button"
            onClick={handleMarkComplete}
            className={clsx(
              'flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer shadow-xs',
              isCompleted
                ? 'bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--accent)]/35'
                : 'bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90'
            )}
          >
            <CheckCircle className="w-3.5 h-3.5" />
            <span>{isCompleted ? 'Selesai' : 'Tandai Selesai'}</span>
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {/* Lesson header card */}
        <div className="p-6 sm:p-8 rounded-3xl apple-card space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-md bg-[var(--ctrl)] border border-[var(--accent)]/35 text-[var(--text-primary)] font-bold">
              Pelajaran {lesson.order}
            </span>
            <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-md apple-sub-box text-[#334155] text-[var(--text-secondary)] border border-[var(--line)] font-semibold">
              {track.badgeText}
            </span>
            <span className="flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-0.5 rounded-md apple-sub-box text-[var(--text-primary)] dark:text-[#E2E8F0] font-semibold">
              <Clock className="w-3.5 h-3.5 text-[var(--text-primary)]" />
              {lesson.readTimeMin} menit
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold leading-tight text-[var(--text-primary)]">
            {lesson.title}
          </h1>

          <p className="text-sm sm:text-base leading-relaxed text-[#334155] text-[var(--text-secondary)]">
            {lesson.summary}
          </p>

          {/* Sub-tabs: Materi / Latihan / Rangkuman */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--line)]">
            <button
              type="button"
              onClick={() => setActiveTab('content')}
              className={clsx(
                'px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer tactile-btn',
                activeTab === 'content'
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)] shadow-xs'
                  : 'apple-sub-box text-[var(--text-tertiary)] hover:text-[var(--text-primary)] dark:hover:text-white'
              )}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Materi ({lesson.sections.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('practice')}
              className={clsx(
                'px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer tactile-btn',
                activeTab === 'practice'
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)] shadow-xs'
                  : 'apple-sub-box text-[var(--text-tertiary)] hover:text-[var(--text-primary)] dark:hover:text-white'
              )}
            >
              <ListCheck className="w-3.5 h-3.5" />
              <span>Latihan ({exercises.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('summary')}
              className={clsx(
                'px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer tactile-btn',
                activeTab === 'summary'
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)] shadow-xs'
                  : 'apple-sub-box text-[var(--text-tertiary)] hover:text-[var(--text-primary)] dark:hover:text-white'
              )}
            >
              <Lightbulb className="w-3.5 h-3.5" />
              <span>Rangkuman</span>
            </button>
          </div>
        </div>

        {/* 2-column layout: content on left, track index on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main content col */}
          <div className="lg:col-span-8 space-y-6">
            {/* TAB 1: CONTENT */}
            {activeTab === 'content' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                {/* Objectives */}
                <div className="p-5 sm:p-6 rounded-3xl bg-[var(--ctrl)] border border-[var(--accent)]/35 space-y-3">
                  <span className="font-mono text-[10px] uppercase tracking-wider font-bold flex items-center gap-2 text-[var(--text-primary)]">
                    <Sparkles className="w-3.5 h-3.5" />
                    Target Pembelajaran
                  </span>
                  <ul className="space-y-2">
                    {lesson.objectives.map((obj, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-primary)]">
                        <span className="font-bold mt-0.5 shrink-0 text-[var(--text-primary)]">✓</span>
                        <span className="text-[#1E293B] dark:text-[#DFE5EA]">{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Sections */}
                {lesson.sections.map((section) => (
                  <div key={section.id} className="p-6 sm:p-8 rounded-3xl apple-card space-y-5">
                    <div className="space-y-1.5 pb-3 border-b border-[var(--line)]">
                      {section.badge && (
                        <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-md font-bold inline-block bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--accent)]/50/25">
                          {section.badge}
                        </span>
                      )}
                      <h3 className="text-xl sm:text-2xl font-serif font-bold text-[var(--text-primary)]">
                        {section.title}
                      </h3>
                    </div>

                    <div className="text-sm leading-relaxed whitespace-pre-line space-y-4 text-[#1E293B] dark:text-[#D5E2E8]">
                      {section.content}
                    </div>

                    {/* Rule Box */}
                    {section.ruleBox && (
                      <div className="p-4 sm:p-5 rounded-2xl space-y-2.5 font-mono text-xs bg-[var(--ctrl)] border border-[var(--accent)]/35">
                        <div className="font-bold uppercase tracking-wider text-[var(--text-primary)]">
                          Rumus / Formula:
                        </div>
                        <div className="p-3 rounded-xl font-medium bg-[#F8FAFC] dark:bg-[#141414] text-[var(--text-primary)] border border-[var(--line)]">
                          {section.ruleBox.formula}
                        </div>
                        <p className="font-sans text-xs text-[#334155] text-[var(--text-secondary)]">
                          {section.ruleBox.explanation}
                        </p>
                        {section.ruleBox.pitfall && (
                          <p className="font-sans text-xs font-bold text-[var(--text-primary)]">
                            ⚠️ Jebakan Umum: {section.ruleBox.pitfall}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Examples */}
                    {section.examples && section.examples.length > 0 && (
                      <div className="space-y-2.5">
                        <span className="font-mono text-[10px] uppercase tracking-wider block font-bold text-[var(--text-tertiary)]">
                          Contoh Kalimat Riil:
                        </span>
                        {section.examples.map((ex, i) => (
                          <div key={i} className="p-4 rounded-2xl apple-sub-box space-y-1.5 shadow-2xs">
                            <div className="flex items-center justify-between gap-2">
                              <p className="font-serif text-sm italic font-semibold text-[var(--text-primary)]">
                                "{ex.sentence}"
                              </p>
                              <button
                                type="button"
                                onClick={() => playTextToSpeech(ex.sentence)}
                                className="p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/5 transition-colors shrink-0 cursor-pointer"
                                title="Dengarkan pengucapan"
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>
                            </div>
                            {ex.translation && (
                              <p className="text-xs text-[#334155] text-[var(--text-secondary)]">{ex.translation}</p>
                            )}
                            {ex.explanation && (
                              <p className="text-xs font-mono text-[var(--text-tertiary)]">{ex.explanation}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Callout */}
                    {section.callout && (
                      <div
                        className={clsx(
                          'p-4 rounded-2xl text-xs sm:text-sm space-y-1 border',
                          section.callout.type === 'tip'
                            ? 'bg-[var(--ctrl)] border-[var(--accent)]/35 text-[var(--text-primary)]'
                            : section.callout.type === 'warning'
                            ? 'bg-[var(--ao-error-bg)] border-[var(--ao-error-border)] text-[var(--text-primary)]'
                            : 'apple-sub-box border-[var(--line)] text-[var(--text-primary)]'
                        )}
                      >
                        <h4 className="font-bold">{section.callout.title}</h4>
                        <p className="leading-relaxed opacity-90">{section.callout.text}</p>
                      </div>
                    )}
                  </div>
                ))}

                {/* CTA to practice */}
                <div className="p-5 sm:p-6 rounded-3xl bg-[var(--ctrl)] border border-[var(--accent)]/35 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <h4 className="font-serif text-base font-bold text-[var(--text-primary)]">Sudah Memahami Kaidah?</h4>
                    <p className="text-xs text-[#334155] text-[var(--text-secondary)]">Uji pemahamanmu dengan latihan interaktif.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('practice')}
                    className="px-5 py-2.5 rounded-xl text-xs font-mono font-bold bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 transition-all flex items-center gap-2 cursor-pointer shrink-0 shadow-xs tactile-btn"
                  >
                    <span>Mulai Latihan</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* TAB 2: PRACTICE */}
            {activeTab === 'practice' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                {exercises.length === 0 ? (
                  <div className="p-12 text-center rounded-3xl apple-card">
                    <p className="text-sm font-mono text-[var(--text-tertiary)]">Latihan untuk modul ini sedang disiapkan.</p>
                  </div>
                ) : (
                  exercises.map((exercise, idx) => (
                    <div key={exercise.id} className="p-6 rounded-3xl apple-card space-y-5">
                      <div className="flex items-center pb-3 border-b border-[var(--line)]">
                        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
                          Soal {idx + 1} dari {exercises.length}
                        </span>
                      </div>
                      {exercise.type === 'multiple-choice' && <MultipleChoice exercise={exercise} />}
                      {exercise.type === 'fill-blank' && <FillInBlank exercise={exercise} />}
                      {exercise.type === 'matching' && <MatchingPairs exercise={exercise} />}
                      {exercise.type === 'shadowing' && <ShadowingPlayer exercise={exercise} />}
                      {exercise.type === 'writing-rubric' && <WritingRubric exercise={exercise} />}
                    </div>
                  ))
                )}
              </div>
            )}

            {/* TAB 3: SUMMARY */}
            {activeTab === 'summary' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div className="p-6 sm:p-8 rounded-3xl apple-card space-y-5">
                  <div className="space-y-1.5 pb-3 border-b border-[var(--line)]">
                    <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-md font-bold inline-block bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--accent)]/50/25">
                      Executive Summary
                    </span>
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-[var(--text-primary)]">
                      Poin Kunci yang Harus Diingat
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {lesson.keyTakeaways.map((point, idx) => (
                      <li
                        key={idx}
                        className="p-4 rounded-2xl apple-sub-box flex items-start gap-3 text-sm text-[var(--text-primary)] shadow-2xs"
                      >
                        <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono shrink-0 mt-0.5 font-bold bg-[var(--accent)] text-[var(--accent-ink)]">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed text-[#1E293B] dark:text-[#DFE5EA]">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Prev / Next navigation */}
            <div className="pt-4 flex items-center justify-between border-t border-[var(--line)]">
              {lesson.prevLessonId ? (
                <button
                  type="button"
                  onClick={() => {
                    const prev = track.lessons.find((l) => l.id === lesson.prevLessonId);
                    if (prev) onSelectLesson?.(track.slug, prev.slug);
                  }}
                  className="px-4 py-2.5 rounded-xl text-xs font-mono flex items-center gap-2 apple-sub-box text-[var(--text-primary)] text-[var(--text-secondary)] hover:border-[var(--accent)]/35 border border-[var(--line)] transition-all font-medium tactile-btn cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Sebelumnya</span>
                </button>
              ) : <div />}

              {lesson.nextLessonId ? (
                <button
                  type="button"
                  onClick={() => {
                    const next = track.lessons.find((l) => l.id === lesson.nextLessonId);
                    if (next) onSelectLesson?.(track.slug, next.slug);
                  }}
                  className="px-5 py-2.5 rounded-xl text-xs font-mono font-bold flex items-center gap-2 bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 transition-all shadow-xs tactile-btn cursor-pointer"
                >
                  <span>Selanjutnya</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onBack}
                  className="px-5 py-2.5 rounded-xl text-xs font-mono font-bold flex items-center gap-2 bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--accent)]/35 tactile-btn cursor-pointer"
                >
                  <span>Selesai Track</span>
                  <CheckCircle className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Right: Track Index Sidebar */}
          <div className="lg:col-span-4 sticky top-24 space-y-4">
            <div className="p-5 rounded-3xl apple-card space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--line)]">
                <span className="font-mono text-xs uppercase tracking-wider font-bold text-[var(--text-tertiary)]">
                  Daftar Isi Track
                </span>
                <span className="font-mono text-xs font-bold text-[var(--text-primary)]">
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
                          ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-bold border-[var(--accent)]/50 shadow-xs'
                          : 'apple-sub-box border-[var(--line)] text-[var(--text-primary)] text-[var(--text-secondary)] hover:border-[var(--accent)]/50'
                      )}
                    >
                      <div className="flex items-center justify-between mb-1 opacity-75">
                        <span className="font-mono text-[10px]">{String(item.order).padStart(2, '0')}</span>
                        <span className="font-mono text-[10px]">{item.readTimeMin}m</span>
                      </div>
                      <span className="line-clamp-2 font-semibold text-xs leading-snug">{item.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
