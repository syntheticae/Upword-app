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

export type VocabStudioTab = 'sprint' | 'catalog' | 'level-test';

interface FlashcardsViewProps {
  initialTab?: VocabStudioTab;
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

  // Sync external tab triggers (e.g. from Assessment or Progress)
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
      sprintStartedAtRef.current = Date.now();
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
            subject_category: `Vocabulary Sprint (${oxfordCefrFilter === 'all' ? 'A1-C1' : oxfordCefrFilter})`,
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

  // Touch swipe state for iOS gesture navigation
  const [touchStartX, setTouchStartX] = useState(0);
  const [touchStartY, setTouchStartY] = useState(0);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
    setTouchStartY(e.touches[0].clientY);
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (sessionMode === 'level-test') return;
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
    if (sessionMode === 'level-test') return;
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
      <div className="sf p-6 text-center space-y-2">
        <div className="eyebrow">Vocabulary</div>
        <div className="text-sm text-[var(--t2)]">Memuat 3.000+ kosakata Oxford dan jadwal SRS...</div>
      </div>
    );
  }

  const masteredCount = Object.values(srsDeck).filter((w) => w.box >= 4).length;

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3 max-w-6xl w-full mx-auto">
      {/* Compact Top Control Bar (Single Card: Mode Tabs + CEFR + Typing Toggle) */}
      <div className="apple-card rounded-2xl p-3 space-y-2.5 shrink-0">
        {/* 3-Way Inline Mode Switcher: Sprint 10 | Katalog | Tes Level Kosakata */}
        <div
          className="grid grid-cols-3 gap-1 p-1 rounded-2xl apple-sub-box border border-[var(--line)]"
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
              'px-2 py-1.5 min-h-[36px] rounded-xl text-[11.5px] font-bold transition-all inline-flex items-center justify-center gap-1',
              sessionMode === 'sprint'
                ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                : 'text-[var(--text-secondary)]',
            )}
          >
            <Flame className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Sprint 10</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={sessionMode === 'catalog'}
            onClick={() => setSessionMode('catalog')}
            className={clsx(
              'px-2 py-1.5 min-h-[36px] rounded-xl text-[11.5px] font-bold transition-all inline-flex items-center justify-center gap-1',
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
              'px-2 py-1.5 min-h-[36px] rounded-xl text-[11.5px] font-bold transition-all inline-flex items-center justify-center gap-1',
              sessionMode === 'level-test'
                ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                : 'text-[var(--text-secondary)]',
            )}
          >
            <Award className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Tes Level</span>
          </button>
        </div>

        {/* Sub-row: Unobstructed CEFR Filters + Dedicated Action Row (zero C1 clipping, >= 36px tap targets) */}
        {sessionMode !== 'level-test' ? (
          <div className="space-y-2">
            <div className="chips-scroll" style={{ margin: 0, padding: '2px 0' }}>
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
                  style={{ minHeight: 36, minWidth: 42, padding: '0 12px', fontSize: 11.5 }}
                >
                  {lvl === 'all' ? 'Semua' : lvl}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] text-[var(--text-tertiary)] font-semibold">
                {sessionMode === 'sprint'
                  ? `Fokus 10 kata · Hafal ${masteredCount}`
                  : `${filteredOxfordList.length} kata · Hafal ${masteredCount}`}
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
          </div>
        ) : (
          <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)] px-1">
            <span>Tes Level Kosakata (25 butir · NGSL &amp; AWL)</span>
            {savedVocabSize && (
              <strong className="text-[var(--text-primary)]">
                CEFR {savedVocabSize.estimatedCefrLexis}
              </strong>
            )}
          </div>
        )}
      </div>

      {/* Inline Tes Level Kosakata (Zero Nested Popup Modal) */}
      {sessionMode === 'level-test' ? (
        <VocabLevelTestPanel
          onCompleted={(res) => setSavedVocabSize(res)}
          onFinish={() => setSessionMode('sprint')}
          finishLabel="Kembali ke Sprint"
        />
      ) : (
        /* Main Fit-on-Screen Flashcard Area */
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

          {/* Main Flashcard Stage (Fit-on-Screen Flex Column) */}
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
              <div className="flex-1 p-6 rounded-3xl apple-card flex flex-col items-center justify-center text-center gap-4">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{ background: 'var(--ctrl)', color: 'var(--ok)' }}
                >
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs uppercase tracking-wider font-bold" style={{ color: 'var(--ok)' }}>
                    Sprint Harian Selesai
                  </span>
                  <h2 className="text-2xl font-bold text-[var(--text-primary)]">
                    {sprintCorrect} dari {sprintWords.length} Kosakata Dikuasai
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)] max-w-sm mx-auto">
                    Jadwal pengulangan Spaced Repetition telah diperbarui otomatis.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => startNewSprint()}
                    className="px-4 py-2.5 min-h-[42px] rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Sprint 10 Baru</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSessionMode('level-test')}
                    className="px-4 py-2.5 min-h-[42px] rounded-2xl apple-sub-box text-[var(--text-primary)] text-xs font-semibold cursor-pointer"
                  >
                    Tes Level Kosakata
                  </button>
                </div>
              </div>
            ) : currentOxfordWord ? (
              <div className="flex-1 p-4 sm:p-6 rounded-3xl apple-card flex flex-col justify-between gap-4 text-center">
                {/* Top Meta & Progress */}
                <div className="space-y-2 pb-2.5 border-b border-[var(--line)] shrink-0">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] bg-[var(--ctrl)] text-[var(--text-primary)] px-2.5 py-0.5 rounded-md uppercase font-bold">
                        CEFR {currentOxfordWord.cefr}
                      </span>
                      <span className="text-[11px] bg-[var(--ctrl)] text-[var(--text-primary)] px-2 py-0.5 rounded-md font-semibold">
                        Box {currentWordSrs.box}
                      </span>
                      <span className="text-[11px] text-[var(--text-tertiary)] font-semibold hidden sm:inline">
                        · Hafal {masteredCount}
                      </span>
                    </div>
                    <span className="text-[11.5px] font-semibold text-[var(--text-tertiary)]">
                      {sessionMode === 'sprint'
                        ? `Sprint ${sprintIndex + 1}/${sprintWords.length}`
                        : `${safeCatalogIndex + 1}/${filteredOxfordList.length}`}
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

                {/* Center Word, Authentic IPA & Native Audio */}
                <div className="flex-1 flex flex-col justify-center gap-3.5 py-1">
                  <div className="space-y-2">
                    <h2 className="text-3xl sm:text-5xl font-bold text-[var(--text-primary)] break-words m-0">
                      {currentOxfordWord.word}
                    </h2>
                    <div className="text-xs text-[var(--text-tertiary)] flex items-center justify-center gap-2 font-medium">
                      <span>{currentOxfordWord.partOfSpeech}</span>
                      {currentOxfordWord.ipa &&
                        currentOxfordWord.ipa.toLowerCase() !==
                          `/${currentOxfordWord.word.trim().toLowerCase()}/` && (
                          <>
                            <span>·</span>
                            <span className="text-[var(--text-primary)] font-bold font-mono">
                              {currentOxfordWord.ipa}
                            </span>
                          </>
                        )}
                    </div>
                    <div className="flex items-center justify-center gap-2 pt-0.5">
                      <button
                        type="button"
                        onClick={() => playTextToSpeech(currentOxfordWord.word, { lang: 'en-US', rate: 0.9 })}
                        className="chip-pill"
                        style={{ minHeight: 36, padding: '0 12px', fontSize: 11.5 }}
                        aria-label={`Dengar pelafalan US ${currentOxfordWord.word}`}
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>US</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => playTextToSpeech(currentOxfordWord.word, { lang: 'en-GB', rate: 0.9 })}
                        className="chip-pill"
                        style={{ minHeight: 36, padding: '0 12px', fontSize: 11.5 }}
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
                      <div className="p-3.5 rounded-2xl apple-sub-box text-xs sm:text-sm text-[var(--text-primary)] italic text-left">
                        <span>&ldquo;{currentOxfordWord.exampleSentence}&rdquo;</span>
                      </div>
                    )}

                  {/* Flip Action or Dark-Mode Frosted Translucent Typing Input */}
                  {!typingMode ? (
                    !isFlipped ? (
                      <button
                        type="button"
                        onClick={() => setIsFlipped(true)}
                        className="w-full min-h-[46px] px-5 py-2.5 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] text-sm font-bold shadow-xs"
                      >
                        Ketuk untuk Balik Kartu &amp; Lihat Arti
                      </button>
                    ) : null
                  ) : (
                    <form onSubmit={handleCheckOxfordMeaning} className="space-y-2 text-left">
                      <label
                        htmlFor="oxford-meaning-input"
                        className="text-[11px] uppercase tracking-wider text-[var(--text-secondary)] font-bold block"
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
                          placeholder="contoh: menghasilkan, membuktikan..."
                          className="flex-1 px-3.5 py-2.5 min-h-[44px] text-sm rounded-2xl border border-[var(--line-strong)] bg-white/80 dark:bg-white/[0.08] dark:border-white/15 text-[var(--ink)] dark:text-white placeholder:text-[var(--mut)] dark:placeholder:text-zinc-400 backdrop-blur-md outline-none focus:border-[var(--accent)]"
                        />
                        <div className="flex gap-2">
                          <button
                            type="submit"
                            className="flex-1 sm:flex-none px-4 py-2.5 min-h-[42px] rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold shrink-0"
                          >
                            Periksa
                          </button>
                          <button
                            type="button"
                            onClick={() => setIsFlipped(!isFlipped)}
                            className="flex-1 sm:flex-none px-3.5 py-2.5 min-h-[42px] rounded-2xl apple-sub-box text-[var(--text-secondary)] text-xs font-semibold"
                          >
                            {isFlipped ? 'Tutup' : 'Kunci'}
                          </button>
                        </div>
                      </div>
                    </form>
                  )}

                  {/* Flipped Meaning & Leitner Rating */}
                  {(meaningFeedback || isFlipped) && (
                    <div
                      className={clsx(
                        'p-3.5 rounded-2xl border text-left space-y-2.5 apple-sub-box',
                        meaningFeedback?.isCorrect
                          ? 'border-[var(--ok)] text-[var(--text-primary)]'
                          : 'border-[var(--line)]',
                      )}
                    >
                      {meaningFeedback && (
                        <div className="flex items-center gap-2 text-xs font-semibold">
                          {meaningFeedback.isCorrect ? (
                            <>
                              <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'var(--ok)' }} />
                              <span style={{ color: 'var(--ok)' }}>
                                Tepat! Kata ini naik ke jadwal ulang berikutnya.
                              </span>
                            </>
                          ) : (
                            <>
                              <HelpCircle className="w-4 h-4 text-[var(--text-primary)] shrink-0" />
                              <span className="text-[var(--text-primary)]">
                                Kurang tepat. Lihat arti baku di bawah:
                              </span>
                            </>
                          )}
                        </div>
                      )}

                      <div className="space-y-1 text-xs">
                        <div>
                          <strong className="text-[var(--text-primary)]">Arti:</strong>{' '}
                          <span className="text-[var(--text-primary)] font-bold">
                            {currentOxfordWord.meaningId}
                          </span>
                        </div>
                        {currentOxfordWord.meaningEn &&
                          !/The standard lexical meaning of/i.test(currentOxfordWord.meaningEn) && (
                            <div className="text-[var(--text-secondary)] italic">
                              {currentOxfordWord.meaningEn}
                            </div>
                          )}
                      </div>

                      {currentOxfordWord.collocations && currentOxfordWord.collocations.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-1.5 border-t border-[var(--line)]">
                          {currentOxfordWord.collocations.slice(0, 4).map((col, cIdx) => (
                            <span
                              key={cIdx}
                              className="text-[10.5px] apple-sub-box px-2 py-0.5 rounded-md border border-[var(--line)] text-[var(--text-primary)] font-medium"
                            >
                              {col}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="pt-2 border-t border-[var(--line)] grid grid-cols-3 gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleRateAndAdvance(currentOxfordWord.id, 1)}
                          className="py-2.5 px-2 min-h-[40px] rounded-xl text-[11px] border font-bold cursor-pointer"
                          style={{
                            background: 'var(--ao-error-bg)',
                            borderColor: 'var(--ao-error-border)',
                            color: 'var(--bad)',
                          }}
                        >
                          Lupa
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRateAndAdvance(currentOxfordWord.id, 2)}
                          className="py-2.5 px-2 min-h-[40px] rounded-xl apple-sub-box text-[var(--text-primary)] text-[11px] border border-[var(--line)] font-semibold cursor-pointer"
                        >
                          Ragu
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRateAndAdvance(currentOxfordWord.id, 4)}
                          className="py-2.5 px-2 min-h-[40px] rounded-xl bg-[var(--ctrl)] text-[var(--text-primary)] text-[11px] border border-[var(--accent)]/35 font-bold cursor-pointer"
                        >
                          Mantap
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom Card Controls */}
                <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-[var(--line)] shrink-0">
                  <button
                    type="button"
                    onClick={handlePrevOxfordWord}
                    disabled={sessionMode === 'sprint' && sprintIndex === 0}
                    className="px-3.5 py-2 min-h-[40px] rounded-2xl apple-sub-box text-xs text-[var(--text-primary)] flex items-center gap-1 font-semibold disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Sebelumnya</span>
                  </button>

                  <button
                    type="button"
                    onClick={
                      sessionMode === 'catalog' ? handleRandomOxfordWord : () => startNewSprint()
                    }
                    className="p-2 min-h-[40px] min-w-[40px] rounded-2xl apple-sub-box text-[var(--text-tertiary)] hover:text-[var(--text-primary)] flex items-center justify-center cursor-pointer"
                    aria-label={sessionMode === 'catalog' ? 'Acak kata' : 'Susun ulang sprint 10 kata'}
                  >
                    <Shuffle className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNextOxfordWord}
                    disabled={sessionMode === 'sprint' && sprintIndex >= sprintWords.length - 1}
                    className="px-3.5 py-2 min-h-[40px] rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs flex items-center gap-1 font-bold disabled:opacity-40 cursor-pointer"
                  >
                    <span>Lewati</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center rounded-3xl apple-card space-y-3">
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
                  className="px-4 py-2 min-h-[40px] rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold cursor-pointer"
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
                  Katalog Vocabulary ({filteredOxfordList.length})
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
                          'w-full text-left p-3 min-h-[42px] rounded-2xl text-xs flex items-center justify-between gap-2',
                          isSelected
                            ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-bold'
                            : 'apple-sub-box text-[var(--text-primary)]',
                        )}
                      >
                        <span className="text-sm font-semibold truncate">
                          {item.word} <span className="opacity-70 text-xs">({item.cefr})</span>
                        </span>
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
