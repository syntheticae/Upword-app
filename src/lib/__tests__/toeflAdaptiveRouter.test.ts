import { describe, expect, it } from "vitest";
import { routeToeflModule2 } from "../toeflAdaptiveRouter";

describe("toeflAdaptiveRouter - TOEFL iBT 2026 Module 1 -> Module 2 routing", () => {
  it("routes accuracy >= 60% to the upper tier", () => {
    const boundary = routeToeflModule2(6, 10);
    expect(boundary.tier).toBe("upper");
    expect(boundary.accuracyPct).toBe(60);
    expect(boundary.reason.length).toBeGreaterThan(5);
    expect(boundary.reason).not.toContain("\u2014");

    const exactThreeFifths = routeToeflModule2(3, 5);
    expect(exactThreeFifths.tier).toBe("upper");
    expect(exactThreeFifths.accuracyPct).toBe(60);

    const perfect = routeToeflModule2(10, 10);
    expect(perfect.tier).toBe("upper");
    expect(perfect.accuracyPct).toBe(100);
  });

  it("routes accuracy < 60% to the lower tier", () => {
    const justBelow = routeToeflModule2(59, 100);
    expect(justBelow.tier).toBe("lower");
    expect(justBelow.accuracyPct).toBe(59);
    expect(justBelow.reason).not.toContain("\u2014");

    const half = routeToeflModule2(5, 10);
    expect(half.tier).toBe("lower");
    expect(half.accuracyPct).toBe(50);

    const zero = routeToeflModule2(0, 10);
    expect(zero.tier).toBe("lower");
    expect(zero.accuracyPct).toBe(0);
  });

  it("handles zero total and out-of-range inputs safely", () => {
    expect(routeToeflModule2(0, 0)).toMatchObject({ tier: "lower", accuracyPct: 0 });
    expect(routeToeflModule2(15, 10)).toMatchObject({ tier: "upper", accuracyPct: 100 });
    expect(routeToeflModule2(-2, 10)).toMatchObject({ tier: "lower", accuracyPct: 0 });
  });
});
