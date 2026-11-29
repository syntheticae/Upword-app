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
      {/* Slim Search & Session Controls */}
      <div style={{ display: "grid", gap: 10 }}>
        <div style={{ position: "relative" }}>
          <Search
            className="i"
            style={{
              width: 15,
              height: 15,
              position: "absolute",
              left: 14,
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
            placeholder="Cari 24 topik (To Be, Noun, Tenses, Passive)..."
            aria-label="Cari topik latihan"
            style={{
              width: "100%",
              height: 44,
              borderRadius: 999,
              paddingLeft: 40,
              paddingRight: 14,
              background: "var(--surf)",
              border: "1px solid var(--line-strong)",
              color: "var(--ink)",
              fontSize: 13.5,
              outline: "none",
            }}
          />
        </div>

        <div className="between" style={{ gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
            <div className="apple-segmented-track" role="group" aria-label="Jumlah soal">
              {(
                [
                  { v: "default" as const, l: "Auto" },
                  { v: 10 as const, l: "10" },
                  { v: 15 as const, l: "15" },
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

            <button
              type="button"
              onClick={() => setTimedMode((t) => !t)}
              className="chip-pill"
              style={{ minHeight: 38, padding: "0 12px", fontSize: 12 }}
              aria-pressed={timedMode}
            >
              {timedMode ? (
                <Clock className="i" style={{ width: 13, height: 13 }} />
              ) : (
                <TimerOff className="i" style={{ width: 13, height: 13 }} />
              )}
              <span>{timedMode ? "Timer" : "Santai"}</span>
            </button>
          </div>

          <span className="mut" style={{ fontSize: 12, fontWeight: 600 }}>
            {testedCount}/24 diuji · {masteredCount} tuntas
          </span>
        </div>
      </div>

      {/* 6 Domain Filter Chips */}
      <div className="chips-scroll" role="tablist" aria-label="Filter tahap topik" style={{ marginBlock: 0 }}>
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

      {/* Domain Sections & Clean Monochrome Topic Cards */}
      {groupedDomains.length === 0 ? (
        <div className="sf" style={{ padding: 24, textAlign: "center" }}>
          <strong style={{ display: "block", fontSize: 15 }}>Topik tidak ditemukan</strong>
          <p className="mut" style={{ fontSize: 12.5, margin: "6px 0 14px" }}>
            Coba kata kunci seperti &ldquo;To Be&rdquo;, &ldquo;Noun&rdquo;, &ldquo;Tenses&rdquo;, atau &ldquo;Passive&rdquo;.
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
          <section key={domain.id} style={{ display: "grid", gap: 10 }}>
            <div style={{ padding: "4px 2px 0" }}>
              <span className="eyebrow" style={{ display: "block" }}>
                {domain.cefrRange} · {topics.length} Topik
              </span>
              <h2 style={{ margin: "3px 0 0", fontSize: 16.5, fontWeight: 700, color: "var(--ink)" }}>
                {domain.title}
              </h2>
            </div>

            {topics.map((topic) => {
              const stat = accuracyMap[topic.id];
              const targetCount =
                countPreset === "default" ? topic.defaultQuestionCount : countPreset;

              return (
                <article
                  key={topic.id}
                  className="sf"
                  style={{ padding: 16, borderRadius: 22, display: "grid", gap: 10 }}
                >
                  <div className="between" style={{ alignItems: "center", gap: 8 }}>
                    <span className="chip">
                      {topic.code} · {topic.cefrLevel}
                    </span>
                    <span
                      style={{
                        fontSize: 11.5,
                        fontWeight: 700,
                        color: stat && stat.bestScore >= 80 ? "var(--ok)" : "var(--mut)",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 4,
                      }}
                    >
                      {stat ? (
                        <>
                          {stat.bestScore >= 80 && (
                            <CheckCircle2 className="i" style={{ width: 13, height: 13 }} />
                          )}
                          <span>Skor {stat.lastScore}%</span>
                        </>
                      ) : (
                        <span>{targetCount} soal</span>
                      )}
                    </span>
                  </div>

                  <div>
                    <h3
                      style={{
                        margin: 0,
                        fontSize: 15.5,
                        fontWeight: 700,
                        lineHeight: 1.28,
                        color: "var(--ink)",
                      }}
                    >
                      {topic.title}
                    </h3>
                    <p
                      className="mut"
                      style={{
                        margin: "4px 0 0",
                        fontSize: 12.5,
                        lineHeight: 1.45,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      Kunci: {topic.focusRule}
                    </p>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 8,
                      paddingTop: 2,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setCheatSheetTopic(topic)}
                      style={{
                        minHeight: 42,
                        borderRadius: 999,
                        border: "1px solid var(--line-strong)",
                        background: "var(--ctrl)",
                        color: "var(--ink)",
                        fontSize: 13,
                        fontWeight: 700,
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 6,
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
                        background: "var(--cta)",
                        color: "var(--ctat)",
                        fontSize: 13,
                        fontWeight: 700,
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 6,
                      }}
                    >
                      <span>Latih</span>
                      <ArrowRight className="i" style={{ width: 14, height: 14 }} />
                    </button>
                  </div>
                </article>
              );
            })}
          </section>
        ))
      )}

      {/* Full-Screen Topic Formula Guide */}
      <TopicCheatSheetSheet
        topic={cheatSheetTopic}
        onClose={() => setCheatSheetTopic(null)}
        onStartPractice={(t) => launchTopic(t)}
      />
    </div>
  );
};
