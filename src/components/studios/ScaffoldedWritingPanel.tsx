import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  EyeOff,
  Plus,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import {
  SCAFFOLDED_WRITING_PROMPTS,
  scanIndonesianL1Warnings,
} from "../../data/scaffolded-writing-prompts";

export const ScaffoldedWritingPanel: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(SCAFFOLDED_WRITING_PROMPTS[0].id);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [showModel, setShowModel] = useState<boolean>(false);

  const prompt =
    SCAFFOLDED_WRITING_PROMPTS.find((p) => p.id === selectedId) || SCAFFOLDED_WRITING_PROMPTS[0];
  const text = drafts[prompt.id] || "";

  const wordCount = useMemo(
    () => (text.trim() ? text.trim().split(/\s+/).filter(Boolean).length : 0),
    [text],
  );

  const checklistStatus = useMemo(
    () =>
      prompt.requiredChecklist.map((rule) => {
        const regex = new RegExp(rule.regexPattern, "i");
        return {
          label: rule.label,
          passed: regex.test(text),
        };
      }),
    [prompt, text],
  );

  const l1Warnings = useMemo(() => scanIndonesianL1Warnings(text), [text]);
  const passedCount = checklistStatus.filter((c) => c.passed).length;
  const wordInTarget = wordCount >= prompt.minWords && wordCount <= prompt.maxWords;

  const appendStarter = (starter: string) => {
    const clean = starter.replace(/\.\.\./g, "").trim();
    const sep = text.trim() ? (text.endsWith("\n") ? "" : " ") : "";
    setDrafts((prev) => ({ ...prev, [prompt.id]: `${text}${sep}${clean} ` }));
  };

  return (
    <div className="space-y-4">
      {/* 6 Prompt Selector Pills */}
      <div className="flex flex-wrap gap-1.5">
        {SCAFFOLDED_WRITING_PROMPTS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setSelectedId(item.id);
              setShowModel(false);
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
              item.id === prompt.id
                ? "bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]"
                : "apple-sub-box text-[var(--text-secondary)]"
            }`}
          >
            {item.cefr} · {item.category}
          </button>
        ))}
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: Prompt, Starters & Model */}
        <div className="lg:col-span-5 space-y-3.5">
          <div className="c-dune p-4 sm:p-5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider">
              <span>
                CEFR {prompt.cefr} · {prompt.category}
              </span>
              <span>
                {prompt.minWords}-{prompt.maxWords} kata · ~{prompt.recommendedMinutes} mnt
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-bold leading-snug">{prompt.title}</h3>
            <p className="text-xs opacity-90 leading-relaxed">{prompt.scenario}</p>
          </div>

          <div className="apple-card p-4 space-y-2.5">
            <div className="text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Pembuka Kalimat (Klik untuk Sisipkan)</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {prompt.sentenceStarters.map((starter) => (
                <button
                  key={starter}
                  type="button"
                  onClick={() => appendStarter(starter)}
                  className="px-2.5 py-1.5 rounded-xl apple-sub-box border border-[var(--line)] text-[11px] font-semibold text-[var(--text-primary)] inline-flex items-center gap-1 hover:border-[var(--line-strong)] cursor-pointer text-left"
                >
                  <Plus className="w-3 h-3 shrink-0" />
                  <span>{starter}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="apple-card p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[var(--text-primary)]">
                Contoh Jawaban Model ({prompt.cefr})
              </span>
              <button
                type="button"
                onClick={() => setShowModel((v) => !v)}
                className="h-8 px-3 rounded-full apple-sub-box text-[11px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer"
              >
                {showModel ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{showModel ? "Tutup Model" : "Lihat Model"}</span>
              </button>
            </div>
            {showModel ? (
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed whitespace-pre-line apple-sub-box p-3 rounded-xl">
                {prompt.modelAnswer}
              </p>
            ) : (
              <p className="text-[11px] text-[var(--text-tertiary)]">
                Tulis draf versimu dulu sebelum membuka contoh model agar otak terlatih memproduksi kalimat mandiri.
              </p>
            )}
          </div>
        </div>

        {/* Right: Editor + Live Checklist + Indonesian L1 Linter */}
        <div className="lg:col-span-7 space-y-3.5">
          <div className="apple-card p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-[var(--text-primary)]">
                Ruang Tulis Terpandu
              </span>
              <div className="flex items-center gap-2">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold amount ${
                    wordInTarget
                      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                      : "apple-sub-box text-[var(--text-secondary)]"
                  }`}
                >
                  {wordCount} / {prompt.minWords}-{prompt.maxWords} kata
                </span>
                {text && (
                  <button
                    type="button"
                    onClick={() => setDrafts((prev) => ({ ...prev, [prompt.id]: "" }))}
                    className="h-7 px-2.5 rounded-full apple-sub-box text-[11px] font-bold text-[var(--text-secondary)] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Bersihkan</span>
                  </button>
                )}
              </div>
            </div>

            <textarea
              value={text}
              onChange={(e) => setDrafts((prev) => ({ ...prev, [prompt.id]: e.target.value }))}
              rows={9}
              placeholder="Mulai tulis kalimat atau paragraf bahasa Inggrismu di sini..."
              className="w-full p-3.5 rounded-2xl apple-sub-box border border-[var(--line-strong)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] leading-relaxed outline-none focus:ring-2 focus:ring-[var(--accent)] resize-y"
            />
          </div>

          {/* Live Checklist */}
          <div className="apple-card p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[var(--text-primary)]">
                Checklist Struktur Wajib ({passedCount}/{checklistStatus.length})
              </span>
              <span className="text-[11px] font-semibold text-[var(--text-tertiary)]">
                Pemeriksa Heuristik Real-Time
              </span>
            </div>
            <div className="space-y-1.5">
              {checklistStatus.map((item) => (
                <div
                  key={item.label}
                  className={`px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
                    item.passed
                      ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300"
                      : "apple-sub-box text-[var(--text-secondary)]"
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Indonesian L1 Error Linter */}
          {l1Warnings.length > 0 && (
            <div className="rounded-2xl p-4 bg-rose-500/10 border border-rose-500/35 space-y-2">
              <div className="text-xs font-bold text-rose-700 dark:text-rose-300 inline-flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" />
                <span>Peringatan Jebakan Penutur Indonesia ({l1Warnings.length})</span>
              </div>
              {l1Warnings.map((w, i) => (
                <div key={i} className="apple-card p-3 space-y-0.5 text-xs">
                  <div className="font-bold text-rose-600 dark:text-rose-400">
                    {w.rule}: "{w.excerpt}"
                  </div>
                  <p className="text-[var(--text-secondary)]">{w.fixHint}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
