import React, { useEffect, useMemo, useState } from "react";
import {
  Archive,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Flame,
  FlaskConical,
  Headphones,
  Layers,
  Mic,
  Plus,
  RefreshCw,
  Search,
  Settings2,
  Sparkles,
  Volume2,
  Zap,
} from "lucide-react";
import {
  CURRICULUM_META,
  CURRICULUM_MODULE_COUNT,
} from "../data/curriculumMeta";
import { DAILY_VOCAB_CURATED } from "../data/daily-vocab-curated";
import { progressRepository } from "../services/storage";
import { playTextToSpeech, stopTextToSpeech } from "../services/speech";
import { emitSrsUpdated, UPWORD_STORAGE_KEYS } from "../lib/storageKeys";
import { getDueMistakes, getMistakeCount, MISTAKES_UPDATED_EVENT } from "../lib/mistakeBankService";
import { getMasterySummary } from "../lib/masteryPathService";
import { toLocalISO, studyMinutes } from "../lib/widgetSnapshot";
import { triggerSelectionHaptic, triggerSuccessHaptic } from "../lib/haptics";
import type { UpwordQuizDraft } from "../lib/quizDraft";
import type { RoadmapDayPlan, RoadmapTask } from "../types/roadmap";
import type {
  AttemptRecord,
  ExamPlan,
  ProfileRecord,
  SmartDailyMission,
  ThemeMode,
} from "../types";
import "./homeCards.css";

interface HomeScreenProps {
  profile: ProfileRecord;
  isGuest: boolean;
  theme: ThemeMode;
  tierLabel: string;
  examPlan: ExamPlan;
  attempts: AttemptRecord[];
  missions: SmartDailyMission[];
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
  onOpenLabTool: (
    toolId: "flashcards" | "writing-pad" | "exercises" | "listening" | "speaking" | "graded-reading",
  ) => void;
  onOpenMistakeBank: () => void;
}

interface MicroChallenge {
  id: string;
  band: "A1-A2" | "B1" | "B2-C1";
  cefrLabel: string;
  tag: string;
  promptBefore: string;
  promptAfter: string;
  correctChunk: string;
  options: [string, string, string];
  fullSentence: string;
  meaningId: string;
  formulaId: string;
}

const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: "mc-a1-1",
    band: "A1-A2",
    cefrLabel: "A2 · Fondasi",
    tag: "Subject-Verb",
    promptBefore: "She ",
    promptAfter: " to the library every morning before class.",
    correctChunk: "goes",
    options: ["go", "goes", "going"],
    fullSentence: "She goes to the library every morning before class.",
    meaningId: "Dia pergi ke perpustakaan setiap pagi sebelum kelas.",
    formulaId: "Subjek tunggal (He/She/It) di Present Simple wajib tambah -s/-es.",
  },
  {
    id: "mc-a1-2",
    band: "A1-A2",
    cefrLabel: "A2 · Preposisi",
    tag: "Time Marker",
    promptBefore: "Our English workshop starts ",
    promptAfter: " Monday morning at 9 AM.",
    correctChunk: "on",
    options: ["in", "on", "at"],
    fullSentence: "Our English workshop starts on Monday morning at 9 AM.",
    meaningId: "Lokakarya bahasa Inggris kita mulai pada Senin pagi pukul 9.",
    formulaId: "Pakai 'on' untuk hari & tanggal, 'at' untuk jam, 'in' untuk bulan/tahun.",
  },
  {
    id: "mc-b1-1",
    band: "B1",
    cefrLabel: "B1 · Fluency",
    tag: "Esai & Speaking",
    promptBefore: "Daily feedback plays a pivotal role ",
    promptAfter: " accelerating language mastery.",
    correctChunk: "in",
    options: ["in", "to", "for"],
    fullSentence: "Daily feedback plays a pivotal role in accelerating language mastery.",
    meaningId: "Umpan balik harian memainkan peran kunci dalam mempercepat penguasaan bahasa.",
    formulaId: "Pola baku: 'play a pivotal role in + Verb-ing / Noun' (bukan 'to').",
  },
  {
    id: "mc-b1-2",
    band: "B1",
    cefrLabel: "B1 · Tenses",
    tag: "Present Perfect",
    promptBefore: "I ",
    promptAfter: " practiced academic reading for three months.",
    correctChunk: "have",
    options: ["have", "am", "was"],
    fullSentence: "I have practiced academic reading for three months.",
    meaningId: "Saya sudah berlatih membaca akademis selama tiga bulan.",
    formulaId: "Durasi 'for/since' yang masih berlanjut hingga kini memakai 'have/has + V3'.",
  },
  {
    id: "mc-b2-1",
    band: "B2-C1",
    cefrLabel: "B2 · IELTS 7.5",
    tag: "Pola Inversi",
    promptBefore: "",
    promptAfter: " does daily reading expand vocabulary, but it also sharpens writing flow.",
    correctChunk: "Not only",
    options: ["Not only", "Although", "Despite"],
    fullSentence: "Not only does daily reading expand vocabulary, but it also sharpens writing flow.",
    meaningId: "Tidak hanya membaca harian memperluas kosakata, tetapi juga menajamkan tulisan.",
    formulaId: "Awali dengan 'Not only + aux (does/did/has) + Subjek + Verb' untuk skor akademis.",
  },
  {
    id: "mc-b2-2",
    band: "B2-C1",
    cefrLabel: "B2 · Kolokasi",
    tag: "Academic Lexis",
    promptBefore: "Urban tree canopies significantly ",
    promptAfter: " the impact of rising summer temperatures.",
    correctChunk: "mitigate",
    options: ["mitigate", "lessen about", "drop down"],
    fullSentence: "Urban tree canopies significantly mitigate the impact of rising summer temperatures.",
    meaningId: "Kanopi pepohonan kota secara signifikan meredam dampak kenaikan suhu musim panas.",
    formulaId: "Pakai kolokasi kuat 'mitigate the impact of + Noun' untuk IELTS Band 7.5+.",
  },
  {
    id: "mc-c1-1",
    band: "B2-C1",
    cefrLabel: "C1 · Band 8.0+",
    tag: "Conditional C1",
    promptBefore: "",
    promptAfter: " it not been for early funding, the transit project would have stalled.",
    correctChunk: "Had",
    options: ["Had", "If had", "Were"],
    fullSentence: "Had it not been for early funding, the transit project would have stalled.",
    meaningId: "Seandainya bukan karena pendanaan awal, proyek transit itu pasti terhenti.",
    formulaId: "Inversi formal Type 3: 'Had it not been for + Noun, S + would have + V3' (tanpa If).",
  },
  {
    id: "mc-c1-2",
    band: "B2-C1",
    cefrLabel: "C1 · Kohesi",
    tag: "Argumentasi",
    promptBefore: "The policy was revised ",
    promptAfter: " rural schools lacked reliable bandwidth.",
    correctChunk: "on the grounds that",
    options: ["on the grounds that", "because of", "due to"],
    fullSentence: "The policy was revised on the grounds that rural schools lacked reliable bandwidth.",
    meaningId: "Kebijakan itu direvisi dengan alasan bahwa sekolah pedesaan kekurangan koneksi.",
    formulaId: "'on the grounds that' diikuti klausa lengkap (S + V); 'due to' hanya diikuti Noun.",
  },
];

function getGreetingText(hour: number): string {
  if (hour >= 4 && hour < 11) return "Selamat pagi,";
  if (hour >= 11 && hour < 15) return "Selamat siang,";
  if (hour >= 15 && hour < 19) return "Selamat sore,";
  return "Selamat malam,";
}

function computeStreakDays(attempts: AttemptRecord[]): number {
  const uniqueDays = new Set<string>();
  for (const att of attempts) {
    const dt = new Date(att.created_at);
    if (Number.isFinite(dt.getTime())) uniqueDays.add(toLocalISO(dt));
  }
  if (uniqueDays.size === 0) return 0;

  let streak = 0;
  const cursor = new Date();
  const todayIso = toLocalISO(cursor);
  if (!uniqueDays.has(todayIso)) {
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
  examPlan,
  attempts,
  missions,
  pendingDraft,
  onResumeDraft,
  onDiscardDraft,
  onToggleMissionDone,
  onTriggerMission,
  onToggleTheme,
  onOpenProfile,
  onOpenSearch,
  onOpenTargetSettings,
  onStartDailySprint,
  onOpenModules,
  onOpenRoadmap,
  onOpenMasteryPath,
  onNavigateRoadmapTask,
  onOpenLabTool,
  onOpenMistakeBank,
}) => {
  const [completedTopicsCount, setCompletedTopicsCount] = useState(0);
  const [nextIncompleteTopicId, setNextIncompleteTopicId] = useState<string>(
    CURRICULUM_META[0]?.id || "modul-00a-alphabet-phonetics",
  );
  const [activeDayPlan, setActiveDayPlan] = useState<RoadmapDayPlan | null>(null);
  const [roadmapTotalDays, setRoadmapTotalDays] = useState<number>(30);
  const [mistakeCount, setMistakeCount] = useState(0);
  const [dueMistakesCount, setDueMistakesCount] = useState(0);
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
  const [pickedOption, setPickedOption] = useState<string | null>(null);
  const [speakingAccent, setSpeakingAccent] = useState<"US" | "UK" | null>(null);
  const [vocabIndex, setVocabIndex] = useState<number>(() => {
    const daySeed = Math.floor(Date.now() / 86400000);
    return daySeed % DAILY_VOCAB_CURATED.length;
  });
  const [vocabMode, setVocabMode] = useState<"card" | "cloze">("card");
  const [vocabSavedId, setVocabSavedId] = useState<string | null>(null);
  const [vocabRevealed, setVocabRevealed] = useState<boolean>(false);

  useEffect(() => {
    return () => {
      stopTextToSpeech();
    };
  }, []);

  useEffect(() => {
    let active = true;
    const syncLocalCounts = () => {
      void Promise.all([
        progressRepository.getProgress(),
        progressRepository.getRoadmap(),
      ]).then(([progress, roadmap]) => {
        if (!active) return;
        const doneSet = new Set(progress.completedTopics || []);
        setCompletedTopicsCount(doneSet.size);
        const nextMod =
          CURRICULUM_META.find((m) => !doneSet.has(m.id)) || CURRICULUM_META[0];
        if (nextMod) setNextIncompleteTopicId(nextMod.id);

        const activeDay =
          roadmap.days.find((d) => d.isCurrentDay) ||
          roadmap.days[roadmap.currentDayIndex] ||
          roadmap.days[0] ||
          null;
        setActiveDayPlan(activeDay);
        setRoadmapTotalDays(roadmap.totalDays || roadmap.days.length || 30);

        setMistakeCount(getMistakeCount());
        setDueMistakesCount(getDueMistakes().length);
      });

      try {
        const raw = localStorage.getItem(UPWORD_STORAGE_KEYS.srsDeck);
        if (raw) {
          const parsed = JSON.parse(raw) as Record<string, { nextReviewDate?: number }>;
          const entries = Object.values(parsed);
          if (entries.length === 0) {
            setDueWordsCount(10);
          } else {
            const nowMs = Date.now();
            const due = entries.filter(
              (w) => !w.nextReviewDate || w.nextReviewDate <= nowMs,
            ).length;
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

  const now = new Date();
  const todayISO = toLocalISO(now);
  const firstName = useMemo(() => {
    if (isGuest) return "Tamu";
    const full = (profile.name || profile.email || "Pembelajar").trim();
    return full.split(/[\s@]+/)[0] || "Pembelajar";
  }, [isGuest, profile.name, profile.email]);

  const countdown = useMemo(() => {
    const examMs = new Date(`${examPlan.examDate}T00:00:00`).getTime();
    const todayMs = new Date(`${todayISO}T00:00:00`).getTime();
    const safeExamMs = Number.isFinite(examMs) ? examMs : todayMs + 45 * 86400000;
    const daysLeft = Math.max(0, Math.ceil((safeExamMs - todayMs) / 86400000));
    return { daysLeft };
  }, [examPlan.examDate, todayISO]);

  const stats = useMemo(() => {
    const avgAccuracy = attempts.length
      ? Math.round(
          attempts.reduce((sum, a) => sum + (Number(a.score) || 0), 0) /
            attempts.length,
        )
      : 0;
    const todayAttempts = attempts.filter((a) => {
      const d = new Date(a.created_at);
      return Number.isFinite(d.getTime()) && toLocalISO(d) === todayISO;
    });
    const todaySecs = todayAttempts.reduce(
      (s, a) => s + Math.max(0, Number(a.time_taken_seconds) || 0),
      0,
    );
    return {
      avgAccuracy,
      streakDays: computeStreakDays(attempts),
      todayMinutes: studyMinutes(todaySecs, todayAttempts.length),
    };
  }, [attempts, todayISO]);

  const nextModule = useMemo(
    () =>
      CURRICULUM_META.find((m) => m.id === nextIncompleteTopicId) ||
      CURRICULUM_META[0],
    [nextIncompleteTopicId],
  );

  const currentChallenge =
    levelOrderedChallenges[challengeIdx % levelOrderedChallenges.length];
  const isChallengeAnswered = pickedOption !== null;
  const isChallengeCorrect =
    pickedOption !== null && pickedOption === currentChallenge.correctChunk;

  const handlePlayChallenge = (accent: "US" | "UK") => {
    setSpeakingAccent(accent);
    playTextToSpeech(currentChallenge.fullSentence, {
      lang: accent === "UK" ? "en-GB" : "en-US",
      rate: 0.92,
      onEnd: () => setSpeakingAccent(null),
      onError: () => setSpeakingAccent(null),
    });
  };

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
  const nextRoadmapTask = todayTasks.find((t) => !t.completed) || todayTasks[0];
  const nextStepNumber = nextRoadmapTask
    ? Math.max(1, todayTasks.findIndex((t) => t.id === nextRoadmapTask.id) + 1)
    : 1;
  const allTodayDone = todayTasks.length > 0 && todayDoneCount === todayTasks.length;

  const doneMissions = missions.filter((m) => m.done).length;
  const masterySummary = useMemo(() => getMasterySummary(attempts), [attempts]);
  const completedSegments = Math.min(
    7,
    Math.round((completedTopicsCount / Math.max(1, CURRICULUM_MODULE_COUNT)) * 7),
  );

  return (
    <section className="screen" id="home" aria-label="Hari Ini di Upword">
      {/* Compact Top Bar */}
      <div className="between" style={{ alignItems: "center", marginBottom: 14, gap: 8 }}>
        <div className="row" style={{ gap: 10, minWidth: 0, flex: 1 }}>
          <button
            type="button"
            className="glass round"
            onClick={onOpenProfile}
            aria-label="Buka profil dan pengaturan"
            style={{ overflow: "hidden" }}
          >
            {!isGuest && profile.avatar_url ? (
              <img
                src={profile.avatar_url}
                alt=""
                style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }}
              />
            ) : (
              <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="8" r="3.5" />
                <path d="M5 20c1-4 4-5.5 7-5.5s6 1.5 7 5.5" />
              </svg>
            )}
          </button>

          <div style={{ minWidth: 0, flex: 1 }}>
            <p
              style={{
                fontSize: 18,
                fontWeight: 650,
                letterSpacing: "-0.025em",
                lineHeight: 1.15,
                margin: 0,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              <span className="mut" style={{ fontWeight: 500 }}>
                {getGreetingText(now.getHours())}
              </span>{" "}
              {firstName}
            </p>
            <span className="mut" style={{ fontSize: 11.5, fontWeight: 600 }}>
              CEFR {profile.cefrLevel || "B1"} · {profile.englishGoal}
            </span>
          </div>
        </div>

        <div className="row" style={{ gap: 6, flex: "none" }}>
          <button
            type="button"
            className="glass top-pill"
            onClick={onOpenTargetSettings}
            aria-label="Streak dan target harian"
            style={{ minHeight: 40, padding: "0 11px", fontSize: 12 }}
          >
            <Flame className="i" style={{ width: 14, height: 14, color: "#e05252" }} />
            <span>
              {stats.streakDays}h · {stats.todayMinutes}m
            </span>
          </button>
          <button
            type="button"
            className="glass round"
            style={{ width: 40, height: 40 }}
            onClick={onOpenSearch}
            aria-label="Cari materi dan matriks"
          >
            <Search className="i" style={{ width: 17, height: 17 }} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="glass round"
            style={{ width: 40, height: 40 }}
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Ganti ke tema terang" : "Ganti ke tema gelap"}
          >
            <svg className="i" style={{ width: 17, height: 17 }} viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="8" />
              <path d="M12 4a8 8 0 0 0 0 16z" fill="currentColor" />
            </svg>
          </button>
        </div>
      </div>

      {/* Resumable Paused Quiz Draft Banner */}
      {pendingDraft && onResumeDraft && (
        <div
          className="glass"
          style={{
            marginBottom: 12,
            padding: "12px 14px",
            borderRadius: 22,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          <div style={{ minWidth: 0, flex: 1 }}>
            <span className="eyebrow" style={{ display: "block", marginBottom: 2 }}>
              Sesi Tertunda
            </span>
            <strong
              style={{
                display: "block",
                fontSize: 13.5,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {pendingDraft.session.title} · Soal {pendingDraft.currentIndex + 1}/
              {pendingDraft.session.questions.length}
            </strong>
          </div>
          <div className="row" style={{ gap: 6, flex: "none" }}>
            {onDiscardDraft && (
              <button
                type="button"
                className="chip-pill"
                style={{ minHeight: 38, padding: "0 11px", fontSize: 12 }}
                onClick={onDiscardDraft}
              >
                Hapus
              </button>
            )}
            <button
              type="button"
              className="chip-pill on"
              style={{ minHeight: 38, padding: "0 13px", fontSize: 12 }}
              onClick={onResumeDraft}
            >
              Lanjut
            </button>
          </div>
        </div>
      )}

      {/* Active Mastery Path Unit Quick Strip */}
      <button
        type="button"
        className="sf sol"
        onClick={() => (onOpenMasteryPath ? onOpenMasteryPath() : onOpenRoadmap())}
        style={{
          width: "100%",
          marginBottom: 12,
          padding: "13px 15px",
          borderRadius: 22,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          textAlign: "left",
        }}
      >
        <div style={{ minWidth: 0, flex: 1 }}>
          <span className="eyebrow" style={{ display: "block", marginBottom: 2 }}>
            Jalur Inti · {masterySummary.completedCount}/{masterySummary.totalUnits} Unit ({masterySummary.pct}%)
          </span>
          <strong
            style={{
              display: "block",
              fontSize: 14,
              lineHeight: 1.25,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            U{String(masterySummary.activeUnit.unitNumber).padStart(2, "0")}: {masterySummary.activeUnit.title}
          </strong>
          <small className="mut" style={{ fontSize: 11.5 }}>
            CEFR {masterySummary.activeUnit.cefr} · {masterySummary.activeUnit.estimatedMinutes} mnt · Gerbang &gt;= 80%
          </small>
        </div>
        <span
          className="chip-pill on"
          style={{ minHeight: 36, padding: "0 12px", fontSize: 12, flex: "none", display: "inline-flex", alignItems: "center", gap: 4 }}
        >
          <span>Lanjut</span>
          <ArrowRight style={{ width: 13, height: 13 }} />
        </span>
      </button>

      {/* Guided Daily Coach Hero Card (.c-crimson) */}
      <div className="sol c-crimson hc" style={{ padding: 18, minHeight: "auto" }}>
        <div className="between" style={{ alignItems: "center", gap: 8 }}>
          <span className="chip" style={{ fontSize: 11.5 }}>
            Hari {activeDayPlan?.dayNumber || 1}/{roadmapTotalDays} · {countdown.daysLeft} hari menuju target
          </span>
          <button
            type="button"
            onClick={onOpenTargetSettings}
            aria-label="Atur target ujian"
            style={{
              width: 38,
              height: 38,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.18)",
              border: "1px solid rgba(255,255,255,0.26)",
              color: "#ffffff",
              display: "grid",
              placeItems: "center",
              flex: "none",
            }}
          >
            <Settings2 className="i" style={{ width: 16, height: 16 }} />
          </button>
        </div>

        <div style={{ marginTop: 12 }}>
          <h1
            style={{
              fontSize: 22,
              fontWeight: 700,
              lineHeight: 1.18,
              margin: 0,
              color: "#ffffff",
            }}
          >
            {activeDayPlan?.themeTitle || `Fokus ${profile.englishGoal}`}
          </h1>
          <div
            className="between"
            style={{ fontSize: 12, marginTop: 6, opacity: 0.9, alignItems: "center" }}
          >
            <span>
              Panduan terarah hari ini · {todayDoneCount}/{Math.max(1, todayTasks.length)} langkah tuntas
            </span>
            <button
              type="button"
              onClick={onOpenRoadmap}
              style={{
                background: "none",
                border: 0,
                padding: 0,
                color: "#ffffff",
                fontSize: 12,
                fontWeight: 700,
                textDecoration: "underline",
              }}
            >
              Lihat Peta
            </button>
          </div>

          {/* 3 Compact Daily Steps */}
          {todayTasks.length > 0 && (
            <div className="home-daily-steps">
              {todayTasks.map((task, idx) => (
                <button
                  key={task.id}
                  type="button"
                  className={`home-daily-step${task.completed ? " done" : ""}`}
                  onClick={() => onNavigateRoadmapTask(task.targetTab, task.targetOptions)}
                >
                  <span className="home-daily-step__ico" aria-hidden="true">
                    {task.completed ? (
                      <CheckCircle2 style={{ width: 16, height: 16 }} />
                    ) : (
                      <Circle style={{ width: 16, height: 16, opacity: 0.7 }} />
                    )}
                  </span>
                  <span className="home-daily-step__copy">
                    <strong>
                      {idx + 1}. {task.title}
                    </strong>
                    <small>{task.estimatedMinutes} mnt</small>
                  </span>
                  <ArrowRight style={{ width: 14, height: 14, flex: "none", opacity: 0.85 }} />
                </button>
              ))}
            </div>
          )}

          {/* Primary Single High-Contrast CTA */}
          <button
            type="button"
            onClick={() => {
              if (allTodayDone) {
                onOpenRoadmap();
              } else if (nextRoadmapTask) {
                onNavigateRoadmapTask(nextRoadmapTask.targetTab, nextRoadmapTask.targetOptions);
              } else {
                onOpenModules(nextIncompleteTopicId);
              }
            }}
            style={{
              marginTop: 12,
              width: "100%",
              minHeight: 46,
              padding: "11px 16px",
              borderRadius: 999,
              border: 0,
              background: "#ffffff",
              color: "#0b0b0d",
              fontSize: 13.5,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
            }}
          >
            <span
              style={{
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {allTodayDone
                ? "Target Hari Ini Tuntas · Lihat Hari Berikutnya"
                : nextRoadmapTask
                  ? `Mulai Langkah ${nextStepNumber}: ${nextRoadmapTask.title}`
                  : "Mulai Belajar Hari Ini"}
            </span>
            <ArrowRight className="i" style={{ width: 16, height: 16, flex: "none" }} />
          </button>
        </div>
      </div>

      {/* Interactive 30-Second Micro-Challenge Card */}
      <div
        className="glass"
        style={{
          marginTop: 12,
          padding: 16,
          borderRadius: 26,
        }}
      >
        <div className="between" style={{ alignItems: "center", marginBottom: 10 }}>
          <div className="row" style={{ gap: 8 }}>
            <span
              className="home-card-icon ico-crimson"
              style={{ width: 30, height: 30, borderRadius: 10 }}
            >
              <Sparkles className="i" style={{ width: 14, height: 14 }} aria-hidden="true" />
            </span>
            <div>
              <strong style={{ display: "block", fontSize: 13.5, lineHeight: 1.15 }}>
                Tantangan 30 Detik
              </strong>
              <span className="mut" style={{ fontSize: 11, fontWeight: 600 }}>
                {currentChallenge.cefrLabel} · {currentChallenge.tag}
              </span>
            </div>
          </div>

          <div className="row" style={{ gap: 5 }}>
            <button
              type="button"
              onClick={() => handlePlayChallenge("US")}
              className={`chip-pill${speakingAccent === "US" ? " on" : ""}`}
              style={{
                minHeight: 36,
                padding: "0 10px",
                fontSize: 11.5,
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
              }}
              aria-label="Putar pelafalan Amerika"
            >
              <Volume2 className="i" style={{ width: 13, height: 13 }} />
              US
            </button>
            <button
              type="button"
              onClick={() => handlePlayChallenge("UK")}
              className={`chip-pill${speakingAccent === "UK" ? " on" : ""}`}
              style={{
                minHeight: 36,
                padding: "0 10px",
                fontSize: 11.5,
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
              }}
              aria-label="Putar pelafalan Inggris"
            >
              <Volume2 className="i" style={{ width: 13, height: 13 }} />
              UK
            </button>
          </div>
        </div>

        <p
          style={{
            margin: "0 0 12px",
            fontSize: 15,
            lineHeight: 1.5,
            fontWeight: 500,
            color: "var(--ink)",
          }}
        >
          {currentChallenge.promptBefore}
          <span
            className="home-cloze-slot"
            data-state={
              !isChallengeAnswered
                ? "idle"
                : isChallengeCorrect
                  ? "correct"
                  : "wrong"
            }
          >
            {isChallengeAnswered ? currentChallenge.correctChunk : "______"}
          </span>
          {currentChallenge.promptAfter}
        </p>

        <div className="home-cloze-options" role="group" aria-label="Pilih jawaban rumpang">
          {currentChallenge.options.map((opt) => {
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
          <div
            style={{
              marginTop: 10,
              padding: "10px 12px",
              borderRadius: 16,
              background: "var(--ctrl)",
              border: "1px solid var(--line)",
              display: "grid",
              gap: 4,
              fontSize: 12,
              lineHeight: 1.42,
            }}
          >
            <strong style={{ color: isChallengeCorrect ? "var(--ok)" : "var(--bad)" }}>
              {isChallengeCorrect
                ? "Tepat! Pola kalimat langsung nyantol."
                : `Kunci tepat: "${currentChallenge.correctChunk}"`}
            </strong>
            <div>
              <strong>Arti:</strong> <span className="mut">{currentChallenge.meaningId}</span>
            </div>
            <div>
              <strong>Rumus:</strong> <span className="mut">{currentChallenge.formulaId}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 4 }}>
              <button
                type="button"
                className="chip-pill on"
                style={{
                  minHeight: 36,
                  padding: "0 12px",
                  fontSize: 12,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                }}
                onClick={() => {
                  setChallengeIdx((prev) => prev + 1);
                  setPickedOption(null);
                }}
              >
                <RefreshCw className="i" style={{ width: 12, height: 12 }} />
                <span>Tantangan Berikutnya</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Daily Curated Oxford/AWL Vocabulary Card + 4-Skill Quick Pills */}
      {(() => {
        const vocab = DAILY_VOCAB_CURATED[vocabIndex % DAILY_VOCAB_CURATED.length];
        const isSavedToSrs = vocabSavedId === vocab.id;
        const clozeSentence = vocab.exampleSentence.replace(
          new RegExp(`\\b${vocab.word}\\w*`, "i"),
          vocabRevealed ? vocab.word : "________",
        );

        const handleSaveVocabToSrs = () => {
          try {
            const raw = localStorage.getItem(UPWORD_STORAGE_KEYS.srsDeck);
            const deck = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
            if (!deck[vocab.id]) {
              deck[vocab.id] = {
                wordId: vocab.id,
                box: 1,
                nextReviewDate: Date.now(),
                reviewCount: 0,
                customEntry: {
                  word: vocab.word,
                  partOfSpeech: vocab.partOfSpeech,
                  ipa: vocab.ipa,
                  meaningId: vocab.meaningId,
                  cefr: vocab.cefr,
                  exampleSentence: vocab.exampleSentence,
                },
              };
              localStorage.setItem(UPWORD_STORAGE_KEYS.srsDeck, JSON.stringify(deck));
              emitSrsUpdated();
            }
            setVocabSavedId(vocab.id);
            void triggerSuccessHaptic();
          } catch {
            // ignore storage errors
          }
        };

        return (
          <div className="sf sol" style={{ marginTop: 12, padding: 16, borderRadius: 26, display: "grid", gap: 10 }}>
            <div className="between" style={{ alignItems: "center", gap: 8 }}>
              <div>
                <strong style={{ display: "block", fontSize: 13.5, lineHeight: 1.2 }}>
                  Kosakata Harian Oxford/AWL
                </strong>
                <span className="mut" style={{ fontSize: 11, fontWeight: 600 }}>
                  {vocab.cefr} · {vocab.partOfSpeech} · {vocab.ipa}
                </span>
              </div>
              <div className="row" style={{ gap: 5 }}>
                <button
                  type="button"
                  className={`chip-pill${vocabMode === "card" ? " on" : ""}`}
                  style={{ minHeight: 32, padding: "0 10px", fontSize: 11 }}
                  onClick={() => setVocabMode("card")}
                >
                  Kartu
                </button>
                <button
                  type="button"
                  className={`chip-pill${vocabMode === "cloze" ? " on" : ""}`}
                  style={{ minHeight: 32, padding: "0 10px", fontSize: 11 }}
                  onClick={() => {
                    setVocabMode("cloze");
                    setVocabRevealed(false);
                  }}
                >
                  Uji Konteks
                </button>
              </div>
            </div>

            {vocabMode === "card" ? (
              <div style={{ display: "grid", gap: 4 }}>
                <div className="between" style={{ alignItems: "baseline", gap: 8 }}>
                  <strong style={{ fontSize: 20, letterSpacing: "-0.02em" }}>{vocab.word}</strong>
                  <div className="row" style={{ gap: 5 }}>
                    <button
                      type="button"
                      className="chip-pill"
                      style={{ minHeight: 32, padding: "0 9px", fontSize: 11 }}
                      onClick={() => playTextToSpeech(vocab.word, { lang: "en-US", rate: 0.9 })}
                    >
                      <Volume2 style={{ width: 12, height: 12, marginRight: 3 }} /> US
                    </button>
                    <button
                      type="button"
                      className="chip-pill"
                      style={{ minHeight: 32, padding: "0 9px", fontSize: 11 }}
                      onClick={() => playTextToSpeech(vocab.word, { lang: "en-GB", rate: 0.9 })}
                    >
                      <Volume2 style={{ width: 12, height: 12, marginRight: 3 }} /> UK
                    </button>
                  </div>
                </div>
                <div style={{ fontSize: 13.5, fontWeight: 600 }}>{vocab.meaningId}</div>
                <p className="mut" style={{ margin: 0, fontSize: 12, lineHeight: 1.45 }}>
                  &ldquo;{vocab.exampleSentence}&rdquo;
                </p>
              </div>
            ) : (
              <div style={{ display: "grid", gap: 8 }}>
                <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5, fontWeight: 500 }}>
                  {clozeSentence}
                </p>
                <span className="mut" style={{ fontSize: 11.5 }}>
                  Petunjuk arti: <strong>{vocab.meaningId}</strong>
                </span>
                {!vocabRevealed && (
                  <button
                    type="button"
                    className="chip-pill on"
                    style={{ minHeight: 34, padding: "0 12px", fontSize: 11.5, justifySelf: "start" }}
                    onClick={() => setVocabRevealed(true)}
                  >
                    Tampilkan Kata ({vocab.word})
                  </button>
                )}
              </div>
            )}

            <div className="between" style={{ paddingTop: 6, borderTop: "1px solid var(--line)", gap: 8 }}>
              <button
                type="button"
                className={`chip-pill${isSavedToSrs ? " on" : ""}`}
                style={{ minHeight: 34, padding: "0 11px", fontSize: 11.5, display: "inline-flex", alignItems: "center", gap: 4 }}
                onClick={handleSaveVocabToSrs}
              >
                <Plus style={{ width: 13, height: 13 }} />
                {isSavedToSrs ? "Tersimpan di SRS" : "Simpan ke SRS"}
              </button>
              <button
                type="button"
                className="chip-pill"
                style={{ minHeight: 34, padding: "0 11px", fontSize: 11.5, display: "inline-flex", alignItems: "center", gap: 4 }}
                onClick={() => {
                  setVocabIndex((prev) => (prev + 1) % DAILY_VOCAB_CURATED.length);
                  setVocabRevealed(false);
                }}
              >
                <RefreshCw style={{ width: 12, height: 12 }} /> Kata Berikutnya
              </button>
            </div>
          </div>
        );
      })()}

      {/* 4-Skill Quick Shortcuts Strip */}
      <div className="chips-scroll" style={{ marginTop: 10 }} aria-label="Akses cepat 4-skill">
        <button
          type="button"
          className="chip-pill"
          style={{ minHeight: 38, padding: "0 13px", fontSize: 12, display: "inline-flex", alignItems: "center", gap: 6 }}
          onClick={() => onOpenLabTool("exercises")}
        >
          <Zap style={{ width: 13, height: 13 }} /> 24 Topik Exercises
        </button>
        <button
          type="button"
          className="chip-pill"
          style={{ minHeight: 38, padding: "0 13px", fontSize: 12, display: "inline-flex", alignItems: "center", gap: 6 }}
          onClick={() => onOpenLabTool("listening")}
        >
          <Headphones style={{ width: 13, height: 13 }} /> Listening CBT
        </button>
        <button
          type="button"
          className="chip-pill"
          style={{ minHeight: 38, padding: "0 13px", fontSize: 12, display: "inline-flex", alignItems: "center", gap: 6 }}
          onClick={() => onOpenLabTool("speaking")}
        >
          <Mic style={{ width: 13, height: 13 }} /> Speaking Cue-Card
        </button>
      </div>

      {/* 2x2 Quick Action Bento (Zero Duplicate CTAs) */}
      <div className="bento" style={{ gap: 10, marginTop: 12 }}>
        <button
          type="button"
          className="sol c-dune bc home-action"
          onClick={() => onOpenModules(nextModule.id)}
          style={{ minHeight: 132, padding: 15 }}
        >
          <span className="between home-card-top">
            <span className="home-card-icon home-plan-icon" style={{ width: 32, height: 32 }}>
              <BookOpen className="i" style={{ width: 15, height: 15 }} aria-hidden="true" />
            </span>
            <span className="chip" style={{ fontSize: 10.5, padding: "4px 8px" }}>
              {completedTopicsCount}/{CURRICULUM_MODULE_COUNT}
            </span>
          </span>
          <div>
            <strong style={{ display: "block", fontSize: 15, fontWeight: 700, lineHeight: 1.2 }}>
              Modul {nextModule.moduleNumber}
            </strong>
            <small
              style={{
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
                fontSize: 11.5,
                opacity: 0.88,
                marginTop: 3,
                lineHeight: 1.32,
              }}
            >
              {nextModule.title}
            </small>
          </div>
          <span className="home-day-progress" aria-hidden="true">
            {Array.from({ length: 7 }, (_, i) => (
              <i key={i} data-done={i < completedSegments} />
            ))}
          </span>
        </button>

        <button
          type="button"
          className="sol c-mauve bc home-action"
          onClick={onStartDailySprint}
          style={{ minHeight: 132, padding: 15 }}
        >
          <span className="between home-card-top">
            <span className="home-card-icon home-cv-icon" style={{ width: 32, height: 32 }}>
              <Zap className="i" style={{ width: 15, height: 15 }} aria-hidden="true" />
            </span>
            <span className="chip" style={{ fontSize: 10.5, padding: "4px 8px" }}>
              GRATIS
            </span>
          </span>
          <div>
            <strong style={{ display: "block", fontSize: 15, fontWeight: 700, lineHeight: 1.2 }}>
              Sprint 5 Soal
            </strong>
            <small style={{ display: "block", fontSize: 11.5, opacity: 0.88, marginTop: 3, lineHeight: 1.35 }}>
              Pemanasan grammar &amp; kosakata 3 menit bebas kuota
            </small>
          </div>
        </button>

        <button
          type="button"
          className="glass home-shortcut home-action"
          onClick={() => onOpenLabTool("flashcards")}
        >
          <span className="between home-card-top">
            <span className="home-card-icon ico-mauve" style={{ width: 32, height: 32 }}>
              <Layers className="i" style={{ width: 15, height: 15 }} aria-hidden="true" />
            </span>
            <ArrowRight className="i mut" style={{ width: 15, height: 15 }} aria-hidden="true" />
          </span>
          <span className="home-shortcut-copy">
            <strong>Oxford 3000 Flip</strong>
            <small className="mut">
              {dueWordsCount} kata siap diulang hari ini
            </small>
          </span>
        </button>

        <button
          type="button"
          className="glass home-shortcut home-action"
          onClick={onOpenMistakeBank}
        >
          <span className="between home-card-top">
            <span className="home-card-icon ico-rose" style={{ width: 32, height: 32 }}>
              <Archive className="i" style={{ width: 15, height: 15 }} aria-hidden="true" />
            </span>
            {dueMistakesCount > 0 ? (
              <span
                style={{
                  padding: "2px 8px",
                  borderRadius: 99,
                  background: "var(--ao-error-bg)",
                  color: "var(--bad)",
                  fontSize: 11,
                  fontWeight: 700,
                }}
              >
                {dueMistakesCount} due
              </span>
            ) : (
              <ArrowRight className="i mut" style={{ width: 15, height: 15 }} aria-hidden="true" />
            )}
          </span>
          <span className="home-shortcut-copy">
            <strong>Bank Khilaf SRS</strong>
            <small className="mut">
              {mistakeCount > 0
                ? `${mistakeCount} catatan salah siap dilatih`
                : "Bersih · Nol soal menunggak"}
            </small>
          </span>
        </button>
      </div>

      {/* Compact Readiness + Auto-Synced Daily Missions */}
      <div className="sf home-missions" style={{ marginTop: 12, borderRadius: 26 }}>
        <div className="between" style={{ alignItems: "center" }}>
          <div>
            <h2>Misi Harian</h2>
            <span className="mut" style={{ fontSize: 12 }}>
              Akurasi rata-rata {stats.avgAccuracy}% · Target {profile.target_accuracy}%
            </span>
          </div>
          <span className="home-mission-count" style={{ fontWeight: 700 }}>
            {doneMissions}/{missions.length} selesai
          </span>
        </div>

        <ul className="home-mission-list">
          {missions.map((mission) => (
            <li key={mission.id} data-done={mission.done}>
              <button
                type="button"
                onClick={() => onToggleMissionDone(mission.id)}
                aria-label={`Tandai ${mission.title}`}
                className={`chk${mission.done ? " on" : ""}`}
              >
                {mission.done ? "✓" : ""}
              </button>
              <button
                type="button"
                className="home-mission-link"
                onClick={() => onTriggerMission(mission)}
              >
                <span style={{ minWidth: 0 }}>
                  <b style={{ display: "block" }}>{mission.title}</b>
                  <small className="mut">{mission.subtitle}</small>
                </span>
                <span className="row" style={{ gap: 4, flex: "none" }}>
                  <FlaskConical className="i mut" style={{ width: 13, height: 13, display: "none" }} />
                  <ArrowRight className="i mut" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
