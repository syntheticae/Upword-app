import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flag,
  LayoutGrid,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import { playTextToSpeech } from "../services/speech";
import { triggerSelectionHaptic } from "../lib/haptics";
import { SheetPortal } from "../components/SheetPortal";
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
  const [lockedQuestions, setLockedQuestions] = useState<Record<string, boolean>>({});
  const [flagged, setFlagged] = useState<Set<number>>(new Set());
  const [instantCoach, setInstantCoach] = useState<boolean>(
    session.source !== "assessment",
  );
  const [navOpen, setNavOpen] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(
    session.timeLimitMinutes > 0 ? session.timeLimitMinutes * 60 : 0,
  );
  const [finished, setFinished] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const isTimed = session.timeLimitMinutes > 0;
  const questions = session.questions;
  const current = questions[idx];

  useEffect(() => {
    document.documentElement.setAttribute("data-quiz-font", fontSize);
  }, [fontSize]);

  useEffect(() => {
    if (!isTimed || finished || secondsLeft <= 0) return;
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
  }, [isTimed, finished, secondsLeft]);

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
    const taken = isTimed ? Math.max(1, totalSec - secondsLeft) : Math.max(15, questions.length * 18);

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
    if (isTimed && secondsLeft === 0 && !finished) {
      handleSubmit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isTimed, secondsLeft, finished]);

  if (!current) {
    return (
      <section className="screen screen-full quiz-layout">
        <div className="sf sol" style={{ padding: 24, textAlign: "center" }}>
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
  const pct = Math.round(((idx + 1) / Math.max(1, questions.length)) * 100);
  const selected = answers[current.id];
  const isLocked = Boolean(lockedQuestions[current.id]);
  const isFlagged = flagged.has(idx);
  const answeredCount = Object.keys(answers).length;
  const isCorrectNow =
    selected !== undefined &&
    selected.trim().toLowerCase() === current.correctAnswer.trim().toLowerCase();

  const handleSelectOption = (opt: string) => {
    if (instantCoach && isLocked) return;
    void triggerSelectionHaptic();
    setAnswers((prev) => ({ ...prev, [current.id]: opt }));
    if (instantCoach) {
      setLockedQuestions((prev) => ({ ...prev, [current.id]: true }));
    }
  };

  const handleToggleFlag = () => {
    void triggerSelectionHaptic();
    setFlagged((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const handleSpeak = (text: string, lang: "en-US" | "en-GB" = "en-US") => {
    setSpeaking(true);
    playTextToSpeech(text, {
      lang,
      rate: 0.92,
      onEnd: () => setSpeaking(false),
      onError: () => setSpeaking(false),
    });
  };

  return (
    <section className="screen screen-full quiz-layout" id="quiz" aria-label={session.title}>
      {/* Floating Top Bar (.qtop) */}
      <div className="qtop">
        <button
          type="button"
          className="glass round"
          onClick={onBack}
          aria-label="Keluar dari sesi"
        >
          <X className="i" />
        </button>

        <span className="glass pill" aria-label="Sisa waktu">
          <b className="dot" />
          <span>{isTimed ? `${mm}:${ss < 10 ? `0${ss}` : ss}` : "Santai"}</span>
        </span>

        <button
          type="button"
          className="glass round"
          onClick={() => setNavOpen(true)}
          aria-label="Buka peta nomor soal"
        >
          <LayoutGrid className="i" />
        </button>
      </div>

      {/* Mode Pelatih Instan + Audio Bar */}
      <div
        className="between"
        style={{ alignItems: "center", gap: 8, marginBottom: 12, flexWrap: "wrap" }}
      >
        {session.source !== "assessment" ? (
          <button
            type="button"
            className={`chip-pill${instantCoach ? " on" : ""}`}
            style={{ minHeight: 34, padding: "0 13px", fontSize: 12, display: "inline-flex", alignItems: "center", gap: 6 }}
            onClick={() => setInstantCoach((v) => !v)}
          >
            <Sparkles className="i" style={{ width: 13, height: 13 }} />
            <span>{instantCoach ? "Pelatih Instan: Aktif" : "Mode Ujian"}</span>
          </button>
        ) : (
          <span className="mut" style={{ fontSize: 12, fontWeight: 600 }}>
            Simulasi CBT Resmi
          </span>
        )}

        <div className="row" style={{ gap: 6 }}>
          <button
            type="button"
            className={`chip-pill${speaking ? " on" : ""}`}
            style={{ minHeight: 34, padding: "0 11px", fontSize: 12, display: "inline-flex", alignItems: "center", gap: 5 }}
            onClick={() => handleSpeak(current.question, "en-US")}
            aria-label="Dengarkan soal aksen Amerika"
          >
            <Volume2 className="i" style={{ width: 13, height: 13 }} />
            <span>US</span>
          </button>
          <button
            type="button"
            className="chip-pill"
            style={{ minHeight: 34, padding: "0 11px", fontSize: 12, display: "inline-flex", alignItems: "center", gap: 5 }}
            onClick={() => handleSpeak(current.question, "en-GB")}
            aria-label="Dengarkan soal aksen Inggris"
          >
            <Volume2 className="i" style={{ width: 13, height: 13 }} />
            <span>UK</span>
          </button>
        </div>
      </div>

      {/* Progress Hairline */}
      <div className="hair">
        <i style={{ width: `${pct}%` }} />
      </div>

      {/* Question Stage Liquid Glass Card (.q-stage) */}
      <div className="q-stage">
        <div className="qn">
          <span
            style={{
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {current.category || session.category} · {idx + 1} dari {questions.length}
          </span>

          <button
            type="button"
            className={`flag${isFlagged ? " on" : ""}`}
            onClick={handleToggleFlag}
            aria-pressed={isFlagged}
          >
            <Flag style={{ width: 13, height: 13 }} />
            <span>Ragu-ragu</span>
          </button>
        </div>

        {current.passageText && (
          <div
            style={{
              padding: 14,
              borderRadius: 18,
              background: "var(--ctrl)",
              border: "1px solid var(--line)",
              marginTop: 12,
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

        <p className="q">{current.question}</p>
      </div>

      {/* Rounded Liquid Glass Answer Options (.opt) */}
      <div>
        {current.options.map((opt, optionIdx) => {
          const isPicked = selected === opt;
          const isRightOption =
            opt.trim().toLowerCase() === current.correctAnswer.trim().toLowerCase();
          const letter = String.fromCharCode(65 + optionIdx);

          let stateClass = "";
          if (instantCoach && isLocked) {
            if (isRightOption) stateClass = " ok";
            else if (isPicked) stateClass = " no";
          } else if (isPicked) {
            stateClass = " sel";
          }

          return (
            <button
              key={`${current.id}-${optionIdx}`}
              type="button"
              onClick={() => handleSelectOption(opt)}
              aria-pressed={isPicked}
              className={`opt${stateClass}`}
            >
              <span className="badge">{letter}</span>
              <span style={{ flex: 1 }}>{opt}</span>
            </button>
          );
        })}
      </div>

      {/* Instant Coach Explanation Card (.expl) */}
      {instantCoach && isLocked && (
        <div className="expl" style={{ marginBottom: 14 }}>
          <div className="between" style={{ alignItems: "center", marginBottom: 6 }}>
            <strong
              style={{
                fontSize: 13.5,
                color: isCorrectNow ? "var(--ok)" : "var(--bad)",
              }}
            >
              {isCorrectNow
                ? "Tepat! Struktur & logika bahasa sudah pas."
                : `Jawaban tepat: ${current.correctAnswer}`}
            </strong>
            <button
              type="button"
              className="chip-pill"
              style={{ minHeight: 28, padding: "0 10px", fontSize: 11, display: "inline-flex", alignItems: "center", gap: 4 }}
              onClick={() => handleSpeak(current.correctAnswer, "en-US")}
            >
              <Volume2 className="i" style={{ width: 12, height: 12 }} />
              <span>Dengar</span>
            </button>
          </div>
          {current.explanation && (
            <p style={{ margin: 0, color: "var(--ink)", opacity: 0.9 }}>
              {current.explanation}
            </p>
          )}
        </div>
      )}

      {/* Bottom Navigation Row */}
      <div className="two" style={{ marginTop: 14 }}>
        <button
          type="button"
          className="cta-soft"
          disabled={idx === 0}
          onClick={() => setIdx((p) => Math.max(0, p - 1))}
        >
          <ChevronLeft className="i" style={{ width: 16, height: 16 }} />
          <span>Sebelumnya</span>
        </button>

        {idx < questions.length - 1 ? (
          <button
            type="button"
            className="cta"
            style={{ marginTop: 0 }}
            onClick={() => setIdx((p) => Math.min(questions.length - 1, p + 1))}
          >
            <span>Selanjutnya</span>
            <ChevronRight className="i" style={{ width: 16, height: 16 }} />
          </button>
        ) : (
          <button
            type="button"
            className="cta"
            style={{ marginTop: 0 }}
            onClick={handleSubmit}
          >
            <CheckCircle2 className="i" style={{ width: 16, height: 16 }} />
            <span>Selesaikan Sesi</span>
          </button>
        )}
      </div>

      {/* Bottom Sheet Question Navigator (.shade > .sheet > .grid-num) */}
      {navOpen && (
        <SheetPortal>
          <div
            className="shade"
            onClick={() => setNavOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Peta nomor soal"
          >
            <div className="sheet" onClick={(e) => e.stopPropagation()}>
              <div className="sheet-handle" aria-hidden="true" />
              <div className="between" style={{ alignItems: "center" }}>
                <div>
                  <span className="mut" style={{ fontSize: 12, fontWeight: 600 }}>
                    Navigasi Cepat
                  </span>
                  <h2 style={{ margin: "2px 0 0", fontSize: 20, fontWeight: 600 }}>
                    {answeredCount}/{questions.length} Soal Terjawab
                  </h2>
                </div>
                <button
                  type="button"
                  className="sf round"
                  onClick={() => setNavOpen(false)}
                  aria-label="Tutup peta soal"
                >
                  <X className="i" />
                </button>
              </div>

              <div className="sheet-stats">
                <span className="sheet-stat-pill">
                  <span className="quiz-status-dot quiz-status-glass is-green" />
                  Terjawab ({answeredCount})
                </span>
                <span className="sheet-stat-pill">
                  <span className="quiz-status-dot quiz-flag-dot" />
                  Ragu-ragu ({flagged.size})
                </span>
              </div>

              <div className="grid-num">
                {questions.map((q, qIndex) => {
                  const hasAnswer = Boolean(answers[q.id]);
                  const isCurrent = qIndex === idx;
                  const isMarked = flagged.has(qIndex);
                  return (
                    <button
                      key={q.id}
                      type="button"
                      className={`quiz-status-glass${hasAnswer ? " is-green" : ""}${isCurrent ? " cur" : ""}${isMarked ? " flg" : ""}`}
                      onClick={() => {
                        setIdx(qIndex);
                        setNavOpen(false);
                      }}
                    >
                      {qIndex + 1}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                className="cta"
                onClick={() => {
                  setNavOpen(false);
                  handleSubmit();
                }}
              >
                Kumpulkan &amp; Lihat Pembahasan
              </button>
            </div>
          </div>
        </SheetPortal>
      )}
    </section>
  );
};
