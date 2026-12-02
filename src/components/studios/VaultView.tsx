import React, { useState, useEffect, useMemo } from 'react';
import {
  BarChart2,
  Bookmark,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  Check,
  Clock,
  Trash2,
  Play,
  StickyNote,
} from 'lucide-react';
import {
  ERROR_TAG_META,
  MISTAKES_UPDATED_EVENT,
  advanceMistakeReview,
  clearMistakeVault,
  getMistakeItems,
  getTopErrorTags,
  inferErrorTagFromCategory,
  removeMistakeItem,
  saveMistakeNote,
  toggleQuestionBookmark,
  type ErrorTagId,
  type UnifiedMistakeItem,
} from '@/lib/mistakeBankService';
import { isLocalDateDueOrPast } from '@/lib/dateUtils';
import { ConfirmSheetModal } from '@/components/ConfirmSheetModal';
import type { QuizSessionConfig } from '@/types';
import { clsx } from 'clsx';

export interface VaultViewProps {
  onStartMistakeDrill?: (config: QuizSessionConfig) => void;
  initialErrorTag?: ErrorTagId | null;
  onClearInitialErrorTag?: () => void;
}

const SOURCE_LABELS: Record<UnifiedMistakeItem['sourceType'], string> = {
  quiz: 'Kuis',
  module: 'Modul Inti',
  doctor: 'Bedah Kalimat',
  ielts: 'IELTS Reading',
  collocation: 'Kolokasi & Diksi',
  mock: 'Simulasi CBT',
  diagnostic: 'Diagnostik CEFR',
  lesson: 'Latihan Jalur',
};

function getItemErrorTag(item: UnifiedMistakeItem): ErrorTagId | undefined {
  return item.errorTag ?? inferErrorTagFromCategory(item.ruleCategory);
}

export function VaultView({
  onStartMistakeDrill,
  initialErrorTag = null,
  onClearInitialErrorTag,
}: VaultViewProps) {
  const [items, setItems] = useState<UnifiedMistakeItem[]>(() => getMistakeItems());
  const [filterMode, setFilterMode] = useState<'all' | 'due' | 'bookmarked'>('all');
  const [selectedErrorTag, setSelectedErrorTag] = useState<ErrorTagId | null>(
    initialErrorTag ?? null,
  );
  const [vaultReQuizId, setVaultReQuizId] = useState<string | null>(null);
  const [vaultReQuizAnswer, setVaultReQuizAnswer] = useState<string>('');
  const [vaultReQuizFeedback, setVaultReQuizFeedback] = useState<{
    isCorrect: boolean;
    graduated: boolean;
    nextStage: number;
  } | null>(null);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState<string>('');
  const [confirmClearOpen, setConfirmClearOpen] = useState<boolean>(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => setItems(getMistakeItems());
    sync();
    window.addEventListener(MISTAKES_UPDATED_EVENT, sync);
    return () => window.removeEventListener(MISTAKES_UPDATED_EVENT, sync);
  }, []);

  useEffect(() => {
    setSelectedErrorTag(initialErrorTag ?? null);
  }, [initialErrorTag]);

  const mistakeItems = useMemo(() => items.filter((m) => m.isMistake), [items]);
  const dueItems = useMemo(
    () => mistakeItems.filter((m) => isLocalDateDueOrPast(m.nextReviewAt)),
    [mistakeItems],
  );
  const bookmarkedItems = useMemo(() => items.filter((m) => m.isBookmarked), [items]);

  const tagChips = useMemo(() => {
    const ranked = getTopErrorTags(items, 14);
    if (!selectedErrorTag || ranked.some((t) => t.tag === selectedErrorTag)) {
      return ranked;
    }
    const meta = ERROR_TAG_META[selectedErrorTag];
    const matching = mistakeItems.filter((m) => getItemErrorTag(m) === selectedErrorTag);
    const matchingDue = dueItems.filter((m) => getItemErrorTag(m) === selectedErrorTag);
    return [
      ...ranked,
      {
        tag: selectedErrorTag,
        label: meta.label,
        shortLabel: meta.shortLabel,
        count: matching.reduce((sum, m) => sum + Math.max(1, Number(m.wrongCount) || 1), 0),
        dueCount: matchingDue.length,
        recommendedModuleId: meta.recommendedModuleId,
      },
    ];
  }, [items, selectedErrorTag, mistakeItems, dueItems]);

  useEffect(() => {
    if (!selectedErrorTag) return;
    const hasDue = dueItems.some((m) => getItemErrorTag(m) === selectedErrorTag);
    const hasAny = items.some((m) => getItemErrorTag(m) === selectedErrorTag);
    if (filterMode === 'due' && !hasDue && hasAny) {
      setFilterMode('all');
    }
  }, [selectedErrorTag, dueItems, items, filterMode]);

  const handleSelectErrorTag = (tag: ErrorTagId | null) => {
    setSelectedErrorTag(tag);
    if (tag === null) {
      onClearInitialErrorTag?.();
      return;
    }
    const hasDue = dueItems.some((m) => getItemErrorTag(m) === tag);
    const hasAny = items.some((m) => getItemErrorTag(m) === tag);
    if (filterMode === 'due' && !hasDue && hasAny) {
      setFilterMode('all');
    }
  };

  const filteredItems = useMemo(() => {
    const base =
      filterMode === 'due' ? dueItems : filterMode === 'bookmarked' ? bookmarkedItems : items;
    if (!selectedErrorTag) return base;
    return base.filter((m) => getItemErrorTag(m) === selectedErrorTag);
  }, [bookmarkedItems, dueItems, filterMode, items, selectedErrorTag]);

  // Distribution buckets across 4 distinct color families
  const stats = useMemo(() => {
    const total = mistakeItems.length;
    const grammarCount = mistakeItems.filter((m) =>
      m.sourceType === 'quiz' || m.sourceType === 'module' || m.sourceType === 'lesson',
    ).length;
    const collocationCount = mistakeItems.filter((m) => m.sourceType === 'collocation').length;
    const examCount = mistakeItems.filter((m) =>
      m.sourceType === 'ielts' || m.sourceType === 'mock' || m.sourceType === 'diagnostic',
    ).length;
    const syntaxCount = mistakeItems.filter((m) => m.sourceType === 'doctor').length;

    return {
      total,
      grammarCount,
      collocationCount,
      examCount,
      syntaxCount,
      grammarPct: total > 0 ? Math.round((grammarCount / total) * 100) : 0,
      collocationPct: total > 0 ? Math.round((collocationCount / total) * 100) : 0,
      examPct: total > 0 ? Math.round((examCount / total) * 100) : 0,
      syntaxPct: total > 0 ? Math.round((syntaxCount / total) * 100) : 0,
    };
  }, [mistakeItems]);

  const drillableItems = useMemo(() => {
    const scopedDue = selectedErrorTag
      ? dueItems.filter((m) => getItemErrorTag(m) === selectedErrorTag)
      : dueItems;
    const scopedAll = selectedErrorTag
      ? mistakeItems.filter((m) => getItemErrorTag(m) === selectedErrorTag)
      : mistakeItems;
    const dueWithOptions = scopedDue.filter((m) => Array.isArray(m.options) && m.options.length >= 2);
    if (dueWithOptions.length > 0) return dueWithOptions;
    return scopedAll.filter((m) => Array.isArray(m.options) && m.options.length >= 2);
  }, [dueItems, mistakeItems, selectedErrorTag]);

  const handleLaunchDrill = () => {
    if (!onStartMistakeDrill || drillableItems.length === 0) return;
    const selected = drillableItems.slice(0, 10);
    const activeTagMeta = selectedErrorTag ? ERROR_TAG_META[selectedErrorTag] : null;
    onStartMistakeDrill({
      source: 'exercise',
      title: activeTagMeta
        ? `Drill ${activeTagMeta.shortLabel} (${selected.length} Soal)`
        : `Drill Mistake Review (${selected.length} Soal)`,
      category: activeTagMeta
        ? `Mistake Review · ${activeTagMeta.shortLabel}`
        : 'Mistake Review SRS',
      timeLimitMinutes: Math.max(5, selected.length * 2),
      isMistakeDrill: true,
      errorTagFilter: selectedErrorTag || undefined,
      questions: selected.map((m) => ({
        id: m.id,
        question: m.question,
        options: m.options || [m.correctAnswer],
        correctAnswer: m.correctAnswer,
        explanation: m.explanation,
        category: m.ruleCategory,
        errorTag: getItemErrorTag(m),
      })),
    });
  };

  const handleCheckReQuiz = (item: UnifiedMistakeItem, userAnswer: string) => {
    const normalize = (s: string) => s.trim().toLowerCase().replace(/[.\s]+/g, ' ');
    const isMatch = normalize(userAnswer) === normalize(item.correctAnswer);
    const outcome = advanceMistakeReview(item.id, isMatch, true);
    setItems(outcome.items);
    setVaultReQuizFeedback({
      isCorrect: isMatch,
      graduated: outcome.graduated,
      nextStage: outcome.nextStage,
    });
  };

  const handleSaveNote = (id: string) => {
    setItems(saveMistakeNote(id, noteDraft));
    setEditingNoteId(null);
    setNoteDraft('');
  };

  return (
    <div className="space-y-4 max-w-5xl mx-auto pb-8">
      {/* Compact Top Action Strip */}
      <div className="apple-card rounded-3xl p-4 sm:p-5 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <span className="eyebrow block">SRS 5-Tahap · {dueItems.length} Jatuh Tempo</span>
            <p className="text-xs text-[var(--text-secondary)] m-0 leading-relaxed">
              Kesalahan dari Exercises, Modul Roadmap, Grammar Doctor, &amp; Assessment otomatis terkumpul di sini.
            </p>
          </div>
          {mistakeItems.length > 0 && (
            <button
              type="button"
              onClick={() => setConfirmClearOpen(true)}
              className="px-3 min-h-[38px] rounded-full apple-sub-box text-xs font-bold inline-flex items-center gap-1 shrink-0"
              style={{
                color: 'var(--bad)',
                borderColor: 'var(--ao-error-border)',
              }}
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Hapus</span>
            </button>
          )}
        </div>

        {onStartMistakeDrill && drillableItems.length > 0 && (
          <button
            type="button"
            onClick={handleLaunchDrill}
            className="w-full min-h-[46px] px-4 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center justify-center gap-2 shadow-xs"
          >
            <Play className="w-3.5 h-3.5" />
            <span>
              Latih Ulang {Math.min(10, drillableItems.length)} Soal
              {selectedErrorTag ? ` · ${ERROR_TAG_META[selectedErrorTag].shortLabel}` : ' Sekarang'}
            </span>
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="p-10 text-center apple-card rounded-3xl border border-[var(--line)] space-y-3 shadow-xs">
          <div
            className="w-12 h-12 rounded-2xl mx-auto flex items-center justify-center border border-[var(--line)]"
            style={{ background: 'var(--ctrl)', color: 'var(--ink)' }}
          >
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-[var(--text-primary)]">Mistake Review Bersih!</h3>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-md mx-auto leading-relaxed">
            Belum ada soal keliru atau bookmark tersimpan. Setiap jawaban salah di Kuis, Modul, atau Simulasi akan masuk otomatis ke sini untuk diulang berjarak.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Error Distribution Card (4 Distinct Colors) */}
          {stats.total > 0 && (
            <div className="p-5 sm:p-7 rounded-3xl apple-card space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono text-[10px] text-[var(--text-tertiary)] uppercase tracking-wider block font-bold">
                    Analisis Pola Kelemahan
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[var(--text-primary)]">
                    Distribusi {stats.total} Catatan Kesalahan
                  </h3>
                </div>
                <BarChart2 className="w-5 h-5 text-[var(--text-primary)]" />
              </div>

              {/* 4-Color Stacked Percentage Bar */}
              <div className="w-full h-3.5 bg-[var(--track)] rounded-full overflow-hidden flex border border-[var(--line)]">
                {stats.grammarPct > 0 && (
                  <div
                    style={{ width: `${stats.grammarPct}%`, background: '#b81d18' }}
                    className="h-full"
                    title={`Grammar & Modul: ${stats.grammarPct}%`}
                  />
                )}
                {stats.collocationPct > 0 && (
                  <div
                    style={{ width: `${stats.collocationPct}%`, background: '#8d9424' }}
                    className="h-full"
                    title={`Kolokasi & Diksi: ${stats.collocationPct}%`}
                  />
                )}
                {stats.examPct > 0 && (
                  <div
                    style={{ width: `${stats.examPct}%`, background: '#9b5de5' }}
                    className="h-full"
                    title={`Reading & Simulasi: ${stats.examPct}%`}
                  />
                )}
                {stats.syntaxPct > 0 && (
                  <div
                    style={{ width: `${stats.syntaxPct}%`, background: '#475569' }}
                    className="h-full"
                    title={`Bedah Kalimat: ${stats.syntaxPct}%`}
                  />
                )}
              </div>

              {/* Legend Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono">
                <div className="p-3 rounded-xl apple-sub-box flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: '#b81d18' }} />
                  <span className="text-[var(--text-primary)] font-medium">Grammar ({stats.grammarCount})</span>
                </div>
                <div className="p-3 rounded-xl apple-sub-box flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: '#8d9424' }} />
                  <span className="text-[var(--text-primary)] font-medium">Kolokasi ({stats.collocationCount})</span>
                </div>
                <div className="p-3 rounded-xl apple-sub-box flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: '#9b5de5' }} />
                  <span className="text-[var(--text-primary)] font-medium">Ujian/CEFR ({stats.examCount})</span>
                </div>
                <div className="p-3 rounded-xl apple-sub-box flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: '#475569' }} />
                  <span className="text-[var(--text-primary)] font-medium">Sintaksis ({stats.syntaxCount})</span>
                </div>
              </div>
            </div>
          )}

          {/* Status Filter Pills */}
          <div className="chips-scroll">
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={clsx('chip-pill', filterMode === 'all' && 'on')}
            >
              Semua ({items.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('due')}
              className={clsx('chip-pill flex items-center gap-1.5', filterMode === 'due' && 'on')}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Jatuh Tempo ({dueItems.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('bookmarked')}
              className={clsx('chip-pill flex items-center gap-1.5', filterMode === 'bookmarked' && 'on')}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>Bookmark ({bookmarkedItems.length})</span>
            </button>
          </div>

          {/* Wave 1: Horizontal Scrollable ErrorTag Filter Chips */}
          {tagChips.length > 0 && (
            <div
              className="chips-scroll"
              role="group"
              aria-label="Filter pola kesalahan"
            >
              <button
                type="button"
                aria-pressed={selectedErrorTag === null}
                onClick={() => handleSelectErrorTag(null)}
                className={clsx('chip-pill', selectedErrorTag === null && 'on')}
              >
                Semua Pola
              </button>
              {tagChips.map((chip) => {
                const isSelected = selectedErrorTag === chip.tag;
                return (
                  <button
                    key={chip.tag}
                    type="button"
                    aria-pressed={isSelected}
                    title={chip.label}
                    onClick={() => handleSelectErrorTag(isSelected ? null : chip.tag)}
                    className={clsx('chip-pill gap-1.5', isSelected && 'on')}
                  >
                    <span>{chip.shortLabel}</span>
                    <span className="opacity-75 text-[11px]">{chip.count}x</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Empty Filtered State */}
          {filteredItems.length === 0 ? (
            <div className="p-8 text-center rounded-3xl apple-card text-sm text-[var(--text-secondary)] space-y-3">
              <p className="m-0">
                {selectedErrorTag
                  ? `Tidak ada catatan pada pola ${ERROR_TAG_META[selectedErrorTag].shortLabel} di tab ini.`
                  : filterMode === 'due'
                    ? 'Hebat! Tidak ada kesalahan yang jatuh tempo hari ini.'
                    : 'Belum ada soal yang ditandai sebagai Bookmark.'}
              </p>
              {selectedErrorTag && (
                <button
                  type="button"
                  onClick={() => handleSelectErrorTag(null)}
                  className="px-4 min-h-[38px] rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold"
                >
                  Tampilkan Semua Pola
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredItems.map((item) => {
                const isReQuizzing = vaultReQuizId === item.id;
                const isEditingNote = editingNoteId === item.id;
                const isDue = item.isMistake && isLocalDateDueOrPast(item.nextReviewAt);
                const itemTag = getItemErrorTag(item);

                return (
                  <div key={item.id} className="p-5 sm:p-6 rounded-3xl apple-card space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs bg-[var(--ctrl)] text-[var(--text-primary)] px-3 py-1 rounded-full font-bold">
                          {SOURCE_LABELS[item.sourceType] || 'Latihan'}
                        </span>

                        {itemTag && (
                          <button
                            type="button"
                            onClick={() =>
                              handleSelectErrorTag(selectedErrorTag === itemTag ? null : itemTag)
                            }
                            title={`Pola kesalahan: ${ERROR_TAG_META[itemTag].label}`}
                            className={clsx(
                              'font-mono text-[11px] px-2.5 py-0.5 rounded-full font-bold border transition',
                              selectedErrorTag === itemTag
                                ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-transparent'
                                : 'apple-sub-box border-[var(--line)] text-[var(--text-primary)]',
                            )}
                          >
                            {ERROR_TAG_META[itemTag].shortLabel}
                          </button>
                        )}

                        {item.isMistake && (
                          <span
                            className={clsx(
                              'font-mono text-[11px] px-2.5 py-0.5 rounded-full font-bold',
                              item.srsStage >= 5
                                ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                                : 'apple-sub-box text-[var(--text-primary)]',
                            )}
                          >
                            {item.srsStage >= 5 ? 'SRS Mastered (5/5)' : `SRS Tahap ${item.srsStage}/5`}
                          </span>
                        )}

                        {isDue && (
                          <span className="font-mono text-[11px] bg-[var(--accent)] text-[var(--accent-ink)] px-2.5 py-0.5 rounded-full font-semibold">
                            Perlu Review
                          </span>
                        )}

                        {item.wrongCount > 1 && (
                          <span
                            className="font-mono text-[11px] px-2.5 py-0.5 rounded-full font-bold border"
                            style={{
                              background: 'var(--ao-error-bg)',
                              borderColor: 'var(--ao-error-border)',
                              color: 'var(--bad)',
                            }}
                          >
                            Salah {item.wrongCount}x
                          </span>
                        )}

                        <span className="text-xs text-[var(--text-tertiary)] font-medium">
                          {item.ruleCategory}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            toggleQuestionBookmark({
                              id: item.id,
                              sourceType: item.sourceType,
                              question: item.question,
                              options: item.options,
                              correctAnswer: item.correctAnswer,
                              explanation: item.explanation,
                              ruleCategory: item.ruleCategory,
                              errorTag: itemTag,
                            });
                            setItems(getMistakeItems());
                          }}
                          aria-label={item.isBookmarked ? 'Hapus bookmark' : 'Simpan ke bookmark'}
                          className={clsx(
                            'min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center transition-colors cursor-pointer',
                            item.isBookmarked
                              ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                              : 'apple-sub-box text-[var(--text-tertiary)] hover:text-[var(--text-primary)]',
                          )}
                        >
                          <Bookmark className="w-4 h-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            if (isEditingNote) {
                              setEditingNoteId(null);
                            } else {
                              setEditingNoteId(item.id);
                              setNoteDraft(item.userNote || '');
                            }
                          }}
                          aria-label="Edit catatan pribadi"
                          className="min-h-[44px] px-3 rounded-xl apple-sub-box text-xs font-mono text-[var(--text-primary)] flex items-center gap-1 cursor-pointer"
                        >
                          <StickyNote className="w-3.5 h-3.5" />
                          <span>Catatan</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            if (isReQuizzing) {
                              setVaultReQuizId(null);
                              setVaultReQuizAnswer('');
                              setVaultReQuizFeedback(null);
                            } else {
                              setVaultReQuizId(item.id);
                              setVaultReQuizAnswer('');
                              setVaultReQuizFeedback(null);
                            }
                          }}
                          className="min-h-[44px] px-3 rounded-xl apple-sub-box text-xs font-mono text-[var(--text-primary)] font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>{isReQuizzing ? 'Tutup' : 'Uji Ulang'}</span>
                        </button>

                        {confirmDeleteId === item.id ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setItems(removeMistakeItem(item.id));
                                setConfirmDeleteId(null);
                              }}
                              className="min-h-[40px] px-3 rounded-xl bg-[var(--cta)] text-[var(--ctat)] text-xs font-mono font-bold cursor-pointer"
                            >
                              Hapus
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="min-h-[40px] px-3 rounded-xl apple-sub-box text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(item.id)}
                            className="min-h-[44px] px-3 rounded-xl text-xs font-mono font-semibold flex items-center gap-1 cursor-pointer"
                            style={{ color: 'var(--ok)' }}
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Paham</span>
                          </button>
                        )}
                      </div>
                    </div>

                    <p className="text-base font-serif font-bold text-[var(--text-primary)] leading-relaxed">
                      "{item.question}"
                    </p>

                    {/* Personal Note Display / Editor */}
                    {isEditingNote ? (
                      <div className="p-4 rounded-2xl apple-sub-box space-y-2.5">
                        <label className="font-mono text-[11px] uppercase font-bold text-[var(--text-tertiary)] block">
                          Catatan Pribadi (maks. 280 karakter):
                        </label>
                        <textarea
                          rows={2}
                          value={noteDraft}
                          onChange={(e) => setNoteDraft(e.target.value)}
                          placeholder="Tulis trik pengingat pribadi untuk soal ini..."
                          className="w-full p-3 text-base sm:text-sm apple-card rounded-xl outline-none focus:border-[var(--accent)] text-[var(--text-primary)] resize-none"
                        />
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingNoteId(null)}
                            className="px-3.5 py-2 min-h-[40px] rounded-xl apple-card text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
                          >
                            Batal
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSaveNote(item.id)}
                            className="px-4 py-2 min-h-[40px] rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-mono font-bold cursor-pointer"
                          >
                            Simpan Catatan
                          </button>
                        </div>
                      </div>
                    ) : (
                      item.userNote && (
                        <div className="p-3.5 rounded-2xl bg-[var(--ctrl)] border border-[var(--line)] text-xs text-[var(--text-primary)] flex items-start gap-2">
                          <StickyNote className="w-4 h-4 shrink-0 mt-0.5 text-[var(--text-tertiary)]" />
                          <span>
                            <strong>Catatanmu:</strong> {item.userNote}
                          </span>
                        </div>
                      )
                    )}

                    {/* Interactive Re-Quiz or Explanation Card */}
                    {isReQuizzing ? (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          handleCheckReQuiz(item, vaultReQuizAnswer);
                        }}
                        className="p-4 sm:p-5 rounded-2xl apple-sub-box space-y-3"
                      >
                        <span className="font-mono text-[11px] text-[var(--text-tertiary)] uppercase block font-bold">
                          Coba Jawab Ulang Secara Mandiri:
                        </span>

                        {item.options && item.options.length >= 2 ? (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {item.options.map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => {
                                  setVaultReQuizAnswer(opt);
                                  handleCheckReQuiz(item, opt);
                                }}
                                className={clsx(
                                  'p-3 min-h-[44px] rounded-xl border text-left text-xs font-medium transition-all cursor-pointer',
                                  vaultReQuizAnswer === opt
                                    ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-transparent font-bold'
                                    : 'apple-card border-[var(--line)] text-[var(--text-primary)]',
                                )}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        ) : (
                          <div className="flex flex-col sm:flex-row gap-2">
                            <input
                              type="text"
                              value={vaultReQuizAnswer}
                              onChange={(e) => {
                                setVaultReQuizAnswer(e.target.value);
                                setVaultReQuizFeedback(null);
                              }}
                              placeholder="Ketik jawaban yang benar..."
                              className="flex-1 px-3.5 py-2.5 text-base sm:text-sm apple-card rounded-xl outline-none focus:border-[var(--accent)] text-[var(--text-primary)]"
                            />
                            <button
                              type="submit"
                              className="px-4 py-2.5 min-h-[44px] rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-mono font-bold cursor-pointer"
                            >
                              Verifikasi
                            </button>
                          </div>
                        )}

                        {vaultReQuizFeedback && (
                          <div
                            className="p-3.5 rounded-xl border text-xs space-y-1.5 font-medium"
                            style={
                              vaultReQuizFeedback.isCorrect
                                ? {
                                    background: 'color-mix(in srgb, var(--ok) 12%, transparent)',
                                    borderColor: 'color-mix(in srgb, var(--ok) 40%, transparent)',
                                    color: 'var(--ink)',
                                  }
                                : {
                                    background: 'var(--ao-error-bg)',
                                    borderColor: 'var(--ao-error-border)',
                                    color: 'var(--bad)',
                                  }
                            }
                          >
                            <div className="flex items-center gap-2 font-bold">
                              {vaultReQuizFeedback.isCorrect ? (
                                <>
                                  <CheckCircle2
                                    className="w-4 h-4 shrink-0"
                                    style={{ color: 'var(--ok)' }}
                                  />
                                  <span>
                                    {vaultReQuizFeedback.graduated
                                      ? 'Lulus Permanen dari Mistake Review!'
                                      : `Benar! Naik ke SRS Tahap ${vaultReQuizFeedback.nextStage}/5`}
                                  </span>
                                </>
                              ) : (
                                <>
                                  <HelpCircle
                                    className="w-4 h-4 shrink-0"
                                    style={{ color: 'var(--bad)' }}
                                  />
                                  <span>Belum tepat. Kunci baku: {item.correctAnswer}</span>
                                </>
                              )}
                            </div>
                          </div>
                        )}
                      </form>
                    ) : (
                      <div className="space-y-2">
                        {item.userAnswer && (
                          <div
                            className="p-3 rounded-2xl border text-xs font-medium"
                            style={{
                              background: 'var(--ao-error-bg)',
                              borderColor: 'var(--ao-error-border)',
                              color: 'var(--bad)',
                            }}
                          >
                            Jawaban sebelumnya: "{item.userAnswer}"
                          </div>
                        )}
                        <div className="p-4 rounded-2xl apple-sub-box text-xs space-y-1.5 text-[var(--text-primary)]">
                          <p>
                            <strong>Kunci Jawaban Baku:</strong> {item.correctAnswer}
                          </p>
                          <p className="text-[var(--text-secondary)] leading-relaxed">
                            <strong>Pembahasan:</strong> {item.explanation}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      <ConfirmSheetModal
        isOpen={confirmClearOpen}
        title="Kosongkan Mistake Review?"
        message="Semua catatan kesalahan SRS akan dihapus, sementara soal yang kamu tandai sebagai Bookmark tetap dipertahankan."
        confirmLabel="Ya, Kosongkan"
        cancelLabel="Batal"
        isDestructive
        onCancel={() => setConfirmClearOpen(false)}
        onConfirm={() => {
          setItems(clearMistakeVault());
          setConfirmClearOpen(false);
        }}
      />
    </div>
  );
}
