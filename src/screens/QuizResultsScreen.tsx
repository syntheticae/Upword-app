import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  RotateCcw,
  Volume2,
  XCircle,
} from "lucide-react";
import { playTextToSpeech, stopTextToSpeech } from "../services/speech";
import { CURRICULUM_META } from "../data/curriculumMeta";
import type { QuizResultPayload, QuizResultReviewItem } from "../types";

interface QuizResultsScreenProps {
  result: QuizResultPayload;
  onRetry: () => void;
  onRetryWrongItems?: () => void;
  onOpenModule?: (topicId: string) => void;
  onClose: () => void;
}

export const QuizResultsScreen: React.FC<QuizResultsScreenProps> = ({
  result,
  onRetry,
  onRetryWrongItems,
  onOpenModule,
  onClose,
}) => {
  const [filter, setFilter] = useState<"all" | "wrong">(
    result.wrongItems.length > 0 ? "wrong" : "all",
  );
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      stopTextToSpeech();
    };
  }, []);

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

  const tone =
    result.score >= 80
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

  const handlePlayAnswer = (id: string, text: string) => {
    setSpeakingId(id);
    playTextToSpeech(text, {
      rate: 0.92,
      onEnd: () => setSpeakingId(null),
      onError: () => setSpeakingId(null),
    });
  };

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
          className="glass round"
          onClick={onClose}
          aria-label="Kembali ke Beranda"
        >
          <ArrowLeft className="i" />
        </button>
        <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: "-0.01em" }}>
          {result.source === "assessment" ? "Hasil Simulasi" : "Hasil Latihan"}
        </span>
        <span style={{ width: 44 }} />
      </div>

      {/* Hero Score Card (.sol.<tone>.hc) */}
      <div className={`sol ${tone} hc`} style={{ minHeight: 224 }}>
        <div className="between" style={{ alignItems: "center", gap: 8 }}>
          <span className="chip">{result.category}</span>
          <span className="chip">{result.bandOrCefr || estimatedCefr}</span>
        </div>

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
                {result.wrongItems.length} tersimpan ke Bank Khilaf
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Immediate Re-Drill Wrong Questions CTA */}
      {result.wrongItems.length > 0 && onRetryWrongItems && (
        <button
          type="button"
          className="cta"
          style={{ marginTop: 12 }}
          onClick={onRetryWrongItems}
        >
          <RotateCcw className="i" style={{ width: 15, height: 15 }} />
          <span>Latih Ulang {result.wrongItems.length} Soal Salah Sekarang</span>
        </button>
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
            {filter === "wrong" ? "Pembahasan Butir Keliru" : "Ringkasan Seluruh Pembahasan"}
          </h2>
          <div style={{ display: "grid", gap: 12 }}>
            {displayedItems.map((item) => {
              const relatedModId = findRelatedModuleId(item.category);
              return (
                <div key={item.id} className="sf sol" style={{ padding: 18 }}>
                  <div className="between" style={{ alignItems: "flex-start", gap: 10, marginBottom: 10 }}>
                    <p style={{ margin: 0, fontWeight: 600, fontSize: 14.5, lineHeight: 1.45, flex: 1 }}>
                      {item.question}
                    </p>
                    <button
                      type="button"
                      className={`chip-pill${speakingId === item.id ? " on" : ""}`}
                      style={{ minHeight: 42, padding: "0 12px", fontSize: 12, display: "inline-flex", alignItems: "center", gap: 5, flex: "none" }}
                      onClick={() => handlePlayAnswer(item.id, item.correctAnswer)}
                      aria-label="Putar pengucapan jawaban benar"
                    >
                      <Volume2 className="i" style={{ width: 14, height: 14 }} />
                      <span>Dengar</span>
                    </button>
                  </div>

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

                  {item.explanation && (
                    <div className="expl" style={{ marginTop: 12 }}>
                      {item.explanation}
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
          Kembali ke Beranda
        </button>
      </div>
    </section>
  );
};
