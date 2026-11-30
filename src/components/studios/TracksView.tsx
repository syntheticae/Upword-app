import React, { useState, useEffect } from "react";
import {
  Clock,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Bookmark,
} from "lucide-react";
import { TRACKS } from "@/data/tracks";
import { progressRepository } from "@/services/storage";
import { UserProgress } from "@/types/user";

export interface TracksViewProps {
  initialTrackSlug?: string;
  onOpenLesson?: (trackSlug: string, lessonSlug: string) => void;
}

export function TracksView({ initialTrackSlug, onOpenLesson }: TracksViewProps = {}) {
  const [selectedLevel, setSelectedLevel] = useState<string>("all");
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [expandedSlug, setExpandedSlug] = useState<string>(
    initialTrackSlug || TRACKS[0]?.slug || "",
  );

  useEffect(() => {
    progressRepository.getProgress().then(setProgress);
  }, []);

  useEffect(() => {
    if (!initialTrackSlug) return;
    setSelectedLevel("all");
    setExpandedSlug(initialTrackSlug);
    const timer = window.setTimeout(() => {
      document.getElementById(initialTrackSlug)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [initialTrackSlug]);

  const completedSet = new Set(progress?.completedLessons || []);
  const bookmarkedSet = new Set(progress?.bookmarkedLessons || []);

  const filteredTracks = TRACKS.filter((track) => {
    if (selectedLevel === "all") return true;
    return track.level === selectedLevel;
  });

  return (
    <div className="space-y-4">
      {/* Compact Level Filter Chips */}
      <div className="chips-scroll" role="tablist" aria-label="Filter jalur spesialisasi">
        {[
          { id: "all", label: `Semua (${TRACKS.length})` },
          { id: "intermediate", label: "Intermediate" },
          { id: "advanced", label: "Advanced" },
          { id: "exam-prep", label: "IELTS & TOEFL" },
        ].map((lvl) => (
          <button
            key={lvl.id}
            type="button"
            role="tab"
            aria-selected={selectedLevel === lvl.id}
            onClick={() => setSelectedLevel(lvl.id)}
            className={`chip-pill${selectedLevel === lvl.id ? " on" : ""}`}
            style={{ minHeight: 38, padding: "0 14px", fontSize: 12 }}
          >
            {lvl.label}
          </button>
        ))}
      </div>

      {/* Clean Sequential Track Accordion */}
      <div className="space-y-3">
        {filteredTracks.map((track, trackIdx) => {
          const trackCompletedCount = track.lessons.filter((l) => completedSet.has(l.id)).length;
          const trackPct = Math.round(
            (trackCompletedCount / Math.max(1, track.totalLessons)) * 100,
          );
          const isOpen = expandedSlug === track.slug;

          return (
            <div key={track.id} id={track.slug} className="sf" style={{ borderRadius: 24, overflow: "hidden" }}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setExpandedSlug(isOpen ? "" : track.slug)}
                className="w-full p-4 text-left space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2.5">
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] font-bold text-[var(--mut)]">
                      <span className="whitespace-nowrap">JALUR {String(trackIdx + 1).padStart(2, "0")}</span>
                      <span aria-hidden="true">·</span>
                      <span className="whitespace-nowrap">{track.badgeText}</span>
                      <span aria-hidden="true">·</span>
                      <span className="whitespace-nowrap">~{track.estimatedHours} jam</span>
                    </div>
                    <h2 className="text-base font-bold text-[var(--ink)] m-0 leading-snug">
                      {track.title}
                    </h2>
                    <p className="text-xs text-[var(--mut)] line-clamp-2 m-0 leading-relaxed">
                      {track.description}
                    </p>
                  </div>
                  <span
                    className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-[var(--ink)]"
                    style={{ background: "var(--ctrl)", border: "1px solid var(--line)" }}
                  >
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </div>

                {/* Track Progress Hairline */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-[var(--mut)] font-semibold">
                      {track.totalLessons} Pelajaran
                    </span>
                    <span className="font-bold text-[var(--ink)]">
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
                      className="h-full rounded-full transition-all bg-[var(--cta)]"
                    />
                  </div>
                </div>
              </button>

              {isOpen && (
                <div
                  className="list"
                  style={{
                    padding: "4px 16px 12px",
                    borderTop: "1px solid var(--line)",
                  }}
                >
                  {track.lessons.map((lesson, lessonIdx) => {
                    const isDone = completedSet.has(lesson.id);
                    const isSaved = bookmarkedSet.has(lesson.id);

                    return (
                      <button
                        type="button"
                        key={lesson.id}
                        className="it"
                        style={{ padding: "11px 0" }}
                        onClick={() => onOpenLesson?.(track.slug, lesson.slug)}
                      >
                        <span
                          style={{
                            width: 34,
                            height: 34,
                            borderRadius: 10,
                            display: "grid",
                            placeItems: "center",
                            flex: "none",
                            fontSize: 11.5,
                            fontWeight: 700,
                            background: isDone
                              ? "color-mix(in srgb, var(--ok) 16%, transparent)"
                              : "var(--ctrl)",
                            color: isDone ? "var(--ok)" : "var(--ink)",
                            border: "1px solid var(--line)",
                          }}
                        >
                          {isDone ? (
                            <CheckCircle2 style={{ width: 16, height: 16 }} />
                          ) : (
                            String(lessonIdx + 1).padStart(2, "0")
                          )}
                        </span>

                        <span style={{ flex: 1, minWidth: 0 }}>
                          <b
                            style={{
                              display: "block",
                              fontSize: 13.5,
                              lineHeight: 1.3,
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {lesson.title}
                          </b>
                          <small
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 6,
                              marginTop: 2,
                            }}
                          >
                            <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
                              <Clock style={{ width: 11, height: 11 }} /> {lesson.readTimeMin} mnt
                            </span>
                            <span>·</span>
                            <span>{lesson.difficulty}</span>
                            {isSaved && (
                              <>
                                <span>·</span>
                                <Bookmark style={{ width: 11, height: 11, fill: "currentColor" }} />
                              </>
                            )}
                          </small>
                        </span>

                        <ChevronRight
                          className="i mut"
                          style={{ width: 16, height: 16, flex: "none" }}
                        />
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
