import React, { Suspense, useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  Layers,
  Lock,
  PenTool,
  Stethoscope,
} from "lucide-react";
import { ConfirmSheetModal } from "../components/ConfirmSheetModal";
import { StudioTopBar } from "../components/ui/StudioTopBar";
import { canStartMeteredSession, type DailyQuotaStatus } from "../lib/tierAccess";
import {
  REQUIRED_CURRICULUM_ID_SET,
  ROADMAP_PHASES,
  normalizeActiveCompletedTopics,
} from "../data/curriculumMeta";
import {
  ASSESSMENT_BATTERIES,
  computeBatteryScoreMap,
  type AssessmentBatteryMeta,
} from "../data/structured-exercises-meta";
import { progressRepository } from "../services/storage";
import type { RoadmapTargetId } from "../types/roadmap";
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

export type ExamSubMode =
  | "hub"
  | "diagnostic"
  | "mock-ielts"
  | "mock-toefl"
  | "mock-toefl-itp"
  | "blueprint";
type ExamFilter = "all" | "curriculum" | "toefl" | "ielts" | "other";

export interface DiagnosticGoalUpdate {
  englishGoal?: string;
  targetBand?: string;
  targetScore?: string;
  examDate?: string;
  dailyMinutesGoal?: number;
  weeklyHours?: number;
  weeklyGoal?: number;
  roadmapTarget?: RoadmapTargetId | string;
}

interface ExamHubScreenProps {
  quotaStatus: DailyQuotaStatus;
  attempts: AttemptRecord[];
  activeCompletedTopics?: string[];
  subMode: ExamSubMode;
  onChangeSubMode: (mode: ExamSubMode) => void;
  onBackFromSubMode: () => void;
  onStartAssessmentBattery: (battery: AssessmentBatteryMeta) => void;
  onOpenRoadmap: () => void;
  onOpenLesson: (trackSlug: string, lessonSlug: string) => void;
  onOpenVocabLevelTest?: () => void;
  onOpenLabTool?: (toolId: "doctor" | "writing-pad") => void;
  onRecordAttempt: (attempt: Omit<AttemptRecord, "id" | "created_at">) => void;
  onCalibrateCefr?: (cefrLevel: string) => void;
  onUpdateGoal?: (goal: DiagnosticGoalUpdate) => void;
  onTopicsBatchCompleted?: (arg?: string[] | number) => void;
  onOpenPaywall: (reason?: string) => void;
  onOpenAuth: () => void;
}

export const ExamHubScreen: React.FC<ExamHubScreenProps> = ({
  quotaStatus,
  attempts,
  activeCompletedTopics,
  subMode,
  onChangeSubMode,
  onBackFromSubMode,
  onStartAssessmentBattery,
  onOpenRoadmap,
  onOpenLesson,
  onOpenVocabLevelTest,
  onOpenLabTool,
  onRecordAttempt,
  onCalibrateCefr,
  onUpdateGoal,
  onTopicsBatchCompleted,
  onOpenPaywall,
  onOpenAuth,
}) => {
  const [filter, setFilter] = useState<ExamFilter>("all");
  const [confirmExitOpen, setConfirmExitOpen] = useState(false);
  const [completedTopicIds, setCompletedTopicIds] = useState<string[]>(
    () => normalizeActiveCompletedTopics(activeCompletedTopics),
  );

  useEffect(() => {
    if (activeCompletedTopics) {
      setCompletedTopicIds(normalizeActiveCompletedTopics(activeCompletedTopics));
    }
  }, [activeCompletedTopics]);

  useEffect(() => {
    progressRepository.getProgress().then((p) => {
      setCompletedTopicIds(normalizeActiveCompletedTopics(p.completedTopics));
    });
  }, [subMode]);

  const completedSet = useMemo(() => new Set(completedTopicIds), [completedTopicIds]);

  const assessmentGate = useMemo(
    () => canStartMeteredSession(quotaStatus, "assessment"),
    [quotaStatus],
  );
  const batteryScores = useMemo(() => computeBatteryScoreMap(attempts), [attempts]);
  const visibleBatteries = useMemo(() => {
    if (filter === "all") return ASSESSMENT_BATTERIES;
    if (filter === "curriculum") {
      return ASSESSMENT_BATTERIES.filter(
        (b) => b.category === "foundation" || b.category === "grammar",
      );
    }
    if (filter === "toefl") return ASSESSMENT_BATTERIES.filter((b) => b.category === "toefl");
    if (filter === "ielts") return ASSESSMENT_BATTERIES.filter((b) => b.category === "ielts");
    return [];
  }, [filter]);

  const getRoadmapAlignmentLabel = (batteryId: string): string | null => {
    const phases = ROADMAP_PHASES.filter((p) => p.alignedBatteryIds.includes(batteryId));
    if (phases.length === 0) return null;
    const allModuleIds = Array.from(
      new Set(phases.flatMap((p) => p.moduleIds).filter((id) => REQUIRED_CURRICULUM_ID_SET.has(id))),
    );
    const done = allModuleIds.filter((id) => completedSet.has(id)).length;
    const phaseLabel =
      phases.length === 1
        ? `Fase ${phases[0].phaseNumber}`
        : `Fase ${phases[0].phaseNumber}-${phases[phases.length - 1].phaseNumber}`;
    return `Selaras Roadmap ${phaseLabel} · ${done}/${allModuleIds.length} Modul Wajib`;
  };

  const handleStartMock = (examType: "ielts" | "toefl" | "toefl-itp") => {
    if (!assessmentGate.allowed) {
      if (quotaStatus.isGuest) onOpenAuth();
      else onOpenPaywall(assessmentGate.reason);
      return;
    }
    onChangeSubMode(
      examType === "toefl"
        ? "mock-toefl"
        : examType === "toefl-itp"
          ? "mock-toefl-itp"
          : "mock-ielts",
    );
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
            : subMode === "mock-toefl-itp"
              ? "TOEFL ITP CBT"
              : "Blueprint & Kalkulator";

    const isMockExam =
      subMode === "mock-ielts" || subMode === "mock-toefl" || subMode === "mock-toefl-itp";

    return (
      <section className="screen screen-full" aria-label={subTitle}>
        {!isMockExam && (
          <StudioTopBar
            onBack={onBackFromSubMode}
            backLabel="Kembali ke Assessment"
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
              onOpenLesson={onOpenLesson}
              onUpdateGoal={onUpdateGoal}
              onTopicsBatchCompleted={onTopicsBatchCompleted}
            />
          )}
          {subMode === "blueprint" && (
            <ExamView onStartMock={handleStartMock} onOpenLesson={onOpenLesson} />
          )}
          {isMockExam && (
            <MockExamView
              examType={
                subMode === "mock-toefl"
                  ? "toefl"
                  : subMode === "mock-toefl-itp"
                    ? "toefl-itp"
                    : "ielts"
              }
              onBack={onBackFromSubMode}
              onRequestExit={() => setConfirmExitOpen(true)}
              onComplete={(res) => {
                const pct = res.totalCount
                  ? Math.round((res.correctCount / res.totalCount) * 100)
                  : 0;
                onRecordAttempt({
                  attempt_type: "assessment",
                  subject_category:
                    res.examType === "toefl-itp"
                      ? "TOEFL ITP Mock"
                      : res.examType === "toefl"
                        ? "TOEFL iBT Mock"
                        : "IELTS Academic Mock",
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

  const featuredExams: Array<{
    id: "diagnostic" | "toefl" | "toefl-itp" | "ielts";
    tab: "other" | "toefl" | "ielts";
    tone: string;
    badge: string;
    title: string;
    desc: string;
    meta: string;
    locked: boolean;
    onClick: () => void;
    syllabusLabel?: string;
    onOpenSyllabus?: () => void;
  }> = [
    {
      id: "diagnostic",
      tab: "other",
      tone: "sol c-mauve",
      badge: "Gratis · 4-Skill",
      title: "Tes Diagnostik CEFR",
      desc: "Diagnostik adaptif 4-skill (Grammar, Vocab, Reading, Listening) untuk memetakan level A1 hingga C1.",
      meta: "Penempatan Level · Tanpa Batas",
      locked: false,
      onClick: () => onChangeSubMode("diagnostic"),
    },
    {
      id: "toefl",
      tab: "toefl",
      tone: "sol c-dune",
      badge: "Format Adaptif 2026",
      title: "TOEFL iBT CBT",
      desc: "Simulasi adaptif skala Band 1.0-6.0 dan skor transisi 0-120.",
      meta: "3 Paket CBT · Simulasi Independen · Format Adaptif 2026",
      locked: !assessmentGate.allowed,
      onClick: () => handleStartMock("toefl"),
      syllabusLabel: "Pelajari Materi & Silabus TOEFL iBT",
      onOpenSyllabus: () => onOpenLesson("toefl-prep", "toefl-ibt-structure-and-scoring"),
    },
    {
      id: "toefl-itp",
      tab: "toefl",
      tone: "sol c-graphite",
      badge: "Skala 310-677",
      title: "TOEFL ITP Level 1 CBT",
      desc: "Simulasi 100% MCQ Section 2 SWE & Section 3 Reading standar LPDP, CPNS & wisuda PTN.",
      meta: "2 Paket CBT · Format ITP Level 1",
      locked: !assessmentGate.allowed,
      onClick: () => handleStartMock("toefl-itp"),
      syllabusLabel: "Pelajari Materi & Silabus TOEFL ITP",
      onOpenSyllabus: () =>
        onOpenLesson("toefl-itp-prep", "toefl-itp-blueprint-and-scoring-strategy"),
    },
    {
      id: "ielts",
      tab: "ielts",
      tone: "sol c-crimson",
      badge: "Band 0-9.0",
      title: "IELTS Academic Mock",
      desc: "Simulasi Reading akademis berwaktu nyata lengkap konversi Band resmi.",
      meta: "3 Paket CBT · Simulasi Independen · Format Akademik",
      locked: !assessmentGate.allowed,
      onClick: () => handleStartMock("ielts"),
      syllabusLabel: "Pelajari Materi & Silabus IELTS",
      onOpenSyllabus: () => onOpenLesson("ielts-prep", "ielts-anatomy-and-band-descriptors"),
    },
  ];

  const visibleFeatured =
    filter === "all"
      ? featuredExams
      : filter === "curriculum"
        ? []
        : featuredExams.filter((item) => item.tab === filter);

  const showOtherTools = filter === "all" || filter === "other";
  const showBlueprintLink = filter === "toefl" || filter === "ielts";

  return (
    <section className="screen" aria-label="Assessment Kurikulum, TOEFL, dan IELTS">
      <div style={{ marginBottom: 4 }}>
        <p className="mut" style={{ margin: "0 0 2px", fontSize: 12.5 }}>
          Evaluasi Kurikulum, TOEFL, IELTS &amp; Diagnostik
        </p>
        <h1 className="page-title">Assessment</h1>
      </div>

      {/* 5 Category Filter Tabs */}
      <div className="chips-scroll" role="tablist" aria-label="Kategori Assessment">
        {[
          { id: "all" as ExamFilter, label: "Semua" },
          { id: "curriculum" as ExamFilter, label: "Kurikulum" },
          { id: "toefl" as ExamFilter, label: "TOEFL" },
          { id: "ielts" as ExamFilter, label: "IELTS" },
          { id: "other" as ExamFilter, label: "Lainnya" },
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
              Diagnostik CEFR, Tes Level Kosakata &amp; Kalkulator Band selalu gratis.
            </span>
          </div>
          <button
            type="button"
            className="chip-pill on"
            style={{ minHeight: 36, padding: "0 14px", fontSize: 12, flex: "none" }}
            onClick={() => (quotaStatus.isGuest ? onOpenAuth() : onOpenPaywall())}
          >
            {quotaStatus.isGuest ? "Masuk" : "Upword Pro"}
          </button>
        </div>
      )}

      {/* Featured Exams (Spaced Cards) */}
      {visibleFeatured.length > 0 && (
        <div style={{ display: "grid", gap: 10, marginTop: 4 }}>
          {visibleFeatured.map((item) => (
            <article
              key={item.id}
              className={item.tone}
              style={{
                width: "100%",
                padding: 18,
                display: "grid",
                gap: 10,
              }}
            >
              <button
                type="button"
                className="home-action"
                onClick={item.onClick}
                style={{
                  width: "100%",
                  padding: 0,
                  background: "none",
                  border: 0,
                  color: "inherit",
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

              {item.syllabusLabel && item.onOpenSyllabus && (
                <button
                  type="button"
                  onClick={item.onOpenSyllabus}
                  style={{
                    width: "100%",
                    minHeight: 38,
                    padding: "8px 14px",
                    borderRadius: 999,
                    background: "rgba(255, 255, 255, 0.14)",
                    border: "1px solid rgba(255, 255, 255, 0.24)",
                    color: "#ffffff",
                    fontSize: 12,
                    fontWeight: 650,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 6,
                  }}
                >
                  <BookOpen style={{ width: 13.5, height: 13.5 }} />
                  <span>{item.syllabusLabel}</span>
                </button>
              )}
            </article>
          ))}
        </div>
      )}

      {/* Curriculum & Exam Passing-Grade Batteries */}
      {visibleBatteries.length > 0 && (
        <div style={{ marginTop: 18 }}>
          <div className="between" style={{ alignItems: "baseline", marginBottom: 10, paddingInline: 2 }}>
            <h2 style={{ margin: 0, fontSize: 14.5, fontWeight: 700, color: "var(--ink)" }}>
              {filter === "curriculum"
                ? "Assessment Kurikulum (5 Fase CEFR)"
                : filter === "toefl"
                  ? "Paket Evaluasi TOEFL"
                  : filter === "ielts"
                    ? "Paket Evaluasi IELTS"
                    : "Evaluasi Kurikulum & Standar Ujian"}
            </h2>
            <span className="mut" style={{ fontSize: 11.5, fontWeight: 600 }}>
              {visibleBatteries.length} paket
            </span>
          </div>

          <div className="sf list" style={{ borderRadius: 24 }}>
            {visibleBatteries.map((battery, idx) => {
              const stat = batteryScores[battery.id];
              const passed = stat ? stat.bestScore >= battery.passingScore : false;
              const locked = !assessmentGate.allowed;
              const alignmentLabel = getRoadmapAlignmentLabel(battery.id);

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
                      {stat
                        ? ` · ${passed ? `Lulus ${stat.bestScore}%` : `Skor ${stat.lastScore}%`}`
                        : ""}
                    </small>
                    {alignmentLabel && (
                      <small
                        style={{
                          display: "block",
                          marginTop: 3,
                          fontSize: 11,
                          fontWeight: 600,
                          color: "var(--text-secondary)",
                        }}
                      >
                        {alignmentLabel}
                      </small>
                    )}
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

      {/* Shortcut to Blueprint under TOEFL / IELTS */}
      {showBlueprintLink && (
        <button
          type="button"
          className="sf home-action"
          onClick={() => onChangeSubMode("blueprint")}
          style={{
            width: "100%",
            marginTop: 12,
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
                width: 38,
                height: 38,
                borderRadius: 12,
                background: "var(--ctrl)",
                border: "1px solid var(--line)",
                display: "grid",
                placeItems: "center",
                flex: "none",
                color: "var(--ink)",
              }}
            >
              <Calculator style={{ width: 17, height: 17 }} />
            </span>
            <div style={{ minWidth: 0 }}>
              <strong style={{ display: "block", fontSize: 14, color: "var(--ink)" }}>
                Kalkulator Band &amp; Blueprint
              </strong>
              <small className="mut" style={{ display: "block", fontSize: 12, marginTop: 1 }}>
                Konversi skor IELTS, TOEFL iBT 2026 &amp; TOEFL ITP (310-677)
              </small>
            </div>
          </div>
          <ArrowRight className="i mut" style={{ width: 15, height: 15, flex: "none" }} />
        </button>
      )}

      {/* Other Assessments & Diagnostic Tools (Lainnya) */}
      {showOtherTools && (
        <div style={{ marginTop: 18 }}>
          <div className="between" style={{ alignItems: "baseline", marginBottom: 10, paddingInline: 2 }}>
            <h2 style={{ margin: 0, fontSize: 14.5, fontWeight: 700, color: "var(--ink)" }}>
              Diagnostik &amp; Evaluasi Lainnya
            </h2>
            <span className="mut" style={{ fontSize: 11.5, fontWeight: 600 }}>
              Gratis
            </span>
          </div>

          <div className="sf list" style={{ borderRadius: 24 }}>
            {onOpenVocabLevelTest && (
              <button
                type="button"
                className="it"
                style={{ padding: "12px 2px" }}
                onClick={onOpenVocabLevelTest}
              >
                <span
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 12,
                    background: "var(--ctrl)",
                    border: "1px solid var(--line)",
                    display: "grid",
                    placeItems: "center",
                    flex: "none",
                    color: "var(--ink)",
                  }}
                >
                  <Layers style={{ width: 17, height: 17 }} />
                </span>
                <span style={{ flex: 1, minWidth: 0 }}>
                  <b style={{ display: "block", fontSize: 14, color: "var(--ink)" }}>
                    Tes Level Kosakata
                  </b>
                  <small className="mut" style={{ display: "block", marginTop: 2 }}>
                    25 butir NGSL &amp; AWL untuk memetakan level leksikonmu (3 menit)
                  </small>
                </span>
                <ArrowRight className="i mut" style={{ width: 15, height: 15, flex: "none" }} />
              </button>
            )}

            {onOpenLabTool && (
              <>
                <button
                  type="button"
                  className="it"
                  style={{ padding: "12px 2px" }}
                  onClick={() => onOpenLabTool("doctor")}
                >
                  <span
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 12,
                      background: "var(--ctrl)",
                      border: "1px solid var(--line)",
                      display: "grid",
                      placeItems: "center",
                      flex: "none",
                      color: "var(--ink)",
                    }}
                  >
                    <Stethoscope style={{ width: 17, height: 17 }} />
                  </span>
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <b style={{ display: "block", fontSize: 14, color: "var(--ink)" }}>
                      Grammar Doctor
                    </b>
                    <small className="mut" style={{ display: "block", marginTop: 2 }}>
                      Uji ketajaman deteksi error sintaks pada kalimat akademis
                    </small>
                  </span>
                  <ArrowRight className="i mut" style={{ width: 15, height: 15, flex: "none" }} />
                </button>

                <button
                  type="button"
                  className="it"
                  style={{ padding: "12px 2px" }}
                  onClick={() => onOpenLabTool("writing-pad")}
                >
                  <span
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 12,
                      background: "var(--ctrl)",
                      border: "1px solid var(--line)",
                      display: "grid",
                      placeItems: "center",
                      flex: "none",
                      color: "var(--ink)",
                    }}
                  >
                    <PenTool style={{ width: 17, height: 17 }} />
                  </span>
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <b style={{ display: "block", fontSize: 14, color: "var(--ink)" }}>
                      Evaluasi Esai &amp; Rubrik PEEL
                    </b>
                    <small className="mut" style={{ display: "block", marginTop: 2 }}>
                      Tulis esai Task 1/2 lengkap pemindai kesalahan L1 Indonesia
                    </small>
                  </span>
                  <ArrowRight className="i mut" style={{ width: 15, height: 15, flex: "none" }} />
                </button>
              </>
            )}

            <button
              type="button"
              className="it"
              style={{ padding: "12px 2px" }}
              onClick={() => onChangeSubMode("blueprint")}
            >
              <span
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 12,
                  background: "var(--ctrl)",
                  border: "1px solid var(--line)",
                  display: "grid",
                  placeItems: "center",
                  flex: "none",
                  color: "var(--ink)",
                }}
              >
                <Calculator style={{ width: 17, height: 17 }} />
              </span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <b style={{ display: "block", fontSize: 14, color: "var(--ink)" }}>
                  Kalkulator Band &amp; Blueprint
                </b>
                <small className="mut" style={{ display: "block", marginTop: 2 }}>
                  Simulasi skor 4-skill IELTS, TOEFL 2026 &amp; ITP (310-677)
                </small>
              </span>
              <ArrowRight className="i mut" style={{ width: 15, height: 15, flex: "none" }} />
            </button>
          </div>
        </div>
      )}

      {/* Independent Non-Affiliation Disclaimer Footer (Apple Guideline 5.2) */}
      <footer
        className="mut"
        style={{
          marginTop: 18,
          paddingTop: 12,
          borderTop: "1px solid var(--line)",
          fontSize: 11,
          lineHeight: 1.5,
        }}
      >
        Seluruh materi simulasi, soal latihan, rubrik mandiri, dan kalkulator konversi di halaman ini dikembangkan secara independen oleh Syntheticae Studio untuk tujuan persiapan pendidikan. IELTS adalah merek terdaftar milik British Council, IDP: IELTS Australia, dan Cambridge University Press &amp; Assessment; TOEFL dan TOEFL ITP adalah merek terdaftar milik ETS. Upword tidak berafiliasi, didukung, maupun disponsori oleh lembaga-lembaga tersebut.
      </footer>
    </section>
  );
};
