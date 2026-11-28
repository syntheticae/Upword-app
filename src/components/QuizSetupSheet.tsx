import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { SheetPortal } from "./SheetPortal";

export interface UpwordQuizPreference {
  questionLimit: number;
  timeLimitMinutes: number;
}

export function QuizSetupSheet({
  source,
  preference,
  onClose,
  onSave,
}: {
  source: "exercise" | "assessment";
  preference?: UpwordQuizPreference;
  onClose: () => void;
  onSave: (preference?: UpwordQuizPreference) => void;
}) {
  const [questions, setQuestions] = useState(String(preference?.questionLimit ?? (source === "exercise" ? 10 : 20)));
  const [minutes, setMinutes] = useState(String(preference?.timeLimitMinutes ?? (source === "exercise" ? 10 : 25)));

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  return (
    <SheetPortal>
      <div className="shade" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="quiz-setup-title">
      <div className="sheet" onClick={(event) => event.stopPropagation()}>
        <div className="sheet-handle" aria-hidden="true" />
        <div className="between quiz-setup-header">
          <div>
            <p className="mut">{source === "exercise" ? "Latihan" : "Simulasi Ujian"}</p>
            <h2 id="quiz-setup-title">Pengaturan Sesi</h2>
          </div>
          <button type="button" className="sf round" onClick={onClose} aria-label="Tutup pengaturan sesi">
            <X className="i" />
          </button>
        </div>
        <form
          className="quiz-setup-form"
          onSubmit={(event) => {
            event.preventDefault();
            onSave({
              questionLimit: Math.max(5, Math.min(60, Number(questions) || 10)),
              timeLimitMinutes: Math.max(0, Math.min(120, Number(minutes) || 0)),
            });
          }}
        >
          <div className="two">
            <label className="field-label">
              Jumlah soal
              <input
                className="field-input"
                type="number"
                inputMode="numeric"
                required
                min={5}
                max={60}
                value={questions}
                onChange={(event) => setQuestions(event.target.value)}
              />
            </label>
            <label className="field-label">
              Waktu (menit)
              <input
                className="field-input"
                type="number"
                inputMode="numeric"
                required
                min={0}
                max={120}
                value={minutes}
                onChange={(event) => setMinutes(event.target.value)}
                aria-describedby="custom-timer-note"
              />
            </label>
          </div>
          <p id="custom-timer-note" className="mut">
            Isi 0 untuk sesi latihan santai tanpa batas waktu.
          </p>
          <button className="cta" type="submit">
            Simpan
          </button>
          <button className="cta-soft" type="button" onClick={() => onSave()}>
            Kembalikan ke Bawaan
          </button>
        </form>
      </div>
    </div>
    </SheetPortal>
  );
}
