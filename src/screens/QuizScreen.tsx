import React, { useEffect, useState } from "react";
import { ArrowLeft, CheckCircle2, Clock, Flag, HelpCircle } from "lucide-react";
import type { QuizFontSize, QuizResultPayload, QuizSessionConfig } from "../types";

interface QuizScreenProps {
  session: QuizSessionConfig;
  fontSize: QuizFontSize;
  onBack: () => void;
  onFinish: (result: QuizResultPayload) => void;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({
  session,
  fontSize,
  onBack,
  onFinish,
}) => {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [secondsLeft, setSecondsLeft] = useState(session.timeLimitMinutes * 60);
  const [finished, setFinished] = useState(false);

  const questions = session.questions;
  const current = questions[idx];

  useEffect(() => {
    document.documentElement.setAttribute("data-quiz-font", fontSize);
  }, [fontSize]);

  useEffect(() => {
    if (finished || secondsLeft <= 0) return;
    const t = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(t);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [finished, secondsLeft]);

  const handleSubmit = () => {
    if (finished) return;
    setFinished(true);
    let correctCount = 0;
    const wrongItems: QuizResultPayload["wrongItems"] = [];

    for (const q of questions) {
      const userAns = answers[q.id] || "";
      const isRight =
        userAns.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();
      if (isRight) {
        correctCount += 1;
      } else {
        wrongItems.push({
          id: q.id,
          question: q.question,
          userAnswer: userAns || "(Tidak dijawab)",
          correctAnswer: q.correctAnswer,
          explanation: q.explanation,
          category: q.category || session.category,
        });
      }
    }

    const total = Math.max(1, questions.length);
    const score = Math.round((correctCount / total) * 100);
    const totalSec = session.timeLimitMinutes * 60;
    const taken = Math.max(1, totalSec - secondsLeft);

    onFinish({
      source: session.source,
      category: session.category,
      title: session.title,
      score,
      correctCount,
      totalQuestions: questions.length,
      timeTakenSeconds: taken,
      isDailySprint: session.isDailySprint,
      isDiagnostic: session.isDiagnostic,
      wrongItems,
    });
  };

  useEffect(() => {
    if (secondsLeft === 0 && !finished) {
      handleSubmit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, finished]);

  if (!current) {
    return (
      <section className="screen quiz-layout">
        <div className="sf" style={{ padding: 24, textAlign: "center" }}>
          <p className="mut">Soal belum tersedia untuk sesi ini.</p>
          <button type="button" className="cta" onClick={onBack}>
            Kembali
          </button>
        </div>
      </section>
    );
  }

  const mm = Math.floor(secondsLeft / 60);
  const ss = secondsLeft % 60;
  const pct = Math.round(((idx + 1) / questions.length) * 100);
  const selected = answers[current.id];

  return (
    <section className="screen quiz-layout" aria-label={session.title}>
      {/* Top Bar */}
      <div
        className="sf"
        style={{
          padding: "10px 14px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
        }}
      >
        <button
          type="button"
          className="sf round"
          onClick={onBack}
          aria-label="Keluar sesi kuis"
        >
          <ArrowLeft className="i" />
        </button>

        <div style={{ textAlign: "center", minWidth: 0 }}>
          <strong style={{ display: "block", fontSize: 13.5, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {session.title}
          </strong>
          <span className="mut" style={{ fontSize: 11.5 }}>
            Soal {idx + 1} dari {questions.length}
          </span>
        </div>

        <span
          className="chip"
          style={{
            background: "var(--ctrl)",
            color: "var(--ink)",
            border: "1px solid var(--line-strong)",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          <Clock className="i" style={{ width: 13, height: 13 }} />
          {mm}:{ss < 10 ? `0${ss}` : ss}
        </span>
      </div>

      {/* Progress Hairline */}
      <div className="hair" style={{ margin: "12px 0", background: "var(--track)" }}>
        <i style={{ width: `${pct}%`, background: "var(--acc)" }} />
      </div>

      {/* Question Card */}
      <div className="sf" style={{ padding: 20, marginBottom: 14 }}>
        {current.passageText && (
          <div
            style={{
              padding: 14,
              borderRadius: 14,
              background: "var(--ctrl)",
              border: "1px solid var(--line)",
              marginBottom: 14,
              fontSize: "var(--quiz-opt-size)",
              lineHeight: 1.55,
            }}
          >
            {current.passageTitle && (
              <strong style={{ display: "block", marginBottom: 6 }}>
                {current.passageTitle}
              </strong>
            )}
            {current.passageText}
          </div>
        )}

        <div className="between" style={{ marginBottom: 10 }}>
          <span className="mut" style={{ fontSize: 12, fontWeight: 600 }}>
            {current.category || session.category}
          </span>
          <HelpCircle className="i mut" style={{ width: 15, height: 15 }} />
        </div>

        <p
          style={{
            margin: 0,
            fontSize: "var(--quiz-q-size)",
            fontWeight: 600,
            lineHeight: 1.48,
          }}
        >
          {current.question}
        </p>
      </div>

      {/* Answer Options */}
      <div style={{ display: "grid", gap: 10, marginBottom: 18 }}>
        {current.options.map((opt, optionIdx) => {
          const isPicked = selected === opt;
          const letter = String.fromCharCode(65 + optionIdx);
          return (
            <button
              key={opt}
              type="button"
              onClick={() =>
                setAnswers((prev) => ({
                  ...prev,
                  [current.id]: opt,
                }))
              }
              className="sf"
              style={{
                padding: "14px 16px",
                textAlign: "left",
                display: "flex",
                alignItems: "center",
                gap: 12,
                borderColor: isPicked ? "var(--ink)" : "var(--gbd)",
                background: isPicked ? "var(--accs)" : undefined,
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 9,
                  background: isPicked ? "var(--cta)" : "var(--ctrl)",
                  color: isPicked ? "var(--ctat)" : "var(--ink)",
                  display: "grid",
                  placeItems: "center",
                  fontSize: 12.5,
                  fontWeight: 700,
                  flex: "none",
                }}
              >
                {letter}
              </span>
              <span style={{ fontSize: "var(--quiz-opt-size)", lineHeight: 1.4 }}>
                {opt}
              </span>
            </button>
          );
        })}
      </div>

      {/* Navigation Footer */}
      <div className="between" style={{ gap: 10 }}>
        <button
          type="button"
          className="cta-soft"
          disabled={idx === 0}
          onClick={() => setIdx((p) => Math.max(0, p - 1))}
        >
          Sebelumnya
        </button>

        {idx < questions.length - 1 ? (
          <button
            type="button"
            className="cta"
            onClick={() => setIdx((p) => Math.min(questions.length - 1, p + 1))}
          >
            Berikutnya
          </button>
        ) : (
          <button
            type="button"
            className="cta"
            onClick={handleSubmit}
          >
            <span className="row" style={{ gap: 6, justifyContent: "center" }}>
              <CheckCircle2 className="i" style={{ width: 16, height: 16 }} />
              Selesai ({Object.keys(answers).length}/{questions.length})
            </span>
          </button>
        )}
      </div>

      {Object.keys(answers).length === questions.length && idx < questions.length - 1 && (
        <button
          type="button"
          className="cta-soft"
          style={{ marginTop: 10 }}
          onClick={handleSubmit}
        >
          <span className="row" style={{ gap: 6, justifyContent: "center" }}>
            <Flag className="i" style={{ width: 15, height: 15 }} />
            Kumpulkan Sekarang
          </span>
        </button>
      )}
    </section>
  );
};
