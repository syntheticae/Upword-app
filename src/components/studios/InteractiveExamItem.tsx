import React, { useMemo } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { clsx } from "clsx";
import type { CTestBlank, ExamQuestion, MockItemFormat } from "@/types/exam";
import { gradeIeltsGapFill } from "@/lib/examScoring";

export interface MockQuestionGradeResult {
  isCorrect: boolean;
  wordCount?: number;
  wordCountExceeded?: boolean;
  blankResults?: Record<string, boolean>;
  correctBlanks?: number;
  totalBlanks?: number;
}

export type CTestParagraphPart =
  | { kind: "text"; text: string }
  | { kind: "blank"; blank: CTestBlank };

export function resolveItemFormat(question: ExamQuestion): MockItemFormat {
  if (question.itemFormat) return question.itemFormat;
  switch (question.type) {
    case "true-false-not-given":
      return "tfng";
    case "yes-no-not-given":
      return "ynng";
    case "matching-headings":
      return "matching";
    case "sentence-completion":
      return "gap-fill";
    case "complete-words":
      return "complete-words";
    case "build-sentence":
      return "build-sentence";
    default:
      if (Array.isArray(question.correctAnswer) && question.options?.length) {
        return "mcq-multi";
      }
      return "mcq-single";
  }
}

export function parseMultiSelection(raw?: string): string[] {
  if (!raw || !raw.trim()) return [];
  const trimmed = raw.trim();
  if (trimmed.startsWith("[")) {
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        return Array.from(new Set(parsed.map((v) => String(v).trim()).filter(Boolean)));
      }
    } catch {
      // fall back to comma split
    }
  }
  return Array.from(
    new Set(
      trimmed
        .split(",")
        .map((v) => v.trim())
        .filter(Boolean),
    ),
  );
}

export function serializeMultiSelection(ids: string[]): string {
  const clean = Array.from(new Set(ids.map((id) => id.trim()).filter(Boolean)));
  return clean.length > 0 ? JSON.stringify(clean) : "";
}

export function parseCTestAnswers(raw?: string): Record<string, string> {
  if (!raw || !raw.trim()) return {};
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      const out: Record<string, string> = {};
      for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
        out[k] = typeof v === "string" ? v : String(v ?? "");
      }
      return out;
    }
  } catch {
    // ignore malformed value
  }
  return {};
}

export function serializeCTestAnswers(map: Record<string, string>): string {
  const hasAny = Object.values(map).some((v) => v.trim().length > 0);
  return hasAny ? JSON.stringify(map) : "";
}

export function parseCTestParagraphParts(
  paragraph: string,
  blanks: CTestBlank[],
): CTestParagraphPart[] {
  const byId = new Map(blanks.map((b) => [b.id, b]));
  const parts: CTestParagraphPart[] = [];
  const tokenRegex = /\{\{([a-zA-Z0-9_-]+)\}\}/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(paragraph)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ kind: "text", text: paragraph.slice(lastIndex, match.index) });
    }
    const blank = byId.get(match[1]);
    if (blank) {
      parts.push({ kind: "blank", blank });
    } else {
      parts.push({ kind: "text", text: match[0] });
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < paragraph.length) {
    parts.push({ kind: "text", text: paragraph.slice(lastIndex) });
  }
  return parts;
}

function getMultiCorrectOptionIds(question: ExamQuestion): string[] {
  if (Array.isArray(question.correctAnswer)) {
    return question.correctAnswer.map((id) => String(id).trim().toLowerCase());
  }
  if (question.multiCorrectIndices && question.options) {
    return question.multiCorrectIndices
      .map((idx) => question.options?.[idx]?.id)
      .filter((id): id is string => Boolean(id))
      .map((id) => id.trim().toLowerCase());
  }
  return [String(question.correctAnswer).trim().toLowerCase()];
}

function normalizeSentence(raw: string): string {
  return raw.trim().replace(/\s+/g, " ");
}

function deriveSelectedTileIndices(sentence: string, tiles: string[]): number[] {
  const trimmed = sentence.trim();
  if (!trimmed || tiles.length === 0) return [];
  const used = new Set<number>();
  const indices: number[] = [];
  let remaining = trimmed;

  while (remaining.length > 0) {
    let matchedIdx = -1;
    let matchedLen = -1;
    for (let i = 0; i < tiles.length; i++) {
      if (used.has(i)) continue;
      const tile = tiles[i];
      if (remaining === tile || remaining.startsWith(`${tile} `)) {
        if (tile.length > matchedLen) {
          matchedIdx = i;
          matchedLen = tile.length;
        }
      }
    }
    if (matchedIdx === -1) break;
    used.add(matchedIdx);
    indices.push(matchedIdx);
    remaining = remaining.slice(matchedLen).trimStart();
  }

  return indices;
}

export function isQuestionAnswered(question: ExamQuestion, rawValue?: string): boolean {
  if (!rawValue || !rawValue.trim()) return false;
  const format = resolveItemFormat(question);
  if (format === "mcq-multi") {
    return parseMultiSelection(rawValue).length > 0;
  }
  if (format === "complete-words") {
    const map = parseCTestAnswers(rawValue);
    return Object.values(map).some((v) => v.trim().length > 0);
  }
  return rawValue.trim().length > 0;
}

export function gradeMockQuestion(
  question: ExamQuestion,
  rawValue?: string,
): MockQuestionGradeResult {
  const format = resolveItemFormat(question);
  const safeVal = rawValue ?? "";

  if (format === "mcq-multi") {
    const selected = parseMultiSelection(safeVal).map((id) => id.toLowerCase());
    const expected = getMultiCorrectOptionIds(question);
    const expectedSet = new Set(expected);
    const isCorrect =
      selected.length === expectedSet.size &&
      selected.every((id) => expectedSet.has(id));
    return { isCorrect };
  }

  if (format === "gap-fill") {
    const accepted =
      question.acceptedAnswers && question.acceptedAnswers.length > 0
        ? question.acceptedAnswers
        : Array.isArray(question.correctAnswer)
          ? question.correctAnswer
          : [String(question.correctAnswer)];
    const res = gradeIeltsGapFill(safeVal, accepted, question.maxWords);
    return {
      isCorrect: res.isCorrect,
      wordCount: res.wordCount,
      wordCountExceeded: res.wordCountExceeded,
    };
  }

  if (format === "complete-words") {
    const blanks = question.cTestBlanks ?? [];
    const answersMap = parseCTestAnswers(safeVal);
    const blankResults: Record<string, boolean> = {};
    let correctBlanks = 0;

    for (const blank of blanks) {
      const userSuffix = (answersMap[blank.id] ?? "").trim().toLowerCase();
      const hit =
        userSuffix.length > 0 &&
        blank.answers.some((ans) => ans.trim().toLowerCase() === userSuffix);
      blankResults[blank.id] = hit;
      if (hit) correctBlanks += 1;
    }

    return {
      isCorrect: blanks.length > 0 && correctBlanks === blanks.length,
      blankResults,
      correctBlanks,
      totalBlanks: blanks.length,
    };
  }

  if (format === "build-sentence") {
    const expected = normalizeSentence(
      question.acceptedSentence || String(question.correctAnswer),
    );
    const user = normalizeSentence(safeVal);
    return {
      isCorrect: user.length > 0 && user === expected,
    };
  }

  // mcq-single, tfng, ynng, matching
  const expected = String(question.correctAnswer).trim().toLowerCase();
  const user = safeVal.trim().toLowerCase();
  return {
    isCorrect: user.length > 0 && user === expected,
  };
}

export function formatAnswerSummary(question: ExamQuestion, rawValue?: string): string {
  if (!rawValue || !rawValue.trim()) return "(Kosong)";
  const format = resolveItemFormat(question);
  if (format === "mcq-multi") {
    const selected = parseMultiSelection(rawValue);
    return selected.length > 0 ? selected.map((s) => s.toUpperCase()).join(", ") : "(Kosong)";
  }
  if (format === "complete-words") {
    const blanks = question.cTestBlanks ?? [];
    const map = parseCTestAnswers(rawValue);
    return blanks
      .map((b) => `${b.prefix}[${(map[b.id] || "...").trim()}]`)
      .join(", ");
  }
  return rawValue.trim();
}

export function formatCorrectAnswerSummary(question: ExamQuestion): string {
  const format = resolveItemFormat(question);
  if (format === "complete-words" && question.cTestBlanks?.length) {
    return question.cTestBlanks
      .map((b) => `${b.prefix}${b.answers[0] || ""}`)
      .join(", ");
  }
  if (format === "build-sentence") {
    return question.acceptedSentence || String(question.correctAnswer);
  }
  if (format === "gap-fill" && question.acceptedAnswers?.length) {
    return question.acceptedAnswers.join(" / ");
  }
  if (Array.isArray(question.correctAnswer)) {
    return question.correctAnswer.map((v) => v.toUpperCase()).join(", ");
  }
  return String(question.correctAnswer);
}

export interface InteractiveExamItemProps {
  question: ExamQuestion;
  value: string;
  showResult: boolean;
  disabled?: boolean;
  disableSpellcheck?: boolean;
  onChange: (nextValue: string) => void;
}

export const InteractiveExamItem: React.FC<InteractiveExamItemProps> = ({
  question,
  value,
  showResult,
  disabled = false,
  disableSpellcheck = false,
  onChange,
}) => {
  const format = resolveItemFormat(question);
  const locked = disabled || showResult;

  const gradeResult = useMemo(
    () => gradeMockQuestion(question, value),
    [question, value],
  );

  // 1. TFNG / YNNG distinct pill selector (>=48px iOS touch target)
  if (format === "tfng" || format === "ynng") {
    const options =
      question.options && question.options.length > 0
        ? question.options
        : format === "tfng"
          ? [
              { id: "TRUE", text: "TRUE" },
              { id: "FALSE", text: "FALSE" },
              { id: "NOT GIVEN", text: "NOT GIVEN" },
            ]
          : [
              { id: "YES", text: "YES" },
              { id: "NO", text: "NO" },
              { id: "NOT GIVEN", text: "NOT GIVEN" },
            ];

    return (
      <div className="space-y-2.5">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] block">
          {format === "tfng"
            ? "Pilih Fakta (TRUE / FALSE / NOT GIVEN)"
            : "Pilih Pandangan Penulis (YES / NO / NOT GIVEN)"}
        </span>
        <div className="grid grid-cols-3 gap-2">
          {options.map((opt) => {
            const isSelected = value.trim().toLowerCase() === opt.id.trim().toLowerCase();
            const isCorrect =
              String(question.correctAnswer).trim().toLowerCase() ===
              opt.id.trim().toLowerCase();

            let style =
              "apple-sub-box border-[var(--line)] text-[var(--text-primary)] hover:border-[var(--accent)]/60";
            if (showResult) {
              if (isCorrect) {
                style =
                  "bg-emerald-500/15 border-emerald-600 dark:border-emerald-500 text-emerald-950 dark:text-emerald-200 font-bold";
              } else if (isSelected && !isCorrect) {
                style =
                  "bg-rose-500/15 border-rose-600 dark:border-rose-500 text-rose-950 dark:text-rose-200";
              }
            } else if (isSelected) {
              style =
                "bg-[var(--accent)] text-[var(--accent-ink)] font-bold border-transparent shadow-xs";
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={locked}
                aria-pressed={isSelected}
                onClick={() => onChange(opt.id)}
                className={clsx(
                  "min-h-[48px] px-2.5 py-2.5 rounded-2xl border text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all tactile-btn cursor-pointer disabled:cursor-default",
                  style,
                )}
              >
                <span>{opt.text}</span>
                {showResult && isCorrect && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                )}
                {showResult && isSelected && !isCorrect && (
                  <XCircle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // 2. MCQ-Multi (Choose TWO checkboxes enforcing exact selection count)
  if (format === "mcq-multi") {
    const selectedIds = parseMultiSelection(value);
    const correctIds = getMultiCorrectOptionIds(question);
    const requiredCount = Math.max(2, correctIds.length);
    const atLimit = selectedIds.length >= requiredCount;

    const handleToggleOption = (optId: string) => {
      if (locked) return;
      const already = selectedIds.some((id) => id.toLowerCase() === optId.toLowerCase());
      if (already) {
        const next = selectedIds.filter((id) => id.toLowerCase() !== optId.toLowerCase());
        onChange(serializeMultiSelection(next));
        return;
      }
      if (selectedIds.length >= requiredCount) {
        return;
      }
      onChange(serializeMultiSelection([...selectedIds, optId]));
    };

    return (
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
            Pilih tepat {requiredCount} jawaban
          </span>
          <span
            className={clsx(
              "px-2.5 py-0.5 rounded-full text-[11px] font-bold tabular-nums border",
              selectedIds.length === requiredCount
                ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300"
                : "apple-sub-box border-[var(--line)] text-[var(--text-secondary)]",
            )}
          >
            Dipilih {selectedIds.length}/{requiredCount}
          </span>
        </div>

        <div className="space-y-2.5">
          {question.options?.map((opt) => {
            const isSelected = selectedIds.some(
              (id) => id.toLowerCase() === opt.id.toLowerCase(),
            );
            const isCorrect = correctIds.includes(opt.id.toLowerCase());
            const blockedByLimit = !locked && !isSelected && atLimit;

            let style =
              "apple-sub-box hover:bg-[var(--ctrl)] border-[var(--line)] text-[var(--text-primary)]";
            if (showResult) {
              if (isCorrect && isSelected) {
                style =
                  "bg-emerald-500/15 border-emerald-600 dark:border-emerald-500 text-emerald-950 dark:text-emerald-200 font-bold";
              } else if (isCorrect && !isSelected) {
                style =
                  "bg-amber-500/15 border-amber-500 text-amber-950 dark:text-amber-200 font-semibold";
              } else if (isSelected && !isCorrect) {
                style =
                  "bg-rose-500/15 border-rose-600 dark:border-rose-500 text-rose-950 dark:text-rose-200";
              }
            } else if (isSelected) {
              style =
                "bg-[var(--accent)] text-[var(--accent-ink)] font-bold border-transparent shadow-xs";
            }

            return (
              <button
                key={opt.id}
                type="button"
                role="checkbox"
                aria-checked={isSelected}
                disabled={locked}
                onClick={() => handleToggleOption(opt.id)}
                className={clsx(
                  "w-full text-left p-3.5 rounded-2xl border text-sm flex items-center justify-between gap-3 transition-all tactile-btn min-h-[48px] cursor-pointer disabled:cursor-default",
                  blockedByLimit && "opacity-55",
                  style,
                )}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span
                    className={clsx(
                      "w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors",
                      isSelected
                        ? showResult
                          ? isCorrect
                            ? "bg-emerald-600 border-emerald-600 text-white"
                            : "bg-rose-600 border-rose-600 text-white"
                          : "bg-black/25 border-current"
                        : "border-[var(--line-strong)] bg-transparent",
                    )}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5" />}
                  </span>
                  <span className="leading-snug">{opt.text}</span>
                </span>

                {showResult && isCorrect && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                )}
                {showResult && isSelected && !isCorrect && (
                  <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // 3. IELTS Gap-Fill (typed input + live word counter + red maxWords warning)
  if (format === "gap-fill") {
    const wordCount = gradeResult.wordCount ?? 0;
    const maxWords = question.maxWords;
    const exceeded = Boolean(gradeResult.wordCountExceeded);

    return (
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
            Isian Singkat (Tepat dari Teks)
          </span>
          <div className="flex items-center gap-1.5">
            {typeof maxWords === "number" && maxWords > 0 && (
              <span
                className={clsx(
                  "px-2.5 py-0.5 rounded-full text-[11px] font-bold tabular-nums border",
                  exceeded
                    ? "bg-rose-500/20 border-rose-500 text-rose-600 dark:text-rose-300"
                    : "apple-sub-box border-[var(--line)] text-[var(--text-secondary)]",
                )}
              >
                {wordCount}/{maxWords} kata
              </span>
            )}
            {exceeded && (
              <span className="px-2 py-0.5 rounded-full bg-rose-600 text-white text-[10.5px] font-bold inline-flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                <span>Melebihi batas</span>
              </span>
            )}
          </div>
        </div>

        <div className="relative">
          <input
            type="text"
            value={value}
            disabled={locked}
            spellCheck={!disableSpellcheck}
            autoComplete="off"
            autoCorrect={disableSpellcheck ? "off" : "on"}
            autoCapitalize="none"
            onChange={(e) => onChange(e.target.value)}
            placeholder={
              maxWords
                ? `Ketik jawaban (maksimal ${maxWords} kata)...`
                : "Ketik jawaban tepat dari wacana..."
            }
            className={clsx(
              "w-full min-h-[48px] px-4 pr-10 rounded-2xl border font-semibold bg-[var(--surf)] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition-colors",
              showResult
                ? gradeResult.isCorrect
                  ? "border-emerald-500 bg-emerald-500/10"
                  : "border-rose-500 bg-rose-500/10"
                : exceeded
                  ? "border-rose-500 ring-2 ring-rose-500/30"
                  : "border-[var(--line-strong)] focus:border-[var(--accent)]",
            )}
          />
          {showResult && (
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2">
              {gradeResult.isCorrect ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
              )}
            </span>
          )}
        </div>

        <p className="text-[11px] text-[var(--text-tertiary)] m-0">
          Kata bertanda hubung (contoh: <em>vapor-permeable</em>) dihitung sebagai 1 kata sesuai aturan IELTS. Ejaan UK/US diterima.
        </p>

        {showResult && !gradeResult.isCorrect && (
          <div className="px-3.5 py-2 rounded-xl bg-emerald-500/12 border border-emerald-500/35 text-xs text-emerald-800 dark:text-emerald-200">
            <strong>Kunci Jawaban:</strong> {formatCorrectAnswerSummary(question)}
          </div>
        )}
      </div>
    );
  }

  // 4. TOEFL 2026 Complete the Words (C-Test inline letter inputs after prefix)
  if (format === "complete-words") {
    const blanks = question.cTestBlanks ?? [];
    const answersMap = parseCTestAnswers(value);
    const parts = parseCTestParagraphParts(question.cTestParagraph || "", blanks);

    const handleBlankChange = (blankId: string, nextSuffix: string) => {
      if (locked) return;
      const sanitized = nextSuffix.replace(/\s+/g, "");
      const nextMap = { ...answersMap, [blankId]: sanitized };
      onChange(serializeCTestAnswers(nextMap));
    };

    return (
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
            Complete the Words (C-Test · {blanks.length} Isian)
          </span>
          {showResult && (
            <span
              className={clsx(
                "px-2.5 py-0.5 rounded-full text-[11px] font-bold tabular-nums",
                gradeResult.isCorrect
                  ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                  : "bg-amber-500/15 text-amber-700 dark:text-amber-300",
              )}
            >
              {gradeResult.correctBlanks ?? 0}/{gradeResult.totalBlanks ?? blanks.length} kata tepat
            </span>
          )}
        </div>

        <div className="p-4 rounded-2xl apple-sub-box border border-[var(--line)] leading-[2.5] text-sm text-[var(--text-primary)]">
          {parts.map((part, idx) => {
            if (part.kind === "text") {
              return <React.Fragment key={`ct-t-${idx}`}>{part.text}</React.Fragment>;
            }
            const blank = part.blank;
            const userVal = answersMap[blank.id] ?? "";
            const expectedLen = Math.max(3, blank.answers[0]?.length ?? 4);
            const isBlankRight = Boolean(gradeResult.blankResults?.[blank.id]);

            return (
              <span
                key={`ct-b-${blank.id}`}
                className="inline-flex items-baseline whitespace-nowrap mx-0.5 align-baseline"
              >
                <span className="font-bold text-[var(--text-primary)]">{blank.prefix}</span>
                <input
                  type="text"
                  aria-label={`Lengkapi kata setelah ${blank.prefix}`}
                  value={userVal}
                  disabled={locked}
                  spellCheck={false}
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="none"
                  onChange={(e) => handleBlankChange(blank.id, e.target.value)}
                  style={{ width: `${Math.max(4.5, expectedLen + 1.8)}ch` }}
                  placeholder={"_".repeat(Math.min(6, expectedLen))}
                  className={clsx(
                    "min-h-[38px] px-2 py-1 rounded-xl border font-bold bg-[var(--surf)] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]/70 ml-0.5 transition-colors",
                    showResult
                      ? isBlankRight
                        ? "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200"
                        : "border-rose-500 bg-rose-500/15 text-rose-800 dark:text-rose-200"
                      : "border-[var(--line-strong)] focus:border-[var(--accent)]",
                  )}
                />
                {showResult && !isBlankRight && blank.answers[0] && (
                  <span className="ml-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                    ({blank.answers[0]})
                  </span>
                )}
              </span>
            );
          })}
        </div>

        <p className="text-[11px] text-[var(--text-tertiary)] m-0">
          Ketik hanya sisa huruf yang hilang tepat setelah awalan huruf tebal (tanpa mengulang awalannya).
        </p>
      </div>
    );
  }

  // 5. TOEFL 2026 Build a Sentence (touch-friendly >=44px tiles -> slot, tap-to-remove & Clear)
  if (format === "build-sentence") {
    const tiles = question.wordTiles ?? [];
    const selectedIndices = deriveSelectedTileIndices(value, tiles);
    const usedSet = new Set(selectedIndices);

    const handleAddTile = (tileIdx: number) => {
      if (locked || usedSet.has(tileIdx)) return;
      const nextIndices = [...selectedIndices, tileIdx];
      onChange(nextIndices.map((i) => tiles[i]).join(" "));
    };

    const handleRemoveSlotAt = (slotPos: number) => {
      if (locked) return;
      const nextIndices = selectedIndices.filter((_, pos) => pos !== slotPos);
      onChange(nextIndices.map((i) => tiles[i]).join(" "));
    };

    const handleClear = () => {
      if (locked) return;
      onChange("");
    };

    return (
      <div className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] tabular-nums">
            Susun Kalimat ({selectedIndices.length}/{tiles.length} kata)
          </span>
          {!locked && selectedIndices.length > 0 && (
            <button
              type="button"
              onClick={handleClear}
              className="min-h-[38px] px-3 rounded-full apple-sub-box text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer tactile-btn"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Bersihkan</span>
            </button>
          )}
        </div>

        {/* Constructed Answer Slot */}
        <div
          aria-label="Slot susunan kalimat"
          className={clsx(
            "min-h-[76px] p-3.5 rounded-2xl border-2 border-dashed flex flex-wrap items-center gap-2 transition-colors",
            showResult
              ? gradeResult.isCorrect
                ? "border-emerald-500 bg-emerald-500/10"
                : "border-rose-500 bg-rose-500/10"
              : "border-[var(--line-strong)] apple-sub-box",
          )}
        >
          {selectedIndices.length === 0 ? (
            <span className="text-xs text-[var(--text-tertiary)]">
              Ketuk ubin kata di bawah secara berurutan untuk membentuk kalimat utuh...
            </span>
          ) : (
            selectedIndices.map((tileIdx, slotPos) => (
              <button
                key={`slot-${slotPos}-${tileIdx}`}
                type="button"
                disabled={locked}
                onClick={() => handleRemoveSlotAt(slotPos)}
                title={locked ? undefined : "Ketuk untuk melepas kata"}
                className={clsx(
                  "min-h-[44px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all tactile-btn cursor-pointer disabled:cursor-default",
                  showResult
                    ? gradeResult.isCorrect
                      ? "bg-emerald-500/20 border-emerald-500/60 text-emerald-950 dark:text-emerald-100"
                      : "bg-rose-500/20 border-rose-500/60 text-rose-950 dark:text-rose-100"
                    : "bg-[var(--accent)] text-[var(--accent-ink)] border-transparent shadow-xs hover:opacity-85",
                )}
              >
                {tiles[tileIdx]}
              </button>
            ))
          )}
        </div>

        {/* Available Scrambled Word Tiles */}
        <div className="flex flex-wrap gap-2">
          {tiles.map((word, tileIdx) => {
            const isUsed = usedSet.has(tileIdx);
            return (
              <button
                key={`tile-${tileIdx}-${word}`}
                type="button"
                disabled={locked || isUsed}
                onClick={() => handleAddTile(tileIdx)}
                className={clsx(
                  "min-h-[44px] px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-all tactile-btn",
                  isUsed
                    ? "opacity-25 border-dashed border-[var(--line)] text-[var(--text-tertiary)] cursor-default"
                    : "apple-sub-box border-[var(--line-strong)] text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer",
                )}
              >
                {word}
              </button>
            );
          })}
        </div>

        {showResult && (
          <div
            className={clsx(
              "px-3.5 py-2.5 rounded-xl border text-xs flex items-start gap-2",
              gradeResult.isCorrect
                ? "bg-emerald-500/12 border-emerald-500/35 text-emerald-800 dark:text-emerald-200"
                : "bg-rose-500/12 border-rose-500/35 text-rose-800 dark:text-rose-200",
            )}
          >
            {gradeResult.isCorrect ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <XCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" />
            )}
            <div className="space-y-0.5">
              <div className="font-bold">
                {gradeResult.isCorrect ? "Susunan Kalimat Tepat!" : "Susunan Belum Tepat"}
              </div>
              {!gradeResult.isCorrect && (
                <div>
                  <strong>Kalimat Tepat:</strong> {formatCorrectAnswerSummary(question)}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // 6. Default: mcq-single / matching (>=48px touch target)
  return (
    <div className="space-y-2.5">
      {question.options?.map((opt, optIdx) => {
        const isSelected = value.trim().toLowerCase() === opt.id.trim().toLowerCase();
        const isCorrect =
          String(question.correctAnswer).trim().toLowerCase() ===
          opt.id.trim().toLowerCase();

        let style =
          "apple-sub-box hover:bg-[var(--ctrl)] border-[var(--line)] text-[var(--text-primary)]";
        if (showResult) {
          if (isCorrect) {
            style =
              "bg-emerald-500/15 border-emerald-600 dark:border-emerald-500 text-emerald-950 dark:text-emerald-200 font-bold";
          } else if (isSelected && !isCorrect) {
            style =
              "bg-rose-500/15 border-rose-600 dark:border-rose-500 text-rose-950 dark:text-rose-200";
          }
        } else if (isSelected) {
          style =
            "bg-[var(--accent)] text-[var(--accent-ink)] font-bold border-transparent shadow-xs";
        }

        const badgeLabel =
          format === "matching" && /^[ivx]+$/i.test(opt.id)
            ? opt.id.toLowerCase()
            : String.fromCharCode(65 + optIdx);

        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            disabled={locked}
            className={clsx(
              "w-full text-left p-3.5 rounded-2xl border text-sm flex items-center justify-between gap-3 transition-all tactile-btn min-h-[48px] cursor-pointer disabled:cursor-default",
              style,
            )}
          >
            <span className="flex items-center gap-3 min-w-0">
              <span
                className={clsx(
                  "w-6 h-6 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0",
                  isSelected && !showResult
                    ? "bg-black/20"
                    : "apple-card text-[var(--text-secondary)]",
                )}
              >
                {badgeLabel}
              </span>
              <span className="leading-snug">{opt.text}</span>
            </span>
            {showResult && isCorrect && (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            )}
            {showResult && isSelected && !isCorrect && (
              <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
            )}
          </button>
        );
      })}
    </div>
  );
};
