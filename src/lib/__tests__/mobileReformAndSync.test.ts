import fs from "node:fs";
import path from "node:path";
import { beforeEach, describe, expect, it } from "vitest";
import {
  clearMistakeVault,
  getDueMistakes,
  getMistakeItems,
  recordMistakes,
} from "../mistakeBankService";
import {
  ASSESSMENT_BATTERIES,
  EXERCISE_DOMAINS,
  EXERCISE_TOPICS,
} from "../../data/structured-exercises-meta";
import {
  buildAssessmentBatteryQuestionsAsync,
  getFullTopicQuestionPoolAsync,
} from "../../data/structured-exercises-bank";

const APP_ROOT = path.resolve(__dirname, "../../..");

describe("Mobile UI/UX reform, CSS cascade hygiene & unified mistake sync", () => {
  beforeEach(() => {
    localStorage.clear();
    clearMistakeVault();
  });

  it("wraps base element resets inside @layer base so Tailwind utilities win on buttons", () => {
    const css = fs.readFileSync(path.join(APP_ROOT, "src/index.css"), "utf8").replace(/\r\n/g, "\n");
    const layerBaseIdx = css.indexOf("@layer base {");
    const buttonColorIdx = css.indexOf("button,\n  input,\n  select,\n  textarea {");
    expect(layerBaseIdx).toBeGreaterThan(-1);
    expect(buttonColorIdx).toBeGreaterThan(layerBaseIdx);
  });

  it("prevents .apple-segmented-track from wrapping into a multi-line oval", () => {
    const css = fs.readFileSync(path.join(APP_ROOT, "src/index.css"), "utf8");
    const trackMatch = css.match(/\.apple-segmented-track\s*\{[^}]*\}/);
    expect(trackMatch).not.toBeNull();
    expect(trackMatch?.[0]).toContain("flex-wrap: nowrap");
  });

  it("allows Guest users to open the inline profile editor in ProfileScreen", () => {
    const profileSrc = fs.readFileSync(
      path.join(APP_ROOT, "src/screens/ProfileScreen.tsx"),
      "utf8",
    );
    expect(profileSrc).not.toContain("{editing && !isGuest && (");
    expect(profileSrc).toContain("{editing && (");
  });

  it("enforces 100% Urbanist typography and zero mobile passage clipping traps", () => {
    const indexHtml = fs.readFileSync(path.join(APP_ROOT, "index.html"), "utf8");
    const css = fs.readFileSync(path.join(APP_ROOT, "src/index.css"), "utf8");
    const mockExamSrc = fs.readFileSync(
      path.join(APP_ROOT, "src/components/studios/MockExamView.tsx"),
      "utf8",
    );
    const practiceSrc = fs.readFileSync(
      path.join(APP_ROOT, "src/components/studios/PracticeView.tsx"),
      "utf8",
    );

    expect(indexHtml).toContain("family=Urbanist");
    expect(indexHtml).not.toMatch(/Playfair|Instrument\+Serif|family=Inter/);
    expect(css).toContain('"Urbanist"');
    expect(css).not.toMatch(/Instrument Serif|Playfair Display/);

    expect(mockExamSrc).not.toContain("max-h-[72vh]");
    expect(practiceSrc).not.toContain("max-h-80 overflow-y-auto");
  });

  it("syncs module quiz & grammar doctor mistakes into Bank Khilaf due queue", () => {
    recordMistakes([
      {
        id: "mod-01-q1",
        sourceType: "module",
        question: "She ___ to school every day.",
        options: ["go", "goes", "going"],
        correctAnswer: "goes",
        userAnswer: "go",
        explanation: "Singular subject requires -es.",
        ruleCategory: "Present Simple",
      },
      {
        id: "doctor-01",
        sourceType: "doctor",
        question: "He don't like coffee.",
        correctAnswer: "He doesn't like coffee.",
        userAnswer: "like",
        explanation: "Use doesn't with third-person singular.",
        ruleCategory: "Grammar Doctor",
      },
    ]);

    const items = getMistakeItems();
    const due = getDueMistakes();
    expect(items.length).toBe(2);
    expect(due.length).toBe(2);
    expect(items.some((i) => i.sourceType === "module")).toBe(true);
    expect(items.some((i) => i.sourceType === "doctor")).toBe(true);
  });

  it("maintains 1:1 parity for all 24 structured exercise topics & 6 passing-grade assessments on iOS", async () => {
    expect(EXERCISE_DOMAINS).toHaveLength(6);
    expect(EXERCISE_TOPICS).toHaveLength(24);
    expect(ASSESSMENT_BATTERIES).toHaveLength(6);

    for (const topic of EXERCISE_TOPICS) {
      expect(topic.cheatSheet.coreFormula.length).toBeGreaterThanOrEqual(2);
      expect(topic.cheatSheet.forbiddenRules.length).toBeGreaterThanOrEqual(2);
      const pool = await getFullTopicQuestionPoolAsync(topic.id);
      expect(pool.length, `iOS topic ${topic.id}`).toBeGreaterThanOrEqual(8);
      for (const q of pool) {
        expect(q.options).toContain(q.correctAnswer);
        expect(q.fourLayer?.optionBreakdown.length).toBe(q.options.length);
      }
    }

    for (const battery of ASSESSMENT_BATTERIES) {
      expect(battery.passingScore).toBeGreaterThanOrEqual(75);
      const qs = await buildAssessmentBatteryQuestionsAsync(battery.id);
      expect(qs).toHaveLength(battery.questionCount);
    }
  });
});
