import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  Contrast,
  GraduationCap,
  Headphones,
  Library,
  PenTool,
} from "lucide-react";
import { DateTimeField } from "../components/DateTimeField";
import { useScrollToTop } from "../lib/scroll";
import type { ExamPlan, ThemeMode } from "../types";

interface OnboardingScreenProps {
  initialGoal: string;
  initialAccuracy: number;
  initialDialect: "en-US" | "en-GB";
  initialPlan: ExamPlan;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onComplete: (payload: {
    englishGoal: string;
    cefrLevel: string;
    launchDiagnostic: boolean;
    targetAccuracy: number;
    preferredDialect: "en-US" | "en-GB";
    examDate: string;
    dailyMinutesGoal: number;
  }) => void;
}

const GOAL_CARDS = [
  {
    id: "IELTS Academic",
    title: "IELTS Academic",
    desc: "Band 6.5 - 8.5 · Writing & Reading",
    icon: Award,
  },
  {
    id: "TOEFL iBT",
    title: "TOEFL iBT",
    desc: "Band 4.5 - 6.0 · Format 2026",
    icon: GraduationCap,
  },
  {
    id: "Academic Writing",
    title: "Academic Writing",
    desc: "PEEL, Hedging & Grammar Linter",
    icon: PenTool,
  },
  {
    id: "General Fluency C1",
    title: "Fluency & Grammar",
    desc: "45 Modul Wajib & 16 Tenses",
    icon: BookOpen,
  },
  {
    id: "Speaking & Phonetics",
    title: "Speaking & IPA",
    desc: "44 Fonem IPA & Shadowing",
    icon: Headphones,
  },
  {
    id: "Vocabulary Mastery",
    title: "Oxford 3000 & AWL",
    desc: "Spaced Repetition & Kolokasi",
    icon: Library,
  },
] as const;

const ACCURACY_PRESETS = [75, 80, 85, 90] as const;
const DAILY_MINUTE_PRESETS = [15, 25, 40, 60] as const;
const LEVEL_CHOICES = [
  { id: "A1", title: "Pemula (A1-A2)", desc: "Mulai dari fondasi" },
  { id: "B1", title: "Menengah (B1)", desc: "Perkuat struktur" },
  { id: "B2", title: "Mahir (B2-C1)", desc: "Target akademis" },
  { id: "diagnostic", title: "Cek Otomatis", desc: "Tes cepat 3 menit" },
] as const;

function daysRemainingLabel(examDate: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(`${examDate}T00:00:00`);
  if (Number.isNaN(target.getTime())) return 30;
  return Math.max(0, Math.round((target.getTime() - today.getTime()) / 86400000));
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  initialGoal,
  initialAccuracy,
  initialDialect,
  initialPlan,
  theme,
  onToggleTheme,
  onComplete,
}) => {
  const [step, setStep] = useState<1 | 2>(1);
  useScrollToTop([step]);
  const [englishGoal, setEnglishGoal] = useState<string>(initialGoal || "IELTS Academic");
  const [startingLevelChoice, setStartingLevelChoice] = useState<"A1" | "B1" | "B2" | "diagnostic">("B1");
  const [targetAccuracy, setTargetAccuracy] = useState<number>(initialAccuracy || 80);
  const [preferredDialect, setPreferredDialect] = useState<"en-US" | "en-GB">(
    initialDialect || "en-US",
  );
  const [dailyMinutesGoal, setDailyMinutesGoal] = useState<number>(
    initialPlan.dailyMinutesGoal || 30,
  );
  const [examDate, setExamDate] = useState<string>(initialPlan.examDate);

  const daysLeft = daysRemainingLabel(examDate);

  return (
    <section
      className="screen screen-full onboard-screen"
      id="onboarding-screen"
      aria-label="Pengaturan Awal Upword"
    >
      <div className="between" style={{ alignItems: "center", minHeight: 44, marginBottom: 14 }}>
        <div className="row" style={{ gap: 10 }}>
          {step === 2 && (
            <button
              type="button"
              className="glass round"
              onClick={() => setStep(1)}
              aria-label="Kembali ke langkah pertama"
            >
              <ArrowLeft className="i" />
            </button>
          )}
          <span className="mut" style={{ fontSize: 13, fontWeight: 600 }}>
            Langkah {step} dari 2
          </span>
        </div>

        <button
          type="button"
          className="glass round"
          onClick={onToggleTheme}
          aria-label={theme === "dark" ? "Ubah ke mode terang" : "Ubah ke mode gelap"}
        >
          <Contrast className="i" />
        </button>
      </div>

      <div className="onboard-progress-row" aria-hidden="true">
        <div className="onboard-bar">
          <i style={{ width: step === 1 ? "50%" : "100%" }} />
        </div>
      </div>

      {step === 1 ? (
        <div style={{ display: "flex", flexDirection: "column", flex: 1, minWidth: 0 }}>
          <h1 className="page-title" style={{ fontSize: 33, lineHeight: 1.06, letterSpacing: "-0.03em" }}>
            Pilih fokus <span className="trouv-headline-em">bahasamu.</span>
          </h1>
          <p className="mut" style={{ fontSize: 14, lineHeight: 1.5, margin: "10px 0 0" }}>
            Upword menyusun roadmap harian, 45 modul wajib, 6 jalur spesialisasi &amp; ujian, dan latihan agar selaras dengan target belajarmu.
          </p>

          <div className="onboard-grid" role="radiogroup" aria-label="Pilihan fokus bahasa Inggris">
            {GOAL_CARDS.map((item) => {
              const Icon = item.icon;
              const selected = englishGoal === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  className={`sf onboard-tile ${selected ? "selected" : ""}`}
                  onClick={() => setEnglishGoal(item.id)}
                >
                  <div className="between" style={{ alignItems: "center", width: "100%" }}>
                    <span className="onboard-ico">
                      <Icon className="i" style={{ width: 17, height: 17 }} />
                    </span>
                    {selected && <Check className="i" style={{ width: 16, height: 16, color: "var(--acc)" }} />}
                  </div>
                  <div>
                    <b style={{ display: "block", fontSize: 15.5, fontWeight: 600, letterSpacing: "-0.015em" }}>
                      {item.title}
                    </b>
                    <small className="mut" style={{ display: "block", fontSize: 11.5, lineHeight: 1.3, marginTop: 2 }}>
                      {item.desc}
                    </small>
                  </div>
                </button>
              );
            })}
          </div>

          <div style={{ marginTop: "auto", paddingTop: 16 }}>
            <button type="button" className="cta" style={{ marginTop: 0 }} onClick={() => setStep(2)}>
              <span>Lanjutkan</span>
              <ArrowRight className="i" style={{ width: 17, height: 17 }} />
            </button>
          </div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", flex: 1, minWidth: 0 }}>
          <h1 className="page-title" style={{ fontSize: 33, lineHeight: 1.06, letterSpacing: "-0.03em" }}>
            Atur ritme <span className="trouv-headline-em">belajarmu.</span>
          </h1>
          <p className="mut" style={{ fontSize: 14, lineHeight: 1.5, margin: "10px 0 18px" }}>
            Target ini tampil di Beranda sebagai kompas harian dan pengingat konsistensimu.
          </p>

          <div className="sol c-crimson" style={{ padding: "18px 20px", marginBottom: 14, borderRadius: 26 }}>
            <span className="mut" style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase" }}>
              Ringkasan Rencana Belajar
            </span>
            <div className="font-editorial" style={{ fontSize: 26, fontWeight: 400, lineHeight: 1.15, marginTop: 4 }}>
              {englishGoal} · Target {targetAccuracy}%
            </div>
            <div className="mut" style={{ fontSize: 13, marginTop: 4 }}>
              {dailyMinutesGoal} menit/hari · {preferredDialect === "en-GB" ? "British" : "American"} · {daysLeft} hari menuju target
            </div>
          </div>

          <div className="sf" style={{ borderRadius: 26, padding: 18, display: "flex", flexDirection: "column", gap: 16, minWidth: 0 }}>
            <div>
              <span className="field-label">Level Bahasa Inggris Saat Ini</span>
              <div className="two" style={{ marginTop: 6, gap: 8 }}>
                {LEVEL_CHOICES.map((lvl) => (
                  <button
                    key={lvl.id}
                    type="button"
                    className={`onboard-pill-btn ${startingLevelChoice === lvl.id ? "selected" : ""}`}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      textAlign: "left",
                      padding: "10px 12px",
                      minHeight: 54,
                    }}
                    onClick={() => setStartingLevelChoice(lvl.id)}
                  >
                    <strong style={{ fontSize: 13, lineHeight: 1.2 }}>{lvl.title}</strong>
                    <span style={{ fontSize: 11, opacity: 0.78, marginTop: 2 }}>{lvl.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="field-label">Target Akurasi (%)</span>
              <div className="onboard-pill-grid">
                {ACCURACY_PRESETS.map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    className={`onboard-pill-btn ${targetAccuracy === pct ? "selected" : ""}`}
                    onClick={() => setTargetAccuracy(pct)}
                  >
                    {pct}%
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="field-label">Durasi Belajar Harian</span>
              <div className="onboard-pill-grid">
                {DAILY_MINUTE_PRESETS.map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    className={`onboard-pill-btn ${dailyMinutesGoal === mins ? "selected" : ""}`}
                    onClick={() => setDailyMinutesGoal(mins)}
                  >
                    {mins} mnt
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="field-label">Dialek Audio Utama</span>
              <div className="two" style={{ marginTop: 0 }}>
                <button
                  type="button"
                  className={`onboard-pill-btn ${preferredDialect === "en-US" ? "selected" : ""}`}
                  onClick={() => setPreferredDialect("en-US")}
                >
                  American (en-US)
                </button>
                <button
                  type="button"
                  className={`onboard-pill-btn ${preferredDialect === "en-GB" ? "selected" : ""}`}
                  onClick={() => setPreferredDialect("en-GB")}
                >
                  British (en-GB)
                </button>
              </div>
            </div>

            <div style={{ minWidth: 0 }}>
              <label htmlFor="onboard-exam-date" className="field-label">
                Perkiraan Tanggal Target
              </label>
              <DateTimeField
                id="onboard-exam-date"
                type="date"
                value={examDate}
                onChange={(e) => setExamDate(e.target.value)}
              />
            </div>
          </div>

          <div style={{ marginTop: "auto", paddingTop: 16 }}>
            <button
              type="button"
              className="cta"
              style={{ marginTop: 0 }}
              onClick={() =>
                onComplete({
                  englishGoal,
                  cefrLevel: startingLevelChoice === "diagnostic" ? "B1" : startingLevelChoice,
                  launchDiagnostic: startingLevelChoice === "diagnostic",
                  targetAccuracy,
                  preferredDialect,
                  examDate,
                  dailyMinutesGoal,
                })
              }
            >
              <Check className="i" style={{ width: 17, height: 17 }} />
              <span>
                {startingLevelChoice === "diagnostic"
                  ? "Mulai Cek Level 3 Menit"
                  : "Masuk ke Hari Ini"}
              </span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
