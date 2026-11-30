import React, { useRef, useState } from "react";
import { Award, CheckCircle2, RotateCcw, Sparkles, Volume2, XCircle } from "lucide-react";
import {
  evaluateVocabSizeSession,
  readSavedVocabSize,
  sampleVocabSizeSession,
  saveVocabSizeResult,
  type VocabSizeItem,
  type VocabSizeResult,
} from "../../data/vocab-size-test";
import { playTextToSpeech } from "../../services/speech";

export interface VocabLevelTestPanelProps {
  onCompleted?: (result: VocabSizeResult) => void;
  onFinish?: () => void;
  onOpenOxfordQuiz?: () => void;
  finishLabel?: string;
}

type TestMode = "standard" | "extended";

export const VocabLevelTestPanel: React.FC<VocabLevelTestPanelProps> = ({
  onCompleted,
  onFinish,
  onOpenOxfordQuiz,
  finishLabel = "Kembali ke Flashcards",
}) => {
  const [testMode, setTestMode] = useState<TestMode>("standard");
  const [savedResult, setSavedResult] = useState<VocabSizeResult | null>(() =>
    readSavedVocabSize(),
  );
  const [inProgress, setInProgress] = useState<boolean>(() => !readSavedVocabSize());
  const [sessionItems, setSessionItems] = useState<VocabSizeItem[]>(() =>
    sampleVocabSizeSession("standard"),
  );
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [pickedOption, setPickedOption] = useState<string | null>(null);
  const [result, setResult] = useState<VocabSizeResult | null>(null);
  const [missedItems, setMissedItems] = useState<
    Array<{ word: string; chosen: string; correct: string; band: string }>
  >([]);
  const advanceTimerRef = useRef<number | null>(null);

  const activeResult = !inProgress ? result || savedResult : null;
  const current = sessionItems[idx];
  const progressPct =
    sessionItems.length > 0 ? Math.round(((idx + 1) / sessionItems.length) * 100) : 0;

  const startSession = (mode: TestMode) => {
    if (advanceTimerRef.current) window.clearTimeout(advanceTimerRef.current);
    setTestMode(mode);
    setSessionItems(sampleVocabSizeSession(mode));
    setIdx(0);
    setAnswers({});
    setPickedOption(null);
    setResult(null);
    setMissedItems([]);
    setInProgress(true);
  };

  const handlePick = (meaning: string) => {
    if (!current || pickedOption !== null) return;
    setPickedOption(meaning);
    const nextAnswers = { ...answers, [current.id]: meaning };
    setAnswers(nextAnswers);

    advanceTimerRef.current = window.setTimeout(() => {
      setPickedOption(null);
      if (idx + 1 < sessionItems.length) {
        setIdx((i) => i + 1);
      } else {
        const evaluated = evaluateVocabSizeSession(sessionItems, nextAnswers);
        saveVocabSizeResult(evaluated);
        const wrong = sessionItems
          .filter((item) => nextAnswers[item.id] !== item.correctMeaningId)
          .map((item) => ({
            word: item.word,
            chosen: nextAnswers[item.id] || "-",
            correct: item.correctMeaningId,
            band: item.band,
          }));
        setMissedItems(wrong);
        setResult(evaluated);
        setSavedResult(evaluated);
        setInProgress(false);
        onCompleted?.(evaluated);
      }
    }, 360);
  };

  if (activeResult) {
    return (
      <div className="c-mauve glass-stage-card flex-1 min-h-0 flex flex-col justify-between gap-4 p-4 sm:p-6">
        <div className="space-y-4 overflow-y-auto no-scrollbar">
          <header className="pb-3.5 border-b border-white/15 space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-white/75 inline-flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5" />
              <span>Hasil Tes Level Kosakata (NGSL &amp; AWL)</span>
            </div>
            <div className="text-3xl font-bold amount text-white tracking-tight">
              ~{activeResult.estimatedWordFamilies.toLocaleString("id-ID")} kosakata aktif
            </div>
            <p className="text-xs sm:text-sm font-semibold text-white/85 m-0">
              Setara CEFR {activeResult.estimatedCefrLexis} · {activeResult.rawCorrect}/
              {activeResult.total} jawaban tepat
            </p>
          </header>

          <div className="grid grid-cols-5 gap-1.5 text-center">
            {activeResult.bandBreakdown.map((b) => (
              <div key={b.band} className="glass-subpanel py-2.5 px-1 rounded-2xl">
                <div className="text-[9.5px] font-bold uppercase tracking-wider text-white/70">
                  {b.band}
                </div>
                <div className="text-sm font-bold amount text-white mt-0.5">
                  {b.correct}/{b.total}
                </div>
              </div>
            ))}
          </div>

          <div className="glass-subpanel p-3.5 space-y-1">
            <div className="text-[10.5px] font-bold uppercase tracking-wider text-white/70">
              Rekomendasi Belajar
            </div>
            <p className="text-xs text-white/90 leading-relaxed m-0">
              {activeResult.recommendationId}
            </p>
          </div>

          {missedItems.length > 0 && (
            <div className="glass-subpanel p-3.5 space-y-2">
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-white/70">
                Evaluasi Kata Keliru ({missedItems.length})
              </div>
              <div className="space-y-2 max-h-44 overflow-y-auto no-scrollbar">
                {missedItems.map((m) => (
                  <div
                    key={m.word}
                    className="flex items-start justify-between gap-2 pb-2 border-b border-white/10 last:border-0 last:pb-0 text-xs"
                  >
                    <div className="min-w-0">
                      <span className="font-bold text-white capitalize">{m.word}</span>
                      <span className="text-[10px] text-white/60 ml-1.5">{m.band}</span>
                      <div className="text-[11px] text-emerald-200 font-semibold mt-0.5">
                        Arti tepat: {m.correct}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => playTextToSpeech(m.word, { lang: "en-US", rate: 0.9 })}
                      className="glass-pill-btn shrink-0"
                      style={{ minHeight: 30, padding: "0 9px" }}
                      aria-label={`Dengar ${m.word}`}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-2.5 pt-3 border-t border-white/15 shrink-0">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => startSession("standard")}
              className="glass-pill-btn min-h-[42px] w-full"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Tes 25 Baru</span>
            </button>
            <button
              type="button"
              onClick={() => startSession("extended")}
              className="glass-pill-btn min-h-[42px] w-full"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Tes 50 Lengkap</span>
            </button>
          </div>
          {onOpenOxfordQuiz ? (
            <button
              type="button"
              onClick={onOpenOxfordQuiz}
              className="glass-cta-btn w-full"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Lanjut Kuis Pilihan Ganda Oxford 3000</span>
            </button>
          ) : (
            onFinish && (
              <button
                type="button"
                onClick={onFinish}
                className="glass-cta-btn w-full"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{finishLabel}</span>
              </button>
            )
          )}
        </div>
      </div>
    );
  }

  if (!current) return null;

  return (
    <div className="c-mauve glass-stage-card flex-1 min-h-0 flex flex-col justify-between gap-3.5 p-4 sm:p-6">
      {/* Header: Mode switcher (25 vs 50) + Progress */}
      <div className="space-y-2 shrink-0">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1.5">
            <span className="chip" style={{ padding: "4px 10px", fontSize: 11 }}>
              Pita {current.band}
            </span>
            <span className="text-xs font-semibold text-white/80">
              Butir {idx + 1}/{sessionItems.length}
            </span>
          </div>

          <div className="flex items-center gap-1">
            {(
              [
                { id: "standard" as const, label: "25 Soal" },
                { id: "extended" as const, label: "50 Soal" },
              ]
            ).map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  if (testMode !== preset.id) startSession(preset.id);
                }}
                className="glass-pill-btn"
                style={{
                  minHeight: 30,
                  padding: "0 10px",
                  fontSize: 11,
                  background:
                    testMode === preset.id
                      ? "rgba(255, 255, 255, 0.92)"
                      : "rgba(255, 255, 255, 0.12)",
                  color: testMode === preset.id ? "#1a0f26" : "#ffffff",
                }}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="h-1.5 rounded-full bg-white/20 overflow-hidden">
          <div
            className="h-full rounded-full bg-white transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Prompt & Frosted Options */}
      <div className="flex-1 min-h-0 flex flex-col justify-center gap-3.5">
        <div className="glass-subpanel p-4 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-white/70">
              Pilih arti bahasa Indonesia paling tepat
            </span>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => playTextToSpeech(current.word, { lang: "en-US", rate: 0.9 })}
                className="glass-pill-btn"
                style={{ minHeight: 30, padding: "0 9px", fontSize: 11 }}
                aria-label={`Dengar US ${current.word}`}
              >
                <Volume2 className="w-3 h-3" />
                <span>US</span>
              </button>
              <button
                type="button"
                onClick={() => playTextToSpeech(current.word, { lang: "en-GB", rate: 0.9 })}
                className="glass-pill-btn"
                style={{ minHeight: 30, padding: "0 9px", fontSize: 11 }}
                aria-label={`Dengar UK ${current.word}`}
              >
                <Volume2 className="w-3 h-3" />
                <span>UK</span>
              </button>
            </div>
          </div>

          <div className="text-3xl font-bold text-white tracking-tight">{current.word}</div>
          <p className="text-xs sm:text-sm italic text-white/85 leading-relaxed m-0">
            &ldquo;{current.contextSentence}&rdquo;
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {current.options.map((opt, optIdx) => {
            const isPicked = pickedOption === opt;
            const isCorrectOpt = opt === current.correctMeaningId;
            let stateClass = "";
            if (pickedOption !== null) {
              if (isCorrectOpt) stateClass = "is-correct";
              else if (isPicked) stateClass = "is-wrong";
              else stateClass = "is-dim";
            }

            return (
              <button
                key={opt}
                type="button"
                disabled={pickedOption !== null}
                onClick={() => handlePick(opt)}
                className={`glass-opt-btn ${stateClass}`}
              >
                <span className="glass-opt-key">{String.fromCharCode(65 + optIdx)}</span>
                <span className="text-xs sm:text-sm font-semibold text-white flex-1 leading-snug">
                  {opt}
                </span>
                {pickedOption !== null && isCorrectOpt && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-200 shrink-0" />
                )}
                {pickedOption !== null && isPicked && !isCorrectOpt && (
                  <XCircle className="w-4 h-4 text-rose-200 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer note */}
      <div className="flex items-center justify-between pt-2.5 border-t border-white/15 text-[11px] text-white/70 shrink-0">
        <span>Bank 60 kosakata terkalibrasi (NGSL 1K-3K, AWL, MID-6K).</span>
        {idx > 0 && (
          <button
            type="button"
            onClick={() => startSession(testMode)}
            className="font-bold text-white shrink-0 ml-2 cursor-pointer"
          >
            Acak Ulang
          </button>
        )}
      </div>
    </div>
  );
};
