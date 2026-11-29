import React, { Suspense, useEffect, useMemo, useState } from "react";
import {
  Archive,
  ArrowRight,
  AudioLines,
  BookA,
  FileSearch,
  GitBranch,
  Headphones,
  Layers,
  Link2,
  Lock,
  Mic,
  PenTool,
  Settings2,
  Sparkles,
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
  badge: string;
  surfaceClass: string;
  iconAccent?: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  wide?: boolean;
}> = [
  {
    id: "graded-reading",
    category: "vocab",
    title: "Graded Reading & Audio",
    subtitle: "15 bacaan Pra-A1 ke C1 beraudio US/UK, klik glosarium SRS & isian produksi.",
    badge: "15 BACAAN",
    surfaceClass: "sol c-dune",
    icon: FileSearch,
    wide: true,
  },
  {
    id: "flashcards",
    category: "vocab",
    title: "Oxford 3000 SRS",
    subtitle: "Flip cepat 3.000+ kosakata A1–C1 dengan Leitner SRS & audio US/UK.",
    badge: "3.000+ KATA",
    surfaceClass: "sol c-dune",
    icon: Layers,
    wide: true,
  },
  {
    id: "listening",
    category: "speaking",
    title: "Listening CBT Studio",
    subtitle: "6 track audio IELTS & TOEFL (30 soal), mode ujian 1x putar & transkrip.",
    badge: "6 TRACK",
    surfaceClass: "sol c-graphite",
    icon: Headphones,
  },
  {
    id: "speaking",
    category: "speaking",
    title: "Speaking Simulator",
    subtitle: "8 prompt Cue Card IELTS/TOEFL, timer Prep, rekam mic & skor Band.",
    badge: "8 PROMPT",
    surfaceClass: "sol c-mauve",
    icon: Mic,
  },
  {
    id: "phonetics",
    category: "speaking",
    title: "Phonetics & 44 IPA",
    subtitle: "Soundboard 44 bunyi, minimal pairs, tes telinga & shadowing mic.",
    badge: "44 IPA",
    surfaceClass: "glass sol",
    iconAccent: "ico-rose",
    icon: AudioLines,
  },
  {
    id: "doctor",
    category: "grammar",
    title: "Grammar Doctor",
    subtitle: "Ketuk kata keliru & bedah cacat gramatika kalimat akademis.",
    badge: "BEDAH KALIMAT",
    surfaceClass: "glass sol",
    iconAccent: "ico-crimson",
    icon: Stethoscope,
  },
  {
    id: "writing-pad",
    category: "writing",
    title: "Academic Writing Pad",
    subtitle: "Esai Task 1/2, live word count & linter rubrik IELTS/TOEFL.",
    badge: "RUBRIK PEEL",
    surfaceClass: "sol c-crimson",
    icon: PenTool,
  },
  {
    id: "ielts",
    category: "writing",
    title: "IELTS Reading",
    subtitle: "Latihan wacana ilmiah: TFNG, Matching Headings & Summary.",
    badge: "BAND 8+",
    surfaceClass: "glass sol",
    iconAccent: "ico-graphite",
    icon: FileSearch,
  },
  {
    id: "syntax",
    category: "grammar",
    title: "Syntax & Paraphrase",
    subtitle: "Susun frasa cepat atau tulis mandiri: pasif, nominalisasi, klausa.",
    badge: "PARAPHRASE",
    surfaceClass: "glass sol",
    iconAccent: "ico-mauve",
    icon: GitBranch,
  },
  {
    id: "collocations",
    category: "vocab",
    title: "Academic Collocations",
    subtitle: "Pasangan kata alami & preposisi baku untuk skor Lexical 8+.",
    badge: "BAND 8+ LEXIS",
    surfaceClass: "glass sol",
    iconAccent: "ico-dune",
    icon: Link2,
  },
  {
    id: "vocabulary",
    category: "vocab",
    title: "Register Upgrade",
    subtitle: "Naikkan diksi santai menjadi ungkapan akademis berbobot tinggi.",
    badge: "AWL VAULT",
    surfaceClass: "glass sol",
    iconAccent: "ico-rose",
    icon: BookA,
  },
  {
    id: "matrices",
    category: "grammar",
    title: "6 Master Matrices",
    subtitle: "16 Tenses, 200+ Irregular Verbs, Tanda Baca & Bedah X-Ray.",
    badge: "6 MATRIKS",
    surfaceClass: "sol c-graphite",
    icon: Table2,
    wide: true,
  },
];

const TOOL_TITLES: Record<Exclude<LabToolId, "hub">, string> = {
  exercises: "Exercises (24 Topik)",
  vault: "Bank Khilaf SRS",
  doctor: "Grammar Doctor",
  ielts: "IELTS Reading",
  listening: "Listening CBT Studio",
  speaking: "Speaking Simulator",
  "graded-reading": "Graded Reading & Audio",
  flashcards: "Oxford 3000 SRS",
  "writing-pad": "Academic Writing Pad",
  phonetics: "Phonetics & 44 IPA",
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
            <div className="sf sol" style={{ padding: 24, textAlign: "center" }}>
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
            Latihan Aktif, SRS &amp; 4-Skill Studio
          </p>
          <h1 className="page-title">Praktik</h1>
        </div>
        <button
          type="button"
          className="glass round"
          onClick={onOpenQuizSetup}
          aria-label="Atur jumlah soal dan durasi drill"
        >
          <Settings2 className="i" />
        </button>
      </div>

      {/* Skill Filter Pills */}
      <div className="chips-scroll" role="tablist" aria-label="Filter kategori praktik">
        {[
          { id: "all" as SkillCategory, label: "Semua" },
          { id: "quick" as SkillCategory, label: "Kilat & Khilaf" },
          { id: "vocab" as SkillCategory, label: "Kosakata" },
          { id: "speaking" as SkillCategory, label: "Listening & Speaking" },
          { id: "grammar" as SkillCategory, label: "Grammar" },
          { id: "writing" as SkillCategory, label: "Writing & Reading" },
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

      {/* Metered Quota Strip */}
      {!quotaStatus.isPro && (
        <div className="quota-strip" role="region" aria-label="Kuota latihan harian">
          <div className="quota-strip__info">
            <span className="quota-strip__title">
              {quotaStatus.isGuest
                ? `Mode Tamu · Sisa ${quotaStatus.exerciseRemaining ?? 0}/1 drill terukur hari ini`
                : `Starter · Sisa ${quotaStatus.exerciseRemaining ?? 0}/${quotaStatus.exerciseLimit ?? 3} drill terukur hari ini`}
            </span>
            <span className="quota-strip__sub">
              Sprint 5 Soal, Bank Khilaf SRS, &amp; seluruh 9 studio kemahiran selalu gratis tanpa batas.
            </span>
          </div>
          <button
            type="button"
            className="quota-strip__btn"
            onClick={() => (quotaStatus.isGuest ? onOpenAuth() : onOpenPaywall())}
          >
            {quotaStatus.isGuest ? "Masuk" : "Paket"}
          </button>
        </div>
      )}

      {/* Priority Quick Practice & Mistake SRS Section */}
      {showQuickSection && (
        <div className="space-y-3" style={{ marginTop: 8 }}>
          {/* Structured 24-Topic Exercises Hero Card (.c-dune) */}
          <button
            type="button"
            className="sol c-dune home-action"
            onClick={() => onSelectTool("exercises")}
            style={{ padding: 16, textAlign: "left" }}
          >
            <div className="between" style={{ alignItems: "center", gap: 8, marginBottom: 8 }}>
              <span className="chip" style={{ fontSize: 10, padding: "3px 9px" }}>
                LEVEL 0 KE C1 · {EXERCISE_TOPICS.length} TOPIK
              </span>
              <span className="chip" style={{ fontSize: 10, padding: "3px 9px" }}>
                {testedTopicCount}/{EXERCISE_TOPICS.length} diuji
              </span>
            </div>
            <strong style={{ display: "block", fontSize: 17.5, lineHeight: 1.2 }}>
              Exercises Terstruktur &amp; Rumus Pantangan
            </strong>
            <p style={{ margin: "5px 0 10px", fontSize: 12, lineHeight: 1.4, opacity: 0.9 }}>
              Latih tiap pondasi dari nol (To Be, Noun, Verb, Tenses, Passive, Clauses, Subjunctive, hingga TOEFL/IELTS) dengan bedah 4 lapisan.
            </p>
            <div className="row" style={{ gap: 5, fontSize: 12.5, fontWeight: 700 }}>
              <span>Buka Katalog 24 Topik</span>
              <ArrowRight className="i" style={{ width: 14, height: 14 }} />
            </div>
          </button>

          <div className="bento" style={{ gap: 10, marginTop: 0 }}>
            <button
              type="button"
              className="sol c-crimson bc home-action"
              onClick={onStartDailySprint}
              style={{ minHeight: 132, padding: 15 }}
            >
              <div className="between" style={{ alignItems: "center" }}>
                <span className="chip" style={{ fontSize: 10, padding: "3px 8px" }}>
                  GRATIS
                </span>
                <Zap className="i" style={{ width: 16, height: 16 }} />
              </div>
              <div>
                <strong style={{ display: "block", fontSize: 15.5, lineHeight: 1.2 }}>
                  Sprint 5 Soal
                </strong>
                <small style={{ display: "block", fontSize: 11.5, opacity: 0.88, marginTop: 3 }}>
                  Pemanasan kilat 3 menit dengan Pelatih Instan
                </small>
              </div>
            </button>

            <button
              type="button"
              className="sol c-mauve bc home-action"
              onClick={handleLaunchDrill}
              style={{ minHeight: 132, padding: 15 }}
            >
              <div className="between" style={{ alignItems: "center" }}>
                <span className="chip" style={{ fontSize: 10, padding: "3px 8px" }}>
                  {quotaStatus.isPro
                    ? "PRO"
                    : `${quotaStatus.exerciseRemaining ?? 0}/${quotaStatus.exerciseLimit ?? 3}`}
                </span>
                {!exerciseGate.allowed ? (
                  <Lock className="i" style={{ width: 15, height: 15 }} />
                ) : (
                  <Sparkles className="i" style={{ width: 16, height: 16 }} />
                )}
              </div>
              <div>
                <strong style={{ display: "block", fontSize: 15.5, lineHeight: 1.2 }}>
                  Drill Adaptif
                </strong>
                <small style={{ display: "block", fontSize: 11.5, opacity: 0.88, marginTop: 3 }}>
                  Set terukur sesuai target level CEFR &amp; audio
                </small>
              </div>
            </button>
          </div>

          {/* Bank Khilaf & Bookmark SRS Banner (.c-rose) */}
          <button
            type="button"
            className="sol c-rose home-action"
            onClick={() => onSelectTool("vault")}
            style={{ padding: 16, textAlign: "left" }}
          >
            <div className="between" style={{ alignItems: "center", gap: 8 }}>
              <div className="row" style={{ gap: 10, minWidth: 0, flex: 1 }}>
                <span
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 14,
                    background: "rgba(255,255,255,0.16)",
                    border: "1px solid rgba(255,255,255,0.24)",
                    display: "grid",
                    placeItems: "center",
                    flex: "none",
                  }}
                >
                  <Archive className="i" style={{ width: 18, height: 18 }} />
                </span>
                <div style={{ minWidth: 0 }}>
                  <strong style={{ display: "block", fontSize: 16, lineHeight: 1.2 }}>
                    Bank Khilaf &amp; Bookmark SRS
                  </strong>
                  <small style={{ display: "block", fontSize: 12, opacity: 0.9, marginTop: 2 }}>
                    {mistakeDue > 0
                      ? `${mistakeDue} soal jatuh tempo · ${mistakeTotal} total catatan`
                      : mistakeTotal > 0
                        ? `${mistakeTotal} catatan tersimpan · Siap review kapan saja`
                        : "Semua kesalahan dari Modul, Kuis, & Mock otomatis masuk ke sini"}
                  </small>
                </div>
              </div>
              <ArrowRight className="i" style={{ width: 17, height: 17, flex: "none" }} />
            </div>
          </button>
        </div>
      )}

      {/* Skill Studios Bento */}
      {visibleStudios.length > 0 && (
        <>
          {skillFilter === "all" && <h2 className="sec">Studio Kemahiran Bahasa</h2>}
          <div className="bento" style={{ gap: 10, marginTop: skillFilter === "all" ? 0 : 8 }}>
            {visibleStudios.map((tool) => {
              const Icon = tool.icon;
              const isFrosted = tool.surfaceClass.includes("glass");
              return (
                <button
                  key={tool.id}
                  type="button"
                  className={`${tool.surfaceClass} bc home-action`}
                  onClick={() => onSelectTool(tool.id)}
                  style={{
                    gridColumn: tool.wide ? "1 / -1" : undefined,
                    textAlign: "left",
                    minHeight: tool.wide ? 120 : 144,
                    padding: 15,
                  }}
                >
                  <div className="between" style={{ alignItems: "center", gap: 6 }}>
                    {isFrosted ? (
                      <span
                        className={`home-card-icon ${tool.iconAccent || ""}`}
                        style={{ width: 32, height: 32 }}
                      >
                        <Icon className="i" style={{ width: 15, height: 15 }} />
                      </span>
                    ) : (
                      <span className="chip" style={{ fontSize: 10, padding: "3px 8px" }}>
                        {tool.badge}
                      </span>
                    )}
                    {isFrosted ? (
                      <span className="mut" style={{ fontSize: 10, fontWeight: 700 }}>
                        {tool.badge}
                      </span>
                    ) : (
                      <Icon className="i" style={{ width: 16, height: 16 }} />
                    )}
                  </div>

                  <div style={{ marginTop: 8 }}>
                    <div
                      style={{
                        fontSize: tool.wide ? 17.5 : 15,
                        fontWeight: 700,
                        letterSpacing: "-0.02em",
                        lineHeight: 1.18,
                        marginBottom: 3,
                      }}
                    >
                      {tool.title}
                    </div>
                    <p
                      className={isFrosted ? "mut" : undefined}
                      style={{
                        margin: 0,
                        fontSize: 11.5,
                        lineHeight: 1.38,
                        opacity: isFrosted ? 1 : 0.88,
                      }}
                    >
                      {tool.subtitle}
                    </p>
                  </div>

                  <div className="row" style={{ gap: 4, fontSize: 11.5, fontWeight: 700, marginTop: 8 }}>
                    <span>Buka</span>
                    <ArrowRight className="i" style={{ width: 12, height: 12 }} />
                  </div>
                </button>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
};
