import React, { useState, useEffect } from 'react';
import { XCircle, RefreshCw, Check } from 'lucide-react';
import { MatchingExercise } from '@/types/exercise';
import { clsx } from 'clsx';

interface Props {
  exercise: MatchingExercise;
  onAnswerChecked?: (isCorrect: boolean) => void;
}

export function MatchingPairs({ exercise, onAnswerChecked }: Props) {
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matches, setMatches] = useState<Record<string, string>>({}); // leftId -> rightId
  const [shuffledRights, setShuffledRights] = useState<Array<{ id: string; text: string }>>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const rights = exercise.pairs.map((p) => ({ id: p.id, text: p.right }));
    rights.sort(() => Math.random() - 0.5);
    setShuffledRights(rights);
    setMatches({});
    setSelectedLeft(null);
    setIsSubmitted(false);
  }, [exercise.id, exercise.pairs]);

  const handleLeftClick = (id: string) => {
    if (isSubmitted) return;
    setSelectedLeft(selectedLeft === id ? null : id);
  };

  const handleRightClick = (rightId: string) => {
    if (isSubmitted || !selectedLeft) return;
    setMatches((prev) => {
      const next: Record<string, string> = {};
      // Evict any existing left item that was previously pointing to this rightId (enforce 1-to-1 bijection)
      for (const [leftKey, existingRight] of Object.entries(prev)) {
        if (existingRight !== rightId) {
          next[leftKey] = existingRight;
        }
      }
      next[selectedLeft] = rightId;
      return next;
    });
    setSelectedLeft(null);
  };

  const handleRemoveMatch = (leftId: string) => {
    if (isSubmitted) return;
    setMatches((prev) => {
      const next = { ...prev };
      delete next[leftId];
      return next;
    });
  };

  const isPairCorrect = (leftId: string) => matches[leftId] === leftId;

  const allMatched = Object.keys(matches).length === exercise.pairs.length;
  const allCorrect = exercise.pairs.every((p) => matches[p.id] === p.id);

  const handleCheck = () => {
    setIsSubmitted(true);
    if (onAnswerChecked) {
      onAnswerChecked(allCorrect);
    }
  };

  const handleReset = () => {
    setMatches({});
    setSelectedLeft(null);
    setIsSubmitted(false);
  };

  const getRightLetter = (rightId: string | undefined): string | null => {
    if (!rightId) return null;
    const idx = shuffledRights.findIndex((r) => r.id === rightId);
    return idx >= 0 ? String.fromCharCode(65 + idx) : null;
  };

  const getLeftNumber = (leftId: string | undefined): number | null => {
    if (!leftId) return null;
    const idx = exercise.pairs.findIndex((p) => p.id === leftId);
    return idx >= 0 ? idx + 1 : null;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs text-[var(--text-tertiary)] uppercase tracking-wider font-bold">
          Pasangan Cocok (Matching) · {exercise.points} Pts
        </span>
        <span className="font-mono text-xs text-[var(--text-primary)] font-bold px-2.5 py-0.5 rounded-full apple-sub-box">
          {Object.keys(matches).length}/{exercise.pairs.length} Terpasang
        </span>
      </div>

      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
        {exercise.instruction} (Ketuk satu item di Kolom A, lalu ketuk pasangannya di Kolom B).
      </p>

      {selectedLeft && !isSubmitted && (
        <div className="p-3 rounded-xl bg-[var(--ctrl)] border border-[var(--line)] text-xs font-mono text-[var(--text-primary)] flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
          <span>Item #{getLeftNumber(selectedLeft)} terpilih — sekarang pilih pasangannya di Kolom B.</span>
        </div>
      )}

      {/* Grid Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {/* Left Column */}
        <div className="space-y-2.5">
          <span className="font-mono text-[11px] text-[var(--text-tertiary)] uppercase tracking-wider block mb-1 font-bold">
            Kolom A (Konsep)
          </span>
          {exercise.pairs.map((pair, index) => {
            const isSelected = selectedLeft === pair.id;
            const matchedRightId = matches[pair.id];
            const hasMatch = matchedRightId !== undefined;
            const matchedLetter = getRightLetter(matchedRightId);
            const isCorrect = isPairCorrect(pair.id);

            return (
              <div
                key={pair.id}
                className={clsx(
                  'w-full p-2.5 sm:p-3 rounded-2xl border transition-all text-xs sm:text-sm flex items-center justify-between gap-2',
                  isSubmitted
                    ? isCorrect
                      ? 'bg-emerald-500/15 border-2 border-emerald-600 text-[var(--text-primary)] font-bold'
                      : 'bg-rose-500/15 border-2 border-rose-500 text-rose-700 dark:text-rose-300 font-semibold'
                    : isSelected
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] shadow-xs font-bold border-transparent'
                      : hasMatch
                        ? 'apple-sub-box border-2 border-[var(--accent)]/50 text-[var(--text-primary)]'
                        : 'apple-card border-[var(--line)] text-[var(--text-primary)]',
                )}
              >
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleLeftClick(pair.id)}
                  disabled={isSubmitted}
                  className="flex-1 flex items-center gap-2.5 text-left cursor-pointer disabled:cursor-default outline-none min-h-[42px]"
                >
                  <span
                    className={clsx(
                      'w-6 h-6 rounded-lg font-mono text-xs flex items-center justify-center font-bold shrink-0',
                      isSelected
                        ? 'bg-black/15 dark:bg-white/20 text-[var(--accent-ink)]'
                        : 'apple-sub-box border border-[var(--line)] text-[var(--text-primary)]',
                    )}
                  >
                    {index + 1}
                  </span>
                  <span className="font-medium">{pair.left}</span>
                </button>

                <div className="flex items-center gap-1.5 shrink-0">
                  {matchedLetter && (
                    <span
                      className={clsx(
                        'font-mono text-[11px] px-2 py-0.5 rounded-full font-bold',
                        isSelected
                          ? 'bg-black/15 dark:bg-white/20 text-[var(--accent-ink)]'
                          : 'bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--line)]',
                      )}
                    >
                      {index + 1} ↔ {matchedLetter}
                    </span>
                  )}

                  {hasMatch && !isSubmitted && (
                    <button
                      type="button"
                      onClick={() => handleRemoveMatch(pair.id)}
                      aria-label={`Batalkan pasangan ${pair.left}`}
                      className="text-[11px] text-[var(--text-secondary)] hover:underline font-mono font-bold px-2 py-1 rounded-lg min-h-[36px] cursor-pointer"
                    >
                      Batal
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column */}
        <div className="space-y-2.5">
          <span className="font-mono text-[11px] text-[var(--text-tertiary)] uppercase tracking-wider block mb-1 font-bold">
            Kolom B (Pasangan Kaidah)
          </span>
          {shuffledRights.map((item, index) => {
            const matchedLeftId = Object.keys(matches).find((k) => matches[k] === item.id);
            const matchedNum = getLeftNumber(matchedLeftId);
            const isUsed = matchedLeftId !== undefined;
            const letter = String.fromCharCode(65 + index);

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleRightClick(item.id)}
                disabled={isSubmitted || !selectedLeft}
                className={clsx(
                  'w-full text-left p-3.5 sm:p-4 rounded-2xl border transition-all text-xs sm:text-sm flex items-center justify-between gap-3 min-h-[48px]',
                  isUsed
                    ? 'apple-sub-box border-2 border-[var(--accent)]/50 text-[var(--text-primary)]'
                    : selectedLeft
                      ? 'apple-card border-2 border-[var(--accent)]/55 text-[var(--text-primary)] cursor-pointer shadow-xs'
                      : 'apple-sub-box border-[var(--line)] text-[var(--text-secondary)] opacity-80',
                )}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-6 h-6 rounded-lg apple-sub-box border border-[var(--line)] text-xs font-mono flex items-center justify-center font-bold text-[var(--text-primary)] shrink-0">
                    {letter}
                  </span>
                  <span className="font-medium">{item.text}</span>
                </div>
                {matchedNum !== null && (
                  <span className="font-mono text-[11px] bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--line)] px-2 py-0.5 rounded-full font-bold shrink-0">
                    {matchedNum} ↔ {letter}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="flex items-center justify-between pt-2">
        <button
          type="button"
          onClick={handleReset}
          className="flex items-center gap-1.5 min-h-[44px] px-2 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-mono font-bold cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset Pasangan</span>
        </button>

        <button
          type="button"
          disabled={!allMatched}
          onClick={handleCheck}
          className={clsx(
            'px-6 py-2.5 rounded-2xl font-bold text-xs font-mono transition-all shadow-xs min-h-[44px]',
            allMatched
              ? 'bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 cursor-pointer'
              : 'apple-sub-box text-[var(--text-tertiary)] cursor-not-allowed border border-[var(--line)] opacity-60',
          )}
        >
          Periksa Pasangan
        </button>
      </div>

      {/* Result Explanation + Correct Answer Key */}
      {isSubmitted && (
        <div
          role="status"
          aria-live="polite"
          className={clsx(
            'p-5 rounded-2xl border transition-all space-y-3',
            allCorrect
              ? 'bg-emerald-500/10 border-emerald-500/40 text-[var(--text-primary)]'
              : 'bg-rose-500/10 border-rose-500/35 text-[var(--text-primary)]',
          )}
        >
          <div className="flex items-center gap-2 font-bold text-sm">
            {allCorrect ? (
              <>
                <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Semua pasangan cocok dengan tepat! (+{exercise.points} Poin)</span>
              </>
            ) : (
              <>
                <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                <span className="text-rose-700 dark:text-rose-300">
                  Beberapa pasangan belum tepat. Periksa kunci pasangan baku di bawah:
                </span>
              </>
            )}
          </div>

          {!allCorrect && (
            <div className="p-3.5 rounded-xl apple-card border border-[var(--line)] space-y-1.5 text-xs">
              <span className="font-mono text-[10px] uppercase font-bold text-[var(--text-tertiary)] block">
                Kunci Pasangan Baku:
              </span>
              {exercise.pairs.map((p, idx) => (
                <div key={p.id} className="flex items-start gap-2">
                  <span className="font-mono font-bold text-[var(--text-primary)] shrink-0">
                    {idx + 1}.
                  </span>
                  <span className="text-[var(--text-primary)]">
                    <strong>{p.left}</strong> → {p.right}
                  </span>
                </div>
              ))}
            </div>
          )}

          <p className="text-xs text-[var(--text-secondary)] leading-relaxed pt-1 border-t border-[var(--line)]">
            <strong>Pembahasan:</strong> {exercise.explanation}
          </p>
        </div>
      )}
    </div>
  );
}
