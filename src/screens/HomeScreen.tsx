import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  Flame,
  Layers,
  PenTool,
  Search,
  Settings2,
  Sparkles,
  Zap,
} from "lucide-react";
import { UPWORD_CURRICULUM } from "../data/upword-curriculum";
import { TRACKS } from "../data/tracks";
import { progressRepository } from "../services/storage";
import { UPWORD_STORAGE_KEYS } from "../lib/sessionCleanup";
import { toLocalISO, studyMinutes } from "../lib/widgetSnapshot";
import type {
  AttemptRecord,
  ExamPlan,
  ProfileRecord,
  SmartDailyMission,
  ThemeMode,
} from "../types";
import "./homeCards.css";

interface HomeScreenProps {
  profile: ProfileRecord;
  isGuest: boolean;
  theme: ThemeMode;
  tierLabel: string;
  examPlan: ExamPlan;
  attempts: AttemptRecord[];
  missions: SmartDailyMission[];
  onToggleMissionDone: (missionId: SmartDailyMission["id"]) => void;
  onTriggerMission: (mission: SmartDailyMission) => void;
  onToggleTheme: () => void;
  onOpenProfile: () => void;
  onOpenSearch: () => void;
  onOpenTargetSettings: () => void;
  onStartDailySprint: () => void;
  onOpenModules: (topicId?: string) => void;
  onOpenLesson: (trackSlug: string, lessonSlug: string) => void;
  onOpenLabTool: (toolId: "flashcards" | "writing-pad") => void;
  onOpenProgresSegment: (segment: "rencana" | "khilaf" | "statistik") => void;
}

function getGreetingText(hour: number): string {
  if (hour >= 4 && hour < 11) return "Selamat pagi,";
  if (hour >= 11 && hour < 15) return "Selamat siang,";
  if (hour >= 15 && hour < 19) return "Selamat sore,";
  return "Selamat malam,";
}

function formatShortDate(iso: string): string {
  const dt = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(dt.getTime())) return iso;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
  }).format(dt);
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  profile,
  isGuest,
  theme,
  tierLabel,
  examPlan,
  attempts,
  missions,
  onToggleMissionDone,
  onTriggerMission,
  onToggleTheme,
  onOpenProfile,
  onOpenSearch,
  onOpenTargetSettings,
  onStartDailySprint,
  onOpenModules,
  onOpenLesson,
  onOpenLabTool,
  onOpenProgresSegment,
}) => {
  const [completedTopicsCount, setCompletedTopicsCount] = useState(0);
  const [nextIncompleteTopicId, setNextIncompleteTopicId] = useState<string>(
    UPWORD_CURRICULUM[0]?.id || "modul-00a-alphabet-phonetics",
  );
  const [mistakeCount, setMistakeCount] = useState(0);
  const [dueWordsCount, setDueWordsCount] = useState(0);

  useEffect(() => {
    let active = true;
    progressRepository.getProgress().then((progress) => {
      if (!active) return;
      const doneSet = new Set(progress.completedTopics || []);
      setCompletedTopicsCount(doneSet.size);
      const nextMod =
        UPWORD_CURRICULUM.find((m) => !doneSet.has(m.id)) || UPWORD_CURRICULUM[0];
      if (nextMod) setNextIncompleteTopicId(nextMod.id);
      setMistakeCount(
        (progress.vaultItems || []).filter((v) => v.sourceType !== "flashcard").length,
      );
    });

    try {
      const raw = localStorage.getItem(UPWORD_STORAGE_KEYS.srsDeck);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, { nextReviewDate?: number }>;
        const nowMs = Date.now();
        const due = Object.values(parsed).filter(
          (w) => !w.nextReviewDate || w.nextReviewDate <= nowMs,
        ).length;
        setDueWordsCount(due);
      }
    } catch {
      setDueWordsCount(0);
    }

    return () => {
      active = false;
    };
  }, [attempts.length]);

  const now = new Date();
  const todayISO = toLocalISO(now);
  const firstName = useMemo(() => {
    if (isGuest) return "Tamu";
    const full = (profile.name || profile.email || "Pembelajar").trim();
    return full.split(/[\s@]+/)[0] || "Pembelajar";
  }, [isGuest, profile.name, profile.email]);

  const countdown = useMemo(() => {
    const startMs = new Date(`${examPlan.examStartDate}T00:00:00`).getTime();
    const examMs = new Date(`${examPlan.examDate}T00:00:00`).getTime();
    const todayMs = new Date(`${todayISO}T00:00:00`).getTime();

    const safeExamMs = Number.isFinite(examMs) ? examMs : todayMs + 45 * 86400000;
    const safeStartMs = Number.isFinite(startMs) ? startMs : todayMs;
    const daysLeft = Math.max(0, Math.ceil((safeExamMs - todayMs) / 86400000));
    const span = Math.max(86400000, safeExamMs - safeStartMs);
    const progressPct = Math.min(
      100,
      Math.max(4, Math.round(((todayMs - safeStartMs) / span) * 100)),
    );

    return {
      daysLeft,
      progressPct,
      startLabel: formatShortDate(examPlan.examStartDate),
      examLabel: `Target ${formatShortDate(examPlan.examDate)}`,
    };
  }, [examPlan.examDate, examPlan.examStartDate, todayISO]);

  const stats = useMemo(() => {
    const weekAgo = Date.now() - 7 * 86400000;
    const weeklySessions = attempts.filter(
      (a) => new Date(a.created_at).getTime() >= weekAgo,
    );
    const avgAccuracy = attempts.length
      ? Math.round(
          attempts.reduce((sum, a) => sum + (Number(a.score) || 0), 0) /
            attempts.length,
        )
      : 0;
    const todayAttempts = attempts.filter((a) => {
      const d = new Date(a.created_at);
      return Number.isFinite(d.getTime()) && toLocalISO(d) === todayISO;
    });
    const todaySecs = todayAttempts.reduce(
      (s, a) => s + Math.max(0, Number(a.time_taken_seconds) || 0),
      0,
    );
    return {
      avgAccuracy,
      weeklySessions: weeklySessions.length,
      todayMinutes: studyMinutes(todaySecs, todayAttempts.length),
    };
  }, [attempts, todayISO]);

  const nextModule = useMemo(
    () =>
      UPWORD_CURRICULUM.find((m) => m.id === nextIncompleteTopicId) ||
      UPWORD_CURRICULUM[0],
    [nextIncompleteTopicId],
  );

  const featuredLesson = useMemo(() => {
    const isToefl = profile.englishGoal.toLowerCase().includes("toefl");
    const targetTrack =
      TRACKS.find((t) =>
        isToefl ? t.slug === "toefl-prep" : t.slug === "ielts-prep",
      ) || TRACKS[0];
    const lesson = targetTrack.lessons[0];
    return { track: targetTrack, lesson };
  }, [profile.englishGoal]);

  const ringCirc = 226.2;
  const ringOffset = Math.min(218, ringCirc * (1 - stats.avgAccuracy / 100)).toFixed(1);
  const doneMissions = missions.filter((m) => m.done).length;

  return (
    <section className="screen" id="home" aria-label="Beranda Upword">
      {/* Top Bar */}
      <div className="between" style={{ alignItems: "center", marginBottom: 16, gap: 10 }}>
        <div className="row" style={{ gap: 10, minWidth: 0, flex: 1 }}>
          <button
            type="button"
            className="glass round"
            onClick={onOpenProfile}
            aria-label="Buka profil"
            style={{ overflow: "hidden" }}
          >
            {!isGuest && profile.avatar_url ? (
              <img
                src={profile.avatar_url}
                alt=""
                style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }}
              />
            ) : (
              <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="8" r="3.5" />
                <path d="M5 20c1-4 4-5.5 7-5.5s6 1.5 7 5.5" />
              </svg>
            )}
          </button>

          <div style={{ minWidth: 0, flex: 1 }}>
            <p
              style={{
                fontSize: 19.5,
                fontWeight: 600,
                letterSpacing: "-0.03em",
                lineHeight: 1.15,
                margin: 0,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              <span className="mut" style={{ fontWeight: 500 }}>
                {getGreetingText(now.getHours())}
              </span>{" "}
              {firstName}
            </p>
            <span className="mut" style={{ fontSize: 11.5, fontWeight: 600 }}>
              {tierLabel} · {profile.cefrLevel || "B1"}
            </span>
          </div>
        </div>

        <div className="row" style={{ gap: 8 }}>
          <button
            type="button"
            className="glass round"
            onClick={onOpenSearch}
            aria-label="Cari materi dan matriks"
          >
            <Search className="i" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="glass round"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Ganti ke tema terang" : "Ganti ke tema gelap"}
          >
            <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="8" />
              <path d="M12 4a8 8 0 0 0 0 16z" fill="currentColor" />
            </svg>
          </button>
        </div>
      </div>

      {/* Hero Countdown Card (.c-crimson) */}
      <div className="sol c-crimson hc">
        <div className="between" style={{ alignItems: "center", gap: 8 }}>
          <span className="chip">
            {profile.englishGoal || "IELTS Academic"} · Target {profile.targetBand || "Band 7.5"}
          </span>
          <button
            type="button"
            onClick={onOpenTargetSettings}
            aria-label="Atur target ujian"
            style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.16)",
              border: "1px solid rgba(255,255,255,0.22)",
              color: "#ffffff",
              display: "grid",
              placeItems: "center",
            }}
          >
            <Settings2 className="i" style={{ width: 15, height: 15 }} />
          </button>
        </div>

        <div style={{ marginTop: 14 }}>
          <div className="row" style={{ alignItems: "flex-end", gap: 12 }}>
            <div className="big">{countdown.daysLeft}</div>
            <p style={{ fontSize: 16, lineHeight: 1.22, paddingBottom: 6, margin: 0 }}>
              hari menuju
              <br />
              <em
                style={{
                  fontFamily: "var(--font-serif-editorial)",
                  fontStyle: "italic",
                  fontSize: 20,
                }}
              >
                peak fluency
              </em>
            </p>
          </div>

          <div className="row" style={{ gap: 8, marginTop: 14, flexWrap: "wrap" }}>
            <span className="chip">Akurasi {stats.avgAccuracy}%</span>
            <span className="chip">
              Modul {completedTopicsCount}/{UPWORD_CURRICULUM.length}
            </span>
            <span className="chip">{stats.weeklySessions} sesi pekan ini</span>
          </div>

          <div className="hair" style={{ marginTop: 14 }}>
            <i style={{ width: `${countdown.progressPct}%` }} />
          </div>
          <div className="between" style={{ fontSize: 11.5, marginTop: 6, opacity: 0.85 }}>
            <span>{countdown.startLabel}</span>
            <span>{countdown.examLabel}</span>
          </div>

          <button
            type="button"
            onClick={() => onOpenModules(nextIncompleteTopicId)}
            style={{
              marginTop: 16,
              width: "100%",
              padding: "13px 16px",
              borderRadius: 14,
              border: 0,
              background: "#ffffff",
              color: "#0b0b0d",
              fontSize: 14.5,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              cursor: "pointer",
            }}
          >
            <span>Mulai Belajar Hari Ini</span>
            <ArrowRight className="i" style={{ width: 17, height: 17 }} />
          </button>
        </div>
      </div>

      {/* Quick Start 2-Col Bento */}
      <div className="bento" style={{ marginTop: 12 }}>
        <button
          type="button"
          className="sf bc home-action"
          onClick={onStartDailySprint}
          style={{ textAlign: "left" }}
        >
          <span className="between home-card-top">
            <span className="home-card-icon home-trophy">
              <Flame className="i" aria-hidden="true" />
            </span>
            <span className="mut" style={{ fontSize: 11.5, fontWeight: 700 }}>
              GRATIS
            </span>
          </span>
          <div style={{ marginTop: 10 }}>
            <strong style={{ display: "block", fontSize: 15.5, fontWeight: 700 }}>
              Sprint 5 Soal Kilat
            </strong>
            <small className="mut" style={{ fontSize: 12.5 }}>
              Pemanasan grammar &amp; struktur 3 menit
            </small>
          </div>
        </button>

        <button
          type="button"
          className="sol c-rose bc home-action"
          onClick={() => onOpenLabTool("flashcards")}
          style={{ textAlign: "left" }}
        >
          <span className="between home-card-top">
            <span className="home-card-icon home-cv-icon">
              <Layers className="i" aria-hidden="true" />
            </span>
            <span className="chip">SRS</span>
          </span>
          <div style={{ marginTop: 10 }}>
            <strong style={{ display: "block", fontSize: 15.5, fontWeight: 700 }}>
              Oxford 3000 SRS
            </strong>
            <small style={{ fontSize: 12.5, opacity: 0.88 }}>
              {dueWordsCount > 0 ? `${dueWordsCount} kata siap diulang` : "Kartu memori Leitner"}
            </small>
          </div>
        </button>
      </div>

      {/* Primary Curriculum Continuation Card (.c-dune) */}
      <div className="home-preparation-grid">
        <button
          type="button"
          className="sol c-dune home-next-study home-action"
          onClick={() => onOpenModules(nextModule.id)}
        >
          <span className="between home-card-top">
            <span className="home-card-icon home-plan-icon">
              <Zap className="i" aria-hidden="true" />
            </span>
            <span className="chip">
              Modul {nextModule.moduleNumber} · {nextModule.levelBadge}
            </span>
          </span>
          <span className="home-next-copy">
            <strong>{nextModule.title}</strong>
            <small>
              {nextModule.stageName} · {nextModule.subtitle}
            </small>
          </span>
          <span className="home-card-cta">
            Lanjutkan Kurikulum ({completedTopicsCount}/{UPWORD_CURRICULUM.length}){" "}
            <ArrowRight className="i" aria-hidden="true" />
          </span>
        </button>

        {/* Shortcut 1: Writing Pad (.c-graphite) */}
        <button
          type="button"
          className="sol c-graphite bc home-action"
          onClick={() => onOpenLabTool("writing-pad")}
          style={{ textAlign: "left" }}
        >
          <span className="between home-card-top">
            <span className="home-card-icon home-trend-icon">
              <PenTool className="i" aria-hidden="true" />
            </span>
            <ArrowRight className="i" aria-hidden="true" />
          </span>
          <div style={{ marginTop: 8 }}>
            <strong style={{ display: "block", fontSize: 15, fontWeight: 700 }}>
              Writing Pad
            </strong>
            <small style={{ fontSize: 12.2, opacity: 0.84 }}>
              Linter esai &amp; rubrik PEEL
            </small>
          </div>
        </button>

        {/* Shortcut 2: Bank Khilaf (.c-mauve) */}
        <button
          type="button"
          className="sol c-mauve bc home-action"
          onClick={() => onOpenProgresSegment("khilaf")}
          style={{ textAlign: "left" }}
        >
          <span className="between home-card-top">
            <span className="home-card-icon home-cv-icon">
              <Sparkles className="i" aria-hidden="true" />
            </span>
            <ArrowRight className="i" aria-hidden="true" />
          </span>
          <div style={{ marginTop: 8 }}>
            <strong style={{ display: "block", fontSize: 15, fontWeight: 700 }}>
              Bank Khilaf
            </strong>
            <small style={{ fontSize: 12.2, opacity: 0.86 }}>
              {mistakeCount > 0 ? `${mistakeCount} catatan evaluasi` : "Tinjau pola kesalahan"}
            </small>
          </div>
        </button>
      </div>

      {/* Editorial Readiness & Featured Lesson */}
      <div className="bento" style={{ marginTop: 12 }}>
        <div className="sf bc">
          <span className="lb">Kesiapan</span>
          <div className="readiness-ring">
            <svg width="86" height="86" viewBox="0 0 86 86" aria-hidden="true">
              <circle
                cx="43"
                cy="43"
                r="36"
                fill="none"
                stroke="var(--track)"
                strokeWidth="8"
              />
              <circle
                cx="43"
                cy="43"
                r="36"
                fill="none"
                stroke="var(--acc)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray="226.2"
                strokeDashoffset={ringOffset}
                style={{ animation: "rg 1s 0.15s cubic-bezier(.3,.7,.2,1) backwards" }}
              />
            </svg>
            <b>{stats.avgAccuracy}</b>
          </div>
          <span className="lb">Target {profile.target_accuracy}% · {stats.todayMinutes} mnt hari ini</span>
        </div>

        <button
          type="button"
          className="sf bc home-action"
          onClick={() =>
            onOpenLesson(featuredLesson.track.slug, featuredLesson.lesson.slug)
          }
          style={{ textAlign: "left" }}
        >
          <span className="between home-card-top">
            <span className="lb">{featuredLesson.track.badgeText}</span>
            <Award className="i" style={{ width: 15, height: 15 }} aria-hidden="true" />
          </span>
          <div>
            <div
              style={{
                fontFamily: "var(--font-serif-editorial)",
                fontStyle: "italic",
                fontSize: 17.5,
                lineHeight: 1.2,
                marginBottom: 4,
              }}
            >
              {featuredLesson.lesson.title}
            </div>
            <span className="mut" style={{ fontSize: 12 }}>
              {featuredLesson.lesson.readTimeMin} menit · Baca panduan strategis
            </span>
          </div>
        </button>
      </div>

      {/* Daily Missions */}
      <h2 className="sec">
        Misi Harian · {doneMissions}/{missions.length} selesai
      </h2>
      <div className="sf lgrp">
        {missions.map((mission) => (
          <div key={mission.id} className="lrow">
            <button
              type="button"
              onClick={() => onToggleMissionDone(mission.id)}
              aria-label={`Tandai ${mission.title}`}
              className="sf round"
              style={{
                width: 28,
                height: 28,
                minHeight: 28,
                minWidth: 28,
                background: mission.done ? "var(--ok)" : "var(--ctrl)",
                color: mission.done ? "#ffffff" : "var(--mut)",
                border: "1px solid var(--line-strong)",
              }}
            >
              {mission.done ? "✓" : ""}
            </button>
            <button
              type="button"
              onClick={() => onTriggerMission(mission)}
              style={{
                flex: 1,
                minWidth: 0,
                background: "none",
                border: 0,
                textAlign: "left",
                color: "inherit",
                padding: 0,
                cursor: "pointer",
              }}
            >
              <strong
                style={{
                  display: "block",
                  fontSize: 14,
                  textDecoration: mission.done ? "line-through" : "none",
                  opacity: mission.done ? 0.6 : 1,
                }}
              >
                {mission.title}
              </strong>
              <small className="mut" style={{ fontSize: 12 }}>
                {mission.subtitle}
              </small>
            </button>
            <BookOpen className="i mut" style={{ width: 15, height: 15 }} aria-hidden="true" />
          </div>
        ))}
      </div>
    </section>
  );
};
