import React, { useState, useEffect } from 'react';
import { XCircle, HelpCircle, RefreshCw, Volume2, Check } from 'lucide-react';
import { FillBlankExercise } from '@/types/exercise';
import { playNativeAudio } from '@/services/speech';
import { clsx } from 'clsx';

interface Props {
  exercise: FillBlankExercise;
  onAnswerChecked?: (isCorrect: boolean) => void;
}

export function FillInBlank({ exercise, onAnswerChecked }: Props) {
  const [userInputs, setUserInputs] = useState<string[]>(exercise.targets.map(() => ''));
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    setUserInputs(exercise.targets.map(() => ''));
    setIsSubmitted(false);
    setShowHint(false);
  }, [exercise.id, exercise.targets]);

  const normalize = (s: string) =>
    (s || '')
      .trim()
      .toLowerCase()
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201C\u201D]/g, '"')
      .replace(/[.,!?;:]+$/g, '')
      .replace(/\s+/g, ' ');

  const handleInputChange = (index: number, val: string) => {
    const next = [...userInputs];
    next[index] = val;
    setUserInputs(next);
    setIsSubmitted(false);
  };

  const handleWordBankClick = (word: string) => {
    const emptyIndex = userInputs.findIndex((t) => t.trim() === '');
    const targetIndex = emptyIndex !== -1 ? emptyIndex : 0;
    handleInputChange(targetIndex, word);
  };

  const isTargetCorrect = (index: number): boolean => {
    const input = normalize(userInputs[index]);
    const target = exercise.targets[index];
    if (!target) return false;
    return target.correctAnswers.some((ans) => normalize(ans) === input);
  };

  const allCorrect = exercise.targets.every((_, i) => isTargetCorrect(i));

  const handleCheck = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsSubmitted(true);
    if (onAnswerChecked) {
      onAnswerChecked(allCorrect);
    }
  };

  const handleReset = () => {
    setUserInputs(exercise.targets.map(() => ''));
    setIsSubmitted(false);
    setShowHint(false);
  };

  const sentenceParts = exercise.sentence.split(/\[___\]/);

  const handlePlaySentence = () => {
    if (isSubmitted) {
      // Speak the complete natural sentence once checked
      let idx = 0;
      const completed = exercise.sentence.replace(/\[___\]/g, () => {
        const ans = exercise.targets[idx]?.correctAnswers[0] || '';
        idx += 1;
        return ans;
      });
      playNativeAudio(completed);
    } else {
      playNativeAudio(exercise.sentence.replace(/\[___\]/g, ' blank '));
    }
  };

  const availableHints = exercise.targets
    .map((t, i) => ({ index: i + 1, hint: t.hint }))
    .filter((item): item is { index: number; hint: string } => Boolean(item.hint));

  return (
    <form onSubmit={handleCheck} className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs text-[var(--text-tertiary)] uppercase tracking-wider font-bold">
          Isian Rumpang (Cloze) · {exercise.points} Pts
        </span>
        <button
          type="button"
          onClick={handlePlaySentence}
          className="flex items-center gap-1.5 px-3 py-1.5 min-h-[40px] rounded-xl apple-sub-box text-xs text-[var(--text-primary)] font-mono font-bold cursor-pointer"
        >
          <Volume2 className="w-3.5 h-3.5" />
          <span>{isSubmitted ? 'Dengar Kalimat Lengkap' : 'Audio Kalimat'}</span>
        </button>
      </div>

      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
        {exercise.instruction}
      </p>

      {/* Sentence Box */}
      <div className="p-5 sm:p-6 rounded-3xl apple-sub-box border border-[var(--line)] leading-loose text-base sm:text-lg text-[var(--text-primary)] font-serif">
        {sentenceParts.map((part, index) => (
          <React.Fragment key={index}>
            <span>{part}</span>
            {index < exercise.targets.length && (
              <span className="inline-block mx-1.5 my-1 align-baseline">
                <input
                  type="text"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  aria-label={`Isian kata ke-${index + 1}`}
                  value={userInputs[index] || ''}
                  onChange={(e) => handleInputChange(index, e.target.value)}
                  placeholder="ketik..."
                  className={clsx(
                    'px-3 py-1.5 text-base rounded-xl border font-sans font-medium outline-none transition-all text-center min-w-[136px]',
                    isSubmitted
                      ? isTargetCorrect(index)
                        ? 'bg-emerald-500/15 border-2 border-emerald-600 text-[var(--text-primary)] font-bold'
                        : 'bg-rose-500/15 border-2 border-rose-500 text-rose-700 dark:text-rose-300 font-semibold'
                      : 'apple-card border-[var(--line)] text-[var(--text-primary)] focus:border-[var(--accent)]',
                  )}
                />
              </span>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Word Bank */}
      {exercise.wordBank && exercise.wordBank.length > 0 && (
        <div className="space-y-2 p-4 rounded-2xl apple-sub-box">
          <span className="font-mono text-[11px] text-[var(--text-tertiary)] uppercase tracking-wider block font-bold">
            Bank Kata (Ketuk untuk memasukkan):
          </span>
          <div className="flex flex-wrap gap-2">
            {exercise.wordBank.map((word) => (
              <button
                key={word}
                type="button"
                onClick={() => handleWordBankClick(word)}
                className="px-3.5 py-2 min-h-[40px] rounded-xl text-xs font-mono font-semibold apple-card hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] border border-[var(--line)] text-[var(--text-primary)] transition-all cursor-pointer"
              >
                {word}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Hints & Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        {availableHints.length > 0 && (
          <button
            type="button"
            onClick={() => setShowHint(!showHint)}
            className="flex items-center gap-1.5 min-h-[44px] px-2 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors font-mono font-semibold cursor-pointer"
          >
            <HelpCircle className="w-4 h-4 text-[var(--text-primary)]" />
            <span>{showHint ? 'Sembunyikan Petunjuk' : 'Lihat Petunjuk'}</span>
          </button>
        )}

        <div className="flex items-center gap-2 ml-auto">
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset isian"
            className="p-2.5 min-h-[44px] min-w-[44px] rounded-2xl border border-[var(--line)] apple-sub-box text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center justify-center cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 min-h-[44px] rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 font-bold text-xs font-mono transition-all shadow-xs cursor-pointer"
          >
            Periksa Jawaban
          </button>
        </div>
      </div>

      {/* Show hints for ALL blanks */}
      {showHint && availableHints.length > 0 && (
        <div className="p-4 rounded-2xl apple-sub-box text-[var(--text-primary)] text-xs space-y-1.5">
          <strong className="block font-mono uppercase text-[11px] text-[var(--text-tertiary)]">
            Petunjuk Isian:
          </strong>
          {availableHints.map((h) => (
            <p key={h.index} className="leading-relaxed">
              {availableHints.length > 1 && <strong>Isian #{h.index}: </strong>}
              {h.hint}
            </p>
          ))}
        </div>
      )}

      {/* Explanation Banner */}
      {isSubmitted && (
        <div
          role="status"
          aria-live="polite"
          className={clsx(
            'p-5 rounded-2xl border transition-all space-y-2',
            allCorrect
              ? 'bg-emerald-500/10 border-emerald-500/40 text-[var(--text-primary)]'
              : 'bg-rose-500/10 border-rose-500/35 text-[var(--text-primary)]',
          )}
        >
          <div className="flex items-center gap-2 font-bold text-sm">
            {allCorrect ? (
              <>
                <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Luar biasa! Seluruh kata yang diisikan tepat. (+{exercise.points} Pts)</span>
              </>
            ) : (
              <>
                <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                <span className="text-rose-700 dark:text-rose-300">
                  Kunci baku:{' '}
                  <span className="font-mono font-bold underline">
                    {exercise.targets.map((t) => t.correctAnswers[0]).join(', ')}
                  </span>
                </span>
              </>
            )}
          </div>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed pt-1 border-t border-[var(--line)]">
            <strong>Penjelasan:</strong> {exercise.explanation}
          </p>
        </div>
      )}
    </form>
  );
}
