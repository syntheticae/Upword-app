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

export type LabToolId =
  | "hub"
  | "exercises"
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

type SkillCategory = "all" | "quick" | "vocab" | "speaking" | "grammar" | "writing";

interface LanguageLabScreenProps {
  quotaStatus: DailyQuotaStatus;
  attempts: AttemptRecord[];
  activeTool: LabToolId;
  initialGradedPassageId?: string;
  onSelectTool: (tool: LabToolId) => void;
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

const STUDIO_ITEMS: Array<{
  id: Exclude<LabToolId, "hub" | "vault" | "exercises">;
  category: Exclude<SkillCategory, "all" | "quick">;
  title: string;
  subtitle: string;
  meta: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
}> = [
  {
    id: "graded-reading",
    category: "vocab",
    title: "Bacaan Bertingkat",
    subtitle: "15 bacaan Pra-A1 ke C1 dengan glosarium SRS & isian produksi.",
    meta: "15 Bacaan",
    icon: BookOpen,
  },
  {
    id: "flashcards",
    category: "vocab",
    title: "Oxford 3000 SRS",
    subtitle: "Kartu kosakata A1 sampai C1 dengan jadwal ulang Leitner.",
    meta: "3.000+ Kata",
    icon: Layers,
  },
  {
    id: "writing-pad",
    category: "writing",
    title: "Academic Writing Pad",
    subtitle: "Latihan esai Task 1/2, hitung kata & evaluasi rubrik PEEL.",
    meta: "Esai & Rubrik",
    icon: PenTool,
  },
  {
    id: "ielts",
    category: "writing",
    title: "IELTS Reading",
    subtitle: "Wacana ilmiah dengan soal TFNG, Matching Headings & Summary.",
    meta: "Band 8+",
    icon: FileSearch,
  },
  {
    id: "doctor",
    category: "grammar",
    title: "Grammar Doctor",
    subtitle: "Temukan kata keliru & bedah kesalahan kalimat akademis.",
    meta: "Bedah Kalimat",
    icon: Stethoscope,
  },
  {
    id: "matrices",
    category: "grammar",
    title: "6 Master Matrices",
    subtitle: "16 Tenses, 200+ Irregular Verbs, tanda baca & struktur cepat.",
    meta: "6 Matriks",
    icon: Table2,
  },
  {
    id: "syntax",
    category: "grammar",
    title: "Syntax & Paraphrase",
    subtitle: "Latihan kalimat pasif, nominalisasi, dan variasi klausa.",
    meta: "Paraphrase",
    icon: GitBranch,
  },
  {
    id: "speaking",
    category: "speaking",
    title: "Speaking Simulator",
    subtitle: "8 prompt Cue Card IELTS/TOEFL, timer persiapan & evaluasi.",
    meta: "8 Prompt",
    icon: Mic,
  },
  {
    id: "listening",
    category: "speaking",
    title: "Dialog & Transkrip",
    subtitle: "6 skenario percakapan akademis IELTS & TOEFL dengan 30 soal.",
    meta: "6 Dialog",
    icon: MessageSquareText,
  },
  {
    id: "phonetics",
    category: "speaking",
    title: "Panduan 44 IPA & Prosodi",
    subtitle: "Tabel 44 bunyi IPA, pasangan kontras, stress kata & kelancaran.",
    meta: "44 IPA",
    icon: AudioLines,
  },
  {
    id: "collocations",
    category: "vocab",
    title: "Academic Collocations",
    subtitle: "Pasangan kata alami & preposisi baku untuk skor Lexical 8+.",
    meta: "Kolokasi",
    icon: Link2,
  },
  {
    id: "vocabulary",
    category: "vocab",
    title: "Register Upgrade",
    subtitle: "Ubah diksi sehari-hari menjadi ungkapan akademis formal.",
    meta: "AWL Vault",
    icon: BookA,
  },
];

const TOOL_TITLES: Record<Exclude<LabToolId, "hub">, string> = {
  exercises: "Latihan 24 Topik",
  vault: "Ulang Salah (SRS)",
  doctor: "Grammar Doctor",
  ielts: "IELTS Reading",
  listening: "Dialog & Transkrip",
  speaking: "Speaking Simulator",
  "graded-reading": "Bacaan Bertingkat",
  flashcards: "Oxford 3000 SRS",
  "writing-pad": "Academic Writing Pad",
  phonetics: "Panduan 44 IPA",
  syntax: "Syntax & Paraphrase",
  matrices: "6 Master Matrices",
  collocations: "Academic Collocations",
  vocabulary: "Register Upgrade",
};

export const LanguageLabScreen: React.FC<LanguageLabScreenProps> = ({
  quotaStatus,
  attempts,
  activeTool,
  initialGradedPassageId,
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
  const [skillFilter, setSkillFilter] = useState<SkillCategory>("all");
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
    const title = TOOL_TITLES[activeTool] || "Studio Praktik";
    return (
      <section className="screen screen-full" aria-label={title}>
        <StudioTopBar
          onBack={onBackFromTool}
          backLabel="Kembali ke Praktik"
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
            />
          )}
          {activeTool === "vault" && <VaultView onStartMistakeDrill={onStartMistakeDrill} />}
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
          {activeTool === "flashcards" && <FlashcardsView onRecordAttempt={onRecordAttempt} />}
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

  const showQuickSection = skillFilter === "all" || skillFilter === "quick";
  const visibleStudios =
    skillFilter === "all"
      ? STUDIO_ITEMS
      : skillFilter === "quick"
        ? []
        : STUDIO_ITEMS.filter((item) => item.category === skillFilter);

  return (
    <section className="screen" aria-label="Pusat Praktik dan Studio Kemahiran">
      <div className="between page-actions" style={{ marginBottom: 4 }}>
        <div>
          <p className="mut" style={{ margin: "0 0 2px", fontSize: 12.5 }}>
            Latihan Aktif &amp; Studio Kemahiran
          </p>
          <h1 className="page-title">Praktik</h1>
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

      {/* Category Filter Pills */}
      <div className="chips-scroll" role="tablist" aria-label="Filter kategori praktik">
        {[
          { id: "all" as SkillCategory, label: "Semua" },
          { id: "quick" as SkillCategory, label: "Utama" },
          { id: "vocab" as SkillCategory, label: "Kosakata" },
          { id: "grammar" as SkillCategory, label: "Grammar" },
          { id: "writing" as SkillCategory, label: "Writing & Reading" },
          { id: "speaking" as SkillCategory, label: "Speaking & IPA" },
        ].map((chip) => (
          <button
            key={chip.id}
            type="button"
            role="tab"
            aria-selected={skillFilter === chip.id}
            className={`chip-pill${skillFilter === chip.id ? " on" : ""}`}
            style={{ minHeight: 38, padding: "0 14px", fontSize: 12 }}
            onClick={() => setSkillFilter(chip.id)}
          >
            {chip.label}
          </button>
        ))}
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
              Sprint 5 soal, Ulang Salah &amp; studio tetap gratis.
            </span>
          </div>
          <button
            type="button"
            className="chip-pill on"
            style={{ minHeight: 36, padding: "0 13px", fontSize: 12, flex: "none" }}
            onClick={() => (quotaStatus.isGuest ? onOpenAuth() : onOpenPaywall())}
          >
            {quotaStatus.isGuest ? "Masuk" : "Paket"}
          </button>
        </div>
      )}

      {/* Priority Practice Cards */}
      {showQuickSection && (
        <div style={{ display: "grid", gap: 10, marginTop: 4 }}>
          <button
            type="button"
            className="sol c-dune home-action"
            onClick={() => onSelectTool("exercises")}
            style={{ width: "100%", padding: 18, textAlign: "left" }}
          >
            <div className="between" style={{ alignItems: "center", gap: 8 }}>
              <span className="chip">{EXERCISE_TOPICS.length} Topik · Pra-A1 ke C1</span>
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
              Latihan Topik &amp; Rumus Pantangan
            </strong>
            <p
              style={{
                margin: "4px 0 12px",
                fontSize: 12.5,
                lineHeight: 1.45,
                color: "rgba(255, 255, 255, 0.84)",
              }}
            >
              Bedah soal bertahap dari dasar hingga persiapan TOEFL &amp; IELTS.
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
              <span>Buka 24 Topik</span>
              <ArrowRight style={{ width: 14, height: 14 }} />
            </span>
          </button>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: 10,
            }}
          >
            <button
              type="button"
              className="sol c-crimson home-action"
              onClick={onStartDailySprint}
              style={{
                padding: 15,
                minHeight: 118,
                textAlign: "left",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div className="between" style={{ alignItems: "center" }}>
                <span className="chip">3 Menit</span>
                <Zap className="i" style={{ width: 17, height: 17 }} />
              </div>
              <div>
                <strong style={{ display: "block", fontSize: 15, color: "#ffffff" }}>
                  Sprint 5 Soal
                </strong>
                <small style={{ display: "block", fontSize: 12, color: "rgba(255,255,255,0.82)" }}>
                  Pemanasan cepat harian
                </small>
              </div>
            </button>

            <button
              type="button"
              className="sol c-mauve home-action"
              onClick={handleLaunchDrill}
              style={{
                padding: 15,
                minHeight: 118,
                textAlign: "left",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div className="between" style={{ alignItems: "center" }}>
                <span className="chip">
                  {quotaStatus.isPro
                    ? "PRO"
                    : `${quotaStatus.exerciseRemaining ?? 0}/${quotaStatus.exerciseLimit ?? 3}`}
                </span>
                {!exerciseGate.allowed ? (
                  <Lock className="i" style={{ width: 16, height: 16 }} />
                ) : (
                  <ArrowRight className="i" style={{ width: 16, height: 16 }} />
                )}
              </div>
              <div>
                <strong style={{ display: "block", fontSize: 15, color: "#ffffff" }}>
                  Drill Adaptif
                </strong>
                <small style={{ display: "block", fontSize: 12, color: "rgba(255,255,255,0.82)" }}>
                  Soal sesuai target CEFR
                </small>
              </div>
            </button>
          </div>

          {/* Monochrome Mistake SRS Row */}
          <button
            type="button"
            className="sf home-action"
            onClick={() => onSelectTool("vault")}
            style={{
              width: "100%",
              padding: "14px 16px",
              borderRadius: 22,
              textAlign: "left",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0, flex: 1 }}>
              <span
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  background: "var(--ctrl)",
                  border: "1px solid var(--line)",
                  display: "grid",
                  placeItems: "center",
                  flex: "none",
                  color: "var(--ink)",
                }}
              >
                <Archive style={{ width: 18, height: 18 }} />
              </span>
              <div style={{ minWidth: 0 }}>
                <strong style={{ display: "block", fontSize: 14.5, color: "var(--ink)" }}>
                  Ulang Salah &amp; Bookmark SRS
                </strong>
                <small className="mut" style={{ display: "block", fontSize: 12, marginTop: 1 }}>
                  {mistakeDue > 0
                    ? `${mistakeDue} jatuh tempo · ${mistakeTotal} tersimpan`
                    : mistakeTotal > 0
                      ? `${mistakeTotal} catatan siap diulang`
                      : "Kesalahan kuis otomatis tersimpan di sini"}
                </small>
              </div>
            </div>
            <ArrowRight className="i mut" style={{ width: 16, height: 16, flex: "none" }} />
          </button>
        </div>
      )}

      {/* Clean Monochrome Studio List */}
      {visibleStudios.length > 0 && (
        <div style={{ marginTop: 18 }}>
          {skillFilter === "all" && (
            <h2
              style={{
                margin: "0 0 10px 2px",
                fontSize: 14,
                fontWeight: 700,
                color: "var(--ink)",
              }}
            >
              Studio Kemahiran
            </h2>
          )}
          <div className="sf list" style={{ borderRadius: 24 }}>
            {visibleStudios.map((tool) => {
              const Icon = tool.icon;
              return (
                <button
                  key={tool.id}
                  type="button"
                  className="it"
                  style={{ padding: "12px 2px" }}
                  onClick={() => onSelectTool(tool.id)}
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
      )}
    </section>
  );
};
