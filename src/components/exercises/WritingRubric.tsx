import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Clock,
  Award,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Layers,
  PenTool,
  Sparkles,
  Send,
  Check,
  ShieldCheck,
  Activity,
  Wand2,
  CheckCircle2,
} from 'lucide-react';
import { WritingRubricExercise } from '@/types/exercise';
import { progressRepository } from '@/services/storage';
import {
  analyzeAcademicText,
  convertBandToToefl5Scale,
  evaluateEssayBand,
  type EssayBandEvaluation,
  type WritingMetrics,
} from '@/services/linter';
import { calculateWeightedRubricScore } from '@/lib/adaptiveDiagnosticEngine';
import { clsx } from 'clsx';

const ACADEMIC_CONNECTOR_CHIPS = [
  'On the one hand, ',
  'On the other hand, ',
  'Furthermore, ',
  'For instance, ',
  'Consequently, ',
  'Nevertheless, ',
  'In conclusion, ',
];

type PeelSectionKey = 'intro' | 'body1' | 'body2' | 'conclusion';

const PEEL_SECTIONS: Array<{ key: PeelSectionKey; label: string; hint: string }> = [
  {
    key: 'intro',
    label: '1. Pendahuluan & Thesis Statement',
    hint: 'Parafrase topik soal + nyatakan posisi argumenmu secara jelas.',
  },
  {
    key: 'body1',
    label: '2. Paragraf Isi 1 (PEEL)',
    hint: 'Point utama + alasan logis + contoh konkret + link balik ke topik.',
  },
  {
    key: 'body2',
    label: '3. Paragraf Isi 2 (PEEL)',
    hint: 'Argumen kedua atau perspektif pembanding dengan bukti spesifik.',
  },
  {
    key: 'conclusion',
    label: '4. Kesimpulan',
    hint: 'Sintesis inti argumen dan penegasan posisi tanpa ide baru.',
  },
];

function snapToNearestDescriptorScore(
  targetBand: number,
  descriptors: Array<{ score: number }>,
): number {
  if (!descriptors.length) return targetBand;
  return descriptors.reduce((best, curr) =>
    Math.abs(curr.score - targetBand) < Math.abs(best.score - targetBand) ? curr : best,
  ).score;
}

interface Props {
  exercise: WritingRubricExercise;
  visualSlot?: React.ReactNode;
  examMode?: boolean;
  onSubmitted?: (
    score: number,
    meta?: { wordCount: number; timeSpentSeconds: number; taskType: string },
  ) => void;
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function extractFirstReplacement(suggestion: string): string | null {
  const quoted = suggestion.match(/"([^"]+)"|'([^']+)'/);
  if (quoted) return (quoted[1] || quoted[2] || '').trim();
  const cleaned = suggestion
    .replace(/^(Gunakan|Pakai|Coba|Ubah menjadi|Ganti dengan)\s+/i, '')
    .split(/[/(,;]/)[0]
    .trim();
  return cleaned.length > 0 && cleaned.length <= 60 ? cleaned : null;
}

export function WritingRubric({
  exercise,
  visualSlot,
  examMode = false,
  onSubmitted,
}: Props) {
  const [essayText, setEssayText] = useState('');
  const [timeLeftSec, setTimeLeftSec] = useState(exercise.suggestedTimeMin * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [criteriaScores, setCriteriaScores] = useState<Record<string, number>>({});
  const [showModelAnswer, setShowModelAnswer] = useState(false);
  const [editorMode, setEditorMode] = useState<'full' | 'peel'>('full');
  const [peelDraft, setPeelDraft] = useState<Record<PeelSectionKey, string>>({
    intro: '',
    body1: '',
    body2: '',
    conclusion: '',
  });
  const [activePeelKey, setActivePeelKey] = useState<PeelSectionKey>('intro');
  const [autoEval, setAutoEval] = useState<EssayBandEvaluation | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [autoSavedAt, setAutoSavedAt] = useState<string | null>(null);
  const [pairedIeltsBand, setPairedIeltsBand] = useState<number | null>(null);

  const timerRef = useRef<number | null>(null);
  const essayTextRef = useRef(essayText);
  essayTextRef.current = essayText;
  const exerciseIdRef = useRef(exercise.id);
  exerciseIdRef.current = exercise.id;

  const isToefl = exercise.taskType.startsWith('TOEFL');
  const isIelts = exercise.taskType.startsWith('IELTS');

  const persistDraftNow = (id: string, text: string) => {
    try {
      const key = `upword_writing_autosave_${id}`;
      if (text.trim().length > 0) {
        localStorage.setItem(key, text);
      }
    } catch {
      // ignore storage quota errors
    }
  };

  useEffect(() => {
    try {
      const draft = localStorage.getItem(`upword_writing_autosave_${exercise.id}`);
      if (draft) {
        setEssayText(draft);
        setAutoSavedAt('Draft dipulihkan');
      } else {
        setEssayText('');
        setAutoSavedAt(null);
      }
    } catch {
      setEssayText('');
      setAutoSavedAt(null);
    }
    setTimeLeftSec(exercise.suggestedTimeMin * 60);
    setTimerRunning(false);
    setCriteriaScores({});
    setShowModelAnswer(false);
    setEditorMode('full');
    setPeelDraft({ intro: '', body1: '', body2: '', conclusion: '' });
    setAutoEval(null);
    setIsSaved(false);
    setValidationError(null);

    if (exercise.taskType.startsWith('IELTS')) {
      const counterpartType =
        exercise.taskType === 'IELTS-Task-1' ? 'IELTS-Task-2' : 'IELTS-Task-1';
      void progressRepository.getProgress().then((prog) => {
        const latestCounterpart = (prog.writingSubmissions || []).find(
          (sub) => sub.taskType === counterpartType && sub.overallScore > 0,
        );
        setPairedIeltsBand(latestCounterpart ? latestCounterpart.overallScore : null);
      });
    } else {
      setPairedIeltsBand(null);
    }

    return () => {
      // Flush latest draft synchronously when switching prompts or unmounting
      persistDraftNow(exerciseIdRef.current, essayTextRef.current);
    };
  }, [exercise.id, exercise.suggestedTimeMin, exercise.taskType]);

  // Fast debounced autosave (2.5s after typing stops)
  useEffect(() => {
    if (essayText.trim().length === 0) return;
    const timeout = window.setTimeout(() => {
      persistDraftNow(exercise.id, essayText);
      const now = new Date();
      setAutoSavedAt(
        `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`,
      );
    }, 2500);
    return () => window.clearTimeout(timeout);
  }, [essayText, exercise.id]);

  // Stable countdown tick via ref (eliminates 1-second interval recreation churn)
  useEffect(() => {
    if (!timerRunning) return;
    timerRef.current = window.setInterval(() => {
      setTimeLeftSec((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [timerRunning]);

  const metrics: WritingMetrics = useMemo(() => analyzeAcademicText(essayText), [essayText]);
  const wordCount = metrics.wordCount;

  const minutes = Math.floor(timeLeftSec / 60);
  const seconds = timeLeftSec % 60;
  const formattedTime = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

  const handleScoreSelect = (criterionId: string, score: number) => {
    setCriteriaScores((prev) => ({ ...prev, [criterionId]: score }));
    setValidationError(null);
  };

  const ratedCount = exercise.criteria.filter((c) => typeof criteriaScores[c.id] === 'number').length;
  const allCriteriaRated = exercise.criteria.length > 0 && ratedCount === exercise.criteria.length;

  const computedScore = useMemo(() => {
    if (ratedCount === 0) return 0;
    return calculateWeightedRubricScore(exercise.criteria, criteriaScores, true);
  }, [criteriaScores, exercise.criteria, ratedCount]);

  // Official IELTS Writing composite: Task 2 carries 2x weight vs Task 1 (2/3 vs 1/3), rounded to nearest 0.5
  const ieltsWritingComposite =
    isIelts && allCriteriaRated && pairedIeltsBand !== null
      ? Math.floor(
          (((exercise.taskType === 'IELTS-Task-2'
            ? computedScore * 2 + pairedIeltsBand
            : computedScore + pairedIeltsBand * 2) /
            3) *
            2) +
            0.5 +
            1e-9,
        ) / 2
      : null;

  const handleApplySuggestion = (phrase: string, replacementSuggestion: string) => {
    const replacement = extractFirstReplacement(replacementSuggestion);
    if (!replacement) return;
    const regex = new RegExp(escapeRegExp(phrase), 'i');
    if (!regex.test(essayText)) return;
    const nextText = essayText.replace(regex, replacement);
    setEssayText(nextText);
    setIsSaved(false);
    if (autoEval) {
      handleRunAutoEvaluation(nextText);
    }
  };

  const handleRunAutoEvaluation = (sourceText?: string) => {
    const targetText = (sourceText ?? essayText).trim();
    if (targetText.split(/\s+/).filter(Boolean).length < 15) {
      setValidationError('Tulis minimal 15 kata terlebih dahulu agar Evaluator Band dapat menilai esaimu.');
      return;
    }
    setValidationError(null);
    const evaluation = evaluateEssayBand(targetText, {
      minWordCount: exercise.minWordCount,
      recommendedTerms: exercise.recommendedVocabulary?.map((v) => v.term) || [],
      promptText: exercise.prompt,
      taskType: exercise.taskType,
    });
    setAutoEval(evaluation);

    const scoreOrder = [
      evaluation.scores.tr,
      evaluation.scores.cc,
      evaluation.scores.lr,
      evaluation.scores.gra,
    ];
    const mapped: Record<string, number> = {};
    exercise.criteria.forEach((crit, idx) => {
      const key = crit.id.toLowerCase();
      const rawBand =
        key === 'tr' || key === 'ta'
          ? evaluation.scores.tr
          : key === 'cc'
            ? evaluation.scores.cc
            : key === 'lr'
              ? evaluation.scores.lr
              : key === 'gra'
                ? evaluation.scores.gra
                : key === 'dev'
                  ? (evaluation.scores.tr + evaluation.scores.cc) / 2
                  : key === 'lang'
                    ? (evaluation.scores.lr + evaluation.scores.gra) / 2
                    : scoreOrder[idx % scoreOrder.length];
      const scaledTarget = isToefl ? convertBandToToefl5Scale(rawBand) : rawBand;
      mapped[crit.id] = snapToNearestDescriptorScore(scaledTarget, crit.descriptors);
    });
    setCriteriaScores(mapped);
  };

  const handleInsertConnector = (connector: string) => {
    if (editorMode === 'peel') {
      setPeelDraft((prev) => {
        const current = prev[activePeelKey];
        const sep = current.trim().length > 0 && !current.endsWith(' ') ? ' ' : '';
        return { ...prev, [activePeelKey]: `${current}${sep}${connector}` };
      });
      return;
    }
    setEssayText((prev) => {
      const sep = prev.trim().length > 0 && !prev.endsWith(' ') && !prev.endsWith('\n') ? ' ' : '';
      return `${prev}${sep}${connector}`;
    });
    setIsSaved(false);
  };

  const handleCompilePeelToEditor = () => {
    const combined = PEEL_SECTIONS.map((s) => peelDraft[s.key].trim())
      .filter(Boolean)
      .join('\n\n');
    if (!combined) return;
    setEssayText(combined);
    setEditorMode('full');
    setIsSaved(false);
    setValidationError(null);
  };

  const handleLoadEditorIntoPeel = () => {
    const parts = essayText
      .split(/\n\s*\n+/)
      .map((p) => p.trim())
      .filter(Boolean);
    setPeelDraft({
      intro: parts[0] || '',
      body1: parts[1] || '',
      body2: parts[2] || '',
      conclusion: parts.slice(3).join('\n\n') || '',
    });
  };

  const handleSaveSubmission = async () => {
    if (wordCount < 10) {
      setValidationError('Tulis esai minimal beberapa kalimat (minimal 10 kata) terlebih dahulu.');
      return;
    }
    if (!allCriteriaRated) {
      setValidationError(
        `Lengkapi penilaian seluruh ${exercise.criteria.length} kriteria rubrik (${ratedCount}/${exercise.criteria.length} dinilai) sebelum menyimpan esai.`,
      );
      return;
    }
    setValidationError(null);

    const timeSpentSeconds = Math.max(10, exercise.suggestedTimeMin * 60 - timeLeftSec);
    await progressRepository.saveWritingSubmission({
      id: 'sub_' + Date.now(),
      exerciseId: exercise.id,
      promptTitle: exercise.title,
      taskType: exercise.taskType,
      submittedText: essayText,
      wordCount,
      timeSpentSeconds,
      criteriaScores,
      overallScore: computedScore,
      submittedAt: new Date().toISOString(),
    });

    try {
      localStorage.removeItem(`upword_writing_autosave_${exercise.id}`);
    } catch {
      // ignore
    }

    setIsSaved(true);
    onSubmitted?.(computedScore, {
      wordCount,
      timeSpentSeconds,
      taskType: exercise.taskType,
    });
  };

  const lowerEssay = essayText.toLowerCase();

  return (
    <div className="space-y-4">
      {/* Header & Prompt */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-[var(--text-tertiary)] uppercase tracking-wider font-semibold">
              {exercise.taskType}
            </span>
            <span className="font-mono text-xs bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--line)] px-2.5 py-0.5 rounded-full font-bold">
              Min. {exercise.minWordCount} Kata
            </span>
          </div>
          {autoSavedAt && (
            <span className="text-[11px] font-mono font-semibold flex items-center gap-1.5" style={{ color: 'var(--ok)' }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--ok)' }} />
              {autoSavedAt.startsWith('Draft') ? autoSavedAt : `Tersimpan ${autoSavedAt}`}
            </span>
          )}
        </div>

        {/* Prompt Card */}
        <div className="p-4 sm:p-5 rounded-2xl apple-sub-box border border-[var(--line)] space-y-2">
          <h3 className="text-sm sm:text-base font-sans font-bold text-[var(--text-primary)] leading-snug whitespace-pre-line m-0">
            {exercise.prompt}
          </h3>
          <p className="text-xs text-[var(--text-secondary)] m-0">
            {exercise.instruction}
          </p>
        </div>

        {/* Optional IELTS Task 1 Data Visual / Flowchart */}
        {visualSlot}
      </div>

      {/* Compact Sticky Word Count, Timer & Editor Mode Strip */}
      <div className="space-y-2.5">
        <div className="sticky top-2 z-10 p-2.5 rounded-2xl apple-card border border-[var(--line)] flex flex-wrap items-center justify-between gap-2 text-xs font-mono shadow-xs">
          <div className="flex items-center gap-1.5">
            <span className="flex items-center gap-1 px-2 py-1 rounded-xl apple-sub-box">
              <strong
                style={{
                  color: wordCount >= exercise.minWordCount ? 'var(--ok)' : 'var(--text-primary)',
                }}
              >
                {wordCount}
              </strong>
              <span className="text-[var(--text-tertiary)]">/{exercise.minWordCount}</span>
            </span>

            <span className="flex items-center gap-1 px-2 py-1 rounded-xl apple-sub-box text-[var(--text-primary)]">
              <Clock className="w-3.5 h-3.5" />
              <strong style={timeLeftSec === 0 ? { color: 'var(--bad)' } : undefined}>
                {formattedTime}
              </strong>
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                if (editorMode === 'full') {
                  if (
                    !peelDraft.intro &&
                    !peelDraft.body1 &&
                    !peelDraft.body2 &&
                    !peelDraft.conclusion &&
                    essayText.trim().length > 0
                  ) {
                    handleLoadEditorIntoPeel();
                  }
                  setEditorMode('peel');
                } else {
                  setEditorMode('full');
                }
              }}
              className="px-2.5 min-h-[36px] rounded-xl apple-sub-box border border-[var(--line)] text-[11.5px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer"
            >
              {editorMode === 'full' ? (
                <>
                  <Layers className="w-3.5 h-3.5" /> PEEL
                </>
              ) : (
                <>
                  <PenTool className="w-3.5 h-3.5" /> Editor
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                if (timeLeftSec === 0) {
                  setTimeLeftSec(exercise.suggestedTimeMin * 60);
                  setTimerRunning(true);
                } else {
                  setTimerRunning((r) => !r);
                }
              }}
              className="px-3 min-h-[36px] rounded-xl text-[11.5px] font-mono font-bold bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 transition-colors cursor-pointer"
            >
              {timeLeftSec === 0 ? 'Ulang' : timerRunning ? 'Jeda' : 'Timer'}
            </button>
          </div>
        </div>

        <div className="chips-scroll" style={{ marginTop: 0, marginBottom: 0 }} aria-label="Sisip konektor akademis">
          {ACADEMIC_CONNECTOR_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              className="chip-pill"
              style={{ minHeight: 34, padding: '0 11px', fontSize: 11.5 }}
              onClick={() => handleInsertConnector(chip)}
            >
              + {chip.trim()}
            </button>
          ))}
        </div>

        {editorMode === 'peel' ? (
          <div className="space-y-3">
            {PEEL_SECTIONS.map((sec) => {
              const secWords = peelDraft[sec.key].trim()
                ? peelDraft[sec.key].trim().split(/\s+/).length
                : 0;
              return (
                <div
                  key={sec.key}
                  className={clsx(
                    'p-3.5 rounded-2xl apple-sub-box border space-y-1.5',
                    activePeelKey === sec.key ? 'border-[var(--accent)]' : 'border-[var(--line)]',
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[var(--text-primary)]">{sec.label}</span>
                    <span className="text-[11px] font-mono text-[var(--text-tertiary)]">
                      {secWords} kata
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--text-secondary)]">{sec.hint}</p>
                  <textarea
                    rows={3}
                    value={peelDraft[sec.key]}
                    spellCheck={!examMode}
                    autoCorrect={examMode ? 'off' : 'on'}
                    autoCapitalize={examMode ? 'off' : 'sentences'}
                    onFocus={() => setActivePeelKey(sec.key)}
                    onChange={(e) =>
                      setPeelDraft((prev) => ({ ...prev, [sec.key]: e.target.value }))
                    }
                    placeholder="Tulis paragraf bagian ini..."
                    className="w-full p-3 rounded-xl apple-card border border-[var(--line)] text-sm text-[var(--text-primary)] leading-relaxed outline-none"
                  />
                </div>
              );
            })}
            <button
              type="button"
              onClick={handleCompilePeelToEditor}
              className="w-full min-h-[44px] rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" /> Susun ke Editor Penuh
            </button>
          </div>
        ) : (
          <>
            <label htmlFor="essay-input" className="sr-only">
              Tulis esaimu di sini
            </label>
            <textarea
              id="essay-input"
              aria-label="Editor teks esai"
              value={essayText}
              spellCheck={!examMode}
              autoCorrect={examMode ? 'off' : 'on'}
              autoCapitalize={examMode ? 'off' : 'sentences'}
              autoComplete="off"
              onChange={(e) => {
                setEssayText(e.target.value);
                setIsSaved(false);
                setValidationError(null);
              }}
              rows={9}
              placeholder="Mulai ketik esaimu di sini..."
              className="w-full p-4 sm:p-5 rounded-3xl apple-sub-box border border-[var(--line)] focus:border-[var(--accent)] outline-none text-[var(--text-primary)] leading-relaxed font-sans text-base transition-all resize-y placeholder:text-[var(--text-tertiary)]"
            />
            <button
              type="button"
              onClick={() => handleRunAutoEvaluation()}
              className="w-full min-h-[44px] rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Award className="w-4 h-4" /> Evaluasi Struktural Otomatis (4 Kriteria)
            </button>
          </>
        )}

        {/* Automated 4-Criterion Band Grader Output */}
        {autoEval && (
          <div className="sol c-dune p-4 rounded-3xl space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider opacity-85">
                  Estimasi Struktural &amp; Rubrik Mandiri (Non-AI)
                </div>
                <div className="text-xl font-bold mt-0.5">
                  {isToefl
                    ? `Estimasi TOEFL Score ${convertBandToToefl5Scale(autoEval.overallBand).toFixed(1)} / 5.0`
                    : `Estimasi Struktural Band ${autoEval.overallBand.toFixed(1)}`}
                </div>
                {autoEval.copiedPromptWordCount > 0 && (
                  <div className="text-[11px] font-semibold opacity-85 mt-0.5">
                    Kata efektif: {autoEval.effectiveWordCount} ({autoEval.copiedPromptWordCount} kata salinan prompt didiskon).
                  </div>
                )}
              </div>
              <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
                {(
                  [
                    [exercise.taskType === 'IELTS-Task-1' ? 'TA' : 'TR', autoEval.scores.tr],
                    ['CC', autoEval.scores.cc],
                    ['LR', autoEval.scores.lr],
                    ['GRA', autoEval.scores.gra],
                  ] as const
                ).map(([label, score]) => (
                  <span key={label} className="chip" style={{ fontSize: 11, padding: '3px 9px' }}>
                    {label} {(isToefl ? convertBandToToefl5Scale(score) : score).toFixed(1)}
                  </span>
                ))}
              </div>
            </div>

            {autoEval.spellingConsistencyWarning && (
              <div
                style={{
                  padding: '8px 10px',
                  borderRadius: 12,
                  background: 'rgba(0,0,0,0.16)',
                  fontSize: 11.5,
                  fontWeight: 600,
                }}
              >
                {autoEval.spellingConsistencyWarning}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs leading-relaxed">
              {(
                [
                  ['Task Response', autoEval.criterionNotes.tr],
                  ['Coherence & Cohesion', autoEval.criterionNotes.cc],
                  ['Lexical Resource', autoEval.criterionNotes.lr],
                  ['Grammar Range & Accuracy', autoEval.criterionNotes.gra],
                ] as const
              ).map(([title, note]) => (
                <div
                  key={title}
                  style={{ padding: 10, borderRadius: 14, background: 'rgba(0,0,0,0.08)' }}
                >
                  <div className="font-bold mb-0.5">{title}</div>
                  <div style={{ opacity: 0.92 }}>{note}</div>
                </div>
              ))}
            </div>

            {autoEval.upgradeSuggestions.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[10px] font-bold uppercase tracking-wider opacity-80">
                  Upgrade C1 Sekali Ketuk
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {autoEval.upgradeSuggestions.map((sug) => (
                    <button
                      key={`${sug.original}-${sug.replacement}`}
                      type="button"
                      onClick={() => handleApplySuggestion(sug.original, sug.replacement)}
                      className="chip"
                      style={{
                        cursor: 'pointer',
                        fontSize: 11,
                        padding: '5px 10px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                      }}
                    >
                      <Wand2 className="w-3 h-3" />
                      <span>
                        &ldquo;{sug.original}&rdquo; -&gt; {sug.replacement}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {validationError && (
          <div
            role="alert"
            className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/35 text-xs font-mono text-rose-700 dark:text-rose-300"
          >
            {validationError}
          </div>
        )}

        {/* Telemetry Strip & Save */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl apple-sub-box border border-[var(--line)] text-xs font-mono text-[var(--text-secondary)]">
          <div className="flex flex-wrap items-center gap-3">
            <span>
              Kalimat: <strong className="text-[var(--text-primary)]">{metrics.sentenceCount}</strong>
            </span>
            <span>
              Kata/Kalimat: <strong className="text-[var(--text-primary)]">{metrics.avgSentenceLength}</strong>
            </span>
            <span className="flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 text-[var(--text-primary)]" />
              <span>
                Densitas Leksikal: <strong className="text-[var(--text-primary)]">{metrics.lexicalDiversityPercent}%</strong>
              </span>
            </span>
          </div>

          <button
            type="button"
            onClick={handleSaveSubmission}
            className="flex items-center gap-1.5 px-5 py-2.5 min-h-[44px] rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 transition-all text-xs font-mono font-bold shadow-xs cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Simpan Esai</span>
          </button>
        </div>
      </div>

      {/* Live Academic Linter Diagnostics Card with 1-Tap Apply */}
      {essayText.trim().length > 0 && (
        <div className="p-5 rounded-3xl apple-sub-box border border-[var(--line)] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--line)]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[var(--text-primary)]" />
              <h4 className="font-mono text-xs uppercase tracking-wider font-bold text-[var(--text-primary)]">
                Academic Linter &amp; L1 Diagnostics
              </h4>
            </div>
            <span
              className={clsx(
                'font-mono text-[11px] px-2.5 py-0.5 rounded-full font-bold',
                metrics.issues.length === 0
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/35'
                  : 'bg-[var(--ctrl)] text-[var(--text-primary)] border border-[var(--line)]',
              )}
            >
              {metrics.issues.length === 0 ? '✓ Bebas Jebakan L1' : `${metrics.issues.length} Poin Evaluasi`}
            </span>
          </div>

          {metrics.issues.length === 0 ? (
            <p className="text-xs text-[var(--text-secondary)]">
              Struktur kalimat dan kolokasi tulisanmu sejauh ini bersih dari jebakan interferensi bahasa Indonesia.
            </p>
          ) : (
            <div className="space-y-2.5">
              {metrics.issues.map((issue) => {
                const candidate = issue.replacementSuggestion
                  ? extractFirstReplacement(issue.replacementSuggestion)
                  : null;
                return (
                  <div
                    key={issue.id}
                    className="p-3.5 rounded-2xl apple-card border-l-4 border-l-[var(--acc)] space-y-2 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono font-bold text-[var(--text-primary)]">
                        "{issue.phrase}"
                      </span>
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded-md bg-[var(--ctrl)] text-[var(--text-primary)] font-bold">
                        {issue.type === 'l1-error'
                          ? 'Jebakan L1'
                          : issue.type === 'grammar'
                            ? 'Grammar'
                            : 'Stylistic'}
                      </span>
                    </div>
                    <p className="text-[var(--text-primary)] font-medium">{issue.message}</p>
                    {issue.replacementSuggestion && (
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <p className="text-[11px] font-mono text-[var(--text-primary)]">
                          Saran: <strong>{issue.replacementSuggestion}</strong>
                        </p>
                        {candidate && (
                          <button
                            type="button"
                            onClick={() => handleApplySuggestion(issue.phrase, issue.replacementSuggestion!)}
                            className="px-3 py-1.5 min-h-[36px] rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] text-[11px] font-mono font-bold inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <Wand2 className="w-3 h-3" />
                            <span>Terapkan "{candidate}"</span>
                          </button>
                        )}
                      </div>
                    )}
                    <p className="text-[11px] text-[var(--text-tertiary)] italic">{issue.linguisticRationale}</p>
                  </div>
                );
              })}
            </div>
          )}

          {metrics.repetitiveWords.length > 0 && (
            <div className="pt-3 border-t border-[var(--line)] space-y-2 text-xs">
              <span className="font-mono text-[11px] text-[var(--text-tertiary)] uppercase font-semibold">
                Kata Berfrekuensi Tinggi (&gt; 3x Pemakaian):
              </span>
              <div className="flex flex-wrap gap-2">
                {metrics.repetitiveWords.map((item) => (
                  <span
                    key={item.word}
                    className="px-2.5 py-1 rounded-xl apple-card font-mono text-[11px] text-[var(--text-primary)] font-medium"
                  >
                    "{item.word}" ({item.count}x)
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Recommended Vocabulary Chips with Live Green Highlight */}
      {exercise.recommendedVocabulary && exercise.recommendedVocabulary.length > 0 && (
        <div className="p-5 rounded-3xl apple-sub-box border border-[var(--line)] space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Target Kosakata Akademis (Otomatis Hijau Saat Dipakai):</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {exercise.recommendedVocabulary.map((item) => {
              const stem = item.term.toLowerCase().split(' ')[0];
              const isUsed =
                lowerEssay.includes(item.term.toLowerCase()) ||
                (stem.length >= 5 && lowerEssay.includes(stem));

              return (
                <div
                  key={item.term}
                  className={clsx(
                    'p-3.5 rounded-2xl border space-y-1 transition-all',
                    isUsed
                      ? 'bg-emerald-500/15 border-emerald-500/45'
                      : 'apple-card border-[var(--line)]',
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-sans font-bold text-sm text-[var(--text-primary)]">
                      {item.term}
                    </span>
                    {isUsed && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    )}
                  </div>
                  <p className="text-[11px] text-[var(--text-secondary)] leading-snug">
                    {item.definition}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Weighted Self-Evaluation Rubric (Independent Structural & Rubric Guide) */}
      <div className="space-y-4 pt-4 border-t border-[var(--line)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="eyebrow block">
              Estimasi Struktural &amp; Rubrik Mandiri (Non-AI)
            </span>
            <h4 className="text-base font-sans font-bold text-[var(--text-primary)] m-0">
              Evaluasi Mandiri Berbasis Rubrik
            </h4>
            <p className="text-xs text-[var(--text-secondary)] m-0">
              Nilai seluruh {exercise.criteria.length} kriteria ({ratedCount}/{exercise.criteria.length} dipilih) sebelum menyimpan esai.
            </p>
          </div>
          <div className="px-3.5 py-2 rounded-2xl apple-sub-box border border-[var(--line)] flex items-center gap-2 font-mono text-xs shrink-0">
            <Award className="w-4 h-4 text-[var(--text-primary)]" />
            <span className="text-[var(--text-secondary)]">
              Estimasi {isIelts ? 'Band' : 'Skor'}:{' '}
              <strong className="text-sm text-[var(--text-primary)]">
                {allCriteriaRated
                  ? isToefl
                    ? `${computedScore.toFixed(1)}/5.0`
                    : computedScore.toFixed(1)
                  : `${ratedCount}/${exercise.criteria.length}`}
              </strong>
            </span>
          </div>
        </div>

        {isIelts && (
          <div className="px-3.5 py-2.5 rounded-2xl apple-sub-box border border-[var(--line)] text-[11.5px] text-[var(--text-secondary)] flex flex-wrap items-center justify-between gap-2">
            <span>
              Bobot IELTS Writing: Task 2 = 2x Task 1 (2/3 vs 1/3) · Pembulatan 0.5 resmi.
            </span>
            {ieltsWritingComposite !== null && (
              <strong className="text-[var(--text-primary)] font-mono">
                Gabungan T1+T2: Band {ieltsWritingComposite.toFixed(1)}
              </strong>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {exercise.criteria.map((crit) => {
            const currentSelected = criteriaScores[crit.id];
            return (
              <div key={crit.id} className="p-4 sm:p-5 rounded-3xl apple-sub-box border border-[var(--line)] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-sans font-bold text-sm text-[var(--text-primary)]">{crit.name}</span>
                  <span className="font-mono text-xs font-semibold text-[var(--text-tertiary)]">
                    {crit.weightPercent}%
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {crit.descriptors.map((desc) => {
                    const isSelected = currentSelected === desc.score;
                    return (
                      <button
                        key={desc.score}
                        type="button"
                        onClick={() => handleScoreSelect(crit.id, desc.score)}
                        className={clsx(
                          'p-2.5 min-h-[64px] rounded-2xl border text-left transition-all space-y-1 cursor-pointer',
                          isSelected
                            ? 'bg-[var(--accent)] text-[var(--accent-ink)] shadow-xs font-semibold border-transparent'
                            : 'apple-card border-[var(--line)] text-[var(--text-primary)]',
                        )}
                      >
                        <span className="font-mono text-xs font-bold block">{desc.label}</span>
                        <p className="text-[10px] leading-tight opacity-85 line-clamp-3">
                          {desc.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Model Answer Accordion */}
      {exercise.modelAnswer && (
        <div className="p-5 sm:p-6 rounded-3xl apple-sub-box border border-[var(--line)] space-y-4">
          <button
            type="button"
            aria-expanded={showModelAnswer}
            onClick={() => setShowModelAnswer(!showModelAnswer)}
            className="w-full min-h-[44px] flex items-center justify-between text-left cursor-pointer group select-none"
          >
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[var(--text-primary)]" aria-hidden="true" />
              <h4 className="font-sans text-base sm:text-lg font-bold text-[var(--text-primary)]">
                Contoh Jawaban Acuan ({exercise.modelAnswer.bandOrScore})
              </h4>
            </div>
            <div className="p-1.5 rounded-full text-[var(--text-tertiary)]">
              {showModelAnswer ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </div>
          </button>

          {showModelAnswer && (
            <div className="space-y-4 pt-3 border-t border-[var(--line)]">
              <div className="p-4 sm:p-5 rounded-2xl apple-card border border-[var(--line)] leading-relaxed text-sm text-[var(--text-primary)] whitespace-pre-line font-sans">
                {exercise.modelAnswer.text}
              </div>

              {exercise.modelAnswer.analysis && (
                <div className="space-y-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)] block font-bold">
                    Bedah Struktur Kunci (Examiner's Analysis):
                  </span>
                  <ul className="space-y-1.5 text-xs text-[var(--text-primary)]">
                    {exercise.modelAnswer.analysis.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="font-bold">✓</span>
                        <span className="text-[var(--text-secondary)]">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {isSaved && (
        <div
          role="status"
          className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/35 flex items-center gap-2 text-[var(--text-primary)] text-xs font-semibold"
        >
          <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>Esai dan skor rubrik berhasil tersimpan ke Portofolio Progresmu!</span>
        </div>
      )}
    </div>
  );
}
