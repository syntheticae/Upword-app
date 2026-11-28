import React, { Suspense } from "react";
import {
  ArrowLeft,
  ArrowRight,
  AudioLines,
  BookA,
  GitBranch,
  Layers,
  Link2,
  PenTool,
  Table2,
} from "lucide-react";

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

import type { AttemptRecord } from "../types";

export type LabToolId =
  | "hub"
  | "flashcards"
  | "writing-pad"
  | "phonetics"
  | "syntax"
  | "matrices"
  | "collocations"
  | "vocabulary";

interface LanguageLabScreenProps {
  activeTool: LabToolId;
  onSelectTool: (tool: LabToolId) => void;
  onRecordAttempt?: (attempt: Omit<AttemptRecord, "id" | "created_at">) => void;
}

const LAB_TOOLS: Array<{
  id: Exclude<LabToolId, "hub">;
  title: string;
  subtitle: string;
  badge: string;
  surfaceClass: string;
  iconAccent?: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  wide?: boolean;
}> = [
  {
    id: "flashcards",
    title: "Oxford 3000 SRS",
    subtitle: "3.000+ kosakata A1-C1 dengan Leitner Spaced Repetition, audio US/UK, & pengecekan arti.",
    badge: "3.000+ WORDS",
    surfaceClass: "sol c-rose",
    icon: Layers,
    wide: true,
  },
  {
    id: "writing-pad",
    title: "Academic Writing Pad",
    subtitle: "Esai Task 1/2, live word count & IELTS/TOEFL linter.",
    badge: "RUBRIK PEEL",
    surfaceClass: "sol c-crimson",
    icon: PenTool,
  },
  {
    id: "phonetics",
    title: "Phonetics & IPA Lab",
    subtitle: "Minimal pairs, stres suku kata, & shadowing aksen US/UK.",
    badge: "44 IPA SOUNDS",
    surfaceClass: "glass sol",
    iconAccent: "ico-dune",
    icon: AudioLines,
  },
  {
    id: "syntax",
    title: "Syntax & Paraphrase Lab",
    subtitle: "Latihan parafrase akademis, nominalisasi, klausa kompleks & inversi.",
    badge: "PARAPHRASE",
    surfaceClass: "glass sol",
    iconAccent: "ico-mauve",
    icon: GitBranch,
  },
  {
    id: "matrices",
    title: "6 Master Matrices",
    subtitle: "200+ Irregular Verbs, 12 Tenses, Punctuation & Clause X-Ray.",
    badge: "6 MATRIKS",
    surfaceClass: "sol c-graphite",
    icon: Table2,
  },
  {
    id: "collocations",
    title: "Academic Collocations",
    subtitle: "Pasangan kata alami untuk skor Lexical Resource Band 8+.",
    badge: "BAND 8+ LEXIS",
    surfaceClass: "sol c-dune",
    icon: Link2,
  },
  {
    id: "vocabulary",
    title: "Register Upgrade Vault",
    subtitle: "Naikkan diksi sehari-hari menjadi ungkapan akademis formal.",
    badge: "AWL VAULT",
    surfaceClass: "glass sol",
    iconAccent: "ico-rose",
    icon: BookA,
  },
];

export const LanguageLabScreen: React.FC<LanguageLabScreenProps> = ({
  activeTool,
  onSelectTool,
  onRecordAttempt,
}) => {
  if (activeTool !== "hub") {
    const meta = LAB_TOOLS.find((t) => t.id === activeTool);
    return (
      <section className="screen" aria-label={meta?.title || "Studio Lab Bahasa"}>
        <div className="qtop" style={{ marginBottom: 14 }}>
          <button
            type="button"
            className="glass round"
            onClick={() => onSelectTool("hub")}
            aria-label="Kembali ke Lab Bahasa"
          >
            <ArrowLeft className="i" />
          </button>
          <span className="glass pill">
            <b className="dot" />
            <span>{meta?.title || "Studio Bahasa"}</span>
          </span>
          <span style={{ width: 44 }} />
        </div>

        <Suspense
          fallback={
            <div className="sf sol" style={{ padding: 24, textAlign: "center" }}>
              <span className="mut" style={{ fontSize: 13 }}>
                Memuat studio {meta?.title}...
              </span>
            </div>
          }
        >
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

  return (
    <section className="screen" aria-label="Lab Bahasa Inggris">
      <div style={{ marginBottom: 14 }}>
        <p className="mut" style={{ margin: "0 0 2px", fontSize: 13 }}>
          7 Studio Pendukung Kemahiran
        </p>
        <h1 className="page-title">
          Lab{" "}
          <em
            style={{
              fontFamily: "var(--font-serif-editorial)",
              fontStyle: "italic",
              fontWeight: 600,
            }}
          >
            Bahasa
          </em>
        </h1>
      </div>

      <div className="quota-strip" role="region" aria-label="Status akses lab bahasa">
        <div className="quota-strip__info">
          <span className="quota-strip__title">Semua 7 Studio Terbuka Gratis</span>
          <span className="quota-strip__sub">
            Oxford 3000 SRS, Writing Linter, Fonetik IPA, Sintaks, Matriks, &amp; Kolokasi bebas dipakai setiap hari.
          </span>
        </div>
      </div>

      <div className="bento" style={{ gap: 11 }}>
        {LAB_TOOLS.map((tool) => {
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
                minHeight: tool.wide ? 136 : 154,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                cursor: "pointer",
              }}
            >
              <div className="between" style={{ alignItems: "center", gap: 6 }}>
                {isFrosted ? (
                  <span className={`home-card-icon ${tool.iconAccent || ""}`}>
                    <Icon className="i" />
                  </span>
                ) : (
                  <span className="chip" style={{ fontSize: 10.5, padding: "4px 9px" }}>
                    {tool.badge}
                  </span>
                )}
                {isFrosted ? (
                  <span className="mut" style={{ fontSize: 10.5, fontWeight: 700 }}>
                    {tool.badge}
                  </span>
                ) : (
                  <Icon className="i" style={{ width: 17, height: 17 }} />
                )}
              </div>

              <div style={{ marginTop: 10 }}>
                <div
                  style={{
                    fontSize: tool.wide ? 19 : 16,
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                    lineHeight: 1.18,
                    marginBottom: 4,
                  }}
                >
                  {tool.title}
                </div>
                <p
                  className={isFrosted ? "mut" : undefined}
                  style={{ margin: 0, fontSize: 12, lineHeight: 1.4, opacity: isFrosted ? 1 : 0.88 }}
                >
                  {tool.subtitle}
                </p>
              </div>

              <div className="row" style={{ gap: 5, fontSize: 12, fontWeight: 700, marginTop: 10 }}>
                <span>Buka Studio</span>
                <ArrowRight className="i" style={{ width: 13, height: 13 }} />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
