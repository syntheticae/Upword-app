import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  BookmarkPlus,
  Check,
  CheckCircle2,
  Clock,
  Headphones,
  Layers,
  Lock,
  Mic,
  PenTool,
  Play,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import {
  MASTERY_STAGES,
  MASTERY_UNITS,
  type MasteryStageId,
  type MasteryUnit,
} from "../../data/mastery-units";
import {
  getAssessmentBatteryById,
  getExerciseTopicById,
  type AssessmentBatteryMeta,
  type ExerciseTopicMeta,
} from "../../data/structured-exercises-meta";
import { CURRICULUM_META } from "../../data/curriculumMeta";
import {
  getMasterySummary,
  isUnitUnlocked,
  MASTERY_PASSING_SCORE,
  markMasteryUnitStep,
  saveUnitChunksToSrs,
} from "../../lib/masteryPathService";
import { getPreferredDialect, playTextToSpeech } from "../../services/speech";
import { triggerSelectionHaptic } from "../../lib/haptics";
import { SheetPortal } from "../SheetPortal";
import type { AttemptRecord } from "../../types";

interface MasteryPathViewProps {
  attempts: AttemptRecord[];
  onStartTopicExercise?: (topic: ExerciseTopicMeta) => void;
  onStartAssessmentBattery?: (battery: AssessmentBatteryMeta) => void;
  onOpenDiagnostic?: () => void;
  onOpenModule: (moduleId: string) => void;
  onOpenLesson: (trackSlug: string, lessonSlug: string) => void;
  onOpenLabTool: (toolId: string, passageId?: string) => void;
}

export const MasteryPathView: React.FC<MasteryPathViewProps> = ({
  attempts,
  onStartTopicExercise,
  onStartAssessmentBattery,
  onOpenDiagnostic,
  onOpenModule,
  onOpenLesson,
  onOpenLabTool,
}) => {
  const [refreshTick, setRefreshTick] = useState(0);
  const [selectedStageId, setSelectedStageId] = useState<MasteryStageId | "all">("all");
  const [openUnit, setOpenUnit] = useState<MasteryUnit | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const summary = useMemo(() => {
    void refreshTick;
    return getMasterySummary(attempts);
  }, [attempts, refreshTick]);

  const masteryMap = summary.map;

  const visibleStages = useMemo(
    () =>
      selectedStageId === "all"
        ? MASTERY_STAGES
        : MASTERY_STAGES.filter((s) => s.id === selectedStageId),
    [selectedStageId],
  );

  const handleOpenGradedInput = (unit: MasteryUnit) => {
    void triggerSelectionHaptic();
    markMasteryUnitStep(unit.id, "inputDone");
    setRefreshTick((t) => t + 1);
    setOpenUnit(null);
    onOpenLabTool("graded-reading", unit.gradedInputId);
  };

  const handleOpenOutputTool = (unit: MasteryUnit) => {
    void triggerSelectionHaptic();
    markMasteryUnitStep(unit.id, "outputDone");
    setRefreshTick((t) => t + 1);
    const toolMap: Record<MasteryUnit["outputTask"]["mode"], string> = {
      writing: "writing-pad",
      speaking: "speaking",
      phonetics: "phonetics",
      listening: "listening",
    };
    setOpenUnit(null);
    onOpenLabTool(toolMap[unit.outputTask.mode]);
  };

  const handleSaveChunks = (unit: MasteryUnit) => {
    void triggerSelectionHaptic();
    const added = saveUnitChunksToSrs(unit);
    setRefreshTick((t) => t + 1);
    setSavedNotice(
      added > 0
        ? `${added} frasa inti disimpan ke antrean SRS Leitner.`
        : "Semua frasa inti unit ini sudah ada di dek SRS kamu.",
    );
  };

  return (
    <div className="space-y-4">
      {/* Active Unit Hero Card */}
      <div className="sol c-crimson hc" style={{ padding: 20 }}>
        <div className="between" style={{ alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <span className="chip" style={{ fontSize: 11 }}>
            <Sparkles style={{ width: 13, height: 13 }} />
            Jalur Inti · {summary.completedCount}/{summary.totalUnits} ({summary.pct}%)
          </span>
          <span className="chip" style={{ fontSize: 11 }}>
            Lulus &gt;= {MASTERY_PASSING_SCORE}%
          </span>
        </div>

        <h2 style={{ margin: "12px 0 4px", fontSize: 20, fontWeight: 700, lineHeight: 1.25 }}>
          Unit {String(summary.activeUnit.unitNumber).padStart(2, "0")}: {summary.activeUnit.title}
        </h2>
        <p style={{ margin: 0, fontSize: 13, opacity: 0.9, lineHeight: 1.45 }}>
          {summary.activeUnit.canDo}
        </p>

        <div className="row" style={{ gap: 8, marginTop: 14, flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={() => {
              void triggerSelectionHaptic();
              setSavedNotice(null);
              setOpenUnit(summary.activeUnit);
            }}
            style={{
              minHeight: 42,
              padding: "0 16px",
              borderRadius: 999,
              border: "none",
              background: "#ffffff",
              color: "#0b0b0d",
              fontSize: 12.5,
              fontWeight: 700,
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <Play style={{ width: 13, height: 13, fill: "currentColor" }} />
            <span>Mulai Unit {String(summary.activeUnit.unitNumber).padStart(2, "0")}</span>
          </button>

          {onOpenDiagnostic && (
            <button
              type="button"
              onClick={() => {
                void triggerSelectionHaptic();
                onOpenDiagnostic();
              }}
              className="chip"
              style={{ minHeight: 42, padding: "0 14px", fontSize: 12, fontWeight: 700 }}
            >
              <Award style={{ width: 13, height: 13 }} />
              <span>Tes Penempatan</span>
            </button>
          )}
        </div>
      </div>

      {/* Horizontal Stage Filter Chips */}
      <div className="chips-scroll" role="tablist" aria-label="Filter tahap Jalur Inti">
        <button
          type="button"
          role="tab"
          aria-selected={selectedStageId === "all"}
          className={`chip-pill${selectedStageId === "all" ? " on" : ""}`}
          style={{ minHeight: 38, padding: "0 13px", fontSize: 12 }}
          onClick={() => setSelectedStageId("all")}
        >
          Semua (46 Unit)
        </button>
        {MASTERY_STAGES.map((stage) => (
          <button
            key={stage.id}
            type="button"
            role="tab"
            aria-selected={selectedStageId === stage.id}
            className={`chip-pill${selectedStageId === stage.id ? " on" : ""}`}
            style={{ minHeight: 38, padding: "0 13px", fontSize: 12 }}
            onClick={() => setSelectedStageId(stage.id)}
          >
            T{stage.order} · {stage.cefrRange}
          </button>
        ))}
      </div>

      {/* Stages & Sequential Units */}
      {visibleStages.map((stage) => {
        const stageUnits = MASTERY_UNITS.filter((u) => u.stageId === stage.id);
        const doneInStage = stageUnits.filter((u) => Boolean(masteryMap[u.id]?.passed)).length;
        const gateBattery = getAssessmentBatteryById(stage.gateBatteryId);

        return (
          <div key={stage.id} className="sf sol" style={{ padding: 14, borderRadius: 26 }}>
            <div className={`sol ${stage.tone}`} style={{ padding: 14, borderRadius: 20, marginBottom: 10 }}>
              <div className="between" style={{ alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                <span className="chip" style={{ fontSize: 10.5 }}>
                  {stage.cefrRange} · {stage.cambridgeHoursLabel}
                </span>
                <span style={{ fontSize: 11.5, fontWeight: 700, opacity: 0.9 }}>
                  {doneInStage}/{stageUnits.length} Unit
                </span>
              </div>
              <strong style={{ display: "block", fontSize: 16, marginTop: 8 }}>{stage.title}</strong>
              <p style={{ margin: "4px 0 0", fontSize: 12, opacity: 0.88, lineHeight: 1.4 }}>
                {stage.subtitle}
              </p>
              {gateBattery && onStartAssessmentBattery && (
                <button
                  type="button"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    onStartAssessmentBattery(gateBattery);
                  }}
                  style={{
                    marginTop: 10,
                    minHeight: 36,
                    padding: "0 13px",
                    borderRadius: 999,
                    border: "none",
                    background: "#ffffff",
                    color: "#0b0b0d",
                    fontSize: 11.5,
                    fontWeight: 700,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                  }}
                >
                  <Award style={{ width: 13, height: 13 }} />
                  <span>Uji Tahap ({gateBattery.code})</span>
                </button>
              )}
            </div>

            <div className="list">
              {stageUnits.map((unit) => {
                const prog = masteryMap[unit.id];
                const unlocked = isUnitUnlocked(unit.unitNumber, masteryMap);
                const passed = Boolean(prog?.passed);
                const isCurrent = unit.id === summary.activeUnit.id;

                return (
                  <button
                    key={unit.id}
                    type="button"
                    disabled={!unlocked}
                    className="it"
                    style={{
                      opacity: unlocked ? 1 : 0.55,
                      borderColor: isCurrent ? "var(--ink)" : undefined,
                    }}
                    onClick={() => {
                      void triggerSelectionHaptic();
                      setSavedNotice(null);
                      setOpenUnit(unit);
                    }}
                  >
                    <span
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 12,
                        display: "grid",
                        placeItems: "center",
                        flex: "none",
                        fontSize: 11.5,
                        fontWeight: 700,
                        background: passed
                          ? "color-mix(in srgb, var(--ok) 18%, transparent)"
                          : isCurrent
                            ? "var(--ink)"
                            : "var(--ctrl)",
                        color: passed ? "var(--ok)" : isCurrent ? "var(--bg)" : "var(--ink)",
                        border: "1px solid var(--line)",
                      }}
                    >
                      {passed ? (
                        <CheckCircle2 style={{ width: 17, height: 17 }} />
                      ) : unlocked ? (
                        `U${String(unit.unitNumber).padStart(2, "0")}`
                      ) : (
                        <Lock style={{ width: 15, height: 15 }} />
                      )}
                    </span>

                    <span style={{ flex: 1, minWidth: 0 }}>
                      <b style={{ display: "block", fontSize: 13.5, lineHeight: 1.3 }}>
                        {unit.title}
                      </b>
                      <small style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 2 }}>
                        <span>{unit.cefr}</span>
                        <span>·</span>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
                          <Clock style={{ width: 11, height: 11 }} /> {unit.estimatedMinutes} mnt
                        </span>
                        {passed && (
                          <>
                            <span>·</span>
                            <span style={{ color: "var(--ok)", fontWeight: 700 }}>
                              {prog?.skippedByPlacement ? "Lompat CEFR" : `${prog?.bestScore ?? 80}%`}
                            </span>
                          </>
                        )}
                      </small>
                    </span>

                    {unlocked && (
                      <ArrowRight className="i mut" style={{ width: 16, height: 16, flex: "none" }} />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* 6-Step Guided Unit Bottom Sheet */}
      {openUnit && (
        <SheetPortal>
          <div
            className="shade"
            onClick={() => setOpenUnit(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Detail Unit ${openUnit.unitNumber}`}
          >
            <div
              className="sheet"
              style={{ maxHeight: "90vh", overflowY: "auto" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sheet-handle" aria-hidden="true" />
              <div className="between" style={{ alignItems: "flex-start", gap: 10 }}>
                <div style={{ minWidth: 0 }}>
                  <span className="mut" style={{ fontSize: 11.5, fontWeight: 700 }}>
                    UNIT {String(openUnit.unitNumber).padStart(2, "0")} · CEFR {openUnit.cefr} · ~{openUnit.estimatedMinutes} MNT
                  </span>
                  <h2 style={{ margin: "3px 0 0", fontSize: 18, fontWeight: 700, lineHeight: 1.25 }}>
                    {openUnit.title}
                  </h2>
                </div>
                <button
                  type="button"
                  className="sf round"
                  onClick={() => setOpenUnit(null)}
                  aria-label="Tutup detail unit"
                >
                  <X className="i" />
                </button>
              </div>

              <p style={{ margin: "10px 0 14px", fontSize: 12.5, color: "var(--mut)", lineHeight: 1.45 }}>
                <strong style={{ color: "var(--ink)" }}>Target Can-Do:</strong> {openUnit.canDo}
              </p>

              {/* Step 1: Graded Input */}
              <div className="sf" style={{ padding: 14, borderRadius: 18, marginBottom: 10 }}>
                <div className="between" style={{ alignItems: "center", marginBottom: 6 }}>
                  <strong style={{ fontSize: 13, display: "inline-flex", alignItems: "center", gap: 6 }}>
                    <BookOpen style={{ width: 14, height: 14 }} />
                    1. Input Kontekstual (5 mnt)
                  </strong>
                  {masteryMap[openUnit.id]?.inputDone && (
                    <span style={{ fontSize: 11, fontWeight: 700, color: "var(--ok)", display: "inline-flex", alignItems: "center", gap: 3 }}>
                      <Check style={{ width: 12, height: 12 }} /> Selesai
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  className="cta"
                  style={{ marginTop: 4, minHeight: 42, fontSize: 12.5 }}
                  onClick={() => handleOpenGradedInput(openUnit)}
                >
                  <Headphones style={{ width: 14, height: 14 }} />
                  <span>Buka Bacaan &amp; Audio Bertingkat</span>
                </button>
              </div>

              {/* Step 2: Form Focus */}
              <div className="sf" style={{ padding: 14, borderRadius: 18, marginBottom: 10 }}>
                <strong style={{ fontSize: 13, display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                  <Layers style={{ width: 14, height: 14 }} />
                  2. Fokus Rumus &amp; Pantangan Indonesia
                </strong>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 12.5 }}>
                  <div>
                    <span className="mut" style={{ fontSize: 10.5, fontWeight: 700, display: "block" }}>RUMUS INTI</span>
                    <span style={{ fontWeight: 600 }}>{openUnit.formFocus.formula}</span>
                  </div>
                  <div>
                    <span className="mut" style={{ fontSize: 10.5, fontWeight: 700, display: "block" }}>KONTRAS BAHASA INDONESIA</span>
                    <span>{openUnit.formFocus.l1Contrast}</span>
                  </div>
                  <div style={{ padding: 10, borderRadius: 12, background: "color-mix(in srgb, var(--bad) 12%, transparent)" }}>
                    <span style={{ fontSize: 10.5, fontWeight: 700, color: "var(--bad)", display: "block" }}>PANTANGAN KERAS</span>
                    <span>{openUnit.formFocus.forbiddenTrap}</span>
                  </div>
                  {openUnit.formFocus.examples.map((ex, i) => (
                    <div
                      key={i}
                      className="between"
                      style={{
                        alignItems: "center",
                        gap: 8,
                        padding: "8px 10px",
                        borderRadius: 12,
                        background: "var(--ctrl)",
                      }}
                    >
                      <span style={{ fontSize: 12.5, fontWeight: 600 }}>{ex}</span>
                      <button
                        type="button"
                        className="chip-pill"
                        style={{ minHeight: 34, padding: "0 10px", flex: "none" }}
                        onClick={() => playTextToSpeech(ex, { lang: getPreferredDialect() })}
                        aria-label="Dengarkan contoh"
                      >
                        <Volume2 style={{ width: 13, height: 13 }} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step 3: Lexical Chunks */}
              <div className="sf" style={{ padding: 14, borderRadius: 18, marginBottom: 10 }}>
                <div className="between" style={{ alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <strong style={{ fontSize: 13, display: "inline-flex", alignItems: "center", gap: 6 }}>
                    <BookmarkPlus style={{ width: 14, height: 14 }} />
                    3. Frasa Inti NGSL/NAWL ({openUnit.lexicalChunks.length})
                  </strong>
                  <button
                    type="button"
                    className="chip-pill on"
                    style={{ minHeight: 34, padding: "0 11px", fontSize: 11.5 }}
                    onClick={() => handleSaveChunks(openUnit)}
                  >
                    Simpan ke SRS
                  </button>
                </div>
                {savedNotice && (
                  <p style={{ margin: "0 0 8px", fontSize: 11.5, fontWeight: 700, color: "var(--ok)" }}>
                    {savedNotice}
                  </p>
                )}
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {openUnit.lexicalChunks.map((chunk) => (
                    <div
                      key={chunk.id}
                      style={{
                        padding: "10px 12px",
                        borderRadius: 14,
                        background: "var(--ctrl)",
                      }}
                    >
                      <div className="between" style={{ alignItems: "center", gap: 6 }}>
                        <strong style={{ fontSize: 13 }}>{chunk.chunk}</strong>
                        <button
                          type="button"
                          className="chip-pill"
                          style={{ minHeight: 30, padding: "0 8px", fontSize: 11 }}
                          onClick={() => playTextToSpeech(chunk.example, { lang: getPreferredDialect() })}
                          aria-label={`Dengarkan ${chunk.chunk}`}
                        >
                          <Volume2 style={{ width: 12, height: 12 }} />
                        </button>
                      </div>
                      <div style={{ fontSize: 12, color: "var(--mut)", marginTop: 2 }}>
                        {chunk.meaningId}
                      </div>
                      <div style={{ fontSize: 11.5, fontStyle: "italic", marginTop: 3 }}>
                        "{chunk.example}"
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step 4 & 5: Production Drill & Output */}
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 10 }}>
                <button
                  type="button"
                  className="cta"
                  style={{ marginTop: 0 }}
                  onClick={() => {
                    const topic = getExerciseTopicById(openUnit.exerciseTopicId);
                    setOpenUnit(null);
                    if (topic && onStartTopicExercise) {
                      onStartTopicExercise(topic);
                    } else {
                      onOpenLabTool("exercises");
                    }
                  }}
                >
                  <span>
                    4. Latihan Produksi &gt;= {MASTERY_PASSING_SCORE}% (Skor: {masteryMap[openUnit.id]?.bestScore ?? 0}%)
                  </span>
                  <ArrowRight style={{ width: 15, height: 15 }} />
                </button>

                <button
                  type="button"
                  className="cta-soft"
                  onClick={() => handleOpenOutputTool(openUnit)}
                >
                  {openUnit.outputTask.mode === "writing" ? (
                    <PenTool style={{ width: 14, height: 14 }} />
                  ) : openUnit.outputTask.mode === "listening" ? (
                    <Headphones style={{ width: 14, height: 14 }} />
                  ) : (
                    <Mic style={{ width: 14, height: 14 }} />
                  )}
                  <span>5. {openUnit.outputTask.ctaLabel}</span>
                </button>
              </div>

              {/* Step 6: Reference Deep-Dive */}
              <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
                <button
                  type="button"
                  className="chip-pill"
                  style={{ minHeight: 38, padding: "0 12px", fontSize: 11.5 }}
                  onClick={() => {
                    const modId = openUnit.referenceModuleId;
                    setOpenUnit(null);
                    onOpenModule(modId);
                  }}
                >
                  6.{" "}
                  {CURRICULUM_META.find((m) => m.id === openUnit.referenceModuleId)?.levelBadge ||
                    "Modul Referensi"}
                </button>
                {openUnit.referenceTrackSlug && openUnit.referenceLessonSlug && (
                  <button
                    type="button"
                    className="chip-pill"
                    style={{ minHeight: 38, padding: "0 12px", fontSize: 11.5 }}
                    onClick={() => {
                      const t = openUnit.referenceTrackSlug!;
                      const l = openUnit.referenceLessonSlug!;
                      setOpenUnit(null);
                      onOpenLesson(t, l);
                    }}
                  >
                    Materi Track Terkait
                  </button>
                )}
              </div>
            </div>
          </div>
        </SheetPortal>
      )}
    </div>
  );
};
