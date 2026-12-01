import React, { useMemo, useRef, useState } from "react";
import {
  Award,
  CheckCircle2,
  ChevronRight,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import { UPWORD_CURRICULUM } from "@/data/upword-curriculum";
import { CURRICULUM_META } from "@/data/curriculumMeta";
import {
  CEFR_ORDER,
  evaluateAdaptivePlacement,
  nextAdaptiveDifficultyIndex,
  pickNextAdaptiveQuestion,
  type AdaptiveAnswerRecord,
  type AdaptivePlacementResult,
  type AdaptiveQuestion,
  type CefrBand,
} from "@/lib/adaptiveDiagnosticEngine";
import { shuffleQuestionOptionsWithSeed } from "@/lib/optionShuffle";
import { recordMistakes } from "@/lib/mistakeBankService";
import { applyPlacementSkipToMasteryPath } from "@/lib/masteryPathService";
import { progressRepository } from "@/services/storage";
import { triggerSelectionHaptic, triggerSuccessHaptic } from "@/lib/haptics";
import { ConfirmSheetModal } from "@/components/ConfirmSheetModal";
import type { AttemptRecord } from "@/types";

const DIAGNOSTIC_RESULT_KEY = "upword_diagnostic_cat_result_v2";
const TOTAL_ADAPTIVE_QUESTIONS = 15;

function buildDiagnosticQuestionPool(seed: number): AdaptiveQuestion[] {
  const metaBandById = new Map<string, CefrBand>(
    CURRICULUM_META.map((m) => [m.id, m.cefrBand]),
  );
  const stageFallbackBands: CefrBand[] = ["A1", "A2", "B1", "B2", "C1"];
  const list: AdaptiveQuestion[] = [];
  UPWORD_CURRICULUM.forEach((mod) => {
    const band =
      metaBandById.get(mod.id) ??
      stageFallbackBands[Math.max(0, Math.min(4, (mod.stageNumber ?? 1) - 1))];
    for (const q of mod.questions || []) {
      const rawItem: AdaptiveQuestion = {
        id: q.id,
        question: q.question,
        options: q.options,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
        category: mod.title,
        cefrBand: band,
      };
      list.push(shuffleQuestionOptionsWithSeed(rawItem, seed));
    }
  });
  return list;
}

export interface DiagnosticViewProps {
  onRecordAttempt?: (attempt: Omit<AttemptRecord, "id" | "created_at">) => void;
  onCalibrateCefr?: (cefrLevel: string) => void;
  onOpenRoadmap?: () => void;
}

export function DiagnosticView({
  onRecordAttempt,
  onCalibrateCefr,
  onOpenRoadmap,
}: DiagnosticViewProps = {}) {
  const [sessionSeed, setSessionSeed] = useState<number>(() => Date.now());
  const questionPool: AdaptiveQuestion[] = useMemo(
    () => buildDiagnosticQuestionPool(sessionSeed),
    [sessionSeed],
  );

  const [savedResult, setSavedResult] = useState<AdaptivePlacementResult | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const raw = localStorage.getItem(DIAGNOSTIC_RESULT_KEY);
      return raw ? (JSON.parse(raw) as AdaptivePlacementResult) : null;
    } catch {
      return null;
    }
  });

  const [phase, setPhase] = useState<"intro" | "running" | "result">(() =>
    savedResult ? "result" : "intro",
  );
  const [difficultyIdx, setDifficultyIdx] = useState<number>(2); // Start at B1
  const [records, setRecords] = useState<AdaptiveAnswerRecord[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<AdaptiveQuestion | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [retakeConfirmOpen, setRetakeConfirmOpen] = useState(false);

  const usedIdsRef = useRef<Set<string>>(new Set());
  const startedAtRef = useRef<number>(Date.now());

  const startTest = () => {
    void triggerSelectionHaptic();
    const nextSeed = Math.max(Date.now(), sessionSeed + 1);
    const freshPool = buildDiagnosticQuestionPool(nextSeed);
    setSessionSeed(nextSeed);
    usedIdsRef.current = new Set();
    startedAtRef.current = Date.now();
    setDifficultyIdx(2);
    setRecords([]);
    setSelectedOption(null);
    const first = pickNextAdaptiveQuestion(freshPool, usedIdsRef.current, 2);
    if (first) usedIdsRef.current.add(first.id);
    setCurrentQuestion(first);
    setPhase("running");
  };

  const handleChooseOption = (opt: string) => {
    if (!currentQuestion || selectedOption) return;
    void triggerSelectionHaptic();
    setSelectedOption(opt);
  };

  const handleNextStep = async () => {
    if (!currentQuestion || !selectedOption) return;

    const isCorrect =
      selectedOption.trim().toLowerCase() ===
      currentQuestion.correctAnswer.trim().toLowerCase();
    const record: AdaptiveAnswerRecord = {
      question: currentQuestion,
      userAnswer: selectedOption,
      isCorrect,
      difficultyIndex: difficultyIdx,
    };
    const nextRecords = [...records, record];
    setRecords(nextRecords);

    if (nextRecords.length >= TOTAL_ADAPTIVE_QUESTIONS) {
      void triggerSuccessHaptic();
      const placed = evaluateAdaptivePlacement(nextRecords);
      setSavedResult(placed);
      setPhase("result");

      try {
        localStorage.setItem(DIAGNOSTIC_RESULT_KEY, JSON.stringify(placed));
      } catch {
        // ignore
      }

      const wrongInputs = nextRecords
        .filter((r) => !r.isCorrect)
        .map((r) => ({
          id: r.question.id,
          sourceType: "diagnostic" as const,
          question: r.question.question,
          options: r.question.options,
          correctAnswer: r.question.correctAnswer,
          userAnswer: r.userAnswer,
          explanation: r.question.explanation,
          ruleCategory: r.question.category,
        }));
      if (wrongInputs.length > 0) {
        recordMistakes(wrongInputs);
      }

      const timeTakenSeconds = Math.max(
        10,
        Math.round((Date.now() - startedAtRef.current) / 1000),
      );
      await progressRepository.recordPracticeScore(
        placed.correctCount,
        placed.totalQuestions,
      );
      applyPlacementSkipToMasteryPath(placed.cefrLevel);
      onCalibrateCefr?.(placed.cefrLevel);
      onRecordAttempt?.({
        attempt_type: "diagnostic",
        subject_category: "Diagnostik Adaptif CEFR",
        score: placed.scorePct,
        total_questions: placed.totalQuestions,
        correct_answers: placed.correctCount,
        time_taken_seconds: timeTakenSeconds,
        band_or_cefr: `CEFR ${placed.cefrLevel} · ${placed.estimatedIeltsBand}`,
      });
      return;
    }

    const nextDiff = nextAdaptiveDifficultyIndex(difficultyIdx, isCorrect);
    setDifficultyIdx(nextDiff);
    const nextQ = pickNextAdaptiveQuestion(questionPool, usedIdsRef.current, nextDiff);
    if (nextQ) {
      usedIdsRef.current.add(nextQ.id);
      setCurrentQuestion(nextQ);
      setSelectedOption(null);
    }
  };

  if (phase === "intro") {
    return (
      <div className="space-y-4">
        <div className="sol c-mauve hc" style={{ minHeight: 210 }}>
          <div className="between" style={{ alignItems: "center" }}>
            <span className="chip">
              <Sparkles className="w-3.5 h-3.5" /> Adaptive CAT · 4 Menit
            </span>
            <span className="chip">A1 - C1</span>
          </div>
          <div style={{ marginTop: 14 }}>
            <h1 className="text-2xl sm:text-3xl font-bold m-0">
              Tes Penempatan Adaptif CEFR
            </h1>
            <p className="text-sm opacity-90 mt-2 leading-relaxed">
              Hanya 15 soal cerdas satu per layar. Tingkat kesulitan naik otomatis saat kamu benar dan menyesuaikan saat salah untuk memetakan level CEFR serta estimasi Band IELTS/TOEFL secara presisi.
            </p>
          </div>
        </div>

        <div className="sf sol" style={{ padding: 18 }}>
          <div className="space-y-3 text-sm">
            <div className="between">
              <span className="mut">Jumlah Soal</span>
              <strong>15 Butir Adaptif</strong>
            </div>
            <div className="between">
              <span className="mut">Estimasi Waktu</span>
              <strong>3 - 5 Menit</strong>
            </div>
            <div className="between">
              <span className="mut">Kalibrasi Otomatis</span>
              <strong>Profil CEFR &amp; Mistake Review</strong>
            </div>
          </div>

          <button type="button" className="cta" onClick={startTest}>
            <span>Mulai Diagnostik Adaptif</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  if (phase === "result" && savedResult) {
    return (
      <div className="space-y-4">
        <div className="sol c-dune hc" style={{ minHeight: 224 }}>
          <div className="between" style={{ alignItems: "center" }}>
            <span className="chip">Kalibrasi Level Selesai</span>
            <span className="chip">Akurasi {savedResult.scorePct}%</span>
          </div>
          <div style={{ marginTop: 14 }}>
            <div className="between" style={{ alignItems: "flex-end" }}>
              <div className="big" style={{ fontSize: "clamp(64px, 20vw, 88px)" }}>
                {savedResult.cefrLevel}
              </div>
              <Award className="w-8 h-8 opacity-85 mb-2" />
            </div>
            <p className="text-sm font-semibold mt-2 m-0">
              Estimasi: {savedResult.estimatedIeltsBand} · {savedResult.estimatedToeflRange}
            </p>
            <p className="text-xs opacity-90 mt-2 leading-relaxed m-0">
              {savedResult.summaryId}
            </p>
          </div>
        </div>

        <div className="sf sol" style={{ padding: 18 }}>
          <strong className="block text-sm mb-2">
            Ringkasan Hasil ({savedResult.correctCount}/{savedResult.totalQuestions} benar)
          </strong>
          {savedResult.weakCategories.length > 0 ? (
            <div className="space-y-2">
              <p className="mut text-xs m-0">
                Topik prioritas yang otomatis disimpan ke Mistake Review:
              </p>
              <div className="flex flex-wrap gap-2">
                {savedResult.weakCategories.map((cat) => (
                  <span key={cat} className="tag">
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <p className="mut text-xs m-0">
              Luar biasa! Seluruh butir uji adaptif berhasil diselesaikan dengan sangat akurat.
            </p>
          )}

          {onOpenRoadmap && (
            <button
              type="button"
              className="cta"
              style={{ marginTop: 14 }}
              onClick={onOpenRoadmap}
            >
              <span>Buka Peta Harian Level {savedResult.cefrLevel}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            className="cta-soft"
            style={{ marginTop: 10 }}
            onClick={() => setRetakeConfirmOpen(true)}
          >
            <RotateCcw className="w-4 h-4" />
            <span>Uji Ulang Penempatan CEFR</span>
          </button>
        </div>

        <ConfirmSheetModal
          isOpen={retakeConfirmOpen}
          title="Ulangi Tes Penempatan CEFR?"
          message="Hasil kalibrasi CEFR sebelumnya akan diperbarui berdasarkan skor sesi adaptif terbaru."
          confirmLabel="Mulai Ulang"
          cancelLabel="Batal"
          onCancel={() => setRetakeConfirmOpen(false)}
          onConfirm={() => {
            setRetakeConfirmOpen(false);
            startTest();
          }}
        />
      </div>
    );
  }

  if (!currentQuestion) return null;

  const stepNum = records.length + 1;
  const pct = Math.round((stepNum / TOTAL_ADAPTIVE_QUESTIONS) * 100);
  const currentBandLabel = CEFR_ORDER[difficultyIdx];
  const isAnswered = selectedOption !== null;
  const isRightNow =
    isAnswered &&
    selectedOption.trim().toLowerCase() ===
      currentQuestion.correctAnswer.trim().toLowerCase();

  return (
    <div className="space-y-4">
      <div className="between" style={{ alignItems: "center" }}>
        <span className="eyebrow">
          Soal {stepNum} dari {TOTAL_ADAPTIVE_QUESTIONS}
        </span>
        <span className="tag">Tingkat Adaptif: CEFR {currentBandLabel}</span>
      </div>

      <div className="hair">
        <i style={{ width: `${pct}%` }} />
      </div>

      <div className="q-stage">
        <div className="qn">
          <span className="truncate">{currentQuestion.category}</span>
        </div>
        <p className="q">{currentQuestion.question}</p>
      </div>

      <div>
        {currentQuestion.options.map((opt, i) => {
          const isPicked = selectedOption === opt;
          const isCorrectOpt =
            opt.trim().toLowerCase() === currentQuestion.correctAnswer.trim().toLowerCase();
          let stateClass = "";
          if (isAnswered) {
            if (isCorrectOpt) stateClass = " ok";
            else if (isPicked) stateClass = " no";
          }
          return (
            <button
              key={`${currentQuestion.id}-${i}`}
              type="button"
              disabled={isAnswered}
              onClick={() => handleChooseOption(opt)}
              className={`opt${stateClass}`}
            >
              <span className="badge">{String.fromCharCode(65 + i)}</span>
              <span style={{ flex: 1 }}>{opt}</span>
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div className="expl">
          <div className="row" style={{ gap: 6, marginBottom: 6 }}>
            {isRightNow ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: "var(--ok)" }} />
            ) : (
              <XCircle className="w-4 h-4 shrink-0" style={{ color: "var(--bad)" }} />
            )}
            <strong
              style={{
                fontSize: 13.5,
                color: isRightNow ? "var(--ok)" : "var(--bad)",
              }}
            >
              {isRightNow
                ? "Tepat! Tingkat kesulitan naik menuju level berikutnya."
                : `Kunci tepat: ${currentQuestion.correctAnswer}`}
            </strong>
          </div>
          <p className="m-0 text-xs leading-relaxed text-[var(--text-secondary)]">
            {currentQuestion.explanation}
          </p>
        </div>
      )}

      <button
        type="button"
        className="cta"
        disabled={!isAnswered}
        onClick={() => void handleNextStep()}
      >
        <span>
          {stepNum >= TOTAL_ADAPTIVE_QUESTIONS
            ? "Lihat Hasil Kalibrasi CEFR"
            : "Lanjut ke Soal Berikutnya"}
        </span>
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
