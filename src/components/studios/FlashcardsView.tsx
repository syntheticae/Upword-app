
import React, { useState, useEffect, useMemo, useCallback } from 'react';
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
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { loadOxford3000Vocabulary, OxfordWord, checkMeaningAccuracy } from '@/data/oxford-3000';
import { playTextToSpeech } from '@/services/speech';
import { calculateNextReviewDate } from '@/lib/srsEngine';
import { clsx } from 'clsx';

interface WordSrsData {
  box: number; // 1 to 5
  nextReviewDate: number;
  lastReviewedDate?: number;
}

export function FlashcardsView() {
  const [oxfordWords, setOxfordWords] = useState<OxfordWord[]>([]);
  const [oxfordSearch, setOxfordSearch] = useState<string>('');
  const [oxfordCefrFilter, setOxfordCefrFilter] = useState<string>('all');
  const [oxfordSrsFilter, setOxfordSrsFilter] = useState<'all' | 'due' | 'box4'>('all');
  const [oxfordIndex, setOxfordIndex] = useState<number>(0);
  const [userMeaningInput, setUserMeaningInput] = useState<string>('');
  const [meaningFeedback, setMeaningFeedback] = useState<{ checked: boolean; isCorrect: boolean } | null>(null);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);

  // SRS Deck state
  const [srsDeck, setSrsDeck] = useState<Record<string, WordSrsData>>({});

  useEffect(() => {
    let active = true;
    loadOxford3000Vocabulary().then((list) => {
      if (active) setOxfordWords(list);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('upword_srs_deck');
      if (saved) setSrsDeck(JSON.parse(saved));
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleRateSrs = (wordId: string, boxLevel: number) => {
    const nextReview = calculateNextReviewDate(boxLevel);

    const updatedDeck = {
      ...srsDeck,
      [wordId]: {
        box: boxLevel,
        nextReviewDate: nextReview,
        lastReviewedDate: Date.now(),
      },
    };
    setSrsDeck(updatedDeck);
    try {
      localStorage.setItem('upword_srs_deck', JSON.stringify(updatedDeck));
    } catch (e) {
      console.error(e);
    }
  };

  const filteredOxfordList = useMemo(() => {
    return oxfordWords.filter((item) => {
      const matchesSearch =
        !oxfordSearch.trim() ||
        item.word.toLowerCase().includes(oxfordSearch.toLowerCase()) ||
        item.meaningId.toLowerCase().includes(oxfordSearch.toLowerCase());
      const matchesCefr = oxfordCefrFilter === 'all' || item.cefr === oxfordCefrFilter;

      let matchesSrs = true;
      const wordSrs = srsDeck[item.id];
      if (oxfordSrsFilter === 'due') {
        matchesSrs = !wordSrs || wordSrs.nextReviewDate <= Date.now();
      } else if (oxfordSrsFilter === 'box4') {
        matchesSrs = wordSrs && wordSrs.box >= 4;
      }

      return matchesSearch && matchesCefr && matchesSrs;
    });
  }, [oxfordWords, oxfordSearch, oxfordCefrFilter, oxfordSrsFilter, srsDeck]);

  const handleNextOxfordWord = useCallback(() => {
    setOxfordIndex((prev) => (prev + 1 < filteredOxfordList.length ? prev + 1 : 0));
    setUserMeaningInput('');
    setMeaningFeedback(null);
    setIsFlipped(false);
  }, [filteredOxfordList.length]);

  const handlePrevOxfordWord = useCallback(() => {
    setOxfordIndex((prev) => (prev - 1 >= 0 ? prev - 1 : filteredOxfordList.length - 1));
    setUserMeaningInput('');
    setMeaningFeedback(null);
    setIsFlipped(false);
  }, [filteredOxfordList.length]);

  // Touch swipe state for iOS gesture navigation
  const [touchStartX, setTouchStartX] = useState(0);
  const [touchStartY, setTouchStartY] = useState(0);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
    setTouchStartY(e.touches[0].clientY);
  }, []);

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    const deltaX = e.changedTouches[0].clientX - touchStartX;
    const deltaY = e.changedTouches[0].clientY - touchStartY;
    // Only swipe if horizontal movement dominates and is >50px
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
      if (deltaX < 0) handleNextOxfordWord();
      else handlePrevOxfordWord();
    }
  }, [touchStartX, touchStartY, handleNextOxfordWord, handlePrevOxfordWord]);

  // Keyboard navigation: ← / → navigate cards, Space flips
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      // Don't intercept when user is typing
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


  const currentOxfordWord: OxfordWord | undefined = filteredOxfordList[oxfordIndex] || filteredOxfordList[0];
  const currentWordSrs: WordSrsData = (currentOxfordWord && srsDeck[currentOxfordWord.id]) || {
    box: 1,
    nextReviewDate: Date.now(),
  };

  const handleCheckOxfordMeaning = (e: React.FormEvent) => {
    e.preventDefault();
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
    setUserMeaningInput('');
    setMeaningFeedback(null);
    setIsFlipped(false);
  };

  if (oxfordWords.length === 0) {
    return (
      <div className="sf p-6 text-center space-y-2">
        <div className="eyebrow">Oxford 3000 SRS</div>
        <div className="text-sm text-[var(--t2)]">Memuat 3.000+ kosakata Oxford dan dek Spaced Repetition...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
        {/* Header Hero Liquid Glass */}
        <div className="apple-card rounded-3xl p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--ctrl)] text-[var(--text-primary)] text-xs font-mono font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Leitner Spaced Repetition System (SRS)</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[var(--text-primary)]">
                Oxford 3000 SRS Flashcard Trainer
              </h1>
              <p className="text-xs sm:text-sm text-[var(--text-tertiary)]">
                3000 kosakata inti bahasa Inggris terstandarisasi CEFR A1 hingga C1 dengan algoritma pengulangan berjarak.
              </p>
            </div>

            {/* Quick Stats Banner */}
            <div className="flex items-center gap-3 p-3 apple-sub-box rounded-2xl border border-[var(--line)] shrink-0">
              <div className="text-center px-2">
                <span className="text-[10px] font-mono text-[var(--text-tertiary)] uppercase block">Total Kosakata</span>
                <span className="font-serif font-bold text-sm text-[var(--text-primary)]">
                  {oxfordWords.length}
                </span>
              </div>
              <div className="h-6 w-[1px] bg-[var(--line)]" />
              <div className="text-center px-2">
                <span className="text-[10px] font-mono text-[var(--text-primary)] uppercase block">Box 4/5 (Mastered)</span>
                <span className="font-serif font-bold text-sm text-[var(--text-primary)]">
                  {Object.values(srsDeck).filter((w) => w.box >= 4).length}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Word Drawer & Filters (Desktop left, Mobile bottom) */}
          <div className="order-2 lg:order-1 col-span-1 lg:col-span-4 space-y-4">
            <div className="p-5 rounded-3xl apple-card space-y-4">
              {/* Search */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[var(--text-tertiary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={oxfordSearch}
                  onChange={(e) => {
                    setOxfordSearch(e.target.value);
                    setOxfordIndex(0);
                  }}
                  placeholder="Cari kata atau arti..."
                  className="w-full pl-9 pr-3 py-2 text-xs apple-sub-box rounded-xl outline-none focus:border-[var(--accent)] text-[var(--text-primary)]"
                />
              </div>

              {/* CEFR Pills */}
              <div className="flex flex-wrap gap-1">
                {['all', 'A1', 'A2', 'B1', 'B2', 'C1'].map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => {
                      setOxfordCefrFilter(lvl);
                      setOxfordIndex(0);
                    }}
                    className={clsx(
                      'px-2.5 py-1 rounded-xl text-[10px] font-mono transition-all cursor-pointer',
                      oxfordCefrFilter === lvl
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-semibold shadow-xs'
                        : 'apple-sub-box text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-transparent'
                    )}
                  >
                    {lvl === 'all' ? 'Semua' : lvl}
                  </button>
                ))}
              </div>

              {/* SRS Mode Filters */}
              <div className="flex flex-wrap gap-1.5 pt-1 border-t border-[var(--line)]">
                <button
                  onClick={() => {
                    setOxfordSrsFilter('all');
                    setOxfordIndex(0);
                  }}
                  className={clsx(
                    'px-2.5 py-1 rounded-xl text-[10px] font-mono transition-all cursor-pointer',
                    oxfordSrsFilter === 'all'
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-semibold'
                      : 'apple-sub-box text-[var(--text-secondary)] border border-[var(--line)]'
                  )}
                >
                  Semua ({oxfordWords.length})
                </button>
                <button
                  onClick={() => {
                    setOxfordSrsFilter('due');
                    setOxfordIndex(0);
                  }}
                  className={clsx(
                    'px-2.5 py-1 rounded-xl text-[10px] font-mono transition-all flex items-center gap-1 cursor-pointer',
                    oxfordSrsFilter === 'due'
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-semibold shadow-xs'
                      : 'apple-sub-box text-[var(--text-primary)] border border-[var(--line)] hover:bg-[#E2ECF2] dark:hover:bg-[#222222]'
                  )}
                >
                  <Clock className="w-3 h-3" />
                  <span>Review Hari Ini</span>
                </button>
                <button
                  onClick={() => {
                    setOxfordSrsFilter('box4');
                    setOxfordIndex(0);
                  }}
                  className={clsx(
                    'px-2.5 py-1 rounded-xl text-[10px] font-mono transition-all flex items-center gap-1 cursor-pointer',
                    oxfordSrsFilter === 'box4'
                      ? 'bg-[var(--accent)] text-white font-semibold shadow-xs'
                      : 'apple-sub-box text-[var(--text-primary)] border border-[var(--line)] hover:bg-[#E2ECF2] dark:hover:bg-[#222222]'
                  )}
                >
                  <Check className="w-3 h-3" />
                  <span>Mastered (Box 4+)</span>
                </button>
              </div>

              {/* Word List Items */}
              <div className="max-h-[500px] overflow-y-auto space-y-1.5 pr-1">
                {filteredOxfordList.slice(0, 100).map((item) => {
                  const isSelected = item.id === currentOxfordWord?.id;
                  const wordSrs = srsDeck[item.id] || { box: 1 };

                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        const actualIdx = filteredOxfordList.findIndex((w) => w.id === item.id);
                        setOxfordIndex(actualIdx >= 0 ? actualIdx : 0);
                        setUserMeaningInput('');
                        setMeaningFeedback(null);
                        setIsFlipped(false);
                      }}
                      className={clsx(
                        'w-full text-left p-3 rounded-2xl text-xs transition-all flex items-center justify-between gap-2 cursor-pointer',
                        isSelected
                          ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-semibold shadow-xs'
                          : 'apple-sub-box hover:bg-[#E2ECF2] dark:hover:bg-[#262626] border border-[var(--line)] text-[var(--text-primary)]'
                      )}
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-serif font-medium text-sm">{item.word}</span>
                        <span
                          className={clsx(
                            'font-mono text-[11px] px-1.5 py-0.5 rounded-sm',
                            isSelected
                              ? 'bg-white/20 text-white'
                              : 'bg-[#F1F5F9] dark:bg-[#2B2B2B] text-[var(--text-tertiary)]'
                          )}
                        >
                          {item.cefr}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 font-mono text-[11px]">
                        <span
                          className={clsx(
                            'px-1.5 py-0.5 rounded',
                            wordSrs.box >= 4
                              ? 'bg-[var(--accent)]/20 text-[var(--text-primary)]'
                              : 'bg-black/5 dark:bg-white/10 text-[var(--text-tertiary)]'
                          )}
                        >
                          Box {wordSrs.box}
                        </span>
                      </div>
                    </button>
                  );
                })}

                {filteredOxfordList.length > 100 && (
                  <div className="p-2 text-center text-[10px] font-mono text-[var(--text-tertiary)]">
                    Menampilkan 100 dari {filteredOxfordList.length} kata
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Flashcard & Interactive Test (Desktop right, Mobile top) */}
          <div
            className="order-1 lg:order-2 col-span-1 lg:col-span-8 lg:sticky lg:top-6 space-y-6"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {currentOxfordWord ? (
              <div className="p-6 sm:p-10 rounded-3xl apple-card space-y-6 text-center">
                <div className="flex items-center justify-between pb-3 border-b border-[var(--line)]">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs bg-[var(--ctrl)] text-[var(--text-primary)] px-3 py-1 rounded-md uppercase font-semibold">
                      CEFR {currentOxfordWord.cefr}
                    </span>
                    <span className="font-mono text-xs bg-[var(--accent)]/10 dark:bg-[var(--ctrl)] text-[var(--text-primary)] px-2.5 py-1 rounded-md font-semibold">
                      Leitner Box {currentWordSrs.box}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[var(--text-tertiary)]">
                    Kata {oxfordIndex + 1} dari {filteredOxfordList.length}
                  </span>
                </div>

                {/* Big Target Word */}
                <div className="space-y-2 py-4">
                  <div className="flex items-center justify-center gap-3">
                    <h2 className="text-4xl sm:text-6xl font-serif font-bold text-[var(--text-primary)]">
                      {currentOxfordWord.word}
                    </h2>
                    <button
                      onClick={() => playTextToSpeech(currentOxfordWord.word)}
                      className="p-3 rounded-full apple-sub-box hover:bg-[var(--accent)] text-[var(--text-primary)] hover:text-white transition-all shadow-xs cursor-pointer"
                      title="Dengarkan pengucapan asli Amerika"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="font-mono text-xs text-[var(--text-tertiary)] flex items-center justify-center gap-2 font-medium">
                    <span>{currentOxfordWord.partOfSpeech}</span>
                    <span>·</span>
                    <span className="text-[var(--text-primary)] font-bold">{currentOxfordWord.ipa}</span>
                  </div>
                </div>

                {/* Context Sentence */}
                <div className="p-4 sm:p-5 rounded-2xl apple-sub-box text-xs sm:text-sm text-[var(--text-primary)] italic flex items-center justify-between gap-3 text-left shadow-2xs">
                  <span>"{currentOxfordWord.exampleSentence}"</span>
                  <button
                    onClick={() => playTextToSpeech(currentOxfordWord.exampleSentence)}
                    className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)] shrink-0 cursor-pointer"
                    title="Dengarkan kalimat contoh"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Meaning Test Form */}
                <form onSubmit={handleCheckOxfordMeaning} className="space-y-3 pt-2 text-left">
                  <label className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-primary)] font-bold block">
                    Ketik Arti / Makna Kata dalam Bahasa Indonesia:
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={userMeaningInput}
                      onChange={(e) => {
                        setUserMeaningInput(e.target.value);
                        setMeaningFeedback(null);
                      }}
                      placeholder="contoh: menghasilkan, membuat, membuktikan..."
                      className="flex-1 px-4 py-2.5 text-xs apple-sub-box rounded-2xl outline-none focus:border-[var(--accent)] text-[var(--text-primary)] shadow-2xs"
                    />
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 text-xs font-mono font-bold transition-colors shadow-xs shrink-0 flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Periksa</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsFlipped(!isFlipped)}
                      className="px-4 py-2.5 rounded-2xl apple-sub-box text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-xs font-mono transition-colors cursor-pointer"
                    >
                      {isFlipped ? 'Tutup Jawaban' : 'Buka Kunci'}
                    </button>
                  </div>
                </form>

                {/* Feedback and SRS Intervals */}
                {(meaningFeedback || isFlipped) && (
                  <div
                    className={clsx(
                      'p-5 sm:p-6 rounded-2xl border text-left space-y-4 animate-in fade-in duration-200 shadow-2xs',
                      meaningFeedback?.isCorrect
                        ? 'bg-emerald-50/70 dark:bg-[var(--ctrl)] border-emerald-500/50 text-[var(--text-primary)]'
                        : 'apple-sub-box border-[var(--line)]'
                    )}
                  >
                    {meaningFeedback && (
                      <div className="flex items-center gap-2 text-xs font-semibold">
                        {meaningFeedback.isCorrect ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 text-[var(--text-secondary)]" />
                            <span className="text-emerald-900 dark:text-emerald-300">Jawaban Tepat! Kata ini dipromosikan di antrean memori.</span>
                          </>
                        ) : (
                          <>
                            <HelpCircle className="w-4 h-4 text-[var(--text-primary)]" />
                            <span className="text-[var(--text-primary)]">Kurang tepat. Tinjau arti baku di bawah ini:</span>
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
                        <span className="text-[var(--text-tertiary)] italic">{currentOxfordWord.meaningEn}</span>
                      </div>
                    </div>

                    {currentOxfordWord.collocations && currentOxfordWord.collocations.length > 0 && (
                      <div className="pt-2 border-t border-[var(--line)]">
                        <span className="font-mono text-[10px] uppercase text-[var(--text-tertiary)] block mb-1 font-bold">
                          Kolokasi Baku:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {currentOxfordWord.collocations.map((col, cIdx) => (
                            <span
                              key={cIdx}
                              className="text-[10px] font-mono apple-sub-box px-2 py-0.5 rounded-md border border-[var(--line)] text-[var(--text-primary)] font-medium"
                            >
                              {col}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="pt-3 border-t border-[var(--line)] space-y-2">
                      <span className="font-mono text-[10px] uppercase text-[var(--text-tertiary)] block font-bold">
                        Tentukan Interval Pengulangan Memori (SRS):
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          onClick={() => {
                            handleRateSrs(currentOxfordWord.id, 1);
                            handleNextOxfordWord();
                          }}
                          className="p-3 rounded-xl bg-rose-500/10 hover:bg-rose-500 hover:text-white text-rose-700 font-mono text-[10px] transition-colors border border-rose-300 dark:border-transparent font-bold cursor-pointer"
                        >
                          Lupa (Besok)
                        </button>
                        <button
                          onClick={() => {
                            handleRateSrs(currentOxfordWord.id, 2);
                            handleNextOxfordWord();
                          }}
                          className="p-3 rounded-xl apple-sub-box hover:bg-[var(--accent)] hover:text-white text-[var(--text-primary)] font-mono text-[10px] transition-colors border border-transparent font-semibold cursor-pointer"
                        >
                          Ragu (3 Hari)
                        </button>
                        <button
                          onClick={() => {
                            handleRateSrs(currentOxfordWord.id, 4);
                            handleNextOxfordWord();
                          }}
                          className="p-3 rounded-xl bg-[var(--ctrl)] hover:bg-[var(--accent)] hover:text-white text-[var(--text-primary)] font-mono text-[10px] transition-colors border border-[var(--accent)]/35 font-bold cursor-pointer"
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
                    onClick={handlePrevOxfordWord}
                    className="px-5 py-2.5 rounded-2xl apple-card text-xs font-mono text-[var(--text-primary)] hover:bg-[#F1F5F9] flex items-center gap-1.5 transition-colors font-semibold shadow-2xs cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Sebelumnya</span>
                  </button>

                  <button
                    onClick={handleRandomOxfordWord}
                    className="p-2.5 rounded-2xl apple-card text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors shadow-2xs cursor-pointer"
                    title="Acak kata"
                  >
                    <Shuffle className="w-4 h-4" />
                  </button>

                  <button
                    onClick={handleNextOxfordWord}
                    className="px-5 py-2.5 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 text-xs font-mono flex items-center gap-1.5 transition-colors font-bold shadow-xs cursor-pointer"
                  >
                    <span>Selanjutnya</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-12 text-center rounded-3xl apple-card text-xs text-[#475569] shadow-xs">
                Tidak ada kata yang sesuai dengan kriteria filter.
              </div>
            )}
          </div>
        </div>
      </div>
  );
}
