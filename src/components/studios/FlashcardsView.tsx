import React, { useState, useEffect, useMemo, useCallback, useDeferredValue, useRef } from 'react';
import {
  Shuffle,
  Volume2,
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
  X,
} from 'lucide-react';
import { loadOxford3000Vocabulary, OxfordWord, checkMeaningAccuracy } from '@/data/oxford-3000';
import { playTextToSpeech, stopTextToSpeech } from '@/services/speech';
import { calculateNextReviewDate } from '@/lib/srsEngine';
import { readSavedVocabSize, type VocabSizeResult } from '@/data/vocab-size-test';
import { VocabSizeTestModal } from './VocabSizeTestModal';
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

interface FlashcardsViewProps {
  onRecordAttempt?: (attempt: Omit<AttemptRecord, 'id' | 'created_at'>) => void;
}

const SPRINT_SIZE = 10;

function pickSprintIds(words: OxfordWord[], deck: Record<string, WordSrsData>, cefrFilter: string): string[] {
  const pool = cefrFilter === 'all' ? words : words.filter((w) => w.cefr === cefrFilter);
  const now = Date.now();
  const due: OxfordWord[] = [];
  const unseen: OxfordWord[] = [];
  const rest: OxfordWord[] = [];

  for (const w of pool) {
    const rec = deck[w.id];
    if (!rec) {
      unseen.push(w);
    } else if (rec.nextReviewDate <= now) {
      due.push(w);
    } else {
      rest.push(w);
    }
  }

  const ordered = [...due, ...unseen, ...rest];
  return ordered.slice(0, SPRINT_SIZE).map((w) => w.id);
}

export function FlashcardsView({ onRecordAttempt }: FlashcardsViewProps) {
  const [oxfordWords, setOxfordWords] = useState<OxfordWord[]>([]);
  const [sessionMode, setSessionMode] = useState<'sprint' | 'catalog'>('sprint');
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
  const [vocabTestOpen, setVocabTestOpen] = useState<boolean>(false);
  const [savedVocabSize, setSavedVocabSize] = useState<VocabSizeResult | null>(() =>
    readSavedVocabSize(),
  );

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
      sprintStartedAtRef.current = Date.now();
    });
    return () => {
      active = false;
      stopTextToSpeech();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const wordById = useMemo(() => {
    const map = new Map<string, OxfordWord>();
    for (const w of oxfordWords) map.set(w.id, w);
    return map;
  }, [oxfordWords]);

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

  // Keep catalog index in bounds whenever filter shrinks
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
    } else if (filteredOxfordList.length > 0) {
      setOxfordIndex((prev) => (prev + 1 < filteredOxfordList.length ? prev + 1 : 0));
    }
    resetCardInteraction();
  }, [filteredOxfordList.length, resetCardInteraction, sessionMode, sprintIndex, sprintWords.length]);

  const handlePrevOxfordWord = useCallback(() => {
    if (sessionMode === 'sprint') {
      setSprintIndex((prev) => Math.max(0, prev - 1));
    } else if (filteredOxfordList.length > 0) {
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
            subject_category: `Oxford 3000 Sprint (${oxfordCefrFilter === 'all' ? 'A1–C1' : oxfordCefrFilter})`,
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

      // Catalog mode: when filtering by 'due', rating a card removes it from the due array,
      // so keeping the same index lands directly on the next due card without skipping!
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

  // Touch swipe state for iOS gesture navigation
  const [touchStartX, setTouchStartX] = useState(0);
  const [touchStartY, setTouchStartY] = useState(0);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
    setTouchStartY(e.touches[0].clientY);
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      const deltaX = e.changedTouches[0].clientX - touchStartX;
      const deltaY = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
        if (deltaX < 0) handleNextOxfordWord();
        else handlePrevOxfordWord();
      }
    },
    [touchStartX, touchStartY, handleNextOxfordWord, handlePrevOxfordWord],
  );

  // Keyboard navigation: ← / → navigate cards, Space flips
  useEffect(() => {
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
  }, [handleNextOxfordWord, handlePrevOxfordWord]);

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

  if (oxfordWords.length === 0) {
    return (
      <div className="sf p-6 text-center space-y-2">
        <div className="eyebrow">Oxford 3000 SRS</div>
        <div className="text-sm text-[var(--t2)]">Memuat 3.000+ kosakata Oxford dan dek Spaced Repetition...</div>
      </div>
    );
  }

  const masteredCount = Object.values(srsDeck).filter((w) => w.box >= 4).length;

  return (
    <div className="space-y-4 max-w-6xl mx-auto pb-8">
      {/* Vocab Size Estimator Strip */}
      <div className="apple-card rounded-3xl p-4 flex flex-wrap items-center justify-between gap-2.5">
        <div className="min-w-0 flex-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
            Tes Ukuran Kosakata NGSL + AWL
          </div>
          <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)] mt-0.5">
            {savedVocabSize
              ? `~${savedVocabSize.estimatedWordFamilies.toLocaleString('id-ID')} keluarga kata (CEFR ${savedVocabSize.estimatedCefrLexis})`
              : 'Cek estimasi jangkauan kosakata (25 butir · 3 mnt)'}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setVocabTestOpen(true)}
          className="px-3.5 min-h-[38px] rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold shrink-0 cursor-pointer"
        >
          {savedVocabSize ? 'Ukur Ulang' : 'Ukur Kosakata'}
        </button>
      </div>

      <VocabSizeTestModal
        open={vocabTestOpen}
        onClose={() => setVocabTestOpen(false)}
        onCompleted={(res) => setSavedVocabSize(res)}
      />

      {/* Compact Mode + Stats + Typing Mode Toggle Bar */}
      <div className="apple-card rounded-3xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1 p-1 rounded-full apple-sub-box border border-[var(--line)]">
            <button
              type="button"
              onClick={() => {
                setSessionMode('sprint');
                if (sprintIds.length === 0) startNewSprint();
              }}
              className={clsx(
                'px-3.5 py-1.5 min-h-[36px] rounded-full text-xs font-bold transition-all inline-flex items-center gap-1.5',
                sessionMode === 'sprint'
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                  : 'text-[var(--text-secondary)]',
              )}
            >
              <Flame className="w-3.5 h-3.5" />
              <span>Sprint 10</span>
            </button>
            <button
              type="button"
              onClick={() => setSessionMode('catalog')}
              className={clsx(
                'px-3.5 py-1.5 min-h-[36px] rounded-full text-xs font-bold transition-all inline-flex items-center gap-1.5',
                sessionMode === 'catalog'
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                  : 'text-[var(--text-secondary)]',
              )}
            >
              <Library className="w-3.5 h-3.5" />
              <span>Katalog ({oxfordWords.length})</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full apple-sub-box text-[var(--text-secondary)]">
              Box 4+: <strong className="text-[var(--text-primary)]">{masteredCount}</strong>
            </span>
            <button
              type="button"
              onClick={() => setTypingMode((v) => !v)}
              className={clsx(
                'px-3 min-h-[36px] rounded-full text-[11px] font-bold inline-flex items-center gap-1.5 border',
                typingMode
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-transparent'
                  : 'apple-sub-box text-[var(--text-primary)] border-[var(--line)]',
              )}
            >
              <Keyboard className="w-3.5 h-3.5" />
              <span>{typingMode ? 'Uji Ketik' : 'Balik Cepat'}</span>
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="chips-scroll flex-1">
            {(['all', 'A1', 'A2', 'B1', 'B2', 'C1'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => {
                  setOxfordCefrFilter(lvl);
                  if (sessionMode === 'sprint') startNewSprint(lvl);
                  else setOxfordIndex(0);
                }}
                className={clsx('chip-pill', oxfordCefrFilter === lvl && 'on')}
                style={{ minHeight: 36, padding: '0 12px', fontSize: 12 }}
              >
                {lvl === 'all' ? 'Semua' : lvl}
              </button>
            ))}
          </div>
          {sessionMode === 'catalog' && (
            <button
              type="button"
              onClick={() => setMobileCatalogOpen(true)}
              className="lg:hidden px-3 min-h-[36px] rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-[11.5px] font-bold inline-flex items-center gap-1.5 shrink-0"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Pilih Kata</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className={clsx('grid grid-cols-1 gap-5 items-start', sessionMode === 'catalog' && 'lg:grid-cols-12')}>
        {/* Left Column: Desktop Catalog Drawer (hidden on mobile; mobile uses SheetPortal) */}
        {sessionMode === 'catalog' && (
          <div className="hidden lg:block lg:col-span-4 space-y-4">
            <div className="p-5 rounded-3xl apple-card space-y-4">
              {/* Search */}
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
                  className="w-full pl-10 pr-3 py-2.5 text-base sm:text-sm apple-sub-box rounded-xl outline-none focus:border-[var(--accent)] text-[var(--text-primary)]"
                />
              </div>

              {/* CEFR Pills */}
              <div className="flex flex-wrap gap-1.5">
                {['all', 'A1', 'A2', 'B1', 'B2', 'C1'].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => {
                      setOxfordCefrFilter(lvl);
                      setOxfordIndex(0);
                    }}
                    className={clsx(
                      'px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-mono transition-all cursor-pointer',
                      oxfordCefrFilter === lvl
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-semibold shadow-xs'
                        : 'apple-sub-box text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-transparent',
                    )}
                  >
                    {lvl === 'all' ? 'Semua' : lvl}
                  </button>
                ))}
              </div>

              {/* SRS Mode Filters */}
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--line)]">
                <button
                  type="button"
                  onClick={() => {
                    setOxfordSrsFilter('all');
                    setOxfordIndex(0);
                  }}
                  className={clsx(
                    'px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-mono transition-all cursor-pointer',
                    oxfordSrsFilter === 'all'
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-semibold'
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
                    'px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-mono transition-all flex items-center gap-1 cursor-pointer',
                    oxfordSrsFilter === 'due'
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-semibold shadow-xs'
                      : 'apple-sub-box text-[var(--text-primary)] border border-[var(--line)]',
                  )}
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>Review Hari Ini</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOxfordSrsFilter('box4');
                    setOxfordIndex(0);
                  }}
                  className={clsx(
                    'px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-mono transition-all flex items-center gap-1 cursor-pointer',
                    oxfordSrsFilter === 'box4'
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-semibold shadow-xs'
                      : 'apple-sub-box text-[var(--text-primary)] border border-[var(--line)]',
                  )}
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Mastered (Box 4+)</span>
                </button>
              </div>

              {/* Word List Items */}
              <div className="max-h-[460px] overflow-y-auto space-y-1.5 pr-1">
                {filteredOxfordList.slice(0, 100).map((item) => {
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
                        'w-full text-left p-3 min-h-[44px] rounded-2xl text-xs transition-all flex items-center justify-between gap-2 cursor-pointer',
                        isSelected
                          ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-semibold shadow-xs'
                          : 'apple-sub-box border border-[var(--line)] text-[var(--text-primary)]',
                      )}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-serif font-medium text-sm truncate">{item.word}</span>
                        <span
                          className={clsx(
                            'font-mono text-[11px] px-1.5 py-0.5 rounded-sm shrink-0',
                            isSelected
                              ? 'bg-black/15 dark:bg-white/20 text-[var(--accent-ink)]'
                              : 'bg-[var(--ctrl)] text-[var(--text-secondary)]',
                          )}
                        >
                          {item.cefr}
                        </span>
                      </div>

                      <span
                        className={clsx(
                          'font-mono text-[11px] px-1.5 py-0.5 rounded shrink-0',
                          isSelected
                            ? 'bg-black/15 dark:bg-white/20 text-[var(--accent-ink)]'
                            : wordSrs.box >= 4
                              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                              : 'bg-[var(--ctrl)] text-[var(--text-tertiary)]',
                        )}
                      >
                        Box {wordSrs.box}
                      </span>
                    </button>
                  );
                })}

                {filteredOxfordList.length > 100 && (
                  <div className="p-2 text-center text-[11px] font-mono text-[var(--text-tertiary)]">
                    Menampilkan 100 dari {filteredOxfordList.length} kata — gunakan pencarian untuk menyaring.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Right / Main Column: Flashcard & Interactive Test */}
        <div
          className={clsx(
            'order-1 space-y-6',
            sessionMode === 'catalog' ? 'lg:order-2 col-span-1 lg:col-span-8 lg:sticky lg:top-6' : 'max-w-3xl mx-auto w-full',
          )}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {sessionMode === 'sprint' && sprintCompleted ? (
            <div className="p-7 sm:p-10 rounded-3xl apple-card text-center space-y-5">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1.5">
                <span className="font-mono text-xs uppercase tracking-wider text-emerald-700 dark:text-emerald-300 font-bold">
                  Sprint Harian Selesai · Misi Tercatat
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[var(--text-primary)]">
                  {sprintCorrect} dari {sprintWords.length} Kosakata Dikuasai!
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-md mx-auto">
                  Jadwal Spaced Repetition telah diperbarui otomatis dan misi harian Oxford 3000 sudah dicentang.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => startNewSprint()}
                  className="px-5 py-3 min-h-[44px] rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-mono font-bold flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Mulai Sprint 10 Kata Baru</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSessionMode('catalog')}
                  className="px-5 py-3 min-h-[44px] rounded-2xl apple-sub-box text-[var(--text-primary)] text-xs font-mono font-semibold cursor-pointer"
                >
                  Jelajahi Katalog Penuh
                </button>
              </div>
            </div>
          ) : currentOxfordWord ? (
            <div className="p-5 sm:p-9 rounded-3xl apple-card space-y-6 text-center">
              {/* Top Meta & Sprint Progress */}
              <div className="space-y-2.5 pb-3 border-b border-[var(--line)]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs bg-[var(--ctrl)] text-[var(--text-primary)] px-3 py-1 rounded-md uppercase font-semibold">
                      CEFR {currentOxfordWord.cefr}
                    </span>
                    <span className="font-mono text-xs bg-[var(--ctrl)] text-[var(--text-primary)] px-2.5 py-1 rounded-md font-semibold">
                      Leitner Box {currentWordSrs.box}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[var(--text-tertiary)]">
                    {sessionMode === 'sprint'
                      ? `Sprint ${sprintIndex + 1} / ${sprintWords.length}`
                      : `Kata ${safeCatalogIndex + 1} dari ${filteredOxfordList.length}`}
                  </span>
                </div>

                {sessionMode === 'sprint' && sprintWords.length > 0 && (
                  <div
                    className="w-full h-1.5 rounded-full bg-[var(--track)] overflow-hidden"
                    role="progressbar"
                    aria-valuenow={sprintIndex + 1}
                    aria-valuemin={1}
                    aria-valuemax={sprintWords.length}
                    aria-label="Progres sprint kosakata harian"
                  >
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.round(((sprintIndex + 1) / sprintWords.length) * 100)}%`,
                        background: 'var(--acc)',
                      }}
                    />
                  </div>
                )}
              </div>

              {/* Big Target Word + Dual US/UK Audio */}
              <div className="space-y-3 py-2">
                <h2 className="text-4xl sm:text-6xl font-serif font-bold text-[var(--text-primary)] break-words">
                  {currentOxfordWord.word}
                </h2>

                <div className="font-mono text-xs text-[var(--text-tertiary)] flex items-center justify-center gap-2 font-medium">
                  <span>{currentOxfordWord.partOfSpeech}</span>
                  <span>·</span>
                  <span className="text-[var(--text-primary)] font-bold">{currentOxfordWord.ipa}</span>
                </div>

                <div className="flex items-center justify-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => playTextToSpeech(currentOxfordWord.word, { lang: 'en-US' })}
                    className="px-3.5 py-2 min-h-[40px] rounded-full apple-sub-box text-[var(--text-primary)] hover:bg-[var(--ctrl)] text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer"
                    aria-label={`Dengarkan pengucapan Amerika (US) untuk ${currentOxfordWord.word}`}
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>US (GA)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => playTextToSpeech(currentOxfordWord.word, { lang: 'en-GB' })}
                    className="px-3.5 py-2 min-h-[40px] rounded-full apple-sub-box text-[var(--text-primary)] hover:bg-[var(--ctrl)] text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer"
                    aria-label={`Dengarkan pengucapan Inggris (UK) untuk ${currentOxfordWord.word}`}
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>UK (RP)</span>
                  </button>
                </div>
              </div>

              {/* Context Sentence */}
              <div className="p-4 sm:p-5 rounded-2xl apple-sub-box text-xs sm:text-sm text-[var(--text-primary)] italic flex items-center justify-between gap-3 text-left shadow-2xs">
                <span>"{currentOxfordWord.exampleSentence}"</span>
                <button
                  type="button"
                  onClick={() => playTextToSpeech(currentOxfordWord.exampleSentence)}
                  className="p-2 min-h-[40px] min-w-[40px] rounded-xl text-[var(--text-tertiary)] hover:text-[var(--text-primary)] flex items-center justify-center shrink-0 cursor-pointer"
                  aria-label="Dengarkan kalimat contoh"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              {/* Flip-First Primary Action (Default on Mobile) or Optional Typing Test */}
              {!typingMode ? (
                !isFlipped ? (
                  <button
                    type="button"
                    onClick={() => setIsFlipped(true)}
                    className="w-full min-h-[48px] px-5 py-3 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] text-sm font-bold shadow-xs"
                  >
                    Ketuk untuk Balik Kartu &amp; Lihat Arti
                  </button>
                ) : null
              ) : (
                <form onSubmit={handleCheckOxfordMeaning} className="space-y-3 pt-1 text-left">
                  <label
                    htmlFor="oxford-meaning-input"
                    className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-primary)] font-bold block"
                  >
                    Ketik Arti / Makna Kata dalam Bahasa Indonesia:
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
                      placeholder="contoh: menghasilkan, membuktikan..."
                      className="flex-1 px-4 py-3 text-base sm:text-sm apple-sub-box rounded-2xl outline-none focus:border-[var(--accent)] text-[var(--text-primary)] shadow-2xs"
                    />
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="flex-1 sm:flex-none px-5 py-3 min-h-[44px] rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 text-xs font-mono font-bold transition-colors shadow-xs shrink-0"
                      >
                        Periksa
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsFlipped(!isFlipped)}
                        className="flex-1 sm:flex-none px-4 py-3 min-h-[44px] rounded-2xl apple-sub-box text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-xs font-mono font-semibold transition-colors"
                      >
                        {isFlipped ? 'Tutup Kunci' : 'Buka Kunci'}
                      </button>
                    </div>
                  </div>
                </form>
              )}

              {/* Feedback and SRS Intervals */}
              {(meaningFeedback || isFlipped) && (
                <div
                  className={clsx(
                    'p-5 sm:p-6 rounded-2xl border text-left space-y-4 animate-in fade-in duration-200 shadow-2xs',
                    meaningFeedback?.isCorrect
                      ? 'bg-emerald-500/10 border-emerald-500/40 text-[var(--text-primary)]'
                      : 'apple-sub-box border-[var(--line)]',
                  )}
                >
                  {meaningFeedback && (
                    <div className="flex items-center gap-2 text-xs font-semibold">
                      {meaningFeedback.isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-300 shrink-0" />
                          <span className="text-emerald-900 dark:text-emerald-300">
                            Jawaban Tepat! Kata ini dipromosikan di antrean memori.
                          </span>
                        </>
                      ) : (
                        <>
                          <HelpCircle className="w-4 h-4 text-[var(--text-primary)] shrink-0" />
                          <span className="text-[var(--text-primary)]">
                            Kurang tepat. Tinjau arti baku di bawah ini:
                          </span>
                        </>
                      )}
                    </div>
                  )}

                  <div className="space-y-1.5 text-xs pt-2 border-t border-[var(--line)]">
                    <div>
                      <strong className="text-[var(--text-primary)]">Arti Indonesia Baku:</strong>{' '}
                      <span className="text-[var(--text-primary)] font-bold">{currentOxfordWord.meaningId}</span>
                    </div>
                    <div>
                      <strong className="text-[var(--text-primary)]">Definisi Inggris:</strong>{' '}
                      <span className="text-[var(--text-secondary)] italic">{currentOxfordWord.meaningEn}</span>
                    </div>
                  </div>

                  {currentOxfordWord.collocations && currentOxfordWord.collocations.length > 0 && (
                    <div className="pt-2 border-t border-[var(--line)]">
                      <span className="font-mono text-[10px] uppercase text-[var(--text-tertiary)] block mb-1.5 font-bold">
                        Kolokasi Baku:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {currentOxfordWord.collocations.map((col, cIdx) => (
                          <span
                            key={cIdx}
                            className="text-[11px] font-mono apple-sub-box px-2.5 py-1 rounded-md border border-[var(--line)] text-[var(--text-primary)] font-medium"
                          >
                            {col}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="pt-3 border-t border-[var(--line)] space-y-2">
                    <span className="font-mono text-[10px] uppercase text-[var(--text-tertiary)] block font-bold">
                      Nilai Penguasaan &amp; Lanjut ke Kartu Berikutnya:
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => handleRateAndAdvance(currentOxfordWord.id, 1)}
                        className="p-3 min-h-[44px] rounded-xl bg-rose-500/10 hover:bg-rose-600 hover:text-white text-rose-700 dark:text-rose-300 font-mono text-[11px] transition-colors border border-rose-500/30 font-bold cursor-pointer"
                      >
                        Lupa (Besok)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRateAndAdvance(currentOxfordWord.id, 2)}
                        className="p-3 min-h-[44px] rounded-xl apple-sub-box hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] text-[var(--text-primary)] font-mono text-[11px] transition-colors border border-[var(--line)] font-semibold cursor-pointer"
                      >
                        Ragu (3 Hari)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRateAndAdvance(currentOxfordWord.id, 4)}
                        className="p-3 min-h-[44px] rounded-xl bg-[var(--ctrl)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] text-[var(--text-primary)] font-mono text-[11px] transition-colors border border-[var(--accent)]/35 font-bold cursor-pointer"
                      >
                        Mantap (Box 4)
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom Navigation */}
              <div className="flex items-center justify-between gap-2 pt-4 border-t border-[var(--line)]">
                <button
                  type="button"
                  onClick={handlePrevOxfordWord}
                  disabled={sessionMode === 'sprint' && sprintIndex === 0}
                  className="px-4 py-2.5 min-h-[44px] rounded-2xl apple-sub-box text-xs font-mono text-[var(--text-primary)] flex items-center gap-1.5 transition-colors font-semibold disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Sebelumnya</span>
                </button>

                {sessionMode === 'catalog' ? (
                  <button
                    type="button"
                    onClick={handleRandomOxfordWord}
                    className="p-2.5 min-h-[44px] min-w-[44px] rounded-2xl apple-sub-box text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors flex items-center justify-center cursor-pointer"
                    aria-label="Acak kata"
                  >
                    <Shuffle className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => startNewSprint()}
                    className="p-2.5 min-h-[44px] min-w-[44px] rounded-2xl apple-sub-box text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors flex items-center justify-center cursor-pointer"
                    aria-label="Susun ulang sprint 10 kata"
                  >
                    <Shuffle className="w-4 h-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleNextOxfordWord}
                  disabled={sessionMode === 'sprint' && sprintIndex >= sprintWords.length - 1}
                  className="px-4 py-2.5 min-h-[44px] rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 text-xs font-mono flex items-center gap-1.5 transition-colors font-bold shadow-xs disabled:opacity-40 cursor-pointer"
                >
                  <span>Lewati</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="p-10 text-center rounded-3xl apple-card space-y-3 shadow-xs">
              <p className="text-sm font-semibold text-[var(--text-primary)]">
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
                className="px-4 py-2.5 min-h-[44px] rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-mono font-bold cursor-pointer"
              >
                Reset Filter
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Searchable Catalog Bottom Sheet */}
      {mobileCatalogOpen && (
        <SheetPortal>
          <div
            className="shade"
            onClick={() => setMobileCatalogOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Pilih kata Oxford 3000"
          >
            <div className="sheet" onClick={(e) => e.stopPropagation()}>
              <div className="sheet-handle" aria-hidden="true" />
              <div className="between" style={{ alignItems: 'center', marginBottom: 12 }}>
                <h3 className="font-serif text-lg font-bold m-0">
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
                    className="w-full pl-10 pr-3 py-2.5 text-base apple-sub-box rounded-xl outline-none text-[var(--text-primary)]"
                  />
                </div>
                <div className="max-h-[50vh] overflow-y-auto space-y-1.5 no-scrollbar">
                  {filteredOxfordList.slice(0, 80).map((item) => {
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
                          'w-full text-left p-3 min-h-[44px] rounded-2xl text-xs flex items-center justify-between gap-2',
                          isSelected
                            ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-bold'
                            : 'apple-sub-box text-[var(--text-primary)]',
                        )}
                      >
                        <span className="font-serif text-sm font-semibold truncate">
                          {item.word} <span className="opacity-70 font-sans text-xs">({item.cefr})</span>
                        </span>
                        <span className="text-[11px] font-mono opacity-80 shrink-0">
                          Box {wordSrs.box}
                        </span>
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
