import React, { useEffect, useMemo, useState } from 'react';
import { Volume2, RotateCw, CheckCircle2, Search, EyeOff, Eye } from 'lucide-react';
import { vocabularyCards } from '@/data/lessons/vocabulary';
import { playTextToSpeech } from '@/services/speech';
import { progressRepository } from '@/services/storage';
import { UPWORD_STORAGE_KEYS, emitStudyVaultDirty } from '@/lib/storageKeys';
import { clsx } from 'clsx';

export function VocabularyView() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [hideMastered, setHideMastered] = useState<boolean>(false);
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  const [masteredWords, setMasteredWords] = useState<Record<string, boolean>>({});

  const categories = [
    'all',
    'Research & Academics',
    'Argumentation',
    'Decision Making',
    'Society & Technology',
    'Cause & Effect',
    'Logic & Reasoning',
    'Health & Society',
  ];

  useEffect(() => {
    try {
      const stored = localStorage.getItem(UPWORD_STORAGE_KEYS.masteredVocab);
      if (stored) setMasteredWords(JSON.parse(stored));
    } catch {
      // ignore
    }
  }, []);

  const masteredCount = useMemo(
    () => Object.values(masteredWords).filter(Boolean).length,
    [masteredWords],
  );

  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return vocabularyCards.filter((card) => {
      const matchesCategory = selectedCategory === 'all' || card.category === selectedCategory;
      const matchesSearch =
        !q ||
        card.word.toLowerCase().includes(q) ||
        card.definitionEn.toLowerCase().includes(q) ||
        card.definitionId.toLowerCase().includes(q);
      const matchesMastery = !hideMastered || !masteredWords[card.id];
      return matchesCategory && matchesSearch && matchesMastery;
    });
  }, [hideMastered, masteredWords, searchQuery, selectedCategory]);

  const toggleFlip = (id: string) => {
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleMastered = (id: string) => {
    setMasteredWords((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(UPWORD_STORAGE_KEYS.masteredVocab, JSON.stringify(next));
        const count = Object.values(next).filter(Boolean).length;
        void progressRepository.updateVocabularyMasteredCount(count);
        emitStudyVaultDirty();
      } catch {
        // ignore
      }
      return next;
    });
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Page Header */}
      <div className="space-y-3 max-w-3xl">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)]" />
          <span className="font-mono text-xs text-[var(--text-secondary)] uppercase tracking-widest font-semibold">
            Lexical Resource &amp; Academic Word List · {masteredCount}/{vocabularyCards.length} Dikuasai
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif text-[var(--text-primary)] font-bold">
          Register Upgrade Vault &amp; Academic Lexis
        </h1>
        <p className="text-[var(--text-secondary)] text-xs sm:text-sm leading-relaxed font-sans">
          Naikkan kosakata sehari-hari menjadi diksi akademis berbobot tinggi lengkap dengan audio pelafalan, kalimat contoh, dan kolokasi resmi.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="space-y-3 p-4 rounded-3xl apple-card">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[var(--text-tertiary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari kata atau arti..."
              className="w-full pl-10 pr-4 py-2.5 text-base sm:text-sm rounded-xl apple-sub-box text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] outline-none focus:border-[var(--accent)]"
            />
          </div>

          <button
            type="button"
            onClick={() => setHideMastered((h) => !h)}
            className={clsx(
              'px-3.5 py-2.5 min-h-[44px] rounded-xl text-xs font-mono font-bold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer',
              hideMastered
                ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                : 'apple-sub-box text-[var(--text-primary)] border border-[var(--line)]',
            )}
          >
            {hideMastered ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            <span>{hideMastered ? 'Tampilkan Semua' : 'Sembunyikan Dikuasai'}</span>
          </button>
        </div>

        <div className="chips-scroll">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={clsx('chip-pill', selectedCategory === cat && 'on')}
            >
              {cat === 'all' ? 'Semua Kategori' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Flashcards Grid */}
      {filteredCards.length === 0 ? (
        <div className="p-10 text-center rounded-3xl apple-card text-sm text-[var(--text-secondary)]">
          Tidak ada kartu kosakata yang cocok dengan filter saat ini.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCards.map((card) => {
            const isFlipped = flippedCards[card.id] || false;
            const isMastered = masteredWords[card.id] || false;

            return (
              <div
                key={card.id}
                className={clsx(
                  'min-h-[280px] p-5 sm:p-6 rounded-3xl border transition-all duration-300 flex flex-col justify-between shadow-xs',
                  isMastered
                    ? 'apple-sub-box border-2 border-emerald-500/45'
                    : 'apple-card border-[var(--line)] hover:border-[var(--accent)]/50',
                )}
              >
                {!isFlipped ? (
                  <div className="space-y-4 flex flex-col justify-between flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs px-2.5 py-0.5 rounded-full apple-sub-box text-[var(--text-primary)] font-bold">
                        {card.level}
                      </span>
                      <button
                        type="button"
                        onClick={() => playTextToSpeech(card.word)}
                        className="p-2 min-h-[40px] min-w-[40px] rounded-xl apple-sub-box hover:bg-[var(--ctrl)] border border-[var(--line)] text-[var(--text-primary)] flex items-center justify-center cursor-pointer"
                        aria-label={`Dengarkan pengucapan kata ${card.word}`}
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>

                    <button
                      type="button"
                      aria-expanded={false}
                      onClick={() => toggleFlip(card.id)}
                      className="flex-1 flex flex-col items-center justify-center py-4 text-center space-y-2 cursor-pointer"
                    >
                      <h3 className="text-3xl font-serif font-bold text-[var(--text-primary)]">
                        {card.word}
                      </h3>
                      <div className="font-mono text-xs text-[var(--text-tertiary)] flex items-center justify-center gap-2">
                        <span>{card.partOfSpeech}</span>
                        <span>·</span>
                        <span className="text-[var(--text-primary)] font-semibold">{card.ipa}</span>
                      </div>
                      <span className="text-xs text-[var(--text-tertiary)] font-mono inline-flex items-center gap-1 pt-3">
                        <RotateCw className="w-3.5 h-3.5" />
                        <span>Ketuk untuk arti &amp; contoh</span>
                      </span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3.5 flex flex-col justify-between flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        aria-expanded={true}
                        onClick={() => toggleFlip(card.id)}
                        className="font-mono text-xs text-[var(--text-primary)] font-bold text-left inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <RotateCw className="w-3.5 h-3.5 opacity-70" />
                        <span>
                          {card.word} ({card.partOfSpeech})
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleMastered(card.id)}
                        className={clsx(
                          'px-3 py-1.5 min-h-[36px] rounded-xl text-[11px] font-mono flex items-center gap-1 transition-colors cursor-pointer shrink-0',
                          isMastered
                            ? 'bg-emerald-600 text-white font-bold'
                            : 'apple-sub-box text-[var(--text-primary)] border border-[var(--line)]',
                        )}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{isMastered ? 'Dikuasai' : 'Tandai'}</span>
                      </button>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div>
                        <strong className="text-[var(--text-primary)] block">Definisi (ID):</strong>
                        <p className="text-[var(--text-secondary)] leading-relaxed">{card.definitionId}</p>
                      </div>
                      <div>
                        <strong className="text-[var(--text-primary)] block">Definisi (EN):</strong>
                        <p className="text-[var(--text-tertiary)] italic leading-relaxed">{card.definitionEn}</p>
                      </div>
                    </div>

                    <div className="p-3 rounded-2xl apple-sub-box text-xs text-[var(--text-primary)] italic flex items-start justify-between gap-2">
                      <span>"{card.exampleSentence}"</span>
                      <button
                        type="button"
                        onClick={() => playTextToSpeech(card.exampleSentence)}
                        aria-label={`Dengarkan kalimat contoh ${card.word}`}
                        className="p-1.5 rounded-lg text-[var(--text-primary)] shrink-0 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="pt-2 border-t border-[var(--line)]">
                      <span className="font-mono text-[10px] text-[var(--text-tertiary)] uppercase tracking-wider block mb-1.5 font-semibold">
                        High-Yield Collocations:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {card.collocations.map((c, i) => (
                          <span
                            key={i}
                            className="text-[11px] font-mono apple-sub-box px-2 py-0.5 rounded-md border border-[var(--line)] text-[var(--text-primary)]"
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
