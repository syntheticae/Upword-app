import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  BookmarkPlus,
  Check,
  Eraser,
  Highlighter,
  Lock,
  SearchCheck,
  Square,
  StickyNote,
  Trash2,
  Volume2,
  X,
} from "lucide-react";
import { clsx as cn } from "clsx";
import {
  lookupWordDefinitionAsync,
  type InlineGlossaryEntry,
} from "../../data/daily-vocab-curated";
import { playTextToSpeech, stopTextToSpeech } from "../../services/speech";
import { emitSrsUpdated, UPWORD_STORAGE_KEYS } from "../../lib/storageKeys";

export interface PassageStickyNote {
  id: string;
  snippet: string;
  note: string;
}

export interface TextHighlightSegment {
  text: string;
  kind: "plain" | "evidence" | "highlight";
}

export interface InteractivePassageReaderProps {
  passageKey: string;
  title: string;
  wordCount: number;
  text: string;
  preferredDialect?: "en-US" | "en-GB";
  compactMobile?: boolean;
  examMode?: boolean;
  focusedEvidenceQuote?: string | null;
  focusedEvidenceNonce?: number;
}

export function splitParagraphIntoSentences(paragraph: string): string[] {
  if (!paragraph) return [];
  const leading = paragraph.match(/^\s*/)?.[0] ?? "";
  const trailing = paragraph.match(/\s*$/)?.[0] ?? "";
  const core = paragraph.slice(leading.length, paragraph.length - trailing.length);
  if (!core) return [paragraph];
  const parts = core.split(/(?<=[.!?]["')\]]*)\s+/);
  parts[0] = `${leading}${parts[0]}`;
  parts[parts.length - 1] = `${parts[parts.length - 1]}${trailing}`;
  return parts;
}

function findQuoteRange(haystack: string, needle: string): { start: number; end: number } | null {
  const trimmed = needle.trim();
  if (!trimmed) return null;
  const lowerHaystack = haystack.toLowerCase();
  const lowerNeedle = trimmed.toLowerCase();
  const exactIdx = lowerHaystack.indexOf(lowerNeedle);
  if (exactIdx !== -1) {
    return { start: exactIdx, end: exactIdx + trimmed.length };
  }
  const escapedTokens = trimmed
    .split(/\s+/)
    .filter(Boolean)
    .map((tok) => tok.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (escapedTokens.length === 0) return null;
  const regex = new RegExp(escapedTokens.join("\\s+"), "i");
  const match = regex.exec(haystack);
  if (match && match.index >= 0) {
    return { start: match.index, end: match.index + match[0].length };
  }
  return null;
}

export function segmentParagraphText(
  paragraph: string,
  evidenceQuote?: string | null,
  customPhrases: string[] = [],
): TextHighlightSegment[] {
  const spans: Array<{ start: number; end: number; kind: "evidence" | "highlight" }> = [];

  if (evidenceQuote && evidenceQuote.trim().length > 0) {
    const match = findQuoteRange(paragraph, evidenceQuote);
    if (match) {
      spans.push({ start: match.start, end: match.end, kind: "evidence" });
    }
  }

  const sortedPhrases = [...new Set(customPhrases.map((p) => p.trim()).filter((p) => p.length >= 2))]
    .sort((a, b) => b.length - a.length);

  const lowerPara = paragraph.toLowerCase();
  for (const phrase of sortedPhrases) {
    const lowerPhrase = phrase.toLowerCase();
    let searchFrom = 0;
    while (searchFrom < lowerPara.length) {
      const idx = lowerPara.indexOf(lowerPhrase, searchFrom);
      if (idx === -1) break;
      const end = idx + phrase.length;
      const overlaps = spans.some((s) => idx < s.end && end > s.start);
      if (!overlaps) {
        spans.push({ start: idx, end, kind: "highlight" });
      }
      searchFrom = end;
    }
  }

  if (spans.length === 0) {
    return [{ text: paragraph, kind: "plain" }];
  }

  spans.sort((a, b) => a.start - b.start);
  const out: TextHighlightSegment[] = [];
  let cursor = 0;
  for (const span of spans) {
    if (span.start > cursor) {
      out.push({ text: paragraph.slice(cursor, span.start), kind: "plain" });
    }
    out.push({ text: paragraph.slice(span.start, span.end), kind: span.kind });
    cursor = span.end;
  }
  if (cursor < paragraph.length) {
    out.push({ text: paragraph.slice(cursor), kind: "plain" });
  }
  return out;
}

export const InteractivePassageReader: React.FC<InteractivePassageReaderProps> = ({
  passageKey,
  title,
  wordCount,
  text,
  preferredDialect = "en-US",
  compactMobile = false,
  examMode = false,
  focusedEvidenceQuote = null,
  focusedEvidenceNonce = 0,
}) => {
  const [toolMode, setToolMode] = useState<"define" | "highlight">(
    examMode ? "highlight" : "define",
  );
  const [highlightedKeys, setHighlightedKeys] = useState<Record<string, boolean>>({});
  const [customHighlightsByPassage, setCustomHighlightsByPassage] = useState<
    Record<string, string[]>
  >({});
  const [stickyNotesByPassage, setStickyNotesByPassage] = useState<
    Record<string, PassageStickyNote[]>
  >({});
  const [showNotesPanel, setShowNotesPanel] = useState(false);
  const [pendingSelection, setPendingSelection] = useState<string | null>(null);
  const [addingNote, setAddingNote] = useState(false);
  const [noteDraft, setNoteDraft] = useState("");
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [lookupLoading, setLookupLoading] = useState(false);
  const [glossaryEntry, setGlossaryEntry] = useState<InlineGlossaryEntry | null>(null);
  const [savedWordMap, setSavedWordMap] = useState<Record<string, boolean>>({});
  const [isSpeakingPassage, setIsSpeakingPassage] = useState(false);

  const passageBodyRef = useRef<HTMLDivElement | null>(null);
  const evidenceMarkRef = useRef<HTMLElement | null>(null);

  // Enforce authentic CBT restriction when examMode is enabled:
  // lock both Kamus Klik AND whole-passage TTS read-aloud
  useEffect(() => {
    if (examMode) {
      setToolMode("highlight");
      setSelectedWord(null);
      stopTextToSpeech();
      setIsSpeakingPassage(false);
    }
  }, [examMode]);

  // Clear ephemeral state & stop TTS when switching passages or unmounting
  useEffect(() => {
    stopTextToSpeech();
    setIsSpeakingPassage(false);
    setPendingSelection(null);
    setAddingNote(false);
    setNoteDraft("");
    setSelectedWord(null);
    return () => {
      stopTextToSpeech();
    };
  }, [passageKey]);

  // Locate & Explain: smoothly scroll to highlighted evidence quote whenever it changes
  useEffect(() => {
    if (!focusedEvidenceQuote || !focusedEvidenceQuote.trim()) return;
    const el = evidenceMarkRef.current;
    if (el && typeof el.scrollIntoView === "function") {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [focusedEvidenceQuote, focusedEvidenceNonce, passageKey]);

  // Capture iOS WKWebView long-press selection adjustments cleanly
  useEffect(() => {
    if (typeof document === "undefined") return;
    let timer: number | undefined;
    const onSelectionChange = () => {
      if (timer !== undefined) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const sel = window.getSelection?.();
        if (!sel || sel.isCollapsed) return;
        const anchorNode = sel.anchorNode;
        if (!passageBodyRef.current || !anchorNode || !passageBodyRef.current.contains(anchorNode)) {
          return;
        }
        const selectedText = sel.toString().replace(/\s+/g, " ").trim();
        if (selectedText.length < 2 || selectedText.length > 280) return;
        setPendingSelection(selectedText);
      }, 120);
    };
    document.addEventListener("selectionchange", onSelectionChange);
    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
      document.removeEventListener("selectionchange", onSelectionChange);
    };
  }, []);

  const displayedWordCount = useMemo(() => {
    if (wordCount > 0) return wordCount;
    return text.trim() ? text.trim().split(/\s+/).filter(Boolean).length : 0;
  }, [wordCount, text]);

  const rawParagraphs = useMemo(
    () =>
      text
        .split(/\n\n+/)
        .map((p) => p.trim())
        .filter(Boolean),
    [text],
  );

  const customHighlights = customHighlightsByPassage[passageKey] || [];
  const stickyNotes = stickyNotesByPassage[passageKey] || [];

  const sentenceHighlightCount = useMemo(
    () =>
      Object.entries(highlightedKeys).filter(
        ([k, v]) => v && k.startsWith(`${passageKey}:`),
      ).length,
    [highlightedKeys, passageKey],
  );

  const totalHighlightCount = sentenceHighlightCount + customHighlights.length;

  const handleToggleReadAloud = () => {
    if (examMode) return;
    if (isSpeakingPassage) {
      stopTextToSpeech();
      setIsSpeakingPassage(false);
      return;
    }
    setIsSpeakingPassage(true);
    const started = playTextToSpeech(text, {
      lang: preferredDialect,
      rate: 0.92,
      onEnd: () => setIsSpeakingPassage(false),
      onError: () => setIsSpeakingPassage(false),
    });
    if (!started) setIsSpeakingPassage(false);
  };

  const toggleSentenceHighlight = (pIdx: number, segIdx: number, sIdx: number) => {
    const activeSelection = window.getSelection?.()?.toString().trim();
    if (activeSelection && activeSelection.length >= 2) return;
    const key = `${passageKey}:${pIdx}:${segIdx}:${sIdx}`;
    setHighlightedKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handlePassageMouseUp = () => {
    if (typeof window === "undefined") return;
    const sel = window.getSelection?.();
    if (!sel || sel.isCollapsed) return;
    const selectedText = sel.toString().replace(/\s+/g, " ").trim();
    if (selectedText.length < 2 || selectedText.length > 280) return;

    const anchorNode = sel.anchorNode;
    if (passageBodyRef.current && anchorNode && !passageBodyRef.current.contains(anchorNode)) {
      return;
    }
    setPendingSelection(selectedText);
    setAddingNote(false);
    setNoteDraft("");
  };

  const addCustomHighlight = (snippet: string) => {
    const clean = snippet.trim();
    if (clean.length < 2) return;
    setCustomHighlightsByPassage((prev) => {
      const existing = prev[passageKey] || [];
      if (existing.some((item) => item.toLowerCase() === clean.toLowerCase())) {
        return prev;
      }
      return { ...prev, [passageKey]: [...existing, clean] };
    });
  };

  const handleConfirmHighlightOnly = () => {
    if (!pendingSelection) return;
    addCustomHighlight(pendingSelection);
    setPendingSelection(null);
    setAddingNote(false);
    window.getSelection?.()?.removeAllRanges();
  };

  const handleSaveStickyNote = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!pendingSelection) return;
    const trimmedNote = noteDraft.trim();
    if (!trimmedNote) return;

    addCustomHighlight(pendingSelection);
    const nextNote: PassageStickyNote = {
      id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      snippet: pendingSelection,
      note: trimmedNote,
    };
    setStickyNotesByPassage((prev) => ({
      ...prev,
      [passageKey]: [nextNote, ...(prev[passageKey] || [])],
    }));
    setShowNotesPanel(true);
    setPendingSelection(null);
    setAddingNote(false);
    setNoteDraft("");
    window.getSelection?.()?.removeAllRanges();
  };

  const handleDeleteStickyNote = (noteId: string) => {
    setStickyNotesByPassage((prev) => ({
      ...prev,
      [passageKey]: (prev[passageKey] || []).filter((n) => n.id !== noteId),
    }));
  };

  const clearPassageHighlights = () => {
    setHighlightedKeys((prev) => {
      const next: Record<string, boolean> = {};
      for (const [k, v] of Object.entries(prev)) {
        if (!k.startsWith(`${passageKey}:`)) next[k] = v;
      }
      return next;
    });
    setCustomHighlightsByPassage((prev) => ({
      ...prev,
      [passageKey]: [],
    }));
    setPendingSelection(null);
    setAddingNote(false);
  };

  const handleClickWord = async (rawToken: string) => {
    if (examMode) return;
    const activeSelection = window.getSelection?.()?.toString().trim();
    if (activeSelection && activeSelection.length >= 2) return;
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

  let attachedEvidenceRef = false;

  return (
    <div className="flex flex-col flex-1 min-h-0">
      {/* Passage Header + Stabilo / Kamus / TTS / Sticky Notes Toolbar */}
      <div
        className={cn(
          "shrink-0 border-b border-[var(--line)] space-y-2.5",
          compactMobile ? "px-4 pt-4 pb-3" : "px-5 sm:px-6 pt-5 pb-3.5",
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] uppercase tracking-wider text-[var(--text-tertiary)] font-bold tabular-nums">
            Reading Passage ({displayedWordCount} Kata)
          </span>

          <div className="flex flex-wrap items-center gap-1.5">
            <div className="apple-segmented-track" role="group" aria-label="Alat baca wacana">
              <button
                type="button"
                disabled={examMode}
                title={
                  examMode
                    ? "Kamus Klik dinonaktifkan saat Simulasi CBT (aktif kembali setelah pengumpulan)"
                    : "Aktifkan Kamus Klik"
                }
                onClick={() => {
                  if (!examMode) setToolMode("define");
                }}
                className={cn(
                  "apple-segmented-btn inline-flex items-center gap-1",
                  toolMode === "define" && !examMode && "apple-segmented-btn-active",
                  examMode && "opacity-45 cursor-not-allowed",
                )}
              >
                {examMode ? <Lock className="w-3 h-3" /> : <BookOpen className="w-3 h-3" />}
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
                <span>Stabilo{totalHighlightCount > 0 ? ` (${totalHighlightCount})` : ""}</span>
              </button>
            </div>

            <button
              type="button"
              disabled={examMode}
              onClick={handleToggleReadAloud}
              title={
                examMode
                  ? "Audio bacaan dinonaktifkan saat Simulasi CBT (aktif kembali saat ulasan/latihan)"
                  : isSpeakingPassage
                    ? "Hentikan audio bacaan"
                    : "Dengar audio bacaan"
              }
              aria-label={
                examMode
                  ? "Audio bacaan terkunci saat simulasi CBT"
                  : isSpeakingPassage
                    ? "Hentikan audio bacaan"
                    : "Dengar audio bacaan"
              }
              className={cn(
                "chip-pill",
                examMode && "opacity-45 cursor-not-allowed",
              )}
              style={{ minHeight: 38, padding: "0 12px", fontSize: 11.5 }}
            >
              {examMode ? (
                <>
                  <Lock className="w-3 h-3" />
                  <span>Dengar</span>
                </>
              ) : isSpeakingPassage ? (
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

            {stickyNotes.length > 0 && (
              <button
                type="button"
                onClick={() => setShowNotesPanel((prev) => !prev)}
                className={cn(
                  "min-h-[38px] px-3 rounded-full text-[11.5px] font-semibold inline-flex items-center gap-1 cursor-pointer transition",
                  showNotesPanel
                    ? "bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/40"
                    : "apple-sub-box text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                )}
              >
                <StickyNote className="w-3.5 h-3.5" />
                <span>Catatan ({stickyNotes.length})</span>
              </button>
            )}

            {totalHighlightCount > 0 && (
              <button
                type="button"
                onClick={clearPassageHighlights}
                title="Hapus semua stabilo"
                aria-label="Hapus semua stabilo"
                className="min-h-[38px] px-3 rounded-full apple-sub-box text-[11.5px] font-semibold text-[var(--text-secondary)] inline-flex items-center gap-1 hover:text-[var(--text-primary)] cursor-pointer"
              >
                <Eraser className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        <h2 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-snug m-0">
          {title}
        </h2>

        <p className="text-[11px] text-[var(--text-tertiary)] m-0">
          {examMode
            ? "Simulasi CBT: Kamus & audio bacaan terkunci. Ketuk kalimat atau blok frasa untuk stabilo & catatan tempel."
            : toolMode === "highlight"
              ? "Ketuk kalimat atau blok frasa mana pun untuk menandai bukti dengan stabilo & catatan tempel."
              : "Ketuk kata akademis untuk melihat arti Indonesia & audio US/UK, atau blok frasa untuk stabilo/catatan."}
        </p>

        {/* Active Locate & Explain Banner */}
        {focusedEvidenceQuote && (
          <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/12 px-3 py-2 flex items-center gap-2 text-xs text-emerald-800 dark:text-emerald-200 animate-in fade-in duration-150">
            <SearchCheck className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span className="truncate">
              <strong>Bukti Jawaban Disorot:</strong> "{focusedEvidenceQuote}"
            </span>
          </div>
        )}

        {/* Free Text-Selection Action Bar (Highlight / Sticky Note) */}
        {pendingSelection && (
          <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-3 space-y-2 animate-in fade-in duration-150">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-[var(--text-primary)] truncate max-w-full">
                Frasa terpilih:{" "}
                <strong className="italic">
                  "{pendingSelection.length > 72 ? `${pendingSelection.slice(0, 72)}...` : pendingSelection}"
                </strong>
              </span>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleConfirmHighlightOnly}
                  className="min-h-[38px] px-3 rounded-full bg-amber-500 text-black text-xs font-bold inline-flex items-center gap-1 cursor-pointer hover:opacity-90"
                >
                  <Highlighter className="w-3.5 h-3.5" />
                  <span>Stabilo</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAddingNote((prev) => !prev)}
                  className="min-h-[38px] px-3 rounded-full apple-sub-box text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer"
                >
                  <StickyNote className="w-3.5 h-3.5" />
                  <span>+ Catatan</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPendingSelection(null);
                    setAddingNote(false);
                  }}
                  aria-label="Batal pilihan teks"
                  className="w-9 h-9 rounded-full apple-sub-box flex items-center justify-center text-[var(--text-tertiary)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {addingNote && (
              <form onSubmit={handleSaveStickyNote} className="flex items-center gap-2">
                <input
                  type="text"
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder="Tulis catatan singkat untuk frasa ini..."
                  autoFocus
                  className="flex-1 min-h-[44px] px-3 rounded-xl border border-[var(--line-strong)] bg-[var(--surf)] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
                />
                <button
                  type="submit"
                  disabled={!noteDraft.trim()}
                  className="min-h-[44px] px-4 rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold cursor-pointer disabled:opacity-45"
                >
                  Simpan
                </button>
              </form>
            )}
          </div>
        )}

        {/* Lightweight Sticky Notes List */}
        {showNotesPanel && stickyNotes.length > 0 && (
          <div className="rounded-2xl border border-[var(--line)] apple-sub-box p-3 space-y-2 max-h-44 overflow-y-auto">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                Catatan Tempel ({stickyNotes.length})
              </span>
              <button
                type="button"
                onClick={() => setShowNotesPanel(false)}
                className="min-h-[32px] px-2 text-[11px] font-semibold text-[var(--text-tertiary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                Sembunyikan
              </button>
            </div>
            <ul className="space-y-1.5 m-0 p-0 list-none">
              {stickyNotes.map((item) => (
                <li
                  key={item.id}
                  className="rounded-xl border border-[var(--line)] bg-[var(--surf)] px-2.5 py-2 flex items-start justify-between gap-2 text-xs"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="text-[11px] font-semibold text-amber-700 dark:text-amber-300 truncate">
                      "{item.snippet}"
                    </div>
                    <p className="text-[var(--text-primary)] m-0 leading-snug">{item.note}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteStickyNote(item.id)}
                    aria-label="Hapus catatan"
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-tertiary)] hover:text-rose-500 cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Inline Dictionary Popover Bar (Active when examMode is false) */}
        {!examMode && selectedWord && (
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
                  onClick={() =>
                    playTextToSpeech(glossaryEntry?.word || selectedWord, {
                      lang: preferredDialect,
                      rate: 0.88,
                    })
                  }
                  aria-label={`Dengar pelafalan ${glossaryEntry?.word || selectedWord}`}
                  className="min-h-[38px] px-3 rounded-full apple-sub-box text-[11.5px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Dengar</span>
                </button>
                {glossaryEntry && (
                  <button
                    type="button"
                    onClick={() => handleSaveToSrs(glossaryEntry)}
                    disabled={Boolean(savedWordMap[glossaryEntry.word.toLowerCase()])}
                    className="min-h-[38px] px-3 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-[11.5px] font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-65"
                  >
                    {savedWordMap[glossaryEntry.word.toLowerCase()] ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Di SRS</span>
                      </>
                    ) : (
                      <>
                        <BookmarkPlus className="w-3.5 h-3.5" />
                        <span>+ SRS</span>
                      </>
                    )}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedWord(null)}
                  aria-label="Tutup kamus"
                  className="w-9 h-9 rounded-full apple-sub-box flex items-center justify-center text-[var(--text-tertiary)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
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

      {/* Scrollable Passage Body (opt-in .selectable-text for iOS WKWebView highlighting) */}
      <div
        ref={passageBodyRef}
        onMouseUp={handlePassageMouseUp}
        onTouchEnd={handlePassageMouseUp}
        className={cn(
          "flex-1 min-h-0 space-y-4 text-[var(--text-primary)] leading-[1.82] selectable-text select-text",
          compactMobile
            ? "px-4 py-4 pb-8"
            : "lg:overflow-y-auto px-5 sm:px-6 py-5 pb-12",
        )}
      >
        {rawParagraphs.map((paragraph, pIdx) => {
          const segments = segmentParagraphText(paragraph, focusedEvidenceQuote, customHighlights);
          return (
            <p key={`p-${pIdx}`} className="m-0">
              {segments.map((seg, segIdx) => {
                if (seg.kind === "evidence") {
                  const shouldAttachRef = !attachedEvidenceRef;
                  if (shouldAttachRef) attachedEvidenceRef = true;
                  return (
                    <mark
                      key={`ev-${pIdx}-${segIdx}`}
                      ref={shouldAttachRef ? evidenceMarkRef : undefined}
                      data-evidence-focus="true"
                      className="rounded px-1 py-0.5 bg-emerald-400/35 dark:bg-emerald-400/30 text-inherit ring-2 ring-emerald-500/70 font-semibold transition-colors"
                    >
                      {seg.text}
                    </mark>
                  );
                }

                if (seg.kind === "highlight") {
                  return (
                    <mark
                      key={`hl-${pIdx}-${segIdx}`}
                      className="rounded px-0.5 bg-amber-300/50 dark:bg-amber-400/35 text-inherit"
                    >
                      {seg.text}
                    </mark>
                  );
                }

                const sentences = splitParagraphIntoSentences(seg.text);
                return (
                  <React.Fragment key={`pl-${pIdx}-${segIdx}`}>
                    {sentences.map((sentence, sIdx) => {
                      const key = `${passageKey}:${pIdx}:${segIdx}:${sIdx}`;
                      const isHighlighted = Boolean(highlightedKeys[key]);
                      const trailingSpace = sIdx < sentences.length - 1 ? " " : "";

                      if (toolMode === "highlight" || examMode) {
                        return (
                          <span
                            key={key}
                            role="button"
                            tabIndex={0}
                            onClick={() => toggleSentenceHighlight(pIdx, segIdx, sIdx)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                toggleSentenceHighlight(pIdx, segIdx, sIdx);
                              }
                            }}
                            className={cn(
                              "cursor-pointer rounded px-0.5 transition-colors",
                              isHighlighted
                                ? "bg-amber-300/45 dark:bg-amber-400/30"
                                : "hover:bg-amber-200/25 dark:hover:bg-amber-400/15",
                            )}
                          >
                            {sentence}
                            {trailingSpace}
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
                          })}
                          {trailingSpace}
                        </span>
                      );
                    })}
                  </React.Fragment>
                );
              })}
            </p>
          );
        })}
      </div>
    </div>
  );
};
