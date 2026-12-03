import fs from "node:fs";
import path from "node:path";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it } from "vitest";
import { FormulaDisplay, RichMarkdown } from "../../components/ui/RichMarkdown";
import {
  clearMistakeVault,
  getDueMistakes,
  getMistakeItems,
  recordMistakes,
} from "../mistakeBankService";
import {
  ASSESSMENT_BATTERIES,
  computeRemedialTopicRecommendations,
  EXERCISE_DOMAINS,
  EXERCISE_TOPICS,
} from "../../data/structured-exercises-meta";
import {
  buildAssessmentBatteryQuestionsAsync,
  getFullTopicQuestionPoolAsync,
} from "../../data/structured-exercises-bank";
import { calculateTOEFL2026Band, getMockExamsByType, SAMPLE_MOCK_EXAMS } from "../../data/mock-exams";
import { DAILY_VOCAB_CURATED, lookupWordDefinitionAsync } from "../../data/daily-vocab-curated";
import { estimateListeningBand, LISTENING_TRACKS } from "../../data/listening-studio-data";
import { SPEAKING_PROMPTS, TOEFL_2026_SPEAKING_DRILLS } from "../../data/speaking-studio-data";
import { evaluateSpeakingTranscript } from "../../services/speakingEvaluator";
import { evaluateEssayBand } from "../../services/linter";
import { CAMBRIDGE_CEFR_HOURS, generateRoadmap } from "../roadmapEngine";
import { checkProductionAnswer, shouldUseProductionSlot } from "../productionDrill";
import { MASTERY_STAGES, MASTERY_UNITS } from "../../data/mastery-units";
import {
  applyPlacementSkipToMasteryPath,
  isUnitUnlocked,
  recordMasteryUnitScore,
} from "../masteryPathService";
import { GRADED_INPUT_PASSAGES } from "../../data/graded-input-library";
import {
  CONNECTED_SPEECH_PATTERNS,
  FLUENCY_432_TOPICS,
  INDONESIAN_PRIORITY_SOUNDS,
  WORD_STRESS_RULES,
} from "../../data/prosody-indonesia-data";
import {
  SCAFFOLDED_WRITING_PROMPTS,
  scanIndonesianL1Warnings,
} from "../../data/scaffolded-writing-prompts";
import { evaluateVocabSizeTest, VOCAB_SIZE_ITEMS } from "../../data/vocab-size-test";
import {
  CURRICULUM_META,
  CURRICULUM_MODULE_COUNT,
  OPTIONAL_ENRICHMENT_COUNT,
  REQUIRED_CURRICULUM_META,
  ROADMAP_PHASES,
  resolveModuleId,
} from "../../data/curriculumMeta";
import { TRACKS } from "../../data/tracks";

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

  it("maintains 1:1 parity for all 28 structured exercise topics & 7 passing-grade assessments on iOS", async () => {
    expect(EXERCISE_DOMAINS).toHaveLength(6);
    expect(EXERCISE_TOPICS).toHaveLength(28);
    expect(ASSESSMENT_BATTERIES).toHaveLength(7);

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

  it("maintains 1:1 iOS parity for 8 mock exam packs (193 Qs), 6 listening tracks, 8 speaking prompts, essay band grader, daily vocab & remedial engine", async () => {
    expect(SAMPLE_MOCK_EXAMS).toHaveLength(8);
    expect(getMockExamsByType("ielts")).toHaveLength(3);
    expect(getMockExamsByType("toefl")).toHaveLength(3);
    expect(getMockExamsByType("toefl-itp")).toHaveLength(2);
    expect(
      SAMPLE_MOCK_EXAMS.reduce(
        (s, ex) => s + ex.sections.reduce((ss, sec) => ss + sec.questions.length, 0),
        0,
      ),
    ).toBe(193);

    expect(DAILY_VOCAB_CURATED.length).toBeGreaterThanOrEqual(30);
    const entry = await lookupWordDefinitionAsync("essential");
    expect(entry?.meaningId.length).toBeGreaterThan(2);

    expect(LISTENING_TRACKS).toHaveLength(6);
    expect(LISTENING_TRACKS.reduce((s, t) => s + t.questions.length, 0)).toBe(30);
    expect(estimateListeningBand(4, 5, "ielts")).toContain("Band");

    expect(SPEAKING_PROMPTS).toHaveLength(8);
    const spk = evaluateSpeakingTranscript(
      SPEAKING_PROMPTS[2].modelBand85Answer,
      55,
      SPEAKING_PROMPTS[2].c1Boosters.map((b) => b.phrase),
    );
    expect(spk.overallBand).toBeGreaterThanOrEqual(6.5);

    const essay = evaluateEssayBand(
      [
        "Although rapid urbanization accelerates economic growth, municipal planners must prioritize accessible green spaces across dense neighborhoods.",
        "On the one hand, urban parks improve air quality and foster mental well-being. For instance, dense tree canopies significantly mitigate summer heat while encouraging outdoor community exercise.",
        "On the other hand, housing demand is very important, so integrating rooftop gardens and vertical green corridors provides a viable compromise without stalling development.",
        "In conclusion, I believe balanced urban design that combines transit density with ecological infrastructure is essential for livable cities.",
      ].join("\n\n"),
      { minWordCount: 80, recommendedTerms: ["urban parks", "mitigate summer heat"] },
    );
    expect(essay.overallBand).toBeGreaterThanOrEqual(6.0);
    expect(essay.paragraphCount).toBe(4);
    expect(essay.upgradeSuggestions.length).toBeGreaterThanOrEqual(1);

    const recs = computeRemedialTopicRecommendations(
      [
        {
          id: "m1",
          attempt_type: "exercise",
          subject_category: "ex-adv-passive-causative | Passive & Causative",
          score: 60,
          total_questions: 10,
          correct_answers: 6,
          time_taken_seconds: 150,
          created_at: "2026-11-29T10:30:00.000Z",
        },
      ],
      ["Preposition vs Conjunction"],
      3,
    );
    expect(recs.some((r) => r.topic.id === "ex-adv-passive-causative")).toBe(true);
    expect(recs.some((r) => r.topic.id === "ex-pos-preposition-conjunction")).toBe(true);
  });

  it("maintains 1:1 iOS parity for SLA Overhaul (Roadmap fixes, TOEFL 2026, Active Production, 46-Unit Mastery Path, Graded Input, Prosody, Scaffolded Writing & Vocab Test)", () => {
    expect(CAMBRIDGE_CEFR_HOURS.B2).toBe(550);
    const f30 = generateRoadmap("foundation-30", "A1");
    expect(f30.days).toHaveLength(30);
    const f30Topics = f30.days.map((d) => d.tasks[0]?.targetOptions?.topicId);
    expect(f30Topics).toContain("modul-26-present-dimensions");
    expect(f30Topics).toContain("modul-27-past-dimensions");
    expect(f30Topics).toContain("modul-28-future-dimensions");

    const toefl60 = generateRoadmap("toefl-60", "B2");
    expect(toefl60.days).toHaveLength(60);
    expect(toefl60.days[0].tasks[0]?.targetOptions?.topicId).not.toBe("modul-00a-alphabet-phonetics");

    const t26 = calculateTOEFL2026Band(18, 20);
    expect(t26.band1to6).toBeGreaterThanOrEqual(5.0);
    expect(t26.band1to6).toBeLessThanOrEqual(6.0);

    expect(checkProductionAnswer("won't", "will not")).toBe(true);
    expect(checkProductionAnswer("cancelling", "canceling", ["cancelling"])).toBe(true);
    expect(
      shouldUseProductionSlot(
        { question: "They ___ finished already.", correctAnswer: "have", options: ["have", "has", "had"] },
        0,
        true,
      ),
    ).toBe(false);
    expect(
      shouldUseProductionSlot(
        { question: "They ___ finished already.", correctAnswer: "have", options: ["have", "has", "had"] },
        0,
        false,
      ),
    ).toBe(true);
    expect(
      shouldUseProductionSlot(
        { question: "The consultant provided ___ valuable advice.", correctAnswer: "a great deal of" },
        0,
        false,
      ),
    ).toBe(false);

    expect(MASTERY_STAGES).toHaveLength(6);
    expect(MASTERY_UNITS).toHaveLength(46);
    const passedU1 = recordMasteryUnitScore("u01", 80);
    expect(isUnitUnlocked(2, passedU1)).toBe(true);
    const skippedB2 = applyPlacementSkipToMasteryPath("B2");
    expect(isUnitUnlocked(31, skippedB2)).toBe(true);

    expect(GRADED_INPUT_PASSAGES).toHaveLength(15);
    expect(INDONESIAN_PRIORITY_SOUNDS.length).toBeGreaterThanOrEqual(7);
    expect(WORD_STRESS_RULES.length).toBeGreaterThanOrEqual(6);
    expect(CONNECTED_SPEECH_PATTERNS.length).toBeGreaterThanOrEqual(6);
    expect(FLUENCY_432_TOPICS.length).toBeGreaterThanOrEqual(6);
    expect(TOEFL_2026_SPEAKING_DRILLS).toHaveLength(8);
    expect(SCAFFOLDED_WRITING_PROMPTS).toHaveLength(6);
    expect(scanIndonesianL1Warnings("Despite of rain, i am go.").length).toBeGreaterThanOrEqual(2);

    expect(VOCAB_SIZE_ITEMS).toHaveLength(25);
    const vRes = evaluateVocabSizeTest(
      Object.fromEntries(VOCAB_SIZE_ITEMS.map((item) => [item.id, item.correctMeaningId])),
    );
    expect(vRes.estimatedWordFamilies).toBe(7000);
    expect(vRes.estimatedCefrLexis).toBe("C1");
  });

  it("enforces Stage 1 UI reform: icon-only navbar, flat dark stage without top glare, contrast-safe chips, and lean audio-free HomeScreen", () => {
    const appSrc = fs.readFileSync(path.join(APP_ROOT, "src/App.tsx"), "utf8");
    const homeSrc = fs.readFileSync(path.join(APP_ROOT, "src/screens/HomeScreen.tsx"), "utf8");
    const css = fs.readFileSync(path.join(APP_ROOT, "src/index.css"), "utf8").replace(/\r\n/g, "\n");

    // Icon-only bottom tabbar + no top status-bar-scrim overlay
    expect(appSrc).not.toContain("nav-lbl");
    expect(appSrc).toContain("aria-label={t.label}");
    expect(appSrc).not.toContain('className="status-bar-scrim"');

    // Lean HomeScreen without broken TTS audio buttons
    expect(homeSrc).not.toContain("playTextToSpeech");
    expect(homeSrc.split("\n").length).toBeLessThan(650);

    // Flat dark stage without milky top spotlight and disabled status-bar-scrim
    const darkBlockMatch = css.match(/:root\[data-theme="dark"\]\s*\{[\s\S]*?\n\}/);
    expect(darkBlockMatch).not.toBeNull();
    expect(darkBlockMatch?.[0]).toContain("--spot: transparent;");
    expect(css).toMatch(/\.status-bar-scrim\s*\{\s*display:\s*none;\s*\}/);
    expect(css).toMatch(/\.chip\s*\{[\s\S]*?color:\s*var\(--ink\);/);
  });

  it("enforces Stage 2 Jalur reform: full-screen Mastery Unit, real Markdown tables & bold rendering, and zero broken TTS buttons", () => {
    const masterySrc = fs.readFileSync(
      path.join(APP_ROOT, "src/components/studios/MasteryPathView.tsx"),
      "utf8",
    );
    const learnSrc = fs.readFileSync(path.join(APP_ROOT, "src/screens/LearnScreen.tsx"), "utf8");
    const modulesSrc = fs.readFileSync(
      path.join(APP_ROOT, "src/components/studios/ModulesView.tsx"),
      "utf8",
    );
    const lessonSrc = fs.readFileSync(
      path.join(APP_ROOT, "src/components/studios/LessonView.tsx"),
      "utf8",
    );
    const shadowSrc = fs.readFileSync(
      path.join(APP_ROOT, "src/components/exercises/ShadowingPlayer.tsx"),
      "utf8",
    );
    const mcSrc = fs.readFileSync(
      path.join(APP_ROOT, "src/components/exercises/MultipleChoice.tsx"),
      "utf8",
    );
    const fibSrc = fs.readFileSync(
      path.join(APP_ROOT, "src/components/exercises/FillInBlank.tsx"),
      "utf8",
    );

    // Full-screen Mastery Unit (no SheetPortal bottom sheet) + Unified 5-Phase Roadmap in LearnScreen
    expect(masterySrc).not.toContain("SheetPortal");
    expect(masterySrc).not.toContain("var(--bg)");
    expect(masterySrc).toContain("MasteryUnitDetailView");
    expect(learnSrc).toContain("ROADMAP_PHASES");
    expect(learnSrc).not.toContain("MasteryPathView");

    // Zero broken TTS calls across entire Stage 2 Jalur flow
    for (const src of [masterySrc, modulesSrc, lessonSrc, shadowSrc, mcSrc, fibSrc]) {
      expect(src).not.toMatch(/playTextToSpeech|playNativeAudio/);
    }

    // LessonView & ModulesView use RichMarkdown + FormulaDisplay instead of raw strings
    expect(lessonSrc).toContain("<RichMarkdown");
    expect(modulesSrc).toContain("<RichMarkdown");
    expect(modulesSrc).toContain("<FormulaDisplay");

    // Verify RichMarkdown renders real HTML tables and bold/italic with zero raw markdown markers
    const tableMd = [
      "### Ringkasan",
      "**Noun** adalah *kata benda* dan *She feels **bad**.*",
      "",
      "| Jenis | Contoh | Fungsi |",
      "|------|--------|--------|",
      "| **F**or | sebab | She rested, *for* she was tired. |",
    ].join("\n");
    const renderedMd = renderToStaticMarkup(React.createElement(RichMarkdown, { text: tableMd }));
    expect(renderedMd).toContain("<table");
    expect(renderedMd).toContain("<thead");
    expect(renderedMd).toContain("<strong");
    expect(renderedMd).toContain("<em");
    expect(renderedMd).not.toContain("**");
    expect(renderedMd).not.toContain("|------|");

    // Verify FormulaDisplay converts pipe-delimited rules into structured rows
    const renderedFormula = renderToStaticMarkup(
      React.createElement(FormulaDisplay, {
        text: "Pasangan Mutlak: I -> am/was | He/She/It -> is/was | You/We/They -> are/were",
      }),
    );
    expect(renderedFormula).toContain("Pasangan Mutlak");
    expect(renderedFormula).toContain("md-kv-row");
    expect(renderedFormula).not.toContain(" | ");
    expect(renderedFormula).not.toContain("->");
  });

  it("enforces Stage 3 Praktik reform: full-screen TopicCheatSheet with structured formulas, contrast-safe step badges, and zero broken TTS across Praktik studios", () => {
    const cheatSrc = fs.readFileSync(
      path.join(APP_ROOT, "src/components/exercises/TopicCheatSheetSheet.tsx"),
      "utf8",
    );
    const catalogSrc = fs.readFileSync(
      path.join(APP_ROOT, "src/components/studios/ExercisesCatalogView.tsx"),
      "utf8",
    );

    // TopicCheatSheetSheet renders full-screen overlay (not bottom sheet) with FormulaDisplay & fixed var(--ctat)
    expect(cheatSrc).not.toContain("sheet-handle");
    expect(cheatSrc).not.toContain("var(--bg)");
    expect(cheatSrc).toContain("FormulaDisplay");
    expect(cheatSrc).toContain('position: "fixed"');

    // ExercisesCatalogView uses monochrome contrast-safe buttons (no dark-on-dark isDarkCard bug)
    expect(catalogSrc).not.toContain('topic.tone === "c-crimson"');

    const nativeAudioStudios = new Set([
      "src/components/studios/InteractivePassageReader.tsx",
      "src/components/studios/FlashcardsView.tsx",
      "src/components/studios/PhoneticsView.tsx",
      "src/components/studios/SpeakingSimulatorView.tsx",
      "src/components/studios/Toefl2026SpeakingPanel.tsx",
    ]);
    const speechSrc = fs.readFileSync(path.join(APP_ROOT, "src/services/speech.ts"), "utf8");
    expect(speechSrc).toContain('registerPlugin<UpwordSpeechPlugin>("UpwordSpeech")');
    expect(speechSrc).toContain("Capacitor.isNativePlatform()");

    const praktikFiles = [
      "src/screens/LanguageLabScreen.tsx",
      "src/components/studios/GradedInputView.tsx",
      "src/components/studios/InteractivePassageReader.tsx",
      "src/components/studios/ListeningStudioView.tsx",
      "src/components/studios/FlashcardsView.tsx",
      "src/components/studios/PracticeView.tsx",
      "src/components/studios/MatricesView.tsx",
      "src/components/studios/SyntaxView.tsx",
      "src/components/studios/VocabularyView.tsx",
      "src/components/studios/CollocationsView.tsx",
      "src/components/studios/SpeakingSimulatorView.tsx",
      "src/components/studios/Toefl2026SpeakingPanel.tsx",
      "src/components/studios/PhoneticsView.tsx",
      "src/components/studios/ProsodyAndFluencyTabs.tsx",
    ];
    for (const rel of praktikFiles) {
      const src = fs.readFileSync(path.join(APP_ROOT, rel), "utf8");
      expect(src, `${rel} must not use legacy playDialogueSequence`).not.toMatch(/playDialogueSequence/);
      if (!nativeAudioStudios.has(rel)) {
        expect(src, rel).not.toMatch(/playTextToSpeech|playNativeAudio/);
      }
    }
  });

  it("enforces Stage 4 Ujian reform: zero overlapping .stk cards, monochrome quota CTA, and audio-free DiagnosticView", () => {
    const examHubSrc = fs.readFileSync(
      path.join(APP_ROOT, "src/screens/ExamHubScreen.tsx"),
      "utf8",
    );
    const diagSrc = fs.readFileSync(
      path.join(APP_ROOT, "src/components/studios/DiagnosticView.tsx"),
      "utf8",
    );
    const css = fs.readFileSync(path.join(APP_ROOT, "src/index.css"), "utf8");

    expect(examHubSrc).not.toContain("sol stk");
    expect(examHubSrc).not.toContain("quota-strip__btn");
    expect(diagSrc).not.toMatch(/playTextToSpeech|playNativeAudio/);
    expect(css).toMatch(/\.quota-strip__btn\s*\{[\s\S]*?background:\s*var\(--cta\);/);
  });

  it("enforces Stage 5 & full-app hygiene: zero dead TTS/Volume2, zero var(--bg), zero sol stk across all TSX files, structured 4-layer formulas, and monochrome Progres/Profile", () => {
    const collectTsxFiles = (dir: string): string[] => {
      const out: string[] = [];
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          if (entry.name === "__tests__") continue;
          out.push(...collectTsxFiles(full));
        } else if (entry.isFile() && entry.name.endsWith(".tsx")) {
          out.push(full);
        }
      }
      return out;
    };

    const tsxFiles = collectTsxFiles(path.join(APP_ROOT, "src"));
    expect(tsxFiles.length).toBeGreaterThan(25);

    const allowedNativeSpeechFiles = new Set([
      "src/components/studios/InteractivePassageReader.tsx",
      "src/components/studios/FlashcardsView.tsx",
      "src/components/studios/PhoneticsView.tsx",
      "src/components/studios/SpeakingSimulatorView.tsx",
      "src/components/studios/Toefl2026SpeakingPanel.tsx",
      "src/components/studios/VocabLevelTestPanel.tsx",
      "src/components/studios/QuickUsageDrillView.tsx",
    ]);

    for (const filePath of tsxFiles) {
      const rel = path.relative(APP_ROOT, filePath).replace(/\\/g, "/");
      const src = fs.readFileSync(filePath, "utf8");
      expect(src, `${rel} must not invoke legacy playDialogueSequence`).not.toMatch(
        /playNativeAudio|playDialogueSequence/,
      );
      if (!allowedNativeSpeechFiles.has(rel)) {
        expect(src, `${rel} must not invoke unbridged TTS`).not.toMatch(
          /playTextToSpeech|<Volume2\b/,
        );
      }
      expect(src, `${rel} must not use undefined var(--bg)`).not.toContain("var(--bg)");
      if (!rel.endsWith("ExercisesCatalogView.tsx")) {
        expect(src, `${rel} must not use overlapping sol stk`).not.toContain("sol stk");
      }
    }

    const fourLayerSrc = fs.readFileSync(
      path.join(APP_ROOT, "src/components/exercises/FourLayerExplanationCard.tsx"),
      "utf8",
    );
    const progresSrc = fs.readFileSync(path.join(APP_ROOT, "src/screens/ProgresScreen.tsx"), "utf8");
    const profileSrc = fs.readFileSync(path.join(APP_ROOT, "src/screens/ProfileScreen.tsx"), "utf8");

    expect(fourLayerSrc).toContain("FormulaDisplay");
    expect(fourLayerSrc).toContain("renderInlineMarkdown");

    expect(progresSrc).not.toContain("#e05252");
    expect(progresSrc).not.toContain("glass home-shortcut");

    expect(profileSrc).not.toContain("Aksen Pengucapan Audio");
    expect(profileSrc).toContain('requireKeyword="hapus"');
  });

  it("enforces Upword-web Wave 0-3 & 2026+ UI/UX parity: 48-module (45 required + 3 optional C1) 5-phase spiral CEFR Roadmap, 6 Specializations, 4 Studio tabs, 5 Assessment categories, inline VocabLevelTestPanel, frosted dark input & humanized labels", () => {
    // 1. Unified 5-Phase Spiral CEFR Roadmap Data (45 required + 3 optional C1 enrichment = 48)
    expect(ROADMAP_PHASES).toHaveLength(5);
    expect(CURRICULUM_META).toHaveLength(48);
    expect(REQUIRED_CURRICULUM_META).toHaveLength(45);
    expect(CURRICULUM_MODULE_COUNT).toBe(45);
    expect(OPTIONAL_ENRICHMENT_COUNT).toBe(3);
    expect(CURRICULUM_META[0].id).toBe("modul-a1-prolog-grammar-map");
    expect(CURRICULUM_META[1].id).toBe("modul-a1-prolog-tenses-map");
    expect(CURRICULUM_META[2].id).toBe("modul-01-subject-pronouns");
    expect(CURRICULUM_META[3].id).toBe("modul-01b-object-pronouns");
    expect(CURRICULUM_META[4].id).toBe("modul-01c-dummy-it-there");
    expect(CURRICULUM_META[5].id).toBe("modul-02-to-be-foundations");
    expect(resolveModuleId("modul-00e-to-be-present-foundations")).toBe(
      "modul-02-to-be-foundations",
    );
    expect(CURRICULUM_META.some((m) => m.id === "modul-00a-alphabet-phonetics")).toBe(false);
    expect(CURRICULUM_META.some((m) => m.id === "modul-00b-numbers-colors-time")).toBe(false);
    expect(CURRICULUM_META.some((m) => m.id === "modul-00c-greetings-social-expressions")).toBe(false);
    expect(CURRICULUM_META.some((m) => m.id === "modul-01b-core-pronunciation-id")).toBe(false);
    expect(TRACKS).toHaveLength(6);

    // Wave 2/3 & 2026+ Roadmap UX Parity in LearnScreen & HomeScreen
    const learnWaveSrc = fs.readFileSync(path.join(APP_ROOT, "src/screens/LearnScreen.tsx"), "utf8");
    expect(learnWaveSrc).toContain("phaseDurationLabel");
    expect(learnWaveSrc).toContain("Latihan Skill Paralel");
    expect(learnWaveSrc).toContain("Lewati Fase (Pre-Test)");
    expect(learnWaveSrc).toContain("Pengayaan Opsional");
    expect(learnWaveSrc).toContain("Pengayaan C1 (Target Band 8.0+ / TOEFL 5.5-6.0)");
    expect(learnWaveSrc).toContain("Dipakai di:");
    expect(learnWaveSrc).toContain("Materi Diperbarui");
    expect(learnWaveSrc).toContain("upword_curriculum_rev_ack_v1");
    expect(learnWaveSrc).not.toContain("tanpa pengulangan");

    // 2. 4-Studio Practice Split
    const labSrc = fs.readFileSync(
      path.join(APP_ROOT, "src/screens/LanguageLabScreen.tsx"),
      "utf8",
    );
    for (const label of [
      "Listening & Speaking",
      "Reading & Writing",
      "Grammar & Syntax",
      "Lexicon & Style",
    ]) {
      expect(labSrc).toContain(label);
    }

    // 3. 5-Category Assessment Hub aligned with Roadmap
    const examSrc = fs.readFileSync(path.join(APP_ROOT, "src/screens/ExamHubScreen.tsx"), "utf8");
    for (const label of ["Semua", "Kurikulum", "TOEFL", "IELTS", "Lainnya"]) {
      expect(examSrc).toContain(label);
    }
    expect(examSrc).toContain("Selaras Roadmap");

    // 4. Inline Tes Level Kosakata & Dark Translucent Typing Input
    const flashSrc = fs.readFileSync(
      path.join(APP_ROOT, "src/components/studios/FlashcardsView.tsx"),
      "utf8",
    );
    const vocabPanelSrc = fs.readFileSync(
      path.join(APP_ROOT, "src/components/studios/VocabLevelTestPanel.tsx"),
      "utf8",
    );
    expect(flashSrc).toContain("VocabLevelTestPanel");
    expect(flashSrc).not.toContain("VocabSizeTestModal");
    expect(flashSrc).toContain("dark:bg-white/[0.08]");
    expect(flashSrc).not.toContain("Estimasi Ukuran Kosakata");
    expect(vocabPanelSrc).not.toContain("Estimasi Ukuran Kosakata");
    expect(vocabPanelSrc).not.toContain("keluarga kata");

    // 5. Humanized Labels across App, Home, Progress & Vault
    const appSrc = fs.readFileSync(path.join(APP_ROOT, "src/App.tsx"), "utf8");
    const homeSrc = fs.readFileSync(path.join(APP_ROOT, "src/screens/HomeScreen.tsx"), "utf8");
    const progSrc = fs.readFileSync(path.join(APP_ROOT, "src/screens/ProgresScreen.tsx"), "utf8");
    const vaultSrc = fs.readFileSync(
      path.join(APP_ROOT, "src/components/studios/VaultView.tsx"),
      "utf8",
    );

    for (const tabLabel of ["Dashboard", "Roadmap", "Practice", "Assessment", "Progress"]) {
      expect(appSrc).toContain(`label: "${tabLabel}"`);
    }
    expect(homeSrc).toContain("Mistake Review");
    expect(homeSrc).toContain("Vocabulary");
    expect(homeSrc).toContain("3 Pola Error Teratas");
    expect(homeSrc).toContain("REQUIRED_CURRICULUM_ID_SET");
    expect(progSrc).toContain("Tes Level Kosakata");
    expect(progSrc).not.toContain("Bank Khilaf");
    expect(progSrc).not.toContain("VocabSizeTestModal");
    expect(vaultSrc).not.toContain("Bank Khilaf");

    // 6. Opsi 1 Interactive Gradient Matrix, IPA Phonetic Chips & Restrained Phase Accent
    const renderedIpa = renderToStaticMarkup(
      React.createElement(RichMarkdown, {
        text: "Hafalkan bunyi A (/eɪ/), E (/iː/), I (/aɪ/), G (/dʒiː/), dan J (/dʒeɪ/).",
      }),
    );
    expect(renderedIpa).toContain("ipa-pair");
    expect(renderedIpa).toContain("ipa-pill");
    expect(renderedIpa).not.toContain("(/eɪ/)");

    const renderedMatrix = renderToStaticMarkup(
      React.createElement(FormulaDisplay, {
        text: "/eɪ/: A H J K | /iː/: B C D E G P T V (Z-US) | /ɛ/: F L M N S X (Z-UK)",
        interactiveMatrix: true,
      }),
    );
    expect(renderedMatrix).toContain("gm-matrix");
    expect(renderedMatrix).toContain("gm-tile--active");
    expect(renderedMatrix).toContain("gm-chip");
    expect(renderedMatrix).toContain("gm-focus");

    const modSrc = fs.readFileSync(
      path.join(APP_ROOT, "src/components/studios/ModulesView.tsx"),
      "utf8",
    );
    expect(modSrc).toContain("interactiveMatrix");
    expect(modSrc).toContain("data-phase-tone");
    expect(modSrc).not.toContain("bg-emerald-500");
    expect(modSrc).not.toContain("bg-rose-500");
    expect(modSrc).toContain("Prolog Modul");
    expect(modSrc).toContain("Dipakai di:");
    expect(modSrc).toContain("Materi Diperbarui");
    expect(modSrc).toContain("Tandai Sudah Ditinjau");
    expect(modSrc).toContain("upword_curriculum_rev_ack_v1");
    expect(modSrc).toContain("normalizeActiveCompletedTopics");
    expect(modSrc).not.toContain("showModuleOverview");
  });

  it("enforces iOS native polish, anti-zoom, non-selectable UI, zero top shadow, stacked Exercises cards, real MP3 Listening audio, and clean copy", () => {
    const html = fs.readFileSync(path.join(APP_ROOT, "index.html"), "utf8");
    const css = fs.readFileSync(path.join(APP_ROOT, "src/index.css"), "utf8");
    const swift = fs.readFileSync(
      path.join(APP_ROOT, "ios/App/App/SceneDelegate.swift"),
      "utf8",
    );
    const exercisesSrc = fs.readFileSync(
      path.join(APP_ROOT, "src/components/studios/ExercisesCatalogView.tsx"),
      "utf8",
    );
    const learnSrc = fs.readFileSync(path.join(APP_ROOT, "src/screens/LearnScreen.tsx"), "utf8");
    const listenSrc = fs.readFileSync(
      path.join(APP_ROOT, "src/components/studios/ListeningStudioView.tsx"),
      "utf8",
    );

    // 1. Anti-zoom viewport, WKWebView zoom lock & >=16px inputs
    expect(html).toContain("maximum-scale=1.0, user-scalable=no");
    expect(css).toContain("font-size: max(16px, 1rem) !important;");
    expect(swift).toContain("scrollView.maximumZoomScale = 1.0");
    expect(swift).toContain("AVAudioSession");

    // 2. Native non-selectable UI with opt-in text selection for inputs
    expect(css).toContain("-webkit-user-select: none;");
    expect(css).toContain("-webkit-touch-callout: none;");
    expect(css).toContain("-webkit-user-select: text;");

    // 3. Stacked liquid-glass Exercises deck (Karirfy style)
    expect(exercisesSrc).toContain("sol stk ");
    expect(exercisesSrc).toContain("stk-rumus-btn");
    expect(exercisesSrc).toContain('className="go"');

    // 4. Flat zero-shadow top safe-area & inline-flex chip-pill
    expect(css).toMatch(/\.chip-pill\s*\{[\s\S]*?display:\s*inline-flex;/);
    expect(css).toMatch(/\.studio-topbar-wrap\s*\{[\s\S]*?border-bottom:\s*none;/);
    expect(css).not.toMatch(/\.phone::before\s*\{[^}]*backdrop-filter/);

    // 5. Roadmap horizontal padding & aligned completed badge
    expect(learnSrc).toContain('padding: "4px 16px"');
    expect(learnSrc).not.toContain('padding: "4px 0"');

    // 6. Real offline Neural MP3 Listening audio files & manifest
    expect(listenSrc).toContain("<audio");
    expect(listenSrc).toContain("LISTENING_AUDIO_MANIFEST");
    for (const track of LISTENING_TRACKS) {
      const mp3Path = path.join(APP_ROOT, "public/audio/listening", `${track.id}.mp3`);
      expect(fs.existsSync(mp3Path), `Missing MP3 ${track.id}`).toBe(true);
      expect(fs.statSync(mp3Path).size, `MP3 too small ${track.id}`).toBeGreaterThan(100_000);
    }

    // 7. Zero stale legacy copy across TSX files
    const authSrc = fs.readFileSync(path.join(APP_ROOT, "src/components/AuthSheetModal.tsx"), "utf8");
    const paywallSrc = fs.readFileSync(
      path.join(APP_ROOT, "src/components/PaywallSheetModal.tsx"),
      "utf8",
    );
    const onboardSrc = fs.readFileSync(
      path.join(APP_ROOT, "src/screens/OnboardingScreen.tsx"),
      "utf8",
    );
    const diagSrc = fs.readFileSync(
      path.join(APP_ROOT, "src/components/studios/DiagnosticView.tsx"),
      "utf8",
    );
    const mockSrc = fs.readFileSync(
      path.join(APP_ROOT, "src/components/studios/MockExamView.tsx"),
      "utf8",
    );
    const pracSrc = fs.readFileSync(
      path.join(APP_ROOT, "src/components/studios/PracticeView.tsx"),
      "utf8",
    );
    for (const src of [authSrc, paywallSrc, onboardSrc, diagSrc, mockSrc, pracSrc]) {
      expect(src).not.toContain("Bank Khilaf");
      expect(src).not.toContain("40 Modul Inti");
      expect(src).not.toContain("41 Modul Inti");
      expect(src).not.toMatch(/44\s*modul/i);
    }
    expect(authSrc).toContain("45 Modul Wajib");
    expect(paywallSrc).toContain("45 Modul Wajib");
    expect(onboardSrc).toContain("45 Modul Wajib");
    expect(onboardSrc).toContain("44 Fonem IPA");
    expect(authSrc).toContain("44 IPA");
  });

  it("enforces v1.0.4 frameless floating studio controls and unified Liquid Glass accent palette (zero traffic-light green/red/yellow)", () => {
    const css = fs.readFileSync(path.join(APP_ROOT, "src/index.css"), "utf8");

    // 1. Frameless floating top & bottom studio controls
    expect(css).toMatch(/\.studio-topbar-wrap\s*\{[\s\S]*?background:\s*transparent;/);
    expect(css).toMatch(/\.studio-topbar-wrap\s*\{[\s\S]*?border-bottom:\s*none;/);
    expect(css).toMatch(/\.studio-topbar\s*\{[\s\S]*?background:\s*transparent;/);
    expect(css).toMatch(/\.studio-bottombar\s*\{[\s\S]*?background:\s*transparent;/);
    expect(css).toMatch(/\.studio-bottombar\s*\{[\s\S]*?border-top:\s*none;/);

    // 2. Unified Liquid Glass state utilities & zero legacy traffic-light hex tokens in index.css
    expect(css).toContain(".glass-state-ok");
    expect(css).toContain(".glass-state-wrong");
    expect(css).toContain(".glass-state-notice");
    for (const forbiddenHex of ["#1b8f5f", "#27a770", "#c93c3c", "#e05252", "#16a34a", "#dc2626"]) {
      expect(css.toLowerCase(), `index.css must not contain ${forbiddenHex}`).not.toContain(
        forbiddenHex,
      );
    }

    // 3. Zero Tailwind traffic-light utility classes across all src/components & src/screens TSX files
    const collectTsx = (dir: string): string[] => {
      const out: string[] = [];
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          if (entry.name === "__tests__") continue;
          out.push(...collectTsx(full));
        } else if (entry.isFile() && entry.name.endsWith(".tsx")) {
          out.push(full);
        }
      }
      return out;
    };

    const trafficLightRe =
      /\b(bg|text|border|ring|from|to|via)-(emerald|green|rose|red|amber|yellow|lime|teal)-/;
    const uiFiles = [
      ...collectTsx(path.join(APP_ROOT, "src/components")),
      ...collectTsx(path.join(APP_ROOT, "src/screens")),
    ];
    expect(uiFiles.length).toBeGreaterThan(25);
    const violations: string[] = [];
    for (const filePath of uiFiles) {
      const src = fs.readFileSync(filePath, "utf8");
      const m = src.match(trafficLightRe);
      if (m) {
        violations.push(`${path.relative(APP_ROOT, filePath).replace(/\\/g, "/")} -> ${m[0]}`);
      }
    }
    expect(violations).toEqual([]);

    // 4. v1.0.5 Liquid Glass Jewel Card stage in QuizScreen & CSS primitives (preserving frameless .qtop/.studio-bottombar)
    const quizSrc = fs.readFileSync(path.join(APP_ROOT, "src/screens/QuizScreen.tsx"), "utf8");
    expect(quizSrc).toContain("glass-stage-card");
    expect(quizSrc).toContain("glass-subpanel");
    expect(quizSrc).toContain("glass-opt-btn");
    expect(quizSrc).toContain("glass-pill-btn");
    expect(quizSrc).toContain("glass-input");
    expect(quizSrc).toContain("glass-cue-badge");
    expect(quizSrc).toContain("useState<boolean>(false)");
    expect(quizSrc).toContain("acceptedAnswers");
    expect(quizSrc).toContain('className="qtop"');
    expect(quizSrc).toContain('className="studio-bottombar"');
    expect(css).toContain(".glass-opt-btn.is-selected");
    expect(css).toContain(".glass-cue-badge");
    expect(css).toContain(":is(.sol, .glass-stage-card) .glass-input");
  });
});
