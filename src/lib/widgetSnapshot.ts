import type { AttemptRecord, ExamPlan } from "../types";

export interface WidgetSnapshotInput {
  now: Date;
  examPlan: Pick<ExamPlan, "examDate" | "dailyMinutesGoal">;
  attempts: Pick<AttemptRecord, "created_at" | "time_taken_seconds" | "score">[];
  targetAccuracy: number;
  missionsDone: number;
  missionsTotal: number;
  modulesDone: number;
  modulesTotal: number;
  mistakeCount: number;
}

export function toLocalISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function studyMinutes(seconds: number, sessions: number): number {
  return seconds > 0 ? Math.max(1, Math.round(seconds / 60)) : sessions * 8;
}

export function buildWidgetSnapshot(input: WidgetSnapshotInput) {
  const {
    now,
    examPlan,
    attempts,
    targetAccuracy,
    missionsDone,
    missionsTotal,
    modulesDone,
    modulesTotal,
    mistakeCount,
  } = input;

  const day = toLocalISO(now);
  const weekStart = new Date(now);
  weekStart.setDate(weekStart.getDate() - 6);
  const firstDay = toLocalISO(weekStart);
  const totals = new Map<string, { seconds: number; sessions: number }>();

  for (const attempt of attempts) {
    const date = new Date(attempt.created_at);
    if (!Number.isFinite(date.getTime())) continue;
    const key = toLocalISO(date);
    if (key < firstDay || key > day) continue;
    const total = totals.get(key) ?? { seconds: 0, sessions: 0 };
    total.seconds += Math.max(0, Number(attempt.time_taken_seconds) || 0);
    total.sessions += 1;
    totals.set(key, total);
  }

  const accuracy = attempts.length
    ? Math.round(attempts.reduce((sum, attempt) => sum + (Number(attempt.score) || 0), 0) / attempts.length)
    : null;

  return {
    day,
    examDate: examPlan.examDate,
    dailyGoal: examPlan.dailyMinutesGoal,
    activity: [...totals.keys()].sort().map((d) => {
      const { seconds, sessions } = totals.get(d)!;
      return { day: d, minutes: studyMinutes(seconds, sessions), sessions };
    }),
    accuracy,
    targetAccuracy,
    missionsDone,
    missionsTotal,
    modulesDone,
    modulesTotal,
    mistakeCount,
  };
}

export type WidgetSnapshot = ReturnType<typeof buildWidgetSnapshot>;
