
import React, { useState } from 'react';
import {
  Volume2,
  RotateCcw,
} from 'lucide-react';
import { PARAPHRASING_TASKS_DATA, ParaphraseTask } from '@/data/upword-matrices';
import { playTextToSpeech } from '@/services/speech';
import { clsx } from 'clsx';

export function SyntaxView() {
  const [selectedTaskIndex, setSelectedTaskIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [isRevealed, setIsRevealed] = useState(false);
  const [techniqueFilter, setTechniqueFilter] = useState<'all' | 'Active to Passive' | 'Nominalization' | 'Clause to Participle'>('all');

  const filteredTasks = PARAPHRASING_TASKS_DATA.filter((t) => {
    if (techniqueFilter === 'all') return true;
    return t.technique === techniqueFilter;
  });

  const currentTask: ParaphraseTask = filteredTasks[selectedTaskIndex] || filteredTasks[0];

  const handleReset = () => {
    setUserInput('');
    setIsRevealed(false);
  };

  return (
    <div className="space-y-6">
      {/* Header Intro */}
      <div className="p-6 rounded-3xl apple-card space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)]" />
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
            Syntactic Density & Paraphrasing Engine
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-[var(--text-primary)]">
          Transformasi Kalimat & Peningkatan Ragam Bahasa
        </h2>
        <p className="text-xs sm:text-sm text-[var(--text-tertiary)] max-w-3xl leading-relaxed">
          Latih kemampuan memparafrase kalimat akademis menggunakan 3 teknik utama: Active-to-Passive, Nominalisasi frasa verba, dan Reduksi Klausa menjadi Participle Phrase.
        </p>

        {/* Technique Filter */}
        <div className="flex flex-wrap items-center gap-2 pt-2 text-xs font-mono">
          <span className="text-[var(--text-tertiary)] font-semibold">Teknik:</span>
          {(['all', 'Active to Passive', 'Nominalization', 'Clause to Participle'] as const).map((tech) => (
            <button
              key={tech}
              onClick={() => {
                setTechniqueFilter(tech);
                setSelectedTaskIndex(0);
                handleReset();
              }}
              className={clsx(
                'px-3 py-1.5 rounded-xl transition-all cursor-pointer',
                techniqueFilter === tech
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-bold shadow-xs'
                  : 'apple-sub-box border border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] dark:hover:text-[#FFFFFF]'
              )}
            >
              {tech === 'all' ? 'Semua Teknik' : tech}
            </button>
          ))}
        </div>
      </div>

      {/* Studio Interactive Area */}
      {currentTask ? (
        <div className="p-6 sm:p-8 rounded-3xl apple-card space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--line)] text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-[var(--ctrl)] text-[var(--text-primary)] font-bold">
                {currentTask.technique}
              </span>
              <span className="text-[var(--text-tertiary)]">
                Fokus: {currentTask.targetFocus}
              </span>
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
                onClick={() => playTextToSpeech(currentTask.originalSentence)}
                className="p-1 rounded-md text-[var(--text-tertiary)] hover:text-[var(--text-primary)] cursor-pointer"
                title="Dengarkan pengucapan"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 rounded-2xl apple-sub-box text-sm sm:text-base font-serif font-bold text-[var(--text-primary)] leading-relaxed shadow-2xs">
              "{currentTask.originalSentence}"
            </div>
          </div>

          {/* Input Area */}
          <div className="space-y-3">
            <label className="text-xs font-mono uppercase tracking-wider text-[var(--text-primary)] block font-bold">
              Ketikkan Hasil Parafrasemu (Gunakan teknik: {currentTask.technique}):
            </label>
            <textarea
              rows={3}
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Tulis rekonstruksi kalimat akademis Anda di sini..."
              className="w-full p-4 rounded-2xl bg-[#F8FAFC] dark:bg-[#000000] border border-[var(--line)] text-sm font-sans text-[var(--text-primary)] outline-hidden focus:border-[var(--accent)] resize-none shadow-2xs"
            />
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsRevealed(true)}
                className="px-5 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-mono font-bold hover:opacity-90 transition-all cursor-pointer shadow-xs"
              >
                Bandingkan dengan Contoh Acuan
              </button>
              <button
                onClick={handleReset}
                className="px-3.5 py-2 rounded-xl apple-sub-box text-xs font-mono text-[var(--text-tertiary)] hover:text-[var(--text-primary)] dark:hover:text-[#FFFFFF] transition-all cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Revealed Reference Solution */}
          {isRevealed && (
            <div className="p-5 sm:p-6 rounded-2xl apple-sub-box space-y-4 animate-in fade-in text-xs shadow-2xs">
              <div className="space-y-1">
                <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 block">
                  ✓ Rekomendasi Parafrase Baku (Top-Tier Academic):
                </span>
                <div className="p-3.5 rounded-xl apple-card text-sm font-serif font-bold text-[var(--text-primary)] shadow-2xs">
                  "{currentTask.sampleParaphrase}"
                </div>
              </div>

              {currentTask.acceptableVariations && currentTask.acceptableVariations.length > 0 && (
                <div className="space-y-1">
                  <span className="font-mono text-[11px] font-bold text-[var(--text-primary)] uppercase block">
                    Variasi Lain yang Diterima:
                  </span>
                  <ul className="space-y-1">
                    {currentTask.acceptableVariations.map((v, idx) => (
                      <li key={idx} className="font-mono text-xs text-[var(--text-primary)] pl-3 border-l-2 border-[var(--accent)]/50 font-medium">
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
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  {currentTask.explanation}
                </p>
              </div>
            </div>
          )}

          {/* Stepper Navigation */}
          <div className="flex items-center justify-between pt-4 border-t border-[var(--line)]">
            <button
              onClick={() => {
                setSelectedTaskIndex((prev) => Math.max(0, prev - 1));
                handleReset();
              }}
              disabled={selectedTaskIndex === 0}
              className="px-4 py-2 rounded-xl apple-sub-box text-xs font-mono text-[var(--text-primary)] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed hover:border-[var(--accent)]/50"
            >
              ← Tugas Sebelumnya
            </button>
            <button
              onClick={() => {
                setSelectedTaskIndex((prev) => Math.min(filteredTasks.length - 1, prev + 1));
                handleReset();
              }}
              disabled={selectedTaskIndex >= filteredTasks.length - 1}
              className="px-5 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-mono font-bold hover:opacity-90 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed shadow-xs"
            >
              Tugas Berikutnya →
            </button>
          </div>
        </div>
      ) : (
        <div className="p-12 text-center text-xs font-mono text-[#50585C] text-[var(--text-tertiary)]">
          Tidak ada tugas untuk teknik ini.
        </div>
      )}
    </div>
  );
}
