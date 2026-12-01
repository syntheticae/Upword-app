import type { AttemptRecord } from "../types";

export const STARTER_DAILY_EXERCISE_LIMIT = 3;
export const STARTER_DAILY_ASSESSMENT_LIMIT = 1;
export const GUEST_DAILY_EXERCISE_LIMIT = 1;
export const GUEST_DAILY_ASSESSMENT_LIMIT = 0;

const WIB_OFFSET_MS = 7 * 3_600_000;

export type QuotaLockReason =
  | "guest_assessment"
  | "guest_exercise_limit"
  | "starter_exercise_limit"
  | "starter_assessment_limit"
  | "offline_pack";

export interface DailyQuotaStatus {
  isPro: boolean;
  isGuest: boolean;
  wibDateKey: string;
  exerciseUsed: number;
  exerciseLimit: number | null;
  exerciseRemaining: number | null;
  assessmentUsed: number;
  assessmentLimit: number | null;
  assessmentRemaining: number | null;
  resetLabel: string;
}

export function getWibDateKey(dateOrIso: Date | string = new Date()): string {
  const date = typeof dateOrIso === "string" ? new Date(dateOrIso) : dateOrIso;
  const ms = Number.isNaN(date.getTime()) ? Date.now() : date.getTime();
  return new Date(ms + WIB_OFFSET_MS).toISOString().slice(0, 10);
}

export function resolveEffectiveTier(
  rawTier?: string | null,
  isPremium?: boolean,
  premiumExpiryDate?: string | null,
): string {
  if (premiumExpiryDate) {
    const exp = new Date(premiumExpiryDate);
    if (!Number.isNaN(exp.getTime()) && exp.getTime() < Date.now()) {
      return "Starter";
    }
  }
  const normalized = (rawTier || "").trim();
  if (normalized) return normalized;
  return isPremium ? "Pro" : "Starter";
}

export function isProActive(
  rawTier?: string | null,
  isPremium?: boolean,
  premiumExpiryDate?: string | null,
): boolean {
  return resolveEffectiveTier(rawTier, isPremium, premiumExpiryDate).toLowerCase() === "pro";
}

export function isQuotaExemptAttempt(
  attempt: Pick<AttemptRecord, "attempt_type" | "subject_category">,
): boolean {
  if (attempt.attempt_type === "diagnostic" || attempt.attempt_type === "sprint") {
    return true;
  }
  const cat = (attempt.subject_category || "").trim().toLowerCase();
  if (!cat) return false;
  return (
    cat.startsWith("sprint") ||
    cat.startsWith("diagnostik") ||
    cat.startsWith("bank khilaf") ||
    cat.startsWith("mistake review") ||
    cat.startsWith("srs")
  );
}

export function computeDailyQuotaStatus(params: {
  rawTier?: string | null;
  isPremium?: boolean;
  premiumExpiryDate?: string | null;
  isGuest?: boolean;
  attempts: AttemptRecord[];
  now?: Date;
}): DailyQuotaStatus {
  const wibDateKey = getWibDateKey(params.now ?? new Date());
  const isGuest = Boolean(params.isGuest);
  const unlimited = isProActive(
    params.rawTier,
    params.isPremium,
    params.premiumExpiryDate,
  );

  let exerciseUsed = 0;
  let assessmentUsed = 0;

  for (const attempt of params.attempts) {
    if (isQuotaExemptAttempt(attempt)) continue;
    if (getWibDateKey(attempt.created_at) !== wibDateKey) continue;
    if (attempt.attempt_type === "assessment") {
      assessmentUsed += 1;
    } else {
      exerciseUsed += 1;
    }
  }

  if (unlimited) {
    return {
      isPro: true,
      isGuest,
      wibDateKey,
      exerciseUsed,
      exerciseLimit: null,
      exerciseRemaining: null,
      assessmentUsed,
      assessmentLimit: null,
      assessmentRemaining: null,
      resetLabel: "Tanpa batas harian",
    };
  }

  const exerciseLimit = isGuest ? GUEST_DAILY_EXERCISE_LIMIT : STARTER_DAILY_EXERCISE_LIMIT;
  const assessmentLimit = isGuest ? GUEST_DAILY_ASSESSMENT_LIMIT : STARTER_DAILY_ASSESSMENT_LIMIT;

  return {
    isPro: false,
    isGuest,
    wibDateKey,
    exerciseUsed,
    exerciseLimit,
    exerciseRemaining: Math.max(0, exerciseLimit - exerciseUsed),
    assessmentUsed,
    assessmentLimit,
    assessmentRemaining: Math.max(0, assessmentLimit - assessmentUsed),
    resetLabel: "Reset pukul 00.00 WIB",
  };
}

export function canStartMeteredSession(
  quota: DailyQuotaStatus,
  source: "exercise" | "assessment",
  options?: {
    isDailySprint?: boolean;
    isMistakeDrill?: boolean;
    isDiagnostic?: boolean;
  },
): { allowed: boolean; reason?: QuotaLockReason } {
  if (quota.isPro) return { allowed: true };
  if (options?.isDailySprint || options?.isMistakeDrill || options?.isDiagnostic) {
    return { allowed: true };
  }

  if (source === "assessment") {
    if (quota.isGuest) {
      return { allowed: false, reason: "guest_assessment" };
    }
    if (quota.assessmentRemaining !== null && quota.assessmentRemaining <= 0) {
      return { allowed: false, reason: "starter_assessment_limit" };
    }
    return { allowed: true };
  }

  if (quota.exerciseRemaining !== null && quota.exerciseRemaining <= 0) {
    return {
      allowed: false,
      reason: quota.isGuest ? "guest_exercise_limit" : "starter_exercise_limit",
    };
  }
  return { allowed: true };
}

export function formatTierBadge(
  rawTier?: string | null,
  isPremium?: boolean,
  premiumExpiryDate?: string | null,
  isGuest = false,
): string {
  if (isProActive(rawTier, isPremium, premiumExpiryDate)) return "Upword Pro";
  if (isGuest) return "Mode Tamu";
  return "Starter";
}
