import React, { useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  RotateCcw,
  Shuffle,
  Sparkles,
  Volume2,
  XCircle,
} from "lucide-react";
import {
  getQuickUsageCategoryMeta,
  QUICK_USAGE_BANK,
  QUICK_USAGE_CATEGORIES,
  sampleQuickUsageQuestions,
  type QuickUsageCategoryId,
  type QuickUsageQuestion,
} from "../../data/quick-usage-drills";
import { playTextToSpeech } from "../../services/speech";
import { recordMistakes } from "../../lib/mistakeBankService";
import { completeDailyMissionByAction } from "../../lib/dailyMissions";
import type { AttemptRecord } from "../../types";

interface QuickUsageDrillViewProps {
  initialCategory?: QuickUsageCategoryId | "all";
  onRecordAttempt?: (attempt: Omit<AttemptRecord, "id" | "created_at">) => void;
}

export const QuickUsageDrillView: React.FC<QuickUsageDrillViewProps> = ({
  initialCategory = "all",
  onRecordAttempt,
}) => {
  const [category, setCategory] = useState<QuickUsageCategoryId | "all">(initialCategory);
  const [countPreset, setCountPreset] = useState<10 | 20 | 30>(10);
  const [questions, setQuestions] = useState<QuickUsageQuestion[]>(() =>
    sampleQuickUsageQuestions(initialCategory, 10),
  );
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [missedList, setMissedList] = useState<
    Array<{ item: QuickUsageQuestion; chosen: string }>
  >([]);
  const [completed, setCompleted] = useState(false);
  const startedAtRef = useRef<number>(Date.now());

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { all: QUICK_USAGE_BANK.length };
    for (const q of QUICK_USAGE_BANK) {
      map[q.category] = (map[q.category] || 0) + 1;
    }
    return map;
  }, []);

  const startSession = (opts?: {
    nextCategory?: QuickUsageCategoryId | "all";
    nextCount?: 10 | 20 | 30;
    forcedIds?: string[];
  }) => {
    const cat = opts?.nextCategory ?? category;
    const cnt = opts?.nextCount ?? countPreset;
    setCategory(cat);
    setCountPreset(cnt);
    setQuestions(sampleQuickUsageQuestions(cat, opts?.forcedIds ? opts.forcedIds.length : cnt, opts?.forcedIds));
    setIdx(0);
    setPicked(null);
    setCorrectCount(0);
    setStreak(0);
    setBestStreak(0);
    setMissedList([]);
    setCompleted(false);
    startedAtRef.current = Date.now();
  };

  const current = questions[idx];
  const activeMeta = getQuickUsageCategoryMeta(
    category === "all" && current ? current.category : category,
  );
  const progressPct =
    questions.length > 0 ? Math.round(((idx + 1) / questions.length) * 100) : 0;

  const handlePick = (option: string) => {
    if (!current || picked !== null) return;
    setPicked(option);
    const isCorrect = option === current.correctAnswer;
    if (isCorrect) {
      setCorrectCount((c) => c + 1);
      setStreak((s) => {
        const next = s + 1;
        setBestStreak((best) => Math.max(best, next));
        return next;
      });
    } else {
      setStreak(0);
      setMissedList((prev) => [...prev, { item: current, chosen: option }]);
    }
  };

  const handleNext = () => {
    if (idx + 1 >= questions.length) {
      setCompleted(true);
      completeDailyMissionByAction("sprint");
      if (missedList.length > 0) {
        recordMistakes(
          missedList.map(({ item, chosen }) => ({
            id: item.id,
            sourceType: "quiz",
            ruleCategory: `Kasus & Pola (${item.ruleTag})`,
            question: item.prompt,
            options: item.options,
            userAnswer: chosen,
            correctAnswer: item.correctAnswer,
            explanation: `${item.formula}. ${item.whyRight}`,
          })),
        );
      }
      const total = Math.max(1, questions.length);
      const score = Math.round((correctCount / total) * 100);
      const elapsedSec = Math.max(10, Math.round((Date.now() - startedAtRef.current) / 1000));
      onRecordAttempt?.({
        attempt_type: "sprint",
        subject_category: `Latihan Kasus (${getQuickUsageCategoryMeta(category).shortLabel})`,
        score,
        total_questions: total,
        correct_answers: correctCount,
        time_taken_seconds: elapsedSec,
      });
      return;
    }
    setIdx((i) => i + 1);
    setPicked(null);
  };

  const speakSentence = (item: QuickUsageQuestion) => {
    const cleanText = item.prompt.includes("_____")
      ? item.prompt.replace(/_____/g, picked !== null ? item.correctAnswer : "blank")
      : item.rightExample;
    playTextToSpeech(cleanText, { lang: "en-US", rate: 0.92 });
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3 max-w-4xl w-full mx-auto">
      {/* Compact Category & Session Length Controls */}
      <div className="apple-card rounded-2xl p-3 space-y-2 shrink-0">
        <div className="chips-scroll" role="tablist" aria-label="Pilih fokus latihan kasus" style={{ margin: 0, padding: "2px 0" }}>
          <button
            type="button"
            role="tab"
            aria-selected={category === "all"}
            onClick={() => startSession({ nextCategory: "all" })}
            className={`chip-pill${category === "all" ? " on" : ""}`}
            style={{ minHeight: 36, padding: "0 12px", fontSize: 11.5 }}
          >
            Campuran ({categoryCounts.all})
          </button>
          {QUICK_USAGE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={category === cat.id}
              onClick={() => startSession({ nextCategory: cat.id })}
              className={`chip-pill${category === cat.id ? " on" : ""}`}
              style={{ minHeight: 36, padding: "0 12px", fontSize: 11.5 }}
            >
              {cat.shortLabel} ({categoryCounts[cat.id] || 0})
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] text-[var(--text-tertiary)] font-semibold truncate">
            {getQuickUsageCategoryMeta(category).subtitle}
          </span>
          <div className="flex items-center gap-1 shrink-0">
            {([10, 20, 30] as const).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => startSession({ nextCount: n })}
                className={`px-2.5 min-h-[30px] rounded-full text-[11px] font-bold border ${
                  countPreset === n
                    ? "bg-[var(--accent)] text-[var(--accent-ink)] border-transparent"
                    : "apple-sub-box text-[var(--text-secondary)] border-[var(--line)]"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Liquid Glass Stage */}
      {completed ? (
        <div className={`${activeMeta.tone} glass-stage-card flex-1 min-h-0 flex flex-col justify-between gap-4 p-5 sm:p-6`}>
          <div className="space-y-4 overflow-y-auto no-scrollbar">
            <header className="pb-3 border-b border-white/15 space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-white/75 inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Hasil Latihan Pilihan Ganda Kasus &amp; Pola</span>
              </div>
              <div className="text-3xl font-bold amount text-white">
                {Math.round((correctCount / Math.max(1, questions.length)) * 100)}% Akurasi
              </div>
              <p className="text-xs sm:text-sm font-semibold text-white/85 m-0">
                {correctCount} dari {questions.length} tepat · Streak terbaik {bestStreak}x
              </p>
            </header>

            {missedList.length > 0 ? (
              <div className="glass-subpanel p-3.5 space-y-2.5">
                <div className="text-[10.5px] font-bold uppercase tracking-wider text-white/70">
                  Ringkasan Kaidah Keliru ({missedList.length}) · Disimpan ke Mistake Review
                </div>
                <div className="space-y-2.5 max-h-60 overflow-y-auto no-scrollbar">
                  {missedList.map(({ item }) => (
                    <div
                      key={item.id}
                      className="pb-2.5 border-b border-white/10 last:border-0 last:pb-0 space-y-1 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-white">{item.ruleTag}</span>
                        <span className="text-[10px] text-white/65">{item.cefr}</span>
                      </div>
                      <div className="text-emerald-200 font-semibold">{item.rightExample}</div>
                      <div className="text-white/80 leading-relaxed">{item.formula}</div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="glass-subpanel p-4 text-center space-y-1">
                <CheckCircle2 className="w-7 h-7 text-emerald-200 mx-auto" />
                <div className="text-sm font-bold text-white">Mantap, semua kaidah tepat!</div>
                <p className="text-xs text-white/80 m-0">
                  Coba tambah jumlah soal ke 20 atau 30 untuk menguji ketahanan pola.
                </p>
              </div>
            )}
          </div>

          <div className="space-y-2 pt-3 border-t border-white/15 shrink-0">
            {missedList.length > 0 && (
              <button
                type="button"
                onClick={() => startSession({ forcedIds: missedList.map((m) => m.item.id) })}
                className="glass-pill-btn min-h-[42px] w-full"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Ulang {missedList.length} Soal yang Salah</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => startSession()}
              className="glass-cta-btn w-full"
            >
              <span>Mulai {countPreset} Soal Acak Baru</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : current ? (
        <div className={`${activeMeta.tone} glass-stage-card flex-1 min-h-0 flex flex-col justify-between gap-3.5 p-4 sm:p-6`}>
          {/* Top Progress & Rule Chip */}
          <div className="space-y-2 shrink-0">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="chip" style={{ padding: "4px 10px", fontSize: 11 }}>
                  {current.cefr} · {current.ruleTag}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-white shrink-0">
                {streak >= 2 && (
                  <span className="chip" style={{ padding: "3px 8px", fontSize: 11 }}>
                    <Flame className="w-3 h-3" /> {streak}x
                  </span>
                )}
                <span className="amount">
                  {idx + 1}/{questions.length}
                </span>
              </div>
            </div>
            <div className="h-1.5 rounded-full bg-white/20 overflow-hidden">
              <div
                className="h-full rounded-full bg-white transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Prompt + 4 Frosted Options + Instant Explanation */}
          <div className="flex-1 min-h-0 flex flex-col justify-center gap-3 overflow-y-auto no-scrollbar">
            <div className="glass-subpanel p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10.5px] font-bold uppercase tracking-wider text-white/70">
                  {activeMeta.title}
                </span>
                <button
                  type="button"
                  onClick={() => speakSentence(current)}
                  className="glass-pill-btn shrink-0"
                  style={{ minHeight: 30, padding: "0 10px", fontSize: 11 }}
                  aria-label="Dengar kalimat soal"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Dengar</span>
                </button>
              </div>
              <p className="text-base sm:text-lg font-bold text-white leading-snug m-0">
                {current.prompt}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {current.options.map((opt, optIdx) => {
                const isPicked = picked === opt;
                const isCorrectOpt = opt === current.correctAnswer;
                let stateClass = "";
                if (picked !== null) {
                  if (isCorrectOpt) stateClass = "is-correct";
                  else if (isPicked) stateClass = "is-wrong";
                  else stateClass = "is-dim";
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={picked !== null}
                    onClick={() => handlePick(opt)}
                    className={`glass-opt-btn ${stateClass}`}
                  >
                    <span className="glass-opt-key">{String.fromCharCode(65 + optIdx)}</span>
                    <span className="text-xs sm:text-sm font-semibold text-white flex-1 leading-snug">
                      {opt}
                    </span>
                    {picked !== null && isCorrectOpt && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-200 shrink-0" />
                    )}
                    {picked !== null && isPicked && !isCorrectOpt && (
                      <XCircle className="w-4 h-4 text-rose-200 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {picked !== null && (
              <div className="glass-subpanel p-3.5 space-y-2 text-left">
                <div className="flex items-center gap-1.5 text-xs font-bold">
                  {picked === current.correctAnswer ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
                      <span className="text-emerald-200">Tepat!</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-rose-300 shrink-0" />
                      <span className="text-rose-200">
                        Jawaban tepat: <strong className="text-white">{current.correctAnswer}</strong>
                      </span>
                    </>
                  )}
                </div>

                <div
                  className="px-2.5 py-1.5 rounded-xl text-[11.5px] font-bold text-white"
                  style={{ background: "rgba(255, 255, 255, 0.12)" }}
                >
                  Rumus: {current.formula}
                </div>

                <p className="text-xs text-white/90 leading-relaxed m-0">{current.whyRight}</p>

                <div className="pt-1.5 border-t border-white/15 space-y-1 text-[11px]">
                  <div className="text-rose-200">
                    ✗ <span className="line-through opacity-85">{current.wrongExample}</span>
                  </div>
                  <div className="text-emerald-200 font-semibold">✓ {current.rightExample}</div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Bar */}
          <div className="pt-2.5 border-t border-white/15 flex items-center justify-between gap-2 shrink-0">
            {picked !== null ? (
              <button type="button" onClick={handleNext} className="glass-cta-btn w-full">
                <span>
                  {idx + 1 >= questions.length ? "Lihat Hasil Latihan" : "Soal Berikutnya"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <>
                <span className="text-[11px] text-white/70">
                  Pilih jawaban untuk melihat rumus &amp; kontras benar vs salah.
                </span>
                <button
                  type="button"
                  onClick={() => startSession()}
                  className="glass-pill-btn shrink-0"
                  style={{ minHeight: 34, padding: "0 12px", fontSize: 11.5 }}
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Acak</span>
                </button>
              </>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
};
