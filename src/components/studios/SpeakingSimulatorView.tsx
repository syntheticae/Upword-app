import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Award,
  CheckCircle2,
  Eye,
  EyeOff,
  Mic,
  Play,
  RotateCcw,
  Sparkles,
  Square,
  Timer,
  Volume2,
} from "lucide-react";
import {
  SPEAKING_PROMPTS,
  type SpeakingPromptItem,
} from "../../data/speaking-studio-data";
import {
  evaluateSpeakingTranscript,
  type SpeakingDiagnosticReport,
} from "../../services/speakingEvaluator";
import { BrowserAudioRecorder } from "../../services/audio-recorder";
import {
  getPreferredDialect,
  playTextToSpeech,
  stopTextToSpeech,
} from "../../services/speech";
import {
  ObservableSpeakingChecklist,
  Toefl2026SpeakingPanel,
} from "./Toefl2026SpeakingPanel";
import type { AttemptRecord } from "../../types";
import { useScrollToTop } from "../../lib/scroll";

type Phase = "idle" | "prep" | "recording" | "review";

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: { results: ArrayLike<{ 0?: { transcript?: string } }> }) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

function createSpeechRecognition(lang: string): SpeechRecognitionLike | null {
  if (typeof window === "undefined") return null;
  const win = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  };
  const Ctor = win.SpeechRecognition || win.webkitSpeechRecognition;
  if (!Ctor) return null;
  try {
    const rec = new Ctor();
    rec.lang = lang;
    rec.continuous = true;
    rec.interimResults = true;
    return rec;
  } catch {
    return null;
  }
}

interface SpeakingSimulatorViewProps {
  onRecordAttempt?: (attempt: Omit<AttemptRecord, "id" | "created_at">) => void;
}

export const SpeakingSimulatorView: React.FC<SpeakingSimulatorViewProps> = ({
  onRecordAttempt,
}) => {
  const [studioMode, setStudioMode] = useState<"cue-card" | "toefl-2026">("cue-card");
  const [selectedPromptId, setSelectedPromptId] = useState<string>(SPEAKING_PROMPTS[0].id);
  useScrollToTop([studioMode, selectedPromptId]);
  const [phase, setPhase] = useState<Phase>("idle");
  const [secondsLeft, setSecondsLeft] = useState<number>(SPEAKING_PROMPTS[0].prepSeconds);
  const [spokenSeconds, setSpokenSeconds] = useState<number>(0);
  const [transcript, setTranscript] = useState<string>("");
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [micStatus, setMicStatus] = useState<string | null>(null);
  const [showModel, setShowModel] = useState<boolean>(false);
  const [report, setReport] = useState<SpeakingDiagnosticReport | null>(null);

  const recorderRef = useRef<BrowserAudioRecorder | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const recordStartedAtRef = useRef<number>(0);

  const prompt: SpeakingPromptItem =
    SPEAKING_PROMPTS.find((p) => p.id === selectedPromptId) || SPEAKING_PROMPTS[0];

  const clearTimersAndCapture = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    try {
      recognitionRef.current?.stop();
    } catch {
      // ignore
    }
    recognitionRef.current = null;
  }, []);

  const stopRecordingCapture = useCallback(async () => {
    clearTimersAndCapture();
    const elapsed =
      recordStartedAtRef.current > 0
        ? Math.max(5, Math.round((Date.now() - recordStartedAtRef.current) / 1000))
        : Math.max(15, prompt.speakSeconds - secondsLeft);
    setSpokenSeconds(elapsed);

    if (recorderRef.current) {
      const url = await recorderRef.current.stopRecording();
      if (url) setRecordedUrl(url);
    }
    setPhase("review");
  }, [clearTimersAndCapture, prompt.speakSeconds, secondsLeft]);

  const startRecordingNow = useCallback(async () => {
    clearTimersAndCapture();
    stopTextToSpeech();
    setMicStatus(null);
    setReport(null);
    setRecordedUrl(null);
    setPhase("recording");
    setSecondsLeft(prompt.speakSeconds);
    recordStartedAtRef.current = Date.now();

    if (!recorderRef.current) {
      recorderRef.current = new BrowserAudioRecorder();
    }
    const micOk = await recorderRef.current.startRecording();
    if (!micOk) {
      setMicStatus(
        "Akses mikrofon belum aktif di perangkat ini. Kamu tetap bisa mengetik jawabanmu di bawah untuk dievaluasi.",
      );
    }

    const rec = createSpeechRecognition("en-US");
    if (rec) {
      rec.onresult = (event) => {
        let full = "";
        for (let i = 0; i < event.results.length; i += 1) {
          full += event.results[i]?.[0]?.transcript || "";
        }
        if (full.trim()) setTranscript(full.trim());
      };
      rec.onerror = () => {};
      try {
        rec.start();
        recognitionRef.current = rec;
      } catch {
        recognitionRef.current = null;
      }
    }

    let remaining = prompt.speakSeconds;
    timerRef.current = setInterval(() => {
      remaining -= 1;
      setSecondsLeft(Math.max(0, remaining));
      if (remaining <= 0) {
        void stopRecordingCapture();
      }
    }, 1000);
  }, [clearTimersAndCapture, prompt.speakSeconds, stopRecordingCapture]);

  const startPrepPhase = useCallback(() => {
    clearTimersAndCapture();
    stopTextToSpeech();
    setReport(null);
    setRecordedUrl(null);
    setMicStatus(null);
    setPhase("prep");
    setSecondsLeft(prompt.prepSeconds);

    let remaining = prompt.prepSeconds;
    timerRef.current = setInterval(() => {
      remaining -= 1;
      setSecondsLeft(Math.max(0, remaining));
      if (remaining <= 0) {
        void startRecordingNow();
      }
    }, 1000);
  }, [clearTimersAndCapture, prompt.prepSeconds, startRecordingNow]);

  const handleReset = useCallback(
    (nextPrompt?: SpeakingPromptItem) => {
      const target = nextPrompt || prompt;
      clearTimersAndCapture();
      stopTextToSpeech();
      recorderRef.current?.cleanup();
      setPhase("idle");
      setSecondsLeft(target.prepSeconds);
      setSpokenSeconds(0);
      setTranscript("");
      setRecordedUrl(null);
      setMicStatus(null);
      setShowModel(false);
      setReport(null);
    },
    [clearTimersAndCapture, prompt],
  );

  useEffect(() => {
    return () => {
      clearTimersAndCapture();
      stopTextToSpeech();
      recorderRef.current?.cleanup();
    };
  }, [clearTimersAndCapture]);

  const handleEvaluate = () => {
    const clean = transcript.trim();
    if (!clean) return;
    const durationForEval =
      spokenSeconds >= 5 ? spokenSeconds : Math.max(20, Math.round((clean.split(/\s+/).length / 130) * 60));
    const diagnostic = evaluateSpeakingTranscript(
      clean,
      durationForEval,
      prompt.c1Boosters.map((b) => b.phrase),
    );
    setReport(diagnostic);
    setPhase("review");

    onRecordAttempt?.({
      attempt_type: "exercise",
      subject_category: `Speaking | ${prompt.badge}: ${prompt.title}`,
      score: Math.min(100, Math.round((diagnostic.overallBand / 9) * 100)),
      total_questions: 3,
      correct_answers: [diagnostic.fluencyBand, diagnostic.lexicalBand, diagnostic.grammarBand].filter(
        (b) => b >= 6.5,
      ).length,
      time_taken_seconds: durationForEval,
      band_or_cefr: `Band ${diagnostic.overallBand.toFixed(1)}`,
    });
  };

  return (
    <div style={{ display: "grid", gap: 14, paddingBottom: 28 }}>
      {/* Mode Switch: Cue Card vs TOEFL 2026 */}
      <div className="row" style={{ gap: 8 }}>
        <button
          type="button"
          className={`chip-pill${studioMode === "cue-card" ? " on" : ""}`}
          style={{ flex: 1, minHeight: 40, fontSize: 12, justifyContent: "center" }}
          onClick={() => setStudioMode("cue-card")}
        >
          Cue-Card (8 Prompt)
        </button>
        <button
          type="button"
          className={`chip-pill${studioMode === "toefl-2026" ? " on" : ""}`}
          style={{ flex: 1, minHeight: 40, fontSize: 12, justifyContent: "center" }}
          onClick={() => setStudioMode("toefl-2026")}
        >
          TOEFL 2026 Repeat + Interview
        </button>
      </div>

      {studioMode === "toefl-2026" ? (
        <Toefl2026SpeakingPanel dialect={getPreferredDialect()} />
      ) : (
        <>
          {/* Prompt Selector Chips */}
          <div className="chips-scroll" role="tablist" aria-label="Pilih prompt speaking">
        {SPEAKING_PROMPTS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === prompt.id}
            className={`chip-pill${item.id === prompt.id ? " on" : ""}`}
            style={{ minHeight: 38, padding: "0 13px", fontSize: 12 }}
            onClick={() => {
              setSelectedPromptId(item.id);
              handleReset(item);
            }}
          >
            {item.badge.split("·")[0].trim()} · {item.title.split(" ").slice(0, 2).join(" ")}
          </button>
        ))}
      </div>

      {/* Cue Card Hero */}
      <div className={`sol ${prompt.tone}`} style={{ padding: 18, borderRadius: 24, display: "grid", gap: 12 }}>
        <div className="between" style={{ alignItems: "center", gap: 8 }}>
          <span className="chip" style={{ fontSize: 10, padding: "4px 10px" }}>
            {prompt.badge} · {prompt.cefrTarget}
          </span>
          <button
            type="button"
            className="chip"
            onClick={() =>
              playTextToSpeech(prompt.prompt, { lang: getPreferredDialect(), rate: 0.94 })
            }
            style={{
              fontSize: 11,
              padding: "5px 10px",
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              border: "1px solid rgba(255,255,255,0.22)",
              cursor: "pointer",
            }}
          >
            <Volume2 style={{ width: 12, height: 12 }} />
            <span>Dengar Soal</span>
          </button>
        </div>

        <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, lineHeight: 1.3 }}>
          {prompt.prompt}
        </h2>

        <div
          style={{
            padding: 12,
            borderRadius: 16,
            background: "rgba(0,0,0,0.12)",
            display: "grid",
            gap: 6,
          }}
        >
          <span style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", opacity: 0.85 }}>
            Poin Wajib Dijawab (Prep {prompt.prepSeconds}d · Jawab {prompt.speakSeconds}d)
          </span>
          {prompt.cueBullets.map((b, i) => (
            <div key={i} style={{ fontSize: 12.5, lineHeight: 1.4 }}>
              {i + 1}. {b}
            </div>
          ))}
        </div>
      </div>

      {/* Timer & Recorder Console */}
      <div className="sf sol" style={{ padding: 16, borderRadius: 22, display: "grid", gap: 12 }}>
        <div className="between" style={{ alignItems: "center" }}>
          <div>
            <span className="mut" style={{ fontSize: 10.5, fontWeight: 700, textTransform: "uppercase" }}>
              {phase === "prep"
                ? "Persiapan Poin"
                : phase === "recording"
                  ? "Merekam Suara..."
                  : phase === "review"
                    ? "Selesai Rekam"
                    : "Siap Latihan"}
            </span>
            <div style={{ fontSize: 26, fontWeight: 700, fontVariantNumeric: "tabular-nums", display: "flex", alignItems: "center", gap: 6 }}>
              <Timer style={{ width: 18, height: 18, opacity: 0.7 }} />
              {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, "0")}
            </div>
          </div>

          <button
            type="button"
            className="glass round"
            onClick={() => handleReset()}
            aria-label="Reset sesi speaking"
          >
            <RotateCcw className="i" />
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: phase === "recording" ? "1fr" : "1fr 1fr", gap: 8 }}>
          {phase === "recording" ? (
            <button
              type="button"
              onClick={() => void stopRecordingCapture()}
              style={{
                minHeight: 46,
                borderRadius: 14,
                border: "1px solid var(--line-strong)",
                background: "var(--cta)",
                color: "var(--ctat)",
                fontWeight: 700,
                fontSize: 13,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                cursor: "pointer",
              }}
            >
              <Square style={{ width: 15, height: 15 }} /> Selesai Rekam
            </button>
          ) : (
            <>
              <button
                type="button"
                className="chip-pill"
                onClick={startPrepPhase}
                style={{ minHeight: 44, justifyContent: "center", fontWeight: 700, fontSize: 12.5 }}
              >
                <Timer style={{ width: 14, height: 14, marginRight: 5 }} /> Prep {prompt.prepSeconds}d
              </button>
              <button
                type="button"
                onClick={() => void startRecordingNow()}
                style={{
                  minHeight: 44,
                  borderRadius: 999,
                  border: "none",
                  background: "var(--cta)",
                  color: "var(--ctat)",
                  fontWeight: 700,
                  fontSize: 12.5,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  cursor: "pointer",
                }}
              >
                <Mic style={{ width: 15, height: 15 }} /> Rekam Suara
              </button>
            </>
          )}
        </div>

        {micStatus && (
          <p className="mut" style={{ margin: 0, fontSize: 11.5, lineHeight: 1.4 }}>
            {micStatus}
          </p>
        )}

        {recordedUrl && (
          <div style={{ display: "grid", gap: 6 }}>
            <span className="mut" style={{ fontSize: 11, fontWeight: 700 }}>
              Rekaman Suaramu ({spokenSeconds} detik)
            </span>
            <audio controls src={recordedUrl} style={{ width: "100%", height: 40 }} />
          </div>
        )}
      </div>

      {/* Transcript & Evaluator */}
      <div className="sf sol" style={{ padding: 16, borderRadius: 22, display: "grid", gap: 10 }}>
        <div className="between" style={{ alignItems: "center", gap: 8 }}>
          <strong style={{ fontSize: 13.5 }}>Transkrip untuk Analisis Band</strong>
          <button
            type="button"
            className="chip-pill"
            onClick={() => {
              setTranscript(prompt.modelBand85Answer);
              setSpokenSeconds(Math.max(25, Math.round(prompt.speakSeconds * 0.7)));
            }}
            style={{ minHeight: 36, padding: "0 12px", fontSize: 11.5 }}
          >
            Isi Contoh Uji
          </button>
        </div>
        {typeof window !== "undefined" &&
          !(
            "SpeechRecognition" in window ||
            "webkitSpeechRecognition" in window
          ) && (
            <p
              className="mut"
              style={{
                margin: 0,
                fontSize: 11.5,
                lineHeight: 1.45,
                padding: "8px 11px",
                borderRadius: 12,
                background: "var(--ctrl)",
                border: "1px solid var(--line)",
              }}
            >
              Rekaman suara berjalan penuh di iOS. Untuk transkrip otomatis, ketuk kotak di bawah lalu pakai ikon dikte mikrofon di keyboard iPhone atau ketik ringkasan jawabanmu.
            </p>
          )}
        <textarea
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          rows={4}
          placeholder="Ucapkan lewat dikte keyboard atau ketik ringkasan jawaban bahasa Inggrismu di sini..."
          style={{
            width: "100%",
            borderRadius: 14,
            border: "1px solid var(--line)",
            background: "var(--ctrl)",
            color: "var(--ink)",
            padding: 12,
            fontSize: 16,
            lineHeight: 1.5,
            fontFamily: "inherit",
          }}
        />
        <button
          type="button"
          disabled={transcript.trim().length < 8}
          onClick={handleEvaluate}
          style={{
            minHeight: 46,
            borderRadius: 999,
            border: "none",
            background: "var(--cta)",
            color: "var(--ctat)",
            fontWeight: 700,
            fontSize: 13,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            opacity: transcript.trim().length < 8 ? 0.45 : 1,
            cursor: transcript.trim().length < 8 ? "not-allowed" : "pointer",
          }}
        >
          <Award style={{ width: 16, height: 16 }} /> Evaluasi Kelancaran &amp; Band
        </button>
      </div>

      {/* Diagnostic Report */}
      {report && (
        <div className="sol c-dune" style={{ padding: 16, borderRadius: 22, display: "grid", gap: 12 }}>
          <div className="between" style={{ alignItems: "center" }}>
            <div>
              <span style={{ fontSize: 10.5, fontWeight: 700, textTransform: "uppercase", opacity: 0.85 }}>
                Estimasi Struktural &amp; Rubrik Mandiri (Non-AI)
              </span>
              <div style={{ fontSize: 22, fontWeight: 700 }}>
                Estimasi Heuristik Band {report.overallBand.toFixed(1)}
              </div>
            </div>
            <span className="chip" style={{ fontSize: 11.5, fontWeight: 700 }}>
              {report.wpm} WPM
            </span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8 }}>
            {[
              { l: "Fluency", v: `Band ${report.fluencyBand.toFixed(1)}` },
              { l: "Lexical", v: `Band ${report.lexicalBand.toFixed(1)}` },
              { l: "Grammar", v: `Band ${report.grammarBand.toFixed(1)}` },
              { l: "Filler / Div", v: `${report.fillerCount}x · ${report.lexicalDiversityPct}%` },
            ].map((m) => (
              <div key={m.l} style={{ padding: 10, borderRadius: 14, background: "rgba(0,0,0,0.08)" }}>
                <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", opacity: 0.78 }}>{m.l}</div>
                <div style={{ fontSize: 14, fontWeight: 700, marginTop: 2 }}>{m.v}</div>
              </div>
            ))}
          </div>

          <div style={{ display: "grid", gap: 6 }}>
            {report.coachingTips.map((tip, idx) => (
              <div key={idx} style={{ display: "flex", gap: 7, fontSize: 12, lineHeight: 1.45 }}>
                <CheckCircle2 style={{ width: 14, height: 14, flex: "none", marginTop: 2 }} />
                <span>{tip}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 12-Item (0-3) Observable IELTS Speaking Rubric Checklist (FC, LR, GRA, P) */}
      <ObservableSpeakingChecklist key={prompt.id} scale="ielts" defaultExpanded={true} />

      {/* C1 Boosters & Model Band 8.5 */}
      <div className="sf" style={{ padding: 16, borderRadius: 22, display: "grid", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11.5, fontWeight: 700, color: "var(--t2)" }}>
          <Sparkles style={{ width: 14, height: 14 }} /> FRASA TARGET C1 (KETUK UNTUK DENGAR)
        </div>
        <div style={{ display: "grid", gap: 8 }}>
          {prompt.c1Boosters.map((b) => (
            <button
              key={b.phrase}
              type="button"
              onClick={() =>
                playTextToSpeech(b.phrase, { lang: getPreferredDialect(), rate: 0.9 })
              }
              style={{
                padding: "10px 12px",
                borderRadius: 14,
                border: "1px solid var(--line)",
                background: "var(--ctrl)",
                textAlign: "left",
                cursor: "pointer",
              }}
            >
              <div className="between" style={{ alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: "var(--ink)" }}>{b.phrase}</span>
                <Volume2 className="mut" style={{ width: 13, height: 13, flex: "none" }} />
              </div>
              <div className="mut" style={{ fontSize: 11.5 }}>{b.meaningId}</div>
            </button>
          ))}
        </div>

        <div className="between" style={{ paddingTop: 6, borderTop: "1px solid var(--line)", gap: 8, flexWrap: "wrap" }}>
          <strong style={{ fontSize: 12.5 }}>Jawaban Model Band 8.5</strong>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <button
              type="button"
              className="chip-pill"
              style={{ minHeight: 34, padding: "0 10px", fontSize: 11 }}
              onClick={() =>
                playTextToSpeech(prompt.modelBand85Answer, {
                  lang: getPreferredDialect(),
                  rate: 0.95,
                })
              }
            >
              <Play style={{ width: 11, height: 11, marginRight: 4 }} />
              Putar
            </button>
            <button
              type="button"
              className="chip-pill"
              style={{ minHeight: 34, padding: "0 10px", fontSize: 11 }}
              onClick={() => setShowModel((p) => !p)}
            >
              {showModel ? <EyeOff style={{ width: 12, height: 12, marginRight: 4 }} /> : <Eye style={{ width: 12, height: 12, marginRight: 4 }} />}
              {showModel ? "Tutup" : "Lihat"}
            </button>
          </div>
        </div>
        {showModel && (
          <p className="mut" style={{ margin: 0, fontSize: 13, lineHeight: 1.55 }}>
            {prompt.modelBand85Answer}
          </p>
        )}
      </div>
        </>
      )}
    </div>
  );
};
