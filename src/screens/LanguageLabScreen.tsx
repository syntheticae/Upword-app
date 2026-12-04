import React, { Suspense, useEffect, useMemo, useState } from "react";
import {
  Archive,
  ArrowRight,
  AudioLines,
  BookA,
  BookOpen,
  FileSearch,
  GitBranch,
  Layers,
  Link2,
  ListChecks,
  Lock,
  MessageSquareText,
  Mic,
  PenTool,
  Settings2,
  Stethoscope,
  Table2,
  Zap,
} from "lucide-react";
import { StudioTopBar } from "../components/ui/StudioTopBar";
import { canStartMeteredSession, type DailyQuotaStatus } from "../lib/tierAccess";
import {
  getDueMistakes,
  getMistakeCount,
  MISTAKES_UPDATED_EVENT,
  type ErrorTagId,
} from "../lib/mistakeBankService";
import {
  computeTopicAccuracyMap,
  EXERCISE_TOPICS,
  type ExerciseTopicMeta,
} from "../data/structured-exercises-meta";
import type { AttemptRecord, QuizSessionConfig } from "../types";

const ExercisesCatalogView = React.lazy(() =>
  import("../components/studios/ExercisesCatalogView").then((m) => ({
    default: m.ExercisesCatalogView,
  })),
);
const FlashcardsView = React.lazy(() =>
  import("../components/studios/FlashcardsView").then((m) => ({
    default: m.FlashcardsView,
  })),
);
const WritingPadView = React.lazy(() =>
  import("../components/studios/WritingPadView").then((m) => ({
    default: m.WritingPadView,
  })),
);
const PhoneticsView = React.lazy(() =>
  import("../components/studios/PhoneticsView").then((m) => ({
    default: m.PhoneticsView,
  })),
);
const ListeningStudioView = React.lazy(() =>
  import("../components/studios/ListeningStudioView").then((m) => ({
    default: m.ListeningStudioView,
  })),
);
const SpeakingSimulatorView = React.lazy(() =>
  import("../components/studios/SpeakingSimulatorView").then((m) => ({
    default: m.SpeakingSimulatorView,
  })),
);
const GradedInputView = React.lazy(() =>
  import("../components/studios/GradedInputView").then((m) => ({
    default: m.GradedInputView,
  })),
);
const SyntaxView = React.lazy(() =>
  import("../components/studios/SyntaxView").then((m) => ({
    default: m.SyntaxView,
  })),
);
const MatricesView = React.lazy(() =>
  import("../components/studios/MatricesView").then((m) => ({
    default: m.MatricesView,
  })),
);
const CollocationsView = React.lazy(() =>
  import("../components/studios/CollocationsView").then((m) => ({
    default: m.CollocationsView,
  })),
);
const VocabularyView = React.lazy(() =>
  import("../components/studios/VocabularyView").then((m) => ({
    default: m.VocabularyView,
  })),
);
const VaultView = React.lazy(() =>
  import("../components/studios/VaultView").then((m) => ({
    default: m.VaultView,
  })),
);
const PracticeView = React.lazy(() =>
  import("../components/studios/PracticeView").then((m) => ({
    default: m.PracticeView,
  })),
);
const QuickUsageDrillView = React.lazy(() =>
  import("../components/studios/QuickUsageDrillView").then((m) => ({
    default: m.QuickUsageDrillView,
  })),
);

export type LabToolId =
  | "hub"
  | "exercises"
  | "quick-usage"
  | "vault"
  | "doctor"
  | "ielts"
  | "listening"
  | "speaking"
  | "graded-reading"
  | "flashcards"
  | "writing-pad"
  | "phonetics"
  | "syntax"
  | "matrices"
  | "collocations"
  | "vocabulary";

export type StudioGroupId =
  | "listening-speaking"
  | "reading-writing"
  | "grammar-syntax"
  | "lexicon-style";

interface LanguageLabScreenProps {
  quotaStatus: DailyQuotaStatus;
  attempts: AttemptRecord[];
  activeTool: LabToolId;
  initialGradedPassageId?: string;
  initialFlashcardsTab?: "sprint" | "quiz" | "catalog" | "level-test";
  initialFlashcardsDeck?: "oxford" | "ielts";
  initialErrorTag?: ErrorTagId | null;
  onClearInitialErrorTag?: () => void;
  onSelectTool: (
    tool: LabToolId,
    opts?: {
      flashcardsTab?: "sprint" | "quiz" | "catalog" | "level-test";
      flashcardsDeck?: "oxford" | "ielts";
    },
  ) => void;
  onBackFromTool: () => void;
  onStartDailySprint: () => void;
  onStartQuickDrill: () => void;
  onStartTopicExercise: (
    topic: ExerciseTopicMeta,
    options: { count: number; timed: boolean },
  ) => void;
  onStartMistakeDrill: (config: QuizSessionConfig) => void;
  onOpenQuizSetup: () => void;
  onOpenPaywall: (reason?: string) => void;
  onOpenAuth: () => void;
  onRecordAttempt?: (attempt: Omit<AttemptRecord, "id" | "created_at">) => void;
}

const STUDIO_GROUPS: Array<{
  id: StudioGroupId;
  label: string;
  subtitle: string;
}> = [
  {
    id: "listening-speaking",
    label: "Listening & Speaking",
    subtitle: "Dialog akademis, simulasi cue-card IELTS/TOEFL 2026, serta 44 bunyi IPA & prosodi.",
  },
  {
    id: "reading-writing",
    label: "Reading & Writing",
    subtitle: "Bacaan bertingkat A1-C1, wacana IELTS Reading, dan ruang tulis esai ber-rubrik PEEL.",
  },
  {
    id: "grammar-syntax",
    label: "Grammar & Syntax",
    subtitle: "Bedah kesalahan kalimat akademis, 6 matriks referensi cepat, dan parafrase klausa.",
  },
  {
    id: "lexicon-style",
    label: "Lexicon & Style",
    subtitle: "Flashcards Oxford 3000 & Tes Level Kosakata, peningkatan register AWL, dan kolokasi.",
  },
];

const STUDIO_ITEMS: Array<{
  id: Exclude<LabToolId, "hub" | "vault" | "exercises"> | "ielts-vocab";
  launchTool?: Exclude<LabToolId, "hub" | "vault" | "exercises">;
  flashcardsTab?: "sprint" | "quiz" | "catalog" | "level-test";
  flashcardsDeck?: "oxford" | "ielts";
  group: StudioGroupId;
  title: string;
  subtitle: string;
  meta: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
}> = [
  // 1. Listening & Speaking (3)
  {
    id: "listening",
    group: "listening-speaking",
    title: "Listening Comprehension",
    subtitle: "6 skenario percakapan akademis IELTS & TOEFL dengan 30 soal pemahaman.",
    meta: "6 Dialog",
    icon: MessageSquareText,
  },
  {
    id: "speaking",
    group: "listening-speaking",
    title: "Speaking Simulator",
    subtitle: "8 prompt Cue Card IELTS/TOEFL 2026 dengan timer persiapan & panduan struktur.",
    meta: "8 Prompt",
    icon: Mic,
  },
  {
    id: "phonetics",
    group: "listening-speaking",
    title: "Phonetics & Prosody",
    subtitle: "Tabel 44 bunyi IPA, pasangan kontras penutur Indonesia, stress kata & kelancaran.",
    meta: "44 IPA",
    icon: AudioLines,
  },
  // 2. Reading & Writing (3)
  {
    id: "graded-reading",
    group: "reading-writing",
    title: "Graded Reading",
    subtitle: "15 bacaan bertingkat A1 ke C1 dengan glosarium kontekstual & latihan produksi.",
    meta: "15 Bacaan",
    icon: BookOpen,
  },
  {
    id: "ielts",
    group: "reading-writing",
    title: "IELTS Reading Lab",
    subtitle: "Wacana ilmiah dengan soal TFNG, Matching Headings, dan Summary Completion.",
    meta: "Band 8+",
    icon: FileSearch,
  },
  {
    id: "writing-pad",
    group: "reading-writing",
    title: "Academic Writing Pad",
    subtitle: "Latihan esai Task 1/2, hitung kata, pemindai kesalahan L1 & rubrik PEEL.",
    meta: "Esai & Rubrik",
    icon: PenTool,
  },
  // 3. Grammar & Syntax (4)
  {
    id: "quick-usage",
    group: "grammar-syntax",
    title: "Pilihan Ganda: Kasus & Pola",
    subtitle: "100 soal cepat Since/For, Noun, Tenses, Gerund, Modal, SVA & Vocab konteks.",
    meta: "100 Soal",
    icon: ListChecks,
  },
  {
    id: "doctor",
    group: "grammar-syntax",
    title: "Grammar Doctor",
    subtitle: "Temukan kata keliru & bedah kesalahan kalimat akademis secara presisi.",
    meta: "Bedah Kalimat",
    icon: Stethoscope,
  },
  {
    id: "matrices",
    group: "grammar-syntax",
    title: "6 Master Matrices",
    subtitle: "16 Tenses, 200+ Irregular Verbs, tanda baca & referensi struktur cepat.",
    meta: "6 Matriks",
    icon: Table2,
  },
  {
    id: "syntax",
    group: "grammar-syntax",
    title: "Syntax & Paraphrase",
    subtitle: "Latihan kalimat pasif, nominalisasi, dan variasi klausa tingkat lanjut.",
    meta: "Paraphrase",
    icon: GitBranch,
  },
  // 4. Lexicon & Style (4)
  {
    id: "flashcards",
    group: "lexicon-style",
    title: "Vocabulary & Level Test",
    subtitle: "Flashcards Oxford 3000 (Leitner SRS) beserta Tes Level Kosakata 25 butir.",
    meta: "3.000+ Kata",
    icon: Layers,
  },
  {
    id: "ielts-vocab",
    launchTool: "flashcards",
    flashcardsTab: "quiz",
    flashcardsDeck: "ielts",
    group: "lexicon-style",
    title: "IELTS High-Frequency Vocab",
    subtitle: "1.000 kosakata IELTS Reading, Listening & Writing dengan Pilihan Ganda & Ketik.",
    meta: "1.000 Kata",
    icon: ListChecks,
  },
  {
    id: "vocabulary",
    group: "lexicon-style",
    title: "Academic Vocabulary",
    subtitle: "Tingkatkan diksi sehari-hari menjadi ungkapan akademis formal berstandar AWL.",
    meta: "Register AWL",
    icon: BookA,
  },
  {
    id: "collocations",
    group: "lexicon-style",
    title: "Academic Collocations",
    subtitle: "Pasangan kata alami & preposisi baku untuk skor Lexical Resource tinggi.",
    meta: "Kolokasi",
    icon: Link2,
  },
];

const TOOL_TITLES: Record<Exclude<LabToolId, "hub">, string> = {
  exercises: `Exercises (${EXERCISE_TOPICS.length} Topik)`,
  "quick-usage": "Pilihan Ganda: Kasus & Pola",
  vault: "Mistake Review",
  doctor: "Grammar Doctor",
  ielts: "IELTS Reading Lab",
  listening: "Listening Comprehension",
  speaking: "Speaking Simulator",
  "graded-reading": "Graded Reading",
  flashcards: "Vocabulary",
  "writing-pad": "Academic Writing Pad",
  phonetics: "Phonetics & Prosody",
  syntax: "Syntax & Paraphrase",
  matrices: "6 Master Matrices",
  collocations: "Academic Collocations",
  vocabulary: "Academic Vocabulary",
};

export const LanguageLabScreen: React.FC<LanguageLabScreenProps> = ({
  quotaStatus,
  attempts,
  activeTool,
  initialGradedPassageId,
  initialFlashcardsTab,
  initialFlashcardsDeck,
  initialErrorTag,
  onClearInitialErrorTag,
  onSelectTool,
  onBackFromTool,
  onStartDailySprint,
  onStartQuickDrill,
  onStartTopicExercise,
  onStartMistakeDrill,
  onOpenQuizSetup,
  onOpenPaywall,
  onOpenAuth,
  onRecordAttempt,
}) => {
  const [activeStudioGroup, setActiveStudioGroup] = useState<StudioGroupId>("listening-speaking");
  const [mistakeTotal, setMistakeTotal] = useState<number>(() => getMistakeCount());
  const [mistakeDue, setMistakeDue] = useState<number>(() => getDueMistakes().length);

  const testedTopicCount = useMemo(
    () => Object.keys(computeTopicAccuracyMap(attempts)).length,
    [attempts],
  );

  useEffect(() => {
    const sync = () => {
      setMistakeTotal(getMistakeCount());
      setMistakeDue(getDueMistakes().length);
    };
    sync();
    window.addEventListener(MISTAKES_UPDATED_EVENT, sync);
    return () => window.removeEventListener(MISTAKES_UPDATED_EVENT, sync);
  }, [activeTool]);

  const exerciseGate = useMemo(
    () => canStartMeteredSession(quotaStatus, "exercise"),
    [quotaStatus],
  );

  const handleLaunchDrill = () => {
    if (!exerciseGate.allowed) {
      if (quotaStatus.isGuest) onOpenAuth();
      else onOpenPaywall(exerciseGate.reason);
      return;
    }
    onStartQuickDrill();
  };

  if (activeTool !== "hub") {
    const title = TOOL_TITLES[activeTool] || "Practice Studio";
    const isVocabMode = activeTool === "flashcards" || activeTool === "quick-usage";
    return (
      <section
        className={`screen screen-full${isVocabMode ? " vocab-fit-screen" : ""}`}
        aria-label={title}
      >
        <StudioTopBar
          onBack={onBackFromTool}
          backLabel="Kembali ke Practice"
          title={title}
        />

        <Suspense
          fallback={
            <div className="sf" style={{ padding: 24, textAlign: "center" }}>
              <span className="mut" style={{ fontSize: 13 }}>
                Memuat {title}...
              </span>
            </div>
          }
        >
          {activeTool === "exercises" && (
            <ExercisesCatalogView
              attempts={attempts}
              onStartTopicExercise={onStartTopicExercise}
              onOpenQuickUsage={() => onSelectTool("quick-usage")}
            />
          )}
          {activeTool === "quick-usage" && (
            <QuickUsageDrillView onRecordAttempt={onRecordAttempt} />
          )}
          {activeTool === "vault" && (
            <VaultView
              onStartMistakeDrill={onStartMistakeDrill}
              initialErrorTag={initialErrorTag}
              onClearInitialErrorTag={onClearInitialErrorTag}
            />
          )}
          {activeTool === "doctor" && (
            <PracticeView
              initialMode="doctor"
              onRecordAttempt={onRecordAttempt}
              onCheckQuota={() => {
                if (!exerciseGate.allowed) {
                  if (quotaStatus.isGuest) onOpenAuth();
                  else onOpenPaywall(exerciseGate.reason);
                  return false;
                }
                return true;
              }}
            />
          )}
          {activeTool === "ielts" && (
            <PracticeView
              initialMode="ielts"
              onRecordAttempt={onRecordAttempt}
              onCheckQuota={() => {
                if (!exerciseGate.allowed) {
                  if (quotaStatus.isGuest) onOpenAuth();
                  else onOpenPaywall(exerciseGate.reason);
                  return false;
                }
                return true;
              }}
            />
          )}
          {activeTool === "listening" && (
            <ListeningStudioView onRecordAttempt={onRecordAttempt} />
          )}
          {activeTool === "speaking" && (
            <SpeakingSimulatorView onRecordAttempt={onRecordAttempt} />
          )}
          {activeTool === "graded-reading" && (
            <GradedInputView initialPassageId={initialGradedPassageId} />
          )}
          {activeTool === "flashcards" && (
            <FlashcardsView
              initialTab={initialFlashcardsTab}
              initialDeck={initialFlashcardsDeck}
              onRecordAttempt={onRecordAttempt}
            />
          )}
          {activeTool === "writing-pad" && <WritingPadView onRecordAttempt={onRecordAttempt} />}
          {activeTool === "phonetics" && <PhoneticsView />}
          {activeTool === "syntax" && <SyntaxView />}
          {activeTool === "matrices" && <MatricesView />}
          {activeTool === "collocations" && <CollocationsView />}
          {activeTool === "vocabulary" && <VocabularyView />}
        </Suspense>
      </section>
    );
  }

  const currentGroupMeta =
    STUDIO_GROUPS.find((g) => g.id === activeStudioGroup) || STUDIO_GROUPS[0];
  const visibleStudios = STUDIO_ITEMS.filter((item) => item.group === activeStudioGroup);

  return (
    <section className="screen" aria-label="Practice dan Studio Bahasa Upword">
      <div className="between page-actions" style={{ marginBottom: 4 }}>
        <div>
          <p className="mut" style={{ margin: "0 0 2px", fontSize: 12.5 }}>
            Latihan Terarah &amp; 4 Practice Studios
          </p>
          <h1 className="page-title">Practice</h1>
        </div>
        <button
          type="button"
          className="sf round"
          onClick={onOpenQuizSetup}
          aria-label="Atur jumlah soal dan durasi latihan"
        >
          <Settings2 className="i" />
        </button>
      </div>

      {/* Clean Monochrome Quota Strip */}
      {!quotaStatus.isPro && (
        <div
          className="sf"
          role="region"
          aria-label="Kuota latihan harian"
          style={{
            padding: "12px 14px",
            borderRadius: 20,
            marginBottom: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          <div style={{ minWidth: 0, flex: 1 }}>
            <strong style={{ display: "block", fontSize: 13, color: "var(--ink)" }}>
              {quotaStatus.isGuest
                ? `Sisa ${quotaStatus.exerciseRemaining ?? 0}/1 drill hari ini`
                : `Sisa ${quotaStatus.exerciseRemaining ?? 0}/${quotaStatus.exerciseLimit ?? 3} drill hari ini`}
            </strong>
            <span className="mut" style={{ display: "block", fontSize: 11.5, marginTop: 1 }}>
              Sprint 5 soal, Vocabulary &amp; Mistake Review tetap gratis.
            </span>
          </div>
          <button
            type="button"
            className="chip-pill on"
            style={{ minHeight: 36, padding: "0 13px", fontSize: 12, flex: "none" }}
            onClick={() => (quotaStatus.isGuest ? onOpenAuth() : onOpenPaywall())}
          >
            {quotaStatus.isGuest ? "Masuk" : "Upword Pro"}
          </button>
        </div>
      )}

      {/* Core Practice Section */}
      <div style={{ display: "grid", gap: 10 }}>
        <button
          type="button"
          className="sol c-dune home-action"
          onClick={() => onSelectTool("exercises")}
          style={{ width: "100%", padding: 18, textAlign: "left" }}
        >
          <div className="between" style={{ alignItems: "center", gap: 8 }}>
            <span className="chip">{EXERCISE_TOPICS.length} Topik · A1 ke C1</span>
            <span style={{ fontSize: 12, fontWeight: 700, opacity: 0.9 }}>
              {testedTopicCount}/{EXERCISE_TOPICS.length} diuji
            </span>
          </div>
          <strong
            style={{
              display: "block",
              fontSize: 19,
              lineHeight: 1.24,
              marginTop: 10,
              color: "#ffffff",
            }}
          >
            Exercises &amp; Ringkasan Kaidah
          </strong>
          <p
            style={{
              margin: "4px 0 12px",
              fontSize: 12.5,
              lineHeight: 1.45,
              color: "rgba(255, 255, 255, 0.84)",
            }}
          >
            Latihan terstruktur dari pondasi A1 hingga soal persiapan TOEFL &amp; IELTS.
          </p>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "9px 15px",
              borderRadius: 999,
              background: "#ffffff",
              color: "#09090b",
              fontSize: 12.5,
              fontWeight: 700,
            }}
          >
            <span>Buka {EXERCISE_TOPICS.length} Topik Exercises</span>
            <ArrowRight style={{ width: 14, height: 14 }} />
          </span>
        </button>

        {/* Vocabulary + Mistake Review Core Row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: 10,
          }}
        >
          <button
            type="button"
            className="sol c-mauve home-action"
            onClick={() => onSelectTool("flashcards", { flashcardsTab: "sprint" })}
            style={{
              padding: 15,
              minHeight: 112,
              textAlign: "left",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 10,
            }}
          >
            <div className="between" style={{ alignItems: "center" }}>
              <span className="chip">3.000+ Kata</span>
              <Layers className="i" style={{ width: 16, height: 16 }} />
            </div>
            <div>
              <strong style={{ display: "block", fontSize: 15, color: "#ffffff" }}>
                Vocabulary
              </strong>
              <small style={{ display: "block", fontSize: 11.5, color: "rgba(255,255,255,0.84)" }}>
                Flashcards, Kuis 3K &amp; Tes
              </small>
            </div>
          </button>

          <button
            type="button"
            className="sol c-crimson home-action"
            onClick={() => onSelectTool("vault")}
            style={{
              padding: 15,
              minHeight: 112,
              textAlign: "left",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 10,
            }}
          >
            <div className="between" style={{ alignItems: "center" }}>
              <span className="chip">{mistakeDue > 0 ? `${mistakeDue} Siap` : `${mistakeTotal} Butir`}</span>
              <Archive className="i" style={{ width: 16, height: 16 }} />
            </div>
            <div>
              <strong style={{ display: "block", fontSize: 15, color: "#ffffff" }}>
                Mistake Review
              </strong>
              <small style={{ display: "block", fontSize: 11.5, color: "rgba(255,255,255,0.84)" }}>
                Tuntaskan soal keliru
              </small>
            </div>
          </button>
        </div>

        {/* Dedicated Quick MCQ Pattern & Case Drill Banner */}
        <button
          type="button"
          className="sol c-rose home-action"
          onClick={() => onSelectTool("quick-usage")}
          style={{
            width: "100%",
            padding: "15px 17px",
            textAlign: "left",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
              <span className="chip" style={{ padding: "3px 9px", fontSize: 10.5 }}>
                100 Soal Pilihan Ganda
              </span>
              <span style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.82)" }}>
                A1 - C1
              </span>
            </div>
            <strong style={{ display: "block", fontSize: 15.5, color: "#ffffff", lineHeight: 1.25 }}>
              Latihan Kasus: Since/For, Noun, Tenses &amp; Vocab
            </strong>
            <small
              style={{
                display: "block",
                fontSize: 11.5,
                color: "rgba(255,255,255,0.84)",
                marginTop: 3,
              }}
            >
              Pilihan ganda cepat dengan rumus instan &amp; kontras benar vs salah.
            </small>
          </div>
          <span
            style={{
              width: 36,
              height: 36,
              borderRadius: 999,
              background: "#ffffff",
              color: "#260d1b",
              display: "grid",
              placeItems: "center",
              flex: "none",
            }}
          >
            <ArrowRight style={{ width: 16, height: 16 }} />
          </span>
        </button>

        {/* Sprint & Adaptive Drill Compact Row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: 10,
          }}
        >
          <button
            type="button"
            className="sf home-action"
            onClick={onStartDailySprint}
            style={{
              padding: "12px 14px",
              borderRadius: 20,
              textAlign: "left",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
            }}
          >
            <div style={{ minWidth: 0 }}>
              <strong style={{ display: "block", fontSize: 13.5, color: "var(--ink)" }}>
                Sprint 5 Soal
              </strong>
              <small className="mut" style={{ display: "block", fontSize: 11.5 }}>
                Pemanasan 3 menit
              </small>
            </div>
            <Zap style={{ width: 16, height: 16, flex: "none", color: "var(--ink)" }} />
          </button>

          <button
            type="button"
            className="sf home-action"
            onClick={handleLaunchDrill}
            style={{
              padding: "12px 14px",
              borderRadius: 20,
              textAlign: "left",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
            }}
          >
            <div style={{ minWidth: 0 }}>
              <strong style={{ display: "block", fontSize: 13.5, color: "var(--ink)" }}>
                Drill Adaptif
              </strong>
              <small className="mut" style={{ display: "block", fontSize: 11.5 }}>
                {quotaStatus.isPro
                  ? "Sesuai CEFR · PRO"
                  : `Sisa ${quotaStatus.exerciseRemaining ?? 0}/${quotaStatus.exerciseLimit ?? 3}`}
              </small>
            </div>
            {!exerciseGate.allowed ? (
              <Lock style={{ width: 15, height: 15, flex: "none", color: "var(--mut)" }} />
            ) : (
              <ArrowRight style={{ width: 15, height: 15, flex: "none", color: "var(--ink)" }} />
            )}
          </button>
        </div>
      </div>

      {/* 4 Dedicated Studio Tabs Section */}
      <div style={{ marginTop: 20 }}>
        <div className="between" style={{ alignItems: "baseline", marginBottom: 8 }}>
          <h2
            style={{
              margin: "0 0 0 2px",
              fontSize: 14.5,
              fontWeight: 700,
              color: "var(--ink)",
            }}
          >
            Practice Studios
          </h2>
          <span className="mut" style={{ fontSize: 11.5, fontWeight: 600 }}>
            4 Kategori · {STUDIO_ITEMS.length} Studio
          </span>
        </div>

        {/* 4 Studio Category Tabs */}
        <div className="chips-scroll" role="tablist" aria-label="Pilih kategori studio">
          {STUDIO_GROUPS.map((group) => (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={activeStudioGroup === group.id}
              className={`chip-pill${activeStudioGroup === group.id ? " on" : ""}`}
              style={{ minHeight: 38, padding: "0 14px", fontSize: 12 }}
              onClick={() => setActiveStudioGroup(group.id)}
            >
              {group.label}
            </button>
          ))}
        </div>

        <p
          className="mut"
          style={{ margin: "2px 2px 10px", fontSize: 12, lineHeight: 1.45 }}
        >
          {currentGroupMeta.subtitle}
        </p>

        {/* Focused 3-Card Studio List for Selected Tab */}
        <div className="sf list" style={{ borderRadius: 24 }}>
          {visibleStudios.map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.id}
                type="button"
                className="it"
                style={{ padding: "12px 2px" }}
                onClick={() => {
                  if (tool.launchTool) {
                    onSelectTool(tool.launchTool, {
                      flashcardsTab: tool.flashcardsTab,
                      flashcardsDeck: tool.flashcardsDeck,
                    });
                    return;
                  }
                  const targetTool = tool.id as Exclude<LabToolId, "hub" | "vault" | "exercises">;
                  onSelectTool(
                    targetTool,
                    targetTool === "flashcards"
                      ? { flashcardsTab: "sprint", flashcardsDeck: "oxford" }
                      : undefined,
                  );
                }}
              >
                <span
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 12,
                    background: "var(--ctrl)",
                    border: "1px solid var(--line)",
                    display: "grid",
                    placeItems: "center",
                    flex: "none",
                    color: "var(--ink)",
                  }}
                >
                  <Icon style={{ width: 17, height: 17 }} />
                </span>
                <span style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 8,
                    }}
                  >
                    <b
                      style={{
                        fontSize: 14,
                        color: "var(--ink)",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {tool.title}
                    </b>
                    <span className="mut" style={{ fontSize: 11, fontWeight: 600, flex: "none" }}>
                      {tool.meta}
                    </span>
                  </div>
                  <small
                    className="mut"
                    style={{
                      display: "block",
                      marginTop: 2,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {tool.subtitle}
                  </small>
                </span>
                <ArrowRight className="i mut" style={{ width: 15, height: 15, flex: "none" }} />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
