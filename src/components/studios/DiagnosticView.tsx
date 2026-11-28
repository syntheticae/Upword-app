
import React, { useState, useEffect, useMemo } from 'react';
import {
  ShieldCheck,
  Timer,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  BarChart2,
  Award,
  ChevronRight,
  Filter,
  Layers,
} from 'lucide-react';
import { UPWORD_CURRICULUM, PracticeQuestion } from '@/data/upword-curriculum';
import { progressRepository } from '@/services/storage';
import { clsx } from 'clsx';

export function DiagnosticView() {
  const allDiagnosticQuestions: PracticeQuestion[] = useMemo(() => {
    return UPWORD_CURRICULUM.flatMap((t) => t.questions);
  }, []);

  const [diagnosticAnswers, setDiagnosticAnswers] = useState<Record<string, string>>({});
  const [diagnosticSubmitted, setDiagnosticSubmitted] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Diagnostic Timer
  const [timerMode, setTimerMode] = useState<number | null>(null); // seconds or null for untimed
  const [timerSeconds, setTimerSeconds] = useState<number | null>(null);

  useEffect(() => {
    try {
      const savedAnswers = localStorage.getItem('upword_diagnostic_answers');
      if (savedAnswers) setDiagnosticAnswers(JSON.parse(savedAnswers));
      const savedSubmitted = localStorage.getItem('upword_diagnostic_submitted');
      if (savedSubmitted === 'true') setDiagnosticSubmitted(true);
    } catch (e) {
      console.error(e);
    }
  }, []);

  useEffect(() => {
    if (timerSeconds === null || timerSeconds <= 0 || diagnosticSubmitted) return;

    const interval = setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev === null || prev <= 1) {
          clearInterval(interval);
          handleSubmitDiagnostic();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timerSeconds, diagnosticSubmitted]);

  const handleSelectDiagnosticAnswer = (questionId: string, answer: string) => {
    const updated = { ...diagnosticAnswers, [questionId]: answer };
    setDiagnosticAnswers(updated);
    try {
      localStorage.setItem('upword_diagnostic_answers', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleSubmitDiagnostic = () => {
    setDiagnosticSubmitted(true);
    try {
      localStorage.setItem('upword_diagnostic_submitted', 'true');
    } catch (e) {
      console.error(e);
    }

    // Record mistakes in Mistake Vault
    const mistakesToRecord = allDiagnosticQuestions
      .filter((q) => diagnosticAnswers[q.id] && diagnosticAnswers[q.id] !== q.correctAnswer)
      .map((q) => ({
        id: `diag-${q.id}`,
        type: 'quiz' as const,
        title: `Diagnostik: ${q.category}`,
        question: q.question,
        prompt: `Pilihan Anda: "${diagnosticAnswers[q.id]}" (Kurang tepat)`,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
        timestamp: Date.now(),
        category: q.category,
      }));

    const totalCount = allDiagnosticQuestions.length;
    const correctCount = allDiagnosticQuestions.filter((q) => diagnosticAnswers[q.id] === q.correctAnswer).length;
    progressRepository.recordPracticeScore(correctCount, totalCount);

    if (mistakesToRecord.length > 0) {
      try {
        const prevStr = localStorage.getItem('upword_mistake_vault');
        const prev = prevStr ? JSON.parse(prevStr) : [];
        const combined = [...mistakesToRecord, ...prev.filter((p: any) => !p.id.startsWith('diag-'))];
        localStorage.setItem('upword_mistake_vault', JSON.stringify(combined));

        progressRepository.addToVault(mistakesToRecord.map((m) => ({
          sourceType: 'practice' as const,
          topicTitle: m.title,
          question: m.question,
          userAnswer: diagnosticAnswers[m.id.replace('diag-', '')] || '',
          correctAnswer: m.correctAnswer,
        })));
      } catch (e) {
        console.error(e);
      }
    }
  };

  const handleResetDiagnostic = () => {
    if (confirm('Uji ulang tes diagnostik dari awal? Lembar jawaban saat ini akan direset.')) {
      setDiagnosticAnswers({});
      setDiagnosticSubmitted(false);
      setTimerSeconds(timerMode);
      try {
        localStorage.removeItem('upword_diagnostic_answers');
        localStorage.removeItem('upword_diagnostic_submitted');
      } catch (e) {
        console.error(e);
      }
    }
  };

  const diagnosticAnalytics = useMemo(() => {
    let correctTotal = 0;
    const categoryStats: Record<string, { correct: number; total: number }> = {};

    allDiagnosticQuestions.forEach((q) => {
      const cat = q.category || 'General Grammar';
      if (!categoryStats[cat]) categoryStats[cat] = { correct: 0, total: 0 };
      categoryStats[cat].total += 1;

      if (diagnosticAnswers[q.id] === q.correctAnswer) {
        correctTotal++;
        categoryStats[cat].correct += 1;
      }
    });

    const total = allDiagnosticQuestions.length;
    const percentage = total > 0 ? Math.round((correctTotal / total) * 100) : 0;

    let estimatedCefr = 'A1';
    if (percentage >= 90) estimatedCefr = 'C1 (Advanced Proficiency)';
    else if (percentage >= 75) estimatedCefr = 'B2 (Vantage / Upper-Intermediate)';
    else if (percentage >= 60) estimatedCefr = 'B1 (Threshold / Intermediate)';
    else if (percentage >= 40) estimatedCefr = 'A2 (Waystage / Elementary)';
    else estimatedCefr = 'A1 (Breakthrough / Novice)';

    return {
      correctTotal,
      total,
      percentage,
      categoryStats,
      estimatedCefr,
    };
  }, [diagnosticAnswers, allDiagnosticQuestions]);

  const categories = useMemo(() => {
    const set = new Set(allDiagnosticQuestions.map((q) => q.category || 'General'));
    return ['all', ...Array.from(set)];
  }, [allDiagnosticQuestions]);

  const filteredQuestions = allDiagnosticQuestions.filter((q) => {
    if (selectedCategory === 'all') return true;
    return (q.category || 'General') === selectedCategory;
  });

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
        {/* Header Hero Card */}
        <div className="apple-card rounded-3xl p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--ctrl)] text-[var(--text-primary)] text-xs font-mono font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Standardized CEFR Diagnostic Assessment Matrix</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-serif text-[var(--text-primary)]">
                Matriks Diagnostik: Pemetaan Kompetensi
              </h1>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                Evaluasi komprehensif {allDiagnosticQuestions.length} pertanyaan lintas bab untuk mengukur kesiapan IELTS, TOEFL, dan akurasi akademis.
              </p>
            </div>

            {/* Timer Controls */}
            <div className="flex items-center gap-1.5 p-1.5 apple-sub-box rounded-2xl border border-[var(--line)] shrink-0">
              <span className="font-mono text-[10px] text-[var(--text-tertiary)] uppercase px-2 font-bold flex items-center gap-1">
                <Timer className="w-3 h-3 text-[var(--text-primary)]" />
                <span>Timer:</span>
              </span>
              {[
                { label: 'Bebas', seconds: null },
                { label: '30m', seconds: 1800 },
                { label: '60m', seconds: 3600 },
              ].map((tm) => (
                <button
                  key={tm.label}
                  disabled={diagnosticSubmitted}
                  onClick={() => {
                    setTimerMode(tm.seconds);
                    setTimerSeconds(tm.seconds);
                  }}
                  className={clsx(
                    'px-2.5 py-1 rounded-xl text-[10px] font-mono transition-all',
                    timerMode === tm.seconds
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-bold shadow-xs'
                      : 'text-[var(--text-tertiary)] hover:text-[var(--text-primary)] dark:hover:text-white'
                  )}
                >
                  {tm.label}
                </button>
              ))}
              {timerSeconds !== null && (
                <span className="font-mono text-xs font-bold text-[var(--text-primary)] px-2 py-0.5 bg-[var(--ctrl)] rounded-lg">
                  {Math.floor(timerSeconds / 60)}:{String(timerSeconds % 60).padStart(2, '0')}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Analytics Card When Submitted */}
        {diagnosticSubmitted && (
          <div className="p-6 sm:p-8 rounded-3xl apple-card space-y-6 animate-in fade-in duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[var(--line)]">
              <div className="space-y-1">
                <span className="font-mono text-xs text-[var(--text-tertiary)] uppercase font-bold">
                  Hasil Evaluasi Diagnostik Global:
                </span>
                <div className="flex items-baseline gap-3">
                  <h3 className="text-3xl sm:text-4xl font-serif font-bold text-[var(--text-primary)]">
                    {diagnosticAnalytics.percentage}%
                  </h3>
                  <span className="text-sm font-mono font-semibold text-[var(--text-primary)]">
                    ({diagnosticAnalytics.correctTotal} dari {diagnosticAnalytics.total} Soal Benar)
                  </span>
                </div>
                <div className="pt-1">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[var(--ctrl)] text-[var(--text-primary)] font-mono">
                    Estimasi Level CEFR: {diagnosticAnalytics.estimatedCefr}
                  </span>
                </div>
              </div>

              <button
                onClick={handleResetDiagnostic}
                className="px-5 py-2.5 rounded-2xl apple-sub-box hover:bg-[var(--ctrl)] text-xs font-mono text-[var(--text-primary)] border border-[var(--line)] flex items-center gap-1.5 transition-colors self-start sm:self-auto font-semibold"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Uji Ulang Tes</span>
              </button>
            </div>

            {/* Category Breakdown Bars */}
            <div className="space-y-4">
              <span className="font-mono text-xs uppercase text-[var(--text-primary)] font-bold block">
                Matriks Kompetensi per Domain Tata Bahasa:
              </span>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(diagnosticAnalytics.categoryStats).map(([catName, stats]) => {
                  const catPct = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
                  const isWeak = catPct < 70;

                  return (
                    <div
                      key={catName}
                      className="p-4 rounded-2xl apple-sub-box space-y-2"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[var(--text-primary)] truncate max-w-[200px]">
                          {catName}
                        </span>
                        <span
                          className={clsx(
                            'font-mono px-2 py-0.5 rounded text-[10px] font-bold',
                            catPct >= 80
                              ? 'bg-[var(--ctrl)] text-[var(--text-primary)]'
                              : isWeak
                              ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                              : 'bg-black/5 dark:bg-white/5 text-[var(--text-tertiary)]'
                          )}
                        >
                          {catPct >= 80 ? 'Solid' : isWeak ? 'Kelemahan' : 'Cukup'} ({catPct}%)
                        </span>
                      </div>

                      <div className="w-full h-2 bg-[var(--line)] rounded-full overflow-hidden">
                        <div
                          className={clsx(
                            'h-full transition-all duration-500',
                            catPct >= 80 ? 'bg-[var(--accent)]' : isWeak ? 'bg-rose-500' : 'bg-[var(--accent)]'
                          )}
                          style={{ width: `${catPct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 p-2 apple-card rounded-2xl shadow-2xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={clsx(
                'px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all',
                selectedCategory === cat
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-bold shadow-xs'
                  : 'apple-sub-box text-[var(--text-secondary)] hover:text-[var(--text-primary)] dark:hover:text-white border border-transparent'
              )}
            >
              {cat === 'all' ? 'Semua Kategori' : cat}
            </button>
          ))}
        </div>

        {/* Questions Stream */}
        <div className="space-y-4">
          {filteredQuestions.map((q, idx) => {
            const userSelected = diagnosticAnswers[q.id];
            const isCorrect = userSelected === q.correctAnswer;

            return (
              <div
                key={q.id}
                className="p-6 rounded-3xl apple-card space-y-4 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-[var(--text-tertiary)]">Soal {idx + 1}</span>
                    <span className="font-mono text-[10px] apple-sub-box text-[var(--text-secondary)] px-2 py-0.5 rounded font-medium">
                      {q.category}
                    </span>
                  </div>

                  {diagnosticSubmitted && (
                    <span
                      className={clsx(
                        'text-xs font-mono font-bold',
                        isCorrect ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                      )}
                    >
                      {isCorrect ? '✓ Benar' : '✗ Salah'}
                    </span>
                  )}
                </div>

                <p className="text-base font-serif font-bold text-[var(--text-primary)] leading-relaxed">
                  {q.question}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options?.map((opt, oIdx) => {
                    const isThisSelected = userSelected === opt;
                    const isThisCorrect = opt === q.correctAnswer;

                    let btnStyle =
                      'apple-sub-box hover:bg-[#F1F5F9] dark:hover:bg-[#262626] border-[var(--line)] text-[var(--text-primary)]';

                    if (diagnosticSubmitted) {
                      if (isThisCorrect) {
                        btnStyle =
                          'bg-[var(--ctrl)] border-2 border-[var(--accent)]/50 text-[var(--text-primary)] dark:text-white font-bold';
                      } else if (isThisSelected && !isThisCorrect) {
                        btnStyle = 'bg-rose-500/15 border-2 border-rose-400 text-rose-600 dark:text-rose-400 font-medium';
                      }
                    } else if (isThisSelected) {
                      btnStyle = 'bg-[var(--accent)] text-[var(--accent-ink)] font-bold border-[var(--accent)]/50 shadow-xs';
                    }

                    return (
                      <button
                        key={oIdx}
                        onClick={() => {
                          if (!diagnosticSubmitted) {
                            handleSelectDiagnosticAnswer(q.id, opt);
                          }
                        }}
                        className={clsx(
                          'p-3.5 rounded-2xl border text-xs text-left transition-all min-h-[44px] tactile-btn',
                          btnStyle
                        )}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {diagnosticSubmitted && (
                  <div className="p-4 rounded-2xl apple-sub-box text-xs text-[var(--text-secondary)] space-y-1">
                    <span className="font-mono text-[var(--text-primary)] block font-bold">
                      Penjelasan Kaidah:
                    </span>
                    <p className="text-[var(--text-primary)] leading-relaxed">{q.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Sticky Submission Bar */}
        {!diagnosticSubmitted && (
          <div className="sticky bottom-6 z-20 p-5 rounded-3xl apple-card border-2 border-[var(--accent)]/50 dark:border-[var(--accent)]/40 shadow-xl flex flex-wrap items-center justify-between gap-4 animate-in slide-in-from-bottom-3 duration-200">
            <div className="space-y-0.5">
              <span className="font-mono text-[10px] text-[var(--text-primary)] uppercase font-bold block">
                Status Lembar Jawaban Diagnostik
              </span>
              <span className="font-serif text-sm font-bold text-[var(--text-primary)]">
                {Object.keys(diagnosticAnswers).length} dari {allDiagnosticQuestions.length} Soal Terjawab
              </span>
            </div>
            <button
              onClick={handleSubmitDiagnostic}
              className="px-6 py-3 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 text-xs font-mono font-bold transition-colors shadow-sm min-h-[44px] tactile-btn"
            >
              Kumpulkan Lembar Jawaban & Analisis
            </button>
          </div>
        )}
      </div>
  );
}
