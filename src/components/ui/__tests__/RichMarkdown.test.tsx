import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it } from "vitest";
import { FormulaDisplay, RichMarkdown, renderInlineMarkdown } from "../RichMarkdown";

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement | null = null;
let root: Root | null = null;

function mountNode(node: React.ReactNode): HTMLDivElement {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root?.render(<>{node}</>);
  });
  return container;
}

afterEach(() => {
  if (root) {
    act(() => {
      root?.unmount();
    });
    root = null;
  }
  if (container) {
    container.remove();
    container = null;
  }
});

describe("RichMarkdown & renderInlineMarkdown", () => {
  it("parses ***bold-italic*** and nested bold-inside-italic (***do** homework* and *make a **decision***) with zero leaked asterisks", () => {
    const host = mountNode(
      <div>
        <span data-testid="case-1">{renderInlineMarkdown("***do** homework*")}</span>
        <span data-testid="case-2">{renderInlineMarkdown("*make a **decision***")}</span>
        <span data-testid="case-3">{renderInlineMarkdown("***critical exam rule***")}</span>
        <span data-testid="case-4">
          {renderInlineMarkdown(
            "*interested **in pursuing** | without **understanding** | in addition **to conducting***",
          )}
        </span>
      </div>,
    );

    expect(host.textContent).not.toContain("*");

    const c1 = host.querySelector("[data-testid='case-1']")!;
    expect(c1.textContent).toBe("do homework");
    expect(c1.querySelector("em strong")?.textContent).toBe("do");

    const c2 = host.querySelector("[data-testid='case-2']")!;
    expect(c2.textContent).toBe("make a decision");
    expect(c2.querySelector("em strong")?.textContent).toBe("decision");

    const c3 = host.querySelector("[data-testid='case-3']")!;
    expect(c3.textContent).toBe("critical exam rule");
    expect(c3.querySelector("strong em")?.textContent).toBe("critical exam rule");

    const c4 = host.querySelector("[data-testid='case-4']")!;
    expect(c4.querySelectorAll("em strong")).toHaveLength(3);
  });

  it("handles triple-boundary nested combinations (***do** and **make***, **bold *italic***, ***italic* bold**), inline code asterisks, and unclosed linguistic asterisks safely", () => {
    const host = mountNode(
      <div>
        <span data-testid="combo-1">{renderInlineMarkdown("***do** and **make***")}</span>
        <span data-testid="combo-2">{renderInlineMarkdown("**bold *italic***")}</span>
        <span data-testid="combo-3">{renderInlineMarkdown("***italic* bold**")}</span>
        <span data-testid="code-1">{renderInlineMarkdown("Gunakan pola `*REcord` vs `re*CORD`")}</span>
        <span data-testid="unclosed-1">
          {renderInlineMarkdown("Dilarang memakai continuous (*is knowing SALAH).")}
        </span>
      </div>,
    );

    const combo1 = host.querySelector("[data-testid='combo-1']")!;
    expect(combo1.textContent).toBe("do and make");
    expect(combo1.querySelectorAll("em strong")).toHaveLength(2);

    const combo2 = host.querySelector("[data-testid='combo-2']")!;
    expect(combo2.textContent).toBe("bold italic");
    expect(combo2.querySelector("strong em")?.textContent).toBe("italic");

    const combo3 = host.querySelector("[data-testid='combo-3']")!;
    expect(combo3.textContent).toBe("italic bold");
    expect(combo3.querySelector("strong em")?.textContent).toBe("italic");

    const code1 = host.querySelector("[data-testid='code-1']")!;
    expect(code1.querySelectorAll("code")[0]?.textContent).toBe("*REcord");
    expect(code1.querySelectorAll("code")[1]?.textContent).toBe("re*CORD");

    const unclosed1 = host.querySelector("[data-testid='unclosed-1']")!;
    expect(unclosed1.textContent).toContain("(*is knowing SALAH).");
  });

  it("parses ~~strikethrough~~ including nested emphasis (~~*Look the issue into*~~) with zero leaked tildes", () => {
    const host = mountNode(
      <RichMarkdown text="Hindari pola berikut: ~~*Look the issue into*~~ dan ~~the~~ Indonesia." />,
    );

    expect(host.textContent).not.toContain("~");
    expect(host.textContent).not.toContain("*");

    const dels = host.querySelectorAll("del");
    expect(dels).toHaveLength(2);
    expect(dels[0].className).toContain("line-through");
    expect(dels[0].querySelector("em")?.textContent).toBe("Look the issue into");
    expect(dels[1].textContent).toBe("the");
  });

  it("auto-detects - ❌ <wrong> -> ✅ <right> list rows (including ->, →, and ➔) as semantic Wrong-vs-Right comparison badges", () => {
    const markdown = [
      "- ❌ *make homework* -> ✅ ***do** homework*",
      "- ❌ *strong rain* → ✅ ***heavy** rain*",
      "- ❌ *do a mistake* ➔ ✅ ***make** a mistake*",
    ].join("\n");

    const host = mountNode(<RichMarkdown text={markdown} />);

    expect(host.textContent).not.toContain("*");
    expect(host.textContent).not.toContain("❌");
    expect(host.textContent).not.toContain("✅");

    const rows = host.querySelectorAll("[data-contrast-row='true']");
    expect(rows).toHaveLength(3);

    const firstWrong = rows[0].querySelector("[data-contrast-side='wrong']")!;
    const firstRight = rows[0].querySelector("[data-contrast-side='right']")!;
    expect(firstWrong.textContent).toContain("Salah");
    expect(firstWrong.textContent).toContain("make homework");
    expect(firstRight.textContent).toContain("Benar");
    expect(firstRight.querySelector("em strong")?.textContent).toBe("do");
    expect(firstRight.textContent).toContain("do homework");
  });

  it("renders GFM pipe tables inside a responsive Liquid Glass table card with inline markdown in headers and cells", () => {
    const tableMd = [
      "| **Skor Band** | *Rentang 0-120* | `CEFR` & Contoh |",
      "| :--- | :---: | :--- |",
      "| **Band 6.0** | 114 -> 120 | ***C2** Proficient* |",
      "| **Band 5.5** | 107 -> 113 | ~~Lama~~ **C1** |",
    ].join("\n");

    const host = mountNode(<RichMarkdown text={tableMd} />);

    expect(host.textContent).not.toContain("|");
    expect(host.textContent).not.toContain("*");
    expect(host.textContent).not.toContain("~");

    const wrap = host.querySelector(".md-table-wrap")!;
    expect(wrap).toBeTruthy();
    expect(wrap.className).toContain("overflow-x-auto");
    expect(wrap.className).toContain("rounded-xl");

    const headers = Array.from(wrap.querySelectorAll("thead th"));
    expect(headers).toHaveLength(3);
    expect(headers[0].querySelector("strong")?.textContent).toBe("Skor Band");
    expect(headers[1].querySelector("em")?.textContent).toBe("Rentang 0-120");
    expect(headers[2].querySelector("code")?.textContent).toBe("CEFR");

    const rows = wrap.querySelectorAll("tbody tr");
    expect(rows).toHaveLength(2);
    expect(rows[0].textContent).toContain("114 → 120");
    expect(rows[0].querySelector("em strong")?.textContent).toBe("C2");
    expect(rows[1].querySelector("del")?.textContent).toBe("Lama");
  });

  it("renders FormulaDisplay interactiveMatrix tiles cleanly with inline markdown", () => {
    const host = mountNode(
      <FormulaDisplay
        text="Pola Inti: **Subject** -> Finite Verb | *Embedded Q* -> QW + S + V"
        interactiveMatrix
      />,
    );

    expect(host.textContent).not.toContain("*");
    const options = host.querySelectorAll("button[role='option']");
    expect(options).toHaveLength(2);
    expect(options[0].textContent).toContain("Subject");
    expect(options[1].textContent).toContain("Embedded Q");
  });
});
