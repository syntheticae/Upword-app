import { describe, expect, it } from "vitest";
import { buildWidgetSnapshot, toLocalISO } from "../widgetSnapshot";
import {
  buildQrChannelName,
  encryptSessionTokensForQr,
  isWebDashboardQrExpired,
  parseWebDashboardQr,
  QR_SESSION_TTL_SECONDS,
} from "../webAuthSync";

describe("WidgetKit snapshot & Web QR continuity", () => {
  it("aggregates 7-day study activity and overall accuracy accurately", () => {
    const now = new Date(2026, 10, 28, 14, 0, 0);
    const snap = buildWidgetSnapshot({
      now,
      examPlan: { examDate: "2027-01-15", dailyMinutesGoal: 30 },
      attempts: [
        {
          created_at: new Date(2026, 10, 28, 9, 0, 0).toISOString(),
          time_taken_seconds: 900,
          score: 90,
        },
        {
          created_at: new Date(2026, 10, 27, 10, 0, 0).toISOString(),
          time_taken_seconds: 600,
          score: 70,
        },
      ],
      targetAccuracy: 85,
      missionsDone: 2,
      missionsTotal: 3,
      modulesDone: 12,
      modulesTotal: 40,
      mistakeCount: 4,
    });

    expect(snap.day).toBe(toLocalISO(now));
    expect(snap.accuracy).toBe(80);
    expect(snap.activity).toHaveLength(2);
    expect(snap.modulesDone).toBe(12);
    expect(snap.mistakeCount).toBe(4);
  });

  it("validates, checks expiry, and encrypts AES-GCM tokens for Upword QR payloads", async () => {
    const keyBytes = new Uint8Array(32).fill(7);
    const encKey = btoa(String.fromCharCode(...keyBytes))
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");

    const payload = {
      app: "upword" as const,
      version: "1.0" as const,
      action: "login" as const,
      sessionId: "sess-1234",
      channel: buildQrChannelName("sess-1234"),
      origin: "https://upword-web.pages.dev",
      encKey,
      createdAt: 1_700_000_000_000,
    };

    const parsed = parseWebDashboardQr(JSON.stringify(payload));
    expect(parsed).toEqual(payload);

    expect(
      isWebDashboardQrExpired(payload, payload.createdAt + (QR_SESSION_TTL_SECONDS + 5) * 1000),
    ).toBe(true);
    expect(isWebDashboardQrExpired(payload, payload.createdAt + 5000)).toBe(false);

    const encrypted = await encryptSessionTokensForQr(
      { access_token: "acc_tok", refresh_token: "ref_tok" },
      encKey,
    );
    expect(encrypted.ciphertext.length).toBeGreaterThan(10);
    expect(encrypted.iv.length).toBeGreaterThan(10);
  });
});
