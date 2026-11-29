import React, { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  Keyboard,
  Sparkles,
  Square,
  Volume2,
  XCircle,
} from "lucide-react";
import {
  GRADED_INPUT_PASSAGES,
  getGradedPassageById,
  type GradedCefrLevel,
} from "../../data/graded-input-library";
import { InteractivePassageReader } from "./InteractivePassageReader";
import { checkProductionAnswer } from "../../lib/productionDrill";
import { getPreferredDialect, playTextToSpeech, stopTextToSpeech } from "../../services/speech";
import { triggerSelectionHaptic } from "../../lib/haptics";

const CEFR_FILTERS: Array<{ id: "all" | "A1" | GradedCefrLevel; label: string }> = [
  { id: "all", label: "Semua (15)" },
  { id: "A1", label: "Pra-A1/A1" },
  { id: "A2", label: "A2" },
  { id: "B1", label: "B1" },
  { id: "B2", label: "B2" },
  { id: "C1", label: "C1" },
];

interface GradedInputViewProps {
  initialPassageId?: string;
}

export const GradedInputView: React.FC<GradedInputViewProps> = ({ initialPassageId }) => {
  const [levelFilter, setLevelFilter] = useState<"all" | "A1" | GradedCefrLevel>("all");
  const [selectedId, setSelectedId] = useState<string>(
    () => getGradedPassageById(initialPassageId)?.id || GRADED_INPUT_PASSAGES[0].id,
  );
  const [audioRate, setAudioRate] = useState<0.85 | 1>(0.85);
  const [speaking, setSpeaking] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [clozeInput, setClozeInput] = useState("");
  const [clozeSubmitted, setClozeSubmitted] = useState(false);

  useEffect(() => {
    const matched = getGradedPassageById(initialPassageId);
    if (matched) setSelectedId(matched.id);
  }, [initialPassageId]);

  useEffect(() => {
    setAnswers({});
    setClozeInput("");
    setClozeSubmitted(false);
    stopTextToSpeech();
    setSpeaking(false);
  }, [selectedId]);

  useEffect(() => {
    return () => {
      stopTextToSpeech();
    };
  }, []);

  const filteredPassages = useMemo(() => {
    if (levelFilter === "all") return GRADED_INPUT_PASSAGES;
    if (levelFilter === "A1") {
      return GRADED_INPUT_PASSAGES.filter((p) => p.cefr === "Pra-A1" || p.cefr === "A1");
    }
    return GRADED_INPUT_PASSAGES.filter((p) => p.cefr === levelFilter);
  }, [levelFilter]);

  const activePassage =
    getGradedPassageById(selectedId) || filteredPassages[0] || GRADED_INPUT_PASSAGES[0];

  const handleToggleAudio = () => {
    void triggerSelectionHaptic();
    if (speaking) {
      stopTextToSpeech();
      setSpeaking(false);
      return;
    }
    setSpeaking(true);
    playTextToSpeech(activePassage.text, {
      lang: getPreferredDialect(),
      rate: audioRate,
      onEnd: () => setSpeaking(false),
      onError: () => setSpeaking(false),
    });
  };

  const clozeCorrect =
    clozeSubmitted && checkProductionAnswer(clozeInput, activePassage.productionCloze.answer);

  return (
    <div className="space-y-4">
      {/* CEFR Level Filter Chips */}
      <div className="chips-scroll" role="tablist" aria-label="Filter level CEFR bacaan">
        {CEFR_FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={levelFilter === f.id}
            className={`chip-pill${levelFilter === f.id ? " on" : ""}`}
            style={{ minHeight: 38, padding: "0 13px", fontSize: 12 }}
            onClick={() => setLevelFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Passage Horizontal Selector */}
      <div className="chips-scroll" aria-label="Pilih bacaan bertingkat">
        {filteredPassages.map((p) => {
          const isActive = p.id === activePassage.id;
          return (
            <button
              key={p.id}
              type="button"
              className={`chip-pill${isActive ? " on" : ""}`}
              style={{
                minHeight: 46,
                padding: "6px 14px",
                textAlign: "left",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: 2,
              }}
              onClick={() => {
                void triggerSelectionHaptic();
                setSelectedId(p.id);
              }}
            >
              <span style={{ fontSize: 10, opacity: 0.75, fontWeight: 700 }}>
                {p.cefr} · {p.wordCount} kata
              </span>
              <span style={{ fontSize: 12, fontWeight: 700 }}>{p.title}</span>
            </button>
          );
        })}
      </div>

      {/* Audio Narration Bar */}
      <div className="sf sol" style={{ padding: 14, borderRadius: 22 }}>
        <div className="between" style={{ alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <div className="row" style={{ gap: 6 }}>
            {([0.85, 1] as const).map((r) => (
              <button
                key={r}
                type="button"
                className={`chip-pill${audioRate === r ? " on" : ""}`}
                style={{ minHeight: 36, padding: "0 11px", fontSize: 11.5 }}
                onClick={() => setAudioRate(r)}
              >
                {r === 0.85 ? "0.85x Jelas" : "1.0x Normal"}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="chip-pill on"
            style={{ minHeight: 40, padding: "0 14px", fontSize: 12, display: "inline-flex", alignItems: "center", gap: 6 }}
            onClick={handleToggleAudio}
          >
            {speaking ? <Square style={{ width: 12, height: 12, fill: "currentColor" }} /> : <Volume2 style={{ width: 14, height: 14 }} />}
            <span>{speaking ? "Stop Audio" : "Dengarkan Bacaan"}</span>
          </button>
        </div>
      </div>

      {/* Interactive Passage Reader */}
      <div className="sf sol" style={{ padding: 16, borderRadius: 24 }}>
        <InteractivePassageReader
          passageKey={activePassage.id}
          title={activePassage.title}
          wordCount={activePassage.wordCount}
          text={activePassage.text}
          preferredDialect={getPreferredDialect()}
          compactMobile
        />
      </div>

      {/* Target Grammar & Key Chunks */}
      <div className="sf sol" style={{ padding: 16, borderRadius: 22 }}>
        <strong style={{ fontSize: 13, display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
          <Sparkles style={{ width: 14, height: 14 }} />
          Fokus Tata Bahasa &amp; Frasa Inti
        </strong>
        <p className="mut" style={{ margin: "0 0 10px", fontSize: 12.5, lineHeight: 1.45 }}>
          {activePassage.targetGrammarNote}
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {activePassage.keyChunks.map((c) => (
            <div
              key={c.chunk}
              style={{
                padding: "8px 12px",
                borderRadius: 12,
                background: "var(--ctrl)",
                fontSize: 12.5,
              }}
            >
              <strong>{c.chunk}</strong> · <span className="mut">{c.meaningId}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 2 Comprehension Questions */}
      <div className="sf sol" style={{ padding: 16, borderRadius: 22 }}>
        <strong style={{ fontSize: 13, display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
          <BookOpen style={{ width: 14, height: 14 }} />
          Cek Pemahaman (2 Soal)
        </strong>
        <div className="space-y-4">
          {activePassage.comprehensionQuestions.map((q, qIdx) => {
            const picked = answers[q.id];
            const isRight = picked === q.correctAnswer;
            return (
              <div key={q.id} style={{ padding: 12, borderRadius: 16, background: "var(--ctrl)" }}>
                <p style={{ margin: "0 0 8px", fontSize: 13, fontWeight: 700, lineHeight: 1.35 }}>
                  {qIdx + 1}. {q.question}
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {q.options.map((opt) => {
                    const chosen = picked === opt;
                    const correctOpt = opt === q.correctAnswer;
                    let cls = "";
                    if (picked) {
                      if (correctOpt) cls = " ok";
                      else if (chosen) cls = " no";
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={Boolean(picked)}
                        onClick={() => {
                          void triggerSelectionHaptic();
                          setAnswers((prev) => ({ ...prev, [q.id]: opt }));
                        }}
                        className={`opt${cls}`}
                        style={{ minHeight: 42, padding: "8px 12px", marginBottom: 0, fontSize: 12.5 }}
                      >
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
                {picked && (
                  <p
                    style={{
                      margin: "8px 0 0",
                      fontSize: 12,
                      fontWeight: 600,
                      color: isRight ? "var(--ok)" : "var(--bad)",
                    }}
                  >
                    {isRight ? "Tepat! " : "Belum tepat. "}
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 1 Active Production Cloze */}
      <div className="sf sol" style={{ padding: 16, borderRadius: 22 }}>
        <strong style={{ fontSize: 13, display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
          <Keyboard style={{ width: 14, height: 14 }} />
          Recall Produksi Aktif (1 Isian)
        </strong>
        <p style={{ margin: "0 0 4px", fontSize: 14, fontWeight: 700, lineHeight: 1.4 }}>
          {activePassage.productionCloze.promptWithBlank}
        </p>
        <p className="mut" style={{ margin: "0 0 10px", fontSize: 12 }}>
          Petunjuk: {activePassage.productionCloze.hintId}
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (clozeInput.trim()) {
              void triggerSelectionHaptic();
              setClozeSubmitted(true);
            }
          }}
          style={{ display: "flex", gap: 8 }}
        >
          <input
            type="text"
            value={clozeInput}
            onChange={(e) => {
              setClozeInput(e.target.value);
              if (clozeSubmitted) setClozeSubmitted(false);
            }}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="Ketik kata pengisi ___ ..."
            style={{
              flex: 1,
              minHeight: 44,
              padding: "0 12px",
              borderRadius: 14,
              border: "1px solid var(--line)",
              background: "var(--ctrl)",
              color: "var(--ink)",
              fontSize: 14,
              fontWeight: 600,
              fontFamily: "inherit",
            }}
          />
          <button
            type="submit"
            className="cta"
            disabled={!clozeInput.trim()}
            style={{ marginTop: 0, width: "auto", minHeight: 44, padding: "0 16px", borderRadius: 14 }}
          >
            Periksa
          </button>
        </form>
        {clozeSubmitted && (
          <div
            style={{
              marginTop: 10,
              padding: "10px 12px",
              borderRadius: 14,
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontSize: 12.5,
              fontWeight: 600,
              background: clozeCorrect
                ? "color-mix(in srgb, var(--ok) 15%, transparent)"
                : "color-mix(in srgb, var(--bad) 15%, transparent)",
              color: clozeCorrect ? "var(--ok)" : "var(--bad)",
            }}
          >
            {clozeCorrect ? (
              <CheckCircle2 style={{ width: 16, height: 16, flex: "none" }} />
            ) : (
              <XCircle style={{ width: 16, height: 16, flex: "none" }} />
            )}
            <span>
              {clozeCorrect
                ? `Tepat! "${activePassage.productionCloze.answer}" sesuai kaidah.`
                : `Kunci benar: "${activePassage.productionCloze.answer}".`}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
