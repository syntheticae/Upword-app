import { describe, expect, it } from "vitest";
import { calculateNextReviewDate, getSrsIntervalLabel, SRS_INTERVAL_DAYS } from "../srsEngine";
import {
  CURRENT_ROADMAP_VERSION,
  FOUNDATION_30_MODULE_IDS,
  generateRoadmap,
  reconcilePersistedRoadmap,
  type VersionedUserRoadmapProgress,
} from "../roadmapEngine";
import { calculateIELTSBand, calculateTOEFLScore } from "../../data/mock-exams";

describe("SRS Engine, Smart Roadmap & Exam Calculators", () => {
  it("computes monotonically increasing Leitner SRS intervals", () => {
    const now = Date.now();
    let prev = now;
    for (let box = 1; box <= SRS_INTERVAL_DAYS.length; box += 1) {
      const next = calculateNextReviewDate(box);
      expect(next).toBeGreaterThanOrEqual(prev);
      prev = next;
    }
    expect(getSrsIntervalLabel(1)).toContain("1 hari");
    expect(getSrsIntervalLabel(5)).toContain("30 hari");
  });

  it("generates deterministic v4 30-day and 60-day spiral study roadmaps with have/has/had before tenses", () => {
    expect(CURRENT_ROADMAP_VERSION).toBe(4);
    const foundation = generateRoadmap("foundation-30");
    const ielts = generateRoadmap("ielts-60");
    expect(foundation.roadmapVersion).toBe(4);
    expect(foundation.days.length).toBe(30);
    expect(ielts.days.length).toBe(60);
    expect(ielts.days[0].tasks.length).toBeGreaterThan(0);

    const haveIdx = FOUNDATION_30_MODULE_IDS.indexOf("modul-03-have-has-had-mastery");
    const presentIdx = FOUNDATION_30_MODULE_IDS.indexOf("modul-26-present-dimensions");
    expect(haveIdx).toBeGreaterThanOrEqual(0);
    expect(presentIdx).toBeGreaterThan(haveIdx);

    const legacyV3: VersionedUserRoadmapProgress = {
      ...foundation,
      roadmapVersion: 3,
      currentDayIndex: 2,
      days: foundation.days.map((d, idx) => ({
        ...d,
        isCurrentDay: idx === 2,
        isUnlocked: idx <= 2,
        isCompleted: idx < 2,
        tasks: d.tasks.map((t) => ({ ...t, completed: idx < 2 })),
      })),
    };
    const reconciled = reconcilePersistedRoadmap(legacyV3);
    expect(reconciled.roadmapVersion).toBe(4);
    expect(reconciled.currentDayIndex).toBe(2);
    expect(reconciled.days[0].isCompleted).toBe(true);
    expect(reconciled.days[1].isCompleted).toBe(true);
  });

  it("calculates official IELTS Band and TOEFL scaled scores", () => {
    const highIelts = calculateIELTSBand(36);
    expect(highIelts.bandScore).toBeGreaterThanOrEqual(8);
    expect(highIelts.cefrLevel).toMatch(/C1|C2/);

    const toefl = calculateTOEFLScore(18, 20);
    expect(toefl.scoreOutOf120).toBeGreaterThanOrEqual(100);
    expect(toefl.cefr).toMatch(/C1|C2|B2/);
  });
});
