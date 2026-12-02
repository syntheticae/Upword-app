import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const APP_ROOT = path.resolve(__dirname, "../../..");

const FORBIDDEN_PATTERNS = [
  "karir" + "fy",
  "dewan" + "tara",
  "bgcwkt" + "mkrhvwygwmruce",
  "sb_sec" + "ret_",
  "sbp_" + "fc80",
  "AuthKey" + "_",
  "-----BEGIN " + "PRIVATE KEY-----",
  "CvStu" + "dio",
  "Krae" + "pelin",
  "mer" + "aki",
];

function walkFiles(dir: string, exts: Set<string>, out: string[] = []): string[] {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === "dist" || entry.name === "__tests__") {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, exts, out);
    } else if (exts.has(path.extname(entry.name).toLowerCase())) {
      out.push(full);
    }
  }
  return out;
}

describe("Upword-app repository hygiene & secret scan", () => {
  it("contains zero legacy cross-brand strings or embedded credentials", () => {
    const files = [
      ...walkFiles(path.join(APP_ROOT, "src"), new Set([".ts", ".tsx", ".css", ".json"])),
      ...walkFiles(path.join(APP_ROOT, "scripts"), new Set([".mjs", ".js", ".ts", ".py"])),
      ...walkFiles(path.join(APP_ROOT, ".github"), new Set([".yml", ".yaml", ".json"])),
      path.join(APP_ROOT, "index.html"),
      path.join(APP_ROOT, "capacitor.config.ts"),
    ];

    const ALLOWED_EMAIL = "dewan" + "taraproject.id@gmail.com";
    const ALLOWED_CI_KEY_TEMPLATE = ("authkey" + "_${appstore_api_key_id}.p8").toLowerCase();
    const violations: string[] = [];
    for (const file of files) {
      if (!fs.existsSync(file)) continue;
      const content = fs.readFileSync(file, "utf8");
      const lower = content
        .toLowerCase()
        .replaceAll(ALLOWED_EMAIL, "")
        .replaceAll(ALLOWED_CI_KEY_TEMPLATE, "");
      for (const token of FORBIDDEN_PATTERNS) {
        if (lower.includes(token.toLowerCase())) {
          violations.push(`${path.relative(APP_ROOT, file)} -> ${token}`);
        }
      }
    }

    expect(violations).toEqual([]);
  });

  it("contains ZERO em dashes (U+2014) or en dashes (U+2013) in core iOS screens, modals, and App.tsx", () => {
    const coreUiFiles = [
      "src/App.tsx",
      "src/screens/HomeScreen.tsx",
      "src/screens/LearnScreen.tsx",
      "src/screens/QuizScreen.tsx",
      "src/screens/QuizResultsScreen.tsx",
      "src/screens/LanguageLabScreen.tsx",
      "src/screens/ExamHubScreen.tsx",
      "src/screens/ProgresScreen.tsx",
      "src/screens/OnboardingScreen.tsx",
      "src/components/AuthSheetModal.tsx",
      "src/components/PaywallSheetModal.tsx",
      "src/components/search/SpotlightSearch.tsx",
      "src/components/studios/ModulesView.tsx",
    ];
    const dashViolations: string[] = [];
    for (const rel of coreUiFiles) {
      const content = fs.readFileSync(path.join(APP_ROOT, rel), "utf8");
      if (content.includes("\u2014")) dashViolations.push(`${rel} contains U+2014`);
      if (content.includes("\u2013")) dashViolations.push(`${rel} contains U+2013`);
    }
    expect(dashViolations).toEqual([]);
  });
});
