import React, { useState } from "react";
import { AlertTriangle, BookOpen, ChevronDown, ChevronUp, Microscope, Sparkles } from "lucide-react";
import { FormulaDisplay, renderInlineMarkdown } from "../ui/RichMarkdown";
import type { FourLayerExplanation } from "../../types";

interface FourLayerExplanationCardProps {
  fourLayer?: FourLayerExplanation;
  plainExplanation?: string;
  userAnswer?: string;
  isCorrect?: boolean;
  onOpenCheatSheet?: () => void;
}

export const FourLayerExplanationCard: React.FC<FourLayerExplanationCardProps> = ({
  fourLayer,
  plainExplanation,
  userAnswer,
  isCorrect,
  onOpenCheatSheet,
}) => {
  const [showDeepBreakdown, setShowDeepBreakdown] = useState<boolean>(isCorrect === false);
  if (!fourLayer) {
    return (
      <div>
        {plainExplanation && (
          <p style={{ margin: 0, color: "var(--ink)", opacity: 0.92, fontSize: 13, lineHeight: 1.5 }}>
            {renderInlineMarkdown(plainExplanation)}
          </p>
        )}
      </div>
    );
  }

  return (
    <div style={{ display: "grid", gap: 10, marginTop: 8 }}>
      {/* Layer 1: Rumus Inti */}
      <div
        style={{
          padding: "10px 12px",
          borderRadius: 14,
          background: "var(--ctrl)",
          border: "1px solid var(--line)",
        }}
      >
        <div
          className="between"
          style={{ alignItems: "center", gap: 8, marginBottom: 4 }}
        >
          <span
            className="row"
            style={{
              gap: 5,
              fontSize: 10.5,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.04em",
              color: "var(--ok)",
            }}
          >
            <Sparkles className="i" style={{ width: 12, height: 12 }} />
            1. Rumus Inti
          </span>
          {onOpenCheatSheet && (
            <button
              type="button"
              className="chip-pill"
              style={{
                minHeight: 30,
                padding: "0 10px",
                fontSize: 11,
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
              }}
              onClick={onOpenCheatSheet}
            >
              <BookOpen className="i" style={{ width: 12, height: 12 }} />
              <span>Rumus</span>
            </button>
          )}
        </div>
        <FormulaDisplay text={fourLayer.formula} />
      </div>

      {/* Layer 2: Pantangan & Jebakan */}
      <div
        style={{
          padding: "10px 12px",
          borderRadius: 14,
          background: "var(--ao-error-bg)",
          border: "1px solid var(--ao-error-border)",
        }}
      >
        <div
          className="row"
          style={{
            gap: 5,
            fontSize: 10.5,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.04em",
            color: "var(--bad)",
            marginBottom: 4,
          }}
        >
          <AlertTriangle className="i" style={{ width: 12, height: 12 }} />
          <span>2. Pantangan &amp; Jebakan</span>
        </div>
        <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.45, color: "var(--ink)" }}>
          {renderInlineMarkdown(fourLayer.forbiddenRule)}
        </p>
      </div>

      {/* Progressive Toggle for Layer 3 & 4 */}
      <button
        type="button"
        onClick={() => setShowDeepBreakdown((v) => !v)}
        className="chip-pill"
        style={{
          width: "100%",
          minHeight: 38,
          padding: "6px 12px",
          fontSize: 11.5,
          fontWeight: 700,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8,
        }}
      >
        <span className="row" style={{ gap: 6 }}>
          <Microscope className="i" style={{ width: 13, height: 13 }} />
          <span>
            {showDeepBreakdown
              ? "Sembunyikan Bedah S-V-O & Opsi A-D"
              : "Kenapa? Lihat Bedah S-V-O & Opsi A-D"}
          </span>
        </span>
        {showDeepBreakdown ? (
          <ChevronUp className="i" style={{ width: 14, height: 14 }} />
        ) : (
          <ChevronDown className="i" style={{ width: 14, height: 14 }} />
        )}
      </button>

      {showDeepBreakdown && (
        <div style={{ display: "grid", gap: 10 }}>
          {/* Layer 3: Bedah Kalimat */}
          <div
            style={{
              padding: "10px 12px",
              borderRadius: 14,
              background: "var(--ctrl)",
              border: "1px solid var(--line)",
            }}
          >
            <div
              className="row"
              style={{
                gap: 5,
                fontSize: 10.5,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.04em",
                color: "var(--mut)",
                marginBottom: 4,
              }}
            >
              <Microscope className="i" style={{ width: 12, height: 12 }} />
              <span>3. Bedah Anatomi Kalimat</span>
            </div>
            <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.45, color: "var(--ink)", opacity: 0.9 }}>
              {renderInlineMarkdown(fourLayer.sentenceAnatomy)}
            </p>
          </div>

          {/* Layer 4: Analisis Opsi */}
          {fourLayer.optionBreakdown.length > 0 && (
            <div style={{ display: "grid", gap: 6 }}>
              <div
                style={{
                  fontSize: 10.5,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                  color: "var(--mut)",
                }}
              >
                4. Analisis Opsi A - D
              </div>
              {fourLayer.optionBreakdown.map((item, idx) => {
                const letter = String.fromCharCode(65 + idx);
                const isWrongPick =
                  !item.isCorrect &&
                  Boolean(userAnswer) &&
                  userAnswer?.trim().toLowerCase() === item.option.trim().toLowerCase();
                return (
                  <div
                    key={`m-opt-${letter}-${item.option}`}
                    className={
                      item.isCorrect
                        ? "glass-state-ok"
                        : isWrongPick
                          ? "glass-state-wrong"
                          : undefined
                    }
                    style={{
                      padding: "8px 10px",
                      borderRadius: 12,
                      border:
                        !item.isCorrect && !isWrongPick
                          ? "1px solid var(--line)"
                          : undefined,
                      background:
                        !item.isCorrect && !isWrongPick ? "transparent" : undefined,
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
                        background: item.isCorrect
                          ? "var(--cta)"
                          : "var(--ctrl)",
                        border: isWrongPick
                          ? "1px dashed var(--line-strong)"
                          : "none",
                        color: item.isCorrect
                          ? "var(--ctat)"
                          : isWrongPick
                            ? "var(--mut)"
                            : "var(--ink)",
                        fontSize: 10.5,
                        fontWeight: 700,
                        display: "grid",
                        placeItems: "center",
                        flex: "none",
                        marginTop: 1,
                      }}
                    >
                      {letter}
                    </span>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ fontSize: 12.5, fontWeight: 700, color: "var(--ink)" }}>
                        {item.option}{" "}
                        {item.isCorrect && (
                          <span style={{ color: "var(--ok)", fontSize: 11 }}>(Benar)</span>
                        )}
                        {isWrongPick && (
                          <span style={{ color: "var(--bad)", fontSize: 11 }}>(Pilihanmu)</span>
                        )}
                      </div>
                      <p className="mut" style={{ margin: "2px 0 0", fontSize: 11.5, lineHeight: 1.4 }}>
                        {renderInlineMarkdown(item.reason)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
