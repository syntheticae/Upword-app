import React, { useState } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { calculateIELTSBand, calculateTOEFL2026Band } from '@/data/mock-exams';
import { calculateOfficialIeltsOverall } from '@/lib/adaptiveDiagnosticEngine';

export interface ExamViewProps {
  onStartMock?: (examType: 'ielts' | 'toefl') => void;
  onOpenLesson?: (trackSlug: string, lessonSlug: string) => void;
}

const BAND_STEPS = [4.0, 4.5, 5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0];

export function ExamView({ onStartMock, onOpenLesson }: ExamViewProps = {}) {
  const [ieltsRawInput, setIeltsRawInput] = useState<number>(32);
  const [toeflRawInput, setToeflRawInput] = useState<number>(24);

  // 4-Skill Official Composite Calculator
  const [ieltsL, setIeltsL] = useState<number>(7.0);
  const [ieltsR, setIeltsR] = useState<number>(7.5);
  const [ieltsW, setIeltsW] = useState<number>(6.5);
  const [ieltsS, setIeltsS] = useState<number>(7.0);

  const [toeflR, setToeflR] = useState<number>(25);
  const [toeflL, setToeflL] = useState<number>(25);
  const [toeflS, setToeflS] = useState<number>(23);
  const [toeflW, setToeflW] = useState<number>(24);

  const ieltsBandResult = calculateIELTSBand(ieltsRawInput);
  const toeflResult = calculateTOEFL2026Band(toeflRawInput, 30);
  const ieltsOverall = calculateOfficialIeltsOverall(ieltsL, ieltsR, ieltsW, ieltsS);
  const toeflComposite = toeflR + toeflL + toeflS + toeflW;
  const toefl2026CompositeBand = calculateTOEFL2026Band(toeflComposite, 120).band1to6;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <span className="eyebrow">International Examination Hub</span>
        <h1 className="text-2xl sm:text-3xl font-sans text-[var(--text-primary)] font-bold m-0">
          Blueprint &amp; Kalkulator IELTS / TOEFL
        </h1>
        <p className="text-[var(--text-secondary)] text-sm leading-relaxed m-0">
          Pahami anatomi kedua ujian global, simulasikan skor 4-skill resmi, dan mulai CBT waktu nyata.
        </p>
      </div>

      {/* IELTS vs TOEFL Comparison Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* IELTS Card (.c-crimson) */}
        <div className="c-crimson p-5 sm:p-6 space-y-5 flex flex-col justify-between">
          <div className="space-y-3.5">
            <div className="flex items-center justify-between pb-3 border-b border-white/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/15 border border-white/25 text-white flex items-center justify-center font-sans font-bold text-lg">
                  I
                </div>
                <div>
                  <h2 className="text-xl font-sans font-bold m-0">IELTS Academic</h2>
                  <span className="text-xs opacity-85">Cambridge / British Council / IDP</span>
                </div>
              </div>
              <span className="text-xs px-3 py-1 rounded-full bg-white/15 border border-white/20 font-bold">
                Band 0 - 9.0
              </span>
            </div>

            <ul className="space-y-2 text-xs">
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
              className="w-full min-h-[44px] py-3 rounded-full bg-white text-[#0b0b0d] hover:opacity-90 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span>Mulai Simulasi IELTS Mock Test</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onOpenLesson?.('ielts-prep', 'ielts-anatomy-and-band-descriptors')}
              className="w-full min-h-[44px] py-2.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-center text-xs text-white font-semibold block transition-all cursor-pointer"
            >
              Pelajari Materi &amp; Silabus IELTS
            </button>
          </div>
        </div>

        {/* TOEFL Card (.c-dune) */}
        <div className="c-dune p-5 sm:p-6 space-y-5 flex flex-col justify-between">
          <div className="space-y-3.5">
            <div className="flex items-center justify-between pb-3 border-b border-white/15">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center font-sans font-bold text-lg">
                  T
                </div>
                <div>
                  <h2 className="text-xl font-bold m-0">TOEFL iBT (Format 2026)</h2>
                  <span className="text-xs opacity-85">ETS Adaptive ~90 Menit · Terpisah dari ITP</span>
                </div>
              </div>
              <span className="text-xs px-3 py-1 rounded-full bg-white/15 border border-white/20 font-bold">
                Band 1.0 - 6.0
              </span>
            </div>

            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span><strong>Reading (~30 mnt, Adaptif):</strong> Complete the Words, Daily Life &amp; Academic Passage.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span><strong>Listening (~29 mnt, Adaptif):</strong> Choose a Response, Announcements &amp; Talks.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span><strong>Writing (~23 mnt):</strong> Build a Sentence, Write an Email &amp; Academic Discussion.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span><strong>Speaking (~8 mnt):</strong> Listen and Repeat &amp; Take an Interview.</span>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-white/15">
            <button
              type="button"
              onClick={() => onStartMock?.('toefl')}
              className="w-full min-h-[44px] py-3 rounded-full bg-white text-[#0b0b0d] hover:opacity-90 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span>Mulai Simulasi TOEFL Mock Test</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onOpenLesson?.('toefl-prep', 'toefl-ibt-structure-and-scoring')}
              className="w-full min-h-[44px] py-2.5 rounded-full bg-black/15 hover:bg-black/25 border border-white/20 text-center text-xs font-semibold block transition-all cursor-pointer"
            >
              Pelajari Materi &amp; Silabus TOEFL
            </button>
          </div>
        </div>
      </div>

      {/* 4-Skill Official Composite Calculator */}
      <section className="space-y-4">
        <div>
          <span className="eyebrow">4-Skill Official Simulator</span>
          <h2 className="text-xl sm:text-2xl font-sans font-bold text-[var(--text-primary)] mt-1 mb-0">
            Kalkulator Komposit 4-Skill Resmi
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Official 4-Skill IELTS */}
          <div className="p-5 rounded-3xl apple-card space-y-4">
            <div className="between">
              <strong className="text-sm">IELTS Overall Band (Pembulatan 0.25 / 0.75)</strong>
              <span className="px-3 py-1 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold">
                Band {ieltsOverall.toFixed(1)}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Listening', val: ieltsL, set: setIeltsL },
                { label: 'Reading', val: ieltsR, set: setIeltsR },
                { label: 'Writing', val: ieltsW, set: setIeltsW },
                { label: 'Speaking', val: ieltsS, set: setIeltsS },
              ].map((s) => (
                <label key={s.label} className="block text-xs">
                  <span className="mut font-semibold">{s.label}</span>
                  <select
                    className="glass-input text-base"
                    value={s.val}
                    onChange={(e) => s.set(Number(e.target.value))}
                    aria-label={`Skor IELTS ${s.label}`}
                  >
                    {BAND_STEPS.map((b) => (
                      <option key={b} value={b}>
                        Band {b.toFixed(1)}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
          </div>

          {/* Official 4-Skill TOEFL iBT */}
          <div className="p-5 rounded-3xl apple-card space-y-4">
            <div className="between">
              <strong className="text-sm">TOEFL iBT 2026 (Band 1-6 / Transisi 0-120)</strong>
              <span className="px-3 py-1 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold">
                Band {toefl2026CompositeBand.toFixed(1)} (~{toeflComposite})
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Reading (0-30)', val: toeflR, set: setToeflR },
                { label: 'Listening (0-30)', val: toeflL, set: setToeflL },
                { label: 'Speaking (0-30)', val: toeflS, set: setToeflS },
                { label: 'Writing (0-30)', val: toeflW, set: setToeflW },
              ].map((s) => (
                <label key={s.label} className="block text-xs">
                  <span className="mut font-semibold">{s.label}</span>
                  <input
                    type="number"
                    min={0}
                    max={30}
                    className="glass-input text-base"
                    value={s.val}
                    onChange={(e) =>
                      s.set(Math.max(0, Math.min(30, Number(e.target.value) || 0)))
                    }
                    aria-label={`Skor TOEFL ${s.label}`}
                  />
                </label>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Raw to Scaled Reading Converters */}
      <section className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-3xl apple-card space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-sans font-bold text-sm text-[var(--text-primary)]">
                Konversi Raw IELTS Reading (40 Soal)
              </span>
              <span className="font-bold text-[var(--text-primary)]">{ieltsRawInput} / 40</span>
            </div>
            <input
              type="range"
              min={0}
              max={40}
              value={ieltsRawInput}
              onChange={(e) => setIeltsRawInput(Number(e.target.value))}
              className="w-full min-h-[44px] cursor-pointer"
              style={{ accentColor: 'var(--red)' }}
              aria-label="Skor mentah IELTS Reading"
              aria-valuetext={`${ieltsRawInput} benar, Band ${ieltsBandResult.bandScore.toFixed(1)}`}
            />
            <div className="p-4 rounded-2xl apple-sub-box flex items-center justify-between">
              <div>
                <span className="text-[11px] text-[var(--text-tertiary)] uppercase block font-semibold">
                  Estimasi Band Score
                </span>
                <span className="text-2xl font-sans font-bold text-[var(--text-primary)]">
                  Band {ieltsBandResult.bandScore.toFixed(1)}
                </span>
              </div>
              <span className="px-3 py-1 rounded-full bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--line-strong)] text-xs font-bold">
                CEFR {ieltsBandResult.cefrLevel}
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed m-0">
              {ieltsBandResult.description}
            </p>
          </div>

          <div className="p-5 rounded-3xl apple-card space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-sans font-bold text-sm text-[var(--text-primary)]">
                Konversi Raw TOEFL Reading (30 Soal)
              </span>
              <span className="font-bold text-[var(--text-primary)]">{toeflRawInput} / 30</span>
            </div>
            <input
              type="range"
              min={0}
              max={30}
              value={toeflRawInput}
              onChange={(e) => setToeflRawInput(Number(e.target.value))}
              className="w-full min-h-[44px] cursor-pointer"
              style={{ accentColor: 'var(--navy)' }}
              aria-label="Akurasi bagian TOEFL iBT"
              aria-valuetext={`${toeflRawInput} benar, Band ${toeflResult.band1to6.toFixed(1)} (transisi ${toeflResult.legacyScore120} dari 120)`}
            />
            <div className="p-4 rounded-2xl apple-sub-box flex items-center justify-between">
              <div>
                <span className="text-[11px] text-[var(--text-tertiary)] uppercase block font-semibold">
                  Proyeksi TOEFL iBT 2026
                </span>
                <span className="text-2xl font-bold text-[var(--text-primary)]">
                  Band {toeflResult.band1to6.toFixed(1)}
                </span>
                <span className="text-[11px] text-[var(--text-tertiary)] block font-semibold">
                  Transisi: ~{toeflResult.legacyScore120} / 120
                </span>
              </div>
              <span className="px-3 py-1 rounded-full bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--line-strong)] text-xs font-bold">
                CEFR {toeflResult.cefr}
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed m-0">
              {toeflResult.evaluation}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
