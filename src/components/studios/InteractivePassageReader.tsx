import React, { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  BookmarkPlus,
  Check,
  Eraser,
  Highlighter,
  Square,
  Volume2,
  X,
} from "lucide-react";
import {
  lookupWordDefinitionAsync,
  type InlineGlossaryEntry,
} from "../../data/daily-vocab-curated";
import { playTextToSpeech, stopTextToSpeech } from "../../services/speech";
import { emitSrsUpdated, UPWORD_STORAGE_KEYS } from "../../lib/storageKeys";
import { clsx as cn } from "clsx";

interface InteractivePassageReaderProps {
  passageKey: string;
  title: string;
  wordCount: number;
  text: string;
  preferredDialect?: "en-US" | "en-GB";
  compactMobile?: boolean;
}

function splitParagraphIntoSentences(paragraph: string): string[] {
  const parts = paragraph.match(/[^.!?]+[.!?]+(?:\s+|$)|[^.!?]+$/g);
  return parts ? parts.map((s) => s.trim()).filter(Boolean) : [paragraph];
}

export const InteractivePassageReader: React.FC<InteractivePassageReaderProps> = ({
  passageKey,
  title,
  wordCount,
  text,
  compactMobile = false,
}) => {
  const [toolMode, setToolMode] = useState<"define" | "highlight">("define");
  const [highlightedKeys, setHighlightedKeys] = useState<Record<string, boolean>>({});
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [lookupLoading, setLookupLoading] = useState(false);
  const [glossaryEntry, setGlossaryEntry] = useState<InlineGlossaryEntry | null>(null);
  const [savedWordMap, setSavedWordMap] = useState<Record<string, boolean>>({});
  const [isSpeakingPassage, setIsSpeakingPassage] = useState(false);

  useEffect(() => {
    stopTextToSpeech();
    setIsSpeakingPassage(false);
    return () => {
      stopTextToSpeech();
    };
  }, [passageKey]);

  const handleToggleReadAloud = () => {
    if (isSpeakingPassage) {
      stopTextToSpeech();
      setIsSpeakingPassage(false);
      return;
    }
    setIsSpeakingPassage(true);
    const started = playTextToSpeech(text, {
      rate: 0.92,
      onEnd: () => setIsSpeakingPassage(false),
      onError: () => setIsSpeakingPassage(false),
    });
    if (!started) setIsSpeakingPassage(false);
  };

  const paragraphs = useMemo(
    () =>
      text
        .split(/\n\n+/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => splitParagraphIntoSentences(p)),
    [text],
  );

  const highlightCount = useMemo(
    () =>
      Object.entries(highlightedKeys).filter(
        ([k, v]) => v && k.startsWith(`${passageKey}:`),
      ).length,
    [highlightedKeys, passageKey],
  );

  const toggleSentenceHighlight = (pIdx: number, sIdx: number) => {
    const key = `${passageKey}:${pIdx}:${sIdx}`;
    setHighlightedKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const clearPassageHighlights = () => {
    setHighlightedKeys((prev) => {
      const next: Record<string, boolean> = {};
      for (const [k, v] of Object.entries(prev)) {
        if (!k.startsWith(`${passageKey}:`)) next[k] = v;
      }
      return next;
    });
  };

  const handleClickWord = async (rawToken: string) => {
    const clean = rawToken.replace(/^[^a-zA-Z]+|[^a-zA-Z]+$/g, "");
    if (clean.length < 3) return;
    setSelectedWord(clean);
    setLookupLoading(true);
    const hit = await lookupWordDefinitionAsync(clean);
    setGlossaryEntry(hit);
    setLookupLoading(false);
  };

  const handleSaveToSrs = (entry: InlineGlossaryEntry) => {
    try {
      const raw = localStorage.getItem(UPWORD_STORAGE_KEYS.srsDeck);
      const deck = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
      const id = `gloss-${entry.word.toLowerCase()}`;
      deck[id] = {
        box: 1,
        nextReviewDate: Date.now(),
        lastReviewedDate: Date.now(),
        word: entry.word,
        meaningId: entry.meaningId,
      };
      localStorage.setItem(UPWORD_STORAGE_KEYS.srsDeck, JSON.stringify(deck));
      emitSrsUpdated();
      setSavedWordMap((prev) => ({ ...prev, [entry.word.toLowerCase()]: true }));
    } catch {
      // ignore
    }
  };

  return (
    <div className="flex flex-col flex-1 min-h-0">
      {/* Passage Header + Stabilo / Kamus Toolbar */}
      <div
        className={cn(
          "shrink-0 border-b border-[var(--line)] space-y-2.5",
          compactMobile ? "px-4 pt-4 pb-3" : "px-5 sm:px-6 pt-5 pb-3.5",
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] uppercase tracking-wider text-[var(--text-tertiary)] font-bold">
            Reading Passage ({wordCount} Kata)
          </span>

          <div className="flex flex-wrap items-center gap-1.5">
            <div className="apple-segmented-track" role="group" aria-label="Alat baca wacana">
              <button
                type="button"
                onClick={() => setToolMode("define")}
                className={cn(
                  "apple-segmented-btn inline-flex items-center gap-1",
                  toolMode === "define" && "apple-segmented-btn-active",
                )}
              >
                <BookOpen className="w-3 h-3" />
                <span>Kamus Klik</span>
              </button>
              <button
                type="button"
                onClick={() => setToolMode("highlight")}
                className={cn(
                  "apple-segmented-btn inline-flex items-center gap-1",
                  toolMode === "highlight" && "apple-segmented-btn-active",
                )}
              >
                <Highlighter className="w-3 h-3" />
                <span>Stabilo{highlightCount > 0 ? ` (${highlightCount})` : ""}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleToggleReadAloud}
              className="chip-pill"
              style={{ minHeight: 36, padding: "0 12px", fontSize: 11.5 }}
              aria-label={isSpeakingPassage ? "Hentikan audio bacaan" : "Dengar audio bacaan"}
            >
              {isSpeakingPassage ? (
                <>
                  <Square className="w-3 h-3" />
                  <span>Stop</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Dengar</span>
                </>
              )}
            </button>

            {highlightCount > 0 && (
              <button
                type="button"
                onClick={clearPassageHighlights}
                title="Hapus semua stabilo"
                aria-label="Hapus semua stabilo"
                className="h-7 px-2.5 rounded-full apple-sub-box text-[11px] font-semibold text-[var(--text-secondary)] inline-flex items-center gap-1 hover:text-[var(--text-primary)] cursor-pointer"
              >
                <Eraser className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        <h2 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-snug m-0">
          {title}
        </h2>

        <p className="text-[11px] text-[var(--text-tertiary)] m-0">
          {toolMode === "highlight"
            ? "Ketuk kalimat mana pun untuk menandai bukti jawaban dengan stabilo."
            : "Ketuk kata mana pun untuk melihat arti Indonesia dan simpan ke SRS."}
        </p>

        {/* Inline Dictionary Popover Bar */}
        {selectedWord && (
          <div className="rounded-2xl border border-[var(--line-strong)] bg-[var(--ctrl)] p-3 space-y-1.5 animate-in fade-in duration-150">
            <div className="flex items-start justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                <strong className="text-sm text-[var(--text-primary)]">
                  {glossaryEntry?.word || selectedWord}
                </strong>
                {glossaryEntry?.partOfSpeech && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold apple-sub-box text-[var(--text-secondary)]">
                    {glossaryEntry.partOfSpeech}
                  </span>
                )}
                {glossaryEntry?.ipa && (
                  <span className="text-[11px] text-[var(--text-tertiary)] font-mono">
                    {glossaryEntry.ipa}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => playTextToSpeech(glossaryEntry?.word || selectedWord, { rate: 0.88 })}
                  aria-label={`Dengar pelafalan ${glossaryEntry?.word || selectedWord}`}
                  className="h-9 px-2.5 rounded-full apple-sub-box text-[11px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Dengar</span>
                </button>
                {glossaryEntry && (
                  <button
                    type="button"
                    onClick={() => handleSaveToSrs(glossaryEntry)}
                    disabled={Boolean(savedWordMap[glossaryEntry.word.toLowerCase()])}
                    className="h-9 px-2.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-65"
                  >
                    {savedWordMap[glossaryEntry.word.toLowerCase()] ? (
                      <>
                        <Check className="w-3 h-3" />
                        <span>Di SRS</span>
                      </>
                    ) : (
                      <>
                        <BookmarkPlus className="w-3 h-3" />
                        <span>+ SRS</span>
                      </>
                    )}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedWord(null)}
                  aria-label="Tutup kamus"
                  className="w-7 h-7 rounded-full apple-sub-box flex items-center justify-center text-[var(--text-tertiary)] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {lookupLoading ? (
              <p className="text-xs text-[var(--text-tertiary)] m-0">Mencari definisi...</p>
            ) : glossaryEntry ? (
              <div className="text-xs space-y-0.5">
                <div className="font-semibold text-[var(--text-primary)]">
                  {glossaryEntry.meaningId}
                </div>
                <div className="text-[11px] text-[var(--text-secondary)]">
                  {glossaryEntry.meaningEn}
                </div>
              </div>
            ) : (
              <p className="text-xs text-[var(--text-secondary)] m-0">
                Belum ada di glosarium ringkas. Tekan <strong>Dengar</strong> untuk melatih pengucapan atau coba kata akademis kunci lainnya.
              </p>
            )}
          </div>
        )}
      </div>

      {/* Scrollable Passage Body */}
      <div
        className={cn(
          "flex-1 min-h-0 space-y-4 text-[var(--text-primary)] leading-[1.8]",
          compactMobile
            ? "px-4 py-4 pb-6"
            : "lg:slab-scroll px-5 sm:px-6 py-5 pb-12",
        )}
      >
        {paragraphs.map((sentences, pIdx) => (
          <p key={`p-${pIdx}`} className="m-0">
            {sentences.map((sentence, sIdx) => {
              const key = `${passageKey}:${pIdx}:${sIdx}`;
              const isHighlighted = Boolean(highlightedKeys[key]);

              if (toolMode === "highlight") {
                return (
                  <span
                    key={key}
                    role="button"
                    tabIndex={0}
                    onClick={() => toggleSentenceHighlight(pIdx, sIdx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggleSentenceHighlight(pIdx, sIdx);
                      }
                    }}
                    className={cn(
                      "cursor-pointer rounded px-0.5 transition-colors",
                      isHighlighted
                        ? "bg-amber-300/45 dark:bg-amber-400/30"
                        : "hover:bg-amber-200/25 dark:hover:bg-amber-400/15",
                    )}
                  >
                    {sentence}{" "}
                  </span>
                );
              }

              const tokens = sentence.split(/(\s+)/);
              return (
                <span
                  key={key}
                  className={cn(
                    "rounded px-0.5",
                    isHighlighted && "bg-amber-300/45 dark:bg-amber-400/30",
                  )}
                >
                  {tokens.map((tok, tIdx) => {
                    const clean = tok.replace(/^[^a-zA-Z]+|[^a-zA-Z]+$/g, "");
                    if (clean.length < 4) {
                      return <React.Fragment key={tIdx}>{tok}</React.Fragment>;
                    }
                    return (
                      <span
                        key={tIdx}
                        onClick={() => void handleClickWord(tok)}
                        className="cursor-pointer rounded-sm hover:bg-black/10 dark:hover:bg-white/15 hover:underline decoration-dotted underline-offset-2 transition-colors"
                      >
                        {tok}
                      </span>
                    );
                  })}{" "}
                </span>
              );
            })}
          </p>
        ))}
      </div>
    </div>
  );
};
