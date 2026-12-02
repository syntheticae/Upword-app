import React, { useEffect, useId, useRef, useState } from "react";
import type { User as AuthUser } from "@supabase/supabase-js";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Contrast,
  Eye,
  EyeOff,
  KeyRound,
  Layers,
  Lock,
  Mail,
  PenTool,
  RotateCw,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  User,
  X,
} from "lucide-react";
import {
  UPWORD_PRIVACY_URL,
  UPWORD_TERMS_URL,
  resendEmailSignupOtp,
  resendPasswordRecoveryOtp,
  sendPasswordReset,
  signInWithAppleNative,
  signInWithEmailPassword,
  signInWithGoogleNative,
  signUpWithEmailPassword,
  supabase,
  verifyEmailSignupOtp,
  verifyPasswordRecoveryOtp,
} from "../lib/supabase";
import { authErrorMessage } from "../lib/authFeedback";
import { SheetPortal } from "./SheetPortal";
import type { ThemeMode } from "../types";

interface AuthSheetModalProps {
  isOpen: boolean;
  asScreen?: boolean;
  passwordRecovery?: boolean;
  callbackError?: string | null;
  onDismissCallbackError?: () => void;
  onCancelRecovery?: () => Promise<void>;
  theme?: ThemeMode;
  onToggleTheme?: () => void;
  onClose: () => void;
  onSuccess: (recoveredUser?: AuthUser) => void;
  onContinueAsGuest: () => void;
}

type AuthViewMode = "landing" | "register" | "login" | "reset" | "otp";

interface ShowcaseSlide {
  id: "curriculum" | "trajectory" | "ecosystem";
  titlePlain: string;
  titleEmphasis: string;
  subtitle: string;
}

const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    id: "curriculum",
    titlePlain: "Kuasai setiap",
    titleEmphasis: "struktur bahasa.",
    subtitle: "45 modul wajib, 6 jalur spesialisasi & ujian, dan latihan tata bahasa terukur.",
  },
  {
    id: "trajectory",
    titlePlain: "Simulasi presisi",
    titleEmphasis: "IELTS & TOEFL.",
    subtitle: "Pantau kesiapan band score dan level CEFR A1-C2 secara real-time.",
  },
  {
    id: "ecosystem",
    titlePlain: "Laboratorium bahasa",
    titleEmphasis: "tanpa distraksi.",
    subtitle: "Oxford 3000 SRS, Writing Linter, Fonetik IPA, dan Mistake Review terpadu.",
  },
];

function evaluatePasswordStrength(pwd: string): {
  pct: number;
  label: string;
} {
  if (!pwd) return { pct: 0, label: "" };
  let score = 0;
  if (pwd.length >= 8) score += 1;
  if (/[A-Z]/.test(pwd) && /[a-z]/.test(pwd)) score += 1;
  if (/\d/.test(pwd)) score += 1;
  if (/[^A-Za-z0-9]/.test(pwd) || pwd.length >= 12) score += 1;

  if (pwd.length < 8) return { pct: 25, label: "Min. 8 karakter" };
  if (score <= 2) return { pct: 55, label: "Cukup kuat" };
  if (score === 3) return { pct: 80, label: "Kuat" };
  return { pct: 100, label: "Sangat kuat" };
}

const AppleLogo: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
  </svg>
);

const GoogleLogo: React.FC = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24Z" />
    <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.98 0 12s.45 3.82 1.25 5.42l4.03-3.15Z" />
    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98Z" />
  </svg>
);

export const AuthSheetModal: React.FC<AuthSheetModalProps> = ({
  isOpen,
  asScreen = false,
  passwordRecovery = false,
  callbackError,
  onDismissCallbackError,
  onCancelRecovery,
  theme,
  onToggleTheme,
  onClose,
  onSuccess,
  onContinueAsGuest,
}) => {
  const chartGradientId = useId();
  const [viewMode, setViewMode] = useState<AuthViewMode>(
    asScreen ? "landing" : "login",
  );
  const [activeSlide, setActiveSlide] = useState<number>(0);
  const authScreenRef = useRef<HTMLElement>(null);
  const touchStartXRef = useRef<number | null>(null);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [otpDigits, setOtpDigits] = useState<string[]>(["", "", "", "", "", ""]);
  const [otpPurpose, setOtpPurpose] = useState<"signup" | "recovery">("signup");
  const [resendTimer, setResendTimer] = useState(60);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setError(null);
    setNotice(null);
    setViewMode(asScreen ? "landing" : "login");
    setActiveSlide(0);
    setOtpDigits(["", "", "", "", "", ""]);
    setOtpPurpose("signup");
  }, [isOpen, asScreen]);

  useEffect(() => {
    if (isOpen && asScreen) authScreenRef.current?.scrollTo(0, 0);
  }, [isOpen, asScreen, viewMode]);

  useEffect(() => {
    if (!isOpen || !asScreen || viewMode !== "landing") return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [isOpen, asScreen, viewMode]);

  useEffect(() => {
    if (viewMode !== "otp" || resendTimer <= 0) return;
    const interval = window.setInterval(() => {
      setResendTimer((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [viewMode, resendTimer]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !loading) {
        if (viewMode === "otp" || viewMode === "reset") {
          setViewMode("login");
        } else if (asScreen && viewMode !== "landing") {
          setViewMode("landing");
        } else if (!asScreen) {
          onClose();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, asScreen, viewMode, loading, onClose]);

  if (!isOpen) return null;

  const isRegister = viewMode === "register";
  const isReset = viewMode === "reset";
  const isOtp = viewMode === "otp";
  const currentSlide = SHOWCASE_SLIDES[activeSlide] || SHOWCASE_SLIDES[0];
  const pwdStrength = evaluatePasswordStrength(password);

  const switchMode = (nextMode: AuthViewMode) => {
    setViewMode(nextMode);
    setError(null);
    setNotice(null);
  };

  const enterOtpFlow = (message: string, purpose: "signup" | "recovery" = "signup") => {
    setOtpDigits(["", "", "", "", "", ""]);
    setOtpPurpose(purpose);
    setResendTimer(60);
    setNotice(message);
    setError(null);
    setViewMode("otp");
    window.setTimeout(() => otpRefs.current[0]?.focus(), 180);
  };

  const handleApple = async () => {
    setError(null);
    setNotice(null);
    setLoading(true);
    try {
      const res = await signInWithAppleNative();
      if (res) onSuccess();
    } catch (err: unknown) {
      setError(authErrorMessage(err, "Gagal masuk dengan Apple. Coba lagi."));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError(null);
    setNotice(null);
    setLoading(true);
    try {
      const res = await signInWithGoogleNative();
      if (res) onSuccess();
    } catch (err: unknown) {
      setError(authErrorMessage(err, "Gagal masuk dengan Google. Coba lagi."));
    } finally {
      setLoading(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes("@")) {
      setError("Masukkan alamat email yang valid.");
      return;
    }

    setLoading(true);
    try {
      if (isReset) {
        await sendPasswordReset(cleanEmail);
        enterOtpFlow(
          "Kode OTP pemulihan 6 digit telah dikirim ke email Anda. Masukkan kode di bawah untuk membuat kata sandi baru.",
          "recovery",
        );
      } else if (isRegister) {
        if (!fullName.trim()) {
          setError("Nama lengkap wajib diisi.");
          setLoading(false);
          return;
        }
        if (password.length < 8) {
          setError("Kata sandi minimal 8 karakter.");
          setLoading(false);
          return;
        }
        const res = await signUpWithEmailPassword(cleanEmail, password, fullName);
        if (res.session) {
          onSuccess();
        } else if (res.user?.identities?.length === 0) {
          enterOtpFlow(
            "Email ini mungkin sudah terdaftar atau menunggu verifikasi. Jika baru mendaftar, masukkan kode OTP 6 digit dari email Anda; jika sudah punya akun, silakan Masuk atau gunakan Lupa Kata Sandi.",
            "signup",
          );
        } else {
          enterOtpFlow(
            "Kode OTP 6 digit telah dikirim ke email Anda. Masukkan kode di bawah untuk mengaktifkan akun.",
            "signup",
          );
        }
      } else {
        if (!password) {
          setError("Masukkan kata sandi Anda.");
          setLoading(false);
          return;
        }
        await signInWithEmailPassword(cleanEmail, password);
        onSuccess();
      }
    } catch (err: unknown) {
      if ((err as { code?: string })?.code === "email_not_confirmed") {
        enterOtpFlow(
          "Email belum dikonfirmasi. Masukkan kode dari kotak masuk Anda atau kirim ulang kode.",
        );
      } else {
        setError(authErrorMessage(err));
      }
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (index: number, raw: string) => {
    const cleaned = raw.replace(/\D/g, "");
    if (!cleaned) {
      setOtpDigits((prev) => {
        const next = [...prev];
        next[index] = "";
        return next;
      });
      return;
    }
    if (cleaned.length > 1) {
      const chars = cleaned.slice(0, 6).split("");
      const next = ["", "", "", "", "", ""];
      chars.forEach((ch, idx) => {
        next[idx] = ch;
      });
      setOtpDigits(next);
      otpRefs.current[Math.min(5, chars.length - 1)]?.focus();
      return;
    }

    setOtpDigits((prev) => {
      const next = [...prev];
      next[index] = cleaned;
      return next;
    });
    if (index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = otpDigits.join("");
    if (!/^\d{6}$/.test(token)) {
      setError("Masukkan 6 digit kode OTP dari email Anda.");
      return;
    }
    setError(null);
    setNotice(null);
    setLoading(true);
    try {
      if (otpPurpose === "recovery") {
        await verifyPasswordRecoveryOtp(email, token);
        setPassword("");
        setConfirmPassword("");
      } else {
        const res = await verifyEmailSignupOtp(email, token);
        if (res.session) {
          onSuccess();
        } else {
          setError("Kode OTP tidak valid atau sudah kedaluwarsa.");
        }
      }
    } catch (err: unknown) {
      setError(authErrorMessage(err, "Verifikasi kode OTP gagal. Periksa kembali 6 digit kode Anda."));
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendTimer > 0 || loading) return;
    setError(null);
    setNotice(null);
    setLoading(true);
    try {
      if (otpPurpose === "recovery") {
        await resendPasswordRecoveryOtp(email);
        setResendTimer(60);
        setNotice("Kode OTP pemulihan 6 digit baru telah dikirim ke kotak masuk Anda.");
      } else {
        await resendEmailSignupOtp(email);
        setResendTimer(60);
        setNotice("Kode OTP verifikasi 6 digit baru telah dikirim ke kotak masuk Anda.");
      }
    } catch (err: unknown) {
      setError(authErrorMessage(err, "Gagal mengirim ulang kode OTP."));
    } finally {
      setLoading(false);
    }
  };

  if (passwordRecovery || callbackError) {
    return (
      <section className="screen screen-full auth-welcome" style={{ display: "grid", placeItems: "center", padding: 24 }}>
        <div className="auth-aura" aria-hidden="true" />
        <form
          className="trouv-glass"
          style={{ width: "100%", maxWidth: 440, padding: 24, borderRadius: 24, display: "grid", gap: 14, position: "relative", zIndex: 1 }}
          onSubmit={async (event) => {
            event.preventDefault();
            if (loading || !passwordRecovery) return;
            if (password.length < 8) {
              setError("Kata sandi baru minimal 8 karakter.");
              return;
            }
            if (password !== confirmPassword) {
              setError("Konfirmasi kata sandi harus sama.");
              return;
            }
            setLoading(true);
            setError(null);
            try {
              const { error: updateErr, data } = await supabase.auth.updateUser({ password });
              if (updateErr || !data.user) throw updateErr ?? new Error();
              onSuccess(data.user);
            } catch (err) {
              setError(authErrorMessage(err, "Gagal menyimpan kata sandi baru. Coba lagi."));
            } finally {
              setLoading(false);
            }
          }}
        >
          <div>
            <h1 style={{ fontSize: 24, margin: "0 0 6px" }}>
              {passwordRecovery ? "Buat Kata Sandi Baru" : "Verifikasi Autentikasi"}
            </h1>
            {passwordRecovery && (
              <p className="mut" style={{ fontSize: 13, margin: 0, lineHeight: 1.5 }}>
                Kode OTP 6 digit berhasil diverifikasi. Masukkan kata sandi baru Anda (minimal 8 karakter).
              </p>
            )}
          </div>

          {(error || callbackError) && (
            <div role="alert" className="c-crimson" style={{ borderRadius: 16, padding: "10px 13px", fontSize: 12.5 }}>
              {error || callbackError}
            </div>
          )}

          {passwordRecovery && (
            <>
              <div>
                <label htmlFor="recovery-password" className="not-input-label">Kata Sandi Baru</label>
                <div className="input-icon-wrap has-eye">
                  <Lock className="input-icon-left" aria-hidden="true" />
                  <input
                    id="recovery-password"
                    className="field-input"
                    style={{ minHeight: 45 }}
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Minimal 8 karakter"
                    minLength={8}
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                  />
                  <button
                    type="button"
                    className="input-eye-btn"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Sembunyikan kata sandi" : "Lihat kata sandi"}
                  >
                    {showPassword ? <EyeOff className="i" style={{ width: 15, height: 15 }} /> : <Eye className="i" style={{ width: 15, height: 15 }} />}
                  </button>
                </div>
                {password.length > 0 && (
                  <div className="pwd-meter">
                    <div className="pwd-meter-bar">
                      <i style={{ width: `${pwdStrength.pct}%` }} />
                    </div>
                    <span className="mut" style={{ fontSize: 11, fontWeight: 600 }}>
                      {pwdStrength.label}
                    </span>
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="recovery-confirm-password" className="not-input-label">Konfirmasi Kata Sandi</label>
                <div className="input-icon-wrap">
                  <Lock className="input-icon-left" aria-hidden="true" />
                  <input
                    id="recovery-confirm-password"
                    className="field-input"
                    style={{ minHeight: 45 }}
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Ulangi kata sandi baru"
                    minLength={8}
                    required
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                  />
                </div>
              </div>

              <button type="submit" className="trouv-chrome-cta" style={{ minHeight: 48 }} disabled={loading}>
                <span>{loading ? "Menyimpan..." : "Simpan Kata Sandi Baru"}</span>
                {!loading && <ArrowRight className="i" style={{ width: 17, height: 17 }} />}
              </button>
              <button
                type="button"
                className="cta-soft"
                disabled={loading}
                onClick={() => void onCancelRecovery?.()}
              >
                Batalkan Pemulihan
              </button>
            </>
          )}

          {!passwordRecovery && (
            <button type="button" className="trouv-chrome-cta" onClick={onDismissCallbackError}>
              Kembali
            </button>
          )}
        </form>
      </section>
    );
  }

  const renderAuthFieldsCard = (inBottomSheet: boolean) => (
    <>
      {(isRegister || viewMode === "login") && (
        <div className="trouv-segmented" role="tablist" aria-label="Pilih mode akun">
          <button
            type="button"
            role="tab"
            aria-selected={isRegister}
            className={`trouv-seg-btn ${isRegister ? "active" : ""}`}
            onClick={() => switchMode("register")}
          >
            Daftar Baru
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!isRegister}
            className={`trouv-seg-btn ${!isRegister ? "active" : ""}`}
            onClick={() => switchMode("login")}
          >
            Masuk
          </button>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="c-crimson"
          style={{ borderRadius: 16, padding: "10px 13px", fontSize: 12.5, marginBottom: 10 }}
        >
          {error}
        </div>
      )}

      {notice && (
        <div
          className="trouv-glass"
          style={{ borderRadius: 16, padding: "10px 13px", fontSize: 12.5, marginBottom: 10 }}
        >
          {notice}
        </div>
      )}

      {isOtp ? (
        <form onSubmit={handleVerifyOtpSubmit}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <KeyRound className="i" style={{ width: 16, height: 16 }} />
            <span style={{ fontSize: 13.5, fontWeight: 600 }}>
              {otpPurpose === "recovery" ? "Kode OTP Pemulihan 6 Digit" : "Kode Verifikasi 6 Digit"}
            </span>
          </div>
          <p className="mut" style={{ fontSize: 12.5, margin: 0, lineHeight: 1.45 }}>
            Dikirim ke <strong style={{ color: "var(--ink)" }}>{email}</strong>
          </p>

          <div className="trouv-otp-grid">
            {otpDigits.map((digit, idx) => (
              <input
                key={idx}
                ref={(el) => {
                  otpRefs.current[idx] = el;
                }}
                type="text"
                inputMode="numeric"
                autoComplete={idx === 0 ? "one-time-code" : "off"}
                maxLength={6}
                aria-label={`Digit OTP ke-${idx + 1}`}
                className="trouv-otp-box"
                value={digit}
                onChange={(e) => handleOtpChange(idx, e.target.value)}
                onPaste={(e) => {
                  const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
                  if (pasted) {
                    e.preventDefault();
                    handleOtpChange(0, pasted);
                  }
                }}
                onKeyDown={(e) => handleOtpKeyDown(idx, e)}
              />
            ))}
          </div>

          <button type="submit" className="trouv-chrome-cta" disabled={loading}>
            <span>
              {loading
                ? "Memverifikasi..."
                : otpPurpose === "recovery"
                  ? "Verifikasi Kode OTP"
                  : "Verifikasi & Masuk"}
            </span>
            {!loading && <ArrowRight className="i" style={{ width: 17, height: 17 }} />}
          </button>

          <div className="between" style={{ alignItems: "center", marginTop: 12, fontSize: 12.5 }}>
            <button
              type="button"
              className="mut"
              disabled={resendTimer > 0 || loading}
              onClick={handleResendOtp}
              style={{
                background: "none",
                border: 0,
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontWeight: 600,
              }}
            >
              <RotateCw className="i" style={{ width: 13, height: 13 }} />
              <span>{resendTimer > 0 ? `Kirim ulang (${resendTimer}d)` : "Kirim ulang kode"}</span>
            </button>

            <button
              type="button"
              className="mut"
              onClick={() => switchMode("login")}
              style={{ background: "none", border: 0, fontWeight: 600 }}
            >
              Kembali ke Masuk
            </button>
          </div>
        </form>
      ) : (
        <>
          {!isReset && (
            <>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <button
                  type="button"
                  className="not-oauth-btn apple"
                  disabled={loading}
                  onClick={handleApple}
                >
                  <AppleLogo />
                  <span>Lanjutkan dengan Apple</span>
                </button>
                <button
                  type="button"
                  className="not-oauth-btn google"
                  disabled={loading}
                  onClick={handleGoogle}
                >
                  <GoogleLogo />
                  <span>{isRegister ? "Daftar dengan Google" : "Lanjutkan dengan Google"}</span>
                </button>
              </div>

              <div className="auth-divider">
                <span aria-hidden="true" />
                <span>atau dengan email</span>
                <span aria-hidden="true" />
              </div>
            </>
          )}

          <form onSubmit={handleEmailSubmit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {isRegister && (
              <div>
                <label htmlFor="auth-name" className="not-input-label">
                  Nama Lengkap
                </label>
                <div className="input-icon-wrap">
                  <User className="input-icon-left" aria-hidden="true" />
                  <input
                    id="auth-name"
                    type="text"
                    className="field-input"
                    style={{ minHeight: 45 }}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Nama panggilan atau lengkap"
                    autoComplete="name"
                  />
                </div>
              </div>
            )}

            <div>
              <label htmlFor="auth-email" className="not-input-label">
                Alamat Email
              </label>
              <div className="input-icon-wrap">
                <Mail className="input-icon-left" aria-hidden="true" />
                <input
                  id="auth-email"
                  type="email"
                  className="field-input"
                  style={{ minHeight: 45 }}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  autoComplete="email"
                />
              </div>
            </div>

            {!isReset && (
              <div>
                <div className="between" style={{ alignItems: "baseline" }}>
                  <label htmlFor="auth-password" className="not-input-label">
                    Kata Sandi
                  </label>
                  {viewMode === "login" && (
                    <button
                      type="button"
                      className="mut"
                      style={{
                        background: "none",
                        border: 0,
                        fontSize: 11.5,
                        fontWeight: 600,
                        padding: "0 0 5px",
                      }}
                      onClick={() => switchMode("reset")}
                    >
                      Lupa kata sandi?
                    </button>
                  )}
                </div>
                <div className="input-icon-wrap has-eye">
                  <Lock className="input-icon-left" aria-hidden="true" />
                  <input
                    id="auth-password"
                    type={showPassword ? "text" : "password"}
                    className="field-input"
                    style={{ minHeight: 45 }}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={isRegister ? "Minimal 8 karakter" : "Kata sandi Anda"}
                    autoComplete={isRegister ? "new-password" : "current-password"}
                  />
                  <button
                    type="button"
                    className="input-eye-btn"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Sembunyikan kata sandi" : "Lihat kata sandi"}
                  >
                    {showPassword ? (
                      <EyeOff className="i" style={{ width: 15, height: 15 }} />
                    ) : (
                      <Eye className="i" style={{ width: 15, height: 15 }} />
                    )}
                  </button>
                </div>

                {isRegister && password.length > 0 && (
                  <div className="pwd-meter">
                    <div className="pwd-meter-bar">
                      <i style={{ width: `${pwdStrength.pct}%` }} />
                    </div>
                    <span className="mut" style={{ fontSize: 11, fontWeight: 600 }}>
                      {pwdStrength.label}
                    </span>
                  </div>
                )}
              </div>
            )}

            <button
              type="submit"
              className="trouv-chrome-cta"
              disabled={loading}
              style={{ marginTop: 4, minHeight: 50 }}
            >
              <span>
                {loading
                  ? "Memproses..."
                  : isRegister
                    ? "Buat Akun & Kirim OTP"
                    : isReset
                      ? "Kirim Kode OTP 6 Digit"
                      : "Masuk ke Upword"}
              </span>
              {!loading && <ArrowRight className="i" style={{ width: 17, height: 17 }} />}
            </button>
          </form>

          {inBottomSheet && (
            <div className="not-switch-footer" style={{ marginTop: 12 }}>
              <button
                type="button"
                className="mut"
                style={{
                  background: "none",
                  border: 0,
                  fontSize: 12.5,
                  fontWeight: 600,
                  padding: "4px 0",
                }}
                onClick={() => switchMode(isReset ? "login" : isRegister ? "login" : "register")}
              >
                {isReset
                  ? "Kembali ke Masuk"
                  : isRegister
                    ? "Sudah memiliki akun? Masuk"
                    : "Belum memiliki akun? Daftar baru"}
              </button>
              <p className="auth-legal-note" style={{ marginTop: 4 }}>
                <a href={UPWORD_TERMS_URL} target="_blank" rel="noopener noreferrer">
                  Ketentuan Layanan
                </a>{" "}
                ·{" "}
                <a href={UPWORD_PRIVACY_URL} target="_blank" rel="noopener noreferrer">
                  Kebijakan Privasi
                </a>
              </p>
            </div>
          )}
        </>
      )}
    </>
  );

  if (asScreen) {
    return (
      <section
        ref={authScreenRef}
        className="screen screen-full auth-welcome"
        id="auth-screen"
        aria-label="Selamat datang di Upword"
      >
        <div className="auth-aura" aria-hidden="true" />

        <header className="auth-topbar">
          {viewMode === "landing" ? (
            <div className="auth-brand-row">
              <img src="/upword-logo.png" alt="Upword" className="upword-badge-img" />
              <div>
                <span className="font-editorial" style={{ fontSize: 24, lineHeight: 1, display: "block" }}>
                  Upword
                </span>
                <span
                  className="mut"
                  style={{
                    fontSize: 9.5,
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    display: "block",
                    marginTop: 1,
                  }}
                >
                  English Mastery Studio
                </span>
              </div>
            </div>
          ) : (
            <button
              type="button"
              className="glass auth-back-pill"
              onClick={() => switchMode(isOtp || isReset ? "login" : "landing")}
              aria-label="Kembali"
            >
              <ArrowLeft className="i" style={{ width: 17, height: 17 }} />
              <span className="font-editorial" style={{ fontSize: 20 }}>Upword</span>
            </button>
          )}

          {onToggleTheme && (
            <button
              type="button"
              className="glass round"
              onClick={onToggleTheme}
              aria-label={theme === "dark" ? "Ubah ke mode terang" : "Ubah ke mode gelap"}
              title={theme === "dark" ? "Mode Terang" : "Mode Gelap"}
            >
              <Contrast className="i" />
            </button>
          )}
        </header>

        {viewMode === "landing" ? (
          <>
            <div className="showcase-stage">
              <div
                className="not-showcase-wrap"
                onTouchStart={(e) => {
                  touchStartXRef.current = e.touches[0]?.clientX ?? null;
                }}
                onTouchEnd={(e) => {
                  if (touchStartXRef.current === null) return;
                  const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
                  const delta = endX - touchStartXRef.current;
                  touchStartXRef.current = null;
                  if (delta < -35) {
                    setActiveSlide((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
                  } else if (delta > 35) {
                    setActiveSlide((prev) => (prev - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length);
                  }
                }}
              >
                {currentSlide.id === "curriculum" && (
                  <div className="not-hero-card c-crimson">
                    <div className="between" style={{ alignItems: "center" }}>
                      <span className="not-glass-pill">
                        <Sparkles className="i" style={{ width: 13, height: 13 }} />
                        <span>Grammar · IELTS · TOEFL</span>
                      </span>
                      <span className="eq-bars" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                        <i />
                      </span>
                    </div>

                    <div style={{ marginTop: 14 }}>
                      <div className="font-editorial" style={{ fontSize: 28, lineHeight: 1.05, color: "#ffffff" }}>
                        45 Modul Wajib
                      </div>
                      <div style={{ fontSize: 12.5, color: "rgba(255, 255, 255, 0.78)", marginTop: 4 }}>
                        6 jalur spesialisasi &amp; ujian interaktif terarah
                      </div>
                    </div>

                    <div className="not-fly-stack">
                      <div className="not-fly-row accent">
                        <span className="row" style={{ gap: 8 }}>
                          <Clock className="i" style={{ width: 14, height: 14 }} />
                          <span style={{ fontSize: 12.5, fontWeight: 600 }}>Roadmap Cerdas 30/60 Hari</span>
                        </span>
                        <span style={{ fontSize: 11, fontWeight: 700 }}>A1 - C1</span>
                      </div>
                      <div className="not-fly-row">
                        <span className="row" style={{ gap: 8 }}>
                          <Layers className="i" style={{ width: 14, height: 14 }} />
                          <span style={{ fontSize: 12, fontWeight: 600 }}>Grammar Doctor &amp; IELTS Reading</span>
                        </span>
                        <span style={{ fontSize: 11, fontWeight: 700 }}>45 Modul Wajib</span>
                      </div>
                    </div>
                  </div>
                )}

                {currentSlide.id === "trajectory" && (
                  <div className="not-hero-card c-dune">
                    <div className="between" style={{ alignItems: "center" }}>
                      <span className="not-glass-pill">
                        <TrendingUp className="i" style={{ width: 13, height: 13 }} />
                        <span>Progres Band &amp; CEFR</span>
                      </span>
                      <span className="not-glass-pill" style={{ fontWeight: 700 }}>Target Band 7.5</span>
                    </div>

                    <div style={{ height: 96, width: "100%", margin: "14px 0 6px" }}>
                      <svg viewBox="0 0 320 92" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true">
                        <defs>
                          <linearGradient id={`${chartGradientId}-grad`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#F7FFB8" stopOpacity="0.38" />
                            <stop offset="100%" stopColor="#F7FFB8" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M 0 74 Q 45 52, 90 56 T 175 34 T 250 18 T 320 26 L 320 92 L 0 92 Z"
                          fill={`url(#${chartGradientId}-grad)`}
                        />
                        <path
                          d="M 0 74 Q 45 52, 90 56 T 175 34 T 250 18 T 320 26"
                          fill="none"
                          stroke="#F7FFB8"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                        />
                        <circle cx="250" cy="18" r="9" fill="#F7FFB8" fillOpacity="0.28" />
                        <circle cx="250" cy="18" r="4.5" fill="#ffffff" />
                      </svg>
                    </div>

                    <div
                      className="between"
                      style={{
                        fontSize: 10.5,
                        fontWeight: 700,
                        paddingTop: 10,
                        borderTop: "1px solid rgba(255, 255, 255, 0.14)",
                        color: "rgba(247, 255, 184, 0.85)",
                        letterSpacing: "0.06em",
                      }}
                    >
                      <span>GRAMMAR</span>
                      <span>VOCAB</span>
                      <span>SYNTAX</span>
                      <span>IELTS</span>
                      <span>TOEFL</span>
                    </div>
                  </div>
                )}

                {currentSlide.id === "ecosystem" && (
                  <div className="not-hero-card c-mauve">
                    <div className="between" style={{ alignItems: "center" }}>
                      <span className="not-glass-pill">
                        <ShieldCheck className="i" style={{ width: 13, height: 13 }} />
                        <span>7 Studio Bahasa</span>
                      </span>
                      <span className="not-glass-pill">iOS Native</span>
                    </div>

                    <div style={{ marginTop: 12 }}>
                      <div className="font-editorial" style={{ fontSize: 28, lineHeight: 1.05, color: "#ffffff" }}>
                        Oxford SRS &amp; Linter
                      </div>
                      <div style={{ fontSize: 12.5, color: "rgba(238, 214, 251, 0.80)", marginTop: 4 }}>
                        Sinkronisasi aman via Apple, Google &amp; Email
                      </div>
                    </div>

                    <div className="not-bento-row">
                      <div className="not-bento-tile">
                        <BookOpen className="i" style={{ width: 16, height: 16 }} />
                        <b style={{ fontSize: 12.5, fontWeight: 700 }}>Oxford</b>
                        <span style={{ fontSize: 10, opacity: 0.78 }}>3000 SRS</span>
                      </div>
                      <div className="not-bento-tile">
                        <PenTool className="i" style={{ width: 16, height: 16 }} />
                        <b style={{ fontSize: 12.5, fontWeight: 700 }}>Writing</b>
                        <span style={{ fontSize: 10, opacity: 0.78 }}>Linter</span>
                      </div>
                      <div className="not-bento-tile">
                        <CheckCircle2 className="i" style={{ width: 16, height: 16 }} />
                        <b style={{ fontSize: 12.5, fontWeight: 700 }}>Fonetik</b>
                        <span style={{ fontSize: 10, opacity: 0.78 }}>44 IPA</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="showcase-dots" role="tablist" aria-label="Sorotan fitur Upword">
                  {SHOWCASE_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={activeSlide === idx}
                      aria-label={`Slide ${idx + 1}`}
                      className={`showcase-dot-btn ${activeSlide === idx ? "on" : ""}`}
                      onClick={() => setActiveSlide(idx)}
                    >
                      <span aria-hidden="true" />
                    </button>
                  ))}
                </div>

                <div className="auth-headline-block">
                  <h1 id="auth-sheet-title" style={{ fontSize: 28, lineHeight: 1.12 }}>
                    {currentSlide.titlePlain}{" "}
                    <span className="trouv-headline-em">{currentSlide.titleEmphasis}</span>
                  </h1>
                  <p>{currentSlide.subtitle}</p>
                </div>
              </div>
            </div>

            <footer className="auth-welcome-footer">
              <button
                type="button"
                className="trouv-chrome-cta"
                onClick={() => switchMode("register")}
              >
                <span>Daftar &amp; Mulai Belajar</span>
                <ArrowRight className="i" style={{ width: 17, height: 17 }} />
              </button>

              <button
                type="button"
                className="trouv-glass not-cta-secondary"
                onClick={() => switchMode("login")}
              >
                Saya Sudah Memiliki Akun
              </button>

              <button
                type="button"
                className="mut"
                style={{
                  background: "none",
                  border: 0,
                  padding: "6px 12px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 13,
                  fontWeight: 600,
                }}
                onClick={onContinueAsGuest}
              >
                <Compass className="i" style={{ width: 15, height: 15 }} />
                <span>Lanjutkan Mode Tamu</span>
              </button>

              <p className="auth-legal-note">
                Dengan melanjutkan, Anda menyetujui{" "}
                <a href={UPWORD_TERMS_URL} target="_blank" rel="noopener noreferrer">
                  Ketentuan Layanan
                </a>{" "}
                dan{" "}
                <a href={UPWORD_PRIVACY_URL} target="_blank" rel="noopener noreferrer">
                  Kebijakan Privasi
                </a>
                .
              </p>
            </footer>
          </>
        ) : (
          <div className="not-auth-main" aria-labelledby="auth-sheet-title">
            <div className="not-auth-header">
              <h1 id="auth-sheet-title" style={{ fontSize: 27 }}>
                {isOtp ? (
                  otpPurpose === "recovery" ? (
                    <>
                      Pemulihan <span className="trouv-headline-em">Sandi.</span>
                    </>
                  ) : (
                    <>
                      Verifikasi <span className="trouv-headline-em">Email.</span>
                    </>
                  )
                ) : isReset ? (
                  <>
                    Pemulihan <span className="trouv-headline-em">Sandi.</span>
                  </>
                ) : isRegister ? (
                  <>
                    Buat Akun <span className="trouv-headline-em">Upword.</span>
                  </>
                ) : (
                  <>
                    Selamat Datang <span className="trouv-headline-em">Kembali.</span>
                  </>
                )}
              </h1>
              <p>
                {isOtp
                  ? otpPurpose === "recovery"
                    ? "Masukkan kode OTP 6 digit pemulihan yang dikirim ke email Anda."
                    : "Masukkan kode OTP 6 digit verifikasi yang dikirim ke email Anda."
                  : isRegister
                    ? "Daftar cepat dengan Apple, Google, atau Email untuk menyimpan progres."
                    : isReset
                      ? "Masukkan alamat email Anda untuk menerima kode OTP 6 digit pemulihan."
                      : "Masuk untuk menyinkronkan kurikulum, Vocabulary SRS, dan Mistake Review."}
              </p>
            </div>

            <div className="trouv-glass not-auth-panel">{renderAuthFieldsCard(false)}</div>

            {!isOtp && (
              <div className="not-switch-footer">
                <button
                  type="button"
                  className="mut"
                  style={{
                    background: "none",
                    border: 0,
                    padding: "4px 8px",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 12.5,
                    fontWeight: 600,
                  }}
                  disabled={loading}
                  onClick={onContinueAsGuest}
                >
                  <Compass className="i" style={{ width: 14, height: 14 }} />
                  <span>Lanjutkan Mode Tamu</span>
                </button>
              </div>
            )}
          </div>
        )}
      </section>
    );
  }

  return (
    <SheetPortal>
      <div
        className="shade"
        onClick={() => !loading && onClose()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-sheet-title"
      >
        <div className="sheet" onClick={(e) => e.stopPropagation()}>
          <div className="sheet-handle" aria-hidden="true" />
          <div className="between" style={{ alignItems: "center", marginBottom: 14 }}>
            <div className="row" style={{ gap: 10 }}>
              <img
                src="/upword-logo.png"
                alt="Upword"
                className="upword-badge-img"
                style={{ width: 34, height: 34 }}
              />
              <div>
                <span className="mut" style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.04em" }}>
                  Upword · Akun Terpadu
                </span>
                <h2
                  id="auth-sheet-title"
                  className="font-editorial"
                  style={{ fontSize: 26, fontWeight: 400, lineHeight: 1.05, margin: 0 }}
                >
                  {isOtp
                    ? otpPurpose === "recovery"
                      ? "Kode OTP Pemulihan"
                      : "Verifikasi Email"
                    : isReset
                      ? "Pemulihan Sandi"
                      : isRegister
                        ? "Buat Akun Upword"
                        : "Masuk ke Upword"}
                </h2>
              </div>
            </div>
            <button
              type="button"
              className="sf round"
              onClick={onClose}
              disabled={loading}
              aria-label="Tutup jendela masuk"
            >
              <X className="i" />
            </button>
          </div>

          {renderAuthFieldsCard(true)}
        </div>
      </div>
    </SheetPortal>
  );
};
