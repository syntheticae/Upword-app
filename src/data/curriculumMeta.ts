import type { QuizQuestionItem } from "../types";

export interface CurriculumModuleMeta {
  id: string;
  moduleNumber: number | string;
  phaseNumber: number;
  title: string;
  subtitle: string;
  levelBadge: string;
  cefrBand: "A1" | "A2" | "B1" | "B2" | "C1";
  estimatedMinutes?: number;
}

export interface RoadmapPhaseMeta {
  phaseNumber: number;
  cefr: "A1" | "A2" | "B1" | "B2" | "C1";
  title: string;
  fullName: string;
  subtitle: string;
  cambridgeHoursLabel: string;
  tone: "c-rose" | "c-dune" | "c-mauve" | "c-graphite" | "c-crimson";
  moduleIds: string[];
  alignedExerciseDomainIds: string[];
  alignedBatteryIds: string[];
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

/** Legacy module IDs merged during the unified CEFR Roadmap consolidation. */
export const LEGACY_MODULE_ID_ALIASES: Record<string, string> = {
  "modul-00e-to-be-present-foundations": "modul-02-to-be-foundations",
};

export function resolveModuleId(rawId: string | undefined): string {
  if (!rawId) return CURRICULUM_META[0].id;
  return LEGACY_MODULE_ID_ALIASES[rawId] || rawId;
}

export const ROADMAP_PHASES: RoadmapPhaseMeta[] = [
  {
    "phaseNumber": 1,
    "cefr": "A1",
    "title": "Foundation (A1)",
    "fullName": "Fase 1: Foundation (CEFR A1)",
    "subtitle": "Alfabet & ejaan, bunyi inti khusus penutur Indonesia, sapaan, angka, pronoun, To Be, Simple Present, Do/Does, dan 5W1H.",
    "cambridgeHoursLabel": "0-90 jam terbimbing",
    "tone": "c-rose",
    "moduleIds": [
      "modul-00a-alphabet-phonetics",
      "modul-01b-core-pronunciation-id",
      "modul-00c-greetings-social-expressions",
      "modul-00b-numbers-colors-time",
      "modul-01-subject-pronouns",
      "modul-02-to-be-foundations",
      "modul-05-subject-verb-agreement-fundamental",
      "modul-04-do-does-did-operator",
      "modul-00d-5w1h-basic-questions"
    ],
    "alignedExerciseDomainIds": [
      "zero_foundation"
    ],
    "alignedBatteryIds": [
      "assess-foundation-a1-a2"
    ]
  },
  {
    "phaseNumber": 2,
    "cefr": "A2",
    "title": "Elementary (A2)",
    "fullName": "Fase 2: Elementary (CEFR A2)",
    "subtitle": "Klasifikasi noun, countable/uncountable, artikel, quantifiers, pronoun lanjutan, preposisi ruang-waktu, serta peta tenses Present, Past, dan Future.",
    "cambridgeHoursLabel": "90-200 jam terbimbing",
    "tone": "c-dune",
    "moduleIds": [
      "modul-06-noun-types",
      "modul-07-countable-uncountable",
      "modul-08-articles-system",
      "modul-10-quantifiers-distributives",
      "modul-09-pronoun-declension-advanced",
      "modul-20-prepositions-hierarchy",
      "modul-26-present-dimensions",
      "modul-27-past-dimensions",
      "modul-28-future-dimensions"
    ],
    "alignedExerciseDomainIds": [
      "parts_of_speech",
      "tenses_timeline"
    ],
    "alignedBatteryIds": [
      "assess-foundation-a1-a2"
    ]
  },
  {
    "phaseNumber": 3,
    "cefr": "B1",
    "title": "Intermediate (B1)",
    "fullName": "Fase 3: Intermediate (CEFR B1)",
    "subtitle": "Peran ganda Have/Has/Had, jenis verb, Stative/Linking verbs, Gerund vs Infinitive, Modals, Adjectives, Comparatives, Adverbs, dan Word Stress/Connected Speech.",
    "cambridgeHoursLabel": "200-380 jam terbimbing",
    "tone": "c-mauve",
    "moduleIds": [
      "modul-03-have-has-had-mastery",
      "modul-11-core-verb-types",
      "modul-12-stative-vs-dynamic-verbs",
      "modul-13-linking-verbs",
      "modul-b1-gerunds-infinitives",
      "modul-14-modals-auxiliaries",
      "modul-15-semi-modals-phrasals",
      "modul-16-royal-order-adjectives",
      "modul-17-participle-adjectives",
      "modul-18-comparative-superlative",
      "modul-19-adverbs-placement",
      "modul-b1-stress-connected-speech"
    ],
    "alignedExerciseDomainIds": [
      "parts_of_speech",
      "sentence_concordance"
    ],
    "alignedBatteryIds": [
      "assess-concordance-b1"
    ]
  },
  {
    "phaseNumber": 4,
    "cefr": "B2",
    "title": "Upper-Intermediate (B2)",
    "fullName": "Fase 4: Upper-Intermediate (CEFR B2)",
    "subtitle": "Anatomi klausa, 5 pola kalimat, SVA lanjutan, eliminasi fragment/comma splice, dependent prepositions, Passive Voice, Reported Speech, dan transisi wacana.",
    "cambridgeHoursLabel": "380-580 jam terbimbing",
    "tone": "c-graphite",
    "moduleIds": [
      "modul-22-clause-anatomy",
      "modul-23-five-sentence-patterns",
      "modul-24-subject-verb-agreement-advanced",
      "modul-25-sentence-errors-elimination",
      "modul-21-dependent-prepositions",
      "modul-29-passive-voice",
      "modul-b1-reported-speech",
      "modul-31-conjunctions-transitions"
    ],
    "alignedExerciseDomainIds": [
      "sentence_concordance",
      "tenses_timeline",
      "advanced_syntax"
    ],
    "alignedBatteryIds": [
      "assess-tenses-b2"
    ]
  },
  {
    "phaseNumber": 5,
    "cefr": "C1",
    "title": "Advanced & Academic (C1)",
    "fullName": "Fase 5: Advanced & Academic Mastery (CEFR C1)",
    "subtitle": "Conditionals lengkap, Relative & Noun Clauses, Causatives & Cleft Sentences, Academic Hedging, Subjunctive, Inversion, dan Participle Clauses.",
    "cambridgeHoursLabel": "580-780 jam terbimbing",
    "tone": "c-crimson",
    "moduleIds": [
      "modul-30-conditionals-logic",
      "modul-32-relative-clauses",
      "modul-33-noun-clauses-embedded-questions",
      "modul-c1-causatives-clefts",
      "modul-34-subjunctive-and-inversion",
      "modul-35-participle-clauses-register-mastery"
    ],
    "alignedExerciseDomainIds": [
      "advanced_syntax",
      "exam_structure"
    ],
    "alignedBatteryIds": [
      "assess-advanced-c1",
      "assess-toefl-swe",
      "assess-ielts-gra-lexis"
    ]
  }
];

export const CURRICULUM_META: CurriculumModuleMeta[] = [
  {
    "id": "modul-00a-alphabet-phonetics",
    "moduleNumber": 1,
    "phaseNumber": 1,
    "title": "Sistem 26 Alfabet & Ejaan Dasar Bahasa Inggris",
    "subtitle": "Menguasai nama 26 huruf A-Z, pengelompokan bunyi ejaan, huruf yang sering tertukar, dan cara mengeja nama/email",
    "levelBadge": "Fase 1 (A1) · Modul 01",
    "cefrBand": "A1",
    "estimatedMinutes": 15
  },
  {
    "id": "modul-01b-core-pronunciation-id",
    "moduleNumber": 2,
    "phaseNumber": 1,
    "title": "Bunyi Inti & Pelafalan Khusus Penutur Indonesia",
    "subtitle": "Membedakan vokal pendek vs panjang, konsonan yang tidak ada di Bahasa Indonesia (/θ, ð, f, v, ʃ/), Magic E, dan Silent Letters",
    "levelBadge": "Fase 1 (A1) · Modul 02",
    "cefrBand": "A1",
    "estimatedMinutes": 20
  },
  {
    "id": "modul-00c-greetings-social-expressions",
    "moduleNumber": 3,
    "phaseNumber": 1,
    "title": "Salam Sapaan, Perkenalan Diri & Ungkapan Sosial Keseharian",
    "subtitle": "Register formal vs kasual, memperkenalkan identitas, etika kesopanan, dan perpisahan",
    "levelBadge": "Fase 1 (A1) · Modul 03",
    "cefrBand": "A1",
    "estimatedMinutes": 20
  },
  {
    "id": "modul-00b-numbers-colors-time",
    "moduleNumber": 4,
    "phaseNumber": 1,
    "title": "Angka, Waktu, Warna & Penempatan Kata Sifat (Adjective + Noun)",
    "subtitle": "Kardinal vs ordinal, menyatakan jam dan tanggal, warna, serta kaidah posisi sifat terbalik",
    "levelBadge": "Fase 1 (A1) · Modul 04",
    "cefrBand": "A1",
    "estimatedMinutes": 20
  },
  {
    "id": "modul-01-subject-pronouns",
    "moduleNumber": 5,
    "phaseNumber": 1,
    "title": "Subjek Inti & Sistem Pronoun: I, You, They, We, He, She, It",
    "subtitle": "Mengenali aktor pembicaraan, pembagian orang ke-1/2/3, dan kasus Subject vs Object",
    "levelBadge": "Fase 1 (A1) · Modul 05",
    "cefrBand": "A1",
    "estimatedMinutes": 20
  },
  {
    "id": "modul-02-to-be-foundations",
    "moduleNumber": 6,
    "phaseNumber": 1,
    "title": "Kata Kerja To Be (Am, Is, Are, Was, Were) & Kalimat Nominal vs Verbal",
    "subtitle": "Membangun kalimat nominal pertama (identitas, sifat, lokasi) dan memisahkannya dari kalimat verbal aktif",
    "levelBadge": "Fase 1 (A1) · Modul 06",
    "cefrBand": "A1",
    "estimatedMinutes": 25
  },
  {
    "id": "modul-05-subject-verb-agreement-fundamental",
    "moduleNumber": 7,
    "phaseNumber": 1,
    "title": "Simple Present & Kesesuaian Subjek-Predikat Dasar (-s/-es)",
    "subtitle": "Menyelaraskan subjek tunggal vs jamak, aturan ejaan akhiran -s/-es, dan pola kebiasaan harian Simple Present",
    "levelBadge": "Fase 1 (A1) · Modul 07",
    "cefrBand": "A1",
    "estimatedMinutes": 25
  },
  {
    "id": "modul-04-do-does-did-operator",
    "moduleNumber": 8,
    "phaseNumber": 1,
    "title": "Fondasi Auxiliary Operator: DO, DOES, DID (Negasi, Tanya, dan Emfasis)",
    "subtitle": "Mekanisme kata kerja bantu pembentuk kalimat negatif, interogatif, penekanan, dan kaidah baku Bare Infinitive",
    "levelBadge": "Fase 1 (A1) · Modul 08",
    "cefrBand": "A1",
    "estimatedMinutes": 20
  },
  {
    "id": "modul-00d-5w1h-basic-questions",
    "moduleNumber": 9,
    "phaseNumber": 1,
    "title": "Kata Tanya Inti (5W1H) & Struktur Pertanyaan Dasar",
    "subtitle": "Menggali informasi dengan What, Who, Where, When, Why, How dan pola Yes/No questions",
    "levelBadge": "Fase 1 (A1) · Modul 09",
    "cefrBand": "A1",
    "estimatedMinutes": 20
  },
  {
    "id": "modul-06-noun-types",
    "moduleNumber": 10,
    "phaseNumber": 2,
    "title": "Arsitektur Noun: Proper, Common, Concrete, Abstract, dan Collective Nouns",
    "subtitle": "Mengenali entitas pembicaraan dan klasifikasi substantif dari konsep paling dasar",
    "levelBadge": "Fase 2 (A2) · Modul 10",
    "cefrBand": "A2",
    "estimatedMinutes": 25
  },
  {
    "id": "modul-07-countable-uncountable",
    "moduleNumber": 11,
    "phaseNumber": 2,
    "title": "Countable vs Uncountable Nouns & Partitive Expressions",
    "subtitle": "Penanganan substansi massa, konsep abstrak, dan takaran hitung partitif",
    "levelBadge": "Fase 2 (A2) · Modul 11",
    "cefrBand": "A2",
    "estimatedMinutes": 25
  },
  {
    "id": "modul-08-articles-system",
    "moduleNumber": 12,
    "phaseNumber": 2,
    "title": "The Article System: A, An, The vs Zero Article",
    "subtitle": "Presisi definit vs indefinit, aturan fonetik pengucapan, dan konsep universal",
    "levelBadge": "Fase 2 (A2) · Modul 12",
    "cefrBand": "A2",
    "estimatedMinutes": 25
  },
  {
    "id": "modul-10-quantifiers-distributives",
    "moduleNumber": 13,
    "phaseNumber": 2,
    "title": "Demonstratives, Quantifiers & Distributives",
    "subtitle": "Kesesuaian kuantitas: Much vs Many, Few vs Little, Each vs Every vs All",
    "levelBadge": "Fase 2 (A2) · Modul 13",
    "cefrBand": "A2",
    "estimatedMinutes": 25
  },
  {
    "id": "modul-09-pronoun-declension-advanced",
    "moduleNumber": 14,
    "phaseNumber": 2,
    "title": "Pronoun Declension Lanjutan (Possessive, Reflexive, Reciprocal, Relative)",
    "subtitle": "Pembedaan its vs it's, possessive adjectives vs pronouns, dan rujukan relatif who vs whom",
    "levelBadge": "Fase 2 (A2) · Modul 14",
    "cefrBand": "A2",
    "estimatedMinutes": 25
  },
  {
    "id": "modul-20-prepositions-hierarchy",
    "moduleNumber": 15,
    "phaseNumber": 2,
    "title": "Prepositions: Hierarki Waktu, Ruang, dan Gerak (In, On, At & Movement)",
    "subtitle": "Piramida koordinat waktu-tempat dari spesifik ke luas, serta preposisi arah",
    "levelBadge": "Fase 2 (A2) · Modul 15",
    "cefrBand": "A2",
    "estimatedMinutes": 25
  },
  {
    "id": "modul-26-present-dimensions",
    "moduleNumber": 16,
    "phaseNumber": 2,
    "title": "Present Dimensions: Simple, Continuous, Perfect, dan Perfect Continuous",
    "subtitle": "Fakta abadi, tren kontemporer, akumulasi pengalaman, dan durasi berkelanjutan",
    "levelBadge": "Fase 2 (A2) · Modul 16",
    "cefrBand": "A2",
    "estimatedMinutes": 30
  },
  {
    "id": "modul-27-past-dimensions",
    "moduleNumber": 17,
    "phaseNumber": 2,
    "title": "Past Dimensions: Simple Past, Past Continuous, Past Perfect, dan Past Perfect Continuous",
    "subtitle": "Kronologi peristiwa lampau, interupsi latar belakang, dan aksi terdahulu",
    "levelBadge": "Fase 2 (A2) · Modul 17",
    "cefrBand": "A2",
    "estimatedMinutes": 30
  },
  {
    "id": "modul-28-future-dimensions",
    "moduleNumber": 18,
    "phaseNumber": 2,
    "title": "Future Dimensions: Will, Be Going To, Future Continuous, dan Future Perfect",
    "subtitle": "Prediksi teoretis, rencana konkret, proyeksi proses, dan target tuntas batas waktu",
    "levelBadge": "Fase 2 (A2) · Modul 18",
    "cefrBand": "A2",
    "estimatedMinutes": 25
  },
  {
    "id": "modul-03-have-has-had-mastery",
    "moduleNumber": 19,
    "phaseNumber": 3,
    "title": "Peran Ganda Have, Has, Had: Kepemilikan, Perfect Aspect & Keharusan",
    "subtitle": "Membedakan Have sebagai kata kerja utama (milik), auxiliary Perfect (have + V3), dan modalitas (have to)",
    "levelBadge": "Fase 3 (B1) · Modul 19",
    "cefrBand": "B1",
    "estimatedMinutes": 25
  },
  {
    "id": "modul-11-core-verb-types",
    "moduleNumber": 20,
    "phaseNumber": 3,
    "title": "Core Verb Types: Transitive, Intransitive, dan Ergative Verbs",
    "subtitle": "Memahami predikat berobjek, predikat tanpa objek, dan kata kerja dua arah",
    "levelBadge": "Fase 3 (B1) · Modul 20",
    "cefrBand": "B1",
    "estimatedMinutes": 25
  },
  {
    "id": "modul-12-stative-vs-dynamic-verbs",
    "moduleNumber": 21,
    "phaseNumber": 3,
    "title": "Stative Verbs vs Dynamic Verbs: Kognisi, Emosi, Persepsi & Kepemilikan",
    "subtitle": "Memahami mengapa kata kerja kondisi permanen menolak bentuk continuous (-ing)",
    "levelBadge": "Fase 3 (B1) · Modul 21",
    "cefrBand": "B1",
    "estimatedMinutes": 25
  },
  {
    "id": "modul-13-linking-verbs",
    "moduleNumber": 22,
    "phaseNumber": 3,
    "title": "Linking Verbs & Subject Complements (Be, Seem, Appear, Remain, Become)",
    "subtitle": "Menghubungkan atribut sifat ke subjek serta batasan penggunaan adverb",
    "levelBadge": "Fase 3 (B1) · Modul 22",
    "cefrBand": "B1",
    "estimatedMinutes": 20
  },
  {
    "id": "modul-b1-gerunds-infinitives",
    "moduleNumber": 23,
    "phaseNumber": 3,
    "title": "Gerunds (V-ing) vs To-Infinitives (To + V1): Pola Kata Kerja & Makna",
    "subtitle": "Menentukan kapan kata kerja diikuti V-ing atau To-V1, gerund sebagai subjek dan setelah preposisi, serta pasangan yang berubah makna",
    "levelBadge": "Fase 3 (B1) · Modul 23",
    "cefrBand": "B1",
    "estimatedMinutes": 22
  },
  {
    "id": "modul-14-modals-auxiliaries",
    "moduleNumber": 24,
    "phaseNumber": 3,
    "title": "Modal Auxiliaries: Primary vs Modals (Can, Could, Must, Should, May, Might)",
    "subtitle": "Mekanisme kata kerja bantu modalitas, derajat kepastian, dan kaidah baku Bare Infinitive",
    "levelBadge": "Fase 3 (B1) · Modul 24",
    "cefrBand": "B1",
    "estimatedMinutes": 25
  },
  {
    "id": "modul-15-semi-modals-phrasals",
    "moduleNumber": 25,
    "phaseNumber": 3,
    "title": "Semi-Modals & Phrasal Modals: Ought to, Had better, Be able to, Used to vs Be used to",
    "subtitle": "Konstruksi modal berfrasa, peringatan urgensi, dan pembedaan Used to vs Be used to",
    "levelBadge": "Fase 3 (B1) · Modul 25",
    "cefrBand": "B1",
    "estimatedMinutes": 25
  },
  {
    "id": "modul-16-royal-order-adjectives",
    "moduleNumber": 26,
    "phaseNumber": 3,
    "title": "Adjectives & The Royal Order of Adjectives (OSASCOMP)",
    "subtitle": "Urutan baku susunan kata sifat majemuk penutur asli",
    "levelBadge": "Fase 3 (B1) · Modul 26",
    "cefrBand": "B1",
    "estimatedMinutes": 20
  },
  {
    "id": "modul-17-participle-adjectives",
    "moduleNumber": 27,
    "phaseNumber": 3,
    "title": "Participle Adjectives: -ed vs -ing (Perasaan vs Karakteristik)",
    "subtitle": "Membedakan kondisi internal yang dialami subjek dengan sifat penyebab dari luar",
    "levelBadge": "Fase 3 (B1) · Modul 27",
    "cefrBand": "B1",
    "estimatedMinutes": 20
  },
  {
    "id": "modul-18-comparative-superlative",
    "moduleNumber": 28,
    "phaseNumber": 3,
    "title": "Comparative & Superlative Degrees & Proportional Structures",
    "subtitle": "Komparasi presisi, larangan double comparative, dan pola \"The more... the more...\"",
    "levelBadge": "Fase 3 (B1) · Modul 28",
    "cefrBand": "B1",
    "estimatedMinutes": 25
  },
  {
    "id": "modul-19-adverbs-placement",
    "moduleNumber": 29,
    "phaseNumber": 3,
    "title": "Adverbs & Adverbial Placement (Manner, Frequency, Degree & Sentence Adverbs)",
    "subtitle": "Posisi penempatan kata keterangan dan larangan memisahkan Verb dari Direct Object",
    "levelBadge": "Fase 3 (B1) · Modul 29",
    "cefrBand": "B1",
    "estimatedMinutes": 25
  },
  {
    "id": "modul-b1-stress-connected-speech",
    "moduleNumber": 30,
    "phaseNumber": 3,
    "title": "Pelafalan B1: Word Stress, Akhiran -ed/-s, Weak Forms & Connected Speech",
    "subtitle": "Menguasai penekanan suku kata, pelafalan baku akhiran -ed dan -s, bunyi schwa (/ə/), serta ritme bahasa Inggris yang natural",
    "levelBadge": "Fase 3 (B1) · Modul 30",
    "cefrBand": "B1",
    "estimatedMinutes": 20
  },
  {
    "id": "modul-22-clause-anatomy",
    "moduleNumber": 31,
    "phaseNumber": 4,
    "title": "Anatomy of a Clause: Subject, Finite Verb, Complements, and Adjuncts",
    "subtitle": "Membedah rangka konstituen kalimat dan membedakan Finite vs Non-finite Verb",
    "levelBadge": "Fase 4 (B2) · Modul 31",
    "cefrBand": "B2",
    "estimatedMinutes": 30
  },
  {
    "id": "modul-23-five-sentence-patterns",
    "moduleNumber": 32,
    "phaseNumber": 4,
    "title": "The 5 Fundamental Sentence Patterns (S-V, S-V-O, S-V-C, S-V-IO-DO, S-V-O-OC)",
    "subtitle": "Arsitektur rangka dasar kalimat bahasa Inggris dari sederhana ke kompleks",
    "levelBadge": "Fase 4 (B2) · Modul 32",
    "cefrBand": "B2",
    "estimatedMinutes": 25
  },
  {
    "id": "modul-24-subject-verb-agreement-advanced",
    "moduleNumber": 33,
    "phaseNumber": 4,
    "title": "Subject-Verb Agreement Lanjutan (Intervening Phrases & Proximity)",
    "subtitle": "Menyelaraskan jumlah subjek dan menembus frasa sisipan panjang",
    "levelBadge": "Fase 4 (B2) · Modul 33",
    "cefrBand": "B2",
    "estimatedMinutes": 25
  },
  {
    "id": "modul-25-sentence-errors-elimination",
    "moduleNumber": 34,
    "phaseNumber": 4,
    "title": "Sentence Errors Elimination: Fragments, Run-ons, dan Comma Splices",
    "subtitle": "Mendeteksi dan memperbaiki 3 kesalahan utama penyambungan kalimat",
    "levelBadge": "Fase 4 (B2) · Modul 34",
    "cefrBand": "B2",
    "estimatedMinutes": 25
  },
  {
    "id": "modul-21-dependent-prepositions",
    "moduleNumber": 35,
    "phaseNumber": 4,
    "title": "Dependent Prepositions & Fixed Prepositional Collocations",
    "subtitle": "Pasangan preposisi tetap pada Verbs & Adjectives penentu skor internasional",
    "levelBadge": "Fase 4 (B2) · Modul 35",
    "cefrBand": "B2",
    "estimatedMinutes": 25
  },
  {
    "id": "modul-29-passive-voice",
    "moduleNumber": 36,
    "phaseNumber": 4,
    "title": "Passive Voice Transformation & Stative Passive Structures",
    "subtitle": "Objektivitas penulisan ilmiah, agen tersembunyi, dan impersonal passive",
    "levelBadge": "Fase 4 (B2) · Modul 36",
    "cefrBand": "B2",
    "estimatedMinutes": 30
  },
  {
    "id": "modul-b1-reported-speech",
    "moduleNumber": 37,
    "phaseNumber": 4,
    "title": "Reported Speech: Backshift Tenses, Reporting Verbs & Indirect Questions",
    "subtitle": "Mengubah ujaran langsung menjadi laporan tidak langsung secara akurat, variasi reporting verbs akademik, serta pelaporan pertanyaan dan perintah",
    "levelBadge": "Fase 4 (B2) · Modul 37",
    "cefrBand": "B2",
    "estimatedMinutes": 24
  },
  {
    "id": "modul-31-conjunctions-transitions",
    "moduleNumber": 38,
    "phaseNumber": 4,
    "title": "Coordinating Conjunctions (FANBOYS), Subordinasi, dan Transisi Antar-Kalimat",
    "subtitle": "Membangun jembatan logika antar gagasan tanpa kompromi tanda baca",
    "levelBadge": "Fase 4 (B2) · Modul 38",
    "cefrBand": "B2",
    "estimatedMinutes": 25
  },
  {
    "id": "modul-30-conditionals-logic",
    "moduleNumber": 39,
    "phaseNumber": 5,
    "title": "Conditionals Logic: Zero, First, Second, Third, dan Mixed Conditionals",
    "subtitle": "Pengandaian ilmiah, kemungkinan masa depan, hipotesis imajinatif, dan penyesalan lampau",
    "levelBadge": "Fase 5 (C1) · Modul 39",
    "cefrBand": "C1",
    "estimatedMinutes": 30
  },
  {
    "id": "modul-32-relative-clauses",
    "moduleNumber": 40,
    "phaseNumber": 5,
    "title": "Relative Clauses: Defining vs Non-Defining, Punctuation, dan Relative Pronoun Omission",
    "subtitle": "Klausa penjelas esensial vs tambahan, aturan koma, dan reduksi pronoun kontak",
    "levelBadge": "Fase 5 (C1) · Modul 40",
    "cefrBand": "C1",
    "estimatedMinutes": 30
  },
  {
    "id": "modul-33-noun-clauses-embedded-questions",
    "moduleNumber": 41,
    "phaseNumber": 5,
    "title": "Noun Clauses & Embedded Questions",
    "subtitle": "Klausa yang bertindak sebagai nomina dan susunan kata pernyataan dalam pertanyaan terselip",
    "levelBadge": "Fase 5 (C1) · Modul 41",
    "cefrBand": "C1",
    "estimatedMinutes": 25
  },
  {
    "id": "modul-c1-causatives-clefts",
    "moduleNumber": 42,
    "phaseNumber": 5,
    "title": "Causatives, Cleft Sentences & Academic Hedging (C1 Precision)",
    "subtitle": "Menguasai struktur kausatif (have/get something done), kalimat penekanan (It is... that / What... is), dan bahasa kehati-hatian ilmiah",
    "levelBadge": "Fase 5 (C1) · Modul 42",
    "cefrBand": "C1",
    "estimatedMinutes": 25
  },
  {
    "id": "modul-34-subjunctive-and-inversion",
    "moduleNumber": 43,
    "phaseNumber": 5,
    "title": "Subjunctive Mood & Inversion for Emphasis",
    "subtitle": "Modus mandat formal dan pembalikan subjek-predikat untuk penekanan retorika tingkat tinggi",
    "levelBadge": "Fase 5 (C1) · Modul 43",
    "cefrBand": "C1",
    "estimatedMinutes": 30
  },
  {
    "id": "modul-35-participle-clauses-register-mastery",
    "moduleNumber": 44,
    "phaseNumber": 5,
    "title": "Participle Clauses, Absolute Structures & Academic Register Mastery (IELTS 8.5+ & TOEFL 110+)",
    "subtitle": "Reduksi klausa tingkat tinggi, eliminasi dangling modifiers, dan pemadatan sintaksis puncak",
    "levelBadge": "Fase 5 (C1) · Modul 44",
    "cefrBand": "C1",
    "estimatedMinutes": 30
  }
];

export const CURRICULUM_MODULE_COUNT = CURRICULUM_META.length;

export function getRoadmapPhasesForAssessmentBattery(batteryId: string): RoadmapPhaseMeta[] {
  return ROADMAP_PHASES.filter((p) => p.alignedBatteryIds.includes(batteryId));
}

export const TRACK_PREVIEWS: TrackPreviewMeta[] = [
  {
    "id": "vocabulary-mastery",
    "slug": "vocabulary-mastery",
    "title": "Vocabulary & Academic Collocations",
    "badgeText": "Level 2 · Lexicon",
    "totalLessons": 5,
    "lessons": [
      {
        "id": "vocab-01",
        "slug": "collocations-academic",
        "title": "Collocations: Pasangan Kata Alami dalam Bahasa Inggris",
        "summary": "Kuasai kolokasi (pasangan kata yang sering berjalan bersama) dalam Bahasa Inggris: verb+noun, adj+noun, dan adverb+adj yang paling umum dalam konteks akademis.",
        "readTimeMin": 8
      },
      {
        "id": "vocab-02",
        "slug": "academic-word-list",
        "title": "Academic Word List (AWL)  -  570 Kata Akademis Esensial",
        "summary": "Pahami sistem AWL (Coxhead 2000), kuasai 60 kata AWL Sub-lists 1-3 yang paling sering muncul di IELTS/TOEFL, dan pelajari strategi memperluas AWL secara efisien.",
        "readTimeMin": 10
      },
      {
        "id": "vocab-03",
        "slug": "confusing-word-pairs",
        "title": "Confusing Word Pairs  -  Kata yang Sering Tertukar",
        "summary": "Kuasai perbedaan pasangan kata yang paling sering membingungkan: affect/effect, principal/principle, complement/compliment, dan 20 pasangan lainnya.",
        "readTimeMin": 8
      },
      {
        "id": "vocab-04",
        "slug": "academic-phrasal-verbs",
        "title": "Academic Phrasal Verbs  -  Phrasal Verbs untuk Tulisan Akademis",
        "summary": "Kuasai 30+ phrasal verbs yang umum digunakan dalam konteks akademis dan formal  -  menggantikan kata-kata sederhana dengan ekspresi yang lebih akademis.",
        "readTimeMin": 7
      },
      {
        "id": "vocab-05",
        "slug": "word-formation-prefixes-suffixes",
        "title": "Word Formation: Prefixes, Suffixes & Roots",
        "summary": "Kuasai strategi pembentukan kata: 20 prefiks utama, 20 sufiks utama, dan akar kata Latin/Yunani paling umum untuk menebak arti kata baru.",
        "readTimeMin": 9
      }
    ]
  },
  {
    "id": "reading-writing-workshop",
    "slug": "reading-writing-workshop",
    "title": "Reading Comprehension & Writing Studio",
    "badgeText": "Level 3 · Synthesis",
    "totalLessons": 6,
    "lessons": [
      {
        "id": "rw-01",
        "slug": "skimming-scanning-inference",
        "title": "Academic Reading: Skimming, Scanning & Inference",
        "summary": "Kuasai teknik membaca akademis yang efisien: skimming untuk ide utama, scanning untuk informasi spesifik, dan inference untuk pertanyaan tersirat.",
        "readTimeMin": 9
      },
      {
        "id": "rw-02",
        "slug": "essay-structure-argumentation",
        "title": "Academic Essay Structure & Argumentation",
        "summary": "Kuasai struktur esai akademis 4-5 paragraf, cara mengembangkan argumen yang kuat (PEEL/TEEL), dan teknik mengorganisir ide sebelum menulis.",
        "readTimeMin": 10
      },
      {
        "id": "rw-03",
        "slug": "cohesion-coherence-linking",
        "title": "Cohesion & Coherence: Linking Words & Discourse Markers",
        "summary": "Kuasai cara menghubungkan ide dalam dan antar paragraf menggunakan linking words, discourse markers, pronoun reference, dan lexical chains secara alami  -  bukan berlebihan.",
        "readTimeMin": 8
      },
      {
        "id": "rw-04",
        "slug": "ielts-task1-data-description",
        "title": "IELTS Task 1: Describing Graphs, Charts & Diagrams",
        "summary": "Kuasai teknik mendeskripsi grafik (bar/line/pie), tabel, diagram proses, dan peta dalam 20 menit  -  dengan struktur Overview yang kuat dan language of trends.",
        "readTimeMin": 10
      },
      {
        "id": "rw-05",
        "slug": "introductions-and-conclusions",
        "title": "Writing Introductions & Conclusions yang Berkesan",
        "summary": "Kuasai berbagai teknik membuka dan menutup esai akademis: hook strategies, thesis statement variations, conclusion types, dan kesalahan yang harus dihindari.",
        "readTimeMin": 8
      },
      {
        "id": "rw-06",
        "slug": "paraphrasing-and-summarizing",
        "title": "Paraphrasing, Summarizing & Synthesizing Sources",
        "summary": "Kuasai teknik paraphrase yang efektif (bukan sekadar ganti sinonim), cara meringkas teks panjang menjadi esensial, dan cara mensintesis informasi dari beberapa sumber.",
        "readTimeMin": 9
      }
    ]
  },
  {
    "id": "ielts-prep",
    "slug": "ielts-prep",
    "title": "IELTS Academic & General Prep",
    "badgeText": "Exam Prep · Band 7.0+",
    "totalLessons": 6,
    "lessons": [
      {
        "id": "ielts-01",
        "slug": "ielts-anatomy-and-band-descriptors",
        "title": "IELTS Anatomy & The 4 Band Descriptors",
        "summary": "Pahami struktur 4 modul IELTS (Listening, Reading, Writing, Speaking), konversi raw score ke Band 0-9, dan 4 kriteria penilaian resmi penguji Cambridge.",
        "readTimeMin": 11
      },
      {
        "id": "ielts-02",
        "slug": "academic-task-1-data-reporting",
        "title": "IELTS Writing Task 1: Academic Data & Chart Reporting",
        "summary": "Kuasai template 4 paragraf untuk mendeskripsikan diagram batang, grafik garis, pie chart, tabel, peta komparasi, dan diagram proses manufaktur dalam 20 menit.",
        "readTimeMin": 12
      },
      {
        "id": "ielts-03",
        "slug": "writing-task-2-argumentative-mastery",
        "title": "IELTS Writing Task 2: Band 7.5+ Essay Blueprints",
        "summary": "Kuasai formula esai 250 kata untuk 5 tipe pertanyaan: Agree/Disagree, Discuss Both Views, Problem & Solution, Advantages/Disadvantages, dan Double Question.",
        "readTimeMin": 14
      },
      {
        "id": "ielts-04",
        "slug": "ielts-reading-question-types",
        "title": "IELTS Reading: Question Type Strategies",
        "summary": "Kuasai trik menaklukkan soal True/False/Not Given, Matching Headings, Sentence Completion, dan Summary Completion di Academic Reading.",
        "readTimeMin": 12
      },
      {
        "id": "ielts-05",
        "slug": "ielts-speaking-parts-1-2-3",
        "title": "IELTS Speaking: Part 1, 2, and 3 Mastery",
        "summary": "Kuasai teknik menjawab spontan Part 1 dengan formula AREA, monolog 2 menit Part 2 menggunakan peta pikiran cue card, dan diskusi analitis Part 3 berbobot Band 8.0.",
        "readTimeMin": 12
      },
      {
        "id": "ielts-06",
        "slug": "ielts-listening-traps-strategies",
        "title": "IELTS Listening: Strategies & Common Traps",
        "summary": "Kuasai navigasi 4 seksi listening, teknik antisipasi kata kunci saat waktu jeda 30 detik, serta cara mendeteksi koreksi diri (self-correction) dan jebakan ejaan.",
        "readTimeMin": 11
      }
    ]
  },
  {
    "id": "toefl-prep",
    "slug": "toefl-prep",
    "title": "TOEFL iBT Format 2026 (Skala 1-6)",
    "badgeText": "Exam Prep · Band 5.0+ (2026)",
    "totalLessons": 6,
    "lessons": [
      {
        "id": "toefl-01",
        "slug": "toefl-ibt-structure-and-scoring",
        "title": "TOEFL iBT Format Baru 2026 (~90 Menit Adaptive) & Skala Band 1-6",
        "summary": "Bedah tuntas pembaruan ETS 21 Januari 2026: skala baru Band 1.0-6.0 (dengan pembanding 0-120 hingga 2028), desain adaptif, serta bedanya dengan TOEFL ITP (310-677).",
        "readTimeMin": 11
      },
      {
        "id": "toefl-02",
        "slug": "academic-discussion-writing-task",
        "title": "TOEFL Writing 2026: Write for an Academic Discussion (10-Min Sprint)",
        "summary": "Satu-satunya tugas esai diskusi yang dipertahankan pada TOEFL iBT 2026: menanggapi pertanyaan profesor dan dua rekan mahasiswa secara tajam dalam 10 menit.",
        "readTimeMin": 10
      },
      {
        "id": "toefl-03",
        "slug": "integrated-writing-synthesis",
        "title": "TOEFL Writing 2026: Build a Sentence & Write an Email",
        "summary": "Kuasai dua tugas baru Writing TOEFL iBT 2026: menyusun potongan kata menjadi kalimat presisi (Build a Sentence) dan menulis email akademik/kampus (Write an Email).",
        "readTimeMin": 10
      },
      {
        "id": "toefl-04",
        "slug": "toefl-speaking-tasks-mastery",
        "title": "TOEFL Speaking 2026 (~8 Menit): Listen and Repeat & Take an Interview",
        "summary": "Kuasai dua format baru Speaking TOEFL iBT 2026: pengulangan kalimat presisi (Listen and Repeat) dan wawancara interaktif bertahap (Take an Interview).",
        "readTimeMin": 11
      },
      {
        "id": "toefl-05",
        "slug": "toefl-listening-academic-lectures",
        "title": "TOEFL Listening Adaptive 2026: Choose a Response, Announcements & Talks",
        "summary": "Kuasai keempat jenis audio TOEFL Listening 2026 (~29 menit adaptif): respons singkat, percakapan kampus, pengumuman kampus, dan kuliah ilmiah.",
        "readTimeMin": 11
      },
      {
        "id": "toefl-06",
        "slug": "toefl-reading-advanced-strategies",
        "title": "TOEFL Reading Adaptive 2026: Complete the Words, Daily Life & Academic",
        "summary": "Kuasai tiga format tugas TOEFL Reading 2026 (~30 menit adaptif): melengkapi kata terpotong (Complete the Words), teks keseharian kampus, dan bacaan ilmiah ringkas.",
        "readTimeMin": 11
      }
    ]
  },
  {
    "id": "conversation-english",
    "slug": "conversation-english",
    "title": "Daily & Academic Conversation",
    "badgeText": "Level 2 · Spoken Fluency",
    "totalLessons": 5,
    "lessons": [
      {
        "id": "conv-01",
        "slug": "everyday-introductions-and-small-talk",
        "title": "Everyday Introductions & Natural Small Talk",
        "summary": "Pelajari seni memulai obrolan ringan (small talk), menyapa penutur asli secara natural tanpa kaku, dan menjaga ritme percakapan menggunakan teknik Ping-Pong.",
        "readTimeMin": 7
      },
      {
        "id": "conv-02",
        "slug": "asking-for-help-and-clarification",
        "title": "Asking for Help, Directions & Clarification",
        "summary": "Kuasai cara meminta bantuan secara sopan, menanyakan arah di kota asing, dan meminta lawan bicara mengulang tanpa merasa canggung atau takut salah.",
        "readTimeMin": 7
      },
      {
        "id": "conv-03",
        "slug": "workplace-communication",
        "title": "Professional Workplace & Business English",
        "summary": "Pelajari bahasa pertemuan bisnis, cara menyanggah pendapat tanpa memicu konflik, menyampaikan update proyek, dan menguasai idiom korporat modern.",
        "readTimeMin": 8
      },
      {
        "id": "conv-04",
        "slug": "academic-discussions-and-seminars",
        "title": "Academic Discussions & Seminar Debates",
        "summary": "Kuasai bahasa diskusi akademis tingkat tinggi untuk IELTS Speaking Part 3, kuliah luar negeri, dan seminar internasional: bernuansa, berbasis data, dan terstruktur.",
        "readTimeMin": 8
      },
      {
        "id": "conv-05",
        "slug": "practical-daily-situations",
        "title": "Practical Daily Situations: Dining, Shopping & Clinic",
        "summary": "Kuasai percakapan praktis di dunia nyata saat bepergian ke luar negeri: memesan di restoran/kafe, berbelanja pakaian, dan menjelaskan keluhan kesehatan di klinik.",
        "readTimeMin": 7
      }
    ]
  }
];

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
    const band = CURRICULUM_META[idx]?.cefrBand || "B1";
    const bucket = preferredBands.size === 0 || preferredBands.has(band) ? prioritized : fallback;
    for (const q of mod.questions || []) {
      bucket.push({
        id: q.id,
        question: q.question,
        options: q.options,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
        category: mod.title,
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
