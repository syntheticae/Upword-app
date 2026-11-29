import React, { Suspense, useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Search,
} from "lucide-react";
import { CURRICULUM_META, CURRICULUM_MODULE_COUNT } from "../data/curriculumMeta";
import type {
  AssessmentBatteryMeta,
  ExerciseTopicMeta,
} from "../data/structured-exercises-meta";
import { progressRepository } from "../services/storage";
import type { AttemptRecord, LearnSegment } from "../types";
import type { RoadmapTask } from "../types/roadmap";

const MasteryPathView = React.lazy(() =>
  import("../components/studios/MasteryPathView").then((m) => ({
    default: m.MasteryPathView,
  })),
);
const MasteryUnitDetailView = React.lazy(() =>
  import("../components/studios/MasteryPathView").then((m) => ({
    default: m.MasteryUnitDetailView,
  })),
);
const RoadmapView = React.lazy(() =>
  import("../components/studios/RoadmapView").then((m) => ({ default: m.RoadmapView })),
);
const ModulesView = React.lazy(() =>
  import("../components/studios/ModulesView").then((m) => ({ default: m.ModulesView })),
);
const TracksView = React.lazy(() =>
  import("../components/studios/TracksView").then((m) => ({ default: m.TracksView })),
);
const LessonView = React.lazy(() =>
  import("../components/studios/LessonView").then((m) => ({ default: m.LessonView })),
);

export type LearnSubMode = "hub" | "unit" | "modules" | "lesson";

interface LearnScreenProps {
  segment: LearnSegment;
  onChangeSegment: (seg: LearnSegment) => void;
  subMode: LearnSubMode;
  activeUnitId?: string;
  activeTopicId?: string;
  activeTrackSlug?: string;
  activeLessonSlug?: string;
  onChangeSubMode: (
    mode: LearnSubMode,
    opts?: { unitId?: string; topicId?: string; trackSlug?: string; lessonSlug?: string },
  ) => void;
  onBackFromSubMode: () => void;
  onNavigateRoadmapTask: (tabId: string, options?: RoadmapTask["targetOptions"]) => void;
  onOpenSearch: () => void;
  attempts?: AttemptRecord[];
  onStartTopicExercise?: (topic: ExerciseTopicMeta) => void;
  onStartAssessmentBattery?: (battery: AssessmentBatteryMeta) => void;
  onOpenDiagnostic?: () => void;
  onOpenLabTool?: (toolId: string, passageId?: string) => void;
  onRecordAttempt?: (attempt: Omit<AttemptRecord, "id" | "created_at">) => void;
}

const TOP_SEGMENTS = [
  { id: "mastery", label: "Jalur Inti" },
  { id: "roadmap", label: "Peta Harian" },
  { id: "library", label: "Pustaka" },
] as const;

const CEFR_FILTERS = ["all", "A1", "A2", "B1", "B2", "C1"] as const;

export const LearnScreen: React.FC<LearnScreenProps> = ({
  segment,
  onChangeSegment,
  subMode,
  activeUnitId,
  activeTopicId,
  activeTrackSlug,
  activeLessonSlug,
  onChangeSubMode,
  onBackFromSubMode,
  onNavigateRoadmapTask,
  onOpenSearch,
  attempts = [],
  onStartTopicExercise,
  onStartAssessmentBattery,
  onOpenDiagnostic,
  onOpenLabTool,
  onRecordAttempt,
}) => {
  const [completedTopicIds, setCompletedTopicIds] = useState<string[]>([]);
  const [cefrFilter, setCefrFilter] = useState<(typeof CEFR_FILTERS)[number]>("all");
  const [moduleQuery, setModuleQuery] = useState("");

  useEffect(() => {
    progressRepository.getProgress().then((p) => {
      setCompletedTopicIds(p.completedTopics || []);
    });
  }, [subMode, segment]);

  const completedSet = useMemo(() => new Set(completedTopicIds), [completedTopicIds]);
  const nextModule = useMemo(
    () => CURRICULUM_META.find((m) => !completedSet.has(m.id)) || CURRICULUM_META[0],
    [completedSet],
  );

  const filteredModules = useMemo(() => {
    const q = moduleQuery.trim().toLowerCase();
    return CURRICULUM_META.filter((m) => {
      const matchCefr = cefrFilter === "all" || m.cefrBand === cefrFilter;
      const matchSearch =
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.subtitle.toLowerCase().includes(q) ||
        String(m.moduleNumber).toLowerCase().includes(q);
      return matchCefr && matchSearch;
    });
  }, [cefrFilter, moduleQuery]);

  if (subMode !== "hub") {
    const subTitle =
      subMode === "unit"
        ? "Detail Unit Belajar"
        : subMode === "modules"
          ? "40 Modul Inti"
          : "Materi Pelajaran";

    return (
      <section className="screen screen-full" aria-label={subTitle}>
        <Suspense
          fallback={
            <div className="sf" style={{ padding: 24, textAlign: "center" }}>
              <span className="mut" style={{ fontSize: 13 }}>
                Memuat {subTitle}...
              </span>
            </div>
          }
        >
          {subMode === "unit" && (
            <MasteryUnitDetailView
              unitId={activeUnitId}
              attempts={attempts}
              onBack={onBackFromSubMode}
              onStartTopicExercise={onStartTopicExercise}
              onOpenModule={(topicId) => onChangeSubMode("modules", { topicId })}
              onOpenLesson={(trackSlug, lessonSlug) =>
                onChangeSubMode("lesson", { trackSlug, lessonSlug })
              }
              onOpenLabTool={(toolId, passageId) => {
                if (onOpenLabTool) onOpenLabTool(toolId, passageId);
                else onNavigateRoadmapTask(toolId);
              }}
            />
          )}
          {subMode === "modules" && (
            <ModulesView
              initialTopicId={activeTopicId}
              onBack={onBackFromSubMode}
              onRecordAttempt={onRecordAttempt}
            />
          )}
          {subMode === "lesson" && activeTrackSlug && activeLessonSlug && (
            <LessonView
              trackSlug={activeTrackSlug}
              lessonSlug={activeLessonSlug}
              onBack={onBackFromSubMode}
              onRecordAttempt={onRecordAttempt}
              onSelectLesson={(trackSlug, lessonSlug) =>
                onChangeSubMode("lesson", { trackSlug, lessonSlug })
              }
            />
          )}
        </Suspense>
      </section>
    );
  }

  const isLibrary = segment === "modules" || segment === "tracks";
  const topSegId =
    segment === "mastery" ? "mastery" : segment === "roadmap" ? "roadmap" : "library";
  const segIndex = Math.max(
    0,
    TOP_SEGMENTS.findIndex((s) => s.id === topSegId),
  );
  const modulePct = Math.round(
    (completedTopicIds.length / Math.max(1, CURRICULUM_MODULE_COUNT)) * 100,
  );

  return (
    <section className="screen" aria-label="Jalur Kurikulum Upword">
      <div className="between page-actions" style={{ marginBottom: 4 }}>
        <div>
          <p className="mut" style={{ margin: "0 0 2px", fontSize: 12.5 }}>
            Kurikulum Pra-A1 ke C1+
          </p>
          <h1 className="page-title">Jalur</h1>
        </div>
        <button
          type="button"
          className="sf round"
          onClick={onOpenSearch}
          aria-label="Cari modul atau pelajaran"
        >
          <Search className="i" />
        </button>
      </div>

      {/* 3-Way Segmented Switch */}
      <div
        className="sf seg progres-switch"
        role="tablist"
        aria-label="Bagian jalur belajar"
        style={{ "--s": segIndex, "--n": TOP_SEGMENTS.length } as React.CSSProperties}
      >
        <span className="th" aria-hidden="true" />
        {TOP_SEGMENTS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={topSegId === item.id}
            className={topSegId === item.id ? "on" : undefined}
            onClick={() => {
              if (item.id === "mastery") onChangeSegment("mastery");
              else if (item.id === "roadmap") onChangeSegment("roadmap");
              else onChangeSegment(segment === "tracks" ? "tracks" : "modules");
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <Suspense
        fallback={
          <div className="sf" style={{ padding: 24, textAlign: "center" }}>
            <span className="mut" style={{ fontSize: 13 }}>
              Memuat kurikulum...
            </span>
          </div>
        }
      >
        {segment === "mastery" && (
          <MasteryPathView
            attempts={attempts}
            onOpenUnit={(unitId) => {
              onChangeSubMode("unit", { unitId });
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onStartAssessmentBattery={onStartAssessmentBattery}
            onOpenDiagnostic={onOpenDiagnostic}
          />
        )}

        {segment === "roadmap" && (
          <RoadmapView
            onTabChange={onNavigateRoadmapTask}
            attempts={attempts}
            onStartTopicExercise={onStartTopicExercise}
          />
        )}

        {isLibrary && (
          <div className="space-y-4">
            {/* Inner Library Switcher (40 Modules vs 8 Tracks) */}
            <div className="row" style={{ gap: 8 }}>
              <button
                type="button"
                className={`chip-pill${segment === "modules" ? " on" : ""}`}
                style={{ flex: 1, minHeight: 40, fontSize: 12.5, justifyContent: "center" }}
                onClick={() => onChangeSegment("modules")}
              >
                40 Modul ({completedTopicIds.length}/{CURRICULUM_MODULE_COUNT})
              </button>
              <button
                type="button"
                className={`chip-pill${segment === "tracks" ? " on" : ""}`}
                style={{ flex: 1, minHeight: 40, fontSize: 12.5, justifyContent: "center" }}
                onClick={() => onChangeSegment("tracks")}
              >
                8 Jalur Spesialisasi
              </button>
            </div>

            {segment === "modules" ? (
              <>
                {nextModule && (
                  <button
                    type="button"
                    className="sol c-dune home-action"
                    style={{ width: "100%", padding: 18, textAlign: "left" }}
                    onClick={() => onChangeSubMode("modules", { topicId: nextModule.id })}
                  >
                    <div className="between" style={{ alignItems: "center", gap: 8 }}>
                      <span className="chip" style={{ fontSize: 11 }}>
                        <BookOpen style={{ width: 13, height: 13 }} />
                        Modul {nextModule.moduleNumber} · CEFR {nextModule.cefrBand}
                      </span>
                      <span style={{ fontSize: 12, fontWeight: 700, opacity: 0.9 }}>
                        {completedTopicIds.length}/{CURRICULUM_MODULE_COUNT} ({modulePct}%)
                      </span>
                    </div>
                    <strong
                      style={{
                        display: "block",
                        fontSize: 19,
                        lineHeight: 1.24,
                        marginTop: 10,
                        color: "#ffffff",
                      }}
                    >
                      {nextModule.title}
                    </strong>
                    <p
                      style={{
                        margin: "4px 0 0",
                        fontSize: 12.5,
                        color: "rgba(255, 255, 255, 0.84)",
                        lineHeight: 1.4,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {nextModule.subtitle}
                    </p>
                    <div
                      style={{
                        marginTop: 12,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        padding: "9px 15px",
                        borderRadius: 999,
                        background: "#ffffff",
                        color: "#09090b",
                        fontSize: 12.5,
                        fontWeight: 700,
                      }}
                    >
                      <span>Lanjutkan Modul</span>
                      <ArrowRight style={{ width: 14, height: 14 }} />
                    </div>
                  </button>
                )}

                <div className="sf" style={{ padding: 14, borderRadius: 24 }}>
                  <div className="relative">
                    <Search className="w-4 h-4 text-[var(--text-tertiary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={moduleQuery}
                      onChange={(e) => setModuleQuery(e.target.value)}
                      placeholder="Cari 40 modul (Tenses, Passive, Inversion)..."
                      className="w-full pl-10 pr-3 py-2.5 rounded-2xl apple-sub-box text-sm text-[var(--text-primary)] outline-none"
                    />
                  </div>
                  <div className="chips-scroll" role="tablist" aria-label="Filter level CEFR modul">
                    {CEFR_FILTERS.map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        role="tab"
                        aria-selected={cefrFilter === lvl}
                        className={`chip-pill${cefrFilter === lvl ? " on" : ""}`}
                        style={{ minHeight: 38, padding: "0 13px", fontSize: 12 }}
                        onClick={() => setCefrFilter(lvl)}
                      >
                        {lvl === "all" ? `Semua (${CURRICULUM_MODULE_COUNT})` : lvl}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="sf list" style={{ borderRadius: 24 }}>
                  {filteredModules.length === 0 ? (
                    <div style={{ padding: "20px 6px", textAlign: "center" }}>
                      <span className="mut" style={{ fontSize: 13 }}>
                        Tidak ada modul yang cocok.
                      </span>
                    </div>
                  ) : (
                    filteredModules.map((mod) => {
                      const isDone = completedSet.has(mod.id);
                      return (
                        <button
                          key={mod.id}
                          type="button"
                          className="it"
                          onClick={() => onChangeSubMode("modules", { topicId: mod.id })}
                        >
                          <span
                            style={{
                              width: 36,
                              height: 36,
                              borderRadius: 12,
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
                              <CheckCircle2 style={{ width: 17, height: 17 }} />
                            ) : (
                              String(mod.moduleNumber).padStart(2, "0")
                            )}
                          </span>
                          <span style={{ flex: 1, minWidth: 0 }}>
                            <b
                              style={{
                                display: "block",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {mod.title}
                            </b>
                            <small style={{ display: "flex", alignItems: "center", gap: 6 }}>
                              <span>{mod.cefrBand}</span>
                              <span>·</span>
                              <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
                                <Clock style={{ width: 11, height: 11 }} /> ~15 mnt
                              </span>
                            </small>
                          </span>
                          <ArrowRight
                            className="i mut"
                            style={{ width: 16, height: 16, flex: "none" }}
                          />
                        </button>
                      );
                    })
                  )}
                </div>
              </>
            ) : (
              <TracksView
                initialTrackSlug={activeTrackSlug}
                onOpenLesson={(trackSlug, lessonSlug) =>
                  onChangeSubMode("lesson", { trackSlug, lessonSlug })
                }
              />
            )}
          </div>
        )}
      </Suspense>
    </section>
  );
};
