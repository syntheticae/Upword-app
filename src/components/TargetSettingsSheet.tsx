import React, { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import { DateTimeField } from "./DateTimeField";
import { SheetPortal } from "./SheetPortal";
import type { ExamPlan } from "../types";

const ENGLISH_GOALS = [
  "IELTS Academic",
  "TOEFL iBT",
  "Academic Writing",
  "General Fluency C1",
  "Speaking & Phonetics",
  "Vocabulary Mastery",
];

interface TargetSettingsSheetProps {
  isOpen: boolean;
  englishGoal: string;
  targetAccuracy: number;
  examPlan: ExamPlan;
  saving?: boolean;
  onClose: () => void;
  onSave: (payload: {
    englishGoal: string;
    targetAccuracy: number;
    examDate: string;
    dailyMinutesGoal: number;
    weeklyGoal: number;
    reminderEnabled: boolean;
    reminderTime: string;
  }) => void;
}

export const TargetSettingsSheet: React.FC<TargetSettingsSheetProps> = ({
  isOpen,
  englishGoal,
  targetAccuracy,
  examPlan,
  saving = false,
  onClose,
  onSave,
}) => {
  const [goal, setGoal] = useState(englishGoal || "IELTS Academic");
  const [accuracy, setAccuracy] = useState(targetAccuracy || 80);
  const [examDate, setExamDate] = useState(examPlan.examDate);
  const [dailyMinutes, setDailyMinutes] = useState(examPlan.dailyMinutesGoal);
  const [weeklyGoal, setWeeklyGoal] = useState(examPlan.weeklyGoal);
  const [reminderEnabled, setReminderEnabled] = useState(examPlan.reminderEnabled);
  const [reminderTime, setReminderTime] = useState(examPlan.reminderTime || "07:00");

  useEffect(() => {
    if (!isOpen) return;
    setGoal(englishGoal || "IELTS Academic");
    setAccuracy(targetAccuracy || 80);
    setExamDate(examPlan.examDate);
    setDailyMinutes(examPlan.dailyMinutesGoal);
    setWeeklyGoal(examPlan.weeklyGoal);
    setReminderEnabled(examPlan.reminderEnabled);
    setReminderTime(examPlan.reminderTime || "07:00");

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, englishGoal, targetAccuracy, examPlan, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      englishGoal: goal.trim() || "IELTS Academic",
      targetAccuracy: Math.min(100, Math.max(50, Math.round(accuracy || 80))),
      examDate,
      dailyMinutesGoal: Math.min(300, Math.max(10, Math.round(dailyMinutes || 30))),
      weeklyGoal: Math.min(30, Math.max(1, Math.round(weeklyGoal || 7))),
      reminderEnabled,
      reminderTime: reminderTime || "07:00",
    });
  };

  return (
    <SheetPortal>
    <div
      className="shade"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="target-sheet-title"
    >
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" aria-hidden="true" />
        <div className="between" style={{ alignItems: "center", marginBottom: 16 }}>
          <div>
            <span className="mut" style={{ fontSize: 12, fontWeight: 600 }}>
              Target Belajar
            </span>
            <h2
              id="target-sheet-title"
              style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-0.02em", margin: "2px 0 0" }}
            >
              Atur Target &amp; Jadwal
            </h2>
          </div>
          <button
            type="button"
            className="sf round"
            onClick={onClose}
            aria-label="Tutup pengaturan target"
          >
            <X className="i" />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <label
              htmlFor="target-goal-input"
              className="mut"
              style={{ display: "block", fontSize: 12.5, fontWeight: 600, marginBottom: 8 }}
            >
              Fokus Utama Bahasa Inggris
            </label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 8 }}>
              {ENGLISH_GOALS.map((opt) => {
                const active = goal === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setGoal(opt)}
                    className={`chip-pill ${active ? "on" : ""}`}
                    style={{ minHeight: 36, fontSize: 12.5 }}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            <input
              id="target-goal-input"
              type="text"
              className="field-input"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="Contoh: IELTS Band 7.5"
            />
          </div>

          <div className="two" style={{ marginTop: 0 }}>
            <div>
              <label
                htmlFor="target-acc-input"
                className="mut"
                style={{ display: "block", fontSize: 12.5, fontWeight: 600, marginBottom: 6 }}
              >
                Target Akurasi (%)
              </label>
              <input
                id="target-acc-input"
                type="number"
                min={50}
                max={100}
                className="field-input"
                value={accuracy}
                onChange={(e) => setAccuracy(Number(e.target.value))}
              />
            </div>
            <div>
              <label
                htmlFor="target-date-input"
                className="mut"
                style={{ display: "block", fontSize: 12.5, fontWeight: 600, marginBottom: 6 }}
              >
                Tanggal Target
              </label>
              <DateTimeField
                id="target-date-input"
                type="date"
                value={examDate}
                onChange={(e) => setExamDate(e.target.value)}
              />
            </div>
          </div>

          <div className="two" style={{ marginTop: 0 }}>
            <div>
              <label
                htmlFor="target-min-input"
                className="mut"
                style={{ display: "block", fontSize: 12.5, fontWeight: 600, marginBottom: 6 }}
              >
                Menit / Hari
              </label>
              <input
                id="target-min-input"
                type="number"
                min={10}
                max={300}
                className="field-input"
                value={dailyMinutes}
                onChange={(e) => setDailyMinutes(Number(e.target.value))}
              />
            </div>
            <div>
              <label
                htmlFor="target-weekly-input"
                className="mut"
                style={{ display: "block", fontSize: 12.5, fontWeight: 600, marginBottom: 6 }}
              >
                Sesi / Minggu
              </label>
              <input
                id="target-weekly-input"
                type="number"
                min={1}
                max={30}
                className="field-input"
                value={weeklyGoal}
                onChange={(e) => setWeeklyGoal(Number(e.target.value))}
              />
            </div>
          </div>

          <div
            className="sf"
            style={{
              borderRadius: 18,
              padding: "12px 14px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <div>
              <b style={{ display: "block", fontSize: 14, fontWeight: 600 }}>
                Pengingat Belajar Harian
              </b>
              <small className="mut" style={{ fontSize: 12 }}>
                Notifikasi lokal harian pukul {reminderTime}
              </small>
            </div>
            <div className="target-reminder-controls">
              <DateTimeField
                type="time"
                aria-label="Waktu pengingat harian"
                value={reminderTime}
                onChange={(e) => setReminderTime(e.target.value)}
              />
              <button
                type="button"
                role="switch"
                aria-checked={reminderEnabled}
                aria-label="Aktifkan pengingat harian"
                onClick={() => setReminderEnabled((v) => !v)}
                className={`chip-pill ${reminderEnabled ? "on" : ""}`}
                style={{ minHeight: 36, padding: "0 12px" }}
              >
                {reminderEnabled ? "Aktif" : "Mati"}
              </button>
            </div>
          </div>

          <button type="submit" className="cta" disabled={saving} style={{ marginTop: 4 }}>
            <Check className="i" />
            <span>{saving ? "Menyimpan..." : "Simpan Target"}</span>
          </button>
        </form>
      </div>
    </div>
    </SheetPortal>
  );
};
