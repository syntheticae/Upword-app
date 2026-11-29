import React, { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Mic,
  RotateCcw,
  Square,
  Timer,
  Volume2,
} from "lucide-react";
import { TOEFL_2026_SPEAKING_DRILLS } from "../../data/speaking-studio-data";
import { playTextToSpeech, stopTextToSpeech } from "../../services/speech";
import { BrowserAudioRecorder } from "../../services/audio-recorder";

interface Toefl2026SpeakingPanelProps {
  dialect: "en-US" | "en-GB";
}

export const Toefl2026SpeakingPanel: React.FC<Toefl2026SpeakingPanelProps> = ({ dialect }) => {
  const [selectedId, setSelectedId] = useState<string>(TOEFL_2026_SPEAKING_DRILLS[0].id);
  const [revealPromptText, setRevealPromptText] = useState<boolean>(false);
  const [showSample, setShowSample] = useState<boolean>(false);
  const [recording, setRecording] = useState<boolean>(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(
    TOEFL_2026_SPEAKING_DRILLS[0].responseSeconds,
  );
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [micNote, setMicNote] = useState<string | null>(null);
  const [selfChecks, setSelfChecks] = useState<Record<string, boolean>>({});

  const recorderRef = useRef<BrowserAudioRecorder | null>(null);
  const timerRef = useRef<number | null>(null);

  const drill =
    TOEFL_2026_SPEAKING_DRILLS.find((d) => d.id === selectedId) || TOEFL_2026_SPEAKING_DRILLS[0];

  const stopRecording = async () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setRecording(false);
    if (recorderRef.current) {
      const url = await recorderRef.current.stopRecording();
      if (url) setRecordedUrl(url);
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      stopTextToSpeech();
      recorderRef.current?.cleanup();
    };
  }, []);

  const handleSelectDrill = async (id: string) => {
    await stopRecording();
    stopTextToSpeech();
    const target = TOEFL_2026_SPEAKING_DRILLS.find((d) => d.id === id) || TOEFL_2026_SPEAKING_DRILLS[0];
    setSelectedId(target.id);
    setSecondsLeft(target.responseSeconds);
    setRevealPromptText(target.taskType === "interview");
    setShowSample(false);
    setRecordedUrl(null);
    setMicNote(null);
    setSelfChecks({});
  };

  const handleStartRecord = async () => {
    stopTextToSpeech();
    setMicNote(null);
    setRecordedUrl(null);
    setSecondsLeft(drill.responseSeconds);
    setRecording(true);
    if (!recorderRef.current) {
      recorderRef.current = new BrowserAudioRecorder();
    }
    const ok = await recorderRef.current.startRecording();
    if (!ok) {
      setMicNote("Mikrofon belum tersedia; kamu tetap bisa berlatih mengucap lantang mengikuti timer.");
    }
    timerRef.current = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          void stopRecording();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const rubricChecks =
    drill.taskType === "listen_repeat"
      ? [
          "Semua kata kunci dan akhiran -s/-ed terucap lengkap",
          "Irama tekanan suku kata dan jeda frasa jelas",
          "Diucapkan lancar tanpa berhenti panjang di tengah kalimat",
        ]
      : [
          "Langsung menjawab inti pertanyaan dalam 5 detik pertama",
          "Memberi minimal 1 alasan jelas + 1 contoh konkret",
          "Menjaga struktur kalimat akurat & tempo stabil hingga selesai",
        ];

  return (
    <div className="space-y-4">
      <div className="c-graphite p-5 space-y-1.5">
        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/15 text-white">
          Format Resmi ETS 21 Januari 2026 (~8 Menit)
        </span>
        <h2 className="text-lg sm:text-xl font-bold text-white">
          TOEFL iBT 2026 Speaking: Listen &amp; Repeat + Take an Interview
        </h2>
        <p className="text-xs text-white/80 leading-relaxed">
          Berbeda dengan format lama, TOEFL Speaking 2026 menguji pengulangan kalimat presisi (Listen &amp; Repeat) dan wawancara spontan tanpa jeda persiapan panjang (Take an Interview).
        </p>
      </div>

      {/* 8 Drill Pills */}
      <div className="flex flex-wrap gap-1.5">
        {TOEFL_2026_SPEAKING_DRILLS.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => void handleSelectDrill(d.id)}
            className={`px-3 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
              d.id === drill.id
                ? "bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]"
                : "apple-sub-box text-[var(--text-secondary)]"
            }`}
          >
            {d.taskType === "listen_repeat" ? "Repeat" : "Interview"} · {d.title}
          </button>
        ))}
      </div>

      {/* Active Drill Card */}
      <div className="apple-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              {drill.badge} · CEFR {drill.cefrTarget}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] mt-0.5">
              {drill.title}
            </h3>
          </div>
          <div className="apple-sub-box px-3.5 py-2 rounded-xl inline-flex items-center gap-1.5 text-sm font-bold amount">
            <Timer className="w-4 h-4" />
            <span>{secondsLeft} dtk</span>
          </div>
        </div>

        {/* Audio Prompt Box */}
        <div className="apple-sub-box p-4 rounded-2xl space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() =>
                playTextToSpeech(drill.spokenPrompt, { lang: dialect, rate: 0.94 })
              }
              className="h-9 px-4 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>
                {drill.taskType === "listen_repeat"
                  ? "Putar Kalimat Audio (Dengar Lalu Ulangi)"
                  : "Putar Pertanyaan Pewawancara"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setRevealPromptText((v) => !v)}
              className="h-8 px-3 rounded-full apple-card text-[11px] font-bold text-[var(--text-secondary)] inline-flex items-center gap-1 cursor-pointer"
            >
              {revealPromptText ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{revealPromptText ? "Sembunyikan Teks" : "Intip Teks Audio"}</span>
            </button>
          </div>

          {revealPromptText ? (
            <p className="text-sm font-bold text-[var(--text-primary)] leading-relaxed">
              "{drill.spokenPrompt}"
            </p>
          ) : (
            <p className="text-xs text-[var(--text-tertiary)] italic">
              Mode ujian asli: dengarkan audio di atas tanpa membaca teks terlebih dahulu, lalu tekan Rekam dan ulangi dengan tepat!
            </p>
          )}

          <p className="text-xs text-[var(--text-secondary)] leading-relaxed border-t border-[var(--line)] pt-2">
            <strong>Tips Strategi:</strong> {drill.focusTipId}
          </p>
        </div>

        {/* Recording Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          {!recording ? (
            <button
              type="button"
              onClick={() => void handleStartRecord()}
              className="h-10 px-5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Mic className="w-3.5 h-3.5" />
              <span>Rekam Respons ({drill.responseSeconds} dtk)</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void stopRecording()}
              className="h-10 px-5 rounded-full bg-rose-600 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>Hentikan Rekaman</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => void handleSelectDrill(drill.id)}
            className="h-10 px-4 rounded-full apple-sub-box text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={() => setShowSample((v) => !v)}
            className="h-10 px-4 rounded-full apple-sub-box text-xs font-bold text-[var(--text-primary)] cursor-pointer"
          >
            {showSample ? "Tutup Contoh Band 5.5+" : "Lihat Contoh Band 5.5+"}
          </button>
        </div>

        {micNote && <p className="text-xs text-[var(--text-tertiary)]">{micNote}</p>}

        {recordedUrl && (
          <div className="apple-sub-box p-3 rounded-xl space-y-1.5">
            <div className="text-[11px] font-bold text-[var(--text-secondary)]">
              Rekaman Suara Kamu (Bandingkan dengan audio &amp; checklist di bawah):
            </div>
            <audio controls src={recordedUrl} className="w-full h-9" />
          </div>
        )}

        {showSample && (
          <div className="apple-sub-box p-4 rounded-2xl space-y-1.5">
            <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Contoh Respons Target Band 5.5-6.0
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
              {drill.sampleResponse}
            </p>
          </div>
        )}

        {/* Self-Audit Checklist */}
        <div className="pt-2 border-t border-[var(--line)] space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
            Audit Mandiri Rekaman (Estimasi Heuristik)
          </div>
          <div className="space-y-1.5">
            {rubricChecks.map((label) => {
              const checked = Boolean(selfChecks[label]);
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => setSelfChecks((prev) => ({ ...prev, [label]: !prev[label] }))}
                  className={`w-full text-left px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-2 cursor-pointer transition ${
                    checked
                      ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300"
                      : "apple-sub-box text-[var(--text-secondary)]"
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
