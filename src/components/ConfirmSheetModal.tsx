import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import { SheetPortal } from "./SheetPortal";

interface ConfirmSheetModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  isDestructive?: boolean;
  requireKeyword?: string;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmSheetModal: React.FC<ConfirmSheetModalProps> = ({
  isOpen,
  title,
  message,
  confirmLabel = "Lanjutkan",
  cancelLabel = "Batal",
  isDestructive = false,
  requireKeyword,
  loading = false,
  onConfirm,
  onCancel,
}) => {
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (!isOpen) {
      setTyped("");
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !loading) onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, loading, onCancel]);

  if (!isOpen) return null;

  const keywordValid =
    !requireKeyword ||
    typed.trim().toLowerCase() === requireKeyword.trim().toLowerCase();

  return (
    <SheetPortal><div
      className="shade"
      onClick={() => !loading && onCancel()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-sheet-title"
    >
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" aria-hidden="true" />
        <div className="between" style={{ alignItems: "center", marginBottom: 12 }}>
          <h2
            id="confirm-sheet-title"
            style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-0.02em", margin: 0 }}
          >
            {title}
          </h2>
          <button
            type="button"
            className="sf round"
            onClick={onCancel}
            disabled={loading}
            aria-label="Tutup dialog"
          >
            <X className="i" />
          </button>
        </div>

        <p className="mut" style={{ fontSize: 14.5, lineHeight: 1.55, margin: "0 0 16px" }}>
          {message}
        </p>

        {requireKeyword && (
          <div style={{ marginBottom: 16 }}>
            <label
              htmlFor="confirm-keyword-input"
              style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 8 }}
            >
              Ketik &ldquo;{requireKeyword}&rdquo; untuk konfirmasi:
            </label>
            <input
              id="confirm-keyword-input"
              type="text"
              className="field-input"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              placeholder={requireKeyword}
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              disabled={loading}
            />
          </div>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <button
            type="button"
            className="cta"
            style={{
              marginTop: 0,
              background: "var(--cta)",
              color: "var(--ctat)",
              border: isDestructive ? "1px solid var(--line-strong)" : undefined,
            }}
            disabled={!keywordValid || loading}
            onClick={onConfirm}
          >
            {loading ? "Memproses..." : confirmLabel}
          </button>
          <button
            type="button"
            className="cta-soft"
            disabled={loading}
            onClick={onCancel}
          >
            {cancelLabel}
          </button>
        </div>
      </div>
    </div></SheetPortal>
  );
};
