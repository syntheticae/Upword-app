
import React, { useState, useEffect } from 'react';
import { Clock, CheckCircle2, ChevronRight, Bookmark } from 'lucide-react';
import { TRACKS } from '@/data/tracks';
import { progressRepository } from '@/services/storage';
import { UserProgress } from '@/types/user';
import { clsx } from 'clsx';

export interface TracksViewProps {
  initialTrackSlug?: string;
  onOpenLesson?: (trackSlug: string, lessonSlug: string) => void;
}

export function TracksView({ initialTrackSlug, onOpenLesson }: TracksViewProps = {}) {
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useEffect(() => {
    progressRepository.getProgress().then(setProgress);
  }, []);

  useEffect(() => {
    if (!initialTrackSlug) return;
    setSelectedLevel('all');
    const timer = window.setTimeout(() => {
      document.getElementById(initialTrackSlug)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [initialTrackSlug]);

  const completedSet = new Set(progress?.completedLessons || []);
  const bookmarkedSet = new Set(progress?.bookmarkedLessons || []);

  const filteredTracks = TRACKS.filter((track) => {
    if (selectedLevel === 'all') return true;
    if (selectedLevel === 'basic') return track.level === 'basic';
    if (selectedLevel === 'intermediate') return track.level === 'intermediate';
    if (selectedLevel === 'advanced') return track.level === 'advanced';
    if (selectedLevel === 'exam-prep') return track.level === 'exam-prep';
    return true;
  });

  return (
    <div className="space-y-8">
      {/* Header Intro Banner */}
      <div className="p-6 sm:p-8 rounded-3xl apple-card space-y-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)]" />
          <span className="font-mono text-xs text-[var(--text-primary)] uppercase tracking-widest font-bold">
            {TRACKS.length} Jalur Terstruktur
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif text-[var(--text-primary)] font-bold">
          Peta Kurikulum &amp; Jalur Spesialisasi
        </h1>
        <p className="text-[var(--text-secondary)] text-xs sm:text-sm leading-relaxed max-w-3xl">
          Jalur belajar terstruktur dari tingkatan paling mendasar hingga kesiapan ujian IELTS dan TOEFL iBT. Pilih topik yang ingin kamu kuasai hari ini.
        </p>

        {/* Horizontal Liquid Glass Level Filter Chips */}
        <div className="chips-scroll" role="tablist" aria-label="Filter level jalur">
          {[
            { id: 'all', label: 'Semua Track' },
            { id: 'basic', label: 'Basic' },
            { id: 'intermediate', label: 'Intermediate' },
            { id: 'advanced', label: 'Advanced' },
            { id: 'exam-prep', label: 'IELTS & TOEFL' },
          ].map((lvl) => (
            <button
              key={lvl.id}
              type="button"
              role="tab"
              aria-selected={selectedLevel === lvl.id}
              onClick={() => setSelectedLevel(lvl.id)}
              className={`chip-pill${selectedLevel === lvl.id ? ' on' : ''}`}
            >
              {lvl.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tracks and Lessons Accordion/List (5-Gradient Cards) */}
      <div className="space-y-8">
        {filteredTracks.map((track, trackIdx) => {
          const trackCompletedCount = track.lessons.filter((l) => completedSet.has(l.id)).length;
          const trackPct = Math.round((trackCompletedCount / track.totalLessons) * 100);
          const gradientClasses = ['c-crimson', 'c-dune', 'c-graphite', 'c-rose', 'c-mauve'];
          const gradientClass = gradientClasses[trackIdx % gradientClasses.length];

          return (
            <div key={track.id} id={track.slug} className="space-y-4">
              {/* Track Header Card */}
              <div className="p-5 sm:p-6 apple-card space-y-3">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-xs text-[var(--text-tertiary)] font-bold">Track 0{trackIdx + 1}</span>
                      <span className="text-[10px] px-2.5 py-0.5 rounded-full apple-sub-box text-[var(--text-primary)] font-bold">
                        {track.badgeText}
                      </span>
                      <span className="text-[11px] text-[var(--text-tertiary)]">~{track.estimatedHours} Jam Belajar</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-serif font-bold text-[var(--text-primary)]">
                      {track.title}
                    </h2>
                    <p className="text-xs text-[var(--text-secondary)] max-w-2xl leading-relaxed">
                      {track.description}
                    </p>
                  </div>

                  <div className="w-full md:w-52 space-y-1.5 apple-sub-box p-3.5 shrink-0">
                    <div className="flex justify-between text-xs">
                      <span className="text-[var(--text-tertiary)] font-medium">Progres:</span>
                      <span className="font-bold text-[var(--text-primary)]">
                        {trackCompletedCount}/{track.totalLessons} ({trackPct}%)
                      </span>
                    </div>
                    <div
                      className="w-full bg-[var(--line)] rounded-full h-1.5 overflow-hidden"
                      role="progressbar"
                      aria-valuenow={trackPct}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`Progres ${track.title}`}
                    >
                      <div
                        style={{ width: `${trackPct}%` }}
                        className="h-full rounded-full transition-all bg-[var(--accent)]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Lesson Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {track.lessons.map((lesson, lessonIdx) => {
                  const isDone = completedSet.has(lesson.id);
                  const isSaved = bookmarkedSet.has(lesson.id);

                  return (
                    <button
                      type="button"
                      key={lesson.id}
                      onClick={() => onOpenLesson?.(track.slug, lesson.slug)}
                      className="group text-left w-full cursor-pointer"
                    >
                      <div className={clsx(
                        gradientClass,
                        'h-full p-5 transition-all duration-200 flex flex-col justify-between space-y-3 hover:-translate-y-0.5'
                      )}>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold uppercase tracking-wider opacity-85">
                              Modul {lessonIdx + 1 < 10 ? `0${lessonIdx + 1}` : lessonIdx + 1}
                            </span>
                            <div className="flex items-center gap-1.5">
                              {isSaved && <Bookmark className="w-3.5 h-3.5 fill-current" />}
                              {isDone ? (
                                <span className="flex items-center gap-1 text-[10px] bg-white/20 px-2.5 py-0.5 rounded-full font-bold">
                                  <CheckCircle2 className="w-3 h-3" /> Selesai
                                </span>
                              ) : (
                                <span className="text-[10px] font-bold bg-black/15 px-2.5 py-0.5 rounded-full">
                                  {lesson.difficulty}
                                </span>
                              )}
                            </div>
                          </div>

                          <h3 className="font-serif text-base sm:text-lg font-bold leading-snug">
                            {lesson.title}
                          </h3>
                          <p className="text-xs opacity-85 line-clamp-2 leading-relaxed">
                            {lesson.summary}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-white/15 text-xs">
                          <span className="flex items-center gap-1 font-medium opacity-85">
                            <Clock className="w-3.5 h-3.5" /> {lesson.readTimeMin} mnt
                          </span>
                          <span className="px-3 py-1 rounded-full bg-white text-[#0b0b0d] flex items-center gap-1 font-bold text-[11px]">
                            Mulai <ChevronRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
