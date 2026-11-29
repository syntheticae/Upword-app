import React, { useEffect, useRef, useState } from "react";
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
  Volume2,
  X,
} from "lucide-react";
import {
  getPreferredDialect,
  playTextToSpeech,
  stopTextToSpeech,
} from "../services/speech";
import { triggerSelectionHaptic } from "../lib/haptics";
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
import type {
  QuizFontSize,
  QuizResultPayload,
  QuizResultReviewItem,
  QuizSessionConfig,
} from "../types";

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
  const questions = session.questions;
  const [idx, setIdx] = useState(initialDraft?.currentIndex ?? 0);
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
    session.source !== "assessment",
  );
  const [productionEnabled, setProductionEnabled] = useState<boolean>(true);
  const [productionDraft, setProductionDraft] = useState<string>("");
  const [revealedOptionsMap, setRevealedOptionsMap] = useState<Record<string, boolean>>({});
  const [navOpen, setNavOpen] = useState(false);
  const [confirmExitOpen, setConfirmExitOpen] = useState(false);
  const isTimed = session.timeLimitMinutes > 0;
  const [secondsLeft, setSecondsLeft] = useState(
    initialDraft?.timeLeftSeconds ?? (isTimed ? session.timeLimitMinutes * 60 : 0),
  );
  const [finished, setFinished] = useState(false);
  const [speaking, setSpeaking] = useState(false);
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

  useEffect(() => {
    return () => {
      stopTextToSpeech();
    };
  }, []);

  // Auto-save quiz draft so paused/interrupted sessions can be resumed
  useEffect(() => {
    if (finished || questions.length === 0) return;
    writeQuizDraft({
      ownerId,
      session,
      currentIndex: idx,
      answers: questions.map((q) => answers[q.id] ?? null),
      flagged: Array.from(flagged),
      startedAt: startedAtRef.current,
      timeLeftSeconds: isTimed ? secondsLeft : null,
      savedAt: Date.now(),
    });
  }, [answers, finished, flagged, idx, isTimed, ownerId, questions, secondsLeft, session]);

  const handleSubmit = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setFinished(true);
    clearQuizDraft();
    stopTextToSpeech();

    const latestAnswers = answersRef.current;
    let correctCount = 0;
    const allItems: QuizResultReviewItem[] = [];
    const wrongItems: QuizResultPayload["wrongItems"] = [];

    for (const q of questions) {
      const userAns = latestAnswers[q.id] || "";
      const isRight = checkProductionAnswer(userAns, q.correctAnswer);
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
    } else if (session.topicId) {
      bandOrCefr = getExerciseTopicById(session.topicId)?.cefrLevel;
    }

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
    selected !== undefined && checkProductionAnswer(selected, current.correctAnswer);
  const isProductionQuestion = Boolean(
    productionEnabled &&
      !revealedOptionsMap[current.id] &&
      shouldUseProductionSlot(current, idx, session.source === "assessment"),
  );
  const isBookmarked = bookmarkTick >= 0 && isQuestionBookmarked(current.question, current.correctAnswer);
  const currentTopicMeta = getExerciseTopicById(current.topicId || session.topicId);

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
    });
    setBookmarkTick((t) => t + 1);
  };

  const handleSpeak = (text: string, lang?: "en-US" | "en-GB") => {
    setSpeaking(true);
    playTextToSpeech(text, {
      lang: lang || getPreferredDialect(),
      rate: 0.92,
      onEnd: () => setSpeaking(false),
      onError: () => setSpeaking(false),
    });
  };

  return (
    <section className="screen screen-full quiz-layout" id="quiz" aria-label={session.title}>
      {/* Floating Top Bar (.qtop) */}
      <div className="qtop">
        <button
          type="button"
          className="glass round"
          onClick={() => setConfirmExitOpen(true)}
          aria-label="Keluar dari sesi"
        >
          <X className="i" />
        </button>

        <span className="glass pill" aria-label="Sisa waktu">
          <b className="dot" />
          <span>{isTimed ? `${mm}:${ss < 10 ? `0${ss}` : ss}` : "Santai"}</span>
        </span>

        <button
          type="button"
          className="glass round"
          onClick={() => setNavOpen(true)}
          aria-label="Buka peta nomor soal"
        >
          <LayoutGrid className="i" />
        </button>
      </div>

      {/* Mode Pelatih Instan + Intip Rumus + Audio Bar */}
      <div
        className="between"
        style={{ alignItems: "center", gap: 8, marginBottom: 12, flexWrap: "wrap" }}
      >
        {session.source !== "assessment" ? (
          <div className="row" style={{ gap: 6, flexWrap: "wrap" }}>
            <button
              type="button"
              className={`chip-pill${productionEnabled ? " on" : ""}`}
              style={{ minHeight: 42, padding: "0 12px", fontSize: 12, display: "inline-flex", alignItems: "center", gap: 5 }}
              onClick={() => setProductionEnabled((v) => !v)}
            >
              <Keyboard className="i" style={{ width: 13, height: 13 }} />
              <span>{productionEnabled ? "Mode Ketik" : "Mode PG"}</span>
            </button>
            <button
              type="button"
              className={`chip-pill${instantCoach ? " on" : ""}`}
              style={{ minHeight: 42, padding: "0 13px", fontSize: 12, display: "inline-flex", alignItems: "center", gap: 6 }}
              onClick={() => setInstantCoach((v) => !v)}
            >
              <Sparkles className="i" style={{ width: 13, height: 13 }} />
              <span>{instantCoach ? "Pelatih Instan" : "Mode Ujian"}</span>
            </button>
            {currentTopicMeta && (
              <button
                type="button"
                className="chip-pill"
                style={{ minHeight: 42, padding: "0 12px", fontSize: 12, display: "inline-flex", alignItems: "center", gap: 5 }}
                onClick={() => setCheatSheetTopic(currentTopicMeta)}
              >
                <BookOpen className="i" style={{ width: 13, height: 13 }} />
                <span>Intip Rumus</span>
              </button>
            )}
          </div>
        ) : (
          <span className="mut" style={{ fontSize: 12, fontWeight: 600 }}>
            Simulasi CBT Resmi{session.passingScore ? ` · PG ${session.passingScore}%` : ""}
          </span>
        )}

        <div className="row" style={{ gap: 6 }}>
          <button
            type="button"
            className={`chip-pill${speaking ? " on" : ""}`}
            style={{ minHeight: 42, padding: "0 12px", fontSize: 12, display: "inline-flex", alignItems: "center", gap: 5 }}
            onClick={() => handleSpeak(current.question, "en-US")}
            aria-label="Dengarkan soal aksen Amerika"
          >
            <Volume2 className="i" style={{ width: 13, height: 13 }} />
            <span>US</span>
          </button>
          <button
            type="button"
            className="chip-pill"
            style={{ minHeight: 42, padding: "0 12px", fontSize: 12, display: "inline-flex", alignItems: "center", gap: 5 }}
            onClick={() => handleSpeak(current.question, "en-GB")}
            aria-label="Dengarkan soal aksen Inggris"
          >
            <Volume2 className="i" style={{ width: 13, height: 13 }} />
            <span>UK</span>
          </button>
        </div>
      </div>

      {/* Progress Hairline */}
      <div className="hair">
        <i style={{ width: `${pct}%` }} />
      </div>

      {/* Question Stage Liquid Glass Card (.q-stage) */}
      <div className="q-stage">
        <div className="qn">
          <span
            style={{
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {current.category || session.category} · {idx + 1} dari {questions.length}
          </span>

          <div className="row" style={{ gap: 6, flex: "none" }}>
            <button
              type="button"
              className={`flag${isBookmarked ? " on" : ""}`}
              style={{ minHeight: 40, padding: "0 10px" }}
              onClick={handleToggleBookmark}
              aria-pressed={isBookmarked}
              aria-label={isBookmarked ? "Hapus bookmark soal" : "Simpan bookmark soal"}
            >
              <Bookmark style={{ width: 13, height: 13, fill: isBookmarked ? "currentColor" : "none" }} />
            </button>
            <button
              type="button"
              className={`flag${isFlagged ? " on" : ""}`}
              style={{ minHeight: 40 }}
              onClick={handleToggleFlag}
              aria-pressed={isFlagged}
            >
              <Flag style={{ width: 13, height: 13 }} />
              <span>Ragu</span>
            </button>
          </div>
        </div>

        {current.passageText && (
          <div
            style={{
              padding: 14,
              borderRadius: 18,
              background: "var(--ctrl)",
              border: "1px solid var(--line)",
              marginTop: 12,
              fontSize: "var(--quiz-opt-size)",
              lineHeight: 1.55,
            }}
          >
            {current.passageTitle && (
              <strong style={{ display: "block", marginBottom: 6 }}>
                {current.passageTitle}
              </strong>
            )}
            {current.passageText}
          </div>
        )}

        <p className="q">{current.question}</p>
      </div>

      {/* Active Production Recall Input OR Rounded Liquid Glass Answer Options (.opt) */}
      {isProductionQuestion ? (
        <div
          className="sf sol"
          style={{
            padding: 16,
            borderRadius: 22,
            marginBottom: 14,
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <div className="between" style={{ alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <Keyboard style={{ width: 13, height: 13 }} />
              Recall Produksi Aktif (Ketik)
            </span>
            <span className="mut" style={{ fontSize: 11.5, fontWeight: 600 }}>
              {buildProductionHint(current.correctAnswer)}
            </span>
          </div>

          <form onSubmit={handleSubmitProduction} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <input
              type="text"
              value={productionDraft}
              onChange={(e) => setProductionDraft(e.target.value)}
              disabled={instantCoach && isLocked}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="Ketik kata/frasa Inggris untuk mengisi ___ ..."
              aria-label="Ketik jawaban Bahasa Inggris"
              style={{
                width: "100%",
                minHeight: 46,
                padding: "0 14px",
                borderRadius: 14,
                border: "1px solid var(--line)",
                background: "var(--ctrl)",
                color: "var(--ink)",
                fontSize: 15,
                fontWeight: 600,
                fontFamily: "inherit",
              }}
            />
            {!(instantCoach && isLocked) && (
              <div className="row" style={{ gap: 8 }}>
                <button
                  type="submit"
                  className="cta"
                  disabled={!productionDraft.trim()}
                  style={{ marginTop: 0, flex: 1, minHeight: 44, borderRadius: 14 }}
                >
                  {session.source === "assessment" ? "Simpan Jawaban" : "Kunci Jawaban"}
                </button>
                {session.source !== "assessment" && (
                  <button
                    type="button"
                    className="cta-soft"
                    style={{ width: "auto", minHeight: 44, padding: "0 14px", borderRadius: 14, fontSize: 12 }}
                    onClick={() =>
                      setRevealedOptionsMap((prev) => ({ ...prev, [current.id]: true }))
                    }
                  >
                    Lihat Opsi A-D
                  </button>
                )}
              </div>
            )}
          </form>
        </div>
      ) : (
        <div>
          {current.options.map((opt, optionIdx) => {
            const isPicked = selected === opt;
            const isRightOption = checkProductionAnswer(opt, current.correctAnswer);
            const letter = String.fromCharCode(65 + optionIdx);

            let stateClass = "";
            if (instantCoach && isLocked) {
              if (isRightOption) stateClass = " ok";
              else if (isPicked) stateClass = " no";
            } else if (isPicked) {
              stateClass = " sel";
            }

            return (
              <button
                key={`${current.id}-${optionIdx}`}
                type="button"
                onClick={() => handleSelectOption(opt)}
                aria-pressed={isPicked}
                className={`opt${stateClass}`}
              >
                <span className="badge">{letter}</span>
                <span style={{ flex: 1 }}>{opt}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Instant Coach Explanation Card (.expl) */}
      {instantCoach && isLocked && (
        <div className="expl" style={{ marginBottom: 14 }}>
          <div className="between" style={{ alignItems: "center", gap: 8, marginBottom: 6 }}>
            <strong
              style={{
                fontSize: 13.5,
                color: isCorrectNow ? "var(--ok)" : "var(--bad)",
              }}
            >
              {isCorrectNow
                ? "Tepat! Struktur & logika bahasa sudah pas."
                : `Jawaban tepat: ${current.correctAnswer}`}
            </strong>
            <button
              type="button"
              className="chip-pill"
              style={{ minHeight: 40, padding: "0 12px", fontSize: 12, display: "inline-flex", alignItems: "center", gap: 4, flex: "none" }}
              onClick={() => handleSpeak(current.correctAnswer)}
              aria-label="Dengarkan jawaban benar"
            >
              <Volume2 className="i" style={{ width: 13, height: 13 }} />
              <span>Dengar</span>
            </button>
          </div>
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
          stopTextToSpeech();
          onBack();
        }}
      />
    </section>
  );
};
