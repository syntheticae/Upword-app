import React, { useMemo } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Calculator,
  Compass,
  Lock,
  Timer,
} from "lucide-react";
import { DiagnosticView } from "../components/studios/DiagnosticView";
import { ExamView } from "../components/studios/ExamView";
import { MockExamView } from "../components/studios/MockExamView";
import { canStartMeteredSession, type DailyQuotaStatus } from "../lib/tierAccess";
import type { AttemptRecord } from "../types";

export type ExamSubMode = "hub" | "diagnostic" | "mock-ielts" | "mock-toefl" | "blueprint";

interface ExamHubScreenProps {
  quotaStatus: DailyQuotaStatus;
  subMode: ExamSubMode;
  onChangeSubMode: (mode: ExamSubMode) => void;
  onOpenLesson: (trackSlug: string, lessonSlug: string) => void;
  onRecordAttempt: (attempt: Omit<AttemptRecord, "id" | "created_at">) => void;
  onOpenPaywall: (reason?: string) => void;
  onOpenAuth: () => void;
}

export const ExamHubScreen: React.FC<ExamHubScreenProps> = ({
  quotaStatus,
  subMode,
  onChangeSubMode,
  onOpenLesson,
  onRecordAttempt,
  onOpenPaywall,
  onOpenAuth,
}) => {
  const assessmentGate = useMemo(
    () => canStartMeteredSession(quotaStatus, "assessment"),
    [quotaStatus],
  );

  const handleStartMock = (examType: "ielts" | "toefl") => {
    if (!assessmentGate.allowed) {
      if (quotaStatus.isGuest) {
        onOpenAuth();
      } else {
        onOpenPaywall(assessmentGate.reason);
      }
      return;
    }
    onChangeSubMode(examType === "toefl" ? "mock-toefl" : "mock-ielts");
  };

  if (subMode !== "hub") {
    return (
      <section className="screen" aria-label="Simulasi dan Diagnostik">
        <div
          className="sf"
          style={{
            padding: "10px 14px",
            marginBottom: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <button
            type="button"
            onClick={() => onChangeSubMode("hub")}
            className="row"
            style={{
              gap: 8,
              background: "none",
              border: 0,
              color: "var(--ink)",
              fontWeight: 600,
              fontSize: 13.5,
              cursor: "pointer",
            }}
          >
            <ArrowLeft className="i" style={{ width: 16, height: 16 }} />
            <span>Kembali ke Pusat Ujian</span>
          </button>
          <span className="mut" style={{ fontSize: 11.5, fontWeight: 600 }}>
            {subMode === "diagnostic"
              ? "Diagnostik CEFR"
              : subMode === "mock-ielts"
                ? "IELTS Mock CBT"
                : subMode === "mock-toefl"
                  ? "TOEFL iBT CBT"
                  : "Blueprint & Kalkulator"}
          </span>
        </div>

        {subMode === "diagnostic" && <DiagnosticView />}
        {subMode === "blueprint" && (
          <ExamView
            onStartMock={handleStartMock}
            onOpenLesson={onOpenLesson}
          />
        )}
        {(subMode === "mock-ielts" || subMode === "mock-toefl") && (
          <MockExamView
            examType={subMode === "mock-toefl" ? "toefl" : "ielts"}
            onBack={() => onChangeSubMode("hub")}
            onComplete={(res) => {
              const pct = res.totalCount
                ? Math.round((res.correctCount / res.totalCount) * 100)
                : 0;
              onRecordAttempt({
                attempt_type: "assessment",
                subject_category: res.examType === "toefl" ? "TOEFL iBT Mock" : "IELTS Academic Mock",
                score: pct,
                total_questions: res.totalCount,
                correct_answers: res.correctCount,
                time_taken_seconds: res.timeTakenSeconds,
                band_or_cefr: `${res.bandOrScore} (${res.cefr})`,
              });
            }}
          />
        )}
      </section>
    );
  }

  return (
    <section className="screen" aria-label="Pusat Ujian IELTS dan TOEFL">
      <div style={{ marginBottom: 14 }}>
        <p className="mut" style={{ margin: "0 0 2px", fontSize: 13 }}>
          Simulasi Standar Internasional
        </p>
        <h1 className="page-title">Ujian</h1>
      </div>

      {/* Assessment Quota Strip */}
      <div
        className="sf"
        style={{
          padding: "12px 15px",
          marginBottom: 14,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <div style={{ minWidth: 0 }}>
          <strong style={{ display: "block", fontSize: 13.5 }}>
            {quotaStatus.isPro
              ? "Upword Pro · Simulasi Ujian Tanpa Batas"
              : quotaStatus.isGuest
                ? "Mode Tamu · Masuk akun untuk 1x simulasi/hari"
                : `Starter · Sisa ${quotaStatus.assessmentRemaining ?? 0}/${quotaStatus.assessmentLimit ?? 1} simulasi hari ini`}
          </strong>
          <span className="mut" style={{ fontSize: 12 }}>
            Tes Diagnostik CEFR &amp; Kalkulator Band tersedia tanpa batas.
          </span>
        </div>
        {quotaStatus.isGuest ? (
          <button
            type="button"
            className="cta-soft"
            style={{ width: "auto", padding: "8px 14px", fontSize: 12.5, flex: "none" }}
            onClick={onOpenAuth}
          >
            Masuk Akun
          </button>
        ) : !quotaStatus.isPro ? (
          <button
            type="button"
            className="cta-soft"
            style={{ width: "auto", padding: "8px 14px", fontSize: 12.5, flex: "none" }}
            onClick={() => onOpenPaywall()}
          >
            Upgrade Pro
          </button>
        ) : null}
      </div>

      <div style={{ display: "grid", gap: 12 }}>
        {/* Diagnostik CEFR (.c-mauve) */}
        <button
          type="button"
          className="sol c-mauve stk"
          onClick={() => onChangeSubMode("diagnostic")}
          style={{ textAlign: "left", width: "100%", cursor: "pointer" }}
        >
          <div className="between" style={{ alignItems: "center", marginBottom: 12 }}>
            <span className="chip">100% GRATIS · PENEMPATAN LEVEL</span>
            <Compass className="i" style={{ width: 18, height: 18 }} />
          </div>
          <div style={{ fontSize: 21, fontWeight: 700, letterSpacing: "-0.025em", marginBottom: 6 }}>
            Tes Diagnostik CEFR (A1 hingga C1)
          </div>
          <p className="stk-desc" style={{ margin: "0 0 12px", fontSize: 13.5, opacity: 0.9 }}>
            Evaluasi cepat tata bahasa, kohesi akademis, &amp; rekomendasi jalur belajar pribadi Anda.
          </p>
          <div className="row" style={{ gap: 6, fontSize: 13, fontWeight: 700 }}>
            <span>Mulai Diagnostik</span>
            <ArrowRight className="i" style={{ width: 15, height: 15 }} />
          </div>
        </button>

        {/* Mock IELTS (.c-crimson) */}
        <button
          type="button"
          className="sol c-crimson stk"
          onClick={() => handleStartMock("ielts")}
          style={{ textAlign: "left", width: "100%", cursor: "pointer" }}
        >
          <div className="between" style={{ alignItems: "center", marginBottom: 12 }}>
            <span className="chip">
              {assessmentGate.allowed ? "SIMULASI CBT · BAND 0 - 9.0" : "TERKUNCI HARI INI"}
            </span>
            {assessmentGate.allowed ? (
              <Timer className="i" style={{ width: 18, height: 18 }} />
            ) : (
              <Lock className="i" style={{ width: 18, height: 18 }} />
            )}
          </div>
          <div style={{ fontSize: 21, fontWeight: 700, letterSpacing: "-0.025em", marginBottom: 6 }}>
            IELTS Academic Mock Exam
          </div>
          <p className="stk-desc" style={{ margin: "0 0 12px", fontSize: 13.5, opacity: 0.9 }}>
            Simulasi Reading akademis berwaktu nyata lengkap dengan konversi resmi ke skala Band IELTS &amp; CEFR.
          </p>
          <div className="row" style={{ gap: 6, fontSize: 13, fontWeight: 700 }}>
            <span>
              {assessmentGate.allowed
                ? "Mulai Simulasi IELTS"
                : quotaStatus.isGuest
                  ? "Masuk untuk Simulasi"
                  : "Buka Kuota dengan Pro"}
            </span>
            <ArrowRight className="i" style={{ width: 15, height: 15 }} />
          </div>
        </button>

        {/* Mock TOEFL (.c-dune) */}
        <button
          type="button"
          className="sol c-dune stk"
          onClick={() => handleStartMock("toefl")}
          style={{ textAlign: "left", width: "100%", cursor: "pointer" }}
        >
          <div className="between" style={{ alignItems: "center", marginBottom: 12 }}>
            <span className="chip">
              {assessmentGate.allowed ? "SIMULASI ETS · SKOR 0 - 120" : "TERKUNCI HARI INI"}
            </span>
            {assessmentGate.allowed ? (
              <Award className="i" style={{ width: 18, height: 18 }} />
            ) : (
              <Lock className="i" style={{ width: 18, height: 18 }} />
            )}
          </div>
          <div style={{ fontSize: 21, fontWeight: 700, letterSpacing: "-0.025em", marginBottom: 6 }}>
            TOEFL iBT Academic Simulator
          </div>
          <p className="stk-desc" style={{ margin: "0 0 12px", fontSize: 13.5, opacity: 0.9 }}>
            Simulasi wacana ilmiah tingkat universitas Amerika dengan konversi langsung skala 120 ETS.
          </p>
          <div className="row" style={{ gap: 6, fontSize: 13, fontWeight: 700 }}>
            <span>Mulai Simulasi TOEFL iBT</span>
            <ArrowRight className="i" style={{ width: 15, height: 15 }} />
          </div>
        </button>

        {/* Blueprint & Calculator (.c-graphite) */}
        <button
          type="button"
          className="sol c-graphite stk"
          onClick={() => onChangeSubMode("blueprint")}
          style={{ textAlign: "left", width: "100%", cursor: "pointer" }}
        >
          <div className="between" style={{ alignItems: "center", marginBottom: 12 }}>
            <span className="chip">KALBRASI SKOR &amp; SILABUS</span>
            <Calculator className="i" style={{ width: 18, height: 18 }} />
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: "-0.025em", marginBottom: 6 }}>
            Kalkulator Band Resmi &amp; Blueprint Ujian
          </div>
          <p className="stk-desc" style={{ margin: "0 0 12px", fontSize: 13.5, opacity: 0.9 }}>
            Bandingkan anatomi IELTS Academic vs TOEFL iBT dan konversikan jumlah benar menjadi estimasi skor.
          </p>
          <div className="row" style={{ gap: 6, fontSize: 13, fontWeight: 700 }}>
            <span>Buka Kalkulator</span>
            <ArrowRight className="i" style={{ width: 15, height: 15 }} />
          </div>
        </button>
      </div>
    </section>
  );
};
