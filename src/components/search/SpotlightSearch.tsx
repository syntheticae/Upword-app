import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Search,
  BookOpen,
  Table,
  Award,
  Library,
  PenTool,
  ArrowRight,
  X,
  Compass,
  Milestone,
  AudioLines,
  Link2,
  GitBranch,
  Archive,
  Sparkles,
  Headphones,
  Mic,
  Zap,
} from 'lucide-react';
import { CURRICULUM_META, TRACK_PREVIEWS } from '@/data/curriculumMeta';
import {
  ASSESSMENT_BATTERIES,
  EXERCISE_TOPICS,
  type AssessmentBatteryMeta,
  type ExerciseTopicMeta,
} from '@/data/structured-exercises-meta';
import { SheetPortal } from '@/components/SheetPortal';
import { clsx } from 'clsx';

export interface SearchResultItem {
  id: string;
  title: string;
  subtitle: string;
  category:
    | `Exercises (${number} Topik)`
    | `Assessment (${number} PG)`
    | 'Modul Kurikulum'
    | 'Matriks Fondasi'
    | 'Spesialisasi'
    | 'Simulasi Ujian'
    | 'Studio Bahasa'
    | 'Kosakata'
    | 'Kurikulum Inti';
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
  badge?: string;
  keywords: string[];
}

export function SpotlightSearch({
  isOpen,
  onClose,
  onSelectTopic,
  onSelectExerciseTopic,
  onSelectAssessmentBattery,
  onNavigateTab,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSelectTopic?: (topicId: string) => void;
  onSelectExerciseTopic?: (topic: ExerciseTopicMeta) => void;
  onSelectAssessmentBattery?: (battery: AssessmentBatteryMeta) => void;
  onNavigateTab?: (tabId: string, opts?: Record<string, string>) => void;
}) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 60);
      setQuery('');
      setSelectedIndex(0);
      return () => window.clearTimeout(id);
    }
  }, [isOpen]);

  const searchableItems: SearchResultItem[] = useMemo(
    () => [
      {
        id: 'smart-roadmap',
        title: 'Roadmap Belajar Cerdas & Misi Harian',
        subtitle: 'Kurikulum adaptif 30/60 hari dengan panduan langkah harian terarah',
        category: 'Kurikulum Inti',
        icon: Milestone,
        badge: 'Adaptive',
        keywords: ['roadmap', 'jadwal', 'rencana belajar', 'kurikulum cerdas', 'misi harian', 'target'],
        action: () => {
          onNavigateTab?.('roadmap');
          onClose();
        },
      },
      {
        id: 'diagnostic-cefr',
        title: 'Tes Diagnostik CEFR Adaptif (4-Skill)',
        subtitle: 'Kalibrasi cepat level A1-C1 (Grammar, Vocab, Reading, Listening)',
        category: 'Simulasi Ujian',
        icon: Sparkles,
        badge: 'CEFR CAT',
        keywords: ['diagnostik', 'placement', 'cefr', 'tes level', 'a1', 'b2', 'c1'],
        action: () => {
          onNavigateTab?.('diagnostic');
          onClose();
        },
      },
      {
        id: 'graded-input-library',
        title: 'Graded Reading (15 Bacaan A1 ke C1)',
        subtitle: 'Bacaan bertingkat dengan glosarium kontekstual & latihan produksi',
        category: 'Studio Bahasa',
        icon: BookOpen,
        badge: 'A1 - C1',
        keywords: ['graded', 'reading', 'bacaan', 'cerita', 'pemula', 'a1', 'a2', 'b1', 'input'],
        action: () => {
          onNavigateTab?.('graded-reading');
          onClose();
        },
      },
      {
        id: 'mistake-vault',
        title: 'Mistake Review & Bookmark (SRS)',
        subtitle: 'Latih ulang soal keliru dan catatan pribadimu dengan jadwal SRS',
        category: 'Kurikulum Inti',
        icon: Archive,
        badge: 'Mistake Review',
        keywords: ['mistake review', 'mistake', 'salah', 'review', 'bookmark', 'vault'],
        action: () => {
          onNavigateTab?.('vault');
          onClose();
        },
      },
      {
        id: 'vocab-level-test',
        title: 'Tes Level Kosakata (25 Butir · NGSL & AWL)',
        subtitle: 'Cek jangkauan kosakata aktifmu dalam 3 menit langsung di Vocabulary',
        category: 'Kosakata',
        icon: Award,
        badge: '3 Menit',
        keywords: ['tes level kosakata', 'kosakata', 'ngsl', 'awl', 'vocab test', 'estimasi'],
        action: () => {
          onNavigateTab?.('vocab-level-test');
          onClose();
        },
      },
      {
        id: 'ielts-vocab-test',
        title: 'IELTS Vocab Test (1.000 Kata)',
        subtitle: 'Latihan kosakata Reading, Listening & Writing IELTS (Pilihan Ganda & Ketik)',
        category: 'Kosakata',
        icon: Library,
        badge: 'IELTS',
        keywords: [
          'ielts',
          'vocab',
          'kosakata',
          'reading',
          'listening',
          'writing',
          'pilihan ganda',
          'ketik',
        ],
        action: () => {
          onNavigateTab?.('ielts-vocab-test');
          onClose();
        },
      },
      // 45 Required + 3 Optional C1 Unified Roadmap Modules (lightweight metadata)
      ...CURRICULUM_META.map((mod) => ({
        id: `mod-${mod.id}`,
        title: `${mod.moduleNumber}. ${mod.title}`,
        subtitle: `${mod.levelBadge} · ${mod.subtitle}`,
        category: 'Modul Kurikulum' as const,
        icon: BookOpen,
        badge: mod.cefrBand,
        keywords: [mod.title, mod.subtitle, mod.levelBadge, mod.cefrBand, ...mod.usedInExams],
        action: () => {
          if (onSelectTopic) {
            onSelectTopic(mod.id);
          } else {
            onNavigateTab?.('modules', { topicId: mod.id });
          }
          onClose();
        },
      })),
      // 6 Master Matrices (matching exact tabs in MatricesView)
      {
        id: 'matrix-tenses',
        title: 'Matriks 16 Tenses & Dimensi Waktu',
        subtitle: 'Present, Past, Future lengkap dengan rumus (+)(-)(?) & time markers',
        category: 'Matriks Fondasi',
        icon: Table,
        badge: '16 Tenses',
        keywords: ['tenses', 'present', 'past', 'future', 'perfect continuous', 'rumus tenses'],
        action: () => {
          onNavigateTab?.('matrices');
          onClose();
        },
      },
      {
        id: 'matrix-irregular',
        title: 'Katalog 200+ Irregular Verbs + Tes Hafalan',
        subtitle: 'Pola V1-V2-V3 (A-B-C, A-B-B), IPA, audio, dan mode sembunyikan V2/V3',
        category: 'Matriks Fondasi',
        icon: Table,
        badge: '200+ Verbs',
        keywords: ['irregular verbs', 'kata kerja tidak beraturan', 'v1 v2 v3', 'past participle'],
        action: () => {
          onNavigateTab?.('matrices');
          onClose();
        },
      },
      {
        id: 'matrix-nouns-xray',
        title: 'Taksonomi Nomina, Tanda Baca & Bedah X-Ray',
        subtitle: 'Countable/uncountable, Have/Has/Had, tanda baca, dan bedah klausa kompleks',
        category: 'Matriks Fondasi',
        icon: Table,
        badge: '6 Matriks',
        keywords: ['nomina', 'noun', 'tanda baca', 'punctuation', 'have has had', 'xray', 'cleft'],
        action: () => {
          onNavigateTab?.('matrices');
          onClose();
        },
      },
      // Learning Tracks
      ...TRACK_PREVIEWS.map((t) => ({
        id: `track-${t.id}`,
        title: t.title,
        subtitle: `${t.totalLessons} pelajaran terstruktur · ${t.badgeText}`,
        category: 'Spesialisasi' as const,
        icon: Compass,
        badge: t.badgeText,
        keywords: [t.title, t.badgeText, ...t.lessons.map((l) => l.title)],
        action: () => {
          onNavigateTab?.('tracks', { trackSlug: t.slug });
          onClose();
        },
      })),
      // Exam Hubs
      {
        id: 'exam-ielts-hub',
        title: 'IELTS Academic Hub & Kalkulator Band 4-Skill',
        subtitle: 'Blueprint Band 7.0+, kalkulator resmi .25/.75, dan simulasi CBT',
        category: 'Simulasi Ujian',
        icon: Award,
        badge: 'IELTS',
        keywords: ['ielts', 'band 7', 'cambridge', 'task 1', 'task 2', 'mock test'],
        action: () => {
          onNavigateTab?.('exam', { examType: 'ielts' });
          onClose();
        },
      },
      {
        id: 'exam-toefl-hub',
        title: 'TOEFL iBT Hub & Kalkulator Band 2026',
        subtitle: 'Format adaptif 2026 (Band 1.0-6.0), Academic Discussion, & simulasi CBT',
        category: 'Simulasi Ujian',
        icon: Award,
        badge: 'TOEFL',
        keywords: ['toefl', 'score 100', 'ets', 'academic discussion', 'mock test'],
        action: () => {
          onNavigateTab?.('exam', { examType: 'toefl' });
          onClose();
        },
      },
      // Language Lab Studios
      {
        id: 'writing-studio-pad',
        title: 'Academic Writing Pad & 1-Tap Linter',
        subtitle: 'IELTS Task 1 grafik/flowchart, Task 2, TOEFL Discussion, & rubrik resmi',
        category: 'Studio Bahasa',
        icon: PenTool,
        badge: 'Writing',
        keywords: ['writing', 'essay', 'menulis esai', 'ielts task 1', 'task 2', 'rubrik', 'linter'],
        action: () => {
          onNavigateTab?.('writing-pad');
          onClose();
        },
      },
      {
        id: 'listening-cbt-studio',
        title: 'Listening Comprehension & CBT Studio (6 Track)',
        subtitle: 'IELTS Section 1-4 & TOEFL Lecture dengan mode ujian 1x putar & transkrip',
        category: 'Studio Bahasa',
        icon: Headphones,
        badge: '6 Track',
        keywords: ['listening', 'audio', 'dialogue', 'lecture', 'cbt', 'ielts listening', 'toefl listening'],
        action: () => {
          onNavigateTab?.('listening');
          onClose();
        },
      },
      {
        id: 'speaking-cue-card-simulator',
        title: 'Speaking Cue-Card Simulator (8 Prompt)',
        subtitle: 'IELTS Part 1-3 & TOEFL Independent dengan timer Prep, rekam mic & skor Band',
        category: 'Studio Bahasa',
        icon: Mic,
        badge: '8 Prompt',
        keywords: ['speaking', 'cue card', 'part 2', 'ielts speaking', 'toefl speaking', 'wpm', 'filler'],
        action: () => {
          onNavigateTab?.('speaking');
          onClose();
        },
      },
      // Structured Exercise Topics
      ...EXERCISE_TOPICS.map((ex) => ({
        id: `exercise-${ex.id}`,
        title: `Exercise ${ex.code}. ${ex.title}`,
        subtitle: `${ex.cefrLevel} · Kunci: ${ex.focusRule}`,
        category: `Exercises (${EXERCISE_TOPICS.length} Topik)` as const,
        icon: Zap,
        badge: ex.cefrLevel,
        keywords: [ex.code, ex.title, ex.shortTitle, ex.focusRule, ex.cefrLevel, 'exercise', 'latihan', 'rumus'],
        action: () => {
          if (onSelectExerciseTopic) {
            onSelectExerciseTopic(ex);
          } else {
            onNavigateTab?.('exercises');
          }
          onClose();
        },
      })),
      // Passing-Grade Assessment Batteries
      ...ASSESSMENT_BATTERIES.map((bat) => ({
        id: `battery-${bat.id}`,
        title: `${bat.code} · ${bat.title}`,
        subtitle: `${bat.cefrBand} · Passing Grade ${bat.passingScore}% · ${bat.questionCount} Soal`,
        category: `Assessment (${ASSESSMENT_BATTERIES.length} PG)` as const,
        icon: Award,
        badge: `PG ${bat.passingScore}%`,
        keywords: [bat.code, bat.title, bat.subtitle, bat.cefrBand, 'assessment', 'passing grade', 'pg'],
        action: () => {
          if (onSelectAssessmentBattery) {
            onSelectAssessmentBattery(bat);
          } else {
            onNavigateTab?.('exam');
          }
          onClose();
        },
      })),
      {
        id: 'phonetics-ipa-studio',
        title: 'Phonetics & 44 IPA Soundboard + Shadowing',
        subtitle: 'Audio aksen US/UK, Minimal Pairs, Listening Drill, & rekam suara',
        category: 'Studio Bahasa',
        icon: AudioLines,
        badge: '44 IPA',
        keywords: ['phonetics', 'fonetik', 'ipa', 'speaking', 'shadowing', 'minimal pairs', 'pronunciation'],
        action: () => {
          onNavigateTab?.('phonetics');
          onClose();
        },
      },
      {
        id: 'collocations-studio',
        title: 'Academic Collocations & Anti-Literal Traps',
        subtitle: 'ACL collocations, On-Point Verbs, Dependent Prepositions & jebakan L1',
        category: 'Studio Bahasa',
        icon: Link2,
        badge: 'Band 8+',
        keywords: ['collocations', 'kolokasi', 'prepositions', 'confusable', 'l1 traps', 'diksi'],
        action: () => {
          onNavigateTab?.('collocations');
          onClose();
        },
      },
      {
        id: 'syntax-paraphrase-lab',
        title: 'Syntax & Paraphrase Lab',
        subtitle: 'Active-to-Passive, Nominalisasi, & Reduksi Klausa dengan cek otomatis',
        category: 'Studio Bahasa',
        icon: GitBranch,
        badge: 'Paraphrase',
        keywords: ['syntax', 'sintaks', 'paraphrase', 'parafrase', 'passive', 'nominalization'],
        action: () => {
          onNavigateTab?.('syntax');
          onClose();
        },
      },
      {
        id: 'vocab-oxford-hub',
        title: 'Vocabulary Flashcards & Tes Level Kosakata',
        subtitle: 'Sprint harian 10 kata, 3.000+ kosakata A1-C1 (Leitner SRS) & Tes Level',
        category: 'Kosakata',
        icon: Library,
        badge: 'Vocabulary',
        keywords: ['vocabulary', 'kosakata', 'oxford 3000', 'academic word list', 'flashcard', 'srs'],
        action: () => {
          onNavigateTab?.('flashcards');
          onClose();
        },
      },
    ],
    [onSelectTopic, onSelectExerciseTopic, onSelectAssessmentBattery, onNavigateTab, onClose],
  );

  const filteredItems =
    query.trim() === ''
      ? searchableItems.slice(0, 10)
      : searchableItems.filter((item) => {
          const q = query.toLowerCase();
          return (
            item.title.toLowerCase().includes(q) ||
            item.subtitle.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q) ||
            item.keywords.some((k) => k.toLowerCase().includes(q))
          );
        });

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev < filteredItems.length - 1 ? prev + 1 : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : filteredItems.length - 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredItems[selectedIndex]) {
          filteredItems[selectedIndex].action();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredItems, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <SheetPortal>
      <div
        className="fixed inset-0 z-[100] flex items-start justify-center pt-12 sm:pt-20 px-4 bg-black/65 backdrop-blur-md"
        style={{ paddingTop: 'max(env(safe-area-inset-top, 16px) + 28px, 48px)' }}
        onClick={onClose}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pencarian cepat materi dan kosakata"
          className="w-full max-w-2xl apple-card rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[78vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Search Input Header */}
          <div className="p-4 border-b border-[var(--line)] flex items-center gap-3 apple-sub-box">
            <Search className="w-5 h-5 text-[var(--text-tertiary)] shrink-0" aria-hidden="true" />
            <input
              ref={inputRef}
              type="text"
              role="combobox"
              aria-expanded={filteredItems.length > 0}
              aria-controls="search-results-list"
              aria-autocomplete="list"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari modul, tenses, fonetik IPA, kolokasi, IELTS..."
              className="w-full bg-transparent text-base text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] outline-none font-medium"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pencarian"
              className="p-2 min-h-[40px] min-w-[40px] rounded-xl hover:bg-[var(--ctrl)] text-[var(--text-tertiary)] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Results List */}
          <div
            id="search-results-list"
            role="listbox"
            aria-label="Hasil pencarian materi"
            className="overflow-y-auto p-2 space-y-1 flex-1 no-scrollbar"
          >
            {filteredItems.length === 0 ? (
              <div className="p-8 text-center space-y-2">
                <Compass className="w-8 h-8 text-[var(--text-tertiary)] mx-auto stroke-1" />
                <p className="text-sm font-bold text-[var(--text-primary)]">Tidak ada hasil yang cocok</p>
                <p className="text-xs text-[var(--text-secondary)]">
                  Coba kata kunci lain seperti "tenses", "ipa", "collocation", "passive", atau "ielts".
                </p>
              </div>
            ) : (
              filteredItems.map((item, index) => {
                const isSelected = index === selectedIndex;
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => item.action()}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={clsx(
                      'w-full p-3 min-h-[54px] rounded-2xl text-left transition-all flex items-center justify-between gap-3 cursor-pointer',
                      isSelected
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)] shadow-xs font-bold'
                        : 'hover:bg-[var(--ctrl)] text-[var(--text-primary)]',
                    )}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={clsx(
                          'p-2 rounded-xl shrink-0',
                          isSelected
                            ? 'bg-black/15 dark:bg-white/20 text-[var(--accent-ink)]'
                            : 'apple-sub-box text-[var(--text-primary)]',
                        )}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs sm:text-sm font-bold truncate">{item.title}</span>
                          {item.badge && (
                            <span
                              className={clsx(
                                'text-[10px] font-mono px-2 py-0.5 rounded-md font-bold shrink-0',
                                isSelected
                                  ? 'bg-black/15 dark:bg-white/20 text-[var(--accent-ink)]'
                                  : 'bg-[var(--ctrl)] text-[var(--text-primary)]',
                              )}
                            >
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p
                          className={clsx(
                            'text-[11px] truncate',
                            isSelected ? 'opacity-85' : 'text-[var(--text-tertiary)]',
                          )}
                        >
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <span
                        className={clsx(
                          'text-[10px] font-mono font-semibold hidden sm:inline-block px-2 py-0.5 rounded-md',
                          isSelected ? 'opacity-90' : 'text-[var(--text-tertiary)]',
                        )}
                      >
                        {item.category}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Footer Shortcut Guide */}
          <div className="p-3 border-t border-[var(--line)] apple-sub-box flex items-center justify-between text-[11px] font-mono text-[var(--text-tertiary)]">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 rounded apple-card text-[var(--text-primary)] text-[10px] font-bold">↑</kbd>
                <kbd className="px-1.5 py-0.5 rounded apple-card text-[var(--text-primary)] text-[10px] font-bold">↓</kbd>
                <span>Navigasi</span>
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 rounded apple-card text-[var(--text-primary)] text-[10px] font-bold">↵</kbd>
                <span>Pilih</span>
              </span>
            </div>
            <span className="hidden sm:inline font-medium">ESC untuk tutup</span>
          </div>
        </div>
      </div>
    </SheetPortal>
  );
}
