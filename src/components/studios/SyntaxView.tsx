import React, { useMemo, useState } from 'react';
import { Volume2, RotateCcw, CheckCircle2, Sparkles, Keyboard, Puzzle } from 'lucide-react';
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

function buildPhraseChunks(sentence: string, seedId: string): { id: string; text: string }[] {
  const words = sentence.trim().split(/\s+/).filter(Boolean);
  const chunks: string[] = [];
  const step = words.length > 12 ? 3 : 2;
  for (let i = 0; i < words.length; i += step) {
    chunks.push(words.slice(i, i + step).join(' '));
  }
  const keyed = chunks.map((text, idx) => ({ id: `${seedId}-${idx}`, text }));
  // Deterministic shuffle per task ID so mobile chips aren't already in order
  let hash = 0;
  for (let i = 0; i < seedId.length; i++) {
    hash = (hash * 31 + seedId.charCodeAt(i)) >>> 0;
  }
  const copy = [...keyed];
  for (let i = copy.length - 1; i > 0; i--) {
    hash = (hash * 1664525 + 1013904223) >>> 0;
    const j = hash % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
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
      verdict: 'Susun frasa atau ketik parafrasemu terlebih dahulu untuk evaluasi struktur.',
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
      verdict: 'Kalimat masih identik dengan kalimat asal. Ubah struktur sintaksisnya.',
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
      verdict: 'Arah transformasi sudah bagus! Bandingkan ketepatan frasa intinya dengan model acuan.',
    };
  }

  return {
    overlapPct: bestOverlap,
    hasStructuralSignal,
    verdict: `Pastikan teknik "${task.technique}" sudah diterapkan (cek penanda struktur di contoh acuan).`,
  };
}

export function SyntaxView() {
  const [selectedTaskIndex, setSelectedTaskIndex] = useState(0);
  const [inputMode, setInputMode] = useState<'builder' | 'write'>('builder');
  const [pickedChunkIds, setPickedChunkIds] = useState<string[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isRevealed, setIsRevealed] = useState(false);
  const [techniqueFilter, setTechniqueFilter] = useState<'all' | 'Active to Passive' | 'Nominalization' | 'Clause to Participle'>('all');

  const filteredTasks = PARAPHRASING_TASKS_DATA.filter((t) =>
    techniqueFilter === 'all' ? true : t.technique === techniqueFilter,
  );

  const currentTask: ParaphraseTask | undefined = filteredTasks[selectedTaskIndex] || filteredTasks[0];

  const phraseChunks = useMemo(() => {
    if (!currentTask) return [];
    return buildPhraseChunks(currentTask.sampleParaphrase, currentTask.id);
  }, [currentTask]);

  const assembledSentence = useMemo(() => {
    const map = new Map(phraseChunks.map((c) => [c.id, c.text]));
    return pickedChunkIds.map((id) => map.get(id)).filter(Boolean).join(' ');
  }, [phraseChunks, pickedChunkIds]);

  const effectiveInput = inputMode === 'builder' ? assembledSentence : userInput;

  const evaluation = useMemo(() => {
    if (!currentTask || !isRevealed) return null;
    return evaluateParaphrase(effectiveInput, currentTask);
  }, [currentTask, isRevealed, effectiveInput]);

  const handleReset = () => {
    setUserInput('');
    setPickedChunkIds([]);
    setIsRevealed(false);
  };

  return (
    <div className="space-y-4 pb-6">
      {/* Compact Technique Filter + Mode Switcher */}
      <div className="p-4 rounded-3xl apple-card space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="eyebrow">Mode Latihan</span>
          <div className="inline-flex items-center gap-1 p-1 rounded-full apple-sub-box border border-[var(--line)]">
            <button
              type="button"
              onClick={() => {
                setInputMode('builder');
                setIsRevealed(false);
              }}
              className={clsx(
                'px-3 min-h-[34px] rounded-full text-xs font-bold inline-flex items-center gap-1',
                inputMode === 'builder'
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                  : 'text-[var(--text-secondary)]',
              )}
            >
              <Puzzle className="w-3.5 h-3.5" />
              <span>Susun Frasa</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setInputMode('write');
                setIsRevealed(false);
              }}
              className={clsx(
                'px-3 min-h-[34px] rounded-full text-xs font-bold inline-flex items-center gap-1',
                inputMode === 'write'
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                  : 'text-[var(--text-secondary)]',
              )}
            >
              <Keyboard className="w-3.5 h-3.5" />
              <span>Ketik Mandiri</span>
            </button>
          </div>
        </div>

        <div className="chips-scroll">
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
              style={{ minHeight: 36, padding: '0 12px', fontSize: 12 }}
            >
              {tech === 'all' ? 'Semua Teknik' : tech}
            </button>
          ))}
        </div>
      </div>

      {currentTask ? (
        <div className="p-4 sm:p-6 rounded-3xl apple-card space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--line)] text-xs">
            <span className="px-2.5 py-0.5 rounded-full bg-[var(--ctrl)] text-[var(--text-primary)] font-bold">
              {currentTask.technique}
            </span>
            <span className="text-[var(--text-tertiary)] font-semibold">
              Tugas {selectedTaskIndex + 1} / {filteredTasks.length}
            </span>
          </div>

          {/* Original Sentence */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="eyebrow">Kalimat Asal</span>
              <button
                type="button"
                onClick={() => playTextToSpeech(currentTask.originalSentence)}
                aria-label="Dengarkan kalimat asal"
                className="w-9 h-9 rounded-full apple-sub-box text-[var(--text-primary)] flex items-center justify-center"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            <div className="p-3.5 rounded-2xl apple-sub-box text-sm sm:text-base font-serif font-bold text-[var(--text-primary)] leading-relaxed">
              &ldquo;{currentTask.originalSentence}&rdquo;
            </div>
          </div>

          {/* Interactive Builder or Free-Text Mode */}
          {inputMode === 'builder' ? (
            <div className="space-y-3">
              <span className="eyebrow block">Ketuk Frasa Secara Berurutan ({currentTask.technique})</span>

              {/* Assembled Answer Tray */}
              <div className="min-h-[64px] p-3 rounded-2xl apple-sub-box border border-dashed border-[var(--line-strong)] flex flex-wrap gap-1.5 items-start">
                {pickedChunkIds.length === 0 ? (
                  <span className="text-xs text-[var(--text-tertiary)] py-1">
                    Ketuk potongan frasa di bawah untuk menyusun kalimat akademis...
                  </span>
                ) : (
                  pickedChunkIds.map((id) => {
                    const chunk = phraseChunks.find((c) => c.id === id);
                    if (!chunk) return null;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => {
                          setPickedChunkIds((prev) => prev.filter((x) => x !== id));
                          setIsRevealed(false);
                        }}
                        className="px-3 min-h-[36px] rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold"
                      >
                        {chunk.text}
                      </button>
                    );
                  })
                )}
              </div>

              {/* Available Phrase Chips */}
              <div className="flex flex-wrap gap-2">
                {phraseChunks.map((chunk) => {
                  const used = pickedChunkIds.includes(chunk.id);
                  return (
                    <button
                      key={chunk.id}
                      type="button"
                      disabled={used}
                      onClick={() => {
                        setPickedChunkIds((prev) => [...prev, chunk.id]);
                        setIsRevealed(false);
                      }}
                      className={clsx(
                        'px-3 min-h-[40px] rounded-xl border text-xs font-semibold transition-all',
                        used
                          ? 'opacity-30 apple-sub-box border-transparent'
                          : 'apple-card border-[var(--line-strong)] text-[var(--text-primary)]',
                      )}
                    >
                      {chunk.text}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <label htmlFor="syntax-paraphrase-input" className="eyebrow block">
                Tulis Parafrasemu ({currentTask.technique})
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
                className="w-full p-3.5 rounded-2xl apple-sub-box border border-[var(--line)] text-base font-sans text-[var(--text-primary)] outline-none focus:border-[var(--accent)] resize-none placeholder:text-[var(--text-tertiary)]"
              />
            </div>
          )}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsRevealed(true)}
              className="flex-1 min-h-[44px] px-4 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold shadow-xs"
            >
              Periksa &amp; Bandingkan Acuan
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset jawaban"
              className="w-11 h-11 rounded-2xl apple-sub-box text-[var(--text-secondary)] flex items-center justify-center shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Heuristic Evaluation + Reference Solution */}
          {isRevealed && (
            <div className="p-4 rounded-2xl apple-sub-box space-y-3.5 text-xs">
              {evaluation && (
                <div className="p-3 rounded-xl apple-card border border-[var(--line)] space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                      {evaluation.hasStructuralSignal ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Sparkles className="w-4 h-4 text-[var(--text-primary)]" />
                      )}
                      <span>Evaluasi Transformasi</span>
                    </span>
                    {effectiveInput.trim().length > 0 && (
                      <span className="text-[11px] px-2 py-0.5 rounded-md bg-[var(--ctrl)] font-bold text-[var(--text-primary)]">
                        Selaras {evaluation.overlapPct}%
                      </span>
                    )}
                  </div>
                  <p className="text-[var(--text-secondary)] leading-relaxed m-0">{evaluation.verdict}</p>
                </div>
              )}

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">
                    ✓ Model Parafrase Akademis
                  </span>
                  <button
                    type="button"
                    onClick={() => playTextToSpeech(currentTask.sampleParaphrase)}
                    aria-label="Dengarkan parafrase acuan"
                    className="w-8 h-8 rounded-full apple-card flex items-center justify-center text-[var(--text-primary)]"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="p-3 rounded-xl apple-card text-sm font-serif font-bold text-[var(--text-primary)]">
                  &ldquo;{currentTask.sampleParaphrase}&rdquo;
                </div>
              </div>

              <p className="text-[var(--text-secondary)] leading-relaxed m-0 pt-2 border-t border-[var(--line)]">
                <strong className="text-[var(--text-primary)]">Penjelasan:</strong> {currentTask.explanation}
              </p>
            </div>
          )}

          {/* Sticky Bottom Navigation */}
          <div className="studio-bottombar">
            <button
              type="button"
              onClick={() => {
                setSelectedTaskIndex((prev) => Math.max(0, prev - 1));
                handleReset();
              }}
              disabled={selectedTaskIndex === 0}
              className="px-4 min-h-[44px] rounded-2xl apple-sub-box text-xs font-bold text-[var(--text-primary)] disabled:opacity-35"
            >
              ← Prev
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedTaskIndex((prev) => Math.min(filteredTasks.length - 1, prev + 1));
                handleReset();
              }}
              disabled={selectedTaskIndex >= filteredTasks.length - 1}
              className="flex-1 px-5 min-h-[44px] rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold disabled:opacity-35"
            >
              Tugas Berikutnya →
            </button>
          </div>
        </div>
      ) : (
        <div className="p-10 text-center text-xs text-[var(--text-tertiary)]">
          Tidak ada tugas untuk teknik ini.
        </div>
      )}
    </div>
  );
}
