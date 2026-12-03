import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flag,
  Keyboard,
  LayoutGrid,
  Sparkles,
  X,
} from "lucide-react";
import { triggerSelectionHaptic } from "../lib/haptics";
import { useScrollToTop } from "../lib/scroll";
import { SheetPortal } from "../components/SheetPortal";
import { ConfirmSheetModal } from "../components/ConfirmSheetModal";
import { FourLayerExplanationCard } from "../components/exercises/FourLayerExplanationCard";
import { TopicCheatSheetSheet } from "../components/exercises/TopicCheatSheetSheet";
import {
  buildProductionHint,
  checkProductionAnswer,
  shouldUseProductionSlot,
} from "../lib/productionDrill";
import {
  estimateCefrFromScore,
  estimateIeltsGrammarBand,
  estimateToeflSweScaledScore,
  getAssessmentBatteryById,
  getExerciseTopicById,
  type ExerciseTopicMeta,
} from "../data/structured-exercises-meta";
import {
  isQuestionBookmarked,
  toggleQuestionBookmark,
} from "../lib/mistakeBankService";
import {
  clearQuizDraft,
  writeQuizDraft,
  type UpwordQuizDraft,
} from "../lib/quizDraft";
import { shuffleQuestionOptionsWithSeed } from "../lib/optionShuffle";
import type {
  QuizFontSize,
  QuizResultPayload,
  QuizResultReviewItem,
  QuizSessionConfig,
} from "../types";

let lastQuizAttemptSeed = 0;

function nextQuizAttemptSeed(): number {
  lastQuizAttemptSeed = Math.max(Date.now(), lastQuizAttemptSeed + 1);
  return lastQuizAttemptSeed;
}

const CYCLE_TONES = [
  "c-rose",
  "c-dune",
  "c-mauve",
  "c-graphite",
  "c-crimson",
] as const;

interface QuizScreenProps {
  session: QuizSessionConfig;
  ownerId: string;
  fontSize: QuizFontSize;
  initialDraft?: UpwordQuizDraft | null;
  onBack: () => void;
  onFinish: (result: QuizResultPayload) => void;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({
  session,
  ownerId,
  fontSize,
  initialDraft,
  onBack,
  onFinish,
}) => {
  const [attemptSeed] = useState<number>(() =>
    typeof initialDraft?.attemptSeed === "number"
      ? initialDraft.attemptSeed
      : nextQuizAttemptSeed(),
  );

  const questions = useMemo(() => {
    const baseList = session.questions;
    const ordered =
      initialDraft?.questionIds && initialDraft.questionIds.length > 0
        ? (() => {
            const byId = new Map(baseList.map((q) => [q.id, q]));
            const reconstructed = initialDraft.questionIds
              .map((id) => byId.get(id))
              .filter((q): q is (typeof baseList)[number] => Boolean(q));
            return reconstructed.length > 0 ? reconstructed : baseList;
          })()
        : baseList;

    // Resumed drafts from initialDraft.session already store the exact shuffled options
    // and aligned fourLayer.optionBreakdown from the paused attempt.
    if (initialDraft && session === initialDraft.session) {
      return ordered;
    }

    return ordered.map((q) => shuffleQuestionOptionsWithSeed(q, attemptSeed));
  }, [attemptSeed, initialDraft, session]);

  const [idx, setIdx] = useState(() =>
    Math.min(initialDraft?.currentIndex ?? 0, Math.max(0, questions.length - 1)),
  );
  const [answers, setAnswers] = useState<Record<string, string>>(() => {
    if (!initialDraft) return {};
    const map: Record<string, string> = {};
    questions.forEach((q, i) => {
      const a = initialDraft.answers[i];
      if (a) map[q.id] = a;
    });
    return map;
  });
  const [lockedQuestions, setLockedQuestions] = useState<Record<string, boolean>>({});
  const [flagged, setFlagged] = useState<Set<number>>(
    () => new Set(initialDraft?.flagged ?? []),
  );
  const [instantCoach, setInstantCoach] = useState<boolean>(
    session.source !== "assessment" && !session.isPhasePreTest,
  );
  const [productionEnabled, setProductionEnabled] = useState<boolean>(false);
  const [productionDraft, setProductionDraft] = useState<string>("");
  const [revealedOptionsMap, setRevealedOptionsMap] = useState<Record<string, boolean>>({});
  const [navOpen, setNavOpen] = useState(false);
  const [confirmExitOpen, setConfirmExitOpen] = useState(false);
  const isTimed = session.timeLimitMinutes > 0;
  const [secondsLeft, setSecondsLeft] = useState(
    initialDraft?.timeLeftSeconds ?? (isTimed ? session.timeLimitMinutes * 60 : 0),
  );
  const [finished, setFinished] = useState(false);
  const [bookmarkTick, setBookmarkTick] = useState(0);
  const [cheatSheetTopic, setCheatSheetTopic] = useState<ExerciseTopicMeta | null>(null);

  const startedAtRef = useRef<number>(initialDraft?.startedAt ?? Date.now());
  const answersRef = useRef(answers);
  answersRef.current = answers;
  const secondsLeftRef = useRef(secondsLeft);
  secondsLeftRef.current = secondsLeft;
  const finishedRef = useRef(false);

  const current = questions[idx];

  useEffect(() => {
    document.documentElement.setAttribute("data-quiz-font", fontSize);
  }, [fontSize]);

  // Auto-save quiz draft so paused/interrupted sessions can be resumed
  useEffect(() => {
    if (finished || questions.length === 0) return;
    writeQuizDraft({
      ownerId,
      session: { ...session, questions },
      currentIndex: idx,
      answers: questions.map((q) => answers[q.id] ?? null),
      flagged: Array.from(flagged),
      startedAt: startedAtRef.current,
      timeLeftSeconds: isTimed ? secondsLeft : null,
      attemptSeed,
      questionIds: questions.map((q) => q.id),
      savedAt: Date.now(),
    });
  }, [answers, attemptSeed, finished, flagged, idx, isTimed, ownerId, questions, secondsLeft, session]);

  const handleSubmit = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setFinished(true);
    clearQuizDraft();

    const latestAnswers = answersRef.current;
    let correctCount = 0;
    const allItems: QuizResultReviewItem[] = [];
    const wrongItems: QuizResultPayload["wrongItems"] = [];

    for (const q of questions) {
      const userAns = latestAnswers[q.id] || "";
      const isRight = checkProductionAnswer(userAns, q.correctAnswer, q.acceptedAnswers);
      allItems.push({
        id: q.id,
        question: q.question,
        options: q.options,
        userAnswer: userAns || "(Tidak dijawab)",
        correctAnswer: q.correctAnswer,
        isCorrect: isRight,
        explanation: q.explanation,
        fourLayer: q.fourLayer,
        category: q.category || session.category,
        topicId: q.topicId || session.topicId,
        ...(q.errorTag ? { errorTag: q.errorTag } : {}),
      });

      if (isRight) {
        correctCount += 1;
      } else {
        wrongItems.push({
          id: q.id,
          question: q.question,
          options: q.options,
          userAnswer: userAns || "(Tidak dijawab)",
          correctAnswer: q.correctAnswer,
          explanation: q.explanation,
          fourLayer: q.fourLayer,
          category: q.category || session.category,
          topicId: q.topicId || session.topicId,
          ...(q.errorTag ? { errorTag: q.errorTag } : {}),
        });
      }
    }

    const total = Math.max(1, questions.length);
    const score = Math.round((correctCount / total) * 100);
    const elapsedSec = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));
    const totalSec = session.timeLimitMinutes * 60;
    const taken = isTimed
      ? Math.max(1, Math.min(totalSec, totalSec - secondsLeftRef.current))
      : elapsedSec;

    let bandOrCefr: string | undefined;
    const battery = getAssessmentBatteryById(session.batteryId);
    if (battery) {
      if (battery.scaleType === "toefl_swe") {
        bandOrCefr = estimateToeflSweScaledScore(correctCount, questions.length).label;
      } else if (battery.scaleType === "ielts_gra") {
        bandOrCefr = estimateIeltsGrammarBand(score).label;
      } else {
        bandOrCefr = estimateCefrFromScore(score, battery.cefrBand);
      }
    } else if (session.isPhasePreTest && session.phasePreTestCefr) {
      bandOrCefr = `CEFR ${session.phasePreTestCefr}`;
    } else if (session.topicId) {
      bandOrCefr = getExerciseTopicById(session.topicId)?.cefrLevel;
    }

    const phasePreTestPassed = session.isPhasePreTest
      ? score >= (session.passingScore ?? 80)
      : undefined;

    onFinish({
      source: session.source,
      category: session.category,
      title: session.title,
      score,
      correctCount,
      totalQuestions: questions.length,
      timeTakenSeconds: taken,
      bandOrCefr,
      isDailySprint: session.isDailySprint,
      isDiagnostic: session.isDiagnostic,
      isMistakeDrill: session.isMistakeDrill,
      isPhasePreTest: session.isPhasePreTest,
      phasePreTestPassed,
      phasePreTestNumber: session.phasePreTestNumber,
      phasePreTestCefr: session.phasePreTestCefr,
      phasePreTestModuleIds: session.phasePreTestModuleIds,
      topicId: session.topicId,
      batteryId: session.batteryId,
      passingScore: session.passingScore,
      allItems,
      wrongItems,
    });
  };

  useEffect(() => {
    if (!isTimed || finished) return;
    const t = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(t);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [isTimed, finished]);

  useEffect(() => {
    if (isTimed && secondsLeft === 0 && !finishedRef.current) {
      handleSubmit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isTimed, secondsLeft]);

  useEffect(() => {
    setProductionDraft(current ? answersRef.current[current.id] || "" : "");
  }, [current?.id]);

  useScrollToTop([idx]);

  if (!current) {
    return (
      <section className="screen screen-full quiz-layout">
        <div className="sf sol" style={{ padding: 24, textAlign: "center" }}>
          <p className="mut">Soal belum tersedia untuk sesi ini.</p>
          <button type="button" className="cta" onClick={onBack}>
            Kembali
          </button>
        </div>
      </section>
    );
  }

  const mm = Math.floor(secondsLeft / 60);
  const ss = secondsLeft % 60;
  const pct = Math.round(((idx + 1) / Math.max(1, questions.length)) * 100);
  const selected = answers[current.id];
  const isLocked = Boolean(lockedQuestions[current.id]);
  const isFlagged = flagged.has(idx);
  const answeredCount = Object.keys(answers).length;
  const isCorrectNow =
    selected !== undefined &&
    checkProductionAnswer(selected, current.correctAnswer, current.acceptedAnswers);
  const isExamLocked = session.source === "assessment" || Boolean(session.isPhasePreTest);
  const isOfficialMcqAssessment = isExamLocked || session.batteryId === "assess-toefl-swe";
  const isProductionQuestion = Boolean(
    productionEnabled &&
      !isExamLocked &&
      !isOfficialMcqAssessment &&
      !revealedOptionsMap[current.id] &&
      shouldUseProductionSlot(current, idx, isExamLocked, {
        isOfficialMcqAssessment,
        assessmentId: session.batteryId,
      }),
  );
  const isBookmarked =
    bookmarkTick >= 0 && isQuestionBookmarked(current.question, current.correctAnswer);
  const activeBatteryMeta = getAssessmentBatteryById(session.batteryId);
  const currentTopicMeta = getExerciseTopicById(current.topicId || session.topicId);
  const stageTone =
    activeBatteryMeta?.tone ||
    currentTopicMeta?.tone ||
    CYCLE_TONES[idx % CYCLE_TONES.length];

  const handleSelectOption = (opt: string) => {
    if (instantCoach && isLocked) return;
    void triggerSelectionHaptic();
    setAnswers((prev) => ({ ...prev, [current.id]: opt }));
    if (instantCoach) {
      setLockedQuestions((prev) => ({ ...prev, [current.id]: true }));
    }
  };

  const handleSubmitProduction = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleaned = productionDraft.trim();
    if (!cleaned) return;
    handleSelectOption(cleaned);
  };

  const handleToggleFlag = () => {
    void triggerSelectionHaptic();
    setFlagged((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const handleToggleBookmark = () => {
    void triggerSelectionHaptic();
    toggleQuestionBookmark({
      id: current.id,
      sourceType: "quiz",
      question: current.question,
      options: current.options,
      correctAnswer: current.correctAnswer,
      userAnswer: selected || "",
      explanation: current.explanation,
      ruleCategory: current.category || session.category,
      errorTag: current.errorTag,
      moduleId: current.topicId || session.topicId,
    });
    setBookmarkTick((t) => t + 1);
  };

  return (
    <section className="screen screen-full quiz-layout" id="quiz" aria-label={session.title}>
      {/* Floating Top Bar (.qtop) */}
      <div className="qtop">
        <button
          type="button"
          className="sf round"
          onClick={() => setConfirmExitOpen(true)}
          aria-label="Keluar dari sesi"
        >
          <X className="i" />
        </button>

        <span className="sf pill" aria-label="Sisa waktu">
          <b className="dot" />
          <span>{isTimed ? `${mm}:${ss < 10 ? `0${ss}` : ss}` : "Santai"}</span>
        </span>

        <button
          type="button"
          className="sf round"
          onClick={() => setNavOpen(true)}
          aria-label="Buka peta nomor soal"
        >
          <LayoutGrid className="i" />
        </button>
      </div>

      {/* Mode Pelatih Instan + Intip Rumus */}
      <div
        className="between"
        style={{ alignItems: "center", gap: 8, marginBottom: 12, flexWrap: "wrap" }}
      >
        {!isExamLocked ? (
          <div className="row" style={{ gap: 6, flexWrap: "wrap" }}>
            <button
              type="button"
              className={`chip-pill${productionEnabled ? " on" : ""}`}
              style={{ minHeight: 38, padding: "0 12px", fontSize: 12, display: "inline-flex", alignItems: "center", gap: 5 }}
              onClick={() => setProductionEnabled((v) => !v)}
            >
              <Keyboard className="i" style={{ width: 13, height: 13 }} />
              <span>{productionEnabled ? "Ketik Terpandu" : "Mode PG"}</span>
            </button>
            <button
              type="button"
              className={`chip-pill${instantCoach ? " on" : ""}`}
              style={{ minHeight: 38, padding: "0 13px", fontSize: 12, display: "inline-flex", alignItems: "center", gap: 6 }}
              onClick={() => setInstantCoach((v) => !v)}
            >
              <Sparkles className="i" style={{ width: 13, height: 13 }} />
              <span>{instantCoach ? "Pelatih Instan" : "Mode Ujian"}</span>
            </button>
            {currentTopicMeta && (
              <button
                type="button"
                className="chip-pill"
                style={{ minHeight: 38, padding: "0 12px", fontSize: 12, display: "inline-flex", alignItems: "center", gap: 5 }}
                onClick={() => setCheatSheetTopic(currentTopicMeta)}
              >
                <BookOpen className="i" style={{ width: 13, height: 13 }} />
                <span>Rumus</span>
              </button>
            )}
          </div>
        ) : (
          <span className="mut" style={{ fontSize: 12, fontWeight: 600 }}>
            {session.isPhasePreTest
              ? `Pre-Test Lewati Fase ${session.phasePreTestCefr || ""} · 100% PG · Target >= ${session.passingScore ?? 80}%`
              : `Simulasi CBT Resmi · 100% PG${session.passingScore ? ` · PG ${session.passingScore}%` : ""}`}
          </span>
        )}
      </div>

      {/* Liquid Glass Jewel Card Stage */}
      <div
        className={`sol ${stageTone} glass-stage-card`}
        style={{
          padding: 18,
          marginBottom: 14,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        {/* Progress Hairline */}
        <div
          style={{
            height: 4,
            borderRadius: 999,
            background: "rgba(255, 255, 255, 0.20)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${pct}%`,
              borderRadius: 999,
              background: "#ffffff",
              transition: "width 0.25s ease",
            }}
          />
        </div>

        {/* Stage Header: Category/Counter + Bookmark & Flag Pills */}
        <div className="between" style={{ alignItems: "center", gap: 8 }}>
          <span
            style={{
              fontSize: 12.5,
              fontWeight: 700,
              color: "rgba(255, 255, 255, 0.88)",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              minWidth: 0,
            }}
          >
            {current.category || session.category} · {idx + 1} dari {questions.length}
          </span>

          <div className="row" style={{ gap: 6, flex: "none" }}>
            <button
              type="button"
              className={`glass-pill-btn${isBookmarked ? " is-active" : ""}`}
              style={{ minHeight: 36, padding: "0 10px" }}
              onClick={handleToggleBookmark}
              aria-pressed={isBookmarked}
              aria-label={isBookmarked ? "Hapus bookmark soal" : "Simpan bookmark soal"}
            >
              <Bookmark
                style={{ width: 13, height: 13, fill: isBookmarked ? "currentColor" : "none" }}
              />
            </button>
            <button
              type="button"
              className={`glass-pill-btn${isFlagged ? " is-active" : ""}`}
              style={{ minHeight: 36, padding: "0 12px" }}
              onClick={handleToggleFlag}
              aria-pressed={isFlagged}
            >
              <Flag style={{ width: 13, height: 13 }} />
              <span>Ragu</span>
            </button>
          </div>
        </div>

        {/* Question Prompt Subpanel */}
        <div
          className="glass-subpanel"
          style={{
            padding: 15,
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          {current.passageText && (
            <div
              style={{
                padding: 12,
                borderRadius: 14,
                background: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                fontSize: "var(--quiz-opt-size)",
                lineHeight: 1.55,
                color: "rgba(255, 255, 255, 0.92)",
              }}
            >
              {current.passageTitle && (
                <strong style={{ display: "block", marginBottom: 5, color: "#ffffff" }}>
                  {current.passageTitle}
                </strong>
              )}
              {current.passageText}
            </div>
          )}

          {isProductionQuestion && current.productionCue && (
            <div>
              <span className="glass-cue-badge">
                <Sparkles style={{ width: 12, height: 12 }} />
                <span>{current.productionCue}</span>
              </span>
            </div>
          )}

          <p
            className="q"
            style={{
              margin: 0,
              color: "#ffffff",
              fontWeight: 600,
            }}
          >
            {current.question}
          </p>
        </div>

        {/* Guided Production Input OR Liquid Glass Answer Options */}
        {isProductionQuestion ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div className="between" style={{ alignItems: "center", gap: 8, flexWrap: "wrap" }}>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  color: "rgba(255, 255, 255, 0.86)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <Keyboard style={{ width: 13, height: 13 }} />
                Ketik Terpandu
              </span>
              <span style={{ fontSize: 11.5, fontWeight: 600, color: "rgba(255, 255, 255, 0.82)" }}>
                {buildProductionHint(current.correctAnswer)}
              </span>
            </div>

            <form
              onSubmit={handleSubmitProduction}
              style={{ display: "flex", flexDirection: "column", gap: 10 }}
            >
              <input
                type="text"
                className="glass-input"
                value={productionDraft}
                onChange={(e) => setProductionDraft(e.target.value)}
                disabled={instantCoach && isLocked}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                placeholder="Ketik kata/frasa Inggris untuk mengisi ___ ..."
                aria-label="Ketik jawaban Bahasa Inggris"
              />
              {!(instantCoach && isLocked) && (
                <div className="row" style={{ gap: 8 }}>
                  <button
                    type="submit"
                    className="glass-cta-btn"
                    disabled={!productionDraft.trim()}
                    style={{ flex: 1, minHeight: 44 }}
                  >
                    Kunci Jawaban
                  </button>
                  <button
                    type="button"
                    className="glass-pill-btn"
                    style={{ minHeight: 44, padding: "0 14px", borderRadius: 14 }}
                    onClick={() =>
                      setRevealedOptionsMap((prev) => ({ ...prev, [current.id]: true }))
                    }
                  >
                    Lihat Opsi A-D
                  </button>
                </div>
              )}
            </form>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
            {current.options.map((opt, optionIdx) => {
              const isPicked = selected === opt;
              const isRightOption = checkProductionAnswer(
                opt,
                current.correctAnswer,
                current.acceptedAnswers,
              );
              const letter = String.fromCharCode(65 + optionIdx);

              let stateClass = "";
              if (instantCoach && isLocked) {
                if (isRightOption) stateClass = " is-correct";
                else if (isPicked) stateClass = " is-wrong";
                else stateClass = " is-dim";
              } else if (isPicked) {
                stateClass = " is-selected";
              }

              return (
                <button
                  key={`${current.id}-${optionIdx}`}
                  type="button"
                  onClick={() => handleSelectOption(opt)}
                  disabled={instantCoach && isLocked}
                  aria-pressed={isPicked}
                  className={`glass-opt-btn${stateClass}`}
                  style={{ fontSize: "var(--quiz-opt-size)" }}
                >
                  <span className="glass-opt-key">{letter}</span>
                  <span style={{ flex: 1, fontWeight: 500, lineHeight: 1.42 }}>{opt}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Instant Coach Explanation Card (.expl) */}
      {instantCoach && isLocked && (
        <div className="expl" style={{ marginBottom: 14 }}>
          <strong
            style={{
              display: "block",
              fontSize: 13.5,
              marginBottom: 6,
              color: isCorrectNow ? "var(--ok)" : "var(--bad)",
            }}
          >
            {isCorrectNow
              ? "Tepat! Struktur & logika bahasa sudah pas."
              : `Jawaban tepat: ${current.correctAnswer}`}
          </strong>
          {!isCorrectNow && selected && !current.fourLayer && (
            <p style={{ margin: "0 0 6px", fontSize: 12.5, color: "var(--mut)" }}>
              Pilihanmu ({selected}) belum sesuai dengan konteks atau kaidah kalimat. Bandingkan dengan kunci benar di atas.
            </p>
          )}
          <FourLayerExplanationCard
            fourLayer={current.fourLayer}
            plainExplanation={current.explanation}
            userAnswer={selected}
            isCorrect={isCorrectNow}
            onOpenCheatSheet={
              currentTopicMeta ? () => setCheatSheetTopic(currentTopicMeta) : undefined
            }
          />
        </div>
      )}

      {/* Sticky Safe-Area Bottom Navigation Bar */}
      <div className="studio-bottombar" style={{ marginTop: "auto" }}>
        <button
          type="button"
          className="cta-soft"
          style={{ width: "auto", minWidth: 112, borderRadius: 18 }}
          disabled={idx === 0}
          onClick={() => setIdx((p) => Math.max(0, p - 1))}
        >
          <ChevronLeft className="i" style={{ width: 16, height: 16 }} />
          <span>Prev</span>
        </button>

        {idx < questions.length - 1 ? (
          <button
            type="button"
            className="cta"
            style={{ marginTop: 0, flex: 1, borderRadius: 18 }}
            onClick={() => setIdx((p) => Math.min(questions.length - 1, p + 1))}
          >
            <span>Selanjutnya</span>
            <ChevronRight className="i" style={{ width: 16, height: 16 }} />
          </button>
        ) : (
          <button
            type="button"
            className="cta"
            style={{ marginTop: 0, flex: 1, borderRadius: 18 }}
            onClick={handleSubmit}
          >
            <CheckCircle2 className="i" style={{ width: 16, height: 16 }} />
            <span>Selesaikan Sesi</span>
          </button>
        )}
      </div>

      {/* Bottom Sheet Question Navigator (.shade > .sheet > .grid-num) */}
      {navOpen && (
        <SheetPortal>
          <div
            className="shade"
            onClick={() => setNavOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Peta nomor soal"
          >
            <div className="sheet" onClick={(e) => e.stopPropagation()}>
              <div className="sheet-handle" aria-hidden="true" />
              <div className="between" style={{ alignItems: "center" }}>
                <div>
                  <span className="mut" style={{ fontSize: 12, fontWeight: 600 }}>
                    Navigasi Cepat
                  </span>
                  <h2 style={{ margin: "2px 0 0", fontSize: 20, fontWeight: 600 }}>
                    {answeredCount}/{questions.length} Soal Terjawab
                  </h2>
                </div>
                <button
                  type="button"
                  className="sf round"
                  onClick={() => setNavOpen(false)}
                  aria-label="Tutup peta soal"
                >
                  <X className="i" />
                </button>
              </div>

              <div className="sheet-stats">
                <span className="sheet-stat-pill">
                  <span className="quiz-status-dot quiz-status-glass is-green" />
                  Terjawab ({answeredCount})
                </span>
                <span className="sheet-stat-pill">
                  <span className="quiz-status-dot quiz-flag-dot" />
                  Ragu-ragu ({flagged.size})
                </span>
              </div>

              <div className="grid-num">
                {questions.map((q, qIndex) => {
                  const hasAnswer = Boolean(answers[q.id]);
                  const isCurrent = qIndex === idx;
                  const isMarked = flagged.has(qIndex);
                  return (
                    <button
                      key={q.id}
                      type="button"
                      aria-label={`Soal nomor ${qIndex + 1}`}
                      aria-current={isCurrent ? "step" : undefined}
                      className={`quiz-status-glass${hasAnswer ? " is-green" : ""}${isCurrent ? " cur" : ""}${isMarked ? " flg" : ""}`}
                      onClick={() => {
                        setIdx(qIndex);
                        setNavOpen(false);
                      }}
                    >
                      {qIndex + 1}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                className="cta"
                onClick={() => {
                  setNavOpen(false);
                  handleSubmit();
                }}
              >
                Kumpulkan &amp; Lihat Pembahasan
              </button>
            </div>
          </div>
        </SheetPortal>
      )}

      <TopicCheatSheetSheet
        topic={cheatSheetTopic}
        onClose={() => setCheatSheetTopic(null)}
      />

      <ConfirmSheetModal
        isOpen={confirmExitOpen}
        title="Jeda Sesi Latihan?"
        message="Progres jawabanmu otomatis tersimpan sebagai sesi tertunda di Beranda sehingga bisa dilanjutkan kapan saja."
        confirmLabel="Simpan & Keluar"
        cancelLabel="Lanjut Mengerjakan"
        onCancel={() => setConfirmExitOpen(false)}
        onConfirm={() => {
          setConfirmExitOpen(false);
          onBack();
        }}
      />
    </section>
  );
};
