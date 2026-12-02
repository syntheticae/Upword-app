import React, { Suspense, useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  Dumbbell,
  FastForward,
  Headphones,
  Layers,
  Search,
} from "lucide-react";
import {
  CURRICULUM_META,
  CURRICULUM_MODULE_COUNT,
  REQUIRED_CURRICULUM_ID_SET,
  REQUIRED_CURRICULUM_META,
  ROADMAP_PHASES,
  TRACK_COUNT,
  normalizeActiveCompletedTopics,
  type CurriculumModuleMeta,
  type PairedSkillLink,
  type RoadmapPhaseMeta,
} from "../data/curriculumMeta";
import {
  ASSESSMENT_BATTERIES,
  EXERCISE_TOPICS,
  type AssessmentBatteryMeta,
  type ExerciseTopicMeta,
} from "../data/structured-exercises-meta";
import { progressRepository } from "../services/storage";
import type { AttemptRecord, LearnSegment } from "../types";
import type { RoadmapTask } from "../types/roadmap";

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

export type LearnSubMode = "hub" | "modules" | "lesson";

interface LearnScreenProps {
  segment: LearnSegment;
  onChangeSegment: (seg: LearnSegment) => void;
  subMode: LearnSubMode;
  activeTopicId?: string;
  activeTrackSlug?: string;
  activeLessonSlug?: string;
  activeCompletedTopics?: string[];
  activeCompletedLessons?: string[];
  onChangeSubMode: (
    mode: LearnSubMode,
    opts?: { topicId?: string; trackSlug?: string; lessonSlug?: string },
  ) => void;
  onBackFromSubMode: () => void;
  onNavigateRoadmapTask: (tabId: string, options?: RoadmapTask["targetOptions"]) => void;
  onOpenSearch: () => void;
  attempts?: AttemptRecord[];
  onStartTopicExercise?: (topic: ExerciseTopicMeta) => void;
  onStartAssessmentBattery?: (battery: AssessmentBatteryMeta) => void;
  onRecordAttempt?: (attempt: Omit<AttemptRecord, "id" | "created_at">) => void;
  onOpenLabTool?: (toolId: string) => void;
  onStartPhasePreTest?: (phase: RoadmapPhaseMeta) => void;
}

const TOP_SEGMENTS: Array<{ id: LearnSegment; label: string }> = [
  { id: "roadmap", label: "Core Roadmap" },
  { id: "tracks", label: "Specializations" },
  { id: "plan", label: "Study Plan" },
];

const CEFR_FILTERS = ["all", "A1", "A2", "B1", "B2", "C1"] as const;
const REV_ACK_STORAGE_KEY = "upword_curriculum_rev_ack_v1";

function readRevisionAckMap(): Record<string, number> {
  if (typeof window === "undefined" || !window.localStorage) return {};
  try {
    const raw = window.localStorage.getItem(REV_ACK_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return {};
    const out: Record<string, number> = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof v === "number" && Number.isFinite(v)) out[k] = v;
    }
    return out;
  } catch {
    return {};
  }
}

export const LearnScreen: React.FC<LearnScreenProps> = ({
  segment,
  onChangeSegment,
  subMode,
  activeTopicId,
  activeTrackSlug,
  activeLessonSlug,
  activeCompletedTopics,
  activeCompletedLessons,
  onChangeSubMode,
  onBackFromSubMode,
  onNavigateRoadmapTask,
  onOpenSearch,
  attempts = [],
  onStartTopicExercise,
  onStartAssessmentBattery,
  onRecordAttempt,
  onOpenLabTool,
  onStartPhasePreTest,
}) => {
  const [completedTopicIds, setCompletedTopicIds] = useState<string[]>(
    () => normalizeActiveCompletedTopics(activeCompletedTopics),
  );
  const [cefrFilter, setCefrFilter] = useState<(typeof CEFR_FILTERS)[number]>("all");
  const [moduleQuery, setModuleQuery] = useState("");
  const [collapsedPhases, setCollapsedPhases] = useState<Record<number, boolean>>({});
  const [expandedOptionalPhases, setExpandedOptionalPhases] = useState<Record<number, boolean>>({});
  const [revAckMap, setRevAckMap] = useState<Record<string, number>>(() => readRevisionAckMap());

  useEffect(() => {
    if (activeCompletedTopics) {
      setCompletedTopicIds(normalizeActiveCompletedTopics(activeCompletedTopics));
    }
  }, [activeCompletedTopics]);

  useEffect(() => {
    setRevAckMap(readRevisionAckMap());
    progressRepository.getProgress().then((p) => {
      setCompletedTopicIds(normalizeActiveCompletedTopics(p.completedTopics));
    });
  }, [subMode, segment]);

  const completedSet = useMemo(() => new Set(completedTopicIds), [completedTopicIds]);
  const moduleById = useMemo(() => {
    const map = new Map<string, CurriculumModuleMeta>();
    CURRICULUM_META.forEach((m) => map.set(m.id, m));
    return map;
  }, []);

  const nextModule = useMemo(
    () => REQUIRED_CURRICULUM_META.find((m) => !completedSet.has(m.id)) || REQUIRED_CURRICULUM_META[0],
    [completedSet],
  );

  const nextModulePhase = useMemo(
    () =>
      ROADMAP_PHASES.find((p) => p.phaseNumber === nextModule?.phaseNumber) ||
      ROADMAP_PHASES[0],
    [nextModule],
  );

  const filteredPhases = useMemo(() => {
    const q = moduleQuery.trim().toLowerCase();
    const matchesQuery = (m: CurriculumModuleMeta, phase: RoadmapPhaseMeta): boolean => {
      if (!q) return true;
      return (
        m.title.toLowerCase().includes(q) ||
        m.subtitle.toLowerCase().includes(q) ||
        String(m.moduleNumber).toLowerCase().includes(q) ||
        phase.fullName.toLowerCase().includes(q) ||
        m.usedInExams.some((exam) => exam.toLowerCase().includes(q))
      );
    };

    return ROADMAP_PHASES.filter(
      (phase) => cefrFilter === "all" || phase.cefr === cefrFilter,
    )
      .map((phase) => {
        const allPhaseModules = phase.moduleIds
          .map((id) => moduleById.get(id))
          .filter((m): m is CurriculumModuleMeta => Boolean(m));
        const requiredAll = allPhaseModules.filter((m) => !m.isOptionalEnrichment);
        const optionalAll = allPhaseModules.filter((m) => Boolean(m.isOptionalEnrichment));
        const requiredTotal = requiredAll.length;
        const requiredDone = requiredAll.filter((m) => completedSet.has(m.id)).length;
        const requiredModules = requiredAll.filter((m) => matchesQuery(m, phase));
        const optionalModules = optionalAll.filter((m) => matchesQuery(m, phase));
        return {
          phase,
          requiredTotal,
          requiredDone,
          requiredModules,
          optionalModules,
        };
      })
      .filter((entry) => entry.requiredModules.length > 0 || entry.optionalModules.length > 0);
  }, [cefrFilter, moduleQuery, moduleById, completedSet]);

  const togglePhase = (phaseNumber: number) => {
    setCollapsedPhases((prev) => ({ ...prev, [phaseNumber]: !prev[phaseNumber] }));
  };

  const toggleOptionalPhase = (phaseNumber: number) => {
    setExpandedOptionalPhases((prev) => ({ ...prev, [phaseNumber]: !prev[phaseNumber] }));
  };

  const handleOpenPairedSkill = (skill: PairedSkillLink) => {
    if (skill.targetType === "lesson" && skill.trackSlug && skill.lessonSlug) {
      onChangeSubMode("lesson", { trackSlug: skill.trackSlug, lessonSlug: skill.lessonSlug });
      return;
    }
    if (skill.targetType === "labTool" && skill.labTool) {
      onOpenLabTool?.(skill.labTool);
    }
  };

  const launchPhaseExercise = (phase: RoadmapPhaseMeta) => {
    if (!onStartTopicExercise) return;
    const match = EXERCISE_TOPICS.find((t) =>
      phase.alignedExerciseDomainIds.includes(t.domainId),
    );
    if (match) onStartTopicExercise(match);
  };

  const launchPhaseAssessment = (phase: RoadmapPhaseMeta) => {
    if (!onStartAssessmentBattery) return;
    const match = ASSESSMENT_BATTERIES.find((b) =>
      phase.alignedBatteryIds.includes(b.id),
    );
    if (match) onStartAssessmentBattery(match);
  };

  if (subMode !== "hub") {
    const subTitle =
      subMode === "modules"
        ? `Roadmap (${CURRICULUM_MODULE_COUNT} Modul Wajib)`
        : "Materi Spesialisasi";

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

  const segIndex = Math.max(
    0,
    TOP_SEGMENTS.findIndex((s) => s.id === segment),
  );
  const completedCount = completedTopicIds.filter((id) => REQUIRED_CURRICULUM_ID_SET.has(id)).length;
  const modulePct = Math.min(
    100,
    Math.round((completedCount / Math.max(1, CURRICULUM_MODULE_COUNT)) * 100),
  );
  const showPhoneticsHighlight = /alfabet|ejaan|fonetik|pronunciation|bunyi|dikte|stress/i.test(
    moduleQuery.trim(),
  );

  const renderModuleRow = (mod: CurriculumModuleMeta, phase: RoadmapPhaseMeta) => {
    const isDone = completedSet.has(mod.id);
    const needsRevisionReview =
      isDone &&
      (mod.contentRevision ?? 1) >= 2 &&
      (revAckMap[mod.id] ?? 0) < (mod.contentRevision ?? 1);
    return (
      <button
        key={mod.id}
        type="button"
        className="it"
        onClick={() => onChangeSubMode("modules", { topicId: mod.id })}
      >
        <span
          data-phase-tone={isDone ? phase.tone : undefined}
          className={isDone ? "gm-cta-grad" : undefined}
          style={
            isDone
              ? {
                  width: 36,
                  height: 36,
                  borderRadius: 12,
                  display: "grid",
                  placeItems: "center",
                  flex: "none",
                  padding: 0,
                  color: "#ffffff",
                  boxShadow: "none",
                  border: "none",
                }
              : {
                  width: 36,
                  height: 36,
                  borderRadius: 12,
                  display: "grid",
                  placeItems: "center",
                  flex: "none",
                  fontSize: 11.5,
                  fontWeight: 700,
                  background: "var(--ctrl)",
                  color: "var(--ink)",
                  border: "1px solid var(--line)",
                }
          }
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
          <small style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6 }}>
            <span>{mod.cefrBand}</span>
            <span>·</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
              <Clock style={{ width: 11, height: 11 }} /> ~{mod.estimatedMinutes || 15} mnt
            </span>
            {needsRevisionReview && (
              <span
                className="text-amber-700 dark:text-amber-300"
                style={{
                  fontSize: 9.5,
                  fontWeight: 700,
                  padding: "1px 7px",
                  borderRadius: 999,
                  background: "rgba(245, 158, 11, 0.14)",
                  border: "1px solid rgba(245, 158, 11, 0.35)",
                  lineHeight: 1.4,
                }}
              >
                Materi Diperbarui
              </span>
            )}
          </small>
          {mod.usedInExams && mod.usedInExams.length > 0 && (
            <span
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: 4,
                marginTop: 4,
              }}
            >
              <span
                className="mut"
                style={{
                  fontSize: 9.5,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                }}
              >
                Dipakai di:
              </span>
              {mod.usedInExams.slice(0, 3).map((examLabel) => (
                <span
                  key={examLabel}
                  style={{
                    fontSize: 9.5,
                    fontWeight: 600,
                    padding: "1px 7px",
                    borderRadius: 999,
                    background: "var(--ctrl)",
                    border: "1px solid var(--line)",
                    color: "var(--mut)",
                    lineHeight: 1.4,
                  }}
                >
                  {examLabel}
                </span>
              ))}
            </span>
          )}
        </span>
        <ArrowRight className="i mut" style={{ width: 16, height: 16, flex: "none" }} />
      </button>
    );
  };

  return (
    <section className="screen" aria-label="Roadmap Kurikulum Upword">
      <div className="between page-actions" style={{ marginBottom: 4 }}>
        <div>
          <p className="mut" style={{ margin: "0 0 2px", fontSize: 12.5 }}>
            5 Fase CEFR A1-C1 · {completedCount}/{CURRICULUM_MODULE_COUNT} Modul Wajib · {TRACK_COUNT} Jalur
          </p>
          <h1 className="page-title">Roadmap</h1>
        </div>
        <button
          type="button"
          className="sf round"
          onClick={onOpenSearch}
          aria-label="Cari modul atau spesialisasi"
        >
          <Search className="i" />
        </button>
      </div>

      {/* 3-Way Unified Roadmap Switch */}
      <div
        className="sf seg progres-switch"
        role="tablist"
        aria-label="Bagian Roadmap"
        style={{ "--s": segIndex, "--n": TOP_SEGMENTS.length } as React.CSSProperties}
      >
        <span className="th" aria-hidden="true" />
        {TOP_SEGMENTS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={segment === item.id}
            className={segment === item.id ? "on" : undefined}
            onClick={() => onChangeSegment(item.id)}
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
        {segment === "roadmap" && (
          <div className="space-y-4">
            {/* Hero Next Module Card */}
            {nextModule && (
              <button
                type="button"
                className={`sol ${nextModulePhase?.tone || "c-dune"} home-action`}
                style={{ width: "100%", padding: 18, textAlign: "left" }}
                onClick={() => onChangeSubMode("modules", { topicId: nextModule.id })}
              >
                <div className="between" style={{ alignItems: "center", gap: 8 }}>
                  <span className="chip" style={{ fontSize: 11 }}>
                    <BookOpen style={{ width: 13, height: 13 }} />
                    Fase {nextModule.phaseNumber} ({nextModule.cefrBand}) · Modul{" "}
                    {nextModule.moduleNumber}
                  </span>
                  <span style={{ fontSize: 12, fontWeight: 700, opacity: 0.92 }}>
                    {completedCount}/{CURRICULUM_MODULE_COUNT} ({modulePct}%)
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
                    color: "rgba(255, 255, 255, 0.86)",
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

            {/* Search & CEFR Phase Filters */}
            <div className="sf" style={{ padding: 14, borderRadius: 24 }}>
              <div className="relative">
                <Search className="w-4 h-4 text-[var(--text-tertiary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={moduleQuery}
                  onChange={(e) => setModuleQuery(e.target.value)}
                  placeholder="Cari modul (Pronoun, Tenses, Passive, Clauses...)"
                  className="w-full pl-10 pr-3 py-2.5 rounded-2xl apple-sub-box text-sm text-[var(--text-primary)] outline-none"
                />
              </div>
              <div className="chips-scroll" role="tablist" aria-label="Filter fase CEFR">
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

            {/* 1-Line Phonetics & Dictation Shortcut */}
            <button
              type="button"
              className="sf home-action"
              onClick={() =>
                onChangeSubMode("lesson", {
                  trackSlug: "pronunciation-speaking",
                  lessonSlug: "spelling-numbers-dictation-survival",
                })
              }
              style={{
                width: "100%",
                padding: "11px 14px",
                borderRadius: 18,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 10,
                textAlign: "left",
                borderColor: showPhoneticsHighlight ? "var(--line-strong)" : undefined,
              }}
            >
              <span
                style={{
                  fontSize: 12,
                  color: "var(--mut)",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  flex: 1,
                  minWidth: 0,
                }}
              >
                Alfabet &amp; Fonetik IPA:{" "}
                <strong style={{ color: "var(--ink)" }}>
                  Speaking, Phonetics &amp; Dictation Clarity
                </strong>
              </span>
              <ArrowRight className="i mut" style={{ width: 14, height: 14, flex: "none" }} />
            </button>

            {/* 5 CEFR Phase Groups */}
            {filteredPhases.length === 0 ? (
              <div className="sf" style={{ padding: 24, borderRadius: 24, textAlign: "center" }}>
                <span className="mut" style={{ fontSize: 13 }}>
                  Tidak ada modul yang cocok dengan pencarian ini.
                </span>
              </div>
            ) : (
              filteredPhases.map(({ phase, requiredTotal, requiredDone, requiredModules, optionalModules }) => {
                const phasePct = Math.min(
                  100,
                  Math.round((requiredDone / Math.max(1, requiredTotal)) * 100),
                );
                const isCollapsed = Boolean(collapsedPhases[phase.phaseNumber]) && !moduleQuery.trim();
                const canPreTestSkip = phase.phaseNumber <= 4 && phasePct < 100 && Boolean(onStartPhasePreTest);
                const isOptionalExpanded =
                  Boolean(expandedOptionalPhases[phase.phaseNumber]) ||
                  (moduleQuery.trim().length > 0 && optionalModules.length > 0);

                return (
                  <div
                    key={phase.phaseNumber}
                    className="sf"
                    style={{ borderRadius: 24, overflow: "hidden" }}
                  >
                    {/* Phase Header */}
                    <button
                      type="button"
                      onClick={() => togglePhase(phase.phaseNumber)}
                      aria-expanded={!isCollapsed}
                      className="w-full text-left"
                      style={{ padding: "15px 16px 12px" }}
                    >
                      <div className="between" style={{ alignItems: "center", gap: 8 }}>
                        <span className="eyebrow" style={{ margin: 0 }} title={phase.cefrReferenceHint}>
                          Fase {phase.phaseNumber} · CEFR {phase.cefr} · {phase.phaseDurationLabel}
                        </span>
                        <span
                          className="mut"
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 4,
                            fontSize: 12,
                            fontWeight: 700,
                          }}
                        >
                          <span>
                            {requiredDone}/{requiredTotal}
                          </span>
                          {isCollapsed ? (
                            <ChevronDown style={{ width: 15, height: 15 }} />
                          ) : (
                            <ChevronUp style={{ width: 15, height: 15 }} />
                          )}
                        </span>
                      </div>
                      <h2
                        style={{
                          margin: "4px 0 3px",
                          fontSize: 16.5,
                          fontWeight: 700,
                          color: "var(--ink)",
                        }}
                      >
                        {phase.title}
                      </h2>
                      <p
                        className="mut"
                        style={{
                          margin: 0,
                          fontSize: 12,
                          lineHeight: 1.45,
                        }}
                      >
                        {phase.subtitle}
                      </p>
                      <div
                        style={{
                          marginTop: 10,
                          height: 5,
                          borderRadius: 999,
                          background: "var(--track)",
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            width: `${phasePct}%`,
                            height: "100%",
                            borderRadius: 999,
                            background: "var(--acc)",
                            transition: "width 240ms ease",
                          }}
                        />
                      </div>
                    </button>

                    {/* Aligned Exercises, Assessment, Pre-Test & Parallel Skills */}
                    {!isCollapsed && (
                      <>
                        <div
                          style={{
                            display: "flex",
                            gap: 8,
                            padding: "0 16px 10px",
                            flexWrap: "wrap",
                          }}
                        >
                          {onStartTopicExercise && (
                            <button
                              type="button"
                              onClick={() => launchPhaseExercise(phase)}
                              className="chip-pill"
                              style={{ minHeight: 34, padding: "0 12px", fontSize: 11.5 }}
                            >
                              <Dumbbell style={{ width: 12.5, height: 12.5 }} />
                              <span>Latihan Fase {phase.phaseNumber}</span>
                            </button>
                          )}
                          {onStartAssessmentBattery && (
                            <button
                              type="button"
                              onClick={() => launchPhaseAssessment(phase)}
                              className="chip-pill"
                              style={{ minHeight: 34, padding: "0 12px", fontSize: 11.5 }}
                            >
                              <Award style={{ width: 12.5, height: 12.5 }} />
                              <span>Assessment {phase.cefr}</span>
                            </button>
                          )}
                          {canPreTestSkip && onStartPhasePreTest && (
                            <button
                              type="button"
                              onClick={() => onStartPhasePreTest(phase)}
                              className="chip-pill on"
                              style={{ minHeight: 34, padding: "0 12px", fontSize: 11.5 }}
                            >
                              <FastForward style={{ width: 12.5, height: 12.5 }} />
                              <span>Lewati Fase (Pre-Test)</span>
                            </button>
                          )}
                        </div>

                        {phase.pairedSkills.length > 0 && (
                          <div
                            style={{
                              padding: "0 16px 12px",
                              display: "grid",
                              gap: 6,
                            }}
                          >
                            <span
                              className="mut"
                              style={{
                                fontSize: 10.5,
                                fontWeight: 700,
                                textTransform: "uppercase",
                                letterSpacing: "0.05em",
                              }}
                            >
                              Latihan Skill Paralel
                            </span>
                            <div className="chips-scroll" style={{ margin: 0, paddingBottom: 0 }}>
                              {phase.pairedSkills.map((skill) => (
                                <button
                                  key={skill.id}
                                  type="button"
                                  onClick={() => handleOpenPairedSkill(skill)}
                                  className="chip-pill"
                                  style={{ minHeight: 34, padding: "0 11px", fontSize: 11.5 }}
                                >
                                  {skill.targetType === "lesson" ? (
                                    <Compass style={{ width: 12, height: 12 }} />
                                  ) : (
                                    <Headphones style={{ width: 12, height: 12 }} />
                                  )}
                                  <span>{skill.label}</span>
                                  <span className="mut" style={{ fontSize: 10, fontWeight: 700 }}>
                                    {skill.badge}
                                  </span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {requiredModules.length > 0 && (
                          <div
                            className="list"
                            style={{ borderTop: "1px solid var(--line)", padding: "4px 16px" }}
                          >
                            {requiredModules.map((mod) => renderModuleRow(mod, phase))}
                          </div>
                        )}

                        {optionalModules.length > 0 && (
                          <div style={{ borderTop: "1px solid var(--line)" }}>
                            <button
                              type="button"
                              aria-expanded={isOptionalExpanded}
                              onClick={() => toggleOptionalPhase(phase.phaseNumber)}
                              className="w-full text-left"
                              style={{
                                padding: "12px 16px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: 10,
                              }}
                            >
                              <span
                                style={{
                                  display: "inline-flex",
                                  alignItems: "center",
                                  gap: 7,
                                  fontSize: 12,
                                  fontWeight: 700,
                                  color: "var(--ink)",
                                }}
                              >
                                <Layers style={{ width: 13.5, height: 13.5, opacity: 0.75 }} />
                                <span>
                                  {phase.cefr === "C1"
                                    ? "Pengayaan C1 (Target Band 8.0+ / TOEFL 5.5-6.0)"
                                    : `Pengayaan Opsional (${optionalModules.length} Modul)`}
                                </span>
                              </span>
                              {isOptionalExpanded ? (
                                <ChevronUp className="mut" style={{ width: 15, height: 15 }} />
                              ) : (
                                <ChevronDown className="mut" style={{ width: 15, height: 15 }} />
                              )}
                            </button>
                            {isOptionalExpanded && (
                              <div
                                className="list"
                                style={{ borderTop: "1px solid var(--line)", padding: "4px 16px" }}
                              >
                                {optionalModules.map((mod) => renderModuleRow(mod, phase))}
                              </div>
                            )}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}

        {segment === "tracks" && (
          <TracksView
            initialTrackSlug={activeTrackSlug}
            activeCompletedLessons={activeCompletedLessons}
            onOpenLesson={(trackSlug, lessonSlug) =>
              onChangeSubMode("lesson", { trackSlug, lessonSlug })
            }
          />
        )}

        {segment === "plan" && (
          <RoadmapView
            onTabChange={onNavigateRoadmapTask}
            attempts={attempts}
            onStartTopicExercise={onStartTopicExercise}
          />
        )}
      </Suspense>
    </section>
  );
};
