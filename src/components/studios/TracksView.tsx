import React, { useState, useEffect, useMemo } from "react";
import {
  Clock,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Bookmark,
} from "lucide-react";
import { TRACKS, getTrackBySlug } from "@/data/tracks";
import { normalizeActiveCompletedLessons } from "@/data/curriculumMeta";
import { progressRepository } from "@/services/storage";
import { UserProgress } from "@/types/user";

export interface TracksViewProps {
  initialTrackSlug?: string;
  activeCompletedLessons?: string[];
  onOpenLesson?: (trackSlug: string, lessonSlug: string) => void;
}

export function TracksView({
  initialTrackSlug,
  activeCompletedLessons,
  onOpenLesson,
}: TracksViewProps = {}) {
  const normalizedInitialSlug = initialTrackSlug
    ? getTrackBySlug(initialTrackSlug)?.slug || initialTrackSlug
    : "";
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [expandedSlug, setExpandedSlug] = useState<string>(
    normalizedInitialSlug || TRACKS[0]?.slug || "",
  );

  useEffect(() => {
    progressRepository.getProgress().then(setProgress);
  }, []);

  useEffect(() => {
    if (!normalizedInitialSlug) return;
    setSelectedCategory("all");
    setExpandedSlug(normalizedInitialSlug);
    const timer = window.setTimeout(() => {
      document.getElementById(normalizedInitialSlug)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [normalizedInitialSlug]);

  const completedSet = useMemo(
    () =>
      new Set(
        progress
          ? normalizeActiveCompletedLessons(
              progress.completedLessons,
              progress.completedTopics,
            )
          : normalizeActiveCompletedLessons(activeCompletedLessons),
      ),
    [progress, activeCompletedLessons],
  );
  const bookmarkedSet = useMemo(
    () => new Set(progress?.bookmarkedLessons || []),
    [progress?.bookmarkedLessons],
  );

  const totalUnits = useMemo(
    () => TRACKS.reduce((sum, track) => sum + track.lessons.length, 0),
    [],
  );

  const filteredTracks = TRACKS.filter((track) => {
    if (selectedCategory === "all") return true;
    if (selectedCategory === "speaking") {
      return track.category === "pronunciation" || track.category === "conversation";
    }
    if (selectedCategory === "academic") {
      return (
        track.category === "vocabulary" ||
        track.category === "reading-writing" ||
        track.category === "writing"
      );
    }
    if (selectedCategory === "exam-prep") return track.level === "exam-prep";
    return true;
  });

  return (
    <div className="space-y-4">
      {/* 6-Track Header Copy */}
      <div className="sf" style={{ padding: 15, borderRadius: 22 }}>
        <span className="eyebrow" style={{ display: "block", marginBottom: 4 }}>
          {TRACKS.length} Jalur Spesialisasi &amp; Ujian Terpadu · {completedSet.size}/{totalUnits} Unit
        </span>
        <h2 style={{ margin: "0 0 4px", fontSize: 16, fontWeight: 700, color: "var(--ink)" }}>
          Jalur Spesialisasi Keterampilan &amp; Ujian
        </h2>
        <p className="mut" style={{ margin: 0, fontSize: 12, lineHeight: 1.45 }}>
          Pendalaman khusus di luar modul inti: fonetik, dikte, dan kefasihan lisan; kosakata dan morfologi akademik; membaca dan sintesis multi-sumber; hingga strategi resmi IELTS Band 7.0+, TOEFL iBT 2026, dan TOEFL ITP Level 1.
        </p>
      </div>

      {/* Category Filter Chips */}
      <div className="chips-scroll" role="tablist" aria-label="Filter jalur spesialisasi">
        {[
          { id: "all", label: "Semua" },
          { id: "speaking", label: "Speaking & Phonetics" },
          { id: "academic", label: "Lexicon & Academic" },
          { id: "exam-prep", label: "Exam Prep" },
        ].map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={selectedCategory === cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`chip-pill${selectedCategory === cat.id ? " on" : ""}`}
            style={{ minHeight: 38, padding: "0 14px", fontSize: 12 }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Clean Sequential Track Accordion */}
      <div className="space-y-3">
        {filteredTracks.map((track, trackIdx) => {
          const trackCompletedCount = track.lessons.filter((l) => completedSet.has(l.id)).length;
          const trackTotal = track.lessons.length;
          const trackPct = Math.min(
            100,
            Math.round((trackCompletedCount / Math.max(1, trackTotal)) * 100),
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
                      {trackTotal} Unit
                    </span>
                    <span className="font-bold text-[var(--ink)]">
                      {trackCompletedCount}/{trackTotal} ({trackPct}%)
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
                    const unitNumber = String(lessonIdx + 1).padStart(2, "0");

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
                            unitNumber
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
                              flexWrap: "wrap",
                            }}
                          >
                            <span style={{ fontWeight: 700 }}>Unit {unitNumber}</span>
                            <span>·</span>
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
