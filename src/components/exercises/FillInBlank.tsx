'use client';

import React, { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, HelpCircle, RefreshCw, Volume2, Check } from 'lucide-react';
import { FillBlankExercise } from '@/types/exercise';
import { playNativeAudio } from '@/services/speech';
import { clsx } from 'clsx';

interface Props {
  exercise: FillBlankExercise;
  onAnswerChecked?: (isCorrect: boolean) => void;
}

export function FillInBlank({ exercise, onAnswerChecked }: Props) {
  const [userInputs, setUserInputs] = useState<string[]>(
    exercise.targets.map(() => '')
  );
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    setUserInputs(exercise.targets.map(() => ''));
    setIsSubmitted(false);
    setShowHint(false);
  }, [exercise.id]);

  const normalize = (s: string) => {
    return (s || '')
      .trim()
      .toLowerCase()
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201C\u201D]/g, '"')
      .replace(/[.,!?;:]+$/g, '')
      .replace(/\s+/g, ' ');
  };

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

  // Render sentence with input targets replacing [___]
  const sentenceParts = exercise.sentence.split(/\[___\]/);

  return (
    <form onSubmit={handleCheck} className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-[var(--text-tertiary)] uppercase tracking-wider font-bold">
          Isian Rumpang (Cloze) · {exercise.points} Pts
        </span>
        <button
          type="button"
          onClick={() => playNativeAudio(exercise.sentence.replace(/\[___\]/g, '... '))}
          className="flex items-center gap-1.5 text-xs text-[var(--text-primary)] hover:text-[var(--text-primary)] transition-colors font-mono font-bold tactile-btn cursor-pointer"
        >
          <Volume2 className="w-3.5 h-3.5" />
          <span>Audio Kalimat</span>
        </button>
      </div>

      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
        {exercise.instruction}
      </p>

      {/* Sentence Box */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#1C1C1C] border border-[var(--line)] shadow-xs leading-loose text-base sm:text-lg text-[var(--text-primary)] font-serif">
        {sentenceParts.map((part, index) => (
          <React.Fragment key={index}>
            <span>{part}</span>
            {index < exercise.targets.length && (
              <span className="inline-block mx-1.5 my-1 align-baseline">
                <input
                  type="text"
                  aria-label={`Isian kata ke-${index + 1}`}
                  value={userInputs[index] || ''}
                  onChange={(e) => handleInputChange(index, e.target.value)}
                  placeholder="ketik di sini..."
                  className={clsx(
                    'px-3 py-1.5 text-base rounded-xl border font-sans font-medium outline-none focus:ring-2 focus:ring-[#b81d18] transition-all text-center min-w-[140px]',
                    isSubmitted
                      ? isTargetCorrect(index)
                        ? 'bg-[var(--ctrl)] border-2 border-[var(--accent)]/50 text-[var(--text-primary)] dark:text-[#FFFFFF] font-bold shadow-xs'
                        : 'bg-rose-500/10 dark:bg-rose-500/20 border-2 border-rose-400 text-rose-700 dark:text-rose-400 font-semibold'
                      : 'bg-[#F8FAFC] dark:bg-[#000000] border-[var(--line)] text-[var(--text-primary)] focus:border-[var(--accent)]'
                  )}
                />
              </span>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Word Bank if available */}
      {exercise.wordBank && exercise.wordBank.length > 0 && (
        <div className="space-y-2 p-4 rounded-2xl apple-sub-box shadow-2xs">
          <span className="font-mono text-[11px] text-[var(--text-tertiary)] uppercase tracking-wider block font-bold">
            Bank Kata (Klik untuk memasukkan):
          </span>
          <div className="flex flex-wrap gap-2">
            {exercise.wordBank.map((word) => (
              <button
                key={word}
                type="button"
                onClick={() => handleWordBankClick(word)}
                className="px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold bg-white dark:bg-[#000000] hover:bg-[var(--accent)] hover:text-white border border-[var(--line)] text-[var(--text-primary)] transition-all tactile-btn shadow-2xs cursor-pointer"
              >
                {word}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Hints & Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={() => setShowHint(!showHint)}
          className="flex items-center gap-1.5 text-xs text-[var(--text-tertiary)] hover:text-[var(--text-primary)] dark:hover:text-[#FFFFFF] transition-colors font-mono font-semibold tactile-btn cursor-pointer"
        >
          <HelpCircle className="w-3.5 h-3.5 text-[var(--text-primary)]" />
          <span>{showHint ? 'Sembunyikan Petunjuk' : 'Lihat Petunjuk'}</span>
        </button>

        <div className="flex items-center gap-2 ml-auto">
          <button
            type="button"
            onClick={handleReset}
            className="p-2.5 rounded-2xl border border-[var(--line)] apple-sub-box hover:bg-[var(--ctrl)] text-[var(--text-tertiary)] hover:text-[var(--text-primary)] dark:hover:text-[#FFFFFF] transition-colors tactile-btn min-h-[44px] cursor-pointer"
            title="Reset Isian"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 font-bold text-xs font-mono transition-all shadow-xs tactile-btn min-h-[44px] cursor-pointer"
          >
            Periksa Jawaban
          </button>
        </div>
      </div>

      {showHint && exercise.targets[0]?.hint && (
        <div className="p-4 rounded-2xl apple-sub-box text-[var(--text-primary)] text-xs shadow-2xs">
          <strong className="text-[var(--text-primary)]">Petunjuk:</strong> {exercise.targets[0].hint}
        </div>
      )}

      {/* Explanation Banner */}
      {isSubmitted && (
        <div
          role="status"
          aria-live="polite"
          className={clsx(
            'p-5 rounded-2xl border transition-all space-y-2 animate-in fade-in duration-200 shadow-2xs',
            allCorrect
              ? 'bg-[var(--ctrl)] border-[var(--accent)]/35 dark:border-white/25 text-[var(--text-primary)]'
              : 'bg-rose-500/10 dark:bg-rose-500/20 border-rose-300 dark:border-rose-800 text-[var(--text-primary)]'
          )}
        >
          <div className="flex items-center gap-2 font-bold text-sm">
            {allCorrect ? (
              <>
                <Check className="w-5 h-5 text-[var(--text-primary)]" />
                <span className="text-[var(--text-primary)]">Luar biasa! Seluruh kata yang diisikan tepat. (+{exercise.points} Pts)</span>
              </>
            ) : (
              <>
                <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400" />
                <span className="text-rose-700 dark:text-rose-400">
                  Kunci jawaban baku:{' '}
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
