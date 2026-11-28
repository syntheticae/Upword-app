import React, { useMemo, useState } from 'react';
import { Volume2, RotateCcw, CheckCircle2, Sparkles } from 'lucide-react';
import { PARAPHRASING_TASKS_DATA, ParaphraseTask } from '@/data/upword-matrices';
import { playTextToSpeech } from '@/services/speech';
import { clsx } from 'clsx';

const STOP_WORDS = new Set(['the', 'a', 'an', 'of', 'to', 'in', 'on', 'at', 'is', 'are', 'was', 'were', 'and', 'or', 'that', 'this']);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9'\s-]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
}

function evaluateParaphrase(userInput: string, task: ParaphraseTask): {
  overlapPct: number;
  hasStructuralSignal: boolean;
  verdict: string;
} {
  const input = userInput.trim();
  if (!input) {
    return {
      overlapPct: 0,
      hasStructuralSignal: false,
      verdict: 'Ketik parafrasemu terlebih dahulu untuk mendapatkan evaluasi kesesuaian struktur.',
    };
  }

  const candidates = [task.sampleParaphrase, ...(task.acceptableVariations || [])];
  const userTokens = new Set(tokenize(input));

  let bestOverlap = 0;
  for (const ref of candidates) {
    const refTokens = tokenize(ref);
    if (refTokens.length === 0) continue;
    const hits = refTokens.filter((tok) => userTokens.has(tok)).length;
    bestOverlap = Math.max(bestOverlap, Math.round((hits / refTokens.length) * 100));
  }

  const lower = input.toLowerCase();
  let hasStructuralSignal = false;
  if (task.technique === 'Active to Passive') {
    hasStructuralSignal = /\b(is|are|was|were|be|been|being)\s+\w+(ed|en|t)\b/.test(lower) || /\bby\b/.test(lower);
  } else if (task.technique === 'Nominalization') {
    hasStructuralSignal = /\b\w+(tion|sion|ment|ity|ance|ence|al|ure|ship)\b/.test(lower);
  } else {
    hasStructuralSignal = /^([a-z]+(ing|ed|en)\b|having\s)/i.test(lower) || /,\s/.test(lower);
  }

  const sameAsOriginal = input.toLowerCase() === task.originalSentence.trim().toLowerCase();
  if (sameAsOriginal) {
    return {
      overlapPct: 0,
      hasStructuralSignal: false,
      verdict: 'Kalimat masih identik dengan kalimat asal. Coba ubah struktur sintaksisnya.',
    };
  }

  if (bestOverlap >= 60 && hasStructuralSignal) {
    return {
      overlapPct: bestOverlap,
      hasStructuralSignal,
      verdict: 'Sangat baik! Struktur teknik dan pemilihan diksi akademis sudah selaras dengan model acuan.',
    };
  }

  if (hasStructuralSignal || bestOverlap >= 40) {
    return {
      overlapPct: bestOverlap,
      hasStructuralSignal,
      verdict: 'Arah transformasi sudah bagus! Bandingkan ketepatan frasa intinya dengan contoh acuan di bawah.',
    };
  }

  return {
    overlapPct: bestOverlap,
    hasStructuralSignal,
    verdict: `Pastikan teknik "${task.technique}" sudah diterapkan (cek penanda struktur pada contoh acuan).`,
  };
}

export function SyntaxView() {
  const [selectedTaskIndex, setSelectedTaskIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [isRevealed, setIsRevealed] = useState(false);
  const [techniqueFilter, setTechniqueFilter] = useState<'all' | 'Active to Passive' | 'Nominalization' | 'Clause to Participle'>('all');

  const filteredTasks = PARAPHRASING_TASKS_DATA.filter((t) =>
    techniqueFilter === 'all' ? true : t.technique === techniqueFilter,
  );

  const currentTask: ParaphraseTask | undefined = filteredTasks[selectedTaskIndex] || filteredTasks[0];

  const evaluation = useMemo(() => {
    if (!currentTask || !isRevealed) return null;
    return evaluateParaphrase(userInput, currentTask);
  }, [currentTask, isRevealed, userInput]);

  const handleReset = () => {
    setUserInput('');
    setIsRevealed(false);
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Header Intro */}
      <div className="p-5 sm:p-6 rounded-3xl apple-card space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)]" />
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
            Syntactic Density &amp; Paraphrasing Engine
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-[var(--text-primary)]">
          Transformasi Kalimat &amp; Peningkatan Ragam Bahasa
        </h2>
        <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-3xl leading-relaxed">
          Latih kemampuan memparafrase kalimat akademis menggunakan 3 teknik utama: Active-to-Passive, Nominalisasi frasa verba, dan Reduksi Klausa menjadi Participle Phrase.
        </p>

        <div className="chips-scroll pt-1">
          {(['all', 'Active to Passive', 'Nominalization', 'Clause to Participle'] as const).map((tech) => (
            <button
              key={tech}
              type="button"
              onClick={() => {
                setTechniqueFilter(tech);
                setSelectedTaskIndex(0);
                handleReset();
              }}
              className={clsx('chip-pill', techniqueFilter === tech && 'on')}
            >
              {tech === 'all' ? 'Semua Teknik' : tech}
            </button>
          ))}
        </div>
      </div>

      {currentTask ? (
        <div className="p-5 sm:p-8 rounded-3xl apple-card space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--line)] text-xs font-mono">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-[var(--ctrl)] text-[var(--text-primary)] font-bold">
                {currentTask.technique}
              </span>
              <span className="text-[var(--text-tertiary)]">Fokus: {currentTask.targetFocus}</span>
            </div>
            <span className="text-[var(--text-tertiary)]">
              Tugas {selectedTaskIndex + 1} dari {filteredTasks.length}
            </span>
          </div>

          {/* Original Sentence */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-primary)] font-bold">
                Kalimat Asal (Original Prompt):
              </span>
              <button
                type="button"
                onClick={() => playTextToSpeech(currentTask.originalSentence)}
                aria-label="Dengarkan kalimat asal"
                className="p-2 min-h-[40px] min-w-[40px] rounded-xl apple-sub-box text-[var(--text-primary)] flex items-center justify-center cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 rounded-2xl apple-sub-box text-sm sm:text-base font-serif font-bold text-[var(--text-primary)] leading-relaxed">
              "{currentTask.originalSentence}"
            </div>
          </div>

          {/* Input Area */}
          <div className="space-y-3">
            <label
              htmlFor="syntax-paraphrase-input"
              className="text-xs font-mono uppercase tracking-wider text-[var(--text-primary)] block font-bold"
            >
              Ketikkan Hasil Parafrasemu (Teknik: {currentTask.technique}):
            </label>
            <textarea
              id="syntax-paraphrase-input"
              rows={3}
              value={userInput}
              onChange={(e) => {
                setUserInput(e.target.value);
                if (isRevealed) setIsRevealed(false);
              }}
              placeholder="Tulis rekonstruksi kalimat akademis Anda di sini..."
              className="w-full p-4 rounded-2xl apple-sub-box border border-[var(--line)] text-base font-sans text-[var(--text-primary)] outline-none focus:border-[var(--accent)] resize-none placeholder:text-[var(--text-tertiary)]"
            />
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setIsRevealed(true)}
                className="px-5 py-2.5 min-h-[44px] rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-mono font-bold hover:opacity-90 transition-all cursor-pointer shadow-xs"
              >
                Periksa &amp; Bandingkan Acuan
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset jawaban"
                className="px-3.5 py-2.5 min-h-[44px] min-w-[44px] rounded-xl apple-sub-box text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all flex items-center justify-center cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Heuristic Evaluation + Reference Solution */}
          {isRevealed && (
            <div className="p-5 sm:p-6 rounded-2xl apple-sub-box space-y-4 text-xs">
              {evaluation && (
                <div className="p-3.5 rounded-xl apple-card border border-[var(--line)] space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                      {evaluation.hasStructuralSignal ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Sparkles className="w-4 h-4 text-[var(--text-primary)]" />
                      )}
                      <span>Evaluasi Transformasi Otomatis</span>
                    </span>
                    {userInput.trim().length > 0 && (
                      <span className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-[var(--ctrl)] font-bold text-[var(--text-primary)]">
                        Keselarasan Leksikal {evaluation.overlapPct}%
                      </span>
                    )}
                  </div>
                  <p className="text-[var(--text-secondary)] leading-relaxed">{evaluation.verdict}</p>
                </div>
              )}

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                    ✓ Rekomendasi Parafrase Baku (Top-Tier Academic):
                  </span>
                  <button
                    type="button"
                    onClick={() => playTextToSpeech(currentTask.sampleParaphrase)}
                    aria-label="Dengarkan parafrase acuan"
                    className="p-1.5 rounded-lg text-[var(--text-primary)] cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="p-3.5 rounded-xl apple-card text-sm font-serif font-bold text-[var(--text-primary)]">
                  "{currentTask.sampleParaphrase}"
                </div>
              </div>

              {currentTask.acceptableVariations && currentTask.acceptableVariations.length > 0 && (
                <div className="space-y-1.5">
                  <span className="font-mono text-[11px] font-bold text-[var(--text-primary)] uppercase block">
                    Variasi Lain yang Diterima:
                  </span>
                  <ul className="space-y-1">
                    {currentTask.acceptableVariations.map((v, idx) => (
                      <li
                        key={idx}
                        className="font-mono text-xs text-[var(--text-primary)] pl-3 border-l-2 border-[var(--accent)]/50 font-medium"
                      >
                        "{v}"
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-1 pt-2 border-t border-[var(--line)]">
                <span className="font-mono font-bold text-[var(--text-primary)] block">
                  Penjelasan Transformasi Sintaksis:
                </span>
                <p className="text-[var(--text-secondary)] leading-relaxed">{currentTask.explanation}</p>
              </div>
            </div>
          )}

          {/* Stepper Navigation */}
          <div className="flex items-center justify-between pt-4 border-t border-[var(--line)]">
            <button
              type="button"
              onClick={() => {
                setSelectedTaskIndex((prev) => Math.max(0, prev - 1));
                handleReset();
              }}
              disabled={selectedTaskIndex === 0}
              className="px-4 py-2.5 min-h-[44px] rounded-xl apple-sub-box text-xs font-mono text-[var(--text-primary)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
            >
              ← Tugas Sebelumnya
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedTaskIndex((prev) => Math.min(filteredTasks.length - 1, prev + 1));
                handleReset();
              }}
              disabled={selectedTaskIndex >= filteredTasks.length - 1}
              className="px-5 py-2.5 min-h-[44px] rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-mono font-bold hover:opacity-90 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed shadow-xs"
            >
              Tugas Berikutnya →
            </button>
          </div>
        </div>
      ) : (
        <div className="p-12 text-center text-xs font-mono text-[var(--text-tertiary)]">
          Tidak ada tugas untuk teknik ini.
        </div>
      )}
    </div>
  );
}
