import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Award,
  CheckCircle2,
  Eye,
  EyeOff,
  Headphones,
  Play,
  RotateCcw,
  Square,
  Volume2,
  XCircle,
} from "lucide-react";
import {
  estimateListeningBand,
  LISTENING_TRACKS,
  type ListeningTrack,
} from "../../data/listening-studio-data";
import { playDialogueSequence, stopTextToSpeech } from "../../services/speech";
import { recordMistakes } from "../../lib/mistakeBankService";
import type { AttemptRecord } from "../../types";

interface ListeningStudioViewProps {
  onRecordAttempt?: (attempt: Omit<AttemptRecord, "id" | "created_at">) => void;
}

export const ListeningStudioView: React.FC<ListeningStudioViewProps> = ({
  onRecordAttempt,
}) => {
  const [selectedTrackId, setSelectedTrackId] = useState<string>(LISTENING_TRACKS[0].id);
  const [cbtExamMode, setCbtExamMode] = useState<boolean>(false);
  const [speed, setSpeed] = useState<0.85 | 1 | 1.1>(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeSegIdx, setActiveSegIdx] = useState<number | null>(null);
  const [cbtPlayedOnce, setCbtPlayedOnce] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [notes, setNotes] = useState("");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const cancelAudioRef = useRef<(() => void) | null>(null);
  const startedAtRef = useRef<number>(Date.now());

  const track: ListeningTrack =
    LISTENING_TRACKS.find((t) => t.id === selectedTrackId) || LISTENING_TRACKS[0];

  const stopAudio = useCallback(() => {
    cancelAudioRef.current?.();
    cancelAudioRef.current = null;
    stopTextToSpeech();
    setIsPlaying(false);
    setActiveSegIdx(null);
  }, []);

  useEffect(() => {
    return () => stopAudio();
  }, [stopAudio]);

  const handleSelectTrack = (id: string) => {
    stopAudio();
    setSelectedTrackId(id);
    setAnswers({});
    setSubmitted(false);
    setCbtPlayedOnce(false);
    setShowTranscript(false);
    setNotes("");
    startedAtRef.current = Date.now();
  };

  const handlePlayFrom = (startIndex = 0) => {
    if (cbtExamMode && cbtPlayedOnce && !submitted) return;
    stopAudio();
    setIsPlaying(true);
    if (cbtExamMode && startIndex === 0) setCbtPlayedOnce(true);
    cancelAudioRef.current = playDialogueSequence(track.segments, {
      rateMultiplier: speed,
      startIndex,
      onSegmentChange: (idx) => setActiveSegIdx(idx),
      onComplete: () => {
        setIsPlaying(false);
        setActiveSegIdx(null);
      },
      onError: () => {
        setIsPlaying(false);
        setActiveSegIdx(null);
      },
    });
  };

  const answeredCount = track.questions.filter((q) => Boolean(answers[q.id])).length;
  const correctCount = track.questions.filter((q) => answers[q.id] === q.correctAnswer).length;
  const scorePct = Math.round((correctCount / Math.max(1, track.questions.length)) * 100);
  const bandLabel = estimateListeningBand(correctCount, track.questions.length, track.examStyle);

  const handleSubmit = () => {
    if (submitted) return;
    stopAudio();
    setSubmitted(true);
    setShowTranscript(true);

    const wrong = track.questions
      .filter((q) => answers[q.id] !== q.correctAnswer)
      .map((q) => ({
        id: q.id,
        sourceType: "quiz" as const,
        question: `[Listening: ${track.title}] ${q.prompt}`,
        options: q.options,
        correctAnswer: q.correctAnswer,
        userAnswer: answers[q.id] || "(Tidak dijawab)",
        explanation: q.explanation,
        ruleCategory: `${track.sectionBadge} · ${q.skillTag}`,
      }));

    if (wrong.length > 0) recordMistakes(wrong);

    onRecordAttempt?.({
      attempt_type: cbtExamMode ? "assessment" : "exercise",
      subject_category: `${track.sectionBadge} | ${track.title}`,
      score: scorePct,
      total_questions: track.questions.length,
      correct_answers: correctCount,
      time_taken_seconds: Math.max(20, Math.round((Date.now() - startedAtRef.current) / 1000)),
      band_or_cefr: bandLabel,
    });
  };

  const isDarkCard = track.tone === "c-crimson";
  const canRevealTranscript = submitted || (!cbtExamMode && showTranscript);

  return (
    <div style={{ display: "grid", gap: 14, paddingBottom: 28 }}>
      {/* Track Selector Chips */}
      <div className="chips-scroll" role="tablist" aria-label="Pilih track listening">
        {LISTENING_TRACKS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === track.id}
            className={`chip-pill${item.id === track.id ? " on" : ""}`}
            style={{ minHeight: 40, padding: "0 13px", fontSize: 12 }}
            onClick={() => handleSelectTrack(item.id)}
          >
            {item.sectionBadge}
          </button>
        ))}
      </div>

      {/* Mode & Speed Switchers */}
      <div className="between" style={{ gap: 8, flexWrap: "wrap" }}>
        <div className="apple-segmented-track">
          <button
            type="button"
            onClick={() => {
              setCbtExamMode(false);
              setCbtPlayedOnce(false);
            }}
            className={`apple-segmented-btn${!cbtExamMode ? " apple-segmented-btn-active" : ""}`}
          >
            Latihan
          </button>
          <button
            type="button"
            onClick={() => {
              stopAudio();
              setCbtExamMode(true);
              setShowTranscript(false);
              setCbtPlayedOnce(false);
            }}
            className={`apple-segmented-btn${cbtExamMode ? " apple-segmented-btn-active" : ""}`}
          >
            CBT 1x Putar
          </button>
        </div>

        {!cbtExamMode && (
          <div className="apple-segmented-track">
            {([0.85, 1, 1.1] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setSpeed(r)}
                className={`apple-segmented-btn${speed === r ? " apple-segmented-btn-active" : ""}`}
              >
                {r}x
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Audio Deck Hero Card */}
      <div className={`sol ${track.tone}`} style={{ padding: 16, display: "grid", gap: 12 }}>
        <div className="between" style={{ alignItems: "center", gap: 8 }}>
          <span className="chip" style={{ fontSize: 10.5, padding: "4px 9px", display: "inline-flex", alignItems: "center", gap: 5 }}>
            <Headphones className="i" style={{ width: 12, height: 12 }} />
            {track.sectionBadge} · {track.cefrLevel}
          </span>
          <span className="chip" style={{ fontSize: 10.5, padding: "4px 9px" }}>
            {track.segments.length} giliran
          </span>
        </div>

        <div>
          <strong style={{ display: "block", fontSize: 17, lineHeight: 1.25 }}>
            {track.title}
          </strong>
          <p style={{ margin: "4px 0 0", fontSize: 12.5, lineHeight: 1.4, opacity: 0.9 }}>
            {track.subtitle}
          </p>
        </div>

        <div style={{ fontSize: 11.5, fontWeight: 700, opacity: 0.9 }}>
          {isPlaying && activeSegIdx !== null
            ? `Memutar: ${track.segments[activeSegIdx]?.speaker} (${activeSegIdx + 1}/${track.segments.length})`
            : cbtExamMode && cbtPlayedOnce && !submitted
              ? "Audio CBT sudah diputar 1x."
              : "Ketuk Putar untuk memulai rekaman audio"}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: !cbtExamMode ? "1fr 1fr" : "1fr", gap: 8 }}>
          {!isPlaying ? (
            <button
              type="button"
              disabled={cbtExamMode && cbtPlayedOnce && !submitted}
              onClick={() => handlePlayFrom(0)}
              style={{
                minHeight: 44,
                borderRadius: 999,
                border: "none",
                background: isDarkCard ? "#ffffff" : "#111114",
                color: isDarkCard ? "#0b0b0d" : "#ffffff",
                fontSize: 12.5,
                fontWeight: 700,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                cursor: "pointer",
                opacity: cbtExamMode && cbtPlayedOnce && !submitted ? 0.45 : 1,
              }}
            >
              <Play className="i" style={{ width: 14, height: 14 }} />
              <span>{cbtExamMode ? "Putar CBT (1x)" : "Putar Audio"}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={stopAudio}
              style={{
                minHeight: 44,
                borderRadius: 999,
                border: "none",
                background: isDarkCard ? "#ffffff" : "#111114",
                color: isDarkCard ? "#0b0b0d" : "#ffffff",
                fontSize: 12.5,
                fontWeight: 700,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                cursor: "pointer",
              }}
            >
              <Square className="i" style={{ width: 14, height: 14 }} />
              <span>Stop Audio</span>
            </button>
          )}

          {!cbtExamMode && (
            <button
              type="button"
              onClick={() => setShowTranscript((v) => !v)}
              style={{
                minHeight: 44,
                borderRadius: 999,
                border: isDarkCard
                  ? "1px solid rgba(255,255,255,0.28)"
                  : "1px solid rgba(0,0,0,0.14)",
                background: isDarkCard ? "rgba(0,0,0,0.25)" : "rgba(255,255,255,0.42)",
                color: "inherit",
                fontSize: 12.5,
                fontWeight: 700,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                cursor: "pointer",
              }}
            >
              {showTranscript ? (
                <EyeOff className="i" style={{ width: 14, height: 14 }} />
              ) : (
                <Eye className="i" style={{ width: 14, height: 14 }} />
              )}
              <span>{showTranscript ? "Tutup Teks" : "Transkrip"}</span>
            </button>
          )}
        </div>
      </div>

      {/* Scratchpad */}
      <div className="sf sol" style={{ padding: 14 }}>
        <label
          htmlFor="mobile-listening-notes"
          className="mut"
          style={{ fontSize: 11, fontWeight: 700, display: "block", marginBottom: 6 }}
        >
          CATATAN CEPAT SAMBIL MENDENGAR
        </label>
        <textarea
          id="mobile-listening-notes"
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Catat angka, jam, atau revisi pembicara..."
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

      {/* Interactive Transcript */}
      {canRevealTranscript && (
        <div className="sf sol" style={{ padding: 14, display: "grid", gap: 8 }}>
          <strong style={{ fontSize: 13 }}>Transkrip Interaktif (Ketuk untuk putar)</strong>
          {track.segments.map((seg, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handlePlayFrom(idx)}
              style={{
                textAlign: "left",
                padding: 11,
                borderRadius: 14,
                background: activeSegIdx === idx ? "rgba(184,29,24,0.12)" : "var(--ctrl)",
                border: activeSegIdx === idx ? "1px solid var(--acc)" : "1px solid var(--line)",
                color: "var(--ink)",
                cursor: "pointer",
              }}
            >
              <div className="between" style={{ marginBottom: 3 }}>
                <span className="mut" style={{ fontSize: 10.5, fontWeight: 700 }}>
                  {seg.speaker}
                </span>
                <Volume2 className="i mut" style={{ width: 13, height: 13 }} />
              </div>
              <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.45 }}>{seg.text}</p>
            </button>
          ))}
        </div>
      )}

      {/* Result Summary Banner */}
      {submitted && (
        <div className="sol c-dune" style={{ padding: 16, display: "grid", gap: 8 }}>
          <div className="between" style={{ alignItems: "center" }}>
            <span className="chip" style={{ fontSize: 11, display: "inline-flex", alignItems: "center", gap: 5 }}>
              <Award className="i" style={{ width: 13, height: 13 }} />
              {bandLabel}
            </span>
            <strong style={{ fontSize: 18 }}>{scorePct}%</strong>
          </div>
          <p style={{ margin: 0, fontSize: 12.5, opacity: 0.9 }}>
            {correctCount}/{track.questions.length} benar. Ketuk "Dengar Bukti" pada tiap soal untuk mengecek ucapan aslinya.
          </p>
        </div>
      )}

      {/* 5 Questions */}
      <div style={{ display: "grid", gap: 12 }}>
        {track.questions.map((q) => {
          const picked = answers[q.id];
          const isRight = picked === q.correctAnswer;
          return (
            <div key={q.id} className="sf sol" style={{ padding: 15, display: "grid", gap: 10 }}>
              <div>
                <span className="mut" style={{ fontSize: 10.5, fontWeight: 700, textTransform: "uppercase" }}>
                  Soal {q.questionNumber} · {q.skillTag}
                </span>
                <p style={{ margin: "4px 0 0", fontSize: 14, fontWeight: 700, lineHeight: 1.4 }}>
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
                  <div className="between" style={{ alignItems: "center", marginBottom: 6 }}>
                    <strong style={{ fontSize: 12.5, color: isRight ? "var(--ok)" : "var(--bad)" }}>
                      {isRight ? "Tepat!" : `Kunci: ${q.correctAnswer}`}
                    </strong>
                    <button
                      type="button"
                      className="chip-pill"
                      style={{ minHeight: 34, padding: "0 10px", fontSize: 11, display: "inline-flex", alignItems: "center", gap: 4 }}
                      onClick={() => handlePlayFrom(q.transcriptSegmentIndex)}
                    >
                      <Volume2 className="i" style={{ width: 12, height: 12 }} />
                      <span>Dengar Bukti</span>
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
          <span>Ulangi Track Ini</span>
        </button>
      )}
    </div>
  );
};
