import React, { useEffect } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { SheetPortal } from "../SheetPortal";
import { FormulaDisplay, renderInlineMarkdown } from "../ui/RichMarkdown";
import type { ExerciseTopicMeta } from "../../data/structured-exercises-meta";

interface TopicCheatSheetSheetProps {
  topic: ExerciseTopicMeta | null;
  onClose: () => void;
  onStartPractice?: (topic: ExerciseTopicMeta) => void;
  practiceLabel?: string;
}

/**
 * Full-screen Topic Formula & Rules Guide (replaces cramped bottom sheet).
 */
export const TopicCheatSheetSheet: React.FC<TopicCheatSheetSheetProps> = ({
  topic,
  onClose,
  onStartPractice,
  practiceLabel = "Mulai Latihan Topik Ini",
}) => {
  useEffect(() => {
    if (!topic) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [topic, onClose]);

  if (!topic) return null;

  const { cheatSheet } = topic;

  return (
    <SheetPortal>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Rumus dan Pantangan ${topic.title}`}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 70,
          background: "var(--stage)",
          color: "var(--ink)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Full-Screen Top Bar */}
        <header
          style={{
            flex: "none",
            padding:
              "max(calc(env(safe-area-inset-top, 0px) + 12px), 16px) 18px 12px",
            borderBottom: "1px solid var(--line)",
            background: "var(--stage)",
            display: "grid",
            gridTemplateColumns: "40px minmax(0, 1fr) 40px",
            alignItems: "center",
            gap: 10,
          }}
        >
          <button
            type="button"
            className="studio-topbar__back"
            onClick={onClose}
            aria-label="Kembali ke daftar topik"
          >
            <ArrowLeft className="i" style={{ width: 17, height: 17 }} />
          </button>
          <div style={{ textAlign: "center", minWidth: 0 }}>
            <span
              style={{
                display: "block",
                fontSize: 13.5,
                fontWeight: 700,
                color: "var(--ink)",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              Topik {topic.code} · {topic.cefrLevel}
            </span>
          </div>
          <span aria-hidden="true" />
        </header>

        {/* Full-Screen Scrollable Content */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            WebkitOverflowScrolling: "touch",
            padding: "18px 18px 28px",
          }}
        >
          <div
            style={{
              maxWidth: 680,
              marginInline: "auto",
              display: "grid",
              gap: 18,
            }}
          >
            {/* Title Block */}
            <div>
              <h1
                style={{
                  margin: "0 0 6px",
                  fontSize: 22,
                  fontWeight: 700,
                  lineHeight: 1.24,
                  letterSpacing: "-0.02em",
                  color: "var(--ink)",
                }}
              >
                {topic.title}
              </h1>
              <p className="mut" style={{ margin: 0, fontSize: 13.5, lineHeight: 1.45 }}>
                Kunci cepat:{" "}
                <strong style={{ color: "var(--ink)" }}>
                  {renderInlineMarkdown(topic.focusRule)}
                </strong>
              </p>
            </div>

            {/* 1. Rumus Inti */}
            <section className="sf" style={{ padding: 16, borderRadius: 22, display: "grid", gap: 10 }}>
              <span className="eyebrow">1. Rumus Inti</span>
              {cheatSheet.coreFormula.map((rule, idx) => (
                <div
                  key={`m-form-${idx}`}
                  style={{
                    padding: "12px",
                    borderRadius: 16,
                    background: "var(--ctrl)",
                    border: "1px solid var(--line)",
                    display: "grid",
                    gridTemplateColumns: "22px minmax(0, 1fr)",
                    gap: 10,
                    alignItems: "start",
                  }}
                >
                  <span
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: "50%",
                      background: "var(--cta)",
                      color: "var(--ctat)",
                      fontSize: 11,
                      fontWeight: 700,
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    {idx + 1}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <FormulaDisplay text={rule} />
                  </div>
                </div>
              ))}
            </section>

            {/* 2. Pantangan Mutlak */}
            <section className="sf" style={{ padding: 16, borderRadius: 22, display: "grid", gap: 10 }}>
              <div
                className="row"
                style={{
                  gap: 6,
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  color: "var(--bad)",
                }}
              >
                <AlertTriangle className="i" style={{ width: 13, height: 13 }} />
                <span>2. Pantangan Mutlak</span>
              </div>
              {cheatSheet.forbiddenRules.map((rule, idx) => (
                <div
                  key={`m-forb-${idx}`}
                  style={{
                    padding: "11px 12px",
                    borderRadius: 14,
                    background: "var(--ao-error-bg)",
                    border: "1px solid var(--ao-error-border)",
                    fontSize: 13,
                    lineHeight: 1.48,
                    color: "var(--ink)",
                    display: "flex",
                    gap: 8,
                    alignItems: "flex-start",
                  }}
                >
                  <XCircle
                    className="i"
                    style={{
                      width: 15,
                      height: 15,
                      color: "var(--bad)",
                      flex: "none",
                      marginTop: 2,
                    }}
                  />
                  <span>{renderInlineMarkdown(rule)}</span>
                </div>
              ))}
            </section>

            {/* 3. Kata Pemicu */}
            <section className="sf" style={{ padding: 16, borderRadius: 22, display: "grid", gap: 10 }}>
              <span className="eyebrow">3. Kata Pemicu &amp; Penanda</span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {cheatSheet.triggerWords.map((word, idx) => (
                  <span
                    key={`m-trig-${idx}`}
                    style={{
                      padding: "6px 11px",
                      borderRadius: 999,
                      background: "var(--ctrl)",
                      border: "1px solid var(--line-strong)",
                      fontSize: 12,
                      fontWeight: 600,
                      color: "var(--ink)",
                    }}
                  >
                    {word}
                  </span>
                ))}
              </div>
            </section>

            {/* 4. Salah vs Benar */}
            <section className="sf" style={{ padding: 16, borderRadius: 22, display: "grid", gap: 10 }}>
              <span className="eyebrow">4. Contoh Salah vs Benar</span>
              {cheatSheet.contrastPairs.map((pair, idx) => (
                <div
                  key={`m-pair-${idx}`}
                  style={{
                    padding: 12,
                    borderRadius: 14,
                    background: "var(--ctrl)",
                    border: "1px solid var(--line)",
                    display: "grid",
                    gap: 6,
                    fontSize: 13,
                    lineHeight: 1.45,
                  }}
                >
                  <div
                    className="row"
                    style={{ gap: 6, alignItems: "flex-start", color: "var(--bad)" }}
                  >
                    <XCircle
                      className="i"
                      style={{ width: 14, height: 14, flex: "none", marginTop: 3 }}
                    />
                    <span style={{ textDecoration: "line-through" }}>{pair.wrong}</span>
                  </div>
                  <div
                    className="row"
                    style={{
                      gap: 6,
                      alignItems: "flex-start",
                      color: "var(--ok)",
                      fontWeight: 700,
                    }}
                  >
                    <CheckCircle2
                      className="i"
                      style={{ width: 14, height: 14, flex: "none", marginTop: 3 }}
                    />
                    <span>{pair.right}</span>
                  </div>
                  <p className="mut" style={{ margin: 0, fontSize: 12, paddingLeft: 20 }}>
                    {renderInlineMarkdown(pair.why)}
                  </p>
                </div>
              ))}
            </section>
          </div>
        </div>

        {/* Sticky Full-Screen Bottom CTA */}
        {onStartPractice && (
          <footer
            style={{
              flex: "none",
              padding:
                "12px 18px max(calc(env(safe-area-inset-bottom, 0px) + 14px), 18px)",
              borderTop: "1px solid var(--line)",
              background: "var(--stage)",
            }}
          >
            <div style={{ maxWidth: 680, marginInline: "auto" }}>
              <button
                type="button"
                className="cta"
                style={{ marginTop: 0, minHeight: 48, fontSize: 14 }}
                onClick={() => {
                  onClose();
                  onStartPractice(topic);
                }}
              >
                <span>{practiceLabel}</span>
                <ArrowRight className="i" style={{ width: 15, height: 15 }} />
              </button>
            </div>
          </footer>
        )}
      </div>
    </SheetPortal>
  );
};
