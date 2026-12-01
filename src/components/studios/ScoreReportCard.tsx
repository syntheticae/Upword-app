import React, { useMemo } from "react";
import {
  Award,
  CheckCircle2,
  Clock,
  Filter,
  Printer,
  RotateCcw,
  ShieldCheck,
  Target,
  TrendingUp,
} from "lucide-react";
import { Capacitor } from "@capacitor/core";
import { clsx } from "clsx";

export interface QuestionTypeStat {
  correct: number;
  total: number;
}

export interface ScoreReportSummary {
  examId: string;
  examTitle: string;
  examType: "ielts" | "toefl" | "toefl-itp";
  mode: "timed" | "practice";
  correctCount: number;
  totalCount: number;
  bandOrScore: string;
  cefr: string;
  description?: string;
  ieltsBand?: number;
  band1to6?: number;
  legacyScore120?: number;
  adaptivePath?: "upper" | "lower";
  itpTotal?: number;
  itpLpdpTier?: string;
  sectionBreakdown: Record<string, { correct: number; total: number; scaled?: number }>;
  questionTypeAccuracy: Record<string, QuestionTypeStat>;
  timeTakenSeconds: number;
  avgSecPerQuestion: number;
  targetSecPerQuestion: number;
  completedAt?: string;
}

export interface ScoreReportCardProps {
  report: ScoreReportSummary;
  activeTypeFilter?: string | null;
  onPracticeWeakestType?: (questionTypeLabel: string) => void;
  onClearTypeFilter?: () => void;
  onRestart: () => void;
  onBack?: () => void;
}

interface ReadinessMilestone {
  label: string;
  thresholdLabel: string;
  met: boolean;
}

function getIndonesianReadiness(report: ScoreReportSummary): {
  pct: number;
  summary: string;
  milestones: ReadinessMilestone[];
} {
  if (report.examType === "ielts") {
    const band = report.ieltsBand ?? 0;
    const pct = Math.min(100, Math.round((band / 9) * 100));
    const milestones: ReadinessMilestone[] = [
      { label: "CPNS / BUMN", thresholdLabel: "5.5", met: band >= 5.5 },
      { label: "LPDP S2 DN", thresholdLabel: "6.0", met: band >= 6.0 },
      { label: "LPDP S2 LN", thresholdLabel: "6.5", met: band >= 6.5 },
      { label: "LPDP S3 LN", thresholdLabel: "7.0+", met: band >= 7.0 },
    ];
    const summary =
      band >= 7.0
        ? "Memenuhi ambang umum LPDP S3 Luar Negeri & kampus riset top."
        : band >= 6.5
          ? "Memenuhi ambang umum LPDP S2 Luar Negeri; dorong ke 7.0 untuk S3."
          : band >= 6.0
            ? "Memenuhi ambang umum LPDP S2 Dalam Negeri; fokus naik 0.5 band."
            : band >= 5.5
              ? "Setara ambang awal CPNS/BUMN; perkuat tipe soal terlemah menuju 6.5."
              : "Tahap fondasi akademik; fokus pada akurasi tipe soal inti terlebih dahulu.";
    return { pct, summary, milestones };
  }

  if (report.examType === "toefl-itp") {
    const total = report.itpTotal ?? 310;
    const pct = Math.min(100, Math.max(0, Math.round(((total - 310) / (677 - 310)) * 100)));
    const milestones: ReadinessMilestone[] = [
      { label: "CPNS / BUMN", thresholdLabel: "450", met: total >= 450 },
      { label: "LPDP S2 DN", thresholdLabel: "500", met: total >= 500 },
      { label: "LPDP S3 DN", thresholdLabel: "530", met: total >= 530 },
      { label: "S3 / Beasiswa", thresholdLabel: "550+", met: total >= 550 },
    ];
    const summary =
      report.itpLpdpTier
        ? `Kategori target Indonesia: ${report.itpLpdpTier} (Skor Proyeksi ${total}/677).`
        : `Skor proyeksi ${total}/677 pada skala TOEFL ITP Level 1.`;
    return { pct, summary, milestones };
  }

  // TOEFL iBT 2026
  const band = report.band1to6 ?? 1.0;
  const legacy = report.legacyScore120 ?? 0;
  const pct = Math.min(100, Math.round((band / 6) * 100));
  const milestones: ReadinessMilestone[] = [
    { label: "CPNS / BUMN", thresholdLabel: "3.5 / 61+", met: legacy >= 61 },
    { label: "LPDP S2 DN", thresholdLabel: "4.0 / 72+", met: band >= 4.0 && legacy >= 72 },
    { label: "LPDP S2 LN", thresholdLabel: "4.5 / 80+", met: legacy >= 80 },
    { label: "LPDP S3 LN", thresholdLabel: "5.0 / 95+", met: band >= 5.0 && legacy >= 95 },
  ];
  const summary =
    band >= 5.0
      ? "Kompetitif untuk LPDP S3 Luar Negeri & pascasarjana internasional."
      : legacy >= 80
        ? "Memenuhi kisaran umum LPDP S2 Luar Negeri; targetkan rute Upper >= 5.0."
        : band >= 4.0
          ? "Memenuhi kisaran sarjana/LPDP S2 DN; tingkatkan akurasi Module 1 agar masuk jalur Upper."
          : "Perkuat kosakata akademik, C-Test, dan ketepatan tata kalimat untuk naik ke Band 4.0+.";
  return { pct, summary, milestones };
}

function formatDurationCompact(seconds: number): string {
  const safe = Math.max(0, Math.round(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  if (mins === 0) return `${secs} dtk`;
  return `${mins} mnt ${secs} dtk`;
}

export const ScoreReportCard: React.FC<ScoreReportCardProps> = ({
  report,
  activeTypeFilter,
  onPracticeWeakestType,
  onClearTypeFilter,
  onRestart,
  onBack,
}) => {
  const canPrint = !Capacitor.isNativePlatform() && typeof window !== "undefined";
  const accuracyPct =
    report.totalCount > 0 ? Math.round((report.correctCount / report.totalCount) * 100) : 0;

  const readiness = useMemo(() => getIndonesianReadiness(report), [report]);

  const sortedTypes = useMemo(() => {
    return Object.entries(report.questionTypeAccuracy)
      .filter(([, stat]) => stat.total > 0)
      .map(([label, stat]) => ({
        label,
        correct: stat.correct,
        total: stat.total,
        pct: Math.round((stat.correct / stat.total) * 100),
      }))
      .sort((a, b) => a.pct - b.pct || b.total - a.total);
  }, [report.questionTypeAccuracy]);

  const weakestType = sortedTypes.find((t) => t.pct < 100) ?? sortedTypes[0] ?? null;

  const pacingStatus = useMemo(() => {
    if (report.avgSecPerQuestion <= 0) {
      return {
        label: "Data Waktu Minimal",
        tone: "text-[var(--text-secondary)]",
        note: "Selesaikan lebih banyak soal untuk analisis ritme.",
      };
    }
    if (report.avgSecPerQuestion > report.targetSecPerQuestion * 1.15) {
      return {
        label: "Perlu Percepatan",
        tone: "text-amber-600 dark:text-amber-400",
        note: `Rata-rata ${report.avgSecPerQuestion} dtk/soal melebihi anggaran target ${report.targetSecPerQuestion} dtk/soal.`,
      };
    }
    if (report.avgSecPerQuestion < report.targetSecPerQuestion * 0.45 && accuracyPct < 70) {
      return {
        label: "Terlalu Cepat",
        tone: "text-rose-600 dark:text-rose-400",
        note: `Rata-rata ${report.avgSecPerQuestion} dtk/soal tergolong terburu-buru dengan akurasi ${accuracyPct}%.`,
      };
    }
    return {
      label: "Ritme Optimal",
      tone: "text-emerald-600 dark:text-emerald-400",
      note: `Rata-rata ${report.avgSecPerQuestion} dtk/soal selaras dengan target ${report.targetSecPerQuestion} dtk/soal.`,
    };
  }, [report.avgSecPerQuestion, report.targetSecPerQuestion, accuracyPct]);

  const sectionEntries = Object.entries(report.sectionBreakdown);
  const completedDateLabel = useMemo(() => {
    const dt = report.completedAt ? new Date(report.completedAt) : new Date();
    return Number.isFinite(dt.getTime())
      ? dt.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })
      : "-";
  }, [report.completedAt]);

  const trackLabel =
    report.examType === "ielts"
      ? "IELTS Academic Simulation"
      : report.examType === "toefl-itp"
        ? "TOEFL ITP Level 1 Simulation"
        : "TOEFL iBT 2026 Adaptive Simulation";

  return (
    <section
      aria-label="Laporan Hasil Simulasi"
      className="score-report-printable shrink-0 rounded-3xl apple-card border border-[var(--accent)]/35 p-4 sm:p-5 space-y-4 animate-in fade-in duration-200"
    >
      <style>{`
        @media print {
          body * {
            visibility: hidden !important;
          }
          .score-report-printable,
          .score-report-printable * {
            visibility: visible !important;
          }
          .score-report-printable {
            position: fixed !important;
            inset: 0 !important;
            width: 100% !important;
            height: auto !important;
            overflow: visible !important;
            background: #ffffff !important;
            color: #111111 !important;
            border: 1px solid #d4d4d8 !important;
            border-radius: 12px !important;
            box-shadow: none !important;
            padding: 24px !important;
            z-index: 9999 !important;
          }
          .score-report-printable .print-hide {
            display: none !important;
          }
          .score-report-printable * {
            color: #111111 !important;
            border-color: #d4d4d8 !important;
          }
        }
      `}</style>

      {/* Top TRF Header + Primary Score Readout */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-3.5 border-b border-[var(--line)]">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-[10px] font-bold uppercase tracking-wider">
              <Award className="w-3 h-3" />
              <span>Mini-TRF Report</span>
            </span>
            <span className="text-[11px] font-semibold text-[var(--text-tertiary)]">
              {trackLabel} · {report.mode === "timed" ? "Simulasi CBT" : "Mode Latihan"} · {completedDateLabel}
            </span>
          </div>
          <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)] leading-snug m-0">
            {report.examTitle}
          </h2>
          {report.description && (
            <p className="text-xs text-[var(--text-secondary)] m-0 leading-relaxed">
              {report.description}
            </p>
          )}
        </div>

        {/* Official-Style Score Box */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <div className="px-4 py-2.5 rounded-2xl apple-sub-box border border-[var(--line-strong)] flex items-center gap-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] block">
                {report.examType === "ielts"
                  ? "Estimasi IELTS Band"
                  : report.examType === "toefl-itp"
                    ? "Proyeksi ITP (310-677)"
                    : "Skala 2026 (1.0-6.0)"}
              </span>
              <span className="text-xl sm:text-2xl font-bold tabular-nums text-[var(--text-primary)]">
                {report.examType === "toefl" && typeof report.band1to6 === "number"
                  ? `Band ${report.band1to6.toFixed(1)}`
                  : report.examType === "toefl-itp" && typeof report.itpTotal === "number"
                    ? `${report.itpTotal} / 677`
                    : report.bandOrScore}
              </span>
            </div>

            {report.examType === "toefl" && typeof report.legacyScore120 === "number" && (
              <div className="pl-3 border-l border-[var(--line)]">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] block">
                  Transisi 0-120
                </span>
                <span className="text-base sm:text-lg font-bold tabular-nums text-[var(--text-primary)]">
                  {report.legacyScore120} / 120
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <span className="px-2.5 py-1 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold text-center tabular-nums">
              CEFR {report.cefr}
            </span>
            {report.examType === "toefl" && report.adaptivePath && (
              <span
                className={clsx(
                  "px-2.5 py-0.5 rounded-full text-[10px] font-bold text-center border",
                  report.adaptivePath === "upper"
                    ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300"
                    : "bg-amber-500/15 border-amber-500/40 text-amber-700 dark:text-amber-300",
                )}
              >
                {report.adaptivePath === "upper"
                  ? "Rute: Module 2 Upper"
                  : "Rute: Module 2 Lower"}
              </span>
            )}
            {report.examType === "toefl-itp" && report.itpLpdpTier && (
              <span className="px-2.5 py-0.5 rounded-full apple-sub-box text-[10px] font-bold text-center text-[var(--text-primary)]">
                {report.itpLpdpTier}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main 3-Column Analytics Grid: Indonesian Readiness + Weakness Radar + Pacing */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
        {/* 1. Indonesian Target-Readiness Bar */}
        <div className="rounded-2xl apple-sub-box p-3.5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] inline-flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5" />
              <span>Kesiapan Target Indonesia</span>
            </span>
            <span className="text-xs font-bold tabular-nums text-[var(--text-primary)]">
              {report.correctCount}/{report.totalCount} ({accuracyPct}%)
            </span>
          </div>

          <div className="h-2 rounded-full bg-[var(--line)] overflow-hidden">
            <div
              className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
              style={{ width: `${Math.max(4, readiness.pct)}%` }}
            />
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {readiness.milestones.map((m) => (
              <div
                key={m.label}
                className={clsx(
                  "px-2 py-1.5 rounded-xl border text-[11px] flex items-center justify-between gap-1",
                  m.met
                    ? "bg-emerald-500/12 border-emerald-500/35 text-emerald-700 dark:text-emerald-300 font-semibold"
                    : "border-[var(--line)] text-[var(--text-tertiary)]",
                )}
              >
                <span className="truncate">{m.label}</span>
                <span className="tabular-nums shrink-0 inline-flex items-center gap-0.5">
                  {m.met && <CheckCircle2 className="w-3 h-3" />}
                  {m.thresholdLabel}
                </span>
              </div>
            ))}
          </div>

          <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed m-0">
            {readiness.summary}
          </p>
        </div>

        {/* 2. Question-Type Weakness Radar */}
        <div className="rounded-2xl apple-sub-box p-3.5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] inline-flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Radar Tipe Soal</span>
            </span>
            {activeTypeFilter && onClearTypeFilter && (
              <button
                type="button"
                onClick={onClearTypeFilter}
                className="print-hide text-[11px] font-bold text-[var(--accent)] underline cursor-pointer"
              >
                Tampilkan Semua
              </button>
            )}
          </div>

          {sortedTypes.length > 0 ? (
            <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
              {sortedTypes.map((item) => (
                <div key={item.label} className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-[var(--text-primary)] truncate">
                      {item.label}
                    </span>
                    <span className="tabular-nums text-[var(--text-secondary)] shrink-0">
                      {item.correct}/{item.total} ({item.pct}%)
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[var(--line)] overflow-hidden">
                    <div
                      className={clsx(
                        "h-full rounded-full transition-all duration-300",
                        item.pct >= 80
                          ? "bg-emerald-500"
                          : item.pct >= 50
                            ? "bg-amber-500"
                            : "bg-rose-500",
                      )}
                      style={{ width: `${Math.max(4, item.pct)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[var(--text-tertiary)] m-0">
              Belum ada pengelompokan tipe soal.
            </p>
          )}

          {weakestType && onPracticeWeakestType && (
            <button
              type="button"
              onClick={() => onPracticeWeakestType(weakestType.label)}
              className={clsx(
                "print-hide w-full min-h-[44px] px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition cursor-pointer tactile-btn",
                activeTypeFilter === weakestType.label
                  ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40"
                  : "bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90",
              )}
            >
              <Filter className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                {activeTypeFilter === weakestType.label
                  ? `Meninjau: ${weakestType.label}`
                  : `Latih Tipe Terlemah: ${weakestType.label}`}
              </span>
            </button>
          )}
        </div>

        {/* 3. Pacing Analytics & Section Breakdown */}
        <div className="rounded-2xl apple-sub-box p-3.5 space-y-2.5 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>Analisis Ritme &amp; Bagian</span>
              </span>
              <span className={clsx("text-[11px] font-bold", pacingStatus.tone)}>
                {pacingStatus.label}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl border border-[var(--line)] px-2.5 py-1.5">
                <span className="text-[10px] uppercase tracking-wider text-[var(--text-tertiary)] block font-bold">
                  Rata-rata / Soal
                </span>
                <span className="text-sm font-bold tabular-nums text-[var(--text-primary)]">
                  {report.avgSecPerQuestion} dtk
                </span>
                <span className="text-[10px] text-[var(--text-tertiary)] ml-1">
                  / {report.targetSecPerQuestion} dtk
                </span>
              </div>
              <div className="rounded-xl border border-[var(--line)] px-2.5 py-1.5">
                <span className="text-[10px] uppercase tracking-wider text-[var(--text-tertiary)] block font-bold">
                  Total Durasi
                </span>
                <span className="text-sm font-bold tabular-nums text-[var(--text-primary)]">
                  {formatDurationCompact(report.timeTakenSeconds)}
                </span>
              </div>
            </div>

            <p className="text-[11px] text-[var(--text-secondary)] m-0 leading-snug">
              {pacingStatus.note}
            </p>
          </div>

          {sectionEntries.length > 0 && (
            <div className="pt-2 border-t border-[var(--line)] flex flex-wrap gap-1.5">
              {sectionEntries.map(([secName, stat]) => (
                <span
                  key={secName}
                  className="px-2 py-0.5 rounded-lg border border-[var(--line)] text-[10.5px] font-semibold text-[var(--text-secondary)] tabular-nums"
                >
                  {secName}: {stat.correct}/{stat.total}
                  {typeof stat.scaled === "number" ? ` (Skala ${stat.scaled})` : ""}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer Actions + Independent Non-Affiliation Disclaimer */}
      <div className="pt-3 border-t border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-[10.5px] text-[var(--text-tertiary)] leading-snug m-0 inline-flex items-start gap-1.5 max-w-2xl">
          <ShieldCheck className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <span>
            Laporan simulasi independen oleh Syntheticae Studio (Upword). Tidak berafiliasi dengan atau disahkan oleh British Council, IDP, Cambridge University Press &amp; Assessment, maupun ETS.
          </span>
        </p>

        <div className="print-hide flex flex-wrap items-center gap-2 shrink-0">
          {canPrint && (
            <button
              type="button"
              onClick={() => {
                if (typeof window.print === "function") window.print();
              }}
              className="min-h-[44px] px-3.5 rounded-full apple-sub-box border border-[var(--line-strong)] text-xs font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer hover:opacity-85 tactile-btn"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak / Simpan PDF</span>
            </button>
          )}
          <button
            type="button"
            onClick={onRestart}
            className="min-h-[44px] px-4 rounded-full apple-sub-box text-xs font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer hover:opacity-85 tactile-btn"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Ulangi</span>
          </button>
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="min-h-[44px] px-4 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold cursor-pointer hover:opacity-90 tactile-btn"
            >
              Kembali ke Ujian
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
