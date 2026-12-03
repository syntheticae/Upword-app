import React, { useEffect, useMemo, useState } from "react";
import { Archive, ArrowRight, BookOpen, CheckCircle2, Circle, Flame, Layers, Search, X, Zap } from "lucide-react";
import { progressRepository } from "../services/storage";
import { UPWORD_STORAGE_KEYS } from "../lib/storageKeys";
import {
  getDueMistakes,
  getMistakeCount,
  getMistakeItems,
  getTopErrorTags,
  MISTAKES_UPDATED_EVENT,
  type ErrorTagId,
  type ErrorTagSummary,
} from "../lib/mistakeBankService";
import {
  CURRICULUM_META,
  CURRICULUM_MODULE_COUNT,
  REQUIRED_CURRICULUM_ID_SET,
  ROADMAP_PHASES,
  normalizeActiveCompletedTopics,
} from "../data/curriculumMeta";
import { EXERCISE_TOPICS } from "../data/structured-exercises-meta";
import { reconcilePersistedRoadmap } from "../lib/roadmapEngine";
import { shuffleQuestionOptionsWithSeed } from "../lib/optionShuffle";
import { toLocalISO } from "../lib/widgetSnapshot";
import { triggerSelectionHaptic, triggerSuccessHaptic } from "../lib/haptics";
import type { UpwordQuizDraft } from "../lib/quizDraft";
import type { RoadmapDayPlan, RoadmapTask } from "../types/roadmap";
import type { AttemptRecord, ExamPlan, ProfileRecord, SmartDailyMission, ThemeMode } from "../types";
import "./homeCards.css";

interface HomeScreenProps {
  profile: ProfileRecord;
  isGuest: boolean;
  theme: ThemeMode;
  tierLabel: string;
  examPlan: ExamPlan;
  attempts: AttemptRecord[];
  missions: SmartDailyMission[];
  activeCompletedTopics?: string[];
  pendingDraft?: UpwordQuizDraft | null;
  onResumeDraft?: () => void;
  onDiscardDraft?: () => void;
  onToggleMissionDone: (missionId: SmartDailyMission["id"]) => void;
  onTriggerMission: (mission: SmartDailyMission) => void;
  onToggleTheme: () => void;
  onOpenProfile: () => void;
  onOpenSearch: () => void;
  onOpenTargetSettings: () => void;
  onStartDailySprint: () => void;
  onOpenModules: (topicId?: string) => void;
  onOpenLesson: (trackSlug: string, lessonSlug: string) => void;
  onOpenRoadmap: () => void;
  onOpenMasteryPath?: () => void;
  onNavigateRoadmapTask: (tabId: string, options?: RoadmapTask["targetOptions"]) => void;
  onOpenLabTool: (toolId: "flashcards" | "writing-pad" | "exercises" | "listening" | "speaking" | "graded-reading") => void;
  onOpenMistakeBank: (tag?: ErrorTagId) => void;
}

interface MicroChallenge {
  id: string;
  band: "A1-A2" | "B1" | "B2-C1";
  cefrLabel: string;
  promptBefore: string;
  promptAfter: string;
  correctChunk: string;
  options: [string, string, string];
  formulaId: string;
}

const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: "mc-a1-1",
    band: "A1-A2",
    cefrLabel: "A2 · Subject-Verb",
    promptBefore: "She ",
    promptAfter: " to the library every morning before class.",
    correctChunk: "goes",
    options: ["go", "goes", "going"],
    formulaId: "Subjek tunggal (He/She/It) pada Present Simple memakai akhiran -s/-es.",
  },
  {
    id: "mc-a1-2",
    band: "A1-A2",
    cefrLabel: "A2 · Since vs For",
    promptBefore: "Nadia has lived in Bandung ",
    promptAfter: " 2021.",
    correctChunk: "since",
    options: ["since", "for", "during"],
    formulaId: "'since' diikuti titik mulai waktu (2021/Monday/V2); 'for' khusus durasi (3 years).",
  },
  {
    id: "mc-a1-3",
    band: "A1-A2",
    cefrLabel: "A2 · Uncountable Noun",
    promptBefore: "My mentor gave me some useful ",
    promptAfter: " before the interview.",
    correctChunk: "advice",
    options: ["advice", "advices", "an advice"],
    formulaId: "Advice, information, furniture adalah Uncountable Noun (tanpa -s dan tanpa a/an).",
  },
  {
    id: "mc-b1-1",
    band: "B1",
    cefrLabel: "B1 · Kolokasi",
    promptBefore: "Daily feedback plays a pivotal role ",
    promptAfter: " accelerating language mastery.",
    correctChunk: "in",
    options: ["in", "to", "for"],
    formulaId: "Pola baku: 'play a pivotal role in + Verb-ing / Noun', bukan 'to'.",
  },
  {
    id: "mc-b1-2",
    band: "B1",
    cefrLabel: "B1 · Present Perfect",
    promptBefore: "I ",
    promptAfter: " practiced academic reading for three months.",
    correctChunk: "have",
    options: ["have", "am", "was"],
    formulaId: "Durasi 'for/since' yang masih berlanjut memakai 'have/has + V3'.",
  },
  {
    id: "mc-b2-1",
    band: "B2-C1",
    cefrLabel: "B2 · Inversi",
    promptBefore: "",
    promptAfter: " does daily reading expand vocabulary, but it also sharpens writing flow.",
    correctChunk: "Not only",
    options: ["Not only", "Although", "Despite"],
    formulaId: "Inversi formal: 'Not only + aux (does/did/has) + Subjek + Verb'.",
  },
  {
    id: "mc-b2-2",
    band: "B2-C1",
    cefrLabel: "B2 · Academic Lexis",
    promptBefore: "Urban tree canopies significantly ",
    promptAfter: " the impact of rising summer temperatures.",
    correctChunk: "mitigate",
    options: ["mitigate", "lessen about", "drop down"],
    formulaId: "Kolokasi akademis tepat: 'mitigate the impact of + Noun'.",
  },
  {
    id: "mc-c1-1",
    band: "B2-C1",
    cefrLabel: "C1 · Conditional",
    promptBefore: "",
    promptAfter: " it not been for early funding, the transit project would have stalled.",
    correctChunk: "Had",
    options: ["Had", "If had", "Were"],
    formulaId: "Inversi Conditional Type 3: 'Had + Subjek + not been for...', tanpa 'If'.",
  },
  {
    id: "mc-c1-2",
    band: "B2-C1",
    cefrLabel: "C1 · Kohesi",
    promptBefore: "The policy was revised ",
    promptAfter: " rural schools lacked reliable bandwidth.",
    correctChunk: "on the grounds that",
    options: ["on the grounds that", "because of", "due to"],
    formulaId: "'on the grounds that' diikuti klausa (S + V); 'due to' hanya diikuti Noun.",
  },
];

function computeStreakDays(attempts: AttemptRecord[]): number {
  const uniqueDays = new Set<string>();
  for (const att of attempts) {
    const dt = new Date(att.created_at);
    if (Number.isFinite(dt.getTime())) uniqueDays.add(toLocalISO(dt));
  }
  if (uniqueDays.size === 0) return 0;

  let streak = 0;
  const cursor = new Date();
  if (!uniqueDays.has(toLocalISO(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (uniqueDays.has(toLocalISO(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  profile,
  isGuest,
  theme,
  attempts,
  activeCompletedTopics,
  pendingDraft,
  onResumeDraft,
  onDiscardDraft,
  onToggleTheme,
  onOpenProfile,
  onOpenSearch,
  onOpenTargetSettings,
  onStartDailySprint,
  onOpenModules,
  onOpenRoadmap,
  onNavigateRoadmapTask,
  onOpenLabTool,
  onOpenMistakeBank,
}) => {
  const [activeDayPlan, setActiveDayPlan] = useState<RoadmapDayPlan | null>(null);
  const [roadmapTotalDays, setRoadmapTotalDays] = useState<number>(30);
  const [completedTopicIds, setCompletedTopicIds] = useState<string[]>(
    () => normalizeActiveCompletedTopics(activeCompletedTopics),
  );
  const [mistakeCount, setMistakeCount] = useState(0);
  const [dueMistakesCount, setDueMistakesCount] = useState(0);
  const [topErrorTags, setTopErrorTags] = useState<ErrorTagSummary[]>(() => getTopErrorTags(getMistakeItems(), 3));
  const [dueWordsCount, setDueWordsCount] = useState(10);

  const levelOrderedChallenges = useMemo(() => {
    const lvl = (profile.cefrLevel || "B1").toUpperCase();
    const preferredBand: MicroChallenge["band"] =
      lvl === "A1" || lvl === "A2" ? "A1-A2" : lvl === "B1" ? "B1" : "B2-C1";
    return [
      ...MICRO_CHALLENGES.filter((c) => c.band === preferredBand),
      ...MICRO_CHALLENGES.filter((c) => c.band !== preferredBand),
    ];
  }, [profile.cefrLevel]);

  const [challengeIdx, setChallengeIdx] = useState(0);
  const [challengeSeed, setChallengeSeed] = useState<number>(() => Date.now());
  const [pickedOption, setPickedOption] = useState<string | null>(null);

  useEffect(() => {
    if (activeCompletedTopics) setCompletedTopicIds(normalizeActiveCompletedTopics(activeCompletedTopics));
  }, [activeCompletedTopics]);

  useEffect(() => {
    let active = true;
    const syncLocalCounts = () => {
      void Promise.all([progressRepository.getRoadmap(), progressRepository.getProgress()]).then(
        ([roadmap, progress]) => {
          if (!active) return;
          const cleanRoadmap = reconcilePersistedRoadmap(roadmap);
          const activeDay =
            cleanRoadmap.days.find((d) => d.isCurrentDay) ||
            cleanRoadmap.days[cleanRoadmap.currentDayIndex] ||
            cleanRoadmap.days[0] ||
            null;
          setActiveDayPlan(activeDay);
          setRoadmapTotalDays(cleanRoadmap.totalDays || cleanRoadmap.days.length || 30);
          setCompletedTopicIds(normalizeActiveCompletedTopics(progress.completedTopics));
          setMistakeCount(getMistakeCount());
          setDueMistakesCount(getDueMistakes().length);
          setTopErrorTags(getTopErrorTags(getMistakeItems(), 3));
        },
      );

      try {
        const raw = localStorage.getItem(UPWORD_STORAGE_KEYS.srsDeck);
        if (raw) {
          const parsed = JSON.parse(raw) as Record<string, { nextReviewDate?: number }>;
          const entries = Object.values(parsed);
          if (entries.length === 0) {
            setDueWordsCount(10);
          } else {
            const nowMs = Date.now();
            const due = entries.filter((w) => !w.nextReviewDate || w.nextReviewDate <= nowMs).length;
            setDueWordsCount(due > 0 ? due : 10);
          }
        } else {
          setDueWordsCount(10);
        }
      } catch {
        setDueWordsCount(10);
      }
    };

    syncLocalCounts();
    window.addEventListener(MISTAKES_UPDATED_EVENT, syncLocalCounts);
    return () => {
      active = false;
      window.removeEventListener(MISTAKES_UPDATED_EVENT, syncLocalCounts);
    };
  }, [attempts.length]);

  const firstName = useMemo(() => {
    if (isGuest) return "Tamu";
    const full = (profile.name || profile.email || "Pembelajar").trim();
    return full.split(/[\s@]+/)[0] || "Pembelajar";
  }, [isGuest, profile.name, profile.email]);

  const streakDays = useMemo(() => computeStreakDays(attempts), [attempts]);
  const completedSet = useMemo(() => new Set(completedTopicIds), [completedTopicIds]);
  const activeModule = useMemo(
    () => CURRICULUM_META.find((m) => !m.isOptionalEnrichment && !completedSet.has(m.id)) || CURRICULUM_META[0],
    [completedSet],
  );
  const activePhase = useMemo(
    () => ROADMAP_PHASES.find((p) => p.phaseNumber === activeModule.phaseNumber) || ROADMAP_PHASES[0],
    [activeModule],
  );
  const completedModulesCount = useMemo(
    () => completedTopicIds.filter((id) => REQUIRED_CURRICULUM_ID_SET.has(id)).length,
    [completedTopicIds],
  );
  const roadmapPct = Math.min(100, Math.round((completedModulesCount / Math.max(1, CURRICULUM_MODULE_COUNT)) * 100));

  const currentChallenge =
    levelOrderedChallenges[challengeIdx % levelOrderedChallenges.length];
  const challengeOptions = useMemo(
    () =>
      shuffleQuestionOptionsWithSeed(
        { id: currentChallenge.id, options: currentChallenge.options, correctAnswer: currentChallenge.correctChunk },
        challengeSeed,
      ).options || currentChallenge.options,
    [currentChallenge, challengeSeed],
  );
  const isChallengeAnswered = pickedOption !== null;
  const isChallengeCorrect =
    pickedOption !== null && pickedOption === currentChallenge.correctChunk;

  const handlePickChallengeOption = (opt: string) => {
    if (pickedOption !== null) return;
    setPickedOption(opt);
    if (opt === currentChallenge.correctChunk) {
      void triggerSuccessHaptic();
    } else {
      void triggerSelectionHaptic();
    }
  };

  const todayTasks = activeDayPlan?.tasks || [];
  const todayDoneCount = todayTasks.filter((t) => t.completed).length;

  return (
    <section className="screen home-screen" id="home" aria-label="Beranda Upword">
      {/* 1. Minimal Top Bar */}
      <header className="home-topbar">
        <div className="home-user">
          <button
            type="button"
            className="sf round home-icon-btn"
            onClick={onOpenProfile}
            aria-label="Buka profil dan pengaturan"
          >
            {!isGuest && profile.avatar_url ? (
              <img src={profile.avatar_url} alt="" className="home-avatar-img" />
            ) : (
              <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="8" r="3.5" />
                <path d="M5 20c1-4 4-5.5 7-5.5s6 1.5 7 5.5" />
              </svg>
            )}
          </button>

          <div className="home-greeting">
            <h1 className="home-greeting__name">Halo, {firstName}</h1>
            <p className="home-greeting__meta">
              {profile.cefrLevel || "B1"} · {profile.englishGoal}
            </p>
          </div>
        </div>

        <div className="home-actions">
          <button
            type="button"
            className="sf home-streak-pill"
            onClick={onOpenTargetSettings}
            aria-label={`Streak belajar ${streakDays} hari`}
          >
            <Flame className="home-streak-ico" aria-hidden="true" />
            <span>{streakDays}h</span>
          </button>
          <button
            type="button"
            className="sf round home-icon-btn"
            onClick={onOpenSearch}
            aria-label="Cari materi"
          >
            <Search className="i" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="sf round home-icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Ganti ke tema terang" : "Ganti ke tema gelap"}
          >
            <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="8" />
              <path d="M12 4a8 8 0 0 0 0 16z" fill="currentColor" />
            </svg>
          </button>
        </div>
      </header>

      {/* Optional Paused Quiz Strip */}
      {pendingDraft && onResumeDraft && (
        <div className="sf home-draft-strip">
          <div className="home-draft-copy">
            <span className="home-draft-label">Sesi Tertunda</span>
            <strong>
              {pendingDraft.session.title} · {pendingDraft.currentIndex + 1}/
              {pendingDraft.session.questions.length}
            </strong>
          </div>
          <div className="home-draft-actions">
            <button type="button" className="chip-pill on home-draft-btn" onClick={onResumeDraft}>
              Lanjut
            </button>
            {onDiscardDraft && (
              <button
                type="button"
                className="home-draft-close"
                onClick={onDiscardDraft}
                aria-label="Hapus sesi tertunda"
              >
                <X className="i" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* 2. Single Focused Hero Card */}
      <article className="sol c-crimson home-hero">
        <div className="home-hero__top">
          <span className="chip">
            Fase {activePhase.phaseNumber} ({activeModule.cefrBand}) · Modul {String(activeModule.moduleNumber).padStart(2, "0")}
          </span>
          <button type="button" className="home-hero__link" onClick={onOpenRoadmap}>
            Roadmap · {roadmapTotalDays}h
          </button>
        </div>

        <h2 className="home-hero__title">{activeModule.title}</h2>
        <p className="home-hero__meta">
          {completedModulesCount}/{CURRICULUM_MODULE_COUNT} modul wajib tuntas · Estimasi {activeModule.estimatedMinutes || 15} menit
        </p>

        <div className="hair home-hero__bar" aria-hidden="true">
          <i style={{ width: `${Math.max(4, roadmapPct)}%` }} />
        </div>

        <button
          type="button"
          className="home-hero__cta"
          onClick={() => onOpenModules(activeModule.id)}
        >
          <span>Lanjutkan Modul</span>
          <ArrowRight className="i" aria-hidden="true" />
        </button>
      </article>

      {/* 3. Clean 2x2 Quick Practice Grid */}
      <div className="home-section-head">
        <h2>Latihan Utama</h2>
      </div>

      <div className="home-grid">
        <button
          type="button"
          className="sol c-dune home-tile home-action"
          onClick={() => onOpenLabTool("exercises")}
        >
          <span className="home-tile__top">
            <BookOpen className="home-tile__ico" aria-hidden="true" />
            <span className="chip">{EXERCISE_TOPICS.length} Topik</span>
          </span>
          <span className="home-tile__copy">
            <strong>Exercises</strong>
            <small>Rumus &amp; soal bertahap</small>
          </span>
        </button>

        <button
          type="button"
          className="sol c-mauve home-tile home-action"
          onClick={onStartDailySprint}
        >
          <span className="home-tile__top">
            <Zap className="home-tile__ico" aria-hidden="true" />
            <span className="chip">3 Menit</span>
          </span>
          <span className="home-tile__copy">
            <strong>Sprint Harian</strong>
            <small>5 soal acak cepat</small>
          </span>
        </button>

        <button
          type="button"
          className="sf home-tile home-action"
          onClick={() => onOpenLabTool("flashcards")}
        >
          <span className="home-tile__top">
            <Layers className="home-tile__ico" aria-hidden="true" />
            <ArrowRight className="home-tile__arrow" aria-hidden="true" />
          </span>
          <span className="home-tile__copy">
            <strong>Vocabulary</strong>
            <small className="mut">{dueWordsCount} kata siap diulang</small>
          </span>
        </button>

        <button type="button" className="sf home-tile home-action" onClick={() => onOpenMistakeBank()}>
          <span className="home-tile__top">
            <Archive className="home-tile__ico" aria-hidden="true" />
            {dueMistakesCount > 0 ? <span className="home-due-pill">{dueMistakesCount}</span> : <ArrowRight className="home-tile__arrow" aria-hidden="true" />}
          </span>
          <span className="home-tile__copy">
            <strong>Mistake Review</strong>
            <small className="mut">{mistakeCount > 0 ? `${mistakeCount} soal tersimpan` : "Belum ada catatan"}</small>
          </span>
        </button>
      </div>

      {topErrorTags.length > 0 && (
        <div className="sf" style={{ padding: "12px 14px", borderRadius: 20, display: "grid", gap: 8 }}>
          <div className="between" style={{ alignItems: "center", gap: 8 }}>
            <strong style={{ fontSize: 12.5, color: "var(--ink)" }}>3 Pola Error Teratas</strong>
            <button type="button" className="mut" style={{ background: "none", border: 0, fontSize: 11.5, fontWeight: 600 }} onClick={() => onOpenMistakeBank()}>
              Semua
            </button>
          </div>
          <div className="chips-scroll" style={{ margin: 0, paddingBottom: 0 }}>
            {topErrorTags.map((item) => (
              <button key={item.tag} type="button" className="chip-pill" style={{ minHeight: 36, padding: "0 12px", fontSize: 11.5 }} onClick={() => onOpenMistakeBank(item.tag)}>
                <span>{item.shortLabel}</span>
                <span className="mut" style={{ fontWeight: 700 }}>{item.count}x</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 4. Minimal 1-Question Daily Warmup (Zero Audio Clutter) */}
      <div className="sf home-quiz-card">
        <div className="home-quiz-card__head">
          <div>
            <h2>Soal Singkat</h2>
            <span className="mut">{currentChallenge.cefrLabel}</span>
          </div>
          <button
            type="button"
            className="home-text-btn"
            onClick={() => {
              setChallengeIdx((prev) => prev + 1);
              setChallengeSeed((prev) => prev + 1);
              setPickedOption(null);
            }}
          >
            Ganti
          </button>
        </div>

        <p className="home-quiz-card__prompt">
          {currentChallenge.promptBefore}
          <span
            className="home-cloze-slot"
            data-state={
              !isChallengeAnswered ? "idle" : isChallengeCorrect ? "correct" : "wrong"
            }
          >
            {isChallengeAnswered ? currentChallenge.correctChunk : "______"}
          </span>
          {currentChallenge.promptAfter}
        </p>

        <div className="home-cloze-options" role="group" aria-label="Pilih jawaban">
          {challengeOptions.map((opt) => {
            const isPicked = pickedOption === opt;
            const isRight = opt === currentChallenge.correctChunk;
            let state: "idle" | "ok" | "bad" | "dim" = "idle";
            if (isChallengeAnswered) {
              if (isRight) state = "ok";
              else if (isPicked) state = "bad";
              else state = "dim";
            }
            return (
              <button
                key={opt}
                type="button"
                className="home-cloze-chip"
                data-state={state}
                disabled={isChallengeAnswered}
                onClick={() => handlePickChallengeOption(opt)}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {isChallengeAnswered && (
          <div className="home-quiz-card__feedback">
            <strong style={{ color: isChallengeCorrect ? "var(--ok)" : "var(--bad)" }}>
              {isChallengeCorrect ? "Benar." : `Jawaban tepat: ${currentChallenge.correctChunk}`}
            </strong>
            <p className="mut">{currentChallenge.formulaId}</p>
          </div>
        )}
      </div>

      {/* 5. Clean 3-Row Daily Plan */}
      {todayTasks.length > 0 && (
        <>
          <div className="home-section-head">
            <h2>Rencana Hari Ini</h2>
            <span className="mut">
              {todayDoneCount}/{todayTasks.length} selesai
            </span>
          </div>

          <div className="sf home-plan-list">
            {todayTasks.map((task) => (
              <button
                key={task.id}
                type="button"
                className={`home-plan-row${task.completed ? " done" : ""}`}
                onClick={() => onNavigateRoadmapTask(task.targetTab, task.targetOptions)}
              >
                <span className="home-plan-row__ico" aria-hidden="true">
                  {task.completed ? (
                    <CheckCircle2 style={{ width: 18, height: 18 }} />
                  ) : (
                    <Circle style={{ width: 18, height: 18, opacity: 0.45 }} />
                  )}
                </span>
                <span className="home-plan-row__title">{task.title}</span>
                <span className="home-plan-row__time">{task.estimatedMinutes}m</span>
              </button>
            ))}
          </div>
        </>
      )}
    </section>
  );
};
