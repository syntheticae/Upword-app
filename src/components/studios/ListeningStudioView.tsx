import React, { useRef, useState } from "react";
import {
  Award,
  CheckCircle2,
  Eye,
  EyeOff,
  MessageSquareText,
  RotateCcw,
  XCircle,
} from "lucide-react";
import {
  estimateListeningBand,
  LISTENING_TRACKS,
  type ListeningTrack,
} from "../../data/listening-studio-data";
import { recordMistakes } from "../../lib/mistakeBankService";
import type { AttemptRecord } from "../../types";

interface ListeningStudioViewProps {
  onRecordAttempt?: (attempt: Omit<AttemptRecord, "id" | "created_at">) => void;
}

export const ListeningStudioView: React.FC<ListeningStudioViewProps> = ({
  onRecordAttempt,
}) => {
  const [selectedTrackId, setSelectedTrackId] = useState<string>(LISTENING_TRACKS[0].id);
  const [showTranscript, setShowTranscript] = useState(true);
  const [highlightedSegIdx, setHighlightedSegIdx] = useState<number | null>(null);
  const [notes, setNotes] = useState("");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const startedAtRef = useRef<number>(Date.now());

  const track: ListeningTrack =
    LISTENING_TRACKS.find((t) => t.id === selectedTrackId) || LISTENING_TRACKS[0];

  const handleSelectTrack = (id: string) => {
    setSelectedTrackId(id);
    setAnswers({});
    setSubmitted(false);
    setShowTranscript(true);
    setHighlightedSegIdx(null);
    setNotes("");
    startedAtRef.current = Date.now();
  };

  const answeredCount = track.questions.filter((q) => Boolean(answers[q.id])).length;
  const correctCount = track.questions.filter((q) => answers[q.id] === q.correctAnswer).length;
  const scorePct = Math.round((correctCount / Math.max(1, track.questions.length)) * 100);
  const bandLabel = estimateListeningBand(correctCount, track.questions.length, track.examStyle);

  const handleSubmit = () => {
    if (submitted) return;
    setSubmitted(true);
    setShowTranscript(true);

    const wrong = track.questions
      .filter((q) => answers[q.id] !== q.correctAnswer)
      .map((q) => ({
        id: q.id,
        sourceType: "quiz" as const,
        question: `[Dialog: ${track.title}] ${q.prompt}`,
        options: q.options,
        correctAnswer: q.correctAnswer,
        userAnswer: answers[q.id] || "(Tidak dijawab)",
        explanation: q.explanation,
        ruleCategory: `${track.sectionBadge} · ${q.skillTag}`,
      }));

    if (wrong.length > 0) recordMistakes(wrong);

    onRecordAttempt?.({
      attempt_type: "exercise",
      subject_category: `${track.sectionBadge} | ${track.title}`,
      score: scorePct,
      total_questions: track.questions.length,
      correct_answers: correctCount,
      time_taken_seconds: Math.max(20, Math.round((Date.now() - startedAtRef.current) / 1000)),
      band_or_cefr: bandLabel,
    });
  };

  return (
    <div style={{ display: "grid", gap: 14, paddingBottom: 28 }}>
      {/* Track Selector Chips */}
      <div className="chips-scroll" role="tablist" aria-label="Pilih skenario dialog">
        {LISTENING_TRACKS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === track.id}
            className={`chip-pill${item.id === track.id ? " on" : ""}`}
            style={{ minHeight: 38, padding: "0 13px", fontSize: 12 }}
            onClick={() => handleSelectTrack(item.id)}
          >
            {item.sectionBadge}
          </button>
        ))}
      </div>

      {/* Scenario Header Card */}
      <article className="sf" style={{ padding: 16, borderRadius: 22, display: "grid", gap: 10 }}>
        <div className="between" style={{ alignItems: "center", gap: 8 }}>
          <span className="chip" style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
            <MessageSquareText className="i" style={{ width: 12, height: 12 }} />
            {track.sectionBadge} · {track.cefrLevel}
          </span>
          <button
            type="button"
            className="chip-pill"
            style={{ minHeight: 34, padding: "0 11px", fontSize: 11.5 }}
            onClick={() => setShowTranscript((v) => !v)}
          >
            {showTranscript ? (
              <EyeOff className="i" style={{ width: 13, height: 13 }} />
            ) : (
              <Eye className="i" style={{ width: 13, height: 13 }} />
            )}
            <span>{showTranscript ? "Sembunyikan Teks" : "Lihat Teks"}</span>
          </button>
        </div>

        <div>
          <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, lineHeight: 1.25, color: "var(--ink)" }}>
            {track.title}
          </h2>
          <p className="mut" style={{ margin: "4px 0 0", fontSize: 12.5, lineHeight: 1.45 }}>
            {track.subtitle}
          </p>
        </div>
      </article>

      {/* Clean Dialogue Script */}
      {showTranscript && (
        <section className="sf" style={{ padding: 14, borderRadius: 22, display: "grid", gap: 8 }}>
          <span className="eyebrow">Transkrip Percakapan ({track.segments.length} giliran)</span>
          {track.segments.map((seg, idx) => (
            <div
              key={idx}
              id={`dialog-seg-${idx}`}
              style={{
                padding: "10px 12px",
                borderRadius: 14,
                background:
                  highlightedSegIdx === idx
                    ? "color-mix(in srgb, var(--ok) 12%, var(--ctrl))"
                    : "var(--ctrl)",
                border:
                  highlightedSegIdx === idx
                    ? "1px solid var(--ok)"
                    : "1px solid var(--line)",
              }}
            >
              <span className="mut" style={{ fontSize: 11, fontWeight: 700, display: "block", marginBottom: 3 }}>
                {idx + 1}. {seg.speaker}
              </span>
              <p style={{ margin: 0, fontSize: 13, lineHeight: 1.5, color: "var(--ink)" }}>
                {seg.text}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* Quick Scratchpad */}
      <div className="sf" style={{ padding: 14, borderRadius: 20 }}>
        <label
          htmlFor="mobile-listening-notes"
          className="eyebrow"
          style={{ display: "block", marginBottom: 6 }}
        >
          Catatan Cepat
        </label>
        <textarea
          id="mobile-listening-notes"
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Catat angka, waktu, atau detail penting dari dialog..."
          style={{
            width: "100%",
            background: "transparent",
            border: "none",
            outline: "none",
            fontSize: 13,
            color: "var(--ink)",
            resize: "none",
          }}
        />
      </div>

      {/* Result Summary Banner */}
      {submitted && (
        <div className="sol c-dune" style={{ padding: 16, display: "grid", gap: 6 }}>
          <div className="between" style={{ alignItems: "center" }}>
            <span className="chip" style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
              <Award className="i" style={{ width: 13, height: 13 }} />
              {bandLabel}
            </span>
            <strong style={{ fontSize: 18, color: "#ffffff" }}>{scorePct}%</strong>
          </div>
          <p style={{ margin: 0, fontSize: 12.5, color: "rgba(255,255,255,0.88)" }}>
            {correctCount}/{track.questions.length} benar. Ketuk &ldquo;Lihat Bukti&rdquo; pada tiap soal untuk menyorot giliran dialog terkait.
          </p>
        </div>
      )}

      {/* 5 Comprehension Questions */}
      <div style={{ display: "grid", gap: 12 }}>
        {track.questions.map((q) => {
          const picked = answers[q.id];
          const isRight = picked === q.correctAnswer;
          return (
            <div key={q.id} className="sf" style={{ padding: 15, borderRadius: 22, display: "grid", gap: 10 }}>
              <div>
                <span className="eyebrow" style={{ display: "block" }}>
                  Soal {q.questionNumber} · {q.skillTag}
                </span>
                <p style={{ margin: "4px 0 0", fontSize: 14, fontWeight: 700, lineHeight: 1.4, color: "var(--ink)" }}>
                  {q.prompt}
                </p>
              </div>

              <div style={{ display: "grid", gap: 7 }}>
                {q.options.map((opt, oIdx) => {
                  const isSel = picked === opt;
                  const isCorrectOpt = opt === q.correctAnswer;
                  let state = "";
                  if (submitted) {
                    if (isCorrectOpt) state = " ok";
                    else if (isSel) state = " no";
                  } else if (isSel) {
                    state = " sel";
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                      className={`opt${state}`}
                      style={{ marginBottom: 0 }}
                    >
                      <span className="badge">{String.fromCharCode(65 + oIdx)}</span>
                      <span style={{ flex: 1 }}>{opt}</span>
                      {submitted && isCorrectOpt && (
                        <CheckCircle2 className="i" style={{ width: 15, height: 15, color: "var(--ok)" }} />
                      )}
                      {submitted && isSel && !isCorrectOpt && (
                        <XCircle className="i" style={{ width: 15, height: 15, color: "var(--bad)" }} />
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="expl" style={{ marginTop: 4 }}>
                  <div className="between" style={{ alignItems: "center", marginBottom: 6, gap: 8 }}>
                    <strong style={{ fontSize: 12.5, color: isRight ? "var(--ok)" : "var(--bad)" }}>
                      {isRight ? "Tepat!" : `Kunci: ${q.correctAnswer}`}
                    </strong>
                    <button
                      type="button"
                      className="chip-pill"
                      style={{ minHeight: 32, padding: "0 10px", fontSize: 11 }}
                      onClick={() => {
                        setShowTranscript(true);
                        setHighlightedSegIdx(q.transcriptSegmentIndex);
                        window.setTimeout(() => {
                          document
                            .getElementById(`dialog-seg-${q.transcriptSegmentIndex}`)
                            ?.scrollIntoView({ behavior: "smooth", block: "center" });
                        }, 60);
                      }}
                    >
                      Lihat Bukti #{q.transcriptSegmentIndex + 1}
                    </button>
                  </div>
                  <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.45 }}>{q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!submitted ? (
        <button
          type="button"
          className="cta"
          disabled={answeredCount === 0}
          onClick={handleSubmit}
        >
          Kumpulkan Jawaban ({answeredCount}/{track.questions.length})
        </button>
      ) : (
        <button
          type="button"
          className="cta-soft"
          onClick={() => handleSelectTrack(track.id)}
        >
          <RotateCcw className="i" style={{ width: 15, height: 15 }} />
          <span>Ulangi Skenario Ini</span>
        </button>
      )}
    </div>
  );
};
