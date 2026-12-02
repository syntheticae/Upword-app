import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { CURRICULUM_META } from "../data/curriculumMeta";
import {
  getExerciseTopicById,
  type ExerciseTopicMeta,
} from "../data/structured-exercises-meta";
import { FourLayerExplanationCard } from "../components/exercises/FourLayerExplanationCard";
import { TopicCheatSheetSheet } from "../components/exercises/TopicCheatSheetSheet";
import type { QuizResultPayload, QuizResultReviewItem } from "../types";

interface QuizResultsScreenProps {
  result: QuizResultPayload;
  onRetry: () => void;
  onRetryWrongItems?: () => void;
  onStartTopicExercise?: (topic: ExerciseTopicMeta) => void;
  onOpenModule?: (topicId: string) => void;
  onClose: () => void;
}

export const QuizResultsScreen: React.FC<QuizResultsScreenProps> = ({
  result,
  onRetry,
  onRetryWrongItems,
  onStartTopicExercise,
  onOpenModule,
  onClose,
}) => {
  const [filter, setFilter] = useState<"all" | "wrong">(
    result.wrongItems.length > 0 ? "wrong" : "all",
  );
  const [cheatSheetTopic, setCheatSheetTopic] = useState<ExerciseTopicMeta | null>(null);

  const allReviewItems: QuizResultReviewItem[] = useMemo(() => {
    if (result.allItems && result.allItems.length > 0) return result.allItems;
    return result.wrongItems.map((w) => ({ ...w, isCorrect: false }));
  }, [result.allItems, result.wrongItems]);

  const displayedItems = useMemo(() => {
    if (filter === "wrong") {
      return allReviewItems.filter((item) => !item.isCorrect);
    }
    return allReviewItems;
  }, [allReviewItems, filter]);

  const subTopicBreakdown = useMemo(() => {
    if (!result.batteryId || allReviewItems.length === 0) return [];
    const grouped = allReviewItems.reduce<
      Record<string, { topicId: string; title: string; correct: number; total: number }>
    >((acc, item) => {
      const tid = item.topicId || "general";
      const meta = getExerciseTopicById(tid);
      if (!acc[tid]) {
        acc[tid] = {
          topicId: tid,
          title: meta ? `${meta.code}. ${meta.shortTitle}` : item.category || "Umum",
          correct: 0,
          total: 0,
        };
      }
      acc[tid].total += 1;
      if (item.isCorrect) acc[tid].correct += 1;
      return acc;
    }, {});
    return Object.values(grouped).sort((a, b) => a.correct / a.total - b.correct / b.total);
  }, [result.batteryId, allReviewItems]);

  const resultTopicMeta = useMemo(() => getExerciseTopicById(result.topicId), [result.topicId]);
  const hasPassingGrade = typeof result.passingScore === "number";
  const passedPG = hasPassingGrade
    ? result.score >= (result.passingScore ?? 75)
    : result.score >= 75;

  const tone = hasPassingGrade
    ? passedPG
      ? "c-dune"
      : "c-crimson"
    : result.score >= 80
      ? "c-dune"
      : result.score >= 60
        ? "c-mauve"
        : "c-crimson";

  const estimatedCefr =
    result.score >= 90
      ? "C1 · Advanced"
      : result.score >= 75
        ? "B2 · Upper-Int"
        : result.score >= 55
          ? "B1 · Intermediate"
          : "A2 · Elementary";

  const findRelatedModuleId = (category?: string): string | undefined => {
    if (!category) return undefined;
    const low = category.toLowerCase();
    return CURRICULUM_META.find(
      (m) => m.title.toLowerCase() === low || m.title.toLowerCase().includes(low),
    )?.id;
  };

  return (
    <section className="screen screen-full quiz-layout" id="results" aria-label="Hasil Sesi">
      {/* Floating Top Bar */}
      <div className="between" style={{ alignItems: "center", marginBottom: 16 }}>
        <button
          type="button"
          className="sf round"
          onClick={onClose}
          aria-label="Kembali"
        >
          <ArrowLeft className="i" />
        </button>
        <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: "-0.01em" }}>
          {result.isPhasePreTest
            ? "Hasil Pre-Test Fase"
            : result.source === "assessment"
              ? "Hasil Assessment"
              : "Hasil Latihan"}
        </span>
        <span style={{ width: 44 }} />
      </div>

      {/* Hero Score Card (.sol.<tone>.hc) */}
      <div className={`sol ${tone} hc`} style={{ minHeight: 224 }}>
        <div className="between" style={{ alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <span className="chip">{result.category}</span>
          <span className="chip">{result.bandOrCefr || estimatedCefr}</span>
        </div>

        {hasPassingGrade && (
          <div style={{ marginTop: 10 }}>
            <span
              className="chip"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                fontSize: 11,
                fontWeight: 700,
              }}
            >
              {passedPG ? (
                <Award className="i" style={{ width: 13, height: 13 }} />
              ) : (
                <AlertTriangle className="i" style={{ width: 13, height: 13 }} />
              )}
              <span>
                {passedPG
                  ? `LULUS PG (Target >= ${result.passingScore}%)`
                  : `PERLU PENGUATAN (Target PG ${result.passingScore}%)`}
              </span>
            </span>
          </div>
        )}

        <div style={{ marginTop: 14 }}>
          <div className="between" style={{ alignItems: "flex-end", gap: 10 }}>
            <div className="score" style={{ margin: 0 }}>
              <div className="big">{result.score}</div>
              <span>%</span>
            </div>
            <Award className="i" style={{ width: 26, height: 26, opacity: 0.85, marginBottom: 10 }} />
          </div>

          <strong style={{ display: "block", fontSize: 16, marginTop: 4 }}>
            {result.title}
          </strong>

          <div className="row" style={{ gap: 8, marginTop: 10, flexWrap: "wrap" }}>
            <span className="chip">
              {result.correctCount}/{result.totalQuestions} benar
            </span>
            <span className="chip">
              {Math.max(1, Math.round(result.timeTakenSeconds / 60))} mnt
            </span>
            {result.wrongItems.length > 0 && (
              <span className="chip">
                {result.wrongItems.length} tersimpan ke Mistake Review
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Phase Pre-Test Pass/Fail Banner */}
      {result.isPhasePreTest && (
        <div
          className="sf"
          role="status"
          style={{
            marginTop: 12,
            padding: "13px 15px",
            borderRadius: 20,
            borderColor: result.phasePreTestPassed ? "var(--ok)" : "var(--bad)",
            display: "flex",
            alignItems: "flex-start",
            gap: 10,
          }}
        >
          {result.phasePreTestPassed ? (
            <CheckCircle2
              className="i"
              style={{ width: 18, height: 18, color: "var(--ok)", flex: "none", marginTop: 1 }}
            />
          ) : (
            <AlertTriangle
              className="i"
              style={{ width: 18, height: 18, color: "var(--bad)", flex: "none", marginTop: 1 }}
            />
          )}
          <div style={{ minWidth: 0, flex: 1 }}>
            <strong
              style={{
                display: "block",
                fontSize: 13.5,
                color: result.phasePreTestPassed ? "var(--ok)" : "var(--bad)",
              }}
            >
              {result.phasePreTestPassed
                ? `Fase ${result.phasePreTestCefr || ""} Berhasil Dilewati`
                : `Fase ${result.phasePreTestCefr || ""} Belum Terlewati`}
            </strong>
            <p className="mut" style={{ margin: "3px 0 0", fontSize: 12.5, lineHeight: 1.45 }}>
              {result.phasePreTestPassed
                ? `Fase ${result.phasePreTestCefr || ""} berhasil dilewati! Modul wajib fase ini telah ditandai selesai.`
                : `Skor minimal ${result.passingScore ?? 80}% diperlukan untuk melewati Fase ${result.phasePreTestCefr || ""}.`}
            </p>
          </div>
        </div>
      )}

      {/* Topic Cheat-Sheet Shortcut when coming from a Topic Exercise */}
      {resultTopicMeta && (
        <button
          type="button"
          className="cta-soft"
          style={{ marginTop: 12 }}
          onClick={() => setCheatSheetTopic(resultTopicMeta)}
        >
          <BookOpen className="i" style={{ width: 15, height: 15 }} />
          <span>Lihat Lembar Rumus &amp; Pantangan Topik Ini</span>
        </button>
      )}

      {/* Immediate Re-Drill Wrong Questions CTA */}
      {result.wrongItems.length > 0 && onRetryWrongItems && (
        <button
          type="button"
          className="cta"
          style={{ marginTop: 10 }}
          onClick={onRetryWrongItems}
        >
          <RotateCcw className="i" style={{ width: 15, height: 15 }} />
          <span>Latih Ulang {result.wrongItems.length} Soal Salah Sekarang</span>
        </button>
      )}

      {/* Sub-Topic Breakdown for Assessment Batteries */}
      {subTopicBreakdown.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <h2 className="sec" style={{ marginBottom: 10 }}>
            Diagnostik per Sub-Topik (Terlemah di Atas)
          </h2>
          <div style={{ display: "grid", gap: 10 }}>
            {subTopicBreakdown.map((item) => {
              const subPct = Math.round((item.correct / Math.max(1, item.total)) * 100);
              const meta = getExerciseTopicById(item.topicId);
              return (
                <div key={item.topicId} className="sf sol" style={{ padding: 14, display: "grid", gap: 8 }}>
                  <div className="between" style={{ alignItems: "center", gap: 8 }}>
                    <strong style={{ fontSize: 13.5 }}>{item.title}</strong>
                    <span
                      style={{
                        fontSize: 12.5,
                        fontWeight: 700,
                        color: subPct >= 75 ? "var(--ok)" : "var(--bad)",
                      }}
                    >
                      {item.correct}/{item.total} ({subPct}%)
                    </span>
                  </div>
                  <div
                    style={{
                      height: 6,
                      borderRadius: 999,
                      background: "var(--ctrl)",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${subPct}%`,
                        borderRadius: 999,
                        background: subPct >= 75 ? "var(--ok)" : "var(--bad)",
                      }}
                    />
                  </div>
                  {meta && (
                    <div className="row" style={{ gap: 8 }}>
                      <button
                        type="button"
                        className="chip-pill"
                        style={{ minHeight: 36, padding: "0 12px", fontSize: 11.5, display: "inline-flex", alignItems: "center", gap: 5 }}
                        onClick={() => setCheatSheetTopic(meta)}
                      >
                        <BookOpen className="i" style={{ width: 12, height: 12 }} />
                        <span>Rumus</span>
                      </button>
                      {onStartTopicExercise && (
                        <button
                          type="button"
                          className="chip-pill on"
                          style={{ minHeight: 36, padding: "0 12px", fontSize: 11.5, display: "inline-flex", alignItems: "center", gap: 5 }}
                          onClick={() => onStartTopicExercise(meta)}
                        >
                          <span>Latih Topik</span>
                          <ArrowRight className="i" style={{ width: 12, height: 12 }} />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Functional Filter Pills */}
      {allReviewItems.length > 0 && (
        <div className="chips-scroll" role="tablist" aria-label="Filter pembahasan">
          <button
            type="button"
            role="tab"
            aria-selected={filter === "all"}
            className={`chip-pill${filter === "all" ? " on" : ""}`}
            onClick={() => setFilter("all")}
          >
            Semua Soal ({allReviewItems.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === "wrong"}
            className={`chip-pill${filter === "wrong" ? " on" : ""}`}
            onClick={() => setFilter("wrong")}
          >
            Perlu Diperbaiki ({result.wrongItems.length})
          </button>
        </div>
      )}

      {displayedItems.length > 0 ? (
        <>
          <h2 className="sec">
            {filter === "wrong" ? "Bedah 4 Lapisan Butir Keliru" : "Ringkasan Seluruh Pembahasan"}
          </h2>
          <div style={{ display: "grid", gap: 12 }}>
            {displayedItems.map((item) => {
              const relatedModId = findRelatedModuleId(item.category);
              const itemTopic = getExerciseTopicById(item.topicId);
              return (
                <div key={item.id} className="sf" style={{ padding: 16, borderRadius: 22 }}>
                  <p style={{ margin: "0 0 10px", fontWeight: 600, fontSize: 14.5, lineHeight: 1.45, color: "var(--ink)" }}>
                    {item.question}
                  </p>

                  <div style={{ display: "grid", gap: 6, fontSize: 13 }}>
                    {!item.isCorrect && (
                      <div className="row" style={{ gap: 7, color: "var(--bad)" }}>
                        <XCircle className="i" style={{ width: 15, height: 15, flex: "none" }} />
                        <span>Jawaban Anda: {item.userAnswer}</span>
                      </div>
                    )}
                    <div className="row" style={{ gap: 7, color: "var(--ok)", fontWeight: 600 }}>
                      <CheckCircle2 className="i" style={{ width: 15, height: 15, flex: "none" }} />
                      <span>
                        {item.isCorrect ? "Jawaban Tepat: " : "Kunci Benar: "}
                        {item.correctAnswer}
                      </span>
                    </div>
                  </div>

                  {(item.fourLayer || item.explanation) && (
                    <div className="expl" style={{ marginTop: 12 }}>
                      <FourLayerExplanationCard
                        fourLayer={item.fourLayer}
                        plainExplanation={item.explanation}
                        userAnswer={item.userAnswer}
                        onOpenCheatSheet={
                          itemTopic ? () => setCheatSheetTopic(itemTopic) : undefined
                        }
                      />
                    </div>
                  )}

                  {!item.isCorrect && relatedModId && onOpenModule && (
                    <button
                      type="button"
                      className="chip-pill"
                      style={{
                        marginTop: 10,
                        minHeight: 40,
                        padding: "0 13px",
                        fontSize: 12,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                      onClick={() => onOpenModule(relatedModId)}
                    >
                      <BookOpen className="i" style={{ width: 13, height: 13 }} />
                      <span>Pelajari Modul Terkait</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className="sf sol" style={{ padding: 22, marginTop: 14, textAlign: "center" }}>
          <CheckCircle2
            className="i"
            style={{ width: 32, height: 32, color: "var(--ok)", margin: "0 auto 8px" }}
          />
          <strong style={{ display: "block", fontSize: 16 }}>Sempurna 100%</strong>
          <p className="mut" style={{ margin: "6px 0 0", fontSize: 13.5, lineHeight: 1.45 }}>
            Semua pertanyaan dijawab tepat tanpa catatan kesalahan. Siap lanjut ke level berikutnya!
          </p>
        </div>
      )}

      <div style={{ display: "grid", gap: 10, marginTop: 18 }}>
        <button type="button" className="cta" onClick={onRetry}>
          <RotateCcw className="i" style={{ width: 16, height: 16 }} />
          <span>Ulangi Sesi Baru</span>
        </button>
        <button type="button" className="cta-soft" onClick={onClose}>
          Kembali
        </button>
      </div>

      <TopicCheatSheetSheet
        topic={cheatSheetTopic}
        onClose={() => setCheatSheetTopic(null)}
        onStartPractice={
          onStartTopicExercise ? (t) => onStartTopicExercise(t) : undefined
        }
      />
    </section>
  );
};
