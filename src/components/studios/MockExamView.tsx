import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Flag,
  ListOrdered,
  Send,
  XCircle,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SAMPLE_MOCK_EXAMS, calculateIELTSBand, calculateTOEFLScore } from '@/data/mock-exams';
import { progressRepository } from '@/services/storage';
import { recordMistakes } from '@/lib/mistakeBankService';
import { ConfirmSheetModal } from '@/components/ConfirmSheetModal';
import { clsx } from 'clsx';

export function MockExamView({
  examType,
  hideInnerBack = false,
  onBack,
  onComplete,
}: {
  examType: string;
  hideInnerBack?: boolean;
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

  const [sectionIdx, setSectionIdx] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [flaggedIds, setFlaggedIds] = useState<Set<string>>(new Set());
  const [timeLeftSeconds, setTimeLeftSeconds] = useState(
    currentExam.totalTimeMinutes * 60,
  );
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState<'passage' | 'questions'>('questions');
  const [examResult, setExamResult] = useState<{
    correctCount: number;
    totalCount: number;
    bandOrScore: string;
    cefr: string;
  } | null>(null);

  const answersRef = useRef(userAnswers);
  answersRef.current = userAnswers;
  const timeLeftRef = useRef(timeLeftSeconds);
  timeLeftRef.current = timeLeftSeconds;
  const submittedRef = useRef(false);

  const activeSection = currentExam.sections[sectionIdx] || currentExam.sections[0];
  const questions = activeSection?.questions || [];
  const allQuestions = currentExam.sections.flatMap((s) => s.questions || []);
  const currentQuestion = questions[currentQuestionIndex];
  const passage = activeSection?.passage;

  const executeSubmit = async () => {
    if (submittedRef.current) return;
    submittedRef.current = true;

    const latestAnswers = answersRef.current;
    let correctCount = 0;
    const wrongToRecord: Array<{
      id: string;
      sourceType: 'mock';
      question: string;
      options?: string[];
      correctAnswer: string;
      userAnswer: string;
      explanation: string;
      ruleCategory: string;
    }> = [];

    allQuestions.forEach((q) => {
      const userAnsId = latestAnswers[q.id];
      const isRight =
        Boolean(userAnsId) &&
        userAnsId.trim().toLowerCase() === String(q.correctAnswer).trim().toLowerCase();
      if (isRight) {
        correctCount += 1;
      } else {
        const correctOpt = q.options?.find((o) => o.id === q.correctAnswer);
        const pickedOpt = q.options?.find((o) => o.id === userAnsId);
        wrongToRecord.push({
          id: q.id,
          sourceType: 'mock',
          question: q.prompt,
          options: q.options?.map((o) => o.text),
          correctAnswer: correctOpt?.text || String(q.correctAnswer),
          userAnswer: pickedOpt?.text || userAnsId || '(Tidak dijawab)',
          explanation: q.explanation,
          ruleCategory: `${currentExam.type.toUpperCase()} · ${q.skillTested}`,
        });
      }
    });

    if (wrongToRecord.length > 0) {
      recordMistakes(wrongToRecord);
    }

    const totalCount = Math.max(1, allQuestions.length);
    let bandOrScore = '';
    let cefr = 'B2';

    if (currentExam.type === 'ielts') {
      const scaledRaw = Math.round((correctCount / totalCount) * 40);
      const band = calculateIELTSBand(scaledRaw);
      bandOrScore = `Band ${band.bandScore.toFixed(1)}`;
      cefr = band.cefrLevel;
    } else {
      const toefl = calculateTOEFLScore(correctCount, totalCount);
      bandOrScore = `${toefl.scoreOutOf120} / 120`;
      cefr = toefl.cefr;
    }

    setExamResult({ correctCount, totalCount, bandOrScore, cefr });
    setIsSubmitted(true);
    setMobileTab('questions');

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
      totalCount,
      bandOrScore,
      cefr,
      timeTakenSeconds: Math.max(1, currentExam.totalTimeMinutes * 60 - timeLeftRef.current),
    });

    confetti({ particleCount: 90, spread: 75, origin: { y: 0.5 } });
  };

  // Ref-safe countdown interval (no interval churn or stale closures)
  useEffect(() => {
    if (isSubmitted) return;
    const timer = window.setInterval(() => {
      setTimeLeftSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isSubmitted]);

  useEffect(() => {
    if (timeLeftSeconds === 0 && !submittedRef.current) {
      void executeSubmit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeftSeconds]);

  const handleSelectAnswer = (questionId: string, answer: string) => {
    if (isSubmitted) return;
    setUserAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const toggleFlag = (questionId: string) => {
    setFlaggedIds((prev) => {
      const next = new Set(prev);
      if (next.has(questionId)) next.delete(questionId);
      else next.add(questionId);
      return next;
    });
  };

  const minutes = Math.floor(timeLeftSeconds / 60);
  const seconds = timeLeftSeconds % 60;
  const timeFormatted = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  const answeredTotal = Object.keys(userAnswers).length;
  const unansweredTotal = Math.max(0, allQuestions.length - answeredTotal);

  return (
    <div className="space-y-4">
      {/* Top Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-3xl apple-card">
        <div className="flex items-center gap-3 min-w-0">
          {!hideInnerBack && onBack && (
            <button
              type="button"
              onClick={onBack}
              aria-label="Keluar dari simulasi"
              className="min-w-[44px] min-h-[44px] rounded-xl apple-sub-box hover:bg-[var(--ctrl)] border border-[var(--line)] text-[var(--text-primary)] flex items-center justify-center tactile-btn cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}
          <div className="min-w-0">
            <h1 className="text-base sm:text-lg font-serif font-bold text-[var(--text-primary)] leading-tight m-0">
              {currentExam.title}
            </h1>
            <span className="text-xs text-[var(--text-tertiary)]">
              {answeredTotal}/{allQuestions.length} terjawab · {currentExam.difficulty}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5 px-3.5 min-h-[42px] rounded-full apple-sub-box text-xs text-[var(--text-primary)] font-bold">
            <Clock className="w-3.5 h-3.5" />
            <span>{timeFormatted}</span>
          </div>

          {!isSubmitted && (
            <button
              type="button"
              onClick={() => setConfirmSubmitOpen(true)}
              className="px-4 min-h-[42px] rounded-full bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 text-xs font-semibold transition-all flex items-center gap-1.5 tactile-btn"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Kumpulkan</span>
            </button>
          )}
        </div>
      </div>

      {/* Multi-Section Switcher (when exam has >1 section) */}
      {currentExam.sections.length > 1 && (
        <div className="chips-scroll" role="tablist" aria-label="Bagian simulasi ujian">
          {currentExam.sections.map((sec, sIdx) => (
            <button
              key={sec.id || sIdx}
              type="button"
              role="tab"
              aria-selected={sectionIdx === sIdx}
              onClick={() => {
                setSectionIdx(sIdx);
                setCurrentQuestionIndex(0);
              }}
              className={`chip-pill${sectionIdx === sIdx ? ' on' : ''}`}
            >
              Bagian {sIdx + 1}: {sec.sectionName || 'Reading'}
            </button>
          ))}
        </div>
      )}

      {/* Mobile Passage / Questions Switcher */}
      <div className="lg:hidden flex items-center p-1.5 rounded-full apple-card gap-1">
        <button
          type="button"
          onClick={() => setMobileTab('passage')}
          className={clsx(
            'flex-1 min-h-[42px] rounded-full text-xs font-semibold transition-all tactile-btn flex items-center justify-center gap-1.5',
            mobileTab === 'passage'
              ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
              : 'text-[var(--text-secondary)]',
          )}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Teks Bacaan</span>
        </button>

        <button
          type="button"
          onClick={() => setMobileTab('questions')}
          className={clsx(
            'flex-1 min-h-[42px] rounded-full text-xs font-semibold transition-all tactile-btn flex items-center justify-center gap-1.5',
            mobileTab === 'questions'
              ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
              : 'text-[var(--text-secondary)]',
          )}
        >
          <ListOrdered className="w-3.5 h-3.5" />
          <span>Soal No. {currentQuestionIndex + 1}</span>
        </button>
      </div>

      {/* Result Banner */}
      {isSubmitted && examResult && (
        <div className="p-5 rounded-3xl c-dune space-y-3">
          <div className="between" style={{ alignItems: 'center', gap: 10 }}>
            <div>
              <span className="text-xs uppercase font-bold opacity-85 block">
                Hasil Evaluasi Simulasi
              </span>
              <h2 className="text-2xl font-serif font-bold m-0">
                {examResult.bandOrScore}
              </h2>
            </div>
            <span className="chip">CEFR {examResult.cefr}</span>
          </div>
          <p className="text-xs opacity-90 m-0">
            Akurasi: {examResult.correctCount}/{examResult.totalCount} soal (
            {Math.round((examResult.correctCount / examResult.totalCount) * 100)}%). Soal yang keliru otomatis masuk ke Bank Khilaf untuk diulang.
          </p>
        </div>
      )}

      {/* Split Pane */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div
          className={clsx(
            'lg:col-span-7 space-y-4',
            mobileTab === 'questions' ? 'hidden lg:block' : 'block',
          )}
        >
          <div className="p-5 sm:p-6 rounded-3xl apple-card max-h-[72vh] overflow-y-auto space-y-4">
            {passage && (
              <div className="space-y-3">
                <div className="pb-3 border-b border-[var(--line)]">
                  <span className="eyebrow">Reading Passage ({passage.wordCount} Kata)</span>
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-[var(--text-primary)] mt-1 mb-0">
                    {passage.title}
                  </h3>
                </div>
                <div className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed whitespace-pre-line font-serif">
                  {passage.text}
                </div>
              </div>
            )}
          </div>
        </div>

        <div
          className={clsx(
            'lg:col-span-5 space-y-4',
            mobileTab === 'passage' ? 'hidden lg:block' : 'block',
          )}
        >
          {/* Question Number Pills (44x44px touch targets) */}
          <div className="p-3 rounded-3xl apple-card flex flex-wrap gap-2">
            {questions.map((q, idx) => {
              const isAnswered = userAnswers[q.id] !== undefined;
              const isCurrent = idx === currentQuestionIndex;
              const isFlagged = flaggedIds.has(q.id);

              return (
                <button
                  key={q.id}
                  type="button"
                  aria-label={`Soal nomor ${idx + 1}${isFlagged ? ', ditandai ragu-ragu' : ''}`}
                  aria-current={isCurrent ? 'step' : undefined}
                  onClick={() => {
                    setCurrentQuestionIndex(idx);
                    setMobileTab('questions');
                  }}
                  className={clsx(
                    'w-11 h-11 rounded-xl text-xs font-bold transition-all flex items-center justify-center tactile-btn relative',
                    isCurrent
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] ring-2 ring-[var(--accent)]/40'
                      : isAnswered
                        ? 'bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--line-strong)]'
                        : 'apple-sub-box text-[var(--text-secondary)]',
                  )}
                >
                  {idx + 1}
                  {isFlagged && (
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rounded-full bg-amber-500 absolute top-1 right-1"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {currentQuestion && (
            <div className="p-5 sm:p-6 rounded-3xl apple-card space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs px-3 py-1 rounded-full apple-sub-box text-[var(--text-primary)] font-semibold">
                  Soal {currentQuestion.questionNumber} / {questions.length}
                </span>
                <button
                  type="button"
                  onClick={() => toggleFlag(currentQuestion.id)}
                  aria-pressed={flaggedIds.has(currentQuestion.id)}
                  className={`flag${flaggedIds.has(currentQuestion.id) ? ' on' : ''}`}
                  style={{ minHeight: 40 }}
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span>Ragu</span>
                </button>
              </div>

              <h4 className="text-base sm:text-lg font-serif font-bold text-[var(--text-primary)] leading-snug m-0">
                {currentQuestion.prompt}
              </h4>

              <div className="space-y-2.5">
                {currentQuestion.options?.map((opt) => {
                  const isSelected = userAnswers[currentQuestion.id] === opt.id;
                  const isCorrect = opt.id === currentQuestion.correctAnswer;

                  let style =
                    'apple-sub-box hover:bg-[var(--ctrl)] border-[var(--line)] text-[var(--text-primary)]';
                  if (isSubmitted) {
                    if (isCorrect) {
                      style =
                        'bg-emerald-500/15 border-emerald-600 dark:border-emerald-400 text-emerald-950 dark:text-emerald-200 font-bold';
                    } else if (isSelected && !isCorrect) {
                      style =
                        'bg-rose-500/15 border-rose-600 dark:border-rose-400 text-rose-950 dark:text-rose-200';
                    }
                  } else if (isSelected) {
                    style =
                      'bg-[var(--accent)] text-[var(--accent-ink)] font-semibold border-[var(--accent)]';
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectAnswer(currentQuestion.id, opt.id)}
                      disabled={isSubmitted}
                      className={clsx(
                        'w-full text-left p-3.5 rounded-2xl border text-sm flex items-center justify-between gap-3 transition-all tactile-btn min-h-[48px]',
                        style,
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

              {isSubmitted && (
                <div className="expl">
                  <strong className="block text-xs uppercase mb-1">
                    Pembahasan Kunci Jawaban
                  </strong>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed m-0">
                    {currentQuestion.explanation}
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between gap-2 pt-3 border-t border-[var(--line)]">
                <button
                  type="button"
                  onClick={() => setCurrentQuestionIndex((prev) => Math.max(0, prev - 1))}
                  disabled={currentQuestionIndex === 0}
                  className="px-4 min-h-[44px] rounded-full apple-sub-box text-xs font-semibold text-[var(--text-primary)] disabled:opacity-35 flex items-center gap-1 tactile-btn"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Sebelumnya</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setCurrentQuestionIndex((prev) =>
                      Math.min(questions.length - 1, prev + 1),
                    )
                  }
                  disabled={currentQuestionIndex === questions.length - 1}
                  className="px-4 min-h-[44px] rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-semibold disabled:opacity-35 flex items-center gap-1 tactile-btn"
                >
                  <span>Selanjutnya</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <ConfirmSheetModal
        isOpen={confirmSubmitOpen}
        title="Kumpulkan Lembar Simulasi?"
        message={
          unansweredTotal > 0
            ? `Masih ada ${unansweredTotal} dari ${allQuestions.length} soal belum dijawab. Tetap kumpulkan sekarang untuk melihat estimasi skor resmi?`
            : `Semua ${allQuestions.length} soal sudah terjawab. Siap melihat estimasi skor dan pembahasan resmi?`
        }
        confirmLabel="Kumpulkan Sekarang"
        cancelLabel="Periksa Lagi"
        onCancel={() => setConfirmSubmitOpen(false)}
        onConfirm={() => {
          setConfirmSubmitOpen(false);
          void executeSubmit();
        }}
      />
    </div>
  );
}
