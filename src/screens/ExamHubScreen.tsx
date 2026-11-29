import React, { Suspense, useMemo, useState } from "react";
import { ArrowRight, Award, Lock } from "lucide-react";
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
      if (quotaStatus.isGuest) {
        onOpenAuth();
      } else {
        onOpenPaywall(assessmentGate.reason);
      }
      return;
    }
    onChangeSubMode(examType === "toefl" ? "mock-toefl" : "mock-ielts");
  };

  const handleLaunchBattery = (battery: AssessmentBatteryMeta) => {
    if (!assessmentGate.allowed) {
      if (quotaStatus.isGuest) {
        onOpenAuth();
      } else {
        onOpenPaywall(assessmentGate.reason);
      }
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
              onOpenRoadmap={onOpenRoadmap}
            />
          )}
          {subMode === "blueprint" && (
            <ExamView
              onStartMock={handleStartMock}
              onOpenLesson={onOpenLesson}
            />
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

  const deckItems = [
    {
      id: "diagnostic" as const,
      tone: "c-mauve",
      statusText: "Gratis",
      title: "Tes Diagnostik CEFR (A1–C1)",
      desc: "15 soal adaptif 4 menit untuk memetakan level CEFR & estimasi skor IELTS/TOEFL secara presisi.",
      tags: ["Penempatan Level", "Tanpa Batas", "A1–C1"],
      locked: false,
      onClick: () => onChangeSubMode("diagnostic"),
    },
    {
      id: "ielts" as const,
      tone: "c-crimson",
      statusText: "Band 0–9.0",
      title: "IELTS Academic Mock Exam",
      desc: "Simulasi Reading akademis berwaktu nyata lengkap dengan konversi resmi ke skala Band IELTS.",
      tags: ["Simulasi CBT", "Cambridge/IDP", "Konversi Band"],
      locked: !assessmentGate.allowed,
      onClick: () => handleStartMock("ielts"),
    },
    {
      id: "toefl" as const,
      tone: "c-dune",
      statusText: "Band 1-6 (2026)",
      title: "TOEFL iBT Format 2026",
      desc: "Simulasi Reading & Listening adaptif (~90 mnt) skala baru Band 1.0-6.0 + skor transisi 0-120. Untuk syarat ITP (310-677), pilih TOEFL ITP (SWE) di atas.",
      tags: ["ETS 2026", "Band 1-6", "Terpisah dari ITP"],
      locked: !assessmentGate.allowed,
      onClick: () => handleStartMock("toefl"),
    },
    {
      id: "blueprint" as const,
      tone: "c-graphite",
      statusText: "Kalkulator",
      title: "Kalkulator Band & Blueprint",
      desc: "Simulasikan skor komposit 4-skill resmi (pembulatan 0.25/0.75) dan bandingkan silabus IELTS vs TOEFL.",
      tags: ["Kalibrasi 4-Skill", "Silabus Resmi", "Gratis"],
      locked: false,
      onClick: () => onChangeSubMode("blueprint"),
    },
  ];

  const visibleItems =
    filter === "all"
      ? deckItems
      : filter === "structured"
        ? []
        : deckItems.filter((item) => item.id === filter);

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
          Assessment Ber-PG, Simulasi Resmi &amp; CEFR
        </p>
        <h1 className="page-title">Ujian</h1>
      </div>

      {/* Category Filter Chips */}
      <div className="chips-scroll" role="tablist" aria-label="Kategori simulasi ujian">
        {[
          { id: "all" as ExamFilter, label: `Semua (${ASSESSMENT_BATTERIES.length + deckItems.length})` },
          { id: "structured" as ExamFilter, label: `Assessment PG (${ASSESSMENT_BATTERIES.length})` },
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
            style={{ minHeight: 38, padding: "0 14px", fontSize: 12 }}
            onClick={() => setFilter(chip.id)}
          >
            {chip.label}
          </button>
        ))}
      </div>

      {/* Assessment Quota Strip */}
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
            {quotaStatus.isGuest ? "Masuk" : "Paket"}
          </button>
        </div>
      )}

      {/* 6 Progressive Passing-Grade Assessment Batteries */}
      {visibleBatteries.length > 0 && (
        <div style={{ marginTop: 8 }}>
          <h2 className="sec" style={{ marginBottom: 10 }}>
            Assessment Bertahap Ber-Passing Grade
          </h2>
          {visibleBatteries.map((battery) => {
            const stat = batteryScores[battery.id];
            const passed = stat ? stat.bestScore >= battery.passingScore : false;
            const locked = !assessmentGate.allowed;
            return (
              <button
                key={battery.id}
                type="button"
                className={`sol stk ${battery.tone}`}
                onClick={() => handleLaunchBattery(battery)}
              >
                <div className="between" style={{ alignItems: "flex-start" }}>
                  <span className="tc" style={{ fontSize: 20 }}>
                    {battery.title}
                  </span>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      fontVariantNumeric: "tabular-nums",
                      flex: "none",
                      marginLeft: 10,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    {locked ? (
                      <Lock className="i" style={{ width: 15, height: 15 }} />
                    ) : stat ? (
                      <>
                        {passed && <Award className="i" style={{ width: 14, height: 14 }} />}
                        <span>
                          {passed ? `Lulus ${stat.bestScore}%` : `${stat.lastScore}%`}
                        </span>
                      </>
                    ) : (
                      <span>PG {battery.passingScore}%</span>
                    )}
                  </span>
                </div>

                <p
                  className="mut stk-desc"
                  style={{ fontSize: 12.5, margin: "7px 0 0", lineHeight: 1.42 }}
                >
                  {battery.subtitle}
                </p>

                <div
                  className="row"
                  style={{ gap: 7, marginTop: 14, flexWrap: "wrap", alignItems: "center" }}
                >
                  {battery.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                  <span className="go" aria-hidden="true">
                    <ArrowRight className="i" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Apple Wallet Stacked Card Deck */}
      {visibleItems.length > 0 && (
        <div style={{ marginTop: 6 }}>
          {visibleBatteries.length > 0 && (
            <h2 className="sec" style={{ marginBottom: 10 }}>
              Diagnostik CEFR, Reading CBT &amp; Kalkulator
            </h2>
          )}
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`sol stk ${item.tone}`}
              onClick={item.onClick}
            >
              <div className="between" style={{ alignItems: "flex-start" }}>
                <span className="tc" style={{ fontSize: 22 }}>
                  {item.title}
                </span>
                <span
                  style={{
                    fontSize: 12.5,
                    fontWeight: 650,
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
                style={{ fontSize: 12.5, margin: "7px 0 0", lineHeight: 1.42 }}
              >
                {item.desc}
              </p>

              <div
                className="row"
                style={{ gap: 7, marginTop: 14, flexWrap: "wrap", alignItems: "center" }}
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
      )}
    </section>
  );
};
