import type { QuizQuestionItem } from "../types";
import { TRACKS, ACTIVE_TRACK_LESSON_IDS } from "./tracks";

export interface CurriculumModuleMeta {
  id: string;
  moduleNumber: number | string;
  phaseNumber: number;
  title: string;
  subtitle: string;
  levelBadge: string;
  cefrBand: "A1" | "A2" | "B1" | "B2" | "C1";
  estimatedMinutes?: number;
  isOptionalEnrichment?: boolean;
}

export type CurriculumMetaItem = CurriculumModuleMeta;

export interface PairedSkillLink {
  id: string;
  label: string;
  badge: "Track" | "Studio";
  targetType: "lesson" | "labTool";
  trackSlug?: string;
  lessonSlug?: string;
  labTool?: string;
}

export interface RoadmapPhaseMeta {
  phaseNumber: number;
  cefr: "A1" | "A2" | "B1" | "B2" | "C1";
  title: string;
  fullName: string;
  subtitle: string;
  phaseDurationLabel: string;
  cefrReferenceHint: string;
  cambridgeHoursLabel: string;
  tone: "c-rose" | "c-dune" | "c-mauve" | "c-graphite" | "c-crimson";
  moduleIds: string[];
  alignedExerciseDomainIds: string[];
  alignedBatteryIds: string[];
  pairedSkills: PairedSkillLink[];
}

export interface TrackLessonPreview {
  id: string;
  slug: string;
  title: string;
  summary: string;
  readTimeMin: number;
}

export interface TrackPreviewMeta {
  id: string;
  slug: string;
  title: string;
  badgeText: string;
  totalLessons: number;
  lessons: TrackLessonPreview[];
}

/** Legacy grammar module IDs merged during the unified CEFR Roadmap consolidation. */
export const LEGACY_MODULE_ID_ALIASES: Record<string, string> = {
  "modul-00e-to-be-present-foundations": "modul-02-to-be-foundations",
};

/** Relocated pronunciation/phonetics modules mapped to Speaking, Phonetics & Dictation Clarity units. */
export const RELOCATED_MODULE_TO_LESSON_ID: Record<string, string> = {
  "modul-00a-alphabet-phonetics": "pron-01",
  "modul-01b-core-pronunciation-id": "pron-02",
  "modul-b1-stress-connected-speech": "pron-03",
};

export const RELOCATED_MODULE_TO_LESSON_SLUG: Record<string, string> = {
  "modul-00a-alphabet-phonetics": "spelling-numbers-dictation-survival",
  "modul-01b-core-pronunciation-id": "indonesian-critical-phonemes-minimal-pairs",
  "modul-b1-stress-connected-speech": "word-stress-endings-and-weak-forms",
};

export function resolveModuleId(rawId: string | undefined): string {
  if (!rawId) return CURRICULUM_META[0].id;
  return LEGACY_MODULE_ID_ALIASES[rawId] || rawId;
}

export const CURRICULUM_META: CurriculumModuleMeta[] = [
  {
    id: "modul-01-subject-pronouns",
    moduleNumber: 1,
    phaseNumber: 1,
    title: "Subject Pronouns: I, You, He, She, It, We, They",
    subtitle: "Mengenali pelaku kalimat sehari-hari, aturan wajib subjek, pengecualian kalimat perintah, dan huruf kapital I",
    levelBadge: "Fase 1 (A1) · Modul 01",
    cefrBand: "A1",
    estimatedMinutes: 15,
  },
  {
    id: "modul-01b-object-pronouns",
    moduleNumber: 2,
    phaseNumber: 1,
    title: "Object Pronouns: me, him, her, us, them & Uji Buang Nama",
    subtitle: "Kata ganti penerima aksi setelah kata kerja dan kata depan (preposisi), serta cara cepat memilih I vs me",
    levelBadge: "Fase 1 (A1) · Modul 02",
    cefrBand: "A1",
    estimatedMinutes: 15,
  },
  {
    id: "modul-01c-dummy-it-there",
    moduleNumber: 3,
    phaseNumber: 1,
    title: "Subjek Penopang Sehari-hari: It is & There is/are",
    subtitle: "Menyatakan cuaca, jam, hari, jarak dengan 'It is' serta keberadaan benda dengan 'There is / There are'",
    levelBadge: "Fase 1 (A1) · Modul 03",
    cefrBand: "A1",
    estimatedMinutes: 15,
  },
  {
    id: "modul-02-to-be-foundations",
    moduleNumber: 4,
    phaseNumber: 1,
    title: "Kata Kerja To Be (Am, Is, Are, Was, Were) & Kalimat Nominal vs Verbal",
    subtitle: "Menghubungkan subjek dengan sifat, profesi, atau lokasi serta memisahkannya dari kata kerja tindakan",
    levelBadge: "Fase 1 (A1) · Modul 04",
    cefrBand: "A1",
    estimatedMinutes: 20,
  },
  {
    id: "modul-05-subject-verb-agreement-fundamental",
    moduleNumber: 5,
    phaseNumber: 1,
    title: "Simple Present & Kesesuaian Subjek-Predikat Dasar (-s/-es)",
    subtitle: "Menyelaraskan subjek tunggal vs jamak, ejaan akhiran -s/-es/-ies, dan kata ganti seperti everyone",
    levelBadge: "Fase 1 (A1) · Modul 05",
    cefrBand: "A1",
    estimatedMinutes: 20,
  },
  {
    id: "modul-04-do-does-did-operator",
    moduleNumber: 6,
    phaseNumber: 1,
    title: "Kata Kerja Bantu DO, DOES, DID: Negasi, Tanya, & Penekanan",
    subtitle: "Membuat kalimat tidak dan pertanyaan dengan do/does/did serta menjaga kata kerja utama tetap bentuk dasar (V1)",
    levelBadge: "Fase 1 (A1) · Modul 06",
    cefrBand: "A1",
    estimatedMinutes: 20,
  },
  {
    id: "modul-00d-5w1h-basic-questions",
    moduleNumber: 7,
    phaseNumber: 1,
    title: "Kata Tanya Inti (5W1H) & Struktur Pertanyaan Dasar",
    subtitle: "Menggali informasi dengan What, Who, Where, When, Why, How dan pola Yes/No questions",
    levelBadge: "Fase 1 (A1) · Modul 07",
    cefrBand: "A1",
    estimatedMinutes: 20,
  },
  {
    id: "modul-00b-numbers-colors-time",
    moduleNumber: 8,
    phaseNumber: 1,
    title: "Angka, Waktu, Warna & Penempatan Kata Sifat (Adjective + Noun)",
    subtitle: "Kardinal vs ordinal, menyatakan jam dan tanggal, warna, serta kaidah posisi sifat terbalik",
    levelBadge: "Fase 1 (A1) · Modul 08",
    cefrBand: "A1",
    estimatedMinutes: 20,
  },
  {
    id: "modul-a1-imperatives-basic-connectors",
    moduleNumber: 9,
    phaseNumber: 1,
    title: "Kalimat Perintah, Ajakan Sopan & Penghubung Dasar",
    subtitle: "Instruksi langsung (Open / Don't), ajakan sopan (Please / Let's / Could you...?), penghubung and/but/or/because/so, serta kapitalisasi & apostrof",
    levelBadge: "Fase 1 (A1) · Modul 09",
    cefrBand: "A1",
    estimatedMinutes: 20,
  },
  {
    id: "modul-00c-greetings-social-expressions",
    moduleNumber: 10,
    phaseNumber: 1,
    title: "Salam Sapaan, Perkenalan Diri & Ungkapan Sosial Keseharian",
    subtitle: "Register formal vs kasual, memperkenalkan identitas, etika kesopanan, dan perpisahan",
    levelBadge: "Fase 1 (A1) · Modul 10",
    cefrBand: "A1",
    estimatedMinutes: 20,
  },
  {
    id: "modul-07-countable-uncountable",
    moduleNumber: 11,
    phaseNumber: 2,
    title: "Countable vs Uncountable Nouns & Partitive Expressions",
    subtitle: "Penanganan substansi massa, konsep abstrak, dan takaran hitung partitif",
    levelBadge: "Fase 2 (A2) · Modul 11",
    cefrBand: "A2",
    estimatedMinutes: 25,
  },
  {
    id: "modul-08-articles-system",
    moduleNumber: 12,
    phaseNumber: 2,
    title: "The Article System: A, An, The vs Zero Article",
    subtitle: "Presisi definit vs indefinit, aturan fonetik pengucapan, dan konsep universal",
    levelBadge: "Fase 2 (A2) · Modul 12",
    cefrBand: "A2",
    estimatedMinutes: 25,
  },
  {
    id: "modul-10-quantifiers-distributives",
    moduleNumber: 13,
    phaseNumber: 2,
    title: "Demonstratives, Quantifiers & Distributives",
    subtitle: "Memilih this/that/these/those, much vs many, few vs a few, little vs a little, serta each/every/either/neither",
    levelBadge: "Fase 2 (A2) · Modul 13",
    cefrBand: "A2",
    estimatedMinutes: 25,
  },
  {
    id: "modul-09-pronoun-declension-advanced",
    moduleNumber: 14,
    phaseNumber: 2,
    title: "Pronoun Kepemilikan & Refleksif (Possessive, Reflexive & Reciprocal)",
    subtitle: "Membedakan my vs mine, pemakaian -self/-selves, each other vs one another, serta its vs it's",
    levelBadge: "Fase 2 (A2) · Modul 14",
    cefrBand: "A2",
    estimatedMinutes: 25,
  },
  {
    id: "modul-20-prepositions-hierarchy",
    moduleNumber: 15,
    phaseNumber: 2,
    title: "Prepositions: Hierarki Waktu, Ruang, dan Gerak (In, On, At & Movement)",
    subtitle: "Memilih in, on, at untuk waktu dan tempat, arah gerak (to, into, onto, toward), serta between vs among",
    levelBadge: "Fase 2 (A2) · Modul 15",
    cefrBand: "A2",
    estimatedMinutes: 25,
  },
  {
    id: "modul-03-have-has-had-mastery",
    moduleNumber: 16,
    phaseNumber: 2,
    title: "Peran Ganda Have, Has, Had: Kepemilikan, Perfect (have + V3) & Keharusan",
    subtitle: "Fondasi wajib sebelum Tenses: membedakan have sebagai 'punya', kata kerja bantu 'sudah' (have/has + V3), dan 'harus' (have to)",
    levelBadge: "Fase 2 (A2) · Modul 16",
    cefrBand: "A2",
    estimatedMinutes: 20,
  },
  {
    id: "modul-26-present-dimensions",
    moduleNumber: 17,
    phaseNumber: 2,
    title: "Waktu Sekarang (A2): Simple Present, Present Continuous & Present Perfect Dasar",
    subtitle: "Membedakan rutinitas/fakta (V1/V-s), aksi yang sedang terjadi sekarang (am/is/are + V-ing), dan pengalaman/hasil kini (have/has + V3)",
    levelBadge: "Fase 2 (A2) · Modul 17",
    cefrBand: "A2",
    estimatedMinutes: 25,
  },
  {
    id: "modul-27-past-dimensions",
    moduleNumber: 18,
    phaseNumber: 2,
    title: "Waktu Lampau (A2): Simple Past & Past Continuous",
    subtitle: "Menceritakan kejadian selesai di masa lalu (V2 regular/irregular & did) serta latar belakang aksi yang terpotong (was/were + V-ing)",
    levelBadge: "Fase 2 (A2) · Modul 18",
    cefrBand: "A2",
    estimatedMinutes: 25,
  },
  {
    id: "modul-a2-past-simple-vs-present-perfect",
    moduleNumber: 19,
    phaseNumber: 2,
    title: "Past Simple vs Present Perfect: Selesai vs Masih Berlanjut",
    subtitle: "Membedakan waktu lampau tertutup (yesterday, ago, in 2020) vs jembatan ke masa kini (for, since, already, yet, ever)",
    levelBadge: "Fase 2 (A2) · Modul 19",
    cefrBand: "A2",
    estimatedMinutes: 20,
  },
  {
    id: "modul-28-future-dimensions",
    moduleNumber: 20,
    phaseNumber: 2,
    title: "Waktu Masa Depan (A2): Will, Be Going To & Present Continuous untuk Jadwal",
    subtitle: "Memilih will (spontan/janji), be going to (rencana/bukti nyata), Present Continuous (janji temu pasti), dan aturan klausa waktu (when + V1)",
    levelBadge: "Fase 2 (A2) · Modul 20",
    cefrBand: "A2",
    estimatedMinutes: 20,
  },
  {
    id: "modul-a2-core-verb-patterns-and-clauses",
    moduleNumber: 21,
    phaseNumber: 2,
    title: "Pola Dasar Kata Kerja (like + V-ing, want + to V, can/should) & Kalimat Utuh",
    subtitle: "Jembatan A2 menuju B1: menyambung dua kata kerja dengan benar serta mencegah kalimat terpotong (fragment) dan run-on dasar",
    levelBadge: "Fase 2 (A2) · Modul 21",
    cefrBand: "A2",
    estimatedMinutes: 20,
  },
  {
    id: "modul-06-noun-types",
    moduleNumber: 22,
    phaseNumber: 2,
    title: "Arsitektur Noun: Proper, Common, Concrete, Abstract, dan Collective Nouns",
    subtitle: "Mengenali entitas pembicaraan dan klasifikasi substantif dari konsep paling dasar",
    levelBadge: "Fase 2 (A2) · Modul 22",
    cefrBand: "A2",
    estimatedMinutes: 25,
    isOptionalEnrichment: true,
  },
  {
    id: "modul-12-stative-vs-dynamic-verbs",
    moduleNumber: 23,
    phaseNumber: 3,
    title: "Stative Verbs vs Dynamic Verbs: Kognisi, Emosi, Persepsi & Kepemilikan",
    subtitle: "Memahami mengapa kata kerja kondisi permanen menolak bentuk continuous (-ing)",
    levelBadge: "Fase 3 (B1) · Modul 23",
    cefrBand: "B1",
    estimatedMinutes: 25,
  },
  {
    id: "modul-13-linking-verbs",
    moduleNumber: 24,
    phaseNumber: 3,
    title: "Linking Verbs & Subject Complements (Be, Seem, Appear, Remain, Become)",
    subtitle: "Menghubungkan atribut sifat ke subjek serta batasan penggunaan adverb",
    levelBadge: "Fase 3 (B1) · Modul 24",
    cefrBand: "B1",
    estimatedMinutes: 20,
  },
  {
    id: "modul-b1-gerunds-infinitives",
    moduleNumber: 25,
    phaseNumber: 3,
    title: "Gerunds (V-ing) vs To-Infinitives (To + V1): Pola Kata Kerja & Makna",
    subtitle: "Menentukan kapan kata kerja diikuti V-ing atau To-V1, gerund sebagai subjek dan setelah preposisi, serta pasangan yang berubah makna",
    levelBadge: "Fase 3 (B1) · Modul 25",
    cefrBand: "B1",
    estimatedMinutes: 22,
  },
  {
    id: "modul-14-modals-auxiliaries",
    moduleNumber: 26,
    phaseNumber: 3,
    title: "Modal Auxiliaries: Primary vs Modals (Can, Could, Must, Should, May, Might)",
    subtitle: "Mekanisme kata kerja bantu modalitas, derajat kepastian, dan kaidah baku Bare Infinitive",
    levelBadge: "Fase 3 (B1) · Modul 26",
    cefrBand: "B1",
    estimatedMinutes: 25,
  },
  {
    id: "modul-15-semi-modals-phrasals",
    moduleNumber: 27,
    phaseNumber: 3,
    title: "Semi-Modals & Phrasal Modals: Ought to, Had better, Be able to, Used to vs Be used to",
    subtitle: "Konstruksi modal berfrasa, peringatan urgensi, dan pembedaan Used to vs Be used to",
    levelBadge: "Fase 3 (B1) · Modul 27",
    cefrBand: "B1",
    estimatedMinutes: 25,
  },
  {
    id: "modul-17-participle-adjectives",
    moduleNumber: 28,
    phaseNumber: 3,
    title: "Participle Adjectives: -ed vs -ing (Perasaan vs Karakteristik)",
    subtitle: "Membedakan kondisi internal yang dialami subjek dengan sifat penyebab dari luar",
    levelBadge: "Fase 3 (B1) · Modul 28",
    cefrBand: "B1",
    estimatedMinutes: 20,
  },
  {
    id: "modul-18-comparative-superlative",
    moduleNumber: 29,
    phaseNumber: 3,
    title: "Comparative & Superlative Degrees & Proportional Structures",
    subtitle: "Komparasi presisi, larangan double comparative, dan pola \"The more... the more...\"",
    levelBadge: "Fase 3 (B1) · Modul 29",
    cefrBand: "B1",
    estimatedMinutes: 25,
  },
  {
    id: "modul-19-adverbs-placement",
    moduleNumber: 30,
    phaseNumber: 3,
    title: "Adverbs & Adverbial Placement (Manner, Frequency, Degree & Sentence Adverbs)",
    subtitle: "Posisi penempatan kata keterangan dan larangan memisahkan Verb dari Direct Object",
    levelBadge: "Fase 3 (B1) · Modul 30",
    cefrBand: "B1",
    estimatedMinutes: 25,
  },
  {
    id: "modul-11-core-verb-types",
    moduleNumber: 31,
    phaseNumber: 3,
    title: "Core Verb Types: Transitive, Intransitive, dan Ergative Verbs",
    subtitle: "Memahami predikat berobjek, predikat tanpa objek, dan kata kerja dua arah",
    levelBadge: "Fase 3 (B1) · Modul 31",
    cefrBand: "B1",
    estimatedMinutes: 25,
    isOptionalEnrichment: true,
  },
  {
    id: "modul-16-royal-order-adjectives",
    moduleNumber: 32,
    phaseNumber: 3,
    title: "Adjectives & The Royal Order of Adjectives (OSASCOMP)",
    subtitle: "Urutan baku susunan kata sifat majemuk penutur asli",
    levelBadge: "Fase 3 (B1) · Modul 32",
    cefrBand: "B1",
    estimatedMinutes: 20,
    isOptionalEnrichment: true,
  },
  {
    id: "modul-b2-perfect-continuous-future-perfect",
    moduleNumber: 33,
    phaseNumber: 4,
    title: "Aspek Lanjutan: Past Perfect, Perfect Continuous & Future Perfect",
    subtitle: "Kronologi dua titik lampau (had + V3), penekanan durasi proses (have/had been + V-ing), dan target selesai masa depan (by 2030, will have + V3)",
    levelBadge: "Fase 4 (B2) · Modul 33",
    cefrBand: "B2",
    estimatedMinutes: 30,
  },
  {
    id: "modul-22-clause-anatomy",
    moduleNumber: 34,
    phaseNumber: 4,
    title: "Anatomy of a Clause: Subject, Finite Verb, Complements, and Adjuncts",
    subtitle: "Membedah rangka konstituen kalimat dan membedakan Finite vs Non-finite Verb",
    levelBadge: "Fase 4 (B2) · Modul 34",
    cefrBand: "B2",
    estimatedMinutes: 30,
  },
  {
    id: "modul-23-five-sentence-patterns",
    moduleNumber: 35,
    phaseNumber: 4,
    title: "The 5 Fundamental Sentence Patterns (S-V, S-V-O, S-V-C, S-V-IO-DO, S-V-O-OC)",
    subtitle: "Arsitektur rangka dasar kalimat bahasa Inggris dari sederhana ke kompleks",
    levelBadge: "Fase 4 (B2) · Modul 35",
    cefrBand: "B2",
    estimatedMinutes: 25,
  },
  {
    id: "modul-24-subject-verb-agreement-advanced",
    moduleNumber: 36,
    phaseNumber: 4,
    title: "Subject-Verb Agreement Lanjutan (Intervening Phrases & Proximity)",
    subtitle: "Menyelaraskan jumlah subjek dan menembus frasa sisipan panjang",
    levelBadge: "Fase 4 (B2) · Modul 36",
    cefrBand: "B2",
    estimatedMinutes: 25,
  },
  {
    id: "modul-25-sentence-errors-elimination",
    moduleNumber: 37,
    phaseNumber: 4,
    title: "Sentence Errors Elimination: Fragments, Run-ons, dan Comma Splices",
    subtitle: "Mendeteksi dan memperbaiki 3 kesalahan utama penyambungan kalimat",
    levelBadge: "Fase 4 (B2) · Modul 37",
    cefrBand: "B2",
    estimatedMinutes: 25,
  },
  {
    id: "modul-21-dependent-prepositions",
    moduleNumber: 38,
    phaseNumber: 4,
    title: "Dependent Prepositions & Fixed Prepositional Collocations",
    subtitle: "Pasangan preposisi tetap pada Verbs & Adjectives penentu skor internasional",
    levelBadge: "Fase 4 (B2) · Modul 38",
    cefrBand: "B2",
    estimatedMinutes: 25,
  },
  {
    id: "modul-29-passive-voice",
    moduleNumber: 39,
    phaseNumber: 4,
    title: "Passive Voice Transformation & Stative Passive Structures",
    subtitle: "Objektivitas penulisan ilmiah, agen tersembunyi, dan impersonal passive",
    levelBadge: "Fase 4 (B2) · Modul 39",
    cefrBand: "B2",
    estimatedMinutes: 30,
  },
  {
    id: "modul-b1-reported-speech",
    moduleNumber: 40,
    phaseNumber: 4,
    title: "Reported Speech: Backshift Tenses, Reporting Verbs & Indirect Questions",
    subtitle: "Mengubah ujaran langsung menjadi laporan tidak langsung secara akurat, variasi reporting verbs akademik, serta pelaporan pertanyaan dan perintah",
    levelBadge: "Fase 4 (B2) · Modul 40",
    cefrBand: "B2",
    estimatedMinutes: 24,
  },
  {
    id: "modul-31-conjunctions-transitions",
    moduleNumber: 41,
    phaseNumber: 4,
    title: "Coordinating Conjunctions (FANBOYS), Subordinasi, dan Transisi Antar-Kalimat",
    subtitle: "Membangun jembatan logika antar gagasan tanpa kompromi tanda baca",
    levelBadge: "Fase 4 (B2) · Modul 41",
    cefrBand: "B2",
    estimatedMinutes: 25,
  },
  {
    id: "modul-30-conditionals-logic",
    moduleNumber: 42,
    phaseNumber: 5,
    title: "Conditionals Logic: Zero, First, Second, Third, dan Mixed Conditionals",
    subtitle: "Pengandaian ilmiah, kemungkinan masa depan, hipotesis imajinatif, dan penyesalan lampau",
    levelBadge: "Fase 5 (C1) · Modul 42",
    cefrBand: "C1",
    estimatedMinutes: 30,
  },
  {
    id: "modul-32-relative-clauses",
    moduleNumber: 43,
    phaseNumber: 5,
    title: "Relative Clauses: Defining vs Non-Defining, Punctuation, dan Relative Pronoun Omission",
    subtitle: "Klausa penjelas esensial vs tambahan, aturan koma, dan reduksi pronoun kontak",
    levelBadge: "Fase 5 (C1) · Modul 43",
    cefrBand: "C1",
    estimatedMinutes: 30,
  },
  {
    id: "modul-33-noun-clauses-embedded-questions",
    moduleNumber: 44,
    phaseNumber: 5,
    title: "Noun Clauses & Embedded Questions",
    subtitle: "Klausa yang bertindak sebagai nomina dan susunan kata pernyataan dalam pertanyaan terselip",
    levelBadge: "Fase 5 (C1) · Modul 44",
    cefrBand: "C1",
    estimatedMinutes: 25,
  },
  {
    id: "modul-c1-causatives-clefts",
    moduleNumber: 45,
    phaseNumber: 5,
    title: "Causatives, Cleft Sentences & Academic Hedging (C1 Precision)",
    subtitle: "Menguasai struktur kausatif (have/get something done), kalimat penekanan (It is... that / What... is), dan bahasa kehati-hatian ilmiah",
    levelBadge: "Fase 5 (C1) · Modul 45",
    cefrBand: "C1",
    estimatedMinutes: 25,
  },
  {
    id: "modul-34-subjunctive-and-inversion",
    moduleNumber: 46,
    phaseNumber: 5,
    title: "Subjunctive Mood & Inversion for Emphasis",
    subtitle: "Modus mandat formal dan pembalikan subjek-predikat untuk penekanan retorika tingkat tinggi",
    levelBadge: "Fase 5 (C1) · Modul 46",
    cefrBand: "C1",
    estimatedMinutes: 30,
  },
  {
    id: "modul-35-participle-clauses-register-mastery",
    moduleNumber: 47,
    phaseNumber: 5,
    title: "Participle Clauses, Absolute Structures & Academic Register Mastery (Presisi Akademik C1: IELTS & TOEFL iBT 2026)",
    subtitle: "Reduksi klausa tingkat tinggi, eliminasi dangling modifiers, dan pemadatan sintaksis puncak",
    levelBadge: "Fase 5 (C1) · Modul 47",
    cefrBand: "C1",
    estimatedMinutes: 30,
  },
];

export const REQUIRED_CURRICULUM_META: CurriculumModuleMeta[] = CURRICULUM_META.filter(
  (m) => !m.isOptionalEnrichment,
);

export const OPTIONAL_ENRICHMENT_COUNT =
  CURRICULUM_META.length - REQUIRED_CURRICULUM_META.length;

/** Required core module count (44) used for core roadmap mastery bars. */
export const CURRICULUM_MODULE_COUNT = REQUIRED_CURRICULUM_META.length;

export const ACTIVE_CURRICULUM_ID_SET: ReadonlySet<string> = new Set(
  CURRICULUM_META.map((m) => m.id),
);

export const REQUIRED_CURRICULUM_ID_SET: ReadonlySet<string> = new Set(
  REQUIRED_CURRICULUM_META.map((m) => m.id),
);

const MODULE_META_BY_ID = new Map(CURRICULUM_META.map((m) => [m.id, m]));

function computePhaseDurationLabel(moduleIds: readonly string[]): string {
  const requiredMinutes = moduleIds.reduce((sum, id) => {
    const mod = MODULE_META_BY_ID.get(id);
    if (!mod || mod.isOptionalEnrichment) return sum;
    return sum + (mod.estimatedMinutes ?? 20);
  }, 0);
  const hours = (requiredMinutes / 60).toFixed(1);
  return `~${hours} jam materi inti`;
}

function buildPhaseMeta(
  config: Omit<RoadmapPhaseMeta, "phaseDurationLabel" | "cambridgeHoursLabel">,
): RoadmapPhaseMeta {
  const phaseDurationLabel = computePhaseDurationLabel(config.moduleIds);
  return {
    ...config,
    phaseDurationLabel,
    cambridgeHoursLabel: phaseDurationLabel,
  };
}

export const ROADMAP_PHASES: RoadmapPhaseMeta[] = [
  buildPhaseMeta({
    phaseNumber: 1,
    cefr: "A1",
    title: "Foundation (A1)",
    fullName: "Fase 1: Foundation (CEFR A1)",
    subtitle:
      "Fondasi kalimat komunikatif harian: Subject/Object Pronouns, Dummy It & There, To Be (nominal vs verbal), Simple Present & SVA dasar, operator Do/Does/Did, 5W1H, angka & posisi sifat (Adj + Noun), perintah/penghubung dasar, serta ungkapan sosial.",
    cefrReferenceHint: "Ref. CEFR A1: 90-100 jam paparan total termasuk praktik mandiri",
    tone: "c-rose",
    moduleIds: [
      "modul-01-subject-pronouns",
      "modul-01b-object-pronouns",
      "modul-01c-dummy-it-there",
      "modul-02-to-be-foundations",
      "modul-05-subject-verb-agreement-fundamental",
      "modul-04-do-does-did-operator",
      "modul-00d-5w1h-basic-questions",
      "modul-00b-numbers-colors-time",
      "modul-a1-imperatives-basic-connectors",
      "modul-00c-greetings-social-expressions",
    ],
    alignedExerciseDomainIds: ["zero_foundation"],
    alignedBatteryIds: ["assess-foundation-a1-a2"],
    pairedSkills: [
      {
        id: "a1-dictation",
        label: "Dikte Ejaan & Fonem",
        badge: "Track",
        targetType: "lesson",
        trackSlug: "pronunciation-speaking",
        lessonSlug: "spelling-numbers-dictation-survival",
      },
      {
        id: "a1-vocab",
        label: "Kosakata Oxford 3000",
        badge: "Studio",
        targetType: "labTool",
        labTool: "flashcards",
      },
      {
        id: "a1-listening",
        label: "Listening Studio",
        badge: "Studio",
        targetType: "labTool",
        labTool: "listening",
      },
    ],
  }),
  buildPhaseMeta({
    phaseNumber: 2,
    cefr: "A2",
    title: "Elementary (A2)",
    fullName: "Fase 2: Elementary (CEFR A2)",
    subtitle:
      "Countable/uncountable, artikel, quantifiers, possessive/reflexive pronouns, preposisi ruang-waktu, peran ganda Have/Has/Had sebelum tenses inti (Present, Past, Past Simple vs Present Perfect, Future), serta pola dasar kata kerja & kalimat utuh.",
    cefrReferenceHint: "Ref. CEFR A2: 180-200 jam paparan kumulatif termasuk praktik mandiri",
    tone: "c-dune",
    moduleIds: [
      "modul-07-countable-uncountable",
      "modul-08-articles-system",
      "modul-10-quantifiers-distributives",
      "modul-09-pronoun-declension-advanced",
      "modul-20-prepositions-hierarchy",
      "modul-03-have-has-had-mastery",
      "modul-26-present-dimensions",
      "modul-27-past-dimensions",
      "modul-a2-past-simple-vs-present-perfect",
      "modul-28-future-dimensions",
      "modul-a2-core-verb-patterns-and-clauses",
      "modul-06-noun-types",
    ],
    alignedExerciseDomainIds: ["parts_of_speech", "tenses_timeline"],
    alignedBatteryIds: ["assess-foundation-a1-a2"],
    pairedSkills: [
      {
        id: "a2-collocations",
        label: "Collocations Dasar",
        badge: "Track",
        targetType: "lesson",
        trackSlug: "vocabulary-mastery",
        lessonSlug: "collocations-academic",
      },
      {
        id: "a2-reading",
        label: "Skimming & Scanning",
        badge: "Track",
        targetType: "lesson",
        trackSlug: "reading-writing-workshop",
        lessonSlug: "skimming-scanning-inference",
      },
      {
        id: "a2-listening",
        label: "Listening & Speaking",
        badge: "Studio",
        targetType: "labTool",
        labTool: "listening",
      },
    ],
  }),
  buildPhaseMeta({
    phaseNumber: 3,
    cefr: "B1",
    title: "Intermediate (B1)",
    fullName: "Fase 3: Intermediate (CEFR B1)",
    subtitle:
      "Stative vs Dynamic verbs, Linking verbs, Gerund vs To-Infinitive, Modals & Semi-Modals, Participle Adjectives (-ed/-ing), Comparatives, dan penempatan Adverbs (disertai 2 modul pengayaan opsional).",
    cefrReferenceHint: "Ref. CEFR B1: 350-400 jam paparan kumulatif termasuk praktik mandiri",
    tone: "c-mauve",
    moduleIds: [
      "modul-12-stative-vs-dynamic-verbs",
      "modul-13-linking-verbs",
      "modul-b1-gerunds-infinitives",
      "modul-14-modals-auxiliaries",
      "modul-15-semi-modals-phrasals",
      "modul-17-participle-adjectives",
      "modul-18-comparative-superlative",
      "modul-19-adverbs-placement",
      "modul-11-core-verb-types",
      "modul-16-royal-order-adjectives",
    ],
    alignedExerciseDomainIds: ["parts_of_speech", "sentence_concordance"],
    alignedBatteryIds: ["assess-concordance-b1"],
    pairedSkills: [
      {
        id: "b1-ielts-tfng",
        label: "IELTS Reading TFNG",
        badge: "Track",
        targetType: "lesson",
        trackSlug: "ielts-prep",
        lessonSlug: "ielts-reading-question-types",
      },
      {
        id: "b1-toefl-reading",
        label: "TOEFL 2026 Reading",
        badge: "Track",
        targetType: "lesson",
        trackSlug: "toefl-prep",
        lessonSlug: "toefl-reading-advanced-strategies",
      },
      {
        id: "b1-itp-structure",
        label: "TOEFL ITP Structure",
        badge: "Track",
        targetType: "lesson",
        trackSlug: "toefl-itp-prep",
        lessonSlug: "itp-structure-one-clause-participles-connectors",
      },
    ],
  }),
  buildPhaseMeta({
    phaseNumber: 4,
    cefr: "B2",
    title: "Upper-Intermediate (B2)",
    fullName: "Fase 4: Upper-Intermediate (CEFR B2)",
    subtitle:
      "Aspek tense lanjutan (Past Perfect, Perfect Continuous, Future Perfect), anatomi klausa, 5 pola kalimat, SVA lanjutan, eliminasi fragment/comma splice, dependent prepositions, Passive Voice, Reported Speech, dan kohesi wacana.",
    cefrReferenceHint: "Ref. CEFR B2: 500-600 jam paparan kumulatif termasuk praktik mandiri",
    tone: "c-graphite",
    moduleIds: [
      "modul-b2-perfect-continuous-future-perfect",
      "modul-22-clause-anatomy",
      "modul-23-five-sentence-patterns",
      "modul-24-subject-verb-agreement-advanced",
      "modul-25-sentence-errors-elimination",
      "modul-21-dependent-prepositions",
      "modul-29-passive-voice",
      "modul-b1-reported-speech",
      "modul-31-conjunctions-transitions",
    ],
    alignedExerciseDomainIds: ["sentence_concordance", "tenses_timeline", "advanced_syntax"],
    alignedBatteryIds: ["assess-tenses-b2"],
    pairedSkills: [
      {
        id: "b2-paraphrase",
        label: "Paraphrase & Synthesis",
        badge: "Track",
        targetType: "lesson",
        trackSlug: "reading-writing-workshop",
        lessonSlug: "paraphrasing-and-summarizing",
      },
      {
        id: "b2-ielts-task1",
        label: "IELTS Task 1 Data",
        badge: "Track",
        targetType: "lesson",
        trackSlug: "ielts-prep",
        lessonSlug: "academic-task-1-data-reporting",
      },
      {
        id: "b2-toefl-discussion",
        label: "TOEFL 2026 Discussion",
        badge: "Track",
        targetType: "lesson",
        trackSlug: "toefl-prep",
        lessonSlug: "integrated-writing-synthesis",
      },
    ],
  }),
  buildPhaseMeta({
    phaseNumber: 5,
    cefr: "C1",
    title: "Advanced & Academic (C1)",
    fullName: "Fase 5: Advanced & Academic Mastery (CEFR C1)",
    subtitle:
      "Conditionals lengkap, Relative & Noun Clauses, Causatives & Cleft Sentences, Academic Hedging, Subjunctive, Inversion, dan Participle Clauses untuk presisi akademik C1.",
    cefrReferenceHint: "Ref. CEFR C1: 700-800 jam paparan kumulatif termasuk praktik mandiri",
    tone: "c-crimson",
    moduleIds: [
      "modul-30-conditionals-logic",
      "modul-32-relative-clauses",
      "modul-33-noun-clauses-embedded-questions",
      "modul-c1-causatives-clefts",
      "modul-34-subjunctive-and-inversion",
      "modul-35-participle-clauses-register-mastery",
    ],
    alignedExerciseDomainIds: ["advanced_syntax", "exam_structure"],
    alignedBatteryIds: ["assess-advanced-c1", "assess-toefl-swe", "assess-ielts-gra-lexis"],
    pairedSkills: [
      {
        id: "c1-ielts-task2",
        label: "IELTS Task 2 Essay",
        badge: "Track",
        targetType: "lesson",
        trackSlug: "ielts-prep",
        lessonSlug: "writing-task-2-argumentative-mastery",
      },
      {
        id: "c1-toefl-speaking",
        label: "TOEFL 2026 Speaking",
        badge: "Track",
        targetType: "lesson",
        trackSlug: "toefl-prep",
        lessonSlug: "toefl-speaking-tasks-mastery",
      },
      {
        id: "c1-itp-inversions",
        label: "TOEFL ITP Clauses",
        badge: "Track",
        targetType: "lesson",
        trackSlug: "toefl-itp-prep",
        lessonSlug: "itp-structure-clauses-reduction-and-inversions",
      },
    ],
  }),
];

/**
 * Non-destructively normalizes completed Core Roadmap topic IDs against all 47 active modules
 * (44 required + 3 optional enrichment), resolving legacy grammar aliases while ignoring
 * relocated pronunciation IDs. Callers computing required mastery progress should filter by
 * REQUIRED_CURRICULUM_ID_SET or clamp at <= 100%.
 */
export function normalizeActiveCompletedTopics(rawTopics: readonly string[] | undefined): string[] {
  if (!rawTopics || rawTopics.length === 0) return [];
  const seen = new Set<string>();
  for (const raw of rawTopics) {
    const resolved = resolveModuleId(raw);
    if (ACTIVE_CURRICULUM_ID_SET.has(resolved)) {
      seen.add(resolved);
    }
  }
  return Array.from(seen);
}

/**
 * Non-destructively normalizes completed Track lesson IDs against the 6 active tracks (41 units)
 * and auto-credits pron-01/02/03 when raw completedTopics contains the relocated pronunciation modules.
 */
export function normalizeActiveCompletedLessons(
  rawLessons: readonly string[] | undefined,
  rawTopics?: readonly string[] | undefined,
): string[] {
  const seen = new Set<string>();
  for (const id of rawLessons || []) {
    if (ACTIVE_TRACK_LESSON_IDS.has(id)) {
      seen.add(id);
    }
  }
  for (const topicId of rawTopics || []) {
    const creditedLesson = RELOCATED_MODULE_TO_LESSON_ID[topicId];
    if (creditedLesson && ACTIVE_TRACK_LESSON_IDS.has(creditedLesson)) {
      seen.add(creditedLesson);
    }
  }
  return Array.from(seen);
}

export function getRoadmapPhasesForAssessmentBattery(batteryId: string): RoadmapPhaseMeta[] {
  return ROADMAP_PHASES.filter((p) => p.alignedBatteryIds.includes(batteryId));
}

export const TRACK_PREVIEWS: TrackPreviewMeta[] = TRACKS.map((track) => ({
  id: track.id,
  slug: track.slug,
  title: track.title,
  badgeText: track.badgeText,
  totalLessons: track.lessons.length,
  lessons: track.lessons.map((lesson) => ({
    id: lesson.id,
    slug: lesson.slug,
    title: lesson.title,
    summary: lesson.summary,
    readTimeMin: lesson.readTimeMin,
  })),
}));

export const TRACK_COUNT = TRACK_PREVIEWS.length;

export async function sampleCurriculumQuestionsAsync(
  limit: number,
  cefrLevel?: string,
): Promise<QuizQuestionItem[]> {
  const { UPWORD_CURRICULUM } = await import("./upword-curriculum");
  const normalizedLevel = (cefrLevel || "").toUpperCase();
  const preferredBands = new Set<string>();
  if (normalizedLevel.includes("A1")) {
    preferredBands.add("A1");
    preferredBands.add("A2");
  } else if (normalizedLevel.includes("A2")) {
    preferredBands.add("A1");
    preferredBands.add("A2");
    preferredBands.add("B1");
  } else if (normalizedLevel.includes("B1")) {
    preferredBands.add("A2");
    preferredBands.add("B1");
    preferredBands.add("B2");
  } else if (normalizedLevel.includes("B2")) {
    preferredBands.add("B1");
    preferredBands.add("B2");
    preferredBands.add("C1");
  } else if (normalizedLevel.includes("C1") || normalizedLevel.includes("C2")) {
    preferredBands.add("B2");
    preferredBands.add("C1");
  }

  const prioritized: QuizQuestionItem[] = [];
  const fallback: QuizQuestionItem[] = [];

  UPWORD_CURRICULUM.forEach((mod, idx) => {
    const band = MODULE_META_BY_ID.get(mod.id)?.cefrBand || CURRICULUM_META[idx]?.cefrBand || "B1";
    const bucket = preferredBands.size === 0 || preferredBands.has(band) ? prioritized : fallback;
    for (const q of mod.questions || []) {
      bucket.push({
        id: q.id,
        question: q.question,
        options: q.options,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
        category: mod.title,
        topicId: mod.id,
        ...(q.errorTag ? { errorTag: q.errorTag } : {}),
      });
    }
  });

  const shuffle = <T,>(arr: T[]): T[] => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const combined = [...shuffle(prioritized), ...shuffle(fallback)];
  return combined.slice(0, Math.max(1, Math.min(limit, combined.length)));
}
