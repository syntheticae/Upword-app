import type { UserRoadmapProgress } from "./roadmap";
import type { ErrorTagId } from "../lib/mistakeBankService";

export type ThemeMode = "light" | "dark";
export type QuizFontSize = "sm" | "md" | "lg";
export type TabId = "home" | "learn" | "lab" | "assessment" | "stats";
export type ActiveView = TabId | "profile" | "quiz" | "results";
export type LearnSegment = "roadmap" | "tracks" | "plan";

export interface NavigationOrigin {
  view: ActiveView;
  learnSegment?: LearnSegment;
  learnMode?: "hub" | "modules" | "lesson";
  labTool?: string;
  examMode?: "hub" | "diagnostic" | "mock-ielts" | "mock-toefl" | "mock-toefl-itp" | "blueprint";
}

export type EnglishGoal =
  | "IELTS Academic"
  | "TOEFL iBT"
  | "Academic Writing"
  | "General Fluency C1"
  | "Speaking & Phonetics"
  | "Vocabulary Mastery";

export interface ProfileRecord {
  id: string;
  name: string;
  email: string;
  avatar_url?: string;
  englishGoal: string;
  cefrLevel: string;
  targetBand: string;
  target_accuracy: number;
  preferredDialect: "en-US" | "en-GB";
  tier: string;
  is_premium: boolean;
  premium_expiry_date: string | null;
}

export interface ExamPlan {
  examDate: string;
  examStartDate: string;
  dailyMinutesGoal: number;
  weeklyGoal: number;
  reminderTime: string;
  reminderEnabled: boolean;
}

export interface AttemptRecord {
  id: string;
  user_id?: string;
  attempt_type: "exercise" | "assessment" | "diagnostic" | "sprint";
  subject_category: string;
  score: number;
  total_questions: number;
  correct_answers: number;
  time_taken_seconds: number;
  band_or_cefr?: string;
  created_at: string;
}

export interface FourLayerOptionReason {
  option: string;
  isCorrect: boolean;
  reason: string;
}

export interface FourLayerExplanation {
  formula: string;
  forbiddenRule: string;
  sentenceAnatomy: string;
  optionBreakdown: FourLayerOptionReason[];
}

export interface QuizQuestionItem {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation?: string;
  fourLayer?: FourLayerExplanation;
  category?: string;
  topicId?: string;
  errorTag?: ErrorTagId;
  passageTitle?: string;
  passageText?: string;
  productionSafe?: boolean;
  productionCue?: string;
  acceptedAnswers?: string[];
}

export interface QuizSessionConfig {
  source: "exercise" | "assessment" | "sprint" | "diagnostic";
  category: string;
  title: string;
  questions: QuizQuestionItem[];
  timeLimitMinutes: number;
  isDailySprint?: boolean;
  isDiagnostic?: boolean;
  isMistakeDrill?: boolean;
  isPhasePreTest?: boolean;
  phasePreTestNumber?: number;
  phasePreTestCefr?: "A1" | "A2" | "B1" | "B2" | "C1";
  phasePreTestModuleIds?: string[];
  errorTagFilter?: ErrorTagId;
  examType?: "ielts" | "toefl" | "toefl-itp";
  examId?: string;
  topicId?: string;
  batteryId?: string;
  passingScore?: number;
}

export interface QuizResultReviewItem {
  id: string;
  question: string;
  options?: string[];
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  explanation?: string;
  fourLayer?: FourLayerExplanation;
  category?: string;
  topicId?: string;
  errorTag?: ErrorTagId;
}

export interface QuizResultPayload {
  source: QuizSessionConfig["source"];
  category: string;
  title: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  timeTakenSeconds: number;
  bandOrCefr?: string;
  isDailySprint?: boolean;
  isDiagnostic?: boolean;
  isMistakeDrill?: boolean;
  isPhasePreTest?: boolean;
  phasePreTestPassed?: boolean;
  phasePreTestNumber?: number;
  phasePreTestCefr?: "A1" | "A2" | "B1" | "B2" | "C1";
  phasePreTestModuleIds?: string[];
  topicId?: string;
  batteryId?: string;
  passingScore?: number;
  allItems?: QuizResultReviewItem[];
  wrongItems: Array<{
    id: string;
    question: string;
    options?: string[];
    userAnswer: string;
    correctAnswer: string;
    explanation?: string;
    fourLayer?: FourLayerExplanation;
    category?: string;
    topicId?: string;
    errorTag?: ErrorTagId;
  }>;
}

export interface SubscriptionPlanOption {
  id: "upword_pro_monthly" | "upword_pro_yearly" | "upword_pro_lifetime";
  title: string;
  subtitle: string;
  priceFallback: string;
  mappedTier: "Pro";
  isLifetime: boolean;
}

export interface SmartDailyMission {
  id: string;
  title: string;
  subtitle: string;
  done: boolean;
  action: "roadmap" | "modules" | "flashcards" | "sprint" | "vault";
  topicId?: string;
}

export type { UserRoadmapProgress };
