import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  Flame,
  Layers,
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
  TRACK_PREVIEWS,
} from "../data/curriculumMeta";
import { progressRepository } from "../services/storage";
import { playTextToSpeech, stopTextToSpeech } from "../services/speech";
import { UPWORD_STORAGE_KEYS } from "../lib/storageKeys";
import { getMistakeCount, MISTAKES_UPDATED_EVENT } from "../lib/mistakeBankService";
import { toLocalISO, studyMinutes } from "../lib/widgetSnapshot";
import type { UpwordQuizDraft } from "../lib/quizDraft";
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
  onOpenLabTool: (toolId: "flashcards" | "writing-pad") => void;
  onOpenProgresSegment: (segment: "rencana" | "khilaf" | "statistik") => void;
}

interface QuickEnglishBooster {
  cefr: string;
  tag: string;
  pattern: string;
  sentence: string;
  meaningId: string;
  formulaId: string;
  avoidId: string;
}

const QUICK_BOOSTERS: QuickEnglishBooster[] = [
  {
    cefr: "B2 · IELTS 7.5",
    tag: "Pola Inversi",
    pattern: "Not only ... but also",
    sentence: "Not only does daily reading expand vocabulary, but it also sharpens writing flow.",
    meaningId: "Tidak hanya membaca harian memperluas kosakata, tetapi juga menajamkan alur tulisan.",
    formulaId: "Awali dengan 'Not only + aux (does/did/has) + Subjek + Verb' agar terasa akademis.",
    avoidId: "Hindari: 'Not only daily reading expands...' tanpa kata bantu 'does'.",
  },
  {
    cefr: "B2 · Academic",
    tag: "Kolokasi Kuat",
    pattern: "Mitigate the impact of",
    sentence: "Urban tree canopies significantly mitigate the impact of rising summer temperatures.",
    meaningId: "Kanopi pepohonan kota secara signifikan meredam dampak kenaikan suhu musim panas.",
    formulaId: "Ganti frasa umum 'reduce the bad effect' dengan 'mitigate the impact of + Noun'.",
    avoidId: "Hindari: 'mitigate about the impact' (tidak perlu preposisi 'about').",
  },
  {
    cefr: "C1 · Band 8.0+",
    tag: "Conditional C1",
    pattern: "Had it not been for ...",
    sentence: "Had it not been for early public funding, the transit project would have stalled.",
    meaningId: "Seandainya bukan karena pendanaan publik sejak dini, proyek transit itu pasti terhenti.",
    formulaId: "Bentuk formal dari 'If it had not been for + Noun, S + would have + V3'.",
    avoidId: "Hindari menggabungkan 'If' dan 'Had' bersamaan ('If had it not been...').",
  },
  {
    cefr: "B2 · Lexical",
    tag: "Diksi Elegan",
    pattern: "A myriad of ...",
    sentence: "Graduates today navigate a myriad of remote career paths across borders.",
    meaningId: "Lulusan masa kini menavigasi beragam jalur karier jarak jauh lintas negara.",
    formulaId: "Pakai 'a myriad of + Plural Noun' untuk mengganti kata 'a lot of' di esai formal.",
    avoidId: "Hindari memakai bentuk tunggal setelahnya ('a myriad of option' salah).",
  },
  {
    cefr: "B1+ · Fluency",
    tag: "Esai & Speaking",
    pattern: "Play a pivotal role in",
    sentence: "Consistent feedback plays a pivotal role in accelerating language mastery.",
    meaningId: "Umpan balik yang konsisten memainkan peran kunci dalam mempercepat penguasaan bahasa.",
    formulaId: "Struktur: 'Subject + play a pivotal role in + Verb-ing / Noun'.",
    avoidId: "Hindari diikuti 'to + V1' ('play a role to accelerate' kurang alami).",
  },
  {
    cefr: "C1 · Argument",
    tag: "Kohesi Formal",
    pattern: "On the grounds that ...",
    sentence: "The proposal was revised on the grounds that rural schools lacked reliable bandwidth.",
    meaningId: "Proposal tersebut direvisi dengan alasan bahwa sekolah pedesaan kekurangan koneksi andal.",
    formulaId: "Pengganti akademis kelas atas untuk kata 'because' sebelum klausa lengkap.",
    avoidId: "Selalu ikuti dengan Subjek + Verb lengkap setelah kata 'that'.",
  },
];

function getGreetingText(hour: number): string {
  if (hour >= 4 && hour < 11) return "Selamat pagi,";
  if (hour >= 11 && hour < 15) return "Selamat siang,";
  if (hour >= 15 && hour < 19) return "Selamat sore,";
  return "Selamat malam,";
}

function formatShortDate(iso: string): string {
  const dt = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(dt.getTime())) return iso;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
  }).format(dt);
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  profile,
  isGuest,
  theme,
  tierLabel,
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
  onOpenLesson,
  onOpenLabTool,
  onOpenProgresSegment,
}) => {
  const [completedTopicsCount, setCompletedTopicsCount] = useState(0);
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([]);
  const [nextIncompleteTopicId, setNextIncompleteTopicId] = useState<string>(
    CURRICULUM_META[0]?.id || "modul-00a-alphabet-phonetics",
  );
  const [mistakeCount, setMistakeCount] = useState(0);
  const [dueWordsCount, setDueWordsCount] = useState(10);
  const [boosterIdx, setBoosterIdx] = useState(() => {
    const daySeed = new Date().getDate();
    return daySeed % QUICK_BOOSTERS.length;
  });
  const [showBoosterBreakdown, setShowBoosterBreakdown] = useState(false);
  const [speakingAccent, setSpeakingAccent] = useState<"US" | "UK" | null>(null);

  useEffect(() => {
    return () => {
      stopTextToSpeech();
    };
  }, []);

  useEffect(() => {
    let active = true;
    const syncLocalCounts = () => {
      progressRepository.getProgress().then((progress) => {
        if (!active) return;
        const doneSet = new Set(progress.completedTopics || []);
        setCompletedTopicsCount(doneSet.size);
        setCompletedLessonIds(progress.completedLessons || []);
        const nextMod =
          CURRICULUM_META.find((m) => !doneSet.has(m.id)) || CURRICULUM_META[0];
        if (nextMod) setNextIncompleteTopicId(nextMod.id);
        setMistakeCount(getMistakeCount());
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
    const startMs = new Date(`${examPlan.examStartDate}T00:00:00`).getTime();
    const examMs = new Date(`${examPlan.examDate}T00:00:00`).getTime();
    const todayMs = new Date(`${todayISO}T00:00:00`).getTime();

    const safeExamMs = Number.isFinite(examMs) ? examMs : todayMs + 45 * 86400000;
    const safeStartMs = Number.isFinite(startMs) ? startMs : todayMs;
    const daysLeft = Math.max(0, Math.ceil((safeExamMs - todayMs) / 86400000));
    const span = Math.max(86400000, safeExamMs - safeStartMs);
    const progressPct = Math.min(
      100,
      Math.max(6, Math.round(((todayMs - safeStartMs) / span) * 100)),
    );

    return {
      daysLeft,
      progressPct,
      startLabel: formatShortDate(examPlan.examStartDate),
      examLabel: `Target ${formatShortDate(examPlan.examDate)}`,
    };
  }, [examPlan.examDate, examPlan.examStartDate, todayISO]);

  const stats = useMemo(() => {
    const weekAgo = Date.now() - 7 * 86400000;
    const weeklySessions = attempts.filter(
      (a) => new Date(a.created_at).getTime() >= weekAgo,
    );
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
      weeklySessions: weeklySessions.length,
      todayMinutes: studyMinutes(todaySecs, todayAttempts.length),
    };
  }, [attempts, todayISO]);

  const nextModule = useMemo(
    () =>
      CURRICULUM_META.find((m) => m.id === nextIncompleteTopicId) ||
      CURRICULUM_META[0],
    [nextIncompleteTopicId],
  );

  const featuredLesson = useMemo(() => {
    const goal = profile.englishGoal.toLowerCase();
    const targetSlug = goal.includes("toefl")
      ? "toefl-prep"
      : goal.includes("writing")
        ? "reading-writing-workshop"
        : goal.includes("speaking") || goal.includes("fluency")
          ? "conversation-english"
          : "ielts-prep";
    const targetTrack =
      TRACK_PREVIEWS.find((t) => t.slug === targetSlug) || TRACK_PREVIEWS[0];
    const doneLessons = new Set(completedLessonIds);
    const lesson =
      targetTrack.lessons.find((l) => !doneLessons.has(l.id)) || targetTrack.lessons[0];
    return { track: targetTrack, lesson };
  }, [profile.englishGoal, completedLessonIds]);

  const currentBooster = QUICK_BOOSTERS[boosterIdx % QUICK_BOOSTERS.length];

  const handlePlayBooster = (accent: "US" | "UK") => {
    setSpeakingAccent(accent);
    playTextToSpeech(currentBooster.sentence, {
      lang: accent === "UK" ? "en-GB" : "en-US",
      rate: 0.92,
      onEnd: () => setSpeakingAccent(null),
      onError: () => setSpeakingAccent(null),
    });
  };

  const ringCirc = 226.2;
  const ringOffset = Math.min(218, ringCirc * (1 - stats.avgAccuracy / 100)).toFixed(1);
  const doneMissions = missions.filter((m) => m.done).length;
  const completedSegments = Math.min(
    7,
    Math.round((completedTopicsCount / Math.max(1, CURRICULUM_MODULE_COUNT)) * 7),
  );

  return (
    <section className="screen" id="home" aria-label="Beranda Upword">
      {/* Top Bar */}
      <div className="between" style={{ alignItems: "center", marginBottom: 16, gap: 10 }}>
        <div className="row" style={{ gap: 10, minWidth: 0, flex: 1 }}>
          <button
            type="button"
            className="glass round"
            onClick={onOpenProfile}
            aria-label="Buka profil"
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
                fontSize: 19.5,
                fontWeight: 600,
                letterSpacing: "-0.03em",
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
              {tierLabel} · {profile.cefrLevel || "B1"} · {profile.englishGoal}
            </span>
          </div>
        </div>

        <div className="row" style={{ gap: 8 }}>
          <button
            type="button"
            className="glass round"
            onClick={onOpenSearch}
            aria-label="Cari materi dan matriks"
          >
            <Search className="i" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="glass round"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Ganti ke tema terang" : "Ganti ke tema gelap"}
          >
            <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="8" />
              <path d="M12 4a8 8 0 0 0 0 16z" fill="currentColor" />
            </svg>
          </button>
        </div>
      </div>

      {/* Hero Countdown Card (.c-crimson) */}
      <div className="sol c-crimson hc">
        <div className="between" style={{ alignItems: "center", gap: 8 }}>
          <span className="chip">
            {profile.englishGoal || "IELTS Academic"} · Target {profile.targetBand || "Band 7.5"}
          </span>
          <button
            type="button"
            onClick={onOpenTargetSettings}
            aria-label="Atur target ujian"
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.18)",
              border: "1px solid rgba(255,255,255,0.26)",
              color: "#ffffff",
              display: "grid",
              placeItems: "center",
              flex: "none",
            }}
          >
            <Settings2 className="i" style={{ width: 17, height: 17 }} />
          </button>
        </div>

        <div style={{ marginTop: 14 }}>
          <div className="row" style={{ alignItems: "flex-end", gap: 12 }}>
            <div className="big">{countdown.daysLeft}</div>
            <p style={{ fontSize: 16, lineHeight: 1.22, paddingBottom: 6, margin: 0 }}>
              hari menuju
              <br />
              <em
                style={{
                  fontFamily: "var(--font-serif-editorial)",
                  fontStyle: "italic",
                  fontSize: 20,
                }}
              >
                peak fluency
              </em>
            </p>
          </div>

          <div className="row" style={{ gap: 8, marginTop: 14, flexWrap: "wrap" }}>
            <span className="chip">Akurasi {stats.avgAccuracy}%</span>
            <span className="chip">
              Modul {completedTopicsCount}/{CURRICULUM_MODULE_COUNT}
            </span>
            <span className="chip">{stats.weeklySessions} sesi pekan ini</span>
          </div>

          <div className="hair" style={{ marginTop: 14 }}>
            <i style={{ width: `${countdown.progressPct}%` }} />
          </div>
          <div className="between" style={{ fontSize: 11.5, marginTop: 6, opacity: 0.88 }}>
            <span>{countdown.startLabel}</span>
            <span>{countdown.examLabel}</span>
          </div>

          <button
            type="button"
            onClick={() => onOpenModules(nextIncompleteTopicId)}
            style={{
              marginTop: 16,
              width: "100%",
              padding: "13px 18px",
              borderRadius: 999,
              border: 0,
              background: "#ffffff",
              color: "#0b0b0d",
              fontSize: 14.5,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              cursor: "pointer",
            }}
          >
            <span>Mulai Belajar Hari Ini</span>
            <ArrowRight className="i" style={{ width: 17, height: 17 }} />
          </button>
        </div>
      </div>

      {/* Resumable Paused Quiz Draft Card */}
      {pendingDraft && onResumeDraft && (
        <div
          className="glass"
          style={{
            marginTop: 12,
            padding: "14px 16px",
            borderRadius: 24,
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
            <strong style={{ display: "block", fontSize: 14, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {pendingDraft.session.title}
            </strong>
            <span className="mut" style={{ fontSize: 12 }}>
              Soal {pendingDraft.currentIndex + 1}/{pendingDraft.session.questions.length} ·{" "}
              {pendingDraft.answers.filter(Boolean).length} terjawab
            </span>
          </div>
          <div className="row" style={{ gap: 6, flex: "none" }}>
            {onDiscardDraft && (
              <button
                type="button"
                className="chip-pill"
                style={{ minHeight: 40, padding: "0 12px", fontSize: 12 }}
                onClick={onDiscardDraft}
              >
                Buang
              </button>
            )}
            <button
              type="button"
              className="chip-pill on"
              style={{ minHeight: 40, padding: "0 14px", fontSize: 12 }}
              onClick={onResumeDraft}
            >
              Lanjutkan
            </button>
          </div>
        </div>
      )}

      {/* Interactive 1-Minute English Booster (Frosted Liquid Glass) */}
      <div
        className="glass"
        style={{
          marginTop: 12,
          padding: 18,
          borderRadius: 28,
        }}
      >
        <div className="between" style={{ alignItems: "center", marginBottom: 10 }}>
          <div className="row" style={{ gap: 8 }}>
            <span className="home-card-icon ico-crimson" style={{ width: 30, height: 30, borderRadius: 10 }}>
              <Sparkles className="i" style={{ width: 15, height: 15 }} aria-hidden="true" />
            </span>
            <div>
              <strong style={{ display: "block", fontSize: 13.5, lineHeight: 1.15 }}>
                1-Menit Paham Inggris
              </strong>
              <span className="mut" style={{ fontSize: 11, fontWeight: 600 }}>
                {currentBooster.cefr} · {currentBooster.tag}
              </span>
            </div>
          </div>

          <div className="row" style={{ gap: 6 }}>
            <button
              type="button"
              onClick={() => handlePlayBooster("US")}
              className={`chip-pill${speakingAccent === "US" ? " on" : ""}`}
              style={{ minHeight: 42, padding: "0 12px", fontSize: 12, display: "inline-flex", alignItems: "center", gap: 4 }}
              aria-label="Putar pelafalan Amerika"
            >
              <Volume2 className="i" style={{ width: 14, height: 14 }} />
              US
            </button>
            <button
              type="button"
              onClick={() => handlePlayBooster("UK")}
              className={`chip-pill${speakingAccent === "UK" ? " on" : ""}`}
              style={{ minHeight: 42, padding: "0 12px", fontSize: 12, display: "inline-flex", alignItems: "center", gap: 4 }}
              aria-label="Putar pelafalan Inggris"
            >
              <Volume2 className="i" style={{ width: 14, height: 14 }} />
              UK
            </button>
          </div>
        </div>

        <div
          style={{
            fontFamily: "var(--font-serif-editorial)",
            fontSize: 20,
            fontWeight: 600,
            lineHeight: 1.2,
            marginBottom: 6,
          }}
        >
          {currentBooster.pattern}
        </div>
        <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.48, color: "var(--ink)" }}>
          &ldquo;{currentBooster.sentence}&rdquo;
        </p>

        {showBoosterBreakdown && (
          <div
            style={{
              marginTop: 12,
              padding: "12px 14px",
              borderRadius: 18,
              background: "var(--ctrl)",
              border: "1px solid var(--line)",
              display: "grid",
              gap: 6,
              fontSize: 12.5,
              lineHeight: 1.45,
            }}
          >
            <div>
              <strong>Arti:</strong> <span className="mut">{currentBooster.meaningId}</span>
            </div>
            <div>
              <strong>Rumus Cepat:</strong> <span className="mut">{currentBooster.formulaId}</span>
            </div>
            <div style={{ color: "var(--bad)", fontSize: 12 }}>
              <strong>Perhatian:</strong> {currentBooster.avoidId}
            </div>
          </div>
        )}

        <div className="between" style={{ alignItems: "center", marginTop: 12, gap: 8 }}>
          <button
            type="button"
            onClick={() => setShowBoosterBreakdown((prev) => !prev)}
            className="chip-pill"
            style={{ minHeight: 42, padding: "0 13px", fontSize: 12, display: "inline-flex", alignItems: "center", gap: 5 }}
          >
            <span>{showBoosterBreakdown ? "Sembunyikan Rumus" : "Lihat Arti & Rumus"}</span>
            {showBoosterBreakdown ? (
              <ChevronUp className="i" style={{ width: 14, height: 14 }} />
            ) : (
              <ChevronDown className="i" style={{ width: 14, height: 14 }} />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setBoosterIdx((prev) => prev + 1);
              setShowBoosterBreakdown(false);
            }}
            className="chip-pill"
            style={{ minHeight: 42, padding: "0 13px", fontSize: 12, display: "inline-flex", alignItems: "center", gap: 5 }}
          >
            <RefreshCw className="i" style={{ width: 13, height: 13 }} />
            <span>Pola Lain</span>
          </button>
        </div>
      </div>

      {/* Primary Adaptive Continuation (.c-dune) + 2 Frosted Liquid Glass Shortcuts */}
      <div className="home-preparation-grid">
        <button
          type="button"
          className="sol c-dune home-next-study home-action"
          onClick={() => onOpenModules(nextModule.id)}
        >
          <span className="between home-card-top">
            <span className="home-card-icon home-plan-icon">
              <Zap className="i" aria-hidden="true" />
            </span>
            <span className="chip">
              Modul {nextModule.moduleNumber} · {nextModule.levelBadge}
            </span>
          </span>
          <span className="home-next-copy">
            <strong>{nextModule.title}</strong>
            <small>
              CEFR {nextModule.cefrBand} · {nextModule.subtitle}
            </small>
          </span>
          <span className="home-card-cta">
            Lanjutkan Kurikulum ({completedTopicsCount}/{CURRICULUM_MODULE_COUNT}){" "}
            <ArrowRight className="i" aria-hidden="true" />
          </span>
        </button>

        {/* Frosted Liquid Glass Shortcut 1: Rencana Adaptif */}
        <button
          type="button"
          className="glass home-shortcut home-action"
          onClick={() => onOpenProgresSegment("rencana")}
        >
          <span className="between home-card-top">
            <span className="home-card-icon ico-rose">
              <CalendarDays className="i" aria-hidden="true" />
            </span>
            <ArrowRight className="i mut" aria-hidden="true" />
          </span>
          <span className="home-shortcut-copy">
            <strong>Rencana Adaptif</strong>
            <small className="mut">
              {completedTopicsCount}/{CURRICULUM_MODULE_COUNT} modul ·{" "}
              {mistakeCount > 0 ? `${mistakeCount} khilaf` : "Kurikulum harian"}
            </small>
          </span>
          <span className="home-day-progress" aria-hidden="true">
            {Array.from({ length: 7 }, (_, i) => (
              <i key={i} data-done={i < completedSegments} />
            ))}
          </span>
        </button>

        {/* Frosted Liquid Glass Shortcut 2: Oxford 3000 SRS */}
        <button
          type="button"
          className="glass home-shortcut home-action"
          onClick={() => onOpenLabTool("flashcards")}
        >
          <span className="between home-card-top">
            <span className="home-card-icon ico-mauve">
              <Layers className="i" aria-hidden="true" />
            </span>
            <ArrowRight className="i mut" aria-hidden="true" />
          </span>
          <span className="home-shortcut-copy">
            <strong>Oxford 3000 SRS</strong>
            <small className="mut">
              {dueWordsCount > 0 ? `${dueWordsCount} kata siap diulang` : "Kartu memori Leitner A1-C1"}
            </small>
          </span>
        </button>
      </div>

      {/* 2-Col Bento: Frosted Readiness Ring + Mauve Sprint Card */}
      <div className="bento">
        <div className="sf sol bc">
          <span className="lb">Kesiapan</span>
          <div className="readiness-ring">
            <svg width="86" height="86" viewBox="0 0 86 86" aria-hidden="true">
              <circle
                cx="43"
                cy="43"
                r="36"
                fill="none"
                stroke="var(--track)"
                strokeWidth="8"
              />
              <circle
                cx="43"
                cy="43"
                r="36"
                fill="none"
                stroke="var(--acc)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray="226.2"
                strokeDashoffset={ringOffset}
                style={{ animation: "rg 1s 0.15s cubic-bezier(.3,.7,.2,1) backwards" }}
              />
            </svg>
            <b>{stats.avgAccuracy}</b>
          </div>
          <span className="lb">
            Target {profile.target_accuracy}% · {stats.todayMinutes} mnt hari ini
          </span>
        </div>

        <button
          type="button"
          className="sol c-mauve bc home-action"
          onClick={onStartDailySprint}
          style={{ textAlign: "left" }}
        >
          <span className="between home-card-top">
            <span className="home-card-icon home-cv-icon">
              <Flame className="i" aria-hidden="true" />
            </span>
            <span className="chip">GRATIS</span>
          </span>
          <div>
            <strong style={{ display: "block", fontSize: 16, fontWeight: 700, marginBottom: 4 }}>
              Sprint 5 Soal Kilat
            </strong>
            <small style={{ fontSize: 12.5, opacity: 0.88, lineHeight: 1.35, display: "block" }}>
              Pemanasan grammar &amp; kosakata 3 menit bebas kuota
            </small>
          </div>
        </button>
      </div>

      {/* Daily Missions (.sf.list + .it + .chk) */}
      <h2 className="sec">
        Misi Harian · {doneMissions}/{missions.length} selesai
      </h2>
      <div className="sf list">
        {missions.map((mission) => (
          <div key={mission.id} className="it" style={{ padding: "12px 0" }}>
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
              onClick={() => onTriggerMission(mission)}
              style={{
                flex: 1,
                minWidth: 0,
                background: "none",
                border: 0,
                textAlign: "left",
                color: "inherit",
                padding: 0,
                cursor: "pointer",
              }}
            >
              <b
                style={{
                  textDecoration: mission.done ? "line-through" : "none",
                  opacity: mission.done ? 0.6 : 1,
                }}
              >
                {mission.title}
              </b>
              <small>{mission.subtitle}</small>
            </button>
            <BookOpen className="i mut" style={{ width: 15, height: 15, flex: "none" }} aria-hidden="true" />
          </div>
        ))}
      </div>

      {/* Featured Strategic Editorial Guide (.glass.home-editorial) */}
      <h2 className="sec">Panduan Strategis Pilihan</h2>
      <button
        type="button"
        className="glass home-editorial home-action"
        style={{ width: "100%", borderRadius: 26 }}
        onClick={() =>
          onOpenLesson(featuredLesson.track.slug, featuredLesson.lesson.slug)
        }
      >
        <div className="between home-card-top">
          <div className="row">
            <Award className="i" aria-hidden="true" />
            <span>{featuredLesson.track.badgeText}</span>
          </div>
          <small>{featuredLesson.lesson.readTimeMin} menit baca</small>
        </div>
        <div className="home-editorial-title">{featuredLesson.lesson.title}</div>
        <p className="home-editorial-summary" style={{ margin: 0 }}>
          {featuredLesson.lesson.summary}
        </p>
      </button>
    </section>
  );
};
