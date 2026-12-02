import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  BookmarkPlus,
  Check,
  CheckCircle2,
  Clock,
  Layers,
  Lock,
  Mic,
  PenTool,
  Play,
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
import { CURRICULUM_META, resolveModuleId } from "../../data/curriculumMeta";
import {
  getMasterySummary,
  isUnitUnlocked,
  MASTERY_PASSING_SCORE,
  markMasteryUnitStep,
  saveUnitChunksToSrs,
} from "../../lib/masteryPathService";
import { triggerSelectionHaptic } from "../../lib/haptics";
import { StudioTopBar } from "../ui/StudioTopBar";
import { FormulaDisplay, RichMarkdown, renderInlineMarkdown } from "../ui/RichMarkdown";
import type { AttemptRecord } from "../../types";

interface MasteryPathViewProps {
  attempts: AttemptRecord[];
  onOpenUnit: (unitId: string) => void;
  onStartAssessmentBattery?: (battery: AssessmentBatteryMeta) => void;
  onOpenDiagnostic?: () => void;
}

export const MasteryPathView: React.FC<MasteryPathViewProps> = ({
  attempts,
  onOpenUnit,
  onStartAssessmentBattery,
  onOpenDiagnostic,
}) => {
  const [selectedStageId, setSelectedStageId] = useState<MasteryStageId | "all">("all");
  const summary = useMemo(() => getMasterySummary(attempts), [attempts]);
  const masteryMap = summary.map;

  const visibleStages = useMemo(
    () =>
      selectedStageId === "all"
        ? MASTERY_STAGES
        : MASTERY_STAGES.filter((s) => s.id === selectedStageId),
    [selectedStageId],
  );

  return (
    <div className="space-y-4">
      {/* Focused Active Unit Hero Card */}
      <article className="sol c-crimson" style={{ padding: 20 }}>
        <div className="between" style={{ alignItems: "center", gap: 8 }}>
          <span className="chip" style={{ fontSize: 11.5 }}>
            Unit {String(summary.activeUnit.unitNumber).padStart(2, "0")}/{summary.totalUnits} ·{" "}
            {summary.activeUnit.cefr}
          </span>
          {onOpenDiagnostic && (
            <button
              type="button"
              onClick={() => {
                void triggerSelectionHaptic();
                onOpenDiagnostic();
              }}
              style={{
                minHeight: 34,
                padding: "0 11px",
                borderRadius: 999,
                border: "1px solid rgba(255, 255, 255, 0.22)",
                background: "rgba(0, 0, 0, 0.24)",
                color: "#ffffff",
                fontSize: 11.5,
                fontWeight: 600,
              }}
            >
              Tes Level
            </button>
          )}
        </div>

        <h2
          style={{
            margin: "12px 0 4px",
            fontSize: 20,
            fontWeight: 700,
            lineHeight: 1.24,
            letterSpacing: "-0.02em",
            color: "#ffffff",
          }}
        >
          {summary.activeUnit.title}
        </h2>
        <p
          style={{
            margin: 0,
            fontSize: 13,
            color: "rgba(255, 255, 255, 0.84)",
            lineHeight: 1.45,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {summary.activeUnit.canDo}
        </p>

        <div className="hair" style={{ margin: "12px 0" }} aria-hidden="true">
          <i style={{ width: `${Math.max(4, summary.pct)}%` }} />
        </div>

        <button
          type="button"
          onClick={() => {
            void triggerSelectionHaptic();
            onOpenUnit(summary.activeUnit.id);
          }}
          style={{
            width: "100%",
            minHeight: 46,
            padding: "0 18px",
            borderRadius: 999,
            border: "none",
            background: "#ffffff",
            color: "#09090b",
            fontSize: 14,
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 8,
          }}
        >
          <span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
            <Play style={{ width: 14, height: 14, fill: "currentColor" }} />
            <span>Mulai Unit {String(summary.activeUnit.unitNumber).padStart(2, "0")}</span>
          </span>
          <span style={{ fontSize: 12, opacity: 0.72 }}>Lulus &gt;= {MASTERY_PASSING_SCORE}%</span>
        </button>
      </article>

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
          Semua (46)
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

      {/* Monochrome Sequential Stage Sections */}
      {visibleStages.map((stage) => {
        const stageUnits = MASTERY_UNITS.filter((u) => u.stageId === stage.id);
        const doneInStage = stageUnits.filter((u) => Boolean(masteryMap[u.id]?.passed)).length;
        const gateBattery = getAssessmentBatteryById(stage.gateBatteryId);

        return (
          <section key={stage.id} className="sf" style={{ padding: 16, borderRadius: 24 }}>
            <div
              className="between"
              style={{
                alignItems: "flex-start",
                gap: 10,
                paddingBottom: 12,
                marginBottom: 4,
                borderBottom: "1px solid var(--line)",
              }}
            >
              <div style={{ minWidth: 0, flex: 1 }}>
                <span className="eyebrow" style={{ display: "block" }}>
                  Tahap {stage.order} · {stage.cefrRange} · {doneInStage}/{stageUnits.length} Unit
                </span>
                <h3
                  style={{
                    margin: "4px 0 0",
                    fontSize: 16,
                    fontWeight: 700,
                    lineHeight: 1.25,
                    color: "var(--ink)",
                  }}
                >
                  {stage.title}
                </h3>
                <p
                  className="mut"
                  style={{ margin: "3px 0 0", fontSize: 12, lineHeight: 1.4 }}
                >
                  {stage.subtitle}
                </p>
              </div>

              {gateBattery && onStartAssessmentBattery && (
                <button
                  type="button"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    onStartAssessmentBattery(gateBattery);
                  }}
                  className="chip-pill"
                  style={{
                    minHeight: 36,
                    padding: "0 11px",
                    fontSize: 11.5,
                    flex: "none",
                  }}
                >
                  <Award style={{ width: 13, height: 13 }} />
                  <span>Uji</span>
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
                      opacity: unlocked ? 1 : 0.48,
                      padding: "11px 2px",
                    }}
                    onClick={() => {
                      void triggerSelectionHaptic();
                      onOpenUnit(unit.id);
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
                          ? "color-mix(in srgb, var(--ok) 16%, transparent)"
                          : isCurrent
                            ? "var(--cta)"
                            : "var(--ctrl)",
                        color: passed
                          ? "var(--ok)"
                          : isCurrent
                            ? "var(--ctat)"
                            : "var(--ink)",
                        border: isCurrent ? "1px solid transparent" : "1px solid var(--line)",
                      }}
                    >
                      {passed ? (
                        <CheckCircle2 style={{ width: 17, height: 17 }} />
                      ) : unlocked ? (
                        `U${String(unit.unitNumber).padStart(2, "0")}`
                      ) : (
                        <Lock style={{ width: 14, height: 14 }} />
                      )}
                    </span>

                    <span style={{ flex: 1, minWidth: 0 }}>
                      <b
                        style={{
                          display: "block",
                          fontSize: 13.5,
                          lineHeight: 1.3,
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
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
                      <ArrowRight
                        className="i mut"
                        style={{ width: 16, height: 16, flex: "none" }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
};

interface MasteryUnitDetailViewProps {
  unitId?: string;
  attempts: AttemptRecord[];
  onBack: () => void;
  onStartTopicExercise?: (topic: ExerciseTopicMeta) => void;
  onOpenModule: (moduleId: string) => void;
  onOpenLesson: (trackSlug: string, lessonSlug: string) => void;
  onOpenLabTool: (toolId: string, passageId?: string) => void;
}

/**
 * Full-screen sequential 6-step Unit study screen (replaces cramped bottom sheet).
 */
export const MasteryUnitDetailView: React.FC<MasteryUnitDetailViewProps> = ({
  unitId,
  attempts,
  onBack,
  onStartTopicExercise,
  onOpenModule,
  onOpenLesson,
  onOpenLabTool,
}) => {
  const [refreshTick, setRefreshTick] = useState(0);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const summary = useMemo(() => {
    void refreshTick;
    return getMasterySummary(attempts);
  }, [attempts, refreshTick]);

  const unit: MasteryUnit = useMemo(() => {
    return MASTERY_UNITS.find((u) => u.id === unitId) || summary.activeUnit;
  }, [unitId, summary.activeUnit]);

  const unitProg = summary.map[unit.id];
  const resolvedRefModuleId = resolveModuleId(unit.referenceModuleId);
  const refModule = CURRICULUM_META.find((m) => m.id === resolvedRefModuleId);

  const handleOpenGradedInput = () => {
    void triggerSelectionHaptic();
    markMasteryUnitStep(unit.id, "inputDone");
    setRefreshTick((t) => t + 1);
    onOpenLabTool("graded-reading", unit.gradedInputId);
  };

  const handleOpenOutputTool = () => {
    void triggerSelectionHaptic();
    markMasteryUnitStep(unit.id, "outputDone");
    setRefreshTick((t) => t + 1);
    const toolMap: Record<MasteryUnit["outputTask"]["mode"], string> = {
      writing: "writing-pad",
      speaking: "speaking",
      phonetics: "phonetics",
      listening: "graded-reading",
    };
    onOpenLabTool(toolMap[unit.outputTask.mode], unit.gradedInputId);
  };

  const handleSaveChunks = () => {
    void triggerSelectionHaptic();
    const added = saveUnitChunksToSrs(unit);
    setRefreshTick((t) => t + 1);
    setSavedNotice(
      added > 0
        ? `${added} frasa inti disimpan ke antrean SRS.`
        : "Semua frasa inti unit ini sudah ada di dek SRS.",
    );
  };

  const stepBadgeStyle: React.CSSProperties = {
    width: 24,
    height: 24,
    borderRadius: "50%",
    display: "inline-grid",
    placeItems: "center",
    flex: "none",
    fontSize: 11.5,
    fontWeight: 700,
    background: "var(--cta)",
    color: "var(--ctat)",
  };

  return (
    <div className="space-y-4">
      <StudioTopBar
        onBack={onBack}
        backLabel="Kembali ke Jalur Inti"
        title={`Unit ${String(unit.unitNumber).padStart(2, "0")} · ${unit.cefr}`}
        rightSlot={
          unitProg?.passed ? (
            <span
              style={{
                padding: "0 12px",
                minHeight: 34,
                borderRadius: 999,
                display: "inline-flex",
                alignItems: "center",
                fontSize: 11,
                fontWeight: 700,
                color: "var(--ink)",
              }}
            >
              Lulus
            </span>
          ) : (
            <span
              className="mut"
              style={{
                padding: "0 12px",
                minHeight: 34,
                borderRadius: 999,
                display: "inline-flex",
                alignItems: "center",
                fontSize: 11.5,
                fontWeight: 600,
              }}
            >
              ~{unit.estimatedMinutes}m
            </span>
          )
        }
      />

      {/* Full-Screen Unit Header */}
      <header className="sf" style={{ padding: 18, borderRadius: 24 }}>
        <span className="eyebrow" style={{ display: "block" }}>
          UNIT {String(unit.unitNumber).padStart(2, "0")} · CEFR {unit.cefr}
        </span>
        <h1
          style={{
            margin: "6px 0 8px",
            fontSize: 22,
            fontWeight: 700,
            lineHeight: 1.24,
            letterSpacing: "-0.02em",
            color: "var(--ink)",
          }}
        >
          {unit.title}
        </h1>
        <p className="mut" style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5 }}>
          <strong style={{ color: "var(--ink)" }}>Target:</strong> {unit.canDo}
        </p>
      </header>

      {/* Step 1: Contextual Reading */}
      <section className="sf" style={{ padding: 16, borderRadius: 22 }}>
        <div className="between" style={{ alignItems: "center", gap: 8, marginBottom: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <span style={stepBadgeStyle}>1</span>
            <strong style={{ fontSize: 14, color: "var(--ink)" }}>Input Kontekstual</strong>
          </div>
          {unitProg?.inputDone && (
            <span
              style={{
                fontSize: 11.5,
                fontWeight: 700,
                color: "var(--ok)",
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              <Check style={{ width: 13, height: 13 }} /> Selesai
            </span>
          )}
        </div>
        <p className="mut" style={{ margin: "0 0 12px", fontSize: 12.5, lineHeight: 1.45 }}>
          Baca teks bertingkat terlebih dahulu untuk melihat pola kalimat dalam konteks asli.
        </p>
        <button
          type="button"
          className="cta"
          style={{ marginTop: 0, minHeight: 44, fontSize: 13.5 }}
          onClick={handleOpenGradedInput}
        >
          <BookOpen style={{ width: 15, height: 15 }} />
          <span>Buka Bacaan Bertingkat</span>
        </button>
      </section>

      {/* Step 2: Core Formula & L1 Contrast */}
      <section className="sf" style={{ padding: 16, borderRadius: 22 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 12 }}>
          <span style={stepBadgeStyle}>2</span>
          <strong style={{ fontSize: 14, color: "var(--ink)" }}>Rumus &amp; Pantangan</strong>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div
            style={{
              padding: 12,
              borderRadius: 16,
              background: "var(--ctrl)",
              border: "1px solid var(--line)",
            }}
          >
            <span className="eyebrow" style={{ display: "block", marginBottom: 6 }}>
              Rumus Inti
            </span>
            <FormulaDisplay text={unit.formFocus.formula} interactiveMatrix />
          </div>

          <div>
            <span className="eyebrow" style={{ display: "block", marginBottom: 4 }}>
              Kontras Bahasa Indonesia
            </span>
            <RichMarkdown
              text={unit.formFocus.l1Contrast}
              className="text-[13px] leading-relaxed text-[var(--ink)]"
            />
          </div>

          <div
            style={{
              padding: 12,
              borderRadius: 14,
              background: "var(--ao-error-bg)",
              border: "1px solid var(--ao-error-border)",
            }}
          >
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                color: "var(--bad)",
                display: "block",
                marginBottom: 4,
              }}
            >
              Pantangan Keras
            </span>
            <RichMarkdown
              text={unit.formFocus.forbiddenTrap}
              className="text-[13px] leading-relaxed text-[var(--ink)]"
            />
          </div>

          {unit.formFocus.examples.length > 0 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <span className="eyebrow">Contoh Kalimat</span>
              {unit.formFocus.examples.map((ex, i) => (
                <div
                  key={i}
                  style={{
                    padding: "10px 12px",
                    borderRadius: 12,
                    background: "var(--ctrl)",
                    border: "1px solid var(--line)",
                    fontSize: 13,
                    fontWeight: 600,
                    lineHeight: 1.45,
                    color: "var(--ink)",
                  }}
                >
                  {renderInlineMarkdown(ex)}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Step 3: Lexical Chunks (Audio-Free, Clean Rows) */}
      <section className="sf" style={{ padding: 16, borderRadius: 22 }}>
        <div className="between" style={{ alignItems: "center", gap: 8, marginBottom: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <span style={stepBadgeStyle}>3</span>
            <strong style={{ fontSize: 14, color: "var(--ink)" }}>
              Frasa Inti ({unit.lexicalChunks.length})
            </strong>
          </div>
          <button
            type="button"
            className="chip-pill on"
            style={{ minHeight: 36, padding: "0 12px", fontSize: 11.5 }}
            onClick={handleSaveChunks}
          >
            <BookmarkPlus style={{ width: 13, height: 13 }} />
            <span>Simpan SRS</span>
          </button>
        </div>

        {savedNotice && (
          <p style={{ margin: "0 0 10px", fontSize: 12, fontWeight: 700, color: "var(--ok)" }}>
            {savedNotice}
          </p>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {unit.lexicalChunks.map((chunk) => (
            <div
              key={chunk.id}
              style={{
                padding: "11px 12px",
                borderRadius: 14,
                background: "var(--ctrl)",
                border: "1px solid var(--line)",
              }}
            >
              <strong style={{ display: "block", fontSize: 13.5, color: "var(--ink)" }}>
                {chunk.chunk}
              </strong>
              <span
                className="mut"
                style={{ display: "block", fontSize: 12.5, marginTop: 2, lineHeight: 1.4 }}
              >
                {chunk.meaningId}
              </span>
              <span
                style={{
                  display: "block",
                  fontSize: 12,
                  fontStyle: "italic",
                  marginTop: 4,
                  color: "var(--ink)",
                  opacity: 0.88,
                }}
              >
                &ldquo;{chunk.example}&rdquo;
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Step 4 & 5: Production Drill & Active Output */}
      <section className="sf" style={{ padding: 16, borderRadius: 22 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 12 }}>
          <span style={stepBadgeStyle}>4</span>
          <strong style={{ fontSize: 14, color: "var(--ink)" }}>Latihan &amp; Praktik</strong>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <button
            type="button"
            className="cta"
            style={{ marginTop: 0, minHeight: 46, fontSize: 13.5 }}
            onClick={() => {
              const topic = getExerciseTopicById(unit.exerciseTopicId);
              if (topic && onStartTopicExercise) {
                onStartTopicExercise(topic);
              } else {
                onOpenLabTool("exercises");
              }
            }}
          >
            <span>
              Latihan Produksi (&gt;= {MASTERY_PASSING_SCORE}%)
              {unitProg?.bestScore ? ` · Terbaik ${unitProg.bestScore}%` : ""}
            </span>
            <ArrowRight style={{ width: 15, height: 15 }} />
          </button>

          <button
            type="button"
            className="cta-soft"
            style={{ minHeight: 44, fontSize: 13 }}
            onClick={handleOpenOutputTool}
          >
            {unit.outputTask.mode === "writing" ? (
              <PenTool style={{ width: 14, height: 14 }} />
            ) : unit.outputTask.mode === "listening" ? (
              <BookOpen style={{ width: 14, height: 14 }} />
            ) : (
              <Mic style={{ width: 14, height: 14 }} />
            )}
            <span>{unit.outputTask.ctaLabel}</span>
          </button>
        </div>
      </section>

      {/* Step 5: Reference Deep-Dive */}
      <section className="sf" style={{ padding: 16, borderRadius: 22 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 8 }}>
          <span style={stepBadgeStyle}>5</span>
          <strong style={{ fontSize: 14, color: "var(--ink)" }}>Pendalaman Referensi</strong>
        </div>

        <div className="list">
          <button
            type="button"
            className="it"
            style={{ padding: "11px 2px" }}
            onClick={() => onOpenModule(resolvedRefModuleId)}
          >
            <Layers style={{ width: 16, height: 16, flex: "none" }} className="mut" />
            <span style={{ flex: 1, minWidth: 0 }}>
              <b style={{ display: "block", fontSize: 13.5 }}>
                {refModule?.title || "Modul Referensi Lengkap"}
              </b>
              <small className="mut">
                {refModule?.levelBadge || `${CURRICULUM_META.length} Modul Inti`}
              </small>
            </span>
            <ArrowRight className="i mut" style={{ width: 15, height: 15, flex: "none" }} />
          </button>

          {unit.referenceTrackSlug && unit.referenceLessonSlug && (
            <button
              type="button"
              className="it"
              style={{ padding: "11px 2px" }}
              onClick={() =>
                onOpenLesson(unit.referenceTrackSlug!, unit.referenceLessonSlug!)
              }
            >
              <BookOpen style={{ width: 16, height: 16, flex: "none" }} className="mut" />
              <span style={{ flex: 1, minWidth: 0 }}>
                <b style={{ display: "block", fontSize: 13.5 }}>Materi Jalur Spesialisasi</b>
                <small className="mut">Bacaan teori lengkap &amp; latihan terstruktur</small>
              </span>
              <ArrowRight className="i mut" style={{ width: 15, height: 15, flex: "none" }} />
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
