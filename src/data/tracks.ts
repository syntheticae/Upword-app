import { Track, Lesson } from '@/types/course';
import { Exercise } from '@/types/exercise';
import {
  pronunciationSpeakingLessons,
  pronunciationSpeakingExercises,
  LEGACY_CONVERSATION_SLUG_MAP,
} from './lessons/pronunciation-speaking';
import { vocabularyLessons, vocabularyExercises } from './lessons/vocabulary';
import { readingWritingLessons, readingWritingExercises } from './lessons/reading-writing';
import { ieltsLessons, ieltsExercises, IELTS_SLUG_ALIASES } from './lessons/ielts-lessons';
import { toeflLessons, toeflExercises, TOEFL_SLUG_ALIASES } from './lessons/toefl-lessons';
import { toeflItpLessons, toeflItpExercises } from './lessons/toefl-itp-lessons';

export const LEGACY_TRACK_SLUG_ALIASES: Record<string, string> = {
  'conversation-english': 'pronunciation-speaking',
};

// Six systematic specialization & exam prep tracks (41 total units)
export const TRACKS: Track[] = [
  {
    id: 'pronunciation-speaking',
    slug: 'pronunciation-speaking',
    title: 'Speaking, Phonetics & Dictation Clarity',
    subtitle: '44 IPA phonemes, Indonesian minimal pairs, dictation survival, prosody, and spoken argumentation',
    level: 'intermediate',
    category: 'pronunciation',
    description:
      'Kuasai dikte ejaan dan angka sekali putar, kontras fonem kritis penutur Indonesia, word stress, intonasi thought-group, hingga wawancara dan argumentasi lisan terstruktur.',
    iconName: 'Mic',
    badgeText: 'Spesialisasi · Speaking & Phonetics',
    estimatedHours: 12,
    totalLessons: pronunciationSpeakingLessons.length,
    colorTheme: {
      primary: '#1A1714',
      secondary: '#4361EE',
      accent: '#b81d18',
      border: 'rgba(184, 29, 24, 0.25)',
      bgGlow: 'rgba(184, 29, 24, 0.08)',
    },
    lessons: pronunciationSpeakingLessons,
  },
  {
    id: 'vocabulary-mastery',
    slug: 'vocabulary-mastery',
    title: 'Academic Lexicon, Collocations & Morphology',
    subtitle: 'Oxford 3000, Academic Word List, confusable pairs, phrasal-to-formal matrix, and morphology',
    level: 'intermediate',
    category: 'vocabulary',
    description:
      'Kuasai kosakata aktif, kolokasi akademis, pasangan kata rawan tertukar (make/do, other/another), dan morfologi akar kata penentu skor Lexical Resource.',
    iconName: 'Library',
    badgeText: 'Spesialisasi · Academic Lexicon',
    estimatedHours: 10,
    totalLessons: vocabularyLessons.length,
    colorTheme: {
      primary: '#1A1714',
      secondary: '#B5663F',
      accent: '#B5663F',
      border: 'rgba(181, 102, 63, 0.25)',
      bgGlow: 'rgba(181, 102, 63, 0.08)',
    },
    lessons: vocabularyLessons,
  },
  {
    id: 'reading-writing-workshop',
    slug: 'reading-writing-workshop',
    title: 'Academic Reading, Note-Taking & Synthesis',
    subtitle: 'Rhetorical patterns, two-column notes, PEEL argumentation, paraphrasing, and multi-source synthesis',
    level: 'advanced',
    category: 'reading-writing',
    description:
      'Latih kecepatan membaca pola retorika teks ilmiah, pencatatan dua kolom, parafrase sintaktis, kohesi paragraf PEEL, dan sintesis multi-sumber.',
    iconName: 'PenTool',
    badgeText: 'Spesialisasi · Academic Literacy',
    estimatedHours: 14,
    totalLessons: readingWritingLessons.length,
    colorTheme: {
      primary: '#1A1714',
      secondary: '#7A6B5D',
      accent: '#944E2C',
      border: 'rgba(148, 78, 44, 0.25)',
      bgGlow: 'rgba(148, 78, 44, 0.08)',
    },
    lessons: readingWritingLessons,
  },
  {
    id: 'ielts-prep',
    slug: 'ielts-prep',
    title: 'IELTS Mastery Band 7.0+',
    subtitle: 'Official score anchors, Listening Part 1-4, Reading TFNG/YNNG/Headings, Task 1 & 2, and Speaking Part 1-3',
    level: 'exam-prep',
    category: 'ielts',
    description:
      'Strategi komprehensif 8 unit menuju IELTS Band 7.0+: tabel konversi skor resmi, jebakan Listening, Reading diskursif, cetak biru Task 1 dan Task 2, serta Speaking Part 1-3.',
    iconName: 'Award',
    badgeText: 'Exam Prep · Band 7.0+',
    estimatedHours: 22,
    totalLessons: ieltsLessons.length,
    colorTheme: {
      primary: '#1E3A8A',
      secondary: '#3B82F6',
      accent: '#1D4ED8',
      border: 'rgba(29, 78, 216, 0.25)',
      bgGlow: 'rgba(29, 78, 216, 0.08)',
    },
    lessons: ieltsLessons,
  },
  {
    id: 'toefl-prep',
    slug: 'toefl-prep',
    title: 'TOEFL iBT 2026 Adaptive Mastery',
    subtitle: 'Multistage Adaptive Routing, Band 1.0-6.0 concordance, Complete the Words, Build a Sentence, Email & Interview',
    level: 'exam-prep',
    category: 'toefl',
    description:
      'Kuasai seluruh spesifikasi resmi TOEFL iBT 2026 (~90 menit adaptif, Band 1.0-6.0 / 0-120): strategi Upper Module 2, Complete the Words, Build a Sentence, Write an Email, Academic Discussion, dan Interview.',
    iconName: 'GraduationCap',
    badgeText: 'Exam Prep · Band 5.0+ (2026)',
    estimatedHours: 20,
    totalLessons: toeflLessons.length,
    colorTheme: {
      primary: '#065F46',
      secondary: '#10B981',
      accent: '#047857',
      border: 'rgba(4, 120, 87, 0.25)',
      bgGlow: 'rgba(4, 120, 87, 0.08)',
    },
    lessons: toeflLessons,
  },
  {
    id: 'toefl-itp-prep',
    slug: 'toefl-itp-prep',
    title: 'TOEFL ITP Level 1 Mastery (550-677)',
    subtitle: 'Listening Part A-C, Structure & Written Expression [A]-[D], Reading 55-min pacing for LPDP, CPNS & BUMN',
    level: 'exam-prep',
    category: 'toefl-itp',
    description:
      'Jalur terfokus 8 unit untuk menembus TOEFL ITP Level 1 skor 550-677: taktik dialog pendek & panjang Listening, pemindaian 35 detik Structure & Written Expression [A]-[D], serta 13 keterampilan Reading.',
    iconName: 'ShieldCheck',
    badgeText: 'Exam Prep · Skor 550-677',
    estimatedHours: 20,
    totalLessons: toeflItpLessons.length,
    colorTheme: {
      primary: '#312E81',
      secondary: '#6366F1',
      accent: '#4338CA',
      border: 'rgba(67, 56, 202, 0.25)',
      bgGlow: 'rgba(67, 56, 202, 0.08)',
    },
    lessons: toeflItpLessons,
  },
];

// Unified Exercise Lookup Map across all 6 tracks
export const ALL_EXERCISES: Record<string, Exercise[]> = {
  ...pronunciationSpeakingExercises,
  ...vocabularyExercises,
  ...readingWritingExercises,
  ...ieltsExercises,
  ...toeflExercises,
  ...toeflItpExercises,
};

// Helper Functions
export function getTrackBySlug(slug: string): Track | undefined {
  const normalizedSlug = LEGACY_TRACK_SLUG_ALIASES[slug] || slug;
  return TRACKS.find((t) => t.slug === normalizedSlug || t.id === normalizedSlug);
}

export function resolveTrackLessonAlias(trackSlug: string, lessonSlug: string): string {
  if (trackSlug === 'conversation-english' || trackSlug === 'pronunciation-speaking') {
    if (LEGACY_CONVERSATION_SLUG_MAP[lessonSlug]) {
      return LEGACY_CONVERSATION_SLUG_MAP[lessonSlug];
    }
  }
  if (trackSlug === 'ielts-prep' && IELTS_SLUG_ALIASES[lessonSlug]) {
    return IELTS_SLUG_ALIASES[lessonSlug];
  }
  if (trackSlug === 'toefl-prep' && TOEFL_SLUG_ALIASES[lessonSlug]) {
    return TOEFL_SLUG_ALIASES[lessonSlug];
  }
  return (
    LEGACY_CONVERSATION_SLUG_MAP[lessonSlug] ||
    IELTS_SLUG_ALIASES[lessonSlug] ||
    TOEFL_SLUG_ALIASES[lessonSlug] ||
    lessonSlug
  );
}

export function getLessonBySlug(
  trackSlug: string,
  lessonSlug: string,
): { track: Track; lesson: Lesson; exercises: Exercise[] } | null {
  const track = getTrackBySlug(trackSlug);
  if (!track) return null;

  const resolvedSlug = resolveTrackLessonAlias(trackSlug, lessonSlug);
  const lesson =
    track.lessons.find(
      (l) =>
        l.slug === resolvedSlug ||
        l.id === resolvedSlug ||
        l.slug === lessonSlug ||
        l.id === lessonSlug,
    ) || (trackSlug === 'conversation-english' && lessonSlug ? track.lessons[0] : undefined);
  if (!lesson) return null;

  const exercises = ALL_EXERCISES[lesson.id] || [];
  return { track, lesson, exercises };
}

export function getAllLessons(): Lesson[] {
  return TRACKS.flatMap((t) => t.lessons);
}

export const ACTIVE_TRACK_LESSON_IDS: ReadonlySet<string> = new Set(
  TRACKS.flatMap((t) => t.lessons.map((l) => l.id)),
);
