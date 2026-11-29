import React, { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Mic,
  Play,
  RotateCcw,
  Sparkles,
  Square,
  Timer,
  Volume2,
} from "lucide-react";
import {
  CONNECTED_SPEECH_PATTERNS,
  FLUENCY_432_TOPICS,
  INDONESIAN_PRIORITY_SOUNDS,
  WORD_STRESS_RULES,
} from "../../data/prosody-indonesia-data";
import { playTextToSpeech, stopTextToSpeech } from "../../services/speech";
import { BrowserAudioRecorder } from "../../services/audio-recorder";

interface ProsodyProps {
  dialect: "en-US" | "en-GB";
}

export const IndonesianProsodyPanel: React.FC<ProsodyProps> = ({ dialect }) => {
  const [section, setSection] = useState<"sounds" | "stress" | "connected">("sounds");

  return (
    <div className="space-y-4">
      <div className="apple-card p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              Prioritas Keterpahaman Penutur Indonesia
            </div>
            <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)] mt-0.5">
              7 Kontras Bunyi Kritis, Tekanan Kata &amp; Connected Speech
            </h2>
          </div>
          <div className="apple-segmented-track">
            {(
              [
                { id: "sounds", label: "7 Bunyi Prioritas ID" },
                { id: "stress", label: "Word Stress & Intonasi" },
                { id: "connected", label: "Connected Speech" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSection(tab.id)}
                className={`apple-segmented-btn ${section === tab.id ? "apple-segmented-btn-active" : ""}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
          Riset pelafalan global menunjukkan keterpahaman (intelligibility) jauh lebih ditentukan oleh kontras vokal panjang-pendek, konsonan akhir, tekanan suku kata, dan jeda frasa daripada meniru aksen film.
        </p>
      </div>

      {section === "sounds" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {INDONESIAN_PRIORITY_SOUNDS.map((item) => (
            <div key={item.id} className="apple-card p-4 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[var(--text-primary)]">
                    {item.contrastLabel}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                      item.priorityTag === "Kritis"
                        ? "bg-rose-500/15 text-rose-600 dark:text-rose-400"
                        : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                    }`}
                  >
                    {item.priorityTag}
                  </span>
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  <strong>Tantangan ID:</strong> {item.whyHardForIndonesian}
                </p>
                <p className="text-xs text-[var(--text-primary)] leading-relaxed apple-sub-box p-2.5 rounded-xl">
                  <strong>Posisi Mulut:</strong> {item.mouthTip}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.minimalPairs.map(([a, b]) => (
                    <button
                      key={`${a}-${b}`}
                      type="button"
                      onClick={() => playTextToSpeech(`${a}. ${b}.`, { lang: dialect, rate: 0.85 })}
                      className="px-2.5 py-1 rounded-full apple-sub-box border border-[var(--line)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 hover:border-[var(--line-strong)] cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3 opacity-70" />
                      <span>
                        {a} / {b}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2.5 border-t border-[var(--line)] flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--text-secondary)] italic">
                  "{item.practiceSentence}"
                </span>
                <button
                  type="button"
                  onClick={() =>
                    playTextToSpeech(item.practiceSentence, { lang: dialect, rate: 0.88 })
                  }
                  className="h-8 px-3 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-[11px] font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-3 h-3" />
                  <span>Latih</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {section === "stress" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {WORD_STRESS_RULES.map((rule) => (
            <div key={rule.id} className="apple-card p-4 space-y-3">
              <h3 className="text-sm font-bold text-[var(--text-primary)]">{rule.title}</h3>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{rule.rule}</p>
              <div className="space-y-1.5">
                {rule.examples.map((ex) => (
                  <div
                    key={ex.word}
                    className="apple-sub-box px-3 py-2 rounded-xl flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[var(--text-primary)]">{ex.word}</div>
                      <div className="text-[11px] text-[var(--text-tertiary)]">
                        {ex.stressGuide} · {ex.noteId}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        playTextToSpeech(ex.word.replace(/\(.*?\)/g, "").replace(/-/g, ""), {
                          lang: dialect,
                          rate: 0.86,
                        })
                      }
                      className="w-7 h-7 rounded-full apple-card flex items-center justify-center shrink-0 cursor-pointer"
                      aria-label={`Dengarkan ${ex.word}`}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {section === "connected" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {CONNECTED_SPEECH_PATTERNS.map((pat) => (
            <div key={pat.id} className="apple-card p-4 space-y-2.5 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider apple-sub-box text-[var(--text-secondary)]">
                  {pat.category}
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="apple-sub-box p-2.5 rounded-xl">
                    <div className="text-[10px] font-bold text-[var(--text-tertiary)] uppercase">
                      Tertulis
                    </div>
                    <div className="font-bold text-[var(--text-primary)] mt-0.5">
                      {pat.writtenForm}
                    </div>
                  </div>
                  <div className="apple-sub-box p-2.5 rounded-xl">
                    <div className="text-[10px] font-bold text-[var(--text-tertiary)] uppercase">
                      Terdengar Alami
                    </div>
                    <div className="font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                      {pat.naturalSound}
                    </div>
                  </div>
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {pat.explanationId}
                </p>
              </div>
              <div className="pt-2 border-t border-[var(--line)] flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--text-primary)]">
                  "{pat.sampleSentence}"
                </span>
                <button
                  type="button"
                  onClick={() =>
                    playTextToSpeech(pat.sampleSentence, { lang: dialect, rate: 0.96 })
                  }
                  className="h-8 px-3 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-[11px] font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-3 h-3" />
                  <span>Dengar</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const ROUND_DURATIONS = [
  { round: 1, seconds: 120, label: "Ronde 1 · 2 Menit (120 dtk)", goal: "Susun ide utuh tanpa terburu-buru." },
  { round: 2, seconds: 90, label: "Ronde 2 · 1,5 Menit (90 dtk)", goal: "Ceritakan isi yang SAMA lebih cepat dengan lebih sedikit jeda 'umm'." },
  { round: 3, seconds: 60, label: "Ronde 3 · 1 Menit (60 dtk)", goal: "Padatkan pesan yang SAMA secara otomatis dan lancar!" },
] as const;

export const Fluency432Panel: React.FC = () => {
  const [topicId, setTopicId] = useState<string>(FLUENCY_432_TOPICS[0].id);
  const [roundIdx, setRoundIdx] = useState<number>(0);
  const [secondsLeft, setSecondsLeft] = useState<number>(ROUND_DURATIONS[0].seconds);
  const [running, setRunning] = useState<boolean>(false);
  const [completedRounds, setCompletedRounds] = useState<Record<number, boolean>>({});
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [micNote, setMicNote] = useState<string | null>(null);

  const recorderRef = useRef<BrowserAudioRecorder | null>(null);
  const timerRef = useRef<number | null>(null);

  const topic = FLUENCY_432_TOPICS.find((t) => t.id === topicId) || FLUENCY_432_TOPICS[0];
  const currentRound = ROUND_DURATIONS[roundIdx] || ROUND_DURATIONS[0];

  const stopTimerAndRec = async (markDone: boolean) => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setRunning(false);
    if (recorderRef.current) {
      const url = await recorderRef.current.stopRecording();
      if (url) setRecordedUrl(url);
    }
    if (markDone) {
      setCompletedRounds((prev) => ({ ...prev, [roundIdx]: true }));
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      stopTextToSpeech();
      recorderRef.current?.cleanup();
    };
  }, []);

  const handleSelectRound = async (nextIdx: number) => {
    await stopTimerAndRec(false);
    setRoundIdx(nextIdx);
    setSecondsLeft(ROUND_DURATIONS[nextIdx].seconds);
    setRecordedUrl(null);
    setMicNote(null);
  };

  const handleStartRound = async () => {
    setMicNote(null);
    setRecordedUrl(null);
    setSecondsLeft(currentRound.seconds);
    setRunning(true);

    if (!recorderRef.current) {
      recorderRef.current = new BrowserAudioRecorder();
    }
    const micOk = await recorderRef.current.startRecording();
    if (!micOk) {
      setMicNote("Mikrofon tidak aktif; timer tetap berjalan agar kamu tetap bisa melatih kelancaran bicara.");
    }

    timerRef.current = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          void stopTimerAndRec(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const mm = Math.floor(secondsLeft / 60);
  const ss = secondsLeft % 60;

  return (
    <div className="space-y-4">
      <div className="c-dune p-5 space-y-2">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          Teknik Kelancaran 4/3/2 (Paul Nation SLA)
        </div>
        <h2 className="text-lg sm:text-xl font-bold leading-snug">
          Ulangi Topik yang Sama 3 Kali dengan Waktu Menyusut (120 -&gt; 90 -&gt; 60 dtk)
        </h2>
        <p className="text-xs opacity-90 leading-relaxed max-w-2xl">
          Karena ide sudah matang di Ronde 1, otak tidak lagi sibuk memikirkan "mau bilang apa", sehingga fokus penuh berpindah ke kelancaran, ritme, dan kecepatan bicara alami.
        </p>
      </div>

      {/* Topic Selector */}
      <div className="flex flex-wrap gap-2">
        {FLUENCY_432_TOPICS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              void stopTimerAndRec(false);
              setTopicId(t.id);
              setRoundIdx(0);
              setSecondsLeft(ROUND_DURATIONS[0].seconds);
              setCompletedRounds({});
              setRecordedUrl(null);
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
              t.id === topic.id
                ? "bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]"
                : "apple-sub-box text-[var(--text-secondary)]"
            }`}
          >
            {t.cefr} · {t.title}
          </button>
        ))}
      </div>

      {/* Round Progress Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {ROUND_DURATIONS.map((r, i) => {
          const active = i === roundIdx;
          const done = Boolean(completedRounds[i]);
          return (
            <button
              key={r.round}
              type="button"
              onClick={() => void handleSelectRound(i)}
              className={`p-3.5 rounded-2xl border text-left transition cursor-pointer ${
                active
                  ? "bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]"
                  : "apple-card text-[var(--text-primary)]"
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs font-bold">
                <span>{r.label}</span>
                {done && <CheckCircle2 className="w-4 h-4 shrink-0" />}
              </div>
              <p className="text-[11px] opacity-80 mt-1 leading-snug">{r.goal}</p>
            </button>
          );
        })}
      </div>

      {/* Active Topic & Timer Card */}
      <div className="apple-card p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold apple-sub-box text-[var(--text-secondary)]">
              CEFR {topic.cefr} · {currentRound.label}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
              {topic.title}
            </h3>
            <p className="text-xs text-[var(--text-secondary)]">{topic.promptId}</p>
            <ul className="space-y-1 text-xs text-[var(--text-primary)] list-disc pl-4 pt-1">
              {topic.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>

          <div className="apple-sub-box p-4 rounded-2xl text-center min-w-[150px] shrink-0 space-y-2">
            <div className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              <Timer className="w-3.5 h-3.5" /> Sisa Waktu
            </div>
            <div className="text-3xl font-bold amount text-[var(--text-primary)]">
              {mm}:{ss < 10 ? `0${ss}` : ss}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[var(--line)]">
          {!running ? (
            <button
              type="button"
              onClick={() => void handleStartRound()}
              className="h-10 px-5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Mic className="w-3.5 h-3.5" />
              <span>Mulai Rekam Ronde {currentRound.round}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void stopTimerAndRec(true)}
              className="h-10 px-5 rounded-full bg-rose-600 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>Selesai Ronde {currentRound.round}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => void handleSelectRound(roundIdx)}
            className="h-10 px-4 rounded-full apple-sub-box text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Ulang Ronde Ini</span>
          </button>

          {roundIdx < ROUND_DURATIONS.length - 1 && completedRounds[roundIdx] && (
            <button
              type="button"
              onClick={() => void handleSelectRound(roundIdx + 1)}
              className="h-10 px-4 rounded-full bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Lanjut ke Ronde {roundIdx + 2} (Lebih Cepat!)</span>
            </button>
          )}
        </div>

        {micNote && <p className="text-xs text-[var(--text-tertiary)]">{micNote}</p>}

        {recordedUrl && (
          <div className="apple-sub-box p-3 rounded-xl space-y-1.5">
            <div className="text-[11px] font-bold text-[var(--text-secondary)]">
              Putar Ulang Rekaman Ronde {currentRound.round} (Cek kelancaran &amp; pengurangan jeda):
            </div>
            <audio controls src={recordedUrl} className="w-full h-9" />
          </div>
        )}
      </div>
    </div>
  );
};
