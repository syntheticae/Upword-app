import { describe, expect, it } from "vitest";
import {
  calculateOfficialIeltsOverall,
  calculateToeflItpTotal,
  convertIeltsRawToBand,
  convertToefl2026ToDualScore,
  convertToeflItpSection,
  getToeflSweCefr,
  gradeIeltsGapFill,
  mapCefrToOfficialIelts,
  mapCefrToToefl2026,
} from "../examScoring";
import {
  estimateIeltsGrammarBand,
  estimateToeflSweScaledScore,
} from "../../data/structured-exercises-meta";

describe("examScoring - IELTS raw-to-band & overall rounding", () => {
  it("maps official 0-40 anchor scores accurately and never floors 0 at 4.5", () => {
    expect(convertIeltsRawToBand(0, 40)).toBe(0);
    expect(convertIeltsRawToBand(0, 8)).toBe(0);
    expect(convertIeltsRawToBand(0, 0)).toBe(0);

    expect(convertIeltsRawToBand(1, 40)).toBe(1.0);
    expect(convertIeltsRawToBand(2, 40)).toBe(1.5);
    expect(convertIeltsRawToBand(3, 40)).toBe(2.0);
    expect(convertIeltsRawToBand(10, 40)).toBe(4.0);
    expect(convertIeltsRawToBand(12, 40)).toBe(4.0);
    expect(convertIeltsRawToBand(13, 40)).toBe(4.5);
    expect(convertIeltsRawToBand(15, 40)).toBe(4.5);
    expect(convertIeltsRawToBand(16, 40)).toBe(5.0);
    expect(convertIeltsRawToBand(17, 40)).toBe(5.0);
    expect(convertIeltsRawToBand(18, 40)).toBe(5.5);
    expect(convertIeltsRawToBand(22, 40)).toBe(5.5);
    expect(convertIeltsRawToBand(23, 40)).toBe(6.0);
    expect(convertIeltsRawToBand(25, 40)).toBe(6.0);
    expect(convertIeltsRawToBand(26, 40)).toBe(6.5);
    expect(convertIeltsRawToBand(29, 40)).toBe(6.5);
    expect(convertIeltsRawToBand(30, 40)).toBe(7.0);
    expect(convertIeltsRawToBand(31, 40)).toBe(7.0);
    expect(convertIeltsRawToBand(32, 40)).toBe(7.5);
    expect(convertIeltsRawToBand(34, 40)).toBe(7.5);
    expect(convertIeltsRawToBand(35, 40)).toBe(8.0);
    expect(convertIeltsRawToBand(36, 40)).toBe(8.0);
    expect(convertIeltsRawToBand(37, 40)).toBe(8.5);
    expect(convertIeltsRawToBand(38, 40)).toBe(8.5);
    expect(convertIeltsRawToBand(39, 40)).toBe(9.0);
    expect(convertIeltsRawToBand(40, 40)).toBe(9.0);
  });

  it("reaches every 0.5 band from 1.0 to 9.0 across 0..40 and scales proportionally for any total > 0", () => {
    const reached = new Set<number>();
    for (let raw = 0; raw <= 40; raw += 1) {
      reached.add(convertIeltsRawToBand(raw, 40));
    }
    const expectedBands = [
      0, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0,
    ];
    for (const band of expectedBands) {
      expect(reached.has(band)).toBe(true);
    }

    expect(convertIeltsRawToBand(8, 8)).toBe(9.0);
    expect(convertIeltsRawToBand(15, 20)).toBe(7.0);
    expect(convertIeltsRawToBand(16, 20)).toBe(7.5);
    expect(convertIeltsRawToBand(32, 40, "academic-reading")).toBe(7.0);
    expect(convertIeltsRawToBand(33, 40, "academic-reading")).toBe(7.5);
    expect(convertIeltsRawToBand(30, 40, "gt-reading")).toBe(6.0);
    expect(convertIeltsRawToBand(34, 40, "gt-reading")).toBe(7.0);
    expect(convertIeltsRawToBand(40, 40, "gt-reading")).toBe(9.0);
  });

  it("applies official IELTS .25 -> .5 and .75 -> +1.0 overall rounding", () => {
    expect(calculateOfficialIeltsOverall([])).toBe(0);
    expect(calculateOfficialIeltsOverall([6.5, 6.5, 6.0, 6.0])).toBe(6.5); // 6.25 -> 6.5
    expect(calculateOfficialIeltsOverall([7.0, 7.0, 6.5, 6.5])).toBe(7.0); // 6.75 -> 7.0
    expect(calculateOfficialIeltsOverall([6.5, 6.0, 6.0, 6.0])).toBe(6.0); // 6.125 -> 6.0
    expect(calculateOfficialIeltsOverall([7.0, 6.5, 6.5, 6.5])).toBe(6.5); // 6.625 -> 6.5
    expect(calculateOfficialIeltsOverall([8.0, 7.5, 7.0, 7.0])).toBe(7.5); // 7.375 -> 7.5
    expect(calculateOfficialIeltsOverall([9.0, 9.0, 9.0, 9.0])).toBe(9.0);
  });
});

describe("examScoring - TOEFL iBT 2026 dual concordance & adaptive cap", () => {
  it("maps official ETS 2026 1.0-6.0 bands, 0-120 transition scores, and CEFR tiers", () => {
    expect(convertToefl2026ToDualScore(120, 120, "upper")).toMatchObject({
      band1to6: 6.0,
      legacyScore120: 120,
      cefr: "C2",
    });
    expect(convertToefl2026ToDualScore(114, 120, "upper")).toMatchObject({
      band1to6: 6.0,
      legacyScore120: 114,
      cefr: "C2",
    });
    expect(convertToefl2026ToDualScore(107, 120, "upper")).toMatchObject({
      band1to6: 5.5,
      legacyScore120: 107,
      cefr: "C1",
    });
    expect(convertToefl2026ToDualScore(95, 120, "upper")).toMatchObject({
      band1to6: 5.0,
      legacyScore120: 95,
      cefr: "C1",
    });
    expect(convertToefl2026ToDualScore(86, 120)).toMatchObject({
      band1to6: 4.5,
      legacyScore120: 86,
      cefr: "B2",
    });
    expect(convertToefl2026ToDualScore(72, 120)).toMatchObject({
      band1to6: 4.0,
      legacyScore120: 72,
      cefr: "B2",
    });
    expect(convertToefl2026ToDualScore(58, 120)).toMatchObject({
      band1to6: 3.5,
      legacyScore120: 58,
      cefr: "B1",
    });
    expect(convertToefl2026ToDualScore(44, 120)).toMatchObject({
      band1to6: 3.0,
      legacyScore120: 44,
      cefr: "B1",
    });
    expect(convertToefl2026ToDualScore(34, 120)).toMatchObject({
      band1to6: 2.5,
      legacyScore120: 34,
      cefr: "A2",
    });
    expect(convertToefl2026ToDualScore(24, 120)).toMatchObject({
      band1to6: 2.0,
      legacyScore120: 24,
      cefr: "A2",
    });
    expect(convertToefl2026ToDualScore(12, 120)).toMatchObject({
      band1to6: 1.5,
      legacyScore120: 12,
      cefr: "A1",
    });
    expect(convertToefl2026ToDualScore(0, 120)).toMatchObject({
      band1to6: 1.0,
      legacyScore120: 0,
      cefr: "A1",
    });
  });

  it("caps lower adaptive tier cleanly at Band 4.0", () => {
    const capped = convertToefl2026ToDualScore(20, 20, "lower");
    expect(capped.band1to6).toBe(4.0);
    expect(capped.legacyScore120).toBeLessThanOrEqual(85);
    expect(capped.cefr).toBe("B2");
    expect(capped.description).not.toContain("\u2014");

    const lowerMid = convertToefl2026ToDualScore(10, 20, "lower");
    expect(lowerMid.band1to6).toBe(3.5);
    expect(lowerMid.cefr).toBe("B1");
  });
});

describe("examScoring - TOEFL ITP Level 1 & SWE CEFR", () => {
  it("converts Listening/SWE to 31..68 and Reading to 31..67", () => {
    expect(convertToeflItpSection(0, 50, "listening")).toBe(31);
    expect(convertToeflItpSection(50, 50, "listening")).toBe(68);
    expect(convertToeflItpSection(0, 40, "swe")).toBe(31);
    expect(convertToeflItpSection(40, 40, "swe")).toBe(68);
    expect(convertToeflItpSection(0, 50, "reading")).toBe(31);
    expect(convertToeflItpSection(50, 50, "reading")).toBe(67);
  });

  it("calculates official ITP total (310..677), CEFR cutoffs, and LPDP/CPNS labels", () => {
    expect(calculateToeflItpTotal(68, 68, 67)).toEqual({
      total: 677,
      cefr: "C1",
      lpdpTier: "S3/Beasiswa",
    });
    expect(calculateToeflItpTotal(68, 68, 68).total).toBe(677); // never 680
    expect(calculateToeflItpTotal(31, 31, 31)).toEqual({
      total: 310,
      cefr: "A1",
      lpdpTier: "Fondasi",
    });
    expect(calculateToeflItpTotal(63, 63, 62)).toMatchObject({
      total: 627,
      cefr: "C1",
      lpdpTier: "S3/Beasiswa",
    });
    expect(calculateToeflItpTotal(55, 54, 54)).toMatchObject({
      total: 543,
      cefr: "B2",
      lpdpTier: "LPDP S3 DN",
    });
    expect(calculateToeflItpTotal(50, 50, 50)).toMatchObject({
      total: 500,
      cefr: "B1",
      lpdpTier: "LPDP S2 DN / Wisuda",
    });
    expect(calculateToeflItpTotal(46, 46, 46)).toMatchObject({
      total: 460,
      cefr: "B1",
      lpdpTier: "CPNS/BUMN",
    });
    expect(calculateToeflItpTotal(34, 34, 33)).toMatchObject({
      total: 337,
      cefr: "A2",
      lpdpTier: "Fondasi",
    });
  });

  it("maps official ETS SWE CEFR thresholds", () => {
    expect(getToeflSweCefr(64)).toBe("C1");
    expect(getToeflSweCefr(63)).toBe("B2");
    expect(getToeflSweCefr(53)).toBe("B2");
    expect(getToeflSweCefr(52)).toBe("B1");
    expect(getToeflSweCefr(43)).toBe("B1");
    expect(getToeflSweCefr(42)).toBe("A2");
    expect(getToeflSweCefr(32)).toBe("A2");
    expect(getToeflSweCefr(31)).toBe("A1");
  });

  it("maps CEFR bands to official IELTS and TOEFL 2026 ranges", () => {
    expect(mapCefrToOfficialIelts("A1")).toBe("2.5-3.0");
    expect(mapCefrToOfficialIelts("A2")).toBe("3.5");
    expect(mapCefrToOfficialIelts("B1")).toBe("4.0-5.0");
    expect(mapCefrToOfficialIelts("B2")).toBe("5.5-6.5");
    expect(mapCefrToOfficialIelts("C1")).toBe("7.0-8.0");
    expect(mapCefrToOfficialIelts("C2")).toBe("8.5-9.0");

    expect(mapCefrToToefl2026("A1")).toContain("1.0");
    expect(mapCefrToToefl2026("B2")).toContain("4.0");
    expect(mapCefrToToefl2026("C1")).toContain("5.0");
    expect(mapCefrToToefl2026("C2")).toContain("6.0");
  });
});

describe("examScoring - IELTS gap-fill grader", () => {
  it("normalizes whitespace, case, punctuation, and UK/US spelling variants", () => {
    expect(gradeIeltsGapFill("  Pumped   Hydro! ", ["pumped hydro", "pumped hydro storage"], 3)).toEqual({
      isCorrect: true,
      wordCountExceeded: false,
      wordCount: 2,
    });

    const ukUsPairs: Array<[string, string]> = [
      ["colour", "color"],
      ["analyse", "analyze"],
      ["centre", "center"],
      ["programme", "program"],
      ["organisation", "organization"],
      ["travelling", "traveling"],
      ["behaviour", "behavior"],
      ["labour", "labor"],
      ["metres", "meters"],
      ["defence", "defense"],
    ];

    for (const [uk, us] of ukUsPairs) {
      expect(gradeIeltsGapFill(uk, [us]).isCorrect).toBe(true);
      expect(gradeIeltsGapFill(us, [uk]).isCorrect).toBe(true);
    }
  });

  it("counts hyphenated tokens as 1 word and fails whenever maxWords is exceeded", () => {
    expect(gradeIeltsGapFill("well-known", ["well-known"], 1)).toEqual({
      isCorrect: true,
      wordCountExceeded: false,
      wordCount: 1,
    });

    expect(gradeIeltsGapFill("pumped hydro storage", ["pumped hydro", "pumped hydro storage"], 2)).toEqual({
      isCorrect: false,
      wordCountExceeded: true,
      wordCount: 3,
    });

    expect(gradeIeltsGapFill("   ", ["energy"], 2)).toEqual({
      isCorrect: false,
      wordCountExceeded: false,
      wordCount: 0,
    });
  });
});

describe("structured-exercises-meta - delegated official converters", () => {
  it("caps SWE ITP equivalent at 677 and uses official SWE CEFR thresholds", () => {
    const perfect = estimateToeflSweScaledScore(25, 25);
    expect(perfect.sectionScore).toBe(68);
    expect(perfect.itpEquivalent).toBe(677);
    expect(perfect.cefr).toBe("C1");

    const zero = estimateToeflSweScaledScore(0, 25);
    expect(zero.sectionScore).toBe(31);
    expect(zero.itpEquivalent).toBe(310);
    expect(zero.cefr).toBe("A1");

    const b2 = estimateToeflSweScaledScore(15, 25); // 31 + 0.6 * 37 = 53
    expect(b2.sectionScore).toBe(53);
    expect(b2.cefr).toBe("B2");
  });

  it("removes the 5.5 floor at 0% and aligns Band 6.0=B2 and Band 7.0=C1", () => {
    expect(estimateIeltsGrammarBand(0)).toMatchObject({ band: "0.0", cefr: "A1" });
    expect(estimateIeltsGrammarBand(60)).toMatchObject({ band: "6.0", cefr: "B2" });
    expect(estimateIeltsGrammarBand(75)).toMatchObject({ band: "7.0", cefr: "C1" });
    expect(estimateIeltsGrammarBand(85)).toMatchObject({ band: "7.5", cefr: "C1" });
    expect(estimateIeltsGrammarBand(100)).toMatchObject({ band: "9.0", cefr: "C2" });
  });
});
