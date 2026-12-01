import { useState } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import {
  calculateOfficialIeltsOverall,
  calculateToeflItpTotal,
  convertIeltsRawToBand,
  convertToefl2026ToDualScore,
  getIeltsBandCefr,
  getToeflSweCefr,
} from '@/lib/examScoring';

export interface ExamViewProps {
  onStartMock?: (examType: 'ielts' | 'toefl' | 'toefl-itp') => void;
  onOpenLesson?: (trackSlug: string, lessonSlug: string) => void;
}

export function ExamView({ onStartMock, onOpenLesson }: ExamViewProps = {}) {
  // IELTS 4-Skill + Raw 0-40 Academic Reading state
  const [ieltsRawInput, setIeltsRawInput] = useState<number>(32);
  const [ieltsL, setIeltsL] = useState<number>(7.0);
  const [ieltsR, setIeltsR] = useState<number>(7.5);
  const [ieltsW, setIeltsW] = useState<number>(6.5);
  const [ieltsS, setIeltsS] = useState<number>(6.5);

  // TOEFL iBT 2026 Dual Score state (0-100% composite + adaptive tier)
  const [toeflAccuracyPct, setToeflAccuracyPct] = useState<number>(80);
  const [toeflTier, setToeflTier] = useState<'upper' | 'lower'>('upper');

  // TOEFL ITP Level 1 3-Section state (310-677)
  const [itpListening, setItpListening] = useState<number>(54);
  const [itpSwe, setItpSwe] = useState<number>(53);
  const [itpReading, setItpReading] = useState<number>(55);

  const ieltsRawBand = convertIeltsRawToBand(ieltsRawInput, 40, 'academic-reading');
  const ieltsOverallBand = calculateOfficialIeltsOverall([ieltsL, ieltsR, ieltsW, ieltsS]);
  const ieltsOverallCefr = getIeltsBandCefr(ieltsOverallBand);
  const ieltsLpdpBadge =
    ieltsOverallBand >= 7.0
      ? 'LPDP S3 / LN (7.0+)'
      : ieltsOverallBand >= 6.5
        ? 'LPDP S2 DN / LN (6.5+)'
        : ieltsOverallBand >= 6.0
          ? 'S2 DN / Reguler (6.0+)'
          : 'Tahap Penguatan';

  const toeflResult = convertToefl2026ToDualScore(toeflAccuracyPct, 100, toeflTier);
  const toeflLpdpBadge =
    toeflResult.band1to6 >= 5.0
      ? 'LPDP LN / Top S2-S3 (95+)'
      : toeflResult.band1to6 >= 4.5
        ? 'LPDP S2 LN / DN (86+)'
        : toeflResult.band1to6 >= 4.0
          ? 'S1-S2 Internasional (72+)'
          : 'Tahap Penguatan';

  const itpResult = calculateToeflItpTotal(itpListening, itpSwe, itpReading);
  const itpSweCefr = getToeflSweCefr(itpSwe);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <span className="eyebrow">Simulasi Independen · Blueprint &amp; Kalkulator</span>
        <h1 className="text-2xl sm:text-3xl font-sans text-[var(--text-primary)] font-bold m-0">
          Blueprint &amp; Kalkulator IELTS, TOEFL 2026 &amp; ITP
        </h1>
        <p className="text-[var(--text-secondary)] text-sm leading-relaxed m-0">
          Pahami anatomi 3 jalur ujian global, simulasikan skor resmi lintas skala, dan mulai CBT waktu nyata.
        </p>
      </div>

      {/* 3-Track Exam Blueprint Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* 1. IELTS Academic Card (.c-crimson) */}
        <div className="c-crimson p-5 sm:p-6 space-y-5 flex flex-col justify-between">
          <div className="space-y-3.5">
            <div className="flex items-center justify-between pb-3 border-b border-white/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/15 border border-white/25 text-white flex items-center justify-center font-sans font-bold text-lg">
                  I
                </div>
                <div>
                  <h2 className="text-lg font-sans font-bold m-0">IELTS Academic</h2>
                  <span className="text-xs opacity-85">Simulasi Independen · Format Akademik</span>
                </div>
              </div>
              <span className="text-xs px-3 py-1 rounded-full bg-white/15 border border-white/20 font-bold shrink-0">
                Band 0-9.0
              </span>
            </div>

            <ul className="space-y-2 text-xs m-0 p-0 list-none">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span><strong>Listening:</strong> 30 menit + 2 mnt review CBT (4 sesi aksen global).</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span><strong>Reading:</strong> 60 menit (3 teks panjang, TFNG, Headings &amp; Gap-Fill).</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span><strong>Writing:</strong> 60 menit (Task 1 7 arketipe visual &amp; Task 2 esai).</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span><strong>Speaking:</strong> 11-14 menit (Part 1-3 + Checklist 12 butir FC/LR/GRA/P).</span>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-white/20">
            <button
              type="button"
              onClick={() => onStartMock?.('ielts')}
              className="w-full min-h-[44px] py-3 rounded-full bg-white text-[#0b0b0d] hover:opacity-90 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span>Mulai Simulasi IELTS CBT</span>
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

        {/* 2. TOEFL iBT Format 2026 Card (.c-dune) */}
        <div className="c-dune p-5 sm:p-6 space-y-5 flex flex-col justify-between">
          <div className="space-y-3.5">
            <div className="flex items-center justify-between pb-3 border-b border-white/15">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center font-sans font-bold text-lg">
                  T
                </div>
                <div>
                  <h2 className="text-lg font-bold m-0">TOEFL iBT (Format 2026)</h2>
                  <span className="text-xs opacity-85">Format Adaptif 2026 · ~90 Menit</span>
                </div>
              </div>
              <span className="text-xs px-3 py-1 rounded-full bg-white/15 border border-white/20 font-bold shrink-0">
                Band 1-6
              </span>
            </div>

            <ul className="space-y-2 text-xs m-0 p-0 list-none">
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
              <span>Mulai Simulasi TOEFL 2026 CBT</span>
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

        {/* 3. TOEFL ITP Level 1 Card (.c-graphite) */}
        <div className="c-graphite p-5 sm:p-6 space-y-5 flex flex-col justify-between">
          <div className="space-y-3.5">
            <div className="flex items-center justify-between pb-3 border-b border-white/15">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/15 border border-white/20 text-white flex items-center justify-center font-sans font-bold text-sm">
                  ITP
                </div>
                <div>
                  <h2 className="text-lg font-bold m-0">TOEFL ITP Level 1</h2>
                  <span className="text-xs opacity-85">Format ITP Level 1 · Skala 310-677</span>
                </div>
              </div>
              <span className="text-xs px-3 py-1 rounded-full bg-white/15 border border-white/20 font-bold shrink-0">
                310-677
              </span>
            </div>

            <ul className="space-y-2 text-xs m-0 p-0 list-none">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span><strong>Section 2 SWE (100% MCQ):</strong> Structure Part A &amp; Written Expression Part B [A]-[D].</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span><strong>Section 3 Reading:</strong> Teks akademik multi-paragraf lengkap Locate &amp; Explain.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span><strong>Standar Beasiswa &amp; Karier:</strong> CPNS/BUMN (450+), Wisuda PTN &amp; LPDP DN (500-530+).</span>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-white/15">
            <button
              type="button"
              onClick={() => onStartMock?.('toefl-itp')}
              className="w-full min-h-[44px] py-3 rounded-full bg-white text-[#0b0b0d] hover:opacity-90 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span>Mulai Simulasi TOEFL ITP CBT</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenLesson?.('toefl-itp-prep', 'toefl-itp-blueprint-and-scoring-strategy')
              }
              className="w-full min-h-[44px] py-2.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-center text-xs text-white font-semibold block transition-all cursor-pointer"
            >
              Pelajari Materi &amp; Silabus TOEFL ITP
            </button>
          </div>
        </div>
      </div>

      {/* 4-Skill Official Composite Calculator across all 3 Tracks */}
      <section className="space-y-4">
        <div>
          <span className="eyebrow">Kalkulator Komposit 3 Jalur · LPDP &amp; CPNS/BUMN</span>
          <h2 className="text-xl sm:text-2xl font-sans font-bold text-[var(--text-primary)] mt-1 mb-0">
            IELTS Overall (.25/.75), TOEFL iBT 2026 &amp; TOEFL ITP (310-677)
          </h2>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          {/* 1. IELTS 4-Skill Overall + Raw 0-40 Academic Reading */}
          <div className="p-5 rounded-3xl apple-card space-y-4">
            <div className="between" style={{ alignItems: 'center', gap: 8 }}>
              <strong className="text-sm">IELTS 4-Skill Overall</strong>
              <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                {ieltsLpdpBadge}
              </span>
            </div>

            <div className="p-3.5 rounded-2xl apple-sub-box flex items-center justify-between gap-3">
              <div>
                <span className="text-[10px] text-[var(--text-tertiary)] uppercase block font-bold">
                  Overall Band (.25 -&gt; .5 / .75 -&gt; +1.0)
                </span>
                <span className="text-2xl font-bold tabular-nums text-[var(--text-primary)]">
                  Band {ieltsOverallBand.toFixed(1)}
                </span>
              </div>
              <span className="px-3 py-1 rounded-full bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--line-strong)] text-xs font-bold">
                CEFR {ieltsOverallCefr}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              {(
                [
                  { label: 'Listening', val: ieltsL, set: setIeltsL },
                  { label: 'Reading', val: ieltsR, set: setIeltsR },
                  { label: 'Writing', val: ieltsW, set: setIeltsW },
                  { label: 'Speaking', val: ieltsS, set: setIeltsS },
                ] as const
              ).map((s) => (
                <label key={s.label} className="block space-y-1">
                  <div className="between text-[11.5px]">
                    <span className="mut font-semibold">{s.label}</span>
                    <strong className="tabular-nums text-[var(--text-primary)]">
                      {s.val.toFixed(1)}
                    </strong>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={9}
                    step={0.5}
                    value={s.val}
                    onChange={(e) => s.set(Number(e.target.value))}
                    className="w-full min-h-[36px] cursor-pointer"
                    style={{ accentColor: '#b81d18' }}
                    aria-label={`Band IELTS ${s.label}`}
                  />
                </label>
              ))}
            </div>

            <div className="pt-3 border-t border-[var(--line)] space-y-1.5">
              <div className="between text-xs">
                <span className="text-[var(--text-secondary)] font-semibold">
                  Konversi Raw Reading (0-40)
                </span>
                <strong className="tabular-nums text-[var(--text-primary)]">
                  {ieltsRawInput}/40 = Band {ieltsRawBand.toFixed(1)}
                </strong>
              </div>
              <input
                type="range"
                min={0}
                max={40}
                value={ieltsRawInput}
                onChange={(e) => {
                  const raw = Number(e.target.value);
                  setIeltsRawInput(raw);
                  setIeltsR(convertIeltsRawToBand(raw, 40, 'academic-reading'));
                }}
                className="w-full min-h-[40px] cursor-pointer"
                style={{ accentColor: '#b81d18' }}
                aria-label="Skor mentah IELTS Reading"
                aria-valuetext={`${ieltsRawInput} benar dari 40, Band ${ieltsRawBand.toFixed(1)}`}
              />
            </div>
          </div>

          {/* 2. TOEFL iBT 2026 Dual Score Converter (1.0-6.0 + 0-120 + Upper/Lower Toggle) */}
          <div className="p-5 rounded-3xl apple-card space-y-4">
            <div className="between" style={{ alignItems: 'center', gap: 8 }}>
              <strong className="text-sm">TOEFL iBT 2026 Dual Score</strong>
              <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300">
                {toeflLpdpBadge}
              </span>
            </div>

            <div className="p-3.5 rounded-2xl apple-sub-box flex items-center justify-between gap-3">
              <div>
                <span className="text-[10px] text-[var(--text-tertiary)] uppercase block font-bold">
                  Skala 2026 (1.0-6.0) &amp; Transisi 0-120
                </span>
                <span className="text-2xl font-bold tabular-nums text-[var(--text-primary)]">
                  Band {toeflResult.band1to6.toFixed(1)}
                </span>
                <span className="text-[11px] text-[var(--text-tertiary)] block font-semibold tabular-nums">
                  Transisi 2026-2028: {toeflResult.legacyScore120} / 120
                </span>
              </div>
              <span className="px-3 py-1 rounded-full bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--line-strong)] text-xs font-bold">
                CEFR {toeflResult.cefr}
              </span>
            </div>

            <div className="space-y-2.5">
              <div className="between text-xs">
                <span className="text-[var(--text-secondary)] font-semibold">
                  Akurasi Komposit 4 Seksi
                </span>
                <strong className="tabular-nums text-[var(--text-primary)]">
                  {toeflAccuracyPct}%
                </strong>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={toeflAccuracyPct}
                onChange={(e) => setToeflAccuracyPct(Number(e.target.value))}
                className="w-full min-h-[40px] cursor-pointer"
                style={{ accentColor: 'var(--cta)' }}
                aria-label="Persentase akurasi komposit TOEFL iBT 2026"
                aria-valuetext={`${toeflAccuracyPct} persen, Band ${toeflResult.band1to6.toFixed(1)}, transisi ${toeflResult.legacyScore120} dari 120`}
              />

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <span className="text-[11.5px] text-[var(--text-secondary)] font-semibold">
                  Jalur Module 2:
                </span>
                <div className="apple-segmented-track" role="group" aria-label="Jalur Module 2 TOEFL 2026">
                  <button
                    type="button"
                    onClick={() => setToeflTier('upper')}
                    className={`apple-segmented-btn${toeflTier === 'upper' ? ' apple-segmented-btn-active' : ''}`}
                    style={{ fontSize: 11, padding: '6px 10px' }}
                  >
                    Upper (Maks 6.0)
                  </button>
                  <button
                    type="button"
                    onClick={() => setToeflTier('lower')}
                    className={`apple-segmented-btn${toeflTier === 'lower' ? ' apple-segmented-btn-active' : ''}`}
                    style={{ fontSize: 11, padding: '6px 10px' }}
                  >
                    Lower (Maks 4.0)
                  </button>
                </div>
              </div>
            </div>

            <p className="text-xs text-[var(--text-secondary)] leading-relaxed m-0">
              {toeflResult.description}
            </p>
          </div>

          {/* 3. TOEFL ITP Level 1 Composite Calculator (310-677) */}
          <div className="p-5 rounded-3xl apple-card space-y-4">
            <div className="between" style={{ alignItems: 'center', gap: 8 }}>
              <strong className="text-sm">TOEFL ITP Level 1 (310-677)</strong>
              <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-bold bg-blue-500/15 text-blue-700 dark:text-blue-300">
                {itpResult.lpdpTier}
              </span>
            </div>

            <div className="p-3.5 rounded-2xl apple-sub-box flex items-center justify-between gap-3">
              <div>
                <span className="text-[10px] text-[var(--text-tertiary)] uppercase block font-bold">
                  Skor Total ((L + SWE + R) x 10 / 3)
                </span>
                <span className="text-2xl font-bold tabular-nums text-[var(--text-primary)]">
                  {itpResult.total}
                </span>
                <span className="text-[11px] text-[var(--text-tertiary)] block font-semibold">
                  SWE CEFR: {itpSweCefr} · Target LPDP DN 500+ / S3 530+
                </span>
              </div>
              <span className="px-3 py-1 rounded-full bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--line-strong)] text-xs font-bold">
                CEFR {itpResult.cefr}
              </span>
            </div>

            <div className="space-y-2.5 text-xs">
              <label className="block space-y-1">
                <div className="between text-[11.5px]">
                  <span className="text-[var(--text-secondary)] font-semibold">
                    Section 1: Listening (31-68)
                  </span>
                  <strong className="tabular-nums text-[var(--text-primary)]">{itpListening}</strong>
                </div>
                <input
                  type="range"
                  min={31}
                  max={68}
                  value={itpListening}
                  onChange={(e) => setItpListening(Number(e.target.value))}
                  className="w-full min-h-[36px] cursor-pointer"
                  style={{ accentColor: '#2563eb' }}
                  aria-label="Skor skalasi TOEFL ITP Listening"
                />
              </label>

              <label className="block space-y-1">
                <div className="between text-[11.5px]">
                  <span className="text-[var(--text-secondary)] font-semibold">
                    Section 2: Structure &amp; Written Expression (31-68)
                  </span>
                  <strong className="tabular-nums text-[var(--text-primary)]">{itpSwe}</strong>
                </div>
                <input
                  type="range"
                  min={31}
                  max={68}
                  value={itpSwe}
                  onChange={(e) => setItpSwe(Number(e.target.value))}
                  className="w-full min-h-[36px] cursor-pointer"
                  style={{ accentColor: '#2563eb' }}
                  aria-label="Skor skalasi TOEFL ITP Structure and Written Expression"
                />
              </label>

              <label className="block space-y-1">
                <div className="between text-[11.5px]">
                  <span className="text-[var(--text-secondary)] font-semibold">
                    Section 3: Reading Comprehension (31-67)
                  </span>
                  <strong className="tabular-nums text-[var(--text-primary)]">{itpReading}</strong>
                </div>
                <input
                  type="range"
                  min={31}
                  max={67}
                  value={itpReading}
                  onChange={(e) => setItpReading(Number(e.target.value))}
                  className="w-full min-h-[36px] cursor-pointer"
                  style={{ accentColor: '#2563eb' }}
                  aria-label="Skor skalasi TOEFL ITP Reading"
                />
              </label>
            </div>
          </div>
        </div>
      </section>

      {/* Independent Non-Affiliation Disclaimer Footer (Apple Guideline 5.2) */}
      <footer className="pt-4 border-t border-[var(--line)] text-[11px] text-[var(--text-tertiary)] leading-relaxed">
        Seluruh materi simulasi, soal latihan, rubrik mandiri, dan kalkulator konversi di halaman ini dikembangkan secara independen oleh Syntheticae Studio untuk tujuan persiapan pendidikan. IELTS adalah merek terdaftar milik British Council, IDP: IELTS Australia, dan Cambridge University Press &amp; Assessment; TOEFL dan TOEFL ITP adalah merek terdaftar milik ETS. Upword tidak berafiliasi, didukung, maupun disponsori oleh lembaga-lembaga tersebut.
      </footer>
    </div>
  );
}
