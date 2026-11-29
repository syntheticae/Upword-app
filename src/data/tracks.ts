import { Track, Lesson } from '@/types/course';
import { Exercise } from '@/types/exercise';
import { vocabularyLessons, vocabularyExercises } from './lessons/vocabulary';
import { readingWritingLessons, readingWritingExercises } from './lessons/reading-writing';
import { ieltsLessons, ieltsExercises } from './lessons/ielts-lessons';
import { toeflLessons, toeflExercises } from './lessons/toefl-lessons';
import { conversationLessons, conversationExercises } from './lessons/conversation-english';

// Five non-redundant specialization tracks (grammar & beginner fundamentals live in the unified CEFR Roadmap)
export const TRACKS: Track[] = [
  {
    id: 'vocabulary-mastery',
    slug: 'vocabulary-mastery',
    title: 'Vocabulary & Academic Collocations',
    subtitle: 'Oxford 3000, Academic Word List, idiomatic precision, and flashcards',
    level: 'intermediate',
    category: 'vocabulary',
    description: 'Kuasai kosakata aktif, frasa alami penutur asli, dan kolokasi akademis yang mendongkrak skor Lexical Resource.',
    iconName: 'Library',
    badgeText: 'Spesialisasi · Lexicon',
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
    title: 'Reading Comprehension & Writing Studio',
    subtitle: 'Skimming, scanning, paragraph cohesion, and argumentative essay crafting',
    level: 'advanced',
    category: 'writing',
    description: 'Latih kecepatan membaca teks panjang dan kemampuan menuangkan argumen berbobot dengan struktur PEEL.',
    iconName: 'PenTool',
    badgeText: 'Spesialisasi · Academic Writing',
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
    id: 'conversation-english',
    slug: 'conversation-english',
    title: 'Daily & Academic Conversation',
    subtitle: 'From natural small talk and polite requests to workplace syncs and academic debates',
    level: 'intermediate',
    category: 'conversation',
    description: 'Kuasai seni percakapan bahasa Inggris nyata: basa-basi natural, meminta tolong secara sopan, rapat bisnis kolaboratif, dan debat seminar ilmiah berbobot.',
    iconName: 'MessageSquare',
    badgeText: 'Spesialisasi · Spoken Fluency',
    estimatedHours: 10,
    totalLessons: conversationLessons.length,
    colorTheme: {
      primary: '#1A1714',
      secondary: '#4361EE',
      accent: '#b81d18',
      border: 'rgba(0, 99, 142, 0.25)',
      bgGlow: 'rgba(0, 99, 142, 0.08)',
    },
    lessons: conversationLessons,
  },
  {
    id: 'ielts-prep',
    slug: 'ielts-prep',
    title: 'IELTS Academic & General Prep',
    subtitle: 'Target Band 7.0+: Task 1 charts, Task 2 essays, TFNG reading, and speaking cue cards',
    level: 'exam-prep',
    category: 'ielts',
    description: 'Strategi komprehensif menghadapi ujian IELTS: bedah 4 kriteria penilaian resmi penguji Cambridge, template esai, dan simulasi soal.',
    iconName: 'Award',
    badgeText: 'Exam Prep · Band 7.0+',
    estimatedHours: 20,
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
    title: 'TOEFL iBT Format 2026 (Skala 1-6)',
    subtitle: 'Academic Discussion, Build a Sentence, Write an Email, Adaptive Reading & Listening',
    level: 'exam-prep',
    category: 'toefl',
    description: 'Kuasai pembaruan resmi TOEFL iBT 2026: skala baru Band 1.0-6.0, desain adaptif ~90 menit, Academic Discussion, serta Speaking Listen & Repeat.',
    iconName: 'GraduationCap',
    badgeText: 'Exam Prep · Band 5.0+ (2026)',
    estimatedHours: 18,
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
];

// Unified Exercise Lookup Map
export const ALL_EXERCISES: Record<string, Exercise[]> = {
  ...vocabularyExercises,
  ...readingWritingExercises,
  ...ieltsExercises,
  ...toeflExercises,
  ...conversationExercises,
};

// Helper Functions
export function getTrackBySlug(slug: string): Track | undefined {
  return TRACKS.find((t) => t.slug === slug || t.id === slug);
}

export function getLessonBySlug(trackSlug: string, lessonSlug: string): { track: Track; lesson: Lesson; exercises: Exercise[] } | null {
  const track = getTrackBySlug(trackSlug);
  if (!track) return null;

  const lesson = track.lessons.find((l) => l.slug === lessonSlug || l.id === lessonSlug);
  if (!lesson) return null;

  const exercises = ALL_EXERCISES[lesson.id] || [];
  return { track, lesson, exercises };
}

export function getAllLessons(): Lesson[] {
  return TRACKS.flatMap((t) => t.lessons);
}
