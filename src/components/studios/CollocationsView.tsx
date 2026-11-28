import React, { useMemo, useState } from 'react';
import {
  Sparkles,
  Search,
  Volume2,
  CheckCircle2,
  HelpCircle,
  ShieldAlert,
  X,
} from 'lucide-react';
import {
  ACADEMIC_COLLOCATIONS_DATA,
  ON_POINT_VERBS_DATA,
  DEPENDENT_PREPOSITIONS_DATA,
  CONFUSABLE_WORDS_DATA,
  DIRECT_TRANSLATION_TRAPS_DATA,
} from '@/data/upword-collocations';
import { playTextToSpeech } from '@/services/speech';
import { recordMistakes } from '@/lib/mistakeBankService';
import { SheetPortal } from '@/components/SheetPortal';
import { clsx } from 'clsx';

export function CollocationsView() {
  const [collocationSubTab, setCollocationSubTab] = useState<'acl' | 'on-point' | 'prep' | 'confusables' | 'traps'>('acl');
  const [collocationSearch, setCollocationSearch] = useState<string>('');
  const [activeCollocationId, setActiveCollocationId] = useState<string>(ACADEMIC_COLLOCATIONS_DATA[0]?.id || '');
  const [collocationQuizSelected, setCollocationQuizSelected] = useState<string | null>(null);

  // Dependent Prepositions state (ID-anchored, never stale after filtering)
  const [activePrepId, setActivePrepId] = useState<string>(DEPENDENT_PREPOSITIONS_DATA[0]?.id || '');
  const [prepCategoryFilter, setPrepCategoryFilter] = useState<'all' | 'Adjective' | 'Verb' | 'Noun'>('all');
  const [prepSearchQuery, setPrepSearchQuery] = useState<string>('');
  const [prepUserInput, setPrepUserInput] = useState<string>('');
  const [prepFeedback, setPrepFeedback] = useState<{ checked: boolean; isCorrect: boolean } | null>(null);

  // Confusables state
  const [activeConfusableIndex, setActiveConfusableIndex] = useState<number>(0);
  const [confusableSelected, setConfusableSelected] = useState<string | null>(null);

  // Traps state (ID-anchored)
  const [activeTrapId, setActiveTrapId] = useState<string>(DIRECT_TRANSLATION_TRAPS_DATA[0]?.id || '');
  const [trapSelected, setTrapSelected] = useState<string | null>(null);

  // Mobile (<1024px) interactive drill sheet
  const [mobileDrillOpen, setMobileDrillOpen] = useState<boolean>(false);

  const openMobileDrillIfNarrow = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setMobileDrillOpen(true);
    }
  };

  const filteredAcl = useMemo(() => {
    const q = collocationSearch.trim().toLowerCase();
    if (!q) return ACADEMIC_COLLOCATIONS_DATA;
    return ACADEMIC_COLLOCATIONS_DATA.filter(
      (c) =>
        c.collocation.toLowerCase().includes(q) ||
        c.meaningId.toLowerCase().includes(q),
    );
  }, [collocationSearch]);

  const activeCol = useMemo(
    () =>
      ACADEMIC_COLLOCATIONS_DATA.find((c) => c.id === activeCollocationId) ||
      ACADEMIC_COLLOCATIONS_DATA[0],
    [activeCollocationId],
  );

  const filteredPreps = useMemo(() => {
    const q = prepSearchQuery.trim().toLowerCase();
    return DEPENDENT_PREPOSITIONS_DATA.filter((item) => {
      const matchesCat = prepCategoryFilter === 'all' || item.partOfSpeech === prepCategoryFilter;
      const matchesSearch =
        !q ||
        item.word.toLowerCase().includes(q) ||
        item.meaningId.toLowerCase().includes(q) ||
        item.requiredPreposition.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [prepCategoryFilter, prepSearchQuery]);

  const activePrep = useMemo(
    () =>
      DEPENDENT_PREPOSITIONS_DATA.find((p) => p.id === activePrepId) ||
      DEPENDENT_PREPOSITIONS_DATA[0],
    [activePrepId],
  );

  const activePrepPosition = useMemo(
    () => Math.max(0, DEPENDENT_PREPOSITIONS_DATA.findIndex((p) => p.id === activePrep.id)),
    [activePrep.id],
  );

  const activeTrap = useMemo(
    () =>
      DIRECT_TRANSLATION_TRAPS_DATA.find((t) => t.id === activeTrapId) ||
      DIRECT_TRANSLATION_TRAPS_DATA[0],
    [activeTrapId],
  );

  const commonPreps = ['to', 'for', 'of', 'in', 'on', 'with', 'from', 'against', 'between', 'into', 'towards', 'at', 'about', 'by'];

  const handleCheckPrep = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanInput = prepUserInput.trim().toLowerCase();
    const cleanTarget = activePrep.requiredPreposition.trim().toLowerCase();
    const isCorrect = cleanInput === cleanTarget;

    setPrepFeedback({ checked: true, isCorrect });

    if (!isCorrect) {
      recordMistakes([
        {
          id: `prep-${activePrep.id}`,
          sourceType: 'collocation',
          question: activePrep.clozeSentence,
          userAnswer: prepUserInput,
          correctAnswer: activePrep.requiredPreposition,
          explanation: `Pasangan preposisi baku untuk "${activePrep.word}" adalah "${activePrep.requiredPreposition}". Contoh: "${activePrep.exampleSentence}"`,
          ruleCategory: `Preposition · ${activePrep.word}`,
        },
      ]);
    }
  };

  const renderAclDrill = () => {
    const options = [activeCol.correctTarget, ...activeCol.distractors].sort();
    const currentPos = Math.max(0, filteredAcl.findIndex((c) => c.id === activeCol.id));
    const nextItem = filteredAcl[(currentPos + 1) % Math.max(1, filteredAcl.length)];

    return (
      <div className="space-y-5">
        <div className="pb-4 border-b border-[var(--line)]">
          <span className="font-mono text-xs text-[var(--text-tertiary)] uppercase font-semibold block">
            Uji Pasangan Kolokasi Baku (Cloze Test)
          </span>
          <div className="flex items-center justify-between gap-2 mt-1">
            <h3 className="font-serif text-xl sm:text-2xl text-[var(--text-primary)] font-bold">
              {activeCol.collocation}
            </h3>
            <button
              type="button"
              onClick={() => playTextToSpeech(activeCol.collocation)}
              aria-label={`Dengarkan ${activeCol.collocation}`}
              className="p-2.5 min-h-[44px] min-w-[44px] rounded-xl apple-sub-box text-[var(--text-primary)] flex items-center justify-center cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl apple-sub-box space-y-2">
          <span className="font-mono text-[10px] text-[var(--text-tertiary)] uppercase block font-semibold">
            Lengkapi Kalimat dengan Kolokasi Baku:
          </span>
          <p className="font-serif text-base sm:text-lg text-[var(--text-primary)] leading-relaxed">
            "{activeCol.clozePrompt}"
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {options.map((opt) => {
            const isSelected = collocationQuizSelected === opt;
            const isCorrect = opt === activeCol.correctTarget;

            let optStyle = 'apple-sub-box border-[var(--line)] text-[var(--text-primary)]';
            if (collocationQuizSelected) {
              if (isCorrect) {
                optStyle = 'bg-emerald-500/15 border-emerald-600 text-[var(--text-primary)] font-bold';
              } else if (isSelected && !isCorrect) {
                optStyle = 'bg-rose-500/15 border-rose-500 text-rose-700 dark:text-rose-300';
              } else {
                optStyle = 'opacity-45 apple-sub-box border-transparent text-[var(--text-tertiary)]';
              }
            }

            return (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setCollocationQuizSelected(opt);
                  if (opt !== activeCol.correctTarget) {
                    recordMistakes([
                      {
                        id: `acl-${activeCol.id}`,
                        sourceType: 'collocation',
                        question: activeCol.clozePrompt,
                        options,
                        userAnswer: opt,
                        correctAnswer: activeCol.correctTarget,
                        explanation: activeCol.literalIndonesianWarning,
                        ruleCategory: `ACL · ${activeCol.collocation}`,
                      },
                    ]);
                  }
                }}
                disabled={collocationQuizSelected !== null}
                className={clsx(
                  'p-3.5 rounded-xl border text-xs font-mono transition-all text-center min-h-[44px] cursor-pointer disabled:cursor-default',
                  optStyle,
                )}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {collocationQuizSelected && (
          <div className="p-4 rounded-2xl apple-sub-box text-xs space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase text-[var(--text-tertiary)] font-semibold">
                Contoh Kalimat Akademik Baku:
              </span>
              <button
                type="button"
                onClick={() => playTextToSpeech(activeCol.exampleSentence)}
                aria-label="Putar kalimat contoh"
                className="p-1.5 rounded-lg text-[var(--text-primary)] cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            <p className="font-serif text-sm text-[var(--text-primary)] italic">
              "{activeCol.exampleSentence}"
            </p>
            <p className="text-[var(--text-secondary)] leading-relaxed pt-2 border-t border-[var(--line)]">
              <strong>Kaidah Leksikal:</strong> {activeCol.literalIndonesianWarning}
            </p>
            {nextItem && (
              <div className="flex justify-end pt-2 border-t border-[var(--line)]">
                <button
                  type="button"
                  onClick={() => {
                    setActiveCollocationId(nextItem.id);
                    setCollocationQuizSelected(null);
                  }}
                  className="px-4 py-2 min-h-[40px] rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-mono font-bold cursor-pointer"
                >
                  Kolokasi Berikutnya →
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  const renderPrepDrill = () => (
    <div className="space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-[var(--line)]">
        <div className="flex items-center gap-2">
          <span className="font-serif text-xl font-bold text-[var(--text-primary)]">
            {activePrep.word}
          </span>
          <span className="font-mono text-xs bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--line)] px-2.5 py-0.5 rounded-md uppercase font-semibold">
            {activePrep.partOfSpeech}
          </span>
        </div>
        <span className="font-mono text-xs text-[var(--text-tertiary)]">
          Item {activePrepPosition + 1} / {DEPENDENT_PREPOSITIONS_DATA.length}
        </span>
      </div>

      <div className="px-4 py-2.5 rounded-xl apple-sub-box text-xs text-[var(--text-primary)]">
        <span className="font-mono font-semibold text-[var(--text-tertiary)] text-[10px] uppercase block">
          Makna Kontekstual:
        </span>
        {activePrep.meaningId}
      </div>

      <div className="p-4 sm:p-5 rounded-2xl apple-sub-box space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] text-[var(--text-tertiary)] uppercase font-semibold">
            Lengkapi Preposisi Terikat:
          </span>
          <button
            type="button"
            onClick={() =>
              playTextToSpeech(activePrep.clozeSentence.replace('_____', activePrep.requiredPreposition))
            }
            className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--text-primary)] hover:underline cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Dengar Kalimat</span>
          </button>
        </div>
        <p className="font-serif text-base sm:text-lg text-[var(--text-primary)] leading-relaxed">
          "{activePrep.clozeSentence}"
        </p>
      </div>

      <div className="space-y-1.5">
        <span className="font-mono text-[10px] text-[var(--text-tertiary)] uppercase block font-semibold">
          Pilih Cepat Preposisi:
        </span>
        <div className="flex flex-wrap gap-1.5">
          {commonPreps.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => {
                setPrepUserInput(p);
                setPrepFeedback(null);
              }}
              className={clsx(
                'px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-mono transition-all cursor-pointer',
                prepUserInput.trim().toLowerCase() === p
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-bold shadow-xs'
                  : 'apple-sub-box text-[var(--text-primary)] hover:bg-[var(--ctrl)]',
              )}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleCheckPrep} className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={prepUserInput}
          onChange={(e) => {
            setPrepUserInput(e.target.value);
            setPrepFeedback(null);
          }}
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          placeholder="Ketik atau pilih preposisi..."
          className="flex-1 px-4 py-2.5 text-base sm:text-sm apple-sub-box rounded-xl outline-none focus:border-[var(--accent)] text-[var(--text-primary)] font-mono"
        />
        <button
          type="submit"
          className="px-5 py-2.5 min-h-[44px] rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-mono font-bold hover:opacity-90 shrink-0 shadow-xs cursor-pointer"
        >
          Periksa
        </button>
      </form>

      {prepFeedback && (
        <div
          className={clsx(
            'p-4 rounded-2xl border text-xs space-y-2',
            prepFeedback.isCorrect
              ? 'bg-emerald-500/10 border-emerald-500/45 text-[var(--text-primary)]'
              : 'bg-rose-500/10 border-rose-500/40 text-rose-700 dark:text-rose-300',
          )}
        >
          <div className="flex items-center gap-2 font-semibold">
            {prepFeedback.isCorrect ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>
                  Preposisi Tepat! <strong>"{activePrep.word} {activePrep.requiredPreposition}"</strong>
                </span>
              </>
            ) : (
              <>
                <HelpCircle className="w-4 h-4 text-rose-500 shrink-0" />
                <span>
                  Preposisi kurang tepat. Baku: <strong>"{activePrep.requiredPreposition}"</strong>
                </span>
              </>
            )}
          </div>
          <p className="font-serif italic pt-1 border-t border-[var(--line)]">
            "{activePrep.exampleSentence}"
          </p>
        </div>
      )}

      <div className="flex justify-between gap-2 pt-2 border-t border-[var(--line)]">
        <button
          type="button"
          onClick={() => {
            const prevIdx = Math.max(0, activePrepPosition - 1);
            setActivePrepId(DEPENDENT_PREPOSITIONS_DATA[prevIdx].id);
            setPrepUserInput('');
            setPrepFeedback(null);
          }}
          disabled={activePrepPosition === 0}
          className="px-3.5 py-2 min-h-[44px] rounded-xl apple-sub-box border border-[var(--line)] text-xs font-mono disabled:opacity-35 text-[var(--text-primary)] cursor-pointer"
        >
          ← Sebelumnya
        </button>

        <button
          type="button"
          onClick={() => {
            const rand = Math.floor(Math.random() * DEPENDENT_PREPOSITIONS_DATA.length);
            setActivePrepId(DEPENDENT_PREPOSITIONS_DATA[rand].id);
            setPrepUserInput('');
            setPrepFeedback(null);
          }}
          className="px-3.5 py-2 min-h-[44px] rounded-xl apple-sub-box text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
        >
          Acak
        </button>

        <button
          type="button"
          onClick={() => {
            const nextIdx = Math.min(DEPENDENT_PREPOSITIONS_DATA.length - 1, activePrepPosition + 1);
            setActivePrepId(DEPENDENT_PREPOSITIONS_DATA[nextIdx].id);
            setPrepUserInput('');
            setPrepFeedback(null);
          }}
          disabled={activePrepPosition >= DEPENDENT_PREPOSITIONS_DATA.length - 1}
          className="px-3.5 py-2 min-h-[44px] rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-mono font-bold disabled:opacity-35 cursor-pointer"
        >
          Selanjutnya →
        </button>
      </div>
    </div>
  );

  const renderTrapDrill = () => {
    const trapIdx = Math.max(0, DIRECT_TRANSLATION_TRAPS_DATA.findIndex((t) => t.id === activeTrap.id));
    const nextTrap = DIRECT_TRANSLATION_TRAPS_DATA[(trapIdx + 1) % DIRECT_TRANSLATION_TRAPS_DATA.length];

    return (
      <div className="space-y-5">
        <div className="pb-3 border-b border-[var(--line)]">
          <span className="font-mono text-xs text-[var(--text-tertiary)] uppercase font-semibold block">
            Pembedahan L1 · {activeTrap.registerCategory}
          </span>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-[var(--text-primary)] mt-1">
            {activeTrap.indonesianPhrase}
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/35 space-y-1">
            <span className="font-mono text-[10px] text-rose-700 dark:text-rose-300 uppercase block font-semibold">
              Terjemahan Kaku (SALAH):
            </span>
            <p className="font-serif text-sm font-semibold text-[var(--text-primary)] line-through">
              "{activeTrap.literalClunkyEnglish}"
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/35 space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-emerald-700 dark:text-emerald-300 uppercase font-semibold">
                Diksi Native On-Point:
              </span>
              <button
                type="button"
                onClick={() => playTextToSpeech(activeTrap.onPointNativeEnglish)}
                aria-label="Putar diksi native"
                className="p-1.5 rounded-lg text-[var(--text-primary)] cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="font-serif text-sm font-bold text-[var(--text-primary)]">
              "{activeTrap.onPointNativeEnglish}"
            </p>
          </div>
        </div>

        <div className="p-4 rounded-2xl apple-sub-box text-xs space-y-1.5">
          <strong className="text-[var(--text-primary)] font-mono text-[10px] uppercase block">
            Mengapa Terdengar Aneh Bagi Native Speaker?
          </strong>
          <p className="text-[var(--text-secondary)] leading-relaxed">{activeTrap.linguisticExplanation}</p>
        </div>

        <div className="p-3.5 rounded-2xl apple-sub-box text-xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] text-[var(--text-tertiary)] uppercase font-semibold">
              Contoh Kalimat Baku:
            </span>
            <button
              type="button"
              onClick={() => playTextToSpeech(activeTrap.exampleSentence)}
              aria-label="Putar contoh kalimat"
              className="p-1.5 rounded-lg text-[var(--text-primary)] cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="font-serif text-[var(--text-primary)] italic">"{activeTrap.exampleSentence}"</p>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl apple-sub-box space-y-3">
          <span className="font-mono text-[10px] text-[var(--text-tertiary)] uppercase block font-semibold">
            Uji Pilihan Diksi Baku (Anti-Literal):
          </span>
          <p className="font-serif text-sm text-[var(--text-primary)]">"{activeTrap.drillQuestion}"</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {activeTrap.drillOptions.map((opt) => {
              const isSelected = trapSelected === opt;
              const isCorrect = opt === activeTrap.correctAnswer;

              let btnStyle = 'apple-card border-[var(--line)] text-[var(--text-primary)]';
              if (trapSelected) {
                if (isCorrect) {
                  btnStyle = 'bg-emerald-500/15 border-emerald-600 text-[var(--text-primary)] font-bold';
                } else if (isSelected && !isCorrect) {
                  btnStyle = 'bg-rose-500/15 border-rose-500 text-rose-700 dark:text-rose-300';
                } else {
                  btnStyle = 'opacity-45 apple-sub-box border-transparent text-[var(--text-tertiary)]';
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setTrapSelected(opt);
                    if (opt !== activeTrap.correctAnswer) {
                      recordMistakes([
                        {
                          id: `trap-${activeTrap.id}`,
                          sourceType: 'collocation',
                          question: activeTrap.drillQuestion,
                          options: activeTrap.drillOptions,
                          userAnswer: opt,
                          correctAnswer: activeTrap.correctAnswer,
                          explanation: activeTrap.drillExplanation,
                          ruleCategory: `L1 Trap · ${activeTrap.indonesianPhrase}`,
                        },
                      ]);
                    }
                  }}
                  disabled={trapSelected !== null}
                  className={clsx(
                    'p-3 rounded-xl border text-xs font-mono transition-all text-center min-h-[44px] cursor-pointer disabled:cursor-default',
                    btnStyle,
                  )}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        {trapSelected && (
          <div className="p-4 rounded-2xl apple-sub-box text-xs space-y-2.5">
            <span className="font-mono text-[10px] uppercase font-semibold text-[var(--text-primary)] block">
              Penjelasan Nalar Diksi:
            </span>
            <p className="text-[var(--text-secondary)] leading-relaxed">{activeTrap.drillExplanation}</p>
            {nextTrap && (
              <div className="flex justify-end pt-2 border-t border-[var(--line)]">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTrapId(nextTrap.id);
                    setTrapSelected(null);
                  }}
                  className="px-4 py-2 min-h-[40px] rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-mono font-bold cursor-pointer"
                >
                  Jebakan Berikutnya →
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header Hero */}
      <div className="apple-card rounded-3xl p-5 sm:p-7 shadow-xs space-y-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--line)] text-xs font-mono font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Academic Collocations List &amp; Anti-Literal Studio</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[var(--text-primary)]">
            Studio Kolokasi Baku &amp; Diksi On-Point
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            Pelajari 200+ frasa akademis alami, singkirkan terjemahan kata-per-kata Indonesia, dan kuasai preposisi terikat.
          </p>
        </div>

        <div className="chips-scroll pt-2 border-t border-[var(--line)]">
          {[
            { id: 'acl' as const, label: 'ACL Collocations' },
            { id: 'on-point' as const, label: 'On-Point Verbs' },
            { id: 'prep' as const, label: 'Dependent Prepositions' },
            { id: 'confusables' as const, label: 'Confusable Words' },
            { id: 'traps' as const, label: 'Anti-Literal Traps' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setCollocationSubTab(tab.id);
                setMobileDrillOpen(false);
              }}
              className={clsx(
                'px-3.5 py-2 min-h-[42px] rounded-xl text-xs font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer',
                collocationSubTab === tab.id
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-bold shadow-xs'
                  : 'apple-sub-box text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. ACL Collocations Tab */}
      {collocationSubTab === 'acl' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="col-span-1 lg:col-span-6 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[var(--text-tertiary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={collocationSearch}
                onChange={(e) => setCollocationSearch(e.target.value)}
                placeholder="Cari kolokasi atau arti bahasa Indonesia..."
                className="w-full pl-10 pr-4 py-2.5 text-base sm:text-sm apple-card rounded-2xl outline-none focus:border-[var(--accent)] text-[var(--text-primary)]"
              />
            </div>

            <div className="space-y-2.5 max-h-[680px] overflow-y-auto pr-1">
              {filteredAcl.map((col) => {
                const isSelected = activeCol.id === col.id;
                return (
                  <div
                    key={col.id}
                    className={clsx(
                      'w-full text-left p-4 sm:p-5 rounded-2xl border transition-all space-y-2.5',
                      isSelected
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-transparent shadow-sm'
                        : 'apple-card border-[var(--line)] text-[var(--text-primary)] hover:border-[var(--accent)]/50',
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={clsx(
                          'font-mono text-[10px] px-2.5 py-0.5 rounded-full font-semibold',
                          isSelected
                            ? 'bg-black/15 dark:bg-white/20 text-[var(--accent-ink)]'
                            : 'apple-sub-box text-[var(--text-primary)] border border-[var(--line)]',
                        )}
                      >
                        {col.type}
                      </span>
                      <button
                        type="button"
                        onClick={() => playTextToSpeech(col.collocation)}
                        aria-label={`Dengarkan ${col.collocation}`}
                        className="p-2 min-h-[38px] min-w-[38px] rounded-lg flex items-center justify-center opacity-85 hover:opacity-100 cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveCollocationId(col.id);
                        setCollocationQuizSelected(null);
                        openMobileDrillIfNarrow();
                      }}
                      className="w-full text-left space-y-1.5 cursor-pointer"
                    >
                      <h4 className="font-serif text-lg font-bold">{col.collocation}</h4>
                      <p className={clsx('text-xs line-clamp-1', isSelected ? 'opacity-85' : 'text-[var(--text-secondary)]')}>
                        {col.meaningId}
                      </p>
                      <div
                        className={clsx(
                          'p-3 rounded-xl text-[11px] font-mono leading-relaxed',
                          isSelected
                            ? 'bg-black/15 dark:bg-white/15'
                            : 'bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--line)]',
                        )}
                      >
                        {col.literalIndonesianWarning}
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-6 apple-card rounded-3xl p-6 sm:p-8 shadow-xs">
            {renderAclDrill()}
          </div>
        </div>
      )}

      {/* 2. On-Point Verbs Tab */}
      {collocationSubTab === 'on-point' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ON_POINT_VERBS_DATA.map((opv) => (
            <div key={opv.id} className="p-5 sm:p-6 rounded-3xl apple-card space-y-4 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--line)] px-2.5 py-0.5 rounded-full font-semibold">
                  {opv.partOfSpeech}
                </span>
                <button
                  type="button"
                  onClick={() => playTextToSpeech(opv.onPointVerb)}
                  aria-label={`Dengarkan ${opv.onPointVerb}`}
                  className="p-2 min-h-[40px] min-w-[40px] rounded-xl apple-sub-box text-[var(--text-primary)] flex items-center justify-center cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              <div>
                <h4 className="font-serif text-2xl font-bold text-[var(--text-primary)]">{opv.onPointVerb}</h4>
                <span className="font-mono text-xs text-[var(--text-tertiary)] block">{opv.ipa}</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/25 text-xs space-y-1">
                <span className="font-mono text-[10px] text-rose-700 dark:text-rose-300 uppercase block font-semibold">
                  Gantikan Frasa Kaku:
                </span>
                <p className="text-[var(--text-primary)] font-medium">❌ "{opv.indonesianClunkyPhrase}"</p>
                <p className="text-[11px] text-[var(--text-tertiary)] italic">({opv.clunkyEnglishWordy})</p>
              </div>

              <div className="p-3.5 rounded-2xl apple-sub-box text-xs space-y-1">
                <span className="font-mono text-[10px] text-[var(--text-tertiary)] uppercase block font-semibold">
                  Definisi &amp; Contoh Baku:
                </span>
                <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">{opv.formalDefinition}</p>
                <p className="font-serif text-[12px] text-[var(--text-primary)] italic pt-1 border-t border-[var(--line)]">
                  "{opv.exampleSentence}"
                </p>
              </div>

              {opv.antonymOrPair && (
                <div className="text-[11px] font-mono text-[var(--text-tertiary)]">
                  <strong>Pasangan / Antonim:</strong> {opv.antonymOrPair}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* 3. Dependent Prepositions Tab */}
      {collocationSubTab === 'prep' && (
        <div className="space-y-5 w-full">
          <div className="p-4 sm:p-5 rounded-3xl apple-card flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="chips-scroll">
              {(['all', 'Adjective', 'Verb', 'Noun'] as const).map((cat) => {
                const count =
                  cat === 'all'
                    ? DEPENDENT_PREPOSITIONS_DATA.length
                    : DEPENDENT_PREPOSITIONS_DATA.filter((p) => p.partOfSpeech === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setPrepCategoryFilter(cat)}
                    className={clsx('chip-pill flex items-center gap-1.5', prepCategoryFilter === cat && 'on')}
                  >
                    <span>{cat === 'all' ? 'Semua' : cat}</span>
                    <span className="opacity-75">({count})</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]" />
              <input
                type="text"
                value={prepSearchQuery}
                onChange={(e) => setPrepSearchQuery(e.target.value)}
                placeholder="Cari kata atau arti..."
                className="w-full pl-10 pr-4 py-2.5 apple-sub-box rounded-xl text-base sm:text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-2.5">
              <div className="flex items-center justify-between px-1">
                <span className="font-mono text-[11px] text-[var(--text-tertiary)] uppercase font-semibold">
                  Direktori Preposisi ({filteredPreps.length})
                </span>
                <span className="text-[11px] font-mono text-[var(--text-primary)]">Ketuk untuk latihan</span>
              </div>

              <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
                {filteredPreps.map((item) => {
                  const isSelected = item.id === activePrep.id;
                  return (
                    <div
                      key={item.id}
                      className={clsx(
                        'p-4 rounded-2xl border transition-all flex items-center justify-between gap-3',
                        isSelected
                          ? 'apple-card border-[var(--accent)] ring-1 ring-[var(--accent)]/30 shadow-sm'
                          : 'apple-card border-[var(--line)] hover:border-[var(--accent)]/50',
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setActivePrepId(item.id);
                          setPrepUserInput('');
                          setPrepFeedback(null);
                          openMobileDrillIfNarrow();
                        }}
                        className="space-y-1 flex-1 min-w-0 text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-serif font-bold text-sm text-[var(--text-primary)]">
                            {item.word}
                          </span>
                          <span className="font-mono text-[10px] px-2 py-0.5 rounded-md apple-sub-box text-[var(--text-tertiary)]">
                            {item.partOfSpeech}
                          </span>
                        </div>
                        <p className="text-xs text-[var(--text-secondary)] truncate">{item.meaningId}</p>
                      </button>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--line)]">
                          + {item.requiredPreposition}
                        </span>
                        <button
                          type="button"
                          onClick={() => playTextToSpeech(`${item.word} ${item.requiredPreposition}`)}
                          aria-label={`Dengarkan ${item.word} ${item.requiredPreposition}`}
                          className="p-2 min-h-[40px] min-w-[40px] rounded-lg apple-sub-box text-[var(--text-primary)] flex items-center justify-center cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="hidden lg:block lg:col-span-7 lg:sticky lg:top-6 p-6 sm:p-8 rounded-3xl apple-card">
              {renderPrepDrill()}
            </div>
          </div>
        </div>
      )}

      {/* 4. Confusable Words Tab */}
      {collocationSubTab === 'confusables' && (
        <div className="max-w-3xl mx-auto w-full">
          {(() => {
            const cw = CONFUSABLE_WORDS_DATA[activeConfusableIndex] || CONFUSABLE_WORDS_DATA[0];
            return (
              <div className="p-5 sm:p-8 rounded-3xl apple-card space-y-6 shadow-xs">
                <div className="flex items-center justify-between pb-3 border-b border-[var(--line)]">
                  <h3 className="font-serif text-2xl font-bold text-[var(--text-primary)]">
                    {cw.wordA} <span className="text-[var(--text-tertiary)]">vs</span> {cw.wordB}
                  </h3>
                  <span className="font-mono text-xs text-[var(--text-tertiary)]">
                    {activeConfusableIndex + 1} / {CONFUSABLE_WORDS_DATA.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-5 rounded-2xl apple-sub-box space-y-2">
                    <span className="font-mono text-xs font-bold text-[var(--text-primary)] block">
                      {cw.wordA} ({cw.posA})
                    </span>
                    <p className="text-[var(--text-secondary)]">{cw.definitionA}</p>
                    <p className="font-serif text-[12px] text-[var(--text-primary)] italic pt-2 border-t border-[var(--line)]">
                      "{cw.exampleA}"
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl apple-sub-box space-y-2">
                    <span className="font-mono text-xs font-bold text-[var(--text-primary)] block">
                      {cw.wordB} ({cw.posB})
                    </span>
                    <p className="text-[var(--text-secondary)]">{cw.definitionB}</p>
                    <p className="font-serif text-[12px] text-[var(--text-primary)] italic pt-2 border-t border-[var(--line)]">
                      "{cw.exampleB}"
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[var(--ctrl)] border border-[var(--line)] text-xs font-mono text-[var(--text-primary)]">
                  <strong>Trik Memori Diagnostik:</strong> {cw.diagnosticTrick}
                </div>

                <div className="p-5 rounded-2xl apple-sub-box space-y-3">
                  <span className="font-mono text-[10px] text-[var(--text-tertiary)] uppercase block font-semibold">
                    Uji Ketepatan Penggunaan dalam Kalimat:
                  </span>
                  <p className="font-serif text-base text-[var(--text-primary)]">"{cw.quizQuestion}"</p>

                  <div className="grid grid-cols-2 gap-3">
                    {cw.quizOptions.map((opt) => {
                      const isSelected = confusableSelected === opt;
                      const isCorrect = opt === cw.correctWord;

                      let btnStyle = 'apple-card border-[var(--line)] text-[var(--text-primary)]';
                      if (confusableSelected) {
                        if (isCorrect) {
                          btnStyle = 'bg-emerald-500/15 border-emerald-600 text-[var(--text-primary)] font-bold';
                        } else if (isSelected && !isCorrect) {
                          btnStyle = 'bg-rose-500/15 border-rose-500 text-rose-700 dark:text-rose-300';
                        } else {
                          btnStyle = 'opacity-45 apple-sub-box border-transparent text-[var(--text-tertiary)]';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            setConfusableSelected(opt);
                            if (opt !== cw.correctWord) {
                              recordMistakes([
                                {
                                  id: `confusable-${cw.id}`,
                                  sourceType: 'collocation',
                                  question: cw.quizQuestion,
                                  options: cw.quizOptions,
                                  userAnswer: opt,
                                  correctAnswer: cw.correctWord,
                                  explanation: `Kata yang tepat adalah "${cw.correctWord}". Perbedaan: ${cw.diagnosticTrick}`,
                                  ruleCategory: `Confusables · ${cw.wordA} vs ${cw.wordB}`,
                                },
                              ]);
                            }
                          }}
                          disabled={confusableSelected !== null}
                          className={clsx(
                            'p-3.5 min-h-[44px] rounded-xl border text-xs font-mono transition-all text-center cursor-pointer disabled:cursor-default',
                            btnStyle,
                          )}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveConfusableIndex((prev) => Math.max(0, prev - 1));
                      setConfusableSelected(null);
                    }}
                    disabled={activeConfusableIndex === 0}
                    className="px-4 py-2.5 min-h-[44px] rounded-xl apple-sub-box border border-[var(--line)] text-xs font-mono text-[var(--text-primary)] disabled:opacity-35 cursor-pointer"
                  >
                    ← Sebelumnya
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveConfusableIndex((prev) => Math.min(CONFUSABLE_WORDS_DATA.length - 1, prev + 1));
                      setConfusableSelected(null);
                    }}
                    disabled={activeConfusableIndex === CONFUSABLE_WORDS_DATA.length - 1}
                    className="px-4 py-2.5 min-h-[44px] rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-mono font-bold disabled:opacity-35 cursor-pointer"
                  >
                    Selanjutnya →
                  </button>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* 5. Anti-Literal L1 Traps Tab */}
      {collocationSubTab === 'traps' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="col-span-1 lg:col-span-6 space-y-3">
            <div className="p-4 sm:p-5 rounded-2xl bg-[var(--ctrl)] border border-[var(--line)] text-xs space-y-1">
              <div className="flex items-center gap-2 text-[var(--text-primary)] font-mono text-[11px] uppercase font-semibold">
                <ShieldAlert className="w-4 h-4" />
                <span>Bahaya L1 Interference (Terjemahan Mentah Indonesia)</span>
              </div>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                Metafora Indonesia ("cuci mata", "tidak enak hati", "makan korban") terdengar kaku jika diterjemahkan harfiah. Ketuk kartu untuk bedah &amp; latihan.
              </p>
            </div>

            <div className="space-y-2.5 max-h-[680px] overflow-y-auto pr-1">
              {DIRECT_TRANSLATION_TRAPS_DATA.map((trap) => {
                const isSelected = activeTrap.id === trap.id;
                return (
                  <button
                    key={trap.id}
                    type="button"
                    onClick={() => {
                      setActiveTrapId(trap.id);
                      setTrapSelected(null);
                      openMobileDrillIfNarrow();
                    }}
                    className={clsx(
                      'w-full text-left p-4 sm:p-5 rounded-2xl border transition-all space-y-3 cursor-pointer',
                      isSelected
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-transparent shadow-sm'
                        : 'apple-card border-[var(--line)] text-[var(--text-primary)] hover:border-[var(--accent)]/50',
                    )}
                  >
                    <span
                      className={clsx(
                        'font-mono text-[10px] px-2.5 py-0.5 rounded-full font-semibold inline-block',
                        isSelected
                          ? 'bg-black/15 dark:bg-white/20 text-[var(--accent-ink)]'
                          : 'apple-sub-box text-[var(--text-primary)] border border-[var(--line)]',
                      )}
                    >
                      {trap.registerCategory}
                    </span>

                    <h4 className="font-serif text-base font-bold">{trap.indonesianPhrase}</h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div
                        className={clsx(
                          'p-2.5 rounded-xl border',
                          isSelected
                            ? 'bg-black/15 border-white/20'
                            : 'bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300',
                        )}
                      >
                        <span className="font-mono text-[10px] uppercase block font-semibold opacity-80">Kaku:</span>
                        <span className="line-through font-mono">{trap.literalClunkyEnglish}</span>
                      </div>
                      <div
                        className={clsx(
                          'p-2.5 rounded-xl border',
                          isSelected
                            ? 'bg-black/20 border-white/25'
                            : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300',
                        )}
                      >
                        <span className="font-mono text-[10px] uppercase block font-semibold opacity-80">Native:</span>
                        <span className="font-semibold font-mono">{trap.onPointNativeEnglish}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-6 apple-card rounded-3xl p-6 sm:p-8 shadow-xs">
            {renderTrapDrill()}
          </div>
        </div>
      )}

      {/* Mobile Interactive Drill Bottom Sheet */}
      {mobileDrillOpen && (collocationSubTab === 'acl' || collocationSubTab === 'prep' || collocationSubTab === 'traps') && (
        <SheetPortal>
          <div
            className="shade"
            onClick={() => setMobileDrillOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Latihan Kolokasi Interaktif"
          >
            <div className="sheet" onClick={(e) => e.stopPropagation()} style={{ maxHeight: '86vh', overflowY: 'auto' }}>
              <div className="sheet-handle" aria-hidden="true" />
              <div className="flex justify-end mb-2">
                <button
                  type="button"
                  className="sf round"
                  aria-label="Tutup panel latihan"
                  onClick={() => setMobileDrillOpen(false)}
                >
                  <X className="i" />
                </button>
              </div>
              {collocationSubTab === 'acl' && renderAclDrill()}
              {collocationSubTab === 'prep' && renderPrepDrill()}
              {collocationSubTab === 'traps' && renderTrapDrill()}
            </div>
          </div>
        </SheetPortal>
      )}
    </div>
  );
}
