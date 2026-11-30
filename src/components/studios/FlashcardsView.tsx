import React, { useState, useEffect, useMemo, useCallback, useDeferredValue, useRef } from 'react';
import {
  Shuffle,
  Search,
  Check,
  Clock,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  Flame,
  Library,
  Keyboard,
  Award,
  Volume2,
  X,
  ListChecks,
  ArrowLeftRight,
  XCircle,
  ArrowRight,
} from 'lucide-react';
import { loadOxford3000Vocabulary, OxfordWord, checkMeaningAccuracy } from '@/data/oxford-3000';
import { playTextToSpeech } from '@/services/speech';
import { calculateNextReviewDate } from '@/lib/srsEngine';
import { readSavedVocabSize, type VocabSizeResult } from '@/data/vocab-size-test';
import { VocabLevelTestPanel } from './VocabLevelTestPanel';
import { UPWORD_STORAGE_KEYS, emitStudyVaultDirty } from '@/lib/storageKeys';
import { completeDailyMissionByAction } from '@/lib/dailyMissions';
import { progressRepository } from '@/services/storage';
import { SheetPortal } from '@/components/SheetPortal';
import type { AttemptRecord } from '@/types';
import { clsx } from 'clsx';

interface WordSrsData {
  box: number; // 1 to 5
  nextReviewDate: number;
  lastReviewedDate?: number;
}

export type VocabStudioTab = 'sprint' | 'quiz' | 'catalog' | 'level-test';

interface FlashcardsViewProps {
  initialTab?: VocabStudioTab;
  onRecordAttempt?: (attempt: Omit<AttemptRecord, 'id' | 'created_at'>) => void;
}

interface OxfordQuizQuestion {
  word: OxfordWord;
  direction: 'en-id' | 'id-en';
  promptText: string;
  subLabel: string;
  options: [string, string, string, string];
  correctOption: string;
}

const SPRINT_SIZE = 10;
const OXFORD_CEFR_LEVELS = ['all', 'A1', 'A2', 'B1', 'B2'] as const;

function shuffleList<T>(items: readonly T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function compactMeaning(meaningId: string): string {
  const parts = meaningId
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length <= 2) return parts.join(', ');
  return `${parts[0]}, ${parts[1]}`;
}

function primaryPos(pos: string): string {
  return (pos || '').split(',')[0].trim().toLowerCase();
}

function normalizeChoiceKey(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function pickSprintIds(words: OxfordWord[], deck: Record<string, WordSrsData>, cefrFilter: string): string[] {
  const pool = cefrFilter === 'all' ? words : words.filter((w) => w.cefr === cefrFilter);
  const now = Date.now();
  const due: OxfordWord[] = [];
  const unseen: OxfordWord[] = [];
  const rest: OxfordWord[] = [];

  for (const w of pool) {
    const rec = deck[w.id];
    if (!rec) unseen.push(w);
    else if (rec.nextReviewDate <= now) due.push(w);
    else rest.push(w);
  }

  return [...due, ...unseen, ...rest].slice(0, SPRINT_SIZE).map((w) => w.id);
}

function buildOxfordQuizSession(
  allWords: OxfordWord[],
  deck: Record<string, WordSrsData>,
  cefrFilter: string,
  count: number,
  direction: 'en-id' | 'id-en',
  forcedWords?: OxfordWord[],
): OxfordQuizQuestion[] {
  if (allWords.length < 4) return [];
  const pool = cefrFilter === 'all' ? allWords : allWords.filter((w) => w.cefr === cefrFilter);
  const sourcePool = pool.length >= 4 ? pool : allWords;

  let chosenTargets: OxfordWord[];
  if (forcedWords && forcedWords.length > 0) {
    chosenTargets = shuffleList(forcedWords);
  } else {
    const now = Date.now();
    const due = shuffleList(sourcePool.filter((w) => deck[w.id] && deck[w.id].nextReviewDate <= now));
    const unseen = shuffleList(sourcePool.filter((w) => !deck[w.id]));
    const mastered = shuffleList(sourcePool.filter((w) => deck[w.id] && deck[w.id].nextReviewDate > now));
    chosenTargets = [...due, ...unseen, ...mastered].slice(0, Math.min(count, sourcePool.length));
  }

  return chosenTargets.map((target) => {
    const targetPos = primaryPos(target.partOfSpeech);
    const correctOption =
      direction === 'en-id' ? compactMeaning(target.meaningId) : target.word;
    const usedKeys = new Set<string>([normalizeChoiceKey(correctOption), normalizeChoiceKey(target.word)]);

    // Prefer same CEFR & same part of speech for realistic distractors
    const tiers = [
      allWords.filter((w) => w.id !== target.id && w.cefr === target.cefr && primaryPos(w.partOfSpeech) === targetPos),
      allWords.filter((w) => w.id !== target.id && primaryPos(w.partOfSpeech) === targetPos),
      allWords.filter((w) => w.id !== target.id),
    ];

    const distractors: string[] = [];
    for (const tier of tiers) {
      if (distractors.length >= 3) break;
      const sample = shuffleList(tier);
      for (const cand of sample) {
        if (distractors.length >= 3) break;
        const label = direction === 'en-id' ? compactMeaning(cand.meaningId) : cand.word;
        const key = normalizeChoiceKey(label);
        if (!key || usedKeys.has(key)) continue;
        // Also guard against overlapping first Indonesian sense
        const targetFirst = normalizeChoiceKey(target.meaningId.split(',')[0] || '');
        const candFirst = normalizeChoiceKey(cand.meaningId.split(',')[0] || '');
        if (targetFirst && candFirst && targetFirst === candFirst) continue;
        usedKeys.add(key);
        distractors.push(label);
      }
    }

    const options = shuffleList([correctOption, ...distractors.slice(0, 3)]) as [
      string,
      string,
      string,
      string,
    ];

    return {
      word: target,
      direction,
      promptText: direction === 'en-id' ? target.word : compactMeaning(target.meaningId),
      subLabel:
        direction === 'en-id'
          ? 'Pilih arti bahasa Indonesia paling tepat'
          : 'Pilih kata Oxford 3000 bahasa Inggris yang sesuai',
      options,
      correctOption,
    };
  });
}

export function FlashcardsView({ initialTab, onRecordAttempt }: FlashcardsViewProps) {
  const [oxfordWords, setOxfordWords] = useState<OxfordWord[]>([]);
  const [sessionMode, setSessionMode] = useState<VocabStudioTab>(initialTab || 'sprint');
  const [oxfordSearch, setOxfordSearch] = useState<string>('');
  const deferredSearch = useDeferredValue(oxfordSearch);
  const [oxfordCefrFilter, setOxfordCefrFilter] = useState<string>('all');
  const [oxfordSrsFilter, setOxfordSrsFilter] = useState<'all' | 'due' | 'box4'>('all');
  const [oxfordIndex, setOxfordIndex] = useState<number>(0);
  const [userMeaningInput, setUserMeaningInput] = useState<string>('');
  const [meaningFeedback, setMeaningFeedback] = useState<{ checked: boolean; isCorrect: boolean } | null>(null);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [typingMode, setTypingMode] = useState<boolean>(false);
  const [mobileCatalogOpen, setMobileCatalogOpen] = useState<boolean>(false);
  const [savedVocabSize, setSavedVocabSize] = useState<VocabSizeResult | null>(() =>
    readSavedVocabSize(),
  );

  // Oxford 3000 Multiple Choice Quiz state
  const [quizDirection, setQuizDirection] = useState<'en-id' | 'id-en'>('en-id');
  const [quizCountPreset, setQuizCountPreset] = useState<10 | 20 | 30>(10);
  const [quizQuestions, setQuizQuestions] = useState<OxfordQuizQuestion[]>([]);
  const [quizIdx, setQuizIdx] = useState<number>(0);
  const [quizPicked, setQuizPicked] = useState<string | null>(null);
  const [quizCorrect, setQuizCorrect] = useState<number>(0);
  const [quizStreak, setQuizStreak] = useState<number>(0);
  const [quizBestStreak, setQuizBestStreak] = useState<number>(0);
  const [quizMissedWords, setQuizMissedWords] = useState<OxfordWord[]>([]);
  const [quizCompleted, setQuizCompleted] = useState<boolean>(false);
  const quizStartedAtRef = useRef<number>(Date.now());

  useEffect(() => {
    if (initialTab) {
      setSessionMode(initialTab);
    }
  }, [initialTab]);

  // Sprint state (10-card daily focus)
  const [sprintIds, setSprintIds] = useState<string[]>([]);
  const [sprintIndex, setSprintIndex] = useState<number>(0);
  const [sprintCorrect, setSprintCorrect] = useState<number>(0);
  const [sprintCompleted, setSprintCompleted] = useState<boolean>(false);
  const sprintStartedAtRef = useRef<number>(Date.now());
  const sessionReviewCountRef = useRef<number>(0);
  const missionSyncedRef = useRef<boolean>(false);

  // SRS Deck state
  const [srsDeck, setSrsDeck] = useState<Record<string, WordSrsData>>(() => {
    try {
      const saved = localStorage.getItem(UPWORD_STORAGE_KEYS.srsDeck);
      return saved ? (JSON.parse(saved) as Record<string, WordSrsData>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    let active = true;
    loadOxford3000Vocabulary().then((list) => {
      if (!active) return;
      setOxfordWords(list);
      setSprintIds((prev) => (prev.length > 0 ? prev : pickSprintIds(list, srsDeck, 'all')));
      setQuizQuestions((prev) =>
        prev.length > 0 ? prev : buildOxfordQuizSession(list, srsDeck, 'all', 10, 'en-id'),
      );
      sprintStartedAtRef.current = Date.now();
      quizStartedAtRef.current = Date.now();
    });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const wordById = useMemo(() => {
    const map = new Map<string, OxfordWord>();
    for (const w of oxfordWords) map.set(w.id, w);
    return map;
  }, [oxfordWords]);

  const cefrCounts = useMemo(() => {
    const totals: Record<string, number> = { A1: 0, A2: 0, B1: 0, B2: 0 };
    const mastered: Record<string, number> = { A1: 0, A2: 0, B1: 0, B2: 0 };
    for (const w of oxfordWords) {
      if (totals[w.cefr] !== undefined) {
        totals[w.cefr] += 1;
        if ((srsDeck[w.id]?.box || 0) >= 4) mastered[w.cefr] += 1;
      }
    }
    return { totals, mastered };
  }, [oxfordWords, srsDeck]);

  const startNewSprint = useCallback(
    (cefr: string = oxfordCefrFilter, deckSnapshot: Record<string, WordSrsData> = srsDeck) => {
      const ids = pickSprintIds(oxfordWords, deckSnapshot, cefr);
      setSprintIds(ids);
      setSprintIndex(0);
      setSprintCorrect(0);
      setSprintCompleted(false);
      setUserMeaningInput('');
      setMeaningFeedback(null);
      setIsFlipped(false);
      sprintStartedAtRef.current = Date.now();
    },
    [oxfordCefrFilter, oxfordWords, srsDeck],
  );

  const startOxfordQuiz = useCallback(
    (opts?: {
      cefr?: string;
      count?: 10 | 20 | 30;
      direction?: 'en-id' | 'id-en';
      forcedWords?: OxfordWord[];
    }) => {
      const targetCefr = opts?.cefr ?? oxfordCefrFilter;
      const targetCount = opts?.count ?? quizCountPreset;
      const targetDir = opts?.direction ?? quizDirection;
      const qs = buildOxfordQuizSession(
        oxfordWords,
        srsDeck,
        targetCefr,
        targetCount,
        targetDir,
        opts?.forcedWords,
      );
      setQuizQuestions(qs);
      setQuizIdx(0);
      setQuizPicked(null);
      setQuizCorrect(0);
      setQuizStreak(0);
      setQuizBestStreak(0);
      setQuizMissedWords([]);
      setQuizCompleted(false);
      quizStartedAtRef.current = Date.now();
    },
    [oxfordCefrFilter, oxfordWords, quizCountPreset, quizDirection, srsDeck],
  );

  const syncCompletionSignals = useCallback(() => {
    if (missionSyncedRef.current) return;
    missionSyncedRef.current = true;
    completeDailyMissionByAction('flashcards');
    void progressRepository.syncExternalRoadmapActivity({ flashcardDone: true });
  }, []);

  const persistDeck = useCallback((updatedDeck: Record<string, WordSrsData>) => {
    setSrsDeck(updatedDeck);
    try {
      localStorage.setItem(UPWORD_STORAGE_KEYS.srsDeck, JSON.stringify(updatedDeck));
    } catch {
      // ignore quota error
    }
    emitStudyVaultDirty();
  }, []);

  const handleRateSrs = useCallback(
    (wordId: string, boxLevel: number): Record<string, WordSrsData> => {
      const nextReview = calculateNextReviewDate(boxLevel);
      const updatedDeck: Record<string, WordSrsData> = {
        ...srsDeck,
        [wordId]: {
          box: boxLevel,
          nextReviewDate: nextReview,
          lastReviewedDate: Date.now(),
        },
      };
      persistDeck(updatedDeck);
      sessionReviewCountRef.current += 1;
      if (sessionReviewCountRef.current >= 5) {
        syncCompletionSignals();
      }
      return updatedDeck;
    },
    [persistDeck, srsDeck, syncCompletionSignals],
  );

  const filteredOxfordList = useMemo(() => {
    const q = deferredSearch.trim().toLowerCase();
    const now = Date.now();
    return oxfordWords.filter((item) => {
      const matchesSearch =
        !q ||
        item.word.toLowerCase().includes(q) ||
        item.meaningId.toLowerCase().includes(q);
      const matchesCefr = oxfordCefrFilter === 'all' || item.cefr === oxfordCefrFilter;

      let matchesSrs = true;
      const wordSrs = srsDeck[item.id];
      if (oxfordSrsFilter === 'due') {
        matchesSrs = !wordSrs || wordSrs.nextReviewDate <= now;
      } else if (oxfordSrsFilter === 'box4') {
        matchesSrs = Boolean(wordSrs && wordSrs.box >= 4);
      }

      return matchesSearch && matchesCefr && matchesSrs;
    });
  }, [oxfordWords, deferredSearch, oxfordCefrFilter, oxfordSrsFilter, srsDeck]);

  const safeCatalogIndex = filteredOxfordList.length > 0
    ? Math.min(oxfordIndex, filteredOxfordList.length - 1)
    : 0;

  const sprintWords = useMemo(
    () => sprintIds.map((id) => wordById.get(id)).filter((w): w is OxfordWord => Boolean(w)),
    [sprintIds, wordById],
  );

  const currentOxfordWord: OxfordWord | undefined =
    sessionMode === 'sprint'
      ? sprintWords[sprintIndex]
      : filteredOxfordList[safeCatalogIndex];

  const currentWordSrs: WordSrsData = (currentOxfordWord && srsDeck[currentOxfordWord.id]) || {
    box: 1,
    nextReviewDate: Date.now(),
  };

  const resetCardInteraction = useCallback(() => {
    setUserMeaningInput('');
    setMeaningFeedback(null);
    setIsFlipped(false);
  }, []);

  const handleNextOxfordWord = useCallback(() => {
    if (sessionMode === 'sprint') {
      if (sprintIndex + 1 < sprintWords.length) {
        setSprintIndex((prev) => prev + 1);
      }
    } else if (sessionMode === 'catalog' && filteredOxfordList.length > 0) {
      setOxfordIndex((prev) => (prev + 1 < filteredOxfordList.length ? prev + 1 : 0));
    }
    resetCardInteraction();
  }, [filteredOxfordList.length, resetCardInteraction, sessionMode, sprintIndex, sprintWords.length]);

  const handlePrevOxfordWord = useCallback(() => {
    if (sessionMode === 'sprint') {
      setSprintIndex((prev) => Math.max(0, prev - 1));
    } else if (sessionMode === 'catalog' && filteredOxfordList.length > 0) {
      setOxfordIndex((prev) => (prev - 1 >= 0 ? prev - 1 : filteredOxfordList.length - 1));
    }
    resetCardInteraction();
  }, [filteredOxfordList.length, resetCardInteraction, sessionMode]);

  const handleRateAndAdvance = useCallback(
    (wordId: string, boxLevel: number) => {
      const wasCorrect = boxLevel >= 2;
      handleRateSrs(wordId, boxLevel);

      if (sessionMode === 'sprint') {
        const nextCorrect = sprintCorrect + (wasCorrect ? 1 : 0);
        setSprintCorrect(nextCorrect);
        if (sprintIndex + 1 >= sprintWords.length) {
          setSprintCompleted(true);
          syncCompletionSignals();
          const total = Math.max(1, sprintWords.length);
          const pct = Math.round((nextCorrect / total) * 100);
          const elapsedSec = Math.max(15, Math.round((Date.now() - sprintStartedAtRef.current) / 1000));
          onRecordAttempt?.({
            attempt_type: 'sprint',
            subject_category: `Vocabulary Sprint (${oxfordCefrFilter === 'all' ? 'A1-B2' : oxfordCefrFilter})`,
            score: pct,
            total_questions: total,
            correct_answers: nextCorrect,
            time_taken_seconds: elapsedSec,
          });
        } else {
          setSprintIndex((prev) => prev + 1);
        }
        resetCardInteraction();
        return;
      }

      if (oxfordSrsFilter === 'due') {
        const remainingAfterRemoval = Math.max(0, filteredOxfordList.length - 1);
        setOxfordIndex((prev) => (remainingAfterRemoval === 0 ? 0 : Math.min(prev, remainingAfterRemoval - 1)));
      } else if (filteredOxfordList.length > 0) {
        setOxfordIndex((prev) => (prev + 1 < filteredOxfordList.length ? prev + 1 : 0));
      }
      resetCardInteraction();
    },
    [
      filteredOxfordList.length,
      handleRateSrs,
      onRecordAttempt,
      oxfordCefrFilter,
      oxfordSrsFilter,
      resetCardInteraction,
      sessionMode,
      sprintCorrect,
      sprintIndex,
      sprintWords.length,
      syncCompletionSignals,
    ],
  );

  // Handle Oxford 3000 Multiple Choice answer
  const currentQuizItem = quizQuestions[quizIdx];

  const handlePickQuizOption = (option: string) => {
    if (!currentQuizItem || quizPicked !== null) return;
    setQuizPicked(option);
    const isCorrect = option === currentQuizItem.correctOption;
    const prevBox = srsDeck[currentQuizItem.word.id]?.box || 1;
    handleRateSrs(currentQuizItem.word.id, isCorrect ? Math.min(5, prevBox + 1) : 1);

    if (isCorrect) {
      setQuizCorrect((c) => c + 1);
      setQuizStreak((s) => {
        const next = s + 1;
        setQuizBestStreak((best) => Math.max(best, next));
        return next;
      });
    } else {
      setQuizStreak(0);
      setQuizMissedWords((prev) =>
        prev.some((w) => w.id === currentQuizItem.word.id) ? prev : [...prev, currentQuizItem.word],
      );
    }
  };

  const handleNextQuizQuestion = () => {
    if (quizIdx + 1 >= quizQuestions.length) {
      setQuizCompleted(true);
      syncCompletionSignals();
      const total = Math.max(1, quizQuestions.length);
      const pct = Math.round((quizCorrect / total) * 100);
      const elapsedSec = Math.max(10, Math.round((Date.now() - quizStartedAtRef.current) / 1000));
      onRecordAttempt?.({
        attempt_type: 'sprint',
        subject_category: `Oxford 3000 Pilihan Ganda (${oxfordCefrFilter === 'all' ? 'A1-B2' : oxfordCefrFilter})`,
        score: pct,
        total_questions: total,
        correct_answers: quizCorrect,
        time_taken_seconds: elapsedSec,
      });
      return;
    }
    setQuizIdx((i) => i + 1);
    setQuizPicked(null);
  };

  // Touch swipe state for iOS gesture navigation (Flashcards only)
  const [touchStartX, setTouchStartX] = useState(0);
  const [touchStartY, setTouchStartY] = useState(0);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
    setTouchStartY(e.touches[0].clientY);
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (sessionMode === 'level-test' || sessionMode === 'quiz') return;
      const deltaX = e.changedTouches[0].clientX - touchStartX;
      const deltaY = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
        if (deltaX < 0) handleNextOxfordWord();
        else handlePrevOxfordWord();
      }
    },
    [sessionMode, touchStartX, touchStartY, handleNextOxfordWord, handlePrevOxfordWord],
  );

  // Keyboard navigation
  useEffect(() => {
    if (sessionMode === 'level-test' || sessionMode === 'quiz') return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight') handleNextOxfordWord();
      else if (e.key === 'ArrowLeft') handlePrevOxfordWord();
      else if (e.key === ' ') {
        e.preventDefault();
        setIsFlipped((f) => !f);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [sessionMode, handleNextOxfordWord, handlePrevOxfordWord]);

  const handleCheckOxfordMeaning = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentOxfordWord) return;
    const result = checkMeaningAccuracy(userMeaningInput, currentOxfordWord);
    const isAccurate = result.isCorrect;
    setMeaningFeedback({ checked: true, isCorrect: isAccurate });
    setIsFlipped(true);

    if (isAccurate) {
      handleRateSrs(currentOxfordWord.id, Math.min(5, (currentWordSrs.box || 1) + 1));
    } else {
      handleRateSrs(currentOxfordWord.id, 1);
    }
  };

  const handleRandomOxfordWord = () => {
    if (filteredOxfordList.length === 0) return;
    const rand = Math.floor(Math.random() * filteredOxfordList.length);
    setOxfordIndex(rand);
    resetCardInteraction();
  };

  if (oxfordWords.length === 0 && sessionMode !== 'level-test') {
    return (
      <div className="c-mauve glass-stage-card p-6 text-center space-y-2">
        <div className="text-[11px] uppercase tracking-wider font-bold text-white/75">Oxford 3000</div>
        <div className="text-sm text-white/90">Memuat 2.924 kosakata Oxford dan jadwal SRS...</div>
      </div>
    );
  }

  const masteredCount = Object.values(srsDeck).filter((w) => w.box >= 4).length;

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3 max-w-6xl w-full mx-auto">
      {/* Compact Top Control Bar */}
      <div className="apple-card rounded-2xl p-3 space-y-2.5 shrink-0">
        {/* 4-Way Inline Mode Switcher: Sprint | Kuis 3000 | Katalog | Tes Level */}
        <div
          className="grid grid-cols-4 gap-1 p-1 rounded-2xl apple-sub-box border border-[var(--line)]"
          role="tablist"
          aria-label="Mode Vocabulary"
        >
          <button
            type="button"
            role="tab"
            aria-selected={sessionMode === 'sprint'}
            onClick={() => {
              setSessionMode('sprint');
              if (sprintIds.length === 0 && oxfordWords.length > 0) startNewSprint();
            }}
            className={clsx(
              'px-1.5 py-1.5 min-h-[36px] rounded-xl text-[11px] font-bold transition-all inline-flex items-center justify-center gap-1',
              sessionMode === 'sprint'
                ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                : 'text-[var(--text-secondary)]',
            )}
          >
            <Flame className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Sprint</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={sessionMode === 'quiz'}
            onClick={() => {
              setSessionMode('quiz');
              if (quizQuestions.length === 0 && oxfordWords.length > 0) startOxfordQuiz();
            }}
            className={clsx(
              'px-1.5 py-1.5 min-h-[36px] rounded-xl text-[11px] font-bold transition-all inline-flex items-center justify-center gap-1',
              sessionMode === 'quiz'
                ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                : 'text-[var(--text-secondary)]',
            )}
          >
            <ListChecks className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Kuis 3K</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={sessionMode === 'catalog'}
            onClick={() => setSessionMode('catalog')}
            className={clsx(
              'px-1.5 py-1.5 min-h-[36px] rounded-xl text-[11px] font-bold transition-all inline-flex items-center justify-center gap-1',
              sessionMode === 'catalog'
                ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                : 'text-[var(--text-secondary)]',
            )}
          >
            <Library className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Katalog</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={sessionMode === 'level-test'}
            onClick={() => setSessionMode('level-test')}
            className={clsx(
              'px-1.5 py-1.5 min-h-[36px] rounded-xl text-[11px] font-bold transition-all inline-flex items-center justify-center gap-1',
              sessionMode === 'level-test'
                ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                : 'text-[var(--text-secondary)]',
            )}
          >
            <Award className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Tes Level</span>
          </button>
        </div>

        {/* Sub-row: CEFR Filters & Mode Actions */}
        {sessionMode !== 'level-test' ? (
          <div className="space-y-2">
            <div className="chips-scroll" style={{ margin: 0, padding: '2px 0' }}>
              {OXFORD_CEFR_LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    setOxfordCefrFilter(lvl);
                    if (sessionMode === 'sprint') startNewSprint(lvl);
                    else if (sessionMode === 'quiz') startOxfordQuiz({ cefr: lvl });
                    else setOxfordIndex(0);
                  }}
                  className={clsx('chip-pill', oxfordCefrFilter === lvl && 'on')}
                  style={{ minHeight: 36, minWidth: 44, padding: '0 12px', fontSize: 11.5 }}
                >
                  {lvl === 'all' ? `Semua (${oxfordWords.length})` : `${lvl} (${cefrCounts.totals[lvl] || 0})`}
                </button>
              ))}
            </div>

            {sessionMode === 'quiz' ? (
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      const nextDir = quizDirection === 'en-id' ? 'id-en' : 'en-id';
                      setQuizDirection(nextDir);
                      startOxfordQuiz({ direction: nextDir });
                    }}
                    className="px-3 min-h-[34px] rounded-full apple-sub-box border border-[var(--line)] text-[11.5px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5"
                  >
                    <ArrowLeftRight className="w-3.5 h-3.5" />
                    <span>{quizDirection === 'en-id' ? 'Inggris → Indo' : 'Indo → Inggris'}</span>
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  {([10, 20, 30] as const).map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => {
                        setQuizCountPreset(n);
                        startOxfordQuiz({ count: n });
                      }}
                      className={clsx(
                        'px-2.5 min-h-[32px] rounded-full text-[11px] font-bold border',
                        quizCountPreset === n
                          ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-transparent'
                          : 'apple-sub-box text-[var(--text-secondary)] border-[var(--line)]',
                      )}
                    >
                      {n} soal
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] text-[var(--text-tertiary)] font-semibold">
                  {sessionMode === 'sprint'
                    ? `Fokus 10 kata · Hafal ${masteredCount}/${oxfordWords.length}`
                    : `${filteredOxfordList.length} kata · Hafal ${masteredCount}/${oxfordWords.length}`}
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  {sessionMode === 'catalog' && (
                    <button
                      type="button"
                      onClick={() => setMobileCatalogOpen(true)}
                      className="lg:hidden px-3 min-h-[36px] rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-[11.5px] font-bold inline-flex items-center gap-1"
                      aria-label="Cari di katalog"
                    >
                      <Search className="w-3.5 h-3.5" />
                      <span>Cari</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setTypingMode((v) => !v)}
                    className={clsx(
                      'px-3 min-h-[36px] rounded-full text-[11.5px] font-bold inline-flex items-center gap-1.5 border',
                      typingMode
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-transparent'
                        : 'apple-sub-box text-[var(--text-primary)] border-[var(--line)]',
                    )}
                  >
                    <Keyboard className="w-3.5 h-3.5" />
                    <span>{typingMode ? 'Uji Ketik Aktif' : 'Uji Ketik'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)] px-1">
            <span>Tes Level Kosakata (Bank 60 butir · NGSL &amp; AWL)</span>
            {savedVocabSize && (
              <strong className="text-[var(--text-primary)]">
                CEFR {savedVocabSize.estimatedCefrLexis}
              </strong>
            )}
          </div>
        )}
      </div>

      {/* Mode 4: Inline Tes Level Kosakata (Liquid Glass Card) */}
      {sessionMode === 'level-test' ? (
        <VocabLevelTestPanel
          onCompleted={(res) => setSavedVocabSize(res)}
          onOpenOxfordQuiz={() => {
            setSessionMode('quiz');
            startOxfordQuiz();
          }}
          onFinish={() => setSessionMode('sprint')}
          finishLabel="Kembali ke Sprint"
        />
      ) : sessionMode === 'quiz' ? (
        /* Mode 2: Oxford 3000 Multiple Choice Quiz (Liquid Glass Card) */
        quizCompleted ? (
          <div className="c-mauve glass-stage-card flex-1 min-h-0 flex flex-col justify-between gap-4 p-5 sm:p-6">
            <div className="space-y-4 overflow-y-auto no-scrollbar">
              <header className="pb-3 border-b border-white/15 space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-white/75 inline-flex items-center gap-1.5">
                  <ListChecks className="w-3.5 h-3.5" />
                  <span>Hasil Kuis Pilihan Ganda Oxford 3000</span>
                </div>
                <div className="text-3xl font-bold amount text-white">
                  {Math.round((quizCorrect / Math.max(1, quizQuestions.length)) * 100)}% Akurasi
                </div>
                <p className="text-xs sm:text-sm font-semibold text-white/85 m-0">
                  {quizCorrect} dari {quizQuestions.length} tepat · Streak terbaik {quizBestStreak}x · SRS otomatis diperbarui
                </p>
              </header>

              {quizMissedWords.length > 0 ? (
                <div className="glass-subpanel p-3.5 space-y-2">
                  <div className="text-[10.5px] font-bold uppercase tracking-wider text-white/70">
                    Perlu Diulang ({quizMissedWords.length} Kata)
                  </div>
                  <div className="space-y-2 max-h-52 overflow-y-auto no-scrollbar">
                    {quizMissedWords.map((w) => (
                      <div
                        key={w.id}
                        className="flex items-start justify-between gap-2 pb-2 border-b border-white/10 last:border-0 last:pb-0 text-xs"
                      >
                        <div className="min-w-0">
                          <span className="font-bold text-white">{w.word}</span>
                          <span className="text-[10.5px] text-white/65 ml-1.5">
                            {w.cefr} · {w.ipa}
                          </span>
                          <div className="text-[11.5px] text-emerald-200 font-semibold mt-0.5">
                            {w.meaningId}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => playTextToSpeech(w.word, { lang: 'en-US', rate: 0.9 })}
                          className="glass-pill-btn shrink-0"
                          style={{ minHeight: 30, padding: '0 9px' }}
                          aria-label={`Dengar ${w.word}`}
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="glass-subpanel p-4 text-center space-y-1">
                  <CheckCircle2 className="w-7 h-7 text-emerald-200 mx-auto" />
                  <div className="text-sm font-bold text-white">Sempurna tanpa kesalahan!</div>
                  <p className="text-xs text-white/80 m-0">
                    Semua kata di sesi ini naik level jadwal Spaced Repetition.
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-2 pt-3 border-t border-white/15 shrink-0">
              {quizMissedWords.length > 0 && (
                <button
                  type="button"
                  onClick={() => startOxfordQuiz({ forcedWords: quizMissedWords })}
                  className="glass-pill-btn min-h-[42px] w-full"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Ulang {quizMissedWords.length} Kata yang Salah</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => startOxfordQuiz()}
                className="glass-cta-btn w-full"
              >
                <span>Lanjut {quizCountPreset} Kata Oxford Baru</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : currentQuizItem ? (
          <div className="c-mauve glass-stage-card flex-1 min-h-0 flex flex-col justify-between gap-3.5 p-4 sm:p-6">
            {/* Progress & Streak */}
            <div className="space-y-2 shrink-0">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="chip" style={{ padding: '4px 10px', fontSize: 11 }}>
                    Oxford {currentQuizItem.word.cefr}
                  </span>
                  <span className="text-xs font-semibold text-white/80">
                    Soal {quizIdx + 1}/{quizQuestions.length}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  {quizStreak >= 2 && (
                    <span className="chip" style={{ padding: '3px 9px', fontSize: 11 }}>
                      <Flame className="w-3 h-3" /> {quizStreak}x
                    </span>
                  )}
                  <span className="amount">{quizCorrect} benar</span>
                </div>
              </div>
              <div className="h-1.5 rounded-full bg-white/20 overflow-hidden">
                <div
                  className="h-full rounded-full bg-white transition-all duration-300"
                  style={{ width: `${Math.round(((quizIdx + 1) / quizQuestions.length) * 100)}%` }}
                />
              </div>
            </div>

            {/* Prompt & Options */}
            <div className="flex-1 min-h-0 flex flex-col justify-center gap-3">
              <div className="glass-subpanel p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-white/70">
                    {currentQuizItem.subLabel}
                  </span>
                  {currentQuizItem.direction === 'en-id' && (
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          playTextToSpeech(currentQuizItem.word.word, { lang: 'en-US', rate: 0.9 })
                        }
                        className="glass-pill-btn"
                        style={{ minHeight: 30, padding: '0 9px', fontSize: 11 }}
                        aria-label={`Dengar US ${currentQuizItem.word.word}`}
                      >
                        <Volume2 className="w-3 h-3" />
                        <span>US</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          playTextToSpeech(currentQuizItem.word.word, { lang: 'en-GB', rate: 0.9 })
                        }
                        className="glass-pill-btn"
                        style={{ minHeight: 30, padding: '0 9px', fontSize: 11 }}
                        aria-label={`Dengar UK ${currentQuizItem.word.word}`}
                      >
                        <Volume2 className="w-3 h-3" />
                        <span>UK</span>
                      </button>
                    </div>
                  )}
                </div>

                <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight break-words">
                  {currentQuizItem.promptText}
                </div>

                <div className="text-xs text-white/80 flex items-center gap-2 font-medium flex-wrap">
                  <span>{currentQuizItem.word.partOfSpeech}</span>
                  {currentQuizItem.direction === 'en-id' &&
                    currentQuizItem.word.ipa &&
                    currentQuizItem.word.ipa.toLowerCase() !==
                      `/${currentQuizItem.word.word.trim().toLowerCase()}/` && (
                      <>
                        <span>·</span>
                        <span className="font-mono font-bold text-white">
                          {currentQuizItem.word.ipa}
                        </span>
                      </>
                    )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {currentQuizItem.options.map((opt, optIdx) => {
                  const isPicked = quizPicked === opt;
                  const isCorrectOpt = opt === currentQuizItem.correctOption;
                  let stateClass = '';
                  if (quizPicked !== null) {
                    if (isCorrectOpt) stateClass = 'is-correct';
                    else if (isPicked) stateClass = 'is-wrong';
                    else stateClass = 'is-dim';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={quizPicked !== null}
                      onClick={() => handlePickQuizOption(opt)}
                      className={`glass-opt-btn ${stateClass}`}
                    >
                      <span className="glass-opt-key">{String.fromCharCode(65 + optIdx)}</span>
                      <span className="text-xs sm:text-sm font-semibold text-white flex-1 leading-snug">
                        {opt}
                      </span>
                      {quizPicked !== null && isCorrectOpt && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-200 shrink-0" />
                      )}
                      {quizPicked !== null && isPicked && !isCorrectOpt && (
                        <XCircle className="w-4 h-4 text-rose-200 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {quizPicked !== null && (
                <div className="glass-subpanel p-3.5 space-y-2 text-left">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs font-bold text-white flex items-center gap-1.5">
                      {quizPicked === currentQuizItem.correctOption ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
                          <span className="text-emerald-200">Tepat! Jadwal SRS naik level.</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4 text-rose-300 shrink-0" />
                          <span className="text-rose-200">Perlu diulang · masuk antrean SRS.</span>
                        </>
                      )}
                    </div>
                    {currentQuizItem.direction === 'id-en' && (
                      <button
                        type="button"
                        onClick={() =>
                          playTextToSpeech(currentQuizItem.word.word, { lang: 'en-US', rate: 0.9 })
                        }
                        className="glass-pill-btn shrink-0"
                        style={{ minHeight: 28, padding: '0 9px', fontSize: 11 }}
                      >
                        <Volume2 className="w-3 h-3" />
                        <span>Dengar</span>
                      </button>
                    )}
                  </div>
                  <div className="text-xs text-white/90 leading-relaxed">
                    <strong className="text-white">{currentQuizItem.word.word}</strong>{' '}
                    {currentQuizItem.word.ipa && (
                      <span className="font-mono text-white/75">{currentQuizItem.word.ipa}</span>
                    )}{' '}
                    ({currentQuizItem.word.partOfSpeech}): {currentQuizItem.word.meaningId}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Action */}
            <div className="pt-2.5 border-t border-white/15 flex items-center justify-between gap-2 shrink-0">
              {quizPicked !== null ? (
                <button
                  type="button"
                  onClick={handleNextQuizQuestion}
                  className="glass-cta-btn w-full"
                >
                  <span>
                    {quizIdx + 1 >= quizQuestions.length ? 'Lihat Hasil Kuis' : 'Soal Berikutnya'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <>
                  <span className="text-[11px] text-white/70">
                    Prioritas kata baru &amp; jatuh tempo Oxford 3000.
                  </span>
                  <button
                    type="button"
                    onClick={() => startOxfordQuiz()}
                    className="glass-pill-btn shrink-0"
                    style={{ minHeight: 34, padding: '0 12px', fontSize: 11.5 }}
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    <span>Acak</span>
                  </button>
                </>
              )}
            </div>
          </div>
        ) : null
      ) : (
        /* Modes 1 & 3: Main Fit-on-Screen Liquid Glass Flashcard Area */
        <div
          className={clsx(
            'flex-1 min-h-0 grid grid-cols-1 gap-4 items-stretch',
            sessionMode === 'catalog' && 'lg:grid-cols-12',
          )}
        >
          {/* Left Column: Desktop/iPad Catalog Drawer */}
          {sessionMode === 'catalog' && (
            <div className="hidden lg:block lg:col-span-4 space-y-3">
              <div className="p-4 rounded-3xl apple-card space-y-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-[var(--text-tertiary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={oxfordSearch}
                    onChange={(e) => {
                      setOxfordSearch(e.target.value);
                      setOxfordIndex(0);
                    }}
                    placeholder="Cari kata atau arti..."
                    className="w-full pl-10 pr-3 py-2 text-sm rounded-xl border border-[var(--line)] bg-white/80 dark:bg-white/[0.08] dark:border-white/15 text-[var(--text-primary)] dark:text-white dark:placeholder:text-zinc-400 outline-none"
                  />
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setOxfordSrsFilter('all');
                      setOxfordIndex(0);
                    }}
                    className={clsx(
                      'px-2.5 py-1 min-h-[32px] rounded-xl text-xs font-semibold cursor-pointer',
                      oxfordSrsFilter === 'all'
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                        : 'apple-sub-box text-[var(--text-secondary)] border border-[var(--line)]',
                    )}
                  >
                    Semua ({oxfordWords.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOxfordSrsFilter('due');
                      setOxfordIndex(0);
                    }}
                    className={clsx(
                      'px-2.5 py-1 min-h-[32px] rounded-xl text-xs font-semibold flex items-center gap-1 cursor-pointer',
                      oxfordSrsFilter === 'due'
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                        : 'apple-sub-box text-[var(--text-primary)] border border-[var(--line)]',
                    )}
                  >
                    <Clock className="w-3 h-3" />
                    <span>Siap Review</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOxfordSrsFilter('box4');
                      setOxfordIndex(0);
                    }}
                    className={clsx(
                      'px-2.5 py-1 min-h-[32px] rounded-xl text-xs font-semibold flex items-center gap-1 cursor-pointer',
                      oxfordSrsFilter === 'box4'
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                        : 'apple-sub-box text-[var(--text-primary)] border border-[var(--line)]',
                    )}
                  >
                    <Check className="w-3 h-3" />
                    <span>Hafal ({masteredCount})</span>
                  </button>
                </div>

                <div className="max-h-[400px] overflow-y-auto space-y-1.5 pr-1">
                  {filteredOxfordList.slice(0, 120).map((item) => {
                    const isSelected = item.id === currentOxfordWord?.id;
                    const wordSrs = srsDeck[item.id] || { box: 1 };

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          const actualIdx = filteredOxfordList.findIndex((w) => w.id === item.id);
                          setOxfordIndex(actualIdx >= 0 ? actualIdx : 0);
                          resetCardInteraction();
                        }}
                        className={clsx(
                          'w-full text-left p-2.5 min-h-[40px] rounded-2xl text-xs transition-all flex items-center justify-between gap-2 cursor-pointer',
                          isSelected
                            ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-semibold'
                            : 'apple-sub-box border border-[var(--line)] text-[var(--text-primary)]',
                        )}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-semibold text-sm truncate">{item.word}</span>
                          <span
                            className={clsx(
                              'text-[10.5px] px-1.5 py-0.5 rounded-sm shrink-0',
                              isSelected
                                ? 'bg-black/15 dark:bg-white/20 text-[var(--accent-ink)]'
                                : 'bg-[var(--ctrl)] text-[var(--text-secondary)]',
                            )}
                          >
                            {item.cefr}
                          </span>
                        </div>
                        <span className="text-[10.5px] opacity-80 shrink-0">Box {wordSrs.box}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Main Flashcard Stage (Liquid Glass .c-mauve matching Web!) */}
          <div
            className={clsx(
              'order-1 flex flex-col min-h-0',
              sessionMode === 'catalog'
                ? 'lg:order-2 col-span-1 lg:col-span-8'
                : 'max-w-3xl mx-auto w-full',
            )}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {sessionMode === 'sprint' && sprintCompleted ? (
              <div className="c-mauve glass-stage-card flex-1 p-6 flex flex-col items-center justify-center text-center gap-4">
                <div className="glass-subpanel w-14 h-14 rounded-2xl flex items-center justify-center text-emerald-200">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs uppercase tracking-wider font-bold text-emerald-200">
                    Sprint Harian Selesai
                  </span>
                  <h2 className="text-2xl font-bold text-white">
                    {sprintCorrect} dari {sprintWords.length} Kosakata Dikuasai
                  </h2>
                  <p className="text-xs text-white/80 max-w-sm mx-auto">
                    Jadwal pengulangan Spaced Repetition telah diperbarui otomatis.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => startNewSprint()}
                    className="glass-cta-btn px-4 min-h-[42px]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Sprint 10 Baru</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSessionMode('quiz');
                      startOxfordQuiz();
                    }}
                    className="glass-pill-btn min-h-[42px] px-4"
                  >
                    <ListChecks className="w-3.5 h-3.5" />
                    <span>Kuis Pilihan Ganda 3000</span>
                  </button>
                </div>
              </div>
            ) : currentOxfordWord ? (
              <div className="c-mauve glass-stage-card flex-1 p-4 sm:p-6 flex flex-col justify-between gap-4 text-center">
                {/* Top Meta & Progress */}
                <div className="space-y-2 pb-2.5 border-b border-white/15 shrink-0">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="chip" style={{ padding: '4px 10px', fontSize: 11 }}>
                        CEFR {currentOxfordWord.cefr}
                      </span>
                      <span className="chip" style={{ padding: '4px 10px', fontSize: 11 }}>
                        Box {currentWordSrs.box}/5
                      </span>
                    </div>
                    <span className="text-[11.5px] font-semibold text-white/80 amount">
                      {sessionMode === 'sprint'
                        ? `Sprint ${sprintIndex + 1}/${sprintWords.length}`
                        : `${safeCatalogIndex + 1}/${filteredOxfordList.length}`}
                    </span>
                  </div>

                  {sessionMode === 'sprint' && sprintWords.length > 0 && (
                    <div
                      className="w-full h-1.5 rounded-full bg-white/20 overflow-hidden"
                      role="progressbar"
                      aria-valuenow={sprintIndex + 1}
                      aria-valuemin={1}
                      aria-valuemax={sprintWords.length}
                      aria-label="Progres sprint kosakata harian"
                    >
                      <div
                        className="h-full rounded-full bg-white transition-all duration-300"
                        style={{
                          width: `${Math.round(((sprintIndex + 1) / sprintWords.length) * 100)}%`,
                        }}
                      />
                    </div>
                  )}

                  {sessionMode === 'catalog' && (
                    <div className="grid grid-cols-4 gap-1.5 pt-1">
                      {(['A1', 'A2', 'B1', 'B2'] as const).map((lvl) => (
                        <div key={lvl} className="glass-subpanel py-1.5 px-2 text-center rounded-xl">
                          <div className="text-[9.5px] font-bold text-white/65">{lvl}</div>
                          <div className="text-[11px] font-bold text-white amount">
                            {cefrCounts.mastered[lvl]}/{cefrCounts.totals[lvl]}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Center Word, Authentic IPA & Native Audio */}
                <div className="flex-1 flex flex-col justify-center gap-3.5 py-1">
                  <div className="space-y-2">
                    <h2 className="text-3xl sm:text-5xl font-bold text-white break-words m-0 tracking-tight">
                      {currentOxfordWord.word}
                    </h2>
                    <div className="text-xs text-white/80 flex items-center justify-center gap-2 font-medium">
                      <span>{currentOxfordWord.partOfSpeech}</span>
                      {currentOxfordWord.ipa &&
                        currentOxfordWord.ipa.toLowerCase() !==
                          `/${currentOxfordWord.word.trim().toLowerCase()}/` && (
                          <>
                            <span>·</span>
                            <span className="text-white font-bold font-mono">
                              {currentOxfordWord.ipa}
                            </span>
                          </>
                        )}
                    </div>
                    <div className="flex items-center justify-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => playTextToSpeech(currentOxfordWord.word, { lang: 'en-US', rate: 0.9 })}
                        className="glass-pill-btn"
                        aria-label={`Dengar pelafalan US ${currentOxfordWord.word}`}
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>US</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => playTextToSpeech(currentOxfordWord.word, { lang: 'en-GB', rate: 0.9 })}
                        className="glass-pill-btn"
                        aria-label={`Dengar pelafalan UK ${currentOxfordWord.word}`}
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>UK</span>
                      </button>
                    </div>
                  </div>

                  {currentOxfordWord.exampleSentence &&
                    !/Understanding the usage of ['"].+['"] is essential for CEFR/i.test(
                      currentOxfordWord.exampleSentence,
                    ) && (
                      <div className="glass-subpanel p-3.5 text-xs sm:text-sm text-white/90 italic text-left">
                        <span>&ldquo;{currentOxfordWord.exampleSentence}&rdquo;</span>
                      </div>
                    )}

                  {/* Flip Action or Frosted Translucent Typing Input */}
                  {!typingMode ? (
                    !isFlipped ? (
                      <button
                        type="button"
                        onClick={() => setIsFlipped(true)}
                        className="glass-cta-btn w-full"
                      >
                        Ketuk untuk Balik Kartu &amp; Lihat Arti
                      </button>
                    ) : null
                  ) : (
                    <form onSubmit={handleCheckOxfordMeaning} className="space-y-2 text-left">
                      <label
                        htmlFor="oxford-meaning-input"
                        className="text-[11px] uppercase tracking-wider text-white/75 font-bold block"
                      >
                        Ketik arti dalam bahasa Indonesia
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          id="oxford-meaning-input"
                          type="text"
                          value={userMeaningInput}
                          onChange={(e) => {
                            setUserMeaningInput(e.target.value);
                            setMeaningFeedback(null);
                          }}
                          placeholder="contoh: meninggalkan, kemampuan..."
                          className="glass-input flex-1 dark:bg-white/[0.08]"
                        />
                        <div className="flex gap-2">
                          <button
                            type="submit"
                            className="glass-cta-btn flex-1 sm:flex-none px-4 min-h-[42px] text-xs shrink-0"
                          >
                            Periksa
                          </button>
                          <button
                            type="button"
                            onClick={() => setIsFlipped(!isFlipped)}
                            className="glass-pill-btn flex-1 sm:flex-none px-3.5 min-h-[42px] text-xs"
                          >
                            {isFlipped ? 'Tutup' : 'Kunci'}
                          </button>
                        </div>
                      </div>
                    </form>
                  )}

                  {/* Flipped Meaning & Leitner Rating */}
                  {(meaningFeedback || isFlipped) && (
                    <div className="glass-subpanel p-4 text-left space-y-2.5">
                      {meaningFeedback && (
                        <div className="flex items-center gap-2 text-xs font-semibold">
                          {meaningFeedback.isCorrect ? (
                            <>
                              <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
                              <span className="text-emerald-200">
                                Tepat! Kata ini naik ke jadwal ulang berikutnya.
                              </span>
                            </>
                          ) : (
                            <>
                              <HelpCircle className="w-4 h-4 text-amber-200 shrink-0" />
                              <span className="text-amber-100">
                                Kurang tepat. Lihat arti baku di bawah:
                              </span>
                            </>
                          )}
                        </div>
                      )}

                      <div className="space-y-1 text-xs">
                        <div>
                          <span className="text-white/70 font-semibold">Arti: </span>
                          <span className="text-white font-bold text-sm">
                            {currentOxfordWord.meaningId}
                          </span>
                        </div>
                        {currentOxfordWord.meaningEn &&
                          !/The standard lexical meaning of/i.test(currentOxfordWord.meaningEn) && (
                            <div className="text-white/80 italic">{currentOxfordWord.meaningEn}</div>
                          )}
                      </div>

                      {currentOxfordWord.collocations && currentOxfordWord.collocations.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/15">
                          {currentOxfordWord.collocations.slice(0, 4).map((col, cIdx) => (
                            <span
                              key={cIdx}
                              className="chip"
                              style={{ padding: '3px 9px', fontSize: 10.5 }}
                            >
                              {col}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="pt-2.5 border-t border-white/15 grid grid-cols-3 gap-2">
                        <button
                          type="button"
                          onClick={() => handleRateAndAdvance(currentOxfordWord.id, 1)}
                          className="py-2.5 px-2 min-h-[40px] rounded-xl text-[11.5px] border font-bold cursor-pointer"
                          style={{
                            background: 'rgba(224, 82, 82, 0.28)',
                            borderColor: 'rgba(252, 165, 165, 0.5)',
                            color: '#fecaca',
                          }}
                        >
                          Lupa
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRateAndAdvance(currentOxfordWord.id, 2)}
                          className="py-2.5 px-2 min-h-[40px] rounded-xl text-[11.5px] border font-bold cursor-pointer"
                          style={{
                            background: 'rgba(255, 255, 255, 0.12)',
                            borderColor: 'rgba(255, 255, 255, 0.24)',
                            color: '#ffffff',
                          }}
                        >
                          Ragu
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRateAndAdvance(currentOxfordWord.id, 4)}
                          className="py-2.5 px-2 min-h-[40px] rounded-xl text-[11.5px] border font-bold cursor-pointer"
                          style={{
                            background: 'rgba(39, 167, 112, 0.32)',
                            borderColor: 'rgba(110, 231, 183, 0.6)',
                            color: '#d1fae5',
                          }}
                        >
                          Mantap
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom Card Controls */}
                <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-white/15 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrevOxfordWord}
                    disabled={sessionMode === 'sprint' && sprintIndex === 0}
                    className="glass-pill-btn min-h-[40px] px-3.5"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Sebelumnya</span>
                  </button>

                  <button
                    type="button"
                    onClick={
                      sessionMode === 'catalog' ? handleRandomOxfordWord : () => startNewSprint()
                    }
                    className="glass-pill-btn min-h-[40px] min-w-[40px] p-0"
                    aria-label={sessionMode === 'catalog' ? 'Acak kata' : 'Susun ulang sprint 10 kata'}
                  >
                    <Shuffle className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNextOxfordWord}
                    disabled={sessionMode === 'sprint' && sprintIndex >= sprintWords.length - 1}
                    className="glass-cta-btn min-h-[40px] px-4 rounded-full text-xs"
                  >
                    <span>Lewati</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="c-mauve glass-stage-card p-8 text-center space-y-3">
                <p className="text-sm font-semibold text-white">
                  Tidak ada kata yang sesuai dengan filter ini.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setOxfordSearch('');
                    setOxfordCefrFilter('all');
                    setOxfordSrsFilter('all');
                    setOxfordIndex(0);
                  }}
                  className="glass-cta-btn px-4 min-h-[40px] text-xs"
                >
                  Reset Filter
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Searchable Catalog Bottom Sheet */}
      {mobileCatalogOpen && (
        <SheetPortal>
          <div
            className="shade"
            onClick={() => setMobileCatalogOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Pilih kata katalog Vocabulary"
          >
            <div className="sheet" onClick={(e) => e.stopPropagation()}>
              <div className="sheet-handle" aria-hidden="true" />
              <div className="between" style={{ alignItems: 'center', marginBottom: 12 }}>
                <h3 className="text-lg font-bold m-0">
                  Katalog Oxford 3000 ({filteredOxfordList.length})
                </h3>
                <button
                  type="button"
                  className="sf round"
                  onClick={() => setMobileCatalogOpen(false)}
                  aria-label="Tutup katalog"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-[var(--text-tertiary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={oxfordSearch}
                    onChange={(e) => {
                      setOxfordSearch(e.target.value);
                      setOxfordIndex(0);
                    }}
                    placeholder="Cari kata atau arti..."
                    className="w-full pl-10 pr-3 py-2.5 text-sm rounded-xl border border-[var(--line)] bg-white/80 dark:bg-white/[0.08] dark:border-white/15 text-[var(--text-primary)] dark:text-white dark:placeholder:text-zinc-400 outline-none"
                  />
                </div>
                <div className="max-h-[50vh] overflow-y-auto space-y-1.5 no-scrollbar">
                  {filteredOxfordList.slice(0, 120).map((item) => {
                    const isSelected = item.id === currentOxfordWord?.id;
                    const wordSrs = srsDeck[item.id] || { box: 1 };
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          const actualIdx = filteredOxfordList.findIndex((w) => w.id === item.id);
                          setOxfordIndex(actualIdx >= 0 ? actualIdx : 0);
                          resetCardInteraction();
                          setMobileCatalogOpen(false);
                        }}
                        className={clsx(
                          'w-full text-left p-3 min-h-[42px] rounded-2xl text-xs flex items-center justify-between gap-2',
                          isSelected
                            ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-bold'
                            : 'apple-sub-box text-[var(--text-primary)]',
                        )}
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-semibold truncate">
                            {item.word} <span className="opacity-70 text-xs">({item.cefr})</span>
                          </div>
                          <div className="text-[11px] opacity-75 truncate">{compactMeaning(item.meaningId)}</div>
                        </div>
                        <span className="text-[11px] opacity-80 shrink-0">Box {wordSrs.box}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </SheetPortal>
      )}
    </div>
  );
}
