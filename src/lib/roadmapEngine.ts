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
  ACTIVE_CURRICULUM_ID_SET,
  CURRICULUM_META,
  LEGACY_MODULE_CREDIT_ALIASES,
  RELOCATED_MODULE_TO_LESSON_SLUG,
  TRACK_PREVIEWS,
  resolveModuleId,
  type CurriculumModuleMeta,
} from '@/data/curriculumMeta';
import { getLessonBySlug } from '@/data/tracks';

export const CURRENT_ROADMAP_VERSION = 4;

export type VersionedUserRoadmapProgress = UserRoadmapProgress & {
  roadmapVersion?: number;
};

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
    badge: 'A1 - A2 · Ritme Harian',
    durationDays: 30,
    estimatedHours: 15,
    description:
      'Ritme terstruktur 30 hari (~25 mnt/hari) mencakup Pronoun & To Be, kalimat nominal/verbal, Present/Past/Future inti, modals, dan kosakata dasar (standar penuh A2 Cambridge ~190 jam kumulatif).',
    targetAudience:
      'Pembelajar awal atau menengah yang ingin mengokohkan fondasi kalimat inti sebelum naik ke B1.',
    accentColor: '#b81d18',
  },
  {
    id: 'ielts-60',
    title: 'IELTS Academic Sprint (60 Hari)',
    badge: 'Target Band 6.5 - 7.5+ · B1+',
    durationDays: 60,
    estimatedHours: 35,
    description:
      'Jalur intensif 60 hari dari level CEFR awalmu: tata bahasa kompleks, kolokasi akademis, Listening/Speaking CBT, Task 1 & 2 PEEL, dan paket simulasi IELTS Academic (efektif optimal mulai level B1+).',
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
 * Curated 27-module Foundation core sequence aligned with the 2026+ spiral CEFR progression
 * (paired with 3 interleaved mandatory Track lessons on Days 6, 16, and 24 for 30 total days;
 * Prolog Grammar & Tenses open Fase 1, Have/Has/Had sits strictly before Tenses, zero optional enrichment).
 */
export const FOUNDATION_30_MODULE_IDS: string[] = [
  // Phase 1 (10 A1 modules): Prolog Grammar & Tenses + Core Sentence Architecture
  'modul-a1-prolog-grammar-map',
  'modul-a1-prolog-tenses-map',
  'modul-01-subject-pronouns',
  'modul-01b-object-pronouns',
  'modul-01c-dummy-it-there',
  'modul-02-to-be-foundations',
  'modul-05-subject-verb-agreement-fundamental',
  'modul-04-do-does-did-operator',
  'modul-00d-5w1h-basic-questions',
  'modul-a1-imperatives-basic-connectors',
  // Phase 2 (12 A2 modules): Nouns, Articles, Prepositions, Have/Has/Had BEFORE Tenses, Core Verbs & Word Formation
  'modul-07-countable-uncountable',
  'modul-08-articles-system',
  'modul-10-quantifiers-distributives',
  'modul-09-pronoun-declension-advanced',
  'modul-20-prepositions-hierarchy',
  'modul-03-have-has-had-mastery',
  'modul-26-present-dimensions',
  'modul-27-past-dimensions',
  'modul-a2-past-simple-vs-present-perfect',
  'modul-28-future-dimensions',
  'modul-a2-core-verb-patterns-and-clauses',
  'modul-a2-spelling-word-formation',
  // Phase 3 (5 B1 bridge modules): Stative/Linking, Gerunds, Modals, Early Conditionals & Defining Relative Clauses
  'modul-12-stative-vs-dynamic-verbs',
  'modul-b1-gerunds-infinitives',
  'modul-14-modals-auxiliaries',
  'modul-b1-conditionals-basic',
  'modul-b1-defining-relative-clauses',
];

type FoundationDaySlot =
  | { kind: 'module'; moduleId: string }
  | { kind: 'track'; trackSlug: string; lessonSlug: string };

const FOUNDATION_30_TRACK_INTERLEAVES: Readonly<
  Record<number, { trackSlug: string; lessonSlug: string }>
> = {
  6: {
    trackSlug: 'pronunciation-speaking',
    lessonSlug: 'spelling-numbers-dictation-survival',
  },
  16: {
    trackSlug: 'vocabulary-mastery',
    lessonSlug: 'word-formation-prefixes-suffixes',
  },
  24: {
    trackSlug: 'pronunciation-speaking',
    lessonSlug: 'spoken-pragmatics-repair-and-circumlocution',
  },
};

function buildFoundation30Slots(cefrLevel?: string): FoundationDaySlot[] {
  const startOffset =
    cefrLevel && /\b(B1|B2|C1|C2)\b/i.test(cefrLevel) ? 10 : 0;
  const sequence = [
    ...FOUNDATION_30_MODULE_IDS.slice(startOffset),
    ...FOUNDATION_30_MODULE_IDS.slice(0, startOffset),
  ];

  const slots: FoundationDaySlot[] = [];
  let coreCursor = 0;
  for (let day = 1; day <= 30; day++) {
    const interleave = FOUNDATION_30_TRACK_INTERLEAVES[day];
    if (interleave) {
      slots.push({
        kind: 'track',
        trackSlug: interleave.trackSlug,
        lessonSlug: interleave.lessonSlug,
      });
    } else {
      slots.push({
        kind: 'module',
        moduleId: sequence[coreCursor % sequence.length],
      });
      coreCursor += 1;
    }
  }
  return slots;
}

const WRITING_30_MODULE_IDS: string[] = [
  'modul-07-countable-uncountable',
  'modul-08-articles-system',
  'modul-20-prepositions-hierarchy',
  'modul-03-have-has-had-mastery',
  'modul-26-present-dimensions',
  'modul-27-past-dimensions',
  'modul-a2-past-simple-vs-present-perfect',
  'modul-28-future-dimensions',
  'modul-a2-core-verb-patterns-and-clauses',
  'modul-a2-spelling-word-formation',
  'modul-12-stative-vs-dynamic-verbs',
  'modul-b1-gerunds-infinitives',
  'modul-14-modals-auxiliaries',
  'modul-18-comparative-superlative',
  'modul-b1-conditionals-basic',
  'modul-b1-defining-relative-clauses',
  'modul-29-passive-voice',
  'modul-b2-perfect-continuous-future-perfect',
  'modul-22-clause-anatomy',
  'modul-24-subject-verb-agreement-advanced',
  'modul-25-sentence-errors-elimination',
  'modul-31-conjunctions-transitions',
  'modul-c1-parallelism-syntax',
  'modul-b2-discourse-cohesion',
  'modul-35-participle-clauses-register-mastery',
];

function getModuleById(id: string): CurriculumModuleMeta {
  const resolved = resolveModuleId(id);
  return CURRICULUM_META.find((m) => m.id === resolved) || CURRICULUM_META[0];
}

function findCefrBandStartIndex(band: CurriculumModuleMeta['cefrBand']): number {
  const idx = CURRICULUM_META.findIndex((m) => m.cefrBand === band);
  return idx >= 0 ? idx : 0;
}

export function getCefrStartModuleIndex(cefrLevel?: string): number {
  const lvl = (cefrLevel || '').toUpperCase();
  if (/\b(C1|C2)\b/.test(lvl)) return findCefrBandStartIndex('C1');
  if (/\bB2\b/.test(lvl)) return findCefrBandStartIndex('B2');
  if (/\bB1\b/.test(lvl)) return findCefrBandStartIndex('B1');
  if (/\bA2\b/.test(lvl)) return findCefrBandStartIndex('A2');
  return findCefrBandStartIndex('A1');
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
  if (
    moduleId.includes('greetings') ||
    moduleId.includes('spelling-numbers') ||
    moduleId.includes('spoken-pragmatics')
  ) {
    return {
      targetTab: 'phonetics',
      title: 'Lab Fonetik IPA & Prioritas Bunyi Indonesia',
      subtitle: 'Latih vokal pendek/panjang, konsonan akhir, word stress & shadowing mic',
    };
  }
  if (
    moduleId.includes('preposition') ||
    moduleId.includes('countable') ||
    moduleId.includes('articles') ||
    moduleId.includes('word-formation')
  ) {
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

const SPOKEN_EXAM_PREP_SLUGS = new Set([
  'spoken-pragmatics-repair-and-circumlocution',
  'structured-spoken-argumentation-interview',
  'word-stress-endings-and-weak-forms',
  'thought-group-chunking-and-pragmatic-intonation',
]);

function collectTrackLessons(trackSlugs: string[], examSpokenSubsetOnly = false): TrackDayItem[] {
  const items: TrackDayItem[] = [];
  for (const slug of trackSlugs) {
    const tr = TRACK_PREVIEWS.find((t) => t.slug === slug);
    if (!tr) continue;
    for (const les of tr.lessons) {
      if (examSpokenSubsetOnly && slug === 'pronunciation-speaking' && !SPOKEN_EXAM_PREP_SLUGS.has(les.slug)) {
        continue;
      }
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
 * with dynamic CEFR-aware start offset and zero repeated Module 35 days.
 */
export function generateRoadmap(
  targetId: RoadmapTargetId,
  cefrLevel?: string,
): VersionedUserRoadmapProgress {
  const preset = ROADMAP_PRESETS.find((p) => p.id === targetId) || ROADMAP_PRESETS[0];
  const totalDays = preset.durationDays;
  const days: RoadmapDayPlan[] = [];
  const hasExplicitCefr = Boolean(cefrLevel && /\b(A1|A2|B1|B2|C1|C2)\b/i.test(cefrLevel));
  const cefrStartIdx = getCefrStartModuleIndex(cefrLevel);

  if (targetId === 'foundation-30') {
    const slots = buildFoundation30Slots(cefrLevel);

    for (let day = 1; day <= totalDays; day++) {
      const phase = day <= 10 ? 1 : day <= 20 ? 2 : 3;
      const phaseName =
        phase === 1
          ? 'Fase 1: Prolog Peta Grammar/Tenses, Kalimat Inti & Dikte Dasar'
          : phase === 2
            ? 'Fase 2: Nomina, Artikel, Preposisi, Have/Has/Had & Tenses Inti'
            : 'Fase 3: Word Formation, Pola Kata Kerja, Modals & Jembatan B1';

      const slot = slots[(day - 1) % slots.length];
      let step1Task: RoadmapTask;
      let daySubjectTitle: string;
      let labHintKey: string;

      if (slot.kind === 'track') {
        const resolvedLesson = getLessonBySlug(slot.trackSlug, slot.lessonSlug);
        daySubjectTitle = resolvedLesson
          ? `${resolvedLesson.track.title}: ${resolvedLesson.lesson.title}`
          : slot.lessonSlug;
        labHintKey = slot.lessonSlug;
        step1Task = {
          id: `task_d${day}_theory`,
          type: 'module',
          title: daySubjectTitle,
          subtitle:
            resolvedLesson?.lesson.summary ||
            'Unit spesialisasi wajib untuk memperkuat dikte, ejaan, dan komunikasi praktis',
          estimatedMinutes: 9,
          targetTab: 'tracks',
          targetOptions: {
            trackSlug: resolvedLesson?.track.slug || slot.trackSlug,
            lessonSlug: resolvedLesson?.lesson.slug || slot.lessonSlug,
          },
          completed: false,
        };
      } else {
        const curMod = getModuleById(slot.moduleId);
        daySubjectTitle = curMod.title;
        labHintKey = curMod.id;
        step1Task = {
          id: `task_d${day}_theory`,
          type: 'module',
          title: `Bab ${String(curMod.moduleNumber).padStart(2, '0')}: ${curMod.title}`,
          subtitle: curMod.subtitle,
          estimatedMinutes: 9,
          targetTab: 'modules',
          targetOptions: { topicId: curMod.id },
          completed: false,
        };
      }

      const matchedLab = resolveMatchedLabForModule(labHintKey, targetId, day);

      const tasks: RoadmapTask[] = [
        step1Task,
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
        themeTitle: `Hari ${day}: ${daySubjectTitle}`,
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
    const b1EntryIdx = findCefrBandStartIndex('B1');
    const examStartIdx = hasExplicitCefr ? cefrStartIdx : b1EntryIdx;
    const remainingCoreModules = CURRICULUM_META.slice(examStartIdx).filter(
      (m) => !m.isOptionalEnrichment,
    );
    const examTrackPool = collectTrackLessons(
      isIelts
        ? ['ielts-prep', 'reading-writing-workshop', 'vocabulary-mastery', 'pronunciation-speaking']
        : ['toefl-prep', 'reading-writing-workshop', 'vocabulary-mastery', 'pronunciation-speaking'],
      true,
    );

    let coreCursor = 0;
    let trackCursor = 0;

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

      const isScheduledTrackDay = day % 4 === 0;
      const useCoreModule = !isScheduledTrackDay && coreCursor < remainingCoreModules.length;
      const curMod = useCoreModule ? remainingCoreModules[coreCursor++] : null;
      const trackLesson = !useCoreModule
        ? examTrackPool[trackCursor++ % Math.max(1, examTrackPool.length)]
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
    roadmapVersion: CURRENT_ROADMAP_VERSION,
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
 * Pure non-destructive reconciler (`roadmapVersion: 4`) for persisted roadmaps in localStorage / Supabase vault.
 * Upgrades v1/v2/v3 roadmaps to v4: cleans up retired/relocated module IDs, resolves merged credit aliases
 * and redirect-only legacy IDs, aligns foundation-30 to the 27+3 interleaved Track schedule, and enforces
 * `have+V3` before tenses while preserving `currentDayIndex` and every completed `dayNumber` / `completed` flag.
 */
export function reconcilePersistedRoadmap(
  roadmap: UserRoadmapProgress,
): VersionedUserRoadmapProgress {
  if (!roadmap || !Array.isArray(roadmap.days)) return roadmap;

  const currentVersion = (roadmap as VersionedUserRoadmapProgress).roadmapVersion ?? 0;
  const needsUpgrade = currentVersion < CURRENT_ROADMAP_VERSION;
  let mutated = currentVersion !== CURRENT_ROADMAP_VERSION;
  const foundationV4Slots =
    roadmap.targetId === 'foundation-30' && needsUpgrade
      ? buildFoundation30Slots(roadmap.diagnosticLevelAtStart)
      : null;

  const updatedDays: RoadmapDayPlan[] = roadmap.days.map((dayPlan) => {
    let dayMutated = false;
    let nextThemeSubject: string | null = null;
    let primarySubjectFallback: string | null = null;

    const updatedTasks = dayPlan.tasks.map((task) => {
      const rawTopicId = task.targetOptions?.topicId;
      const rawTrackSlug = task.targetOptions?.trackSlug;
      const rawLessonSlug = task.targetOptions?.lessonSlug;
      const hasLegacyBabTitle =
        /^Bab\s+0[A-E]\b/i.test(task.title) || /\bSistem 26 Alfabet\b/i.test(task.title);
      const hasStaleCopyTitle =
        /\bDeclension\b|\bTOEFL\s*110\+|\bIELTS\s*8\.5\+/i.test(task.title);

      // 0. On legacy (< v4) foundation-30 roadmaps, align each day's primary theory slot to the v4 27+3 schedule
      const isPrimaryTheoryTask =
        task.id.endsWith('_theory') ||
        task.targetTab === 'modules' ||
        task.targetTab === 'tracks' ||
        Boolean(rawTopicId) ||
        Boolean(rawTrackSlug) ||
        hasLegacyBabTitle ||
        hasStaleCopyTitle;

      if (foundationV4Slots && isPrimaryTheoryTask) {
        const slot =
          foundationV4Slots[Math.max(0, dayPlan.dayNumber - 1) % foundationV4Slots.length];
        if (slot.kind === 'track') {
          const resolvedLesson = getLessonBySlug(slot.trackSlug, slot.lessonSlug);
          const nextTrackSlug = resolvedLesson?.track.slug || slot.trackSlug;
          const nextLessonSlug = resolvedLesson?.lesson.slug || slot.lessonSlug;
          const nextTitle = resolvedLesson
            ? `${resolvedLesson.track.title}: ${resolvedLesson.lesson.title}`
            : nextLessonSlug;
          const nextSubtitle =
            resolvedLesson?.lesson.summary ||
            'Unit spesialisasi wajib untuk memperkuat dikte, ejaan, dan komunikasi praktis';
          if (!primarySubjectFallback) primarySubjectFallback = nextTitle;
          if (
            task.targetTab !== 'tracks' ||
            rawTrackSlug !== nextTrackSlug ||
            rawLessonSlug !== nextLessonSlug ||
            task.title !== nextTitle ||
            Boolean(rawTopicId)
          ) {
            dayMutated = true;
            nextThemeSubject = nextTitle;
            const restOpts = { ...(task.targetOptions || {}) };
            delete restOpts.topicId;
            return {
              ...task,
              title: nextTitle,
              subtitle: nextSubtitle,
              targetTab: 'tracks',
              targetOptions: {
                ...restOpts,
                trackSlug: nextTrackSlug,
                lessonSlug: nextLessonSlug,
              },
            };
          }
          return task;
        }

        const mod = getModuleById(slot.moduleId);
        const nextTitle = `Bab ${String(mod.moduleNumber).padStart(2, '0')}: ${mod.title}`;
        if (!primarySubjectFallback) primarySubjectFallback = mod.title;
        if (
          task.targetTab !== 'modules' ||
          rawTopicId !== mod.id ||
          task.title !== nextTitle ||
          task.subtitle !== mod.subtitle ||
          Boolean(rawTrackSlug) ||
          Boolean(rawLessonSlug)
        ) {
          dayMutated = true;
          nextThemeSubject = mod.title;
          const restOpts = { ...(task.targetOptions || {}) };
          delete restOpts.trackSlug;
          delete restOpts.lessonSlug;
          return {
            ...task,
            title: nextTitle,
            subtitle: mod.subtitle,
            targetTab: 'modules',
            targetOptions: {
              ...restOpts,
              topicId: mod.id,
            },
          };
        }
        return task;
      }

      // 1. Reconcile Track tasks (including legacy 'conversation-english' or aliased lesson slugs)
      if (task.targetTab === 'tracks' || rawTrackSlug) {
        const resolved = rawTrackSlug ? getLessonBySlug(rawTrackSlug, rawLessonSlug || '') : null;
        if (resolved) {
          const nextTitle = `${resolved.track.title}: ${resolved.lesson.title}`;
          const nextSubtitle = resolved.lesson.summary;
          if (!primarySubjectFallback) primarySubjectFallback = nextTitle;
          if (
            rawTrackSlug !== resolved.track.slug ||
            rawLessonSlug !== resolved.lesson.slug ||
            task.title !== nextTitle
          ) {
            dayMutated = true;
            nextThemeSubject = nextTitle;
            return {
              ...task,
              title: nextTitle,
              subtitle: nextSubtitle,
              targetTab: 'tracks',
              targetOptions: {
                ...task.targetOptions,
                trackSlug: resolved.track.slug,
                lessonSlug: resolved.lesson.slug,
              },
            };
          }
        }
        return task;
      }

      // 2. Reconcile Module tasks
      if (task.targetTab === 'modules' || rawTopicId || hasLegacyBabTitle || hasStaleCopyTitle) {
        const creditAliasedId = rawTopicId ? LEGACY_MODULE_CREDIT_ALIASES[rawTopicId] : undefined;
        const resolvedTopicId = rawTopicId ? resolveModuleId(rawTopicId) : undefined;
        const relocatedSlug = rawTopicId ? RELOCATED_MODULE_TO_LESSON_SLUG[rawTopicId] : undefined;
        const isRetiredOrRelocated =
          Boolean(relocatedSlug) ||
          hasLegacyBabTitle ||
          Boolean(resolvedTopicId && !ACTIVE_CURRICULUM_ID_SET.has(resolvedTopicId));

        if (isRetiredOrRelocated) {
          // Relocated pronunciation, dictation, and spoken-pragmatics modules -> pronunciation-speaking track
          const targetRelocatedSlug = relocatedSlug || 'spelling-numbers-dictation-survival';
          const resolvedLesson = getLessonBySlug('pronunciation-speaking', targetRelocatedSlug);
          if (resolvedLesson) {
            const nextTitle = `${resolvedLesson.track.title}: ${resolvedLesson.lesson.title}`;
            dayMutated = true;
            nextThemeSubject = nextTitle;
            primarySubjectFallback = nextTitle;
            const restOpts = { ...(task.targetOptions || {}) };
            delete restOpts.topicId;
            return {
              ...task,
              title: nextTitle,
              subtitle: resolvedLesson.lesson.summary,
              targetTab: 'tracks',
              targetOptions: {
                ...restOpts,
                trackSlug: resolvedLesson.track.slug,
                lessonSlug: resolvedLesson.lesson.slug,
              },
            };
          }
        }

        // Sync active module's Bab number, title & subtitle if credit alias, redirect fallback, numbering, or copy changed
        const targetActiveId = creditAliasedId || resolvedTopicId;
        if (targetActiveId && ACTIVE_CURRICULUM_ID_SET.has(targetActiveId)) {
          const mod = getModuleById(targetActiveId);
          const nextTitle = `Bab ${String(mod.moduleNumber).padStart(2, '0')}: ${mod.title}`;
          if (!primarySubjectFallback) primarySubjectFallback = mod.title;
          if (
            rawTopicId !== mod.id ||
            task.title !== nextTitle ||
            task.subtitle !== mod.subtitle ||
            hasStaleCopyTitle
          ) {
            dayMutated = true;
            nextThemeSubject = mod.title;
            return {
              ...task,
              title: nextTitle,
              subtitle: mod.subtitle,
              targetTab: 'modules',
              targetOptions: {
                ...task.targetOptions,
                topicId: mod.id,
              },
            };
          }
        }
      }

      return task;
    });

    const staleThemeTitle =
      /\bSistem 26 Alfabet\b|\bBunyi Inti\b|\bPelafalan B1\b|\bDeclension\b|\bTOEFL\s*110\+|\bIELTS\s*8\.5\+/i.test(
        dayPlan.themeTitle,
      );
    const nextThemeTitle =
      nextThemeSubject || staleThemeTitle
        ? `Hari ${dayPlan.dayNumber}: ${nextThemeSubject || primarySubjectFallback || CURRICULUM_META[0].title}`
        : dayPlan.themeTitle;

    if (!dayMutated && nextThemeTitle === dayPlan.themeTitle) {
      return dayPlan;
    }
    mutated = true;
    return {
      ...dayPlan,
      themeTitle: nextThemeTitle,
      tasks: updatedTasks,
    };
  });

  // For legacy (< v3) non-foundation roadmaps where Present Dimensions appeared before Have/Has/Had,
  // swap those two module assignments while preserving dayNumber, completion flags, and currentDayIndex.
  if (needsUpgrade && roadmap.targetId !== 'foundation-30') {
    const presentDayIdx = updatedDays.findIndex((d) =>
      d.tasks.some((t) => t.targetOptions?.topicId === 'modul-26-present-dimensions'),
    );
    const haveDayIdx = updatedDays.findIndex((d) =>
      d.tasks.some((t) => t.targetOptions?.topicId === 'modul-03-have-has-had-mastery'),
    );
    if (presentDayIdx >= 0 && haveDayIdx > presentDayIdx) {
      const applyModToDay = (day: RoadmapDayPlan, modId: string): RoadmapDayPlan => {
        const mod = getModuleById(modId);
        const nextTitle = `Bab ${String(mod.moduleNumber).padStart(2, '0')}: ${mod.title}`;
        return {
          ...day,
          themeTitle: `Hari ${day.dayNumber}: ${mod.title}`,
          tasks: day.tasks.map((t) =>
            t.targetTab === 'modules' || t.targetOptions?.topicId
              ? {
                  ...t,
                  title: nextTitle,
                  subtitle: mod.subtitle,
                  targetOptions: { ...t.targetOptions, topicId: mod.id },
                }
              : t,
          ),
        };
      };
      updatedDays[presentDayIdx] = applyModToDay(
        updatedDays[presentDayIdx],
        'modul-03-have-has-had-mastery',
      );
      updatedDays[haveDayIdx] = applyModToDay(
        updatedDays[haveDayIdx],
        'modul-26-present-dimensions',
      );
      mutated = true;
    }
  }

  if (!mutated) {
    return roadmap as VersionedUserRoadmapProgress;
  }

  return {
    ...roadmap,
    roadmapVersion: CURRENT_ROADMAP_VERSION,
    days: updatedDays,
  };
}

/**
 * Marks a specific task inside the roadmap as complete and advances days if all tasks done.
 */
export function markRoadmapTaskCompleted(
  roadmap: UserRoadmapProgress,
  taskId: string,
): UserRoadmapProgress {
  const base = reconcilePersistedRoadmap(roadmap);
  const updatedDays = base.days.map((dayPlan) => {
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

  let newCurrentDayIdx = base.currentDayIndex;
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
    ...base,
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
  const base = reconcilePersistedRoadmap(roadmap);
  let becameCompleted = false;

  const updatedDays = base.days.map((dayPlan) => {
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

  let newCurrentDayIdx = base.currentDayIndex;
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
      ...base,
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
  const base = reconcilePersistedRoadmap(roadmap);
  if (!opts.topicId && !opts.practiceDone && !opts.flashcardDone) return base;

  const resolvedOptTopic = opts.topicId
    ? LEGACY_MODULE_CREDIT_ALIASES[opts.topicId] || opts.topicId
    : undefined;
  let hasChanged = false;
  const updatedDays = base.days.map((dayPlan) => {
    const updatedTasks = dayPlan.tasks.map((task) => {
      if (task.completed) return task;

      if (
        resolvedOptTopic &&
        task.type === 'module' &&
        (task.targetOptions?.topicId === resolvedOptTopic || task.targetOptions?.topicId === opts.topicId)
      ) {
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

  if (!hasChanged) return base;

  let activeIdx = base.currentDayIndex;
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
    ...base,
    days: updatedDays,
    currentDayIndex: activeIdx,
    lastActiveDate: new Date().toISOString(),
  };
}

/**
 * Returns the current active day plan, or the first incomplete day.
 */
export function getActiveDayPlan(roadmap: UserRoadmapProgress): RoadmapDayPlan {
  const clean = reconcilePersistedRoadmap(roadmap);
  return clean.days[clean.currentDayIndex] || clean.days[0];
}
