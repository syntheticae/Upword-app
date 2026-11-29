import React, { useEffect } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Sparkles,
  X,
  XCircle,
} from "lucide-react";
import { SheetPortal } from "../SheetPortal";
import type { ExerciseTopicMeta } from "../../data/structured-exercises-meta";

interface TopicCheatSheetSheetProps {
  topic: ExerciseTopicMeta | null;
  onClose: () => void;
  onStartPractice?: (topic: ExerciseTopicMeta) => void;
  practiceLabel?: string;
}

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
        className="shade"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={`Rumus dan Pantangan ${topic.title}`}
      >
        <div
          className="sheet"
          onClick={(e) => e.stopPropagation()}
          style={{
            maxHeight: "88vh",
            display: "flex",
            flexDirection: "column",
            paddingBottom: "max(18px, env(safe-area-inset-bottom))",
          }}
        >
          <div className="sheet-handle" aria-hidden="true" />

          {/* Header */}
          <div className="between" style={{ alignItems: "flex-start", gap: 10, marginBottom: 12 }}>
            <div style={{ minWidth: 0, flex: 1 }}>
              <span
                className="chip"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  fontSize: 10.5,
                  padding: "3px 9px",
                  background: "var(--ctrl)",
                  color: "var(--ink)",
                }}
              >
                <BookOpen className="i" style={{ width: 12, height: 12 }} />
                Topik {topic.code} · {topic.cefrLevel}
              </span>
              <h2
                style={{
                  margin: "6px 0 3px",
                  fontSize: 18,
                  fontWeight: 700,
                  lineHeight: 1.25,
                  color: "var(--ink)",
                }}
              >
                {topic.title}
              </h2>
              <p className="mut" style={{ margin: 0, fontSize: 12, lineHeight: 1.4 }}>
                Kunci cepat: <strong style={{ color: "var(--ink)" }}>{topic.focusRule}</strong>
              </p>
            </div>
            <button
              type="button"
              className="sf round"
              onClick={onClose}
              aria-label="Tutup rumus topik"
              style={{ flex: "none" }}
            >
              <X className="i" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div
            style={{
              overflowY: "auto",
              WebkitOverflowScrolling: "touch",
              display: "grid",
              gap: 14,
              paddingRight: 2,
            }}
          >
            {/* 1. Rumus Inti */}
            <div style={{ display: "grid", gap: 7 }}>
              <div
                className="row"
                style={{
                  gap: 6,
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  color: "var(--mut)",
                }}
              >
                <Sparkles className="i" style={{ width: 13, height: 13, color: "var(--ink)" }} />
                <span>1. Rumus Inti (Pola Wajib)</span>
              </div>
              {cheatSheet.coreFormula.map((rule, idx) => (
                <div
                  key={`m-form-${idx}`}
                  style={{
                    padding: "10px 12px",
                    borderRadius: 16,
                    background: "var(--ctrl)",
                    border: "1px solid var(--line)",
                    fontSize: 12.5,
                    lineHeight: 1.45,
                    fontWeight: 600,
                    color: "var(--ink)",
                    display: "flex",
                    gap: 8,
                    alignItems: "flex-start",
                  }}
                >
                  <span
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: 999,
                      background: "var(--ink)",
                      color: "var(--bg)",
                      fontSize: 10.5,
                      fontWeight: 700,
                      display: "grid",
                      placeItems: "center",
                      flex: "none",
                      marginTop: 1,
                    }}
                  >
                    {idx + 1}
                  </span>
                  <span>{rule}</span>
                </div>
              ))}
            </div>

            {/* 2. Pantangan Mutlak */}
            <div style={{ display: "grid", gap: 7 }}>
              <div
                className="row"
                style={{
                  gap: 6,
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  color: "var(--bad)",
                }}
              >
                <AlertTriangle className="i" style={{ width: 13, height: 13 }} />
                <span>2. Pantangan Mutlak (Jangan Ketemu!)</span>
              </div>
              {cheatSheet.forbiddenRules.map((rule, idx) => (
                <div
                  key={`m-forb-${idx}`}
                  style={{
                    padding: "10px 12px",
                    borderRadius: 16,
                    background: "rgba(225, 29, 72, 0.08)",
                    border: "1px solid rgba(225, 29, 72, 0.28)",
                    fontSize: 12.5,
                    lineHeight: 1.45,
                    color: "var(--ink)",
                    display: "flex",
                    gap: 8,
                    alignItems: "flex-start",
                  }}
                >
                  <XCircle
                    className="i"
                    style={{ width: 15, height: 15, color: "var(--bad)", flex: "none", marginTop: 2 }}
                  />
                  <span>{rule}</span>
                </div>
              ))}
            </div>

            {/* 3. Kata Pemicu */}
            <div style={{ display: "grid", gap: 7 }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  color: "var(--mut)",
                }}
              >
                3. Kata Pemicu &amp; Penanda Cepat
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {cheatSheet.triggerWords.map((word, idx) => (
                  <span
                    key={`m-trig-${idx}`}
                    style={{
                      padding: "6px 10px",
                      borderRadius: 999,
                      background: "var(--ctrl)",
                      border: "1px solid var(--line)",
                      fontSize: 11.5,
                      fontWeight: 600,
                      color: "var(--ink)",
                    }}
                  >
                    {word}
                  </span>
                ))}
              </div>
            </div>

            {/* 4. Salah vs Benar */}
            <div style={{ display: "grid", gap: 8 }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  color: "var(--mut)",
                }}
              >
                4. Contoh Salah vs Benar
              </div>
              {cheatSheet.contrastPairs.map((pair, idx) => (
                <div
                  key={`m-pair-${idx}`}
                  style={{
                    padding: 12,
                    borderRadius: 16,
                    background: "var(--ctrl)",
                    border: "1px solid var(--line)",
                    display: "grid",
                    gap: 6,
                    fontSize: 12.5,
                    lineHeight: 1.42,
                  }}
                >
                  <div className="row" style={{ gap: 6, alignItems: "flex-start", color: "var(--bad)" }}>
                    <XCircle className="i" style={{ width: 14, height: 14, flex: "none", marginTop: 2 }} />
                    <span style={{ textDecoration: "line-through" }}>{pair.wrong}</span>
                  </div>
                  <div
                    className="row"
                    style={{ gap: 6, alignItems: "flex-start", color: "var(--ok)", fontWeight: 700 }}
                  >
                    <CheckCircle2 className="i" style={{ width: 14, height: 14, flex: "none", marginTop: 2 }} />
                    <span>{pair.right}</span>
                  </div>
                  <p className="mut" style={{ margin: 0, fontSize: 11.5, paddingLeft: 20 }}>
                    {pair.why}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Sticky Footer */}
          {onStartPractice && (
            <button
              type="button"
              className="cta"
              style={{ marginTop: 14, flex: "none" }}
              onClick={() => {
                onClose();
                onStartPractice(topic);
              }}
            >
              <span>{practiceLabel}</span>
              <ArrowRight className="i" style={{ width: 15, height: 15 }} />
            </button>
          )}
        </div>
      </div>
    </SheetPortal>
  );
};
