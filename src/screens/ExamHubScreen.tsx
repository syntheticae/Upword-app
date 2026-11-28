import React, { Suspense, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";
import { ConfirmSheetModal } from "../components/ConfirmSheetModal";
import { canStartMeteredSession, type DailyQuotaStatus } from "../lib/tierAccess";
import type { AttemptRecord } from "../types";

const DiagnosticView = React.lazy(() =>
  import("../components/studios/DiagnosticView").then((m) => ({ default: m.DiagnosticView })),
);
const ExamView = React.lazy(() =>
  import("../components/studios/ExamView").then((m) => ({ default: m.ExamView })),
);
const MockExamView = React.lazy(() =>
  import("../components/studios/MockExamView").then((m) => ({ default: m.MockExamView })),
);

export type ExamSubMode = "hub" | "diagnostic" | "mock-ielts" | "mock-toefl" | "blueprint";
type ExamFilter = "all" | "diagnostic" | "ielts" | "toefl" | "blueprint";

interface ExamHubScreenProps {
  quotaStatus: DailyQuotaStatus;
  subMode: ExamSubMode;
  onChangeSubMode: (mode: ExamSubMode) => void;
  onOpenLesson: (trackSlug: string, lessonSlug: string) => void;
  onRecordAttempt: (attempt: Omit<AttemptRecord, "id" | "created_at">) => void;
  onCalibrateCefr?: (cefrLevel: string) => void;
  onOpenPaywall: (reason?: string) => void;
  onOpenAuth: () => void;
}

export const ExamHubScreen: React.FC<ExamHubScreenProps> = ({
  quotaStatus,
  subMode,
  onChangeSubMode,
  onOpenLesson,
  onRecordAttempt,
  onCalibrateCefr,
  onOpenPaywall,
  onOpenAuth,
}) => {
  const [filter, setFilter] = useState<ExamFilter>("all");
  const [confirmExitOpen, setConfirmExitOpen] = useState(false);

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
    const subTitle =
      subMode === "diagnostic"
        ? "Diagnostik CEFR"
        : subMode === "mock-ielts"
          ? "IELTS Mock CBT"
          : subMode === "mock-toefl"
            ? "TOEFL iBT CBT"
            : "Blueprint & Kalkulator";

    const isImmersiveExam =
      subMode === "mock-ielts" || subMode === "mock-toefl" || subMode === "diagnostic";

    return (
      <section
        className={isImmersiveExam ? "screen screen-full" : "screen"}
        aria-label="Simulasi dan Diagnostik"
      >
        <div className="qtop" style={{ marginBottom: 14 }}>
          <button
            type="button"
            className="glass round"
            onClick={() => {
              if (subMode === "mock-ielts" || subMode === "mock-toefl") {
                setConfirmExitOpen(true);
              } else {
                onChangeSubMode("hub");
              }
            }}
            aria-label="Kembali ke Pusat Ujian"
          >
            <ArrowLeft className="i" />
          </button>
          <span className="glass pill">
            <b className="dot" />
            <span>{subTitle}</span>
          </span>
          <span style={{ width: 44 }} />
        </div>

        <Suspense
          fallback={
            <div className="sf sol" style={{ padding: 24, textAlign: "center" }}>
              <span className="mut" style={{ fontSize: 13 }}>
                Memuat {subTitle}...
              </span>
            </div>
          }
        >
          {subMode === "diagnostic" && (
            <DiagnosticView
              onRecordAttempt={onRecordAttempt}
              onCalibrateCefr={onCalibrateCefr}
            />
          )}
          {subMode === "blueprint" && (
            <ExamView
              onStartMock={handleStartMock}
              onOpenLesson={onOpenLesson}
            />
          )}
          {(subMode === "mock-ielts" || subMode === "mock-toefl") && (
            <MockExamView
              examType={subMode === "mock-toefl" ? "toefl" : "ielts"}
              hideInnerBack
              onBack={() => onChangeSubMode("hub")}
              onComplete={(res) => {
                const pct = res.totalCount
                  ? Math.round((res.correctCount / res.totalCount) * 100)
                  : 0;
                onRecordAttempt({
                  attempt_type: "assessment",
                  subject_category:
                    res.examType === "toefl" ? "TOEFL iBT Mock" : "IELTS Academic Mock",
                  score: pct,
                  total_questions: res.totalCount,
                  correct_answers: res.correctCount,
                  time_taken_seconds: res.timeTakenSeconds,
                  band_or_cefr: `${res.bandOrScore} (${res.cefr})`,
                });
              }}
            />
          )}
        </Suspense>

        <ConfirmSheetModal
          isOpen={confirmExitOpen}
          title="Keluar dari Simulasi?"
          message="Jawaban pada sesi simulasi yang belum dikumpulkan akan hilang. Yakin ingin kembali ke Pusat Ujian?"
          confirmLabel="Keluar Simulasi"
          cancelLabel="Lanjut Ujian"
          isDestructive
          onCancel={() => setConfirmExitOpen(false)}
          onConfirm={() => {
            setConfirmExitOpen(false);
            onChangeSubMode("hub");
          }}
        />
      </section>
    );
  }

  const deckItems = [
    {
      id: "diagnostic" as const,
      tone: "c-mauve",
      statusText: "Gratis",
      title: "Tes Diagnostik CEFR (A1 hingga C1)",
      desc: "Evaluasi cepat tata bahasa, kohesi akademis, dan pemetaan level awal untuk menyusun kurikulum adaptifmu.",
      tags: ["Penempatan Level", "Tanpa Batas", "A1 - C1"],
      locked: false,
      onClick: () => onChangeSubMode("diagnostic"),
    },
    {
      id: "ielts" as const,
      tone: "c-crimson",
      statusText: "Band 0-9.0",
      title: "IELTS Academic Mock Exam",
      desc: "Simulasi Reading akademis berwaktu nyata lengkap dengan konversi resmi ke skala Band IELTS & CEFR.",
      tags: ["Simulasi CBT", "Cambridge/IDP", "Konversi Band"],
      locked: !assessmentGate.allowed,
      onClick: () => handleStartMock("ielts"),
    },
    {
      id: "toefl" as const,
      tone: "c-dune",
      statusText: "Skor 0-120",
      title: "TOEFL iBT Academic Simulator",
      desc: "Simulasi wacana ilmiah tingkat universitas Amerika dengan konversi langsung ke skala 120 ETS.",
      tags: ["Simulasi ETS", "Reading Akademis", "Skor 120"],
      locked: !assessmentGate.allowed,
      onClick: () => handleStartMock("toefl"),
    },
    {
      id: "blueprint" as const,
      tone: "c-graphite",
      statusText: "Kalkulator",
      title: "Kalkulator Band & Blueprint Ujian",
      desc: "Bandingkan anatomi IELTS Academic vs TOEFL iBT dan konversikan skor mentah menjadi estimasi Band resmi.",
      tags: ["Kalibrasi Skor", "Silabus Resmi", "Gratis"],
      locked: false,
      onClick: () => onChangeSubMode("blueprint"),
    },
  ];

  const visibleItems =
    filter === "all" ? deckItems : deckItems.filter((item) => item.id === filter);

  return (
    <section className="screen" aria-label="Pusat Ujian IELTS dan TOEFL">
      <div className="between page-actions">
        <h1 className="page-title">Ujian</h1>
      </div>

      {/* Category Filter Chips */}
      <div className="chips-scroll" role="tablist" aria-label="Kategori simulasi ujian">
        {[
          { id: "all" as ExamFilter, label: `Semua (${deckItems.length})` },
          { id: "diagnostic" as ExamFilter, label: "Diagnostik CEFR" },
          { id: "ielts" as ExamFilter, label: "IELTS Academic" },
          { id: "toefl" as ExamFilter, label: "TOEFL iBT" },
          { id: "blueprint" as ExamFilter, label: "Kalkulator Skor" },
        ].map((chip) => (
          <button
            key={chip.id}
            type="button"
            role="tab"
            aria-selected={filter === chip.id}
            className={`chip-pill${filter === chip.id ? " on" : ""}`}
            onClick={() => setFilter(chip.id)}
          >
            {chip.label}
          </button>
        ))}
      </div>

      {/* Assessment Quota Strip (.quota-strip) */}
      {!quotaStatus.isPro && (
        <div className="quota-strip" role="region" aria-label="Kuota simulasi harian">
          <div className="quota-strip__info">
            <span className="quota-strip__title">
              {quotaStatus.isGuest
                ? "Daftar Akun Gratis → 1 Simulasi CBT / Hari"
                : `Starter · Sisa ${quotaStatus.assessmentRemaining ?? 0}/${quotaStatus.assessmentLimit ?? 1} simulasi hari ini`}
            </span>
            <span className="quota-strip__sub">
              Tes Diagnostik CEFR &amp; Kalkulator Band selalu tersedia tanpa batas.
            </span>
          </div>
          <button
            type="button"
            className="quota-strip__btn"
            onClick={() => (quotaStatus.isGuest ? onOpenAuth() : onOpenPaywall())}
          >
            {quotaStatus.isGuest ? "Masuk Akun" : "Tabel Paket"}
          </button>
        </div>
      )}

      {/* Apple Wallet Stacked Card Deck (.sol.stk in block flow) */}
      <div style={{ marginTop: 6 }}>
        {visibleItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`sol stk ${item.tone}`}
            onClick={item.onClick}
          >
            <div className="between" style={{ alignItems: "flex-start" }}>
              <span className="tc" style={{ fontSize: 23 }}>
                {item.title}
              </span>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  fontVariantNumeric: "tabular-nums",
                  flex: "none",
                  marginLeft: 10,
                }}
              >
                {item.locked ? <Lock className="i" style={{ width: 15, height: 15 }} /> : item.statusText}
              </span>
            </div>

            <p
              className="mut stk-desc"
              style={{ fontSize: 13, margin: "8px 0 0", lineHeight: 1.42 }}
            >
              {item.desc}
            </p>

            <div
              className="row"
              style={{ gap: 8, marginTop: 16, flexWrap: "wrap", alignItems: "center" }}
            >
              {item.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
              <span className="go" aria-hidden="true">
                <ArrowRight className="i" />
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
