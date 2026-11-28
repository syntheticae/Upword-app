import React, { useEffect, useMemo, useState } from "react";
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
import { ModulesView } from "../components/studios/ModulesView";
import { TracksView } from "../components/studios/TracksView";
import { LessonView } from "../components/studios/LessonView";
import { PracticeView } from "../components/studios/PracticeView";
import { UPWORD_CURRICULUM } from "../data/upword-curriculum";
import { TRACKS } from "../data/tracks";
import { progressRepository } from "../services/storage";
import { canStartMeteredSession, type DailyQuotaStatus } from "../lib/tierAccess";

export type LearnSubMode = "hub" | "modules" | "tracks" | "lesson" | "doctor" | "ielts";
type FilterPill = "all" | "modules" | "tracks" | "doctor" | "ielts";

interface LearnScreenProps {
  quotaStatus: DailyQuotaStatus;
  subMode: LearnSubMode;
  activeTopicId?: string;
  activeTrackSlug?: string;
  activeLessonSlug?: string;
  onChangeSubMode: (mode: LearnSubMode, opts?: { topicId?: string; trackSlug?: string; lessonSlug?: string }) => void;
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
    return (
      <section className="screen" aria-label="Studio Latihan Upword">
        <div
          className="sf"
          style={{
            padding: "10px 14px",
            marginBottom: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          <button
            type="button"
            onClick={() =>
              subMode === "lesson"
                ? onChangeSubMode("tracks")
                : onChangeSubMode("hub")
            }
            className="row"
            style={{
              gap: 8,
              background: "none",
              border: 0,
              color: "var(--ink)",
              fontWeight: 600,
              fontSize: 13.5,
              cursor: "pointer",
            }}
          >
            <ArrowLeft className="i" style={{ width: 16, height: 16 }} />
            <span>
              {subMode === "lesson" ? "Kembali ke Tracks" : "Kembali ke Latihan"}
            </span>
          </button>
          <span className="mut" style={{ fontSize: 11.5, fontWeight: 600 }}>
            {subMode === "modules"
              ? "40 Modul Inti"
              : subMode === "tracks"
                ? "8 Jalur Spesialisasi"
                : subMode === "lesson"
                  ? "Materi Pelajaran"
                  : subMode === "doctor"
                    ? "Grammar Doctor"
                    : "IELTS Reading"}
          </span>
        </div>

        {subMode === "modules" && <ModulesView initialTopicId={activeTopicId} />}
        {subMode === "tracks" && (
          <TracksView
            onOpenLesson={(trackSlug, lessonSlug) =>
              onChangeSubMode("lesson", { trackSlug, lessonSlug })
            }
          />
        )}
        {subMode === "lesson" && activeTrackSlug && activeLessonSlug && (
          <LessonView
            trackSlug={activeTrackSlug}
            lessonSlug={activeLessonSlug}
            onBack={() => onChangeSubMode("tracks")}
            onSelectLesson={(trackSlug, lessonSlug) =>
              onChangeSubMode("lesson", { trackSlug, lessonSlug })
            }
          />
        )}
        {subMode === "doctor" && <PracticeView initialMode="doctor" />}
        {subMode === "ielts" && <PracticeView initialMode="ielts" />}
      </section>
    );
  }

  const cards = [
    {
      id: "modules",
      pill: "modules" as FilterPill,
      tone: "c-crimson",
      badge: `GRATIS · ${completedTopics}/${UPWORD_CURRICULUM.length} SELESAI`,
      title: "40 Modul Tata Bahasa & Akademis",
      desc: "Fondasi A1 hingga C1: Tenses, Subjunctive, Inversion, Cleft Sentences, Hedging, & Kuis Interaktif.",
      icon: BookOpen,
      onClick: () => onChangeSubMode("modules", { topicId: activeTopicId }),
    },
    {
      id: "tracks",
      pill: "tracks" as FilterPill,
      tone: "c-dune",
      badge: `${TRACKS.length} JALUR SPESIALISASI`,
      title: "Jalur Kurikulum Terstruktur",
      desc: "Rute terarah untuk IELTS Academic, TOEFL iBT, Business English, hingga Academic Writing.",
      icon: Compass,
      onClick: () => onChangeSubMode("tracks"),
    },
    {
      id: "drill",
      pill: "modules" as FilterPill,
      tone: "c-mauve",
      badge: quotaStatus.isPro
        ? "PRO · TANPA BATAS"
        : `TERUKUR · SISA ${quotaStatus.exerciseRemaining ?? 0}/${quotaStatus.exerciseLimit ?? 3}`,
      title: "Drill Soal Cepat Terukur",
      desc: "Set latihan pilihan ganda adaptif dengan timer, pembahasan mendalam, & tangkapan Bank Khilaf.",
      icon: Sparkles,
      locked: !exerciseGate.allowed,
      onClick: handleLaunchDrill,
    },
    {
      id: "doctor",
      pill: "doctor" as FilterPill,
      tone: "c-rose",
      badge: "DIAGNOSIS KALIMAT",
      title: "Grammar Doctor (Bedah Kalimat)",
      desc: "Temukan dan perbaiki cacat gramatika pada kalimat akademis secara presisi.",
      icon: Stethoscope,
      onClick: () => onChangeSubMode("doctor"),
    },
    {
      id: "ielts",
      pill: "ielts" as FilterPill,
      tone: "c-graphite",
      badge: "T/F/NG · HEADINGS",
      title: "IELTS Academic Reading Passages",
      desc: "Latihan wacana ilmiah panjang: True/False/Not Given, Matching Headings, & Summary Completion.",
      icon: FileSearch,
      onClick: () => onChangeSubMode("ielts"),
    },
  ];

  const visibleCards =
    filter === "all" ? cards : cards.filter((c) => c.pill === filter);

  return (
    <section className="screen" aria-label="Latihan dan Kurikulum">
      <div className="between page-actions" style={{ marginBottom: 10 }}>
        <div>
          <p className="mut" style={{ margin: "0 0 2px", fontSize: 13 }}>
            Kurikulum Bahasa Inggris
          </p>
          <h1 className="page-title">Latihan</h1>
        </div>
        <button
          type="button"
          className="glass round"
          onClick={onOpenQuizSetup}
          aria-label="Atur jumlah soal dan waktu drill"
        >
          <Settings2 className="i" />
        </button>
      </div>

      {/* Metered Quota Strip */}
      <div
        className="sf"
        style={{
          padding: "12px 15px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <div style={{ minWidth: 0 }}>
          <strong style={{ display: "block", fontSize: 13.5 }}>
            {quotaStatus.isPro
              ? "Upword Pro · Akses Penuh Tanpa Batas"
              : quotaStatus.isGuest
                ? `Mode Tamu · Sisa ${quotaStatus.exerciseRemaining ?? 0}/1 drill hari ini`
                : `Starter · Sisa ${quotaStatus.exerciseRemaining ?? 0}/${quotaStatus.exerciseLimit ?? 3} drill hari ini`}
          </strong>
          <span className="mut" style={{ fontSize: 12 }}>
            40 Modul, 8 Tracks, Grammar Doctor, &amp; Reading selalu bebas diakses.
          </span>
        </div>
        {!quotaStatus.isPro && (
          <button
            type="button"
            className="cta-soft"
            style={{ width: "auto", padding: "8px 14px", fontSize: 12.5, flex: "none" }}
            onClick={() => onOpenPaywall()}
          >
            Upgrade Pro
          </button>
        )}
      </div>

      {/* Filter Chips */}
      <div className="chips-scroll" role="tablist" aria-label="Filter materi latihan">
        {[
          { id: "all" as FilterPill, label: "Semua" },
          { id: "modules" as FilterPill, label: "40 Modul & Drill" },
          { id: "tracks" as FilterPill, label: "8 Tracks" },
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

      {/* Stacked 5-Gradient Cards */}
      <div style={{ display: "grid", gap: 12, marginTop: 6 }}>
        {visibleCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.id}
              type="button"
              className={`sol ${card.tone} stk`}
              onClick={card.onClick}
              style={{ textAlign: "left", width: "100%", cursor: "pointer" }}
            >
              <div className="between" style={{ alignItems: "center", marginBottom: 14 }}>
                <span className="chip">{card.badge}</span>
                {card.locked ? (
                  <Lock className="i" style={{ width: 17, height: 17 }} />
                ) : (
                  <Icon className="i" style={{ width: 18, height: 18 }} />
                )}
              </div>
              <div
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: "-0.025em",
                  lineHeight: 1.18,
                  marginBottom: 6,
                }}
              >
                {card.title}
              </div>
              <p className="stk-desc" style={{ margin: "0 0 14px", fontSize: 13.5, opacity: 0.9 }}>
                {card.desc}
              </p>
              <div className="row" style={{ gap: 6, fontSize: 13, fontWeight: 700 }}>
                <span>{card.locked ? "Buka dengan Upword Pro" : "Buka Sekarang"}</span>
                <ArrowRight className="i" style={{ width: 15, height: 15 }} />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
