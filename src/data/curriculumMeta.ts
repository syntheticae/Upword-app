import type { QuizQuestionItem } from "../types";

export interface CurriculumModuleMeta {
  id: string;
  moduleNumber: number | string;
  title: string;
  subtitle: string;
  levelBadge: string;
  cefrBand: "A1" | "A2" | "B1" | "B2" | "C1";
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

export const CURRICULUM_META: CurriculumModuleMeta[] = [
  {
    "id": "modul-00a-alphabet-phonetics",
    "moduleNumber": "0A",
    "title": "Sistem 26 Alfabet, Fonetik IPA & Pelafalan Bunyi Bahasa Inggris",
    "subtitle": "Mulai dari akar: membedakan vokal pendek vs panjang, konsonan digraf, silent letters, dan intonasi",
    "levelBadge": "Level Nol · Modul 0A",
    "cefrBand": "A1"
  },
  {
    "id": "modul-00b-numbers-colors-time",
    "moduleNumber": "0B",
    "title": "Angka, Waktu, Warna & Penempatan Kata Sifat (Adjective + Noun)",
    "subtitle": "Kardinal vs ordinal, menyatakan jam dan tanggal, warna, serta kaidah posisi sifat terbalik",
    "levelBadge": "Level Nol · Modul 0B",
    "cefrBand": "A1"
  },
  {
    "id": "modul-00c-greetings-social-expressions",
    "moduleNumber": "0C",
    "title": "Salam Sapaan, Perkenalan Diri & Ungkapan Sosial Keseharian",
    "subtitle": "Register formal vs kasual, memperkenalkan identitas, etika kesopanan, dan perpisahan",
    "levelBadge": "Level Nol · Modul 0C",
    "cefrBand": "A1"
  },
  {
    "id": "modul-00d-5w1h-basic-questions",
    "moduleNumber": "0D",
    "title": "Kata Tanya Inti (5W1H) & Struktur Pertanyaan Dasar",
    "subtitle": "Menggali informasi dengan What, Who, Where, When, Why, How dan pola Yes/No questions",
    "levelBadge": "Level Nol · Modul 0D",
    "cefrBand": "A1"
  },
  {
    "id": "modul-00e-to-be-present-foundations",
    "moduleNumber": "0E",
    "title": "Fondasi Kata Kerja To Be (Am, Is, Are) & Kalimat Sederhana Pertama",
    "subtitle": "Membangun kalimat nominal pertama: identitas profesi, karakteristik sifat, dan posisi lokasi",
    "levelBadge": "Level Nol · Modul 0E",
    "cefrBand": "A1"
  },
  {
    "id": "modul-01-subject-pronouns",
    "moduleNumber": 1,
    "title": "Subjek Inti & Sistem Pronoun: I, You, They, We, He, She, It",
    "subtitle": "Mengenali aktor pembicaraan, pembagian orang ke-1/2/3, dan kasus Subject vs Object",
    "levelBadge": "Fondasi Mutlak · Modul 01",
    "cefrBand": "A1"
  },
  {
    "id": "modul-02-to-be-foundations",
    "moduleNumber": 2,
    "title": "Fondasi To Be (Am, Is, Are, Was, Were, Been, Being) & Kalimat Nominal vs Verbal",
    "subtitle": "Mengenali esensi predikat To Be, Subject Complement, dan pemisahan mutlak kalimat verbal vs nominal",
    "levelBadge": "Fondasi Mutlak · Modul 02",
    "cefrBand": "A1"
  },
  {
    "id": "modul-03-have-has-had-mastery",
    "moduleNumber": 3,
    "title": "Fondasi Auxiliary Utama: HAVE, HAS, HAD (Kepemilikan, Aspek Selesai, dan Keharusan)",
    "subtitle": "Membedakan HAVE sebagai Kata Kerja Utama (Possession), Auxiliary (Perfect Aspect), dan Modalitas (Obligation)",
    "levelBadge": "Fondasi Mutlak · Modul 03",
    "cefrBand": "A1"
  },
  {
    "id": "modul-04-do-does-did-operator",
    "moduleNumber": 4,
    "title": "Fondasi Auxiliary Operator: DO, DOES, DID (Negasi, Tanya, dan Emfasis)",
    "subtitle": "Mekanisme kata kerja bantu pembentuk kalimat negatif, interogatif, penekanan, dan hukum mutlak Bare Infinitive",
    "levelBadge": "Fondasi Mutlak · Modul 04",
    "cefrBand": "A2"
  },
  {
    "id": "modul-05-subject-verb-agreement-fundamental",
    "moduleNumber": 5,
    "title": "Subject-Verb Agreement Fundamental & Kaidah Akhiran -s/-es",
    "subtitle": "Menyelaraskan subjek tunggal vs jamak, aturan ortografi akhiran -s/-es, dan logika Simple Present",
    "levelBadge": "Fondasi Mutlak · Modul 05",
    "cefrBand": "A2"
  },
  {
    "id": "modul-06-noun-types",
    "moduleNumber": 6,
    "title": "Arsitektur Noun: Proper, Common, Concrete, Abstract, dan Collective Nouns",
    "subtitle": "Mengenali entitas pembicaraan dan klasifikasi substantif dari konsep paling dasar",
    "levelBadge": "Morfologi Noun · Modul 06",
    "cefrBand": "A2"
  },
  {
    "id": "modul-07-countable-uncountable",
    "moduleNumber": 7,
    "title": "Countable vs Uncountable Nouns & Partitive Expressions",
    "subtitle": "Penanganan substansi massa, konsep abstrak, dan takaran hitung partitif",
    "levelBadge": "Morfologi Noun · Modul 07",
    "cefrBand": "A2"
  },
  {
    "id": "modul-08-articles-system",
    "moduleNumber": 8,
    "title": "The Article System: A, An, The vs Zero Article",
    "subtitle": "Presisi definit vs indefinit, aturan fonetik pengucapan, dan konsep universal",
    "levelBadge": "Penentu & Artikel · Modul 08",
    "cefrBand": "A2"
  },
  {
    "id": "modul-09-pronoun-declension-advanced",
    "moduleNumber": 9,
    "title": "Pronoun Declension Lanjutan (Possessive, Reflexive, Reciprocal, Relative)",
    "subtitle": "Pembedaan its vs it's, possessive adjectives vs pronouns, dan rujukan relatif who vs whom",
    "levelBadge": "Kasus Pronoun · Modul 09",
    "cefrBand": "A2"
  },
  {
    "id": "modul-10-quantifiers-distributives",
    "moduleNumber": 10,
    "title": "Demonstratives, Quantifiers & Distributives",
    "subtitle": "Kesesuaian kuantitas: Much vs Many, Few vs Little, Each vs Every vs All",
    "levelBadge": "Penentu Kuantitas · Modul 10",
    "cefrBand": "A2"
  },
  {
    "id": "modul-11-core-verb-types",
    "moduleNumber": 11,
    "title": "Core Verb Types: Transitive, Intransitive, dan Ergative Verbs",
    "subtitle": "Memahami predikat berobjek, predikat tanpa objek, dan kata kerja dua arah",
    "levelBadge": "Morfologi Verb · Modul 11",
    "cefrBand": "A2"
  },
  {
    "id": "modul-12-stative-vs-dynamic-verbs",
    "moduleNumber": 12,
    "title": "Stative Verbs vs Dynamic Verbs: Kognisi, Emosi, Persepsi & Kepemilikan",
    "subtitle": "Memahami mengapa kata kerja kondisi permanen menolak bentuk continuous (-ing)",
    "levelBadge": "Morfologi Verb · Modul 12",
    "cefrBand": "B1"
  },
  {
    "id": "modul-13-linking-verbs",
    "moduleNumber": 13,
    "title": "Linking Verbs & Subject Complements (Be, Seem, Appear, Remain, Become)",
    "subtitle": "Menghubungkan atribut sifat ke subjek dan pantangan penggunaan adverb",
    "levelBadge": "Morfologi Verb · Modul 13",
    "cefrBand": "B1"
  },
  {
    "id": "modul-14-modals-auxiliaries",
    "moduleNumber": 14,
    "title": "Modal Auxiliaries: Primary vs Modals (Can, Could, Must, Should, May, Might)",
    "subtitle": "Mekanisme kata kerja bantu modalitas, derajat kepastian, dan hukum mutlak Bare Infinitive",
    "levelBadge": "Modal Auxiliaries · Modul 14",
    "cefrBand": "B1"
  },
  {
    "id": "modul-15-semi-modals-phrasals",
    "moduleNumber": 15,
    "title": "Semi-Modals & Phrasal Modals: Ought to, Had better, Be able to, Used to vs Be used to",
    "subtitle": "Konstruksi modal berfrasa, peringatan urgensi, dan pembedaan Used to vs Be used to",
    "levelBadge": "Semi-Modals · Modul 15",
    "cefrBand": "B1"
  },
  {
    "id": "modul-16-royal-order-adjectives",
    "moduleNumber": 16,
    "title": "Adjectives & The Royal Order of Adjectives (OSASCOMP)",
    "subtitle": "Urutan baku susunan kata sifat majemuk penutur asli",
    "levelBadge": "Kata Sifat · Modul 16",
    "cefrBand": "B1"
  },
  {
    "id": "modul-17-participle-adjectives",
    "moduleNumber": 17,
    "title": "Participle Adjectives: -ed vs -ing (Perasaan vs Karakteristik)",
    "subtitle": "Membedakan kondisi internal yang dialami subjek dengan sifat penyebab dari luar",
    "levelBadge": "Kata Sifat · Modul 17",
    "cefrBand": "B1"
  },
  {
    "id": "modul-18-comparative-superlative",
    "moduleNumber": 18,
    "title": "Comparative & Superlative Degrees & Proportional Structures",
    "subtitle": "Komparasi presisi, larangan double comparative, dan pola \"The more... the more...\"",
    "levelBadge": "Komparasi · Modul 18",
    "cefrBand": "B1"
  },
  {
    "id": "modul-19-adverbs-placement",
    "moduleNumber": 19,
    "title": "Adverbs & Adverbial Placement (Manner, Frequency, Degree & Sentence Adverbs)",
    "subtitle": "Posisi penempatan kata keterangan dan larangan memisahkan Verb dari Direct Object",
    "levelBadge": "Kata Keterangan · Modul 19",
    "cefrBand": "B1"
  },
  {
    "id": "modul-20-prepositions-hierarchy",
    "moduleNumber": 20,
    "title": "Prepositions: Hierarki Waktu, Ruang, dan Gerak (In, On, At & Movement)",
    "subtitle": "Piramida koordinat waktu-tempat dari spesifik ke luas, serta preposisi arah",
    "levelBadge": "Preposisi · Modul 20",
    "cefrBand": "B1"
  },
  {
    "id": "modul-21-dependent-prepositions",
    "moduleNumber": 21,
    "title": "Dependent Prepositions & Fixed Prepositional Collocations",
    "subtitle": "Pasangan preposisi tetap pada Verbs & Adjectives penentu skor internasional",
    "levelBadge": "Kolokasi Preposisi · Modul 21",
    "cefrBand": "B2"
  },
  {
    "id": "modul-22-clause-anatomy",
    "moduleNumber": 22,
    "title": "Anatomy of a Clause: Subject, Finite Verb, Complements, and Adjuncts",
    "subtitle": "Membedah rangka konstituen kalimat dan membedakan Finite vs Non-finite Verb",
    "levelBadge": "Sintaksis Klausa · Modul 22",
    "cefrBand": "B2"
  },
  {
    "id": "modul-23-five-sentence-patterns",
    "moduleNumber": 23,
    "title": "The 5 Fundamental Sentence Patterns (S-V, S-V-O, S-V-C, S-V-IO-DO, S-V-O-OC)",
    "subtitle": "Arsitektur rangka dasar kalimat bahasa Inggris dari sederhana ke kompleks",
    "levelBadge": "Pola Kalimat · Modul 23",
    "cefrBand": "B2"
  },
  {
    "id": "modul-24-subject-verb-agreement-advanced",
    "moduleNumber": 24,
    "title": "Subject-Verb Agreement Lanjutan (Intervening Phrases & Proximity)",
    "subtitle": "Menyelaraskan jumlah subjek dan menembus frasa sisipan panjang",
    "levelBadge": "S-V Agreement Lanjutan · Modul 24",
    "cefrBand": "B2"
  },
  {
    "id": "modul-25-sentence-errors-elimination",
    "moduleNumber": 25,
    "title": "Sentence Errors Elimination: Fragments, Run-ons, dan Comma Splices",
    "subtitle": "Mendeteksi dan memperbaiki 3 kesalahan fatal penyambungan kalimat",
    "levelBadge": "Eliminasi Error · Modul 25",
    "cefrBand": "B2"
  },
  {
    "id": "modul-26-present-dimensions",
    "moduleNumber": 26,
    "title": "Present Dimensions: Simple, Continuous, Perfect, dan Perfect Continuous",
    "subtitle": "Fakta abadi, tren kontemporer, akumulasi pengalaman, dan durasi berkelanjutan",
    "levelBadge": "Dimensi Present · Modul 26",
    "cefrBand": "B2"
  },
  {
    "id": "modul-27-past-dimensions",
    "moduleNumber": 27,
    "title": "Past Dimensions: Simple Past, Past Continuous, Past Perfect, dan Past Perfect Continuous",
    "subtitle": "Kronologi peristiwa lampau, interupsi latar belakang, dan aksi terdahulu",
    "levelBadge": "Dimensi Past · Modul 27",
    "cefrBand": "B2"
  },
  {
    "id": "modul-28-future-dimensions",
    "moduleNumber": 28,
    "title": "Future Dimensions: Will, Be Going To, Future Continuous, dan Future Perfect",
    "subtitle": "Prediksi teoretis, rencana konkret, proyeksi proses, dan target tuntas batas waktu",
    "levelBadge": "Dimensi Future · Modul 28",
    "cefrBand": "B2"
  },
  {
    "id": "modul-29-passive-voice",
    "moduleNumber": 29,
    "title": "Passive Voice Transformation & Stative Passive Structures",
    "subtitle": "Objektivitas penulisan ilmiah, agen tersembunyi, dan impersonal passive",
    "levelBadge": "Kalimat Pasif · Modul 29",
    "cefrBand": "C1"
  },
  {
    "id": "modul-30-conditionals-logic",
    "moduleNumber": 30,
    "title": "Conditionals Logic: Zero, First, Second, Third, dan Mixed Conditionals",
    "subtitle": "Pengandaian ilmiah, kemungkinan masa depan, hipotesis imajinatif, dan penyesalan lampau",
    "levelBadge": "Kalimat Pengandaian · Modul 30",
    "cefrBand": "C1"
  },
  {
    "id": "modul-31-conjunctions-transitions",
    "moduleNumber": 31,
    "title": "Coordinating Conjunctions (FANBOYS), Subordinasi, dan Transisi Antar-Kalimat",
    "subtitle": "Membangun jembatan logika antar gagasan tanpa kompromi tanda baca",
    "levelBadge": "Konjungsi & Transisi · Modul 31",
    "cefrBand": "C1"
  },
  {
    "id": "modul-32-relative-clauses",
    "moduleNumber": 32,
    "title": "Relative Clauses: Defining vs Non-Defining, Punctuation, dan Relative Pronoun Omission",
    "subtitle": "Klausa penjelas esensial vs tambahan, aturan koma, dan reduksi pronoun kontak",
    "levelBadge": "Klausa Relatif · Modul 32",
    "cefrBand": "C1"
  },
  {
    "id": "modul-33-noun-clauses-embedded-questions",
    "moduleNumber": 33,
    "title": "Noun Clauses & Embedded Questions",
    "subtitle": "Klausa yang bertindak sebagai nomina dan susunan kata pernyataan dalam pertanyaan terselip",
    "levelBadge": "Klausa Nomina · Modul 33",
    "cefrBand": "C1"
  },
  {
    "id": "modul-34-subjunctive-and-inversion",
    "moduleNumber": 34,
    "title": "Subjunctive Mood & Inversion for Emphasis",
    "subtitle": "Modus mandat formal dan pembalikan subjek-predikat untuk penekanan retorika tingkat tinggi",
    "levelBadge": "Subjunctive & Inversi · Modul 34",
    "cefrBand": "C1"
  },
  {
    "id": "modul-35-participle-clauses-register-mastery",
    "moduleNumber": 35,
    "title": "Participle Clauses, Absolute Structures & Academic Register Mastery (IELTS 8.5+ & TOEFL 110+)",
    "subtitle": "Reduksi klausa tingkat tinggi, eliminasi dangling modifiers, dan pemadatan sintaksis puncak",
    "levelBadge": "Mahakarya Retorika · Modul 35",
    "cefrBand": "C1"
  }
];

export const CURRICULUM_MODULE_COUNT = CURRICULUM_META.length;

export const TRACK_PREVIEWS: TrackPreviewMeta[] = [
  {
    "id": "intro-english",
    "slug": "intro-english",
    "title": "Intro to English",
    "badgeText": "Level 0 · Absolute Beginner",
    "totalLessons": 5,
    "lessons": [
      {
        "id": "intro-01",
        "slug": "alphabet-and-phonetics",
        "title": "The English Alphabet & Phonetics",
        "summary": "Kenali 26 huruf alfabet Inggris, bedakan vokal dan konsonan, pelajari bunyi dasar vokal pendek & panjang, serta huruf diam (silent letters) yang sering membingungkan.",
        "readTimeMin": 6
      },
      {
        "id": "intro-02",
        "slug": "numbers-colors-and-everyday-nouns",
        "title": "Numbers, Colors & Everyday Nouns",
        "summary": "Pelajari angka kardinal 1–100, angka ordinal 1st–20th, warna dengan penempatan adjective yang benar, dan 30 kata benda sehari-hari berdasarkan kategori.",
        "readTimeMin": 7
      },
      {
        "id": "intro-03",
        "slug": "greetings-and-daily-expressions",
        "title": "Greetings, Farewells & Daily Expressions",
        "summary": "Kuasai salam formal dan informal, cara memperkenalkan diri, ekspresi kesopanan sehari-hari, dan ungkapan waktu (today, tomorrow, now, later).",
        "readTimeMin": 6
      },
      {
        "id": "intro-04",
        "slug": "basic-question-words",
        "title": "Basic Question Words & Simple Questions",
        "summary": "Kuasai 7 kata tanya WH-words, cara membuat pertanyaan Yes/No dengan Do/Does/Is/Are, dan pola short answers yang natural.",
        "readTimeMin": 7
      },
      {
        "id": "intro-05",
        "slug": "to-be-am-is-are",
        "title": "The Verb \"To Be\": Am / Is / Are",
        "summary": "Pahami penggunaan kata kerja \"to be\" secara mendalam: bentuk positif, negatif, pertanyaan, kontraksi, dan cara mendeskripsikan orang, tempat, dan benda.",
        "readTimeMin": 8
      }
    ]
  },
  {
    "id": "basic-fundamentals",
    "slug": "basic-fundamentals",
    "title": "Basic English & Core Grammar",
    "badgeText": "Level 1 · Fundamentals",
    "totalLessons": 6,
    "lessons": [
      {
        "id": "basic-01",
        "slug": "parts-of-speech-mastery",
        "title": "Parts of Speech Mastery (8 Unsur Utama Kalimat)",
        "summary": "Pahami 8 bagian kalimat dalam bahasa Inggris secara mendalam: Noun, Pronoun, Verb, Adjective, Adverb, Preposition, Conjunction, dan Interjection — termasuk jenis-jenis lanjutan masing-masing.",
        "readTimeMin": 9
      },
      {
        "id": "basic-02",
        "slug": "sentence-patterns-svo",
        "title": "5 Core Sentence Patterns + Compound & Complex Sentences",
        "summary": "Kuasai 5 pola kalimat dasar (SV, SVO, SVC, SVOO, SVOC), kalimat majemuk (compound) dengan FANBOYS, dan kalimat kompleks (complex) dengan subordinating conjunctions.",
        "readTimeMin": 8
      },
      {
        "id": "basic-03",
        "slug": "essential-tenses-simplified",
        "title": "The Essential 16 Tenses (Peta Waktu Lengkap)",
        "summary": "Pahami semua 16 tenses bahasa Inggris melalui logika 3 dimensi waktu × 4 aspek, tabel lengkap rumus & signal words, serta perbedaan krusial Present Perfect vs Simple Past.",
        "readTimeMin": 12
      },
      {
        "id": "basic-04",
        "slug": "subject-verb-agreement",
        "title": "Subject-Verb Agreement (Kesesuaian Subjek & Predikat)",
        "summary": "Kuasai aturan kesesuaian subjek-predikat: frasa pengapit, indefinite pronouns, correlative conjunctions, collective nouns, dan uncountable nouns yang tampak jamak.",
        "readTimeMin": 8
      },
      {
        "id": "basic-05",
        "slug": "articles-a-an-the-zero",
        "title": "Articles: A, An, The & Zero Article",
        "summary": "Kuasai penggunaan artikel A/An (indefinite), The (definite), dan Zero Article — termasuk jebakan \"a vs an\" berdasarkan bunyi vokal bukan ejaan, dan kesalahan umum penutur Indonesia.",
        "readTimeMin": 8
      },
      {
        "id": "basic-06",
        "slug": "modal-verbs-complete-guide",
        "title": "Modal Verbs: Can, Could, May, Might, Must, Should, Would",
        "summary": "Kuasai semua modal verb beserta nuansa maknanya: kemampuan, izin, kewajiban, kemungkinan, dan past modals (should have / could have / must have).",
        "readTimeMin": 10
      }
    ]
  },
  {
    "id": "intermediate-grammar",
    "slug": "intermediate-grammar",
    "title": "Intermediate Structures & Fluency",
    "badgeText": "Level 2 · Structural Mastery",
    "totalLessons": 6,
    "lessons": [
      {
        "id": "inter-01",
        "slug": "passive-voice-academic-writing",
        "title": "Passive Voice in Academic & Report Writing",
        "summary": "Kuasai Passive Voice dalam semua 8 tenses utama, Get-Passive informal, Passive dengan modal verbs, dan strategi penggunaannya dalam tulisan akademis.",
        "readTimeMin": 9
      },
      {
        "id": "inter-02",
        "slug": "conditionals-and-inversion",
        "title": "Conditionals (All Types) & Formal Inversion",
        "summary": "Kuasai 4 tipe conditional, Mixed Conditionals, alternatif unless/as long as/provided that, dan Inversion formal (Had/Were/Should).",
        "readTimeMin": 10
      },
      {
        "id": "inter-03",
        "slug": "relative-clauses-advanced",
        "title": "Relative Clauses & Cleft Sentences",
        "summary": "Defining vs Non-Defining relative clauses, relative pronouns lengkap, Reduced Relative Clauses, quantifiers + relative, dan Cleft Sentences untuk penekanan.",
        "readTimeMin": 9
      },
      {
        "id": "inter-04",
        "slug": "reported-speech",
        "title": "Reported Speech: Direct to Indirect",
        "summary": "Tense backshift, perubahan pronoun dan time expressions, reporting verbs bervariasi, serta reported questions dan commands.",
        "readTimeMin": 8
      },
      {
        "id": "inter-05",
        "slug": "gerunds-vs-infinitives",
        "title": "Gerunds & Infinitives: Complete Mastery",
        "summary": "Verbs yang hanya diikuti Gerund, hanya Infinitive, atau keduanya dengan perubahan makna — termasuk Gerund sebagai subjek dan setelah preposisi.",
        "readTimeMin": 9
      },
      {
        "id": "inter-06",
        "slug": "participle-phrases",
        "title": "Participle Phrases & Dangling Modifiers",
        "summary": "Present Participle, Past Participle, dan Perfect Participle Phrases untuk kalimat akademis yang padat — serta cara mengenali dan memperbaiki Dangling Modifiers.",
        "readTimeMin": 8
      }
    ]
  },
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
        "title": "Academic Word List (AWL) — 570 Kata Akademis Esensial",
        "summary": "Pahami sistem AWL (Coxhead 2000), kuasai 60 kata AWL Sub-lists 1-3 yang paling sering muncul di IELTS/TOEFL, dan pelajari strategi memperluas AWL secara efisien.",
        "readTimeMin": 10
      },
      {
        "id": "vocab-03",
        "slug": "confusing-word-pairs",
        "title": "Confusing Word Pairs — Kata yang Sering Tertukar",
        "summary": "Kuasai perbedaan pasangan kata yang paling sering membingungkan: affect/effect, principal/principle, complement/compliment, dan 20 pasangan lainnya.",
        "readTimeMin": 8
      },
      {
        "id": "vocab-04",
        "slug": "academic-phrasal-verbs",
        "title": "Academic Phrasal Verbs — Phrasal Verbs untuk Tulisan Akademis",
        "summary": "Kuasai 30+ phrasal verbs yang umum digunakan dalam konteks akademis dan formal — menggantikan kata-kata sederhana dengan ekspresi yang lebih akademis.",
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
        "summary": "Kuasai cara menghubungkan ide dalam dan antar paragraf menggunakan linking words, discourse markers, pronoun reference, dan lexical chains secara alami — bukan berlebihan.",
        "readTimeMin": 8
      },
      {
        "id": "rw-04",
        "slug": "ielts-task1-data-description",
        "title": "IELTS Task 1: Describing Graphs, Charts & Diagrams",
        "summary": "Kuasai teknik mendeskripsi grafik (bar/line/pie), tabel, diagram proses, dan peta dalam 20 menit — dengan struktur Overview yang kuat dan language of trends.",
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
