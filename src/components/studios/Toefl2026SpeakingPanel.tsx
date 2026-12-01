import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Mic,
  RotateCcw,
  Square,
  Timer,
  Volume2,
} from "lucide-react";
import { TOEFL_2026_SPEAKING_DRILLS } from "../../data/speaking-studio-data";
import { BrowserAudioRecorder } from "../../services/audio-recorder";
import {
  getPreferredDialect,
  playTextToSpeech,
  stopTextToSpeech,
} from "../../services/speech";

interface ObservableChecklistGroup {
  code: "FC" | "LR" | "GRA" | "P";
  title: string;
  items: Array<{ id: string; label: string }>;
}

const OBSERVABLE_SPEAKING_GROUPS: ObservableChecklistGroup[] = [
  {
    code: "FC",
    title: "Fluency & Coherence",
    items: [
      { id: "fc-1", label: "Alur bicara lancar tanpa jeda panjang yang memutus ide" },
      { id: "fc-2", label: "Jawaban berkembang logis dengan alasan dan contoh konkret" },
      { id: "fc-3", label: "Penanda wacana (however, for instance, actually) terpakai alami" },
    ],
  },
  {
    code: "LR",
    title: "Lexical Resource",
    items: [
      { id: "lr-1", label: "Kosakata spesifik topik & kolokasi alami (minim pengulangan)" },
      { id: "lr-2", label: "Mampu memparafrase efektif saat mencari istilah yang tepat" },
      { id: "lr-3", label: "Pilihan kata akurat sesuai register tanpa kesalahan makna mencolok" },
    ],
  },
  {
    code: "GRA",
    title: "Grammatical Range & Accuracy",
    items: [
      { id: "gra-1", label: "Memadukan kalimat majemuk dan kompleks (klausa relatif/kondisional)" },
      { id: "gra-2", label: "Tense, subject-verb agreement, dan artikel terjaga konsisten" },
      { id: "gra-3", label: "Mayoritas tuturan bebas error grammar yang mengganggu pemahaman" },
    ],
  },
  {
    code: "P",
    title: "Pronunciation",
    items: [
      { id: "p-1", label: "Artikulasi konsonan akhir (-s/-ed/-t) dan vokal terdengar jelas" },
      { id: "p-2", label: "Tekanan suku kata (word stress) dan ritme frasa terdengar alami" },
      { id: "p-3", label: "Intonasi naik-turun menegaskan poin utama secara komunikatif" },
    ],
  },
];

const SCORE_LEVELS = [0, 1, 2, 3] as const;

export interface ObservableSpeakingChecklistProps {
  scale?: "ielts" | "toefl-2026";
  defaultExpanded?: boolean;
}

export const ObservableSpeakingChecklist: React.FC<ObservableSpeakingChecklistProps> = ({
  scale = "ielts",
  defaultExpanded = true,
}) => {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [ratings, setRatings] = useState<Record<string, number>>({});

  const summary = useMemo(() => {
    const ratedCount = Object.keys(ratings).length;
    const totalPoints = Object.values(ratings).reduce((sum, v) => sum + v, 0);
    // 12 observable items x max 3 = 36; Total / 4 maps directly onto IELTS 0.0-9.0 band
    const rawBand = totalPoints / 4;
    const ieltsBand = Math.round(rawBand * 2) / 2;
    const toefl2026Band = Math.max(1, Math.min(6, Math.round((1 + (totalPoints / 36) * 5) * 2) / 2));

    const perGroup = OBSERVABLE_SPEAKING_GROUPS.map((g) => {
      const subtotal = g.items.reduce((s, item) => s + (ratings[item.id] ?? 0), 0);
      return { code: g.code, subtotal };
    });

    return { ratedCount, totalPoints, ieltsBand, toefl2026Band, perGroup };
  }, [ratings]);

  return (
    <div className="sf" style={{ padding: 16, borderRadius: 22, display: "grid", gap: 12 }}>
      <div className="between" style={{ alignItems: "flex-start", gap: 8, flexWrap: "wrap" }}>
        <div style={{ minWidth: 0, flex: 1 }}>
          <span className="eyebrow" style={{ display: "block" }}>
            Estimasi Struktural &amp; Rubrik Mandiri (Non-AI)
          </span>
          <h3 style={{ margin: "2px 0 0", fontSize: 14, fontWeight: 700, color: "var(--ink)" }}>
            Checklist Observasi Speaking 12 Butir (Skala 0-3 · FC, LR, GRA, P)
          </h3>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
          <span
            className="chip-pill"
            style={{
              minHeight: 34,
              padding: "0 11px",
              fontSize: 11.5,
              fontWeight: 700,
              fontVariantNumeric: "tabular-nums",
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
            }}
          >
            <Award style={{ width: 13, height: 13 }} />
            <span>
              {summary.ratedCount === 0
                ? "Belum dinilai"
                : scale === "toefl-2026"
                  ? `Est. Band ${summary.toefl2026Band.toFixed(1)}/6.0 (IELTS ${summary.ieltsBand.toFixed(1)})`
                  : `Band ${summary.ieltsBand.toFixed(1)} (${summary.totalPoints}/36)`}
            </span>
          </span>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="chip-pill"
            style={{
              minHeight: 34,
              padding: "0 10px",
              fontSize: 11,
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            {expanded ? <ChevronUp style={{ width: 13, height: 13 }} /> : <ChevronDown style={{ width: 13, height: 13 }} />}
            <span>{expanded ? "Tutup" : "Buka"}</span>
          </button>
        </div>
      </div>

      {summary.ratedCount > 0 && (
        <div className="between" style={{ alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
            {summary.perGroup.map((g) => (
              <span
                key={g.code}
                className="tag"
                style={{ fontSize: 11, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}
              >
                {g.code}: {g.subtotal}/9
              </span>
            ))}
            <span className="mut" style={{ fontSize: 11, fontVariantNumeric: "tabular-nums" }}>
              ({summary.ratedCount}/12 · Total/4 = {(summary.totalPoints / 4).toFixed(2)})
            </span>
          </div>
          <button
            type="button"
            onClick={() => setRatings({})}
            className="mut"
            style={{
              background: "none",
              border: "none",
              fontSize: 11.5,
              fontWeight: 700,
              textDecoration: "underline",
              padding: "4px 2px",
            }}
          >
            Reset Checklist
          </button>
        </div>
      )}

      {expanded && (
        <div style={{ display: "grid", gap: 10 }}>
          <p className="mut" style={{ margin: 0, fontSize: 11.5, lineHeight: 1.45 }}>
            Putar ulang rekamanmu lalu nilai tiap indikator: <strong>0</strong> Belum · <strong>1</strong> Dasar · <strong>2</strong> Baik · <strong>3</strong> Kuat. Skor Band dihitung otomatis dari Total / 4.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {OBSERVABLE_SPEAKING_GROUPS.map((group) => (
              <div
                key={group.code}
                className="apple-sub-box p-3 rounded-2xl border border-[var(--line)] space-y-2"
              >
                <div className="between" style={{ alignItems: "center", gap: 6 }}>
                  <span style={{ fontSize: 11.5, fontWeight: 700, color: "var(--ink)" }}>
                    {group.code} · {group.title}
                  </span>
                  <span
                    className="mut"
                    style={{ fontSize: 11, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}
                  >
                    {group.items.reduce((s, it) => s + (ratings[it.id] ?? 0), 0)}/9
                  </span>
                </div>
                <div style={{ display: "grid", gap: 8 }}>
                  {group.items.map((item) => {
                    const current = ratings[item.id];
                    return (
                      <div
                        key={item.id}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 8,
                        }}
                      >
                        <span
                          className="mut"
                          style={{ fontSize: 11.5, lineHeight: 1.35, flex: 1, minWidth: 0 }}
                        >
                          {item.label}
                        </span>
                        <div style={{ display: "inline-flex", gap: 4, flexShrink: 0 }}>
                          {SCORE_LEVELS.map((lvl) => {
                            const active = current === lvl;
                            return (
                              <button
                                key={lvl}
                                type="button"
                                onClick={() =>
                                  setRatings((prev) => ({ ...prev, [item.id]: lvl }))
                                }
                                aria-label={`${item.label} skor ${lvl}`}
                                aria-pressed={active}
                                style={{
                                  width: 32,
                                  height: 32,
                                  borderRadius: 9,
                                  fontSize: 11.5,
                                  fontWeight: 700,
                                  fontVariantNumeric: "tabular-nums",
                                  border: active
                                    ? "1px solid var(--accent)"
                                    : "1px solid var(--line)",
                                  background: active ? "var(--accent)" : "var(--surf)",
                                  color: active ? "var(--accent-ink)" : "var(--ink)",
                                  display: "inline-flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                }}
                              >
                                {lvl}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

interface Toefl2026SpeakingPanelProps {
  dialect?: "en-US" | "en-GB";
}

export const Toefl2026SpeakingPanel: React.FC<Toefl2026SpeakingPanelProps> = ({ dialect }) => {
  const [selectedId, setSelectedId] = useState<string>(TOEFL_2026_SPEAKING_DRILLS[0].id);
  const [revealPromptText, setRevealPromptText] = useState<boolean>(
    TOEFL_2026_SPEAKING_DRILLS[0].taskType === "interview",
  );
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

  const activeDialect = dialect || getPreferredDialect();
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
          Simulasi Independen · Format Speaking 2026 (~8 Menit)
        </span>
        <h2 className="text-lg sm:text-xl font-bold text-white m-0">
          TOEFL iBT 2026 Speaking: Listen &amp; Repeat + Take an Interview
        </h2>
        <p className="text-xs text-white/80 leading-relaxed m-0">
          Berbeda dengan format lama, TOEFL Speaking 2026 menguji pengulangan kalimat presisi (Listen &amp; Repeat) dan wawancara spontan tanpa jeda persiapan panjang (Take an Interview).
        </p>
      </div>

      {/* 8 Drill Pills */}
      <div className="chips-scroll" role="tablist" aria-label="Pilih skenario TOEFL 2026 Speaking">
        {TOEFL_2026_SPEAKING_DRILLS.map((d) => (
          <button
            key={d.id}
            type="button"
            role="tab"
            aria-selected={d.id === drill.id}
            onClick={() => void handleSelectDrill(d.id)}
            className={`chip-pill${d.id === drill.id ? " on" : ""}`}
            style={{ minHeight: 38, padding: "0 13px", fontSize: 12 }}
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
            <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] mt-0.5 mb-0">
              {drill.title}
            </h3>
          </div>
          <div className="apple-sub-box px-3.5 py-2 rounded-xl inline-flex items-center gap-1.5 text-sm font-bold tabular-nums">
            <Timer className="w-4 h-4" />
            <span>{secondsLeft} dtk</span>
          </div>
        </div>

        {/* Audio Prompt Box (Native AVSpeech / TTS + Hidden Listen & Repeat Text by Default) */}
        <div className="apple-sub-box p-4 rounded-2xl space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                playTextToSpeech(drill.spokenPrompt, {
                  lang: activeDialect,
                  rate: 0.94,
                });
              }}
              className="min-h-[40px] px-4 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5 shrink-0" />
              <span>
                {drill.taskType === "listen_repeat"
                  ? "Putar Kalimat Audio (Dengar Lalu Ulangi)"
                  : "Putar Pertanyaan Pewawancara"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setRevealPromptText((v) => !v)}
              className="min-h-[38px] px-3 rounded-full apple-card border border-[var(--line)] text-[11.5px] font-bold text-[var(--text-secondary)] inline-flex items-center gap-1.5 cursor-pointer"
            >
              {revealPromptText ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{revealPromptText ? "Sembunyikan Teks" : "Intip Teks Audio"}</span>
            </button>
          </div>

          {revealPromptText ? (
            <p className="text-sm font-bold text-[var(--text-primary)] leading-relaxed m-0">
              &ldquo;{drill.spokenPrompt}&rdquo;
            </p>
          ) : (
            <p className="text-xs text-[var(--text-tertiary)] italic leading-relaxed m-0">
              Mode ujian asli: dengarkan audio di atas tanpa membaca teks terlebih dahulu, lalu tekan Rekam dan ulangi dengan tepat.
            </p>
          )}

          <p className="text-xs text-[var(--text-secondary)] leading-relaxed border-t border-[var(--line)] pt-2 m-0">
            <strong>Tips Strategi:</strong> {drill.focusTipId}
          </p>
        </div>

        {/* Recording Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          {!recording ? (
            <button
              type="button"
              onClick={() => void handleStartRecord()}
              className="min-h-[44px] px-5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Mic className="w-3.5 h-3.5" />
              <span>Rekam Respons ({drill.responseSeconds} dtk)</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void stopRecording()}
              className="min-h-[44px] px-5 rounded-full bg-rose-600 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>Hentikan Rekaman</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => void handleSelectDrill(drill.id)}
            className="min-h-[44px] px-4 rounded-full apple-sub-box text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={() => setShowSample((v) => !v)}
            className="min-h-[44px] px-4 rounded-full apple-sub-box text-xs font-bold text-[var(--text-primary)] cursor-pointer"
          >
            {showSample ? "Tutup Contoh Band 5.5+" : "Lihat Contoh Band 5.5+"}
          </button>
        </div>

        {micNote && <p className="text-xs text-[var(--text-tertiary)] m-0">{micNote}</p>}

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
            <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed m-0">
              {drill.sampleResponse}
            </p>
          </div>
        )}

        {/* Quick Task Self-Audit Checklist */}
        <div className="pt-2 border-t border-[var(--line)] space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
            Estimasi Struktural &amp; Rubrik Mandiri (Non-AI) · Audit Cepat Tugas
          </div>
          <div className="space-y-1.5">
            {rubricChecks.map((label) => {
              const checked = Boolean(selfChecks[label]);
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => setSelfChecks((prev) => ({ ...prev, [label]: !prev[label] }))}
                  className={`w-full text-left px-3 py-2.5 min-h-[42px] rounded-xl border text-xs font-semibold flex items-center gap-2 cursor-pointer transition ${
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

      {/* 12-Item (0-3) Observable Speaking Rubric Checklist */}
      <ObservableSpeakingChecklist key={drill.id} scale="toefl-2026" defaultExpanded={false} />
    </div>
  );
};
