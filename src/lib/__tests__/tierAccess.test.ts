import { describe, expect, it } from "vitest";
import {
  canStartMeteredSession,
  computeDailyQuotaStatus,
  formatTierBadge,
  getWibDateKey,
  isProActive,
} from "../tierAccess";
import type { AttemptRecord } from "../../types";

function makeAttempt(
  overrides: Partial<AttemptRecord> = {},
): AttemptRecord {
  return {
    id: `att-${Math.random().toString(36).slice(2)}`,
    attempt_type: "exercise",
    subject_category: "Grammar",
    score: 80,
    total_questions: 10,
    correct_answers: 8,
    time_taken_seconds: 120,
    created_at: "2026-11-28T03:00:00.000Z", // 10:00 WIB
    ...overrides,
  };
}

describe("tierAccess metered freemium & WIB reset", () => {
  const now = new Date("2026-11-28T06:00:00.000Z"); // 13:00 WIB on 2026-11-28

  it("maps WIB midnight boundaries accurately", () => {
    expect(getWibDateKey("2026-11-28T16:59:59.000Z")).toBe("2026-11-28"); // 23:59 WIB
    expect(getWibDateKey("2026-11-28T17:00:00.000Z")).toBe("2026-11-29"); // 00:00 WIB next day
  });

  it("enforces Guest limits: 1 exercise/day, 0 assessment/day, sprint exempt", () => {
    const quota = computeDailyQuotaStatus({
      isGuest: true,
      attempts: [makeAttempt({ created_at: "2026-11-28T02:00:00.000Z" })],
      now,
    });
    expect(quota.isPro).toBe(false);
    expect(quota.exerciseLimit).toBe(1);
    expect(quota.exerciseRemaining).toBe(0);
    expect(quota.assessmentLimit).toBe(0);

    expect(canStartMeteredSession(quota, "exercise")).toEqual({
      allowed: false,
      reason: "guest_exercise_limit",
    });
    expect(canStartMeteredSession(quota, "assessment")).toEqual({
      allowed: false,
      reason: "guest_assessment",
    });
    expect(canStartMeteredSession(quota, "exercise", { isDailySprint: true })).toEqual({
      allowed: true,
    });
  });

  it("enforces Starter limits (3 drills, 1 assessment) and ignores sprint/diagnostic", () => {
    const attempts: AttemptRecord[] = [
      makeAttempt({ attempt_type: "sprint", subject_category: "Sprint 5 Soal" }),
      makeAttempt({ attempt_type: "diagnostic", subject_category: "Diagnostik CEFR" }),
      makeAttempt({ attempt_type: "exercise" }),
      makeAttempt({ attempt_type: "exercise" }),
      makeAttempt({ attempt_type: "assessment", subject_category: "IELTS Mock" }),
    ];

    const quota = computeDailyQuotaStatus({
      rawTier: "Starter",
      isPremium: false,
      isGuest: false,
      attempts,
      now,
    });

    expect(quota.exerciseUsed).toBe(2);
    expect(quota.exerciseRemaining).toBe(1);
    expect(quota.assessmentUsed).toBe(1);
    expect(quota.assessmentRemaining).toBe(0);

    expect(canStartMeteredSession(quota, "exercise").allowed).toBe(true);
    expect(canStartMeteredSession(quota, "assessment")).toEqual({
      allowed: false,
      reason: "starter_assessment_limit",
    });
  });

  it("grants unlimited sessions for active Pro and falls back to Starter if expired", () => {
    const proQuota = computeDailyQuotaStatus({
      rawTier: "Pro",
      isPremium: true,
      premiumExpiryDate: "2027-01-01T00:00:00.000Z",
      isGuest: false,
      attempts: Array.from({ length: 10 }, () => makeAttempt()),
      now,
    });

    expect(proQuota.isPro).toBe(true);
    expect(proQuota.exerciseLimit).toBeNull();
    expect(canStartMeteredSession(proQuota, "assessment").allowed).toBe(true);

    expect(isProActive("Pro", true, "2020-01-01T00:00:00.000Z")).toBe(false);
    expect(formatTierBadge("Pro", true, null, false)).toBe("Upword Pro");
    expect(formatTierBadge("Starter", false, null, true)).toBe("Mode Tamu");
  });

  it("grants unlimited exercises and assessments for Guest users with active Pro IAP and falls back to Guest limits if expired", () => {
    const guestProQuota = computeDailyQuotaStatus({
      rawTier: "Pro",
      isPremium: true,
      premiumExpiryDate: "2027-01-01T00:00:00.000Z",
      isGuest: true,
      attempts: Array.from({ length: 10 }, () => makeAttempt()),
      now,
    });

    expect(guestProQuota.isPro).toBe(true);
    expect(guestProQuota.isGuest).toBe(true);
    expect(guestProQuota.exerciseLimit).toBeNull();
    expect(guestProQuota.exerciseRemaining).toBeNull();
    expect(guestProQuota.assessmentLimit).toBeNull();
    expect(guestProQuota.assessmentRemaining).toBeNull();
    expect(canStartMeteredSession(guestProQuota, "exercise")).toEqual({ allowed: true });
    expect(canStartMeteredSession(guestProQuota, "assessment")).toEqual({ allowed: true });
    expect(formatTierBadge("Pro", true, "2027-01-01T00:00:00.000Z", true)).toBe("Upword Pro");

    const guestLifetimeQuota = computeDailyQuotaStatus({
      rawTier: "Pro",
      isPremium: true,
      premiumExpiryDate: null,
      isGuest: true,
      attempts: [makeAttempt()],
      now,
    });
    expect(guestLifetimeQuota.isPro).toBe(true);
    expect(canStartMeteredSession(guestLifetimeQuota, "assessment")).toEqual({ allowed: true });
    expect(formatTierBadge("Pro", true, null, true)).toBe("Upword Pro");

    const expiredGuestProQuota = computeDailyQuotaStatus({
      rawTier: "Pro",
      isPremium: true,
      premiumExpiryDate: "2020-01-01T00:00:00.000Z",
      isGuest: true,
      attempts: [makeAttempt()],
      now,
    });
    expect(expiredGuestProQuota.isPro).toBe(false);
    expect(expiredGuestProQuota.exerciseLimit).toBe(1);
    expect(expiredGuestProQuota.exerciseRemaining).toBe(0);
    expect(expiredGuestProQuota.assessmentLimit).toBe(0);
    expect(canStartMeteredSession(expiredGuestProQuota, "exercise")).toEqual({
      allowed: false,
      reason: "guest_exercise_limit",
    });
    expect(canStartMeteredSession(expiredGuestProQuota, "assessment")).toEqual({
      allowed: false,
      reason: "guest_assessment",
    });
    expect(formatTierBadge("Pro", true, "2020-01-01T00:00:00.000Z", true)).toBe("Mode Tamu");
  });
});
