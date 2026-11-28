import { describe, expect, it } from "vitest";
import { calculateNextReviewDate, getSrsIntervalLabel, SRS_INTERVAL_DAYS } from "../srsEngine";
import { generateRoadmap } from "../roadmapEngine";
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

  it("generates deterministic 30-day and 60-day study roadmaps", () => {
    const foundation = generateRoadmap("foundation-30");
    const ielts = generateRoadmap("ielts-60");
    expect(foundation.days.length).toBe(30);
    expect(ielts.days.length).toBe(60);
    expect(ielts.days[0].tasks.length).toBeGreaterThan(0);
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
