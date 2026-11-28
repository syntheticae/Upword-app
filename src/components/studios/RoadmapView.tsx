
import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Compass,
  CheckCircle2,
  Circle,
  Clock,
  ArrowRight,
  BookOpen,
  FlaskConical,
  BrainCircuit,
  Sparkles,
  Settings2,
  Calendar,
  Layers,
  ChevronDown,
} from 'lucide-react';
import { progressRepository } from '@/services/storage';
import { UserRoadmapProgress, RoadmapTargetId, RoadmapTask } from '@/types/roadmap';
import { TargetSelectionModal } from '@/components/roadmap/TargetSelectionModal';
import { clsx } from 'clsx';

interface RoadmapViewProps {
  onTabChange: (tabId: string, options?: RoadmapTask['targetOptions']) => void;
}

export function RoadmapView({ onTabChange }: RoadmapViewProps) {
  const [roadmap, setRoadmap] = useState<UserRoadmapProgress | null>(null);
  const [selectedPhase, setSelectedPhase] = useState<number | 'all'>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const activeDayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    progressRepository.getRoadmap().then(setRoadmap);
  }, []);

  const totalTasks = useMemo(() => {
    if (!roadmap) return 0;
    return roadmap.days.reduce((acc, d) => acc + d.tasks.length, 0);
  }, [roadmap]);

  const completedTasksCount = useMemo(() => {
    if (!roadmap) return 0;
    return roadmap.days.reduce(
      (acc, d) => acc + d.tasks.filter((t) => t.completed).length,
      0
    );
  }, [roadmap]);

  const completedDaysCount = useMemo(() => {
    if (!roadmap) return 0;
    return roadmap.days.filter((d) => d.isCompleted).length;
  }, [roadmap]);

  const overallPercentage = totalTasks > 0 ? Math.round((completedTasksCount / totalTasks) * 100) : 0;

  const handleTaskToggle = async (taskId: string) => {
    const updatedUserProgress = await progressRepository.completeRoadmapTask(taskId);
    if (updatedUserProgress.roadmap) {
      setRoadmap(updatedUserProgress.roadmap);
    }
  };

  const handleSwitchTarget = async (newTargetId: RoadmapTargetId) => {
    const updated = await progressRepository.switchRoadmapTarget(newTargetId);
    if (updated.roadmap) {
      setRoadmap(updated.roadmap);
    }
    setIsModalOpen(false);
  };

  const scrollToActiveDay = () => {
    if (activeDayRef.current) {
      activeDayRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  if (!roadmap) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="p-8 text-center space-y-2 rounded-2xl apple-card">
          <div
            className="w-8 h-8 rounded-full border-2 animate-spin mx-auto"
            style={{ borderColor: '#b81d18', borderTopColor: 'transparent' }}
          />
          <p className="text-xs font-mono text-[var(--text-tertiary)]">
            Menyusun roadmap belajar personal...
          </p>
        </div>
      </div>
    );
  }

  const filteredDays = roadmap.days.filter((d) => {
    if (selectedPhase === 'all') return true;
    return d.phase === selectedPhase;
  });

  const getTaskIcon = (type: RoadmapTask['type']) => {
    switch (type) {
      case 'module':
        return <BookOpen className="w-4 h-4 text-[var(--text-primary)]" />;
      case 'lab':
      case 'practice':
        return <FlaskConical className="w-4 h-4 text-[var(--text-primary)]" />;
      case 'flashcard':
      case 'vault':
      default:
        return <BrainCircuit className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Hero Header Card (Spatial Liquid Glass + Reference Crimson Accent) */}
      <div className="c-crimson p-6 sm:p-8 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F7FFB8] animate-pulse" />
              <span className="text-[11px] text-white/85 uppercase tracking-wider font-bold">
                Smart Curriculum Roadmap
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              {roadmap.targetTitle}
            </h1>
            <p className="text-xs sm:text-sm text-white/85 max-w-2xl leading-relaxed">
              Jalur belajar harian terstruktur: 1 materi teori, 1 lab penguatan praktis, dan 1 sesi review memori spasial setiap hari.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={scrollToActiveDay}
              className="px-4 py-2.5 rounded-full bg-white text-[#0b0b0d] text-xs font-bold hover:opacity-90 transition-all flex items-center gap-1.5 shadow cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Ke Hari Aktif (Hari {roadmap.currentDayIndex + 1})</span>
            </button>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2.5 rounded-full bg-white/15 border border-white/25 text-xs font-semibold text-white hover:bg-white/25 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Settings2 className="w-3.5 h-3.5" />
              <span>Ganti Target Jalur</span>
            </button>
          </div>
        </div>

        {/* Global Progress Bar */}
        <div className="pt-3 border-t border-white/20 space-y-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-1">
            <span className="text-white/85">
              Progres Keseluruhan: <strong>{completedDaysCount} dari {roadmap.totalDays} Hari Tuntas</strong>
            </span>
            <span className="font-bold text-white">
              {completedTasksCount}/{totalTasks} Tugas Selesai ({overallPercentage}%)
            </span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
            <div
              style={{ width: `${overallPercentage}%` }}
              className="h-full rounded-full transition-all duration-700 bg-white"
            />
          </div>
        </div>

        {/* Phase Filter Tabs */}
        <div className="pt-1 flex flex-wrap items-center gap-2">
          <div className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-black/25 border border-white/15">
            {[
              { id: 'all', label: `Semua Fase (${roadmap.days.length} Hari)` },
              { id: 1, label: 'Fase 1: Fondasi' },
              { id: 2, label: 'Fase 2: Struktur' },
              { id: 3, label: 'Fase 3: Akselerasi' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedPhase(tab.id as number | 'all')}
                className={clsx(
                  'px-3.5 py-1.5 rounded-full text-xs transition-all cursor-pointer font-semibold',
                  selectedPhase === tab.id
                    ? 'bg-white text-[#0b0b0d] shadow-xs'
                    : 'text-white/80 hover:text-white'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Days Timeline Grid */}
      <div className="space-y-4">
        {filteredDays.map((dayPlan) => {
          const isCurrent = dayPlan.isCurrentDay;
          const isDone = dayPlan.isCompleted;

          return (
            <div
              key={dayPlan.dayNumber}
              ref={isCurrent ? activeDayRef : null}
              className={clsx(
                'p-5 sm:p-6 transition-all space-y-4 apple-card',
                isCurrent
                  ? 'ring-2 ring-[var(--accent)]/40 border-[var(--accent)]/45'
                  : isDone
                  ? 'opacity-95'
                  : ''
              )}
            >
              {/* Day Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[var(--line)]">
                <div className="flex items-center gap-3">
                  <span
                    className={clsx(
                      'px-3 py-1 rounded-full text-xs font-bold',
                      isCurrent
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                        : isDone
                        ? 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30'
                        : 'apple-sub-box text-[var(--text-secondary)]'
                    )}
                  >
                    Hari {String(dayPlan.dayNumber).padStart(2, '0')}
                  </span>

                  <div>
                    <h3 className="text-base font-serif font-bold text-[var(--text-primary)]">
                      {dayPlan.themeTitle}
                    </h3>
                    <p className="text-[11px] text-[var(--text-tertiary)]">
                      {dayPlan.phaseName}
                    </p>
                  </div>
                </div>

                <div>
                  {isDone ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-500 border border-emerald-500/30">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Hari Selesai</span>
                    </span>
                  ) : isCurrent ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold apple-sub-box text-[var(--text-primary)]">
                      <span className="w-2 h-2 rounded-full bg-[#F7FFB8]" />
                      <span>Fokus Hari Ini</span>
                    </span>
                  ) : (
                    <span className="text-xs text-[var(--text-tertiary)] font-semibold">
                      Terjadwal
                    </span>
                  )}
                </div>
              </div>

              {/* Day Tasks Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {dayPlan.tasks.map((task, tIdx) => (
                  <div
                    key={task.id}
                    className={clsx(
                      'p-3.5 rounded-2xl border transition-all flex flex-col justify-between space-y-3',
                      task.completed
                        ? 'bg-emerald-50/40 dark:bg-emerald-950/10 border-emerald-500/25'
                        : 'apple-sub-box border-[var(--line)] hover:border-[var(--accent)]/50'
                    )}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="uppercase font-bold text-[var(--text-tertiary)] flex items-center gap-1.5">
                          {getTaskIcon(task.type)}
                          <span>Langkah 0{tIdx + 1}</span>
                        </span>
                        <span className="flex items-center gap-1 text-[var(--text-tertiary)]">
                          <Clock className="w-3 h-3 text-[var(--text-primary)]" /> {task.estimatedMinutes} mnt
                        </span>
                      </div>

                      <h4
                        className={clsx(
                          'text-xs font-serif font-bold leading-snug line-clamp-2',
                          task.completed
                            ? 'line-through text-[var(--text-tertiary)]'
                            : 'text-[var(--text-primary)]'
                        )}
                      >
                        {task.title}
                      </h4>
                      <p className="text-[11px] text-[var(--text-tertiary)] line-clamp-2 leading-relaxed">
                        {task.subtitle}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[var(--line)] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => handleTaskToggle(task.id)}
                        className="flex items-center gap-1.5 text-[11px] font-mono font-semibold transition-colors cursor-pointer text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                      >
                        {task.completed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <Circle className="w-4 h-4 text-[#CBD5E1] dark:text-white/20" />
                        )}
                        <span>{task.completed ? 'Selesai' : 'Centang'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onTabChange(task.targetTab, task.targetOptions)}
                        className={clsx(
                          'px-2.5 py-1 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1 cursor-pointer',
                          task.completed
                            ? 'apple-sub-box text-[#475569] text-[var(--text-tertiary)]'
                            : 'bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 shadow-xs'
                        )}
                      >
                        <span>Buka</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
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
