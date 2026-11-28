import React, { useState, useEffect } from 'react';
import { Clock, CheckCircle2, ChevronDown, ChevronRight, ChevronUp, Bookmark } from 'lucide-react';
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
  const [expandedSlug, setExpandedSlug] = useState<string>(
    initialTrackSlug || TRACKS[0]?.slug || '',
  );

  useEffect(() => {
    progressRepository.getProgress().then(setProgress);
  }, []);

  useEffect(() => {
    if (!initialTrackSlug) return;
    setSelectedLevel('all');
    setExpandedSlug(initialTrackSlug);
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
    return track.level === selectedLevel;
  });

  return (
    <div className="space-y-4">
      {/* Compact Level Filter Chips */}
      <div className="chips-scroll" role="tablist" aria-label="Filter level jalur">
        {[
          { id: 'all', label: `Semua (${TRACKS.length} Jalur)` },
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
            style={{ minHeight: 38, padding: '0 14px', fontSize: 12 }}
          >
            {lvl.label}
          </button>
        ))}
      </div>

      {/* Collapsible Track Deck */}
      <div className="space-y-3">
        {filteredTracks.map((track, trackIdx) => {
          const trackCompletedCount = track.lessons.filter((l) => completedSet.has(l.id)).length;
          const trackPct = Math.round((trackCompletedCount / Math.max(1, track.totalLessons)) * 100);
          const gradientClasses = ['c-crimson', 'c-dune', 'c-graphite', 'c-rose', 'c-mauve'];
          const gradientClass = gradientClasses[trackIdx % gradientClasses.length];
          const isOpen = expandedSlug === track.slug;

          return (
            <div key={track.id} id={track.slug} className="rounded-3xl apple-card overflow-hidden">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setExpandedSlug(isOpen ? '' : track.slug)}
                className="w-full p-4 sm:p-5 text-left space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2.5">
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-bold text-[var(--text-tertiary)]">
                        Jalur 0{trackIdx + 1}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full apple-sub-box text-[var(--text-primary)] font-bold">
                        {track.badgeText}
                      </span>
                      <span className="text-[11px] text-[var(--text-tertiary)]">
                        ~{track.estimatedHours} jam
                      </span>
                    </div>
                    <h2 className="text-lg sm:text-xl font-serif font-bold text-[var(--text-primary)] m-0 leading-snug">
                      {track.title}
                    </h2>
                    <p className="text-xs text-[var(--text-secondary)] line-clamp-2 m-0 leading-relaxed">
                      {track.description}
                    </p>
                  </div>
                  <span className="w-9 h-9 rounded-full apple-sub-box flex items-center justify-center shrink-0 text-[var(--text-primary)]">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </div>

                {/* Track Progress Hairline */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-[var(--text-tertiary)] font-semibold">
                      {track.totalLessons} Pelajaran
                    </span>
                    <span className="font-bold text-[var(--text-primary)]">
                      {trackCompletedCount}/{track.totalLessons} ({trackPct}%)
                    </span>
                  </div>
                  <div
                    className="w-full bg-[var(--track)] rounded-full h-1.5 overflow-hidden"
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
              </button>

              {isOpen && (
                <div className="px-3.5 pb-4 pt-1 border-t border-[var(--line)] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {track.lessons.map((lesson, lessonIdx) => {
                    const isDone = completedSet.has(lesson.id);
                    const isSaved = bookmarkedSet.has(lesson.id);

                    return (
                      <button
                        type="button"
                        key={lesson.id}
                        onClick={() => onOpenLesson?.(track.slug, lesson.slug)}
                        className="text-left w-full"
                      >
                        <div
                          className={clsx(
                            gradientClass,
                            'h-full p-4 rounded-2xl flex flex-col justify-between space-y-2.5 active:scale-[0.985] transition-transform',
                          )}
                        >
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[10.5px] font-bold uppercase tracking-wider opacity-85">
                                Pelajaran {String(lessonIdx + 1).padStart(2, '0')}
                              </span>
                              <div className="flex items-center gap-1.5">
                                {isSaved && <Bookmark className="w-3.5 h-3.5 fill-current" />}
                                {isDone ? (
                                  <span className="flex items-center gap-1 text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-bold">
                                    <CheckCircle2 className="w-3 h-3" /> Selesai
                                  </span>
                                ) : (
                                  <span className="text-[10px] font-bold bg-black/20 px-2 py-0.5 rounded-full">
                                    {lesson.difficulty}
                                  </span>
                                )}
                              </div>
                            </div>

                            <h3 className="font-serif text-base font-bold leading-snug m-0">
                              {lesson.title}
                            </h3>
                            <p className="text-xs opacity-85 line-clamp-2 leading-relaxed m-0">
                              {lesson.summary}
                            </p>
                          </div>

                          <div className="flex items-center justify-between pt-2.5 border-t border-white/15 text-xs">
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
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
