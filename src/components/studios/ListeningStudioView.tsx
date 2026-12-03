import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Award,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Headphones,
  Lock,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  XCircle,
} from "lucide-react";
import {
  estimateListeningBand,
  LISTENING_TRACKS,
  type ListeningTrack,
} from "../../data/listening-studio-data";
import { LISTENING_AUDIO_MANIFEST } from "../../data/listening-audio-manifest";
import { recordMistakes } from "../../lib/mistakeBankService";
import { shuffleQuestionOptionsWithSeed } from "../../lib/optionShuffle";
import { useScrollToTop } from "../../lib/scroll";
import type { AttemptRecord } from "../../types";

interface ListeningStudioViewProps {
  onRecordAttempt?: (attempt: Omit<AttemptRecord, "id" | "created_at">) => void;
}

function formatClock(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const whole = Math.floor(sec);
  const m = Math.floor(whole / 60);
  const s = whole % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export const ListeningStudioView: React.FC<ListeningStudioViewProps> = ({
  onRecordAttempt,
}) => {
  const [selectedTrackId, setSelectedTrackId] = useState<string>(LISTENING_TRACKS[0].id);
  useScrollToTop([selectedTrackId]);
  const [cbtExamMode, setCbtExamMode] = useState(false);
  const [cbtPlayedOnce, setCbtPlayedOnce] = useState(false);
  const [cbtReviewSecLeft, setCbtReviewSecLeft] = useState<number | null>(null);
  const [speed, setSpeed] = useState<0.85 | 1 | 1.15>(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState<number>(
    LISTENING_AUDIO_MANIFEST[LISTENING_TRACKS[0].id]?.durationSec ?? 60,
  );
  const [audioError, setAudioError] = useState<string | null>(null);
  const [showTranscript, setShowTranscript] = useState(false);
  const [highlightedSegIdx, setHighlightedSegIdx] = useState<number | null>(null);
  const [notes, setNotes] = useState("");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [attemptSeed, setAttemptSeed] = useState<number>(() => Date.now());

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const startedAtRef = useRef<number>(Date.now());
  const handleSubmitRef = useRef<() => void>(() => {});

  const track: ListeningTrack =
    LISTENING_TRACKS.find((t) => t.id === selectedTrackId) || LISTENING_TRACKS[0];
  const sessionQuestions = useMemo(
    () => track.questions.map((q) => shuffleQuestionOptionsWithSeed(q, attemptSeed)),
    [track, attemptSeed],
  );
  const audioMeta = LISTENING_AUDIO_MANIFEST[track.id];
  const cbtAttemptLocked = cbtExamMode && cbtPlayedOnce && !submitted;

  const stopAudio = useCallback(() => {
    const el = audioRef.current;
    if (el) {
      el.pause();
      el.currentTime = 0;
    }
    setIsPlaying(false);
    setCurrentTime(0);
  }, []);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.playbackRate = speed;
  }, [speed, track.id]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
    };
  }, []);

  const handleSelectTrack = (id: string) => {
    stopAudio();
    setSelectedTrackId(id);
    setAnswers({});
    setSubmitted(false);
    setAttemptSeed((s) => s + 1);
    setCbtPlayedOnce(false);
    setCbtReviewSecLeft(null);
    setShowTranscript(false);
    setHighlightedSegIdx(null);
    setAudioError(null);
    setNotes("");
    setDuration(LISTENING_AUDIO_MANIFEST[id]?.durationSec ?? 60);
    startedAtRef.current = Date.now();
  };

  const togglePlayPause = async () => {
    const el = audioRef.current;
    if (!el) return;
    setAudioError(null);

    if (isPlaying) {
      // Authentic CBT single-play disables pause mid-track to avoid lockout
      if (cbtExamMode && !submitted) return;
      el.pause();
      setIsPlaying(false);
      return;
    }

    if (cbtExamMode && cbtPlayedOnce && !submitted) return;
    const isFreshCbtPlay = cbtExamMode && !cbtPlayedOnce && !submitted;
    if (isFreshCbtPlay) {
      el.currentTime = 0;
    }

    el.playbackRate = speed;
    try {
      await el.play();
      if (isFreshCbtPlay) {
        setCbtPlayedOnce(true);
        setCbtReviewSecLeft(null);
      }
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setAudioError("Audio belum siap diputar. Ketuk tombol Putar sekali lagi.");
    }
  };

  const seekTo = async (targetSec: number, autoPlay = false) => {
    const el = audioRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(duration || audioMeta?.durationSec || 60, targetSec));
    el.currentTime = clamped;
    setCurrentTime(clamped);
    if (autoPlay) {
      el.playbackRate = speed;
      try {
        await el.play();
        setIsPlaying(true);
        setAudioError(null);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const playSegment = (segIdx: number) => {
    if (cbtExamMode && !submitted) return;
    const timing = audioMeta?.segments.find((s) => s.index === segIdx);
    setHighlightedSegIdx(segIdx);
    if (timing) {
      void seekTo(timing.startSec, true);
    }
  };

  const handleTimeUpdate = () => {
    const el = audioRef.current;
    if (!el) return;
    const t = el.currentTime;
    setCurrentTime(t);
    if (audioMeta) {
      const seg = audioMeta.segments.find((s) => t >= s.startSec - 0.08 && t <= s.endSec + 0.35);
      if (seg && seg.index !== highlightedSegIdx) {
        setHighlightedSegIdx(seg.index);
      }
    }
  };

  const answeredCount = sessionQuestions.filter((q) => Boolean(answers[q.id])).length;
  const correctCount = sessionQuestions.filter((q) => answers[q.id] === q.correctAnswer).length;
  const scorePct = Math.round((correctCount / Math.max(1, sessionQuestions.length)) * 100);
  const bandLabel = estimateListeningBand(correctCount, sessionQuestions.length, track.examStyle);
  const canRevealTranscript = submitted || (!cbtExamMode && showTranscript);

  const handleSubmit = () => {
    if (submitted) return;
    audioRef.current?.pause();
    setIsPlaying(false);
    setCbtReviewSecLeft(null);
    setSubmitted(true);
    setShowTranscript(true);

    const wrong = sessionQuestions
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
      total_questions: sessionQuestions.length,
      correct_answers: correctCount,
      time_taken_seconds: Math.max(20, Math.round((Date.now() - startedAtRef.current) / 1000)),
      band_or_cefr: bandLabel,
    });
  };

  handleSubmitRef.current = handleSubmit;

  // Authentic 2-minute (120s) post-audio review countdown timer for IELTS CBT tracks
  const reviewTimerActive = cbtReviewSecLeft !== null && cbtReviewSecLeft > 0 && !submitted;
  useEffect(() => {
    if (!reviewTimerActive) return;
    const id = window.setInterval(() => {
      setCbtReviewSecLeft((prev) => {
        if (prev === null) return null;
        return prev <= 1 ? 0 : prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [reviewTimerActive]);

  useEffect(() => {
    if (cbtReviewSecLeft === 0 && !submitted) {
      handleSubmitRef.current();
    }
  }, [cbtReviewSecLeft, submitted]);

  const activeSpeaker =
    highlightedSegIdx !== null ? track.segments[highlightedSegIdx]?.speaker : null;

  return (
    <div
      className="module-reader-root"
      data-phase-tone={track.tone}
      style={{ display: "grid", gap: 14, paddingBottom: 28 }}
    >
      {/* Hidden Real HTML5 Audio Element (100% offline Neural Studio MP3) */}
      <audio
        ref={audioRef}
        key={track.id}
        src={audioMeta?.src}
        preload="metadata"
        playsInline
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 0) setDuration(d);
        }}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => {
          setIsPlaying(false);
          setHighlightedSegIdx(null);
          if (cbtExamMode && !submitted && track.examStyle === "ielts") {
            setCbtReviewSecLeft(120);
          }
        }}
        onError={() => {
          setIsPlaying(false);
          setAudioError("Gagal memuat file audio. Coba pilih ulang track ini.");
        }}
      />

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

      {/* Mode Switcher: Latihan vs CBT 1x Putar */}
      <div className="between" style={{ alignItems: "center", gap: 8, flexWrap: "wrap" }}>
        <div className="apple-segmented-track" role="group" aria-label="Mode latihan listening">
          <button
            type="button"
            disabled={cbtAttemptLocked}
            title={
              cbtAttemptLocked
                ? "Terkunci selama simulasi CBT berlangsung hingga jawaban dikumpulkan"
                : undefined
            }
            onClick={() => {
              if (cbtAttemptLocked) return;
              setCbtExamMode(false);
              setCbtPlayedOnce(false);
              setCbtReviewSecLeft(null);
            }}
            className={`apple-segmented-btn${!cbtExamMode ? " apple-segmented-btn-active" : ""}`}
            style={{ opacity: cbtAttemptLocked ? 0.45 : 1 }}
          >
            Latihan
          </button>
          <button
            type="button"
            disabled={cbtAttemptLocked}
            onClick={() => {
              if (cbtAttemptLocked) return;
              stopAudio();
              setCbtExamMode(true);
              setShowTranscript(false);
              setCbtPlayedOnce(false);
              setCbtReviewSecLeft(null);
            }}
            className={`apple-segmented-btn${cbtExamMode ? " apple-segmented-btn-active" : ""}`}
            style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
          >
            {cbtAttemptLocked && <Lock className="i" style={{ width: 12, height: 12 }} />}
            <span>CBT (1x Putar)</span>
          </button>
        </div>

        {cbtAttemptLocked ? (
          <span
            className="chip-pill"
            style={{
              minHeight: 32,
              padding: "0 11px",
              fontSize: 11,
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
            }}
          >
            <Lock className="i" style={{ width: 12, height: 12 }} />
            <span>Mode CBT terkunci hingga kumpulkan</span>
          </span>
        ) : (
          !cbtExamMode && (
            <div className="apple-segmented-track" role="group" aria-label="Kecepatan audio">
              {([0.85, 1, 1.15] as const).map((r) => (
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
          )
        )}
      </div>

      {/* Signature Gradient Glass Studio Audio Player Card */}
      <article className={`sol ${track.tone}`} style={{ padding: 18, borderRadius: 24, display: "grid", gap: 12 }}>
        <div className="between" style={{ alignItems: "center", gap: 8 }}>
          <span className="chip" style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11 }}>
            <Headphones className="i" style={{ width: 12.5, height: 12.5 }} />
            <span>
              {track.formatLabel} · {track.cefrLevel}
            </span>
          </span>
          <span style={{ fontSize: 11.5, fontWeight: 700, color: "rgba(255,255,255,0.85)", fontVariantNumeric: "tabular-nums" }}>
            {formatClock(currentTime)} / {formatClock(duration)}
          </span>
        </div>

        <div>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, lineHeight: 1.24, color: "#ffffff" }}>
            {track.title}
          </h2>
          <p style={{ margin: "4px 0 0", fontSize: 12.5, lineHeight: 1.45, color: "rgba(255,255,255,0.84)" }}>
            {track.subtitle}
          </p>
        </div>

        {/* Live Speaker Indicator & Scrub Timeline */}
        <div style={{ display: "grid", gap: 6 }}>
          <div style={{ fontSize: 11.5, fontWeight: 600, color: "rgba(255,255,255,0.88)" }}>
            {isPlaying && activeSpeaker
              ? `Berbicara: ${activeSpeaker} (${(highlightedSegIdx ?? 0) + 1}/${track.segments.length})`
              : cbtExamMode && cbtPlayedOnce && !submitted
                ? "Audio CBT sudah diputar 1x · kumpulkan jawaban untuk membuka transkrip"
                : "Audio Neural Studio siap diputar offline"}
          </div>
          <input
            type="range"
            min={0}
            max={Math.max(1, duration)}
            step={0.1}
            value={Math.min(currentTime, duration || 1)}
            disabled={cbtExamMode && !submitted}
            onChange={(e) => void seekTo(Number(e.target.value), false)}
            aria-label="Posisi waktu audio"
            style={{
              width: "100%",
              accentColor: "#ffffff",
              height: 4,
              cursor: cbtExamMode && !submitted ? "not-allowed" : "pointer",
            }}
          />
        </div>

        {audioError && (
          <p style={{ margin: 0, fontSize: 12, color: "#ffd6ea", fontWeight: 600 }}>{audioError}</p>
        )}

        {cbtReviewSecLeft !== null && !submitted && (
          <div
            role="status"
            style={{
              padding: "10px 12px",
              borderRadius: 14,
              border:
                cbtReviewSecLeft <= 30
                  ? "1px solid rgba(251,113,133,0.65)"
                  : "1px solid rgba(255,255,255,0.24)",
              background:
                cbtReviewSecLeft <= 30 ? "rgba(255,255,255,0.22)" : "rgba(0,0,0,0.24)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
              color: "#ffffff",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <Clock className="i" style={{ width: 14, height: 14 }} />
              <span>Waktu Cek Jawaban IELTS CBT (2 Menit)</span>
            </span>
            <span style={{ fontVariantNumeric: "tabular-nums", fontSize: 13.5 }}>
              {formatClock(cbtReviewSecLeft)}
            </span>
          </div>
        )}

        {/* Primary Playback Controls */}
        <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
          {cbtExamMode && !submitted && isPlaying ? (
            <button
              type="button"
              disabled
              aria-label="Audio CBT sedang diputar tanpa jeda"
              style={{
                minHeight: 38,
                padding: "0 14px",
                borderRadius: 999,
                border: "none",
                background: "#ffffff",
                color: "#09090b",
                fontSize: 12,
                fontWeight: 700,
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                opacity: 0.82,
              }}
            >
              <Headphones className="i" style={{ width: 14, height: 14 }} />
              <span>Sedang Memutar CBT (Tanpa Jeda)</span>
            </button>
          ) : (
            <button
              type="button"
              disabled={cbtExamMode && cbtPlayedOnce && !isPlaying && !submitted}
              onClick={() => void togglePlayPause()}
              style={{
                minHeight: 38,
                padding: "0 14px",
                borderRadius: 999,
                border: "none",
                background: "#ffffff",
                color: "#09090b",
                fontSize: 12.5,
                fontWeight: 700,
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                opacity: cbtExamMode && cbtPlayedOnce && !isPlaying && !submitted ? 0.45 : 1,
              }}
            >
              {isPlaying ? (
                <>
                  <Pause className="i" style={{ width: 14, height: 14 }} />
                  <span>Jeda</span>
                </>
              ) : (
                <>
                  <Play className="i" style={{ width: 14, height: 14 }} />
                  <span>
                    {cbtExamMode && cbtPlayedOnce && !submitted
                      ? "Audio CBT Selesai (1x Putar)"
                      : cbtExamMode
                        ? "Putar Audio CBT (1x)"
                        : currentTime > 0.5
                          ? "Lanjut"
                          : "Putar"}
                  </span>
                </>
              )}
            </button>
          )}

          {!cbtExamMode && (
            <>
              <button
                type="button"
                onClick={() => void seekTo(currentTime - 5, isPlaying)}
                aria-label="Mundur 5 detik"
                style={{
                  minHeight: 38,
                  padding: "0 9px",
                  borderRadius: 999,
                  border: "1px solid rgba(255,255,255,0.22)",
                  background: "rgba(0,0,0,0.24)",
                  color: "#ffffff",
                  fontSize: 11.5,
                  fontWeight: 700,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 3,
                }}
              >
                <RotateCcw className="i" style={{ width: 12, height: 12 }} />
                <span>-5d</span>
              </button>
              <button
                type="button"
                onClick={() => void seekTo(currentTime + 5, isPlaying)}
                aria-label="Maju 5 detik"
                style={{
                  minHeight: 38,
                  padding: "0 9px",
                  borderRadius: 999,
                  border: "1px solid rgba(255,255,255,0.22)",
                  background: "rgba(0,0,0,0.24)",
                  color: "#ffffff",
                  fontSize: 11.5,
                  fontWeight: 700,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 3,
                }}
              >
                <RotateCw className="i" style={{ width: 12, height: 12 }} />
                <span>+5d</span>
              </button>
              <button
                type="button"
                onClick={() => setShowTranscript((v) => !v)}
                style={{
                  minHeight: 38,
                  padding: "0 11px",
                  borderRadius: 999,
                  border: "1px solid rgba(255,255,255,0.22)",
                  background: "rgba(0,0,0,0.24)",
                  color: "#ffffff",
                  fontSize: 11.5,
                  fontWeight: 700,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  marginLeft: "auto",
                }}
              >
                {showTranscript ? (
                  <EyeOff className="i" style={{ width: 13, height: 13 }} />
                ) : (
                  <Eye className="i" style={{ width: 13, height: 13 }} />
                )}
                <span>{showTranscript ? "Tutup" : "Transkrip"}</span>
              </button>
            </>
          )}
        </div>
      </article>

      {/* Interactive Synced Dialogue Transcript */}
      {canRevealTranscript && (
        <section className="sf" style={{ padding: 14, borderRadius: 22, display: "grid", gap: 8 }}>
          <div className="between" style={{ alignItems: "center" }}>
            <span className="eyebrow" style={{ margin: 0 }}>
              Transkrip ({track.segments.length} giliran)
            </span>
            <span className="mut" style={{ fontSize: 11, fontWeight: 600 }}>
              Ketuk baris untuk putar
            </span>
          </div>
          {track.segments.map((seg, idx) => {
            const isActive = highlightedSegIdx === idx;
            const timing = audioMeta?.segments.find((s) => s.index === idx);
            return (
              <button
                key={idx}
                id={`dialog-seg-${idx}`}
                type="button"
                onClick={() => playSegment(idx)}
                style={{
                  textAlign: "left",
                  padding: "10px 12px",
                  borderRadius: 14,
                  background: isActive ? "var(--phase-soft)" : "var(--ctrl)",
                  border: isActive
                    ? "1px solid var(--phase-border)"
                    : "1px solid var(--line)",
                  transition: "background 160ms ease, border-color 160ms ease",
                }}
              >
                <div className="between" style={{ alignItems: "center", marginBottom: 3 }}>
                  <span
                    className={isActive ? "gm-accent-text" : "mut"}
                    style={{ fontSize: 11, fontWeight: 700 }}
                  >
                    {idx + 1}. {seg.speaker}
                  </span>
                  {timing && (
                    <span className="mut" style={{ fontSize: 10.5, fontVariantNumeric: "tabular-nums" }}>
                      {formatClock(timing.startSec)}
                    </span>
                  )}
                </div>
                <p style={{ margin: 0, fontSize: 13, lineHeight: 1.5, color: "var(--ink)" }}>
                  {seg.text}
                </p>
              </button>
            );
          })}
        </section>
      )}

      {/* Quick Scratchpad (16px font to prevent iOS zoom) */}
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
          placeholder="Catat angka, waktu, atau detail penting saat mendengar..."
          style={{
            width: "100%",
            background: "transparent",
            border: "none",
            outline: "none",
            fontSize: 16,
            color: "var(--ink)",
            resize: "none",
          }}
        />
      </div>

      {/* Result Summary Banner */}
      {submitted && (
        <div className={`sol ${track.tone}`} style={{ padding: 16, display: "grid", gap: 6 }}>
          <div className="between" style={{ alignItems: "center" }}>
            <span className="chip" style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
              <Award className="i" style={{ width: 13, height: 13 }} />
              {bandLabel}
            </span>
            <strong style={{ fontSize: 18, color: "#ffffff" }}>{scorePct}%</strong>
          </div>
          <p style={{ margin: 0, fontSize: 12.5, color: "rgba(255,255,255,0.88)" }}>
            {correctCount}/{sessionQuestions.length} benar. Ketuk &ldquo;Putar Bukti&rdquo; pada tiap soal untuk langsung memutar bagian dialog terkait.
          </p>
        </div>
      )}

      {/* 5 Comprehension Questions */}
      <div style={{ display: "grid", gap: 12 }}>
        {sessionQuestions.map((q) => {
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
                        <CheckCircle2 className="i gm-accent-text" style={{ width: 15, height: 15 }} />
                      )}
                      {submitted && isSel && !isCorrectOpt && (
                        <XCircle className="i mut" style={{ width: 15, height: 15 }} />
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="expl" style={{ marginTop: 4 }}>
                  <div className="between" style={{ alignItems: "center", marginBottom: 6, gap: 8 }}>
                    <strong
                      className={isRight ? "gm-accent-text" : "mut"}
                      style={{ fontSize: 12.5 }}
                    >
                      {isRight ? "Tepat!" : `Kunci: ${q.correctAnswer}`}
                    </strong>
                    <button
                      type="button"
                      className="chip-pill"
                      style={{ minHeight: 32, padding: "0 11px", fontSize: 11 }}
                      onClick={() => {
                        setShowTranscript(true);
                        playSegment(q.transcriptSegmentIndex);
                        window.setTimeout(() => {
                          document
                            .getElementById(`dialog-seg-${q.transcriptSegmentIndex}`)
                            ?.scrollIntoView({ behavior: "smooth", block: "center" });
                        }, 60);
                      }}
                    >
                      <Play className="i" style={{ width: 11, height: 11 }} />
                      <span>Putar Bukti #{q.transcriptSegmentIndex + 1}</span>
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
          Kumpulkan Jawaban ({answeredCount}/{sessionQuestions.length})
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
