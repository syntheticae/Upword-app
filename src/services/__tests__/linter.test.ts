import { describe, expect, it } from "vitest";
import {
  analyzeAcademicText,
  convertBandToToefl5Scale,
  evaluateEssayBand,
} from "../linter";

describe("linter - May 2023 IELTS Writing rules & TOEFL 5-point scale", () => {
  it("scores essays with <= 20 effective words as Band 1.0 across all 4 criteria", () => {
    const shortEssay = "Public transport is important for modern cities because it reduces traffic congestion daily.";
    const result = evaluateEssayBand(shortEssay, { minWordCount: 250 });

    expect(result.overallBand).toBe(1.0);
    expect(result.scores).toEqual({ tr: 1.0, cc: 1.0, lr: 1.0, gra: 1.0 });
    expect(result.effectiveWordCount).toBeLessThanOrEqual(20);
  });

  it("discounts copied prompt n-grams (>= 5 consecutive words) from effective word count", () => {
    const promptText =
      "Some people think governments should invest heavily in public rail transit rather than expanding metropolitan highways for private cars.";
    const copiedEssay =
      "Some people think governments should invest heavily in public rail transit rather than expanding metropolitan highways for private cars. This topic matters for citizens in growing cities today.";

    const result = evaluateEssayBand(copiedEssay, {
      minWordCount: 250,
      promptText,
    });

    expect(result.copiedPromptWordCount).toBeGreaterThanOrEqual(19);
    expect(result.effectiveWordCount).toBeLessThanOrEqual(20);
    expect(result.overallBand).toBe(1.0);
    expect(result.scores).toEqual({ tr: 1.0, cc: 1.0, lr: 1.0, gra: 1.0 });
  });

  it("differentiates Task 1 overview requirement and penalizes personal opinion phrases", () => {
    const bodyWithoutOverview = [
      "The chart illustrates electricity generation from solar and wind sources across four European nations between 2010 and 2022.",
      "In Germany, solar output climbed steadily from 12 gigawatts in 2010 to 66 gigawatts in 2022, whereas wind capacity expanded from 27 gigawatts to 64 gigawatts over the same period. Furthermore, Denmark recorded a consistent share of wind generation above forty percent.",
      "By contrast, Italy experienced moderate growth in solar production while wind installations increased more gradually across southern coastal regions. Meanwhile, Spain maintained balanced growth across both renewable categories.",
      "Although seasonal fluctuations occurred during winter months, grid interconnection helped stabilize regional supply throughout the twelve-year timeframe.",
    ].join("\n\n");

    const bodyWithOverview = [
      "The chart illustrates electricity generation from solar and wind sources across four European nations between 2010 and 2022.",
      "Overall, renewable electricity output rose sharply across all four countries, with Germany recording the largest absolute expansion in both solar and wind capacity.",
      "In Germany, solar output climbed steadily from 12 gigawatts in 2010 to 66 gigawatts in 2022, whereas wind capacity expanded from 27 gigawatts to 64 gigawatts over the same period. Furthermore, Denmark recorded a consistent share of wind generation above forty percent.",
      "By contrast, Italy experienced moderate growth in solar production while wind installations increased more gradually across southern coastal regions.",
    ].join("\n\n");

    const bodyWithOpinion = [
      "The chart illustrates electricity generation from solar and wind sources across four European nations between 2010 and 2022.",
      "Overall, renewable output increased steadily across every nation in the dataset.",
      "In my opinion, governments should subsidize wind turbines more aggressively, and I believe solar farms are the finest investment for citizens. I think coal plants must shut down immediately.",
      "In Germany, solar output climbed steadily from 12 gigawatts to 66 gigawatts, whereas wind capacity reached 64 gigawatts in 2022.",
    ].join("\n\n");

    const noOverviewEval = evaluateEssayBand(bodyWithoutOverview, {
      minWordCount: 150,
      taskType: "task1",
    });
    const withOverviewEval = evaluateEssayBand(bodyWithOverview, {
      minWordCount: 150,
      taskType: "task1",
    });
    const opinionEval = evaluateEssayBand(bodyWithOpinion, {
      minWordCount: 150,
      taskType: "task1",
    });

    expect(withOverviewEval.scores.tr).toBeGreaterThan(noOverviewEval.scores.tr);
    expect(noOverviewEval.scores.tr).toBeLessThanOrEqual(5.5);
    expect(withOverviewEval.scores.tr).toBeGreaterThan(opinionEval.scores.tr);
  });

  it("flags mixed UK and US spelling consistency warnings", () => {
    const mixedEssay = [
      "Urban planners must analyse the colour and thermal behaviour of modern building facades in every metropolitan center.",
      "Furthermore, an international organisation should coordinate each housing program so residents experience consistent architectural standards.",
      "Consequently, cities that harmonize design guidelines avoid unnecessary maintenance costs and preserve neighbourhood heritage effectively.",
    ].join("\n\n");

    const pureUsEssay = [
      "Urban planners must analyze the color and thermal behavior of modern building facades in every metropolitan center.",
      "Furthermore, an international organization should coordinate each housing program so residents experience consistent architectural standards.",
      "Consequently, cities that harmonize design guidelines avoid unnecessary maintenance costs and preserve neighborhood heritage effectively.",
    ].join("\n\n");

    const mixedMetrics = analyzeAcademicText(mixedEssay);
    expect(mixedMetrics.issues.some((i) => i.type === "style")).toBe(true);

    const mixedEval = evaluateEssayBand(mixedEssay, { minWordCount: 50, taskType: "task2" });
    expect(mixedEval.spellingConsistencyWarning).toBeTruthy();

    const pureUsEval = evaluateEssayBand(pureUsEssay, { minWordCount: 50, taskType: "task2" });
    expect(pureUsEval.spellingConsistencyWarning).toBeUndefined();
  });

  it("maps IELTS 1.0..9.0 smoothly onto TOEFL 0.5..5.0 in 0.5 increments", () => {
    expect(convertBandToToefl5Scale(1.0)).toBe(0.5);
    expect(convertBandToToefl5Scale(4.5)).toBe(2.5);
    expect(convertBandToToefl5Scale(5.5)).toBe(3.0);
    expect(convertBandToToefl5Scale(6.0)).toBe(3.5);
    expect(convertBandToToefl5Scale(7.0)).toBe(4.0);
    expect(convertBandToToefl5Scale(8.0)).toBe(4.5);
    expect(convertBandToToefl5Scale(9.0)).toBe(5.0);

    // Monotonic and every value is an exact 0.5 step in [0.5, 5.0]
    let prev = 0;
    for (let b = 1.0; b <= 9.0; b += 0.5) {
      const scaled = convertBandToToefl5Scale(b);
      expect(scaled).toBeGreaterThanOrEqual(0.5);
      expect(scaled).toBeLessThanOrEqual(5.0);
      expect(scaled * 2).toBe(Math.round(scaled * 2));
      expect(scaled).toBeGreaterThanOrEqual(prev);
      prev = scaled;
    }
  });
});
