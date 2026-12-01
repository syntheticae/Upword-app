import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ExamQuestion } from "@/types/exam";
import {
  InteractiveExamItem,
  gradeMockQuestion,
  isQuestionAnswered,
  parseCTestParagraphParts,
  resolveItemFormat,
  serializeCTestAnswers,
  serializeMultiSelection,
} from "../InteractiveExamItem";
import {
  InteractivePassageReader,
  segmentParagraphText,
  splitParagraphIntoSentences,
} from "../InteractivePassageReader";
import { ScoreReportCard, type ScoreReportSummary } from "../ScoreReportCard";

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement | null = null;
let root: Root | null = null;

function mountElement(node: React.ReactElement) {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root?.render(node);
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

const SAMPLE_TFNG: ExamQuestion = {
  id: "q-tfng",
  section: "reading",
  type: "true-false-not-given",
  itemFormat: "tfng",
  questionTypeLabel: "True/False/Not Given",
  questionNumber: 1,
  prompt: "Timber buildings are lighter than concrete towers.",
  options: [
    { id: "TRUE", text: "TRUE" },
    { id: "FALSE", text: "FALSE" },
    { id: "NOT GIVEN", text: "NOT GIVEN" },
  ],
  correctAnswer: "TRUE",
  explanation: "Stated in Paragraph A.",
  skillTested: "Factual Verification",
};

const SAMPLE_MULTI: ExamQuestion = {
  id: "q-multi",
  section: "reading",
  type: "multiple-choice",
  itemFormat: "mcq-multi",
  questionTypeLabel: "Multiple Choice (Choose TWO)",
  questionNumber: 2,
  prompt: "Choose TWO benefits of prefabrication.",
  options: [
    { id: "a", text: "A. Zero permits" },
    { id: "b", text: "B. Shorter schedule" },
    { id: "c", text: "C. No membranes" },
    { id: "d", text: "D. Lower urban noise" },
  ],
  correctAnswer: ["b", "d"],
  multiCorrectIndices: [1, 3],
  explanation: "B and D are directly listed.",
  skillTested: "Multi-Detail Selection",
};

const SAMPLE_GAP: ExamQuestion = {
  id: "q-gap",
  section: "reading",
  type: "sentence-completion",
  itemFormat: "gap-fill",
  questionTypeLabel: "Gap-Fill",
  questionNumber: 3,
  prompt: "Complete using NO MORE THAN TWO WORDS: protected by ________.",
  correctAnswer: "vapor-permeable membranes",
  acceptedAnswers: ["vapor-permeable membranes", "vapour-permeable membranes"],
  maxWords: 2,
  explanation: "Paragraph C specifies vapor-permeable membranes.",
  skillTested: "Sentence Completion",
};

const SAMPLE_CTEST: ExamQuestion = {
  id: "q-ctest",
  section: "reading",
  type: "complete-words",
  itemFormat: "complete-words",
  questionTypeLabel: "Complete the Words",
  questionNumber: 4,
  prompt: "Complete the missing letters.",
  cTestParagraph: "Polishing curved {{b1}} magnified distant celestial {{b2}}.",
  cTestBlanks: [
    { id: "b1", prefix: "surf", answers: ["aces"] },
    { id: "b2", prefix: "bod", answers: ["ies"] },
  ],
  correctAnswer: ["aces", "ies"],
  explanation: "surfaces and bodies.",
  skillTested: "C-Test",
};

const SAMPLE_BUILD: ExamQuestion = {
  id: "q-build",
  section: "writing",
  type: "build-sentence",
  itemFormat: "build-sentence",
  questionTypeLabel: "Build a Sentence",
  questionNumber: 5,
  prompt: "Build the polite embedded question:",
  wordTiles: ["room", "when", "Could", "closes?", "you", "tell", "me", "the", "reading"],
  acceptedSentence: "Could you tell me when the reading room closes?",
  correctAnswer: "Could you tell me when the reading room closes?",
  explanation: "Statement order after 'when'.",
  skillTested: "Embedded Question Word Order",
};

describe("InteractiveExamItem grading & parsing helpers", () => {
  it("resolves all item formats cleanly including legacy fallbacks", () => {
    expect(resolveItemFormat(SAMPLE_TFNG)).toBe("tfng");
    expect(resolveItemFormat(SAMPLE_MULTI)).toBe("mcq-multi");
    expect(resolveItemFormat(SAMPLE_GAP)).toBe("gap-fill");
    expect(resolveItemFormat(SAMPLE_CTEST)).toBe("complete-words");
    expect(resolveItemFormat(SAMPLE_BUILD)).toBe("build-sentence");
    expect(
      resolveItemFormat({ ...SAMPLE_TFNG, itemFormat: undefined, type: "yes-no-not-given" }),
    ).toBe("ynng");
    expect(
      resolveItemFormat({ ...SAMPLE_TFNG, itemFormat: undefined, type: "matching-headings" }),
    ).toBe("matching");
  });

  it("grades mcq-multi with exact order-independent set match", () => {
    expect(gradeMockQuestion(SAMPLE_MULTI, serializeMultiSelection(["d", "b"])).isCorrect).toBe(true);
    expect(gradeMockQuestion(SAMPLE_MULTI, serializeMultiSelection(["b"])).isCorrect).toBe(false);
    expect(gradeMockQuestion(SAMPLE_MULTI, serializeMultiSelection(["a", "b"])).isCorrect).toBe(false);
    expect(isQuestionAnswered(SAMPLE_MULTI, serializeMultiSelection(["b"]))).toBe(true);
    expect(isQuestionAnswered(SAMPLE_MULTI, "")).toBe(false);
  });

  it("grades gap-fill via gradeIeltsGapFill with UK/US tolerance, hyphenated word count, and maxWords enforcement", () => {
    const exact = gradeMockQuestion(SAMPLE_GAP, "vapour-permeable membranes");
    expect(exact.isCorrect).toBe(true);
    expect(exact.wordCount).toBe(2);
    expect(exact.wordCountExceeded).toBe(false);

    const tooLong = gradeMockQuestion(SAMPLE_GAP, "special vapor-permeable protective membranes");
    expect(tooLong.isCorrect).toBe(false);
    expect(tooLong.wordCount).toBe(4);
    expect(tooLong.wordCountExceeded).toBe(true);
  });

  it("parses and grades TOEFL 2026 complete-words C-Test per blank case-insensitively", () => {
    const parts = parseCTestParagraphParts(
      SAMPLE_CTEST.cTestParagraph || "",
      SAMPLE_CTEST.cTestBlanks || [],
    );
    expect(parts.filter((p) => p.kind === "blank")).toHaveLength(2);

    const perfect = gradeMockQuestion(
      SAMPLE_CTEST,
      serializeCTestAnswers({ b1: "ACES", b2: "ies" }),
    );
    expect(perfect.isCorrect).toBe(true);
    expect(perfect.correctBlanks).toBe(2);
    expect(perfect.totalBlanks).toBe(2);

    const partial = gradeMockQuestion(
      SAMPLE_CTEST,
      serializeCTestAnswers({ b1: "aces", b2: "y" }),
    );
    expect(partial.isCorrect).toBe(false);
    expect(partial.blankResults).toEqual({ b1: true, b2: false });
    expect(partial.correctBlanks).toBe(1);
  });

  it("grades TOEFL 2026 build-sentence with binary exact-match scoring", () => {
    expect(
      gradeMockQuestion(SAMPLE_BUILD, "Could you tell me when the reading room closes?").isCorrect,
    ).toBe(true);
    expect(
      gradeMockQuestion(SAMPLE_BUILD, "Could you tell me when closes? the reading room").isCorrect,
    ).toBe(false);
  });
});

describe("InteractiveExamItem UI rendering & interaction", () => {
  it("renders TFNG pills and dispatches selected value", () => {
    const onChange = vi.fn();
    const host = mountElement(
      <InteractiveExamItem
        question={SAMPLE_TFNG}
        value=""
        showResult={false}
        onChange={onChange}
      />,
    );
    const buttons = Array.from(host.querySelectorAll("button"));
    expect(buttons.map((b) => b.textContent?.trim())).toEqual(["TRUE", "FALSE", "NOT GIVEN"]);
    act(() => {
      buttons[0].click();
    });
    expect(onChange).toHaveBeenCalledWith("TRUE");
  });

  it("enforces exact Choose TWO count on mcq-multi", () => {
    const onChange = vi.fn();
    const host = mountElement(
      <InteractiveExamItem
        question={SAMPLE_MULTI}
        value={serializeMultiSelection(["b", "d"])}
        showResult={false}
        onChange={onChange}
      />,
    );
    const checkboxes = Array.from(
      host.querySelectorAll<HTMLButtonElement>("button[role='checkbox']"),
    );
    expect(checkboxes).toHaveLength(4);
    act(() => {
      checkboxes[0].click();
    });
    expect(onChange).not.toHaveBeenCalled();
    act(() => {
      checkboxes[1].click();
    });
    expect(onChange).toHaveBeenCalledWith(serializeMultiSelection(["d"]));
  });

  it("shows live word counter and red warning badge when gap-fill exceeds maxWords", () => {
    const host = mountElement(
      <InteractiveExamItem
        question={SAMPLE_GAP}
        value="too many extra words"
        showResult={false}
        onChange={vi.fn()}
      />,
    );
    expect(host.textContent).toContain("4/2 kata");
    expect(host.textContent).toContain("Melebihi batas");
  });

  it("renders inline C-Test prefixes and inputs for complete-words", () => {
    const host = mountElement(
      <InteractiveExamItem
        question={SAMPLE_CTEST}
        value={serializeCTestAnswers({ b1: "aces", b2: "" })}
        showResult={false}
        onChange={vi.fn()}
      />,
    );
    expect(host.textContent).toContain("surf");
    expect(host.textContent).toContain("bod");
    const inputs = host.querySelectorAll("input[type='text']");
    expect(inputs).toHaveLength(2);
    expect((inputs[0] as HTMLInputElement).value).toBe("aces");
  });

  it("supports clicking word tiles into answer slot, tap-to-remove, and Clear on build-sentence", () => {
    const onChange = vi.fn();
    const host = mountElement(
      <InteractiveExamItem
        question={SAMPLE_BUILD}
        value="Could you"
        showResult={false}
        onChange={onChange}
      />,
    );
    const tellBtn = Array.from(host.querySelectorAll("button")).find(
      (b) => b.textContent?.trim() === "tell",
    );
    expect(tellBtn).toBeDefined();
    act(() => {
      tellBtn?.click();
    });
    expect(onChange).toHaveBeenCalledWith("Could you tell");

    const clearBtn = Array.from(host.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Bersihkan"),
    );
    expect(clearBtn).toBeDefined();
    act(() => {
      clearBtn?.click();
    });
    expect(onChange).toHaveBeenCalledWith("");
  });
});

describe("InteractivePassageReader iOS CBT locks, decimals & Locate-and-Explain", () => {
  it("preserves decimals like $0.50 and full sentences losslessly when splitting paragraphs", () => {
    const text =
      "Padded backpacks must remain in the free ground-floor lockers. Graduate students receive up to twenty complimentary pages per semester, while additional pages cost $0.50 each.";
    const sentences = splitParagraphIntoSentences(text);
    expect(sentences).toHaveLength(2);
    expect(sentences.join(" ")).toBe(text);
    expect(sentences[1]).toContain("cost $0.50 each.");
  });

  it("segments evidence quotes and custom phrase highlights cleanly without overlap", () => {
    const segs = segmentParagraphText(
      "Traditional concrete and steel manufacturing account for fifteen percent of emissions.",
      "fifteen percent of emissions",
      ["Traditional concrete", "fifteen percent"],
    );
    expect(
      segs.some((s) => s.kind === "evidence" && s.text === "fifteen percent of emissions"),
    ).toBe(true);
    expect(
      segs.some((s) => s.kind === "highlight" && s.text === "Traditional concrete"),
    ).toBe(true);
  });

  it("disables BOTH Kamus Klik and whole-passage Dengar TTS in examMode and scrolls focused evidence into view", () => {
    const scrollSpy = vi.fn();
    Element.prototype.scrollIntoView = scrollSpy;

    const host = mountElement(
      <InteractivePassageReader
        passageKey="test-p1"
        title="Timber Architecture"
        wordCount={0}
        text="Traditional concrete and steel manufacturing account for fifteen percent of global greenhouse gas emissions."
        examMode={true}
        focusedEvidenceQuote="fifteen percent of global greenhouse gas emissions"
      />,
    );

    const buttons = Array.from(host.querySelectorAll("button"));
    const kamusBtn = buttons.find((b) => b.textContent?.includes("Kamus Klik"));
    const ttsBtn = buttons.find((b) => b.textContent?.includes("Dengar"));
    expect(kamusBtn?.hasAttribute("disabled")).toBe(true);
    expect(ttsBtn?.hasAttribute("disabled")).toBe(true);

    const evidenceMark = host.querySelector("mark[data-evidence-focus='true']");
    expect(evidenceMark?.textContent).toBe("fifteen percent of global greenhouse gas emissions");
    expect(scrollSpy).toHaveBeenCalledWith({ behavior: "smooth", block: "center" });
    expect(host.textContent).toContain("14 Kata");
  });

  it("unlocks Kamus Klik and whole-passage Dengar TTS cleanly when examMode is false", () => {
    const host = mountElement(
      <InteractivePassageReader
        passageKey="test-p2"
        title="Review Mode Passage"
        wordCount={10}
        text="Urban forestry mitigates extreme summer temperatures across dense residential districts."
        examMode={false}
      />,
    );

    const buttons = Array.from(host.querySelectorAll("button"));
    const kamusBtn = buttons.find((b) => b.textContent?.includes("Kamus Klik"));
    const ttsBtn = buttons.find((b) => b.textContent?.includes("Dengar"));
    expect(kamusBtn?.hasAttribute("disabled")).toBe(false);
    expect(ttsBtn?.hasAttribute("disabled")).toBe(false);
  });
});

describe("ScoreReportCard Mini-TRF rendering", () => {
  it("renders TOEFL 2026 dual readout, adaptive badge, weakness radar CTA, and Syntheticae non-affiliation footer", () => {
    const onPracticeWeakest = vi.fn();
    const report: ScoreReportSummary = {
      examId: "toefl-ibt-pack-1",
      examTitle: "TOEFL iBT 2026 Paket 1",
      examType: "toefl",
      mode: "timed",
      correctCount: 15,
      totalCount: 19,
      bandOrScore: "Band 5.0 (95/120)",
      cefr: "C1",
      band1to6: 5.0,
      legacyScore120: 95,
      adaptivePath: "upper",
      sectionBreakdown: { "Module 1": { correct: 7, total: 8 } },
      questionTypeAccuracy: {
        "Read an Academic Passage": { correct: 8, total: 10 },
        "Build a Sentence": { correct: 2, total: 5 },
      },
      timeTakenSeconds: 950,
      avgSecPerQuestion: 50,
      targetSecPerQuestion: 65,
    };

    const host = mountElement(
      <ScoreReportCard
        report={report}
        onPracticeWeakestType={onPracticeWeakest}
        onRestart={vi.fn()}
      />,
    );

    expect(host.textContent).toContain("Band 5.0");
    expect(host.textContent).toContain("95 / 120");
    expect(host.textContent).toContain("Rute: Module 2 Upper");
    expect(host.textContent).toContain("Syntheticae Studio");
    expect(host.textContent).toContain("Cetak / Simpan PDF");

    const weakestBtn = Array.from(host.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Latih Tipe Terlemah"),
    );
    expect(weakestBtn?.textContent).toContain("Build a Sentence");
    act(() => {
      weakestBtn?.click();
    });
    expect(onPracticeWeakest).toHaveBeenCalledWith("Build a Sentence");
  });
});
