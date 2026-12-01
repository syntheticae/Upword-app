import React, { useState, useEffect, useMemo } from 'react';
import { XCircle, Check } from 'lucide-react';
import { MultipleChoiceExercise } from '@/types/exercise';
import { renderInlineMarkdown } from '@/components/ui/RichMarkdown';
import { shuffleLessonExerciseWithSeed } from '../../lib/optionShuffle';
import { clsx } from 'clsx';

interface Props {
  exercise: MultipleChoiceExercise;
  onAnswerSelected?: (isCorrect: boolean, selectedId: string) => void;
}

export function MultipleChoice({ exercise, onAnswerSelected }: Props) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [retrySeed, setRetrySeed] = useState<number>(() => Date.now());

  useEffect(() => {
    setSelectedId(null);
    setSubmitted(false);
    setRetrySeed((s) => s + 1);
  }, [exercise.id]);

  const displayedExercise = useMemo(
    () => shuffleLessonExerciseWithSeed(exercise, retrySeed),
    [exercise, retrySeed],
  );

  const handleSelect = (id: string) => {
    if (submitted) return;
    setSelectedId(id);
    setSubmitted(true);
    const isCorrect = id === displayedExercise.correctAnswerId;
    if (onAnswerSelected) {
      onAnswerSelected(isCorrect, id);
    }
  };

  const handleReset = () => {
    setSelectedId(null);
    setSubmitted(false);
    setRetrySeed((s) => s + 1);
  };

  const isCorrect = selectedId === displayedExercise.correctAnswerId;
  const selectedOption = displayedExercise.options.find((o) => o.id === selectedId);
  const correctOption = displayedExercise.options.find(
    (o) => o.id === displayedExercise.correctAnswerId,
  );

  return (
    <div className="space-y-6">
      {/* Exercise Instruction & Prompt */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs text-[var(--text-tertiary)] uppercase tracking-wider font-bold">
            Pilihan Ganda · {displayedExercise.points} Pts
          </span>
        </div>

        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          {renderInlineMarkdown(displayedExercise.instruction)}
        </p>

        {displayedExercise.contextSnippet && (
          <div className="p-4 rounded-2xl apple-sub-box border-l-4 border-l-[var(--acc)] italic text-sm text-[var(--text-primary)]">
            &ldquo;{renderInlineMarkdown(displayedExercise.contextSnippet)}&rdquo;
          </div>
        )}

        <div className="p-5 rounded-2xl apple-sub-box">
          <h3 className="text-base sm:text-lg font-serif font-bold text-[var(--text-primary)] leading-snug">
            {renderInlineMarkdown(displayedExercise.question)}
          </h3>
        </div>
      </div>

      {/* Options Grid */}
      <div role="radiogroup" aria-label={displayedExercise.question} className="space-y-2.5">
        {displayedExercise.options.map((option, oIdx) => {
          const isSelected = selectedId === option.id;
          const isThisCorrect = option.id === displayedExercise.correctAnswerId;

          let cardStyle = 'apple-card border-[var(--line)] text-[var(--text-primary)] hover:border-[var(--accent)]/50';

          if (submitted) {
            if (isThisCorrect) {
              cardStyle = 'gm-option-correct border-2 text-[var(--text-primary)] font-bold';
            } else if (isSelected && !isThisCorrect) {
              cardStyle = 'apple-sub-box border-[var(--line-strong)] text-[var(--mut)] line-through font-semibold';
            } else {
              cardStyle = 'apple-sub-box border-[var(--line)] opacity-50 text-[var(--text-tertiary)]';
            }
          } else if (isSelected) {
            cardStyle = 'bg-[var(--accent)] text-[var(--accent-ink)] shadow-xs font-bold border-transparent';
          }

          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => handleSelect(option.id)}
              disabled={submitted}
              className={clsx(
                'w-full text-left p-4 rounded-2xl border transition-all flex items-start justify-between gap-3 cursor-pointer disabled:cursor-default min-h-[48px]',
                cardStyle,
              )}
            >
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <span className="w-6 h-6 rounded-lg apple-sub-box border border-[var(--line)] font-mono text-xs flex items-center justify-center font-bold text-[var(--text-primary)] shrink-0 mt-0.5">
                  {['A', 'B', 'C', 'D'][oIdx] || oIdx + 1}
                </span>
                <span className="text-xs sm:text-sm leading-relaxed">
                  {renderInlineMarkdown(option.text)}
                </span>
              </div>

              {submitted && isThisCorrect && (
                <Check className="w-5 h-5 gm-accent-text shrink-0" aria-hidden="true" />
              )}
              {submitted && isSelected && !isThisCorrect && (
                <XCircle className="w-5 h-5 text-[var(--mut)] shrink-0" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      {/* Dual Explanation Banner (Selected Error + Correct Answer Rationale) */}
      {submitted && (
        <div
          role="status"
          aria-live="polite"
          className={clsx(
            'p-5 rounded-2xl border text-xs sm:text-sm space-y-2.5',
            isCorrect
              ? 'gm-callout text-[var(--text-primary)]'
              : 'apple-sub-box border-[var(--line-strong)] text-[var(--text-primary)]',
          )}
        >
          <div className="flex items-center justify-between gap-2 font-bold">
            <span className="flex items-center gap-2">
              {isCorrect ? (
                <>
                  <Check className="w-4 h-4 gm-accent-text shrink-0" />
                  <span>Jawaban Tepat! (+{displayedExercise.points} Poin)</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-[var(--mut)] shrink-0" />
                  <span className="text-[var(--text-primary)]">Kurang Tepat · Lihat Perbandingan Kaidah</span>
                </>
              )}
            </span>

            <button
              type="button"
              onClick={handleReset}
              className="text-xs font-mono font-bold text-[var(--text-primary)] hover:underline cursor-pointer px-3 py-1.5 rounded-lg min-h-[44px] inline-flex items-center shrink-0"
            >
              Ulangi
            </button>
          </div>

          {!isCorrect && selectedOption?.explanation && (
            <p className="text-xs leading-relaxed text-[var(--text-secondary)] pt-2 border-t border-[var(--line)]">
              <strong className="text-[var(--text-primary)]">
                Mengapa &ldquo;{renderInlineMarkdown(selectedOption.text)}&rdquo; keliru:
              </strong>{' '}
              {renderInlineMarkdown(selectedOption.explanation)}
            </p>
          )}

          <p className="text-xs leading-relaxed text-[var(--text-secondary)] pt-2 border-t border-[var(--line)]">
            <strong className="gm-accent-text">
              {isCorrect
                ? 'Pembahasan:'
                : `Kunci Benar ("${correctOption?.text || ''}"):`}
            </strong>{' '}
            {renderInlineMarkdown(
              correctOption?.explanation ||
                displayedExercise.grammarTip ||
                'Kaidah gramatikal sesuai dengan struktur kalimat baku.',
            )}
          </p>
        </div>
      )}
    </div>
  );
}
