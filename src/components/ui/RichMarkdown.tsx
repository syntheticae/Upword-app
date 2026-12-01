import React, { useState } from "react";

const TABLE_SEP_RE = /^\s*\|?[\s:-]+\|[\s|:-]*$/;
const HEADING_RE = /^(#{1,4})\s+(.+)$/;
const UL_RE = /^\s*[-•*]\s+(.+)$/;
const OL_RE = /^\s*(\d+)[.)]\s+(.+)$/;
const QUOTE_RE = /^\s*>\s?(.*)$/;
const CONTRAST_ITEM_RE = /^❌\s*([^❌✅\n]+?)\s*(?:->|→|➔)\s*✅\s*(.+)$/;

// Detects IPA characters (e.g. ɪ, ː, ʒ, ɛ, ʊ, ʌ, ə, ɜ, ʃ, θ, ð, ŋ, ɑ, ɔ)
const IPA_SPECIAL_RE = /[ɪɛæɑɔʊʌəɜːʃʒθðŋˈˌː]/;
// Detects valid short plain-ASCII phonetic transcriptions like /f/, /v/, /s/, /z/, /p/, /t/, /k/, /b/, /d/, /g/, /r/, /l/, /h/
const IPA_SHORT_ASCII_RE = /^[a-z]{1,3}(?:-[a-z]{1,3})?$/;

function isValidIpaContent(raw: string): boolean {
  const s = raw.trim();
  if (!s || s.length > 22) return false;
  if (/\s{2,}|https?:/.test(s)) return false;
  if (IPA_SPECIAL_RE.test(s)) return true;
  return IPA_SHORT_ASCII_RE.test(s);
}

function normalizeArrows(input: string): string {
  return input.replace(/\s*(?:->|➔)\s*/g, " → ");
}

function splitTableRow(row: string): string[] {
  const trimmed = row.trim().replace(/^\|/, "").replace(/\|$/, "");
  return trimmed.split(/(?<!\\)\|/).map((cell) => cell.replace(/\\\|/g, "|").trim());
}

/**
 * Formats plain text segments so inline phonetic notations such as
 * `A (/eɪ/)`, `E (/iː/)`, `G (/dʒiː/)` or standalone `/eɪ/` render as
 * crisp, uniform phonetic chips instead of cluttered raw parentheses.
 */
function renderPhoneticRuns(segment: string, keyPrefix: string): React.ReactNode {
  if (!segment.includes("/")) return segment;

  const nodes: React.ReactNode[] = [];
  // Group 1+2: Term + (/ipa/) e.g. A (/eɪ/) or live (/lɪv/)
  // Group 3+4: Term=/ipa/ e.g. A=/eɪ/ or W=/ˈdʌb.əl.juː/
  // Group 5: Standalone /ipa/ bounded by non-alphanumeric chars
  const phoneticRe =
    /\b([A-Za-z][A-Za-z'-]{0,14})\s*\(\/([^/\n]{1,22})\/\)|\b([A-Za-z][A-Za-z'-]{0,14})\s*=\s*\/([^/\n]{1,22})\/|(?<![A-Za-z0-9:/])\/([^/\n]{1,22})\/(?![A-Za-z0-9/])/g;

  let lastIdx = 0;
  let match: RegExpExecArray | null;
  let k = 0;

  while ((match = phoneticRe.exec(segment)) !== null) {
    const [full, pairTerm, pairIpa, eqTerm, eqIpa, soloIpa] = match;
    const term = pairTerm || eqTerm;
    const ipa = pairIpa || eqIpa;

    if (term && ipa && isValidIpaContent(ipa)) {
      if (match.index > lastIdx) {
        nodes.push(segment.slice(lastIdx, match.index));
      }
      nodes.push(
        <span key={`${keyPrefix}-p-${k++}`} className="ipa-pair">
          <span className="ipa-pair__term">{term}</span>
          <span className="ipa-pill">/{ipa.trim()}/</span>
        </span>,
      );
      lastIdx = match.index + full.length;
    } else if (soloIpa && isValidIpaContent(soloIpa)) {
      if (match.index > lastIdx) {
        nodes.push(segment.slice(lastIdx, match.index));
      }
      nodes.push(
        <span key={`${keyPrefix}-s-${k++}`} className="ipa-pill">
          /{soloIpa.trim()}/
        </span>,
      );
      lastIdx = match.index + full.length;
    }
  }

  if (nodes.length === 0) return segment;
  if (lastIdx < segment.length) {
    nodes.push(segment.slice(lastIdx));
  }
  return nodes;
}

function scanSingleAsterisk(
  str: string,
  pos: number,
): { tag: "em"; content: string; end: number } | null {
  let inDouble = false;
  let k = pos + 1;
  while (k < str.length && str[k] !== "\n") {
    if (str[k] === "`") {
      const closeCode = str.indexOf("`", k + 1);
      if (closeCode > k && !str.slice(k + 1, closeCode).includes("\n")) {
        k = closeCode + 1;
        continue;
      }
    }
    if (str[k] === "*") {
      let m = 0;
      while (str[k + m] === "*") m += 1;
      const prevOk = k > pos + 1 && !/\s/.test(str[k - 1]);
      const nextOk = k + m < str.length && str[k + m] !== "\n" && !/\s/.test(str[k + m]);
      if (m === 3 && inDouble && prevOk) {
        return { tag: "em", content: str.slice(pos + 1, k + 2), end: k + 3 };
      }
      if (m === 2) {
        if (inDouble && prevOk) {
          inDouble = false;
        } else if (!inDouble && nextOk) {
          inDouble = true;
        }
      } else if (m === 1 && !inDouble && prevOk) {
        return { tag: "em", content: str.slice(pos + 1, k), end: k + 1 };
      }
      k += m;
      continue;
    }
    k += 1;
  }
  return null;
}

function scanDoubleAsterisk(
  str: string,
  pos: number,
): { tag: "strong"; content: string; end: number } | null {
  let inSingle = false;
  let k = pos + 2;
  while (k < str.length) {
    if (str[k] === "`") {
      const closeCode = str.indexOf("`", k + 1);
      if (closeCode > k && !str.slice(k + 1, closeCode).includes("\n")) {
        k = closeCode + 1;
        continue;
      }
    }
    if (str[k] === "*") {
      let m = 0;
      while (str[k + m] === "*") m += 1;
      const prevOk = k > pos + 2 && !/\s/.test(str[k - 1]);
      const nextOk = k + m < str.length && !/\s/.test(str[k + m]);
      if (m === 3 && inSingle && prevOk) {
        return { tag: "strong", content: str.slice(pos + 2, k + 1), end: k + 3 };
      }
      if (m === 2 && !inSingle && prevOk) {
        return { tag: "strong", content: str.slice(pos + 2, k), end: k + 2 };
      }
      if (m === 1) {
        if (inSingle && prevOk) {
          inSingle = false;
        } else if (!inSingle && nextOk) {
          inSingle = true;
        }
      }
      k += m;
      continue;
    }
    k += 1;
  }
  return null;
}

function matchAsteriskSpan(
  str: string,
  pos: number,
  runLen: number,
): { tag: "em" | "strong" | "strong-em"; content: string; end: number } | null {
  if (pos + runLen >= str.length || /\s/.test(str[pos + runLen])) {
    return null;
  }
  if (runLen === 1) {
    return scanSingleAsterisk(str, pos);
  }
  if (runLen === 2) {
    return scanDoubleAsterisk(str, pos);
  }
  if (runLen === 3) {
    let k = pos + 3;
    while (k < str.length && str[k] !== "\n") {
      if (str[k] === "`") {
        const closeCode = str.indexOf("`", k + 1);
        if (closeCode > k && !str.slice(k + 1, closeCode).includes("\n")) {
          k = closeCode + 1;
          continue;
        }
      }
      if (str[k] === "*") {
        let m = 0;
        while (str[k + m] === "*") m += 1;
        const prevOk = k > pos + 3 && !/\s/.test(str[k - 1]);
        if (m >= 3 && prevOk) {
          return { tag: "strong-em", content: str.slice(pos + 3, k), end: k + 3 };
        }
        if (m === 2 && prevOk) {
          return scanSingleAsterisk(str, pos);
        }
        if (m === 1 && prevOk) {
          return scanDoubleAsterisk(str, pos);
        }
        break;
      }
      k += 1;
    }
  }
  return null;
}

function findClosingTilde(str: string, pos: number): number {
  let k = pos + 2;
  while (k + 1 < str.length && str[k] !== "\n") {
    if (str[k] === "`") {
      const closeCode = str.indexOf("`", k + 1);
      if (closeCode > k && !str.slice(k + 1, closeCode).includes("\n")) {
        k = closeCode + 1;
        continue;
      }
    }
    if (str[k] === "~" && str[k + 1] === "~" && k > pos + 2 && !/\s/.test(str[k - 1])) {
      return k;
    }
    k += 1;
  }
  return -1;
}

/**
 * Parses inline markdown (`code`, ***bold-italic***, nested *... **...** ...*,
 * **bold**, *italic*, ~~strikethrough~~) and phonetic IPA chips recursively.
 */
export function renderInlineMarkdown(text: string, depth = 0): React.ReactNode {
  const normalized = depth === 0 ? normalizeArrows(text) : text;
  if (depth > 6 || !normalized) return normalized;

  const nodes: React.ReactNode[] = [];
  let plainStart = 0;
  let i = 0;
  let keyIdx = 0;

  const flushPlain = (endIdx: number) => {
    if (endIdx > plainStart) {
      const plain = normalized.slice(plainStart, endIdx);
      nodes.push(
        <React.Fragment key={`t-${depth}-${keyIdx++}`}>
          {renderPhoneticRuns(plain, `r-${depth}-${keyIdx}`)}
        </React.Fragment>,
      );
    }
  };

  while (i < normalized.length) {
    const ch = normalized[i];

    // 1. Inline code (`...`)
    if (ch === "`") {
      const closeCode = normalized.indexOf("`", i + 1);
      if (closeCode > i + 1 && !normalized.slice(i + 1, closeCode).includes("\n")) {
        flushPlain(i);
        nodes.push(
          <code key={`c-${depth}-${keyIdx++}`} className="md-code">
            {normalized.slice(i + 1, closeCode)}
          </code>,
        );
        i = closeCode + 1;
        plainStart = i;
        continue;
      }
    }

    // 2. Strikethrough (~~...~~)
    if (
      ch === "~" &&
      normalized[i + 1] === "~" &&
      i + 2 < normalized.length &&
      normalized[i + 2] !== "~" &&
      !/\s/.test(normalized[i + 2])
    ) {
      const closeTilde = findClosingTilde(normalized, i);
      if (closeTilde !== -1) {
        flushPlain(i);
        nodes.push(
          <del key={`d-${depth}-${keyIdx++}`} className="opacity-70 line-through">
            {renderInlineMarkdown(normalized.slice(i + 2, closeTilde), depth + 1)}
          </del>,
        );
        i = closeTilde + 2;
        plainStart = i;
        continue;
      }
    }

    // 3. Emphasis & Strong (*, **, ***, and nested bold/italic combinations)
    if (ch === "*") {
      let runLen = 0;
      while (normalized[i + runLen] === "*") runLen += 1;
      if (runLen > 3) {
        i += runLen;
        continue;
      }
      const matched = matchAsteriskSpan(normalized, i, runLen);
      if (matched) {
        flushPlain(i);
        if (matched.tag === "strong-em") {
          nodes.push(
            <strong key={`bi-${depth}-${keyIdx++}`} className="md-strong">
              <em className="md-em">{renderInlineMarkdown(matched.content, depth + 1)}</em>
            </strong>,
          );
        } else if (matched.tag === "strong") {
          nodes.push(
            <strong key={`b-${depth}-${keyIdx++}`} className="md-strong">
              {renderInlineMarkdown(matched.content, depth + 1)}
            </strong>,
          );
        } else {
          nodes.push(
            <em key={`i-${depth}-${keyIdx++}`} className="md-em">
              {renderInlineMarkdown(matched.content, depth + 1)}
            </em>,
          );
        }
        i = matched.end;
        plainStart = i;
        continue;
      }
      i += 1;
      continue;
    }

    i += 1;
  }

  flushPlain(normalized.length);

  if (nodes.length === 0) return normalized;
  return nodes.length === 1 ? nodes[0] : nodes;
}

interface RichMarkdownProps {
  text: string;
  className?: string;
}

/**
 * Lightweight zero-dependency Markdown renderer supporting GFM tables,
 * headings, unordered/ordered lists, blockquotes, inline bold/italic/code,
 * strikethrough, Wrong-vs-Right contrast pills, and automatic phonetic IPA chips.
 */
export const RichMarkdown: React.FC<RichMarkdownProps> = ({ text, className }) => {
  if (!text || !text.trim()) return null;

  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let blockKey = 0;

  const isTableStart = (idx: number): boolean =>
    idx + 1 < lines.length &&
    lines[idx].includes("|") &&
    TABLE_SEP_RE.test(lines[idx + 1]) &&
    lines[idx + 1].includes("-");

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // 1. GFM Markdown Table
    if (isTableStart(i)) {
      const headers = splitTableRow(lines[i]);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim() && lines[i].includes("|")) {
        rows.push(splitTableRow(lines[i]));
        i += 1;
      }

      blocks.push(
        <div
          key={`tbl-${blockKey++}`}
          className="md-table-wrap overflow-x-auto rounded-xl border border-[var(--line)] apple-sub-box"
        >
          <table className="md-table w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--line-strong)] bg-[var(--ctrl)]">
                {headers.map((h, hIdx) => (
                  <th key={hIdx} className="px-3.5 py-2.5 font-bold text-[var(--text-primary)]">
                    {renderInlineMarkdown(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)]">
              {rows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className="hover:bg-black/[0.02] dark:hover:bg-white/[0.03] transition-colors"
                >
                  {headers.map((_, cIdx) => (
                    <td key={cIdx} className="px-3.5 py-2.5 align-top text-[var(--text-secondary)]">
                      {renderInlineMarkdown(row[cIdx] ?? "")}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    // 2. Headings (# - ####)
    const headingMatch = trimmed.match(HEADING_RE);
    if (headingMatch) {
      blocks.push(
        <h4 key={`h-${blockKey++}`} className="md-heading">
          {renderInlineMarkdown(headingMatch[2])}
        </h4>,
      );
      i += 1;
      continue;
    }

    // 3. Blockquotes (> ...)
    if (QUOTE_RE.test(trimmed)) {
      const quoteLines: string[] = [];
      while (i < lines.length && QUOTE_RE.test(lines[i].trim())) {
        quoteLines.push(lines[i].trim().replace(QUOTE_RE, "$1"));
        i += 1;
      }
      blocks.push(
        <blockquote key={`q-${blockKey++}`} className="md-quote">
          {quoteLines.map((ql, qIdx) => (
            <p key={qIdx} className="md-p">
              {renderInlineMarkdown(ql)}
            </p>
          ))}
        </blockquote>,
      );
      continue;
    }

    // 4. Unordered List (- / • / * ), with semantic Wrong-vs-Right comparison rows
    if (UL_RE.test(line)) {
      const items: string[] = [];
      while (i < lines.length && UL_RE.test(lines[i])) {
        const m = lines[i].match(UL_RE);
        if (m) items.push(m[1]);
        i += 1;
      }
      const allContrast = items.length > 0 && items.every((it) => CONTRAST_ITEM_RE.test(it.trim()));
      blocks.push(
        <ul
          key={`ul-${blockKey++}`}
          className={allContrast ? "md-list list-none !pl-0 space-y-2" : "md-list"}
        >
          {items.map((item, idx) => {
            const contrastMatch = item.trim().match(CONTRAST_ITEM_RE);
            if (contrastMatch) {
              return (
                <li
                  key={idx}
                  data-contrast-row="true"
                  className="list-none flex flex-wrap items-center gap-2 p-2.5 rounded-xl apple-sub-box border border-[var(--line)]"
                >
                  <span
                    data-contrast-side="wrong"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--ao-error-bg)] border border-[var(--ao-error-border)] text-xs text-[var(--text-secondary)]"
                  >
                    <span className="font-bold text-rose-500 text-[10px] uppercase tracking-wider shrink-0">
                      Salah
                    </span>
                    <span className="line-through">
                      {renderInlineMarkdown(contrastMatch[1].trim())}
                    </span>
                  </span>
                  <span
                    className="text-xs font-bold text-[var(--text-tertiary)] shrink-0"
                    aria-hidden="true"
                  >
                    →
                  </span>
                  <span
                    data-contrast-side="right"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs font-semibold text-[var(--text-primary)]"
                  >
                    <span className="font-bold text-emerald-600 dark:text-emerald-400 text-[10px] uppercase tracking-wider shrink-0">
                      Benar
                    </span>
                    <span>{renderInlineMarkdown(contrastMatch[2].trim())}</span>
                  </span>
                </li>
              );
            }
            return <li key={idx}>{renderInlineMarkdown(item)}</li>;
          })}
        </ul>,
      );
      continue;
    }

    // 5. Ordered List (1. / 2. )
    if (OL_RE.test(line)) {
      const items: Array<{ num: string; text: string }> = [];
      while (i < lines.length && OL_RE.test(lines[i])) {
        const m = lines[i].match(OL_RE);
        if (m) items.push({ num: m[1], text: m[2] });
        i += 1;
      }
      blocks.push(
        <ol key={`ol-${blockKey++}`} className="md-olist">
          {items.map((item, idx) => (
            <li key={idx}>
              <span className="md-olist__num">{item.num}.</span>
              <span>{renderInlineMarkdown(item.text)}</span>
            </li>
          ))}
        </ol>,
      );
      continue;
    }

    // 6. Standard Paragraph
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !isTableStart(i) &&
      !HEADING_RE.test(lines[i].trim()) &&
      !QUOTE_RE.test(lines[i].trim()) &&
      !UL_RE.test(lines[i]) &&
      !OL_RE.test(lines[i])
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }

    blocks.push(
      <p key={`p-${blockKey++}`} className="md-p">
        {paraLines.map((pl, pIdx) => (
          <React.Fragment key={pIdx}>
            {pIdx > 0 && <br />}
            {renderInlineMarkdown(pl)}
          </React.Fragment>
        ))}
      </p>,
    );
  }

  return <div className={className ? `md-body ${className}` : "md-body"}>{blocks}</div>;
};

interface FormulaDisplayProps {
  text: string;
  className?: string;
  interactiveMatrix?: boolean;
}

interface ParsedFormulaTile {
  key: string;
  value: string;
  chips?: string[];
  mode: "arrow" | "colon" | "item";
}

/**
 * Extracts crisp letter/token chips when a value is a compact sequence of
 * letters or short tokens (e.g. "A H J K", "B C D E G P T V (Z-US)", "am, is, are").
 */
function extractLetterChips(val: string): string[] | undefined {
  const cleaned = val.trim();
  // Match space-separated uppercase letter groups like "A H J K" or "B C D E G P T V (Z-US)"
  const upperLettersRe = /^(?:[A-Z](?:-[A-Z]{2})?|\([A-Z]-[A-Z]{2}\))(?:\s+(?:[A-Z](?:-[A-Z]{2})?|\([A-Z]-[A-Z]{2}\)))*$/;
  if (upperLettersRe.test(cleaned)) {
    return cleaned.split(/\s+/).map((tok) => tok.replace(/^\(|\)$/g, ""));
  }
  return undefined;
}

/**
 * Converts pipe-delimited formula strings (e.g. "I -> am | He/She/It -> is" or
 * "/eɪ/: A H J K | /iː/: B C D E") into either structured rows or Opsi 1's
 * Interactive Gradient Matrix (2-column tappable tiles + focused active strip).
 */
export const FormulaDisplay: React.FC<FormulaDisplayProps> = ({
  text,
  className,
  interactiveMatrix = false,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const cleaned = text.trim();
  if (!cleaned) return null;

  const rawParts = cleaned
    .split(/\s+\|\s+/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (rawParts.length <= 1) {
    return (
      <div
        className={
          className
            ? `md-formula-single ${interactiveMatrix ? "md-formula-single--accent" : ""} ${className}`
            : `md-formula-single${interactiveMatrix ? " md-formula-single--accent" : ""}`
        }
      >
        {renderInlineMarkdown(cleaned)}
      </div>
    );
  }

  // Detect optional prefix title on the first segment (e.g. "Pasangan Mutlak: I -> am")
  let heading: string | null = null;
  const parts = [...rawParts];
  const firstColon = parts[0].indexOf(":");
  const restHaveColon = parts.slice(1).every((p) => p.includes(":"));
  if (firstColon > 0 && !restHaveColon) {
    const candidateHead = parts[0].slice(0, firstColon).trim();
    const candidateBody = parts[0].slice(firstColon + 1).trim();
    if (candidateHead && candidateBody) {
      heading = candidateHead;
      parts[0] = candidateBody;
    }
  }

  const allArrowPairs = parts.every((p) => /\s*(?:->|→)\s*/.test(p));
  const allColonPairs = !allArrowPairs && parts.every((p) => p.includes(":"));

  const tiles: ParsedFormulaTile[] = parts.map((part) => {
    if (allArrowPairs) {
      const [left, ...rightParts] = part.split(/\s*(?:->|→)\s*/);
      const val = rightParts.join(" → ");
      return { key: left.trim(), value: val.trim(), chips: extractLetterChips(val), mode: "arrow" };
    }
    if (allColonPairs) {
      const cIdx = part.indexOf(":");
      const left = part.slice(0, cIdx).trim();
      const right = part.slice(cIdx + 1).trim();
      return { key: left, value: right, chips: extractLetterChips(right), mode: "colon" };
    }
    return { key: "", value: part, chips: extractLetterChips(part), mode: "item" };
  });

  // Opsi 1: Interactive Gradient Matrix (2-column tappable tiles + focused active highlight)
  if (interactiveMatrix && tiles.length >= 2) {
    const safeIdx = Math.min(activeIdx, tiles.length - 1);
    const activeTile = tiles[safeIdx];
    const hasOddLast = tiles.length % 2 === 1;
    const compactGrid = tiles.every((t) => (t.key.length + t.value.length) <= 68);

    return (
      <div className={className ? `md-formula-stack ${className}` : "md-formula-stack"}>
        {heading && <span className="md-formula-heading">{renderInlineMarkdown(heading)}</span>}

        <div
          className={compactGrid ? "gm-matrix" : "gm-matrix gm-matrix--single"}
          role="listbox"
          aria-label="Bagan rumus interaktif"
        >
          {tiles.map((tile, idx) => {
            const isActive = idx === safeIdx;
            const spanFull = compactGrid && hasOddLast && idx === tiles.length - 1;
            return (
              <button
                key={idx}
                type="button"
                role="option"
                aria-selected={isActive}
                onClick={() => setActiveIdx(idx)}
                className={`md-kv-row gm-tile${isActive ? " gm-tile--active" : ""}${spanFull ? " gm-tile--span2" : ""}`}
              >
                {tile.key && (
                  <div className="gm-tile__head">
                    <span className="gm-tile__key">{renderInlineMarkdown(tile.key)}</span>
                    {tile.chips && (
                      <span className="gm-tile__count">{tile.chips.length} item</span>
                    )}
                  </div>
                )}

                {tile.chips ? (
                  <div className="gm-tile__chips">
                    {tile.chips.map((ch, cIdx) => (
                      <span key={cIdx} className="gm-chip">
                        {ch}
                      </span>
                    ))}
                  </div>
                ) : (
                  <div className="gm-tile__val">{renderInlineMarkdown(tile.value)}</div>
                )}
              </button>
            );
          })}
        </div>

        {/* Focused Active Insight Strip tinted with the active module gradient */}
        <div className="gm-focus" aria-live="polite">
          <div className="gm-focus__top">
            <span className="gm-focus__label">
              {activeTile.key ? (
                <>Fokus {renderInlineMarkdown(activeTile.key)}</>
              ) : (
                `Pola ${safeIdx + 1} dari ${tiles.length}`
              )}
            </span>
            <span className="gm-focus__index">
              {safeIdx + 1}/{tiles.length}
            </span>
          </div>
          <div className="gm-focus__body">
            {activeTile.chips
              ? activeTile.chips.join(" · ")
              : renderInlineMarkdown(activeTile.value)}
          </div>
        </div>
      </div>
    );
  }

  // Default structured rows (used inside Cheat Sheets, Four-Layer Cards & static SSR checks)
  if (allArrowPairs) {
    return (
      <div className={className ? `md-formula-stack ${className}` : "md-formula-stack"}>
        {heading && <span className="md-formula-heading">{renderInlineMarkdown(heading)}</span>}
        <div className="md-kv-list">
          {tiles.map((tile, idx) => (
            <div key={idx} className="md-kv-row">
              <span className="md-kv-key">{renderInlineMarkdown(tile.key)}</span>
              <span className="md-kv-arrow" aria-hidden="true">
                →
              </span>
              <span className="md-kv-val">{renderInlineMarkdown(tile.value)}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (allColonPairs) {
    return (
      <div className={className ? `md-formula-stack ${className}` : "md-formula-stack"}>
        {heading && <span className="md-formula-heading">{renderInlineMarkdown(heading)}</span>}
        <div className="md-kv-list">
          {tiles.map((tile, idx) => (
            <div key={idx} className="md-kv-row md-kv-row--colon">
              <span className="md-kv-key">{renderInlineMarkdown(tile.key)}</span>
              <span className="md-kv-val">{renderInlineMarkdown(tile.value)}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={className ? `md-formula-stack ${className}` : "md-formula-stack"}>
      {heading && <span className="md-formula-heading">{renderInlineMarkdown(heading)}</span>}
      <div className="md-kv-list">
        {tiles.map((tile, idx) => (
          <div key={idx} className="md-kv-item">
            {renderInlineMarkdown(tile.value)}
          </div>
        ))}
      </div>
    </div>
  );
};
