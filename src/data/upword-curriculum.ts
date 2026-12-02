export type CurriculumErrorTag =
  | 'SUBJ-MISSING'
  | 'CASE-SUBJ-OBJ'
  | 'TOBE-PLUS-VERB'
  | 'SVA-BASIC'
  | 'SVA-INTERVENING'
  | 'DO-DOUBLE-MARK'
  | 'ARTICLE-PLURAL'
  | 'PP-VS-PS'
  | 'VERB-PATTERN'
  | 'FRAGMENT-RUNON'
  | 'PASSIVE-VOICE'
  | 'CLAUSE-ORDER'
  | 'WORD-FORM'
  | 'PARALLELISM';

export interface TopicSection {
  stepNumber: string;
  title?: string;
  explanation: string;
  formula?: string;
  examples?: Array<{
    sentence: string;
    translation: string;
    note?: string;
    isCorrect?: boolean;
  }>;
  contrastiveAnalysis?: {
    incorrectSentence: string;
    correctSentence: string;
    linguisticReason: string;
  };
  commonPitfall?: string;
}

export interface PracticeQuestion {
  id: string;
  category: 'Word Classes' | 'Sentence Architecture' | 'Tenses Logic' | 'Complex Structures' | 'Exam Readiness';
  difficulty: 'Dasar' | 'Menengah' | 'Lanjutan';
  question: string;
  context?: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  ruleReference: string;
  errorTag?: CurriculumErrorTag;
}

export interface ErrorCorrectionTask {
  id: string;
  flawedSentence: string;
  flawLocation: string;
  correctedSentence: string;
  linguisticExplanation: string;
  acceptedVariations?: string[];
  acceptedFixes?: string[];
  errorTag?: CurriculumErrorTag;
}

export interface ExamBridge {
  ieltsApplication: string;
  toeflApplication: string;
  scoringImpact: string;
}

export interface DecisionTreeNode {
  step: string;
  question: string;
  branches: Array<{
    condition: string;
    outcome: string;
    rule: string;
  }>;
}

export interface RegisterLadder {
  informal: string;
  standard: string;
  academicHigh: string;
  analysis: string;
}

export interface LearningTopic {
  id: string;
  stageNumber: number;
  stageName: string;
  categoryKey: 'Word Classes' | 'Sentence Architecture' | 'Tenses Logic' | 'Complex Structures' | 'Exam Readiness';
  moduleNumber: number | string;
  title: string;
  subtitle: string;
  levelBadge: string;
  estimatedMinutes: number;
  usedInExams: string[];
  prerequisite?: string;
  isOptionalEnrichment?: boolean;
  contentRevision?: number;
  advancedTerminology?: { term: string; plainLabel: string; note: string }[];
  freeProductionPrompt?: {
    instruction: string;
    exampleStarter: string;
    rubricChecks: [string, string, string];
    targetSentenceCount: number;
  };
  mentalModelIntro: string;
  coreConceptSummary: string;
  decisionTree?: DecisionTreeNode[];
  registerLadder?: RegisterLadder;
  canDoChecklist?: string[];
  pocketAxioms?: string[];
  sections: TopicSection[];
  examBridge: ExamBridge;
  goldenRules: string[];
  questions: PracticeQuestion[];
  errorCorrectionTasks: ErrorCorrectionTask[];
}

export const UPWORD_CURRICULUM: LearningTopic[] = [
  {
    "id": "modul-a1-prolog-grammar-map",
    "stageNumber": 1,
    "stageName": "Fase 1: Foundation (CEFR A1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 1,
    "title": "Prolog Fungsi Grammar Dasar: 4 Kelas Kata Inti & Tulang Punggung S-V-O",
    "subtitle": "Peta visual nol jargon tentang 4 peran kata utama, susunan baku Subjek-Kata Kerja-Objek, dan posisi kata sifat bahasa Inggris",
    "levelBadge": "Fase 1 (A1) · Modul 01",
    "estimatedMinutes": 12,
    "usedInExams": [
      "TOEFL 2026 Build a Sentence",
      "IELTS Writing T1-T2",
      "IELTS Speaking P1-P3"
    ],
    "advancedTerminology": [
      {
        "term": "Content Word Classes (Lexical Categories)",
        "plainLabel": "4 kelas kata pembawa makna utama (Noun, Verb, Adjective, Adverb)",
        "note": "Hampir setiap kalimat bahasa Inggris dibangun dari empat peran kata ini, lalu direkatkan oleh kata fungsi seperti preposisi dan konjungsi."
      },
      {
        "term": "SVO Canonical Word Order",
        "plainLabel": "Urutan baku Subjek + Kata Kerja + Objek + Tempat + Waktu",
        "note": "Bahasa Inggris memiliki urutan kata yang sangat ketat; memindahkan posisi kata sering membuat kalimat kehilangan makna."
      },
      {
        "term": "Head-Final Noun Phrase (Modifier + Head)",
        "plainLabel": "Kata sifat selalu di DEPAN kata benda (kebalikan hukum DM Indonesia)",
        "note": "Di bahasa Indonesia kita menulis \"kopi panas\", sedangkan di bahasa Inggris sifatnya maju ke depan: \"hot coffee\"."
      }
    ],
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat pendek tentang rutinitasmu hari ini dengan pola lengkap [Subjek + Kata Kerja + Objek + Tempat/Waktu] dan gunakan minimal dua pasangan [Kata Sifat + Kata Benda] (mis. \"warm coffee\", \"new notebook\").",
      "exampleStarter": "I drink warm coffee in the kitchen every morning. My sister reads a short book at the library on Friday. We buy fresh fruit at the local market.",
      "rubricChecks": [
        "Setiap kalimat mengikuti tulang punggung utuh: Subjek + Kata Kerja + Objek (+ Tempat sebelum Waktu).",
        "Kata sifat selalu diletakkan SEBELUM kata benda yang dijelaskan (\"warm coffee\", bukan \"coffee warm\").",
        "Keterangan cara/tempat/waktu tidak menyela di antara Kata Kerja dan Objek langsungnya."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Banyak pemula langsung merasa bingung saat belajar grammar karena langsung disodori puluhan istilah teknis sebelum tahu fungsi tiap kata di dalam kalimat. Padahal, kamu cukup melihat kalimat bahasa Inggris seperti susunan balok Lego dengan empat warna peran utama: Benda/Pelaku (Noun), Aksi/Status (Verb), Sifat (Adjective), dan Keterangan Cara/Tempat/Waktu (Adverb).\n\nDi modul prolog pembuka ini, kamu akan memegang peta besar bagaimana keempat peran kata itu saling mengunci di atas tulang punggung S + V + O, mengapa bahasa Inggris membalik posisi kata sifat dibanding bahasa Indonesia, serta gambaran singkat lima kata penghubung dasar untuk menyambung ide.",
    "coreConceptSummary": "Empat kelas kata pembawa makna utama adalah: Noun (nama orang, benda, tempat, ide), Verb (aksi atau status), Adjective (menerangkan sifat Noun), dan Adverb (menerangkan cara, frekuensi, tempat, atau waktu dari Verb).\n\nTulang punggung baku kalimat pernyataan bahasa Inggris adalah [Subjek + Kata Kerja + Objek + Tempat + Waktu] (\"She studies English at the library every evening\"). Hindari menyisipkan keterangan waktu atau tempat di antara Kata Kerja dan Objek. Selain itu, bahasa Inggris selalu menaruh Kata Sifat di DEPAN Kata Benda (\"a quiet room\", bukan \"a room quiet\").",
    "decisionTree": [
      {
        "step": "Langkah 1: Kenali Peran Kata yang Kamu Butuhkan",
        "question": "Kata tersebut menyebut siapa/apa, aksinya, sifat bendanya, atau cara/waktu aksinya?",
        "branches": [
          {
            "condition": "Siapa/Apa (Pelaku atau Benda)",
            "outcome": "Gunakan Noun (student, coffee, station, report)",
            "rule": "Menempati slot Subjek atau Objek kalimat."
          },
          {
            "condition": "Apa yang dilakukan / statusnya",
            "outcome": "Gunakan Verb (read, work, open, is/are)",
            "rule": "Menjadi mesin penggerak wajib di setiap kalimat."
          },
          {
            "condition": "Menjelaskan benda vs menjelaskan cara aksi",
            "outcome": "Sifat benda = Adjective (clear, fast) | Cara aksi = Adverb (clearly, quickly)",
            "rule": "Contoh: \"a clear plan\" (Adjective) vs \"She speaks clearly\" (Adverb)."
          }
        ]
      },
      {
        "step": "Langkah 2: Kunci Urutan Balok Kalimat",
        "question": "Sudahkah urutannya mengikuti S + V + O + Tempat + Waktu dan Adjective + Noun?",
        "branches": [
          {
            "condition": "Ada kata sifat + kata benda",
            "outcome": "Taruh Kata Sifat di DEPAN Kata Benda",
            "rule": "Contoh: \"a modern library\" (bukan \"a library modern\")."
          },
          {
            "condition": "Ada objek, tempat, dan waktu bersamaan",
            "outcome": "Objek menempel tepat di belakang Verb, lalu Tempat, lalu Waktu di ujung",
            "rule": "Contoh: \"I drink tea at home every morning.\""
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "I drink hot tea at home every morning.",
      "standard": "My team reviews weekly reports at the office on Monday.",
      "academicHigh": "City planners build clean parks near residential zones each year.",
      "analysis": "Dari percakapan santai hingga kalimat esai formal, tulang punggung S + V + O + Tempat + Waktu dan pola Adjective + Noun tetap sama persis."
    },
    "canDoChecklist": [
      "Mampu membedakan fungsi Noun, Verb, Adjective, dan Adverb di dalam kalimat sederhana.",
      "Mampu menyusun kalimat pernyataan berpola S + V + O + Tempat + Waktu tanpa memisahkan Verb dan Objek.",
      "Mampu menempatkan Kata Sifat di depan Kata Benda serta mengenali preview konektor and, but, or, because, so."
    ],
    "pocketAxioms": [
      "4 Balok Inti: Noun (benda/pelaku), Verb (aksi/status), Adjective (sifat benda), Adverb (cara/tempat/waktu).",
      "Urutan Emas: Subjek + Kata Kerja + Objek + Tempat + Waktu. Jangan pisahkan Kata Kerja dari Objeknya!",
      "Hukum Terbalik Indonesia: Kata Sifat SELALU di depan Kata Benda (\"fresh water\", bukan \"water fresh\")."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "4 Peran Kata Inti: Noun, Verb, Adjective & Adverb",
        "explanation": "Bayangkan satu kalimat seperti tim kerja dengan empat peran jelas. Noun adalah tokoh atau bendanya (teacher, bus, email, city). Verb adalah mesin aksinya atau statusnya (writes, arrives, is). Adjective memberi warna atau sifat pada Noun (helpful, crowded, short). Adverb memberi keterangan cara, tempat, atau waktu pada Verb (carefully, here, yesterday). Mengenali empat peran ini membuat semua pelajaran grammar berikutnya terasa jauh lebih logis.",
        "formula": "Noun (Siapa/Apa) + Verb (Aksi/Status) + Adjective (Sifat Benda) + Adverb (Cara/Tempat/Waktu)",
        "examples": [
          {
            "sentence": "The new student reads every email carefully.",
            "translation": "Mahasiswa baru itu membaca setiap email dengan saksama.",
            "note": "new (Adjective) + student (Noun) + reads (Verb) + every email (Noun/Objek) + carefully (Adverb).",
            "isCorrect": true
          },
          {
            "sentence": "A fast train reaches the central station early.",
            "translation": "Kereta cepat tiba di stasiun pusat lebih awal.",
            "note": "fast (Adjective) menerangkan train (Noun); early (Adverb) menerangkan reaches (Verb).",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Memakai bentuk kata benda atau kata sifat pada tempat yang butuh kata kerja, atau lupa memasukkan kata kerja sama sekali."
      },
      {
        "stepNumber": "02",
        "title": "Tulang Punggung Kalimat Inggris: S + V + O + Tempat + Waktu",
        "explanation": "Dalam bahasa Indonesia, urutan kata cukup longgar (\"Saya kemarin di kampus minum kopi\"). Dalam bahasa Inggris, tulang punggung kalimat jauh lebih ketat: Subjek (S) + Kata Kerja (V) + Objek (O) harus berdiri rapat tanpa disela keterangan tempat atau waktu. Setelah Objek beres, baru letakkan Tempat terlebih dulu, lalu Waktu di bagian paling belakang.",
        "formula": "Subjek (S) + Kata Kerja (V) + Objek (O) + Tempat (Place) + Waktu (Time)",
        "examples": [
          {
            "sentence": "Nadia writes her study notes in the library every afternoon.",
            "translation": "Nadia menulis catatan belajarnya di perpustakaan setiap sore.",
            "note": "Urutan persis: Nadia (S) + writes (V) + her study notes (O) + in the library (Tempat) + every afternoon (Waktu).",
            "isCorrect": true
          },
          {
            "sentence": "We check the bus schedule on our phones before class.",
            "translation": "Kami memeriksa jadwal bus di ponsel kami sebelum kelas.",
            "note": "Verb \"check\" langsung bertemu Objek \"the bus schedule\" tanpa dipotong keterangan tempat.",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "I drink every morning hot coffee in the kitchen.",
          "correctSentence": "I drink hot coffee in the kitchen every morning.",
          "linguisticReason": "Keterangan waktu (\"every morning\") tidak boleh membelah Kata Kerja (\"drink\") dan Objek (\"hot coffee\"); taruh Tempat lalu Waktu di belakang Objek."
        }
      },
      {
        "stepNumber": "03",
        "title": "Urutan Baku Adjective + Noun & Preview Penghubung Mini",
        "explanation": "Di bahasa Indonesia, kata yang diterangkan berada di depan (\"buku baru\", \"kopi panas\"). Bahasa Inggris membalik aturan ini: Kata Sifat (Adjective) WAJIB berdiri di DEPAN Kata Benda (Noun) -> \"a new book\", \"hot coffee\". Lalu, ketika kamu ingin menyambung dua kalimat pendek yang sudah berpola S-V-O, cukup selipkan penghubung mini seperti and (menambah), but (berbeda), or (pilihan), because (alasan), atau so (akibat) yang akan kita perdalam di Modul 10.",
        "formula": "[a / an / the / my] + ADJECTIVE + NOUN  |  [S + V + O] + and / but / or / because / so + [S + V + O]",
        "examples": [
          {
            "sentence": "She carries a heavy blue bag to the campus bus stop.",
            "translation": "Dia membawa tas biru yang berat ke halte bus kampus.",
            "note": "Kata sifat \"heavy\" dan \"blue\" sama-sama mendahului kata benda inti \"bag\".",
            "isCorrect": true
          },
          {
            "sentence": "The cafe is small, but it serves fresh bread every day.",
            "translation": "Kafe itu kecil, tetapi menyajikan roti segar setiap hari.",
            "note": "Preview penghubung \"but\" menyambungkan dua kalimat utuh dengan rapi.",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "He bought a laptop new at the store local.",
          "correctSentence": "He bought a new laptop at the local store.",
          "linguisticReason": "Kata sifat (\"new\", \"local\") wajib berada SEBELUM kata benda yang diterangkannya (\"laptop\", \"store\")."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Menguasai 4 peran kata inti dan urutan S-V-O + Adjective-Noun adalah fondasi langsung untuk ketepatan susunan kalimat di IELTS Writing Task 1-2 dan IELTS Speaking.",
      "toeflApplication": "TOEFL iBT 2026 Build a Sentence (skala 1.0-6.0) secara langsung menguji kecepatan merangkai kepingan S + V + O + Tempat + Waktu serta urutan Adjective + Noun tanpa tertukar.",
      "scoringImpact": "Membangun peta mental yang jernih sejak hari pertama agar kamu tidak menghafal aturan grammar secara terpisah-pisah."
    },
    "goldenRules": [
      "Setiap kalimat bahasa Inggris bertumpu pada empat peran kata utama: Noun, Verb, Adjective, dan Adverb.",
      "Kunci urutan baku: Subjek + Kata Kerja + Objek + Tempat + Waktu, dan jangan selipkan waktu/tempat di antara Verb dan Objek.",
      "Selalu letakkan Kata Sifat di DEPAN Kata Benda (\"clear answer\", bukan \"answer clear\")."
    ],
    "questions": [
      {
        "id": "q-mp1-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Dalam kalimat \"The careful driver checks the map daily\", kata \"careful\" berperan sebagai kelas kata apa?",
        "options": [
          "Adjective (menerangkan kata benda \"driver\")",
          "Verb (menyatakan aksi utama)",
          "Adverb (menerangkan waktu kejadian)",
          "Noun (nama benda utama)"
        ],
        "correctAnswer": "Adjective (menerangkan kata benda \"driver\")",
        "explanation": "\"Careful\" berada tepat sebelum kata benda \"driver\" untuk menjelaskan sifat pengemudi tersebut, sehingga berperan sebagai Adjective.",
        "ruleReference": "Modul 01: 4 Peran Kata Inti (Noun, Verb, Adjective, Adverb)",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-mp1-2",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "Pilih kalimat yang mengikuti urutan baku bahasa Inggris (S + V + O + Tempat + Waktu):",
        "options": [
          "Rina practices at home English every evening.",
          "Rina practices English every evening at home in.",
          "Rina every evening practices English at home.",
          "Rina practices English at home every evening."
        ],
        "correctAnswer": "Rina practices English at home every evening.",
        "explanation": "Urutan baku menempatkan Objek (\"English\") tepat setelah Verb (\"practices\"), diikuti Tempat (\"at home\"), lalu Waktu (\"every evening\") di akhir.",
        "ruleReference": "Modul 01: Tulang Punggung S + V + O + Tempat + Waktu",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-mp1-3",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Susunan frasa benda yang benar untuk arti \"sebuah ruang kelas yang tenang\" adalah:",
        "options": [
          "a classroom quiet",
          "quiet a classroom",
          "a quiet classroom",
          "classroom a quiet"
        ],
        "correctAnswer": "a quiet classroom",
        "explanation": "Bahasa Inggris selalu menaruh determiner (\"a\") lalu Kata Sifat (\"quiet\") di depan Kata Benda (\"classroom\"): \"a quiet classroom\".",
        "ruleReference": "Modul 01: Urutan Baku Adjective + Noun",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-mp1-4",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Dalam kalimat \"She answered the question politely\", kata \"politely\" berperan sebagai:",
        "options": [
          "Noun",
          "Adjective",
          "Subject",
          "Adverb (menerangkan cara aksi \"answered\")"
        ],
        "correctAnswer": "Adverb (menerangkan cara aksi \"answered\")",
        "explanation": "\"Politely\" menjelaskan BAGAIMANA cara dia menjawab (\"answered\"), sehingga berfungsi sebagai Adverb.",
        "ruleReference": "Modul 01: Membedakan Adjective vs Adverb",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-mp1-5",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Susun potongan berikut menjadi kalimat yang paling tepat: [every morning] / [writes] / [short emails] / [the coordinator] / [at the office]",
        "options": [
          "The coordinator writes every morning short emails at the office.",
          "The coordinator writes at the office short emails every morning.",
          "The coordinator writes short emails at the office every morning.",
          "The coordinator short emails writes at the office every morning."
        ],
        "correctAnswer": "The coordinator writes short emails at the office every morning.",
        "explanation": "Pola baku S (\"The coordinator\") + V (\"writes\") + O (\"short emails\") + Tempat (\"at the office\") + Waktu (\"every morning\").",
        "ruleReference": "Modul 01: Build a Sentence S + V + O + Place + Time",
        "errorTag": "CLAUSE-ORDER"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-mp1-1",
        "flawedSentence": "I drink every morning warm tea at home.",
        "flawLocation": "every morning warm tea",
        "correctedSentence": "I drink warm tea at home every morning.",
        "linguisticExplanation": "Objek (\"warm tea\") harus menempel langsung setelah kata kerja (\"drink\"), diikuti tempat (\"at home\") lalu waktu (\"every morning\") di akhir kalimat.",
        "acceptedVariations": [
          "Every morning, I drink warm tea at home."
        ],
        "acceptedFixes": [
          "I drink warm tea at home every morning",
          "Every morning, I drink warm tea at home"
        ],
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "ec-mp1-2",
        "flawedSentence": "She bought a notebook blue at the shop small.",
        "flawLocation": "notebook blue ... shop small",
        "correctedSentence": "She bought a blue notebook at the small shop.",
        "linguisticExplanation": "Kata sifat (\"blue\", \"small\") harus berada SEBELUM kata benda yang diterangkannya (\"notebook\", \"shop\").",
        "acceptedVariations": [],
        "acceptedFixes": [
          "She bought a blue notebook at the small shop"
        ],
        "errorTag": "WORD-FORM"
      },
      {
        "id": "ec-mp1-3",
        "flawedSentence": "The teacher explains clearly the lesson in class.",
        "flawLocation": "explains clearly the lesson",
        "correctedSentence": "The teacher explains the lesson clearly in class.",
        "linguisticExplanation": "Jangan selipkan keterangan cara (\"clearly\") di antara kata kerja (\"explains\") dan objek langsungnya (\"the lesson\").",
        "acceptedVariations": [
          "The teacher clearly explains the lesson in class."
        ],
        "acceptedFixes": [
          "The teacher explains the lesson clearly in class",
          "The teacher clearly explains the lesson in class"
        ],
        "errorTag": "CLAUSE-ORDER"
      }
    ]
  },
  {
    "id": "modul-a1-prolog-tenses-map",
    "stageNumber": 1,
    "stageName": "Fase 1: Foundation (CEFR A1)",
    "categoryKey": "Tenses Logic",
    "moduleNumber": 2,
    "title": "Prolog Peta Besar Tenses: Logika 3 Waktu x 4 Lensa Tanpa Hafal 16 Rumus",
    "subtitle": "Memahami kenapa kata kerja Inggris berubah bentuk (V1/V2/V3/V-ing), kompas visual 3 Waktu x 4 Lensa, dan 4 tenses inti penopang ~85% ujian",
    "levelBadge": "Fase 1 (A1) · Modul 02",
    "estimatedMinutes": 12,
    "usedInExams": [
      "IELTS Writing T1-T2",
      "IELTS Speaking P1-P3",
      "TOEFL 2026 Academic Discussion"
    ],
    "prerequisite": "Modul 01 (Prolog Fungsi Grammar Dasar: 4 Kelas Kata Inti & Tulang Punggung S-V-O)",
    "advancedTerminology": [
      {
        "term": "Tense (Time Anchor) vs Aspect (Viewpoint Lens)",
        "plainLabel": "Kombinasi Kapan kejadiannya (3 Waktu) dan Bagaimana wujudnya (4 Lensa)",
        "note": "Alih-alih menghafal 12-16 rumus terpisah, sistem waktu bahasa Inggris sebenarnya hanya persilangan 3 Waktu (Past, Present, Future) x 4 Lensa (Simple, Continuous, Perfect, Perfect Continuous)."
      },
      {
        "term": "Principal Parts of Verbs (V1, V2, V3, V-ing)",
        "plainLabel": "4 wujud perubahan kata kerja (dasar, lampau, selesai/pasif, sedang berlangsung)",
        "note": "Bentuk V1/V2/V3/V-ing bekerja bersama kata bantu (be, do, have, will) untuk menyampaikan informasi waktu secara instan."
      }
    ],
    "freeProductionPrompt": {
      "instruction": "Pakai SATU kata kerja yang sama (misalnya \"study\" atau \"work\") untuk menulis 3 kalimat pendek di 3 waktu berbeda: rutinitas sekarang (Present), kejadian kemarin (Past), dan rencana besok (Future).",
      "exampleStarter": "I study English every night. Yesterday, I studied vocabulary for thirty minutes. Tomorrow, I will study speaking with my partner.",
      "rubricChecks": [
        "Kalimat rutinitas sekarang memakai bentuk dasar V1 (atau V1 + -s/-es untuk he/she/it).",
        "Kalimat kejadian kemarin mengubah kata kerja ke bentuk lampau V2 (\"studied\", \"worked\", \"went\").",
        "Kalimat masa depan memakai penanda depan yang jelas (\"will + V1\" atau \"am going to + V1\")."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Banyak pelajar Indonesia langsung patah semangat saat mendengar \"bahasa Inggris punya 16 tenses\". Kabar baiknya: kamu TIDAK PERLU menghafal 16 rumus mentah! Semua tenses bahasa Inggris sebenarnya hanyalah peta kompas sederhana dari 3 Waktu (Lampau, Kini, Masa Depan) dikali 4 Lensa sudut pandang (Fakta/Rutin, Sedang Berlangsung, Sudah & Berdampak, Durasi Proses).\n\nDi modul prolog kedua ini, kita melihat gambaran besarnya dulu dari ketinggian: kenapa kata kerja Inggris berubah bentuk (V1, V2, V3, V-ing), bagaimana satu kata kerja yang sama (\"study / work\") berubah di kompas 3 x 4, serta mana 4 tenses inti yang menopang sekitar 85% komunikasi dan ujian IELTS/TOEFL 2026.",
    "coreConceptSummary": "Dalam bahasa Indonesia, kata kerja tidak berubah bentuk; kita cukup menambah kata \"kemarin\", \"sedang\", \"sudah\", atau \"akan\". Dalam bahasa Inggris, informasi waktu itu ditanam langsung pada bentuk kata kerja (V1 dasar, V2 lampau, V3 selesai/pasif, V-ing proses) bersama kata bantu (be, have, will).\n\nKompas 3 Waktu (Past, Present, Future) x 4 Lensa (Simple = fakta/rutin, Continuous = sedang berjalan, Perfect = sudah tuntas & berdampak, Perfect Continuous = durasi proses) menjelaskan seluruh sistem tenses tanpa hafalan buta. Fokus prioritas pemula hingga menengah adalah 4 Tenses Inti (~85% pemakaian nyata): Simple Present, Simple Past, Present Perfect, dan Future (will / be going to).",
    "decisionTree": [
      {
        "step": "Langkah 1: Tentukan Waktunya (Kapan?)",
        "question": "Apakah kejadiannya di Masa Lalu (Past), Masa Kini/Rutin (Present), atau Masa Depan (Future)?",
        "branches": [
          {
            "condition": "Rutin / fakta umum sekarang",
            "outcome": "Jalur Present (V1 / V-s atau am/is/are + V-ing)",
            "rule": "Contoh: She works every day. / She is working now."
          },
          {
            "condition": "Sudah selesai di waktu lalu (yesterday, last week, in 2022)",
            "outcome": "Jalur Past (V2)",
            "rule": "Contoh: She worked yesterday."
          },
          {
            "condition": "Rencana atau prediksi ke depan (tomorrow, next year)",
            "outcome": "Jalur Future (will + V1 atau be going to + V1)",
            "rule": "Contoh: She will work tomorrow."
          }
        ]
      },
      {
        "step": "Langkah 2: Tentukan Lensanya (Bagaimana Wujud Aksinya?)",
        "question": "Apakah kamu menyoroti fakta/rutinitas, proses sedang berjalan, atau hasil yang sudah berdampak?",
        "branches": [
          {
            "condition": "Fakta / kebiasaan / kejadian selesai singkat",
            "outcome": "Lensa Simple (V1/V-s, V2, will + V1)",
            "rule": "Paling sering dipakai di IELTS & TOEFL 2026."
          },
          {
            "condition": "Sedang berlangsung di titik waktu tertentu",
            "outcome": "Lensa Continuous (be + V-ing)",
            "rule": "Contoh: is studying, was studying."
          },
          {
            "condition": "Sudah terjadi dan masih berdampak hingga titik acuan",
            "outcome": "Lensa Perfect (have/has/had + V3)",
            "rule": "Contoh: has studied for two years."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "I work here now, I worked in Bandung last year, and I will work abroad next year.",
      "standard": "I study data analysis every evening and have studied Python since January.",
      "academicHigh": "Urban rail ridership grew steadily last decade and will expand further by 2030.",
      "analysis": "Mengendalikan perubahan bentuk kata kerja (V1 -> V2 -> have + V3 -> will + V1) langsung membuat lini waktu kalimat terbaca jernih oleh pembaca maupun penguji."
    },
    "canDoChecklist": [
      "Memahami perbedaan cara bahasa Indonesia (kata keterangan) vs bahasa Inggris (perubahan V1/V2/V3/V-ing + kata bantu) dalam menandai waktu.",
      "Mampu membaca kompas 3 Waktu x 4 Lensa memakai satu kata kerja pembanding (study / work).",
      "Mengenali 4 Tenses Inti (~85% pemakaian IELTS & TOEFL 2026) yang akan dilatih bertahap dari A1 hingga B2."
    ],
    "pocketAxioms": [
      "Inggris menanam waktu di kata kerjanya: V1 (rutin/dasar), V2 (lampau selesai), V3 (sudah/pasif setelah have/be), V-ing (sedang berlangsung setelah be).",
      "Cukup pahami 3 Waktu (Past, Present, Future) x 4 Lensa (Simple, Continuous, Perfect, Perfect Continuous), bukan 16 rumus terpisah.",
      "4 Tenses Inti (~85% ujian): Simple Present, Simple Past, Present Perfect, dan Future. Kuasai keempatnya dulu di A1-A2!"
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Kenapa Kata Kerja Inggris Berubah (V1 / V2 / V3 / V-ing) vs Bahasa Indonesia",
        "explanation": "Di bahasa Indonesia, kata \"belajar\" tetap sama persis entah kemarin, sekarang, atau besok (\"Kemarin saya belajar\", \"Saya sedang belajar\", \"Saya sudah belajar\"). Dalam bahasa Inggris, pendengar membaca waktu dari BENTUK kata kerjanya: V1 (study/studies) untuk rutin/fakta, V2 (studied) untuk lampau selesai, V-ing (am studying) untuk sedang berlangsung, dan V3 (have studied) untuk sudah selesai yang berdampak ke sekarang.",
        "formula": "V1 (Dasar/Rutin: work) | V2 (Lampau: worked) | be + V-ing (Sedang: is working) | have + V3 (Sudah: has worked)",
        "examples": [
          {
            "sentence": "I work every weekday. / Yesterday, I worked late.",
            "translation": "Saya bekerja setiap hari kerja. / Kemarin, saya bekerja hingga larut.",
            "note": "Menambah \"Yesterday\" saja tidak cukup; kata kerja \"work\" wajib ikut berubah ke V2 \"worked\".",
            "isCorrect": true
          },
          {
            "sentence": "Right now, she is studying in the library. She has studied for two hours.",
            "translation": "Saat ini, dia sedang belajar di perpustakaan. Dia sudah belajar selama dua jam.",
            "note": "\"is + V-ing\" = sedang berlangsung; \"has + V3\" = sudah berjalan dan masih terasa hingga kini.",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Yesterday I study English with my study group.",
          "correctSentence": "Yesterday I studied English with my study group.",
          "linguisticReason": "Penanda waktu lampau (\"Yesterday\") mewajibkan kata kerja berubah ke bentuk V2 (\"studied\"), bukan tetap di V1 (\"study\")."
        }
      },
      {
        "stepNumber": "02",
        "title": "Kompas Visual 3 Waktu x 4 Lensa (1 Kata Kerja Pembanding: study / work)",
        "explanation": "Lihat betapa teraturnya sistem tenses jika kita memakai satu kata kerja yang sama (\"study\") melintasi 3 Waktu (Past, Present, Future) dan 4 Lensa (Simple, Continuous, Perfect, Perfect Continuous). Lensa Continuous selalu memakai rumus [be + V-ing], sedangkan Lensa Perfect selalu memakai rumus [have + V3]. Kamu tinggal mengganti waktu kata bantunya (was/is/will be atau had/have/will have)!",
        "formula": "Simple: studied / study / will study | Continuous: was / is / will be studying | Perfect: had / have / will have studied | Perfect Cont: had / have / will have been studying",
        "examples": [
          {
            "sentence": "Simple (Fakta/Selesai): She studied law in 2021. -> She studies daily. -> She will study abroad.",
            "translation": "Dia belajar hukum pada 2021. -> Dia belajar setiap hari. -> Dia akan belajar di luar negeri.",
            "note": "Satu kata kerja (study) berpindah rapi dari Past (V2) -> Present (V1+es) -> Future (will + V1).",
            "isCorrect": true
          },
          {
            "sentence": "Continuous (Proses) vs Perfect (Sudah): She is working now. / She has worked here since 2022.",
            "translation": "Dia sedang bekerja sekarang. / Dia sudah bekerja di sini sejak 2022.",
            "note": "Ciri Continuous = selalu ada BE + V-ing; ciri Perfect = selalu ada HAVE/HAS/HAD + V3.",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Memakai V-ing sendirian tanpa kata bantu \"be\" (\"She studying now\") atau memakai V3 sendirian tanpa \"have/has/had\" (\"I studied since 2022\" seharusnya \"I have studied since 2022\")."
      },
      {
        "stepNumber": "03",
        "title": "Peta Prioritas 4 Tenses Inti (~85% Ujian) vs Tenses Lanjutan A2-B2",
        "explanation": "Kamu tidak perlu menguasai seluruh 12 kotak di minggu pertama. Dalam komunikasi sehari-hari, IELTS Writing/Speaking, dan TOEFL iBT 2026, sekitar 85% kalimat dibangun oleh 4 Tenses Inti: (1) Simple Present (fakta, opini, rutinitas), (2) Simple Past (cerita pengalaman, data grafik tahun lampau), (3) Present Perfect (pengalaman & tren hingga kini), dan (4) Future will / be going to (prediksi & rencana). Di jalur Upword, keempatnya kita kuasai tuntas di Fase 1-2 (A1-A2), sementara aspek lanjutan seperti Past Perfect dan Future Perfect kita perdalam secara bertahap di Fase 4 (B2 Modul 32).",
        "formula": "Prioritas A1-A2 (~85%): Simple Present + Simple Past + Present Perfect + Future | Lanjutan B2: Past Perfect, Perfect Continuous, Future Perfect",
        "examples": [
          {
            "sentence": "Public transit reduces traffic (Present). Ridership rose in 2023 (Past). Cities have added new routes (Present Perfect), and demand will grow next year (Future).",
            "translation": "Transportasi umum mengurangi kemacetan. Jumlah penumpang naik pada 2023. Kota-kota telah menambah rute baru, dan permintaan akan tumbuh tahun depan.",
            "note": "Empat tenses inti saja sudah cukup menyusun paragraf laporan data yang jernih dan alami.",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Memaksakan tenses rumit (seperti Future Perfect Continuous) di kalimat sederhana padahal Simple Present atau Simple Past jauh lebih tepat dan alami."
      }
    ],
    "examBridge": {
      "ieltsApplication": "Memahami peta 3 Waktu x 4 Lensa mencegah campur aduk waktu saat menjelaskan grafik tren lampau vs proyeksi di IELTS Writing Task 1 serta bercerita di IELTS Speaking Part 1-3.",
      "toeflApplication": "TOEFL iBT 2026 Academic Discussion dan Write an Email (skala 1.0-6.0) menilai konsistensi pemilihan tense antara fakta umum, pengalaman lampau, dan usulan masa depan.",
      "scoringImpact": "Memberikan kompas mental sebelum masuk ke detail modul tenses sehingga proses belajar A1 hingga B2 terasa terarah dan bebas hafalan buta."
    },
    "goldenRules": [
      "Ciri Lensa Continuous selalu [BE + V-ing]; ciri Lensa Perfect selalu [HAVE/HAS/HAD + V3].",
      "Saat penanda waktu lampau spesifik muncul (yesterday, last year, in 2021), kata kerja wajib berubah ke V2 (Simple Past).",
      "Fokus kuasai 4 Tenses Inti dulu (Simple Present, Simple Past, Present Perfect, Future) sebelum memakai aspek lanjutan di B2."
    ],
    "questions": [
      {
        "id": "q-mp2-1",
        "category": "Tenses Logic",
        "difficulty": "Dasar",
        "question": "Ciri penanda wajib untuk lensa Continuous (sedang berlangsung) pada semua waktu (Past, Present, Future) adalah:",
        "options": [
          "Have / Has / Had + V3",
          "Be (am/is/are/was/were/will be) + V-ing",
          "Do / Does / Did + V1",
          "Subject + V2 tanpa kata bantu"
        ],
        "correctAnswer": "Be (am/is/are/was/were/will be) + V-ing",
        "explanation": "Semua bentuk Continuous selalu memakai pasangan kata bantu BE + kata kerja V-ing (\"is studying\", \"was studying\", \"will be studying\").",
        "ruleReference": "Modul 02: Kompas 3 Waktu x 4 Lensa (Continuous)",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-mp2-2",
        "category": "Tenses Logic",
        "difficulty": "Dasar",
        "question": "Ciri penanda wajib untuk lensa Perfect (sudah tuntas dan berdampak hingga titik acuan) adalah:",
        "options": [
          "Be + V-ing",
          "Do + V2",
          "Have / Has / Had + V3",
          "Will + V-ing"
        ],
        "correctAnswer": "Have / Has / Had + V3",
        "explanation": "Lensa Perfect selalu dibentuk oleh kata bantu have/has/had + bentuk V3 (\"has studied\", \"had worked\", \"will have finished\").",
        "ruleReference": "Modul 02: Kompas 3 Waktu x 4 Lensa (Perfect)",
        "errorTag": "PP-VS-PS"
      },
      {
        "id": "q-mp2-3",
        "category": "Tenses Logic",
        "difficulty": "Dasar",
        "question": "Last night, Dani _____ his presentation slides before midnight.",
        "options": [
          "finished",
          "finishes",
          "is finishing",
          "finish"
        ],
        "correctAnswer": "finished",
        "explanation": "Penanda waktu lampau selesai (\"Last night\") menuntut bentuk Simple Past (V2): \"finished\".",
        "ruleReference": "Modul 02: Perubahan V1 ke V2 pada Waktu Lampau",
        "errorTag": "PP-VS-PS"
      },
      {
        "id": "q-mp2-4",
        "category": "Tenses Logic",
        "difficulty": "Dasar",
        "question": "Right now, the students _____ for their morning quiz in Room 204.",
        "options": [
          "prepare",
          "prepared",
          "have prepare",
          "are preparing"
        ],
        "correctAnswer": "are preparing",
        "explanation": "Penanda \"Right now\" menunjukkan aksi yang sedang berlangsung saat ini (Present Continuous): \"are preparing\".",
        "ruleReference": "Modul 02: Lensa Continuous (Sedang Berlangsung)",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-mp2-5",
        "category": "Tenses Logic",
        "difficulty": "Menengah",
        "question": "Manakah kelompok 4 Tenses Inti yang menjadi prioritas utama (~85% pemakaian nyata dan ujian IELTS/TOEFL)?",
        "options": [
          "Future Perfect Continuous, Past Perfect Continuous, Past Continuous, Future Continuous",
          "Simple Present, Simple Past, Present Perfect, dan Future (will / be going to)",
          "Hanya Simple Present dan Past Continuous saja",
          "Semua 16 tenses harus dipakai bersamaan di setiap paragraf"
        ],
        "correctAnswer": "Simple Present, Simple Past, Present Perfect, dan Future (will / be going to)",
        "explanation": "Empat tenses inti (Simple Present, Simple Past, Present Perfect, dan Future) menopang sekitar 85% komunikasi harian, esai, dan laporan data ujian.",
        "ruleReference": "Modul 02: Peta Prioritas 4 Tenses Inti",
        "errorTag": "PP-VS-PS"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-mp2-1",
        "flawedSentence": "Yesterday she work at the campus library until six.",
        "flawLocation": "work",
        "correctedSentence": "Yesterday she worked at the campus library until six.",
        "linguisticExplanation": "Kata keterangan lampau \"Yesterday\" mewajibkan kata kerja berubah ke bentuk V2 (\"worked\"), bukan tetap V1 (\"work\").",
        "acceptedVariations": [],
        "acceptedFixes": [
          "Yesterday she worked at the campus library until six"
        ],
        "errorTag": "PP-VS-PS"
      },
      {
        "id": "ec-mp2-2",
        "flawedSentence": "Right now, my brother studying for his English test.",
        "flawLocation": "brother studying",
        "correctedSentence": "Right now, my brother is studying for his English test.",
        "linguisticExplanation": "Lensa Continuous untuk aksi sedang berlangsung wajib memakai kata bantu BE (\"is\") sebelum V-ing (\"is studying\").",
        "acceptedVariations": [],
        "acceptedFixes": [
          "Right now, my brother is studying for his English test"
        ],
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "ec-mp2-3",
        "flawedSentence": "They have work in this office since 2021.",
        "flawLocation": "have work",
        "correctedSentence": "They have worked in this office since 2021.",
        "linguisticExplanation": "Lensa Perfect setelah \"have/has\" wajib diikuti bentuk V3 (\"worked\"), bukan bentuk dasar V1 (\"work\").",
        "acceptedVariations": [
          "They have been working in this office since 2021."
        ],
        "acceptedFixes": [
          "They have worked in this office since 2021",
          "They have been working in this office since 2021"
        ],
        "errorTag": "PP-VS-PS"
      }
    ]
  },
  {
    "id": "modul-01-subject-pronouns",
    "stageNumber": 1,
    "stageName": "Fase 1: Foundation (CEFR A1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 3,
    "title": "Subject Pronouns: I, You, He, She, It, We, They",
    "subtitle": "Mengenali pelaku kalimat sehari-hari, aturan wajib subjek, pengecualian kalimat perintah, dan huruf kapital I",
    "levelBadge": "Fase 1 (A1) · Modul 03",
    "estimatedMinutes": 15,
    "usedInExams": [
      "TOEFL 2026 Build a Sentence",
      "IELTS Writing T1-T2",
      "IELTS Speaking P1-P3"
    ],
    "prerequisite": "Modul 02 (Prolog Peta Besar Tenses: Logika 3 Waktu x 4 Lensa Tanpa Hafal 16 Rumus)",
    "advancedTerminology": [
      {
        "term": "Subject Pronoun (Nominative Case)",
        "plainLabel": "Kata ganti pelaku di depan kata kerja",
        "note": "Bentuk I, you, he, she, it, we, they dipakai saat seseorang atau benda menjadi subjek kalimat."
      },
      {
        "term": "Non-pro-drop Language",
        "plainLabel": "Bahasa yang wajib mencantumkan subjek",
        "note": "Berbeda dari bahasa Indonesia yang boleh menghilangkan subjek ('Sudah makan?'), kalimat pernyataan dan pertanyaan bahasa Inggris wajib menyebut subjeknya."
      },
      {
        "term": "Imperative Exception",
        "plainLabel": "Pengecualian kalimat perintah",
        "note": "Kalimat perintah seperti 'Open the door.' tidak perlu menulis 'You' karena subjeknya sudah dipahami secara langsung."
      }
    ],
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat pendek tentang dirimu, satu teman atau anggota keluargamu, dan satu benda di sekitarmu menggunakan I, he/she, dan it.",
      "exampleStarter": "I drink coffee every morning. She works near the campus. It is a quiet park.",
      "rubricChecks": [
        "Setiap kalimat pernyataan memiliki subjek jelas sebelum kata kerja (bukan langsung kata kerja atau kata sifat).",
        "Kata ganti 'I' selalu ditulis dengan huruf kapital besar di awal maupun tengah kalimat.",
        "Pilihan he (pria), she (wanita), it (benda/hewan tunggal), we, atau they sesuai dengan pelaku yang diceritakan."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Dalam bahasa Indonesia, kita sering berbicara singkat seperti 'Lagi di kantor' atau 'Sudah minum kopi?' tanpa menyebut pelakunya. Namun dalam bahasa Inggris, setiap kalimat pernyataan dan pertanyaan wajib memiliki subjek (pelaku atau topik) agar kalimat terasa utuh, kecuali pada kalimat perintah seperti 'Open the door.'.\n\nDi modul pertama ini, kamu akan mengenal tujuh kata ganti pelaku utama: I, you, he, she, it, we, dan they. Kita juga akan melatih posisi subjek pada kalimat pernyataan maupun pertanyaan, serta membiasakan menulis 'I' selalu dengan huruf kapital dan meletakkan nama orang lain sebelum 'I' ('My teacher and I').",
    "coreConceptSummary": "Tujuh kata ganti subjek (Subject Pronouns) menggantikan nama pelaku agar kita tidak mengulang nama yang sama terus-menerus: I (saya), you (kamu/kalian), he (dia laki-laki), she (dia perempuan), it (benda/hewan/tempat tunggal), we (kami/kita), dan they (mereka, termasuk banyak benda).\n\nKalimat pernyataan dan pertanyaan bahasa Inggris wajib punya subjek (pengecualian: kalimat perintah seperti 'Open the door.'). Posisi subjek biasanya sebelum kata kerja; dalam pertanyaan, subjek berada setelah kata kerja bantu ('Are you ready?', 'Did she call?'). Selalu tulis 'I' dengan huruf kapital di mana pun letaknya.",
    "decisionTree": [
      {
        "step": "Langkah 1: Cek Jenis Kalimat",
        "question": "Apakah kalimat ini berupa pernyataan/pertanyaan atau kalimat perintah?",
        "branches": [
          {
            "condition": "Pernyataan atau pertanyaan",
            "outcome": "Wajib mencantumkan subjek (I, you, he, she, it, we, they)",
            "rule": "Contoh: She drinks coffee. / Are you ready?"
          },
          {
            "condition": "Kalimat perintah (instruksi langsung)",
            "outcome": "Subjek 'you' boleh dihilangkan",
            "rule": "Contoh: Open the door. / Sit down, please."
          }
        ]
      },
      {
        "step": "Langkah 2: Pilih Kata Ganti yang Cocok",
        "question": "Siapa atau apa yang sedang dibicarakan (satu atau banyak)?",
        "branches": [
          {
            "condition": "Satu orang atau satu benda",
            "outcome": "Gunakan I, you, he (pria), she (wanita), atau it (benda/hewan)",
            "rule": "Contoh: My laptop is new. It works fast."
          },
          {
            "condition": "Dua orang/benda atau lebih",
            "outcome": "Gunakan we (termasuk saya) atau they (orang/benda jamak)",
            "rule": "Contoh: The two banks are open. They close at five."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "Me and my friend walk to the park.",
      "standard": "My friend and I walk to the park.",
      "academicHigh": "My teacher and I review the notes on campus.",
      "analysis": "Dalam bahasa Inggris standar dan profesional, gunakan 'I' (bukan 'Me') di posisi subjek dan sebutkan nama orang lain terlebih dahulu sebelum 'I'."
    },
    "canDoChecklist": [
      "Mampu memilih I, you, he, she, it, we, dan they sesuai jumlah dan jenis pelaku.",
      "Selalu mencantumkan subjek pada kalimat pernyataan dan pertanyaan, serta tahu pengecualian kalimat perintah.",
      "Selalu menulis huruf kapital untuk 'I' dan menyebut orang lain sebelum 'I' pada subjek gabungan."
    ],
    "pocketAxioms": [
      "Kalimat pernyataan dan pertanyaan wajib punya subjek (pengecualian: kalimat perintah seperti 'Open the door.').",
      "Biasanya subjek berada sebelum kata kerja; dalam pertanyaan, subjek berada setelah kata kerja bantu ('Are you ready?', 'Did she call?').",
      "Kata 'I' selalu ditulis dengan huruf kapital, bahkan di tengah kalimat."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Mengenal 7 Kata Ganti Pelaku: Tunggal vs Jamak",
        "explanation": "Kata ganti pelaku menggantikan nama orang atau benda agar kalimat lebih ringkas dan alami. Untuk satu benda, satu hewan, atau satu tempat, gunakan 'it'. Begitu jumlah bendanya dua atau lebih, gunakan 'they' sama seperti untuk sekelompok orang.",
        "formula": "Tunggal: I, you, he, she, it | Jamak: we, you, they",
        "examples": [
          {
            "sentence": "I drink warm coffee every morning.",
            "translation": "Saya minum kopi hangat setiap pagi.",
            "note": "I = orang pertama tunggal, selalu huruf kapital."
          },
          {
            "sentence": "She brings her laptop to campus.",
            "translation": "Dia membawa laptopnya ke kampus.",
            "note": "She = satu orang perempuan sebagai pelaku."
          },
          {
            "sentence": "The bank is near my house. It opens at eight.",
            "translation": "Bank itu dekat rumah saya. Bank itu buka pukul delapan.",
            "note": "It menggantikan satu tempat/benda (the bank)."
          },
          {
            "sentence": "My two phones are on the desk. They are new.",
            "translation": "Kedua ponsel saya ada di meja. Keduanya baru.",
            "note": "They dipakai juga untuk dua benda atau lebih."
          }
        ],
        "commonPitfall": "Menggunakan 'it' untuk benda jamak ('The chairs is old. It is broken'). Untuk dua kursi atau lebih, gunakan 'they' ('They are old')."
      },
      {
        "stepNumber": "02",
        "title": "Wajib Subjek & Pengecualian Kalimat Perintah",
        "explanation": "Berbeda dengan bahasa Indonesia yang sering menghilangkan subjek saat lawan bicara sudah paham konteksnya, kalimat pernyataan dan pertanyaan bahasa Inggris tetap wajib memiliki subjek. Satu-satunya pengecualian utama adalah kalimat perintah langsung, seperti 'Open the door.' atau 'Listen carefully.'.",
        "formula": "Pernyataan: Subjek + Kata Kerja | Pertanyaan: Kata Kerja Bantu + Subjek + ... | Perintah: Kata Kerja 1",
        "examples": [
          {
            "sentence": "I am at the park right now.",
            "translation": "Saya sedang di taman sekarang.",
            "note": "Wajib ada subjek 'I', tidak boleh langsung 'Am at the park'."
          },
          {
            "sentence": "Are you ready for class?",
            "translation": "Apakah kamu siap untuk kelas?",
            "note": "Dalam pertanyaan, subjek 'you' berada setelah kata kerja bantu 'Are'."
          },
          {
            "sentence": "Did she call your friend?",
            "translation": "Apakah dia menelepon temanmu?",
            "note": "Dalam pertanyaan, subjek 'she' berada setelah kata kerja bantu 'Did'."
          },
          {
            "sentence": "Open the door, please.",
            "translation": "Tolong buka pintunya.",
            "note": "Kalimat perintah: pengecualian yang tidak perlu menulis 'You'."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Is very nice. Works in a bank.",
          "correctSentence": "He is very nice. He works in a bank.",
          "linguisticReason": "Kalimat pernyataan bahasa Inggris tidak boleh dibiarkan tanpa subjek. Selalu tulis 'He' (atau subjek yang sesuai) di depan kata kerja."
        }
      },
      {
        "stepNumber": "03",
        "title": "Huruf Kapital 'I' & Subjek Gabungan (My Teacher and I)",
        "explanation": "Dua kebiasaan sederhana ini langsung membuat tulisanmu terlihat rapi sejak level A1. Pertama, kata 'I' (saya) wajib ditulis dengan huruf besar di awal, tengah, maupun akhir kalimat. Kedua, saat kamu dan orang lain sama-sama menjadi pelaku, sebutkan orang lain terlebih dahulu lalu akhiri dengan 'and I', bukan 'Me and...'.",
        "formula": "[Nama / Orang Lain] + and + I + Kata Kerja",
        "examples": [
          {
            "sentence": "My friend and I study at the library.",
            "translation": "Teman saya dan saya belajar di perpustakaan.",
            "note": "Sebut 'My friend' dulu, lalu 'I' dengan huruf kapital."
          },
          {
            "sentence": "My teacher and I check the class schedule.",
            "translation": "Guru saya dan saya memeriksa jadwal kelas.",
            "note": "Uji cepat: 'I check the schedule' (benar), bukan 'Me check'."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Me and Rani buy coffee before class.",
          "correctSentence": "Rani and I buy coffee before class.",
          "linguisticReason": "Di posisi pelaku sebelum kata kerja 'buy', gunakan bentuk subjek 'I' (bukan 'Me') dan letakkan nama orang lain di depan."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Kejelasan subjek dan pemilihan pronoun yang tepat dinilai pada kriteria Grammatical Range and Accuracy di IELTS Speaking dan Writing.",
      "toeflApplication": "Pada TOEFL iBT 2026 (Build a Sentence dan Write an Email, skala 1.0-6.0), kalimat tanpa subjek termasuk kesalahan struktur mendasar.",
      "scoringImpact": "Membangun kebiasaan kalimat utuh bersubjek jelas sejak awal mencegah kesalahan struktural berulang pada semua tugas menulis dan berbicara."
    },
    "goldenRules": [
      "Biasanya subjek berada sebelum kata kerja; dalam pertanyaan, subjek berada setelah kata kerja bantu ('Are you ready?', 'Did she call?').",
      "Kalimat pernyataan dan pertanyaan wajib punya subjek (pengecualian: kalimat perintah seperti 'Open the door.').",
      "Tulis 'I' selalu dengan huruf kapital, dan sebutkan orang lain sebelum 'I' saat menjadi subjek gabungan ('My friend and I')."
    ],
    "questions": [
      {
        "id": "q-m01-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "_____ and my sister walk to the campus bus stop every morning.",
        "options": [
          "I",
          "Me",
          "My",
          "Mine"
        ],
        "correctAnswer": "I",
        "explanation": "Di posisi pelaku sebelum kata kerja 'walk', gunakan kata ganti subjek 'I' (meski lazimnya kita menulis 'My sister and I', di sini satu-satunya bentuk subjek yang benar adalah 'I').",
        "ruleReference": "Modul 03: Subject Pronouns",
        "errorTag": "CASE-SUBJ-OBJ"
      },
      {
        "id": "q-m01-2",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "My laptop is on the table. _____ is ready for the online class.",
        "options": [
          "He",
          "It",
          "They",
          "We"
        ],
        "correctAnswer": "It",
        "explanation": "'My laptop' adalah satu benda tunggal, sehingga kata ganti subjeknya adalah 'It'.",
        "ruleReference": "Modul 03: Subject Pronoun It untuk Benda Tunggal",
        "errorTag": "SUBJ-MISSING"
      },
      {
        "id": "q-m01-3",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "The coffee shops on this street are clean. _____ open at seven.",
        "options": [
          "It",
          "She",
          "They",
          "He"
        ],
        "correctAnswer": "They",
        "explanation": "'The coffee shops' berbentuk jamak (lebih dari satu benda/tempat), sehingga kata gantinya adalah 'They', bukan 'It'.",
        "ruleReference": "Modul 03: Subject Pronoun They untuk Benda Jamak",
        "errorTag": "SVA-BASIC"
      },
      {
        "id": "q-m01-4",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Which sentence is grammatically complete in English?",
        "options": [
          "Works at a bank near the park.",
          "Is a good friend from Bandung.",
          "Drink coffee at the campus cafe.",
          "She works at a bank near the park."
        ],
        "correctAnswer": "She works at a bank near the park.",
        "explanation": "Kalimat pernyataan wajib mencantumkan subjek ('She') sebelum kata kerja ('works'). Tiga pilihan lain kehilangan subjek.",
        "ruleReference": "Modul 03: Aturan Wajib Subjek",
        "errorTag": "SUBJ-MISSING"
      },
      {
        "id": "q-m01-5",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Choose the most polite and standard subject phrase: '_____ meet at the park on Sunday.'",
        "options": [
          "Me and Dina",
          "Dina and I",
          "I and Dina",
          "Dina and me"
        ],
        "correctAnswer": "Dina and I",
        "explanation": "Pada posisi subjek gabungan, sebutkan nama orang lain terlebih dahulu dan gunakan bentuk subjek 'I': 'Dina and I'.",
        "ruleReference": "Modul 03: Subjek Gabungan (Compound Subject)",
        "errorTag": "CASE-SUBJ-OBJ"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-m01-1",
        "flawedSentence": "Me and my friend drink coffee after class.",
        "flawLocation": "Me and my friend",
        "correctedSentence": "My friend and I drink coffee after class.",
        "linguisticExplanation": "Pada posisi pelaku sebelum kata kerja 'drink', gunakan subjek 'I' (bukan 'Me') dan letakkan 'My friend' terlebih dahulu.",
        "acceptedVariations": [
          "My friend and I drink coffee after class"
        ],
        "acceptedFixes": [
          "My friend and I drink coffee after class"
        ],
        "errorTag": "CASE-SUBJ-OBJ"
      },
      {
        "id": "ec-m01-2",
        "flawedSentence": "My sister is a nurse. Works at a city hospital.",
        "flawLocation": "Works at a city hospital",
        "correctedSentence": "My sister is a nurse. She works at a city hospital.",
        "linguisticExplanation": "Kalimat pernyataan bahasa Inggris tidak boleh tanpa subjek. Tambahkan 'She' sebelum 'works'.",
        "acceptedVariations": [
          "She works at a city hospital."
        ],
        "acceptedFixes": [
          "She works at a city hospital.",
          "My sister is a nurse. She works at a city hospital"
        ],
        "errorTag": "SUBJ-MISSING"
      },
      {
        "id": "ec-m01-3",
        "flawedSentence": "Her is my English teacher on campus.",
        "flawLocation": "Her",
        "correctedSentence": "She is my English teacher on campus.",
        "linguisticExplanation": "'Her' adalah bentuk objek/kepemilikan. Di posisi subjek di depan 'is', wajib gunakan 'She'.",
        "acceptedVariations": [
          "She's my English teacher on campus."
        ],
        "acceptedFixes": [
          "She's my English teacher on campus.",
          "She is my English teacher on campus"
        ],
        "errorTag": "CASE-SUBJ-OBJ"
      }
    ]
  },
  {
    "id": "modul-01b-object-pronouns",
    "stageNumber": 1,
    "stageName": "Fase 1: Foundation (CEFR A1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 4,
    "title": "Object Pronouns: me, him, her, us, them & Uji Buang Nama",
    "subtitle": "Kata ganti penerima aksi setelah kata kerja dan kata depan (preposisi), serta cara cepat memilih I vs me",
    "levelBadge": "Fase 1 (A1) · Modul 04",
    "estimatedMinutes": 15,
    "usedInExams": [
      "TOEFL 2026 Build a Sentence",
      "TOEFL 2026 Write an Email",
      "IELTS Speaking P1-P3"
    ],
    "prerequisite": "Modul 03 (Subject Pronouns: I, You, He, She, It, We, They)",
    "advancedTerminology": [
      {
        "term": "Object Pronoun (Accusative Case)",
        "plainLabel": "Kata ganti penerima aksi",
        "note": "Bentuk me, you, him, her, it, us, them digunakan sebagai objek langsung, objek tidak langsung, atau setelah preposisi."
      },
      {
        "term": "Object of a Preposition",
        "plainLabel": "Kata ganti tepat setelah kata depan",
        "note": "Setelah kata depan seperti to, for, with, from, dan between, bahasa Inggris wajib memakai bentuk objek ('between you and me', bukan 'between you and I')."
      }
    ],
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat sehari-hari menggunakan minimal tiga kata ganti penerima (me, him, her, us, atau them) setelah kata kerja atau preposisi seperti to, with, atau for.",
      "exampleStarter": "My brother calls me every Friday. I buy coffee for her. Please sit with us at the park.",
      "rubricChecks": [
        "Kata ganti penerima (me, him, her, us, them) diletakkan setelah kata kerja atau setelah preposisi (to, for, with, between).",
        "Tidak ada kata ganti pelaku (I, he, she, we, they) yang dipakai setelah preposisi atau sebagai objek.",
        "Jika memakai objek gabungan (seperti 'Dina and me'), lulus Uji Buang Nama saat dibaca sendirian."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Di Modul 01, kamu sudah mengenal kata ganti untuk pelaku (I, he, she, we, they). Sekarang, bagaimana jika orang tersebut bukan pelaku, melainkan pihak yang menerima aksi, seperti 'Dia menelepon saya' atau 'Kirim buku itu kepada mereka'? Di bahasa Indonesia, kata 'saya' dan 'mereka' tidak berubah bentuk. Namun dalam bahasa Inggris, bentuk kata gantinya berubah menjadi me, him, her, us, dan them.\n\nKamu juga akan belajar trik paling praktis bernama 'Uji Buang Nama' untuk langsung tahu kapan harus memakai 'John and I' dan kapan wajib memakai 'John and me' tanpa menebak-nebak.",
    "coreConceptSummary": "Object Pronouns (me, you, him, her, it, us, them) selalu dipakai di dua tempat: tepat setelah kata kerja tindakan ('She calls me', 'We know them') dan tepat setelah kata depan/preposisi seperti to, for, with, from, at, dan between ('Send the file to him', 'between you and me').\n\nSaat bingung memilih 'Rina and I' atau 'Rina and me', lakukan Uji Buang Nama: hapus sementara 'Rina and', lalu baca sisa kalimatnya. 'The teacher helped me' terdengar benar (bukan 'helped I'), maka bentuk lengkapnya adalah 'The teacher helped Rina and me'.",
    "decisionTree": [
      {
        "step": "Langkah 1: Cek Posisi Kata Ganti",
        "question": "Apakah kata ganti berada setelah kata kerja tindakan atau setelah preposisi (to, for, with, between)?",
        "branches": [
          {
            "condition": "Ya, setelah kata kerja atau preposisi",
            "outcome": "Gunakan Object Pronoun (me, you, him, her, it, us, them)",
            "rule": "Contoh: Call him. / Sit with us. / Between you and me."
          },
          {
            "condition": "Tidak, berada sebagai pelaku kalimat",
            "outcome": "Gunakan Subject Pronoun (I, you, he, she, it, we, they)",
            "rule": "Contoh: He calls me. / We sit together."
          }
        ]
      },
      {
        "step": "Langkah 2: Uji Buang Nama (Objek Gabungan)",
        "question": "Jika nama orang lain dihapus sementara, mana yang terdengar benar: 'I' atau 'me'?",
        "branches": [
          {
            "condition": "'...I' benar (mis. 'I went to campus')",
            "outcome": "Gunakan '...and I'",
            "rule": "Contoh: John and I went to campus."
          },
          {
            "condition": "'...me' benar (mis. 'She saw me')",
            "outcome": "Gunakan '...and me'",
            "rule": "Contoh: She saw John and me."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "Can you wait for John and I? (umum terucap, tapi keliru secara kaidah)",
      "standard": "Can you wait for John and me?",
      "academicHigh": "Please share the meeting notes with my colleague and me.",
      "analysis": "Banyak penutur keliru memakai 'and I' setelah preposisi karena mengira itu terdengar lebih sopan. Padahal setelah preposisi ('for', 'with', 'to', 'between'), bentuk yang tepat di semua tingkat bahasa adalah 'and me'."
    },
    "canDoChecklist": [
      "Mampu memasangkan seluruh pasangan pelaku -> penerima (I->me, he->him, she->her, we->us, they->them).",
      "Selalu memakai Object Pronoun setelah kata depan seperti to, for, with, from, dan between.",
      "Mampu menerapkan Uji Buang Nama untuk membedakan 'John and I' vs 'John and me' secara cepat."
    ],
    "pocketAxioms": [
      "Setelah kata kerja tindakan atau preposisi (to, for, with, between), selalu pakai me, him, her, us, atau them.",
      "Uji Buang Nama: tutup nama temanmu, lalu cek apakah 'I' atau 'me' yang cocok di kalimat itu.",
      "Selalu katakan 'between you and me', bukan 'between you and I'."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Pasangan Pelaku ke Penerima Setelah Kata Kerja",
        "explanation": "Saat seseorang menerima tindakan dari kata kerja (seperti call, help, see, meet, ask, thank), kata ganti berubah bentuk: I menjadi me, he menjadi him, she menjadi her, we menjadi us, dan they menjadi them. Hanya 'you' dan 'it' yang bentuknya tetap sama.",
        "formula": "Pelaku + Kata Kerja + Penerima (me / you / him / her / it / us / them)",
        "examples": [
          {
            "sentence": "My manager emails me every Monday.",
            "translation": "Manajer saya mengirim email kepada saya setiap Senin.",
            "note": "me = penerima aksi setelah kata kerja emails."
          },
          {
            "sentence": "We see him at the coffee shop.",
            "translation": "Kami melihat dia di kedai kopi.",
            "note": "him = penerima aksi (bukan he)."
          },
          {
            "sentence": "Please tell them about the bank schedule.",
            "translation": "Tolong beri tahu mereka tentang jadwal bank.",
            "note": "them = penerima aksi untuk banyak orang."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "I know she from campus.",
          "correctSentence": "I know her from campus.",
          "linguisticReason": "Karena berada setelah kata kerja 'know' sebagai penerima, gunakan bentuk objek 'her', bukan 'she'."
        }
      },
      {
        "stepNumber": "02",
        "title": "Kata Ganti Wajib Setelah Preposisi (to, for, with, between)",
        "explanation": "Setiap kata ganti yang muncul tepat setelah kata depan (preposisi) seperti to, for, with, from, about, atau between WAJIB berbentuk Object Pronoun. Aturan ini berlaku mutlak termasuk pada ungkapan populer 'between you and me'.",
        "formula": "Preposisi (to / for / with / from / between) + me / him / her / us / them",
        "examples": [
          {
            "sentence": "This gift is for her.",
            "translation": "Hadiah ini untuk dia.",
            "note": "Setelah preposisi 'for', gunakan 'her'."
          },
          {
            "sentence": "Come to the park with us.",
            "translation": "Ayo pergi ke taman bersama kami.",
            "note": "Setelah preposisi 'with', gunakan 'us' (bukan 'we')."
          },
          {
            "sentence": "Between you and me, this cafe is great.",
            "translation": "Di antara kita berdua saja, kafe ini bagus sekali.",
            "note": "Preposisi 'between' wajib diikuti 'you and me', bukan 'you and I'."
          }
        ],
        "commonPitfall": "Menulis 'between you and I' atau 'send it to Rina and I' karena mengira 'I' selalu lebih sopan. Setelah preposisi, selalu gunakan 'me'."
      },
      {
        "stepNumber": "03",
        "title": "Trik Uji Buang Nama: 'John and I' vs 'John and me'",
        "explanation": "Jika ada dua orang digabungkan dengan 'and', cukup tutup sementara nama orang pertama dengan jarimu. Bacalah kalimat dengan sisa kata gantinya. Jika 'I' yang benar, pakailah '...and I'. Jika 'me' yang benar, pakailah '...and me'.",
        "formula": "Tutup nama lain -> Cek '...I' (subjek) vs '...me' (objek)",
        "examples": [
          {
            "sentence": "John and I bring laptops to class.",
            "translation": "John dan saya membawa laptop ke kelas.",
            "note": "Uji buang nama: 'I bring laptops' (benar) -> John and I."
          },
          {
            "sentence": "The teacher called John and me after class.",
            "translation": "Guru memanggil John dan saya setelah kelas.",
            "note": "Uji buang nama: 'The teacher called me' (benar) -> John and me."
          },
          {
            "sentence": "The office sent the email to my colleague and me.",
            "translation": "Kantor mengirim email itu kepada saya dan rekan saya.",
            "note": "Uji buang nama: 'sent the email to me' (benar) -> my colleague and me."
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "Ketepatan bentuk kata ganti objek setelah kata kerja dan preposisi menjaga kejelasan makna pada kriteria Grammatical Range and Accuracy di IELTS Speaking dan Writing.",
      "toeflApplication": "Pada TOEFL iBT 2026 (Build a Sentence, skala 1.0-6.0), kesalahan kasus pronoun seperti 'between you and I' atau 'to she' sering diuji.",
      "scoringImpact": "Menguasai Uji Buang Nama menghilangkan kesalahan umum pemilihan I vs me secara cepat dalam percakapan maupun tulisan formal."
    },
    "goldenRules": [
      "Gunakan Object Pronoun (me, you, him, her, it, us, them) tepat setelah kata kerja tindakan atau preposisi.",
      "Terapkan Uji Buang Nama saat ada dua orang: jika kalimat cocok dengan 'me', tulis '...and me'; jika cocok dengan 'I', tulis '...and I'.",
      "Setelah preposisi 'between', 'to', 'for', dan 'with', selalu gunakan bentuk objek ('between you and me', 'for my sister and me')."
    ],
    "questions": [
      {
        "id": "q-m01b-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Please send the class notes to Rani and _____.",
        "options": [
          "I",
          "me",
          "my",
          "mine"
        ],
        "correctAnswer": "me",
        "explanation": "Setelah preposisi 'to', gunakan bentuk objek 'me'. Uji buang nama: 'send the class notes to me'.",
        "ruleReference": "Modul 04: Object Pronoun Setelah Preposisi",
        "errorTag": "CASE-SUBJ-OBJ"
      },
      {
        "id": "q-m01b-2",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "My parents live in Surabaya. I call _____ every Sunday.",
        "options": [
          "they",
          "their",
          "them",
          "theirs"
        ],
        "correctAnswer": "them",
        "explanation": "'My parents' adalah penerima aksi setelah kata kerja 'call', sehingga bentuk objek jamaknya adalah 'them'.",
        "ruleReference": "Modul 04: Object Pronoun Setelah Kata Kerja",
        "errorTag": "CASE-SUBJ-OBJ"
      },
      {
        "id": "q-m01b-3",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Between you and _____, this coffee is too sweet.",
        "options": [
          "me",
          "I",
          "we",
          "he"
        ],
        "correctAnswer": "me",
        "explanation": "'Between' adalah preposisi, sehingga kata ganti setelahnya wajib berbentuk objek: 'between you and me'.",
        "ruleReference": "Modul 04: Preposisi Between + Object Pronoun",
        "errorTag": "CASE-SUBJ-OBJ"
      },
      {
        "id": "q-m01b-4",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "The bus driver waited for _____ at the campus gate.",
        "options": [
          "we",
          "our",
          "ours",
          "us"
        ],
        "correctAnswer": "us",
        "explanation": "Setelah preposisi 'for', kata ganti 'we' berubah menjadi bentuk objek 'us'.",
        "ruleReference": "Modul 04: Pasangan We -> Us",
        "errorTag": "CASE-SUBJ-OBJ"
      },
      {
        "id": "q-m01b-5",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Choose the correct sentence using the Uji Buang Nama rule:",
        "options": [
          "The manager invited Budi and I to lunch.",
          "Budi and me work at the same bank.",
          "The manager invited Budi and me to lunch.",
          "Please give the keys to Budi and I."
        ],
        "correctAnswer": "The manager invited Budi and me to lunch.",
        "explanation": "Uji buang nama: 'The manager invited me to lunch' benar, sehingga bentuk lengkapnya 'The manager invited Budi and me to lunch.'",
        "ruleReference": "Modul 04: Uji Buang Nama pada Objek Gabungan",
        "errorTag": "CASE-SUBJ-OBJ"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-m01b-1",
        "flawedSentence": "My teacher gave the book to Andi and I.",
        "flawLocation": "Andi and I",
        "correctedSentence": "My teacher gave the book to Andi and me.",
        "linguisticExplanation": "Setelah preposisi 'to', gunakan bentuk objek 'me' ('gave the book to me'), bukan 'I'.",
        "acceptedVariations": [
          "My teacher gave the book to Andi and me"
        ],
        "acceptedFixes": [
          "My teacher gave the book to Andi and me"
        ],
        "errorTag": "CASE-SUBJ-OBJ"
      },
      {
        "id": "ec-m01b-2",
        "flawedSentence": "Between you and I, the new laptop is very fast.",
        "flawLocation": "Between you and I",
        "correctedSentence": "Between you and me, the new laptop is very fast.",
        "linguisticExplanation": "Preposisi 'between' wajib diikuti kata ganti objek 'me', bukan 'I'.",
        "acceptedVariations": [
          "Between you and me, the new laptop's very fast."
        ],
        "acceptedFixes": [
          "Between you and me, the new laptop's very fast.",
          "Between you and me, the new laptop is very fast"
        ],
        "errorTag": "CASE-SUBJ-OBJ"
      },
      {
        "id": "ec-m01b-3",
        "flawedSentence": "I met she at the park yesterday.",
        "flawLocation": "she",
        "correctedSentence": "I met her at the park yesterday.",
        "linguisticExplanation": "Setelah kata kerja tindakan 'met', gunakan kata ganti penerima 'her', bukan 'she'.",
        "acceptedVariations": [
          "I met her at the park yesterday"
        ],
        "acceptedFixes": [
          "I met her at the park yesterday"
        ],
        "errorTag": "CASE-SUBJ-OBJ"
      }
    ]
  },
  {
    "id": "modul-01c-dummy-it-there",
    "stageNumber": 1,
    "stageName": "Fase 1: Foundation (CEFR A1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 5,
    "title": "Subjek Penopang Sehari-hari: It is & There is/are",
    "subtitle": "Menyatakan cuaca, jam, hari, jarak dengan 'It is' serta keberadaan benda dengan 'There is / There are'",
    "levelBadge": "Fase 1 (A1) · Modul 05",
    "estimatedMinutes": 15,
    "usedInExams": [
      "IELTS Writing T1",
      "IELTS Speaking P1-P2",
      "TOEFL 2026 Build a Sentence"
    ],
    "prerequisite": "Modul 04 (Object Pronouns: me, him, her, us, them & Uji Buang Nama)",
    "advancedTerminology": [
      {
        "term": "Dummy Subject (Expletive 'It')",
        "plainLabel": "Subjek penopang 'It' untuk cuaca, waktu, hari, dan jarak",
        "note": "Kata 'It' pada 'It is raining' atau 'It is seven o'clock' tidak merujuk ke benda fisik, melainkan mengisi slot subjek wajib."
      },
      {
        "term": "Existential 'There'",
        "plainLabel": "'There is/are' untuk menyatakan keberadaan ('Ada...')",
        "note": "Pada 'There is a bank' dan 'There are three chairs', kata kerja is/are mengikuti jumlah benda yang muncul tepat setelahnya."
      }
    ],
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat pendek: satu tentang cuaca atau jam sekarang memakai 'It is', satu benda tunggal di kamarmu memakai 'There is', dan satu benda jamak memakai 'There are'.",
      "exampleStarter": "It is sunny today. There is a desk in my room. There are two chairs near the window.",
      "rubricChecks": [
        "Kalimat cuaca/jam/hari memakai 'It is' (bukan langsung 'Is sunny' atau 'Today is rain').",
        "Kalimat keberadaan memakai 'There is' (tunggal) dan 'There are' (jamak), bukan 'In my room has...'.",
        "Jumlah benda setelah 'There is' (satu) dan 'There are' (dua atau lebih) sudah cocok."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Di bahasa Indonesia, kita terbiasa berkata 'Sedang hujan', 'Jam tujuh', atau 'Di kamar saya ada meja'. Jika diterjemahkan kata demi kata menjadi 'Is raining' atau 'In my room has a desk', kalimatnya menjadi tidak alami dan keliru dalam bahasa Inggris.\n\nKarena kalimat pernyataan bahasa Inggris wajib memiliki subjek, bahasa Inggris memakai dua subjek penopang sederhana: 'It' untuk membicarakan cuaca, waktu, hari, dan jarak, serta 'There is / There are' untuk menyatakan arti 'ada'. Catatan: penggunaan formal 'It is important to + kata kerja' akan kamu pelajari lebih dalam di Fase 3 (B1) pada modul Gerunds vs To-Infinitives.",
    "coreConceptSummary": "Gunakan subjek penopang 'It' untuk cuaca ('It is raining', 'It is hot'), jam ('It is seven o'clock'), hari/tanggal ('It is Monday'), dan jarak ('It is two kilometers to campus').\n\nGunakan 'There is' untuk menyatakan keberadaan satu benda atau benda tak terhitung ('There is a bank near here', 'There is cold water in the fridge'), dan 'There are' untuk dua benda atau lebih ('There are three chairs in my room'). Jangan pernah menerjemahkan 'Di kamar saya ada...' menjadi 'In my room has...'.",
    "decisionTree": [
      {
        "step": "Langkah 1: Apa yang Ingin Kamu Sampaikan?",
        "question": "Apakah kamu menyebutkan cuaca/jam/hari/jarak, atau menyatakan keberadaan suatu benda ('ada...')?",
        "branches": [
          {
            "condition": "Cuaca, jam, hari, tanggal, atau jarak",
            "outcome": "Gunakan 'It is...' / 'It's...'",
            "rule": "Contoh: It is raining. / It is seven o'clock. / It is Monday."
          },
          {
            "condition": "Keberadaan benda di suatu tempat ('Ada...')",
            "outcome": "Gunakan 'There is' (1 benda) atau 'There are' (2+ benda)",
            "rule": "Contoh: There is a desk in my room. / There are three chairs."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "It's raining outside, and there's a coffee shop right across the street.",
      "standard": "It is raining outside, and there is a coffee shop across the street.",
      "academicHigh": "There are three public libraries near the main campus.",
      "analysis": "Dalam percakapan santai, 'It is' dan 'There is' sering disingkat menjadi 'It's' dan 'There's'. Dalam tulisan standar dan akademik, tulis bentuk utuh 'It is', 'There is', dan 'There are'."
    },
    "canDoChecklist": [
      "Mampu menyebut cuaca, jam, hari, dan jarak dengan subjek penopang 'It'.",
      "Mampu memilih 'There is' untuk benda tunggal dan 'There are' untuk benda jamak.",
      "Tidak lagi menerjemahkan 'Di tempat X ada Y' menjadi 'In X has Y'."
    ],
    "pocketAxioms": [
      "Cuaca, jam, hari, dan jarak selalu diawali 'It': 'It is raining', 'It is seven o'clock'.",
      "'Ada...' dalam bahasa Inggris adalah 'There is' (satu benda) atau 'There are' (banyak benda), BUKAN 'Have/Has'.",
      "Pola formal 'It is important to...' dibahas khusus pada level B1 setelah kamu menguasai pola kata kerja."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Subjek Penopang 'It' untuk Cuaca, Jam, Hari, & Jarak",
        "explanation": "Saat berbicara tentang cuaca, jam, hari, atau jarak, tidak ada pelaku manusia yang melakukan aksi. Karena kalimat tetap butuh subjek, bahasa Inggris meletakkan 'It' di depan agar struktur kalimat lengkap.",
        "formula": "It + is (atau It's) + Cuaca / Jam / Hari / Jarak",
        "examples": [
          {
            "sentence": "It is raining in Jakarta today.",
            "translation": "Hari ini sedang hujan di Jakarta.",
            "note": "It is + cuaca (bukan 'Is raining')."
          },
          {
            "sentence": "It is seven o'clock in the morning.",
            "translation": "Sekarang pukul tujuh pagi.",
            "note": "It is + jam."
          },
          {
            "sentence": "It is Monday morning.",
            "translation": "Sekarang Senin pagi.",
            "note": "It is + hari."
          },
          {
            "sentence": "It is ten minutes from here to campus.",
            "translation": "Jaraknya sepuluh menit dari sini ke kampus.",
            "note": "It is + jarak atau lama perjalanan."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Very hot today in the park.",
          "correctSentence": "It is very hot today in the park.",
          "linguisticReason": "Kalimat pernyataan wajib memiliki subjek 'It' dan penghubung 'is' sebelum kata sifat 'very hot'."
        }
      },
      {
        "stepNumber": "02",
        "title": "Menyatakan Keberadaan: 'There is' vs 'There are'",
        "explanation": "Untuk menerjemahkan kata 'ada' dalam bahasa Indonesia, bahasa Inggris memakai 'There is' untuk satu benda (atau benda tak terhitung seperti air/kopi) dan 'There are' untuk dua benda atau lebih. Perhatikan benda yang muncul setelah 'is/are' untuk menentukan pilihanmu.",
        "formula": "There is + 1 benda / benda tak terhitung | There are + 2 benda atau lebih",
        "examples": [
          {
            "sentence": "There is a bank near my office.",
            "translation": "Ada sebuah bank di dekat kantor saya.",
            "note": "a bank (tunggal) -> There is."
          },
          {
            "sentence": "There are three chairs in my room.",
            "translation": "Ada tiga kursi di kamar saya.",
            "note": "three chairs (jamak) -> There are."
          },
          {
            "sentence": "Is there a pharmacy near the station?",
            "translation": "Apakah ada apotek di dekat stasiun?",
            "note": "Untuk bertanya, tukar posisi menjadi 'Is there...?' atau 'Are there...?'."
          }
        ],
        "commonPitfall": "Memakai 'There is' untuk benda jamak ('There is many students in class'). Gunakan 'There are many students in class'."
      },
      {
        "stepNumber": "03",
        "title": "Memperbaiki Kebiasaan Indonesia: 'In my room has...' -> 'There is...'",
        "explanation": "Salah satu kesalahan paling umum penutur Indonesia di level A1 adalah memakai 'has/have' untuk menyatakan keberadaan di suatu tempat, misalnya 'In my room has a desk' atau 'In this park have many trees'. Ingat: 'has/have' dipakai jika pemiliknya adalah subjek langsung ('My room has a desk'), sedangkan jika diawali tempat atau ingin berkata 'ada', gunakan 'There is / There are'.",
        "formula": "There is/are + Benda + di Tempat | ATAU: Tempat (tanpa 'In') + has + Benda",
        "examples": [
          {
            "sentence": "There is a desk in my room.",
            "translation": "Ada sebuah meja di kamar saya.",
            "note": "Paling alami untuk menyatakan keberadaan."
          },
          {
            "sentence": "My room has a small desk.",
            "translation": "Kamar saya memiliki sebuah meja kecil.",
            "note": "Boleh memakai 'has' asalkan tidak ada kata depan 'In' di depannya."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "In my room has a desk and two chairs.",
          "correctSentence": "There is a desk and two chairs in my room.",
          "linguisticReason": "'In my room' adalah keterangan tempat, bukan subjek. Gunakan 'There is' untuk menyatakan keberadaan, atau hapus 'In' menjadi 'My room has...'."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penggunaan akurat 'It is' dan 'There is/are' dinilai pada kriteria Grammatical Range and Accuracy saat mendeskripsikan tempat, kota, atau situasi di IELTS Speaking Part 1-2 dan Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Take an Interview, skala 1.0-6.0) menuntut struktur subjek penopang yang lengkap dan kesesuaian tunggal/jamak pada 'There is/are'.",
      "scoringImpact": "Menghilangkan kebiasaan menerjemahkan 'Di ... ada ...' menjadi 'In ... has ...' langsung membuat kalimat deskriptif terdengar alami dan jelas."
    },
    "goldenRules": [
      "Gunakan 'It is' untuk cuaca, jam, hari, tanggal, dan jarak ('It is raining', 'It is seven o'clock').",
      "Gunakan 'There is' untuk satu benda dan 'There are' untuk dua benda atau lebih.",
      "Hindari pola 'In my room has...'; ganti dengan 'There is a desk in my room' atau 'My room has a desk'."
    ],
    "questions": [
      {
        "id": "q-m01c-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "_____ seven o'clock. Let's leave for campus now.",
        "options": [
          "Is",
          "There is",
          "It is",
          "They are"
        ],
        "correctAnswer": "It is",
        "explanation": "Untuk menyatakan jam, bahasa Inggris menggunakan subjek penopang 'It is' ('It is seven o'clock').",
        "ruleReference": "Modul 05: Subjek Penopang It untuk Waktu",
        "errorTag": "SUBJ-MISSING"
      },
      {
        "id": "q-m01c-2",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "_____ three chairs and a small table in the meeting room.",
        "options": [
          "There is",
          "It is",
          "Have",
          "There are"
        ],
        "correctAnswer": "There are",
        "explanation": "Benda pertama setelah 'There' adalah 'three chairs' (jamak), sehingga menggunakan 'There are'.",
        "ruleReference": "Modul 05: There are untuk Benda Jamak",
        "errorTag": "SVA-BASIC"
      },
      {
        "id": "q-m01c-3",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Choose the correct sentence to describe your bedroom:",
        "options": [
          "There is a desk in my room.",
          "In my room has a desk.",
          "In my room there have a desk.",
          "Have a desk in my room."
        ],
        "correctAnswer": "There is a desk in my room.",
        "explanation": "Untuk menyatakan keberadaan ('ada'), gunakan 'There is + benda tunggal + keterangan tempat', bukan 'In my room has'.",
        "ruleReference": "Modul 05: Anti-Pola 'In my room has'",
        "errorTag": "SUBJ-MISSING"
      },
      {
        "id": "q-m01c-4",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Look outside! _____ raining heavily right now.",
        "options": [
          "There is",
          "It is",
          "Is",
          "Has"
        ],
        "correctAnswer": "It is",
        "explanation": "Cuaca seperti hujan ('raining') selalu memakai subjek penopang 'It is' ('It is raining').",
        "ruleReference": "Modul 05: Subjek Penopang It untuk Cuaca",
        "errorTag": "SUBJ-MISSING"
      },
      {
        "id": "q-m01c-5",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Excuse me, _____ a bank near this park?",
        "options": [
          "there is",
          "it is",
          "is there",
          "are there"
        ],
        "correctAnswer": "is there",
        "explanation": "Dalam kalimat tanya keberadaan satu benda ('a bank'), balik posisinya menjadi 'Is there a bank...?'",
        "ruleReference": "Modul 05: Kalimat Tanya Is There / Are There",
        "errorTag": "CLAUSE-ORDER"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-m01c-1",
        "flawedSentence": "In my room has a desk.",
        "flawLocation": "In my room has",
        "correctedSentence": "There is a desk in my room.",
        "linguisticExplanation": "Jangan menerjemahkan 'Di kamar saya ada...' dengan 'In my room has...'. Gunakan 'There is a desk in my room.' atau 'My room has a desk.'",
        "acceptedVariations": [
          "My room has a desk.",
          "There's a desk in my room."
        ],
        "acceptedFixes": [
          "My room has a desk.",
          "There's a desk in my room.",
          "There is a desk in my room"
        ],
        "errorTag": "SUBJ-MISSING"
      },
      {
        "id": "ec-m01c-2",
        "flawedSentence": "Is raining outside today.",
        "flawLocation": "Is raining",
        "correctedSentence": "It is raining outside today.",
        "linguisticExplanation": "Kalimat cuaca wajib menggunakan subjek penopang 'It': 'It is raining outside today.'",
        "acceptedVariations": [
          "It's raining outside today."
        ],
        "acceptedFixes": [
          "It's raining outside today.",
          "It is raining outside today"
        ],
        "errorTag": "SUBJ-MISSING"
      },
      {
        "id": "ec-m01c-3",
        "flawedSentence": "There is three chairs near the window.",
        "flawLocation": "There is",
        "correctedSentence": "There are three chairs near the window.",
        "linguisticExplanation": "'Three chairs' adalah benda jamak (lebih dari satu), sehingga wajib menggunakan 'There are'.",
        "acceptedVariations": [
          "There are three chairs near the window"
        ],
        "acceptedFixes": [
          "There are three chairs near the window"
        ],
        "errorTag": "SVA-BASIC"
      }
    ]
  },
  {
    "id": "modul-02-to-be-foundations",
    "stageNumber": 1,
    "stageName": "Fase 1: Foundation (CEFR A1)",
    "categoryKey": "Sentence Architecture",
    "moduleNumber": 6,
    "title": "Kata Kerja To Be (Am, Is, Are, Was, Were) & Kalimat Nominal vs Verbal",
    "subtitle": "Menghubungkan subjek dengan sifat, profesi, atau lokasi serta memisahkannya dari kata kerja tindakan",
    "levelBadge": "Fase 1 (A1) · Modul 06",
    "estimatedMinutes": 20,
    "usedInExams": [
      "IELTS Writing T1-T2",
      "TOEFL 2026 Write an Email",
      "TOEFL 2026 Build a Sentence"
    ],
    "prerequisite": "Modul 05 (Subjek Penopang Sehari-hari: It is & There is/are)",
    "advancedTerminology": [
      {
        "term": "Copula / Copular Verb",
        "plainLabel": "Kata kerja penghubung (To Be)",
        "note": "To Be bertindak seperti tanda '=' yang menyambungkan subjek dengan kata sifat, profesi, atau lokasi."
      },
      {
        "term": "Auxiliary Verb",
        "plainLabel": "Kata kerja bantu",
        "note": "Selain menjadi penghubung utama, To Be membantu membentuk kalimat sedang berlangsung (is working) dan kalimat pasif (was built)."
      },
      {
        "term": "Zero Copula / Finite Verb",
        "plainLabel": "Kebiasaan menghilangkan To Be tanpa kata kerja utama",
        "note": "Dalam bahasa Indonesia kita bilang 'Kopi ini panas', tetapi dalam bahasa Inggris wajib ada kata kerja penghubung: 'This coffee is hot'."
      }
    ],
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat sehari-hari: dua kalimat menggunakan am/is/are untuk sifat, profesi, atau lokasi, dan satu kalimat dengan kata kerja tindakan TANPA To Be (misalnya agree, work, atau like).",
      "exampleStarter": "My friend is a nurse. The coffee shop is near the park. I agree with your plan.",
      "rubricChecks": [
        "Kalimat dengan kata sifat, profesi, atau lokasi sudah memakai am/is/are yang cocok dengan subjeknya.",
        "Kalimat dengan kata kerja tindakan (seperti agree, work, study, like) TIDAK ditempeli am/is/are di depannya.",
        "Subjek tunggal (he/she/it/satu benda) memakai is/was, sedangkan subjek jamak (we/they/you) memakai are/were."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Bayangkan sakelar lampu yang menyambungkan aliran listrik. Dalam bahasa Inggris, To Be (am, is, are, was, were) adalah sakelar penghubung itu. Di bahasa Indonesia, kita bisa langsung berkata 'Dia ramah' atau 'Kopi ini panas'. Namun dalam bahasa Inggris, kalimat tanpa kata kerja terasa terpotong, sehingga kita wajib memasang To Be: 'She is friendly', 'This coffee is hot'.\n\nDi sisi lain, banyak pemula justru kebablasan memasang To Be di depan kata kerja tindakan, seperti 'I am agree' atau 'He is work'. Di modul ini, kamu akan memisahkan dengan jelas kapan wajib memakai To Be dan kapan harus langsung memakai kata kerja tindakan.",
    "coreConceptSummary": "Gunakan To Be (am, is, are untuk sekarang; was, were untuk lampau) untuk menghubungkan subjek dengan kata sifat ('She is tired'), profesi/identitas ('He is a teacher'), atau lokasi ('We are at the bank').\n\nJangan pernah menempelkan To Be tepat sebelum kata kerja tindakan bentuk dasar! Katakan 'I agree' dan 'She works here', BUKAN 'I am agree' atau 'She is work here'. To Be hanya menemani kata kerja lain saat menyatakan aksi yang sedang berlangsung (To Be + V-ing) atau kalimat pasif (To Be + V3).",
    "decisionTree": [
      {
        "step": "Langkah 1: Cek Ada Kata Kerja Tindakan atau Tidak",
        "question": "Apakah kalimat menyatakan aksi (work, agree, study, eat) atau kondisi/profesi/lokasi (ready, teacher, at home)?",
        "branches": [
          {
            "condition": "Aksi biasa (Simple Present)",
            "outcome": "Langsung pakai kata kerja TANPA To Be",
            "rule": "Contoh: I agree. / She works at a bank. (Bukan: I am agree.)"
          },
          {
            "condition": "Sifat, profesi, identitas, atau lokasi",
            "outcome": "Wajib pakai To Be (am / is / are / was / were)",
            "rule": "Contoh: He is ready. / They were at the park."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "The coffee's hot and we're ready.",
      "standard": "The coffee is hot, and we are ready.",
      "academicHigh": "The class schedule is clear, and all students are prepared.",
      "analysis": "Di semua tingkat bahasa, kesalahan memakai 'I am agree' atau menghilangkan 'is/are' sebelum kata sifat langsung terasa janggal bagi pendengar."
    },
    "canDoChecklist": [
      "Selalu menyertakan am, is, are, was, atau were sebelum kata sifat, profesi, dan lokasi.",
      "Tidak pernah lagi menulis 'I am agree', 'He is work', atau 'She is understand'.",
      "Mampu memilih am/is/are (sekarang) dan was/were (lampau) sesuai subjeknya."
    ],
    "pocketAxioms": [
      "Sifat, profesi, dan lokasi WAJIB memakai To Be ('She is busy', 'He is a driver', 'We are at campus').",
      "Kata kerja tindakan sederhana (agree, know, work, like) DILARANG ditempeli To Be ('I agree', bukan 'I am agree').",
      "Sekarang: I am | He/She/It is | You/We/They are. Lampau: I/He/She/It was | You/We/They were."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "To Be sebagai Penghubung Sifat, Profesi, & Lokasi",
        "explanation": "Saat kalimat tidak memiliki kata kerja tindakan, To Be hadir sebagai jembatan antara subjek dan penjelasnya: kata sifat (hot, busy, happy), profesi/benda (a student, a nurse), atau lokasi (at the office, in the park).",
        "formula": "Subjek + am / is / are / was / were + Kata Sifat / Profesi / Lokasi",
        "examples": [
          {
            "sentence": "This coffee is very hot.",
            "translation": "Kopi ini sangat panas.",
            "note": "is menghubungkan 'This coffee' dengan kata sifat 'very hot'."
          },
          {
            "sentence": "My uncle was a high school teacher.",
            "translation": "Paman saya dulu seorang guru SMA.",
            "note": "was menghubungkan subjek tunggal lampau dengan profesi."
          },
          {
            "sentence": "My keys are on the kitchen table.",
            "translation": "Kunci-kunci saya ada di atas meja dapur.",
            "note": "are menghubungkan subjek jamak 'My keys' dengan lokasi."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The new park very clean.",
          "correctSentence": "The new park is very clean.",
          "linguisticReason": "Bahasa Indonesia boleh langsung menyebut 'Taman baru sangat bersih', tetapi bahasa Inggris wajib menyertakan 'is' sebelum kata sifat 'very clean'."
        }
      },
      {
        "stepNumber": "02",
        "title": "Pasangan Subjek & Waktu: Am, Is, Are vs Was, Were",
        "explanation": "Bentuk To Be berubah mengikuti dua hal: waktu (sekarang atau lampau) dan jumlah subjek (satu atau banyak). Perhatikan juga benda yang tidak bisa dihitung seperti 'water' dan 'information': keduanya selalu dianggap tunggal sehingga memakai 'is' atau 'was'.",
        "formula": "Sekarang: I am | He/She/It is | You/We/They are || Lampau: I/He/She/It was | You/We/They were",
        "examples": [
          {
            "sentence": "The information on the website is clear.",
            "translation": "Informasi di situs web itu jelas.",
            "note": "information tidak dapat dihitung -> selalu tunggal -> 'is'."
          },
          {
            "sentence": "My friends were at the cafe yesterday.",
            "translation": "Teman-teman saya berada di kafe kemarin.",
            "note": "My friends (jamak) + yesterday (lampau) -> 'were'."
          }
        ],
        "commonPitfall": "Memakai 'are' untuk 'information' atau 'money' ('The information are clear'). Gunakan 'is' ('The information is clear')."
      },
      {
        "stepNumber": "03",
        "title": "Hindari 'To Be + Kata Kerja Dasar' (I am agree -> I agree)",
        "explanation": "Ini kesalahan paling umum pembelajar bahasa Indonesia: menempelkan 'am/is/are' di depan kata kerja tindakan seperti agree, understand, work, atau come. Jika sudah ada kata kerja tindakan biasa, kamu TIDAK membutuhkan To Be. To Be hanya menemani kata kerja jika bentuknya V-ing (sedang berlangsung: 'She is working') atau bentuk pasif ('The bank was closed').",
        "formula": "Benar: Subjek + V1 ('I agree') | Sedang berlangsung: Subjek + To Be + V-ing ('She is working')",
        "examples": [
          {
            "sentence": "I agree with your idea.",
            "translation": "Saya setuju dengan idemu.",
            "note": "agree sudah menjadi kata kerja; jangan tambah 'am'."
          },
          {
            "sentence": "Dina is studying at the library now.",
            "translation": "Dina sedang belajar di perpustakaan sekarang.",
            "note": "is + studying (V-ing) sah karena menyatakan aksi yang sedang berlangsung."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "He is understand the map very well.",
          "correctSentence": "He understands the map very well.",
          "linguisticReason": "'Understand' adalah kata kerja utama; hapus 'is' dan tambahkan '-s' untuk subjek tunggal 'He'."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Menghindari kalimat tanpa To Be ('The city very crowded') maupun kelebihan To Be ('They are agree') dinilai langsung pada kriteria Grammatical Range and Accuracy di IELTS Speaking dan Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Write an Email, skala 1.0-6.0) secara konsisten menguji perbedaan kalimat nominal (memakai To Be) dan kalimat verbal.",
      "scoringImpact": "Membersihkan dua kesalahan fondasi ini (hilang To Be dan To Be + V1) segera meningkatkan ketepatan tata bahasa di setiap paragraf."
    },
    "goldenRules": [
      "Gunakan To Be (am, is, are, was, were) saat predikat berupa kata sifat, profesi/benda, atau lokasi.",
      "Bila sudah ada kata kerja tindakan (agree, understand, work, study), gunakan langsung tanpa To Be.",
      "Gunakan To Be + Verb-ing hanya saat aksi sedang berlangsung sekarang ('She is working')."
    ],
    "questions": [
      {
        "id": "q-m02-1",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "My two laptops _____ on the office desk.",
        "options": [
          "is",
          "are",
          "am",
          "was"
        ],
        "correctAnswer": "are",
        "explanation": "'My two laptops' adalah subjek jamak pada waktu sekarang, sehingga menggunakan 'are'.",
        "ruleReference": "Modul 06: Subjek Jamak dengan To Be",
        "errorTag": "SVA-BASIC"
      },
      {
        "id": "q-m02-2",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "Many students in my class _____ with the new schedule.",
        "options": [
          "are agree",
          "is agree",
          "agree",
          "agrees"
        ],
        "correctAnswer": "agree",
        "explanation": "'Agree' adalah kata kerja utama; jangan tambahkan 'are' atau 'is' di depannya. Subjek jamak 'Many students' memakai 'agree'.",
        "ruleReference": "Modul 06: Pemisahan Kalimat Verbal vs Nominal",
        "errorTag": "TOBE-PLUS-VERB"
      },
      {
        "id": "q-m02-3",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "Rani and Budi _____ at the park yesterday afternoon.",
        "options": [
          "was",
          "is",
          "are",
          "were"
        ],
        "correctAnswer": "were",
        "explanation": "'Rani and Budi' adalah subjek jamak dan 'yesterday afternoon' menunjukkan waktu lampau, sehingga wajib memakai 'were'.",
        "ruleReference": "Modul 06: To Be Lampau Was vs Were",
        "errorTag": "SVA-BASIC"
      },
      {
        "id": "q-m02-4",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "Choose the grammatically correct sentence:",
        "options": [
          "This coffee shop very quiet.",
          "I am like this coffee shop.",
          "This coffee shop is very quiet.",
          "He is work near this coffee shop."
        ],
        "correctAnswer": "This coffee shop is very quiet.",
        "explanation": "'Very quiet' adalah kata sifat sehingga wajib dihubungkan dengan 'is'. Pilihan lain menghilangkan To Be atau menempelkannya sebelum kata kerja biasa.",
        "ruleReference": "Modul 06: Kalimat Nominal dengan Kata Sifat",
        "errorTag": "TOBE-PLUS-VERB"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m02-2",
        "flawedSentence": "The result of the English test are good.",
        "flawLocation": "are",
        "correctedSentence": "The result of the English test is good.",
        "linguisticExplanation": "Subjek utamanya adalah 'The result' (tunggal), bukan 'tests', sehingga menggunakan 'is'.",
        "acceptedVariations": [
          "The results of the English test are good."
        ],
        "acceptedFixes": [
          "The results of the English test are good.",
          "The result of the English test is good"
        ],
        "errorTag": "SVA-INTERVENING"
      },
      {
        "id": "ec-m02-1",
        "flawedSentence": "My brother is understand the new bus route.",
        "flawLocation": "is understand",
        "correctedSentence": "My brother understands the new bus route.",
        "linguisticExplanation": "'Understand' adalah kata kerja utama; hapus 'is' dan tambahkan '-s' karena subjeknya tunggal ('My brother').",
        "acceptedVariations": [
          "My brother understands the new bus route"
        ],
        "acceptedFixes": [
          "My brother understands the new bus route"
        ],
        "errorTag": "TOBE-PLUS-VERB"
      },
      {
        "id": "ec-m02-2",
        "flawedSentence": "The students ready for the morning class.",
        "flawLocation": "The students ready",
        "correctedSentence": "The students are ready for the morning class.",
        "linguisticExplanation": "'Ready' adalah kata sifat, sehingga kalimat wajib memakai penghubung 'are' setelah subjek jamak 'The students'.",
        "acceptedVariations": [
          "The students were ready for the morning class."
        ],
        "acceptedFixes": [
          "The students were ready for the morning class.",
          "The students are ready for the morning class"
        ],
        "errorTag": "TOBE-PLUS-VERB"
      }
    ]
  },
  {
    "id": "modul-05-subject-verb-agreement-fundamental",
    "stageNumber": 1,
    "stageName": "Fase 1: Foundation (CEFR A1)",
    "categoryKey": "Sentence Architecture",
    "moduleNumber": 7,
    "title": "Simple Present & Kesesuaian Subjek-Predikat Dasar (-s/-es)",
    "subtitle": "Menyelaraskan subjek tunggal vs jamak, ejaan akhiran -s/-es/-ies, dan kata ganti seperti everyone",
    "levelBadge": "Fase 1 (A1) · Modul 07",
    "estimatedMinutes": 20,
    "usedInExams": [
      "IELTS Writing T1-T2",
      "TOEFL 2026 Complete the Words",
      "TOEFL 2026 Academic Discussion"
    ],
    "prerequisite": "Modul 06 (Kata Kerja To Be (Am, Is, Are, Was, Were) & Kalimat Nominal vs Verbal)",
    "advancedTerminology": [
      {
        "term": "Third-Person Singular Concord",
        "plainLabel": "Akhiran -s/-es untuk subjek tunggal (He/She/It)",
        "note": "Pada Simple Present, hanya subjek tunggal orang ketiga (he, she, it, satu orang/benda) yang menambahkan -s/-es pada kata kerjanya."
      },
      {
        "term": "Intervening Phrase (Proximity Trap)",
        "plainLabel": "Frasa penjelas di tengah antara subjek dan kata kerja",
        "note": "Kata di dalam frasa seperti 'of the students' atau 'with her friends' tidak mengubah apakah subjek utamanya tunggal atau jamak."
      }
    ],
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat Simple Present tentang rutinitas harianmu (pakai I) dan rutinitas satu teman atau anggota keluargamu (pakai he/she dengan akhiran -s/-es/-ies).",
      "exampleStarter": "I wake up at six every day. My sister drinks tea and checks her email. Everyone in my family eats breakfast at home.",
      "rubricChecks": [
        "Kalimat dengan subjek 'I/you/we/they' memakai kata kerja polos tanpa -s.",
        "Kalimat dengan subjek tunggal 'he/she/it/nama orang' memakai akhiran -s, -es, atau -ies dengan ejaan yang tepat.",
        "Kata ganti seperti 'everyone' atau 'each student' dipasangkan dengan kata kerja tunggal berakhiran -s."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Dalam bahasa Indonesia, kata kerja tidak pernah berubah bentuk: 'Saya makan', 'Dia makan', 'Mereka makan'. Dalam bahasa Inggris, kebiasaan sehari-hari (Simple Present) memiliki satu tanda khusus yang wajib diperhatikan: jika pelakunya SATU orang lain atau SATU benda (He, She, It, my friend, the bus), kata kerjanya harus ditambah akhiran -s atau -es.\n\nDi modul ini, kamu akan melatih aturan ejaan -s, -es, dan -ies, membiasakan diri melihat subjek inti tanpa terkecoh kata tambahan di tengah kalimat, serta mengingat bahwa kata seperti 'everyone' dan 'everybody' selalu dihitung tunggal.",
    "coreConceptSummary": "Pada Simple Present, subjek tunggal orang ketiga (He, She, It, satu orang, atau satu benda) wajib memakai kata kerja berakhiran -s/-es ('She works', 'The bus arrives', 'He studies'). Subjek I, You, We, They, dan benda jamak memakai kata kerja dasar tanpa -s ('I work', 'They study').\n\nHati-hati dengan dua jebakan umum: (1) frasa penjelas setelah 'of' atau 'with' tidak mengubah jumlah subjek utama ('The price of the tickets is low'); (2) kata seperti everyone, everybody, someone, nobody, dan each selalu dihitung TUNGGAL ('Everyone likes coffee').",
    "decisionTree": [
      {
        "step": "Langkah 1: Cek Subjek Utamanya",
        "question": "Apakah subjek utamanya He, She, It, satu benda, atau everyone/each?",
        "branches": [
          {
            "condition": "Ya (tunggal orang ketiga)",
            "outcome": "Tambahkan -s / -es / -ies pada kata kerja",
            "rule": "Contoh: She works, he watches, it flies, everyone knows."
          },
          {
            "condition": "Tidak (I, you, we, they, atau jamak)",
            "outcome": "Gunakan kata kerja dasar tanpa -s",
            "rule": "Contoh: I work, you watch, they study, the buses arrive."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "Everyone know this cafe. (salah umum saat bicara cepat)",
      "standard": "Everyone knows this coffee shop.",
      "academicHigh": "Each student submits the weekly report on Friday.",
      "analysis": "Lupa menambahkan '-s' setelah 'he/she/it' atau 'everyone' adalah kesalahan paling sering di level pemula. Membiasakan diri memeriksa akhiran '-s' sejak A1 sangat membantu akurasi menulis dan berbicara."
    },
    "canDoChecklist": [
      "Mampu memilih kata kerja dengan -s/-es/-ies untuk He, She, It, dan satu benda.",
      "Mampu mengeja bentuk -es (watches, goes) dan -ies (studies, carries) dengan benar.",
      "Selalu memperlakukan everyone, someone, nobody, dan each sebagai subjek tunggal."
    ],
    "pocketAxioms": [
      "He / She / It / 1 benda -> kata kerja + -s/-es/-ies. I / You / We / They / jamak -> kata kerja polos.",
      "Kata kerja berakhiran konsonan + y berubah menjadi -ies (study -> studies, carry -> carries).",
      "Everyone, everybody, someone, dan each SELALU tunggal ('Everyone knows', bukan 'Everyone know')."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Aturan Inti -s, -es, dan -ies pada Simple Present",
        "explanation": "Tambahkan '-s' pada sebagian besar kata kerja untuk subjek He/She/It (works, drinks, opens). Tambahkan '-es' jika kata kerja berakhiran -ch, -sh, -s, -x, atau -o (watches, washes, goes). Jika berakhiran huruf mati + y, ubah y menjadi '-ies' (study -> studies, try -> tries); namun jika huruf hidup + y, cukup tambah '-s' (play -> plays).",
        "formula": "He/She/It/Tunggal + Verb[-s/-es/-ies] | I/You/We/They/Jamak + Verb Dasar",
        "examples": [
          {
            "sentence": "The bank opens at eight every weekday.",
            "translation": "Bank itu buka pukul delapan setiap hari kerja.",
            "note": "The bank (tunggal) -> opens (-s)."
          },
          {
            "sentence": "My brother watches the news after dinner.",
            "translation": "Kakak saya menonton berita setelah makan malam.",
            "note": "watch berakhiran -ch -> watches (-es)."
          },
          {
            "sentence": "Rina studies English at the campus library.",
            "translation": "Rina belajar bahasa Inggris di perpustakaan kampus.",
            "note": "study (konsonan d + y) -> studies (-ies)."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "My friend work at a hospital near the park.",
          "correctSentence": "My friend works at a hospital near the park.",
          "linguisticReason": "'My friend' adalah satu orang (setara he/she), sehingga kata kerja Simple Present wajib berakhiran '-s': 'works'."
        }
      },
      {
        "stepNumber": "02",
        "title": "Jangan Terkecoh Kata Tambahan di Tengah Kalimat",
        "explanation": "Kadang ada keterangan tambahan seperti 'of the students' atau 'with her friends' di antara subjek dan kata kerja. Fokuslah hanya pada kata benda inti di awal, bukan kata benda yang paling dekat dengan kata kerja.",
        "formula": "[Subjek Inti] + (keterangan of/with/in ...) + [Kata Kerja sesuai Subjek Inti]",
        "examples": [
          {
            "sentence": "The color of these bags looks very nice.",
            "translation": "Warna tas-tas ini terlihat sangat bagus.",
            "note": "Subjek intinya 'The color' (tunggal), bukan 'bags', jadi pakai 'looks'."
          },
          {
            "sentence": "The prices in this coffee shop are reasonable.",
            "translation": "Harga-harga di kedai kopi ini terjangkau.",
            "note": "Subjek intinya 'The prices' (jamak), bukan 'shop', jadi pakai 'are'."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The manager, along with two staff members, attend the morning meeting.",
          "correctSentence": "The manager, along with two staff members, attends the morning meeting.",
          "linguisticReason": "Subjek intinya tetap 'The manager' (tunggal), sehingga kata kerjanya 'attends'."
        }
      },
      {
        "stepNumber": "03",
        "title": "Kata Ganti Everyone, Everybody, Each, & Every",
        "explanation": "Meski maknanya merujuk pada banyak orang, kata 'everyone', 'everybody', 'someone', 'nobody', 'each', dan 'every' secara tata bahasa selalu dihitung TUNGGAL. Artinya, kata kerjanya selalu memakai akhiran -s/-es atau 'is/has'.",
        "formula": "Everyone / Everybody / Someone / Each / Every + Kata Kerja Tunggal (-s / is / has)",
        "examples": [
          {
            "sentence": "Everyone in my office drinks coffee.",
            "translation": "Semua orang di kantor saya minum kopi.",
            "note": "Everyone -> drinks (tunggal)."
          },
          {
            "sentence": "Each student brings a laptop to class.",
            "translation": "Setiap mahasiswa membawa laptop ke kelas.",
            "note": "Each student -> brings (tunggal)."
          }
        ],
        "commonPitfall": "Menulis 'Everyone like music' atau 'Every students come on time'. Yang benar: 'Everyone likes music' dan 'Every student comes on time'."
      }
    ],
    "examBridge": {
      "ieltsApplication": "Kesesuaian subjek dan kata kerja (-s/-es) merupakan salah satu aspek pertama yang dinilai pada kriteria Grammatical Range and Accuracy di IELTS Speaking dan Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Write an Email, skala 1.0-6.0) secara rutin menguji kecocokan subjek tunggal/jamak termasuk dengan frasa penjelas di tengah kalimat.",
      "scoringImpact": "Menjaga konsistensi akhiran '-s/-es' dan ketepatan subjek-kata kerja mencegah kesalahan berulang yang menurunkan kejelasan tulisan."
    },
    "goldenRules": [
      "Subjek tunggal orang ketiga (He, She, It, satu orang/benda) wajib memakai kata kerja berakhiran -s/-es/-ies pada Simple Present.",
      "Fokus pada kata benda inti subjek dan abaikan frasa tambahan seperti 'of...' atau 'with...' di tengah kalimat.",
      "Kata everyone, everybody, someone, nobody, each, dan every selalu menggunakan kata kerja tunggal."
    ],
    "questions": [
      {
        "id": "q-m05-1",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "My sister carefully _____ her email every morning before work.",
        "options": [
          "check",
          "checks",
          "checking",
          "are check"
        ],
        "correctAnswer": "checks",
        "explanation": "Subjek 'My sister' adalah tunggal orang ketiga pada Simple Present, sehingga kata kerjanya memakai '-s': 'checks'.",
        "ruleReference": "Modul 07: Akhiran -s untuk Subjek Tunggal",
        "errorTag": "SVA-BASIC"
      },
      {
        "id": "q-m05-2",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "Each of the city buses _____ a clear route map inside.",
        "options": [
          "has",
          "have",
          "having",
          "are having"
        ],
        "correctAnswer": "has",
        "explanation": "Kata 'Each' selalu dihitung tunggal, meskipun diikuti 'of the city buses', sehingga kata kerjanya 'has'.",
        "ruleReference": "Modul 07: Kesesuaian Kata Each (Tunggal)",
        "errorTag": "SVA-INTERVENING"
      },
      {
        "id": "q-m05-3",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "The price of these fresh fruits _____ very low at the morning market.",
        "options": [
          "are",
          "were",
          "is",
          "be"
        ],
        "correctAnswer": "is",
        "explanation": "Subjek intinya adalah 'The price' (tunggal), bukan 'fruits', sehingga menggunakan 'is'.",
        "ruleReference": "Modul 07: Subjek Inti vs Frasa Penjelas",
        "errorTag": "SVA-INTERVENING"
      },
      {
        "id": "q-m05-4",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "Everyone in the office _____ our new coffee machine.",
        "options": [
          "like",
          "liking",
          "are like",
          "likes"
        ],
        "correctAnswer": "likes",
        "explanation": "'Everyone' selalu dihitung sebagai subjek tunggal, sehingga kata kerjanya wajib berakhiran '-s': 'likes'.",
        "ruleReference": "Modul 07: Everyone Selalu Tunggal",
        "errorTag": "SVA-BASIC"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m05-2",
        "flawedSentence": "Every student and teacher were ready at the school gate.",
        "flawLocation": "were",
        "correctedSentence": "Every student and teacher was ready at the school gate.",
        "linguisticExplanation": "Kata 'Every' membuat subjek dihitung tunggal meskipun ada 'and', sehingga menggunakan 'was'.",
        "acceptedVariations": [
          "Every student and teacher is ready at the school gate."
        ],
        "acceptedFixes": [
          "Every student and teacher is ready at the school gate.",
          "Every student and teacher was ready at the school gate"
        ],
        "errorTag": "SVA-BASIC"
      },
      {
        "id": "ec-m05-1",
        "flawedSentence": "The quality of these shoes make them comfortable for walking.",
        "flawLocation": "make",
        "correctedSentence": "The quality of these shoes makes them comfortable for walking.",
        "linguisticExplanation": "Subjek utamanya adalah 'The quality' (tunggal), bukan 'shoes', sehingga kata kerjanya harus 'makes'.",
        "acceptedVariations": [
          "The quality of these shoes makes them comfortable for walking"
        ],
        "acceptedFixes": [
          "The quality of these shoes makes them comfortable for walking"
        ],
        "errorTag": "SVA-INTERVENING"
      },
      {
        "id": "ec-m05-2",
        "flawedSentence": "My neighbor carry a heavy bag to the market every morning.",
        "flawLocation": "carry",
        "correctedSentence": "My neighbor carries a heavy bag to the market every morning.",
        "linguisticExplanation": "Subjek 'My neighbor' tunggal dan 'carry' berakhiran konsonan + y, sehingga berubah menjadi 'carries'.",
        "acceptedVariations": [
          "My neighbor carries a heavy bag to the market every morning"
        ],
        "acceptedFixes": [
          "My neighbor carries a heavy bag to the market every morning"
        ],
        "errorTag": "SVA-BASIC"
      }
    ]
  },
  {
    "id": "modul-04-do-does-did-operator",
    "stageNumber": 1,
    "stageName": "Fase 1: Foundation (CEFR A1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 8,
    "title": "Kata Kerja Bantu DO, DOES, DID: Negasi, Tanya, & Penekanan",
    "subtitle": "Membuat kalimat tidak dan pertanyaan dengan do/does/did serta menjaga kata kerja utama tetap bentuk dasar (V1)",
    "levelBadge": "Fase 1 (A1) · Modul 08",
    "estimatedMinutes": 20,
    "usedInExams": [
      "TOEFL 2026 Build a Sentence",
      "TOEFL 2026 Interview",
      "IELTS Speaking P1-P3"
    ],
    "prerequisite": "Modul 07 (Simple Present & Kesesuaian Subjek-Predikat Dasar (-s/-es))",
    "advancedTerminology": [
      {
        "term": "Do-Support (Auxiliary Operator)",
        "plainLabel": "Kata kerja bantu do, does, dan did",
        "note": "Kata kerja tindakan biasa tidak bisa langsung ditempeli 'not' atau dipindah ke depan kalimat; bahasa Inggris meminjam do, does, atau did sebagai kata kerja bantu."
      },
      {
        "term": "Bare Infinitive",
        "plainLabel": "Kata kerja dasar polos (V1 tanpa -s/-ed/to)",
        "note": "Setelah do, does, did, don't, doesn't, atau didn't, kata kerja utama selalu kembali ke bentuk dasar murni."
      },
      {
        "term": "Double Marking",
        "plainLabel": "Menandai -s atau bentuk lampau dua kali",
        "note": "Kesalahan seperti 'did not went' atau 'does not likes' terjadi karena tanda waktu/subjek dipasang di kata bantu sekaligus di kata kerja utama."
      }
    ],
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat pendek: satu kalimat negatif dengan doesn't (sekarang), satu kalimat negatif dengan didn't (kemarin), dan satu pertanyaan dengan Do/Does/Did.",
      "exampleStarter": "My friend doesn't drink coffee. I didn't go to the bank yesterday. Do you work near the campus?",
      "rubricChecks": [
        "Pilihan do (I/you/we/they), does (he/she/it), dan did (semua subjek lampau) sudah tepat.",
        "Kata kerja setelah do/does/did/don't/doesn't/didn't berbentuk dasar polos (V1 tanpa -s dan tanpa -ed/V2).",
        "Pertanyaan meletakkan Do/Does/Did di depan subjek."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Di bahasa Indonesia, kita cukup menambahkan kata 'tidak' di depan kata kerja ('Dia tidak suka kopi'). Di bahasa Inggris, kata kerja tindakan biasa tidak boleh langsung ditempeli 'not' ('She not likes coffee' salah). Kita memerlukan kata kerja bantu DO, DOES, atau DID untuk membentuk kalimat negatif dan kalimat tanya.\n\nSatu aturan emas yang wajib dipegang: begitu do, does, atau did sudah hadir, kata kerja utamanya langsung kembali ke bentuk dasar polos (V1). Jadi kita berkata 'She does not like coffee' dan 'He did not call yesterday', bukan 'does not likes' atau 'did not called'.",
    "coreConceptSummary": "Gunakan DO (untuk I, you, we, they) dan DOES (untuk he, she, it, satu benda) di waktu sekarang, serta DID (untuk semua subjek) di waktu lampau guna membuat kalimat negatif (don't/doesn't/didn't) dan kalimat tanya (Do/Does/Did + Subjek + V1?).\n\nSetiap kali do, does, atau did muncul, kata kerja utamanya WAJIB kembali ke bentuk dasar polos (V1 tanpa -s, -es, atau -ed). Selain menjadi kata kerja bantu, 'do' juga bisa menjadi kata kerja utama yang berarti 'mengerjakan', sehingga bentuk 'I didn't do my homework' sepenuhnya wajar dan benar.",
    "decisionTree": [
      {
        "step": "Langkah 1: Pilih Kata Kerja Bantu",
        "question": "Apakah kejadiannya sekarang atau lampau, dan siapa subjeknya?",
        "branches": [
          {
            "condition": "Sekarang + I/You/We/They/Jamak",
            "outcome": "Gunakan DO / DON'T + V1",
            "rule": "Contoh: We don't work on Sunday. / Do you like tea?"
          },
          {
            "condition": "Sekarang + He/She/It/Tunggal",
            "outcome": "Gunakan DOES / DOESN'T + V1 polos",
            "rule": "Contoh: She doesn't drink milk. / Does he live here?"
          },
          {
            "condition": "Lampau (semua subjek)",
            "outcome": "Gunakan DID / DIDN'T + V1 polos",
            "rule": "Contoh: They didn't call me. / Did you buy coffee?"
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "He doesn't know the new address.",
      "standard": "He does not know the new address.",
      "academicHigh": "The office did not receive the signed form before Friday.",
      "analysis": "Kontraksi seperti don't, doesn't, dan didn't sangat alami dalam percakapan, sedangkan bentuk utuh do not, does not, dan did not dipakai dalam tulisan formal. Keduanya wajib diikuti V1 polos."
    },
    "canDoChecklist": [
      "Mampu memilih do, does, dan did sesuai subjek dan waktu.",
      "Selalu mengembalikan kata kerja utama ke bentuk V1 polos setelah do/does/did.",
      "Mampu memakai 'do' sebagai kata bantu sekaligus kata kerja utama ('I didn't do the task')."
    ],
    "pocketAxioms": [
      "Setelah do, does, did (dan don't, doesn't, didn't), kata kerja utama SELALU kembali ke V1 polos.",
      "Jangan pernah menulis 'doesn't likes' atau 'didn't went'; yang benar 'doesn't like' dan 'didn't go'.",
      "Gunakan 'does' hanya untuk subjek tunggal sekarang; gunakan 'did' untuk semua subjek lampau."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Membuat Kalimat Negatif & Tanya dengan DO, DOES, DID",
        "explanation": "Saat sebuah kalimat memakai kata kerja tindakan biasa (seperti work, eat, buy, know), sisipkan do/does/did untuk menampung 'not' pada kalimat negatif atau pindah ke depan subjek pada kalimat tanya. Tanpa kata bantu ini, kalimat menjadi tidak baku.",
        "formula": "Negatif: Subjek + do/does/did + not + V1 | Tanya: Do/Does/Did + Subjek + V1?",
        "examples": [
          {
            "sentence": "This cafe does not open on Sunday.",
            "translation": "Kafe ini tidak buka pada hari Minggu.",
            "note": "does not + open (V1 polos)."
          },
          {
            "sentence": "Did you check your email this morning?",
            "translation": "Apakah kamu memeriksa emailmu pagi ini?",
            "note": "Did + you + check (V1 polos)."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "My friend did not went to the park yesterday.",
          "correctSentence": "My friend did not go to the park yesterday.",
          "linguisticReason": "'did not' sudah menandai waktu lampau, sehingga kata kerjanya harus kembali ke bentuk dasar 'go', bukan 'went'."
        }
      },
      {
        "stepNumber": "02",
        "title": "Aturan V1 Polos: Hindari Penandaan Ganda",
        "explanation": "Begitu 'does' sudah menandai subjek tunggal atau 'did' sudah menandai waktu lampau, jangan pasang lagi akhiran '-s' atau bentuk lampau pada kata kerja utamanya. Tanda waktu dan subjek cukup muncul satu kali saja pada kata bantu.",
        "formula": "DO / DOES / DID + Subjek + V1 Polos (tanpa -s, tanpa -ed, tanpa to)",
        "examples": [
          {
            "sentence": "Does your teacher explain the homework clearly?",
            "translation": "Apakah gurumu menjelaskan PR dengan jelas?",
            "note": "Does + your teacher + explain (tanpa -s)."
          },
          {
            "sentence": "The app update did not fix the sound problem.",
            "translation": "Pembaruan aplikasi tidak memperbaiki masalah suara itu.",
            "note": "did not + fix (tanpa -ed)."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "She does not understands this bus map.",
          "correctSentence": "She does not understand this bus map.",
          "linguisticReason": "Setelah 'does not', akhiran '-s' pada 'understands' wajib dilepas menjadi 'understand'."
        }
      },
      {
        "stepNumber": "03",
        "title": "Penekanan (Emphatic DO) & 'Do' sebagai Kata Kerja Utama",
        "explanation": "Kadang kamu melihat 'do/does/did' di kalimat positif untuk memberi penekanan bahwa sesuatu benar-benar terjadi ('I did lock the door!'). Selain itu, 'do' juga berarti 'mengerjakan', sehingga kalimat negatifnya memakai dua 'do': kata bantu + kata kerja utama ('I did not do the dishes').",
        "formula": "Penekanan: Subjek + do/does/did + V1 | Kata kerja utama: Subjek + do/does/did not + do",
        "examples": [
          {
            "sentence": "I really did send the email last night.",
            "translation": "Saya sungguh sudah mengirim email itu tadi malam.",
            "note": "did send = menegaskan kebenaran kejadian lampau."
          },
          {
            "sentence": "He did not do his homework yesterday.",
            "translation": "Dia tidak mengerjakan PR-nya kemarin.",
            "note": "did not (kata bantu) + do (kata kerja utama)."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Budi did not the homework on time.",
          "correctSentence": "Budi did not do the homework on time.",
          "linguisticReason": "'did not' hanyalah kata bantu negatif; kalimat tetap membutuhkan kata kerja utama 'do' (mengerjakan)."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Menghindari penandaan ganda ('did not went', 'does not works') menjaga ketepatan bentuk kata kerja pada kriteria Grammatical Range and Accuracy di IELTS Writing dan Speaking.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Take an Interview, skala 1.0-6.0) sering menguji pasangan kata kerja bantu do/does/did dengan kata kerja dasar V1.",
      "scoringImpact": "Menguasai aturan V1 polos setelah do/does/did langsung menghilangkan kesalahan dasar kalimat negatif dan tanya."
    },
    "goldenRules": [
      "Setelah do, does, did (dan bentuk negatifnya), kata kerja utama SELALU kembali ke bentuk dasar (V1 polos).",
      "Gunakan 'does' hanya untuk subjek tunggal orang ketiga (He, She, It, satu benda) di masa sekarang.",
      "Gunakan 'did' untuk semua subjek di masa lampau."
    ],
    "questions": [
      {
        "id": "q-m04-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "My brother did not _____ the morning bus yesterday.",
        "options": [
          "catches",
          "caught",
          "catch",
          "catching"
        ],
        "correctAnswer": "catch",
        "explanation": "Setelah 'did not', kata kerja utama wajib kembali ke bentuk dasar polos (V1): 'catch'.",
        "ruleReference": "Modul 08: V1 Polos Setelah Did Not",
        "errorTag": "DO-DOUBLE-MARK"
      },
      {
        "id": "q-m04-2",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Why _____ the campus library close early on Saturday?",
        "options": [
          "does",
          "do",
          "is",
          "are"
        ],
        "correctAnswer": "does",
        "explanation": "'The campus library' adalah subjek tunggal sekarang dengan kata kerja tindakan 'close', sehingga memerlukan 'does'.",
        "ruleReference": "Modul 08: Pertanyaan dengan Does",
        "errorTag": "SVA-BASIC"
      },
      {
        "id": "q-m04-3",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "You think I forgot, but I _____ call the bank this morning!",
        "options": [
          "do",
          "did",
          "was",
          "have"
        ],
        "correctAnswer": "did",
        "explanation": "Untuk menegaskan aksi lampau yang benar-benar terjadi ('this morning'), gunakan Emphatic 'did' + V1 ('did call').",
        "ruleReference": "Modul 08: Penekanan dengan Did",
        "errorTag": "DO-DOUBLE-MARK"
      },
      {
        "id": "q-m04-4",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Choose the correct negative sentence:",
        "options": [
          "Rina does not likes sweet tea.",
          "Rina not like sweet tea.",
          "Rina does not like sweet tea.",
          "Rina is not like sweet tea."
        ],
        "correctAnswer": "Rina does not like sweet tea.",
        "explanation": "Subjek tunggal 'Rina' memakai 'does not' diikuti kata kerja polos 'like' (tanpa -s).",
        "ruleReference": "Modul 08: Negasi dengan Does Not + V1",
        "errorTag": "DO-DOUBLE-MARK"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m04-2",
        "flawedSentence": "Does the teacher explains the lesson clearly?",
        "flawLocation": "explains",
        "correctedSentence": "Does the teacher explain the lesson clearly?",
        "linguisticExplanation": "Setelah kata kerja bantu 'Does', kata kerja utama wajib kembali ke bentuk dasar polos 'explain' (tanpa -s).",
        "acceptedVariations": [
          "Does the teacher explain the lesson clearly"
        ],
        "acceptedFixes": [
          "Does the teacher explain the lesson clearly"
        ],
        "errorTag": "DO-DOUBLE-MARK"
      },
      {
        "id": "ec-m04-1",
        "flawedSentence": "The phone update does not fixes the battery problem.",
        "flawLocation": "fixes",
        "correctedSentence": "The phone update does not fix the battery problem.",
        "linguisticExplanation": "Setelah 'does not', kata kerja 'fixes' wajib kembali ke bentuk dasar polos 'fix'.",
        "acceptedVariations": [
          "The phone update doesn't fix the battery problem."
        ],
        "acceptedFixes": [
          "The phone update doesn't fix the battery problem.",
          "The phone update does not fix the battery problem"
        ],
        "errorTag": "DO-DOUBLE-MARK"
      },
      {
        "id": "ec-m04-2",
        "flawedSentence": "She did not bought coffee this morning.",
        "flawLocation": "bought",
        "correctedSentence": "She did not buy coffee this morning.",
        "linguisticExplanation": "'did not' sudah menunjukkan waktu lampau, sehingga 'bought' harus kembali ke bentuk dasar 'buy'.",
        "acceptedVariations": [
          "She didn't buy coffee this morning."
        ],
        "acceptedFixes": [
          "She didn't buy coffee this morning.",
          "She did not buy coffee this morning"
        ],
        "errorTag": "DO-DOUBLE-MARK"
      }
    ]
  },
  {
    "id": "modul-00d-5w1h-basic-questions",
    "stageNumber": 1,
    "stageName": "Fase 1: Foundation (CEFR A1)",
    "categoryKey": "Sentence Architecture",
    "moduleNumber": 9,
    "title": "Kata Tanya Inti (5W1H) & Urutan Kata Pertanyaan Dasar",
    "subtitle": "Menggali informasi dengan What, Who, Where, When, Why, How, pertanyaan dengan To Be dan Do/Does/Did, serta Yes/No Short Answers",
    "levelBadge": "Fase 1 (A1) · Modul 09",
    "estimatedMinutes": 20,
    "usedInExams": [
      "TOEFL 2026 Build a Sentence",
      "TOEFL 2026 Interview",
      "IELTS Speaking P1"
    ],
    "prerequisite": "Modul 08 (Kata Kerja Bantu DO, DOES, DID: Negasi, Tanya, & Penekanan)",
    "advancedTerminology": [
      {
        "term": "Subject-Auxiliary Inversion",
        "plainLabel": "Memindahkan kata kerja bantu ke depan subjek saat bertanya",
        "note": "Untuk membuat pertanyaan, 'You are ready' dibalik menjadi 'Are you ready?' dan 'Where is the station?'."
      },
      {
        "term": "Short Answer Concord",
        "plainLabel": "Jawaban singkat Yes/No yang mencocokkan kata kerja bantu",
        "note": "Pertanyaan dengan 'Is/Are' dijawab dengan 'Yes, she is / No, they aren't', sedangkan 'Do/Does' dijawab dengan 'Yes, I do / No, he doesn't'."
      }
    ],
    "freeProductionPrompt": {
      "instruction": "Tulis 3 pertanyaan pendek memakai kata tanya berbeda (Who, Where, When, Why, atau How) dan satu jawaban singkat Yes/No yang lengkap ('Yes, I am.' / 'No, she isn't.').",
      "exampleStarter": "Where is the nearest bus stop? Who is your English teacher? Is the library open today? Yes, it is.",
      "rubricChecks": [
        "Kata kerja bantu (am, is, are, do, does) sudah dipindahkan ke depan subjek di setiap pertanyaan.",
        "Pilihan kata tanya (Who untuk orang, Where untuk tempat, When untuk waktu, Why untuk alasan) sesuai konteks.",
        "Jawaban singkat Yes/No menyertakan subjek pronoun dan kata kerja bantu ('Yes, it is.'), bukan hanya 'Yes'."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Belajar berbicara bahasa Inggris tidak lengkap jika kita hanya bisa menjawab; kita juga harus mampu bertanya. Kemampuan mengajukan pertanyaan adalah kunci aktif dalam menggali informasi, memecahkan masalah, dan menjalin dialog yang bermakna.\n\nDi modul ini, kita akan membedah taksonomi 6 kata tanya inti (5W1H): What untuk objek atau informasi, Who untuk pelaku manusia, Where untuk lokasi, When untuk waktu, Why untuk alasan, dan How untuk cara atau kondisi. Kamu juga akan menguasai cara membalik urutan kata untuk membentuk pertanyaan sederhana dengan kata kerja to be, serta menjawabnya dengan pola jawaban singkat (short answers) yang percaya diri.",
    "coreConceptSummary": "Pertanyaan bahasa Inggris terbagi atas dua kelompok besar: Information Questions (WH-Questions) yang menuntut jawaban berupa data informasi lengkap, dan Yes/No Questions yang menuntut konfirmasi ya atau tidak.\n\nBaik dengan To Be (am, is, are, was, were) maupun dengan kata kerja aksi (do, does, did), kata kerja bantu WAJIB berada di depan subjek: WH-Word + [am/is/are] + Subject + Complement? atau WH-Word + [do/does/did] + Subject + V1 polos?. Hindari urutan terbalik ala bahasa Indonesia (\"Where you live?\" -> \"Where do you live?\").",
    "decisionTree": [
      {
        "step": "Langkah 1: Menentukan Tipe Informasi yang Ingin Ditanyakan",
        "question": "Apakah kamu menanyakan pelaku orang, lokasi tempat, waktu, alasan, atau cara?",
        "branches": [
          {
            "condition": "Orang / Pelaku Manusia",
            "outcome": "Gunakan kata tanya 'Who'",
            "rule": "Contoh: Who is your supervisor?"
          },
          {
            "condition": "Lokasi Tempat / Keberadaan",
            "outcome": "Gunakan kata tanya 'Where'",
            "rule": "Contoh: Where is the main library?"
          },
          {
            "condition": "Waktu Peristiwa",
            "outcome": "Gunakan kata tanya 'When'",
            "rule": "Contoh: When is the final exam?"
          },
          {
            "condition": "Alasan / Sebab",
            "outcome": "Gunakan kata tanya 'Why'",
            "rule": "Contoh: Why is the lab closed today?"
          },
          {
            "condition": "Kondisi / Cara / Kuantitas",
            "outcome": "Gunakan kata tanya 'How'",
            "rule": "Contoh: How are you? How much is this ticket?"
          }
        ]
      },
      {
        "step": "Langkah 2: Menentukan Urutan Kata dalam Pertanyaan",
        "question": "Apakah kata kerja bantu (am/is/are) sudah dipindahkan ke depan mendahului subjek?",
        "branches": [
          {
            "condition": "Ya, Inversi Berhasil (To Be + Subjek)",
            "outcome": "Struktur pertanyaan sah secara gramatikal",
            "rule": "Contoh: Is she ready? (Bukan: She is ready?)"
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "Where's the party at tonight?",
      "standard": "Where will the reception take place tonight?",
      "academicHigh": "When will the new community library open on weekdays?",
      "analysis": "Penguasaan kata tanya memungkinkan pergeseran dari sekadar bertanya tempat secara kasual hingga formulasi pertanyaan wawancara kerja atau diskusi kelas."
    },
    "canDoChecklist": [
      "Mampu memilih kata tanya yang tepat dari 6 unsur 5W1H sesuai jenis informasi yang dicari.",
      "Mampu menyusun kalimat tanya dengan To Be (Am I? Is he? Are they?) secara tepat.",
      "Mampu menyusun kalimat tanya kata kerja aksi dengan Do/Does/Did + Subjek + V1 polos tanpa salah urutan kata.",
      "Mampu menjawab Yes/No questions menggunakan pola Short Answers yang baku (Yes, he is / No, they do not)."
    ],
    "pocketAxioms": [
      "Prinsip Inversi Tanya: Dalam kalimat tanya, kata kerja bantu (to be) selalu mendahului subjek.",
      "Prinsip Why-Because: Pertanyaan berawalan Why dijawab dengan klausa penjelas berawalan Because.",
      "Prinsip Jawaban Singkat: Jangan hanya menjawab Yes/No tunggal; sertakan pronoun dan kata kerja bantu (Yes, I am)."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Taksonomi 6 Kata Tanya Inti (5W1H) & Fungsi Semantiknya",
        "explanation": "Untuk menggali informasi terarah, bahasa Inggris menyediakan 6 kata tanya inti: What (menanyakan benda atau definisi), Who (menanyakan orang), Where (menanyakan tempat), When (menanyakan waktu), Why (menanyakan alasan penyebab), dan How (menanyakan kondisi, cara, usia, atau jumlah).",
        "formula": "What (Benda) | Who (Orang) | Where (Tempat) | When (Waktu) | Why (Alasan) | How (Cara/Kondisi)",
        "examples": [
          {
            "sentence": "What is the title of your favorite book?",
            "translation": "Apa judul buku favorit Anda?",
            "note": "What menanyakan informasi mengenai suatu benda atau konsep."
          },
          {
            "sentence": "Where are the international delegates staying?",
            "translation": "Di mana para delegasi internasional tersebut menginap?",
            "note": "Where menanyakan lokasi keberadaan."
          }
        ],
        "commonPitfall": "Menggunakan kata what saat menanyakan orang (misalnya What is that person? ❌ alih-alih Who is that person? ✔)."
      },
      {
        "stepNumber": "02",
        "title": "Struktur Pertanyaan dengan Kata Kerja Bantu To Be (Am, Is, Are)",
        "explanation": "Berbeda dengan bahasa Indonesia yang cukup menaikkan intonasi di akhir kalimat (\"Kamu siap?\"), kalimat tanya bahasa Inggris mewajibkan perubahan susunan kata (Subject-Verb Inversion). Kata kerja bantu to be dipindahkan ke depan subjek. Jika ada kata tanya WH, letakkan kata tanya tersebut di posisi paling depan.",
        "formula": "WH-Word + [am / is / are] + Subject + Complement?",
        "examples": [
          {
            "sentence": "Where is the campus library located?",
            "translation": "Di manakah perpustakaan kampus tersebut berlokasi?",
            "note": "Where (WH) + is (to be) + the campus library (subjek) + located (pelengkap)?"
          },
          {
            "sentence": "Why are the students excited about the field trip?",
            "translation": "Mengapa para siswa antusias tentang karyawisata tersebut?",
            "note": "Why + are + the students + excited...?"
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Where you are going today?",
          "correctSentence": "Where are you going today?",
          "linguisticReason": "Kata kerja to be (are) wajib mendahului subjek (you) saat menyusun kalimat tanya bahasa Inggris."
        }
      },
      {
        "stepNumber": "03",
        "title": "Struktur Pertanyaan dengan Do, Does, Did & Anti-Salah Urutan Kata",
        "explanation": "Saat kalimat tanyamu memakai kata kerja aksi (live, work, study, open, finish), kamu TIDAK boleh sekadar meletakkan kata tanya di depan pernyataan (\"Where you work?\" salah). Bahasa Inggris mewajibkan kata kerja bantu do, does (he/she/it), atau did (lampau) tepat sebelum subjek, diikuti kata kerja utama berbentuk V1 polos. Rumus ini menjaga urutan kata pertanyaanmu selalu akurat pada wawancara maupun TOEFL 2026 Build a Sentence.",
        "formula": "WH-Word + [do / does / did] + Subject + V1 Polos?  |  Yes/No: [Do / Does / Did] + Subject + V1 Polos?",
        "examples": [
          {
            "sentence": "What time does the campus library close on Saturdays?",
            "translation": "Pukul berapa perpustakaan kampus tutup pada hari Sabtu?",
            "note": "What time + does (subjek tunggal) + the campus library + close (V1 polos, bukan closes).",
            "isCorrect": true
          },
          {
            "sentence": "Where did your team meet before the morning presentation?",
            "translation": "Di mana tim Anda bertemu sebelum presentasi pagi?",
            "note": "Where + did (lampau) + your team + meet (V1 polos, bukan met).",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "When the train arrives at the central station?",
          "correctSentence": "When does the train arrive at the central station?",
          "linguisticReason": "Kalimat tanya dengan kata kerja aksi wajib memakai kata bantu \"does\" sebelum subjek tunggal (\"the train\") dan mengembalikan kata kerja ke V1 polos (\"arrive\")."
        }
      },
      {
        "stepNumber": "04",
        "title": "Pertanyaan Konfirmasi Yes/No & Pola Jawaban Singkat (Short Answers)",
        "explanation": "Yes/No Questions adalah pertanyaan yang tidak menggunakan kata tanya 5W1H, melainkan langsung diawali oleh kata kerja bantu. Cara menjawab yang sopan dan alami bukanlah sekadar mengatakan \"Yes\" atau \"No\" sepatah kata, melainkan menyertakan kata ganti dan kata bantu to be.",
        "formula": "Pertanyaan: [Am / Is / Are] + Subject + Complement? -> Jawaban: Yes, [Pronoun] + be / No, [Pronoun] + be not",
        "examples": [
          {
            "sentence": "Is Mr. Budi available for a quick chat this morning?, Yes, he is.",
            "translation": "Apakah Pak Budi bisa diajak berbincang pagi ini?, Ya, beliau bersedia.",
            "note": "Jawaban singkat positif: Yes, he is."
          },
          {
            "sentence": "Are they members of the editorial board?, No, they are not (they aren't).",
            "translation": "Apakah mereka anggota dewan editorial?, Bukan, mereka bukan anggota.",
            "note": "Jawaban singkat negatif: No, they are not."
          }
        ],
        "commonPitfall": "Menjawab Yes/No questions hanya dengan \"Yes\" atau \"No\" tunggal tanpa pronoun dan kata kerja bantu. Hal ini terdengar dingin dan kurang bersahabat bagi penutur asli."
      }
    ],
    "examBridge": {
      "ieltsApplication": "Pada IELTS Speaking, memahami struktur pertanyaan dan membedakan maksud kata tanya mendukung respons yang relevan pada kriteria Fluency and Coherence serta Grammatical Range and Accuracy.",
      "toeflApplication": "TOEFL iBT 2026 (Take an Interview dan Listen and Choose a Response, skala 1.0-6.0) menuntut pemahaman cepat terhadap pola pertanyaan langsung maupun klarifikasi.",
      "scoringImpact": "Mencegah salah tangkap maksud pertanyaan dan membantu menyusun kalimat tanya maupun jawaban singkat secara tepat."
    },
    "goldenRules": [
      "Pindahkan kata kerja bantu (am, is, are) ke depan subjek saat membentuk pertanyaan.",
      "Gunakan kata tanya yang tepat: Who untuk orang, Where untuk tempat, When untuk waktu, Why untuk alasan.",
      "Jawab Yes/No questions dengan format lengkap: Yes, I am atau No, she isn't."
    ],
    "questions": [
      {
        "id": "q-m00d-1",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "Kata tanya manakah yang tepat untuk melengkapi: \"_____ is your favourite English lecturer?\"",
        "options": [
          "Who",
          "Where",
          "Why",
          "When"
        ],
        "correctAnswer": "Who",
        "explanation": "Pertanyaan ini menanyakan sosok orang (dosen favorit), sehingga kata tanya yang wajib digunakan adalah Who.",
        "ruleReference": "Modul 09: Question Word Who for Persons",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-m00d-2",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "Pilihlah susunan kalimat tanya yang benar secara gramatikal bahasa Inggris:",
        "options": [
          "Where your office located is?",
          "Is where your office located?",
          "Where your office is located?",
          "Where is your office located?"
        ],
        "correctAnswer": "Where is your office located?",
        "explanation": "Struktur pertanyaan baku adalah Question Word (Where) + kata kerja bantu to be (is) + Subject (your office) + Complement (located)?",
        "ruleReference": "Modul 09: WH-Question Inversion Structure",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-m00d-3",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Seseorang bertanya: \"Are you and your friend ready for the trip?\" Jawaban singkat yang benar adalah:",
        "options": [
          "Yes, I am.",
          "Yes, you are.",
          "Yes, we are.",
          "Yes, they are."
        ],
        "correctAnswer": "Yes, we are.",
        "explanation": "Subjek \"you and your colleague\" merujuk pada pihak jamak kami/kita, sehingga dijawab dengan pronoun \"we\" -> \"Yes, we are.\"",
        "ruleReference": "Modul 09: Short Answer Subject Concord",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-m00d-4",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Pilihlah kalimat tanya dengan kata kerja aksi yang urutan katanya 100% benar:",
        "options": [
          "What time the shuttle bus leaves from the north gate?",
          "What time does the shuttle bus leave from the north gate?",
          "What time does the shuttle bus leaves from the north gate?",
          "What time leaves the shuttle bus from the north gate?"
        ],
        "correctAnswer": "What time does the shuttle bus leave from the north gate?",
        "explanation": "Pertanyaan kata kerja aksi wajib mengikuti urutan WH-Word + does + Subjek (\"the shuttle bus\") + V1 polos (\"leave\", tanpa -s).",
        "ruleReference": "Modul 09: Pertanyaan dengan Do/Does/Did & V1 Polos",
        "errorTag": "DO-DOUBLE-MARK"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-m00d-1",
        "flawedSentence": "Where the library is located on this campus?",
        "flawLocation": "the library is located",
        "correctedSentence": "Where is the library located on this campus?",
        "linguisticExplanation": "Dalam kalimat tanya dengan kata tanya WH, kata kerja to be (is) wajib diletakkan sebelum subjek (the library).",
        "errorTag": "CLAUSE-ORDER",
        "acceptedFixes": [
          "Where is the library located on this campus"
        ]
      },
      {
        "id": "ec-m00d-2",
        "flawedSentence": "Is she a medical doctor?, Yes, she does.",
        "flawLocation": "Yes, she does",
        "correctedSentence": "Is she a medical doctor?, Yes, she is.",
        "linguisticExplanation": "Pertanyaan diawali dengan kata kerja to be \"Is\", sehingga jawaban singkat wajib selaras menggunakan to be \"she is\", bukan kata kerja bantu \"does\".",
        "errorTag": "TOBE-PLUS-VERB",
        "acceptedFixes": [
          "Is she a medical doctor?, Yes, she is"
        ]
      }
    ]
  },
  {
    "id": "modul-a1-imperatives-basic-connectors",
    "stageNumber": 1,
    "stageName": "Fase 1: Foundation (CEFR A1)",
    "categoryKey": "Sentence Architecture",
    "moduleNumber": 10,
    "title": "Penghubung Kalimat Dasar (and, but, or, because, so) & Mekanika Penulisan Wajib",
    "subtitle": "Menyambung ide dengan and/but/or/because/so tanpa jebakan \"Because..., so...\", urutan baku Determiner + Adjective + Noun (Opini sebelum Fakta), serta kapitalisasi & apostrof wajib",
    "levelBadge": "Fase 1 (A1) · Modul 10",
    "estimatedMinutes": 20,
    "usedInExams": [
      "TOEFL 2026 Write an Email",
      "IELTS Writing T1-T2",
      "TOEFL 2026 Build a Sentence"
    ],
    "prerequisite": "Modul 09 (Kata Tanya Inti (5W1H) & Urutan Kata Pertanyaan Dasar)",
    "advancedTerminology": [
      {
        "term": "Coordinating & Causal Connectors",
        "plainLabel": "Kata penghubung dasar antargagasan (and, but, or, because, so)",
        "note": "Menyambungkan dua gagasan secara logis tanpa menggandakan penghubung sebab-akibat (\"because ... so\")."
      },
      {
        "term": "Noun Phrase Order (Opinion Before Fact)",
        "plainLabel": "Urutan praktis frasa benda: Determiner + Opini + Fakta + Kata Benda",
        "note": "Sebagai pengganti hafalan urutan panjang yang kaku, cukup pegang prinsip inti: penentu (a/the/my) -> sifat opini (useful, clean) -> sifat fakta (new, blue, local) -> benda utama."
      },
      {
        "term": "Apostrophe Mechanics (Contraction vs Possessive)",
        "plainLabel": "Membedakan tanda apostrof singkatan (don't, it's) vs kepemilikan (its, Dina's)",
        "note": "\"It's\" selalu singkatan dari \"it is / it has\", sedangkan \"its\" tanpa apostrof berarti kepemilikan (\"its schedule\")."
      }
    ],
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat pendek yang rapi: (1) satu kalimat memakai penghubung \"because\" atau \"so\" tanpa duplikasi, (2) satu kalimat berisi frasa benda ber-2 kata sifat [Opini + Fakta + Noun] (mis. \"a useful new app\"), dan (3) satu kalimat dengan kapitalisasi hari/bulan serta pembedaan tepat antara \"it's\" dan \"its\" atau \"don't\".",
      "exampleStarter": "I take the morning train because the main road is busy. Our library has a quiet modern study room. On Monday in July, it's easy to check the campus bus and its schedule.",
      "rubricChecks": [
        "Penghubung sebab-akibat hanya memakai SATU kata (\"because\" ATAU \"so\", tidak pernah \"Because..., so...\").",
        "Frasa benda mengikuti urutan Determiner + Opini + Fakta + Noun (\"a clean small cafe\", bukan \"a cafe small clean\").",
        "Kapitalisasi (\"I\", nama hari, nama bulan) serta tanda apostrof (\"don't\", \"it's\" = it is vs \"its\" = miliknya) 100% akurat."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Setelah mampu menyusun kalimat tunggal S-V-O, langkah penting penutup Fase 1 (A1) adalah menyambung gagasan secara logis dan menuliskannya dengan mekanika yang bersih. Dalam penulisan email kampus maupun esai awal, tiga kesalahan kecil paling sering menjatuhkan kerapian teks: menggabungkan \"Because..., so...\", salah urutan kata sifat di depan kata benda, serta lupa huruf kapital dan tertukar antara \"it's\" dan \"its\".\n\nDi modul ini, kamu akan menguasai lima penghubung dasar (and, but, or, because, so), aturan praktis urutan kata sifat [Opini sebelum Fakta + Noun], serta mekanika penulisan wajib untuk kapitalisasi dan apostrof.",
    "coreConceptSummary": "Sambungkan gagasan dasar memakai lima penghubung inti: and (menambah), but (kontras), or (pilihan), because (sebab), dan so (akibat). Aturan keras: pilih SALAH SATU antara \"because\" dan \"so\" dalam satu kalimat (\"Because it rained, I stayed home\" ATAU \"It rained, so I stayed home\", jangan \"Because..., so...\").\n\nSaat memakai lebih dari satu kata sifat di depan kata benda, pakai urutan praktis [Determiner + Opini + Fakta + Noun] (\"a useful new guide\", \"a quiet local library\"). Terakhir, jaga mekanika penulisan: kapitalisasi wajib untuk \"I\", nama hari (Monday), bulan (July), bahasa/kebangsaan (English, Indonesian), serta bedakan apostrof singkatan (\"don't\", \"it's\" = it is) dari kepemilikan tanpa apostrof (\"its\").",
    "decisionTree": [
      {
        "step": "Langkah 1: Pilih Penghubung Logis",
        "question": "Apa hubungan antara gagasan pertama dan kedua?",
        "branches": [
          {
            "condition": "Menambah / Kontras / Pilihan",
            "outcome": "and (tambah) | but (kontras) | or (pilihan)",
            "rule": "Contoh: The room is small, but it has bright windows."
          },
          {
            "condition": "Sebab vs Akibat",
            "outcome": "because + alasan ATAU , so + akibat (pilih satu saja!)",
            "rule": "Hindari jebakan \"Because..., so...\"."
          }
        ]
      },
      {
        "step": "Langkah 2: Cek Urutan Frasa Benda & Apostrof",
        "question": "Apakah kata sifat opini sudah di depan fakta, dan \"it's\" vs \"its\" sudah benar?",
        "branches": [
          {
            "condition": "Dua kata sifat sebelum kata benda",
            "outcome": "Determiner + Opini + Fakta + Noun",
            "rule": "Contoh: \"a helpful local map\" (opini \"helpful\" sebelum fakta \"local\")."
          },
          {
            "condition": "Menguji \"it's\" vs \"its\"",
            "outcome": "Coba ganti dengan \"it is\": cocok -> it's | bermakna \"miliknya\" -> its",
            "rule": "Contoh: \"It's a fast train, and its seats are clean.\""
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "its monday and im tired because of traffic so i stay home",
      "standard": "It's Monday, and I'm tired because the traffic was heavy.",
      "academicHigh": "The new commuter line opened in July, and its reliable daily schedule helps local residents.",
      "analysis": "Penghubung yang bersih, urutan frasa benda yang natural, serta kapitalisasi dan apostrof yang akurat langsung mengangkat keterbacaan tulisan pemula."
    },
    "canDoChecklist": [
      "Mampu menyambung dua ide dengan and, but, or, because, dan so tanpa jebakan \"Because..., so...\".",
      "Mampu menyusun frasa benda berpola Determiner + Opini + Fakta + Noun secara natural.",
      "Mampu menulis kapitalisasi wajib (I, hari, bulan, bahasa) dan membedakan don't, it's (it is) vs its (miliknya)."
    ],
    "pocketAxioms": [
      "Pilih SATU penghubung sebab-akibat: \"Because [A], [B]\" ATAU \"[A], so [B]\" (jangan gabungkan keduanya!).",
      "Urutan praktis kata sifat: Determiner + Opini + Fakta + Noun (\"a clean wooden desk\", bukan \"a wooden clean desk\").",
      "Uji cepat apostrof: kalau bisa diganti \"it is\", tulis \"it's\"; kalau berarti \"miliknya\", tulis \"its\" tanpa apostrof."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Menyambung Ide dengan and, but, or, because, so & Anti-Jebakan \"Because..., so...\"",
        "explanation": "Lima penghubung dasar ini menopang hampir semua kalimat majemuk di tahap A1-A2: \"and\" menambah informasi setara, \"but\" menunjukkan pertentangan, \"or\" menawarkan pilihan, \"because\" memperkenalkan alasan/sebab, dan \"so\" memperkenalkan hasil/akibat. Jebakan terbesar penutur Indonesia adalah menerjemahkan \"Karena..., jadi...\" menjadi \"Because..., so...\". Dalam bahasa Inggris, cukup pakai SATU penghubung saja untuk satu pasangan klausa.",
        "formula": "and (tambah) | but (kontras) | or (pilihan) | Because [Sebab], [Akibat] ATAU [Sebab], so [Akibat]",
        "examples": [
          {
            "sentence": "The workshop starts at nine, so I leave home at eight.",
            "translation": "Lokakarya dimulai pukul sembilan, jadi saya berangkat dari rumah pukul delapan.",
            "note": "Memakai \"so\" di depan akibat tanpa menambah \"Because\" di awal kalimat.",
            "isCorrect": true
          },
          {
            "sentence": "I brought a light jacket because the seminar room is usually cold.",
            "translation": "Saya membawa jaket tipis karena ruang seminar biasanya dingin.",
            "note": "Memakai \"because\" di depan alasan; tanpa koma di tengah dan tanpa \"so\".",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Because the morning train was delayed, so I arrived ten minutes late.",
          "correctSentence": "Because the morning train was delayed, I arrived ten minutes late.",
          "linguisticReason": "Bahasa Inggris melarang dua konjungsi untuk satu hubungan sebab-akibat: hapus \"so\", atau hapus \"Because\" lalu biarkan \", so\"."
        }
      },
      {
        "stepNumber": "02",
        "title": "Urutan Baku Determiner + Adjective + Noun & Aturan Praktis Opini sebelum Fakta",
        "explanation": "Kamu sudah tahu dari Modul 01 bahwa kata sifat berada sebelum kata benda (\"a quiet room\"). Bagaimana jika kamu memakai DUA kata sifat sekaligus? Kamu tidak perlu menghafal urutan 8 kategori yang rumit: cukup ikuti satu aturan praktis yang bekerja di 95% kalimat nyata, yaitu Determiner (a, an, the, this, my) + Kata Sifat OPINI (penilaian: good, useful, quiet, clean, comfortable) + Kata Sifat FAKTA (ukuran, usia, warna, asal, bahan: small, new, blue, local, wooden) + Kata Benda utama.",
        "formula": "[Determiner: a / the / my] + [Opini: useful / clean / quiet] + [Fakta: new / small / blue / local] + [Noun]",
        "examples": [
          {
            "sentence": "The campus opened a comfortable modern study center near the station.",
            "translation": "Kampus membuka pusat belajar modern yang nyaman di dekat stasiun.",
            "note": "Determiner (a) + Opini (comfortable) + Fakta usia/gaya (modern) + Noun (study center).",
            "isCorrect": true
          },
          {
            "sentence": "She brought a useful small dictionary to the morning workshop.",
            "translation": "Dia membawa kamus kecil yang berguna ke lokakarya pagi.",
            "note": "Opini (\"useful\") mendahului fakta ukuran (\"small\") sebelum kata benda (\"dictionary\").",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "We rented a wooden nice table for the small local meeting.",
          "correctSentence": "We rented a nice wooden table for the small local meeting.",
          "linguisticReason": "Kata sifat opini (\"nice\") harus mendahului kata sifat fakta bahan (\"wooden\") di depan kata benda (\"table\")."
        }
      },
      {
        "stepNumber": "03",
        "title": "Kapitalisasi Wajib & Tanda Apostrof (don't, it's vs its)",
        "explanation": "Kerapian mekanika penulisan sangat memengaruhi kesan pertama pada TOEFL 2026 Write an Email dan IELTS Writing. Ingat 4 aturan wajib kapitalisasi bahasa Inggris: awal kalimat, kata ganti \"I\", nama hari dan bulan (Monday, Friday, January, July), serta nama bahasa, negara, dan kota (English, Indonesian, Jakarta). Untuk tanda apostrof ('), bedakan dua fungsi utamanya: (1) singkatan kata kerja bantu (don't = do not, doesn't = does not, I'm = I am, it's = it is) dan (2) kepemilikan benda/orang (Nadia's laptop), KECUALI kata ganti kepemilikan \"its\" yang TIDAK pernah memakai apostrof (\"The app updated its menu\").",
        "formula": "Kapital: I, Hari, Bulan, Negara/Bahasa | Singkatan: don't, I'm, it's (= it is) | Milik: its (TANPA apostrof)",
        "examples": [
          {
            "sentence": "I'm free on Tuesday in August, and I don't have any afternoon classes.",
            "translation": "Saya luang pada hari Selasa di bulan Agustus, dan saya tidak punya kelas sore.",
            "note": "I'm dan don't memakai apostrof; Tuesday dan August diawali huruf kapital.",
            "isCorrect": true
          },
          {
            "sentence": "It's a new community library, and its reading room opens at seven.",
            "translation": "Itu perpustakaan komunitas baru, dan ruang bacanya buka pukul tujuh.",
            "note": "\"It's\" = It is (ada apostrof); \"its reading room\" = ruang baca miliknya (tanpa apostrof).",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Menulis \"its\" padahal maksudnya \"it is\" (\"Its raining\"), atau menulis \"it's\" untuk kepemilikan (\"The company changed it's logo\")."
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penggunaan penghubung dasar tanpa duplikasi (\"because...so\"), urutan frasa benda yang alami, dan ejaan kapitalisasi/apostrof rapi menopang Coherence and Cohesion serta Grammatical Range and Accuracy di IELTS Writing.",
      "toeflApplication": "TOEFL iBT 2026 Write an Email dan Build a Sentence (skala 1.0-6.0) menilai langsung ketepatan penghubung dasar, urutan kata sifat sebelum kata benda, serta mekanika tanda baca seperti \"it's\" vs \"its\".",
      "scoringImpact": "Menghapus kesalahan dasar yang sangat mencolok (\"Because..., so...\", \"monday\", \"dont\", \"it's/its\") sebelum masuk ke Fase 2 (A2)."
    },
    "goldenRules": [
      "Gunakan SATU penghubung sebab-akibat saja (\"because\" sebelum alasan ATAU \"so\" sebelum akibat), jangan gabungkan keduanya.",
      "Susun frasa benda memakai urutan praktis: Determiner + Opini + Fakta + Kata Benda (\"a useful new tool\").",
      "Selalu kapitalkan \"I\", hari, bulan, dan nama bahasa, serta bedakan \"it's\" (= it is) dari \"its\" (= miliknya)."
    ],
    "questions": [
      {
        "id": "q-ma1c-1",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "The main library closes early on Sunday, _____ we should study there on Saturday morning.",
        "options": [
          "because",
          "but",
          "so",
          "or"
        ],
        "correctAnswer": "so",
        "explanation": "Klausa kedua (\"we should study there on Saturday morning\") adalah akibat dari klausa pertama, sehingga penghubung yang tepat adalah \"so\".",
        "ruleReference": "Modul 10: Penghubung Akibat (so)",
        "errorTag": "FRAGMENT-RUNON"
      },
      {
        "id": "q-ma1c-2",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "Pilih kalimat sebab-akibat yang BEBAS dari jebakan penghubung ganda:",
        "options": [
          "Because the weather was rainy, so we took the campus bus.",
          "We took the campus bus because the weather was rainy.",
          "We took the campus bus, because so the weather was rainy.",
          "Because we took the campus bus, so the weather was rainy."
        ],
        "correctAnswer": "We took the campus bus because the weather was rainy.",
        "explanation": "Hanya satu penghubung sebab-akibat yang diizinkan (\"because\" di depan alasan), tanpa menggandakannya dengan \"so\".",
        "ruleReference": "Modul 10: Anti-Jebakan Because... So",
        "errorTag": "FRAGMENT-RUNON"
      },
      {
        "id": "q-ma1c-3",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Urutan frasa benda yang paling alami (Determiner + Opini + Fakta + Noun) adalah:",
        "options": [
          "a useful new guide",
          "a new useful guide",
          "a guide useful new",
          "useful a new guide"
        ],
        "correctAnswer": "a useful new guide",
        "explanation": "Determiner (\"a\") + Opini (\"useful\") + Fakta usia (\"new\") + Kata Benda (\"guide\") -> \"a useful new guide\".",
        "ruleReference": "Modul 10: Urutan Praktis Opini sebelum Fakta",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-ma1c-4",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Pilih kalimat dengan pemakaian \"it's\" dan \"its\" yang 100% tepat:",
        "options": [
          "Its a popular cafe because it's coffee tastes fresh.",
          "It's a popular cafe because it's coffee tastes fresh.",
          "Its a popular cafe because its coffee tastes fresh.",
          "It's a popular cafe because its coffee tastes fresh."
        ],
        "correctAnswer": "It's a popular cafe because its coffee tastes fresh.",
        "explanation": "\"It's\" = It is (di awal kalimat), sedangkan \"its coffee\" menyatakan kepemilikan (kopinya) sehingga tidak memakai apostrof.",
        "ruleReference": "Modul 10: Membedakan it's vs its",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-ma1c-5",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Which sentence uses capitalization and apostrophes accurately?",
        "options": [
          "i don't have class on friday in october.",
          "I dont have class on Friday in October.",
          "I don't have class on Friday in October.",
          "I don't have class on friday in october."
        ],
        "correctAnswer": "I don't have class on Friday in October.",
        "explanation": "Kata \"I\", hari \"Friday\", dan bulan \"October\" wajib huruf kapital, serta singkatan \"don't\" wajib memakai apostrof.",
        "ruleReference": "Modul 10: Kapitalisasi Wajib & Apostrof Singkatan",
        "errorTag": "WORD-FORM"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-ma1c-1",
        "flawedSentence": "Because it is raining, so I take the bus.",
        "flawLocation": "Because ... so",
        "correctedSentence": "Because it is raining, I take the bus.",
        "linguisticExplanation": "Jangan memakai \"because\" dan \"so\" dalam satu kalimat. Pilih salah satu: \"Because it is raining, I take the bus.\" atau \"It is raining, so I take the bus.\"",
        "acceptedVariations": [
          "It is raining, so I take the bus.",
          "It's raining, so I take the bus."
        ],
        "acceptedFixes": [
          "Because it is raining, I take the bus",
          "It is raining, so I take the bus",
          "It's raining, so I take the bus",
          "Because it's raining, I take the bus"
        ],
        "errorTag": "FRAGMENT-RUNON"
      },
      {
        "id": "ec-ma1c-2",
        "flawedSentence": "Our university built a glass modern comfortable library.",
        "flawLocation": "a glass modern comfortable library",
        "correctedSentence": "Our university built a comfortable modern glass library.",
        "linguisticExplanation": "Letakkan kata sifat opini (\"comfortable\") di depan kata sifat fakta (\"modern\", \"glass\") sebelum kata benda \"library\".",
        "acceptedVariations": [],
        "acceptedFixes": [
          "Our university built a comfortable modern glass library"
        ],
        "errorTag": "WORD-FORM"
      },
      {
        "id": "ec-ma1c-3",
        "flawedSentence": "The clinic updated it's opening hours on monday in july.",
        "flawLocation": "it's ... monday ... july",
        "correctedSentence": "The clinic updated its opening hours on Monday in July.",
        "linguisticExplanation": "Kepemilikan (\"jam bukanya\") memakai \"its\" tanpa apostrof, sedangkan hari \"Monday\" dan bulan \"July\" wajib diawali huruf kapital.",
        "acceptedVariations": [],
        "acceptedFixes": [
          "The clinic updated its opening hours on Monday in July"
        ],
        "errorTag": "WORD-FORM"
      }
    ]
  },
  {
    "id": "modul-07-countable-uncountable",
    "stageNumber": 2,
    "stageName": "Fase 2: Elementary (CEFR A2)",
    "categoryKey": "Word Classes",
    "moduleNumber": 11,
    "title": "Countable vs Uncountable Nouns & Partitive Expressions",
    "subtitle": "Penanganan substansi massa, konsep abstrak, dan takaran hitung partitif",
    "levelBadge": "Fase 2 (A2) · Modul 11",
    "estimatedMinutes": 25,
    "usedInExams": [
      "IELTS Writing T1-T2",
      "TOEFL 2026 Complete the Words",
      "IELTS Listening"
    ],
    "prerequisite": "Modul 10 (Penghubung Kalimat Dasar (and, but, or, because, so) & Mekanika Penulisan Wajib)",
    "advancedTerminology": [
      {
        "term": "Countable vs Mass (Uncountable) Nouns",
        "plainLabel": "Benda terhitung satuan vs benda massa/konsep utuh",
        "note": "Benda massa seperti information, advice, equipment, dan water selalu dihitung tunggal tanpa akhiran '-s'."
      },
      {
        "term": "Partitive Expression",
        "plainLabel": "Wadah takaran untuk menghitung benda tak terhitung",
        "note": "Contoh: 'a piece of advice', 'two cups of coffee', 'three items of equipment'."
      }
    ],
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat sehari-hari memakai minimal tiga kata benda tak terhitung (information, advice, equipment, furniture, luggage, atau water) dengan takaran partitif ('a piece of...', 'two items of...') atau quantifier yang cocok.",
      "exampleStarter": "My friend gave me two useful pieces of advice. The new office needs modern equipment. All the travel information is on the website.",
      "rubricChecks": [
        "Kata benda tak terhitung (information, advice, equipment, furniture, luggage) TIDAK diberi akhiran '-s' dan tidak memakai 'a/an' langsung.",
        "Kata kerja yang mengikuti subjek tak terhitung berbentuk tunggal ('is', 'was', 'has').",
        "Jika menghitung jumlah unit, memakai wadah partitif seperti 'two pieces of advice' atau 'three items of equipment'."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Bayangkan memegang beberapa butir kelereng di tangan kiri dan menuangkan air ke mangkuk dengan tangan kanan. Matamu langsung mengenali kelereng sebagai benda-benda terpisah yang bisa dihitung satu per satu (Countable Nouns), sedangkan air adalah massa yang menyatu tanpa sekat (Uncountable Nouns). Perbedaan persepsi visual inilah yang mendasari pembagian kata benda dalam bahasa Inggris.\n\nDi modul ini, kita akan menguasai daftar sepuluh nomina tak terhitung mutlak yang paling sering menimbulkan kekeliruan penutur Indonesia (seperti information, equipment, research, advice). Kamu akan menguasai Partitive Structure (struktur partitif), yaitu teknik meminjam wadah hitung seperti \"piece of\" atau \"item of\" untuk menakar kata benda massa secara presisi.",
    "coreConceptSummary": "Countable Nouns merujuk pada satuan benda terpisah yang sah diawali angka langsung dan memiliki bentuk jamak -s (\"two samples\"). Sebaliknya, Uncountable Nouns merujuk pada substansi massa atau konsep abstrak yang tidak boleh diawali angka langsung, dilarang dipasangi artikel a/an, tidak pernah berakhiran -s, dan selalu mengikat kata kerja tunggal (\"Research requires diligence\").\n\nUntuk menghitung nomina massa, gunakan Partitive Structure (wadah hitung + of + kata benda massa, misal \"two pieces of equipment\", bukan \"two equipments ❌\"). Waspadai pula Dual-Class Nouns (seperti experience) yang bisa berstatus tak terhitung saat bermakna umum dan menjadi terhitung saat merujuk pada peristiwa spesifik.",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Benda Terhitung vs Benda Tak Terhitung",
        "explanation": "Bayangkan perbedaan antara memegang segenggam kelereng dan segenggam air. Kelereng (Countable Nouns) memiliki wujud terpisah yang jelas, sehingga sangat mudah dihitung satu per satu dan boleh berbentuk jamak (-s). Sebaliknya, air atau informasi (Uncountable Nouns) dipandang sebagai satu kesatuan massa atau konsep utuh tanpa sekat. Karena sifatnya yang menyatu inilah, Uncountable Nouns selalu memakai kata kerja tunggal dan tidak boleh langsung disandingkan dengan angka atau akhiran -s.",
        "formula": "Countable: [Number / a/an] + Singular Noun | [Many / Few] + Plural Noun[-s] || Uncountable: [Much / Little / Amount of] + Uncountable Noun (Singular Verb)",
        "examples": [
          {
            "sentence": "The team gathered useful travel information.",
            "translation": "Tim tersebut mengumpulkan informasi perjalanan yang berguna.",
            "note": "information = Uncountable Noun (tidak boleh informations)."
          },
          {
            "sentence": "Many participants reported adverse side effects during the trial.",
            "translation": "Banyak peserta melaporkan efek samping yang merugikan selama uji coba.",
            "note": "participants = Countable Plural (menggunakan Many)."
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Struktur Partitif (Partitive Structures): Mengukur Uncountable Nouns",
        "explanation": "Lalu bagaimana caranya kalau kita benar-benar butuh mengukur 'air' atau hal-hal abstrak tadi? Bahasa Inggris menyiapkan wadah khusus yang disebut Struktur Partitif. Idenya sangat brilian: kamu ambil sebuah wadah takaran yang BISA dihitung, lalu sambungkan dengan kata penghubung 'of', baru tuangkan kata benda tak bisa dihitungmu ke dalamnya. Dengan formula ini, kamu bisa membuat hal yang tak berbatas menjadi terukur rapi.",
        "formula": "[Countable Partitive: piece / item / article / sheet / slice] + of + [Uncountable Noun]",
        "examples": [
          {
            "sentence": "She provided two valuable pieces of advice regarding interview preparation.",
            "translation": "Dia memberikan dua nasihat berharga mengenai persiapan wawancara.",
            "note": "two pieces of advice (BUKAN two advices)."
          },
          {
            "sentence": "The new office ordered five new items of equipment.",
            "translation": "Kantor baru itu memesan lima unit peralatan baru.",
            "note": "items of equipment (BUKAN equipments)."
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Dual-Class Nouns: Kata Benda Berperan Ganda",
        "explanation": "Pernah melihat alat yang bisa berubah fungsi tergantung tombol mana yang kamu tekan? Banyak kosakata akademik kelas atas juga bersifat bunglon atau 'Dual-Class Nouns'. Saat kata 'experience' membicarakan pengalaman hidup secara meluas, ia adalah benda Uncountable. Tapi perhatikan betapa ajaibnya saat kamu membicarakan satu kejadian spesifik; ia tiba-tiba merubah wujud menjadi Countable ('an experience'), yang menuntut artikel dan bisa dijamakkan layaknya kejadian terpisah.",
        "formula": "General Concept -> Uncountable | Specific Instance / Variety -> Countable",
        "examples": [
          {
            "sentence": "Extensive research has been conducted on clean city transport.",
            "translation": "Banyak riset telah dilakukan mengenai transportasi ramah lingkungan.",
            "note": "research = Uncountable umum."
          },
          {
            "sentence": "Working abroad was a transformative experience for the young doctor.",
            "translation": "Bekerja di luar negeri adalah sebuah pengalaman yang mengubah hidup bagi dokter muda tersebut.",
            "note": "a transformative experience = Countable (kejadian spesifik)."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Daftar 10 Uncountable Absolut Paling Sering Diuji di IELTS/TOEFL",
        "explanation": "Waspadalah, karena ada 10 kata sakral yang paling sering menipu insting penutur Indonesia. Kita sering keliru membayangkan Information, Equipment, Furniture, Evidence, Advice, Accommodation, Baggage, Traffic, Feedback, dan Knowledge sebagai sesuatu yang berwujud banyak atau jamak. Padahal, dalam kacamata bahasa Inggris, kesepuluh kata ini adalah Uncountable Absolut. Ingat baik-baik: mereka SELALU bersubjek tunggal dan tidak akan pernah mentolerir kehadiran akhiran jamak -s.",
        "formula": "[Uncountable Absolut] + SINGULAR VERB (is / has / shows)",
        "examples": [
          {
            "sentence": "The feedback provided by the reviewers was overwhelmingly positive.",
            "translation": "Umpan balik yang diberikan oleh para penelaah sangat positif.",
            "note": "feedback -> was (tunggal)."
          },
          {
            "sentence": "All the relevant information is available in the appendix.",
            "translation": "Semua informasi yang relevan tersedia di dalam lampiran.",
            "note": "information -> is (tunggal)."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The tour guide shared several interesting informations.",
          "correctSentence": "The tour guide shared several interesting pieces of information.",
          "linguisticReason": "Information adalah kata benda massa absolut; tidak boleh menerima akhiran jamak -s maupun penentu \"several\" secara langsung tanpa partitif."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Menghindari bentuk jamak yang keliru seperti 'researches', 'equipments', dan 'evidences' dinilai langsung pada kriteria Grammatical Range and Accuracy dan Lexical Resource di IELTS Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Write an Email, skala 1.0-6.0) secara rutin menguji pembedaan countable vs uncountable beserta quantifier-nya.",
      "scoringImpact": "Menghapus kesalahan leksikal berulang pada sepuluh kata benda tak terhitung yang paling sering muncul di tulisan formal."
    },
    "goldenRules": [
      "Jangan pernah menambahkan -s pada kata research, equipment, information, evidence, advice.",
      "Gunakan partitive expression (a body of evidence, a piece of advice) bila perlu menghitung unit.",
      "Gunakan much/little/amount of untuk uncountable, dan many/few/number of untuk countable."
    ],
    "questions": [
      {
        "id": "q-m07-3",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "Identify the sentence that correctly avoids the common uncountability error in academic writing:",
        "options": [
          "An important research was published in the medical journal yesterday.",
          "The travel guide offered several useful pieces of local advice.",
          "The travel guide offered several useful local advices.",
          "Every informations provided by the respondents were discarded."
        ],
        "correctAnswer": "The travel guide offered several useful pieces of local advice.",
        "explanation": "\"Evidence\", \"research\", dan \"information\" adalah Uncountable Nouns mutlak dalam bahasa Inggris. Kata-kata tersebut tidak boleh ditambah akhiran -s atau didahului artikel \"a/an\" maupun quantifier \"every/numerous\" secara langsung. Untuk membilang, gunakan partitif seperti \"pieces of evidence\".",
        "ruleReference": "Modul 11: Uncountable Noun Partitives",
        "errorTag": "ARTICLE-PLURAL"
      },
      {
        "id": "q-m07-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "The environmental agency collected a vast _____ of practical evidence.",
        "options": [
          "few",
          "many",
          "number",
          "amount"
        ],
        "correctAnswer": "amount",
        "explanation": "\"Evidence\" adalah uncountable noun, sehingga penentu kuantitas yang tepat adalah \"amount\" (bukan \"number\").",
        "ruleReference": "Modul 11: Uncountable Quantifiers",
        "errorTag": "ARTICLE-PLURAL"
      },
      {
        "id": "q-m07-2",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "The new office purchased three new pieces of _____ for the design room.",
        "options": [
          "equipments",
          "machineries",
          "equipment",
          "an equipment"
        ],
        "correctAnswer": "equipment",
        "explanation": "Setelah frasa partitif \"pieces of\", kata benda uncountable tetap berbentuk dasar tunggal \"equipment\".",
        "ruleReference": "Modul 11: Partitive Expressions",
        "errorTag": "ARTICLE-PLURAL"
      },
      {
        "id": "q-m07-4",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "All the travel _____ on the campus website _____ updated every Monday.",
        "options": [
          "information / is",
          "informations / are",
          "information / are",
          "informations / is"
        ],
        "correctAnswer": "information / is",
        "explanation": "\"Information\" adalah Uncountable Noun (tanpa akhiran -s) yang selalu dipasangkan dengan kata kerja tunggal (\"is\").",
        "ruleReference": "Modul 11: Uncountable Noun + Singular Verb",
        "errorTag": "ARTICLE-PLURAL"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m07-2",
        "flawedSentence": "The new office purchased several modern equipments for the team.",
        "flawLocation": "several modern equipments",
        "correctedSentence": "The new office purchased several pieces of modern equipment for the team.",
        "linguisticExplanation": "\"Equipment\" adalah Uncountable Noun murni dan tidak pernah memiliki bentuk jamak equipments. Gunakan partitif \"pieces of equipment\" atau \"items of equipment\".",
        "acceptedVariations": [
          "The new office purchased new modern equipment for the team."
        ],
        "errorTag": "ARTICLE-PLURAL",
        "acceptedFixes": [
          "The new office purchased new modern equipment for the team.",
          "The new office purchased several pieces of modern equipment for the team"
        ]
      },
      {
        "id": "ec-m07-1",
        "flawedSentence": "The support team collected several new evidences from the customers.",
        "flawLocation": "several new evidences",
        "correctedSentence": "The support team collected several new pieces of evidence from the customers.",
        "linguisticExplanation": "\"Evidence\" tidak pernah memiliki bentuk jamak \"evidences\". Gunakan \"pieces of evidence\".",
        "errorTag": "ARTICLE-PLURAL",
        "acceptedFixes": [
          "The support team collected several new pieces of evidence from the customers"
        ]
      }
    ]
  },
  {
    "id": "modul-08-articles-system",
    "stageNumber": 2,
    "stageName": "Fase 2: Elementary (CEFR A2)",
    "categoryKey": "Word Classes",
    "moduleNumber": 12,
    "title": "The Article System: A, An, The vs Zero Article",
    "subtitle": "Presisi definit vs indefinit, aturan fonetik pengucapan, dan konsep universal",
    "levelBadge": "Fase 2 (A2) · Modul 12",
    "estimatedMinutes": 25,
    "usedInExams": [
      "IELTS Writing T1-T2",
      "TOEFL 2026 Complete the Words",
      "TOEFL 2026 Write an Email"
    ],
    "prerequisite": "Modul 11 (Countable vs Uncountable Nouns & Partitive Expressions)",
    "advancedTerminology": [
      {
        "term": "Anaphoric Reference (Artikel 'The')",
        "plainLabel": "Memakai 'the' saat benda sudah pernah disebut sebelumnya",
        "note": "Penyebutan pertama memakai 'a/an' ('I bought a book'), penyebutan kedua memakai 'the' ('The book is interesting')."
      },
      {
        "term": "Zero Article",
        "plainLabel": "Tanpa artikel (tanpa a/an/the) untuk pernyataan umum",
        "note": "Konsep abstrak dan benda jamak umum berdiri tanpa 'the' ('Education matters', 'Books help us learn')."
      }
    ],
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat pendek: satu memakai a/an berdasar bunyi ('a university' atau 'an hour'), satu memakai 'the' untuk benda spesifik, dan satu pernyataan umum tanpa 'the' (Zero Article).",
      "exampleStarter": "My sister studies at a university near the park. We waited for an hour at the station. Education helps people find better jobs.",
      "rubricChecks": [
        "Pilihan 'a' vs 'an' mengikuti BUNYI awal ('a university', 'a unique idea', 'an hour', 'an honest answer').",
        "Artikel 'the' dipakai untuk benda yang sudah jelas/spesifik bagi pembaca dan pendengar.",
        "Pernyataan umum tentang konsep abstrak atau jamak tidak memakai 'the' ('Music relaxes people', bukan 'The music...')."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Bayangkan memandu seorang rekan di ruangan berkabut menggunakan lampu senter berfokus tajam. Saat ingin menunjuk sembarang benda baru, kamu menyalakan pendar luas (A/An). Saat ingin mengunci target spesifik yang sudah kalian ketahui bersama, kamu menyempitkan sorotnya menjadi sinar laser (The). Dan saat membicarakan kebenaran umum di alam semesta, kamu mematikan lampu senter tersebut (Zero Article).\n\nDi modul ini, kita akan meluruskan aturan fonetik di balik pemilihan A vs An berdasarkan bunyi ucapan nyata (bukan huruf ejaan), memetakan prinsip Shared Knowledge (pengetahuan bersama) pada artikel The, serta menguasai konvensi geografis baku kapan harus menyematkan artikel dan kapan membiarkannya polos.",
    "coreConceptSummary": "Pemilihan artikel tak tentu A vs An ditentukan murni oleh bunyi fonetik pertama kata: gunakan A untuk bunyi konsonan termasuk /j/ (\"a university\", \"a unique perspective\"), dan gunakan An untuk bunyi vokal murni (\"an hour\", \"an honest opinion\").\n\nArtikel definit The digunakan saat identitas benda sudah dipahami bersama oleh penulis dan pembaca (Shared Knowledge) lewat penyebutan sebelumnya atau keunikan mutlak (\"the sun\"). Hindari The saat membuat pernyataan umum tentang konsep abstrak atau kata benda jamak (Zero Article: \"Education is vital\", bukan \"The education ❌\"). Gunakan The untuk kepulauan jamak, samudra, dan negara serikat (\"The United States\"), namun biarkan gunung tunggal dan benua berdiri tanpa artikel (\"Mount Everest\", \"Asia\").",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Fonetik Artikel Indefinit (A vs An Berdasarkan Bunyi Vokal)",
        "explanation": "Banyak dari kita diajarkan bahwa 'A' untuk huruf konsonan dan 'An' untuk huruf vokal, sekarang, lupakan aturan di atas kertas itu! Pemilihan ini sejatinya diatur murni oleh BUNYI fonetik pertama yang keluar dari mulutmu. Bayangkan kata 'university'; meski diawali huruf U, bunyinya adalah konsonan (/j/), sehingga ia wajib dipasangkan dengan 'A'. Sebaliknya, saat huruf H diam membisu di kata 'hour', telinga kita menangkap bunyi vokal murni, sehingga sang 'AN' lah yang berhak menemaninya.",
        "formula": "A + [Bunyi Konsonan: /b/, /k/, /j/ (university), /w/ (one)] | AN + [Bunyi Vokal: /æ/, /e/, /ɪ/, /ɒ/, /ʌ/, /aʊ/ (hour)]",
        "examples": [
          {
            "sentence": "The committee established a university-wide sustainability initiative.",
            "translation": "Komite mendirikan inisiatif keberlanjutan di seluruh universitas.",
            "note": "a university (diawali fonem semivokal /j/ seperti \"you\")."
          },
          {
            "sentence": "The team spent an hour waiting for the airport shuttle.",
            "translation": "Tim menghabiskan satu jam menunggu bus bandara tersebut.",
            "note": "an hour (huruf H tidak dibaca, diawali bunyi vokal /aʊ/)."
          },
          {
            "sentence": "She interviewed an honest official during the field investigation.",
            "translation": "Dia mewawancarai seorang pejabat jujur selama penyelidikan lapangan.",
            "note": "an honest (H bisu)."
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Artikel Definit \"The\": Prinsip Shared Knowledge, Uniqueness & Rujukan Sebelumnya",
        "explanation": "Artikel 'The' bukanlah sekadar kata pelengkap biasa; ia adalah sebuah kedipan rahasia antara penulis dan pembaca. Saat kamu menyematkan 'The', kamu seolah berkata, 'Kita berdua tahu persis benda spesifik mana yang sedang aku bicarakan.' Pengetahuan bersama (Shared Knowledge) ini biasanya dipicu oleh tiga hal: bendanya sudah disebut sebelumnya (rujukan ke benda yang sudah disebut), bendanya hanya ada satu di dunia (Uniqueness), atau identitasnya langsung dipersempit oleh klausa penjelas di belakangnya.",
        "formula": "The + [Entitas Spesifik / Rujukan Anafonis / Unik di Konteks]",
        "examples": [
          {
            "sentence": "A new bakery opened near my office. The bakery sells warm croissants every morning.",
            "translation": "Sebuah toko roti baru buka dekat kantor saya. Toko roti tersebut menjual croissant hangat setiap pagi.",
            "note": "A trial (pertama kali) -> The trial (rujukan kedua kedua)."
          },
          {
            "sentence": "The ozone layer protects the Earth from harmful ultraviolet radiation.",
            "translation": "Lapisan ozon melindungi Bumi dari radiasi ultraviolet yang berbahaya.",
            "note": "the ozone layer & the Earth = entitas unik."
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Kaidah Zero Article (Ø) pada Generalisasi Plural & Nomina Abstrak",
        "explanation": "Kadang-kadang, ketiadaan justru adalah aturan itu sendiri. Saat kamu ingin membuat generalisasi atau pernyataan universal tentang kelompok plural dan konsep abstrak, kamu DILARANG menggunakan artikel 'the' sama sekali (Zero Article). Penambahan kata sakti ini justru akan berakibat fatal pada makna kalimatmu. Begitu 'the' disematkan, pernyataan universalmu seketika menyusut menjadi pembicaraan tentang satu kelompok sempit yang sangat spesifik.",
        "formula": "Ø + [Plural Noun / Uncountable Noun] = Pernyataan Universal / Konsep Umum",
        "examples": [
          {
            "sentence": "Ø Antibiotics have revolutionized modern medical treatment.",
            "translation": "Antibiotik (secara umum di seluruh dunia) telah merevolusi pengobatan medis modern.",
            "note": "Zero article: pernyataan umum."
          },
          {
            "sentence": "The antibiotics prescribed by the physician were highly potent.",
            "translation": "Antibiotik yang diresepkan oleh dokter tersebut sangat manjur.",
            "note": "The: merujuk pada antibiotik spesifik tertentu."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The education is essential for the economic development.",
          "correctSentence": "Education is essential for economic development.",
          "linguisticReason": "Education dan economic development adalah konsep abstrak umum, sehingga tidak boleh menggunakan \"the\" saat membuat klaim universal."
        }
      },
      {
        "stepNumber": "04",
        "title": "Konvensi Artikel Geografis & Institusional Baku",
        "explanation": "Coba perhatikan bagaimana peta dunia memiliki tata krama bahasa Inggrisnya sendiri yang cukup ketat. Aturan geografisnya begini: kucurkan artikel 'The' untuk sesuatu yang berupa kumpulan, seperti pegunungan jamak (The Alps), kepulauan, negara serikat (The United States), atau aliran panjang lautan dan sungai (The Nile). Tapi awas, jangan pernah berikan artikel apa pun untuk entitas yang berdiri tunggal dan soliter. Benua, gunung tunggal (Mount Everest), danau tunggal, atau pulau tunggal lebih suka dibiarkan telanjang tanpa hiasan 'The'.",
        "formula": "Gugusan Jamak / Sungai / Samudra / Negara Serikat -> THE | Gunung Tunggal / Danau / Pulau / Benua -> ZERO ARTICLE",
        "examples": [
          {
            "sentence": "The expedition climbed Mount Everest after training in the Himalayas.",
            "translation": "Ekspedisi tersebut mendaki Gunung Everest setelah berlatih di Pegunungan Himalaya.",
            "note": "Mount Everest (tanpa the) vs The Himalayas (pegunungan jamak)."
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "Ketepatan artikel a/an, the, dan Zero Article pada generalisasi serta nama tempat diperhatikan pada kriteria Grammatical Range and Accuracy di IELTS Writing Task 1 dan Task 2.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence, skala 1.0-6.0) sering menguji pemilihan a vs an berdasar bunyi ('a university', 'an hour') dan artikel pada konsep umum.",
      "scoringImpact": "Mengurangi kesalahan artikel berulang yang sering muncul pada penutur bahasa Indonesia karena bahasa Indonesia tidak mengenal sistem artikel a/an/the."
    },
    "goldenRules": [
      "Gunakan A sebelum kata yang berbunyi konsonan (/j/, /w/), e.g. a university, a European, a one-way street.",
      "Gunakan AN sebelum kata yang berbunyi vokal meskipun berawalan huruf H bisu, e.g. an hour, an honest man.",
      "Gunakan Zero Article untuk kata benda jamak yang merujuk generalisasi umum (Students read books, bukan The students)."
    ],
    "questions": [
      {
        "id": "q-m08-3",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "Choose the sentence with flawless academic article usage:",
        "options": [
          "The technologies in general has transformed modern education.",
          "The technology has transformed modern education dramatically.",
          "Technology has transformed modern education dramatically.",
          "A technology has transformed the modern educations dramatically."
        ],
        "correctAnswer": "Technology has transformed modern education dramatically.",
        "explanation": "Ketika membicarakan konsep abstrak atau bidang secara umum (generalisasi), kita menggunakan Zero Article (tanpa \"the\"). Penggunaan \"The technology\" hanya tepat jika merujuk pada teknologi spesifik yang telah didefinisikan sebelumnya (misal: \"The technology developed by NASA\").",
        "ruleReference": "Modul 12: Zero Article in Generalizations",
        "errorTag": "ARTICLE-PLURAL"
      },
      {
        "id": "q-m08-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Our team presented _____ unified plan to the local community board.",
        "options": [
          "a",
          "an",
          "Ø",
          "the"
        ],
        "correctAnswer": "a",
        "explanation": "Kata \"unified\" diawali bunyi konsonan glide /juːˈnaɪfɪd/, sehingga memerlukan artikel \"a\" (bukan \"an\").",
        "ruleReference": "Modul 12: Phonetic Article Selection",
        "errorTag": "ARTICLE-PLURAL"
      },
      {
        "id": "q-m08-2",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "_____ advice we received from the senior mentor helped us finish early.",
        "options": [
          "A",
          "Ø (Zero article)",
          "An",
          "The"
        ],
        "correctAnswer": "The",
        "explanation": "Kata \"knowledge\" di sini dispesifikasikan oleh frasa penjelas \"obtained from clinical trials\", sehingga berstatus definit -> \"The knowledge\".",
        "ruleReference": "Modul 12: Definite Article Specification",
        "errorTag": "ARTICLE-PLURAL"
      },
      {
        "id": "q-m08-3b",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "Astronomers believe that _____ black hole at the centre of our galaxy contains _____ immense gravitational force.",
        "options": [
          "a / the",
          "the / an",
          "a / an",
          "the / the"
        ],
        "correctAnswer": "the / an",
        "explanation": "\"the black hole\" merujuk pada satu lubang hitam spesifik yang sudah dikenal (Shared Knowledge). \"an immense\" karena \"immense\" dimulai dengan bunyi vokal, sehingga menggunakan artikel tak tentu \"an\".",
        "ruleReference": "Modul 12: Definite vs Indefinite Articles",
        "errorTag": "ARTICLE-PLURAL"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m08-2",
        "flawedSentence": "He graduated with a master degree in the physics from Oxford.",
        "flawLocation": "the physics",
        "correctedSentence": "He graduated with a master's degree in physics from Oxford.",
        "linguisticExplanation": "Nama bidang ilmu dan disiplin akademis (seperti physics, chemistry, economics, linguistics) menggunakan Zero Article (tanpa \"the\").",
        "acceptedVariations": [
          "He graduated with a master degree in physics from Oxford."
        ],
        "errorTag": "ARTICLE-PLURAL",
        "acceptedFixes": [
          "He graduated with a master degree in physics from Oxford.",
          "He graduated with a master's degree in physics from Oxford"
        ]
      },
      {
        "id": "ec-m08-1",
        "flawedSentence": "The student shared an unique idea during the morning class.",
        "flawLocation": "an unique",
        "correctedSentence": "The student shared a unique idea during the morning class.",
        "linguisticExplanation": "\"Unique\" diawali bunyi konsonan semi-vokal /juːˈniːk/, sehingga wajib menggunakan artikel \"a\" (a unique).",
        "errorTag": "ARTICLE-PLURAL",
        "acceptedFixes": [
          "The student shared a unique idea during the morning class"
        ]
      },
      {
        "id": "ec-m08-2",
        "flawedSentence": "The committee reached an unanimous agreement on the new environmental policy.",
        "flawLocation": "an unanimous",
        "correctedSentence": "The committee reached a unanimous agreement on the new environmental policy.",
        "linguisticExplanation": "Pemilihan artikel A vs An ditentukan oleh BUNYI fonetik pertama kata berikutnya. \"Unanimous\" diucapkan /juːˈnænɪməs/ yang dimulai dengan bunyi konsonan /j/, sehingga menggunakan artikel \"a\", bukan \"an\".",
        "errorTag": "ARTICLE-PLURAL",
        "acceptedFixes": [
          "The committee reached a unanimous agreement on the new environmental policy"
        ]
      }
    ]
  },
  {
    "id": "modul-10-quantifiers-distributives",
    "stageNumber": 2,
    "stageName": "Fase 2: Elementary (CEFR A2)",
    "categoryKey": "Word Classes",
    "moduleNumber": 13,
    "title": "Demonstratives, Quantifiers & Distributives",
    "subtitle": "Memilih this/that/these/those, much vs many, few vs a few, little vs a little, serta each/every/either/neither",
    "levelBadge": "Fase 2 (A2) · Modul 13",
    "estimatedMinutes": 25,
    "usedInExams": [
      "IELTS Writing T1",
      "IELTS Reading",
      "TOEFL 2026 Academic Discussion"
    ],
    "prerequisite": "Modul 12 (The Article System: A, An, The vs Zero Article)",
    "advancedTerminology": [
      {
        "term": "Demonstrative Determiners",
        "plainLabel": "Kata tunjuk jarak dan jumlah (this, that, these, those)",
        "note": "this/these dipakai untuk benda dekat, sedangkan that/those dipakai untuk benda jauh."
      },
      {
        "term": "Quantifiers & Distributives",
        "plainLabel": "Penanda jumlah dan pembagian anggota kelompok",
        "note": "Quantifiers mengukur banyak-sedikitnya benda (many, much, a few, a little), sedangkan distributives merujuk tiap anggota (each, every, either, neither)."
      }
    ],
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat sehari-hari memakai minimal tiga penanda jumlah berbeda: satu dari much/many/fewer/less, satu dari a few/a little, dan satu dari each/every/neither.",
      "exampleStarter": "Many students drink coffee before class. I only have a little time this morning. Every room in this building has a window.",
      "rubricChecks": [
        "many, few, a few, dan fewer hanya dipasangkan dengan benda yang bisa dihitung bentuk jamak.",
        "much, little, a little, dan less hanya dipasangkan dengan benda tak terhitung (seperti water, time, money, information).",
        "every, each, dan neither of diikuti kata kerja tunggal yang sesuai."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Di modul sebelumnya, kamu sudah membedakan benda yang bisa dihitung (books, chairs) dan yang tidak bisa dihitung (water, money, time). Sekarang, bagaimana cara menunjuk benda itu ('buku ini' vs 'kursi-kursi itu') dan menyebut jumlahnya ('banyak', 'sedikit', 'setiap', 'tidak satu pun')?\n\nDi bahasa Indonesia, kata 'banyak' dan 'sedikit' berlaku untuk semua benda. Dalam bahasa Inggris, kamu memilih pasangan yang cocok: 'many / a few / fewer' untuk benda yang bisa dihitung, dan 'much / a little / less' untuk benda tak terhitung. Kamu juga akan membedakan nuansa positif 'a few / a little' dari nuansa hampir habis 'few / little'.",
    "coreConceptSummary": "Gunakan this (dekat, tunggal), that (jauh, tunggal), these (dekat, jamak), dan those (jauh, jamak) untuk menunjuk benda. Untuk jumlah, pasangkan many, few, a few, dan fewer dengan benda terhitung jamak ('many students', 'fewer tickets'), serta much, little, a little, dan less dengan benda tak terhitung ('much water', 'less traffic').\n\nPerhatikan bedanya: 'a few / a little' bernuansa positif (ada beberapa/cukup), sedangkan 'few / little' tanpa 'a' bernuansa negatif (hampir tidak ada). Sementara itu, 'every', 'each', 'either of', dan 'neither of' pada ragam standar menggunakan kata kerja tunggal.",
    "decisionTree": [
      {
        "step": "Langkah 1: Apakah Bendanya Bisa Dihitung?",
        "question": "Apakah kata bendanya berbentuk jamak terhitung (chairs, students) atau tak terhitung (money, time, water)?",
        "branches": [
          {
            "condition": "Terhitung jamak (books, tickets, people)",
            "outcome": "Gunakan many, several, a few, few, fewer",
            "rule": "Contoh: Fewer students joined the afternoon class."
          },
          {
            "condition": "Tak terhitung (water, traffic, time, money)",
            "outcome": "Gunakan much, a little, little, less, a lot of",
            "rule": "Contoh: There is less traffic on Sunday morning."
          }
        ]
      },
      {
        "step": "Langkah 2: Nuansa Cukup vs Hampir Habis",
        "question": "Apakah kamu ingin menekankan 'ada sedikit/cukup' atau 'hampir tidak ada'?",
        "branches": [
          {
            "condition": "Positif (cukup untuk dipakai)",
            "outcome": "Gunakan 'a few' (terhitung) atau 'a little' (tak terhitung)",
            "rule": "Contoh: I have a little money, so I can buy lunch."
          },
          {
            "condition": "Negatif (hampir tidak ada / kurang)",
            "outcome": "Gunakan 'few' (terhitung) atau 'little' (tak terhitung)",
            "rule": "Contoh: Few people came because of the heavy rain."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "There aren't a lot of seats left on this bus.",
      "standard": "There are only a few seats left on this bus.",
      "academicHigh": "Fewer commuters choose private cars when public buses run on schedule.",
      "analysis": "'A lot of' sangat umum di percakapan santai untuk kedua jenis kata benda. Untuk tulisan standar dan akademik, pakai 'many/fewer' (terhitung) dan 'much/less' (tak terhitung) agar lebih tepat."
    },
    "canDoChecklist": [
      "Mampu memilih this/that/these/those sesuai jarak dan jumlah benda.",
      "Mampu memasangkan many/few/fewer (terhitung) vs much/little/less (tak terhitung).",
      "Mampu membedakan makna positif 'a few / a little' dari makna negatif 'few / little' serta kesesuaian tunggal 'every / each / neither of'."
    ],
    "pocketAxioms": [
      "Terhitung jamak: many, a few, few, fewer. Tak terhitung: much, a little, little, less.",
      "Ada huruf 'a' (a few / a little) = cukup (positif); tanpa 'a' (few / little) = hampir tidak ada (negatif).",
      "Every, each, dan neither of di bahasa formal selalu diikuti kata kerja tunggal (is / has / V-s)."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Kata Tunjuk Jarak & Jumlah: This, That, These, Those",
        "explanation": "Bahasa Inggris membedakan kata tunjuk berdasarkan dua hal: jarak (dekat vs jauh) dan jumlah (satu vs banyak). Jika satu benda ada di tanganmu, gunakan 'this'; jika banyak di dekatmu, gunakan 'these'. Untuk benda yang jauh, gunakan 'that' (satu) dan 'those' (banyak).",
        "formula": "Dekat: this (1) / these (2+) | Jauh: that (1) / those (2+)",
        "examples": [
          {
            "sentence": "This notebook belongs to Rani, and those bags are ours.",
            "translation": "Buku catatan ini milik Rani, dan tas-tas di sana milik kami.",
            "note": "this + notebook (tunggal dekat); those + bags (jamak jauh)."
          },
          {
            "sentence": "These apples are fresh, but that box is empty.",
            "translation": "Apel-apel ini segar, tetapi kotak itu kosong.",
            "note": "these + apples (jamak dekat); that + box (tunggal jauh)."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "This shoes are very comfortable.",
          "correctSentence": "These shoes are very comfortable.",
          "linguisticReason": "'Shoes' adalah kata benda jamak, sehingga kata tunjuk dekat yang cocok adalah 'These', bukan 'This'."
        }
      },
      {
        "stepNumber": "02",
        "title": "Many/Fewer vs Much/Less: Mencocokkan Jenis Kata Benda",
        "explanation": "Pilih penanda jumlah sesuai apakah bendanya bisa dihitung atau tidak. Gunakan 'many' dan 'fewer' untuk benda jamak terhitung (students, chairs, hours). Gunakan 'much' dan 'less' untuk benda tak terhitung (money, sugar, traffic, time). Kata 'a lot of' dan 'some' fleksibel untuk keduanya.",
        "formula": "Terhitung jamak: many / fewer / several | Tak terhitung: much / less / a great deal of",
        "examples": [
          {
            "sentence": "There are fewer cars on the road on Sunday morning.",
            "translation": "Ada lebih sedikit mobil di jalan pada Minggu pagi.",
            "note": "cars bisa dihitung -> fewer (bukan less)."
          },
          {
            "sentence": "I do not have much time before the train leaves.",
            "translation": "Saya tidak punya banyak waktu sebelum kereta berangkat.",
            "note": "time tak terhitung -> much (bukan many)."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "How much people are waiting at the bus stop?",
          "correctSentence": "How many people are waiting at the bus stop?",
          "linguisticReason": "'People' adalah benda jamak yang bisa dihitung, sehingga wajib memakai 'many', bukan 'much'."
        }
      },
      {
        "stepNumber": "03",
        "title": "Nuansa Positif vs Negatif: A Few vs Few & A Little vs Little",
        "explanation": "Satu huruf 'a' mengubah rasa kalimat sepenuhnya. 'A few' (terhitung) dan 'a little' (tak terhitung) berarti 'ada sedikit, dan itu cukup' (positif). Sebaliknya, 'few' dan 'little' tanpa 'a' berarti 'sangat sedikit, hampir tidak ada' (negatif).",
        "formula": "Positif (cukup): a few + jamak | a little + tak terhitung || Negatif (kurang): few + jamak | little + tak terhitung",
        "examples": [
          {
            "sentence": "A few friends joined our study group, so the session went well.",
            "translation": "Beberapa teman bergabung ke kelompok belajar kami, jadi sesinya berjalan lancar.",
            "note": "a few = cukup untuk membuat diskusi berjalan baik."
          },
          {
            "sentence": "Few shops are open after midnight in this town.",
            "translation": "Hampir tidak ada toko yang buka setelah tengah malam di kota ini.",
            "note": "few (tanpa 'a') = menekankan jumlah yang sangat sedikit."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Distributives: Each, Every, Both, Either, & Neither",
        "explanation": "Untuk membicarakan anggota kelompok satu per satu, gunakan 'each' atau 'every' diikuti benda tunggal dan kata kerja tunggal. Untuk dua pilihan, gunakan 'both' (keduanya -> jamak), 'either of' (salah satu dari dua -> tunggal formal), dan 'neither of' (tidak satu pun dari dua -> tunggal formal).",
        "formula": "Each / Every + Benda Tunggal + V-tunggal | Neither of / Either of + Benda Jamak + V-tunggal (formal)",
        "examples": [
          {
            "sentence": "Every passenger needs a valid ticket.",
            "translation": "Setiap penumpang memerlukan tiket yang berlaku.",
            "note": "Every + passenger (tunggal) + needs (tunggal)."
          },
          {
            "sentence": "Neither of the two cafes is open on Monday.",
            "translation": "Tidak satu pun dari kedua kafe itu buka pada hari Senin.",
            "note": "Neither of + the two cafes + is (tunggal formal)."
          }
        ],
        "commonPitfall": "Menulis 'Every students have a card' atau 'Both of the answer is right'. Yang benar: 'Every student has a card' dan 'Both of the answers are right'."
      }
    ],
    "examBridge": {
      "ieltsApplication": "Ketepatan memilih many/much, fewer/less, dan a few/few dinilai pada kriteria Grammatical Range and Accuracy dan Lexical Resource saat menjelaskan jumlah dan tren di IELTS Writing Task 1 dan Task 2.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Write an Email, skala 1.0-6.0) sering menguji pasangan quantifier dengan kata benda terhitung vs tak terhitung.",
      "scoringImpact": "Menghindari kesalahan seperti 'much people', 'less students', atau 'every students' menjaga akurasi kalimat kuantitas dengan konsisten."
    },
    "goldenRules": [
      "Gunakan many, a few, few, dan fewer untuk benda terhitung jamak.",
      "Gunakan much, a little, little, dan less untuk benda tak terhitung.",
      "Gunakan kata kerja tunggal untuk every, each, either of, dan neither of dalam ragam standar/formal."
    ],
    "questions": [
      {
        "id": "q-m10-3",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Which sentence uses 'Neither of' correctly in standard formal English?",
        "options": [
          "Neither of the two routes are open today.",
          "Neither of the two routes is open today.",
          "Neither of the route is open today.",
          "Neither of the two routes being open today."
        ],
        "correctAnswer": "Neither of the two routes is open today.",
        "explanation": "'Neither of' diikuti kata benda jamak ('the two routes') dan kata kerja tunggal ('is') dalam bahasa Inggris standar/formal.",
        "ruleReference": "Modul 13: Kesesuaian Kata Kerja dengan Neither Of",
        "errorTag": "SVA-INTERVENING"
      },
      {
        "id": "q-m10-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Despite the light rain, _____ students still came to the afternoon English club, so we had a lively class.",
        "options": [
          "a few",
          "few",
          "a little",
          "little"
        ],
        "correctAnswer": "a few",
        "explanation": "'Students' adalah benda terhitung jamak dan konteksnya positif ('we had a lively class'), sehingga 'a few' paling tepat.",
        "ruleReference": "Modul 13: A Few untuk Benda Terhitung Bernuansa Positif",
        "errorTag": "ARTICLE-PLURAL"
      },
      {
        "id": "q-m10-2",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Every member of the sports club _____ required to show a digital card at the gate.",
        "options": [
          "are",
          "were",
          "is",
          "have"
        ],
        "correctAnswer": "is",
        "explanation": "'Every member' selalu dihitung sebagai subjek tunggal, sehingga kata kerjanya 'is'.",
        "ruleReference": "Modul 13: Kesesuaian Every + Subjek Tunggal",
        "errorTag": "SVA-BASIC"
      },
      {
        "id": "q-m10-3b",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Which sentence correctly uses 'fewer' or 'less'?",
        "options": [
          "There are less buses on Sunday evening.",
          "We need fewer sugar in this iced tea.",
          "There are lesser chairs in the small room.",
          "There are fewer commuters on the train after nine o'clock."
        ],
        "correctAnswer": "There are fewer commuters on the train after nine o'clock.",
        "explanation": "'Commuters' adalah kata benda jamak yang bisa dihitung, sehingga wajib memakai 'fewer', bukan 'less' atau 'lesser'.",
        "ruleReference": "Modul 13: Fewer (Terhitung) vs Less (Tak Terhitung)",
        "errorTag": "ARTICLE-PLURAL"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m10-2",
        "flawedSentence": "There are lesser students in the afternoon class this semester.",
        "flawLocation": "lesser students",
        "correctedSentence": "There are fewer students in the afternoon class this semester.",
        "linguisticExplanation": "Untuk jumlah benda yang bisa dihitung ('students'), gunakan 'fewer', bukan 'lesser' atau 'less'.",
        "acceptedVariations": [
          "There are fewer students in the afternoon class this semester"
        ],
        "acceptedFixes": [
          "There are fewer students in the afternoon class this semester"
        ],
        "errorTag": "ARTICLE-PLURAL"
      },
      {
        "id": "ec-m10-1",
        "flawedSentence": "The city spent much funds on new bus stops.",
        "flawLocation": "much funds",
        "correctedSentence": "The city spent a lot of funds on new bus stops.",
        "linguisticExplanation": "'Funds' berbentuk jamak terhitung sehingga tidak boleh dipasangkan dengan 'much'. Gunakan 'a lot of funds', 'many funds', atau 'substantial funds'.",
        "acceptedVariations": [
          "The city spent many funds on new bus stops.",
          "The city spent substantial funds on new bus stops."
        ],
        "acceptedFixes": [
          "The city spent many funds on new bus stops.",
          "The city spent substantial funds on new bus stops.",
          "The city spent much money on new bus stops.",
          "The city spent a lot of funds on new bus stops"
        ],
        "errorTag": "ARTICLE-PLURAL"
      },
      {
        "id": "ec-m10-2",
        "flawedSentence": "There are less chairs in the meeting room today.",
        "flawLocation": "less chairs",
        "correctedSentence": "There are fewer chairs in the meeting room today.",
        "linguisticExplanation": "'Chairs' adalah kata benda jamak yang dapat dihitung, sehingga penanda jumlah lebih sedikit yang tepat adalah 'fewer'.",
        "acceptedVariations": [
          "There are fewer chairs in the meeting room today"
        ],
        "acceptedFixes": [
          "There are fewer chairs in the meeting room today"
        ],
        "errorTag": "ARTICLE-PLURAL"
      }
    ]
  },
  {
    "id": "modul-09-pronoun-declension-advanced",
    "stageNumber": 2,
    "stageName": "Fase 2: Elementary (CEFR A2)",
    "categoryKey": "Word Classes",
    "moduleNumber": 14,
    "title": "Pronoun Kepemilikan & Refleksif (Possessive, Reflexive & Reciprocal)",
    "subtitle": "Membedakan my vs mine, pemakaian -self/-selves, each other vs one another, serta its vs it's",
    "levelBadge": "Fase 2 (A2) · Modul 14",
    "estimatedMinutes": 25,
    "usedInExams": [
      "TOEFL 2026 Complete the Words",
      "IELTS Writing T2",
      "TOEFL 2026 Write an Email"
    ],
    "prerequisite": "Modul 13 (Demonstratives, Quantifiers & Distributives)",
    "advancedTerminology": [
      {
        "term": "Possessive Determiner vs Possessive Pronoun",
        "plainLabel": "Kata kepemilikan sebelum benda (my) vs berdiri sendiri (mine)",
        "note": "my, your, his, her, its, our, their wajib diikuti kata benda ('my bag'), sedangkan mine, yours, his, hers, ours, theirs berdiri sendiri ('This bag is mine')."
      },
      {
        "term": "Reflexive & Reciprocal Pronouns",
        "plainLabel": "Kata ganti diri sendiri (-self/-selves) & saling (each other)",
        "note": "Reflexive dipakai saat subjek dan objek adalah orang yang sama ('She taught herself'); reciprocal menunjukkan aksi timbal balik ('They helped each other')."
      }
    ],
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat pendek: satu membandingkan kepemilikan dengan 'my/our' dan 'mine/theirs', satu memakai kata ganti refleksif (-self/-selves), dan satu memakai 'its' (tanpa apostrof) atau 'each other'.",
      "exampleStarter": "My laptop is silver, and hers is black. I cooked dinner by myself last night. The cat cleaned its paws.",
      "rubricChecks": [
        "Possessive sebelum benda (my, her, our, their) diikuti kata benda, sedangkan possessive mandiri (mine, hers, ours, theirs) berdiri sendiri tanpa kata benda.",
        "Reflexive pronoun (-self/-selves) hanya dipakai jika subjeknya sama dengan objeknya (bukan menggantikan 'me' setelah preposisi 'to').",
        "'its' (milik benda/hewan) ditulis tanpa apostrof, dibedakan dari 'it's' (singkatan 'it is')."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Di Fase 1, kamu sudah menguasai kata ganti pelaku (I, she, they) dan penerima (me, her, them). Sekarang kita melengkapi keluarga kata ganti untuk menyatakan kepemilikan ('tas saya' vs 'milik saya'), aksi kepada diri sendiri ('saya belajar sendiri'), dan aksi saling membantu ('saling mengirim pesan').\n\nKamu juga akan menuntaskan salah satu jebakan ejaan paling populer dalam bahasa Inggris: membedakan 'its' (kepemilikan tanpa apostrof) dari 'it's' (singkatan dari 'it is' atau 'it has'). Catatan: kata ganti relatif formal untuk klausa bertingkat akan kamu pelajari lebih lanjut di Fase 5 (C1) pada modul Relative Clauses.",
    "coreConceptSummary": "Possessive Determiners (my, your, his, her, its, our, their) wajib diikuti kata benda ('my office', 'their schedule'). Sebaliknya, Possessive Pronouns (mine, yours, his, hers, ours, theirs) berdiri sendiri tanpa kata benda ('The blue umbrella is mine').\n\nReflexive Pronouns (myself, yourself, himself, herself, itself, ourselves, themselves) digunakan saat pelaku dan penerima adalah orang yang sama ('He fixed the bike himself') atau untuk penekanan. Jangan memakai 'myself' sebagai pengganti 'me' setelah preposisi ('Send it to Rani and me', bukan 'Rani and myself'). Ingat pula: 'its' tanpa apostrof berarti kepemilikan ('its battery'), sedangkan 'it's' berarti 'it is' atau 'it has'.",
    "decisionTree": [
      {
        "step": "Langkah 1: Kepemilikan atau Aksi ke Diri Sendiri?",
        "question": "Apakah setelah kata ganti ada kata benda yang dimiliki?",
        "branches": [
          {
            "condition": "Ada kata benda di belakangnya",
            "outcome": "Gunakan my, your, his, her, its, our, their",
            "rule": "Contoh: The cafe changed its menu."
          },
          {
            "condition": "Berdiri sendiri tanpa kata benda",
            "outcome": "Gunakan mine, yours, his, hers, ours, theirs",
            "rule": "Contoh: My seat is near the window; theirs is near the door."
          }
        ]
      },
      {
        "step": "Langkah 2: Cek 'its' vs 'it's'",
        "question": "Apakah kata tersebut bisa diganti dengan 'it is' atau 'it has'?",
        "branches": [
          {
            "condition": "Ya, artinya 'it is' / 'it has'",
            "outcome": "Gunakan it's (dengan apostrof)",
            "rule": "Contoh: It's raining outside."
          },
          {
            "condition": "Tidak, artinya 'miliknya (benda/hewan/perusahaan)'",
            "outcome": "Gunakan its (tanpa apostrof)",
            "rule": "Contoh: The phone lost its signal."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "Please email John and myself. (sering terdengar, tapi keliru)",
      "standard": "Please email John and me.",
      "academicHigh": "The company updated its privacy policy and notified both my colleague and me.",
      "analysis": "Hindari memakai 'myself' untuk menggantikan 'me' setelah kata kerja atau preposisi jika subjek kalimatnya bukan 'I'."
    },
    "canDoChecklist": [
      "Mampu membedakan my/our/their (+ benda) dari mine/ours/theirs (tanpa benda).",
      "Mampu menggunakan -self/-selves secara tepat tanpa salah pakai menggantikan 'me'.",
      "Tidak pernah tertukar antara 'its' (kepemilikan) dan 'it's' (singkatan it is/it has)."
    ],
    "pocketAxioms": [
      "my/her/our/their wajib diikuti kata benda; mine/hers/ours/theirs berdiri sendiri.",
      "'its' (tanpa apostrof) = miliknya; 'it's' (pakai apostrof) = it is / it has.",
      "Jangan pakai 'myself' jika subjeknya bukan 'I' ('Send the file to Budi and me', bukan 'Budi and myself')."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Kepemilikan Menempel (my/our/their) vs Mandiri (mine/ours/theirs)",
        "explanation": "Kata kepemilikan seperti my, your, his, her, its, our, dan their selalu menempel di depan kata benda. Sebaliknya, mine, yours, his, hers, ours, dan theirs berdiri sendiri untuk menggantikan kata benda agar kita tidak mengulang kata yang sama dua kali.",
        "formula": "my / her / our / their + Kata Benda | mine / hers / ours / theirs (tanpa kata benda)",
        "examples": [
          {
            "sentence": "The local bakery opened its second branch this month.",
            "translation": "Toko roti lokal itu membuka cabang keduanya bulan ini.",
            "note": "its + second branch (menempel pada kata benda)."
          },
          {
            "sentence": "Our apartment is near the station, while theirs is near the park.",
            "translation": "Apartemen kami dekat stasiun, sedangkan apartemen mereka dekat taman.",
            "note": "theirs = their apartment (berdiri sendiri, tanpa apostrof)."
          }
        ],
        "commonPitfall": "Menambahkan apostrof pada 'ours', 'yours', 'hers', atau 'theirs' (seperti 'your's' atau 'their's'). Kata ganti kepemilikan TIDAK pernah memakai apostrof."
      },
      {
        "stepNumber": "02",
        "title": "Reflexive Pronouns (-self / -selves): Aksi ke Diri Sendiri & Penekanan",
        "explanation": "Gunakan myself, yourself, himself, herself, itself, ourselves, atau themselves ketika pelaku dan penerima aksi adalah orang yang sama ('I taught myself English') atau untuk menegaskan bahwa subjek melakukannya sendiri ('The manager herself greeted us').",
        "formula": "Subjek = Objek -> S + V + -self/-selves | Penekanan -> Subjek + -self/-selves + V",
        "examples": [
          {
            "sentence": "The laptop automatically updates itself at night.",
            "translation": "Laptop itu memperbarui dirinya sendiri secara otomatis pada malam hari.",
            "note": "itself = objek sama dengan subjek (The laptop)."
          },
          {
            "sentence": "The cafe owner herself made our coffee.",
            "translation": "Pemilik kafe itu sendiri yang membuatkan kopi kami.",
            "note": "herself = penekanan bahwa pemiliknya turun tangan langsung."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The manager sent the schedule to my colleague and myself.",
          "correctSentence": "The manager sent the schedule to my colleague and me.",
          "linguisticReason": "Subjek kalimat ini adalah 'The manager', bukan 'I'. Setelah preposisi 'to', gunakan bentuk objek 'me', bukan 'myself'."
        }
      },
      {
        "stepNumber": "03",
        "title": "Reciprocal Pronouns: Aksi Timbal Balik (Each Other & One Another)",
        "explanation": "Ketika dua orang atau lebih saling melakukan sesuatu, gunakan 'each other' (lazim untuk dua pihak) atau 'one another' (lazim untuk tiga pihak atau lebih). Keduanya menandakan aksi dua arah atau saling berbalas.",
        "formula": "Dua pihak -> each other | Tiga pihak atau lebih -> one another",
        "examples": [
          {
            "sentence": "The two coworkers help each other with daily reports.",
            "translation": "Kedua rekan kerja itu saling membantu membuat laporan harian.",
            "note": "two coworkers -> each other."
          },
          {
            "sentence": "All five neighbors look out for one another.",
            "translation": "Kelima tetangga itu saling menjaga satu sama lain.",
            "note": "five neighbors -> one another."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "ITS vs IT'S: Beda Satu Tanda Petik",
        "explanation": "Kesalahan kecil antara 'its' dan 'it's' sangat sering muncul di email maupun ujian. Aturannya sangat sederhana: 'its' (tanpa apostrof) berarti kepemilikan benda/hewan/organisasi ('its color', 'its price'), sedangkan 'it's' (dengan apostrof) SELALU berarti singkatan dari 'it is' atau 'it has'.",
        "formula": "its = miliknya (benda/hewan) | it's = it is / it has",
        "examples": [
          {
            "sentence": "The hotel celebrated its tenth anniversary yesterday.",
            "translation": "Hotel itu merayakan hari jadinya yang kesepuluh kemarin.",
            "note": "its = kepemilikan hotel (tidak bisa diganti 'it is')."
          },
          {
            "sentence": "It's easy to reach the airport by train.",
            "translation": "Mudah mencapai bandara dengan kereta.",
            "note": "It's = It is."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The office published it's new holiday schedule.",
          "correctSentence": "The office published its new holiday schedule.",
          "linguisticReason": "'It's' berarti 'it is'. Untuk menyatakan kepemilikan kantor, gunakan 'its' tanpa apostrof."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Ketepatan kepemilikan (its vs it's, their vs theirs) dan penggunaan refleksif yang benar menjaga kebersihan ejaan dan akurasi pada kriteria Grammatical Range and Accuracy di IELTS Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Write an Email dan Build a Sentence, skala 1.0-6.0) secara rutin menguji pembedaan its vs it's, possessive pronouns, dan reflexive pronouns.",
      "scoringImpact": "Menghilangkan kesalahan ortografi 'it's/its' dan penyalahgunaan 'myself' segera meningkatkan kerapian bahasa tulisan formal."
    },
    "goldenRules": [
      "Gunakan 'its' (tanpa apostrof) untuk kepemilikan benda, hewan, atau organisasi; gunakan 'it's' hanya sebagai singkatan 'it is' atau 'it has'.",
      "Gunakan my/her/our/their sebelum kata benda, dan mine/hers/ours/theirs saat berdiri sendiri.",
      "Gunakan Reflexive Pronoun (-self/-selves) hanya bila subjek dan objeknya adalah pihak yang sama (atau untuk penekanan)."
    ],
    "questions": [
      {
        "id": "q-m09-3",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Select the sentence that uses a reciprocal pronoun correctly:",
        "options": [
          "The two teammates shared notes with each other.",
          "The two teammates shared notes with themselves each.",
          "The two teammates shared notes with other each.",
          "The two teammates shared notes with themself."
        ],
        "correctAnswer": "The two teammates shared notes with each other.",
        "explanation": "Untuk aksi saling berbagi antara dua orang ('two teammates'), bentuk timbal balik yang benar adalah 'each other'.",
        "ruleReference": "Modul 14: Reciprocal Pronouns (Each Other)",
        "errorTag": "CASE-SUBJ-OBJ"
      },
      {
        "id": "q-m09-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "The local bookstore extended _____ opening hours during the school holiday.",
        "options": [
          "it's",
          "its",
          "their",
          "its'"
        ],
        "correctAnswer": "its",
        "explanation": "'The local bookstore' adalah satu tempat/organisasi, sehingga kata ganti kepemilikan tanpa apostrof yang tepat adalah 'its'.",
        "ruleReference": "Modul 14: Kepemilikan Its Tanpa Apostrof",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m09-2",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "I forgot my umbrella at home, so my friend let me share _____.",
        "options": [
          "her",
          "herself",
          "hers",
          "she"
        ],
        "correctAnswer": "hers",
        "explanation": "Di akhir kalimat tanpa diikuti kata benda lagi, gunakan kata ganti kepemilikan mandiri 'hers' (= her umbrella).",
        "ruleReference": "Modul 14: Possessive Pronoun Mandiri (Mine/Hers/Theirs)",
        "errorTag": "CASE-SUBJ-OBJ"
      },
      {
        "id": "q-m09-3b",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "The manager sent the updated travel plan to Rina and _____ before noon.",
        "options": [
          "I",
          "myself",
          "mine",
          "me"
        ],
        "correctAnswer": "me",
        "explanation": "Setelah preposisi 'to', gunakan bentuk objek 'me' (bukan 'I' dan bukan 'myself' karena subjeknya adalah 'The manager').",
        "ruleReference": "Modul 14: Object Pronoun vs Reflexive Pronoun",
        "errorTag": "CASE-SUBJ-OBJ"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m09-2",
        "flawedSentence": "The manager sent the document to my colleague and myself.",
        "flawLocation": "myself",
        "correctedSentence": "The manager sent the document to my colleague and me.",
        "linguisticExplanation": "Reflexive pronoun 'myself' hanya dipakai jika subjeknya 'I'. Setelah preposisi 'to', gunakan kata ganti objek 'me'.",
        "acceptedVariations": [
          "The manager sent the document to my colleague and me"
        ],
        "acceptedFixes": [
          "The manager sent the document to my colleague and me"
        ],
        "errorTag": "CASE-SUBJ-OBJ"
      },
      {
        "id": "ec-m09-1",
        "flawedSentence": "The coffee shop celebrated it's fifth anniversary yesterday.",
        "flawLocation": "it's",
        "correctedSentence": "The coffee shop celebrated its fifth anniversary yesterday.",
        "linguisticExplanation": "'It's' berarti 'it is'. Untuk menyatakan kepemilikan kedai kopi itu, gunakan 'its' tanpa apostrof.",
        "acceptedVariations": [
          "The coffee shop celebrated its fifth anniversary yesterday"
        ],
        "acceptedFixes": [
          "The coffee shop celebrated its fifth anniversary yesterday"
        ],
        "errorTag": "WORD-FORM"
      },
      {
        "id": "ec-m09-2",
        "flawedSentence": "The prize was awarded to both my friend and I.",
        "flawLocation": "my friend and I",
        "correctedSentence": "The prize was awarded to both my friend and me.",
        "linguisticExplanation": "Setelah preposisi 'to', gunakan kata ganti objek 'me', bukan 'I'.",
        "acceptedVariations": [
          "The prize was awarded to both my friend and me"
        ],
        "acceptedFixes": [
          "The prize was awarded to both my friend and me"
        ],
        "errorTag": "CASE-SUBJ-OBJ"
      }
    ]
  },
  {
    "id": "modul-20-prepositions-hierarchy",
    "stageNumber": 2,
    "stageName": "Fase 2: Elementary (CEFR A2)",
    "categoryKey": "Word Classes",
    "moduleNumber": 15,
    "title": "Prepositions: Hierarki Waktu, Ruang, dan Gerak (In, On, At & Movement)",
    "subtitle": "Memilih in, on, at untuk waktu dan tempat, arah gerak (to, into, onto, toward), serta between vs among",
    "levelBadge": "Fase 2 (A2) · Modul 15",
    "estimatedMinutes": 25,
    "usedInExams": [
      "IELTS Writing T1",
      "IELTS Listening",
      "TOEFL 2026 Write an Email"
    ],
    "prerequisite": "Modul 14 (Pronoun Kepemilikan & Refleksif (Possessive, Reflexive & Reciprocal))",
    "advancedTerminology": [
      {
        "term": "Spatial & Temporal Prepositions",
        "plainLabel": "Kata depan waktu dan tempat (in, on, at)",
        "note": "Bergerak dari yang paling luas (in: tahun, bulan, kota), ke permukaan/hari (on: hari, tanggal, jalan), hingga titik paling spesifik (at: jam, alamat lengkap)."
      },
      {
        "term": "Prepositions of Movement",
        "plainLabel": "Kata depan arah dan perpindahan (to, into, onto, toward)",
        "note": "Menunjukkan perubahan posisi menuju suatu tujuan atau masuk ke dalam ruangan/permukaan."
      }
    ],
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat tentang jadwal dan perjalanan harianmu memakai kombinasi in, on, at (waktu & tempat) serta satu preposisi gerak (to, into, atau toward).",
      "exampleStarter": "My class starts at 8:30 AM on Tuesday in March. I walk into the campus library every afternoon. We sit on the bus near the window.",
      "rubricChecks": [
        "Preposisi waktu mengikuti aturan: at + jam, on + hari/tanggal lengkap, in + bulan/tahun.",
        "Preposisi tempat mengikuti aturan: at + titik spesifik/alamat, on + permukaan/jalan/kendaraan umum besar, in + ruangan/kota/negara.",
        "Preposisi gerak (to, into, onto, toward) dipakai dengan kata kerja gerak yang cocok."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Dalam bahasa Indonesia, satu kata 'di' bisa dipakai untuk hampir semuanya: 'di Jakarta', 'di meja', 'di stasiun', 'di hari Senin'. Dalam bahasa Inggris, satu kata 'di' itu dipecah menjadi tiga tingkat ketajaman: IN (ruang/wilayah luas), ON (permukaan/garis/hari), dan AT (titik sempit/jam tepat).\n\nBayangkan piramida terbalik dari yang paling lebar di atas (IN -> tahun, bulan, kota) hingga ujung paling runcing di bawah (AT -> jam tepat, titik alamat). Di modul ini, kamu juga akan melatih kata depan gerak (to, into, onto, toward) dan membedakan 'between' vs 'among'.",
    "coreConceptSummary": "Untuk WAKTU: gunakan IN untuk bulan, tahun, musim, dan bagian hari ('in March', 'in 2026', 'in the morning'); ON untuk hari dan tanggal spesifik ('on Monday', 'on May 5th', 'on Monday morning'); dan AT untuk jam tepat ('at 9:00 AM', 'at noon', 'at night').\n\nUntuk TEMPAT: gunakan IN untuk kota, negara, atau ruang tertutup ('in Bandung', 'in the room'); ON untuk permukaan, nama jalan, lantai gedung, dan transportasi umum besar ('on the desk', 'on Sudirman Street', 'on the bus'); dan AT untuk titik spesifik ('at the bus stop', 'at the airport'). Untuk gerak, gunakan into (masuk ke dalam), onto (naik ke atas permukaan), dan toward (mengarah ke).",
    "decisionTree": [
      {
        "step": "Langkah 1: Pilih Skala Waktu (IN -> ON -> AT)",
        "question": "Seberapa spesifik waktu yang kamu sebutkan?",
        "branches": [
          {
            "condition": "Bulan, tahun, musim, atau pagi/siang/sore",
            "outcome": "Gunakan IN",
            "rule": "Contoh: in July, in 2026, in the morning."
          },
          {
            "condition": "Hari, tanggal lengkap, atau hari + bagian hari",
            "outcome": "Gunakan ON",
            "rule": "Contoh: on Monday, on July 12th, on Monday morning."
          },
          {
            "condition": "Jam tepat atau titik waktu sempit",
            "outcome": "Gunakan AT",
            "rule": "Contoh: at 7:30 AM, at noon, at midnight."
          }
        ]
      },
      {
        "step": "Langkah 2: Posisi Diam vs Arah Gerak",
        "question": "Apakah subjek diam di tempat atau bergerak berpindah?",
        "branches": [
          {
            "condition": "Diam di tempat",
            "outcome": "Gunakan in (di dalam), on (di atas permukaan), at (di titik)",
            "rule": "Contoh: The cup is on the table. She is at the bank."
          },
          {
            "condition": "Bergerak berpindah",
            "outcome": "Gunakan to (menuju), into (masuk ke), onto (naik ke), toward (ke arah)",
            "rule": "Contoh: He walked into the office. She walked toward the door."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "See you on Monday at nine at the coffee shop!",
      "standard": "The meeting will begin at 9:00 AM on Monday in Room 204.",
      "academicHigh": "The regional forum will be held in Jakarta in the first week of November.",
      "analysis": "Ketepatan preposisi in, on, dan at konsisten di semua ragam bahasa, dari pesan singkat hingga laporan formal."
    },
    "canDoChecklist": [
      "Mampu memilih in, on, dan at dengan benar untuk bulan, hari, tanggal, dan jam.",
      "Mampu memilih in, on, dan at untuk kota, permukaan, kendaraan umum, dan alamat/titik spesifik.",
      "Mampu menggunakan preposisi gerak (into, onto, toward) serta membedakan between dan among."
    ],
    "pocketAxioms": [
      "Waktu: IN (bulan/tahun) -> ON (hari/tanggal/Monday morning) -> AT (jam tepat).",
      "Tempat: IN (kota/ruangan/mobil) -> ON (permukaan/jalan/bus/kereta/pesawat) -> AT (titik spesifik).",
      "Gunakan 'into' untuk gerakan masuk ke dalam ruangan dan 'toward' untuk bergerak ke arah sesuatu."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Hierarki Waktu: IN (Luas), ON (Hari/Tanggal), AT (Jam)",
        "explanation": "Gunakan IN untuk rentang waktu panjang (tahun, bulan, musim, minggu). Gunakan ON segera setelah ada nama HARI atau TANGGAL (termasuk 'on Monday morning', karena ada kata 'Monday'). Gunakan AT untuk jam tepat dan ungkapan 'at night / at noon'.",
        "formula": "IN + Bulan/Tahun/Musim | ON + Hari/Tanggal/Hari+Pagi | AT + Jam Tepat",
        "examples": [
          {
            "sentence": "The English course starts on Monday morning at 9:00 AM.",
            "translation": "Kursus bahasa Inggris dimulai pada Senin pagi pukul 09.00.",
            "note": "on Monday morning (ada nama hari) + at 9:00 AM (jam)."
          },
          {
            "sentence": "Our family usually travels in July.",
            "translation": "Keluarga kami biasanya bepergian pada bulan Juli.",
            "note": "in July (bulan saja tanpa tanggal)."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The class will begin in Friday at March.",
          "correctSentence": "The class will begin on Friday in March.",
          "linguisticReason": "Nama hari wajib memakai 'on' ('on Friday'), sedangkan bulan wajib memakai 'in' ('in March')."
        }
      },
      {
        "stepNumber": "02",
        "title": "Hierarki Tempat & Transportasi: IN, ON, AT",
        "explanation": "IN dipakai untuk batas wilayah tertutup (in Jakarta, in the kitchen, in a car/taxi). ON dipakai untuk permukaan (on the table, on the second floor) dan kendaraan umum tempat kamu bisa berdiri/berjalan di lorongnya (on the bus, on the train, on the plane). AT dipakai untuk titik spesifik pada peta (at the bus stop, at the entrance, at 25 Diponegoro Street).",
        "formula": "IN (kota/ruang/mobil) | ON (permukaan/lantai/bus/kereta) | AT (titik spesifik/alamat lengkap)",
        "examples": [
          {
            "sentence": "She read the news in the newspaper while sitting on the train.",
            "translation": "Dia membaca berita di koran sambil duduk di kereta.",
            "note": "in the newspaper (media cetak) + on the train (transportasi umum besar)."
          },
          {
            "sentence": "Let's meet at the main gate of the campus.",
            "translation": "Ayo bertemu di gerbang utama kampus.",
            "note": "at = satu titik temu yang spesifik."
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Preposisi Gerak: To, Into, Onto, Toward",
        "explanation": "Saat kalimat menunjukkan perpindahan posisi, jangan hanya memakai 'in' atau 'on'. Gunakan 'to' untuk tujuan, 'into' untuk gerakan masuk ke dalam ruang, 'onto' untuk gerakan naik ke atas permukaan, dan 'toward' untuk bergerak mengarah ke suatu objek.",
        "formula": "go to (tujuan) | walk into (masuk ke dalam) | step onto (naik ke atas) | move toward (mengarah ke)",
        "examples": [
          {
            "sentence": "The teacher walked toward the whiteboard to draw a map.",
            "translation": "Guru itu berjalan ke arah papan tulis untuk menggambar peta.",
            "note": "toward = bergerak mengarah ke papan tulis."
          },
          {
            "sentence": "He put his laptop into the backpack.",
            "translation": "Dia memasukkan laptopnya ke dalam ransel.",
            "note": "into = gerakan dari luar masuk ke dalam."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Membedakan Between vs Among",
        "explanation": "Gunakan 'between' ketika membandingkan atau menghubungkan dua pihak (atau pihak-pihak yang disebut satu per satu dengan jelas, misalnya 'between Jakarta, Bandung, and Surabaya'). Gunakan 'among' ketika berada di tengah kelompok banyak yang dilihat sebagai satu kesatuan ('among the students').",
        "formula": "between + A and B (hubungan jelas antar pihak) | among + kelompok jamak (3+ secara umum)",
        "examples": [
          {
            "sentence": "The bakery is between the bank and the pharmacy.",
            "translation": "Toko roti itu berada di antara bank dan apotek.",
            "note": "Dua tempat jelas -> between."
          },
          {
            "sentence": "This song is very popular among college students.",
            "translation": "Lagu ini sangat populer di kalangan mahasiswa.",
            "note": "Satu kelompok besar umum -> among."
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "Ketepatan preposisi waktu ('in 2015', 'on Monday', 'between 2010 and 2020') dan tempat dinilai pada kriteria Grammatical Range and Accuracy di IELTS Writing Task 1 dan Speaking.",
      "toeflApplication": "TOEFL iBT 2026 (Write an Email dan Build a Sentence, skala 1.0-6.0) secara rutin menguji preposisi tanggal lengkap ('on May 5th') vs bulan ('in May') dan arah gerak.",
      "scoringImpact": "Menguasai piramida IN-ON-AT secara konsisten mengurangi kesalahan terjemahan langsung dari kata 'di' dan 'pada' bahasa Indonesia."
    },
    "goldenRules": [
      "Gunakan AT untuk jam tepat, ON untuk hari dan tanggal lengkap ('on Monday morning'), serta IN untuk bulan dan tahun.",
      "Gunakan IN untuk kota/ruangan/mobil, ON untuk permukaan/bus/kereta/pesawat, dan AT untuk titik temu spesifik.",
      "Gunakan preposisi gerak (to, into, onto, toward) saat kata kerja menyatakan perpindahan posisi."
    ],
    "questions": [
      {
        "id": "q-m20-3",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Identify the sentence that uses 'between' or 'among' accurately:",
        "options": [
          "The small park is located among the bank and the library.",
          "She divided the snacks between all thirty passengers on the bus.",
          "A new bus line runs between the airport and the city center.",
          "He sat among his mother and his father."
        ],
        "correctAnswer": "A new bus line runs between the airport and the city center.",
        "explanation": "Untuk menghubungkan dua lokasi yang jelas ('the airport and the city center'), preposisi yang tepat adalah 'between'.",
        "ruleReference": "Modul 15: Between vs Among",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m20-2",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "Choose the sentence with correct prepositions for media and transportation:",
        "options": [
          "She read the article on the newspaper while riding in the train.",
          "She read the article in the newspaper while riding on the train.",
          "She read the article at the newspaper while riding at the train.",
          "She read the article by the newspaper while riding to the train."
        ],
        "correctAnswer": "She read the article in the newspaper while riding on the train.",
        "explanation": "Media cetak menggunakan 'in the newspaper', sedangkan transportasi umum besar seperti kereta dan bus menggunakan 'on the train / on the bus'.",
        "ruleReference": "Modul 15: Preposisi Media dan Transportasi",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m20-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "The new city museum opened _____ Bandung _____ 2022.",
        "options": [
          "at / on",
          "on / in",
          "at / in",
          "in / in"
        ],
        "correctAnswer": "in / in",
        "explanation": "Nama kota ('Bandung') dan tahun ('2022') keduanya menggunakan preposisi 'in'.",
        "ruleReference": "Modul 15: Preposisi Kota dan Tahun (in / in)",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m20-2b",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "The book fair will take place _____ Surabaya _____ the first week _____ November.",
        "options": [
          "in / in / of",
          "at / on / in",
          "on / in / of",
          "in / at / of"
        ],
        "correctAnswer": "in / in / of",
        "explanation": "Kota ('in Surabaya'), rentang minggu ('in the first week'), dan kepemilikan bagian bulan ('of November') membentuk 'in / in / of'.",
        "ruleReference": "Modul 15: Hierarki Tempat dan Waktu",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m20-3b",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "Which sentence uses a preposition of MOVEMENT correctly?",
        "options": [
          "The teacher walked at the whiteboard to write the date.",
          "The teacher walked on the whiteboard to write the date.",
          "The teacher walked toward the whiteboard to write the date.",
          "The teacher walked between the whiteboard to write the date."
        ],
        "correctAnswer": "The teacher walked toward the whiteboard to write the date.",
        "explanation": "'Toward' menyatakan arah gerak mendekati papan tulis.",
        "ruleReference": "Modul 15: Preposisi Gerak (toward)",
        "errorTag": "WORD-FORM"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m20-2",
        "flawedSentence": "The workshop will start in Monday morning at 9:00 AM.",
        "flawLocation": "in Monday morning",
        "correctedSentence": "The workshop will start on Monday morning at 9:00 AM.",
        "linguisticExplanation": "Karena ada nama hari ('Monday morning'), wajib memakai preposisi 'on', bukan 'in'.",
        "acceptedVariations": [
          "The workshop will start on Monday morning at 9 AM."
        ],
        "acceptedFixes": [
          "The workshop will start on Monday morning at 9 AM.",
          "The workshop will start on Monday morning at 9:00 AM"
        ],
        "errorTag": "WORD-FORM"
      },
      {
        "id": "ec-m20-1",
        "flawedSentence": "The community fair will take place in Friday morning at July.",
        "flawLocation": "in Friday morning at July",
        "correctedSentence": "The community fair will take place on Friday morning in July.",
        "linguisticExplanation": "Hari ('Friday morning') menggunakan 'on', sedangkan bulan ('July') menggunakan 'in'.",
        "acceptedVariations": [
          "The community fair will take place on Friday morning in July"
        ],
        "acceptedFixes": [
          "The community fair will take place on Friday morning in July"
        ],
        "errorTag": "WORD-FORM"
      },
      {
        "id": "ec-m20-2",
        "flawedSentence": "The training course starts on March, specifically on the first week.",
        "flawLocation": "on March ... on the first week",
        "correctedSentence": "The training course starts in March, specifically in the first week.",
        "linguisticExplanation": "Bulan ('March') dan rentang minggu ('the first week') keduanya memakai preposisi 'in', bukan 'on'.",
        "acceptedVariations": [
          "The training course starts in March, specifically in the first week"
        ],
        "acceptedFixes": [
          "The training course starts in March, specifically in the first week"
        ],
        "errorTag": "WORD-FORM"
      }
    ]
  },
  {
    "id": "modul-03-have-has-had-mastery",
    "stageNumber": 2,
    "stageName": "Fase 2: Elementary (CEFR A2)",
    "categoryKey": "Word Classes",
    "moduleNumber": 16,
    "title": "Peran Ganda Have, Has, Had: Kepemilikan, Perfect (have + V3) & Keharusan",
    "subtitle": "Fondasi wajib sebelum Tenses: membedakan have sebagai 'punya', kata kerja bantu 'sudah' (have/has + V3), dan 'harus' (have to)",
    "levelBadge": "Fase 2 (A2) · Modul 16",
    "estimatedMinutes": 20,
    "usedInExams": [
      "IELTS Speaking P1-P3",
      "IELTS Writing T1-T2",
      "TOEFL 2026 Build a Sentence"
    ],
    "prerequisite": "Modul 15 (Prepositions: Hierarki Waktu, Ruang, dan Gerak (In, On, At & Movement))",
    "advancedTerminology": [
      {
        "term": "Primary Auxiliary Verb (Perfect Aspect)",
        "plainLabel": "Kata kerja bantu pembentuk pola 'sudah / telah' (have/has/had + V3)",
        "note": "Saat have/has/had diikuti kata kerja bentuk ketiga (V3 seperti finished, gone, seen), ia tidak berarti 'punya', melainkan membantu membentuk Perfect Tense."
      },
      {
        "term": "Stative vs Dynamic 'Have'",
        "plainLabel": "'Have' kepemilikan (tanpa -ing) vs 'have' aktivitas (boleh -ing)",
        "note": "Kita berkata 'I have a laptop' (bukan 'am having'), tetapi boleh berkata 'I am having lunch' karena artinya 'sedang makan siang'."
      }
    ],
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat pendek yang membedakan tiga peran HAVE: satu untuk kepemilikan (dengan bentuk negatif don't/doesn't have), satu untuk pengalaman/aksi selesai (have/has + V3), dan satu untuk keharusan (have to / has to).",
      "exampleStarter": "My sister doesn't have a car yet. I have finished my homework. We have to arrive before eight.",
      "rubricChecks": [
        "Pilihan have (I/you/we/they), has (he/she/it), dan had (lampau) cocok dengan subjeknya.",
        "Kalimat negatif kepemilikan memakai 'do not / does not have' (bukan 'has not a...').",
        "Pada pola Perfect, setelah have/has/had langsung diikuti kata kerja bentuk ketiga (V3)."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Di bahasa Indonesia, kata 'punya', 'sudah/telah', dan 'harus' adalah tiga kata yang sama sekali berbeda. Dalam bahasa Inggris, keluarga kata HAVE (have, has, had) menjalankan ketiganya! Itulah mengapa modul ini sengaja ditempatkan SEBELUM modul Tenses agar kamu sudah mantap menggunakan 'have/has + V3' sebelum masuk ke Present Perfect di Modul 17.\n\nDi modul ini, kamu akan membedakan cara memakai have/has/had untuk kepemilikan ('I do not have a car'), kata kerja bantu Perfect ('She has finished her coffee'), serta keharusan ('We have to leave early'), plus kapan 'having' boleh dan tidak boleh digunakan.",
    "coreConceptSummary": "Gunakan HAVE (I, you, we, they, jamak) dan HAS (he, she, it, tunggal) di waktu sekarang, serta HAD (semua subjek) di waktu lampau. Tiga peran utamanya:\n1. Kepemilikan (kata kerja utama): 'She has a laptop.' -> negatifnya memakai do/does/did ('She does not have a laptop').\n2. Kata kerja bantu Perfect (pembuka modul Tenses): 'have/has/had + V3' ('They have visited Bali', 'She has finished the report').\n3. Keharusan: 'have to / has to + V1' ('I have to wake up early').\nIngat: 'have' kepemilikan tidak boleh memakai -ing ('I have a phone', bukan 'I am having a phone'), kecuali untuk aktivitas seperti 'having lunch' atau 'having a meeting'.",
    "decisionTree": [
      {
        "step": "Langkah 1: Apa yang Muncul Setelah HAVE/HAS/HAD?",
        "question": "Apakah have/has/had diikuti benda, kata kerja V3, atau 'to + V1'?",
        "branches": [
          {
            "condition": "Diikuti kata benda ('a car', 'time')",
            "outcome": "Makna kepemilikan (negatif pakai do/does/did not have)",
            "rule": "Contoh: She has a bike. / She does not have a bike."
          },
          {
            "condition": "Diikuti kata kerja bentuk ke-3 / V3 ('finished', 'seen')",
            "outcome": "Kata kerja bantu Perfect ('telah/sudah', negatif: haven't/hasn't + V3)",
            "rule": "Contoh: We have finished lunch. / She hasn't arrived yet."
          },
          {
            "condition": "Diikuti 'to + V1' ('have to go')",
            "outcome": "Makna keharusan ('harus')",
            "rule": "Contoh: He has to work on Saturday."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "I don't have time right now, and I've finished my part.",
      "standard": "I do not have time right now, and I have finished my part.",
      "academicHigh": "The office has collected all applications and has to publish the list by Friday.",
      "analysis": "Perhatikan perbedaannya: saat menjadi kepemilikan, bentuk negatifnya memakai 'do not / does not have'; saat menjadi kata kerja bantu + V3, bentuk negatifnya memakai 'have not / has not + V3'."
    },
    "canDoChecklist": [
      "Mampu memilih have, has, dan had sesuai subjek dan waktu.",
      "Mampu membuat kalimat negatif kepemilikan dengan 'do not / does not have' (bukan 'she has not a...').",
      "Mampu memasangkan have/has/had + V3 sebagai persiapan langsung masuk ke Present Perfect di Modul 17."
    ],
    "pocketAxioms": [
      "He/She/It/Tunggal -> HAS (sekarang) | I/You/We/They/Jamak -> HAVE (sekarang) | Lampau (semua) -> HAD.",
      "Negatif kepemilikan pakai 'do not / does not / did not have' ('She doesn't have a car').",
      "Sebagai kata kerja bantu Perfect, have/has/had WAJIB diikuti Verb 3 ('have finished', 'has gone')."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Tiga Peran Utama: Kepemilikan, Perfect (have + V3), & Keharusan (have to)",
        "explanation": "Lihat kata tepat di belakang have/has/had untuk langsung menangkap maknanya. Jika diikuti kata benda ('a ticket'), artinya memiliki. Jika diikuti V3 ('booked', 'eaten', 'gone'), ia membantu membentuk Perfect Tense (bekal langsung untuk Modul 17!). Jika diikuti 'to + V1', artinya harus.",
        "formula": "Milik: S + have/has + Benda | Perfect: S + have/has + V3 | Harus: S + have/has to + V1",
        "examples": [
          {
            "sentence": "This cafe has fast Wi-Fi and comfortable chairs.",
            "translation": "Kafe ini memiliki Wi-Fi cepat dan kursi yang nyaman.",
            "note": "has + benda = kepemilikan."
          },
          {
            "sentence": "We have booked two train tickets to Bandung.",
            "translation": "Kami sudah memesan dua tiket kereta ke Bandung.",
            "note": "have + booked (V3) = Present Perfect."
          },
          {
            "sentence": "Dina has to submit the form before five o'clock.",
            "translation": "Dina harus mengumpulkan formulir itu sebelum pukul lima.",
            "note": "has to + submit (V1) = keharusan."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "She has not a laptop for class.",
          "correctSentence": "She does not have a laptop for class.",
          "linguisticReason": "Saat 'have' bermakna kepemilikan, kalimat negatif bahasa Inggris standar menggunakan 'do not / does not have', bukan 'has not'."
        }
      },
      {
        "stepNumber": "02",
        "title": "Pasangan Subjek: Have vs Has vs Had",
        "explanation": "Di waktu sekarang, hanya subjek tunggal orang ketiga (He, She, It, atau satu benda/organisasi) yang memakai 'has'. Sisanya (I, You, We, They, jamak) memakai 'have'. Di waktu lampau, semuanya seragam memakai 'had'.",
        "formula": "Sekarang: I/You/We/They -> have | He/She/It -> has || Lampau: Semua -> had",
        "examples": [
          {
            "sentence": "The campus library has three quiet study rooms.",
            "translation": "Perpustakaan kampus itu memiliki tiga ruang belajar yang tenang.",
            "note": "The campus library (tunggal) -> has."
          },
          {
            "sentence": "Last year, we had a smaller apartment near the market.",
            "translation": "Tahun lalu, kami punya apartemen yang lebih kecil dekat pasar.",
            "note": "Last year (lampau) -> had."
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Kapan 'Having' Dilarang vs Diperbolehkan",
        "explanation": "Saat 'have' berarti memiliki barang, saudara, atau jadwal tetap, ia menyatakan keadaan diam sehingga TIDAK boleh memakai '-ing' ('I have a brother', bukan 'I am having a brother'). Namun saat 'have' berarti melakukan aktivitas seperti makan, mandi, atau rapat, bentuk '-ing' sepenuhnya benar ('We are having lunch').",
        "formula": "Kepemilikan: DILARANG -ing ('I have a car') | Aktivitas: BOLEH -ing ('I am having coffee')",
        "examples": [
          {
            "sentence": "I have a new laptop for my online course.",
            "translation": "Saya punya laptop baru untuk kursus daring saya.",
            "note": "Kepemilikan -> pakai 'have', bukan 'am having'."
          },
          {
            "sentence": "The team is having lunch at the canteen right now.",
            "translation": "Tim itu sedang makan siang di kantin sekarang.",
            "note": "Aktivitas makan -> 'is having lunch' benar."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "I am having two sisters in Yogyakarta.",
          "correctSentence": "I have two sisters in Yogyakarta.",
          "linguisticReason": "Hubungan keluarga/kepemilikan adalah keadaan statis, sehingga wajib memakai 'have', bukan 'am having'."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penguasaan 'have/has + V3' dan pembedaan 'do not have' vs 'have not + V3' menjadi dasar langsung bagi akurasi tense pada kriteria Grammatical Range and Accuracy di IELTS Writing dan Speaking.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Write an Email, skala 1.0-6.0) secara rutin menguji kecocokan have/has dan kewajiban V3 setelah kata bantu Perfect.",
      "scoringImpact": "Menguasai peran ganda have/has/had sebelum modul Tenses membuat kamu siap memahami Present Perfect tanpa kebingungan."
    },
    "goldenRules": [
      "Subjek tunggal (He, She, It, satu benda) memakai HAS (sekarang) atau HAD (lampau); I, You, We, They memakai HAVE atau HAD.",
      "Saat 'have' berarti memiliki, buat bentuk negatif dengan 'do not / does not / did not have'.",
      "Saat 'have/has/had' menjadi kata kerja bantu Perfect, kata kerja berikutnya WAJIB berbentuk V3 (Past Participle)."
    ],
    "questions": [
      {
        "id": "q-m03-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "The neighborhood clinic _____ already opened its new pharmacy counter.",
        "options": [
          "has",
          "have",
          "is",
          "are"
        ],
        "correctAnswer": "has",
        "explanation": "'The neighborhood clinic' adalah subjek tunggal diikuti V3 ('opened'), sehingga kata kerja bantu Perfect yang tepat adalah 'has'.",
        "ruleReference": "Modul 16: Subjek Tunggal dengan Has + V3",
        "errorTag": "SVA-BASIC"
      },
      {
        "id": "q-m03-2",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "My brother _____ have a driver's license yet, so he takes the train to work.",
        "options": [
          "is not",
          "has not",
          "does not",
          "do not"
        ],
        "correctAnswer": "does not",
        "explanation": "'Have a driver's license' bermakna kepemilikan untuk subjek tunggal 'My brother', sehingga bentuk negatif standarnya adalah 'does not have'.",
        "ruleReference": "Modul 16: Negatif Kepemilikan Does Not Have",
        "errorTag": "DO-DOUBLE-MARK"
      },
      {
        "id": "q-m03-3",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Neither the manager nor the two cashiers _____ the key to the back door.",
        "options": [
          "has",
          "is having",
          "having",
          "have"
        ],
        "correctAnswer": "have",
        "explanation": "Pada pola 'Neither... nor...', kata kerja mengikuti subjek terdekat ('the two cashiers', jamak), sehingga memakai 'have'.",
        "ruleReference": "Modul 16: Kesesuaian Subjek pada Have/Has",
        "errorTag": "SVA-INTERVENING"
      },
      {
        "id": "q-m03-4",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Which sentence uses 'having' correctly?",
        "options": [
          "She is having a blue bicycle in her garage.",
          "We are having dinner with our friends right now.",
          "They are having three cats at home.",
          "He is having a new phone since Monday."
        ],
        "correctAnswer": "We are having dinner with our friends right now.",
        "explanation": "'Having dinner' menyatakan aktivitas (makan malam) sehingga boleh memakai bentuk -ing. Tiga pilihan lain adalah kepemilikan statis.",
        "ruleReference": "Modul 16: Have Kepemilikan vs Aktivitas",
        "errorTag": "VERB-PATTERN"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m03-2",
        "flawedSentence": "She has not enough cash for the train ticket.",
        "flawLocation": "has not",
        "correctedSentence": "She does not have enough cash for the train ticket.",
        "linguisticExplanation": "Saat 'have' bermakna kepemilikan, bentuk negatif bahasa Inggris modern memakai 'does not have' (atau 'has no').",
        "acceptedVariations": [
          "She doesn't have enough cash for the train ticket.",
          "She has no cash for the train ticket."
        ],
        "acceptedFixes": [
          "She doesn't have enough cash for the train ticket.",
          "She has no cash for the train ticket.",
          "She does not have enough cash for the train ticket"
        ],
        "errorTag": "DO-DOUBLE-MARK"
      },
      {
        "id": "ec-m03-1",
        "flawedSentence": "The local store have changed its opening hours this week.",
        "flawLocation": "have",
        "correctedSentence": "The local store has changed its opening hours this week.",
        "linguisticExplanation": "'The local store' adalah subjek tunggal, sehingga kata kerja bantu Perfect yang benar adalah 'has'.",
        "acceptedVariations": [
          "The local store has changed its opening hours this week"
        ],
        "acceptedFixes": [
          "The local store has changed its opening hours this week"
        ],
        "errorTag": "SVA-BASIC"
      },
      {
        "id": "ec-m03-2",
        "flawedSentence": "I am having a quiet apartment near campus.",
        "flawLocation": "am having",
        "correctedSentence": "I have a quiet apartment near campus.",
        "linguisticExplanation": "Memiliki apartemen adalah keadaan kepemilikan, bukan aktivitas, sehingga tidak boleh memakai bentuk '-ing'.",
        "acceptedVariations": [
          "I have a quiet apartment near campus"
        ],
        "acceptedFixes": [
          "I have a quiet apartment near campus",
          "I've a quiet apartment near campus."
        ],
        "errorTag": "VERB-PATTERN"
      }
    ]
  },
  {
    "id": "modul-26-present-dimensions",
    "stageNumber": 2,
    "stageName": "Fase 2: Elementary (CEFR A2)",
    "categoryKey": "Tenses Logic",
    "moduleNumber": 17,
    "title": "Waktu Sekarang (A2): Simple Present, Present Continuous & Present Perfect Dasar",
    "subtitle": "Membedakan rutinitas/fakta (V1/V-s), aksi yang sedang terjadi sekarang (am/is/are + V-ing), dan pengalaman/hasil kini (have/has + V3)",
    "levelBadge": "Fase 2 (A2) · Modul 17",
    "estimatedMinutes": 25,
    "usedInExams": [
      "IELTS Speaking P1-P2",
      "IELTS Writing T1",
      "TOEFL 2026 Write an Email"
    ],
    "prerequisite": "Modul 16 (Peran Ganda Have, Has, Had: Kepemilikan, Perfect (have + V3) & Keharusan)",
    "advancedTerminology": [
      {
        "term": "Simple, Continuous & Perfect Aspects",
        "plainLabel": "Tiga sudut pandang waktu sekarang (rutinitas, sedang berlangsung, sudah berdampak ke kini)",
        "note": "Simple Present untuk kebiasaan/fakta, Present Continuous untuk aksi sementara saat ini, dan Present Perfect dasar untuk pengalaman atau kejadian yang hasilnya terasa sekarang."
      },
      {
        "term": "Present Perfect Continuous (B2 Scope)",
        "plainLabel": "Aspek lanjutan untuk durasi proses (dipelajari di Fase 4 / B2)",
        "note": "Pola 'have/has been + V-ing' yang menekankan lamanya aktivitas akan diperdalam khusus pada Modul 33 (Fase 4 B2) agar A2 tetap fokus dan tidak menumpuk."
      }
    ],
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat tentang hari ini: satu rutinitas harian (Simple Present), satu hal yang sedang kamu lakukan sekarang (Present Continuous), dan satu hal yang sudah kamu selesaikan hari ini (Present Perfect: have + V3).",
      "exampleStarter": "I usually drink tea in the morning. Right now, I am studying English at my desk. I have already finished two chapters today.",
      "rubricChecks": [
        "Rutinitas/fakta memakai Simple Present (V1 atau V-s untuk he/she/it).",
        "Aksi yang sedang berlangsung sekarang memakai am/is/are + V-ing.",
        "Aksi yang sudah selesai dan hasilnya terasa sekarang memakai have/has + V3 (berbekal Modul 16)."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Di Modul 16, kamu baru saja menguasai 'have/has + V3'. Sekarang kamu siap memahami tiga bentuk waktu sekarang yang paling sering dipakai setiap hari: Simple Present (kebiasaan dan fakta umum), Present Continuous (sedang terjadi saat ini), dan Present Perfect Dasar (pengalaman hidup atau aksi yang sudah selesai dan hasilnya masih terasa sekarang).\n\nKita sengaja memfokuskan modul A2 ini pada tiga pola inti tersebut agar tidak sesak. Pola lanjutan seperti Present Perfect Continuous ('have been working') akan diperdalam secara khusus di Fase 4 (B2) pada Modul 33.",
    "coreConceptSummary": "Gunakan Simple Present (V1 / V-s) untuk kebiasaan berulang ('I walk to work every day') dan fakta umum ('Water boils at 100 degrees Celsius'). Gunakan Present Continuous (am/is/are + V-ing) untuk aksi yang sedang berlangsung sekarang atau sementara minggu ini ('She is talking on the phone right now').\n\nGunakan Present Perfect Dasar (have/has + V3) untuk pengalaman hidup tanpa waktu lampau spesifik ('I have visited Bali twice') atau aksi yang baru selesai dengan hasil terasa sekarang ('He has lost his keys, so he cannot enter'). Catatan: Present Perfect Continuous dipelajari di Modul 33 (B2).",
    "decisionTree": [
      {
        "step": "Langkah 1: Cek Sifat Kejadian di Masa Sekarang",
        "question": "Apakah ini rutinitas/fakta, sedang terjadi sekarang, atau sudah selesai/pengalaman?",
        "branches": [
          {
            "condition": "Rutinitas, jadwal tetap, atau fakta umum",
            "outcome": "Simple Present (V1 / V-s)",
            "rule": "Penanda: every day, usually, always, often."
          },
          {
            "condition": "Sedang berlangsung detik ini atau sementara minggu ini",
            "outcome": "Present Continuous (am/is/are + V-ing)",
            "rule": "Penanda: right now, at the moment, today, this week."
          },
          {
            "condition": "Pengalaman hidup / baru saja selesai dengan hasil terasa sekarang",
            "outcome": "Present Perfect Dasar (have/has + V3)",
            "rule": "Penanda: already, just, yet, ever, never, twice."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "I'm working from home today, and I've just sent the file.",
      "standard": "I am working from home today, and I have just sent the file.",
      "academicHigh": "Public buses run every ten minutes, and the city has added three new electric routes this year.",
      "analysis": "Ketiga pola waktu sekarang ini cukup untuk menyampaikan hampir seluruh situasi masa kini dengan akurat."
    },
    "canDoChecklist": [
      "Mampu membedakan rutinitas (Simple Present) dari aksi yang sedang berlangsung (Present Continuous).",
      "Mampu membentuk Present Perfect Dasar (have/has + V3) dengan tepat.",
      "Mampu mengenali penanda waktu seperti every day, right now, already, just, dan yet."
    ],
    "pocketAxioms": [
      "Rutinitas & fakta -> Simple Present ('She drinks coffee every morning').",
      "Sedang terjadi sekarang -> Present Continuous ('She is drinking coffee right now').",
      "Sudah terjadi / pengalaman -> Present Perfect Dasar ('She has already finished her coffee')."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Simple Present: Rutinitas Harian & Fakta Umum",
        "explanation": "Gunakan Simple Present untuk hal yang terjadi berulang kali (kebiasaan, jadwal harian) atau fakta yang selalu benar. Jangan tambahkan am/is/are di depan kata kerja utama.",
        "formula": "Subjek + V1 (atau V-s/-es untuk He/She/It)",
        "examples": [
          {
            "sentence": "Water boils at 100 degrees Celsius.",
            "translation": "Air mendidih pada suhu 100 derajat Celsius.",
            "note": "Fakta ilmiah umum -> Simple Present."
          },
          {
            "sentence": "The morning train leaves at six fifteen every day.",
            "translation": "Kereta pagi berangkat pukul enam lima belas setiap hari.",
            "note": "Jadwal rutin -> leaves."
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Present Continuous: Sedang Berlangsung & Situasi Sementara",
        "explanation": "Gunakan am/is/are + V-ing saat aksi benar-benar sedang berlangsung pada saat berbicara ('Look! It is raining.') atau berlangsung sementara selama periode minggu/bulan ini ('I am staying with my aunt this month').",
        "formula": "Subjek + am / is / are + Verb-ing",
        "examples": [
          {
            "sentence": "Please be quiet; my sister is taking an online exam right now.",
            "translation": "Tolong tenang; adik saya sedang mengikuti ujian daring sekarang.",
            "note": "right now -> is taking."
          },
          {
            "sentence": "We are painting our living room this weekend.",
            "translation": "Kami sedang mengecat ruang tamu akhir pekan ini.",
            "note": "Aktivitas sementara periode sekarang -> are painting."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Look outside! It rains heavily right now.",
          "correctSentence": "Look outside! It is raining heavily right now.",
          "linguisticReason": "Penanda 'Look!' dan 'right now' menunjukkan aksi sedang terjadi detik ini, sehingga wajib memakai Present Continuous ('is raining')."
        }
      },
      {
        "stepNumber": "03",
        "title": "Present Perfect Dasar: Pengalaman & Hasil yang Terasa Sekarang",
        "explanation": "Berbekal pola 'have/has + V3' dari Modul 16, gunakan Present Perfect untuk menceritakan pengalaman hidup tanpa menyebut tahun/hari lampau spesifik ('Have you ever visited Lombok?'), atau aksi yang baru selesai dengan efek yang terlihat sekarang ('I have lost my key'). Catatan: untuk durasi proses panjang ('has been working'), kita akan mendalaminya di Modul 33 (Fase 4 B2).",
        "formula": "Subjek + have / has + Verb 3 (already / just / yet / ever / never)",
        "examples": [
          {
            "sentence": "I have visited Yogyakarta three times.",
            "translation": "Saya sudah pernah mengunjungi Yogyakarta tiga kali.",
            "note": "Pengalaman hidup tanpa waktu lampau spesifik -> have visited."
          },
          {
            "sentence": "Rina has already finished her morning report.",
            "translation": "Rina sudah menyelesaikan laporan paginya.",
            "note": "Hasilnya terasa sekarang -> has finished."
          }
        ],
        "commonPitfall": "Memakai Simple Present atau Continuous dengan 'since/for' untuk durasi yang masih berlanjut ('I live here since 2020' atau 'I am living here since 2020'). Gunakan Present Perfect ('I have lived here since 2020') yang juga akan kita latih khusus di Modul 19."
      }
    ],
    "examBridge": {
      "ieltsApplication": "Kemampuan membedakan Simple Present (fakta dan rutinitas), Present Continuous (situasi saat ini), dan Present Perfect (perubahan hingga kini) dinilai langsung pada kriteria Grammatical Range and Accuracy di IELTS Speaking Part 1-2 dan Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Take an Interview dan Write an Email, skala 1.0-6.0) menuntut pemilihan bentuk waktu sekarang yang selaras dengan penanda waktu kalimat.",
      "scoringImpact": "Memisahkan dengan jernih tiga pola waktu sekarang dasar ini mencegah pencampuran tense yang sering muncul saat berbicara spontan."
    },
    "goldenRules": [
      "Gunakan Simple Present (V1/V-s) untuk rutinitas, jadwal rutin, dan fakta umum.",
      "Gunakan Present Continuous (am/is/are + V-ing) untuk aksi yang sedang berlangsung sekarang atau sementara.",
      "Gunakan Present Perfect Dasar (have/has + V3) untuk pengalaman hidup atau kejadian yang hasilnya terasa sekarang."
    ],
    "questions": [
      {
        "id": "q-m26-3b",
        "category": "Tenses Logic",
        "difficulty": "Dasar",
        "question": "Water _____ at 100 degrees Celsius at standard sea-level pressure.",
        "options": [
          "boils",
          "is boiling",
          "has boiled",
          "boil"
        ],
        "correctAnswer": "boils",
        "explanation": "Fakta umum yang selalu benar menggunakan Simple Present; 'Water' tak terhitung (tunggal) -> 'boils'.",
        "ruleReference": "Modul 17: Simple Present untuk Fakta Umum",
        "errorTag": "SVA-BASIC"
      },
      {
        "id": "q-m26-1",
        "category": "Tenses Logic",
        "difficulty": "Dasar",
        "question": "Please wait a moment. Budi _____ an important phone call right now.",
        "options": [
          "takes",
          "is taking",
          "has taken",
          "take"
        ],
        "correctAnswer": "is taking",
        "explanation": "Penanda 'Please wait a moment' dan 'right now' menunjukkan aksi sedang terjadi detik ini -> Present Continuous ('is taking').",
        "ruleReference": "Modul 17: Present Continuous untuk Aksi Saat Ini",
        "errorTag": "PP-VS-PS"
      },
      {
        "id": "q-m26-2",
        "category": "Tenses Logic",
        "difficulty": "Dasar",
        "question": "Have you _____ tried the spicy noodles at the campus canteen?",
        "options": [
          "now",
          "yesterday",
          "ever",
          "usually"
        ],
        "correctAnswer": "ever",
        "explanation": "Untuk menanyakan pengalaman hidup dengan Present Perfect ('Have you ... tried?'), kata keterangan yang tepat adalah 'ever'.",
        "ruleReference": "Modul 17: Present Perfect untuk Pengalaman",
        "errorTag": "PP-VS-PS"
      },
      {
        "id": "q-m26-2b",
        "category": "Tenses Logic",
        "difficulty": "Dasar",
        "question": "My sister _____ already booked our hotel rooms for next month.",
        "options": [
          "is",
          "was",
          "have",
          "has"
        ],
        "correctAnswer": "has",
        "explanation": "Subjek tunggal 'My sister' diikuti V3 'booked' membutuhkan kata bantu Present Perfect 'has'.",
        "ruleReference": "Modul 17: Present Perfect Dasar (Has + V3)",
        "errorTag": "SVA-BASIC"
      },
      {
        "id": "q-m26-3",
        "category": "Tenses Logic",
        "difficulty": "Menengah",
        "question": "Choose the sentence that correctly contrasts a routine with a temporary action:",
        "options": [
          "I usually take the bus, but this week I am walking to campus.",
          "I am usually taking the bus, but this week I walk to campus.",
          "I usually taking the bus, but this week I walking to campus.",
          "I have usually taken the bus, but this week I walked to campus."
        ],
        "correctAnswer": "I usually take the bus, but this week I am walking to campus.",
        "explanation": "Rutinitas ('usually') memakai Simple Present ('take'), sedangkan situasi sementara ('this week') memakai Present Continuous ('am walking').",
        "ruleReference": "Modul 17: Kontras Simple Present vs Present Continuous",
        "errorTag": "PP-VS-PS"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m26-2",
        "flawedSentence": "I am living in Bandung since 2021.",
        "flawLocation": "am living ... since 2021",
        "correctedSentence": "I have lived in Bandung since 2021.",
        "linguisticExplanation": "Untuk keadaan yang dimulai di masa lalu ('since 2021') dan masih berlanjut sampai sekarang, gunakan Present Perfect ('have lived'), bukan Present Continuous ('am living').",
        "acceptedVariations": [
          "I have been living in Bandung since 2021.",
          "I've lived in Bandung since 2021."
        ],
        "acceptedFixes": [
          "I have been living in Bandung since 2021.",
          "I've lived in Bandung since 2021.",
          "I have lived in Bandung since 2021"
        ],
        "errorTag": "PP-VS-PS"
      },
      {
        "id": "ec-m26-1",
        "flawedSentence": "Look! The bus comes down the street right now.",
        "flawLocation": "comes",
        "correctedSentence": "Look! The bus is coming down the street right now.",
        "linguisticExplanation": "'Look!' dan 'right now' menandakan aksi yang sedang berlangsung saat ini, sehingga wajib memakai Present Continuous ('is coming').",
        "acceptedVariations": [
          "Look! The bus's coming down the street right now."
        ],
        "acceptedFixes": [
          "Look! The bus's coming down the street right now.",
          "Look! The bus is coming down the street right now"
        ],
        "errorTag": "PP-VS-PS"
      },
      {
        "id": "ec-m26-2",
        "flawedSentence": "She has finish all her homework before dinner.",
        "flawLocation": "has finish",
        "correctedSentence": "She has finished all her homework before dinner.",
        "linguisticExplanation": "Setelah 'has' pada Present Perfect, kata kerja wajib berbentuk V3 ('finished', bukan 'finish').",
        "acceptedVariations": [
          "She's finished all her homework before dinner."
        ],
        "acceptedFixes": [
          "She's finished all her homework before dinner.",
          "She has finished all her homework before dinner"
        ],
        "errorTag": "VERB-PATTERN"
      }
    ]
  },
  {
    "id": "modul-27-past-dimensions",
    "stageNumber": 2,
    "stageName": "Fase 2: Elementary (CEFR A2)",
    "categoryKey": "Tenses Logic",
    "moduleNumber": 18,
    "title": "Waktu Lampau (A2): Simple Past, Past Continuous & High-Frequency Irregular Verbs",
    "subtitle": "Menceritakan kejadian selesai di masa lalu (V2), latar belakang aksi terpotong (was/were + V-ing), dan 25 irregular verbs produktif untuk IELTS & TOEFL",
    "levelBadge": "Fase 2 (A2) · Modul 18",
    "estimatedMinutes": 25,
    "usedInExams": [
      "IELTS Writing T1",
      "IELTS Speaking P2",
      "TOEFL 2026 Academic Discussion"
    ],
    "prerequisite": "Modul 17 (Waktu Sekarang (A2): Simple Present, Present Continuous & Present Perfect Dasar)",
    "advancedTerminology": [
      {
        "term": "Simple Past (Regular & Irregular Verbs)",
        "plainLabel": "Bentuk lampau V2 untuk kejadian yang sudah selesai",
        "note": "Kata kerja beraturan menambah -ed (worked, visited), sedangkan kata kerja tak beraturan berubah bentuk (go -> went, buy -> bought, write -> wrote)."
      },
      {
        "term": "Past Continuous Interrupted Action",
        "plainLabel": "Aksi sedang berlangsung di masa lalu yang terpotong kejadian singkat",
        "note": "Pola 'was/were + V-ing' (latar belakang panjang) dipasangkan dengan 'when + Simple Past' (kejadian singkat yang memotong)."
      },
      {
        "term": "Past Perfect & Past Perfect Continuous (B2 Scope)",
        "plainLabel": "Urutan dua kejadian lampau lanjutan (dipelajari di Fase 4 / B2)",
        "note": "Pola 'had + V3' dan 'had been + V-ing' akan diperdalam pada Modul 32 (Fase 4 B2) agar pondasi Simple Past dan Past Continuous benar-benar kokoh dulu."
      }
    ],
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat tentang akhir pekan lalu: dua kalimat memakai Simple Past (satu kata kerja beraturan -ed dan satu tak beraturan seperti went/bought/met) dan satu kalimat memakai Past Continuous + when + Simple Past.",
      "exampleStarter": "Last Saturday, I visited my grandparents and bought fresh fruit. On Sunday afternoon, I was walking in the park when it started to rain.",
      "rubricChecks": [
        "Kejadian lampau selesai (yesterday, last weekend, in 2022) memakai Simple Past (V2), bukan V1 atau Present Perfect.",
        "Jika ada kalimat negatif/tanya lampau, memakai 'did not + V1' atau 'Did + S + V1?'.",
        "Kalimat dengan 'when/while' memasangkan Past Continuous (was/were + V-ing) untuk aksi latar belakang dan Simple Past (V2) untuk kejadian yang memotong."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Di bahasa Indonesia, kita cukup menambahkan kata 'kemarin' atau 'tadi malam' tanpa mengubah kata kerjanya ('Kemarin saya pergi ke bank'). Dalam bahasa Inggris, kata kerjanya sendiri wajib berubah ke bentuk lampau (Simple Past / V2) saat kejadiannya sudah tuntas di masa lalu: 'Yesterday I went to the bank.'\n\nDi modul A2 ini, kita fokus memantapkan dua bentuk lampau paling penting dalam cerita sehari-hari: Simple Past (aksi selesai) dan Past Continuous (aksi yang sedang berjalan di latar belakang ketika kejadian lain terjadi). Adapun Past Perfect ('had + V3') dan Past Perfect Continuous ('had been + V-ing') akan kita bahas tuntas di Fase 4 (B2) Modul 32.",
    "coreConceptSummary": "Gunakan Simple Past (V2) untuk kejadian yang selesai pada waktu lampau yang jelas (yesterday, last night, two days ago, in 2020): 'We visited Bali in 2022.' Untuk kalimat negatif dan tanya, gunakan 'did not + V1' dan 'Did + Subjek + V1?'.\n\nGunakan Past Continuous (was/were + V-ing) untuk menggambarkan kegiatan yang sedang berlangsung di titik waktu lampau atau sebagai latar belakang yang terpotong oleh aksi singkat Simple Past: 'I was cooking dinner when the phone rang.' Catatan: Past Perfect dan Past Perfect Continuous diperdalam di Modul 32 (B2).",
    "decisionTree": [
      {
        "step": "Langkah 1: Aksi Selesai Singkat atau Sedang Berlangsung di Masa Lalu?",
        "question": "Apakah kejadian lampau itu selesai tuntas (atau memotong aksi lain), atau sedang berlangsung sebagai latar belakang?",
        "branches": [
          {
            "condition": "Selesai di waktu lampau spesifik (yesterday, ago, in 2020) atau memotong aksi lain",
            "outcome": "Gunakan Simple Past (V2; negatif/tanya pakai did + V1)",
            "rule": "Contoh: She bought a laptop yesterday. / ...when the rain started."
          },
          {
            "condition": "Sedang berlangsung pada jam tertentu kemarin atau latar belakang saat aksi lain masuk",
            "outcome": "Gunakan Past Continuous (was/were + V-ing)",
            "rule": "Contoh: At 8 PM last night, we were watching a movie."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "I was grabbing coffee when I ran into my old friend.",
      "standard": "I was buying coffee when I met my old friend.",
      "academicHigh": "During the 2022 survey, city staff were interviewing commuters while new bus lanes opened.",
      "analysis": "Menggabungkan Past Continuous (latar belakang) dengan Simple Past (kejadian utama) membuat cerita masa lalu terdengar jauh lebih hidup dan jelas urutannya."
    },
    "canDoChecklist": [
      "Mampu memakai kata kerja lampau beraturan (-ed) dan tak beraturan umum (went, saw, bought, took, wrote, met).",
      "Mampu membuat kalimat negatif dan tanya lampau dengan 'did not + V1' dan 'Did + S + V1?'.",
      "Mampu memadukan Past Continuous (was/were + V-ing) dan Simple Past (V2) dengan when/while."
    ],
    "pocketAxioms": [
      "Penanda waktu lampau selesai (yesterday, last week, two days ago, in 2019) -> Simple Past (V2).",
      "Aksi panjang yang sedang berlangsung di masa lalu = was/were + V-ing; aksi singkat yang memotong = Simple Past (V2).",
      "Setelah 'did / didn't', kata kerja wajib kembali ke bentuk dasar V1 ('didn't go', bukan 'didn't went')."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Simple Past: Kata Kerja Beraturan (-ed) & Tak Beraturan (Irregular)",
        "explanation": "Simple Past dipakai untuk semua peristiwa yang sudah selesai di masa lalu. Sebagian besar kata kerja tinggal ditambah '-ed' (walk -> walked, finish -> finished, study -> studied). Namun banyak kata kerja sehari-hari yang bentuk V2-nya tidak beraturan (go -> went, eat -> ate, buy -> bought, take -> took, write -> wrote, meet -> met) dan perlu dibiasakan lewat latihan.",
        "formula": "Positif: Subjek + V2 | Negatif: Subjek + did not + V1 | Tanya: Did + Subjek + V1?",
        "examples": [
          {
            "sentence": "I bought a new umbrella near the station yesterday.",
            "translation": "Saya membeli payung baru di dekat stasiun kemarin.",
            "note": "buy -> bought (irregular V2) karena ada 'yesterday'."
          },
          {
            "sentence": "We finished the group project last Friday.",
            "translation": "Kami menyelesaikan proyek kelompok itu Jumat lalu.",
            "note": "finish -> finished (regular -ed)."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "My uncle has opened a small bakery in 2018.",
          "correctSentence": "My uncle opened a small bakery in 2018.",
          "linguisticReason": "Karena ada tahun lampau yang spesifik ('in 2018'), wajib memakai Simple Past ('opened'), bukan Present Perfect ('has opened')."
        }
      },
      {
        "stepNumber": "02",
        "title": "Past Continuous: Aksi yang Sedang Berlangsung di Masa Lalu",
        "explanation": "Gunakan 'was + V-ing' (untuk I, he, she, it) dan 'were + V-ing' (untuk you, we, they) untuk menggambarkan aktivitas yang sedang berjalan pada titik waktu tertentu di masa lalu.",
        "formula": "I/He/She/It + was + V-ing | You/We/They + were + V-ing",
        "examples": [
          {
            "sentence": "At seven o'clock last night, we were having dinner together.",
            "translation": "Pada pukul tujuh tadi malam, kami sedang makan malam bersama.",
            "note": "Aksi sedang berlangsung pada jam spesifik di masa lalu -> were having."
          },
          {
            "sentence": "She was waiting at the bus stop in the rain.",
            "translation": "Dia sedang menunggu di halte bus di tengah hujan.",
            "note": "She (tunggal) -> was waiting."
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Menggabungkan Latar Belakang & Interupsi (When vs While)",
        "explanation": "Pola cerita lampau paling alami memadukan dua kejadian: satu aksi panjang yang sedang berjalan (Past Continuous) dan satu kejadian singkat yang masuk memotong (Simple Past). Umumnya 'while' diikuti Past Continuous ('While I was cooking...'), sedangkan 'when' sering diikuti Simple Past ('...when my friend knocked on the door').",
        "formula": "Subjek + was/were + V-ing + WHEN + Subjek + V2 | WHILE + Subjek + was/were + V-ing, Subjek + V2",
        "examples": [
          {
            "sentence": "I was reading a book when the lights went out.",
            "translation": "Saya sedang membaca buku ketika lampu padam.",
            "note": "was reading (latar panjang) dipotong oleh went out (singkat)."
          },
          {
            "sentence": "While they were walking to the park, it started to rain.",
            "translation": "Ketika mereka sedang berjalan ke taman, hujan mulai turun.",
            "note": "While + were walking (sedang berlangsung), started (memotong)."
          }
        ],
        "commonPitfall": "Memakai Simple Past untuk kedua aksi atau lupa 'was/were' ('I reading when he called'). Pastikan pola 'was/were + V-ing' lengkap."
      },
      {
        "stepNumber": "04",
        "title": "25 Irregular Verbs Produktif Paling Sering Dipakai di IELTS & TOEFL",
        "explanation": "Alih-alih menghafal ratusan kata kerja tidak beraturan yang jarang muncul, prioritaskan 25 kata kerja paling produktif untuk laporan data IELTS Writing Task 1, cerita Speaking Part 2, dan tulisan TOEFL 2026. Kelompokkan berdasarkan polanya agar langsung melekat: (1) Tren data & perubahan: rise-rose-risen, fall-fell-fallen, grow-grew-grown, become-became-become, begin-began-begun; (2) Aksi pembangunan & sumber daya: build-built-built, spend-spent-spent, make-made-made, lead-led-led, pay-paid-paid, keep-kept-kept, hold-held-held, bring-brought-brought, send-sent-sent, find-found-found; (3) Komunikasi & keputusan: write-wrote-written, speak-spoke-spoken, choose-chose-chosen, give-gave-given, take-took-taken, see-saw-seen, show-showed-shown, mean-meant-meant, meet-met-met, teach-taught-taught.",
        "formula": "Tren Data: rose/risen, fell/fallen, grew/grown | Proyek & Biaya: built, led, spent, chose, became | Akademik: wrote/written, spoke/spoken, found, gave/given",
        "examples": [
          {
            "sentence": "Between 2015 and 2020, solar output rose sharply while coal consumption fell by twenty percent.",
            "translation": "Antara 2015 dan 2020, produksi tenaga surya naik tajam sementara konsumsi batu bara turun dua puluh persen.",
            "note": "rise -> rose dan fall -> fell adalah dua irregular verbs paling sering muncul di IELTS Task 1 grafik.",
            "isCorrect": true
          },
          {
            "sentence": "The city built three new clinics, spent less on emergency repairs, and chose cleaner buses.",
            "translation": "Kota itu membangun tiga klinik baru, membelanjakan lebih sedikit untuk perbaikan darurat, dan memilih bus yang lebih bersih.",
            "note": "build -> built, spend -> spent, choose -> chose (bukan \"builded\", \"spended\", atau \"choosed\").",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Urban electricity use growed quickly after the town builded a new industrial park.",
          "correctSentence": "Urban electricity use grew quickly after the town built a new industrial park.",
          "linguisticReason": "\"Grow\" dan \"build\" adalah irregular verbs: bentuk Simple Past (V2) yang baku adalah \"grew\" dan \"built\", bukan penambahan \"-ed\"."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Kemampuan menceritakan pengalaman masa lalu dengan akurat memakai Simple Past dan Past Continuous dinilai langsung pada kriteria Grammatical Range and Accuracy di IELTS Speaking Part 2 dan Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Take an Interview dan Build a Sentence, skala 1.0-6.0) secara rutin menguji kecocokan Simple Past dengan penanda waktu lampau spesifik serta pasangan when/while.",
      "scoringImpact": "Memantapkan V2 dan pola latar belakang 'was/were + V-ing' menjadi pijakan kokoh sebelum masuk ke kontras Present Perfect (Modul 19) dan Past Perfect (Modul 32)."
    },
    "goldenRules": [
      "Gunakan Simple Past (V2) untuk kejadian yang selesai pada waktu lampau spesifik (yesterday, last week, in 2020).",
      "Gunakan Past Continuous (was/were + V-ing) untuk aksi latar belakang yang sedang berlangsung di masa lalu.",
      "Padukan Past Continuous dengan Simple Past untuk kejadian yang saling memotong ('I was studying when she called')."
    ],
    "questions": [
      {
        "id": "q-m27-1",
        "category": "Tenses Logic",
        "difficulty": "Dasar",
        "question": "My family _____ to Yogyakarta for a short holiday last December.",
        "options": [
          "go",
          "went",
          "has gone",
          "is going"
        ],
        "correctAnswer": "went",
        "explanation": "'Last December' adalah waktu lampau yang sudah selesai, sehingga wajib memakai bentuk Simple Past (V2) dari 'go', yaitu 'went'.",
        "ruleReference": "Modul 18: Simple Past Irregular Verb",
        "errorTag": "PP-VS-PS"
      },
      {
        "id": "q-m27-2b",
        "category": "Tenses Logic",
        "difficulty": "Dasar",
        "question": "When the manager arrived at the cafe, the staff _____ the morning tables.",
        "options": [
          "cleaned",
          "were cleaning",
          "clean",
          "have cleaned"
        ],
        "correctAnswer": "were cleaning",
        "explanation": "Kejadian singkat ('arrived') memotong aktivitas yang sedang berlangsung di latar belakang ('the staff' jamak -> 'were cleaning').",
        "ruleReference": "Modul 18: Past Continuous sebagai Latar Belakang",
        "errorTag": "PP-VS-PS"
      },
      {
        "id": "q-m27-2",
        "category": "Tenses Logic",
        "difficulty": "Dasar",
        "question": "While I _____ for the campus bus, I met my high school friend.",
        "options": [
          "waited",
          "wait",
          "was waiting",
          "am waiting"
        ],
        "correctAnswer": "was waiting",
        "explanation": "Setelah 'While' untuk aksi yang sedang berjalan saat kejadian lain ('met') terjadi, gunakan Past Continuous: 'was waiting'.",
        "ruleReference": "Modul 18: Pola While + Past Continuous",
        "errorTag": "PP-VS-PS"
      },
      {
        "id": "q-m27-3",
        "category": "Tenses Logic",
        "difficulty": "Dasar",
        "question": "What _____ at eight o'clock last night when I called you?",
        "options": [
          "did you doing",
          "were you do",
          "you were doing",
          "were you doing"
        ],
        "correctAnswer": "were you doing",
        "explanation": "Pertanyaan Past Continuous memindahkan 'were' ke depan subjek: 'What were you doing...?'.",
        "ruleReference": "Modul 18: Kalimat Tanya Past Continuous",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-m27-3b",
        "category": "Tenses Logic",
        "difficulty": "Menengah",
        "question": "Select the sentence that uses Simple Past correctly with a finished time marker:",
        "options": [
          "Rina has bought her first laptop two years ago.",
          "Rina bought her first laptop two years ago.",
          "Rina buys her first laptop two years ago.",
          "Rina was buy her first laptop two years ago."
        ],
        "correctAnswer": "Rina bought her first laptop two years ago.",
        "explanation": "Penanda 'two years ago' menunjukkan waktu lampau yang sudah selesai, sehingga wajib menggunakan Simple Past ('bought').",
        "ruleReference": "Modul 18: Penanda Waktu Lampau Selesai (ago)",
        "errorTag": "PP-VS-PS"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m27-2",
        "flawedSentence": "My brother has visited the new museum yesterday.",
        "flawLocation": "has visited ... yesterday",
        "correctedSentence": "My brother visited the new museum yesterday.",
        "linguisticExplanation": "Karena ada penanda waktu lampau yang sudah selesai ('yesterday'), gunakan Simple Past ('visited'), bukan Present Perfect ('has visited').",
        "acceptedVariations": [
          "My brother visited the new museum yesterday"
        ],
        "acceptedFixes": [
          "My brother visited the new museum yesterday"
        ],
        "errorTag": "PP-VS-PS"
      },
      {
        "id": "ec-m27-1",
        "flawedSentence": "The author has published his first novel in 2019.",
        "flawLocation": "has published ... in 2019",
        "correctedSentence": "The author published his first novel in 2019.",
        "linguisticExplanation": "Tahun lampau spesifik ('in 2019') wajib dipasangkan dengan Simple Past ('published'), bukan Present Perfect.",
        "acceptedVariations": [
          "The author published his first novel in 2019"
        ],
        "acceptedFixes": [
          "The author published his first novel in 2019"
        ],
        "errorTag": "PP-VS-PS"
      },
      {
        "id": "ec-m27-2",
        "flawedSentence": "I studied at the library when my friend called me.",
        "flawLocation": "studied",
        "correctedSentence": "I was studying at the library when my friend called me.",
        "linguisticExplanation": "Aktivitas yang sedang berlangsung ketika telepon masuk ('when my friend called') memakai Past Continuous ('was studying').",
        "acceptedVariations": [
          "I was studying at the library when my friend called me"
        ],
        "acceptedFixes": [
          "I was studying at the library when my friend called me"
        ],
        "errorTag": "PP-VS-PS"
      }
    ]
  },
  {
    "id": "modul-a2-past-simple-vs-present-perfect",
    "stageNumber": 2,
    "stageName": "Fase 2: Elementary (CEFR A2)",
    "categoryKey": "Tenses Logic",
    "moduleNumber": 19,
    "title": "Past Simple vs Present Perfect: Selesai vs Masih Berlanjut",
    "subtitle": "Membedakan waktu lampau tertutup (yesterday, ago, in 2020) vs jembatan ke masa kini (for, since, already, yet, ever)",
    "levelBadge": "Fase 2 (A2) · Modul 19",
    "estimatedMinutes": 20,
    "usedInExams": [
      "IELTS Writing T1-T2",
      "IELTS Speaking P1-P2",
      "TOEFL 2026 Write an Email"
    ],
    "prerequisite": "Modul 18 (Waktu Lampau (A2): Simple Past, Past Continuous & High-Frequency Irregular Verbs)",
    "advancedTerminology": [
      {
        "term": "Finished vs Unfinished Time Frame",
        "plainLabel": "Kerangka waktu sudah tutup (kemarin) vs masih terbuka sampai sekarang (sejak/selama)",
        "note": "Simple Past mengunci peristiwa di kotak waktu lampau yang sudah selesai; Present Perfect menarik garis dari masa lalu hingga detik ini."
      },
      {
        "term": "Duration Markers (for vs since)",
        "plainLabel": "Penanda lama durasi ('for') vs titik mulai ('since')",
        "note": "'for' diikuti jumlah waktu (for two years, for three days); 'since' diikuti titik awal (since 2021, since Monday)."
      }
    ],
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat tentang dirimu: satu kejadian selesai memakai Simple Past (yesterday / last year / in 2022), satu kebiasaan/keadaan yang masih berlanjut memakai Present Perfect + for/since, dan satu memakai already/yet/ever.",
      "exampleStarter": "I moved to Jakarta in 2022. I have lived in this apartment for four years. I haven't visited Bali yet.",
      "rubricChecks": [
        "Kalimat dengan yesterday, last..., ago, atau in + tahun lampau menggunakan Simple Past (V2), bukan have/has + V3.",
        "Kalimat dengan for/since untuk keadaan yang masih berjalan memakai Present Perfect ('have lived', bukan Simple Present 'live').",
        "'for' diikuti rentang durasi (two years, three months), sedangkan 'since' diikuti titik mulai (2022, Monday)."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Di bahasa Indonesia, kita sering berkata 'Saya belajar bahasa Inggris selama dua tahun' atau 'Kemarin saya sudah makan'. Ketika diterjemahkan langsung ke bahasa Inggris, muncullah dua kesalahan paling klasik pembelajar Indonesia: menulis 'She studies English for two years' (padahal masih berlanjut sampai sekarang) dan 'I have eaten yesterday' (padahal 'yesterday' sudah selesai).\n\nModul pendek yang sangat fokus ini membedah garis batas tegas antara Past Simple (kotak waktu sudah tertutup: yesterday, ago, in 2020) dan Present Perfect (garis yang tersambung ke masa kini: for, since, already, yet, ever).",
    "coreConceptSummary": "Gunakan PAST SIMPLE (V2) bila waktunya sudah selesai dan tertutup: yesterday, last week, two days ago, in 2020, when I was a child ('I visited Bali in 2020', BUKAN 'I have visited Bali in 2020').\n\nGunakan PRESENT PERFECT (have/has + V3) bila kejadian atau keadaannya masih terhubung ke sekarang: pengalaman tanpa tanggal spesifik (ever, never), hasil yang terasa kini (already, just, yet), atau durasi dari masa lalu hingga sekarang (for + lama waktu, since + titik mulai). Perbaiki pola Indonesia 'She studies English for two years' menjadi 'She has studied English for two years'.",
    "decisionTree": [
      {
        "step": "Langkah 1: Cek Penanda Waktunya",
        "question": "Apakah waktunya sudah tertutup di masa lalu atau masih tersambung ke sekarang?",
        "branches": [
          {
            "condition": "Waktu sudah tutup: yesterday, last night, 3 days ago, in 2020",
            "outcome": "Wajib PAST SIMPLE (V2 / did + V1)",
            "rule": "Contoh: She graduated in 2021. / Did you call him yesterday?"
          },
          {
            "condition": "Terhubung ke kini: for, since, already, yet, just, ever, never",
            "outcome": "Gunakan PRESENT PERFECT (have/has + V3)",
            "rule": "Contoh: She has studied English for two years. / Have you finished yet?"
          }
        ]
      },
      {
        "step": "Langkah 2: Pilih FOR vs SINCE",
        "question": "Apakah kamu menyebut jumlah lamanya waktu atau titik dimulainya waktu?",
        "branches": [
          {
            "condition": "Jumlah durasi (2 years, 3 months, 10 minutes)",
            "outcome": "Gunakan FOR",
            "rule": "Contoh: We have known each other for five years."
          },
          {
            "condition": "Titik awal (2021, Monday, March, last summer)",
            "outcome": "Gunakan SINCE",
            "rule": "Contoh: He has worked at this bank since 2021."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "I've worked here for two years, and I joined in 2024.",
      "standard": "I have worked here for two years; I joined the company in 2024.",
      "academicHigh": "The city has expanded its bus network since 2020, after it launched three pilot routes in 2019.",
      "analysis": "Perhatikan bagaimana satu kalimat bisa memakai Present Perfect (since 2020 -> masih berlanjut) dan Simple Past (in 2019 -> selesai di tahun itu) secara berdampingan."
    },
    "canDoChecklist": [
      "Tidak pernah lagi menggabungkan Present Perfect (have/has + V3) dengan yesterday, ago, atau in + tahun lampau.",
      "Tidak lagi menerjemahkan 'sudah selama 2 tahun' memakai Simple Present ('studies for two years').",
      "Mampu memilih for (durasi) vs since (titik mulai) serta already/yet/ever secara akurat."
    ],
    "pocketAxioms": [
      "yesterday, last..., ...ago, in 2020 -> PAST SIMPLE (V2). Jangan pernah pakai have/has!",
      "Keadaan mulai dulu & masih lanjut sekarang -> PRESENT PERFECT ('She has studied English for two years', BUKAN 'studies').",
      "FOR + jumlah durasi (for two years) | SINCE + titik awal (since 2022)."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Kotak Waktu Tertutup (Past Simple) vs Jembatan ke Kini (Present Perfect)",
        "explanation": "Cara tercepat membedakannya adalah bertanya: 'Apakah waktunya sudah berakhir?' Kemarin ('yesterday'), minggu lalu ('last week'), dua jam lalu ('two hours ago'), dan tahun 2020 ('in 2020') semuanya sudah selesai, jadi wajib Past Simple. Sebaliknya, jika waktu tidak disebut (pengalaman hidup) atau masih berjalan hingga sekarang, gunakan Present Perfect.",
        "formula": "Waktu Selesai (yesterday/ago/in 2020) -> V2 | Terhubung ke Kini (ever/already/yet/for/since) -> have/has + V3",
        "examples": [
          {
            "sentence": "I visited Singapore in 2022.",
            "translation": "Saya mengunjungi Singapura pada tahun 2022.",
            "note": "in 2022 (sudah selesai) -> visited (Past Simple)."
          },
          {
            "sentence": "I have visited Singapore twice.",
            "translation": "Saya sudah pernah mengunjungi Singapura dua kali.",
            "note": "Pengalaman hidup sampai sekarang (tanpa tahun selesai) -> have visited."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "I have met my English teacher yesterday.",
          "correctSentence": "I met my English teacher yesterday.",
          "linguisticReason": "'Yesterday' adalah waktu lampau yang sudah selesai; wajib memakai Past Simple ('met'), bukan Present Perfect ('have met')."
        }
      },
      {
        "stepNumber": "02",
        "title": "Menghapus Jebakan Indonesia: 'studies for two years' -> 'has studied for two years'",
        "explanation": "Dalam bahasa Indonesia, kita sering mengatakan 'Dia belajar bahasa Inggris selama dua tahun' menggunakan bentuk dasar. Jika kamu menulis 'She studies English for two years', artinya keliru karena Simple Present hanya untuk kebiasaan umum, bukan durasi dari masa lalu sampai sekarang. Untuk aksi atau keadaan yang dimulai dulu dan masih berlanjut hingga hari ini, WAJIB pakai Present Perfect ('has studied', 'have lived', 'have known').",
        "formula": "Subjek + have/has + V3 + FOR [durasi] / SINCE [titik awal]",
        "examples": [
          {
            "sentence": "She has studied English for two years.",
            "translation": "Dia sudah belajar bahasa Inggris selama dua tahun (dan masih belajar sampai sekarang).",
            "note": "Mulai 2 tahun lalu + masih berlanjut -> has studied."
          },
          {
            "sentence": "We have known Budi since high school.",
            "translation": "Kami sudah mengenal Budi sejak SMA.",
            "note": "'since' + titik awal (high school) -> have known."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "She studies English for two years.",
          "correctSentence": "She has studied English for two years.",
          "linguisticReason": "Durasi 'for two years' yang masih berlangsung hingga sekarang wajib menggunakan Present Perfect ('has studied'), bukan Simple Present ('studies')."
        }
      },
      {
        "stepNumber": "03",
        "title": "Penanda Kunci: Already, Just, Yet, Ever, & Never",
        "explanation": "Lima kata keterangan ini sangat akrab dengan Present Perfect: 'already' (sudah, di kalimat positif), 'just' (baru saja), 'yet' (belum / sudahkah, di akhir kalimat negatif dan tanya), 'ever' (pernah, di kalimat tanya), dan 'never' (tidak pernah).",
        "formula": "already / just / never (antara have/has & V3) | yet (di akhir kalimat negatif/tanya)",
        "examples": [
          {
            "sentence": "Have you finished your lunch yet?",
            "translation": "Apakah kamu sudah selesai makan siang?",
            "note": "yet diletakkan di akhir kalimat tanya."
          },
          {
            "sentence": "He hasn't replied to my email yet.",
            "translation": "Dia belum membalas email saya.",
            "note": "Kalimat negatif Present Perfect + yet."
          },
          {
            "sentence": "I have already paid the electricity bill.",
            "translation": "Saya sudah membayar tagihan listrik.",
            "note": "already di antara have dan V3 (paid)."
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "Ketepatan membedakan Past Simple (data historis selesai) dan Present Perfect (tren hingga kini) dinilai langsung pada kriteria Grammatical Range and Accuracy di IELTS Writing Task 1, Task 2, dan Speaking.",
      "toeflApplication": "TOEFL iBT 2026 (Write an Email, Build a Sentence, dan Take an Interview, skala 1.0-6.0) sering menguji pembedaan for vs since dan larangan Present Perfect dengan penanda waktu lampau selesai.",
      "scoringImpact": "Menghilangkan kesalahan khas penutur Indonesia ('studies for two years' dan 'have seen yesterday') segera meningkatkan ketepatan kronologi waktu."
    },
    "goldenRules": [
      "Gunakan Past Simple (V2) bersama penanda waktu lampau selesai: yesterday, last week, ...ago, in 2020.",
      "Gunakan Present Perfect (have/has + V3) untuk keadaan dari masa lalu yang masih berlanjut sampai sekarang (dengan for/since).",
      "Pasangkan FOR dengan rentang durasi (for three months) dan SINCE dengan titik awal (since January)."
    ],
    "questions": [
      {
        "id": "q-ma2pp-1",
        "category": "Tenses Logic",
        "difficulty": "Dasar",
        "question": "My sister _____ English for two years, and she enjoys her classes.",
        "options": [
          "studies",
          "studied",
          "has studied",
          "is study"
        ],
        "correctAnswer": "has studied",
        "explanation": "Aksi dimulai dua tahun lalu ('for two years') dan masih berlangsung hingga sekarang ('she enjoys her classes'), sehingga wajib memakai Present Perfect: 'has studied'.",
        "ruleReference": "Modul 19: Present Perfect dengan For (Masih Berlanjut)",
        "errorTag": "PP-VS-PS"
      },
      {
        "id": "q-ma2pp-2",
        "category": "Tenses Logic",
        "difficulty": "Dasar",
        "question": "We _____ our new apartment in Bandung three years ago.",
        "options": [
          "bought",
          "have bought",
          "buy",
          "has bought"
        ],
        "correctAnswer": "bought",
        "explanation": "'Three years ago' adalah waktu lampau yang sudah selesai, sehingga wajib menggunakan Past Simple ('bought').",
        "ruleReference": "Modul 19: Past Simple dengan Penanda Ago",
        "errorTag": "PP-VS-PS"
      },
      {
        "id": "q-ma2pp-3",
        "category": "Tenses Logic",
        "difficulty": "Dasar",
        "question": "Mr. Hendra has worked at that neighborhood bank _____ 2018.",
        "options": [
          "for",
          "since",
          "ago",
          "in"
        ],
        "correctAnswer": "since",
        "explanation": "'2018' adalah titik awal waktu, sehingga dipasangkan dengan 'since' bersama Present Perfect ('has worked since 2018').",
        "ruleReference": "Modul 19: Since + Titik Awal Waktu",
        "errorTag": "PP-VS-PS"
      },
      {
        "id": "q-ma2pp-4",
        "category": "Tenses Logic",
        "difficulty": "Dasar",
        "question": "Has Dina submitted her weekly report _____?",
        "options": [
          "already",
          "ever",
          "since",
          "yet"
        ],
        "correctAnswer": "yet",
        "explanation": "Pada akhir kalimat tanya Present Perfect untuk menanyakan apakah sesuatu sudah selesai, gunakan 'yet'.",
        "ruleReference": "Modul 19: Pemakaian Yet pada Kalimat Tanya",
        "errorTag": "PP-VS-PS"
      },
      {
        "id": "q-ma2pp-5",
        "category": "Tenses Logic",
        "difficulty": "Menengah",
        "question": "Choose the grammatically accurate sentence:",
        "options": [
          "I have visited my cousin in Solo last month.",
          "I live in this house since 2020.",
          "I have known Rani for five years.",
          "Did you ever went to Makassar?"
        ],
        "correctAnswer": "I have known Rani for five years.",
        "explanation": "'Have known + for five years' benar untuk hubungan yang dimulai lima tahun lalu dan masih berlangsung sekarang. Pilihan lain salah mencampur waktu selesai dengan Present Perfect atau memakai Simple Present dengan 'since'.",
        "ruleReference": "Modul 19: Kontras Past Simple vs Present Perfect",
        "errorTag": "PP-VS-PS"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-ma2pp-1",
        "flawedSentence": "She studies English for two years.",
        "flawLocation": "studies",
        "correctedSentence": "She has studied English for two years.",
        "linguisticExplanation": "Untuk durasi 'for two years' yang masih berlanjut hingga sekarang, gunakan Present Perfect ('has studied'), bukan Simple Present ('studies').",
        "acceptedVariations": [
          "She has been studying English for two years.",
          "She's studied English for two years."
        ],
        "acceptedFixes": [
          "She has been studying English for two years.",
          "She's studied English for two years.",
          "She has studied English for two years"
        ],
        "errorTag": "PP-VS-PS"
      },
      {
        "id": "ec-ma2pp-2",
        "flawedSentence": "I have seen that movie yesterday.",
        "flawLocation": "have seen ... yesterday",
        "correctedSentence": "I saw that movie yesterday.",
        "linguisticExplanation": "'Yesterday' adalah waktu lampau yang sudah selesai; wajib memakai Past Simple ('saw'), bukan Present Perfect ('have seen').",
        "acceptedVariations": [
          "I saw that movie yesterday"
        ],
        "acceptedFixes": [
          "I saw that movie yesterday"
        ],
        "errorTag": "PP-VS-PS"
      },
      {
        "id": "ec-ma2pp-3",
        "flawedSentence": "They have lived in Surabaya since three years.",
        "flawLocation": "since three years",
        "correctedSentence": "They have lived in Surabaya for three years.",
        "linguisticExplanation": "'Three years' adalah rentang durasi, bukan titik awal, sehingga wajib memakai 'for', bukan 'since'.",
        "acceptedVariations": [
          "They've lived in Surabaya for three years."
        ],
        "acceptedFixes": [
          "They've lived in Surabaya for three years.",
          "They have lived in Surabaya for three years"
        ],
        "errorTag": "PP-VS-PS"
      }
    ]
  },
  {
    "id": "modul-28-future-dimensions",
    "stageNumber": 2,
    "stageName": "Fase 2: Elementary (CEFR A2)",
    "categoryKey": "Tenses Logic",
    "moduleNumber": 20,
    "title": "Waktu Masa Depan (A2): Will, Be Going To & Present Continuous untuk Jadwal",
    "subtitle": "Memilih will (spontan/janji), be going to (rencana/bukti nyata), Present Continuous (janji temu pasti), dan aturan klausa waktu (when + V1)",
    "levelBadge": "Fase 2 (A2) · Modul 20",
    "estimatedMinutes": 20,
    "usedInExams": [
      "IELTS Writing T1",
      "IELTS Speaking P3",
      "TOEFL 2026 Write an Email"
    ],
    "prerequisite": "Modul 19 (Past Simple vs Present Perfect: Selesai vs Masih Berlanjut)",
    "advancedTerminology": [
      {
        "term": "Future Modalities (will / be going to / Present Continuous)",
        "plainLabel": "Tiga cara utama menyatakan rencana dan prediksi masa depan",
        "note": "Bahasa Inggris tidak hanya memakai 'will'; penutur memilih bentuk sesuai apakah keputusannya spontan, sudah direncanakan, atau sudah dijadwalkan."
      },
      {
        "term": "Future Time Clause Rule",
        "plainLabel": "Larangan 'will' tepat setelah when, before, after, as soon as",
        "note": "Dalam klausa waktu masa depan ('When she arrives tomorrow, we will start'), anak kalimatnya memakai Simple Present, bukan 'will arrive'."
      },
      {
        "term": "Future Perfect (B2 Scope)",
        "plainLabel": "Target selesai pada titik masa depan ('will have + V3', dipelajari di Fase 4 B2)",
        "note": "Pola 'By 2030, ... will have + V3' akan dibahas khusus di Modul 33 (Fase 4 B2)."
      }
    ],
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat tentang rencanamu minggu depan: satu keputusan spontan/janji dengan 'will', satu rencana dengan 'be going to', dan satu janji temu/jadwal pasti dengan Present Continuous atau klausa 'when + Simple Present'.",
      "exampleStarter": "I will send you the notes tonight. I am going to visit my parents this Sunday. I am meeting Dina at the cafe at five tomorrow.",
      "rubricChecks": [
        "Setelah 'will' langsung diikuti V1 polos tanpa 'to' ('will send', bukan 'will to send').",
        "'be going to' lengkap dengan am/is/are + going to + V1.",
        "Jika memakai 'when/as soon as/before' untuk masa depan, anak kalimat waktunya memakai Simple Present (bukan 'when he will arrive')."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Di bahasa Indonesia, semua hal di masa depan cukup memakai satu kata: 'akan'. Di bahasa Inggris, ada tiga pilihan utama yang membedakan nuansa rencana di kepala kita: 'will' (keputusan baru saja muncul atau janji), 'be going to' (niat yang sudah direncanakan atau prediksi berdasar bukti di depan mata), dan Present Continuous (janji temu dengan jadwal yang sudah pasti).\n\nDi modul A2 ini, kamu juga akan menguasai satu aturan penting yang sangat sering diuji: setelah kata waktu seperti 'when', 'before', 'after', dan 'as soon as', jangan menaruh 'will' ('When she arrives tomorrow, we will eat'). Adapun pola lanjutan seperti Future Perfect ('will have + V3') akan kita perdalam di Modul 33 (Fase 4 B2).",
    "coreConceptSummary": "Gunakan WILL + V1 untuk keputusan spontan saat berbicara ('It is cold; I will close the window'), janji/tawaran ('I will help you'), dan prediksi umum. Gunakan BE GOING TO + V1 untuk rencana yang sudah dipikirkan sebelumnya ('I am going to take an IELTS class next month') dan prediksi berdasar bukti nyata sekarang ('Look at those dark clouds; it is going to rain').\n\nGunakan PRESENT CONTINUOUS (am/is/are + V-ing) untuk janji temu atau jadwal tetap dengan orang lain ('I am meeting my dentist at 3 PM tomorrow'). Ingat aturan klausa waktu: setelah when, as soon as, before, after, dan until, gunakan Simple Present untuk merujuk masa depan ('As soon as the train arrives, we will board').",
    "decisionTree": [
      {
        "step": "Langkah 1: Pilih Bentuk Masa Depan yang Paling Tepat",
        "question": "Apakah ini keputusan spontan/janji, rencana/bukti nyata, atau janji temu terjadwal?",
        "branches": [
          {
            "condition": "Keputusan spontan detik ini, tawaran, atau janji",
            "outcome": "Gunakan WILL + V1",
            "rule": "Contoh: Oh, no milk left? I will buy some now."
          },
          {
            "condition": "Rencana matang atau bukti fisik terlihat sekarang",
            "outcome": "Gunakan AM/IS/ARE GOING TO + V1",
            "rule": "Contoh: Look at those dark clouds! It is going to rain."
          },
          {
            "condition": "Janji temu atau tiket/jadwal yang sudah pasti",
            "outcome": "Gunakan AM/IS/ARE + V-ing + waktu depan",
            "rule": "Contoh: We are flying to Bali on Friday morning."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "I'm meeting Rani at five, and I'll text you when I get there.",
      "standard": "I am meeting Rani at five, and I will message you when I arrive.",
      "academicHigh": "The new station will open once the final safety inspection finishes next month.",
      "analysis": "Perhatikan bahwa di semua ragam bahasa, anak kalimat setelah 'when' atau 'once' tetap memakai Simple Present ('get', 'arrive', 'finishes'), bukan 'will'."
    },
    "canDoChecklist": [
      "Mampu membedakan will (spontan/janji), be going to (rencana/bukti), dan Present Continuous (jadwal pasti).",
      "Selalu memakai kata kerja dasar polos (V1) setelah will dan be going to.",
      "Tidak pernah menaruh 'will' tepat setelah when, before, after, atau as soon as."
    ],
    "pocketAxioms": [
      "Spontan/janji -> will + V1 | Rencana/bukti nyata -> be going to + V1 | Jadwal pasti -> am/is/are + V-ing.",
      "Awan gelap di depan mata -> 'It is going to rain' (bukan sekadar tebakan jauh).",
      "Setelah when / before / after / as soon as, pakai Simple Present ('When she arrives tomorrow, we will start')."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "WILL untuk Keputusan Spontan, Janji, & Tawaran",
        "explanation": "Gunakan 'will + V1' ketika keputusan baru muncul tepat saat kamu berbicara, saat menawarkan bantuan, atau saat berjanji. Ingat, jangan pernah menambahkan 'to' atau '-s' setelah 'will'.",
        "formula": "Subjek + will / won't + V1 polos",
        "examples": [
          {
            "sentence": "That bag looks heavy. I will carry it for you.",
            "translation": "Tas itu terlihat berat. Biar saya bawakan untukmu.",
            "note": "Tawaran spontan saat melihat tas berat -> will carry."
          },
          {
            "sentence": "Don't worry, I won't forget to send the email tonight.",
            "translation": "Jangan khawatir, saya tidak akan lupa mengirim email malam ini.",
            "note": "Janji -> won't (will not) + forget."
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "BE GOING TO untuk Rencana & Prediksi Berdasar Bukti",
        "explanation": "Gunakan 'am/is/are going to + V1' bila kamu sudah punya rencana sebelum percakapan dimulai, atau bila kamu melihat tanda bukti nyata di depan mata bahwa sesuatu hampir pasti terjadi.",
        "formula": "Subjek + am / is / are + going to + V1",
        "examples": [
          {
            "sentence": "Look at those dark clouds! It is going to rain soon.",
            "translation": "Lihat awan gelap itu! Sebentar lagi akan hujan.",
            "note": "Ada bukti visual nyata -> is going to rain."
          },
          {
            "sentence": "My brother is going to study architecture next year.",
            "translation": "Adik saya berencana kuliah arsitektur tahun depan.",
            "note": "Rencana yang sudah diputuskan sebelumnya -> is going to study."
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Present Continuous untuk Janji Temu & Aturan Klausa Waktu (when + V1)",
        "explanation": "Jika rencana masa depan sudah pasti jadwal, waktu, atau tiketnya bersama orang lain, gunakan Present Continuous ('I am meeting my doctor at 2 PM tomorrow'). Selain itu, saat memakai kata penghubung waktu masa depan (when, before, after, as soon as, until), anak kalimatnya wajib memakai Simple Present, bukan 'will'.",
        "formula": "Jadwal pasti: S + am/is/are + V-ing + waktu depan | Klausa waktu: When/As soon as + S + V1/V-s, S + will + V1",
        "examples": [
          {
            "sentence": "I am meeting Dina at the campus cafe at five tomorrow.",
            "translation": "Saya sudah janjian bertemu Dina di kafe kampus pukul lima besok.",
            "note": "Janji temu pasti -> am meeting."
          },
          {
            "sentence": "We will start the meeting as soon as the director arrives.",
            "translation": "Kami akan memulai rapat segera setelah direktur tiba.",
            "note": "as soon as + arrives (Simple Present, bukan 'will arrive')."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "When the guests will arrive tomorrow, we will serve dinner.",
          "correctSentence": "When the guests arrive tomorrow, we will serve dinner.",
          "linguisticReason": "Di dalam klausa waktu setelah 'When', jangan gunakan 'will'. Gunakan Simple Present ('arrive') sementara 'will' cukup ada di induk kalimat."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Ketepatan memilih will, be going to, dan Present Continuous untuk rencana masa depan dinilai pada kriteria Grammatical Range and Accuracy di IELTS Speaking Part 1-3 dan Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Write an Email dan Build a Sentence, skala 1.0-6.0) secara rutin menguji larangan 'will' di dalam klausa waktu setelah when, before, after, dan as soon as.",
      "scoringImpact": "Menguasai tiga bentuk masa depan dasar dan aturan klausa waktu membantu kamu berbicara soal rencana secara alami tanpa kesalahan 'when + will'."
    },
    "goldenRules": [
      "Gunakan 'will + V1' untuk keputusan spontan, tawaran, dan janji; gunakan 'be going to + V1' untuk rencana matang atau bukti nyata.",
      "Gunakan Present Continuous (am/is/are + V-ing) untuk janji temu atau perjalanan yang sudah terjadwal pasti.",
      "Jangan pernah menaruh 'will' tepat setelah when, before, after, until, atau as soon as; gunakan Simple Present."
    ],
    "questions": [
      {
        "id": "q-m28-3b",
        "category": "Tenses Logic",
        "difficulty": "Dasar",
        "question": "Look at those dark clouds! It _____ rain in a few minutes.",
        "options": [
          "is going to",
          "will be",
          "goes to",
          "rained"
        ],
        "correctAnswer": "is going to",
        "explanation": "Prediksi yang didasarkan pada bukti fisik yang terlihat saat ini ('dark clouds') menggunakan 'be going to': 'is going to rain'.",
        "ruleReference": "Modul 20: Be Going To untuk Prediksi Berdasar Bukti",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-m28-1",
        "category": "Tenses Logic",
        "difficulty": "Dasar",
        "question": "The phone is ringing. Wait here, I _____ answer it.",
        "options": [
          "am going to",
          "will",
          "answering",
          "am"
        ],
        "correctAnswer": "will",
        "explanation": "Keputusan spontan yang baru dibuat tepat saat telepon berdering menggunakan 'will + V1': 'I will answer it.'",
        "ruleReference": "Modul 20: Will untuk Keputusan Spontan",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-m28-2",
        "category": "Tenses Logic",
        "difficulty": "Dasar",
        "question": "We have already bought our tickets; we _____ to Semarang at 7 AM tomorrow.",
        "options": [
          "fly",
          "flew",
          "are flying",
          "will flying"
        ],
        "correctAnswer": "are flying",
        "explanation": "Perjalanan yang tiket dan jadwalnya sudah pasti ('already bought our tickets') paling alami memakai Present Continuous ('are flying').",
        "ruleReference": "Modul 20: Present Continuous untuk Jadwal Pasti",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-m28-3",
        "category": "Tenses Logic",
        "difficulty": "Menengah",
        "question": "Choose the sentence that follows the future time clause rule correctly:",
        "options": [
          "We will start the class as soon as the teacher will arrive.",
          "We start the class as soon as the teacher will arrive.",
          "We will start the class as soon as the teacher arriving.",
          "We will start the class as soon as the teacher arrives."
        ],
        "correctAnswer": "We will start the class as soon as the teacher arrives.",
        "explanation": "Setelah 'as soon as', wajib memakai Simple Present ('arrives'), bukan 'will arrive'.",
        "ruleReference": "Modul 20: Aturan Klausa Waktu Masa Depan",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-m28-2b",
        "category": "Tenses Logic",
        "difficulty": "Dasar",
        "question": "Please call me when you _____ at the airport tonight.",
        "options": [
          "will arrive",
          "arrive",
          "arrived",
          "are arrive"
        ],
        "correctAnswer": "arrive",
        "explanation": "Dalam klausa waktu setelah 'when' untuk masa depan, gunakan Simple Present ('arrive'), bukan 'will arrive'.",
        "ruleReference": "Modul 20: When + Simple Present untuk Masa Depan",
        "errorTag": "CLAUSE-ORDER"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m28-2",
        "flawedSentence": "When the guests will arrive tomorrow, we will start the dinner.",
        "flawLocation": "will arrive",
        "correctedSentence": "When the guests arrive tomorrow, we will start the dinner.",
        "linguisticExplanation": "Setelah 'When' pada klausa waktu masa depan, gunakan Simple Present ('arrive'), bukan 'will arrive'.",
        "acceptedVariations": [
          "When the guests arrive tomorrow, we'll start the dinner."
        ],
        "acceptedFixes": [
          "When the guests arrive tomorrow, we'll start the dinner.",
          "When the guests arrive tomorrow, we will start the dinner"
        ],
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "ec-m28-1",
        "flawedSentence": "When the speaker will arrive tomorrow, the host will welcome everyone.",
        "flawLocation": "will arrive",
        "correctedSentence": "When the speaker arrives tomorrow, the host will welcome everyone.",
        "linguisticExplanation": "Di dalam klausa waktu setelah 'When', gunakan Simple Present ('arrives' untuk subjek tunggal 'the speaker'), bukan 'will arrive'.",
        "acceptedVariations": [
          "When the speaker arrives tomorrow, the host will welcome everyone"
        ],
        "acceptedFixes": [
          "When the speaker arrives tomorrow, the host will welcome everyone"
        ],
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "ec-m28-2",
        "flawedSentence": "I will to visit my parents next weekend.",
        "flawLocation": "will to visit",
        "correctedSentence": "I will visit my parents next weekend.",
        "linguisticExplanation": "Setelah 'will', langsung gunakan kata kerja dasar polos tanpa 'to' ('will visit').",
        "acceptedVariations": [
          "I'll visit my parents next weekend.",
          "I am going to visit my parents next weekend."
        ],
        "acceptedFixes": [
          "I'll visit my parents next weekend.",
          "I am going to visit my parents next weekend.",
          "I will visit my parents next weekend"
        ],
        "errorTag": "VERB-PATTERN"
      }
    ]
  },
  {
    "id": "modul-a2-core-verb-patterns-and-clauses",
    "stageNumber": 2,
    "stageName": "Fase 2: Elementary (CEFR A2)",
    "categoryKey": "Sentence Architecture",
    "moduleNumber": 21,
    "title": "Pola Dasar Kata Kerja (like + V-ing, want + to V, can/should) & Kalimat Utuh",
    "subtitle": "Jembatan A2 menuju B1: menyambung dua kata kerja dengan benar serta mencegah kalimat terpotong (fragment) dan run-on dasar",
    "levelBadge": "Fase 2 (A2) · Modul 21",
    "estimatedMinutes": 20,
    "usedInExams": [
      "TOEFL 2026 Build a Sentence",
      "TOEFL 2026 Write an Email",
      "IELTS Writing T2"
    ],
    "prerequisite": "Modul 20 (Waktu Masa Depan (A2): Will, Be Going To & Present Continuous untuk Jadwal)",
    "advancedTerminology": [
      {
        "term": "Gerund vs To-Infinitive Preview",
        "plainLabel": "Pola dasar kata kerja + V-ing vs kata kerja + to + V1",
        "note": "Di level A2 kita kuasai dulu pasangan sehari-hari paling sering (enjoy/finish + V-ing; want/need/plan/decide + to V1) sebelum pendalaman B1 di Modul 24."
      },
      {
        "term": "Fragment & Comma Splice (Run-on)",
        "plainLabel": "Kalimat buntung tanpa kata kerja vs dua kalimat ditempel koma saja",
        "note": "Dua kalimat utuh tidak boleh disambung hanya dengan koma ('I was tired, I went home'); gunakan titik atau kata hubung ('so', 'and', 'but')."
      }
    ],
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat sehari-hari: satu memakai enjoy/like/finish + V-ing, satu memakai want/need/plan + to + V1, dan satu memakai can/should + V1 polos (tanpa 'to') dengan tanda baca kalimat utuh yang rapi.",
      "exampleStarter": "I enjoy cooking dinner on weekends. Next month, I plan to join an English class. We should sleep early so we feel fresh tomorrow.",
      "rubricChecks": [
        "enjoy/finish diikuti V-ing ('enjoy reading'), sedangkan want/need/plan/decide diikuti to + V1 ('want to visit').",
        "can, should, dan must langsung diikuti V1 polos TANPA 'to' ('should study', bukan 'should to study').",
        "Tidak ada kalimat buntung tanpa subjek/kata kerja dan tidak ada dua kalimat lengkap yang hanya dipisahkan koma."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Di bahasa Indonesia, menyambung dua kata kerja terasa bebas: 'Saya suka membaca', 'Saya ingin belajar', 'Kamu harus istirahat'. Dalam bahasa Inggris, kata kerja kedua wajib mengikuti 'aturan pintu masuk' dari kata kerja pertama: ada yang meminta V-ing ('enjoy reading'), ada yang meminta to + V1 ('want to learn'), dan ada yang meminta V1 polos tanpa 'to' ('should rest').\n\nDi akhir Fase 2 (A2) ini, kamu juga akan melatih keterampilan menulis yang paling membedakan tulisan rapi dari tulisan berantakan: memastikan setiap kalimat punya Subjek + Kata Kerja yang utuh (anti-fragment) dan tidak menempelkan dua kalimat lengkap hanya dengan koma (anti-run-on dasar).",
    "coreConceptSummary": "Tiga kelompok pola kata kerja sehari-hari yang wajib dikuasai di A2:\n1. Verb + V-ing: enjoy, finish, mind, keep, avoid ('I enjoy walking in the park', BUKAN 'enjoy to walk'). Kata like/love juga sangat umum diikuti V-ing ('I like cooking').\n2. Verb + to + V1: want, need, plan, decide, hope, would like ('I want to buy a laptop', BUKAN 'want buy').\n3. Modal (can, could, should, must, will) + V1 polos TANPA 'to' ('You should drink more water', BUKAN 'should to drink').\n\nUntuk kalimat utuh: (a) pastikan tidak ada kalimat buntung tanpa subjek atau kata kerja, dan (b) jangan menyambung dua kalimat lengkap hanya dengan koma ('The bus was late, I took a taxi' salah -> pisahkan dengan titik atau tambahkan ', so').",
    "decisionTree": [
      {
        "step": "Langkah 1: Pilih Bentuk Kata Kerja Kedua",
        "question": "Apa kata kerja pertamanya?",
        "branches": [
          {
            "condition": "enjoy, finish, avoid, mind, keep (atau hobi: like/love)",
            "outcome": "Ikuti dengan Verb-ing",
            "rule": "Contoh: She enjoys reading novels. / He finished writing."
          },
          {
            "condition": "want, need, plan, decide, hope, would like",
            "outcome": "Ikuti dengan to + V1",
            "rule": "Contoh: We plan to visit Bali. / I need to rest."
          },
          {
            "condition": "can, could, should, must, will",
            "outcome": "Ikuti dengan V1 polos TANPA 'to'",
            "rule": "Contoh: You should bring an umbrella. (Bukan: should to bring)"
          }
        ]
      },
      {
        "step": "Langkah 2: Cek Batas Dua Kalimat Utuh",
        "question": "Apakah ada dua pasangan [Subjek + Kata Kerja] yang hanya dipisahkan koma?",
        "branches": [
          {
            "condition": "Ya (Comma Splice / Run-on)",
            "outcome": "Pisahkan dengan titik (.) atau tambah koma + and/but/so",
            "rule": "Contoh: It was raining, so we stayed indoors."
          },
          {
            "condition": "Tidak, sudah terhubung dengan kata hubung atau dipisah titik",
            "outcome": "Struktur kalimat sudah utuh dan bersih",
            "rule": "Contoh: Because it was raining, we stayed indoors."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "I wanna grab some coffee, I'm really tired. (salah tanda baca koma)",
      "standard": "I want to buy some coffee because I am really tired.",
      "academicHigh": "Students need to review their notes regularly, so they should schedule short daily sessions.",
      "analysis": "Menguasai pola kata kerja dasar dan batas antarkalimat di A2 langsung menyiapkan kamu untuk pendalaman Gerunds/Infinitives (B1 Modul 25) dan Clause Errors (B2 Modul 37)."
    },
    "canDoChecklist": [
      "Mampu memilih V-ing (setelah enjoy/finish), to + V1 (setelah want/need/plan), dan V1 polos (setelah can/should/must).",
      "Mampu mendeteksi dan melengkapi kalimat buntung (fragment) yang kehilangan subjek atau kata kerja.",
      "Mampu memperbaiki dua kalimat utuh yang hanya ditempel koma memakai titik atau kata hubung and/but/so/because."
    ],
    "pocketAxioms": [
      "enjoy/finish + V-ing | want/need/plan/decide + to V1 | can/should/must + V1 polos (tanpa 'to').",
      "Kalimat utuh wajib punya Subjek + Kata Kerja utama; 'Because it rained.' saja adalah kalimat buntung (fragment).",
      "Jangan tempel dua kalimat utuh hanya dengan koma; pakai titik (.) atau tambahkan ', so / , but / , and'."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Tiga Pola Kata Kerja Inti: V-ing vs To + V1 vs V1 Polos",
        "explanation": "Hafalkan tiga keluarga yang paling sering dipakai dalam percakapan dan tulisan harian: (1) enjoy, finish, mind, avoid selalu meminta V-ing; (2) want, need, plan, decide, hope meminta to + V1; (3) modal seperti can, should, must selalu meminta V1 polos tanpa 'to'.",
        "formula": "enjoy/finish + V-ing | want/need/plan + to + V1 | can/should/must + V1",
        "examples": [
          {
            "sentence": "I enjoy walking in the city park every Sunday.",
            "translation": "Saya menikmati berjalan kaki di taman kota setiap Minggu.",
            "note": "enjoy + walking (bukan 'enjoy to walk')."
          },
          {
            "sentence": "We decided to take the early train to Bandung.",
            "translation": "Kami memutuskan untuk naik kereta pagi ke Bandung.",
            "note": "decided + to take."
          },
          {
            "sentence": "You should check your email before the class starts.",
            "translation": "Kamu sebaiknya memeriksa emailmu sebelum kelas dimulai.",
            "note": "should + check (tanpa 'to')."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "She wants buy a new laptop and must to save money.",
          "correctSentence": "She wants to buy a new laptop and must save money.",
          "linguisticReason": "'Want' wajib diikuti 'to + V1' ('wants to buy'), sedangkan 'must' tidak boleh diikuti 'to' ('must save')."
        }
      },
      {
        "stepNumber": "02",
        "title": "Anti-Fragment: Jangan Biarkan Kalimat Buntung",
        "explanation": "Kalimat buntung (fragment) terjadi saat tulisan berakhir dengan titik padahal belum lengkap: misalnya tidak punya kata kerja utama ('The cafe near my office.') atau hanya berupa anak kalimat 'Because...' tanpa induk kalimat ('Because the traffic was bad.'). Selalu pastikan ada Subjek + Kata Kerja utama yang selesai maknanya.",
        "formula": "Kalimat Utuh = Subjek + Kata Kerja Utama (induk kalimat lengkap)",
        "examples": [
          {
            "sentence": "Because the traffic was heavy, I arrived ten minutes late.",
            "translation": "Karena lalu lintas padat, saya tiba sepuluh menit terlambat.",
            "note": "Anak kalimat 'Because...' wajib disambung ke induk kalimat."
          },
          {
            "sentence": "The small bakery near my campus sells fresh bread.",
            "translation": "Toko roti kecil dekat kampus saya menjual roti segar.",
            "note": "Lengkap dengan subjek dan kata kerja utama 'sells'."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Because I forgot my umbrella at home.",
          "correctSentence": "I got wet because I forgot my umbrella at home.",
          "linguisticReason": "'Because I forgot my umbrella at home.' belum selesai maknanya; tambahkan induk kalimat ('I got wet...') agar utuh."
        }
      },
      {
        "stepNumber": "03",
        "title": "Anti-Run-on Dasar: Memisahkan Dua Kalimat Utuh dengan Benar",
        "explanation": "Kesalahan run-on (atau comma splice) terjadi ketika dua kalimat lengkap ditempel begitu saja tanpa tanda baca atau hanya dipisah koma ('The coffee was cold, I asked for a new cup.'). Cara memperbaikinya di A2 sangat mudah: (1) ganti koma dengan titik, atau (2) tambahkan kata penghubung yang cocok setelah koma (and, but, so), atau gunakan 'because'.",
        "formula": "Kalimat 1. Kalimat 2. | ATAU: Kalimat 1, and/but/so + Kalimat 2.",
        "examples": [
          {
            "sentence": "The coffee was cold, so I asked for a hot cup.",
            "translation": "Kopinya dingin, jadi saya meminta cangkir yang panas.",
            "note": "Koma + 'so' menyambung dua kalimat utuh dengan sah."
          },
          {
            "sentence": "The library closes at eight. We need to leave soon.",
            "translation": "Perpustakaan tutup pukul delapan. Kita harus segera pulang.",
            "note": "Dipisah dengan titik menjadi dua kalimat bersih."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "My laptop battery died, I could not finish the email.",
          "correctSentence": "My laptop battery died, so I could not finish the email.",
          "linguisticReason": "Dua kalimat utuh tidak boleh disambung hanya dengan koma. Tambahkan 'so' setelah koma atau pisahkan dengan titik."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Ketepatan pola kata kerja (V-ing vs to-V1 vs modal + V1) dan ketiadaan fragment/run-on dinilai langsung pada kriteria Grammatical Range and Accuracy di IELTS Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Write an Email dan Build a Sentence, skala 1.0-6.0) secara rutin menguji pola kata kerja inti dan kelengkapan klausa.",
      "scoringImpact": "Membangun kebiasaan kalimat utuh dan pola kata kerja yang benar di A2 membuat transisi menuju B1 dan B2 jauh lebih mulus."
    },
    "goldenRules": [
      "Gunakan V-ing setelah enjoy/finish/avoid, to + V1 setelah want/need/plan/decide, dan V1 polos tanpa 'to' setelah can/should/must.",
      "Pastikan setiap kalimat memiliki induk kalimat lengkap (Subjek + Kata Kerja utama), jangan biarkan 'Because...' berdiri sendiri.",
      "Jangan menyambung dua kalimat lengkap hanya dengan koma; gunakan titik atau koma + and/but/so."
    ],
    "questions": [
      {
        "id": "q-ma2vp-1",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "My brother really enjoys _____ photos at the city park on weekends.",
        "options": [
          "to take",
          "take",
          "taking",
          "taken"
        ],
        "correctAnswer": "taking",
        "explanation": "Kata kerja 'enjoy' selalu diikuti bentuk V-ing ('enjoys taking'), bukan 'to take'.",
        "ruleReference": "Modul 21: Pola Enjoy + V-ing",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-ma2vp-2",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "You should _____ plenty of water when walking in hot weather.",
        "options": [
          "drink",
          "to drink",
          "drinking",
          "drank"
        ],
        "correctAnswer": "drink",
        "explanation": "Setelah kata bantu modal 'should', wajib memakai kata kerja dasar polos (V1) tanpa 'to': 'should drink'.",
        "ruleReference": "Modul 21: Modal Should + V1 Polos",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-ma2vp-3",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "We plan _____ our grandparents in Solo next month.",
        "options": [
          "visit",
          "to visit",
          "visiting",
          "visited"
        ],
        "correctAnswer": "to visit",
        "explanation": "Kata kerja 'plan' selalu diikuti 'to + V1': 'plan to visit'.",
        "ruleReference": "Modul 21: Pola Plan + To-V1",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-ma2vp-4",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Which option is a complete, properly punctuated sentence (not a fragment or comma splice)?",
        "options": [
          "Because the morning train was delayed by rain.",
          "The morning train was delayed, I arrived late at the office.",
          "The morning train delayed by heavy rain yesterday.",
          "The morning train was delayed, so I arrived late at the office."
        ],
        "correctAnswer": "The morning train was delayed, so I arrived late at the office.",
        "explanation": "Pilihan D menyambung dua kalimat utuh dengan benar memakai ', so'. Pilihan A dan C adalah fragment, sedangkan pilihan B adalah comma splice.",
        "ruleReference": "Modul 21: Anti-Fragment & Anti-Run-on Dasar",
        "errorTag": "FRAGMENT-RUNON"
      },
      {
        "id": "q-ma2vp-5",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "Identify the sentence FRAGMENT (incomplete sentence):",
        "options": [
          "Although she studied hard for the Friday quiz.",
          "She studied hard for the Friday quiz.",
          "She was tired, but she finished the quiz.",
          "Please check your answers before you leave."
        ],
        "correctAnswer": "Although she studied hard for the Friday quiz.",
        "explanation": "Kalimat yang diawali 'Although...' adalah anak kalimat yang tidak boleh berdiri sendiri tanpa induk kalimat.",
        "ruleReference": "Modul 21: Mengenali Kalimat Fragment",
        "errorTag": "FRAGMENT-RUNON"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-ma2vp-1",
        "flawedSentence": "I enjoy to read short stories before sleep.",
        "flawLocation": "to read",
        "correctedSentence": "I enjoy reading short stories before sleep.",
        "linguisticExplanation": "Kata kerja 'enjoy' selalu diikuti V-ing ('reading'), bukan 'to read'.",
        "acceptedVariations": [
          "I enjoy reading short stories before sleep"
        ],
        "acceptedFixes": [
          "I enjoy reading short stories before sleep"
        ],
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "ec-ma2vp-2",
        "flawedSentence": "You must to bring your ID card to the bank.",
        "flawLocation": "must to bring",
        "correctedSentence": "You must bring your ID card to the bank.",
        "linguisticExplanation": "Setelah modal 'must', langsung pakai V1 polos tanpa 'to' ('must bring').",
        "acceptedVariations": [
          "You must bring your ID card to the bank"
        ],
        "acceptedFixes": [
          "You must bring your ID card to the bank"
        ],
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "ec-ma2vp-3",
        "flawedSentence": "It was raining hard, we decided to stay at the cafe.",
        "flawLocation": "hard, we",
        "correctedSentence": "It was raining hard, so we decided to stay at the cafe.",
        "linguisticExplanation": "Jangan menempelkan dua kalimat lengkap hanya dengan koma. Tambahkan ', so' atau pisahkan dengan titik.",
        "acceptedVariations": [
          "It was raining hard. We decided to stay at the cafe.",
          "Because it was raining hard, we decided to stay at the cafe."
        ],
        "acceptedFixes": [
          "It was raining hard. We decided to stay at the cafe.",
          "Because it was raining hard, we decided to stay at the cafe.",
          "It was raining hard, so we decided to stay at the cafe"
        ],
        "errorTag": "FRAGMENT-RUNON"
      }
    ]
  },
  {
    "id": "modul-a2-spelling-word-formation",
    "stageNumber": 2,
    "stageName": "Fase 2: Elementary (CEFR A2)",
    "categoryKey": "Word Classes",
    "moduleNumber": 22,
    "title": "Ejaan, Bentuk Jamak & Word Formation Dasar (Prefix/Suffix Inti)",
    "subtitle": "Aturan ejaan infleksi (-s/-es, -ed, -ing, doubling & -y ke -ies), akhiran pembentuk kelas kata, dan strategi slot kelas kata untuk TOEFL 2026 Complete the Words",
    "levelBadge": "Fase 2 (A2) · Modul 22",
    "estimatedMinutes": 20,
    "usedInExams": [
      "TOEFL 2026 Complete the Words",
      "IELTS Listening",
      "IELTS Writing T1-T2"
    ],
    "prerequisite": "Modul 21 (Pola Dasar Kata Kerja (like + V-ing, want + to V, can/should) & Kalimat Utuh)",
    "advancedTerminology": [
      {
        "term": "Inflectional Spelling Rules",
        "plainLabel": "Aturan ejaan saat menambah -s/-es, -ed, dan -ing",
        "note": "Mencakup perubahan konsonan + y menjadi -ies/-ied (study -> studies/studied), penggandaan konsonan akhir (plan -> planned/planning), dan pembuangan huruf -e bisu (make -> making)."
      },
      {
        "term": "Derivational Affixes (Prefix & Suffix)",
        "plainLabel": "Awalan pengubah makna (un-, re-, dis-) dan akhiran pengubah kelas kata (-tion, -ment, -al, -ly)",
        "note": "Mengenali akhiran membantu kamu menebak bentuk kata yang tepat pada slot bacaan TOEFL 2026 Complete the Words dan menyunting tulisan IELTS."
      }
    ],
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat pendek memakai minimal 3 bentuk kata berimbuhan dengan ejaan tepat: satu kata berakhiran -ies/-ied atau konsonan ganda (-ed/-ing, mis. \"planned\", \"studies\"), satu kata benda berakhiran -tion/-ment (\"information\", \"improvement\"), dan satu pasangan kata sifat/keterangan (-al/-ful/-ly).",
      "exampleStarter": "My sister studies carefully and planned her weekly schedule early. This simple improvement makes the daily routine more helpful. The team quickly solved an unexpected problem.",
      "rubricChecks": [
        "Ejaan perubahan -y -> -ies/-ied (\"studies\", \"tried\") atau penggandaan konsonan (\"planned\", \"stopping\") ditulis tanpa salah huruf.",
        "Akhiran kelas kata cocok dengan posisinya (Noun -tion/-ment setelah a/the; Adjective -al/-ful sebelum Noun; Adverb -ly menerangkan Verb).",
        "Kalimat tetap utuh dan selaras antara subjek dan kata kerjanya."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Salah satu penyebab terbesar poin hilang di IELTS Listening, IELTS Writing, dan format baru TOEFL iBT 2026 (Complete the Words) sebenarnya bukan kurang paham ide, melainkan salah satu huruf pada ujung kata: menulis \"studys\", \"planed\", \"develope\", atau keliru menaruh kata benda di tempat yang butuh kata sifat.\n\nDi penutup Fase 2 (A2) ini, kamu akan menguasai tiga kunci ejaan dan pembentukan kata yang langsung terpakai setiap hari: aturan ejaan akhiran (-s/-es, -ed, -ing), peta akhiran pembentuk kelas kata (Noun, Adjective, Adverb, Verb), serta strategi membaca slot kalimat untuk menebak akhiran kata secara tepat.",
    "coreConceptSummary": "Tiga aturan ejaan infleksi paling sering diuji: (1) huruf konsonan + y berubah menjadi -ies / -ied (\"study -> studies, studied\", \"city -> cities\"), tetapi vokal + y tetap (\"play -> plays, played\"); (2) kata satu suku kata berpola Konsonan-Vokal-Konsonan (CVC) menggandakan huruf akhirnya sebelum -ed/-ing (\"plan -> planned, planning\", \"stop -> stopped\"); (3) kata berakhiran -e bisu membuang -e sebelum -ing (\"write -> writing\", \"make -> making\").\n\nKenali pula keluarga akhiran kelas kata: Noun (-tion, -ment, -ity, -ness), Adjective (-al, -able, -ful, -ive, -ous), Adverb (-ly), dan Verb (-ize, -ify, -ate), ditambah awalan umum (un-, in-/im-, dis-, re-). Gunakan posisi kata di kalimat (slot setelah a/the, sebelum Noun, atau setelah Subject) untuk mengunci akhiran yang tepat pada TOEFL 2026 Complete the Words dan proofreading IELTS.",
    "decisionTree": [
      {
        "step": "Langkah 1: Cek Aturan Ejaan Ujung Kata (-s, -ed, -ing)",
        "question": "Berakhiran huruf apakah kata dasarnya sebelum ditambah akhiran?",
        "branches": [
          {
            "condition": "Konsonan + y (study, city, try, carry)",
            "outcome": "Ubah y -> i sebelum -es/-ed (studies, cities, tried); tetap y sebelum -ing (studying)",
            "rule": "Bandingkan dengan vokal + y: play -> plays, played (tidak berubah)."
          },
          {
            "condition": "Berakhiran -e bisu (make, write, decide)",
            "outcome": "Buang -e sebelum -ing (making, writing); cukup tambah -d untuk lampau (decided)",
            "rule": "Contoh salah yang sering muncul: \"writeing\" -> wajib \"writing\"."
          },
          {
            "condition": "Pola pendek 1 suku kata CVC (stop, plan, run, drop)",
            "outcome": "Gandakan konsonan akhir sebelum -ed/-ing (stopped, planned, running)",
            "rule": "Jangan menggandakan w, x, y (fix -> fixed, show -> showed)."
          }
        ]
      },
      {
        "step": "Langkah 2: Kunci Kelas Kata dari Slot Kalimat",
        "question": "Kata yang hilang berdiri di posisi mana di dalam kalimat?",
        "branches": [
          {
            "condition": "Setelah a / an / the / possessive (my, their) + [___]",
            "outcome": "Slot Noun -> uji akhiran -tion, -ment, -ity, -ness",
            "rule": "Contoh: \"a clear improve[ment]\", \"the final deci[sion]\"."
          },
          {
            "condition": "Di antara a/the dan Noun (a [___] solution)",
            "outcome": "Slot Adjective -> uji akhiran -al, -able, -ful, -ive",
            "rule": "Contoh: \"a practic[al] method\", \"a help[ful] guide\"."
          },
          {
            "condition": "Menerangkan cara kerja Verb atau menguatkan Adjective",
            "outcome": "Slot Adverb -> uji akhiran -ly",
            "rule": "Contoh: \"grew rapid[ly]\", \"high[ly] effective\"."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "We made a quick plan and fixed the problem fast.",
      "standard": "The team planned a practical improvement and solved the issue quickly.",
      "academicHigh": "Careful planning led to measurable improvements in regional transit reliability.",
      "analysis": "Mengubah satu akar kata lintas kelas kata (plan -> planned -> planning; improve -> improvement; reliable -> reliability) memperkaya kosakata tanpa harus menghafal kata yang sama sekali baru."
    },
    "canDoChecklist": [
      "Mampu mengeja bentuk jamak dan infleksi -s/-es, -ed, -ing (termasuk -y -> -ies/-ied, silent -e, dan consonant doubling) tanpa salah ketik.",
      "Mampu mengenali kelas kata (Noun, Adjective, Adverb, Verb) dari akhiran produktif dan awalan umum.",
      "Mampu menentukan kelas kata yang dibutuhkan pada celah kalimat TOEFL 2026 Complete the Words dan menyunting ejaan IELTS."
    ],
    "pocketAxioms": [
      "Konsonan + y -> ies / ied (cities, studied), tetapi -ing tetap mempertahankan y (studying).",
      "CVC pendek gandakan konsonan akhir (planned, stopped, running); buang -e bisu sebelum -ing (making, writing).",
      "Slot menentukan akhiran: [the + ___] = Noun (-tion/-ment); [a + ___ + Noun] = Adjective (-al/-ful/-able); [Verb + ___] = Adverb (-ly)."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Aturan Ejaan Infleksi (-s/-es, -ed, -ing, Penggandaan Konsonan & -y -> -ies)",
        "explanation": "Empat pola ejaan ini menyelesaikan sebagian besar salah tulis di IELTS Listening/Writing dan TOEFL: (1) tambah -es setelah bunyi desis -s, -sh, -ch, -x, -z (boxes, watches, classes); (2) jika kata berakhir konsonan + y, ganti y menjadi i lalu tambah -es atau -ed (country -> countries, study -> studied), tetapi tetap pakai y sebelum -ing (studying); (3) buang huruf -e bisu sebelum -ing (decide -> deciding, write -> writing); dan (4) gandakan huruf konsonan terakhir pada kata pendek berpola konsonan-vokal-konsonan sebelum -ed/-ing (plan -> planned, stop -> stopping, begin -> beginning).",
        "formula": "Konsonan+y -> -ies/-ied | Silent -e -> buang -e + -ing | CVC Pendek -> Double Konsonan + -ed/-ing",
        "examples": [
          {
            "sentence": "Several coastal cities planned new drainage routes while engineers were studying rainfall records.",
            "translation": "Beberapa kota pesisir merencanakan jalur drainase baru sementara para insinyur sedang mempelajari catatan curah hujan.",
            "note": "city -> cities (-y -> -ies); plan -> planned (dobel n); study -> studying (y tetap).",
            "isCorrect": true
          },
          {
            "sentence": "She stopped writing when the library bell rang three times.",
            "translation": "Dia berhenti menulis ketika bel perpustakaan berbunyi tiga kali.",
            "note": "stop -> stopped (dobel p); write -> writing (buang -e).",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The team planed two trips to different countrys while writeing the guide.",
          "correctSentence": "The team planned two trips to different countries while writing the guide.",
          "linguisticReason": "\"Plan\" (CVC pendek) menggandakan n -> \"planned\"; \"country\" (konsonan+y) -> \"countries\"; \"write\" (silent -e) -> \"writing\"."
        }
      },
      {
        "stepNumber": "02",
        "title": "Akhiran Kelas Kata Produktif (-tion/-ment, -al/-able/-ful, -ly, -ize/-ify)",
        "explanation": "Satu kata dasar bahasa Inggris bisa berubah menjadi satu keluarga kata lengkap hanya dengan mengganti akhiran (suffix) dan awalan (prefix). Hafalkan empat kelompok akhiran paling produktif: Noun (-tion/-sion, -ment, -ity, -ness, -er/-or), Adjective (-al, -able/-ible, -ful, -less, -ive, -ous), Adverb (-ly), dan Verb (-ize/-ise, -ify, -ate). Tambahkan pula empat awalan paling sering dipakai untuk makna kebalikan atau pengulangan: un- (unfair), in-/im- (incorrect, impossible), dis- (disagree), dan re- (rewrite, rebuild).",
        "formula": "Noun: -tion / -ment / -ity / -ness | Adj: -al / -able / -ful / -ive | Adv: -ly | Verb: -ize / -ify / -ate",
        "examples": [
          {
            "sentence": "educate (Verb) -> education (Noun) -> educational (Adjective) -> educationally (Adverb)",
            "translation": "mendidik -> pendidikan -> bersifat pendidikan -> secara pendidikan",
            "note": "Akhiran langsung menandai peran kata di dalam kalimat.",
            "isCorrect": true
          },
          {
            "sentence": "We need a reliable system to simplify daily data entry and improve accuracy.",
            "translation": "Kita membutuhkan sistem yang andal untuk menyederhanakan input data harian dan meningkatkan akurasi.",
            "note": "reliable (-able = Adjective), simplify (-ify = Verb), accuracy (-cy = Noun).",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Mengira semua kata berakhiran -ly pasti Adverb. Beberapa kata seperti \"friendly\", \"daily\", dan \"costly\" adalah Adjective (\"a friendly teacher\", \"a daily habit\")."
      },
      {
        "stepNumber": "03",
        "title": "Strategi Mengenali Slot Kelas Kata untuk TOEFL 2026 Complete the Words & Proofreading IELTS",
        "explanation": "Pada format baru TOEFL iBT 2026 Complete the Words (C-Test), separuh huruf belakang dari beberapa kata dihapus di dalam paragraf. Rahasia menjawabnya cepat dan tepat adalah membaca kata SEBELUM dan SESUDAH celah untuk mengunci slot kelas katanya dulu, baru melengkapi akhiran dan bentuk tunggal/jamaknya. Cara yang sama juga dipakai saat proofreading 2 menit terakhir di IELTS Writing agar kamu tidak menulis \"an improve\" (seharusnya \"an improvement\") atau \"works effective\" (seharusnya \"works effectively\").",
        "formula": "[a/the + Adj + ___] = Noun | [a/the + ___ + Noun] = Adj | [Subject + ___] = Verb (cek -s/-ed) | [Verb + ___] = Adverb (-ly)",
        "examples": [
          {
            "sentence": "The new subway line brought a clear im[provement] in commuter punctuality.",
            "translation": "Jalur kereta bawah tanah baru itu membawa peningkatan nyata pada ketepatan waktu penumpang.",
            "note": "Setelah \"a clear ___\", slotnya pasti Noun tunggal -> \"improvement\" (bukan \"improve\").",
            "isCorrect": true
          },
          {
            "sentence": "Local clinics now store patient files digi[tally] to save space.",
            "translation": "Klinik lokal kini menyimpan berkas pasien secara digital untuk menghemat ruang.",
            "note": "Menerangkan cara \"store patient files\" -> slot Adverb -> \"digitally\".",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The new policy created a significance reduce in plastic waste.",
          "correctSentence": "The new policy created a significant reduction in plastic waste.",
          "linguisticReason": "Sebelum kata benda kita butuh Adjective (\"significant\", bukan Noun \"significance\"), dan di posisi benda utama setelah \"a\" kita butuh Noun (\"reduction\", bukan Verb \"reduce\")."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Akurasi ejaan (-ies, -ed, consonant doubling) langsung menentukan apakah jawaban IELTS Listening dinyatakan benar, sekaligus menjaga skor Lexical Resource di IELTS Writing.",
      "toeflApplication": "TOEFL iBT 2026 Complete the Words (C-Test) dan Write an Email (skala 1.0-6.0) secara langsung menguji ketepatan akhiran kelas kata (-tion, -al, -ly) serta ejaan infleksi (-s, -ed, -ing).",
      "scoringImpact": "Mengamankan poin mudah yang sering hilang hanya karena salah satu huruf ejaan atau salah bentuk kelas kata."
    },
    "goldenRules": [
      "Ubah konsonan + y menjadi -ies / -ied (cities, studied), tetapi pertahankan y pada -ing (studying).",
      "Gandakan konsonan akhir pada kata pendek CVC sebelum -ed/-ing (planned, stopped) dan buang -e bisu sebelum -ing (making, writing).",
      "Selalu baca kata sebelum dan sesudah celah kalimat untuk memastikan slotnya membutuhkan Noun, Verb, Adjective, atau Adverb."
    ],
    "questions": [
      {
        "id": "q-ma2wf-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Pilih pasangan ejaan yang 100% benar untuk bentuk jamak dari \"city\" dan bentuk lampau dari \"plan\":",
        "options": [
          "citys / planed",
          "cities / planed",
          "cities / planned",
          "cityes / planned"
        ],
        "correctAnswer": "cities / planned",
        "explanation": "\"City\" berakhir konsonan + y sehingga berubah menjadi \"cities\"; \"plan\" berpola CVC pendek sehingga menggandakan huruf n menjadi \"planned\".",
        "ruleReference": "Modul 22: Aturan Ejaan -ies dan Penggandaan Konsonan",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-ma2wf-2",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Lengkapi slot kata benda berikut: \"The city announced a major _____ in bus reliability this year.\"",
        "options": [
          "improve",
          "improvement",
          "improvingly",
          "improved"
        ],
        "correctAnswer": "improvement",
        "explanation": "Posisi setelah \"a major ___\" adalah slot Noun (kata benda), sehingga akhiran yang tepat adalah \"-ment\" -> \"improvement\".",
        "ruleReference": "Modul 22: Akhiran Noun (-ment/-tion) pada Slot Kalimat",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-ma2wf-3",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Lengkapi slot kata sifat berikut: \"Solar panels offer a _____ way for rural schools to cut power bills.\"",
        "options": [
          "practical",
          "practically",
          "practice",
          "practicality"
        ],
        "correctAnswer": "practical",
        "explanation": "Posisi di antara artikel \"a\" dan kata benda \"way\" adalah slot Adjective, sehingga bentuk yang tepat adalah \"practical\" (-al).",
        "ruleReference": "Modul 22: Akhiran Adjective (-al/-able/-ful)",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-ma2wf-4",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Pilih bentuk kata yang tepat untuk melengkapi: \"After the update, the booking portal loaded much more _____.\"",
        "options": [
          "quick",
          "quickness",
          "quicken",
          "quickly"
        ],
        "correctAnswer": "quickly",
        "explanation": "Kata tersebut menerangkan cara kerja kata kerja \"loaded\", sehingga membutuhkan Adverb berakhiran -ly: \"quickly\".",
        "ruleReference": "Modul 22: Akhiran Adverb (-ly)",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-ma2wf-5",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Dalam kalimat \"Two regional _____ stopped _____ paper tickets last month\", pasangan ejaan yang tepat adalah:",
        "options": [
          "libraries / issuing",
          "librarys / issueing",
          "libraries / issueing",
          "libraryes / issuing"
        ],
        "correctAnswer": "libraries / issuing",
        "explanation": "\"Library\" (konsonan + y) menjadi \"libraries\"; \"issue\" membuang -e bisu sebelum -ing menjadi \"issuing\".",
        "ruleReference": "Modul 22: Ejaan Jamak -ies dan Silent -e + -ing",
        "errorTag": "ARTICLE-PLURAL"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-ma2wf-1",
        "flawedSentence": "Many coastal citys planed better public shelters last year.",
        "flawLocation": "citys planed",
        "correctedSentence": "Many coastal cities planned better public shelters last year.",
        "linguisticExplanation": "\"City\" (konsonan + y) berubah menjadi \"cities\", dan \"plan\" (CVC pendek) menggandakan n menjadi \"planned\".",
        "acceptedVariations": [],
        "acceptedFixes": [
          "Many coastal cities planned better public shelters last year"
        ],
        "errorTag": "WORD-FORM"
      },
      {
        "id": "ec-ma2wf-2",
        "flawedSentence": "The workshop gave us a very help guide for writing emails.",
        "flawLocation": "help guide",
        "correctedSentence": "The workshop gave us a very helpful guide for writing emails.",
        "linguisticExplanation": "Di antara \"very\" dan kata benda \"guide\", kita membutuhkan Adjective (\"helpful\"), bukan kata dasar \"help\".",
        "acceptedVariations": [],
        "acceptedFixes": [
          "The workshop gave us a very helpful guide for writing emails"
        ],
        "errorTag": "WORD-FORM"
      },
      {
        "id": "ec-ma2wf-3",
        "flawedSentence": "She is still writeing her application to simplify the enroll process.",
        "flawLocation": "writeing ... enroll",
        "correctedSentence": "She is still writing her application to simplify the enrollment process.",
        "linguisticExplanation": "Buang huruf -e bisu pada \"write\" sebelum -ing (\"writing\"), dan ubah \"enroll\" menjadi bentuk kata benda penjelas \"enrollment\" (atau \"enrolment\").",
        "acceptedVariations": [
          "She is still writing her application to simplify the enrolment process."
        ],
        "acceptedFixes": [
          "She is still writing her application to simplify the enrollment process",
          "She is still writing her application to simplify the enrolment process"
        ],
        "errorTag": "WORD-FORM"
      }
    ]
  },
  {
    "id": "modul-12-stative-vs-dynamic-verbs",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 23,
    "title": "Stative, Dynamic & Linking Verbs (Kognisi, Persepsi & Subject Complements)",
    "subtitle": "Verba keadaan (stative) vs aksi (dynamic), dual-meaning verbs, linking verbs (be/seem/appear/remain/become/prove), dan aturan sensory verbs + Adjective",
    "levelBadge": "Fase 3 (B1) · Modul 23",
    "estimatedMinutes": 25,
    "usedInExams": [
      "IELTS Writing T1-T2",
      "IELTS Speaking P2-P3",
      "TOEFL 2026 Academic Discussion"
    ],
    "prerequisite": "Modul 22 (Ejaan, Bentuk Jamak & Word Formation Dasar (Prefix/Suffix Inti))",
    "contentRevision": 2,
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat level B1: (1) satu memakai kata kerja keadaan (know, contain, consist of, understand) tanpa -ing, (2) satu memakai dual-meaning verb dalam bentuk -ing aksi aktif (\"is thinking about\", \"is tasting\"), dan (3) satu memakai linking/sensory verb (remain, seem, feel, sound) diikuti kata sifat (Adjective), bukan adverb -ly.",
      "exampleStarter": "This course consists of five practical modules. Right now, our team is thinking about a cleaner schedule. Even under pressure, the revised proposal sounds realistic and remains stable.",
      "rubricChecks": [
        "Kata kerja keadaan murni (understand, know, contain, consist of) memakai Simple Tense, bukan Continuous (-ing).",
        "Jika memakai kata kerja makna ganda dalam -ing (\"is thinking about\", \"is having lunch\"), maknanya jelas berupa aksi aktif.",
        "Setelah linking/sensory verbs (remain, seem, appear, feel, sound, taste), pelengkapnya berupa kata sifat (\"smooth\", \"realistic\"), bukan adverb \"-ly\"."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Bayangkan perbedaan antara rekaman video yang menangkap orang berlari dan potret tenang yang menggambarkan kondisi atau sifat sesuatu. Di level B1, dua keluarga kata kerja keadaan berjalan beriringan: Stative Verbs (kognisi, kepemilikan, relasi yang menolak bentuk -ing) dan Linking Verbs (kata kerja penghubung seperti be, seem, appear, remain, become, prove, feel, sound, taste yang menghubungkan subjek langsung dengan kata sifatnya).\n\nDalam satu modul terpadu ini, kamu akan menguasai batas tegas Stative vs Dynamic, pergeseran makna Dual-Meaning Verbs, Linking Verbs akademik, serta aturan emas Sensory Verbs + Adjective (bukan adverb -ly seperti \"feels smoothly\").",
    "coreConceptSummary": "Stative Verbs (verba keadaan: kognisi know/understand, emosi prefer, relasi own/contain/consist of) merekam kondisi utuh sehingga menolak bentuk Continuous (-ing: \"I do not understand\", bukan \"I am not understanding\"; \"consist of\" selalu aktif dan Simple). Dual-Meaning Verbs (think, have, taste, see) bersifat statif untuk opini/kepemilikan (\"She has a laptop\"), tetapi menjadi dinamis saat menyatakan proses aktif (\"is thinking about\", \"is having doubts\").\n\nLinking Verbs (be, seem, appear, remain, become, prove, grow, turn) dan Sensory Verbs (feel, smell, taste, sound, look) menghubungkan subjek dengan Subject Complement berupa ADJECTIVE, BUKAN Adverb berakhiran -ly (\"market indicators remain stable\", \"the fabric feels smooth\", \"the solution sounds realistic\"). Uji cepat: ganti kata kerjanya dengan \"is / was\"; jika tetap masuk akal, wajib diikuti Adjective.",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Verba Keadaan (Stative: Kognisi, Kepemilikan, Relasi & \"Consist of\") vs Aksi (Dynamic)",
        "explanation": "Tidak semua kata kerja menggambarkan aksi fisik berproses. Stative Verbs menyatakan status dalam empat kelompok utama: kognisi (know, understand, believe, realize), emosi/preferensi (love, prefer, appreciate), kepemilikan dan komposisi (own, belong to, contain, consist of, comprise), serta persepsi sensoris (smell, taste, sound, look). Karena menyatakan keadaan utuh, gunakan Simple Tense dan hindari -ing. Khusus \"consist of\", verba ini SELALU aktif dan Simple (jangan tulis \"is consisting of\" atau \"is consisted of\"; gunakan \"is composed of\" bila butuh bentuk pasif).",
        "formula": "Stative Verbs -> Simple Tenses (DILARANG -ing) | consist of = SELALU Aktif & Simple",
        "examples": [
          {
            "sentence": "The pharmaceutical dossier contains all relevant clinical trial documentation.",
            "translation": "Berkas farmasi tersebut memuat seluruh dokumentasi uji klinis yang relevan.",
            "note": "contains = Stative Relasi/Komposisi (bukan is containing).",
            "isCorrect": true
          },
          {
            "sentence": "Economists understand the underlying mechanisms of monetary inflation.",
            "translation": "Para ekonom memahami mekanisme mendasar dari inflasi moneter.",
            "note": "understand = Stative Kognisi (bukan are understanding).",
            "isCorrect": true
          },
          {
            "sentence": "The experimental cohort consists of forty adult volunteers.",
            "translation": "Kelompok eksperimen tersebut terdiri dari empat puluh sukarelawan dewasa.",
            "note": "consists of = selalu aktif dan Simple Present (bukan is consisting of atau is consisted of).",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "I am not understanding what the author is implying in this paragraph.",
          "correctSentence": "I do not understand what the author is implying in this paragraph.",
          "linguisticReason": "Understand adalah verba kognisi statif; pemahaman adalah kondisi mental yang tercapai, bukan aksi fisik berproses, sehingga wajib memakai Simple Present (do not understand)."
        },
        "commonPitfall": "Menulis 'is consisted of' karena menerjemahkan 'terdiri dari' secara harfiah sebagai bentuk pasif. Gunakan 'consists of' (aktif) atau 'is composed of' (pasif)."
      },
      {
        "stepNumber": "02",
        "title": "Dual-Meaning Verbs: Pergeseran Makna pada Bentuk Progresif",
        "explanation": "Sejumlah kata kerja memiliki peran ganda (Dual-Meaning Verbs) yang perilakunya bergantung pada makna dalam konteks. Kata 'think' bersifat statif saat berarti 'berpendapat', tetapi menjadi dinamis saat berarti 'sedang memikirkan/mempertimbangkan'. Kata 'have' bersifat statif saat menyatakan kepemilikan ('owns a clinic'), tetapi sah berbentuk Continuous (-ing) saat menyatakan pengalaman, proses, atau aktivitas yang sedang berlangsung seperti 'having lunch', 'having difficulty', atau 'having doubts'.",
        "formula": "Opini / Kepemilikan -> Simple Tense | Proses Mental / Pengalaman / Aktivitas -> Continuous (-ing)",
        "examples": [
          {
            "sentence": "The committee thinks that the proposed timeline is unrealistic.",
            "translation": "Komite berpendapat bahwa batas waktu yang diusulkan tidak realistis.",
            "note": "thinks = opini statif (Simple Present).",
            "isCorrect": true
          },
          {
            "sentence": "The engineering team is currently thinking about renewable storage alternatives.",
            "translation": "Tim teknik saat ini sedang memikirkan alternatif penyimpanan energi terbarukan.",
            "note": "is thinking about = proses mental dinamis yang sedang berlangsung.",
            "isCorrect": true
          },
          {
            "sentence": "The lead investigator is having severe doubts about the statistical validity.",
            "translation": "Peneliti utama sedang mengalami keraguan serius terhadap validitas statistik tersebut.",
            "note": "is having doubts = pengalaman/pergumulan mental yang sedang berlangsung (makna dinamis, bukan kepemilikan benda).",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Menggunakan bentuk -ing pada 'have' saat maknanya murni kepemilikan benda ('She is having a new laptop' tidak baku; gunakan 'She has a new laptop')."
      },
      {
        "stepNumber": "03",
        "title": "Linking Verbs Akademik (Be, Seem, Appear, Remain, Become, Prove, Grow, Turn)",
        "explanation": "Berbeda dari kata kerja tindakan yang menerangkan apa yang dilakukan subjek, Linking Verbs (be, seem, appear, remain, become, stay, prove, grow, turn) bertindak seperti tanda sama dengan (=) yang menghubungkan Subjek dengan Subject Complement (Adjective atau Noun Phrase). Perhatikan pula verba peran ganda: \"The hypothesis proved false\" (= turned out to be false, Linking) berbeda dari \"The researcher proved the theorem\" (Transitive); \"The solution turned acidic\" (= became acidic, Linking) berbeda dari \"She turned the dial\".",
        "formula": "Subject + Linking Verb (be / seem / appear / remain / become / prove / turn / grow) + ADJECTIVE / Noun Phrase",
        "examples": [
          {
            "sentence": "Despite the economic volatility, market indicators remain stable.",
            "translation": "Meskipun terjadi volatilitas ekonomi, indikator pasar tetap stabil.",
            "note": "remain + stable (Adjective Subject Complement, bukan stably).",
            "isCorrect": true
          },
          {
            "sentence": "The preliminary findings appear consistent with earlier demographic projections.",
            "translation": "Temuan awal tersebut tampak selaras dengan proyeksi demografis sebelumnya.",
            "note": "appear + consistent = formulasi akademik yang lebih objektif dan berhati-hati daripada 'are'.",
            "isCorrect": true
          },
          {
            "sentence": "The preliminary hypothesis proved completely false upon closer inspection.",
            "translation": "Hipotesis awal tersebut terbukti sepenuhnya keliru setelah pemeriksaan lebih cermat.",
            "note": "proved + completely false (Linking Copula: adverb 'completely' memodifikasi adjective 'false', bukan menggantikannya).",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "After the experiment, the solution turned acidly and changed color.",
          "correctSentence": "After the experiment, the solution turned acidic and changed color.",
          "linguisticReason": "'Turn' dalam makna perubahan sifat ('berubah menjadi') adalah change-of-state linking verb yang wajib diikuti Adjective ('acidic'), bukan Adverb ('acidly')."
        }
      },
      {
        "stepNumber": "04",
        "title": "Sensory Verbs + Adjective (Bukan Adverb -ly: \"feels smooth\") & Uji Substitusi \"To Be\"",
        "explanation": "Lima verba panca indera (feel, smell, taste, sound, look) bertindak sebagai Stative/Linking Verb ketika subjek memancarkan kualitas (\"The fabric feels smooth\", \"The proposal sounds realistic\", \"The soup tastes delicious\"). Karena menerangkan kualitas subjek (benda), pasangkan dengan Simple Tense + ADJECTIVE (bukan Adverb -ly!). Hanya saat pelaku bernyawa melakukan aksi fisik dengan sengaja (\"The chef is tasting the soup carefully\"), barulah ia menjadi Dynamic Action Verb + Adverb. Uji cepat: ganti kata kerjanya dengan \"is/was\" (\"The fabric IS smooth\" -> cocok -> wajib Adjective!).",
        "formula": "Kualitas Subjek (Linking): S + feel/smell/taste/sound/look (Simple) + ADJECTIVE | Aksi Sengaja (Dynamic): S + be + V-ing + Object + ADVERB",
        "examples": [
          {
            "sentence": "The experimental synthetic fabric feels very smooth.",
            "translation": "Kain sintetis eksperimental tersebut terasa sangat halus.",
            "note": "feels + smooth (Adjective menerangkan tekstur kain, bukan smoothly).",
            "isCorrect": true
          },
          {
            "sentence": "The proposed solution sounds realistic to the executive board.",
            "translation": "Solusi yang diusulkan tersebut terdengar realistis bagi dewan eksekutif.",
            "note": "sounds + realistic (bukan realistically).",
            "isCorrect": true
          },
          {
            "sentence": "The food chemist is tasting the sample carefully to measure acidity.",
            "translation": "Ahli kimia pangan itu sedang mencicipi sampel dengan saksama untuk mengukur keasaman.",
            "note": "is tasting + Object + carefully = aksi fisik disengaja (Dynamic Action).",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The experimental synthetic fabric feels very smoothly.",
          "correctSentence": "The experimental synthetic fabric feels very smooth.",
          "linguisticReason": "Kain tidak melakukan tindakan 'meraba secara halus'; 'feels' adalah linking verb yang menerangkan permukaan kain, sehingga membutuhkan Adjective 'smooth'."
        },
        "commonPitfall": "Terkecoh kata 'good' vs 'well': setelah linking verb 'feel/look' untuk kondisi kesehatan gunakan 'well' (Adjective bermakna sehat: 'She looks well'), sedangkan untuk kualitas rasa/bau/kesan umum gunakan 'good' ('The proposal looks good', bukan 'looks well')."
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penguasaan gabungan Stative Verbs (consists of, contains, understands) dan Linking Verbs + Adjective (remain stable, appear plausible, feel smooth) langsung memperkuat Grammatical Range and Accuracy di IELTS Writing dan Speaking.",
      "toeflApplication": "TOEFL iBT 2026 Build a Sentence dan Academic Discussion (skala 1.0-6.0) sering menguji larangan -ing pada kata kerja keadaan serta pemilihan Adjective (bukan adverb -ly) setelah remain, seem, feel, dan sound.",
      "scoringImpact": "Menghilangkan sekaligus dua kesalahan B1 paling umum: \"am not understanding / is consisting of\" dan \"feels smoothly / sounds realistically\"."
    },
    "goldenRules": [
      "Jangan gunakan bentuk -ing pada kata kerja kognisi, kepemilikan, dan relasi (know, understand, contain, consist of, belong).",
      "\"Consist of\" selalu berbentuk aktif dan Simple (jangan tulis \"is consisting of\" atau \"is consisted of\").",
      "Gunakan ADJECTIVE (bukan adverb -ly) setelah linking dan sensory verbs (\"The fabric feels smooth\", \"Indicators remain stable\")."
    ],
    "questions": [
      {
        "id": "q-m12-3",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "Choose the sentence that correctly adheres to stative perception verb rules:",
        "options": [
          "The chemist is smelling like eucalyptus after the spill.",
          "The newly formulated disinfectant smells distinctly of eucalyptus.",
          "The newly formulated disinfectant is smelling distinctly of eucalyptus.",
          "The disinfectant was smelling badly during synthesis."
        ],
        "correctAnswer": "The newly formulated disinfectant smells distinctly of eucalyptus.",
        "explanation": "Verba persepsi sensorik (smell, taste, sound, look) saat menerangkan karakteristik intrinsik objek berstatus Stative Linking Verb dan wajib menggunakan Simple Tense + Adjective/Prepositional phrase.",
        "ruleReference": "Modul 23: Sensory Stative Verbs",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-m12-2",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Which of the following stative verbs is used correctly in continuous form due to a shift to dynamic meaning?",
        "options": [
          "The lead investigator is having severe doubts about the statistical validity.",
          "The laboratory sample is containing excessive amounts of lead.",
          "This compound is seeming completely inert under room temperature.",
          "The lead investigator is having three post-doctoral degrees."
        ],
        "correctAnswer": "The lead investigator is having severe doubts about the statistical validity.",
        "explanation": "\"Have\" saat berarti kepemilikan fisik statis (possession) tidak boleh continuous (is having degrees ❌). Namun saat berarti \"mengalami\" (experiencing) keraguan/masalah, \"have\" beralih fungsi menjadi dynamic action sehingga continuous diperbolehkan (is having doubts ✔).",
        "ruleReference": "Modul 23: Polysemous Stative-Dynamic Shifts",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-m12-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "The pharmaceutical dossier _____ all relevant clinical trial documentation.",
        "options": [
          "is contain",
          "containing",
          "contains",
          "is containing"
        ],
        "correctAnswer": "contains",
        "explanation": "\"Contain\" adalah stative verb kepemilikan/relasi yang wajib berbentuk simple -> \"contains\".",
        "ruleReference": "Modul 23: Stative Verbs",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-m13-3",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "Which of the following sentences uses \"prove\" as a Linking Copula rather than a Transitive Verb?",
        "options": [
          "The team must prove their competency before receiving the grant.",
          "The mathematician proved the theorem using mathematical induction.",
          "The defense attorney proved the innocence of his client beyond reasonable doubt.",
          "The preliminary hypothesis proved completely false upon closer inspection."
        ],
        "correctAnswer": "The preliminary hypothesis proved completely false upon closer inspection.",
        "explanation": "Dalam \"The hypothesis proved false\", proved bertindak sebagai Copular Linking Verb (bersinonim dengan turned out to be), menghubungkan subjek dengan adjective complement \"false\".",
        "ruleReference": "Modul 23: Copular Verbs with Dual Functions",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m13-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Despite the economic volatility, market indicators remain _____.",
        "options": [
          "stability",
          "stabilize",
          "stable",
          "stably"
        ],
        "correctAnswer": "stable",
        "explanation": "Setelah linking verb \"remain\", kata yang menyusul harus berupa Adjective \"stable\".",
        "ruleReference": "Modul 23: Linking Verbs with Adjectives",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m13-2",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Identify the sentence where a linking verb is correctly followed by a Subject Complement (Adjective):",
        "options": [
          "The participant remained silent throughout the interview session.",
          "The participant remained silently throughout the interview session.",
          "The chemical reaction appeared quickly and violently.",
          "The newly installed filter works efficiently under high pressure."
        ],
        "correctAnswer": "The participant remained silent throughout the interview session.",
        "explanation": "\"Remain\" di sini adalah Linking Verb yang menghubungkan subjek (\"The participant\") dengan keadaan dirinya, sehingga membutuhkan Adjective (silent), bukan Adverb (silently).",
        "ruleReference": "Modul 23: Linking Verbs and Predicate Adjectives",
        "errorTag": "WORD-FORM"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m12-2",
        "flawedSentence": "I am not understanding what the author is implying in this paragraph.",
        "flawLocation": "am not understanding",
        "correctedSentence": "I do not understand what the author is implying in this paragraph.",
        "linguisticExplanation": "\"Understand\" adalah stative verb of cognition (proses kognitif mental) yang tidak boleh digunakan dalam bentuk continuous / progressive.",
        "acceptedVariations": [],
        "errorTag": "VERB-PATTERN",
        "acceptedFixes": [
          "I don't understand what the author is implying in this paragraph.",
          "I do not understand what the author is implying in this paragraph"
        ]
      },
      {
        "id": "ec-m12-1",
        "flawedSentence": "The experimental cohort is consisting of forty adult volunteers.",
        "flawLocation": "is consisting of",
        "correctedSentence": "The experimental cohort consists of forty adult volunteers.",
        "linguisticExplanation": "\"Consist of\" adalah kata kerja relasi statif yang tidak menerima bentuk continuous.",
        "errorTag": "VERB-PATTERN",
        "acceptedFixes": [
          "The experimental cohort consists of forty adult volunteers"
        ]
      },
      {
        "id": "err-m13-2",
        "flawedSentence": "The experimental synthetic fabric feels very smoothly.",
        "flawLocation": "feels very smoothly",
        "correctedSentence": "The experimental synthetic fabric feels very smooth.",
        "linguisticExplanation": "\"Feel\" dalam konteks tekstur material adalah Linking Verb yang menghubungkan subjek dengan Subject Complement (Adjective \"smooth\", bukan Adverb \"smoothly\").",
        "acceptedVariations": [],
        "errorTag": "WORD-FORM",
        "acceptedFixes": [
          "The experimental synthetic fabric feels very smooth"
        ]
      },
      {
        "id": "ec-m13-1",
        "flawedSentence": "The proposed solution sounds realistically to the board.",
        "flawLocation": "realistically",
        "correctedSentence": "The proposed solution sounds realistic to the board.",
        "linguisticExplanation": "\"Sounds\" adalah linking verb persepsi yang mewajibkan Adjective \"realistic\".",
        "errorTag": "WORD-FORM",
        "acceptedFixes": [
          "The proposed solution sounds realistic to the board"
        ]
      }
    ]
  },
  {
    "id": "modul-b1-gerunds-infinitives",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 24,
    "title": "Gerunds (V-ing), To-Infinitives (To + V1) & Bare Infinitives",
    "subtitle": "Gerund sebagai subjek & setelah preposisi, verba pemicu V-ing vs To-V1, 5 verba berubah makna, pola formal It is + Adj + to-V1, serta Bare Infinitives setelah make/let/help & verba persepsi",
    "levelBadge": "Fase 3 (B1) · Modul 24",
    "estimatedMinutes": 22,
    "usedInExams": [
      "IELTS Writing T2",
      "TOEFL 2026 Build a Sentence",
      "TOEFL 2026 Academic Discussion"
    ],
    "prerequisite": "Modul 23 (Stative, Dynamic & Linking Verbs (Kognisi, Persepsi & Subject Complements))",
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat level B1: satu memakai Gerund sebagai subjek atau setelah preposisi ('look forward to + V-ing'), satu memakai pola 'It is important/essential to + V1', dan satu memakai kata kerja makna ganda (stop/remember/try).",
      "exampleStarter": "Reading daily news improves my vocabulary. It is important to verify sources before sharing an article. I stopped drinking coffee after six to sleep better.",
      "rubricChecks": [
        "Setelah preposisi (termasuk 'look forward to', 'committed to') selalu diikuti V-ing, bukan V1.",
        "Pola evaluasi 'It is + kata sifat + (for + orang) + to + V1' ditulis lengkap dengan subjek penopang 'It'.",
        "Pemilihan V-ing vs to-V1 pada stop/remember/forget/try cocok dengan makna yang dimaksud."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Dalam bahasa Indonesia, menyambung dua kata kerja terasa sangat mudah: kita cukup menulis 'Saya menikmati berenang' atau 'Saya ingin pergi' tanpa mengubah bentuk kata kerja kedua. Dalam bahasa Inggris, ketika dua kata kerja bertemu, kata kerja pertama menentukan bentuk kata kerja kedua: apakah harus berubah menjadi Gerund (V-ing) atau To-Infinitive (to + V1).\n\nSalah memilih pasangan ini adalah salah satu kesalahan yang paling sering terdeteksi pada level B1 hingga level B1-B2 (misalnya menulis 'I enjoy to read' atau 'I look forward to hear'). Modul ini memetakan logika makna di balik Gerund (pengalaman nyata atau aktivitas yang berlangsung) vs To-Infinitive (tujuan atau rencana ke depan), beserta aturan tetap setelah preposisi dan kata kerja yang maknanya berubah drastis.",
    "coreConceptSummary": "Gerund adalah kata kerja berakhiran -ing yang berfungsi sebagai kata benda (Noun): dapat menempati posisi subjek ('Reading improves focus'), objek kata kerja tertentu ('enjoy, avoid, finish, suggest, mind, consider'), dan wajib dipakai tepat setelah preposisi ('interested in learning', 'look forward to meeting').\n\nTo-Infinitive (to + V1) umumnya mengikuti kata kerja berorientasi niat, keputusan, atau rencana masa depan ('decide, plan, want, hope, promise, refuse, manage'), muncul setelah kata sifat ('easy to understand'), dan menyatakan tujuan ('to save time'). Lima kata kerja kunci (remember, forget, stop, try, regret) dapat diikuti keduanya namun menghasilkan makna yang berlainan.",
    "decisionTree": [
      {
        "step": "Langkah 1: Cek Apakah Ada Preposisi Tepat Sebelum Kata Kerja",
        "question": "Apakah kata kerja didahului preposisi seperti in, on, at, of, for, about, without, atau frasa 'look forward to / be used to'?",
        "branches": [
          {
            "condition": "Ya, ada preposisi (termasuk 'to' sebagai preposisi)",
            "outcome": "Wajib gunakan Gerund (V-ing)",
            "rule": "Contoh: She is good at solving problems. I look forward to hearing from you."
          },
          {
            "condition": "Tidak ada preposisi; mengikuti kata kerja utama",
            "outcome": "Lanjut ke Langkah 2 untuk melihat kelompok kata kerjanya",
            "rule": "Periksa apakah kata kerja utama memicu V-ing, to-V1, atau berubah makna."
          }
        ]
      },
      {
        "step": "Langkah 2: Evaluasi Orientasi Waktu & Kelompok Kata Kerja Utama",
        "question": "Apakah kata kerja utama menekankan pengalaman/aktivitas nyata atau rencana/tujuan masa depan?",
        "branches": [
          {
            "condition": "Pengalaman, kebiasaan, atau penghindaran (enjoy, avoid, finish, suggest, admit, keep, mind)",
            "outcome": "Gunakan Gerund (V-ing)",
            "rule": "Contoh: We avoided driving during peak traffic."
          },
          {
            "condition": "Keputusan, rencana, janji, atau tujuan (decide, plan, hope, refuse, agree, manage, afford)",
            "outcome": "Gunakan To-Infinitive (to + V1)",
            "rule": "Contoh: They decided to postpone the conference."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "I really want to finish studying before dinner.",
      "standard": "I aim to complete my literature review before submitting the draft.",
      "academicHigh": "Adopting a systematic methodology enables researchers to minimize sampling bias.",
      "analysis": "Gerund sebagai subjek ('Adopting...') dan To-Infinitive untuk tujuan ('to minimize...') menciptakan kalimat akademik yang ringkas dan padat."
    },
    "canDoChecklist": [
      "Mampu menggunakan Gerund sebagai subjek kalimat dan setelah seluruh preposisi (termasuk 'look forward to + V-ing').",
      "Mampu memilih V-ing atau To-V1 secara akurat setelah kata kerja berfrekuensi tinggi (enjoy, suggest, avoid vs decide, refuse, manage).",
      "Mampu membedakan perubahan makna pada stop/remember/forget/try + V-ing vs + to-V1.",
      "Mampu menggunakan To-Infinitive setelah kata sifat (important to note) dan untuk menyatakan tujuan."
    ],
    "pocketAxioms": [
      "Preposisi + V-ing: Setiap kata kerja yang jatuh langsung setelah preposisi (in, on, of, by, without, look forward to) wajib berbentuk V-ing.",
      "Stop + V-ing vs Stop + To-V1: 'Stop smoking' = berhenti merokok; 'Stop to smoke' = berhenti berjalan agar bisa merokok.",
      "Remember + V-ing vs Remember + To-V1: V-ing merujuk memori lampau ('remember locking'); To-V1 merujuk tugas yang harus dilakukan ('remember to lock')."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Gerund (V-ing) sebagai Subjek & Setelah Preposisi",
        "explanation": "Ketika sebuah aktivitas dijadikan pokok pembicaraan (subjek kalimat), bahasa Inggris membendakan kata kerja tersebut memakai Gerund (V-ing), dan predikatnya selalu dianggap tunggal. Selain itu, aturan paling stabil dalam tata bahasa Inggris adalah: setelah preposisi apa pun, kata kerja selalu berbentuk Gerund.",
        "formula": "V-ing (Subjek) + Verb Tunggal | Preposisi (in/on/at/of/for/by/without/to*) + V-ing",
        "examples": [
          {
            "sentence": "Reading academic journals regularly broadens your vocabulary.",
            "translation": "Membaca jurnal akademik secara rutin memperluas kosakata Anda.",
            "note": "Subjek 'Reading academic journals' dihitung tunggal, sehingga predikatnya 'broadens'."
          },
          {
            "sentence": "We look forward to receiving your feedback next week.",
            "translation": "Kami menantikan umpan balik Anda minggu depan.",
            "note": "Kata 'to' pada 'look forward to', 'be used to', dan 'object to' adalah preposisi, sehingga wajib diikuti V-ing."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "I am looking forward to meet your research team tomorrow.",
          "correctSentence": "I am looking forward to meeting your research team tomorrow.",
          "linguisticReason": "Pada frasa tetap 'look forward to', kata 'to' adalah preposisi, bukan penanda infinitive, sehingga wajib diikuti Gerund 'meeting'."
        }
      },
      {
        "stepNumber": "02",
        "title": "Kelompok Kata Kerja Pemicu Gerund vs To-Infinitive",
        "explanation": "Secara semantik, kata kerja yang berfokus pada menikmati, menghindari, menyelesaikan, atau menyarankan suatu aktivitas cenderung menuntut Gerund. Sebaliknya, kata kerja yang menatap ke depan (keputusan, harapan, kesepakatan, penolakan) menuntut To-Infinitive.",
        "formula": "Gerund: enjoy, avoid, finish, suggest, recommend, consider, mind, deny | To-V1: decide, plan, hope, promise, refuse, manage, fail, afford",
        "examples": [
          {
            "sentence": "The committee suggested revising the methodology section.",
            "translation": "Komite menyarankan untuk merevisi bagian metodologi.",
            "note": "Suggest tidak pernah diikuti 'to-V1' ('suggested to revise' tidak baku)."
          },
          {
            "sentence": "Despite limited funding, the lab managed to publish three papers.",
            "translation": "Meskipun pendanaan terbatas, laboratorium itu berhasil menerbitkan tiga makalah.",
            "note": "Manage selalu diikuti To-Infinitive (manage to + V1)."
          }
        ],
        "commonPitfall": "Menerjemahkan 'menyarankan untuk...' secara harfiah menjadi 'suggest to do' atau 'enjoy to play'."
      },
      {
        "stepNumber": "03",
        "title": "Lima Kata Kerja yang Berubah Makna (Stop, Remember, Forget, Try, Regret)",
        "explanation": "Beberapa kata kerja dapat diikuti baik Gerund maupun To-Infinitive, tetapi artinya berubah total. Memahami kontras ini sangat sering diuji pada soal B1/B2 dan IELTS Reading.",
        "formula": "V-ing = aktivitas sebelumnya / eksperimen | To-V1 = tujuan baru / kewajiban yang harus dilakukan",
        "examples": [
          {
            "sentence": "She stopped checking her phone to focus on the lecture.",
            "translation": "Dia berhenti memeriksa ponselnya agar bisa fokus pada kuliah.",
            "note": "Stopped checking = menghentikan kebiasaan; to focus = tujuan berhenti."
          },
          {
            "sentence": "Please remember to submit the form; I still remember submitting mine last year.",
            "translation": "Tolong ingat untuk mengumpulkan formulirnya; saya masih ingat ketika mengumpulkan milik saya tahun lalu.",
            "note": "Remember to submit (tugas ke depan) vs remember submitting (kenangan lampau)."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "If the screen freezes, try to restart the router (untuk makna eksperimen solusi).",
          "correctSentence": "If the screen freezes, try restarting the router.",
          "linguisticReason": "'Try + V-ing' berarti mencoba suatu metode sebagai eksperimen; 'try + to-V1' berarti berusaha keras melakukan hal yang sulit."
        }
      },
      {
        "stepNumber": "04",
        "title": "Pola Formal 'It is + Adjective + to-V1' & Infinitive of Purpose",
        "explanation": "Di Fase 1 (A1), kamu sudah memakai 'It is' untuk cuaca dan jam. Di level B1 ini, kamu melangkah ke pola formal 'It is + Adjective + (for someone) + to-V1' (seperti 'It is important to check...', 'It is essential for students to...') yang menunda aksi utama ke bagian belakang agar kalimat lebih seimbang dan profesional. Selain itu, To-Infinitive dipakai untuk menyatakan tujuan (Infinitive of Purpose).",
        "formula": "It is + Adjective + (for someone) + to + V1 | Subject + Verb + ... + (in order) to + V1",
        "examples": [
          {
            "sentence": "It is important to verify data sources before citing them in a report.",
            "translation": "Sangat penting untuk memverifikasi sumber data sebelum mengutipnya dalam laporan.",
            "note": "Subjek penopang formal 'It' mengantisipasi frasa 'to verify...' (jangan menulis 'Is important to verify...')."
          },
          {
            "sentence": "It is essential for candidates to review their essays before submission.",
            "translation": "Sangat penting bagi peserta untuk meninjau esai mereka sebelum pengumpulan.",
            "note": "Pola 'It is + adj + for + pelaku + to-V1' sangat produktif untuk IELTS Writing Task 2."
          },
          {
            "sentence": "To reduce traffic congestion, cities should invest in reliable public transit.",
            "translation": "Untuk mengurangi kemacetan lalu lintas, kota-kota sebaiknya berinvestasi pada transportasi umum yang andal.",
            "note": "Hindari menulis 'For reduce' untuk menyatakan tujuan; gunakan 'To reduce' atau 'In order to reduce'."
          }
        ],
        "commonPitfall": "Menulis 'for + V1' ('for improve my English') untuk menyatakan tujuan, padahal bahasa Inggris menggunakan 'to + V1' ('to improve') atau 'for + V-ing' untuk fungsi alat."
      },
      {
        "stepNumber": "05",
        "title": "Bare Infinitives setelah Make, Let, Help & Verba Persepsi",
        "explanation": "Selain Gerund (V-ing) dan To-Infinitive (to + V1), ada kelompok penting yang mewajibkan Bare Infinitive (kata kerja dasar V1 polos TANPA \"to\") setelah objek: verba kausatif dasar \"make\" (membuat/memaksa) dan \"let\" (mengizinkan), serta verba persepsi (see, watch, hear, notice) saat menyaksikan aksi utuh dari awal hingga akhir. Khusus \"help\", keduanya diperbolehkan (\"help someone understand\" atau \"help someone to understand\"), tetapi versi V1 polos jauh lebih ringkas dan lazim di tulisan modern.",
        "formula": "Subject + MAKE / LET / SEE / HEAR + Object + V1 Polos (TANPA \"to\") | HELP + Object + (to) V1",
        "examples": [
          {
            "sentence": "The strict regulatory framework made the corporation disclose its emissions data.",
            "translation": "Kerangka regulasi yang ketat membuat korporasi tersebut mengungkap data emisinya.",
            "note": "made + corporation + disclose (Bare Infinitive, BUKAN to disclose)."
          },
          {
            "sentence": "The new commuter pass lets students transfer between rail and bus lines freely.",
            "translation": "Kartu komuter baru tersebut memungkinkan mahasiswa berpindah antara jalur kereta dan bus secara bebas.",
            "note": "lets + students + transfer (V1 polos, bukan \"to transfer\").",
            "isCorrect": true
          },
          {
            "sentence": "Clear rubrics help candidates organize their essays more efficiently.",
            "translation": "Rubrik yang jelas membantu peserta menyusun esai mereka dengan lebih efisien.",
            "note": "help + candidates + organize (V1 polos sangat ringkas dan natural).",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The strict regulation made the factory to report its annual emissions.",
          "correctSentence": "The strict regulation made the factory report its annual emissions.",
          "linguisticReason": "Dalam kalimat aktif, \"make + Object\" wajib diikuti Bare Infinitive (\"report\"), tidak boleh diikuti \"to report\"."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penggunaan Gerund sebagai subjek ('Building daily habits...'), preposisi + V-ing, dan pola 'It is important to...' memperkaya variasi struktur pada kriteria Grammatical Range and Accuracy di IELTS Writing Task 2.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Write an Email, skala 1.0-6.0) sering menguji preposisi + V-ing ('look forward to receiving') dan pola kata kerja pemicu Gerund vs To-Infinitive.",
      "scoringImpact": "Mengurangi kesalahan pasangan kata kerja paling umum di level menengah seperti 'enjoy to read' atau 'suggest to go'."
    },
    "goldenRules": [
      "Setelah preposisi apa pun (termasuk look forward to, be used to, dedicated to), kata kerja wajib berbentuk Gerund (V-ing).",
      "Gunakan V-ing setelah enjoy, avoid, finish, suggest, consider, mind; gunakan to-V1 setelah decide, plan, refuse, manage, afford.",
      "Untuk menyatakan tujuan ('agar / untuk'), gunakan 'to + V1' atau 'in order to + V1', bukan 'for + V1'."
    ],
    "questions": [
      {
        "id": "q-mb1g-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "We are genuinely looking forward to ______ your final proposal next Monday.",
        "options": [
          "received",
          "receiving",
          "be receive",
          "receive"
        ],
        "correctAnswer": "receiving",
        "explanation": "Frasa 'look forward to' berakhir dengan preposisi 'to', sehingga wajib diikuti Gerund (V-ing): 'receiving'.",
        "ruleReference": "Modul 24: Preposisi + Gerund",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-mb1g-2",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "The supervisor suggested ______ the survey questions before distributing them.",
        "options": [
          "simplify",
          "to simplify",
          "simplifying",
          "simplified"
        ],
        "correctAnswer": "simplifying",
        "explanation": "Kata kerja 'suggest' diikuti langsung oleh Gerund (V-ing) atau klausa 'that', tidak pernah diikuti 'to + V1'.",
        "ruleReference": "Modul 24: Kata Kerja Pemicu Gerund",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-mb1g-3",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "On the way to the airport, he stopped ______ a bottle of water at the kiosk.",
        "options": [
          "buying",
          "bought",
          "buy",
          "to buy"
        ],
        "correctAnswer": "to buy",
        "explanation": "'Stop + to-V1' berarti berhenti melakukan aktivitas sebelumnya (berjalan/mengemudi) dengan tujuan membeli air.",
        "ruleReference": "Modul 24: Stop + V-ing vs Stop + To-V1",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-mb1g-4",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "______ a consistent daily reading habit significantly improves academic comprehension.",
        "options": [
          "To built",
          "Building",
          "Build",
          "Built"
        ],
        "correctAnswer": "Building",
        "explanation": "Ketika aktivitas menjadi subjek kalimat, gunakan Gerund ('Building...'), dengan predikat tunggal 'improves'.",
        "ruleReference": "Modul 24: Gerund sebagai Subjek",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-mb1g-5",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "I clearly remember ______ the front door before we left for Bandung.",
        "options": [
          "locked",
          "to lock",
          "locking",
          "lock"
        ],
        "correctAnswer": "locking",
        "explanation": "'Remember + V-ing' menyatakan ingatan akan tindakan yang sudah terjadi di masa lampau.",
        "ruleReference": "Modul 24: Remember + V-ing vs To-V1",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-mb1g-6",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "The municipality expanded cycling lanes ______ urban carbon emissions.",
        "options": [
          "to reduce",
          "for reduce",
          "reducing to",
          "reduce"
        ],
        "correctAnswer": "to reduce",
        "explanation": "Untuk menyatakan tujuan tindakan, gunakan Infinitive of Purpose ('to reduce' atau 'in order to reduce'), bukan 'for reduce'.",
        "ruleReference": "Modul 24: Infinitive of Purpose",
        "errorTag": "VERB-PATTERN"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-mb1g-1",
        "flawedSentence": "She avoided to answer the sensitive question during the press briefing.",
        "flawLocation": "to answer",
        "correctedSentence": "She avoided answering the sensitive question during the press briefing.",
        "linguisticExplanation": "Kata kerja 'avoid' selalu diikuti Gerund (V-ing), bukan To-Infinitive.",
        "errorTag": "VERB-PATTERN",
        "acceptedFixes": [
          "She avoided answering the sensitive question during the press briefing"
        ]
      },
      {
        "id": "ec-mb1g-2",
        "flawedSentence": "Many students move abroad for pursue a master's degree.",
        "flawLocation": "for pursue",
        "correctedSentence": "Many students move abroad to pursue a master's degree.",
        "linguisticExplanation": "Tujuan tindakan dalam bahasa Inggris dinyatakan dengan To-Infinitive ('to pursue'), bukan 'for + V1'.",
        "errorTag": "VERB-PATTERN",
        "acceptedFixes": [
          "Many students move abroad to pursue a master's degree"
        ]
      },
      {
        "id": "ec-mb1g-3",
        "flawedSentence": "The updated rules made the company to disclose its annual water usage.",
        "flawLocation": "to disclose",
        "correctedSentence": "The updated rules made the company disclose its annual water usage.",
        "linguisticExplanation": "Verba \"make + Object\" dalam bentuk aktif selalu diikuti Bare Infinitive tanpa \"to\" (\"made the company disclose\").",
        "acceptedVariations": [],
        "acceptedFixes": [
          "The updated rules made the company disclose its annual water usage"
        ],
        "errorTag": "VERB-PATTERN"
      }
    ]
  },
  {
    "id": "modul-14-modals-auxiliaries",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 25,
    "title": "Modal Auxiliaries, Semi-Modals & Polite Requests untuk Email & Speaking",
    "subtitle": "Modals murni, past modals (must/should/needn't have), semi-modals & used to vs be used to, permintaan sopan email/surat, dan hedging ringan",
    "levelBadge": "Fase 3 (B1) · Modul 25",
    "estimatedMinutes": 26,
    "usedInExams": [
      "TOEFL 2026 Write an Email",
      "IELTS Writing T2",
      "IELTS Speaking P3"
    ],
    "prerequisite": "Modul 24 (Gerunds (V-ing), To-Infinitives (To + V1) & Bare Infinitives)",
    "contentRevision": 2,
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat level B1: (1) satu memakai modal/past modal (\"must have + V3\" atau \"should have + V3\") atau hedging (\"may/could\"), (2) satu membedakan \"used to + V1\" vs \"be used to + V-ing\", dan (3) satu permintaan sopan email formal (\"Could you...\", \"Would you mind + V-ing\", atau \"I would appreciate it if you could...\").",
      "exampleStarter": "Remote work may reduce peak-hour traffic in large cities. Our team is used to reviewing drafts online every Friday. I would appreciate it if you could confirm my seminar registration by Thursday.",
      "rubricChecks": [
        "Modal murni (must, should, may, could) dan \"had better\" langsung diikuti V1 polos TANPA \"to\".",
        "\"used to\" diikuti V1 (kebiasaan lampau), sedangkan \"be/get used to\" diikuti V-ing atau Noun (sudah terbiasa).",
        "Permintaan sopan akurat: \"Would you mind + V-ing?\" atau \"I would appreciate it if you could + V1\"."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Bayangkan memutar kenop pengatur nada dan tingkat kepastian dalam komunikasi profesional: kapan kamu memberi kewajiban tegas, menyimpulkan peristiwa lampau, membedakan kebiasaan dulu vs keterbiasaan kini, menulis permintaan sopan pada email kampus, atau melunakkan argumen esai dengan hedging.\n\nModul terpadu B1 ini menyatukan Modal Auxiliaries murni, Past Modals, Semi-Modals (termasuk jebakan kritis \"used to\" vs \"be used to\" dan \"had better\"), Permintaan Sopan untuk TOEFL 2026 Write an Email & IELTS GT Letter, serta Modal Hedging ringan untuk IELTS Writing dan Speaking.",
    "coreConceptSummary": "Modal murni (can, could, may, might, must, should, will, would) tidak pernah menerima -s dan wajib diikuti Bare Infinitive (V1 polos tanpa \"to\"), mencakup Modalitas Deontik (kewajiban/aturan) dan Modalitas Epistemik (kepastian & hedging ringan dengan may/might/could). Past Modals memakai \"Modal + have + V3\" (\"must have recorded\", \"should have enacted\"); bedakan \"needn't have + V3\" (terlanjur dilakukan, ternyata tak perlu) vs \"didn't need to + V1\" (memang tak perlu).\n\nUntuk Semi-Modals, kuasai \"had better + V1 polos tanpa to\", \"ought to / be able to / be supposed to + V1\", dan kontras kritis \"used to + V1\" (kebiasaan lampau) vs \"be/get used to + V-ing / Noun\" (sudah/mulai terbiasa). Dalam korespondensi formal (TOEFL 2026 Write an Email & IELTS GT Letter), gunakan tangga permintaan sopan: \"Could you + V1...?\", \"Would you mind + V-ing...?\", dan \"I would appreciate it if you could + V1...\".",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Modals Murni (Tanpa \"-s\", Tanpa \"to\") & Kewajiban (Deontik) vs Kemungkinan (Epistemik)",
        "explanation": "Modal Auxiliaries murni (can, could, may, might, must, should, will, would) bersifat invarian (tanpa akhiran -s) dan selalu diikuti Bare Infinitive (V1 polos tanpa \"to\"). Secara fungsi, modals membagi makna menjadi dua jalur besar: Modalitas Deontik untuk aturan, izin, dan saran (\"All personnel must wear protective eyewear\", \"should review\"), serta Modalitas Epistemik untuk penalaran logis dari bukti (\"must be accurate\" = hampir pasti, \"may/might/could\" = kemungkinan).",
        "formula": "Subject + Modal (tanpa -s) + V1 Polos (TANPA \"to\") | Deontik (Aturan/Saran) vs Epistemik (Derajat Kepastian)",
        "examples": [
          {
            "sentence": "All lab personnel must wear protective eyewear in the cleanroom.",
            "translation": "Seluruh personel laboratorium wajib mengenakan kacamata pelindung di ruang steril.",
            "note": "must + wear (V1 polos tanpa 'to').",
            "isCorrect": true
          },
          {
            "sentence": "The administration should reconsider its funding allocation before next quarter.",
            "translation": "Pihak administrasi sebaiknya meninjau ulang alokasi pendanaannya sebelum kuartal berikutnya.",
            "note": "should + reconsider (bukan should to reconsider).",
            "isCorrect": true
          },
          {
            "sentence": "Given the strong statistical correlation, the hypothesis must be accurate.",
            "translation": "Mengingat korelasi statistik yang kuat tersebut, hipotesis itu pasti akurat.",
            "note": "must = Epistemik (kesimpulan logis berbasis bukti kuat).",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Students must to submit their dissertations before the end of the academic year.",
          "correctSentence": "Students must submit their dissertations before the end of the academic year.",
          "linguisticReason": "Modal murni (must, should, can, may) selalu diikuti Bare Infinitive (submit), tidak pernah diikuti to-infinitive (to submit)."
        },
        "commonPitfall": "Menambahkan 'to' setelah must/should/had better atau menempelkan akhiran '-s' seperti 'he musts' karena menyamakannya dengan kata kerja biasa."
      },
      {
        "stepNumber": "02",
        "title": "Past Modals (must have / should have / might have) & \"Needn't Have\" vs \"Didn't Need To\"",
        "explanation": "Untuk menyimpulkan atau mengevaluasi kejadian masa lalu, gunakan pola \"Modal + have + V3\": \"must have + V3\" (deduksi yakin), \"might/could have + V3\" (kemungkinan belum pasti), dan \"should have + V3\" (evaluasi/penyesalan). Bedakan pula dua ketidakharusan lampau: \"needn't have + V3\" berarti aksi SUDAH terlanjur dilakukan padahal ternyata tidak perlu, sedangkan \"didn't need to + V1\" berarti sejak awal memang tidak wajib dilakukan.",
        "formula": "Modal + HAVE + V3 | needn't have + V3 (Terlanjur dilakukan) vs didn't need to + V1 (Sejak awal tak wajib)",
        "examples": [
          {
            "sentence": "The security cameras must have recorded the unauthorized entry last night.",
            "translation": "Kamera keamanan pasti telah merekam masuknya pihak tak berizin tadi malam.",
            "note": "must have recorded = deduksi logis dengan tingkat keyakinan tinggi di masa lalu.",
            "isCorrect": true
          },
          {
            "sentence": "Researchers might have discovered a new exoplanet in the habitable zone, though confirmation is pending.",
            "translation": "Para peneliti mungkin telah menemukan eksoplanet baru di zona layak huni, meskipun konfirmasinya masih tertunda.",
            "note": "might have discovered = kemungkinan epistemik masa lalu (belum pasti).",
            "isCorrect": true
          },
          {
            "sentence": "We needn't have printed the 100-page dossier because digital copies were already distributed beforehand.",
            "translation": "Kita sebenarnya tidak perlu mencetak berkas 100 halaman itu karena salinan digitalnya sudah dibagikan sebelumnya.",
            "note": "needn't have printed = berkas terlanjur dicetak, padahal ternyata sudah ada versi digital.",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Mengira 'needn't have done' berarti tindakan tidak dilakukan. Ingat: kehadiran 'have + V3' pada 'needn't have' menandakan tindakan itu sudah terlanjur dikerjakan."
      },
      {
        "stepNumber": "03",
        "title": "Semi-Modals (ought to, had better, be able to, be supposed to) & \"Used to\" vs \"Be/Get Used to\"",
        "explanation": "Semi-modals melengkapi fungsi modal murni lintas waktu dan nuansa: \"ought to + V1\" (saran normatif), \"had better + V1 polos TANPA to\" (peringatan mendesak saat ini), \"be able to + V1\" (kemampuan future/perfect), \"be supposed to + V1\" (tanggung jawab/ekspektasi), dan \"be to + V1\" (ketentuan resmi). Waspadai pasangan jebakan paling populer di level B1: \"used to + V1\" menyatakan kebiasaan masa lalu yang sudah berhenti, sedangkan \"be/get used to + V-ing / Noun\" berarti sudah/mulai terbiasa sekarang (karena \"to\" adalah preposisi, wajib V-ing!).",
        "formula": "had better + V1 (TANPA to) | Kebiasaan Dulu: used to + V1 | Terbiasa Kini: be/get used to + V-ing / Noun",
        "examples": [
          {
            "sentence": "You had better back up the raw data immediately before the server restarts.",
            "translation": "Anda sebaiknya segera mencadangkan data mentah sebelum server dimulai ulang.",
            "note": "had better + V1 polos (back up), tanpa 'to', untuk peringatan mendesak saat ini.",
            "isCorrect": true
          },
          {
            "sentence": "The government is supposed to implement stricter environmental regulations this year.",
            "translation": "Pemerintah diharapkan menerapkan regulasi lingkungan yang lebih ketat tahun ini.",
            "note": "be supposed to + V1 = ekspektasi atau kewajiban yang semestinya dilaksanakan.",
            "isCorrect": true
          },
          {
            "sentence": "The new interns are used to working overtime during peak reporting seasons.",
            "translation": "Para peserta magang baru sudah terbiasa bekerja lembur selama musim pelaporan puncak.",
            "note": "are used to + working (bukan 'are used to work').",
            "isCorrect": true
          },
          {
            "sentence": "Before digital archiving, researchers used to catalog every sample manually.",
            "translation": "Sebelum pengarsipan digital, para peneliti dulu biasa mengatalogkan setiap sampel secara manual.",
            "note": "used to + V1 (catalog) = kebiasaan masa lalu yang kini tidak lagi dilakukan.",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The new interns are used to work overtime during peak business season.",
          "correctSentence": "The new interns are used to working overtime during peak business season.",
          "linguisticReason": "Kehadiran 'are' sebelum 'used to' menandakan makna 'terbiasa' (accustomed to), di mana 'to' adalah preposisi yang wajib diikuti Gerund 'working'."
        }
      },
      {
        "stepNumber": "04",
        "title": "Permintaan Sopan & Register Email/Surat (Could you..., Would you mind + V-ing, I would appreciate it if...)",
        "explanation": "Dalam IELTS Speaking, email akademik TOEFL iBT 2026 ('Write an Email'), dan lingkungan kerja internasional, memilih tingkat kesopanan modal yang tepat sangat memengaruhi kesan profesional. Gunakan 'Could you + V1...?' untuk permintaan sopan standar, 'Would you mind + V-ing...?' (ingat: selalu diikuti V-ing, bukan to-V1!) untuk permintaan yang lebih halus, serta 'I would appreciate it if you could + V1...' untuk korespondensi formal kepada profesor, pembimbing, atau klien.",
        "formula": "Could you + V1...? | Would you mind + V-ing...? | I would appreciate it if you could + V1...",
        "examples": [
          {
            "sentence": "Could you share the revised dataset before Friday's committee review?",
            "translation": "Bisakah Anda membagikan dataset yang telah direvisi sebelum tinjauan komite hari Jumat?",
            "note": "Permintaan sopan standar yang ringkas dan profesional.",
            "isCorrect": true
          },
          {
            "sentence": "Would you mind clarifying the scoring rubric for the group presentation?",
            "translation": "Apakah Anda keberatan menjelaskan rubrik penilaian untuk presentasi kelompok?",
            "note": "'Would you mind' wajib diikuti Gerund (clarifying), bukan 'to clarify'.",
            "isCorrect": true
          },
          {
            "sentence": "I would appreciate it if you could confirm my registration status by tomorrow afternoon.",
            "translation": "Saya akan sangat menghargai apabila Anda dapat mengonfirmasi status pendaftaran saya sebelum besok sore.",
            "note": "Sertakan dummy object 'it' di antara 'appreciate' dan 'if' pada surat/email formal.",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Menulis 'I would appreciate if you could...' tanpa 'it', atau 'Would you mind to send...' alih-alih 'Would you mind sending...'."
      },
      {
        "stepNumber": "05",
        "title": "Hedging Ringan dengan Modal (may, might, could) untuk Argumen Akademik",
        "explanation": "Dalam IELTS Writing Task 2, IELTS Speaking Part 3, dan TOEFL Academic Discussion, pernyataan yang terlalu absolut (\"Higher taxes will eliminate car use completely\") mudah dipatahkan oleh penguji. Modal epistemik ringan seperti \"may\", \"might\", dan \"could\" adalah cara paling alami di level B1-B2 untuk memagari klaim (hedging) agar argumenmu terdengar objektif, matang, dan berbasis bukti (\"Higher parking fees could reduce peak-hour congestion\", \"Subsidies may encourage faster adoption\").",
        "formula": "Klaim Terlalu Mutlak (\"will always cause\") -> Modal Hedging (\"may lead to / could reduce / might encourage\")",
        "examples": [
          {
            "sentence": "The projected climate impacts could exacerbate regional water shortages.",
            "translation": "Dampak iklim yang diproyeksikan dapat memperburuk kelangkaan air regional.",
            "note": "could = Academic Hedging agar klaim ilmiah proporsional dan tidak terlalu absolut.",
            "isCorrect": true
          },
          {
            "sentence": "Expanding evening library hours may encourage more part-time students to use campus resources.",
            "translation": "Memperluas jam buka perpustakaan malam hari dapat mendorong lebih banyak mahasiswa paruh waktu memanfaatkan fasilitas kampus.",
            "note": "\"may encourage\" menyajikan prediksi yang realistis dan objektif tanpa klaim absolut.",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Menumpuk modal ganda dalam satu frasa (\"might can reduce\" atau \"will may improve\" salah total; pilih SATU modal saja!)."
      }
    ],
    "examBridge": {
      "ieltsApplication": "Modal hedging (may, could, might), past modals, \"used to vs be used to\", dan permintaan sopan dipakai langsung pada IELTS GT Letter, IELTS Writing Task 2, dan IELTS Speaking Part 3.",
      "toeflApplication": "TOEFL iBT 2026 Write an Email (7 menit), Build a Sentence, dan Academic Discussion (skala 1.0-6.0) menguji permintaan sopan formal (\"Would you mind + V-ing\", \"I would appreciate it if...\"), bare infinitive setelah modal/had better, dan \"be used to + V-ing\".",
      "scoringImpact": "Menyatukan seluruh perangkat modalitas, kebiasaan vs keterbiasaan, serta kesantunan email dalam satu modul praktis bernilai tinggi."
    },
    "goldenRules": [
      "Modal murni (can, could, may, might, must, should) dan \"had better\" selalu diikuti V1 polos TANPA \"to\" dan tanpa akhiran -s.",
      "Bedakan \"used to + V1\" (kebiasaan masa lalu) dari \"be/get used to + V-ing / Noun\" (sudah terbiasa sekarang).",
      "Pada email/surat sopan, gunakan \"Would you mind + V-ing?\" dan sertakan \"it\" pada \"I would appreciate it if you could...\"."
    ],
    "questions": [
      {
        "id": "q-m14-3",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "Choose the sentence that correctly distinguishes between \"needn't have done\" and didn't need to do:",
        "options": [
          "We needn't have printed the 100-page dossier because digital copies were already distributed beforehand.",
          "We needn't print the dossier yesterday as it was optional.",
          "We must not have printed the dossier since the client requested it.",
          "We didn't need to print the dossier, so we printed all 100 pages anyway."
        ],
        "correctAnswer": "We needn't have printed the 100-page dossier because digital copies were already distributed beforehand.",
        "explanation": "\"Needn't have V3\" berarti aksi tersebut sudah terlanjur dilakukan padahal sebenarnya tidak diperlukan. Sebaliknya, \"didn't need to do\" berarti tidak perlu dilakukan dan biasanya tidak jadi dilakukan.",
        "ruleReference": "Modul 25: Nuanced Past Necessity Modals",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-m14-2",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Which sentence correctly expresses logical deduction / high certainty in the past?",
        "options": [
          "The security cameras should record the unauthorized entry last night.",
          "The security cameras can have recorded the unauthorized entry last night.",
          "The security cameras had to have record the unauthorized entry last night.",
          "The security cameras must have recorded the unauthorized entry last night."
        ],
        "correctAnswer": "The security cameras must have recorded the unauthorized entry last night.",
        "explanation": "Untuk menyatakan kesimpulan logis yang sangat diyakini di masa lampau (high certainty deduction), formulanya adalah Must + have + Past Participle (V3).",
        "ruleReference": "Modul 25: Past Modals of Epistemic Deduction",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-m14-3b",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "Researchers _____ have discovered a new exoplanet in the habitable zone, though confirmation is pending.",
        "options": [
          "will",
          "shall",
          "might",
          "must"
        ],
        "correctAnswer": "might",
        "explanation": "\"Might\" mengekspresikan kemungkinan yang tidak pasti (epistemic modality of uncertainty). Konteks \"though confirmation is pending\" mengindikasikan ketidakpastian, sehingga \"might have discovered\" adalah pilihan tepat.",
        "ruleReference": "Modul 25: Epistemic Modals of Possibility",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-m15-1",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "The engineering team is used to _____ telemetry data under extreme weather conditions.",
        "options": [
          "analyze",
          "analyzing",
          "analysis",
          "analyzed"
        ],
        "correctAnswer": "analyzing",
        "explanation": "Setelah \"is used to\" (terbiasa), kata kerja wajib berbentuk Gerund (-ing) -> \"analyzing\".",
        "ruleReference": "Modul 25: Be Used To + Gerund",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-m15-2b",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "The government _____ stricter environmental regulations to combat rising carbon emission levels.",
        "options": [
          "is supposed implementing",
          "supposes to implement",
          "supposed implement",
          "is supposed to implement"
        ],
        "correctAnswer": "is supposed to implement",
        "explanation": "\"Be supposed to\" adalah semi-modal yang mengekspresikan ekspektasi atau obligasi eksternal. Strukturnya selalu: \"be supposed to + Bare Infinitive\".",
        "ruleReference": "Modul 25: Semi-Modal: Be Supposed To",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-m14-polite",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Pilih kalimat permintaan sopan yang paling akurat secara tata bahasa untuk TOEFL 2026 Write an Email:",
        "options": [
          "Would you mind to send me the updated seminar schedule before Friday?",
          "Would you mind sending me the updated seminar schedule before Friday?",
          "I would appreciate if you could to confirm my lab slot today.",
          "Could you please to share the revised reading list with our group?"
        ],
        "correctAnswer": "Would you mind sending me the updated seminar schedule before Friday?",
        "explanation": "\"Would you mind\" selalu diikuti Gerund (V-ing: \"sending\"), bukan \"to send\". Selain itu, \"Could you\" diikuti V1 polos (\"share\") dan \"appreciate\" membutuhkan objek \"it\" sebelum \"if\".",
        "ruleReference": "Modul 25: Permintaan Sopan untuk Email & Surat",
        "errorTag": "VERB-PATTERN"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m14-2",
        "flawedSentence": "You had better to consult your academic advisor before submitting.",
        "flawLocation": "had better to consult",
        "correctedSentence": "You had better consult your academic advisor before submitting.",
        "linguisticExplanation": "Frasa semi-modal \"had better\" wajib diikuti langsung oleh Bare Infinitive tanpa partikel \"to\" (had better consult ✔️, BUKAN had better to consult ❌).",
        "acceptedVariations": [],
        "errorTag": "VERB-PATTERN",
        "acceptedFixes": [
          "You had better consult your academic advisor before submitting"
        ]
      },
      {
        "id": "ec-m14-2",
        "flawedSentence": "Students must to submit their dissertations before the end of the academic year.",
        "flawLocation": "must to submit",
        "correctedSentence": "Students must submit their dissertations before the end of the academic year.",
        "linguisticExplanation": "Modal verbs SELALU diikuti Bare Infinitive tanpa \"to\". \"Must to submit\" adalah kesalahan struktural, gunakan langsung \"must submit\".",
        "errorTag": "VERB-PATTERN",
        "acceptedFixes": [
          "Students must submit their dissertations before the end of the academic year"
        ]
      },
      {
        "id": "ec-m15-2",
        "flawedSentence": "The new interns are used to work overtime during peak business season.",
        "flawLocation": "are used to work",
        "correctedSentence": "The new interns are used to working overtime during peak business season.",
        "linguisticExplanation": "\"Be used to\" (terbiasa dengan sesuatu) selalu diikuti Gerund (-ing form) atau Noun, BUKAN Base Infinitive. \"Are used to working\" = terbiasa bekerja.",
        "errorTag": "VERB-PATTERN",
        "acceptedFixes": [
          "The new interns are used to working overtime during peak business season"
        ]
      },
      {
        "id": "ec-m14-polite",
        "flawedSentence": "Would you mind to forward the updated lab schedule to our group?",
        "flawLocation": "to forward",
        "correctedSentence": "Would you mind forwarding the updated lab schedule to our group?",
        "linguisticExplanation": "Ungkapan permintaan sopan \"Would you mind\" wajib diikuti Gerund (V-ing: \"forwarding\"), bukan to-infinitive (\"to forward\").",
        "acceptedVariations": [
          "Could you forward the updated lab schedule to our group?"
        ],
        "acceptedFixes": [
          "Would you mind forwarding the updated lab schedule to our group",
          "Could you forward the updated lab schedule to our group"
        ],
        "errorTag": "VERB-PATTERN"
      }
    ]
  },
  {
    "id": "modul-17-participle-adjectives",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 26,
    "title": "Participle Adjectives: -ed vs -ing (Perasaan vs Karakteristik)",
    "subtitle": "Membedakan kondisi internal yang dialami subjek dengan sifat penyebab dari luar",
    "levelBadge": "Fase 3 (B1) · Modul 26",
    "estimatedMinutes": 20,
    "usedInExams": [
      "IELTS Writing T1-T2",
      "TOEFL 2026 Complete the Words",
      "IELTS Reading"
    ],
    "prerequisite": "Modul 25 (Modal Auxiliaries, Semi-Modals & Polite Requests untuk Email & Speaking)",
    "contentRevision": 2,
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat yang mengontraskan kata sifat berakhiran -ing (sifat penyebab: interesting, tiring, confusing) dan -ed (perasaan yang dialami orang: interested, tired, confused).",
      "exampleStarter": "The morning workshop was surprisingly engaging. Most participants felt motivated after the discussion. I was confused by the confusing street signs near the station.",
      "rubricChecks": [
        "Akhiran '-ed' dipakai untuk perasaan yang dialami manusia ('I am interested/bored/confused').",
        "Akhiran '-ing' dipakai untuk hal/orang yang memicu perasaan itu ('an interesting book', 'a tiring trip').",
        "Preposisi pasangan tepat ('interested in', 'surprised by', 'bored with')."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Pernahkah seseorang bermaksud berkata 'Saya bosan', tetapi malah mengucapkan 'I am boring' (yang berarti 'Saya orang yang membosankan')? Kesalahan satu akhiran antara -ing dan -ed ini langsung membalikkan makna kalimat secara total.\n\nDi modul ini, kamu akan menguasai logika sebab-akibat Participle Adjectives (-ing untuk sifat penyebab vs -ed untuk perasaan yang dialami), membangun Compound Participle Adjectives akademik yang tepat tanpa salah bentuk irregular ('widespread', bukan 'wide-spreaded'), membedakan participle adjective dari kata kerja utama, serta menuntaskan jebakan terjemahan klasik penutur Indonesia.",
    "coreConceptSummary": "Participle Adjectives berasal dari kata kerja yang dialihfungsikan menjadi kata sifat dengan dua kutub makna jelas: akhiran -ing (Present Participle) mendeskripsikan PENYEBAB atau karakteristik yang memancarkan efek ('an exhausting symposium', 'a fascinating lecture'), sedangkan akhiran -ed (Past Participle) mendeskripsikan PENERIMA atau perasaan internal yang dialami makhluk hidup ('exhausted delegates', 'a confused audience', 'deeply impressed members').\n\nDalam tulisan akademik B1-C1, kuasai pula Compound Participle Adjectives seperti 'well-documented', 'fast-growing', 'cost-effective', dan 'widespread' (waspadai verba tak beraturan seperti spread -> tetap 'widespread', bukan 'wide-spreaded'). Selalu periksa apakah subjek kalimat sedang MERASAKAN emosi (-ed) atau MENYEBABKAN kesan (-ing).",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Logika '-ing' (Penyebab/Karakteristik) vs '-ed' (Penerima/Perasaan)",
        "explanation": "Aturan paling mudah untuk mengingat Participle Adjectives adalah arah panah sebab-akibat: sesuatu yang MEMBUAT orang merasa sesuatu memakai akhiran '-ing' (boring, confusing, exhausting, fascinating, encouraging), sedangkan pihak yang MERASAKAN efek internal tersebut memakai akhiran '-ed' (bored, confused, exhausted, fascinated, impressed). Karena benda mati atau acara tidak memiliki emosi, acara seperti 'lecture' atau 'symposium' hampir selalu berpasangan dengan '-ing', sementara 'audience', 'students', atau 'delegates' memakai '-ed' ketika menggambarkan perasaan mereka.",
        "formula": "Penyebab / Karakteristik -> V-ing (confusing, fascinating) | Perasaan Internal yang Dialami -> V-ed (confused, fascinated, impressed)",
        "examples": [
          {
            "sentence": "The exhausting symposium left all participating delegates completely exhausted.",
            "translation": "Simposium yang melelahkan tersebut membuat seluruh delegasi yang hadir merasa sangat kelelahan.",
            "note": "exhausting = sifat simposium (penyebab); exhausted = kondisi fisik yang dialami para delegasi.",
            "isCorrect": true
          },
          {
            "sentence": "The fascinated audience listened intently to the fascinating lecture on neuroscience.",
            "translation": "Audiens yang terpukau itu menyimak dengan saksama kuliah ilmu saraf yang memukau tersebut.",
            "note": "fascinated (perasaan audiens) vs fascinating (daya tarik kuliah).",
            "isCorrect": true
          },
          {
            "sentence": "The committee members were deeply impressed by the unprecedented trial outcomes.",
            "translation": "Anggota komite sangat terkesan oleh hasil uji coba yang belum pernah terjadi sebelumnya tersebut.",
            "note": "impressed = perasaan kagum yang dialami anggota komite (penerima efek).",
            "isCorrect": true
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Compound Participle Adjectives Akademik & Bentuk Irregular",
        "explanation": "Penulisan akademik tingkat tinggi sangat mengandalkan Compound Participle Adjectives (kata sifat majemuk berpenghubung tanda hubung/hyphen di depan nomina) untuk memadatkan informasi secara elegan: pola 'Adverb/Adj + V3' untuk makna pasif ('well-documented evidence', 'widely recognized standard', 'data-driven policy') dan 'Adverb/Adj + V-ing' untuk makna aktif ('fast-growing economy', 'long-lasting impact'). Hati-hati terhadap kata kerja tak beraturan (Irregular Verbs): bentuk V3 dari 'spread' tetap 'spread' (sehingga menjadi 'widespread', BUKAN 'wide-spreaded'), 'write' menjadi 'well-written', dan 'know' menjadi 'well-known'.",
        "formula": "Makna Pasif: [Adverb/Noun + V3] (well-documented, data-driven, widespread) | Makna Aktif: [Adj/Adv + V-ing] (fast-growing, time-saving)",
        "examples": [
          {
            "sentence": "The policy produced widespread economic consequences across the coastal region.",
            "translation": "Kebijakan tersebut menimbulkan konsekuensi ekonomi yang meluas di seluruh kawasan pesisir.",
            "note": "widespread (satu kata, V3 irregular dari spread; jangan pernah menulis 'wide-spreaded').",
            "isCorrect": true
          },
          {
            "sentence": "Urban planners favor cost-effective, well-documented interventions for flood mitigation.",
            "translation": "Perencana kota lebih menyukai intervensi yang hemat biaya dan terdokumentasi dengan baik untuk mitigasi banjir.",
            "note": "Compound adjectives di depan nomina dihubungkan tanda hubung (hyphen).",
            "isCorrect": true
          },
          {
            "sentence": "Fast-growing metropolitan areas require sustained investment in public rail networks.",
            "translation": "Kawasan metropolitan yang tumbuh cepat memerlukan investasi berkelanjutan pada jaringan kereta publik.",
            "note": "fast-growing = compound present participle (makna aktif: kawasan yang tumbuh cepat).",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The policy resulted in a wide-spreaded economic consequence across the region.",
          "correctSentence": "The policy resulted in widespread economic consequences across the region.",
          "linguisticReason": "Kata kerja 'spread' adalah irregular verb (spread - spread - spread) sehingga tidak pernah mengambil akhiran '-ed'; bentuk kata sifat bakunya adalah 'widespread'."
        }
      },
      {
        "stepNumber": "03",
        "title": "Membedakan Participle Adjective dari Kata Kerja Utama",
        "explanation": "Bentuk -ing dan -ed bisa berfungsi sebagai bagian dari Kata Kerja Utama (Continuous atau Passive Verb) maupun sebagai Participle Adjective murni setelah Linking Verb. Cara membedakannya jelas: Participle Adjective dapat dimodifikasi oleh kata penguat sifat seperti 'very', 'deeply', atau 'completely' ('was completely confused', 'were deeply impressed') dan bisa berdiri di depan kata benda ('a convincing argument'). Sebaliknya, ketika menyatakan tindakan aktif yang sedang dikerjakan pada objek ('The lecture is confusing the students'), '-ing' berperan sebagai Verb Continuous.",
        "formula": "Participle Adjective: [be/seem/feel] + (very/deeply/completely) + V-ed / V-ing | Verb Continuous: [be] + V-ing + Direct Object",
        "examples": [
          {
            "sentence": "The audience was completely confused by the complexity of the quantum physics lecture.",
            "translation": "Audiens benar-benar bingung oleh kerumitan kuliah fisika kuantum tersebut.",
            "note": "completely confused = Participle Adjective menerangkan kondisi mental audiens.",
            "isCorrect": true
          },
          {
            "sentence": "The ambiguous diagrams are confusing first-year students during the lab session.",
            "translation": "Diagram yang ambigu tersebut sedang membingungkan mahasiswa tahun pertama selama sesi praktikum.",
            "note": "are confusing + Direct Object (first-year students) = Present Continuous Verb (aksi aktif).",
            "isCorrect": true
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Mematahkan Jebakan Klasik Penutur Indonesia (Boring/Bored, Confusing/Confused)",
        "explanation": "Dalam bahasa Indonesia, kita sering mendengar terjemahan campur aduk seperti 'membosankan' vs 'bosan' atau 'membingungkan' vs 'bingung'. Ingat bahwa orang BOLEH memakai '-ing' hanya jika orang tersebut memang MENYEBABKAN perasaan itu pada orang lain ('The speaker was boring' = pembicara itu membosankan bagi pendengar). Namun, jika yang kamu maksud adalah orang tersebut MERASA bosan atau bingung, wajib gunakan '-ed' ('The attendees were bored', 'The students were confused'). Sebaliknya, materi pelajaran atau kuliah tidak bisa 'merasa bosan', sehingga kuliah selalu 'boring', bukan 'bored'.",
        "formula": "Uji Arti Cepat: [Subjek] membuat orang lain merasa ... -> -ING | [Subjek] sendiri yang merasakan ... -> -ED",
        "examples": [
          {
            "sentence": "The students were very confused by the ambiguous lecture notes.",
            "translation": "Para mahasiswa sangat bingung oleh catatan kuliah yang ambigu tersebut.",
            "note": "Mahasiswa yang mengalami kebingungan -> confused (bukan confusing).",
            "isCorrect": true
          },
          {
            "sentence": "The conference attendees were visibly bored because the keynote speech was boring.",
            "translation": "Para peserta konferensi tampak bosan karena pidato utamanya membosankan.",
            "note": "attendees = bored (merasakan bosan); speech = boring (menyebabkan rasa bosan).",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The lecture on neuroscience was bored, and the attendees were very boring.",
          "correctSentence": "The lecture on neuroscience was boring, and the attendees were very bored.",
          "linguisticReason": "Kuliah adalah penyebab rasa bosan ('boring'), sedangkan peserta konferensi adalah pihak yang merasakan kebosanan ('bored')."
        },
        "commonPitfall": "Mengira kata sifat berakhiran -ed selalu berarti 'waktu lampau'. Pada 'The students are confused right now', akhiran -ed bukan penanda Past Tense, melainkan Participle Adjective kondisi perasaan."
      }
    ],
    "examBridge": {
      "ieltsApplication": "Membedakan kata sifat -ed (perasaan) dan -ing (penyebab) mencegah kesalahan makna yang langsung terasa pada kriteria Lexical Resource dan Grammatical Range and Accuracy di IELTS Speaking dan Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Take an Interview dan Build a Sentence, skala 1.0-6.0) secara rutin menguji pasangan participle modifier seperti bored/boring dan confused/confusing.",
      "scoringImpact": "Menghilangkan kesalahan makna klasik seperti 'I am very interesting in...' yang mengubah maksud kalimat."
    },
    "goldenRules": [
      "Gunakan -ed bila subjek MENERIMA/MERASAKAN emosi atau kondisi internal.",
      "Gunakan -ing bila subjek MENJADI PENYEBAB atau memiliki karakteristik tersebut."
    ],
    "questions": [
      {
        "id": "q-m17-3",
        "category": "Sentence Architecture",
        "difficulty": "Lanjutan",
        "question": "Identify the sentence with an incorrectly formed participle compound adjective:",
        "options": [
          "The policy resulted in a wide-spreaded economic consequence across the region.",
          "The university constructed a state-of-the-art, purpose-built laboratory.",
          "The policy resulted in a widespread economic consequence across the region.",
          "The report highlighted several forward-thinking strategies."
        ],
        "correctAnswer": "The policy resulted in a wide-spreaded economic consequence across the region.",
        "explanation": "\"Spread\" adalah irregular verb dengan bentuk V3 yang tetap \"spread\" (bukan spreaded ❌). Bentuk compound adjective yang benar adalah \"widespread\" atau \"wide-spread\".",
        "ruleReference": "Modul 26: Irregular Participle Compounds",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m17-2",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Choose the sentence that correctly uses -ing and -ed participle adjectives:",
        "options": [
          "The exhausting symposium left all participating delegates completely exhausted.",
          "The exhausted symposium left all participating delegates completely exhausting.",
          "The exhausting symposium left all participated delegates completely exhausted.",
          "The exhausted symposium left all exhausting delegates completely participated."
        ],
        "correctAnswer": "The exhausting symposium left all participating delegates completely exhausted.",
        "explanation": "-ing participle (exhausting) mendeskripsikan sifat simposium yang menguras energi (penyebab). -ed participle (exhausted) mendeskripsikan kondisi emosi/fisik delegasi yang terkuras energinya (penerima efek). Participating adalah active present participle.",
        "ruleReference": "Modul 26: Active vs Passive Participle Adjectives",
        "errorTag": "PASSIVE-VOICE"
      },
      {
        "id": "q-m17-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "The committee members were deeply _____ by the unprecedented trial outcomes.",
        "options": [
          "impressing",
          "impression",
          "impressed",
          "impressive"
        ],
        "correctAnswer": "impressed",
        "explanation": "Para anggota komite adalah pihak yang merasakan kekaguman (receiver of emotion) -> \"impressed\".",
        "ruleReference": "Modul 26: Participle Adjectives -ed",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m17-2b",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "The audience was completely _____ by the complexity of the quantum physics lecture.",
        "options": [
          "confusing",
          "confuse",
          "confusion",
          "confused"
        ],
        "correctAnswer": "confused",
        "explanation": "\"Confused\" (-ed participle adjective) mendeskripsikan kondisi internal/perasaan yang dialami oleh subjek (the audience). Sebaliknya, \"confusing\" (-ing) digunakan untuk sesuatu yang MENYEBABKAN kebingungan.",
        "ruleReference": "Modul 26: -ed vs -ing Participle Adjectives (Internal State)",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m17-3b",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "Which sentence correctly uses BOTH -ed and -ing participle adjectives?",
        "options": [
          "The fascinating researcher was fascinated by the results of her own study.",
          "The fascinated audience listened to the fascinating lecture on neuroscience.",
          "The fascinated researcher presented fascinating new findings to the board.",
          "The fascinating findings made the researcher feel fascinated and curious."
        ],
        "correctAnswer": "The fascinated audience listened to the fascinating lecture on neuroscience.",
        "explanation": "\"Fascinated\" (keadaan yang dirasakan audiens) dan \"fascinating\" (karakteristik yang dimiliki ceramah yang menyebabkan kekaguman) keduanya digunakan secara tepat sesuai fungsinya masing-masing.",
        "ruleReference": "Modul 26: Participle Adjective Disambiguation",
        "errorTag": "WORD-FORM"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m17-2",
        "flawedSentence": "The students were very confusing by the ambiguous lecture notes.",
        "flawLocation": "were very confusing",
        "correctedSentence": "The students were very confused by the ambiguous lecture notes.",
        "linguisticExplanation": "Subjek \"The students\" adalah pihak yang merasakan kebingungan (penerima efek), sehingga membutuhkan Past Participle adjective confused.",
        "acceptedVariations": [],
        "errorTag": "WORD-FORM",
        "acceptedFixes": [
          "The students were very confused by the ambiguous lecture notes"
        ]
      },
      {
        "id": "ec-m17-1",
        "flawedSentence": "The conference attendees were very boring during the lengthy speech.",
        "flawLocation": "boring",
        "correctedSentence": "The conference attendees were very bored during the lengthy speech.",
        "linguisticExplanation": "Peserta konferensi merasakan kebosanan, sehingga harus menggunakan -ed Adjective \"bored\" (bukan \"boring\" yang berarti mereka yang membosankan).",
        "errorTag": "WORD-FORM",
        "acceptedFixes": [
          "The conference attendees were very bored during the lengthy speech"
        ]
      },
      {
        "id": "ec-m17-2",
        "flawedSentence": "The lecture on neuroscience was bored, and many students left early.",
        "flawLocation": "was bored",
        "correctedSentence": "The lecture on neuroscience was boring, and many students left early.",
        "linguisticExplanation": "\"Boring\" mendeskripsikan SUMBER yang menyebabkan kebosanan (karakteristik ceramah). \"Bored\" mendeskripsikan kondisi INTERNAL seseorang. Ceramah tidak bisa \"merasa bored\".",
        "errorTag": "WORD-FORM",
        "acceptedFixes": [
          "The lecture on neuroscience was boring, and many students left early"
        ]
      }
    ]
  },
  {
    "id": "modul-18-comparative-superlative",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 27,
    "title": "Comparative & Superlative Degrees & Proportional Structures",
    "subtitle": "Komparasi presisi, larangan double comparative, dan pola \"The more... the more...\"",
    "levelBadge": "Fase 3 (B1) · Modul 27",
    "estimatedMinutes": 25,
    "usedInExams": [
      "IELTS Writing T1",
      "IELTS Speaking P3",
      "TOEFL 2026 Academic Discussion"
    ],
    "prerequisite": "Modul 26 (Participle Adjectives: -ed vs -ing (Perasaan vs Karakteristik))",
    "contentRevision": 2,
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat perbandingan: satu comparative yang bersih tanpa double comparative ('faster', bukan 'more faster'), satu perbandingan proporsional ('The more..., the more...'), dan satu perbandingan yang logis ('that of / those of').",
      "exampleStarter": "Taking the commuter train is much faster than driving in rush hour. The earlier we start the project, the smoother the review will be. The climate in Bandung is cooler than that of Jakarta.",
      "rubricChecks": [
        "Tidak ada double comparative ('more faster', 'more superior') dan memakai 'superior to' (bukan 'superior than').",
        "Struktur proporsional memakai artikel 'The' di kedua sisi ('The more..., the more...').",
        "Kedua hal yang dibandingkan setara jenisnya (misalnya iklim dibandingkan dengan iklim memakai 'that of')."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Dalam IELTS Academic Writing Task 1 (membandingkan grafik dan tren) maupun esai argumentatif TOEFL iBT, kamu terus-menerus membandingkan dua data, tren, atau kebijakan. Namun, perbandingan bahasa Inggris memiliki empat jebakan teknis yang kerap menurunkan ketepatan tata bahasa: Double Comparative ('more faster'), komparatif Latin ('superior than'), kelupaan 'the' pada pola proporsional ('The more..., the more...'), serta perbandingan tidak logis yang membandingkan benda dengan tempatnya.\n\nDi modul ini, kamu akan menguasai aturan pembentukan komparatif dan superlatif bersih, penguat derajat dan rasio data akademik, pola proporsional paralel ('The larger..., the more accurate...'), serta substitusi logis 'that of / those of'.",
    "coreConceptSummary": "Bentuk komparatif mengikuti jumlah suku kata: kata pendek memakai akhiran -er ('faster', 'larger') dan kata panjang memakai 'more' ('more effective', 'more complex'). DILARANG menggabungkan keduanya menjadi Double Comparative ('more faster' salah). Perhatikan pula komparatif berakar Latin (superior, inferior, prior, senior, junior) yang tidak memakai 'more' dan selalu berpasangan dengan 'to' ('superior to', BUKAN 'more superior than').\n\nGunakan penguat akademik yang terukur ('far more effective', 'significantly higher', 'marginally lower') serta rasio ('twice as high as'). Struktur komparatif proporsional wajib diawali 'The + comparative' di KEDUA klausa ('The more rigorous the design is, the more reliable the data becomes'). Terakhir, pastikan entitas yang dibandingkan setara (parallel) memakai 'that of' (tunggal) atau 'those of' (jamak): 'The tuition fee at private universities is higher than that of public institutions'.",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Aturan Bentuk, Anti-Double Comparative & Komparatif Latin ('Superior to')",
        "explanation": "Kata sifat 1 suku kata (dan 2 suku kata berakhiran -y) membentuk komparatif/superlatif dengan '-er / -est' (fast -> faster -> the fastest; heavy -> heavier), sedangkan kata sifat 2+ suku kata memakai 'more / the most' (effective -> more effective). Bentuk tak beraturan wajib dihafal (good -> better -> best; bad -> worse -> worst; far -> farther/further). Hindari dua kesalahan utama: (1) Double Comparative, yaitu memasang 'more' sekaligus '-er' ('more faster' salah; gunakan 'faster' atau 'far faster'); (2) Komparatif berakar Latin seperti superior, inferior, prior, senior, dan junior SUDAH bermakna lebih, sehingga DILARANG diberi 'more' dan WAJIB memakai preposisi 'to' (bukan 'than').",
        "formula": "1 suku kata: Adj + -er + than | 2+ suku kata: more + Adj + than | Latin: superior / inferior / prior + TO (TANPA more, TANPA than)",
        "examples": [
          {
            "sentence": "The new algorithm is significantly faster than the legacy model.",
            "translation": "Algoritma baru tersebut jauh lebih cepat dibandingkan model lama.",
            "note": "faster (bukan 'more faster'); penguat derajatnya memakai 'significantly' atau 'far'.",
            "isCorrect": true
          },
          {
            "sentence": "The new drug proved far more effective than the previous formulation.",
            "translation": "Obat baru tersebut terbukti jauh lebih efektif daripada formulasi sebelumnya.",
            "note": "'far' menguatkan 'more effective' secara sah tanpa double comparative.",
            "isCorrect": true
          },
          {
            "sentence": "This statistical methodology is superior to the previous one in terms of accuracy.",
            "translation": "Metodologi statistik ini lebih unggul daripada metodologi sebelumnya dalam hal akurasi.",
            "note": "superior TO (tanpa 'more' dan tanpa 'than').",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "This statistical software is more superior than the legacy version and runs more faster.",
          "correctSentence": "This statistical software is superior to the legacy version and runs faster.",
          "linguisticReason": "'Superior' sudah mengandung makna komparatif dan wajib berpasangan dengan 'to' (bukan 'more ... than'), sedangkan 'faster' sudah komparatif sehingga dilarang ditambah 'more'."
        }
      },
      {
        "stepNumber": "02",
        "title": "Equative ('as...as') & Penguat Derajat Akademik untuk Pelaporan Data",
        "explanation": "Saat membandingkan dua angka yang setara atau hampir setara, gunakan pola 'as + Adjective/Adverb + as' (bentuk negatif: 'not as ... as' atau 'not nearly as ... as'). Agar deskripsi data IELTS Task 1 dan TOEFL terasa presisi, jangan hanya memakai 'more' polos; tambahkan penanda besar kecilnya selisih: selisih besar ('significantly / substantially / considerably / far + comparative'), selisih tipis ('slightly / marginally / fractionally + comparative'), atau hampir sama ('almost / nearly as ... as').",
        "formula": "Setara: (nearly / not) as + Adj/Adv + as | Selisih Besar: far / significantly + Comp | Selisih Kecil: marginally / slightly + Comp",
        "examples": [
          {
            "sentence": "Solar installation costs in 2025 were substantially lower than those recorded a decade earlier.",
            "translation": "Biaya pemasangan panel surya pada tahun 2025 jauh lebih rendah dibandingkan angka yang tercatat satu dekade sebelumnya.",
            "note": "'substantially lower' memberi presisi skala selisih pada pelaporan grafik.",
            "isCorrect": true
          },
          {
            "sentence": "Regional rail ridership was marginally higher in Q4, though it remained not nearly as high as air travel.",
            "translation": "Jumlah penumpang kereta regional sedikit lebih tinggi pada kuartal keempat, meskipun masih jauh di bawah perjalanan udara.",
            "note": "Menggabungkan 'marginally higher' (selisih tipis) dan 'not nearly as high as' (selisih negatif besar).",
            "isCorrect": true
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Komparatif Proporsional ('The more..., the more...') & Rasio Data",
        "explanation": "Untuk menyatakan hubungan sebab-akibat yang bergerak berbanding lurus atau berbanding terbalik, gunakan Struktur Komparatif Proporsional: kedua klausa WAJIB dibuka dengan 'The + Comparative' yang dipisahkan tanda koma ('The larger the dataset, the more accurate the predictions become'). Jangan pernah menghilangkan kata 'The' di salah satu sisi atau menaruh bentuk dasar (bukan komparatif) setelahnya. Selain itu, untuk rasio kelipatan data, gunakan pola 'twice / three times / half + as + Adj + as' ('twice as high as', bukan 'twice higher than' dalam gaya akademik formal).",
        "formula": "The + [Comparative A] + (S + V), the + [Comparative B] + (S + V) | Rasio: twice / three times + as + Adj + as",
        "examples": [
          {
            "sentence": "The more rigorous the experimental design is, the more reliable the resulting data becomes.",
            "translation": "Semakin ketat desain eksperimennya, semakin andal data yang dihasilkan.",
            "note": "Keduanya dibuka 'The + comparative' (The more rigorous ..., the more reliable ...).",
            "isCorrect": true
          },
          {
            "sentence": "The larger the dataset, the more accurate the neural network predictions become.",
            "translation": "Semakin besar kumpulan datanya, semakin akurat prediksi jaringan saraf tersebut.",
            "note": "Kata kerja 'is' pada klausa pertama boleh dihilangkan secara ringkas ('The larger the dataset').",
            "isCorrect": true
          },
          {
            "sentence": "The more the researchers analyzed the data, the more complex patterns they discovered.",
            "translation": "Semakin sering para peneliti menganalisis data tersebut, semakin kompleks pola yang mereka temukan.",
            "note": "Komparatif proporsional dengan kata keterangan ('The more...') dan frasa benda ('the more complex patterns').",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Menulis 'More large the dataset, more accurate...' tanpa kata 'The' di awal masing-masing klausa."
      },
      {
        "stepNumber": "04",
        "title": "Perbandingan Logis (Parallel Comparison) & Substitusi 'That of / Those of'",
        "explanation": "Salah satu kesalahan paling halus di level B2-C1 adalah Illogical Comparison: membandingkan dua entitas yang tidak sejenis. Perhatikan kalimat cacat: 'The tuition fee at private universities is higher than public institutions.' Kalimat ini keliru membandingkan 'biaya kuliah' dengan 'institusi publiknya'! Agar logis dan ringkas tanpa mengulang kata benda yang sama, gunakan kata ganti penunjuk 'that of' (untuk kata benda tunggal/uncountable) dan 'those of' (untuk kata benda jamak).",
        "formula": "Tunggal/Uncountable: [Noun A] ... than THAT OF [Noun B] | Jamak: [Nouns A] ... than THOSE OF [Noun B]",
        "examples": [
          {
            "sentence": "The tuition fee at private universities is significantly higher than that of public institutions.",
            "translation": "Biaya kuliah di universitas swasta jauh lebih tinggi dibandingkan biaya kuliah di institusi negeri.",
            "note": "'that of' menggantikan 'the tuition fee of' (tunggal) agar perbandingannya setara.",
            "isCorrect": true
          },
          {
            "sentence": "Carbon emissions in industrial zones remain far higher than those of rural municipalities.",
            "translation": "Emisi karbon di kawasan industri tetap jauh lebih tinggi dibandingkan emisi karbon di wilayah pedesaan.",
            "note": "'those of' menggantikan kata benda jamak 'carbon emissions'.",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The tuition fee at private universities is significantly higher than public institutions.",
          "correctSentence": "The tuition fee at private universities is significantly higher than that of public institutions.",
          "linguisticReason": "Perbandingan harus menyandingkan dua hal sejenis: 'tuition fee' (biaya) harus dibandingkan dengan 'that of public institutions' (biaya di institusi negeri), bukan dengan bangunannya."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Kemampuan membandingkan data secara akurat, termasuk perbandingan paralel ('The more..., the more...') dan rujukan logis ('that of'), mendukung kriteria Task Achievement dan Grammatical Range and Accuracy pada IELTS Writing Task 1.",
      "toeflApplication": "TOEFL iBT 2026 (Academic Discussion dan Build a Sentence, skala 1.0-6.0) sering menguji larangan double comparative ('more faster') dan perbandingan logis.",
      "scoringImpact": "Meningkatkan ketepatan kalimat perbandingan data dan variasi struktur majemuk."
    },
    "goldenRules": [
      "Jangan pernah menggabungkan \"more\" dengan akhiran \"-er\" (more faster ❌).",
      "Struktur proporsional paralel WAJIB diawali \"The\" pada kedua klausa (The higher..., the faster...)."
    ],
    "questions": [
      {
        "id": "q-m18-3",
        "category": "Sentence Architecture",
        "difficulty": "Lanjutan",
        "question": "Identify the sentence that avoids an illogical comparison / faulty parallelism:",
        "options": [
          "The tuition fee at private universities is significantly higher than that of public institutions.",
          "The tuition fee at private universities is significantly higher than public institutions.",
          "The climate in tropical regions is more humid than temperate regions.",
          "Her research methodology is much more comprehensive than her advisor."
        ],
        "correctAnswer": "The tuition fee at private universities is significantly higher than that of public institutions.",
        "explanation": "Membandingkan tuition fee (biaya) dengan institutions (lembaga) adalah kesalahan Illogical Comparison. Wajib menggunakan kata ganti penunjuk \"that of\" untuk merujuk kembali ke \"the tuition fee\".",
        "ruleReference": "Modul 27: Illogical Comparison and Pronoun Substitution",
        "errorTag": "PARALLELISM"
      },
      {
        "id": "q-m18-2",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Which sentence correctly demonstrates the double comparative / proportional correlation pattern?",
        "options": [
          "The most rigorous the experimental design is, the most reliable the data becomes.",
          "More rigorous the experimental design, the more reliable the data.",
          "The more rigorous the experimental design is, the more reliable the resulting data becomes.",
          "The more rigorous the experimental design, more reliable the resulting data becomes."
        ],
        "correctAnswer": "The more rigorous the experimental design is, the more reliable the resulting data becomes.",
        "explanation": "Pola perbandingan korelatif (Proportional Comparative) wajib menggunakan struktur paralel: The + Comparative ..., the + Comparative ....",
        "ruleReference": "Modul 27: Parallel Proportional Comparatives",
        "errorTag": "PARALLELISM"
      },
      {
        "id": "q-m18-1",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "_____ the dataset, the more accurate the neural network predictions become.",
        "options": [
          "Larger",
          "As large as",
          "The most large",
          "The larger"
        ],
        "correctAnswer": "The larger",
        "explanation": "Struktur perbandingan proporsional paralel menuntut pola \"The + comparative\" di kedua sisi -> \"The larger\".",
        "ruleReference": "Modul 27: Proportional Comparative Structure",
        "errorTag": "PARALLELISM"
      },
      {
        "id": "q-m18-2b",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "_____ the researchers analyzed the data, _____ patterns they discovered.",
        "options": [
          "More / more complex",
          "The more / the more complex",
          "More / the more complex",
          "The more / more complex"
        ],
        "correctAnswer": "The more / the more complex",
        "explanation": "Pola komparasi proporsional \"The more... the more...\" digunakan untuk menyatakan bahwa dua hal berubah secara bersamaan. Kedua klausa harus diawali \"the + comparative form\".",
        "ruleReference": "Modul 27: Proportional Comparative Structure",
        "errorTag": "PARALLELISM"
      },
      {
        "id": "q-m18-3b",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "Select the sentence that correctly uses a comparative without the prohibited double comparative error:",
        "options": [
          "The analysis was the most comprehensive and the most detailed ever conducted.",
          "The experiment produced more better results than anticipated.",
          "This approach is more simpler and more faster to implement.",
          "The new drug proved far more effective than the previous formulation."
        ],
        "correctAnswer": "The new drug proved far more effective than the previous formulation.",
        "explanation": "\"Far more effective\" menggunakan intensifier \"far\" dengan comparative \"more effective\", sepenuhnya benar. Pilihan lain mengandung Double Comparative error: \"more better\" dan \"more simpler/faster\" adalah kesalahan utama.",
        "ruleReference": "Modul 27: Double Comparative Prohibition",
        "errorTag": "WORD-FORM"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m18-2",
        "flawedSentence": "This statistical software is more superior than the legacy version.",
        "flawLocation": "more superior than",
        "correctedSentence": "This statistical software is superior to the legacy version.",
        "linguisticExplanation": "Adjektiva asal Latin (superior, inferior, senior, junior, prior) sudah bermakna komparatif inheren (tidak boleh didahului \"more\") dan berkolokasi dengan preposisi to (BUKAN than).",
        "acceptedVariations": [],
        "errorTag": "WORD-FORM",
        "acceptedFixes": [
          "This statistical software is superior to the legacy version"
        ]
      },
      {
        "id": "ec-m18-1",
        "flawedSentence": "The new algorithm is more faster than the legacy model.",
        "flawLocation": "more faster",
        "correctedSentence": "The new algorithm is faster than the legacy model.",
        "linguisticExplanation": "\"Fast\" adalah kata sifat 1 suku kata. Dilarang menggabungkan \"more\" dengan akhiran \"-er\" (double comparative).",
        "acceptedVariations": [
          "The new algorithm is much faster than the legacy model."
        ],
        "errorTag": "WORD-FORM",
        "acceptedFixes": [
          "The new algorithm is much faster than the legacy model.",
          "The new algorithm is faster than the legacy model"
        ]
      },
      {
        "id": "ec-m18-2",
        "flawedSentence": "This new methodology is more superior to the previous one in terms of accuracy.",
        "flawLocation": "more superior",
        "correctedSentence": "This new methodology is superior to the previous one in terms of accuracy.",
        "linguisticExplanation": "\"Superior\" sudah mengandung makna komparatif. Menambahkan \"more\" menghasilkan Double Comparative Error. Gunakan \"superior to\" tanpa \"more\".",
        "errorTag": "WORD-FORM",
        "acceptedFixes": [
          "This new methodology is superior to the previous one in terms of accuracy"
        ]
      }
    ]
  },
  {
    "id": "modul-19-adverbs-placement",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 28,
    "title": "Adverbs & Adverbial Placement (Manner, Frequency, Degree & Sentence Adverbs)",
    "subtitle": "Posisi penempatan kata keterangan dan larangan memisahkan Verb dari Direct Object",
    "levelBadge": "Fase 3 (B1) · Modul 28",
    "estimatedMinutes": 25,
    "usedInExams": [
      "IELTS Writing T1-T2",
      "TOEFL 2026 Build a Sentence",
      "IELTS Speaking P1-P3"
    ],
    "prerequisite": "Modul 27 (Comparative & Superlative Degrees & Proportional Structures)",
    "contentRevision": 2,
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat yang menempatkan adverb of frequency (always, seldom, rarely) dan adverb of manner (carefully, clearly) di posisi yang alami tanpa memisahkan kata kerja dari objek langsungnya.",
      "exampleStarter": "Our team always reviews client feedback before Friday. She explained the new policy clearly during the briefing. The city has seldom experienced such cool mornings in August.",
      "rubricChecks": [
        "Adverb of frequency berada sebelum kata kerja utama atau setelah kata kerja bantu pertama ('has seldom experienced').",
        "Adverb of manner tidak diselipkan di antara kata kerja dan objek langsung ('explained the policy clearly', bukan 'explained clearly the policy').",
        "Kata keterangan cara yang memodifikasi kata kerja memakai bentuk adverb ('carefully'), bukan adjective ('careful')."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Dalam bahasa Indonesia, kita leluasa menyelipkan kata keterangan hampir di mana saja: 'Peneliti menjelaskan dengan jelas rumus matematika itu.' Jika urutan itu dipindahkan mentah-mentah ke bahasa Inggris ('The researcher explained clearly the mathematical formula'), struktur kalimat langsung terdengar salah karena memotong ikatan erat antara Kata Kerja Transitif dan Objek Langsungnya.\n\nDi modul ini, kamu akan menguasai peta posisi resmi berbagai jenis adverbia (Frequency, Manner, Degree), mematuhi larangan memisahkan Verb dari Direct Object, membedakan Flat Adverbs (hard/hardly, late/lately) dari adverb -ly, serta memahami nuansa Split Infinitive dan Sentence/Stance Adverbs untuk penulisan formal IELTS dan TOEFL iBT.",
    "coreConceptSummary": "Posisi adverbia bergantung pada jenisnya: Adverbs of Frequency (always, often, seldom, rarely) menempati Mid-Position: SEBELUM kata kerja utama ('always submit'), SESUDAH 'to be', dan SESUDAH kata bantu (auxiliary) pertama ('has seldom recorded'). Adverbs of Manner (carefully, thoroughly, clearly) boleh ditempatkan sebelum kata kerja ('thoroughly examined') atau sesudah objek lengkap ('described the process clearly'), tetapi DILARANG diselipkan di antara Kata Kerja dan Objek Langsungnya ('described clearly the process' salah).\n\nGunakan bentuk Adverb '-ly' (bukan Adjective) untuk menerangkan cara aksi ('explained ... carefully', bukan 'explained careful'), namun kenali Flat Adverbs yang bentuknya tanpa '-ly' dan berubah makna bila diberi '-ly' (hard vs hardly; late vs lately). Pada gaya akademik sangat formal, hindari membelah infinitive ('to examine the allegations thoroughly') dan selalu pasang koma setelah Sentence/Stance Adverbs di awal kalimat ('Significantly,', 'Consequently,').",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Posisi Baku Adverbia: Frequency (Mid-Position), Manner & Degree",
        "explanation": "Aturan posisi adverbia sangat terstruktur. Pertama, Adverbs of Frequency (always, usually, often, seldom, rarely, never) berada di Mid-Position dengan tiga patokan tepat: (a) SEBELUM kata kerja utama tunggal ('The researchers always submit...'); (b) SESUDAH bentuk 'to be' ('The data is rarely complete'); dan (c) tepat SESUDAH auxiliary pertama bila ada lebih dari satu kata kerja bantu ('The department has seldom recorded...'). Kedua, Adverbs of Manner yang singkat untuk penekanan akademik juga sangat alami diletakkan sebelum kata kerja utama ('thoroughly examined', 'carefully positioned') atau di akhir setelah objek.",
        "formula": "Frequency: S + Adv + Main V | S + BE + Adv | S + Aux1 + Adv + Main V || Manner: S + (Adv) + V + Object + (Adv)",
        "examples": [
          {
            "sentence": "The meteorological department has seldom recorded such elevated rainfall figures.",
            "translation": "Departemen meteorologi jarang mencatat angka curah hujan setinggi itu.",
            "note": "Pada frasa kata kerja ber-auxiliary ('has recorded'), 'seldom' diletakkan tepat setelah auxiliary pertama ('has').",
            "isCorrect": true
          },
          {
            "sentence": "The researchers always submit their progress reports on time.",
            "translation": "Para peneliti selalu menyerahkan laporan kemajuan mereka tepat waktu.",
            "note": "Tanpa auxiliary -> frequency adverb 'always' berada tepat sebelum kata kerja utama 'submit'.",
            "isCorrect": true
          },
          {
            "sentence": "The research team thoroughly examined the anomalous data before releasing the statement.",
            "translation": "Tim peneliti memeriksa data anomali tersebut secara menyeluruh sebelum merilis pernyataan.",
            "note": "'thoroughly examined' menempatkan manner adverb sebelum kata kerja tanpa memotong objek.",
            "isCorrect": true
          },
          {
            "sentence": "The laboratory technician carefully positioned the specimen slide on the microscope stage.",
            "translation": "Teknisi laboratorium meletakkan kaca preparat spesimen dengan hati-hati di meja mikroskop.",
            "note": "'carefully' adalah manner adverb yang menerangkan verba 'positioned'.",
            "isCorrect": true
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Larangan Memisahkan Kata Kerja dari Objek Langsung (No V + Adv + O)",
        "explanation": "Salah satu kaidah tata urutan paling ketat dalam bahasa Inggris adalah ikatan tak terputus antara Transitive Verb dan Direct Object-nya. Jangan pernah menyisipkan Adverb of Manner di tengah-tengah keduanya ('described clearly the process', 'analyze carefully the data', atau 'explained clearly the formula'). Untuk memperbaikinya, kamu memiliki dua posisi sah: geser adverb ke BELAKANG objek lengkap ('described the complex biological process clearly') atau majukan tepat ke DEPAN kata kerja utama ('clearly explained the mathematical formula'). (Pengecualian kecil hanya terjadi jika objeknya sangat panjang beranak-kalimat panjang agar adverb tidak kehilangan kaitan.)",
        "formula": "SALAH: Verb + Adverb + Direct Object ❌  |  BENAR: Adverb + Verb + Direct Object ✔  ATAU  Verb + Direct Object + Adverb ✔",
        "examples": [
          {
            "sentence": "The researcher described the complex biological process clearly.",
            "translation": "Peneliti tersebut mendeskripsikan proses biologis yang kompleks itu dengan jelas.",
            "note": "Manner adverb 'clearly' diletakkan setelah seluruh objek langsung.",
            "isCorrect": true
          },
          {
            "sentence": "The professor clearly explained the mathematical formula to the students.",
            "translation": "Profesor tersebut menjelaskan rumus matematika itu dengan jelas kepada para mahasiswa.",
            "note": "'clearly' diletakkan sebelum verba 'explained' sehingga verba tetap menempel pada objeknya.",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The professor explained careful the complex mathematical theorem to the students.",
          "correctSentence": "The professor explained the complex mathematical theorem carefully to the students.",
          "linguisticReason": "Dua perbaikan sekaligus: ubah kata sifat 'careful' menjadi adverb 'carefully' untuk menerangkan verba aksi 'explained', dan pindahkan keluar dari celah antara Verb dan Direct Object."
        }
      },
      {
        "stepNumber": "03",
        "title": "Flat Adverbs ('Hard/Hardly', 'Late/Lately', 'Fast') vs Adverb '-ly'",
        "explanation": "Sebagian besar Adverb of Manner dibentuk dengan menambahkan '-ly' pada kata sifat (careful -> carefully, thorough -> thoroughly). Namun, waspadai kelompok Flat Adverbs yang bentuknya identik dengan kata sifatnya tanpa '-ly' (fast, hard, late, high). Menambahkan '-ly' pada kelompok ini tidak hanya keliru untuk kata seperti 'fast' (tidak ada kata 'fastly'), melainkan juga mengubah makna secara drastis pada pasangan berikut: 'hard' (dengan giat/keras) vs 'hardly' (hampir tidak); 'late' (terlambat) vs 'lately' (akhir-akhir ini); 'high' (pada ketinggian tinggi) vs 'highly' (sangat/bermutu tinggi).",
        "formula": "hard (giat) ≠ hardly (hampir tidak) | late (terlambat) ≠ lately (akhir-akhir ini) | high (tinggi fisik) ≠ highly (sangat)",
        "examples": [
          {
            "sentence": "The epidemiology team worked hard to isolate the viral vector within forty-eight hours.",
            "translation": "Tim epidemiologi bekerja keras mengisolasi vektor virus tersebut dalam waktu empat puluh delapan jam.",
            "note": "'worked hard' = bekerja dengan giat (bukan 'worked hardly').",
            "isCorrect": true
          },
          {
            "sentence": "The telemetry sensors hardly detected any background interference during the test.",
            "translation": "Sensor telemetri hampir tidak mendeteksi gangguan latar belakang apa pun selama pengujian.",
            "note": "'hardly' bermakna negatif ('hampir tidak') dan berada di mid-position sebelum verba.",
            "isCorrect": true
          },
          {
            "sentence": "The revised diagnostic protocol is highly effective in low-resource clinics.",
            "translation": "Protokol diagnostik yang direvisi tersebut sangat efektif di klinik dengan sumber daya terbatas.",
            "note": "'highly' = degree adverb bermakna 'sangat' di depan kata sifat 'effective'.",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Memakai kata sifat polos ('careful', 'quick', 'clear') sebagai adverb untuk verba biasa ('explained careful' salah; gunakan 'carefully'), sementara sebaliknya memaksakan '-ly' pada 'hard' saat bermaksud 'bekerja keras'."
      },
      {
        "stepNumber": "04",
        "title": "Nuansa Split Infinitive & Sentence / Stance Adverbs dengan Koma",
        "explanation": "Dua penanda kedewasaan gaya akademik B2-C1 adalah pengelolaan Split Infinitive dan Sentence/Stance Adverbs. Pertama, dalam bahasa percakapan modern, menyisipkan adverb di antara 'to' dan V1 ('to thoroughly examine') kadang diterima demi penekanan, tetapi dalam tulisan akademik sangat formal dan standar ujian klasik, menempatkan adverb setelah objek ('decided to examine the allegations thoroughly') jauh lebih aman, rapi, dan tidak memicu perdebatan gaya. Kedua, Sentence/Stance Adverbs (Significantly, Arguably, Inevitably, Consequently, However) mengevaluasi keseluruhan kalimat dan WAJIB diikuti tanda koma saat diletakkan di awal kalimat.",
        "formula": "Formal Infinitive: to + V1 + Object + Adverb | Sentence/Stance Adverb: [Significantly / Arguably / However], + Independent Clause",
        "examples": [
          {
            "sentence": "The university decided to examine the allegations thoroughly before issuing a formal statement.",
            "translation": "Universitas memutuskan untuk memeriksa tuduhan tersebut secara menyeluruh sebelum mengeluarkan pernyataan resmi.",
            "note": "Menjaga 'to examine' tetap utuh tanpa terbelah (gaya akademik ultra-formal).",
            "isCorrect": true
          },
          {
            "sentence": "Significantly, household energy consumption fell by fourteen percent following the tariff reform.",
            "translation": "Yang signifikan, konsumsi energi rumah tangga turun empat belas persen setelah reformasi tarif.",
            "note": "Stance Adverb 'Significantly' di awal kalimat wajib diikuti koma.",
            "isCorrect": true
          },
          {
            "sentence": "Arguably, preventive healthcare yields greater fiscal returns than emergency hospital expansion.",
            "translation": "Dapat dikatakan, layanan kesehatan preventif menghasilkan imbal hasil fiskal yang lebih besar daripada perluasan rumah sakit darurat.",
            "note": "'Arguably,' adalah alat academic hedging tingkat tinggi untuk membuka argumen.",
            "isCorrect": true
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penempatan adverbia frekuensi, cara, dan sikap yang alami meningkatkan kelancaran alur kalimat pada kriteria Grammatical Range and Accuracy di IELTS Writing dan Speaking.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence, skala 1.0-6.0) menguji posisi adverb of frequency dan larangan memisahkan kata kerja dari objek langsungnya.",
      "scoringImpact": "Membuat susunan kalimat terasa lebih idiomatis dan mengurangi kesalahan penempatan keterangan cara."
    },
    "goldenRules": [
      "Jangan pernah letakkan adverb di antara Kata Kerja dan Objek (analyze carefully the data ❌ -> carefully analyze the data ✔).",
      "Sentence adverbs (However, Consequently) wajib diikuti tanda koma di awal kalimat."
    ],
    "questions": [
      {
        "id": "q-m19-3",
        "category": "Sentence Architecture",
        "difficulty": "Lanjutan",
        "question": "Which sentence correctly avoids the split infinitive error in ultra-formal academic style?",
        "options": [
          "The university decided thoroughly to examine the allegations quickly.",
          "The university decided to thoroughly examine the allegations.",
          "The university decided to examine the allegations thoroughly.",
          "The university decided to examine thoroughly not the allegations."
        ],
        "correctAnswer": "The university decided to examine the allegations thoroughly.",
        "explanation": "Meskipun split infinitive (to thoroughly examine) umum dalam percakapan modern, dalam gaya penulisan akademik yang sangat presisi, adverb of manner ditempatkan setelah objek (to examine the allegations thoroughly).",
        "ruleReference": "Modul 28: Split Infinitive Nuances in Academic Registers",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m19-2",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Where should the frequency adverb \"seldom\" be positioned in a sentence with an auxiliary verb?",
        "options": [
          "Seldom the meteorological department has recorded such elevated rainfall figures.",
          "The meteorological department seldom has recorded such elevated rainfall figures.",
          "The meteorological department has recorded seldom such elevated rainfall figures.",
          "The meteorological department has seldom recorded such elevated rainfall figures."
        ],
        "correctAnswer": "The meteorological department has seldom recorded such elevated rainfall figures.",
        "explanation": "Posisi baku adverbs of frequency (seldom, always, never, often) adalah di antara Auxiliary Verb (has) dan Main Verb (recorded): Subject + Aux + Adverb + Main Verb.",
        "ruleReference": "Modul 28: Mid-Position Adverbs in Complex Verb Phrases",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m19-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "The research team _____ the anomalous data before releasing the press statement.",
        "options": [
          "thoroughly examine",
          "examined thoroughly the",
          "thoroughly examined",
          "examined the thoroughly"
        ],
        "correctAnswer": "thoroughly examined",
        "explanation": "Adverb \"thoroughly\" ditempatkan sebelum kata kerja \"examined\" agar tidak memisahkan kata kerja dari objeknya.",
        "ruleReference": "Modul 28: Adverb Placement before Verb",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m19-2b",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "The laboratory technician _____ positioned the specimen slide on the microscope stage.",
        "options": [
          "more careful",
          "carefully",
          "careless",
          "careful"
        ],
        "correctAnswer": "carefully",
        "explanation": "Adverbia cara (manner adverb) \"carefully\" memodifikasi kata kerja \"positioned\". Adjektiva \"careful\" tidak dapat memodifikasi kata kerja, hanya adverbia yang dapat melakukan hal ini.",
        "ruleReference": "Modul 28: Manner Adverbs Modify Verbs",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m19-3b",
        "category": "Sentence Architecture",
        "difficulty": "Lanjutan",
        "question": "Which sentence correctly places a frequency adverb WITHOUT splitting a verb from its direct object?",
        "options": [
          "The researchers always submit their reports on time.",
          "Always the researchers submit their reports on time.",
          "The researchers submit their reports always on time.",
          "The researchers submit always their reports on time."
        ],
        "correctAnswer": "The researchers always submit their reports on time.",
        "explanation": "Adverbia frekuensi (always, never, often) ditempatkan SEBELUM main verb (submit). Menempatkan \"always\" di antara verb dan objek langsung (\"submit always their reports\") melanggar aturan penempatan adverbia.",
        "ruleReference": "Modul 28: Frequency Adverb Mid-Position Rule",
        "errorTag": "WORD-FORM"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m19-2",
        "flawedSentence": "The researcher described clearly the complex biological process.",
        "flawLocation": "described clearly the complex biological process",
        "correctedSentence": "The researcher described the complex biological process clearly.",
        "linguisticExplanation": "Dalam kaidah sintaksis bahasa Inggris, jangan menyisipkan Adverb di antara Transitive Verb (\"described\") dan Direct Object (\"the complex biological process\"). Tempatkan Adverb di akhir kalimat atau sebelum kata kerja.",
        "acceptedVariations": [
          "The researcher clearly described the complex biological process."
        ],
        "errorTag": "WORD-FORM",
        "acceptedFixes": [
          "The researcher clearly described the complex biological process.",
          "The researcher described the complex biological process clearly"
        ]
      },
      {
        "id": "ec-m19-1",
        "flawedSentence": "The professor explained clearly the mathematical formula to the students.",
        "flawLocation": "explained clearly the mathematical formula",
        "correctedSentence": "The professor clearly explained the mathematical formula to the students.",
        "linguisticExplanation": "Dilarang meletakkan adverb \"clearly\" di antara kata kerja \"explained\" dan objek langsung \"the mathematical formula\".",
        "errorTag": "WORD-FORM",
        "acceptedFixes": [
          "The professor clearly explained the mathematical formula to the students"
        ]
      },
      {
        "id": "ec-m19-2",
        "flawedSentence": "The professor explained careful the complex mathematical theorem to the students.",
        "flawLocation": "explained careful",
        "correctedSentence": "The professor explained the complex mathematical theorem carefully to the students.",
        "linguisticExplanation": "Adjektiva \"careful\" tidak dapat memodifikasi kata kerja. Yang diperlukan adalah adverbia \"carefully\". Adverbia cara ditempatkan setelah objek langsung.",
        "errorTag": "WORD-FORM",
        "acceptedFixes": [
          "The professor explained the complex mathematical theorem carefully to the students"
        ]
      }
    ]
  },
  {
    "id": "modul-b1-conditionals-basic",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Complex Structures",
    "moduleNumber": 29,
    "title": "Conditionals Dasar: Zero, First & Second Conditionals",
    "subtitle": "Menyusun kalimat pengandaian sehari-hari hingga esai B1: fakta ilmiah (Zero), prediksi kebijakan nyata (First), dan hipotesis solusi (Second)",
    "levelBadge": "Fase 3 (B1) · Modul 29",
    "estimatedMinutes": 22,
    "usedInExams": [
      "IELTS Speaking P1-P3",
      "IELTS Writing T2",
      "TOEFL 2026 Academic Discussion"
    ],
    "prerequisite": "Modul 28 (Adverbs & Adverbial Placement (Manner, Frequency, Degree & Sentence Adverbs))",
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat pengandaian B1: satu Zero Conditional (fakta umum), satu First Conditional (prediksi nyata tanpa \"will\" di klausa If), dan satu Second Conditional (hipotesis atau saran solusi memakai \"If + V2 / were, ... would/could + V1\").",
      "exampleStarter": "If people sleep less than six hours, their focus drops quickly. If our city expands bus lanes, daily commutes will become faster. If public libraries stayed open until midnight, more students would study there.",
      "rubricChecks": [
        "Zero Conditional memasangkan Simple Present di kedua klausa untuk fakta/kebiasaan umum.",
        "First Conditional memakai Simple Present di klausa \"If\" (TIDAK memakai \"If ... will ...\") dan \"will/can/may + V1\" di klausa utama.",
        "Second Conditional memakai Simple Past (V2 atau \"were\") di klausa \"If\" dan \"would/could/might + V1\" di klausa utama."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Dalam IELTS Speaking Part 3, IELTS Writing Task 2, maupun TOEFL Academic Discussion, kamu hampir selalu diminta menjawab pertanyaan \"Apa yang terjadi jika...?\" atau mengusulkan solusi kebijakan. Karena itulah kamu tidak perlu menunggu sampai level C1 untuk menguasai pengandaian inti.\n\nDi modul B1 ini, kamu akan menguasai tiga tipe Conditionals berfrekuensi tertinggi: Zero Conditional untuk fakta dan generalisasi, First Conditional untuk prediksi kebijakan nyata, dan Second Conditional untuk hipotesis serta solusi imajinatif. Adapun Third Conditional, Mixed Conditionals, dan inversi formal akan kamu perdalam di Fase 5 (C1 Modul 42).",
    "coreConceptSummary": "Tiga pola pengandaian inti di level B1:\n1. Zero Conditional (If + Simple Present, Simple Present): fakta ilmiah, hukum alam, atau kebiasaan yang selalu berlaku (\"If water reaches 100 degrees, it boils\").\n2. First Conditional (If + Simple Present, will/can/may + V1): peluang atau kebijakan realistis di masa depan (\"If the city builds bike lanes, more residents will cycle\"). Aturan keras: JANGAN menaruh \"will\" di dalam klausa \"If\".\n3. Second Conditional (If + Simple Past / formal \"were\", would/could/might + V1): situasi hipotetis, saran, atau solusi masa kini yang belum terjadi (\"If I were the mayor, I would lower bus fares\"). Jangan menaruh \"would\" di dalam klausa \"If\".",
    "decisionTree": [
      {
        "step": "Langkah 1: Cek Realitas & Probabilitas Skenario",
        "question": "Apakah skenario ini fakta umum yang selalu terjadi, peluang nyata ke depan, atau pengandaian/hipotesis saat ini?",
        "branches": [
          {
            "condition": "Fakta umum / sebab-akibat yang selalu berlaku",
            "outcome": "Zero Conditional: If + Present Simple, Present Simple",
            "rule": "Contoh: If traffic increases, air quality worsens."
          },
          {
            "condition": "Kemungkinan nyata di masa depan / dampak kebijakan",
            "outcome": "First Conditional: If + Present Simple (TANPA will), will/can/may + V1",
            "rule": "Contoh: If tuition rises, fewer students will apply."
          },
          {
            "condition": "Hipotesis / situasi berlawanan kenyataan saat ini / saran solusi",
            "outcome": "Second Conditional: If + Past Simple / were (TANPA would), would/could + V1",
            "rule": "Contoh: If companies offered four-day weeks, burnout would decline."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "If I had more free time, I would learn Japanese.",
      "standard": "If the campus extends library hours, more students will study on site.",
      "academicHigh": "If municipal authorities subsidized off-peak rail tickets, commuter congestion would decrease noticeably.",
      "analysis": "Membedakan First Conditional (rencana nyata) dan Second Conditional (skenario hipotetis) menunjukkan kontrol tata bahasa yang matang dalam diskusi kebijakan."
    },
    "canDoChecklist": [
      "Mampu memakai Zero Conditional untuk fakta ilmiah dan generalisasi sehari-hari.",
      "Mampu menyusun First Conditional tanpa menyelipkan \"will\" di dalam klausa \"If\".",
      "Mampu memakai Second Conditional (termasuk \"If I were...\") untuk menjawab pertanyaan hipotetis IELTS Speaking P3 dan Writing Task 2."
    ],
    "pocketAxioms": [
      "Zero = Fakta pasti (If + V1, V1) | First = Peluang nyata (If + V1, will + V1) | Second = Hipotesis kini (If + V2/were, would + V1).",
      "Larangan Keras: Jangan taruh \"will\" atau \"would\" di dalam klausa \"If\" (\"If it rains\", bukan \"If it will rain\").",
      "Jika klausa \"If\" berada di depan, pakai koma sebelum induk kalimat; jika \"If\" di tengah, tanpa koma."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Zero Conditional: Fakta Ilmiah & Generalisasi (If + Present, Present)",
        "explanation": "Gunakan Zero Conditional ketika hubungan sebab-akibatnya selalu benar kapan saja, seperti prinsip sains, aturan rutin, atau pola perilaku umum. Di tipe ini, kedua klausa memakai Simple Present, dan kata \"If\" maknanya sangat dekat dengan \"When\" atau \"Whenever\".",
        "formula": "If / When + Subject + Present Simple, Subject + Present Simple",
        "examples": [
          {
            "sentence": "If temperatures drop below zero degrees Celsius, water freezes.",
            "translation": "Jika suhu turun di bawah nol derajat Celsius, air membeku.",
            "note": "Kedua klausa memakai Simple Present (\"drop\", \"freezes\") karena ini hukum alam.",
            "isCorrect": true
          },
          {
            "sentence": "Students retain vocabulary longer if they review new words within twenty-four hours.",
            "translation": "Siswa mengingat kosakata lebih lama jika mereka meninjau kata baru dalam dua puluh empat jam.",
            "note": "Klausa \"if\" di belakang tidak memerlukan tanda koma di depannya.",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Lupa akhiran -s/-es pada subjek tunggal di salah satu klausa (\"If a city expand...\")."
      },
      {
        "stepNumber": "02",
        "title": "First Conditional: Prediksi & Kebijakan Nyata (Larangan \"will\" di Klausa If)",
        "explanation": "Gunakan First Conditional untuk memprediksi hasil nyata di masa depan jika suatu syarat atau kebijakan dijalankan. Strukturnya sangat jelas: klausa syarat (If-clause) memakai Simple Present, sedangkan klausa hasil (Main clause) memakai will, can, may, atau might + V1. Kesalahan terbesar penutur Indonesia adalah menerjemahkan \"Jika pemerintah akan...\" menjadi \"If the government will...\". Ingat: klausa \"If\" pada First Conditional TIDAK BOLEH memakai \"will\".",
        "formula": "If + Subject + Simple Present (TANPA will), Subject + will / can / may / might + V1",
        "examples": [
          {
            "sentence": "If the local council improves sidewalk lighting, more residents will walk at night.",
            "translation": "Jika dewan lokal memperbaiki penerangan trotoar, lebih banyak warga akan berjalan kaki di malam hari.",
            "note": "Klausa If memakai \"improves\" (Present Simple), bukan \"will improve\".",
            "isCorrect": true
          },
          {
            "sentence": "You can save nearly two hours a day if you take the express train.",
            "translation": "Kamu bisa menghemat hampir dua jam sehari jika naik kereta ekspres.",
            "note": "Modal \"can\" atau \"may\" sah menggantikan \"will\" untuk menunjukkan kemungkinan atau kemampuan.",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "If the university will lower library fines, students will return books faster.",
          "correctSentence": "If the university lowers library fines, students will return books faster.",
          "linguisticReason": "Klausa syarat \"If\" pada First Conditional wajib memakai Simple Present (\"lowers\"), sedangkan \"will\" hanya dipakai pada klausa akibat."
        }
      },
      {
        "stepNumber": "03",
        "title": "Second Conditional: Hipotesis & Solusi Esai/Speaking P3 (If + V2 / were, would/could)",
        "explanation": "Gunakan Second Conditional ketika membahas skenario imajinatif, situasi yang berlawanan dengan fakta hari ini, atau solusi kebijakan hipotetis di IELTS Speaking Part 3 dan Writing Task 2. Klausa \"If\" memakai Simple Past (V2) atau bentuk formal \"were\" untuk semua subjek (\"If I were...\", \"If the city were...\"), sedangkan klausa utama memakai would, could, atau might + V1. Meskipun memakai bentuk V2, maknanya tetap mengacu pada masa KINI atau DEPAN (bukan masa lalu).",
        "formula": "If + Subject + V2 / were (TANPA would), Subject + would / could / might + V1",
        "examples": [
          {
            "sentence": "If employers offered flexible schedules, commuter traffic would decline during peak hours.",
            "translation": "Seandainya pemberi kerja menawarkan jadwal fleksibel, lalu lintas komuter akan berkurang pada jam sibuk.",
            "note": "V2 (\"offered\") + \"would decline\" = hipotesis solusi masa kini/depan.",
            "isCorrect": true
          },
          {
            "sentence": "If I were responsible for the transit budget, I would prioritize electric feeder buses.",
            "translation": "Seandainya saya bertanggung jawab atas anggaran transportasi, saya akan memprioritaskan bus pengumpan listrik.",
            "note": "Dalam register formal dan ujian, gunakan \"were\" setelah \"If I / he / she / it\".",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "If cities would ban single-use plastic, coastal pollution will drop.",
          "correctSentence": "If cities banned single-use plastic, coastal pollution would drop.",
          "linguisticReason": "Jangan letakkan \"would\" di dalam klausa \"If\"; pakai V2 (\"banned\") lalu selaraskan induk kalimat dengan \"would drop\" (bukan \"will drop\")."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "First dan Second Conditionals dipakai setiap saat di IELTS Speaking Part 3 (pertanyaan hipotetis \"What would happen if...?\") dan IELTS Writing Task 2 saat mengusulkan solusi kebijakan.",
      "toeflApplication": "TOEFL iBT 2026 Academic Discussion dan Build a Sentence (skala 1.0-6.0) menilai keselarasan pasangan klausa syarat dan hasil tanpa kesalahan \"If + will/would\".",
      "scoringImpact": "Mempromosikan Conditionals inti ke B1 mempercepat kemampuanmu menyusun kalimat kompleks sebab-akibat sejak tahap menengah."
    },
    "goldenRules": [
      "Gunakan Simple Present (bukan \"will\") di dalam klausa \"If\" pada First Conditional.",
      "Gunakan Simple Past (V2 atau \"were\") di dalam klausa \"If\" pada Second Conditional, dipasangkan dengan \"would/could/might + V1\".",
      "Jangan pernah mencampur \"If + V2\" dengan \"will\" (atau sebaliknya \"If + V1\" dengan \"would\") tanpa alasan waktu yang jelas."
    ],
    "questions": [
      {
        "id": "q-mb1c-1",
        "category": "Complex Structures",
        "difficulty": "Dasar",
        "question": "If you heat ice above zero degrees Celsius, it _____ into liquid water.",
        "options": [
          "melted",
          "melts",
          "would melt",
          "will melted"
        ],
        "correctAnswer": "melts",
        "explanation": "Ini adalah fakta ilmiah (Zero Conditional), sehingga kedua klausa memakai Simple Present: \"heat\" -> \"melts\".",
        "ruleReference": "Modul 29: Zero Conditional (Fakta Ilmiah)",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-mb1c-2",
        "category": "Complex Structures",
        "difficulty": "Dasar",
        "question": "If the city _____ more shaded walkways, more residents will commute on foot.",
        "options": [
          "builds",
          "will build",
          "built",
          "would build"
        ],
        "correctAnswer": "builds",
        "explanation": "Induk kalimat memakai \"will commute\" (First Conditional), sehingga klausa syarat \"If\" wajib memakai Simple Present \"builds\" tanpa \"will\".",
        "ruleReference": "Modul 29: First Conditional Tanpa \"Will\" di Klausa If",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-mb1c-3",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "If universities provided free childcare on campus, more graduate parents _____ their degrees on time.",
        "options": [
          "complete",
          "will complete",
          "would complete",
          "completed"
        ],
        "correctAnswer": "would complete",
        "explanation": "Klausa syarat memakai Simple Past (\"provided\") untuk skenario hipotetis (Second Conditional), sehingga klausa utama memakai \"would complete\".",
        "ruleReference": "Modul 29: Second Conditional (If + V2, would + V1)",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-mb1c-4",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "Pilih kalimat Second Conditional yang paling tepat untuk esai formal:",
        "options": [
          "If I would be the director, I will fund rural clinics.",
          "If I am the director, I would fund rural clinics.",
          "If I were the director, I will fund rural clinics.",
          "If I were the director, I would fund rural clinics."
        ],
        "correctAnswer": "If I were the director, I would fund rural clinics.",
        "explanation": "Second Conditional formal memakai \"were\" untuk semua subjek di klausa \"If\", dipasangkan dengan \"would + V1\" di klausa utama.",
        "ruleReference": "Modul 29: Formal \"Were\" pada Second Conditional",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-mb1c-5",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "Manakah kalimat pengandaian berikut yang BEBAS dari kesalahan \"will/would\" di dalam klausa If?",
        "options": [
          "If it will rain heavily tonight, the outdoor concert will move indoors.",
          "If commuters had cheaper monthly passes, they would drive less often.",
          "If the company would reduce packaging waste, customers would be happier.",
          "If trains will run every five minutes, platforms will stay less crowded."
        ],
        "correctAnswer": "If commuters had cheaper monthly passes, they would drive less often.",
        "explanation": "\"If commuters had... they would drive...\" memakai Simple Past (\"had\") di klausa If dan \"would + V1\" di induk kalimat tanpa menyisipkan will/would di klausa If.",
        "ruleReference": "Modul 29: Anti-Will/Would di Klausa If",
        "errorTag": "VERB-PATTERN"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-mb1c-1",
        "flawedSentence": "If the bus will arrive late again, I will miss the morning seminar.",
        "flawLocation": "will arrive",
        "correctedSentence": "If the bus arrives late again, I will miss the morning seminar.",
        "linguisticExplanation": "Pada First Conditional, klausa \"If\" wajib memakai Simple Present (\"arrives\"), tidak boleh memakai \"will arrive\".",
        "acceptedVariations": [],
        "acceptedFixes": [
          "If the bus arrives late again, I will miss the morning seminar"
        ],
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "ec-mb1c-2",
        "flawedSentence": "If schools would teach financial literacy earlier, young adults would manage debt better.",
        "flawLocation": "would teach",
        "correctedSentence": "If schools taught financial literacy earlier, young adults would manage debt better.",
        "linguisticExplanation": "Jangan letakkan \"would\" di dalam klausa \"If\"; gunakan Simple Past (\"taught\") untuk Second Conditional.",
        "acceptedVariations": [],
        "acceptedFixes": [
          "If schools taught financial literacy earlier, young adults would manage debt better"
        ],
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "ec-mb1c-3",
        "flawedSentence": "If the regional library stayed open on Sundays, more working adults will visit it.",
        "flawLocation": "will visit",
        "correctedSentence": "If the regional library stayed open on Sundays, more working adults would visit it.",
        "linguisticExplanation": "Klausa syarat memakai Simple Past (\"stayed\"), sehingga induk kalimat Second Conditional wajib memakai \"would visit\" (bukan \"will visit\").",
        "acceptedVariations": [
          "If the regional library stays open on Sundays, more working adults will visit it."
        ],
        "acceptedFixes": [
          "If the regional library stayed open on Sundays, more working adults would visit it",
          "If the regional library stays open on Sundays, more working adults will visit it"
        ],
        "errorTag": "VERB-PATTERN"
      }
    ]
  },
  {
    "id": "modul-b1-defining-relative-clauses",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Complex Structures",
    "moduleNumber": 30,
    "title": "Defining Relative Clauses: Membangun Kalimat Kompleks Inti (who, which, that, where, whose)",
    "subtitle": "Menggabungkan dua gagasan menjadi satu kalimat kompleks yang padat tanpa koma, aturan Contact Clauses, dan eliminasi pronoun objek ganda",
    "levelBadge": "Fase 3 (B1) · Modul 30",
    "estimatedMinutes": 24,
    "usedInExams": [
      "IELTS Writing T1-T2",
      "TOEFL 2026 Build a Sentence",
      "TOEFL 2026 Academic Discussion"
    ],
    "prerequisite": "Modul 29 (Conditionals Dasar: Zero, First & Second Conditionals)",
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat B1 memakai Defining Relative Clauses tanpa koma: satu memakai \"who\" (orang), satu memakai \"which/that\" atau \"where\" (benda/tempat), dan satu memakai \"whose\" (kepemilikan) atau Contact Clause tanpa mengulang pronoun objek.",
      "exampleStarter": "The mentor who guided our group works in urban planning. The clinic where I volunteered last summer opened a new wing. The report I reviewed yesterday had clear charts.",
      "rubricChecks": [
        "Memakai \"who\" untuk orang, \"which/that\" untuk benda, \"where\" untuk tempat (diikuti S+V), dan \"whose\" untuk kepemilikan.",
        "Defining Relative Clause ditulis TANPA tanda koma yang memotong kata benda utamanya.",
        "Tidak ada pronoun objek ganda yang tersisa di dalam klausa (\"the report that I read\", bukan \"the report that I read it\")."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Salah satu lompatan paling terasa dari level A2 ke B1 adalah kemampuan menyatukan dua kalimat pendek (\"I visited a city. The city has fast trains.\") menjadi satu kalimat kompleks yang mulus (\"I visited a city that has fast trains.\"). Itulah peran Defining Relative Clauses: memasang label identitas esensial tepat di belakang kata benda menggunakan who, which, that, where, dan whose.\n\nDi modul B1 ini, kamu akan menguasai inti Relative Clauses yang paling produktif untuk menulis dan berbicara setiap hari, termasuk kapan kata hubungnya boleh dihilangkan (Contact Clauses) dan cara membasmi jebakan khas penutur Indonesia berupa pronoun objek ganda (\"the city that I visited it\"). Adapun Non-Defining Clause berkoma, \"whom\", dan Reduced Relative Clause akan kamu perdalam di Fase 5 (C1 Modul 43).",
    "coreConceptSummary": "Defining Relative Clause memberikan informasi identitas esensial untuk mengunci orang, benda, atau tempat mana yang sedang dibicarakan. Karena sifatnya menyatu erat dengan kata benda utama, Defining Relative Clause TIDAK diberi tanda koma.\n\nPilih relative pronoun sesuai rujukannya: \"who\" (atau \"that\") untuk orang, \"which\" (atau \"that\") untuk benda/konsep, \"where\" untuk lokasi tempat (diikuti S + V tanpa \"in/at\" di belakang), dan \"whose + Noun\" untuk kepemilikan. Jika who/which/that berperan sebagai OBJEK (langsung diikuti Subjek baru + Verb), kamu boleh menghilangkannya (Contact Clause: \"the book [that] I borrowed\"). Larangan keras: jangan pernah menyisakan pronoun objek duplikat (\"the city that I visited it\" salah -> \"the city that I visited\").",
    "decisionTree": [
      {
        "step": "Langkah 1: Pilih Kata Ganti Relatif yang Tepat",
        "question": "Kata benda di depannya merujuk pada orang, benda, tempat, atau kepemilikan?",
        "branches": [
          {
            "condition": "Orang (student, teacher, resident)",
            "outcome": "Gunakan who (atau that)",
            "rule": "Contoh: \"The engineer who designed the bridge...\" (jangan pakai \"which\" untuk orang!)."
          },
          {
            "condition": "Benda / konsep / organisasi (policy, bus, app)",
            "outcome": "Gunakan which atau that",
            "rule": "Contoh: \"The app that tracks daily habits...\""
          },
          {
            "condition": "Lokasi tempat kejadian vs Kepemilikan",
            "outcome": "Lokasi = where + S + V | Kepemilikan = whose + Noun",
            "rule": "Contoh: \"The cafe where we met\" / \"The student whose project won\"."
          }
        ]
      },
      {
        "step": "Langkah 2: Cek Apakah Boleh Dihilangkan & Cek Objek Ganda",
        "question": "Apakah setelah who/which/that langsung muncul Subjek baru + Kata Kerja?",
        "branches": [
          {
            "condition": "Ya (berperan sebagai Objek)",
            "outcome": "Boleh dihilangkan (Contact Clause), dan HAPUS pronoun objek ganda di belakang",
            "rule": "Contoh: \"The course (that) I took last year\" (BUKAN \"that I took it\")."
          },
          {
            "condition": "Tidak, langsung diikuti Kata Kerja (berperan sebagai Subjek)",
            "outcome": "WAJIB dipertahankan, tidak boleh dihilangkan",
            "rule": "Contoh: \"The train that stops at Station B\" (tidak boleh \"The train stops at Station B\" untuk modifier)."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "The friend I met at the station showed me the cafe where she works.",
      "standard": "The colleague who led the training shared a checklist that saves time.",
      "academicHigh": "Cities that invest in reliable public transit reduce traffic congestion in areas where housing density is rising.",
      "analysis": "Defining Relative Clauses adalah tulang punggung kalimat kompleks B1-B2 yang paling alami dipakai di IELTS Writing maupun TOEFL Academic Discussion."
    },
    "canDoChecklist": [
      "Mampu memilih who, which, that, where, dan whose secara tepat tanpa tanda koma pada Defining Relative Clauses.",
      "Mampu membedakan kapan relative pronoun boleh dihilangkan (posisi objek) dan kapan wajib hadir (posisi subjek).",
      "Mampu mendeteksi dan menghapus pronoun objek ganda khas terjemahan Indonesia (\"that I visited it\" -> \"that I visited\")."
    ],
    "pocketAxioms": [
      "Defining Relative Clause = identitas esensial -> TANPA tanda koma.",
      "Orang = who/that | Benda = which/that | Tempat = where + S + V | Milik = whose + Noun.",
      "Anti-Pronoun Ganda: \"which/that\" sudah mewakili objeknya, jadi jangan ulang \"it/them/him\" di belakang kata kerja!"
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Fungsi Defining Relative Clauses: Identitas Esensial Tanpa Koma",
        "explanation": "Bayangkan kamu berkata \"The student passed the interview.\" Lawan bicaramu langsung bertanya, \"Mahasiswa yang mana?\" Begitu kamu menambahkan klausa penjelas \"who practiced every morning\" -> \"The student who practiced every morning passed the interview\", identitasnya langsung terkunci. Inilah Defining Relative Clause: informasi wajib yang menyatu dengan kata benda utama sehingga TIDAK boleh dipisahkan tanda koma.",
        "formula": "Head Noun + [who / which / that / where / whose + Clause] (TANPA koma)",
        "examples": [
          {
            "sentence": "The bus route that connects the campus to the airport runs every twenty minutes.",
            "translation": "Rute bus yang menghubungkan kampus ke bandara beroperasi setiap dua puluh menit.",
            "note": "Menentukan rute bus mana yang dimaksud -> tanpa koma.",
            "isCorrect": true
          },
          {
            "sentence": "Applicants who submit complete portfolios before Friday receive early feedback.",
            "translation": "Pelamar yang menyerahkan portofolio lengkap sebelum Jumat menerima umpan balik lebih awal.",
            "note": "Hanya pelamar dengan syarat tersebut yang dimaksud -> Defining Relative Clause.",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Meletakkan koma tunggal tepat di antara subjek panjang ber-relative clause dan kata kerja utamanya (\"The bus route that connects the campus, runs every twenty minutes\" salah)."
      },
      {
        "stepNumber": "02",
        "title": "Memilih who, which, that, where & whose Secara Tepat",
        "explanation": "Setiap relative pronoun punya tugas presisi: gunakan \"who\" (atau \"that\") untuk orang, dan \"which\" (atau \"that\") untuk benda atau konsep. Jangan pernah memakai \"which\" untuk orang! Gunakan \"where\" untuk tempat di mana suatu aksi berlangsung (dan jangan sisakan preposisi \"in/at\" di belakangnya: \"the room where we study\", bukan \"the room where we study in\"). Gunakan \"whose + Noun\" untuk kepemilikan, baik bagi orang maupun benda (\"a neighborhood whose parks are clean\").",
        "formula": "who (orang) | which (benda) | that (orang/benda) | where + S + V (tempat) | whose + Noun (milik)",
        "examples": [
          {
            "sentence": "The advisor who reviewed my essay recommended clearer topic sentences.",
            "translation": "Pembimbing yang meninjau esai saya menyarankan kalimat topik yang lebih jelas.",
            "note": "Orang (\"the advisor\") -> wajib \"who\" (atau \"that\"), bukan \"which\".",
            "isCorrect": true
          },
          {
            "sentence": "This is the community center where local volunteers host weekend workshops.",
            "translation": "Ini adalah pusat komunitas tempat para sukarelawan lokal mengadakan lokakarya akhir pekan.",
            "note": "\"where\" sudah bermakna \"in which\", jadi tidak perlu menambah \"in\" lagi di akhir klausa.",
            "isCorrect": true
          },
          {
            "sentence": "Students whose hometowns lack fast internet benefit greatly from campus study labs.",
            "translation": "Mahasiswa yang kota asalnya kekurangan internet cepat sangat terbantu oleh ruang belajar kampus.",
            "note": "\"whose hometowns\" menunjukkan hubungan kepemilikan (\"kota asal mereka\").",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The teacher which helped our team lives near the station.",
          "correctSentence": "The teacher who helped our team lives near the station.",
          "linguisticReason": "\"Which\" hanya dipakai untuk benda atau konsep; untuk merujuk orang (\"the teacher\"), wajib memakai \"who\" (atau \"that\")."
        }
      },
      {
        "stepNumber": "03",
        "title": "Contact Clauses: Kapan that/which/who Boleh Dihilangkan sebagai Objek",
        "explanation": "Dalam bahasa Inggris sehari-hari maupun tulisan ringkas, kamu sering melihat kalimat seperti \"The laptop I bought yesterday works fast\" tanpa kata \"that/which\". Ini disebut Contact Clause dan 100% baku asalkan relative pronoun-nya berperan sebagai OBJEK (tandanya: langsung diikuti Subjek baru + Kata Kerja). Sebaliknya, jika relative pronoun-nya langsung diikuti Kata Kerja (berperan sebagai Subjek), kata tersebut TIDAK BOLEH dihilangkan.",
        "formula": "Objek (Boleh Hilang): Noun + [Ø] + Subjek Baru + Verb | Subjek (Wajib Ada): Noun + [who/that/which] + Verb",
        "examples": [
          {
            "sentence": "The podcast (that) my classmate recommended explains economics clearly.",
            "translation": "Podcast yang direkomendasikan teman sekelas saya menjelaskan ekonomi dengan jernih.",
            "note": "Setelah \"podcast\" muncul subjek baru \"my classmate\", jadi \"that/which\" adalah objek dan boleh dihilangkan.",
            "isCorrect": true
          },
          {
            "sentence": "The technician who repaired our projector arrived on time.",
            "translation": "Teknisi yang memperbaiki proyektor kami tiba tepat waktu.",
            "note": "\"who\" langsung diikuti kata kerja \"repaired\" (berperan sebagai subjek), jadi TIDAK boleh dihilangkan.",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Menghilangkan relative pronoun yang berperan sebagai subjek (\"The student lives next door studies medicine\" -> wajib \"The student who lives next door...\")."
      },
      {
        "stepNumber": "04",
        "title": "Anti-Pronomina Objek Ganda Khas Indonesia (\"the city that I visited it\")",
        "explanation": "Dalam bahasa Indonesia, kita terbiasa mengucapkan \"kota yang saya kunjungi itu\" atau \"buku yang saya meminjamnya\". Saat diterjemahkan ke bahasa Inggris, sering muncul sisa pronoun objek di akhir klausa seperti \"the city that I visited it\" atau \"the man who I met him\". Dalam bahasa Inggris, kata \"that/which/who\" SUDAH memegang peran objek tersebut, sehingga menambahkan \"it/him/her/them\" lagi menciptakan objek ganda yang salah.",
        "formula": "SALAH: the city that I visited IT ❌  ->  BENAR: the city (that) I visited ✔",
        "examples": [
          {
            "sentence": "The coastal town that we visited last summer relies heavily on eco-tourism.",
            "translation": "Kota pesisir yang kami kunjungi musim panas lalu sangat bergantung pada ekowisata.",
            "note": "Berhenti di \"visited\" (tanpa \"it\") karena \"that\" sudah menjadi objek dari \"visited\".",
            "isCorrect": true
          },
          {
            "sentence": "The colleagues whom she emailed yesterday replied before noon.",
            "translation": "Rekan-rekan kerja yang dia kirimi email kemarin membalas sebelum siang.",
            "note": "Tidak ada \"them\" setelah \"emailed\".",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The museum that we visited it in Surabaya has a remarkable maritime collection.",
          "correctSentence": "The museum that we visited in Surabaya has a remarkable maritime collection.",
          "linguisticReason": "Kata \"that\" sudah mengisi posisi objek dari \"visited\", sehingga pronoun \"it\" merupakan duplikasi objek yang wajib dihapus."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Menggunakan Defining Relative Clauses secara akurat adalah cara paling langsung dan alami untuk menunjukkan variasi kalimat kompleks di IELTS Writing dan Speaking.",
      "toeflApplication": "TOEFL iBT 2026 Build a Sentence dan Academic Discussion (skala 1.0-6.0) sering menguji pemilihan who/which/where/whose serta ketepatan klausa relatif tanpa pronoun ganda.",
      "scoringImpact": "Mengangkat tulisan dari rangkaian kalimat pendek terputus-putus menjadi kalimat kompleks yang rapi dan padat sejak level B1."
    },
    "goldenRules": [
      "Defining Relative Clauses tidak dipisahkan oleh koma; gunakan \"who\" untuk orang, \"which/that\" untuk benda, \"where\" untuk tempat, dan \"whose\" untuk kepemilikan.",
      "Relative pronoun hanya boleh dihilangkan (Contact Clause) jika berperan sebagai objek (diikuti Subjek baru + Verb).",
      "Hapus semua pronoun objek duplikat di dalam relative clause (\"the book that I read\", bukan \"the book that I read it\")."
    ],
    "questions": [
      {
        "id": "q-mb1rel-1",
        "category": "Complex Structures",
        "difficulty": "Dasar",
        "question": "The urban planner _____ redesigned the central bus terminal won a national award.",
        "options": [
          "which",
          "where",
          "who",
          "whose"
        ],
        "correctAnswer": "who",
        "explanation": "Anteseden \"The urban planner\" adalah manusia dan berperan sebagai subjek kata kerja \"redesigned\", sehingga wajib memakai \"who\".",
        "ruleReference": "Modul 30: Memilih Who untuk Orang",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-mb1rel-2",
        "category": "Complex Structures",
        "difficulty": "Dasar",
        "question": "That is the community library _____ students can borrow laptops free of charge.",
        "options": [
          "where",
          "which",
          "who",
          "whose"
        ],
        "correctAnswer": "where",
        "explanation": "Klausa menjelaskan lokasi tempat aksi berlangsung (\"students can borrow laptops\" tanpa preposisi \"in\" di akhir), sehingga kata hubung yang tepat adalah \"where\".",
        "ruleReference": "Modul 30: Relative Adverb Where untuk Tempat",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-mb1rel-3",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "Residents _____ apartments face the main highway requested soundproof windows.",
        "options": [
          "who",
          "which",
          "that",
          "whose"
        ],
        "correctAnswer": "whose",
        "explanation": "Terdapat hubungan kepemilikan antara \"Residents\" dan \"apartments\" (apartemen milik mereka), sehingga wajib memakai \"whose\".",
        "ruleReference": "Modul 30: Whose untuk Kepemilikan",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-mb1rel-4",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "Pilih kalimat yang BEBAS dari kesalahan pronoun objek ganda:",
        "options": [
          "The scholarship guide that I downloaded it yesterday was very helpful.",
          "The scholarship guide that I downloaded yesterday was very helpful.",
          "The scholarship guide who I downloaded yesterday was very helpful.",
          "The scholarship guide where I downloaded yesterday was very helpful."
        ],
        "correctAnswer": "The scholarship guide that I downloaded yesterday was very helpful.",
        "explanation": "\"That\" sudah menjadi objek dari \"downloaded\", sehingga tidak boleh menambahkan \"it\" lagi di belakangnya.",
        "ruleReference": "Modul 30: Anti-Pronomina Objek Ganda",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-mb1rel-5",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "Pada kalimat manakah kata \"that/who\" BOLEH dihilangkan (Contact Clause yang sah)?",
        "options": [
          "The train that departs at seven stops at every station.",
          "The lecturer who teaches statistics published a new textbook.",
          "The article that our group discussed in class raised good questions.",
          "The café that opened next to the station serves great tea."
        ],
        "correctAnswer": "The article that our group discussed in class raised good questions.",
        "explanation": "Dalam \"the article [that] our group discussed\", kata \"that\" langsung diikuti subjek baru \"our group\" (berperan sebagai objek), sehingga sah dihilangkan menjadi \"The article our group discussed...\".",
        "ruleReference": "Modul 30: Contact Clauses (Penghilangan Relative Pronoun Objek)",
        "errorTag": "CLAUSE-ORDER"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-mb1rel-1",
        "flawedSentence": "The city that I visited it last month has clean electric buses.",
        "flawLocation": "visited it",
        "correctedSentence": "The city that I visited last month has clean electric buses.",
        "linguisticExplanation": "Relative pronoun \"that\" sudah menjadi objek kata kerja \"visited\", sehingga pronoun duplikat \"it\" harus dihapus.",
        "acceptedVariations": [
          "The city which I visited last month has clean electric buses.",
          "The city I visited last month has clean electric buses."
        ],
        "acceptedFixes": [
          "The city that I visited last month has clean electric buses",
          "The city which I visited last month has clean electric buses",
          "The city I visited last month has clean electric buses"
        ],
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "ec-mb1rel-2",
        "flawedSentence": "The coordinator which organized the workshop sent us the slides.",
        "flawLocation": "which organized",
        "correctedSentence": "The coordinator who organized the workshop sent us the slides.",
        "linguisticExplanation": "Untuk merujuk manusia (\"The coordinator\"), gunakan \"who\" (atau \"that\"), bukan \"which\".",
        "acceptedVariations": [
          "The coordinator that organized the workshop sent us the slides."
        ],
        "acceptedFixes": [
          "The coordinator who organized the workshop sent us the slides",
          "The coordinator that organized the workshop sent us the slides"
        ],
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "ec-mb1rel-3",
        "flawedSentence": "This is the lab where we test new batteries in.",
        "flawLocation": "where ... in",
        "correctedSentence": "This is the lab where we test new batteries.",
        "linguisticExplanation": "Kata \"where\" sudah menggantikan \"in which\", sehingga preposisi \"in\" di ujung kalimat bersifat berlebih dan harus dihapus (atau ganti menjadi \"which we test new batteries in\").",
        "acceptedVariations": [
          "This is the lab in which we test new batteries.",
          "This is the lab that we test new batteries in."
        ],
        "acceptedFixes": [
          "This is the lab where we test new batteries",
          "This is the lab in which we test new batteries",
          "This is the lab that we test new batteries in"
        ],
        "errorTag": "CLAUSE-ORDER"
      }
    ]
  },
  {
    "id": "modul-29-passive-voice",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Sentence Architecture",
    "moduleNumber": 31,
    "title": "Passive Voice & Deskripsi Proses Akademik",
    "subtitle": "Transformasi aktif ke pasif (Be + V3), process & stative passive untuk IELTS Task 1, impersonal passive, dan larangan memasifkan verba intransitif (occur/happen/exist)",
    "levelBadge": "Fase 3 (B1) · Modul 31",
    "estimatedMinutes": 30,
    "usedInExams": [
      "IELTS Writing T1",
      "IELTS Writing T2",
      "IELTS Reading"
    ],
    "prerequisite": "Modul 30 (Defining Relative Clauses: Membangun Kalimat Kompleks Inti (who, which, that, where, whose))",
    "contentRevision": 2,
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat B2 memakai Passive Voice yang tepat: satu pasif proses/laporan ('was reviewed'), satu impersonal passive ('It is widely believed that...'), dan satu kalimat aktif memakai kata kerja intransitif (occur/happen) yang tidak dipasifkan.",
      "exampleStarter": "All submitted drafts were reviewed by two senior editors. It is widely believed that green spaces improve urban well-being. A sudden power outage occurred across three districts last night.",
      "rubricChecks": [
        "Setiap kalimat pasif lengkap memakai bentuk 'To Be + V3' yang sesuai waktu ('was published', bukan 'was publish').",
        "Kata kerja intransitif (occur, happen, emerge, disappear) ditulis aktif dan TIDAK dipasifkan ('occurred', bukan 'was occurred').",
        "Tense pasif selaras dengan penanda waktu (Simple Past untuk 'yesterday/last week', bukan Present Perfect)."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Bayangkan mengarahkan kamera dokumenter di laboratorium sains: alih-alih menyorot wajah penelitinya, sorotan utama diarahkan pada senyawa yang diuji atau data yang diverifikasi. Itulah inti Kalimat Pasif (Passive Voice): mengangkat objek penderita menjadi subjek utama agar fokus kalimat jatuh pada proses, hasil, atau fakta objektif.\n\nDi modul ini, kamu akan menguasai transformasi Aktif ke Pasif dengan rumus wajib To Be + V3, menerapkan pasif pada modal serta aspek Continuous dan Perfect, menggunakan Impersonal Passive untuk objektivitas jurnal akademik, serta memahami Stative Passive dan larangan memasifkan verba intransitif (seperti occur atau happen).",
    "coreConceptSummary": "Kalimat Pasif (Passive Voice) mengangkat objek langsung menjadi subjek gramatikal dengan struktur wajib To Be (sesuai tense dan jumlah subjek) + Past Participle / V3 ('were stored', 'was verified', 'is being evaluated', 'have been documented', 'must be sterilized'). Pastikan tense selaras dengan penanda waktu (dengan 'yesterday', gunakan Simple Past Passive 'was made', bukan Present Perfect Passive 'has been made').\n\nImpersonal Passive menyajikan konsensus ilmiah secara objektif melalui pola dummy 'it' ('It is widely believed that...') atau menaikkan subjek ('Global populations are projected to grow...'). Bedakan Dynamic Passive (proses aksi) dengan Stative Passive yang menyatakan lokasi atau keadaan tetap ('is located adjacent to...'). Ingat aturan keras: hanya verba transitif berobjek langsung yang bisa dipasifkan; verba intransitif seperti occur, happen, exist, dan appear DILARANG dipasifkan ('was occurred' salah; gunakan bentuk aktif 'occurred').",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Mekanisme Transformasi Aktif ke Pasif (To Be + V3) & Kesesuaian Tense",
        "explanation": "Saat mengubah kalimat aktif menjadi pasif, Direct Object dipromosikan menjadi Subjek Gramatikal, lalu kata kerja utamanya WAJIB berbentuk Past Participle (V3) dan didahului kata bantu To Be yang mengikuti tense asli kalimat serta kesesuaian subjek baru (tunggal/jamak). Dua kesalahan teknis paling umum di tes adalah lupa mengubah kata kerja ke V3 ('was publish' seharusnya 'was published') dan mencampur penanda waktu lampau tertutup seperti 'yesterday' atau 'in 2022' dengan Present Perfect Passive ('has been made yesterday' salah; wajib Simple Past Passive 'was made yesterday').",
        "formula": "Aktif: S + V + O  ---->  Pasif: Subject (Objek asli) + [BE sesuai Tense & Jumlah] + V3 (+ by Agent)",
        "examples": [
          {
            "sentence": "The clinical specimens were stored in a temperature-controlled cryogenic chamber.",
            "translation": "Spesimen klinis tersebut disimpan di dalam ruang kriogenik bersuhu terkendali.",
            "note": "were stored = Simple Past Passive jamak (pelaku tidak perlu disebut karena fokus pada penyimpanan).",
            "isCorrect": true
          },
          {
            "sentence": "The experimental data was verified by two independent research teams before publication.",
            "translation": "Data eksperimen tersebut diverifikasi oleh dua tim peneliti independen sebelum publikasi.",
            "note": "was verified + by Agent (agent dipertahankan karena menambah kredibilitas sumber).",
            "isCorrect": true
          },
          {
            "sentence": "A breakthrough vaccine discovery was made by scientists yesterday.",
            "translation": "Penemuan terobosan vaksin tersebut dibuat oleh para ilmuwan kemarin.",
            "note": "Penanda waktu tertutup 'yesterday' mewajibkan Simple Past Passive 'was made', bukan 'has been made'.",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The controversial report was publish by the ministry last week.",
          "correctSentence": "The controversial report was published by the ministry last week.",
          "linguisticReason": "Setiap konstruksi pasif mewajibkan Past Participle (V3) setelah To Be: 'was published', bukan bentuk dasar 'was publish'."
        }
      },
      {
        "stepNumber": "02",
        "title": "Pasif pada Modals, Aspek Continuous & Aspek Perfect",
        "explanation": "Rumus dasar To Be + V3 beradaptasi mulus ke semua aspek kompleks. Pada modal, sisipkan 'be' polos ('must be analyzed'). Pada aspek Continuous, pertahankan '-ing' di kata bantu menjadi 'being' ('is being evaluated', 'was being constructed'). Pada aspek Perfect, ubah To Be menjadi 'been' setelah have/has/had ('have been documented', 'had been approved'). Pastikan penanda aspek (being/been) tidak tertukar.",
        "formula": "Modal Passive: Modal + be + V3 | Continuous Passive: am/is/are/was/were + being + V3 | Perfect Passive: have/has/had + been + V3",
        "examples": [
          {
            "sentence": "The novel pharmaceutical compound is currently being evaluated in phase-three trials.",
            "translation": "Senyawa farmasi baru tersebut saat ini sedang dievaluasi dalam uji klinis fase ketiga.",
            "note": "is being evaluated = Present Continuous Passive (sedang berlangsung).",
            "isCorrect": true
          },
          {
            "sentence": "All statistical anomalies have been documented in the supplementary appendix.",
            "translation": "Seluruh anomali statistik telah didokumentasikan dalam lampiran tambahan.",
            "note": "have been documented = Present Perfect Passive (hasil yang relevan hingga kini).",
            "isCorrect": true
          },
          {
            "sentence": "All water samples must be sterilized prior to microbiological culture.",
            "translation": "Seluruh sampel air harus disterilkan sebelum pembiakan mikrobiologis.",
            "note": "must be sterilized = Modal Passive (prosedur wajib).",
            "isCorrect": true
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Impersonal Passive untuk Objektivitas Akademik",
        "explanation": "Dalam esai IELTS Task 2 dan laporan akademik TOEFL iBT, menulis 'People say...' atau 'Many scholars think...' berulang kali terasa terlalu informal. Impersonal Passive memungkinkannya diungkapkan secara objektif dan berwibawa lewat dua pola utama: Pola 1 memakai subjek penopang 'It' ('It is widely believed/acknowledged/estimated that + Clause'), dan Pola 2 menaikkan topik utamanya menjadi subjek kalimat ('Climate change is widely believed to exacerbate...').",
        "formula": "Pola 1: It is [believed / acknowledged / reported] that + Clause | Pola 2: Subject + is/are [believed / projected] + to + V1 / have + V3",
        "examples": [
          {
            "sentence": "It is believed that climate change exacerbates extreme weather events.",
            "translation": "Diyakini bahwa perubahan iklim memperburuk peristiwa cuaca ekstrem.",
            "note": "Transformasi Impersonal Passive dari 'Scholars believe that climate change exacerbates...'.",
            "isCorrect": true
          },
          {
            "sentence": "Global urban populations are projected to increase substantially by 2050.",
            "translation": "Populasi perkotaan global diproyeksikan meningkat secara substansial pada tahun 2050.",
            "note": "Pola 2 (Subjek dinaikkan): are projected to increase.",
            "isCorrect": true
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Process & Stative Passive (IELTS Task 1) + Larangan Memasifkan Verba Intransitif",
        "explanation": "Pada IELTS Academic Writing Task 1 (diagram proses & peta), Process Passive (\"is heated\", \"is filtered\", \"is transported\") dan Stative Passive (\"is located\", \"is composed of\", \"is equipped with\") adalah struktur utama untuk mendeskripsikan tahapan mesin atau perubahan lokasi tanpa mengulang pelaku (\"workers\"). Namun, pegang satu larangan mutlak yang diserap dari valensi kata kerja: hanya verba TRANSITIF berobjek langsung yang boleh dipasifkan. Verba INTRANSITIF seperti occur, happen, exist, appear, emerge, arrive, dan rise TIDAK PERNAH boleh dipasifkan (\"was occurred\" dan \"was happened\" selalu salah!).",
        "formula": "Process/Stative Passive: is heated / is transported / is located / is composed of | Intransitif (occur / happen / exist / appear / rise): SELALU AKTIF",
        "examples": [
          {
            "sentence": "Next, the crushed clay is heated in a high-temperature kiln before it is transported to the cooling chamber.",
            "translation": "Selanjutnya, tanah liat yang dihancurkan dipanaskan dalam tungku bersuhu tinggi sebelum diangkut ke ruang pendingin.",
            "note": "Process Passive (\"is heated\", \"is transported\") sangat efektif untuk diagram proses IELTS Task 1.",
            "isCorrect": true
          },
          {
            "sentence": "The laboratory is located adjacent to the engineering faculty building.",
            "translation": "Laboratorium tersebut terletak bersebelahan dengan gedung fakultas teknik.",
            "note": "is located = Stative Passive (menggambarkan posisi tetap, bukan aksi memindahkan).",
            "isCorrect": true
          },
          {
            "sentence": "The solar eclipse occurred without significant cloud obstruction.",
            "translation": "Gerhana matahari tersebut terjadi tanpa halangan awan yang signifikan.",
            "note": "occur adalah verba intransitif -> wajib aktif 'occurred' (bukan 'was occurred').",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The solar eclipse was occurred without significant cloud obstruction.",
          "correctSentence": "The solar eclipse occurred without significant cloud obstruction.",
          "linguisticReason": "Occur adalah verba intransitif yang tidak memiliki objek langsung sehingga secara gramatikal tidak dapat diubah menjadi bentuk pasif."
        },
        "commonPitfall": "Memasifkan 'happen', 'occur', 'exist', atau 'appear' karena terbiasa dengan bentuk awalan 'ter-' dalam bahasa Indonesia ('terjadi' -> keliru ditulis 'was happened/was occurred')."
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penggunaan Passive Voice yang tepat sangat membantu menjelaskan tahapan proses dan hasil secara objektif pada kriteria Task Achievement dan Grammatical Range and Accuracy di IELTS Academic Writing Task 1 dan Task 2.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Academic Discussion, skala 1.0-6.0) menguji bentuk lengkap 'To Be + V3' dan larangan memasifkan kata kerja intransitif.",
      "scoringImpact": "Membantu memilih antara kalimat aktif dan pasif secara sadar sesuai kebutuhan objektivitas dan fokus topik."
    },
    "goldenRules": [
      "Kalimat pasif WAJIB mengandung To Be + Verb 3.",
      "Hanya kata kerja transitif (yang memiliki objek langsung) yang dapat dipasifkan."
    ],
    "questions": [
      {
        "id": "q-m29-3",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "Identify the sentence where an intransitive verb is incorrectly passivized:",
        "options": [
          "The catastrophic volcanic eruption was occurred in the late afternoon.",
          "The catastrophic volcanic eruption occurred in the late afternoon.",
          "The experimental hypothesis was thoroughly tested by the team.",
          "The preliminary findings were confirmed during peer review."
        ],
        "correctAnswer": "The catastrophic volcanic eruption was occurred in the late afternoon.",
        "explanation": "Verba intransitif seperti occur, happen, exist, vanish, arrive tidak memiliki objek langsung dan TIDAK PERNAH BISA DIJADIKAN PASIF (was occurred ❌ ➔ occurred ✔️). Ini adalah salah satu kesalahan paling fatal dalam esai IELTS/TOEFL.",
        "ruleReference": "Modul 31: Non-Passivizable Intransitive Verbs",
        "errorTag": "PASSIVE-VOICE"
      },
      {
        "id": "q-m29-2",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "Convert the active sentence into impersonal academic passive: \"Scholars believe that climate change exacerbates extreme weather events.\"",
        "options": [
          "Extreme weather events are believed to be exacerbated by climate change by scholars.",
          "It is believed that climate change exacerbates extreme weather events.",
          "Climate change was believed to exacerbate extreme weather events.",
          "It was believed that extreme weather events exacerbated climate change."
        ],
        "correctAnswer": "It is believed that climate change exacerbates extreme weather events.",
        "explanation": "Impersonal passive menggunakan struktur It + is + V3 (believed/thought/hypothesized) + that clause untuk menjaga nada objektif tanpa menyebutkan pelaku secara eksplisit.",
        "ruleReference": "Modul 31: Impersonal Reporting Passive in Academic Writing",
        "errorTag": "PASSIVE-VOICE"
      },
      {
        "id": "q-m29-1",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "The clinical specimens _____ in a temperature-controlled cryogenic chamber.",
        "options": [
          "have stored",
          "were stored",
          "stored",
          "were storing"
        ],
        "correctAnswer": "were stored",
        "explanation": "Spesimen tidak menyimpan diri sendiri melainkan disimpan (pasif lampau) -> \"were stored\".",
        "ruleReference": "Modul 31: Passive Voice Construction",
        "errorTag": "PASSIVE-VOICE"
      },
      {
        "id": "q-m29-2b",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "The experimental data _____ by two independent research teams before being published.",
        "options": [
          "has verified",
          "verified",
          "verifying",
          "was verified"
        ],
        "correctAnswer": "was verified",
        "explanation": "Kalimat pasif Simple Past: \"was verified\" (To Be lampau + Past Participle V3). Agen tindakan tidak disebutkan (agent suppression), umum dalam laporan ilmiah.",
        "ruleReference": "Modul 31: Passive Voice Simple Past - Agent Suppression",
        "errorTag": "PASSIVE-VOICE"
      },
      {
        "id": "q-m29-3b",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "Which sentence demonstrates the correct use of STATIVE PASSIVE in academic writing?",
        "options": [
          "The report is being written by the committee at this moment.",
          "The data is currently being analyzed by the statistics department.",
          "The laboratory is located adjacent to the engineering faculty building.",
          "The budget was approved by the board last Tuesday."
        ],
        "correctAnswer": "The laboratory is located adjacent to the engineering faculty building.",
        "explanation": "\"Is located\" adalah Stative Passive, menyatakan kondisi atau posisi hasil tindakan, bukan proses aktif. Stative Passive mendeskripsikan keadaan permanen dan tidak membutuhkan agen.",
        "ruleReference": "Modul 31: Stative Passive vs Dynamic Passive",
        "errorTag": "PASSIVE-VOICE"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m29-2",
        "flawedSentence": "The solar eclipse was occurred without significant cloud obstruction.",
        "flawLocation": "was occurred",
        "correctedSentence": "The solar eclipse occurred without significant cloud obstruction.",
        "linguisticExplanation": "\"Occur\" adalah Intransitive Verb murni dan tidak pernah memiliki bentuk pasif (was occurred ❌).",
        "acceptedVariations": [
          "The solar eclipse took place without significant cloud obstruction."
        ],
        "errorTag": "PASSIVE-VOICE",
        "acceptedFixes": [
          "The solar eclipse took place without significant cloud obstruction.",
          "The solar eclipse occurred without significant cloud obstruction"
        ]
      },
      {
        "id": "ec-m29-1",
        "flawedSentence": "The controversial report was publish by the ministry last week.",
        "flawLocation": "was publish",
        "correctedSentence": "The controversial report was published by the ministry last week.",
        "linguisticExplanation": "Setelah To Be \"was\", kata kerja pasif wajib berakhiran Past Participle \"published\" (Verb 3).",
        "errorTag": "PASSIVE-VOICE",
        "acceptedFixes": [
          "The controversial report was published by the ministry last week"
        ]
      },
      {
        "id": "ec-m29-2",
        "flawedSentence": "A breakthrough discovery of a new vaccine has been made by scientists yesterday.",
        "flawLocation": "has been made ... yesterday",
        "correctedSentence": "A breakthrough discovery of a new vaccine was made by scientists yesterday.",
        "linguisticExplanation": "\"Yesterday\" adalah penanda waktu lampau spesifik yang tidak kompatibel dengan Present Perfect. Gunakan Simple Past Passive: \"was made by scientists yesterday\".",
        "errorTag": "PASSIVE-VOICE",
        "acceptedFixes": [
          "A breakthrough discovery of a new vaccine was made by scientists yesterday"
        ]
      }
    ]
  },
  {
    "id": "modul-b2-perfect-continuous-future-perfect",
    "stageNumber": 4,
    "stageName": "Fase 4: Upper-Intermediate (CEFR B2)",
    "categoryKey": "Tenses Logic",
    "moduleNumber": 32,
    "title": "Aspek Lanjutan: Past Perfect, Perfect Continuous, Future Perfect & Sequence of Tenses",
    "subtitle": "Kronologi dua titik lampau (had + V3), durasi proses (have/had been + V-ing), target selesai masa depan (will have + V3), dan Sequence of Tenses dalam kalimat majemuk",
    "levelBadge": "Fase 4 (B2) · Modul 32",
    "estimatedMinutes": 30,
    "usedInExams": [
      "IELTS Writing T1",
      "IELTS Speaking P2",
      "IELTS Reading"
    ],
    "prerequisite": "Modul 31 (Passive Voice & Deskripsi Proses Akademik)",
    "advancedTerminology": [
      {
        "term": "Past Perfect & Anteriority ('Past of the Past')",
        "plainLabel": "Aksi yang sudah tuntas SEBELUM kejadian lampau lain ('had + V3')",
        "note": "Digunakan terutama bersama 'by the time', 'before', atau saat menceritakan kilas balik agar urutan dua peristiwa lampau tidak ambigu."
      },
      {
        "term": "Perfect Continuous Aspect",
        "plainLabel": "Menyoroti durasi dan kesinambungan proses ('have/has/had been + V-ing')",
        "note": "Berbeda dari Perfect Simple yang menyoroti hasil atau jumlah, Perfect Continuous menyoroti proses yang terus berjalan selama rentang waktu tertentu."
      },
      {
        "term": "Future Perfect Milestone",
        "plainLabel": "Aksi yang sudah akan rampung sebelum batas waktu masa depan ('by ..., will have + V3')",
        "note": "Sangat produktif untuk proyeksi data, laporan kebijakan, dan rencana karier."
      }
    ],
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat level B2: satu memakai Past Perfect ('by the time... had + V3'), satu memakai Present/Past Perfect Continuous ('have/had been + V-ing' dengan durasi 'for/since'), dan satu memakai Future Perfect ('By 2030, ... will have + V3').",
      "exampleStarter": "By the time the train arrived, we had already bought our tickets. Our team has been developing this app for eight months. By 2030, solar energy will have replaced many older power plants.",
      "rubricChecks": [
        "Past Perfect ('had + V3') dipakai untuk peristiwa yang lebih dulu selesai sebelum titik Simple Past.",
        "Perfect Continuous ('have/has/had been + V-ing') memakai kata kerja dinamis (bukan stative verb seperti 'know') dengan penanda durasi.",
        "Future Perfect ('will have + V3') dipasangkan dengan penanda batas masa depan ('by 2030', 'by the end of the year')."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Di Fase 2 (A2), kamu sudah memantapkan tenses inti sehari-hari tanpa dibebani semua aspek lanjutan sekaligus. Sekarang di level B2, kita melangkah ke empat aspek waktu presisi yang paling sering membedakan laporan akademik dan profesional yang tajam: Past Perfect ('had + V3'), Present Perfect Continuous ('have/has been + V-ing'), Past Perfect Continuous ('had been + V-ing'), dan Future Perfect ('will have + V3').\n\nKeempat bentuk ini tidak dipakai di setiap kalimat, melainkan dipilih secara strategis ketika kamu perlu menandai urutan kronologis dua peristiwa lampau, menekankan lamanya sebuah proses yang sedang/telah berlangsung, atau memproyeksikan pencapaian sebelum tenggat masa depan.",
    "coreConceptSummary": "1. Past Perfect (had + V3): menandai peristiwa yang lebih dulu selesai SEBELUM peristiwa lampau kedua ('By the time the committee met, the team had submitted the proposal'). Jangan memakai Past Perfect untuk satu peristiwa lampau tunggal dengan 'yesterday'.\n2. Present Perfect Continuous (have/has been + V-ing): menekankan durasi dan kesinambungan proses dari masa lalu sampai sekarang ('Researchers have been monitoring air quality since 2020').\n3. Past Perfect Continuous (had been + V-ing): menekankan durasi proses yang sudah berjalan sebelum kejadian lampau lain memotongnya ('She had been working for two years before she moved abroad').\n4. Future Perfect (will have + V3): menyatakan target yang sudah akan selesai sebelum titik waktu masa depan ('By 2030, electric vehicles will have captured a larger share of urban transit').",
    "decisionTree": [
      {
        "step": "Langkah 1: Cek Titik Acuan Waktu",
        "question": "Apakah kamu menghubungkan dua kejadian di masa lalu, durasi proses sampai kini/lalu, atau target sebelum batas waktu masa depan?",
        "branches": [
          {
            "condition": "Kejadian 1 selesai sebelum kejadian lampau 2 (by the time / before)",
            "outcome": "Past Perfect (had + V3) atau Past Perfect Continuous (had been + V-ing untuk durasi)",
            "rule": "Contoh: By the time we arrived, the lecture had started."
          },
          {
            "condition": "Proses panjang yang dimulai di masa lalu dan masih berlangsung sekarang",
            "outcome": "Present Perfect Continuous (have/has been + V-ing)",
            "rule": "Contoh: The city has been building the subway line for four years."
          },
          {
            "condition": "Aksi yang sudah akan rampung sebelum batas waktu depan (By 2030 / By the time + V1)",
            "outcome": "Future Perfect (will have + V3)",
            "rule": "Contoh: By next December, she will have completed her master's degree."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "I've been working on this report all week, and I'll finish it by Friday.",
      "standard": "I have been preparing this report all week, and by Friday I will have finalized every section.",
      "academicHigh": "By 2030, regional transit authorities will have expanded rail capacity after they had been testing electric fleets for five years.",
      "analysis": "Penggunaan aspek lanjutan ini memperjelas hubungan sebab-akibat dan kronologi dalam laporan data, esai argumentatif, serta wawancara kerja."
    },
    "canDoChecklist": [
      "Mampu membedakan kapan Past Perfect (had + V3) benar-benar dibutuhkan dan kapan Simple Past sudah cukup.",
      "Mampu memilih Present/Past Perfect Continuous untuk durasi proses (serta menghindari stative verb dalam bentuk -ing).",
      "Mampu menyusun proyeksi Future Perfect dengan penanda 'by + waktu masa depan' dan 'by the time + Simple Present'."
    ],
    "pocketAxioms": [
      "Past Perfect (had + V3) butuh titik pembanding lampau lain; untuk 1 kejadian kemarin saja, cukup Simple Past.",
      "Perfect Continuous menyoroti durasi proses ('for six months', 'all morning'); hindari untuk stative verb (know, own, believe).",
      "Penanda 'By + waktu masa depan' ('By 2030', 'By the end of the decade') adalah sinyal alami untuk Future Perfect ('will have + V3')."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Past Perfect (had + V3): Mengurutkan Dua Kejadian Lampau",
        "explanation": "Gunakan Past Perfect untuk aksi yang terjadi LEBIH DULU sebelum aksi lampau kedua (Simple Past). Pola ini sangat jelas bersama 'by the time', 'already', atau saat menjelaskan alasan masa lalu. Sebaliknya, jika hanya ada satu kejadian lampau dengan 'yesterday', tetap gunakan Simple Past biasa.",
        "formula": "By the time + Subjek + V2, Subjek + had + (already) + V3",
        "examples": [
          {
            "sentence": "By the time the review panel met, the coordinator had already revised the budget.",
            "translation": "Pada saat panel peninjau bertemu, koordinator sudah merevisi anggaran tersebut.",
            "note": "had revised terjadi lebih dulu daripada met."
          },
          {
            "sentence": "She felt relieved because she had backed up all her files before the laptop crashed.",
            "translation": "Dia merasa lega karena sudah mencadangkan seluruh berkasnya sebelum laptopnya rusak.",
            "note": "had backed up mendahului crashed."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The technician had finished the inspection yesterday.",
          "correctSentence": "The technician finished the inspection yesterday.",
          "linguisticReason": "Hanya ada satu kejadian lampau dengan 'yesterday' tanpa titik lampau kedua sebagai pembanding, sehingga wajib memakai Simple Past ('finished')."
        }
      },
      {
        "stepNumber": "02",
        "title": "Present Perfect Continuous vs Past Perfect Continuous (Durasi Proses)",
        "explanation": "Bila kamu ingin menyoroti betapa lama suatu proses aktif berlangsung, gunakan Perfect Continuous. Present Perfect Continuous (have/has been + V-ing) berjalan dari masa lalu sampai sekarang, sedangkan Past Perfect Continuous (had been + V-ing) berjalan selama rentang waktu tertentu SEBELUM terpotong oleh peristiwa lampau lain. Ingat: jangan gunakan bentuk -ing untuk kata kerja keadaan seperti 'know', 'belong', atau 'own'.",
        "formula": "Hingga kini: S + have/has been + V-ing + for/since | Hingga titik lampau: S + had been + V-ing + before/when + V2",
        "examples": [
          {
            "sentence": "Urban planners have been testing the new bus corridor for over six months.",
            "translation": "Para perencana kota telah menguji koridor bus baru itu selama lebih dari enam bulan.",
            "note": "Proses dimulai 6 bulan lalu dan masih berlangsung sekarang -> have been testing."
          },
          {
            "sentence": "By the time the grant ended, the engineering team had been developing the prototype for two years.",
            "translation": "Pada saat dana hibah berakhir, tim teknik telah mengembangkan prototipe itu selama dua tahun.",
            "note": "Durasi 2 tahun yang berjalan sebelum titik lampau 'ended' -> had been developing."
          }
        ],
        "commonPitfall": "Menulis 'She has been knowing him for five years' (salah karena 'know' adalah stative verb). Yang benar: 'She has known him for five years'."
      },
      {
        "stepNumber": "03",
        "title": "Future Perfect (will have + V3): Target Selesai di Masa Depan",
        "explanation": "Gunakan Future Perfect untuk menyatakan aksi yang diproyeksikan SUDAH SELESAI sebelum titik waktu tertentu di masa depan. Sinyal utamanya adalah 'by + waktu masa depan' ('by 2030', 'by the end of this decade') atau 'by the time + Simple Present'.",
        "formula": "By [waktu masa depan] / By the time + S + V1, S + will have + V3",
        "examples": [
          {
            "sentence": "By 2030, renewable sources will have become a major share of regional electricity.",
            "translation": "Pada tahun 2030, sumber terbarukan akan sudah menjadi porsi utama listrik regional.",
            "note": "By 2030 -> will have become."
          },
          {
            "sentence": "By the time you arrive at the station, the express train will have departed.",
            "translation": "Pada saat kamu tiba di stasiun, kereta ekspres itu akan sudah berangkat.",
            "note": "By the time + arrive (Present Simple) -> will have departed."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "By the end of next year, the company will finish three new warehouses.",
          "correctSentence": "By the end of next year, the company will have finished three new warehouses.",
          "linguisticReason": "Frasa 'By the end of next year' menekankan penyelesaian SEBELUM tenggat masa depan, sehingga Future Perfect ('will have finished') jauh lebih presisi."
        }
      },
      {
        "stepNumber": "04",
        "title": "Sequence of Tenses dalam Kalimat Majemuk",
        "explanation": "Dalam sebuah kalimat yang punya klausa utama dan bawahan, aturan harmonisasi sangat dijunjung tinggi lewat prinsip Sequence of Tenses. Jika kalimat utamamu sudah berjangkar di perairan masa lalu (Past Tense), klausa anakannya tidak boleh seenaknya berlayar di perairan Present; ia wajib menundukkan bentuk ke masa lampau juga demi keselarasan alur mundur. Namun, fleksibilitas tetap berlaku, kalau sang anakan menyampaikan fakta saintifik abadi yang tidak berubah dari dulu hingga sekarang, kamu boleh membiarkannya tetap utuh di bentuk awalnya.",
        "formula": "Past Main Clause + Past Subordinate Clause (Kecuali Universal Truth)",
        "examples": [
          {
            "sentence": "The researchers discovered that the polymer broke down under extreme heat.",
            "translation": "Para peneliti menemukan bahwa polimer tersebut terurai di bawah panas ekstrem.",
            "note": "discovered (Past) -> broke down (Past).",
            "isCorrect": true
          },
          {
            "sentence": "Galileo demonstrated that the earth revolves around the sun.",
            "translation": "Galileo mendemonstrasikan bahwa bumi berputar mengelilingi matahari.",
            "note": "revolves tetap Present karena fakta universal.",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Memundurkan kebenaran ilmiah universal secara kaku (\"demonstrated that water boiled at 100 degrees\") padahal fakta abadi tetap memakai Present Simple (\"boils\")."
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penggunaan tepat Past Perfect (grafik historis), Present Perfect Continuous (tren berjalan), dan Future Perfect (proyeksi masa depan) memperkaya variasi struktur pada kriteria Grammatical Range and Accuracy di IELTS Writing Task 1 dan Task 2.",
      "toeflApplication": "TOEFL iBT 2026 (Academic Discussion dan Build a Sentence, skala 1.0-6.0) secara teratur menguji keselarasan kronologi 'by the time + Simple Past -> had + V3' dan 'by + tahun masa depan -> will have + V3'.",
      "scoringImpact": "Memisahkan aspek lanjutan ini di level B2 membantu kamu menulis laporan kronologis dan proyeksi secara akurat tanpa memaksakan tense kompleks secara tidak alami."
    },
    "goldenRules": [
      "Gunakan Past Perfect (had + V3) hanya untuk aksi yang lebih dulu tuntas sebelum peristiwa lampau kedua.",
      "Gunakan Perfect Continuous (have/has/had been + V-ing) untuk menekankan durasi proses aktif, dan hindari pada kata kerja statif seperti 'know' atau 'own'.",
      "Pasangkan 'by + titik waktu masa depan' atau 'by the time + Simple Present' dengan Future Perfect ('will have + V3')."
    ],
    "questions": [
      {
        "id": "q-mb2t-1",
        "category": "Tenses Logic",
        "difficulty": "Menengah",
        "question": "By the time the audit committee convened, the finance manager _____ the revised report.",
        "options": [
          "has submitted",
          "had already submitted",
          "was submitting",
          "submits"
        ],
        "correctAnswer": "had already submitted",
        "explanation": "'By the time + Simple Past (convened)' menuntut Past Perfect ('had already submitted') untuk aksi yang telah selesai lebih dulu.",
        "ruleReference": "Modul 32: Past Perfect Chronology (By the Time)",
        "errorTag": "PP-VS-PS"
      },
      {
        "id": "q-mb2t-2",
        "category": "Tenses Logic",
        "difficulty": "Menengah",
        "question": "The transit agency _____ the new electric bus system for over eight months and plans to expand it next quarter.",
        "options": [
          "tested",
          "is testing",
          "has been testing",
          "will have tested"
        ],
        "correctAnswer": "has been testing",
        "explanation": "Proses pengujian dimulai lebih dari delapan bulan lalu ('for over eight months') dan masih berlanjut sekarang, sehingga Present Perfect Continuous ('has been testing') paling tepat.",
        "ruleReference": "Modul 32: Present Perfect Continuous untuk Durasi",
        "errorTag": "PP-VS-PS"
      },
      {
        "id": "q-mb2t-3",
        "category": "Tenses Logic",
        "difficulty": "Menengah",
        "question": "By the time the project funding ended, the engineering team _____ on the prototype for nearly two years.",
        "options": [
          "had been working",
          "has been working",
          "worked",
          "will have worked"
        ],
        "correctAnswer": "had been working",
        "explanation": "Durasi proses ('for nearly two years') yang berlangsung sebelum titik lampau ('ended') menggunakan Past Perfect Continuous: 'had been working'.",
        "ruleReference": "Modul 32: Past Perfect Continuous",
        "errorTag": "PP-VS-PS"
      },
      {
        "id": "q-mb2t-4",
        "category": "Tenses Logic",
        "difficulty": "Menengah",
        "question": "By 2030, analysts expect that solar power _____ fossil fuels in several regional grids.",
        "options": [
          "surpasses",
          "surpassed",
          "has surpassed",
          "will have surpassed"
        ],
        "correctAnswer": "will have surpassed",
        "explanation": "Penanda tenggat masa depan 'By 2030' dipasangkan dengan Future Perfect: 'will have surpassed'.",
        "ruleReference": "Modul 32: Future Perfect dengan By + Waktu Masa Depan",
        "errorTag": "PP-VS-PS"
      },
      {
        "id": "q-mb2t-5",
        "category": "Tenses Logic",
        "difficulty": "Lanjutan",
        "question": "Which sentence uses a perfect or perfect continuous tense accurately without a stative-verb error?",
        "options": [
          "She has been knowing her mentor since graduate school.",
          "The team had finished the survey yesterday morning.",
          "By next June, my colleague will have completed her doctoral thesis.",
          "They are working at the regional clinic since 2019."
        ],
        "correctAnswer": "By next June, my colleague will have completed her doctoral thesis.",
        "explanation": "'By next June + will have completed' benar untuk target selesai di masa depan. Pilihan lain salah memakai stative verb dalam -ing ('knowing'), memakai Past Perfect tunggal bersama 'yesterday', atau Present Continuous bersama 'since'.",
        "ruleReference": "Modul 32: Akurasi Aspek Lanjutan (B2)",
        "errorTag": "PP-VS-PS"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-mb2t-1",
        "flawedSentence": "By the time the final results were announced, the director already left the building.",
        "flawLocation": "already left",
        "correctedSentence": "By the time the final results were announced, the director had already left the building.",
        "linguisticExplanation": "Kepergian direktur terjadi SEBELUM hasil diumumkan ('By the time + Simple Past'), sehingga wajib memakai Past Perfect ('had already left').",
        "acceptedVariations": [
          "By the time the final results were announced, the director had left the building."
        ],
        "acceptedFixes": [
          "By the time the final results were announced, the director had left the building.",
          "By the time the final results were announced, the director had already left the building"
        ],
        "errorTag": "PP-VS-PS"
      },
      {
        "id": "ec-mb2t-2",
        "flawedSentence": "The regional hospital is operating in this district since 1995.",
        "flawLocation": "is operating ... since 1995",
        "correctedSentence": "The regional hospital has been operating in this district since 1995.",
        "linguisticExplanation": "Proses yang dimulai sejak 1995 ('since 1995') dan masih berjalan sampai sekarang wajib menggunakan Present Perfect Continuous ('has been operating') atau Present Perfect ('has operated').",
        "acceptedVariations": [
          "The regional hospital has operated in this district since 1995."
        ],
        "acceptedFixes": [
          "The regional hospital has operated in this district since 1995.",
          "The regional hospital has been operating in this district since 1995"
        ],
        "errorTag": "PP-VS-PS"
      },
      {
        "id": "ec-mb2t-3",
        "flawedSentence": "By 2030, the city will build four new commuter rail lines.",
        "flawLocation": "will build",
        "correctedSentence": "By 2030, the city will have built four new commuter rail lines.",
        "linguisticExplanation": "Penanda batas waktu selesai di masa depan ('By 2030') menuntut Future Perfect ('will have built').",
        "acceptedVariations": [
          "By 2030, the city will have built four new commuter rail lines"
        ],
        "acceptedFixes": [
          "By 2030, the city will have built four new commuter rail lines"
        ],
        "errorTag": "PP-VS-PS"
      }
    ]
  },
  {
    "id": "modul-22-clause-anatomy",
    "stageNumber": 4,
    "stageName": "Fase 4: Upper-Intermediate (CEFR B2)",
    "categoryKey": "Sentence Architecture",
    "moduleNumber": 33,
    "title": "Anatomy of a Clause: Subject, Finite Verb, Complements, and Adjuncts",
    "subtitle": "Membedah rangka konstituen kalimat dan membedakan Finite vs Non-finite Verb",
    "levelBadge": "Fase 4 (B2) · Modul 33",
    "estimatedMinutes": 30,
    "usedInExams": [
      "TOEFL 2026 Build a Sentence",
      "IELTS Reading",
      "IELTS Writing T1-T2"
    ],
    "prerequisite": "Modul 32 (Aspek Lanjutan: Past Perfect, Perfect Continuous, Future Perfect & Sequence of Tenses)",
    "contentRevision": 2,
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat B2 yang masing-masing memiliki Subjek + Kata Kerja Utama (Finite Verb) yang jelas, termasuk satu kalimat kompleks diawali anak kalimat ('Although...') dan satu subjek gerund ('Reading...').",
      "exampleStarter": "Although the morning rain delayed traffic, all delegates arrived on time. The new transit policy promises shorter commutes. Reviewing daily notes improves long-term memory.",
      "rubricChecks": [
        "Setiap kalimat memiliki minimal satu induk kalimat lengkap dengan Subjek dan kata kerja utama yang terikat waktu (bukan hanya V-ing tanpa To Be).",
        "Anak kalimat ('Although...', 'While...') selalu disambung ke induk kalimat, tidak dibiarkan berdiri sendiri.",
        "Subjek berupa frasa gerund ('Reviewing daily notes') diikuti kata kerja tunggal ('improves')."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Sebelum melangkah ke struktur kalimat kompleks B2-C1, kamu harus mampu membaca 'kerangka X-ray' setiap kalimat dalam hitungan detik: mana Subjeknya, mana Finite Verb (kata kerja berkonjugasi) yang menjadi jantung kalimat, mana Pelengkap wajib (Complements), dan mana Keterangan tambahan (Adjuncts).\n\nDi modul ini, kamu akan membedakan Phrase vs Clause, mengenali Finite vs Non-Finite Verbs (termasuk klausa Gerund sebagai subjek dan menghindari jebakan fragmen V-ing), memisahkan Complements dari Adjuncts, serta menguasai Independent vs Dependent Clauses termasuk Adverbial Clause of Concession ('Although / Even though').",
    "coreConceptSummary": "Setiap kalimat bahasa Inggris yang sah wajib memiliki minimal satu Independent Clause yang berdiri di atas [Subject + Finite Verb] (kata kerja yang terikat pada tense dan jumlah subjek, seperti 'conducted' atau 'promises'). Sebaliknya, Non-Finite Verbs (V-ing tanpa auxiliary, V3 tanpa auxiliary, dan to-V1) TIDAK BISA menjadi predikat utama kalimat ('The policy promising reductions' adalah fragmen; wajib diubah menjadi 'The policy promises reductions'), meski Gerund clause dapat bertindak sebagai Subjek ('Running experiments repeatedly is essential').\n\nDi dalam klausa, bedakan Complements (unsur wajib yang dituntut kata kerja agar makna utuh) dengan Adjuncts (keterangan opsional cara, waktu, atau tempat seperti 'quickly' yang bisa dihapus tanpa merusak tata bahasa). Pastikan pula anak kalimat dependen seperti Adverbial Clause of Concession ('Although / Even though...') selalu menempel pada induk kalimat dengan koma, bukan berdiri sendiri dengan titik, dan subjek induk kalimat selaras dengan pembuka infinitive ('To apply for the grant, the applicant...').",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Phrase vs Clause & Syarat Wajib [Subject + Finite Verb]",
        "explanation": "Perbedaan mendasar antara Frasa (Phrase) dan Klausa (Clause) terletak pada keberadaan pasangan Subjek dan Kata Kerja Finitis (Finite Verb). Sebuah Frasa ('the rapid expansion of coastal cities', 'after the final review') hanyalah kelompok kata tanpa mesin penggerak predikat. Sebuah Klausa wajib memiliki Subjek + Finite Verb. Jika klausa itu sudah utuh maknanya dan tidak diawali kata hubung subordinatif, ia disebut Independent Clause dan sah berdiri sebagai kalimat lengkap.",
        "formula": "Phrase = Tanpa [S + Finite V] | Independent Clause = [Subject] + [Finite Verb] (Makna utuh, sah diakhiri titik)",
        "examples": [
          {
            "sentence": "The experimental results contradicted standard statistical models.",
            "translation": "Hasil eksperimen tersebut bertentangan dengan model statistik standar.",
            "note": "Independent Clause lengkap: Subjek ('The experimental results') + Finite Verb lampau ('contradicted') + Object.",
            "isCorrect": true
          },
          {
            "sentence": "The research team conducted the nationwide survey across twelve provinces.",
            "translation": "Tim peneliti melaksanakan survei nasional tersebut di dua belas provinsi.",
            "note": "'conducted' adalah Finite Verb (menunjukkan Simple Past), berbeda dari 'conducting' atau 'to conduct'.",
            "isCorrect": true
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Finite vs Non-Finite Verbs (V-ing, V3, to-V1) & Subjek Non-Finite",
        "explanation": "Finite Verb berubah bentuk mengikuti tense dan jumlah subjek (conducts, conducted, has conducted). Sebaliknya, Non-Finite Verb (V-ing, V3, dan to-V1 tanpa kata bantu) tidak terikat tense dan TIDAK PERNAH bisa menjadi predikat utama kalimat. Menulis 'The new renewable policy promising significant reductions.' menciptakan Sentence Fragment karena tidak ada Finite Verb! Namun, Non-Finite Clause dapat menduduki posisi lain secara sah: misalnya Gerund Clause sebagai Subjek ('Running experiments repeatedly is essential' -> diikuti Finite Verb tunggal 'is'), atau Infinitive Clause pembuka tujuan ('To apply for the grant, the applicant must...') dengan syarat Subjek induk kalimatnya harus pelaku yang melakukan aksi 'to apply' tersebut.",
        "formula": "Predikat Utama = WAJIB Finite Verb | Gerund Clause sebagai Subjek + Finite Verb Tunggal | To-V1 (Tujuan), + [Pelaku yang sama] + Finite Verb",
        "examples": [
          {
            "sentence": "The new renewable policy promises significant reductions in carbon emissions.",
            "translation": "Kebijakan energi terbarukan baru tersebut menjanjikan pengurangan emisi karbon yang signifikan.",
            "note": "'promises' adalah Finite Verb Present Simple (memperbaiki fragmen 'promising').",
            "isCorrect": true
          },
          {
            "sentence": "Running experiments repeatedly is essential for scientific validity.",
            "translation": "Menjalankan eksperimen secara berulang sangat penting bagi validitas ilmiah.",
            "note": "'Running experiments repeatedly' = Non-Finite Verb Clause yang sah bertindak sebagai Subjek; Finite Verb-nya adalah 'is'.",
            "isCorrect": true
          },
          {
            "sentence": "To apply for the research grant, the applicant is required to demonstrate academic qualifications.",
            "translation": "Untuk melamar hibah penelitian tersebut, pelamar diwajibkan menunjukkan kualifikasi akademik.",
            "note": "Subjek induk kalimat ('the applicant') adalah pihak yang melamar ('to apply'), bukan 'academic qualifications'.",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The new renewable policy promising significant reductions in emissions.",
          "correctSentence": "The new renewable policy promises significant reductions in emissions.",
          "linguisticReason": "'Promising' tanpa kata bantu (is/was) adalah non-finite participle, bukan Finite Verb; ubah menjadi 'promises' agar kalimat memiliki predikat utama yang sah."
        }
      },
      {
        "stepNumber": "03",
        "title": "Complements (Inti Wajib) vs Adjuncts (Keterangan Opsional)",
        "explanation": "Saat membedah klausa, pisahkan dua jenis unsur tambahan setelah kata kerja: Complements dan Adjuncts. Complements (Direct Object, Indirect Object, Subject/Object Complement) adalah unsur WAJIB yang dituntut oleh makna kata kerja; jika dihapus, kalimat menjadi timpang ('The physicist solved ___' terasa belum selesai tanpa 'the equation'). Sebaliknya, Adjuncts adalah keterangan opsional (cara/manner, waktu/time, tempat/place, frekuensi) yang memperkaya detail dan bisa dihapus tanpa merusak struktur gramatikal inti ('The renowned physicist [quickly] solved the equation [in the laboratory]').",
        "formula": "Inti Wajib: Subject + Verb + [Complement] | Opsional: + [Adjunct: Manner / Place / Time]",
        "examples": [
          {
            "sentence": "The renowned physicist quickly solved the differential equation.",
            "translation": "Fisikawan ternama tersebut dengan cepat memecahkan persamaan diferensial itu.",
            "note": "'quickly' = Manner Adjunct (opsional, memodifikasi 'solved'); 'the differential equation' = Direct Object Complement (wajib).",
            "isCorrect": true
          },
          {
            "sentence": "The delegates reviewed the draft treaty in Geneva yesterday.",
            "translation": "Para delegasi meninjau rancangan perjanjian tersebut di Jenewa kemarin.",
            "note": "'in Geneva' (Place Adjunct) dan 'yesterday' (Time Adjunct) bisa dilepas dan inti 'The delegates reviewed the draft treaty' tetap utuh.",
            "isCorrect": true
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Independent vs Dependent Clauses & Klausa Adverbial Konsesif",
        "explanation": "Begitu sebuah klausa lengkap diberi kata hubung subordinatif di depannya (although, even though, whereas, because, while, if, unless), statusnya langsung berubah menjadi Dependent (Subordinate) Clause yang tidak boleh lagi berdiri sendiri dengan tanda titik. Jenis yang sangat berguna untuk argumen seimbang IELTS dan TOEFL iBT adalah Adverbial Clause of Concession (konsesi/pertentangan) memakai 'Although', 'Even though', atau 'Whereas': ia mengakui suatu keterbatasan atau sisi lawan sebelum menyampaikan klaim utama di Independent Clause.",
        "formula": "[Subordinator Konsesif (Although / Even though / Whereas) + S + V], + [Independent Clause].",
        "examples": [
          {
            "sentence": "Even though the sample size was limited, the statistical findings achieved significance.",
            "translation": "Meskipun ukuran sampelnya terbatas, temuan statistik tersebut mencapai signifikansi.",
            "note": "'Even though the sample size was limited' = Adverbial Clause of Concession (Dependent) yang ditautkan dengan koma ke induk kalimat.",
            "isCorrect": true
          },
          {
            "sentence": "Although the data was robust, the committee rejected the manuscript on methodological grounds.",
            "translation": "Meskipun datanya kuat, komite menolak naskah tersebut atas dasar metodologis.",
            "note": "Menggabungkan anak kalimat dengan tanda koma, bukan memutusnya dengan titik.",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Although the data was robust. The committee rejected the manuscript.",
          "correctSentence": "Although the data was robust, the committee rejected the manuscript.",
          "linguisticReason": "Klausa yang diawali 'Although' adalah Dependent Clause (anak kalimat) dan tidak dapat ditutup dengan tanda titik sendirian; sambungkan ke induk kalimat dengan koma."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Memastikan setiap kalimat memiliki induk kalimat ber-Subjek dan ber-Finite Verb yang lengkap merupakan dasar ketepatan pada kriteria Grammatical Range and Accuracy di IELTS Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Academic Discussion, skala 1.0-6.0) secara intensif menguji identifikasi kalimat yang kehilangan kata kerja utama.",
      "scoringImpact": "Menjaga keutuhan struktur klausa sehingga tulisan terbebas dari sentence fragment."
    },
    "goldenRules": [
      "Setiap kalimat bahasa Inggris wajib memiliki minimal 1 Finite Verb berkonjugasi tenses.",
      "Verb-ing atau To-Infinitive yang berdiri sendiri tanpa auxiliary TIDAK BISA menjadi Finite Verb."
    ],
    "questions": [
      {
        "id": "q-m22-3",
        "category": "Sentence Architecture",
        "difficulty": "Lanjutan",
        "question": "Identify the sentence containing an Adverbial Clause of Concession:",
        "options": [
          "Even though the sample size was limited, the statistical findings achieved significance.",
          "The committee discovered that the laboratory logs had been falsified.",
          "The researcher who designed the questionnaire received an academic award.",
          "Where the tectonic plates converge, severe volcanic activity occurs regularly."
        ],
        "correctAnswer": "Even though the sample size was limited, the statistical findings achieved significance.",
        "explanation": "\"Even though the sample size was limited\" adalah Adverbial Clause of Concession (konsesi/pertentangan) yang diawali oleh subordinating conjunction Even though.",
        "ruleReference": "Modul 33: Subordinate Clause Taxonomy",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m22-2",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Which of the following examples is a grammatically complete Independent Clause?",
        "options": [
          "Because the statistical models had not been calibrated properly.",
          "Although the experimental results contradicted standard statistical models.",
          "The experimental results contradicted standard statistical models.",
          "Which contradicted standard statistical models across all parameters."
        ],
        "correctAnswer": "The experimental results contradicted standard statistical models.",
        "explanation": "Independent Clause wajib memiliki Subject (\"The experimental results\") + Finite Verb (\"contradicted\") dan mampu berdiri sendiri sebagai kalimat lengkap tanpa subordinator pemotong makna seperti Although, Because, atau Which.",
        "ruleReference": "Modul 33: Independent vs Dependent Clause Criteria",
        "errorTag": "FRAGMENT-RUNON"
      },
      {
        "id": "q-m22-1",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "Which of the following contains a valid Finite Verb?",
        "options": [
          "The research team to conduct the survey.",
          "The research team conducting the survey.",
          "The research team for conducting the survey.",
          "The research team conducted the survey."
        ],
        "correctAnswer": "The research team conducted the survey.",
        "explanation": "\"Conducted\" adalah Finite Verb bentuk Simple Past yang sah sebagai predikat klausa.",
        "ruleReference": "Modul 33: Finite Verb Identification",
        "errorTag": "FRAGMENT-RUNON"
      },
      {
        "id": "q-m22-2b",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Identify the sentence component labelled correctly: \"The renowned physicist [QUICKLY] solved the equation.\"",
        "options": [
          "[QUICKLY] is the Direct Object",
          "[QUICKLY] is a Manner Adjunct modifying the verb",
          "[QUICKLY] is an Indirect Object",
          "[QUICKLY] is a Subject Complement"
        ],
        "correctAnswer": "[QUICKLY] is a Manner Adjunct modifying the verb",
        "explanation": "\"Quickly\" adalah adverbia cara (manner adverb) yang berfungsi sebagai Adjunct, elemen opsional yang menerangkan cara aksi dilakukan.",
        "ruleReference": "Modul 33: Adjuncts in Clause Structure",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m22-3b",
        "category": "Sentence Architecture",
        "difficulty": "Lanjutan",
        "question": "Which sentence contains a NON-FINITE verb clause that correctly functions as a Subject?",
        "options": [
          "Experiments ran successfully during the third testing phase.",
          "Running experiments repeatedly is essential for scientific validity.",
          "The team ran experiments repeatedly in the controlled environment.",
          "Scientists are running new experiments to validate the hypothesis."
        ],
        "correctAnswer": "Running experiments repeatedly is essential for scientific validity.",
        "explanation": "\"Running experiments repeatedly\" adalah gerund phrase (non-finite verb clause) yang berfungsi sebagai Subject kalimat. Finite verb-nya adalah \"is essential\".",
        "ruleReference": "Modul 33: Non-Finite Verb Clauses as Subjects",
        "errorTag": "VERB-PATTERN"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m22-2",
        "flawedSentence": "Although the data was robust. The committee rejected the manuscript.",
        "flawLocation": "Although the data was robust.",
        "correctedSentence": "Although the data was robust, the committee rejected the manuscript.",
        "linguisticExplanation": "\"Although the data was robust\" adalah Dependent Clause (Sentence Fragment) yang tidak boleh diakhiri titik sendirian. Harus digabungkan dengan Independent Clause menggunakan tanda koma.",
        "acceptedVariations": [],
        "errorTag": "FRAGMENT-RUNON",
        "acceptedFixes": [
          "Although the data was robust, the committee rejected the manuscript"
        ]
      },
      {
        "id": "ec-m22-1",
        "flawedSentence": "The new renewable policy promising significant reductions in emissions.",
        "flawLocation": "promising",
        "correctedSentence": "The new renewable policy promises significant reductions in emissions.",
        "linguisticExplanation": "\"Promising\" adalah non-finite participle yang tidak sah sebagai predikat utama. Ubah menjadi finite verb \"promises\".",
        "errorTag": "FRAGMENT-RUNON",
        "acceptedFixes": [
          "The new renewable policy promises significant reductions in emissions"
        ]
      },
      {
        "id": "ec-m22-2",
        "flawedSentence": "To apply for the research grant, academic qualifications are required to be demonstrated by the applicant.",
        "flawLocation": "academic qualifications are required to be demonstrated by the applicant",
        "correctedSentence": "To apply for the research grant, the applicant is required to demonstrate academic qualifications.",
        "linguisticExplanation": "Dangling Modifier: frasa infinitif \"To apply for the research grant\" harus merujuk ke subjek kalimat utama. Subjek yang logis adalah \"the applicant\", bukan \"academic qualifications\".",
        "errorTag": "FRAGMENT-RUNON",
        "acceptedFixes": [
          "To apply for the research grant, the applicant is required to demonstrate academic qualifications"
        ]
      }
    ]
  },
  {
    "id": "modul-23-five-sentence-patterns",
    "stageNumber": 4,
    "stageName": "Fase 4: Upper-Intermediate (CEFR B2)",
    "categoryKey": "Sentence Architecture",
    "moduleNumber": 34,
    "title": "The 5 Fundamental Sentence Patterns (S-V, S-V-O, S-V-C, S-V-IO-DO, S-V-O-OC)",
    "subtitle": "Arsitektur rangka dasar kalimat bahasa Inggris dari sederhana ke kompleks",
    "levelBadge": "Fase 4 (B2) · Modul 34",
    "estimatedMinutes": 25,
    "usedInExams": [
      "TOEFL 2026 Build a Sentence",
      "IELTS Writing T2",
      "TOEFL 2026 Academic Discussion"
    ],
    "prerequisite": "Modul 33 (Anatomy of a Clause: Subject, Finite Verb, Complements, and Adjuncts)",
    "contentRevision": 2,
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat dengan pola berbeda: satu S-V-IO-DO ('awarded the student a grant' atau 'gave + objek + to'), satu S-V-C dengan linking verb, dan satu S-V-O-OC ('appointed her team lead').",
      "exampleStarter": "The committee awarded the student a travel grant. The revised timetable appears realistic. The board appointed Maya project coordinator for the autumn rollout.",
      "rubricChecks": [
        "Pada pola ditransitif (give, send, award), tidak menaruh 'to' tepat sebelum objek orang ('gave the team a report', bukan 'gave to the team a report').",
        "Kata kerja seperti 'explain' menggunakan pola 'explain + sesuatu + to + seseorang' (bukan 'explain him the rule').",
        "Pada pola S-V-O-OC ('named/appointed/considered'), pelengkap objek tersusun jelas dan alami."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Bayangkan sebuah bangunan arsitektur besar: serumit apa pun detail ruangannya, seluruh struktur selalu bertumpu pada beberapa rangka inti yang kokoh. Dalam sintaksis bahasa Inggris, jutaan kalimat sejatinya dibangun dari 5 Pola Dasar Kalimat (S-V, S-V-O, S-V-C, S-V-IO-DO, dan S-V-O-OC).\n\nDi modul ini, kamu akan memetakan kelima rangka dasar tersebut, membedakan Subject Complement (S-V-C) dari objek biasa, menguasai logika Ditransitive Verbs (S-V-IO-DO) beserta jebakan klasik 'explain to him' vs 'give him', serta menerapkan Object Complement (S-V-O-OC) untuk penobatan jabatan dan penilaian formal.",
    "coreConceptSummary": "Seluruh klausa bahasa Inggris bertumpu pada 5 Pola Dasar: S-V (intransitif mandiri), S-V-O (transitif satu objek), S-V-C (linking verb + pelengkap subjek), S-V-IO-DO (ditransitif dengan objek tidak langsung dan objek langsung), serta S-V-O-OC (kompleks transitif dengan pelengkap objek).\n\nPada pola S-V-IO-DO ('awarded the researcher a grant'), jika Direct Object diletakkan lebih dulu, wajib menyisipkan preposisi to/for ('awarded a grant to the researcher'), dan jangan pernah menaruh 'to' di depan IO bila IO mendahului DO ('gave the laboratory an endowment', bukan 'gave to the laboratory an endowment'). Hati-hati terhadap verba seperti explain, describe, suggest, dan report yang tidak menerima pola V + IO + DO, melainkan wajib 'V + DO + to + IO' ('explained the protocol to him'). Pada pola S-V-O-OC, verba seperti appoint, name, elect, deem, dan consider menyematkan jabatan atau sifat pada Direct Object.",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Peta 5 Pola Dasar Konstituen Kalimat Bahasa Inggris",
        "explanation": "Kerumitan kalimat akademik panjang biasanya hanya berasal dari penambahan keterangan (modifier) di sekitar salah satu dari lima inti struktur berikut: (1) S-V: subjek + verba intransitif yang utuh tanpa objek; (2) S-V-O: subjek + verba transitif + satu Direct Object; (3) S-V-C: subjek + linking verb + Subject Complement; (4) S-V-IO-DO: subjek + verba ditransitif + penerima (Indirect Object) + barang/hal yang diberikan (Direct Object); dan (5) S-V-O-OC: subjek + verba + Direct Object + Object Complement yang menerangkan status/sifat objek tersebut.",
        "formula": "1) S-V | 2) S-V-O | 3) S-V-C | 4) S-V-IO-DO | 5) S-V-O-OC",
        "examples": [
          {
            "sentence": "Global inflation subsided rapidly after the policy shift.",
            "translation": "Inflasi global mereda dengan cepat setelah perubahan kebijakan tersebut.",
            "note": "Pola S-V (subsided = intransitif; 'rapidly...' adalah keterangan/adjunct).",
            "isCorrect": true
          },
          {
            "sentence": "The editorial board reviewed twenty manuscripts this month.",
            "translation": "Dewan editorial meninjau dua puluh naskah bulan ini.",
            "note": "Pola S-V-O (twenty manuscripts = Direct Object).",
            "isCorrect": true
          },
          {
            "sentence": "The empirical evidence remains conclusive across diverse cohorts.",
            "translation": "Bukti empiris tersebut tetap konklusif di berbagai kelompok.",
            "note": "Pola S-V-C (remains = Linking Verb; conclusive = Subject Complement).",
            "isCorrect": true
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Pola S-V-C: Subject Complement setelah Linking Verbs",
        "explanation": "Pada pola S-V-C, kata kerja (be, seem, appear, remain, become, prove, feel) tidak memindahkan tindakan ke objek luar, melainkan bertindak seperti tanda sama dengan (=) yang menghubungkan Subjek dengan Subject Complement. Pelengkap subjek ini berfungsi mendefinisikan identitas (Noun Phrase) atau sifat (Adjective) milik subjek, bukan menerangkan cara kerja kata kerja, sehingga tidak boleh diganti dengan Adverb berakhiran -ly.",
        "formula": "Subject + Linking Verb (=) + Subject Complement [Adjective / Noun Phrase]",
        "examples": [
          {
            "sentence": "The proposed environmental policy seems effective.",
            "translation": "Kebijakan lingkungan yang diusulkan tersebut tampak efektif.",
            "note": "seems + effective (Adjective Subject Complement, bukan effectively).",
            "isCorrect": true
          },
          {
            "sentence": "Dr. Elena Vance became the department chair in 2024.",
            "translation": "Dr. Elena Vance menjadi ketua departemen pada tahun 2024.",
            "note": "the department chair = Noun Phrase Subject Complement yang merujuk kembali pada subjek.",
            "isCorrect": true
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Pola S-V-IO-DO (Ditransitive) & Jebakan 'Give Him' vs 'Explain to Him'",
        "explanation": "Kata kerja ditransitif (give, award, grant, offer, send, hand, lend) membawa dua objek: penerima (Indirect Object / IO) dan hal yang diberikan (Direct Object / DO). Ada dua susunan yang sah: 'V + IO + DO' TANPA preposisi ('awarded the researcher a grant') atau 'V + DO + to/for + IO' ('awarded a grant to the researcher'). Jangan pernah menaruh preposisi 'to' tepat sebelum IO jika IO masih di depan DO ('gave to the lab an endowment' tidak baku). Sebaliknya, kata kerja seperti explain, describe, report, suggest, recommend, dan introduce BUKAN ditransitif murni: kamu wajib memakai 'V + DO + to + IO' ('explained the safety protocol to him', bukan 'explained him the safety protocol').",
        "formula": "Ditransitif (give/award/offer): V + IO + DO  ATAU  V + DO + to/for + IO | explain/describe/suggest: WAJIB V + DO + to + IO",
        "examples": [
          {
            "sentence": "The faculty awarded the outstanding graduate a prestigious research fellowship.",
            "translation": "Fakultas menganugerahkan beasiswa riset bergengsi kepada lulusan berprestasi tersebut.",
            "note": "Pola S-V-IO-DO murni: awarded + the outstanding graduate (IO) + a prestigious research fellowship (DO).",
            "isCorrect": true
          },
          {
            "sentence": "The foundation gave the laboratory a million-dollar endowment.",
            "translation": "Yayasan tersebut memberikan dana abadi satu juta dolar kepada laboratorium itu.",
            "note": "Tanpa 'to' karena IO (the laboratory) mendahului DO (a million-dollar endowment).",
            "isCorrect": true
          },
          {
            "sentence": "The board explained the newly established safety protocol to him.",
            "translation": "Dewan menjelaskan protokol keselamatan yang baru ditetapkan itu kepadanya.",
            "note": "'Explain' wajib memakai pola V + DO + to + IO (bukan 'explained him the protocol').",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The board explained him the newly established safety protocol, and the foundation gave to the lab a grant.",
          "correctSentence": "The board explained the newly established safety protocol to him, and the foundation gave the lab a grant.",
          "linguisticReason": "Verba 'explain' menolak urutan V + IO + DO (wajib DO + to + IO), sedangkan verba 'give' melarang penyisipan 'to' jika IO diletakkan mendahului DO."
        }
      },
      {
        "stepNumber": "04",
        "title": "Pola S-V-O-OC: Object Complement untuk Penobatan & Penilaian",
        "explanation": "Pada pola S-V-O-OC, kata kerja tidak cukup berhenti pada Direct Object; ia menambahkan Object Complement (OC) berupa kata benda (jabatan/gelar) atau kata sifat (penilaian/hasil keadaan) yang melekat langsung pada Direct Object tersebut. Kelompok verba ini meliputi verba penobatan (appoint, elect, name, designate) dan verba penilaian atau hasil (consider, deem, find, keep, render, make). Perhatikan bahwa pada verba seperti name, elect, call, dan appoint, jabatan tunggal biasanya ditempel langsung tanpa kata hubung tambahan ('named Dr. Hana the principal investigator'), sementara beberapa verba seperti 'appoint ... as ...' atau 'regard ... as ...' dapat menggunakan 'as' sesuai konstruksi spesifiknya.",
        "formula": "Subject + Verb (appoint / elect / name / deem / consider / make) + Direct Object + Object Complement [Noun / Adj]",
        "examples": [
          {
            "sentence": "The board appointed Dr. Sarah chief scientific officer.",
            "translation": "Dewan mengangkat Dr. Sarah sebagai kepala petugas ilmiah.",
            "note": "Pola S-V-O-OC: Dr. Sarah (DO) + chief scientific officer (Noun Object Complement).",
            "isCorrect": true
          },
          {
            "sentence": "The provost appointed Dr. Lee as head of the newly established biomedical research centre.",
            "translation": "Rektor mengangkat Dr. Lee sebagai kepala pusat penelitian biomedis yang baru didirikan.",
            "note": "'Appoint + Object + (as) + Role' lazim digunakan dalam pengumuman jabatan formal.",
            "isCorrect": true
          },
          {
            "sentence": "The editorial board deemed the research methodology groundbreaking.",
            "translation": "Dewan editorial menilai metodologi penelitian tersebut revolusioner.",
            "note": "deemed + the research methodology (DO) + groundbreaking (Adjective Object Complement).",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The dean named Dr. Hana as the leading principal investigator for the national research project.",
          "correctSentence": "The dean named Dr. Hana the principal investigator for the national research project.",
          "linguisticReason": "Dalam pola S-V-O-OC formal, verba 'name' langsung diikuti Direct Object dan jabatan Object Complement tanpa sisipan 'as' maupun kata sifat berlebih yang redundan."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Memvariasikan lima pola inti kalimat (S-V, S-V-O, S-V-C, S-V-IO-DO, S-V-O-OC) memperkaya ragam struktur pada kriteria Grammatical Range and Accuracy di IELTS Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence, skala 1.0-6.0) secara rutin menguji pola ditransitif (IO-DO vs DO + to/for + IO) dan pelengkap objek (SVOC).",
      "scoringImpact": "Meningkatkan ketepatan susunan konstituen kalimat serta keluwesan menyusun argumen formal."
    },
    "goldenRules": [
      "Pada pola S-V-IO-DO (give me the book), jika DO diletakkan lebih dulu, gunakan preposisi to/for (give the book to me).",
      "Object Complement menerangkan sifat atau jabatan dari Direct Object (call him a genius)."
    ],
    "questions": [
      {
        "id": "q-m23-3",
        "category": "Sentence Architecture",
        "difficulty": "Lanjutan",
        "question": "Which of the following sentences exhibits the SVOO (Ditransitive) pattern?",
        "options": [
          "The faculty elected the outstanding graduate department representative.",
          "The faculty grew increasingly concerned about graduate employment rates.",
          "The faculty considered the outstanding graduate extremely talented.",
          "The faculty awarded the outstanding graduate a prestigious research fellowship."
        ],
        "correctAnswer": "The faculty awarded the outstanding graduate a prestigious research fellowship.",
        "explanation": "Subject: \"The faculty\", Verb: \"awarded\", Indirect Object (Receiver): \"the outstanding graduate\", Direct Object (Entity): \"a prestigious research fellowship\".",
        "ruleReference": "Modul 34: SVOO Ditransitive Ergonomics",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-m23-2",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Classify the structural pattern of the following sentence: \"The board appointed Dr. Sarah chief scientific officer.\"",
        "options": [
          "SVOC (Subject + Verb + Object + Object Complement)",
          "SVC (Subject + Verb + Subject Complement)",
          "SVO (Subject + Verb + Object)",
          "SVOO (Subject + Verb + Indirect Object + Direct Object)"
        ],
        "correctAnswer": "SVOC (Subject + Verb + Object + Object Complement)",
        "explanation": "Subject: \"The board\", Verb: \"appointed\", Direct Object: \"Dr. Sarah\", Object Complement: \"chief scientific officer\" (menerangkan jabatan/identitas baru dari direct object).",
        "ruleReference": "Modul 34: SVOC Structural Pattern",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-m23-1",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Identify the sentence pattern: \"The committee appointed Dr. Elena Vance principal investigator.\"",
        "options": [
          "S-V-O",
          "S-V-O-OC",
          "S-V-C",
          "S-V-IO-DO"
        ],
        "correctAnswer": "S-V-O-OC",
        "explanation": "Subjek = The committee; Verb = appointed; Object = Dr. Elena Vance; Object Complement = principal investigator.",
        "ruleReference": "Modul 34: S-V-O-OC Sentence Pattern",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-m23-2b",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "The provost appointed Dr. Lee _____ head of the newly established biomedical research centre.",
        "options": [
          "like",
          "to be",
          "as",
          "for"
        ],
        "correctAnswer": "as",
        "explanation": "Pola S-V-O-OC: \"appointed Dr. Lee\" (O) + \"as head\" (OC). Preposisi \"as\" adalah penanda yang benar untuk Object Complement yang menunjukkan peran atau status.",
        "ruleReference": "Modul 34: S-V-O-OC Pattern with Object Complement",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-m23-3b",
        "category": "Sentence Architecture",
        "difficulty": "Lanjutan",
        "question": "Which sentence exemplifies the S-V-IO-DO (Ditransitive) pattern with BOTH indirect and direct objects?",
        "options": [
          "The committee awarded the grant to the winning research team.",
          "The committee awarded the researcher the prestigious international grant.",
          "The research team was awarded by the committee.",
          "The committee awarded the grant."
        ],
        "correctAnswer": "The committee awarded the researcher the prestigious international grant.",
        "explanation": "Pola Ditransitive: S (The committee) + V (awarded) + IO (the researcher) + DO (the prestigious international grant). IO menerima keuntungan dari tindakan, DO adalah benda yang dipindahkan.",
        "ruleReference": "Modul 34: Ditransitive S-V-IO-DO Pattern",
        "errorTag": "CLAUSE-ORDER"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m23-2",
        "flawedSentence": "The board explained him the newly established safety protocol.",
        "flawLocation": "explained him the",
        "correctedSentence": "The board explained the newly established safety protocol to him.",
        "linguisticExplanation": "Verba \"explain\" (serta describe, suggest, introduce) tidak mengikuti pola SVOO (explain someone something ❌). Pola yang wajib digunakan adalah explain something to someone.",
        "acceptedVariations": [],
        "errorTag": "CLAUSE-ORDER",
        "acceptedFixes": [
          "The board explained the newly established safety protocol to him"
        ]
      },
      {
        "id": "ec-m23-1",
        "flawedSentence": "The foundation gave to the laboratory a million-dollar endowment.",
        "flawLocation": "gave to the laboratory a million-dollar endowment",
        "correctedSentence": "The foundation gave the laboratory a million-dollar endowment.",
        "linguisticExplanation": "Pada pola S-V-IO-DO murni, tidak boleh ada preposisi \"to\" di depan Indirect Object.",
        "acceptedVariations": [
          "The foundation gave a million-dollar endowment to the laboratory."
        ],
        "errorTag": "CLAUSE-ORDER",
        "acceptedFixes": [
          "The foundation gave a million-dollar endowment to the laboratory.",
          "The foundation gave the laboratory a million-dollar endowment"
        ]
      },
      {
        "id": "ec-m23-2",
        "flawedSentence": "The dean named Dr. Hana as the leading principal investigator for the national research project.",
        "flawLocation": "as the leading principal investigator",
        "correctedSentence": "The dean named Dr. Hana the principal investigator for the national research project.",
        "linguisticExplanation": "Dengan kata kerja \"name\" dalam pola S-V-O-OC, Object Complement ditempatkan LANGSUNG setelah objek tanpa kata \"as\". Kata \"leading\" juga redundan dengan \"principal\".",
        "errorTag": "CLAUSE-ORDER",
        "acceptedFixes": [
          "The dean named Dr. Hana the principal investigator for the national research project"
        ]
      }
    ]
  },
  {
    "id": "modul-24-subject-verb-agreement-advanced",
    "stageNumber": 4,
    "stageName": "Fase 4: Upper-Intermediate (CEFR B2)",
    "categoryKey": "Sentence Architecture",
    "moduleNumber": 35,
    "title": "Subject-Verb Agreement Lanjutan (Intervening Phrases & Proximity)",
    "subtitle": "Menyelaraskan jumlah subjek dan menembus frasa sisipan panjang",
    "levelBadge": "Fase 4 (B2) · Modul 35",
    "estimatedMinutes": 25,
    "usedInExams": [
      "IELTS Writing T1-T2",
      "TOEFL 2026 Complete the Words",
      "TOEFL 2026 Academic Discussion"
    ],
    "prerequisite": "Modul 34 (The 5 Fundamental Sentence Patterns (S-V, S-V-O, S-V-C, S-V-IO-DO, S-V-O-OC))",
    "contentRevision": 2,
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat B2 yang menguji SVA tingkat lanjut: satu dengan frasa sisipan ('along with / as well as'), satu dengan 'The number of' vs 'A number of', dan satu dengan 'Not only... but also...' atau satuan jarak/uang.",
      "exampleStarter": "The director, along with three regional managers, has approved the plan. The number of remote workers has grown steadily. Ten kilometers is a long distance to walk in midday heat.",
      "rubricChecks": [
        "Frasa sisipan 'along with / together with / as well as' tidak mengubah subjek inti menjadi jamak.",
        "'The number of + jamak' memakai kata kerja tunggal ('has grown'), sedangkan 'A number of + jamak' memakai kata kerja jamak.",
        "Pada 'Neither... nor...' / 'Not only... but also...', kata kerja mengikuti subjek yang paling dekat."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Pada kalimat pendek, menyelaraskan subjek dan kata kerja sangat mudah. Tantangan sebenarnya di teks akademik B2-C1 muncul ketika subjek inti terkubur di balik frasa sisipan sepanjang sepuluh kata ('The discovery of ancient hominid fossils in the remote caves...'), diapit frasa aditif ('along with five researchers'), atau berada dalam pola khusus seperti 'The number of' vs 'A number of', 'One of the scholars who...', dan satuan jarak/uang.\n\nDi modul ini, kamu akan melatih mata 'laser' untuk mengunci Head Subject sejati, membedakan kuantifier tunggal vs jamak, menerapkan aturan kedekatan (Proximity) pada 'Either...or / Not only...but also', serta menguasai kesesuaian subjek pada kalimat inversi dan satuan ukuran tunggal.",
    "coreConceptSummary": "Frasa sisipan preposisional ('of...', 'in...') dan frasa aditif pengapit ('along with', 'as well as', 'together with', 'in addition to') TIDAK PERNAH mengubah jumlah subjek utama: 'The principal investigator, along with five researchers, has published...'; 'The discovery of ancient fossils reveals...'. Bedakan pula 'The number of + Plural Noun + Verb TUNGGAL' ('has increased') dengan 'A number of + Plural Noun + Verb JAMAK' ('have increased').\n\nPada struktur 'One of the [Plural Noun] who [Verb]', kata ganti 'who' merujuk pada kata benda JAMAK tepat di depannya sehingga verb-nya JAMAK ('one of the scholars who have pioneered'), kecuali jika ada kata 'the only' ('the only one who has'). Pada konjungsi korelatif 'Either...or', 'Neither...nor', dan 'Not only...but also', kata kerja mengikuti subjek yang PALING DEKAT dengannya. Terakhir, satuan jarak, uang, dan waktu yang dipandang sebagai satu kesatuan ('Ten kilometers is...') selalu memakai kata kerja tunggal.",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Menembus Frasa Sisipan & Parenthetical Distractors (Along with / As well as)",
        "explanation": "Trik nomor satu untuk menaklukkan SVA tingkat lanjut adalah mencoret mental semua frasa preposisional ('of...', 'in...', 'from...') dan frasa aditif ('as well as', 'along with', 'together with', 'in addition to', 'accompanied by') yang menyelip di antara Subjek dan Kata Kerja. Berbeda dari kata hubung 'and' yang menggabungkan dua subjek menjadi jamak, frasa seperti 'along with' atau 'as well as' hanyalah keterangan pengapit: kata kerja tetap 100% mengikuti Head Subject pertama di depan.",
        "formula": "[HEAD SUBJECT Tunggal], along with / as well as / together with [Plural Distractor], + VERB TUNGGAL",
        "examples": [
          {
            "sentence": "The principal investigator, along with five post-doctoral researchers, has published the monograph.",
            "translation": "Peneliti utama, bersama lima peneliti pascadoktoral, telah menerbitkan monograf tersebut.",
            "note": "Head Subject tunggal ('The principal investigator') -> 'has published', abaikan 'along with five...'.",
            "isCorrect": true
          },
          {
            "sentence": "The lead epidemiologist, along with three laboratory technicians, is publishing the groundbreaking report.",
            "translation": "Ahli epidemiologi utama, bersama tiga teknisi laboratorium, sedang menerbitkan laporan terobosan tersebut.",
            "note": "Subjek inti tunggal ('The lead epidemiologist') -> 'is publishing'.",
            "isCorrect": true
          },
          {
            "sentence": "The discovery of ancient hominid fossils in the remote caves reveals new migration routes.",
            "translation": "Penemuan fosil hominid purba di gua-gua terpencil tersebut mengungkap jalur migrasi baru.",
            "note": "Head Subject adalah 'The discovery' (tunggal), bukan 'fossils' atau 'caves' yang berada di dalam frasa preposisi.",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The discovery of ancient hominid fossils in the remote caves reveal new migration routes.",
          "correctSentence": "The discovery of ancient hominid fossils in the remote caves reveals new migration routes.",
          "linguisticReason": "'of ancient hominid fossils' dan 'in the remote caves' hanyalah frasa preposisi penjelas; subjek sejatinya adalah kata benda tunggal 'The discovery', sehingga predikat wajib 'reveals'."
        }
      },
      {
        "stepNumber": "02",
        "title": "'The Number of' vs 'A Number of', Quantifiers & Collective Nouns",
        "explanation": "Pasangan yang paling sering mengecoh di IELTS dan TOEFL adalah 'The number of' vs 'A number of'. Pada 'The number of + Plural Noun', inti subjeknya adalah angka/jumlah itu sendiri ('the number') sehingga predikatnya WAJIB TUNGGAL ('The number of students has increased'). Sebaliknya, 'A number of + Plural Noun' bermakna 'sejumlah/banyak' ('several/many'), sehingga predikatnya WAJIB JAMAK ('A number of students have applied'). Untuk quantifiers pecahan/proporsi (most of, half of, some of, a percentage of), predikat mengikuti kata benda setelah 'of' (singular jika uncountable/tunggal, plural jika jamak). Sementara itu, Collective Nouns (committee, board, faculty, government) dalam bahasa Inggris akademik standar umumnya diperlakukan TUNGGAL saat bertindak sebagai satu kesatuan lembaga ('The committee has approved...').",
        "formula": "The number of + Plural N + VERB TUNGGAL | A number of + Plural N + VERB JAMAK | Collective Noun (1 unit) + VERB TUNGGAL",
        "examples": [
          {
            "sentence": "The number of students enrolled in postgraduate programs has increased dramatically this year.",
            "translation": "Jumlah mahasiswa yang terdaftar di program pascasarjana telah meningkat drastis tahun ini.",
            "note": "'The number of...' merujuk pada satu angka statistik -> verb tunggal 'has increased'.",
            "isCorrect": true
          },
          {
            "sentence": "A number of postgraduate candidates have submitted proposals on renewable storage.",
            "translation": "Sejumlah kandidat pascasarjana telah menyerahkan proposal tentang penyimpanan energi terbarukan.",
            "note": "'A number of' (= beberapa/banyak) -> verb jamak 'have submitted'.",
            "isCorrect": true
          },
          {
            "sentence": "The committee, along with all departmental heads, has approved the revised budget proposal.",
            "translation": "Komite, bersama seluruh kepala departemen, telah menyetujui usulan anggaran yang direvisi.",
            "note": "Collective noun 'The committee' bertindak sebagai satu badan keputusan -> verb tunggal 'has approved'.",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The number of students enrolled in postgraduate programs have increased dramatically this year.",
          "correctSentence": "The number of students enrolled in postgraduate programs has increased dramatically this year.",
          "linguisticReason": "Inti subjek pada 'The number of...' adalah kata tunggal 'number', bukan 'students', sehingga kata kerja bantunya wajib 'has'."
        }
      },
      {
        "stepNumber": "03",
        "title": "Pola 'One of the [Plural] Who' & Aturan Kedekatan (Proximity Concord)",
        "explanation": "Dua aturan khusus B2-C1 ini membutuhkan ketelitian struktur. Pertama, pada 'One of the [Plural Noun] who/that [Verb]', klausa relatif 'who' menerangkan kelompok JAMAK di depannya ('the scholars'), sehingga kata kerja di dalam klausa relatif wajib JAMAK ('She is one of the scholars who have pioneered...'). Pengecualian: hanya jika ada kata 'the only' di depan ('She is the ONLY one of the scholars who HAS pioneered...'), barulah kata kerjanya tunggal. Kedua, pada konjungsi korelatif 'Either ... or', 'Neither ... nor', dan 'Not only ... but also', berlaku Proximity Rule (Aturan Kedekatan): kata kerja selalu menyelaraskan diri dengan subjek yang PALING DEKAT dengan posisi kata kerja.",
        "formula": "one of the [Plural N] who + VERB JAMAK | the ONLY one of the [Plural N] who + VERB TUNGGAL | Neither A nor B / Not only A but also B -> Ikuti B",
        "examples": [
          {
            "sentence": "She is one of the scholars who have pioneered quantum computing research.",
            "translation": "Ia adalah salah satu dari para ilmuwan yang telah memelopori riset komputasi kuantum.",
            "note": "Banyak ilmuwan yang memelopori riset itu dan ia salah satunya -> antecendent 'who' adalah 'scholars' (jamak) -> 'have pioneered'.",
            "isCorrect": true
          },
          {
            "sentence": "Not only the doctoral students but also the supervising professor is required to submit an ethical clearance form.",
            "translation": "Tidak hanya para mahasiswa doktoral tetapi juga profesor pembimbing diwajibkan menyerahkan formulir kelayakan etik.",
            "note": "Proximity Rule: subjek terdekat dengan verb adalah 'the supervising professor' (tunggal) -> 'is required'.",
            "isCorrect": true
          },
          {
            "sentence": "Neither the lead analyst nor the field coordinators were notified about the schedule change.",
            "translation": "Baik analis utama maupun para koordinator lapangan tidak diberi tahu mengenai perubahan jadwal tersebut.",
            "note": "Subjek terdekat adalah 'the field coordinators' (jamak) -> 'were notified'.",
            "isCorrect": true
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "SVA pada Kalimat Inversi & Satuan Tunggal Jarak, Uang, dan Waktu",
        "explanation": "Waspadai dua situasi di mana intuisi sering terkecoh. Pertama, pada kalimat yang diawali 'There is/are', 'Here is/are', atau frasa lokasi di depan ('Attached to the email are two appendices'), Subjek sejatinya berada di BELAKANG kata kerja sehingga kamu harus membaca ke kanan terlebih dahulu sebelum memilih tunggal atau jamak. Kedua, ungkapan kuantitas jarak, uang, berat, dan durasi waktu yang dilihat sebagai SATU kesatuan total (sebuah jarak, satu anggaran, satu rentang waktu) selalu diikuti kata kerja TUNGGAL ('Ten kilometers is...', 'Five million dollars was allocated...', 'Three weeks is insufficient...').",
        "formula": "Inversi: Verb menyesuaikan Subjek di BELAKANG | Satuan Total (Jarak / Uang / Waktu) -> VERB TUNGGAL",
        "examples": [
          {
            "sentence": "Ten kilometers is a formidable distance for novice marathon runners.",
            "translation": "Sepuluh kilometer merupakan jarak yang berat bagi pelari maraton pemula.",
            "note": "'Ten kilometers' dipandang sebagai satu kesatuan jarak -> verb tunggal 'is' (bukan 'are').",
            "isCorrect": true
          },
          {
            "sentence": "Five million dollars was allocated to modernize regional diagnostic laboratories.",
            "translation": "Lima juta dolar dialokasikan untuk memodernisasi laboratorium diagnostik daerah.",
            "note": "Satu total anggaran -> verb tunggal 'was allocated'.",
            "isCorrect": true
          },
          {
            "sentence": "Beneath the glacial sediment lie several previously undocumented mineral deposits.",
            "translation": "Di bawah sedimen glasial tersebut terdapat beberapa endapan mineral yang sebelumnya belum terdokumentasi.",
            "note": "Inversi lokatif: subjek berada di belakang ('several ... deposits' jamak) -> verb jamak 'lie'.",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Ten kilometers are a formidable distance for novice marathon runners.",
          "correctSentence": "Ten kilometers is a formidable distance for novice marathon runners.",
          "linguisticReason": "Satuan ukuran jarak, waktu, dan uang yang dianggap sebagai satu kesatuan tunggal selalu menggunakan kata kerja tunggal ('is')."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Menjaga keselarasan subjek dan kata kerja pada kalimat akademik panjang berfrasa sisipan dinilai langsung pada kriteria Grammatical Range and Accuracy di IELTS Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Academic Discussion, skala 1.0-6.0) sering menguji frasa penyela ('along with', 'as well as') dan 'the number of' vs 'a number of'.",
      "scoringImpact": "Menjaga konsistensi akurasi tata bahasa ketika panjang kalimat meningkat di level B2."
    },
    "goldenRules": [
      "As well as, along with, together with, in addition to BUKAN kata hubung \"and\"; kata kerja tetap mengikuti subjek pertama di depan.",
      "Pada Neither... nor... dan Either... or..., kata kerja mengikuti subjek yang paling dekat dengannya."
    ],
    "questions": [
      {
        "id": "q-m24-3",
        "category": "Sentence Architecture",
        "difficulty": "Lanjutan",
        "question": "Which sentence correctly adheres to the \"One of the [plural noun] who [verb]\" relative clause agreement rule?",
        "options": [
          "She is the only one of the scholars who have received the Nobel prize.",
          "She is one of the scholars who have pioneered quantum computing research.",
          "He is one of those employees that always arrives late.",
          "She is one of the scholars who has pioneered quantum computing research."
        ],
        "correctAnswer": "She is one of the scholars who have pioneered quantum computing research.",
        "explanation": "Dalam pola \"one of the [plural noun] who...\", antecedent dari relative pronoun \"who\" adalah plural noun (\"scholars\"), sehingga verbanya wajib jamak (\"have pioneered\"). Sebaliknya, jika ada kata \"the only one of...\", antecedent-nya adalah singular \"one\" sehingga verbanya tunggal.",
        "ruleReference": "Modul 35: Relative Clause Antecedent Concord Nuances",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-m24-2",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Select the sentence with correct Subject-Verb Agreement involving intervening parenthetical phrases:",
        "options": [
          "The principal investigator, together with his team, are conducting the field trials.",
          "The principal investigator, as well as the lab assistants, were present at the conference.",
          "The principal investigator, along with five post-doctoral researchers, have published the monograph.",
          "The principal investigator, along with five post-doctoral researchers, has published the monograph."
        ],
        "correctAnswer": "The principal investigator, along with five post-doctoral researchers, has published the monograph.",
        "explanation": "Frasa sisipan seperti \"along with\", \"as well as\", dan \"together with\" adalah preposisi parentetikal dan BUKAN konjungsi penambah subjek. Subjek sejati tetaplah \"The principal investigator\" (tunggal), sehingga verba yang tepat adalah has published.",
        "ruleReference": "Modul 35: Intervening Parenthetical Phrases and Concord",
        "errorTag": "SVA-INTERVENING"
      },
      {
        "id": "q-m24-1",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "The lead epidemiologist, along with three laboratory technicians, _____ publishing the groundbreaking report.",
        "options": [
          "is",
          "have been",
          "are",
          "were"
        ],
        "correctAnswer": "is",
        "explanation": "Frasa \"along with...\" adalah frasa sisipan. Subjek intinya tunggal (\"The lead epidemiologist\"), sehingga kata kerja yang benar adalah \"is\".",
        "ruleReference": "Modul 35: Intervening Additive Phrases Agreement",
        "errorTag": "SVA-INTERVENING"
      },
      {
        "id": "q-m24-2b",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "The committee, along with all departmental heads, _____ approved the revised budget proposal.",
        "options": [
          "has",
          "have",
          "having",
          "are"
        ],
        "correctAnswer": "has",
        "explanation": "Frasa sisipan \"along with all departmental heads\" bukan bagian dari subjek gramatikal. Subjek sejati tetap \"The committee\" (tunggal). Frasa dengan \"along with / together with\" tidak mengubah number agreement.",
        "ruleReference": "Modul 35: Parenthetical Phrase Does Not Affect Agreement",
        "errorTag": "SVA-INTERVENING"
      },
      {
        "id": "q-m24-3b",
        "category": "Sentence Architecture",
        "difficulty": "Lanjutan",
        "question": "Not only the doctoral students but also the supervising professor _____ required to submit an ethical clearance form.",
        "options": [
          "were",
          "have been",
          "is",
          "are"
        ],
        "correctAnswer": "is",
        "explanation": "Pada korelasi \"Not only... but also...\", verb agreement mengikuti subjek yang paling dekat (Proximity Rule). Subjek terdekat adalah \"the supervising professor\" (tunggal).",
        "ruleReference": "Modul 35: Not Only...But Also Proximity Agreement",
        "errorTag": "SVA-INTERVENING"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m24-2",
        "flawedSentence": "Ten kilometers are a formidable distance for novice marathon runners.",
        "flawLocation": "are a formidable distance",
        "correctedSentence": "Ten kilometers is a formidable distance for novice marathon runners.",
        "linguisticExplanation": "Ukuran jarak, waktu, uang, dan berat (e.g. ten kilometers, five years, one million dollars) dipandang sebagai satu unit kesatuan tunggal dan membutuhkan verba singular \"is\".",
        "acceptedVariations": [],
        "errorTag": "SVA-INTERVENING",
        "acceptedFixes": [
          "Ten kilometers is a formidable distance for novice marathon runners"
        ]
      },
      {
        "id": "ec-m24-1",
        "flawedSentence": "The discovery of ancient hominid fossils in the remote caves reveal new migration routes.",
        "flawLocation": "reveal",
        "correctedSentence": "The discovery of ancient hominid fossils in the remote caves reveals new migration routes.",
        "linguisticExplanation": "Subjek sejati kalimat ini adalah \"The discovery\" (tunggal), bukan \"fossils\" atau \"caves\". Kata kerja harus \"reveals\".",
        "errorTag": "SVA-INTERVENING",
        "acceptedFixes": [
          "The discovery of ancient hominid fossils in the remote caves reveals new migration routes"
        ]
      },
      {
        "id": "ec-m24-2",
        "flawedSentence": "The number of students enrolled in postgraduate programs have increased dramatically this year.",
        "flawLocation": "have increased",
        "correctedSentence": "The number of students enrolled in postgraduate programs has increased dramatically this year.",
        "linguisticExplanation": "\"The number of\" selalu dianggap subjek tunggal, sehingga membutuhkan verba tunggal \"has\". Bandingkan: \"A number of students\" membutuhkan verba jamak.",
        "errorTag": "SVA-INTERVENING",
        "acceptedFixes": [
          "The number of students enrolled in postgraduate programs has increased dramatically this year"
        ]
      }
    ]
  },
  {
    "id": "modul-25-sentence-errors-elimination",
    "stageNumber": 4,
    "stageName": "Fase 4: Upper-Intermediate (CEFR B2)",
    "categoryKey": "Sentence Architecture",
    "moduleNumber": 36,
    "title": "Sentence Errors Elimination: Fragments, Run-ons, dan Comma Splices",
    "subtitle": "Mendeteksi dan memperbaiki 3 kesalahan utama penyambungan kalimat",
    "levelBadge": "Fase 4 (B2) · Modul 36",
    "estimatedMinutes": 25,
    "usedInExams": [
      "IELTS Writing T1-T2",
      "TOEFL 2026 Write an Email",
      "TOEFL 2026 Academic Discussion"
    ],
    "prerequisite": "Modul 35 (Subject-Verb Agreement Lanjutan (Intervening Phrases & Proximity))",
    "contentRevision": 2,
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat panjang B2 yang menggabungkan dua gagasan secara sah tanpa comma splice, tanpa run-on, dan tanpa fragment: satu memakai titik koma + transisi ('; however,'), satu memakai konjungsi subordinatif ('Although...'), dan satu memakai koma + FANBOYS.",
      "exampleStarter": "The survey sample was small; however, the pattern remained consistent. Although initial costs were high, solar panels lowered monthly bills. The server restarted automatically, so no data was lost.",
      "rubricChecks": [
        "Tidak ada dua induk kalimat yang hanya dipisahkan tanda koma (zero comma splice).",
        "Transisi seperti 'however', 'therefore', dan 'consequently' didahului titik koma (;) atau titik (.), bukan koma.",
        "Tidak ada anak kalimat yang diputus dengan titik menjadi fragment."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Dalam penilaian IELTS Writing (Grammatical Range and Accuracy) maupun TOEFL iBT Writing, kualitas ide terbaik sekalipun akan tertahan bila esaimu masih mengandung tiga cacat batas kalimat klasik: Sentence Fragments (kalimat buntung), Run-on / Fused Sentences (dua kalimat bertabrakan tanpa pemisah), dan Comma Splices (dua kalimat utuh hanya ditempel dengan koma), ditambah Dangling Modifiers.\n\nDi modul ini, kamu akan membangun 'radar penyuntingan' untuk mendeteksi dan memperbaiki fragmen, run-on, comma splice (terutama lewat titik koma + conjunctive adverb seperti '; however,'), dan dangling modifier, lalu menutupnya dengan checklist proofreading 2 menit sebelum mengumpulkan esai.",
    "coreConceptSummary": "Tiga kesalahan batas kalimat utama yang wajib dibasmi: (1) Sentence Fragment, yakni potongan kata tanpa Subjek/Finite Verb atau Dependent Clause yang diputus titik sendirian ('Although the data was initially inconclusive.'); (2) Run-on (Fused) Sentence, yakni dua Independent Clause yang digabung tanpa tanda baca maupun konjungsi; dan (3) Comma Splice, yakni dua Independent Clause yang hanya dipisahkan oleh tanda koma ('The experiment failed, the researchers revised their methodology.').\n\nEmpat cara baku memperbaiki Run-on dan Comma Splice: (a) pisahkan dengan titik (.); (b) sambungkan dengan titik koma (;) sendiri atau dengan Conjunctive Adverb ('; however,', '; therefore,', '; consequently,'); (c) pakai koma + FANBOYS (', so ', ', yet '); atau (d) ubah salah satu menjadi Dependent Clause ('Because...'). Pastikan pula frasa partisipel pembuka tidak menjadi Dangling Modifier dengan meletakkan pelaku aksi tepat sebagai subjek induk kalimat ('Having reviewed the data, the researchers...').",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Sentence Fragments Akademik: Anak Kalimat Yatim & Frasa Partisipel",
        "explanation": "Sentence Fragment adalah rangkaian kata yang diakhiri tanda titik padahal belum membentuk satu Independent Clause yang utuh. Di esai B2-C1, fragmen hampir selalu muncul dalam dua wujud: (1) Orphan Subordinate Clause (anak kalimat diawali 'Although', 'Because', 'Whereas', 'Which' yang dibiarkan berdiri sendiri dengan titik), dan (2) Participle / Infinitive Fragment (frasa berisi V-ing, V3, atau to-V1 tanpa Finite Verb utama). Perbaikannya selalu berupa salah satu dari dua langkah: menempelkan fragmen itu ke induk kalimat di sebelahnya, atau melengkapi Subjek + Finite Verb-nya.",
        "formula": "Cek Fragmen: Apakah ada [Subject + Finite Verb] di luar klausa subordinatif? Jika TIDAK -> Fragmen (sambungkan atau lengkapi).",
        "examples": [
          {
            "sentence": "Although the data was initially inconclusive, the research group secured funding for a follow-up study.",
            "translation": "Meskipun datanya awalnya belum konklusif, kelompok peneliti tersebut memperoleh pendanaan untuk studi lanjutan.",
            "note": "Menautkan dependent clause 'Although the data was initially inconclusive' ke induk kalimat dengan koma.",
            "isCorrect": true
          },
          {
            "sentence": "The municipal council approved the transit plan, which reduced peak-hour congestion by eighteen percent.",
            "translation": "Dewan kota menyetujui rencana transportasi tersebut, yang mengurangi kemacetan jam sibuk sebesar delapan belas persen.",
            "note": "Klausa 'which reduced...' digabungkan dengan koma, bukan dipotong menjadi kalimat fragmen 'Which reduced...'.",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Although the data was initially inconclusive. The team continued the clinical trials.",
          "correctSentence": "Although the data was initially inconclusive, the team continued the clinical trials.",
          "linguisticReason": "'Although the data was initially inconclusive.' adalah dependent clause fragment; ia tidak dapat berdiri sendiri dan wajib disambungkan ke induk kalimat dengan koma."
        }
      },
      {
        "stepNumber": "02",
        "title": "Fused / Run-on Sentences & 4 Metode Perbaikan Baku",
        "explanation": "Run-on (Fused) Sentence terjadi ketika dua Independent Clause saling bertabrakan tanpa tanda baca dan tanpa konjungsi penghubung ('Urban density increased rapidly public transit lagged behind.'). Bahasa Inggris hanya menyediakan EMPAT metode baku yang sah untuk memisahkan atau menautkan dua klausa independen: (1) Titik (.) menjadi dua kalimat tegas; (2) Titik koma (;) bila kedua gagasan berhubungan erat secara logis; (3) Koma + satu konjungsi FANBOYS (, and / , but / , so / , yet); atau (4) Subordinasi, dengan mengubah salah satu klausa menjadi anak kalimat ('While...', 'Because...', 'Although...').",
        "formula": "4 Perbaikan Sah: (1) [C1]. [C2]. | (2) [C1]; [C2]. | (3) [C1], FANBOYS [C2]. | (4) Subordinator [C1], [C2].",
        "examples": [
          {
            "sentence": "Urban density increased rapidly, yet municipal rail capacity remained unchanged for a decade.",
            "translation": "Kepadatan perkotaan meningkat pesat, namun kapasitas kereta kota tetap tidak berubah selama satu dekade.",
            "note": "Metode 3: koma + FANBOYS ('yet') menghubungkan dua klausa independen secara sah.",
            "isCorrect": true
          },
          {
            "sentence": "Because urban density increased rapidly, municipal planners accelerated bus-rapid-transit expansion.",
            "translation": "Karena kepadatan perkotaan meningkat pesat, perencana kota mempercepat perluasan bus cepat.",
            "note": "Metode 4: subordinasi menjadikan hubungan sebab-akibat eksplisit.",
            "isCorrect": true
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Comma Splices & Perbaikan Titik Koma + Conjunctive Adverb ('; however,')",
        "explanation": "Comma Splice adalah kesalahan penyambungan paling sering dalam tulisan berbahasa Inggris milik penutur Indonesia: menggabungkan dua kalimat lengkap hanya dengan koma ('The thesis is well-researched, it provides empirical evidence.'). Dalam bahasa Inggris, koma tidak cukup kuat untuk menopang dua Independent Clause sekaligus. Solusi akademik yang sangat elegan adalah memakai titik koma (;) langsung di antara dua klausa erat, atau pola Titik Koma + Conjunctive Adverb + Koma ('; therefore,', '; however,', '; consequently,', '; nevertheless,') yang sekaligus memperjelas hubungan logisnya.",
        "formula": "SALAH: [Clause 1], [Clause 2]. ❌ | BENAR: [Clause 1]; [Clause 2]. ✔  ATAU  [Clause 1]; therefore / however / consequently, [Clause 2]. ✔",
        "examples": [
          {
            "sentence": "The thesis is well-researched; it provides groundbreaking empirical evidence.",
            "translation": "Tesis tersebut diteliti dengan baik; tesis itu menyajikan bukti empiris yang inovatif.",
            "note": "Titik koma (;) menggantikan koma untuk memperbaiki comma splice secara langsung.",
            "isCorrect": true
          },
          {
            "sentence": "The survey sample was representative; consequently, the statistical validity remained unquestioned.",
            "translation": "Sampel survei tersebut representatif; akibatnya, validitas statistiknya tetap tidak diragukan.",
            "note": "; consequently, = perbaikan comma splice sekaligus penegas hubungan sebab-akibat.",
            "isCorrect": true
          },
          {
            "sentence": "The hypothesis was contested; therefore, the researchers repeated the trial under stricter controls.",
            "translation": "Hipotesis tersebut diperdebatkan; oleh karena itu, para peneliti mengulang uji coba di bawah kendali lebih ketat.",
            "note": "; therefore, dan '; however,' wajib didahului titik koma (atau titik) bila diapit dua klausa lengkap.",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The experiment failed, the researchers revised their methodology.",
          "correctSentence": "The experiment failed; however, the researchers revised their methodology.",
          "linguisticReason": "Dua klausa lengkap tidak boleh disambung hanya dengan tanda koma (Comma Splice); gunakan titik koma (;) dengan atau tanpa conjunctive adverb seperti 'however' atau 'therefore'."
        }
      },
      {
        "stepNumber": "04",
        "title": "Dangling Modifiers & Checklist Proofreading 2 Menit (IELTS & TOEFL Writing)",
        "explanation": "Selain tiga kesalahan batas kalimat di atas, satu cacat struktur yang sering muncul saat menulis kalimat padat B2-C1 adalah Dangling Modifier: frasa partisipel pembuka ('Having reviewed the data,...') yang tidak merujuk pada Subjek kalimat utamanya ('...the manuscript was drafted.' -> keliru, karena naskah tidak bisa meninjau data!). Pastikan pelaku di frasa pembuka adalah Subjek tepat setelah tanda koma ('Having reviewed the experimental data thoroughly, the researchers drafted the manuscript.'). Sebelum mengumpulkan esai IELTS atau TOEFL iBT, luangkan 2 menit terakhir untuk menjalankan 4 pemeriksaan kilat berikut pada setiap paragraf.",
        "formula": "Checklist 2 Menit: 1) Cek Finite Verb (No Fragment) -> 2) Cek setiap Koma (No Comma Splice) -> 3) Cek '; transition,' -> 4) Cek Subjek setelah Pembuka Partisipel (No Dangling Modifier)",
        "examples": [
          {
            "sentence": "Having reviewed the experimental data thoroughly, the researchers drafted the manuscript.",
            "translation": "Setelah meninjau data eksperimen secara menyeluruh, para peneliti menyusun naskah tersebut.",
            "note": "Bebas Dangling Modifier: pihak yang meninjau data ('the researchers') duduk tepat sebagai subjek utama setelah koma.",
            "isCorrect": true
          },
          {
            "sentence": "The battery capacity degraded rapidly; therefore, the engineers redesigned the cooling module.",
            "translation": "Kapasitas baterai menurun dengan cepat; oleh karena itu, para insinyur merancang ulang modul pendinginnya.",
            "note": "Lolos seluruh checklist: Finite Verb lengkap, titik koma + transisi tepat, dan tidak ada comma splice.",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Having reviewed the experimental data thoroughly, the manuscript was drafted immediately.",
          "correctSentence": "Having reviewed the experimental data thoroughly, the researchers drafted the manuscript immediately.",
          "linguisticReason": "'The manuscript' tidak mungkin meninjau data (Dangling Modifier); subjek tepat setelah koma wajib pelaku yang melakukan aksi 'Having reviewed', yaitu 'the researchers'."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Menghilangkan Comma Splice, Run-on, dan Sentence Fragment merupakan fokus utama pada kriteria Grammatical Range and Accuracy di IELTS Writing Task 1 dan Task 2.",
      "toeflApplication": "TOEFL iBT 2026 (Write an Email dan Academic Discussion, skala 1.0-6.0) menilai ketepatan penyambungan dua klausa lengkap dan pengendalian tanda baca.",
      "scoringImpact": "Membersihkan kesalahan batas kalimat yang paling sering mengganggu keterbacaan esai dan email."
    },
    "goldenRules": [
      "Jangan pernah menyambung dua klausa lengkap hanya dengan tanda koma (Comma Splice).",
      "Gunakan titik koma (;) atau koma + konjungsi FANBOYS untuk menyatukan dua klausa independen."
    ],
    "questions": [
      {
        "id": "q-m25-3",
        "category": "Sentence Architecture",
        "difficulty": "Lanjutan",
        "question": "Which of the following sentences correctly repairs a Comma Splice using appropriate punctuation?",
        "options": [
          "The survey sample was representative, consequently the statistical validity remained unquestioned.",
          "The survey sample was representative; but the statistical validity remained unquestioned.",
          "The survey sample was representative, the statistical validity remained unquestioned.",
          "The survey sample was representative; consequently, the statistical validity remained unquestioned."
        ],
        "correctAnswer": "The survey sample was representative; consequently, the statistical validity remained unquestioned.",
        "explanation": "Ketika menghubungkan dua independent clause menggunakan conjunctive adverb seperti \"consequently\" atau \"however\", struktur wajibnya adalah Semicolon + Conjunctive Adverb + Comma (; consequently, ).",
        "ruleReference": "Modul 36: Comma Splice and Conjunctive Adverb Mechanics",
        "errorTag": "FRAGMENT-RUNON"
      },
      {
        "id": "q-m25-2",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Identify the sentence that is free from the Dangling Modifier error:",
        "options": [
          "Having reviewed the experimental data thoroughly, the manuscript was drafted quickly.",
          "To improve test accuracy, several recalibrations were conducted by the instrument.",
          "Walking into the laboratory, the anomalous smell was noticed immediately.",
          "Having reviewed the experimental data thoroughly, the researchers drafted the manuscript."
        ],
        "correctAnswer": "Having reviewed the experimental data thoroughly, the researchers drafted the manuscript.",
        "explanation": "Pelaku dari frasa partisipial \"Having reviewed...\" adalah \"the researchers\". Subjek utama kalimat wajib diletakkan tepat setelah tanda koma agar modifier tidak \"menggantung\" (dangling).",
        "ruleReference": "Modul 36: Dangling Modifier Correction",
        "errorTag": "FRAGMENT-RUNON"
      },
      {
        "id": "q-m25-1",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Which of the following sentences correctly resolves the comma splice?",
        "options": [
          "The hypothesis was contested, however, the researchers repeated the trial.",
          "The hypothesis was contested the researchers repeated the trial.",
          "The hypothesis was contested; therefore, the researchers repeated the trial.",
          "The hypothesis was contested, the researchers repeated the trial."
        ],
        "correctAnswer": "The hypothesis was contested; therefore, the researchers repeated the trial.",
        "explanation": "Menggunakan titik koma (;) sebelum transitional adverb \"therefore\" dan koma setelahnya adalah solusi baku untuk comma splice.",
        "ruleReference": "Modul 36: Comma Splice Correction with Semicolon",
        "errorTag": "FRAGMENT-RUNON"
      },
      {
        "id": "q-m25-2b",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Identify the SENTENCE FRAGMENT in the following options:",
        "options": [
          "Although the data was initially inconclusive.",
          "The laboratory results confirmed the hypothesis.",
          "The committee reviewed all submitted proposals thoroughly.",
          "Researchers analyzed the samples over three weeks."
        ],
        "correctAnswer": "Although the data was initially inconclusive.",
        "explanation": "\"Although the data was initially inconclusive.\" adalah Sentence Fragment berupa Dependent Clause yang berdiri sendiri. Kata \"although\" membuat klausa ini bergantung pada klausa utama yang tidak hadir.",
        "ruleReference": "Modul 36: Dependent Clause Fragment",
        "errorTag": "FRAGMENT-RUNON"
      },
      {
        "id": "q-m25-3b",
        "category": "Sentence Architecture",
        "difficulty": "Lanjutan",
        "question": "Which option correctly fixes this COMMA SPLICE: \"The experiment failed, the researchers revised their methodology.\"",
        "options": [
          "The experiment failed the researchers revised their methodology.",
          "The experiment failed; however, the researchers revised their methodology.",
          "The experiment failed, and also the researchers revised their methodology.",
          "The experiment failed and, the researchers revised their methodology."
        ],
        "correctAnswer": "The experiment failed; however, the researchers revised their methodology.",
        "explanation": "Comma Splice diperbaiki dengan: semicolon + conjunctive adverb (however, therefore). Pilihan \"The experiment failed; however, the researchers revised...\" menggunakan pola yang benar.",
        "ruleReference": "Modul 36: Comma Splice Correction Methods",
        "errorTag": "FRAGMENT-RUNON"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m25-2",
        "flawedSentence": "The thesis is well-researched, it provides groundbreaking empirical evidence.",
        "flawLocation": "well-researched, it provides",
        "correctedSentence": "The thesis is well-researched; it provides groundbreaking empirical evidence.",
        "linguisticExplanation": "Menggabungkan dua independent clause hanya dengan tanda koma tanpa coordinating conjunction (FANBOYS) menghasilkan kesalahan Comma Splice. Gunakan Semicolon (;) atau tambahkan konjungsi \"and\".",
        "acceptedVariations": [
          "The thesis is well-researched, and it provides groundbreaking empirical evidence."
        ],
        "errorTag": "FRAGMENT-RUNON",
        "acceptedFixes": [
          "The thesis is well-researched, and it provides groundbreaking empirical evidence.",
          "The thesis is well-researched; it provides groundbreaking empirical evidence"
        ]
      },
      {
        "id": "ec-m25-1",
        "flawedSentence": "The battery capacity degraded rapidly, the engineers redesigned the cooling module.",
        "flawLocation": "rapidly, the",
        "correctedSentence": "The battery capacity degraded rapidly; therefore, the engineers redesigned the cooling module.",
        "linguisticExplanation": "Dua klausa independen tidak boleh disambung hanya dengan tanda koma (Comma Splice). Gunakan titik koma dan kata transisi.",
        "errorTag": "FRAGMENT-RUNON",
        "acceptedFixes": [
          "The battery capacity degraded rapidly; therefore, the engineers redesigned the cooling module"
        ]
      },
      {
        "id": "ec-m25-2",
        "flawedSentence": "The laboratory results were accurate, they confirmed the theoretical predictions.",
        "flawLocation": "accurate, they",
        "correctedSentence": "The laboratory results were accurate; they confirmed the theoretical predictions.",
        "linguisticExplanation": "Ini adalah Comma Splice, dua klausa independen digabungkan hanya dengan koma. Perbaikan: ganti koma dengan semicolon (;), atau gunakan coordinating conjunction setelah koma.",
        "errorTag": "FRAGMENT-RUNON",
        "acceptedFixes": [
          "The laboratory results were accurate; they confirmed the theoretical predictions"
        ]
      }
    ]
  },
  {
    "id": "modul-21-dependent-prepositions",
    "stageNumber": 4,
    "stageName": "Fase 4: Upper-Intermediate (CEFR B2)",
    "categoryKey": "Word Classes",
    "moduleNumber": 37,
    "title": "Dependent Prepositions & Fixed Prepositional Collocations",
    "subtitle": "Pasangan preposisi tetap pada Verbs & Adjectives penentu skor internasional",
    "levelBadge": "Fase 4 (B2) · Modul 37",
    "estimatedMinutes": 25,
    "usedInExams": [
      "TOEFL 2026 Complete the Words",
      "IELTS Writing T1-T2",
      "TOEFL 2026 Write an Email"
    ],
    "prerequisite": "Modul 36 (Sentence Errors Elimination: Fragments, Run-ons, dan Comma Splices)",
    "contentRevision": 2,
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat profesional memakai kolokasi preposisi terikat yang tepat (seperti adhere to, depend on, capable of, satisfied with, focus on) serta satu kata kerja transitif TANPA preposisi liar (discuss, emphasize, enter).",
      "exampleStarter": "All contractors must adhere to local safety guidelines. Our team discussed the quarterly budget thoroughly. Residents are enthusiastic about the new pedestrian bridge.",
      "rubricChecks": [
        "Pasangan kata + preposisi baku tepat (adhere to, susceptible to, satisfied with, enthusiastic about, focus on).",
        "Kata kerja transitif seperti 'discuss', 'emphasize', dan 'mention' TIDAK diikuti preposisi tambahan ('discussed the plan', bukan 'discussed about').",
        "Bila preposisi diikuti kata kerja, bentuknya berupa V-ing ('capable of solving')."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Dalam bahasa Inggris akademik dan profesional, banyak kata kerja, kata sifat, dan kata benda memiliki 'pasangan tetap' berupa preposisi khusus yang disebut Dependent Prepositions (seperti adhere to, skeptical of, impact on). Pasangan ini tidak bisa ditebak dengan menerjemahkan preposisi bahasa Indonesia secara harfiah ('antusias untuk' bukan 'enthusiastic for', melainkan 'enthusiastic about').\n\nDi modul ini, kamu akan menguasai empat zona krusial kolokasi preposisi: Verb + Preposition (termasuk aturan wajib Gerund setelahnya), daftar Verba Transitif yang DILARANG diberi preposisi liar (discuss, emphasize, enter), Adjective + Preposition akademik, serta Noun + Preposition penajam argumen IELTS dan TOEFL iBT.",
    "coreConceptSummary": "Dependent Prepositions adalah pasangan preposisi tetap yang melekat pada kata kerja (adhere to, depend on, rely on, focus on, consist of), kata sifat (capable of, skeptical of, satisfied with, susceptible to, prone to, immune to, enthusiastic about), dan kata benda (impact on, demand for, solution to, implications of). Kaidah emas: setiap kata kerja yang hadir tepat setelah dependent preposition wajib berbentuk Gerund (V-ing: 'capable of analyzing', 'focus on reducing').\n\nSebaliknya, sejumlah verba transitif langsung menolak preposisi yang sering terbawa dari bahasa Indonesia: katakan 'discuss the reform' (bukan 'discuss about'), 'emphasize the necessity' (bukan 'emphasize on'), 'enter the room' (bukan 'enter into the room'), dan 'reach an agreement' (bukan 'reach to').",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Kolokasi Verb + Dependent Preposition & Aturan Wajib Gerund (V-ing)",
        "explanation": "Banyak kata kerja akademik menuntut preposisi spesifik sebelum objeknya: adhere to (mematuhi), depend on / rely on (bergantung pada), focus on (berfokus pada), consist of (terdiri dari), contribute to (berkontribusi pada), dan result in (mengakibatkan). Hafalkan kata kerja sekaligus preposisinya sebagai satu unit utuh. Ingat pula satu aturan sintaksis paling konsisten: jika objek setelah dependent preposition berupa aktivitas kata kerja, bentuknya WAJIB Gerund (V-ing), termasuk setelah kata 'to' pada frasa seperti 'object to' atau 'contribute to'.",
        "formula": "Verb + Fixed Preposition + Noun / Gerund (V-ing)",
        "examples": [
          {
            "sentence": "All participating laboratories must strictly adhere to established bioethics protocols.",
            "translation": "Seluruh laboratorium yang berpartisipasi wajib mematuhi protokol bioetika yang ditetapkan secara ketat.",
            "note": "adhere + TO (kolokasi baku untuk mematuhi aturan/standar).",
            "isCorrect": true
          },
          {
            "sentence": "Economic resilience depends on diversifying export markets continuously.",
            "translation": "Ketahanan ekonomi bergantung pada diversifikasi pasar ekspor secara berkelanjutan.",
            "note": "depends ON + Gerund (diversifying).",
            "isCorrect": true
          },
          {
            "sentence": "The symposium focused on the ethical implications of gene-editing technology in healthcare.",
            "translation": "Simposium tersebut berfokus pada implikasi etis teknologi penyuntingan gen dalam layanan kesehatan.",
            "note": "focused ON + implications OF + IN healthcare (tiga kolokasi preposisi beruntun yang presisi).",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Menulis V1 setelah preposisi ('focus on reduce emissions' tidak baku; yang benar 'focus on reducing emissions')."
      },
      {
        "stepNumber": "02",
        "title": "Verba Transitif Tanpa Preposisi (Anti-Preposisi Berlebih)",
        "explanation": "Karena pengaruh frasa Indonesia ('mendiskusikan tentang', 'menekankan pada', 'memasuki ke dalam', 'menghubungi kepada'), pembelajar sering menyelipkan preposisi liar tepat setelah kata kerja transitif bahasa Inggris. Padahal, kata kerja seperti discuss, emphasize, stress, enter (ruang fisik), reach, contact, address, affect, dan comprise langsung bertemu objeknya tanpa preposisi perantara. Catatan: preposisi hanya muncul bila kata tersebut berubah kelas menjadi kata benda ('a discussion about...', 'an emphasis on...').",
        "formula": "Transitive Verb (discuss / emphasize / enter / reach / contact / address) + DIRECT OBJECT (TANPA Preposisi)",
        "examples": [
          {
            "sentence": "The committee discussed the proposed curriculum reform at great length.",
            "translation": "Komite mendiskusikan usulan reformasi kurikulum tersebut secara mendalam.",
            "note": "discussed + Direct Object (bukan discussed about).",
            "isCorrect": true
          },
          {
            "sentence": "The committee emphasizes the critical necessity of ethical integrity.",
            "translation": "Komite menekankan pentingnya integritas etis secara kritis.",
            "note": "emphasizes + Direct Object (bandingkan bentuk nomina: 'places emphasis ON ethical integrity').",
            "isCorrect": true
          },
          {
            "sentence": "The delegates reached a consensus before entering the main assembly hall.",
            "translation": "Para delegasi mencapai kesepakatan sebelum memasuki aula sidang utama.",
            "note": "reach a consensus (tanpa to) dan enter the hall (tanpa into).",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The committee discussed about the proposed curriculum reform and emphasized on transparency.",
          "correctSentence": "The committee discussed the proposed curriculum reform and emphasized transparency.",
          "linguisticReason": "Discuss dan emphasize adalah kata kerja transitif langsung yang langsung menerima objek tanpa preposisi 'about' atau 'on'."
        }
      },
      {
        "stepNumber": "03",
        "title": "Kolokasi Adjective + Dependent Preposition Akademik",
        "explanation": "Kata sifat yang menilai sikap, kerentanan, kemampuan, atau perbandingan juga terikat pada preposisi tertentu. Kuasai empat rumpun penting yang paling sering muncul di IELTS dan TOEFL iBT: (1) OF: capable of, skeptical of, aware of, conscious of; (2) TO: susceptible to, prone to, immune to, vulnerable to, superior to, relevant to; (3) WITH: satisfied with, consistent with, familiar with, associated with; (4) ABOUT / FOR: enthusiastic about, concerned about, responsible for, eligible for.",
        "formula": "Subject + Linking Verb + Adjective + Fixed Preposition + Noun / V-ing",
        "examples": [
          {
            "sentence": "The research director was skeptical of the unverified data assertions.",
            "translation": "Direktur penelitian tersebut bersikap skeptis terhadap klaim data yang belum terverifikasi.",
            "note": "skeptical OF (atau skeptical about; kolokasi baku akademik).",
            "isCorrect": true
          },
          {
            "sentence": "The committee was not satisfied with the preliminary findings and requested further trials.",
            "translation": "Komite tidak puas dengan temuan awal dan meminta uji coba lanjutan.",
            "note": "satisfied WITH (bukan satisfied of/by).",
            "isCorrect": true
          },
          {
            "sentence": "Older patients are more susceptible to seasonal viral infections and prone to complications.",
            "translation": "Pasien lanjut usia lebih rentan terhadap infeksi virus musiman dan cenderung mengalami komplikasi.",
            "note": "susceptible TO, prone TO, immune TO semuanya berpasangan dengan 'to' (bukan 'for').",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The research team is very enthusiastic for the new collaboration, yet patients remain susceptible for viral infections.",
          "correctSentence": "The research team is very enthusiastic about the new collaboration, yet patients remain susceptible to viral infections.",
          "linguisticReason": "Kolokasi baku bahasa Inggris mewajibkan 'enthusiastic about' (bukan 'for') dan 'susceptible to' (bukan 'for')."
        }
      },
      {
        "stepNumber": "04",
        "title": "Kolokasi Noun + Dependent Preposition dalam Analisis Akademik",
        "explanation": "Di tulisan akademik tingkat B2-C1, banyak argumen dibungkus ke dalam frasa kata benda (Nominal Phrases) yang masing-masing membawa preposisi tetap: impact/effect ON, demand/need FOR, solution/approach/access TO, increase/decrease/decline IN, reliance/emphasis ON, dan implications/consequences OF. Menggunakan kolokasi nomina yang tepat membuat parafrasa data dan argumen kebijakan jauh lebih alami dan presisi.",
        "formula": "Academic Noun + Fixed Preposition (impact on / demand for / solution to / increase in / access to)",
        "examples": [
          {
            "sentence": "Urban green spaces have a measurable impact on residents' mental well-being.",
            "translation": "Ruang terbuka hijau perkotaan memiliki dampak terukur terhadap kesejahteraan mental warga.",
            "note": "impact ON (bukan impact to/for).",
            "isCorrect": true
          },
          {
            "sentence": "Rising demand for renewable storage has accelerated investment in battery research.",
            "translation": "Meningkatnya permintaan akan penyimpanan energi terbarukan telah mempercepat investasi dalam riset baterai.",
            "note": "demand FOR + investment IN.",
            "isCorrect": true
          },
          {
            "sentence": "Policymakers are seeking a long-term solution to urban traffic congestion.",
            "translation": "Para pembuat kebijakan sedang mencari solusi jangka panjang atas kemacetan lalu lintas perkotaan.",
            "note": "solution TO (bukan solution of/for dalam kolokasi paling idiomatik).",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Menukar pasangan preposisi nomina dengan pasangan kata kerjanya, misalnya menulis 'an emphasis on' dengan benar lalu salah meniru 'on' pada kata kerjanya ('emphasize on'). Ingat: Noun = 'emphasis on', Verb = 'emphasize' (tanpa on)."
      }
    ],
    "examBridge": {
      "ieltsApplication": "Ketepatan kolokasi preposisi terikat (adhere to, depend on, capable of) dan penghindaran preposisi berlebih setelah kata kerja transitif dinilai pada kriteria Lexical Resource dan Grammatical Range and Accuracy di IELTS Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Write an Email, skala 1.0-6.0) secara rutin menguji dependent prepositions pada kata kerja dan kata sifat akademik.",
      "scoringImpact": "Meningkatkan kealamian kolokasi kata serta mengurangi kesalahan terjemahan preposisi langsung dari bahasa Indonesia."
    },
    "goldenRules": [
      "Ingat pasangan baku: capable of, adhere to, depend on, immune to, prone to.",
      "Setelah dependent preposition, kata kerja berikutnya selalu berbentuk Gerund (Verb-ing)."
    ],
    "questions": [
      {
        "id": "q-m21-3",
        "category": "Sentence Architecture",
        "difficulty": "Lanjutan",
        "question": "Identify the verb that is incorrectly paired with a preposition in academic English:",
        "options": [
          "The findings contributed to the existing body of scholarly literature.",
          "The committee discussed the proposed curriculum reform at great length.",
          "The committee discussed about the proposed curriculum reform at great length.",
          "The professor elaborated on the underlying thermodynamic principles."
        ],
        "correctAnswer": "The committee discussed about the proposed curriculum reform at great length.",
        "explanation": "Verba \"discuss\" adalah transitive verb murni dan langsung mengambil direct object tanpa preposisi (discuss the issue ✔️, BUKAN discuss about the issue ❌). Kesalahan ini sangat sering dilakukan penutur Indonesia karena pengaruh \"berdiskusi tentang\".",
        "ruleReference": "Modul 37: Pseudo-Preposition Intrusion on Transitive Verbs",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m21-2",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Which sentence correctly matches the adjective with its fixed dependent preposition?",
        "options": [
          "The research director was skeptical at the unverified data assertions.",
          "The research director was skeptical with the unverified data assertions.",
          "The research director was skeptical about to the unverified data assertions.",
          "The research director was skeptical of the unverified data assertions."
        ],
        "correctAnswer": "The research director was skeptical of the unverified data assertions.",
        "explanation": "Kolokasi preposisi terikat untuk kata sifat \"skeptical\" adalah skeptical of (atau terkadang skeptical about), bukan skeptical with atau skeptical at.",
        "ruleReference": "Modul 37: Adjective-Preposition Collocation Pairs",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m21-1",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "All participating laboratories must strictly adhere _____ established bioethics protocols.",
        "options": [
          "to",
          "in",
          "with",
          "for"
        ],
        "correctAnswer": "to",
        "explanation": "Kata kerja \"adhere\" berpasangan secara mutlak dengan preposisi \"to\" -> \"adhere to\".",
        "ruleReference": "Modul 37: Dependent Prepositions (Adhere to)",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m21-2b",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "The committee was not satisfied _____ the preliminary findings and demanded further investigation.",
        "options": [
          "at",
          "by",
          "with",
          "of"
        ],
        "correctAnswer": "with",
        "explanation": "\"Satisfied with\" adalah dependent preposition collocation yang baku. Adjektiva \"satisfied\" selalu berpasangan dengan preposisi \"with\".",
        "ruleReference": "Modul 37: Dependent Preposition - Adjective + With",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m21-3b",
        "category": "Sentence Architecture",
        "difficulty": "Lanjutan",
        "question": "The symposium focused _____ the ethical implications _____ gene-editing technology _____ healthcare.",
        "options": [
          "on / for / in",
          "on / of / in",
          "about / of / for",
          "at / for / on"
        ],
        "correctAnswer": "on / of / in",
        "explanation": "\"Focus on\" (verb + preposition), \"implications of\" (noun + of), dan \"in healthcare\" (domain/bidang). Ketiga kolokasi ini adalah fixed dependent prepositions.",
        "ruleReference": "Modul 37: Multiple Dependent Preposition Collocations",
        "errorTag": "WORD-FORM"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m21-2",
        "flawedSentence": "The committee emphasizes on the critical necessity of ethical integrity.",
        "flawLocation": "emphasizes on",
        "correctedSentence": "The committee emphasizes the critical necessity of ethical integrity.",
        "linguisticExplanation": "\"Emphasize\" saat berfungsi sebagai kata kerja adalah Transitive murni dan langsung mengambil direct object tanpa preposisi on. Preposisi on hanya digunakan pada bentuk nomina (place an emphasis on).",
        "acceptedVariations": [
          "The committee places an emphasis on the critical necessity of ethical integrity."
        ],
        "errorTag": "WORD-FORM",
        "acceptedFixes": [
          "The committee places an emphasis on the critical necessity of ethical integrity.",
          "The committee emphasizes the critical necessity of ethical integrity"
        ]
      },
      {
        "id": "ec-m21-1",
        "flawedSentence": "The patient is susceptible for seasonal viral infections.",
        "flawLocation": "susceptible for",
        "correctedSentence": "The patient is susceptible to seasonal viral infections.",
        "linguisticExplanation": "Kata sifat \"susceptible\" berpasangan tetap dengan preposisi \"to\" (bukan \"for\").",
        "errorTag": "WORD-FORM",
        "acceptedFixes": [
          "The patient is susceptible to seasonal viral infections"
        ]
      },
      {
        "id": "ec-m21-2",
        "flawedSentence": "The research team is very enthusiastic for the new interdisciplinary collaboration project.",
        "flawLocation": "enthusiastic for",
        "correctedSentence": "The research team is very enthusiastic about the new interdisciplinary collaboration project.",
        "linguisticExplanation": "\"Enthusiastic about\" adalah dependent preposition collocation yang baku. \"Enthusiastic\" selalu berpasangan dengan \"about\", bukan \"for\".",
        "errorTag": "WORD-FORM",
        "acceptedFixes": [
          "The research team is very enthusiastic about the new interdisciplinary collaboration project"
        ]
      }
    ]
  },
  {
    "id": "modul-31-conjunctions-transitions",
    "stageNumber": 4,
    "stageName": "Fase 4: Upper-Intermediate (CEFR B2)",
    "categoryKey": "Complex Structures",
    "moduleNumber": 38,
    "title": "Coordinating Conjunctions (FANBOYS), Subordinasi, dan Transisi Antar-Kalimat",
    "subtitle": "Membangun jembatan logika antar gagasan tanpa kompromi tanda baca",
    "levelBadge": "Fase 4 (B2) · Modul 38",
    "estimatedMinutes": 25,
    "usedInExams": [
      "IELTS Writing T1-T2",
      "TOEFL 2026 Academic Discussion",
      "IELTS Reading"
    ],
    "prerequisite": "Modul 37 (Dependent Prepositions & Fixed Prepositional Collocations)",
    "contentRevision": 2,
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat B2 memakai penghubung logis berbeda: (1) satu memakai kontras \"Despite + Noun/V-ing\" vs \"Although + S + V\", (2) satu memakai titik koma + conjunctive adverb (\"; however,\" atau \"; consequently,\"), dan (3) satu memakai FANBOYS atau konjungsi korelatif tanpa kesalahan double conjunction.",
      "exampleStarter": "Despite rising fuel prices, commuter numbers stayed steady last quarter. Many residents prefer public rail; however, feeder bus routes still need faster schedules. Although initial costs were high, the city completed the bridge on time.",
      "rubricChecks": [
        "\"Despite / In spite of\" diikuti frasa benda atau V-ing (bukan klausa S+V), sedangkan \"Although / Whereas\" diikuti klausa lengkap.",
        "Conjunctive adverbs (however, nevertheless, moreover, therefore) didahului titik koma (;) atau titik (.), bukan koma saja.",
        "Tidak ada kesalahan double conjunction (\"Although..., but...\" atau \"Because..., so...\")."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Bayangkan merancang sistem jembatan antarpulau: ada jembatan sejajar yang menghubungkan dua daratan mandiri (FANBOYS), ada jembatan gantung yang menautkan anak kalimat pada induk kalimat (Subordinasi), dan ada rambu penunjuk arah logika antar-kalimat (Conjunctive Adverbs). Dalam bahasa Inggris akademik, penguasaan batas antara konjungsi, preposisi konsesif, dan kata keterangan transisi menentukan ketajaman logika esaimu.\n\nDi modul ini, kamu akan menguasai 4 pilar penyambungan gagasan: FANBOYS & Correlative Conjunctions, Subordinasi (\"Although/Whereas\") vs Preposisi Konsesif (\"Despite/In spite of\"), Conjunctive Adverbs dengan titik koma (;), serta penghapusan tuntas jebakan Double Conjunction. (Kohesi tingkat paragraf berupa Theme-Rheme dan rujukan pronoun akan diperdalam di Modul 40.)",
    "coreConceptSummary": "Konjungsi Koordinatif FANBOYS (For, And, Nor, But, Or, Yet, So) menyambungkan dua klausa independen dengan koma di depannya, sedangkan Correlative Conjunctions (Not only... but also, Both... and) menuntut kesejajaran bentuk. Konjungsi Subordinatif (although, whereas, because, unless) diikuti klausa lengkap (S + V), berbeda dari preposisi konsesif \"despite\" dan \"in spite of\" yang WAJIB diikuti Noun Phrase atau Gerund (V-ing).\n\nConjunctive Adverbs (however, nevertheless, moreover, therefore, consequently) bukan kata hubung gramatikal, sehingga saat menyambungkan dua klausa mandiri wajib memakai pola \"; however,\" (titik koma sebelum, koma sesudah) agar tidak menjadi Comma Splice. Hindari pula Double Conjunction Trap (\"Although..., but...\" salah: pilih salah satu saja).",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Coordinating Conjunctions (FANBOYS) & Correlative Conjunctions",
        "explanation": "Untuk menghubungkan dua klausa independen yang setara bobotnya, gunakan tujuh Konjungsi Koordinatif FANBOYS (For, And, Nor, But, Or, Yet, So) yang didahului tanda koma. Di samping itu, bahasa Inggris akademik sering memakai Correlative Conjunctions yang selalu berpasangan tetap: 'Not only ... but also', 'Both ... and', 'Either ... or', dan 'Neither ... nor'. Syarat utama konjungsi korelatif adalah PARALELISME: bentuk gramatikal tepat setelah unsur pertama harus sejajar dengan unsur kedua (kata kerja dengan kata kerja, kata benda dengan kata benda).",
        "formula": "[Clause 1], + FANBOYS + [Clause 2] | Not only + [Struktur A] + but also + [Struktur A sejajar]",
        "examples": [
          {
            "sentence": "The initial experiment failed, but the subsequent trial yielded statistically robust results.",
            "translation": "Eksperimen awal gagal, tetapi uji coba berikutnya menghasilkan data yang kokoh secara statistik.",
            "note": "Koma sebelum 'but' memisahkan dua klausa independen setara.",
            "isCorrect": true
          },
          {
            "sentence": "The educational reform not only improved literacy rates but also fostered critical analytical thinking.",
            "translation": "Reformasi pendidikan tersebut tidak hanya meningkatkan tingkat literasi, tetapi juga menumbuhkan pemikiran analitis kritis.",
            "note": "Paralel sempurna: not only + improved (V2) ... but also + fostered (V2).",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Memasangkan 'not only' dengan pasangan yang salah ('not only ... and also' salah) atau membuat sisi kiri dan kanannya tidak sejajar strukturnya."
      },
      {
        "stepNumber": "02",
        "title": "Konjungsi Subordinatif (Although/Whereas) vs Preposisi Konsesif (Despite/In Spite Of)",
        "explanation": "Konjungsi Subordinatif seperti although, even though, whereas, because, dan unless menurunkan sebuah klausa menjadi Dependent Clause, sehingga WAJIB diikuti Subjek + Kata Kerja (S + V). Jika berada di awal kalimat, pisahkan dari induk kalimat dengan koma. Berbeda total dengannya, 'despite' dan 'in spite of' adalah PREPOSISI: keduanya hanya boleh diikuti Noun Phrase, Pronoun, atau Gerund (V-ing), dan DILARANG diikuti klausa lengkap (kecuali melalui jembatan 'despite the fact that + S + V').",
        "formula": "Although / Even though / Whereas + [S + V] | Despite / In spite of + [Noun Phrase / V-ing]",
        "examples": [
          {
            "sentence": "Although the initial results were inconclusive, the researchers continued the investigation.",
            "translation": "Meskipun hasil awalnya belum konklusif, para peneliti melanjutkan penyelidikan tersebut.",
            "note": "Although + klausa lengkap (the initial results were inconclusive), lalu koma.",
            "isCorrect": true
          },
          {
            "sentence": "Despite the severe budget reductions, the laboratory succeeded in meeting all research milestones.",
            "translation": "Meskipun terjadi pemangkasan anggaran yang berat, laboratorium berhasil memenuhi seluruh target penelitian.",
            "note": "Despite + Noun Phrase ('the severe budget reductions'), tanpa kata kerja finitis.",
            "isCorrect": true
          },
          {
            "sentence": "In spite of facing logistical delays, the coastal survey team delivered the report on schedule.",
            "translation": "Meskipun menghadapi keterlambatan logistik, tim survei pesisir menyerahkan laporan tepat jadwal.",
            "note": "In spite of + Gerund Phrase ('facing logistical delays').",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Despite the empirical data was inconclusive, the team published their preliminary findings.",
          "correctSentence": "Although the empirical data was inconclusive, the team published their preliminary findings.",
          "linguisticReason": "Karena diikuti klausa lengkap ber-Subjek dan ber-Verb ('the empirical data was...'), kamu wajib memakai konjungsi 'Although' (atau mengubah klausa menjadi frasa benda 'Despite the inconclusive empirical data')."
        }
      },
      {
        "stepNumber": "03",
        "title": "Conjunctive Adverbs (Transisi Diskursus) & Aturan Titik Koma (;)",
        "explanation": "Kata transisi akademik seperti however, nevertheless, moreover, furthermore, therefore, dan consequently adalah Conjunctive Adverbs (kata keterangan transisi), BUKAN konjungsi pengikat klausa. Karena itu, kamu tidak boleh menyambungkan dua kalimat lengkap hanya dengan koma di depannya ('..., moreover, ...' adalah Comma Splice). Cara baku menyambungkannya dalam satu kalimat adalah memasang titik koma (;) sebelum transisi dan koma (,) setelahnya, atau memisahkannya menjadi dua kalimat dengan tanda titik.",
        "formula": "[Independent Clause 1]; however / nevertheless / moreover / therefore, [Independent Clause 2].",
        "examples": [
          {
            "sentence": "The methodology lacked rigorous sampling; nevertheless, the observational data provided valuable qualitative insights.",
            "translation": "Metodologi tersebut kurang memiliki pengambilan sampel yang ketat; namun demikian, data observasi memberikan wawasan kualitatif yang berharga.",
            "note": "; nevertheless, = titik koma sebelum transisi + koma sesudahnya.",
            "isCorrect": true
          },
          {
            "sentence": "The pharmaceutical trial yielded promising results; however, further longitudinal studies are required before market approval.",
            "translation": "Uji farmasi tersebut membuahkan hasil menjanjikan; namun, studi longitudinal lanjutan diperlukan sebelum persetujuan pasar.",
            "note": "; however, menghubungkan dua klausa kontras secara formal dan bebas comma splice.",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The experiment was successful, moreover, the team decided to publish the results immediately.",
          "correctSentence": "The experiment was successful; moreover, the team decided to publish the results immediately.",
          "linguisticReason": "'Moreover' adalah conjunctive adverb, bukan FANBOYS; menyambungkan dua klausa mandiri dengannya memerlukan titik koma (;) atau titik (.), bukan koma."
        }
      },
      {
        "stepNumber": "04",
        "title": "Eliminasi Total Kesalahan Double Conjunction",
        "explanation": "Dalam bahasa Indonesia, pola berpasangan seperti 'Meskipun..., tetapi...' atau 'Karena..., maka/jadi...' sangat lazim. Dalam tata bahasa Inggris, menumpuk dua kata hubung untuk satu hubungan logika yang sama adalah kesalahan Double Conjunction. Bahasa Inggris hanya mengizinkan SATU konjungsi penghubung untuk dua klausa: pilih 'Although [A], [B]' ATAU '[A], but [B]'; pilih 'Because [A], [B]' ATAU '[A], so [B]'. Jangan pernah menggabungkan keduanya dalam satu kalimat.",
        "formula": "PILIH SATU: Although [A], [B]  ATAU  [A], but [B] (DILARANG: Although [A], but [B])",
        "examples": [
          {
            "sentence": "Although he prepared exhaustively, he failed to secure the scholarship.",
            "translation": "Meskipun ia mempersiapkan diri secara menyeluruh, ia gagal memperoleh beasiswa tersebut.",
            "note": "Hanya satu konjungsi ('Although') di awal, tanpa 'but' di klausa kedua.",
            "isCorrect": true
          },
          {
            "sentence": "Renewable energy costs have declined sharply, yet fossil fuel subsidies remain prevalent.",
            "translation": "Biaya energi terbarukan telah turun tajam, namun subsidi bahan bakar fosil tetap lazim.",
            "note": "Hanya memakai satu konjungsi koordinatif 'yet' di tengah tanpa 'Although' di awal.",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Although he prepared exhaustively, but he failed to secure the scholarship.",
          "correctSentence": "Although he prepared exhaustively, he failed to secure the scholarship.",
          "linguisticReason": "Konjungsi subordinatif 'Although' dan konjungsi koordinatif 'but' tidak boleh dipakai bersamaan untuk menghubungkan pasangan klausa yang sama."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penggunaan konjungsi, transisi antar-kalimat, rujukan pronoun yang jernih, dan substitusi ('do so', 'one') secara tidak mekanis dinilai langsung pada kriteria Coherence and Cohesion di IELTS Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Academic Discussion dan Write an Email, skala 1.0-6.0) menguji pembedaan 'despite' vs 'although', tanda baca transisi, dan kesinambungan rujukan antar-kalimat.",
      "scoringImpact": "Membuat paragraf argumentatif mengalir halus tanpa loncatan logika atau rujukan pronoun yang kabur."
    },
    "goldenRules": [
      "Despite dan In spite of diikuti Noun / Gerund (-ing), BUKAN klausa lengkap (\"Despite the rain\", bukan \"Despite it rained\").",
      "Although dan Whereas diikuti klausa lengkap (Subjek + Kata Kerja) tanpa menambahkan \"but\" di induk kalimat.",
      "Conjunctive adverbs (however, nevertheless, moreover, consequently) di antara dua klausa mandiri wajib memakai titik koma (;) + kata transisi + koma (,)."
    ],
    "questions": [
      {
        "id": "q-m31-3",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "Identify the sentence that correctly pairs the correlative conjunction Not only ... but also:",
        "options": [
          "The educational reform not only improved literacy rates but also fostered critical analytical thinking.",
          "The educational reform not only improved literacy rates, but it also fostered critical analytical thinking as well.",
          "The educational reform improved not only literacy rates, but also fostering critical thinking.",
          "Not only the educational reform improved literacy rates, but also fostered critical thinking."
        ],
        "correctAnswer": "The educational reform not only improved literacy rates but also fostered critical analytical thinking.",
        "explanation": "Correlative conjunction menuntut kesejajaran gramatikal (parallelism): \"not only [Past Verb: improved] ... but also [Past Verb: fostered]\".",
        "ruleReference": "Modul 38: Correlative Conjunction Parallelism",
        "errorTag": "PARALLELISM"
      },
      {
        "id": "q-m31-2",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "Choose the sentence that correctly employs a transitional conjunctive adverb with proper punctuation:",
        "options": [
          "The methodology lacked rigorous sampling; although the observational data provided valuable qualitative insights.",
          "The methodology lacked rigorous sampling; nevertheless, the observational data provided valuable qualitative insights.",
          "The methodology lacked rigorous sampling nevertheless the observational data provided valuable qualitative insights.",
          "The methodology lacked rigorous sampling, nevertheless, the observational data provided valuable qualitative insights."
        ],
        "correctAnswer": "The methodology lacked rigorous sampling; nevertheless, the observational data provided valuable qualitative insights.",
        "explanation": "Conjunctive adverb \"nevertheless\" yang menghubungkan dua kalimat mandiri wajib diawali tanda titik koma (;) dan diakhiri tanda koma (,).",
        "ruleReference": "Modul 38: Conjunctive Adverb Punctuation and Flow",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m31-1",
        "category": "Complex Structures",
        "difficulty": "Dasar",
        "question": "_____ the severe budget reductions, the laboratory succeeded in meeting all research milestones.",
        "options": [
          "Despite",
          "Although",
          "Even though",
          "Whereas"
        ],
        "correctAnswer": "Despite",
        "explanation": "Frasa \"the severe budget reductions\" adalah Noun Phrase, sehingga memerlukan preposisi \"Despite\" (bukan konjungsi klausa \"Although\").",
        "ruleReference": "Modul 38: Despite vs Although",
        "errorTag": "FRAGMENT-RUNON"
      },
      {
        "id": "q-m31-2b",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "The pharmaceutical trial yielded promising results; _____, further longitudinal studies are required before market approval.",
        "options": [
          "similarly",
          "moreover",
          "however",
          "therefore"
        ],
        "correctAnswer": "however",
        "explanation": "\"However\" adalah conjunctive adverb yang mengekspresikan kontras antara dua klausa independen. Konteks kalimat (hasil menjanjikan NAMUN masih butuh studi lanjut) adalah hubungan kontras.",
        "ruleReference": "Modul 38: Conjunctive Adverbs - Contrast (However)",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m31-3b",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "Which sentence correctly uses a SUBORDINATING CONJUNCTION to create a complex sentence?",
        "options": [
          "The experiment failed, but the team revised their methodology.",
          "The results were analyzed, and the report was submitted.",
          "The experiment failed; however, the methodology was revised.",
          "Although the initial results were inconclusive, the researchers continued the investigation."
        ],
        "correctAnswer": "Although the initial results were inconclusive, the researchers continued the investigation.",
        "explanation": "\"Although\" adalah subordinating conjunction yang menciptakan klausa dependen. Pilihan lain menggunakan coordinating conjunctions atau conjunctive adverbs yang membentuk Compound Sentence.",
        "ruleReference": "Modul 38: Subordinating Conjunction - Complex Sentence",
        "errorTag": "WORD-FORM"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m31-2",
        "flawedSentence": "Although he prepared exhaustively, but he failed to secure the scholarship.",
        "flawLocation": "Although ... but",
        "correctedSentence": "Although he prepared exhaustively, he failed to secure the scholarship.",
        "linguisticExplanation": "Jangan menggunakan konjungsi subordinatif (Although) dan koordinatif (but) secara bersamaan dalam satu kalimat (Double Conjunction error). Pilih salah satu.",
        "acceptedVariations": [
          "He prepared exhaustively, but he failed to secure the scholarship."
        ],
        "errorTag": "FRAGMENT-RUNON",
        "acceptedFixes": [
          "He prepared exhaustively, but he failed to secure the scholarship.",
          "Although he prepared exhaustively, he failed to secure the scholarship"
        ]
      },
      {
        "id": "ec-m31-1",
        "flawedSentence": "Despite the empirical data was inconclusive, the team published their preliminary findings.",
        "flawLocation": "Despite the empirical data was inconclusive",
        "correctedSentence": "Although the empirical data was inconclusive, the team published their preliminary findings.",
        "linguisticExplanation": "\"The empirical data was inconclusive\" adalah klausa lengkap (S + V). Gunakan konjungsi \"Although\", bukan preposisi \"Despite\".",
        "errorTag": "FRAGMENT-RUNON",
        "acceptedFixes": [
          "Although the empirical data was inconclusive, the team published their preliminary findings"
        ]
      },
      {
        "id": "ec-m31-2",
        "flawedSentence": "The experiment was successful, moreover, the team decided to publish the results immediately.",
        "flawLocation": "successful, moreover,",
        "correctedSentence": "The experiment was successful; moreover, the team decided to publish the results immediately.",
        "linguisticExplanation": "Conjunctive adverbs seperti \"moreover, however\" tidak dapat menggabungkan dua klausa independen hanya dengan koma. Gunakan semicolon sebelum conjunctive adverb.",
        "errorTag": "WORD-FORM",
        "acceptedFixes": [
          "The experiment was successful; moreover, the team decided to publish the results immediately"
        ]
      }
    ]
  },
  {
    "id": "modul-c1-parallelism-syntax",
    "stageNumber": 4,
    "stageName": "Fase 4: Upper-Intermediate (CEFR B2)",
    "categoryKey": "Complex Structures",
    "moduleNumber": 39,
    "title": "Parallelism & Balanced Academic Syntax",
    "subtitle": "Menyelaraskan bentuk gramatikal pada konjungsi korelatif, daftar serial, struktur komparatif, serta memperbaiki broken parallelism dalam esai akademik",
    "levelBadge": "Fase 4 (B2) · Modul 39",
    "estimatedMinutes": 24,
    "usedInExams": [
      "IELTS Writing T1-T2",
      "TOEFL 2026 Academic Discussion",
      "TOEFL 2026 Build a Sentence"
    ],
    "prerequisite": "Modul 38 (Coordinating Conjunctions (FANBOYS), Subordinasi, dan Transisi Antar-Kalimat)",
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat akademik B2 dengan paralelisme simetris: satu memakai konjungsi korelatif (\"not only... but also\" atau \"both... and\"), satu berisi daftar tiga unsur sejajar (gerund atau noun phrase), dan satu perbandingan paralel (\"more ... than\" atau \"rather than\").",
      "exampleStarter": "Expanding commuter rail not only cuts carbon emissions but also shortens daily travel times. Effective city planning requires auditing traffic data, consulting local residents, and funding green corridors. Investing in preventive clinics is more sustainable than expanding emergency wards.",
      "rubricChecks": [
        "Unsur setelah \"not only\" dan \"but also\" (atau \"both... and\") memiliki kelas kata dan struktur gramatikal yang persis sejajar.",
        "Seluruh butir dalam daftar serial memakai seragam sintaksis yang sama (mis. semua Gerund atau semua Noun Phrase).",
        "Dua hal yang dibandingkan dengan \"than\" atau \"rather than\" setara jenis dan bentuk gramatikalnya."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Bayangkan jembatan gantung mahakarya arsitektur: jika kabel penopang di sisi kanan terbuat dari baja kokoh sementara di sisi kiri hanya berupa seutas tali rapuh, jembatan itu pasti akan runtuh. Otak pembaca secara alami mendambakan simetri, ritme, dan keteraturan logika yang sama dalam struktur kalimat melalui prinsip Parallelism (Paralelisme Sintaksis).\n\nTepat setelah kamu menguasai konjungsi di Modul 38, modul B2 ini melatih kepekaan simetri pada pasangan konjungsi korelatif (not only... but also, both... and, either... or), menyelaraskan bentuk kata dalam daftar argumen, memperbaiki perbandingan timpang (Faulty Comparison), dan menutup argumen lewat irama kalimat yang seimbang.",
    "coreConceptSummary": "Parallelism (Paralelisme Sintaksis) menuntut keseragaman struktur gramatikal pada elemen yang disejajarkan: unsur setelah konjungsi korelatif (not only... but also, both... and, either... or, neither... nor) wajib mengenakan bentuk kelas kata yang identik (frasa nomina dengan frasa nomina, gerund dengan gerund, klausa dengan klausa).\n\nAturan keseragaman berlaku tegas pada daftar serial (jika butir pertama dibuka dengan gerund, seluruh butir berikutnya wajib gerund) dan struktur komparatif dengan than, rather than, atau as... as (\"Implementing preventive care is more effective than treating chronic illness\", bukan \"than to treat\"). Memperbaiki broken parallelism langsung menaikkan kejelasan dan ritme akademik pada IELTS Writing dan TOEFL Academic Discussion.",
    "decisionTree": [
      {
        "step": "Langkah 1: Temukan Sinyal Pemicu Paralelisme",
        "question": "Apakah kalimat memakai FANBOYS dalam daftar, konjungsi korelatif (not only... but also), atau perbandingan (than / rather than / as... as)?",
        "branches": [
          {
            "condition": "Konjungsi korelatif (not only... but also / both... and / either... or)",
            "outcome": "Cek bentuk gramatikal TEPAT setelah unsur pertama, lalu samakan persis setelah unsur kedua",
            "rule": "Contoh: \"not only to reduce emissions but also to create jobs\" (sama-sama to-V1)."
          },
          {
            "condition": "Daftar 3+ item (A, B, and C)",
            "outcome": "Seragamkan seluruh item: semua Noun Phrase, semua V-ing, semua V2, atau semua Adjective",
            "rule": "Contoh: \"formulating hypotheses, collecting data, and analyzing variance\"."
          },
          {
            "condition": "Perbandingan (more... than / rather than / as... as)",
            "outcome": "Bandingkan entitas yang setara wujudnya (Gerund vs Gerund, Infinitive vs Infinitive)",
            "rule": "Contoh: \"Commuting by rail is faster than driving alone.\""
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "The app is fast, easy to use, and it saves money.",
      "standard": "The app is fast, user-friendly, and affordable.",
      "academicHigh": "Expanding coastal wetlands not only buffers storm surges but also sustains regional fisheries and sequesters carbon.",
      "analysis": "Menghapus perpindahan bentuk mendadak (\"fast, easy, and it saves...\") dan menyelaraskan seluruh daftar menjadikan kalimat jauh lebih ringkas dan persuasif."
    },
    "canDoChecklist": [
      "Mampu menyelaraskan struktur gramatikal pada pasangan konjungsi korelatif (not only... but also, both... and, either... or).",
      "Mampu menulis daftar serial dan rangkaian argumen dengan bentuk kata yang 100% seragam.",
      "Mampu menghindari broken parallelism dan faulty comparison pada struktur \"more... than\", \"rather than\", dan \"as... as\"."
    ],
    "pocketAxioms": [
      "Konjungsi korelatif = timbangan simetris: apa pun bentuk tepat setelah \"not only\", ulangi bentuk yang sama setelah \"but also\".",
      "Seragam daftar: [V-ing, V-ing, and V-ing] atau [Noun, Noun, and Noun]; jangan campur satu klausa utuh di tengah daftar kata sifat.",
      "Bandingkan apel dengan apel: [V-ing] is more effective than [V-ing] (bukan [V-ing] than [to-V1])."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Kaidah Paralelisme pada Konjungsi Korelatif (not only... but also, both... and, either... or)",
        "explanation": "Perlakukan konjungsi korelatif seperti timbangan emas yang harus seimbang sempurna. Saat kamu memakai pasangan seperti \"not only ... but also\", \"both ... and\", \"either ... or\", atau \"neither ... nor\", struktur gramatikal yang muncul tepat setelah separuh pertama WAJIB identik jenisnya dengan struktur tepat setelah separuh kedua. Jika setelah \"not only\" adalah to-infinitive atau kata sifat, maka setelah \"but also\" harus to-infinitive atau kata sifat pula.",
        "formula": "Not only + [BENTUK X], + but also + [BENTUK X YANG IDENTIK] | Both [X] and [X] | Either [X] or [X]",
        "examples": [
          {
            "sentence": "The policy aims not only to reduce carbon emissions but also to stimulate green employment.",
            "translation": "Kebijakan tersebut bertujuan tidak hanya untuk mengurangi emisi karbon tetapi juga untuk mendorong lapangan kerja hijau.",
            "note": "Paralel to-infinitive: \"to reduce ... but also to stimulate\".",
            "isCorrect": true
          },
          {
            "sentence": "The proposal gained support both from municipal engineers and from neighborhood associations.",
            "translation": "Proposal tersebut meraih dukungan baik dari insinyur kota maupun dari asosiasi warga.",
            "note": "Paralel frasa preposisi: \"from municipal engineers ... and from neighborhood associations\".",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The study was not only innovative, but it was also providing practical solutions.",
          "correctSentence": "The study was not only innovative but also practical.",
          "linguisticReason": "Bentuk setelah \"not only\" adalah kata sifat (\"innovative\"), sehingga setelah \"but also\" wajib sejajar berupa kata sifat (\"practical\"), bukan klausa penuh."
        }
      },
      {
        "stepNumber": "02",
        "title": "Paralelisme Bentuk Kata dalam Daftar & Rangkaian Argumen",
        "explanation": "Saat menulis overview IELTS Task 1 atau merangkum tiga poin pendukung di esai Task 2, daftar yang mencampur bentuk kata langsung membuat pembaca tersandung. Kunci utamanya adalah kekompakan seragam: jika butir pertama memakai Gerund (-ing), seluruh butir selanjutnya wajib Gerund; jika memakai frasa nomina atau klausa verba lampau, samakan semuanya dari awal sampai akhir daftar.",
        "formula": "[Verb-ing A], [Verb-ing B], and [Verb-ing C] | [Noun Phrase A], [Noun Phrase B], and [Noun Phrase C]",
        "examples": [
          {
            "sentence": "Effective academic research requires formulating clear hypotheses, collecting reliable survey data, and analyzing statistical variance.",
            "translation": "Penelitian akademik yang efektif membutuhkan perumusan hipotesis yang jelas, pengumpulan data survei yang andal, dan analisis varians statistik.",
            "note": "Tiga frasa Gerund sejajar: formulating..., collecting..., and analyzing...",
            "isCorrect": true
          },
          {
            "sentence": "Between 2015 and 2025, rail ridership rose steadily, car ownership plateaued, and cycling doubled.",
            "translation": "Antara 2015 dan 2025, jumlah penumpang kereta naik stabil, kepemilikan mobil mendatar, dan bersepeda berlipat ganda.",
            "note": "Paralel tiga klausa Simple Past yang jernih untuk overview IELTS Writing Task 1.",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Menulis \"The program helps students improve writing, expand vocabulary, and speaking fluently\" (mencampur bare infinitive dengan gerund \"speaking\"). Ubah menjadi \"...improve writing, expand vocabulary, and speak fluently\"."
      },
      {
        "stepNumber": "03",
        "title": "Paralelisme dalam Struktur Komparatif (more... than, rather than, as... as)",
        "explanation": "Prinsip kesetaraan juga berlaku ketat saat kamu membandingkan dua tindakan atau konsep menggunakan \"more ... than\", \"rather than\", atau \"as ... as\". Dua sisi perbandingan wajib memiliki wujud gramatikal yang setara. Membandingkan Gerund dengan To-Infinitive (\"Implementing ... is better than to treat ...\") atau membandingkan benda dengan sifat adalah kesalahan broken parallelism yang langsung terlihat oleh penguji.",
        "formula": "[Gerund Phrase A] + is more effective than + [Gerund Phrase B] | [To-V1 A] + rather than + [V1 / To-V1 B]",
        "examples": [
          {
            "sentence": "Implementing preventive healthcare is far more cost-effective than treating chronic illnesses.",
            "translation": "Menerapkan perawatan kesehatan preventif jauh lebih hemat biaya daripada mengobati penyakit kronis.",
            "note": "Paralel komparatif sempurna: \"Implementing ... than treating ...\".",
            "isCorrect": true
          },
          {
            "sentence": "Municipal leaders chose to upgrade existing rail lines rather than construct new urban highways.",
            "translation": "Pemimpin kota memilih meningkatkan jalur kereta yang ada daripada membangun jalan tol perkotaan baru.",
            "note": "Keduanya memakai bentuk infinitive sejajar (\"upgrade ... rather than construct\").",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Preventing coastal erosion is far cheaper than to rebuild flooded ports.",
          "correctSentence": "Preventing coastal erosion is far cheaper than rebuilding flooded ports.",
          "linguisticReason": "Sisi kiri memakai Gerund (\"Preventing\"), sehingga sisi kanan setelah \"than\" wajib sejajar memakai Gerund (\"rebuilding\"), bukan To-Infinitive (\"to rebuild\")."
        }
      },
      {
        "stepNumber": "04",
        "title": "Memperbaiki Broken Parallelism & Membangun Irama Retoris (Cadence)",
        "explanation": "Selain mencegah kesalahan grammar, paralelisme adalah senjata retorika paling elegan di kalimat penutup esai dan argumen diskusi. Pola tiga ketukan seimbang (Trikolon: tiga frasa sejajar beruntun) memberi ritme yang kuat, jernih, dan mudah diingat. Sebelum mengumpulkan esai, lakukan uji cepat pada setiap \"and\", \"or\", \"but also\", dan \"than\": cek apakah kata tepat di kiri dan kanannya memakai kelas kata yang sama.",
        "formula": "Uji Cepat Edit: Tandai [and / or / but also / than] -> Cek Bentuk Kiri == Bentuk Kanan | Trikolon: [A], [A], and [A]",
        "examples": [
          {
            "sentence": "To understand the past, to analyze the present, and to anticipate the future are central aims of historical inquiry.",
            "translation": "Memahami masa lalu, menganalisis masa kini, dan mengantisipasi masa depan adalah tujuan utama kajian sejarah.",
            "note": "Trikolon to-infinitive yang seimbang dan kuat untuk kalimat pembuka/penutup esai.",
            "isCorrect": true
          },
          {
            "sentence": "The revised curriculum prioritizes analytical reading, structured writing, and spontaneous speaking.",
            "translation": "Kurikulum yang direvisi mengutamakan membaca analitis, menulis terstruktur, dan berbicara spontan.",
            "note": "Tiga frasa [Adjective + Gerund/Noun] sejajar.",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Menaruh kata pengantar bersama (seperti preposisi atau auxiliary) di posisi yang salah pada konjungsi korelatif: \"She not only spoke to the dean but also the registrar\" -> lebih presisi \"She spoke not only to the dean but also to the registrar\"."
      }
    ],
    "examBridge": {
      "ieltsApplication": "Paralelisme bersih pada daftar, konjungsi korelatif, dan perbandingan mendukung kejelasan struktur kalimat kompleks pada kriteria Grammatical Range and Accuracy di IELTS Writing Task 1-2.",
      "toeflApplication": "TOEFL iBT 2026 Academic Discussion dan Build a Sentence (skala 1.0-6.0) sering menguji kesimetrisan pola not only... but also, both... and, dan perbandingan setara.",
      "scoringImpact": "Menghilangkan broken parallelism secara instan meningkatkan kelancaran baca dan kerapian sintaksis esai level B2-C1."
    },
    "goldenRules": [
      "Setiap pasangan konjungsi korelatif (not only... but also, both... and, either... or) wajib menghubungkan dua bentuk gramatikal yang persis sejajar.",
      "Seragamkan seluruh unsur dalam daftar serial (semua Gerund, semua Noun Phrase, atau semua kata kerja ber-tense sama).",
      "Pada perbandingan (than, rather than, as... as), pastikan dua unsur yang diadu berada dalam bentuk gramatikal yang setara."
    ],
    "questions": [
      {
        "id": "q-mpar-1",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "The new coastal park was designed not only to prevent flooding but also _____ community recreation spaces.",
        "options": [
          "expanding",
          "to expand",
          "expansion of",
          "it expands"
        ],
        "correctAnswer": "to expand",
        "explanation": "Setelah \"not only\" digunakan to-infinitive (\"to prevent\"), sehingga setelah \"but also\" wajib sejajar menggunakan to-infinitive (\"to expand\").",
        "ruleReference": "Modul 39: Paralelisme Konjungsi Korelatif (Not Only... But Also)",
        "errorTag": "PARALLELISM"
      },
      {
        "id": "q-mpar-2",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "Effective project management involves setting realistic milestones, monitoring budgets closely, and _____.",
        "options": [
          "communicating transparently with stakeholders",
          "transparent communication is maintained",
          "to communicate transparently with stakeholders",
          "communicate transparently with stakeholders"
        ],
        "correctAnswer": "communicating transparently with stakeholders",
        "explanation": "Dua butir sebelumnya memakai Gerund (\"setting...\", \"monitoring...\"), sehingga butir ketiga wajib memakai Gerund pula (\"communicating...\").",
        "ruleReference": "Modul 39: Paralelisme Daftar Serial",
        "errorTag": "PARALLELISM"
      },
      {
        "id": "q-mpar-3",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "Identify the sentence with accurate parallel comparison:",
        "options": [
          "Repairing existing water pipes is more economical than to build a new reservoir.",
          "Repairing existing water pipes is more economical than the construction of a new reservoir was.",
          "Repairing existing water pipes is more economical than building a new reservoir.",
          "Repairing existing water pipes is more economical than build a new reservoir."
        ],
        "correctAnswer": "Repairing existing water pipes is more economical than building a new reservoir.",
        "explanation": "Unsur kiri memakai Gerund Phrase (\"Repairing existing water pipes\"), sehingga unsur kanan setelah \"than\" wajib sejajar memakai Gerund Phrase (\"building a new reservoir\").",
        "ruleReference": "Modul 39: Paralelisme Struktur Komparatif",
        "errorTag": "PARALLELISM"
      },
      {
        "id": "q-mpar-4",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "Which sentence is completely FREE of broken parallelism?",
        "options": [
          "The scholarship committee values academic rigor, community leadership, and whether applicants are adaptable.",
          "The workshop taught participants how to structure essays, evaluating sources, and to cite evidence.",
          "The electric shuttle is quiet, energy-efficient, and runs reliably.",
          "The transit reform improved bus punctuality, reduced ticket costs, and simplified route maps."
        ],
        "correctAnswer": "The transit reform improved bus punctuality, reduced ticket costs, and simplified route maps.",
        "explanation": "Ketiga predikat sejajar sempurna dalam bentuk Simple Past + Direct Object (\"improved...\", \"reduced...\", \"simplified...\"). Pilihan lain mencampur kelas kata atau bentuk klausa.",
        "ruleReference": "Modul 39: Memperbaiki Broken Parallelism",
        "errorTag": "PARALLELISM"
      },
      {
        "id": "q-mpar-5",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "The university plans to invest in both _____ and _____ over the next five years.",
        "options": [
          "expanding laboratory access / to modernize student housing",
          "modernizing student housing / expanding laboratory access",
          "modernizing student housing / the expansion of accessible labs is planned",
          "to modernize student housing / laboratory access expansion"
        ],
        "correctAnswer": "modernizing student housing / expanding laboratory access",
        "explanation": "Setelah preposisi \"in\" dan konjungsi korelatif \"both ... and\", kedua unsur wajib berbentuk Gerund Phrase yang sejajar (\"modernizing...\" dan \"expanding...\").",
        "ruleReference": "Modul 39: Paralelisme Both... And Setelah Preposisi",
        "errorTag": "PARALLELISM"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-mpar-1",
        "flawedSentence": "The training aims to strengthen analytical reading, improve academic writing, and speaking clearly.",
        "flawLocation": "speaking clearly",
        "correctedSentence": "The training aims to strengthen analytical reading, improve academic writing, and speak clearly.",
        "linguisticExplanation": "Dua butir pertama memakai bentuk dasar setelah \"to\" (\"strengthen...\", \"improve...\"), sehingga butir ketiga harus sejajar memakai \"speak clearly\", bukan gerund \"speaking clearly\".",
        "acceptedVariations": [
          "The training aims to strengthen analytical reading, to improve academic writing, and to speak clearly."
        ],
        "acceptedFixes": [
          "The training aims to strengthen analytical reading, improve academic writing, and speak clearly",
          "The training aims to strengthen analytical reading, to improve academic writing, and to speak clearly"
        ],
        "errorTag": "PARALLELISM"
      },
      {
        "id": "ec-mpar-2",
        "flawedSentence": "The new policy was not only fair but also it reduced operational costs.",
        "flawLocation": "not only fair but also it reduced operational costs",
        "correctedSentence": "The new policy was not only fair but also cost-effective.",
        "linguisticExplanation": "Setelah \"not only\" digunakan kata sifat (\"fair\"), sehingga setelah \"but also\" harus sejajar berupa kata sifat (\"cost-effective\" / \"economical\"), atau pindahkan \"not only\" ke depan klausa.",
        "acceptedVariations": [
          "Not only was the new policy fair, but it also reduced operational costs.",
          "The new policy was not only fair but also economical."
        ],
        "acceptedFixes": [
          "The new policy was not only fair but also cost-effective",
          "The new policy was not only fair but also economical",
          "Not only was the new policy fair, but it also reduced operational costs"
        ],
        "errorTag": "PARALLELISM"
      },
      {
        "id": "ec-mpar-3",
        "flawedSentence": "Taking public rail is far more reliable than to drive through rush-hour traffic.",
        "flawLocation": "than to drive",
        "correctedSentence": "Taking public rail is far more reliable than driving through rush-hour traffic.",
        "linguisticExplanation": "Subjek kiri berbentuk Gerund (\"Taking public rail\"), sehingga pembanding di sisi kanan setelah \"than\" wajib sejajar berbentuk Gerund (\"driving...\").",
        "acceptedVariations": [],
        "acceptedFixes": [
          "Taking public rail is far more reliable than driving through rush-hour traffic"
        ],
        "errorTag": "PARALLELISM"
      }
    ]
  },
  {
    "id": "modul-b2-discourse-cohesion",
    "stageNumber": 4,
    "stageName": "Fase 4: Upper-Intermediate (CEFR B2)",
    "categoryKey": "Complex Structures",
    "moduleNumber": 40,
    "title": "Discourse Cohesion: Theme-Rheme, Pronoun Reference & Paragraph Flow",
    "subtitle": "Alur Given-to-New (Theme-Rheme), rujukan pronoun presisi (this/such + Noun), substitusi (do so, one, the former), serta rantai leksikal anti-overuse transisi",
    "levelBadge": "Fase 4 (B2) · Modul 40",
    "estimatedMinutes": 25,
    "usedInExams": [
      "IELTS Writing T2",
      "IELTS Reading",
      "TOEFL 2026 Academic Discussion"
    ],
    "prerequisite": "Modul 39 (Parallelism & Balanced Academic Syntax)",
    "freeProductionPrompt": {
      "instruction": "Tulis 1 paragraf mini (3 kalimat saling bertautan) tentang transportasi atau pendidikan menggunakan: (1) alur Theme-Rheme (kalimat 2 membuka dengan \"This/Such + kata benda ringkasan\" yang menangkap ide akhir kalimat 1), (2) rujukan pronoun atau substitusi (\"do so\" / \"the former\"), dan (3) variasi pembuka kalimat tanpa menumpuk \"Moreover/Furthermore\".",
      "exampleStarter": "Rapid urban growth has placed heavy pressure on older road networks. This strain has forced municipal planners to prioritize electric rail corridors. While several coastal cities have already expanded subway lines, inland towns often lack the funding to do so.",
      "rubricChecks": [
        "Kalimat kedua menyambung alami dari informasi akhir kalimat pertama memakai \"This/These/Such + summary noun\" (bukan \"This\" sendirian yang kabur).",
        "Setiap rujukan pronoun (it, they, the former, the latter) atau substitusi (do so, one) jelas satu acuannya dan cocok jumlahnya.",
        "Pembuka kalimat bervariasi secara organik tanpa menempelkan transisi mekanis (Furthermore/Moreover/In addition) di setiap kalimat."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Bayangkan menyeberangi sungai berbatu yang deras: jika batu pijakan berikutnya diletakkan terlalu jauh atau melompat tanpa arah, kamu pasti terpeleset. Paragraf akademik yang kohesif bekerja persis seperti susunan batu pijakan itu: setiap kalimat baru berpijak kokoh pada informasi yang sudah dikenal pembaca sebelum memperkenalkan gagasan segar.\n\nKarena Coherence and Cohesion menyumbang 25% nilai IELTS Writing (serta sangat menentukan skor Reading Insertion & TOEFL Academic Discussion), modul B2 mandiri ini membedah empat pilar kohesi paragraf alami: prinsip Theme-Rheme (Given-to-New), rujukan pronoun presisi (\"this + summary noun\"), substitusi/elipsis formal (\"do so\", \"the former/the latter\"), dan rantai leksikal pengganti transisi mekanis.",
    "coreConceptSummary": "Prinsip Theme-Rheme (Given-to-New) mengatur agar kalimat dibuka dengan Theme (informasi lama yang sudah dikenal pembaca) dan ditutup dengan Rheme (informasi baru), yang kemudian ditangkap menjadi Theme pada kalimat berikutnya.\n\nKohesi antar-kalimat diperkuat oleh: (1) Pronoun Reference presisi (it/they selaras jumlah, serta \"this/these/such + summary noun\" seperti \"this trend\" atau \"such measures\" agar rujukan tidak kabur); (2) Substitusi & Elipsis formal (\"do so\" menggantikan frasa kata kerja panjang, \"one/ones\" menggantikan nomina terhitung, serta \"the former / the latter\" untuk merujuk dua entitas); dan (3) Lexical Chains (sinonim/hipernim kontekstual) plus rotasi Sentence Openers agar kamu terbebas dari kebiasaan menumpuk \"Furthermore/Moreover\" di awal setiap kalimat.",
    "decisionTree": [
      {
        "step": "Langkah 1: Cek Sambungan Kalimat 1 ke Kalimat 2",
        "question": "Bagaimana cara paling alami menghubungkan gagasan baru ke kalimat sebelumnya?",
        "branches": [
          {
            "condition": "Merujuk kembali ke seluruh gagasan/tren di kalimat sebelumnya",
            "outcome": "Gunakan \"This / These / Such + Summary Noun\" (this trend, such reforms)",
            "rule": "Jauh lebih jernih daripada menulis \"This causes...\" sendirian secara kabur."
          },
          {
            "condition": "Menghindari mengulang frasa kata kerja atau dua konsep yang baru disebut",
            "outcome": "Gunakan substitusi \"do so\", \"one/ones\", atau \"the former / the latter\"",
            "rule": "Contoh: \"...encouraged firms to cut waste, and many agreed to do so.\""
          },
          {
            "condition": "Pindah ke paragraf baru dengan aspek berbeda",
            "outcome": "Buka dengan rangkuman konseptual paragraf lalu + fokus baru (bukan sekadar \"Secondly,\")",
            "rule": "Contoh: \"Beyond these fiscal benefits, electric transit also improves public health.\""
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "Cities have too many cars. Also, cars make pollution. Also, pollution makes people sick.",
      "standard": "Growing car use creates air pollution. This pollution harms public health in crowded districts.",
      "academicHigh": "Rapid urban motorization generates severe particulate pollution. This environmental degradation, in turn, undermines respiratory health across densely populated districts.",
      "analysis": "Alur Theme-Rheme dan rantai leksikal (\"particulate pollution\" -> \"This environmental degradation\") mengikat paragraf secara halus tanpa kata transisi kaku."
    },
    "canDoChecklist": [
      "Mampu menerapkan alur Theme-Rheme (Given-to-New) agar setiap kalimat mengalir organik dari kalimat sebelumnya.",
      "Mampu menjaga kejelasan pronoun reference (it, they, this/these/such + summary noun) tanpa ambiguitas.",
      "Mampu memakai substitusi formal (do so, one/ones, the former/the latter) dan lexical chains untuk mencegah overuse transisi."
    ],
    "pocketAxioms": [
      "Theme-Rheme: Tangkap informasi baru (Rheme) di ujung Kalimat 1, lalu jadikan pijakan pembuka (Theme) di Kalimat 2.",
      "Pasangkan \"This / These / Such\" dengan kata benda ringkasan (\"This shift\", \"Such policies\") agar rujukan selalu 100% jernih.",
      "Ganti pengulangan klausa panjang dengan \"do so\", dan pecah monoton dengan merotasi pembuka kalimat alih-alih menumpuk \"Moreover/Furthermore\"."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Prinsip Theme-Rheme (Given-to-New Information) untuk Alur Paragraf Alami",
        "explanation": "Bayangkan setiap kalimat sebagai rangkaian gerbong kereta. Bagian depan adalah Theme (informasi lama/akrab yang sudah diketahui pembaca), sedangkan bagian belakang adalah Rheme (informasi baru yang ingin kamu kenalkan). Rahasia paragraf yang mengalir semulus sutra adalah menangkap Rheme dari Kalimat 1 dan mengangkatnya kembali menjadi Theme pembuka di Kalimat 2. Dengan cara ini, pembaca tidak pernah melompat-lompat mencari hubungan antar-kalimat.",
        "formula": "Kalimat 1: [Theme A] -> [Rheme B]  ====>  Kalimat 2: [Theme B / Rujukan] -> [Rheme C]",
        "examples": [
          {
            "sentence": "Urban expansion generates substantial air pollution (Rheme B). This environmental degradation (Theme B) severely undermines public health (Rheme C).",
            "translation": "Ekspansi perkotaan menghasilkan polusi udara yang besar. Degradasi lingkungan ini sangat merusak kesehatan masyarakat.",
            "note": "Rheme \"air pollution\" ditangkap ulang menjadi Theme \"This environmental degradation\".",
            "isCorrect": true
          },
          {
            "sentence": "Several universities have adopted open-access textbooks. These free digital resources significantly reduce first-year tuition burdens.",
            "translation": "Beberapa universitas telah mengadopsi buku teks akses terbuka. Sumber digital gratis ini secara signifikan mengurangi beban biaya tahun pertama.",
            "note": "Alur Given-to-New menjaga kesatuan paragraf tanpa perlu kata transisi mekanis.",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Memperkenalkan subjek yang sama sekali baru dan tidak terkait di awal setiap kalimat sehingga paragraf terasa seperti daftar poin terpisah."
      },
      {
        "stepNumber": "02",
        "title": "Rujukan Pronoun Presisi (it, they, this, these, such + Noun) Tanpa Ambiguitas",
        "explanation": "Dalam penulisan B2-C1 dan soal IELTS/TOEFL Reading Reference, setiap kata ganti (it, they, their, this, these) harus memiliki SATU acuan yang tidak meragukan dan cocok jumlah tunggal/jamaknya. Kesalahan paling umum adalah menulis \"This\" sendirian untuk merujuk ke seluruh kalimat panjang (\"This is a big problem\"), yang sering terasa kabur. Solusi akademiknya: ikuti \"this/these/such\" dengan Summary Noun (kata benda ringkasan) seperti \"this trend\", \"these findings\", atau \"such interventions\". Hindari pula \"they\" samar tanpa sumber (\"They say sugar is bad\" -> \"Nutritionists warn that...\").",
        "formula": "Tunggal -> it | Jamak -> they | Rujukan Gagasan: This / These / Such + [Summary Noun: trend, policy, findings, shift]",
        "examples": [
          {
            "sentence": "When an applicant submits an incomplete form, the admissions office returns it immediately.",
            "translation": "Ketika seorang pelamar mengirimkan formulir yang tidak lengkap, kantor penerimaan langsung mengembalikannya.",
            "note": "\"it\" merujuk secara tunggal dan tidak ambigu ke \"an incomplete form\".",
            "isCorrect": true
          },
          {
            "sentence": "Public transit adoption grew sharply last year. This trend encouraged municipalities to expand electric bus fleets.",
            "translation": "Penggunaan transportasi umum tumbuh tajam tahun lalu. Tren ini mendorong pemerintah kota memperluas armada bus listrik.",
            "note": "\"This trend\" jauh lebih presisi daripada sekadar menulis \"This encouraged...\".",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The city raised parking fees and widened bike lanes. This made residents cycle more.",
          "correctSentence": "The city raised parking fees and widened bike lanes. These combined measures encouraged residents to cycle more.",
          "linguisticReason": "Kata \"This\" sendirian kurang jelas apakah merujuk pada tarif parkir saja atau kedua kebijakan; \"These combined measures\" mengunci rujukan secara tajam."
        }
      },
      {
        "stepNumber": "03",
        "title": "Substitusi & Elipsis Akademik (do so, one/ones, the former/the latter)",
        "explanation": "Untuk menjaga kohesi tanpa mengulang frasa kata kerja atau kata benda yang persis sama berulang kali, bahasa Inggris akademik menyediakan tiga perangkat substitusi bernilai tinggi: (1) \"do so\" (atau \"did so / doing so\") menggantikan seluruh frasa kata kerja aksi sebelumnya; (2) \"one / ones\" menggantikan kata benda terhitung tunggal/jamak (\"older bridges ... newer ones\"); dan (3) \"the former\" (yang disebut pertama) vs \"the latter\" (yang disebut kedua) saat membandingkan tepat dua entitas.",
        "formula": "Verb Phrase -> do so / doing so | Countable Noun -> one / ones | 2 Entitas -> the former (ke-1) vs the latter (ke-2)",
        "examples": [
          {
            "sentence": "The committee asked all departments to publish annual energy audits, and most agreed to do so.",
            "translation": "Komite meminta seluruh departemen menerbitkan audit energi tahunan, dan sebagian besar setuju melakukannya.",
            "note": "\"do so\" menggantikan \"publish annual energy audits\" secara ringkas dan formal.",
            "isCorrect": true
          },
          {
            "sentence": "Planners compared solar microgrids with diesel generators; while the former require higher upfront investment, the latter generate continuous fuel costs.",
            "translation": "Para perencana membandingkan mikrogrid surya dengan generator diesel; sementara yang pertama memerlukan investasi awal lebih tinggi, yang kedua menimbulkan biaya bahan bakar berkelanjutan.",
            "note": "the former = solar microgrids (ke-1); the latter = diesel generators (ke-2).",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Memakai \"one\" untuk menggantikan kata benda tak terhitung (\"fresh equipment ... new one\" salah) atau memakai \"the former/the latter\" untuk daftar berisi 3+ item (hanya sah untuk tepat 2 item!)."
      },
      {
        "stepNumber": "04",
        "title": "Rantai Leksikal (Lexical Chains), Variasi Pembuka & Anti-Overuse Transisi",
        "explanation": "Banyak kandidat IELTS dan TOEFL mengira kohesi berarti membuka setiap kalimat dengan \"Firstly,\", \"Moreover,\", \"Furthermore,\", dan \"In addition,\". Faktanya, menumpuk transisi mekanis justru terasa kaku dan menahan skor Coherence and Cohesion. Penulis matang mengikat teks secara halus melalui Lexical Chains (mengganti istilah spesifik dengan sinonim atau kategori lebih luas: \"vaccine -> pharmacological intervention -> it\"), merotasi Sentence Openers (frasa preposisi, klausa subordinatif, adverbia sikap), dan menyambung antar-paragraf lewat jembatan tematik.",
        "formula": "Lexical Chain: Istilah Spesifik -> Hipernim / Sinonim Akademik -> Pronoun | Topic Sentence P2: [Gema P1] + [Fokus Baru P2]",
        "examples": [
          {
            "sentence": "The novel vaccine underwent rigorous trials. This medical intervention demonstrated strong efficacy before it gained approval.",
            "translation": "Vaksin baru tersebut menjalani uji coba ketat. Intervensi medis ini menunjukkan kemanjuran kuat sebelum memperoleh persetujuan.",
            "note": "Rantai leksikal: \"novel vaccine\" -> \"This medical intervention\" -> \"it\".",
            "isCorrect": true
          },
          {
            "sentence": "Beyond these economic considerations, the social ramifications of workplace automation also warrant careful review.",
            "translation": "Di luar pertimbangan ekonomi ini, dampak sosial dari otomatisasi tempat kerja juga layak ditinjau secara cermat.",
            "note": "Jembatan antar-paragraf organik yang merangkum Paragraf 1 sekaligus membuka fokus Paragraf 2 tanpa \"Secondly,\".",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Membuka 4 kalimat berturut-turut dalam satu paragraf dengan \"Moreover, ... Furthermore, ... In addition, ... Besides, ...\". Gunakan maksimal 1-2 penanda wacana seperlunya dan andalkan Theme-Rheme + Lexical Chains."
      }
    ],
    "examBridge": {
      "ieltsApplication": "Theme-Rheme, rujukan pronoun yang jernih, substitusi (\"do so\"), dan penghindaran transisi mekanis dinilai langsung pada kriteria Coherence and Cohesion (25% skor IELTS Writing) serta soal rujukan IELTS Reading.",
      "toeflApplication": "TOEFL iBT 2026 Reading (Sentence Insertion [A]-[D]) dan Academic Discussion (skala 1.0-6.0) mengandalkan kait kohesi seperti \"this + summary noun\", \"such\", dan \"the former/the latter\".",
      "scoringImpact": "Mengubah tulisan dari kumpulan kalimat terpisah yang ditempel kata transisi menjadi paragraf akademik yang mengalir secara alami."
    },
    "goldenRules": [
      "Gunakan prinsip Theme-Rheme: tangkap gagasan baru dari akhir kalimat pertama sebagai pijakan pembuka kalimat kedua.",
      "Ikuti \"this\", \"these\", atau \"such\" dengan kata benda ringkasan (\"this trend\", \"such reforms\") agar rujukan tidak kabur.",
      "Gunakan substitusi formal (\"do so\", \"one/ones\", \"the former/the latter\") dan rantai leksikal alih-alih menumpuk \"Moreover/Furthermore\" di tiap kalimat."
    ],
    "questions": [
      {
        "id": "q-mdisc-1",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "Kalimat 1: \"Rapid coastal development has damaged mangrove belts across the province.\" Pembuka Kalimat 2 manakah yang paling baik menerapkan prinsip Theme-Rheme + Summary Noun?",
        "options": [
          "This habitat loss has left nearby fishing villages more vulnerable to tidal flooding.",
          "Fishing villages need more boats and stronger concrete walls every year.",
          "Furthermore, they say that the weather is changing in many countries.",
          "This is why people should think carefully about nature in general."
        ],
        "correctAnswer": "This habitat loss has left nearby fishing villages more vulnerable to tidal flooding.",
        "explanation": "\"This habitat loss\" menangkap Rheme kalimat sebelumnya (\"damaged mangrove belts\") secara spesifik lewat summary noun lalu memperkenalkannya ke Rheme baru (\"vulnerable to tidal flooding\").",
        "ruleReference": "Modul 40: Theme-Rheme & Summary Noun",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-mdisc-2",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "The municipal board urged commercial buildings to cut nighttime lighting by thirty percent, and most office towers agreed to _____.",
        "options": [
          "make it",
          "do so",
          "doing it so",
          "be so"
        ],
        "correctAnswer": "do so",
        "explanation": "Substitusi formal \"do so\" menggantikan seluruh frasa kata kerja aksi sebelumnya (\"cut nighttime lighting by thirty percent\") secara ringkas dan tepat.",
        "ruleReference": "Modul 40: Substitusi Formal \"do so\"",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-mdisc-3",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "The report compares nuclear energy with geothermal power; while _____ produces radioactive waste, _____ relies on subterranean heat.",
        "options": [
          "the latter / the former",
          "the one / the second",
          "the former / the latter",
          "such / these"
        ],
        "correctAnswer": "the former / the latter",
        "explanation": "\"The former\" merujuk pada entitas pertama yang disebut (\"nuclear energy\"), sedangkan \"the latter\" merujuk pada entitas kedua (\"geothermal power\").",
        "ruleReference": "Modul 40: The Former vs The Latter",
        "errorTag": "CASE-SUBJ-OBJ"
      },
      {
        "id": "q-mdisc-4",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "Pilih pasangan kalimat yang BEBAS dari rujukan kata ganti (pronoun reference) yang ambigu atau tidak cocok jumlahnya:",
        "options": [
          "When a researcher submits a grant proposal, the panel evaluates them within six weeks.",
          "Cities should expand tram routes and raise parking fees; this are unpopular at first.",
          "They say that studying abroad always guarantees higher salaries.",
          "When an applicant uploads a portfolio, the admissions office reviews it within ten business days."
        ],
        "correctAnswer": "When an applicant uploads a portfolio, the admissions office reviews it within ten business days.",
        "explanation": "\"it\" tunggal secara jernih dan tidak ambigu merujuk ke \"a portfolio\" (tunggal). Opsi lain salah jumlah (\"proposal -> them\", \"this are\") atau memakai \"They say\" tanpa sumber jelas.",
        "ruleReference": "Modul 40: Presisi Pronoun Reference",
        "errorTag": "CASE-SUBJ-OBJ"
      },
      {
        "id": "q-mdisc-5",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "Paragraf 1 membahas biaya pembangunan kereta listrik. Kalimat topik manakah yang menciptakan jembatan antar-paragraf paling organik untuk Paragraf 2 tentang manfaat lingkungan?",
        "options": [
          "Secondly, moreover, electric trains are also good for the environment.",
          "Beyond these financial considerations, electric rail networks deliver substantial environmental benefits.",
          "In addition, let us talk about the environment in this next paragraph.",
          "However, environment is another topic that everyone discusses today."
        ],
        "correctAnswer": "Beyond these financial considerations, electric rail networks deliver substantial environmental benefits.",
        "explanation": "Frasa \"Beyond these financial considerations\" merangkum esensi Paragraf 1 (Given) sambil memperkenalkan fokus Paragraf 2 (New) secara organik tanpa menumpuk transisi mekanis.",
        "ruleReference": "Modul 40: Jembatan Antar-Paragraf Tematik",
        "errorTag": "FRAGMENT-RUNON"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-mdisc-1",
        "flawedSentence": "When a student submits a late assignment, the system flags them automatically.",
        "flawLocation": "flags them",
        "correctedSentence": "When a student submits a late assignment, the system flags it automatically.",
        "linguisticExplanation": "Acuan benda yang ditandai sistem adalah \"a late assignment\" (tunggal), sehingga pronoun yang presisi dan tidak ambigu adalah \"it\" (bukan \"them\").",
        "acceptedVariations": [
          "When a student submits a late assignment, the system flags the submission automatically."
        ],
        "acceptedFixes": [
          "When a student submits a late assignment, the system flags it automatically",
          "When a student submits a late assignment, the system flags the submission automatically"
        ],
        "errorTag": "CASE-SUBJ-OBJ"
      },
      {
        "id": "ec-mdisc-2",
        "flawedSentence": "The council asked local factories to install air filters, and most factories agreed to make so.",
        "flawLocation": "make so",
        "correctedSentence": "The council asked local factories to install air filters, and most factories agreed to do so.",
        "linguisticExplanation": "Bentuk substitusi formal yang baku untuk menggantikan frasa kata kerja aksi (\"install air filters\") adalah \"do so\", bukan \"make so\".",
        "acceptedVariations": [],
        "acceptedFixes": [
          "The council asked local factories to install air filters, and most factories agreed to do so"
        ],
        "errorTag": "WORD-FORM"
      },
      {
        "id": "ec-mdisc-3",
        "flawedSentence": "Several cities lowered bus fares and added night routes. This policies boosted ridership sharply.",
        "flawLocation": "This policies",
        "correctedSentence": "Several cities lowered bus fares and added night routes. These policies boosted ridership sharply.",
        "linguisticExplanation": "Summary noun \"policies\" berbentuk jamak, sehingga penunjuk rujukannya wajib selaras berbentuk jamak: \"These policies\" (atau \"Such policies\").",
        "acceptedVariations": [
          "Several cities lowered bus fares and added night routes. Such policies boosted ridership sharply."
        ],
        "acceptedFixes": [
          "Several cities lowered bus fares and added night routes. These policies boosted ridership sharply",
          "Several cities lowered bus fares and added night routes. Such policies boosted ridership sharply"
        ],
        "errorTag": "WORD-FORM"
      }
    ]
  },
  {
    "id": "modul-b1-reported-speech",
    "stageNumber": 4,
    "stageName": "Fase 4: Upper-Intermediate (CEFR B2)",
    "categoryKey": "Complex Structures",
    "moduleNumber": 41,
    "title": "Academic Attribution & Indirect Questions (Reported Speech Ringkas)",
    "subtitle": "Verba pelaporan akademik & sikap penulis, aturan backshift praktis (kapan mundur vs tetap Present), serta pertanyaan tidak langsung (ask whether/if/what + S + V) untuk Email & Diskusi",
    "levelBadge": "Fase 4 (B2) · Modul 41",
    "estimatedMinutes": 22,
    "usedInExams": [
      "TOEFL 2026 Academic Discussion",
      "TOEFL 2026 Write an Email",
      "IELTS Writing T2"
    ],
    "prerequisite": "Modul 40 (Discourse Cohesion: Theme-Rheme, Pronoun Reference & Paragraph Flow)",
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat pelaporan ucapan (Reported Speech): satu pernyataan dengan tense backshift ('said/told us that...'), satu pertanyaan tidak langsung tanpa inversi ('asked where/whether...'), dan satu saran/perintah ('advised someone to / not to + V1').",
      "exampleStarter": "The coordinator told us that the venue had changed. She asked whether the train was running on time. The doctor advised him not to lift heavy boxes for two weeks.",
      "rubricChecks": [
        "'told' diikuti objek orang ('told us that...'), sedangkan 'said' tidak langsung diikuti objek orang ('said that...').",
        "Pada pertanyaan yang dilaporkan ('asked where/how/whether'), urutan kembali ke Subjek + Kata Kerja (tanpa inversi).",
        "Backshift waktu (will -> would, finished -> had finished) konsisten dengan reporting verb lampau."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Dalam TOEFL iBT 2026 Academic Discussion, Write an Email, dan IELTS Writing/Reading, kamu hampir tidak pernah diminta mengubah 20 kalimat dialog menjadi indirect speech mekanis. Yang benar-benar menentukan skormu adalah tiga keterampilan praktis: mengutip pandangan pakar atau rekan diskusi dengan Academic Reporting Verbs yang menunjukkan sikap (stance), tahu kapan tense perlu mundur (backshift) vs kapan tetap Present untuk riset/fakta yang masih berlaku, serta menyusun Indirect Questions dengan urutan S + V tanpa inversi.\n\nModul ringkas berfokus 2026 ini memadatkan Reported Speech menjadi tiga perangkat praktis yang langsung terpakai di ujian dan komunikasi profesional.",
    "coreConceptSummary": "Ketika reporting verb berbentuk lampau (said, told, explained, noted), tense dalam klausa yang dilaporkan umumnya mundur satu langkah (backshift): Present Simple -> Past Simple, Present Continuous -> Past Continuous, Past Simple / Present Perfect -> Past Perfect, will -> would, can -> could. Kata ganti (pronoun) dan penunjuk waktu juga menyesuaikan sudut pandang pelapor ('today' -> 'that day', 'tomorrow' -> 'the next day').\n\nNamun, jika reporting verb berbentuk Present ('The study states that...') atau isi pernyataan berupa fakta ilmiah yang tetap berlaku, backshift tidak wajib dilakukan. Pada Reported Questions, susunan kata selalu kembali ke urutan pernyataan (Subject + Verb) tanpa auxiliary do/does/did.",
    "decisionTree": [
      {
        "step": "Langkah 1: Cek Bentuk Reporting Verb & Status Kebenaran Pernyataan",
        "question": "Apakah reporting verb berbentuk Past (said/stated) dan pernyataan merujuk situasi lampau spesifik?",
        "branches": [
          {
            "condition": "Ya, reporting verb lampau untuk ujaran spesifik",
            "outcome": "Terapkan Tense Backshift (mundur satu kala)",
            "rule": "Contoh: 'I am working' -> She said that she was working."
          },
          {
            "condition": "Reporting verb Present (states/argues) ATAU fakta ilmiah/kebenaran umum yang masih berlaku",
            "outcome": "Pertahankan Present Tense (tanpa backshift)",
            "rule": "Contoh: The report notes that urban temperatures are rising steadily."
          }
        ]
      },
      {
        "step": "Langkah 2: Membedakan Pola Say vs Tell & Pertanyaan Tidak Langsung",
        "question": "Apakah jenis kalimat yang dilaporkan berupa pernyataan, pertanyaan, atau instruksi?",
        "branches": [
          {
            "condition": "Pernyataan: say (tanpa objek orang langsung) vs tell + objek orang",
            "outcome": "He said (that)... | He told me (that)...",
            "rule": "Hindari menulis 'He said me' atau 'He told that'."
          },
          {
            "condition": "Pertanyaan (Yes/No atau WH)",
            "outcome": "Gunakan if/whether atau kata tanya + Subject + Verb (urutan pernyataan)",
            "rule": "Contoh: She asked where the station was (bukan 'where was the station')."
          },
          {
            "condition": "Perintah / Saran / Permintaan",
            "outcome": "Reporting Verb + Object + (not) to + V1",
            "rule": "Contoh: The advisor told us to verify the dataset."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "He told me he couldn't make it to the meeting.",
      "standard": "He explained that he would be unable to attend the meeting.",
      "academicHigh": "Recent empirical studies indicate that prolonged sleep deprivation impairs executive memory.",
      "analysis": "Mengganti 'said' dengan reporting verbs presisi (indicate, contend, demonstrate, advise) mencerminkan kendali ragam akademik B2-C1."
    },
    "canDoChecklist": [
      "Mampu menerapkan tense backshift serta penyesuaian pronoun dan penunjuk waktu secara akurat.",
      "Memahami kapan backshift tidak diperlukan (fakta umum dan sitasi akademik dengan Present reporting verb).",
      "Mampu melaporkan pertanyaan Yes/No (if/whether) dan WH-questions dengan urutan kalimat pernyataan yang benar.",
      "Mampu memilih reporting verbs beragam (explain, claim, warn, advise, suggest, insist) beserta pola tata bahasanya."
    ],
    "pocketAxioms": [
      "Say vs Tell: 'Say + (to someone) + that...', sedangkan 'Tell + someone + that...' (wajib diikuti objek orang).",
      "Reported Questions = Urutan Pernyataan: Hilangkan do/does/did dan letakkan Subjek sebelum Verb ('asked where she lived').",
      "Sitasi Akademik: Gunakan Present reporting verb ('argues, demonstrates, shows') tanpa backshift saat merujuk temuan riset yang masih relevan."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Academic Reporting Verbs & Sikap Penulis (argue, claim, contend, indicate, demonstrate that)",
        "explanation": "Dalam TOEFL Academic Discussion (menanggapi pendapat Student A & B) maupun IELTS Writing Task 2, mengganti \"says\" dengan Academic Reporting Verbs yang presisi langsung mengangkat kualitas argumenmu. Pilih verba sesuai sikap (stance): netral (notes, states, reports, observes), mendukung bukti kuat (demonstrates, shows, confirms, highlights), atau berjarak/mengkritisi (claims, contends, assumes, overlooks). Ingat pula aturan dasar \"say vs tell\": \"tell + objek orang + that\" (\"told us that...\"), sedangkan \"say + (to orang) + that\" (jangan tulis \"said us\").",
        "formula": "Netral: states/notes that | Kuat: demonstrates/shows that | Kritis: claims/contends that | told + Orang + that (BUKAN said + Orang)",
        "examples": [
          {
            "sentence": "Coxhead (2000) demonstrates that 570 academic word families cover roughly 10% of academic texts.",
            "translation": "Coxhead (2000) menunjukkan bahwa 570 keluarga kata akademik mencakup sekitar 10% teks akademik.",
            "note": "Reporting verb Present ('demonstrates') mempertahankan Present Simple karena temuan tetap valid."
          },
          {
            "sentence": "Critics contend that rapid automation widens income inequality unless paired with retraining.",
            "translation": "Para pengkritik berpendapat bahwa otomasi cepat memperlebar ketimpangan pendapatan kecuali disertai pelatihan ulang.",
            "note": "Pemilihan reporting verb menunjukkan sikap sumber (netral: notes/states; berargumen: contends/claims)."
          }
        ],
        "commonPitfall": "Memundurkan fakta ilmiah abadi ke masa lampau secara tidak perlu atau selalu mengulang 'People say that...' di setiap paragraf esai."
      },
      {
        "stepNumber": "02",
        "title": "Practical Backshift & Kapan Present Tetap Present (Fakta/Riset Masih Berlaku)",
        "explanation": "Saat melaporkan ucapan spesifik di masa lampau dengan reporting verb lampau (\"said, explained, confirmed\"), tense umumnya mundur satu langkah (backshift): Present Simple -> Past Simple, Past Simple / Present Perfect -> Past Perfect, dan will/can -> would/could. Namun, jangan terapkan backshift secara membuta! Jika reporting verb berbentuk Present (\"The study indicates that...\") ATAU isi pernyataan merupakan fakta ilmiah maupun kondisi yang masih berlaku hingga hari ini, pertahankan Present Tense.",
        "formula": "Lampau Spesifik: V1 -> V2 | V2 / have+V3 -> had+V3 | will/can -> would/could || Fakta/Riset Kini: Tetap Present",
        "examples": [
          {
            "sentence": "Direct: 'We have completed the pilot test.' -> Reported: They stated that they had completed the pilot test.",
            "translation": "Langsung: 'Kami telah menyelesaikan uji coba.' -> Tidak langsung: Mereka menyatakan bahwa mereka telah menyelesaikan uji coba.",
            "note": "Present Perfect ('have completed') mundur satu langkah menjadi Past Perfect ('had completed')."
          },
          {
            "sentence": "Direct: 'I will submit the report tomorrow.' -> Reported: He promised that he would submit the report the following day.",
            "translation": "Dia berjanji akan mengumpulkan laporan tersebut keesokan harinya.",
            "note": "Will berubah menjadi would, dan tomorrow bergeser menjadi the next/following day."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "She said me that she will finish the assignment yesterday.",
          "correctSentence": "She told me that she would finish the assignment the day before.",
          "linguisticReason": "'Say' tidak menerima objek orang langsung tanpa 'to' (gunakan 'told me'), dan 'will' mundur menjadi 'would' setelah 'told'."
        }
      },
      {
        "stepNumber": "03",
        "title": "Indirect Questions (ask whether/if/what + S + V) & Pelaporan Saran untuk Email & Diskusi",
        "explanation": "Saat melaporkan pertanyaan di email formal atau ringkasan wawancara, kalimat pelaporan berstatus kalimat pernyataan sehingga susunan katanya WAJIB kembali ke Subject + Verb tanpa kata bantu do/does/did (\"She asked where the seminar took place\", \"The director asked whether we had reviewed the budget\"). Selain itu, untuk melaporkan instruksi atau saran, gunakan \"advise/remind/warn + Object + (not) to + V1\" (\"not to open\", bukan \"to not open\") serta \"suggest/recommend + V-ing / that-clause\".",
        "formula": "asked + if/whether/WH-word + Subject + Verb (TANPA inversi) | advise/remind + Object + (not) to + V1",
        "examples": [
          {
            "sentence": "Direct: 'Where does the seminar take place?' -> Reported: She asked where the seminar took place.",
            "translation": "Dia bertanya di mana seminar itu berlangsung.",
            "note": "Kata 'does' hilang dan 'take' berubah menjadi 'took' setelah subjek 'the seminar'."
          },
          {
            "sentence": "Direct: 'Have you reviewed the budget?' -> Reported: The director asked whether we had reviewed the budget.",
            "translation": "Direktur menanyakan apakah kami sudah meninjau anggaran tersebut.",
            "note": "Gunakan 'whether' atau 'if' untuk melaporkan pertanyaan Yes/No ('whether' lebih formal untuk tulisan)."
          },
          {
            "sentence": "The proctor reminded candidates not to open the booklet early.",
            "translation": "Pengawas mengingatkan peserta agar tidak membuka buku soal lebih awal.",
            "note": "Bentuk negatif perintah tidak langsung menempatkan 'not' tepat sebelum 'to' ('not to open')."
          }
        ],
        "commonPitfall": "Mempertahankan inversi pertanyaan (\"asked where was the station\" / \"asked did we finish\") atau menaruh \"to not\" alih-alih \"not to\"."
      }
    ],
    "examBridge": {
      "ieltsApplication": "Memparafrasekan pendapat pihak lain menggunakan variasi reporting verbs ('Proponents argue that...', 'Critics note that...') mendukung kriteria Coherence and Cohesion serta Grammatical Range and Accuracy di IELTS Writing Task 2 dan Speaking Part 3.",
      "toeflApplication": "TOEFL iBT 2026 (Academic Discussion dan Take an Interview, skala 1.0-6.0) menuntut kemampuan merangkum posisi dosen dan peserta lain tanpa sekadar menyalin kutipan mentah.",
      "scoringImpact": "Memperkuat ketepatan sitasi argumen dan mencegah inversi tanya yang salah pada reported questions."
    },
    "goldenRules": [
      "Gunakan 'told + objek orang' dan 'said + (to objek orang) + that'; jangan pernah menulis 'said me'.",
      "Pada Reported Questions, selalu kembalikan ke urutan pernyataan (WH/if/whether + Subject + Verb) tanpa do/does/did.",
      "Untuk sintesis argumen akademik, pakai variasi reporting verbs (argue, contend, demonstrate, advise, warn) sesuai nuansanya."
    ],
    "questions": [
      {
        "id": "q-mb1r-1",
        "category": "Complex Structures",
        "difficulty": "Dasar",
        "question": "The coordinator ______ us that the deadline had been extended by two days.",
        "options": [
          "spoke",
          "said",
          "told",
          "explained"
        ],
        "correctAnswer": "told",
        "explanation": "Karena terdapat objek orang langsung ('us') tanpa preposisi 'to', kata kerja yang tepat adalah 'told'.",
        "ruleReference": "Modul 41: Say vs Tell",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-mb1r-2",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "The interviewer asked me how long ______ in the renewable energy sector.",
        "options": [
          "did I work",
          "had I worked",
          "have I worked",
          "I had worked"
        ],
        "correctAnswer": "I had worked",
        "explanation": "Pertanyaan tidak langsung menggunakan urutan pernyataan (Subject + Verb) dengan tense backshift menjadi Past Perfect ('I had worked').",
        "ruleReference": "Modul 41: Reported Questions",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-mb1r-3",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "The physician advised the patient ______ heavy lifting for six weeks.",
        "options": [
          "not to do",
          "do not",
          "to not do",
          "not doing"
        ],
        "correctAnswer": "not to do",
        "explanation": "Pola larangan tidak langsung dengan advise/tell/warn adalah: Object + not + to + V1 ('not to do').",
        "ruleReference": "Modul 41: Melaporkan Perintah & Nasihat",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-mb1r-4",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "Direct: 'Are you attending the symposium?' -> Reported: She inquired ______ the symposium.",
        "options": [
          "whether was I attending",
          "whether I was attending",
          "that I attended",
          "did I attend"
        ],
        "correctAnswer": "whether I was attending",
        "explanation": "Pertanyaan Yes/No dilaporkan dengan if/whether diikuti urutan pernyataan dan backshift dari Present Continuous ke Past Continuous.",
        "ruleReference": "Modul 41: Yes/No Reported Questions",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-mb1r-5",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "In her latest paper, Dr. Lin ______ that early bilingual exposure strengthens cognitive flexibility.",
        "options": [
          "tells",
          "recommends to",
          "demonstrates",
          "says us"
        ],
        "correctAnswer": "demonstrates",
        "explanation": "Dalam sitasi akademik, reporting verb Present seperti 'demonstrates/argues/shows' diikuti klausa 'that' tanpa objek orang.",
        "ruleReference": "Modul 41: Reporting Verbs Akademik",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-mb1r-6",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "Direct: 'We finished the audit last week.' -> Reported: The accountants confirmed that they ______ the audit the previous week.",
        "options": [
          "will finish",
          "finish",
          "are finishing",
          "had finished"
        ],
        "correctAnswer": "had finished",
        "explanation": "Setelah reporting verb lampau ('confirmed'), Past Simple ('finished') bergeser mundur menjadi Past Perfect ('had finished').",
        "ruleReference": "Modul 41: Tense Backshift",
        "errorTag": "CLAUSE-ORDER"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-mb1r-1",
        "flawedSentence": "He asked me where was the nearest subway station located.",
        "flawLocation": "where was the nearest subway station",
        "correctedSentence": "He asked me where the nearest subway station was located.",
        "linguisticExplanation": "Dalam Reported Questions, subjek ('the nearest subway station') harus mendahului kata kerja bantu ('was').",
        "errorTag": "CLAUSE-ORDER",
        "acceptedFixes": [
          "He asked me where the nearest subway station was located"
        ]
      },
      {
        "id": "ec-mb1r-2",
        "flawedSentence": "The manager said us that the quarterly target will be revised.",
        "flawLocation": "said us ... will",
        "correctedSentence": "The manager told us that the quarterly target would be revised.",
        "linguisticExplanation": "Gunakan 'told us' (bukan 'said us') dan terapkan backshift 'will' menjadi 'would' setelah reporting verb lampau.",
        "errorTag": "VERB-PATTERN",
        "acceptedFixes": [
          "The manager told us that the quarterly target would be revised"
        ]
      }
    ]
  },
  {
    "id": "modul-30-conditionals-logic",
    "stageNumber": 5,
    "stageName": "Fase 5: Advanced & Academic Mastery (CEFR C1)",
    "categoryKey": "Complex Structures",
    "moduleNumber": 42,
    "title": "Advanced Conditionals: Third, Mixed & Hypothetical Nuance",
    "subtitle": "Third Conditional (evaluasi lampau), Mixed Conditionals, alternatif \"If\" akademik (unless/provided that/as long as/in case/otherwise), dan inversi kondisional formal (Had/Were/Should)",
    "levelBadge": "Fase 5 (C1) · Modul 42",
    "estimatedMinutes": 30,
    "usedInExams": [
      "IELTS Writing T2",
      "IELTS Speaking P3",
      "TOEFL 2026 Academic Discussion"
    ],
    "prerequisite": "Modul 41 (Academic Attribution & Indirect Questions (Reported Speech Ringkas))",
    "contentRevision": 2,
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat C1 memakai Advanced Conditionals: (1) satu Third atau Mixed Conditional (\"If + had + V3, ... would/would have...\"), (2) satu memakai alternatif \"If\" akademik (\"unless\", \"provided that\", atau \"otherwise\"), dan (3) satu inversi kondisional formal tanpa \"If\" (\"Had...\", \"Were...\", atau \"Should...\").",
      "exampleStarter": "If the city had upgraded its drainage earlier, last week's storm would not have flooded the station. Renewable subsidies will succeed provided that grid storage expands in parallel. Were governments to invest heavily in rail freight, highway emissions would decline significantly.",
      "rubricChecks": [
        "Third/Mixed Conditional memakai \"had + V3\" di klausa syarat (bukan \"would have\") dan selaras dengan waktu akibatnya (\"would have + V3\" untuk lampau vs \"would + V1\" untuk kini).",
        "Alternatif \"If\" (\"unless\" = if not, \"provided that\", \"otherwise\") tidak diikuti negasi ganda yang keliru.",
        "Inversi kondisional formal (\"Had...\", \"Were...\", \"Should...\") membuang kata \"if\" dan memakai \"not\" tanpa kontraksi bila negatif."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Di Fase 3 (B1 Modul 29), kamu sudah memantapkan Zero, First, dan Second Conditionals untuk fakta, prediksi nyata, dan hipotesis dasar. Kini di level C1, kamu melangkah ke struktur pengandaian tingkat lanjut yang memberi kedalaman analisis pada esai kebijakan dan bacaan akademik.\n\nModul ini berfokus penuh pada empat perangkat C1: Third Conditional untuk mengevaluasi keputusan masa lalu, Mixed Conditionals untuk menjembatani sebab lampau ke dampak hari ini, alternatif \"If\" akademik (unless, provided that, as long as, in case, otherwise), serta Conditional Inversion formal tanpa \"If\" (Had / Were / Should).",
    "coreConceptSummary": "Third Conditional (If + had + V3, would/could/might have + V3) mengevaluasi peristiwa masa lalu yang tidak terjadi beserta dampak lampaunya. Mixed Conditional menghubungkan lintas waktu: sebab lampau ke akibat masa kini (If + had + V3, would + V1 today) atau sifat permanen ke akibat lampau (If + V2/were, would have + V3). Larangan tetap berlaku: jangan pernah meletakkan \"would/would have\" di dalam klausa \"If\".\n\nUntuk variasi leksikal C1, ganti \"if\" secara presisi dengan \"unless\" (= if not, tanpa negasi ganda), \"provided that / as long as\" (syarat ketat), \"in case\" (antisipasi berjaga-jaga), dan \"otherwise\" (konsekuensi jika tidak). Untuk register akademik formal, hilangkan \"If\" melalui Conditional Inversion: \"Had + S + (not) + V3\", \"Were + S + to-V1\", dan \"Should + S + V1\".",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Third Conditional: Evaluasi & Hipotesis Masa Lalu (If + Had + V3, Would Have + V3)",
        "explanation": "Third Conditional menganalisis skenario masa lalu yang faktanya sudah tidak bisa diubah, misalnya mengevaluasi kebijakan sejarah atau hasil eksperimen lampau. Klausa syarat wajib memakai Past Perfect (had + V3) dan klausa akibat memakai would/could/might + have + V3. Jebakan paling umum di level C1 adalah menulis \"If the administration would have allocated...\" karena pengaruh klausa utama; ingat bahwa \"would have\" hanya boleh berada di klausa hasil.",
        "formula": "If + Subject + HAD + V3 (TANPA would have), Subject + would / could / might + HAVE + V3",
        "examples": [
          {
            "sentence": "If the researchers had secured additional funding, they would have expanded the scope of the clinical trial.",
            "translation": "Seandainya para peneliti memperoleh dana tambahan, mereka akan telah memperluas cakupan uji klinis tersebut.",
            "note": "Third Conditional murni (sebab lampau -> akibat lampau).",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "If the administration would have allocated more funds, the research would be completed.",
          "correctSentence": "If the administration had allocated more funds, the research would be completed.",
          "linguisticReason": "Klausa 'If' tidak pernah memakai 'would have'; untuk sebab lampau kontrafaktual, wajib memakai Past Perfect 'had + V3'."
        }
      },
      {
        "stepNumber": "02",
        "title": "Mixed Conditionals: Hubungan Silang Waktu (Lampau -> Kini & Kini -> Lampau)",
        "explanation": "Dalam dunia nyata, keputusan di masa lalu sering terus berdampak pada situasi hari ini. Mixed Conditional (Tipe 3 + 2) memadukan sebab lampau (\"If + had + V3\") dengan konsekuensi masa kini (\"would + V1 + now/today\"). Sebaliknya, Tipe 2 + 3 menghubungkan kondisi permanen/karakter umum (\"If the agency were better funded...\") dengan akibat lampau (\"it would have responded faster last year\").",
        "formula": "Lampau -> Kini (3+2): If + HAD + V3, would + V1 (now/today) | Umum -> Lampau (2+3): If + V2/were, would have + V3 (lampau)",
        "examples": [
          {
            "sentence": "If the aviation engineer had detected the micro-fracture yesterday, the aircraft would not be grounded today.",
            "translation": "Seandainya insinyur penerbangan itu mendeteksi retakan mikro kemarin, pesawat itu tidak akan ditahan terbang hari ini.",
            "note": "Mixed Conditional (Tipe 3+2): had detected (yesterday) -> would not be grounded (today).",
            "isCorrect": true
          },
          {
            "sentence": "If I had studied medicine, I would be a doctor now.",
            "translation": "Seandainya dulu saya kuliah kedokteran, saya akan menjadi dokter sekarang.",
            "note": "Mixed Conditional klasik: sebab lampau (had studied) -> status masa kini (would be ... now).",
            "isCorrect": true
          },
          {
            "sentence": "If coastal levees were taller, the storm surge would not have inundated the port last winter.",
            "translation": "Seandainya tanggul pesisir itu lebih tinggi, gelombang badai tidak akan membanjiri pelabuhan musim dingin lalu.",
            "note": "Mixed Conditional (2+3): kondisi permanen sekarang (\"were taller\") -> akibat lampau (\"would not have inundated\").",
            "isCorrect": true
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Alternatif \"If\" Akademik (unless, provided that, as long as, in case, otherwise)",
        "explanation": "Mengulang \"If...\" lima kali dalam satu esai membuat variasi sintaksis terasa datar. Penulisan C1 memanfaatkan lima penghubung syarat yang lebih presisi: (1) \"unless\" (= if not -> ikuti klausa positif, jangan pakai negasi ganda!); (2) \"provided that / providing that\" (syarat ketat/formal: \"asalkan\"); (3) \"as long as\" (selama syarat terpenuhi); (4) \"in case\" (antisipasi sebelum sesuatu terjadi, berbeda arti dari \"if\"); dan (5) \"otherwise\" (transisi \"; otherwise,\" yang berarti \"jika tidak, maka...\").",
        "formula": "Unless + Klausa Positif (= if not) | Provided that / As long as + Syarat | In case + Antisipasi | ; otherwise, + Konsekuensi",
        "examples": [
          {
            "sentence": "Regional grids will remain vulnerable unless municipalities modernize backup transformers.",
            "translation": "Jaringan listrik regional akan tetap rentan kecuali pemerintah kota memodernisasi trafo cadangan.",
            "note": "\"unless + modernize\" (klausa positif) = \"if municipalities do not modernize\".",
            "isCorrect": true
          },
          {
            "sentence": "The scholarship covers full tuition provided that recipients maintain strong academic standing.",
            "translation": "Beasiswa tersebut menanggung penuh biaya kuliah asalkan penerima mempertahankan prestasi akademik yang kuat.",
            "note": "\"provided that\" menyatakan syarat formal yang ketat.",
            "isCorrect": true
          },
          {
            "sentence": "Cities must expand flood retention basins; otherwise, seasonal storms will disrupt commuter rail.",
            "translation": "Kota-kota harus memperluas kolam retensi banjir; jika tidak, badai musiman akan mengganggu kereta komuter.",
            "note": "\"; otherwise,\" menggantikan \"if they do not do so,\" dengan sangat ringkas.",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Carbon targets will not be met unless countries do not cut coal usage.",
          "correctSentence": "Carbon targets will not be met unless countries cut coal usage.",
          "linguisticReason": "\"Unless\" sudah mengandung makna negatif (\"if ... not\"), sehingga menambahkan \"do not\" menciptakan negasi ganda yang membalik arti kalimat."
        }
      },
      {
        "stepNumber": "04",
        "title": "Inversi Kondisional Formal Tanpa 'IF' (Should / Were / Had)",
        "explanation": "Dalam tulisan akademik dan kebijakan tingkat C1, kamu dapat menghilangkan kata 'If' dan memindahkan kata bantu ke awal kalimat (Conditional Inversion) untuk memberi nada formal dan ringkas. Ada tiga pola baku: (1) Tipe 1: 'Should + Subject + V1' (menggantikan 'If + S + should/V1'); (2) Tipe 2: 'Were + Subject + to-V1' atau 'Were + Subject + Adj/Noun' (menggantikan 'If + S + were to / were'); (3) Tipe 3: 'Had + Subject + V3' (menggantikan 'If + S + had + V3'). Untuk bentuk negatifnya, letakkan 'not' setelah subjek tanpa kontraksi ('Had the team not acted...', bukan 'Hadn't the team acted...').",
        "formula": "Tipe 1: Should + S + V1 | Tipe 2: Were + S + to-V1 | Tipe 3: Had + S + (not) + V3",
        "examples": [
          {
            "sentence": "Were the government to implement this policy, economic expansion would accelerate.",
            "translation": "Apabila pemerintah menerapkan kebijakan ini, ekspansi ekonomi akan melaju lebih cepat.",
            "note": "Inversi Second Conditional formal (menggantikan 'If the government were to implement this policy').",
            "isCorrect": true
          },
          {
            "sentence": "Had the clinical trials been conducted over a longer duration, the side effects would have been identified.",
            "translation": "Seandainya uji klinis dilaksanakan dalam durasi lebih lama, efek samping tersebut pasti sudah teridentifikasi.",
            "note": "Inversi Third Conditional formal tanpa 'If'.",
            "isCorrect": true
          },
          {
            "sentence": "Should any discrepancies arise during the audit, the committee will suspend disbursement.",
            "translation": "Apabila muncul ketidaksesuaian selama audit, komite akan menangguhkan pencairan dana.",
            "note": "Inversi First Conditional formal untuk dokumen kebijakan dan akademik.",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Menggunakan kontraksi 'Hadn't' atau 'Weren't' di awal inversi formal ('Hadn't they acted...' salah; wajib 'Had they not acted...')."
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penggunaan Second, Third, dan Mixed Conditionals yang tepat memperkaya kedalaman analisis sebab-akibat dan skenario kebijakan pada kriteria Grammatical Range and Accuracy di IELTS Writing Task 2 dan Speaking Part 3.",
      "toeflApplication": "TOEFL iBT 2026 (Academic Discussion dan Build a Sentence, skala 1.0-6.0) menguji keselarasan tense klausa pengandaian serta inversi kondisional tanpa 'if'.",
      "scoringImpact": "Memperkuat kemampuan menyampaikan hipotesis, evaluasi konsekuensi, dan argumen bernuansa."
    },
    "goldenRules": [
      "Pada Second Conditional formal, gunakan \"were\" untuk SEMUA subjek (termasuk I, He, She, It).",
      "Jangan pernah letakkan \"would\" di dalam anak kalimat \"If\" (If I would have known ❌ -> If I had known ✔)."
    ],
    "questions": [
      {
        "id": "q-m30-3",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "Which of the following inverted conditional structures correctly replaces \"If the government were to implement this policy\"?",
        "options": [
          "Was the government to implement this policy, economic expansion would accelerate.",
          "Should the government implemented this policy, economic expansion would accelerate.",
          "Were the government to implement this policy, economic expansion would accelerate.",
          "Had the government to implement this policy, economic expansion would accelerate."
        ],
        "correctAnswer": "Were the government to implement this policy, economic expansion would accelerate.",
        "explanation": "Inversi pada Conditional Type 2 dengan bentuk \"were to\" diubah menjadi: Were + Subject + to + Verb (Were the government to implement...).",
        "ruleReference": "Modul 42: Conditional Inversion with \"Were to\"",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-m30-2",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "Select the Mixed Conditional sentence (Past cause leading to a Present result):",
        "options": [
          "If the aviation engineer had detected the micro-fracture yesterday, the aircraft would not be grounded today.",
          "If the aviation engineer detected the micro-fracture today, the aircraft would be grounded tomorrow.",
          "If the aviation engineer had detected the micro-fracture yesterday, the aircraft would not have crashed.",
          "If the aviation engineer will detect the micro-fracture, the aircraft will be repaired."
        ],
        "correctAnswer": "If the aviation engineer had detected the micro-fracture yesterday, the aircraft would not be grounded today.",
        "explanation": "Mixed Conditional (Type 3 + Type 2): If clause menggunakan Past Perfect (had detected) untuk kondisi masa lampau, sedangkan Main clause menggunakan would + bare infinitive (would not be) untuk akibat di masa kini.",
        "ruleReference": "Modul 42: Mixed Conditionals (Past Cause -> Present Effect)",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-m30-1",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "If the epidemiological team _____ the anomaly earlier, the contagion would have been contained.",
        "options": [
          "detected",
          "had detected",
          "has detected",
          "would detect"
        ],
        "correctAnswer": "had detected",
        "explanation": "Induk kalimat menggunakan \"would have been contained\" (Third Conditional), sehingga klausa if membutuhkan Past Perfect \"had detected\".",
        "ruleReference": "Modul 42: Third Conditional",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-m30-2b",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "If the researchers had secured additional funding, they _____ the scope of the clinical trial.",
        "options": [
          "will expand",
          "would expand",
          "expanded",
          "would have expanded"
        ],
        "correctAnswer": "would have expanded",
        "explanation": "Third Conditional (Type 3) mengekspresikan situasi hipotetis di masa LAMPAU yang tidak terjadi. Struktur: If + Past Perfect (had secured), Main Clause = would have + V3 (would have expanded).",
        "ruleReference": "Modul 42: Third Conditional - Unreal Past Hypothesis",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-m30-3b",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "Select the MIXED CONDITIONAL that correctly expresses an unreal past cause with a present consequence:",
        "options": [
          "If I studied medicine, I would become a doctor.",
          "If I study harder, I will pass the IELTS exam.",
          "If I had studied medicine, I would have become a doctor then.",
          "If I had studied medicine, I would be a doctor now."
        ],
        "correctAnswer": "If I had studied medicine, I would be a doctor now.",
        "explanation": "Mixed Conditional (Type 3+2): If-clause menggunakan Past Perfect (had studied) untuk kondisi masa lalu yang tidak terjadi, Main Clause menggunakan \"would + base verb\" (would be) untuk konsekuensi masa kini.",
        "ruleReference": "Modul 42: Mixed Conditional Type 3+2",
        "errorTag": "VERB-PATTERN"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m30-2",
        "flawedSentence": "Hadn't the engineers spotted the pressure drop, the pipeline would have ruptured.",
        "flawLocation": "Hadn't the engineers",
        "correctedSentence": "Had the engineers not spotted the pressure drop, the pipeline would have ruptured.",
        "linguisticExplanation": "Dalam Conditional Inversion formal negatif, kontraksi \"Hadn't\" tidak digunakan di depan subjek; pisahkan menjadi \"Had + Subject + not + V3\".",
        "acceptedVariations": [
          "If the engineers had not spotted the pressure drop, the pipeline would have ruptured."
        ],
        "acceptedFixes": [
          "Had the engineers not spotted the pressure drop, the pipeline would have ruptured",
          "If the engineers had not spotted the pressure drop, the pipeline would have ruptured"
        ],
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "ec-m30-1",
        "flawedSentence": "If the administration would have allocated more funds, the research would be completed.",
        "flawLocation": "would have allocated",
        "correctedSentence": "If the administration had allocated more funds, the research would be completed.",
        "linguisticExplanation": "Klausa \"If\" tidak boleh mengandung modal \"would have\". Gunakan Past Perfect \"had allocated\".",
        "errorTag": "VERB-PATTERN",
        "acceptedFixes": [
          "If the administration had allocated more funds, the research would be completed"
        ]
      },
      {
        "id": "ec-m30-2",
        "flawedSentence": "Urban air quality will not improve unless cities do not curb diesel truck traffic.",
        "flawLocation": "unless cities do not curb",
        "correctedSentence": "Urban air quality will not improve unless cities curb diesel truck traffic.",
        "linguisticExplanation": "\"Unless\" sudah bermakna \"if ... not\", sehingga klausa setelahnya wajib berbentuk positif (\"unless cities curb...\").",
        "acceptedVariations": [
          "Urban air quality will not improve if cities do not curb diesel truck traffic."
        ],
        "acceptedFixes": [
          "Urban air quality will not improve unless cities curb diesel truck traffic",
          "Urban air quality will not improve if cities do not curb diesel truck traffic"
        ],
        "errorTag": "VERB-PATTERN"
      }
    ]
  },
  {
    "id": "modul-32-relative-clauses",
    "stageNumber": 5,
    "stageName": "Fase 5: Advanced & Academic Mastery (CEFR C1)",
    "categoryKey": "Complex Structures",
    "moduleNumber": 43,
    "title": "Non-Defining Relative Clauses, 'Whom' & Reduced Relative Clauses",
    "subtitle": "Apitan koma & sentential \"which\", pronomina formal \"whom\" & pied-piping (\"several of whom\", \"in which\"), reduksi partisipel V-ing/V3, dan pencegahan ambiguitas modifier",
    "levelBadge": "Fase 5 (C1) · Modul 43",
    "estimatedMinutes": 30,
    "usedInExams": [
      "IELTS Writing T1-T2",
      "IELTS Reading",
      "TOEFL 2026 Build a Sentence"
    ],
    "prerequisite": "Modul 42 (Advanced Conditionals: Third, Mixed & Hypothetical Nuance)",
    "contentRevision": 2,
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat C1 memakai Relative Clauses: satu Non-Defining dengan koma + 'which/who' (tanpa 'that'), satu dengan bentuk formal 'preposition + whom/which', dan satu reduced relative clause (participle).",
      "exampleStarter": "The regional rail line, which opened in 2023, serves forty thousand passengers daily. The panel invited six engineers, several of whom had designed coastal bridges. The guidelines published last month clarify local zoning rules.",
      "rubricChecks": [
        "Non-Defining Relative Clause diapit koma dan TIDAK memakai 'that' setelah koma.",
        "Setelah preposisi pada klausa relatif formal ('to whom', 'several of whom', 'in which'), memakai 'whom' untuk orang dan 'which' untuk benda.",
        "Tidak ada pronoun ganda yang tersisa di dalam relative clause ('which the committee reviewed', bukan 'which the committee reviewed it')."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Di Fase 3 (B1 Modul 30), kamu sudah menguasai Defining Relative Clauses tanpa koma untuk identitas dasar. Kini di level C1, kamu akan menguasai empat perangkat Relative Clauses tingkat lanjut yang menjadi penanda kuat tulisan akademik dan pemahaman bacaan ilmiah.\n\nModul ini fokus pada: Non-Defining Relative Clauses berapit koma (termasuk Sentential \"which\" yang merujuk seluruh klausa), bentuk formal \"whom\" dan Pied-Piping (\"in which\", \"to whom\", \"several of whom\"), Reduced Relative Clauses (V-ing aktif & V3 pasif), serta cara menghindari ambiguitas modifier pada kalimat panjang.",
    "coreConceptSummary": "Non-Defining Relative Clauses menambahkan keterangan ekstra pada entitas yang sudah jelas, wajib diapit sepasang koma, dan DILARANG memakai \"that\". Gunakan pula Sentential \"which\" (\", which + Singular Verb\") untuk mengomentari keseluruhan gagasan klausa sebelumnya (\"Ridership doubled, which reduced peak emissions\").\n\nPada register formal C1, gunakan \"whom\" setelah preposisi untuk orang (\"to whom\", \"several of whom\") dan \"which\" untuk benda (\"in which\", \"most of which\") agar bebas dari Comma Splice. Padatkan klausa relatif subjek menjadi Reduced Relative Clauses (V-ing untuk aktif, V3 untuk pasif), serta letakkan klausa relatif tepat di belakang kata benda yang dimodifikasinya agar tidak menimbulkan ambiguitas modifier.",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Non-Defining Relative Clauses (Apitan Koma, Larangan \"That\" & Sentential \"Which\")",
        "explanation": "Berbeda dari Defining Relative Clause (Modul 30) yang menyatu tanpa koma, Non-Defining Relative Clause menyisipkan informasi tambahan pada entitas yang sudah spesifik (nama diri, institusi, atau konsep yang telah jelas). Dua aturan mutlak berlaku: (1) apit dengan sepasang koma, dan (2) DILARANG menggunakan \"that\" setelah koma (wajib \"who\" atau \"which\"). Selain itu, di level C1 kuasai Sentential \"which\": koma + \"which\" + kata kerja tunggal di akhir kalimat untuk merujuk pada SELURUH peristiwa di klausa sebelumnya (\"The city abolished peak-hour tolls, which surprised transit analysts\").",
        "formula": "Head Noun, + [who / which + Clause], + Main Verb (NO \"that\"!) | [Clause lengkap], which + Singular Verb (Sentential which)",
        "examples": [
          {
            "sentence": "The James Webb Space Telescope, which was launched in December 2021, has captured unprecedented cosmological imagery.",
            "translation": "Teleskop Luar Angkasa James Webb, yang diluncurkan pada Desember 2021, telah menangkap citra kosmologis yang belum pernah ada sebelumnya.",
            "note": "Identitas teleskop sudah tunggal dan spesifik -> apit dengan dua koma dan gunakan 'which'.",
            "isCorrect": true
          },
          {
            "sentence": "Oxford University, which was founded in the eleventh century, is renowned for academic rigor.",
            "translation": "Universitas Oxford, yang didirikan pada abad kesebelas, terkenal akan ketelitian akademiknya.",
            "note": "Non-Defining clause memakai 'which', bukan 'that'.",
            "isCorrect": true
          },
          {
            "sentence": "Several municipalities digitized permit applications, which cut processing times by half.",
            "translation": "Beberapa pemerintah kota mendigitalkan pengajuan izin, yang memangkas waktu pemrosesan hingga separuhnya.",
            "note": "Sentential \"which\" merujuk pada seluruh tindakan mendigitalkan izin (diikuti verba tunggal \"cut\" / \"cuts\").",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The clinical trial, that began last March, yielded remarkable therapeutic results.",
          "correctSentence": "The clinical trial, which began last March, yielded remarkable therapeutic results.",
          "linguisticReason": "Dalam Non-Defining Relative Clause yang diapit tanda koma, 'that' tidak pernah diizinkan; gunakan 'which' untuk benda/peristiwa."
        }
      },
      {
        "stepNumber": "02",
        "title": "Pronominal Formal: 'Whose', 'Preposition + Whom/Which' & Pola 'Several of Whom'",
        "explanation": "Pada register akademik C1, kuasai tiga fitur presisi: (1) gunakan 'whose' untuk kepemilikan baik pada manusia maupun benda ('a theory whose implications...'); (2) tarik preposisi ke depan kata ganti (Pied-Piping) menjadi 'in which', 'by which', atau 'to whom' (wajib 'whom' untuk orang setelah preposisi, bukan 'who' atau 'that'); dan (3) gunakan pola kuantitas 'several/many/most + of + whom/which' setelah koma untuk menyambung detail statistik kelompok secara sah tanpa Comma Splice.",
        "formula": "whose + Noun | Preposition + whom (orang) / which (benda) | Quantifier + of + whom / which",
        "examples": [
          {
            "sentence": "The theoretical framework in which the researchers operated required substantial revision.",
            "translation": "Kerangka teoretis yang di dalamnya para peneliti beroperasi memerlukan revisi substansial.",
            "note": "Pied-Piping formal: 'in which' menggantikan 'which ... operated in'.",
            "isCorrect": true
          },
          {
            "sentence": "The delegates, several of whom had traveled from Southeast Asia, endorsed the joint agreement.",
            "translation": "Para delegasi, beberapa di antaranya telah menempuh perjalanan dari Asia Tenggara, mendukung kesepakatan bersama tersebut.",
            "note": "Setelah preposisi 'of' untuk merujuk orang, wajib memakai 'whom' (bukan 'several of them' yang memicu comma splice).",
            "isCorrect": true
          },
          {
            "sentence": "The patient whose clinical telemetry appeared abnormal was admitted immediately.",
            "translation": "Pasien yang telemetri klinisnya tampak abnormal segera dirawat.",
            "note": "'whose' menunjukkan relasi kepemilikan antara pasien dan telemetrinya.",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Menulis koma + 'several of them' atau 'most of them' untuk menggabungkan dua klausa ('The cities, most of them face flooding' adalah comma splice; ganti 'them' menjadi 'which')."
      },
      {
        "stepNumber": "03",
        "title": "Reduced Relative Clauses (Reduksi Partisipel V-ing Aktif & V3 Pasif)",
        "explanation": "Untuk memadatkan kalimat akademik tanpa kehilangan kejelasan, kamu dapat mereduksi Relative Clause yang relative pronoun-nya bertindak sebagai SUBJEK. Aturannya sangat sistematis: (1) jika klausa aslinya bermakna AKTIF ('who/which + verb aktif'), hapus relative pronoun (dan 'be' jika ada) lalu ubah verba menjadi Present Participle (V-ing); (2) jika klausa aslinya bermakna PASIF ('who/which + be + V3'), hapus relative pronoun beserta 'be' sehingga tersisa Past Participle (V3). Teknik ini menjadi pembeda kuat sintaksis C1 dalam IELTS Writing dan TOEFL iBT.",
        "formula": "Aktif: [who/which + V] -> V-ing | Pasif: [who/which + be + V3] -> V3",
        "examples": [
          {
            "sentence": "The chemicals synthesized in the laboratory exhibited remarkable thermal stability.",
            "translation": "Bahan kimia yang disintesis di laboratorium tersebut menunjukkan stabilitas termal yang luar biasa.",
            "note": "Reduced Passive Relative Clause: bentuk lengkapnya 'The chemicals which were synthesized in the laboratory...'.",
            "isCorrect": true
          },
          {
            "sentence": "Researchers investigating urban air quality deployed sensors across twelve districts.",
            "translation": "Para peneliti yang menyelidiki kualitas udara perkotaan memasang sensor di dua belas distrik.",
            "note": "Reduced Active Relative Clause: bentuk lengkapnya 'Researchers who are investigating / who investigate...'.",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Memilih V-ing untuk makna pasif atau V3 untuk makna aktif ('The chemicals synthesizing in the laboratory...' salah karena bahan kimia disintesis, bukan menyintesis sendiri)."
      },
      {
        "stepNumber": "04",
        "title": "Menghindari Ambiguitas Modifier & Pronoun Ganda pada Kalimat Panjang",
        "explanation": "Pada kalimat akademik yang panjang, memisahkan relative clause terlalu jauh dari kata benda yang dijelaskannya (Misplaced Relative Clause) langsung menciptakan ambiguitas makna (\"The director presented a budget to the council that was outdated\" -> apakah dewannya atau anggarannya yang usang?). Letakkan relative clause tepat menempel di belakang kata benda targetnya (\"presented an outdated budget to the council\" atau \"presented to the council a budget that was outdated\"). Pastikan pula tidak ada sisa pronoun duplikat di dalam Non-Defining Clause (\"which the professor reviewed thoroughly\", bukan \"reviewed it\").",
        "formula": "Prinsip Kedekatan: [Target Noun] + [Relative Clause] (Tempel Langsung!) | DILARANG mengulang objek (\"reviewed IT\" ❌)",
        "examples": [
          {
            "sentence": "The agency released a coastal map that highlights flood-prone zones to regional mayors.",
            "translation": "Lembaga tersebut merilis peta pesisir yang menyoroti zona rawan banjir kepada para wali kota regional.",
            "note": "Relative clause \"that highlights...\" menempel tepat di belakang \"a coastal map\" tanpa ambigu.",
            "isCorrect": true
          },
          {
            "sentence": "The research paper, which the professor reviewed thoroughly, was accepted for publication.",
            "translation": "Makalah penelitian tersebut, yang ditinjau profesor secara menyeluruh, diterima untuk publikasi.",
            "note": "Non-Defining Clause bersih tanpa pronoun objek ganda \"it\".",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The research paper, which the professor reviewed it thoroughly, was accepted for publication.",
          "correctSentence": "The research paper, which the professor reviewed thoroughly, was accepted for publication.",
          "linguisticReason": "Relative pronoun 'which' sudah mengisi posisi objek dari kata kerja 'reviewed'; menambahkan 'it' menciptakan objek ganda yang merusak tata bahasa."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Ketepatan Defining vs Non-Defining Relative Clauses, koma, pengurangan klausa (reduced relative clauses), serta penggunaan formal 'preposition + whom/which' dinilai pada kriteria Grammatical Range and Accuracy di IELTS Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Academic Discussion, skala 1.0-6.0) secara rutin menguji larangan 'that' setelah koma, 'whose', dan 'preposition + whom/which'.",
      "scoringImpact": "Membantu menggabungkan informasi padat ke dalam satu kalimat kompleks secara rapi tanpa mengulang subjek."
    },
    "goldenRules": [
      "Jangan pernah gunakan \"that\" tepat setelah tanda koma pada relative clause.",
      "Gunakan \"whose\" untuk kepemilikan orang maupun benda (a theory whose implications...).",
      "Setelah preposisi formal pada relative clause (to, for, with, several of), gunakan 'whom' untuk orang dan 'which' untuk benda."
    ],
    "questions": [
      {
        "id": "q-m32-3",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "Select the sentence featuring a reduced relative clause (participial reduction):",
        "options": [
          "The chemicals synthesized in the laboratory exhibited remarkable thermal stability.",
          "The chemicals having synthesized in the laboratory exhibited remarkable thermal stability.",
          "The chemicals that being synthesized in the laboratory exhibited remarkable thermal stability.",
          "The chemicals which were synthesized in the laboratory exhibited remarkable thermal stability."
        ],
        "correctAnswer": "The chemicals synthesized in the laboratory exhibited remarkable thermal stability.",
        "explanation": "Klausa \"which were synthesized in the laboratory\" dapat direduksi dengan menghapus relative pronoun which dan be-verb were, menyisakan past participle phrase: The chemicals synthesized in the laboratory....",
        "ruleReference": "Modul 43: Reduced Relative Clauses (Participle Reduction)",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-m32-2",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "Identify the Non-Defining (Non-Restrictive) Relative Clause with flawless comma placement:",
        "options": [
          "The James Webb Space Telescope that was launched in December 2021 has captured unprecedented cosmological imagery.",
          "The James Webb Space Telescope which was launched in December 2021 has captured unprecedented cosmological imagery.",
          "The James Webb Space Telescope, that was launched in December 2021, has captured unprecedented cosmological imagery.",
          "The James Webb Space Telescope, which was launched in December 2021, has captured unprecedented cosmological imagery."
        ],
        "correctAnswer": "The James Webb Space Telescope, which was launched in December 2021, has captured unprecedented cosmological imagery.",
        "explanation": "Non-defining relative clause (memberikan informasi tambahan tentang benda yang sudah spesifik) wajib diapit oleh dua tanda koma dan menggunakan which (TIDAK BOLEH menggunakan that).",
        "ruleReference": "Modul 43: Non-Defining Relative Clauses and Punctuation",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-m32-1",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "The James Webb Space Telescope, _____ was launched in 2021, has revolutionized deep-space astrophysics.",
        "options": [
          "that",
          "which",
          "whose",
          "who"
        ],
        "correctAnswer": "which",
        "explanation": "Klausa ini adalah Non-Defining Relative Clause yang diapit koma, sehingga wajib menggunakan \"which\" (bukan \"that\").",
        "ruleReference": "Modul 43: Non-Defining Relative Clauses",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-m32-2b",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "The conference panel interviewed twelve coastal engineers, several of _____ had designed tidal barriers.",
        "options": [
          "them",
          "who",
          "whom",
          "which"
        ],
        "correctAnswer": "whom",
        "explanation": "Setelah preposisi \"of\" untuk merujuk manusia (\"twelve coastal engineers\") dalam Non-Defining Clause, wajib memakai \"whom\" (bukan \"them\" yang memicu comma splice dan bukan \"who\").",
        "ruleReference": "Modul 43: Formal Preposition + Whom (Several of Whom)",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-m32-3b",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "Choose the sentence that correctly uses a Sentential Relative Clause to comment on the entire preceding clause:",
        "options": [
          "The port automated container customs, that reduced vessel waiting times.",
          "The port automated container customs, what reduced vessel waiting times.",
          "The port automated container customs, which reduced vessel waiting times.",
          "The port automated container customs, it reduced vessel waiting times."
        ],
        "correctAnswer": "The port automated container customs, which reduced vessel waiting times.",
        "explanation": "Sentential Relative Clause wajib menggunakan koma + \"which\" (bukan \"that\", \"what\", atau comma splice \"it\") untuk merujuk ke seluruh peristiwa pada klausa sebelumnya.",
        "ruleReference": "Modul 43: Sentential Relative Clause (, which...)",
        "errorTag": "CLAUSE-ORDER"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m32-2",
        "flawedSentence": "The report examined ten river cities, most of them experience seasonal flooding.",
        "flawLocation": "most of them",
        "correctedSentence": "The report examined ten river cities, most of which experience seasonal flooding.",
        "linguisticExplanation": "Memakai \", most of them\" di antara dua klausa menciptakan Comma Splice. Untuk benda/kota (\"ten river cities\") setelah preposisi \"of\", gunakan relative pronoun \"which\" (\"most of which\").",
        "acceptedVariations": [
          "The report examined ten river cities; most of them experience seasonal flooding."
        ],
        "acceptedFixes": [
          "The report examined ten river cities, most of which experience seasonal flooding",
          "The report examined ten river cities; most of them experience seasonal flooding"
        ],
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "ec-m32-1",
        "flawedSentence": "The clinical trial, that began last March, yielded remarkable therapeutic results.",
        "flawLocation": "that began",
        "correctedSentence": "The clinical trial, which began last March, yielded remarkable therapeutic results.",
        "linguisticExplanation": "Dilarang menggunakan relative pronoun \"that\" dalam klausa non-defining yang diapit tanda koma. Gunakan \"which\".",
        "errorTag": "CLAUSE-ORDER",
        "acceptedFixes": [
          "The clinical trial, which began last March, yielded remarkable therapeutic results"
        ]
      },
      {
        "id": "ec-m32-2",
        "flawedSentence": "The research paper, which the professor reviewed it thoroughly, was accepted for publication.",
        "flawLocation": "reviewed it",
        "correctedSentence": "The research paper, which the professor reviewed thoroughly, was accepted for publication.",
        "linguisticExplanation": "Setelah relative pronoun \"which\", tidak boleh ada pronoun duplikat (\"it\"). \"Which\" sudah berfungsi sebagai objek dari \"reviewed\", sehingga \"it\" harus dihilangkan.",
        "errorTag": "CLAUSE-ORDER",
        "acceptedFixes": [
          "The research paper, which the professor reviewed thoroughly, was accepted for publication"
        ]
      }
    ]
  },
  {
    "id": "modul-33-noun-clauses-embedded-questions",
    "stageNumber": 5,
    "stageName": "Fase 5: Advanced & Academic Mastery (CEFR C1)",
    "categoryKey": "Complex Structures",
    "moduleNumber": 44,
    "title": "Noun Clauses & Embedded Questions (S + V Order)",
    "subtitle": "Klausa yang bertindak sebagai nomina dan susunan kata pernyataan dalam pertanyaan terselip",
    "levelBadge": "Fase 5 (C1) · Modul 44",
    "estimatedMinutes": 25,
    "usedInExams": [
      "TOEFL 2026 Build a Sentence",
      "TOEFL 2026 Write an Email",
      "IELTS Writing T2"
    ],
    "prerequisite": "Modul 43 (Non-Defining Relative Clauses, 'Whom' & Reduced Relative Clauses)",
    "contentRevision": 2,
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat C1 yang memuat satu Noun Clause sebagai subjek/pelengkap ('That... / The key issue is that...') dan dua Embedded Questions dengan urutan pernyataan ('Could you explain why...', 'The study examines how...').",
      "exampleStarter": "The main concern is that rural clinics still lack reliable power. Could you clarify where the committee plans to hold the briefing? The report examines how urban green corridors reduce street heat.",
      "rubricChecks": [
        "Di dalam Embedded Question, urutan kata SELALU Subjek + Kata Kerja tanpa inversi tanya ('where the students submitted', bukan 'where did the students submit').",
        "Tidak menyisipkan kata kerja bantu 'do/does/did' pada embedded question positif ('what caused the delay', bukan 'what did cause').",
        "Klausa kata benda diawali penghubung yang jelas (that, whether, what, how, why) dan menyatu dengan induk kalimat."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Dalam bahasa Inggris C1, sebuah anak kalimat utuh yang memiliki Subjek dan Kata Kerja sendiri dapat 'dibungkus' menjadi satu satuan Kata Benda raksasa yang disebut Noun Clause. Ia bisa menempati posisi Subjek ('That the trial succeeded...'), Objek ('explained that...'), atau Pelengkap Subjek ('The primary concern is that...').\n\nDi modul ini, kamu akan menguasai tiga posisi sintaksis Noun Clauses, menuntaskan aturan wajib urutan pernyataan (S + V tanpa inversi dan tanpa do/does/did) pada Embedded Questions ('Could you clarify what the expenditure will be?'), membedakan 'what' vs 'that', serta menerapkan klausa '-ever' (whoever, whatever, whichever) dengan kesesuaian kata kerja tunggal.",
    "coreConceptSummary": "Noun Clauses diawali oleh 'that', 'whether/if', atau kata tanya (what, why, where, how, who) dan berfungsi persis seperti kata benda: dapat menjadi Subject, Direct Object, Object of Preposition, maupun Subject Complement ('The primary concern is that the sample may have been contaminated').\n\nKaidah emas Embedded Questions (pertanyaan yang disisipkan ke dalam pernyataan atau pertanyaan sopan): urutan kata di dalam klausa sisipan WAJIB berbentuk PERNYATAAN (Wh-word / whether + Subject + Verb), DILARANG menginversi kata bantu ke depan subjek dan DILARANG memasukkan do/does/did ('The survey asks how respondents evaluate...', BUKAN 'how do respondents evaluate'; 'what caused the failure', BUKAN 'what did cause'). Bedakan 'what' (= the thing that) dari 'that' (penghubung fakta utuh), dan ingat bahwa Noun Clause yang berperan sebagai Subjek selalu diikuti kata kerja TUNGGAL.",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Arsitektur Noun Clauses sebagai Subject, Direct Object & Subject Complement",
        "explanation": "Noun Clause adalah dependent clause yang mengisi slot kata benda dalam kalimat utama. Ada tiga posisi paling produktif dalam tulisan akademik IELTS dan TOEFL iBT: (1) sebagai Subject Complement setelah Linking Verb 'be' ('The primary concern is that the preliminary sample may have been contaminated'); (2) sebagai Direct Object setelah verba pelaporan/analisis ('The lead researcher explained that the new protocols had improved accuracy'); dan (3) sebagai Subject di awal kalimat ('That urban temperatures are rising is well documented' atau variasi formal dengan dummy 'It': 'It is well documented that...').",
        "formula": "Subject: [That/What + S + V] + V Tunggal | Object: S + V + [that/wh- + S + V] | Subject Complement: S + BE + [that/wh- + S + V]",
        "examples": [
          {
            "sentence": "The primary concern is that the preliminary sample may have been contaminated.",
            "translation": "Kekhawatiran utamanya adalah bahwa sampel awal tersebut mungkin telah terkontaminasi.",
            "note": "Noun Clause ('that the preliminary sample...') bertindak sebagai Subject Complement setelah 'is'.",
            "isCorrect": true
          },
          {
            "sentence": "The lead researcher explained that the new laboratory protocols had significantly improved data accuracy.",
            "translation": "Peneliti utama menjelaskan bahwa protokol laboratorium baru tersebut telah meningkatkan akurasi data secara signifikan.",
            "note": "Noun Clause dengan that-complementizer sebagai Direct Object dari 'explained'.",
            "isCorrect": true
          },
          {
            "sentence": "What the longitudinal study revealed challenged decades of conventional economic assumptions.",
            "translation": "Apa yang diungkap oleh studi longitudinal tersebut menantang asumsi ekonomi konvensional selama puluhan tahun.",
            "note": "Noun Clause sebagai Subject kalimat (predikat utama = 'challenged').",
            "isCorrect": true
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Embedded Questions: Urutan Wajib S + V (Tanpa Inversi & Tanpa Do/Does/Did)",
        "explanation": "Ketika pertanyaan langsung ('Where did the team discover the fossils?') disisipkan ke dalam kalimat pengantar pernyataan ('The archaeologist reported...') atau pertanyaan sopan ('Could you please clarify...?'), statusnya berubah menjadi Embedded Question (sebuah Noun Clause). Aturannya mutlak: (1) urutan kata di dalam klausa sisipan KEMBALI ke susunan pernyataan biasa [Wh-word / whether + Subject + Verb], BUKAN urutan pertanyaan terinversi; (2) HAPUS kata bantu pertanyaan 'do / does / did' lalu sesuaikan bentuk kata kerjanya langsung ('what did cause' -> 'what caused'; 'how do respondents evaluate' -> 'how respondents evaluate'); dan (3) perhatikan tanda baca akhir sesuai induk kalimatnya (titik untuk pernyataan, tanda tanya untuk 'Could you clarify...?').",
        "formula": "Induk Kalimat + [Wh-word / whether / if] + SUBJECT + VERB (TANPA inversi, TANPA do/does/did)",
        "examples": [
          {
            "sentence": "Could you please clarify what the total projected expenditure will be?",
            "translation": "Dapatkah Anda menjelaskan berapa total proyeksi pengeluaran nantinya?",
            "note": "Subjek ('the total projected expenditure') mendahului kata kerja ('will be'), bukan 'what will be the expenditure'.",
            "isCorrect": true
          },
          {
            "sentence": "The committee inquired why the clinical trial had been completed ahead of schedule.",
            "translation": "Komite menanyakan mengapa uji klinis tersebut telah diselesaikan lebih cepat dari jadwal.",
            "note": "Urutan pernyataan normal setelah 'why': Subject ('the clinical trial') + Verb ('had been completed').",
            "isCorrect": true
          },
          {
            "sentence": "The archaeologist reported where the expedition team discovered the fossil remains.",
            "translation": "Arkeolog tersebut melaporkan di mana tim ekspedisi menemukan sisa-sisa fosil tersebut.",
            "note": "Dari pertanyaan langsung 'Where did the expedition team discover...?': hapus 'did' dan ubah 'discover' menjadi 'discovered'.",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The survey asks how do respondents evaluate efficiency, and investigators could not determine what did cause the failure.",
          "correctSentence": "The survey asks how respondents evaluate efficiency, and investigators could not determine what caused the failure.",
          "linguisticReason": "Dalam embedded question, operator pertanyaan 'do/does/did' wajib dihilangkan dan susunan kata kembali ke urutan pernyataan S + V ('how respondents evaluate', 'what caused')."
        }
      },
      {
        "stepNumber": "03",
        "title": "Membedakan 'What' vs 'That' & Aturan Penanggalan 'That'",
        "explanation": "Salah satu kesalahan halus pada level C1 adalah menukar 'what' dengan 'that'. Gunakan 'that' (complementizer) ketika klausa di belakangnya SUDAH LENGKAP unsur Subjek dan Objeknya ('The report confirmed that emissions declined'). Gunakan 'what' (bermakna 'the thing(s) that' = hal yang) ketika di dalam klausa tersebut ada unsur Subjek atau Objek yang belum disebut karena diwakili oleh 'what' ('The report confirmed what analysts had predicted' -> predicted [what]). Sementara itu, kata 'that' boleh dihilangkan saat mengawali Noun Clause Objek dalam gaya standar ('They confirmed [that] the sample was pure'), tetapi TIDAK PERNAH boleh dihilangkan saat mengawali Noun Clause di posisi SUBJEK ('That the trial succeeded surprised everyone', bukan 'The trial succeeded surprised everyone').",
        "formula": "THAT + [Klausa Lengkap] | WHAT (= the thing that) + [Klausa dengan 1 slot S/O kosong] | Posisi Subjek: 'That' WAJIB ditulis",
        "examples": [
          {
            "sentence": "The audit confirmed that the regional branch had followed every procurement guideline.",
            "translation": "Audit tersebut mengonfirmasi bahwa cabang regional telah mematuhi setiap pedoman pengadaan.",
            "note": "Klausa 'the regional branch had followed every procurement guideline' sudah lengkap -> pakai 'that' (bukan 'what').",
            "isCorrect": true
          },
          {
            "sentence": "The audit confirmed what independent observers had suspected for months.",
            "translation": "Audit tersebut mengonfirmasi apa yang telah dicurigai pengamat independen selama berbulan-bulan.",
            "note": "'suspected' kehilangan objeknya karena diwakili oleh 'what' (= the thing that).",
            "isCorrect": true
          },
          {
            "sentence": "That the renewable subsidy lowered electricity bills is now supported by empirical data.",
            "translation": "Bahwa subsidi energi terbarukan menurunkan tagihan listrik kini didukung oleh data empiris.",
            "note": "Pada posisi Subject di awal kalimat, kata 'That' wajib dipertahankan agar pembaca mengenali batas subjek klausa.",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Menulis 'whether' vs 'if' di posisi Subjek atau setelah Preposisi: gunakan 'whether' (bukan 'if') di awal kalimat ('Whether the policy succeeds depends on enforcement') dan tepat setelah preposisi ('depends on whether...')."
      },
      {
        "stepNumber": "04",
        "title": "Klausa '-ever' (Whoever, Whatever, Whichever) & Kesesuaian Kata Kerja Tunggal",
        "explanation": "Kata hubung '-ever' (whoever = siapa pun yang, whatever = apa pun yang, whichever = mana pun yang) membentuk Noun Clause yang ringkas dan tegas untuk aturan kebijakan, definisi, serta argumen umum. Ingat dua kaidah pentingnya: (1) tentukan 'whoever' (posisi Subjek di dalam klausa) vs 'whomever' (posisi Objek formal di dalam klausa); dan (2) ketika sebuah Noun Clause (baik berawalan 'That', 'What', 'Whether', maupun 'Whatever/Whoever') berperan sebagai Subjek kalimat utama, kata kerja utamanya selalu TUNGGAL ('Whatever the committee decides affects every campus').",
        "formula": "[Whoever / Whatever / Whichever + Clause] (Subjek) + VERB TUNGGAL",
        "examples": [
          {
            "sentence": "Whoever submits the most rigorous methodology will receive the multi-year research grant.",
            "translation": "Siapa pun yang menyerahkan metodologi paling ketat akan menerima hibah riset multitahun tersebut.",
            "note": "'Whoever' menjadi subjek dari 'submits', dan seluruh klausa 'Whoever ... methodology' menjadi subjek kalimat utama.",
            "isCorrect": true
          },
          {
            "sentence": "Whatever the regulatory board decides carries long-term implications for emerging startups.",
            "translation": "Apa pun yang diputuskan dewan regulator membawa implikasi jangka panjang bagi perusahaan rintisan baru.",
            "note": "Noun Clause subjek ('Whatever the regulatory board decides') selalu berpasangan dengan verb tunggal ('carries').",
            "isCorrect": true
          },
          {
            "sentence": "Participants may adopt whichever statistical framework best suits their dataset.",
            "translation": "Peserta boleh mengadopsi kerangka statistik mana pun yang paling sesuai dengan kumpulan data mereka.",
            "note": "'whichever + Noun' dipakai ketika pilihan berasal dari daftar terbatas yang sudah diketahui.",
            "isCorrect": true
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penggunaan Noun Clauses ('It is clear that...', 'The report examines how...') memperluas variasi klausa bertingkat pada kriteria Grammatical Range and Accuracy di IELTS Writing dan Speaking.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Write an Email, skala 1.0-6.0) sangat sering menguji urutan Subjek + Kata Kerja pada embedded questions tanpa inversi.",
      "scoringImpact": "Menghilangkan kesalahan urutan kata paling umum ketika menyisipkan pertanyaan ke dalam kalimat formal."
    },
    "goldenRules": [
      "Dalam embedded question, urutan kata SELALU Subjek sebelum Kata Kerja (S + V).",
      "Jangan gunakan auxiliary operator do, does, did di dalam embedded question (I wonder where he goes, bukan where does he go)."
    ],
    "questions": [
      {
        "id": "q-m33-3",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "Identify the sentence containing a Noun Clause acting as a Subject Complement:",
        "options": [
          "That the preliminary sample was contaminated concerned the lead investigator.",
          "The investigator analyzed the sample that was contaminated.",
          "The primary concern is that the preliminary sample may have been contaminated.",
          "The investigator wondered whether the preliminary sample was contaminated."
        ],
        "correctAnswer": "The primary concern is that the preliminary sample may have been contaminated.",
        "explanation": "Klausa \"that the preliminary sample may have been contaminated\" terletak setelah linking verb is dan berfungsi menjelaskan identitas dari subjek \"The primary concern\", sehingga berkedudukan sebagai Subject Complement Noun Clause.",
        "ruleReference": "Modul 44: Noun Clause Syntactic Functions",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-m33-2",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "Choose the sentence with a grammatically correct embedded question in formal inquiry:",
        "options": [
          "Could you please clarify how much will be the total projected expenditure?",
          "Could you please clarify what will the total projected expenditure be?",
          "Could you please clarify what is the total projected expenditure?",
          "Could you please clarify what the total projected expenditure will be?"
        ],
        "correctAnswer": "Could you please clarify what the total projected expenditure will be?",
        "explanation": "Dalam Embedded Question (pertanyaan terselubung setelah frasa pembuka), susunan kata kembali ke format kalimat deklaratif: Question Word + Subject + Verb (what the expenditure will be ✔️, BUKAN format tanya what will the expenditure be ❌).",
        "ruleReference": "Modul 44: Embedded Question Word Order",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-m33-1",
        "category": "Complex Structures",
        "difficulty": "Dasar",
        "question": "The committee inquired _____ the clinical trial had been completed ahead of schedule.",
        "options": [
          "why",
          "how did",
          "that why",
          "why did"
        ],
        "correctAnswer": "why",
        "explanation": "Setelah kata tanya \"why\", kalimat terselip mempertahankan urutan normal (Subjek: \"the clinical trial\" + Verb: \"had been completed\") tanpa operator \"did\".",
        "ruleReference": "Modul 44: Embedded Question Word Order",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-m33-2b",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "The lead researcher explained _____ the new laboratory protocols had significantly improved data accuracy.",
        "options": [
          "whether",
          "that",
          "what",
          "which"
        ],
        "correctAnswer": "that",
        "explanation": "\"That\" adalah complementizer yang memperkenalkan Noun Clause sebagai Direct Object dari \"explained\". Noun Clause \"that the new protocols had significantly improved data accuracy\" menyatakan isi dari penjelasan.",
        "ruleReference": "Modul 44: Noun Clause with That-Complementizer",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-m33-3b",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "Convert to Embedded Question: \"Where did the expedition team discover the fossil remains?\", The archaeologist reported _____.",
        "options": [
          "The archaeologist reported where the expedition team discovered the fossil remains.",
          "The archaeologist reported where did the expedition team discover the fossil remains.",
          "The archaeologist reported that where the expedition team had discovered the fossil.",
          "The archaeologist reported where had the expedition team discovered the fossil."
        ],
        "correctAnswer": "The archaeologist reported where the expedition team discovered the fossil remains.",
        "explanation": "Dalam Embedded Question, urutan kata berubah dari Question Word Order (did Subject Verb) menjadi Statement Word Order (Subject Verb). \"Where did they discover\" menjadi \"where they discovered\".",
        "ruleReference": "Modul 44: Embedded Question Word Order Inversion",
        "errorTag": "CLAUSE-ORDER"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m33-2",
        "flawedSentence": "The survey asks how do respondents evaluate public transportation efficiency.",
        "flawLocation": "how do respondents evaluate",
        "correctedSentence": "The survey asks how respondents evaluate public transportation efficiency.",
        "linguisticExplanation": "Dalam Noun Clause / Embedded Question, hapus auxiliary do-support (do) dan susun kalimat dengan urutan afirmatif: Question Word + Subject + Verb (how respondents evaluate).",
        "acceptedVariations": [],
        "errorTag": "CLAUSE-ORDER",
        "acceptedFixes": [
          "The survey asks how respondents evaluate public transportation efficiency"
        ]
      },
      {
        "id": "ec-m33-1",
        "flawedSentence": "The investigators could not determine what did cause the sudden power failure in the lab.",
        "flawLocation": "what did cause",
        "correctedSentence": "The investigators could not determine what caused the sudden power failure in the lab.",
        "linguisticExplanation": "Dalam embedded question subjek, tidak boleh menyisipkan operator \"did cause\". Gunakan \"what caused\".",
        "errorTag": "CLAUSE-ORDER",
        "acceptedFixes": [
          "The investigators couldn't determine what caused the sudden power failure in the lab.",
          "The investigators could not determine what caused the sudden power failure in the lab"
        ]
      },
      {
        "id": "ec-m33-2",
        "flawedSentence": "The professor asked where did the students submit their final assignment.",
        "flawLocation": "where did the students submit",
        "correctedSentence": "The professor asked where the students had submitted their final assignment.",
        "linguisticExplanation": "Dalam Embedded Question, urutan kata berubah ke Statement Word Order (Subject Verb). Selain itu, Reported Speech membutuhkan backshift: \"did submit\" menjadi \"had submitted\".",
        "errorTag": "CLAUSE-ORDER",
        "acceptedFixes": [
          "The professor asked where the students had submitted their final assignment"
        ]
      }
    ]
  },
  {
    "id": "modul-35-participle-clauses-register-mastery",
    "stageNumber": 5,
    "stageName": "Fase 5: Advanced & Academic Mastery (CEFR C1)",
    "categoryKey": "Exam Readiness",
    "moduleNumber": 45,
    "title": "Participle Clauses, Academic Nominalization & Hedging (C1 Precision)",
    "subtitle": "Participle clauses & anti-dangling modifier, Academic Nominalization & lexical density, pencegahan Zombie Nouns, dan Matriks Epistemic Stance & Hedging",
    "levelBadge": "Fase 5 (C1) · Modul 45",
    "estimatedMinutes": 28,
    "usedInExams": [
      "IELTS Writing T2",
      "IELTS Reading",
      "TOEFL 2026 Academic Discussion"
    ],
    "prerequisite": "Modul 44 (Noun Clauses & Embedded Questions (S + V Order))",
    "freeProductionPrompt": {
      "instruction": "Tulis 2-3 kalimat akademik C1 yang memadukan Perfect/Present Participle tanpa Dangling Modifier ('Having reviewed..., the team...') serta satu contoh nominalisasi alami yang tetap jernih dibaca.",
      "exampleStarter": "Having reviewed five years of commuter surveys, the transit agency redesigned three bus corridors. The rapid expansion of urban housing has increased demand for clean water infrastructure.",
      "rubricChecks": [
        "Subjek tepat setelah koma benar-benar pelaku aksi di frasa participle (bebas Dangling Modifier).",
        "Perfect Participle ('Having + V3') dipakai bila aksi pertama jelas tuntas sebelum aksi kedua.",
        "Nominalisasi membuat kalimat ringkas dan formal tanpa kehilangan kejelasan pelaku dan alur makna."
      ],
      "targetSentenceCount": 2
    },
    "mentalModelIntro": "Di puncak modul wajib C1 ini, kamu menggabungkan tiga tuas presisi paling berpengaruh dalam esai akademik IELTS dan TOEFL iBT 2026: Participle Clauses untuk memadatkan latar belakang klausa bebas Dangling Modifier, Academic Nominalization untuk menaikkan kepadatan leksikal tanpa terjebak Zombie Nouns, serta Matriks Epistemic Stance & Hedging untuk menyajikan argumen ilmiah yang terukur dan objektif.\n\n(Untuk Absolute Structures mandiri dan sintesis register lanjutan, kamu dapat melanjutkannya pada Modul Pengayaan C1 #46-#48.)",
    "coreConceptSummary": "Participle Clauses (Present V-ing, Past V3, dan Perfect \"Having + V3\") memadatkan anak kalimat keterangan waktu atau sebab menjadi frasa pembuka yang ringkas. Kaidah inti tata bahasanya: subjek tepat setelah koma WAJIB pelaku logis dari aksi participle tersebut agar bebas dari Dangling Modifier (\"Having analyzed the data, the researchers...\", bukan \"...the conclusion was submitted\").\n\nAcademic Nominalization mengubah klausa aksi menjadi frasa nomina padat berbobot tinggi (\"The rapid growth of urban populations...\") untuk meningkatkan Lexical Density, namun tetap seimbang agar terhindar dari Zombie Nouns yang berbelit dan menyembunyikan pelaku. Tutup dengan Academic Hedging (tend to, appear to, suggest, plausible, arguably) agar klaim akademik terdengar objektif dan kredibel.",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Participle Clauses (Present, Past & Perfect Participle) & Eliminasi Dangling Modifier",
        "explanation": "Participle Clause memadatkan dua klausa bersubjek sama menjadi satu kalimat yang ramping dan bertenaga: gunakan Present Participle (V-ing) untuk aksi aktif bersamaan, Past Participle (V3) untuk makna pasif (\"First synthesized in 2018, the polymer...\"), dan Perfect Participle (\"Having + V3\") ketika aksi pertama sudah tuntas sepenuhnya sebelum aksi kedua dimulai. Aturan emas anti-Dangling Modifier: pastikan Subjek yang langsung muncul setelah koma adalah pihak yang benar-benar melakukan atau dikenai aksi di frasa participle pembuka!",
        "formula": "Aktif: V-ing / Having + V3, [Pelaku Sama] + Verb | Pasif: V3, [Objek Sama] + Verb (Anti-Dangling!)",
        "examples": [
          {
            "sentence": "First synthesized in 2018, the biodegradable polymer has revolutionized sustainable packaging.",
            "translation": "Pertama kali disintesis pada tahun 2018, polimer yang dapat terurai secara hayati tersebut telah merevolusi kemasan berkelanjutan.",
            "note": "First synthesized in 2018 = Past Participle Reduction yang padat."
          },
          {
            "sentence": "Having analyzed five years of commuter surveys, the transit agency redesigned three bus corridors.",
            "translation": "Setelah menganalisis survei komuter selama lima tahun, badan transportasi mendesain ulang tiga koridor bus.",
            "note": "Subjek setelah koma (\"the transit agency\") benar-benar pihak yang menganalisis survei.",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Having analyzed all the data, the conclusion was submitted by the researchers.",
          "correctSentence": "Having analyzed all the data, the researchers submitted their final report.",
          "linguisticReason": "Kesimpulan (\"the conclusion\") tidak bisa menganalisis data (Dangling Modifier); letakkan pelaku sebenarnya (\"the researchers\") tepat setelah koma."
        }
      },
      {
        "stepNumber": "02",
        "title": "Academic Nominalization & Kepadatan Leksikal (Lexical Density)",
        "explanation": "Pernahkah kamu merasa kalimatmu terlalu panjang dan bertele-tele? Di sinilah mekanisme Nominalisasi datang menyelamatkanmu layaknya alat pengepres! Ia mampu menyulap satu klausa lengkap yang berhamburan menjadi sebuah Frasa Nomina tunggal yang luar biasa padat. Caranya mudah: ubah saja kata kerjamu menjadi kata benda dengan menambahkan akhiran seperti -tion atau -ment, lalu sulap kata keterangan menjadi kata sifat yang siap menempel mendampingi benda barumu. Dengan memperbanyak proporsi nomina konseptual dan adjektiva yang tepat (Lexical Density), kamu bisa mengemas gagasan kompleks ke dalam satu kalimat yang padat, efisien, dan bernuansa jurnal ilmiah.",
        "formula": "Klausa: [Subject + Verb + Adverb] ----> Frasa Nomina: [Adjective + Nominalized Noun + of-Phrase]",
        "examples": [
          {
            "sentence": "Klausa Informal: The population grew rapidly in urban areas.",
            "translation": "Populasi tumbuh dengan cepat di wilayah perkotaan.",
            "note": "Gaya naratif klausa."
          },
          {
            "sentence": "Nominalisasi: The rapid growth of urban populations strained municipal infrastructure.",
            "translation": "Pertumbuhan pesat populasi perkotaan membebani infrastruktur kota.",
            "note": "rapid growth of urban populations = Frasa Nomina Padat."
          },
          {
            "sentence": "The proliferation of algorithmic surveillance raises profound constitutional concerns regarding privacy infringement.",
            "translation": "Proliferasi pengawasan algoritmik menimbulkan kekhawatiran konstitusional yang mendalam mengenai pelanggaran privasi.",
            "note": "Kepadatan leksikal sangat tinggi (gaya akademik formal C1)."
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Mencegah \"Zombie Nouns\" & Menjaga Kejelasan Kalimat",
        "explanation": "Namun hati-hati, jangan sampai kamu mabuk nominalisasi! Jika terlalu sering mengubah kata kerja menjadi benda, tulisanmu akan dipenuhi oleh Zombie Nouns, kata-kata mati yang membuat paragraf kaku dan mengaburkan siapa sebenarnya yang menjadi pelaku tindakan. Jika kamu merasa kalimatmu mulai tersesat di alam abstrak yang membingungkan, segeralah putar haluan. Bangkitkan kembali aksi utamanya dengan memanggil kata kerja dinamis yang jauh lebih jernih dan bertenaga.",
        "formula": "Aturan Kejelasan: Pastikan Agen/Subjek Kunci dan Tindakan Inti tetap jelas!",
        "examples": [
          {
            "sentence": "Terlalu Kaku: The accomplishment of the implementation of the strategy was achieved.",
            "translation": "Pencapaian pelaksanaan strategi telah diraih.",
            "note": "Zombie nouns berlebihan."
          },
          {
            "sentence": "Baku & Jelas: The ministry successfully implemented the sustainability strategy.",
            "translation": "Kementerian berhasil menerapkan strategi keberlanjutan tersebut.",
            "note": "Keseimbangan sempurna antara formalitas dan kejelasan."
          }
        ],
        "commonPitfall": "Menumpuk tiga atau lebih nominalisasi berturut-turut (\"the facilitation of the realization of the implementation of...\") sehingga kalimat kehilangan kata kerja aktif yang jernih."
      },
      {
        "stepNumber": "04",
        "title": "Matriks Epistemic Stance & Academic Hedging (tend to, appear to, plausible, arguably)",
        "explanation": "Penulis akademik level C1 menghindari klaim absolut yang naif (\"X always causes Y\" atau \"This proves 100%...\"). Gunakan Matriks Epistemic Stance & Hedging untuk menyelaraskan kekuatan pernyataan dengan bukti: verba tentatif (suggest, indicate, appear to, tend to), modal probabilitas (may, might, could), kata sifat kehati-hatian (plausible, likely), dan adverbia sikap (arguably, largely). Cukup pakai 1-2 penanda hedging per kalimat agar argumen tetap tegas sekaligus objektif.",
        "formula": "Klaim Mutlak (\"X causes Y\") -> Hedging C1 (\"Evidence suggests that X tends to / may plausibly contribute to Y\")",
        "examples": [
          {
            "sentence": "The empirical correlation suggests that socioeconomic inequality may arguably exacerbate political polarization.",
            "translation": "Korelasi empiris tersebut menunjukkan bahwa ketimpangan sosial ekonomi dapat diperdebatkan berkontribusi memperburuk polarisasi politik.",
            "note": "Hedging tingkat tinggi (suggests ... may arguably)."
          },
          {
            "sentence": "Expanding urban tree canopies appears to lower neighborhood summer temperatures across dense districts.",
            "translation": "Memperluas tutupan pohon perkotaan tampak menurunkan suhu musim panas lingkungan di distrik padat.",
            "note": "\"appears to lower\" menyajikan temuan ilmiah secara objektif dan tidak berlebihan.",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Menumpuk terlalu banyak hedging sekaligus (\"It might perhaps possibly seem to tend to...\") sehingga kalimat kehilangan ketajaman posisi."
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penggunaan Participle Clauses yang bebas Dangling Modifier, Absolute Structures selektif, dan nominalisasi yang tetap mudah dibaca mendukung kriteria Grammatical Range and Accuracy serta Lexical Resource pada IELTS Academic Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence, Write an Email, dan Academic Discussion, skala 1.0-6.0) menguji ketepatan subjek pelaku pada frasa partisipel pembuka dan kepadatan kalimat akademik.",
      "scoringImpact": "Mengintegrasikan ketepatan reduksi klausa, hedging, dan register formal C1 secara terukur dan alami."
    },
    "goldenRules": [
      "Pastikan subjek tepat setelah koma pada Participle Clause adalah pelaku/sasaran logisnya (bebas Dangling Modifier).",
      "Gunakan Academic Nominalization untuk memadatkan gagasan, tetapi hindari tumpukan Zombie Nouns dengan mempertahankan kata kerja utama yang jernih.",
      "Moderasi klaim akademik memakai 1-2 perangkat hedging (suggest, tend to, appear to, plausible, arguably) alih-alih klaim absolut."
    ],
    "questions": [
      {
        "id": "q-m35-3",
        "category": "Exam Readiness",
        "difficulty": "Lanjutan",
        "question": "Which of the following sentences exhibits high-level academic nominalization to enhance lexical density?",
        "options": [
          "The rapid proliferation of urban development caused significant degradation of local wetland ecosystems.",
          "Cities grew very fast, so wetlands in the local area were damaged a lot.",
          "The way cities were developing fast was the reason why wetlands got degraded.",
          "Because cities proliferated rapidly, local wetland ecosystems degraded significantly."
        ],
        "correctAnswer": "The rapid proliferation of urban development caused significant degradation of local wetland ecosystems.",
        "explanation": "Nominalisasi (proliferation dari proliferate, degradation dari degrade) memadatkan klausa verba menjadi frasa nomina yang berbobot (high lexical density), yang merupakan ciri khas penulisan akademik C1 dan jurnal internasional.",
        "ruleReference": "Modul 45: Academic Nominalization and Lexical Density",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m35-1",
        "category": "Exam Readiness",
        "difficulty": "Lanjutan",
        "question": "_____ all empirical verification protocols, the consortium published their findings in Nature.",
        "options": [
          "Completing having",
          "Completed",
          "On completing of",
          "Having completed"
        ],
        "correctAnswer": "Having completed",
        "explanation": "Perfect Participle \"Having completed\" menyatakan aksi penyelesaian seluruh protokol mendahului tindakan publikasi hasil.",
        "ruleReference": "Modul 45: Perfect Participle Clauses",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-m35-2",
        "category": "Exam Readiness",
        "difficulty": "Lanjutan",
        "question": "Which of the following sentences is free from a dangling modifier error?",
        "options": [
          "Examining the telescope data, a discovery was made of a new nebula.",
          "Examining the telescope data, a new nebula was discovered by the astronomer.",
          "Having examined the telescope data, the nebula appeared clearly.",
          "Examining the telescope data, the astronomer discovered a new nebula."
        ],
        "correctAnswer": "Examining the telescope data, the astronomer discovered a new nebula.",
        "explanation": "Subjek induk kalimat \"the astronomer\" adalah pihak yang secara logis melakukan aksi \"Examining the telescope data\".",
        "ruleReference": "Modul 45: Dangling Modifier Resolution",
        "errorTag": "FRAGMENT-RUNON"
      },
      {
        "id": "q-m35-3b",
        "category": "Exam Readiness",
        "difficulty": "Lanjutan",
        "question": "Identify the sentence with a DANGLING MODIFIER error:",
        "options": [
          "After the researchers analyzed the data, they submitted their final report.",
          "Having analyzed all the data, the researchers submitted their final report.",
          "After analyzing all the data, the researchers submitted their final report.",
          "Having analyzed all the data, the conclusion was submitted by the researchers."
        ],
        "correctAnswer": "Having analyzed all the data, the conclusion was submitted by the researchers.",
        "explanation": "Dangling Modifier terjadi saat participial phrase \"Having analyzed all the data\" tidak merujuk ke subjek kalimat. Subjek \"the conclusion\" tidak menganalisis data. Yang benar: participial phrase harus merujuk ke \"the researchers\".",
        "ruleReference": "Modul 45: Dangling Modifier Detection and Correction",
        "errorTag": "FRAGMENT-RUNON"
      },
      {
        "id": "q-m35-4",
        "category": "Exam Readiness",
        "difficulty": "Lanjutan",
        "question": "Manakah kalimat berikut yang paling tepat menerapkan Academic Hedging C1 tanpa kehilangan kejelasan atau terjebak klaim absolut?",
        "options": [
          "Digital reading platforms always destroy deep comprehension in every single student.",
          "Longitudinal studies suggest that sustained digital distraction tends to weaken deep reading comprehension.",
          "Longitudinal studies maybe possibly might perhaps somewhat affect reading.",
          "The realization of the weakening of comprehension is the accomplishment of digital platforms."
        ],
        "correctAnswer": "Longitudinal studies suggest that sustained digital distraction tends to weaken deep reading comprehension.",
        "explanation": "Memadukan verba tentatif (\"suggest\") dan kecenderungan terukur (\"tends to weaken\") menjaga objektivitas ilmiah tanpa berlebihan dan bebas zombie nouns.",
        "ruleReference": "Modul 45: Academic Hedging & Anti-Zombie Nouns",
        "errorTag": "WORD-FORM"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m35-2",
        "flawedSentence": "Having finished the quantitative analysis, the computer was turned off.",
        "flawLocation": "Having finished the quantitative analysis, the computer",
        "correctedSentence": "Having finished the quantitative analysis, the researcher turned off the computer.",
        "linguisticExplanation": "Komputer tidak bisa melakukan analisis kuantitatif secara mandiri (Dangling Participle). Subjek sejati (\"the researcher\") harus diletakkan tepat setelah frasa partisipial.",
        "acceptedVariations": [],
        "errorTag": "FRAGMENT-RUNON",
        "acceptedFixes": [
          "Having finished the quantitative analysis, the researcher turned off the computer"
        ]
      },
      {
        "id": "ec-m35-1",
        "flawedSentence": "Upon entering the cryogenic facility, the alarm was triggered by the technician.",
        "flawLocation": "the alarm was triggered by the technician",
        "correctedSentence": "Upon entering the cryogenic facility, the technician triggered the alarm.",
        "linguisticExplanation": "Frasa pembuka \"Upon entering...\" menuntut subjek yang melakukan aksi masuk (\"the technician\"), bukan \"the alarm\" (Dangling modifier).",
        "errorTag": "FRAGMENT-RUNON",
        "acceptedFixes": [
          "Upon entering the cryogenic facility, the technician triggered the alarm"
        ]
      },
      {
        "id": "ec-m35-2",
        "flawedSentence": "Written in haste, there were several errors found in the submitted research proposal.",
        "flawLocation": "Written in haste, there were several errors",
        "correctedSentence": "Written in haste, the submitted research proposal contained several errors.",
        "linguisticExplanation": "Dangling Modifier: \"Written in haste\" harus merujuk ke subjek kalimat utama. \"There were several errors\" (Expletive Subject) tidak bisa menjadi agen. Subjek yang logis adalah \"the submitted research proposal\".",
        "errorTag": "FRAGMENT-RUNON",
        "acceptedFixes": [
          "Written in haste, the submitted research proposal contained several errors"
        ]
      }
    ]
  },
  {
    "id": "modul-34-subjunctive-and-inversion",
    "stageNumber": 5,
    "stageName": "Fase 5: Advanced & Academic Mastery (CEFR C1)",
    "categoryKey": "Complex Structures",
    "moduleNumber": 46,
    "title": "Subjunctive Mood & Formal Inversion for Emphasis",
    "subtitle": "Modus mandat formal dan pembalikan subjek-predikat untuk penekanan retorika tingkat tinggi",
    "levelBadge": "Fase 5 (C1) · Modul 46",
    "estimatedMinutes": 30,
    "usedInExams": [
      "IELTS Reading",
      "IELTS Writing T2",
      "TOEFL 2026 Academic Discussion"
    ],
    "prerequisite": "Modul 45 (Participle Clauses, Academic Nominalization & Hedging (C1 Precision))",
    "isOptionalEnrichment": true,
    "contentRevision": 2,
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat C1: satu Mandative Subjunctive ('recommended/insisted that + S + V1 polos/be') dan dua Negative Inversion ('Rarely have...', 'Not only did...', atau 'Not until... did...').",
      "exampleStarter": "The review board recommended that every department publish its annual budget. Rarely have urban planners seen such rapid transit adoption. Not until the bridge reopened did regional trade return to normal.",
      "rubricChecks": [
        "Setelah 'demand/insist/recommend/essential that', kata kerja berbentuk dasar polos tanpa '-s' atau 'be' ('that she submit', 'that he be').",
        "Pada Negative Inversion, kata kerja bantu dipindah ke depan subjek tepat setelah adverbia negatif di awal kalimat ('Rarely have we...', 'Never had the team...').",
        "Pada 'Not until...', pembalikan (inversi) terjadi di induk kalimat utama ('Not until X happened did Y occur')."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Bayangkan dua perangkat gaya puncak dalam bahasa Inggris formal: Mandative Subjunctive (nada otoritatif ketika dewan, kebijakan, atau akademisi menuntut suatu keputusan) dan Inversion (teknik lampu sorot sintaksis yang membalik urutan kata bantu dan subjek demi penekanan retoris yang tajam).\n\nDi modul ini, kamu akan menguasai Mandative Subjunctive dengan Bare Infinitive (tanpa -s dan memakai 'be'), menerapkan Negative & Limiting Adverbial Inversion ('Rarely have...', 'Never had...'), membedah inversi khusus pada 'Not only', 'No sooner', dan 'Not until', serta menyempurnakan Conditional Inversion dan Locative Fronting.",
    "coreConceptSummary": "Mandative Subjunctive digunakan setelah verba tuntutan/rekomendasi (demand, insist, recommend, suggest, propose, require + that) dan frasa urgensi (It is essential/vital/imperative that). Kata kerja di dalam klausa 'that' WAJIB berbentuk Bare Infinitive polos tanpa -s, tanpa tenses lampau, dan memakai 'be' untuk pasif atau nominal ('recommended that the director suspend...'; 'demanded that the student be expelled'; 'It is essential that every researcher submit...').\n\nNegative/Limiting Adverbial Inversion terjadi saat penanda negatif atau pembatas (Rarely, Seldom, Never, Little, Under no circumstances, Not only, No sooner) ditempatkan di awal kalimat, memicu pembalikan wajib Auxiliary + Subject + Main Verb ('Rarely have such anomalies been recorded'). Khusus 'Not until + [klausa/frasa waktu]', inversi terjadi pada KLAUSA UTAMA di belakangnya ('Not until the peer review was finalized did the board approve...').",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Mandative Subjunctive: Verba Mandat & Frasa Urgensi ('that + S + V1 Polos / be')",
        "explanation": "Saat menyampaikan usulan formal, tuntutan kebijakan, atau syarat mendesak setelah verba mandat (demand, insist, recommend, suggest, urge, require, propose) atau kata sifat urgensi (It is essential / vital / imperative / crucial that...), bahasa Inggris formal menggunakan Mandative Subjunctive. Aturannya mutlak: kata kerja di dalam klausa 'that' selalu berbentuk Bare Infinitive (V1 polos) untuk SEMUA subjek, tanpa akhiran '-s' untuk he/she/it, tanpa perubahan lampau, dan memakai 'be' (bukan is/am/are/was) untuk bentuk pasif maupun nominal. Untuk bentuk negatifnya, cukup letakkan 'not' tepat sebelum V1 polos ('insisted that the board not delay the vote').",
        "formula": "[demand/recommend/insist/suggest OR It is essential/vital] + that + Subject + (not) + Bare Infinitive (V1 polos / be + V3)",
        "examples": [
          {
            "sentence": "The ethics oversight board recommended that the laboratory director suspend the experiment immediately.",
            "translation": "Dewan pengawas etika merekomendasikan agar direktur laboratorium segera menangguhkan eksperimen tersebut.",
            "note": "Subjek tunggal 'the laboratory director', tetapi verba tetap polos 'suspend' (bukan suspends atau suspended).",
            "isCorrect": true
          },
          {
            "sentence": "The dean demanded that the dishonest student be expelled immediately.",
            "translation": "Dekan menuntut agar mahasiswa yang tidak jujur tersebut segera dikeluarkan.",
            "note": "Subjunctive Pasif memakai 'be + V3' ('be expelled'), bukan 'is expelled'.",
            "isCorrect": true
          },
          {
            "sentence": "It is essential that every researcher submit an original contribution to the field of knowledge.",
            "translation": "Sangat penting bahwa setiap peneliti menyerahkan kontribusi orisinal bagi bidang ilmu pengetahuan.",
            "note": "Setelah 'It is essential that', kata kerja tetap polos 'submit' (bukan submits).",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The dean insisted that the professor publishes the complete dataset and that the flawed draft is withdrawn.",
          "correctSentence": "The dean insisted that the professor publish the complete dataset and that the flawed draft be withdrawn.",
          "linguisticReason": "Klausa 'that' setelah 'insist' mewajibkan Mandative Subjunctive berupa bare infinitive ('publish' tanpa -s, dan 'be withdrawn' alih-alih 'is withdrawn')."
        }
      },
      {
        "stepNumber": "02",
        "title": "Inversi Bersyarat setelah Negative & Limiting Adverbials",
        "explanation": "Ketika kamu menarik kata keterangan bernuansa negatif atau pembatas (Rarely, Seldom, Never, Never before, Hardly, Little, Only then, Under no circumstances, In no way) ke awal kalimat demi penekanan, struktur klausa setelahnya WAJIB dibalik seperti kalimat tanya: letakkan Auxiliary Verb dulu, disusul Subject, lalu Main Verb. Jika kalimat aslinya berada dalam Simple Present atau Simple Past tanpa auxiliary, hadirkan operator do, does, atau did.",
        "formula": "[Negative / Limiting Adverbial] + [AUXILIARY VERB] + [SUBJECT] + [MAIN VERB]",
        "examples": [
          {
            "sentence": "Never had the committee seen such compelling evidence before.",
            "translation": "Belum pernah sebelumnya komite melihat bukti yang begitu meyakinkan.",
            "note": "Never + had (Aux) + the committee (Subject) + seen (V3).",
            "isCorrect": true
          },
          {
            "sentence": "Rarely have such extreme meteorological anomalies been recorded in the temperate zone.",
            "translation": "Jarang sekali anomali meteorologi seekstrem itu tercatat di zona beriklim sedang.",
            "note": "Rarely + have (Aux) + subject jamak + been recorded.",
            "isCorrect": true
          },
          {
            "sentence": "Under no circumstances should the sterile seal be broken during transport.",
            "translation": "Dalam keadaan apa pun segel steril tersebut tidak boleh dirusak selama pengiriman.",
            "note": "Under no circumstances + should (Aux) + the sterile seal (Subject) + be broken.",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Rarely the committee approves proposals without extensive revisions.",
          "correctSentence": "Rarely does the committee approve proposals without extensive revisions.",
          "linguisticReason": "Penempatan 'Rarely' di awal kalimat mewajibkan inversi dengan memunculkan auxiliary 'does' sebelum subjek 'the committee'."
        }
      },
      {
        "stepNumber": "03",
        "title": "Inversi Konstruksi 'Not Until', 'Not Only ... But Also' & 'No Sooner ... Than'",
        "explanation": "Tiga pola inversi dua-klausa sangat sering diuji di level C1. Pertama, 'Not only' di awal kalimat memicu inversi pada KLAUSA PERTAMA ('Not only did the policy cut costs, but it also...'). Kedua, 'No sooner' di awal kalimat memakai Past Perfect terinversi di klausa pertama dan WAJIB berpasangan dengan 'than' ('No sooner had they published... than...'). Ketiga, perhatikan pengecualian krusial pada 'Not until': klausa atau frasa waktu tepat setelah 'Not until' tetap berurutan normal, sedangkan inversi justru terjadi pada KLAUSA UTAMA di belakangnya ('Not until the peer review was finalized did the editorial board approve...').",
        "formula": "Not until [Clause/Phrase normal] + [Aux + S + V] | Not only + [Aux + S + V], but [S + also + V] | No sooner + HAD + [S + V3] + than + [Past Simple]",
        "examples": [
          {
            "sentence": "Not until the peer review was finalized did the editorial board approve the publication.",
            "translation": "Baru setelah tinjauan sejawat rampung, dewan editorial menyetujui publikasi tersebut.",
            "note": "Perhatikan lokasi inversi: 'the peer review was finalized' (urutan normal) -> 'did the editorial board approve' (terinversi di induk kalimat).",
            "isCorrect": true
          },
          {
            "sentence": "Not only did the renewable initiative reduce emissions, but it also lowered household energy costs.",
            "translation": "Inisiatif energi terbarukan tersebut tidak hanya mengurangi emisi, tetapi juga menurunkan biaya energi rumah tangga.",
            "note": "Inversi terjadi pada klausa pertama tepat setelah 'Not only'.",
            "isCorrect": true
          },
          {
            "sentence": "No sooner had the consortium published the study than international agencies adopted its framework.",
            "translation": "Begitu konsorsium menerbitkan studi tersebut, lembaga-lembaga internasional langsung mengadopsi kerangkanya.",
            "note": "No sooner + had + S + V3 + THAN (bukan 'when').",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Menginversi klausa tepat setelah 'Not until' ('Not until was the review finalized, the board approved...' salah; inversi wajib pindah ke induk kalimat)."
      },
      {
        "stepNumber": "04",
        "title": "Inversi Kondisional Formal (Had / Were / Should)",
        "explanation": "Sebagai penguat dari modul Conditionals, inversi juga dipakai untuk menghilangkan kata 'If' dalam kalimat pengandaian formal. Cukup majukan 'Had' (Third Conditional), 'Were' (Second Conditional), atau 'Should' (First Conditional) ke depan subjek. Gunakan teknik ini secara selektif (1 sampai 2 kali per esai panjang) agar efek formalnya terasa elegan, bukan dibuat-buat.",
        "formula": "Had + S + V3 | Were + S + to-V1 | Should + S + V1",
        "examples": [
          {
            "sentence": "Had the epidemiological data been analyzed earlier, the outbreak would have been contained.",
            "translation": "Seandainya data epidemiologi telah dianalisis lebih awal, wabah tersebut pasti sudah terkendali.",
            "note": "Inversi Third Conditional formal tanpa kata 'If'.",
            "isCorrect": true
          },
          {
            "sentence": "Were the municipality to expand rail transit, commuter congestion would decline measurably.",
            "translation": "Apabila pemerintah kota memperluas transportasi kereta, kemacetan komuter akan menurun secara terukur.",
            "note": "Inversi Second Conditional dengan pola 'Were + Subject + to-V1'.",
            "isCorrect": true
          }
        ]
      },
      {
        "stepNumber": "05",
        "title": "Locative Fronting (Inversi Penuh untuk Penekanan Deskriptif)",
        "explanation": "Ketika frasa preposisi tempat atau arah (At the center of..., Beneath the surface..., Beyond these numbers...) ditarik ke awal kalimat bersama kata kerja intransitif posisi/gerak (lie, stand, sit, emerge, remain, be), terjadi Full Inversion (Inversi Penuh): seluruh kata kerja utama langsung mendahului subjek kata benda tanpa memerlukan do/does/did. Ingat bahwa Subjek sesungguhnya berada di BELAKANG kata kerja, sehingga kesesuaian tunggal/jamak tetap mengikuti subjek di belakang tersebut (jangan gunakan full inversion jika subjeknya berupa pronoun seperti 'it' atau 'they').",
        "formula": "[Prepositional Phrase of Place] + [MAIN VERB (tanpa do-support)] + [SUBJECT NOUN]",
        "examples": [
          {
            "sentence": "At the center of the debate lies the issue of algorithmic accountability.",
            "translation": "Di pusat perdebatan tersebut terletak isu akuntabilitas algoritmik.",
            "note": "Subjek tunggal 'the issue' berada di belakang -> kata kerja tunggal 'lies'.",
            "isCorrect": true
          },
          {
            "sentence": "Behind the headline growth figures remain several unresolved structural inequalities.",
            "translation": "Di balik angka pertumbuhan utama tersebut masih tersisa sejumlah ketimpangan struktural yang belum teratasi.",
            "note": "Subjek jamak 'several unresolved structural inequalities' -> kata kerja jamak 'remain'.",
            "isCorrect": true
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penggunaan selektif Mandative Subjunctive dan Negative Inversion yang natural memperkaya ragam struktur formal pada kriteria Grammatical Range and Accuracy di IELTS Writing Task 2 apabila dipakai sesuai konteks, bukan dipaksakan.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence, skala 1.0-6.0) secara rutin menguji bentuk kata kerja dasar setelah 'insist/demand/recommend that' dan pembalikan subjek-kata bantu setelah adverbia negatif di awal kalimat.",
      "scoringImpact": "Menajamkan ketelitian struktur formal C1 serta membantu mengenali pola inversi dan subjunctive pada teks akademik."
    },
    "goldenRules": [
      "Setelah verba mandat (demand, recommend, suggest, insist that), kata kerja WAJIB Bare Infinitive tanpa -s atau to be (he be, she submit).",
      "Awali inversi negatif dengan Auxiliary Verb sebelum Subjek (Under no circumstances should you...)."
    ],
    "questions": [
      {
        "id": "q-m34-3",
        "category": "Exam Readiness",
        "difficulty": "Lanjutan",
        "question": "Select the sentence that correctly applies negative inversion with Not until:",
        "options": [
          "Not until did the peer review finalize the editorial board approved the publication.",
          "Not until the peer review was finalized had the editorial board approve publication.",
          "Not until the peer review was finalized the editorial board approved the publication.",
          "Not until the peer review was finalized did the editorial board approve the publication."
        ],
        "correctAnswer": "Not until the peer review was finalized did the editorial board approve the publication.",
        "explanation": "Pada struktur \"Not until [time clause], [main clause]\", inversi (Auxiliary + Subject + Main Verb) terjadi pada Main Clause (did the editorial board approve), bukan pada anak kalimat not until.",
        "ruleReference": "Modul 46: Negative Inversion with \"Not Until\"",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-m34-1",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "The ethics oversight board recommended that the laboratory director _____ the experiment immediately.",
        "options": [
          "suspend",
          "must suspend",
          "suspends",
          "suspended"
        ],
        "correctAnswer": "suspend",
        "explanation": "Mandative Subjunctive setelah \"recommended that\" mewajibkan kata kerja dasar Bare Infinitive \"suspend\" (tanpa akhiran -s).",
        "ruleReference": "Modul 46: Mandative Subjunctive",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-m34-2",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "Rarely _____ such extreme meteorological anomalies recorded in the temperate zone.",
        "options": [
          "are",
          "have been",
          "has been",
          "have"
        ],
        "correctAnswer": "have",
        "explanation": "Inversi negatif: \"Rarely\" + Auxiliary \"have\" + Subjek jamak (\"such extreme meteorological anomalies\") + V3 \"been recorded\" -> \"Rarely have such anomalies been recorded\".",
        "ruleReference": "Modul 46: Negative Inversion",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-m34-3b",
        "category": "Exam Readiness",
        "difficulty": "Lanjutan",
        "question": "Select the INVERTED sentence that correctly emphasizes negation for formal academic effect:",
        "options": [
          "Never had the committee seen such compelling evidence before.",
          "The committee had never seen such compelling evidence before.",
          "Never the committee had seen such compelling evidence before.",
          "The committee never had seen such compelling evidence before."
        ],
        "correctAnswer": "Never had the committee seen such compelling evidence before.",
        "explanation": "Fronting adverbia negatif \"Never\" ke posisi awal kalimat memicu Subject-Auxiliary Inversion: \"Never + had + Subject + Past Participle\". Ini adalah Negative Inversion untuk penekanan retorika formal.",
        "ruleReference": "Modul 46: Negative Adverb Fronting - Subject-Auxiliary Inversion",
        "errorTag": "CLAUSE-ORDER"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m34-2",
        "flawedSentence": "The dean demanded that the dishonest student is expelled immediately.",
        "flawLocation": "is expelled",
        "correctedSentence": "The dean demanded that the dishonest student be expelled immediately.",
        "linguisticExplanation": "Present Mandative Subjunctive setelah verba tuntutan (demand, require, insist that) mewajibkan penggunaan Bare Infinitive (be) untuk semua subjek tanpa memedulikan subjek tunggal/jamak.",
        "acceptedVariations": [],
        "errorTag": "VERB-PATTERN",
        "acceptedFixes": [
          "The dean demanded that the dishonest student be expelled immediately"
        ]
      },
      {
        "id": "ec-m34-1",
        "flawedSentence": "The dean insisted that the professor publishes the complete dataset.",
        "flawLocation": "publishes",
        "correctedSentence": "The dean insisted that the professor publish the complete dataset.",
        "linguisticExplanation": "Setelah \"insisted that\", kata kerja harus berbentuk Subjunctive Bare Infinitive \"publish\" tanpa akhiran -s.",
        "errorTag": "VERB-PATTERN",
        "acceptedFixes": [
          "The dean insisted that the professor publish the complete dataset"
        ]
      },
      {
        "id": "ec-m34-2",
        "flawedSentence": "It is essential that every researcher submits an original contribution to the field of knowledge.",
        "flawLocation": "submits",
        "correctedSentence": "It is essential that every researcher submit an original contribution to the field of knowledge.",
        "linguisticExplanation": "Setelah ekspresi keharusan formal \"It is essential that...\", verb dalam that-clause harus berbentuk Present Subjunctive (Base Form tanpa -s/-es): \"every researcher submit\".",
        "errorTag": "VERB-PATTERN",
        "acceptedFixes": [
          "It's essential that every researcher submit an original contribution to the field of knowledge.",
          "It is essential that every researcher submit an original contribution to the field of knowledge"
        ]
      }
    ]
  },
  {
    "id": "modul-c1-causatives-clefts",
    "stageNumber": 5,
    "stageName": "Fase 5: Advanced & Academic Mastery (CEFR C1)",
    "categoryKey": "Exam Readiness",
    "moduleNumber": 47,
    "title": "Causatives & Cleft Sentences (It-Cleft & Wh-Cleft)",
    "subtitle": "Modul Pengayaan C1: Causative aktif & pasif (have/make + V1, get + to-V1, have/get + Object + V3), It-Cleft, Wh-Cleft & Reverse Wh-Cleft untuk penekanan retoris",
    "levelBadge": "Fase 5 (C1) · Modul 47",
    "estimatedMinutes": 25,
    "usedInExams": [
      "IELTS Speaking P3",
      "IELTS Writing T2",
      "IELTS Reading"
    ],
    "prerequisite": "Modul 46 (Subjunctive Mood & Formal Inversion for Emphasis)",
    "isOptionalEnrichment": true,
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat C1 memakai Causatives dan Cleft Sentences: (1) satu Causative pasif (\"have/get + benda + V3\"), (2) satu Causative aktif (\"have/make + orang + V1\" atau \"get + orang + to-V1\"), dan (3) satu It-Cleft (\"It is... that...\") atau Wh-Cleft (\"What... is...\") untuk menyorot argumen utama.",
      "exampleStarter": "The hospital had its backup generators inspected before the monsoon season. The director got an independent auditor to review the budget. It is consistent policy enforcement, rather than stricter penalties, that reduces road accidents.",
      "rubricChecks": [
        "Causative sesuai pola: \"have/make + orang + V1 polos\", \"get + orang + to-V1\", dan \"have/get + benda + V3\".",
        "It-Cleft memakai \"that\" (atau \"who\" untuk orang), bukan \"what\".",
        "Wh-Cleft memakai struktur lengkap \"What + Clause + is/was + Fokus\" untuk focalization yang tajam."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Di modul Pengayaan C1 ini, kamu melatih dua alat retorika tingkat tinggi untuk mengendalikan delegasi tindakan dan sorotan fokus pembaca: Causatives dan Cleft Sentences.\n\nMelalui Causatives, kamu membedakan secara presisi kapan tindakan didelegasikan kepada pihak lain (\"had the statistical model verified\" vs \"got an editor to revise\"). Melalui It-Cleft, Wh-Cleft (Pseudo-Cleft), dan Reverse Wh-Cleft, kamu mengarahkan lampu sorot pembaca tepat ke argumen terpenting dalam esai atau IELTS Speaking Part 3.",
    "coreConceptSummary": "Causative aktif memakai \"have/make/let + agent + V1 polos\" dan \"get + agent + to-V1\", sedangkan Causative pasif memakai \"have/get + Object + V3\" untuk menonjolkan hasil layanan atau tindakan oleh pihak lain (\"We had the manuscript proofread\").\n\nCleft Sentences membelah satu klausa untuk focalization argumen: It-Cleft (\"It is X that/who...\"), Wh-Cleft (\"What matters most is...\"), dan Reverse Wh-Cleft (\"Reliable public transit is what commuters value most\"). Gunakan cleft secara selektif (1-2 kali per esai atau diskusi) agar efek penekanan retorisnya tetap tajam dan alami.",
    "decisionTree": [
      {
        "step": "Langkah 1: Menentukan Pola Causative (Aktif vs Pasif)",
        "question": "Apakah pelaku pekerjaan (agent) disebutkan atau yang ditonjolkan adalah objek yang dikerjakan?",
        "branches": [
          {
            "condition": "Objek yang dikerjakan pihak lain (agent tidak disebut)",
            "outcome": "Gunakan Have / Get + Object + V3",
            "rule": "Contoh: The university had its library renovated last summer."
          },
          {
            "condition": "Pelaku (agent) disebutkan secara eksplisit",
            "outcome": "Have/Make + Agent + V1 | Get + Agent + to-V1",
            "rule": "Contoh: She had an editor check the draft / She got an editor to check the draft."
          }
        ]
      },
      {
        "step": "Langkah 2: Memilih Struktur Penekanan (Cleft) & Derajat Kepastian (Hedging)",
        "question": "Apakah Anda ingin menyorot penyebab utama atau memoderasi klaim agar akurat secara akademik?",
        "branches": [
          {
            "condition": "Menyorot unsur tunggal dalam argumen (fokus kontras)",
            "outcome": "Gunakan It-Cleft ('It is X that...') atau Wh-Cleft ('What drives X is...')",
            "rule": "Contoh: It is inconsistent policy implementation, rather than lack of funds, that delays reform."
          },
          {
            "condition": "Menyajikan klaim riset / tren sosial tanpa overgeneralization",
            "outcome": "Tambahkan Academic Hedging (tends to, appears to, may, largely)",
            "rule": "Contoh: Remote work tends to improve employee retention rather than 'Remote work always improves...'."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "Social media definitely ruins everyone's attention span.",
      "standard": "Excessive social media use often reduces people's ability to concentrate.",
      "academicHigh": "It is prolonged algorithmic exposure, rather than digital access itself, that appears to erode sustained attention.",
      "analysis": "Kombinasi It-Cleft ('It is... that...') dan Hedging ('appears to') menghasilkan argumen C1 yang tajam sekaligus objektif."
    },
    "canDoChecklist": [
      "Mampu membedakan dan menggunakan Causative aktif (have/make + V1, get + to-V1) dan pasif (have/get + Object + V3).",
      "Mampu menyusun It-Cleft, Wh-Cleft, dan Reverse Wh-Cleft untuk penekanan retoris yang presisi dalam esai dan Speaking Part 3.",
      "Mampu menghindari kesalahan pola kata kerja pada Causative (\"have + V1\" vs \"get + to-V1\") dan penghubung \"that\" pada It-Cleft."
    ],
    "pocketAxioms": [
      "Rumus Causative: Have/Make + Orang + V1 | Get + Orang + to-V1 | Have/Get + Benda + V3.",
      "Rumus Cleft: It is/was + [Fokus] + that/who + [Sisa Klausa] | What + [Klausa] + is + [Fokus].",
      "Aturan Hedging Ilmiah: Ganti 'always/never/proves' dengan 'tends to / is likely to / suggests / appears to' dalam esai akademik."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Causative Aktif vs Pasif (Have, Get, Make, Let)",
        "explanation": "Ketika seseorang menyuruh, meminta, atau membayar pihak lain untuk mengerjakan sesuatu, bahasa Inggris memakai struktur Causative. Perhatikan perbedaan krusial antara pola aktif (pelaku disebut) dan pola pasif (fokus pada benda yang dikerjakan).",
        "formula": "Aktif: have/make/let + Agent + V1 | get + Agent + to-V1 || Pasif: have/get + Thing + V3",
        "examples": [
          {
            "sentence": "Before publication, the researchers had the statistical model verified independently.",
            "translation": "Sebelum publikasi, para peneliti meminta model statistiknya diverifikasi secara independen.",
            "note": "Objek 'the statistical model' dikenai tindakan (pasif), sehingga kata kerjanya berbentuk V3 ('verified')."
          },
          {
            "sentence": "The mentor had the intern revise the chart and got the designer to update the layout.",
            "translation": "Mentor meminta pemagang merevisi grafik dan meminta desainer memperbarui tata letaknya.",
            "note": "Setelah 'have + orang' gunakan V1 ('revise'); setelah 'get + orang' wajib memakai 'to-V1' ('to update')."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "She got the mechanic fix her car and had her passport renew.",
          "correctSentence": "She got the mechanic to fix her car and had her passport renewed.",
          "linguisticReason": "'Get + pelaku' menuntut 'to-V1' ('to fix'), sedangkan 'have + benda' menuntut V3 ('renewed')."
        }
      },
      {
        "stepNumber": "02",
        "title": "It-Cleft Sentences untuk Penekanan Argumen",
        "explanation": "Kalimat standar menempatkan informasi secara merata. Dengan It-Cleft ('It is/was + unsur fokus + that/who...'), Anda memindahkan satu argumen kunci ke sorotan utama. Struktur ini sangat efektif untuk membantah miskonsepsi atau menegaskan penyebab utama.",
        "formula": "It + is/was + [Unsur Fokus] + that / who + [Sisa Kalimat]",
        "examples": [
          {
            "sentence": "It is preventive healthcare, not emergency spending, that lowers long-term national costs.",
            "translation": "Layanan kesehatan preventiflah, bukan belanja darurat, yang menurunkan biaya nasional jangka panjang.",
            "note": "Menyorot 'preventive healthcare' secara kontras dan persuasif."
          },
          {
            "sentence": "It was only after the 2020 policy shift that electric transit adoption accelerated.",
            "translation": "Baru setelah perubahan kebijakan 2020 adopsi transportasi listrik mengalami percepatan.",
            "note": "It-Cleft dapat menonjolkan subjek, objek, maupun keterangan waktu/alasan."
          }
        ],
        "commonPitfall": "Memakai 'It is... what...' alih-alih 'It is... that/who...'. It-Cleft selalu dipasangkan dengan 'that' atau 'who'."
      },
      {
        "stepNumber": "03",
        "title": "Wh-Cleft (Pseudo-Cleft) & Reverse Wh-Cleft untuk Focalization",
        "explanation": "Wh-Cleft diawali oleh klausa 'What...' diikuti kata kerja 'to be' lalu unsur penekanan. Pola ini sangat alami baik dalam IELTS Speaking Part 3 maupun kalimat topik paragraf esai.",
        "formula": "What + Subject + Verb + is/was + [Fokus / Noun Phrase / (to) V1]",
        "examples": [
          {
            "sentence": "What distinguishes high-performing teams is transparent communication under pressure.",
            "translation": "Hal yang membedakan tim berkinerja tinggi adalah komunikasi yang transparan di bawah tekanan.",
            "note": "Klausa 'What distinguishes...' berfungsi sebagai subjek tunggal, diikuti 'is'."
          },
          {
            "sentence": "What policymakers need to prioritize is affordable teacher training.",
            "translation": "Hal yang perlu diprioritaskan pembuat kebijakan adalah pelatihan guru yang terjangkau.",
            "note": "Memberi penekanan tajam tanpa terdengar bertele-tele."
          }
        ],
        "commonPitfall": "Melupakan kata kerja penghubung 'is/was' setelah klausa 'What...'."
      },
      {
        "stepNumber": "04",
        "title": "Aplikasi Retorika Penekanan dalam Esai & Presentasi C1",
        "explanation": "Baik It-Cleft maupun Wh-Cleft (termasuk Reverse Wh-Cleft seperti \"Consistent urban planning is what distinguishes livable cities\") bekerja paling kuat ketika dipakai secara selektif untuk membantah anggapan keliru atau menyorot kesimpulan utama paragraf. Dalam IELTS Speaking Part 3, membuka jawaban abstrak dengan \"What strikes me most about...\" atau \"It is affordability, rather than speed alone, that...\" memberi jeda berpikir sekaligus langsung menampilkan struktur C1 yang natural.",
        "formula": "Reverse Wh-Cleft: [Fokus] + is/was + what + [Clause] | Kontras Tajam: It is [X], rather than [Y], that + [Verb]",
        "examples": [
          {
            "sentence": "Predictable departure intervals are what commuters value most in a regional rail service.",
            "translation": "Interval keberangkatan yang dapat diprediksi adalah hal yang paling dihargai penumpang pada layanan kereta regional.",
            "note": "Reverse Wh-Cleft meletakkan fokus utama di awal kalimat untuk penekanan kuat.",
            "isCorrect": true
          },
          {
            "sentence": "It is long-term maintenance funding, rather than initial construction alone, that sustains public infrastructure.",
            "translation": "Pendanaan pemeliharaan jangka panjanglah, bukan sekadar pembangunan awal, yang menopang infrastruktur publik.",
            "note": "It-Cleft kontras (\"rather than...\") sangat tajam untuk tesis IELTS Writing Task 2.",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Memakai Cleft Sentence di setiap kalimat dalam satu paragraf sehingga tulisan terasa dramatis berlebihan; batasi 1-2 kali di titik argumen kunci."
      }
    ],
    "examBridge": {
      "ieltsApplication": "Kombinasi Cleft Sentences untuk penekanan argumen dan Academic Hedging yang proporsional mendukung fleksibilitas struktur serta ketajaman posisi pada kriteria Grammatical Range and Accuracy dan Task Response di IELTS Writing Task 2.",
      "toeflApplication": "TOEFL iBT 2026 (Academic Discussion dan Build a Sentence, skala 1.0-6.0) menguji pola Causative ('have + benda + V3' vs 'get + orang + to-V1') dan penyajian klaim akademik yang terukur.",
      "scoringImpact": "Memperkaya kendali penekanan informasi dan kedewasaan nada argumentasi pada level C1."
    },
    "goldenRules": [
      "Bedakan Causative aktif (have/make + orang + V1; get + orang + to-V1) dengan Causative pasif (have/get + benda + V3).",
      "Gunakan \"It is/was... that/who...\" (bukan \"what\") untuk It-Cleft, dan pastikan ada \"is/was\" pada Wh-Cleft.",
      "Gunakan Cleft Sentences secara selektif (1-2 kali per esai/jawaban) agar sorotan retorisnya tetap tajam dan natural."
    ],
    "questions": [
      {
        "id": "q-mc1c-1",
        "category": "Exam Readiness",
        "difficulty": "Menengah",
        "question": "The research institute had its laboratory instruments ______ before the international audit.",
        "options": [
          "calibrated",
          "calibrating",
          "calibrate",
          "to calibrate"
        ],
        "correctAnswer": "calibrated",
        "explanation": "Pola Causative pasif ('have + benda + V3') menuntut Past Participle 'calibrated' karena instrumen tersebut dikalibrasi oleh teknisi.",
        "ruleReference": "Modul 47: Causative Pasif (Have + Thing + V3)",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-mc1c-2",
        "category": "Exam Readiness",
        "difficulty": "Menengah",
        "question": "After several negotiations, the startup finally got two veteran engineers ______ the architecture.",
        "options": [
          "to review",
          "reviewing",
          "review",
          "reviewed"
        ],
        "correctAnswer": "to review",
        "explanation": "Pola Causative aktif dengan 'get + pelaku (two veteran engineers)' selalu menggunakan To-Infinitive ('to review').",
        "ruleReference": "Modul 47: Causative Aktif (Get + Agent + To-V1)",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-mc1c-3",
        "category": "Exam Readiness",
        "difficulty": "Menengah",
        "question": "It is consistent daily feedback, rather than occasional cramming, ______ produces lasting fluency.",
        "options": [
          "that",
          "whom",
          "what",
          "which is"
        ],
        "correctAnswer": "that",
        "explanation": "Struktur baku It-Cleft memakai penghubung 'that' (atau 'who' untuk orang), bukan 'what'.",
        "ruleReference": "Modul 47: It-Cleft Sentences",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-mc1c-4",
        "category": "Exam Readiness",
        "difficulty": "Lanjutan",
        "question": "______ most urban planners overlook is the last-mile accessibility of commuter stations.",
        "options": [
          "Which",
          "What",
          "It is",
          "That"
        ],
        "correctAnswer": "What",
        "explanation": "Wh-Cleft diawali 'What + Subject + Verb + is + fokus' untuk menyorot gagasan utama di akhir kalimat.",
        "ruleReference": "Modul 47: Wh-Cleft Sentences",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-mc1c-5",
        "category": "Exam Readiness",
        "difficulty": "Lanjutan",
        "question": "Pilih kalimat Reverse Wh-Cleft yang tepat untuk menyorot unsur fokus di awal kalimat:",
        "options": [
          "Affordable teacher training is that policymakers should prioritize first.",
          "Affordable teacher training is what policymakers should prioritize first.",
          "Affordable teacher training what policymakers should prioritize first.",
          "What affordable teacher training is that policymakers should prioritize first."
        ],
        "correctAnswer": "Affordable teacher training is what policymakers should prioritize first.",
        "explanation": "Reverse Wh-Cleft mengikuti pola [Fokus] + is/was + what + [Subject + Verb] (\"Affordable teacher training is what policymakers should prioritize first\").",
        "ruleReference": "Modul 47: Reverse Wh-Cleft & Focalization",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-mc1c-6",
        "category": "Exam Readiness",
        "difficulty": "Lanjutan",
        "question": "The new regulation made logistics companies ______ their packaging emissions annually.",
        "options": [
          "disclosed",
          "to disclose",
          "disclosing",
          "disclose"
        ],
        "correctAnswer": "disclose",
        "explanation": "Causative aktif 'make + agent' selalu diikuti Bare Infinitive (V1 murni: 'disclose'), tanpa 'to'.",
        "ruleReference": "Modul 47: Causative Make + Agent + V1",
        "errorTag": "VERB-PATTERN"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-mc1c-1",
        "flawedSentence": "It is poor time management what prevents many capable candidates from finishing Task 2.",
        "flawLocation": "what",
        "correctedSentence": "It is poor time management that prevents many capable candidates from finishing Task 2.",
        "linguisticExplanation": "It-Cleft wajib menggunakan 'that' (bukan 'what') untuk menghubungkan unsur fokus dengan sisa klausa.",
        "errorTag": "CLAUSE-ORDER",
        "acceptedFixes": [
          "It's poor time management that prevents many capable candidates from finishing Task 2.",
          "It is poor time management that prevents many capable candidates from finishing Task 2"
        ]
      },
      {
        "id": "ec-mc1c-2",
        "flawedSentence": "The dean had the committee to revise the scholarship rubric before Friday.",
        "flawLocation": "to revise",
        "correctedSentence": "The dean had the committee revise the scholarship rubric before Friday.",
        "linguisticExplanation": "Causative aktif 'have + pelaku' menggunakan V1 murni ('revise'), bukan To-Infinitive (kecuali jika memakai 'got').",
        "errorTag": "VERB-PATTERN",
        "acceptedFixes": [
          "The dean had the committee revise the scholarship rubric before Friday"
        ]
      }
    ]
  },
  {
    "id": "modul-c1-absolute-register",
    "stageNumber": 5,
    "stageName": "Fase 5: Advanced & Academic Mastery (CEFR C1)",
    "categoryKey": "Exam Readiness",
    "moduleNumber": 48,
    "title": "Absolute Structures & C1 Academic Register Synthesis",
    "subtitle": "Modul Pengayaan C1: frasa partisipel mandiri (Nominative Absolute & With-Absolutes), tangga transformasi register, dan sintesis kompleks alami",
    "levelBadge": "Fase 5 (C1) · Modul 48",
    "estimatedMinutes": 25,
    "usedInExams": [
      "IELTS Reading",
      "IELTS Writing T2",
      "TOEFL 2026 Academic Discussion"
    ],
    "prerequisite": "Modul 47 (Causatives & Cleft Sentences (It-Cleft & Wh-Cleft))",
    "isOptionalEnrichment": true,
    "freeProductionPrompt": {
      "instruction": "Tulis 2-3 kalimat akademik C1 yang menggabungkan: (1) satu Absolute Structure (\"With urban density rising,...\" atau \"The audit having been completed,...\"), dan (2) satu kalimat register akademik C1 yang menyintesiskan nominalisasi lugas + hedging alami.",
      "exampleStarter": "With urban density rising across Southeast Asia, municipal planners must expand rapid transit capacity. All safety checks having been completed, the coastal rail bridge opened to commuters on Monday. These findings suggest that targeted subsidies may accelerate clean-energy adoption.",
      "rubricChecks": [
        "Absolute Structure memiliki subjek partisipelnya sendiri yang terpisah dari subjek klausa induk dan bebas dari finite verb liar.",
        "Transformasi register terasa formal, padat, dan alami (tanpa frasa berbelit atau zombie nouns berlebihan).",
        "Klaim akademik disandingkan dengan hedging terukur dan tanda baca koma yang presisi."
      ],
      "targetSentenceCount": 2
    },
    "mentalModelIntro": "Selamat datang di modul Pengayaan C1 penutup! Jika 45 modul wajib sudah membekalimu seluruh struktur inti untuk menulis dan berbicara secara akurat, modul pengayaan ini melatih dua keahlian puncak bagi pembelajar yang membidik skor sangat tinggi (IELTS lanjutan & TOEFL iBT 2026 skala 5.5-6.0) serta pemahaman bacaan jurnal kelas atas.\n\nKamu akan menguasai Absolute Structures (konstruksi partisipel mandiri yang membawa subjeknya sendiri seperti \"With urban density rising,...\" sehingga kebal dari Dangling Modifier), tangga transformasi register dari gaya obrolan ke gaya akademik C1, serta seni menyintesiskan struktur kompleks secara proporsional tanpa kehilangan kejelasan.",
    "coreConceptSummary": "Absolute Structure (Nominative Absolute) adalah frasa modifikasi mandiri yang membawa Subjek gramatikalnya sendiri + Participle (V-ing / V3 / having been V3) atau pelengkap tanpa kata kerja finitis, lalu dipisahkan koma dari klausa induk (\"The audit having been finalized, the board released its report\"). Versi modern yang sangat produktif untuk esai adalah With-Absolute (\"With urban temperatures rising, cities need wider tree canopies\").\n\nDi tingkat C1, penguasaan register berarti mampu memindahkan satu gagasan mulus melintasi tangga Informal -> Standar -> Akademik C1 dengan menyintesiskan pilihan verba presisi, nominalisasi terukur, kohesi Theme-Rheme, dan hedging tanpa membuat kalimat menjadi kaku atau terlalu panjang.",
    "decisionTree": [
      {
        "step": "Langkah 1: Cek Apakah Subjek Frasa Pembuka Berbeda dari Subjek Induk",
        "question": "Apakah pelaku di frasa latar belakang BERBEDA dari subjek kalimat utama?",
        "branches": [
          {
            "condition": "Subjek SAMA (mis. peneliti mengevaluasi data, lalu peneliti menulis laporan)",
            "outcome": "Gunakan Participle Clause biasa (Modul 45)",
            "rule": "Contoh: \"Having reviewed the figures, the researchers revised the model.\""
          },
          {
            "condition": "Subjek BERBEDA (mis. dana disetujui, lalu proyek dimulai)",
            "outcome": "Gunakan Absolute Structure (cantumkan subjek mandirinya!)",
            "rule": "Contoh: \"The funding having been approved, construction began in March.\" atau \"With funding secured, construction began.\""
          }
        ]
      },
      {
        "step": "Langkah 2: Uji Keterbacaan Sintesis C1",
        "question": "Apakah kalimat panjangmu tetap jelas dibaca dalam sekali tarikan napas?",
        "branches": [
          {
            "condition": "Ya: maksimal 1-2 teknik C1 berpadu rapi per kalimat",
            "outcome": "Sintesis C1 matang dan alami",
            "rule": "Contoh: \"With housing costs climbing, targeted transit subsidies appear to improve workforce mobility.\""
          },
          {
            "condition": "Terlalu padat (3+ klausa bertumpuk + zombie nouns)",
            "outcome": "Pecah menjadi dua kalimat ber-Theme-Rheme",
            "rule": "Kejelasan selalu mengalahkan pamer kerumitan semata."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "Cities are getting super crowded, so the government really needs to build better trains.",
      "standard": "Because urban density is rising quickly, city governments need to expand public rail networks.",
      "academicHigh": "With urban density rising steadily, municipal authorities face growing pressure to expand high-capacity rail infrastructure.",
      "analysis": "With-Absolute (\"With urban density rising steadily,\") memadatkan latar belakang sebab-akibat dengan elegan, lalu dipadukan dengan kosakata akademik yang tetap lugas."
    },
    "canDoChecklist": [
      "Mampu membentuk dan membaca Nominative Absolute serta With-Absolute tanpa kesalahan finite verb.",
      "Mampu mentransformasi kalimat dari register informal ke standar lalu ke akademik C1 secara alami.",
      "Mampu mensintesiskan berbagai struktur C1 secara seimbang tanpa mengorbankan kejernihan makna."
    ],
    "pocketAxioms": [
      "Absolute Structure = [Subjek Mandiri + Participle V-ing/V3] (atau \"With + Noun + V-ing/V3\"), dipisah koma dari induk kalimat.",
      "Larangan di Absolute Structure: JANGAN masukkan finite verb (\"was/is/were\") di dalam frasa absolut (\"With prices rising\", bukan \"With prices are rising\").",
      "Kunci sintesis C1: padukan 1-2 struktur lanjutan secara selektif agar tulisan tetap tajam, objektif, dan enak dibaca."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Absolute Structures (Nominative Absolute & With-Absolutes: \"With urban density rising,...\")",
        "explanation": "Pada Modul 45, kamu belajar bahwa Participle Clause biasa menuntut subjek yang SAMA dengan klausa induk agar tidak menjadi Dangling Modifier. Bagaimana jika latar belakang kalimat memiliki subjek BERBEDA dari induk kalimat? Gunakan Absolute Structure! Struktur ini membawa subjeknya sendiri + Participle (V-ing untuk aktif, V3 untuk pasif, atau \"having been + V3\" untuk aksi pasif yang selesai lebih dulu), tanpa kata kerja finitis (is/was/were). Dalam esai IELTS dan TOEFL iBT 2026, bentuk With-Absolute (\"With + Noun + V-ing/V3\") adalah varian paling alami dan sering dipakai di teks akademik modern.",
        "formula": "[Noun + V-ing / V3 / having been V3], [Independent Clause]  |  With + [Noun] + [V-ing / V3 / Adj], [Independent Clause]",
        "examples": [
          {
            "sentence": "With urban density rising across coastal megacities, efficient public transit has become indispensable.",
            "translation": "Dengan meningkatnya kepadatan perkotaan di kota-kota besar pesisir, transportasi umum yang efisien menjadi sangat penting.",
            "note": "With-Absolute aktif (\"With + urban density + rising\"), diikuti koma dan klausa induk bersubjek berbeda (\"efficient public transit\").",
            "isCorrect": true
          },
          {
            "sentence": "All baseline measurements having been verified, the research consortium released its annual climate report.",
            "translation": "Setelah seluruh pengukuran dasar diverifikasi, konsorsium penelitian merilis laporan iklim tahunannya.",
            "note": "Nominative Absolute pasif perfek: subjek frasa (\"All baseline measurements\") berbeda dari subjek induk (\"the research consortium\") tanpa dangling modifier.",
            "isCorrect": true
          },
          {
            "sentence": "Weather conditions permitting, the coastal survey team will deploy the buoys at dawn.",
            "translation": "Apabila kondisi cuaca memungkinkan, tim survei pesisir akan memasang pelampung saat fajar.",
            "note": "Absolute phrase ringkas yang sangat umum dalam tulisan formal dan laporan.",
            "isCorrect": true
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "With housing costs are rising rapidly, young graduates struggle to live near city centers.",
          "correctSentence": "With housing costs rising rapidly, young graduates struggle to live near city centers.",
          "linguisticReason": "Preposisi \"With\" tidak boleh diikuti klausa ber-finite verb (\"are rising\"); hapus \"are\" sehingga menjadi With-Absolute (\"With housing costs rising rapidly,\")."
        }
      },
      {
        "stepNumber": "02",
        "title": "Transformasi Register: Informal -> Standar -> Akademik C1",
        "explanation": "Menaikkan register tulisan ke level C1 bukan berarti mengganti setiap kata dengan istilah kamus yang langka dan sulit dipahami. Transformasi register yang autentik bertumpu pada empat penyesuaian terukur: (1) mengganti kata kabur dan kolokial (\"a lot of\", \"really bad\", \"get rid of\") dengan verba dan nomina spesifik (\"substantial\", \"detrimental\", \"eliminate\"); (2) membuang kontraksi dan subjek personal tak perlu (\"I think you can see that...\"); (3) memadatkan klausa latar menjadi frasa nominal atau absolut yang lugas; dan (4) menjaga akurasi kolokasi.",
        "formula": "Informal (Personal + Kolokial) -> Standar (Netral + Jelas) -> Akademik C1 (Objektif + Padat + Terukur)",
        "examples": [
          {
            "sentence": "Informal: Lots of people think phones totally ruin kids' sleep.",
            "translation": "Banyak orang mengira ponsel benar-benar merusak tidur anak.",
            "note": "Mengandung penguat emosional (\"lots of\", \"totally\") dan klaim absolut.",
            "isCorrect": true
          },
          {
            "sentence": "Standar: Many parents believe that late-night smartphone use harms children's sleep quality.",
            "translation": "Banyak orang tua meyakini bahwa penggunaan ponsel larut malam mengganggu kualitas tidur anak.",
            "note": "Netral, jelas, dan sudah layak untuk esai tingkat menengah-atas.",
            "isCorrect": true
          },
          {
            "sentence": "Akademik C1: Growing evidence suggests that prolonged nighttime screen exposure tends to disrupt adolescent sleep cycles.",
            "translation": "Bukti yang berkembang mengindikasikan bahwa paparan layar larut malam yang berkepanjangan cenderung mengganggu siklus tidur remaja.",
            "note": "Objektif, berkolokasi presisi (\"prolonged exposure\", \"disrupt sleep cycles\"), dan berpagar hedging (\"suggests\", \"tends to\").",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Mencampur register formal dengan ungkapan kasual dalam satu kalimat (\"With macroeconomic volatility escalating, policymakers gotta fix stuff fast\")."
      },
      {
        "stepNumber": "03",
        "title": "Sintesis Struktur Kompleks Alami untuk IELTS & TOEFL iBT 2026 (Skala 5.5-6.0)",
        "explanation": "Keahlian puncak seorang penulis C1 bukanlah menjejalkan semua struktur rumit (inversi + cleft + absolute + nominalisasi) ke dalam satu kalimat 60 kata. Justru sebaliknya: sintesis alami berarti mengatur ritme paragraf. Buka dengan kalimat topik tajam, kembangkan mekanisme sebab-akibat dengan satu atau dua struktur kompleks terukur (mis. With-Absolute + hedging atau Reduced Relative + paralelisme), lalu tutup dengan kalimat ringkas yang menancap kuat. Pendekatan selektif inilah yang paling dihargai penilai manusia maupun sistem evaluasi otomatis pada IELTS lanjutan dan TOEFL iBT 2026.",
        "formula": "Ritme Paragraf C1: [Kalimat Topik Tajam] -> [Sintesis 1-2 Struktur Kompleks + Hedging] -> [Contoh Konkret] -> [Penutup Ringkas]",
        "examples": [
          {
            "sentence": "With municipal budgets tightening, cities must prioritize investments that yield both ecological and economic returns. Expanding urban tree cover, for instance, tends to lower summer cooling demand while improving neighborhood air quality.",
            "translation": "Dengan mengetatnya anggaran kota, pemerintah kota harus memprioritaskan investasi yang menghasilkan manfaat ekologis sekaligus ekonomi. Memperluas tutupan pohon kota, misalnya, cenderung menurunkan kebutuhan pendinginan musim panas sekaligus meningkatkan kualitas udara lingkungan.",
            "note": "Memadukan With-Absolute, Defining Relative Clause, paralelisme (\"both... and\"), Gerund subject, dan hedging (\"tends to\") secara sangat natural dan mudah dibaca.",
            "isCorrect": true
          }
        ],
        "commonPitfall": "Membuat satu kalimat melebihi 45-50 kata dengan terlalu banyak klausa bertingkat sehingga pembaca kehilangan subjek utama kalimat."
      }
    ],
    "examBridge": {
      "ieltsApplication": "Absolute Structures selektif dan kontrol register akademik yang konsisten membantu membedakan tulisan tingkat lanjutan pada IELTS Academic Writing serta mempercepat pemahaman teks kompleks di IELTS Reading.",
      "toeflApplication": "TOEFL iBT 2026 Academic Discussion (10 menit) dan Academic Reading Passage (skala 5.5-6.0) menuntut pengenalan struktur padat seperti Nominative/With-Absolute dan kontrol register akademik formal.",
      "scoringImpact": "Menjadi penyempurnaan pengayaan C1 bagi pembelajar yang sudah mantap di seluruh 45 modul wajib."
    },
    "goldenRules": [
      "Gunakan Absolute Structure ([Noun + V-ing/V3] atau \"With + Noun + V-ing/V3\") ketika subjek frasa latar berbeda dari subjek klausa induk.",
      "Jangan pernah memasukkan kata kerja finitis (is/are/was/were) di dalam frasa \"With-Absolute\".",
      "Jaga sintesis C1 tetap selektif dan jernih: kombinasikan 1-2 struktur lanjutan per kalimat tanpa mengorbankan keterbacaan."
    ],
    "questions": [
      {
        "id": "q-mc1abs-1",
        "category": "Exam Readiness",
        "difficulty": "Lanjutan",
        "question": "_____ across major metropolitan corridors, municipal agencies are accelerating electric bus procurement.",
        "options": [
          "With commuter demand is rising",
          "With commuter demand rising",
          "With commuter demand rises",
          "Commuter demand rises"
        ],
        "correctAnswer": "With commuter demand rising",
        "explanation": "With-Absolute menuntut struktur [With + Noun + Participle (V-ing/V3)] tanpa finite verb (\"is\"). \"With commuter demand rising\" tepat secara gramatikal.",
        "ruleReference": "Modul 48: With-Absolute Structure",
        "errorTag": "FRAGMENT-RUNON"
      },
      {
        "id": "q-mc1abs-2",
        "category": "Exam Readiness",
        "difficulty": "Lanjutan",
        "question": "Select the sentence that uses a Nominative Absolute cleanly WITHOUT creating a Dangling Modifier or Comma Splice:",
        "options": [
          "All laboratory instruments were calibrated, the engineers began the acoustic test.",
          "Calibrating all laboratory instruments, the acoustic test began promptly at nine.",
          "All laboratory instruments having been calibrated, the engineers began the acoustic test.",
          "With all laboratory instruments were calibrated, the engineers began the acoustic test."
        ],
        "correctAnswer": "All laboratory instruments having been calibrated, the engineers began the acoustic test.",
        "explanation": "\"All laboratory instruments having been calibrated\" adalah Nominative Absolute sah dengan subjek mandirinya sendiri tanpa finite verb, sehingga bebas dari comma splice dan dangling modifier.",
        "ruleReference": "Modul 48: Nominative Absolute vs Comma Splice",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-mc1abs-3",
        "category": "Exam Readiness",
        "difficulty": "Lanjutan",
        "question": "Manakah transformasi register Akademik C1 yang paling natural, objektif, dan bebas zombie nouns dari kalimat: \"Lots of cities are way too hot now because they cut down too many trees\"?",
        "options": [
          "Urban heat islands have intensified in many cities largely due to extensive tree-canopy loss.",
          "The intensification of the heatness of urban areas is the achievement of the cutting down of trees.",
          "Cities are super hot right now because everybody chopped down lots of trees.",
          "Cutting trees proves 100% that every city always becomes unbearably hot."
        ],
        "correctAnswer": "Urban heat islands have intensified in many cities largely due to extensive tree-canopy loss.",
        "explanation": "Opsi pertama memadukan register akademik yang lugas, kolokasi akurat (\"urban heat islands\", \"tree-canopy loss\"), dan hedging proporsional (\"in many cities\", \"largely\") tanpa berbelit.",
        "ruleReference": "Modul 48: Transformasi Register Akademik C1",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-mc1abs-4",
        "category": "Exam Readiness",
        "difficulty": "Lanjutan",
        "question": "Weather conditions _____, the botanical survey team will map the upper ridge tomorrow morning.",
        "options": [
          "permit",
          "permitted to",
          "are permitting",
          "permitting"
        ],
        "correctAnswer": "permitting",
        "explanation": "Pada Nominative Absolute aktif (\"Weather conditions permitting,\"), kata kerja berbentuk Present Participle (\"permitting\"), bukan finite verb (\"permit\" / \"are permitting\").",
        "ruleReference": "Modul 48: Present Participle pada Nominative Absolute",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-mc1abs-5",
        "category": "Exam Readiness",
        "difficulty": "Lanjutan",
        "question": "Pilih kalimat sintesis C1 yang paling tepat menjaga konsistensi register formal sekaligus kejelasan struktur:",
        "options": [
          "With tuition costs escalating, I guess universities should totally give way more scholarships.",
          "With tuition costs escalating, universities face growing pressure to expand need-based financial aid.",
          "With tuition costs are escalating, universities face growing pressure to expand need-based financial aid.",
          "Tuition costs escalating, and universities face growing pressure to expand need-based financial aid."
        ],
        "correctAnswer": "With tuition costs escalating, universities face growing pressure to expand need-based financial aid.",
        "explanation": "Memadukan With-Absolute yang sah (\"With tuition costs escalating,\") dengan register konsisten dan klausa induk lugas tanpa kesalahan finite verb atau konjungsi ganda.",
        "ruleReference": "Modul 48: Sintesis Struktur & Konsistensi Register C1",
        "errorTag": "CLAUSE-ORDER"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-mc1abs-1",
        "flawedSentence": "With energy prices are rising steadily, households are investing in roof insulation.",
        "flawLocation": "are rising",
        "correctedSentence": "With energy prices rising steadily, households are investing in roof insulation.",
        "linguisticExplanation": "Setelah preposisi \"With\" pada With-Absolute, gunakan langsung participle \"rising\" tanpa kata kerja bantu \"are\".",
        "acceptedVariations": [
          "Because energy prices are rising steadily, households are investing in roof insulation."
        ],
        "acceptedFixes": [
          "With energy prices rising steadily, households are investing in roof insulation",
          "Because energy prices are rising steadily, households are investing in roof insulation"
        ],
        "errorTag": "FRAGMENT-RUNON"
      },
      {
        "id": "ec-mc1abs-2",
        "flawedSentence": "The final grant was approved, the clinic launched its mobile screening program.",
        "flawLocation": "The final grant was approved,",
        "correctedSentence": "The final grant having been approved, the clinic launched its mobile screening program.",
        "linguisticExplanation": "Dua klausa ber-finite verb yang hanya dipisah koma adalah Comma Splice. Ubah bagian pertama menjadi Nominative Absolute (\"The final grant having been approved,\" atau \"With the final grant approved,\").",
        "acceptedVariations": [
          "With the final grant approved, the clinic launched its mobile screening program.",
          "Once the final grant was approved, the clinic launched its mobile screening program."
        ],
        "acceptedFixes": [
          "The final grant having been approved, the clinic launched its mobile screening program",
          "With the final grant approved, the clinic launched its mobile screening program",
          "Once the final grant was approved, the clinic launched its mobile screening program"
        ],
        "errorTag": "FRAGMENT-RUNON"
      },
      {
        "id": "ec-mc1abs-3",
        "flawedSentence": "Time permits, the seminar moderator will invite three additional questions from the floor.",
        "flawLocation": "Time permits,",
        "correctedSentence": "Time permitting, the seminar moderator will invite three additional questions from the floor.",
        "linguisticExplanation": "\"Time permits\" adalah klausa finitis yang memicu Comma Splice jika diikuti koma. Ubah menjadi Nominative Absolute \"Time permitting,\" (atau \"If time permits,\").",
        "acceptedVariations": [
          "If time permits, the seminar moderator will invite three additional questions from the floor."
        ],
        "acceptedFixes": [
          "Time permitting, the seminar moderator will invite three additional questions from the floor",
          "If time permits, the seminar moderator will invite three additional questions from the floor"
        ],
        "errorTag": "CLAUSE-ORDER"
      }
    ]
  }
];
