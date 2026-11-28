
import React, { useState } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { calculateIELTSBand, calculateTOEFLScore } from '@/data/mock-exams';

export interface ExamViewProps {
  onStartMock?: (examType: 'ielts' | 'toefl') => void;
  onOpenLesson?: (trackSlug: string, lessonSlug: string) => void;
}

export function ExamView({ onStartMock, onOpenLesson }: ExamViewProps = {}) {
  const [ieltsRawInput, setIeltsRawInput] = useState<number>(32);
  const [toeflRawInput, setToeflRawInput] = useState<number>(24);

  const ieltsBandResult = calculateIELTSBand(ieltsRawInput);
  const toeflResult = calculateTOEFLScore(toeflRawInput, 30);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)]" />
          <span className="font-mono text-xs text-[var(--text-secondary)] uppercase tracking-widest font-semibold">
            International Examination Hub
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[var(--text-primary)] font-bold">
          Pusat Persiapan IELTS Academic &amp; TOEFL iBT
        </h1>
        <p className="text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed font-sans">
          Pahami perbedaan format kedua ujian bahasa Inggris terpopuler di dunia, konversikan target skormu, dan ikuti simulasi diagnostik waktu nyata.
        </p>
      </div>

      {/* IELTS vs TOEFL Comparison Grid (5-Gradient Cards) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* IELTS Card (.c-crimson) */}
        <div className="c-crimson p-6 sm:p-8 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/15 border border-white/25 text-white flex items-center justify-center font-serif font-bold text-lg">
                  I
                </div>
                <div>
                  <h2 className="text-2xl font-serif font-bold">IELTS Academic</h2>
                  <span className="text-xs opacity-85">Cambridge / British Council / IDP</span>
                </div>
              </div>
              <span className="text-xs px-3 py-1 rounded-full bg-white/15 border border-white/20 font-bold">
                Band 0 - 9.0
              </span>
            </div>

            <p className="text-xs sm:text-sm opacity-90 leading-relaxed">
              Format standar internasional paling luas untuk studi di Inggris Raya, Australia, Selandia Baru, Eropa, dan Kanada.
            </p>

            <ul className="space-y-2.5 text-xs">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span><strong>Listening:</strong> 30 menit (4 sesi aksen British/Aus/US).</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span><strong>Reading:</strong> 60 menit (3 teks panjang, TFNG &amp; Headings).</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span><strong>Writing:</strong> 60 menit (Task 1 Chart &amp; Task 2 Argumentative).</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span><strong>Speaking:</strong> 11-14 menit (Face-to-face interview).</span>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-white/20">
            <button
              type="button"
              onClick={() => onStartMock?.('ielts')}
              className="w-full py-3 rounded-full bg-white text-[#0b0b0d] hover:opacity-90 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span>Mulai Simulasi IELTS Mock Test</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onOpenLesson?.('ielts-prep', 'ielts-anatomy-and-band-descriptors')}
              className="w-full py-2.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-center text-xs text-white font-semibold block transition-all cursor-pointer"
            >
              Pelajari Materi &amp; Silabus IELTS
            </button>
          </div>
        </div>

        {/* TOEFL Card (.c-dune) */}
        <div className="c-dune p-6 sm:p-8 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/15">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center font-serif font-bold text-lg">
                  T
                </div>
                <div>
                  <h2 className="text-2xl font-serif font-bold">TOEFL iBT</h2>
                  <span className="text-xs opacity-85">Educational Testing Service (ETS)</span>
                </div>
              </div>
              <span className="text-xs px-3 py-1 rounded-full bg-white/15 border border-white/20 font-bold">
                Skor 0 - 120
              </span>
            </div>

            <p className="text-xs sm:text-sm opacity-90 leading-relaxed">
              Format standar akademis Amerika Utara (USA &amp; Canada) berbasis komputer ringkas ~2 jam.
            </p>

            <ul className="space-y-2.5 text-xs">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span><strong>Reading:</strong> 35 menit (2 teks bacaan universitas, 20 soal).</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span><strong>Listening:</strong> 36 menit (Percakapan kampus &amp; kuliah ilmiah).</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span><strong>Speaking:</strong> 16 menit (1 independent + 3 integrated tasks).</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span><strong>Writing:</strong> 29 menit (Integrated + Academic Discussion).</span>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-white/15">
            <button
              type="button"
              onClick={() => onStartMock?.('toefl')}
              className="w-full py-3 rounded-full bg-white text-[#0b0b0d] hover:opacity-90 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span>Mulai Simulasi TOEFL Mock Test</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onOpenLesson?.('toefl-prep', 'toefl-ibt-structure-and-scoring')}
              className="w-full py-2.5 rounded-full bg-black/15 hover:bg-black/25 border border-white/20 text-center text-xs font-semibold block transition-all cursor-pointer"
            >
              Pelajari Materi &amp; Silabus TOEFL
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Band & Score Estimator Calculator */}
      <section className="space-y-6">
        <div className="space-y-1">
          <span className="font-mono text-xs text-[var(--text-primary)] uppercase tracking-wider font-semibold">
            Live Score Estimator
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[var(--text-primary)]">
            Kalkulator Konversi Skor Resmi (Raw to Scaled)
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            Geser slider jumlah jawaban benar untuk melihat estimasi Band Score IELTS dan CEFR Level.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* IELTS Converter */}
          <div className="p-6 rounded-3xl apple-card space-y-4">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="font-serif font-bold text-sm text-[var(--text-primary)]">IELTS Reading (40 Soal)</span>
              <span className="font-bold text-[var(--text-primary)]">{ieltsRawInput} / 40 Benar</span>
            </div>
            <input
              type="range"
              min={0}
              max={40}
              value={ieltsRawInput}
              onChange={(e) => setIeltsRawInput(Number(e.target.value))}
              className="w-full accent-[#b81d18] cursor-pointer"
              aria-label="Skor mentah IELTS Reading"
            />
            <div className="p-4 rounded-2xl apple-sub-box flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-[var(--text-tertiary)] uppercase block font-semibold">Estimasi Band Score:</span>
                <span className="text-3xl font-serif font-bold text-[var(--text-primary)]">Band {ieltsBandResult.bandScore.toFixed(1)}</span>
              </div>
              <span className="px-3 py-1 rounded-xl bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--accent)]/35 font-mono text-xs font-bold">
                CEFR {ieltsBandResult.cefrLevel}
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{ieltsBandResult.description}</p>
          </div>

          {/* TOEFL Converter */}
          <div className="p-6 rounded-3xl apple-card space-y-4">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="font-serif font-bold text-sm text-[var(--text-primary)]">TOEFL Section Accuracy (30 Soal)</span>
              <span className="font-bold text-[var(--text-primary)]">{toeflRawInput} / 30 Benar</span>
            </div>
            <input
              type="range"
              min={0}
              max={30}
              value={toeflRawInput}
              onChange={(e) => setToeflRawInput(Number(e.target.value))}
              className="w-full accent-[#4a0606] cursor-pointer"
              aria-label="Akurasi bagian TOEFL iBT"
            />
            <div className="p-4 rounded-2xl apple-sub-box flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-[var(--text-tertiary)] uppercase block font-semibold">Proyeksi Total Skor iBT:</span>
                <span className="text-3xl font-serif font-bold text-[var(--text-primary)]">{toeflResult.scoreOutOf120} / 120</span>
              </div>
              <span className="px-3 py-1 rounded-xl bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--accent)]/35 font-mono text-xs font-bold">
                CEFR {toeflResult.cefr}
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{toeflResult.evaluation}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
