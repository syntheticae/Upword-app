export const UPWORD_STORAGE_KEYS = {
  theme: "upword_theme",
  quizFontSize: "upword_quiz_font_size",
  reviewPrompt: "upword_review_prompt_v1",
  guestMode: "upword_guest_mode",
  onboarded: "upword_onboarded_v1",
  examPlan: "upword_exam_plan",
  guestProfile: "upword_guest_profile",
  guestAttempts: "upword_guest_attempts",
  progress: "upword_english_user_progress_v2",
  srsDeck: "upword_srs_deck",
  masteredVocab: "upword_mastered_vocab",
  diagnosticAnswers: "upword_diagnostic_answers",
  diagnosticSubmitted: "upword_diagnostic_submitted",
  mistakeVault: "upword_mistake_vault",
  writingAutosave: "upword_writing_autosave",
  quizPreferences: "upword_quiz_preferences_v1",
  linkedWebSessions: "upword_linked_web_sessions_v1",
  speechDialect: "upword_speech_dialect",
  quizDraft: "upword_quiz_draft_v1",
  studyOwner: "upword_study_owner",
  masteryUnits: "upword_mastery_units_v1",
  vocabSize: "upword_vocab_size_v1",
} as const;

export const VAULT_DIRTY_EVENT = "upword:vault-dirty";
export const SRS_UPDATED_EVENT = "upword:srs-updated";

export function emitStudyVaultDirty(): void {
  if (typeof window === "undefined" || typeof window.dispatchEvent !== "function") return;
  window.dispatchEvent(new CustomEvent(VAULT_DIRTY_EVENT));
}

export function emitSrsUpdated(): void {
  if (typeof window === "undefined" || typeof window.dispatchEvent !== "function") return;
  window.dispatchEvent(new CustomEvent(SRS_UPDATED_EVENT));
  emitStudyVaultDirty();
}
