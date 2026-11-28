import React from "react";
import { Award, CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import type { QuizResultPayload } from "../types";

interface QuizResultsScreenProps {
  result: QuizResultPayload;
  onRetry: () => void;
  onClose: () => void;
}

export const QuizResultsScreen: React.FC<QuizResultsScreenProps> = ({
  result,
  onRetry,
  onClose,
}) => {
  const tone =
    result.score >= 80
      ? "c-dune"
      : result.score >= 60
        ? "c-mauve"
        : "c-crimson";

  return (
    <section className="screen quiz-layout" aria-label="Hasil Sesi">
      <div className={`sol ${tone} hc`} style={{ minHeight: 210 }}>
        <div className="between" style={{ alignItems: "center" }}>
          <span className="chip">{result.category}</span>
          <Award className="i" style={{ width: 18, height: 18 }} />
        </div>

        <div style={{ marginTop: 14 }}>
          <div className="row" style={{ alignItems: "flex-end", gap: 10 }}>
            <div className="big">{result.score}%</div>
            <div style={{ paddingBottom: 6 }}>
              <strong style={{ display: "block", fontSize: 16 }}>{result.title}</strong>
              <span style={{ fontSize: 13, opacity: 0.88 }}>
                {result.correctCount} dari {result.totalQuestions} benar ·{" "}
                {Math.max(1, Math.round(result.timeTakenSeconds / 60))} mnt
              </span>
            </div>
          </div>

          {result.wrongItems.length > 0 && (
            <p style={{ margin: "12px 0 0", fontSize: 12.5, opacity: 0.9 }}>
              {result.wrongItems.length} butir keliru otomatis disimpan ke Bank Khilaf untuk diulas ulang.
            </p>
          )}
        </div>
      </div>

      {result.wrongItems.length > 0 ? (
        <>
          <h2 className="sec">Pembahasan Butir Keliru</h2>
          <div style={{ display: "grid", gap: 10 }}>
            {result.wrongItems.map((item) => (
              <div key={item.id} className="sf" style={{ padding: 16 }}>
                <p style={{ margin: "0 0 10px", fontWeight: 600, fontSize: 14, lineHeight: 1.45 }}>
                  {item.question}
                </p>
                <div style={{ display: "grid", gap: 6, fontSize: 12.5 }}>
                  <div className="row" style={{ gap: 6, color: "var(--bad)" }}>
                    <XCircle className="i" style={{ width: 14, height: 14 }} />
                    <span>Jawaban Anda: {item.userAnswer}</span>
                  </div>
                  <div className="row" style={{ gap: 6, color: "var(--ok)" }}>
                    <CheckCircle2 className="i" style={{ width: 14, height: 14 }} />
                    <span>Kunci Benar: {item.correctAnswer}</span>
                  </div>
                </div>
                {item.explanation && (
                  <p className="mut" style={{ margin: "10px 0 0", fontSize: 12.5, lineHeight: 1.5 }}>
                    {item.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="sf" style={{ padding: 18, marginTop: 14, textAlign: "center" }}>
          <CheckCircle2
            className="i"
            style={{ width: 28, height: 28, color: "var(--ok)", margin: "0 auto 8px" }}
          />
          <strong style={{ display: "block", fontSize: 15 }}>Sempurna 100%</strong>
          <p className="mut" style={{ margin: "4px 0 0", fontSize: 13 }}>
            Semua pertanyaan dijawab tepat tanpa catatan kesalahan.
          </p>
        </div>
      )}

      <div style={{ display: "grid", gap: 10, marginTop: 18 }}>
        <button type="button" className="cta" onClick={onRetry}>
          <span className="row" style={{ gap: 6, justifyContent: "center" }}>
            <RotateCcw className="i" style={{ width: 16, height: 16 }} />
            Ulangi Sesi Baru
          </span>
        </button>
        <button type="button" className="cta-soft" onClick={onClose}>
          Kembali ke Beranda
        </button>
      </div>
    </section>
  );
};
