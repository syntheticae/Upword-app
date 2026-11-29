import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  CheckCircle2,
  Circle,
  Clock,
  ArrowRight,
  BookOpen,
  FlaskConical,
  BrainCircuit,
  Settings2,
  Calendar,
  ChevronDown,
  ChevronUp,
  Lock,
  Target,
} from 'lucide-react';
import { progressRepository } from '@/services/storage';
import { UserRoadmapProgress, RoadmapTargetId, RoadmapTask, RoadmapDayPlan } from '@/types/roadmap';
import { TargetSelectionModal } from '@/components/roadmap/TargetSelectionModal';
import {
  computeRemedialTopicRecommendations,
  type ExerciseTopicMeta,
} from '@/data/structured-exercises-meta';
import { estimateHoursToNextCefr } from '@/lib/roadmapEngine';
import { getMistakeItems } from '@/lib/mistakeBankService';
import type { AttemptRecord } from '@/types';
import { clsx } from 'clsx';

interface RoadmapViewProps {
  onTabChange: (tabId: string, options?: RoadmapTask['targetOptions']) => void;
  attempts?: AttemptRecord[];
  onStartTopicExercise?: (topic: ExerciseTopicMeta) => void;
}

export function RoadmapView({
  onTabChange,
  attempts = [],
  onStartTopicExercise,
}: RoadmapViewProps) {
  const [roadmap, setRoadmap] = useState<UserRoadmapProgress | null>(null);
  const [selectedPhase, setSelectedPhase] = useState<number | 'all'>('all');
  const [expandedPhases, setExpandedPhases] = useState<Record<number, boolean>>({});
  const [expandedDays, setExpandedDays] = useState<Record<number, boolean>>({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const activeDayRef = useRef<HTMLDivElement | null>(null);

  const remedialRecs = useMemo(() => {
    const mistakeCats = getMistakeItems()
      .filter((m) => m.isMistake)
      .map((m) => m.ruleCategory || '');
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

  const overallPercentage = totalTasks > 0 ? Math.round((completedTasksCount / totalTasks) * 100) : 0;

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
      const current = updated.roadmap.days.find((d) => d.isCurrentDay) || updated.roadmap.days[0];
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
      setSelectedPhase('all');
      setExpandedPhases((prev) => ({ ...prev, [current.phase]: true }));
      setExpandedDays((prev) => ({ ...prev, [current.dayNumber]: true }));
    }
    window.setTimeout(() => {
      activeDayRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
  };

  if (!roadmap) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center">
        <div className="p-6 text-center space-y-2 rounded-3xl apple-card">
          <div
            className="w-7 h-7 rounded-full border-2 animate-spin mx-auto"
            style={{ borderColor: '#b81d18', borderTopColor: 'transparent' }}
          />
          <p className="text-xs text-[var(--text-tertiary)]">
            Menyusun peta belajar harian...
          </p>
        </div>
      </div>
    );
  }

  const activeDayPlan =
    roadmap.days.find((d) => d.isCurrentDay) ||
    roadmap.days[roadmap.currentDayIndex] ||
    roadmap.days[0];

  const phasesMeta = [
    { phase: 1, title: 'Fase 1 · Fondasi Inti' },
    { phase: 2, title: 'Fase 2 · Penguatan Struktur' },
    { phase: 3, title: 'Fase 3 · Akselerasi & Ujian' },
  ];

  const visiblePhases = phasesMeta
    .filter((p) => selectedPhase === 'all' || p.phase === selectedPhase)
    .map((p) => {
      const days = roadmap.days.filter((d) => d.phase === p.phase);
      const doneDays = days.filter((d) => d.isCompleted).length;
      return { ...p, days, doneDays };
    })
    .filter((p) => p.days.length > 0);

  const getTaskIcon = (type: RoadmapTask['type']) => {
    switch (type) {
      case 'module':
        return <BookOpen className="w-3.5 h-3.5 text-[var(--text-primary)]" />;
      case 'lab':
      case 'practice':
        return <FlaskConical className="w-3.5 h-3.5 text-[var(--text-primary)]" />;
      case 'flashcard':
      case 'vault':
      default:
        return <BrainCircuit className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />;
    }
  };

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
          'rounded-2xl border transition-all overflow-hidden',
          isCurrent
            ? 'apple-card ring-2 ring-[var(--accent)]/35 border-[var(--accent)]/40'
            : 'apple-sub-box border-[var(--line)]',
          isLocked && !isExpanded && 'opacity-75',
        )}
      >
        {/* Collapsible Day Header Row */}
        <button
          type="button"
          aria-expanded={isExpanded}
          onClick={() =>
            setExpandedDays((prev) => ({
              ...prev,
              [dayPlan.dayNumber]: !isExpanded,
            }))
          }
          className="w-full p-3.5 flex items-center justify-between gap-2.5 text-left min-h-[58px]"
        >
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <span
              className={clsx(
                'px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0',
                isCurrent
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                  : isDone
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    : 'bg-[var(--ctrl)] text-[var(--text-secondary)]',
              )}
            >
              H{String(dayPlan.dayNumber).padStart(2, '0')}
            </span>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <h3 className="text-sm font-sans font-bold text-[var(--text-primary)] truncate m-0">
                  {dayPlan.themeTitle}
                </h3>
                {isCurrent && (
                  <span className="px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-300 text-[10px] font-bold shrink-0">
                    Aktif
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[var(--text-tertiary)] m-0 mt-0.5">
                {doneTasks}/{dayPlan.tasks.length} langkah · ~{totalMins} mnt
                {isDone ? ' · Tuntas' : isLocked ? ' · Pratinjau' : ''}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0 text-[var(--text-tertiary)]">
            {isDone ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            ) : isLocked ? (
              <Lock className="w-3.5 h-3.5" />
            ) : null}
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {/* Compact Task Rows Inside Expanded Day */}
        {isExpanded && (
          <div className="px-3.5 pb-3.5 pt-1 space-y-2 border-t border-[var(--line)]">
            {dayPlan.tasks.map((task, tIdx) => (
              <div
                key={task.id}
                className={clsx(
                  'p-3 rounded-2xl border flex items-center justify-between gap-2.5 transition-all',
                  task.completed
                    ? 'bg-emerald-500/10 border-emerald-500/30'
                    : 'apple-card border-[var(--line)]',
                )}
              >
                <div className="flex items-start gap-2.5 min-w-0 flex-1">
                  <button
                    type="button"
                    disabled={isLocked}
                    onClick={() => void handleTaskToggle(task.id)}
                    aria-label={task.completed ? `Batalkan ${task.title}` : `Tandai selesai ${task.title}`}
                    className="mt-0.5 w-8 h-8 rounded-full flex items-center justify-center shrink-0 disabled:opacity-45"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Circle className="w-5 h-5 text-[var(--text-tertiary)]" />
                    )}
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-[10.5px] font-semibold text-[var(--text-tertiary)]">
                      {getTaskIcon(task.type)}
                      <span>Langkah {tIdx + 1}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-0.5">
                        <Clock className="w-3 h-3" /> {task.estimatedMinutes}m
                      </span>
                    </div>
                    <h4
                      className={clsx(
                        'text-xs font-bold leading-snug line-clamp-2 mt-0.5 m-0',
                        task.completed
                          ? 'line-through text-[var(--text-tertiary)]'
                          : 'text-[var(--text-primary)]',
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
                    'px-3.5 min-h-[38px] rounded-full text-xs font-bold inline-flex items-center gap-1 shrink-0 transition-all',
                    task.completed
                      ? 'apple-sub-box text-[var(--text-secondary)]'
                      : 'bg-[var(--accent)] text-[var(--accent-ink)] shadow-xs',
                  )}
                >
                  <span>{isLocked ? 'Lihat' : task.completed ? 'Ulang' : 'Mulai'}</span>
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
      {/* Compact Hero Summary Card (.c-crimson) */}
      <div className="c-crimson p-5 space-y-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#F7FFB8]" />
            <span className="text-[10.5px] text-white/85 uppercase tracking-wider font-bold">
              Peta Kurikulum Adaptif
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-sans font-bold text-white m-0 leading-tight">
            {roadmap.targetTitle}
          </h2>
          <p className="text-xs text-white/85 m-0 leading-relaxed">
            3 langkah ringkas per hari: 1 teori/strategi, 1 lab praktik selaras topik, dan 1 pengulangan memori.
          </p>
          {(() => {
            const est = estimateHoursToNextCefr(roadmap.diagnosticLevelAtStart || 'A1');
            return (
              <p className="text-[11px] text-white/80 m-0 font-semibold">
                Patokan Cambridge ({est.currentCefr} -&gt; {est.nextCefr}): ~{est.hoursNeeded} jam terpandu (~{est.cumulativeTargetHours} jam kumulatif).
              </p>
            );
          })()}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={scrollToActiveDay}
            className="px-4 py-2 min-h-[40px] rounded-full bg-white text-[#0b0b0d] text-xs font-bold inline-flex items-center gap-1.5 shadow-xs"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Fokus Hari {activeDayPlan?.dayNumber || 1}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 min-h-[40px] rounded-full bg-white/15 border border-white/25 text-xs font-semibold text-white inline-flex items-center gap-1.5"
          >
            <Settings2 className="w-3.5 h-3.5" />
            <span>Ganti Target Jalur</span>
          </button>
        </div>

        {/* Global Progress Bar */}
        <div className="pt-3 border-t border-white/20 space-y-1.5">
          <div className="flex items-center justify-between text-xs gap-2">
            <span className="text-white/85">
              <strong>{completedDaysCount}/{roadmap.totalDays}</strong> Hari Tuntas
            </span>
            <span className="font-bold text-white">
              {completedTasksCount}/{totalTasks} Langkah ({overallPercentage}%)
            </span>
          </div>
          <div
            className="w-full bg-white/20 rounded-full h-2 overflow-hidden"
            role="progressbar"
            aria-valuenow={overallPercentage}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progres roadmap keseluruhan"
          >
            <div
              style={{ width: `${overallPercentage}%` }}
              className="h-full rounded-full transition-all duration-500 bg-white"
            />
          </div>
        </div>
      </div>

      {/* Adaptive Remedial Priority Card */}
      {remedialRecs.length > 0 && (
        <div className="sol c-dune p-4 rounded-3xl space-y-3">
          <div className="between" style={{ alignItems: 'center', gap: 8 }}>
            <span className="chip" style={{ fontSize: 10, padding: '3px 9px', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Target className="w-3 h-3" /> PRIORITAS REMEDIAL ADAPTIF
            </span>
          </div>
          <div className="space-y-2">
            {remedialRecs.map((rec) => (
              <div
                key={rec.topic.id}
                style={{
                  padding: '10px 12px',
                  borderRadius: 16,
                  background: 'rgba(0,0,0,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                }}
              >
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, opacity: 0.78 }}>
                    Topik {rec.topic.code} · {rec.topic.cefrLevel}
                  </div>
                  <div style={{ fontSize: 12.5, fontWeight: 700, lineHeight: 1.3 }}>
                    {rec.topic.title}
                  </div>
                  <div style={{ fontSize: 11, opacity: 0.86 }}>{rec.reason}</div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (onStartTopicExercise) onStartTopicExercise(rec.topic);
                    else onTabChange('exercises');
                  }}
                  style={{
                    minHeight: 36,
                    padding: '0 12px',
                    borderRadius: 999,
                    border: 0,
                    background: '#111113',
                    color: '#ffffff',
                    fontSize: 11.5,
                    fontWeight: 700,
                    cursor: 'pointer',
                    flex: 'none',
                  }}
                >
                  Latih
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Phase Filter Chips (Outside card overflow for smooth horizontal scrolling) */}
      <div className="chips-scroll" role="tablist" aria-label="Filter fase peta harian">
        {[
          { id: 'all', label: `Semua (${roadmap.days.length} Hari)` },
          { id: 1, label: 'Fase 1: Fondasi' },
          { id: 2, label: 'Fase 2: Struktur' },
          { id: 3, label: 'Fase 3: Akselerasi' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={selectedPhase === tab.id}
            onClick={() => {
              setSelectedPhase(tab.id as number | 'all');
              if (typeof tab.id === 'number') {
                setExpandedPhases((prev) => ({ ...prev, [tab.id]: true }));
              }
            }}
            className={`chip-pill${selectedPhase === tab.id ? ' on' : ''}`}
            style={{ minHeight: 38, padding: '0 14px', fontSize: 12 }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Single Unified Phase List (No duplicate Day 01 card) */}
      <div className="space-y-3">
        {visiblePhases.map((phaseGroup) => {
          const isOpen = selectedPhase !== 'all' || Boolean(expandedPhases[phaseGroup.phase]);
          const phasePct = Math.round((phaseGroup.doneDays / Math.max(1, phaseGroup.days.length)) * 100);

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
                  <h3 className="font-sans text-base font-bold text-[var(--text-primary)] m-0">
                    {phaseGroup.title}
                  </h3>
                  <p className="text-[11.5px] text-[var(--text-tertiary)] m-0 mt-0.5">
                    {phaseGroup.doneDays}/{phaseGroup.days.length} hari tuntas ({phasePct}%)
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0 text-[var(--text-secondary)]">
                  <span className="text-xs font-semibold">{isOpen ? 'Tutup' : 'Buka'}</span>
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

      {/* Target Selector Modal */}
      <TargetSelectionModal
        isOpen={isModalOpen}
        currentTargetId={roadmap.targetId}
        onClose={() => setIsModalOpen(false)}
        onSelectTarget={handleSwitchTarget}
      />
    </div>
  );
}
