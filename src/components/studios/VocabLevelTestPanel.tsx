import React, { useState } from "react";
import { Award, CheckCircle2, RotateCcw } from "lucide-react";
import {
  evaluateVocabSizeTest,
  readSavedVocabSize,
  saveVocabSizeResult,
  VOCAB_SIZE_ITEMS,
  type VocabSizeResult,
} from "../../data/vocab-size-test";

export interface VocabLevelTestPanelProps {
  onCompleted?: (result: VocabSizeResult) => void;
  onFinish?: () => void;
  finishLabel?: string;
}

export const VocabLevelTestPanel: React.FC<VocabLevelTestPanelProps> = ({
  onCompleted,
  onFinish,
  finishLabel = "Kembali ke Flashcards",
}) => {
  const [savedResult, setSavedResult] = useState<VocabSizeResult | null>(() =>
    readSavedVocabSize(),
  );
  const [inProgress, setInProgress] = useState<boolean>(() => !readSavedVocabSize());
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<VocabSizeResult | null>(null);

  const activeResult = !inProgress ? result || savedResult : null;
  const current = VOCAB_SIZE_ITEMS[idx];
  const progressPct = Math.round(((idx + 1) / VOCAB_SIZE_ITEMS.length) * 100);

  const handlePick = (meaning: string) => {
    const next = { ...answers, [current.id]: meaning };
    setAnswers(next);
    if (idx + 1 < VOCAB_SIZE_ITEMS.length) {
      setIdx((i) => i + 1);
    } else {
      const evaluated = evaluateVocabSizeTest(next);
      saveVocabSizeResult(evaluated);
      setResult(evaluated);
      setSavedResult(evaluated);
      setInProgress(false);
      onCompleted?.(evaluated);
    }
  };

  const handleReset = () => {
    setIdx(0);
    setAnswers({});
    setResult(null);
    setInProgress(true);
  };

  if (activeResult) {
    return (
      <div className="flex-1 min-h-0 flex flex-col justify-between gap-4 apple-card rounded-3xl p-4 sm:p-6">
        <div className="space-y-4">
          <header className="pb-3 border-b border-[var(--line)] space-y-1">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] inline-flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5" />
              <span>Hasil Tes Level Kosakata (NGSL &amp; AWL)</span>
            </div>
            <div className="text-3xl font-bold amount text-[var(--text-primary)]">
              ~{activeResult.estimatedWordFamilies.toLocaleString("id-ID")} kosakata aktif
            </div>
            <p className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)] m-0">
              Setara CEFR {activeResult.estimatedCefrLexis} · {activeResult.rawCorrect}/
              {activeResult.total} jawaban tepat
            </p>
          </header>

          <div className="grid grid-cols-5 gap-2 text-center">
            {activeResult.bandBreakdown.map((b) => (
              <div key={b.band} className="apple-sub-box py-2 px-1 rounded-2xl">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  {b.band}
                </div>
                <div className="text-sm font-bold amount text-[var(--text-primary)] mt-0.5">
                  {b.correct}/{b.total}
                </div>
              </div>
            ))}
          </div>

          <div className="apple-sub-box p-3.5 rounded-2xl space-y-1">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              Rekomendasi Belajar
            </div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed m-0">
              {activeResult.recommendationId}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-[var(--line)]">
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[40px] px-4 rounded-full apple-sub-box border border-[var(--line)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Ulangi Tes</span>
          </button>
          {onFinish && (
            <button
              type="button"
              onClick={onFinish}
              className="min-h-[40px] px-4 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{finishLabel}</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 min-h-0 flex flex-col justify-between gap-3.5 apple-card rounded-3xl p-4 sm:p-6">
      {/* Progress */}
      <div className="space-y-1.5 shrink-0">
        <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-tertiary)]">
          <span>
            Tes Level Kosakata · Butir {idx + 1}/{VOCAB_SIZE_ITEMS.length} · Pita {current.band}
          </span>
          <span className="amount font-bold text-[var(--text-primary)]">{progressPct}%</span>
        </div>
        <div className="h-1.5 rounded-full bg-[var(--track)] overflow-hidden">
          <div
            className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Prompt & Options */}
      <div className="flex-1 min-h-0 flex flex-col justify-center gap-3">
        <div className="space-y-1 pb-2.5 border-b border-[var(--line)]">
          <div className="text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
            Pilih arti bahasa Indonesia paling tepat
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
            {current.word}
          </div>
          <p className="text-xs italic text-[var(--text-secondary)] m-0">
            &ldquo;{current.contextSentence}&rdquo;
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {current.options.map((opt, optIdx) => (
            <button
              key={opt}
              type="button"
              onClick={() => handlePick(opt)}
              className="w-full text-left px-3.5 py-2.5 min-h-[44px] rounded-2xl border border-[var(--line)] apple-sub-box hover:border-[var(--line-strong)] transition flex items-center gap-2.5 cursor-pointer"
            >
              <span className="w-6 h-6 rounded-full border border-[var(--line-strong)] flex items-center justify-center text-[11px] font-bold text-[var(--text-secondary)] shrink-0">
                {String.fromCharCode(65 + optIdx)}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                {opt}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Footer note */}
      <div className="flex items-center justify-between pt-2 border-t border-[var(--line)] text-[11px] text-[var(--text-tertiary)] shrink-0">
        <span>Jawab spontan sesuai pemahaman pertama Anda (tanpa kamus).</span>
        {idx > 0 && (
          <button
            type="button"
            onClick={handleReset}
            className="font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer shrink-0 ml-2"
          >
            Ulangi
          </button>
        )}
      </div>
    </div>
  );
};
