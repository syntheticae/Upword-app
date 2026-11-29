import React from "react";

const TABLE_SEP_RE = /^\s*\|?[\s:-]+\|[\s|:-]*$/;
const HEADING_RE = /^(#{1,4})\s+(.+)$/;
const UL_RE = /^\s*[-•*]\s+(.+)$/;
const OL_RE = /^\s*(\d+)[.)]\s+(.+)$/;
const QUOTE_RE = /^\s*>\s?(.*)$/;

function normalizeArrows(input: string): string {
  return input.replace(/\s*->\s*/g, " → ");
}

function splitTableRow(row: string): string[] {
  const trimmed = row.trim().replace(/^\|/, "").replace(/\|$/, "");
  return trimmed.split("|").map((cell) => cell.trim());
}

/**
 * Parses inline markdown (`code`, ***bold italic***, **bold**, *italic*)
 * recursively so nested combinations like `*She feels **bad**.*` render cleanly.
 */
export function renderInlineMarkdown(text: string, depth = 0): React.ReactNode {
  const normalized = normalizeArrows(text);
  if (depth > 4) return normalized;

  const nodes: React.ReactNode[] = [];
  const tokenRe =
    /(`[^`]+`|\*\*\*(?=\S)([\s\S]+?)(?<=\S)\*\*\*|\*\*(?=\S)([\s\S]+?)(?<=\S)\*\*|\*(?=\S)([^*\n]+?)(?<=\S)\*)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = tokenRe.exec(normalized)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(normalized.slice(lastIndex, match.index));
    }

    const full = match[0];
    if (full.startsWith("`")) {
      nodes.push(
        <code key={`c-${depth}-${keyIdx++}`} className="md-code">
          {full.slice(1, -1)}
        </code>,
      );
    } else if (match[2] !== undefined) {
      nodes.push(
        <strong key={`bi-${depth}-${keyIdx++}`} className="md-strong">
          <em>{renderInlineMarkdown(match[2], depth + 1)}</em>
        </strong>,
      );
    } else if (match[3] !== undefined) {
      nodes.push(
        <strong key={`b-${depth}-${keyIdx++}`} className="md-strong">
          {renderInlineMarkdown(match[3], depth + 1)}
        </strong>,
      );
    } else if (match[4] !== undefined) {
      nodes.push(
        <em key={`i-${depth}-${keyIdx++}`} className="md-em">
          {renderInlineMarkdown(match[4], depth + 1)}
        </em>,
      );
    }

    lastIndex = match.index + full.length;
  }

  if (lastIndex < normalized.length) {
    nodes.push(normalized.slice(lastIndex));
  }

  return nodes.length === 1 ? nodes[0] : nodes;
}

interface RichMarkdownProps {
  text: string;
  className?: string;
}

/**
 * Lightweight zero-dependency Markdown renderer supporting GFM tables,
 * headings, unordered/ordered lists, blockquotes, and inline bold/italic/code.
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
      i += 2; // Skip header + separator row
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim() && lines[i].includes("|")) {
        rows.push(splitTableRow(lines[i]));
        i += 1;
      }

      blocks.push(
        <div key={`tbl-${blockKey++}`} className="md-table-wrap">
          <table className="md-table">
            <thead>
              <tr>
                {headers.map((h, hIdx) => (
                  <th key={hIdx}>{renderInlineMarkdown(h)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {headers.map((_, cIdx) => (
                    <td key={cIdx}>{renderInlineMarkdown(row[cIdx] ?? "")}</td>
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

    // 4. Unordered List (- / • / * )
    if (UL_RE.test(line)) {
      const items: string[] = [];
      while (i < lines.length && UL_RE.test(lines[i])) {
        const m = lines[i].match(UL_RE);
        if (m) items.push(m[1]);
        i += 1;
      }
      blocks.push(
        <ul key={`ul-${blockKey++}`} className="md-list">
          {items.map((item, idx) => (
            <li key={idx}>{renderInlineMarkdown(item)}</li>
          ))}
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

    // 6. Standard Paragraph (merges soft-wrapped lines until next block)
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
}

/**
 * Converts pipe-delimited formula strings (e.g. "I -> am | He/She/It -> is")
 * into crisp structured rows/tables instead of raw `|` text walls.
 */
export const FormulaDisplay: React.FC<FormulaDisplayProps> = ({ text, className }) => {
  const cleaned = text.trim();
  if (!cleaned) return null;

  const rawParts = cleaned
    .split(/\s+\|\s+/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (rawParts.length <= 1) {
    return (
      <div className={className ? `md-formula-single ${className}` : "md-formula-single"}>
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

  // Check if all parts are arrow mappings (`A -> B` or `A → B`)
  const allArrowPairs = parts.every((p) => /\s*(?:->|→)\s*/.test(p));
  if (allArrowPairs) {
    return (
      <div className={className ? `md-formula-stack ${className}` : "md-formula-stack"}>
        {heading && <span className="md-formula-heading">{renderInlineMarkdown(heading)}</span>}
        <div className="md-kv-list">
          {parts.map((part, idx) => {
            const [left, ...rightParts] = part.split(/\s*(?:->|→)\s*/);
            const right = rightParts.join(" → ");
            return (
              <div key={idx} className="md-kv-row">
                <span className="md-kv-key">{renderInlineMarkdown(left)}</span>
                <span className="md-kv-arrow" aria-hidden="true">
                  →
                </span>
                <span className="md-kv-val">{renderInlineMarkdown(right)}</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Check if all parts are `Label: Value` pairs
  const allColonPairs = parts.every((p) => p.includes(":"));
  if (allColonPairs) {
    return (
      <div className={className ? `md-formula-stack ${className}` : "md-formula-stack"}>
        {heading && <span className="md-formula-heading">{renderInlineMarkdown(heading)}</span>}
        <div className="md-kv-list">
          {parts.map((part, idx) => {
            const cIdx = part.indexOf(":");
            const left = part.slice(0, cIdx).trim();
            const right = part.slice(cIdx + 1).trim();
            return (
              <div key={idx} className="md-kv-row md-kv-row--colon">
                <span className="md-kv-key">{renderInlineMarkdown(left)}</span>
                <span className="md-kv-val">{renderInlineMarkdown(right)}</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Generic pipe-separated items rendered as clean individual rows
  return (
    <div className={className ? `md-formula-stack ${className}` : "md-formula-stack"}>
      {heading && <span className="md-formula-heading">{renderInlineMarkdown(heading)}</span>}
      <div className="md-kv-list">
        {parts.map((part, idx) => (
          <div key={idx} className="md-kv-item">
            {renderInlineMarkdown(part)}
          </div>
        ))}
      </div>
    </div>
  );
};
