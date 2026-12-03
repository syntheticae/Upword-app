import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Clock,
  Search,
  TimerOff,
} from "lucide-react";
import {
  computeTopicAccuracyMap,
  EXERCISE_DOMAINS,
  EXERCISE_TOPICS,
  type ExerciseCardTone,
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
  onOpenQuickUsage?: () => void;
}

type CountPreset = "default" | 10 | 15;

const DECK_TONES: ExerciseCardTone[] = [
  "c-crimson",
  "c-dune",
  "c-mauve",
  "c-rose",
  "c-graphite",
];

function getStackedCardTone(baseTone: ExerciseCardTone, indexInSection: number): ExerciseCardTone {
  const startIdx = Math.max(0, DECK_TONES.indexOf(baseTone));
  return DECK_TONES[(startIdx + indexInSection) % DECK_TONES.length];
}

export const ExercisesCatalogView: React.FC<ExercisesCatalogViewProps> = ({
  attempts,
  onStartTopicExercise,
  onOpenQuickUsage,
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
            placeholder={`Cari ${EXERCISE_TOPICS.length} topik (To Be, Noun, Tenses, Passive)...`}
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
              fontSize: 16,
              outline: "none",
            }}
          />
        </div>

        <div className="between" style={{ gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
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
              style={{ minHeight: 38, padding: "0 13px", fontSize: 12.5 }}
              aria-pressed={timedMode}
            >
              {timedMode ? (
                <Clock className="i" style={{ width: 13.5, height: 13.5 }} />
              ) : (
                <TimerOff className="i" style={{ width: 13.5, height: 13.5 }} />
              )}
              <span>{timedMode ? "Timer" : "Santai"}</span>
            </button>
          </div>

          <span className="mut" style={{ fontSize: 12, fontWeight: 600 }}>
            {testedCount}/{EXERCISE_TOPICS.length} diuji · {masteredCount} tuntas
          </span>
        </div>
      </div>

      {/* Quick-Tap Liquid Glass Usage & Pattern Drill Shortcut */}
      {onOpenQuickUsage && (
        <button
          type="button"
          className="sol c-rose glass-stage-card"
          onClick={onOpenQuickUsage}
          style={{
            padding: "16px 18px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            borderRadius: 24,
          }}
        >
          <div style={{ minWidth: 0, flex: 1 }}>
            <span className="chip" style={{ padding: "3px 10px", fontSize: 10.5 }}>
              Mode Pilihan Ganda Kilat · 100 Soal
            </span>
            <strong style={{ display: "block", fontSize: 16, marginTop: 7, color: "#ffffff", lineHeight: 1.25 }}>
              Kasus &amp; Pola: Since/For, Noun, Tenses, Modal &amp; Vocab
            </strong>
            <small style={{ display: "block", fontSize: 12, color: "rgba(255,255,255,0.84)", marginTop: 3 }}>
              Format pilihan ganda langsung seperti Tes Level dengan rumus instan tiap soal.
            </small>
          </div>
          <span className="go" style={{ marginLeft: 0 }} aria-hidden="true">
            <ArrowRight className="i" />
          </span>
        </button>
      )}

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

      {/* Stacked Liquid-Glass Card Deck (.sol.stk) */}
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
            Tampilkan Semua {EXERCISE_TOPICS.length} Topik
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

            <div>
              {topics.map((topic, idx) => {
                const stat = accuracyMap[topic.id];
                const targetCount =
                  countPreset === "default" ? topic.defaultQuestionCount : countPreset;
                const cardTone = getStackedCardTone(topic.tone, idx);
                const masteryLabel = stat ? `${stat.bestScore}%` : "Baru";

                return (
                  <div
                    key={topic.id}
                    role="button"
                    tabIndex={0}
                    className={`sol stk ${cardTone}`}
                    onClick={() => launchTopic(topic)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        launchTopic(topic);
                      }
                    }}
                    aria-label={`Mulai latihan ${topic.title}`}
                  >
                    <div className="between" style={{ alignItems: "flex-start", gap: 10 }}>
                      <span className="stk-title">{topic.title}</span>
                      <span
                        style={{
                          fontSize: 13,
                          fontWeight: 700,
                          fontVariantNumeric: "tabular-nums",
                          flex: "none",
                          color: "rgba(255, 255, 255, 0.92)",
                        }}
                      >
                        {masteryLabel}
                      </span>
                    </div>

                    <p className="stk-desc" style={{ margin: "7px 0 0" }}>
                      Kunci: {topic.focusRule} · {topic.summary}
                    </p>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 8,
                        marginTop: 14,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          alignItems: "center",
                          gap: 6,
                          minWidth: 0,
                          flex: 1,
                        }}
                      >
                        <span className="tag">{topic.cefrLevel}</span>
                        <span className="tag">{targetCount} soal</span>
                        {timedMode && <span className="tag">~{topic.recommendedMinutes} mnt</span>}
                        <button
                          type="button"
                          className="stk-rumus-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            setCheatSheetTopic(topic);
                          }}
                          aria-label={`Buka rumus ${topic.shortTitle}`}
                        >
                          <BookOpen className="i" style={{ width: 12.5, height: 12.5 }} />
                          <span>Rumus</span>
                        </button>
                      </div>
                      <span className="go" style={{ marginLeft: 0 }} aria-hidden="true">
                        <ArrowRight className="i" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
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
