import React, { Suspense, useMemo, useState } from "react";
import { ArrowRight, Award, Calculator, Lock } from "lucide-react";
import { ConfirmSheetModal } from "../components/ConfirmSheetModal";
import { StudioTopBar } from "../components/ui/StudioTopBar";
import { canStartMeteredSession, type DailyQuotaStatus } from "../lib/tierAccess";
import {
  ASSESSMENT_BATTERIES,
  computeBatteryScoreMap,
  type AssessmentBatteryMeta,
} from "../data/structured-exercises-meta";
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
type ExamFilter = "all" | "structured" | "diagnostic" | "ielts" | "toefl" | "blueprint";

interface ExamHubScreenProps {
  quotaStatus: DailyQuotaStatus;
  attempts: AttemptRecord[];
  subMode: ExamSubMode;
  onChangeSubMode: (mode: ExamSubMode) => void;
  onBackFromSubMode: () => void;
  onStartAssessmentBattery: (battery: AssessmentBatteryMeta) => void;
  onOpenRoadmap: () => void;
  onOpenLesson: (trackSlug: string, lessonSlug: string) => void;
  onRecordAttempt: (attempt: Omit<AttemptRecord, "id" | "created_at">) => void;
  onCalibrateCefr?: (cefrLevel: string) => void;
  onOpenPaywall: (reason?: string) => void;
  onOpenAuth: () => void;
}

export const ExamHubScreen: React.FC<ExamHubScreenProps> = ({
  quotaStatus,
  attempts,
  subMode,
  onChangeSubMode,
  onBackFromSubMode,
  onStartAssessmentBattery,
  onOpenRoadmap,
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
  const batteryScores = useMemo(() => computeBatteryScoreMap(attempts), [attempts]);

  const handleStartMock = (examType: "ielts" | "toefl") => {
    if (!assessmentGate.allowed) {
      if (quotaStatus.isGuest) onOpenAuth();
      else onOpenPaywall(assessmentGate.reason);
      return;
    }
    onChangeSubMode(examType === "toefl" ? "mock-toefl" : "mock-ielts");
  };

  const handleLaunchBattery = (battery: AssessmentBatteryMeta) => {
    if (!assessmentGate.allowed) {
      if (quotaStatus.isGuest) onOpenAuth();
      else onOpenPaywall(assessmentGate.reason);
      return;
    }
    onStartAssessmentBattery(battery);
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

    const isMockExam = subMode === "mock-ielts" || subMode === "mock-toefl";

    return (
      <section className="screen screen-full" aria-label={subTitle}>
        {!isMockExam && (
          <StudioTopBar
            onBack={onBackFromSubMode}
            backLabel="Kembali ke Pusat Ujian"
            title={subTitle}
          />
        )}

        <Suspense
          fallback={
            <div className="sf" style={{ padding: 24, textAlign: "center" }}>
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
              onOpenRoadmap={onOpenRoadmap}
            />
          )}
          {subMode === "blueprint" && (
            <ExamView onStartMock={handleStartMock} onOpenLesson={onOpenLesson} />
          )}
          {isMockExam && (
            <MockExamView
              examType={subMode === "mock-toefl" ? "toefl" : "ielts"}
              onBack={onBackFromSubMode}
              onRequestExit={() => setConfirmExitOpen(true)}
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
          message="Jawaban pada sesi simulasi yang belum dikumpulkan akan hilang. Yakin ingin kembali?"
          confirmLabel="Keluar Simulasi"
          cancelLabel="Lanjut Ujian"
          isDestructive
          onCancel={() => setConfirmExitOpen(false)}
          onConfirm={() => {
            setConfirmExitOpen(false);
            onBackFromSubMode();
          }}
        />
      </section>
    );
  }

  const featuredExams = [
    {
      id: "diagnostic" as const,
      tone: "sol c-mauve",
      badge: "Gratis · 4 Menit",
      title: "Tes Diagnostik CEFR",
      desc: "15 soal adaptif untuk memetakan level A1 hingga C1 secara instan.",
      meta: "Penempatan Level · Tanpa Batas",
      locked: false,
      onClick: () => onChangeSubMode("diagnostic"),
    },
    {
      id: "ielts" as const,
      tone: "sol c-crimson",
      badge: "Band 0-9.0",
      title: "IELTS Academic Mock",
      desc: "Simulasi Reading akademis berwaktu nyata lengkap konversi Band resmi.",
      meta: "3 Paket CBT · Cambridge/IDP",
      locked: !assessmentGate.allowed,
      onClick: () => handleStartMock("ielts"),
    },
    {
      id: "toefl" as const,
      tone: "sol c-dune",
      badge: "Format 2026",
      title: "TOEFL iBT CBT",
      desc: "Simulasi adaptif skala Band 1.0-6.0 dan skor transisi 0-120.",
      meta: "3 Paket CBT · ETS 2026",
      locked: !assessmentGate.allowed,
      onClick: () => handleStartMock("toefl"),
    },
  ];

  const visibleFeatured =
    filter === "all"
      ? featuredExams
      : filter === "structured" || filter === "blueprint"
        ? []
        : featuredExams.filter((item) => item.id === filter);

  const showCalculator = filter === "all" || filter === "blueprint";

  const visibleBatteries = useMemo(() => {
    if (filter === "all" || filter === "structured") return ASSESSMENT_BATTERIES;
    if (filter === "toefl") return ASSESSMENT_BATTERIES.filter((b) => b.category === "toefl");
    if (filter === "ielts") return ASSESSMENT_BATTERIES.filter((b) => b.category === "ielts");
    return [];
  }, [filter]);

  return (
    <section className="screen" aria-label="Pusat Ujian IELTS dan TOEFL">
      <div style={{ marginBottom: 4 }}>
        <p className="mut" style={{ margin: "0 0 2px", fontSize: 12.5 }}>
          Diagnostik CEFR, Evaluasi &amp; Simulasi CBT
        </p>
        <h1 className="page-title">Ujian</h1>
      </div>

      {/* Category Filter Chips */}
      <div className="chips-scroll" role="tablist" aria-label="Kategori simulasi ujian">
        {[
          { id: "all" as ExamFilter, label: "Semua" },
          { id: "diagnostic" as ExamFilter, label: "Diagnostik" },
          { id: "structured" as ExamFilter, label: `Evaluasi (${ASSESSMENT_BATTERIES.length})` },
          { id: "ielts" as ExamFilter, label: "IELTS" },
          { id: "toefl" as ExamFilter, label: "TOEFL" },
          { id: "blueprint" as ExamFilter, label: "Kalkulator" },
        ].map((chip) => (
          <button
            key={chip.id}
            type="button"
            role="tab"
            aria-selected={filter === chip.id}
            className={`chip-pill${filter === chip.id ? " on" : ""}`}
            style={{ minHeight: 38, padding: "0 14px", fontSize: 12 }}
            onClick={() => setFilter(chip.id)}
          >
            {chip.label}
          </button>
        ))}
      </div>

      {/* Monochrome Assessment Quota Banner */}
      {!quotaStatus.isPro && (
        <div
          className="sf"
          role="region"
          aria-label="Kuota simulasi harian"
          style={{
            padding: "12px 14px",
            borderRadius: 20,
            marginBottom: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          <div style={{ minWidth: 0, flex: 1 }}>
            <strong style={{ display: "block", fontSize: 13, color: "var(--ink)" }}>
              {quotaStatus.isGuest
                ? "Masuk gratis untuk 1 simulasi CBT / hari"
                : `Sisa ${quotaStatus.assessmentRemaining ?? 0}/${quotaStatus.assessmentLimit ?? 1} simulasi hari ini`}
            </strong>
            <span className="mut" style={{ display: "block", fontSize: 11.5, marginTop: 1 }}>
              Diagnostik CEFR &amp; Kalkulator Band selalu gratis.
            </span>
          </div>
          <button
            type="button"
            className="chip-pill on"
            style={{ minHeight: 36, padding: "0 14px", fontSize: 12, flex: "none" }}
            onClick={() => (quotaStatus.isGuest ? onOpenAuth() : onOpenPaywall())}
          >
            {quotaStatus.isGuest ? "Masuk" : "Paket"}
          </button>
        </div>
      )}

      {/* Clean Spaced Featured Exams (Zero Overlapping .stk Cards) */}
      {visibleFeatured.length > 0 && (
        <div style={{ display: "grid", gap: 10, marginTop: 4 }}>
          {visibleFeatured.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`${item.tone} home-action`}
              onClick={item.onClick}
              style={{
                width: "100%",
                padding: 18,
                textAlign: "left",
                display: "grid",
                gap: 8,
              }}
            >
              <div className="between" style={{ alignItems: "center", gap: 8 }}>
                <span className="chip">{item.badge}</span>
                {item.locked ? (
                  <Lock className="i" style={{ width: 15, height: 15, opacity: 0.88 }} />
                ) : (
                  <ArrowRight className="i" style={{ width: 16, height: 16, opacity: 0.9 }} />
                )}
              </div>

              <div>
                <strong
                  style={{
                    display: "block",
                    fontSize: 18,
                    lineHeight: 1.24,
                    color: "#ffffff",
                  }}
                >
                  {item.title}
                </strong>
                <p
                  style={{
                    margin: "4px 0 0",
                    fontSize: 12.5,
                    lineHeight: 1.45,
                    color: "rgba(255, 255, 255, 0.84)",
                  }}
                >
                  {item.desc}
                </p>
              </div>

              <span style={{ fontSize: 11.5, fontWeight: 600, color: "rgba(255, 255, 255, 0.78)" }}>
                {item.meta}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Monochrome Band Calculator Entry */}
      {showCalculator && (
        <button
          type="button"
          className="sf home-action"
          onClick={() => onChangeSubMode("blueprint")}
          style={{
            width: "100%",
            marginTop: 10,
            padding: "14px 16px",
            borderRadius: 22,
            textAlign: "left",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0, flex: 1 }}>
            <span
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: "var(--ctrl)",
                border: "1px solid var(--line)",
                display: "grid",
                placeItems: "center",
                flex: "none",
                color: "var(--ink)",
              }}
            >
              <Calculator style={{ width: 18, height: 18 }} />
            </span>
            <div style={{ minWidth: 0 }}>
              <strong style={{ display: "block", fontSize: 14.5, color: "var(--ink)" }}>
                Kalkulator Band &amp; Blueprint
              </strong>
              <small className="mut" style={{ display: "block", fontSize: 12, marginTop: 1 }}>
                Simulasi skor 4-skill IELTS &amp; TOEFL 2026 · Gratis
              </small>
            </div>
          </div>
          <ArrowRight className="i mut" style={{ width: 16, height: 16, flex: "none" }} />
        </button>
      )}

      {/* Sequential 6 Passing-Grade Assessments (Monochrome Numbered List) */}
      {visibleBatteries.length > 0 && (
        <div style={{ marginTop: 20 }}>
          <div className="between" style={{ alignItems: "baseline", marginBottom: 10, paddingInline: 2 }}>
            <h2 style={{ margin: 0, fontSize: 14.5, fontWeight: 700, color: "var(--ink)" }}>
              Evaluasi Bertahap Ber-PG
            </h2>
            <span className="mut" style={{ fontSize: 11.5, fontWeight: 600 }}>
              {visibleBatteries.length} tahap
            </span>
          </div>

          <div className="sf list" style={{ borderRadius: 24 }}>
            {visibleBatteries.map((battery, idx) => {
              const stat = batteryScores[battery.id];
              const passed = stat ? stat.bestScore >= battery.passingScore : false;
              const locked = !assessmentGate.allowed;

              return (
                <button
                  key={battery.id}
                  type="button"
                  className="it"
                  style={{ padding: "13px 2px" }}
                  onClick={() => handleLaunchBattery(battery)}
                >
                  <span
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 12,
                      display: "grid",
                      placeItems: "center",
                      flex: "none",
                      fontSize: 11.5,
                      fontWeight: 700,
                      background: passed
                        ? "color-mix(in srgb, var(--ok) 16%, transparent)"
                        : "var(--ctrl)",
                      color: passed ? "var(--ok)" : "var(--ink)",
                      border: "1px solid var(--line)",
                    }}
                  >
                    {passed ? (
                      <Award style={{ width: 16, height: 16 }} />
                    ) : (
                      String(idx + 1).padStart(2, "0")
                    )}
                  </span>

                  <span style={{ flex: 1, minWidth: 0 }}>
                    <b
                      style={{
                        display: "block",
                        fontSize: 14,
                        lineHeight: 1.3,
                        color: "var(--ink)",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {battery.title}
                    </b>
                    <small className="mut" style={{ display: "block", marginTop: 2 }}>
                      PG {battery.passingScore}% · {battery.questionCount} soal ·{" "}
                      {battery.timeLimitMinutes} mnt
                      {stat ? ` · ${passed ? `Lulus ${stat.bestScore}%` : `Skor ${stat.lastScore}%`}` : ""}
                    </small>
                  </span>

                  {locked ? (
                    <Lock className="i mut" style={{ width: 15, height: 15, flex: "none" }} />
                  ) : (
                    <ArrowRight className="i mut" style={{ width: 15, height: 15, flex: "none" }} />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};
