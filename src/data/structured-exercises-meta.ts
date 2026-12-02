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
    shortLabel: "Level 0: Fondasi",
    title: "Tahap 0: Fondasi Dasar Bahasa Inggris",
    cefrRange: "Level 0 - A1",
    description:
      "Fondasi awal bahasa Inggris: batas kalimat nominal (to be) vs verbal (V1), operator Do/Does/Did, dan susunan tanya 5W1H.",
    tone: "c-rose",
  },
  {
    id: "parts_of_speech",
    order: 2,
    shortLabel: "Kelas Kata",
    title: "Tahap 1: Kelas Kata & Aturan Pasangan",
    cefrRange: "A1 - B1",
    description:
      "Pahami kaidah utama tiap kelas kata: Noun, Pronoun, Verb, Gerund vs To-Infinitive, Modal, Adj/Adv, dan Preposisi vs Konjungsi.",
    tone: "c-dune",
  },
  {
    id: "sentence_concordance",
    order: 3,
    shortLabel: "Pola & Concordance",
    title: "Tahap 2: Arsitektur Kalimat & Kesesuaian",
    cefrRange: "A2 - B2",
    description:
      "Bedah pola S-V-O-C, kesesuaian subjek-kata kerja (SVA) beserta frasa preposisi pengapit, perbandingan, paralelisme, dan elipsis.",
    tone: "c-mauve",
  },
  {
    id: "tenses_timeline",
    order: 4,
    shortLabel: "16 Tenses",
    title: "Tahap 3: Matriks 16 Tenses & Logika Waktu",
    cefrRange: "A2 - B2",
    description:
      "Pahami peta Present, Past, dan Future secara visual beserta kata penanda waktu dan larangan tenses yang tidak boleh tabrakan.",
    tone: "c-graphite",
  },
  {
    id: "advanced_syntax",
    order: 5,
    shortLabel: "Sintaks Lanjutan",
    title: "Tahap 4: Struktur Lanjutan B2 - C1",
    cefrRange: "B2 - C1",
    description:
      "Kuasai Passive & Causative, Clauses & Appositive, Participle Reduction, Conditional & Wish, serta Subjunctive & Inversi.",
    tone: "c-crimson",
  },
  {
    id: "exam_structure",
    order: 6,
    shortLabel: "TOEFL & IELTS",
    title: "Tahap 5: TOEFL Structure & IELTS Lexis",
    cefrRange: "B2 - C1+",
    description:
      "Strategi 5 detik untuk TOEFL Part A Incomplete Sentences, Part B Error Recognition [A][B][C][D], dan gramatika akademis IELTS Band 8.",
    tone: "c-dune",
  },
];

export const EXERCISE_TOPICS: ExerciseTopicMeta[] = [
  // =========================================================================
  // DOMAIN 1: ZERO FOUNDATION (3 TOPIK)
  // =========================================================================
  {
    id: "ex-zero-pronouns-tobe",
    code: "01",
    domainId: "zero_foundation",
    title: "Subject Pronouns & To Be (Nominal vs Verbal)",
    shortTitle: "Pronoun & To Be",
    cefrLevel: "Level 0 - A1",
    tone: "c-rose",
    summary:
      "Memisahkan kalimat nominal (ANA: Adjective/Noun/Adverb) dengan kalimat verbal agar tidak pernah menyelipkan is/am/are di depan V1.",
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
      ],
      triggerWords: [
        "I am",
        "He/She/It is",
        "You/We/They are",
        "happy / tired / a student / at home (ANA)",
        "yesterday -> was/were",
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
    title: "Auxiliary Operators: Do/Does/Did & Have/Has/Had",
    shortTitle: "Do/Does/Did & Have",
    cefrLevel: "A1",
    tone: "c-rose",
    summary:
      "Menguasai aturan kata kerja kembali ke V1 murni setelah Do/Does/Did serta perbedaan Have sebagai milik vs Have + V3 (Perfect).",
    focusRule: "Do/Does/Did + V1 Murni",
    defaultQuestionCount: 10,
    recommendedMinutes: 8,
    curriculumModuleIds: [
      "modul-03-have-has-had-mastery",
      "modul-04-do-does-did-operator",
    ],
    cheatSheet: {
      coreFormula: [
        "Negatif & Tanya Verbal: Do/Does/Did + Subject + V1 Murni (tanpa -s, -es, -ed, -ing)",
        "Kepemilikan: I/You/We/They + have + Noun | He/She/It + has + Noun | Lampau: had + Noun",
        "Perfect Aspect (Sudah): Have/Has/Had + V3 (Past Participle)",
      ],
      triggerWords: [
        "do / don't",
        "does / doesn't",
        "did / didn't",
        "have / has / had + V3",
        "have to / has to + V1",
      ],
      forbiddenRules: [
        "Hindari menambahkan -s/-es atau V2 setelah Does/Doesn't/Did/Didn't. Contoh tidak baku: 'She doesn't likes', 'Did you went?'.",
        "Hindari memakai V1/V2 setelah Have/Has/Had untuk makna 'sudah'. Wajib V3 (eaten, written, gone).",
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
          wrong: "They have already went home.",
          right: "They have already gone home.",
          why: "Setelah auxiliary 'have', bentuk yang sah adalah V3 'gone', bukan V2 'went'.",
        },
      ],
    },
  },
  {
    id: "ex-zero-5w1h-word-order",
    code: "03",
    domainId: "zero_foundation",
    title: "5W1H Questions, Word Order & Adj + Noun",
    shortTitle: "5W1H & Word Order",
    cefrLevel: "A1",
    tone: "c-rose",
    summary:
      "Menyusun kalimat tanya yang benar (QW + Aux + S + V) dan mengoreksi kebiasaan terbalik bahasa Indonesia saat menaruh kata sifat.",
    focusRule: "QW + Aux + S + V | Adj + Noun",
    defaultQuestionCount: 10,
    recommendedMinutes: 8,
    curriculumModuleIds: [
      "modul-00d-5w1h-basic-questions",
      "modul-00b-numbers-colors-time",
      "modul-a1-imperatives-basic-connectors",
      "modul-00c-greetings-social-expressions",
    ],
    cheatSheet: {
      coreFormula: [
        "Pertanyaan Langsung (Direct Question): Question Word (What/Where/Why/How) + Auxiliary (do/does/did/is/can) + Subject + Verb",
        "Pertanyaan Tidak Langsung (Embedded): Intro (Do you know / Tell me) + QW + Subject + Verb (TIDAK dibalik)",
        "Urutan Frasa Benda (Hukum MD Inggris): Determiner + Adjective + Noun (bukan Noun + Adjective seperti Indonesia)",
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
        "Hindari menaruh kata sifat di belakang kata benda. Tidak baku: 'car expensive' (wajib 'expensive car').",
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
  // DOMAIN 2: PARTS OF SPEECH (6 TOPIK)
  // =========================================================================
  {
    id: "ex-pos-noun-countability",
    code: "04",
    domainId: "parts_of_speech",
    title: "Noun, Countable vs Uncountable, Articles & Quantifiers",
    shortTitle: "Noun & Quantifier",
    cefrLevel: "A1 - A2",
    tone: "c-dune",
    summary:
      "Aturan keras benda bisa dihitung vs tak terhitung (information, advice, furniture), pasangan much/many/few/little, dan a/an/the.",
    focusRule: "Much/Little + Uncountable | Many/Few + Plural",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: [
      "modul-06-noun-types",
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
    title: "Pronoun Cases (Subject, Object, Possessive & Reflexive)",
    shortTitle: "Pronoun Cases",
    cefrLevel: "A2",
    tone: "c-dune",
    summary:
      "Memilih kasus kata ganti yang tepat setelah preposisi (between you and me), membedakan its vs it's, dan kepemilikan sebelum Gerund.",
    focusRule: "Preposition + Object | Possessive + Noun/Gerund",
    defaultQuestionCount: 10,
    recommendedMinutes: 8,
    curriculumModuleIds: [
      "modul-09-pronoun-declension-advanced",
      "modul-01-subject-pronouns",
      "modul-01b-object-pronouns",
    ],
    cheatSheet: {
      coreFormula: [
        "Subject (sebelum Verb): I, you, we, they, he, she, it",
        "Object (setelah Verb atau Preposisi): me, you, us, them, him, her, it",
        "Possessive Adjective + Noun/V-ing (my, your, our, their, his, her, its) vs Possessive Pronoun berdiri sendiri (mine, yours, theirs, hers)",
        "Reflexive (-self/-selves): dipakai HANYA bila Subjek dan Objek adalah orang yang sama (She taught herself)",
      ],
      triggerWords: [
        "between you and me",
        "for him and her",
        "its (milik) vs it's (it is)",
        "their + V-ing (formal)",
        "myself / themselves / ourselves",
      ],
      forbiddenRules: [
        "Hindari menaruh Subject Pronoun setelah preposisi. Tidak baku: 'between you and I', 'for she and he'.",
        "Hindari menaruh Noun setelah Possessive Pronoun. Tidak baku: 'mine book', 'theirs car'.",
        "Hindari menulis 'it's' untuk arti kepemilikan. Milik benda adalah 'its' (tanpa apostrof).",
        "Hindari memakai 'hisself' atau 'theirselves' (kata tidak baku; yang benar 'himself' dan 'themselves').",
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
          wrong: "My laptop is slower than your.",
          right: "My laptop is slower than yours.",
          why: "Tanpa diikuti kata benda di belakangnya, wajib memakai Possessive Pronoun 'yours'.",
        },
      ],
    },
  },
  {
    id: "ex-pos-verb-gerund-infinitive",
    code: "06",
    domainId: "parts_of_speech",
    title: "Verb Types, Stative Verbs, Gerund (V-ing) vs To-Infinitive",
    shortTitle: "Verb, Gerund & To-V1",
    cefrLevel: "A2 - B1",
    tone: "c-dune",
    summary:
      "Membedakan kata kerja yang wajib diikuti V-ing (avoid, enjoy, look forward to) vs To-V1 (decide, afford) serta larangan Stative Verb di Continuous.",
    focusRule: "Preposisi + V-ing | Stative tidak memakai -ing",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: [
      "modul-a2-core-verb-patterns-and-clauses",
      "modul-b1-gerunds-infinitives",
      "modul-11-core-verb-types",
      "modul-12-stative-vs-dynamic-verbs",
      "modul-13-linking-verbs",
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
    code: "07",
    domainId: "parts_of_speech",
    title: "Modals, Semi-Modals & Modal Perfect (Must Have / Should Have)",
    shortTitle: "Modals & Perfective",
    cefrLevel: "A2 - B1",
    tone: "c-dune",
    summary:
      "Kaidah utama Modal + V1 tanpa 'to', larangan Double Modal, perbedaan Used to vs Be used to, dan deduksi lampau Modal + have + V3.",
    focusRule: "Modal + V1 Murni (No 'to', No -s)",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: [
      "modul-14-modals-auxiliaries",
      "modul-15-semi-modals-phrasals",
    ],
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
        "must have + V3 (deduksi pasti lampau)",
        "should have + V3 (penyesalan lampau)",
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
    code: "08",
    domainId: "parts_of_speech",
    title: "Adjectives, Adverbs, -ed/-ing & Word Derivatives",
    shortTitle: "Adj, Adv & Derivasi",
    cefrLevel: "B1",
    tone: "c-dune",
    summary:
      "Membedakan sifat vs keterangan, akhiran -ed (perasaan) vs -ing (sifat penyebab), urutan sifat OSASCOMP, dan perubahan bentuk kata melalui akhiran.",
    focusRule: "Adj jelaskan Noun/Linking | Adv jelaskan Verb/Adj",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: [
      "modul-16-royal-order-adjectives",
      "modul-17-participle-adjectives",
      "modul-19-adverbs-placement",
    ],
    cheatSheet: {
      coreFormula: [
        "Adjective (Kata Sifat): menjelaskan Noun (a careful driver) atau berdiri setelah Linking Verb (feel/seem/smell/become + Adjective)",
        "Adverb (Kata Keterangan): menjelaskan Action Verb (drives carefully), Adjective (extremely cold), atau Adverb lain (very quickly)",
        "Participle Adj: -ed = perasaan yang dialami subjek (I am bored) | -ing = sifat pemicu (The lecture is boring)",
        "Urutan Sifat OSASCOMP: Opinion - Size - Age - Shape - Color - Origin - Material - Purpose + Noun",
      ],
      triggerWords: [
        "Linking: feel, look, smell, taste, sound, seem, remain + Adj",
        "-tion/-ment/-ness/-ity (Noun)",
        "-ful/-ous/-ive/-al/-able (Adjective)",
        "-ly (Adverb, KECUALI friendly/costly/lively = Adj)",
        "hard (giat) vs hardly (hampir tidak)",
      ],
      forbiddenRules: [
        "Hindari memakai Adverb (-ly) setelah Linking Verb. Tidak baku: 'The soup tastes deliciously' (wajib 'delicious').",
        "Hindari memakai Adjective untuk menjelaskan Action Verb. Tidak baku: 'He speaks fluent' (wajib 'fluently').",
        "Hindari tertukar 'hard' (keras/giat) dengan 'hardly' (hampir tidak)! 'He works hardly' artinya dia hampir tidak bekerja.",
        "Hindari menulis 'more better' atau menggunakan Noun di posisi Adjective ('an economy problem' -> 'an economic problem').",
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
          why: "Students mengalami perasaan bosan (pasif/penerima perasaan), sehingga wajib akhiran -ed (bored).",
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
    id: "ex-pos-preposition-conjunction",
    code: "09",
    domainId: "parts_of_speech",
    title: "Preposition vs Conjunction (Despite vs Although & Because of)",
    shortTitle: "Prep vs Conjunction",
    cefrLevel: "B1",
    tone: "c-dune",
    summary:
      "Kaidah utama yang kerap diujikan pada TOEFL dan IELTS: membedakan penghubung yang diikuti Frasa (Noun/V-ing) vs yang wajib diikuti Klausa (S + V).",
    focusRule: "Preposisi + Noun/V-ing | Konjungsi + S + V",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: [
      "modul-20-prepositions-hierarchy",
      "modul-21-dependent-prepositions",
      "modul-31-conjunctions-transitions",
    ],
    cheatSheet: {
      coreFormula: [
        "PREPOSISI + Noun Phrase / V-ing (TIDAK BOLEH ada S+V): Despite, In spite of, Because of, Due to, Owing to, During",
        "KONJUNGSI + Klausa Lengkap (WAJIB S + V): Although, Even though, Though, Because, Since, While, Whereas",
        "Hierarki Waktu & Tempat: AT (titik tepat: at 7 AM, at the door) < ON (hari/tanggal/permukaan: on Monday) < IN (bulan/tahun/ruang: in 2026)",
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

  // =========================================================================
  // DOMAIN 3: SENTENCE ARCHITECTURE & CONCORDANCE (4 TOPIK)
  // =========================================================================
  {
    id: "ex-sent-svo-patterns",
    code: "10",
    domainId: "sentence_concordance",
    title: "5 Sentence Patterns, Clause Anatomy & Anti-Fragment/Run-On",
    shortTitle: "Pola S-V-O & Anti-Fragment",
    cefrLevel: "A2 - B1",
    tone: "c-mauve",
    summary:
      "Membaca kerangka kalimat (1 Subject + 1 Finite Verb) untuk mencegah Fragment (hilang verb), Double Subject, dan Comma Splice.",
    focusRule: "1 Klausa = 1 Subject + 1 Finite Verb",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: [
      "modul-a2-core-verb-patterns-and-clauses",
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
    code: "11",
    domainId: "sentence_concordance",
    title: "Subject-Verb Agreement (Concordance & Intervening Traps)",
    shortTitle: "Subject-Verb Agreement",
    cefrLevel: "B1 - B2",
    tone: "c-mauve",
    summary:
      "Menemukan inti subjek di balik kesalahan umum frasa preposisi, A number of vs The number of, Neither/Nor, dan Indefinite Pronouns.",
    focusRule: "Coretan Frasa Preposisi -> Cek Subjek Inti",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: [
      "modul-05-subject-verb-agreement-fundamental",
      "modul-24-subject-verb-agreement-advanced",
    ],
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
    id: "ex-sent-comparison-preference",
    code: "12",
    domainId: "sentence_concordance",
    title: "Degrees of Comparison, Double Comparative & Preference",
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
        "different from (bukan different than)",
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
    id: "ex-sent-parallel-elliptical",
    code: "13",
    domainId: "sentence_concordance",
    title: "Parallel Structure, Paired Conjunctions & Elliptical (So/Neither)",
    shortTitle: "Parallel & Elliptical",
    cefrLevel: "B1 - B2",
    tone: "c-mauve",
    summary:
      "Menjaga kesejajaran kelas kata di sekitar and/but/or, pasangan tetap Both...and / Not only...but also, serta elipsis positif & negatif.",
    focusRule: "Kiri = Kanan (Parallel) | Pasangan Tetap",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: [
      "modul-31-conjunctions-transitions",
      "modul-25-sentence-errors-elimination",
    ],
    cheatSheet: {
      coreFormula: [
        "Parallelism: A, B, and C wajib sejenis (Noun-Noun-Noun, V-ing-V-ing-V-ing, Adj-Adj-Adj, atau Clause-Clause)",
        "Paired Conjunctions Mutlak: Both A and B | Either A or B | Neither A nor B | Not only A but also B",
        "Elliptical Positif: S1 + V (+), and + S2 + Aux + too  ATAU  and + so + Aux + S2",
        "Elliptical Negatif: S1 + Aux not + V (-), and + S2 + Aux not + either  ATAU  and + neither + Aux (positif) + S2",
      ],
      triggerWords: [
        "both ... and ...",
        "either ... or ...",
        "neither ... nor ...",
        "not only ... but also ...",
        "and so does / and neither did",
      ],
      forbiddenRules: [
        "Hindari menukar pasangan Correlative Conjunction. Tidak baku: 'both ... or', 'neither ... or', 'not only ... and also'.",
        "Hindari mencampur kelas kata dalam satu daftar. Tidak baku: 'clear, concise, and efficiency' (wajib 'efficient').",
        "Hindari memakai auxiliary negatif setelah 'neither'. Tidak baku: 'neither doesn't he' (wajib 'neither does he').",
        "Hindari memakai 'so' untuk kalimat negatif atau 'either' untuk kalimat positif!",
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
          wrong: "Rina did not attend the briefing, and neither didn't Budi.",
          right: "Rina did not attend the briefing, and neither did Budi.",
          why: "Kata 'neither' sudah bermakna negatif, sehingga auxiliary setelahnya wajib positif ('did').",
        },
      ],
    },
  },

  // =========================================================================
  // DOMAIN 4: 16 TENSES TIMELINE (3 TOPIK)
  // =========================================================================
  {
    id: "ex-tense-present-matrix",
    code: "14",
    domainId: "tenses_timeline",
    title: "Present Matrix: Simple, Continuous, Perfect & Perfect Continuous",
    shortTitle: "Present Tenses (4)",
    cefrLevel: "A2 - B1",
    tone: "c-graphite",
    summary:
      "Membedakan fakta/rutinitas (Simple), aksi sekarang (Continuous), dampak hingga kini (Since/For -> Perfect), dan durasi berkelanjutan.",
    focusRule: "Since/For + Durasi -> Present Perfect (bukan Simple)",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: [
      "modul-26-present-dimensions",
      "modul-a2-past-simple-vs-present-perfect",
      "modul-b2-perfect-continuous-future-perfect",
    ],
    cheatSheet: {
      coreFormula: [
        "Present Simple (rutinitas/fakta): S + V1 / V1+s/es (always, usually, every day)",
        "Present Continuous (sedang berlangsung sekarang): S + am/is/are + V-ing (now, at the moment, currently)",
        "Present Perfect (dimulai lampau & berlanjut/berdampak sekarang): S + have/has + V3 (since, for, already, yet, so far)",
        "Present Perfect Continuous (menekankan durasi aksi aktif hingga detik ini): S + have/has + been + V-ing",
      ],
      triggerWords: [
        "since + titik waktu (since 2021 / since Monday)",
        "for + durasi (for five years / for two hours)",
        "so far / up to now / recently / yet -> Present Perfect",
        "currently / at the moment -> Present Continuous",
      ],
      forbiddenRules: [
        "Hindari memakai Present Simple / Present Continuous untuk durasi 'since / for'. Tidak baku: 'I live here since 2020' atau 'I am living here for 5 years'.",
        "Hindari memakai Present Perfect dengan keterangan waktu lampau yang sudah selesai tuntas (yesterday, last year, in 2019, ago)!",
        "Hindari tertukar 'since' (titik awal: since 2020) dengan 'for' (lama waktu: for 6 years).",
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
          why: "Keterangan 'two years ago' menunjuk waktu lampau spesifik yang selesai, jadi tidak boleh memakai Present Perfect.",
        },
        {
          wrong: "He has been learning German since three months.",
          right: "He has been learning German for three months.",
          why: "'three months' adalah durasi (lama waktu), sehingga wajib memakai 'for', bukan 'since'.",
        },
      ],
    },
  },
  {
    id: "ex-tense-past-matrix",
    code: "15",
    domainId: "tenses_timeline",
    title: "Past Matrix: Simple Past, Past Continuous & Past Perfect",
    shortTitle: "Past Tenses (4)",
    cefrLevel: "B1 - B2",
    tone: "c-graphite",
    summary:
      "Menguasai urutan dua kejadian lampau: When/While (interupsi), serta Before/After/By the time yang menentukan mana yang memakai Had + V3.",
    focusRule: "Kejadian Lebih Dulu = Had + V3 | Lebih Baru = V2",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: [
      "modul-27-past-dimensions",
      "modul-a2-past-simple-vs-present-perfect",
      "modul-b2-perfect-continuous-future-perfect",
    ],
    cheatSheet: {
      coreFormula: [
        "Simple Past (selesai di waktu lampau spesifik): S + V2 (yesterday, last week, in 2015, ago)",
        "Interupsi Lampau: While + Past Continuous (was/were + V-ing), Simple Past (V2)  |  Past Continuous + when + Simple Past",
        "Urutan 2 Kejadian Lampau: S + had + V3 (kejadian 1) + before/by the time + S + V2 (kejadian 2)",
        "After + S + had + V3 (kejadian 1), S + V2 (kejadian 2)",
      ],
      triggerWords: [
        "yesterday / last ... / ... ago / in 1998 -> V2",
        "while + was/were V-ing",
        "before / by the time + V2 -> induk had + V3",
        "after + had + V3 -> induk V2",
      ],
      forbiddenRules: [
        "Hindari memakai Past Perfect (had + V3) untuk satu kejadian lampau tunggal tanpa pembanding waktu lampau kedua!",
        "Hindari menukar posisi had + V3 ke kejadian yang terjadi BELAKANGAN!",
        "Hindari menaruh Present Perfect (have/has + V3) berdampingan dengan waktu lampau 'by the time + V2' (wajib had + V3).",
      ],
      contrastPairs: [
        {
          wrong: "By the time the rescue team arrived, the flood already destroys the bridge.",
          right: "By the time the rescue team arrived, the flood had already destroyed the bridge.",
          why: "Banjir merusak jembatan LEBIH DULU sebelum tim tiba (arrived), jadi wajib Past Perfect (had destroyed).",
        },
        {
          wrong: "While I walked to the station, it suddenly started to rain.",
          right: "While I was walking to the station, it suddenly started to rain.",
          why: "Aksi yang sedang berlangsung saat disela hujan (started) wajib berbentuk Past Continuous (was walking).",
        },
        {
          wrong: "After she submitted the paper, she had realized a typo.",
          right: "After she had submitted the paper, she realized a typo.",
          why: "Mengumpulkan makalah terjadi lebih dulu (had submitted), lalu menyadari kesalahan belakangan (realized).",
        },
      ],
    },
  },
  {
    id: "ex-tense-future-matrix",
    code: "16",
    domainId: "tenses_timeline",
    title: "Future Matrix, Time Clauses & Future Perfect (By + Future)",
    shortTitle: "Future Tenses & Time Clause",
    cefrLevel: "B1 - B2",
    tone: "c-graphite",
    summary:
      "Aturan larangan 'will' di dalam klausa waktu (when/before/after/as soon as) serta rumus wajib 'By + masa depan -> will have + V3'.",
    focusRule: "Klausa Waktu hindari 'Will' | By + Future = Will Have V3",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: [
      "modul-28-future-dimensions",
      "modul-b2-perfect-continuous-future-perfect",
    ],
    cheatSheet: {
      coreFormula: [
        "Time Clause Future: When / After / Before / As soon as / Until + PRESENT SIMPLE (V1/s), S + will + V1",
        "Future Continuous (sedang berlangsung di titik waktu depan): At 9 PM tomorrow, S + will be + V-ing",
        "Future Perfect (sudah rampung sebelum batas waktu depan): By next month / By 2030, S + will have + V3",
        "Future Perfect Continuous: By next June, S + will have been + V-ing + for [durasi]",
      ],
      triggerWords: [
        "as soon as / when / before / until + Present Simple",
        "at this time tomorrow -> will be + V-ing",
        "by next year / by the time + V1 -> will have + V3",
        "by ... for [durasi] -> will have been + V-ing",
      ],
      forbiddenRules: [
        "Hindari menaruh 'will' tepat setelah konjungsi waktu (when, before, after, as soon as, until, once). Gunakan Present Simple.",
        "Hindari memakai 'will + V1' biasa bila ada penanda target selesai 'By + waktu depan' (wajib 'will have + V3').",
        "Hindari menaruh 'will' setelah 'if' pada Conditional Tipe 1 (wajib 'If + Present Simple, will + V1').",
      ],
      contrastPairs: [
        {
          wrong: "I will call you as soon as I will land in Singapore.",
          right: "I will call you as soon as I land in Singapore.",
          why: "Di dalam time clause 'as soon as...', kata 'will' dilarang; gunakan Present Simple 'land'.",
        },
        {
          wrong: "By December 2027, the engineers will finish the subway tunnel.",
          right: "By December 2027, the engineers will have finished the subway tunnel.",
          why: "Penanda batas waktu depan 'By December 2027' menuntut Future Perfect (will have + V3).",
        },
        {
          wrong: "At 8 PM tomorrow, we will have dinner at the conference hall.",
          right: "At 8 PM tomorrow, we will be having dinner at the conference hall.",
          why: "Titik jam spesifik di masa depan ('At 8 PM tomorrow') menunjukkan aksi sedang berlangsung (Future Continuous).",
        },
      ],
    },
  },

  // =========================================================================
  // DOMAIN 5: ADVANCED SYNTAX B2 - C1 (5 TOPIK)
  // =========================================================================
  {
    id: "ex-adv-passive-causative",
    code: "17",
    domainId: "advanced_syntax",
    title: "Passive Voice & Causative Verbs (Have/Get/Make/Let)",
    shortTitle: "Passive & Causative",
    cefrLevel: "B1 - B2",
    tone: "c-crimson",
    summary:
      "Rumus wajib Be + V3 untuk semua tenses pasif, larangan mempasifkan kata kerja intransitif, serta beda Causative Aktif vs Pasif.",
    focusRule: "Passive = Be + V3 | Have/Get + Benda + V3",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: [
      "modul-29-passive-voice",
      "modul-c1-causatives-clefts",
    ],
    cheatSheet: {
      coreFormula: [
        "Passive Inti: Be (am/is/are/was/were/be/been/being) + V3 (Past Participle)",
        "Causative Aktif (menyuruh ORANG): have / make / let + Person + V1 Murni | get + Person + TO V1",
        "Causative Pasif (meminta BENDA dikerjakan): have / get + Thing + V3",
        "Modal Passive: Modal + be + V3 | Continuous Passive: am/is/are/was/were + being + V3",
      ],
      triggerWords: [
        "by [pelaku] -> cek Passive (Be + V3)",
        "have / make / let + orang + V1 (tanpa to)",
        "get + orang + to V1",
        "have / get + benda + V3",
        "happen / occur / arrive / exist (Intransitif: hindari pasif)",
      ],
      forbiddenRules: [
        "Hindari mempasifkan Intransitive Verb (happen, occur, arrive, appear, die, consist, belong). Tidak baku: 'The accident was happened'.",
        "Hindari menaruh 'to' setelah make/let/have (aktif). Tidak baku: 'She made him to apologize' (wajib 'apologize').",
        "Hindari memakai V1 pada Causative Pasif (Objek Benda). Tidak baku: 'I had my car repair' (wajib 'repaired').",
      ],
      contrastPairs: [
        {
          wrong: "The earthquake was happened before dawn.",
          right: "The earthquake happened before dawn.",
          why: "Happen adalah kata kerja intransitif (tidak butuh objek), sehingga mustahil dibuat menjadi bentuk pasif.",
        },
        {
          wrong: "The director made the interns to rewrite the summary.",
          right: "The director made the interns rewrite the summary.",
          why: "Causative 'make + person' wajib diikuti Bare Infinitive (V1 tanpa 'to').",
        },
        {
          wrong: "We must get the laboratory instruments calibrate today.",
          right: "We must get the laboratory instruments calibrated today.",
          why: "Objeknya benda ('laboratory instruments') yang menerima aksi kalibrasi, jadi wajib V3 ('calibrated').",
        },
      ],
    },
  },
  {
    id: "ex-adv-clauses-appositive",
    code: "18",
    domainId: "advanced_syntax",
    title: "Adjective Clauses, Noun Clauses & Appositives",
    shortTitle: "Clauses & Appositive",
    cefrLevel: "B2",
    tone: "c-crimson",
    summary:
      "Membedakan who/whom/whose/which/that, larangan 'that' setelah koma, Noun Clause sebagai Subjek/Objek, dan Appositive tanpa verb.",
    focusRule: "No 'That' After Comma | Appositive Bukan Verb",
    defaultQuestionCount: 10,
    recommendedMinutes: 10,
    curriculumModuleIds: [
      "modul-32-relative-clauses",
      "modul-33-noun-clauses-embedded-questions",
      "modul-b1-reported-speech",
    ],
    cheatSheet: {
      coreFormula: [
        "Relative Pronoun: who + Verb (orang subjek) | whom + S + V (orang objek) | whose + Noun (kepemilikan) | which (benda)",
        "Non-Defining Clause (diapit koma): HANYA boleh pakai 'who' atau 'which' (tidak boleh pakai 'that')",
        "Appositive (penjelas benda diapit koma): Subject, [Noun Phrase tanpa Verb], Verb utama",
        "Noun Clause sebagai Subjek: [That / What / Whether + S + V] + VERB TUNGGAL",
      ],
      triggerWords: [
        "who + V vs whom + S + V",
        "whose + Noun",
        ", which ... (setelah koma wajib which)",
        "in which / at which = where",
        "What + S + V + IS (singular)",
      ],
      forbiddenRules: [
        "Hindari memakai 'that' setelah koma (Non-Defining) atau setelah preposisi. Tidak baku: ', that is located...', 'in that'.",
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
    code: "19",
    domainId: "advanced_syntax",
    title: "Participle Clauses, Clause Reduction & Dangling Modifiers",
    shortTitle: "Participle & Reduction",
    cefrLevel: "B2 - C1",
    tone: "c-crimson",
    summary:
      "Meringkas klausa menjadi V-ing (aktif) atau V3 (pasif) serta mendeteksi Dangling Modifier agar subjek setelah koma selalu cocok.",
    focusRule: "Aktif -> V-ing | Pasif -> V3 | Subjek Koma Wajib Cocok",
    defaultQuestionCount: 10,
    recommendedMinutes: 10,
    curriculumModuleIds: [
      "modul-35-participle-clauses-register-mastery",
      "modul-17-participle-adjectives",
    ],
    cheatSheet: {
      coreFormula: [
        "Reduksi Aktif: [Who/Which + Verb Aktif] -> hilangkan connector + ubah jadi V-ing (Students studying hard...)",
        "Reduksi Pasif: [Who/Which + Be + V3] -> hilangkan connector & be + sisakan V3 (Data collected in 2025...)",
        "Perfect Participle (aksi terjadi lebih dulu): Having + V3 (aktif) | Having been + V3 (pasif)",
        "Hukum Anti-Dangling Modifier: Subjek tepat setelah koma WAJIB menjadi pelaku/penerima aksi Participle di depan!",
      ],
      triggerWords: [
        "V-ing ..., Subject (pelaku aktif)",
        "V3 ..., Subject (penerima pasif)",
        "Having + V3 ..., Subject",
        "Published in / Located in / Designed for + koma + Benda",
      ],
      forbiddenRules: [
        "Hindari membiarkan subjek setelah koma tidak cocok dengan Participle di awal (Dangling Modifier). Tidak baku: 'Walking to school, the rain soaked my bag.'",
        "Hindari memakai V-ing untuk makna pasif atau V3 untuk makna aktif! Salah: 'The letter writing by him' (wajib 'written').",
        "Hindari lupa Finite Verb utama setelah mereduksi klausa! 'The bridge built in 1920.' adalah fragment.",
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
          wrong: "Having finish the audit, the accountant sent the summary.",
          right: "Having finished the audit, the accountant sent the summary.",
          why: "Perfect Participle selalu berpola 'Having + V3', bukan 'Having + V1'.",
        },
      ],
    },
  },
  {
    id: "ex-adv-conditionals-wish",
    code: "20",
    domainId: "advanced_syntax",
    title: "Conditionals (0-3, Mixed), Inverted If & Wish/If Only",
    shortTitle: "Conditionals & Wish",
    cefrLevel: "B2",
    tone: "c-crimson",
    summary:
      "Pasangan mutlak Conditional 1/2/3 & Mixed, inversi tanpa 'If' (Should/Were/Had), serta pergeseran mundur 1 tense pada Wish & As if.",
    focusRule: "Tipe 2: Were/V2 <-> Would V1 | Tipe 3: Had V3 <-> Would Have V3",
    defaultQuestionCount: 10,
    recommendedMinutes: 10,
    curriculumModuleIds: ["modul-30-conditionals-logic"],
    cheatSheet: {
      coreFormula: [
        "Type 1 (Mungkin nyata): If + V1/s, S + will/can/may + V1  |  Inversi: Should + S + V1, ...",
        "Type 2 (Khayalan SEKARANG): If + V2 / WERE (semua subjek), S + would/could + V1  |  Inversi: Were + S + ..., ...",
        "Type 3 (Penyesalan LAMPAU): If + had + V3, S + would/could + have + V3  |  Inversi: Had + S + V3, ...",
        "Wish / If Only: harap sekarang -> V2 / were | sesal lampau -> had + V3 | ingin perubahan perilaku -> would + V1",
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
    id: "ex-adv-subjunctive-inversion",
    code: "21",
    domainId: "advanced_syntax",
    title: "Subjunctive Mood & Negative/Place Inversion (C1)",
    shortTitle: "Subjunctive & Inversi",
    cefrLevel: "C1",
    tone: "c-crimson",
    summary:
      "Dua senjata skor puncak TOEFL & IELTS Band 8+: Subjunctive (suggest/insist/essential that S + V1 murni) dan Inversi kata negatif di awal kalimat.",
    focusRule: "Subjunctive: that S + V1/Be | Negatif di Awal: Aux + S + V",
    defaultQuestionCount: 10,
    recommendedMinutes: 10,
    curriculumModuleIds: ["modul-34-subjunctive-and-inversion"],
    cheatSheet: {
      coreFormula: [
        "Mandative Subjunctive: [suggest/recommend/insist/demand/require/propose] atau [It is essential/vital/imperative/urgent] + that + S + V1 MURNI / BE / NOT V1",
        "Negative Inversion (Awal Kalimat): [Never / Rarely / Seldom / Hardly / Scarcely / Little / Not only / Only after / Not until / Under no circumstances] + AUXILIARY + S + Verb",
        "Place Inversion: [Prepositional Phrase of Place di awal, tanpa koma] + Verb (be/stand/lie) + Subject",
      ],
      triggerWords: [
        "recommend / suggest / insist / demand / require + that",
        "essential / imperative / vital / crucial + that",
        "Not only + Aux + S + V",
        "Rarely / Never / Seldom / Little + Aux + S + V",
        "Hardly had ... when | No sooner had ... than",
      ],
      forbiddenRules: [
        "Hindari menambahkan -s, -ed, atau am/is/are pada kata kerja Subjunctive. Tidak baku: 'It is vital that he submits / is present' (wajib 'submit / be present').",
        "Hindari memakai 'don't/doesn't' untuk negasi Subjunctive! Cukup 'not + V1' ('recommended that she not sign').",
        "Hindari lupa membalik Aux + S saat kata negatif (Never, Rarely, Not only, Only then) ditaruh di awal kalimat!",
        "Hindari memasangkan 'No sooner' dengan 'when'. Wajib 'No sooner ... than' dan 'Hardly/Scarcely ... when'.",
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
          wrong: "No sooner had the plane landed when the storm began.",
          right: "No sooner had the plane landed than the storm began.",
          why: "Pasangan tetap 'No sooner' adalah 'than', bukan 'when'.",
        },
      ],
    },
  },

  // =========================================================================
  // DOMAIN 6: TOEFL STRUCTURE & IELTS GRAMMAR/LEXIS (3 TOPIK)
  // =========================================================================
  {
    id: "ex-exam-toefl-incomplete",
    code: "22",
    domainId: "exam_structure",
    title: "TOEFL Structure Part A: Incomplete Sentences (5-Second Scan)",
    shortTitle: "TOEFL Part A: Structure",
    cefrLevel: "B2 - C1",
    tone: "c-dune",
    summary:
      "Latihan cepat memindai Subject, Finite Verb, Connector, Appositive, dan Inversion pada soal Structure Part A (Nomor 1-15 TOEFL).",
    focusRule: "Cek S + V Utama dulu -> Cek Jumlah Connector",
    defaultQuestionCount: 10,
    recommendedMinutes: 8,
    curriculumModuleIds: [
      "modul-22-clause-anatomy",
      "modul-24-subject-verb-agreement-advanced",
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
    code: "23",
    domainId: "exam_structure",
    title: "TOEFL Written Expression Part B: Error Recognition [A][B][C][D]",
    shortTitle: "TOEFL Part B: Error [A-D]",
    cefrLevel: "B2 - C1",
    tone: "c-dune",
    summary:
      "Format asli TOEFL Nomor 16-40: menemukan 1 frasa bergaris bawah [A]/[B]/[C]/[D] yang salah secara gramatika, derivasi, atau paralelisme.",
    focusRule: "Periksa Word Form, SVA, Parallel, Pronoun & Preposisi",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: [
      "modul-25-sentence-errors-elimination",
      "modul-19-adverbs-placement",
      "modul-29-passive-voice",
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
        "make (ciptakan) vs do (tugas/kerja)",
      ],
      forbiddenRules: [
        "Hindari menulis 'almost students' (tanpa all/every). Wajib 'most students' atau 'almost all students'.",
        "Hindari menulis 'another + Noun Jamak'. Tidak baku: 'another books' (wajib 'other books' atau 'another book').",
        "Hindari menulis 'alike + Noun'. Tidak baku: 'alike her sister' (wajib 'like her sister'; 'alike' hanya setelah verb: 'They look alike').",
        "Hindari menulis 'hundreds of thousands dollar' (lupa -s pada dollar) atau 'five-stars hotel' (kata sifat majemuk tanpa -s: 'five-star hotel').",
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
  {
    id: "ex-exam-ielts-grammar-lexis",
    code: "24",
    domainId: "exam_structure",
    title: "IELTS Band 7.5 - 8.5: Complex Grammar, Hedging & Collocations",
    shortTitle: "IELTS Grammar & Lexis",
    cefrLevel: "B2 - C1+",
    tone: "c-dune",
    summary:
      "Meningkatkan skor Grammatical Range & Lexical Resource IELTS: akurasi kolokasi akademis, hedging objektif, dan variasi klausa kompleks.",
    focusRule: "Academic Collocation + Complex Clause + No Informal Cliché",
    defaultQuestionCount: 10,
    recommendedMinutes: 9,
    curriculumModuleIds: [
      "modul-35-participle-clauses-register-mastery",
      "modul-21-dependent-prepositions",
      "modul-34-subjunctive-and-inversion",
    ],
    cheatSheet: {
      coreFormula: [
        "Academic Collocations Wajib: conduct/carry out research (bukan do a research), pose a threat, mitigate the impact, bridge the gap, exert pressure on",
        "Hedging Akademis (IELTS Task 2): tends to, appears to, is widely regarded as, may partially account for (hindari generalisasi mutlak 'always / everybody')",
        "Task 1 Trend Grammar: experienced a sharp rise IN (Noun) vs rose sharply BY (selisih) / TO (angka akhir)",
      ],
      triggerWords: [
        "conduct research / play a pivotal role in",
        "rise by 15% (selisih) vs rise to 60% (angka akhir)",
        "account for / constitute / comprise (tanpa 'of')",
        "Not only does ..., but it also ...",
        "whereas / while (kontras data Task 1)",
      ],
      forbiddenRules: [
        "Hindari menulis 'comprise of' pada bentuk aktif. Gunakan 'comprise [parts]' atau 'consist of [parts]'.",
        "Hindari memakai 'a research' atau 'make a research'! Research adalah uncountable; gunakan 'conduct research'.",
        "Hindari menaruh 'Despite' diikuti klausa atau menulis 'On the other hand' tanpa argumen sisi pertama sebelumnya.",
        "Hindari salah preposisi data Task 1: kenaikan sebesar 10% = 'increased by 10%' (bukan 'increased to 10%').",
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
];

export const STRUCTURED_EXERCISES_META: ExerciseTopicMeta[] = EXERCISE_TOPICS;

export const ASSESSMENT_BATTERIES: AssessmentBatteryMeta[] = [
  {
    id: "assess-foundation-a1-a2",
    code: "ASSESS-01",
    category: "foundation",
    title: "Evaluasi Fondasi Level 0 ke A2",
    subtitle:
      "Uji ketuntasan fondasi dasar: To Be nominal vs verbal, Do/Does/Did, 5W1H, Countable/Uncountable Noun, dan Pronoun Cases.",
    cefrBand: "Level 0 - A2",
    tone: "c-rose",
    questionCount: 20,
    timeLimitMinutes: 18,
    passingScore: 75,
    scaleType: "cefr",
    topicIds: [
      "ex-zero-pronouns-tobe",
      "ex-zero-aux-do-have",
      "ex-zero-5w1h-word-order",
      "ex-pos-noun-countability",
      "ex-pos-pronoun-cases",
    ],
    tags: ["PG 75%", "20 Soal", "18 Menit", "5 Topik Fondasi"],
  },
  {
    id: "assess-concordance-b1",
    code: "ASSESS-02",
    category: "grammar",
    title: "Evaluasi Kelas Kata, S-V-O & Concordance",
    subtitle:
      "Menguji hukum pasangan kata: Gerund vs To-V1, Modal, Adj/Adv, Preposisi vs Konjungsi, Pola Kalimat, SVA, Comparison, dan Paralelisme.",
    cefrBand: "A2 - B1+",
    tone: "c-dune",
    questionCount: 20,
    timeLimitMinutes: 20,
    passingScore: 75,
    scaleType: "cefr",
    topicIds: [
      "ex-pos-verb-gerund-infinitive",
      "ex-pos-modals-perfective",
      "ex-pos-adj-adv-derivative",
      "ex-pos-preposition-conjunction",
      "ex-sent-svo-patterns",
      "ex-sent-concordance-sva",
      "ex-sent-comparison-preference",
      "ex-sent-parallel-elliptical",
    ],
    tags: ["PG 75%", "20 Soal", "20 Menit", "8 Topik Inti"],
  },
  {
    id: "assess-tenses-b2",
    code: "ASSESS-03",
    category: "grammar",
    title: "Evaluasi Master 16 Tenses & Voice",
    subtitle:
      "Ujian ketepatan logika waktu Present, Past, Future, Time Clauses, serta transformasi Passive dan Causative Verbs.",
    cefrBand: "B1 - B2",
    tone: "c-graphite",
    questionCount: 20,
    timeLimitMinutes: 20,
    passingScore: 75,
    scaleType: "cefr",
    topicIds: [
      "ex-tense-present-matrix",
      "ex-tense-past-matrix",
      "ex-tense-future-matrix",
      "ex-adv-passive-causative",
    ],
    tags: ["PG 75%", "20 Soal", "20 Menit", "Timeline & Voice"],
  },
  {
    id: "assess-advanced-c1",
    code: "ASSESS-04",
    category: "grammar",
    title: "Evaluasi Sintaks Lanjutan B2 - C1",
    subtitle:
      "Kalibrasi struktur tingkat lanjut: Clauses, Appositive, Participle Reduction, Dangling Modifier, Conditional/Wish, Subjunctive & Inversi.",
    cefrBand: "B2 - C1",
    tone: "c-mauve",
    questionCount: 20,
    timeLimitMinutes: 22,
    passingScore: 80,
    scaleType: "cefr",
    topicIds: [
      "ex-adv-passive-causative",
      "ex-adv-clauses-appositive",
      "ex-adv-participle-reduction",
      "ex-adv-conditionals-wish",
      "ex-adv-subjunctive-inversion",
    ],
    tags: ["PG 80%", "20 Soal", "22 Menit", "Sintaks C1"],
  },
  {
    id: "assess-toefl-swe",
    code: "TOEFL-SWE",
    category: "toefl",
    title: "TOEFL ITP: Structure & Written Expression CBT",
    subtitle:
      "Jalur khusus TOEFL ITP Institutional (Skor 310-677 / Section 2: 31-68) untuk LPDP domestik, BUMN, CPNS & kampus Indonesia. Terpisah dari TOEFL iBT 2026.",
    cefrBand: "TOEFL ITP 550+",
    tone: "c-crimson",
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
  {
    id: "assess-ielts-gra-lexis",
    code: "IELTS-GRA",
    category: "ielts",
    title: "IELTS Grammar Range & Academic Lexis CBT",
    subtitle:
      "Uji ketepatan struktur kompleks, preposisi tren Task 1, kolokasi akademis, dan hedging objektif menuju target Band 7.5 - 8.5.",
    cefrBand: "Band 7.5 - 8.5",
    tone: "c-dune",
    questionCount: 20,
    timeLimitMinutes: 20,
    passingScore: 80,
    scaleType: "ielts_gra",
    topicIds: [
      "ex-pos-preposition-conjunction",
      "ex-sent-parallel-elliptical",
      "ex-adv-clauses-appositive",
      "ex-adv-participle-reduction",
      "ex-adv-conditionals-wish",
      "ex-adv-subjunctive-inversion",
      "ex-exam-ielts-grammar-lexis",
    ],
    tags: ["PG 80%", "20 Soal", "20 Menit", "Estimasi Band"],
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
  { topicId: "ex-zero-pronouns-tobe", keywords: ["to be", "pronoun", "nominal"] },
  { topicId: "ex-zero-aux-do-have", keywords: ["do/does", "did", "auxiliary", "have/has"] },
  { topicId: "ex-zero-5w1h-word-order", keywords: ["5w1h", "word order", "question", "kalimat tanya"] },
  { topicId: "ex-pos-noun-countability", keywords: ["noun", "countable", "uncountable", "nomina", "plural", "article"] },
  { topicId: "ex-pos-pronoun-cases", keywords: ["possessive", "reflexive", "object pronoun"] },
  { topicId: "ex-pos-verb-gerund-infinitive", keywords: ["gerund", "infinitive", "to v1", "v-ing", "stative"] },
  { topicId: "ex-pos-modals-perfective", keywords: ["modal", "must have", "should have", "used to"] },
  { topicId: "ex-pos-adj-adv-derivative", keywords: ["adjective", "adverb", "derivative", "word form", "osascomp"] },
  { topicId: "ex-pos-preposition-conjunction", keywords: ["preposition", "conjunction", "despite", "although", "because of"] },
  { topicId: "ex-sent-svo-patterns", keywords: ["svo", "linking", "transitive", "intransitive"] },
  { topicId: "ex-sent-concordance-sva", keywords: ["subject-verb", "agreement", "concord", "sva", "neither"] },
  { topicId: "ex-sent-comparison-preference", keywords: ["comparative", "superlative", "comparison", "prefer"] },
  { topicId: "ex-sent-parallel-elliptical", keywords: ["parallel", "elliptical", "correlative", "both"] },
  { topicId: "ex-tense-present-matrix", keywords: ["present simple", "present continuous", "present perfect", "since", "for"] },
  { topicId: "ex-tense-past-matrix", keywords: ["past simple", "past continuous", "past perfect"] },
  { topicId: "ex-tense-future-matrix", keywords: ["future", "will", "going to", "sequence of tense"] },
  { topicId: "ex-adv-passive-causative", keywords: ["passive", "pasif", "causative", "have something done"] },
  { topicId: "ex-adv-clauses-appositive", keywords: ["noun clause", "adjective clause", "relative", "appositive", "which", "whom"] },
  { topicId: "ex-adv-participle-reduction", keywords: ["participle", "reduction", "reduced clause"] },
  { topicId: "ex-adv-conditionals-wish", keywords: ["conditional", "if clause", "wish", "if only", "type 3"] },
  { topicId: "ex-adv-subjunctive-inversion", keywords: ["subjunctive", "inversion", "inversi", "not only", "suggest that"] },
  { topicId: "ex-exam-toefl-incomplete", keywords: ["toefl", "incomplete sentence", "swe"] },
  { topicId: "ex-exam-toefl-error-recognition", keywords: ["error recognition", "written expression", "grammar doctor"] },
  { topicId: "ex-exam-ielts-grammar-lexis", keywords: ["ielts", "collocation", "register", "cohesion", "academic", "reading", "listening"] },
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

  return recs.sort((a, b) => b.severity - a.severity).slice(0, limit);
}
