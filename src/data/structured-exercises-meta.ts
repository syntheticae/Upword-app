import type { AttemptRecord } from "../types";
import {
  calculateToeflItpTotal,
  convertIeltsRawToBand,
  convertToeflItpSection,
  getIeltsBandCefr,
  getToeflSweCefr,
} from "../lib/examScoring";

export type ExerciseDomainId =
  | "zero_foundation"
  | "parts_of_speech"
  | "sentence_concordance"
  | "tenses_timeline"
  | "advanced_syntax"
  | "exam_structure";

export type ExerciseCardTone =
  | "c-rose"
  | "c-dune"
  | "c-mauve"
  | "c-graphite"
  | "c-crimson";

export interface ContrastPair {
  wrong: string;
  right: string;
  why: string;
}

export interface TopicCheatSheet {
  coreFormula: string[];
  triggerWords: string[];
  forbiddenRules: string[];
  contrastPairs: ContrastPair[];
}

export interface ExerciseDomainMeta {
  id: ExerciseDomainId;
  order: number;
  shortLabel: string;
  title: string;
  cefrRange: string;
  description: string;
  tone: ExerciseCardTone;
}

export interface ExerciseTopicMeta {
  id: string;
  code: string;
  domainId: ExerciseDomainId;
  title: string;
  shortTitle: string;
  cefrLevel: string;
  tone: ExerciseCardTone;
  summary: string;
  focusRule: string;
  defaultQuestionCount: number;
  recommendedMinutes: number;
  curriculumModuleIds: string[];
  cheatSheet: TopicCheatSheet;
}

export interface AssessmentBatteryMeta {
  id: string;
  code: string;
  category: "foundation" | "grammar" | "toefl" | "ielts";
  title: string;
  subtitle: string;
  cefrBand: string;
  tone: ExerciseCardTone;
  questionCount: number;
  timeLimitMinutes: number;
  passingScore: number;
  scaleType: "cefr" | "toefl_swe" | "ielts_gra";
  topicIds: string[];
  tags: string[];
}

export const EXERCISE_DOMAINS: ExerciseDomainMeta[] = [
  {
    id: "zero_foundation",
    order: 1,
    shortLabel: "Fase 1 · A1",
    title: "Fase 1: Foundation (CEFR A1)",
    cefrRange: "CEFR A1",
    description:
      "Fondasi awal kurikulum 2026+ (M01-M10): peta kelas kata & tenses, kalimat nominal (to be) vs verbal, Simple Present -s/-es, operator Do/Does/Did, dan susunan tanya 5W1H.",
    tone: "c-rose",
  },
  {
    id: "parts_of_speech",
    order: 2,
    shortLabel: "Fase 2 · A2",
    title: "Fase 2: Elementary (CEFR A2)",
    cefrRange: "CEFR A2",
    description:
      "Tata bahasa dasar produktif (M11-M22): Countable/Uncountable, artikel, quantifier, pronoun & preposisi In/On/At, Have/Has/Had, tenses inti Present/Past/Future, serta Word Formation.",
    tone: "c-dune",
  },
  {
    id: "sentence_concordance",
    order: 3,
    shortLabel: "Fase 3 · B1",
    title: "Fase 3: Intermediate (CEFR B1)",
    cefrRange: "CEFR B1",
    description:
      "Jembatan kalimat mandiri (M23-M31): Stative & Gerund/To-Infinitive, Modals & Polite Requests, Participle -ed/-ing & Adverbs, Comparison, Conditionals 0-2, Defining Relative Clauses, dan Passive Voice.",
    tone: "c-mauve",
  },
  {
    id: "tenses_timeline",
    order: 4,
    shortLabel: "Fase 4 · B2",
    title: "Fase 4: Upper-Intermediate (CEFR B2)",
    cefrRange: "CEFR B2",
    description:
      "Presisi sintaksis & esai akademik (M32-M41): aspek tense lanjutan, anatomi klausa & anti-fragment, SVA lanjutan, Dependent Prepositions & Transisi, Parallelism, Discourse Cohesion, dan Academic Attribution.",
    tone: "c-graphite",
  },
  {
    id: "advanced_syntax",
    order: 5,
    shortLabel: "Fase 5 · C1",
    title: "Fase 5: Advanced & Academic (CEFR C1)",
    cefrRange: "CEFR C1",
    description:
      "Sintaks presisi tinggi (M42-M48*): Third/Mixed Conditionals & Wish, Non-Defining/Reduced Relatives & Noun Clauses, Participle/Absolute & Hedging, serta Pengayaan C1 (Subjunctive, Inversi, Causative & Cleft).",
    tone: "c-crimson",
  },
  {
    id: "exam_structure",
    order: 6,
    shortLabel: "Lab Ujian",
    title: "Lab Ujian: IELTS & TOEFL",
    cefrRange: "B2 - C1+",
    description:
      "Strategi ujian terfokus: gramatika & kolokasi akademis IELTS Band 7.5-8.5, TOEFL Academic Sentence Building (B2-C1), dan Lab Khusus TOEFL ITP Written Expression [A][B][C][D].",
    tone: "c-dune",
  },
];

export const EXERCISE_TOPICS: ExerciseTopicMeta[] = [
  // =========================================================================
  // DOMAIN 1: FASE 1 FOUNDATION A1 (TOPIK 01-03 | M01-M10)
  // =========================================================================
  {
    id: "ex-zero-pronouns-tobe",
    code: "01",
    domainId: "zero_foundation",
    title: "Subject/Object Pronouns, Dummy It/There & To Be (Nominal vs Verbal)",
    shortTitle: "Pronoun & To Be",
    cefrLevel: "A1",
    tone: "c-rose",
    summary:
      "Memisahkan kalimat nominal (ANA: Adjective/Noun/Adverb) dengan kalimat verbal agar tidak pernah menyelipkan is/am/are di depan V1, sekaligus menguasai Subject/Object Pronouns serta It is / There is-are.",
    focusRule: "To Be + ANA (bukan V1)",
    defaultQuestionCount: 10,
    recommendedMinutes: 8,
    curriculumModuleIds: [
      "modul-01-subject-pronouns",
      "modul-01b-object-pronouns",
      "modul-01c-dummy-it-there",
      "modul-02-to-be-foundations",
    ],
    cheatSheet: {
      coreFormula: [
        "Kalimat Nominal (tanpa aksi): Subject + To Be (am/is/are/was/were) + Adjective / Noun / Adverb (ANA)",
        "Kalimat Verbal (ada aksi rutin): Subject + V1 (I/You/We/They) atau V1+s/es (He/She/It)",
        "Pasangan baku: I -> am/was | He/She/It/Tunggal -> is/was | You/We/They/Jamak -> are/were",
        "Dummy Subject: It is (cuaca/jam/jarak) | There is + Tunggal | There are + Jamak",
      ],
      triggerWords: [
        "I am / He-She-It is / You-We-They are",
        "happy / tired / a student / at home (ANA)",
        "yesterday -> was/were",
        "There is + singular / There are + plural",
      ],
      forbiddenRules: [
        "Hindari menaruh To Be (am/is/are/was/were) tepat di depan Verb 1 murni. Contoh tidak baku: 'She is work', 'I am agree'.",
        "Hindari membuat kalimat nominal tanpa To Be. Contoh tidak baku: 'She very smart', 'They at the office'.",
        "Hindari memakai Object Pronoun (Me/Him/Her/Us/Them) di posisi Subjek depan.",
      ],
      contrastPairs: [
        {
          wrong: "She is agree with my plan.",
          right: "She agrees with my plan.",
          why: "Agree adalah kata kerja aktif (verbal), bukan kata sifat, sehingga tidak dapat didahului 'is'.",
        },
        {
          wrong: "My brother very diligent at school.",
          right: "My brother is very diligent at school.",
          why: "Diligent adalah Adjective (ANA), sehingga wajib ada penghubung 'is'.",
        },
        {
          wrong: "Me and Raka are ready now.",
          right: "Raka and I are ready now.",
          why: "Posisi subjek wajib memakai Subject Pronoun 'I', bukan Object Pronoun 'Me'.",
        },
      ],
    },
  },
  {
    id: "ex-zero-aux-do-have",
    code: "02",
    domainId: "zero_foundation",
    title: "Simple Present (-s/-es) & Auxiliary Operators (Do/Does/Did)",
    shortTitle: "Simple Present & Do/Does/Did",
    cefrLevel: "A1",
    tone: "c-rose",
    summary:
      "Menguasai kesesuaian subjek-kata kerja dasar Simple Present (-s/-es/-ies) serta aturan kata kerja kembali ke V1 murni setelah Do/Does/Did pada kalimat negatif dan tanya.",
    focusRule: "He/She/It + V1-s/es | Do/Does/Did + V1 Murni",
    defaultQuestionCount: 10,
    recommendedMinutes: 8,
    curriculumModuleIds: [
      "modul-05-subject-verb-agreement-fundamental",
      "modul-04-do-does-did-operator",
    ],
    cheatSheet: {
      coreFormula: [
        "Positif Verbal Present Simple: I/You/We/They + V1 | He/She/It/Tunggal + V1-s/-es/-ies",
        "Negatif Verbal: Subject + don't / doesn't / didn't + V1 Murni (tanpa -s, -es, -ed, -ing)",
        "Tanya Verbal: Do / Does / Did + Subject + V1 Murni?",
      ],
      triggerWords: [
        "every day / always / usually -> Simple Present",
        "do / don't (I, You, We, They, Jamak)",
        "does / doesn't (He, She, It, Tunggal)",
        "did / didn't (Lampau semua subjek)",
        "everyone / nobody / each -> Verb tunggal",
      ],
      forbiddenRules: [
        "Hindari menambahkan -s/-es atau V2 setelah Does/Doesn't/Did/Didn't. Contoh tidak baku: 'She doesn't likes', 'Did you went?'.",
        "Hindari lupa akhiran -s/-es pada subjek tunggal He/She/It dalam kalimat positif Present Simple.",
        "Hindari memakai 'don't' untuk subjek tunggal He/She/It. Wajib 'doesn't'.",
      ],
      contrastPairs: [
        {
          wrong: "He doesn't speaks French fluently.",
          right: "He doesn't speak French fluently.",
          why: "Akhiran -s sudah diserap oleh 'doesn't', jadi kata kerja utama kembali ke bentuk dasar 'speak'.",
        },
        {
          wrong: "Did she finished the report yesterday?",
          right: "Did she finish the report yesterday?",
          why: "Tanda lampau sudah dibawa oleh 'Did', sehingga kata kerja wajib V1 'finish'.",
        },
        {
          wrong: "Everyone in this class enjoy morning practice.",
          right: "Everyone in this class enjoys morning practice.",
          why: "Indefinite pronoun 'Everyone' selalu dihitung tunggal, sehingga wajib memakai akhiran -s ('enjoys').",
        },
      ],
    },
  },
  {
    id: "ex-zero-5w1h-word-order",
    code: "03",
    domainId: "zero_foundation",
    title: "5W1H Questions, Word Order, Adj + Noun & Basic Connectors",
    shortTitle: "5W1H & Word Order",
    cefrLevel: "A1",
    tone: "c-rose",
    summary:
      "Menyusun kalimat tanya yang benar (QW + Aux + S + V), tulang punggung S-V-O & urutan Adj + Noun, serta penghubung dasar and/but/or/because/so.",
    focusRule: "QW + Aux + S + V | Adj + Noun | 1 Konjungsi",
    defaultQuestionCount: 10,
    recommendedMinutes: 8,
    curriculumModuleIds: [
      "modul-a1-prolog-grammar-map",
      "modul-a1-prolog-tenses-map",
      "modul-00d-5w1h-basic-questions",
      "modul-a1-imperatives-basic-connectors",
    ],
    cheatSheet: {
      coreFormula: [
        "Pertanyaan Langsung (Direct Question): Question Word (What/Where/Why/How) + Auxiliary (do/does/did/is/can) + Subject + Verb",
        "Pertanyaan Tidak Langsung (Embedded): Intro (Do you know / Tell me) + QW + Subject + Verb (TIDAK dibalik)",
        "Urutan Frasa Benda (Hukum MD Inggris): Determiner + Adjective + Noun (bukan Noun + Adjective seperti Indonesia)",
        "Penghubung Dasar: and (tambah), but (kontras), or (pilihan), because (sebab), so (akibat) - hindari 'Because..., so...'",
      ],
      triggerWords: [
        "What / Where / When / Why / Who / How",
        "Do you know where...?",
        "Could you tell me why...?",
        "red car / big house (Adj + Noun)",
      ],
      forbiddenRules: [
        "Hindari lupa Auxiliary pada direct question verbal. Contoh tidak baku: 'Where you live?' (wajib 'Where do you live?').",
        "Hindari membalik Aux + S di dalam kalimat tanya tidak langsung. Tidak baku: 'I don't know where does he live' (benar: 'where he lives').",
        "Hindari menaruh kata sifat di belakang kata benda ('car expensive' -> 'expensive car') atau menggabung 'Because..., so...'.",
      ],
      contrastPairs: [
        {
          wrong: "Where you usually buy fresh coffee?",
          right: "Where do you usually buy fresh coffee?",
          why: "Pertanyaan langsung dengan kata kerja aktif 'buy' wajib dibantu operator 'do'.",
        },
        {
          wrong: "Can you tell me what time does the train leave?",
          right: "Can you tell me what time the train leaves?",
          why: "Karena diawali 'Can you tell me', klausa 'what time...' menjadi embedded question dengan urutan S + V normal.",
        },
        {
          wrong: "She bought a dress blue yesterday.",
          right: "She bought a blue dress yesterday.",
          why: "Dalam bahasa Inggris, kata sifat (blue) selalu diletakkan sebelum kata benda (dress).",
        },
      ],
    },
  },

  // =========================================================================
  // DOMAIN 2: FASE 2 ELEMENTARY A2 (TOPIK 04-09 | M11-M22)
  // =========================================================================
  {
    id: "ex-pos-noun-countability",
    code: "04",
    domainId: "parts_of_speech",
    title: "Noun Countability, Articles (A/An/The) & Quantifiers",
    shortTitle: "Noun & Quantifier",
    cefrLevel: "A2",
    tone: "c-dune",
    summary:
      "Aturan keras benda bisa dihitung vs tak terhitung (information, advice, furniture, equipment), pasangan much/many/few/little, dan artikel a/an/the.",
    focusRule: "Much/Little + Uncountable | Many/Few + Plural",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: [
      "modul-07-countable-uncountable",
      "modul-08-articles-system",
      "modul-10-quantifiers-distributives",
    ],
    cheatSheet: {
      coreFormula: [
        "Countable Plural (bisa dihitung): many / a few / few / several / a number of + Noun Jamak (-s/-es)",
        "Uncountable (tak terhitung): much / a little / little / a great deal of / an amount of + Noun Tunggal (TANPA -s)",
        "Article A/An ditentukan oleh BUNYI awal, bukan huruf: an hour (/aʊər/), a university (/juː-/)",
      ],
      triggerWords: [
        "information / advice / furniture / equipment / luggage / news / research (Uncountable)",
        "many / few / several -> Jamak",
        "much / little / amount of -> Uncountable",
        "a / an (bunyi vokal vs konsonan)",
      ],
      forbiddenRules: [
        "Hindari menambahkan -s atau a/an pada Uncountable Noun. Tidak baku: 'an advice', 'many informations', 'furnitures'.",
        "Hindari memasangkan 'much' atau 'amount of' dengan benda jamak. Tidak baku: 'much books', 'a large amount of students'.",
        "Hindari memasangkan 'many' atau 'number of' dengan Uncountable Noun. Tidak baku: 'many money', 'many research'.",
      ],
      contrastPairs: [
        {
          wrong: "The mentor gave me many useful advices.",
          right: "The mentor gave me much useful advice.",
          why: "Advice adalah Uncountable Noun: tidak boleh diberi akhiran -s dan tidak boleh memakai 'many'.",
        },
        {
          wrong: "He waited for a hour outside an university.",
          right: "He waited for an hour outside a university.",
          why: "Hour dimulai bunyi vokal /aʊ/ (pakai 'an'), sedangkan university dimulai bunyi konsonan /j/ (pakai 'a').",
        },
        {
          wrong: "A large amount of tourists visited Bali.",
          right: "A large number of tourists visited Bali.",
          why: "Tourists bisa dihitung (countable plural), jadi wajib 'number of', bukan 'amount of'.",
        },
      ],
    },
  },
  {
    id: "ex-pos-pronoun-cases",
    code: "05",
    domainId: "parts_of_speech",
    title: "Possessive/Reflexive Pronouns & Prepositions (In/On/At)",
    shortTitle: "Pronoun & In/On/At",
    cefrLevel: "A2",
    tone: "c-dune",
    summary:
      "Memilih kasus kata ganti kepemilikan dan refleksif (my vs mine, its vs it's, themselves), pronoun setelah preposisi, serta hierarki waktu dan ruang In/On/At.",
    focusRule: "Preposition + Object | Possessive + Noun | At < On < In",
    defaultQuestionCount: 10,
    recommendedMinutes: 8,
    curriculumModuleIds: [
      "modul-09-pronoun-declension-advanced",
      "modul-20-prepositions-hierarchy",
    ],
    cheatSheet: {
      coreFormula: [
        "Object (setelah Verb atau Preposisi): me, you, us, them, him, her, it",
        "Possessive Adjective + Noun/V-ing (my, your, our, their, his, her, its) vs Possessive Pronoun berdiri sendiri (mine, yours, theirs, hers)",
        "Reflexive (-self/-selves): dipakai HANYA bila Subjek dan Objek adalah orang yang sama (She taught herself)",
        "Hierarki In/On/At: AT (titik/jam tepat: at 7 AM, at the door) < ON (hari/tanggal/permukaan: on Monday) < IN (bulan/tahun/ruang: in 2026)",
      ],
      triggerWords: [
        "between you and me",
        "its (milik) vs it's (it is)",
        "myself / themselves / ourselves",
        "at 8 PM / on Monday / in July",
      ],
      forbiddenRules: [
        "Hindari menaruh Subject Pronoun setelah preposisi. Tidak baku: 'between you and I', 'for she and he'.",
        "Hindari menulis 'it's' untuk arti kepemilikan. Milik benda adalah 'its' (tanpa apostrof).",
        "Hindari memakai 'hisself' atau 'theirselves' (yang benar 'himself' dan 'themselves') atau menulis 'in Monday' (wajib 'on Monday').",
      ],
      contrastPairs: [
        {
          wrong: "Keep this secret strictly between you and I.",
          right: "Keep this secret strictly between you and me.",
          why: "Between adalah preposisi, sehingga semua kata ganti setelahnya wajib berbentuk Object Pronoun (me).",
        },
        {
          wrong: "The company updated it's privacy policy.",
          right: "The company updated its privacy policy.",
          why: "Its tanpa apostrof menyatakan milik; it's adalah singkatan dari 'it is' atau 'it has'.",
        },
        {
          wrong: "The orientation session starts in Monday morning.",
          right: "The orientation session starts on Monday morning.",
          why: "Jika nama hari disebut ('Monday'), preposisi waktu yang sah selalu 'on', bukan 'in'.",
        },
      ],
    },
  },
  {
    id: "ex-tense-present-matrix",
    code: "06",
    domainId: "parts_of_speech",
    title: "Have/Has/Had, Present Tenses & Past Simple vs Present Perfect",
    shortTitle: "Present & Have/Has",
    cefrLevel: "A2",
    tone: "c-dune",
    summary:
      "Menguasai peran ganda Have/Has/Had (kepemilikan, have to, have + V3), membedakan fakta/rutinitas (Simple), aksi sekarang (Continuous), dan jembatan since/for (Present Perfect vs Past Simple).",
    focusRule: "Have/Has + V3 (Since/For) | Waktu Selesai -> V2",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: [
      "modul-03-have-has-had-mastery",
      "modul-26-present-dimensions",
      "modul-a2-past-simple-vs-present-perfect",
    ],
    cheatSheet: {
      coreFormula: [
        "Peran Ganda Have: milik (has a car), keharusan (have to / didn't have to + V1), dan aspek Perfect (have/has + V3)",
        "Present Simple (rutinitas/fakta): S + V1 / V1+s/es | Present Continuous (sedang terjadi sekarang): S + am/is/are + V-ing",
        "Present Perfect (dimulai lampau & berdampak/berlanjut kini): S + have/has + V3 (since, for, already, yet, so far)",
        "Past Simple (waktu lampau tertutup selesai): S + V2 (yesterday, last quarter, ago, in 2020)",
      ],
      triggerWords: [
        "since + titik waktu (since 2021 / since Monday)",
        "for + durasi (for five years / for two hours)",
        "so far / already / yet -> Present Perfect",
        "yesterday / last week / ago -> Past Simple",
      ],
      forbiddenRules: [
        "Hindari memakai Present Simple / Present Continuous untuk durasi 'since / for'. Tidak baku: 'I live here since 2020'.",
        "Hindari memakai Present Perfect dengan keterangan waktu lampau selesai (yesterday, last year, in 2019, ago).",
        "Hindari memakai V2 setelah 'have/has' ('have wrote' -> wajib 'have written') atau 'has' setelah 'does' ('Does she has?' -> 'Does she have?').",
      ],
      contrastPairs: [
        {
          wrong: "She works at this research lab since 2021.",
          right: "She has worked at this research lab since 2021.",
          why: "Penanda 'since 2021' menghubungkan masa lalu ke masa kini, sehingga wajib Present Perfect (has worked).",
        },
        {
          wrong: "We have visited Tokyo two years ago.",
          right: "We visited Tokyo two years ago.",
          why: "Keterangan 'two years ago' menunjuk waktu lampau spesifik yang selesai, jadi wajib Simple Past.",
        },
        {
          wrong: "They have already went home.",
          right: "They have already gone home.",
          why: "Setelah auxiliary 'have', bentuk yang sah adalah V3 'gone', bukan V2 'went'.",
        },
      ],
    },
  },
  {
    id: "ex-tense-past-matrix",
    code: "07",
    domainId: "parts_of_speech",
    title: "Simple Past, Past Continuous & High-Frequency Irregular Verbs",
    shortTitle: "Past Tenses (A2)",
    cefrLevel: "A2",
    tone: "c-dune",
    summary:
      "Menceritakan peristiwa lampau selesai (V2 & irregular verbs inti), latar aksi terpotong (While/When + Past Continuous), dan kontras dengan Present Perfect.",
    focusRule: "Lampau Selesai = V2 | Latar Terpotong = Was/Were + V-ing",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: [
      "modul-27-past-dimensions",
      "modul-a2-past-simple-vs-present-perfect",
    ],
    cheatSheet: {
      coreFormula: [
        "Simple Past (selesai di waktu lampau spesifik): S + V2 (yesterday, last week, in 2015, ago)",
        "Interupsi Lampau: While + Past Continuous (was/were + V-ing), Simple Past (V2)",
        "Dua Aksi Lampau Bersamaan: Past Continuous + while + Past Continuous",
      ],
      triggerWords: [
        "yesterday / last ... / ... ago / in 1998 -> V2",
        "while + was/were V-ing",
        "at 9 PM last night -> was/were V-ing",
        "when + V2 (aksi penyela cepat)",
      ],
      forbiddenRules: [
        "Hindari memakai Present Perfect ('has/have + V3') berdampingan dengan keterangan waktu lampau tertutup ('in 1994', 'yesterday').",
        "Hindari menaruh V1 setelah 'was/were' ('was review' -> salah; aktif wajib 'was reviewing').",
        "Hindari memakai V1 untuk kejadian lampau spesifik ('Yesterday I go' -> wajib 'Yesterday I went').",
      ],
      contrastPairs: [
        {
          wrong: "While I walked to the station, it suddenly started to rain.",
          right: "While I was walking to the station, it suddenly started to rain.",
          why: "Aksi yang sedang berlangsung saat disela hujan (started) wajib berbentuk Past Continuous (was walking).",
        },
        {
          wrong: "The historians have discovered the manuscript in 1994.",
          right: "The historians discovered the manuscript in 1994.",
          why: "Tahun lampau spesifik 'in 1994' menuntut Simple Past (V2), bukan Present Perfect.",
        },
        {
          wrong: "At 9 PM last night, I am editing my slides.",
          right: "At 9 PM last night, I was editing my slides.",
          why: "Keterangan 'last night' mewajibkan bentuk lampau 'was editing', bukan 'am editing'.",
        },
      ],
    },
  },
  {
    id: "ex-tense-future-matrix",
    code: "08",
    domainId: "parts_of_speech",
    title: "Future (Will / Be Going To), Time Clauses & Core Verb Patterns",
    shortTitle: "Future & Verb Patterns",
    cefrLevel: "A2",
    tone: "c-dune",
    summary:
      "Memilih will vs be going to vs jadwal tetap, larangan 'will' di dalam klausa waktu (when/as soon as/until), serta pola dasar menyambung dua kata kerja A2.",
    focusRule: "Klausa Waktu hindari 'Will' | Going To + V1",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: [
      "modul-28-future-dimensions",
      "modul-a2-core-verb-patterns-and-clauses",
    ],
    cheatSheet: {
      coreFormula: [
        "Will + V1 (keputusan spontan/janji) | Be going to + V1 (rencana matang/bukti visual sekarang)",
        "Time Clause Future: When / After / Before / As soon as / Until + PRESENT SIMPLE (V1/s), S + will + V1",
        "Jadwal Resmi (kereta, pesawat, ujian): Present Simple (The ferry departs at 06:15 tomorrow)",
        "Pola Dasar 2 Kata Kerja: want/plan/decide + to V1 | enjoy/finish + V-ing",
      ],
      triggerWords: [
        "as soon as / when / before / until + Present Simple",
        "Look at those clouds -> is going to",
        "official timetable -> Present Simple",
        "want to / plan to / going to + V1",
      ],
      forbiddenRules: [
        "Hindari menaruh 'will' tepat setelah konjungsi waktu (when, before, after, as soon as, until). Gunakan Present Simple.",
        "Hindari menulis 'is going to + V-ing' ('is going to departing'). Setelah 'going to' selalu V1 murni.",
        "Hindari menaruh 'to' setelah 'will' ('I will to send' -> wajib 'I will send').",
      ],
      contrastPairs: [
        {
          wrong: "I will call you as soon as I will land in Singapore.",
          right: "I will call you as soon as I land in Singapore.",
          why: "Di dalam time clause 'as soon as...', kata 'will' dilarang; gunakan Present Simple 'land'.",
        },
        {
          wrong: "The express ferry is going to departing at 06:15.",
          right: "The express ferry departs at 06:15 tomorrow.",
          why: "Jadwal resmi memakai Present Simple, dan 'going to' tidak pernah diikuti V-ing.",
        },
        {
          wrong: "She plans finishing her application tonight.",
          right: "She plans to finish her application tonight.",
          why: "Kata kerja 'plan' dan 'want' wajib diikuti To-Infinitive ('to finish').",
        },
      ],
    },
  },
  {
    id: "ex-a2-spelling-word-formation",
    code: "09",
    domainId: "parts_of_speech",
    title: "Ejaan Infleksi, Bentuk Jamak & Word Formation (TOEFL Complete the Words)",
    shortTitle: "Ejaan & Word Formation",
    cefrLevel: "A2",
    tone: "c-dune",
    summary:
      "Aturan ejaan infleksi (-s/-es, -ies, -ed, -ing & CVC doubling), bentuk jamak tak beraturan, serta prefiks-sufiks pembentuk kelas kata untuk TOEFL 2026 Complete the Words.",
    focusRule: "Cek Slot Kelas Kata + Aturan Ejaan Sufiks (-ies / CVC / -tion)",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: ["modul-a2-spelling-word-formation"],
    cheatSheet: {
      coreFormula: [
        "Konsonan + y -> ubah y menjadi -ies / -ied (study -> studies / studied; city -> cities); Vokal + y -> tetap y (play -> plays / played)",
        "CVC Doubling (1 suku kata / tekanan di suku kata akhir): stop -> stopped, plan -> planning, begin -> beginning",
        "Sufiks Pembentuk Kelas Kata: Noun (-tion/-ment/-ness/-ity) | Adjective (-al/-ive/-ful/-ous/-able) | Verb (-ize/-ify) | Adverb (-ly)",
        "Jamak Tak Beraturan & Akademik: child -> children, analysis -> analyses, criterion -> criteria, phenomenon -> phenomena",
      ],
      triggerWords: [
        "study -> studies / studied (konsonan + y)",
        "plan -> planned / planning (CVC doubling)",
        "the + [Noun: -tion/-ment/-ity] + of",
        "a/an + [Adjective: -al/-ive/-ful] + Noun",
      ],
      forbiddenRules: [
        "Hindari menulis 'studys' atau 'citys' (konsonan + y wajib berubah menjadi -ies) maupun 'plaied' (vokal + y tetap 'played').",
        "Hindari lupa menggandakan konsonan akhir CVC ('planed' artinya menyerut kayu, bukan 'planned'!).",
        "Hindari memasukkan kelas kata yang salah pada slot 'the ___ of' (wajib Noun, bukan Verb/Adj) saat mengerjakan Complete the Words.",
      ],
      contrastPairs: [
        {
          wrong: "The coordinator planed three study sessions for the new childs.",
          right: "The coordinator planned three study sessions for the new children.",
          why: "'plan' berpola CVC sehingga n digandakan ('planned'), dan jamak dari 'child' adalah 'children'.",
        },
        {
          wrong: "She carrys heavy books and studys in the library.",
          right: "She carries heavy books and studies in the library.",
          why: "Kata berakhiran konsonan + y mengubah 'y' menjadi '-ies' untuk subjek tunggal He/She/It.",
        },
        {
          wrong: "The team celebrated the successful develop of the app.",
          right: "The team celebrated the successful development of the app.",
          why: "Slot di antara Adjective ('successful') dan 'of' membutuhkan Noun ('development'), bukan Verb ('develop').",
        },
      ],
    },
  },

  // =========================================================================
  // DOMAIN 3: FASE 3 INTERMEDIATE B1 (TOPIK 10-15 | M23-M31)
  // =========================================================================
  {
    id: "ex-pos-verb-gerund-infinitive",
    code: "10",
    domainId: "sentence_concordance",
    title: "Stative/Dynamic Verbs, Gerund (V-ing) vs To-Infinitive & Bare Infinitive",
    shortTitle: "Verb, Gerund & To-V1",
    cefrLevel: "B1",
    tone: "c-mauve",
    summary:
      "Membedakan kata kerja yang wajib diikuti V-ing (avoid, enjoy, look forward to) vs To-V1 (decide, afford, manage), Bare Infinitive, serta larangan Stative Verb di Continuous.",
    focusRule: "Preposisi + V-ing | Stative tidak memakai -ing",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: [
      "modul-12-stative-vs-dynamic-verbs",
      "modul-b1-gerunds-infinitives",
    ],
    cheatSheet: {
      coreFormula: [
        "Gerund Wajib (Verb + V-ing): avoid, enjoy, finish, mind, suggest, admit, consider, deny, postpone, keep, risk, practice",
        "Preposisi + V-ing (TERMASUK frasa berakhiran 'to' preposisi): look forward to, be used to, object to, be accustomed to, commit to + V-ing",
        "To-Infinitive Wajib (Verb + to V1): decide, afford, agree, refuse, promise, hope, expect, manage, fail, offer, pretend",
        "Linking Verbs (seem, appear, become, feel, smell, taste, look) diikuti Adjective, bukan Adverb",
      ],
      triggerWords: [
        "look forward to + V-ing",
        "be used to + V-ing",
        "avoid / enjoy / suggest / mind + V-ing",
        "decide / afford / manage / refuse + to V1",
        "know / believe / own / belong (Stative)",
      ],
      forbiddenRules: [
        "Hindari menaruh V1 setelah preposisi (in, on, at, for, by, without, before, after). Wajib V-ing.",
        "Hindari menulis 'look forward to meet'. Karena 'to' di sini preposisi, wajib 'look forward to meeting'.",
        "Hindari mengubah Stative Verb kepemilikan/kognisi (know, belong, own, believe) menjadi Continuous ('I am knowing').",
        "Hindari menulis 'suggest someone to do'. Gunakan 'suggest + V-ing' atau 'suggest that S + V1'.",
      ],
      contrastPairs: [
        {
          wrong: "I look forward to hear from you soon.",
          right: "I look forward to hearing from you soon.",
          why: "Pada frasa 'look forward to', kata 'to' adalah preposisi, sehingga wajib diikuti Gerund (V-ing).",
        },
        {
          wrong: "She avoids to drive during heavy rain.",
          right: "She avoids driving during heavy rain.",
          why: "Verb 'avoid' termasuk daftar kata kerja yang secara baku menuntut Gerund (V-ing).",
        },
        {
          wrong: "I am knowing the answer since yesterday.",
          right: "I have known the answer since yesterday.",
          why: "Know adalah Stative Verb yang tidak boleh dibentuk Continuous (-ing).",
        },
      ],
    },
  },
  {
    id: "ex-pos-modals-perfective",
    code: "11",
    domainId: "sentence_concordance",
    title: "Modals, Semi-Modals, Modal Perfect & Polite Requests (Email/Speaking)",
    shortTitle: "Modals & Polite Requests",
    cefrLevel: "B1",
    tone: "c-mauve",
    summary:
      "Kaidah utama Modal + V1 tanpa 'to', larangan Double Modal, perbedaan Used to vs Be used to, deduksi lampau Modal + have + V3, serta permintaan sopan untuk Email & Speaking.",
    focusRule: "Modal + V1 Murni (No 'to', No -s) | Modal + Have + V3",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: ["modul-14-modals-auxiliaries"],
    cheatSheet: {
      coreFormula: [
        "Modal Dasar: can, could, may, might, must, shall, should, will, would + V1 Murni (Bare Infinitive)",
        "Semi-Modal: ought to + V1 | had better + V1 (TANPA 'to') | be able to + V1",
        "Kebiasaan Lampau vs Terbiasa: used to + V1 (dulu biasa) vs be/get used to + V-ing/Noun (sudah terbiasa)",
        "Modal Perfect (Lampau): must have + V3 (pasti sudah) | should have + V3 (seharusnya dulu) | could have + V3 (tadinya bisa)",
      ],
      triggerWords: [
        "must / should / can / might + V1",
        "had better + V1 (tanpa to)",
        "used to + V1 vs be used to + V-ing",
        "must have + V3 / should have + V3",
        "Could you / Would you mind + V-ing (Polite Request)",
      ],
      forbiddenRules: [
        "Hindari menaruh 'to' atau akhiran -s/-ed setelah Modal murni. Tidak baku: 'He must to go', 'She can swims'.",
        "Hindari menumpuk dua Modal sekaligus (Double Modal). Tidak baku: 'will can', 'might must' (ganti jadi 'will be able to').",
        "Hindari menaruh 'to' setelah 'had better'. Tidak baku: 'You had better to leave' (wajib 'You had better leave').",
        "Hindari menulis 'must has V3' atau 'should had V3'. Setelah modal, auxiliary selalu 'have' (bukan has/had).",
      ],
      contrastPairs: [
        {
          wrong: "She will can finish the assignment tonight.",
          right: "She will be able to finish the assignment tonight.",
          why: "Dua modal (will + can) dilarang bertemu langsung; ubah modal kedua menjadi semi-modal 'be able to'.",
        },
        {
          wrong: "You had better to check the engine first.",
          right: "You had better check the engine first.",
          why: "Ungkapan 'had better' berfungsi seperti modal sehingga langsung diikuti V1 murni tanpa 'to'.",
        },
        {
          wrong: "The ground is wet; it must has rained last night.",
          right: "The ground is wet; it must have rained last night.",
          why: "Setelah modal 'must', bentuk auxiliary wajib bentuk dasar 'have', bukan 'has'.",
        },
      ],
    },
  },
  {
    id: "ex-pos-adj-adv-derivative",
    code: "12",
    domainId: "sentence_concordance",
    title: "Participle Adjectives (-ed/-ing), Adverbs Placement & Derivatives",
    shortTitle: "Adj -ed/-ing & Adverbs",
    cefrLevel: "B1",
    tone: "c-mauve",
    summary:
      "Membedakan sifat vs keterangan, Participle Adjective -ed (perasaan dialami) vs -ing (sifat penyebab), posisi Adverb tanpa memisahkan Verb-Object, serta derivasi kata.",
    focusRule: "Linking + Adj | Action + Adv | -ed = Rasa, -ing = Sifat",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: [
      "modul-17-participle-adjectives",
      "modul-19-adverbs-placement",
    ],
    cheatSheet: {
      coreFormula: [
        "Adjective (Kata Sifat): menjelaskan Noun (a careful driver) atau berdiri setelah Linking Verb (feel/seem/smell/become/remain + Adjective)",
        "Adverb (Kata Keterangan): menjelaskan Action Verb (drives carefully), Adjective (extremely cold), atau Adverb lain (very quickly)",
        "Participle Adj: -ed = perasaan yang dialami subjek (I am bored) | -ing = sifat pemicu (The lecture is boring)",
        "Posisi Adverb of Manner: diletakkan setelah Direct Object (speaks English fluently), bukan menyela Verb dan Objek",
      ],
      triggerWords: [
        "Linking: feel, look, smell, taste, sound, seem, remain + Adj",
        "-ed (perasaan subjek) vs -ing (karakteristik penyebab)",
        "-ly (Adverb, KECUALI friendly/costly/lively = Adj)",
        "hard (giat) vs hardly (hampir tidak)",
      ],
      forbiddenRules: [
        "Hindari memakai Adverb (-ly) setelah Linking Verb. Tidak baku: 'The soup tastes deliciously' (wajib 'delicious').",
        "Hindari memakai Adjective untuk menjelaskan Action Verb. Tidak baku: 'He speaks fluent' (wajib 'fluently').",
        "Hindari tertukar 'hard' (keras/giat) dengan 'hardly' (hampir tidak) atau memisahkan Verb dan Direct Object dengan Adverb.",
        "Hindari memakai -ed untuk acara/benda penyebab rasa ('a bored seminar' -> wajib 'a boring seminar').",
      ],
      contrastPairs: [
        {
          wrong: "The freshly brewed coffee smells wonderfully.",
          right: "The freshly brewed coffee smells wonderful.",
          why: "Smell adalah Linking Verb yang menggambarkan sifat subjek (coffee), bukan cara melakukan aksi, jadi wajib Adjective.",
        },
        {
          wrong: "The students felt very boring during the long seminar.",
          right: "The students felt very bored during the long seminar.",
          why: "Students mengalami perasaan bosan (penerima perasaan), sehingga wajib akhiran -ed (bored).",
        },
        {
          wrong: "She studied hardly to pass the scholarship exam.",
          right: "She studied hard to pass the scholarship exam.",
          why: "Hardly bermakna 'hampir tidak'; keterangan 'dengan giat' adalah 'hard'.",
        },
      ],
    },
  },
  {
    id: "ex-sent-comparison-preference",
    code: "13",
    domainId: "sentence_concordance",
    title: "Degrees of Comparison, Proportional (The More...) & Preference",
    shortTitle: "Comparison & Preference",
    cefrLevel: "B1",
    tone: "c-mauve",
    summary:
      "Aturan perbandingan sejajar (that of / those of), larangan Double Comparative, pola The more..., the more..., dan prefer vs would rather.",
    focusRule: "Bandingkan Benda Setara | No Double Comparative",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: ["modul-18-comparative-superlative"],
    cheatSheet: {
      coreFormula: [
        "Equative: as + Adj/Adv dasar + as | The same + Noun + as",
        "Comparative (2 hal): -er / more + than | Superlative (3+ hal): the + -est / most + in/of",
        "Proportional (Makin..., makin...): The + Comparative + S + V, the + Comparative + S + V",
        "Preference: prefer A to B | would rather V1 than V1 | like A better than B",
      ],
      triggerWords: [
        "as ... as / the same ... as",
        "different from (bukan different with)",
        "The more ..., the more ...",
        "that of (tunggal) / those of (jamak)",
        "prefer ... to ... vs would rather ... than ...",
      ],
      forbiddenRules: [
        "Hindari menggabungkan 'more' dengan akhiran '-er' atau 'most' dengan '-est'. Tidak baku: 'more faster', 'most easiest'.",
        "Hindari menulis 'prefer ... than ...'! Pasangan resmi 'prefer' selalu 'to' (prefer tea to coffee).",
        "Hindari memakai Superlative untuk membandingkan DUA benda! Contoh: 'the taller of the two' (bukan tallest).",
        "Hindari membandingkan benda tak setara! Salah: 'The climate of Bandung is cooler than Jakarta' (benar: 'than that of Jakarta').",
      ],
      contrastPairs: [
        {
          wrong: "This new route is much more faster than the old one.",
          right: "This new route is much faster than the old one.",
          why: "Double comparative dilarang; kata sifat satu suku kata cukup memakai -er (faster) tanpa 'more'.",
        },
        {
          wrong: "I prefer reading printed journals than scrolling screens.",
          right: "I prefer reading printed journals to scrolling screens.",
          why: "Kata kerja 'prefer' secara baku berpasangan dengan preposisi 'to', bukan 'than'.",
        },
        {
          wrong: "The population of Tokyo is larger than Singapore.",
          right: "The population of Tokyo is larger than that of Singapore.",
          why: "Yang dibandingkan adalah populasi dengan populasi ('that of Singapore'), bukan populasi dengan negaranya.",
        },
      ],
    },
  },
  {
    id: "ex-b1-conditionals-relatives",
    code: "14",
    domainId: "sentence_concordance",
    title: "Conditionals 0-2 & Defining Relative Clauses (Who/Which/Whose)",
    shortTitle: "Conditionals 0-2 & Relative",
    cefrLevel: "B1",
    tone: "c-mauve",
    summary:
      "Membangun kalimat pengandaian inti (Zero fakta, First prediksi nyata, Second hipotesis) serta menggabungkan ide dengan Defining Relative Clauses (who, which, that, where, whose) tanpa koma dan tanpa pronoun objek ganda.",
    focusRule: "If + V1 -> Will V1 | If + V2/Were -> Would V1 | Defining Tanpa Koma",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: [
      "modul-b1-conditionals-basic",
      "modul-b1-defining-relative-clauses",
    ],
    cheatSheet: {
      coreFormula: [
        "Zero Conditional (fakta ilmiah): If + Present Simple, Present Simple",
        "First Conditional (kemungkinan nyata): If + Present Simple, S + will/can/may + V1",
        "Second Conditional (hipotesis kini): If + Past Simple / WERE, S + would/could + V1",
        "Defining Relative Clauses (tanpa koma): who/that (orang) | which/that (benda) | whose + Noun (milik) | where + S + V (tempat)",
      ],
      triggerWords: [
        "If + V1 -> will + V1 (First)",
        "If + V2 / were -> would + V1 (Second)",
        "unless (= if not) + kalimat positif",
        "who + V / which + V / whose + Noun",
        "where + Subject + Verb",
      ],
      forbiddenRules: [
        "Hindari menaruh 'will' atau 'would' di dalam klausa 'If' ('If it will rain...' -> wajib 'If it rains...').",
        "Hindari menambahkan pronoun objek ganda di akhir relative clause ('the book that I bought it' -> wajib 'the book that I bought').",
        "Hindari memakai 'where' jika langsung diikuti Verb tanpa subjek ('the city where has...' -> wajib 'which/that has...').",
      ],
      contrastPairs: [
        {
          wrong: "If cities will invest in rail, congestion will drop.",
          right: "If cities invest in rail, congestion will drop.",
          why: "Di dalam klausa syarat 'If' pada First Conditional, kata 'will' dilarang; gunakan Present Simple ('invest').",
        },
        {
          wrong: "The scholarship that she won it covers full tuition.",
          right: "The scholarship that she won covers full tuition.",
          why: "Kata 'that' sudah mewakili objek dari 'won', sehingga menyisipkan 'it' menciptakan pronoun objek ganda.",
        },
        {
          wrong: "I know a quiet cafe where serves specialty tea.",
          right: "I know a quiet cafe that serves specialty tea.",
          why: "Karena langsung diikuti kata kerja 'serves' tanpa subjek baru, posisinya subjek benda ('that/which'), bukan 'where'.",
        },
      ],
    },
  },
  {
    id: "ex-adv-passive-causative",
    code: "15",
    domainId: "sentence_concordance",
    title: "Passive Voice & Deskripsi Proses Akademik (IELTS Task 1)",
    shortTitle: "Passive Voice (B1)",
    cefrLevel: "B1",
    tone: "c-mauve",
    summary:
      "Rumus wajib Be + V3 di berbagai tenses, Process Passive untuk laporan proses IELTS Task 1, Modal Passive, serta larangan memasifkan kata kerja intransitif (happen/occur/exist).",
    focusRule: "Passive = Be + V3 | Intransitif Hindari Pasif",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: ["modul-29-passive-voice"],
    cheatSheet: {
      coreFormula: [
        "Passive Inti: Be (am/is/are/was/were/be/been/being) + V3 (Past Participle)",
        "Process Passive (IELTS Task 1): First, the beans are washed, then they are dried and roasted (Present Simple Passive)",
        "Continuous Passive: am/is/are/was/were + being + V3 | Modal Passive: Modal + be + V3",
        "Impersonal Passive Akademik: It is widely believed that... / The policy is expected to...",
      ],
      triggerWords: [
        "by [pelaku] -> cek Passive (Be + V3)",
        "First / Next / Finally + [Benda] + is/are + V3 (Proses Task 1)",
        "must/should/can + be + V3",
        "happen / occur / arrive / exist / consist (Intransitif: hindari pasif)",
      ],
      forbiddenRules: [
        "Hindari memasifkan Intransitive Verb (happen, occur, arrive, appear, die, consist, belong). Tidak baku: 'The accident was happened'.",
        "Hindari menghilangkan 'be' pada kalimat pasif ('The data analyzed yesterday' -> wajib 'The data was analyzed yesterday').",
        "Hindari memakai V1 atau V-ing setelah 'be' untuk makna pasif ('must be anonymize' -> wajib 'must be anonymized').",
      ],
      contrastPairs: [
        {
          wrong: "The earthquake was happened before dawn.",
          right: "The earthquake happened before dawn.",
          why: "Happen adalah kata kerja intransitif (tidak butuh objek), sehingga mustahil dibuat menjadi bentuk pasif.",
        },
        {
          wrong: "Next, the harvested cocoa beans are dry in the sun.",
          right: "Next, the harvested cocoa beans are dried in the sun.",
          why: "Kalimat proses pasif mewajibkan Be + V3 ('are dried'), bukan V1 ('dry').",
        },
        {
          wrong: "All records must been anonymized before publication.",
          right: "All records must be anonymized before publication.",
          why: "Setelah modal 'must', kata kerja bantu pasif selalu bentuk dasar 'be', bukan 'been'.",
        },
      ],
    },
  },

  // =========================================================================
  // DOMAIN 4: FASE 4 UPPER-INTERMEDIATE B2 (TOPIK 16-21 | M32-M41)
  // =========================================================================
  {
    id: "ex-b2-advanced-aspects",
    code: "16",
    domainId: "tenses_timeline",
    title: "Aspek Lanjutan: Past Perfect, Perfect Continuous, Future Perfect & Sequence",
    shortTitle: "Aspek Tense Lanjutan",
    cefrLevel: "B2",
    tone: "c-graphite",
    summary:
      "Kronologi dua peristiwa lampau (had + V3), penekanan durasi proses (have/had been + V-ing), target selesai sebelum batas depan (by + future -> will have + V3), dan Sequence of Tenses.",
    focusRule: "Lebih Dulu = Had V3 | By + Future = Will Have V3",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: ["modul-b2-perfect-continuous-future-perfect"],
    cheatSheet: {
      coreFormula: [
        "Past Perfect (Kejadian 1 sebelum Kejadian 2 lampau): S + had + V3 + before/by the time + S + V2",
        "Past Perfect Continuous (Durasi sebelum titik lampau): S + had been + V-ing + for [durasi] + before + S + V2",
        "Future Perfect (Rampung sebelum batas waktu depan): By [tahun/bulan depan], S + will have + V3",
        "Future Perfect Continuous: By [waktu depan], S + will have been + V-ing + for [durasi]",
      ],
      triggerWords: [
        "by the time + V2 -> had + V3",
        "before + V2 + for [durasi] -> had been + V-ing",
        "by 2030 / by next June -> will have + V3",
        "by next year ... for 10 years -> will have been + V-ing",
      ],
      forbiddenRules: [
        "Hindari memakai Present Perfect ('has/have + V3') ketika kalimat berjangkar pada titik lampau ('By the time they arrived', 'Before she moved').",
        "Hindari memakai Past Perfect untuk satu kejadian lampau tunggal tanpa kejadian pembanding kedua.",
        "Hindari memakai 'will + V1' biasa saat ada penanda target rampung 'By + waktu depan' (wajib 'will have + V3').",
      ],
      contrastPairs: [
        {
          wrong: "By the time the rescue team arrived, the flood has already destroyed the bridge.",
          right: "By the time the rescue team arrived, the flood had already destroyed the bridge.",
          why: "Titik jangkarnya lampau ('arrived'), sehingga kejadian lebih dulu wajib Past Perfect ('had destroyed').",
        },
        {
          wrong: "Before she moved to Sydney, she has been teaching for five years.",
          right: "Before she moved to Sydney, she had been teaching for five years.",
          why: "Durasi itu berakhir di titik lampau ('moved'), sehingga wajib Past Perfect Continuous ('had been teaching').",
        },
        {
          wrong: "By 2030, the city will finish the flood barrier.",
          right: "By 2030, the city will have finished the flood barrier.",
          why: "Penanda batas waktu depan 'By 2030' menuntut Future Perfect ('will have finished').",
        },
      ],
    },
  },
  {
    id: "ex-sent-svo-patterns",
    code: "17",
    domainId: "tenses_timeline",
    title: "Clause Anatomy, 5 Sentence Patterns & Anti-Fragment/Run-On",
    shortTitle: "Pola S-V-O & Anti-Fragment",
    cefrLevel: "B2",
    tone: "c-graphite",
    summary:
      "Membaca kerangka kalimat (1 Subject + 1 Finite Verb) dan 5 pola dasar S-V-O-C untuk mencegah Fragment (hilang verb), Double Subject, dan Comma Splice.",
    focusRule: "1 Klausa = 1 Subject + 1 Finite Verb",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: [
      "modul-22-clause-anatomy",
      "modul-23-five-sentence-patterns",
      "modul-25-sentence-errors-elimination",
    ],
    cheatSheet: {
      coreFormula: [
        "Hukum 1 Klausa Independen: Minimal 1 Subject + 1 Finite Verb (kata kerja ber-tense, bukan V-ing telanjang atau to-V1)",
        "Hukum N Klausa: Jumlah Konjungsi yang dibutuhkan selalu (Jumlah Klausa - 1)",
        "5 Pola Dasar: S-V | S-V-O | S-V-C | S-V-IO-DO | S-V-O-OC (make/consider/keep + O + Adj/Noun)",
      ],
      triggerWords: [
        "FANBOYS (for, and, nor, but, or, yet, so) dengan koma",
        "Titik koma (;) + however/therefore/moreover + koma",
        "Object of Preposition (in/of/with/by + Noun) BUKAN Subject",
      ],
      forbiddenRules: [
        "Hindari menggabungkan dua kalimat lengkap hanya dengan koma (Comma Splice). Tidak baku: 'He studied hard, he passed.'",
        "Hindari menganggap 'however / therefore / moreover' sebagai konjungsi pemersatu koma. Wajib titik (.) atau titik koma (;) sebelumnya.",
        "Hindari membuat Double Subject. Tidak baku: 'The manager who spoke earlier he approved the budget.'",
        "Hindari menjadikan V-ing tanpa To Be sebagai Finite Verb utama. Tidak baku: 'The researcher analyzing the samples.'",
      ],
      contrastPairs: [
        {
          wrong: "The deadline was tight, however, the team delivered early.",
          right: "The deadline was tight; however, the team delivered early.",
          why: "However adalah conjunctive adverb, bukan FANBOYS, sehingga membutuhkan titik koma (;) atau titik (.) di depannya.",
        },
        {
          wrong: "The professor who teaches linguistics he won an award.",
          right: "The professor who teaches linguistics won an award.",
          why: "Subjek 'The professor' sudah ada; menambahkan 'he' menciptakan kesalahan Double Subject.",
        },
        {
          wrong: "The solar panels installed on the roof generating electricity.",
          right: "The solar panels installed on the roof generate electricity.",
          why: "Generating (V-ing tanpa be) tidak bisa menjadi Finite Verb utama kalimat.",
        },
      ],
    },
  },
  {
    id: "ex-sent-concordance-sva",
    code: "18",
    domainId: "tenses_timeline",
    title: "Subject-Verb Agreement Lanjutan (Intervening Phrases & Proximity)",
    shortTitle: "Subject-Verb Agreement",
    cefrLevel: "B2",
    tone: "c-graphite",
    summary:
      "Menemukan inti subjek di balik frasa preposisi penyela, A number of vs The number of, Neither/Nor proximity, serta Gerund Subject.",
    focusRule: "Coret Frasa Preposisi -> Cek Subjek Inti",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: ["modul-24-subject-verb-agreement-advanced"],
    cheatSheet: {
      coreFormula: [
        "Frasa Penyela (of / with / along with / together with / as well as / accompanied by + Noun) DIABAIKAN; verb ikut Subjek PERTAMA",
        "The number of + Plural Noun + VERB TUNGGAL | A number of + Plural Noun + VERB JAMAK",
        "Either A or B / Neither A nor B / Not only A but also B -> Verb ikut subjek TERDEKAT (B)",
        "Each / Every / Everyone / Somebody / Nothing / Neither of / One of + Plural Noun -> SELALU VERB TUNGGAL",
      ],
      triggerWords: [
        "along with / as well as / together with -> ikut S1",
        "The number of -> Singular | A number of -> Plural",
        "Each / Every / One of the + Plural -> Singular",
        "Neither A nor B -> ikut B",
        "Gerund Subject (Reading books) -> Singular",
      ],
      forbiddenRules: [
        "Hindari mengikuti kata benda tepat di sebelah kiri Verb jika kata itu berada di dalam frasa 'of / in / with / as well as'!",
        "Hindari memakai Verb jamak untuk 'Each / Every / One of the students'. Tidak baku: 'One of my friends are here.'",
        "Hindari tertukar 'The number of' (jumlahnya = tunggal) dengan 'A number of' (sejumlah/banyak = jamak).",
      ],
      contrastPairs: [
        {
          wrong: "The quality of these imported fabrics are impressive.",
          right: "The quality of these imported fabrics is impressive.",
          why: "Coret frasa preposisi 'of these imported fabrics'; inti subjek adalah 'The quality' (tunggal -> is).",
        },
        {
          wrong: "The CEO, along with her advisors, have arrived.",
          right: "The CEO, along with her advisors, has arrived.",
          why: "Ungkapan 'along with...' tidak menjadikan subjek jamak; verb mengikuti 'The CEO' (tunggal -> has).",
        },
        {
          wrong: "The number of scholarship applicants have doubled this year.",
          right: "The number of scholarship applicants has doubled this year.",
          why: "'The number of' merujuk pada satu angka statistik (tunggal), sehingga wajib diikuti 'has'.",
        },
      ],
    },
  },
  {
    id: "ex-pos-preposition-conjunction",
    code: "19",
    domainId: "tenses_timeline",
    title: "Dependent Prepositions, FANBOYS & Academic Transitions",
    shortTitle: "Prep & Transisi (B2)",
    cefrLevel: "B2",
    tone: "c-graphite",
    summary:
      "Kaidah krusial IELTS & TOEFL: pasangan preposisi terikat (concerned about, capable of, discuss tanpa about) serta pembeda Preposisi (+ Frasa) vs Konjungsi (+ S + V) dan Transisi.",
    focusRule: "Preposisi + Noun/V-ing | Konjungsi + S + V",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: [
      "modul-21-dependent-prepositions",
      "modul-31-conjunctions-transitions",
    ],
    cheatSheet: {
      coreFormula: [
        "PREPOSISI + Noun Phrase / V-ing (TIDAK BOLEH ada S+V): Despite, In spite of, Because of, Due to, Owing to, During",
        "KONJUNGSI + Klausa Lengkap (WAJIB S + V): Although, Even though, Though, Because, Since, While, Whereas",
        "Dependent Prepositions tetap: concerned about, capable of, rely on, attribute A to B | Tanpa preposisi: discuss, emphasize, enter, reach",
      ],
      triggerWords: [
        "Despite / In spite of + Noun/V-ing",
        "Although / Even though + S + V",
        "Because of / Due to + Noun/V-ing",
        "Because / Since + S + V",
        "During + Noun vs While + S + V",
      ],
      forbiddenRules: [
        "Hindari menulis 'Despite of'. Yang sah hanya 'Despite' (tanpa of) atau 'In spite of'.",
        "Hindari menaruh S + V langsung setelah Despite / Because of / Due to / During!",
        "Hindari menaruh 'Although ... but ...' atau 'Because ... so ...' dalam satu kalimat! Cukup SATU konjungsi per dua klausa.",
        "Hindari menaruh preposisi setelah 'discuss', 'enter', 'reach', 'marry'. Tidak baku: 'discuss about', 'enter into the room'.",
      ],
      contrastPairs: [
        {
          wrong: "Despite of the heavy traffic, we arrived on time.",
          right: "Despite the heavy traffic, we arrived on time.",
          why: "Despite tidak pernah boleh diikuti 'of'; gunakan 'Despite + Noun' atau 'In spite of + Noun'.",
        },
        {
          wrong: "Although she was exhausted, but she completed the essay.",
          right: "Although she was exhausted, she completed the essay.",
          why: "Dalam satu kalimat dua klausa, cukup gunakan satu konjungsi; 'although' dan 'but' tidak boleh muncul bersamaan.",
        },
        {
          wrong: "The match was delayed because of it rained heavily.",
          right: "The match was delayed because it rained heavily.",
          why: "'it rained heavily' adalah klausa (S + V), sehingga wajib memakai konjungsi 'because', bukan preposisi 'because of'.",
        },
      ],
    },
  },
  {
    id: "ex-sent-parallel-elliptical",
    code: "20",
    domainId: "tenses_timeline",
    title: "Parallelism Akademik, Ellipsis & Discourse Cohesion (Theme-Rheme)",
    shortTitle: "Parallel & Cohesion",
    cefrLevel: "B2",
    tone: "c-graphite",
    summary:
      "Menjaga kesejajaran kelas kata & pasangan correlative (Not only...but also, Both...and), elipsis, serta kohesi wacana esai (Theme-Rheme, this/such + summary noun, substitusi do so/the former).",
    focusRule: "Kiri = Kanan (Parallel) | Given-to-New & This + Summary Noun",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: [
      "modul-c1-parallelism-syntax",
      "modul-b2-discourse-cohesion",
    ],
    cheatSheet: {
      coreFormula: [
        "Parallelism: A, B, and C wajib sejenis (Noun-Noun-Noun, V-ing-V-ing-V-ing, Adj-Adj-Adj, atau Clause-Clause)",
        "Paired Conjunctions Mutlak: Both A and B | Either A or B | Neither A nor B | Not only A but also B",
        "Discourse Cohesion: buka kalimat baru dengan Given Info (Theme) -> lanjut New Info (Rheme); gunakan 'This/Such + Summary Noun' agar rujukan jernih",
        "Substitusi Akademik: 'do so' menggantikan frasa verba, 'the former / the latter' merujuk dua entitas secara presisi",
      ],
      triggerWords: [
        "both ... and / either ... or / neither ... nor",
        "not only ... but also ...",
        "this trend / such measures (Summary Noun)",
        "do so / the former ... the latter",
        "and so does / and neither did",
      ],
      forbiddenRules: [
        "Hindari menukar pasangan Correlative Conjunction ('both ... or', 'neither ... or', 'not only ... and also').",
        "Hindari mencampur kelas kata dalam satu daftar ('clear, concise, and efficiency' -> wajib 'efficient').",
        "Hindari memakai 'This' telanjang yang ambigu di awal kalimat akademik; pasangkan dengan kata benda ringkas ('This shift', 'Such measures').",
        "Hindari memakai auxiliary negatif setelah 'neither' ('neither didn't' -> wajib 'neither did').",
      ],
      contrastPairs: [
        {
          wrong: "The candidate is neither fluent in French or experienced in law.",
          right: "The candidate is neither fluent in French nor experienced in law.",
          why: "Pasangan baku 'neither' selalu 'nor', tidak pernah boleh dipasangkan dengan 'or'.",
        },
        {
          wrong: "Good essays require planning, drafting, and to revise carefully.",
          right: "Good essays require planning, drafting, and revising carefully.",
          why: "Deretan paralel diawali Gerund (planning, drafting), sehingga unsur ketiga wajib Gerund (revising).",
        },
        {
          wrong: "Tuition rose while wages stayed flat. This worried parents.",
          right: "Tuition rose while wages stayed flat. This widening gap worried parents.",
          why: "Menambahkan summary noun ('This widening gap') menghilangkan ambiguitas rujukan 'this' dan menaikkan skor Coherence & Cohesion.",
        },
      ],
    },
  },
  {
    id: "ex-b2-academic-attribution",
    code: "21",
    domainId: "tenses_timeline",
    title: "Academic Attribution, Reporting Verbs & Indirect Questions",
    shortTitle: "Attribution & Indirect Q",
    cefrLevel: "B2",
    tone: "c-graphite",
    summary:
      "Memilih verba pelaporan akademik sesuai sikap penulis (argue, demonstrate, claim, contend), aturan backshift praktis (kapan mundur vs tetap Present), dan pertanyaan tidak langsung (ask whether/if/what + S + V).",
    focusRule: "Indirect Q: Connector + S + V | Fakta Umum Tetap Present",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: ["modul-b1-reported-speech"],
    cheatSheet: {
      coreFormula: [
        "Reporting Verbs Akademik: neutral (state, note, report) | bukti kuat (demonstrate, confirm) | argumen/skeptis (argue, contend, claim)",
        "Backshift Praktis: laporan lampau (said/reported that) umumnya mundur 1 tense (is -> was, will -> would), KECUALI fakta ilmiah/temuan yang masih berlaku (tetap Present)",
        "Indirect Yes/No Question: ask / wonder / confirm + WHETHER / IF + Subject + Verb (tanpa do/does/did dan tanpa inversi)",
        "Say vs Tell: say (that) + clause (atau say to someone) | tell + SOMEONE + (that) + clause",
      ],
      triggerWords: [
        "confirm whether / ask if + S + V",
        "demonstrate / contend / maintain that",
        "tell + person + that vs say + that",
        "advise / urge + person + to V1",
      ],
      forbiddenRules: [
        "Hindari membalik Aux + Subject di dalam pertanyaan tidak langsung ('asked whether did the lab open' -> wajib 'whether the lab opened').",
        "Hindari memakai 'tell' tanpa objek orang ('The report told that...' -> wajib 'stated/said that...').",
        "Hindari memakai 'that' tepat setelah 'ask/wonder' untuk pertanyaan Yes/No ('asked that I could join' -> wajib 'whether/if').",
      ],
      contrastPairs: [
        {
          wrong: "Could you confirm whether does the workshop include study materials?",
          right: "Could you confirm whether the workshop includes study materials?",
          why: "Indirect question memakai urutan pernyataan (Subject + Verb) tanpa operator 'does'.",
        },
        {
          wrong: "The researchers told that air quality improved significantly.",
          right: "The researchers reported that air quality improved significantly.",
          why: "'Tell' wajib diikuti objek orang ('told the committee that...'); tanpa objek orang gunakan 'reported/stated/said'.",
        },
        {
          wrong: "She asked me where was the registration office located.",
          right: "She asked me where the registration office was located.",
          why: "Dalam reported question, kata kerja 'was' berada setelah subjek ('the registration office was').",
        },
      ],
    },
  },

  // =========================================================================
  // DOMAIN 5: FASE 5 ADVANCED & ACADEMIC C1 (TOPIK 22-25 | M42-M48*)
  // =========================================================================
  {
    id: "ex-adv-conditionals-wish",
    code: "22",
    domainId: "advanced_syntax",
    title: "Advanced Conditionals (Third, Mixed, Inverted If) & Wish/If Only",
    shortTitle: "Conditionals C1 & Wish",
    cefrLevel: "C1",
    tone: "c-crimson",
    summary:
      "Pasangan mutlak Conditional Tipe 3 & Mixed, inversi formal tanpa 'If' (Should/Were/Had), alternatif 'If' akademis (provided that/unless/otherwise), serta Wish & As if.",
    focusRule: "Tipe 3: Had V3 <-> Would Have V3 | Inversi Tanpa 'If'",
    defaultQuestionCount: 10,
    recommendedMinutes: 10,
    curriculumModuleIds: ["modul-30-conditionals-logic"],
    cheatSheet: {
      coreFormula: [
        "Type 3 (Penyesalan LAMPAU): If + had + V3, S + would/could + have + V3  |  Inversi: Had + S + V3, ...",
        "Mixed Conditional (Sebab Lampau -> Akibat Kini): If + had + V3, S + would + V1 / would be V-ing (now)",
        "Inversi Formal Lain: Should + S + V1 (Type 1) | Were + S + to V1 (Type 2)",
        "Wish / If Only / As though: harap sekarang -> V2 / were | sesal lampau -> had + V3",
      ],
      triggerWords: [
        "If ... were -> would + V1",
        "If ... had V3 -> would have + V3",
        "Had + S + V3 (tanpa If)",
        "Were + S + to V1 (tanpa If)",
        "I wish / If only / as if / as though",
      ],
      forbiddenRules: [
        "Hindari menaruh 'would' di dalam klausa 'If'. Tidak baku: 'If I would have time, I would go.'",
        "Hindari memakai 'was' pada Conditional Type 2 / Wish formal! Selalu pakai 'were' (If I were, If she were).",
        "Hindari menaruh 'If' sekaligus melakukan inversi. Tidak baku: 'If had he known...' (pilih 'If he had known' ATAU 'Had he known').",
        "Hindari memakai Present Tense setelah 'I wish'. Tidak baku: 'I wish I can fly' (wajib 'could fly').",
      ],
      contrastPairs: [
        {
          wrong: "If she would have studied harder, she would have passed.",
          right: "If she had studied harder, she would have passed.",
          why: "Klausa 'If' pada Type 3 wajib memakai Past Perfect (had + V3) dan tidak boleh mengandung 'would'.",
        },
        {
          wrong: "If had the team tested the sensor, the failure would not have occurred.",
          right: "Had the team tested the sensor, the failure would not have occurred.",
          why: "Ketika menginversi Conditional Type 3 ('Had + S + V3'), kata 'If' wajib dihilangkan.",
        },
        {
          wrong: "I wish I am taller so I could reach the top shelf.",
          right: "I wish I were taller so I could reach the top shelf.",
          why: "Pengandaian saat ini setelah 'wish' mundur ke Past Subjunctive 'were' untuk semua subjek.",
        },
      ],
    },
  },
  {
    id: "ex-adv-clauses-appositive",
    code: "23",
    domainId: "advanced_syntax",
    title: "Non-Defining/Reduced Relatives, Noun Clauses & Appositives",
    shortTitle: "Clauses & Appositive",
    cefrLevel: "C1",
    tone: "c-crimson",
    summary:
      "Membedakan who/whom/whose/which, larangan 'that' setelah koma, pied-piping (to whom, at which), Noun Clause sebagai Subjek tunggal, dan Appositive tanpa verb.",
    focusRule: "No 'That' After Comma | Prep + Whom/Which | Noun Clause = Tunggal",
    defaultQuestionCount: 10,
    recommendedMinutes: 10,
    curriculumModuleIds: [
      "modul-32-relative-clauses",
      "modul-33-noun-clauses-embedded-questions",
    ],
    cheatSheet: {
      coreFormula: [
        "Non-Defining Clause (diapit koma): HANYA boleh pakai 'who' atau 'which' (tidak boleh pakai 'that')",
        "Pied-Piping Formal: Preposition + WHOM (orang) atau WHICH (benda): 'to whom', 'at which', 'several of whom'",
        "Appositive (penjelas benda diapit koma): Subject, [Noun Phrase tanpa Verb], Verb utama",
        "Noun Clause sebagai Subjek: [That / What / Whether + S + V] + VERB TUNGGAL",
      ],
      triggerWords: [
        ", which ... (setelah koma wajib which)",
        "to whom / in which / at which",
        "whose + Noun",
        "What + S + V + IS (singular)",
        "Whether + S + V + depends (singular)",
      ],
      forbiddenRules: [
        "Hindari memakai 'that' setelah koma (Non-Defining) atau setelah preposisi. Tidak baku: ', that is located...', 'in that' (relative).",
        "Hindari memakai 'what' setelah kata benda sebagai relative pronoun. Tidak baku: 'The book what I bought' (wajib 'that/which').",
        "Hindari menyelipkan 'is/was' di dalam Appositive tanpa relative pronoun. Tidak baku: 'Jakarta, is the capital, has...'",
        "Hindari memakai urutan tanya (Aux + S) dalam Noun Clause. Tidak baku: 'I wonder why did she resign.'",
      ],
      contrastPairs: [
        {
          wrong: "The Pacific Ocean, that covers one-third of Earth, is warming rapidly.",
          right: "The Pacific Ocean, which covers one-third of Earth, is warming rapidly.",
          why: "Setelah tanda koma (Non-Defining Adjective Clause), 'that' dilarang keras; wajib memakai 'which'.",
        },
        {
          wrong: "Dr. Hana, she is a leading neurologist, published the findings.",
          right: "Dr. Hana, a leading neurologist, published the findings.",
          why: "Appositive cukup berupa Noun Phrase ('a leading neurologist') tanpa mengulang subjek dan verb.",
        },
        {
          wrong: "Everything what he predicted came true.",
          right: "Everything that he predicted came true.",
          why: "'What' sudah mengandung arti 'the thing that', sehingga tidak boleh diletakkan setelah antecedent 'Everything'.",
        },
      ],
    },
  },
  {
    id: "ex-adv-participle-reduction",
    code: "24",
    domainId: "advanced_syntax",
    title: "Participle Clauses, Nominalization, Hedging & Absolute Structures",
    shortTitle: "Participle & Absolute",
    cefrLevel: "C1",
    tone: "c-crimson",
    summary:
      "Meringkas klausa menjadi V-ing (aktif) atau V3 (pasif), eliminasi Dangling Modifier, Nominative/With-Absolutes (M48*), serta Academic Nominalization & Hedging.",
    focusRule: "Aktif -> V-ing | Pasif -> V3 | Absolute: Noun + Participle",
    defaultQuestionCount: 10,
    recommendedMinutes: 10,
    curriculumModuleIds: [
      "modul-35-participle-clauses-register-mastery",
      "modul-c1-absolute-register",
    ],
    cheatSheet: {
      coreFormula: [
        "Reduksi Aktif: [Who/Which + Verb Aktif] -> V-ing | Reduksi Pasif: [Who/Which + Be + V3] -> V3",
        "Perfect Participle (aksi terjadi lebih dulu): Having + V3 (aktif) | Having been + V3 (pasif)",
        "Hukum Anti-Dangling Modifier: Subjek tepat setelah koma WAJIB menjadi pelaku/penerima aksi Participle di depan",
        "Absolute Structure (Subjek berbeda tanpa konjungsi): [Noun + V-ing/V3/Adj], Independent Clause | With + Noun + V-ing/V3",
      ],
      triggerWords: [
        "V-ing ..., Subject (pelaku aktif)",
        "V3 ..., Subject (penerima pasif)",
        "Having + V3 ..., Subject",
        "The weather being... / All factors considered, ...",
        "With + Noun + V-ing / V3",
      ],
      forbiddenRules: [
        "Hindari membiarkan subjek setelah koma tidak cocok dengan Participle di awal (Dangling Modifier).",
        "Hindari memakai Finite Verb ('was/were/is') di dalam Absolute Structure tanpa konjungsi (Comma Splice).",
        "Hindari memakai V-ing untuk makna pasif atau V3 untuk makna aktif! Salah: 'The letter writing by him' (wajib 'written').",
      ],
      contrastPairs: [
        {
          wrong: "Walking through the museum, the ancient sculptures amazed us.",
          right: "Walking through the museum, we were amazed by the ancient sculptures.",
          why: "Patung tidak bisa berjalan! Pelaku 'Walking' adalah 'we', sehingga 'we' wajib menjadi subjek setelah koma.",
        },
        {
          wrong: "The proposals submitting after midnight will not be reviewed.",
          right: "The proposals submitted after midnight will not be reviewed.",
          why: "Proposal diserahkan (makna pasif), sehingga reduksi yang benar adalah Past Participle 'submitted'.",
        },
        {
          wrong: "The data was verified, the editors cleared the paper for press.",
          right: "The data verified, the editors cleared the paper for press.",
          why: "Dua klausa dengan Finite Verb hanya dipisahkan koma adalah Comma Splice; ubah klausa pertama menjadi Absolute Structure (Noun + V3).",
        },
      ],
    },
  },
  {
    id: "ex-adv-subjunctive-inversion",
    code: "25",
    domainId: "advanced_syntax",
    title: "Pengayaan C1: Subjunctive, Inversion, Causatives & Cleft Sentences",
    shortTitle: "Subjunctive, Inversi & Cleft",
    cefrLevel: "C1*",
    tone: "c-crimson",
    summary:
      "Pengayaan sintaksis retoris C1 (M46*-M47*): Mandative Subjunctive (suggest that S + V1), Negative Inversion, Causative Aktif/Pasif (have/get/make), dan Cleft Sentences.",
    focusRule: "Subjunctive: that S + V1/Be | Negatif Awal: Aux + S + V | Get + Orang + to V1",
    defaultQuestionCount: 10,
    recommendedMinutes: 10,
    curriculumModuleIds: [
      "modul-34-subjunctive-and-inversion",
      "modul-c1-causatives-clefts",
    ],
    cheatSheet: {
      coreFormula: [
        "Mandative Subjunctive: [suggest/recommend/insist/demand/essential/imperative] + that + S + V1 MURNI / BE / NOT V1",
        "Negative Inversion (Awal Kalimat): [Never / Rarely / Seldom / Little / Not only / Only after / Not until] + AUXILIARY + S + Verb",
        "Causative: have/make/let + Person + V1 | get + Person + TO V1 | be made + TO V1 | have/get + Thing + V3",
        "Cleft Sentences: It is/was [fokus] that/who ... (It-Cleft) | What [S + V] is/was [fokus] (Wh-Cleft)",
      ],
      triggerWords: [
        "recommend / insist / demand / imperative + that + S + V1/be",
        "Not only / Rarely / Little / Only after + Aux + S + V",
        "No sooner had ... than | Hardly had ... when",
        "get + Person + to V1 | be made + to V1",
        "It was ... that / What matters most is ...",
      ],
      forbiddenRules: [
        "Hindari menambahkan -s, -ed, atau am/is/are pada kata kerja Subjunctive ('vital that he submits' -> wajib 'submit').",
        "Hindari memakai 'don't/doesn't' untuk negasi Subjunctive! Cukup 'not + V1' ('recommended that she not sign').",
        "Hindari lupa membalik Aux + S saat kata negatif (Never, Rarely, Not only, Only after) ditaruh di awal kalimat!",
        "Hindari lupa partikel 'to' pada 'get + Person + to V1' atau bentuk pasif 'be made + to V1'.",
      ],
      contrastPairs: [
        {
          wrong: "The committee demanded that the applicant submits all transcripts.",
          right: "The committee demanded that the applicant submit all transcripts.",
          why: "Subjunctive setelah 'demanded that' menuntut Bare Infinitive (V1 murni tanpa -s) meskipun subjeknya tunggal.",
        },
        {
          wrong: "Rarely the researchers have observed such rapid glacial melt.",
          right: "Rarely have the researchers observed such rapid glacial melt.",
          why: "Adverb negatif 'Rarely' di awal kalimat mewajibkan inversi: Auxiliary ('have') mendahului Subject.",
        },
        {
          wrong: "The interns were made attend the extra briefing.",
          right: "The interns were made to attend the extra briefing.",
          why: "Bentuk pasif dari causative 'make' ('be made') wajib mengembalikan partikel 'to' ('to attend').",
        },
      ],
    },
  },

  // =========================================================================
  // DOMAIN 6: LAB UJIAN IELTS & TOEFL (TOPIK 26-28)
  // =========================================================================
  {
    id: "ex-exam-ielts-grammar-lexis",
    code: "26",
    domainId: "exam_structure",
    title: "IELTS Band 7.5 - 8.5: Complex Grammar, Hedging & Collocations",
    shortTitle: "IELTS Grammar & Lexis",
    cefrLevel: "Band 7.5-8.5",
    tone: "c-dune",
    summary:
      "Meningkatkan skor Grammatical Range & Lexical Resource IELTS: akurasi kolokasi akademis, hedging objektif, preposisi tren Task 1, kohesi, dan klausa kompleks.",
    focusRule: "Academic Collocation + Complex Clause + Objective Hedging",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: [
      "modul-29-passive-voice",
      "modul-21-dependent-prepositions",
      "modul-b2-discourse-cohesion",
      "modul-35-participle-clauses-register-mastery",
    ],
    cheatSheet: {
      coreFormula: [
        "Academic Collocations Wajib: conduct/carry out research (bukan do a research), pose a threat, mitigate the impact, play a pivotal role in",
        "Hedging Akademis (IELTS Task 2): tends to, appears to, is widely regarded as, may partially account for (hindari generalisasi mutlak)",
        "Task 1 Trend Grammar: experienced a sharp rise IN (Noun) vs rose sharply BY (selisih) / TO (angka akhir) | an increase OF (selisih)",
      ],
      triggerWords: [
        "conduct research / play a pivotal role in",
        "rise by 15% (selisih) vs rise to 60% (angka akhir)",
        "account for / constitute / comprise (tanpa 'of')",
        "whereas / while (kontras data Task 1)",
        "in that + S + V (alasan C1)",
      ],
      forbiddenRules: [
        "Hindari menulis 'comprise of' pada bentuk aktif. Gunakan 'comprise [parts]' atau 'consist of [parts]'.",
        "Hindari memakai 'a research' atau 'make a research'! Research adalah uncountable; gunakan 'conduct research'.",
        "Hindari menaruh 'Despite' diikuti klausa atau salah preposisi selisih ('increased to 10%' untuk margin -> wajib 'increased by 10%').",
      ],
      contrastPairs: [
        {
          wrong: "The survey comprises of five demographic categories.",
          right: "The survey comprises five demographic categories.",
          why: "Kata kerja aktif 'comprise' berarti 'terdiri atas', sehingga tidak boleh diikuti preposisi 'of'.",
        },
        {
          wrong: "Carbon emissions rose from 40% to 55%, increasing to 15%.",
          right: "Carbon emissions rose from 40% to 55%, increasing by 15%.",
          why: "Untuk menyatakan besar selisih kenaikan (margin), wajib memakai 'by', sedangkan 'to' untuk angka tujuan akhir.",
        },
      ],
    },
  },
  {
    id: "ex-exam-toefl-incomplete",
    code: "27",
    domainId: "exam_structure",
    title: "TOEFL Academic Sentence Building & Incomplete Sentences (5-Second Scan)",
    shortTitle: "TOEFL Sentence Building",
    cefrLevel: "TOEFL B2-C1",
    tone: "c-mauve",
    summary:
      "Latihan cepat memindai Subject, Finite Verb, Connector, Appositive, Parallelism, dan Inversion untuk presisi sintaksis TOEFL (B2-C1).",
    focusRule: "Cek S + V Utama dulu -> Cek Jumlah Connector",
    defaultQuestionCount: 10,
    recommendedMinutes: 8,
    curriculumModuleIds: [
      "modul-22-clause-anatomy",
      "modul-24-subject-verb-agreement-advanced",
      "modul-c1-parallelism-syntax",
      "modul-32-relative-clauses",
    ],
    cheatSheet: {
      coreFormula: [
        "Langkah 1 (2 detik): Cari Subject utama dan Finite Verb utama. Coret frasa preposisi (in/of/on/at/with/by + Noun) dan Appositive di antara koma.",
        "Langkah 2 (2 detik): Hitung jumlah klausa. Jika ada 2 pasang S+V, WAJIB ada tepat 1 Connector.",
        "Langkah 3 (1 detik): Cek apakah awal kalimat berupa Kata Negatif / So+Adj / Place Phrase -> bila ya, pilih pola Inversi (Aux + S).",
      ],
      triggerWords: [
        "___, a renowned physicist, published...",
        "Only after ... + Aux + S",
        "Not until ... + Aux + S",
        "Subject + [prepositional phrase] + Verb",
        "Connector + S + V, S + V",
      ],
      forbiddenRules: [
        "Hindari memilih opsi yang menambah Subject kedua (Double Subject) ketika Subject sudah ada di soal!",
        "Hindari memilih opsi ber-Connector jika kalimat hanya punya 1 klausa!",
        "Hindari mengira V-ing tanpa 'be' atau V3 reduksi sebagai Finite Verb utama kalimat.",
      ],
      contrastPairs: [
        {
          wrong: "Located in Central Java, Borobudur it attracts millions of visitors.",
          right: "Located in Central Java, Borobudur attracts millions of visitors.",
          why: "Subjek 'Borobudur' sudah cukup; menyisipkan 'it' membuat kalimat cacat (Double Subject).",
        },
        {
          wrong: "Because the battery overheated, so the prototype shut down.",
          right: "Because the battery overheated, the prototype shut down.",
          why: "Dua klausa hanya boleh punya satu connector ('Because' saja tanpa 'so').",
        },
      ],
    },
  },
  {
    id: "ex-exam-toefl-error-recognition",
    code: "28",
    domainId: "exam_structure",
    title: "Lab Khusus TOEFL ITP: Written Expression Error Recognition [A][B][C][D]",
    shortTitle: "TOEFL ITP Error [A-D]",
    cefrLevel: "TOEFL ITP",
    tone: "c-graphite",
    summary:
      "Jalur khusus TOEFL ITP Nomor 16-40 (terpisah dari TOEFL iBT 2026): menemukan 1 frasa [A]/[B]/[C]/[D] yang keliru secara gramatika, derivasi, atau paralelisme.",
    focusRule: "Periksa Word Form, SVA, Parallel, Pronoun & Preposisi",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: [
      "modul-19-adverbs-placement",
      "modul-29-passive-voice",
      "modul-25-sentence-errors-elimination",
    ],
    cheatSheet: {
      coreFormula: [
        "Checklist 6 Kesalahan umum Part B: (1) Word Form (Noun/Adj/Adv), (2) Subject-Verb Agreement, (3) Parallelism, (4) Pronoun Reference (its vs their), (5) Passive vs Active (-ing vs -ed), (6) Uncountable/Quantifier (much/many/another/other)",
        "Cek kata yang TIDAK digarisbawahi sebagai kompas (clue waktu, subjek jamak/tunggal, pasangan konjungsi).",
        "Waspadai 'another + singular' vs 'other + plural/uncountable' serta 'alike' (predikatif) vs 'like' (sebelum noun).",
      ],
      triggerWords: [
        "another + Singular | other + Plural",
        "alike (di akhir) vs like + Noun",
        "percent / fraction -> cek Noun setelah 'of'",
        "most + Plural vs almost all + Plural",
        "five-star hotel (tanpa -s pada compound adj)",
      ],
      forbiddenRules: [
        "Hindari menulis 'almost students' (tanpa all/every). Wajib 'most students' atau 'almost all students'.",
        "Hindari menulis 'another + Noun Jamak'. Tidak baku: 'another books' (wajib 'other books' atau 'another book').",
        "Hindari menulis 'alike + Noun' atau 'very alike' (wajib 'very much alike').",
        "Hindari menulis 'five-stars hotel' (kata sifat majemuk tanpa -s: 'five-star hotel').",
      ],
      contrastPairs: [
        {
          wrong: "Almost students in the seminar submitted their drafts early.",
          right: "Most students in the seminar submitted their drafts early.",
          why: "Almost adalah adverb yang tidak boleh langsung mendahului Noun; gunakan 'most' atau 'almost all'.",
        },
        {
          wrong: "They stayed at a five-stars hotel near the harbor.",
          right: "They stayed at a five-star hotel near the harbor.",
          why: "Compound adjective berpenghubung (five-star, three-hour) tidak pernah diberi akhiran jamak -s.",
        },
      ],
    },
  },
];

export const STRUCTURED_EXERCISES_META: ExerciseTopicMeta[] = EXERCISE_TOPICS;

export const ASSESSMENT_BATTERIES: AssessmentBatteryMeta[] = [
  {
    id: "assess-foundation-a1-a2",
    code: "ASSESS-01",
    category: "foundation",
    title: "Evaluasi Fase 1 (CEFR A1): Fondasi Kalimat",
    subtitle:
      "Uji ketuntasan murni Fase 1 (M01-M10): Subject/Object Pronouns, Dummy It/There, To Be nominal vs verbal, Simple Present -s/-es, Do/Does/Did, dan 5W1H Word Order.",
    cefrBand: "CEFR A1",
    tone: "c-rose",
    questionCount: 20,
    timeLimitMinutes: 15,
    passingScore: 75,
    scaleType: "cefr",
    topicIds: [
      "ex-zero-pronouns-tobe",
      "ex-zero-aux-do-have",
      "ex-zero-5w1h-word-order",
    ],
    tags: ["PG 75%", "20 Soal", "15 Menit", "Fase 1 · A1"],
  },
  {
    id: "assess-elementary-a2",
    code: "ASSESS-02",
    category: "foundation",
    title: "Evaluasi Fase 2 (CEFR A2): Tata Bahasa Dasar & Tenses Inti",
    subtitle:
      "Uji ketuntasan murni Fase 2 (M11-M22): Countable/Uncountable, Articles, Quantifiers, Pronouns & In/On/At, Have/Has/Had, Present/Past/Future A2, dan Word Formation.",
    cefrBand: "CEFR A2",
    tone: "c-dune",
    questionCount: 20,
    timeLimitMinutes: 18,
    passingScore: 75,
    scaleType: "cefr",
    topicIds: [
      "ex-pos-noun-countability",
      "ex-pos-pronoun-cases",
      "ex-tense-present-matrix",
      "ex-tense-past-matrix",
      "ex-tense-future-matrix",
      "ex-a2-spelling-word-formation",
    ],
    tags: ["PG 75%", "20 Soal", "18 Menit", "Fase 2 · A2"],
  },
  {
    id: "assess-concordance-b1",
    code: "ASSESS-03",
    category: "grammar",
    title: "Evaluasi Fase 3 (CEFR B1): Struktur Mandiri & Kompleks Inti",
    subtitle:
      "Uji ketuntasan murni Fase 3 (M23-M31): Stative & Gerund/To-Infinitive, Modals & Polite Requests, Participle -ed/-ing & Adverbs, Comparison, Conditionals 0-2, Defining Relatives, dan Passive Voice.",
    cefrBand: "CEFR B1",
    tone: "c-mauve",
    questionCount: 20,
    timeLimitMinutes: 20,
    passingScore: 75,
    scaleType: "cefr",
    topicIds: [
      "ex-pos-verb-gerund-infinitive",
      "ex-pos-modals-perfective",
      "ex-pos-adj-adv-derivative",
      "ex-sent-comparison-preference",
      "ex-b1-conditionals-relatives",
      "ex-adv-passive-causative",
    ],
    tags: ["PG 75%", "20 Soal", "20 Menit", "Fase 3 · B1"],
  },
  {
    id: "assess-tenses-b2",
    code: "ASSESS-04",
    category: "grammar",
    title: "Evaluasi Fase 4 (CEFR B2): Klausa, SVA & Kohesi Akademik",
    subtitle:
      "Uji ketuntasan murni Fase 4 (M32-M41): Aspek Tense Lanjutan, Anatomi Klausa & Anti-Fragment, SVA Lanjutan, Dependent Prepositions & Transisi, Parallelism, Discourse Cohesion, dan Attribution.",
    cefrBand: "CEFR B2",
    tone: "c-graphite",
    questionCount: 20,
    timeLimitMinutes: 20,
    passingScore: 78,
    scaleType: "cefr",
    topicIds: [
      "ex-b2-advanced-aspects",
      "ex-sent-svo-patterns",
      "ex-sent-concordance-sva",
      "ex-pos-preposition-conjunction",
      "ex-sent-parallel-elliptical",
      "ex-b2-academic-attribution",
    ],
    tags: ["PG 78%", "20 Soal", "20 Menit", "Fase 4 · B2"],
  },
  {
    id: "assess-advanced-c1",
    code: "ASSESS-05",
    category: "grammar",
    title: "Evaluasi Fase 5 (CEFR C1): Sintaks Akademik & Retorika Lanjutan",
    subtitle:
      "Kalibrasi murni Fase 5 (M42-M48*): Third/Mixed Conditionals & Wish, Non-Defining/Reduced Relatives & Noun Clauses, Participle/Absolute & Hedging, serta Subjunctive, Inversi & Causatives.",
    cefrBand: "CEFR C1",
    tone: "c-crimson",
    questionCount: 20,
    timeLimitMinutes: 22,
    passingScore: 80,
    scaleType: "cefr",
    topicIds: [
      "ex-adv-conditionals-wish",
      "ex-adv-clauses-appositive",
      "ex-adv-participle-reduction",
      "ex-adv-subjunctive-inversion",
    ],
    tags: ["PG 80%", "20 Soal", "22 Menit", "Fase 5 · C1"],
  },
  {
    id: "assess-ielts-gra-lexis",
    code: "IELTS-GRA",
    category: "ielts",
    title: "IELTS Grammar Range & Academic Lexis CBT",
    subtitle:
      "Uji ketepatan struktur kompleks, passive proses Task 1, kohesi wacana, kolokasi akademis, dan hedging objektif menuju target Band 7.0 - 8.5.",
    cefrBand: "Band 7.0 - 8.5",
    tone: "c-dune",
    questionCount: 20,
    timeLimitMinutes: 20,
    passingScore: 80,
    scaleType: "ielts_gra",
    topicIds: [
      "ex-b1-conditionals-relatives",
      "ex-adv-passive-causative",
      "ex-pos-preposition-conjunction",
      "ex-sent-parallel-elliptical",
      "ex-adv-conditionals-wish",
      "ex-adv-clauses-appositive",
      "ex-adv-participle-reduction",
      "ex-exam-ielts-grammar-lexis",
    ],
    tags: ["PG 80%", "20 Soal", "20 Menit", "Estimasi Band"],
  },
  {
    id: "assess-toefl-swe",
    code: "TOEFL-SWE",
    category: "toefl",
    title: "Lab Khusus TOEFL ITP: Structure & Written Expression CBT",
    subtitle:
      "Jalur khusus TOEFL ITP Institutional (Skor 310-677 / Section 2: 31-68) untuk LPDP domestik, BUMN, CPNS & kampus Indonesia. Terpisah dari TOEFL iBT 2026.",
    cefrBand: "TOEFL ITP 550+",
    tone: "c-mauve",
    questionCount: 25,
    timeLimitMinutes: 20,
    passingScore: 80,
    scaleType: "toefl_swe",
    topicIds: [
      "ex-sent-svo-patterns",
      "ex-sent-concordance-sva",
      "ex-sent-parallel-elliptical",
      "ex-adv-clauses-appositive",
      "ex-adv-participle-reduction",
      "ex-adv-subjunctive-inversion",
      "ex-exam-toefl-incomplete",
      "ex-exam-toefl-error-recognition",
    ],
    tags: ["TOEFL ITP", "PG 80%", "25 Soal", "Skala 31 - 68"],
  },
];

export function getExerciseTopicById(topicId: string | null | undefined): ExerciseTopicMeta | undefined {
  if (!topicId) return undefined;
  return EXERCISE_TOPICS.find((t) => t.id === topicId);
}

export function getAssessmentBatteryById(
  batteryId: string | null | undefined,
): AssessmentBatteryMeta | undefined {
  if (!batteryId) return undefined;
  return ASSESSMENT_BATTERIES.find((b) => b.id === batteryId);
}

export function getExerciseDomainById(domainId: ExerciseDomainId): ExerciseDomainMeta | undefined {
  return EXERCISE_DOMAINS.find((d) => d.id === domainId);
}

export interface TopicAccuracySummary {
  lastScore: number;
  bestScore: number;
  attemptsCount: number;
  lastAttemptAt: string;
}

/**
 * Computes per-topic accuracy telemetry from user attempts using subject_category matching.
 */
export function computeTopicAccuracyMap(
  attempts: AttemptRecord[],
): Record<string, TopicAccuracySummary> {
  const result: Record<string, TopicAccuracySummary> = {};
  const sorted = [...attempts].sort((a, b) => b.created_at.localeCompare(a.created_at));

  for (const topic of EXERCISE_TOPICS) {
    const idNeedle = topic.id.toLowerCase();
    const titleNeedle = topic.title.toLowerCase();
    const shortNeedle = topic.shortTitle.toLowerCase();

    const matched = sorted.filter((att) => {
      const cat = (att.subject_category || "").toLowerCase();
      return (
        cat.includes(idNeedle) ||
        cat.includes(titleNeedle) ||
        (shortNeedle.length >= 6 && cat.includes(shortNeedle))
      );
    });

    if (matched.length > 0) {
      const scores = matched.map((m) => Number(m.score) || 0);
      result[topic.id] = {
        lastScore: scores[0],
        bestScore: Math.max(...scores),
        attemptsCount: matched.length,
        lastAttemptAt: matched[0].created_at,
      };
    }
  }

  return result;
}

/**
 * Computes per-assessment-battery score history from user attempts.
 */
export function computeBatteryScoreMap(
  attempts: AttemptRecord[],
): Record<string, TopicAccuracySummary> {
  const result: Record<string, TopicAccuracySummary> = {};
  const sorted = [...attempts].sort((a, b) => b.created_at.localeCompare(a.created_at));

  for (const battery of ASSESSMENT_BATTERIES) {
    const idNeedle = battery.id.toLowerCase();
    const codeNeedle = battery.code.toLowerCase();
    const titleNeedle = battery.title.toLowerCase();

    const matched = sorted.filter((att) => {
      const cat = (att.subject_category || "").toLowerCase();
      return cat.includes(idNeedle) || cat.includes(codeNeedle) || cat.includes(titleNeedle);
    });

    if (matched.length > 0) {
      const scores = matched.map((m) => Number(m.score) || 0);
      result[battery.id] = {
        lastScore: scores[0],
        bestScore: Math.max(...scores),
        attemptsCount: matched.length,
        lastAttemptAt: matched[0].created_at,
      };
    }
  }

  return result;
}

/**
 * Converts Structure & Written Expression accuracy to official ETS Level 1 Section 2 (31-68) & ITP equivalent (310-677).
 */
export function estimateToeflSweScaledScore(correct: number, total: number): {
  sectionScore: number;
  itpEquivalent: number;
  cefr: string;
  label: string;
} {
  const sectionScore = convertToeflItpSection(correct, total, "swe");
  const itpEquivalent = calculateToeflItpTotal(sectionScore, sectionScore, sectionScore).total;
  const cefr = getToeflSweCefr(sectionScore);
  return {
    sectionScore,
    itpEquivalent,
    cefr,
    label: `SWE ${sectionScore}/68 (~ITP ${itpEquivalent})`,
  };
}

export function estimateIeltsGrammarBand(scorePct: number): {
  band: string;
  cefr: string;
  label: string;
} {
  const safePct = Number.isFinite(scorePct) ? Math.max(0, Math.min(100, scorePct)) : 0;
  const bandValue = convertIeltsRawToBand(safePct, 100);
  const band = bandValue.toFixed(1);
  const cefr = getIeltsBandCefr(bandValue);
  return {
    band,
    cefr,
    label: `IELTS GRA Band ${band}`,
  };
}

export function estimateCefrFromScore(scorePct: number, batteryCefrBand: string): string {
  if (scorePct >= 88) return `${batteryCefrBand} · Tuntas`;
  if (scorePct >= 75) return `${batteryCefrBand} · Lulus PG`;
  return "Perlu Penguatan";
}

export interface RemedialRecommendation {
  topic: ExerciseTopicMeta;
  reason: string;
  severity: number;
  lastScore?: number;
  mistakeHits: number;
}

const TOPIC_KEYWORD_HINTS: Array<{ topicId: string; keywords: string[] }> = [
  { topicId: "ex-zero-pronouns-tobe", keywords: ["to be", "pronoun", "nominal", "there is", "dummy"] },
  { topicId: "ex-zero-aux-do-have", keywords: ["do/does", "did", "auxiliary", "simple present"] },
  { topicId: "ex-zero-5w1h-word-order", keywords: ["5w1h", "word order", "question", "kalimat tanya"] },
  { topicId: "ex-pos-noun-countability", keywords: ["noun", "countable", "uncountable", "nomina", "plural", "article", "quantifier"] },
  { topicId: "ex-pos-pronoun-cases", keywords: ["possessive", "reflexive", "object pronoun", "in/on/at"] },
  { topicId: "ex-tense-present-matrix", keywords: ["present continuous", "present perfect", "since", "for", "have/has"] },
  { topicId: "ex-tense-past-matrix", keywords: ["past simple", "simple past", "past continuous", "irregular verb"] },
  { topicId: "ex-tense-future-matrix", keywords: ["future", "will", "going to", "time clause"] },
  { topicId: "ex-a2-spelling-word-formation", keywords: ["spelling", "word formation", "complete the words", "prefix", "suffix", "inflection"] },
  { topicId: "ex-pos-verb-gerund-infinitive", keywords: ["gerund", "infinitive", "to v1", "v-ing", "stative"] },
  { topicId: "ex-pos-modals-perfective", keywords: ["modal", "must have", "should have", "used to", "polite request"] },
  { topicId: "ex-pos-adj-adv-derivative", keywords: ["adjective", "adverb", "derivative", "word form", "participle adjective"] },
  { topicId: "ex-sent-comparison-preference", keywords: ["comparative", "superlative", "comparison", "prefer"] },
  { topicId: "ex-b1-conditionals-relatives", keywords: ["first conditional", "second conditional", "zero conditional", "defining relative", "contact clause"] },
  { topicId: "ex-adv-passive-causative", keywords: ["passive", "pasif", "process passive", "intransitive"] },
  { topicId: "ex-b2-advanced-aspects", keywords: ["past perfect", "perfect continuous", "future perfect", "sequence of tense"] },
  { topicId: "ex-sent-svo-patterns", keywords: ["svo", "linking", "transitive", "fragment", "run-on", "comma splice"] },
  { topicId: "ex-sent-concordance-sva", keywords: ["subject-verb", "agreement", "concord", "sva", "neither"] },
  { topicId: "ex-pos-preposition-conjunction", keywords: ["preposition", "conjunction", "despite", "although", "because of", "transition"] },
  { topicId: "ex-sent-parallel-elliptical", keywords: ["parallel", "elliptical", "correlative", "cohesion", "theme-rheme"] },
  { topicId: "ex-b2-academic-attribution", keywords: ["reported speech", "attribution", "indirect question", "reporting verb"] },
  { topicId: "ex-adv-conditionals-wish", keywords: ["conditional", "if clause", "wish", "if only", "type 3", "mixed conditional"] },
  { topicId: "ex-adv-clauses-appositive", keywords: ["noun clause", "adjective clause", "relative", "appositive", "which", "whom"] },
  { topicId: "ex-adv-participle-reduction", keywords: ["participle", "reduction", "reduced clause", "absolute", "dangling", "nominalization"] },
  { topicId: "ex-adv-subjunctive-inversion", keywords: ["subjunctive", "inversion", "inversi", "not only", "suggest that", "causative", "have something done", "cleft"] },
  { topicId: "ex-exam-ielts-grammar-lexis", keywords: ["ielts", "collocation", "register", "academic", "reading", "listening", "hedging"] },
  { topicId: "ex-exam-toefl-incomplete", keywords: ["toefl", "incomplete sentence", "swe", "sentence building"] },
  { topicId: "ex-exam-toefl-error-recognition", keywords: ["error recognition", "written expression", "grammar doctor"] },
];

export function matchCategoryToExerciseTopic(category: string): ExerciseTopicMeta | undefined {
  const low = (category || "").toLowerCase();
  if (!low) return undefined;
  for (const t of EXERCISE_TOPICS) {
    if (
      low.includes(t.id.toLowerCase()) ||
      low.includes(t.shortTitle.toLowerCase()) ||
      low.includes(t.title.toLowerCase())
    ) {
      return t;
    }
  }
  for (const hint of TOPIC_KEYWORD_HINTS) {
    if (hint.keywords.some((kw) => low.includes(kw))) {
      const found = getExerciseTopicById(hint.topicId);
      if (found) return found;
    }
  }
  return undefined;
}

export function computeRemedialTopicRecommendations(
  attempts: AttemptRecord[],
  mistakeCategories: string[] = [],
  limit = 3,
): RemedialRecommendation[] {
  const topicAcc = computeTopicAccuracyMap(attempts);
  const mistakeCountByTopic = new Map<string, number>();

  for (const cat of mistakeCategories) {
    const matched = matchCategoryToExerciseTopic(cat);
    if (matched) {
      mistakeCountByTopic.set(matched.id, (mistakeCountByTopic.get(matched.id) || 0) + 1);
    }
  }

  const recs: RemedialRecommendation[] = [];
  for (const topic of EXERCISE_TOPICS) {
    const stat = topicAcc[topic.id];
    const mHits = mistakeCountByTopic.get(topic.id) || 0;
    const isLowScore = Boolean(stat && stat.lastScore < 75);
    if (!isLowScore && mHits === 0) continue;

    const scorePenalty = stat ? Math.max(0, 80 - stat.lastScore) : 12;
    const severity = mHits * 18 + scorePenalty;
    const reason =
      isLowScore && mHits > 0
        ? `Skor terakhir ${stat!.lastScore}% & ${mHits} kekeliruan di Mistake Review`
        : isLowScore
          ? `Skor terakhir ${stat!.lastScore}% (target tuntas minimal 75%)`
          : `${mHits} catatan kekeliruan terdeteksi di Mistake Review`;

    recs.push({
      topic,
      reason,
      severity,
      lastScore: stat?.lastScore,
      mistakeHits: mHits,
    });
  }

  return recs
    .sort((a, b) => {
      if (b.severity !== a.severity) return b.severity - a.severity;
      const aHasLow = a.lastScore !== undefined && a.lastScore < 75 ? 1 : 0;
      const bHasLow = b.lastScore !== undefined && b.lastScore < 75 ? 1 : 0;
      return bHasLow - aHasLow;
    })
    .slice(0, limit);
}
