
import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  ArrowLeft, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  Award, 
  Send, 
  RotateCcw, 
  BookOpen, 
  ChevronRight, 
  ChevronLeft,
  FileText,
  ListOrdered
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SAMPLE_MOCK_EXAMS, calculateIELTSBand, calculateTOEFLScore } from '@/data/mock-exams';
import { progressRepository } from '@/services/storage';
import { clsx } from 'clsx';

export function MockExamView({
  examType,
  onBack,
  onComplete,
}: {
  examType: string;
  onBack?: () => void;
  onComplete?: (payload: {
    examId: string;
    examTitle: string;
    examType: 'ielts' | 'toefl';
    correctCount: number;
    totalCount: number;
    bandOrScore: string;
    cefr: string;
    timeTakenSeconds: number;
  }) => void;
}) {
  
  const currentExam =
    SAMPLE_MOCK_EXAMS.find((e) => e.type === examType) || SAMPLE_MOCK_EXAMS[0];

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [timeLeftSeconds, setTimeLeftSeconds] = useState(
    currentExam.totalTimeMinutes * 60
  );
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [mobileTab, setMobileTab] = useState<'passage' | 'questions'>('questions');
  const [examResult, setExamResult] = useState<{
    correctCount: number;
    totalCount: number;
    bandOrScore: string;
    cefr: string;
  } | null>(null);

  const questions = currentExam.sections[0]?.questions || [];
  const currentQuestion = questions[currentQuestionIndex];
  const passage = currentExam.sections[0]?.passage;

  // Timer countdown
  useEffect(() => {
    if (isSubmitted || timeLeftSeconds <= 0) return;
    const timer = setInterval(() => {
      setTimeLeftSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isSubmitted, timeLeftSeconds]);

  const handleSelectAnswer = (questionId: string, answer: string) => {
    if (isSubmitted) return;
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  const handleSubmit = async () => {
    let correctCount = 0;
    questions.forEach((q) => {
      const userAns = userAnswers[q.id];
      if (userAns && userAns.trim().toLowerCase() === String(q.correctAnswer).trim().toLowerCase()) {
        correctCount += 1;
      }
    });

    let bandOrScore = '';
    let cefr = 'B2';

    if (currentExam.type === 'ielts') {
      const scaledRaw = Math.round((correctCount / questions.length) * 40);
      const band = calculateIELTSBand(scaledRaw);
      bandOrScore = `Band ${band.bandScore.toFixed(1)}`;
      cefr = band.cefrLevel;
    } else {
      const toefl = calculateTOEFLScore(correctCount, questions.length);
      bandOrScore = `${toefl.scoreOutOf120} / 120`;
      cefr = toefl.cefr;
    }

    const result = {
      correctCount,
      totalCount: questions.length,
      bandOrScore,
      cefr,
    };

    setExamResult(result);
    setIsSubmitted(true);
    setMobileTab('questions');

    // Save to repository
    await progressRepository.saveMockExamResult({
      examId: currentExam.id,
      examTitle: currentExam.title,
      examType: currentExam.type,
      bandOrScore,
      sectionBreakdown: { Reading: correctCount },
    });

    onComplete?.({
      examId: currentExam.id,
      examTitle: currentExam.title,
      examType: currentExam.type,
      correctCount,
      totalCount: questions.length,
      bandOrScore,
      cefr,
      timeTakenSeconds: Math.max(1, currentExam.totalTimeMinutes * 60 - timeLeftSeconds),
    });

    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.5 },
    });
  };

  const minutes = Math.floor(timeLeftSeconds / 60);
  const seconds = timeLeftSeconds % 60;
  const timeFormatted = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

  return (
    <div className="space-y-6">
        {/* Top Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-3xl apple-card">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="p-2 rounded-xl apple-sub-box hover:bg-[var(--ctrl)] border border-[var(--line)] text-[var(--text-primary)] transition-colors tactile-btn cursor-pointer"
              title="Keluar dari simulasi"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h1 className="text-base sm:text-lg font-serif font-bold text-[var(--text-primary)] leading-none">
                {currentExam.title}
              </h1>
              <span className="font-mono text-[11px] text-[var(--text-tertiary)]">
                {currentExam.difficulty} · {questions.length} Soal
              </span>
            </div>
          </div>

          {/* Timer & Submit Pill */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-2xl apple-sub-box font-mono text-xs text-[var(--text-primary)]">
              <Clock className="w-3.5 h-3.5 text-[var(--text-primary)]" />
              <span className="font-bold">{timeFormatted}</span>
            </div>

            {!isSubmitted && (
              <button
                onClick={handleSubmit}
                className="px-4 py-2 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 text-xs font-mono font-medium transition-all flex items-center gap-1.5 shadow-xs tactile-btn"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Selesai & Kumpulkan</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile View Switcher Tab (Visible only on < lg screens) */}
        <div className="lg:hidden flex items-center p-1.5 rounded-2xl apple-card gap-1">
          <button
            onClick={() => setMobileTab('passage')}
            className={clsx(
              'flex-1 py-2 rounded-xl text-xs font-mono font-semibold transition-all tactile-btn flex items-center justify-center gap-1.5',
              mobileTab === 'passage'
                ? 'bg-[var(--accent)] text-[var(--accent-ink)] shadow-xs font-semibold'
                : 'text-[var(--text-tertiary)] hover:text-[var(--text-primary)] dark:hover:text-[#FFFFFF]'
            )}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Teks Bacaan (Passage)</span>
          </button>

          <button
            onClick={() => setMobileTab('questions')}
            className={clsx(
              'flex-1 py-2 rounded-xl text-xs font-mono font-semibold transition-all tactile-btn flex items-center justify-center gap-1.5',
              mobileTab === 'questions'
                ? 'bg-[var(--accent)] text-[var(--accent-ink)] shadow-xs font-semibold'
                : 'text-[var(--text-tertiary)] hover:text-[var(--text-primary)] dark:hover:text-[#FFFFFF]'
            )}
          >
            <ListOrdered className="w-3.5 h-3.5" />
            <span>Soal No. {currentQuestionIndex + 1}</span>
          </button>
        </div>

        {/* Result Modal Banner if Submitted */}
        {isSubmitted && examResult && (
          <div className="p-6 rounded-3xl apple-card border-2 border-[var(--accent)]/50 space-y-4 shadow-md animate-in fade-in duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[var(--line)]">
              <div className="space-y-1">
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] font-bold">
                  Hasil Evaluasi Simulasi
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[var(--text-primary)]">
                  Perolehan Skor: <span className="text-[var(--text-primary)]">{examResult.bandOrScore}</span>
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs px-3 py-1 rounded-xl bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--accent)]/35 font-bold">
                  CEFR {examResult.cefr}
                </span>
                <div className="font-mono text-xs text-[var(--text-secondary)]">
                  Akurasi: {examResult.correctCount}/{examResult.totalCount} Soal ({Math.round((examResult.correctCount / examResult.totalCount) * 100)}%)
                </div>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              Tinjau penjelasan kunci jawaban per soal pada kolom sebelah kanan untuk memperdalam strategi menjawabmu.
            </p>
          </div>
        )}

        {/* Split Pane View: Passage Left (60%), Questions Right (40%) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Academic Reading Passage */}
          <div className={clsx(
            'lg:col-span-7 space-y-4',
            mobileTab === 'questions' ? 'hidden lg:block' : 'block'
          )}>
            <div className="p-6 rounded-3xl apple-card max-h-[75vh] overflow-y-auto space-y-4 shadow-xs">
              {passage && (
                <div className="space-y-4">
                  <div className="pb-3 border-b border-[var(--line)]">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-tertiary)] font-semibold">
                      Reading Passage ({passage.wordCount} Kata)
                    </span>
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-[var(--text-primary)] mt-1">
                      {passage.title}
                    </h3>
                  </div>
                  <div className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed whitespace-pre-line font-serif space-y-3">
                    {passage.text}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Question Navigator & Active Item */}
          <div className={clsx(
            'lg:col-span-5 space-y-4',
            mobileTab === 'passage' ? 'hidden lg:block' : 'block'
          )}>
            {/* Question Number Pills */}
            <div className="p-3 rounded-3xl apple-card flex flex-wrap gap-2 shadow-xs">
              {questions.map((q, idx) => {
                const isAnswered = userAnswers[q.id] !== undefined;
                const isCurrent = idx === currentQuestionIndex;

                return (
                  <button
                    key={q.id}
                    onClick={() => {
                      setCurrentQuestionIndex(idx);
                      setMobileTab('questions');
                    }}
                    className={clsx(
                      'w-8 h-8 rounded-xl font-mono text-xs transition-all flex items-center justify-center tactile-btn',
                      isCurrent
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)] shadow-xs font-bold ring-2 ring-[#b81d18] dark:ring-white/60'
                        : isAnswered
                        ? 'bg-[var(--ctrl)] text-[var(--text-primary)] font-bold border border-[var(--accent)]/35'
                        : 'apple-sub-box text-[var(--text-tertiary)] hover:bg-[var(--ctrl)]'
                    )}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Active Question Card */}
            {currentQuestion && (
              <div className="p-6 rounded-3xl apple-card space-y-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs px-2.5 py-0.5 rounded-md apple-sub-box text-[var(--text-primary)] font-semibold">
                    Soal {currentQuestion.questionNumber} dari {questions.length}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-tertiary)]">
                    Skill: {currentQuestion.skillTested}
                  </span>
                </div>

                <h4 className="text-base sm:text-lg font-serif font-bold text-[var(--text-primary)] leading-snug">
                  {currentQuestion.prompt}
                </h4>

                {/* Options */}
                <div className="space-y-2.5">
                  {currentQuestion.options?.map((opt) => {
                    const isSelected = userAnswers[currentQuestion.id] === opt.id;
                    const isCorrect = opt.id === currentQuestion.correctAnswer;

                    let style = 'apple-sub-box hover:bg-[#F1F5F9] hover:bg-[var(--ctrl)] border-[var(--line)] text-[var(--text-primary)]';
                    if (isSubmitted) {
                      if (isCorrect) {
                        style = 'bg-emerald-500/15 border-emerald-600 dark:border-emerald-500 text-emerald-950 dark:text-emerald-200 font-bold';
                      } else if (isSelected && !isCorrect) {
                        style = 'bg-rose-500/15 border-rose-600 dark:border-rose-500 text-rose-950 dark:text-rose-200';
                      }
                    } else if (isSelected) {
                      style = 'bg-[var(--accent)] text-[var(--accent-ink)] font-semibold border-[var(--accent)]/50 shadow-xs';
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectAnswer(currentQuestion.id, opt.id)}
                        disabled={isSubmitted}
                        className={clsx(
                          'w-full text-left p-3.5 rounded-2xl border text-xs sm:text-sm flex items-center justify-between gap-3 transition-all tactile-btn min-h-[44px]',
                          style
                        )}
                      >
                        <span>{opt.text}</span>
                        {isSubmitted && isCorrect && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        )}
                        {isSubmitted && isSelected && !isCorrect && (
                          <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation when submitted */}
                {isSubmitted && (
                  <div className="p-4 rounded-2xl apple-sub-box text-xs space-y-1">
                    <span className="font-mono text-[var(--text-primary)] uppercase font-bold block">
                      Pembahasan Kunci Jawaban:
                    </span>
                    <p className="text-[var(--text-secondary)] leading-relaxed">
                      {currentQuestion.explanation}
                    </p>
                  </div>
                )}

                {/* Prev / Next Question Buttons */}
                <div className="flex items-center justify-between pt-2 border-t border-[var(--line)]">
                  <button
                    type="button"
                    onClick={() => setCurrentQuestionIndex((prev) => Math.max(0, prev - 1))}
                    disabled={currentQuestionIndex === 0}
                    className="px-3 py-1.5 rounded-xl apple-sub-box text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] dark:hover:text-[#FFFFFF] disabled:opacity-30 flex items-center gap-1 tactile-btn"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Sebelumnya</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setCurrentQuestionIndex((prev) =>
                        Math.min(questions.length - 1, prev + 1)
                      )
                    }
                    disabled={currentQuestionIndex === questions.length - 1}
                    className="px-3.5 py-1.5 rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 text-xs font-mono font-medium disabled:opacity-30 flex items-center gap-1 shadow-xs tactile-btn"
                  >
                    <span>Selanjutnya</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
    </div>
  );
}
