import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  CheckCircle2,
  Circle,
  Clock,
  ArrowRight,
  Settings2,
  Calendar,
  ChevronDown,
  ChevronUp,
  Lock,
  Target,
} from "lucide-react";
import { progressRepository } from "@/services/storage";
import {
  UserRoadmapProgress,
  RoadmapTargetId,
  RoadmapTask,
  RoadmapDayPlan,
} from "@/types/roadmap";
import { TargetSelectionModal } from "@/components/roadmap/TargetSelectionModal";
import {
  computeRemedialTopicRecommendations,
  type ExerciseTopicMeta,
} from "@/data/structured-exercises-meta";
import { estimateHoursToNextCefr } from "@/lib/roadmapEngine";
import { getMistakeItems } from "@/lib/mistakeBankService";
import type { AttemptRecord } from "@/types";
import { clsx } from "clsx";

interface RoadmapViewProps {
  onTabChange: (tabId: string, options?: RoadmapTask["targetOptions"]) => void;
  attempts?: AttemptRecord[];
  onStartTopicExercise?: (topic: ExerciseTopicMeta) => void;
}

export function RoadmapView({
  onTabChange,
  attempts = [],
  onStartTopicExercise,
}: RoadmapViewProps) {
  const [roadmap, setRoadmap] = useState<UserRoadmapProgress | null>(null);
  const [selectedPhase, setSelectedPhase] = useState<number | "all">("all");
  const [expandedPhases, setExpandedPhases] = useState<Record<number, boolean>>({});
  const [expandedDays, setExpandedDays] = useState<Record<number, boolean>>({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const activeDayRef = useRef<HTMLDivElement | null>(null);

  const remedialRecs = useMemo(() => {
    const mistakeCats = getMistakeItems()
      .filter((m) => m.isMistake)
      .map((m) => m.ruleCategory || "");
    return computeRemedialTopicRecommendations(attempts, mistakeCats, 3);
  }, [attempts]);

  useEffect(() => {
    progressRepository.getRoadmap().then((rm) => {
      setRoadmap(rm);
      const current = rm.days.find((d) => d.isCurrentDay) || rm.days[0];
      if (current) {
        setExpandedPhases({ [current.phase]: true });
        setExpandedDays({ [current.dayNumber]: true });
      }
    });
  }, []);

  const totalTasks = useMemo(() => {
    if (!roadmap) return 0;
    return roadmap.days.reduce((acc, d) => acc + d.tasks.length, 0);
  }, [roadmap]);

  const completedTasksCount = useMemo(() => {
    if (!roadmap) return 0;
    return roadmap.days.reduce(
      (acc, d) => acc + d.tasks.filter((t) => t.completed).length,
      0,
    );
  }, [roadmap]);

  const completedDaysCount = useMemo(() => {
    if (!roadmap) return 0;
    return roadmap.days.filter((d) => d.isCompleted).length;
  }, [roadmap]);

  const overallPercentage =
    totalTasks > 0 ? Math.round((completedTasksCount / totalTasks) * 100) : 0;

  const handleTaskToggle = async (taskId: string) => {
    const updatedUserProgress = await progressRepository.toggleRoadmapTask(taskId);
    if (updatedUserProgress.roadmap) {
      setRoadmap(updatedUserProgress.roadmap);
    }
  };

  const handleSwitchTarget = async (newTargetId: RoadmapTargetId) => {
    const updated = await progressRepository.switchRoadmapTarget(newTargetId);
    if (updated.roadmap) {
      setRoadmap(updated.roadmap);
      const current =
        updated.roadmap.days.find((d) => d.isCurrentDay) || updated.roadmap.days[0];
      if (current) {
        setExpandedPhases({ [current.phase]: true });
        setExpandedDays({ [current.dayNumber]: true });
      }
    }
    setIsModalOpen(false);
  };

  const scrollToActiveDay = () => {
    if (!roadmap) return;
    const current = roadmap.days.find((d) => d.isCurrentDay) || roadmap.days[0];
    if (current) {
      setSelectedPhase("all");
      setExpandedPhases((prev) => ({ ...prev, [current.phase]: true }));
      setExpandedDays((prev) => ({ ...prev, [current.dayNumber]: true }));
    }
    window.setTimeout(() => {
      activeDayRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 60);
  };

  if (!roadmap) {
    return (
      <div className="sf" style={{ padding: 28, textAlign: "center" }}>
        <p className="mut" style={{ margin: 0, fontSize: 13 }}>
          Menyusun peta belajar harian...
        </p>
      </div>
    );
  }

  const activeDayPlan =
    roadmap.days.find((d) => d.isCurrentDay) ||
    roadmap.days[roadmap.currentDayIndex] ||
    roadmap.days[0];

  const presetFallbackCefr =
    roadmap.targetId === "foundation-30"
      ? "A1"
      : roadmap.targetId === "academic-writing-30"
        ? "A2"
        : "B1";
  const cambridgeEst = estimateHoursToNextCefr(
    roadmap.diagnosticLevelAtStart,
    presetFallbackCefr,
  );

  const phasesMeta = [
    { phase: 1, title: "Fase 1 · Fondasi Inti" },
    { phase: 2, title: "Fase 2 · Penguatan Struktur" },
    { phase: 3, title: "Fase 3 · Akselerasi & Ujian" },
  ];

  const visiblePhases = phasesMeta
    .filter((p) => selectedPhase === "all" || p.phase === selectedPhase)
    .map((p) => {
      const days = roadmap.days.filter((d) => d.phase === p.phase);
      const doneDays = days.filter((d) => d.isCompleted).length;
      return { ...p, days, doneDays };
    })
    .filter((p) => p.days.length > 0);

  const renderDayCard = (dayPlan: RoadmapDayPlan) => {
    const isCurrent = dayPlan.isCurrentDay;
    const isDone = dayPlan.isCompleted;
    const isLocked = !dayPlan.isUnlocked && !isDone && !isCurrent;
    const isExpanded = Boolean(expandedDays[dayPlan.dayNumber]);
    const doneTasks = dayPlan.tasks.filter((t) => t.completed).length;
    const totalMins = dayPlan.tasks.reduce((acc, t) => acc + t.estimatedMinutes, 0);

    return (
      <div
        key={dayPlan.dayNumber}
        ref={isCurrent ? activeDayRef : null}
        className={clsx(
          "rounded-2xl border overflow-hidden",
          isCurrent
            ? "apple-card border-[var(--line-strong)]"
            : "apple-sub-box border-[var(--line)]",
          isLocked && !isExpanded && "opacity-60",
        )}
      >
        <button
          type="button"
          aria-expanded={isExpanded}
          onClick={() =>
            setExpandedDays((prev) => ({
              ...prev,
              [dayPlan.dayNumber]: !isExpanded,
            }))
          }
          className="w-full p-3.5 flex items-center justify-between gap-2.5 text-left min-h-[56px]"
        >
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <span
              className="px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0"
              style={{
                background: isCurrent
                  ? "var(--cta)"
                  : isDone
                    ? "color-mix(in srgb, var(--ok) 16%, transparent)"
                    : "var(--ctrl)",
                color: isCurrent ? "var(--ctat)" : isDone ? "var(--ok)" : "var(--mut)",
              }}
            >
              H{String(dayPlan.dayNumber).padStart(2, "0")}
            </span>

            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-bold text-[var(--text-primary)] truncate m-0">
                {dayPlan.themeTitle}
              </h3>
              <p className="text-[11.5px] text-[var(--text-tertiary)] m-0 mt-0.5">
                {doneTasks}/{dayPlan.tasks.length} langkah · ~{totalMins} mnt
                {isDone ? " · Selesai" : ""}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0 text-[var(--text-tertiary)]">
            {isDone ? (
              <CheckCircle2 className="w-4 h-4 text-[var(--ok)]" />
            ) : isLocked ? (
              <Lock className="w-3.5 h-3.5" />
            ) : null}
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {isExpanded && (
          <div className="px-3.5 pb-3.5 pt-2 space-y-2 border-t border-[var(--line)]">
            {dayPlan.tasks.map((task, tIdx) => (
              <div
                key={task.id}
                className="p-3 rounded-2xl border border-[var(--line)] apple-card flex items-center justify-between gap-2.5"
              >
                <div className="flex items-start gap-2.5 min-w-0 flex-1">
                  <button
                    type="button"
                    disabled={isLocked}
                    onClick={() => void handleTaskToggle(task.id)}
                    aria-label={
                      task.completed ? `Batalkan ${task.title}` : `Tandai selesai ${task.title}`
                    }
                    className="w-10 h-10 -ml-1 rounded-full flex items-center justify-center shrink-0 disabled:opacity-45"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-[var(--ok)]" />
                    ) : (
                      <Circle className="w-5 h-5 text-[var(--text-tertiary)]" />
                    )}
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--text-tertiary)]">
                      <span>Langkah {tIdx + 1}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-0.5">
                        <Clock className="w-3 h-3" /> {task.estimatedMinutes}m
                      </span>
                    </div>
                    <h4
                      className={clsx(
                        "text-xs font-bold leading-snug line-clamp-2 mt-0.5 m-0",
                        task.completed
                          ? "line-through text-[var(--text-tertiary)]"
                          : "text-[var(--text-primary)]",
                      )}
                    >
                      {task.title}
                    </h4>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onTabChange(task.targetTab, task.targetOptions)}
                  className={clsx(
                    "px-3.5 min-h-[38px] rounded-full text-xs font-bold inline-flex items-center gap-1 shrink-0",
                    task.completed
                      ? "apple-sub-box text-[var(--text-secondary)]"
                      : "bg-[var(--cta)] text-[var(--ctat)]",
                  )}
                >
                  <span>{isLocked ? "Lihat" : task.completed ? "Ulang" : "Mulai"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Compact Hero Summary Card */}
      <article className="sol c-crimson" style={{ padding: 20 }}>
        <div className="between" style={{ alignItems: "center", gap: 8 }}>
          <span className="chip" style={{ fontSize: 11.5 }}>
            {completedDaysCount}/{roadmap.totalDays} Hari · {overallPercentage}%
          </span>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            style={{
              minHeight: 34,
              padding: "0 11px",
              borderRadius: 999,
              border: "1px solid rgba(255, 255, 255, 0.22)",
              background: "rgba(0, 0, 0, 0.24)",
              color: "#ffffff",
              fontSize: 11.5,
              fontWeight: 600,
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
            }}
          >
            <Settings2 style={{ width: 13, height: 13 }} />
            <span>Ganti Target</span>
          </button>
        </div>

        <h2
          style={{
            margin: "12px 0 4px",
            fontSize: 20,
            fontWeight: 700,
            lineHeight: 1.24,
            letterSpacing: "-0.02em",
            color: "#ffffff",
          }}
        >
          {roadmap.targetTitle}
        </h2>
        <p style={{ margin: 0, fontSize: 12.5, color: "rgba(255, 255, 255, 0.84)" }}>
          Target {cambridgeEst.currentCefr} → {cambridgeEst.nextCefr} · {completedTasksCount}/
          {totalTasks} langkah selesai
        </p>

        <div className="hair" style={{ margin: "12px 0" }} aria-hidden="true">
          <i style={{ width: `${Math.max(4, overallPercentage)}%` }} />
        </div>

        <button
          type="button"
          onClick={scrollToActiveDay}
          style={{
            width: "100%",
            minHeight: 44,
            padding: "0 18px",
            borderRadius: 999,
            border: "none",
            background: "#ffffff",
            color: "#09090b",
            fontSize: 13.5,
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
            <Calendar style={{ width: 14, height: 14 }} />
            <span>Fokus Hari {activeDayPlan?.dayNumber || 1}</span>
          </span>
          <ArrowRight style={{ width: 15, height: 15 }} />
        </button>
      </article>

      {/* Adaptive Remedial Priority Card */}
      {remedialRecs.length > 0 && (
        <div className="sol c-dune p-4 rounded-3xl space-y-2.5">
          <span className="chip" style={{ fontSize: 10.5 }}>
            <Target className="w-3 h-3" /> Prioritas Remedial
          </span>
          <div className="space-y-2">
            {remedialRecs.map((rec) => (
              <div
                key={rec.topic.id}
                style={{
                  padding: "10px 12px",
                  borderRadius: 16,
                  background: "rgba(0, 0, 0, 0.22)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 10,
                }}
              >
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 700, lineHeight: 1.3, color: "#ffffff" }}>
                    {rec.topic.title}
                  </div>
                  <div style={{ fontSize: 11, color: "rgba(255, 255, 255, 0.78)" }}>
                    {rec.topic.cefrLevel} · {rec.reason}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (onStartTopicExercise) onStartTopicExercise(rec.topic);
                    else onTabChange("exercises");
                  }}
                  style={{
                    minHeight: 36,
                    padding: "0 13px",
                    borderRadius: 999,
                    border: 0,
                    background: "#ffffff",
                    color: "#09090b",
                    fontSize: 12,
                    fontWeight: 700,
                    flex: "none",
                  }}
                >
                  Latih
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Phase Filter Chips */}
      <div className="chips-scroll" role="tablist" aria-label="Filter fase peta harian">
        {[
          { id: "all", label: `Semua (${roadmap.days.length}h)` },
          { id: 1, label: "Fase 1" },
          { id: 2, label: "Fase 2" },
          { id: 3, label: "Fase 3" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={selectedPhase === tab.id}
            onClick={() => {
              setSelectedPhase(tab.id as number | "all");
              if (typeof tab.id === "number") {
                setExpandedPhases((prev) => ({ ...prev, [tab.id]: true }));
              }
            }}
            className={`chip-pill${selectedPhase === tab.id ? " on" : ""}`}
            style={{ minHeight: 38, padding: "0 14px", fontSize: 12 }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Unified Phase List */}
      <div className="space-y-3">
        {visiblePhases.map((phaseGroup) => {
          const isOpen = selectedPhase !== "all" || Boolean(expandedPhases[phaseGroup.phase]);
          const phasePct = Math.round(
            (phaseGroup.doneDays / Math.max(1, phaseGroup.days.length)) * 100,
          );

          return (
            <div key={phaseGroup.phase} className="rounded-3xl apple-card overflow-hidden">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() =>
                  setExpandedPhases((prev) => ({
                    ...prev,
                    [phaseGroup.phase]: !isOpen,
                  }))
                }
                className="w-full p-4 flex items-center justify-between gap-3 text-left min-h-[54px]"
              >
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-[var(--text-primary)] m-0">
                    {phaseGroup.title}
                  </h3>
                  <p className="text-[11.5px] text-[var(--text-tertiary)] m-0 mt-0.5">
                    {phaseGroup.doneDays}/{phaseGroup.days.length} hari ({phasePct}%)
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0 text-[var(--text-secondary)]">
                  {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </div>
              </button>

              {isOpen && (
                <div className="px-3.5 pb-4 pt-1 space-y-2.5 border-t border-[var(--line)]">
                  {phaseGroup.days.map((dayPlan) => renderDayCard(dayPlan))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <TargetSelectionModal
        isOpen={isModalOpen}
        currentTargetId={roadmap.targetId}
        onClose={() => setIsModalOpen(false)}
        onSelectTarget={handleSwitchTarget}
      />
    </div>
  );
}
