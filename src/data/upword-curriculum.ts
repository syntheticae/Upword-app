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
  prerequisite?: string;
  isOptionalEnrichment?: boolean;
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
    "id": "modul-01-subject-pronouns",
    "stageNumber": 1,
    "stageName": "Fase 1: Foundation (CEFR A1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 1,
    "title": "Subject Pronouns: I, You, He, She, It, We, They",
    "subtitle": "Mengenali pelaku kalimat sehari-hari, aturan wajib subjek, pengecualian kalimat perintah, dan huruf kapital I",
    "levelBadge": "Fase 1 (A1) · Modul 01",
    "estimatedMinutes": 15,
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
      "toeflApplication": "Pada TOEFL iBT 2026 (Build a Sentence dan Write an Email, skala 1.0-6.0) serta TOEFL ITP (skala 310-677), kalimat tanpa subjek termasuk kesalahan struktur mendasar.",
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
        "ruleReference": "Modul 01: Subject Pronouns",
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
        "ruleReference": "Modul 01: Subject Pronoun It untuk Benda Tunggal",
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
        "ruleReference": "Modul 01: Subject Pronoun They untuk Benda Jamak",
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
        "ruleReference": "Modul 01: Aturan Wajib Subjek",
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
        "ruleReference": "Modul 01: Subjek Gabungan (Compound Subject)",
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
    "moduleNumber": 2,
    "title": "Object Pronouns: me, him, her, us, them & Uji Buang Nama",
    "subtitle": "Kata ganti penerima aksi setelah kata kerja dan kata depan (preposisi), serta cara cepat memilih I vs me",
    "levelBadge": "Fase 1 (A1) · Modul 02",
    "estimatedMinutes": 15,
    "prerequisite": "Modul 01 (Subject Pronouns: I, You, He, She, It, We, They)",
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
      "toeflApplication": "Pada TOEFL iBT 2026 (Build a Sentence, skala 1.0-6.0) dan TOEFL ITP Structure (skala 310-677), kesalahan kasus pronoun seperti 'between you and I' atau 'to she' sering diuji.",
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
        "ruleReference": "Modul 02: Object Pronoun Setelah Preposisi",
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
        "ruleReference": "Modul 02: Object Pronoun Setelah Kata Kerja",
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
        "ruleReference": "Modul 02: Preposisi Between + Object Pronoun",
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
        "ruleReference": "Modul 02: Pasangan We -> Us",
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
        "ruleReference": "Modul 02: Uji Buang Nama pada Objek Gabungan",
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
    "moduleNumber": 3,
    "title": "Subjek Penopang Sehari-hari: It is & There is/are",
    "subtitle": "Menyatakan cuaca, jam, hari, jarak dengan 'It is' serta keberadaan benda dengan 'There is / There are'",
    "levelBadge": "Fase 1 (A1) · Modul 03",
    "estimatedMinutes": 15,
    "prerequisite": "Modul 02 (Object Pronouns: me, him, her, us, them & Uji Buang Nama)",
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
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Take an Interview, skala 1.0-6.0) serta TOEFL ITP (skala 310-677) menuntut struktur subjek penopang yang lengkap dan kesesuaian tunggal/jamak pada 'There is/are'.",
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
        "ruleReference": "Modul 03: Subjek Penopang It untuk Waktu",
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
        "ruleReference": "Modul 03: There are untuk Benda Jamak",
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
        "ruleReference": "Modul 03: Anti-Pola 'In my room has'",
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
        "ruleReference": "Modul 03: Subjek Penopang It untuk Cuaca",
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
        "ruleReference": "Modul 03: Kalimat Tanya Is There / Are There",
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
    "moduleNumber": 4,
    "title": "Kata Kerja To Be (Am, Is, Are, Was, Were) & Kalimat Nominal vs Verbal",
    "subtitle": "Menghubungkan subjek dengan sifat, profesi, atau lokasi serta memisahkannya dari kata kerja tindakan",
    "levelBadge": "Fase 1 (A1) · Modul 04",
    "estimatedMinutes": 20,
    "prerequisite": "Modul 03 (Subjek Penopang Sehari-hari: It is & There is/are)",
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
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Write an Email, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) secara konsisten menguji perbedaan kalimat nominal (memakai To Be) dan kalimat verbal.",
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
        "ruleReference": "Modul 04: Subjek Jamak dengan To Be",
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
        "ruleReference": "Modul 04: Pemisahan Kalimat Verbal vs Nominal",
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
        "ruleReference": "Modul 04: To Be Lampau Was vs Were",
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
        "ruleReference": "Modul 04: Kalimat Nominal dengan Kata Sifat",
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
    "moduleNumber": 5,
    "title": "Simple Present & Kesesuaian Subjek-Predikat Dasar (-s/-es)",
    "subtitle": "Menyelaraskan subjek tunggal vs jamak, ejaan akhiran -s/-es/-ies, dan kata ganti seperti everyone",
    "levelBadge": "Fase 1 (A1) · Modul 05",
    "estimatedMinutes": 20,
    "prerequisite": "Modul 04 (Kata Kerja To Be (Am, Is, Are, Was, Were) & Kalimat Nominal vs Verbal)",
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
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Write an Email, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) secara rutin menguji kecocokan subjek tunggal/jamak termasuk dengan frasa penjelas di tengah kalimat.",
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
        "ruleReference": "Modul 05: Akhiran -s untuk Subjek Tunggal",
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
        "ruleReference": "Modul 05: Kesesuaian Kata Each (Tunggal)",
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
        "ruleReference": "Modul 05: Subjek Inti vs Frasa Penjelas",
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
        "ruleReference": "Modul 05: Everyone Selalu Tunggal",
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
    "moduleNumber": 6,
    "title": "Kata Kerja Bantu DO, DOES, DID: Negasi, Tanya, & Penekanan",
    "subtitle": "Membuat kalimat tidak dan pertanyaan dengan do/does/did serta menjaga kata kerja utama tetap bentuk dasar (V1)",
    "levelBadge": "Fase 1 (A1) · Modul 06",
    "estimatedMinutes": 20,
    "prerequisite": "Modul 05 (Simple Present & Kesesuaian Subjek-Predikat Dasar (-s/-es))",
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
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Take an Interview, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) sering menguji pasangan kata kerja bantu do/does/did dengan kata kerja dasar V1.",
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
        "ruleReference": "Modul 06: V1 Polos Setelah Did Not",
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
        "ruleReference": "Modul 06: Pertanyaan dengan Does",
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
        "ruleReference": "Modul 06: Penekanan dengan Did",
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
        "ruleReference": "Modul 06: Negasi dengan Does Not + V1",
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
    "moduleNumber": 7,
    "title": "Kata Tanya Inti (5W1H) & Struktur Pertanyaan Dasar",
    "subtitle": "Menggali informasi dengan What, Who, Where, When, Why, How dan pola Yes/No questions",
    "levelBadge": "Fase 1 (A1) · Modul 07",
    "estimatedMinutes": 20,
    "prerequisite": "Modul 06 (Kata Kerja Bantu DO, DOES, DID: Negasi, Tanya, & Penekanan)",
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
    "coreConceptSummary": "Pertanyaan bahasa Inggris terbagi atas dua kelompok besar: Information Questions (WH-Questions) yang menuntut jawaban berupa data informasi lengkap, dan Yes/No Questions yang menuntut konfirmasi ya atau tidak.\n\nDalam membentuk pertanyaan dasar dengan kata kerja to be, bahasa Inggris menerapkan Inversion (pembalikan): posisi kata kerja bantu to be (am, is, are) dipindahkan ke depan mendahului subjek. Formula dasar WH-Questions adalah: Question Word + To Be + Subject + Complement. Sedangkan Yes/No Questions dibentuk dengan: To Be + Subject + Complement.",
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
      "Mampu menyusun kalimat tanya sederhana dengan membalik posisi subjek dan to be (Am I? Is he? Are they?).",
      "Mampu menjawab Yes/No questions menggunakan pola Short Answers yang baku (Yes, he is / No, they aren't).",
      "Memahami pola intonasi naik untuk Yes/No questions dan intonasi turun untuk WH-questions."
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
      },
      {
        "stepNumber": "04",
        "title": "Intonasi Pertanyaan: Pola Nada Naik (Rising) vs Turun (Falling)",
        "explanation": "Intonasi suara memberi petunjuk kepada pendengar mengenai tipe pertanyaan yang sedang diajukan. Pada Yes/No Questions, nada suara naik di akhir kalimat (Rising Intonation). Pada WH-Questions, nada suara justru menurun di akhir kalimat (Falling Intonation).",
        "formula": "Yes/No Questions -> Nada Naik di Akhir (↗) | WH-Questions -> Nada Turun di Akhir (↘)",
        "examples": [
          {
            "sentence": "Are you ready to present your slides? (↗)",
            "translation": "Apakah Anda siap mempresentasikan salindia Anda?",
            "note": "Intonasi suara dinaikkan pada kata terakhir (slides)."
          },
          {
            "sentence": "What time does the presentation conclude? (↘)",
            "translation": "Pukul berapa presentasi tersebut berakhir?",
            "note": "Intonasi suara diturunkan secara mantap pada kata terakhir (conclude)."
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "Pada IELTS Speaking, memahami struktur pertanyaan dan membedakan maksud kata tanya mendukung respons yang relevan pada kriteria Fluency and Coherence serta Grammatical Range and Accuracy.",
      "toeflApplication": "TOEFL iBT 2026 (Take an Interview dan Listen and Choose a Response, skala 1.0-6.0) serta TOEFL ITP Listening (skala 310-677) menuntut pemahaman cepat terhadap pola pertanyaan langsung maupun klarifikasi.",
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
        "ruleReference": "Modul 07: Question Word Who for Persons",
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
        "ruleReference": "Modul 07: WH-Question Inversion Structure",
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
        "ruleReference": "Modul 07: Short Answer Subject Concord",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-m00d-4",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Bagaimanakah pola intonasi suara yang lazim pada kalimat tanya berawalan kata WH (seperti \"What is your name?\")?",
        "options": [
          "Intonasi berbisik",
          "Intonasi menurun di akhir kalimat (Falling Intonation)",
          "Intonasi melengking naik tajam di akhir kalimat",
          "Intonasi datar tanpa dinamika sama sekali"
        ],
        "correctAnswer": "Intonasi menurun di akhir kalimat (Falling Intonation)",
        "explanation": "Secara fonetik, pertanyaan terbuka berawalan kata tanya WH (What, Where, When, dll) menggunakan pola intonasi menurun (Falling Intonation) di akhir kalimat.",
        "ruleReference": "Modul 07: Intonation Patterns in Questions",
        "errorTag": "CLAUSE-ORDER"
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
    "id": "modul-00b-numbers-colors-time",
    "stageNumber": 1,
    "stageName": "Fase 1: Foundation (CEFR A1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 8,
    "title": "Angka, Waktu, Warna & Penempatan Kata Sifat (Adjective + Noun)",
    "subtitle": "Kardinal vs ordinal, menyatakan jam dan tanggal, warna, serta kaidah posisi sifat terbalik",
    "levelBadge": "Fase 1 (A1) · Modul 08",
    "estimatedMinutes": 20,
    "prerequisite": "Modul 07 (Kata Tanya Inti (5W1H) & Struktur Pertanyaan Dasar)",
    "advancedTerminology": [
      {
        "term": "Pre-nominal Adjective",
        "plainLabel": "Kata sifat selalu ditaruh di depan kata benda",
        "note": "Kebalikan dari bahasa Indonesia ('tas biru'), bahasa Inggris menaruh sifat dulu lalu benda ('a blue bag')."
      },
      {
        "term": "Cardinal vs Ordinal Numbers",
        "plainLabel": "Angka jumlah (one, two) vs angka urutan/tanggal (first, second)",
        "note": "Angka ordinal dipakai untuk tanggal, peringkat, dan lantai gedung ('the third floor', 'July twenty-first')."
      }
    ],
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat pendek tentang jadwal, tanggal penting (pakai angka ordinal 1st/2nd/21st), dan deskripsi benda dengan warna/sifat sebelum kata benda.",
      "exampleStarter": "I carry a dark blue backpack to campus. My class starts at 8:30 AM on Tuesday. My birthday is on July twenty-first.",
      "rubricChecks": [
        "Kata sifat/warna diletakkan SEBELUM kata benda ('a blue bag', bukan 'a bag blue').",
        "Tanggal atau lantai gedung memakai angka ordinal (first, second, third, twenty-first).",
        "Preposisi waktu tepat: at + jam, on + hari/tanggal, in + bulan."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Setiap hari kita berinteraksi dengan kuantitas, waktu, dan sifat fisik benda: berapa jumlahnya, kapan jadwalnya, dan bagaimana wujudnya. Dalam bahasa Inggris, menyampaikan hal-hal konkret ini memiliki kaidah susunan kalimat yang sangat khas dan berlawanan dengan bahasa Indonesia.\n\nDi modul ini, kamu akan menguasai dua sistem angka: Cardinal Numbers untuk menghitung jumlah dan Ordinal Numbers untuk menyatakan urutan atau tanggal. Kamu juga akan membedah salah satu perbedaan terbesar antara bahasa Inggris dan Indonesia: aturan posisi kata sifat (Adjective Placement) yang selalu mendahului kata bendanya, serta belajar membaca waktu dan tanggal secara akurat.",
    "coreConceptSummary": "Angka dalam bahasa Inggris terbagi dua: Cardinal Numbers (one, two, three...) untuk menyatakan kuantitas, dan Ordinal Numbers (first, second, third, fourth...) untuk menyatakan urutan peringkat, lantai gedung, dan tanggal.\n\nKaidah susunan kalimat paling mendasar pada frasa benda adalah Pre-nominal Adjective Placement: kata sifat (warna, ukuran, kualitas) SELALU diletakkan sebelum kata benda inti. Katakan 'a blue pen' (bukan 'a pen blue'), 'a big house' (bukan 'a house big'). Untuk menyatakan waktu, gunakan preposisi AT untuk jam spesifik, ON untuk hari dan tanggal, serta IN untuk bulan dan tahun.",
    "decisionTree": [
      {
        "step": "Langkah 1: Menentukan Jenis Angka yang Dibutuhkan",
        "question": "Apakah kamu menyatakan kuantitas jumlah benda atau urutan posisi/tanggal?",
        "branches": [
          {
            "condition": "Kuantitas Jumlah Benda (ada 3 buku, 10 siswa)",
            "outcome": "Gunakan Cardinal Numbers (one, two, three, ten)",
            "rule": "Contoh: I have three books. There are ten students."
          },
          {
            "condition": "Urutan Posisi / Peringkat / Tanggal Kalender (juara 1, tanggal 5)",
            "outcome": "Gunakan Ordinal Numbers (first, second, fifth, twenty-first)",
            "rule": "Contoh: She won the first prize. My birthday is on May fifth."
          }
        ]
      },
      {
        "step": "Langkah 2: Menyusun Frasa Kata Sifat dan Kata Benda",
        "question": "Di manakah posisi kata sifat (warna, ukuran, sifat) terhadap kata benda?",
        "branches": [
          {
            "condition": "Bahasa Inggris Baku",
            "outcome": "Letakkan kata sifat PERSIS sebelum kata benda",
            "rule": "Contoh: a red car, an expensive watch, a cold morning."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "Meet me around five ish, wearing that dark shirt.",
      "standard": "Please meet me at five o'clock. I will be wearing a dark blue shirt.",
      "academicHigh": "The experimental cohort comprised forty-five participants evaluated over a three-week interval.",
      "analysis": "Ketepatan menyebut angka dan mendeskripsikan atribut benda adalah keterampilan kunci dalam penulisan saintifik maupun komunikasi harian."
    },
    "canDoChecklist": [
      "Mampu menghitung 1 sampai 100 dan membedakan pelafalan -teen vs -ty (contoh: 13 thirteen vs 30 thirty).",
      "Mampu menyebutkan tanggal lahir dan urutan menggunakan angka ordinal (first, second, third, dll).",
      "Tidak pernah lagi menyusun frasa sifat terbalik seperti car red (selalu red car).",
      "Mampu membaca jam dan menyebutkan hari serta bulan dengan preposisi yang tepat (at 7:00, on Monday, in July)."
    ],
    "pocketAxioms": [
      "Prinsip Posisi Sifat: Kata sifat SELALU berada di depan kata benda (Adjective + Noun).",
      "Prinsip Penekanan Belasan vs Puluhan: Belasan ditekan di akhir (thirTEEN), puluhan ditekan di awal (THIRty).",
      "Prinsip Tanggal Kalender: Gunakan angka ordinal untuk tanggal dan awali dengan preposisi ON."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Angka Kardinal 1-100 & Pembedaan Tekanan Kata (-teen vs -ty)",
        "explanation": "Angka kardinal digunakan murni untuk menghitung banyaknya benda. Perhatikan kesalahan umum pelafalan antara angka belasan yang berakhiran -teen dan angka puluhan yang berakhiran -ty. Pada angka belasan, tekanan suara jatuh di suku kata terakhir (-TEEN). Pada angka puluhan, tekanan suara jatuh di suku kata depan.",
        "formula": "Cardinal Numbers: 1 (one), 2 (two), 3 (three) ... 13 (thirTEEN) vs 30 (THIRty)",
        "examples": [
          {
            "sentence": "There are fifteen students in the small classroom.",
            "translation": "Ada lima belas siswa di dalam ruang kelas kecil itu.",
            "note": "fifTEEN bertekanan di belakang untuk membedakannya dari FIFty (50)."
          },
          {
            "sentence": "The English course includes fifty hours of speaking practice.",
            "translation": "Kursus bahasa Inggris itu mencakup lima puluh jam latihan berbicara.",
            "note": "FIFty bertekanan di suku kata pertama."
          }
        ],
        "commonPitfall": "Salah mendengar antara 14 (fourteen) dan 40 (forty) saat bertransaksi atau mendengarkan rekaman audio karena tidak memperhatikan posisi tekanan kata."
      },
      {
        "stepNumber": "02",
        "title": "Angka Ordinal (1st-31st) untuk Urutan, Peringkat & Tanggal",
        "explanation": "Angka ordinal menunjukkan posisi urutan atau peringkat dalam sebuah deretan, serta digunakan secara wajib saat menyebut tanggal kalender. Tiga angka pertama memiliki bentuk tak beraturan: 1st (first), 2nd (second), dan 3rd (third). Mulai angka 4 dan seterusnya, sebagian besar dibentuk dengan menambahkan akhiran -th.",
        "formula": "1st (first) | 2nd (second) | 3rd (third) | 4th-20th (-th) | 21st (twenty-first)",
        "examples": [
          {
            "sentence": "Our office is located on the third floor of the building.",
            "translation": "Kantor kami berlokasi di lantai tiga gedung tersebut.",
            "note": "Gunakan ordinal third floor untuk menyatakan lantai urutan ke-3."
          },
          {
            "sentence": "The annual book fair begins on the twenty-first of August.",
            "translation": "Pameran buku tahunan tersebut dimulai pada tanggal dua puluh satu Agustus.",
            "note": "Tanggal selalu menggunakan angka ordinal (twenty-first, bukan twenty-one)."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "My birthday is on July twenty-one.",
          "correctSentence": "My birthday is on July twenty-first.",
          "linguisticReason": "Tanggal penanggalan dalam bahasa Inggris wajib dinyatakan dengan angka ordinal (twenty-first), bukan angka kardinal (twenty-one)."
        }
      },
      {
        "stepNumber": "03",
        "title": "Warna & Kaidah Baku Penempatan Kata Sifat (Pre-nominal Adjective)",
        "explanation": "Dalam bahasa Indonesia, kita biasa meletakkan kata sifat setelah kata benda: mobil (benda) merah (sifat). Namun susunan kalimat bahasa Inggris memiliki kaidah baku yang berkebalikan: kata sifat wajib diletakkan di depan kata benda yang diterangkannya. Hal ini berlaku untuk seluruh kata sifat warna, ukuran, bentuk, dan kualitas.",
        "formula": "Determiner (a / an / the / my) + Adjective (sifat/warna) + Noun (kata benda)",
        "examples": [
          {
            "sentence": "She carries a heavy leather bag to work every morning.",
            "translation": "Dia membawa sebuah tas kulit yang berat ke tempat kerja setiap pagi.",
            "note": "heavy (sifat) dan leather (bahan) diletakkan sebelum bag (benda)."
          },
          {
            "sentence": "My sister photographed the bright green leaves at the park.",
            "translation": "Adik saya memotret daun hijau cerah itu di taman.",
            "note": "bright green (warna) mendahului leaves (benda)."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "I bought a car red with seats comfortable.",
          "correctSentence": "I bought a red car with comfortable seats.",
          "linguisticReason": "Kata sifat red dan comfortable dilarang mengekor di belakang kata benda; keduanya wajib ditaruh di depan benda yang diterangkan."
        }
      },
      {
        "stepNumber": "04",
        "title": "Membaca Jam, Hari, Bulan & Dimensi Waktu Keseharian",
        "explanation": "Menyatakan dimensi waktu membutuhkan kejelasan jam dan preposisi yang tepat. Untuk membaca jam, cara paling mudah dan modern adalah sistem digital langsung (contoh: 7:15 dibaca seven fifteen, 7:30 dibaca seven thirty). Kuasai juga preposisi waktu esensial: gunakan AT untuk jam, ON untuk hari dan tanggal, serta IN untuk bulan, tahun, dan musim.",
        "formula": "At + [Jam Spesifik] | On + [Hari / Tanggal] | In + [Bulan / Tahun]",
        "examples": [
          {
            "sentence": "The lecture begins at nine o'clock on Monday morning.",
            "translation": "Kuliah dimulai pada pukul sembilan tepat pada Senin pagi.",
            "note": "at nine o'clock (jam) dan on Monday (hari)."
          },
          {
            "sentence": "The new semester will start in September.",
            "translation": "Semester baru akan dimulai pada bulan September.",
            "note": "in September (bulan tanpa tanggal spesifik)."
          }
        ],
        "commonPitfall": "Tertukar menggunakan in untuk hari (misalnya in Monday ❌ alih-alih on Monday ✔)."
      }
    ],
    "examBridge": {
      "ieltsApplication": "Pada IELTS Listening Bagian 1, mencatat angka, harga, jam, dan tanggal secara teliti termasuk keterampilan dasar yang sangat sering muncul.",
      "toeflApplication": "TOEFL iBT 2026 Listening (skala 1.0-6.0) dan TOEFL ITP Listening (skala 310-677) secara rutin menguji ketelitian menangkap angka, urutan tanggal, dan jadwal.",
      "scoringImpact": "Mengurangi kesalahan mudah akibat tertukar angka belasan (-teen) dan puluhan (-ty) atau salah menempatkan kata sifat."
    },
    "goldenRules": [
      "Kata sifat selalu mendahului kata benda (a clean room, bukan a room clean).",
      "Gunakan angka ordinal (1st, 2nd, 3rd) untuk tanggal lahir, lantai, dan peringkat.",
      "Gunakan preposisi AT untuk jam, ON untuk hari dan tanggal, IN untuk bulan dan tahun."
    ],
    "questions": [
      {
        "id": "q-m00b-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Pilihlah susunan frasa kata sifat dan kata benda yang benar dalam bahasa Inggris:",
        "options": [
          "house white",
          "the house white",
          "white house",
          "a house white"
        ],
        "correctAnswer": "white house",
        "explanation": "Dalam susunan kalimat bahasa Inggris, kata sifat (white) selalu diletakkan sebelum kata benda inti (house) -> white house.",
        "ruleReference": "Modul 08: Pre-nominal Adjective Placement",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m00b-2",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Angka ordinal yang tepat untuk menyatakan tanggal 21 adalah:",
        "options": [
          "twenty-one",
          "twenty-one th",
          "twenty-oneth",
          "twenty-first"
        ],
        "correctAnswer": "twenty-first",
        "explanation": "Angka 21 dalam bentuk ordinal adalah twenty-first (disingkat 21st). Angka 1, 2, 3 pada posisi satuan selalu menjadi first, second, third.",
        "ruleReference": "Modul 08: Ordinal Numbers for Dates",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m00b-3",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Preposisi waktu yang tepat untuk melengkapi kalimat \"The meeting is scheduled _____ 2:30 PM _____ Friday.\" adalah:",
        "options": [
          "at / in",
          "at / on",
          "in / on",
          "on / at"
        ],
        "correctAnswer": "at / on",
        "explanation": "Gunakan preposisi \"at\" untuk jam spesifik (at 2:30 PM) dan preposisi \"on\" untuk hari dalam seminggu (on Friday).",
        "ruleReference": "Modul 08: Prepositions of Time (at/on/in)",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m00b-4",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Manakah penekanan suku kata (syllable stress) yang benar untuk membedakan angka 13 dan 30?",
        "options": [
          "thirTEEN (tekanan di akhir) vs THIRty (tekanan di awal)",
          "THIRteen (tekanan di awal) vs thirTY (tekanan di akhir)",
          "Keduanya memiliki tekanan suara persis sama",
          "Tekanan suara bebas dan tidak mempengaruhi makna"
        ],
        "correctAnswer": "thirTEEN (tekanan di akhir) vs THIRty (tekanan di awal)",
        "explanation": "Angka belasan (-teen) mendapat tekanan kuat di suku kata terakhir, sedangkan angka puluhan (-ty) mendapat tekanan kuat di suku kata depan.",
        "ruleReference": "Modul 08: Stress Differentiation on -teen vs -ty",
        "errorTag": "WORD-FORM"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-m00b-1",
        "flawedSentence": "He drives a car black to the university campus every day.",
        "flawLocation": "a car black",
        "correctedSentence": "He drives a black car to the university campus every day.",
        "linguisticExplanation": "Kata sifat warna (black) wajib mendahului kata benda (car) -> a black car.",
        "errorTag": "WORD-FORM",
        "acceptedFixes": [
          "He drives a black car to the university campus every day"
        ]
      },
      {
        "id": "ec-m00b-2",
        "flawedSentence": "The conference will take place in Monday at July.",
        "flawLocation": "in Monday at July",
        "correctedSentence": "The conference will take place on Monday in July.",
        "linguisticExplanation": "Hari menggunakan preposisi on (on Monday), sedangkan bulan tanpa tanggal spesifik menggunakan preposisi in (in July).",
        "errorTag": "WORD-FORM",
        "acceptedFixes": [
          "The conference will take place on Monday in July"
        ]
      }
    ]
  },
  {
    "id": "modul-a1-imperatives-basic-connectors",
    "stageNumber": 1,
    "stageName": "Fase 1: Foundation (CEFR A1)",
    "categoryKey": "Sentence Architecture",
    "moduleNumber": 9,
    "title": "Kalimat Perintah, Ajakan Sopan & Penghubung Dasar",
    "subtitle": "Instruksi langsung (Open / Don't), ajakan sopan (Please / Let's / Could you...?), penghubung and/but/or/because/so, serta kapitalisasi & apostrof",
    "levelBadge": "Fase 1 (A1) · Modul 09",
    "estimatedMinutes": 20,
    "prerequisite": "Modul 08 (Angka, Waktu, Warna & Penempatan Kata Sifat (Adjective + Noun))",
    "advancedTerminology": [
      {
        "term": "Imperative Mood",
        "plainLabel": "Kalimat perintah dan instruksi langsung",
        "note": "Diawali langsung kata kerja dasar (V1) tanpa subjek tertulis ('Open the door.'), dan bentuk larangannya memakai 'Don't + V1'."
      },
      {
        "term": "Coordinating & Causal Connectors",
        "plainLabel": "Kata penghubung dasar antargagasan",
        "note": "Kata hubung and (menambah), but (kontras), or (pilihan), because (alasan), dan so (akibat) menyambung dua ide pendek secara jelas."
      },
      {
        "term": "Contraction Apostrophe",
        "plainLabel": "Tanda apostrof singkatan",
        "note": "Tanda petik atas (') menandai huruf yang dihilangkan saat menyingkat dua kata, seperti I'm (I am), don't (do not), dan it's (it is)."
      }
    ],
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat pendek: satu perintah atau permintaan sopan ('Please...' atau 'Could you...?'), satu ajakan dengan 'Let's', dan satu kalimat dengan penghubung 'because' atau 'so' sambil menjaga huruf kapital hari/bulan.",
      "exampleStarter": "Please close the window. Let's buy coffee on Monday. I bring an umbrella because it is raining.",
      "rubricChecks": [
        "Kalimat perintah memakai kata kerja dasar tanpa 'to' atau subjek (mis. 'Open...', 'Don't...'), dan permintaan sopan memakai 'Please' atau 'Could you...?'.",
        "Kata penghubung (and, but, or, because, so) dipakai sesuai hubungan maknanya tanpa menggandakan 'because ... so'.",
        "Huruf kapital pada 'I', nama hari/bulan (Monday, July), serta apostrof singkatan (I'm, don't, Let's) ditulis dengan tepat."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Di kehidupan sehari-hari, kita sering memberi petunjuk singkat ('Buka pintunya', 'Jangan lupa laptopnya'), mengajak teman ('Yuk minum kopi'), dan menyambung dua pikiran sederhana ('Saya bawa payung karena sedang hujan').\n\nDi modul ini, kamu akan melatih kalimat perintah (Open / Don't), cara memperhalus permintaan agar sopan (Please, Let's, Could you...?), lima kata penghubung dasar paling penting (and, but, or, because, so), serta kebiasaan kecil yang langsung membuat tulisan rapi: huruf kapital untuk 'I', hari, dan bulan, plus tanda apostrof pada singkatan seperti I'm dan don't.",
    "coreConceptSummary": "Kalimat perintah bahasa Inggris langsung dimulai dengan kata kerja bentuk pertama (V1) tanpa subjek: 'Open the door.', dan larangannya memakai 'Don't + V1': 'Don't forget your key.'. Tambahkan 'Please' atau gunakan 'Could you + V1...?' untuk permintaan sopan, serta 'Let's + V1' untuk ajakan bersama.\n\nSambungkan gagasan memakai lima penghubung dasar: and (dan), but (tetapi), or (atau), because (karena + sebab), dan so (jadi + akibat). Jangan menggabungkan 'because' dan 'so' sekaligus dalam satu kalimat. Selalu gunakan huruf kapital untuk 'I', nama hari (Monday), dan bulan (July), serta pasang apostrof pada singkatan (I'm, don't).",
    "decisionTree": [
      {
        "step": "Langkah 1: Instruksi, Larangan, atau Ajakan?",
        "question": "Apa tujuan kalimat yang ingin kamu ucapkan?",
        "branches": [
          {
            "condition": "Instruksi langsung / larangan",
            "outcome": "V1 (Open...) atau Don't + V1 (Don't run...)",
            "rule": "Tambahkan 'Please' di awal atau akhir agar terdengar sopan."
          },
          {
            "condition": "Ajakan bersama atau permintaan halus",
            "outcome": "Let's + V1 atau Could you + V1...?",
            "rule": "Contoh: Let's go to the park. / Could you help me?"
          }
        ]
      },
      {
        "step": "Langkah 2: Pilih Penghubung yang Tepat",
        "question": "Apa hubungan antara ide pertama dan ide kedua?",
        "branches": [
          {
            "condition": "Menambah / Kontras / Pilihan",
            "outcome": "and (tambah) | but (lawan) | or (pilihan)",
            "rule": "Contoh: I like tea, but she prefers coffee."
          },
          {
            "condition": "Sebab vs Akibat",
            "outcome": "because + alasan | so + hasil/akibat",
            "rule": "Pilih salah satu saja! Jangan menulis 'Because..., so...'."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "Open the door! / Give me the pen.",
      "standard": "Please open the door. / Let's start the meeting.",
      "academicHigh": "Could you please share the schedule before Monday?",
      "analysis": "Perintah polos seperti 'Give me...' bisa terdengar kasar kepada orang yang baru dikenal. Menambahkan 'Please' atau memakai 'Could you...?' langsung membuat ucapan jauh lebih sopan."
    },
    "canDoChecklist": [
      "Mampu membuat kalimat perintah positif ('Open...') dan larangan ('Don't...') dengan V1.",
      "Mampu mengajak dengan 'Let's + V1' dan meminta bantuan secara sopan dengan 'Could you...?'.",
      "Mampu memilih and, but, or, because, dan so dengan tepat serta menulis kapitalisasi dan apostrof dasar."
    ],
    "pocketAxioms": [
      "Kalimat perintah langsung memakai V1 ('Open the door.'); larangan memakai 'Don't + V1' ('Don't be late.').",
      "Gunakan 'because' untuk alasan ATAU 'so' untuk akibat, jangan gabungkan keduanya dalam satu kalimat.",
      "Hari (Monday), bulan (July), dan kata 'I' wajib huruf kapital; singkatan wajib berapostrof (I'm, don't, Let's)."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Kalimat Perintah (Open / Don't) & Ajakan Sopan (Please / Let's / Could you...?)",
        "explanation": "Kalimat perintah tidak memerlukan subjek tertulis karena langsung ditujukan kepada lawan bicara. Mulai dengan kata kerja dasar (V1) untuk instruksi, atau 'Don't + V1' untuk larangan. Untuk memperhalus nada, tambahkan 'Please', pakai 'Let's + V1' untuk mengajak bersama, atau 'Could you + V1...?' untuk permintaan sopan.",
        "formula": "V1 | Don't + V1 | Please + V1 | Let's + V1 | Could you + V1...?",
        "examples": [
          {
            "sentence": "Open the door, please.",
            "translation": "Tolong buka pintunya.",
            "note": "Kata kerja dasar 'Open' langsung di awal, diperhalus dengan 'please'."
          },
          {
            "sentence": "Don't forget your laptop.",
            "translation": "Jangan lupa laptopmu.",
            "note": "Larangan selalu memakai 'Don't + V1' (bukan 'No forget')."
          },
          {
            "sentence": "Let's take the bus to campus.",
            "translation": "Ayo naik bus ke kampus.",
            "note": "Let's = Let us, selalu diikuti V1 tanpa 'to'."
          },
          {
            "sentence": "Could you help me with this bag?",
            "translation": "Bisakah kamu membantuku dengan tas ini?",
            "note": "Cara paling sopan meminta bantuan (tanpa 'to' setelah Could you)."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "No touch the hot coffee cup!",
          "correctSentence": "Don't touch the hot coffee cup!",
          "linguisticReason": "Kalimat larangan bahasa Inggris menggunakan 'Don't + kata kerja dasar', bukan 'No + kata kerja'."
        }
      },
      {
        "stepNumber": "02",
        "title": "Menyambung Ide dengan and, but, or, because, & so",
        "explanation": "Lima penghubung dasar ini membantu kamu menyusun kalimat yang mengalir: 'and' menambah informasi serupa, 'but' menunjukkan perbedaan, 'or' memberi pilihan, 'because' menjelaskan sebab, dan 'so' menyatakan akibat. Hindari kebiasaan menerjemahkan 'Karena..., jadi...' menjadi 'Because..., so...' dalam satu kalimat.",
        "formula": "and (tambah) | but (kontras) | or (pilihan) | because + sebab | so + akibat",
        "examples": [
          {
            "sentence": "I buy coffee and a sandwich every morning.",
            "translation": "Saya membeli kopi dan roti lapis setiap pagi.",
            "note": "and menggabungkan dua hal setara."
          },
          {
            "sentence": "The park is small, but it is very clean.",
            "translation": "Taman itu kecil, tetapi sangat bersih.",
            "note": "but menunjukkan kontras."
          },
          {
            "sentence": "Do you want hot tea or iced coffee?",
            "translation": "Kamu mau teh panas atau es kopi?",
            "note": "or menunjukkan pilihan."
          },
          {
            "sentence": "I stay at home because it is raining.",
            "translation": "Saya tinggal di rumah karena sedang hujan.",
            "note": "because diikuti alasan; versi akibatnya: 'It is raining, so I stay at home.'"
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Because I am tired, so I go to bed early.",
          "correctSentence": "Because I am tired, I go to bed early.",
          "linguisticReason": "Pilih salah satu penghubung saja: pakai 'Because' di depan alasan, ATAU pakai 'so' di depan akibat ('I am tired, so I go to bed early.')."
        }
      },
      {
        "stepNumber": "03",
        "title": "Kapitalisasi Wajib & Tanda Apostrof Dasar",
        "explanation": "Banyak kesalahan kecil pada penulisan email dan catatan dasar muncul dari ejaan kapital dan apostrof. Dalam bahasa Inggris, nama hari (Monday, Friday), nama bulan (January, July), dan kata 'I' wajib memakai huruf kapital. Tanda apostrof (') wajib hadir pada singkatan seperti I'm, don't, doesn't, it's, dan Let's.",
        "formula": "Kapital: I, Monday-Sunday, January-December | Apostrof: I'm, don't, it's, Let's",
        "examples": [
          {
            "sentence": "I'm free on Friday in July.",
            "translation": "Saya luang pada hari Jumat di bulan Juli.",
            "note": "I'm memakai apostrof; Friday dan July diawali huruf kapital."
          },
          {
            "sentence": "Don't worry, it's an easy form.",
            "translation": "Jangan khawatir, ini formulir yang mudah.",
            "note": "Don't = Do not; it's = it is."
          }
        ],
        "commonPitfall": "Menulis 'im' atau 'dont' tanpa tanda apostrof, atau menulis nama hari dengan huruf kecil seperti 'monday' dan 'july'."
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penggunaan penghubung dasar yang tepat tanpa duplikasi ('because...so') dan tanda baca yang rapi mendukung Coherence and Cohesion serta Grammatical Range and Accuracy di IELTS Writing dan Speaking.",
      "toeflApplication": "Pada TOEFL iBT 2026 (Write an Email dan Build a Sentence, skala 1.0-6.0), permintaan sopan ('Could you...?'), penghubung logis, dan kapitalisasi yang benar menjadi penilaian langsung.",
      "scoringImpact": "Menghapus kesalahan dasar seperti 'No + V1', 'Because..., so...', serta ejaan 'dont/monday' langsung meningkatkan kerapian tulisan pemula."
    },
    "goldenRules": [
      "Gunakan kata kerja dasar (V1) untuk perintah ('Open the door.') dan 'Don't + V1' untuk larangan ('Don't be late.').",
      "Gunakan 'Please', 'Let's + V1', atau 'Could you + V1...?' untuk ajakan dan permintaan yang sopan.",
      "Pilih 'because' (alasan) atau 'so' (akibat), jangan gabungkan keduanya, dan selalu beri huruf kapital pada 'I', hari, serta bulan."
    ],
    "questions": [
      {
        "id": "q-ma1c-1",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "_____ forget to bring your student card to the bank.",
        "options": [
          "No",
          "Not",
          "Don't",
          "Doesn't"
        ],
        "correctAnswer": "Don't",
        "explanation": "Kalimat larangan langsung selalu diawali 'Don't + kata kerja dasar (V1)': 'Don't forget...'",
        "ruleReference": "Modul 09: Kalimat Larangan Don't + V1",
        "errorTag": "DO-DOUBLE-MARK"
      },
      {
        "id": "q-ma1c-2",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "It is hot today, _____ let's drink cold water.",
        "options": [
          "so",
          "because",
          "but",
          "or"
        ],
        "correctAnswer": "so",
        "explanation": "'let's drink cold water' adalah akibat dari 'It is hot today', sehingga penghubung yang tepat adalah 'so'.",
        "ruleReference": "Modul 09: Penghubung Akibat (so)",
        "errorTag": "FRAGMENT-RUNON"
      },
      {
        "id": "q-ma1c-3",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "_____ you pass me that blue notebook, please?",
        "options": [
          "Let's",
          "Could",
          "Don't",
          "Are"
        ],
        "correctAnswer": "Could",
        "explanation": "'Could you + V1, please?' adalah pola permintaan sopan yang paling umum dan alami.",
        "ruleReference": "Modul 09: Permintaan Sopan Could you...?",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-ma1c-4",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "Choose the sentence that connects cause and effect correctly:",
        "options": [
          "Because the bus was late, so I walked to campus.",
          "I walked to campus because the bus was late.",
          "I walked to campus, because so the bus was late.",
          "Because I walked to campus, the bus was late so."
        ],
        "correctAnswer": "I walked to campus because the bus was late.",
        "explanation": "Gunakan hanya satu penghubung sebab-akibat ('because' sebelum alasan), jangan menggandakan 'because' dan 'so'.",
        "ruleReference": "Modul 09: Anti-Duplikasi Because & So",
        "errorTag": "FRAGMENT-RUNON"
      },
      {
        "id": "q-ma1c-5",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "Which sentence has correct capitalization and apostrophe usage?",
        "options": [
          "i'm going to the park on monday in july.",
          "Im going to the park on Monday in July.",
          "I'm going to the park on monday in July.",
          "I'm going to the park on Monday in July."
        ],
        "correctAnswer": "I'm going to the park on Monday in July.",
        "explanation": "Kata 'I'm' memakai huruf kapital dan apostrof; hari 'Monday' dan bulan 'July' wajib diawali huruf kapital.",
        "ruleReference": "Modul 09: Kapitalisasi Hari/Bulan & Apostrof",
        "errorTag": "WORD-FORM"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-ma1c-1",
        "flawedSentence": "Because it is raining, so I take the bus.",
        "flawLocation": "Because ... so",
        "correctedSentence": "Because it is raining, I take the bus.",
        "linguisticExplanation": "Jangan memakai 'because' dan 'so' dalam satu kalimat. Pilih salah satu: 'Because it is raining, I take the bus.' atau 'It is raining, so I take the bus.'",
        "acceptedVariations": [
          "It is raining, so I take the bus.",
          "It's raining, so I take the bus."
        ],
        "acceptedFixes": [
          "It is raining, so I take the bus.",
          "It's raining, so I take the bus.",
          "Because it's raining, I take the bus.",
          "Because it is raining, I take the bus"
        ],
        "errorTag": "FRAGMENT-RUNON"
      },
      {
        "id": "ec-ma1c-2",
        "flawedSentence": "No open the window because it is cold.",
        "flawLocation": "No open",
        "correctedSentence": "Don't open the window because it is cold.",
        "linguisticExplanation": "Larangan dalam bahasa Inggris memakai 'Don't + kata kerja dasar', bukan 'No + kata kerja'.",
        "acceptedVariations": [
          "Do not open the window because it is cold.",
          "Don't open the window because it's cold."
        ],
        "acceptedFixes": [
          "Do not open the window because it is cold.",
          "Don't open the window because it's cold.",
          "Do not open the window because it's cold.",
          "Don't open the window because it is cold"
        ],
        "errorTag": "DO-DOUBLE-MARK"
      },
      {
        "id": "ec-ma1c-3",
        "flawedSentence": "Let's to buy coffee on monday.",
        "flawLocation": "to buy ... monday",
        "correctedSentence": "Let's buy coffee on Monday.",
        "linguisticExplanation": "Setelah 'Let's', langsung pakai kata kerja dasar tanpa 'to' ('Let's buy'), dan nama hari 'Monday' wajib huruf kapital.",
        "acceptedVariations": [
          "Let us buy coffee on Monday."
        ],
        "acceptedFixes": [
          "Let us buy coffee on Monday.",
          "Let's buy coffee on Monday"
        ],
        "errorTag": "VERB-PATTERN"
      }
    ]
  },
  {
    "id": "modul-00c-greetings-social-expressions",
    "stageNumber": 1,
    "stageName": "Fase 1: Foundation (CEFR A1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 10,
    "title": "Salam Sapaan, Perkenalan Diri & Ungkapan Sosial Keseharian",
    "subtitle": "Register formal vs kasual, memperkenalkan identitas, etika kesopanan, dan perpisahan",
    "levelBadge": "Fase 1 (A1) · Modul 10",
    "estimatedMinutes": 20,
    "prerequisite": "Modul 09 (Kalimat Perintah, Ajakan Sopan & Penghubung Dasar)",
    "advancedTerminology": [
      {
        "term": "Pragmatic Politeness",
        "plainLabel": "Kesopanan berbahasa sesuai konteks sosial",
        "note": "Pemakaian 'Excuse me', 'Please', dan 'Could you...?' membuat permintaan terdengar ramah dan menghargai lawan bicara."
      }
    ],
    "freeProductionPrompt": {
      "instruction": "Tulis dialog singkat 3 kalimat: sapaan sesuai waktu, perkenalan nama/asal/pekerjaan, dan permintaan atau balasan sopan ('Excuse me', 'Could you please...', 'You are welcome').",
      "exampleStarter": "Good evening! My name is Dika, and I am from Semarang. Excuse me, could you please tell me where the ticket counter is?",
      "rubricChecks": [
        "Memakai 'Good evening' untuk menyapa malam hari (bukan 'Good night' saat bertemu).",
        "Perkenalan diri mencantumkan nama dan asal/profesi dengan susunan alami.",
        "Permintaan sopan memakai 'please' atau 'Excuse me, could you...?' tanpa 'must to'."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Bahasa pada hakikatnya adalah jembatan relasi antarmanusia. Sebelum kita membahas analisis rumit atau teori akademis, hal pertama yang diucapkan kepada orang lain adalah sapaan hangat dan perkenalan diri. Penutur asli bahasa Inggris sangat memperhatikan kesopanan linguistik (linguistic politeness), sebuah cara bertutur yang menghargai ruang dan kenyamanan lawan bicara.\n\nDi modul ini, kamu akan mempelajari bagaimana memilih salam sapaan yang tepat sesuai waktu dan suasana, cara memperkenalkan diri secara profesional maupun santai, serta menguasai ungkapan kesopanan esensial seperti please, thank you, excuse me, dan sorry yang membuat komunikasimu dihargai di mana pun kamu berada.",
    "coreConceptSummary": "Salam sapaan dalam bahasa Inggris terikat pada dimensi waktu: Good morning (pagi hingga siang), Good afternoon (siang hingga sore pukul 18.00), dan Good evening (sapaan bertemu di malam hari). Ingat bahwa 'Good night' BUKAN sapaan saat bertemu, melainkan ungkapan perpisahan saat hendak tidur atau pulang di larut malam.\n\nUntuk memperkenalkan diri, gunakan formula: Salam + Nama (My name is... / I am...) + Asal (I am from...) + Profesi (I am a student / I work as...). Lengkapi percakapan dengan kata-kata ajaib kesopanan: 'Excuse me' untuk permisi atau menarik perhatian sopan, 'Please' saat meminta sesuatu, 'Thank you' untuk apresiasi, dan 'You are welcome' untuk membalas terima kasih.",
    "decisionTree": [
      {
        "step": "Langkah 1: Menentukan Sapaan Waktu Malam Hari",
        "question": "Apakah kamu baru saja bertemu/menyapa seseorang di malam hari atau hendak berpamitan pergi tidur?",
        "branches": [
          {
            "condition": "Baru Bertemu / Menyapa di Malam Hari (misalnya pukul 19.00)",
            "outcome": "Gunakan 'Good evening'",
            "rule": "Contoh: Good evening, ladies and gentlemen. Welcome to our seminar."
          },
          {
            "condition": "Berpamitan Pulang / Hendak Tidur di Larut Malam",
            "outcome": "Gunakan 'Good night'",
            "rule": "Contoh: It was a wonderful dinner. Good night, see you tomorrow!"
          }
        ]
      },
      {
        "step": "Langkah 2: Meminta Bantuan atau Menarik Perhatian Orang Asing",
        "question": "Apakah kamu ingin bertanya kepada seseorang yang belum kamu kenal di tempat umum?",
        "branches": [
          {
            "condition": "Membuka Percakapan Secara Sopan",
            "outcome": "Awali dengan 'Excuse me' diikuti pertanyaan dengan 'please'",
            "rule": "Contoh: Excuse me, could you please tell me where the station is?"
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "Hey, I'm Leo. Nice to meet ya!",
      "standard": "Hello, my name is Leonard. It is a pleasure to meet you.",
      "academicHigh": "Good morning, esteemed colleagues. Allow me to introduce myself; my name is Leonard Vance.",
      "analysis": "Penguasaan tingkatan sapaan menunjukkan kepekaan sosial pembelajar dalam beradaptasi di lingkungan profesional internasional."
    },
    "canDoChecklist": [
      "Mampu memilih sapaan yang tepat berdasarkan waktu (Good morning/afternoon/evening).",
      "Tidak pernah keliru menggunakan Good night sebagai salam pembuka saat bertemu orang.",
      "Mampu memperkenalkan nama, asal negara/kota, dan pekerjaan dalam kalimat bahasa Inggris yang runtut.",
      "Menggunakan please, thank you, excuse me, dan you are welcome secara spontan dan tepat situasi."
    ],
    "pocketAxioms": [
      "Prinsip Salam Malam: Good evening untuk menyapa saat tiba; Good night untuk berpamitan tidur.",
      "Prinsip Kesopanan: Sertakan kata please saat meminta tolong agar tidak terdengar seperti perintah kasar.",
      "Prinsip Perkenalan: Tanggapi Nice to meet you dengan Nice to meet you too."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Hierarki Salam Sapaan Berdasarkan Waktu & Formalitas",
        "explanation": "Penutur asli bahasa Inggris menyapa lawan bicaranya berdasarkan jam dalam sehari. Salam formal baku meliputi Good morning (hingga pukul 12.00 siang), Good afternoon (pukul 12.00 hingga 18.00 sore), dan Good evening (pukul 18.00 hingga malam). Untuk situasi santai bersama teman sebaya, sapaan kasual seperti Hello, Hi, atau Hey sangat lazim digunakan.",
        "formula": "Pagi: Good morning | Siang-Sore: Good afternoon | Malam: Good evening | Kasual: Hello / Hi",
        "examples": [
          {
            "sentence": "Good morning, Dr. Vance. I hope you are having a productive day.",
            "translation": "Selamat pagi, Dr. Vance. Saya harap hari Anda produktif.",
            "note": "Sapaan formal yang sangat lazim di lingkungan universitas dan kantor."
          },
          {
            "sentence": "Hi Sarah, how are you doing today?",
            "translation": "Hai Sarah, bagaimana kabarmu hari ini?",
            "note": "Sapaan kasual ramah untuk rekan sebaya."
          }
        ],
        "commonPitfall": "Mengucapkan Good night saat baru tiba di sebuah acara makan malam. Ingat, Good night adalah salam perpisahan tidur, bukan salam sapaan."
      },
      {
        "stepNumber": "02",
        "title": "Formula Memperkenalkan Diri (Nama, Asal, Profesi & Status)",
        "explanation": "Saat memperkenalkan diri, ada struktur runtut yang membuat informasi tersampaikan dengan jelas: mulailah dari sapaan, sebutkan nama lengkap atau panggilan, sebutkan asal kota atau negara, dan jelaskan peran atau profesi saat ini. Akhiri dengan ungkapan keramahan seperti Nice to meet you.",
        "formula": "Greeting + [My name is...] + [I am from...] + [I am a / I work as...] + [Nice to meet you!]",
        "examples": [
          {
            "sentence": "Hello, my name is Alex. I am from Jakarta, Indonesia, and I work as a graphic designer.",
            "translation": "Halo, nama saya Alex. Saya berasal dari Jakarta, Indonesia, dan saya bekerja sebagai desainer grafis.",
            "note": "Format perkenalan lengkap yang padat dan informatif."
          },
          {
            "sentence": "It is a pleasure to meet you, Professor. My name is Maya.",
            "translation": "Senang bertemu dengan Anda, Profesor. Nama saya Maya.",
            "note": "It is a pleasure to meet you adalah padanan formal dari Nice to meet you."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "My name is Alex. Nice to meet you., Response: Nice to meet you.",
          "correctSentence": "My name is Alex. Nice to meet you., Response: Nice to meet you too.",
          "linguisticReason": "Saat membalas salam keramahan Nice to meet you, penutur bahasa Inggris wajib menambahkan kata too di akhir kalimat (Nice to meet you too)."
        }
      },
      {
        "stepNumber": "03",
        "title": "Ungkapan Kesopanan Wajib (Please, Thank You, Excuse Me, Sorry)",
        "explanation": "Empat pilar kesopanan bahasa Inggris adalah kata-kata kecil yang memiliki dampak besar: Please mengubah kalimat imperatif menjadi permohonan santun. Thank you mengapresiasi bantuan orang lain. Excuse me digunakan untuk menarik perhatian secara sopan atau saat hendak lewat. I am sorry menyatakan penyesalan atas ketidaknyamanan yang terjadi.",
        "formula": "Permohonan: Please... / ...please | Apresiasi: Thank you -> You are welcome | Permisi: Excuse me",
        "examples": [
          {
            "sentence": "Could you please pass the salt, thank you very much.",
            "translation": "Bisakah Anda tolong memberikan garam itu, terima kasih banyak.",
            "note": "Penggunaan please dan thank you membuat permohonan terdengar sangat santun."
          },
          {
            "sentence": "Excuse me, is this seat taken?, No, it is free. Please sit down.",
            "translation": "Permisi, apakah kursi ini ada yang menempati?, Tidak, kursi ini kosong. Silakan duduk.",
            "note": "Excuse me digunakan untuk membuka interaksi dengan sopan kepada orang yang tidak dikenal."
          }
        ],
        "commonPitfall": "Membalas Thank you dengan mengulang kata Thank you. Gunakan jawaban baku: You are welcome atau Don't mention it."
      },
      {
        "stepNumber": "04",
        "title": "Menutup Percakapan & Ungkapan Perpisahan (Farewells)",
        "explanation": "Menutup percakapan dengan baik sama pentingnya dengan membukanya. Jangan tiba-tiba menghentikan pembicaraan. Gunakan ungkapan perpisahan yang lazim seperti Goodbye, See you later, Have a great day, atau Good night bila hari sudah larut.",
        "formula": "Perpisahan: Goodbye / Bye | Janji Bertemu: See you tomorrow / See you soon | Harapan: Have a nice day!",
        "examples": [
          {
            "sentence": "Thank you for your valuable time, sir. Have a wonderful afternoon!, Goodbye!",
            "translation": "Terima kasih atas waktu berharga Anda, Pak. Semoga siang Anda menyenangkan!, Selamat tinggal!",
            "note": "Penutup percakapan profesional yang berwibawa."
          },
          {
            "sentence": "It was great talking to you. See you next week!",
            "translation": "Senang sekali bisa berbincang denganmu. Sampai jumpa minggu depan!",
            "note": "Ungkapan perpisahan hangat untuk rekan kerja atau sahabat."
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "Pada pembukaan IELTS Speaking Part 1, sapaan yang wajar, perkenalan diri yang jelas, dan kesopanan pragmatis membantu membangun kelancaran pada kriteria Fluency and Coherence.",
      "toeflApplication": "TOEFL iBT 2026 (Take an Interview, Write an Email, serta Listen and Choose a Response, skala 1.0-6.0) menguji respons sapaan dan kesopanan interaksi sehari-hari yang alami.",
      "scoringImpact": "Membangun kenyamanan dan kesesuaian nada bicara sejak awal interaksi lisan maupun korespondensi singkat."
    },
    "goldenRules": [
      "Gunakan Good evening untuk menyapa di malam hari; Good night HANYA untuk berpamitan tidur.",
      "Selalu sertakan please saat meminta sesuatu dan balas thank you dengan you are welcome.",
      "Gunakan Excuse me untuk meminta izin lewat atau menarik perhatian orang yang belum dikenal."
    ],
    "questions": [
      {
        "id": "q-m00c-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Kamu tiba di sebuah seminar internasional pada pukul 19.30 malam. Sapaan pembuka manakah yang tepat?",
        "options": [
          "Good sleep!",
          "Good evening!",
          "Good night!",
          "Good midnight!"
        ],
        "correctAnswer": "Good evening!",
        "explanation": "Good evening adalah sapaan resmi saat bertemu orang di malam hari. Good night hanya digunakan saat berpamitan pulang atau hendak tidur.",
        "ruleReference": "Modul 10: Evening vs Night Greetings",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m00c-2",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Seseorang berkata kepadamu: \"Nice to meet you!\" Jawaban balasan yang paling tepat dan sopan adalah:",
        "options": [
          "Excuse me.",
          "Never mind.",
          "Nice to meet you too!",
          "You are welcome."
        ],
        "correctAnswer": "Nice to meet you too!",
        "explanation": "Jawaban baku untuk membalas \"Nice to meet you\" adalah dengan mengulang kalimat tersebut dan menambahkan kata \"too\" di akhir -> \"Nice to meet you too!\"",
        "ruleReference": "Modul 10: Responding to Social Greetings",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m00c-3",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Kamu ingin menanyakan letak toilet kepada seorang petugas bandara. Kalimat pembuka manakah yang paling sopan?",
        "options": [
          "Where is the toilet now?",
          "I want toilet immediately.",
          "Hey you, show me the toilet!",
          "Excuse me, could you please tell me where the restroom is?"
        ],
        "correctAnswer": "Excuse me, could you please tell me where the restroom is?",
        "explanation": "Mengawali dengan \"Excuse me\" dan menyertakan kata \"please\" adalah standar kesopanan internasional saat meminta informasi dari orang yang belum dikenal.",
        "ruleReference": "Modul 10: Politeness in Information Inquiries",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m00c-4",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Bagaimanakah respons yang tepat dan lazim saat seseorang mengucapkan \"Thank you very much for your help\"?",
        "options": [
          "You are welcome.",
          "Thank you too much.",
          "Please.",
          "Yes, of course I am."
        ],
        "correctAnswer": "You are welcome.",
        "explanation": "Respons baku untuk ucapan terima kasih (Thank you) adalah \"You are welcome\" atau bentuk santai \"Don't mention it\" / \"No problem\".",
        "ruleReference": "Modul 10: Responses to Gratitude",
        "errorTag": "WORD-FORM"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-m00c-1",
        "flawedSentence": "Good night, ladies and gentlemen! Welcome to our annual conference tonight.",
        "flawLocation": "Good night",
        "correctedSentence": "Good evening, ladies and gentlemen! Welcome to our annual conference tonight.",
        "linguisticExplanation": "Good night adalah salam perpisahan saat hendak tidur atau berpamitan pulang. Untuk membuka pidato atau menyapa audiens di malam hari, wajib menggunakan Good evening.",
        "errorTag": "WORD-FORM",
        "acceptedFixes": [
          "Good evening, ladies and gentlemen! Welcome to our annual conference tonight"
        ]
      },
      {
        "id": "ec-m00c-2",
        "flawedSentence": "Excuse me, you must to help me carry this box.",
        "flawLocation": "you must to help me",
        "correctedSentence": "Excuse me, could you please help me carry this box?",
        "linguisticExplanation": "Menggunakan kata must terdengar seperti perintah yang memaksa dan tidak sopan. Gunakan frasa permohonan santun dengan could you please.",
        "errorTag": "VERB-PATTERN",
        "acceptedFixes": [
          "Excuse me, could you please help me carry this box"
        ]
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
    "prerequisite": "Modul 10 (Salam Sapaan, Perkenalan Diri & Ungkapan Sosial Keseharian)",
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
    "coreConceptSummary": "Countable Nouns merujuk pada unit diskrit yang sah diawali angka langsung dan memiliki bentuk jamak -s (\"two samples\"). Sebaliknya, Uncountable Nouns merujuk pada substansi massa atau konsep abstrak yang tidak boleh diawali angka langsung, dilarang dipasangi artikel a/an, tidak pernah berakhiran -s, dan selalu mengikat kata kerja tunggal (\"Research requires diligence\").\n\nUntuk menghitung nomina massa, gunakan Partitive Structure (wadah hitung + of + kata benda massa, misal \"two pieces of equipment\", bukan \"two equipments ❌\"). Waspadai pula Dual-Class Nouns (seperti experience) yang bisa berstatus tak terhitung saat bermakna umum dan menjadi terhitung saat merujuk pada peristiwa spesifik.",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Logika Entitas Diskrit vs Entitas Kontinu/Massa",
        "explanation": "Bayangkan perbedaan antara memegang segenggam kelereng dan segenggam air. Kelereng (Countable Nouns) memiliki wujud fisik yang terpisah jelas, sehingga sangat mudah untuk dihitung satu per satu. Sebaliknya, air (Uncountable Nouns) dipandang sebagai satu kesatuan kontinu atau konsep yang tak bertepi. Karena wujudnya yang menyatu inilah, Uncountable Nouns selalu dikunci dengan kata kerja tunggal dan tidak boleh hukumnya langsung disandingkan dengan angka.",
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
        "explanation": "Pernah melihat alat yang bisa berubah fungsi tergantung tombol mana yang kamu tekan? Banyak kosakata akademik kelas atas juga bersifat bunglon atau 'Dual-Class Nouns'. Saat kata 'experience' membicarakan pengalaman hidup secara meluas, ia adalah benda Uncountable. Tapi perhatikan betapa ajaibnya saat kamu membicarakan satu kejadian spesifik; ia tiba-tiba merubah wujud menjadi Countable ('an experience'), yang menuntut artikel dan bisa dijamakkan layaknya kejadian diskrit.",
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
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Write an Email, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) secara rutin menguji pembedaan countable vs uncountable beserta quantifier-nya.",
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
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) sering menguji pemilihan a vs an berdasar bunyi ('a university', 'an hour') dan artikel pada konsep umum.",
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
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Write an Email, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) sering menguji pasangan quantifier dengan kata benda terhitung vs tak terhitung.",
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
      "toeflApplication": "TOEFL iBT 2026 (Write an Email dan Build a Sentence, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) secara rutin menguji pembedaan its vs it's, possessive pronouns, dan reflexive pronouns.",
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
      "toeflApplication": "TOEFL iBT 2026 (Write an Email dan Build a Sentence, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) secara rutin menguji preposisi tanggal lengkap ('on May 5th') vs bulan ('in May') dan arah gerak.",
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
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Write an Email, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) secara rutin menguji kecocokan have/has dan kewajiban V3 setelah kata bantu Perfect.",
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
      "toeflApplication": "TOEFL iBT 2026 (Take an Interview dan Write an Email, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) menuntut pemilihan bentuk waktu sekarang yang selaras dengan penanda waktu kalimat.",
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
    "title": "Waktu Lampau (A2): Simple Past & Past Continuous",
    "subtitle": "Menceritakan kejadian selesai di masa lalu (V2 regular/irregular & did) serta latar belakang aksi yang terpotong (was/were + V-ing)",
    "levelBadge": "Fase 2 (A2) · Modul 18",
    "estimatedMinutes": 25,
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
        "note": "Pola 'had + V3' dan 'had been + V-ing' akan diperdalam pada Modul 33 (Fase 4 B2) agar pondasi Simple Past dan Past Continuous benar-benar kokoh dulu."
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
    "mentalModelIntro": "Di bahasa Indonesia, kita cukup menambahkan kata 'kemarin' atau 'tadi malam' tanpa mengubah kata kerjanya ('Kemarin saya pergi ke bank'). Dalam bahasa Inggris, kata kerjanya sendiri wajib berubah ke bentuk lampau (Simple Past / V2) saat kejadiannya sudah tuntas di masa lalu: 'Yesterday I went to the bank.'\n\nDi modul A2 ini, kita fokus memantapkan dua bentuk lampau paling penting dalam cerita sehari-hari: Simple Past (aksi selesai) dan Past Continuous (aksi yang sedang berjalan di latar belakang ketika kejadian lain terjadi). Adapun Past Perfect ('had + V3') dan Past Perfect Continuous ('had been + V-ing') akan kita bahas tuntas di Fase 4 (B2) Modul 33.",
    "coreConceptSummary": "Gunakan Simple Past (V2) untuk kejadian yang selesai pada waktu lampau yang jelas (yesterday, last night, two days ago, in 2020): 'We visited Bali in 2022.' Untuk kalimat negatif dan tanya, gunakan 'did not + V1' dan 'Did + Subjek + V1?'.\n\nGunakan Past Continuous (was/were + V-ing) untuk menggambarkan kegiatan yang sedang berlangsung di titik waktu lampau atau sebagai latar belakang yang terpotong oleh aksi singkat Simple Past: 'I was cooking dinner when the phone rang.' Catatan: Past Perfect dan Past Perfect Continuous diperdalam di Modul 33 (B2).",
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
      }
    ],
    "examBridge": {
      "ieltsApplication": "Kemampuan menceritakan pengalaman masa lalu dengan akurat memakai Simple Past dan Past Continuous dinilai langsung pada kriteria Grammatical Range and Accuracy di IELTS Speaking Part 2 dan Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Take an Interview dan Build a Sentence, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) secara rutin menguji kecocokan Simple Past dengan penanda waktu lampau spesifik serta pasangan when/while.",
      "scoringImpact": "Memantapkan V2 dan pola latar belakang 'was/were + V-ing' menjadi pijakan kokoh sebelum masuk ke kontras Present Perfect (Modul 19) dan Past Perfect (Modul 33)."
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
    "prerequisite": "Modul 18 (Waktu Lampau (A2): Simple Past & Past Continuous)",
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
      "toeflApplication": "TOEFL iBT 2026 (Write an Email, Build a Sentence, dan Take an Interview, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) sering menguji pembedaan for vs since dan larangan Present Perfect dengan penanda waktu lampau selesai.",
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
      "toeflApplication": "TOEFL iBT 2026 (Write an Email dan Build a Sentence, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) secara rutin menguji larangan 'will' di dalam klausa waktu setelah when, before, after, dan as soon as.",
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
    "prerequisite": "Modul 20 (Waktu Masa Depan (A2): Will, Be Going To & Present Continuous untuk Jadwal)",
    "advancedTerminology": [
      {
        "term": "Gerund vs To-Infinitive Preview",
        "plainLabel": "Pola dasar kata kerja + V-ing vs kata kerja + to + V1",
        "note": "Di level A2 kita kuasai dulu pasangan sehari-hari paling sering (enjoy/finish + V-ing; want/need/plan/decide + to V1) sebelum pendalaman B1 di Modul 25."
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
      "toeflApplication": "TOEFL iBT 2026 (Write an Email dan Build a Sentence, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) secara rutin menguji pola kata kerja inti dan kelengkapan klausa.",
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
    "id": "modul-06-noun-types",
    "stageNumber": 2,
    "stageName": "Fase 2: Elementary (CEFR A2)",
    "categoryKey": "Word Classes",
    "moduleNumber": 22,
    "title": "Arsitektur Noun: Proper, Common, Concrete, Abstract, dan Collective Nouns",
    "subtitle": "Mengenali entitas pembicaraan dan klasifikasi substantif dari konsep paling dasar",
    "levelBadge": "Fase 2 (A2) · Modul 22",
    "estimatedMinutes": 25,
    "prerequisite": "Modul 11 (Countable vs Uncountable Nouns & Partitive Expressions)",
    "isOptionalEnrichment": true,
    "advancedTerminology": [
      {
        "term": "Collective Noun Concord",
        "plainLabel": "Kesesuaian tunggal/jamak pada kata benda kelompok (team, committee)",
        "note": "Dalam bahasa Inggris standar internasional/Amerika, kata benda kelompok umumnya diperlakukan sebagai satu kesatuan tunggal ('The team has decided')."
      },
      {
        "term": "Nominalization & Compound Modifier",
        "plainLabel": "Membentuk kata benda abstrak dan kata benda penjelas tunggal",
        "note": "Kata benda pertama dalam gabungan ('shoe store', 'bus stop') selalu berbentuk tunggal."
      }
    ],
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat yang memuat nama diri berhuruf kapital (Proper Noun), satu kata benda kelompok (team/family/committee) dengan kata kerja konsisten, dan satu kata benda majemuk ('shoe store', 'bus ticket').",
      "exampleStarter": "Bandung is famous for its cool weather. Our office team has finished the weekly plan. I bought a new bus ticket at the corner shop.",
      "rubricChecks": [
        "Semua nama diri (orang, kota, negara, institusi) diawali huruf kapital.",
        "Kata benda kelompok (team, committee, family) memakai kata kerja dan kata ganti yang konsisten ('has submitted its report').",
        "Kata benda penjelas di depan kata benda majemuk berbentuk tunggal ('shoe store', 'student card', bukan 'shoes store')."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Bayangkan kamu sedang memasuki perpustakaan raksasa tempat seluruh pengetahuan diklasifikasikan ke dalam ruang-ruang khusus: arsip nama tokoh unik, aula benda generik, ruang organisasi kelompok, dan galeri konsep abstrak nirwujud. Dalam bahasa Inggris, sistem kata benda (Noun) bekerja persis seperti perpustakaan tersebut untuk melabeli realitas dengan tertib.\n\nDi modul ini, kita akan membedah empat kategori nomina: Proper Nouns (nama diri berhuruf kapital), Common Nouns (benda umum), Collective Nouns (kelompok satu kesatuan), dan Abstract Nouns (konsep abstrak). Kamu juga akan menguasai kaidah Modifying Noun, yaitu aturan baku bahwa kata benda penjelas di depan istilah majemuk wajib selalu berbentuk tunggal (\"student dormitories\", bukan \"students dormitories\").",
    "coreConceptSummary": "Kata benda terbagi atas 4 kategori: Proper Nouns (nama entitas spesifik berhuruf kapital), Common Nouns (objek generik yang membutuhkan penentu jika tunggal), Collective Nouns (kelompok individu yang dalam American English diperlakukan tunggal: \"The committee has decided\"), dan Abstract Nouns (konsep nirwujud pembentuk wacana ilmiah).\n\nNomina abstrak dibentuk melalui sufiks derivasional seperti -tion, -ment, -ity, dan -ence dalam proses Nominalization (nominalisasi). Pada istilah majemuk (Noun Compound), kata benda pertama berfungsi sebagai Modifying Noun dan WAJIB berbentuk tunggal (\"toothbrush\", bukan \"teethbrush\").",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Taksonomi 4 Kategori Nomina & Karakteristik Susunan Kalimat",
        "explanation": "Bayangkan kamu masuk ke perpustakaan raksasa yang koleksinya dipisah rapi ke dalam empat ruang. Ruang VIP adalah 'Proper Nouns' untuk nama-nama spesifik yang selalu diagungkan dengan huruf kapital, seperti Oxford University atau Dr. Vance. Di ruang sebelahnya ada 'Common Nouns', benda-benda generik yang butuh pengawal pengikat (determiner) jika berdiri tunggal. Lalu ada 'Collective Nouns' tempat rombongan kelompok berkumpul, dan terakhir 'Abstract Nouns', tempat bersemayamnya ide-ide tanpa wujud fisik namun esensial seperti integritas dan validitas.",
        "formula": "Proper Noun [Kapital] | Common Noun [Determiner + Noun] | Collective Noun [Grup] | Abstract Noun [Konsep Nirwujud]",
        "examples": [
          {
            "sentence": "Rina attended a summer course at Oxford University.",
            "translation": "Rina mengikuti kursus musim panas di Universitas Oxford.",
            "note": "Rina & Oxford University = Proper Nouns (Kapital)."
          },
          {
            "sentence": "The practical value of the schedule was discussed by the committee.",
            "translation": "Nilai praktis dari jadwal tersebut dibahas oleh komite.",
            "note": "validity = Abstract Noun, committee = Collective Noun."
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Collective Nouns: Keselarasan Tunggal vs Jamak (American vs British Concord)",
        "explanation": "Coba amati bagaimana orang Amerika dan Inggris memandang sebuah tim sepak bola secara berbeda. Bagi American English, sebuah komite atau tim dilihat murni sebagai satu kesatuan solid, sehingga verbanya tunggal (The committee has decided). Namun dalam British English, jika mereka ingin menyoroti anggota individunya yang bergerak masing-masing, kata kerja jamak pun diperbolehkan. Nah, sebagai penulis akademik formal, mengambil rute Amerika dengan menganggapnya tunggal adalah jalur yang paling aman dan tak terbantahkan.",
        "formula": "Collective Noun (Sebagai 1 Entitas Utuh) + SINGULAR VERB (has / is / analyzes)",
        "examples": [
          {
            "sentence": "The editorial board has reached a unanimous consensus.",
            "translation": "Dewan editorial telah mencapai konsensus bulat.",
            "note": "The editorial board dihitung sebagai 1 unit institusi -> has."
          },
          {
            "sentence": "The school team is planning a community sports day.",
            "translation": "Tim sekolah sedang merencanakan hari olahraga komunitas.",
            "note": "team dihitung sebagai 1 kelompok utuh -> is."
          }
        ],
        "commonPitfall": "Mengganti pronoun rujukan secara tidak konsisten dalam satu kalimat, misalnya \"The team has submitted their report ❌\" (inkonsisten antara has tunggal dan their jamak). Gunakan \"The team has submitted its report ✔\"."
      },
      {
        "stepNumber": "03",
        "title": "Nomina Abstrak & Pembentukan Suffix Akademik",
        "explanation": "Kalau kamu ingin tulisanmu memancarkan aura ilmiah, kamu harus berteman baik dengan Nomina Abstrak. Menariknya, kata-kata sakti ini tidak muncul begitu saja, melainkan diciptakan di 'pabrik morfologi' dari kata kerja atau kata sifat yang diberi imbuhan. Bayangkan sebuah kata kerja biasa tiba-tiba disulap menjadi konsep gagah hanya dengan menempelkan akhiran derivasional seperti -tion (distribution), -ment (development), -ity (feasibility), atau -ence (significance). Inilah fondasi utama yang akan memperkaya kosakata akademikmu.",
        "formula": "Verb/Adj + Suffix (-tion / -ment / -ity / -ence) -> Abstract Noun",
        "examples": [
          {
            "sentence": "The implementation of the environmental directive faced significant resistance.",
            "translation": "Penerapan arahan lingkungan tersebut menghadapi resistensi yang signifikan.",
            "note": "implementation (dari implement), resistance (dari resist) = Abstract Nouns."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Noun Compounds & Kaidah Modifikasi Jamak Asimetris",
        "explanation": "Apa yang terjadi jika dua kata benda bertabrakan dan melebur menjadi satu istilah baru? Terciptalah Noun Compound, di mana kata benda terdepan mendadak beralih profesi menjadi modifikator (Modifying Noun). Ada kaidah utama yang tak boleh ditawar di sini: sang modifikator WAJIB menanggalkan identitas jamaknya dan selalu tampil dalam wujud tunggal. Itulah mengapa kita menyebutnya 'shoe store', bukan 'shoes store', tak peduli ada berapa ribu pasang sepatu yang dijual di dalam toko tersebut.",
        "formula": "Modifying Noun (SELALU TUNGGAL) + Head Noun (Bisa Tunggal/Jamak)",
        "examples": [
          {
            "sentence": "The hotel purchased new toothbrushes for its guest rooms.",
            "translation": "Hotel itu membeli sikat gigi baru untuk kamar tamunya.",
            "note": "tooth (tunggal) + brushes (jamak), BUKAN teethbrushes."
          },
          {
            "sentence": "The policy established multiple eye clinics across rural provinces.",
            "translation": "Kebijakan tersebut mendirikan beberapa klinik mata di berbagai provinsi pedesaan.",
            "note": "eye (tunggal) + clinics (jamak), BUKAN eyes clinics."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The university built three new students dormitories.",
          "correctSentence": "The university built three new student dormitories.",
          "linguisticReason": "Kata benda penjelas \"student\" tidak boleh dijamakkan menjadi \"students\", meskipun menampung banyak mahasiswa."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Pemakaian kata benda abstrak dan kapitalisasi nama diri yang rapi mendukung kriteria Lexical Resource dan akurasi mekanis di IELTS Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Academic Discussion dan Write an Email, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) menilai konsistensi kesesuaian kata benda kelompok dan bentuk kata benda majemuk.",
      "scoringImpact": "Menambah ketelitian ejaan kapital, konsistensi kata benda kelompok, dan ketepatan kata benda majemuk sebagai pengayaan opsional."
    },
    "goldenRules": [
      "Awali semua Proper Noun dengan huruf kapital.",
      "Perlakukan Abstract Noun sebagai uncountable kecuali dalam konteks partitif khusus.",
      "Perlakukan Collective Noun sebagai unit tunggal (singular)."
    ],
    "questions": [
      {
        "id": "q-m06-3",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "Which of the following sentences correctly utilizes a collective noun with plural concord to emphasize individual actions of its members?",
        "options": [
          "The jury are divided in their individual opinions regarding the final verdict.",
          "The jury is divided in their individual opinions regarding the final verdict.",
          "The jury were agreed to its final singular verdict.",
          "The jury was arguing with themselves all afternoon."
        ],
        "correctAnswer": "The jury are divided in their individual opinions regarding the final verdict.",
        "explanation": "Dalam British English (dan diakui dalam standar akademik internasional), collective noun seperti \"jury\", \"team\", atau \"committee\" dapat menggunakan verba dan pronoun jamak (\"are divided in their opinions\") ketika menyoroti tindakan terpisah dari masing-masing anggota kelompok.",
        "ruleReference": "Modul 22: Collective Noun Concord Nuances",
        "errorTag": "SVA-BASIC"
      },
      {
        "id": "q-m06-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Which of the following words is an Abstract Noun?",
        "options": [
          "Professor",
          "Bicycle",
          "Library",
          "Resilience"
        ],
        "correctAnswer": "Resilience",
        "explanation": "\"Resilience\" (ketangguhan) adalah konsep abstrak mental yang tidak berwujud fisik.",
        "ruleReference": "Modul 22: Abstract Nouns",
        "errorTag": "ARTICLE-PLURAL"
      },
      {
        "id": "q-m06-2",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "The neighborhood committee _____ reached a unanimous decision regarding the park.",
        "options": [
          "having",
          "has",
          "are",
          "have"
        ],
        "correctAnswer": "has",
        "explanation": "\"The research committee\" adalah Collective Noun yang bertindak sebagai satu kesatuan unit tunggal -> \"has\".",
        "ruleReference": "Modul 22: Collective Noun Agreement",
        "errorTag": "SVA-BASIC"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m06-2",
        "flawedSentence": "The criterion for selecting candidates are extremely demanding.",
        "flawLocation": "criterion ... are",
        "correctedSentence": "The criteria for selecting candidates are extremely demanding.",
        "linguisticExplanation": "\"Criterion\" adalah bentuk tunggal (Greek singular). Untuk verba jamak \"are\", bentuk jamaknya adalah \"criteria\". Jika ingin tetap tunggal, gunakan \"The criterion is...\".",
        "acceptedVariations": [
          "The criterion for selecting candidates is extremely demanding."
        ],
        "errorTag": "ARTICLE-PLURAL",
        "acceptedFixes": [
          "The criterion for selecting candidates is extremely demanding.",
          "The criteria for selecting candidates are extremely demanding"
        ]
      },
      {
        "id": "ec-m06-1",
        "flawedSentence": "The informations provided by the ministry were insufficient.",
        "flawLocation": "informations",
        "correctedSentence": "The information provided by the ministry was insufficient.",
        "linguisticExplanation": "\"Information\" adalah abstract/uncountable noun murni yang tidak pernah memiliki bentuk jamak \"informations\".",
        "errorTag": "ARTICLE-PLURAL",
        "acceptedFixes": [
          "The information provided by the ministry was insufficient"
        ]
      }
    ]
  },
  {
    "id": "modul-12-stative-vs-dynamic-verbs",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 23,
    "title": "Stative Verbs vs Dynamic Verbs: Kognisi, Emosi, Persepsi & Kepemilikan",
    "subtitle": "Memahami mengapa kata kerja kondisi permanen menolak bentuk continuous (-ing)",
    "levelBadge": "Fase 3 (B1) · Modul 23",
    "estimatedMinutes": 25,
    "prerequisite": "Modul 21 (Pola Dasar Kata Kerja (like + V-ing, want + to V, can/should) & Kalimat Utuh)",
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat level B1: dua memakai kata kerja keadaan (know, believe, own, consist of, understand) tanpa -ing, dan satu menunjukkan perubahan makna saat dipakai dalam bentuk -ing (mis. 'I am thinking about...' atau 'She is tasting...').",
      "exampleStarter": "This course consists of five practical modules. I understand your point clearly. Right now, I am thinking about moving closer to my office.",
      "rubricChecks": [
        "Kata kerja keadaan (understand, know, contain, consist of, belong) ditulis dalam bentuk Simple, bukan Continuous (-ing).",
        "Jika memakai kata kerja makna ganda dalam -ing ('is thinking about', 'is having lunch'), maknanya benar-benar aksi aktif.",
        "Subjek dan kata kerja selaras di setiap kalimat."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Bayangkan pohon purba yang mencatat pergantian musim dari dalam serat kayunya sendiri. Kata kerja tidak beraturan (Irregular Verbs) bekerja dengan prinsip alami yang sama. Alih-alih menempelkan akhiran standar -ed, kata kerja kuat ini menandai masa lampau lewat pergeseran vokal internal yang berirama (Ablaut Pattern seperti sing-sang-sung).\n\nDi modul ini, kita akan memetakan ratusan kata kerja tak beraturan ke dalam 4 keluarga pola morfologis yang simetris (AAA, ABB, ABA, ABC). Kamu juga akan menguasai pembeda sejati pada pasangan kata rancu yang sering mengecoh: lie vs lay serta rise vs raise berdasarkan ada tidaknya objek sasaran.",
    "coreConceptSummary": "Irregular Verbs (Strong Verbs) menandai perubahan tenses melalui pergeseran bunyi vokal internal (Ablaut Pattern). Morfologinya terbagi ke dalam 4 pola: AAA tanpa perubahan (cost-cost-cost), ABB dengan bentuk lampau dan partisipel kembar (buy-bought-bought), ABA yang kembali ke bentuk awal (run-ran-run), dan ABC dengan tiga wujud berbeda (write-wrote-written).\n\nBeberapa bentuk lampau kuno berakhiran -en bertindak sebagai Partisipel Adjektiva murni (\"a sunken ship\"), kontras dengan verba aktif ber-tenses (\"the ship has sunk\"). Untuk pasangan kata rancu: gunakan lie (berbaring) dan rise (naik sendiri) untuk aksi intransitif tanpa objek, serta gunakan lay (meletakkan) dan raise (menaikkan) untuk aksi transitif berobjek langsung.",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Prinsip Fonologis Ablaut Pattern (Gradasi Vokal)",
        "explanation": "Pernah bertanya-tanya kenapa sing berubah jadi sang dan bukan singed? Ini karena adanya fenomena Ablaut, yaitu sebuah trik kuno bahasa Inggris di mana vokal di dalam kata itu sendiri berubah untuk menandakan waktu yang berbeda. Daripada menghafal ratusan kata tanpa arah, coba perhatikan pola vokal /i/ yang bergeser ke /æ/ lalu ke /ʌ/, seperti pada drink-drank-drunk atau begin-began-begun. Dengan mengenali irama perubahan suara ini, kamu bisa menguasai puluhan kata kerja ireguler sekaligus dengan jauh lebih mudah.",
        "formula": "V1 (Base /i/) -> V2 (Past /æ/) -> V3 (Participle /ʌ/)",
        "examples": [
          {
            "sentence": "The algorithm began the deep learning training sequence yesterday.",
            "translation": "Algoritma tersebut memulai urutan pelatihan deep learning kemarin.",
            "note": "began = V2 (Past)."
          },
          {
            "sentence": "The team has begun analyzing the telemetry logs.",
            "translation": "Tim telah mulai menganalisis log telemetri.",
            "note": "has begun = V3 (Participle)."
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Klasifikasi 4 Pola Morfologis Utama",
        "explanation": "Menghafal irregular verbs atau kata kerja tak beraturan tidak harus terasa seperti mimpi buruk kalau kamu tahu rahasia pengelompokannya. Sebenarnya, mereka cuma terbagi ke dalam empat pola morfologis yang sangat sederhana. Ada kelompok AAA yang super malas karena tidak berubah sama sekali (seperti cost-cost-cost), kelompok ABB di mana bentuk kedua dan ketiganya kembar (buy-bought-bought), lalu kelompok ABA yang bentuk pertama dan ketiganya sama (run-ran-run), dan terakhir kelompok ABC di mana ketiganya tampil beda penuh (write-wrote-written). Begitu kamu mengenali pola-pola ini, otakmu akan otomatis mengelompokkannya tanpa perlu dipaksa.",
        "formula": "AAA: V1=V2=V3 | ABB: V2=V3 | ABA: V1=V3 | ABC: V1≠V2≠V3",
        "examples": [
          {
            "sentence": "The novel virus spread rapidly across urban centers.",
            "translation": "Virus baru tersebut menyebar dengan cepat ke seluruh pusat kota.",
            "note": "spread = V2 (Pola AAA)."
          },
          {
            "sentence": "The author has written an authoritative treatise on macroeconomic stability.",
            "translation": "Penulis telah menulis risalah otoritatif tentang stabilitas makroekonomi.",
            "note": "has written = V3 (Pola ABC)."
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Partisipel Past Berfungsi Adjektiva vs Verba",
        "explanation": "Tahukah kamu bahwa beberapa irregular verbs punya dua bentuk masa lampau yang fungsinya bertolak belakang? Bentuk kuno yang berakhiran -en sekarang sudah beralih profesi dan bertindak murni sebagai kata sifat atau Adjectiva, seperti saat kita menyebut 'drunken behavior' atau 'sunken treasure'. Di sisi lain, bentuk yang lebih modern tetap setia pada tugas aslinya sebagai kata kerja (Verba) untuk menyatakan aktivitas yang sudah selesai, seperti 'he has drunk' atau 'the ship has sunk'. Jadi, perhatikan baik-baik apakah kamu sedang mendeskripsikan suatu benda atau menceritakan sebuah tindakan.",
        "formula": "Adjektiva Atributif: [Archaic -en Participle] + Noun | Verba Perfek: HAVE + [Standard V3 Participle]",
        "examples": [
          {
            "sentence": "Marine archaeologists discovered a sunken vessel off the coast of Crete.",
            "translation": "Arkeolog maritim menemukan sebuah kapal karam di lepas pantai Kreta.",
            "note": "sunken = Adjektiva atributif."
          },
          {
            "sentence": "The submarine has sunk to a depth of three thousand meters.",
            "translation": "Kapal selam tersebut telah tenggelam ke kedalaman tiga ribu meter.",
            "note": "has sunk = Verba perfektif."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Verba Rancu Kerap Tertukar: Lie/Lay & Rise/Raise",
        "explanation": "Ini dia dua pasang kata kerja yang paling sering menimbulkan kekeliruan bahkan penutur asli sekalipun: LIE melawan LAY, dan RISE melawan RAISE. Kunci rahasianya ada pada kebutuhan akan objek; Lie (berbaring) dan Rise (naik sendiri) adalah intransitif yang aksinya dilakukan oleh subjek tanpa melibatkan benda lain. Sebaliknya, Lay (meletakkan sesuatu) dan Raise (menaikkan sesuatu) adalah transitif yang selalu butuh objek yang dikenai pekerjaan tersebut. Ingat saja, kamu bisa 'raise your hand' karena ada tangan yang diangkat, tapi matahari akan 'rise' dengan sendirinya di pagi hari.",
        "formula": "LIE (Intransitif, No Object): lie / lay / lain || LAY (Transitif, + Object): lay / laid / laid",
        "examples": [
          {
            "sentence": "The solution lies in structural economic reform.",
            "translation": "Solusinya terletak pada reformasi ekonomi struktural.",
            "note": "lies = Intransitif (tanpa objek penderita)."
          },
          {
            "sentence": "The researcher laid the sterile petri dish on the workbench.",
            "translation": "Peneliti tersebut meletakkan cawan petri steril di atas meja kerja.",
            "note": "laid = Transitif (diikuti objek petri dish)."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Global temperatures have raised by 1.2 degrees Celsius.",
          "correctSentence": "Global temperatures have risen by 1.2 degrees Celsius.",
          "linguisticReason": "Temperatur naik dengan sendirinya (Intransitif), sehingga kata kerja yang tepat adalah \"risen\" dari \"rise\", bukan \"raised\" dari kata kerja transitif \"raise\"."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penggunaan akurat kata kerja statif (consists of, comprises, indicates, understands) mendukung ketepatan tata bahasa pada kriteria Grammatical Range and Accuracy di IELTS Writing dan Speaking.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Academic Discussion, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) menguji larangan bentuk progresif pada kata kerja keadaan dan pergeseran makna dinamis.",
      "scoringImpact": "Menghilangkan kesalahan khas seperti 'is consisting of' atau 'am not understanding' pada kalimat deskriptif."
    },
    "goldenRules": [
      "Jangan gunakan bentuk -ing pada kata kerja kognisi, kepemilikan, dan relasi (consist, belong, contain).",
      "Consist of tidak pernah pasif dan tidak pernah continuous (is consisting ❌)."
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
        "id": "q-m12-2b",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Select the sentence where \"look\" is used as a LINKING VERB (not an action verb):",
        "options": [
          "The supervisor looked through all submissions carefully.",
          "The students look at the projection screen during the lecture.",
          "The new research proposal looks promising to the faculty board.",
          "They are looking for a qualified research assistant."
        ],
        "correctAnswer": "The new research proposal looks promising to the faculty board.",
        "explanation": "Dalam pilihan ini, \"looks\" menghubungkan subjek \"proposal\" dengan adjektiva \"promising\" (Subject Complement), sehingga berfungsi sebagai linking verb. Pilihan lain menggunakan \"look/looked/looking\" sebagai kata kerja aksi dengan arah pandang.",
        "ruleReference": "Modul 23: Linking vs Action Verb Distinction",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-m12-3b",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "Which sentence contains an INCORRECTLY used stative verb in the progressive form?",
        "options": [
          "The committee is currently evaluating the submitted proposals.",
          "The technician is calibrating the centrifuge for the experiment.",
          "The software is processing large volumes of genomic data.",
          "The scientist is knowing the answer to this hypothesis."
        ],
        "correctAnswer": "The scientist is knowing the answer to this hypothesis.",
        "explanation": "\"Know\" adalah stative verb (verba statif kognitif) yang menggambarkan kondisi mental, sehingga tidak boleh digunakan dalam bentuk progresif \"-ing\". Bentuk yang benar adalah \"The scientist knows the answer\".",
        "ruleReference": "Modul 23: Stative Verbs Cannot Use Progressive Form",
        "errorTag": "VERB-PATTERN"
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
        "id": "ec-m12-2",
        "flawedSentence": "The soup is tasting delicious after the chef added more herbs and spices.",
        "flawLocation": "is tasting",
        "correctedSentence": "The soup tastes delicious after the chef added more herbs and spices.",
        "linguisticExplanation": "\"Taste\" sebagai linking verb yang mendeskripsikan kualitas subjek adalah stative verb. Stative verbs tidak boleh digunakan dalam bentuk progresif. Gunakan Simple Present \"tastes\".",
        "errorTag": "VERB-PATTERN",
        "acceptedFixes": [
          "The soup tastes delicious after the chef added more herbs and spices"
        ]
      }
    ]
  },
  {
    "id": "modul-13-linking-verbs",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 24,
    "title": "Linking Verbs & Subject Complements (Be, Seem, Appear, Remain, Become)",
    "subtitle": "Menghubungkan atribut sifat ke subjek serta batasan penggunaan adverb",
    "levelBadge": "Fase 3 (B1) · Modul 24",
    "estimatedMinutes": 20,
    "prerequisite": "Modul 23 (Stative Verbs vs Dynamic Verbs: Kognisi, Emosi, Persepsi & Kepemilikan)",
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat memakai linking verbs berbeda (seem, appear, remain, become, feel, sound, taste) yang langsung diikuti kata sifat (Adjective), bukan kata keterangan -ly.",
      "exampleStarter": "The new train schedule seems reliable. Even during heavy rain, the main bridge remains safe. Your plan sounds practical for our team.",
      "rubricChecks": [
        "Setelah linking verbs (seem, remain, feel, sound, smell, taste, become), kata pelengkapnya berupa kata sifat ('realistic', 'smooth', 'calm'), bukan '-ly'.",
        "Kalimat menyatakan keadaan/kesan subjek, bukan tindakan fisik pada objek.",
        "Bentuk tenses dan kesesuaian subjek-kata kerja tepat."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Bayangkan memutar kenop volume atau memasang filter warna pada lensa kamera. Fakta peristiwanya tetap sama, namun filter yang kamu pasang sanggup mengubah kalimat menjadi izin santai, kemungkinan tipis, atau keharusan mutlak. Inilah fungsi Modal Auxiliaries (can, must, should, might) sebagai instrumen pengatur sikap dan derajat kepastian kalimat.\n\nDi modul ini, kamu akan membedakan Modalitas Deontik (aturan sosial dan kewajiban) dari Modalitas Epistemik (penalaran logis berbasis bukti). Kamu juga akan menguasai formula Past Modals (Modal + HAVE + V3) untuk deduksi masa lalu serta memanfaatkan Semi-Modals untuk teknik Academic Hedging yang elegan.",
    "coreConceptSummary": "Modal Auxiliaries bersifat invarian (tidak pernah berakhiran -s, menolak to-infinitive, dan selalu diikuti Bare Infinitive). Modals menjalankan dua fungsi: Modalitas Deontik untuk aturan dan kewajiban (\"You must wear goggles\"), serta Modalitas Epistemik untuk mengukur kepastian bukti dari spekulatif hingga mutlak (\"might be\" < \"should be\" < \"must be\").\n\nUntuk deduksi masa lalu, gunakan Past Modals (Modal + HAVE + V3: \"They must have known\"). Semi-Modals (have to, be able to) digunakan sebagai pengisi celah bentuk tenses yang tidak dimiliki modal murni (\"will be able to\"). Penguasaan modalitas adalah fondasi teknik Academic Hedging untuk melunakkan klaim ilmiah secara objektif.",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Karakteristik Sintaksis Modals Murni",
        "explanation": "Coba bayangkan Modal Auxiliaries seperti can, will, atau must ini sebagai kata kerja dengan prinsip yang sangat kaku dan hindari diubah. Pertama, mereka ini invarian, artinya tidak akan pernah mau ditambahi akhiran '-s' meskipun subjeknya orang ketiga tunggal. Kedua, mereka selalu menuntut pasangannya berupa Bare Infinitive Complement, alias kata kerja dasar yang tampil polos tanpa embel-embel 'to' di depannya. Terakhir, mereka adalah operator mandiri yang sangat tangguh, sehingga kamu bisa langsung menempelkan kata 'not' tanpa perlu repot-repot memanggil kata bantu seperti 'do' atau 'does'.",
        "formula": "Subject + Modal + not + Bare Infinitive (V1)",
        "examples": [
          {
            "sentence": "The experimental findings may indicate a novel biological mechanism.",
            "translation": "Temuan eksperimental tersebut mungkin mengindikasikan mekanisme biologis baru.",
            "note": "may + indicate (Bare Infinitive)."
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Modalitas Deontik vs Modalitas Epistemik",
        "explanation": "Ketika kamu memakai modals, kamu sebenarnya sedang menyiarkan dua jenis pesan yang berbeda: Deontik atau Epistemik. Modalitas Deontik itu ibarat kamu sedang menjadi polisi aturan; fokusnya pada izin, kewajiban, atau keharusan seperti saat kamu menegaskan 'You must wear a mask'. Namun, saat kamu memakai Modalitas Epistemik, kamu sedang menjadi detektif yang menarik kesimpulan logis dari bukti-bukti yang ada. Di sinilah kamu bermain dengan spektrum keyakinan, mulai dari Must kalau kamu sangat yakin, turun ke Should untuk kemungkinan besar, sampai ke Might atau Could kalau kamu sekadar menebak secara spekulatif.",
        "formula": "Epistemik Hierarchy: MUST (Sangat Yakin/Pasti) > SHOULD (Kemungkinan Besar) > MAY/MIGHT/COULD (Mungkin/Spekulatif)",
        "examples": [
          {
            "sentence": "Given the statistical correlation, the hypothesis must be accurate.",
            "translation": "Mengingat korelasi statistik tersebut, hipotesis itu pasti akurat.",
            "note": "must = Epistemik (kesimpulan logis kuat)."
          },
          {
            "sentence": "The projected climate impacts could exacerbate regional geopolitical tensions.",
            "translation": "Dampak iklim yang diproyeksikan dapat memperburuk ketegangan geopolitik regional.",
            "note": "could = Epistemik spekulatif (Hedging)."
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Past Modal Modulations: Deduksi & Penyesalan Masa Lalu",
        "explanation": "Bagaimana caranya bercerita tentang keharusan atau kemungkinan di masa lalu kalau modals sendiri seringkali tidak punya bentuk lampau yang pas? Trik rahasianya adalah dengan menggabungkan modals tersebut dengan wujud Present Perfect, yaitu HAVE diikuti kata kerja bentuk ketiga (V3). Perpaduan ini menciptakan nuansa makna yang sangat spesifik, misalnya Must have untuk kesimpulan pasti di masa lalu, atau Could have untuk membicarakan peluang yang sayangnya tidak pernah terwujud. Kamu bahkan bisa memakai Should have untuk mengekspresikan evaluasi bernada penyesalan tentang hal yang semestinya dilakukan tapi terabaikan.",
        "formula": "Subject + Modal + HAVE + Past Participle (V3)",
        "examples": [
          {
            "sentence": "The control group must have received the placebo during the double-blind trial.",
            "translation": "Kelompok kontrol pasti telah menerima plasebo selama uji coba buta ganda.",
            "note": "must have received = deduksi masa lampau yang sangat meyakinkan."
          },
          {
            "sentence": "The ministry should have enacted stricter carbon regulations earlier.",
            "translation": "Kementerian seharusnya telah memberlakukan regulasi karbon yang lebih ketat lebih awal.",
            "note": "should have enacted = evaluasi normatif terhadap keputusan masa lalu."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Semi-Modals & Peran Register Akademik",
        "explanation": "Kadang-kadang, modals murni punya keterbatasan karena mereka tidak bisa digabungkan satu sama lain atau diubah bentuknya. Di sinilah Semi-modals seperti have to, ought to, atau be able to datang sebagai pahlawan penyelamat. Mereka sangat unik karena menggabungkan kekuatan makna modal dengan keluwesan kata kerja reguler yang bisa diinfleksikan sesuka hati. Alhasil, kamu bisa menutupi celah tata bahasa, misalnya memakai 'will be able to' untuk bentuk masa depan, karena formasi 'will can' jelas tidak mungkin diucapkan dalam bahasa Inggris.",
        "formula": "Future Ability: will be able to + V1 | Obligasi Objektif: has/have to + V1",
        "examples": [
          {
            "sentence": "With advanced quantum computing, researchers will be able to simulate complex molecular bonds.",
            "translation": "Dengan komputasi kuantum canggih, para peneliti akan mampu mensimulasikan ikatan molekul yang kompleks.",
            "note": "will be able to (menggantikan will can yang ilegal)."
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penggunaan linking verbs yang tepat (remain stable, appear plausible, feel smooth) mendukung variasi kalimat pada kriteria Grammatical Range and Accuracy dan Lexical Resource di IELTS Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) sering menguji pemilihan kata sifat (Adjective) alih-alih kata keterangan (-ly) setelah seem, remain, feel, dan sound.",
      "scoringImpact": "Mencegah kesalahan umum menempelkan akhiran '-ly' setelah kata kerja penghubung."
    },
    "goldenRules": [
      "Gunakan ADJECTIVE (bukan adverb -ly) setelah linking verbs (The food smells delicious, bukan deliciously).",
      "Remain, seem, appear, become adalah linking verbs formal esensial."
    ],
    "questions": [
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
        "ruleReference": "Modul 24: Copular Verbs with Dual Functions",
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
        "ruleReference": "Modul 24: Linking Verbs and Predicate Adjectives",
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
        "ruleReference": "Modul 24: Linking Verbs with Adjectives",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m13-2b",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "After the chemical reaction, the solution _____ a distinctly acrid, pungent odour.",
        "options": [
          "smelled like",
          "smells",
          "smell",
          "is smelling"
        ],
        "correctAnswer": "smells",
        "explanation": "\"Smell\" sebagai linking verb (indra) menyatakan sifat atau kondisi subjek yang statis, sehingga menggunakan Simple Present \"smells\" dan diikuti adjektiva, bukan adverbia.",
        "ruleReference": "Modul 24: Sensory Linking Verbs",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m13-3b",
        "category": "Sentence Architecture",
        "difficulty": "Lanjutan",
        "question": "Identify the sentence where \"grow\" functions as a LINKING VERB indicating change of state:",
        "options": [
          "The student grew frustrated with the complexity of quantum mechanics.",
          "Farmers grow organic vegetables in the highland region.",
          "Plants grow faster under controlled temperature conditions.",
          "The research team grew considerably over the past academic year."
        ],
        "correctAnswer": "The student grew frustrated with the complexity of quantum mechanics.",
        "explanation": "Dalam kalimat ini, \"grew\" menghubungkan subjek \"The student\" dengan adjektiva \"frustrated\" dan menunjukkan perubahan kondisi (change-of-state linking verb). Pilihan lain menggunakan \"grow\" sebagai kata kerja aksi intransitif.",
        "ruleReference": "Modul 24: Change-of-State Linking Verbs (become, grow, turn)",
        "errorTag": "WORD-FORM"
      }
    ],
    "errorCorrectionTasks": [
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
      },
      {
        "id": "ec-m13-2",
        "flawedSentence": "After the experiment, the solution turned acidly and changed color.",
        "flawLocation": "turned acidly",
        "correctedSentence": "After the experiment, the solution turned acidic and changed color.",
        "linguisticExplanation": "\"Turned\" adalah linking verb. Subject Complement harus berupa ADJEKTIVA (\"acidic\"), bukan adverbia (\"acidly\").",
        "errorTag": "WORD-FORM",
        "acceptedFixes": [
          "After the experiment, the solution turned acidic and changed color"
        ]
      }
    ]
  },
  {
    "id": "modul-b1-gerunds-infinitives",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 25,
    "title": "Gerunds (V-ing) vs To-Infinitives (To + V1): Pola Kata Kerja & Makna",
    "subtitle": "Menentukan kapan kata kerja diikuti V-ing atau To-V1, gerund sebagai subjek dan setelah preposisi, serta pasangan yang berubah makna",
    "levelBadge": "Fase 3 (B1) · Modul 25",
    "estimatedMinutes": 22,
    "prerequisite": "Modul 24 (Linking Verbs & Subject Complements (Be, Seem, Appear, Remain, Become))",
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
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penggunaan Gerund sebagai subjek ('Building daily habits...'), preposisi + V-ing, dan pola 'It is important to...' memperkaya variasi struktur pada kriteria Grammatical Range and Accuracy di IELTS Writing Task 2.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Write an Email, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) sering menguji preposisi + V-ing ('look forward to receiving') dan pola kata kerja pemicu Gerund vs To-Infinitive.",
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
        "ruleReference": "Modul 25: Preposisi + Gerund",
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
        "ruleReference": "Modul 25: Kata Kerja Pemicu Gerund",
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
        "ruleReference": "Modul 25: Stop + V-ing vs Stop + To-V1",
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
        "ruleReference": "Modul 25: Gerund sebagai Subjek",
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
        "ruleReference": "Modul 25: Remember + V-ing vs To-V1",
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
        "ruleReference": "Modul 25: Infinitive of Purpose",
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
      }
    ]
  },
  {
    "id": "modul-14-modals-auxiliaries",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 26,
    "title": "Modal Auxiliaries: Primary vs Modals (Can, Could, Must, Should, May, Might)",
    "subtitle": "Mekanisme kata kerja bantu modalitas, derajat kepastian, dan kaidah baku Bare Infinitive",
    "levelBadge": "Fase 3 (B1) · Modul 26",
    "estimatedMinutes": 25,
    "prerequisite": "Modul 25 (Gerunds (V-ing) vs To-Infinitives (To + V1): Pola Kata Kerja & Makna)",
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat memakai kata bantu modal berbeda: satu keharusan/saran (must/should), satu kemungkinan lembut/hedging (may/might/could), dan satu deduksi masa lalu (must have / might have + V3).",
      "exampleStarter": "Commuters should check the train schedule early. Remote work may reduce daily traffic in major cities. The streets are wet, so it must have rained last night.",
      "rubricChecks": [
        "Modal murni (must, should, may, might, can, could) langsung diikuti V1 polos TANPA 'to' dan tanpa akhiran '-s'.",
        "Deduksi masa lalu memakai pola lengkap 'modal + have + V3' ('must have rained', bukan 'must rained').",
        "Tingkat kepastian modal (must vs might/may) sesuai dengan bukti dalam kalimat."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Bayangkan perbedaan antara rekaman video yang menangkap orang berlari dan lukisan potret yang menangkap ekspresi tenang seorang tokoh. Dalam bahasa Inggris, ada garis batas tegas antara Dynamic Verbs (aksi fisik yang berproses) dan Stative Verbs (status kondisi batin atau kepemilikan yang menetap).\n\nDi modul ini, kamu akan memahami mengapa kata kerja statif dilarang menggunakan bentuk continuous (-ing). Kita juga akan membedah kata kerja berkepribadian ganda (Dual-Meaning Verbs) seperti think dan have yang bisa berganti makna saat berubah wujud dinamis, serta menguasai verba sensoris saat bertindak sebagai cermin sifat versus aksi fisik.",
    "coreConceptSummary": "Stative Verbs (verba keadaan) merekam status pikiran (know, believe), emosi (love, prefer), kepemilikan (belong, possess), dan persepsi sensoris (smell, seem). Karena mewakili kondisi utuh, verba statif murni dilarang menggunakan bentuk Continuous (-ing: katakan \"I understand\", bukan \"I am understanding ❌\").\n\nDual-Meaning Verbs bisa berstatus statif saat menyatakan opini/kepemilikan (\"I think you are right\"; \"She has a car\"), namun menjadi dinamis dan sah memakai -ing saat merujuk pada proses mental aktif atau aktivitas nyata (\"I am thinking about the plan\"; \"She is having lunch\"). Verba sensoris (sound, taste) bertindak sebagai Linking Verb berpasangan dengan kata sifat (\"sounds plausible\"), namun menjadi aksi dinamis berpasangan dengan kata keterangan saat subjek melakukan tindakan fisik (\"tasted the soup carefully\").",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Ciri Semantis Verba Keadaan (Stativity) & 4 Kategori Utamanya",
        "explanation": "Pernahkah kamu menyadari bahwa tidak semua kata kerja itu melibatkan gerakan fisik atau keringat? Coba berkenalan dengan Stative Verbs, kata kerja tenang yang tugasnya sekadar mendeskripsikan kondisi yang terus berlangsung tanpa ada usaha yang dinamis. Kamu bisa mengelompokkan mereka ke dalam empat kubu sederhana: kognisi atau pikiran (know, believe), emosi dan perasaan (love, hate), status kepemilikan (possess, own), dan kemampuan indera sensoris kita (see, taste). Intinya, kata-kata ini merekam sebuah 'keadaan', bukan menceritakan sebuah 'tindakan'.",
        "formula": "Stative Verbs -> Gunakan Simple Tenses (DILARANG bentuk Continuous -ing)",
        "examples": [
          {
            "sentence": "The research monograph contains comprehensive statistical appendices.",
            "translation": "Monograf penelitian tersebut memuat lampiran statistik yang komprehensif.",
            "note": "contains = Stative Relasi (bukan is containing)."
          },
          {
            "sentence": "Economists understand the underlying mechanisms of monetary inflation.",
            "translation": "Para ekonom memahami mekanisme mendasar dari inflasi moneter.",
            "note": "understand = Stative Kognisi (bukan are understanding)."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "I am understanding the complex mathematical formula now.",
          "correctSentence": "I understand the complex mathematical formula now.",
          "linguisticReason": "Understand adalah verba kognisi statif; pemahaman adalah status mental yang dicapai, bukan aksi fisik yang sedang berproses."
        }
      },
      {
        "stepNumber": "02",
        "title": "Dual-Meaning Verbs: Pergeseran Makna pada Bentuk Progresif",
        "explanation": "Hati-hati, ada beberapa kata kerja bunglon yang suka bermain peran ganda alias Dual-Meaning Verbs. Terkadang mereka bersikap statif dan menolak bentuk '-ing', tapi di lain waktu mereka bisa tiba-tiba menjadi sangat dinamis tergantung konteks ceritanya. Ambil contoh kata think; jika maknanya adalah memiliki pendapat, ia bersifat statif, namun jika kamu benar-benar sedang memeras otak memikirkan sesuatu, ia berubah menjadi aksi dinamis. Begitu pula dengan have yang statif saat berarti kepemilikan, tapi seketika menjadi dinamis saat bermakna melakukan aktivitas seperti 'having breakfast'.",
        "formula": "Makna Opini/Kepemilikan -> Simple | Makna Proses Mental/Aktivitas -> Continuous",
        "examples": [
          {
            "sentence": "The committee thinks that the proposed timeline is unrealistic.",
            "translation": "Komite berpendapat bahwa batas waktu yang diusulkan tidak realistis.",
            "note": "thinks = opini statif."
          },
          {
            "sentence": "The engineering team is currently thinking of innovative alternatives.",
            "translation": "Tim teknik saat ini sedang memikirkan alternatif-alternatif inovatif.",
            "note": "is thinking of = proses mental dinamis."
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Verba Persepsi Sensoris: Copula vs Dynamic Actions",
        "explanation": "Kelompok verba sensoris seperti taste, smell, atau feel punya aturan main yang sangat menarik. Saat kata-kata ini berfungsi menceritakan kualitas atau sifat benda, mereka bertindak sebagai Copular Verb dan harus dipasangkan dengan kata sifat (Adjectiva), seperti 'The soup tastes delicious'. Tapi tunggu dulu, jika subjek kalimatnya benar-benar melakukan aksi fisik mencicipi atau mengendus, verba ini seketika berubah wujud menjadi Dynamic Action Verb. Saat itulah kamu diwajibkan memakai kata keterangan (Adverbia) untuk menjelaskan cara kerjanya, misalnya 'The chef tasted the soup carefully'.",
        "formula": "Kualitas Subjek: Subject + Sensory Verb + ADJECTIVE | Aksi Subjek: Subject + Sensory Verb + Object + ADVERB",
        "examples": [
          {
            "sentence": "The empirical hypothesis sounds plausible.",
            "translation": "Hipotesis empiris tersebut terdengar masuk akal.",
            "note": "sounds + plausible (Adjektiva pelengkap subjek)."
          },
          {
            "sentence": "The acoustic sensors sounded loudly during the seismic tremor.",
            "translation": "Sensor akustik berbunyi dengan keras selama getaran seismik.",
            "note": "sounded + loudly (Adverbia penjelas verba aksi)."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Analisis Interferensi L1 Bahasa Indonesia pada Aspek Progresif",
        "explanation": "Ini dia kesalahan umum terbesar bagi kita yang berbahasa ibu Indonesia: kata 'sedang' rasanya bisa bebas ditempelkan ke kata apa saja, seperti 'saya sedang paham' atau 'saya sedang suka'. Sayangnya, kalau kebiasaan ini diterjemahkan mentah-mentah ke bahasa Inggris, kalimatmu akan berakhir canggung seperti 'I am understanding'. Cara terbaik untuk menghindari kesalahan umum ini adalah dengan selalu bertanya pada diri sendiri sebelum memakai bentuk '-ing'. Jika kata tersebut murni hanya menggambarkan status atau keberadaan (Stative), bukan aksi fisik nyata (Dynamic), maka lupakan sejenak bentuk continuous tersebut.",
        "formula": "Uji Video Mental: Apakah aksi bisa diperagakan secara fisik? Jika TIDAK -> Stative (Gunakan Simple Tense).",
        "examples": [
          {
            "sentence": "This comprehensive manual belongs to the central laboratory archive.",
            "translation": "Buku panduan komprehensif ini milik arsip laboratorium pusat.",
            "note": "belongs to (bukan is belonging to)."
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "Modalitas (may, might, could, should, must) merupakan alat utama untuk menyusun argumen yang proporsional (hedging) pada kriteria Task Response dan Grammatical Range and Accuracy di IELTS Writing Task 2.",
      "toeflApplication": "TOEFL iBT 2026 (Academic Discussion dan Build a Sentence, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) menguji larangan 'to' setelah modal murni serta bentuk past modal ('must have + V3').",
      "scoringImpact": "Membuat pernyataan sikap dan deduksi terdengar lebih objektif, bernuansa, dan bebas kesalahan 'must to + V1'."
    },
    "goldenRules": [
      "Jangan pernah menambahkan \"to\" setelah modal murni (can, could, may, might, must, should, will, would).",
      "Jangan pernah menambahkan akhiran -s pada modal verb (he musts ❌)."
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
        "ruleReference": "Modul 26: Nuanced Past Necessity Modals",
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
        "ruleReference": "Modul 26: Past Modals of Epistemic Deduction",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-m14-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "All lab personnel must _____ protective eyewear in the cleanroom.",
        "options": [
          "wear",
          "to wear",
          "wears",
          "wearing"
        ],
        "correctAnswer": "wear",
        "explanation": "Setelah modal verb \"must\", kata kerja wajib berbentuk Bare Infinitive \"wear\".",
        "ruleReference": "Modul 26: Modal Bare Infinitive",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-m14-2b",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "The conference organizers _____ the keynote speaker to use simpler vocabulary for the general audience.",
        "options": [
          "recommended",
          "asked",
          "proposed",
          "suggested"
        ],
        "correctAnswer": "asked",
        "explanation": "\"Ask\" dapat diikuti langsung oleh objek + to-infinitive (asked the speaker to use). Kata \"suggested\", \"recommended\", dan \"proposed\" tidak menggunakan to-infinitive secara langsung setelah objek.",
        "ruleReference": "Modul 26: Verb Complementation Patterns",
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
        "ruleReference": "Modul 26: Epistemic Modals of Possibility",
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
        "id": "ec-m14-1",
        "flawedSentence": "The administration should to reconsider its funding allocation.",
        "flawLocation": "should to reconsider",
        "correctedSentence": "The administration should reconsider its funding allocation.",
        "linguisticExplanation": "Modal \"should\" diikuti langsung oleh Bare Infinitive tanpa partikel \"to\".",
        "errorTag": "VERB-PATTERN",
        "acceptedFixes": [
          "The administration should reconsider its funding allocation"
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
      }
    ]
  },
  {
    "id": "modul-15-semi-modals-phrasals",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 27,
    "title": "Semi-Modals & Phrasal Modals: Ought to, Had better, Be able to, Used to vs Be used to",
    "subtitle": "Konstruksi modal berfrasa, peringatan urgensi, dan pembedaan Used to vs Be used to",
    "levelBadge": "Fase 3 (B1) · Modul 27",
    "estimatedMinutes": 25,
    "prerequisite": "Modul 26 (Modal Auxiliaries: Primary vs Modals (Can, Could, Must, Should, May, Might))",
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat yang membedakan 'used to + V1' (kebiasaan dulu), 'be used to + V-ing' (terbiasa sekarang), dan satu semi-modal ('had better' atau 'be supposed to') atau phrasal verb dengan kata ganti di tengah.",
      "exampleStarter": "I used to live in a quiet town. Now I am used to commuting by train every day. You had better save your draft before closing the app.",
      "rubricChecks": [
        "'used to' diikuti V1 polos, sedangkan 'be used to' diikuti V-ing atau kata benda.",
        "'had better' langsung diikuti V1 polos tanpa 'to' ('had better check', bukan 'had better to check').",
        "Jika memakai separable phrasal verb dengan pronoun ('it/them'), pronoun diletakkan di tengah ('turn it down')."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Bayangkan kamu sedang menata interior sebuah galeri mewah di mana setiap perabot memiliki tempat alami yang harmonis. Begitu pula saat merangkai kata penjelas dalam bahasa Inggris: susunan kata sifat diatur oleh hierarki persepsi yang rapi, dan kata keterangan memiliki tata letak khusus agar tidak merusak keutuhan kalimat.\n\nDi modul ini, kamu akan menguasai formula OSASCOMP untuk mengurutkan kata sifat secara alami, membedakan adjektiva bertingkat dari adjektiva ekstrem mutlak, serta menempatkan kata keterangan tanpa memutus hubungan intim antara predikat dan objek langsungnya.",
    "coreConceptSummary": "Urutan kata sifat di depan kata benda mengikuti hierarki OSASCOMP: Opinion (opini), Size (ukuran), Age (usia), Shape (bentuk), Color (warna), Origin (asal), Material (bahan), dan Purpose (tujuan), misalnya \"an innovative large modern spherical metallic sampling apparatus\".\n\nGradable Adjectives (kata sifat bertingkat seperti hot, important) bisa dipasangkan dengan very/extremely. Sebaliknya, Non-Gradable / Extreme Adjectives (kata sifat ekstrem mutlak seperti essential, freezing, unique) tidak boleh dipasangkan dengan very dan wajib menggunakan penguat mutlak seperti absolutely/completely. Adverbs of Manner dilarang memotong kata kerja transitif dan objeknya (\"analyzed the data carefully\", bukan \"analyzed carefully the data ❌\"). Waspadai Flat Adverbs (fast, hard, late) yang bentuknya identik dengan kata sifat tanpa akhiran -ly.",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Hierarki Urutan Adjektiva Baku (OSASCOMP)",
        "explanation": "Pernahkah kamu bingung saat harus menjajarkan banyak kata sifat sekaligus di depan sebuah kata benda? Tenang saja, bahasa Inggris punya kaidah utama yang disebut hierarki OSASCOMP untuk membuat deretan tersebut terdengar rapi dan tidak berantakan. Bayangkan kamu sedang menyaring informasi: mulailah dari pendapat subjektifmu (Opinion), lalu ukuran (Size), umur (Age), dan bentuknya (Shape). Setelah itu, barulah kamu tambahkan detail fisik seperti warna (Color), asal usul (Origin), bahan pembuat (Material), hingga tujuan penggunaannya (Purpose).",
        "formula": "Determiner + Opinion + Size + Age + Shape + Color + Origin + Material + Purpose + NOUN",
        "examples": [
          {
            "sentence": "The team developed an innovative large modern spherical metallic sampling apparatus.",
            "translation": "Tim mengembangkan peralatan pengambilan sampel logam bulat modern berukuran besar yang inovatif.",
            "note": "Urutan sempurna: Opinion (innovative) -> Size (large) -> Age (modern) -> Shape (spherical) -> Material (metallic) -> Purpose (sampling) -> Noun."
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Gradable vs Non-Gradable (Extreme) Adjectives & Intensifiers",
        "explanation": "Sama seperti cabai yang level pedasnya bisa diukur, kebanyakan kata sifat itu Gradable atau bisa diatur tingkat intensitasnya dengan tambahan kata 'very' atau 'slightly'. Tapi hati-hati dengan yang namanya Non-Gradable atau Extreme Adjectives, karena mereka ini sudah membawa makna yang sangat mutlak di dalam dirinya. Memasangkan kata 'very' dengan kata sifat ekstrem ini ibarat menuangkan air ke gelas yang sudah penuh luber, sangat terlarang secara gramatikal! Sebagai gantinya, pakailah penguat yang sepadan seperti 'absolutely', 'completely', atau 'utterly' untuk memberikan kesan maksimal tanpa terdengar aneh.",
        "formula": "Gradable + VERY / EXTREMELY | Extreme/Non-Gradable + ABSOLUTELY / COMPLETELY / UTTERLY",
        "examples": [
          {
            "sentence": "Maintaining experimental reproducibility is absolutely essential for scientific credibility.",
            "translation": "Menjaga keterulangan eksperimen mutlak sangat penting bagi kredibilitas ilmiah.",
            "note": "essential (extreme) -> absolutely essential (BUKAN very essential)."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The research findings were very unique and very fascinating.",
          "correctSentence": "The research findings were completely unique and utterly fascinating.",
          "linguisticReason": "Unique dan fascinating adalah absolute/extreme adjectives; tidak boleh dimodifikasi dengan \"very\"."
        }
      },
      {
        "stepNumber": "03",
        "title": "Penempatan Posisi Adverbia: Manner, Frequency & Stance",
        "explanation": "Menempatkan kata keterangan atau Adverbs di dalam kalimat itu ibarat menata furnitur; salah letak bisa merusak kenyamanan. Untuk keterangan seberapa sering sesuatu terjadi (Adverbs of Frequency), tempat favorit mereka adalah tepat sebelum kata kerja utama atau bersembunyi persis setelah To Be. Kalau kamu mendeskripsikan cara sebuah tindakan dilakukan (Adverbs of Manner), letakkanlah ia dengan manis setelah objek selesai disebut. Nah, untuk keterangan yang menyampaikan sikap penulis (Stance Adverbs) seperti consequently atau inevitably, mereka suka tampil elegan di awal kalimat dengan pengawalan tanda koma.",
        "formula": "Frequency: Subject + Adverb + Verb | Stance: Adverb, + Subject + Verb + Object + Manner Adverb",
        "examples": [
          {
            "sentence": "Inevitably, global industrialization accelerates atmospheric carbon concentration.",
            "translation": "Tak terhindarkan, industrialisasi global mempercepat konsentrasi karbon atmosfer.",
            "note": "Inevitably = Stance Adverb penentu sikap ilmiah di awal kalimat."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Flat Adverbs vs Turunan -ly yang Berubah Makna Total",
        "explanation": "Jangan terkecoh dengan anggapan bahwa semua kata keterangan pasti berakhiran '-ly'. Kenyataannya, ada kelompok keras kepala bernama Flat Adverbs yang bentuknya dibiarkan sama persis dengan kata sifatnya, seperti fast, hard, late, dan high. Berhati-hatilah, karena memaksakan akhiran '-ly' pada mereka justru akan mengubah maknanya secara drastis! Bayangkan betapa berbedanya menceritakan seseorang yang bekerja sangat keras (hard) dibandingkan seseorang yang hampir tidak pernah bekerja (hardly), atau mengatakan kamu tiba terlambat (late) dengan bercerita tentang kejadian akhir-akhir ini (lately).",
        "formula": "HARD = Giat/Keras | HARDLY = Hampir Tidak Pernah || LATE = Terlambat | LATELY = Akhir-akhir ini",
        "examples": [
          {
            "sentence": "The epidemiology team worked hard to isolate the viral vector.",
            "translation": "Tim epidemiologi bekerja keras untuk mengisolasi vektor virus.",
            "note": "worked hard (bekerja keras)."
          },
          {
            "sentence": "The telemetry sensors hardly detected any background interference.",
            "translation": "Sensor telemetri hampir tidak mendeteksi gangguan latar belakang apa pun.",
            "note": "hardly detected (hampir tidak mendeteksi)."
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "Pembedaan 'used to + V1' vs 'be used to + V-ing' serta penggunaan phrasal verbs yang wajar dinilai pada kriteria Grammatical Range and Accuracy dan Lexical Resource di IELTS Speaking dan Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Take an Interview dan Build a Sentence, skala 1.0-6.0) serta TOEFL ITP Written Expression (skala 310-677) menguji bentuk V-ing setelah 'be used to' dan urutan pronoun pada separable phrasal verbs.",
      "scoringImpact": "Mencegah salah makna antara kebiasaan masa lalu ('used to') dan keterbiasaan masa kini ('be used to')."
    },
    "goldenRules": [
      "Used to diikuti Verb 1 murni; Be used to diikuti Verb-ing / Noun.",
      "Had better selalu berbentuk lampau \"had\" meskipun bermakna saran mendesak masa kini."
    ],
    "questions": [
      {
        "id": "q-m15-3",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "Select the sentence containing an intransitive inseparable three-part phrasal verb:",
        "options": [
          "The manager gave the company secret away inadvertently.",
          "The technician looked up the technical error in the manual.",
          "The researchers put the critical safety goggles on.",
          "The team finally came up against formidable institutional bureaucracy."
        ],
        "correctAnswer": "The team finally came up against formidable institutional bureaucracy.",
        "explanation": "\"Come up against\" adalah three-part phrasal verb (Verb + Adverb + Preposition) yang bersifat inseparable (tidak bisa disisipkan di tengah).",
        "ruleReference": "Modul 27: Three-part Multi-word Verbs",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m15-2",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Which separable phrasal verb sentence violates English pronoun placement rules?",
        "options": [
          "The committee turned down the proposal without further review.",
          "The committee turned the proposal down without further review.",
          "The committee turned down it without further review.",
          "The committee turned it down without further review."
        ],
        "correctAnswer": "The committee turned down it without further review.",
        "explanation": "Pada Transitive Separable Phrasal Verbs, jika objek berupa Pronoun (it, them, him, her), objek WAJIB diletakkan di tengah antara verba dan partikel (turned it down ✔️, BUKAN turned down it ❌).",
        "ruleReference": "Modul 27: Phrasal Verb Object Infix Rule",
        "errorTag": "CLAUSE-ORDER"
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
        "ruleReference": "Modul 27: Be Used To + Gerund",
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
        "ruleReference": "Modul 27: Semi-Modal: Be Supposed To",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-m15-3b",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "All laboratory staff _____ complete mandatory biosafety training before accessing the high-containment facility.",
        "options": [
          "are to",
          "used to",
          "are about to",
          "ought"
        ],
        "correctAnswer": "are to",
        "explanation": "\"Be to + infinitive\" digunakan untuk menyatakan instruksi formal, jadwal resmi, atau peraturan yang sudah ditetapkan, sangat umum dalam konteks regulasi dan pemberitahuan resmi.",
        "ruleReference": "Modul 27: Semi-Modal: Be To (Formal Instruction/Schedule)",
        "errorTag": "VERB-PATTERN"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m15-2",
        "flawedSentence": "The government called off it due to nationwide public health concerns.",
        "flawLocation": "called off it",
        "correctedSentence": "The government called it off due to nationwide public health concerns.",
        "linguisticExplanation": "Pada transitive separable phrasal verbs, pronoun object (it) wajib disisipkan di antara verba dan partikel preposisi (called it off).",
        "acceptedVariations": [],
        "errorTag": "CLAUSE-ORDER",
        "acceptedFixes": [
          "The government called it off due to nationwide public health concerns"
        ]
      },
      {
        "id": "ec-m15-1",
        "flawedSentence": "You had better to back up the raw data immediately.",
        "flawLocation": "had better to back up",
        "correctedSentence": "You had better back up the raw data immediately.",
        "linguisticExplanation": "\"Had better\" diikuti Bare Infinitive tanpa \"to\" (had better back up).",
        "errorTag": "VERB-PATTERN",
        "acceptedFixes": [
          "You had better back up the raw data immediately"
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
      }
    ]
  },
  {
    "id": "modul-17-participle-adjectives",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 28,
    "title": "Participle Adjectives: -ed vs -ing (Perasaan vs Karakteristik)",
    "subtitle": "Membedakan kondisi internal yang dialami subjek dengan sifat penyebab dari luar",
    "levelBadge": "Fase 3 (B1) · Modul 28",
    "estimatedMinutes": 20,
    "prerequisite": "Modul 27 (Semi-Modals & Phrasal Modals: Ought to, Had better, Be able to, Used to vs Be used to)",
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
    "mentalModelIntro": "Bayangkan merancang jembatan antarpulau: ada jembatan kabel baja kokoh yang menghubungkan dua daratan mandiri setara, ada jembatan anakan yang menggantung pada pilar induk, dan ada rambu suar penunjuk arah. Dalam kalimat, peranti penghubung bekerja persis seperti infrastruktur tersebut.\n\nDi modul ini, kamu akan memetakan tiga kasta konektor: konjungsi koordinatif FANBOYS, konjungsi subordinatif, dan kata keterangan transisi (Conjunctive Adverbs). Kamu juga akan membentengi tulisanmu dari Comma Splice dan Double Conjunction Trap.",
    "coreConceptSummary": "Konjungsi Koordinatif FANBOYS (For, And, Nor, But, Or, Yet, So) menghubungkan dua klausa independen mandiri dengan didahului tanda koma. Konjungsi Subordinatif (although, because, unless) menurunkan klausa menjadi anak kalimat (Dependent Clause) yang wajib dipisah koma hanya jika berada di awal kalimat.\n\nConjunctive Adverbs (however, therefore, consequently) adalah transisi logika yang menuntut tanda titik koma (;) sebelum transisi dan koma (,) setelahnya demi mencegah Comma Splice (kesalahan menggabungkan dua kalimat mandiri hanya dengan koma). Hindari Double Conjunction Trap (penumpukan dua kata sambung sekaligus: pilih salah satu antara \"Although [A], [B]\" atau \"[A], but [B]\").",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Konjungsi Koordinatif (FANBOYS) & Aturan Koma",
        "explanation": "Bayangkan kamu punya dua kalimat independen kuat yang ingin disambungkan; di sinilah tujuh pahlawan FANBOYS (For, And, Nor, But, Or, Yet, So) turun tangan sebagai konjungsi koordinatif. Mereka bertugas menjaga keseimbangan kalimat agar kedua sisi tetap sejajar dan setara kedudukannya. Namun, ada satu aturan ketat yang tidak boleh dilanggar saat mereka menghubungkan dua klausa mandiri. Kamu wajib meletakkan tanda koma tepat sebelum kata hubung ini, sebagai tanda jeda napas yang merangkai ide tanpa membuatnya bertabrakan.",
        "formula": "[Independent Clause 1], + [FANBOYS] + [Independent Clause 2].",
        "examples": [
          {
            "sentence": "The initial experiment failed, but the subsequent trial yielded significant results.",
            "translation": "Eksperimen awal gagal, tetapi uji coba berikutnya menghasilkan hasil yang signifikan.",
            "note": "Koma sebelum \"but\" memisahkan dua klausa independen."
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Konjungsi Subordinatif & Kalimat Kompleks",
        "explanation": "Kalau konjungsi koordinatif menjaga kesetaraan, Konjungsi Subordinatif seperti Although, Because, atau Unless justru bermain pangkat. Begitu kata-kata ini diletakkan di depan sebuah kalimat independen, status kalimat tersebut langsung turun menjadi klausa bawahan (Dependent Clause) yang maknanya akan menggantung. Jika kamu memutuskan untuk membuka ceritamu dengan klausa subordinatif ini di awal, jangan lupa untuk memisahkan ide utamanya dengan sebuah tanda koma. Tanda koma ini adalah sinyal penting bahwa inti kalimat yang sebenarnya baru akan segera menyusul.",
        "formula": "[Subordinator + Dependent Clause], + [Independent Clause]. | [Independent Clause] + [Subordinator + Dependent Clause] (Tanpa Koma)",
        "examples": [
          {
            "sentence": "Although the initial empirical telemetry was incomplete, the researchers isolated the core anomaly.",
            "translation": "Meskipun telemetri empiris awal tidak lengkap, para peneliti berhasil mengisolasi anomali inti.",
            "note": "Klausa subordinatif di depan -> koma setelah incomplete."
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Conjunctive Adverbs (Transisi Diskursus) & Aturan Titik Koma (;)",
        "explanation": "Seringkali kita terkecoh dengan kata transisi anggun seperti However, Furthermore, atau Consequently, mengiranya sebagai kata hubung sungguhan. Padahal, secara gramatikal mereka ini hanyalah Conjunctive Adverbs alias keterangan transisi biasa yang tidak punya kekuatan merekatkan klausa. Memaksakan penggabungan dua klausa penuh hanya dengan koma dan transisi ini akan menghasilkan kesalahan utama yang disebut Comma Splice. Solusi paling elegannya? Pasanglah titik koma (;) sebelum transisi untuk menautkan ide, dan berikan koma (,) manis setelahnya.",
        "formula": "[Independent Clause 1]; however, + [Independent Clause 2]. OR [Clause 1]. However, + [Clause 2].",
        "examples": [
          {
            "sentence": "The fiscal deficit expanded rapidly; consequently, the central bank raised interest rates.",
            "translation": "Defisit fiskal meluas dengan cepat; akibatnya, bank sentral menaikkan suku bunga.",
            "note": "; consequently, = struktur transisi formal sempurna."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Eliminasi Total Kesalahan Double Conjunction & Comma Splice",
        "explanation": "Dalam kebiasaan bahasa Indonesia, sah-sah saja kita bilang 'Meskipun hujan, tetapi saya tetap pergi.' Namun, dalam logika bahasa Inggris, menumpuk dua kata hubung semacam ini adalah sebuah kesalahan umum tata bahasa yang disebut Double Conjunction Trap. Bahasa Inggris menuntut efisiensi tinggi, sehingga kamu harus memilih salah satu saja untuk menghubungkan ide tersebut. Putuskan dengan tegas: mau pakai 'Although' di awal tanpa embel-embel 'but', atau 'Because' di depan tanpa ditutup dengan 'so' di tengah jalan.",
        "formula": "PILIH SALAH SATU: Although [A], [B] ATAU [A], but [B] (DILARANG: Although [A], but [B] ❌)",
        "examples": [
          {
            "sentence": "Although renewable energy costs have declined, fossil fuel subsidies remain prevalent.",
            "translation": "Meskipun biaya energi terbarukan telah menurun, subsidi bahan bakar fosil tetap lazim.",
            "note": "Hanya ada \"Although\" di awal, tanpa \"but\" di tengah."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Although the drug is highly effective, but it produces minor side effects.",
          "correctSentence": "Although the drug is highly effective, it produces minor side effects.",
          "linguisticReason": "Menggabungkan konjungsi subordinatif \"although\" dan konjungsi koordinatif \"but\" secara bersamaan merusak struktur sintaksis kalimat majemuk."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Membedakan kata sifat -ed (perasaan) dan -ing (penyebab) mencegah kesalahan makna yang langsung terasa pada kriteria Lexical Resource dan Grammatical Range and Accuracy di IELTS Speaking dan Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Take an Interview dan Build a Sentence, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) secara rutin menguji pasangan participle modifier seperti bored/boring dan confused/confusing.",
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
        "ruleReference": "Modul 28: Irregular Participle Compounds",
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
        "ruleReference": "Modul 28: Active vs Passive Participle Adjectives",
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
        "ruleReference": "Modul 28: Participle Adjectives -ed",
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
        "ruleReference": "Modul 28: -ed vs -ing Participle Adjectives (Internal State)",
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
        "ruleReference": "Modul 28: Participle Adjective Disambiguation",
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
    "moduleNumber": 29,
    "title": "Comparative & Superlative Degrees & Proportional Structures",
    "subtitle": "Komparasi presisi, larangan double comparative, dan pola \"The more... the more...\"",
    "levelBadge": "Fase 3 (B1) · Modul 29",
    "estimatedMinutes": 25,
    "prerequisite": "Modul 28 (Participle Adjectives: -ed vs -ing (Perasaan vs Karakteristik))",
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
    "mentalModelIntro": "Bayangkan sebuah album foto kenangan dan sebuah brosur rencana perjalanan masa depan. Album foto merekam peristiwa nyata dan pengalaman yang telah terjadi secara faktual. Sebaliknya, brosur perjalanan memuat niat, komitmen, dan potensi yang menunggu diwujudkan. Pertentangan inilah yang membedakan Gerund (-ing) dari To-Infinitive.\n\nDi modul ini, kamu akan memahami mengapa kata kerja berorientasi pengalaman mengambil Gerund sedangkan kata kerja berorientasi tujuan mengambil To-Infinitive. Kita juga akan menyingkap verba bermakna ganda seperti stop dan remember, serta melucuti partikel to menjadi Bare Infinitive setelah verba persepsi dan kausatif.",
    "coreConceptSummary": "Gerund (-ing) berakar pada fakta nyata, pengalaman, atau proses yang sedang berlangsung (wajib setelah verba seperti enjoy, avoid, suggest, admit). To-Infinitive (to + V1) memproyeksikan niat, rencana, atau tujuan masa depan (wajib setelah verba seperti decide, hope, plan, refuse).\n\nDual-Meaning Verbs mengubah makna secara drastis berdasarkan bentuk komplemennya: \"stop smoking\" (menghentikan kebiasaan) vs \"stop to smoke\" (berhenti sejenak demi merokok); \"remember doing\" (mengingat memori) vs \"remember to do\" (ingat menjalankan tugas). Verba kausatif (make, let) dan persepsi sensoris (see, hear) melucuti partikel to menjadi Bare Infinitive polos (\"The regulation made the firm disclose data\").",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Hakikat Gerund (Verbal Noun) vs To-Infinitive (Potensi Masa Depan)",
        "explanation": "Pernah bingung kapan harus pakai -ing dan kapan harus pakai to? Secara filosofis, Gerund atau kata kerja berakhiran -ing itu mewakili hal-hal yang nyata, sudah terjadi, atau sudah kamu rasakan pengalamannya secara faktual. Di seberang sana, To-Infinitive membawa nuansa kehendak yang lebih hipotetis dan futuristik. Jadi, setiap kali kamu membicarakan sebuah potensi di masa depan, niat, atau sesuatu yang belum tuntas, bentuk to ditambah kata kerja dasar adalah pilihan utamanya.",
        "formula": "Gerund = Pengalaman / Realitas Faktual | To-Infinitive = Kehendak / Rencana / Potensi Masa Depan",
        "examples": [
          {
            "sentence": "The ministry proposed expanding regional solar infrastructure.",
            "translation": "Kementerian mengusulkan perluasan infrastruktur tenaga surya regional.",
            "note": "proposed + expanding (Gerund)."
          },
          {
            "sentence": "The consortium decided to invest in nuclear fusion research.",
            "translation": "Konsorsium memutuskan untuk berinvestasi dalam penelitian fusi nuklir.",
            "note": "decided + to invest (To-Infinitive)."
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Daftar Verba Pengambil Gerund vs Infinitif Wajib",
        "explanation": "Terkadang, tata bahasa itu ibarat klub eksklusif di mana setiap kata kerja utama punya preferensi tamu bawaan masing-masing. Ada verba yang murni mewajibkan Gerund, seperti saat kamu mengakui (admit), menikmati (enjoy), atau menunda (postpone) sesuatu. Namun, kelompok verba lain yang berorientasi pada masa depan seperti setuju (agree), memutuskan (decide), atau berharap (hope), hanya mau ditemani oleh To-Infinitive. Mengingat kelompok kata ini memang butuh pembiasaan, tapi pola niat vs. realitas tadi bisa sangat membantu instingmu.",
        "formula": "SUGGEST / RECOMMEND / AVOID + [VERB-ING] | DECIDE / REFUSE / PLAN + [TO + V1]",
        "examples": [
          {
            "sentence": "The review panel recommended conducting additional epidemiological trials.",
            "translation": "Panel peninjau menyarankan pelaksanaan uji epidemiologi tambahan.",
            "note": "recommended + conducting (BUKAN recommended to conduct)."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The professor suggested to analyze the telemetry logs again.",
          "correctSentence": "The professor suggested analyzing the telemetry logs again.",
          "linguisticReason": "Suggest adalah kata kerja yang secara kaku mewajibkan komplemen gerund (-ing) atau that-clause, bukan to-infinitive langsung."
        }
      },
      {
        "stepNumber": "03",
        "title": "Verba Dual-Meaning: Pergeseran Makna Signifikan",
        "explanation": "Hati-hati dengan segelintir kata kerja bunglon yang maknanya bisa berubah 180 derajat tergantung pasangannya! Coba perhatikan kata stop; jika kamu bilang 'stop doing', kamu menghentikan kebiasaan itu selamanya, tapi 'stop to do' berarti kamu malah berhenti dari kegiatan lain demi melakukan hal tersebut. Hal yang sama berlaku untuk remember dan regret. Menggunakan Gerund setelah kata-kata ini akan membawamu kembali ke memori atau penyesalan di masa lalu, sedangkan memakai Infinitive menunjuk pada tugas yang harus dijalankan ke depannya.",
        "formula": "Stop doing (Berhenti total) vs Stop to do (Berhenti untuk tujuan lain)",
        "examples": [
          {
            "sentence": "The pharmaceutical manufacturer stopped producing the obsolete antibiotic.",
            "translation": "Produsen farmasi tersebut berhenti memproduksi antibiotik usang itu.",
            "note": "stopped producing = menghentikan proses produksi total."
          },
          {
            "sentence": "During the field survey, the team stopped to collect water samples.",
            "translation": "Selama survei lapangan, tim berhenti sejenak untuk mengambil sampel air.",
            "note": "stopped to collect = berhenti demi mengambil sampel."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Bare Infinitives setelah Verba Persepsi & Kausatif",
        "explanation": "Dalam dunia kalimat bahasa Inggris, ada pengecualian unik saat membicarakan kata kerja persepsi (see, watch) dan kausatif (make, let). Ketika kamu melihat sebuah tindakan secara utuh dari awal sampai selesai, atau ketika ada paksaan dan izin yang diberikan, kata 'to' mendadak dilucuti kekuasaannya. Akibatnya, kamu wajib menggunakan yang namanya Bare Infinitive, alias kata kerja dasar yang tampil polos tanpa pelindung 'to'. Bayangkan kalimat 'She made me cry'; rasanya langsung menusuk ke intinya tanpa ada perantara, bukan?",
        "formula": "Subject + MAKE / LET / HEAR / SEE + Object + BARE INFINITIVE (V1)",
        "examples": [
          {
            "sentence": "The strict regulatory framework made the corporation disclose its emissions data.",
            "translation": "Kerangka regulasi yang ketat membuat korporasi tersebut mengungkap data emisinya.",
            "note": "made + corporation + disclose (Bare Infinitive, BUKAN to disclose)."
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "Kemampuan membandingkan data secara akurat, termasuk perbandingan paralel ('The more..., the more...') dan rujukan logis ('that of'), mendukung kriteria Task Achievement dan Grammatical Range and Accuracy pada IELTS Writing Task 1.",
      "toeflApplication": "TOEFL iBT 2026 (Academic Discussion dan Build a Sentence, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) sering menguji larangan double comparative ('more faster') dan perbandingan logis.",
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
        "ruleReference": "Modul 29: Illogical Comparison and Pronoun Substitution",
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
        "ruleReference": "Modul 29: Parallel Proportional Comparatives",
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
        "ruleReference": "Modul 29: Proportional Comparative Structure",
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
        "ruleReference": "Modul 29: Proportional Comparative Structure",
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
        "ruleReference": "Modul 29: Double Comparative Prohibition",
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
    "moduleNumber": 30,
    "title": "Adverbs & Adverbial Placement (Manner, Frequency, Degree & Sentence Adverbs)",
    "subtitle": "Posisi penempatan kata keterangan dan larangan memisahkan Verb dari Direct Object",
    "levelBadge": "Fase 3 (B1) · Modul 30",
    "estimatedMinutes": 25,
    "prerequisite": "Modul 29 (Comparative & Superlative Degrees & Proportional Structures)",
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
    "mentalModelIntro": "Bayangkan reaksi kimia ketika dua unsur sederhana menyatu menghasilkan senyawa baru dengan sifat unik. Inilah Phrasal Verbs: pertemuan kata kerja dasar dengan partikel adverbial yang melahirkan satu arti kiasan baru yang utuh (seperti give up yang berarti menyerah).\n\nDi modul ini, kamu akan menguasai hukum posisi objek pada verba yang bisa dipisah (Separable), aturan mengurung kata ganti di tengah, serta verba tiga bagian yang tidak bisa dipisahkan. Kita juga akan melatih teknik menaikkan register bahasa ke padanan kata tunggal Latin dalam penulisan akademik.",
    "coreConceptSummary": "Phrasal Verbs menggabungkan kata kerja dengan partikel untuk membentuk makna idiomatis baru. Pada Separable Transitive Verbs (turn on, back up), objek benda bebas diletakkan di tengah atau belakang partikel, namun jika objeknya berupa Pronoun (it, them), ia WAJIB dikurung di tengah (\"turn it off ✔️\", bukan \"turn off it ❌\").\n\nInseparable Verbs (look into) dan Three-Part Verbs (come up with, look forward to) diikat paten dan tidak boleh dipisahkan oleh objek apa pun. Dalam register akademik formal, transformasikan phrasal verbs kasual menjadi kata kerja tunggal Latin yang anggun: ubah look into menjadi investigate, bring about menjadi generate, dan carry out menjadi conduct.",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Anatomi Partikel Adverbial vs Preposisi",
        "explanation": "Bayangkan mencampurkan warna biru dan kuning; hasilnya pasti warna hijau yang sama sekali baru, bukan? Nah, itulah anatomi dari sebuah Phrasal Verb, di mana kata kerja bertemu dengan sebuah partikel kecil (seperti up, in, atau out). Partikel ini bukan sekadar preposisi penunjuk tempat biasa, melainkan menyatu secara semantis untuk menciptakan arti kiasan yang baru. Makanya, jangan heran kalau give up (menyerah) punya makna yang sangat jauh berbeda dari sekadar give (memberi).",
        "formula": "Base Verb + Adverbial Particle (On/Off/Up/Down/Out/Away)",
        "examples": [
          {
            "sentence": "The engineering team carried out extensive stress tests on the airframe.",
            "translation": "Tim teknik melaksanakan uji ketahanan ekstensif pada badan pesawat.",
            "note": "carry out = melaksanakan (conduct)."
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Transitive Separable Phrasal Verbs & Aturan Pronoun",
        "explanation": "Untuk jenis Phrasal Verbs yang bisa dipisah (Separable), posisinya lumayan fleksibel selama objek penderitanya berupa nama benda atau frasa utuh. Kamu boleh meletakkan objeknya sebelum atau sesudah partikel sesuka hatimu. Namun, ada satu kaidah utama yang tak boleh dilanggar: begitu objekmu menyusut menjadi kata ganti atau Pronoun kecil seperti it, them, atau him, ia wajib dikurung di tengah-tengah! Itulah kenapa kita selalu berkata 'turn it on' dan tidak pernah mengucapkan 'turn on it'.",
        "formula": "Pronoun Object: Verb + [PRONOUN] + Particle (WAJIB DI TENGAH)",
        "examples": [
          {
            "sentence": "When the anomaly appeared, the technician turned the system off immediately.",
            "translation": "Ketika anomali muncul, teknisi mematikan sistem itu segera.",
            "note": "turned [the system] off."
          },
          {
            "sentence": "We reviewed the telemetry data and backed it up securely.",
            "translation": "Kami meninjau data telemetri dan mencadangkannya dengan aman.",
            "note": "backed [it] up (it wajib di tengah)."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The sensor is malfunctioning; please shut down it.",
          "correctSentence": "The sensor is malfunctioning; please shut down the sensor / shut it down.",
          "linguisticReason": "Kata ganti \"it\" adalah pronoun objek yang wajib berada di antara kata kerja \"shut\" dan partikel \"down\"."
        }
      },
      {
        "stepNumber": "03",
        "title": "Inseparable & Three-Part Phrasal Verbs",
        "explanation": "Kalau kelompok separable suka fleksibilitas, berhati-hatilah dengan yang namanya Inseparable Phrasal Verbs dan kawanan Three-Part Phrasal Verbs. Kata-kata seperti look into, come across, atau look forward to adalah satu kesatuan utuh yang diikat dengan lem super kuat. Apapun yang terjadi dan sepanjang apa pun objekmu, kamu tidak bisa menyelipkannya di tengah-tengah untuk memisahkan mereka. Mereka menuntut kesetiaan penuh, jadi biarkan objek penderitanya menunggu dengan sabar di belakang rangkaian frasa tersebut.",
        "formula": "Verb + Particle 1 + Preposition 2 + OBJECT (Tidak Boleh Dipisah)",
        "examples": [
          {
            "sentence": "The commission will look into the causes of the supply chain disruption.",
            "translation": "Komisi akan menyelidiki penyebab gangguan rantai pasok tersebut.",
            "note": "look into (inseparable)."
          },
          {
            "sentence": "Researchers came up with an innovative solution to water purification.",
            "translation": "Para peneliti menemukan solusi inovatif untuk pemurnian air.",
            "note": "came up with + solution."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Transformasi Phrasal Verbs ke Register Formal Akademik",
        "explanation": "Meskipun phrasal verbs membuat percakapanmu terdengar sangat natural dan kekinian, di dunia akademik kamu harus sedikit mengubah gaya penampilanmu. Kata-kata kiasan kasual ini seringkali kurang pantas masuk ke dalam esai resmi atau jurnal ilmiah. Karena itu, latihlah dirimu untuk menaikkan level tulisan dengan mentransformasi phrasal verbs menjadi satu kata kerja formal yang anggun. Daripada menulis 'look into', gunakanlah 'investigate', dan ubah 'put off' menjadi 'postpone' agar argumenmu memancarkan wibawa ilmiah.",
        "formula": "Informal Phrasal Verb ----[Academic Register Elevation]----> Single-Word Latinate Verb",
        "examples": [
          {
            "sentence": "The researchers investigated the underlying epidemiological factors.",
            "translation": "Para peneliti menyelidiki faktor-faktor epidemiologi yang mendasarinya.",
            "note": "investigated (formal) alih-alih looked into (informal)."
          },
          {
            "sentence": "Fiscal stimulus generated unprecedented economic growth.",
            "translation": "Stimulus fiskal menghasilkan pertumbuhan ekonomi yang belum pernah terjadi sebelumnya.",
            "note": "generated (formal) alih-alih brought about."
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penempatan adverbia frekuensi, cara, dan sikap yang alami meningkatkan kelancaran alur kalimat pada kriteria Grammatical Range and Accuracy di IELTS Writing dan Speaking.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) menguji posisi adverb of frequency dan larangan memisahkan kata kerja dari objek langsungnya.",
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
        "ruleReference": "Modul 30: Split Infinitive Nuances in Academic Registers",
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
        "ruleReference": "Modul 30: Mid-Position Adverbs in Complex Verb Phrases",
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
        "ruleReference": "Modul 30: Adverb Placement before Verb",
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
        "ruleReference": "Modul 30: Manner Adverbs Modify Verbs",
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
        "ruleReference": "Modul 30: Frequency Adverb Mid-Position Rule",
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
    "id": "modul-11-core-verb-types",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 31,
    "title": "Core Verb Types: Transitive, Intransitive, dan Ergative Verbs",
    "subtitle": "Memahami predikat berobjek, predikat tanpa objek, dan kata kerja dua arah",
    "levelBadge": "Fase 3 (B1) · Modul 31",
    "estimatedMinutes": 25,
    "prerequisite": "Modul 23 (Stative Verbs vs Dynamic Verbs: Kognisi, Emosi, Persepsi & Kepemilikan)",
    "isOptionalEnrichment": true,
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat: satu memakai kata kerja transitif + objek ('raise rates'), satu memakai kata kerja intransitif tanpa pasif ('occurred / rose'), dan satu memakai kata kerja ergatif ('Prices increased').",
      "exampleStarter": "The central bank decided to raise interest rates last quarter. A minor delay occurred on the northern rail line. Online food sales increased rapidly during the holiday season.",
      "rubricChecks": [
        "Kata kerja intransitif (occur, happen, arrive, rise, exist) TIDAK diubah ke bentuk pasif ('was occurred' salah).",
        "Pasangan transitif vs intransitif (raise vs rise, lay vs lie) dipakai sesuai ada-tidaknya objek.",
        "Struktur subjek dan kata kerja jelas dan konsisten."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Bayangkan sebuah pertandingan tenis. Pukulan smes membutuhkan bola sebagai sasaran langsung agar permainan berlanjut. Namun, senyuman atau lompatan kegirangan si pemain energinya selesai pada tubuhnya sendiri tanpa menyentuh apa pun. Dalam bahasa Inggris, energi kata kerja bekerja persis seperti hukum ini.\n\nDi modul ini, kamu akan menelusuri Valensi Verba (daya tampung objek kata kerja). Kamu akan memahami mengapa verba transitif menuntut sasaran langsung (Direct Object), verba ditransitif sanggup merangkul dua objek lewat operasi Dative Shift, verba ergatif bisa membalik sudut pandang secara mandiri, dan mengapa kata kerja tanpa objek penderita tidak boleh hukumnya dipasifkan.",
    "coreConceptSummary": "Transitive Verbs (verba transitif) membutuhkan Direct Object (objek langsung) agar maknanya tuntas (\"published the paper\"). Sebaliknya, Intransitive Verbs (verba intransitif) aksinya selesai pada subjek tanpa memerlukan objek penderita (\"the reaction occurred\").\n\nDitransitive Verbs mengambil dua objek (Indirect Object penerima dan Direct Object benda) yang posisinya bisa diputar lewat Dative Shift menggunakan preposisi to/for (\"granted a fund to the lab\"). Ergative Verbs bisa bertindak aktif transitif (\"increased the heat\") maupun intransitif saat objek otomatis naik menjadi subjek (\"the heat increased\"). Larangan mutlak: verba intransitif murni hindari dipasifkan (hindari \"was occurred ❌\" atau \"was happened ❌\").",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Valensi Verba & Kebutuhan Objek Penderita (Transitive vs Intransitive)",
        "explanation": "Pernahkah kamu merasa ada kalimat yang seperti menggantung dan belum selesai? Nah, di sinilah kita mengenal yang namanya Transitive Verbs, yaitu kata kerja yang butuh 'korban' atau objek langsung supaya maknanya utuh. Sebaliknya, coba perhatikan Intransitive Verbs yang aksinya sudah tuntas pada si subjek itu sendiri, tanpa perlu melibatkan objek lain. Kata kerja jenis ini sangat mandiri, sehingga kalaupun kamu ingin menambahkan keterangan, kamu harus memakai kata depan atau preposisi sebagai perantaranya.",
        "formula": "Transitive: Subject + Transitive Verb + Direct Object | Intransitive: Subject + Intransitive Verb + (Prepositional Modifier)",
        "examples": [
          {
            "sentence": "The epidemiologist published the groundbreaking research.",
            "translation": "Ahli epidemiologi tersebut menerbitkan penelitian yang revolusioner itu.",
            "note": "published = Transitive (membutuhkan objek research)."
          },
          {
            "sentence": "The chemical reaction occurred at room temperature.",
            "translation": "Reaksi kimia tersebut terjadi pada suhu ruangan.",
            "note": "occurred = Intransitive (tidak mengambil objek langsung)."
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Ditransitive Verbs (SVOO) & Operasi Dative Shift",
        "explanation": "Bayangkan kamu sedang memberi kado; pasti ada barang yang diberikan dan ada orang yang menerimanya, bukan? Inilah inti dari Ditransitive Verbs seperti give, send, atau offer, yang memang dirancang untuk memegang dua objek sekaligus: benda dan penerimanya. Serunya, dalam bahasa Inggris kamu bisa melakukan sedikit sulap posisi yang disebut Dative Shift. Kamu tinggal memindahkan objek bendanya ke depan, lalu menyisipkan preposisi 'to' atau 'for' sebelum menyebutkan siapa penerimanya, sehingga kalimatmu jadi lebih dinamis.",
        "formula": "Pola 1 (SVOO): Subject + Verb + Indirect Object + Direct Object | Pola 2 (Dative Shift): Subject + Verb + Direct Object + TO/FOR + Indirect Object",
        "examples": [
          {
            "sentence": "The foundation granted the university a two-million-dollar research fund.",
            "translation": "Yayasan memberikan universitas dana penelitian dua juta dolar.",
            "note": "Pola SVOO: the university (IO) + fund (DO)."
          },
          {
            "sentence": "The foundation granted a two-million-dollar research fund to the university.",
            "translation": "Yayasan memberikan dana penelitian dua juta dolar kepada universitas.",
            "note": "Dative Shift: fund (DO) + to the university (IO)."
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Ergative & Ambitransitive Verbs",
        "explanation": "Ada kalanya kata kerja bisa bersikap sangat fleksibel, dan inilah yang kita sebut dengan Ergative Verbs seperti open, close, atau melt. Coba perhatikan, kata-kata ini bisa bertindak layaknya bos yang butuh objek, misalnya saat kamu bilang 'The scientist increased the temperature'. Tapi ajaibnya, mereka juga bisa berdiri sendiri sebagai intransitive di mana objek penderita tadi tiba-tiba naik pangkat menjadi subjek utama, seperti dalam kalimat 'The temperature increased'. Memahami sifat ganda ini akan membuat kalimat-kalimatmu terasa jauh lebih natural dan variatif.",
        "formula": "Transitif: Agent + Verb + Patient | Ergatif Intransitif: Patient + Verb (Aksi terjadi secara otomatis)",
        "examples": [
          {
            "sentence": "Global carbon emissions increased significantly between 2010 and 2020.",
            "translation": "Emisi karbon global meningkat secara signifikan antara 2010 dan 2020.",
            "note": "increased = Ergatif Intransitif (emisi meningkat)."
          },
          {
            "sentence": "Policymakers increased carbon taxation to curb emissions.",
            "translation": "Pembuat kebijakan meningkatkan pajak karbon untuk mengekang emisi.",
            "note": "increased = Transitif (meningkatkan pajak)."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Larangan Mutlak Memasifkan Verba Intransitif",
        "explanation": "Satu hal yang wajib banget kamu hindari adalah memaksakan bentuk pasif pada kata kerja yang secara alami memang intransitif murni, seperti occur, happen, atau exist. Ingat ya, bentuk pasif itu ibarat memutar balik fokus kalimat dari pelaku ke objek penderita. Nah, karena kata kerja intransitif ini sedari awal memang tidak punya objek, memaksakan bentuk seperti 'was happened' atau 'was occurred' adalah sebuah pelanggaran fatal. Jadi, biarkan saja mereka tampil apa adanya dalam bentuk aktif tanpa perlu dipasifkan.",
        "formula": "DILARANG: [To Be + V3] untuk verba intransitif! (occurred ✔, was occurred ❌)",
        "examples": [
          {
            "sentence": "An unforeseen power outage occurred during the simulation.",
            "translation": "Pemadaman listrik tak terduga terjadi selama simulasi.",
            "note": "occurred (Aktif Intransitif murni)."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The accident was happened near the university campus.",
          "correctSentence": "The accident happened near the university campus.",
          "linguisticReason": "Happen adalah kata kerja intransitif murni; tidak memiliki objek penderita sehingga mustahil diubah ke bentuk pasif."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Menghindari pemasifan yang keliru pada kata kerja intransitif (occurred, happened, emerged) menjaga kejelasan makna pada kriteria Grammatical Range and Accuracy di IELTS Writing.",
      "toeflApplication": "TOEFL ITP Written Expression (skala 310-677) dan TOEFL iBT 2026 (Build a Sentence, skala 1.0-6.0) secara berkala menguji pembedaan raise vs rise, lay vs lie, serta kata kerja intransitif.",
      "scoringImpact": "Membantu menghindari distorsi bentuk pasif dan tertukarnya pasangan kata kerja transitif vs intransitif sebagai pengayaan opsional."
    },
    "goldenRules": [
      "Jangan pernah mempasifkan kata kerja intransitif (happen, occur, exist, appear, rise).",
      "Raise/Lay/Set membutuhkan objek langsung (transitive); Rise/Lie/Sit tidak memiliki objek (intransitive)."
    ],
    "questions": [
      {
        "id": "q-m11-3",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "Identify the sentence containing an Ergative Verb (a verb that can be both transitive and intransitive with the object becoming the subject):",
        "options": [
          "The scientist devoured the technical documentation eagerly.",
          "The supervisor handed the confidential memorandum directly to the dean.",
          "The laboratory technician slept soundly after the night shift.",
          "The global temperature increased by 1.5 degrees Celsius over the decade."
        ],
        "correctAnswer": "The global temperature increased by 1.5 degrees Celsius over the decade.",
        "explanation": "\"Increase\" adalah verba ergatif: kita bisa mengatakan \"The emissions increased the temperature\" (transitive/causative) atau \"The temperature increased\" (intransitive/ergative tanpa perlu bentuk pasif).",
        "ruleReference": "Modul 31: Ergative and Labile Verbs in Academic Prose",
        "errorTag": "VERB-PATTERN"
      },
      {
        "id": "q-m11-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Solar energy costs have _____ significantly over the past decade.",
        "options": [
          "been dropped down",
          "dropped down",
          "fallen",
          "been fallen"
        ],
        "correctAnswer": "fallen",
        "explanation": "\"Fall\" adalah intransitive verb aktif, sehingga tidak boleh dipasifkan -> \"have fallen\".",
        "ruleReference": "Modul 31: Intransitive Verbs",
        "errorTag": "PASSIVE-VOICE"
      },
      {
        "id": "q-m11-2",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "The central bank decided to _____ interest rates to curb inflation.",
        "options": [
          "rose",
          "raise",
          "arise",
          "rise"
        ],
        "correctAnswer": "raise",
        "explanation": "Memerlukan kata kerja transitif yang mengambil objek langsung \"interest rates\" -> \"raise\".",
        "ruleReference": "Modul 31: Raise vs Rise Transitivity",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m11-3b",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "The new laboratory equipment _____ efficiently, making it the preferred choice for delicate biomedical procedures.",
        "options": [
          "functions",
          "is functioning",
          "function",
          "are functioning"
        ],
        "correctAnswer": "functions",
        "explanation": "\"Equipment\" adalah uncountable noun tunggal. Dalam Simple Present yang menyatakan karakteristik umum alat, digunakan verb tunggal \"functions\".",
        "ruleReference": "Modul 31: Stative Characteristic Verb Agreement",
        "errorTag": "ARTICLE-PLURAL"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m11-2",
        "flawedSentence": "The patient lay down the heavy medical charts on the desk.",
        "flawLocation": "lay down",
        "correctedSentence": "The patient laid down the heavy medical charts on the desk.",
        "linguisticExplanation": "\"Lay\" (transitive: meletakkan sesuatu) bentuk lampaunya adalah laid (laid down the charts). \"Lie\" (intransitive: berbaring) bentuk lampaunya adalah lay (he lay on the bed).",
        "acceptedVariations": [
          "The patient put down the heavy medical charts on the desk."
        ],
        "errorTag": "WORD-FORM",
        "acceptedFixes": [
          "The patient put down the heavy medical charts on the desk.",
          "The patient laid down the heavy medical charts on the desk"
        ]
      },
      {
        "id": "ec-m11-1",
        "flawedSentence": "A major breakthrough was occurred during the third trial.",
        "flawLocation": "was occurred",
        "correctedSentence": "A major breakthrough occurred during the third trial.",
        "linguisticExplanation": "\"Occur\" adalah intransitive verb yang tidak dapat dipasifkan (occurred).",
        "errorTag": "PASSIVE-VOICE",
        "acceptedFixes": [
          "A major breakthrough occurred during the third trial"
        ]
      },
      {
        "id": "ec-m11-2",
        "flawedSentence": "The committee decided to postpone the conference due to the raising costs of the venue.",
        "flawLocation": "raising costs",
        "correctedSentence": "The committee decided to postpone the conference due to the rising costs of the venue.",
        "linguisticExplanation": "\"Rising\" (dari \"rise\") berarti meningkat sendiri. \"Raising\" (dari \"raise\") berarti menaikkan sesuatu secara aktif. Biaya naik sendiri, sehingga yang tepat adalah \"rising costs\".",
        "errorTag": "WORD-FORM",
        "acceptedFixes": [
          "The committee decided to postpone the conference due to the rising costs of the venue"
        ]
      }
    ]
  },
  {
    "id": "modul-16-royal-order-adjectives",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 32,
    "title": "Adjectives & The Royal Order of Adjectives (OSASCOMP)",
    "subtitle": "Urutan baku susunan kata sifat majemuk penutur asli",
    "levelBadge": "Fase 3 (B1) · Modul 32",
    "estimatedMinutes": 20,
    "prerequisite": "Modul 28 (Participle Adjectives: -ed vs -ing (Perasaan vs Karakteristik))",
    "isOptionalEnrichment": true,
    "freeProductionPrompt": {
      "instruction": "Tulis 2-3 kalimat deskriptif tentang benda di sekitarmu yang masing-masing menggabungkan 3 kata sifat berurutan sesuai pola OSASCOMP (opini -> ukuran -> usia -> warna -> asal -> bahan).",
      "exampleStarter": "My grandfather owns a beautiful small antique wooden clock. She carried a sleek black Italian leather bag to the interview.",
      "rubricChecks": [
        "Kata sifat opini (beautiful, sleek, comfortable) berada di urutan paling depan sebelum fakta fisik.",
        "Urutan ukuran -> usia -> warna -> asal -> bahan mengikuti alur alami bahasa Inggris.",
        "Artikel 'a/an' cocok dengan bunyi kata sifat pertama ('an antique', 'a sleek')."
      ],
      "targetSentenceCount": 2
    },
    "mentalModelIntro": "Bayangkan peta satelit digital di ponselmu: saat menampilkan benua, pandanganmu berada pada wilayah luas bervolume (IN); saat memperbesar ke jalan raya, kamu melihat bidang permukaan (ON); dan saat mengetuk pin penanda gedung, kamu mengunci titik koordinat presisi (AT). Tiga lapis perspektif inilah yang menjadi nyawa trio preposisi utama.\n\nDi modul ini, kita akan membedah logika spasial (ruang) dan temporal (waktu) dari IN, ON, dan AT, mengenali perubahan bentuk ke preposisi gerak dinamis seperti into dan onto, serta membuang kebiasaan salah menyelipkan preposisi berlebih pada kata kerja transitif.",
    "coreConceptSummary": "Gunakan IN untuk ruang bervolume dan rentang waktu luas (in the lab, in 2026); gunakan ON untuk bidang permukaan dan hari/tanggal (on the table, on Monday); dan gunakan AT untuk titik koordinat spesifik serta jam (at the entrance, at 9:00 AM).\n\nSaat melintasi batas ruang secara dinamis, gunakan into (masuk ke dalam) atau onto (mendarat ke atas). Kuasai Dependent Prepositions (kolokasi baku seperti rely on, consist of, superior to). Hindari Redundant Prepositions (preposisi berlebih pada verba transitif: katakan \"discuss the topic\", bukan \"discuss about ❌\"; \"emphasize the point\", bukan \"emphasize on ❌\").",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Matriks Geometri Spasial & Temporal: Logika AT, ON, IN",
        "explanation": "Membedakan AT, ON, dan IN tidak akan memusingkan kalau kamu tahu filosofi ruang dan waktu di baliknya. Secara ruang, bayangkan sebuah zoom in: gunakan IN untuk area yang luas bervolume, ON untuk permukaan datar yang menempel, dan AT untuk titik spesifik yang akurat. Konsep yang sama berlaku persis untuk waktu, dari yang paling umum ke yang paling presisi. Pakailah IN untuk bulan, tahun, atau dekade yang panjang, sempitkan dengan ON untuk hari dan tanggal, lalu tunjuk dengan AT untuk jam yang sangat spesifik.",
        "formula": "Waktu: AT (Jam) -> ON (Hari/Tanggal) -> IN (Bulan/Tahun/Abad) || Ruang: AT (Titik) -> ON (Permukaan) -> IN (Wilayah/Wadah)",
        "examples": [
          {
            "sentence": "The clinical trial commenced at 8:00 AM on Monday in the university hospital.",
            "translation": "Uji klinis dimulai pukul 08.00 pada hari Senin di rumah sakit universitas.",
            "note": "at 8:00 AM (jam) -> on Monday (hari) -> in the hospital (ruang bangunan)."
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Preposisi Gerak Dinamis vs Posisi Statis",
        "explanation": "Bahasa Inggris sangat cerewet dalam membedakan benda yang sedang diam dengan benda yang sedang bergerak pindah tempat. Kalau sesuatu sudah berada di suatu lokasi yang stabil, kamu cukup menggunakan IN (di dalam), ON (di atas), atau AT (pada titik). Namun, begitu kamu menambahkan unsur pergerakan dinamis, posisinya harus berubah menjadi bentuk transit. Gunakan INTO untuk menembus masuk ke dalam, ONTO untuk mendarat ke atas sebuah permukaan, dan TOWARD saat pergerakannya mengarah ke sebuah tujuan tertentu.",
        "formula": "Statis: in / on / at | Dinamis (Arah Gerak): into / onto / toward",
        "examples": [
          {
            "sentence": "The technician poured the saline reagent into the centrifuge vial.",
            "translation": "Teknisi menuangkan reagen garam ke dalam botol sentrifugasi.",
            "note": "poured ... into (pergerakan masuk ke dalam wadah)."
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Preposisi Terikat (Dependent Prepositions) Akademik",
        "explanation": "Banyak kata dalam bahasa akademik bahasa Inggris yang bersikap eksklusif; mereka hanya mau berpasangan dengan preposisi tertentu yang disebut Dependent Prepositions. Hubungan romantis ini sifatnya mutlak dan dikenal sebagai kolokasi baku, jadi kamu tidak bisa menebak atau menerjemahkannya secara harfiah. Mau tidak mau, kamu harus membiasakan diri bahwa rely akan selalu menggandeng on, consist tak pernah lepas dari of, dan interested setia dengan in. Menghafalnya sebagai satu kesatuan frasa utuh adalah rahasia utama untuk terdengar natural layaknya penutur asli.",
        "formula": "Adjective + Dependent Preposition | Verb + Dependent Preposition",
        "examples": [
          {
            "sentence": "Economic resilience depends on continuous diversification of exports.",
            "translation": "Ketahanan ekonomi bergantung pada diversifikasi ekspor yang berkelanjutan.",
            "note": "depends ON (kolokasi baku)."
          },
          {
            "sentence": "The new composite material is superior to traditional titanium alloys.",
            "translation": "Bahan komposit baru tersebut lebih unggul daripada paduan titanium tradisional.",
            "note": "superior TO (adjektiva Latin berpasangan dengan to)."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Verba Transitif yang Sering Salah Diberi Preposisi",
        "explanation": "Karena terbiasa dengan bahasa Indonesia, kita sering kali tanpa sadar menyisipkan preposisi redundan setelah kata kerja transitif dalam bahasa Inggris. Kata kerja transitif itu sangat mandiri dan maunya langsung menyentuh objek penderitanya tanpa dihalangi kata depan apa pun. Jadi, kebiasaan mengatakan 'discuss about' atau 'emphasize on' harus segera ditinggalkan dan ubah menjadi 'discuss' atau 'emphasize' saja. Sebaliknya, saat subjek memberi penjelasan kepada seseorang, ingatlah untuk memakai 'explain to me', bukan sekadar 'explain me' yang justru terdengar keliru.",
        "formula": "Transitive Verb + DIRECT OBJECT (Tanpa Preposisi)",
        "examples": [
          {
            "sentence": "The committee will discuss the environmental policy tomorrow.",
            "translation": "Komite akan mendiskusikan kebijakan lingkungan tersebut besok.",
            "note": "discuss the policy (tanpa about)."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The professor emphasized on the importance of data integrity.",
          "correctSentence": "The professor emphasized the importance of data integrity.",
          "linguisticReason": "Emphasize adalah kata kerja transitif langsung; tidak boleh diikuti preposisi \"on\" saat berfungsi sebagai verba."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Urutan kata sifat yang alami membantu deskripsi objek dan tempat terdengar lebih lancar pada kriteria Lexical Resource di IELTS Speaking dan Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence, skala 1.0-6.0) dan TOEFL ITP Structure (skala 310-677) sesekali menguji susunan frasa benda beradjektiva ganda.",
      "scoringImpact": "Menjadi pengayaan opsional yang memperhalus kealamian frasa kata benda deskriptif."
    },
    "goldenRules": [
      "Tempatkan kata sifat opini (subjective) sebelum kata sifat fakta fisik (objective).",
      "Kata sifat bahan (material) dan tujuan (purpose) selalu berada paling dekat dengan kata benda utama."
    ],
    "questions": [
      {
        "id": "q-m16-3",
        "category": "Sentence Architecture",
        "difficulty": "Lanjutan",
        "question": "Which phrase demonstrates the correct placement of a purpose/qualifier adjective relative to material and origin?",
        "options": [
          "An Italian sleek leather running shoe",
          "A sleek Italian leather running shoe",
          "A leather sleek Italian running shoe",
          "A running sleek Italian leather shoe"
        ],
        "correctAnswer": "A sleek Italian leather running shoe",
        "explanation": "Opinion (sleek) ➔ Origin (Italian) ➔ Material (leather) ➔ Purpose/Qualifier (running) + Noun (shoe). Purpose selalu menempel persis sebelum Head Noun.",
        "ruleReference": "Modul 32: Purpose Adjective Position",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-m16-2",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Apply the Royal Order of Adjectives (OSASCOMP) to arrange the descriptors correctly:",
        "options": [
          "The museum acquired an antique valuable ceramic Japanese vase.",
          "The museum acquired a ceramic antique valuable Japanese vase.",
          "The museum acquired a Japanese valuable antique ceramic vase.",
          "The museum acquired a valuable antique Japanese ceramic vase."
        ],
        "correctAnswer": "The museum acquired a valuable antique Japanese ceramic vase.",
        "explanation": "Urutan OSASCOMP: Opinion (valuable) ➔ Age (antique) ➔ Origin (Japanese) ➔ Material (ceramic) + Noun (vase).",
        "ruleReference": "Modul 32: OSASCOMP Canonical Hierarchy",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m16-1",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "The laboratory purchased a _____ scanning electron microscope.",
        "options": [
          "sophisticated new Japanese",
          "new sophisticated Japanese",
          "Japanese new sophisticated",
          "sophisticated Japanese new"
        ],
        "correctAnswer": "sophisticated new Japanese",
        "explanation": "Sesuai OSASCOMP: Opinion (sophisticated) -> Age (new) -> Origin (Japanese).",
        "ruleReference": "Modul 32: OSASCOMP Order",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m16-2b",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Which sequence of adjectives follows the Royal Order correctly for \"a/an _____ vase\"?",
        "options": [
          "Chinese beautiful antique tall",
          "antique beautiful tall Chinese",
          "beautiful tall antique Chinese",
          "tall beautiful Chinese antique"
        ],
        "correctAnswer": "beautiful tall antique Chinese",
        "explanation": "Royal Order of Adjectives: Opinion (beautiful) → Size (tall) → Age (antique) → Origin (Chinese). Maka urutan yang benar adalah \"a beautiful tall antique Chinese vase\".",
        "ruleReference": "Modul 32: Royal Order of Adjectives",
        "errorTag": "WORD-FORM"
      },
      {
        "id": "q-m16-3b",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "The forensic team recovered a _____ briefcase from the crime scene.",
        "options": [
          "leather small Italian old black",
          "small old black Italian leather",
          "black small old leather Italian",
          "Italian old small leather black"
        ],
        "correctAnswer": "small old black Italian leather",
        "explanation": "Royal Order: Size (small) → Age (old) → Color (black) → Origin (Italian) → Material (leather). Urutan yang benar adalah \"a small old black Italian leather briefcase\".",
        "ruleReference": "Modul 32: OSASCOMP Adjective Order",
        "errorTag": "WORD-FORM"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m16-2",
        "flawedSentence": "They bought a wooden round antique table for the faculty lounge.",
        "flawLocation": "wooden round antique",
        "correctedSentence": "They bought an antique round wooden table for the faculty lounge.",
        "linguisticExplanation": "Berdasarkan urutan OSASCOMP: Age (antique) ➔ Shape (round) ➔ Material (wooden) + Noun (table).",
        "acceptedVariations": [],
        "errorTag": "WORD-FORM",
        "acceptedFixes": [
          "They bought an antique round wooden table for the faculty lounge"
        ]
      },
      {
        "id": "ec-m16-1",
        "flawedSentence": "The institute tested a metallic innovative rectangular device.",
        "flawLocation": "metallic innovative rectangular",
        "correctedSentence": "The institute tested an innovative rectangular metallic device.",
        "linguisticExplanation": "Urutan OSASCOMP: Opinion (innovative) -> Shape (rectangular) -> Material (metallic).",
        "errorTag": "WORD-FORM",
        "acceptedFixes": [
          "The institute tested an innovative rectangular metallic device"
        ]
      },
      {
        "id": "ec-m16-2",
        "flawedSentence": "The scientist wore a white old large laboratory coat during the experiment.",
        "flawLocation": "white old large",
        "correctedSentence": "The scientist wore a large old white laboratory coat during the experiment.",
        "linguisticExplanation": "Royal Order of Adjectives: Size (large) → Age (old) → Color (white). Menempatkan color sebelum size atau age melanggar urutan OSASCOMP yang sudah baku.",
        "errorTag": "WORD-FORM",
        "acceptedFixes": [
          "The scientist wore a large old white laboratory coat during the experiment"
        ]
      }
    ]
  },
  {
    "id": "modul-b2-perfect-continuous-future-perfect",
    "stageNumber": 4,
    "stageName": "Fase 4: Upper-Intermediate (CEFR B2)",
    "categoryKey": "Tenses Logic",
    "moduleNumber": 33,
    "title": "Aspek Lanjutan: Past Perfect, Perfect Continuous & Future Perfect",
    "subtitle": "Kronologi dua titik lampau (had + V3), penekanan durasi proses (have/had been + V-ing), dan target selesai masa depan (by 2030, will have + V3)",
    "levelBadge": "Fase 4 (B2) · Modul 33",
    "estimatedMinutes": 30,
    "prerequisite": "Modul 30 (Adverbs & Adverbial Placement (Manner, Frequency, Degree & Sentence Adverbs))",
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
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penggunaan tepat Past Perfect (grafik historis), Present Perfect Continuous (tren berjalan), dan Future Perfect (proyeksi masa depan) memperkaya variasi struktur pada kriteria Grammatical Range and Accuracy di IELTS Writing Task 1 dan Task 2.",
      "toeflApplication": "TOEFL iBT 2026 (Academic Discussion dan Build a Sentence, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) secara teratur menguji keselarasan kronologi 'by the time + Simple Past -> had + V3' dan 'by + tahun masa depan -> will have + V3'.",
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
        "ruleReference": "Modul 33: Past Perfect Chronology (By the Time)",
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
        "ruleReference": "Modul 33: Present Perfect Continuous untuk Durasi",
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
        "ruleReference": "Modul 33: Past Perfect Continuous",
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
        "ruleReference": "Modul 33: Future Perfect dengan By + Waktu Masa Depan",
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
        "ruleReference": "Modul 33: Akurasi Aspek Lanjutan (B2)",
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
    "moduleNumber": 34,
    "title": "Anatomy of a Clause: Subject, Finite Verb, Complements, and Adjuncts",
    "subtitle": "Membedah rangka konstituen kalimat dan membedakan Finite vs Non-finite Verb",
    "levelBadge": "Fase 4 (B2) · Modul 34",
    "estimatedMinutes": 30,
    "prerequisite": "Modul 33 (Aspek Lanjutan: Past Perfect, Perfect Continuous & Future Perfect)",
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
    "mentalModelIntro": "Bayangkan sebuah papan catur dengan sumbu horizontal dan vertikal yang rapi. Sistem waktu bahasa Inggris bukanlah tumpukan rumus hafalan yang rumit, melainkan matriks dua dimensi yang logis: perpotongan antara tiga titik Garis Waktu (Time: Past, Present, Future) dengan empat Lensa Aspek (Aspect: Simple, Continuous, Perfect, Perfect Continuous).\n\nDi modul ini, kita akan memprogram ulang pemahaman spasio-temporalmu. Kamu akan menguasai hukum harmonisasi Sequence of Tenses dalam kalimat majemuk bertingkat, serta membedakan tiga cara penutur asli memandang masa depan secara presisi.",
    "coreConceptSummary": "Garis Waktu (Time: Past, Present, Future) menjawab kapan peristiwa berada, sedangkan Lensa Aspek (Aspect) menyajikan wujud internal tindakan: Simple untuk fakta permanen/tuntas, Continuous untuk proses sementara, Perfect untuk jembatan hasil antartitik waktu, dan Perfect Continuous untuk durasi akumulatif yang terus mengalir.\n\nBerdasarkan aturan Sequence of Tenses, jika induk kalimat berada dalam bentuk lampau, klausa bawahan wajib ikut mundur ke masa lalu (\"discovered that the polymer broke down\"), kecuali saat menyatakan fakta ilmiah universal. Tiga modalitas masa depan: will (keputusan spontan/prediksi), be going to (rencana berdasar bukti fisik), dan Present Continuous (agenda resmi yang terkunci jadwalnya).",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Matriks 2 Dimensi: 3 Waktu x 4 Aspek",
        "explanation": "Banyak orang gentar melihat 12 nama Tenses, padahal semuanya hanya hasil kali silang dari dua dimensi sederhana: Waktu dan Aspek. Waktu (Time) bertugas menjawab pertanyaan dasar 'Kapan?' yang hanya terbagi tiga, yaitu Past, Present, atau Future. Sementara itu, Aspek menjawab 'Bagaimana wujud internal aksinya?', apakah itu sekadar fakta, sebuah proses yang berlangsung, hasil yang berkaitan, atau durasi yang bergulir. Bertemunya 3 titik Waktu dengan 4 dimensi Aspek inilah yang menciptakan matriks lengkap 12 wujud kalimatmu.",
        "formula": "TENSE = [Time: Past / Present / Future] x [Aspect: Simple / Continuous / Perfect / Perfect Continuous]",
        "examples": [
          {
            "sentence": "Present Simple: The earth revolves around the sun.",
            "translation": "Bumi berputar mengelilingi matahari.",
            "note": "Fakta abadi (Universal Truth)."
          },
          {
            "sentence": "Present Continuous: Global emissions are increasing.",
            "translation": "Emisi global sedang meningkat.",
            "note": "Tren temporer saat ini."
          },
          {
            "sentence": "Present Perfect: Scientists have mapped the human genome.",
            "translation": "Para ilmuwan telah memetakan genom manusia.",
            "note": "Hasil relevan hingga kini."
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Prinsip Simple Aspect vs Continuous Aspect",
        "explanation": "Memilih antara Simple dan Continuous itu ibarat memilih lensa kamera saat memotret waktu. Jika kamu membidik fakta mutlak, kebiasaan rutin, hukum alam, atau hal yang permanen, gunakanlah lensa Simple Aspect yang jernih tak berbatas. Sebaliknya, saat subjekmu merupakan keadaan sementara, perubahan tren sesaat, atau aktivitas yang sedang intens berlangsung tepat ketika dibicarakan, bidiklah dengan Continuous Aspect. Dengan ini, kamu bisa menyampaikan nuansa sebuah peristiwa yang dinamis di tengah perjalanan waktunya.",
        "formula": "Simple: Subject + V1(-s) / V2 | Continuous: Subject + BE + Verb-ing",
        "examples": [
          {
            "sentence": "The professor lectures in European history every semester.",
            "translation": "Profesor tersebut memberi kuliah sejarah Eropa setiap semester.",
            "note": "Simple: Rutinitas tetap."
          },
          {
            "sentence": "The professor is currently lecturing in Hall A.",
            "translation": "Profesor tersebut saat ini sedang memberi kuliah di Aula A.",
            "note": "Continuous: Aktivitas tepat saat ini."
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Sequence of Tenses dalam Kalimat Majemuk",
        "explanation": "Dalam sebuah kalimat yang punya klausa utama dan bawahan, aturan harmonisasi sangat dijunjung tinggi lewat prinsip Sequence of Tenses. Jika kalimat utamamu sudah berjangkar di perairan masa lalu (Past Tense), klausa anakannya tidak boleh seenaknya berlayar di perairan Present; ia wajib menundukkan bentuk ke masa lampau juga demi keselarasan alur mundur. Namun, fleksibilitas tetap berlaku, kalau sang anakan menyampaikan fakta saintifik abadi yang tidak berubah dari dulu hingga sekarang, kamu boleh membiarkannya tetap utuh di bentuk awalnya.",
        "formula": "Past Main Clause + Past Subordinate Clause (Kecuali Universal Truth)",
        "examples": [
          {
            "sentence": "The researchers discovered that the polymer broke down under extreme heat.",
            "translation": "Para peneliti menemukan bahwa polimer tersebut terurai di bawah panas ekstrem.",
            "note": "discovered (Past) -> broke down (Past)."
          },
          {
            "sentence": "Galileo demonstrated that the earth revolves around the sun.",
            "translation": "Galileo mendemonstrasikan bahwa bumi berputar mengelilingi matahari.",
            "note": "revolves tetap Present karena fakta universal."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Pembedaan Waktu Masa Depan (Future Modalities)",
        "explanation": "Meskipun kita hanya melangkah ke satu dimensi masa depan, bahasa Inggris memberimu tiga perangkat Future Modalities untuk menceritakan nuansanya secara berbeda. Pakailah WILL kalau niatmu baru muncul spontan detik ini, membuat janji buta, atau memprediksi sesuatu yang masih samar. Beralihlah ke BE GOING TO kalau di tanganmu sudah ada bukti konkret yang akan terjadi atau rencana yang matang diputuskan. Namun, untuk jadwal resmi dan agenda kepastian tingkat dewa, pinjamlah PRESENT CONTINUOUS untuk mengunci komitmen tersebut.",
        "formula": "Will (Prediksi/Spontan) | Be going to (Niat/Bukti Fisik) | Present Continuous (Jadwal Teratur)",
        "examples": [
          {
            "sentence": "Look at the barometric telemetry; a hurricane is going to hit the coastline.",
            "translation": "Lihatlah telemetri barometrik; badai akan menghantam garis pantai.",
            "note": "is going to hit = prediksi berbasis bukti visual/fisik nyata."
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "Memastikan setiap kalimat memiliki induk kalimat ber-Subjek dan ber-Finite Verb yang lengkap merupakan dasar ketepatan pada kriteria Grammatical Range and Accuracy di IELTS Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Academic Discussion, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) secara intensif menguji identifikasi kalimat yang kehilangan kata kerja utama.",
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
        "ruleReference": "Modul 34: Subordinate Clause Taxonomy",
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
        "ruleReference": "Modul 34: Independent vs Dependent Clause Criteria",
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
        "ruleReference": "Modul 34: Finite Verb Identification",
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
        "ruleReference": "Modul 34: Adjuncts in Clause Structure",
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
        "ruleReference": "Modul 34: Non-Finite Verb Clauses as Subjects",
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
    "moduleNumber": 35,
    "title": "The 5 Fundamental Sentence Patterns (S-V, S-V-O, S-V-C, S-V-IO-DO, S-V-O-OC)",
    "subtitle": "Arsitektur rangka dasar kalimat bahasa Inggris dari sederhana ke kompleks",
    "levelBadge": "Fase 4 (B2) · Modul 35",
    "estimatedMinutes": 25,
    "prerequisite": "Modul 34 (Anatomy of a Clause: Subject, Finite Verb, Complements, and Adjuncts)",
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
    "mentalModelIntro": "Dalam bahasa Indonesia, kita cukup menempelkan kata \"sudah\" untuk semua hal yang telah lewat. Namun dalam bahasa Inggris, Aspek Perfek bukan sekadar penanda masa lalu, melainkan jembatan waktu yang menghubungkan peristiwa lampau dengan dampaknya yang masih bergema detik ini.\n\nDi modul ini, kamu akan membedah jembatan Present Perfect, menguasai ketukan penanda waktu seperti since (titik awal) dan for (total durasi), menavigasi lorong Past Perfect (had + V3) sebagai mesin waktu masa lalu, serta menangkap tetesan proses dalam Present Perfect Continuous.",
    "coreConceptSummary": "Present Perfect (have/has + V3) menghubungkan aksi masa lalu dengan realitas saat ini saat hasil atau pengalamannya menjadi fokus utama. Gunakan since untuk titik mula waktu (\"since 2018\") dan for untuk rentang durasi (\"for five years\"). Sisipkan already untuk aksi yang rampung lebih awal dan yet untuk kalimat negatif/tanya yang dinantikan.\n\nPast Perfect (had + V3) bertindak sebagai \"past-of-the-past\" untuk memperjelas aksi mana yang terjadi lebih dulu di antara dua peristiwa masa lalu. Present Perfect Continuous (have/has been + V-ing) menekankan proses panjang yang dimulai di masa lalu dan masih berlangsung saat ini atau baru saja berhenti dengan bukti fisik yang nyata.",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Present Perfect: Jembatan Waktu Masa Lalu ke Masa Kini",
        "explanation": "Bayangkan kamu sedang menceritakan sebuah pencapaian, tapi kamu tidak ingat atau tidak peduli kapan tepatnya hal itu terjadi. Nah, di sinilah Present Perfect bertindak sebagai jembatan yang menghubungkan masa lalumu dengan efeknya di masa sekarang. Yang penting adalah relevansi hasilnya saat ini, bukan kapan kejadiannya. Ingat ya, karena fokusnya pada masa sekarang, kamu dilarang keras menambahkan penanda waktu masa lalu spesifik seperti yesterday atau in 2020, untuk itu, kembalilah gunakan Simple Past.",
        "formula": "Subject + HAVE / HAS + Past Participle (V3)",
        "examples": [
          {
            "sentence": "The European Union has ratified the new biodiversity treaty.",
            "translation": "Uni Eropa telah meratifikasi perjanjian keanekaragaman hayati baru tersebut.",
            "note": "Hasil ratifikasi berlaku dan relevan sekarang."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The researchers have published the paper in 2021.",
          "correctSentence": "The researchers published the paper in 2021.",
          "linguisticReason": "Penanda waktu spesifik \"in 2021\" menutup jendela waktu sekarang, sehingga mewajibkan Simple Past \"published\", bukan Present Perfect."
        }
      },
      {
        "stepNumber": "02",
        "title": "Time Markers Presisi: SINCE vs FOR vs ALREADY/YET",
        "explanation": "Pernah bingung kapan harus memakai since dan for? Coba perhatikan ini: gunakan since ketika kamu ingin menunjuk satu titik awal waktu yang spesifik, ibarat menancapkan bendera di tahun 2015 atau hari Senin. Sebaliknya, gunakan for kalau kamu ingin menghitung total durasinya, seperti merangkum perjalananmu selama lima tahun terakhir. Selain itu, kamu bisa menyisipkan already untuk menegaskan bahwa sebuah aksi sudah beres, atau gunakan yet dalam kalimat negatif dan tanya ketika kamu masih menantikan sesuatu yang belum terjadi.",
        "formula": "SINCE + [Titik Awal Waktu] | FOR + [Durasi Waktu]",
        "examples": [
          {
            "sentence": "The climate observatory has monitored carbon flux since 1998.",
            "translation": "Observatorium iklim telah memantau fluks karbon sejak 1998.",
            "note": "since 1998 (titik awal)."
          },
          {
            "sentence": "The team has conducted field simulations for twelve consecutive weeks.",
            "translation": "Tim telah melakukan simulasi lapangan selama dua belas minggu berturut-turut.",
            "note": "for twelve weeks (durasi)."
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Past Perfect (HAD + V3): \"Past of the Past\"",
        "explanation": "Coba bayangkan kamu sedang menceritakan dua kejadian dramatis yang sama-sama sudah lewat di masa lalu. Kalau kamu butuh menegaskan kejadian mana yang curi start alias terjadi lebih dulu, Past Perfect (had + V3) adalah andalanmu. Ia bertugas sebagai 'masa lalu dari masa lalu' untuk aksi yang mendahului, sementara aksi yang menyusul cukup menggunakan Simple Past (V2). Dengan begitu, alur ceritamu jadi sangat rapi dan tidak membingungkan pendengar.",
        "formula": "[Aksi 1 Lebih Dulu: HAD + V3] ... before ... [Aksi 2 Menyusul: Simple Past / V2]",
        "examples": [
          {
            "sentence": "The virus had mutated significantly before scientists developed the vaccine.",
            "translation": "Virus tersebut telah bermutasi secara signifikan sebelum para ilmuwan mengembangkan vaksin.",
            "note": "had mutated (terjadi lebih dulu) -> developed (terjadi kemudian)."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Present Perfect Continuous: Fokus Durasi & Akumulasi Proses",
        "explanation": "Pernah melihat temanmu ngos-ngosan dan berkeringat setelah lari maraton? Untuk situasi seperti ini, Present Perfect Continuous (have/has been + V-ing) sangat cocok digunakan. Tenses ini sempurna untuk menggambarkan aksi yang dimulai di masa lalu, terus berlangsung tanpa henti, dan entah masih berlanjut hingga detik ini, atau baru saja berhenti tapi masih meninggalkan jejak atau bukti fisik yang jelas. Ini adalah cara alami untuk mengatakan bahwa usahamu benar-benar menguras energi dan waktu yang panjang.",
        "formula": "Subject + HAVE / HAS + been + [Verb-ing] + since/for",
        "examples": [
          {
            "sentence": "Atmospheric scientists have been studying the melting of polar ice caps for decades.",
            "translation": "Para ilmuwan atmosfer telah mempelajari pencairan tudung es kutub selama beberapa dekade.",
            "note": "have been studying = proses berlanjut hingga saat ini."
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "Memvariasikan lima pola inti kalimat (S-V, S-V-O, S-V-C, S-V-IO-DO, S-V-O-OC) memperkaya ragam struktur pada kriteria Grammatical Range and Accuracy di IELTS Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) secara rutin menguji pola ditransitif (IO-DO vs DO + to/for + IO) dan pelengkap objek (SVOC).",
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
        "ruleReference": "Modul 35: SVOO Ditransitive Ergonomics",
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
        "ruleReference": "Modul 35: SVOC Structural Pattern",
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
        "ruleReference": "Modul 35: S-V-O-OC Sentence Pattern",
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
        "ruleReference": "Modul 35: S-V-O-OC Pattern with Object Complement",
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
        "ruleReference": "Modul 35: Ditransitive S-V-IO-DO Pattern",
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
    "moduleNumber": 36,
    "title": "Subject-Verb Agreement Lanjutan (Intervening Phrases & Proximity)",
    "subtitle": "Menyelaraskan jumlah subjek dan menembus frasa sisipan panjang",
    "levelBadge": "Fase 4 (B2) · Modul 36",
    "estimatedMinutes": 25,
    "prerequisite": "Modul 35 (The 5 Fundamental Sentence Patterns (S-V, S-V-O, S-V-C, S-V-IO-DO, S-V-O-OC))",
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
    "mentalModelIntro": "Bayangkan mengarahkan kamera film di laboratorium sains: alih-alih menyorot wajah penelitinya, sorotan utama harus jatuh pada senyawa kimia yang bereaksi atau data empiris yang ditemukan. Inilah esensi Kalimat Pasif (Passive Voice): mempromosikan objek penderita menjadi bintang utama kalimat.\n\nDi modul ini, kamu akan menguasai adaptasi rumus To Be + V3 di segala dimensi tenses dan modal, membedah struktur Impersonal Passive khas jurnal ilmiah internasional, serta mengetahui kapan waktu paling tepat memilih pasif dibanding aktif.",
    "coreConceptSummary": "Kalimat Pasif (Passive Voice) mempromosikan objek penderita menjadi subjek gramatikal utama kalimat dengan rumus To Be (sesuai tenses aktif aslinya) + Past Participle / V3 (\"is analyzed\", \"is being evaluated\", \"has been verified\", \"must be submitted\").\n\nImpersonal Passive digunakan dalam wacana akademik untuk menyajikan konsensus ilmiah secara objektif tanpa terkesan subjektif, baik lewat pola dummy it (\"It is widely believed that...\") maupun dengan menaikkan subjeknya (\"The economy is projected to grow...\"). Gunakan pasif saat pelaku tidak diketahui, tidak relevan, atau saat memaparkan metodologi penelitian.",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Mekanisme Transformasi Aktif ke Pasif & Rumus BE + V3",
        "explanation": "Bayangkan objek penderita dari kalimatmu tiba-tiba mendapat promosi jabatan menjadi bintang utama; itulah inti dari kalimat pasif! Dalam transformasi ini, Direct Object diangkat menjadi Subjek Gramatikal. Agar strukturnya sah, kata kerja utama harus kamu ubah menjadi Past Participle (V3), dan jangan lupa selipkan To Be yang tenses-nya sengaja di-copy paste persis dari kalimat aktif aslinya. Hasilnya, fokus kalimat langsung bergeser secara mulus tanpa kehilangan makna.",
        "formula": "Aktif: Subject + Verb + Object ----> Pasif: Object + [BE sesuai Tense] + Past Participle (V3) (+ by Agent)",
        "examples": [
          {
            "sentence": "Aktif: The epidemiologists isolated the viral strain in 2022.",
            "translation": "Para ahli epidemiologi mengisolasi strain virus tersebut pada tahun 2022.",
            "note": "Simple Past Aktif."
          },
          {
            "sentence": "Pasif: The viral strain was isolated by the epidemiologists in 2022.",
            "translation": "Strain virus tersebut diisolasi oleh para ahli epidemiologi pada tahun 2022.",
            "note": "was isolated (was = To Be Simple Past + isolated V3)."
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Pasif pada Modals & Aspek Kontinu/Perfek",
        "explanation": "Kabar baiknya, rumus pasif ini sangat fleksibel dan bisa kamu terapkan di hampir semua tenses layaknya bunglon. Baik itu Modal seperti must be analyzed, atau nuansa Continuous yang sedang berlangsung seperti is being evaluated dan was being constructed. Bahkan, kamu bisa menggabungkannya ke dalam Present Perfect menjadi has been verified. Intinya, selama kamu tahu cara menyesuaikan To Be, menggeser kalimat apa pun menjadi pasif bukan lagi hal yang menakutkan!",
        "formula": "Continuous Passive: BE + being + V3 | Perfect Passive: HAVE/HAS/HAD + been + V3 | Modal Passive: Modal + be + V3",
        "examples": [
          {
            "sentence": "The novel pharmaceutical compound is currently being evaluated in clinical trials.",
            "translation": "Senyawa farmasi baru tersebut saat ini sedang dievaluasi dalam uji klinis.",
            "note": "is being evaluated = Present Continuous Passive."
          },
          {
            "sentence": "All statistical anomalies have been documented in the supplementary data.",
            "translation": "Semua anomali statistik telah didokumentasikan dalam data tambahan.",
            "note": "have been documented = Present Perfect Passive."
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Impersonal Passive untuk Objektivitas Akademik",
        "explanation": "Terkadang, menulis opini pribadi bisa terdengar kurang meyakinkan, bukan? Nah, untuk menyulap tulisanmu menjadi setara jurnal ilmiah, gunakan Impersonal Passive agar kamu bisa melaporkan pendapat umum tanpa terkesan subjektif. Kamu bisa memakai trik Dummy It seperti 'It is believed that...' yang terdengar sangat elegan. Alternatif lainnya, kamu bisa langsung menaikkan subjeknya menjadi bintang utama, contohnya 'The economy is predicted to expand...', sehingga argumenmu tampak sangat berwibawa dan objektif.",
        "formula": "Pola 1: It is [thought / claimed / estimated / reported] that + [Clause] | Pola 2: Subject + is [thought / expected] + to [Infinitive]",
        "examples": [
          {
            "sentence": "It is widely acknowledged that climate change exacerbates extreme weather events.",
            "translation": "Diakui secara luas bahwa perubahan iklim memperburuk peristiwa cuaca ekstrem.",
            "note": "It is widely acknowledged that... (Impersonal Passive)."
          },
          {
            "sentence": "Global urban populations are projected to increase by two billion by 2050.",
            "translation": "Populasi perkotaan global diproyeksikan meningkat sebesar dua miliar pada tahun 2050.",
            "note": "are projected to increase."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Kapan Menggunakan Pasif vs Aktif dalam Esai Akademik",
        "explanation": "Meski terdengar keren, kamu harus tahu kapan waktu yang tepat untuk mengeluarkan kartu pasif ini. Gunakanlah ketika si pelaku memang misterius atau tidak penting, saat kamu ingin pamer proses metodologi, atau sekadar menjaga alur paragraf tetap nyambung dari satu ide ke ide lainnya. Tapi awas, jangan sampai terjebak! Kalau pemakaian pasif malah bikin kalimatmu berbelit-belit dan bikin pusing, lebih baik putar balik ke kalimat aktif yang lebih segar dan langsung to the point.",
        "formula": "Fokus Metodologi & Objektivitas -> Pasif | Fokus Aksi & Kejelasan Argumen -> Aktif",
        "examples": [
          {
            "sentence": "The water samples were sterilized prior to microbiological culture.",
            "translation": "Sampel air disterilkan sebelum pembiakan mikrobiologis.",
            "note": "Metodologi laboratorium ideal menggunakan pasif."
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "Menjaga keselarasan subjek dan kata kerja pada kalimat akademik panjang berfrasa sisipan dinilai langsung pada kriteria Grammatical Range and Accuracy di IELTS Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Academic Discussion, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) sering menguji frasa penyela ('along with', 'as well as') dan 'the number of' vs 'a number of'.",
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
        "ruleReference": "Modul 36: Relative Clause Antecedent Concord Nuances",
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
        "ruleReference": "Modul 36: Intervening Parenthetical Phrases and Concord",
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
        "ruleReference": "Modul 36: Intervening Additive Phrases Agreement",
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
        "ruleReference": "Modul 36: Parenthetical Phrase Does Not Affect Agreement",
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
        "ruleReference": "Modul 36: Not Only...But Also Proximity Agreement",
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
    "moduleNumber": 37,
    "title": "Sentence Errors Elimination: Fragments, Run-ons, dan Comma Splices",
    "subtitle": "Mendeteksi dan memperbaiki 3 kesalahan utama penyambungan kalimat",
    "levelBadge": "Fase 4 (B2) · Modul 37",
    "estimatedMinutes": 25,
    "prerequisite": "Modul 36 (Subject-Verb Agreement Lanjutan (Intervening Phrases & Proximity))",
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
    "mentalModelIntro": "Bayangkan pikiranmu sedang memutar simulasi berbagai skenario sebab-akibat. Bahasa Inggris memetakan kemungkinan tersebut ke dalam spektrum probabilitas yang rapi: dari kepastian hukum alam, peluang masa depan, khayalan kontrafaktual hari ini, hingga penyesalan masa lalu yang mustahil diulang.\n\nDi modul ini, kamu akan menjelajahi 4 tipe Conditionals, merajut sebab-akibat silang waktu dalam Mixed Conditionals, serta membuang kata IF melalui teknik Conditional Inversion formal tingkat tinggi untuk mendongkrak wibawa argumen ilmiahmu.",
    "coreConceptSummary": "Conditionals memetakan probabilitas: Zero Conditional (If + Present, Present) untuk hukum alam abadi; First Conditional (If + Present, will + V1) untuk peluang nyata masa depan; Second Conditional (If + Past/were, would + V1) untuk hipotesis kontrafaktual saat ini; dan Third Conditional (If + had V3, would have V3) untuk penyesalan masa lalu.\n\nMixed Conditionals menggabungkan sebab masa lalu dengan akibat masa kini (\"If they had acted earlier, the system would be stable today\"). Terapkan Conditional Inversion dengan membuang kata IF dan memajukan kata bantu ke depan untuk register formal tingkat tinggi: Should untuk tipe 1, Were untuk tipe 2, dan Had untuk tipe 3 (\"Had the data been verified...\").",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Zero & First Conditionals: Realitas & Prediksi Nyata",
        "explanation": "Coba bayangkan saat kamu memanaskan air hingga 100 derajat Celcius, pasti mendidih, kan? Fakta ilmiah yang tak terbantahkan ini adalah habitat asli dari Zero Conditional. Tapi, kalau kamu sedang membicarakan rencanamu nanti sore yang sangat mungkin terjadi, bergeserlah ke First Conditional. Keduanya memang membicarakan syarat, tapi yang satu mengikat seperti hukum alam, sementara yang lain menatap masa depan dengan peluang yang cerah.",
        "formula": "Zero: If + Simple Present, + Simple Present | First: If + Simple Present, + WILL / CAN / MAY + V1",
        "examples": [
          {
            "sentence": "If atmospheric carbon concentration doubles, global temperatures increase inevitably.",
            "translation": "Jika konsentrasi karbon atmosfer berlipat ganda, suhu global meningkat secara tak terhindarkan.",
            "note": "Zero Conditional (Hukum Fisika/Iklim)."
          },
          {
            "sentence": "If the government subsidizes renewable energy, clean technology adoption will accelerate.",
            "translation": "Jika pemerintah mensubsidi energi terbarukan, adopsi teknologi bersih akan terakselerasi.",
            "note": "First Conditional (Peluang nyata masa depan)."
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Second Conditional: Hipotesis Kontrafaktual Masa Kini",
        "explanation": "Pernah berkhayal jadi miliarder mendadak hari ini? Nah, untuk mengutarakan angan-angan kosong di masa sekarang ini, kita gunakan Second Conditional atau Unreal Present. Uniknya, pada klausa pengandaian 'IF', kamu wajib memakai Past Subjunctive di mana To Be yang digunakan SELALU were untuk semua subjek, iya, bahkan untuk I dan He/She/It. Setelah berandai-andai dengan 'IF', sempurnakan mimpimu di klausa utama menggunakan would, could, atau might ditambah V1.",
        "formula": "If + Past Subjunctive (V2 / were), + WOULD / COULD / MIGHT + Bare Infinitive (V1)",
        "examples": [
          {
            "sentence": "If the global community were more unified, international climate treaties would be enforceable.",
            "translation": "Jika komunitas global lebih bersatu (faktanya saat ini tidak), perjanjian iklim internasional akan dapat ditegakkan.",
            "note": "If community were... (Past Subjunctive)."
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Third Conditional & Mixed Conditionals: Evaluasi Masa Lalu & Silang Waktu",
        "explanation": "Terkadang kita suka menyesali kejadian di masa lalu yang mustahil untuk diulang kembali. Untuk momen seperti ini, Third Conditional hadir dengan rumusnya yang kuat: If ditambah had V3, lalu diakhiri dengan would have V3. Tapi tunggu dulu, bagaimana jika kesalahan masa lalumu malah berimbas pada nasibmu hari ini? Di situlah Mixed Conditionals bersinar, memadukan sebab di masa lalu yang tak tertolong dengan akibat nyata yang sedang kamu rasakan detik ini.",
        "formula": "Third: If + HAD + V3, + WOULD HAVE + V3 | Mixed: If + HAD + V3, + WOULD + V1 (Today)",
        "examples": [
          {
            "sentence": "If the central bank had intervened earlier, the currency collapse would have been mitigated.",
            "translation": "Jika bank sentral telah melakukan intervensi lebih awal, kejatuhan mata uang akan dapat diredam.",
            "note": "Third Conditional murni (sebab masa lalu -> akibat masa lalu)."
          },
          {
            "sentence": "If the ministry had preserved the mangroves, coastal villages would be safe from flooding today.",
            "translation": "Jika kementerian telah melestarikan hutan bakau, desa-desa pesisir akan aman dari banjir hari ini.",
            "note": "Mixed Conditional (sebab lampau -> akibat saat ini)."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Inversi Kondisional Formal (Tanpa \"IF\")",
        "explanation": "Ingin tulisan esaimu terlihat seketika seperti karya profesor? Trik rahasianya adalah Conditional Inversion, di mana kita membuang kata IF yang membosankan dan menarik auxiliary ke depan kalimat. Untuk tipe pertama, gunakan 'Should you require...'; untuk tipe kedua yang lebih hipotetis, pakai 'Were the government to...'; dan untuk penyesalan masa lalu di tipe ketiga, ubah menjadi 'Had the committee approved...'. Langkah kecil ini akan memberikan sentuhan elegan dan otoritatif pada setiap argumen akademismu.",
        "formula": "First: Should + Subj + V1 | Second: Were + Subj + to V1 / were + Subj | Third: Had + Subj + V3",
        "examples": [
          {
            "sentence": "Had the clinical trials been conducted over a longer duration, the side effects would have been identified.",
            "translation": "Seandainya uji klinis telah dilakukan dalam durasi yang lebih lama, efek samping tersebut pasti sudah teridentifikasi.",
            "note": "Had the trials been... = Inversi Third Conditional tanpa IF."
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "Menghilangkan Comma Splice, Run-on, dan Sentence Fragment merupakan fokus utama pada kriteria Grammatical Range and Accuracy di IELTS Writing Task 1 dan Task 2.",
      "toeflApplication": "TOEFL iBT 2026 (Write an Email dan Academic Discussion, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) menilai ketepatan penyambungan dua klausa lengkap dan pengendalian tanda baca.",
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
        "ruleReference": "Modul 37: Comma Splice and Conjunctive Adverb Mechanics",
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
        "ruleReference": "Modul 37: Dangling Modifier Correction",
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
        "ruleReference": "Modul 37: Comma Splice Correction with Semicolon",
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
        "ruleReference": "Modul 37: Dependent Clause Fragment",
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
        "ruleReference": "Modul 37: Comma Splice Correction Methods",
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
    "moduleNumber": 38,
    "title": "Dependent Prepositions & Fixed Prepositional Collocations",
    "subtitle": "Pasangan preposisi tetap pada Verbs & Adjectives penentu skor internasional",
    "levelBadge": "Fase 4 (B2) · Modul 38",
    "estimatedMinutes": 25,
    "prerequisite": "Modul 37 (Sentence Errors Elimination: Fragments, Run-ons, dan Comma Splices)",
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
    "mentalModelIntro": "Bayangkan mahakarya arsitektur megah: sekompleks apa pun ornamen ruangannya, seluruh bangunan selalu bertumpu pada rangka beton utama yang teratur dan simetris. Dalam sintaksis bahasa Inggris, jutaan kalimat sejatinya hanyalah variasi dari 5 Pola Dasar Rangka Kalimat (SV, SVO, SVC, SVOO, SVOC).\n\nDi modul ini, kita akan membedah anatomi kalimat dari subjek hingga pelengkap. Kamu akan memahami fungsi Subject Complement setelah Linking Verbs, menguasai pola elit penobatan status pada Object Complement (SVOC), serta membentengi tulisanmu dari Sentence Fragments dan Comma Splices.",
    "coreConceptSummary": "Seluruh kalimat bahasa Inggris bertumpu pada 5 Pola Utama: SV (intransitif mandiri), SVO (transitif berobjek tunggal), SVC (kopulatif berpelengkap subjek), SVOO (ditransitif dua objek), dan SVOC (kompleks transitif berpelengkap objek).\n\nPada pola SVC, Linking Verb menghubungkan subjek dengan Subject Complement yang berupa kata sifat atau kata benda (\"seems effective\", bukan \"effectively ❌\"). Pada pola SVOC, verba penilai/penunjuk (appoint, deem, consider) menyematkan Object Complement untuk meresmikan status objek penderita (\"deemed the methodology groundbreaking\"). Hindari Sentence Fragments (kalimat buntung tanpa verba finitis) dan Comma Splices.",
    "sections": [
      {
        "stepNumber": "01",
        "title": "5 Pola Dasar Konstituen Kalimat Bahasa Inggris",
        "explanation": "Kerumitan sebuah kalimat dalam bahasa Inggris sebenarnya hanyalah ilusi semata. Sebanyak apa pun kata yang ada, setiap kalimat secara fundamental bisa dibedah dan dikembalikan ke salah satu dari lima cetakan dasar. Ada kalimat S-V yang selesai begitu saja tanpa objek, S-V-O yang standar menembak satu target, hingga pola S-V-C yang sifatnya menjelaskan kondisi subjek. Lalu ada S-V-O-O yang melibatkan penerima dan barang yang diberi, serta S-V-O-C yang memberikan embel-embel status baru bagi sang objek penderita.",
        "formula": "SV | SVO | SVC | SVOO | SVOC",
        "examples": [
          {
            "sentence": "The empirical evidence remains conclusive across diverse demographic cohorts.",
            "translation": "Bukti empiris tersebut tetap konklusif di berbagai kelompok demografis.",
            "note": "Pola SVC: The empirical evidence (S) + remains (V Kopula) + conclusive (Subject Complement)."
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Subject Complement (Pelengkap Subjek) setelah Linking Verbs",
        "explanation": "Ketika kamu menggunakan Linking Verbs (seperti be, seem, atau become), kata kerja tersebut tidak menghasilkan tindakan melainkan sekadar jembatan ke Subject Complement. Pelengkap ini bertugas untuk mendefinisikan ulang identitas subjek, atau mendeskripsikan sifat dan karakteristiknya. Karena ia melekat kuat untuk menyifati sang subjek (yang berupa benda), maka pelengkap ini SELALU hadir dalam wujud kata sifat (Adjectiva) atau frasa benda, dan sama sekali BUKAN kata keterangan cara (Adverbia).",
        "formula": "Subject + Linking Verb + SUBJECT COMPLEMENT [Adjective / Noun]",
        "examples": [
          {
            "sentence": "The proposed environmental policy seems effective.",
            "translation": "Kebijakan lingkungan yang diusulkan tersebut tampak efektif.",
            "note": "seems + effective (Adjektiva, BUKAN effectively)."
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Object Complement pada Pola SVOC",
        "explanation": "Pada pola yang agak elit yaitu S-V-O-C, sang kata kerja tidak puas hanya dengan mengenai objek penderita secara langsung. Kata kerja seperti elect, make, atau consider juga menyeret Object Complement untuk meresmikan status baru atau memvalidasi keadaan si objek tersebut. Bayangkan kalimat 'The committee appointed Dr. Aris chair'; kata chair di sana adalah gelar baru yang melekat pada Dr. Aris berkat aksi penunjukan itu. Pola ini sangat ampuh dipakai untuk menyatakan keputusan resmi atau pemberian penilaian.",
        "formula": "Subject + Verb + Direct Object + OBJECT COMPLEMENT [Noun / Adjective]",
        "examples": [
          {
            "sentence": "The editorial board deemed the research methodology groundbreaking.",
            "translation": "Dewan editorial menganggap metodologi penelitian tersebut revolusioner.",
            "note": "deemed + the methodology (DO) + groundbreaking (Object Complement)."
          },
          {
            "sentence": "The international consortium elected Dr. Vance president.",
            "translation": "Konsorsium internasional memilih Dr. Vance sebagai presiden.",
            "note": "elected + Dr. Vance (DO) + president (Object Complement)."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Pencegahan Sentence Fragments & Comma Splices",
        "explanation": "Pernahkah kamu menemui sekumpulan kata yang panjangnya menyerupai kalimat namun maknanya malah buntu? Itulah yang disebut Sentence Fragment, sebuah potongan cacat yang kehilangan roh utamanya berupa Subjek utuh atau Finite Verb yang mandiri. Sebaliknya, ketika kamu merekatkan ide-ide mandiri itu hanya dengan setitik koma, kamu telah terjerumus ke dalam kesalahan Comma Splice. Pastikan setiap gagasanmu berdiri tegak sebagai satu Independent Clause dengan kerangka Subjek dan Verba finitis yang utuh.",
        "formula": "Klausa Independen Wajib: [SUBJECT] + [FINITE VERB] (+ Objek/Komplemen jika diperlukan)",
        "examples": [
          {
            "sentence": "Because the telemetry data was corrupt, the team aborted the launch.",
            "translation": "Karena data telemetri rusak, tim membatalkan peluncuran.",
            "note": "Klausa subordinatif digabung dengan induk kalimat utuh."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Because the preliminary survey was inconclusive. The team conducted further trials.",
          "correctSentence": "Because the preliminary survey was inconclusive, the team conducted further trials.",
          "linguisticReason": "Klausa diawali \"Because\" adalah klausa dependen (Sentence Fragment) yang tidak boleh berdiri sendiri dengan tanda titik."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Ketepatan kolokasi preposisi terikat (adhere to, depend on, capable of) dan penghindaran preposisi berlebih setelah kata kerja transitif dinilai pada kriteria Lexical Resource dan Grammatical Range and Accuracy di IELTS Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Write an Email, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) secara rutin menguji dependent prepositions pada kata kerja dan kata sifat akademik.",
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
        "ruleReference": "Modul 38: Pseudo-Preposition Intrusion on Transitive Verbs",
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
        "ruleReference": "Modul 38: Adjective-Preposition Collocation Pairs",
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
        "ruleReference": "Modul 38: Dependent Prepositions (Adhere to)",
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
        "ruleReference": "Modul 38: Dependent Preposition - Adjective + With",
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
        "ruleReference": "Modul 38: Multiple Dependent Preposition Collocations",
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
    "id": "modul-29-passive-voice",
    "stageNumber": 4,
    "stageName": "Fase 4: Upper-Intermediate (CEFR B2)",
    "categoryKey": "Sentence Architecture",
    "moduleNumber": 39,
    "title": "Passive Voice Transformation & Stative Passive Structures",
    "subtitle": "Objektivitas penulisan ilmiah, agen tersembunyi, dan impersonal passive",
    "levelBadge": "Fase 4 (B2) · Modul 39",
    "estimatedMinutes": 30,
    "prerequisite": "Modul 38 (Dependent Prepositions & Fixed Prepositional Collocations)",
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
    "mentalModelIntro": "Bayangkan menatap ratusan buku di rak: jika kamu berkata \"tolong ambilkan buku yang bersampul biru\", keterangan itu mengunci identitas buku secara spesifik. Dalam bahasa Inggris, Relative Clauses dirancang cerdas untuk memperkaya detail kata benda tanpa memecahnya menjadi kalimat pendek yang melelahkan.\n\nDi modul ini, kamu akan membedakan informasi pembatas esensial (Defining) dari keterangan tambahan berapit koma (Non-Defining), memilih whom untuk objek dan whose untuk kepemilikan, menaikkan wibawa lewat Pied-Piping, serta memanfaatkan Contact Clauses dengan menanggalkan kata ganti objek.",
    "coreConceptSummary": "Defining Relative Clauses memberikan informasi esensial penentu identitas subjek dan hindari dipisahkan oleh tanda koma (\"The participants who followed the diet improved\"). Non-Defining Relative Clauses memberikan keterangan ekstra pada entitas yang sudah jelas, wajib diapit sepasang koma, dan DILARANG menggunakan kata ganti that (\"Oxford University, which was founded centuries ago, remains prestigious\").\n\nGunakan whom untuk objek sasaran manusia dan whose untuk kepemilikan. Terapkan Pied-Piping dengan menarik preposisi ke depan kata ganti relatif untuk register formal tingkat tinggi (\"the framework in which we operate\"). Manfaatkan Contact Clauses dengan menanggalkan kata ganti relatif yang bertindak sebagai objek demi kelancaran membaca (\"the methodology [that] the team utilized\").",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Defining Relative Clauses: Pembatas Identitas Esensial",
        "explanation": "Pernahkah kamu menunjuk seseorang di keramaian dan harus mendeskripsikannya agar temanmu tidak salah orang? Itulah peran Defining Relative Clause, yang memberikan informasi sangat esensial dan tak terpisahkan dari benda atau orang yang dibicarakan. Kalau kamu nekat menghapus klausa ini, makna kalimatmu akan langsung buyar dan menjadi rancu. Karena informasinya sangat vital, kamu dilarang keras memisahkannya dengan tanda koma!",
        "formula": "Head Noun + [who / which / that + Clause] (TANPA TANDA KOMA)",
        "examples": [
          {
            "sentence": "The participants who adhered strictly to the dietary protocol exhibited significant biometric improvement.",
            "translation": "Para peserta yang mematuhi protokol diet secara ketat menunjukkan perbaikan biometrik yang signifikan.",
            "note": "Defining: Hanya peserta yang mematuhi diet yang mengalami perbaikan (tanpa koma)."
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Non-Defining Relative Clauses: Keterangan Ekstra Berapit Koma",
        "explanation": "Apabila identitas benda atau orang yang dibicarakan sudah jelas sejak awal, misalnya nama kota atau lembaga tertentu, gunakan Non-Defining Relative Clause untuk menambahkan keterangan pelengkap yang sifatnya tidak membatasi. Karena merupakan informasi tambahan, klausa ini selalu diapit sepasang tanda koma dan tidak menggunakan kata ganti 'that', melainkan 'who' atau 'which'.",
        "formula": "Head Noun, + [who / which + Clause], + Main Predicate (tanpa 'that')",
        "examples": [
          {
            "sentence": "Oxford University, which was founded in the eleventh century, is renowned for academic rigor.",
            "translation": "Universitas Oxford, yang didirikan pada abad ke-sebelas, terkenal akan keunggulan akademisnya.",
            "note": "which was founded... diapit koma (BUKAN that was founded)."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Professor Aris, that teaches bioethics, published a new paper.",
          "correctSentence": "Professor Aris, who teaches bioethics, published a new paper.",
          "linguisticReason": "Pada klausa non-defining berapit koma, kata ganti \"that\" tidak pernah boleh digunakan; gunakan \"who\" untuk manusia."
        }
      },
      {
        "stepNumber": "03",
        "title": "Kasus Pronominal Relatif: WHOM, WHOSE, dan Preposisi di Depan (Pied-Piping)",
        "explanation": "Coba perhatikan cara orang berpendidikan menyusun kalimatnya; mereka selalu jeli membedakan peran kata ganti. Kalau kata gantinya menjadi sasaran objek, gunakan si elegan WHOM, sementara untuk urusan kepemilikan, pakailah WHOSE. Agar tulisan akademikmu makin menyala, cobalah trik Pied-Piping, yaitu menarik preposisi dari akhir kalimat langsung ke depan kata ganti relatif, sehingga menghasilkan frasa anggun seperti 'in which' atau 'to whom'.",
        "formula": "Formal Pied-Piping: Preposition + WHOM / WHICH + Subject + Verb",
        "examples": [
          {
            "sentence": "The theoretical framework in which the researchers operated required substantial revision.",
            "translation": "Kerangka teoretis di mana para peneliti beroperasi membutuhkan revisi substansial.",
            "note": "in which (sangat formal) alih-alih which the researchers operated in."
          },
          {
            "sentence": "The patient whose clinical telemetry was abnormal was admitted immediately.",
            "translation": "Pasien yang telemetri klinisnya abnormal segera dirawat.",
            "note": "whose = kepemilikan telemetri."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Contact Clauses (Penanggalan Pronoun Relatif Objek)",
        "explanation": "Kadang, kesederhanaan adalah kunci agar kalimatmu mengalir selembut sutra saat dibaca. Saat Relative Pronoun kebetulan hanya bertugas sebagai OBJEK di dalam sebuah Defining Relative Clause, kamu punya hak istimewa untuk menghapusnya sama sekali! Fenomena hilangnya kata ganti ini dikenal sebagai Contact Clause. Dengan membuang kata yang tak perlu, ritme membacamu akan terasa jauh lebih natural dan gesit.",
        "formula": "Noun + [Subject + Verb] (Relative pronoun dihilangkan)",
        "examples": [
          {
            "sentence": "The methodology [that] the scientists utilized proved remarkably cost-effective.",
            "translation": "Metodologi yang dimanfaatkan para ilmuwan tersebut terbukti sangat hemat biaya.",
            "note": "that dapat dihilangkan secara elegan: The methodology the scientists utilized..."
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penggunaan Passive Voice yang tepat sangat membantu menjelaskan tahapan proses dan hasil secara objektif pada kriteria Task Achievement dan Grammatical Range and Accuracy di IELTS Academic Writing Task 1 dan Task 2.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Academic Discussion, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) menguji bentuk lengkap 'To Be + V3' dan larangan memasifkan kata kerja intransitif.",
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
        "ruleReference": "Modul 39: Non-Passivizable Intransitive Verbs",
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
        "ruleReference": "Modul 39: Impersonal Reporting Passive in Academic Writing",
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
        "ruleReference": "Modul 39: Passive Voice Construction",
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
        "ruleReference": "Modul 39: Passive Voice Simple Past - Agent Suppression",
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
        "ruleReference": "Modul 39: Stative Passive vs Dynamic Passive",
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
    "id": "modul-b1-reported-speech",
    "stageNumber": 4,
    "stageName": "Fase 4: Upper-Intermediate (CEFR B2)",
    "categoryKey": "Complex Structures",
    "moduleNumber": 40,
    "title": "Reported Speech: Backshift Tenses, Reporting Verbs & Indirect Questions",
    "subtitle": "Mengubah ujaran langsung menjadi laporan tidak langsung secara akurat, variasi reporting verbs akademik, serta pelaporan pertanyaan dan perintah",
    "levelBadge": "Fase 4 (B2) · Modul 40",
    "estimatedMinutes": 24,
    "prerequisite": "Modul 39 (Passive Voice Transformation & Stative Passive Structures)",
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
    "mentalModelIntro": "Dalam dunia akademik, berita, maupun rapat profesional, kita sangat jarang mengutip ucapan orang lain kata demi kata dengan tanda petik; jauh lebih sering kita melaporkan kembali inti pernyataan, hasil wawancara, atau temuan peneliti sebelumnya. Di sinilah Reported Speech (Indirect Speech) memegang peran kunci.\n\nBagi penutur Indonesia, perubahan tense mundur satu langkah (tense backshift) dan perubahan urutan kata pada pertanyaan tidak langsung sering memicu kekeliruan. Modul ini membekali Anda dengan peta backshift yang logis, kapan backshift tidak perlu dilakukan (fakta umum/reporting verb present), cara melaporkan pertanyaan tanpa membalik subjek-predikat, serta ragam reporting verbs akademik pengganti 'said' yang mendongkrak kualitas tulisan B2-C1.",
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
        "title": "Mekanisme Tense Backshift & Penyesuaian Sudut Pandang",
        "explanation": "Saat kita melaporkan ucapan yang terjadi sebelumnya memakai kata kerja lampau ('said, told, mentioned'), seluruh referensi waktu bergeser ke sudut pandang masa lalu. Present Simple bergeser ke Past Simple, Present Perfect dan Past Simple bergeser ke Past Perfect, dan modal will/can/may bergeser ke would/could/might.",
        "formula": "V1 -> V2 | am/is/are + V-ing -> was/were + V-ing | V2 / have+V3 -> had+V3 | will/can -> would/could",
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
        "stepNumber": "02",
        "title": "Melaporkan Pertanyaan (Reported Questions) Tanpa Inversi",
        "explanation": "Bagian yang paling sering memicu kesalahan di level B1-B2 adalah melaporkan kalimat tanya. Karena kalimat pelaporan pada dasarnya adalah kalimat berita (diakhiri titik, bukan tanda tanya), urutan kata harus dikembalikan menjadi Subject + Verb dan kata bantu do/does/did dihapus.",
        "formula": "Yes/No: asked + if/whether + S + V | WH: asked + WH-word + S + V",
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
          }
        ],
        "commonPitfall": "Mempertahankan inversi pertanyaan ('He asked me what was my name' atau 'She asked did I finish')."
      },
      {
        "stepNumber": "03",
        "title": "Melaporkan Perintah, Permintaan & Saran (Reporting Patterns)",
        "explanation": "Tidak semua reporting verb memakai pola 'that + klausa'. Perintah dan nasihat umumnya memakai pola 'verb + object + to-infinitive', sementara saran seperti 'suggest' dan 'recommend' memakai Gerund atau klausa 'that'.",
        "formula": "tell/ask/advise/warn + Object + (not) to + V1 | suggest/recommend + V-ing / that + S + (should) + V1",
        "examples": [
          {
            "sentence": "The proctor reminded candidates not to open the booklet early.",
            "translation": "Pengawas mengingatkan peserta agar tidak membuka buku soal lebih awal.",
            "note": "Bentuk negatif perintah tidak langsung menempatkan 'not' tepat sebelum 'to' ('not to open')."
          },
          {
            "sentence": "The reviewer recommended expanding the literature section.",
            "translation": "Penelaah merekomendasikan untuk memperluas bagian tinjauan pustaka.",
            "note": "Hindari menulis 'recommended me to expand'; gunakan 'recommended expanding' atau 'recommended that I expand'."
          }
        ],
        "commonPitfall": "Menaruh 'to not' alih-alih 'not to', atau memaksa pola 'suggest + person + to-V1'."
      },
      {
        "stepNumber": "04",
        "title": "Reporting Verbs Akademik & Pengecualian Backshift",
        "explanation": "Dalam sintesis bacaan TOEFL dan esai IELTS, melaporkan pandangan pakar dengan 'states, argues, contends, demonstrates, acknowledges' jauh lebih kuat daripada mengulang 'says' terus-menerus. Bila memakai reporting verb Present atau melaporkan hukum alam/fakta yang masih berlaku, tense tidak perlu dimundurkan.",
        "formula": "Author + argues/demonstrates/contends + that + Present/Present Perfect Clause",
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
        "ruleReference": "Modul 40: Say vs Tell",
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
        "ruleReference": "Modul 40: Reported Questions",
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
        "ruleReference": "Modul 40: Melaporkan Perintah & Nasihat",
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
        "ruleReference": "Modul 40: Yes/No Reported Questions",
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
        "ruleReference": "Modul 40: Reporting Verbs Akademik",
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
        "ruleReference": "Modul 40: Tense Backshift",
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
    "id": "modul-31-conjunctions-transitions",
    "stageNumber": 4,
    "stageName": "Fase 4: Upper-Intermediate (CEFR B2)",
    "categoryKey": "Complex Structures",
    "moduleNumber": 41,
    "title": "Coordinating Conjunctions (FANBOYS), Subordinasi, dan Transisi Antar-Kalimat",
    "subtitle": "Membangun jembatan logika antar gagasan tanpa kompromi tanda baca",
    "levelBadge": "Fase 4 (B2) · Modul 41",
    "estimatedMinutes": 25,
    "prerequisite": "Modul 40 (Reported Speech: Backshift Tenses, Reporting Verbs & Indirect Questions)",
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat berkesinambungan dalam satu paragraf mini memakai konjungsi kontras ('Although' vs 'Despite'), transisi titik koma ('; nevertheless,'), dan rujukan pronoun/substitusi kohesif ('this trend', 'it', atau 'do so').",
      "exampleStarter": "Despite rising fuel prices, commuter numbers stayed steady last quarter. Many residents prefer public rail; nevertheless, feeder bus routes still need better schedules. If the city expands those routes, more drivers will choose to do so as well.",
      "rubricChecks": [
        "'Despite / In spite of' diikuti frasa benda atau V-ing (bukan klausa S+V), sedangkan 'Although / Whereas' diikuti klausa lengkap tanpa 'but'.",
        "Transisi antar-klausa seperti 'however', 'moreover', dan 'nevertheless' memakai titik koma (;) atau titik (.).",
        "Setiap kata ganti rujukan (it, they, this, those) atau substitusi (do so, one) merujuk secara jelas dan tunggal ke gagasan sebelumnya."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Bayangkan menyeberangi sungai berbatu yang deras: jika batu pijakan berikutnya diletakkan terlalu jauh atau melompat tanpa arah, kamu pasti akan terpeleset. Paragraf akademik yang kohesif bekerja persis seperti susunan batu pijakan tersebut: setiap kalimat baru harus berpijak kokoh pada informasi yang sudah dikenal sebelum memperkenalkan gagasan baru.\n\nDi modul ini, kamu akan mempelajari aliran Theme-Rheme (prinsip Given-to-New), merajut jaring sinonim dan parafrasa lewat Lexical Chains, merotasi menu pembuka kalimat (Sentence Openers), serta memahat jembatan transisi tematik antarseksi secara organik.",
    "coreConceptSummary": "Prinsip Theme-Rheme (Given-to-New) mengatur agar kalimat selalu dibuka dengan Theme (informasi yang sudah dikenal pembaca) dan ditutup dengan Rheme (informasi baru yang segar), yang kemudian diangkat menjadi Theme pembuka pada kalimat berikutnya.\n\nKohesi leksikal diperkuat melalui Lexical Chains (variasi sinonim akademik, hipernim konseptual, dan parafrasa pronominal). Pecah kemonotonan teks dengan merotasi Sentence Openers (membuka kalimat dengan frasa preposisi, partisipel, atau klausa subordinatif). Bangun jembatan antar-paragraf dengan menyematkan rangkuman konseptual dari paragraf sebelumnya alih-alih sekadar menempelkan kata transisi mekanis.",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Teori Theme and Rheme: Prinsip Given-to-New Information",
        "explanation": "Bayangkan setiap kalimatmu adalah sebuah kereta api yang sedang melaju. Gerbong depan adalah Theme, titik tolak berisi informasi lama yang sudah akrab dengan pembaca. Sebaliknya, muatan kejutan di gerbong belakang adalah Rheme, yakni informasi baru yang segar! Rahasia paragraf yang mengalir semulus sutra adalah keahlianmu merangkaikan keduanya: tangkap Rheme dari kalimat pertama, dan jadikan ia sebagai Theme yang akrab untuk membuka kalimat berikutnya.",
        "formula": "Kalimat 1: [Theme A] -> [Rheme B] ====> Kalimat 2: [Theme B / Rujukan] -> [Rheme C]",
        "examples": [
          {
            "sentence": "Urban expansion generates substantial air pollution (Rheme B). This environmental degradation (Theme B) severely undermines public health (Rheme C).",
            "translation": "Ekspansi perkotaan menghasilkan polusi udara substansial. Degradasi lingkungan ini sangat merusak kesehatan masyarakat.",
            "note": "Alur Given-to-New sempurna."
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Rantai Leksikal (Lexical Chains) & Variasi Sinonim",
        "explanation": "Membaca esai yang mengulang-ulang kata yang sama itu ibarat mendengar kaset rusak, sangat membosankan! Penulis yang cerdas menciptakan ikatan kohesi yang kuat lewat apa yang disebut Lexical Chains. Alih-alih sekadar mengulang kata, mereka cerdik menggunakan sinonim yang pas, hipernim yang cakupannya lebih luas, atau melakukan parafrasa secara luwes. Hasilnya, paragrafmu bukan sekadar kumpulan kalimat, melainkan jaring laba-laba ide yang terjalin estetik.",
        "formula": "Term Spesifik -> Hypernym / Sinonim Akademik -> Pronominal Reference",
        "examples": [
          {
            "sentence": "The novel vaccine underwent trials. This pharmacological intervention demonstrated efficacy. It was subsequently approved.",
            "translation": "Vaksin baru tersebut menjalani uji coba. Intervensi farmakologis ini menunjukkan kemanjuran. Hal itu kemudian disetujui.",
            "note": "Rantai: vaccine -> pharmacological intervention -> It."
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Variasi Struktur Awal Kalimat (Sentence Openers)",
        "explanation": "Coba periksa esaimu; apakah semua kalimatnya terus-menerus dibuka dengan Subjek lalu Kata Kerja? Kalau ya, tulisanmu sedang terkena sindrom monoton! Penulis mahir tahu betul cara memecah kebosanan ini dengan merotasi menu pembuka kalimat. Mulailah sesekali dengan Frasa Preposisional yang cantik, ayunkan dengan Frasa Partisipel yang dinamis, atau pancing rasa penasaran lewat Klausa Subordinatif agar pembaca tak pernah bisa menebak ritmemu.",
        "formula": "Variasi Pembuka: Prepositional Phrase, / Participial Phrase, / Dependent Clause, / Stance Adverb,",
        "examples": [
          {
            "sentence": "Despite initial budgetary constraints, the engineering team completed the prototype.",
            "translation": "Meskipun ada kendala anggaran awal, tim teknik menyelesaikan prototipe tersebut.",
            "note": "Diawali frasa preposisional konsesif."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Transisi Antar-Paragraf yang Halus & Tematik",
        "explanation": "Merangkai paragraf itu butuh seni tinggi, bukan sekadar menempelkan kata-kata transisi mekanis yang kaku seperti Secondly atau Moreover. Jembatan penghubung yang sejati justru tercipta saat kamu berhasil menyelipkan gema ide dari paragraf lama ke dalam kalimat topik paragraf baru. Dengan merangkum esensi masa lalu untuk memperkenalkan gagasan baru, transisi tulisanmu akan terasa sangat organik dan membimbing logika pembaca tanpa paksaan.",
        "formula": "Topic Sentence: [Rangkuman Singkat Paragraf Lalu] + [Fokus Utama Paragraf Baru]",
        "examples": [
          {
            "sentence": "Beyond these economic considerations, the social ramifications of automation must also be evaluated.",
            "translation": "Di luar pertimbangan ekonomi ini (merangkum P1), dampak sosial dari otomatisasi juga harus dievaluasi (fokus P2).",
            "note": "Transisi konseptual tingkat tinggi."
          }
        ]
      },
      {
        "stepNumber": "05",
        "title": "Kohesi Paragraf: Rujukan Pronoun (it, they, this, these) & Substitusi (do so, one)",
        "explanation": "Selain konjungsi dan kata transisi, alur paragraf tingkat B2-C1 bergantung pada kejelasan rujukan kata ganti (pronoun referencing) dan substitusi kata kerja/benda. Pastikan setiap 'it', 'they', 'this', dan 'these' merujuk pada satu acuan yang jelas dan cocok jumlahnya. Untuk menghindari pengulangan frasa kata kerja yang sama, gunakan substitusi formal 'do so' atau 'one/ones'.",
        "formula": "Acuan Jelas (Tunggal/Jamak) -> it/they | this/these + Ringkasan Nomina | Substitusi: do so / one(s)",
        "examples": [
          {
            "sentence": "When an applicant submits an incomplete form, the admissions office returns it immediately.",
            "translation": "Ketika seorang pelamar mengirimkan formulir yang tidak lengkap, kantor penerimaan langsung mengembalikannya.",
            "note": "'it' merujuk secara tunggal dan tidak ambigu ke 'an incomplete form'."
          },
          {
            "sentence": "Public transit adoption grew sharply last year. This trend encouraged cities to expand electric bus fleets.",
            "translation": "Penggunaan transportasi umum tumbuh tajam tahun lalu. Tren ini mendorong kota-kota memperluas armada bus listrik.",
            "note": "'This + kata benda ringkasan (trend)' jauh lebih jelas daripada menulis 'This' sendirian secara kabur."
          },
          {
            "sentence": "The committee asked all departments to publish annual audits, and most agreed to do so.",
            "translation": "Komite meminta seluruh departemen menerbitkan audit tahunan, dan sebagian besar setuju melakukannya.",
            "note": "'do so' menggantikan 'publish annual audits' secara ringkas dan formal."
          }
        ],
        "commonPitfall": "Menggunakan 'this' atau 'they' secara samar tanpa acuan jelas (mis. 'They say that sugar is unhealthy'), padahal penulisan formal menuntut sumber eksplisit ('Health agencies warn that...')."
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penggunaan konjungsi, transisi antar-kalimat, rujukan pronoun yang jernih, dan substitusi ('do so', 'one') secara tidak mekanis dinilai langsung pada kriteria Coherence and Cohesion di IELTS Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Academic Discussion dan Write an Email, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) menguji pembedaan 'despite' vs 'although', tanda baca transisi, dan kesinambungan rujukan antar-kalimat.",
      "scoringImpact": "Membuat paragraf argumentatif mengalir halus tanpa loncatan logika atau rujukan pronoun yang kabur."
    },
    "goldenRules": [
      "Despite dan In spite of diikuti Noun / Gerund (-ing), BUKAN klausa lengkap (Despite it rained ❌ -> Despite the rain ✔).",
      "Although dan Whereas diikuti klausa lengkap (Subjek + Kata Kerja).",
      "Jaga kejelasan rujukan pronoun (it, they, this + nomina ringkasan) dan gunakan substitusi 'do so' untuk menghindari pengulangan klausa."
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
        "ruleReference": "Modul 41: Correlative Conjunction Parallelism",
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
        "ruleReference": "Modul 41: Conjunctive Adverb Punctuation and Flow",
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
        "ruleReference": "Modul 41: Despite vs Although",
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
        "ruleReference": "Modul 41: Conjunctive Adverbs - Contrast (However)",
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
        "ruleReference": "Modul 41: Subordinating Conjunction - Complex Sentence",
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
    "id": "modul-30-conditionals-logic",
    "stageNumber": 5,
    "stageName": "Fase 5: Advanced & Academic Mastery (CEFR C1)",
    "categoryKey": "Complex Structures",
    "moduleNumber": 42,
    "title": "Conditionals Logic: Zero, First, Second, Third, dan Mixed Conditionals",
    "subtitle": "Pengandaian ilmiah, kemungkinan masa depan, hipotesis imajinatif, dan penyesalan lampau",
    "levelBadge": "Fase 5 (C1) · Modul 42",
    "estimatedMinutes": 30,
    "prerequisite": "Modul 41 (Coordinating Conjunctions (FANBOYS), Subordinasi, dan Transisi Antar-Kalimat)",
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat pengandaian C1: satu First Conditional (tanpa 'will' di klausa if), satu Second/Third Conditional, dan satu Mixed Conditional atau inversi kondisional formal ('Had...', 'Were...').",
      "exampleStarter": "If the municipality invests in cycling lanes, commuter safety will improve. If we had checked the forecast earlier, we would not be stuck in traffic now. Were governments to subsidize solar batteries, adoption would accelerate.",
      "rubricChecks": [
        "Pada First Conditional, klausa 'If' memakai Simple Present (bukan 'If it will...').",
        "Pada Third/Mixed Conditional, klausa 'If' memakai Past Perfect ('had + V3', bukan 'would have').",
        "Pada inversi kondisional formal ('Had...', 'Were...'), kata 'if' dihilangkan dan klausa hasil tetap konsisten."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Bayangkan lampu panggung mendadak padam, lalu satu berkas cahaya tajam langsung menembak ke tokoh utama demi memicu efek dramatis. Dalam sintaksis bahasa Inggris tingkat tinggi, Inversion adalah teknik lampu sorot tersebut: dengan membalik urutan subjek dan predikat, kamu memberi sinyal bahwa informasimu memiliki urgensi retoris yang luar biasa.\n\nDi modul ini, kamu akan menguasai inversi adverbial negatif di awal kalimat, merangkai konstruksi megah Not only dan No sooner, membuang kata IF dalam pengandaian formal, hingga mengoperasikan Locative Fronting (Inversi Penuh) dalam esai deskriptif berbobot tinggi.",
    "coreConceptSummary": "Negative Adverbial Inversion terjadi ketika kata keterangan bernuansa pembatas/negatif (Rarely, Seldom, Never before, Under no circumstances) ditarik ke awal kalimat untuk penekanan, mewajibkan format pertanyaan Auxiliary + Subject + Verb (\"Rarely have researchers observed such volatility\").\n\nGaya inversi ini juga menguasai pasangan Not only (\"Not only did the policy cut costs, but it also raised efficiency\") dan No sooner (\"No sooner had they started than it rained\"). Inversi kondisional membuang kata IF (Had / Were / Should). Pada Locative Fronting (Inversi Penuh), frasa penunjuk tempat ditarik ke depan dan seluruh kata kerja utama mendahului subjek tanpa do-support (\"At the center of the debate lies the issue of ethics\").",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Inversi Bersyarat setelah Negative & Limiting Adverbials",
        "explanation": "Bayangkan kamu ingin membuka pidatomu dengan pukulan dramatis yang tak terlupakan. Caranya gampang: tarik kata keterangan bernuansa negatif seperti Rarely, Never before, atau Hardly ke posisi paling depan! Tapi awas, teknik penekanan ini punya efek domino. Begitu kata negatif ini mendarat di depan, pola kalimatmu WAJIB diinversikan layaknya format pertanyaan: letakkan Auxiliary dulu, baru disusul Subject, dan terakhir Main Verb. Ledakan maknanya akan terasa sangat elegan dan bertenaga.",
        "formula": "[Negative Adverbial] + [AUXILIARY VERB] + [SUBJECT] + [MAIN VERB]",
        "examples": [
          {
            "sentence": "Seldom have economic researchers observed such rapid market volatility.",
            "translation": "Jarang sekali para peneliti ekonomi mengamati volatilitas pasar yang secepat itu.",
            "note": "Seldom + have (Aux) + researchers (Subj) + observed (V3)."
          },
          {
            "sentence": "Under no circumstances should the sterile seal be broken.",
            "translation": "Dalam keadaan apa pun segel steril tersebut tidak boleh dirusak.",
            "note": "Under no circumstances + should (Aux) + seal (Subj) + be broken."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Rarely the committee approves proposals without extensive revisions.",
          "correctSentence": "Rarely does the committee approve proposals without extensive revisions.",
          "linguisticReason": "Penempatan \"Rarely\" di awal kalimat mewajibkan inversi auxiliary \"does\" mendahului subjek \"the committee\"."
        }
      },
      {
        "stepNumber": "02",
        "title": "Inversi Konstruksi \"Not only ... but also\" & \"No sooner ... than\"",
        "explanation": "Ada dua tamu VIP di awal kalimat yang suka bikin aturan sendiri: Not only dan No sooner. Begitu Not only tampil di depan panggung, ia langsung memicu inversi pada klausa pertamanya secara heroik. Hal yang sama berlaku untuk No sooner, namun ia secara khusus mewajibkan inversi pada tenses Past Perfect di klausa pertama, dan selalu minta dipasangkan dengan kata than di klausa keduanya.",
        "formula": "Not only + [Aux + Subj + Verb], but + [Subj + also + Verb] | No sooner + HAD + [Subj + V3] + than + [Simple Past Clause]",
        "examples": [
          {
            "sentence": "Not only did the renewable initiative reduce emissions, but it also lowered energy costs.",
            "translation": "Inisiatif terbarukan itu tidak hanya mengurangi emisi, tetapi juga menurunkan biaya energi.",
            "note": "Not only did the initiative reduce... (Inversi)."
          },
          {
            "sentence": "No sooner had the consortium published the study than international media covered the breakthrough.",
            "translation": "Tidak lama setelah konsorsium menerbitkan studi tersebut, media internasional langsung meliput terobosan itu.",
            "note": "No sooner had [consortium] published ... than..."
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Inversi Kondisional Tanpa \"IF\" (Had / Were / Should)",
        "explanation": "Ingin membuat esaimu tidak berbau klise dengan rentetan kata IF yang membosankan? Buang saja kata IF itu, dan mulailah sulap Conditional Inversion! Caranya sangat magis: dorong auxiliary maju ke baris depan sebagai ganti si 'IF'. Kamu bisa pakai pola Had + Subjek untuk penyesalan dramatis, Were + Subjek + to V1 untuk pengandaian elegan, atau Should + Subjek untuk saran formal. Trik ini langsung mendongkrak gaya bahasamu ke level akademisi murni.",
        "formula": "Had + Subj + V3 | Were + Subj + to V1 | Should + Subj + V1",
        "examples": [
          {
            "sentence": "Had the epidemiological data been analyzed earlier, thousands of lives would have been spared.",
            "translation": "Seandainya data epidemiologi telah dianalisis lebih awal, ribuan nyawa akan dapat diselamatkan.",
            "note": "Inversi Third Conditional elegan."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Fronting Lokatif & Adverbial Arah (Full Inversion)",
        "explanation": "Terkadang, menceritakan latar lokasi terlebih dahulu bisa menciptakan suasana visual yang sangat dramatis dalam sebuah narasi. Saat kamu menarik frasa preposisional tempat ke garis depan kalimat, terjadilah keajaiban Full Inversion alias inversi penuh. Di kondisi ini, seluruh Main Verb langsung melompat berani mendahului subjek, tanpa perlu repot memanggil bantuan do-support. Susunan seperti ini akan menyajikan deskripsimu layaknya adegan pembuka film yang megah.",
        "formula": "[Prepositional Phrase of Place/Direction] + [MAIN VERB] + [SUBJECT NOUN]",
        "examples": [
          {
            "sentence": "At the center of the debate lies the issue of genetic modification ethics.",
            "translation": "Di pusat perdebatan tersebut terletak masalah etika modifikasi genetika.",
            "note": "At the center... lies (V) + the issue (S)."
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penggunaan Second, Third, dan Mixed Conditionals yang tepat memperkaya kedalaman analisis sebab-akibat dan skenario kebijakan pada kriteria Grammatical Range and Accuracy di IELTS Writing Task 2 dan Speaking Part 3.",
      "toeflApplication": "TOEFL iBT 2026 (Academic Discussion dan Build a Sentence, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) menguji keselarasan tense klausa pengandaian serta inversi kondisional tanpa 'if'.",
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
        "flawedSentence": "If the government will subsidize renewable energy, adoption rates will skyrocket.",
        "flawLocation": "will subsidize",
        "correctedSentence": "If the government subsidizes renewable energy, adoption rates will skyrocket.",
        "linguisticExplanation": "Dalam Conditional Type 1, klausa syarat (if-clause) menggunakan Simple Present (subsidizes), bukan modal will. Modal will diletakkan pada klausa akibat (main clause).",
        "acceptedVariations": [],
        "errorTag": "VERB-PATTERN",
        "acceptedFixes": [
          "If the government subsidizes renewable energy, adoption rates will skyrocket"
        ]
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
        "flawedSentence": "If the government would invest more in renewable energy, the nation will achieve carbon neutrality.",
        "flawLocation": "would invest / will achieve",
        "correctedSentence": "If the government invested more in renewable energy, the nation would achieve carbon neutrality.",
        "linguisticExplanation": "Second Conditional (Type 2): If-clause menggunakan Simple Past (\"invested\"), Main Clause menggunakan \"would + Base Verb\" (\"would achieve\"). Menempatkan \"would\" di If-clause adalah kesalahan utama.",
        "errorTag": "VERB-PATTERN",
        "acceptedFixes": [
          "If the government invested more in renewable energy, the nation would achieve carbon neutrality"
        ]
      }
    ]
  },
  {
    "id": "modul-32-relative-clauses",
    "stageNumber": 5,
    "stageName": "Fase 5: Advanced & Academic Mastery (CEFR C1)",
    "categoryKey": "Complex Structures",
    "moduleNumber": 43,
    "title": "Relative Clauses: Defining vs Non-Defining, Punctuation, dan Relative Pronoun Omission",
    "subtitle": "Klausa penjelas esensial vs tambahan, aturan koma, dan reduksi pronoun kontak",
    "levelBadge": "Fase 5 (C1) · Modul 43",
    "estimatedMinutes": 30,
    "prerequisite": "Modul 42 (Conditionals Logic: Zero, First, Second, Third, dan Mixed Conditionals)",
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
    "mentalModelIntro": "Bandingkan dua kalimat ini: \"Karena populasi kota bertambah sangat cepat, pemerintah harus membangun jalan\" versus \"Pertumbuhan pesat populasi perkotaan menuntut ekspansi infrastruktur transportasi.\" Kalimat kedua terasa jauh lebih padat, berbobot, dan berwibawa. Seni memadatkan aksi menjadi konsep benda inilah yang disebut Academic Nominalization.\n\nDi modul ini, kamu akan menguasai teknik morfologis mengubah verba ke nomina bernilai akademis tinggi, merampingkan klausa menjadi frasa padat berbobot Academic Word List (AWL), serta menjaga keseimbangan agar tulisan tidak terserang wabah Zombie Nouns yang mematikan kejelasan.",
    "coreConceptSummary": "Academic Nominalization mentransformasikan klausa berbasis aksi kata kerja menjadi frasa nomina konseptual menggunakan sufiks -tion, -ment, -ity, dan -ance, melipatgandakan Lexical Density (Kepadatan Leksikal) untuk mengemas proposisi rumit ke dalam wadah sintaksis yang padat dan efisien.\n\nPola transformasi baku berakar dari Academic Word List (AWL), seperti proliferation, degradation, dan fluctuation. Jaga keseimbangan agar terhindar dari Zombie Nouns, yakni tumpukan kata benda abstrak berlebihan yang mematikan kejelasan kalimat dan menyembunyikan siapa pelaku tindakan sesungguhnya. Pertahankan kata kerja aktif yang kuat saat menegaskan relasi dampak sebab-akibat.",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Mekanisme Morfologis & Sintaksis Nominalisasi",
        "explanation": "Pernahkah kamu merasa kalimatmu terlalu panjang dan bertele-tele? Di sinilah mekanisme Nominalisasi datang menyelamatkanmu layaknya alat pengepres! Ia mampu menyulap satu klausa lengkap yang berhamburan menjadi sebuah Frasa Nomina tunggal yang luar biasa padat. Caranya mudah: ubah saja kata kerjamu menjadi kata benda dengan menambahkan akhiran seperti -tion atau -ment, lalu sulap kata keterangan menjadi kata sifat yang siap menempel mendampingi benda barumu.",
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
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Peningkatan Kepadatan Leksikal (Lexical Density)",
        "explanation": "Dalam dunia akademik, semakin sedikit kata 'receh' yang kamu pakai, semakin tinggi nilai tulisanmu. Konsep ini disebut Kepadatan Leksikal (Lexical Density), di mana kita memperbanyak proporsi kata-kata berbobot seperti nomina dan adjektiva. Melalui sihir nominalisasi, kamu berhasil menyusupkan banyak ide ke dalam satu wadah kalimat yang padat. Hasil akhirnya? Tulisanmu terbebas dari pemborosan kata dan argumenmu tersampaikan dengan utuh.",
        "formula": "Kepadatan Leksikal Tinggi = [Banyak Kata Benda Konseptual per Kalimat]",
        "examples": [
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
        ]
      },
      {
        "stepNumber": "04",
        "title": "Transformasi Latihan: Dari Gaya Percakapan ke Gaya Akademik",
        "explanation": "Untuk mulai mengubah tulisanmu menjadi kelas wahid, kamu hanya perlu mengenali pola transformasi gaya akademik ini. Bayangkan betapa elegan perubahannya saat verba analyze menyusut menjadi analysis, atau saat tindakan evaluate mengkristal menjadi evaluation. Deretan pergeseran ini terus berlanjut seperti fluctuate ke fluctuation atau disclose ke disclosure. Dengan menguasai perubahan wujud ini, kamu memegang kunci emas menuju penulisan akademik yang mumpuni.",
        "formula": "Verb + Suffix -> Academic Noun Concept",
        "examples": [
          {
            "sentence": "Naratif: The currency fluctuated erratically.",
            "translation": "Mata uang berfluktuasi secara tidak menentu.",
            "note": "Verba + Adverbia."
          },
          {
            "sentence": "Akademik: Erratic currency fluctuations destabilized foreign direct investment.",
            "translation": "Fluktuasi mata uang yang tidak menentu mendestabilisasi investasi asing langsung.",
            "note": "Nominalisasi padat."
          }
        ]
      },
      {
        "stepNumber": "05",
        "title": "Relative Pronoun Formal: 'whom' & Preposisi di Depan (to whom, in which, several of whom)",
        "explanation": "Dalam tulisan akademik dan formal C1, ketika kata ganti relatif merujuk kepada ORANG di posisi objek tepat setelah preposisi (seperti to, with, for, by, of), bahasa Inggris baku menggunakan 'whom' (bukan 'who' dan bukan 'that'). Pola kuantitas seperti 'several of whom', 'many of whom', dan 'two of which' sangat berguna untuk menyatukan data orang/benda ke dalam satu kalimat ringkas.",
        "formula": "Preposisi + whom (orang) / which (benda) | Quantifier (several/most/all) + of + whom / which",
        "examples": [
          {
            "sentence": "The delegates, several of whom had traveled from Southeast Asia, endorsed the joint agreement.",
            "translation": "Para delegasi, beberapa di antaranya telah menempuh perjalanan dari Asia Tenggara, mendukung kesepakatan bersama tersebut.",
            "note": "Setelah preposisi 'of' untuk merujuk orang ('The delegates'), wajib memakai 'whom'."
          },
          {
            "sentence": "The panel interviewed the specialist to whom the hospital had referred the complex case.",
            "translation": "Panel tersebut mewawancarai dokter spesialis yang kepadanya rumah sakit merujuk kasus rumit itu.",
            "note": "Preposisi 'to' diletakkan di depan 'whom' (formal) alih-alih menggantung di akhir kalimat."
          },
          {
            "sentence": "The report examined twelve coastal cities, most of which face rising tidal flooding.",
            "translation": "Laporan tersebut menelaah dua belas kota pesisir, sebagian besar di antaranya menghadapi banjir pasang yang meningkat.",
            "note": "Untuk benda/kota ('twelve coastal cities'), setelah 'of' gunakan 'which' (bukan 'them')."
          }
        ],
        "commonPitfall": "Menulis koma + 'several of them' untuk menggabungkan dua kalimat ('The delegates, several of them traveled...'). Gunakan 'several of whom' agar menjadi satu kalimat kompleks yang sah tanpa comma splice."
      }
    ],
    "examBridge": {
      "ieltsApplication": "Ketepatan Defining vs Non-Defining Relative Clauses, koma, pengurangan klausa (reduced relative clauses), serta penggunaan formal 'preposition + whom/which' dinilai pada kriteria Grammatical Range and Accuracy di IELTS Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Academic Discussion, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) secara rutin menguji larangan 'that' setelah koma, 'whose', dan 'preposition + whom/which'.",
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
        "difficulty": "Menengah",
        "question": "The scientist _____ discovered the cure for the rare tropical disease received international recognition.",
        "options": [
          "whom",
          "whose",
          "who",
          "which"
        ],
        "correctAnswer": "who",
        "explanation": "\"Who\" digunakan sebagai relative pronoun untuk anteseden manusia dalam defining relative clause. Klausa ini tidak diberi koma karena bersifat defining, mengidentifikasi ilmuwan mana yang dimaksud.",
        "ruleReference": "Modul 43: Defining Relative Clause with Who",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-m32-3b",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "Choose the sentence where the relative pronoun can be OMITTED (Contact Clause):",
        "options": [
          "The grant that was awarded to the laboratory exceeded expectations.",
          "The researcher whose work inspired the study is from Indonesia.",
          "The paper that the committee reviewed was groundbreaking.",
          "The professor who taught quantum mechanics is retiring next semester."
        ],
        "correctAnswer": "The paper that the committee reviewed was groundbreaking.",
        "explanation": "Relative pronoun dapat dihilangkan hanya jika berfungsi sebagai OBJEK dalam klausa relatif. Dalam \"the paper [that] the committee reviewed\", \"that\" adalah objek dari \"reviewed\".",
        "ruleReference": "Modul 43: Relative Pronoun Omission - Contact Clause",
        "errorTag": "CLAUSE-ORDER"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m32-2",
        "flawedSentence": "The professor which delivered the keynote speech is a prominent economist.",
        "flawLocation": "which delivered",
        "correctedSentence": "The professor who delivered the keynote speech is a prominent economist.",
        "linguisticExplanation": "Untuk merujuk pada manusia (The professor), gunakan relative pronoun who (atau whom/whose), BUKAN which yang khusus untuk benda/hewan.",
        "acceptedVariations": [
          "The professor that delivered the keynote speech is a prominent economist."
        ],
        "errorTag": "CLAUSE-ORDER",
        "acceptedFixes": [
          "The professor that delivered the keynote speech is a prominent economist.",
          "The professor who delivered the keynote speech is a prominent economist"
        ]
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
    "title": "Noun Clauses & Embedded Questions",
    "subtitle": "Klausa yang bertindak sebagai nomina dan susunan kata pernyataan dalam pertanyaan terselip",
    "levelBadge": "Fase 5 (C1) · Modul 44",
    "estimatedMinutes": 25,
    "prerequisite": "Modul 43 (Relative Clauses: Defining vs Non-Defining, Punctuation, dan Relative Pronoun Omission)",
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
    "mentalModelIntro": "Bayangkan seorang orator ulung yang saat menyampaikan poin paling penting tiba-tiba memberi jeda lalu menegaskan: \"Bukan kekurangan teknologi yang menghambat kita, melainkan ketiadaan kemauan politik.\" Efek retoris memukau ini diciptakan melalui Cleft Sentences (Kalimat Belah) untuk memfokuskan sorotan panggung pada satu elemen kunci.\n\nDi modul ini, kamu akan melatih perancangan konstruksi It-Clefts yang menembakkan fokus ke depan, menyusun dinamika resolusi akhir lewat Wh-Clefts, menegaskan hubungan kausalitas dengan Reverse Wh-Clefts, serta menempatkan kalimat belah ini secara strategis di titik-titik krusial esaimu.",
    "coreConceptSummary": "Cleft Sentences membelah satu klausa tunggal menjadi dua bilik untuk memfokuskan sorotan (Focalization) pada elemen kunci. Konstruksi It-Cleft (It was [elemen fokus] that [sisa informasi]) langsung menyorot elemen penting di awal kalimat (\"It was human emissions that accelerated global warming\").\n\nWh-Clefts / Pseudo-Clefts (What we need is [elemen kunci]) mengemas informasi pengantar di awal dan menyajikan resolusi kejutan di akhir kalimat. Reverse Wh-Clefts meletakkan unsur fokus di paling depan untuk menegaskan kausalitas (\"Subprime lending was what triggered the crisis\"). Gunakan struktur belah secara strategis pada kalimat tesis, sanggahan argumen, atau kalimat kesimpulan esai.",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Arsitektur It-Clefts & Mekanisme Pergeseran Fokus",
        "explanation": "Bayangkan kamu punya sebuah lampu sorot di atas panggung kalimatmu. Saat kamu memakai It-Cleft, kamu sengaja membelah sebuah kalimat normal untuk memberikan sorotan pada satu elemen spesifik. Caranya, awali saja dengan ekspletif 'It is' atau 'It was', lalu letakkan bintang utamamu persis di belakangnya. Setelah bintangmu tampil bersinar, tutup dengan manis menggunakan klausa that atau who agar konteks ceritanya tetap utuh dan mendebarkan.",
        "formula": "It + is/was + [UNSUR YANG DISOROT / FOCUS] + that / who + [Sisa Kalimat]",
        "examples": [
          {
            "sentence": "Kalimat Netral: Human greenhouse emissions caused rapid Arctic warming.",
            "translation": "Emisi gas rumah kaca manusia menyebabkan pemanasan Arktik yang cepat.",
            "note": "Netral."
          },
          {
            "sentence": "It-Cleft: It was human greenhouse emissions that caused rapid Arctic warming.",
            "translation": "Emisi gas rumah kaca manusialah yang menyebabkan pemanasan Arktik yang cepat.",
            "note": "Fokus tajam pada faktor penyebab."
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Arsitektur Wh-Clefts (Pseudo-Clefts)",
        "explanation": "Kalau kamu lebih suka menyimpan kejutan di akhir cerita, maka Wh-Cleft (atau Pseudo-Cleft) adalah trik favorit yang wajib kamu coba! Alih-alih langsung blak-blakan, gaya ini mengemas informasi latar belakang ke dalam sebuah bungkusan klausa yang diawali dengan What. Begitu pembaca mulai penasaran menyusuri kalimatmu, berikanlah elemen kunci di posisi akhir, tepat setelah kata is atau was, untuk menciptakan efek retoris yang menawan.",
        "formula": "What + [Subject + Verb] + is/was + [UNSUR FOKUS / SOLUSI]",
        "examples": [
          {
            "sentence": "What the developing nations require is comprehensive technological transfer, not mere financial aid.",
            "translation": "Apa yang dibutuhkan negara-negara berkembang adalah transfer teknologi yang komprehensif, bukan sekadar bantuan keuangan.",
            "note": "Wh-Cleft memberikan dampak retoris yang sangat meyakinkan."
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Reverse Wh-Clefts & Penegasan Kausalitas",
        "explanation": "Suka tampil beda dan langsung menusuk ke inti argumen? Coba mainkan Reverse Wh-Cleft yang membalik semua aturannya! Di sini, kamu langsung menaruh elemen fokusmu di posisi paling depan bagaikan jagoan utama. Baru setelah itu, ikuti dengan rangkaian pendorong 'is/was what...'. Pola tegas ini sangat jitu dan meyakinkan, terutama saat kamu ingin menutup paragraf evaluatif dan menunjuk langsung apa sebenarnya akar penyebab masalahnya.",
        "formula": "[UNSUR FOKUS] + is/was + what + [Subject + Verb]",
        "examples": [
          {
            "sentence": "Unregulated subprime lending was what triggered the global financial crisis of 2008.",
            "translation": "Pemberian pinjaman subprime yang tidak teregulasi adalah apa yang memicu krisis keuangan global tahun 2008.",
            "note": "Reverse Wh-Cleft."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Aplikasi Retorika Cleft Sentences dalam Esai Argumentatif",
        "explanation": "Menulis esai yang berkesan bukan sekadar masalah tata bahasa yang benar, melainkan seni strategi penempatan. Senjata rahasia bernama Cleft Sentences ini jangan dibuang sembarangan! Simpan dan gunakan secara strategis pada Kalimat Tesis, saat membanting argumen lawan, atau saat memahat Kalimat Kesimpulan. Dengan penempatan yang cerdas, tulisanmu akan memancarkan resonansi intelektual yang kuat dan sukses meninggalkan kesan mendalam di benak pembaca.",
        "formula": "Gunakan Cleft untuk membantah miskonsepsi umum: It is not [A], but rather [B] that...",
        "examples": [
          {
            "sentence": "It is not lack of technological capability, but rather political inertia, that impedes the green energy transition.",
            "translation": "Bukanlah kurangnya kemampuan teknologi, melainkan kelembaman politik, yang menghambat transisi energi hijau.",
            "note": "Retorika argumentasi puncak (retorika argumentasi formal C1)."
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penggunaan Noun Clauses ('It is clear that...', 'The report examines how...') memperluas variasi klausa bertingkat pada kriteria Grammatical Range and Accuracy di IELTS Writing dan Speaking.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence dan Write an Email, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) sangat sering menguji urutan Subjek + Kata Kerja pada embedded questions tanpa inversi.",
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
    "id": "modul-c1-causatives-clefts",
    "stageNumber": 5,
    "stageName": "Fase 5: Advanced & Academic Mastery (CEFR C1)",
    "categoryKey": "Exam Readiness",
    "moduleNumber": 45,
    "title": "Causatives, Cleft Sentences & Academic Hedging (C1 Precision)",
    "subtitle": "Menguasai struktur kausatif (have/get something done), kalimat penekanan (It is... that / What... is), dan bahasa kehati-hatian ilmiah",
    "levelBadge": "Fase 5 (C1) · Modul 45",
    "estimatedMinutes": 25,
    "prerequisite": "Modul 44 (Noun Clauses & Embedded Questions)",
    "freeProductionPrompt": {
      "instruction": "Tulis 3 kalimat C1: satu Causative ('have + benda + V3' atau 'get + orang + to V1'), satu Cleft Sentence ('It is... that...' atau 'What... is...'), dan satu klaim akademik dengan Academic Hedging ('tends to', 'appears to', 'suggests that').",
      "exampleStarter": "The hospital had its backup generators inspected before the monsoon season. What most commuters value is predictable travel time. Expanding tree cover tends to lower neighborhood temperatures during dry months.",
      "rubricChecks": [
        "Causative sesuai pola: 'have/make + orang + V1 polos', 'get + orang + to V1', dan 'have/get + benda + V3'.",
        "It-Cleft memakai 'that' (atau 'who' untuk orang), bukan 'what' ('It is poor planning that...', bukan 'what...').",
        "Hedging melunakkan klaim secara proporsional (tends to, suggests, may) alih-alih klaim absolut yang berlebihan."
      ],
      "targetSentenceCount": 3
    },
    "mentalModelIntro": "Pada level C1, keunggulan bahasa Inggris bukan lagi sekadar 'benar secara rumus dasar', melainkan bagaimana Anda mengendalikan fokus informasi, relasi sebab-akibat, dan derajat kepastian klaim. Tiga struktur inilah yang langsung membedakan tulisan B2 yang rapi dari tulisan C1 yang matang: Causatives, Cleft Sentences, dan Academic Hedging.\n\nMelalui Causatives, Anda dapat menyatakan secara presisi kapan suatu tindakan dilakukan sendiri vs didelegasikan kepada pihak lain ('had the data audited'). Melalui Cleft Sentences ('It is structural underfunding that causes...'), Anda memusatkan perhatian pembaca tepat pada argumen kunci. Dan melalui Academic Hedging ('tends to', 'may contribute to', 'appears to indicate'), Anda menghindari klaim absolut yang lemah secara ilmiah.",
    "coreConceptSummary": "Causative aktif memakai pola 'have + agent + V1', 'make + agent + V1', dan 'get + agent + to-V1', sedangkan Causative pasif (menekankan hasil pekerjaan oleh pihak lain) memakai 'have/get + Object + V3' ('We had the manuscript proofread').\n\nCleft Sentences memecah satu klausa menjadi dua bagian untuk menonjolkan unsur tertentu: It-Cleft ('It is X that/who...') dan Wh-Cleft ('What matters most is...'). Sementara itu, Academic Hedging memoderasi klaim melalui modal kehati-hatian (may, might, could), verba tentatif (appear, suggest, tend to), dan kualifier kuantitas (largely, predominantly, in many cases).",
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
      "Mampu menyusun It-Cleft dan Wh-Cleft untuk memberi penekanan retoris yang tepat dalam esai dan presentasi.",
      "Mampu mengganti klaim absolut ('always, proves, all') dengan Academic Hedging yang proporsional.",
      "Mampu mengenali jebakan bentuk kata kerja pada soal Causative di TOEFL Structure dan IELTS Grammar."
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
        "title": "Wh-Cleft (Pseudo-Cleft) untuk Memandu Alur Pembaca",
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
        "title": "Academic Hedging (Kehati-hatian Klaim Ilmiah C1)",
        "explanation": "Salah satu ciri tulisan B1-B2 adalah klaim mutlak yang mudah dipatahkan ('Technology always harms children', 'This proves that...'). Penulisan akademik formal C1 selalu mengukur kekuatan klaim sesuai bukti menggunakan perangkat hedging.",
        "formula": "Modal (may/might/could) | Verb (tend to/appear to/suggest) | Adverb (largely/potentially/predominantly)",
        "examples": [
          {
            "sentence": "Excessive screen exposure tends to disrupt adolescent sleep patterns in many urban cohorts.",
            "translation": "Paparan layar berlebih cenderung mengganggu pola tidur remaja pada banyak kelompok perkotaan.",
            "note": "'Tends to' dan 'in many urban cohorts' membuat argumen realistis dan sulit dibantah secara mentah."
          },
          {
            "sentence": "The preliminary data suggest that targeted subsidies may accelerate rural electrification.",
            "translation": "Data awal mengindikasikan bahwa subsidi tepat sasaran berpotensi mempercepat elektrifikasi pedesaan.",
            "note": "Menggabungkan 'suggest' dan 'may' mencerminkan ketepatan nada ilmiah."
          }
        ],
        "commonPitfall": "Menumpuk terlalu banyak hedging sekaligus dalam satu kalimat ('It might perhaps possibly seem to tend to...') sehingga kalimat kehilangan ketegasan."
      }
    ],
    "examBridge": {
      "ieltsApplication": "Kombinasi Cleft Sentences untuk penekanan argumen dan Academic Hedging yang proporsional mendukung fleksibilitas struktur serta ketajaman posisi pada kriteria Grammatical Range and Accuracy dan Task Response di IELTS Writing Task 2.",
      "toeflApplication": "TOEFL iBT 2026 (Academic Discussion dan Build a Sentence, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) menguji pola Causative ('have + benda + V3' vs 'get + orang + to-V1') dan penyajian klaim akademik yang terukur.",
      "scoringImpact": "Memperkaya kendali penekanan informasi dan kedewasaan nada argumentasi pada level C1."
    },
    "goldenRules": [
      "Bedakan Causative aktif (have/make + orang + V1; get + orang + to-V1) dengan Causative pasif (have/get + benda + V3).",
      "Gunakan 'It is/was... that/who...' (bukan 'what') untuk It-Cleft, dan pastikan ada 'is/was' setelah klausa 'What...' pada Wh-Cleft.",
      "Moderasi klaim akademik dengan 1-2 perangkat hedging (tend to, may, suggest, largely) alih-alih kata mutlak seperti 'always' atau 'all'."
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
        "ruleReference": "Modul 45: Causative Pasif (Have + Thing + V3)",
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
        "ruleReference": "Modul 45: Causative Aktif (Get + Agent + To-V1)",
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
        "ruleReference": "Modul 45: It-Cleft Sentences",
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
        "ruleReference": "Modul 45: Wh-Cleft Sentences",
        "errorTag": "CLAUSE-ORDER"
      },
      {
        "id": "q-mc1c-5",
        "category": "Exam Readiness",
        "difficulty": "Lanjutan",
        "question": "Manakah kalimat berikut yang paling tepat menerapkan Academic Hedging untuk esai IELTS Writing Task 2?",
        "options": [
          "Expanding green corridors proves 100% that climate change stops.",
          "Expanding green corridors tends to mitigate urban heat islands over time.",
          "Expanding green corridors always eliminates heat in every city.",
          "Expanding green corridors maybe possibly might somewhat help."
        ],
        "correctAnswer": "Expanding green corridors tends to mitigate urban heat islands over time.",
        "explanation": "Menggunakan satu perangkat hedging yang tepat ('tends to mitigate... over time') menghasilkan klaim ilmiah yang terukur dan meyakinkan.",
        "ruleReference": "Modul 45: Academic Hedging",
        "errorTag": "WORD-FORM"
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
        "ruleReference": "Modul 45: Causative Make + Agent + V1",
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
    "id": "modul-34-subjunctive-and-inversion",
    "stageNumber": 5,
    "stageName": "Fase 5: Advanced & Academic Mastery (CEFR C1)",
    "categoryKey": "Complex Structures",
    "moduleNumber": 46,
    "title": "Subjunctive Mood & Inversion for Emphasis",
    "subtitle": "Modus mandat formal dan pembalikan subjek-predikat untuk penekanan retorika tingkat tinggi",
    "levelBadge": "Fase 5 (C1) · Modul 46",
    "estimatedMinutes": 30,
    "prerequisite": "Modul 45 (Causatives, Cleft Sentences & Academic Hedging (C1 Precision))",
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
    "mentalModelIntro": "Bayangkan jembatan gantung mahakarya arsitektur: jika kabel penopang di sisi kanan terbuat dari baja kokoh sementara di sisi kiri hanya berupa seutas tali rapuh, jembatan itu pasti akan runtuh. Otak manusia secara alami mendambakan simetri, ritme, dan keteraturan logika yang sama dalam struktur kalimat melalui prinsip Parallelism (Paralelisme Sintaksis).\n\nDi modul ini, kamu akan melatih kepekaan simetri pada pasangan konjungsi korelatif (not only... but also), menyelaraskan bentuk kata dalam serial daftar, memperbaiki kesalahan perbandingan timpang (Faulty Comparison), hingga merangkai pola Trikolon retoris yang megah.",
    "coreConceptSummary": "Parallelism (Paralelisme Sintaksis) menuntut struktur gramatikal yang simetris sempurna: elemen yang digabungkan oleh konjungsi korelatif (not only... but also, either... or, both... and) wajib mengenakan seragam kelas kata yang identik (frasa nomina dengan frasa nomina, gerund dengan gerund, klausa dengan klausa).\n\nAturan keseragaman berlaku mutlak pada daftar serial: jika butir pertama dibuka dengan gerund, seluruh butir berikutnya wajib berwujud gerund. Hindari Faulty Comparison (perbandingan timpang): dua entitas yang diperbandingkan dengan than atau as... as harus setara (\"Implementing healthcare is more effective than treating illnesses\", bukan \"than to treat ❌\"). Puncak keanggunan paralelisme diwujudkan lewat Trikolon Retoris tiga ketukan harmonis.",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Kaidah Paralelisme pada Konjungsi Korelatif",
        "explanation": "Coba perhatikan timbangan emas yang seimbang sempurna; begitulah seharusnya kamu memperlakukan Konjungsi Korelatif! Saat kamu memasangkan kata seperti Not only dengan but also, atau Either dengan or, keduanya punya tuntutan yang sangat kaku. Mereka mewajibkan agar struktur gramatikal yang menyusul di belakang masing-masing pasangannya memiliki bentuk yang SIMETRIS SEMPURNA. Kalau yang satu diikuti frasa nomina, pasangannya hindari diisi oleh klausa yang berbeda bentuk!",
        "formula": "Not only + [BENTUK X], + but also + [BENTUK X YANG IDENTIK]",
        "examples": [
          {
            "sentence": "The policy aims not only to reduce carbon emissions, but also to stimulate economic growth.",
            "translation": "Kebijakan tersebut bertujuan tidak hanya untuk mengurangi emisi karbon, tetapi juga untuk merangsang pertumbuhan ekonomi.",
            "note": "to reduce... but also to stimulate... (Paralel infinitif)."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The study was not only innovative, but it was also providing practical solutions.",
          "correctSentence": "The study was not only innovative, but also practical.",
          "linguisticReason": "Bentuk setelah \"not only\" adalah adjektiva (innovative), sehingga setelah \"but also\" harus seimbang berupa adjektiva (practical)."
        }
      },
      {
        "stepNumber": "02",
        "title": "Paralelisme Bentuk Kata dalam Daftar dan Serial",
        "explanation": "Pernah merasa ada yang janggal saat membaca sebuah daftar aktivitas, seolah iramanya tersandung? Itulah bahayanya melupakan paralelisme saat membuat serial! Kunci utamanya adalah kekompakan wujud: kalau butir pertama kamu mulai dengan Gerund (-ing), maka butir-butir selanjutnya harus setia memakai -ing juga. Entah kamu memilih Frasa Nomina, Bare Infinitive, atau Klausa, pastikan seluruh daftarmu memakai seragam sintaksis yang sama persis agar enak dibaca.",
        "formula": "[Verb-ing A], [Verb-ing B], and [Verb-ing C] | [Noun A], [Noun B], and [Noun C]",
        "examples": [
          {
            "sentence": "Effective academic research requires formulating clear hypotheses, collecting empirical telemetry, and analyzing statistical variance.",
            "translation": "Penelitian akademik yang efektif membutuhkan perumusan hipotesis yang jelas, pengumpulan telemetri empiris, dan analisis varians statistik.",
            "note": "formulating..., collecting..., and analyzing... (Paralel Gerund)."
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Paralelisme dalam Struktur Komparatif (More than, As ... as)",
        "explanation": "Bayangkan kamu membandingkan rasa sebuah apel dengan bentuk sebuah mobil, sangat tidak nyambung, bukan? Logika yang sama berlaku saat kamu menimbang dua hal menggunakan than atau as...as. Dua entitas yang saling kamu adu ini wajib memiliki kedudukan gramatikal yang setara. Membandingkan sebuah tindakan (kata kerja) secara langsung dengan sebuah benda mati adalah kesalahan paralelisme fatal yang akan merusak kredibilitas perbandinganmu.",
        "formula": "[Gerund Phrase A] + is more effective than + [Gerund Phrase B]",
        "examples": [
          {
            "sentence": "Implementing preventative healthcare is far more cost-effective than treating chronic illnesses.",
            "translation": "Menerapkan perawatan kesehatan preventif jauh lebih hemat biaya daripada mengobati penyakit kronis.",
            "note": "Implementing... than treating... (Paralel sempurna)."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Dampak Retorika Paralelisme pada Irama Kalimat (Cadence)",
        "explanation": "Ingin paragraf kesimpulanmu bergaung megah layaknya pidato memukau? Keluarkanlah jurus paralelisme tingkat tinggi, seperti Trikolon yang menyajikan deretan tiga elemen beruntun dengan seimbang. Saat struktur kalimatmu berjajar dengan irama ketukan (cadence) yang sempurna, kalimat tersebut seketika memancarkan resonansi retoris yang magis dan sangat persuasif. Ini adalah pamungkas brilian untuk memastikan pembaca terhipnotis dengan argumen terakhirmu!",
        "formula": "Trikolon Seimbang: [Struktur A], [Struktur A], and [Struktur A]",
        "examples": [
          {
            "sentence": "To understand the past, to analyze the present, and to anticipate the future are the fundamental obligations of historical scholarship.",
            "translation": "Memahami masa lalu, menganalisis masa kini, dan mengantisipasi masa depan adalah kewajiban mendasar dari keilmuan sejarah.",
            "note": "Trikolon infinitif yang megah."
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penggunaan selektif Mandative Subjunctive dan Negative Inversion yang natural memperkaya ragam struktur formal pada kriteria Grammatical Range and Accuracy di IELTS Writing Task 2 apabila dipakai sesuai konteks, bukan dipaksakan.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) secara rutin menguji bentuk kata kerja dasar setelah 'insist/demand/recommend that' dan pembalikan subjek-kata bantu setelah adverbia negatif di awal kalimat.",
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
    "id": "modul-35-participle-clauses-register-mastery",
    "stageNumber": 5,
    "stageName": "Fase 5: Advanced & Academic Mastery (CEFR C1)",
    "categoryKey": "Exam Readiness",
    "moduleNumber": 47,
    "title": "Participle Clauses, Absolute Structures & Academic Register Mastery (Presisi Akademik C1: IELTS & TOEFL iBT 2026)",
    "subtitle": "Reduksi klausa tingkat tinggi, eliminasi dangling modifiers, dan pemadatan sintaksis puncak",
    "levelBadge": "Fase 5 (C1) · Modul 47",
    "estimatedMinutes": 30,
    "prerequisite": "Modul 46 (Subjunctive Mood & Inversion for Emphasis)",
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
    "mentalModelIntro": "Bayangkan konduktor orkestra simfoni kelas dunia yang memimpin puluhan instrumen berbeda, gesekan biola, tiupan flute, dan dentum simbal, berpadu harmonis tanpa ada satu nada pun yang sumbang. Modul penutup ini adalah panggung simfoni sintaksis tempat seluruh instrumen tata bahasa tingkat lanjut disatukan menjadi mahakarya prosa ilmiah yang utuh.\n\nDi modul puncak ini, kamu akan menguasai Absolute Structures yang memiliki subjek partisipel mandiri bebas dari Dangling Modifier, memadatkan klausa latar belakang lewat Participle Reduction, serta mengoperasikan Matriks Epistemic Stance & Hedging untuk menyajikan klaim riset berstandar akademik C1 untuk IELTS dan TOEFL iBT 2026.",
    "coreConceptSummary": "Absolute Structures (Nominative Absolute) mengusung subjek partisipel mandiri tanpa konjungsi (\"The telemetry having been verified, the team published the findings\"), secara otomatis melenyapkan risiko Dangling Modifier. Dipadukan dengan reduksi partisipel pasif dan perfek, struktur ini memadatkan latar belakang panjang menjadi kalimat pembuka yang efisien.\n\nPada level tertinggi penulisan akademik, terapkan Matriks Epistemic Stance & Hedging menggunakan modalitas epistemik dan verba tentatif (suggests, indicates, plausibly implies) agar klaim ilmiah terdengar terukur, objektif, dan tidak arogan. Mensintesiskan nominalisasi, kalimat belah, inversi retoris, dan kehati-hatian hedging mengubah tulisanmu menjadi mahakarya ilmiah berdaulat di kancah global.",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Absolute Structures: Frasa Partisipel Mandiri",
        "explanation": "Pernah trauma dengan kesalahan Dangling Modifier yang bikin subjek kalimatmu terlihat konyol? Tenang saja, Absolute Structure hadir sebagai pahlawan penyelamat! Konstruksi partisipel luar biasa ini punya keistimewaan membawa SUBJEK GRAMATIKALNYA SENDIRI, terpisah dan merdeka dari subjek utama di klausa induk. Karena ia mandiri mengatur urusannya sendiri, struktur elegan ini dijamin anti-nyasar dan tidak akan pernah terkena kesalahan umum modifier yang menggantung.",
        "formula": "[Noun / Pronoun] + [Participle Phrase (V-ing / V3)], + [Independent Clause]",
        "examples": [
          {
            "sentence": "The empirical telemetry having been verified, the international consortium published their findings in Nature.",
            "translation": "Setelah telemetri empiris diverifikasi, konsorsium internasional menerbitkan temuan mereka di jurnal Nature.",
            "note": "The telemetry (Subjek Partisipel) having been verified, the consortium (Subjek Utama) published..."
          },
          {
            "sentence": "All experimental parameters being equal, the synthetic compound demonstrates superior stability.",
            "translation": "Dengan semua parameter eksperimental bernilai setara, senyawa sintetis tersebut menunjukkan stabilitas yang lebih unggul.",
            "note": "All parameters being equal = Absolute Structure pembuka."
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Pemadatan Participle Pasif & Sempurna pada Esai Tingkat Tinggi",
        "explanation": "Terkadang esaimu terasa sesak dengan penjelasan panjang yang memakan banyak tempat. Solusi elegannya adalah dengan memadatkan informasi itu layaknya ahli bedah bahasa! Dengan cerdik menggabungkan Past Participle atau Perfect Participle ke dalam sebuah frasa, kamu bisa menekan paragraf yang gemuk menjadi kalimat pembuka yang luar biasa tajam. Teknik ini memastikan tulisanmu kaya akan informasi namun tetap efisien dan cepat dicerna pembaca.",
        "formula": "Published in [Tahun], + [Subject] + [Verb] | Having analyzed [Objek], + [Subject] + [Verb]",
        "examples": [
          {
            "sentence": "First synthesized in 2018, the biodegradable polymer has revolutionized sustainable packaging.",
            "translation": "Pertama kali disintesis pada tahun 2018, polimer yang dapat terurai secara hayati tersebut telah merevolusi kemasan berkelanjutan.",
            "note": "First synthesized in 2018 = Past Participle Reduction yang padat."
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Matriks Epistemic Stance & Hedging Ilmiah",
        "explanation": "Coba perhatikan tulisan para sarjana kelas dunia: mereka menghindari klaim mutlak yang terkesan naif. Mereka jago bersiasat menggunakan Matriks Hedging untuk meredam nada kalimat tanpa menghilangkan ketajamannya. Melalui sentuhan halus Tentative Verbs seperti suggest dan imply, atau bantuan Probability Adverbs semacam arguably, klaim mereka berubah menjadi pandangan akademis (epistemic stance) yang canggih, objektif, dan sangat sulit untuk dipatahkan!",
        "formula": "Klaim Naif: [X causes Y] ----[Academic Hedging]----> [The evidence suggests that X may substantially contribute to Y]",
        "examples": [
          {
            "sentence": "The empirical correlation suggests that socioeconomic inequality may arguably exacerbate political polarization.",
            "translation": "Korelasi empiris tersebut menunjukkan bahwa ketimpangan sosial ekonomi dapat diperdebatkan berkontribusi memperburuk polarisasi politik.",
            "note": "Hedging tingkat tinggi (suggests ... may arguably)."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Kriteria Mahakarya: Sintesis Struktur Akademik C1 (IELTS & TOEFL iBT 2026)",
        "explanation": "Akhirnya, sampailah kita pada puncak gunung penulisan akademik! Untuk merebut skor tertinggi dari sang penguji, kamu tak bisa hanya mengandalkan satu trik dasar. Kesempurnaan dicapai saat kamu berhasil mensintesis berbagai variasi sintaksis: padukan sihir Nominalisasi, letupan dramatis Inversi, fokus tajam dari Clefting, dan efisiensi Participle Clauses. Jika semuanya berpadu dalam satu esai yang mengalir deras, kohesif, dan bertenaga, tulisanmu niscaya menuai nilai maksimal.",
        "formula": "Integrasi Sintaksis: [Participle Reduction] + [Nominalized Concept] + [Balanced Parallelism] + [Hedging Stance]",
        "examples": [
          {
            "sentence": "Having evaluated the longitudinal telemetry, researchers concluded that the rapid proliferation of algorithmic automation not only enhances industrial productivity, but also necessitates comprehensive regulatory restructuring.",
            "translation": "Setelah mengevaluasi telemetri longitudinal, para peneliti menyimpulkan bahwa proliferasi pesat otomatisasi algoritmik tidak hanya meningkatkan produktivitas industri, tetapi juga mengharuskan restrukturisasi regulasi yang komprehensif.",
            "note": "Mahakarya sintaksis lengkap: Perfect Participle + Nominalization + Parallel Inversion."
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penggunaan Participle Clauses yang bebas Dangling Modifier, Absolute Structures selektif, dan nominalisasi yang tetap mudah dibaca mendukung kriteria Grammatical Range and Accuracy serta Lexical Resource pada IELTS Academic Writing.",
      "toeflApplication": "TOEFL iBT 2026 (Build a Sentence, Write an Email, dan Academic Discussion, skala 1.0-6.0) serta TOEFL ITP Structure (skala 310-677) menguji ketepatan subjek pelaku pada frasa partisipel pembuka dan kepadatan kalimat akademik.",
      "scoringImpact": "Mengintegrasikan ketepatan reduksi klausa, hedging, dan register formal C1 secara terukur dan alami."
    },
    "goldenRules": [
      "Pastikan subjek di awal kalimat participle adalah pihak yang benar-benar melakukan aksi tersebut (hindari Dangling Modifier).",
      "Gunakan Perfect Participle (Having + V3) untuk menegaskan bahwa aksi pertama selesai sepenuhnya sebelum aksi kedua dimulai."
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
        "ruleReference": "Modul 47: Academic Nominalization and Lexical Density",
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
        "ruleReference": "Modul 47: Perfect Participle Clauses",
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
        "ruleReference": "Modul 47: Dangling Modifier Resolution",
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
        "ruleReference": "Modul 47: Dangling Modifier Detection and Correction",
        "errorTag": "FRAGMENT-RUNON"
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
  }
];
