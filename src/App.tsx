import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Award, BookOpen, FlaskConical, Home as HomeIcon, TrendingUp } from "lucide-react";
import { UPWORD_CURRICULUM } from "./data/upword-curriculum";
import { progressRepository } from "./services/storage";
import { useAppStore } from "./stores/useAppStore";
import { UpwordToast } from "./components/ui/UpwordToast";
import {
  deleteRemoteAccount,
  getSafeSession,
  isSupabaseConfigured,
  readOfflineAuthUser,
  signOutSupabase,
  supabase,
} from "./lib/supabase";
import { revenueCatService } from "./lib/revenueCatService";
import { computeDailyQuotaStatus, formatTierBadge } from "./lib/tierAccess";
import {
  clearAllLocalUserSessionData,
  onboardedKeyForUser,
  performSessionTeardown,
  UPWORD_STORAGE_KEYS,
} from "./lib/sessionCleanup";
import {
  pullStudyVault,
  scheduleStudyVaultPush,
  setStudyVaultOwner,
  VAULT_DIRTY_EVENT,
} from "./lib/studyVaultSyncService";
import { buildWidgetSnapshot } from "./lib/widgetSnapshot";
import { listenForWidgetRoutes, publishWidgetSnapshot } from "./lib/widgetBridge";
import { syncDailyStudyReminder, syncSrsReviewNotification } from "./lib/notifications";
import { triggerSelectionHaptic, triggerSuccessHaptic } from "./lib/haptics";
import { maybeRequestReviewForMilestone } from "./lib/reviewPrompt";
import type { LearnSubMode } from "./screens/LearnScreen";
import type { ExamSubMode } from "./screens/ExamHubScreen";
import type { ProgresSegment } from "./screens/ProgresScreen";
import type { LabToolId } from "./screens/LanguageLabScreen";
import type { UpwordQuizPreference } from "./components/QuizSetupSheet";
import type {
  ActiveView,
  AttemptRecord,
  ExamPlan,
  ProfileRecord,
  QuizFontSize,
  QuizQuestionItem,
  QuizResultPayload,
  QuizSessionConfig,
  SmartDailyMission,
  TabId,
  ThemeMode,
} from "./types";

const HomeScreen = React.lazy(() =>
  import("./screens/HomeScreen").then((m) => ({ default: m.HomeScreen })),
);
const LearnScreen = React.lazy(() =>
  import("./screens/LearnScreen").then((m) => ({ default: m.LearnScreen })),
);
const ExamHubScreen = React.lazy(() =>
  import("./screens/ExamHubScreen").then((m) => ({ default: m.ExamHubScreen })),
);
const ProgresScreen = React.lazy(() =>
  import("./screens/ProgresScreen").then((m) => ({ default: m.ProgresScreen })),
);
const LanguageLabScreen = React.lazy(() =>
  import("./screens/LanguageLabScreen").then((m) => ({ default: m.LanguageLabScreen })),
);
const ProfileScreen = React.lazy(() =>
  import("./screens/ProfileScreen").then((m) => ({ default: m.ProfileScreen })),
);
const QuizScreen = React.lazy(() =>
  import("./screens/QuizScreen").then((m) => ({ default: m.QuizScreen })),
);
const QuizResultsScreen = React.lazy(() =>
  import("./screens/QuizResultsScreen").then((m) => ({ default: m.QuizResultsScreen })),
);
const OnboardingScreen = React.lazy(() =>
  import("./screens/OnboardingScreen").then((m) => ({ default: m.OnboardingScreen })),
);
const AuthSheetModal = React.lazy(() =>
  import("./components/AuthSheetModal").then((m) => ({ default: m.AuthSheetModal })),
);
const PaywallSheetModal = React.lazy(() =>
  import("./components/PaywallSheetModal").then((m) => ({ default: m.PaywallSheetModal })),
);
const TargetSettingsSheet = React.lazy(() =>
  import("./components/TargetSettingsSheet").then((m) => ({ default: m.TargetSettingsSheet })),
);
const QuizSetupSheet = React.lazy(() =>
  import("./components/QuizSetupSheet").then((m) => ({ default: m.QuizSetupSheet })),
);
const SpotlightSearch = React.lazy(() =>
  import("./components/search/SpotlightSearch").then((m) => ({ default: m.SpotlightSearch })),
);

const DEFAULT_PROFILE: ProfileRecord = {
  id: "guest",
  name: "Pembelajar Upword",
  email: "",
  englishGoal: "IELTS Academic",
  cefrLevel: "B1",
  targetBand: "Band 7.5",
  target_accuracy: 80,
  preferredDialect: "en-US",
  tier: "Starter",
  is_premium: false,
  premium_expiry_date: null,
};

function defaultExamPlan(): ExamPlan {
  const start = new Date();
  const exam = new Date();
  exam.setDate(exam.getDate() + 45);
  return {
    examDate: exam.toISOString().slice(0, 10),
    examStartDate: start.toISOString().slice(0, 10),
    dailyMinutesGoal: 25,
    weeklyGoal: 5,
    reminderTime: "07:00",
    reminderEnabled: true,
  };
}

function loadJsonStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? ({ ...fallback, ...(JSON.parse(raw) as object) } as T) : fallback;
  } catch {
    return fallback;
  }
}

function loadArrayStorage<T>(key: string): T[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function sampleCurriculumQuestions(limit: number): QuizQuestionItem[] {
  const pool: QuizQuestionItem[] = [];
  for (const mod of UPWORD_CURRICULUM) {
    for (const q of mod.questions || []) {
      pool.push({
        id: q.id,
        question: q.question,
        options: q.options,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
        category: mod.title,
      });
    }
  }
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.max(1, Math.min(limit, copy.length)));
}

const ScreenFallback = (
  <div className="screen" style={{ paddingTop: 48, textAlign: "center" }}>
    <span className="mut" style={{ fontSize: 13 }}>
      Memuat tampilan Upword...
    </span>
  </div>
);

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem(UPWORD_STORAGE_KEYS.theme);
    return saved === "dark" ? "dark" : "light";
  });
  const [quizFontSize, setQuizFontSize] = useState<QuizFontSize>(() => {
    const saved = localStorage.getItem(UPWORD_STORAGE_KEYS.quizFontSize);
    return saved === "sm" || saved === "lg" ? saved : "md";
  });

  const [authReady, setAuthReady] = useState(false);
  const [isGuest, setIsGuest] = useState<boolean>(
    () => localStorage.getItem(UPWORD_STORAGE_KEYS.guestMode) === "true",
  );
  const [userId, setUserId] = useState<string | null>(null);
  const [profile, setProfile] = useState<ProfileRecord>(() =>
    loadJsonStorage(UPWORD_STORAGE_KEYS.guestProfile, DEFAULT_PROFILE),
  );
  const [examPlan, setExamPlan] = useState<ExamPlan>(() =>
    loadJsonStorage(UPWORD_STORAGE_KEYS.examPlan, defaultExamPlan()),
  );
  const [attempts, setAttempts] = useState<AttemptRecord[]>(() =>
    loadArrayStorage<AttemptRecord>(UPWORD_STORAGE_KEYS.guestAttempts),
  );
  const [needsOnboarding, setNeedsOnboarding] = useState(false);

  const [activeView, setActiveView] = useState<ActiveView>("home");
  const [learnMode, setLearnMode] = useState<LearnSubMode>("hub");
  const [learnTopicId, setLearnTopicId] = useState<string | undefined>(undefined);
  const [learnTrackSlug, setLearnTrackSlug] = useState<string | undefined>(undefined);
  const [learnLessonSlug, setLearnLessonSlug] = useState<string | undefined>(undefined);
  const [examMode, setExamMode] = useState<ExamSubMode>("hub");
  const [labTool, setLabTool] = useState<LabToolId>("hub");
  const [progresSeg, setProgresSeg] = useState<ProgresSegment>("rencana");

  const [quizSession, setQuizSession] = useState<QuizSessionConfig | null>(null);
  const [quizResult, setQuizResult] = useState<QuizResultPayload | null>(null);
  const [quizPref, setQuizPref] = useState<UpwordQuizPreference>(() =>
    loadJsonStorage<UpwordQuizPreference>(UPWORD_STORAGE_KEYS.quizPreferences, {
      questionLimit: 10,
      timeLimitMinutes: 10,
    }),
  );

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [paywallOpen, setPaywallOpen] = useState(false);
  const [paywallReason, setPaywallReason] = useState<string | undefined>(undefined);
  const [targetModalOpen, setTargetModalOpen] = useState(false);
  const [quizSetupOpen, setQuizSetupOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [savingTarget, setSavingTarget] = useState(false);

  const [missions, setMissions] = useState<SmartDailyMission[]>([
    {
      id: "m-module",
      title: "Tuntaskan 1 Modul Tata Bahasa",
      subtitle: "Kurikulum inti 40 modul A1-C1",
      done: false,
      action: "modules",
    },
    {
      id: "m-srs",
      title: "Review 10 Kartu Oxford 3000",
      subtitle: "Pertahankan retensi kosakata harian",
      done: false,
      action: "flashcards",
    },
    {
      id: "m-sprint",
      title: "Pemanasan Sprint 5 Soal",
      subtitle: "Cepat 3 menit bebas kuota",
      done: false,
      action: "sprint",
    },
  ]);

  const setLastViewedTopicId = useAppStore((s) => s.setLastViewedTopicId);
  const bootstrappedRef = useRef(false);

  // Sync theme & quiz font DOM attributes
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    localStorage.setItem(UPWORD_STORAGE_KEYS.theme, theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#000000" : "#ededf2");
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("data-quiz-font", quizFontSize);
    localStorage.setItem(UPWORD_STORAGE_KEYS.quizFontSize, quizFontSize);
  }, [quizFontSize]);

  // Cmd+K shortcut for SpotlightSearch
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const hydrateAuthenticatedUser = useCallback(async (uid: string, email?: string, metaName?: string) => {
    setUserId(uid);
    setIsGuest(false);
    localStorage.removeItem(UPWORD_STORAGE_KEYS.guestMode);
    setStudyVaultOwner(uid);

    const onboardKey = onboardedKeyForUser(uid);
    setNeedsOnboarding(localStorage.getItem(onboardKey) !== "1");

    try {
      const [{ data: row }, { data: attemptRows }] = await Promise.all([
        supabase.from("profiles").select("*").eq("id", uid).maybeSingle(),
        supabase
          .from("user_attempts")
          .select("*")
          .eq("user_id", uid)
          .order("created_at", { ascending: false })
          .limit(60),
      ]);

      if (row) {
        const mapped: ProfileRecord = {
          id: uid,
          name: (row.name as string) || metaName || "Pembelajar Upword",
          email: (row.email as string) || email || "",
          avatar_url: (row.avatar_url as string | undefined) || undefined,
          englishGoal: (row.english_goal as string) || "IELTS Academic",
          cefrLevel: (row.cefr_level as string) || "B1",
          targetBand: (row.target_band as string) || "Band 7.5",
          target_accuracy: Number(row.target_accuracy) || 80,
          preferredDialect: row.preferred_dialect === "en-GB" ? "en-GB" : "en-US",
          tier: (row.tier as string) || "Starter",
          is_premium: Boolean(row.is_premium),
          premium_expiry_date: (row.premium_expiry_date as string | null) || null,
        };
        setProfile(mapped);
        localStorage.setItem("upword_speech_dialect", mapped.preferredDialect);
        if (row.english_goal) {
          localStorage.setItem(onboardKey, "1");
          setNeedsOnboarding(false);
        }
      } else {
        setProfile({
          ...DEFAULT_PROFILE,
          id: uid,
          email: email || "",
          name: metaName || "Pembelajar Upword",
        });
      }

      if (Array.isArray(attemptRows)) {
        setAttempts(attemptRows as AttemptRecord[]);
      }

      await pullStudyVault(uid);
      progressRepository.clearCache();

      await revenueCatService.initialize(uid);
      const ent = await revenueCatService.checkActiveProStatus();
      if (ent.isPro) {
        setProfile((prev) => ({
          ...prev,
          tier: "Pro",
          is_premium: true,
          premium_expiry_date: ent.expiryDate,
        }));
      }
    } catch {
      // keep local state on transient network failure
    }
  }, []);

  // Auth Bootstrap
  useEffect(() => {
    if (bootstrappedRef.current) return;
    bootstrappedRef.current = true;

    const init = async () => {
      if (!isSupabaseConfigured) {
        setAuthReady(true);
        return;
      }

      const { session, user } = await getSafeSession();
      const activeUser = user || readOfflineAuthUser(localStorage.getItem("upword_last_uid") || undefined);

      if (session && activeUser) {
        localStorage.setItem("upword_last_uid", activeUser.id);
        await hydrateAuthenticatedUser(
          activeUser.id,
          activeUser.email,
          (activeUser.user_metadata?.name as string | undefined) || undefined,
        );
      } else if (localStorage.getItem(UPWORD_STORAGE_KEYS.guestMode) === "true") {
        setIsGuest(true);
        setNeedsOnboarding(localStorage.getItem(onboardedKeyForUser("guest")) !== "1");
      }

      setAuthReady(true);
    };

    void init();

    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" && session?.user) {
        localStorage.setItem("upword_last_uid", session.user.id);
        void hydrateAuthenticatedUser(
          session.user.id,
          session.user.email,
          (session.user.user_metadata?.name as string | undefined) || undefined,
        );
      } else if (event === "SIGNED_OUT") {
        setUserId(null);
        setProfile(DEFAULT_PROFILE);
      }
    });

    return () => sub.subscription.unsubscribe();
  }, [hydrateAuthenticatedUser]);

  // Listen for vault dirty events -> push debounced to Supabase
  useEffect(() => {
    if (!userId) return;
    const onDirty = () => scheduleStudyVaultPush(userId);
    window.addEventListener(VAULT_DIRTY_EVENT, onDirty);
    return () => window.removeEventListener(VAULT_DIRTY_EVENT, onDirty);
  }, [userId]);

  // Publish WidgetKit snapshot whenever attempts/plan change
  useEffect(() => {
    let active = true;
    progressRepository.getProgress().then((progress) => {
      if (!active) return;
      const doneMissions = missions.filter((m) => m.done).length;
      const mistakes = (progress.vaultItems || []).filter(
        (v) => v.sourceType !== "flashcard",
      ).length;
      const snapshot = buildWidgetSnapshot({
        now: new Date(),
        examPlan,
        attempts,
        targetAccuracy: profile.target_accuracy,
        missionsDone: doneMissions,
        missionsTotal: missions.length,
        modulesDone: (progress.completedTopics || []).length,
        modulesTotal: UPWORD_CURRICULUM.length,
        mistakeCount: mistakes,
      });
      void publishWidgetSnapshot(snapshot);
    });
    return () => {
      active = false;
    };
  }, [attempts, examPlan, missions, profile.target_accuracy]);

  // Deep link route listener from iOS WidgetKit
  useEffect(() => {
    return listenForWidgetRoutes((route) => {
      if (route === "stats") {
        setActiveView("stats");
        setProgresSeg("statistik");
      } else if (route === "roadmap") {
        setActiveView("stats");
        setProgresSeg("rencana");
      } else if (route === "mistakes") {
        setActiveView("stats");
        setProgresSeg("khilaf");
      } else if (route === "learn") {
        setActiveView("learn");
        setLearnMode("modules");
      } else if (route === "assessment") {
        setActiveView("assessment");
      } else if (route === "sprint") {
        setQuizSession({
          source: "sprint",
          category: "Sprint Grammar & Akademis",
          title: "Sprint 5 Soal Kilat",
          questions: sampleCurriculumQuestions(5),
          timeLimitMinutes: 4,
          isDailySprint: true,
        });
        setActiveView("quiz");
      } else {
        setActiveView("home");
      }
    });
  }, []);

  const quotaStatus = useMemo(
    () =>
      computeDailyQuotaStatus({
        rawTier: profile.tier,
        isPremium: profile.is_premium,
        premiumExpiryDate: profile.premium_expiry_date,
        isGuest: !userId,
        attempts,
      }),
    [profile.tier, profile.is_premium, profile.premium_expiry_date, userId, attempts],
  );

  const tierLabel = useMemo(
    () =>
      formatTierBadge(
        profile.tier,
        profile.is_premium,
        profile.premium_expiry_date,
        !userId,
      ),
    [profile.tier, profile.is_premium, profile.premium_expiry_date, userId],
  );

  const recordAttempt = useCallback(
    async (payload: Omit<AttemptRecord, "id" | "created_at">) => {
      const record: AttemptRecord = {
        ...payload,
        id:
          typeof crypto !== "undefined" && "randomUUID" in crypto
            ? crypto.randomUUID()
            : `att-${Date.now()}`,
        user_id: userId || undefined,
        created_at: new Date().toISOString(),
      };

      setAttempts((prev) => {
        const next = [record, ...prev].slice(0, 100);
        if (!userId) {
          localStorage.setItem(UPWORD_STORAGE_KEYS.guestAttempts, JSON.stringify(next));
        }
        return next;
      });

      if (userId) {
        try {
          await supabase.from("user_attempts").insert({
            user_id: userId,
            attempt_type: payload.attempt_type,
            subject_category: payload.subject_category,
            score: payload.score,
            total_questions: payload.total_questions,
            correct_answers: payload.correct_answers,
            time_taken_seconds: payload.time_taken_seconds,
            band_or_cefr: payload.band_or_cefr ?? null,
          });
        } catch {
          // ignore network hiccup
        }
      }

      if (payload.score >= profile.target_accuracy) {
        void maybeRequestReviewForMilestone("passed_target", attempts.length + 1);
      }
    },
    [userId, profile.target_accuracy, attempts.length],
  );

  const startSprintSession = () => {
    void triggerSelectionHaptic();
    setQuizSession({
      source: "sprint",
      category: "Sprint Grammar & Akademis",
      title: "Sprint 5 Soal Kilat",
      questions: sampleCurriculumQuestions(5),
      timeLimitMinutes: 4,
      isDailySprint: true,
    });
    setActiveView("quiz");
  };

  const startQuickDrillSession = () => {
    void triggerSelectionHaptic();
    setQuizSession({
      source: "exercise",
      category: "Latihan Tata Bahasa",
      title: `Drill ${quizPref.questionLimit} Soal Terukur`,
      questions: sampleCurriculumQuestions(quizPref.questionLimit),
      timeLimitMinutes: quizPref.timeLimitMinutes,
    });
    setActiveView("quiz");
  };

  const handleFinishQuiz = async (result: QuizResultPayload) => {
    void triggerSuccessHaptic();
    setQuizResult(result);
    setActiveView("results");

    if (result.wrongItems.length > 0) {
      await progressRepository.addToVault(
        result.wrongItems.map((wrong) => ({
          sourceType: "practice",
          question: wrong.question,
          correctAnswer: wrong.correctAnswer,
          userAnswer: wrong.userAnswer,
          topicTitle: wrong.category || result.category,
        })),
      );
      window.dispatchEvent(new CustomEvent(VAULT_DIRTY_EVENT));
    }

    await recordAttempt({
      attempt_type: result.source === "sprint" ? "sprint" : result.source,
      subject_category: result.category,
      score: result.score,
      total_questions: result.totalQuestions,
      correct_answers: result.correctCount,
      time_taken_seconds: result.timeTakenSeconds,
      band_or_cefr: result.bandOrCefr,
    });

    if (result.isDailySprint) {
      setMissions((prev) =>
        prev.map((m) => (m.id === "m-sprint" ? { ...m, done: true } : m)),
      );
    }
  };

  const handleSwitchTab = (tab: TabId) => {
    void triggerSelectionHaptic();
    setActiveView(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!authReady) {
    return (
      <div className="app-stage">
        <div className="phone">
          <section
            className="screen screen-full"
            style={{ display: "grid", placeItems: "center" }}
            aria-label="Menyiapkan Upword"
          >
            <div className="glass pill">
              <b className="dot" />
              <span>Menyiapkan Upword...</span>
            </div>
          </section>
        </div>
      </div>
    );
  }

  // Show welcome auth if neither logged in nor guest
  if (authReady && !userId && !isGuest) {
    return (
      <div className="app-stage">
        <div className="phone">
          <main>
            <Suspense fallback={ScreenFallback}>
              <AuthSheetModal
                isOpen
                asScreen
                theme={theme}
                onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
                onClose={() => {}}
                onSuccess={() => setAuthModalOpen(false)}
                onContinueAsGuest={() => {
                  localStorage.setItem(UPWORD_STORAGE_KEYS.guestMode, "true");
                  setIsGuest(true);
                  setNeedsOnboarding(
                    localStorage.getItem(onboardedKeyForUser("guest")) !== "1",
                  );
                }}
              />
            </Suspense>
          </main>
          <UpwordToast />
        </div>
      </div>
    );
  }

  // First-time Onboarding
  if (authReady && needsOnboarding) {
    return (
      <div className="app-stage">
        <div className="phone">
          <main>
            <Suspense fallback={ScreenFallback}>
              <OnboardingScreen
                initialGoal={profile.englishGoal}
                initialAccuracy={profile.target_accuracy}
                initialDialect={profile.preferredDialect}
                initialPlan={examPlan}
                theme={theme}
                onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
                onComplete={async (payload) => {
                  const key = onboardedKeyForUser(userId || "guest");
                  localStorage.setItem(key, "1");
                  localStorage.setItem("upword_speech_dialect", payload.preferredDialect);

                  const nextPlan: ExamPlan = {
                    ...examPlan,
                    examDate: payload.examDate,
                    dailyMinutesGoal: payload.dailyMinutesGoal,
                  };
                  setExamPlan(nextPlan);
                  localStorage.setItem(UPWORD_STORAGE_KEYS.examPlan, JSON.stringify(nextPlan));

                  const nextProfile: ProfileRecord = {
                    ...profile,
                    englishGoal: payload.englishGoal,
                    target_accuracy: payload.targetAccuracy,
                    preferredDialect: payload.preferredDialect,
                  };
                  setProfile(nextProfile);
                  if (!userId) {
                    localStorage.setItem(
                      UPWORD_STORAGE_KEYS.guestProfile,
                      JSON.stringify(nextProfile),
                    );
                  } else {
                    await supabase
                      .from("profiles")
                      .update({
                        english_goal: payload.englishGoal,
                        target_accuracy: payload.targetAccuracy,
                        preferred_dialect: payload.preferredDialect,
                        updated_at: new Date().toISOString(),
                      })
                      .eq("id", userId);
                  }
                  setNeedsOnboarding(false);
                }}
              />
            </Suspense>
          </main>
          <UpwordToast />
        </div>
      </div>
    );
  }

  const tabs: Array<{
    id: TabId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: "home", label: "Beranda", icon: HomeIcon },
    { id: "learn", label: "Latihan", icon: BookOpen },
    { id: "assessment", label: "Ujian", icon: Award },
    { id: "stats", label: "Progres", icon: TrendingUp },
    { id: "lab", label: "Lab Bahasa", icon: FlaskConical },
  ];

  const activeTabIndex = tabs.findIndex((t) => t.id === activeView);
  const showTabbar = activeView !== "quiz" && activeView !== "results" && activeView !== "profile";

  return (
    <div className="app-stage">
      <div className="phone">
        <main>
        <Suspense fallback={ScreenFallback}>
          {activeView === "home" && (
            <HomeScreen
              profile={profile}
              isGuest={!userId}
              theme={theme}
              tierLabel={tierLabel}
              examPlan={examPlan}
              attempts={attempts}
              missions={missions}
              onToggleMissionDone={(id) =>
                setMissions((prev) =>
                  prev.map((m) => (m.id === id ? { ...m, done: !m.done } : m)),
                )
              }
              onTriggerMission={(m) => {
                if (m.action === "sprint") startSprintSession();
                else if (m.action === "flashcards") {
                  setLabTool("flashcards");
                  setActiveView("lab");
                } else if (m.action === "roadmap") {
                  setProgresSeg("rencana");
                  setActiveView("stats");
                } else {
                  setLearnMode("modules");
                  setActiveView("learn");
                }
              }}
              onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              onOpenProfile={() => setActiveView("profile")}
              onOpenSearch={() => setSearchOpen(true)}
              onOpenTargetSettings={() => setTargetModalOpen(true)}
              onStartDailySprint={startSprintSession}
              onOpenModules={(topicId) => {
                if (topicId) {
                  setLearnTopicId(topicId);
                  setLastViewedTopicId(topicId);
                }
                setLearnMode("modules");
                setActiveView("learn");
              }}
              onOpenLesson={(trackSlug, lessonSlug) => {
                setLearnTrackSlug(trackSlug);
                setLearnLessonSlug(lessonSlug);
                setLearnMode("lesson");
                setActiveView("learn");
              }}
              onOpenLabTool={(tool) => {
                setLabTool(tool);
                setActiveView("lab");
              }}
              onOpenProgresSegment={(seg) => {
                setProgresSeg(seg);
                setActiveView("stats");
              }}
            />
          )}

          {activeView === "learn" && (
            <LearnScreen
              quotaStatus={quotaStatus}
              subMode={learnMode}
              activeTopicId={learnTopicId}
              activeTrackSlug={learnTrackSlug}
              activeLessonSlug={learnLessonSlug}
              onChangeSubMode={(mode, opts) => {
                setLearnMode(mode);
                if (opts?.topicId) setLearnTopicId(opts.topicId);
                if (opts?.trackSlug) setLearnTrackSlug(opts.trackSlug);
                if (opts?.lessonSlug) setLearnLessonSlug(opts.lessonSlug);
              }}
              onStartQuickDrill={startQuickDrillSession}
              onOpenQuizSetup={() => setQuizSetupOpen(true)}
              onOpenPaywall={(reason) => {
                setPaywallReason(reason);
                setPaywallOpen(true);
              }}
              onOpenAuth={() => setAuthModalOpen(true)}
            />
          )}

          {activeView === "assessment" && (
            <ExamHubScreen
              quotaStatus={quotaStatus}
              subMode={examMode}
              onChangeSubMode={setExamMode}
              onOpenLesson={(trackSlug, lessonSlug) => {
                setLearnTrackSlug(trackSlug);
                setLearnLessonSlug(lessonSlug);
                setLearnMode("lesson");
                setActiveView("learn");
              }}
              onRecordAttempt={(att) => {
                void recordAttempt(att);
              }}
              onOpenPaywall={(reason) => {
                setPaywallReason(reason);
                setPaywallOpen(true);
              }}
              onOpenAuth={() => setAuthModalOpen(true)}
            />
          )}

          {activeView === "stats" && (
            <ProgresScreen
              segment={progresSeg}
              onChangeSegment={setProgresSeg}
              attempts={attempts}
              profile={profile}
              onNavigateRoadmapTask={(tabId, opts) => {
                if (tabId === "flashcards" || tabId === "writing-pad" || tabId === "phonetics" || tabId === "matrices" || tabId === "collocations" || tabId === "vocabulary") {
                  setLabTool(tabId);
                  setActiveView("lab");
                } else if (tabId === "exam") {
                  setExamMode("hub");
                  setActiveView("assessment");
                } else {
                  if (opts?.topicId) setLearnTopicId(opts.topicId);
                  setLearnMode("modules");
                  setActiveView("learn");
                }
              }}
            />
          )}

          {activeView === "lab" && (
            <LanguageLabScreen activeTool={labTool} onSelectTool={setLabTool} />
          )}

          {activeView === "profile" && (
            <ProfileScreen
              profile={profile}
              isGuest={!userId}
              theme={theme}
              quizFontSize={quizFontSize}
              examPlan={examPlan}
              onBack={() => setActiveView("home")}
              onSetTheme={setTheme}
              onSetQuizFontSize={setQuizFontSize}
              onOpenTargetModal={() => setTargetModalOpen(true)}
              onOpenAuth={() => setAuthModalOpen(true)}
              onOpenPaywall={() => {
                setPaywallReason(undefined);
                setPaywallOpen(true);
              }}
              onSaveProfileDetails={async (updates) => {
                localStorage.setItem("upword_speech_dialect", updates.preferredDialect);
                const next = { ...profile, ...updates };
                setProfile(next);
                if (userId) {
                  const { error } = await supabase
                    .from("profiles")
                    .update({
                      name: updates.name,
                      english_goal: updates.englishGoal,
                      cefr_level: updates.cefrLevel,
                      target_band: updates.targetBand,
                      preferred_dialect: updates.preferredDialect,
                      updated_at: new Date().toISOString(),
                    })
                    .eq("id", userId);
                  if (error) throw error;
                }
              }}
              onUploadAvatar={async (file) => {
                if (!userId) return;
                const ext = file.name.split(".").pop() || "jpg";
                const path = `${userId}/avatar.${ext}`;
                const { error } = await supabase.storage
                  .from("avatars")
                  .upload(path, file, { upsert: true });
                if (error) throw error;
                const { data } = supabase.storage.from("avatars").getPublicUrl(path);
                const url = `${data.publicUrl}?t=${Date.now()}`;
                await supabase
                  .from("profiles")
                  .update({ avatar_url: url, updated_at: new Date().toISOString() })
                  .eq("id", userId);
                setProfile((prev) => ({ ...prev, avatar_url: url }));
              }}
              onRestorePurchases={async () => {
                const ent = await revenueCatService.restorePurchases(userId);
                if (ent.isPro) {
                  setProfile((prev) => ({
                    ...prev,
                    tier: ent.tier,
                    is_premium: true,
                    premium_expiry_date: ent.expiryDate,
                  }));
                  return true;
                }
                return false;
              }}
              onLogout={async () => {
                await signOutSupabase();
                await performSessionTeardown({ preserveTheme: true });
                setUserId(null);
                setIsGuest(false);
                setAttempts([]);
                setProfile(DEFAULT_PROFILE);
                setActiveView("home");
              }}
              onDeleteAccount={async () => {
                await deleteRemoteAccount();
                clearAllLocalUserSessionData({ preserveTheme: true });
                await performSessionTeardown({ preserveTheme: true });
                setUserId(null);
                setIsGuest(false);
                setAttempts([]);
                setProfile(DEFAULT_PROFILE);
                setActiveView("home");
              }}
            />
          )}

          {activeView === "quiz" && quizSession && (
            <QuizScreen
              session={quizSession}
              fontSize={quizFontSize}
              onBack={() => setActiveView("learn")}
              onFinish={handleFinishQuiz}
            />
          )}

          {activeView === "results" && quizResult && (
            <QuizResultsScreen
              result={quizResult}
              onRetry={() => {
                if (quizResult.isDailySprint) startSprintSession();
                else startQuickDrillSession();
              }}
              onClose={() => setActiveView("home")}
            />
          )}
        </Suspense>
      </main>

      {/* Floating 5-Tab Liquid Glass Bottom Dock */}
      {showTabbar && (
        <>
          <div className="tabbar-scrim" aria-hidden="true" />
          <nav
            className="glass tabbar"
            aria-label="Navigasi utama"
            style={{ "--i": Math.max(0, activeTabIndex) } as React.CSSProperties}
          >
            <span className="thumb" aria-hidden="true" />
            {tabs.map((t) => {
              const Icon = t.icon;
              const isOn = activeView === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  className={isOn ? "on" : undefined}
                  aria-label={t.label}
                  aria-current={isOn ? "page" : undefined}
                  onClick={() => handleSwitchTab(t.id)}
                >
                  <Icon className="nav-ico" />
                </button>
              );
            })}
          </nav>
        </>
      )}

      {/* Spotlight Search & Modals */}
      {searchOpen && (
        <Suspense fallback={null}>
          <SpotlightSearch
            isOpen={searchOpen}
            onClose={() => setSearchOpen(false)}
            onSelectTopic={(topicId) => {
              setLearnTopicId(topicId);
              setLearnMode("modules");
              setActiveView("learn");
            }}
            onNavigateTab={(tabId, opts) => {
              if (tabId === "roadmap") {
                setProgresSeg("rencana");
                setActiveView("stats");
              } else if (tabId === "matrices" || tabId === "writing-pad" || tabId === "flashcards") {
                setLabTool(tabId);
                setActiveView("lab");
              } else if (tabId === "exam") {
                setExamMode(opts?.examType === "toefl" ? "mock-toefl" : "blueprint");
                setActiveView("assessment");
              } else if (tabId === "tracks") {
                setLearnMode("tracks");
                setActiveView("learn");
              } else {
                if (opts?.topicId) setLearnTopicId(opts.topicId);
                setLearnMode("modules");
                setActiveView("learn");
              }
            }}
          />
        </Suspense>
      )}

      {authModalOpen && (
        <Suspense fallback={null}>
          <AuthSheetModal
            isOpen={authModalOpen}
            theme={theme}
            onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
            onClose={() => setAuthModalOpen(false)}
            onSuccess={() => setAuthModalOpen(false)}
            onContinueAsGuest={() => {
              localStorage.setItem(UPWORD_STORAGE_KEYS.guestMode, "true");
              setIsGuest(true);
              setAuthModalOpen(false);
            }}
          />
        </Suspense>
      )}

      {paywallOpen && (
        <Suspense fallback={null}>
          <PaywallSheetModal
            isOpen={paywallOpen}
            userId={userId}
            currentTier={profile.tier}
            quotaStatus={quotaStatus}
            quotaReason={paywallReason as undefined}
            onClose={() => setPaywallOpen(false)}
            onOpenAuth={() => {
              setPaywallOpen(false);
              setAuthModalOpen(true);
            }}
            onPurchaseCompleted={(tier, isPremium, expiryDate) => {
              setProfile((prev) => ({
                ...prev,
                tier,
                is_premium: isPremium,
                premium_expiry_date: expiryDate,
              }));
              setPaywallOpen(false);
            }}
          />
        </Suspense>
      )}

      {targetModalOpen && (
        <Suspense fallback={null}>
          <TargetSettingsSheet
            isOpen={targetModalOpen}
            englishGoal={profile.englishGoal}
            targetAccuracy={profile.target_accuracy}
            examPlan={examPlan}
            saving={savingTarget}
            onClose={() => setTargetModalOpen(false)}
            onSave={async (payload) => {
              setSavingTarget(true);
              try {
                const nextPlan: ExamPlan = {
                  ...examPlan,
                  examDate: payload.examDate,
                  dailyMinutesGoal: payload.dailyMinutesGoal,
                  weeklyGoal: payload.weeklyGoal,
                  reminderEnabled: payload.reminderEnabled,
                  reminderTime: payload.reminderTime,
                };
                setExamPlan(nextPlan);
                localStorage.setItem(UPWORD_STORAGE_KEYS.examPlan, JSON.stringify(nextPlan));

                setProfile((prev) => ({
                  ...prev,
                  englishGoal: payload.englishGoal,
                  target_accuracy: payload.targetAccuracy,
                }));

                if (userId) {
                  await supabase
                    .from("profiles")
                    .update({
                      english_goal: payload.englishGoal,
                      target_accuracy: payload.targetAccuracy,
                      updated_at: new Date().toISOString(),
                    })
                    .eq("id", userId);
                }

                await Promise.all([
                  syncDailyStudyReminder(
                    payload.reminderEnabled,
                    payload.reminderTime,
                    payload.englishGoal,
                  ),
                  syncSrsReviewNotification(
                    0,
                    payload.reminderEnabled,
                    payload.reminderTime,
                  ),
                ]);

                setTargetModalOpen(false);
              } finally {
                setSavingTarget(false);
              }
            }}
          />
        </Suspense>
      )}

      {quizSetupOpen && (
        <Suspense fallback={null}>
          <QuizSetupSheet
            source="exercise"
            preference={quizPref}
            onClose={() => setQuizSetupOpen(false)}
            onSave={(next) => {
              const updated = next || { questionLimit: 10, timeLimitMinutes: 10 };
              setQuizPref(updated);
              localStorage.setItem(UPWORD_STORAGE_KEYS.quizPreferences, JSON.stringify(updated));
              setQuizSetupOpen(false);
            }}
          />
        </Suspense>
      )}

      <UpwordToast />
      </div>
    </div>
  );
}

export default App;
