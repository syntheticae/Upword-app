import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Search,
  TimerOff,
} from "lucide-react";
import {
  computeTopicAccuracyMap,
  EXERCISE_DOMAINS,
  EXERCISE_TOPICS,
  type ExerciseDomainId,
  type ExerciseTopicMeta,
} from "../../data/structured-exercises-meta";
import { TopicCheatSheetSheet } from "../exercises/TopicCheatSheetSheet";
import type { AttemptRecord } from "../../types";

interface ExercisesCatalogViewProps {
  attempts: AttemptRecord[];
  onStartTopicExercise: (
    topic: ExerciseTopicMeta,
    options: { count: number; timed: boolean },
  ) => void;
}

type CountPreset = "default" | 10 | 15;

export const ExercisesCatalogView: React.FC<ExercisesCatalogViewProps> = ({
  attempts,
  onStartTopicExercise,
}) => {
  const [selectedDomain, setSelectedDomain] = useState<ExerciseDomainId | "all">("all");
  const [query, setQuery] = useState("");
  const [countPreset, setCountPreset] = useState<CountPreset>("default");
  const [timedMode, setTimedMode] = useState<boolean>(true);
  const [cheatSheetTopic, setCheatSheetTopic] = useState<ExerciseTopicMeta | null>(null);

  const accuracyMap = useMemo(() => computeTopicAccuracyMap(attempts), [attempts]);

  const testedCount = Object.keys(accuracyMap).length;
  const masteredCount = Object.values(accuracyMap).filter((s) => s.bestScore >= 80).length;

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EXERCISE_TOPICS.filter((topic) => {
      if (selectedDomain !== "all" && topic.domainId !== selectedDomain) return false;
      if (!q) return true;
      return (
        topic.title.toLowerCase().includes(q) ||
        topic.shortTitle.toLowerCase().includes(q) ||
        topic.summary.toLowerCase().includes(q) ||
        topic.focusRule.toLowerCase().includes(q) ||
        topic.cefrLevel.toLowerCase().includes(q) ||
        topic.code.includes(q)
      );
    });
  }, [selectedDomain, query]);

  const groupedDomains = useMemo(() => {
    const domains =
      selectedDomain === "all"
        ? EXERCISE_DOMAINS
        : EXERCISE_DOMAINS.filter((d) => d.id === selectedDomain);
    return domains
      .map((domain) => ({
        domain,
        topics: filteredTopics.filter((t) => t.domainId === domain.id),
      }))
      .filter((g) => g.topics.length > 0);
  }, [selectedDomain, filteredTopics]);

  const launchTopic = (topic: ExerciseTopicMeta) => {
    const count = countPreset === "default" ? topic.defaultQuestionCount : countPreset;
    onStartTopicExercise(topic, { count, timed: timedMode });
  };

  return (
    <div style={{ display: "grid", gap: 14, paddingBottom: 24 }}>
      {/* Telemetry Banner */}
      <div className="sf sol" style={{ padding: 15, display: "grid", gap: 12 }}>
        <div className="between" style={{ alignItems: "center", gap: 10 }}>
          <div>
            <span className="mut" style={{ fontSize: 11.5, fontWeight: 700, display: "block" }}>
              LEVEL 0 MUTLAK KE TOEFL &amp; IELTS C1
            </span>
            <strong style={{ fontSize: 16.5, display: "block", marginTop: 2 }}>
              24 Topik · Rumus &amp; Bedah 4 Lapisan
            </strong>
          </div>
          <span
            className="chip"
            style={{
              background: "var(--ctrl)",
              color: "var(--ink)",
              fontSize: 11,
              padding: "5px 10px",
              flex: "none",
            }}
          >
            {testedCount}/24 diuji · {masteredCount} tuntas
          </span>
        </div>

        {/* Search Input */}
        <div style={{ position: "relative" }}>
          <Search
            className="i"
            style={{
              width: 15,
              height: 15,
              position: "absolute",
              left: 13,
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--mut)",
              pointerEvents: "none",
            }}
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari topik: To Be, Noun, Gerund, Passive, TOEFL..."
            aria-label="Cari topik latihan"
            style={{
              width: "100%",
              height: 42,
              borderRadius: 999,
              paddingLeft: 38,
              paddingRight: 14,
              background: "var(--ctrl)",
              border: "1px solid var(--line)",
              color: "var(--ink)",
              fontSize: 13,
              outline: "none",
            }}
          />
        </div>

        {/* Count + Timer Controls */}
        <div className="between" style={{ gap: 8, flexWrap: "wrap" }}>
          <div className="apple-segmented-track" role="group" aria-label="Jumlah soal">
            {(
              [
                { v: "default" as const, l: "Default" },
                { v: 10 as const, l: "10 Soal" },
                { v: 15 as const, l: "15 Soal" },
              ]
            ).map((opt) => (
              <button
                key={String(opt.v)}
                type="button"
                onClick={() => setCountPreset(opt.v)}
                className={`apple-segmented-btn${countPreset === opt.v ? " apple-segmented-btn-active" : ""}`}
              >
                {opt.l}
              </button>
            ))}
          </div>

          <div className="apple-segmented-track" role="group" aria-label="Mode timer">
            <button
              type="button"
              onClick={() => setTimedMode(true)}
              className={`apple-segmented-btn${timedMode ? " apple-segmented-btn-active" : ""}`}
              style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
            >
              <Clock className="i" style={{ width: 12, height: 12 }} />
              <span>Timer</span>
            </button>
            <button
              type="button"
              onClick={() => setTimedMode(false)}
              className={`apple-segmented-btn${!timedMode ? " apple-segmented-btn-active" : ""}`}
              style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
            >
              <TimerOff className="i" style={{ width: 12, height: 12 }} />
              <span>Santai</span>
            </button>
          </div>
        </div>
      </div>

      {/* 6 Domain Filter Chips */}
      <div className="chips-scroll" role="tablist" aria-label="Filter tahap topik">
        <button
          type="button"
          role="tab"
          aria-selected={selectedDomain === "all"}
          className={`chip-pill${selectedDomain === "all" ? " on" : ""}`}
          style={{ minHeight: 38, padding: "0 14px", fontSize: 12 }}
          onClick={() => setSelectedDomain("all")}
        >
          Semua ({EXERCISE_TOPICS.length})
        </button>
        {EXERCISE_DOMAINS.map((domain) => {
          const count = EXERCISE_TOPICS.filter((t) => t.domainId === domain.id).length;
          return (
            <button
              key={domain.id}
              type="button"
              role="tab"
              aria-selected={selectedDomain === domain.id}
              className={`chip-pill${selectedDomain === domain.id ? " on" : ""}`}
              style={{ minHeight: 38, padding: "0 14px", fontSize: 12 }}
              onClick={() => setSelectedDomain(domain.id)}
            >
              {domain.shortLabel} ({count})
            </button>
          );
        })}
      </div>

      {/* Domain Sections & 24 Topic Cards */}
      {groupedDomains.length === 0 ? (
        <div className="sf sol" style={{ padding: 24, textAlign: "center" }}>
          <strong style={{ display: "block", fontSize: 15 }}>Topik tidak ditemukan</strong>
          <p className="mut" style={{ fontSize: 12.5, margin: "6px 0 12px" }}>
            Coba kata kunci seperti "To Be", "Noun", "Tenses", "Passive", atau "TOEFL".
          </p>
          <button
            type="button"
            className="cta"
            onClick={() => {
              setQuery("");
              setSelectedDomain("all");
            }}
          >
            Tampilkan Semua 24 Topik
          </button>
        </div>
      ) : (
        groupedDomains.map(({ domain, topics }) => (
          <div key={domain.id} style={{ display: "grid", gap: 10 }}>
            <div style={{ padding: "2px 2px 0" }}>
              <span className="mut" style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase" }}>
                {domain.cefrRange} · {topics.length} Topik
              </span>
              <h2 style={{ margin: "2px 0 0", fontSize: 17, fontWeight: 700 }}>{domain.title}</h2>
            </div>

            {topics.map((topic) => {
              const stat = accuracyMap[topic.id];
              const isDarkCard = topic.tone === "c-crimson";
              const targetCount =
                countPreset === "default" ? topic.defaultQuestionCount : countPreset;

              return (
                <div
                  key={topic.id}
                  className={`sol ${topic.tone}`}
                  style={{ padding: 16, display: "grid", gap: 10 }}
                >
                  <div className="between" style={{ alignItems: "center", gap: 8 }}>
                    <span className="chip" style={{ fontSize: 10.5, padding: "4px 9px" }}>
                      {topic.code} · {topic.cefrLevel}
                    </span>
                    <span
                      className="chip"
                      style={{
                        fontSize: 10.5,
                        padding: "4px 9px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 4,
                      }}
                    >
                      {stat ? (
                        <>
                          {stat.bestScore >= 80 && (
                            <CheckCircle2 className="i" style={{ width: 12, height: 12 }} />
                          )}
                          <span>Terakhir {stat.lastScore}%</span>
                        </>
                      ) : (
                        <span>Belum diuji</span>
                      )}
                    </span>
                  </div>

                  <div>
                    <strong style={{ display: "block", fontSize: 16, lineHeight: 1.25 }}>
                      {topic.title}
                    </strong>
                    <p style={{ margin: "5px 0 0", fontSize: 12.5, lineHeight: 1.42, opacity: 0.9 }}>
                      {topic.summary}
                    </p>
                  </div>

                  <div className="row" style={{ gap: 6, flexWrap: "wrap" }}>
                    <span className="tag" style={{ fontSize: 11 }}>
                      Aturan: {topic.focusRule}
                    </span>
                    <span className="tag" style={{ fontSize: 11 }}>
                      {targetCount} soal · {timedMode ? "Timer" : "Santai"}
                    </span>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 8,
                      paddingTop: 4,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setCheatSheetTopic(topic)}
                      style={{
                        minHeight: 42,
                        borderRadius: 999,
                        border: isDarkCard
                          ? "1px solid rgba(255,255,255,0.28)"
                          : "1px solid rgba(0,0,0,0.14)",
                        background: isDarkCard
                          ? "rgba(0,0,0,0.24)"
                          : "rgba(255,255,255,0.42)",
                        color: "inherit",
                        fontSize: 12.5,
                        fontWeight: 700,
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 6,
                        cursor: "pointer",
                      }}
                    >
                      <BookOpen className="i" style={{ width: 14, height: 14 }} />
                      <span>Rumus</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => launchTopic(topic)}
                      style={{
                        minHeight: 42,
                        borderRadius: 999,
                        border: "none",
                        background: isDarkCard ? "#ffffff" : "#111114",
                        color: isDarkCard ? "#0b0b0d" : "#ffffff",
                        fontSize: 12.5,
                        fontWeight: 700,
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 6,
                        cursor: "pointer",
                      }}
                    >
                      <span>Latih</span>
                      <ArrowRight className="i" style={{ width: 14, height: 14 }} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ))
      )}

      {/* Mobile Bottom Sheet Cheat-Sheet */}
      <TopicCheatSheetSheet
        topic={cheatSheetTopic}
        onClose={() => setCheatSheetTopic(null)}
        onStartPractice={(t) => launchTopic(t)}
      />
    </div>
  );
};
