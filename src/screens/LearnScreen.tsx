import React, { Suspense, useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  FileSearch,
  Lock,
  Settings2,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { CURRICULUM_MODULE_COUNT, TRACK_COUNT } from "../data/curriculumMeta";
import { progressRepository } from "../services/storage";
import { canStartMeteredSession, type DailyQuotaStatus } from "../lib/tierAccess";
import type { AttemptRecord } from "../types";

const ModulesView = React.lazy(() =>
  import("../components/studios/ModulesView").then((m) => ({ default: m.ModulesView })),
);
const TracksView = React.lazy(() =>
  import("../components/studios/TracksView").then((m) => ({ default: m.TracksView })),
);
const LessonView = React.lazy(() =>
  import("../components/studios/LessonView").then((m) => ({ default: m.LessonView })),
);
const PracticeView = React.lazy(() =>
  import("../components/studios/PracticeView").then((m) => ({ default: m.PracticeView })),
);

export type LearnSubMode = "hub" | "modules" | "tracks" | "lesson" | "doctor" | "ielts";
type FilterPill = "all" | "modules" | "tracks" | "drill" | "doctor" | "ielts";

interface LearnScreenProps {
  quotaStatus: DailyQuotaStatus;
  subMode: LearnSubMode;
  activeTopicId?: string;
  activeTrackSlug?: string;
  activeLessonSlug?: string;
  onChangeSubMode: (
    mode: LearnSubMode,
    opts?: { topicId?: string; trackSlug?: string; lessonSlug?: string },
  ) => void;
  onRecordAttempt?: (attempt: Omit<AttemptRecord, "id" | "created_at">) => void;
  onStartQuickDrill: () => void;
  onOpenQuizSetup: () => void;
  onOpenPaywall: (reason?: string) => void;
  onOpenAuth: () => void;
}

export const LearnScreen: React.FC<LearnScreenProps> = ({
  quotaStatus,
  subMode,
  activeTopicId,
  activeTrackSlug,
  activeLessonSlug,
  onChangeSubMode,
  onRecordAttempt,
  onStartQuickDrill,
  onOpenQuizSetup,
  onOpenPaywall,
  onOpenAuth,
}) => {
  const [filter, setFilter] = useState<FilterPill>("all");
  const [completedTopics, setCompletedTopics] = useState<number>(0);

  useEffect(() => {
    progressRepository.getProgress().then((p) => {
      setCompletedTopics((p.completedTopics || []).length);
    });
  }, [subMode]);

  const exerciseGate = useMemo(
    () => canStartMeteredSession(quotaStatus, "exercise"),
    [quotaStatus],
  );

  const handleLaunchDrill = () => {
    if (!exerciseGate.allowed) {
      if (quotaStatus.isGuest) {
        onOpenAuth();
      } else {
        onOpenPaywall(exerciseGate.reason);
      }
      return;
    }
    onStartQuickDrill();
  };

  if (subMode !== "hub") {
    const subTitle =
      subMode === "modules"
        ? "40 Modul Inti"
        : subMode === "tracks"
          ? "8 Jalur Spesialisasi"
          : subMode === "lesson"
            ? "Materi Pelajaran"
            : subMode === "doctor"
              ? "Grammar Doctor"
              : "IELTS Reading";

    const isFullScreen = subMode === "lesson";

    return (
      <section className={isFullScreen ? "screen screen-full" : "screen"} aria-label="Studio Latihan Upword">
        <div className="qtop" style={{ marginBottom: 14 }}>
          <button
            type="button"
            className="glass round"
            onClick={() =>
              subMode === "lesson"
                ? onChangeSubMode("tracks")
                : onChangeSubMode("hub")
            }
            aria-label={subMode === "lesson" ? "Kembali ke Tracks" : "Kembali ke Latihan"}
          >
            <ArrowLeft className="i" />
          </button>
          <span className="glass pill">
            <b className="dot" />
            <span>{subTitle}</span>
          </span>
          <span style={{ width: 44 }} />
        </div>

        <Suspense
          fallback={
            <div className="sf sol" style={{ padding: 24, textAlign: "center" }}>
              <span className="mut" style={{ fontSize: 13 }}>
                Memuat {subTitle}...
              </span>
            </div>
          }
        >
          {subMode === "modules" && (
            <ModulesView initialTopicId={activeTopicId} onRecordAttempt={onRecordAttempt} />
          )}
          {subMode === "tracks" && (
            <TracksView
              initialTrackSlug={activeTrackSlug}
              onOpenLesson={(trackSlug, lessonSlug) =>
                onChangeSubMode("lesson", { trackSlug, lessonSlug })
              }
            />
          )}
          {subMode === "lesson" && activeTrackSlug && activeLessonSlug && (
            <LessonView
              trackSlug={activeTrackSlug}
              lessonSlug={activeLessonSlug}
              hideTopBack
              onBack={() => onChangeSubMode("tracks")}
              onRecordAttempt={onRecordAttempt}
              onSelectLesson={(trackSlug, lessonSlug) =>
                onChangeSubMode("lesson", { trackSlug, lessonSlug })
              }
            />
          )}
          {subMode === "doctor" && (
            <PracticeView
              initialMode="doctor"
              onRecordAttempt={onRecordAttempt}
              onCheckQuota={() => {
                if (!exerciseGate.allowed) {
                  if (quotaStatus.isGuest) onOpenAuth();
                  else onOpenPaywall(exerciseGate.reason);
                  return false;
                }
                return true;
              }}
            />
          )}
          {subMode === "ielts" && (
            <PracticeView
              initialMode="ielts"
              onRecordAttempt={onRecordAttempt}
              onCheckQuota={() => {
                if (!exerciseGate.allowed) {
                  if (quotaStatus.isGuest) onOpenAuth();
                  else onOpenPaywall(exerciseGate.reason);
                  return false;
                }
                return true;
              }}
            />
          )}
        </Suspense>
      </section>
    );
  }

  const modulePct = Math.round(
    (completedTopics / Math.max(1, CURRICULUM_MODULE_COUNT)) * 100,
  );

  const cards = [
    {
      id: "modules",
      pill: "modules" as FilterPill,
      tone: "c-crimson",
      statusText: `${modulePct}%`,
      tags: ["Gratis", `${completedTopics}/${CURRICULUM_MODULE_COUNT} Modul`, "A1 - C1"],
      title: "40 Modul Tata Bahasa & Akademis",
      desc: "Fondasi A1 hingga C1: Tenses, Subjunctive, Inversion, Cleft Sentences, Hedging, audio contoh, & kuis interaktif.",
      icon: BookOpen,
      locked: false,
      onClick: () => onChangeSubMode("modules", { topicId: activeTopicId }),
    },
    {
      id: "tracks",
      pill: "tracks" as FilterPill,
      tone: "c-dune",
      statusText: `${TRACK_COUNT} Jalur`,
      tags: ["Terstruktur", "IELTS & TOEFL", "Speaking & Writing"],
      title: "8 Jalur Spesialisasi Terarah",
      desc: "Rute terpadu dari Basic Fundamentals hingga kesiapan penuh IELTS Academic, TOEFL iBT, dan Academic Writing.",
      icon: Compass,
      locked: false,
      onClick: () => onChangeSubMode("tracks"),
    },
    {
      id: "drill",
      pill: "drill" as FilterPill,
      tone: "c-mauve",
      statusText: quotaStatus.isPro
        ? "Pro"
        : `${quotaStatus.exerciseRemaining ?? 0}/${quotaStatus.exerciseLimit ?? 3}`,
      tags: ["Pelatih Instan", "Audio US/UK", "Bank Khilaf"],
      title: "Drill Soal Cepat Adaptif",
      desc: "Set latihan pilihan ganda dengan mode Pelatih Instan, pembahasan rumus langsung, dan pengucapan audio.",
      icon: Sparkles,
      locked: !exerciseGate.allowed,
      onClick: handleLaunchDrill,
    },
    {
      id: "doctor",
      pill: "doctor" as FilterPill,
      tone: "c-rose",
      statusText: "Bebas",
      tags: ["Diagnosis Kalimat", "Bedah Kesalahan"],
      title: "Grammar Doctor (Bedah Kalimat)",
      desc: "Temukan dan perbaiki cacat gramatika pada kalimat akademis secara presisi dengan alasan linguistik jelas.",
      icon: Stethoscope,
      locked: false,
      onClick: () => onChangeSubMode("doctor"),
    },
    {
      id: "ielts",
      pill: "ielts" as FilterPill,
      tone: "c-graphite",
      statusText: "Band 8+",
      tags: ["T/F/NG", "Matching Headings", "Academic"],
      title: "IELTS Academic Reading Passages",
      desc: "Latihan wacana ilmiah panjang: True/False/Not Given, Matching Headings, & Summary Completion.",
      icon: FileSearch,
      locked: false,
      onClick: () => onChangeSubMode("ielts"),
    },
  ];

  const visibleCards =
    filter === "all" ? cards : cards.filter((c) => c.pill === filter);

  return (
    <section className="screen" aria-label="Latihan dan Kurikulum">
      <div className="between page-actions">
        <h1 className="page-title">Latihan</h1>
        <button
          type="button"
          className="glass round"
          onClick={onOpenQuizSetup}
          aria-label="Atur jumlah soal dan waktu drill"
        >
          <Settings2 className="i" />
        </button>
      </div>

      {/* Horizontal Filter Chips */}
      <div className="chips-scroll" role="tablist" aria-label="Filter materi latihan">
        {[
          { id: "all" as FilterPill, label: `Semua (${cards.length})` },
          { id: "modules" as FilterPill, label: "40 Modul Inti" },
          { id: "tracks" as FilterPill, label: "8 Jalur Tracks" },
          { id: "drill" as FilterPill, label: "Drill Adaptif" },
          { id: "doctor" as FilterPill, label: "Grammar Doctor" },
          { id: "ielts" as FilterPill, label: "IELTS Reading" },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={filter === item.id}
            className={`chip-pill${filter === item.id ? " on" : ""}`}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Metered Quota Strip (.quota-strip) */}
      {!quotaStatus.isPro && (
        <div className="quota-strip" role="region" aria-label="Kuota latihan harian">
          <div className="quota-strip__info">
            <span className="quota-strip__title">
              {quotaStatus.isGuest
                ? `Mode Tamu · Sisa ${quotaStatus.exerciseRemaining ?? 0}/1 drill hari ini`
                : `Starter · Sisa ${quotaStatus.exerciseRemaining ?? 0}/${quotaStatus.exerciseLimit ?? 3} drill hari ini`}
            </span>
            <span className="quota-strip__sub">
              40 Modul, 8 Tracks, Grammar Doctor, &amp; Reading selalu bebas diakses.
            </span>
          </div>
          <button
            type="button"
            className="quota-strip__btn"
            onClick={() => (quotaStatus.isGuest ? onOpenAuth() : onOpenPaywall())}
          >
            {quotaStatus.isGuest ? "Masuk Akun" : "Tabel Paket"}
          </button>
        </div>
      )}

      {/* Apple Wallet Stacked Card Deck (.sol.stk in block flow) */}
      <div style={{ marginTop: 6 }}>
        {visibleCards.map((card) => (
          <button
            key={card.id}
            type="button"
            className={`sol stk ${card.tone}`}
            onClick={card.onClick}
          >
            <div className="between" style={{ alignItems: "flex-start" }}>
              <span className="tc" style={{ fontSize: 23 }}>
                {card.title}
              </span>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  fontVariantNumeric: "tabular-nums",
                  flex: "none",
                  marginLeft: 10,
                }}
              >
                {card.locked ? <Lock className="i" style={{ width: 15, height: 15 }} /> : card.statusText}
              </span>
            </div>

            <p
              className="mut stk-desc"
              style={{ fontSize: 13, margin: "8px 0 0", lineHeight: 1.42 }}
            >
              {card.desc}
            </p>

            <div
              className="row"
              style={{ gap: 8, marginTop: 16, flexWrap: "wrap", alignItems: "center" }}
            >
              {card.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
              <span className="go" aria-hidden="true">
                <ArrowRight className="i" />
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
