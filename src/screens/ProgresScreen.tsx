import React, { useEffect, useMemo, useState } from "react";
import { RoadmapView } from "../components/studios/RoadmapView";
import { VaultView } from "../components/studios/VaultView";
import { UPWORD_CURRICULUM } from "../data/upword-curriculum";
import { progressRepository } from "../services/storage";
import { toLocalISO, studyMinutes } from "../lib/widgetSnapshot";
import type { AttemptRecord, ProfileRecord } from "../types";
import type { UserProgress } from "../types/user";
import type { RoadmapTask } from "../types/roadmap";

export type ProgresSegment = "rencana" | "khilaf" | "statistik";

interface ProgresScreenProps {
  segment: ProgresSegment;
  onChangeSegment: (seg: ProgresSegment) => void;
  attempts: AttemptRecord[];
  profile: ProfileRecord;
  onNavigateRoadmapTask: (tabId: string, options?: RoadmapTask["targetOptions"]) => void;
}

const SEGMENTS: { id: ProgresSegment; label: string }[] = [
  { id: "rencana", label: "Rencana" },
  { id: "khilaf", label: "Bank Khilaf" },
  { id: "statistik", label: "Statistik" },
];

export const ProgresScreen: React.FC<ProgresScreenProps> = ({
  segment,
  onChangeSegment,
  attempts,
  profile,
  onNavigateRoadmapTask,
}) => {
  const [localProgress, setLocalProgress] = useState<UserProgress | null>(null);

  useEffect(() => {
    progressRepository.getProgress().then(setLocalProgress);
  }, [segment, attempts.length]);

  const segIndex = Math.max(
    0,
    SEGMENTS.findIndex((s) => s.id === segment),
  );

  const analytics = useMemo(() => {
    const today = new Date();
    const days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(today);
      d.setDate(today.getDate() - (6 - i));
      const iso = toLocalISO(d);
      const label = new Intl.DateTimeFormat("id-ID", { weekday: "short" })
        .format(d)
        .slice(0, 3);
      const dayAttempts = attempts.filter((a) => {
        const dt = new Date(a.created_at);
        return Number.isFinite(dt.getTime()) && toLocalISO(dt) === iso;
      });
      const secs = dayAttempts.reduce(
        (sum, a) => sum + Math.max(0, Number(a.time_taken_seconds) || 0),
        0,
      );
      const mins = dayAttempts.length ? studyMinutes(secs, dayAttempts.length) : 0;
      return { iso, label, mins, sessions: dayAttempts.length };
    });

    const maxMins = Math.max(20, ...days.map((d) => d.mins));
    const avgAccuracy = attempts.length
      ? Math.round(
          attempts.reduce((sum, a) => sum + (Number(a.score) || 0), 0) /
            attempts.length,
        )
      : 0;
    const totalMinutes = days.reduce((s, d) => s + d.mins, 0);
    const completedTopicsCount = localProgress?.completedTopics?.length || 0;
    const modulePct = Math.round(
      (completedTopicsCount / Math.max(1, UPWORD_CURRICULUM.length)) * 100,
    );

    const stages = Array.from(
      new Set(UPWORD_CURRICULUM.map((m) => m.stageName)),
    ).map((stageName) => {
      const inStage = UPWORD_CURRICULUM.filter((m) => m.stageName === stageName);
      const doneSet = new Set(localProgress?.completedTopics || []);
      const done = inStage.filter((m) => doneSet.has(m.id)).length;
      return {
        stageName,
        done,
        total: inStage.length,
        pct: Math.round((done / Math.max(1, inStage.length)) * 100),
      };
    });

    return {
      days,
      maxMins,
      avgAccuracy,
      totalMinutes,
      completedTopicsCount,
      modulePct,
      stages,
      mockHistory: localProgress?.mockExamResults || [],
      writingHistory: localProgress?.writingSubmissions || [],
    };
  }, [attempts, localProgress]);

  return (
    <section className="screen" aria-label="Progres dan Evaluasi">
      <div style={{ marginBottom: 6 }}>
        <p className="mut" style={{ margin: "0 0 2px", fontSize: 13 }}>
          Rekam Jejak &amp; Penguasaan
        </p>
        <h1 className="page-title">Progres</h1>
      </div>

      {/* 3-Way Liquid Glass Segmented Control */}
      <div
        className="glass seg progres-switch"
        role="tablist"
        aria-label="Submenu Progres"
        style={{ "--s": segIndex, "--n": SEGMENTS.length } as React.CSSProperties}
      >
        <span className="th" aria-hidden="true" />
        {SEGMENTS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={segment === item.id}
            className={segment === item.id ? "on" : undefined}
            onClick={() => onChangeSegment(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {segment === "rencana" && (
        <RoadmapView onTabChange={onNavigateRoadmapTask} />
      )}

      {segment === "khilaf" && <VaultView />}

      {segment === "statistik" && (
        <div style={{ display: "grid", gap: 14 }}>
          {/* Top KPI Row */}
          <div className="bento">
            <div className="sol c-crimson bc">
              <span className="lb">Akurasi Rata-rata</span>
              <div className="num">
                {analytics.avgAccuracy}
                <small>%</small>
              </div>
              <span className="lb">Target {profile.target_accuracy}%</span>
            </div>

            <div className="sol c-dune bc">
              <span className="lb">40 Modul Inti</span>
              <div className="num">
                {analytics.completedTopicsCount}
                <small>/{UPWORD_CURRICULUM.length}</small>
              </div>
              <span className="lb">{analytics.modulePct}% tuntas</span>
            </div>
          </div>

          {/* 7-Day Activity Bar Chart */}
          <div className="sf" style={{ padding: 18 }}>
            <div className="between" style={{ alignItems: "center", marginBottom: 14 }}>
              <div>
                <strong style={{ display: "block", fontSize: 15 }}>Aktivitas 7 Hari Terakhir</strong>
                <span className="mut" style={{ fontSize: 12 }}>
                  Total {analytics.totalMinutes} menit sesi tercatat
                </span>
              </div>
              <span className="mut" style={{ fontSize: 12, fontWeight: 700 }}>
                {attempts.length} sesi
              </span>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(7, 1fr)",
                gap: 8,
                alignItems: "end",
                height: 112,
                paddingTop: 12,
              }}
            >
              {analytics.days.map((d) => {
                const h = Math.max(8, Math.round((d.mins / analytics.maxMins) * 76));
                return (
                  <div
                    key={d.iso}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <span className="mut" style={{ fontSize: 10 }}>
                      {d.mins > 0 ? `${d.mins}m` : ""}
                    </span>
                    <div
                      style={{
                        width: "100%",
                        maxWidth: 26,
                        height: h,
                        borderRadius: 8,
                        background:
                          d.mins > 0
                            ? "linear-gradient(180deg, #b8291d 0%, #680909 100%)"
                            : "var(--track)",
                      }}
                    />
                    <span className="mut" style={{ fontSize: 11, fontWeight: 600 }}>
                      {d.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Stage Mastery Bars */}
          <div className="sf" style={{ padding: 18 }}>
            <strong style={{ display: "block", fontSize: 15, marginBottom: 12 }}>
              Penguasaan Tahapan Kurikulum
            </strong>
            <div style={{ display: "grid", gap: 12 }}>
              {analytics.stages.map((st) => (
                <div key={st.stageName}>
                  <div className="between" style={{ fontSize: 12.5, marginBottom: 5 }}>
                    <span style={{ fontWeight: 600 }}>{st.stageName}</span>
                    <span className="mut">
                      {st.done}/{st.total} ({st.pct}%)
                    </span>
                  </div>
                  <div className="hair" style={{ height: 6, background: "var(--track)" }}>
                    <i
                      style={{
                        width: `${Math.max(st.done ? 6 : 0, st.pct)}%`,
                        background: "var(--acc)",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Attempts */}
          <h2 className="sec">Riwayat Sesi &amp; Simulasi</h2>
          {attempts.length === 0 ? (
            <div className="sf" style={{ padding: 18 }}>
              <p className="mut" style={{ margin: 0, fontSize: 13.5 }}>
                Belum ada riwayat kuis atau simulasi. Mulai dari Sprint 5 Soal atau Latihan.
              </p>
            </div>
          ) : (
            <div className="sf lgrp">
              {attempts.slice(0, 8).map((att) => (
                <div key={att.id} className="lrow">
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <strong style={{ display: "block", fontSize: 14 }}>
                      {att.subject_category}
                    </strong>
                    <small className="mut" style={{ fontSize: 12 }}>
                      {att.correct_answers}/{att.total_questions} benar
                      {att.band_or_cefr ? ` · ${att.band_or_cefr}` : ""}
                    </small>
                  </div>
                  <strong style={{ fontSize: 16, fontVariantNumeric: "tabular-nums" }}>
                    {att.score}%
                  </strong>
                </div>
              ))}
            </div>
          )}

          {/* Writing & Mock Exam Summary */}
          {(analytics.writingHistory.length > 0 || analytics.mockHistory.length > 0) && (
            <div className="sf" style={{ padding: 16 }}>
              <strong style={{ display: "block", fontSize: 14.5, marginBottom: 8 }}>
                Arsip Evaluasi Menulis &amp; Mock Ujian
              </strong>
              <span className="mut" style={{ fontSize: 12.5 }}>
                {analytics.mockHistory.length} hasil Mock Ujian &amp; {analytics.writingHistory.length} esai tersimpan di perangkat ini.
              </span>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
