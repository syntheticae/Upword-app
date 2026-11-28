
import React, { useState } from 'react';
import { Volume2, Sparkles, Filter, RotateCw, CheckCircle2, Search, ArrowRight } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { vocabularyCards, VocabularyCard } from '@/data/lessons/vocabulary';
import { playTextToSpeech } from '@/services/speech';
import { progressRepository } from '@/services/storage';
import { clsx } from 'clsx';

export function VocabularyView() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  const [masteredWords, setMasteredWords] = useState<Record<string, boolean>>({});

  const categories = ['all', 'Research & Academics', 'Argumentation', 'Decision Making', 'Society & Technology', 'Cause & Effect', 'Logic & Reasoning', 'Health & Society'];

  React.useEffect(() => {
    try {
      const stored = localStorage.getItem('upword_mastered_vocab');
      if (stored) setMasteredWords(JSON.parse(stored));
    } catch (e) {
      console.warn('Could not load mastered vocab', e);
    }
  }, []);

  const filteredCards = vocabularyCards.filter((card) => {
    const matchesCategory = selectedCategory === 'all' || card.category === selectedCategory;
    const matchesSearch =
      card.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.definitionEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.definitionId.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFlip = (id: string) => {
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleMastered = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setMasteredWords((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem('upword_mastered_vocab', JSON.stringify(next));
        const count = Object.values(next).filter(Boolean).length;
        progressRepository.updateVocabularyMasteredCount(count);
      } catch (err) {}
      return next;
    });
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)]" />
          <span className="font-mono text-xs text-[var(--text-secondary)] uppercase tracking-widest font-semibold">
            Lexical Resource &amp; Academic Word List
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[var(--text-primary)] font-bold">
          Vocabulary Vault &amp; Interactive Flashcards
        </h1>
        <p className="text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed font-sans">
          Kuasai kosakata akademis berbobot tinggi (Oxford 3000 &amp; Academic Word List) lengkap dengan pelafalan asli, terjemahan, dan kolokasi esensial.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-3xl apple-card">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-[var(--text-tertiary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari kata atau arti..."
            className="w-full pl-10 pr-4 py-2 text-base sm:text-xs rounded-xl apple-sub-box text-[var(--text-primary)] placeholder:text-[#475569] outline-hidden focus:border-[var(--accent)]"
          />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={clsx(
                'px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all tactile-btn',
                selectedCategory === cat
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)] shadow-xs font-bold'
                  : 'apple-sub-box text-[var(--text-tertiary)] hover:text-[var(--text-primary)] dark:hover:text-white hover:bg-[var(--ctrl)]'
              )}
            >
              {cat === 'all' ? 'Semua Kategori' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Flashcards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCards.map((card) => {
          const isFlipped = flippedCards[card.id] || false;
          const isMastered = masteredWords[card.id] || false;

          return (
            <div
              key={card.id}
              onClick={() => toggleFlip(card.id)}
              className="cursor-pointer group select-none min-h-[280px]"
            >
              <div
                className={clsx(
                  'h-full p-5 sm:p-6 rounded-3xl border transition-all duration-300 flex flex-col justify-between shadow-xs hover:border-[var(--accent)]/50',
                  isMastered
                    ? 'apple-sub-box border-2 border-[var(--accent)]/50'
                    : 'apple-card border-[var(--line)]'
                )}
              >
                {!isFlipped ? (
                  // Front Face
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs px-2.5 py-0.5 rounded-full apple-sub-box text-[var(--text-primary)] font-bold">
                        {card.level}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          playTextToSpeech(card.word);
                        }}
                        className="p-2 rounded-xl apple-sub-box hover:bg-[var(--ctrl)] border border-[var(--line)] text-[var(--text-primary)] transition-colors tactile-btn"
                        title="Dengarkan pengucapan"
                        aria-label={`Dengarkan pengucapan kata ${card.word}`}
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="space-y-1 text-center py-6">
                      <h3 className="text-3xl font-serif font-bold text-[var(--text-primary)] group-hover:opacity-80 group-hover:opacity-80 transition-colors">
                        {card.word}
                      </h3>
                      <div className="font-mono text-xs text-[var(--text-tertiary)] flex items-center justify-center gap-2">
                        <span>{card.partOfSpeech}</span>
                        <span>·</span>
                        <span className="text-[var(--text-primary)] font-semibold">{card.ipa}</span>
                      </div>
                    </div>

                    <p className="text-xs text-center text-[var(--text-tertiary)] font-mono flex items-center justify-center gap-1">
                      <RotateCw className="w-3 h-3" />
                      <span>Klik kartu untuk melihat arti &amp; contoh</span>
                    </p>
                  </div>
                ) : (
                  // Back Face
                  <div className="space-y-4 animate-in fade-in duration-200">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[var(--text-primary)] font-bold">
                        {card.word} ({card.partOfSpeech})
                      </span>
                      <button
                        onClick={(e) => toggleMastered(card.id, e)}
                        className={clsx(
                          'px-2.5 py-1 rounded-xl text-[10px] font-mono flex items-center gap-1 transition-colors',
                          isMastered
                            ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-bold'
                            : 'apple-sub-box text-[var(--text-tertiary)] hover:bg-[var(--ctrl)]'
                        )}
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{isMastered ? 'Dikuasai' : 'Tandai Dikuasai'}</span>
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

                    <div className="p-3 rounded-2xl apple-sub-box text-xs text-[var(--text-primary)] italic">
                      "{card.exampleSentence}"
                    </div>

                    <div className="pt-2 border-t border-[var(--line)]">
                      <span className="font-mono text-[10px] text-[var(--text-tertiary)] uppercase tracking-wider block mb-1 font-semibold">
                        High-Yield Collocations:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {card.collocations.map((c, i) => (
                          <span
                            key={i}
                            className="text-[10px] font-mono apple-sub-box px-2 py-0.5 rounded-md border border-[var(--line)] text-[var(--text-primary)]"
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      </div>
  );
}
