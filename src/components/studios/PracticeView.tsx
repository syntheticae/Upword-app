import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  BookOpenCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  ListCheck,
  RotateCcw,
  Search,
  Stethoscope,
  X,
} from 'lucide-react';
import {
  UPWORD_CURRICULUM,
  PracticeQuestion,
  ErrorCorrectionTask,
} from '@/data/upword-curriculum';
import {
  IELTS_PASSAGES,
  IELTS_READING_QUESTIONS,
  IELTSPassage,
  IELTSQuestionType,
} from '@/data/ielts-reading-practice';
import { gradeIeltsGapFill } from '@/lib/examScoring';
import { shuffleQuestionOptionsWithSeed } from '@/lib/optionShuffle';
import { progressRepository } from '@/services/storage';
import { recordMistakes } from '@/lib/mistakeBankService';
import { ConfirmSheetModal } from '@/components/ConfirmSheetModal';
import { upwordToast } from '@/stores/useToastStore';
import type { AttemptRecord } from '@/types';
import { clsx } from 'clsx';

export interface PracticeViewProps {
  initialMode?: 'quiz' | 'doctor' | 'ielts';
  initialType?: IELTSQuestionType | 'all';
  onRecordAttempt?: (attempt: Omit<AttemptRecord, 'id' | 'created_at'>) => void;
  onCheckQuota?: () => boolean;
}

const SPRINT_BATCH_SIZE = 10;

function renderHighlightedParagraph(paragraph: string, keyword?: string): React.ReactNode {
  if (!keyword || keyword.trim().length < 3) return paragraph;
  const escaped = keyword.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = paragraph.split(new RegExp(`(${escaped})`, 'gi'));
  if (parts.length === 1) return paragraph;
  return parts.map((part, idx) =>
    part.toLowerCase() === keyword.trim().toLowerCase() ? (
      <mark
        key={idx}
        className="px-1 rounded bg-amber-300/45 dark:bg-amber-400/30 text-[var(--text-primary)] font-semibold"
      >
        {part}
      </mark>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    ),
  );
}

export function PracticeView({
  initialMode,
  initialType,
  onRecordAttempt,
  onCheckQuota,
}: PracticeViewProps = {}) {
  const [activeMode, setActiveMode] = useState<'quiz' | 'doctor' | 'ielts'>(
    initialMode || 'doctor',
  );
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [resetTarget, setResetTarget] = useState<'quiz' | 'ielts' | null>(null);
  const [quizSeed, setQuizSeed] = useState<number>(() => Date.now());
  const [ieltsSeed, setIeltsSeed] = useState<number>(() => Date.now());

  const allQuestions = useMemo(() => {
    const list: (PracticeQuestion & { topicTitle: string; moduleNumber: number | string })[] = [];
    UPWORD_CURRICULUM.forEach((topic) => {
      topic.questions?.forEach((q) => {
        const item = { ...q, topicTitle: topic.title, moduleNumber: topic.moduleNumber };
        list.push(shuffleQuestionOptionsWithSeed(item, quizSeed));
      });
    });
    return list;
  }, [quizSeed]);

  const categories = useMemo(
    () => Array.from(new Set(allQuestions.map((q) => q.category).filter(Boolean))).slice(0, 10),
    [allQuestions],
  );

  const allDoctorTasks = useMemo(() => {
    const list: (ErrorCorrectionTask & { topicTitle: string; moduleNumber: number | string })[] = [];
    UPWORD_CURRICULUM.forEach((topic) => {
      topic.errorCorrectionTasks?.forEach((task) => {
        list.push({ ...task, topicTitle: topic.title, moduleNumber: topic.moduleNumber });
      });
    });
    return list;
  }, []);

  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [submittedQuiz, setSubmittedQuiz] = useState<Record<string, boolean>>({});
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const [currentDoctorIndex, setCurrentDoctorIndex] = useState(0);
  const [doctorRevealed, setDoctorRevealed] = useState<Record<string, boolean>>({});
  const [doctorPickedTokens, setDoctorPickedTokens] = useState<Record<string, string>>({});

  const [ieltsTypeFilter, setIeltsTypeFilter] = useState<IELTSQuestionType | 'all'>(
    initialType || 'all',
  );
  const [ieltsIndex, setIeltsIndex] = useState(0);
  const [ieltsAnswers, setIeltsAnswers] = useState<Record<string, string>>({});
  const [ieltsSubmitted, setIeltsSubmitted] = useState<Record<string, boolean>>({});
  const [ieltsCorrectMap, setIeltsCorrectMap] = useState<Record<string, boolean>>({});
  const [ieltsWordLimitExceededMap, setIeltsWordLimitExceededMap] = useState<Record<string, boolean>>({});
  const [ieltsScore, setIeltsScore] = useState({ correct: 0, total: 0 });
  const [ieltsTextInput, setIeltsTextInput] = useState<Record<string, string>>({});
  const [mobilePassageOpen, setMobilePassageOpen] = useState(false);

  useEffect(() => {
    if (initialMode) setActiveMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    if (initialType) setIeltsTypeFilter(initialType);
  }, [initialType]);

  const passageMap = useMemo(() => {
    const map: Record<string, IELTSPassage> = {};
    IELTS_PASSAGES.forEach((p) => {
      map[p.id] = p;
    });
    return map;
  }, []);

  const filteredIeltsQuestions = useMemo(() => {
    const base =
      ieltsTypeFilter === 'all'
        ? IELTS_READING_QUESTIONS
        : IELTS_READING_QUESTIONS.filter((q) => q.type === ieltsTypeFilter);
    return base.map((q) => shuffleQuestionOptionsWithSeed(q, ieltsSeed));
  }, [ieltsTypeFilter, ieltsSeed]);

  const currentIeltsQ = filteredIeltsQuestions[ieltsIndex] ?? filteredIeltsQuestions[0];

  const filteredQuestions = useMemo(() => {
    return allQuestions.filter((q) => {
      const matchCat = selectedCategory === 'all' || q.category === selectedCategory;
      const qLow = searchQuery.trim().toLowerCase();
      const matchSearch =
        !qLow ||
        q.question.toLowerCase().includes(qLow) ||
        q.topicTitle.toLowerCase().includes(qLow);
      return matchCat && matchSearch;
    });
  }, [allQuestions, selectedCategory, searchQuery]);

  useEffect(() => {
    setCurrentQuizIndex(0);
  }, [selectedCategory, searchQuery]);

  const currentQ = filteredQuestions[currentQuizIndex] || filteredQuestions[0];
  const currentDoc = allDoctorTasks[currentDoctorIndex] || allDoctorTasks[0];

  const switchMode = (mode: 'quiz' | 'doctor' | 'ielts') => {
    if (mode === 'quiz' && activeMode !== 'quiz' && onCheckQuota && !onCheckQuota()) {
      return;
    }
    setActiveMode(mode);
  };

  const handleSelectAnswer = (choice: string) => {
    if (!currentQ || submittedQuiz[currentQ.id]) return;
    const isCorrect = choice === currentQ.correctAnswer;
    const nextCorrect = isCorrect ? score.correct + 1 : score.correct;
    const nextTotal = score.total + 1;
    setUserAnswers((prev) => ({ ...prev, [currentQ.id]: choice }));
    setSubmittedQuiz((prev) => ({ ...prev, [currentQ.id]: true }));
    setScore({ correct: nextCorrect, total: nextTotal });

    void progressRepository.recordPracticeScore(isCorrect ? 1 : 0, 1);
    void progressRepository.syncExternalRoadmapActivity({ practiceDone: true });

    if (nextTotal > 0 && nextTotal % SPRINT_BATCH_SIZE === 0) {
      onRecordAttempt?.({
        attempt_type: 'exercise',
        subject_category: `Bank Soal (${selectedCategory === 'all' ? 'Campuran' : selectedCategory})`,
        score: Math.round((nextCorrect / nextTotal) * 100),
        total_questions: SPRINT_BATCH_SIZE,
        correct_answers: Math.min(SPRINT_BATCH_SIZE, nextCorrect),
        time_taken_seconds: 180,
      });
    }

    if (isCorrect) {
      upwordToast.success('Jawaban Benar! (+1 Poin)');
    } else {
      recordMistakes([
        {
          id: currentQ.id,
          sourceType: 'quiz',
          question: currentQ.question,
          options: currentQ.options,
          correctAnswer: currentQ.correctAnswer,
          userAnswer: choice,
          explanation: currentQ.explanation,
          ruleCategory: currentQ.topicTitle,
        },
      ]);
      upwordToast.vault('Soal tersimpan ke Mistake Review untuk diulang.');
    }
  };

  const handleIeltsAnswer = (questionId: string, answer: string) => {
    if (ieltsSubmitted[questionId]) return;
    const q = IELTS_READING_QUESTIONS.find((item) => item.id === questionId);
    if (!q) return;
    const cleaned = answer.trim();
    const isGapFill = !q.options || q.options.length === 0;
    let isCorrect = false;
    let wordCountExceeded = false;

    if (isGapFill) {
      const accepted =
        q.acceptedAnswers && q.acceptedAnswers.length > 0
          ? q.acceptedAnswers
          : [q.correctAnswer];
      const graded = gradeIeltsGapFill(cleaned, accepted, q.maxWords ?? 3);
      isCorrect = graded.isCorrect;
      wordCountExceeded = graded.wordCountExceeded;
    } else {
      isCorrect = cleaned.toLowerCase() === q.correctAnswer.trim().toLowerCase();
    }

    const nextCorrect = isCorrect ? ieltsScore.correct + 1 : ieltsScore.correct;
    const nextTotal = ieltsScore.total + 1;
    setIeltsAnswers((prev) => ({ ...prev, [questionId]: cleaned }));
    setIeltsSubmitted((prev) => ({ ...prev, [questionId]: true }));
    setIeltsCorrectMap((prev) => ({ ...prev, [questionId]: isCorrect }));
    setIeltsWordLimitExceededMap((prev) => ({ ...prev, [questionId]: wordCountExceeded }));
    setIeltsScore({ correct: nextCorrect, total: nextTotal });

    void progressRepository.recordPracticeScore(isCorrect ? 1 : 0, 1);
    void progressRepository.syncExternalRoadmapActivity({ practiceDone: true });

    if (nextTotal > 0 && nextTotal % 5 === 0) {
      onRecordAttempt?.({
        attempt_type: 'exercise',
        subject_category: `IELTS Reading (${q.type})`,
        score: Math.round((nextCorrect / nextTotal) * 100),
        total_questions: 5,
        correct_answers: Math.min(5, nextCorrect),
        time_taken_seconds: 240,
      });
    }

    if (isCorrect) {
      upwordToast.success('Jawaban Benar! (+1 Poin IELTS)');
    } else {
      recordMistakes([
        {
          id: questionId,
          sourceType: 'ielts',
          question: q.questionText,
          options: q.options,
          correctAnswer: q.correctAnswer,
          userAnswer: cleaned,
          explanation: q.strategyWalkthrough,
          ruleCategory: `IELTS Reading · ${q.type}`,
        },
      ]);
      if (wordCountExceeded) {
        upwordToast.vault(`Melebihi batas ${q.maxWords ?? 3} kata · Tersimpan ke Mistake Review.`);
      } else {
        upwordToast.vault(`Soal ${q.type} tersimpan ke Mistake Review.`);
      }
    }
  };

  const modeTabs: Array<{ id: 'doctor' | 'ielts' | 'quiz'; label: string }> = [
    { id: 'doctor', label: 'Doctor' },
    { id: 'ielts', label: 'Reading' },
    { id: 'quiz', label: 'Bank Soal' },
  ];
  const modeIdx = Math.max(
    0,
    modeTabs.findIndex((m) => m.id === activeMode),
  );

  return (
    <div className="space-y-4">
      {/* Compact 1-Row 3-Way Segmented Switch */}
      <div
        className="glass seg"
        role="tablist"
        aria-label="Mode latihan"
        style={{ '--s': modeIdx, '--n': 3, margin: '0 0 6px' } as React.CSSProperties}
      >
        <span className="th" aria-hidden="true" />
        {modeTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeMode === tab.id}
            className={activeMode === tab.id ? 'on' : undefined}
            onClick={() => switchMode(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* MODE 1: Multiple Choice Quiz Engine */}
      {activeMode === 'quiz' && (
        <div className="space-y-4">
          <div className="p-4 rounded-3xl apple-card space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 flex-1 min-w-[200px] px-3 min-h-[44px] rounded-2xl apple-sub-box">
                <Search className="w-4 h-4 text-[var(--text-tertiary)] shrink-0" />
                <input
                  type="text"
                  placeholder="Cari topik atau kata kunci soal..."
                  aria-label="Cari topik atau kata kunci soal"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-none outline-none text-base text-[var(--text-primary)]"
                />
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="text-[var(--text-secondary)]">
                  Skor: <strong className="text-[var(--text-primary)]">{score.correct}</strong>/{score.total}
                </span>
                <button
                  type="button"
                  onClick={() => setResetTarget('quiz')}
                  className="min-h-[40px] px-3 rounded-full apple-sub-box flex items-center gap-1 text-[var(--text-primary)] font-semibold cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            <div className="chips-scroll" aria-label="Filter kategori soal">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`chip-pill${selectedCategory === 'all' ? ' on' : ''}`}
              >
                Semua Kategori
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`chip-pill${selectedCategory === cat ? ' on' : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {currentQ ? (
            <div className="p-5 sm:p-6 rounded-3xl apple-card space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--line)] text-xs">
                <span className="px-3 py-1 rounded-full bg-[var(--ctrl)] text-[var(--text-primary)] font-bold">
                  Modul {String(currentQ.moduleNumber).padStart(2, '0')} · {currentQ.topicTitle}
                </span>
                <span className="text-[var(--text-tertiary)] font-semibold">
                  Set {Math.floor(currentQuizIndex / SPRINT_BATCH_SIZE) + 1} · Soal{' '}
                  {(currentQuizIndex % SPRINT_BATCH_SIZE) + 1}/{Math.min(SPRINT_BATCH_SIZE, filteredQuestions.length)}
                </span>
              </div>

              <p className="text-base sm:text-lg font-semibold text-[var(--text-primary)] leading-relaxed m-0">
                {currentQ.question}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentQ.options.map((opt) => {
                  const isSelected = userAnswers[currentQ.id] === opt;
                  const isAnswered = submittedQuiz[currentQ.id];
                  const isCorrect = opt === currentQ.correctAnswer;

                  let style = 'apple-sub-box border-[var(--line)] text-[var(--text-primary)]';
                  if (isAnswered) {
                    if (isCorrect) {
                      style =
                        'bg-emerald-500/15 border-emerald-600 dark:border-emerald-400 text-emerald-950 dark:text-emerald-200 font-bold';
                    } else if (isSelected) {
                      style =
                        'bg-rose-500/15 border-rose-600 dark:border-rose-400 text-rose-950 dark:text-rose-200';
                    } else {
                      style = 'opacity-45 apple-sub-box border-[var(--line)]';
                    }
                  } else if (isSelected) {
                    style = 'bg-[var(--accent)] text-[var(--accent-ink)] border-transparent font-bold';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectAnswer(opt)}
                      className={clsx(
                        'p-3.5 min-h-[48px] rounded-2xl border text-left text-sm transition-all flex items-center justify-between gap-2 tactile-btn cursor-pointer',
                        style,
                      )}
                    >
                      <span>{opt}</span>
                      {isAnswered && isCorrect && <Check className="w-4 h-4 text-emerald-500 shrink-0" />}
                      {isAnswered && isSelected && !isCorrect && <X className="w-4 h-4 text-rose-500 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {submittedQuiz[currentQ.id] && (
                <div className="expl">
                  <strong className="block text-xs uppercase mb-1">Pembahasan</strong>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed m-0">
                    {currentQ.explanation}
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between pt-3 border-t border-[var(--line)]">
                <button
                  type="button"
                  disabled={currentQuizIndex === 0}
                  onClick={() => setCurrentQuizIndex((p) => Math.max(0, p - 1))}
                  className="px-4 min-h-[44px] rounded-full apple-sub-box text-xs font-semibold text-[var(--text-primary)] disabled:opacity-35 cursor-pointer"
                >
                  ← Sebelumnya
                </button>
                <button
                  type="button"
                  disabled={currentQuizIndex >= filteredQuestions.length - 1}
                  onClick={() =>
                    setCurrentQuizIndex((p) => Math.min(filteredQuestions.length - 1, p + 1))
                  }
                  className="px-5 min-h-[44px] rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold disabled:opacity-35 cursor-pointer"
                >
                  Berikutnya →
                </button>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center rounded-3xl apple-card text-sm text-[var(--text-secondary)]">
              Tidak ditemukan soal yang cocok dengan filter pencarianmu.
            </div>
          )}
        </div>
      )}

      {/* MODE 2: Interactive Grammar Doctor ("Tap the Flaw") */}
      {activeMode === 'doctor' && currentDoc && (
        <div className="p-5 sm:p-6 rounded-3xl apple-card space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--line)] text-xs">
            <span className="px-3 py-1 rounded-full bg-[var(--ctrl)] text-[var(--text-primary)] font-bold">
              Kasus {currentDoctorIndex + 1} / {allDoctorTasks.length}
              {doctorRevealed[currentDoc.id] ? ` · ${currentDoc.flawLocation}` : ''}
            </span>
            <span className="text-[var(--text-tertiary)] truncate max-w-[220px]">
              {currentDoc.topicTitle}
            </span>
          </div>

          <div className="space-y-3">
            <span className="eyebrow block">
              Ketuk kata / frasa yang menurutmu salah secara tata bahasa:
            </span>
            <div className="flex flex-wrap gap-2">
              {currentDoc.flawedSentence.split(/\s+/).map((word, wIdx) => {
                const key = `${wIdx}:${word}`;
                const picked = doctorPickedTokens[currentDoc.id] === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      const cleanWord = word.replace(/[^a-zA-Z0-9'-]/g, '').toLowerCase();
                      const correctedWords = new Set(
                        currentDoc.correctedSentence
                          .split(/\s+/)
                          .map((w) => w.replace(/[^a-zA-Z0-9'-]/g, '').toLowerCase()),
                      );
                      const isFlawedToken = cleanWord.length > 0 && !correctedWords.has(cleanWord);
                      setDoctorPickedTokens((prev) => ({ ...prev, [currentDoc.id]: key }));
                      setDoctorRevealed((prev) => ({ ...prev, [currentDoc.id]: true }));
                      void progressRepository.syncExternalRoadmapActivity({ practiceDone: true });
                      if (!isFlawedToken) {
                        recordMistakes([
                          {
                            id: `doctor-${currentDoc.id}`,
                            sourceType: 'doctor',
                            question: `Temukan kesalahan: "${currentDoc.flawedSentence}"`,
                            correctAnswer: currentDoc.correctedSentence,
                            userAnswer: word,
                            explanation: currentDoc.linguisticExplanation,
                            ruleCategory: `Grammar Doctor · ${currentDoc.topicTitle}`,
                          },
                        ]);
                        upwordToast.vault('Kasus Grammar Doctor tersimpan ke Mistake Review.');
                      } else {
                        upwordToast.success('Tepat! Kamu menemukan kata yang keliru.');
                      }
                    }}
                    className={clsx(
                      'px-3.5 min-h-[44px] rounded-2xl text-sm font-semibold border transition-all tactile-btn cursor-pointer',
                      picked
                        ? 'border-[var(--bad)] bg-[var(--ao-error-bg)] text-[var(--ink)]'
                        : 'apple-sub-box border-[var(--line)] text-[var(--text-primary)]',
                    )}
                  >
                    {word}
                  </button>
                );
              })}
            </div>
          </div>

          {!doctorRevealed[currentDoc.id] ? (
            <button
              type="button"
              onClick={() => {
                setDoctorRevealed((prev) => ({ ...prev, [currentDoc.id]: true }));
                void progressRepository.syncExternalRoadmapActivity({ practiceDone: true });
              }}
              className="cta"
              style={{ marginTop: 4 }}
            >
              Lihat Diagnosis &amp; Kalimat Benar
            </button>
          ) : (
            <div className="p-4 rounded-2xl apple-sub-box space-y-3 border border-[var(--line-strong)]">
              <div>
                <span className="eyebrow block mb-1" style={{ color: 'var(--ok)' }}>
                  ✓ Kalimat Baku &amp; Alami
                </span>
                <p className="text-base font-bold text-[var(--text-primary)] m-0">
                  &ldquo;{currentDoc.correctedSentence}&rdquo;
                </p>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed m-0">
                {currentDoc.linguisticExplanation}
              </p>
            </div>
          )}

          <div className="studio-bottombar">
            <button
              type="button"
              disabled={currentDoctorIndex === 0}
              onClick={() => setCurrentDoctorIndex((p) => Math.max(0, p - 1))}
              className="px-4 min-h-[44px] rounded-2xl apple-sub-box text-xs font-semibold text-[var(--text-primary)] disabled:opacity-35"
            >
              ← Sebelumnya
            </button>
            <button
              type="button"
              disabled={currentDoctorIndex >= allDoctorTasks.length - 1}
              onClick={() =>
                setCurrentDoctorIndex((p) => Math.min(allDoctorTasks.length - 1, p + 1))
              }
              className="flex-1 px-5 min-h-[44px] rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold disabled:opacity-35"
            >
              Kasus Berikutnya →
            </button>
          </div>
        </div>
      )}

      {/* MODE 3: IELTS Academic Reading Practice */}
      {activeMode === 'ielts' && (
        <div className="space-y-4">
          <div className="p-4 rounded-3xl apple-card space-y-3">
            <div className="between">
              <span className="text-xs text-[var(--text-secondary)]">
                Skor IELTS: <strong className="text-[var(--text-primary)]">{ieltsScore.correct}</strong>/{ieltsScore.total}
              </span>
              <button
                type="button"
                onClick={() => setResetTarget('ielts')}
                className="min-h-[40px] px-3 rounded-full apple-sub-box flex items-center gap-1 text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            <div className="chips-scroll" role="tablist" aria-label="Filter tipe soal IELTS">
              {(
                ['all', 'TFNG', 'MatchingHeadings', 'SentenceCompletion', 'SummaryCompletion', 'MatchingFeatures'] as const
              ).map((type) => {
                const labels: Record<string, string> = {
                  all: 'Semua',
                  TFNG: 'True/False/NG',
                  MatchingHeadings: 'Matching Headings',
                  SentenceCompletion: 'Sentence Completion',
                  SummaryCompletion: 'Summary Completion',
                  MatchingFeatures: 'Matching Features',
                };
                return (
                  <button
                    key={type}
                    type="button"
                    role="tab"
                    aria-selected={ieltsTypeFilter === type}
                    onClick={() => {
                      setIeltsTypeFilter(type);
                      setIeltsIndex(0);
                    }}
                    className={`chip-pill${ieltsTypeFilter === type ? ' on' : ''}`}
                  >
                    {labels[type]}
                  </button>
                );
              })}
            </div>
          </div>

          {currentIeltsQ ? (
            (() => {
              const passage = passageMap[currentIeltsQ.passageId];
              const isSubmitted = ieltsSubmitted[currentIeltsQ.id];
              const userAnswer = ieltsAnswers[currentIeltsQ.id];
              const isCorrect = Boolean(ieltsCorrectMap[currentIeltsQ.id]);
              const isWordLimitExceeded = Boolean(ieltsWordLimitExceededMap[currentIeltsQ.id]);
              const hasOptions = !!currentIeltsQ.options && currentIeltsQ.options.length > 0;
              const maxWordsLimit = currentIeltsQ.maxWords ?? 3;
              const liveGapFillText = ieltsTextInput[currentIeltsQ.id] ?? '';
              const liveWordCount = liveGapFillText.trim()
                ? liveGapFillText.trim().split(/\s+/).filter(Boolean).length
                : 0;

              return (
                <div className="space-y-4">
                  {passage && (
                    <div className="lg:hidden">
                      <button
                        type="button"
                        onClick={() => setMobilePassageOpen(!mobilePassageOpen)}
                        className="w-full min-h-[48px] flex items-center justify-between p-4 rounded-2xl apple-card text-xs font-bold text-[var(--text-primary)] cursor-pointer tactile-btn"
                      >
                        <span className="flex items-center gap-2 truncate">
                          <BookOpen className="w-4 h-4 shrink-0" />
                          <span className="truncate">
                            {mobilePassageOpen ? 'Sembunyikan Teks' : `Baca Teks: ${passage.title}`}
                          </span>
                        </span>
                        <ChevronDown
                          className={clsx(
                            'w-4 h-4 shrink-0 transition-transform duration-200',
                            mobilePassageOpen && 'rotate-180',
                          )}
                        />
                      </button>

                      {mobilePassageOpen && (
                        <div className="mt-3 p-5 rounded-3xl apple-card space-y-3">
                          <div className="between border-b border-[var(--line)] pb-2">
                            <span className="eyebrow">{passage.topic}</span>
                            <span className="text-[11px] text-[var(--text-tertiary)]">
                              IELTS Academic
                            </span>
                          </div>
                          <h4 className="font-bold text-base text-[var(--text-primary)] m-0">
                            {passage.title}
                          </h4>
                          {currentIeltsQ.keywordHint && (
                            <p className="text-xs text-[var(--text-primary)] apple-sub-box p-3 rounded-xl m-0">
                              🔍 Kata kunci scan: <strong>&ldquo;{currentIeltsQ.keywordHint}&rdquo;</strong>
                            </p>
                          )}
                          <div className="text-sm text-[var(--text-primary)] leading-relaxed space-y-3 pb-2">
                            {passage.body.split('\n\n').map((para, idx) => (
                              <p key={idx} className="m-0">
                                {renderHighlightedParagraph(para, isSubmitted ? currentIeltsQ.keywordHint : undefined)}
                              </p>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                    {passage && (
                      <div className="hidden lg:flex lg:col-span-6 xl:col-span-7 flex-col rounded-3xl apple-card p-6 space-y-4 lg:sticky lg:top-4">
                        <div className="flex items-center justify-between pb-3 border-b border-[var(--line)]">
                          <div>
                            <span className="eyebrow block">IELTS Academic Reading Passage</span>
                            <h3 className="font-bold text-xl text-[var(--text-primary)] mt-1 mb-0">
                              {passage.title}
                            </h3>
                          </div>
                          <span className="tag shrink-0">{passage.topic}</span>
                        </div>
                        {currentIeltsQ.keywordHint && (
                          <div className="p-3 rounded-2xl apple-sub-box text-xs text-[var(--text-secondary)]">
                            🔍 Scanning keyword:{' '}
                            <strong className="text-[var(--text-primary)]">
                              &ldquo;{currentIeltsQ.keywordHint}&rdquo;
                            </strong>
                          </div>
                        )}
                        <div className="text-sm text-[var(--text-primary)] leading-relaxed lg:max-h-[calc(100dvh-240px)] lg:overflow-y-auto pr-2 pb-6 space-y-4">
                          {passage.body.split('\n\n').map((para, idx) => (
                            <p key={idx} className="m-0 leading-relaxed">
                              {renderHighlightedParagraph(para, isSubmitted ? currentIeltsQ.keywordHint : undefined)}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}

                    <div
                      className={clsx(
                        'p-5 sm:p-6 rounded-3xl apple-card space-y-5',
                        passage ? 'lg:col-span-6 xl:col-span-5' : 'lg:col-span-12',
                      )}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--line)] text-xs">
                        <span className="px-3 py-1 rounded-full bg-[var(--ctrl)] text-[var(--text-primary)] font-bold">
                          {currentIeltsQ.type}
                        </span>
                        <span className="text-[var(--text-tertiary)] font-semibold">
                          Soal {ieltsIndex + 1} / {filteredIeltsQuestions.length}
                        </span>
                      </div>

                      <p className="text-base sm:text-lg font-medium text-[var(--text-primary)] leading-relaxed m-0">
                        {currentIeltsQ.questionText}
                      </p>

                      {hasOptions && (
                        <div className="grid grid-cols-1 gap-2.5">
                          {currentIeltsQ.options!.map((opt) => {
                            const isSelected = userAnswer === opt;
                            const isThisCorrect = opt === currentIeltsQ.correctAnswer;
                            let style = 'apple-sub-box border-[var(--line)] text-[var(--text-primary)]';
                            if (isSubmitted) {
                              if (isThisCorrect) {
                                style =
                                  'apple-sub-box border-[var(--ok)] text-[var(--ink)] font-bold';
                              } else if (isSelected) {
                                style =
                                  'bg-[var(--ao-error-bg)] border-[var(--bad)] text-[var(--ink)]';
                              } else {
                                style = 'opacity-45 apple-sub-box border-[var(--line)]';
                              }
                            } else if (isSelected) {
                              style = 'bg-[var(--accent)] text-[var(--accent-ink)] border-transparent font-bold';
                            }
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => handleIeltsAnswer(currentIeltsQ.id, opt)}
                                disabled={isSubmitted}
                                className={clsx(
                                  'p-3.5 min-h-[48px] rounded-2xl border text-left text-sm transition-all tactile-btn cursor-pointer flex items-center justify-between gap-2',
                                  style,
                                )}
                              >
                                <span>{opt}</span>
                                {isSubmitted && isThisCorrect && <Check className="w-4 h-4 shrink-0" style={{ color: 'var(--ok)' }} />}
                                {isSubmitted && isSelected && !isThisCorrect && <X className="w-4 h-4 shrink-0" style={{ color: 'var(--bad)' }} />}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {!hasOptions && !isSubmitted && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2 text-[11px]">
                            <span className="text-[var(--text-tertiary)] font-semibold">
                              Batas resmi: maks. {maxWordsLimit} kata (ejaan UK/US diterima)
                            </span>
                            <span
                              className={clsx(
                                'px-2 py-0.5 rounded-full font-bold tabular-nums shrink-0',
                                liveWordCount > maxWordsLimit
                                  ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                                  : 'apple-sub-box text-[var(--text-secondary)]',
                              )}
                            >
                              {liveWordCount}/{maxWordsLimit} kata
                            </span>
                          </div>
                          <input
                            type="text"
                            autoCapitalize="none"
                            autoCorrect="off"
                            spellCheck={false}
                            placeholder={`Ketik jawaban dari passage (maks. ${maxWordsLimit} kata)...`}
                            aria-label="Jawaban soal IELTS"
                            value={liveGapFillText}
                            onChange={(e) =>
                              setIeltsTextInput((prev) => ({
                                ...prev,
                                [currentIeltsQ.id]: e.target.value,
                              }))
                            }
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                const val = (ieltsTextInput[currentIeltsQ.id] ?? '').trim();
                                if (val) handleIeltsAnswer(currentIeltsQ.id, val);
                              }
                            }}
                            className={clsx(
                              'glass-input text-base',
                              liveWordCount > maxWordsLimit && 'border-rose-500',
                            )}
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const val = (ieltsTextInput[currentIeltsQ.id] ?? '').trim();
                              if (val) handleIeltsAnswer(currentIeltsQ.id, val);
                            }}
                            className="cta"
                            style={{ marginTop: 0 }}
                          >
                            Periksa Jawaban →
                          </button>
                        </div>
                      )}

                      {!hasOptions && isSubmitted && (
                        <div className="p-4 rounded-2xl apple-sub-box text-sm space-y-1.5">
                          <div>
                            <span className="text-[var(--text-tertiary)]">Jawaban Anda: </span>
                            <strong style={{ color: isCorrect ? 'var(--ok)' : 'var(--bad)' }}>
                              &ldquo;{userAnswer}&rdquo;
                            </strong>
                            {!isCorrect && (
                              <span className="text-[var(--text-tertiary)]">
                                {' '}→ Benar:{' '}
                                <strong style={{ color: 'var(--ok)' }}>
                                  &ldquo;
                                  {currentIeltsQ.acceptedAnswers &&
                                  currentIeltsQ.acceptedAnswers.length > 1
                                    ? currentIeltsQ.acceptedAnswers.join(' / ')
                                    : currentIeltsQ.correctAnswer}
                                  &rdquo;
                                </strong>
                              </span>
                            )}
                          </div>
                          {isWordLimitExceeded && (
                            <p className="text-xs font-semibold m-0" style={{ color: 'var(--bad)' }}>
                              Jawaban melebihi batas maksimal {maxWordsLimit} kata (otomatis dianggap salah sesuai aturan IELTS).
                            </p>
                          )}
                        </div>
                      )}

                      {isSubmitted && (
                        <div className="expl space-y-2">
                          <div className="flex items-center gap-2">
                            {isCorrect ? (
                              <CheckCircle2 className="w-4 h-4" style={{ color: 'var(--ok)' }} />
                            ) : (
                              <AlertCircle className="w-4 h-4" style={{ color: 'var(--bad)' }} />
                            )}
                            <strong
                              className="text-sm"
                              style={{ color: isCorrect ? 'var(--ok)' : 'var(--bad)' }}
                            >
                              {isCorrect ? 'Jawaban Benar!' : 'Belum Tepat · Pelajari Strateginya'}
                            </strong>
                          </div>
                          <p className="text-xs text-[var(--text-secondary)] leading-relaxed m-0">
                            {currentIeltsQ.strategyWalkthrough}
                          </p>
                          {!isCorrect && currentIeltsQ.trapExplanation && (
                            <p className="text-xs leading-relaxed m-0 pt-2 border-t border-[var(--line)]" style={{ color: 'var(--bad)' }}>
                              ⚠️ Jebakan: {currentIeltsQ.trapExplanation}
                            </p>
                          )}
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-3 border-t border-[var(--line)]">
                        <button
                          type="button"
                          onClick={() => {
                            setIeltsIndex((prev) => Math.max(0, prev - 1));
                            setMobilePassageOpen(false);
                          }}
                          disabled={ieltsIndex === 0}
                          className="px-4 min-h-[44px] rounded-full apple-sub-box text-[var(--text-primary)] text-xs font-semibold disabled:opacity-35 cursor-pointer"
                        >
                          ← Sebelumnya
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setIeltsIndex((prev) =>
                              Math.min(filteredIeltsQuestions.length - 1, prev + 1),
                            );
                            setMobilePassageOpen(false);
                          }}
                          disabled={ieltsIndex >= filteredIeltsQuestions.length - 1}
                          className="px-5 min-h-[44px] rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold disabled:opacity-35 cursor-pointer"
                        >
                          Berikutnya →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()
          ) : (
            <div className="p-8 text-center text-sm text-[var(--text-secondary)]">
              Belum ada soal untuk tipe ini.
            </div>
          )}
        </div>
      )}

      <ConfirmSheetModal
        isOpen={resetTarget !== null}
        title="Reset Skor Latihan?"
        message="Skor sesi lokal pada tab ini akan dimulai ulang dari 0. Catatan Mistake Review tetap aman."
        confirmLabel="Ya, Reset"
        cancelLabel="Batal"
        isDestructive
        onCancel={() => setResetTarget(null)}
        onConfirm={() => {
          if (resetTarget === 'quiz') {
            setUserAnswers({});
            setSubmittedQuiz({});
            setScore({ correct: 0, total: 0 });
            setQuizSeed((s) => s + 1);
          } else if (resetTarget === 'ielts') {
            setIeltsAnswers({});
            setIeltsSubmitted({});
            setIeltsCorrectMap({});
            setIeltsWordLimitExceededMap({});
            setIeltsScore({ correct: 0, total: 0 });
            setIeltsTextInput({});
            setIeltsIndex(0);
            setIeltsSeed((s) => s + 1);
          }
          setResetTarget(null);
          upwordToast.info('Skor latihan berhasil di-reset.');
        }}
      />
    </div>
  );
}
