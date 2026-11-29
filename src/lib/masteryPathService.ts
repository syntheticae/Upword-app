import { MASTERY_STAGES, MASTERY_UNITS, type MasteryUnit } from "../data/mastery-units";
import { calculateNextReviewDate } from "./srsEngine";
import { emitSrsUpdated, emitStudyVaultDirty, UPWORD_STORAGE_KEYS } from "./storageKeys";
import type { AttemptRecord } from "../types";

export const MASTERY_PASSING_SCORE = 80;

export interface MasteryUnitProgress {
  unitId: string;
  bestScore: number;
  passed: boolean;
  inputDone?: boolean;
  chunksSaved?: boolean;
  outputDone?: boolean;
  skippedByPlacement?: boolean;
  updatedAt: string;
}

export type MasteryProgressMap = Record<string, MasteryUnitProgress>;

export function loadMasteryMap(): MasteryProgressMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(UPWORD_STORAGE_KEYS.masteryUnits);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? (parsed as MasteryProgressMap) : {};
  } catch {
    return {};
  }
}

export function saveMasteryMap(map: MasteryProgressMap): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(UPWORD_STORAGE_KEYS.masteryUnits, JSON.stringify(map));
    emitStudyVaultDirty();
  } catch {
    // ignore storage quota errors
  }
}

export function markMasteryUnitStep(
  unitId: string,
  step: "inputDone" | "chunksSaved" | "outputDone",
): MasteryProgressMap {
  const map = loadMasteryMap();
  const prev = map[unitId] || {
    unitId,
    bestScore: 0,
    passed: false,
    updatedAt: new Date().toISOString(),
  };
  map[unitId] = {
    ...prev,
    [step]: true,
    updatedAt: new Date().toISOString(),
  };
  saveMasteryMap(map);
  return map;
}

export function recordMasteryUnitScore(unitId: string, scorePct: number): MasteryProgressMap {
  const cleanScore = Math.max(0, Math.min(100, Math.round(scorePct)));
  const map = loadMasteryMap();
  const prev = map[unitId];
  const bestScore = Math.max(prev?.bestScore ?? 0, cleanScore);
  map[unitId] = {
    unitId,
    bestScore,
    passed: Boolean(prev?.passed) || bestScore >= MASTERY_PASSING_SCORE,
    inputDone: prev?.inputDone,
    chunksSaved: prev?.chunksSaved,
    outputDone: prev?.outputDone,
    skippedByPlacement: prev?.skippedByPlacement,
    updatedAt: new Date().toISOString(),
  };
  saveMasteryMap(map);
  return map;
}

/**
 * Syncs exercise topic attempts (>= 80%) into Mastery Units whose exerciseTopicId matches,
 * without overwriting higher scores or placement skips.
 */
export function syncMasteryFromTopicAttempts(
  attempts: AttemptRecord[],
  baseMap: MasteryProgressMap = loadMasteryMap(),
): MasteryProgressMap {
  if (!attempts || attempts.length === 0) return baseMap;

  const bestByTopic: Record<string, number> = {};
  for (const att of attempts) {
    const subj = (att.subject_category || "").toLowerCase();
    for (const unit of MASTERY_UNITS) {
      if (subj.includes(unit.exerciseTopicId.toLowerCase())) {
        bestByTopic[unit.exerciseTopicId] = Math.max(
          bestByTopic[unit.exerciseTopicId] ?? 0,
          Number(att.score) || 0,
        );
      }
    }
  }

  let changed = false;
  const next: MasteryProgressMap = { ...baseMap };
  for (const unit of MASTERY_UNITS) {
    const topicBest = bestByTopic[unit.exerciseTopicId];
    if (topicBest === undefined) continue;
    const prev = next[unit.id];
    const mergedBest = Math.max(prev?.bestScore ?? 0, Math.round(topicBest));
    const mergedPassed = Boolean(prev?.passed) || mergedBest >= MASTERY_PASSING_SCORE;
    if (!prev || mergedBest !== prev.bestScore || mergedPassed !== prev.passed) {
      next[unit.id] = {
        unitId: unit.id,
        bestScore: mergedBest,
        passed: mergedPassed,
        inputDone: prev?.inputDone,
        chunksSaved: prev?.chunksSaved,
        outputDone: prev?.outputDone,
        skippedByPlacement: prev?.skippedByPlacement,
        updatedAt: new Date().toISOString(),
      };
      changed = true;
    }
  }

  if (changed && typeof window !== "undefined") {
    saveMasteryMap(next);
  }
  return next;
}

/**
 * Placement Diagnostic Skip:
 * Unlocks directly up to the learner's calibrated CEFR stage so B1/B2/C1 learners
 * are never forced to grind Stage 0 alphabet units.
 */
export function applyPlacementSkipToMasteryPath(cefrLevel: string): MasteryProgressMap {
  const upper = (cefrLevel || "").toUpperCase();
  let skipThroughUnit = 0;
  if (upper.includes("C1") || upper.includes("C2")) {
    skipThroughUnit = 38; // Opens Stage 5 (Exam Specialization, Units 39-46)
  } else if (upper.includes("B2")) {
    skipThroughUnit = 30; // Opens Stage 4 (B2->C1, Units 31-38)
  } else if (upper.includes("B1")) {
    skipThroughUnit = 14; // Opens Stage 2 (A2->B1, Units 15-22)
  } else if (upper.includes("A2")) {
    skipThroughUnit = 6; // Opens Stage 1 (A1->A2, Units 7-14)
  }

  const map = loadMasteryMap();
  const now = new Date().toISOString();
  for (const unit of MASTERY_UNITS) {
    if (unit.unitNumber <= skipThroughUnit) {
      const prev = map[unit.id];
      map[unit.id] = {
        unitId: unit.id,
        bestScore: Math.max(prev?.bestScore ?? 0, MASTERY_PASSING_SCORE),
        passed: true,
        inputDone: prev?.inputDone ?? true,
        chunksSaved: prev?.chunksSaved,
        outputDone: prev?.outputDone,
        skippedByPlacement: prev?.bestScore ? prev.skippedByPlacement : true,
        updatedAt: now,
      };
    }
  }
  saveMasteryMap(map);
  return map;
}

/**
 * Mastery Gate Rule:
 * - Unit 1 is always unlocked.
 * - Unit N is unlocked if Unit N-1 is passed (>= 80% or placement-skipped),
 *   OR if Unit N itself already has recorded progress.
 */
export function isUnitUnlocked(
  unitNumber: number,
  masteryMap: MasteryProgressMap,
): boolean {
  if (unitNumber <= 1) return true;
  const selfId = `u${String(unitNumber).padStart(2, "0")}`;
  if (masteryMap[selfId]?.passed || (masteryMap[selfId]?.bestScore ?? 0) > 0) {
    return true;
  }
  const prevId = `u${String(unitNumber - 1).padStart(2, "0")}`;
  return Boolean(masteryMap[prevId]?.passed);
}

export function getNextActiveMasteryUnit(
  attempts: AttemptRecord[] = [],
  baseMap?: MasteryProgressMap,
): MasteryUnit {
  const merged = syncMasteryFromTopicAttempts(attempts, baseMap ?? loadMasteryMap());
  const firstPending = MASTERY_UNITS.find((u) => !merged[u.id]?.passed);
  return firstPending || MASTERY_UNITS[MASTERY_UNITS.length - 1];
}

export function getMasterySummary(
  attempts: AttemptRecord[] = [],
  baseMap?: MasteryProgressMap,
): {
  completedCount: number;
  totalUnits: number;
  pct: number;
  activeUnit: MasteryUnit;
  activeStageTitle: string;
  map: MasteryProgressMap;
} {
  const map = syncMasteryFromTopicAttempts(attempts, baseMap ?? loadMasteryMap());
  const completedCount = MASTERY_UNITS.filter((u) => Boolean(map[u.id]?.passed)).length;
  const totalUnits = MASTERY_UNITS.length;
  const activeUnit = getNextActiveMasteryUnit(attempts, map);
  const stage = MASTERY_STAGES.find((s) => s.id === activeUnit.stageId) || MASTERY_STAGES[0];
  return {
    completedCount,
    totalUnits,
    pct: Math.round((completedCount / Math.max(1, totalUnits)) * 100),
    activeUnit,
    activeStageTitle: stage.title,
    map,
  };
}

/**
 * Saves all NGSL/NAWL lexical chunks of a unit into the SRS deck & marks step 3 complete.
 */
export function saveUnitChunksToSrs(unit: MasteryUnit): number {
  if (typeof window === "undefined") return 0;
  let savedCount = 0;
  try {
    const raw = localStorage.getItem(UPWORD_STORAGE_KEYS.srsDeck);
    const deck: Record<string, { box: number; nextReviewDate: number; lastReviewedDate?: number }> =
      raw ? JSON.parse(raw) : {};
    const now = Date.now();
    for (const chunk of unit.lexicalChunks) {
      if (!deck[chunk.id]) {
        deck[chunk.id] = {
          box: 1,
          nextReviewDate: calculateNextReviewDate(1),
          lastReviewedDate: now,
        };
        savedCount += 1;
      }
    }
    localStorage.setItem(UPWORD_STORAGE_KEYS.srsDeck, JSON.stringify(deck));
    markMasteryUnitStep(unit.id, "chunksSaved");
    emitSrsUpdated();
  } catch {
    // ignore storage errors
  }
  return savedCount;
}
