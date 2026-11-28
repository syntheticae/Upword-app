import React, { useState, useMemo } from 'react';
import { Search, Volume2, Eye, EyeOff } from 'lucide-react';
import {
  TENSES_MASTER_DATA,
  IRREGULAR_VERBS_DATA,
  NOUN_TAXONOMY_DATA,
  PUNCTUATION_GUIDE_DATA,
  HAVE_HAS_HAD_MASTER_DATA,
  XRAY_SENTENCES_DATA,
} from '@/data/upword-matrices';
import { playTextToSpeech } from '@/services/speech';
import { clsx } from 'clsx';

type MatrixTab = 'tenses' | 'irregular' | 'nouns' | 'punctuation' | 'have-has-had' | 'xray';

export function MatricesView() {
  const [activeTab, setActiveTab] = useState<MatrixTab>('tenses');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTenseDimension, setSelectedTenseDimension] = useState<'all' | 'Present' | 'Past' | 'Future'>('all');
  const [selectedVerbPattern, setSelectedVerbPattern] = useState<'all' | 'A-B-C' | 'A-B-B' | 'A-B-A' | 'A-A-A'>('all');
  const [hideVerbForms, setHideVerbForms] = useState<boolean>(false);
  const [revealedVerbs, setRevealedVerbs] = useState<Record<string, boolean>>({});

  const filteredTenses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TENSES_MASTER_DATA.filter((t) => {
      const matchDim = selectedTenseDimension === 'all' || t.timeDimension === selectedTenseDimension;
      const matchSearch =
        !q ||
        t.tenseName.toLowerCase().includes(q) ||
        t.positiveFormula.toLowerCase().includes(q) ||
        t.academicExample.toLowerCase().includes(q);
      return matchDim && matchSearch;
    });
  }, [selectedTenseDimension, searchQuery]);

  const filteredVerbs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return IRREGULAR_VERBS_DATA.filter((v) => {
      const matchPat = selectedVerbPattern === 'all' || v.pattern === selectedVerbPattern;
      const matchSearch =
        !q ||
        v.v1.toLowerCase().includes(q) ||
        v.v2.toLowerCase().includes(q) ||
        v.v3.toLowerCase().includes(q) ||
        v.meaningId.toLowerCase().includes(q);
      return matchPat && matchSearch;
    });
  }, [selectedVerbPattern, searchQuery]);

  const filteredNouns = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return NOUN_TAXONOMY_DATA.filter((n) => {
      if (!q) return true;
      return (
        n.singularForm.toLowerCase().includes(q) ||
        n.meaningId.toLowerCase().includes(q) ||
        n.category.toLowerCase().includes(q)
      );
    });
  }, [searchQuery]);

  const toggleRevealVerb = (id: string) => {
    setRevealedVerbs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Navigation Tabs Header */}
      <div className="p-5 sm:p-6 rounded-3xl apple-card space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)]" />
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
            Rujukan Komprehensif
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-[var(--text-primary)]">
          Matriks &amp; Taksonomi Kaidah Bahasa Inggris
        </h2>

        <div className="chips-scroll pt-1">
          {[
            { id: 'tenses', label: '16 Tenses' },
            { id: 'irregular', label: 'Irregular Verbs' },
            { id: 'nouns', label: 'Taksonomi Nomina' },
            { id: 'punctuation', label: 'Tanda Baca' },
            { id: 'have-has-had', label: 'Have / Has / Had' },
            { id: 'xray', label: 'Bedah X-Ray' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id as MatrixTab);
                setSearchQuery('');
              }}
              className={clsx(
                'px-3.5 py-2 min-h-[42px] rounded-xl text-xs font-mono font-bold transition-all shrink-0 cursor-pointer',
                activeTab === tab.id
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)] shadow-xs'
                  : 'apple-sub-box text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab 1: 16 Tenses Master Matrix */}
      {activeTab === 'tenses' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl apple-card flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
            <div className="chips-scroll">
              {(['all', 'Present', 'Past', 'Future'] as const).map((dim) => (
                <button
                  key={dim}
                  type="button"
                  onClick={() => setSelectedTenseDimension(dim)}
                  className={clsx('chip-pill', selectedTenseDimension === dim && 'on')}
                >
                  {dim === 'all' ? 'Semua Dimensi' : dim}
                </button>
              ))}
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari rumus atau tenses..."
                className="w-full pl-9 pr-3 py-2 rounded-xl apple-sub-box text-base sm:text-xs text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredTenses.map((t) => (
              <div
                key={t.id}
                className="p-5 sm:p-6 rounded-3xl apple-card space-y-3.5 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-[var(--line)]">
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md bg-[var(--ctrl)] text-[var(--text-primary)]">
                      {t.timeDimension} · {t.aspect}
                    </span>
                    <button
                      type="button"
                      onClick={() => playTextToSpeech(t.academicExample)}
                      aria-label={`Dengarkan contoh ${t.tenseName}`}
                      className="p-2 min-h-[40px] min-w-[40px] rounded-xl apple-sub-box text-[var(--text-primary)] flex items-center justify-center cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  <h3 className="text-lg font-serif font-bold text-[var(--text-primary)]">
                    {t.tenseName}
                  </h3>

                  <div className="p-3 rounded-xl apple-sub-box font-mono text-xs space-y-1">
                    <div>
                      <span className="text-emerald-700 dark:text-emerald-400 font-bold">(+)</span>{' '}
                      <span className="text-[var(--text-primary)]">{t.positiveFormula}</span>
                    </div>
                    <div>
                      <span className="text-rose-600 dark:text-rose-400 font-bold">(-)</span>{' '}
                      <span className="text-[var(--text-primary)]">{t.negativeFormula}</span>
                    </div>
                    <div>
                      <span className="text-amber-600 dark:text-amber-400 font-bold">(?)</span>{' '}
                      <span className="text-[var(--text-primary)]">{t.questionFormula}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {t.timeMarkers.map((m, mIdx) => (
                      <span
                        key={mIdx}
                        className="text-[11px] font-mono px-2 py-0.5 rounded-md apple-sub-box text-[var(--text-secondary)]"
                      >
                        {m}
                      </span>
                    ))}
                  </div>

                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {t.mentalModelLogic}
                  </p>

                  <div className="p-3.5 rounded-xl bg-[var(--ctrl)] border border-[var(--line)] text-xs space-y-1">
                    <span className="font-mono text-[10px] uppercase font-bold text-[var(--text-tertiary)] block">
                      Contoh Kalimat Akademik:
                    </span>
                    <p className="font-medium text-[var(--text-primary)]">"{t.academicExample}"</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Irregular Verbs (Mobile Cards + Desktop Table + Active Recall Hide Toggle) */}
      {activeTab === 'irregular' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl apple-card space-y-3 text-xs font-mono">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="chips-scroll">
                {(['all', 'A-B-C', 'A-B-B', 'A-B-A', 'A-A-A'] as const).map((pat) => (
                  <button
                    key={pat}
                    type="button"
                    onClick={() => setSelectedVerbPattern(pat)}
                    className={clsx('chip-pill', selectedVerbPattern === pat && 'on')}
                  >
                    {pat === 'all' ? 'Semua Pola' : pat}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  setHideVerbForms((h) => !h);
                  setRevealedVerbs({});
                }}
                className={clsx(
                  'px-3.5 py-2 min-h-[42px] rounded-xl text-xs font-mono font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer',
                  hideVerbForms
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'apple-sub-box border border-[var(--line)] text-[var(--text-primary)]',
                )}
              >
                {hideVerbForms ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                <span>{hideVerbForms ? 'Tampilkan Semua V2/V3' : 'Sembunyikan V2/V3 (Tes Hafalan)'}</span>
              </button>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari kata kerja V1, V2, V3 atau arti..."
                className="w-full pl-9 pr-3 py-2.5 rounded-xl apple-sub-box text-base sm:text-xs text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
              />
            </div>
          </div>

          {/* Mobile Compact Liquid Glass Cards (<640px) */}
          <div className="grid grid-cols-1 gap-3 sm:hidden">
            {filteredVerbs.map((v) => {
              const hidden = hideVerbForms && !revealedVerbs[v.id];
              return (
                <div key={v.id} className="p-4 rounded-2xl apple-card space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-serif text-lg font-bold text-[var(--text-primary)]">{v.v1}</span>
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[var(--ctrl)] text-[var(--text-primary)] font-bold">
                        {v.pattern}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => playTextToSpeech(`${v.v1}, ${v.v2}, ${v.v3}`)}
                      aria-label={`Dengarkan ${v.v1}`}
                      className="p-2 min-h-[40px] min-w-[40px] rounded-xl apple-sub-box text-[var(--text-primary)] flex items-center justify-center cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs text-[var(--text-secondary)]">{v.meaningId}</p>

                  {hidden ? (
                    <button
                      type="button"
                      onClick={() => toggleRevealVerb(v.id)}
                      className="w-full py-2.5 min-h-[42px] rounded-xl apple-sub-box border border-dashed border-[var(--line)] text-xs font-mono font-bold text-[var(--text-primary)] cursor-pointer"
                    >
                      Ketuk untuk cek V2 &amp; V3
                    </button>
                  ) : (
                    <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                      <div className="p-2.5 rounded-xl apple-sub-box">
                        <span className="text-[10px] text-[var(--text-tertiary)] block">V2 (Past)</span>
                        <strong className="text-[var(--text-primary)]">{v.v2}</strong>
                      </div>
                      <div className="p-2.5 rounded-xl apple-sub-box">
                        <span className="text-[10px] text-[var(--text-tertiary)] block">V3 (Participle)</span>
                        <strong className="text-[var(--text-primary)]">{v.v3}</strong>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Tablet/Desktop Table (>=640px) */}
          <div className="hidden sm:block overflow-x-auto rounded-3xl apple-card">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b border-[var(--line)] apple-sub-box text-[var(--text-tertiary)]">
                  <th className="p-3.5 sm:p-4 font-bold">V1 (Base)</th>
                  <th className="p-3.5 sm:p-4 font-bold">V2 (Past Simple)</th>
                  <th className="p-3.5 sm:p-4 font-bold">V3 (Past Participle)</th>
                  <th className="p-3.5 sm:p-4 font-bold">Pola</th>
                  <th className="p-3.5 sm:p-4 font-bold">Makna</th>
                  <th className="p-3.5 sm:p-4 text-right font-bold">Audio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]">
                {filteredVerbs.map((v) => {
                  const hidden = hideVerbForms && !revealedVerbs[v.id];
                  return (
                    <tr key={v.id} className="hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                      <td className="p-3.5 sm:p-4 font-bold text-[var(--text-primary)]">
                        {v.v1}{' '}
                        <span className="text-[10px] text-[var(--text-tertiary)] font-normal">{v.ipaV1}</span>
                      </td>
                      <td className="p-3.5 sm:p-4 text-[var(--text-primary)] font-medium">
                        {hidden ? (
                          <button
                            type="button"
                            onClick={() => toggleRevealVerb(v.id)}
                            className="px-2.5 py-1 rounded-lg apple-sub-box text-[11px] font-bold cursor-pointer"
                          >
                            Buka V2
                          </button>
                        ) : (
                          <>
                            {v.v2}{' '}
                            <span className="text-[10px] text-[var(--text-tertiary)] font-normal">{v.ipaV2}</span>
                          </>
                        )}
                      </td>
                      <td className="p-3.5 sm:p-4 text-[var(--text-primary)] font-medium">
                        {hidden ? (
                          <button
                            type="button"
                            onClick={() => toggleRevealVerb(v.id)}
                            className="px-2.5 py-1 rounded-lg apple-sub-box text-[11px] font-bold cursor-pointer"
                          >
                            Buka V3
                          </button>
                        ) : (
                          <>
                            {v.v3}{' '}
                            <span className="text-[10px] text-[var(--text-tertiary)] font-normal">{v.ipaV3}</span>
                          </>
                        )}
                      </td>
                      <td className="p-3.5 sm:p-4">
                        <span className="px-2 py-0.5 rounded bg-[var(--ctrl)] text-[10px] font-bold text-[var(--text-primary)]">
                          {v.pattern}
                        </span>
                      </td>
                      <td className="p-3.5 sm:p-4 text-[var(--text-secondary)]">{v.meaningId}</td>
                      <td className="p-3.5 sm:p-4 text-right">
                        <button
                          type="button"
                          onClick={() => playTextToSpeech(`${v.v1}, ${v.v2}, ${v.v3}`)}
                          aria-label={`Dengarkan ${v.v1}`}
                          className="p-2 rounded-lg text-[var(--text-tertiary)] hover:text-[var(--text-primary)] cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Nouns Taxonomy (Now with Search Bar!) */}
      {activeTab === 'nouns' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl apple-card">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari kata benda, kategori, atau arti..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl apple-sub-box text-base sm:text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredNouns.map((n) => (
              <div key={n.id} className="p-5 sm:p-6 rounded-3xl apple-card space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-[var(--line)]">
                  <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-md bg-[var(--ctrl)] text-[var(--text-primary)]">
                    {n.category}
                  </span>
                  <span className="text-xs font-mono text-[var(--text-tertiary)] font-medium">{n.meaningId}</span>
                </div>
                <h4 className="text-lg font-serif font-bold text-[var(--text-primary)]">
                  {n.singularForm} {n.pluralForm ? `→ ${n.pluralForm}` : ''}
                </h4>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{n.ruleExplanation}</p>
                <div className="p-3 rounded-xl apple-sub-box text-xs font-mono text-[var(--text-primary)]">
                  Contoh: "{n.exampleSentence}"
                </div>
                {n.commonPitfall && (
                  <p className="text-[11px] text-rose-700 dark:text-rose-400 font-mono font-medium">
                    ⚠️ Jebakan Umum: {n.commonPitfall}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Punctuation Guide */}
      {activeTab === 'punctuation' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PUNCTUATION_GUIDE_DATA.map((p) => (
            <div key={p.id} className="p-5 sm:p-6 rounded-3xl apple-card space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[var(--line)]">
                <span className="text-xl font-mono font-bold text-[var(--text-primary)]">{p.symbol}</span>
                <span className="text-xs font-mono font-semibold text-[var(--text-secondary)]">{p.markName}</span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed font-medium">
                {p.primaryRule}
              </p>
              <div className="p-3 rounded-xl apple-sub-box text-xs font-mono text-[var(--text-primary)]">
                Contoh Baku: "{p.correctExample}"
              </div>
              <p className="text-[11px] text-[var(--text-tertiary)]">Kaidah: {p.linguisticReason}</p>
            </div>
          ))}
        </div>
      )}

      {/* Tab 5: Have vs Has vs Had */}
      {activeTab === 'have-has-had' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {HAVE_HAS_HAD_MASTER_DATA.map((item) => (
            <div key={item.id} className="p-5 rounded-3xl apple-card space-y-3">
              <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-[var(--ctrl)] text-[var(--text-primary)] inline-block">
                {item.role}
              </span>
              <h4 className="text-base font-serif font-bold text-[var(--text-primary)]">{item.title}</h4>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{item.explanation}</p>
              <div className="p-3 rounded-xl apple-sub-box text-xs font-mono text-[var(--text-primary)]">
                "{item.correctExample}"
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 6: Syntactic X-Ray */}
      {activeTab === 'xray' && (
        <div className="space-y-6">
          {XRAY_SENTENCES_DATA.map((xray) => (
            <div key={xray.id} className="p-5 sm:p-7 rounded-3xl apple-card space-y-5">
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-md bg-[var(--ctrl)] text-[var(--text-primary)] inline-block">
                  Bedah Struktur Sintaksis Kompleks
                </span>
                <h3 className="text-lg sm:text-xl font-serif font-bold text-[var(--text-primary)]">
                  {xray.title}
                </h3>
                <p className="text-sm font-mono text-[var(--text-primary)] p-4 rounded-2xl apple-sub-box leading-relaxed">
                  "{xray.fullSentence}"
                </p>
                <p className="text-xs text-[var(--text-secondary)] italic">
                  Terjemahan: {xray.translation}
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <span className="text-xs font-mono uppercase tracking-wider font-bold text-[var(--text-tertiary)] block">
                  Pembedahan Klausul &amp; Frasa:
                </span>
                <div className="space-y-2">
                  {xray.breakdown.map((b, bIdx) => (
                    <div
                      key={bIdx}
                      className={clsx(
                        'p-3.5 rounded-xl border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2',
                        b.colorKey,
                      )}
                    >
                      <div>
                        <span className="font-mono font-bold block sm:inline mr-2">[{b.role}]</span>
                        <span className="font-semibold">"{b.text}"</span>
                      </div>
                      <span className="text-[11px] opacity-90 sm:text-right font-medium">{b.explanation}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
