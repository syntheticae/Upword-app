import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Capacitor, registerPlugin } from "@capacitor/core";
import { Award, Compass, Home as HomeIcon, TrendingUp, Zap } from "lucide-react";
import type { User } from "@supabase/supabase-js";
import {
  CURRICULUM_MODULE_COUNT,
  RELOCATED_MODULE_TO_LESSON_SLUG,
  REQUIRED_CURRICULUM_ID_SET,
  ROADMAP_PHASES,
  normalizeActiveCompletedLessons,
  normalizeActiveCompletedTopics,
  resolveModuleId,
  sampleCurriculumQuestionsAsync,
  type RoadmapPhaseMeta,
} from "./data/curriculumMeta";
import { getLessonBySlug, getTrackBySlug } from "./data/tracks";
import {
  getAssessmentBatteryById,
  getExerciseTopicById,
  type AssessmentBatteryMeta,
  type ExerciseTopicMeta,
} from "./data/structured-exercises-meta";
import { progressRepository } from "./services/storage";
import { setPreferredDialect, stopTextToSpeech } from "./services/speech";
import { useAppStore } from "./stores/useAppStore";
import { UpwordToast } from "./components/ui/UpwordToast";
import { useToastStore } from "./stores/useToastStore";
import {
  consumeAuthCallback,
  deleteRemoteAccount,
  getSafeSession,
  initNativeAuthDeepLinkListener,
  isSupabaseConfigured,
  PASSWORD_RECOVERY_KEY,
  PASSWORD_RECOVERY_PENDING,
  readOfflineAuthUser,
  signOutSupabase,
  supabase,
  waitForAppleProfile,
} from "./lib/supabase";
import { revenueCatService } from "./lib/revenueCatService";
import {
  canStartMeteredSession,
  computeDailyQuotaStatus,
  formatTierBadge,
} from "./lib/tierAccess";
import {
  clearAllLocalUserSessionData,
  onboardedKeyForUser,
  performSessionTeardown,
  UPWORD_STORAGE_KEYS,
} from "./lib/sessionCleanup";
import {
  emitStudyVaultDirty,
  GUEST_VAULT_PENDING_KEY,
  pullStudyVault,
  pushStudyVaultNow,
  scheduleStudyVaultPush,
  setStudyVaultOwner,
  VAULT_DIRTY_EVENT,
} from "./lib/studyVaultSyncService";
import {
  getDueMistakes,
  getMistakeCount,
  MISTAKES_UPDATED_EVENT,
  recordMistakes,
  type ErrorTagId,
} from "./lib/mistakeBankService";
import {
  completeDailyMissionByAction,
  loadDailyMissions,
  MISSIONS_UPDATED_EVENT,
  toggleDailyMissionDone,
} from "./lib/dailyMissions";
import {
  clearQuizDraft,
  readQuizDraft,
  type UpwordQuizDraft,
} from "./lib/quizDraft";
import { scrollToTop, useScrollToTop } from "./lib/scroll";
import {
  enqueuePendingAttempt,
  flushPendingAttempts,
  loadCachedUserAttempts,
  loadPendingAttempts,
  mergeAttemptLists,
  saveCachedUserAttempts,
} from "./lib/offlineAttemptQueue";
import { addDaysLocalISO, toLocalISO } from "./lib/dateUtils";
import { buildWidgetSnapshot } from "./lib/widgetSnapshot";
import { listenForWidgetRoutes, publishWidgetSnapshot } from "./lib/widgetBridge";
import { syncDailyStudyReminder, syncSrsReviewNotification } from "./lib/notifications";
import { triggerSelectionHaptic, triggerSuccessHaptic } from "./lib/haptics";
import { maybeRequestReviewForMilestone } from "./lib/reviewPrompt";
import type { LearnSubMode } from "./screens/LearnScreen";
import type { DiagnosticGoalUpdate, ExamSubMode } from "./screens/ExamHubScreen";
import type { LabToolId } from "./screens/LanguageLabScreen";
import type { UpwordQuizPreference } from "./components/QuizSetupSheet";
import type { RoadmapTargetId, RoadmapTask } from "./types/roadmap";
import type {
  ActiveView,
  AttemptRecord,
  ExamPlan,
  LearnSegment,
  NavigationOrigin,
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
  return {
    examDate: addDaysLocalISO(45),
    examStartDate: toLocalISO(),
    dailyMinutesGoal: 25,
    weeklyGoal: 5,
    reminderTime: "07:00",
    reminderEnabled: true,
  };
}

function mapGoalToDefaults(englishGoal: string): {
  targetBand: string;
  roadmapTarget: RoadmapTargetId;
} {
  const low = englishGoal.toLowerCase();
  if (low.includes("toefl")) {
    return { targetBand: "Skor 100+", roadmapTarget: "toefl-60" };
  }
  if (low.includes("writing")) {
    return { targetBand: "Band 7.5", roadmapTarget: "academic-writing-30" };
  }
  if (low.includes("ielts")) {
    return { targetBand: "Band 7.5", roadmapTarget: "ielts-60" };
  }
  return { targetBand: "CEFR C1", roadmapTarget: "foundation-30" };
}

async function compressAvatarImage(
  file: File,
  maxDim = 512,
  quality = 0.85,
): Promise<{ blob: Blob; ext: string; contentType: string }> {
  if (typeof document === "undefined" || typeof URL === "undefined") {
    return { blob: file, ext: "jpg", contentType: file.type || "image/jpeg" };
  }
  let objectUrl = "";
  try {
    objectUrl = URL.createObjectURL(file);
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = reject;
      el.src = objectUrl;
    });
    const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
    const targetW = Math.max(1, Math.round((img.width || 1) * scale));
    const targetH = Math.max(1, Math.round((img.height || 1) * scale));
    const canvas = document.createElement("canvas");
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext("2d");
    if (!ctx) return { blob: file, ext: "jpg", contentType: "image/jpeg" };
    ctx.drawImage(img, 0, 0, targetW, targetH);
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), "image/jpeg", quality),
    );
    if (!blob) return { blob: file, ext: "jpg", contentType: "image/jpeg" };
    return { blob, ext: "jpg", contentType: "image/jpeg" };
  } catch {
    return { blob: file, ext: "jpg", contentType: file.type || "image/jpeg" };
  } finally {
    if (objectUrl) {
      try {
        URL.revokeObjectURL(objectUrl);
      } catch {
        // ignore
      }
    }
  }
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
  const [recoveryUserId, setRecoveryUserId] = useState<string | null>(() => {
    const stored = localStorage.getItem(PASSWORD_RECOVERY_KEY);
    if (stored === PASSWORD_RECOVERY_PENDING) {
      localStorage.removeItem(PASSWORD_RECOVERY_KEY);
      return null;
    }
    return stored;
  });
  const [authCallbackPending, setAuthCallbackPending] = useState(false);
  const [authCallbackError, setAuthCallbackError] = useState<string | null>(null);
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
  const [returnOrigin, setReturnOrigin] = useState<NavigationOrigin | null>(null);
  const [quizOriginView, setQuizOriginView] = useState<TabId>("home");
  const [learnSegment, setLearnSegment] = useState<LearnSegment>("roadmap");
  const [learnMode, setLearnMode] = useState<LearnSubMode>("hub");
  const [learnTopicId, setLearnTopicId] = useState<string | undefined>(undefined);
  const [learnTrackSlug, setLearnTrackSlug] = useState<string | undefined>(undefined);
  const [learnLessonSlug, setLearnLessonSlug] = useState<string | undefined>(undefined);
  const [examMode, setExamMode] = useState<ExamSubMode>("hub");
  const [labTool, setLabTool] = useState<LabToolId>("hub");
  const [flashcardsInitialTab, setFlashcardsInitialTab] = useState<
    "sprint" | "quiz" | "catalog" | "level-test"
  >("sprint");
  const [flashcardsInitialDeck, setFlashcardsInitialDeck] = useState<"oxford" | "ielts">("oxford");
  const [gradedPassageId, setGradedPassageId] = useState<string | undefined>(undefined);
  const [vaultErrorTag, setVaultErrorTag] = useState<ErrorTagId | null>(null);
  const [dueMistakeCount, setDueMistakeCount] = useState<number>(() => getDueMistakes().length);

  const [quizSession, setQuizSession] = useState<QuizSessionConfig | null>(null);
  const [activeDraft, setActiveDraft] = useState<UpwordQuizDraft | null>(null);
  const [pendingDraft, setPendingDraft] = useState<UpwordQuizDraft | null>(() =>
    readQuizDraft("guest"),
  );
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

  const [missions, setMissions] = useState<SmartDailyMission[]>(() => loadDailyMissions());
  const [activeCompletedTopics, setActiveCompletedTopics] = useState<string[]>([]);
  const [activeCompletedLessons, setActiveCompletedLessons] = useState<string[]>([]);
  const [widgetTick, setWidgetTick] = useState(0);

  const setLastViewedTopicId = useAppStore((s) => s.setLastViewedTopicId);
  const activeAuthUser = useRef<string | null>(null);
  const ownerId = userId || "guest";

  useScrollToTop([
    activeView,
    learnMode,
    learnSegment,
    learnTopicId,
    learnTrackSlug,
    learnLessonSlug,
    labTool,
    examMode,
    quizSession,
    quizResult,
    needsOnboarding,
  ]);

  // Refresh pending draft whenever owner or view returns to home
  useEffect(() => {
    if (activeView === "home") {
      setPendingDraft(readQuizDraft(ownerId));
    }
  }, [activeView, ownerId]);

  // Listen to cross-studio mission, mistake & vault progress events (non-destructive normalization)
  useEffect(() => {
    let active = true;
    const syncNormalizedProgress = () => {
      void progressRepository.getProgress().then((progress) => {
        if (!active) return;
        setActiveCompletedTopics(normalizeActiveCompletedTopics(progress.completedTopics));
        setActiveCompletedLessons(
          normalizeActiveCompletedLessons(progress.completedLessons, progress.completedTopics),
        );
      });
    };
    const syncMissions = () => {
      setMissions(loadDailyMissions());
      setWidgetTick((t) => t + 1);
    };
    const syncMistakes = () => {
      setDueMistakeCount(getDueMistakes().length);
      setWidgetTick((t) => t + 1);
    };
    const syncVault = () => {
      syncNormalizedProgress();
      setWidgetTick((t) => t + 1);
    };
    setDueMistakeCount(getDueMistakes().length);
    syncNormalizedProgress();
    window.addEventListener(MISSIONS_UPDATED_EVENT, syncMissions);
    window.addEventListener(MISTAKES_UPDATED_EVENT, syncMistakes);
    window.addEventListener(VAULT_DIRTY_EVENT, syncVault);
    return () => {
      active = false;
      window.removeEventListener(MISSIONS_UPDATED_EVENT, syncMissions);
      window.removeEventListener(MISTAKES_UPDATED_EVENT, syncMistakes);
      window.removeEventListener(VAULT_DIRTY_EVENT, syncVault);
    };
  }, [authReady, userId, isGuest, activeView, learnMode, widgetTick]);

  // Sync theme & quiz font DOM attributes (+ native iOS window/WKWebView appearance & edge gradient guard)
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    localStorage.setItem(UPWORD_STORAGE_KEYS.theme, theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#09090b" : "#f4f4f6");
    if (Capacitor.isNativePlatform()) {
      const appearance = registerPlugin<{ setTheme(opts: { dark: boolean }): Promise<void> }>("UpwordAppearance");
      void appearance.setTheme({ dark: theme === "dark" }).catch(() => {});
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("data-quiz-font", quizFontSize);
    localStorage.setItem(UPWORD_STORAGE_KEYS.quizFontSize, quizFontSize);
  }, [quizFontSize]);

  // Track iOS WKWebView visualViewport (height + pan offsetTop) so bottom sheets stay
  // pinned flush above the software keyboard without top clipping or bottom scrim gaps
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const root = document.documentElement;

    const scrollFocusedFieldInsideSheet = () => {
      const active = document.activeElement;
      if (
        !(active instanceof HTMLElement) ||
        (active.tagName !== "INPUT" && active.tagName !== "TEXTAREA")
      ) {
        return;
      }
      const sheet = active.closest(".sheet");
      if (!(sheet instanceof HTMLElement)) return;
      const sheetRect = sheet.getBoundingClientRect();
      const fieldRect = active.getBoundingClientRect();
      const pad = 20;
      if (fieldRect.bottom > sheetRect.bottom - pad) {
        sheet.scrollTop += fieldRect.bottom - sheetRect.bottom + pad;
      } else if (fieldRect.top < sheetRect.top + pad) {
        sheet.scrollTop -= sheetRect.top + pad - fieldRect.top;
      }
    };

    const syncViewport = () => {
      const vvHeight = Math.max(0, Math.round(vv.height));
      const vvTop = Math.max(0, Math.round(vv.offsetTop));
      const keyboardInset = Math.max(0, Math.round(window.innerHeight - vvHeight - vvTop));
      const isKeyboardOpen = window.innerHeight - vvHeight > 100;

      root.style.setProperty("--vv-top", `${vvTop}px`);
      root.style.setProperty("--vv-height", `${vvHeight}px`);
      root.style.setProperty("--vv-keyboard-inset", `${keyboardInset}px`);
      root.style.setProperty("--keyboard-viewport-height", `${vvHeight}px`);
      root.toggleAttribute("data-keyboard-open", isKeyboardOpen);

      if (isKeyboardOpen) {
        window.setTimeout(scrollFocusedFieldInsideSheet, 60);
      }
    };

    const onFocusOut = () => {
      window.setTimeout(syncViewport, 120);
    };

    syncViewport();
    vv.addEventListener("resize", syncViewport);
    vv.addEventListener("scroll", syncViewport);
    window.addEventListener("focusout", onFocusOut);
    return () => {
      vv.removeEventListener("resize", syncViewport);
      vv.removeEventListener("scroll", syncViewport);
      window.removeEventListener("focusout", onFocusOut);
      root.removeAttribute("data-keyboard-open");
      root.style.removeProperty("--vv-top");
      root.style.removeProperty("--vv-height");
      root.style.removeProperty("--vv-keyboard-inset");
    };
  }, []);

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
    const isCurrentUser = () => activeAuthUser.current === uid;
    if (!isCurrentUser()) return;
    const previousOwner = localStorage.getItem(UPWORD_STORAGE_KEYS.studyOwner);
    if (previousOwner && previousOwner !== uid && previousOwner !== "guest") {
      clearAllLocalUserSessionData({ preserveTheme: true, preserveAuthSession: true });
      setAttempts([]);
      setProfile(DEFAULT_PROFILE);
      setExamPlan(defaultExamPlan());
      setMissions(loadDailyMissions());
    }
    localStorage.setItem(UPWORD_STORAGE_KEYS.studyOwner, uid);
    localStorage.setItem("upword_last_uid", uid);
    if (previousOwner === "guest") localStorage.setItem(GUEST_VAULT_PENDING_KEY, uid);

    setUserId(uid);
    setIsGuest(false);
    localStorage.removeItem(UPWORD_STORAGE_KEYS.guestMode);
    setStudyVaultOwner(uid);

    const onboardKey = onboardedKeyForUser(uid);
    const localOnboarded = localStorage.getItem(onboardKey) === "1";
    setNeedsOnboarding(!localOnboarded);

    // Immediately show cached attempts while network fetches
    const cached = loadCachedUserAttempts(uid);
    const pending = loadPendingAttempts(uid);
    if (cached.length > 0 || pending.length > 0) {
      setAttempts(mergeAttemptLists(pending, cached));
    }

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
      if (!isCurrentUser()) return;

      const remoteAttempts = Array.isArray(attemptRows) ? (attemptRows as AttemptRecord[]) : [];
      const mergedAttempts = mergeAttemptLists(pending, remoteAttempts, cached);
      setAttempts(mergedAttempts);
      saveCachedUserAttempts(uid, mergedAttempts);

      if (pending.length > 0) {
        void flushPendingAttempts(uid);
      }

      if (row) {
        const dialect = row.preferred_dialect === "en-GB" ? "en-GB" : "en-US";
        const mapped: ProfileRecord = {
          id: uid,
          name: (row.name && row.name !== "Learner" ? row.name as string : metaName) || "Pembelajar Upword",
          email: (row.email as string) || email || "",
          avatar_url: (row.avatar_url as string | undefined) || undefined,
          englishGoal: (row.english_goal as string) || "IELTS Academic",
          cefrLevel: (row.cefr_level as string) || "B1",
          targetBand: (row.target_band as string) || "Band 7.5",
          target_accuracy: Number(row.target_accuracy) || 80,
          preferredDialect: dialect,
          tier: (row.tier as string) || "Starter",
          is_premium: Boolean(row.is_premium),
          premium_expiry_date: (row.premium_expiry_date as string | null) || null,
        };
        setProfile(mapped);
        setPreferredDialect(dialect);

        const isRemoteOnboarded =
          Boolean((row as Record<string, unknown>).onboarded) ||
          remoteAttempts.length > 0 ||
          localOnboarded;
        if (isRemoteOnboarded) {
          localStorage.setItem(onboardKey, "1");
          setNeedsOnboarding(false);
        } else {
          setNeedsOnboarding(true);
        }
      } else {
        setProfile({
          ...DEFAULT_PROFILE,
          id: uid,
          email: email || "",
          name: metaName || "Pembelajar Upword",
        });
      }

      const pulled = await pullStudyVault(uid);
      if (!isCurrentUser()) return;
      progressRepository.clearCache();
      if (pulled?.examPlan && typeof pulled.examPlan.examDate === "string") {
        setExamPlan((prev) => ({ ...prev, ...pulled.examPlan }));
      }
      setWidgetTick((t) => t + 1);
      if (localStorage.getItem(GUEST_VAULT_PENDING_KEY) === uid && pulled) scheduleStudyVaultPush(uid);

      await revenueCatService.initialize(uid);
      const ent = await revenueCatService.checkActiveProStatus();
      if (ent.isPro && isCurrentUser()) {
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

  useEffect(() => {
    if (!isSupabaseConfigured) { setAuthReady(true); return; }
    let disposed = false;
    let booting = true;
    let callback: Promise<void> | undefined;

    const enterRecovery = (uid: string) => {
      localStorage.setItem(PASSWORD_RECOVERY_KEY, uid);
      setRecoveryUserId(uid);
      setAuthModalOpen(false);
      setStudyVaultOwner(null);
      setUserId(null);
      activeAuthUser.current = null;
    };

    const hydrate = async (user: User) => {
      if (disposed || activeAuthUser.current === user.id) return;
      activeAuthUser.current = user.id;
      const apple = await waitForAppleProfile();
      if (apple?.user?.id === user.id) user = apple.user;
      if (disposed || activeAuthUser.current !== user.id) return;
      await hydrateAuthenticatedUser(user.id, user.email, user.user_metadata?.name || user.user_metadata?.full_name);
    };

    const onCallback = (url: URL) => {
      if (disposed || callback) return;
      setAuthCallbackPending(true);
      setAuthCallbackError(null);
      callback = consumeAuthCallback(url).then(async ({ user, recovery }) => {
        if (disposed) return;
        if (recovery) enterRecovery(user.id);
        else await hydrate(user);
      }).catch(() => {
        if (!disposed) setAuthCallbackError("Tautan autentikasi gagal atau kedaluwarsa. Buka kembali email atau minta tautan baru.");
      }).finally(() => {
        callback = undefined;
        if (!disposed) setAuthCallbackPending(false);
      });
    };
    const listener = Promise.resolve()
      .then(() => disposed ? undefined : initNativeAuthDeepLinkListener(onCallback))
      .catch(() => undefined);

    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      const user = session?.user;
      if (event === "SIGNED_OUT") {
        activeAuthUser.current = null;
        setStudyVaultOwner(null);
        localStorage.removeItem(PASSWORD_RECOVERY_KEY);
        setRecoveryUserId(null);
        setUserId(null);
        setAttempts([]);
        setProfile(DEFAULT_PROFILE);
        return;
      }
      if (!user) return;
      const recoveryVal = localStorage.getItem(PASSWORD_RECOVERY_KEY);
      if (event === "PASSWORD_RECOVERY" || recoveryVal === PASSWORD_RECOVERY_PENDING || recoveryVal === user.id) {
        enterRecovery(user.id);
        return;
      }
      if (event === "USER_UPDATED" && user.user_metadata?.name && activeAuthUser.current === user.id) {
        setProfile((profile) => profile.id === user.id && profile.name === "Pembelajar Upword"
          ? { ...profile, name: user.user_metadata.name } : profile);
      }
      if (!booting && !callback && event === "SIGNED_IN") {
        localStorage.removeItem(PASSWORD_RECOVERY_KEY);
        setRecoveryUserId(null);
        window.setTimeout(() => void hydrate(user), 0);
      }
    });

    void (async () => {
      await listener;
      await callback;
      if (disposed) return;
      const { user } = await getSafeSession();
      if (disposed) return;
      const active = user || readOfflineAuthUser(localStorage.getItem("upword_last_uid") || undefined);
      if (!active || localStorage.getItem(PASSWORD_RECOVERY_KEY) !== active.id) {
        localStorage.removeItem(PASSWORD_RECOVERY_KEY);
        setRecoveryUserId(null);
      }
      if (active && localStorage.getItem(PASSWORD_RECOVERY_KEY) !== active.id) {
        await hydrate(active);
      } else if (!active && localStorage.getItem(UPWORD_STORAGE_KEYS.guestMode) === "true") {
        localStorage.setItem(UPWORD_STORAGE_KEYS.studyOwner, "guest");
        setIsGuest(true);
        setNeedsOnboarding(localStorage.getItem(onboardedKeyForUser("guest")) !== "1");
      }
      booting = false;
      if (!disposed) setAuthReady(true);
    })();

    return () => {
      disposed = true;
      activeAuthUser.current = null;
      sub.subscription.unsubscribe();
      void listener.then((handle) => handle?.remove());
    };
  }, [hydrateAuthenticatedUser]);

  // Cloud vault sync triggers + online/background flush
  useEffect(() => {
    if (!userId) return;
    const onDirty = () => scheduleStudyVaultPush(userId);
    const onOnline = () => {
      void flushPendingAttempts(userId);
      void pushStudyVaultNow(userId);
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        void pushStudyVaultNow(userId);
      }
    };
    window.addEventListener(VAULT_DIRTY_EVENT, onDirty);
    window.addEventListener("online", onOnline);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener(VAULT_DIRTY_EVENT, onDirty);
      window.removeEventListener("online", onOnline);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [userId]);

  const applyProEntitlement = useCallback(
    (tier: string, isPremium: boolean, expiryDate: string | null) => {
      setProfile((prev) => {
        const next: ProfileRecord = {
          ...prev,
          tier,
          is_premium: isPremium,
          premium_expiry_date: expiryDate,
        };
        if (!userId) {
          localStorage.setItem(UPWORD_STORAGE_KEYS.guestProfile, JSON.stringify(next));
        }
        return next;
      });
    },
    [userId],
  );

  // Sync StoreKit / RevenueCat Pro entitlement for Guest Mode sessions on native iOS
  useEffect(() => {
    if (!authReady || userId || !isGuest) return;
    let active = true;
    void (async () => {
      const ok = await revenueCatService.initialize(null);
      if (!ok || !active) return;
      const ent = await revenueCatService.checkActiveProStatus();
      if (!active || !ent.isPro) return;
      applyProEntitlement("Pro", true, ent.expiryDate);
    })();
    return () => {
      active = false;
    };
  }, [applyProEntitlement, authReady, isGuest, userId]);

  // Publish WidgetKit snapshot ONLY after authReady so cold boot never clobbers cloud progress
  useEffect(() => {
    if (!authReady || (!userId && !isGuest)) return;
    let active = true;
    progressRepository.getProgress().then((progress) => {
      if (!active) return;
      const doneMissions = missions.filter((m) => m.done).length;
      const mistakes = getMistakeCount();
      const activeTopics = normalizeActiveCompletedTopics(progress.completedTopics);
      const requiredModulesDone = activeTopics.filter((id) =>
        REQUIRED_CURRICULUM_ID_SET.has(id),
      ).length;
      const snapshot = buildWidgetSnapshot({
        now: new Date(),
        examPlan,
        attempts,
        targetAccuracy: profile.target_accuracy,
        missionsDone: doneMissions,
        missionsTotal: missions.length,
        modulesDone: requiredModulesDone,
        modulesTotal: CURRICULUM_MODULE_COUNT,
        mistakeCount: mistakes,
      });
      void publishWidgetSnapshot(snapshot);
    });
    return () => {
      active = false;
    };
  }, [authReady, userId, isGuest, attempts, examPlan, missions, profile.target_accuracy, widgetTick]);

  const startSprintSession = useCallback(async () => {
    void triggerSelectionHaptic();
    const questions = await sampleCurriculumQuestionsAsync(5, profile.cefrLevel);
    setQuizOriginView(
      activeView === "home" || activeView === "learn" || activeView === "lab" || activeView === "assessment" || activeView === "stats"
        ? activeView
        : "home",
    );
    setActiveDraft(null);
    setQuizSession({
      source: "sprint",
      category: "Sprint Grammar & Akademis",
      title: "Sprint 5 Soal Kilat",
      questions,
      timeLimitMinutes: 4,
      isDailySprint: true,
    });
    setActiveView("quiz");
  }, [activeView, profile.cefrLevel]);

  // Deep link route listener from iOS WidgetKit
  useEffect(() => {
    return listenForWidgetRoutes((route) => {
      setReturnOrigin(null);
      if (route === "stats") {
        setActiveView("stats");
      } else if (route === "roadmap") {
        setLearnSegment("roadmap");
        setLearnMode("hub");
        setActiveView("learn");
      } else if (route === "mistakes") {
        setVaultErrorTag(null);
        setLabTool("vault");
        setActiveView("lab");
      } else if (route === "learn") {
        setLearnSegment("roadmap");
        setLearnMode("hub");
        setActiveView("learn");
      } else if (route === "assessment") {
        setExamMode("hub");
        setActiveView("assessment");
      } else if (route === "sprint") {
        void startSprintSession();
      } else {
        setActiveView("home");
      }
    });
  }, [startSprintSession]);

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

  const guardMeteredSession = useCallback(
    (kind: "exercise" | "assessment", onAllowed: () => void) => {
      const gate = canStartMeteredSession(quotaStatus, kind);
      if (!gate.allowed) {
        if (quotaStatus.isGuest) {
          setAuthModalOpen(true);
        } else {
          setPaywallReason(gate.reason);
          setPaywallOpen(true);
        }
        return;
      }
      onAllowed();
    },
    [quotaStatus],
  );

  const recordAttempt = useCallback(
    async (payload: Omit<AttemptRecord, "id" | "created_at">) => {
      const record: AttemptRecord = {
        ...payload,
        id:
          typeof crypto !== "undefined" && "randomUUID" in crypto
            ? crypto.randomUUID()
            : `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        user_id: userId || undefined,
        created_at: new Date().toISOString(),
      };

      setAttempts((prev) => {
        const next = mergeAttemptLists([record], prev);
        if (!userId) {
          localStorage.setItem(UPWORD_STORAGE_KEYS.guestAttempts, JSON.stringify(next));
        } else {
          saveCachedUserAttempts(userId, next);
        }
        return next;
      });

      if (userId) {
        try {
          const { error } = await supabase.from("user_attempts").insert({
            user_id: userId,
            attempt_type: payload.attempt_type,
            subject_category: payload.subject_category,
            score: payload.score,
            total_questions: payload.total_questions,
            correct_answers: payload.correct_answers,
            time_taken_seconds: payload.time_taken_seconds,
            band_or_cefr: payload.band_or_cefr ?? null,
          });
          if (error) {
            enqueuePendingAttempt(userId, record);
          }
        } catch {
          enqueuePendingAttempt(userId, record);
        }
      }

      if (payload.score >= profile.target_accuracy) {
        void maybeRequestReviewForMilestone("passed_target", attempts.length + 1);
      }
    },
    [userId, profile.target_accuracy, attempts.length],
  );

  const startQuickDrillSession = useCallback(() => {
    guardMeteredSession("exercise", () => {
      void (async () => {
        void triggerSelectionHaptic();
        const questions = await sampleCurriculumQuestionsAsync(
          quizPref.questionLimit,
          profile.cefrLevel,
        );
        setQuizOriginView(
          activeView === "home" || activeView === "learn" || activeView === "lab" || activeView === "assessment" || activeView === "stats"
            ? activeView
            : "lab",
        );
        setActiveDraft(null);
        setQuizSession({
          source: "exercise",
          category: "Latihan Tata Bahasa",
          title: `Drill ${quizPref.questionLimit} Soal Terukur`,
          questions,
          timeLimitMinutes: quizPref.timeLimitMinutes,
        });
        setActiveView("quiz");
      })();
    });
  }, [activeView, guardMeteredSession, profile.cefrLevel, quizPref.questionLimit, quizPref.timeLimitMinutes]);

  const startTopicExerciseSession = useCallback(
    (topic: ExerciseTopicMeta, options?: { count?: number; timed?: boolean }) => {
      guardMeteredSession("exercise", () => {
        void (async () => {
          void triggerSelectionHaptic();
          const { buildTopicExerciseQuestionsAsync } = await import(
            "./data/structured-exercises-bank"
          );
          const requestedCount = options?.count ?? topic.defaultQuestionCount;
          const isTimed = options?.timed ?? true;
          const questions = await buildTopicExerciseQuestionsAsync(topic.id, requestedCount);
          const scaledMinutes = isTimed
            ? Math.max(
                5,
                Math.round(
                  (topic.recommendedMinutes * Math.max(1, questions.length)) /
                    topic.defaultQuestionCount,
                ),
              )
            : 0;
          setQuizOriginView(
            activeView === "home" ||
              activeView === "learn" ||
              activeView === "lab" ||
              activeView === "assessment" ||
              activeView === "stats"
              ? activeView
              : "lab",
          );
          setActiveDraft(null);
          setQuizSession({
            source: "exercise",
            category: `${topic.id} | ${topic.title}`,
            title: `${topic.code}. ${topic.shortTitle}`,
            questions,
            timeLimitMinutes: scaledMinutes,
            topicId: topic.id,
          });
          setActiveView("quiz");
        })();
      });
    },
    [activeView, guardMeteredSession],
  );

  const startAssessmentBatterySession = useCallback(
    (battery: AssessmentBatteryMeta) => {
      guardMeteredSession("assessment", () => {
        void (async () => {
          void triggerSelectionHaptic();
          const { buildAssessmentBatteryQuestionsAsync } = await import(
            "./data/structured-exercises-bank"
          );
          const questions = await buildAssessmentBatteryQuestionsAsync(
            battery.id,
            battery.questionCount,
          );
          setQuizOriginView("assessment");
          setActiveDraft(null);
          setQuizSession({
            source: "assessment",
            category: `${battery.code} | ${battery.title}`,
            title: battery.title,
            questions,
            timeLimitMinutes: battery.timeLimitMinutes,
            batteryId: battery.id,
            passingScore: battery.passingScore,
          });
          setActiveView("quiz");
        })();
      });
    },
    [guardMeteredSession],
  );

  const startPhasePreTestSession = useCallback(async (phase: RoadmapPhaseMeta) => {
    void triggerSelectionHaptic();
    const requiredIds = phase.moduleIds.filter((id) => REQUIRED_CURRICULUM_ID_SET.has(id));
    const requiredSet = new Set(requiredIds);
    const { UPWORD_CURRICULUM } = await import("./data/upword-curriculum");

    const shuffle = <T,>(arr: T[]): T[] => {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    };

    const primaryPick: QuizQuestionItem[] = [];
    const overflowPool: QuizQuestionItem[] = [];

    for (const mod of UPWORD_CURRICULUM) {
      if (!requiredSet.has(mod.id)) continue;
      const modQuestions: QuizQuestionItem[] = (mod.questions || []).map((q) => ({
        id: q.id,
        question: q.question,
        options: q.options,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
        category: mod.title,
        topicId: mod.id,
        ...(q.errorTag ? { errorTag: q.errorTag } : {}),
      }));
      const shuffledMod = shuffle(modQuestions);
      if (shuffledMod.length > 0) {
        primaryPick.push(shuffledMod[0]);
        overflowPool.push(...shuffledMod.slice(1));
      }
    }

    const targetCount = 10;
    const sampled = [...shuffle(primaryPick), ...shuffle(overflowPool)].slice(0, targetCount);
    if (sampled.length === 0) return;

    setQuizOriginView("learn");
    setActiveDraft(null);
    setQuizSession({
      source: "diagnostic",
      category: `Pre-Test Fase ${phase.phaseNumber} (${phase.cefr})`,
      title: `Pre-Test Lewati Fase ${phase.cefr}`,
      questions: sampled,
      timeLimitMinutes: 8,
      isPhasePreTest: true,
      passingScore: 80,
      phasePreTestNumber: phase.phaseNumber,
      phasePreTestCefr: phase.cefr,
      phasePreTestModuleIds: requiredIds,
    });
    setActiveView("quiz");
  }, []);

  const handleFinishQuiz = async (result: QuizResultPayload) => {
    void triggerSuccessHaptic();
    setQuizResult(result);
    setActiveDraft(null);
    setPendingDraft(null);
    setActiveView("results");

    if (result.wrongItems.length > 0) {
      recordMistakes(
        result.wrongItems.map((wrong) => ({
          id: wrong.id,
          sourceType: result.isDiagnostic || result.isPhasePreTest ? "diagnostic" : "quiz",
          question: wrong.question,
          options: wrong.options,
          correctAnswer: wrong.correctAnswer,
          userAnswer: wrong.userAnswer,
          explanation: wrong.explanation,
          ruleCategory: wrong.category || result.category,
          errorTag: wrong.errorTag,
          moduleId: wrong.topicId || result.topicId,
        })),
      );
    }

    if (result.isPhasePreTest && result.phasePreTestPassed && result.phasePreTestModuleIds?.length) {
      const updated = await progressRepository.markTopicsCompleteBatch(result.phasePreTestModuleIds);
      setActiveCompletedTopics(normalizeActiveCompletedTopics(updated.completedTopics));
      setWidgetTick((t) => t + 1);
      useToastStore.getState().addToast({
        type: "success",
        message: `Fase ${result.phasePreTestCefr || ""} berhasil dilewati! ${result.phasePreTestModuleIds.length} modul wajib ditandai selesai.`,
      });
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
      setMissions(completeDailyMissionByAction("sprint"));
    }
    void progressRepository.syncExternalRoadmapActivity({ practiceDone: true });
  };

  const captureCurrentOrigin = useCallback((): NavigationOrigin => ({
    view: activeView,
    learnSegment,
    learnMode,
    labTool,
    examMode,
  }), [activeView, examMode, labTool, learnMode, learnSegment]);

  const navigateWithOrigin = useCallback(
    (navigateFn: () => void) => {
      setReturnOrigin(captureCurrentOrigin());
      navigateFn();
    },
    [captureCurrentOrigin],
  );

  const handlePopSubView = useCallback(
    (fallback: () => void) => {
      stopTextToSpeech();
      if (returnOrigin) {
        const origin = returnOrigin;
        setReturnOrigin(null);
        if (origin.learnSegment) setLearnSegment(origin.learnSegment);
        setLearnMode(origin.learnMode ?? "hub");
        setLabTool((origin.labTool as LabToolId) ?? "hub");
        setExamMode(origin.examMode ?? "hub");
        setActiveView(origin.view);
      } else {
        fallback();
      }
    },
    [returnOrigin],
  );

  const openModuleOrRelocatedLesson = useCallback(
    (topicId?: string) => {
      if (topicId) {
        const relocatedSlug = RELOCATED_MODULE_TO_LESSON_SLUG[topicId];
        if (relocatedSlug) {
          setLearnTrackSlug("pronunciation-speaking");
          setLearnLessonSlug(relocatedSlug);
          setLearnMode("lesson");
          setActiveView("learn");
          return;
        }
        const resolvedId = resolveModuleId(topicId);
        setLearnTopicId(resolvedId);
        setLastViewedTopicId(resolvedId);
      } else {
        const storedLast = useAppStore.getState().lastViewedTopicId;
        if (storedLast && RELOCATED_MODULE_TO_LESSON_SLUG[storedLast]) {
          const defaultModId = resolveModuleId(undefined);
          setLearnTopicId(defaultModId);
          setLastViewedTopicId(defaultModId);
        }
      }
      setLearnMode("modules");
      setActiveView("learn");
    },
    [setLastViewedTopicId],
  );

  const openTrackOrLesson = useCallback((trackSlug?: string, lessonSlug?: string) => {
    if (trackSlug && lessonSlug) {
      const resolved = getLessonBySlug(trackSlug, lessonSlug);
      const canonicalTrack =
        resolved?.track.slug || getTrackBySlug(trackSlug)?.slug || trackSlug;
      const canonicalLesson = resolved?.lesson.slug || lessonSlug;
      setLearnTrackSlug(canonicalTrack);
      setLearnLessonSlug(canonicalLesson);
      setLearnMode("lesson");
      setActiveView("learn");
      return;
    }
    if (trackSlug) {
      const resolvedTrack = getTrackBySlug(trackSlug);
      setLearnTrackSlug(resolvedTrack ? resolvedTrack.slug : trackSlug);
    }
    setLearnSegment("tracks");
    setLearnMode("hub");
    setActiveView("learn");
  }, []);

  const handleNavigateRoadmapTask = useCallback(
    (tabId: string, opts?: RoadmapTask["targetOptions"]) => {
      navigateWithOrigin(() => {
        if (
          tabId === "flashcards" ||
          tabId === "writing-pad" ||
          tabId === "phonetics" ||
          tabId === "listening" ||
          tabId === "speaking" ||
          tabId === "exercises" ||
          tabId === "graded-reading" ||
          tabId === "syntax" ||
          tabId === "matrices" ||
          tabId === "collocations" ||
          tabId === "vocabulary" ||
          tabId === "vault"
        ) {
          setLabTool(tabId as LabToolId);
          setActiveView("lab");
        } else if (tabId === "tracks") {
          openTrackOrLesson(opts?.trackSlug, opts?.lessonSlug);
        } else if (tabId === "practice") {
          setLabTool(opts?.subMode === "ielts" ? "ielts" : "doctor");
          setActiveView("lab");
        } else if (tabId === "exam") {
          setExamMode("hub");
          setActiveView("assessment");
        } else {
          openModuleOrRelocatedLesson(opts?.topicId);
        }
      });
    },
    [navigateWithOrigin, openModuleOrRelocatedLesson, openTrackOrLesson],
  );

  const handleSwitchTab = (tab: TabId) => {
    void triggerSelectionHaptic();
    stopTextToSpeech();
    setReturnOrigin(null);
    if (activeView === tab) {
      // Standard iOS UITabBarController convention: tapping active tab pops to root hub
      if (tab === "learn") setLearnMode("hub");
      else if (tab === "assessment") setExamMode("hub");
      else if (tab === "lab") setLabTool("hub");
    } else {
      if (tab === "learn") setLearnMode("hub");
      else if (tab === "assessment") setExamMode("hub");
      else if (tab === "lab") setLabTool("hub");
      setActiveView(tab);
    }
    scrollToTop();
  };

  const handleCalibrateCefr = useCallback(
    async (newCefr: string) => {
      const next = { ...profile, cefrLevel: newCefr };
      setProfile(next);
      await progressRepository.updateProfile({ level: newCefr });
      if (!userId) {
        localStorage.setItem(UPWORD_STORAGE_KEYS.guestProfile, JSON.stringify(next));
      } else {
        try {
          await supabase
            .from("profiles")
            .update({ cefr_level: newCefr, updated_at: new Date().toISOString() })
            .eq("id", userId);
        } catch {
          // ignore network hiccup
        }
      }
    },
    [profile, userId],
  );

  const handleDiagnosticGoalUpdate = useCallback(
    async (goal: DiagnosticGoalUpdate) => {
      const nextEnglishGoal = goal.englishGoal || profile.englishGoal;
      const nextTargetBand =
        goal.targetBand || goal.targetScore || mapGoalToDefaults(nextEnglishGoal).targetBand;
      const nextProfile: ProfileRecord = {
        ...profile,
        englishGoal: nextEnglishGoal,
        targetBand: nextTargetBand,
      };
      setProfile(nextProfile);

      const derivedDailyMins =
        typeof goal.dailyMinutesGoal === "number"
          ? goal.dailyMinutesGoal
          : typeof goal.weeklyHours === "number"
            ? Math.max(15, Math.round((goal.weeklyHours * 60) / 7))
            : examPlan.dailyMinutesGoal;
      const derivedWeeklyGoal =
        typeof goal.weeklyGoal === "number"
          ? goal.weeklyGoal
          : typeof goal.weeklyHours === "number"
            ? Math.min(7, Math.max(3, Math.round(goal.weeklyHours)))
            : examPlan.weeklyGoal;
      const nextPlan: ExamPlan = {
        ...examPlan,
        examDate: goal.examDate || examPlan.examDate,
        dailyMinutesGoal: derivedDailyMins,
        weeklyGoal: derivedWeeklyGoal,
      };
      setExamPlan(nextPlan);
      localStorage.setItem(UPWORD_STORAGE_KEYS.examPlan, JSON.stringify(nextPlan));

      if (
        goal.roadmapTarget === "foundation-30" ||
        goal.roadmapTarget === "ielts-60" ||
        goal.roadmapTarget === "toefl-60" ||
        goal.roadmapTarget === "academic-writing-30"
      ) {
        await progressRepository.switchRoadmapTarget(goal.roadmapTarget);
      }
      await progressRepository.updateProfile({ dailyGoalMinutes: derivedDailyMins });
      emitStudyVaultDirty();

      if (!userId) {
        localStorage.setItem(UPWORD_STORAGE_KEYS.guestProfile, JSON.stringify(nextProfile));
      } else {
        try {
          await supabase
            .from("profiles")
            .update({
              english_goal: nextEnglishGoal,
              target_band: nextTargetBand,
              updated_at: new Date().toISOString(),
            })
            .eq("id", userId);
        } catch {
          // ignore network hiccup
        }
      }
    },
    [examPlan, profile, userId],
  );

  const handleTopicsBatchCompleted = useCallback(() => {
    progressRepository.clearCache();
    void progressRepository.getProgress().then((progress) => {
      setActiveCompletedTopics(normalizeActiveCompletedTopics(progress.completedTopics));
      setActiveCompletedLessons(
        normalizeActiveCompletedLessons(progress.completedLessons, progress.completedTopics),
      );
      setWidgetTick((t) => t + 1);
    });
  }, []);

  if (!authReady || authCallbackPending) {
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

  if (recoveryUserId || authCallbackError || (!userId && !isGuest)) {
    return (
      <div className="app-stage">
        <div className="phone phone-fullbleed">
          <main>
            <Suspense fallback={ScreenFallback}>
              <AuthSheetModal
                key={recoveryUserId || "welcome"}
                isOpen
                asScreen
                passwordRecovery={Boolean(recoveryUserId)}
                callbackError={authCallbackError}
                onDismissCallbackError={() => setAuthCallbackError(null)}
                theme={theme}
                onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
                onClose={() => {}}
                onSuccess={(recoveredUser) => {
                  if (recoveredUser) {
                    activeAuthUser.current = recoveredUser.id;
                    void hydrateAuthenticatedUser(recoveredUser.id, recoveredUser.email,
                      recoveredUser.user_metadata?.name || recoveredUser.user_metadata?.full_name);
                    useToastStore.getState().addToast({ type: "success", message: "Kata sandi berhasil diperbarui." });
                  }
                  localStorage.removeItem(PASSWORD_RECOVERY_KEY);
                  setRecoveryUserId(null);
                  setAuthModalOpen(false);
                }}
                onCancelRecovery={async () => {
                  await signOutSupabase();
                  localStorage.removeItem(PASSWORD_RECOVERY_KEY);
                  setRecoveryUserId(null);
                  activeAuthUser.current = null;
                  setStudyVaultOwner(null);
                  setUserId(null);
                  setProfile(DEFAULT_PROFILE);
                }}
                onContinueAsGuest={() => {
                  localStorage.setItem(UPWORD_STORAGE_KEYS.guestMode, "true");
                  localStorage.setItem(UPWORD_STORAGE_KEYS.studyOwner, "guest");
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
        <div className="phone phone-fullbleed">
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
                  setPreferredDialect(payload.preferredDialect);

                  const goalDefaults = mapGoalToDefaults(payload.englishGoal);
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
                    cefrLevel: payload.cefrLevel || profile.cefrLevel || "B1",
                    targetBand: goalDefaults.targetBand,
                    target_accuracy: payload.targetAccuracy,
                    preferredDialect: payload.preferredDialect,
                  };
                  setProfile(nextProfile);

                  await progressRepository.completeOnboarding({
                    displayName: nextProfile.name,
                    level: nextProfile.cefrLevel,
                    dailyGoalMinutes: payload.dailyMinutesGoal,
                    preferredDialect: payload.preferredDialect,
                  });
                  await progressRepository.switchRoadmapTarget(goalDefaults.roadmapTarget);
                  emitStudyVaultDirty();

                  if (!userId) {
                    localStorage.setItem(
                      UPWORD_STORAGE_KEYS.guestProfile,
                      JSON.stringify(nextProfile),
                    );
                  } else {
                    try {
                      await supabase
                        .from("profiles")
                        .update({
                          english_goal: payload.englishGoal,
                          cefr_level: nextProfile.cefrLevel,
                          target_band: goalDefaults.targetBand,
                          target_accuracy: payload.targetAccuracy,
                          preferred_dialect: payload.preferredDialect,
                          onboarded: true,
                          updated_at: new Date().toISOString(),
                        })
                        .eq("id", userId);
                    } catch {
                      // ignore transient failure
                    }
                  }
                  setNeedsOnboarding(false);
                  if (payload.launchDiagnostic) {
                    setReturnOrigin({ view: "home" });
                    setExamMode("diagnostic");
                    setActiveView("assessment");
                  }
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
    badgeCount?: number;
  }> = [
    { id: "home", label: "Dashboard", icon: HomeIcon },
    { id: "learn", label: "Roadmap", icon: Compass },
    { id: "lab", label: "Practice", icon: Zap, badgeCount: dueMistakeCount },
    { id: "assessment", label: "Assessment", icon: Award },
    { id: "stats", label: "Progress", icon: TrendingUp },
  ];

  const activeTabIndex = tabs.findIndex((t) => t.id === activeView);
  const inImmersiveSubMode =
    (activeView === "learn" && learnMode !== "hub") ||
    (activeView === "lab" && labTool !== "hub") ||
    (activeView === "assessment" && examMode !== "hub");
  const showTabbar =
    activeView !== "quiz" &&
    activeView !== "results" &&
    activeView !== "profile" &&
    !inImmersiveSubMode;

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
                activeCompletedTopics={activeCompletedTopics}
                pendingDraft={pendingDraft}
                onResumeDraft={() => {
                  if (!pendingDraft) return;
                  setQuizOriginView("home");
                  setQuizSession(pendingDraft.session);
                  setActiveDraft(pendingDraft);
                  setActiveView("quiz");
                }}
                onDiscardDraft={() => {
                  clearQuizDraft();
                  setPendingDraft(null);
                }}
                onToggleMissionDone={(id) => setMissions(toggleDailyMissionDone(id))}
                onTriggerMission={(m) => {
                  if (m.action === "sprint") {
                    void startSprintSession();
                  } else if (m.action === "flashcards") {
                    navigateWithOrigin(() => {
                      setLabTool("flashcards");
                      setActiveView("lab");
                    });
                  } else if (m.action === "roadmap") {
                    setReturnOrigin(null);
                    setLearnSegment("roadmap");
                    setLearnMode("hub");
                    setActiveView("learn");
                  } else if (m.action === "vault") {
                    navigateWithOrigin(() => {
                      setVaultErrorTag(null);
                      setLabTool("vault");
                      setActiveView("lab");
                    });
                  } else {
                    navigateWithOrigin(() => {
                      openModuleOrRelocatedLesson();
                    });
                  }
                }}
                onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
                onOpenProfile={() => {
                  setReturnOrigin(captureCurrentOrigin());
                  setActiveView("profile");
                }}
                onOpenSearch={() => setSearchOpen(true)}
                onOpenTargetSettings={() => setTargetModalOpen(true)}
                onStartDailySprint={() => void startSprintSession()}
                onOpenModules={(topicId) => {
                  navigateWithOrigin(() => {
                    openModuleOrRelocatedLesson(topicId);
                  });
                }}
                onOpenLesson={(trackSlug, lessonSlug) => {
                  navigateWithOrigin(() => {
                    openTrackOrLesson(trackSlug, lessonSlug);
                  });
                }}
                onOpenRoadmap={() => {
                  setReturnOrigin(null);
                  setLearnSegment("roadmap");
                  setLearnMode("hub");
                  setActiveView("learn");
                }}
                onNavigateRoadmapTask={handleNavigateRoadmapTask}
                onOpenLabTool={(tool) => {
                  navigateWithOrigin(() => {
                    if (tool === "flashcards") setFlashcardsInitialTab("sprint");
                    setLabTool(tool);
                    setActiveView("lab");
                  });
                }}
                onOpenMistakeBank={(tag) => {
                  navigateWithOrigin(() => {
                    setVaultErrorTag(tag ?? null);
                    setLabTool("vault");
                    setActiveView("lab");
                  });
                }}
              />
            )}

            {activeView === "learn" && (
              <LearnScreen
                segment={learnSegment}
                onChangeSegment={setLearnSegment}
                subMode={learnMode}
                activeTopicId={learnTopicId}
                activeTrackSlug={learnTrackSlug}
                activeLessonSlug={learnLessonSlug}
                activeCompletedTopics={activeCompletedTopics}
                activeCompletedLessons={activeCompletedLessons}
                onChangeSubMode={(mode, opts) => {
                  if (mode !== "hub" && learnMode === "hub") {
                    setReturnOrigin(null);
                  }
                  if (mode === "modules" && opts?.topicId) {
                    const relocatedSlug = RELOCATED_MODULE_TO_LESSON_SLUG[opts.topicId];
                    if (relocatedSlug) {
                      setLearnTrackSlug("pronunciation-speaking");
                      setLearnLessonSlug(relocatedSlug);
                      setLearnMode("lesson");
                      return;
                    }
                    const resolvedId = resolveModuleId(opts.topicId);
                    setLearnTopicId(resolvedId);
                    setLastViewedTopicId(resolvedId);
                    setLearnMode("modules");
                    return;
                  }
                  if (mode === "lesson" && opts?.trackSlug && opts?.lessonSlug) {
                    const resolved = getLessonBySlug(opts.trackSlug, opts.lessonSlug);
                    setLearnTrackSlug(
                      resolved?.track.slug ||
                        getTrackBySlug(opts.trackSlug)?.slug ||
                        opts.trackSlug,
                    );
                    setLearnLessonSlug(resolved?.lesson.slug || opts.lessonSlug);
                    setLearnMode("lesson");
                    return;
                  }
                  setLearnMode(mode);
                  if (opts?.topicId) {
                    const resolvedId = resolveModuleId(opts.topicId);
                    setLearnTopicId(resolvedId);
                    setLastViewedTopicId(resolvedId);
                  }
                  if (opts?.trackSlug) {
                    setLearnTrackSlug(getTrackBySlug(opts.trackSlug)?.slug || opts.trackSlug);
                  }
                  if (opts?.lessonSlug) setLearnLessonSlug(opts.lessonSlug);
                }}
                onBackFromSubMode={() =>
                  handlePopSubView(() => {
                    if (learnMode === "lesson") {
                      setLearnSegment("tracks");
                    }
                    setLearnMode("hub");
                  })
                }
                onNavigateRoadmapTask={handleNavigateRoadmapTask}
                onOpenSearch={() => setSearchOpen(true)}
                attempts={attempts}
                onStartTopicExercise={(topic) =>
                  startTopicExerciseSession(topic, {
                    count: topic.defaultQuestionCount,
                    timed: true,
                  })
                }
                onStartAssessmentBattery={startAssessmentBatterySession}
                onRecordAttempt={(att) => {
                  void recordAttempt(att);
                }}
                onOpenLabTool={(toolId) => {
                  navigateWithOrigin(() => {
                    if (toolId === "flashcards") setFlashcardsInitialTab("sprint");
                    if (toolId === "vault") setVaultErrorTag(null);
                    setLabTool(toolId as LabToolId);
                    setActiveView("lab");
                  });
                }}
                onStartPhasePreTest={(phase) => {
                  void startPhasePreTestSession(phase);
                }}
              />
            )}

            {activeView === "assessment" && (
              <ExamHubScreen
                quotaStatus={quotaStatus}
                attempts={attempts}
                activeCompletedTopics={activeCompletedTopics}
                subMode={examMode}
                onChangeSubMode={(mode) => {
                  if (mode !== "hub" && examMode === "hub") {
                    setReturnOrigin(null);
                  }
                  setExamMode(mode);
                }}
                onBackFromSubMode={() =>
                  handlePopSubView(() => {
                    setExamMode("hub");
                  })
                }
                onStartAssessmentBattery={startAssessmentBatterySession}
                onOpenRoadmap={() => {
                  setReturnOrigin(null);
                  setExamMode("hub");
                  setLearnSegment("roadmap");
                  setLearnMode("hub");
                  setActiveView("learn");
                }}
                onOpenLesson={(trackSlug, lessonSlug) => {
                  navigateWithOrigin(() => {
                    openTrackOrLesson(trackSlug, lessonSlug);
                  });
                }}
                onOpenVocabLevelTest={() => {
                  navigateWithOrigin(() => {
                    setFlashcardsInitialTab("level-test");
                    setLabTool("flashcards");
                    setActiveView("lab");
                  });
                }}
                onOpenLabTool={(toolId) => {
                  navigateWithOrigin(() => {
                    setLabTool(toolId);
                    setActiveView("lab");
                  });
                }}
                onRecordAttempt={(att) => {
                  void recordAttempt(att);
                }}
                onCalibrateCefr={(lvl) => {
                  void handleCalibrateCefr(lvl);
                }}
                onUpdateGoal={(goal) => {
                  void handleDiagnosticGoalUpdate(goal);
                }}
                onTopicsBatchCompleted={handleTopicsBatchCompleted}
                onOpenPaywall={(reason) => {
                  setPaywallReason(reason);
                  setPaywallOpen(true);
                }}
                onOpenAuth={() => setAuthModalOpen(true)}
              />
            )}

            {activeView === "stats" && (
              <ProgresScreen
                attempts={attempts}
                profile={profile}
                activeCompletedTopics={activeCompletedTopics}
                activeCompletedLessons={activeCompletedLessons}
                onOpenRoadmap={() => {
                  setReturnOrigin(null);
                  setLearnSegment("roadmap");
                  setLearnMode("hub");
                  setActiveView("learn");
                }}
                onOpenVocabLevelTest={() => {
                  navigateWithOrigin(() => {
                    setFlashcardsInitialTab("level-test");
                    setLabTool("flashcards");
                    setActiveView("lab");
                  });
                }}
                onOpenMistakeBank={() => {
                  navigateWithOrigin(() => {
                    setVaultErrorTag(null);
                    setLabTool("vault");
                    setActiveView("lab");
                  });
                }}
                onStartTopicExercise={(topic) =>
                  startTopicExerciseSession(topic, {
                    count: topic.defaultQuestionCount,
                    timed: true,
                  })
                }
                onStartAssessmentBattery={startAssessmentBatterySession}
              />
            )}

            {activeView === "lab" && (
              <LanguageLabScreen
                quotaStatus={quotaStatus}
                attempts={attempts}
                activeTool={labTool}
                initialGradedPassageId={gradedPassageId}
                initialFlashcardsTab={flashcardsInitialTab}
                initialFlashcardsDeck={flashcardsInitialDeck}
                initialErrorTag={vaultErrorTag}
                onClearInitialErrorTag={() => setVaultErrorTag(null)}
                onSelectTool={(tool, opts) => {
                  if (tool !== "hub" && labTool === "hub") {
                    setReturnOrigin(null);
                  }
                  if (tool === "vault") {
                    setVaultErrorTag(null);
                  }
                  if (tool === "flashcards") {
                    setFlashcardsInitialTab(opts?.flashcardsTab ?? "sprint");
                    setFlashcardsInitialDeck(opts?.flashcardsDeck ?? "oxford");
                  } else if (opts?.flashcardsTab) {
                    setFlashcardsInitialTab(opts.flashcardsTab);
                  }
                  setLabTool(tool);
                }}
                onBackFromTool={() =>
                  handlePopSubView(() => {
                    setLabTool("hub");
                  })
                }
                onStartDailySprint={() => void startSprintSession()}
                onStartQuickDrill={startQuickDrillSession}
                onStartTopicExercise={startTopicExerciseSession}
                onStartMistakeDrill={(config) => {
                  setQuizOriginView("lab");
                  setActiveDraft(null);
                  setQuizSession(config);
                  setActiveView("quiz");
                }}
                onOpenQuizSetup={() => setQuizSetupOpen(true)}
                onOpenPaywall={(reason) => {
                  setPaywallReason(reason);
                  setPaywallOpen(true);
                }}
                onOpenAuth={() => setAuthModalOpen(true)}
                onRecordAttempt={(att) => {
                  void recordAttempt(att);
                }}
              />
            )}

            {activeView === "profile" && (
              <ProfileScreen
                profile={profile}
                isGuest={!userId}
                theme={theme}
                quizFontSize={quizFontSize}
                examPlan={examPlan}
                onBack={() =>
                  handlePopSubView(() => {
                    setActiveView("home");
                  })
                }
                onSetTheme={setTheme}
                onSetQuizFontSize={setQuizFontSize}
                onOpenTargetModal={() => setTargetModalOpen(true)}
                onOpenAuth={() => setAuthModalOpen(true)}
                onOpenPaywall={() => {
                  setPaywallReason(undefined);
                  setPaywallOpen(true);
                }}
                onSaveProfileDetails={async (updates) => {
                  setPreferredDialect(updates.preferredDialect);
                  const next = { ...profile, ...updates };
                  setProfile(next);
                  await progressRepository.updateProfile({
                    displayName: updates.name,
                    level: updates.cefrLevel,
                    preferredDialect: updates.preferredDialect,
                  });
                  if (!userId) {
                    localStorage.setItem(
                      UPWORD_STORAGE_KEYS.guestProfile,
                      JSON.stringify(next),
                    );
                  } else {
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
                  const { blob, ext, contentType } = await compressAvatarImage(file, 512, 0.85);
                  const path = `${userId}/avatar.${ext}`;
                  const { error } = await supabase.storage
                    .from("avatars")
                    .upload(path, blob, { upsert: true, contentType });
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
                    applyProEntitlement(ent.tier, true, ent.expiryDate);
                    return true;
                  }
                  return false;
                }}
                onLogout={async () => {
                  stopTextToSpeech();
                  await signOutSupabase();
                  await performSessionTeardown({ preserveTheme: true });
                  setUserId(null);
                  setIsGuest(false);
                  setAttempts([]);
                  setProfile(DEFAULT_PROFILE);
                  setExamPlan(defaultExamPlan());
                  setMissions(loadDailyMissions());
                  setActiveCompletedTopics([]);
                  setActiveCompletedLessons([]);
                  setLearnSegment("roadmap");
                  setLearnMode("hub");
                  setExamMode("hub");
                  setLabTool("hub");
                  setVaultErrorTag(null);
                  setReturnOrigin(null);
                  setPendingDraft(null);
                  setActiveView("home");
                }}
                onDeleteAccount={async () => {
                  stopTextToSpeech();
                  const { appleGrantMissing } = await deleteRemoteAccount();
                  await performSessionTeardown({ preserveTheme: true });
                  useToastStore.getState().addToast({ type: "success", message: appleGrantMissing
                    ? "Akun dihapus. Kelola akses Upword di Pengaturan Apple Account → Masuk dengan Apple."
                    : "Akun Upword telah dihapus.", durationMs: 9000 });
                  setUserId(null);
                  setIsGuest(false);
                  setAttempts([]);
                  setProfile(DEFAULT_PROFILE);
                  setExamPlan(defaultExamPlan());
                  setMissions(loadDailyMissions());
                  setActiveCompletedTopics([]);
                  setActiveCompletedLessons([]);
                  setLearnSegment("roadmap");
                  setLearnMode("hub");
                  setExamMode("hub");
                  setLabTool("hub");
                  setVaultErrorTag(null);
                  setReturnOrigin(null);
                  setPendingDraft(null);
                  setActiveView("home");
                }}
              />
            )}

            {activeView === "quiz" && quizSession && (
              <QuizScreen
                session={quizSession}
                ownerId={ownerId}
                fontSize={quizFontSize}
                initialDraft={activeDraft}
                onBack={() => {
                  setPendingDraft(readQuizDraft(ownerId));
                  setActiveView(quizOriginView);
                }}
                onFinish={handleFinishQuiz}
              />
            )}

            {activeView === "results" && quizResult && (
              <QuizResultsScreen
                result={quizResult}
                onRetry={() => {
                  const retryTopic = getExerciseTopicById(quizResult.topicId);
                  const retryBattery = getAssessmentBatteryById(quizResult.batteryId);
                  const retryPhase = quizResult.isPhasePreTest
                    ? ROADMAP_PHASES.find((p) => p.phaseNumber === quizResult.phasePreTestNumber)
                    : undefined;
                  if (retryPhase) {
                    void startPhasePreTestSession(retryPhase);
                  } else if (retryBattery) {
                    startAssessmentBatterySession(retryBattery);
                  } else if (retryTopic) {
                    startTopicExerciseSession(retryTopic);
                  } else if (quizResult.isDailySprint) {
                    void startSprintSession();
                  } else {
                    startQuickDrillSession();
                  }
                }}
                onStartTopicExercise={(topic) => startTopicExerciseSession(topic)}
                onRetryWrongItems={
                  quizResult.wrongItems.length > 0
                    ? () => {
                        setActiveDraft(null);
                        setQuizSession({
                          source: "exercise",
                          category: "Perbaikan Soal Salah",
                          title: `Ulang ${quizResult.wrongItems.length} Soal Keliru`,
                          timeLimitMinutes: Math.max(4, quizResult.wrongItems.length * 2),
                          isMistakeDrill: true,
                          topicId: quizResult.topicId,
                          questions: quizResult.wrongItems.map((w) => ({
                            id: w.id,
                            question: w.question,
                            options:
                              w.options && w.options.length >= 2
                                ? w.options
                                : [w.correctAnswer, w.userAnswer].filter(Boolean),
                            correctAnswer: w.correctAnswer,
                            explanation: w.explanation,
                            fourLayer: w.fourLayer,
                            category: w.category || quizResult.category,
                            topicId: w.topicId || quizResult.topicId,
                            ...(w.errorTag ? { errorTag: w.errorTag } : {}),
                          })),
                        });
                        setActiveView("quiz");
                      }
                    : undefined
                }
                onOpenModule={(topicId) => {
                  navigateWithOrigin(() => {
                    openModuleOrRelocatedLesson(topicId);
                  });
                }}
                onClose={() => setActiveView(quizOriginView)}
              />
            )}
          </Suspense>
        </main>

        {/* Floating 5-Tab Icon-Only Bottom Dock */}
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
                    <Icon className="nav-ico" aria-hidden="true" />
                    {Boolean(t.badgeCount && t.badgeCount > 0) && (
                      <span className="nav-dot-badge" aria-hidden="true" />
                    )}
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
                navigateWithOrigin(() => {
                  openModuleOrRelocatedLesson(topicId);
                });
              }}
              onSelectExerciseTopic={(topic) =>
                startTopicExerciseSession(topic, {
                  count: topic.defaultQuestionCount,
                  timed: true,
                })
              }
              onSelectAssessmentBattery={startAssessmentBatterySession}
              onNavigateTab={(tabId, opts) => {
                if (tabId === "roadmap") {
                  setReturnOrigin(null);
                  setLearnSegment("roadmap");
                  setLearnMode("hub");
                  setActiveView("learn");
                } else if (tabId === "vault") {
                  navigateWithOrigin(() => {
                    setVaultErrorTag(null);
                    setLabTool("vault");
                    setActiveView("lab");
                  });
                } else if (tabId === "vocab-level-test") {
                  navigateWithOrigin(() => {
                    setFlashcardsInitialDeck("oxford");
                    setFlashcardsInitialTab("level-test");
                    setLabTool("flashcards");
                    setActiveView("lab");
                  });
                } else if (tabId === "ielts-vocab-test") {
                  navigateWithOrigin(() => {
                    setFlashcardsInitialDeck("ielts");
                    setFlashcardsInitialTab("quiz");
                    setLabTool("flashcards");
                    setActiveView("lab");
                  });
                } else if (
                  tabId === "matrices" ||
                  tabId === "writing-pad" ||
                  tabId === "flashcards" ||
                  tabId === "phonetics" ||
                  tabId === "listening" ||
                  tabId === "speaking" ||
                  tabId === "exercises" ||
                  tabId === "graded-reading" ||
                  tabId === "collocations" ||
                  tabId === "syntax" ||
                  tabId === "vocabulary"
                ) {
                  navigateWithOrigin(() => {
                    if (tabId === "flashcards") setFlashcardsInitialTab("sprint");
                    setLabTool(tabId);
                    setActiveView("lab");
                  });
                } else if (tabId === "diagnostic") {
                  navigateWithOrigin(() => {
                    setExamMode("diagnostic");
                    setActiveView("assessment");
                  });
                } else if (tabId === "exam") {
                  if (
                    opts?.examType === "toefl" ||
                    opts?.examType === "toefl-itp" ||
                    opts?.examType === "ielts"
                  ) {
                    guardMeteredSession("assessment", () => {
                      navigateWithOrigin(() => {
                        setExamMode(
                          opts.examType === "toefl"
                            ? "mock-toefl"
                            : opts.examType === "toefl-itp"
                              ? "mock-toefl-itp"
                              : "mock-ielts",
                        );
                        setActiveView("assessment");
                      });
                    });
                  } else {
                    navigateWithOrigin(() => {
                      setExamMode("blueprint");
                      setActiveView("assessment");
                    });
                  }
                } else if (tabId === "tracks") {
                  setReturnOrigin(null);
                  openTrackOrLesson(opts?.trackSlug);
                } else {
                  navigateWithOrigin(() => {
                    openModuleOrRelocatedLesson(opts?.topicId);
                  });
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
                localStorage.setItem(UPWORD_STORAGE_KEYS.studyOwner, "guest");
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
                applyProEntitlement(tier, isPremium, expiryDate);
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
                  const goalDefaults = mapGoalToDefaults(payload.englishGoal);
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
                  emitStudyVaultDirty();

                  const nextProfile: ProfileRecord = {
                    ...profile,
                    englishGoal: payload.englishGoal,
                    targetBand: goalDefaults.targetBand,
                    target_accuracy: payload.targetAccuracy,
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
                        target_band: goalDefaults.targetBand,
                        target_accuracy: payload.targetAccuracy,
                        updated_at: new Date().toISOString(),
                      })
                      .eq("id", userId);
                  }

                  const dueCount = getDueMistakes().length;
                  await Promise.all([
                    syncDailyStudyReminder(
                      payload.reminderEnabled,
                      payload.reminderTime,
                      payload.englishGoal,
                    ),
                    syncSrsReviewNotification(
                      dueCount,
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
