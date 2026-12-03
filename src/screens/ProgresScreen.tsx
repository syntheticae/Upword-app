import React, { useEffect, useMemo, useState } from "react";
import { Archive, ArrowRight, Award, CalendarDays, FileText, Target, X } from "lucide-react";
import { SheetPortal } from "../components/SheetPortal";
import {
  CURRICULUM_MODULE_COUNT,
  REQUIRED_CURRICULUM_ID_SET,
  ROADMAP_PHASES,
  TRACK_PREVIEWS,
  normalizeActiveCompletedLessons,
  normalizeActiveCompletedTopics,
} from "../data/curriculumMeta";
import {
  ASSESSMENT_BATTERIES,
  computeBatteryScoreMap,
  computeRemedialTopicRecommendations,
  computeTopicAccuracyMap,
  EXERCISE_TOPICS,
  type AssessmentBatteryMeta,
  type ExerciseTopicMeta,
} from "../data/structured-exercises-meta";
import { progressRepository } from "../services/storage";
import { getDueMistakes, getMistakeItems, MISTAKES_UPDATED_EVENT } from "../lib/mistakeBankService";
import { readSavedVocabSize, type VocabSizeResult } from "../data/vocab-size-test";
import { toLocalISO, studyMinutes } from "../lib/widgetSnapshot";
import type { AttemptRecord, ProfileRecord } from "../types";
import type { UserProgress, WritingSubmission } from "../types/user";

interface ProgresScreenProps {
  attempts: AttemptRecord[];
  profile: ProfileRecord;
  activeCompletedTopics?: string[];
  activeCompletedLessons?: string[];
  onOpenRoadmap: () => void;
  onOpenVocabLevelTest?: () => void;
  onOpenMistakeBank: () => void;
  onStartTopicExercise?: (topic: ExerciseTopicMeta) => void;
  onStartAssessmentBattery?: (battery: AssessmentBatteryMeta) => void;
}

export const ProgresScreen: React.FC<ProgresScreenProps> = ({
  attempts,
  profile,
  activeCompletedTopics,
  activeCompletedLessons,
  onOpenRoadmap,
  onOpenVocabLevelTest,
  onOpenMistakeBank,
  onStartTopicExercise,
  onStartAssessmentBattery,
}) => {
  const [localProgress, setLocalProgress] = useState<UserProgress | null>(null);
  const [dueMistakesCount, setDueMistakesCount] = useState<number>(() => getDueMistakes().length);
  const [portfolioOpen, setPortfolioOpen] = useState<"essays" | "mocks" | null>(null);
  const [selectedEssay, setSelectedEssay] = useState<WritingSubmission | null>(null);
  const [savedVocabSize, setSavedVocabSize] = useState<VocabSizeResult | null>(() =>
    readSavedVocabSize(),
  );

  const topicAccuracyMap = useMemo(() => computeTopicAccuracyMap(attempts), [attempts]);
  const batteryScoreMap = useMemo(() => computeBatteryScoreMap(attempts), [attempts]);
  const testedTopicCount = Object.keys(topicAccuracyMap).length;
  const passedBatteryCount = useMemo(
    () =>
      ASSESSMENT_BATTERIES.filter(
        (b) => (batteryScoreMap[b.id]?.bestScore ?? 0) >= b.passingScore,
      ).length,
    [batteryScoreMap],
  );
  const remedialRecs = useMemo(() => {
    const mistakeCats = getMistakeItems()
      .filter((m) => m.isMistake)
      .map((m) => m.ruleCategory || "");
    return computeRemedialTopicRecommendations(attempts, mistakeCats, 4);
  }, [attempts, dueMistakesCount]);

  useEffect(() => {
    progressRepository.getProgress().then(setLocalProgress);
    setSavedVocabSize(readSavedVocabSize());
  }, [attempts.length]);

  useEffect(() => {
    const sync = () => setDueMistakesCount(getDueMistakes().length);
    sync();
    window.addEventListener(MISTAKES_UPDATED_EVENT, sync);
    return () => window.removeEventListener(MISTAKES_UPDATED_EVENT, sync);
  }, []);

  const analytics = useMemo(() => {
    const today = new Date();
    const days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(today);
      d.setDate(today.getDate() - (6 - i));
      const iso = toLocalISO(d);
      const label = new Intl.DateTimeFormat("id-ID", { weekday: "short" })
        .format(d)
        .slice(0, 3);
      const dayAttempts = attempts.filter((a) => {
        const dt = new Date(a.created_at);
        return Number.isFinite(dt.getTime()) && toLocalISO(dt) === iso;
      });
      const secs = dayAttempts.reduce(
        (sum, a) => sum + Math.max(0, Number(a.time_taken_seconds) || 0),
        0,
      );
      const mins = dayAttempts.length ? studyMinutes(secs, dayAttempts.length) : 0;
      return { iso, label, mins, sessions: dayAttempts.length };
    });

    const maxMins = Math.max(20, ...days.map((d) => d.mins));
    const totalQuestionsAnswered = attempts.reduce(
      (sum, a) => sum + Math.max(0, Number(a.total_questions) || 0),
      0,
    );
    const totalCorrectAnswered = attempts.reduce(
      (sum, a) => sum + Math.max(0, Number(a.correct_answers) || 0),
      0,
    );
    const avgAccuracy =
      totalQuestionsAnswered > 0
        ? Math.round((totalCorrectAnswered / totalQuestionsAnswered) * 100)
        : attempts.length
          ? Math.round(
              attempts.reduce((sum, a) => sum + (Number(a.score) || 0), 0) /
                attempts.length,
            )
          : 0;

    const totalMinutes = days.reduce((s, d) => s + d.mins, 0);
    const normalizedTopics = localProgress
      ? normalizeActiveCompletedTopics(localProgress.completedTopics)
      : normalizeActiveCompletedTopics(activeCompletedTopics);
    const normalizedLessons = localProgress
      ? normalizeActiveCompletedLessons(
          localProgress.completedLessons,
          localProgress.completedTopics,
        )
      : normalizeActiveCompletedLessons(activeCompletedLessons);
    const doneSet = new Set(normalizedTopics);
    const completedTopicsCount = normalizedTopics.filter((id) =>
      REQUIRED_CURRICULUM_ID_SET.has(id),
    ).length;
    const modulePct = Math.min(
      100,
      Math.round((completedTopicsCount / Math.max(1, CURRICULUM_MODULE_COUNT)) * 100),
    );
    const totalTrackLessons = TRACK_PREVIEWS.reduce((sum, t) => sum + t.lessons.length, 0);
    const completedLessonsCount = normalizedLessons.length;
    const lessonPct = Math.min(
      100,
      Math.round((completedLessonsCount / Math.max(1, totalTrackLessons)) * 100),
    );

    const stages = ROADMAP_PHASES.map((phase) => {
      const requiredIds = phase.moduleIds.filter((id) => REQUIRED_CURRICULUM_ID_SET.has(id));
      const done = requiredIds.filter((id) => doneSet.has(id)).length;
      const total = requiredIds.length;
      return {
        stageName: `Fase ${phase.phaseNumber} · ${phase.title}`,
        done,
        total,
        pct: Math.min(100, Math.round((done / Math.max(1, total)) * 100)),
      };
    });

    return {
      days,
      maxMins,
      avgAccuracy,
      totalMinutes,
      completedTopicsCount,
      modulePct,
      completedLessonsCount,
      totalTrackLessons,
      lessonPct,
      stages,
      mockHistory: localProgress?.mockExamResults || [],
      writingHistory: localProgress?.writingSubmissions || [],
    };
  }, [attempts, localProgress, activeCompletedTopics, activeCompletedLessons]);

  return (
    <section className="screen" aria-label="Progress dan Analitik Belajar">
      <div style={{ marginBottom: 14 }}>
        <p className="mut" style={{ margin: "0 0 2px", fontSize: 12.5 }}>
          Analitik Skor &amp; Portofolio
        </p>
        <h1 className="page-title">Progress</h1>
      </div>

      <div style={{ display: "grid", gap: 12 }}>
        {/* Unified 5-Phase Roadmap & Inline Vocabulary Level Test Strip */}
        <div className="sf" style={{ padding: 14, borderRadius: 22, display: "grid", gap: 10 }}>
          <div className="between" style={{ alignItems: "center", gap: 8 }}>
            <div style={{ minWidth: 0 }}>
              <span className="eyebrow" style={{ display: "block" }}>
                Roadmap Inti (5 Fase CEFR)
              </span>
              <strong style={{ fontSize: 14, display: "block" }}>
                {analytics.completedTopicsCount}/{CURRICULUM_MODULE_COUNT} Modul Wajib ({analytics.modulePct}%)
              </strong>
              <span className="mut" style={{ fontSize: 11.5 }}>
                {analytics.completedLessonsCount}/{analytics.totalTrackLessons} Unit Spesialisasi ({analytics.lessonPct}%)
              </span>
            </div>
            <button
              type="button"
              className="chip-pill"
              style={{ minHeight: 36, padding: "0 12px", fontSize: 11.5, flex: "none" }}
              onClick={onOpenRoadmap}
            >
              Buka Roadmap
            </button>
          </div>
          <div
            className="between"
            style={{
              alignItems: "center",
              gap: 8,
              paddingTop: 10,
              borderTop: "1px solid var(--line)",
            }}
          >
            <div style={{ minWidth: 0 }}>
              <span className="eyebrow" style={{ display: "block" }}>
                Tes Level Kosakata (NGSL &amp; AWL)
              </span>
              <strong style={{ fontSize: 13.5 }}>
                {savedVocabSize
                  ? `~${savedVocabSize.estimatedWordFamilies.toLocaleString("id-ID")} kosakata aktif (CEFR ${savedVocabSize.estimatedCefrLexis})`
                  : "Belum dites (25 butir · 3 mnt)"}
              </strong>
            </div>
            <button
              type="button"
              className="chip-pill on"
              style={{ minHeight: 36, padding: "0 12px", fontSize: 11.5, flex: "none" }}
              onClick={() => onOpenVocabLevelTest?.()}
            >
              {savedVocabSize ? "Ulangi Tes" : "Mulai Tes"}
            </button>
          </div>
        </div>

        {/* Top KPI Row */}
        <div className="bento" style={{ marginTop: 0 }}>
          <div className="sol c-crimson bc">
            <span className="lb">Akurasi Terbobot</span>
            <div className="num">
              {analytics.avgAccuracy}
              <small>%</small>
            </div>
            <span className="lb">Target {profile.target_accuracy}% · CEFR {profile.cefrLevel}</span>
          </div>

          <div className="sol c-dune bc">
            <span className="lb">Roadmap Inti</span>
            <div className="num">
              {analytics.completedTopicsCount}
              <small>/{CURRICULUM_MODULE_COUNT}</small>
            </div>
            <span className="lb">{analytics.modulePct}% tuntas</span>
          </div>
        </div>

        {/* Quick Cross-Links to Roadmap & Mistake Review */}
        <div className="bento" style={{ marginTop: 0, gap: 10 }}>
          <button
            type="button"
            className="sf home-shortcut home-action"
            style={{ minHeight: 84, padding: 13 }}
            onClick={onOpenRoadmap}
          >
            <div className="between" style={{ alignItems: "center" }}>
              <span
                className="home-card-icon"
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 10,
                  display: "grid",
                  placeItems: "center",
                  background: "var(--ctrl)",
                  color: "var(--ink)",
                  border: "1px solid var(--line)",
                }}
              >
                <CalendarDays className="i" style={{ width: 15, height: 15 }} />
              </span>
              <ArrowRight className="i mut" style={{ width: 14, height: 14 }} />
            </div>
            <strong style={{ fontSize: 13.5, lineHeight: 1.2 }}>Roadmap</strong>
          </button>

          <button
            type="button"
            className="sf home-shortcut home-action"
            style={{ minHeight: 84, padding: 13 }}
            onClick={onOpenMistakeBank}
          >
            <div className="between" style={{ alignItems: "center" }}>
              <span
                className="home-card-icon"
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 10,
                  display: "grid",
                  placeItems: "center",
                  background: "var(--ctrl)",
                  color: "var(--ink)",
                  border: "1px solid var(--line)",
                }}
              >
                <Archive className="i" style={{ width: 15, height: 15 }} />
              </span>
              <ArrowRight className="i mut" style={{ width: 14, height: 14 }} />
            </div>
            <strong style={{ fontSize: 13.5, lineHeight: 1.2 }}>
              Mistake Review {dueMistakesCount > 0 ? `(${dueMistakesCount})` : ""}
            </strong>
          </button>
        </div>

        {/* 7-Day Activity Bar Chart */}
        <div className="sf" style={{ padding: 16 }}>
          <div className="between" style={{ alignItems: "center", marginBottom: 12 }}>
            <div>
              <strong style={{ display: "block", fontSize: 15 }}>Aktivitas 7 Hari Terakhir</strong>
              <span className="mut" style={{ fontSize: 12 }}>
                Total {analytics.totalMinutes} menit sesi tercatat
              </span>
            </div>
            <span className="mut" style={{ fontSize: 12, fontWeight: 700 }}>
              {attempts.length} sesi
            </span>
          </div>

          <div
            role="img"
            aria-label={`Grafik aktivitas 7 hari terakhir, total ${analytics.totalMinutes} menit belajar`}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(7, 1fr)",
              gap: 8,
              alignItems: "end",
              height: 110,
              paddingTop: 10,
            }}
          >
            {analytics.days.map((d) => {
              const h = Math.max(8, Math.round((d.mins / analytics.maxMins) * 74));
              return (
                <div
                  key={d.iso}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <span className="mut" style={{ fontSize: 10 }}>
                    {d.mins > 0 ? `${d.mins}m` : ""}
                  </span>
                  <div
                    style={{
                      width: "100%",
                      maxWidth: 26,
                      height: h,
                      borderRadius: 8,
                      background: d.mins > 0 ? "var(--cta)" : "var(--track)",
                    }}
                  />
                  <span className="mut" style={{ fontSize: 11, fontWeight: 600 }}>
                    {d.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Stage Mastery Bars */}
        <div className="sf" style={{ padding: 16 }}>
          <strong style={{ display: "block", fontSize: 15, marginBottom: 12 }}>
            Penguasaan Kurikulum CEFR A1-C1
          </strong>
          <div style={{ display: "grid", gap: 11 }}>
            {analytics.stages.map((st) => (
              <div key={st.stageName}>
                <div className="between" style={{ fontSize: 12.5, marginBottom: 5 }}>
                  <span style={{ fontWeight: 600 }}>{st.stageName}</span>
                  <span className="mut">
                    {st.done}/{st.total} ({st.pct}%)
                  </span>
                </div>
                <div
                  className="hair"
                  role="progressbar"
                  aria-valuenow={st.pct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={st.stageName}
                  style={{ height: 6, background: "var(--track)" }}
                >
                  <i
                    style={{
                      width: `${Math.max(st.done ? 6 : 0, st.pct)}%`,
                      background: "var(--cta)",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Structured Fundamental Exercises & Passing-Grade Assessment Matrix */}
        <div className="sf" style={{ padding: 16, display: "grid", gap: 12 }}>
          <div className="between" style={{ alignItems: "center" }}>
            <div>
              <strong style={{ display: "block", fontSize: 15 }}>
                {EXERCISE_TOPICS.length} Topik &amp; {ASSESSMENT_BATTERIES.length} Assessment PG
              </strong>
              <span className="mut" style={{ fontSize: 12 }}>
                {testedTopicCount}/{EXERCISE_TOPICS.length} topik diuji · {passedBatteryCount}/{ASSESSMENT_BATTERIES.length} lulus Passing Grade
              </span>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8 }}>
            {ASSESSMENT_BATTERIES.map((bat) => {
              const stat = batteryScoreMap[bat.id];
              const passed = Boolean(stat && stat.bestScore >= bat.passingScore);
              return (
                <button
                  key={bat.id}
                  type="button"
                  onClick={() => onStartAssessmentBattery?.(bat)}
                  style={{
                    padding: "10px 11px",
                    borderRadius: 14,
                    border: "1px solid var(--line)",
                    background: "var(--ctrl)",
                    textAlign: "left",
                    cursor: onStartAssessmentBattery ? "pointer" : "default",
                    display: "grid",
                    gap: 4,
                  }}
                >
                  <div className="between" style={{ alignItems: "center", gap: 6 }}>
                    <span className="mut" style={{ fontSize: 10, fontWeight: 700 }}>
                      {bat.code} · PG {bat.passingScore}%
                    </span>
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        padding: "2px 6px",
                        borderRadius: 99,
                        background: passed ? "var(--cta)" : "var(--track)",
                        color: passed ? "var(--ctat)" : "var(--ink)",
                      }}
                    >
                      {stat ? `${stat.bestScore}%` : "Belum"}
                    </span>
                  </div>
                  <strong style={{ fontSize: 12, lineHeight: 1.25, color: "var(--ink)" }}>
                    {bat.title}
                  </strong>
                </button>
              );
            })}
          </div>
        </div>

        {/* Weak-Topic Radar */}
        {remedialRecs.length > 0 && (
          <div className="sf" style={{ padding: 16, display: "grid", gap: 10 }}>
            <div className="row" style={{ gap: 7, alignItems: "center" }}>
              <Target style={{ width: 15, height: 15, color: "var(--ink)" }} />
              <strong style={{ fontSize: 15 }}>Radar Titik Lemah</strong>
            </div>
            <div style={{ display: "grid", gap: 8 }}>
              {remedialRecs.map((rec) => (
                <div
                  key={rec.topic.id}
                  style={{
                    padding: "10px 12px",
                    borderRadius: 14,
                    border: "1px solid var(--line)",
                    background: "var(--ctrl)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 10,
                  }}
                >
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <strong style={{ display: "block", fontSize: 12.5, color: "var(--ink)" }}>
                      {rec.topic.code}. {rec.topic.shortTitle}
                    </strong>
                    <span className="mut" style={{ fontSize: 11 }}>{rec.reason}</span>
                  </div>
                  {onStartTopicExercise && (
                    <button
                      type="button"
                      className="chip-pill on"
                      style={{ minHeight: 34, padding: "0 12px", fontSize: 11.5 }}
                      onClick={() => onStartTopicExercise(rec.topic)}
                    >
                      Latih
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Essay & Mock Exam Portfolio */}
        <div className="bento" style={{ marginTop: 0 }}>
          <button
            type="button"
            className="sf bc home-action"
            style={{ minHeight: 110, textAlign: "left", padding: 15 }}
            onClick={() => {
              setSelectedEssay(null);
              setPortfolioOpen("essays");
            }}
          >
            <div className="between">
              <span className="lb">Portofolio Esai</span>
              <FileText className="i mut" style={{ width: 15, height: 15 }} />
            </div>
            <div className="num">
              {analytics.writingHistory.length}
              <small>esai</small>
            </div>
            <span className="lb">Ketuk untuk arsip</span>
          </button>

          <button
            type="button"
            className="sf bc home-action"
            style={{ minHeight: 110, textAlign: "left", padding: 15 }}
            onClick={() => setPortfolioOpen("mocks")}
          >
            <div className="between">
              <span className="lb">Riwayat Simulasi</span>
              <Award className="i mut" style={{ width: 15, height: 15 }} />
            </div>
            <div className="num">
              {analytics.mockHistory.length}
              <small>ujian</small>
            </div>
            <span className="lb">Ketuk untuk skor</span>
          </button>
        </div>

        {/* Recent Attempts */}
        <h2 className="sec" style={{ marginTop: 10 }}>
          Riwayat Sesi &amp; Simulasi
        </h2>
        {attempts.length === 0 ? (
          <div className="sf" style={{ padding: 16 }}>
            <p className="mut" style={{ margin: 0, fontSize: 13 }}>
              Belum ada riwayat kuis atau simulasi. Mulai dari Sprint 5 Soal atau Praktik.
            </p>
          </div>
        ) : (
          <div className="sf list">
            {attempts.slice(0, 12).map((att) => (
              <div key={att.id} className="it">
                <div style={{ flex: 1, minWidth: 0 }}>
                  <b>{att.subject_category}</b>
                  <small>
                    {att.correct_answers}/{att.total_questions} benar
                    {att.band_or_cefr ? ` · ${att.band_or_cefr}` : ""}
                  </small>
                </div>
                <strong style={{ fontSize: 15.5, fontVariantNumeric: "tabular-nums" }}>
                  {att.score}%
                </strong>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Portfolio Bottom Sheet */}
      {portfolioOpen && (
        <SheetPortal>
          <div
            className="shade"
            onClick={() => {
              setPortfolioOpen(null);
              setSelectedEssay(null);
            }}
            role="dialog"
            aria-modal="true"
            aria-label="Portofolio Evaluasi"
          >
            <div className="sheet" onClick={(e) => e.stopPropagation()}>
              <div className="sheet-handle" aria-hidden="true" />
              <div className="between" style={{ alignItems: "center", marginBottom: 14 }}>
                <h2 style={{ margin: 0, fontSize: 18, fontWeight: 650 }}>
                  {portfolioOpen === "essays"
                    ? selectedEssay
                      ? selectedEssay.promptTitle
                      : "Portofolio Esai Tersimpan"
                    : "Riwayat Mock IELTS & TOEFL"}
                </h2>
                <button
                  type="button"
                  className="sf round"
                  aria-label="Tutup arsip"
                  onClick={() => {
                    if (selectedEssay) setSelectedEssay(null);
                    else setPortfolioOpen(null);
                  }}
                >
                  <X className="i" />
                </button>
              </div>

              {portfolioOpen === "essays" ? (
                selectedEssay ? (
                  <div style={{ display: "grid", gap: 12 }}>
                    <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
                      <span className="tag">Skor {selectedEssay.overallScore}</span>
                      <span className="tag">{selectedEssay.wordCount} kata</span>
                      <span className="tag">{selectedEssay.taskType}</span>
                    </div>
                    <div
                      className="apple-sub-box"
                      style={{
                        padding: 14,
                        fontSize: 14,
                        lineHeight: 1.6,
                        whiteSpace: "pre-wrap",
                        maxHeight: "48vh",
                        overflowY: "auto",
                      }}
                    >
                      {selectedEssay.submittedText}
                    </div>
                    <button
                      type="button"
                      className="cta-soft"
                      onClick={() => setSelectedEssay(null)}
                    >
                      Kembali ke Daftar Esai
                    </button>
                  </div>
                ) : analytics.writingHistory.length === 0 ? (
                  <p className="mut" style={{ fontSize: 13.5 }}>
                    Belum ada esai tersimpan. Tulis esai pertamamu di Praktik → Academic Writing Pad.
                  </p>
                ) : (
                  <div className="sf list" style={{ maxHeight: "55vh", overflowY: "auto" }}>
                    {analytics.writingHistory.map((essay) => (
                      <button
                        key={essay.id}
                        type="button"
                        className="it"
                        onClick={() => setSelectedEssay(essay)}
                        style={{
                          width: "100%",
                          background: "none",
                          border: 0,
                          textAlign: "left",
                          color: "inherit",
                        }}
                      >
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <b>{essay.promptTitle}</b>
                          <small>
                            {essay.wordCount} kata ·{" "}
                            {new Date(essay.submittedAt).toLocaleDateString("id-ID")}
                          </small>
                        </div>
                        <strong style={{ fontSize: 15 }}>{essay.overallScore}</strong>
                      </button>
                    ))}
                  </div>
                )
              ) : analytics.mockHistory.length === 0 ? (
                <p className="mut" style={{ fontSize: 13.5 }}>
                  Belum ada hasil simulasi CBT tersimpan.
                </p>
              ) : (
                <div className="sf list" style={{ maxHeight: "55vh", overflowY: "auto" }}>
                  {analytics.mockHistory.map((m) => {
                    const trackLabel =
                      m.examType === "toefl-itp"
                        ? "TOEFL ITP Level 1"
                        : m.examType === "toefl-ibt-2026"
                          ? "TOEFL iBT 2026"
                          : m.examType === "toefl"
                            ? "TOEFL iBT"
                            : "IELTS Academic";
                    const primaryScore =
                      typeof m.band1to6 === "number"
                        ? typeof m.legacyScore120 === "number"
                          ? `Band ${m.band1to6.toFixed(1)} (~${m.legacyScore120}/120)`
                          : `Band ${m.band1to6.toFixed(1)}/6.0`
                        : typeof m.itpTotal === "number"
                          ? `ITP ${m.itpTotal}`
                          : m.bandOrScore;
                    const metaBits = [
                      trackLabel,
                      new Date(m.completedAt).toLocaleDateString("id-ID"),
                      m.adaptivePath
                        ? m.adaptivePath === "upper"
                          ? "Upper M2"
                          : "Lower M2"
                        : null,
                      typeof m.avgSecPerQuestion === "number"
                        ? `~${m.avgSecPerQuestion}d/soal`
                        : null,
                    ].filter(Boolean);

                    return (
                      <div key={m.id} className="it">
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <b>{m.examTitle}</b>
                          <small>{metaBits.join(" · ")}</small>
                        </div>
                        <strong
                          style={{
                            fontSize: 14,
                            fontVariantNumeric: "tabular-nums",
                            textAlign: "right",
                            flexShrink: 0,
                          }}
                        >
                          {primaryScore}
                        </strong>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </SheetPortal>
      )}
    </section>
  );
};
