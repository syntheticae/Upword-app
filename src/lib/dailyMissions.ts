import { CURRICULUM_MODULE_COUNT } from "../data/curriculumMeta";
import type { SmartDailyMission } from "../types";
import { toLocalISO } from "./dateUtils";

export const MISSIONS_UPDATED_EVENT = "upword:missions-updated";

export function defaultDailyMissions(): SmartDailyMission[] {
  return [
    {
      id: "m-module",
      title: "Tuntaskan 1 Modul Roadmap",
      subtitle: `Kurikulum inti ${CURRICULUM_MODULE_COUNT} modul A1-C1`,
      done: false,
      action: "modules",
    },
    {
      id: "m-srs",
      title: "Review 10 Kartu Vocabulary",
      subtitle: "Pertahankan retensi kosakata harian",
      done: false,
      action: "flashcards",
    },
    {
      id: "m-sprint",
      title: "Pemanasan Sprint 5 Soal",
      subtitle: "Cepat 3 menit bebas kuota",
      done: false,
      action: "sprint",
    },
  ];
}

function missionStorageKey(todayISO: string): string {
  return `upword_daily_missions_${todayISO}`;
}

export function loadDailyMissions(todayISO = toLocalISO()): SmartDailyMission[] {
  const defaults = defaultDailyMissions();
  if (typeof window === "undefined" || !window.localStorage) return defaults;
  try {
    const raw = localStorage.getItem(missionStorageKey(todayISO));
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return defaults;
    const doneById = new Map<string, boolean>();
    for (const item of parsed) {
      if (item && typeof item === "object" && "id" in item) {
        const rec = item as { id?: string; done?: boolean };
        if (typeof rec.id === "string") doneById.set(rec.id, Boolean(rec.done));
      }
    }
    return defaults.map((m) => ({
      ...m,
      done: doneById.get(m.id) ?? m.done,
    }));
  } catch {
    return defaults;
  }
}

export function saveDailyMissions(
  missions: SmartDailyMission[],
  todayISO = toLocalISO(),
): void {
  if (typeof window === "undefined" || !window.localStorage) return;
  try {
    localStorage.setItem(missionStorageKey(todayISO), JSON.stringify(missions));
  } catch {
    // ignore
  }
  if (typeof window.dispatchEvent === "function") {
    window.dispatchEvent(new CustomEvent(MISSIONS_UPDATED_EVENT));
  }
}

export function toggleDailyMissionDone(
  id: string,
  todayISO = toLocalISO(),
): SmartDailyMission[] {
  const current = loadDailyMissions(todayISO);
  const next = current.map((m) => (m.id === id ? { ...m, done: !m.done } : m));
  saveDailyMissions(next, todayISO);
  return next;
}

export function completeDailyMissionByAction(
  action: SmartDailyMission["action"],
  todayISO = toLocalISO(),
): SmartDailyMission[] {
  const current = loadDailyMissions(todayISO);
  let changed = false;
  const next = current.map((m) => {
    if (m.action === action && !m.done) {
      changed = true;
      return { ...m, done: true };
    }
    return m;
  });
  if (changed) {
    saveDailyMissions(next, todayISO);
  }
  return next;
}
