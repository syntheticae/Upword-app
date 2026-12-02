import React, { Suspense, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  Camera,
  Check,
  Copy,
  Edit3,
  ExternalLink,
  HelpCircle,
  LogOut,
  QrCode,
  RotateCw,
  Shield,
  Sparkles,
  Target,
  Trash2,
  X,
} from "lucide-react";
import { openAppleSubscriptionManagement } from "../lib/revenueCatService";
import { isAppleRelayEmail } from "../lib/authFeedback";
import {
  UPWORD_APPLE_EULA_URL,
  UPWORD_PRIVACY_URL,
  UPWORD_SUPPORT_URL,
  UPWORD_TERMS_URL,
} from "../lib/supabase";
import { formatTierBadge, isProActive } from "../lib/tierAccess";
import { ConfirmSheetModal } from "../components/ConfirmSheetModal";
import { SheetPortal } from "../components/SheetPortal";
import { useToastStore } from "../stores/useToastStore";
import type { ExamPlan, ProfileRecord, QuizFontSize, ThemeMode } from "../types";

const WebDashboardLinkModal = React.lazy(() =>
  import("../components/WebDashboardLinkModal").then((m) => ({
    default: m.WebDashboardLinkModal,
  })),
);

interface ProfileScreenProps {
  profile: ProfileRecord;
  isGuest: boolean;
  theme: ThemeMode;
  quizFontSize: QuizFontSize;
  examPlan: ExamPlan;
  onBack: () => void;
  onSetTheme: (theme: ThemeMode) => void;
  onSetQuizFontSize: (size: QuizFontSize) => void;
  onOpenTargetModal: () => void;
  onOpenAuth: () => void;
  onOpenPaywall: () => void;
  onSaveProfileDetails: (updates: {
    name: string;
    englishGoal: string;
    cefrLevel: string;
    targetBand: string;
    preferredDialect: "en-US" | "en-GB";
  }) => Promise<void>;
  onUploadAvatar: (file: File) => Promise<void>;
  onRestorePurchases: () => Promise<boolean>;
  onLogout: () => Promise<void>;
  onDeleteAccount: () => Promise<void>;
}

const GOALS = [
  "IELTS Academic",
  "TOEFL iBT",
  "Academic Writing",
  "General Fluency C1",
  "Speaking & Phonetics",
  "Vocabulary Mastery",
];

const CEFR_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  profile,
  isGuest,
  theme,
  quizFontSize,
  examPlan,
  onBack,
  onSetTheme,
  onSetQuizFontSize,
  onOpenTargetModal,
  onOpenAuth,
  onOpenPaywall,
  onSaveProfileDetails,
  onUploadAvatar,
  onRestorePurchases,
  onLogout,
  onDeleteAccount,
}) => {
  const [copiedId, setCopiedId] = useState(false);
  const [editing, setEditing] = useState(false);
  const [savingEdit, setSavingEdit] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [restoring, setRestoring] = useState(false);
  const [legalOpen, setLegalOpen] = useState<"privacy" | "terms" | null>(null);
  const [webLinkOpen, setWebLinkOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [actionBusy, setActionBusy] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [nameInput, setNameInput] = useState(profile.name || "");
  const [goalInput, setGoalInput] = useState(profile.englishGoal || "IELTS Academic");
  const [cefrInput, setCefrInput] = useState(profile.cefrLevel || "B1");
  const [bandInput, setBandInput] = useState(profile.targetBand || "Band 7.5");

  const isPro = useMemo(
    () => isProActive(profile.tier, profile.is_premium, profile.premium_expiry_date),
    [profile.tier, profile.is_premium, profile.premium_expiry_date],
  );

  const tierLabel = useMemo(
    () =>
      formatTierBadge(
        profile.tier,
        profile.is_premium,
        profile.premium_expiry_date,
        isGuest,
      ),
    [profile.tier, profile.is_premium, profile.premium_expiry_date, isGuest],
  );

  const initials = useMemo(() => {
    const raw = (isGuest ? "Tamu" : profile.name || profile.email || "U").trim();
    const parts = raw.split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0] || ""}${parts[1][0] || ""}`.toUpperCase();
  }, [isGuest, profile.name, profile.email]);

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingEdit(true);
    setFeedback(null);
    try {
      await onSaveProfileDetails({
        name: nameInput.trim() || profile.name || "Pembelajar Upword",
        englishGoal: goalInput,
        cefrLevel: cefrInput,
        targetBand: bandInput.trim() || "Band 7.5",
        preferredDialect: profile.preferredDialect || "en-US",
      });
      setEditing(false);
      setFeedback("Profil Upword berhasil diperbarui.");
    } catch {
      setFeedback("Gagal menyimpan perubahan profil. Coba lagi.");
    } finally {
      setSavingEdit(false);
    }
  };

  const handleAvatarPick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingAvatar(true);
    setFeedback(null);
    try {
      await onUploadAvatar(file);
      setFeedback("Foto profil diperbarui.");
    } catch {
      setFeedback("Gagal mengunggah foto profil.");
    } finally {
      setUploadingAvatar(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(profile.id);
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <section className="screen screen-full" id="profile" aria-label="Profil Upword">
      {/* Header */}
      <div className="between page-actions" style={{ marginBottom: 14 }}>
        <button
          type="button"
          className="sf round"
          onClick={onBack}
          aria-label="Kembali ke beranda"
        >
          <ArrowLeft className="i" />
        </button>
        <h1 className="page-title" style={{ fontSize: 26 }}>
          Profil
        </h1>
        <button
          type="button"
          className="sf round"
          onClick={() => {
            setNameInput(profile.name || "");
            setGoalInput(profile.englishGoal || "IELTS Academic");
            setCefrInput(profile.cefrLevel || "B1");
            setBandInput(profile.targetBand || "Band 7.5");
            setEditing((prev) => !prev);
          }}
          aria-label="Ubah profil dan preferensi"
        >
          <Edit3 className="i" />
        </button>
      </div>

      {feedback && (
        <div
          className="sf"
          role="status"
          style={{ padding: "10px 14px", marginBottom: 12, fontSize: 13 }}
        >
          {feedback}
        </div>
      )}

      {/* Hero Profile Card (.c-mauve) */}
      <div className="sol c-mauve" style={{ padding: 20, marginBottom: 14 }}>
        <div className="row" style={{ gap: 14, alignItems: "center" }}>
          {!isGuest ? (
            <>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleAvatarPick}
                style={{ display: "none" }}
              />
              <button
                type="button"
                disabled={uploadingAvatar}
                onClick={() => fileInputRef.current?.click()}
                aria-label="Ubah foto profil"
                style={{
                  position: "relative",
                  width: 58,
                  height: 58,
                  borderRadius: "50%",
                  border: "1px solid rgba(255,255,255,0.28)",
                  background: "rgba(255,255,255,0.16)",
                  padding: 0,
                  color: "#ffffff",
                  flex: "none",
                  cursor: "pointer",
                }}
              >
                <span
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "50%",
                    overflow: "hidden",
                    display: "grid",
                    placeItems: "center",
                    fontSize: 19,
                    fontWeight: 600,
                  }}
                >
                  {profile.avatar_url ? (
                    <img
                      src={profile.avatar_url}
                      alt={profile.name || "Avatar"}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  ) : (
                    initials
                  )}
                </span>
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    right: -2,
                    bottom: -2,
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    background: "#ffffff",
                    color: "#0b0b0d",
                    display: "grid",
                    placeItems: "center",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.28)",
                  }}
                >
                  <Camera style={{ width: 11, height: 11 }} />
                </span>
              </button>
            </>
          ) : (
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.16)",
                border: "1px solid rgba(255,255,255,0.24)",
                display: "grid",
                placeItems: "center",
                fontSize: 19,
                fontWeight: 600,
                flex: "none",
              }}
            >
              {initials}
            </div>
          )}

          <div style={{ minWidth: 0, flex: 1 }}>
            <div
              style={{
                fontSize: 20,
                fontWeight: 600,
                letterSpacing: "-0.02em",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {isGuest ? "Mode Tamu" : profile.name || "Pembelajar Upword"}
            </div>
            <div
              style={{
                fontSize: 13,
                opacity: 0.85,
                marginTop: 2,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {isGuest ? "Data tersimpan lokal di perangkat" : isAppleRelayEmail(profile.email) ? "Email disembunyikan oleh Apple" : profile.email}
            </div>
            <div className="row" style={{ gap: 6, marginTop: 8, flexWrap: "wrap" }}>
              <span className="chip">{tierLabel}</span>
              <span className="chip">
                {profile.englishGoal} · {profile.cefrLevel} ({profile.targetBand})
              </span>
            </div>
          </div>
        </div>

        {!isGuest && (
          <button
            type="button"
            onClick={handleCopyId}
            style={{
              marginTop: 12,
              padding: "6px 10px",
              borderRadius: 10,
              border: "1px solid rgba(255,255,255,0.2)",
              background: "rgba(255,255,255,0.12)",
              color: "#ffffff",
              fontSize: 11.5,
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              cursor: "pointer",
            }}
          >
            {copiedId ? (
              <Check className="i" style={{ width: 12, height: 12 }} />
            ) : (
              <Copy className="i" style={{ width: 12, height: 12 }} />
            )}
            <span>ID: {profile.id.slice(0, 12)}...</span>
          </button>
        )}
      </div>

      {/* Inline Profile Editor (works for both Signed-in and Guest local profiles) */}
      {editing && (
        <form className="sf" onSubmit={handleSaveEdit} style={{ padding: 16, marginBottom: 14, display: "grid", gap: 12 }}>
          <strong style={{ fontSize: 15 }}>Perbarui Profil Belajar</strong>
          <label className="field-label">
            Nama Lengkap
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="glass-input"
              required
            />
          </label>
          <label className="field-label">
            Fokus Ujian / Kemahiran
            <select
              value={goalInput}
              onChange={(e) => setGoalInput(e.target.value)}
              className="glass-input"
            >
              {GOALS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </label>
          <div className="bento" style={{ gap: 10 }}>
            <label className="field-label">
              Level CEFR
              <select
                value={cefrInput}
                onChange={(e) => setCefrInput(e.target.value)}
                className="glass-input"
              >
                {CEFR_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </label>
            <label className="field-label">
              Target Skor
              <input
                type="text"
                value={bandInput}
                onChange={(e) => setBandInput(e.target.value)}
                placeholder="Band 7.5 / TOEFL 105"
                className="glass-input"
              />
            </label>
          </div>
          <div className="row" style={{ gap: 10 }}>
            <button type="submit" className="cta" disabled={savingEdit}>
              {savingEdit ? "Menyimpan..." : "Simpan Perubahan"}
            </button>
            <button type="button" className="cta-soft" onClick={() => setEditing(false)}>
              Batal
            </button>
          </div>
        </form>
      )}

      {/* Upword Pro Card */}
      <h2 className="sec">Keanggotaan Upword Pro</h2>
      <div className={`sol ${isPro ? "c-dune" : "c-crimson"}`} style={{ padding: 18, marginBottom: 14 }}>
        <div className="between" style={{ alignItems: "center", marginBottom: 8 }}>
          <span className="chip">{isPro ? "AKTIF · TANPA BATAS" : "STARTER"}</span>
          <Sparkles className="i" style={{ width: 17, height: 17 }} />
        </div>
        <strong style={{ display: "block", fontSize: 17, marginBottom: 4 }}>
          {isPro
            ? "Upword Pro Aktif"
            : "Buka Simulasi IELTS/TOEFL & Latihan Tanpa Batas"}
        </strong>
        <p style={{ margin: "0 0 14px", fontSize: 12.5, opacity: 0.9 }}>
          {isPro
            ? profile.premium_expiry_date
              ? `Aktif hingga ${new Date(profile.premium_expiry_date).toLocaleDateString("id-ID")}`
              : "Akses Pro seumur hidup aktif di akun Anda."
            : "Hapus batas harian 3 drill & 1 simulasi ujian. Tersedia Bulanan, Tahunan, atau Selamanya."}
        </p>
        <div style={{ display: "grid", gap: 8 }}>
          {!isPro ? (
            <button
              type="button"
              onClick={onOpenPaywall}
              style={{
                width: "100%",
                padding: "11px 14px",
                borderRadius: 12,
                border: 0,
                background: "#ffffff",
                color: "#0b0b0d",
                fontWeight: 700,
                fontSize: 13.5,
                cursor: "pointer",
              }}
            >
              Lihat Paket Upword Pro
            </button>
          ) : (
            <button
              type="button"
              onClick={() => openAppleSubscriptionManagement()}
              style={{
                width: "100%",
                padding: "11px 14px",
                borderRadius: 12,
                border: "1px solid rgba(255,255,255,0.25)",
                background: "rgba(255,255,255,0.16)",
                color: "#ffffff",
                fontWeight: 700,
                fontSize: 13.5,
                cursor: "pointer",
              }}
            >
              Kelola Langganan di App Store
            </button>
          )}
          <button
            type="button"
            disabled={restoring}
            onClick={async () => {
              setRestoring(true);
              const ok = await onRestorePurchases();
              setRestoring(false);
              setFeedback(
                ok
                  ? "Pembelian Upword Pro berhasil dipulihkan."
                  : "Tidak ada langganan aktif yang ditemukan di Apple ID ini.",
              );
            }}
            style={{
              width: "100%",
              padding: "10px 14px",
              borderRadius: 12,
              border: "1px solid rgba(255,255,255,0.2)",
              background: "transparent",
              color: "#ffffff",
              fontSize: 12.5,
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              cursor: "pointer",
            }}
          >
            <RotateCw className="i" style={{ width: 13, height: 13 }} />
            <span>{restoring ? "Memeriksa App Store..." : "Pulihkan Pembelian App Store"}</span>
          </button>
        </div>
      </div>

      {/* Web Continuity QR */}
      {!isGuest && (
        <>
          <h2 className="sec">Upword Web Workstation</h2>
          <div className="sf lgrp" style={{ marginBottom: 14 }}>
            <button
              type="button"
              className="lrow"
              onClick={() => setWebLinkOpen(true)}
              style={{ width: "100%", background: "none", border: 0, textAlign: "left", color: "inherit", cursor: "pointer" }}
            >
              <span
                className="home-card-icon"
                style={{
                  background: "var(--ctrl)",
                  color: "var(--ink)",
                  border: "1px solid var(--line)",
                }}
              >
                <QrCode className="i" />
              </span>
              <span style={{ flex: 1 }}>
                <strong style={{ display: "block", fontSize: 14 }}>
                  Tautkan Browser via QR Continuity
                </strong>
                <small className="mut" style={{ fontSize: 12 }}>
                  Masuk cepat ke Web Workstation desktop tanpa mengetik kata sandi
                </small>
              </span>
            </button>
          </div>
        </>
      )}

      {/* Study Target & Display Preferences */}
      <h2 className="sec">Tampilan &amp; Target Belajar</h2>
      <div className="sf lgrp" style={{ marginBottom: 14 }}>
        <button
          type="button"
          className="lrow"
          onClick={onOpenTargetModal}
          style={{ width: "100%", background: "none", border: 0, textAlign: "left", color: "inherit", cursor: "pointer" }}
        >
          <span
            className="home-card-icon"
            style={{
              background: "var(--ctrl)",
              color: "var(--ink)",
              border: "1px solid var(--line)",
            }}
          >
            <Target className="i" />
          </span>
          <span style={{ flex: 1 }}>
            <strong style={{ display: "block", fontSize: 14 }}>
              Target Ujian &amp; Pengingat Harian
            </strong>
            <small className="mut" style={{ fontSize: 12 }}>
              Target{" "}
              {(() => {
                const d = new Date(`${examPlan.examDate}T00:00:00`);
                return Number.isNaN(d.getTime())
                  ? examPlan.examDate
                  : d.toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    });
              })()}{" "}
              · {examPlan.dailyMinutesGoal} mnt/hari
            </small>
          </span>
        </button>

        <div className="lrow">
          <div style={{ flex: 1 }}>
            <strong style={{ display: "block", fontSize: 14 }}>Tema Tampilan</strong>
            <small className="mut" style={{ fontSize: 12 }}>
              Mode tema terang &amp; gelap
            </small>
          </div>
          <div className="row" style={{ gap: 6 }}>
            {(["light", "dark"] as ThemeMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                className={`chip-pill${theme === mode ? " on" : ""}`}
                style={{ minHeight: 42, padding: "0 14px" }}
                onClick={() => onSetTheme(mode)}
              >
                {mode === "light" ? "Terang" : "Gelap"}
              </button>
            ))}
          </div>
        </div>

        <div className="lrow" style={{ flexDirection: "column", alignItems: "stretch", gap: 8 }}>
          <div className="between" style={{ alignItems: "center" }}>
            <strong style={{ fontSize: 14 }}>Ukuran Teks Kuis</strong>
            <div className="row" style={{ gap: 6 }}>
              {(
                [
                  { id: "sm", label: "S" },
                  { id: "md", label: "M" },
                  { id: "lg", label: "L" },
                ] as { id: QuizFontSize; label: string }[]
              ).map((sz) => (
                <button
                  key={sz.id}
                  type="button"
                  className={`chip-pill${quizFontSize === sz.id ? " on" : ""}`}
                  style={{ minHeight: 42, minWidth: 42, padding: "0 12px" }}
                  onClick={() => onSetQuizFontSize(sz.id)}
                >
                  {sz.label}
                </button>
              ))}
            </div>
          </div>
          <p
            className="mut"
            style={{ margin: 0, fontSize: "var(--quiz-q-size)", lineHeight: 1.4 }}
          >
            Pratinjau teks wacana Upword agar nyaman dibaca saat simulasi Reading.
          </p>
        </div>
      </div>

      {/* Legal & Help */}
      <h2 className="sec">Bantuan &amp; Dokumen Resmi</h2>
      <div className="sf lgrp" style={{ marginBottom: 14 }}>
        <button
          type="button"
          className="lrow"
          onClick={() => setLegalOpen("privacy")}
          style={{ width: "100%", background: "none", border: 0, textAlign: "left", color: "inherit", cursor: "pointer" }}
        >
          <Shield className="i mut" />
          <span style={{ flex: 1, fontWeight: 600, fontSize: 14 }}>Kebijakan Privasi</span>
        </button>
        <button
          type="button"
          className="lrow"
          onClick={() => setLegalOpen("terms")}
          style={{ width: "100%", background: "none", border: 0, textAlign: "left", color: "inherit", cursor: "pointer" }}
        >
          <ExternalLink className="i mut" />
          <span style={{ flex: 1, fontWeight: 600, fontSize: 14 }}>Ketentuan Layanan &amp; EULA</span>
        </button>
        <a
          href={UPWORD_SUPPORT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="lrow"
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <HelpCircle className="i mut" />
          <span style={{ flex: 1, fontWeight: 600, fontSize: 14 }}>Pusat Bantuan Upword</span>
        </a>
      </div>

      {/* Account Actions */}
      <div style={{ display: "grid", gap: 10 }}>
        {isGuest ? (
          <button type="button" className="cta" onClick={onOpenAuth}>
            Masuk atau Daftar Akun Upword
          </button>
        ) : (
          <>
            <button type="button" className="cta-soft" onClick={() => setLogoutOpen(true)}>
              <span className="row" style={{ gap: 6, justifyContent: "center" }}>
                <LogOut className="i" style={{ width: 15, height: 15 }} />
                Keluar dari Akun
              </span>
            </button>
            <button
              type="button"
              className="cta-soft"
              style={{
                color: "var(--ink)",
                borderStyle: "dashed",
                borderColor: "var(--line-strong)",
              }}
              onClick={() => setDeleteOpen(true)}
            >
              <span className="row" style={{ gap: 6, justifyContent: "center" }}>
                <Trash2 className="i" style={{ width: 15, height: 15 }} />
                Hapus Akun Permanen
              </span>
            </button>
          </>
        )}
      </div>

      {/* Legal Bottom Sheet */}
      {legalOpen && (
        <SheetPortal>
          <div
            className="shade"
            onClick={() => setLegalOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-sheet-title"
          >
            <div className="sheet" onClick={(e) => e.stopPropagation()}>
              <div className="sheet-handle" aria-hidden="true" />
              <div className="between" style={{ alignItems: "center", marginBottom: 14 }}>
                <h2 id="legal-sheet-title" style={{ fontSize: 20, fontWeight: 600, margin: 0 }}>
                  {legalOpen === "privacy" ? "Kebijakan Privasi" : "Ketentuan Layanan"}
                </h2>
                <button
                  type="button"
                  className="sf round"
                  onClick={() => setLegalOpen(null)}
                  aria-label="Tutup"
                >
                  <X className="i" />
                </button>
              </div>
              {legalOpen === "privacy" ? (
                <div className="mut" style={{ fontSize: 13.5, lineHeight: 1.6, display: "grid", gap: 10 }}>
                  <p style={{ margin: 0 }}>
                    Upword hanya menyimpan data akun dasar (ID, email, nama tampilan), riwayat pengerjaan modul &amp; esai, serta status keanggotaan Pro untuk sinkronisasi lintas iPhone, iPad, dan Web Workstation.
                  </p>
                  <p style={{ margin: 0 }}>
                    Kami tidak melacak aktivitas Anda di aplikasi lain dan tidak menjual data ke pengiklan. Anda dapat menghapus akun serta seluruh riwayat secara permanen melalui menu Hapus Akun Permanen.
                  </p>
                  <a
                    href={UPWORD_PRIVACY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--ink)", fontWeight: 600, textDecoration: "underline" }}
                  >
                    Buka Kebijakan Privasi Lengkap
                  </a>
                </div>
              ) : (
                <div className="mut" style={{ fontSize: 13.5, lineHeight: 1.6, display: "grid", gap: 10 }}>
                  <p style={{ margin: 0 }}>
                    Kurikulum, bank soal IELTS/TOEFL, kosakata Oxford 3000 SRS, dan studio menulis di Upword disediakan sebagai materi persiapan mandiri.
                  </p>
                  <p style={{ margin: 0 }}>
                    Pembelian Upword Pro di iOS diproses melalui Apple App Store (StoreKit 2) dan dikelola melalui Pengaturan Langganan Apple ID Anda.
                  </p>
                  <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                    <a href={UPWORD_TERMS_URL} target="_blank" rel="noopener noreferrer" style={{ color: "var(--ink)", fontWeight: 600, textDecoration: "underline" }}>
                      Ketentuan Layanan
                    </a>
                    <a href={UPWORD_APPLE_EULA_URL} target="_blank" rel="noopener noreferrer" style={{ color: "var(--ink)", fontWeight: 600, textDecoration: "underline" }}>
                      Apple Standard EULA
                    </a>
                    <a href={UPWORD_SUPPORT_URL} target="_blank" rel="noopener noreferrer" style={{ color: "var(--ink)", fontWeight: 600, textDecoration: "underline" }}>
                      Pusat Dukungan
                    </a>
                  </div>
                </div>
              )}
              <button type="button" className="cta" style={{ marginTop: 14 }} onClick={() => setLegalOpen(null)}>
                Tutup
              </button>
            </div>
          </div>
        </SheetPortal>
      )}

      <ConfirmSheetModal
        isOpen={logoutOpen}
        title="Keluar dari Akun?"
        message="Data belajar Anda yang sudah tersinkronisasi aman di cloud dan dapat dibuka kembali kapan saja."
        confirmLabel="Keluar"
        loading={actionBusy}
        onCancel={() => setLogoutOpen(false)}
        onConfirm={async () => {
          setActionBusy(true);
          try {
            await onLogout();
            setLogoutOpen(false);
          } finally {
            setActionBusy(false);
          }
        }}
      />

      <ConfirmSheetModal
        isOpen={deleteOpen}
        title="Hapus Akun Permanen"
        message="Seluruh profil, riwayat skor, Mistake Review, dan esai Anda akan dihapus permanen. Ketik 'hapus' untuk konfirmasi."
        confirmLabel="Hapus Permanen"
        isDestructive
        requireKeyword="hapus"
        loading={actionBusy}
        onCancel={() => setDeleteOpen(false)}
        onConfirm={async () => {
          setActionBusy(true);
          try {
            await onDeleteAccount();
            setDeleteOpen(false);
          } catch (err) {
            setDeleteOpen(false);
            const msg =
              err instanceof Error && err.message
                ? `Gagal menghapus akun: ${err.message}`
                : "Gagal menghapus akun. Periksa koneksi internet Anda lalu coba lagi.";
            setFeedback(msg);
            useToastStore.getState().addToast({ type: "error", message: msg });
          } finally {
            setActionBusy(false);
          }
        }}
      />

      {webLinkOpen && !isGuest && (
        <Suspense fallback={null}>
          <WebDashboardLinkModal
            open={webLinkOpen}
            senderName={profile.name || "Pembelajar Upword"}
            tier={tierLabel}
            englishGoal={profile.englishGoal}
            onClose={() => setWebLinkOpen(false)}
          />
        </Suspense>
      )}
    </section>
  );
};
