/**
 * Upword - Smart Roadmap Algorithmic Engine
 * Pure deterministic scheduling engine aligned with SLA communicative frequency,
 * CEFR placement start offsets, topic-matched labs, and Cambridge guided learning hours.
 */

import {
  RoadmapTargetId,
  RoadmapPresetMeta,
  RoadmapDayPlan,
  RoadmapTask,
  UserRoadmapProgress,
} from '@/types/roadmap';
import {
  CURRICULUM_META,
  TRACK_PREVIEWS,
  type CurriculumModuleMeta,
} from '@/data/curriculumMeta';

export const CAMBRIDGE_CEFR_HOURS: Record<'A1' | 'A2' | 'B1' | 'B2' | 'C1', number> = {
  A1: 95,
  A2: 190,
  B1: 375,
  B2: 550,
  C1: 750,
};

export function estimateHoursToNextCefr(
  currentCefr?: string,
  fallbackCefr: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' = 'A1',
): {
  currentCefr: string;
  nextCefr: string;
  hoursNeeded: number;
  cumulativeTargetHours: number;
} {
  const raw = (currentCefr || '').toUpperCase().trim();
  if (raw.includes('PRA-A1') || /\bA0\b/.test(raw) || raw.includes('LEVEL 0')) {
    return { currentCefr: 'Pra-A1', nextCefr: 'A1', hoursNeeded: 95, cumulativeTargetHours: 95 };
  }
  const match = raw.match(/\b(A1|A2|B1|B2|C1|C2)\b/);
  const band = (match ? match[1] : fallbackCefr) as 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  if (band === 'A1') {
    return { currentCefr: 'A1', nextCefr: 'A2', hoursNeeded: 95, cumulativeTargetHours: 190 };
  }
  if (band === 'A2') {
    return { currentCefr: 'A2', nextCefr: 'B1', hoursNeeded: 185, cumulativeTargetHours: 375 };
  }
  if (band === 'B1') {
    return { currentCefr: 'B1', nextCefr: 'B2', hoursNeeded: 175, cumulativeTargetHours: 550 };
  }
  if (band === 'B2') {
    return { currentCefr: 'B2', nextCefr: 'C1', hoursNeeded: 200, cumulativeTargetHours: 750 };
  }
  return { currentCefr: 'C1', nextCefr: 'C1+ / Band 8.5', hoursNeeded: 150, cumulativeTargetHours: 900 };
}

export const ROADMAP_PRESETS: RoadmapPresetMeta[] = [
  {
    id: 'foundation-30',
    title: 'Sprint Fondasi Inti (30 Hari)',
    badge: 'Level 0 - A2 · Ritme Harian',
    durationDays: 30,
    estimatedHours: 15,
    description:
      'Ritme terstruktur 30 hari (~25 mnt/hari) mencakup bunyi IPA prioritas, kalimat nominal/verbal, Present/Past/Future inti, modals, dan kosakata dasar (standar penuh A2 Cambridge ~190 jam kumulatif).',
    targetAudience:
      'Pemula mutlak atau pembelajar yang ingin menambal pondasi grammar & pelafalan sebelum naik ke B1.',
    accentColor: '#b81d18',
  },
  {
    id: 'ielts-60',
    title: 'IELTS Academic Sprint (60 Hari)',
    badge: 'Target Band 6.5 - 7.5+ · B1+',
    durationDays: 60,
    estimatedHours: 35,
    description:
      'Jalur intensif 60 hari dari level CEFR awalmu: tata bahasa kompleks, kolokasi akademis, Listening/Speaking CBT, Task 1 & 2 PEEL, dan 6 paket Reading Mock (efektif optimal mulai level B1+).',
    targetAudience:
      'Calon penerima beasiswa (LPDP, AAS, Chevening) & pendaftar universitas luar negeri.',
    accentColor: '#f7ffb8',
  },
  {
    id: 'toefl-60',
    title: 'TOEFL iBT Format 2026 (60 Hari)',
    badge: 'Skala Baru Band 1-6 (Target 5.0+)',
    durationDays: 60,
    estimatedHours: 35,
    description:
      'Selaras penuh dengan pembaruan ETS Januari 2026 (~90 mnt adaptif, skala Band 1.0-6.0 / transisi 0-120): Complete the Words, Build a Sentence, Write an Email, Academic Discussion, Listen & Repeat, dan Interview.',
    targetAudience:
      'Pendaftar studi luar negeri & profesional target TOEFL iBT 2026 (tersedia juga jalur terpisah TOEFL ITP di menu Ujian).',
    accentColor: '#ff97ca',
  },
  {
    id: 'academic-writing-30',
    title: 'Academic & Paragraph Writing (30 Hari)',
    badge: 'Paragraf A2 ke Esai C1',
    durationDays: 30,
    estimatedHours: 18,
    description:
      'Latihan menulis bertahap dari kalimat & paragraf PEEL hingga esai 4 paragraf, hedging language, nominalisasi, reduksi klausa, dan evaluasi 4 kriteria.',
    targetAudience:
      'Mahasiswa, akademisi, dan profesional yang ingin menulis email akademis, laporan, atau esai IELTS/TOEFL.',
    accentColor: '#dbaaf4',
  },
];

/**
 * Curated 30-day Foundation sequence aligned with communicative frequency:
 * Brings Present, Past Simple, and Future dimensions directly into the 30-day sprint
 * instead of cycling only modules 1-20.
 */
const FOUNDATION_30_MODULE_IDS: string[] = [
  // Phase 1 (Days 1-10): Sounds, Core Sentences, Pronouns, Present & Past Simple early!
  'modul-00a-alphabet-phonetics',
  'modul-01b-core-pronunciation-id',
  'modul-00c-greetings-social-expressions',
  'modul-00b-numbers-colors-time',
  'modul-01-subject-pronouns',
  'modul-02-to-be-foundations',
  'modul-05-subject-verb-agreement-fundamental',
  'modul-04-do-does-did-operator',
  'modul-00d-5w1h-basic-questions',
  'modul-26-present-dimensions',
  // Phase 2 (Days 11-20): Past & Future Timelines, Nouns, Articles, Modals & Prepositions
  'modul-27-past-dimensions',
  'modul-28-future-dimensions',
  'modul-03-have-has-had-mastery',
  'modul-06-noun-types',
  'modul-07-countable-uncountable',
  'modul-08-articles-system',
  'modul-10-quantifiers-distributives',
  'modul-14-modals-auxiliaries',
  'modul-20-prepositions-hierarchy',
  'modul-09-pronoun-declension-advanced',
  // Phase 3 (Days 21-30): Core Verb Logic, Adjectives, 5 Patterns, SVA & Bridge to B1
  'modul-11-core-verb-types',
  'modul-12-stative-vs-dynamic-verbs',
  'modul-13-linking-verbs',
  'modul-15-semi-modals-phrasals',
  'modul-16-royal-order-adjectives',
  'modul-17-participle-adjectives',
  'modul-18-comparative-superlative',
  'modul-19-adverbs-placement',
  'modul-23-five-sentence-patterns',
  'modul-29-passive-voice',
];

const WRITING_30_MODULE_IDS: string[] = [
  'modul-07-countable-uncountable',
  'modul-08-articles-system',
  'modul-11-core-verb-types',
  'modul-12-stative-vs-dynamic-verbs',
  'modul-13-linking-verbs',
  'modul-14-modals-auxiliaries',
  'modul-16-royal-order-adjectives',
  'modul-18-comparative-superlative',
  'modul-19-adverbs-placement',
  'modul-20-prepositions-hierarchy',
  'modul-21-dependent-prepositions',
  'modul-22-clause-anatomy',
  'modul-23-five-sentence-patterns',
  'modul-24-subject-verb-agreement-advanced',
  'modul-25-sentence-errors-elimination',
  'modul-26-present-dimensions',
  'modul-27-past-dimensions',
  'modul-28-future-dimensions',
  'modul-29-passive-voice',
  'modul-30-conditionals-logic',
  'modul-31-conjunctions-transitions',
  'modul-32-relative-clauses',
  'modul-33-noun-clauses-embedded-questions',
  'modul-34-subjunctive-and-inversion',
  'modul-35-participle-clauses-register-mastery',
];

function getModuleById(id: string): CurriculumModuleMeta {
  return CURRICULUM_META.find((m) => m.id === id) || CURRICULUM_META[0];
}

function getCefrStartModuleIndex(cefrLevel?: string): number {
  const lvl = (cefrLevel || '').toUpperCase();
  if (lvl.startsWith('C1') || lvl.startsWith('C2')) return 26;
  if (lvl.startsWith('B2')) return 21;
  if (lvl.startsWith('B1')) return 14;
  if (lvl.startsWith('A2')) return 8;
  return 0;
}

function resolveMatchedLabForModule(
  moduleId: string,
  targetId: RoadmapTargetId,
  day: number,
): {
  targetTab: string;
  title: string;
  subtitle: string;
  targetOptions?: RoadmapTask['targetOptions'];
} {
  if (moduleId.includes('alphabet') || moduleId.includes('phonetics') || moduleId.includes('greetings')) {
    return {
      targetTab: 'phonetics',
      title: 'Lab Fonetik IPA & Prioritas Bunyi Indonesia',
      subtitle: 'Latih vokal pendek/panjang, konsonan akhir, word stress & shadowing mic',
    };
  }
  if (moduleId.includes('preposition') || moduleId.includes('countable') || moduleId.includes('articles')) {
    return {
      targetTab: 'collocations',
      title: 'Latihan Preposisi & Kolokasi Akademis',
      subtitle: 'Kunci pasangan preposisi tetap & hindari terjemahan harfiah Indonesia',
    };
  }
  if (moduleId.includes('present') || moduleId.includes('past') || moduleId.includes('future') || moduleId.includes('modal')) {
    return {
      targetTab: 'matrices',
      title: 'Matriks 16 Tenses & Irregular Verbs',
      subtitle: 'Visualisasikan dimensi waktu dan tes hafalan V1-V2-V3',
    };
  }
  if (moduleId.includes('passive') || moduleId.includes('clause') || moduleId.includes('participle') || moduleId.includes('subjunctive') || moduleId.includes('conditional')) {
    return {
      targetTab: 'syntax',
      title: 'Syntax Paraphraser & Reduksi Klausa',
      subtitle: 'Transformasi aktif-pasif, nominalisasi & klausa bertingkat C1',
    };
  }
  if (targetId === 'ielts-60' || targetId === 'toefl-60') {
    const examCycle = day % 4;
    if (examCycle === 0) {
      return {
        targetTab: 'listening',
        title: 'Listening Comprehension & CBT Studio',
        subtitle: 'Latih 1x putar audio dialog & kuliah akademis dengan catatan aktif',
      };
    }
    if (examCycle === 1) {
      return {
        targetTab: 'speaking',
        title: targetId === 'toefl-60'
          ? 'Speaking 2026: Listen & Repeat + Interview'
          : 'Speaking Cue-Card Simulator',
        subtitle: 'Rekam jawaban berwaktu & ukur tempo WPM, filler, serta estimasi Band',
      };
    }
    if (examCycle === 2) {
      return {
        targetTab: 'writing-pad',
        title: targetId === 'toefl-60'
          ? 'Writing Pad: Email & Academic Discussion'
          : 'Writing Pad: Kerangka PEEL & Band Grader',
        subtitle: 'Tulis respons akademis terarah lengkap dengan evaluasi 4 kriteria',
      };
    }
    return {
      targetTab: 'practice',
      title: 'Reading Lab & Grammar Doctor',
      subtitle: 'Latihan teks ilmiah & deteksi kesalahan struktur berwaktu',
      targetOptions: { subMode: targetId === 'ielts-60' ? 'ielts' : 'doctor' },
    };
  }
  if (targetId === 'academic-writing-30') {
    return {
      targetTab: 'writing-pad',
      title: 'Writing Studio: Paragraf Bertahap & Linter',
      subtitle: 'Terapkan materi hari ini langsung ke tulisanmu dengan detektor L1',
    };
  }
  return {
    targetTab: 'exercises',
    title: 'Exercises Terstruktur: Latihan Produksi Aktif',
    subtitle: 'Uji rumus & pantangan materi hari ini dengan soal ketik aktif',
  };
}

interface TrackDayItem {
  trackSlug: string;
  lessonSlug: string;
  title: string;
  subtitle: string;
}

function collectTrackLessons(trackSlugs: string[]): TrackDayItem[] {
  const items: TrackDayItem[] = [];
  for (const slug of trackSlugs) {
    const tr = TRACK_PREVIEWS.find((t) => t.slug === slug);
    if (!tr) continue;
    for (const les of tr.lessons) {
      items.push({
        trackSlug: tr.slug,
        lessonSlug: les.slug,
        title: `${tr.title}: ${les.title}`,
        subtitle: les.summary,
      });
    }
  }
  return items;
}

/**
 * Builds day-by-day balanced syllabus (Input/Theory + Matched Lab/Practice + Spaced Review)
 * with CEFR-aware start offset and zero repeated Module 35 days.
 */
export function generateRoadmap(targetId: RoadmapTargetId, cefrLevel?: string): UserRoadmapProgress {
  const preset = ROADMAP_PRESETS.find((p) => p.id === targetId) || ROADMAP_PRESETS[0];
  const totalDays = preset.durationDays;
  const days: RoadmapDayPlan[] = [];
  const cefrStartIdx = getCefrStartModuleIndex(cefrLevel);

  if (targetId === 'foundation-30') {
    const startOffset = cefrLevel && ['B1', 'B2', 'C1'].includes(cefrLevel.toUpperCase()) ? 6 : 0;
    const sequence = [
      ...FOUNDATION_30_MODULE_IDS.slice(startOffset),
      ...FOUNDATION_30_MODULE_IDS.slice(0, startOffset),
    ];

    for (let day = 1; day <= totalDays; day++) {
      const phase = day <= 10 ? 1 : day <= 20 ? 2 : 3;
      const phaseName =
        phase === 1
          ? 'Fase 1: Bunyi, Kalimat Inti & Present/Past Dasar'
          : phase === 2
            ? 'Fase 2: Dimensi Waktu, Nomina, Modals & Preposisi'
            : 'Fase 3: Pola Kalimat, SVA & Jembatan B1';

      const curMod = getModuleById(sequence[(day - 1) % sequence.length]);
      const matchedLab = resolveMatchedLabForModule(curMod.id, targetId, day);

      const tasks: RoadmapTask[] = [
        {
          id: `task_d${day}_theory`,
          type: 'module',
          title: `Bab ${String(curMod.moduleNumber).padStart(2, '0')}: ${curMod.title}`,
          subtitle: curMod.subtitle,
          estimatedMinutes: 9,
          targetTab: 'modules',
          targetOptions: { topicId: curMod.id },
          completed: false,
        },
        {
          id: `task_d${day}_lab`,
          type: 'lab',
          title: matchedLab.title,
          subtitle: matchedLab.subtitle,
          estimatedMinutes: 8,
          targetTab: matchedLab.targetTab,
          targetOptions: matchedLab.targetOptions,
          completed: false,
        },
        {
          id: `task_d${day}_srs`,
          type: 'flashcard',
          title: day % 3 === 0 ? 'Bacaan Bertingkat & Mistake Review' : 'Vocabulary Flashcards (10 Kata)',
          subtitle:
            day % 3 === 0
              ? 'Input kontekstual + tuntaskan soal keliru yang jatuh tempo'
              : 'Pengulangan memori spasial Leitner harian',
          estimatedMinutes: 6,
          targetTab: day % 3 === 0 ? 'graded-reading' : 'flashcards',
          completed: false,
        },
      ];

      days.push({
        dayNumber: day,
        themeTitle: `Hari ${day}: ${curMod.title}`,
        phase,
        phaseName,
        tasks,
        isCurrentDay: day === 1,
        isUnlocked: day === 1,
        isCompleted: false,
      });
    }
  } else if (targetId === 'ielts-60' || targetId === 'toefl-60') {
    const isIelts = targetId === 'ielts-60';
    // Default exam learners who haven't taken diagnostic start at B1 entry (idx 12), or their exact CEFR start
    const examStartIdx = cefrLevel ? cefrStartIdx : 12;
    const remainingCoreModules = CURRICULUM_META.slice(examStartIdx);
    const examTrackPool = collectTrackLessons(
      isIelts
        ? ['ielts-prep', 'reading-writing-workshop', 'vocabulary-mastery', 'conversation-english']
        : ['toefl-prep', 'reading-writing-workshop', 'vocabulary-mastery', 'conversation-english'],
    );

    for (let day = 1; day <= totalDays; day++) {
      const phase = day <= 20 ? 1 : day <= 40 ? 2 : 3;
      const phaseName = isIelts
        ? phase === 1
          ? 'Fase 1: Grammatical Range & Academic Precision'
          : phase === 2
            ? 'Fase 2: Collocations, Reading & Task 1/2 Blueprint'
            : 'Fase 3: 4-Skill Simulasi IELTS & Band Calibration'
        : phase === 1
          ? 'Fase 1: Sintaks Formal & Akurasi Kalimat Cepat'
          : phase === 2
            ? 'Fase 2: Format TOEFL iBT 2026 (Adaptive & New Tasks)'
            : 'Fase 3: Simulasi Penuh 4-Skill & Kalibrasi Band 1-6';

      const coreIndex = day - 1;
      const useCoreModule = coreIndex < remainingCoreModules.length;
      const curMod = useCoreModule ? remainingCoreModules[coreIndex] : null;
      const trackLesson = !useCoreModule
        ? examTrackPool[(coreIndex - remainingCoreModules.length) % Math.max(1, examTrackPool.length)]
        : null;

      const step1Task: RoadmapTask = curMod
        ? {
            id: `task_d${day}_theory`,
            type: 'module',
            title: `Bab ${String(curMod.moduleNumber).padStart(2, '0')}: ${curMod.title}`,
            subtitle: curMod.subtitle,
            estimatedMinutes: 10,
            targetTab: 'modules',
            targetOptions: { topicId: curMod.id },
            completed: false,
          }
        : {
            id: `task_d${day}_theory`,
            type: 'module',
            title: trackLesson ? trackLesson.title : 'Strategi Ujian & Bedah Rubrik',
            subtitle: trackLesson ? trackLesson.subtitle : 'Pendalaman taktik ujian internasional',
            estimatedMinutes: 10,
            targetTab: 'tracks',
            targetOptions: trackLesson
              ? { trackSlug: trackLesson.trackSlug, lessonSlug: trackLesson.lessonSlug }
              : undefined,
            completed: false,
          };

      const matchedLab = resolveMatchedLabForModule(
        curMod ? curMod.id : `exam-phase-${day}`,
        targetId,
        day,
      );

      const tasks: RoadmapTask[] = [
        step1Task,
        {
          id: `task_d${day}_lab`,
          type: 'lab',
          title: matchedLab.title,
          subtitle: matchedLab.subtitle,
          estimatedMinutes: 9,
          targetTab: matchedLab.targetTab,
          targetOptions: matchedLab.targetOptions,
          completed: false,
        },
        {
          id: `task_d${day}_srs`,
          type: 'vault',
          title: day % 2 === 0 ? 'Mistake Review & Bacaan Bertingkat' : 'Register Akademis AWL & Vocabulary',
          subtitle:
            day % 2 === 0
              ? 'Tuntaskan soal yang pernah salah agar tidak terulang saat tes'
              : 'Perkuat kosakata akademis high-yield untuk Reading & Writing',
          estimatedMinutes: 6,
          targetTab: day % 2 === 0 ? 'vault' : 'vocabulary',
          completed: false,
        },
      ];

      days.push({
        dayNumber: day,
        themeTitle: `Hari ${day}: ${curMod ? curMod.title : trackLesson?.title || 'Simulasi Terpadu'}`,
        phase,
        phaseName,
        tasks,
        isCurrentDay: day === 1,
        isUnlocked: day === 1,
        isCompleted: false,
      });
    }
  } else {
    // academic-writing-30: Progressive sentence -> paragraph -> PEEL essay
    const writingTrackLessons = collectTrackLessons(['reading-writing-workshop', 'vocabulary-mastery']);
    for (let day = 1; day <= totalDays; day++) {
      const phase = day <= 10 ? 1 : day <= 20 ? 2 : 3;
      const phaseName =
        phase === 1
          ? 'Fase 1: Struktur Kalimat, Paragraf & Anti-Jebakan L1'
          : phase === 2
            ? 'Fase 2: Arsitektur Paragraf PEEL & Cohesion'
            : 'Fase 3: Retorika Akademis, Parafrase & Esai 4 Kriteria';

      const useWritingMod = day - 1 < WRITING_30_MODULE_IDS.length;
      const curMod = useWritingMod ? getModuleById(WRITING_30_MODULE_IDS[day - 1]) : null;
      const trackLes = !useWritingMod
        ? writingTrackLessons[(day - 1 - WRITING_30_MODULE_IDS.length) % Math.max(1, writingTrackLessons.length)]
        : null;

      const tasks: RoadmapTask[] = [
        curMod
          ? {
              id: `task_d${day}_theory`,
              type: 'module',
              title: `Bab ${String(curMod.moduleNumber).padStart(2, '0')}: ${curMod.title}`,
              subtitle: curMod.subtitle,
              estimatedMinutes: 9,
              targetTab: 'modules',
              targetOptions: { topicId: curMod.id },
              completed: false,
            }
          : {
              id: `task_d${day}_theory`,
              type: 'module',
              title: trackLes?.title || 'Academic Writing Workshop',
              subtitle: trackLes?.subtitle || 'Pendalaman argumen, kohesi & parafrase',
              estimatedMinutes: 9,
              targetTab: 'tracks',
              targetOptions: trackLes
                ? { trackSlug: trackLes.trackSlug, lessonSlug: trackLes.lessonSlug }
                : undefined,
              completed: false,
            },
        {
          id: `task_d${day}_lab`,
          type: 'lab',
          title: day % 2 === 0 ? 'Writing Studio: Paragraf & Band Grader' : 'Diksi Kolokasi Akademis ACL',
          subtitle: 'Praktik langsung menyusun argumen dengan detektor jebakan L1',
          estimatedMinutes: 9,
          targetTab: day % 2 === 0 ? 'writing-pad' : 'collocations',
          completed: false,
        },
        {
          id: `task_d${day}_srs`,
          type: 'vault',
          title: 'Evaluasi Mistake Review & Register C1',
          subtitle: 'Ulangi kesalahan tata bahasa dan tingkatkan variasi kosakata',
          estimatedMinutes: 5,
          targetTab: day % 2 === 0 ? 'vault' : 'vocabulary',
          completed: false,
        },
      ];

      days.push({
        dayNumber: day,
        themeTitle: `Hari ${day}: ${curMod ? curMod.title : trackLes?.title || 'Writing Workshop'}`,
        phase,
        phaseName,
        tasks,
        isCurrentDay: day === 1,
        isUnlocked: day === 1,
        isCompleted: false,
      });
    }
  }

  const now = new Date().toISOString();
  return {
    targetId,
    targetTitle: preset.title,
    totalDays,
    startDate: now,
    lastActiveDate: now,
    currentDayIndex: 0,
    days,
    diagnosticLevelAtStart: cefrLevel,
  };
}

/**
 * Marks a specific task inside the roadmap as complete and advances days if all tasks done.
 */
export function markRoadmapTaskCompleted(
  roadmap: UserRoadmapProgress,
  taskId: string,
): UserRoadmapProgress {
  const updatedDays = roadmap.days.map((dayPlan) => {
    const updatedTasks = dayPlan.tasks.map((task) => {
      if (task.id === taskId) {
        return {
          ...task,
          completed: true,
          completedAt: new Date().toISOString(),
        };
      }
      return task;
    });

    const isAllTasksCompleted = updatedTasks.every((t) => t.completed);
    return {
      ...dayPlan,
      tasks: updatedTasks,
      isCompleted: isAllTasksCompleted,
    };
  });

  let newCurrentDayIdx = roadmap.currentDayIndex;
  const currentDay = updatedDays[newCurrentDayIdx];

  if (currentDay && currentDay.isCompleted) {
    if (newCurrentDayIdx + 1 < updatedDays.length) {
      newCurrentDayIdx += 1;
      updatedDays[newCurrentDayIdx].isUnlocked = true;
    }
  }

  updatedDays.forEach((d, idx) => {
    d.isCurrentDay = idx === newCurrentDayIdx;
  });

  return {
    ...roadmap,
    days: updatedDays,
    currentDayIndex: newCurrentDayIdx,
    lastActiveDate: new Date().toISOString(),
  };
}

/**
 * Toggles completion state of a specific task inside the roadmap.
 */
export function toggleRoadmapTask(
  roadmap: UserRoadmapProgress,
  taskId: string,
): { roadmap: UserRoadmapProgress; becameCompleted: boolean } {
  let becameCompleted = false;

  const updatedDays = roadmap.days.map((dayPlan) => {
    const updatedTasks = dayPlan.tasks.map((task) => {
      if (task.id === taskId) {
        const nextCompleted = !task.completed;
        if (nextCompleted) becameCompleted = true;
        return {
          ...task,
          completed: nextCompleted,
          completedAt: nextCompleted ? new Date().toISOString() : undefined,
        };
      }
      return task;
    });

    return {
      ...dayPlan,
      tasks: updatedTasks,
      isCompleted: updatedTasks.every((t) => t.completed),
    };
  });

  let newCurrentDayIdx = roadmap.currentDayIndex;
  const currentDay = updatedDays[newCurrentDayIdx];
  if (currentDay && currentDay.isCompleted && newCurrentDayIdx + 1 < updatedDays.length) {
    newCurrentDayIdx += 1;
    updatedDays[newCurrentDayIdx].isUnlocked = true;
  }

  updatedDays.forEach((d, idx) => {
    d.isCurrentDay = idx === newCurrentDayIdx;
  });

  return {
    roadmap: {
      ...roadmap,
      days: updatedDays,
      currentDayIndex: newCurrentDayIdx,
      lastActiveDate: new Date().toISOString(),
    },
    becameCompleted,
  };
}

/**
 * Automatically detects outside-roadmap progress (e.g. user read a topic in ModulesView)
 * and marks corresponding tasks completed.
 */
export function syncRoadmapWithExternalActivity(
  roadmap: UserRoadmapProgress,
  opts: { topicId?: string; practiceDone?: boolean; flashcardDone?: boolean },
): UserRoadmapProgress {
  if (!opts.topicId && !opts.practiceDone && !opts.flashcardDone) return roadmap;

  let hasChanged = false;
  const updatedDays = roadmap.days.map((dayPlan) => {
    const updatedTasks = dayPlan.tasks.map((task) => {
      if (task.completed) return task;

      if (opts.topicId && task.type === 'module' && task.targetOptions?.topicId === opts.topicId) {
        hasChanged = true;
        return { ...task, completed: true, completedAt: new Date().toISOString() };
      }
      return task;
    });

    return {
      ...dayPlan,
      tasks: updatedTasks,
      isCompleted: updatedTasks.every((t) => t.completed),
    };
  });

  if (!hasChanged) return roadmap;

  let activeIdx = roadmap.currentDayIndex;
  while (activeIdx < updatedDays.length && updatedDays[activeIdx].isCompleted) {
    if (activeIdx + 1 < updatedDays.length) {
      activeIdx += 1;
      updatedDays[activeIdx].isUnlocked = true;
    } else {
      break;
    }
  }

  updatedDays.forEach((d, idx) => {
    d.isCurrentDay = idx === activeIdx;
  });

  return {
    ...roadmap,
    days: updatedDays,
    currentDayIndex: activeIdx,
    lastActiveDate: new Date().toISOString(),
  };
}

/**
 * Returns the current active day plan, or the first incomplete day.
 */
export function getActiveDayPlan(roadmap: UserRoadmapProgress): RoadmapDayPlan {
  return roadmap.days[roadmap.currentDayIndex] || roadmap.days[0];
}
