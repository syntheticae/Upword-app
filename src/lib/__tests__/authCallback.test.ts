import fs from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  consumeAuthCallback,
  isNativeAuthCallback,
  PASSWORD_RECOVERY_KEY,
  PASSWORD_RECOVERY_PENDING,
  supabase,
  verifyPasswordRecoveryOtp,
} from "../supabase";
import { authErrorMessage, isAppleRelayEmail } from "../authFeedback";

afterEach(() => vi.restoreAllMocks());

describe("native authentication callback", () => {
  it("keeps widget routes and other schemes out of authentication", () => {
    expect(isNativeAuthCallback("upword://review?code=abc")).toBe(false);
    expect(isNativeAuthCallback("other://auth/callback?code=abc")).toBe(false);
    expect(isNativeAuthCallback("com.syntheticae.upword://auth/callback?code=abc")).toBe(true);
  });

  it("passes the PKCE flow ID and honors the recovery type returned by the exchange", async () => {
    const user = { id: "recovery-user", app_metadata: {}, user_metadata: {}, aud: "authenticated", created_at: "" };
    const data = { user, session: { user, access_token: "access", refresh_token: "refresh", expires_in: 3600, token_type: "bearer" as const }, redirectType: "recovery" };
    const exchange = vi.spyOn(supabase.auth, "exchangeCodeForSession").mockResolvedValue({
      data,
      error: null,
    });
    await expect(consumeAuthCallback(new URL("com.syntheticae.upword://auth/callback?code=abc&sb_flow_id=flow")))
      .resolves.toEqual({ user, recovery: true });
    expect(exchange).toHaveBeenCalledWith("abc", { flowId: "flow" });
  });

  it("restores a legacy recovery session only when both fragment tokens are present", async () => {
    const user = { id: "recovery-user", app_metadata: {}, user_metadata: {}, aud: "authenticated", created_at: "" };
    const setSession = vi.spyOn(supabase.auth, "setSession").mockResolvedValue({
      data: { user, session: { user, access_token: "access", refresh_token: "refresh", expires_in: 3600, token_type: "bearer" } },
      error: null,
    });
    await expect(consumeAuthCallback(new URL("com.syntheticae.upword://auth/callback#type=recovery&access_token=access")))
      .rejects.toThrow("kedaluwarsa");
    expect(setSession).not.toHaveBeenCalled();
    await expect(consumeAuthCallback(new URL("com.syntheticae.upword://auth/callback#type=recovery&access_token=access&refresh_token=refresh")))
      .resolves.toEqual({ user, recovery: true });
    expect(setSession).toHaveBeenCalledWith({ access_token: "access", refresh_token: "refresh" });
  });
});

describe("authFeedback helpers", () => {
  it("maps coded errors, preserves localized timeouts, handles network failures, and hides unknown raw errors", () => {
    expect(authErrorMessage({ code: "invalid_credentials" })).toBe("Email atau kata sandi salah.");
    expect(authErrorMessage(new Error("Masuk gagal karena koneksi lambat. Coba lagi."))).toBe(
      "Masuk gagal karena koneksi lambat. Coba lagi.",
    );
    expect(authErrorMessage(new Error("Permintaan jaringan melebihi batas waktu."))).toBe(
      "Permintaan jaringan melebihi batas waktu.",
    );
    expect(authErrorMessage(new Error("Invalid login credentials"))).toBe("Email atau kata sandi salah.");
    expect(authErrorMessage(new Error("Email not confirmed"))).toBe("Verifikasi email Anda sebelum masuk.");
    expect(authErrorMessage(new Error("User already registered"))).toBe(
      "Email ini sudah terdaftar. Silakan masuk atau atur ulang kata sandi.",
    );
    expect(authErrorMessage(new TypeError("Failed to fetch"))).toBe(
      "Koneksi jaringan bermasalah. Periksa internet Anda lalu coba lagi.",
    );
    expect(authErrorMessage(new Error("Internal PG stack trace"), "Gagal masuk.")).toBe("Gagal masuk.");
  });

  it("detects Apple private relay email addresses across legacy and icloud relay domains", () => {
    expect(isAppleRelayEmail("abc123@privaterelay.appleid.com")).toBe(true);
    expect(isAppleRelayEmail("ABC123@PRIVATERELAY.APPLEID.COM")).toBe(true);
    expect(isAppleRelayEmail("xyz789@private.icloud.com")).toBe(true);
    expect(isAppleRelayEmail("XYZ789@PRIVATE.ICLOUD.COM")).toBe(true);
    expect(isAppleRelayEmail("  mixed.Case@Private.iCloud.Com  ")).toBe(true);
    expect(isAppleRelayEmail("user@icloud.com")).toBe(false);
    expect(isAppleRelayEmail("user@fakeprivate.icloud.com")).toBe(false);
    expect(isAppleRelayEmail("@private.icloud.com")).toBe(false);
    expect(isAppleRelayEmail("user@example.com")).toBe(false);
    expect(isAppleRelayEmail("")).toBe(false);
  });
});

describe("6-digit in-app OTP recovery & OTP-only templates", () => {
  it("marks password recovery pending before verifyOtp resolves, upgrades to user id on success, and cleans up on error", async () => {
    localStorage.clear();
    const user = { id: "otp-recovery-user", app_metadata: {}, user_metadata: {}, aud: "authenticated", created_at: "" };
    const session = { user, access_token: "access", refresh_token: "refresh", expires_in: 3600, token_type: "bearer" as const };
    let markerDuringCall: string | null = null;
    const verifySpy = vi.spyOn(supabase.auth, "verifyOtp").mockImplementation(async () => {
      markerDuringCall = localStorage.getItem(PASSWORD_RECOVERY_KEY);
      return { data: { user, session }, error: null };
    });

    await verifyPasswordRecoveryOtp("User@Example.com", "123 456");
    expect(verifySpy).toHaveBeenCalledWith({ email: "user@example.com", token: "123456", type: "recovery" });
    expect(markerDuringCall).toBe(PASSWORD_RECOVERY_PENDING);
    expect(localStorage.getItem(PASSWORD_RECOVERY_KEY)).toBe("otp-recovery-user");

    localStorage.clear();
    verifySpy.mockResolvedValueOnce({ data: { user: null, session: null }, error: { name: "AuthApiError", message: "expired", code: "otp_expired", status: 400 } as never });
    await expect(verifyPasswordRecoveryOtp("user@example.com", "000000")).rejects.toMatchObject({ code: "otp_expired" });
    expect(localStorage.getItem(PASSWORD_RECOVERY_KEY)).toBeNull();
  });

  it("ensures all 4 email templates use 6-digit {{ .Token }} OTP with zero redirect links", () => {
    const dir = path.resolve(__dirname, "../../../supabase/email-templates");
    for (const file of ["confirm-signup.html", "reset-password.html", "magic-link.html", "change-email.html"]) {
      const html = fs.readFileSync(path.join(dir, file), "utf8");
      expect(html).toContain("{{ .Token }}");
      expect(html).not.toContain("ConfirmationURL");
    }
  });
});
