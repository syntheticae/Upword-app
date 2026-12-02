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
  usedInExams: string[];
  isOptionalEnrichment?: boolean;
  contentRevision?: number;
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

/**
 * True 1:1 consolidated legacy module IDs that safely transfer completion credit
 * onto their merged active module during the 2026+ curriculum overhaul.
 */
export const LEGACY_MODULE_CREDIT_ALIASES: Record<string, string> = {
  "modul-00e-to-be-present-foundations": "modul-02-to-be-foundations",
  "modul-15-semi-modals-phrasals": "modul-14-modals-auxiliaries",
  "modul-13-linking-verbs": "modul-12-stative-vs-dynamic-verbs",
};

/**
 * Retired legacy module IDs kept strictly for URL navigation fallback (anti-404).
 * NEVER transfer completion credit through this map!
 */
export const LEGACY_MODULE_REDIRECT_ONLY: Record<string, string> = {
  "modul-06-noun-types": "modul-24-subject-verb-agreement-advanced",
  "modul-11-core-verb-types": "modul-29-passive-voice",
  "modul-16-royal-order-adjectives": "modul-a1-imperatives-basic-connectors",
};

/** Combined alias lookup for URL/navigation resolution without 404s. */
export const LEGACY_MODULE_ID_ALIASES: Record<string, string> = {
  ...LEGACY_MODULE_CREDIT_ALIASES,
  ...LEGACY_MODULE_REDIRECT_ONLY,
};

/** Relocated pronunciation, dictation & spoken-pragmatics modules mapped to Track units. */
export const RELOCATED_MODULE_TO_LESSON_ID: Record<string, string> = {
  "modul-00a-alphabet-phonetics": "pron-01",
  "modul-00b-numbers-colors-time": "pron-01",
  "modul-00c-greetings-social-expressions": "pron-05",
  "modul-01b-core-pronunciation-id": "pron-02",
  "modul-b1-stress-connected-speech": "pron-03",
};

export const RELOCATED_MODULE_TO_LESSON_SLUG: Record<string, string> = {
  "modul-00a-alphabet-phonetics": "spelling-numbers-dictation-survival",
  "modul-00b-numbers-colors-time": "spelling-numbers-dictation-survival",
  "modul-00c-greetings-social-expressions": "spoken-pragmatics-repair-and-circumlocution",
  "modul-01b-core-pronunciation-id": "indonesian-critical-phonemes-minimal-pairs",
  "modul-b1-stress-connected-speech": "word-stress-endings-and-weak-forms",
};

export function resolveModuleId(rawId: string | undefined): string {
  if (!rawId) return CURRICULUM_META[0].id;
  return LEGACY_MODULE_ID_ALIASES[rawId] || rawId;
}

export const CURRICULUM_META: CurriculumModuleMeta[] = [
  {
    id: "modul-a1-prolog-grammar-map",
    moduleNumber: 1,
    phaseNumber: 1,
    title: "Prolog Fungsi Grammar Dasar: 4 Kelas Kata Inti & Tulang Punggung S-V-O",
    subtitle: "Peta visual nol jargon tentang 4 peran kata utama, susunan baku Subjek-Kata Kerja-Objek, dan posisi kata sifat bahasa Inggris",
    levelBadge: "Fase 1 (A1) · Modul 01",
    cefrBand: "A1",
    estimatedMinutes: 12,
    usedInExams: ["TOEFL 2026 Build a Sentence", "IELTS Writing T1-T2", "IELTS Speaking P1-P3"],
  },
  {
    id: "modul-a1-prolog-tenses-map",
    moduleNumber: 2,
    phaseNumber: 1,
    title: "Prolog Peta Besar Tenses: Logika 3 Waktu x 4 Lensa Tanpa Hafal 16 Rumus",
    subtitle: "Memahami kenapa kata kerja Inggris berubah bentuk (V1/V2/V3/V-ing), kompas visual 3 Waktu x 4 Lensa, dan 4 tenses inti penopang ~85% ujian",
    levelBadge: "Fase 1 (A1) · Modul 02",
    cefrBand: "A1",
    estimatedMinutes: 12,
    usedInExams: ["IELTS Writing T1-T2", "IELTS Speaking P1-P3", "TOEFL 2026 Academic Discussion"],
  },
  {
    id: "modul-01-subject-pronouns",
    moduleNumber: 3,
    phaseNumber: 1,
    title: "Subject Pronouns: I, You, He, She, It, We, They",
    subtitle: "Mengenali pelaku kalimat sehari-hari, aturan wajib subjek, pengecualian kalimat perintah, dan huruf kapital I",
    levelBadge: "Fase 1 (A1) · Modul 03",
    cefrBand: "A1",
    estimatedMinutes: 15,
    usedInExams: ["TOEFL 2026 Build a Sentence", "IELTS Writing T1-T2", "IELTS Speaking P1-P3"],
  },
  {
    id: "modul-01b-object-pronouns",
    moduleNumber: 4,
    phaseNumber: 1,
    title: "Object Pronouns: me, him, her, us, them & Uji Buang Nama",
    subtitle: "Kata ganti penerima aksi setelah kata kerja dan kata depan (preposisi), serta cara cepat memilih I vs me",
    levelBadge: "Fase 1 (A1) · Modul 04",
    cefrBand: "A1",
    estimatedMinutes: 15,
    usedInExams: ["TOEFL 2026 Build a Sentence", "TOEFL 2026 Write an Email", "IELTS Speaking P1-P3"],
  },
  {
    id: "modul-01c-dummy-it-there",
    moduleNumber: 5,
    phaseNumber: 1,
    title: "Subjek Penopang Sehari-hari: It is & There is/are",
    subtitle: "Menyatakan cuaca, jam, hari, jarak dengan 'It is' serta keberadaan benda dengan 'There is / There are'",
    levelBadge: "Fase 1 (A1) · Modul 05",
    cefrBand: "A1",
    estimatedMinutes: 15,
    usedInExams: ["IELTS Writing T1", "IELTS Speaking P1-P2", "TOEFL 2026 Build a Sentence"],
  },
  {
    id: "modul-02-to-be-foundations",
    moduleNumber: 6,
    phaseNumber: 1,
    title: "Kata Kerja To Be (Am, Is, Are, Was, Were) & Kalimat Nominal vs Verbal",
    subtitle: "Menghubungkan subjek dengan sifat, profesi, atau lokasi serta memisahkannya dari kata kerja tindakan",
    levelBadge: "Fase 1 (A1) · Modul 06",
    cefrBand: "A1",
    estimatedMinutes: 20,
    usedInExams: ["IELTS Writing T1-T2", "TOEFL 2026 Write an Email", "TOEFL 2026 Build a Sentence"],
  },
  {
    id: "modul-05-subject-verb-agreement-fundamental",
    moduleNumber: 7,
    phaseNumber: 1,
    title: "Simple Present & Kesesuaian Subjek-Predikat Dasar (-s/-es)",
    subtitle: "Menyelaraskan subjek tunggal vs jamak, ejaan akhiran -s/-es/-ies, dan kata ganti seperti everyone",
    levelBadge: "Fase 1 (A1) · Modul 07",
    cefrBand: "A1",
    estimatedMinutes: 20,
    usedInExams: ["IELTS Writing T1-T2", "TOEFL 2026 Complete the Words", "TOEFL 2026 Academic Discussion"],
  },
  {
    id: "modul-04-do-does-did-operator",
    moduleNumber: 8,
    phaseNumber: 1,
    title: "Kata Kerja Bantu DO, DOES, DID: Negasi, Tanya, & Penekanan",
    subtitle: "Membuat kalimat tidak dan pertanyaan dengan do/does/did serta menjaga kata kerja utama tetap bentuk dasar (V1)",
    levelBadge: "Fase 1 (A1) · Modul 08",
    cefrBand: "A1",
    estimatedMinutes: 20,
    usedInExams: ["TOEFL 2026 Build a Sentence", "TOEFL 2026 Interview", "IELTS Speaking P1-P3"],
  },
  {
    id: "modul-00d-5w1h-basic-questions",
    moduleNumber: 9,
    phaseNumber: 1,
    title: "Kata Tanya Inti (5W1H) & Urutan Kata Pertanyaan Dasar",
    subtitle: "Menggali informasi dengan What, Who, Where, When, Why, How, pertanyaan dengan To Be dan Do/Does/Did, serta Yes/No Short Answers",
    levelBadge: "Fase 1 (A1) · Modul 09",
    cefrBand: "A1",
    estimatedMinutes: 20,
    usedInExams: ["TOEFL 2026 Build a Sentence", "TOEFL 2026 Interview", "IELTS Speaking P1"],
  },
  {
    id: "modul-a1-imperatives-basic-connectors",
    moduleNumber: 10,
    phaseNumber: 1,
    title: "Penghubung Kalimat Dasar (and, but, or, because, so) & Mekanika Penulisan Wajib",
    subtitle: "Menyambung ide dengan and/but/or/because/so tanpa jebakan \"Because..., so...\", urutan baku Determiner + Adjective + Noun (Opini sebelum Fakta), serta kapitalisasi & apostrof wajib",
    levelBadge: "Fase 1 (A1) · Modul 10",
    cefrBand: "A1",
    estimatedMinutes: 20,
    usedInExams: ["TOEFL 2026 Write an Email", "IELTS Writing T1-T2", "TOEFL 2026 Build a Sentence"],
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
    usedInExams: ["IELTS Writing T1-T2", "TOEFL 2026 Complete the Words", "IELTS Listening"],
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
    usedInExams: ["IELTS Writing T1-T2", "TOEFL 2026 Complete the Words", "TOEFL 2026 Write an Email"],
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
    usedInExams: ["IELTS Writing T1", "IELTS Reading", "TOEFL 2026 Academic Discussion"],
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
    usedInExams: ["TOEFL 2026 Complete the Words", "IELTS Writing T2", "TOEFL 2026 Write an Email"],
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
    usedInExams: ["IELTS Writing T1", "IELTS Listening", "TOEFL 2026 Write an Email"],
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
    usedInExams: ["IELTS Speaking P1-P3", "IELTS Writing T1-T2", "TOEFL 2026 Build a Sentence"],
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
    usedInExams: ["IELTS Speaking P1-P2", "IELTS Writing T1", "TOEFL 2026 Write an Email"],
  },
  {
    id: "modul-27-past-dimensions",
    moduleNumber: 18,
    phaseNumber: 2,
    title: "Waktu Lampau (A2): Simple Past, Past Continuous & High-Frequency Irregular Verbs",
    subtitle: "Menceritakan kejadian selesai di masa lalu (V2), latar belakang aksi terpotong (was/were + V-ing), dan 25 irregular verbs produktif untuk IELTS & TOEFL",
    levelBadge: "Fase 2 (A2) · Modul 18",
    cefrBand: "A2",
    estimatedMinutes: 25,
    usedInExams: ["IELTS Writing T1", "IELTS Speaking P2", "TOEFL 2026 Academic Discussion"],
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
    usedInExams: ["IELTS Writing T1-T2", "IELTS Speaking P1-P2", "TOEFL 2026 Write an Email"],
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
    usedInExams: ["IELTS Writing T1", "IELTS Speaking P3", "TOEFL 2026 Write an Email"],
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
    usedInExams: ["TOEFL 2026 Build a Sentence", "TOEFL 2026 Write an Email", "IELTS Writing T2"],
  },
  {
    id: "modul-a2-spelling-word-formation",
    moduleNumber: 22,
    phaseNumber: 2,
    title: "Ejaan, Bentuk Jamak & Word Formation Dasar (Prefix/Suffix Inti)",
    subtitle: "Aturan ejaan infleksi (-s/-es, -ed, -ing, doubling & -y ke -ies), akhiran pembentuk kelas kata, dan strategi slot kelas kata untuk TOEFL 2026 Complete the Words",
    levelBadge: "Fase 2 (A2) · Modul 22",
    cefrBand: "A2",
    estimatedMinutes: 20,
    usedInExams: ["TOEFL 2026 Complete the Words", "IELTS Listening", "IELTS Writing T1-T2"],
  },
  {
    id: "modul-12-stative-vs-dynamic-verbs",
    moduleNumber: 23,
    phaseNumber: 3,
    title: "Stative, Dynamic & Linking Verbs (Kognisi, Persepsi & Subject Complements)",
    subtitle: "Verba keadaan (stative) vs aksi (dynamic), dual-meaning verbs, linking verbs (be/seem/appear/remain/become/prove), dan aturan sensory verbs + Adjective",
    levelBadge: "Fase 3 (B1) · Modul 23",
    cefrBand: "B1",
    estimatedMinutes: 25,
    usedInExams: ["IELTS Writing T1-T2", "IELTS Speaking P2-P3", "TOEFL 2026 Academic Discussion"],
    contentRevision: 2,
  },
  {
    id: "modul-b1-gerunds-infinitives",
    moduleNumber: 24,
    phaseNumber: 3,
    title: "Gerunds (V-ing), To-Infinitives (To + V1) & Bare Infinitives",
    subtitle: "Gerund sebagai subjek & setelah preposisi, verba pemicu V-ing vs To-V1, 5 verba berubah makna, pola formal It is + Adj + to-V1, serta Bare Infinitives setelah make/let/help & verba persepsi",
    levelBadge: "Fase 3 (B1) · Modul 24",
    cefrBand: "B1",
    estimatedMinutes: 22,
    usedInExams: ["IELTS Writing T2", "TOEFL 2026 Build a Sentence", "TOEFL 2026 Academic Discussion"],
  },
  {
    id: "modul-14-modals-auxiliaries",
    moduleNumber: 25,
    phaseNumber: 3,
    title: "Modal Auxiliaries, Semi-Modals & Polite Requests untuk Email & Speaking",
    subtitle: "Modals murni, past modals (must/should/needn't have), semi-modals & used to vs be used to, permintaan sopan email/surat, dan hedging ringan",
    levelBadge: "Fase 3 (B1) · Modul 25",
    cefrBand: "B1",
    estimatedMinutes: 26,
    usedInExams: ["TOEFL 2026 Write an Email", "IELTS Writing T2", "IELTS Speaking P3"],
    contentRevision: 2,
  },
  {
    id: "modul-17-participle-adjectives",
    moduleNumber: 26,
    phaseNumber: 3,
    title: "Participle Adjectives: -ed vs -ing (Perasaan vs Karakteristik)",
    subtitle: "Membedakan kondisi internal yang dialami subjek dengan sifat penyebab dari luar",
    levelBadge: "Fase 3 (B1) · Modul 26",
    cefrBand: "B1",
    estimatedMinutes: 20,
    usedInExams: ["IELTS Writing T1-T2", "TOEFL 2026 Complete the Words", "IELTS Reading"],
    contentRevision: 2,
  },
  {
    id: "modul-18-comparative-superlative",
    moduleNumber: 27,
    phaseNumber: 3,
    title: "Comparative & Superlative Degrees & Proportional Structures",
    subtitle: "Komparasi presisi, larangan double comparative, dan pola \"The more... the more...\"",
    levelBadge: "Fase 3 (B1) · Modul 27",
    cefrBand: "B1",
    estimatedMinutes: 25,
    usedInExams: ["IELTS Writing T1", "IELTS Speaking P3", "TOEFL 2026 Academic Discussion"],
    contentRevision: 2,
  },
  {
    id: "modul-19-adverbs-placement",
    moduleNumber: 28,
    phaseNumber: 3,
    title: "Adverbs & Adverbial Placement (Manner, Frequency, Degree & Sentence Adverbs)",
    subtitle: "Posisi penempatan kata keterangan dan larangan memisahkan Verb dari Direct Object",
    levelBadge: "Fase 3 (B1) · Modul 28",
    cefrBand: "B1",
    estimatedMinutes: 25,
    usedInExams: ["IELTS Writing T1-T2", "TOEFL 2026 Build a Sentence", "IELTS Speaking P1-P3"],
    contentRevision: 2,
  },
  {
    id: "modul-b1-conditionals-basic",
    moduleNumber: 29,
    phaseNumber: 3,
    title: "Conditionals Dasar: Zero, First & Second Conditionals",
    subtitle: "Menyusun kalimat pengandaian sehari-hari hingga esai B1: fakta ilmiah (Zero), prediksi kebijakan nyata (First), dan hipotesis solusi (Second)",
    levelBadge: "Fase 3 (B1) · Modul 29",
    cefrBand: "B1",
    estimatedMinutes: 22,
    usedInExams: ["IELTS Speaking P1-P3", "IELTS Writing T2", "TOEFL 2026 Academic Discussion"],
  },
  {
    id: "modul-b1-defining-relative-clauses",
    moduleNumber: 30,
    phaseNumber: 3,
    title: "Defining Relative Clauses: Membangun Kalimat Kompleks Inti (who, which, that, where, whose)",
    subtitle: "Menggabungkan dua gagasan menjadi satu kalimat kompleks yang padat tanpa koma, aturan Contact Clauses, dan eliminasi pronoun objek ganda",
    levelBadge: "Fase 3 (B1) · Modul 30",
    cefrBand: "B1",
    estimatedMinutes: 24,
    usedInExams: ["IELTS Writing T1-T2", "TOEFL 2026 Build a Sentence", "TOEFL 2026 Academic Discussion"],
  },
  {
    id: "modul-29-passive-voice",
    moduleNumber: 31,
    phaseNumber: 3,
    title: "Passive Voice & Deskripsi Proses Akademik",
    subtitle: "Transformasi aktif ke pasif (Be + V3), process & stative passive untuk IELTS Task 1, impersonal passive, dan larangan memasifkan verba intransitif (occur/happen/exist)",
    levelBadge: "Fase 3 (B1) · Modul 31",
    cefrBand: "B1",
    estimatedMinutes: 30,
    usedInExams: ["IELTS Writing T1", "IELTS Writing T2", "IELTS Reading"],
    contentRevision: 2,
  },
  {
    id: "modul-b2-perfect-continuous-future-perfect",
    moduleNumber: 32,
    phaseNumber: 4,
    title: "Aspek Lanjutan: Past Perfect, Perfect Continuous, Future Perfect & Sequence of Tenses",
    subtitle: "Kronologi dua titik lampau (had + V3), durasi proses (have/had been + V-ing), target selesai masa depan (will have + V3), dan Sequence of Tenses dalam kalimat majemuk",
    levelBadge: "Fase 4 (B2) · Modul 32",
    cefrBand: "B2",
    estimatedMinutes: 30,
    usedInExams: ["IELTS Writing T1", "IELTS Speaking P2", "IELTS Reading"],
  },
  {
    id: "modul-22-clause-anatomy",
    moduleNumber: 33,
    phaseNumber: 4,
    title: "Anatomy of a Clause: Subject, Finite Verb, Complements, and Adjuncts",
    subtitle: "Membedah rangka konstituen kalimat dan membedakan Finite vs Non-finite Verb",
    levelBadge: "Fase 4 (B2) · Modul 33",
    cefrBand: "B2",
    estimatedMinutes: 30,
    usedInExams: ["TOEFL 2026 Build a Sentence", "IELTS Reading", "IELTS Writing T1-T2"],
    contentRevision: 2,
  },
  {
    id: "modul-23-five-sentence-patterns",
    moduleNumber: 34,
    phaseNumber: 4,
    title: "The 5 Fundamental Sentence Patterns (S-V, S-V-O, S-V-C, S-V-IO-DO, S-V-O-OC)",
    subtitle: "Arsitektur rangka dasar kalimat bahasa Inggris dari sederhana ke kompleks",
    levelBadge: "Fase 4 (B2) · Modul 34",
    cefrBand: "B2",
    estimatedMinutes: 25,
    usedInExams: ["TOEFL 2026 Build a Sentence", "IELTS Writing T2", "TOEFL 2026 Academic Discussion"],
    contentRevision: 2,
  },
  {
    id: "modul-24-subject-verb-agreement-advanced",
    moduleNumber: 35,
    phaseNumber: 4,
    title: "Subject-Verb Agreement Lanjutan (Intervening Phrases & Proximity)",
    subtitle: "Menyelaraskan jumlah subjek dan menembus frasa sisipan panjang",
    levelBadge: "Fase 4 (B2) · Modul 35",
    cefrBand: "B2",
    estimatedMinutes: 25,
    usedInExams: ["IELTS Writing T1-T2", "TOEFL 2026 Complete the Words", "TOEFL 2026 Academic Discussion"],
    contentRevision: 2,
  },
  {
    id: "modul-25-sentence-errors-elimination",
    moduleNumber: 36,
    phaseNumber: 4,
    title: "Sentence Errors Elimination: Fragments, Run-ons, dan Comma Splices",
    subtitle: "Mendeteksi dan memperbaiki 3 kesalahan utama penyambungan kalimat",
    levelBadge: "Fase 4 (B2) · Modul 36",
    cefrBand: "B2",
    estimatedMinutes: 25,
    usedInExams: ["IELTS Writing T1-T2", "TOEFL 2026 Write an Email", "TOEFL 2026 Academic Discussion"],
    contentRevision: 2,
  },
  {
    id: "modul-21-dependent-prepositions",
    moduleNumber: 37,
    phaseNumber: 4,
    title: "Dependent Prepositions & Fixed Prepositional Collocations",
    subtitle: "Pasangan preposisi tetap pada Verbs & Adjectives penentu skor internasional",
    levelBadge: "Fase 4 (B2) · Modul 37",
    cefrBand: "B2",
    estimatedMinutes: 25,
    usedInExams: ["TOEFL 2026 Complete the Words", "IELTS Writing T1-T2", "TOEFL 2026 Write an Email"],
    contentRevision: 2,
  },
  {
    id: "modul-31-conjunctions-transitions",
    moduleNumber: 38,
    phaseNumber: 4,
    title: "Coordinating Conjunctions (FANBOYS), Subordinasi, dan Transisi Antar-Kalimat",
    subtitle: "Membangun jembatan logika antar gagasan tanpa kompromi tanda baca",
    levelBadge: "Fase 4 (B2) · Modul 38",
    cefrBand: "B2",
    estimatedMinutes: 25,
    usedInExams: ["IELTS Writing T1-T2", "TOEFL 2026 Academic Discussion", "IELTS Reading"],
    contentRevision: 2,
  },
  {
    id: "modul-c1-parallelism-syntax",
    moduleNumber: 39,
    phaseNumber: 4,
    title: "Parallelism & Balanced Academic Syntax",
    subtitle: "Menyelaraskan bentuk gramatikal pada konjungsi korelatif, daftar serial, struktur komparatif, serta memperbaiki broken parallelism dalam esai akademik",
    levelBadge: "Fase 4 (B2) · Modul 39",
    cefrBand: "B2",
    estimatedMinutes: 24,
    usedInExams: ["IELTS Writing T1-T2", "TOEFL 2026 Academic Discussion", "TOEFL 2026 Build a Sentence"],
  },
  {
    id: "modul-b2-discourse-cohesion",
    moduleNumber: 40,
    phaseNumber: 4,
    title: "Discourse Cohesion: Theme-Rheme, Pronoun Reference & Paragraph Flow",
    subtitle: "Alur Given-to-New (Theme-Rheme), rujukan pronoun presisi (this/such + Noun), substitusi (do so, one, the former), serta rantai leksikal anti-overuse transisi",
    levelBadge: "Fase 4 (B2) · Modul 40",
    cefrBand: "B2",
    estimatedMinutes: 25,
    usedInExams: ["IELTS Writing T2", "IELTS Reading", "TOEFL 2026 Academic Discussion"],
  },
  {
    id: "modul-b1-reported-speech",
    moduleNumber: 41,
    phaseNumber: 4,
    title: "Academic Attribution & Indirect Questions (Reported Speech Ringkas)",
    subtitle: "Verba pelaporan akademik & sikap penulis, aturan backshift praktis (kapan mundur vs tetap Present), serta pertanyaan tidak langsung (ask whether/if/what + S + V) untuk Email & Diskusi",
    levelBadge: "Fase 4 (B2) · Modul 41",
    cefrBand: "B2",
    estimatedMinutes: 22,
    usedInExams: ["TOEFL 2026 Academic Discussion", "TOEFL 2026 Write an Email", "IELTS Writing T2"],
  },
  {
    id: "modul-30-conditionals-logic",
    moduleNumber: 42,
    phaseNumber: 5,
    title: "Advanced Conditionals: Third, Mixed & Hypothetical Nuance",
    subtitle: "Third Conditional (evaluasi lampau), Mixed Conditionals, alternatif \"If\" akademik (unless/provided that/as long as/in case/otherwise), dan inversi kondisional formal (Had/Were/Should)",
    levelBadge: "Fase 5 (C1) · Modul 42",
    cefrBand: "C1",
    estimatedMinutes: 30,
    usedInExams: ["IELTS Writing T2", "IELTS Speaking P3", "TOEFL 2026 Academic Discussion"],
    contentRevision: 2,
  },
  {
    id: "modul-32-relative-clauses",
    moduleNumber: 43,
    phaseNumber: 5,
    title: "Non-Defining Relative Clauses, 'Whom' & Reduced Relative Clauses",
    subtitle: "Apitan koma & sentential \"which\", pronomina formal \"whom\" & pied-piping (\"several of whom\", \"in which\"), reduksi partisipel V-ing/V3, dan pencegahan ambiguitas modifier",
    levelBadge: "Fase 5 (C1) · Modul 43",
    cefrBand: "C1",
    estimatedMinutes: 30,
    usedInExams: ["IELTS Writing T1-T2", "IELTS Reading", "TOEFL 2026 Build a Sentence"],
    contentRevision: 2,
  },
  {
    id: "modul-33-noun-clauses-embedded-questions",
    moduleNumber: 44,
    phaseNumber: 5,
    title: "Noun Clauses & Embedded Questions (S + V Order)",
    subtitle: "Klausa yang bertindak sebagai nomina dan susunan kata pernyataan dalam pertanyaan terselip",
    levelBadge: "Fase 5 (C1) · Modul 44",
    cefrBand: "C1",
    estimatedMinutes: 25,
    usedInExams: ["TOEFL 2026 Build a Sentence", "TOEFL 2026 Write an Email", "IELTS Writing T2"],
    contentRevision: 2,
  },
  {
    id: "modul-35-participle-clauses-register-mastery",
    moduleNumber: 45,
    phaseNumber: 5,
    title: "Participle Clauses, Academic Nominalization & Hedging (C1 Precision)",
    subtitle: "Participle clauses & anti-dangling modifier, Academic Nominalization & lexical density, pencegahan Zombie Nouns, dan Matriks Epistemic Stance & Hedging",
    levelBadge: "Fase 5 (C1) · Modul 45",
    cefrBand: "C1",
    estimatedMinutes: 28,
    usedInExams: ["IELTS Writing T2", "IELTS Reading", "TOEFL 2026 Academic Discussion"],
  },
  {
    id: "modul-34-subjunctive-and-inversion",
    moduleNumber: 46,
    phaseNumber: 5,
    title: "Subjunctive Mood & Formal Inversion for Emphasis",
    subtitle: "Modus mandat formal dan pembalikan subjek-predikat untuk penekanan retorika tingkat tinggi",
    levelBadge: "Fase 5 (C1) · Modul 46",
    cefrBand: "C1",
    estimatedMinutes: 30,
    usedInExams: ["IELTS Reading", "IELTS Writing T2", "TOEFL 2026 Academic Discussion"],
    isOptionalEnrichment: true,
    contentRevision: 2,
  },
  {
    id: "modul-c1-causatives-clefts",
    moduleNumber: 47,
    phaseNumber: 5,
    title: "Causatives & Cleft Sentences (It-Cleft & Wh-Cleft)",
    subtitle: "Modul Pengayaan C1: Causative aktif & pasif (have/make + V1, get + to-V1, have/get + Object + V3), It-Cleft, Wh-Cleft & Reverse Wh-Cleft untuk penekanan retoris",
    levelBadge: "Fase 5 (C1) · Modul 47",
    cefrBand: "C1",
    estimatedMinutes: 25,
    usedInExams: ["IELTS Speaking P3", "IELTS Writing T2", "IELTS Reading"],
    isOptionalEnrichment: true,
  },
  {
    id: "modul-c1-absolute-register",
    moduleNumber: 48,
    phaseNumber: 5,
    title: "Absolute Structures & C1 Academic Register Synthesis",
    subtitle: "Modul Pengayaan C1: frasa partisipel mandiri (Nominative Absolute & With-Absolutes), tangga transformasi register, dan sintesis kompleks alami",
    levelBadge: "Fase 5 (C1) · Modul 48",
    cefrBand: "C1",
    estimatedMinutes: 25,
    usedInExams: ["IELTS Reading", "IELTS Writing T2", "TOEFL 2026 Academic Discussion"],
    isOptionalEnrichment: true,
  },
];

export const REQUIRED_CURRICULUM_META: CurriculumModuleMeta[] = CURRICULUM_META.filter(
  (m) => !m.isOptionalEnrichment,
);

export const OPTIONAL_ENRICHMENT_COUNT =
  CURRICULUM_META.length - REQUIRED_CURRICULUM_META.length;

/** Required core module count (45) used for core roadmap mastery bars. */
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
      "Diawali Prolog Peta Grammar (4 kelas kata & S-V-O) dan Prolog Peta Besar Tenses (3 Waktu x 4 Lensa), dilanjutkan Subject/Object Pronouns, Dummy It & There, To Be (nominal vs verbal), Simple Present & SVA dasar, Do/Does/Did, 5W1H, serta penghubung dasar dan mekanika penulisan wajib.",
    cefrReferenceHint: "Ref. CEFR A1: 90-100 jam paparan total termasuk praktik mandiri",
    tone: "c-rose",
    moduleIds: [
      "modul-a1-prolog-grammar-map",
      "modul-a1-prolog-tenses-map",
      "modul-01-subject-pronouns",
      "modul-01b-object-pronouns",
      "modul-01c-dummy-it-there",
      "modul-02-to-be-foundations",
      "modul-05-subject-verb-agreement-fundamental",
      "modul-04-do-does-did-operator",
      "modul-00d-5w1h-basic-questions",
      "modul-a1-imperatives-basic-connectors",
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
      "Countable/uncountable, artikel, quantifiers, possessive/reflexive pronouns, preposisi ruang-waktu, peran ganda Have/Has/Had sebelum tenses inti (Present, Past, Past Simple vs Present Perfect, Future), pola dasar kata kerja, serta Ejaan, Bentuk Jamak & Word Formation dasar untuk TOEFL 2026 Complete the Words.",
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
      "modul-a2-spelling-word-formation",
    ],
    alignedExerciseDomainIds: ["parts_of_speech", "tenses_timeline"],
    alignedBatteryIds: ["assess-foundation-a1-a2"],
    pairedSkills: [
      {
        id: "a2-word-formation",
        label: "Word Formation & Prefiks",
        badge: "Track",
        targetType: "lesson",
        trackSlug: "vocabulary-mastery",
        lessonSlug: "word-formation-prefixes-suffixes",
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
      "Stative/Dynamic & Linking verbs, Gerunds/Infinitives & Bare Infinitives, Modals/Semi-Modals & Polite Requests, Participle Adjectives (-ed/-ing), Comparatives, Adverbs, serta fondasi kalimat kompleks lebih awal: Conditionals dasar (Zero/First/Second), Defining Relative Clauses, dan Passive Voice untuk deskripsi proses.",
    cefrReferenceHint: "Ref. CEFR B1: 350-400 jam paparan kumulatif termasuk praktik mandiri",
    tone: "c-mauve",
    moduleIds: [
      "modul-12-stative-vs-dynamic-verbs",
      "modul-b1-gerunds-infinitives",
      "modul-14-modals-auxiliaries",
      "modul-17-participle-adjectives",
      "modul-18-comparative-superlative",
      "modul-19-adverbs-placement",
      "modul-b1-conditionals-basic",
      "modul-b1-defining-relative-clauses",
      "modul-29-passive-voice",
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
      "Aspek tense lanjutan & Sequence of Tenses, anatomi klausa, 5 pola kalimat, SVA lanjutan, eliminasi fragment/comma splice, dependent prepositions, konjungsi & transisi, Parallelism & Balanced Syntax, Discourse Cohesion (Theme-Rheme & rujukan pronoun), serta Academic Attribution & Indirect Questions.",
    cefrReferenceHint: "Ref. CEFR B2: 500-600 jam paparan kumulatif termasuk praktik mandiri",
    tone: "c-graphite",
    moduleIds: [
      "modul-b2-perfect-continuous-future-perfect",
      "modul-22-clause-anatomy",
      "modul-23-five-sentence-patterns",
      "modul-24-subject-verb-agreement-advanced",
      "modul-25-sentence-errors-elimination",
      "modul-21-dependent-prepositions",
      "modul-31-conjunctions-transitions",
      "modul-c1-parallelism-syntax",
      "modul-b2-discourse-cohesion",
      "modul-b1-reported-speech",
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
      "4 modul wajib C1 (Advanced Conditionals, Non-Defining & Reduced Relative Clauses, Noun Clauses & Embedded Questions, Participle Clauses, Nominalization & Hedging) dilengkapi 3 modul Pengayaan C1 (Subjunctive & Inversion, Causatives & Cleft Sentences, Absolute Structures & Register Synthesis).",
    cefrReferenceHint: "Ref. CEFR C1: 700-800 jam paparan kumulatif termasuk praktik mandiri",
    tone: "c-crimson",
    moduleIds: [
      "modul-30-conditionals-logic",
      "modul-32-relative-clauses",
      "modul-33-noun-clauses-embedded-questions",
      "modul-35-participle-clauses-register-mastery",
      "modul-34-subjunctive-and-inversion",
      "modul-c1-causatives-clefts",
      "modul-c1-absolute-register",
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
 * Non-destructively normalizes completed Core Roadmap topic IDs against all 48 active modules
 * (45 required + 3 optional C1 enrichment), transferring completion credit ONLY through
 * LEGACY_MODULE_CREDIT_ALIASES (never LEGACY_MODULE_REDIRECT_ONLY) to prevent false credit.
 */
export function normalizeActiveCompletedTopics(rawTopics: readonly string[] | undefined): string[] {
  if (!rawTopics || rawTopics.length === 0) return [];
  const seen = new Set<string>();
  for (const raw of rawTopics) {
    const credited = LEGACY_MODULE_CREDIT_ALIASES[raw] || raw;
    if (ACTIVE_CURRICULUM_ID_SET.has(credited)) {
      seen.add(credited);
    }
  }
  return Array.from(seen);
}

/**
 * Non-destructively normalizes completed Track lesson IDs against the 6 active tracks (41 units)
 * and auto-credits relocated pronunciation/dictation/pragmatics lessons when raw completedTopics
 * contains the relocated module IDs.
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
