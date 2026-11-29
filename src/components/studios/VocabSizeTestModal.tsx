import React, { useState } from "react";
import { Award, CheckCircle2, RotateCcw, Sparkles, X } from "lucide-react";
import {
  evaluateVocabSizeTest,
  saveVocabSizeResult,
  VOCAB_SIZE_ITEMS,
  type VocabSizeResult,
} from "../../data/vocab-size-test";

interface VocabSizeTestModalProps {
  open: boolean;
  onClose: () => void;
  onCompleted?: (result: VocabSizeResult) => void;
}

export const VocabSizeTestModal: React.FC<VocabSizeTestModalProps> = ({
  open,
  onClose,
  onCompleted,
}) => {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<VocabSizeResult | null>(null);

  if (!open) return null;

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
      onCompleted?.(evaluated);
    }
  };

  const handleReset = () => {
    setIdx(0);
    setAnswers({});
    setResult(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Tes Estimasi Ukuran Kosakata NGSL & AWL"
    >
      <div
        className="apple-card w-full max-w-xl max-h-[90vh] overflow-y-auto p-5 sm:p-6 space-y-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-[var(--line)]">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] inline-flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              Diagnostic Leksikon NGSL 1K-3K + AWL + 6K
            </span>
            <h3 className="text-lg font-bold text-[var(--text-primary)] mt-0.5">
              Tes Estimasi Ukuran Kosakata (25 Butir)
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inner-pseudo-glass w-8 h-8 rounded-full flex items-center justify-center shrink-0 cursor-pointer"
            aria-label="Tutup tes ukuran kosakata"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {result ? (
          <div className="space-y-4">
            <div className="c-dune p-5 text-center space-y-2">
              <Award className="w-8 h-8 mx-auto" />
              <div className="text-[11px] font-bold uppercase tracking-wider opacity-80">
                Estimasi Kosakata Reseptif (Heuristik)
              </div>
              <div className="text-3xl sm:text-4xl font-bold amount">
                ~{result.estimatedWordFamilies.toLocaleString("id-ID")} keluarga kata
              </div>
              <div className="text-xs font-bold">
                Setara Leksikon CEFR {result.estimatedCefrLexis} · {result.rawCorrect}/{result.total} tepat
              </div>
            </div>

            <div className="grid grid-cols-5 gap-2 text-center">
              {result.bandBreakdown.map((b) => (
                <div key={b.band} className="apple-sub-box p-2.5 rounded-xl">
                  <div className="text-[10px] font-bold text-[var(--text-tertiary)]">{b.band}</div>
                  <div className="text-sm font-bold amount text-[var(--text-primary)] mt-0.5">
                    {b.correct}/{b.total}
                  </div>
                </div>
              ))}
            </div>

            <div className="apple-sub-box p-3.5 rounded-2xl text-xs text-[var(--text-secondary)] leading-relaxed">
              <strong className="text-[var(--text-primary)]">Rekomendasi Belajar:</strong>{" "}
              {result.recommendationId}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={handleReset}
                className="h-9 px-4 rounded-full apple-sub-box text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Ulangi Tes</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="h-9 px-5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Selesai &amp; Simpan</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-tertiary)]">
                <span>
                  Butir {idx + 1} dari {VOCAB_SIZE_ITEMS.length} · Pita {current.band}
                </span>
                <span className="amount">{progressPct}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[var(--accent)] transition-all"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <div className="apple-sub-box p-4 rounded-2xl space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                Pilih arti bahasa Indonesia paling tepat untuk kata:
              </div>
              <div className="text-2xl font-bold text-[var(--text-primary)]">{current.word}</div>
              <p className="text-xs text-[var(--text-secondary)] italic leading-relaxed">
                "{current.contextSentence}"
              </p>
            </div>

            <div className="space-y-2">
              {current.options.map((opt, optIdx) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handlePick(opt)}
                  className="w-full text-left px-4 py-3 rounded-2xl apple-sub-box border border-[var(--line)] hover:border-[var(--line-strong)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] flex items-center gap-3 cursor-pointer transition"
                >
                  <span className="w-6 h-6 rounded-full apple-card flex items-center justify-center text-[11px] font-bold shrink-0">
                    {String.fromCharCode(65 + optIdx)}
                  </span>
                  <span>{opt}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
