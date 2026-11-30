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
}

export interface ErrorCorrectionTask {
  id: string;
  flawedSentence: string;
  flawLocation: string;
  correctedSentence: string;
  linguisticExplanation: string;
  acceptedVariations?: string[];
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
    "id": "modul-00a-alphabet-phonetics",
    "stageNumber": 1,
    "stageName": "Fase 1: Foundation (CEFR A1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 1,
    "title": "Sistem 26 Alfabet & Ejaan Dasar Bahasa Inggris",
    "subtitle": "Menguasai nama 26 huruf A-Z, pengelompokan bunyi ejaan, huruf yang sering tertukar, dan cara mengeja nama/email",
    "levelBadge": "Fase 1 (A1) · Modul 01",
    "estimatedMinutes": 15,
    "prerequisite": "Mulai dari Nol",
    "mentalModelIntro": "Langkah pertama sebelum membaca dan berbicara bahasa Inggris adalah menguasai sistem 26 huruf alfabet serta cara mengejanya dengan benar. Banyak penutur Indonesia mengira alfabet bahasa Inggris sudah mudah karena memakai huruf Latin yang sama, padahal bunyi nama huruf seperti A, E, I, G, J, dan R sangat sering tertukar saat mengeja nama, alamat email, atau kode penerbangan.\n\nPada modul pembuka ini, fokus kita murni pada sistem huruf dan ejaan (orthography): mengenal 26 huruf A hingga Z melalui kelompok bunyi yang mudah diingat, menghindari pasangan huruf yang sering keliru, mempraktikkan cara mengeja lisan secara profesional, dan memahami perbedaan ejaan dasar antara British dan American English. Pembahasan bunyi vokal panjang-pendek dan konsonan fonetik akan dipelajari secara terpisah pada Modul 02 agar setiap fondasi benar-benar terstruktur.",
    "coreConceptSummary": "Alfabet bahasa Inggris terdiri atas 26 huruf Latin (5 huruf vokal tertulis A, E, I, O, U dan 21 huruf konsonan). Cara tercepat menghafal pelafalan nama hurufnya adalah mengelompokkannya berdasarkan bunyi rima akhir: kelompok /eɪ/ (A, H, J, K), kelompok /iː/ (B, C, D, E, G, P, T, V, Z-US), kelompok /ɛ/ (F, L, M, N, S, X, Z-UK), kelompok /aɪ/ (I, Y), kelompok /uː/ (Q, U, W), serta huruf mandiri O (/oʊ/) dan R (/ɑːr/).\n\nIngat bahwa nama huruf saat mengeja tidak selalu sama dengan bunyi huruf di dalam kata karena bahasa Inggris bukan bahasa fonemis satu-ke-satu. Keterampilan mengeja secara jelas (menggunakan kata double, capital, dot, at, hyphen) adalah keterampilan komunikasi nyata pertama yang langsung terpakai di lingkungan studi dan kerja internasional.",
    "decisionTree": [
      {
        "step": "Langkah 1: Membedakan Nama Huruf A, E, dan I saat Mengeja",
        "question": "Huruf vokal mana yang sedang Anda eja secara lisan?",
        "branches": [
          {
            "condition": "Huruf A",
            "outcome": "Ucapkan /eɪ/ (seperti bunyi 'ei')",
            "rule": "Contoh: 'A' pada nama 'Adi' dieja /eɪ/ - /diː/ - /aɪ/."
          },
          {
            "condition": "Huruf E",
            "outcome": "Ucapkan /iː/ (seperti bunyi 'i' panjang)",
            "rule": "Contoh: 'E' pada 'Email' dieja /iː/."
          },
          {
            "condition": "Huruf I",
            "outcome": "Ucapkan /aɪ/ (seperti bunyi 'ai')",
            "rule": "Contoh: 'I' pada 'Indonesia' dieja /aɪ/."
          }
        ]
      },
      {
        "step": "Langkah 2: Mengeja Huruf Kembar atau Simbol Email",
        "question": "Apakah terdapat dua huruf identik berurutan atau tanda baca dalam ejaan?",
        "branches": [
          {
            "condition": "Dua huruf identik berurutan (misalnya LL pada 'Bill' atau SS pada 'address')",
            "outcome": "Gunakan kata 'double' sebelum nama hurufnya",
            "rule": "Contoh: B - I - double L, A - double D - R - E - double S."
          },
          {
            "condition": "Alamat email atau kode akun",
            "outcome": "Sebutkan simbolnya secara eksplisit: dot (.), at (@), underscore (_), hyphen (-)",
            "rule": "Contoh: budi.santoso@mail.com -> B-U-D-I dot S-A-N-T-O-S-O at mail dot com."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "Wait, how do you spell that?",
      "standard": "Could you please spell your surname for me?",
      "academicHigh": "Could you kindly confirm the exact orthographic spelling of the author's surname?",
      "analysis": "Meminta klarifikasi ejaan dengan sopan mencegah kesalahan penulisan nama, alamat email, maupun referensi sumber."
    },
    "canDoChecklist": [
      "Mampu melafalkan ke-26 huruf alfabet bahasa Inggris dari A sampai Z dengan akurat.",
      "Tidak lagi menukar nama huruf A (/eɪ/), E (/iː/), I (/aɪ/), serta G (/dʒiː/) dan J (/dʒeɪ/).",
      "Mampu mengeja nama lengkap, alamat email, dan nomor kode dengan istilah double, capital, dot, dan at.",
      "Memahami perbedaan dasar pelafalan huruf Z serta ejaan umum British vs American English."
    ],
    "pocketAxioms": [
      "Kelompok Rima Alfabet: A-H-J-K berujung /eɪ/, B-C-D-E-G-P-T-V berujung /iː/, F-L-M-N-S-X berawal /ɛ/.",
      "Pasangan Rawan Tertukar: E dibaca /iː/ (bukan /e/), I dibaca /aɪ/ (bukan /i/), G dibaca /dʒiː/ dan J dibaca /dʒeɪ/.",
      "Aturan Ejaan Praktis: Sebut 'double' untuk dua huruf kembar dan 'capital' untuk huruf kapital."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Peta 26 Huruf Berdasarkan 7 Kelompok Rima Bunyi",
        "explanation": "Daripada menghafal 26 huruf secara terpisah, penutur asli dan pengajar internasional (seperti metode Oxford English File) mengelompokkan alfabet ke dalam 7 keluarga bunyi. Cara ini jauh lebih cepat melekat di ingatan karena huruf-huruf dalam satu kelompok berbagi bunyi vokal akhir yang sama.",
        "formula": "/eɪ/: A H J K | /iː/: B C D E G P T V (Z-US) | /ɛ/: F L M N S X (Z-UK) | /aɪ/: I Y | /uː/: Q U W | /oʊ/: O | /ɑːr/: R",
        "examples": [
          {
            "sentence": "The English alphabet consists of twenty-six letters from A to Z.",
            "translation": "Alfabet bahasa Inggris terdiri atas dua puluh enam huruf dari A sampai Z.",
            "note": "Kelompokkan huruf berdasarkan rima agar pelafalan konsisten sejak hari pertama."
          },
          {
            "sentence": "A, H, J, and K all share the same ending sound /eɪ/.",
            "translation": "Huruf A, H, J, dan K seluruhnya berbagi bunyi akhir /eɪ/ yang sama.",
            "note": "Perhatikan bahwa huruf H dilafalkan /eɪtʃ/, bukan 'ha'."
          }
        ],
        "commonPitfall": "Melafalkan huruf H sebagai 'ha' atau R sebagai 'er' dengan getaran lidah kuat seperti dalam bahasa Indonesia."
      },
      {
        "stepNumber": "02",
        "title": "Lima Pasangan Huruf yang Paling Sering Tertukar Penutur Indonesia",
        "explanation": "Karena sistem ejaan bahasa Indonesia sangat fonetis (huruf A selalu berbunyi /a/, E berbunyi /e/, I berbunyi /i/), telinga dan lidah pemula sering salah menukar pasangan berikut saat mendiktekan atau menangkap ejaan: A vs E vs I, G vs J, C vs S, V vs W, dan Y vs J.",
        "formula": "A=/eɪ/ · E=/iː/ · I=/aɪ/ | G=/dʒiː/ vs J=/dʒeɪ/ | V=/viː/ vs W=/ˈdʌb.əl.juː/",
        "examples": [
          {
            "sentence": "My name is Gita, spelled G - I - T - A.",
            "translation": "Nama saya Gita, dieja G - I - T - A.",
            "note": "G dibaca /dʒiː/, I dibaca /aɪ/, T dibaca /tiː/, A dibaca /eɪ/."
          },
          {
            "sentence": "J is pronounced /dʒeɪ/, while G is pronounced /dʒiː/.",
            "translation": "Huruf J dilafalkan /dʒeɪ/, sedangkan G dilafalkan /dʒiː/.",
            "note": "Ingat rima: J berada di kelompok A-H-J-K, sedangkan G berada di kelompok B-C-D-E-G."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Spelling 'RINA' aloud as /er/ - /iː/ - /en/ - /a/.",
          "correctSentence": "Spelling 'RINA' aloud as /ɑːr/ - /aɪ/ - /ɛn/ - /eɪ/.",
          "linguisticReason": "Jika Anda menyebut /iː/ untuk huruf I, lawan bicara penutur Inggris akan menulis huruf E ('RENA'), bukan I ('RINA')."
        }
      },
      {
        "stepNumber": "03",
        "title": "Keterampilan Mengeja Nama, Email & Kode (Spelling Aloud)",
        "explanation": "Dalam ujian IELTS Listening Section 1, check-in hotel, registrasi kampus, maupun panggilan kerja, Anda hampir pasti diminta mengeja atau menyimak ejaan nama dan alamat email. Gunakan penanda ejaan standar agar ucapan Anda terdengar jelas dan profesional.",
        "formula": "Capital (huruf besar) | Double (2 huruf sama) | Dot (.) | At (@) | Hyphen (-) | Underscore (_)",
        "examples": [
          {
            "sentence": "My surname is Pratama: capital P - R - A - T - A - M - A.",
            "translation": "Nama belakang saya Pratama: huruf besar P - R - A - T - A - M - A.",
            "note": "Menyebutkan 'capital' memperjelas penggunaan huruf kapital pada awal nama atau kode."
          },
          {
            "sentence": "You can reach me at rina_putri at campus dot edu.",
            "translation": "Anda dapat menghubungi saya di rina_putri@campus.edu.",
            "note": "Gunakan jeda singkat antar segmen agar pendengar sempat mencatat dengan tepat."
          }
        ],
        "commonPitfall": "Menyebut tanda titik pada email sebagai 'point' alih-alih 'dot'. Dalam alamat web dan email, tanda titik selalu disebut 'dot'."
      },
      {
        "stepNumber": "04",
        "title": "Ortografi Dasar: Huruf Vokal Tertulis vs Konsonan & US vs UK Spelling",
        "explanation": "Secara tertulis (ortografi), 26 huruf dibagi menjadi 5 huruf vokal (A, E, I, O, U), 20 konsonan, dan huruf Y yang kadang berperan seperti vokal (misalnya pada kata 'sky' atau 'happy'). Selain itu, kenali sejak awal perbedaan ejaan yang sah antara British English (UK) dan American English (US) agar tidak bingung saat membaca kamus.",
        "formula": "Z: /zɛd/ (UK) vs /ziː/ (US) | colour/color | centre/center | organise/organize",
        "examples": [
          {
            "sentence": "In British English, the final letter Z is pronounced /zɛd/, whereas American English uses /ziː/.",
            "translation": "Dalam bahasa Inggris Britania, huruf terakhir Z dilafalkan /zɛd/, sedangkan Inggris Amerika memakai /ziː/.",
            "note": "Kedua ragam sama-sama diterima di IELTS dan TOEFL selama dipakai secara konsisten."
          },
          {
            "sentence": "The word 'colour' follows British spelling, while 'color' follows American spelling.",
            "translation": "Kata 'colour' mengikuti ejaan Britania, sedangkan 'color' mengikuti ejaan Amerika.",
            "note": "Pilih satu konvensi ejaan dan pertahankan konsistensinya dalam satu tulisan."
          }
        ],
        "commonPitfall": "Mencampur ejaan British dan American dalam satu paragraf esai (misalnya menulis 'colour' lalu 'organize' dan 'center' sekaligus)."
      }
    ],
    "examBridge": {
      "ieltsApplication": "Pada IELTS Listening Part 1, 2 hingga 3 soal hampir selalu menguji ketepatan menangkap ejaan nama orang, nama jalan, kode pos, dan alamat email yang didiktekan cepat.",
      "toeflApplication": "Pada TOEFL Reading & Writing, konsistensi ejaan dasar (spelling accuracy) menjaga kejelasan makna dan mencegah penalti kesalahan ortografi.",
      "scoringImpact": "Menyelamatkan poin mudah pada soal pengisian formulir Listening serta membangun kebiasaan ejaan yang rapi sejak level A1."
    },
    "goldenRules": [
      "Hafalkan 7 kelompok rima alfabet agar bunyi A (/eɪ/), E (/iː/), I (/aɪ/), G (/dʒiː/), dan J (/dʒeɪ/) tidak pernah tertukar.",
      "Saat mengeja alamat email, gunakan 'dot' untuk titik, 'at' untuk @, 'hyphen' untuk tanda hubung, dan 'double' untuk huruf kembar.",
      "Konsisten memilih satu standar ejaan (British atau American) ketika menulis esai atau laporan."
    ],
    "questions": [
      {
        "id": "q-m00a-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Manakah kelompok huruf yang seluruhnya memiliki bunyi rima akhir /eɪ/ saat dieja?",
        "options": [
          "A, H, J, K",
          "A, E, I, O",
          "B, C, D, G",
          "F, L, M, N"
        ],
        "correctAnswer": "A, H, J, K",
        "explanation": "Huruf A (/eɪ/), H (/eɪtʃ/), J (/dʒeɪ/), dan K (/keɪ/) sama-sama mengandung diftong /eɪ/.",
        "ruleReference": "Modul 01: 7 Kelompok Rima Alfabet"
      },
      {
        "id": "q-m00a-2",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Jika lawan bicara mengeja nama belakangnya sebagai '/dʒiː/ - /eɪ/ - /ɛn/ - /aɪ/', nama apakah yang seharusnya Anda tulis?",
        "options": [
          "GANI",
          "JANI",
          "GENI",
          "JANE"
        ],
        "correctAnswer": "GANI",
        "explanation": "/dʒiː/ = G, /eɪ/ = A, /ɛn/ = N, dan /aɪ/ = I, sehingga susunannya adalah GANI.",
        "ruleReference": "Modul 01: Membedakan A/E/I dan G/J"
      },
      {
        "id": "q-m00a-3",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Bagaimana cara paling lazim dan profesional mengeja alamat email 'ali.hasan@mail.com' dalam bahasa Inggris?",
        "options": [
          "ali dot hasan at mail dot com",
          "ali point hasan add mail point com",
          "ali fullstop hasan in mail fullstop com",
          "ali period hasan on mail period com"
        ],
        "correctAnswer": "ali dot hasan at mail dot com",
        "explanation": "Dalam pembacaan alamat email dan domain web, simbol '.' dibaca 'dot' dan simbol '@' dibaca 'at'.",
        "ruleReference": "Modul 01: Spelling Aloud untuk Email"
      },
      {
        "id": "q-m00a-4",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Ketika mengeja kata 'ADDRESS' secara lisan, bentuk mana yang paling natural bagi penutur bahasa Inggris?",
        "options": [
          "A - double D - R - E - double S",
          "A - two D - R - E - two S",
          "A - twin D - R - E - twin S",
          "A - pair D - R - E - pair S"
        ],
        "correctAnswer": "A - double D - R - E - double S",
        "explanation": "Untuk dua huruf identik yang berurutan dalam ejaan lisan, standar internasional menggunakan kata 'double'.",
        "ruleReference": "Modul 01: Aturan 'Double' untuk Huruf Kembar"
      },
      {
        "id": "q-m00a-5",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Bagaimana perbedaan pelafalan huruf 'Z' antara British English dan American English?",
        "options": [
          "British: /zɛd/ | American: /ziː/",
          "British: /ziː/ | American: /zɛd/",
          "British: /sɛd/ | American: /siː/",
          "Keduanya selalu melafalkan /zɛt/"
        ],
        "correctAnswer": "British: /zɛd/ | American: /ziː/",
        "explanation": "British English melafalkan Z sebagai /zɛd/ (sekelompok rima dengan F-L-M-N-S-X), sedangkan American English melafalkannya /ziː/.",
        "ruleReference": "Modul 01: Variasi British vs American English"
      },
      {
        "id": "q-m00a-6",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Dalam IELTS Listening, narator mengeja kode booking 'W - 7 - E - I'. Huruf ketiga dan keempat yang disebut narator masing-masing berbunyi:",
        "options": [
          "/iː/ lalu /aɪ/",
          "/eɪ/ lalu /iː/",
          "/aɪ/ lalu /eɪ/",
          "/ɛ/ lalu /ɪ/"
        ],
        "correctAnswer": "/iː/ lalu /aɪ/",
        "explanation": "Huruf E dibaca /iː/ dan huruf I dibaca /aɪ/. Membedakan keduanya sangat krusial pada soal pengisian kode.",
        "ruleReference": "Modul 01: Pasangan Vokal Rawan Tertukar"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-m00a-1",
        "flawedSentence": "My email is rina point puteri at campus point org.",
        "flawLocation": "point ... point",
        "correctedSentence": "My email is rina dot puteri at campus dot org.",
        "linguisticExplanation": "Simbol titik pada alamat email dan situs web dibaca 'dot', bukan 'point' ('point' dipakai untuk angka desimal seperti 3.5)."
      },
      {
        "id": "ec-m00a-2",
        "flawedSentence": "The centre of the program emphasizes the colour and behavior of the organization.",
        "flawLocation": "centre/colour (UK) dicampur behavior/organization (US)",
        "correctedSentence": "The center of the program emphasizes the color and behavior of the organization.",
        "linguisticExplanation": "Pilih satu standar ejaan secara konsisten dalam satu teks (seluruhnya American English atau seluruhnya British English)."
      }
    ]
  },
  {
    "id": "modul-01b-core-pronunciation-id",
    "stageNumber": 1,
    "stageName": "Fase 1: Foundation (CEFR A1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 2,
    "title": "Bunyi Inti & Pelafalan Khusus Penutur Indonesia",
    "subtitle": "Membedakan vokal pendek vs panjang, konsonan yang tidak ada di Bahasa Indonesia (/θ, ð, f, v, ʃ/), Magic E, dan Silent Letters",
    "levelBadge": "Fase 1 (A1) · Modul 02",
    "estimatedMinutes": 20,
    "prerequisite": "Modul 01 (Sistem 26 Alfabet & Ejaan Dasar Bahasa Inggris)",
    "mentalModelIntro": "Setelah mengenal ke-26 huruf alfabet dan ejaannya pada Modul 01, langkah penting berikutnya adalah melatih bunyi ucapan nyata (fonem) bahasa Inggris. Bahasa Indonesia memiliki sistem 5 vokal yang stabil, sedangkan bahasa Inggris memiliki sekitar 44 fonem (20 bunyi vokal dan 24 konsonan). Perbedaan inilah yang menyebabkan penutur Indonesia sering menyamakan kata seperti 'ship' dan 'sheep', atau melafalkan 'think' menjadi 'tink'.\n\nModul ini dirancang khusus berdasarkan riset fonologi L1 Bahasa Indonesia. Kita fokus pada empat area berdaya ungkit tertinggi agar ucapan Anda langsung jelas dipahami penutur internasional: kontras vokal pendek vs panjang, pola Magic E, konsonan yang asing bagi lidah Indonesia (/θ, ð, f, v, ʃ, tʃ/), serta huruf bisu (silent letters) yang paling sering muncul sehari-hari.",
    "coreConceptSummary": "Kejelasan pelafalan (intelligibility) pada level pemula tidak menuntut aksen tertentu, melainkan ketepatan membedakan bunyi yang mengubah arti kata (minimal pairs). Perbedaan utama vokal terletak pada panjang dan ketegangan otot lidah: /ɪ/ (sit, ship) lebih singkat dan rileks dibanding /iː/ (seat, sheep), sementara /æ/ (cat, bad) membuka rahang lebih lebar dibanding /ʌ/ (cut, bud).\n\nPada konsonan, perhatikan posisi ujung lidah di antara gigi untuk /θ/ (think) dan /ð/ (this), getaran pita suara pada /v/ (very) dibanding /f/ (ferry), serta penghapusan bunyi pada silent letters seperti K pada KN- (know, knife), W pada WR- (write, wrong), dan B pada -MB (climb, thumb).",
    "decisionTree": [
      {
        "step": "Langkah 1: Menentukan Vokal Pendek vs Panjang (CVC vs CVCe)",
        "question": "Apakah kata satu suku kata diakhiri konsonan tertutup (CVC) atau memiliki huruf E bisu di akhir (CVCe)?",
        "branches": [
          {
            "condition": "Pola CVC tertutup (hat, bit, hop, cut)",
            "outcome": "Lafalkan dengan Short Vowel (singkat dan rileks)",
            "rule": "Contoh: hat /hæt/, bit /bɪt/, hop /hɒp/, cut /kʌt/."
          },
          {
            "condition": "Pola CVCe dengan Magic E (hate, bite, hope, cute)",
            "outcome": "Lafalkan dengan Long Vowel (panjang, menyerupai nama hurufnya)",
            "rule": "Contoh: hate /heɪt/, bite /baɪt/, hope /hoʊp/, cute /kjuːt/."
          }
        ]
      },
      {
        "step": "Langkah 2: Membedakan Bunyi TH Bersuara vs Tanpa Suara",
        "question": "Apakah pita suara di tenggorokan bergetar saat ujung lidah menyentuh tepi gigi atas?",
        "branches": [
          {
            "condition": "Tanpa getaran, hanya hembusan udara (/θ/)",
            "outcome": "Gunakan untuk kata konten umum: think, thank, three, health, both",
            "rule": "Jangan ganti dengan /t/ ('tink') atau /s/ ('sink')."
          },
          {
            "condition": "Bergetar lembut (/ð/)",
            "outcome": "Gunakan untuk kata fungsi dan penunjuk: this, that, the, they, brother",
            "rule": "Jangan ganti dengan /d/ keras ('dis', 'dat')."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "Did you say ship or sheep?",
      "standard": "Could you repeat that word slowly so I catch the vowel sound?",
      "academicHigh": "Accurate articulation of phonemic contrasts ensures intelligibility across international academic contexts.",
      "analysis": "Pelafalan yang jelas membedakan makna kata sejak awal sehingga percakapan mengalir tanpa salah paham."
    },
    "canDoChecklist": [
      "Mampu membedakan dan melafalkan minimal pairs vokal pendek vs panjang (ship/sheep, live/leave, cat/cut).",
      "Mampu menerapkan kaidah Magic E saat membaca kosakata dasar baru.",
      "Mampu melafalkan konsonan /θ/ (think), /ð/ (this), /v/ (very), /ʃ/ (ship), dan /tʃ/ (chair) tanpa substitusi bunyi lokal.",
      "Mengenali dan tidak melafalkan silent letters umum pada pola KN-, WR-, -MB, dan -LK."
    ],
    "pocketAxioms": [
      "Kontras Vokal Mengubah Arti: /ɪ/ singkat (ship, live) vs /iː/ panjang (sheep, leave); /æ/ lebar (cat) vs /ʌ/ netral (cut).",
      "Aturan Magic E: Huruf E bisu di akhir kata menarik vokal sebelumnya menjadi bunyi panjang (not -> note).",
      "Silent Letters Utama: Abaikan K pada KN- (knife), W pada WR- (write), B pada -MB (climb), dan L pada -LK (walk)."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Vokal Pendek vs Panjang & Pasangan Minimal (Minimal Pairs)",
        "explanation": "Penutur Indonesia cenderung memukul rata semua bunyi 'i' dan 'a'. Padahal dalam bahasa Inggris, durasi dan posisi lidah mengubah arti kata secara total. Latih tiga kontras utama terlebih dahulu: /ɪ/ vs /iː/ (sit vs seat), /æ/ vs /ʌ/ (cat vs cut), dan /ʊ/ vs /uː/ (full vs fool).",
        "formula": "/ɪ/ singkat vs /iː/ panjang | /æ/ rahang lebar vs /ʌ/ netral | /ʊ/ rileks vs /uː/ membulat",
        "examples": [
          {
            "sentence": "Please leave the key where you live.",
            "translation": "Tolong tinggalkan kuncinya di tempat tinggalmu.",
            "note": "Leave memakai vokal panjang /liːv/, sedangkan live memakai vokal pendek /lɪv/."
          },
          {
            "sentence": "The cat cut its paw on a glass cup.",
            "translation": "Kucing itu melukai cakarnya pada gelas kaca.",
            "note": "Cat memakai /æ/ dengan mulut agak terbuka, sedangkan cut memakai /ʌ/ yang singkat."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "I saw a huge sheep sailing across the harbor.",
          "correctSentence": "I saw a huge ship sailing across the harbor.",
          "linguisticReason": "Sheep (/ʃiːp/) berarti domba, sedangkan kapal adalah ship (/ʃɪp/). Memanjangkan vokal secara keliru mengubah makna kalimat."
        }
      },
      {
        "stepNumber": "02",
        "title": "Pola Magic E (CVC vs CVCe) untuk Membaca Kata Baru",
        "explanation": "Salah satu pola paling konsisten dalam pembacaan bahasa Inggris adalah huruf E bisu di ujung kata satu suku kata. Huruf E ini tidak dibunyikan, melainkan bertugas mengubah vokal pendek sebelumnya menjadi vokal panjang yang bunyinya sama dengan nama hurufnya di alfabet.",
        "formula": "CVC (Short): cap, pin, not, cub -> CVCe (Long): cape, pine, note, cube",
        "examples": [
          {
            "sentence": "Take a short note and do not forget the date.",
            "translation": "Buatlah catatan singkat dan jangan lupa tanggalnya.",
            "note": "Note (/noʊt/) memiliki vokal panjang karena Magic E, sedangkan not (/nɒt/) bervokal pendek."
          },
          {
            "sentence": "The plan changed after we boarded the plane.",
            "translation": "Rencana berubah setelah kami naik pesawat.",
            "note": "Plan (/plæn/) vs plane (/pleɪn/) dibedakan langsung oleh huruf E di akhir kata."
          }
        ],
        "commonPitfall": "Ikut menyuarakan huruf E di akhir kata atau membaca keduanya dengan vokal pendek yang sama."
      },
      {
        "stepNumber": "03",
        "title": "Konsonan Kritis bagi Penutur Indonesia (/θ, ð, f, v, ʃ, tʃ/)",
        "explanation": "Bahasa Indonesia baku tidak memiliki pasangan fonem /θ/ dan /ð/ (digraf TH), serta sering menyamakan /f/ dan /v/ menjadi /p/ atau /f/ saja. Perhatikan pula perbedaan /ʃ/ (desis halus 'ship') dan /tʃ/ (letup tegas 'chip').",
        "formula": "TH: /θ/ (think) vs /ð/ (this) | F/V: /f/ (fan) vs /v/ (van) | SH/CH: /ʃ/ (sheep) vs /tʃ/ (cheap)",
        "examples": [
          {
            "sentence": "This Thursday, thirty visitors will visit the village.",
            "translation": "Kamis ini, tiga puluh pengunjung akan mengunjungi desa itu.",
            "note": "Rasakan getaran lembut bibir bawah-gigi atas untuk /v/ pada visitors, visit, dan village."
          },
          {
            "sentence": "She chose a cheap shirt at the shop.",
            "translation": "Dia memilih kemeja murah di toko itu.",
            "note": "Bedakan /ʃ/ pada she, shirt, shop dengan /tʃ/ pada chose dan cheap."
          }
        ],
        "commonPitfall": "Mengganti /v/ dengan /p/ atau /f/ ('ferry good' untuk 'very good') serta membaca 'three' menjadi 'tree'."
      },
      {
        "stepNumber": "04",
        "title": "Huruf Bisu yang Paling Umum (Silent Letters)",
        "explanation": "Ejaan bahasa Inggris menyimpan sejarah fonetik berabad-abad sehingga sejumlah huruf tertulis tidak lagi diucapkan. Hafalkan empat pola paling produktif: KN- di awal kata, WR- di awal kata, -MB di akhir kata, dan L sebelum K/M.",
        "formula": "KN- (know, knife) | WR- (write, wrong) | -MB (climb, thumb) | -LK/-LM (walk, calm)",
        "examples": [
          {
            "sentence": "He knows how to write with his right hand.",
            "translation": "Dia tahu cara menulis dengan tangan kanannya.",
            "note": "Huruf K pada knows (/noʊz/) dan huruf W pada write (/raɪt/) tidak dibunyikan sama sekali."
          },
          {
            "sentence": "Please walk calmly and do not doubt your answer.",
            "translation": "Berjalanlah dengan tenang dan jangan ragukan jawabanmu.",
            "note": "Huruf L pada walk/calmly serta huruf B pada doubt (/daʊt/) bersifat bisu."
          }
        ],
        "commonPitfall": "Membaca huruf K pada 'know' (/knoʊ/), huruf L pada 'walk' (/wɔːlk/), atau huruf B pada 'debt' (/dɛbt/)."
      }
    ],
    "examBridge": {
      "ieltsApplication": "Kriteria Pronunciation menyumbang 25% nilai IELTS Speaking; kejelasan vokal pendek-panjang dan konsonan inti (/θ, ð, v/) langsung menaikkan skor keterpahaman dari Band 5.5 ke 6.5+.",
      "toeflApplication": "Pada TOEFL Speaking 2026 (Listen and Repeat) dan Listening, kepekaan terhadap minimal pairs mencegah salah dengar dan salah ulang kata kunci.",
      "scoringImpact": "Meningkatkan keterpahaman (intelligibility) sekaligus kepercayaan diri saat berbicara di forum internasional."
    },
    "goldenRules": [
      "Bedakan durasi vokal pendek vs panjang pada minimal pairs (ship/sheep, live/leave, sit/seat).",
      "Gunakan posisi ujung lidah di tepi gigi untuk /θ/ (think) dan /ð/ (this), serta getarkan bibir bawah-gigi atas untuk /v/.",
      "Jangan bunyikan silent letters pada pola KN- (knife), WR- (write), -MB (climb), dan kata umum seperti doubt/walk/calm."
    ],
    "questions": [
      {
        "id": "q-m01b-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Kata manakah yang memiliki vokal panjang (Long Vowel) karena pola Magic E?",
        "options": [
          "hope",
          "hop",
          "not",
          "cut"
        ],
        "correctAnswer": "hope",
        "explanation": "Hope mengikuti pola CVCe (berakhir huruf E bisu) sehingga bervokal panjang /hoʊp/, sedangkan hop, not, dan cut bervokal pendek.",
        "ruleReference": "Modul 02: Pola Magic E"
      },
      {
        "id": "q-m01b-2",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Pasangan kata manakah yang merupakan minimal pair antara vokal pendek /ɪ/ dan vokal panjang /iː/?",
        "options": [
          "live dan leave",
          "cat dan dog",
          "pen dan book",
          "walk dan talk"
        ],
        "correctAnswer": "live dan leave",
        "explanation": "Live (/lɪv/) menggunakan vokal pendek /ɪ/, sedangkan leave (/liːv/) menggunakan vokal panjang /iː/.",
        "ruleReference": "Modul 02: Minimal Pairs Vokal"
      },
      {
        "id": "q-m01b-3",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Kata manakah yang menggunakan bunyi TH bersuara (/ð/, pita suara bergetar)?",
        "options": [
          "they",
          "think",
          "three",
          "thank"
        ],
        "correctAnswer": "they",
        "explanation": "They (/ðeɪ/) memakai /ð/ bersuara, sedangkan think, three, dan thank memakai /θ/ tanpa getaran pita suara.",
        "ruleReference": "Modul 02: Konsonan TH (/θ/ vs /ð/)"
      },
      {
        "id": "q-m01b-4",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Manakah pelafalan baku yang tepat untuk kata 'knife' dan 'write'?",
        "options": [
          "/naɪf/ dan /raɪt/",
          "/knaɪf/ dan /wraɪt/",
          "/kniːf/ dan /wriːt/",
          "/naɪv/ dan /rɪt/"
        ],
        "correctAnswer": "/naɪf/ dan /raɪt/",
        "explanation": "Huruf K sebelum N (knife) dan huruf W sebelum R (write) merupakan silent letters yang tidak dilafalkan.",
        "ruleReference": "Modul 02: Silent Letters KN- & WR-"
      },
      {
        "id": "q-m01b-5",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Kata manakah yang mengandung huruf B bisu (silent B)?",
        "options": [
          "doubt",
          "table",
          "habit",
          "public"
        ],
        "correctAnswer": "doubt",
        "explanation": "Pada kata 'doubt' (/daʊt/) dan 'debt' (/dɛt/), huruf B sebelum T bersifat bisu (sama seperti pola -MB pada climb/thumb).",
        "ruleReference": "Modul 02: Silent Letters"
      },
      {
        "id": "q-m01b-6",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Perbedaan bunyi awal antara 'sheep' dan 'cheap' terletak pada pasangan konsonan:",
        "options": [
          "/ʃ/ vs /tʃ/",
          "/s/ vs /z/",
          "/f/ vs /v/",
          "/θ/ vs /ð/"
        ],
        "correctAnswer": "/ʃ/ vs /tʃ/",
        "explanation": "Sheep dimulai bunyi desis /ʃ/, sedangkan cheap dimulai bunyi letup-desis /tʃ/.",
        "ruleReference": "Modul 02: Konsonan SH vs CH"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-m01b-1",
        "flawedSentence": "Pelafalan keliru: 'I want to buy a cheap sheep' diucapkan sama persis (/tʃiːp tʃiːp/).",
        "flawLocation": "sheep diucapkan /tʃiːp/",
        "correctedSentence": "Pelafalan baku: cheap /tʃiːp/ (murah) vs sheep /ʃiːp/ (domba).",
        "linguisticExplanation": "Bedakan awalan CH (/tʃ/ dengan sentuhan letup) dari SH (/ʃ/ berupa desis mengalir tanpa letup)."
      },
      {
        "id": "ec-m01b-2",
        "flawedSentence": "Pelafalan keliru: 'He climbed the hill without doubt' dengan membunyikan huruf B pada climbed dan doubt.",
        "flawLocation": "huruf B pada climbed dan doubt",
        "correctedSentence": "Pelafalan baku: climbed /klaɪmd/ dan doubt /daʊt/ (tanpa bunyi /b/).",
        "linguisticExplanation": "Huruf B pada akhiran -MB (climb) dan sebelum T (doubt/debt) adalah silent letter."
      }
    ]
  },
  {
    "id": "modul-00c-greetings-social-expressions",
    "stageNumber": 1,
    "stageName": "Fase 1: Foundation (CEFR A1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 3,
    "title": "Salam Sapaan, Perkenalan Diri & Ungkapan Sosial Keseharian",
    "subtitle": "Register formal vs kasual, memperkenalkan identitas, etika kesopanan, dan perpisahan",
    "levelBadge": "Fase 1 (A1) · Modul 03",
    "estimatedMinutes": 20,
    "prerequisite": "Modul 02 (Bunyi Inti & Pelafalan Khusus Penutur Indonesia)",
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
      "ieltsApplication": "IELTS Speaking Part 1 diawali dengan sapaan dan perkenalan identitas dasar; pembukaan yang tenang dan fasih langsung memberi impresi positif kepada penguji.",
      "toeflApplication": "TOEFL Speaking Task 2 menyimulasikan percakapan mahasiswa di area kampus yang penuh dengan sapaan dan ungkapan kesopanan natural.",
      "scoringImpact": "Meningkatkan kelancaran interaksional (fluency and coherence) sejak detik pertama ujian lisan."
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
          "Good night!",
          "Good evening!",
          "Good sleep!",
          "Good midnight!"
        ],
        "correctAnswer": "Good evening!",
        "explanation": "Good evening adalah sapaan resmi saat bertemu orang di malam hari. Good night hanya digunakan saat berpamitan pulang atau hendak tidur.",
        "ruleReference": "Modul 0C: Evening vs Night Greetings"
      },
      {
        "id": "q-m00c-2",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Seseorang berkata kepadamu: \"Nice to meet you!\" Jawaban balasan yang paling tepat dan sopan adalah:",
        "options": [
          "Nice to meet you too!",
          "You are welcome.",
          "Never mind.",
          "Excuse me."
        ],
        "correctAnswer": "Nice to meet you too!",
        "explanation": "Jawaban baku untuk membalas \"Nice to meet you\" adalah dengan mengulang kalimat tersebut dan menambahkan kata \"too\" di akhir -> \"Nice to meet you too!\"",
        "ruleReference": "Modul 0C: Responding to Social Greetings"
      },
      {
        "id": "q-m00c-3",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Kamu ingin menanyakan letak toilet kepada seorang petugas bandara. Kalimat pembuka manakah yang paling sopan?",
        "options": [
          "Where is the toilet now?",
          "Excuse me, could you please tell me where the restroom is?",
          "Hey you, show me the toilet!",
          "I want toilet immediately."
        ],
        "correctAnswer": "Excuse me, could you please tell me where the restroom is?",
        "explanation": "Mengawali dengan \"Excuse me\" dan menyertakan kata \"please\" adalah standar kesopanan internasional saat meminta informasi dari orang yang belum dikenal.",
        "ruleReference": "Modul 0C: Politeness in Information Inquiries"
      },
      {
        "id": "q-m00c-4",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Bagaimanakah respons yang tepat dan lazim saat seseorang mengucapkan \"Thank you very much for your help\"?",
        "options": [
          "You are welcome.",
          "Please.",
          "Yes, of course I am.",
          "Thank you too much."
        ],
        "correctAnswer": "You are welcome.",
        "explanation": "Respons baku untuk ucapan terima kasih (Thank you) adalah \"You are welcome\" atau bentuk santai \"Don't mention it\" / \"No problem\".",
        "ruleReference": "Modul 0C: Responses to Gratitude"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-m00c-1",
        "flawedSentence": "Good night, ladies and gentlemen! Welcome to our annual conference tonight.",
        "flawLocation": "Good night",
        "correctedSentence": "Good evening, ladies and gentlemen! Welcome to our annual conference tonight.",
        "linguisticExplanation": "Good night adalah salam perpisahan saat hendak tidur atau berpamitan pulang. Untuk membuka pidato atau menyapa audiens di malam hari, wajib menggunakan Good evening."
      },
      {
        "id": "ec-m00c-2",
        "flawedSentence": "Excuse me, you must to help me carry this box.",
        "flawLocation": "you must to help me",
        "correctedSentence": "Excuse me, could you please help me carry this box?",
        "linguisticExplanation": "Menggunakan kata must terdengar seperti perintah yang memaksa dan tidak sopan. Gunakan frasa permohonan santun dengan could you please."
      }
    ]
  },
  {
    "id": "modul-00b-numbers-colors-time",
    "stageNumber": 1,
    "stageName": "Fase 1: Foundation (CEFR A1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 4,
    "title": "Angka, Waktu, Warna & Penempatan Kata Sifat (Adjective + Noun)",
    "subtitle": "Kardinal vs ordinal, menyatakan jam dan tanggal, warna, serta kaidah posisi sifat terbalik",
    "levelBadge": "Fase 1 (A1) · Modul 04",
    "estimatedMinutes": 20,
    "prerequisite": "Modul 03 (Salam Sapaan, Perkenalan Diri & Ungkapan Sosial Keseharian)",
    "mentalModelIntro": "Setiap hari kita berinteraksi dengan kuantitas, waktu, dan sifat fisik benda: berapa jumlahnya, kapan jadwalnya, dan bagaimana wujudnya. Dalam bahasa Inggris, menyampaikan hal-hal konkret ini memiliki kaidah sintaksis yang sangat khas dan berlawanan dengan bahasa Indonesia.\n\nDi modul ini, kamu akan menguasai dua sistem angka: Cardinal Numbers untuk menghitung jumlah dan Ordinal Numbers untuk menyatakan urutan atau tanggal. Kamu juga akan membedah salah satu perbedaan terbesar antara bahasa Inggris dan Indonesia: aturan posisi kata sifat (Adjective Placement) yang selalu mendahului kata bendanya, serta belajar membaca waktu dan tanggal secara akurat.",
    "coreConceptSummary": "Angka dalam bahasa Inggris terbagi dua: Cardinal Numbers (one, two, three...) untuk menyatakan kuantitas, dan Ordinal Numbers (first, second, third, fourth...) untuk menyatakan urutan peringkat, lantai gedung, dan tanggal.\n\nKaidah sintaksis paling mendasar pada frasa benda adalah Pre-nominal Adjective Placement: kata sifat (warna, ukuran, kualitas) SELALU diletakkan sebelum kata benda inti. Katakan 'a blue pen' (bukan 'a pen blue'), 'a big house' (bukan 'a house big'). Untuk menyatakan waktu, gunakan preposisi AT untuk jam spesifik, ON untuk hari dan tanggal, serta IN untuk bulan dan tahun.",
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
            "sentence": "The project requires fifty hours of intensive fieldwork.",
            "translation": "Proyek tersebut membutuhkan lima puluh jam kerja lapangan yang intensif.",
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
            "sentence": "The international symposium begins on the twenty-first of August.",
            "translation": "Simposium internasional tersebut dimulai pada tanggal dua puluh satu Agustus.",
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
        "explanation": "Dalam bahasa Indonesia, kita biasa meletakkan kata sifat setelah kata benda: mobil (benda) merah (sifat). Namun sintaksis bahasa Inggris memiliki kaidah baku yang berkebalikan: kata sifat wajib diletakkan di depan kata benda yang diterangkannya. Hal ini berlaku untuk seluruh kata sifat warna, ukuran, bentuk, dan kualitas.",
        "formula": "Determiner (a / an / the / my) + Adjective (sifat/warna) + Noun (kata benda)",
        "examples": [
          {
            "sentence": "She carries a heavy leather bag to work every morning.",
            "translation": "Dia membawa sebuah tas kulit yang berat ke tempat kerja setiap pagi.",
            "note": "heavy (sifat) dan leather (bahan) diletakkan sebelum bag (benda)."
          },
          {
            "sentence": "The researcher analyzed the bright green leaves under the microscope.",
            "translation": "Peneliti tersebut menganalisis daun hijau cerah itu di bawah mikroskop.",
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
      "ieltsApplication": "Pada IELTS Listening Section 1, mencatat angka telepon, harga, jam, dan tanggal adalah tipe soal paling sering muncul yang menentukan skor band awal.",
      "toeflApplication": "TOEFL Listening menuntut kecepatan menangkap rincian angka dan penanggalan sejarah dalam kuliah akademis.",
      "scoringImpact": "Mencegah kehilangan poin mudah pada tes listening akibat salah mencatat angka belasan vs puluhan."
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
          "white house",
          "a house white",
          "the house white"
        ],
        "correctAnswer": "white house",
        "explanation": "Dalam sintaksis bahasa Inggris, kata sifat (white) selalu diletakkan sebelum kata benda inti (house) -> white house.",
        "ruleReference": "Modul 0B: Pre-nominal Adjective Placement"
      },
      {
        "id": "q-m00b-2",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Angka ordinal yang tepat untuk menyatakan tanggal 21 adalah:",
        "options": [
          "twenty-one",
          "twenty-one th",
          "twenty-first",
          "twenty-oneth"
        ],
        "correctAnswer": "twenty-first",
        "explanation": "Angka 21 dalam bentuk ordinal adalah twenty-first (disingkat 21st). Angka 1, 2, 3 pada posisi satuan selalu menjadi first, second, third.",
        "ruleReference": "Modul 0B: Ordinal Numbers for Dates"
      },
      {
        "id": "q-m00b-3",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Preposisi waktu yang tepat untuk melengkapi kalimat \"The meeting is scheduled _____ 2:30 PM _____ Friday.\" adalah:",
        "options": [
          "on / at",
          "at / on",
          "in / on",
          "at / in"
        ],
        "correctAnswer": "at / on",
        "explanation": "Gunakan preposisi \"at\" untuk jam spesifik (at 2:30 PM) dan preposisi \"on\" untuk hari dalam seminggu (on Friday).",
        "ruleReference": "Modul 0B: Prepositions of Time (at/on/in)"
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
        "ruleReference": "Modul 0B: Stress Differentiation on -teen vs -ty"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-m00b-1",
        "flawedSentence": "He drives a car black to the university campus every day.",
        "flawLocation": "a car black",
        "correctedSentence": "He drives a black car to the university campus every day.",
        "linguisticExplanation": "Kata sifat warna (black) wajib mendahului kata benda (car) -> a black car."
      },
      {
        "id": "ec-m00b-2",
        "flawedSentence": "The conference will take place in Monday at July.",
        "flawLocation": "in Monday at July",
        "correctedSentence": "The conference will take place on Monday in July.",
        "linguisticExplanation": "Hari menggunakan preposisi on (on Monday), sedangkan bulan tanpa tanggal spesifik menggunakan preposisi in (in July)."
      }
    ]
  },
  {
    "id": "modul-01-subject-pronouns",
    "stageNumber": 1,
    "stageName": "Fase 1: Foundation (CEFR A1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 5,
    "title": "Subjek Inti & Sistem Pronoun: I, You, They, We, He, She, It",
    "subtitle": "Mengenali aktor pembicaraan, pembagian orang ke-1/2/3, dan kasus Subject vs Object",
    "levelBadge": "Fase 1 (A1) · Modul 05",
    "estimatedMinutes": 20,
    "mentalModelIntro": "Dalam bahasa Indonesia, kita terbiasa berucap santai seperti \"Kemarin hujan lebat\" tanpa menyebutkan pelakunya. Namun, bahasa Inggris mewajibkan hadirnya subjek di setiap kalimat. Ketika tidak ada pelaku nyata di alam fisik, mereka menciptakan Dummy Subject (subjek semu) seperti \"It\" untuk cuaca (\"It is raining\") dan \"There\" untuk keberadaan (\"There are three reasons\") agar struktur kalimat tetap berdiri kokoh.\n\nDi modul ini, kamu akan memahami perpindahan peran kata ganti (pronoun) dari pelaku di depan kata kerja (Nominative Case: I, He, She) menjadi penerima aksi di belakang kata kerja atau preposisi (Accusative Case: me, him, her). Kita juga akan membedah etika subjek gabungan seperti \"Dr. Vance and I\" serta menjaga kejelasan kata benda yang dirujuk (anteseden) agar tulisanmu selalu jernih dan berwibawa.",
    "coreConceptSummary": "Bahasa Inggris adalah Non-pro-drop language, artinya bahasa yang mewajibkan subjek hadir secara eksplisit di setiap kalimat. Jika tidak ada pelaku biologis nyata, posisi subjek diisi oleh Dummy Subject (subjek semu seperti \"It\" dan \"There\"). Bentuk kata ganti orang (pronoun) juga wajib menyesuaikan posisinya: gunakan Nominative Case (I, You, They, We, He, She, It) untuk pelaku aksi di depan kata kerja, dan Accusative Case (me, you, them, us, him, her, it) untuk penerima aksi setelah kata kerja atau kata depan (preposisi).\n\nSaat menyusun subjek majemuk (Compound Subject), tempatkan orang lain sebelum dirimu sendiri (\"Dr. Vance and I\", bukan \"Me and Dr. Vance\"). Pastikan pula setiap kata ganti memiliki Anteseden (kata benda asal rujukan) yang jelas dan selaras dalam jumlah maupun jenisnya agar pembaca tidak bingung.",
    "decisionTree": [
      {
        "step": "Langkah 1: Identifikasi Posisi Pronoun",
        "question": "Apakah kata ganti berada sebelum Main Verb (sebagai pelaku) atau setelah Verb/Preposisi (sebagai penerima)?",
        "branches": [
          {
            "condition": "Sebelum Verb (Pelaku)",
            "outcome": "Gunakan Subject Pronoun (I, You, They, We, He, She, It)",
            "rule": "Contoh: She analyzes the data."
          },
          {
            "condition": "Setelah Verb / Preposisi (Penerima)",
            "outcome": "Gunakan Object Pronoun (me, you, them, us, him, her, it)",
            "rule": "Contoh: The professor called her; send it to us."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "Me and John went to the laboratory.",
      "standard": "John and I went to the laboratory.",
      "academicHigh": "The primary investigator and I conducted the laboratory analysis.",
      "analysis": "Dalam ragam formal/akademik, saat menggabungkan diri sendiri dengan orang lain pada posisi subjek, selalu sebutkan pihak lain terlebih dahulu dan gunakan pronoun \"I\" (bukan \"Me\")."
    },
    "canDoChecklist": [
      "Mampu membedakan orang ke-1, 2, dan 3 tunggal maupun jamak secara instan.",
      "Tidak pernah lagi menggunakan Object Pronoun di posisi subjek (e.g. Her is a doctor ❌).",
      "Mampu menyusun frasa subjek majemuk secara sopan dan baku (e.g. My colleague and I)."
    ],
    "pocketAxioms": [
      "Prinsip Subjek: Tidak ada kalimat tanpa subjek dalam bahasa Inggris (kecuali kalimat perintah/imperative).",
      "Prinsip Urutan Kesopanan: Tempatkan orang lain sebelum \"I\" pada subjek gabungan (Dr. Vance and I)."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Taksonomi Kasus Gramatikal: Nominative vs Accusative Case",
        "explanation": "Bayangkan sebuah drama panggung di mana aktor dan korban memiliki kostum yang berbeda. Dalam tata bahasa Inggris, kata ganti orang (Personal Pronouns) masih memakai 'kostum' yang berbeda tergantung peran mereka, sesuatu yang kita sebut Case System. Jika mereka menjadi aktor yang melakukan aksi (Nominative Case seperti I, You, He, She), posisinya kokoh di depan sebagai subjek. Tapi coba perhatikan saat mereka menjadi pihak yang menerima aksi atau objek (Accusative Case seperti me, you, him, her), bentuknya otomatis berubah. Perubahan wujud inilah yang menjadi fondasi awal menyusun kalimat bahasa Inggris yang tepat.",
        "formula": "Nominative Pronoun (Subject) + Finite Verb + Accusative Pronoun (Direct/Indirect Object) / Preposition + Accusative Pronoun",
        "examples": [
          {
            "sentence": "They evaluated the methodology carefully before submitting the manuscript.",
            "translation": "Mereka mengevaluasi metodologi tersebut dengan teliti sebelum mengirimkan manuskrip.",
            "note": "They = Kasus Nominatif (Subjek Pelaku verba evaluated)."
          },
          {
            "sentence": "The senior director assigned the international research grant to them.",
            "translation": "Direktur senior memberikan dana penelitian internasional tersebut kepada mereka.",
            "note": "them = Kasus Akusatif setelah preposisi to."
          },
          {
            "sentence": "Between you and me, the current economic projection is overly optimistic.",
            "translation": "Di antara kita berdua, proyeksi ekonomi saat ini terlalu optimis.",
            "note": "you and me = Kasus Akusatif wajib karena diatur oleh preposisi Between."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Me and him investigated the chemical sample yesterday.",
          "correctSentence": "He and I investigated the chemical sample yesterday.",
          "linguisticReason": "Kata \"Me\" dan \"him\" adalah kata ganti kasus akusatif/objek. Menggunakannya di posisi subjek sebelum verba \"investigated\" melanggar kaidah penataan kasus sintaksis bahasa Inggris baku."
        }
      },
      {
        "stepNumber": "02",
        "title": "Ekspletif & Dummy Subject (\"It\" dan \"There\")",
        "explanation": "Dalam bahasa Indonesia, kita biasa santai bilang \"Lagi hujan nih\" tanpa perlu repot mencari siapa pelakunya. Nah, bahasa Inggris itu sangat kaku soal aturan ini; setiap kalimat wajib punya subjek yang mengisi kursi kosong, meski tidak ada pelaku aslinya. Untuk menyiasati hal ini, digunakanlah subjek 'palsu' atau Expletive Subject seperti 'It' untuk membicarakan cuaca, waktu, atau jarak. Ingat juga penggunaan 'There' ketika kamu hanya ingin menyatakan keberadaan sesuatu. Jadi, subjek palsu ini sebenarnya adalah pahlawan tanpa tanda jasa yang membuat kalimatmu sah secara tata bahasa.",
        "formula": "It + is/was + [Adjective/Noun Complement] + [that-clause / to-infinitive] | There + is/are/was/were + [Noun Phrase]",
        "examples": [
          {
            "sentence": "It is imperative to maintain rigorous experimental controls throughout the trial.",
            "translation": "Sangat penting untuk menjaga kontrol eksperimental yang ketat sepanjang uji coba.",
            "note": "It = Dummy subject formal yang mengantisipasi klausa infinitif to maintain..."
          },
          {
            "sentence": "It rained continuously across the northern hemisphere during the monsoon season.",
            "translation": "Hujan turun terus-menerus di belahan bumi utara selama musim hujan.",
            "note": "It = Meteorologikal dummy subject (tidak ada agen biologis)."
          },
          {
            "sentence": "There are significant discrepancies between the theoretical model and empirical telemetry.",
            "translation": "Terdapat perbedaan signifikan antara model teoritis dan telemetri empiris.",
            "note": "There = Ekspletif eksistensial yang mengenalkan subjek sejati (significant discrepancies)."
          }
        ],
        "commonPitfall": "Menerjemahkan kalimat bahasa Indonesia secara literal tanpa menyertakan ekspletif, seperti \"Is important to analyze the data\" alih-alih \"It is important to analyze the data\"."
      },
      {
        "stepNumber": "03",
        "title": "Urutan Kesopanan & Kasus pada Subjek Majemuk (Compound Subjects)",
        "explanation": "Coba bayangkan kamu dan temanmu memenangkan sebuah lomba; rasanya lebih sopan jika kamu menyebut nama temanmu dulu, bukan? Konvensi kesopanan ini juga berlaku ketat dalam bahasa Inggris ketika kamu menggabungkan dua subjek dengan kata 'and'. Selain menyebut pihak lain sebelum diri sendiri, kamu juga wajib menjaga Integritas Kasus, artinya kata ganti (pronoun) harus tetap konsisten berbentuk subjek (nominatif). Cara paling jitu untuk memvalidasinya adalah dengan membuang sementara nama temanmu, dan dengarkan apakah kata ganti untuk dirimu terdengar janggal jika dibaca sendirian.",
        "formula": "[Noun/Name/Third Person Pronoun] + and + I + [Finite Verb]",
        "examples": [
          {
            "sentence": "Professor Vance and I collaborated on the peer-reviewed meta-analysis.",
            "translation": "Profesor Vance dan saya berkolaborasi dalam meta-analisis yang ditelaah sejawat.",
            "note": "Uji eliminasi: \"I collaborated\" (Benar), bukan \"Me collaborated\" (Salah)."
          },
          {
            "sentence": "The scholarship committee notified my colleague and me regarding the symposium.",
            "translation": "Komite beasiswa memberitahu kolega saya dan saya mengenai simposium tersebut.",
            "note": "Di posisi objek verba notified: \"notified me\" (Kasus Akusatif baku)."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "My brother and me went to London last summer.",
          "correctSentence": "My brother and I went to London last summer.",
          "linguisticReason": "Jika \"My brother\" dihilangkan, kalimat menjadi \"Me went to London\" yang merupakan kesalahan utama kasus objek di posisi subjek."
        }
      },
      {
        "stepNumber": "04",
        "title": "Kohesi Anafora & Pronoun Referencing dalam Retorika Akademik",
        "explanation": "Dalam penulisan akademik, kata ganti berperan sebagai rujukan anaforis (anaphoric reference) yang mengacu kembali pada kata benda sebelumnya (antecedent noun). Dua kekeliruan yang sering menurunkan kejelasan tulisan adalah ketidakcocokan jumlah antara kata ganti dan kata benda rujukannya (pronoun-antecedent disagreement) serta rujukan yang terlalu samar (vague pronoun reference). Pastikan setiap kata ganti memiliki acuan yang jelas dan tunggal pada kalimat sebelumnya.",
        "formula": "Antecedent Noun (Tunggal/Jamak) ----[Kesesuaian Fitur Gramatikal]----> Anaphoric Pronoun",
        "examples": [
          {
            "sentence": "When an applicant submits an incomplete dossier, the admissions office will return it immediately.",
            "translation": "Ketika seorang pelamar mengirimkan berkas yang tidak lengkap, kantor penerimaan akan mengembalikannya segera.",
            "note": "it merujuk secara tunggal dan presisi ke dossier."
          },
          {
            "sentence": "The researchers calibrated the optical sensors before they initiated the particle collision sequence.",
            "translation": "Para peneliti mengalibrasi sensor optik sebelum mereka memulai urutan tabrakan partikel.",
            "note": "they merujuk jelas ke The researchers, bukan the sensors."
          }
        ],
        "commonPitfall": "Menggunakan \"they\" secara ambigu tanpa anteseden jelas dalam esai formal, seperti \"They say that smoking is dangerous\" alih-alih menyebutkan sumbernya secara formal: \"Medical authorities assert that smoking is hazardous\"."
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penataan referensi pronoun yang presisi (pronoun referencing) adalah syarat mutlak untuk meraih skor 8.0+ pada kriteria Coherence & Cohesion di Writing Task 2.",
      "toeflApplication": "Section Reading TOEFL iBT secara berkala menguji pertanyaan \"The word 'they' in paragraph 2 refers to...\".",
      "scoringImpact": "Mencegah ambiguitas rujukan pronoun menghindari pemotongan skor koherensi hingga 1.0 band."
    },
    "goldenRules": [
      "Gunakan Subject Pronoun (I, He, She, We, They) murni hanya sebelum kata kerja.",
      "Gunakan Object Pronoun (Me, Him, Her, Us, Them) setelah kata kerja atau setelah preposisi (between you and me).",
      "Jangan pernah meninggalkan kalimat tanpa subjek (hindari Is obvious that... ❌, gunakan It is obvious that... ✔)."
    ],
    "questions": [
      {
        "id": "q-m01-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "_____ and Dr. Aris analyzed the epidemiological data before submitting the report.",
        "options": [
          "She",
          "Her",
          "Hers",
          "Herself"
        ],
        "correctAnswer": "She",
        "explanation": "Posisi sebelum kata kerja \"analyzed\" adalah posisi Subjek majemuk, sehingga membutuhkan Subject Pronoun \"She\".",
        "ruleReference": "Modul 01: Subject Pronouns"
      },
      {
        "id": "q-m01-2",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "The committee distributed the finalized research guidelines to Dr. Vance and _____.",
        "options": [
          "I",
          "me",
          "myself",
          "mine"
        ],
        "correctAnswer": "me",
        "explanation": "Setelah preposisi \"to\", seluruh kata ganti yang menyusul harus berstatus Object Pronoun (\"to Dr. Vance and me\").",
        "ruleReference": "Modul 01: Object Pronouns after Prepositions"
      },
      {
        "id": "q-m01-3",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "Between you and _____, the proposed environmental policy requires substantial restructuring.",
        "options": [
          "I",
          "me",
          "he",
          "we"
        ],
        "correctAnswer": "me",
        "explanation": "\"Between\" adalah preposisi. Preposisi mewajibkan Object Pronoun (\"Between you and me\", bukan \"Between you and I\").",
        "ruleReference": "Modul 01: Prepositional Objects"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-m01-1",
        "flawedSentence": "Me and my supervisor discussed the laboratory findings yesterday.",
        "flawLocation": "Me",
        "correctedSentence": "My supervisor and I discussed the laboratory findings yesterday.",
        "linguisticExplanation": "\"Me\" adalah Object Pronoun yang tidak sah menduduki posisi subjek. Bentuk baku adalah menempatkan orang lain terlebih dahulu diikuti \"I\"."
      },
      {
        "id": "ec-m01-2",
        "flawedSentence": "Is crucial to conduct clinical trials before approving the vaccine.",
        "flawLocation": "Is crucial",
        "correctedSentence": "It is crucial to conduct clinical trials before approving the vaccine.",
        "linguisticExplanation": "Bahasa Inggris adalah bahasa non-pro-drop. Kalimat wajib diawali dummy subject \"It\" (It is crucial...)."
      }
    ],
    "prerequisite": "Modul 04 (Angka, Waktu, Warna & Penempatan Kata Sifat (Adjective + Noun))"
  },
  {
    "id": "modul-02-to-be-foundations",
    "stageNumber": 1,
    "stageName": "Fase 1: Foundation (CEFR A1)",
    "categoryKey": "Sentence Architecture",
    "moduleNumber": 6,
    "title": "Kata Kerja To Be (Am, Is, Are, Was, Were) & Kalimat Nominal vs Verbal",
    "subtitle": "Membangun kalimat nominal pertama (identitas, sifat, lokasi) dan memisahkannya dari kalimat verbal aktif",
    "levelBadge": "Fase 1 (A1) · Modul 06",
    "estimatedMinutes": 25,
    "mentalModelIntro": "Bayangkan sakelar listrik yang menyambungkan arus agar lampu menyala. Dalam bahasa Inggris, To Be adalah sakelar tersebut. Bahasa Indonesia bisa langsung menyandingkan subjek dan kata sifat: \"Dia pintar\" atau \"Kopi ini panas\". Namun bahasa Inggris menganggap kalimat tanpa kata kerja sebagai kalimat buntung (Sentence Fragment). Di sinilah To Be hadir sebagai Copula (kata kerja penghubung) yang bertindak seperti tanda sama dengan (=) untuk merekatkan subjek dengan sifat atau identitasnya.\n\nDi modul ini, kita akan melepaskan Zero Copula Trap, yaitu kebiasaan keliru menghilangkan To Be karena terbiasa dengan pola bahasa Indonesia. Kamu akan memetakan perubahan bentuk To Be di masa kini (am, is, are) dan masa lampau (was, were), serta memahami perannya sebagai kata kerja bantu (auxiliary) untuk menyatakan aksi yang sedang berlangsung maupun membentuk kalimat pasif.",
    "coreConceptSummary": "To Be berfungsi sebagai Copula (kata kerja penghubung) yang merekatkan subjek dengan Subject Complement (pelengkap subjek berupa kata sifat, kata benda profesi, atau lokasi) tanpa menyatakan tindakan fisik. To Be memiliki 8 bentuk infleksi morfologis (perubahan wujud kata): be, am, is, are (masa kini), was, were (masa lampau), serta being dan been.\n\nSelain menjadi penghubung kalimat nominal, To Be juga bertindak sebagai Auxiliary Verb (kata kerja bantu) bersama kata kerja -ing untuk aksi yang sedang berlangsung, dan bersama kata kerja bentuk ketiga (V3) untuk kalimat pasif. Ingat hukum pemisahannya: jika kalimat sudah memiliki kata kerja aksi murni, To Be dilarang hadir (katakan \"She agrees\", bukan \"She is agree\").",
    "decisionTree": [
      {
        "step": "Langkah 1: Tentukan Keberadaan Kata Kerja Aksi",
        "question": "Apakah predikat kalimat menyatakan tindakan/aksi fisik/mental (e.g. study, write, analyze) atau sekadar status/kondisi/posisi (e.g. ready, researcher, in lab)?",
        "branches": [
          {
            "condition": "Aksi / Tindakan (Verbal)",
            "outcome": "Gunakan Kata Kerja Murni langsung (S + Verb). JANGAN pakai To Be!",
            "rule": "Contoh: He works at Oxford (BUKAN: He is work)."
          },
          {
            "condition": "Status / Sifat / Posisi (Nominal)",
            "outcome": "Wajib gunakan bentuk To Be yang sesuai subjek dan tenses (S + To Be + Complement).",
            "rule": "Contoh: He is ready; They were in the laboratory."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "The project is in progress now.",
      "standard": "The project is currently underway.",
      "academicHigh": "The experimental protocol is currently operative and under rigorous observation.",
      "analysis": "Dalam ragam akademik tinggi, To Be menghubungkan subjek dengan Subject Complement berbobot formal tinggi."
    },
    "canDoChecklist": [
      "Mampu memilih bentuk To Be yang tepat untuk 7 subjek dasar di masa kini (Am, Is, Are) dan lampau (Was, Were).",
      "Menghilangkan 100% kesalahan meletakkan To Be sebelum Base Verb (She is agree ❌ -> She agrees ✔).",
      "Mengenali peran To Be sebagai Auxiliary pada Continuous Tense dan Passive Voice."
    ],
    "pocketAxioms": [
      "Hukum Pemisahan Verbal-Nominal: Jika ada kata kerja aksi dasar, To Be dilarang hadir (He reads, BUKAN He is read).",
      "Hukum Subject Complement: Kata setelah To Be menerangkan kondisi atau identitas subjek."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Peran Kopula (Copular Verb) & Predikatif Kalimat",
        "explanation": "Bayangkan sebuah jembatan kokoh yang sekadar menghubungkan dua daratan tanpa melakukan aksi apa pun. Itulah fungsi utama To Be sebagai 'Kopula', sebuah kata dari bahasa Latin yang memang berarti pengikat. Alih-alih menunjukkan aksi seperti memukul atau berlari, kopula hanya menghubungkan Subjek dengan penjelasnya (Subject Complement), entah itu kata sifat, kata benda, atau keterangan. Ingat, karena dia bukan kata kerja aksi, kopula tidak pernah memiliki objek penderita, melainkan hanya cermin yang memantulkan kembali identitas sang subjek.",
        "formula": "Subject + To Be (Kopula) + Subject Complement [Adjective / Noun / Prepositional Phrase]",
        "examples": [
          {
            "sentence": "The theoretical hypothesis is valid under specific laboratory conditions.",
            "translation": "Hipotesis teoretis tersebut valid di bawah kondisi laboratorium tertentu.",
            "note": "is menghubungkan subjek The theoretical hypothesis dengan adjektiva valid."
          },
          {
            "sentence": "Dr. Aris was a distinguished professor of bioethics at Oxford.",
            "translation": "Dr. Aris adalah seorang profesor bioetika terkemuka di Oxford.",
            "note": "was menghubungkan subjek dengan frasa nomina a distinguished professor."
          },
          {
            "sentence": "The research artifacts are in the primary archive.",
            "translation": "Artefak penelitian tersebut berada di arsip utama.",
            "note": "are menghubungkan subjek dengan lokasi preposisional in the primary archive."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The experimental method very innovative.",
          "correctSentence": "The experimental method is very innovative.",
          "linguisticReason": "Bahasa Indonesia memperbolehkan predikasi adjektiva secara langsung (Metode tersebut sangat inovatif), namun bahasa Inggris mewajibkan kopula \"is\" untuk membentuk predikat finitis yang sah."
        }
      },
      {
        "stepNumber": "02",
        "title": "Matriks Dimensi Waktu & Keselarasan Subjek (Subject-Verb Agreement pada To Be)",
        "explanation": "Coba perhatikan bagaimana bunglon bisa berubah warna menyesuaikan tempatnya berpijak. To Be adalah kata kerja paling ireguler dalam bahasa Inggris karena ia berubah wujud tergantung pada dua hal: waktu kejadian (Tense) dan jumlah subjeknya. Di masa sekarang, ia membelah diri menjadi 'am' untuk I, 'is' untuk si tunggal He/She/It, dan 'are' untuk kawanan jamak You/We/They. Saat ditarik ke masa lalu, wujudnya menyusut hanya menjadi 'was' dan 'were', memaksa kamu untuk selalu waspada menyelaraskan subjek dan waktunya.",
        "formula": "Present: I am | He/She/It is | You/We/They are || Past: I/He/She/It was | You/We/They were",
        "examples": [
          {
            "sentence": "The empirical evidence is conclusive.",
            "translation": "Bukti empiris tersebut bersifat konklusif.",
            "note": "Evidence adalah uncountable noun tunggal, sehingga mewajibkan \"is\" (bukan \"are\")."
          },
          {
            "sentence": "The preliminary survey results were released yesterday.",
            "translation": "Hasil survei pendahuluan dirilis kemarin.",
            "note": "results adalah plural noun lampau, sehingga mewajibkan \"were\"."
          }
        ],
        "commonPitfall": "Menggunakan \"are\" setelah kata benda tak dapat dihitung (uncountable), seperti \"The information are accurate ❌\" alih-alih \"The information is accurate ✔\"."
      },
      {
        "stepNumber": "03",
        "title": "To Be sebagai Auxiliary Verb: Aspek Kontinu & Pasif",
        "explanation": "Di dunia kerja, seorang manajer utama terkadang harus turun tangan menjadi asisten untuk proyek khusus. To Be pun demikian; selain menjadi kata kerja utama (Kopula), ia sangat sering mengambil peran sebagai kata kerja bantu (Auxiliary Verb). Bayangkan saat kamu ingin menceritakan kejadian yang sedang berlangsung (Aspek Kontinu), To Be akan bergandengan tangan dengan kata kerja -ing. Lebih jauh lagi, ketika kamu ingin mengubah kalimat menjadi pasif, To Be akan berkolaborasi dengan kata kerja bentuk ketiga (V3) untuk mengangkat sang objek menjadi bintang utama.",
        "formula": "Continuous Aspect: To Be + [Verb-ing] | Passive Voice: To Be + [Past Participle / V3]",
        "examples": [
          {
            "sentence": "The epidemiology team is investigating the novel pathogen.",
            "translation": "Tim epidemiologi sedang menyelidiki patogen baru tersebut.",
            "note": "is = Auxiliary Verb pengusung aspek Continuous."
          },
          {
            "sentence": "The comprehensive report was published by the World Health Organization.",
            "translation": "Laporan komprehensif tersebut diterbitkan oleh Organisasi Kesehatan Dunia.",
            "note": "was = Auxiliary Verb pengusung Passive Voice bersama past participle published."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Zero Copula Transfer Trap & Analisis Interferensi L1",
        "explanation": "Kita orang Indonesia sangat terbiasa mengatakan 'Dia cantik' atau 'Mereka mahasiswa' secara langsung tanpa kata penghubung apa pun. Kesalahan umum perbedaan bahasa inilah yang sering membuat kita lupa memasukkan To Be, sebuah fenomena berbahaya yang disebut 'Zero Copula'. Karena bahasa Indonesia tidak mewajibkan kopula di depan kata sifat atau kata benda, otak kita sering menerjemahkannya mentah-mentah ke bahasa Inggris. Untuk lepas dari kebiasaan ini, kamu perlu membangun insting baru: selalu periksa apakah setiap klausamu sudah memiliki kata kerja (finite verb) yang berdetak di dalamnya.",
        "formula": "Pemeriksaan Sintaksis: Apakah kalimat memiliki Main Verb? Jika tidak ada verba aksi, WAJIB ada To Be!",
        "examples": [
          {
            "sentence": "The participants are enthusiastic about the new curriculum.",
            "translation": "Para peserta antusias mengenai kurikulum baru tersebut.",
            "note": "Wajib menyertakan \"are\" sebelum kata sifat enthusiastic."
          },
          {
            "sentence": "She is currently in Geneva for the international conference.",
            "translation": "Dia saat ini berada di Jenewa untuk konferensi internasional.",
            "note": "Wajib menyertakan \"is\" sebelum frasa keterangan tempat in Geneva."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The results ready for publication.",
          "correctSentence": "The results are ready for publication.",
          "linguisticReason": "Penghilangan \"are\" menghasilkan kalimat tanpa predikat finitis (Sentence Fragment), salah satu kesalahan paling dihindari dalam penilaian tata bahasa akademik."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Kesalahan kalimat nominal (They are agree, He is work) langsung mendegradasi skor Grammatical Range & Accuracy di bawah Band 6.0.",
      "toeflApplication": "Structure & Written Expression TOEFL secara rutin menimbulkan kekeliruan peserta dengan kalimat yang kehilangan To Be atau kelebihan To Be liar.",
      "scoringImpact": "Menjamin kebersihan struktur predikat fondasi mutlak."
    },
    "goldenRules": [
      "Gunakan To Be hanya bila kalimat diikuti Adjective, Noun, atau Prepositional Phrase pada kalimat sederhana.",
      "Bila ada kata kerja tindakan (agree, believe, study, work), gunakan verb tersebut langsung tanpa To Be.",
      "Gunakan To Be + Verb-ing hanya bila aksi sedang berlangsung (Continuous Aspect)."
    ],
    "questions": [
      {
        "id": "q-m02-1",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "The statistical conclusions _____ consistent with previous empirical findings.",
        "options": [
          "is",
          "are",
          "be",
          "being"
        ],
        "correctAnswer": "are",
        "explanation": "Subjek \"The statistical conclusions\" adalah jamak (plural), sehingga membutuhkan To Be jamak \"are\".",
        "ruleReference": "Modul 02: Plural Subject with To Be"
      },
      {
        "id": "q-m02-2",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Many scholars in the department _____ with the proposed ethical framework.",
        "options": [
          "are agree",
          "agree",
          "is agreeing",
          "are agreed"
        ],
        "correctAnswer": "agree",
        "explanation": "\"Agree\" adalah kata kerja statif/verbal. Kalimat verbal murni tidak memerlukan To Be \"are\". Jawaban benar adalah \"agree\".",
        "ruleReference": "Modul 02: Verbal vs Nominal Distinction"
      },
      {
        "id": "q-m02-3",
        "category": "Sentence Architecture",
        "difficulty": "Lanjutan",
        "question": "Neither the lead investigator nor his assistants _____ present during the initial equipment calibration.",
        "options": [
          "was",
          "were",
          "is",
          "are"
        ],
        "correctAnswer": "were",
        "explanation": "Pada korelasi \"Neither... nor...\", To Be lampau menyesuaikan subjek terdekat yaitu \"his assistants\" (jamak) -> \"were\".",
        "ruleReference": "Modul 02: Subject-Verb Proximity Rule"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m02-2",
        "flawedSentence": "The result of the comprehensive blood tests are normal.",
        "flawLocation": "are normal",
        "correctedSentence": "The result of the comprehensive blood tests is normal.",
        "linguisticExplanation": "Head Noun dari subjek kalimat adalah \"The result\" (tunggal), bukan \"blood tests\" yang berada di dalam prepositional phrase. To Be yang tepat adalah \"is\".",
        "acceptedVariations": [
          "The results of the comprehensive blood tests are normal."
        ]
      },
      {
        "id": "ec-m02-1",
        "flawedSentence": "The senior engineer is understand the complexities of the quantum algorithm.",
        "flawLocation": "is understand",
        "correctedSentence": "The senior engineer understands the complexities of the quantum algorithm.",
        "linguisticExplanation": "\"Understand\" adalah kata kerja mental. Dilarang menyematkan To Be \"is\" di depan kata kerja dasar."
      }
    ],
    "prerequisite": "Modul 05 (Subjek Inti & Sistem Pronoun)"
  },
  {
    "id": "modul-05-subject-verb-agreement-fundamental",
    "stageNumber": 1,
    "stageName": "Fase 1: Foundation (CEFR A1)",
    "categoryKey": "Sentence Architecture",
    "moduleNumber": 7,
    "title": "Simple Present & Kesesuaian Subjek-Predikat Dasar (-s/-es)",
    "subtitle": "Menyelaraskan subjek tunggal vs jamak, aturan ejaan akhiran -s/-es, dan pola kebiasaan harian Simple Present",
    "levelBadge": "Fase 1 (A1) · Modul 07",
    "estimatedMinutes": 25,
    "mentalModelIntro": "Bayangkan sebuah orkestra simfoni di mana setiap alat musik harus memainkan tangga nada kunci yang sama agar terdengar selaras. Bahasa Indonesia memperlakukan kata kerja dengan santai: \"Dia membaca\" dan \"Mereka membaca\". Namun, bahasa Inggris menuntut harmoni nada mutlak antara pelaku dan aksinya melalui Subject-Verb Agreement. Menambahkan akhiran -s/-es pada kata kerja tunggal di masa kini adalah cara mengunci keharmonisan tersebut.\n\nDi modul ini, kita akan melatih kejelian intuisimu menembus The Proximity Trap (Kesalahan umum Proksimitas), yaitu kecenderungan keliru menyelaraskan kata kerja dengan kata benda terdekat di dalam frasa sisipan penjelas, alih-alih berfokus pada Head Noun (kata benda inti) di awal kalimat. Kamu juga akan menguasai perilaku kata ganti tak tentu (Indefinite Pronouns) seperti everyone yang selalu berstatus tunggal.",
    "coreConceptSummary": "Subject-Verb Agreement adalah aturan keselarasan mutlak antara jumlah subjek dan bentuk kata kerjanya: subjek tunggal orang ketiga di masa kini (He, She, It, atau satu benda) wajib menggunakan kata kerja berakhiran -s/-es (\"The student analyzes\"), sedangkan subjek jamak (They, We) dan subjek I/You menggunakan kata kerja dasar tanpa -s (\"The students analyze\").\n\nWaspadalah terhadap The Proximity Trap (Kesalahan umum Proksimitas), yaitu kesalahan menyelaraskan kata kerja dengan kata benda terdekat di dalam frasa sisipan (seperti along with, as well as, atau frasa preposisi), padahal subjek sejatinya adalah Head Noun (kata benda inti di awal kalimat). Kata ganti tak tentu seperti everyone, each, dan nobody selalu dianggap tunggal dan wajib mengambil kata kerja berakhiran -s.",
    "decisionTree": [
      {
        "step": "Langkah 1: Cek Jumlah dan Orang Subjek",
        "question": "Apakah subjek berupa orang ketiga tunggal (He, She, It, Tunggal) dalam Simple Present Tense?",
        "branches": [
          {
            "condition": "Ya (Tunggal: He/She/It/The author)",
            "outcome": "Wajib tambahkan akhiran -s/-es pada kata kerja!",
            "rule": "Contoh: The author emphasizes the importance of data."
          },
          {
            "condition": "Tidak (Jamak atau I/You)",
            "outcome": "Gunakan kata kerja dasar polos tanpa -s/-es.",
            "rule": "Contoh: The authors emphasize the importance of data."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "Everyone know that air pollution is bad.",
      "standard": "Everyone knows that air pollution is hazardous.",
      "academicHigh": "Scholarly consensus affirms that atmospheric particulates present substantial public health hazards.",
      "analysis": "Kata ganti tak tentu \"Everyone / Everybody\" secara gramatikal berstatus TUNGGAL dan wajib menggunakan verb berakhiran -s (knows)."
    },
    "canDoChecklist": [
      "Mampu menerapkan akhiran -s/-es pada Simple Present tanpa pernah terlupa.",
      "Memahami aturan ejaan konsonan + y -> -ies vs vokal + y -> -ys (e.g. studies vs plays).",
      "Mengenali subjek tunggal dengan kata ganti tak tentu (Everyone, Each, Nobody) yang menuntut verb berakhiran -s."
    ],
    "pocketAxioms": [
      "Prinsip S: Jika subjeknya tunggal, kata kerjanya yang memakai akhiran -S (He workS, They work).",
      "Prinsip Indefinite: Everyone, Somebody, Each, Neither secara gramatikal selalu TUNGGAL."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Kaidah Inti Concord Singular/Plural & Infleksi Akhiran -s/-es",
        "explanation": "Coba perhatikan sebuah paradoks unik yang sering menimbulkan kekeliruan pemula: dalam bahasa Inggris, tanda -s itu punya dua fungsi yang berkebalikan. Jika ia menempel pada kata benda, itu artinya mereka jamak, tapi anehnya, jika tanda -s menempel pada kata kerja (seperti analyzes atau is), itu justru penanda subjek tunggal! Keselarasan harmoni inilah yang disebut Concord, di mana kata kerja harus selalu taat pada jumlah Subjek Inti (Head Noun). Ingat, verba dilarang keras sekadar menyamakan bentuk dengan kata benda mana pun yang kebetulan numpang lewat di dekatnya.",
        "formula": "Singular Subject + Verb[-s/-es] | Plural Subject + Verb[Base Form]",
        "examples": [
          {
            "sentence": "The primary hypothesis requires further empirical validation.",
            "translation": "Hipotesis utama tersebut membutuhkan validasi empiris lebih lanjut.",
            "note": "hypothesis (tunggal) -> requires (-s)."
          },
          {
            "sentence": "These statistical methodologies require comprehensive peer review.",
            "translation": "Metodologi statistik ini membutuhkan penelaahan sejawat yang komprehensif.",
            "note": "methodologies (jamak) -> require (tanpa -s)."
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Frasa Penyela (Intervening Phrases) & The Proximity Trap",
        "explanation": "Bayangkan kamu sedang menatap seorang tokoh penting, tapi pandanganmu terhalang oleh pengawal yang berdiri di depannya. Inilah 'Kesalahan umum Proksimitas' (The Proximity Trap), kesalahan utama di mana penulis malah menyelaraskan kata kerja dengan kata benda di dalam frasa penyela (seperti along with, as well as). Padahal, frasa-frasa pengecoh ini sama sekali tidak mengubah jumlah subjek utama yang sesungguhnya. Mata tata bahasamu harus tajam menembus pengawal ini untuk menemukan subjek sejati yang bersandar di awal kalimat.",
        "formula": "[HEAD NOUN (Subjek Sejati)] + [Frasa Penyela: as well as / together with / along with ...] + [VERB SESUAI HEAD NOUN]",
        "examples": [
          {
            "sentence": "The lead investigator, along with three graduate assistants, has published the seminal paper.",
            "translation": "Peneliti utama, bersama dengan tiga asisten pascasarjana, telah menerbitkan makalah penting itu.",
            "note": "Subjek sejati adalah The lead investigator (tunggal), sehingga verba wajib HAS (bukan have)."
          },
          {
            "sentence": "The causes of this widespread economic instability are multifaceted.",
            "translation": "Penyebab-penyebab dari ketidakstabilan ekonomi yang meluas ini bersifat multifaset.",
            "note": "Subjek sejati adalah The causes (jamak), sehingga verba wajib ARE."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The professor, together with her students, were present at the summit.",
          "correctSentence": "The professor, together with her students, was present at the summit.",
          "linguisticReason": "Frasa \"together with her students\" hanyalah frasa preposisional penjelas, bukan subjek gramatikal majemuk. Subjek gramatikal tetap tunggal \"The professor\" -> was."
        }
      },
      {
        "stepNumber": "03",
        "title": "Indefinite Pronouns: Singular Absolut vs Distributive Concord",
        "explanation": "Pernah merasa kalau memikirkan kata 'semua orang' (Everyone) itu terbayang seperti kerumunan besar yang pastinya jamak? Buang jauh-jauh bayangan itu saat menulis esai akademik. Pronoun tak tentu (Indefinite Pronouns) yang berakhiran -one, -body, atau -thing secara hukum preskriptif dikunci mati sebagai entitas TUNGGAL. Artinya, sekumpulan besar 'Everybody' atau 'Somebody' tetap dihitung sebagai satu kesatuan utuh, sehingga selalu mewajibkan kata kerja tunggal yang berakhiran -s.",
        "formula": "Everyone / Each / Neither / Either of [Plural Noun] + [SINGULAR VERB (-s)]",
        "examples": [
          {
            "sentence": "Each of the experimental parameters was calibrated according to ISO standards.",
            "translation": "Masing-masing dari parameter eksperimental tersebut dikalibrasi sesuai standar ISO.",
            "note": "Each of the parameters -> was (tunggal)."
          },
          {
            "sentence": "Neither of the proposed solutions addresses the root cause of urban congestion.",
            "translation": "Tak satu pun dari solusi yang diusulkan itu mengatasi akar penyebab kemacetan perkotaan.",
            "note": "Neither of the solutions -> addresses (tunggal)."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Kuantifier Fraksional & Subjek Inversi Ekspletif (There is/are)",
        "explanation": "Aturan bahasa kadang menuntut kita untuk sedikit fleksibel, terutama saat berhadapan dengan ukuran pecahan atau porsi (Fractional Quantifiers) seperti 'all of' atau 'majority of'. Di sini, nasib kata kerja ditentukan sepenuhnya oleh kata benda yang mengikutinya di belakang: apakah ia bisa dihitung atau tidak. Lebih menantang lagi pada konstruksi 'There is / There are', coba perhatikan, posisinya terbalik; alih-alih di depan, subjek gramatikal aslinya justru bersembunyi persis SETELAH kata kerja kopula.",
        "formula": "There + is/was + [Singular/Uncountable Noun] | There + are/were + [Plural Noun Phrase]",
        "examples": [
          {
            "sentence": "Two-thirds of the Amazon rainforest is vulnerable to climate degradation.",
            "translation": "Dua pertiga dari hutan hujan Amazon rentan terhadap degradasi iklim.",
            "note": "rainforest (uncountable/tunggal) -> is."
          },
          {
            "sentence": "Two-thirds of the survey respondents support renewable energy subsidies.",
            "translation": "Dua pertiga dari responden survei mendukung subsidi energi terbarukan.",
            "note": "respondents (jamak) -> support."
          },
          {
            "sentence": "There are several fundamental reasons why the policy failed.",
            "translation": "Terdapat beberapa alasan mendasar mengapa kebijakan tersebut gagal.",
            "note": "There are + several fundamental reasons (jamak)."
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "Kesalahan Subject-Verb Agreement adalah kesalahan grammar paling sering yang langsung terdeteksi oleh penguji IELTS pada 30 detik pertama membaca esai.",
      "toeflApplication": "Section Written Expression TOEFL menguji S-V agreement yang dipisahkan oleh frasa sisipan preposisi yang panjang.",
      "scoringImpact": "Mencegah penurunan drastis pada kriteria akurasi gramatikal."
    },
    "goldenRules": [
      "Subjek tunggal orang ketiga (He/She/It/The machine) mewajibkan kata kerja berakhiran -s/-es pada Simple Present.",
      "Abaikan frasa preposisi sisipan di antara subjek dan kata kerja saat menentukan tunggal/jamak.",
      "Kata ganti Each, Every, Everyone, Someone, Nobody selalu menuntut kata kerja tunggal berakhiran -s."
    ],
    "questions": [
      {
        "id": "q-m05-1",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "The principal investigator meticulously _____ all raw telemetry before publication.",
        "options": [
          "verify",
          "verifies",
          "verifying",
          "verification"
        ],
        "correctAnswer": "verifies",
        "explanation": "Subjek \"The principal investigator\" adalah tunggal orang ketiga, sehingga kata kerjanya membutuhkan akhiran -ies -> \"verifies\".",
        "ruleReference": "Modul 05: Third-Person Singular -ies Orthography"
      },
      {
        "id": "q-m05-2",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Each of the participating laboratories _____ a standardized calibration protocol.",
        "options": [
          "utilize",
          "utilizes",
          "utilizing",
          "have utilized"
        ],
        "correctAnswer": "utilizes",
        "explanation": "Subjek intinya adalah \"Each\" (tunggal), bukan \"laboratories\" (objek preposisi \"of\"). Maka kata kerja wajib tunggal -> \"utilizes\".",
        "ruleReference": "Modul 05: Indefinite Pronoun Agreement (Each)"
      },
      {
        "id": "q-m05-3",
        "category": "Sentence Architecture",
        "difficulty": "Lanjutan",
        "question": "The implementation of stringent environmental regulations _____ carbon emissions significantly.",
        "options": [
          "reduce",
          "reduces",
          "reducing",
          "have reduced"
        ],
        "correctAnswer": "reduces",
        "explanation": "Subjek sejati adalah \"The implementation\" (tunggal), bukan \"regulations\". Maka verb wajib berakhiran -s -> \"reduces\".",
        "ruleReference": "Modul 05: Intervening Prepositional Phrase Agreement"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m05-2",
        "flawedSentence": "Every student and teacher were present at the annual convocation.",
        "flawLocation": "were present",
        "correctedSentence": "Every student and teacher was present at the annual convocation.",
        "linguisticExplanation": "Subjek yang diawali oleh determiner \"Every\" atau \"Each\", meskipun menggabungkan beberapa nomina dengan \"and\", selalu berstatus tunggal (singular concord) dan menuntut verba \"was\".",
        "acceptedVariations": []
      },
      {
        "id": "ec-m05-1",
        "flawedSentence": "The quality of the chemical reagents determine the accuracy of the experiment.",
        "flawLocation": "determine",
        "correctedSentence": "The quality of the chemical reagents determines the accuracy of the experiment.",
        "linguisticExplanation": "Subjek sejati adalah \"The quality\" (tunggal), bukan \"reagents\". Kata kerja harus diselaraskan menjadi \"determines\"."
      }
    ],
    "prerequisite": "Modul 06 (Kata Kerja To Be (Am, Is, Are, Was, Were) & Kalimat Nominal vs Verbal)"
  },
  {
    "id": "modul-04-do-does-did-operator",
    "stageNumber": 1,
    "stageName": "Fase 1: Foundation (CEFR A1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 8,
    "title": "Fondasi Auxiliary Operator: DO, DOES, DID (Negasi, Tanya, dan Emfasis)",
    "subtitle": "Mekanisme kata kerja bantu pembentuk kalimat negatif, interogatif, penekanan, dan kaidah baku Bare Infinitive",
    "levelBadge": "Fase 1 (A1) · Modul 08",
    "estimatedMinutes": 20,
    "mentalModelIntro": "Bayangkan seorang aktor laga utama yang membutuhkan peran pengganti (stunt double) untuk melakukan adegan berbahaya. Dalam bahasa Inggris, kata kerja aksi biasa seperti write atau analyze tidak bisa membuat kalimat tanya atau menempelkan kata \"not\" seorang diri. Di sinilah trio DO, DOES, dan DID hadir sebagai operator penyelamat melalui mekanisme Do-Support untuk memikul beban teknis tersebut.\n\nBegitu sang operator mengambil alih beban tenses, kata kerja utama kembali beristirahat dalam bentuk Bare Infinitive (kata kerja dasar murni tanpa imbuhan). Di modul ini, kamu akan melatih intuisi bebas dari kesalahan penandaan ganda (Double Marking) serta memanfaatkan Emphatic DO untuk memberikan penekanan retoris yang bertenaga saat mempertegas data risetmu.",
    "coreConceptSummary": "Do-Support adalah mekanisme penyisipan kata bantu DO, DOES, atau DID ketika sebuah kalimat tidak memiliki kata kerja bantu lain untuk menampung partikel negasi \"not\" atau melakukan pembalikan posisi kalimat tanya. Saat operator ini hadir, kata kerja utama wajib berbentuk Bare Infinitive (kata kerja dasar polos tanpa akhiran -s, -es, atau -ed).\n\nHindari kesalahan Double Marking (memberi tanda tenses dua kali seperti \"does not requires ❌\"). Selain itu, DO/DOES/DID dapat disisipkan secara sengaja ke dalam kalimat positif sebagai Emphatic DO untuk memberi penekanan argumentatif yang kuat (\"The tests did corroborate the findings\").",
    "decisionTree": [
      {
        "step": "Langkah 1: Identifikasi Kehadiran Operator Do/Does/Did",
        "question": "Apakah kalimat menggunakan Do, Does, Did, Don't, Doesn't, atau Didn't?",
        "branches": [
          {
            "condition": "Ya, operator hadir",
            "outcome": "Ubah Main Verb kembali ke BARE INFINITIVE murni!",
            "rule": "Contoh: He doesn't work (BUKAN: He doesn't works)."
          },
          {
            "condition": "Tidak, kalimat positif biasa",
            "outcome": "Sesuaikan verb dengan subjek dan tenses.",
            "rule": "Contoh: He works (Present); He worked (Past)."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "He doesn't know anything about it.",
      "standard": "He does not possess relevant knowledge on the subject.",
      "academicHigh": "The preliminary survey does not yield statistically meaningful correlations.",
      "analysis": "Dalam ragam formal/akademis, hindari singkatan (contractions) seperti \"doesn't\", tulis secara utuh \"does not\"."
    },
    "canDoChecklist": [
      "Mampu membentuk kalimat negatif dan tanya pada Simple Present dan Simple Past dengan sempurna.",
      "Tidak pernah lagi menambahkan akhiran -s/-es setelah kata \"does not\" (He does not works ❌ -> He does not work ✔).",
      "Mampu menggunakan Do/Does/Did untuk memberikan penekanan emfatik akademis (The data does show a correlation)."
    ],
    "pocketAxioms": [
      "Hukum Bare Infinitive: DO/DOES/DID menyedot semua imbuhan tenses; kata kerja setelahnya kembali telanjang (V1 murni).",
      "Hukum Formal Akademik: Tulis utuh \"do not\", \"does not\", \"did not\" tanpa disingkat."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Mekanisme Do-Support & Penyelamat Beban Sintaksis",
        "explanation": "Ketika mobilmu mogok, kamu pasti membutuhkan truk derek dari luar untuk menariknya. Nah, prinsip 'Do-Support' dalam bahasa Inggris bekerja persis seperti truk derek penyelamat tersebut. Ketika sebuah kalimat ingin mengatakan \"tidak\" (negasi) atau ingin ditukar menjadi pertanyaan, tapi tidak punya kata kerja bantu bawaan, disisipkanlah verba dummy DO. Ia tidak membawa makna apa-apa secara leksikal, tapi kehadirannya mutlak diperlukan untuk menampung partikel 'not' agar struktur kalimatmu tidak runtuh.",
        "formula": "Negasi: S + do/does/did + NOT + Verb 1 (Bare Infinitive) | Tanya: Do/Does/Did + S + Verb 1?",
        "examples": [
          {
            "sentence": "The experiment does not require radioactive reagents.",
            "translation": "Eksperimen tersebut tidak memerlukan reagen radioaktif.",
            "note": "does not + require (V1 murni)"
          },
          {
            "sentence": "Did the audit team uncover any financial anomalies?",
            "translation": "Apakah tim audit menemukan kejanggalan finansial?",
            "note": "Did + team + uncover (V1 murni)"
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The patient did not responded to the initial treatment.",
          "correctSentence": "The patient did not respond to the initial treatment.",
          "linguisticReason": "Karena \"did not\" sudah menunjukkan masa lampau, kata kerja berikutnya wajib kembali ke bentuk dasar \"respond\" (bukan \"responded\")."
        }
      },
      {
        "stepNumber": "02",
        "title": "Hukum Bare Infinitive & Bahaya Double Marking",
        "explanation": "Dalam dunia efisiensi, tidak ada gunanya mempekerjakan dua orang untuk melakukan satu tanda yang sama (Double Marking). Ketika DID sudah sukses menandai bahwa kejadian itu di masa lampau, atau DOES sudah menanggung beban penanda orang ketiga tunggal, tugas mereka sudah selesai. Akibatnya, kata kerja utama yang mengikuti di belakangnya HARUS tampil apa adanya dalam bentuk murni (Bare Infinitive). Ingat, jangan pernah tambahkan sisipan -ed, akhiran -s, atau awalan 'to' lagi pada kata kerja utamanya.",
        "formula": "DO / DOES / DID + Subject + [BARE INFINITIVE (V1 Polos tanpa -s/-ed/to)]",
        "examples": [
          {
            "sentence": "Does the professor explain the quantum mechanics theorem clearly?",
            "translation": "Apakah profesor tersebut menjelaskan teorema mekanika kuantum dengan jelas?",
            "note": "Does + professor + explain (V1 murni tanpa -s)."
          },
          {
            "sentence": "The software update did not resolve the network latency issues.",
            "translation": "Pembaruan perangkat lunak tidak menyelesaikan masalah latensi jaringan.",
            "note": "did not + resolve (V1 murni tanpa -d/-ed)."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "She does not understands the statistical modeling methodology.",
          "correctSentence": "She does not understand the statistical modeling methodology.",
          "linguisticReason": "Setelah operator \"does not\", akhiran -s pada \"understands\" wajib dicopot menjadi bentuk dasar \"understand\"."
        }
      },
      {
        "stepNumber": "03",
        "title": "Emphatic DO: Menegaskan Kebenaran & Membantah Keraguan",
        "explanation": "Sesekali, kamu pasti ingin menggebrak meja untuk meyakinkan seseorang yang meragukan ucapanmu. Dalam tata bahasa Inggris, menyisipkan kata DO, DOES, atau DID langsung ke dalam kalimat positif deklaratif adalah cara elegan untuk melakukan \"gebrakan\" tersebut (Emphatic Mood). Kehadirannya seketika memberikan penekanan retoris yang sangat kuat. Jadi, saat dosenmu ragu, kamu bisa menggunakan struktur ini untuk membantah keraguan itu dan mempertegas temuanmu dengan telak.",
        "formula": "Subject + [DO / DOES / DID (Emphatic)] + Bare Infinitive + Complement",
        "examples": [
          {
            "sentence": "Although the initial hypothesis was contested, subsequent tests did corroborate the findings.",
            "translation": "Meskipun hipotesis awal sempat diperdebatkan, pengujian lanjutan memang benar-benar menguatkan temuan tersebut.",
            "note": "did corroborate = penegasan fakta masa lalu yang kuat."
          },
          {
            "sentence": "The clinical data does show a statistically significant improvement.",
            "translation": "Data klinis tersebut memang benar-benar menunjukkan perbaikan yang signifikan secara statistik.",
            "note": "does show = penegasan di masa kini."
          }
        ],
        "commonPitfall": "Jangan gunakan Emphatic DO secara berlebihan di setiap kalimat esai; gunakan hanya saat ingin membantah sanggahan atau menegaskan kontras."
      },
      {
        "stepNumber": "04",
        "title": "Main Verb DO vs Auxiliary DO: Konstruksi Kembar",
        "explanation": "Jangan terkecoh, DO ini punya kehidupan ganda yang tak kalah sibuk; selain menjadi asisten, ia juga bisa tampil sebagai kata kerja utama yang maknanya \"melakukan\" atau \"mengerjakan\". Nah, keunikannya muncul ketika si Main Verb DO ini ingin dinegasikan atau dijadikan kalimat tanya. Ia tetap tidak bisa mandiri dan mewajibkan kembarannya, si Auxiliary DO, untuk hadir membantunya. Itulah mengapa kamu akan sering menemukan konstruksi yang seolah berulang seperti 'do not do' atau 'did not do' dalam satu kalimat.",
        "formula": "Negasi Main Verb DO: Subject + [do/does/did not (Aux)] + [do (Main Verb)]",
        "examples": [
          {
            "sentence": "The research team did not do any preliminary field trials.",
            "translation": "Tim peneliti tidak melakukan uji lapangan pendahuluan apa pun.",
            "note": "did not (auxiliary) + do (main verb)."
          },
          {
            "sentence": "Why do they not do the mandatory background checks?",
            "translation": "Mengapa mereka tidak melakukan pemeriksaan latar belakang yang wajib?",
            "note": "do (auxiliary) + do (main verb)."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The candidate did not the required assignments on time.",
          "correctSentence": "The candidate did not do the required assignments on time.",
          "linguisticReason": "Kata \"did not\" hanyalah kata bantu negasi; kalimat tetap membutuhkan kata kerja utama \"do\" untuk menyatakan tindakan mengerjakan."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Menjaga akurasi kalimat negatif tanpa \"double marking\" (did not showed ❌) menjamin nilai akurasi gramatikal tinggi.",
      "toeflApplication": "TOEFL Structure sering menguji kalimat inversi negatif (Rarely did the committee approve...).",
      "scoringImpact": "Mengeliminasi kesalahan elementer yang merusak impresi penguji."
    },
    "goldenRules": [
      "Setelah do, does, did (atau bentuk negatifnya), kata kerja SELALU kembali ke bentuk pertama (Bare Infinitive).",
      "Gunakan \"does\" hanya untuk subjek tunggal orang ketiga (He, She, It, The system) pada masa kini.",
      "Gunakan \"did\" untuk semua subjek tanpa terkecuali pada masa lampau."
    ],
    "questions": [
      {
        "id": "q-m04-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "The preliminary simulation did not _____ the catastrophic structural failure.",
        "options": [
          "predicted",
          "predicts",
          "predict",
          "predicting"
        ],
        "correctAnswer": "predict",
        "explanation": "Setelah operator lampau \"did not\", kata kerja wajib berbentuk dasar murni (Bare Infinitive) -> \"predict\".",
        "ruleReference": "Modul 04: Bare Infinitive after Did Not"
      },
      {
        "id": "q-m04-2",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Why _____ the statistical model fail to account for seasonal economic volatility?",
        "options": [
          "do",
          "does",
          "is",
          "has"
        ],
        "correctAnswer": "does",
        "explanation": "Subjek \"the statistical model\" adalah tunggal orang ketiga, dan kalimat memiliki kata kerja aksi \"fail\", sehingga membutuhkan operator \"does\".",
        "ruleReference": "Modul 04: Interrogative Operator with Singular Subject"
      },
      {
        "id": "q-m04-3",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "Although the initial hypothesis was contested, subsequent laboratory tests _____ corroborate the findings.",
        "options": [
          "did",
          "do",
          "are",
          "were"
        ],
        "correctAnswer": "did",
        "explanation": "Konteks kalimat adalah masa lampau (\"was contested\"), sehingga penekanan emfatik menggunakan operator lampau \"did corroborate\".",
        "ruleReference": "Modul 04: Emphatic Past Operator"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m04-2",
        "flawedSentence": "Does the professor explains the quantum mechanics theorem clearly?",
        "flawLocation": "explains",
        "correctedSentence": "Does the professor explain the quantum mechanics theorem clearly?",
        "linguisticExplanation": "Setelah auxiliary operator \"Does\", kata kerja utama (Main Verb) wajib kembali ke bentuk dasar / Bare Infinitive (\"explain\", bukan \"explains\"). Fenomena ini disebut Do-Support Inflection Stripping.",
        "acceptedVariations": []
      },
      {
        "id": "ec-m04-1",
        "flawedSentence": "The software update does not resolves the network latency issues.",
        "flawLocation": "does not resolves",
        "correctedSentence": "The software update does not resolve the network latency issues.",
        "linguisticExplanation": "Setelah operator \"does not\", kata kerja wajib kembali ke bentuk Bare Infinitive \"resolve\" tanpa akhiran -s."
      }
    ],
    "prerequisite": "Modul 07 (Simple Present & Kesesuaian Subjek-Predikat Dasar (-s/-es))"
  },
  {
    "id": "modul-00d-5w1h-basic-questions",
    "stageNumber": 1,
    "stageName": "Fase 1: Foundation (CEFR A1)",
    "categoryKey": "Sentence Architecture",
    "moduleNumber": 9,
    "title": "Kata Tanya Inti (5W1H) & Struktur Pertanyaan Dasar",
    "subtitle": "Menggali informasi dengan What, Who, Where, When, Why, How dan pola Yes/No questions",
    "levelBadge": "Fase 1 (A1) · Modul 09",
    "estimatedMinutes": 20,
    "prerequisite": "Modul 08 (Fondasi Auxiliary Operator)",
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
      "academicHigh": "Under what specific conditions was the preliminary empirical investigation conducted?",
      "analysis": "Penguasaan kata tanya memungkinkan pergeseran dari sekadar bertanya tempat secara kasual hingga formulasi rumusan masalah penelitian akademik."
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
      "Prinsip Jawaban Singkat: Jangan hanya menjawab Yes/No tunggal; sertakan pronoun dan auxiliary (Yes, I am)."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Taksonomi 6 Kata Tanya Inti (5W1H) & Fungsi Semantiknya",
        "explanation": "Untuk menggali informasi terarah, bahasa Inggris menyediakan 6 kata tanya inti: What (menanyakan benda atau definisi), Who (menanyakan orang), Where (menanyakan tempat), When (menanyakan waktu), Why (menanyakan alasan penyebab), dan How (menanyakan kondisi, cara, usia, atau jumlah).",
        "formula": "What (Benda) | Who (Orang) | Where (Tempat) | When (Waktu) | Why (Alasan) | How (Cara/Kondisi)",
        "examples": [
          {
            "sentence": "What is the title of your latest research paper?",
            "translation": "Apa judul makalah penelitian terbaru Anda?",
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
            "sentence": "Where is the chemistry laboratory located?",
            "translation": "Di manakah laboratorium kimia tersebut berlokasi?",
            "note": "Where (WH) + is (to be) + the chemistry laboratory (subjek) + located (pelengkap)?"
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
            "sentence": "Is Dr. Vance available for consultation this morning?, Yes, he is.",
            "translation": "Apakah Dr. Vance bersedia untuk konsultasi pagi ini?, Ya, beliau bersedia.",
            "note": "Jawaban singkat positif: Yes, he is."
          },
          {
            "sentence": "Are they members of the editorial board?, No, they are not (they aren't).",
            "translation": "Apakah mereka anggota dewan editorial?, Bukan, mereka bukan anggota.",
            "note": "Jawaban singkat negatif: No, they are not."
          }
        ],
        "commonPitfall": "Menjawab Yes/No questions hanya dengan \"Yes\" atau \"No\" tunggal tanpa pronoun dan auxiliary. Hal ini terdengar dingin dan kurang bersahabat bagi penutur asli."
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
      "ieltsApplication": "Pada IELTS Speaking Part 3, kemampuan memahami struktur pertanyaan kompleks dan membedakan pertanyaan klarifikasi sangat mempengaruhi skor kelancaran.",
      "toeflApplication": "TOEFL Listening menguji pemahaman peserta terhadap pertanyaan retoris profesor di tengah kuliah akademis.",
      "scoringImpact": "Mencegah kesalahpahaman dalam menangkap inti pertanyaan penguji lisan."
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
          "Where",
          "Who",
          "When",
          "Why"
        ],
        "correctAnswer": "Who",
        "explanation": "Pertanyaan ini menanyakan sosok orang (dosen favorit), sehingga kata tanya yang wajib digunakan adalah Who.",
        "ruleReference": "Modul 0D: Question Word Who for Persons"
      },
      {
        "id": "q-m00d-2",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "Pilihlah susunan kalimat tanya yang benar secara gramatikal bahasa Inggris:",
        "options": [
          "Where your office is located?",
          "Where is your office located?",
          "Where your office located is?",
          "Is where your office located?"
        ],
        "correctAnswer": "Where is your office located?",
        "explanation": "Struktur pertanyaan baku adalah Question Word (Where) + Auxiliary to be (is) + Subject (your office) + Complement (located)?",
        "ruleReference": "Modul 0D: WH-Question Inversion Structure"
      },
      {
        "id": "q-m00d-3",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Seseorang bertanya: \"Are you and your colleague ready for the trial?\" Jawaban singkat yang benar adalah:",
        "options": [
          "Yes, we are.",
          "Yes, I am.",
          "Yes, they are.",
          "Yes, you are."
        ],
        "correctAnswer": "Yes, we are.",
        "explanation": "Subjek \"you and your colleague\" merujuk pada pihak jamak kami/kita, sehingga dijawab dengan pronoun \"we\" -> \"Yes, we are.\"",
        "ruleReference": "Modul 0D: Short Answer Subject Concord"
      },
      {
        "id": "q-m00d-4",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Bagaimanakah pola intonasi suara yang lazim pada kalimat tanya berawalan kata WH (seperti \"What is your name?\")?",
        "options": [
          "Intonasi menurun di akhir kalimat (Falling Intonation)",
          "Intonasi melengking naik tajam di akhir kalimat",
          "Intonasi datar tanpa dinamika sama sekali",
          "Intonasi berbisik"
        ],
        "correctAnswer": "Intonasi menurun di akhir kalimat (Falling Intonation)",
        "explanation": "Secara fonetik, pertanyaan terbuka berawalan kata tanya WH (What, Where, When, dll) menggunakan pola intonasi menurun (Falling Intonation) di akhir kalimat.",
        "ruleReference": "Modul 0D: Intonation Patterns in Questions"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-m00d-1",
        "flawedSentence": "Where the library is located on this campus?",
        "flawLocation": "the library is located",
        "correctedSentence": "Where is the library located on this campus?",
        "linguisticExplanation": "Dalam kalimat tanya dengan kata tanya WH, kata kerja to be (is) wajib diletakkan sebelum subjek (the library)."
      },
      {
        "id": "ec-m00d-2",
        "flawedSentence": "Is she a medical doctor?, Yes, she does.",
        "flawLocation": "Yes, she does",
        "correctedSentence": "Is she a medical doctor?, Yes, she is.",
        "linguisticExplanation": "Pertanyaan diawali dengan kata kerja to be \"Is\", sehingga jawaban singkat wajib selaras menggunakan to be \"she is\", bukan auxiliary \"does\"."
      }
    ]
  },
  {
    "id": "modul-06-noun-types",
    "stageNumber": 2,
    "stageName": "Fase 2: Elementary (CEFR A2)",
    "categoryKey": "Word Classes",
    "moduleNumber": 10,
    "title": "Arsitektur Noun: Proper, Common, Concrete, Abstract, dan Collective Nouns",
    "subtitle": "Mengenali entitas pembicaraan dan klasifikasi substantif dari konsep paling dasar",
    "levelBadge": "Fase 2 (A2) · Modul 10",
    "estimatedMinutes": 25,
    "mentalModelIntro": "Bayangkan kamu sedang memasuki perpustakaan raksasa tempat seluruh pengetahuan diklasifikasikan ke dalam ruang-ruang khusus: arsip nama tokoh unik, aula benda generik, ruang organisasi kelompok, dan galeri konsep abstrak nirwujud. Dalam bahasa Inggris, sistem kata benda (Noun) bekerja persis seperti perpustakaan tersebut untuk melabeli realitas dengan tertib.\n\nDi modul ini, kita akan membedah empat kategori nomina: Proper Nouns (nama diri berhuruf kapital), Common Nouns (benda umum), Collective Nouns (kelompok satu kesatuan), dan Abstract Nouns (konsep abstrak). Kamu juga akan menguasai kaidah Modifying Noun, yaitu aturan baku bahwa kata benda penjelas di depan istilah majemuk wajib selalu berbentuk tunggal (\"student dormitories\", bukan \"students dormitories\").",
    "coreConceptSummary": "Kata benda terbagi atas 4 kategori: Proper Nouns (nama entitas spesifik berhuruf kapital), Common Nouns (objek generik yang membutuhkan penentu jika tunggal), Collective Nouns (kelompok individu yang dalam American English diperlakukan tunggal: \"The committee has decided\"), dan Abstract Nouns (konsep nirwujud pembentuk wacana ilmiah).\n\nNomina abstrak dibentuk melalui sufiks derivasional seperti -tion, -ment, -ity, dan -ence dalam proses Nominalization (nominalisasi). Pada istilah majemuk (Noun Compound), kata benda pertama berfungsi sebagai Modifying Noun dan WAJIB berbentuk tunggal (\"toothbrush\", bukan \"teethbrush\").",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Taksonomi 4 Kategori Nomina & Karakteristik Sintaksis",
        "explanation": "Bayangkan kamu masuk ke perpustakaan raksasa yang koleksinya dipisah rapi ke dalam empat ruang. Ruang VIP adalah 'Proper Nouns' untuk nama-nama spesifik yang selalu diagungkan dengan huruf kapital, seperti Oxford University atau Dr. Vance. Di ruang sebelahnya ada 'Common Nouns', benda-benda generik yang butuh pengawal pengikat (determiner) jika berdiri tunggal. Lalu ada 'Collective Nouns' tempat rombongan kelompok berkumpul, dan terakhir 'Abstract Nouns', tempat bersemayamnya ide-ide tanpa wujud fisik namun esensial seperti integritas dan validitas.",
        "formula": "Proper Noun [Kapital] | Common Noun [Determiner + Noun] | Collective Noun [Grup] | Abstract Noun [Konsep Nirwujud]",
        "examples": [
          {
            "sentence": "Dr. Aris presented his theoretical framework at Cambridge University.",
            "translation": "Dr. Aris mempresentasikan kerangka teoretisnya di Universitas Cambridge.",
            "note": "Dr. Aris & Cambridge University = Proper Nouns (Kapital)."
          },
          {
            "sentence": "The empirical validity of the methodology was questioned by the committee.",
            "translation": "Validitas empiris dari metodologi tersebut dipertanyakan oleh komite.",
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
            "sentence": "The research faculty is developing a multidisciplinary curriculum.",
            "translation": "Fakultas riset sedang mengembangkan kurikulum multidisiplin.",
            "note": "faculty dihitung sebagai 1 badan akademik -> is."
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
            "sentence": "The laboratory purchased new toothbrushes for dental research.",
            "translation": "Laboratorium membeli sikat gigi baru untuk penelitian gigi.",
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
      "ieltsApplication": "Penulisan esai akademis IELTS membutuhkan penggunaan Abstract Nouns padat (Nominalization) untuk meningkatkan skor Lexical Resource.",
      "toeflApplication": "Section Reading TOEFL menguji pemahaman makna kata benda abstrak dalam wacana sains dan humaniora.",
      "scoringImpact": "Meningkatkan bobot kepadatan leksikal esai."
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
          "The jury are divided in their individual opinions regarding the forensic evidence.",
          "The jury is divided in their individual opinions regarding the forensic evidence.",
          "The jury were agreed to its final singular verdict.",
          "The jury was arguing with themselves all afternoon."
        ],
        "correctAnswer": "The jury are divided in their individual opinions regarding the forensic evidence.",
        "explanation": "Dalam British English (dan diakui dalam standar akademik internasional), collective noun seperti \"jury\", \"team\", atau \"committee\" dapat menggunakan verba dan pronoun jamak (\"are divided in their opinions\") ketika menyoroti tindakan terpisah dari masing-masing anggota kelompok.",
        "ruleReference": "Modul 06: Collective Noun Concord Nuances"
      },
      {
        "id": "q-m06-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Which of the following words is an Abstract Noun?",
        "options": [
          "Microscope",
          "Laboratory",
          "Resilience",
          "Professor"
        ],
        "correctAnswer": "Resilience",
        "explanation": "\"Resilience\" (ketangguhan) adalah konsep abstrak mental yang tidak berwujud fisik.",
        "ruleReference": "Modul 06: Abstract Nouns"
      },
      {
        "id": "q-m06-2",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "The research committee _____ reached a unanimous decision regarding the grant.",
        "options": [
          "has",
          "have",
          "are",
          "having"
        ],
        "correctAnswer": "has",
        "explanation": "\"The research committee\" adalah Collective Noun yang bertindak sebagai satu kesatuan unit tunggal -> \"has\".",
        "ruleReference": "Modul 06: Collective Noun Agreement"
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
        ]
      },
      {
        "id": "ec-m06-1",
        "flawedSentence": "The informations provided by the ministry were insufficient.",
        "flawLocation": "informations",
        "correctedSentence": "The information provided by the ministry was insufficient.",
        "linguisticExplanation": "\"Information\" adalah abstract/uncountable noun murni yang tidak pernah memiliki bentuk jamak \"informations\"."
      }
    ],
    "prerequisite": "Modul 09 (Kata Tanya Inti (5W1H) & Struktur Pertanyaan Dasar)"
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
            "sentence": "The researchers gathered substantial empirical evidence.",
            "translation": "Para peneliti mengumpulkan bukti empiris yang substansial.",
            "note": "evidence = Uncountable Noun (tidak boleh evidences)."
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
            "sentence": "She provided two valuable pieces of advice regarding data encryption.",
            "translation": "Dia memberikan dua nasihat berharga mengenai enkripsi data.",
            "note": "two pieces of advice (BUKAN two advices)."
          },
          {
            "sentence": "The laboratory requisitioned five new items of equipment.",
            "translation": "Laboratorium mengajukan permintaan untuk lima peralatan baru.",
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
            "sentence": "Extensive research has been conducted on renewable energy.",
            "translation": "Penelitian ekstensif telah dilakukan mengenai energi terbarukan.",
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
          "incorrectSentence": "The scientist shared several interesting informations.",
          "correctSentence": "The scientist shared several interesting pieces of information.",
          "linguisticReason": "Information adalah kata benda massa absolut; tidak boleh menerima akhiran jamak -s maupun penentu \"several\" secara langsung tanpa partitif."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Menghindari researches, equipments, evidences adalah pembeda utama antara esai Band 6.0 dan Band 8.0.",
      "toeflApplication": "TOEFL Structure secara rutin menimbulkan kekeliruan peserta dengan Countable vs Uncountable quantifiers (much vs many, few vs little).",
      "scoringImpact": "Mencegah kesalahan leksikal fatal yang berulang."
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
          "The researcher gathered numerous qualitative and quantitative evidences.",
          "The researcher gathered numerous pieces of qualitative and quantitative evidence.",
          "An important research was published in the medical journal yesterday.",
          "Every informations provided by the respondents were discarded."
        ],
        "correctAnswer": "The researcher gathered numerous pieces of qualitative and quantitative evidence.",
        "explanation": "\"Evidence\", \"research\", dan \"information\" adalah Uncountable Nouns mutlak dalam bahasa Inggris. Kata-kata tersebut tidak boleh ditambah akhiran -s atau didahului artikel \"a/an\" maupun quantifier \"every/numerous\" secara langsung. Untuk membilang, gunakan partitif seperti \"pieces of evidence\".",
        "ruleReference": "Modul 07: Uncountable Noun Partitives"
      },
      {
        "id": "q-m07-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "The environmental agency collected a vast _____ of empirical evidence.",
        "options": [
          "number",
          "amount",
          "few",
          "many"
        ],
        "correctAnswer": "amount",
        "explanation": "\"Evidence\" adalah uncountable noun, sehingga penentu kuantitas yang tepat adalah \"amount\" (bukan \"number\").",
        "ruleReference": "Modul 07: Uncountable Quantifiers"
      },
      {
        "id": "q-m07-2",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "The laboratory purchased three new pieces of _____ for the biochemical department.",
        "options": [
          "equipments",
          "equipment",
          "an equipment",
          "machineries"
        ],
        "correctAnswer": "equipment",
        "explanation": "Setelah frasa partitif \"pieces of\", kata benda uncountable tetap berbentuk dasar tunggal \"equipment\".",
        "ruleReference": "Modul 07: Partitive Expressions"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m07-2",
        "flawedSentence": "The university purchased several modern equipments for the laboratory.",
        "flawLocation": "several modern equipments",
        "correctedSentence": "The university purchased several pieces of modern equipment for the laboratory.",
        "linguisticExplanation": "\"Equipment\" adalah Uncountable Noun murni dan tidak pernah memiliki bentuk jamak equipments. Gunakan partitif \"pieces of equipment\" atau \"items of equipment\".",
        "acceptedVariations": [
          "The university purchased new modern equipment for the laboratory."
        ]
      },
      {
        "id": "ec-m07-1",
        "flawedSentence": "The forensic team discovered several new evidences at the scene.",
        "flawLocation": "several new evidences",
        "correctedSentence": "The forensic team discovered several new pieces of evidence at the scene.",
        "linguisticExplanation": "\"Evidence\" tidak pernah memiliki bentuk jamak \"evidences\". Gunakan \"pieces of evidence\"."
      }
    ],
    "prerequisite": "Modul 10 (Arsitektur Noun)"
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
            "sentence": "The team spent an hour analyzing the cryptographic key.",
            "translation": "Tim menghabiskan satu jam menganalisis kunci kriptografi tersebut.",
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
        "title": "Artikel Definit \"The\": Prinsip Shared Knowledge, Uniqueness & Anaphora",
        "explanation": "Artikel 'The' bukanlah sekadar kata pelengkap biasa; ia adalah sebuah kedipan rahasia antara penulis dan pembaca. Saat kamu menyematkan 'The', kamu seolah berkata, 'Kita berdua tahu persis benda spesifik mana yang sedang aku bicarakan.' Pengetahuan bersama (Shared Knowledge) ini biasanya dipicu oleh tiga hal: bendanya sudah disebut sebelumnya (Anaphoric Reference), bendanya hanya ada satu di dunia (Uniqueness), atau identitasnya langsung dipersempit oleh klausa penjelas di belakangnya.",
        "formula": "The + [Entitas Spesifik / Rujukan Anafonis / Unik di Konteks]",
        "examples": [
          {
            "sentence": "A clinical trial was conducted in 2021. The trial demonstrated unprecedented efficacy.",
            "translation": "Sebuah uji klinis dilakukan pada 2021. Uji klinis tersebut menunjukkan kemanjuran yang belum pernah terjadi sebelumnya.",
            "note": "A trial (pertama kali) -> The trial (rujukan anafonis kedua)."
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
      "ieltsApplication": "Ketepatan penggunaan artikel the pada nama geografis dan entitas unik sangat diperhatikan dalam Academic Writing Task 1 & 2.",
      "toeflApplication": "TOEFL Structure secara intensif menguji kesalahan umum fonetik artikel (a unique vs an unique ❌).",
      "scoringImpact": "Mengeliminasi kesalahan gramatikal minor yang menurunkan skor akurasi."
    },
    "goldenRules": [
      "Gunakan A sebelum kata yang berbunyi konsonan (/j/, /w/), e.g. a university, a European, a one-way street.",
      "Gunakan AN sebelum kata yang berbunyi vokal meskipun berawalan huruf H bisu, e.g. an hour, an honest man.",
      "Gunakan Zero Article untuk kata benda jamak yang merujuk generalisasi umum (Scientists seek truth, bukan The scientists)."
    ],
    "questions": [
      {
        "id": "q-m08-3",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "Choose the sentence with flawless academic article usage:",
        "options": [
          "The technology has transformed modern education dramatically.",
          "Technology has transformed modern education dramatically.",
          "A technology has transformed the modern educations dramatically.",
          "The technologies in general has transformed modern education."
        ],
        "correctAnswer": "Technology has transformed modern education dramatically.",
        "explanation": "Ketika membicarakan konsep abstrak atau bidang secara umum (generalisasi), kita menggunakan Zero Article (tanpa \"the\"). Penggunaan \"The technology\" hanya tepat jika merujuk pada teknologi spesifik yang telah didefinisikan sebelumnya (misal: \"The technology developed by NASA\").",
        "ruleReference": "Modul 08: Zero Article in Generalizations"
      },
      {
        "id": "q-m08-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "The consortium presented _____ unified proposal to the international regulatory commission.",
        "options": [
          "a",
          "an",
          "the",
          "Ø"
        ],
        "correctAnswer": "a",
        "explanation": "Kata \"unified\" diawali bunyi konsonan glide /juːˈnaɪfɪd/, sehingga memerlukan artikel \"a\" (bukan \"an\").",
        "ruleReference": "Modul 08: Phonetic Article Selection"
      },
      {
        "id": "q-m08-2",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "_____ knowledge obtained from clinical trials must be disseminated transparently.",
        "options": [
          "A",
          "An",
          "The",
          "Ø (Zero article)"
        ],
        "correctAnswer": "The",
        "explanation": "Kata \"knowledge\" di sini dispesifikasikan oleh frasa penjelas \"obtained from clinical trials\", sehingga berstatus definit -> \"The knowledge\".",
        "ruleReference": "Modul 08: Definite Article Specification"
      },
      {
        "id": "q-m08-3b",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "Scientists believe that _____ black hole at the centre of our galaxy contains _____ immense gravitational force.",
        "options": [
          "the / an",
          "a / the",
          "the / the",
          "a / an"
        ],
        "correctAnswer": "the / an",
        "explanation": "\"the black hole\" merujuk pada satu lubang hitam spesifik yang sudah dikenal (Shared Knowledge). \"an immense\" karena \"immense\" dimulai dengan bunyi vokal, sehingga menggunakan artikel tak tentu \"an\".",
        "ruleReference": "Modul 08: Definite vs Indefinite Articles"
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
        ]
      },
      {
        "id": "ec-m08-1",
        "flawedSentence": "The researchers submitted an unique hypothesis to the journal.",
        "flawLocation": "an unique",
        "correctedSentence": "The researchers submitted a unique hypothesis to the journal.",
        "linguisticExplanation": "\"Unique\" diawali bunyi konsonan semi-vokal /juːˈniːk/, sehingga wajib menggunakan artikel \"a\" (a unique)."
      },
      {
        "id": "ec-m08-2",
        "flawedSentence": "The committee reached an unanimous agreement on the new environmental policy.",
        "flawLocation": "an unanimous",
        "correctedSentence": "The committee reached a unanimous agreement on the new environmental policy.",
        "linguisticExplanation": "Pemilihan artikel A vs An ditentukan oleh BUNYI fonetik pertama kata berikutnya. \"Unanimous\" diucapkan /juːˈnænɪməs/ yang dimulai dengan bunyi konsonan /j/, sehingga menggunakan artikel \"a\", bukan \"an\"."
      }
    ],
    "prerequisite": "Modul 11 (Countable vs Uncountable Nouns & Partitive Expressions)"
  },
  {
    "id": "modul-10-quantifiers-distributives",
    "stageNumber": 2,
    "stageName": "Fase 2: Elementary (CEFR A2)",
    "categoryKey": "Word Classes",
    "moduleNumber": 13,
    "title": "Demonstratives, Quantifiers & Distributives",
    "subtitle": "Kesesuaian kuantitas: Much vs Many, Few vs Little, Each vs Every vs All",
    "levelBadge": "Fase 2 (A2) · Modul 13",
    "estimatedMinutes": 25,
    "mentalModelIntro": "Bagaimana cara bahasa mendefinisikan batas hak milik dan membagi porsi jumlah benda? Bahasa Inggris mempertemukan kehangatan intim dari Saxon Genitive (lencana apostrof 's) untuk makhluk hidup dan waktu, dengan keanggunan formal dari Norman Genitive (frasa preposisi of) untuk benda mati dan struktur hierarki.\n\nDi modul ini, kamu akan membedah aturan apostrof kepemilikan tunggal dan jamak, membedakan kepemilikan bersama (Joint Possession) dari kepemilikan terpisah (Separate Possession), serta menavigasi kuantifier distributif (Each, Every, Either, Neither) yang mengunci keselarasan kalimat dalam bentuk tunggal.",
    "coreConceptSummary": "Saxon Genitive (akhiran 's atau s') digunakan untuk makhluk hidup, organisasi manusia, dan ukuran waktu (\"the researcher's finding\", \"two weeks' delay\"). Norman Genitive (frasa of) digunakan untuk benda mati, konsep abstrak, atau frasa pemilik yang panjang (\"the degradation of the marine ecosystem\").\n\nPada kepemilikan bersama (Joint Possession), tanda 's cukup disematkan pada nama terakhir (\"Watson and Crick's discovery\"). Pada kepemilikan terpisah (Separate Possession), sematkan 's pada setiap nama (\"Harvard's and Oxford's criteria\"). Kuantifier distributif seperti Each, Every, Either, dan Neither selalu mengunci kata kerja dalam keselarasan tunggal (\"Neither of the methods is reliable\").",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Saxon Genitive ('s / s'): Makhluk Bernyawa & Ukuran Waktu",
        "explanation": "Coba bayangkan sebuah lencana kecil berbentuk apostrof-s ('s) yang disematkan untuk memproklamirkan hak milik. Struktur klasik bernama Saxon Genitive ini sangat wajar ditempelkan pada kata benda tunggal manusia, hewan, atau jamak tak beraturan (the scientist's lab, the children's ward). Jika kata benda jamaknya sudah mendesis dengan akhiran -s, cukup beri koma atas saja (the scientists' lab). Menariknya, konvensi ini juga sah secara baku untuk mengikat konsep ukuran waktu abstrak, seperti 'a week's delay' atau 'today's economy'.",
        "formula": "Singular: Noun + 's + Noun | Regular Plural: Noun-s + ' + Noun | Time: Time Expression + 's + Noun",
        "examples": [
          {
            "sentence": "The lead investigator's hypothesis proved groundbreaking.",
            "translation": "Hipotesis peneliti utama tersebut terbukti revolusioner.",
            "note": "investigator's = tunggal."
          },
          {
            "sentence": "The participants' biometric telemetry was encrypted securely.",
            "translation": "Telemetri biometrik para peserta dienkripsi dengan aman.",
            "note": "participants' = jamak berakhiran s."
          },
          {
            "sentence": "After three months' deliberation, the commission released its findings.",
            "translation": "Setelah pertimbangan selama tiga bulan, komisi merilis temuannya.",
            "note": "three months' = ukuran waktu jamak."
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Norman Genitive (Of-Phrase): Benda Mati & Nomina Kompleks",
        "explanation": "Tapi tunggu dulu, apakah benda mati bisa 'memiliki' sesuatu secara harfiah layaknya manusia? Tata bahasa preskriptif berpendapat tidak, sehingga kamu harus mencabut hak pemakaian lencana 's dari mereka. Sebagai gantinya, gunakanlah struktur Norman Genitive yang lebih elegan dengan menyisipkan preposisi 'of' di antaranya (the door of the car). Strategi ini bukan cuma untuk benda mati, tapi wajib kamu pakai ketika sang pemilik memiliki nama (frasa nominal) yang terlalu panjang untuk sekadar ditempeli apostrof.",
        "formula": "The + [Possessed Noun] + of + [Inanimate Entity / Long Noun Phrase]",
        "examples": [
          {
            "sentence": "The degradation of the marine ecosystem threatens coastal biodiversity.",
            "translation": "Degradasi ekosistem laut mengancam keanekaragaman hayati pesisir.",
            "note": "The degradation of the marine ecosystem (Norman Genitive untuk konsep abstrak/benda mati)."
          },
          {
            "sentence": "The economic trajectory of developing nations in Southeast Asia is accelerating.",
            "translation": "Lintasan ekonomi negara-negara berkembang di Asia Tenggara semakin cepat.",
            "note": "Frasa pemilik panjang wajib menggunakan of-phrase."
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Double Genitive Construction",
        "explanation": "Pernah merasa satu cara saja tidak cukup untuk menegaskan kepemilikan suatu benda? Di sinilah bahasa Inggris memamerkan konstruksi rakus bernama 'Double Genitive'. Sesuai namanya, pola ini menggabungkan sekaligus preposisi 'of' dengan bentuk apostrof 's atau possessive pronoun di akhir frasa. Alih-alih membingungkan, pola ganda ini justru melahirkan nuansa yang sangat tajam, yakni untuk menyatakan 'salah satu dari beberapa barang spesifik yang dimiliki oleh pihak tersebut'.",
        "formula": "A / An / Some / This + [Noun] + of + [Possessor's / Possessive Pronoun]",
        "examples": [
          {
            "sentence": "Dr. Aris met a distinguished colleague of his at the Oxford symposium.",
            "translation": "Dr. Aris bertemu dengan salah seorang kolega terkemukanya di simposium Oxford.",
            "note": "a colleague of his = salah satu dari beberapa koleganya."
          },
          {
            "sentence": "That seminal paper of Professor Vance's challenged orthodox physics.",
            "translation": "Makalah penting Profesor Vance itu menantang fisika ortodoks.",
            "note": "paper of Professor Vance's = Double Genitive."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Kepemilikan Bersama (Joint) vs Terpisah (Separate Possession)",
        "explanation": "Bayangkan kamu dan temanmu patungan membeli satu benda yang sama; siapa yang berhak memegang lencana apostrof ('s)? Dalam Joint Possession atau kepemilikan bersama, hukumnya sangat efisien: apostrof 's cukup disematkan pada nama orang yang disebut TERAKHIR saja (Alice and Bob's laboratory = 1 lab milik bersama). Namun, beda ceritanya jika kamu dan temanmu masing-masing memiliki benda tersebut secara terpisah (Separate Possession). Demi keadilan, apostrof 's wajib disematkan satu per satu pada SETIAP nama pemiliknya (Alice's and Bob's laboratories = 2 lab berbeda).",
        "formula": "Joint (1 Benda Bersama): [A and B]'s + Singular/Plural Noun | Separate (Benda Masing-masing): A's and B's + Plural Noun",
        "examples": [
          {
            "sentence": "Watson and Crick's discovery revolutionized molecular biology.",
            "translation": "Penemuan Watson dan Crick (bersama) merevolusi biologi molekuler.",
            "note": "1 penemuan bersama -> Watson and Crick's."
          },
          {
            "sentence": "Harvard's and Oxford's admission criteria differ substantially.",
            "translation": "Kriteria penerimaan Harvard dan kriteria penerimaan Oxford (masing-masing) berbeda secara substansial.",
            "note": "2 institusi dengan kriteria terpisah -> Harvard's and Oxford's."
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "Kerapian dalam mendeskripsikan data kuantitas di IELTS Writing Task 1 bergantung mutlak pada presisi quantifiers.",
      "toeflApplication": "TOEFL Structure secara berkala menguji kesalahan pasangan much people ❌ atau many information ❌.",
      "scoringImpact": "Meningkatkan akurasi leksikogramatikal."
    },
    "goldenRules": [
      "Gunakan many / few untuk benda terhitung (plural).",
      "Gunakan much / little untuk benda tidak terhitung (uncountable massa).",
      "Each dan Every selalu diikuti kata benda tunggal dan kata kerja tunggal."
    ],
    "questions": [
      {
        "id": "q-m10-3",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "Which sentence correctly demonstrates the formal agreement rule for \"Either of\" and \"Neither of\"?",
        "options": [
          "Neither of the proposed hypotheses is supported by the empirical data.",
          "Neither of the proposed hypotheses are supported by the empirical data.",
          "Either of the candidates are qualified to lead the department.",
          "Neither of the two solutions have been tested in real-world scenarios."
        ],
        "correctAnswer": "Neither of the proposed hypotheses is supported by the empirical data.",
        "explanation": "Dalam tata bahasa formal dan tes internasional (IELTS/TOEFL), frasa \"Neither of [plural noun]\" dan \"Either of [plural noun]\" bermakna distributif (\"tidak satu pun dari keduanya\") sehingga menuntut kata kerja tunggal (is, has, was).",
        "ruleReference": "Modul 10: Distributive Quantifier Subject-Verb Concord"
      },
      {
        "id": "q-m10-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Despite the harsh winter, _____ students attended the voluntary tutorial session.",
        "options": [
          "a little",
          "a few",
          "much",
          "every"
        ],
        "correctAnswer": "a few",
        "explanation": "\"Students\" adalah countable plural, dan kalimat menyatakan ada beberapa yang hadir -> \"a few\".",
        "ruleReference": "Modul 10: Countable Quantifiers"
      },
      {
        "id": "q-m10-2",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Every member of the faculty committee _____ required to submit an annual disclosure.",
        "options": [
          "are",
          "is",
          "were",
          "have been"
        ],
        "correctAnswer": "is",
        "explanation": "\"Every member\" bersifat distributif tunggal, sehingga membutuhkan kata kerja tunggal \"is\".",
        "ruleReference": "Modul 10: Distributive Every Agreement"
      },
      {
        "id": "q-m10-3b",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "Which sentence correctly distinguishes between \"few\" and \"a few\" in academic context?",
        "options": [
          "Few participants completed the survey, suggesting the methodology was effective.",
          "A few participants completed the survey, which was enough to validate the hypothesis.",
          "Few participants is a positive indicator of high data quality.",
          "A few data were collected from the respondents yesterday."
        ],
        "correctAnswer": "A few participants completed the survey, which was enough to validate the hypothesis.",
        "explanation": "\"A few\" bermakna positif (beberapa, cukup), sedangkan \"few\" bermakna negatif (hampir tidak ada). Konteks validasi hipotesis mengandung nuansa positif, sehingga \"a few\" tepat.",
        "ruleReference": "Modul 10: Few vs A Few Semantic Distinction"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m10-2",
        "flawedSentence": "There are lesser students enrolling in humanities courses this semester.",
        "flawLocation": "lesser students",
        "correctedSentence": "There are fewer students enrolling in humanities courses this semester.",
        "linguisticExplanation": "Untuk Countable Nouns (\"students\"), perbandingan kuantitas yang lebih sedikit wajib menggunakan fewer (BUKAN less atau lesser). Less hanya digunakan untuk Uncountable Nouns.",
        "acceptedVariations": []
      },
      {
        "id": "ec-m10-1",
        "flawedSentence": "The government allocated much funds to renewable energy infrastructure.",
        "flawLocation": "much funds",
        "correctedSentence": "The government allocated substantial funds / many funds to renewable energy infrastructure.",
        "linguisticExplanation": "\"Funds\" adalah kata benda terhitung jamak (countable plural), sehingga tidak boleh menggunakan \"much\"."
      },
      {
        "id": "ec-m10-2",
        "flawedSentence": "There are less students enrolled in the advanced physics course this semester.",
        "flawLocation": "less students",
        "correctedSentence": "There are fewer students enrolled in the advanced physics course this semester.",
        "linguisticExplanation": "\"Fewer\" digunakan untuk Countable Nouns. \"Less\" untuk Uncountable Nouns. \"Students\" adalah countable noun, sehingga harus menggunakan \"fewer\"."
      }
    ],
    "prerequisite": "Modul 12 (The Article System)"
  },
  {
    "id": "modul-09-pronoun-declension-advanced",
    "stageNumber": 2,
    "stageName": "Fase 2: Elementary (CEFR A2)",
    "categoryKey": "Word Classes",
    "moduleNumber": 14,
    "title": "Pronoun Declension Lanjutan (Possessive, Reflexive, Reciprocal, Relative)",
    "subtitle": "Pembedaan its vs it's, possessive adjectives vs pronouns, dan rujukan relatif who vs whom",
    "levelBadge": "Fase 2 (A2) · Modul 14",
    "estimatedMinutes": 25,
    "mentalModelIntro": "Bayangkan perlombaan lari estafet beregu di mana para pelari memindahkan tongkat estafet dari satu tangan ke tangan berikutnya secara mulus. Dalam tulisan yang baik, sistem kata ganti (Pronouns) bekerja persis seperti tongkat estafet tersebut: menggantikan nama benda atau subjek secara lincah tanpa kehilangan kejelasan makna.\n\nDi modul ini, kamu akan menguasai batas tegas antara penentu kepemilikan yang wajib menempel pada kata benda (Possessive Determiners: my, your, their) dan kata ganti kepemilikan mandiri (Independent Pronouns: mine, yours, theirs). Kita juga akan meluruskan pemakaian Reflexive Pronouns (-self/-selves) serta memusnahkan kerancuan abadi antara ITS dan IT'S.",
    "coreConceptSummary": "Possessive Determiners (my, your, his, her, its, our, their) bertindak sebagai modifikator kata benda dan wajib didampingi nomina (\"my research\"). Sebaliknya, Independent Possessive Pronouns (mine, yours, his, hers, ours, theirs) berdiri mandiri menggantikan seluruh frasa kata benda untuk mencegah repetisi (\"The project is ours\").\n\nReflexive Pronouns (myself, itself, themselves) bertindak sebagai cermin saat subjek dan objek adalah entitas yang sama (\"The system recalibrates itself\") atau sebagai penegas intensif (\"The director herself approved it\"). Ingat perbedaan mutlaknya: ITS (tanpa apostrof) adalah penanda kepemilikan benda/hewan tunggal (\"its features\"), sedangkan IT'S (berapostrof) adalah singkatan dari \"it is\" atau \"it has\".",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Possessive Determiners vs Independent Possessive Pronouns",
        "explanation": "Bayangkan perbedaan antara seorang asisten yang selalu mengekor, dan seorang bos yang bisa berdiri sendiri. Possessive Determiners (seperti my, your, her, their, its) adalah sang asisten; mereka bertindak murni sebagai modifikator dan TIDAK PERNAH bisa hidup tanpa kata benda di sampingnya. Sebaliknya, Independent Possessive Pronouns (seperti mine, yours, hers, ours, theirs) adalah sang bos. Mereka diciptakan khusus untuk menggantikan kombinasi frasa panjang tersebut agar tulisanmu terbebas dari repetisi yang membosankan.",
        "formula": "Possessive Determiner + Noun (my report) | Possessive Pronoun (This report is mine)",
        "examples": [
          {
            "sentence": "The pharmaceutical corporation increased its research budget.",
            "translation": "Perusahaan farmasi tersebut meningkatkan anggaran risetnya.",
            "note": "its + research budget (Possessive Determiner)."
          },
          {
            "sentence": "Our methodology was rigorous, but theirs lacked empirical controls.",
            "translation": "Metodologi kami ketat, namun metodologi milik mereka tidak memiliki kontrol empiris.",
            "note": "theirs = their methodology (Possessive Pronoun)."
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Reflexive Pronouns: Fungsi Cermin & Senjata Penekanan (Intensif)",
        "explanation": "Pernahkah kamu bercermin dan menyadari bahwa orang yang menatapmu adalah dirimu sendiri? Itulah esensi dari Reflexive Pronouns (seperti myself, yourself, itself, themselves). Kata ganti ini melayani dua tujuan elegan: pertama, sebagai cermin (Refleksif Murni) ketika subjek dan objek kalimat adalah entitas yang persis sama. Kedua, ia bisa disisipkan sebagai senjata penekanan (Intensif) untuk meyakinkan pembaca bahwa sang subjek benar-benar melakukan tindakan tersebut sendirian tanpa campur tangan orang lain.",
        "formula": "Refleksif: Subject = Direct/Indirect Object (S + V + Reflexive) | Intensif: Subject + Reflexive + V",
        "examples": [
          {
            "sentence": "The machine automatically recalibrates itself every twenty-four hours.",
            "translation": "Mesin tersebut secara otomatis mengkalibrasi ulang dirinya sendiri setiap dua puluh empat jam.",
            "note": "itself = objek aksi recalibrate (Refleksif Murni)."
          },
          {
            "sentence": "The lead author herself verified all statistical computations.",
            "translation": "Penulis utama itu sendiri yang memverifikasi semua komputasi statistik.",
            "note": "herself = penekanan emfatik/intensif."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The manager sent the document to my colleague and myself.",
          "correctSentence": "The manager sent the document to my colleague and me.",
          "linguisticReason": "Reflexive pronoun \"myself\" hanya sah jika subjeknya \"I\". Pada posisi objek setelah preposisi \"to\", gunakan object pronoun \"me\"."
        }
      },
      {
        "stepNumber": "03",
        "title": "Reciprocal Pronouns: Dinamika Dua Arah (Each Other vs One Another)",
        "explanation": "Dalam dinamika sosial, ada interaksi intim yang hanya berdua, dan ada aksi beramai-ramai yang melibatkan banyak pihak. Tata bahasa Inggris sangat peka terhadap jumlah partisipan ini melalui Reciprocal Pronouns. Jika hubungan timbal balik itu eksklusif hanya terjadi di antara DUA entitas, maka 'Each other' adalah jembatan yang paling tepat. Namun, begitu interaksi saling membalas itu melebar melibatkan TIGA entitas atau lebih, saatnya kamu beralih menggunakan 'One another'.",
        "formula": "Dua Pihak -> Each Other | Tiga Pihak atau Lebih -> One Another",
        "examples": [
          {
            "sentence": "The two competing laboratories shared their data with each other.",
            "translation": "Kedua laboratorium yang bersaing itu saling berbagi data satu sama lain.",
            "note": "two laboratories -> each other."
          },
          {
            "sentence": "All five research consortia collaborated with one another seamlessly.",
            "translation": "Kelima konsorsium riset tersebut saling berkolaborasi satu sama lain dengan lancar.",
            "note": "five consortia -> one another."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "ITS vs IT'S: Kesalahan umum Apostrof yang Sering Menipu",
        "explanation": "Coba perhatikan baik-baik, karena setitik tanda kutip kecil (apostrof) bisa menghancurkan wibawa esai akademikmu. 'ITS' tanpa apostrof adalah penanda kepemilikan mutlak untuk benda atau hewan, layaknya seragam resmi mereka. Sebaliknya, 'IT'S' dengan apostrof hanyalah sebuah kontraksi atau singkatan malas dari 'It is' atau 'It has'. Ingat kaidah utama ini: dalam arena penulisan akademik yang formal, kontraksi semacam 'it's' sebaiknya kamu lenyapkan sepenuhnya dari kosakatamu.",
        "formula": "ITS = Milik dia (benda/hewan) | IT'S = Singkatan dari 'It is' atau 'It has'",
        "examples": [
          {
            "sentence": "The research institute celebrated its fiftieth anniversary.",
            "translation": "Institut riset tersebut merayakan ulang tahunnya yang ke-50.",
            "note": "its = kepemilikan institute."
          },
          {
            "sentence": "It is widely acknowledged that solar energy reduces carbon emissions.",
            "translation": "Diakui secara luas bahwa energi surya mengurangi emisi karbon.",
            "note": "Tulis utuh 'It is', bukan kontraksi 'It's'."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The committee published it's annual assessment report yesterday.",
          "correctSentence": "The committee published its annual assessment report yesterday.",
          "linguisticReason": "'It's' berarti 'it is' atau 'it has'. Untuk menyatakan kepemilikan dari The committee, gunakan 'its' tanpa tanda petik."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penggunaan variasi pronoun dan relative clauses kompleks membuktikan penguasaan sintaksis tingkat lanjut.",
      "toeflApplication": "Pembedaan who vs whom dan its vs it's merupakan materi uji wajib pada section grammar TOEFL.",
      "scoringImpact": "Menghindari kesalahan utama ejaan ortografi dan kasus gramatikal."
    },
    "goldenRules": [
      "Gunakan its untuk kepemilikan benda/hewan tunggal (tanpa apostrof).",
      "Gunakan whom bila kata ganti tersebut berkedudukan sebagai objek dari kata kerja atau preposisi.",
      "Gunakan Reflexive Pronoun (-self/-selves) hanya bila subjek dan objek adalah orang yang sama persis."
    ],
    "questions": [
      {
        "id": "q-m09-3",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "Select the sentence where the reciprocal pronoun is used with grammatical precision:",
        "options": [
          "The two competing laboratories shared their data with each other.",
          "The two competing laboratories shared their data with one another.",
          "All five research teams cooperated with each other seamlessly.",
          "Both participants blamed one another for the experiment failure."
        ],
        "correctAnswer": "The two competing laboratories shared their data with each other.",
        "explanation": "Dalam aturan preskriptif tradisional yang dihargai dalam tes formal, \"each other\" digunakan tepat untuk dua entitas (\"two laboratories\"), sedangkan \"one another\" digunakan untuk tiga entitas atau lebih.",
        "ruleReference": "Modul 09: Reciprocal Pronouns (Each Other vs One Another)"
      },
      {
        "id": "q-m09-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "The pharmaceutical corporation increased _____ research and development budget by fifteen percent.",
        "options": [
          "it's",
          "its",
          "their",
          "theirs"
        ],
        "correctAnswer": "its",
        "explanation": "\"The pharmaceutical corporation\" adalah entitas tunggal, sehingga kata ganti kepemilikannya adalah \"its\" (tanpa apostrof).",
        "ruleReference": "Modul 09: Possessive Determiner Its"
      },
      {
        "id": "q-m09-2",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "The delegates, several of _____ had traveled from Asia, endorsed the international resolution.",
        "options": [
          "who",
          "whom",
          "which",
          "whose"
        ],
        "correctAnswer": "whom",
        "explanation": "Setelah preposisi \"of\", pronoun rujukan manusia wajib menggunakan bentuk objek \"whom\" -> \"several of whom\".",
        "ruleReference": "Modul 09: Relative Pronoun Whom after Preposition"
      },
      {
        "id": "q-m09-3b",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "The board of directors allocated the entire research budget to Dr. Chen and _____ for the clinical trials.",
        "options": [
          "I",
          "me",
          "myself",
          "mine"
        ],
        "correctAnswer": "me",
        "explanation": "Setelah preposisi \"to\", seluruh kata ganti yang mengikutinya harus berstatus Accusative (Object Pronoun). \"to Dr. Chen and me\" adalah bentuk baku.",
        "ruleReference": "Modul 09: Accusative Pronoun after Preposition"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m09-2",
        "flawedSentence": "The manager sent the document to my colleague and myself.",
        "flawLocation": "myself",
        "correctedSentence": "The manager sent the document to my colleague and me.",
        "linguisticExplanation": "Reflexive pronoun (myself) hanya boleh digunakan jika subjek dan objek adalah orang yang sama (e.g. I hurt myself). Pada posisi objek setelah preposisi \"to\", gunakan Object Pronoun \"me\".",
        "acceptedVariations": []
      },
      {
        "id": "ec-m09-1",
        "flawedSentence": "The research lab celebrated it's twentieth anniversary yesterday.",
        "flawLocation": "it's",
        "correctedSentence": "The research lab celebrated its twentieth anniversary yesterday.",
        "linguisticExplanation": "\"It's\" adalah singkatan dari \"it is/has\". Untuk kepemilikan, gunakan \"its\" tanpa tanda apostrof."
      },
      {
        "id": "ec-m09-2",
        "flawedSentence": "The scholarship was awarded to both my colleague and I by the foundation.",
        "flawLocation": "my colleague and I",
        "correctedSentence": "The scholarship was awarded to both my colleague and me by the foundation.",
        "linguisticExplanation": "Setelah preposisi \"to\", seluruh frasa harus menggunakan Object Pronoun. \"My colleague and I\" harus menjadi \"my colleague and me\" karena keduanya berada dalam posisi objek preposisi \"to\"."
      }
    ],
    "prerequisite": "Modul 13 (Demonstratives, Quantifiers & Distributives)"
  },
  {
    "id": "modul-20-prepositions-hierarchy",
    "stageNumber": 2,
    "stageName": "Fase 2: Elementary (CEFR A2)",
    "categoryKey": "Word Classes",
    "moduleNumber": 15,
    "title": "Prepositions: Hierarki Waktu, Ruang, dan Gerak (In, On, At & Movement)",
    "subtitle": "Piramida koordinat waktu-tempat dari spesifik ke luas, serta preposisi arah",
    "levelBadge": "Fase 2 (A2) · Modul 15",
    "estimatedMinutes": 25,
    "mentalModelIntro": "Bayangkan seorang penyunting film ulung yang memotong adegan panjang dan merangkainya menjadi montase visual yang padat, dinamis, dan memukau. Dalam tata bahasa Inggris tingkat lanjut, Participles adalah instrumen terbaikmu untuk memangkas kalimat majemuk yang gemuk menjadi frasa penjelas yang ramping dan bertenaga.\n\nDi modul ini, kamu akan mereduksi klausa aktif menggunakan Present Participle (-ing), mereduksi klausa pasif menggunakan Past Participle (V3), merangkai urutan waktu tuntas lewat Perfect Participle (Having + V3), serta mengeliminasi total kesalahan Dangling Modifier.",
    "coreConceptSummary": "Participles merampingkan anak kalimat menjadi frasa modifikator: gunakan Present Participle (-ing) untuk mereduksi klausa aktif (\"the satellite orbiting Earth\"), dan gunakan Past Participle (V3) untuk mereduksi klausa pasif (\"the data collected by sensors\").\n\nPerfect Participle (Having + V3 / Having been + V3) digunakan di awal kalimat untuk menegaskan bahwa aksi pertama tuntas sebelum aksi kedua dimulai (\"Having finalized the data, the team published the report\"). Hindari Dangling Modifier (modifikator menggantung tanpa tuan): subjek setelah tanda koma wajib menjadi pelaku sejati dari frasa partisipel pembuka (\"Having analyzed the samples, the pathologists identified the disease ✔️\", bukan \"...the disease was identified ❌\").",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Present Participle (Aktif) vs Past Participle (Pasif)",
        "explanation": "Pernahkah kamu ingin menyingkat kalimat panjang yang dipenuhi kata 'who' atau 'which' agar lebih lincah? Di sinilah Participles datang memangkas klausa menjadi frasa yang ringkas. Jika kamu ingin menyusutkan klausa aktif, panggil saja Present Participle berakhiran -ing, sehingga 'the student who conducts research' berubah elegan menjadi 'the student conducting research'. Sebaliknya, jika yang kamu ringkas adalah kalimat pasif, gunakanlah Past Participle (-ed/V3) agar 'the paper that was published' cukup ditulis menjadi 'the paper published'.",
        "formula": "Aktif: Noun + [Verb-ing Phrase] | Pasif: Noun + [Past Participle Phrase / V3]",
        "examples": [
          {
            "sentence": "The satellite orbiting Earth collected high-resolution atmospheric data.",
            "translation": "Satelit yang mengorbit Bumi tersebut mengumpulkan data atmosfer beresolusi tinggi.",
            "note": "orbiting = reduksi klausa aktif (which orbits Earth)."
          },
          {
            "sentence": "The data collected by the telemetry sensors was verified independently.",
            "translation": "Data yang dikumpulkan oleh sensor telemetri diverifikasi secara independen.",
            "note": "collected = reduksi klausa pasif (which was collected)."
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Reduksi Klausa Menjadi Participial Modifier di Awal Kalimat",
        "explanation": "Bukan cuma kata sifat pembatas yang bisa dipangkas; klausa awal yang berisi alasan atau waktu kejadian juga bisa disulap menjadi Participial Modifier. Daripada memulai kalimat dengan bertele-tele seperti 'Because the team analyzed the data', kamu bisa langsung memukul intinya. Tarik saja aksi utamanya ke bentuk partisipel pembuka sehingga kalimatmu menjadi 'Analyzing the data, the team discovered...'. Hasilnya, tulisanmu akan terasa jauh lebih profesional, bertenaga, dan mengalir dengan cepat.",
        "formula": "[Present/Past Participle Phrase], + [SUBJECT SEJATI] + [FINITE VERB]",
        "examples": [
          {
            "sentence": "Recognizing the limitations of the initial trial, the researchers revised their protocol.",
            "translation": "Menyadari keterbatasan uji coba awal, para peneliti merevisi protokol mereka.",
            "note": "Recognizing... = Reduksi dari Because they recognized..."
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Perfect Participle (Having + V3): Penegasan Kronologis",
        "explanation": "Kadang-kadang, menceritakan dua kejadian yang beruntun butuh kejelasan ekstra, terutama saat kamu ingin menegaskan bahwa kejadian pertama sudah tuntas 100% sebelum yang kedua dimulai. Untuk menciptakan efek 'sesudah selesai' ini, persenjataan terbaikmu adalah Perfect Participle dengan formula Having + V3. Bentuk ini menegaskan jarak waktu yang tegas antara kedua tindakan tersebut. Jika situasinya pasif, kamu cukup menyisipkan kata been menjadi 'Having been + V3', dan urutan kronologismu akan tergambar sempurna.",
        "formula": "Aktif: Having + [Past Participle (V3)], + Subject + Verb | Pasif: Having been + [Past Participle (V3)], + Subject + Verb",
        "examples": [
          {
            "sentence": "Having finalized the empirical calculations, the consortium submitted the grant proposal.",
            "translation": "Setelah menyelesaikan perhitungan empiris, konsorsium mengajukan proposal hibah.",
            "note": "Having finalized = aksi selesai sepenuhnya terlebih dahulu."
          },
          {
            "sentence": "Having been peer-reviewed by international experts, the paper was accepted for publication.",
            "translation": "Setelah ditelaah sejawat oleh para ahli internasional, makalah tersebut diterima untuk diterbitkan.",
            "note": "Having been peer-reviewed = Perfect Participle Pasif."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Eliminasi Total Kesalahan Dangling Modifier",
        "explanation": "Kesalahan umum paling mematikan dalam menggunakan frasa partisipel pembuka adalah melahirkan sebuah Dangling Modifier. Kesalahan ini terjadi ketika pelaku aksi di frasa pembuka sama sekali tidak nyambung dengan subjek utama setelah tanda koma. Coba perhatikan kalimat keliru ini: 'Walking into the lab, the microscope was broken'. Tentu saja mikroskop tidak punya kaki untuk berjalan, bukan? Ingat selalu, siapa pun tokoh yang berada persis setelah tanda koma, ia WAJIB menjadi pelaku sejati dari aksi di awal kalimatmu.",
        "formula": "Uji Penyelarasan Subjek: Apakah Subjek setelah koma adalah pelaku sejati dari verba partisipel pembuka?",
        "examples": [
          {
            "sentence": "Examining the spectral telemetry, the astrophysicist discovered an exoplanet.",
            "translation": "Memeriksa telemetri spektral, ahli astrofisika tersebut menemukan sebuah eksoplanet.",
            "note": "Subjek setelah koma adalah the astrophysicist (pelaku pemeriksaan)."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Having analyzed the blood samples, the disease was identified.",
          "correctSentence": "Having analyzed the blood samples, the pathologists identified the disease.",
          "linguisticReason": "Penyakit tidak menganalisis sampel darah. Subjek utama setelah koma harus diselaraskan dengan pelaku analisis, yaitu \"the pathologists\"."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Akurasi penggunaan preposisi waktu (in 2015, between 2010 and 2020) adalah kunci skor Task 1.",
      "toeflApplication": "TOEFL Structure menguji preposisi penunjuk tanggal lengkap (on May 5th) vs bulan saja (in May).",
      "scoringImpact": "Mencegah kesalahan preposisi yang sering terjadi pada pembelajar Indonesia."
    },
    "goldenRules": [
      "Gunakan AT untuk jam dan titik lokasi presisi.",
      "Gunakan ON untuk hari, tanggal lengkap, nama jalan, dan permukaan.",
      "Gunakan IN untuk bulan, tahun, abad, musim, kota, dan negara."
    ],
    "questions": [
      {
        "id": "q-m20-3",
        "category": "Sentence Architecture",
        "difficulty": "Lanjutan",
        "question": "Identify the sentence that correctly uses \"between\" versus among:",
        "options": [
          "A bilateral free-trade pact was negotiated between the three independent sovereign states.",
          "A multilateral pact was negotiated among the three independent sovereign states.",
          "The inheritance was equally divided between the ten family members.",
          "There is strong consensus between the entire student body."
        ],
        "correctAnswer": "A multilateral pact was negotiated among the three independent sovereign states.",
        "explanation": "\"Among\" digunakan ketika merujuk pada tiga pihak atau lebih sebagai kelompok kolektif tanpa hubungan bilateral terpisah satu per satu.",
        "ruleReference": "Modul 20: Between vs Among Relational Dynamics"
      },
      {
        "id": "q-m20-2",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Choose the sentence with correct spatial preposition usage for media and transportation:",
        "options": [
          "The scholar read the editorial in the newspaper while traveling on the train.",
          "The scholar read the editorial on the newspaper while traveling in the train.",
          "The scholar read the editorial at the newspaper while traveling on the taxi.",
          "The scholar read the editorial in the website while traveling by the foot."
        ],
        "correctAnswer": "The scholar read the editorial in the newspaper while traveling on the train.",
        "explanation": "Media cetak 2D berhalaman (newspaper, book, journal) menggunakan preposisi in. Transportasi umum berkapasitas besar di mana penumpang dapat berdiri/berjalan (train, bus, plane, ship) menggunakan preposisi on.",
        "ruleReference": "Modul 20: Prepositions of Medium and Transit"
      },
      {
        "id": "q-m20-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "The global climate accord was ratified _____ Paris _____ 2015.",
        "options": [
          "in / in",
          "at / in",
          "in / at",
          "on / in"
        ],
        "correctAnswer": "in / in",
        "explanation": "Kota (Paris) menggunakan \"in\" dan tahun (2015) menggunakan \"in\" -> \"in Paris in 2015\".",
        "ruleReference": "Modul 20: Prepositions of Place and Time"
      },
      {
        "id": "q-m20-2b",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "The international conference will be held _____ Vienna _____ the last week _____ November.",
        "options": [
          "in / in / of",
          "at / in / of",
          "in / at / in",
          "at / on / of"
        ],
        "correctAnswer": "in / in / of",
        "explanation": "Hierarki preposisi: \"in Vienna\" (kota besar), \"in the last week\" (periode waktu seminggu), \"of November\" (bulan sebagai bagian dari sesuatu). Pola \"in the last week of November\" adalah kolokasi baku.",
        "ruleReference": "Modul 20: Preposition Time-Place Hierarchy"
      },
      {
        "id": "q-m20-3b",
        "category": "Sentence Architecture",
        "difficulty": "Lanjutan",
        "question": "Which sentence uses the correct preposition of MOVEMENT (direction)?",
        "options": [
          "The expedition team climbed at the summit after three grueling days.",
          "The data packet was transferred into the backup server successfully.",
          "The researcher moved toward the whiteboard to illustrate the model.",
          "The graduate student went to home after the seminar concluded."
        ],
        "correctAnswer": "The researcher moved toward the whiteboard to illustrate the model.",
        "explanation": "\"Toward\" adalah preposisi arah/gerak yang tepat untuk menggambarkan gerakan mendekati sesuatu. \"Climbed at\" dan \"went to home\" adalah kesalahan preposisi umum.",
        "ruleReference": "Modul 20: Directional Prepositions (toward, into, onto)"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m20-2",
        "flawedSentence": "The symposium will commence in Monday morning at 9:00 AM.",
        "flawLocation": "in Monday morning",
        "correctedSentence": "The symposium will commence on Monday morning at 9:00 AM.",
        "linguisticExplanation": "Meskipun bagian hari menggunakan \"in the morning\", jika hari spesifik disebutkan (\"Monday morning\"), preposisi yang menguasai adalah on (on Monday morning).",
        "acceptedVariations": []
      },
      {
        "id": "ec-m20-1",
        "flawedSentence": "The conference will take place in Monday morning at July.",
        "flawLocation": "in Monday morning at July",
        "correctedSentence": "The conference will take place on Monday morning in July.",
        "linguisticExplanation": "Hari menggunakan \"on\" (on Monday morning) dan bulan menggunakan \"in\" (in July)."
      },
      {
        "id": "ec-m20-2",
        "flawedSentence": "The international symposium will be held on March, specifically on the first week.",
        "flawLocation": "on March / on the first week",
        "correctedSentence": "The international symposium will be held in March, specifically in the first week.",
        "linguisticExplanation": "Preposisi waktu: \"in March\" (bulan) dan \"in the first week\" (periode seminggu). \"On\" digunakan untuk hari spesifik dan tanggal saja."
      }
    ],
    "prerequisite": "Modul 14 (Pronoun Declension Lanjutan (Possessive, Reflexive, Reciprocal, Relative))"
  },
  {
    "id": "modul-26-present-dimensions",
    "stageNumber": 2,
    "stageName": "Fase 2: Elementary (CEFR A2)",
    "categoryKey": "Tenses Logic",
    "moduleNumber": 16,
    "title": "Present Dimensions: Simple, Continuous, Perfect, dan Perfect Continuous",
    "subtitle": "Fakta abadi, tren kontemporer, akumulasi pengalaman, dan durasi berkelanjutan",
    "levelBadge": "Fase 2 (A2) · Modul 16",
    "estimatedMinutes": 30,
    "mentalModelIntro": "Bayangkan berada dalam ruang sidang etik atau meja diplomasi di mana seorang pemimpin melontarkan instruksi tegas atau ketetapan krusial. Inilah wilayah Subjunctive Mood: situasi ketika kita membicarakan dunia bukan sebagaimana adanya, melainkan sebagaimana dunia itu didesak atau diharapkan terjadi.\n\nDi modul ini, kamu akan menguasai Mandative Subjunctive yang menanggalkan imbuhan menjadi Bare Infinitive setelah kata desakan, menyelami Were-Subjunctive dalam perumpamaan pengandaian, mengoperasikan mesin mundur waktu pada ungkapan WISH, hingga memahami urgensi idiomatis It is high time that.",
    "coreConceptSummary": "Mandative Subjunctive menonaktifkan fakta realitas setelah verba desakan (demand, suggest, insist) atau adjektiva esensial (crucial, essential that), mewajibkan kata kerja dalam that-clause berbentuk Bare Infinitive polos tanpa akhiran -s, -ed, atau modal (\"insists that the researcher publish data\").\n\nWere-Subjunctive mewajibkan bentuk were untuk semua subjek dalam perumpamaan pengandaian (as if, as though). Konstruksi WISH menerapkan Tense Backshift (mundur waktu): mundur ke Past Simple untuk harapan masa kini (\"wish I knew\"), mundur ke Past Perfect untuk penyesalan masa lalu (\"wish I had studied\"), dan gunakan would untuk mengubah perilaku orang lain. Idiom \"It is high time that...\" mewajibkan verba bentuk lampau (V2) untuk menandai urgensi tindakan yang tertunda.",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Mandative Subjunctive: Kaidah Bare Infinitive Tanpa -s",
        "explanation": "Pernahkah kamu memperhatikan bahasa formal yang digunakan bos saat memberi instruksi tegas? Di sinilah Mandative Subjunctive beraksi. Setelah kata kerja desakan seperti demand dan suggest, atau kata sifat penting seperti crucial dan imperative, aturan mainnya berubah total. Di dalam that-clause, kata kerja wajib 'telanjang' alias berbentuk Bare Infinitive, hilangkan semua embel-embel akhiran -s, -ed, maupun to, tak peduli seberapa tunggal atau jamaknya subjek yang kamu pakai.",
        "formula": "Subject + DEMAND / SUGGEST / INSIST + that + Subject + [BARE INFINITIVE (V1)]",
        "examples": [
          {
            "sentence": "The ethics committee insisted that the lead investigator publish the raw telemetry data.",
            "translation": "Komite etik bersikeras bahwa ketua peneliti harus mempublikasikan data telemetri mentah.",
            "note": "that the investigator publish (BUKAN publishes)."
          },
          {
            "sentence": "It is imperative that every participant remain in the sterile chamber.",
            "translation": "Sangat penting bahwa setiap peserta tetap berada di ruang steril.",
            "note": "that every participant remain (BUKAN remains)."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The dean recommended that the student submits the thesis on time.",
          "correctSentence": "The dean recommended that the student submit the thesis on time.",
          "linguisticReason": "Struktur Mandative Subjunctive mewajibkan Bare Infinitive \"submit\" tanpa akhiran -s pada klausa setelah recommended that."
        }
      },
      {
        "stepNumber": "02",
        "title": "Past Subjunctive (Were-Subjunctive)",
        "explanation": "Coba perhatikan temanmu yang kadang bertingkah layaknya seorang raja padahal bukan. Untuk menggambarkan perumpamaan yang berlawanan dengan kenyataan ini, gunakan Past Subjunctive. Kuncinya, saat memakai frasa seperti as if, as though, atau if only, kamu WAJIB menggunakan to be were untuk semua subjek tanpa terkecuali. Aturan unik ini sengaja dibuat agar pendengar langsung sadar bahwa apa yang kamu katakan hanyalah sebuah pengandaian semata.",
        "formula": "Subject + WISH / AS IF + Subject + WERE [Adjective/Noun]",
        "examples": [
          {
            "sentence": "The econometric model behaves as if market conditions were perfectly competitive.",
            "translation": "Model ekonometrik tersebut berperilaku seolah-olah kondisi pasar bersaing sempurna.",
            "note": "as if market conditions were... (kontrafaktual)."
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Konstruksi WISH & IF ONLY: Mekanisme Mundur Waktu (Backshift)",
        "explanation": "Kata wish adalah alat ajaib untuk mengekspresikan keinginan yang bertolak belakang dengan realita. Rahasianya ada pada trik backshift: kalau kamu berharap kenyataan hari ini berbeda, mundurkan tenses-nya ke Simple Past (seperti 'I wish I knew'). Kalau kamu menyesali masa lalu, mundurkan lagi ke Past Perfect ('I wish I had studied'). Dan kalau kamu sekadar gemas ingin mengubah kelakuan menjengkelkan orang lain, cukup gunakan would + V1 untuk menyindirnya dengan halus.",
        "formula": "Present Unreal: Wish + Simple Past | Past Unreal: Wish + Past Perfect (Had + V3)",
        "examples": [
          {
            "sentence": "Policymakers wish that renewable transition costs were lower.",
            "translation": "Pembuat kebijakan berharap biaya transisi terbarukan lebih rendah (faktanya saat ini tinggi).",
            "note": "wish ... were lower (Present Unreal)."
          },
          {
            "sentence": "Environmentalists wish that governments had implemented carbon taxes decades ago.",
            "translation": "Pemerhati lingkungan berharap pemerintah telah menerapkan pajak karbon beberapa dekade lalu.",
            "note": "wish ... had implemented (Past Unreal)."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Konstruksi \"It is high time that...\"",
        "explanation": "Bayangkan tenggat waktu sudah di depan mata dan kamu belum mulai mengerjakan tugas sama sekali. Untuk momen mendesak ini, bahasa Inggris punya ungkapan formal 'It is high time that...' yang sangat elegan sekaligus tegas. Meski terdengar membahas masa sekarang, idiom ini mewajibkan kata kerja setelahnya memakai bentuk Simple Past (V2). Bentuk masa lalu ini sengaja dipakai untuk memberi efek kejut, menyiratkan bahwa tindakan tersebut seharusnya sudah kamu selesaikan dari tadi.",
        "formula": "It is high time (that) + Subject + [SIMPLE PAST VERB (V2)]",
        "examples": [
          {
            "sentence": "It is high time that international agencies reformed the global financial architecture.",
            "translation": "Sudah saatnya badan-badan internasional mereformasi arsitektur keuangan global.",
            "note": "It is high time ... reformed (V2)."
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "Kerapian membedakan Present Simple (fakta data) dan Present Perfect (tren perubahan) adalah kunci IELTS Task 1 & 2.",
      "toeflApplication": "TOEFL Structure menguji penggunaan since + titik waktu dan for + rentang durasi.",
      "scoringImpact": "Meningkatkan akurasi pemilihan tenses."
    },
    "goldenRules": [
      "Gunakan since untuk titik awal waktu lampau (since 2010); gunakan for untuk durasi kuantitas waktu (for ten years).",
      "Gunakan Present Simple untuk teori ilmiah dan fakta umum yang selalu benar."
    ],
    "questions": [
      {
        "id": "q-m26-3",
        "category": "Tenses Logic",
        "difficulty": "Lanjutan",
        "question": "Which sentence correctly demonstrates the \"Timeless Academic Present\" (Literary/Scientific Present)?",
        "options": [
          "In his groundbreaking 1905 paper, Einstein posits that the speed of light is constant in all inertial frames.",
          "In his groundbreaking 1905 paper, Einstein was positing that the speed of light was constant.",
          "In his groundbreaking 1905 paper, Einstein has posited that the speed of light had been constant.",
          "In his groundbreaking 1905 paper, Einstein is posited that the speed of light is constant."
        ],
        "correctAnswer": "In his groundbreaking 1905 paper, Einstein posits that the speed of light is constant in all inertial frames.",
        "explanation": "Dalam penulisan esai akademik dan sitasi ilmiah (IELTS Task 2 & TOEFL Writing), teori atau klaim literatur yang masih berlaku hingga kini disitasi menggunakan Simple Present Tense (posits, argues, demonstrates).",
        "ruleReference": "Modul 26: The Academic / Literary Present"
      },
      {
        "id": "q-m26-2",
        "category": "Tenses Logic",
        "difficulty": "Menengah",
        "question": "Choose the sentence that correctly uses the Present Perfect Continuous to emphasize duration and visible current evidence:",
        "options": [
          "The engineering department has been developing this aerospace turbine for five consecutive years.",
          "The engineering department is developing this aerospace turbine since five years.",
          "The engineering department has developed this aerospace turbine since five years ago continuously.",
          "The engineering department had been developing this aerospace turbine for five years now."
        ],
        "correctAnswer": "The engineering department has been developing this aerospace turbine for five consecutive years.",
        "explanation": "Present Perfect Continuous (has/have been + V-ing) digunakan untuk menekankan kontinuitas durasi aksi yang dimulai di masa lampau dan masih terus berlangsung hingga saat ini.",
        "ruleReference": "Modul 26: Present Perfect Continuous Aspect"
      },
      {
        "id": "q-m26-1",
        "category": "Tenses Logic",
        "difficulty": "Dasar",
        "question": "Epidemiologists _____ the efficacy of the new therapeutic agent for over six months.",
        "options": [
          "are evaluating",
          "have been evaluating",
          "evaluated",
          "evaluate"
        ],
        "correctAnswer": "have been evaluating",
        "explanation": "Frasa durasi \"for over six months\" yang masih berlangsung hingga kini menuntut Present Perfect Continuous -> \"have been evaluating\".",
        "ruleReference": "Modul 26: Present Perfect Continuous for Duration"
      },
      {
        "id": "q-m26-2b",
        "category": "Tenses Logic",
        "difficulty": "Menengah",
        "question": "The professor _____ her latest research paper for the past six months and hopes to submit it next week.",
        "options": [
          "has been writing",
          "wrote",
          "is writing",
          "had written"
        ],
        "correctAnswer": "has been writing",
        "explanation": "\"For the past six months\" adalah signal word Present Perfect Continuous, yang menyatakan aksi yang dimulai di masa lalu dan masih berlanjut hingga sekarang.",
        "ruleReference": "Modul 26: Present Perfect Continuous with Duration Signal"
      },
      {
        "id": "q-m26-3b",
        "category": "Tenses Logic",
        "difficulty": "Lanjutan",
        "question": "Choose the correct tense for generalizable scientific fact: \"Water _____ at 100 degrees Celsius at sea level.\"",
        "options": [
          "boiled",
          "is boiling",
          "boils",
          "has boiled"
        ],
        "correctAnswer": "boils",
        "explanation": "Untuk fakta ilmiah yang bersifat universal dan abadi (Timeless Scientific Truth), bahasa Inggris menggunakan Simple Present, bahkan jika fakta tersebut ditemukan di masa lalu.",
        "ruleReference": "Modul 26: Simple Present for Universal Scientific Truths"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m26-2",
        "flawedSentence": "I am living in Oxford since three years.",
        "flawLocation": "am living ... since three years",
        "correctedSentence": "I have been living in Oxford for three years.",
        "linguisticExplanation": "Untuk durasi rentang waktu (\"tiga tahun\"), gunakan preposisi for (bukan since) dan tenses Present Perfect Continuous (bukan am living). Since hanya untuk titik awal waktu (since 2021).",
        "acceptedVariations": [
          "I have lived in Oxford for three years."
        ]
      },
      {
        "id": "ec-m26-1",
        "flawedSentence": "The research laboratory is operating in Geneva since 1995.",
        "flawLocation": "is operating ... since 1995",
        "correctedSentence": "The research laboratory has been operating in Geneva since 1995.",
        "linguisticExplanation": "Keterangan waktu \"since 1995\" menuntut Present Perfect / Present Perfect Continuous, bukan Present Continuous \"is operating\"."
      },
      {
        "id": "ec-m26-2",
        "flawedSentence": "The policy, which introduces since last year, has significantly reduced carbon emissions.",
        "flawLocation": "which introduces since last year",
        "correctedSentence": "The policy, which has been introduced since last year, has significantly reduced carbon emissions.",
        "linguisticExplanation": "\"Since last year\" adalah signal word Present Perfect. Relative clause harus menggunakan Present Perfect: \"which has been introduced since last year\"."
      }
    ],
    "prerequisite": "Modul 15 (Prepositions)"
  },
  {
    "id": "modul-27-past-dimensions",
    "stageNumber": 2,
    "stageName": "Fase 2: Elementary (CEFR A2)",
    "categoryKey": "Tenses Logic",
    "moduleNumber": 17,
    "title": "Past Dimensions: Simple Past, Past Continuous, Past Perfect, dan Past Perfect Continuous",
    "subtitle": "Kronologi peristiwa lampau, interupsi latar belakang, dan aksi terdahulu",
    "levelBadge": "Fase 2 (A2) · Modul 17",
    "estimatedMinutes": 30,
    "mentalModelIntro": "Dalam bahasa Indonesia, kita cukup menaikkan intonasi di akhir kalimat berita untuk bertanya. Namun dalam bahasa Inggris, melontarkan pertanyaan adalah operasi sintaksis yang presisi: kata kerja bantu wajib melompat mendahului subjek agar pendengar seketika tahu kamu sedang membuka penyelidikan.\n\nDi modul ini, kamu akan menguasai inversi kalimat tanya langsung dengan Do-Support, merapikan struktur pertanyaan terselubung (Embedded Questions) dalam rumusan masalah akademik, memainkan Question Tags berpolaritas magnetik, serta menyingkap rahasia Subject Questions tanpa Do-Support.",
    "coreConceptSummary": "Direct Questions (pertanyaan langsung) mewajibkan inversi dengan memajukan Auxiliary Verb mendahului subjek (\"Has the sample arrived?\"), atau memanggil Do-Support jika tidak ada kata bantu bawaan (\"Did the team discover an anomaly?\"). Namun, Subject Questions (Who/What sebagai subjek penanya) hindari diinversi dan tidak memakai do-support (\"Who discovered the anomaly?\").\n\nEmbedded Questions (pertanyaan terselubung dalam klausa lain) wajib mengembalikan urutan kata menjadi format deklaratif normal Subjek + Kata Kerja tanpa do-support (\"The study investigates how the pathogen enters cells\"). Question Tags bekerja seperti magnet berpolaritas terbalik: kalimat positif menuntut ekor tag negatif (\"The data is conclusive, isn't it?\"), dan sebaliknya.",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Inversi Auxiliary-Subjek pada Kalimat Tanya Langsung (Direct Questions)",
        "explanation": "Saat kamu ingin melontarkan pertanyaan secara langsung, bayangkan ada aturan lalu lintas yang harus dipatuhi. Aturan utamanya: sang kata kerja bantu atau Auxiliary Verb (seperti Do, Be, Have, atau Modal) harus melompat ke depan, tepat sebelum subjek kalimat. Namun, kalau kalimat aslimu ternyata tidak punya asisten ini, jangan panik! Kamu wajib memanggil tenaga bala bantuan bernama Do-Support agar posisi tanyanya tetap valid dan strukturnya enak didengar.",
        "formula": "[Question Word / WH] + [AUXILIARY VERB] + [SUBJECT] + [MAIN VERB]?",
        "examples": [
          {
            "sentence": "Why did the telemetry sensors record abnormal radiation spikes?",
            "translation": "Mengapa sensor telemetri merekam lonjakan radiasi abnormal?",
            "note": "Why + did (Aux) + sensors (Subj) + record (V1)?"
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Indirect / Embedded Questions: Aturan Pengembalian Urutan S+V",
        "explanation": "Coba perhatikan saat sebuah pertanyaan 'disembunyikan' ke dalam kalimat lain, misalnya 'I wonder where he went'. Begitu pertanyaan ini menyusup menjadi embedded question, ia langsung kehilangan wujud tanyanya dan berubah total menjadi kalimat pernyataan deklaratif normal (Subject + Verb). Ingat baik-baik, di posisi ini kamu dilarang keras melakukan lompatan inversi auxiliary seperti pada pertanyaan langsung. kesalahan utama ini sering terjadi, jadi jaga agar susunan katamu tetap kalem dan teratur.",
        "formula": "Introductory Phrase + WH-word / if / whether + [SUBJECT] + [FINITE VERB] (Tanpa Inversi)",
        "examples": [
          {
            "sentence": "The researchers investigated how the viral pathogen enters human cells.",
            "translation": "Para peneliti menyelidiki bagaimana patogen virus tersebut memasuki sel manusia.",
            "note": "how + pathogen (S) + enters (V) - BUKAN how does the pathogen enter."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "The study analyzed why did the economic policy fail.",
          "correctSentence": "The study analyzed why the economic policy failed.",
          "linguisticReason": "Dalam klausa tertanam (Embedded Question), urutan kata harus kembali ke susunan deklaratif normal Subjek + Verba tanpa do-support \"did\"."
        }
      },
      {
        "stepNumber": "03",
        "title": "Tag Questions: Polaritas Berlawanan & Intonasi",
        "explanation": "Pernahkah kamu ngobrol dan mencari persetujuan dari lawan bicaramu dengan tambahan '...kan?' di akhir kalimat? Itulah fungsi Question Tags! Aturannya mirip magnet yang saling tarik-menarik dengan polaritas berlawanan. Jika kalimatmu positif, tag di belakang harus negatif ('The data is conclusive, isn't it?'), dan sebaliknya, kalimat negatif selalu menuntut akhir yang positif. Ini adalah trik jitu untuk membuat percakapanmu terasa jauh lebih hidup dan memancing respons.",
        "formula": "Positive Statement, + Negative Tag? | Negative Statement, + Positive Tag?",
        "examples": [
          {
            "sentence": "The empirical methodology adheres to international standards, doesn't it?",
            "translation": "Metodologi empiris tersebut mematuhi standar internasional, bukan?",
            "note": "adheres (Present) -> doesn't it?"
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Pertanyaan Subjek vs Pertanyaan Objek",
        "explanation": "Ada satu kesalahan umum batman dalam membuat pertanyaan yang sering bikin orang bingung. Ketika kata tanya andalanmu (Who atau What) ternyata berperan langsung sebagai pelaku utama atau Subjek, aturan main berubah drastis. Kamu DILARANG keras menyisipkan Do-Support di dalamnya. Susun saja kata-katanya persis seperti kalimat pernyataan biasa, seperti 'Who discovered the Higgs boson?', dan kalimat tanyamu akan mengalir mulus tanpa terkesan kaku.",
        "formula": "Subject Question: WHO / WHAT + [VERB] + [OBJECT]? (Tanpa Do/Does/Did)",
        "examples": [
          {
            "sentence": "Who discovered the Higgs boson particle at CERN?",
            "translation": "Siapa yang menemukan partikel Higgs boson di CERN?",
            "note": "Who discovered (bukan Who did discover)."
          },
          {
            "sentence": "What caused the unexpected market volatility?",
            "translation": "Apa yang menyebabkan volatilitas pasar yang tak terduga itu?",
            "note": "What caused (bukan What did cause)."
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "IELTS Writing Task 1 grafik historis menuntut penguasaan Past Simple dan Past Perfect (By 2000, production had overtaken consumption).",
      "toeflApplication": "TOEFL Structure menguji keabsahan urutan Past Perfect dengan kata hubung by the time, before, after.",
      "scoringImpact": "Meningkatkan koherensi kronologis laporan data."
    },
    "goldenRules": [
      "Gunakan Past Perfect (had + V3) hanya bila ada peristiwa masa lalu lain sebagai titik acuan pembanding.",
      "Waktu lampau spesifik (yesterday, in 2010, two days ago) WAJIB menggunakan Simple Past (V2), bukan Present Perfect."
    ],
    "questions": [
      {
        "id": "q-m27-3",
        "category": "Tenses Logic",
        "difficulty": "Lanjutan",
        "question": "Which sentence correctly employs \"used to\" versus \"would\" for past states versus repeated past actions?",
        "options": [
          "The historic university town used to have a flourishing textile trade in the nineteenth century.",
          "The historic university town would have a flourishing textile trade in the nineteenth century.",
          "The historic university town was used to have a flourishing textile trade.",
          "The historic university town used to having a flourishing textile trade."
        ],
        "correctAnswer": "The historic university town used to have a flourishing textile trade in the nineteenth century.",
        "explanation": "Untuk menyatakan stative conditions (kondisi/keadaan statis di masa lampau seperti kepemilikan/eksistensi), kita HANYA boleh menggunakan used to (BUKAN would). Would hanya digunakan untuk repeated dynamic actions (kebiasaan berulang).",
        "ruleReference": "Modul 27: Used to vs Would in Historical Registers"
      },
      {
        "id": "q-m27-2",
        "category": "Tenses Logic",
        "difficulty": "Menengah",
        "question": "Identify the sentence that correctly uses the Past Perfect to establish chronological priority between two past events:",
        "options": [
          "By the time the emergency response team arrived, the fire had consumed the warehouse archives.",
          "By the time the emergency response team had arrived, the fire consumed the warehouse archives.",
          "By the time the emergency response team arrived, the fire has consumed the warehouse archives.",
          "When the emergency response team was arriving, the fire already consumed the warehouse archives."
        ],
        "correctAnswer": "By the time the emergency response team arrived, the fire had consumed the warehouse archives.",
        "explanation": "Peristiwa yang terjadi lebih dulu di masa lampau (kebakaran melalap arsip) wajib menggunakan Past Perfect (had consumed), sedangkan peristiwa masa lampau yang menyusul (tim damkar tiba) menggunakan Simple Past (arrived).",
        "ruleReference": "Modul 27: Past Perfect Temporal Sequencing"
      },
      {
        "id": "q-m27-1",
        "category": "Tenses Logic",
        "difficulty": "Menengah",
        "question": "By the time the peer review committee convened, the lead researcher _____ a revised manuscript.",
        "options": [
          "already submitted",
          "had already submitted",
          "has already submitted",
          "was submitting"
        ],
        "correctAnswer": "had already submitted",
        "explanation": "Peristiwa pengiriman naskah selesai SEBELUM komite berkumpul di masa lalu (Past Perfect) -> \"had already submitted\".",
        "ruleReference": "Modul 27: Past Perfect Chronology"
      },
      {
        "id": "q-m27-2b",
        "category": "Tenses Logic",
        "difficulty": "Menengah",
        "question": "When the inspector arrived at the pharmaceutical plant, the quality control team _____ the final batch of vaccines.",
        "options": [
          "tested",
          "was testing",
          "had tested",
          "has been testing"
        ],
        "correctAnswer": "was testing",
        "explanation": "Past Continuous (\"was testing\") digunakan untuk aksi latar belakang yang sedang berlangsung ketika aksi lain (Past Simple \"arrived\") terjadi sebagai interupsi.",
        "ruleReference": "Modul 27: Past Continuous as Background Action"
      },
      {
        "id": "q-m27-3b",
        "category": "Tenses Logic",
        "difficulty": "Lanjutan",
        "question": "By the time the grant funding was withdrawn, the research team _____ for over two years on the climate model.",
        "options": [
          "worked",
          "has been working",
          "had been working",
          "was working"
        ],
        "correctAnswer": "had been working",
        "explanation": "Past Perfect Continuous (\"had been working\") menekankan durasi aksi yang berlangsung sebelum titik referensi di masa lampau. Signal: \"for over two years\" + past reference point.",
        "ruleReference": "Modul 27: Past Perfect Continuous for Duration Before Past Event"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m27-2",
        "flawedSentence": "The laboratory technician had completed the titration yesterday.",
        "flawLocation": "had completed ... yesterday",
        "correctedSentence": "The laboratory technician completed the titration yesterday.",
        "linguisticExplanation": "Ketika keterangan waktu lampau spesifik disebutkan (\"yesterday\"), gunakan Simple Past, bukan Past Perfect. Past Perfect hanya digunakan jika ada keterkaitan sebelum peristiwa lampau lainnya.",
        "acceptedVariations": []
      },
      {
        "id": "ec-m27-1",
        "flawedSentence": "The economist has published a landmark paper in 1998.",
        "flawLocation": "has published ... in 1998",
        "correctedSentence": "The economist published a landmark paper in 1998.",
        "linguisticExplanation": "Keterangan waktu lampau definit spesifik \"in 1998\" mewajibkan Simple Past (V2 \"published\"), bukan Present Perfect."
      },
      {
        "id": "ec-m27-2",
        "flawedSentence": "By the time the final results were published, the lead researcher already left the institution.",
        "flawLocation": "already left",
        "correctedSentence": "By the time the final results were published, the lead researcher had already left the institution.",
        "linguisticExplanation": "\"By the time + Simple Past\" membutuhkan Past Perfect di klausa lainnya. Kepergian peneliti (had left) terjadi SEBELUM hasil diterbitkan (were published)."
      }
    ],
    "prerequisite": "Modul 16 (Present Dimensions)"
  },
  {
    "id": "modul-28-future-dimensions",
    "stageNumber": 2,
    "stageName": "Fase 2: Elementary (CEFR A2)",
    "categoryKey": "Tenses Logic",
    "moduleNumber": 18,
    "title": "Future Dimensions: Will, Be Going To, Future Continuous, dan Future Perfect",
    "subtitle": "Prediksi teoretis, rencana konkret, proyeksi proses, dan target tuntas batas waktu",
    "levelBadge": "Fase 2 (A2) · Modul 18",
    "estimatedMinutes": 25,
    "mentalModelIntro": "Bayangkan menyalin kutipan wawancara seorang pakar dan menyampaikannya kembali ke laporanmu hari ini. Dalam bahasa Inggris, menceritakan kembali ucapan masa lalu menuntut penyesuaian perspektif ruang dan waktu secara menyeluruh melalui prinsip Reported Speech.\n\nDi modul ini, kamu akan melatih intuisi memundurkan tenses (Tense Backshift), mengenali pengecualian hukum alam abadi yang tidak boleh dimundurkan waktunya, menggeser penanda ruang dan waktu (deiksis), serta mengganti kata said yang monoton dengan Academic Reporting Verbs bernuansa tajam.",
    "coreConceptSummary": "Reported Speech menerapkan Tense Backshift (mundur tenses satu tingkat) ketika kata kerja pengantar berada dalam bentuk lampau seperti said atau reported: Present Simple bergeser ke Past Simple, Present Perfect ke Past Perfect, dan will menjadi would. Penanda deiksis waktu dan tempat ikut bergeser (now menjadi then, here menjadi there, today menjadi that day).\n\nPengecualian mutlak: jika proposisi yang dilaporkan merupakan kebenaran ilmiah abadi atau hukum alam universal, tenses tetap dipertahankan dalam Present Tense (\"Newton proved that gravity attracts mass\"). Tingkatkan register tulisan dengan mengganti said memakai Academic Reporting Verbs kritis seperti contend, hypothesize, assert, dan demonstrate.",
    "sections": [
      {
        "stepNumber": "01",
        "title": "Prinsip Backshift of Tenses pada Reporting Verbs Lampau",
        "explanation": "Bayangkan kamu menjadi seorang pembawa berita yang menceritakan kembali gosip kemarin. Kalau kata pengantarmu menggunakan bentuk masa lalu seperti said atau reported, bersiaplah melakukan backshift atau memundurkan waktu! Seluruh tenses di dalam cerita yang kamu laporkan harus ikut mundur satu langkah: Present Simple menjadi Past Simple, Will menjadi Would, dan Can menjadi Could. Penyesuaian waktu ini wajib agar ceritamu akurat dan tidak melampaui kenyataan saat ini.",
        "formula": "Direct: \"The model is accurate\" -> Reported: He stated that the model was accurate.",
        "examples": [
          {
            "sentence": "Direct: \"We have completed the sequencing,\" the lead geneticist announced.",
            "translation": "\"Kami telah menyelesaikan pengurutan,\" umumkan ketua ahli genetika itu.",
            "note": "Direct speech."
          },
          {
            "sentence": "Reported: The lead geneticist announced that they had completed the sequencing.",
            "translation": "Ketua ahli genetika tersebut mengumumkan bahwa mereka telah menyelesaikan pengurutan itu.",
            "note": "have completed -> had completed (Backshift)."
          }
        ]
      },
      {
        "stepNumber": "02",
        "title": "Pengecualian Backshift: Kebenaran Abadi & Fakta Universal",
        "explanation": "Tapi tunggu dulu, aturan backshift ternyata punya pengecualian keren! Kalau kamu melaporkan fakta ilmiah abadi, hukum alam, atau sesuatu yang kebenarannya masih sangat valid sampai detik ini, kamu bebas dari kewajiban memundurkan tenses. Kata kerjanya tetap dipertahankan dalam Present Tense. Jadi, saat menceritakan bahwa bumi itu bulat, kamu tak perlu mengubahnya ke masa lalu, karena kebenarannya tidak pernah kedaluwarsa.",
        "formula": "Past Reporting Verb + that + [UNIVERSAL TRUTH DALAM PRESENT TENSE]",
        "examples": [
          {
            "sentence": "Newton demonstrated that gravitational force decreases with the square of the distance.",
            "translation": "Newton mendemonstrasikan bahwa gaya gravitasi berkurang seiring kuadrat jarak.",
            "note": "decreases tetap Present Tense karena hukum fisika universal."
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Penyesuaian Deiksis Waktu, Tempat, dan Pronomina (Deictic Shifts)",
        "explanation": "Selain memundurkan tenses, jangan lupa bahwa perspektif waktu dan tempat juga ikut bergeser saat melaporkan ucapan orang lain. Kamu harus menyesuaikan 'kapan' dan 'di mana' kejadian itu berlangsung dari sudut pandang ceritamu sekarang. Otomatis, deiksis seperti now berubah menjadi then, today disulap jadi that day, dan here harus bergeser menjadi there. Trik ini penting agar pendengarmu tidak kebingungan dan merasa sedang berada di ruang waktu yang salah.",
        "formula": "now -> then | today -> that day | tomorrow -> the following day | here -> there",
        "examples": [
          {
            "sentence": "The director confirmed that the symposium would take place the following month.",
            "translation": "Direktur mengonfirmasi bahwa simposium tersebut akan berlangsung pada bulan berikutnya.",
            "note": "would take place the following month (bukan next month)."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Reporting Verbs Akademik Tingkat Tinggi & Pola Sintaksisnya",
        "explanation": "Jujur saja, menulis kata said berulang kali dalam esai akademik itu rasanya sangat membosankan dan kurang meyakinkan. Mulai sekarang, tingkatkan wibawa tulisanmu dengan Reporting Verbs yang lebih kritis dan bertenaga. Gunakan argue, assert, atau demonstrate untuk memperkuat argumen, dan coba urge atau advise untuk menyarankan sesuatu. Dengan variasi kata kerja yang tepat, esaimu seketika akan terdengar sekelas publikasi peneliti profesional.",
        "formula": "Academic Verbs: hypothesize / contend / demonstrate / emphasize that...",
        "examples": [
          {
            "sentence": "Vance (2022) contended that macroeconomic inflation stems primarily from supply chain bottlenecks.",
            "translation": "Vance (2022) menegaskan bahwa inflasi makroekonomi terutama berasal dari kemacetan rantai pasok.",
            "note": "contended that = klaim akademik formal."
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "Proyeksi masa depan pada grafik IELTS Task 1 (It is projected that by 2050 emissions will have doubled...) menghasilkan skor grammar tertinggi.",
      "toeflApplication": "TOEFL Structure menguji struktur by the time + Present Simple, S + will have + V3.",
      "scoringImpact": "Meningkatkan variasi tenses futuristik berstandar akademik."
    },
    "goldenRules": [
      "Gunakan Future Perfect (will have + V3) setiap kali ada penanda batas waktu By [Future Year/Deadline].",
      "Dalam anak kalimat waktu (time clause: when, before, as soon as), jangan gunakan \"will\", gunakan Simple Present (When he arrives, BUKAN When he will arrive)."
    ],
    "questions": [
      {
        "id": "q-m28-3",
        "category": "Tenses Logic",
        "difficulty": "Lanjutan",
        "question": "Which sentence correctly follows the future time clause rule (subordinate clause after \"as soon as\", \"when\", \"until\")?",
        "options": [
          "The clinical trial will proceed as soon as the regulatory authority grants ethical clearance.",
          "The clinical trial will proceed as soon as the regulatory authority will grant ethical clearance.",
          "The clinical trial proceeds as soon as the regulatory authority will have granted ethical clearance.",
          "The clinical trial will have proceeded as soon as the regulatory authority shall grant clearance."
        ],
        "correctAnswer": "The clinical trial will proceed as soon as the regulatory authority grants ethical clearance.",
        "explanation": "Dalam anak kalimat keterangan waktu masa depan (Future Time Clause setelah when, as soon as, before, until), verba TIDAK boleh menggunakan will, melainkan wajib menggunakan Simple Present (grants).",
        "ruleReference": "Modul 28: Future Time Clauses and Present Indicative Rule"
      },
      {
        "id": "q-m28-2",
        "category": "Tenses Logic",
        "difficulty": "Menengah",
        "question": "Choose the sentence that correctly applies the Future Perfect tense for a future milestone:",
        "options": [
          "By the end of this decade, artificial intelligence will have transformed medical diagnostic procedures.",
          "By the end of this decade, artificial intelligence will transform medical diagnostic procedures.",
          "By the end of this decade, artificial intelligence is going to have transform medical diagnostic procedures.",
          "By the end of this decade, artificial intelligence will be transformed medical diagnostic procedures."
        ],
        "correctAnswer": "By the end of this decade, artificial intelligence will have transformed medical diagnostic procedures.",
        "explanation": "Frasa penanda batas waktu masa depan \"By + [future time]\" menuntut penggunaan Future Perfect (will have + V3) untuk menunjukkan bahwa aksi tersebut akan telah tuntas sebelum batas waktu tersebut tercapai.",
        "ruleReference": "Modul 28: Future Perfect Milestone Constructions"
      },
      {
        "id": "q-m28-1",
        "category": "Tenses Logic",
        "difficulty": "Menengah",
        "question": "By the end of the fiscal decade, renewable energy sources _____ fossil fuels in total output.",
        "options": [
          "will surpass",
          "will have surpassed",
          "surpassed",
          "have surpassed"
        ],
        "correctAnswer": "will have surpassed",
        "explanation": "Penanda waktu \"By the end of the fiscal decade\" menuntut Future Perfect -> \"will have surpassed\".",
        "ruleReference": "Modul 28: Future Perfect with By-Time Marker"
      },
      {
        "id": "q-m28-2b",
        "category": "Tenses Logic",
        "difficulty": "Menengah",
        "question": "By 2030, scientists predict that renewable energy _____ the primary source of electricity globally.",
        "options": [
          "will become",
          "will have become",
          "becomes",
          "is becoming"
        ],
        "correctAnswer": "will have become",
        "explanation": "Future Perfect (\"will have become\") digunakan untuk menyatakan peristiwa yang akan SELESAI sebelum titik waktu tertentu di masa depan (\"By 2030\"). Signal: \"by + future time reference\".",
        "ruleReference": "Modul 28: Future Perfect with By + Future Time"
      },
      {
        "id": "q-m28-3b",
        "category": "Tenses Logic",
        "difficulty": "Lanjutan",
        "question": "Which sentence correctly uses \"be going to\" to express a PLANNED INTENTION with visible evidence?",
        "options": [
          "Look at those dark clouds, it will rain.",
          "Look at those dark clouds, it is going to rain.",
          "Look at those dark clouds, it rains.",
          "Look at those dark clouds, it would rain."
        ],
        "correctAnswer": "Look at those dark clouds, it is going to rain.",
        "explanation": "\"Be going to\" digunakan untuk prediksi berdasarkan bukti nyata yang dapat diamati (\"Look at those dark clouds\"). \"Will\" lebih tepat untuk prediksi tanpa bukti langsung.",
        "ruleReference": "Modul 28: Be Going To for Evidence-Based Prediction"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m28-2",
        "flawedSentence": "When the international delegates will arrive tomorrow, we will start the summit.",
        "flawLocation": "will arrive",
        "correctedSentence": "When the international delegates arrive tomorrow, we will start the summit.",
        "linguisticExplanation": "Dalam anak kalimat keterangan waktu (Time Clause setelah when, as soon as, before), gunakan Simple Present (arrive), bukan modal will.",
        "acceptedVariations": []
      },
      {
        "id": "ec-m28-1",
        "flawedSentence": "When the international delegation will arrive tomorrow, the rector will deliver the keynote address.",
        "flawLocation": "will arrive",
        "correctedSentence": "When the international delegation arrives tomorrow, the rector will deliver the keynote address.",
        "linguisticExplanation": "Dalam anak kalimat waktu yang diawali \"When\", masa depan diungkapkan dengan Simple Present \"arrives\", bukan \"will arrive\"."
      },
      {
        "id": "ec-m28-2",
        "flawedSentence": "The conference is going to begin in exactly five minutes from now, so please take your seats.",
        "flawLocation": "is going to begin",
        "correctedSentence": "The conference is about to begin, so please take your seats.",
        "linguisticExplanation": "\"Is about to + Verb\" lebih tepat untuk peristiwa yang akan terjadi dalam hitungan menit (imminent future). \"Be going to\" lebih cocok untuk rencana yang sudah diatur sebelumnya."
      }
    ],
    "prerequisite": "Modul 17 (Past Dimensions)"
  },
  {
    "id": "modul-03-have-has-had-mastery",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 19,
    "title": "Peran Ganda Have, Has, Had: Kepemilikan, Perfect Aspect & Keharusan",
    "subtitle": "Membedakan Have sebagai kata kerja utama (milik), auxiliary Perfect (have + V3), dan modalitas (have to)",
    "levelBadge": "Fase 3 (B1) · Modul 19",
    "estimatedMinutes": 25,
    "mentalModelIntro": "Dalam bahasa Indonesia, kata \"punya\" dan \"sudah\" berada di dua ruangan terpisah. Namun dalam bahasa Inggris, keluarga kata HAVE (have, has, had) menyatukan konsep kepemilikan benda dan penyelesaian waktu dalam satu tata bahasa yang elegan. Memahami HAVE berarti membuka kunci bagaimana penutur asli mengelola hak milik, urutan waktu peristiwa, dan pembagian tugas dalam kalimat.\n\nDi modul ini, kamu akan membedakan kapan HAVE bertindak sebagai kata kerja utama (Main Verb) bermakna kepemilikan yang dilarang memakai akhiran -ing, dan kapan ia bertransformasi menjadi kata kerja bantu (Auxiliary Verb) pembentuk aspek perfek (Perfect Aspect). Kita juga akan menjelajahi struktur kausatif (Causative), yaitu seni mendelegasikan pekerjaan kepada pihak lain secara formal.",
    "coreConceptSummary": "HAVE memiliki peran ganda: saat berdiri sendiri bersama kata benda, ia adalah Main Verb (kata kerja utama) bermakna kepemilikan statif yang tidak boleh memakai bentuk -ing dan wajib memakai bantuan Do-support saat dinegasikan (\"I do not have a car\", bukan \"I haven't a car\"). Saat disandingkan dengan kata kerja bentuk ketiga (V3), HAVE beralih menjadi Auxiliary Verb (kata kerja bantu) pembentuk Perfect Aspect untuk menjembatani masa lalu dengan masa kini (have/has + V3) atau masa lampau yang lebih awal (had + V3).\n\nDalam laras formal, HAVE juga digunakan dalam Causative Construction (struktur kausatif) untuk menyatakan pendelegasian tindakan kepada pihak lain (\"had the students summarize the paper\" atau bentuk pasif \"had the dataset verified\").",
    "decisionTree": [
      {
        "step": "Langkah 1: Analisis Kata Setelah Have/Has/Had",
        "question": "Apakah kata setelah Have/Has/Had berupa Noun, Verb 3 (Past Participle), atau \"to + Verb\"?",
        "branches": [
          {
            "condition": "Noun / Benda",
            "outcome": "Fungsi Kepemilikan (Possession)",
            "rule": "Contoh: The university has extensive digital archives."
          },
          {
            "condition": "Verb 3 (Past Participle)",
            "outcome": "Fungsi Auxiliary (Perfect Aspect)",
            "rule": "Contoh: The researchers have published their results."
          },
          {
            "condition": "to + Verb 1",
            "outcome": "Fungsi Modalitas / Keharusan (Obligation)",
            "rule": "Contoh: All applicants have to submit official transcripts."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "We have got a lot of data to check.",
      "standard": "We have substantial data to examine.",
      "academicHigh": "The laboratory has accumulated an extensive repository of empirical data.",
      "analysis": "Dalam penulisan formal akademik, hindari bentuk kolokial \"have got\", gunakan \"have\" atau padanan leksikal padat seperti \"accumulated\" / \"possesses\"."
    },
    "canDoChecklist": [
      "Mampu menentukan secara akurat penggunaan Have vs Has berdasarkan subjek kalimat.",
      "Mampu membedakan secara instan kapan Have berstatus kata kerja utama vs kata kerja bantu.",
      "Tidak pernah salah membentuk negasi untuk kepemilikan (He hasn't a car ❌ -> He does not have a car ✔)."
    ],
    "pocketAxioms": [
      "Prinsip Perfect: HAVE/HAS/HAD sebagai auxiliary WAJIB diikuti Verb 3 (Past Participle).",
      "Prinsip Negasi Kepemilikan: Pada Simple Present, buat negasi dengan DO/DOES NOT HAVE, bukan have not."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Dualitas Peran: Main Verb (Kepemilikan) vs Auxiliary Verb (Aspek Perfek)",
        "explanation": "Bayangkan seorang aktor serbabisa yang bisa menjadi pemeran utama atau sekadar asisten sutradara yang hebat. Kata 'HAVE' memiliki dualitas peran yang sangat unik; jika ia berdiri sendiri ditemani kata benda, ia adalah Main Verb yang dengan bangga menyatakan kepemilikan. Tapi coba perhatikan saat HAVE berpasangan dengan kata kerja bentuk ketiga (V3), ia rela mundur menjadi Auxiliary Verb. Dalam peran pembantu inilah ia membantu menciptakan nuansa waktu yang kompleks seperti Present Perfect, Past Perfect, atau Future Perfect.",
        "formula": "Main Verb: Subject + HAVE/HAS/HAD + Noun Phrase | Auxiliary Verb: Subject + HAVE/HAS/HAD + Past Participle (V3)",
        "examples": [
          {
            "sentence": "The laboratory has state-of-the-art spectrometry equipment.",
            "translation": "Laboratorium tersebut memiliki peralatan spektrometri canggih.",
            "note": "has = Main Verb (Kepemilikan / Possession)."
          },
          {
            "sentence": "The researchers have conducted three consecutive clinical trials.",
            "translation": "Para peneliti telah melaksanakan tiga uji klinis berturut-turut.",
            "note": "have = Auxiliary Verb pengusung aspek Present Perfect bersama V3 conducted."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "I have a car -> Negative: I haven't a car (American / Modern standard).",
          "correctSentence": "I do not have a car (Standard Modern English).",
          "linguisticReason": "Ketika HAVE berfungsi sebagai Main Verb kepemilikan, bentuk negasi dan kalimat tanyanya membutuhkan Do-Support (do not have / does not have), bukan penambahan langsung not pada have."
        }
      },
      {
        "stepNumber": "02",
        "title": "Morfologi Infleksi & Keselarasan Subjek Waktu (Concord)",
        "explanation": "Pernah merasa aturan bahasa Inggris itu kadang pilih kasih? Nah, perhatikan tingkah HAVE di masa sekarang (Present Tense), di mana ia harus berubah bentuk menjadi HAS khusus untuk melayani subjek Orang Ketiga Tunggal yang eksklusif (He, She, It, atau benda tunggal). Namun, cerita ini menjadi jauh lebih sederhana dan merata saat kita masuk ke masa lampau (Past Tense). Semua pembedaan subjek itu dilebur habis, di mana HAVE dan HAS bersatu menjadi wujud tunggal yang kokoh: HAD.",
        "formula": "Present: [I/You/We/They/Plural] HAVE | [He/She/It/Singular/Uncountable] HAS || Past: [All Subjects] HAD",
        "examples": [
          {
            "sentence": "The academic institution has established a new sustainability endowment.",
            "translation": "Institusi akademik tersebut telah mendirikan dana abadi keberlanjutan baru.",
            "note": "The academic institution = Subjek tunggal orang ke-3 -> HAS."
          },
          {
            "sentence": "Prior to the 2020 reforms, the department had published fewer annual papers.",
            "translation": "Sebelum reformasi tahun 2020, departemen tersebut telah menerbitkan lebih sedikit makalah tahunan.",
            "note": "had published = Past Perfect untuk peristiwa yang tuntas sebelum titik lampau 2020."
          }
        ]
      },
      {
        "stepNumber": "03",
        "title": "Konstruksi Kausatif: \"Have something done\" vs \"Have someone do\"",
        "explanation": "Tidak selamanya kamu harus mengotori tanganmu sendiri untuk menyelesaikan suatu pekerjaan, bukan? Dalam ragam formal, HAVE sering dimanfaatkan dalam struktur Kausatif (Causative Construction) yang sangat elegan. Alih-alih melakukan aksi itu sendiri, kamu menggunakan struktur ini untuk menunjukkan bahwa kamu mengatur atau menginstruksikan pihak profesional lain untuk melakukannya. Ini adalah cara tata bahasa untuk bilang: 'Aku punya kuasa agar hal ini diselesaikan oleh orang lain.'",
        "formula": "Kausatif Pasif: Subject + HAVE/HAS/HAD + Object + Past Participle (V3) | Kausatif Aktif: Subject + HAVE + Agent + Bare Infinitive (V1)",
        "examples": [
          {
            "sentence": "The research director had the statistical dataset verified by an independent statistician.",
            "translation": "Direktur penelitian meminta kumpulan data statistik tersebut diverifikasi oleh ahli statistik independen.",
            "note": "had [the dataset] verified = Kausatif Pasif."
          },
          {
            "sentence": "The professor had her graduate students summarize the journal articles.",
            "translation": "Profesor tersebut meminta mahasiswa pascasarjananya meringkas artikel-artikel jurnal itu.",
            "note": "had [her students] summarize = Kausatif Aktif dengan Bare Infinitive summarize."
          }
        ]
      },
      {
        "stepNumber": "04",
        "title": "Kesalahan umum Statif vs Dinamis pada Kata Kerja \"Have\"",
        "explanation": "Bayangkan bedanya memegang status sebagai pemilik rumah, dengan sedang asyik menikmati makan malam di dalamnya. Saat HAVE bermakna kepemilikan mutlak (Stative Verb), ia adalah status diam yang tidak boleh hukumnya ditambahkan akhiran -ing (Continuous). Tapi coba perhatikan saat HAVE berubah wujud menjadi aktivitas dinamis, seperti sedang makan (having lunch) atau mengadakan rapat (having a meeting). Di momen-momen penuh aksi inilah, bentuk -ing sepenuhnya legal dan terdengar sangat natural.",
        "formula": "Statif (Kepemilikan): DILARANG -ing! | Dinamis (Aktivitas): BOLEH -ing!",
        "examples": [
          {
            "sentence": "The university currently has three overseas research campuses.",
            "translation": "Universitas tersebut saat ini memiliki tiga kampus penelitian di luar negeri.",
            "note": "Statif: Menyatakan kepemilikan fisik."
          },
          {
            "sentence": "The delegation is currently having a high-level discussion in Tokyo.",
            "translation": "Delegasi tersebut saat ini sedang mengadakan diskusi tingkat tinggi di Tokyo.",
            "note": "Dinamis: having a discussion bermakna sedang berdiskusi."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "I am having a laptop for my academic research.",
          "correctSentence": "I have a laptop for my academic research.",
          "linguisticReason": "Memiliki laptop adalah kondisi kepemilikan statif murni, sehingga tidak boleh menggunakan bentuk progresif \"am having\"."
        }
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penggunaan Present Perfect (Governments have implemented...) dan Past Perfect (By 2010, emissions had doubled...) krusial pada IELTS Writing Task 1 & 2.",
      "toeflApplication": "TOEFL Structure menguji konsistensi urutan waktu lampau Past Perfect (aksi yang terjadi sebelum peristiwa lampau lainnya).",
      "scoringImpact": "Meningkatkan skor tenses complexity dan chronological precision."
    },
    "goldenRules": [
      "Subjek Tunggal (He, She, It, The report) selalu menggunakan HAS (Present) atau HAD (Past).",
      "Subjek Jamak & I/You (I, You, We, They, The scholars) menggunakan HAVE (Present) atau HAD (Past).",
      "Setelah have/has/had sebagai kata kerja bantu, kata kerja berikutnya WAJIB berbentuk Verb 3."
    ],
    "questions": [
      {
        "id": "q-m03-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "The research committee _____ already approved the new biological safety protocols.",
        "options": [
          "have",
          "has",
          "having",
          "is"
        ],
        "correctAnswer": "has",
        "explanation": "Subjek \"The research committee\" bertindak sebagai entitas kolektif tunggal dalam konteks formal ini -> \"has approved\".",
        "ruleReference": "Modul 03: Singular Subject with Has"
      },
      {
        "id": "q-m03-2",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "By the time the audit commenced, the accountants _____ all discrepancies in the ledger.",
        "options": [
          "have resolved",
          "had resolved",
          "has resolved",
          "resolving"
        ],
        "correctAnswer": "had resolved",
        "explanation": "Peristiwa penyelesaian terjadi SEBELUM audit dimulai di masa lampau (Past Perfect) -> \"had resolved\".",
        "ruleReference": "Modul 03: Past Perfect Had + V3"
      },
      {
        "id": "q-m03-3",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "Neither the laboratory director nor the field technicians _____ access to the encrypted database.",
        "options": [
          "has",
          "have",
          "having",
          "is having"
        ],
        "correctAnswer": "have",
        "explanation": "Pada subjek korelasi \"Neither... nor...\", kata kerja mengikuti subjek terdekat yaitu \"the field technicians\" (jamak) -> \"have\".",
        "ruleReference": "Modul 03: Correlative Subject Agreement with Have"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m03-2",
        "flawedSentence": "She has not any sufficient financial resources for tuition.",
        "flawLocation": "has not any",
        "correctedSentence": "She does not have any sufficient financial resources for tuition.",
        "linguisticExplanation": "Dalam Simple Present saat \"have\" berfungsi sebagai Main Verb kepemilikan (bukan auxiliary), bentuk negatifnya wajib menggunakan operator \"does not have\" (American/International standard).",
        "acceptedVariations": [
          "She has no sufficient financial resources for tuition."
        ]
      },
      {
        "id": "ec-m03-1",
        "flawedSentence": "The clinical team have discovered an unexpected correlation in the data.",
        "flawLocation": "have discovered",
        "correctedSentence": "The clinical team has discovered an unexpected correlation in the data.",
        "linguisticExplanation": "\"The clinical team\" adalah subjek kolektif tunggal, sehingga harus dipasangkan dengan \"has discovered\"."
      }
    ],
    "prerequisite": "Modul 18 (Future Dimensions)"
  },
  {
    "id": "modul-11-core-verb-types",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 20,
    "title": "Core Verb Types: Transitive, Intransitive, dan Ergative Verbs",
    "subtitle": "Memahami predikat berobjek, predikat tanpa objek, dan kata kerja dua arah",
    "levelBadge": "Fase 3 (B1) · Modul 20",
    "estimatedMinutes": 25,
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
      "ieltsApplication": "Menghindari pasifisasi ilegal pada kata kerja intransitif seperti occurred, happened, died, emerged di IELTS Writing.",
      "toeflApplication": "TOEFL Written Expression secara berkala menguji pembedaan raise (transitive) vs rise (intransitive) dan lay vs lie.",
      "scoringImpact": "Mencegah distorsi gramatikal fatal."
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
          "The global temperature increased by 1.5 degrees Celsius over the decade.",
          "The scientist devoured the technical documentation eagerly.",
          "The laboratory technician slept soundly after the night shift.",
          "The supervisor handed the confidential memorandum directly to the dean."
        ],
        "correctAnswer": "The global temperature increased by 1.5 degrees Celsius over the decade.",
        "explanation": "\"Increase\" adalah verba ergatif: kita bisa mengatakan \"The emissions increased the temperature\" (transitive/causative) atau \"The temperature increased\" (intransitive/ergative tanpa perlu bentuk pasif).",
        "ruleReference": "Modul 11: Ergative and Labile Verbs in Academic Prose"
      },
      {
        "id": "q-m11-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Solar energy costs have _____ significantly over the past decade.",
        "options": [
          "fallen",
          "dropped down",
          "been fallen",
          "been dropped down"
        ],
        "correctAnswer": "fallen",
        "explanation": "\"Fall\" adalah intransitive verb aktif, sehingga tidak boleh dipasifkan -> \"have fallen\".",
        "ruleReference": "Modul 11: Intransitive Verbs"
      },
      {
        "id": "q-m11-2",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "The central bank decided to _____ interest rates to curb inflation.",
        "options": [
          "rise",
          "raise",
          "arise",
          "rose"
        ],
        "correctAnswer": "raise",
        "explanation": "Memerlukan kata kerja transitif yang mengambil objek langsung \"interest rates\" -> \"raise\".",
        "ruleReference": "Modul 11: Raise vs Rise Transitivity"
      },
      {
        "id": "q-m11-3b",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "The new laboratory equipment _____ efficiently, making it the preferred choice for delicate biomedical procedures.",
        "options": [
          "functions",
          "function",
          "is functioning",
          "are functioning"
        ],
        "correctAnswer": "functions",
        "explanation": "\"Equipment\" adalah uncountable noun tunggal. Dalam Simple Present yang menyatakan karakteristik umum alat, digunakan verb tunggal \"functions\".",
        "ruleReference": "Modul 11: Stative Characteristic Verb Agreement"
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
        ]
      },
      {
        "id": "ec-m11-1",
        "flawedSentence": "A major breakthrough was occurred during the third trial.",
        "flawLocation": "was occurred",
        "correctedSentence": "A major breakthrough occurred during the third trial.",
        "linguisticExplanation": "\"Occur\" adalah intransitive verb yang tidak dapat dipasifkan (occurred)."
      },
      {
        "id": "ec-m11-2",
        "flawedSentence": "The committee decided to postpone the conference due to the raising costs of the venue.",
        "flawLocation": "raising costs",
        "correctedSentence": "The committee decided to postpone the conference due to the rising costs of the venue.",
        "linguisticExplanation": "\"Rising\" (dari \"rise\") berarti meningkat sendiri. \"Raising\" (dari \"raise\") berarti menaikkan sesuatu secara aktif. Biaya naik sendiri, sehingga yang tepat adalah \"rising costs\"."
      }
    ],
    "prerequisite": "Modul 19 (Peran Ganda Have, Has, Had)"
  },
  {
    "id": "modul-12-stative-vs-dynamic-verbs",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 21,
    "title": "Stative Verbs vs Dynamic Verbs: Kognisi, Emosi, Persepsi & Kepemilikan",
    "subtitle": "Memahami mengapa kata kerja kondisi permanen menolak bentuk continuous (-ing)",
    "levelBadge": "Fase 3 (B1) · Modul 21",
    "estimatedMinutes": 25,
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
      "ieltsApplication": "Penggunaan akurat verba statif (consists of, comprises, indicates) sangat krusial pada IELTS Writing Task 1.",
      "toeflApplication": "TOEFL Structure menguji verba statif ganda seperti have (kepemilikan = statif vs aksi = dinamis).",
      "scoringImpact": "Meningkatkan akurasi tenses dan aspek."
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
          "The newly formulated disinfectant smells distinctly of eucalyptus.",
          "The newly formulated disinfectant is smelling distinctly of eucalyptus.",
          "The chemist is smelling like eucalyptus after the spill.",
          "The disinfectant was smelling badly during synthesis."
        ],
        "correctAnswer": "The newly formulated disinfectant smells distinctly of eucalyptus.",
        "explanation": "Verba persepsi sensorik (smell, taste, sound, look) saat menerangkan karakteristik intrinsik objek berstatus Stative Linking Verb dan wajib menggunakan Simple Tense + Adjective/Prepositional phrase.",
        "ruleReference": "Modul 12: Sensory Stative Verbs"
      },
      {
        "id": "q-m12-2",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Which of the following stative verbs is used correctly in continuous form due to a shift to dynamic meaning?",
        "options": [
          "The lead investigator is having severe doubts about the statistical validity.",
          "The lead investigator is having three post-doctoral degrees.",
          "The laboratory sample is containing excessive amounts of lead.",
          "This compound is seeming completely inert under room temperature."
        ],
        "correctAnswer": "The lead investigator is having severe doubts about the statistical validity.",
        "explanation": "\"Have\" saat berarti kepemilikan fisik statis (possession) tidak boleh continuous (is having degrees ❌). Namun saat berarti \"mengalami\" (experiencing) keraguan/masalah, \"have\" beralih fungsi menjadi dynamic action sehingga continuous diperbolehkan (is having doubts ✔).",
        "ruleReference": "Modul 12: Polysemous Stative-Dynamic Shifts"
      },
      {
        "id": "q-m12-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "The pharmaceutical dossier _____ all relevant clinical trial documentation.",
        "options": [
          "is containing",
          "contains",
          "containing",
          "is contain"
        ],
        "correctAnswer": "contains",
        "explanation": "\"Contain\" adalah stative verb kepemilikan/relasi yang wajib berbentuk simple -> \"contains\".",
        "ruleReference": "Modul 12: Stative Verbs"
      },
      {
        "id": "q-m12-2b",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Select the sentence where \"look\" is used as a LINKING VERB (not an action verb):",
        "options": [
          "The students look at the projection screen during the lecture.",
          "The new research proposal looks promising to the faculty board.",
          "The supervisor looked through all submissions carefully.",
          "They are looking for a qualified research assistant."
        ],
        "correctAnswer": "The new research proposal looks promising to the faculty board.",
        "explanation": "Dalam pilihan ini, \"looks\" menghubungkan subjek \"proposal\" dengan adjektiva \"promising\" (Subject Complement), sehingga berfungsi sebagai linking verb. Pilihan lain menggunakan \"look/looked/looking\" sebagai kata kerja aksi dengan arah pandang.",
        "ruleReference": "Modul 12: Linking vs Action Verb Distinction"
      },
      {
        "id": "q-m12-3b",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "Which sentence contains an INCORRECTLY used stative verb in the progressive form?",
        "options": [
          "The technician is calibrating the centrifuge for the experiment.",
          "The scientist is knowing the answer to this hypothesis.",
          "The committee is currently evaluating the submitted proposals.",
          "The software is processing large volumes of genomic data."
        ],
        "correctAnswer": "The scientist is knowing the answer to this hypothesis.",
        "explanation": "\"Know\" adalah stative verb (verba statif kognitif) yang menggambarkan kondisi mental, sehingga tidak boleh digunakan dalam bentuk progresif \"-ing\". Bentuk yang benar adalah \"The scientist knows the answer\".",
        "ruleReference": "Modul 12: Stative Verbs Cannot Use Progressive Form"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m12-2",
        "flawedSentence": "I am not understanding what the author is implying in this paragraph.",
        "flawLocation": "am not understanding",
        "correctedSentence": "I do not understand what the author is implying in this paragraph.",
        "linguisticExplanation": "\"Understand\" adalah stative verb of cognition (proses kognitif mental) yang tidak boleh digunakan dalam bentuk continuous / progressive.",
        "acceptedVariations": []
      },
      {
        "id": "ec-m12-1",
        "flawedSentence": "The experimental cohort is consisting of forty adult volunteers.",
        "flawLocation": "is consisting of",
        "correctedSentence": "The experimental cohort consists of forty adult volunteers.",
        "linguisticExplanation": "\"Consist of\" adalah kata kerja relasi statif yang tidak menerima bentuk continuous."
      },
      {
        "id": "ec-m12-2",
        "flawedSentence": "The soup is tasting delicious after the chef added more herbs and spices.",
        "flawLocation": "is tasting",
        "correctedSentence": "The soup tastes delicious after the chef added more herbs and spices.",
        "linguisticExplanation": "\"Taste\" sebagai linking verb yang mendeskripsikan kualitas subjek adalah stative verb. Stative verbs tidak boleh digunakan dalam bentuk progresif. Gunakan Simple Present \"tastes\"."
      }
    ],
    "prerequisite": "Modul 20 (Core Verb Types)"
  },
  {
    "id": "modul-13-linking-verbs",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 22,
    "title": "Linking Verbs & Subject Complements (Be, Seem, Appear, Remain, Become)",
    "subtitle": "Menghubungkan atribut sifat ke subjek serta batasan penggunaan adverb",
    "levelBadge": "Fase 3 (B1) · Modul 22",
    "estimatedMinutes": 20,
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
      "ieltsApplication": "Penggunaan linking verbs formal (remain stable, appear plausible) memberi nuansa akademik tinggi.",
      "toeflApplication": "TOEFL Structure menguji kesalahan umum pemilihan Adverb (-ly) vs Adjective setelah seem/remain.",
      "scoringImpact": "Menghindari kesalahan modifikasi kata sifat."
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
          "The preliminary hypothesis proved completely false upon closer inspection.",
          "The defense attorney proved the innocence of his client beyond reasonable doubt.",
          "The mathematician proved the theorem using mathematical induction.",
          "The team must prove their competency before receiving the grant."
        ],
        "correctAnswer": "The preliminary hypothesis proved completely false upon closer inspection.",
        "explanation": "Dalam \"The hypothesis proved false\", proved bertindak sebagai Copular Linking Verb (bersinonim dengan turned out to be), menghubungkan subjek dengan adjective complement \"false\".",
        "ruleReference": "Modul 13: Copular Verbs with Dual Functions"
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
        "ruleReference": "Modul 13: Linking Verbs and Predicate Adjectives"
      },
      {
        "id": "q-m13-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "Despite the economic volatility, market indicators remain _____.",
        "options": [
          "stable",
          "stably",
          "stability",
          "stabilize"
        ],
        "correctAnswer": "stable",
        "explanation": "Setelah linking verb \"remain\", kata yang menyusul harus berupa Adjective \"stable\".",
        "ruleReference": "Modul 13: Linking Verbs with Adjectives"
      },
      {
        "id": "q-m13-2b",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "After the chemical reaction, the solution _____ a distinctly acrid, pungent odour.",
        "options": [
          "smells",
          "is smelling",
          "smell",
          "smelled like"
        ],
        "correctAnswer": "smells",
        "explanation": "\"Smell\" sebagai linking verb (indra) menyatakan sifat atau kondisi subjek yang statis, sehingga menggunakan Simple Present \"smells\" dan diikuti adjektiva, bukan adverbia.",
        "ruleReference": "Modul 13: Sensory Linking Verbs"
      },
      {
        "id": "q-m13-3b",
        "category": "Sentence Architecture",
        "difficulty": "Lanjutan",
        "question": "Identify the sentence where \"grow\" functions as a LINKING VERB indicating change of state:",
        "options": [
          "Farmers grow organic vegetables in the highland region.",
          "The research team grew considerably over the past academic year.",
          "The student grew frustrated with the complexity of quantum mechanics.",
          "Plants grow faster under controlled temperature conditions."
        ],
        "correctAnswer": "The student grew frustrated with the complexity of quantum mechanics.",
        "explanation": "Dalam kalimat ini, \"grew\" menghubungkan subjek \"The student\" dengan adjektiva \"frustrated\" dan menunjukkan perubahan kondisi (change-of-state linking verb). Pilihan lain menggunakan \"grow\" sebagai kata kerja aksi intransitif.",
        "ruleReference": "Modul 13: Change-of-State Linking Verbs (become, grow, turn)"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m13-2",
        "flawedSentence": "The experimental synthetic fabric feels very smoothly.",
        "flawLocation": "feels very smoothly",
        "correctedSentence": "The experimental synthetic fabric feels very smooth.",
        "linguisticExplanation": "\"Feel\" dalam konteks tekstur material adalah Linking Verb yang menghubungkan subjek dengan Subject Complement (Adjective \"smooth\", bukan Adverb \"smoothly\").",
        "acceptedVariations": []
      },
      {
        "id": "ec-m13-1",
        "flawedSentence": "The proposed solution sounds realistically to the board.",
        "flawLocation": "realistically",
        "correctedSentence": "The proposed solution sounds realistic to the board.",
        "linguisticExplanation": "\"Sounds\" adalah linking verb persepsi yang mewajibkan Adjective \"realistic\"."
      },
      {
        "id": "ec-m13-2",
        "flawedSentence": "After the experiment, the solution turned acidly and changed color.",
        "flawLocation": "turned acidly",
        "correctedSentence": "After the experiment, the solution turned acidic and changed color.",
        "linguisticExplanation": "\"Turned\" adalah linking verb. Subject Complement harus berupa ADJEKTIVA (\"acidic\"), bukan adverbia (\"acidly\")."
      }
    ],
    "prerequisite": "Modul 21 (Stative Verbs vs Dynamic Verbs)"
  },
  {
    "id": "modul-b1-gerunds-infinitives",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 23,
    "title": "Gerunds (V-ing) vs To-Infinitives (To + V1): Pola Kata Kerja & Makna",
    "subtitle": "Menentukan kapan kata kerja diikuti V-ing atau To-V1, gerund sebagai subjek dan setelah preposisi, serta pasangan yang berubah makna",
    "levelBadge": "Fase 3 (B1) · Modul 23",
    "estimatedMinutes": 22,
    "prerequisite": "Modul 22 (Linking Verbs & Subject Complements (Be, Seem, Appear, Remain, Become))",
    "mentalModelIntro": "Dalam bahasa Indonesia, menyambung dua kata kerja terasa sangat mudah: kita cukup menulis 'Saya menikmati berenang' atau 'Saya ingin pergi' tanpa mengubah bentuk kata kerja kedua. Dalam bahasa Inggris, ketika dua kata kerja bertemu, kata kerja pertama menentukan bentuk kata kerja kedua: apakah harus berubah menjadi Gerund (V-ing) atau To-Infinitive (to + V1).\n\nSalah memilih pasangan ini adalah salah satu kesalahan yang paling sering terdeteksi pada level B1 hingga IELTS Band 6.5 (misalnya menulis 'I enjoy to read' atau 'I look forward to hear'). Modul ini memetakan logika makna di balik Gerund (pengalaman nyata atau aktivitas yang berlangsung) vs To-Infinitive (tujuan atau rencana ke depan), beserta aturan tetap setelah preposisi dan kata kerja yang maknanya berubah drastis.",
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
        "title": "To-Infinitive Setelah Kata Sifat & Penanda Tujuan",
        "explanation": "To-Infinitive dipakai secara luas setelah pola 'It is + Adjective + to-V1' untuk mengevaluasi tindakan, serta di awal atau akhir klausa untuk menjawab pertanyaan 'mengapa' (Infinitive of Purpose).",
        "formula": "It is + Adjective + (for someone) + to + V1 | Subject + Verb + ... + (in order) to + V1",
        "examples": [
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
      "ieltsApplication": "Penggunaan Gerund sebagai subjek ('Implementing strict regulations...') dan pola 'It is crucial to...' langsung meningkatkan variasi struktur kalimat pada IELTS Writing Task 2 (Grammatical Range).",
      "toeflApplication": "TOEFL Structure & Written Expression sering menyelipkan jebakan preposisi + to-V1 (seperti 'dedicated to build' yang seharusnya 'dedicated to building') serta kesalahan 'suggest to + V1'.",
      "scoringImpact": "Menghilangkan kesalahan kolokasi kata kerja kelas menengah yang paling sering menahan skor di level B1."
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
          "receiving",
          "receive",
          "received",
          "be receive"
        ],
        "correctAnswer": "receiving",
        "explanation": "Frasa 'look forward to' berakhir dengan preposisi 'to', sehingga wajib diikuti Gerund (V-ing): 'receiving'.",
        "ruleReference": "Modul 23: Preposisi + Gerund"
      },
      {
        "id": "q-mb1g-2",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "The supervisor suggested ______ the survey questions before distributing them.",
        "options": [
          "simplifying",
          "to simplify",
          "simplify",
          "simplified"
        ],
        "correctAnswer": "simplifying",
        "explanation": "Kata kerja 'suggest' diikuti langsung oleh Gerund (V-ing) atau klausa 'that', tidak pernah diikuti 'to + V1'.",
        "ruleReference": "Modul 23: Kata Kerja Pemicu Gerund"
      },
      {
        "id": "q-mb1g-3",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "On the way to the airport, he stopped ______ a bottle of water at the kiosk.",
        "options": [
          "to buy",
          "buying",
          "bought",
          "buy"
        ],
        "correctAnswer": "to buy",
        "explanation": "'Stop + to-V1' berarti berhenti melakukan aktivitas sebelumnya (berjalan/mengemudi) dengan tujuan membeli air.",
        "ruleReference": "Modul 23: Stop + V-ing vs Stop + To-V1"
      },
      {
        "id": "q-mb1g-4",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "______ a consistent daily reading habit significantly improves academic comprehension.",
        "options": [
          "Building",
          "Build",
          "To built",
          "Built"
        ],
        "correctAnswer": "Building",
        "explanation": "Ketika aktivitas menjadi subjek kalimat, gunakan Gerund ('Building...'), dengan predikat tunggal 'improves'.",
        "ruleReference": "Modul 23: Gerund sebagai Subjek"
      },
      {
        "id": "q-mb1g-5",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "I clearly remember ______ the front door before we left for Bandung.",
        "options": [
          "locking",
          "to lock",
          "lock",
          "locked"
        ],
        "correctAnswer": "locking",
        "explanation": "'Remember + V-ing' menyatakan ingatan akan tindakan yang sudah terjadi di masa lampau.",
        "ruleReference": "Modul 23: Remember + V-ing vs To-V1"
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
        "ruleReference": "Modul 23: Infinitive of Purpose"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-mb1g-1",
        "flawedSentence": "She avoided to answer the sensitive question during the press briefing.",
        "flawLocation": "to answer",
        "correctedSentence": "She avoided answering the sensitive question during the press briefing.",
        "linguisticExplanation": "Kata kerja 'avoid' selalu diikuti Gerund (V-ing), bukan To-Infinitive."
      },
      {
        "id": "ec-mb1g-2",
        "flawedSentence": "Many students move abroad for pursue a master's degree.",
        "flawLocation": "for pursue",
        "correctedSentence": "Many students move abroad to pursue a master's degree.",
        "linguisticExplanation": "Tujuan tindakan dalam bahasa Inggris dinyatakan dengan To-Infinitive ('to pursue'), bukan 'for + V1'."
      }
    ]
  },
  {
    "id": "modul-14-modals-auxiliaries",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 24,
    "title": "Modal Auxiliaries: Primary vs Modals (Can, Could, Must, Should, May, Might)",
    "subtitle": "Mekanisme kata kerja bantu modalitas, derajat kepastian, dan kaidah baku Bare Infinitive",
    "levelBadge": "Fase 3 (B1) · Modul 24",
    "estimatedMinutes": 25,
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
      "ieltsApplication": "Modalitas adalah pilar utama Academic Hedging di IELTS Task 2 (This may indicate...).",
      "toeflApplication": "TOEFL Structure menguji larangan \"to\" setelah modal murni (must to go ❌).",
      "scoringImpact": "Meningkatkan objektivitas retorika akademis."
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
          "We didn't need to print the dossier, so we printed all 100 pages anyway.",
          "We needn't print the dossier yesterday as it was optional.",
          "We must not have printed the dossier since the client requested it."
        ],
        "correctAnswer": "We needn't have printed the 100-page dossier because digital copies were already distributed beforehand.",
        "explanation": "\"Needn't have V3\" berarti aksi tersebut sudah terlanjur dilakukan padahal sebenarnya tidak diperlukan. Sebaliknya, \"didn't need to do\" berarti tidak perlu dilakukan dan biasanya tidak jadi dilakukan.",
        "ruleReference": "Modul 14: Nuanced Past Necessity Modals"
      },
      {
        "id": "q-m14-2",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Which sentence correctly expresses logical deduction / high certainty in the past?",
        "options": [
          "The security cameras must have recorded the unauthorized entry last night.",
          "The security cameras should record the unauthorized entry last night.",
          "The security cameras can have recorded the unauthorized entry last night.",
          "The security cameras had to have record the unauthorized entry last night."
        ],
        "correctAnswer": "The security cameras must have recorded the unauthorized entry last night.",
        "explanation": "Untuk menyatakan kesimpulan logis yang sangat diyakini di masa lampau (high certainty deduction), formulanya adalah Must + have + Past Participle (V3).",
        "ruleReference": "Modul 14: Past Modals of Epistemic Deduction"
      },
      {
        "id": "q-m14-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "All lab personnel must _____ protective eyewear in the cleanroom.",
        "options": [
          "wear",
          "wears",
          "wearing",
          "to wear"
        ],
        "correctAnswer": "wear",
        "explanation": "Setelah modal verb \"must\", kata kerja wajib berbentuk Bare Infinitive \"wear\".",
        "ruleReference": "Modul 14: Modal Bare Infinitive"
      },
      {
        "id": "q-m14-2b",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "The conference organizers _____ the keynote speaker to use simpler vocabulary for the general audience.",
        "options": [
          "asked",
          "suggested",
          "recommended",
          "proposed"
        ],
        "correctAnswer": "asked",
        "explanation": "\"Ask\" dapat diikuti langsung oleh objek + to-infinitive (asked the speaker to use). Kata \"suggested\", \"recommended\", dan \"proposed\" tidak menggunakan to-infinitive secara langsung setelah objek.",
        "ruleReference": "Modul 14: Verb Complementation Patterns"
      },
      {
        "id": "q-m14-3b",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "Researchers _____ have discovered a new exoplanet in the habitable zone, though confirmation is pending.",
        "options": [
          "might",
          "must",
          "shall",
          "will"
        ],
        "correctAnswer": "might",
        "explanation": "\"Might\" mengekspresikan kemungkinan yang tidak pasti (epistemic modality of uncertainty). Konteks \"though confirmation is pending\" mengindikasikan ketidakpastian, sehingga \"might have discovered\" adalah pilihan tepat.",
        "ruleReference": "Modul 14: Epistemic Modals of Possibility"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m14-2",
        "flawedSentence": "You had better to consult your academic advisor before submitting.",
        "flawLocation": "had better to consult",
        "correctedSentence": "You had better consult your academic advisor before submitting.",
        "linguisticExplanation": "Frasa semi-modal \"had better\" wajib diikuti langsung oleh Bare Infinitive tanpa partikel \"to\" (had better consult ✔️, BUKAN had better to consult ❌).",
        "acceptedVariations": []
      },
      {
        "id": "ec-m14-1",
        "flawedSentence": "The administration should to reconsider its funding allocation.",
        "flawLocation": "should to reconsider",
        "correctedSentence": "The administration should reconsider its funding allocation.",
        "linguisticExplanation": "Modal \"should\" diikuti langsung oleh Bare Infinitive tanpa partikel \"to\"."
      },
      {
        "id": "ec-m14-2",
        "flawedSentence": "Students must to submit their dissertations before the end of the academic year.",
        "flawLocation": "must to submit",
        "correctedSentence": "Students must submit their dissertations before the end of the academic year.",
        "linguisticExplanation": "Modal verbs SELALU diikuti Bare Infinitive tanpa \"to\". \"Must to submit\" adalah kesalahan struktural, gunakan langsung \"must submit\"."
      }
    ],
    "prerequisite": "Modul 23 (Gerunds (V-ing) vs To-Infinitives (To + V1))"
  },
  {
    "id": "modul-15-semi-modals-phrasals",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 25,
    "title": "Semi-Modals & Phrasal Modals: Ought to, Had better, Be able to, Used to vs Be used to",
    "subtitle": "Konstruksi modal berfrasa, peringatan urgensi, dan pembedaan Used to vs Be used to",
    "levelBadge": "Fase 3 (B1) · Modul 25",
    "estimatedMinutes": 25,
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
      "ieltsApplication": "Pembedaan used to dan be used to sering muncul pada Speaking Part 1 & Writing Task 2.",
      "toeflApplication": "TOEFL Written Expression menguji bentuk gerund setelah be used to.",
      "scoringImpact": "Mencegah distorsi makna kebiasaan masa lalu vs masa kini."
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
          "The team finally came up against formidable institutional bureaucracy.",
          "The technician looked up the technical error in the manual.",
          "The manager gave the company secret away inadvertently.",
          "The researchers put the critical safety goggles on."
        ],
        "correctAnswer": "The team finally came up against formidable institutional bureaucracy.",
        "explanation": "\"Come up against\" adalah three-part phrasal verb (Verb + Adverb + Preposition) yang bersifat inseparable (tidak bisa disisipkan di tengah).",
        "ruleReference": "Modul 15: Three-part Multi-word Verbs"
      },
      {
        "id": "q-m15-2",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Which separable phrasal verb sentence violates English pronoun placement rules?",
        "options": [
          "The committee turned down it without further review.",
          "The committee turned it down without further review.",
          "The committee turned down the proposal without further review.",
          "The committee turned the proposal down without further review."
        ],
        "correctAnswer": "The committee turned down it without further review.",
        "explanation": "Pada Transitive Separable Phrasal Verbs, jika objek berupa Pronoun (it, them, him, her), objek WAJIB diletakkan di tengah antara verba dan partikel (turned it down ✔️, BUKAN turned down it ❌).",
        "ruleReference": "Modul 15: Phrasal Verb Object Infix Rule"
      },
      {
        "id": "q-m15-1",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "The engineering team is used to _____ telemetry data under extreme weather conditions.",
        "options": [
          "analyze",
          "analyzing",
          "analyzed",
          "analysis"
        ],
        "correctAnswer": "analyzing",
        "explanation": "Setelah \"is used to\" (terbiasa), kata kerja wajib berbentuk Gerund (-ing) -> \"analyzing\".",
        "ruleReference": "Modul 15: Be Used To + Gerund"
      },
      {
        "id": "q-m15-2b",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "The government _____ stricter environmental regulations to combat rising carbon emission levels.",
        "options": [
          "is supposed to implement",
          "is supposed implementing",
          "supposes to implement",
          "supposed implement"
        ],
        "correctAnswer": "is supposed to implement",
        "explanation": "\"Be supposed to\" adalah semi-modal yang mengekspresikan ekspektasi atau obligasi eksternal. Strukturnya selalu: \"be supposed to + Bare Infinitive\".",
        "ruleReference": "Modul 15: Semi-Modal: Be Supposed To"
      },
      {
        "id": "q-m15-3b",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "All laboratory staff _____ complete mandatory biosafety training before accessing the high-containment facility.",
        "options": [
          "are to",
          "are about to",
          "used to",
          "ought"
        ],
        "correctAnswer": "are to",
        "explanation": "\"Be to + infinitive\" digunakan untuk menyatakan instruksi formal, jadwal resmi, atau peraturan yang sudah ditetapkan, sangat umum dalam konteks regulasi dan pemberitahuan resmi.",
        "ruleReference": "Modul 15: Semi-Modal: Be To (Formal Instruction/Schedule)"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m15-2",
        "flawedSentence": "The government called off it due to nationwide public health concerns.",
        "flawLocation": "called off it",
        "correctedSentence": "The government called it off due to nationwide public health concerns.",
        "linguisticExplanation": "Pada transitive separable phrasal verbs, pronoun object (it) wajib disisipkan di antara verba dan partikel preposisi (called it off).",
        "acceptedVariations": []
      },
      {
        "id": "ec-m15-1",
        "flawedSentence": "You had better to back up the raw data immediately.",
        "flawLocation": "had better to back up",
        "correctedSentence": "You had better back up the raw data immediately.",
        "linguisticExplanation": "\"Had better\" diikuti Bare Infinitive tanpa \"to\" (had better back up)."
      },
      {
        "id": "ec-m15-2",
        "flawedSentence": "The new interns are used to work overtime during peak business season.",
        "flawLocation": "are used to work",
        "correctedSentence": "The new interns are used to working overtime during peak business season.",
        "linguisticExplanation": "\"Be used to\" (terbiasa dengan sesuatu) selalu diikuti Gerund (-ing form) atau Noun, BUKAN Base Infinitive. \"Are used to working\" = terbiasa bekerja."
      }
    ],
    "prerequisite": "Modul 24 (Modal Auxiliaries)"
  },
  {
    "id": "modul-16-royal-order-adjectives",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 26,
    "title": "Adjectives & The Royal Order of Adjectives (OSASCOMP)",
    "subtitle": "Urutan baku susunan kata sifat majemuk penutur asli",
    "levelBadge": "Fase 3 (B1) · Modul 26",
    "estimatedMinutes": 20,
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
      "ieltsApplication": "Menyusun deskripsi objek atau instrumen secara alami dan memukau penguji IELTS Writing Task 1.",
      "toeflApplication": "TOEFL Structure menguji urutan kata sifat yang tidak lazim.",
      "scoringImpact": "Meningkatkan kelancaran dan kealamian frasa nomina (Natural Collocations)."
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
          "A sleek Italian leather running shoe",
          "A running sleek Italian leather shoe",
          "An Italian sleek leather running shoe",
          "A leather sleek Italian running shoe"
        ],
        "correctAnswer": "A sleek Italian leather running shoe",
        "explanation": "Opinion (sleek) ➔ Origin (Italian) ➔ Material (leather) ➔ Purpose/Qualifier (running) + Noun (shoe). Purpose selalu menempel persis sebelum Head Noun.",
        "ruleReference": "Modul 16: Purpose Adjective Position"
      },
      {
        "id": "q-m16-2",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Apply the Royal Order of Adjectives (OSASCOMP) to arrange the descriptors correctly:",
        "options": [
          "The museum acquired a valuable antique Japanese ceramic vase.",
          "The museum acquired an antique valuable ceramic Japanese vase.",
          "The museum acquired a Japanese valuable antique ceramic vase.",
          "The museum acquired a ceramic antique valuable Japanese vase."
        ],
        "correctAnswer": "The museum acquired a valuable antique Japanese ceramic vase.",
        "explanation": "Urutan OSASCOMP: Opinion (valuable) ➔ Age (antique) ➔ Origin (Japanese) ➔ Material (ceramic) + Noun (vase).",
        "ruleReference": "Modul 16: OSASCOMP Canonical Hierarchy"
      },
      {
        "id": "q-m16-1",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "The laboratory purchased a _____ scanning electron microscope.",
        "options": [
          "new sophisticated Japanese",
          "sophisticated new Japanese",
          "Japanese new sophisticated",
          "sophisticated Japanese new"
        ],
        "correctAnswer": "sophisticated new Japanese",
        "explanation": "Sesuai OSASCOMP: Opinion (sophisticated) -> Age (new) -> Origin (Japanese).",
        "ruleReference": "Modul 16: OSASCOMP Order"
      },
      {
        "id": "q-m16-2b",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "Which sequence of adjectives follows the Royal Order correctly for \"a/an _____ vase\"?",
        "options": [
          "Chinese beautiful antique tall",
          "beautiful tall antique Chinese",
          "tall beautiful Chinese antique",
          "antique beautiful tall Chinese"
        ],
        "correctAnswer": "beautiful tall antique Chinese",
        "explanation": "Royal Order of Adjectives: Opinion (beautiful) → Size (tall) → Age (antique) → Origin (Chinese). Maka urutan yang benar adalah \"a beautiful tall antique Chinese vase\".",
        "ruleReference": "Modul 16: Royal Order of Adjectives"
      },
      {
        "id": "q-m16-3b",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "The forensic team recovered a _____ briefcase from the crime scene.",
        "options": [
          "black small old leather Italian",
          "small old black Italian leather",
          "Italian old small leather black",
          "leather small Italian old black"
        ],
        "correctAnswer": "small old black Italian leather",
        "explanation": "Royal Order: Size (small) → Age (old) → Color (black) → Origin (Italian) → Material (leather). Urutan yang benar adalah \"a small old black Italian leather briefcase\".",
        "ruleReference": "Modul 16: OSASCOMP Adjective Order"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m16-2",
        "flawedSentence": "They bought a wooden round antique table for the faculty lounge.",
        "flawLocation": "wooden round antique",
        "correctedSentence": "They bought an antique round wooden table for the faculty lounge.",
        "linguisticExplanation": "Berdasarkan urutan OSASCOMP: Age (antique) ➔ Shape (round) ➔ Material (wooden) + Noun (table).",
        "acceptedVariations": []
      },
      {
        "id": "ec-m16-1",
        "flawedSentence": "The institute tested a metallic innovative rectangular device.",
        "flawLocation": "metallic innovative rectangular",
        "correctedSentence": "The institute tested an innovative rectangular metallic device.",
        "linguisticExplanation": "Urutan OSASCOMP: Opinion (innovative) -> Shape (rectangular) -> Material (metallic)."
      },
      {
        "id": "ec-m16-2",
        "flawedSentence": "The scientist wore a white old large laboratory coat during the experiment.",
        "flawLocation": "white old large",
        "correctedSentence": "The scientist wore a large old white laboratory coat during the experiment.",
        "linguisticExplanation": "Royal Order of Adjectives: Size (large) → Age (old) → Color (white). Menempatkan color sebelum size atau age melanggar urutan OSASCOMP yang sudah baku."
      }
    ],
    "prerequisite": "Modul 25 (Semi-Modals & Phrasal Modals)"
  },
  {
    "id": "modul-17-participle-adjectives",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 27,
    "title": "Participle Adjectives: -ed vs -ing (Perasaan vs Karakteristik)",
    "subtitle": "Membedakan kondisi internal yang dialami subjek dengan sifat penyebab dari luar",
    "levelBadge": "Fase 3 (B1) · Modul 27",
    "estimatedMinutes": 20,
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
      "ieltsApplication": "Kesalahan I am very interesting in this topic ❌ langsung menurunkan skor Speaking dan Writing.",
      "toeflApplication": "TOEFL Structure secara teratur menguji pembedaan -ed vs -ing participle modifiers.",
      "scoringImpact": "Menghindari kesalahan makna semantik yang fatal."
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
          "The policy resulted in a widespread economic consequence across the region.",
          "The university constructed a state-of-the-art, purpose-built laboratory.",
          "The report highlighted several forward-thinking strategies."
        ],
        "correctAnswer": "The policy resulted in a wide-spreaded economic consequence across the region.",
        "explanation": "\"Spread\" adalah irregular verb dengan bentuk V3 yang tetap \"spread\" (bukan spreaded ❌). Bentuk compound adjective yang benar adalah \"widespread\" atau \"wide-spread\".",
        "ruleReference": "Modul 17: Irregular Participle Compounds"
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
        "ruleReference": "Modul 17: Active vs Passive Participle Adjectives"
      },
      {
        "id": "q-m17-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "The committee members were deeply _____ by the unprecedented trial outcomes.",
        "options": [
          "impressing",
          "impressed",
          "impression",
          "impressive"
        ],
        "correctAnswer": "impressed",
        "explanation": "Para anggota komite adalah pihak yang merasakan kekaguman (receiver of emotion) -> \"impressed\".",
        "ruleReference": "Modul 17: Participle Adjectives -ed"
      },
      {
        "id": "q-m17-2b",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "The audience was completely _____ by the complexity of the quantum physics lecture.",
        "options": [
          "confusing",
          "confused",
          "confusion",
          "confuse"
        ],
        "correctAnswer": "confused",
        "explanation": "\"Confused\" (-ed participle adjective) mendeskripsikan kondisi internal/perasaan yang dialami oleh subjek (the audience). Sebaliknya, \"confusing\" (-ing) digunakan untuk sesuatu yang MENYEBABKAN kebingungan.",
        "ruleReference": "Modul 17: -ed vs -ing Participle Adjectives (Internal State)"
      },
      {
        "id": "q-m17-3b",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "Which sentence correctly uses BOTH -ed and -ing participle adjectives?",
        "options": [
          "The fascinating researcher was fascinated by the results of her own study.",
          "The fascinated researcher presented fascinating new findings to the board.",
          "The fascinating findings made the researcher feel fascinated and curious.",
          "The fascinated audience listened to the fascinating lecture on neuroscience."
        ],
        "correctAnswer": "The fascinated audience listened to the fascinating lecture on neuroscience.",
        "explanation": "\"Fascinated\" (keadaan yang dirasakan audiens) dan \"fascinating\" (karakteristik yang dimiliki ceramah yang menyebabkan kekaguman) keduanya digunakan secara tepat sesuai fungsinya masing-masing.",
        "ruleReference": "Modul 17: Participle Adjective Disambiguation"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m17-2",
        "flawedSentence": "The students were very confusing by the ambiguous lecture notes.",
        "flawLocation": "were very confusing",
        "correctedSentence": "The students were very confused by the ambiguous lecture notes.",
        "linguisticExplanation": "Subjek \"The students\" adalah pihak yang merasakan kebingungan (penerima efek), sehingga membutuhkan Past Participle adjective confused.",
        "acceptedVariations": []
      },
      {
        "id": "ec-m17-1",
        "flawedSentence": "The conference attendees were very boring during the lengthy speech.",
        "flawLocation": "boring",
        "correctedSentence": "The conference attendees were very bored during the lengthy speech.",
        "linguisticExplanation": "Peserta konferensi merasakan kebosanan, sehingga harus menggunakan -ed Adjective \"bored\" (bukan \"boring\" yang berarti mereka yang membosankan)."
      },
      {
        "id": "ec-m17-2",
        "flawedSentence": "The lecture on neuroscience was bored, and many students left early.",
        "flawLocation": "was bored",
        "correctedSentence": "The lecture on neuroscience was boring, and many students left early.",
        "linguisticExplanation": "\"Boring\" mendeskripsikan SUMBER yang menyebabkan kebosanan (karakteristik ceramah). \"Bored\" mendeskripsikan kondisi INTERNAL seseorang. Ceramah tidak bisa \"merasa bored\"."
      }
    ],
    "prerequisite": "Modul 26 (Adjectives & The Royal Order of Adjectives (OSASCOMP))"
  },
  {
    "id": "modul-18-comparative-superlative",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 28,
    "title": "Comparative & Superlative Degrees & Proportional Structures",
    "subtitle": "Komparasi presisi, larangan double comparative, dan pola \"The more... the more...\"",
    "levelBadge": "Fase 3 (B1) · Modul 28",
    "estimatedMinutes": 25,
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
      "ieltsApplication": "Keahlian membuat perbandingan data mutlak diperlukan untuk meraih Band 8.0+ pada IELTS Writing Task 1.",
      "toeflApplication": "TOEFL Structure menguji struktur paralel The more... the more... yang sering kehilangan artikel \"the\".",
      "scoringImpact": "Meningkatkan kompleksitas sintaksis dan variasi kalimat."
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
        "ruleReference": "Modul 18: Illogical Comparison and Pronoun Substitution"
      },
      {
        "id": "q-m18-2",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Which sentence correctly demonstrates the double comparative / proportional correlation pattern?",
        "options": [
          "The more rigorous the experimental design is, the more reliable the resulting data becomes.",
          "The more rigorous the experimental design, more reliable the resulting data becomes.",
          "More rigorous the experimental design, the more reliable the data.",
          "The most rigorous the experimental design is, the most reliable the data becomes."
        ],
        "correctAnswer": "The more rigorous the experimental design is, the more reliable the resulting data becomes.",
        "explanation": "Pola perbandingan korelatif (Proportional Comparative) wajib menggunakan struktur paralel: The + Comparative ..., the + Comparative ....",
        "ruleReference": "Modul 18: Parallel Proportional Comparatives"
      },
      {
        "id": "q-m18-1",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "_____ the dataset, the more accurate the neural network predictions become.",
        "options": [
          "Larger",
          "The larger",
          "The most large",
          "As large as"
        ],
        "correctAnswer": "The larger",
        "explanation": "Struktur perbandingan proporsional paralel menuntut pola \"The + comparative\" di kedua sisi -> \"The larger\".",
        "ruleReference": "Modul 18: Proportional Comparative Structure"
      },
      {
        "id": "q-m18-2b",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "_____ the researchers analyzed the data, _____ patterns they discovered.",
        "options": [
          "The more / the more complex",
          "More / more complex",
          "The more / more complex",
          "More / the more complex"
        ],
        "correctAnswer": "The more / the more complex",
        "explanation": "Pola komparasi proporsional \"The more... the more...\" digunakan untuk menyatakan bahwa dua hal berubah secara bersamaan. Kedua klausa harus diawali \"the + comparative form\".",
        "ruleReference": "Modul 18: Proportional Comparative Structure"
      },
      {
        "id": "q-m18-3b",
        "category": "Word Classes",
        "difficulty": "Lanjutan",
        "question": "Select the sentence that correctly uses a comparative without the prohibited double comparative error:",
        "options": [
          "The experiment produced more better results than anticipated.",
          "The new drug proved far more effective than the previous formulation.",
          "This approach is more simpler and more faster to implement.",
          "The analysis was the most comprehensive and the most detailed ever conducted."
        ],
        "correctAnswer": "The new drug proved far more effective than the previous formulation.",
        "explanation": "\"Far more effective\" menggunakan intensifier \"far\" dengan comparative \"more effective\", sepenuhnya benar. Pilihan lain mengandung Double Comparative error: \"more better\" dan \"more simpler/faster\" adalah kesalahan utama.",
        "ruleReference": "Modul 18: Double Comparative Prohibition"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m18-2",
        "flawedSentence": "This statistical software is more superior than the legacy version.",
        "flawLocation": "more superior than",
        "correctedSentence": "This statistical software is superior to the legacy version.",
        "linguisticExplanation": "Adjektiva asal Latin (superior, inferior, senior, junior, prior) sudah bermakna komparatif inheren (tidak boleh didahului \"more\") dan berkolokasi dengan preposisi to (BUKAN than).",
        "acceptedVariations": []
      },
      {
        "id": "ec-m18-1",
        "flawedSentence": "The new algorithm is more faster than the legacy model.",
        "flawLocation": "more faster",
        "correctedSentence": "The new algorithm is faster / much faster than the legacy model.",
        "linguisticExplanation": "\"Fast\" adalah kata sifat 1 suku kata. Dilarang menggabungkan \"more\" dengan akhiran \"-er\" (double comparative)."
      },
      {
        "id": "ec-m18-2",
        "flawedSentence": "This new methodology is more superior to the previous one in terms of accuracy.",
        "flawLocation": "more superior",
        "correctedSentence": "This new methodology is superior to the previous one in terms of accuracy.",
        "linguisticExplanation": "\"Superior\" sudah mengandung makna komparatif. Menambahkan \"more\" menghasilkan Double Comparative Error. Gunakan \"superior to\" tanpa \"more\"."
      }
    ],
    "prerequisite": "Modul 27 (Participle Adjectives)"
  },
  {
    "id": "modul-19-adverbs-placement",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Word Classes",
    "moduleNumber": 29,
    "title": "Adverbs & Adverbial Placement (Manner, Frequency, Degree & Sentence Adverbs)",
    "subtitle": "Posisi penempatan kata keterangan dan larangan memisahkan Verb dari Direct Object",
    "levelBadge": "Fase 3 (B1) · Modul 29",
    "estimatedMinutes": 25,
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
      "ieltsApplication": "Penempatan adverb yang luwes dan alami membedakan penulis tingkat lanjut dari pemula.",
      "toeflApplication": "TOEFL Structure menguji letak Adverbs of Frequency dan larangan pemisahan V-O.",
      "scoringImpact": "Meningkatkan kelancaran aliran sintaksis kalimat."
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
          "The university decided to examine the allegations thoroughly.",
          "The university decided to thoroughly examine the allegations.",
          "The university decided thoroughly to examine the allegations quickly.",
          "The university decided to examine thoroughly not the allegations."
        ],
        "correctAnswer": "The university decided to examine the allegations thoroughly.",
        "explanation": "Meskipun split infinitive (to thoroughly examine) umum dalam percakapan modern, dalam gaya penulisan akademik yang sangat presisi, adverb of manner ditempatkan setelah objek (to examine the allegations thoroughly).",
        "ruleReference": "Modul 19: Split Infinitive Nuances in Academic Registers"
      },
      {
        "id": "q-m19-2",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Where should the frequency adverb \"seldom\" be positioned in a sentence with an auxiliary verb?",
        "options": [
          "The meteorological department has seldom recorded such elevated rainfall figures.",
          "The meteorological department seldom has recorded such elevated rainfall figures.",
          "The meteorological department has recorded seldom such elevated rainfall figures.",
          "Seldom the meteorological department has recorded such elevated rainfall figures."
        ],
        "correctAnswer": "The meteorological department has seldom recorded such elevated rainfall figures.",
        "explanation": "Posisi baku adverbs of frequency (seldom, always, never, often) adalah di antara Auxiliary Verb (has) dan Main Verb (recorded): Subject + Aux + Adverb + Main Verb.",
        "ruleReference": "Modul 19: Mid-Position Adverbs in Complex Verb Phrases"
      },
      {
        "id": "q-m19-1",
        "category": "Word Classes",
        "difficulty": "Dasar",
        "question": "The research team _____ the anomalous data before releasing the press statement.",
        "options": [
          "thoroughly examined",
          "examined thoroughly the",
          "examined the thoroughly",
          "thoroughly examine"
        ],
        "correctAnswer": "thoroughly examined",
        "explanation": "Adverb \"thoroughly\" ditempatkan sebelum kata kerja \"examined\" agar tidak memisahkan kata kerja dari objeknya.",
        "ruleReference": "Modul 19: Adverb Placement before Verb"
      },
      {
        "id": "q-m19-2b",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "The laboratory technician _____ positioned the specimen slide on the microscope stage.",
        "options": [
          "careful",
          "careless",
          "carefully",
          "more careful"
        ],
        "correctAnswer": "carefully",
        "explanation": "Adverbia cara (manner adverb) \"carefully\" memodifikasi kata kerja \"positioned\". Adjektiva \"careful\" tidak dapat memodifikasi kata kerja, hanya adverbia yang dapat melakukan hal ini.",
        "ruleReference": "Modul 19: Manner Adverbs Modify Verbs"
      },
      {
        "id": "q-m19-3b",
        "category": "Sentence Architecture",
        "difficulty": "Lanjutan",
        "question": "Which sentence correctly places a frequency adverb WITHOUT splitting a verb from its direct object?",
        "options": [
          "The researchers submit always their reports on time.",
          "The researchers always submit their reports on time.",
          "Always the researchers submit their reports on time.",
          "The researchers submit their reports always on time."
        ],
        "correctAnswer": "The researchers always submit their reports on time.",
        "explanation": "Adverbia frekuensi (always, never, often) ditempatkan SEBELUM main verb (submit). Menempatkan \"always\" di antara verb dan objek langsung (\"submit always their reports\") melanggar aturan penempatan adverbia.",
        "ruleReference": "Modul 19: Frequency Adverb Mid-Position Rule"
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
        ]
      },
      {
        "id": "ec-m19-1",
        "flawedSentence": "The professor explained clearly the mathematical formula to the students.",
        "flawLocation": "explained clearly the mathematical formula",
        "correctedSentence": "The professor clearly explained the mathematical formula to the students.",
        "linguisticExplanation": "Dilarang meletakkan adverb \"clearly\" di antara kata kerja \"explained\" dan objek langsung \"the mathematical formula\"."
      },
      {
        "id": "ec-m19-2",
        "flawedSentence": "The professor explained careful the complex mathematical theorem to the students.",
        "flawLocation": "explained careful",
        "correctedSentence": "The professor explained the complex mathematical theorem carefully to the students.",
        "linguisticExplanation": "Adjektiva \"careful\" tidak dapat memodifikasi kata kerja. Yang diperlukan adalah adverbia \"carefully\". Adverbia cara ditempatkan setelah objek langsung."
      }
    ],
    "prerequisite": "Modul 28 (Comparative & Superlative Degrees & Proportional Structures)"
  },
  {
    "id": "modul-b1-stress-connected-speech",
    "stageNumber": 3,
    "stageName": "Fase 3: Intermediate (CEFR B1)",
    "categoryKey": "Sentence Architecture",
    "moduleNumber": 30,
    "title": "Pelafalan B1: Word Stress, Akhiran -ed/-s, Weak Forms & Connected Speech",
    "subtitle": "Menguasai penekanan suku kata, pelafalan baku akhiran -ed dan -s, bunyi schwa (/ə/), serta ritme bahasa Inggris yang natural",
    "levelBadge": "Fase 3 (B1) · Modul 30",
    "estimatedMinutes": 20,
    "prerequisite": "Modul 29 (Adverbs & Adverbial Placement (Manner, Frequency, Degree & Sentence Adverbs))",
    "mentalModelIntro": "Pada level A1 kita sudah melatih kejelasan bunyi huruf dan fonem dasar. Namun ketika masuk ke level B1-B2, banyak pembelajar mengeluh: 'Kenapa saya paham kosakatanya kalau dibaca, tetapi saat penutur asli bicara cepat di podcast atau IELTS Listening, saya tidak menangkapnya?' Jawabannya terletak pada fitur suprasegmental: tekanan kata (word stress), bunyi lemah (weak forms), dan sambungan bunyi antar kata (connected speech).\n\nBahasa Indonesia adalah bahasa syllable-timed (setiap suku kata diberi durasi dan penekanan yang hampir sama rata), sedangkan bahasa Inggris adalah bahasa stress-timed (hanya suku kata penting yang ditekan panjang dan keras, sementara kata bantu dipendekkan dengan bunyi schwa /ə/). Modul ini menjembatani kesenjangan ritme tersebut sekaligus membereskan kesalahan klasik pada akhiran -ed dan -s.",
    "coreConceptSummary": "Empat pilar kelancaran pelafalan menengah adalah: (1) Word Stress yang tepat, termasuk pasangan Noun vs Verb dua suku kata ('RE-cord' nomina vs 're-CORD' verba); (2) Tiga cara melafalkan akhiran -ed (/t/, /d/, /ɪd/) agar tidak selalu dibaca '-ed' tambahan suku kata; (3) Tiga cara melafalkan akhiran -s/-es (/s/, /z/, /ɪz/); serta (4) Weak Forms (/ə/ pada kata fungsi seperti to, for, of, can, was) dan Linking (menyambung konsonan akhir ke vokal awal kata berikutnya).",
    "decisionTree": [
      {
        "step": "Langkah 1: Menentukan Bunyi Akhiran Regular Past (-ed)",
        "question": "Apa bunyi konsonan/vokal terakhir kata kerja dasar sebelum ditambah -ed?",
        "branches": [
          {
            "condition": "Berakhir bunyi /t/ atau /d/ (want, need, decide, start)",
            "outcome": "Tambahkan satu suku kata baru /ɪd/",
            "rule": "Contoh: wanted /ˈwɒn.tɪd/, needed /ˈniː.dɪd/."
          },
          {
            "condition": "Berakhir bunyi tanpa getaran /p, k, f, s, ʃ, tʃ/ (work, watch, laugh, stop)",
            "outcome": "Lafalkan -ed sebagai /t/ singkat tanpa menambah suku kata",
            "rule": "Contoh: worked /wɜːrkt/, watched /wɒtʃt/ (bukan 'wor-ked')."
          },
          {
            "condition": "Berakhir bunyi bergetar lainnya atau vokal (play, clean, live, call)",
            "outcome": "Lafalkan -ed sebagai /d/ lembut tanpa menambah suku kata",
            "rule": "Contoh: played /pleɪd/, cleaned /kliːnd/."
          }
        ]
      },
      {
        "step": "Langkah 2: Membedakan Tekanan Kata Benda vs Kata Kerja Dua Suku Kata",
        "question": "Apakah kata dua suku kata (record, present, permit, export, increase) dipakai sebagai Noun atau Verb?",
        "branches": [
          {
            "condition": "Dipakai sebagai Noun (atau Adjective)",
            "outcome": "Tekan suku kata PERTAMA",
            "rule": "Contoh: a RE-cord, a PRE-sent, an IN-crease."
          },
          {
            "condition": "Dipakai sebagai Verb (kata kerja)",
            "outcome": "Tekan suku kata KEDUA",
            "rule": "Contoh: to re-CORD, to pre-SENT, to in-CREASE."
          }
        ]
      }
    ],
    "registerLadder": {
      "informal": "Didja check it out?",
      "standard": "Did you check it out? (dɪdʒu tʃek ɪt aʊt)",
      "academicHigh": "The speaker emphasized the key findings through deliberate pausing and clear nuclear stress.",
      "analysis": "Memahami connected speech melatih telinga untuk Listening sekaligus menjaga ritme alami saat berbicara tanpa terdengar kaku per suku kata."
    },
    "canDoChecklist": [
      "Mampu melafalkan akhiran -ed (/t/, /d/, /ɪd/) tanpa salah menambah suku kata pada kata seperti 'worked' atau 'helped'.",
      "Mampu membedakan tekanan kata benda vs kata kerja dua suku kata (REcord vs reCORD, PREsent vs preSENT).",
      "Mengenali bunyi schwa (/ə/) pada suku kata tidak bertekanan dan weak forms kata bantu saat menyimak audio cepat.",
      "Mampu menyambungkan konsonan akhir ke vokal awal kata berikutnya (linking) agar ucapan lebih mengalir."
    ],
    "pocketAxioms": [
      "Aturan -ed: Hanya kata berakhiran bunyi /t/ atau /d/ (wanted, decided) yang boleh menambah suku kata /ɪd/.",
      "Tekanan Noun vs Verb: Kata dua suku kata (record, permit, export, progress) menekan suku kata 1 untuk Noun dan suku kata 2 untuk Verb.",
      "Ritme Stress-Timed: Tekan kata bermakna (Noun, Verb, Adj, Adv), ringankan kata fungsi (a, to, of, for, was) dengan schwa /ə/."
    ],
    "sections": [
      {
        "stepNumber": "01",
        "title": "Pelafalan Baku Akhiran -ed (/t/, /d/, /ɪd/)",
        "explanation": "Kesalahan pelafalan paling umum pada level A2-B1 adalah membaca semua akhiran -ed sebagai suku kata tambahan ('wor-ked', 'stopt-ed', 'plai-yed'). Padahal akhiran -ed hanya menjadi suku kata ekstra /ɪd/ jika kata dasarnya berakhir bunyi /t/ atau /d/.",
        "formula": "Akhir /t, d/ -> /ɪd/ (wanted) | Akhir unvoiced -> /t/ (worked) | Akhir voiced/vokal -> /d/ (played)",
        "examples": [
          {
            "sentence": "She worked late, finished the draft, and decided to rest.",
            "translation": "Dia bekerja hingga larut, menyelesaikan drafnya, dan memutuskan untuk beristirahat.",
            "note": "Worked (/wɜːrkt/) dan finished (/ˈfɪn.ɪʃt/) berujung /t/, sedangkan decided (/dɪˈsaɪ.dɪd/) berujung /ɪd/."
          },
          {
            "sentence": "They planned the route and arrived before noon.",
            "translation": "Mereka merencanakan rutenya dan tiba sebelum tengah hari.",
            "note": "Planned (/plænd/) dan arrived (/əˈraɪvd/) berakhir bunyi /d/ lembut tanpa tambahan suku kata."
          }
        ],
        "contrastiveAnalysis": {
          "incorrectSentence": "Melafalkan 'developed' sebagai 4 suku kata (/dɪ-vɛ-lə-pɪd/).",
          "correctSentence": "Melafalkan 'developed' sebagai 3 suku kata (/dɪˈvɛl.əpt/).",
          "linguisticReason": "Kata 'develop' berakhir bunyi /p/ (tanpa suara), sehingga akhiran -ed melebur menjadi bunyi /t/ langsung."
        }
      },
      {
        "stepNumber": "02",
        "title": "Word Stress & Pergeseran Tekanan Noun vs Verb",
        "explanation": "Dalam bahasa Inggris, salah menempatkan tekanan suku kata lebih sering membuat pendengar bingung daripada salah satu konsonan. Perhatikan bahwa banyak pasangan kata akademik dua suku kata membedakan kelas katanya semata-mata lewat posisi tekanan (stress).",
        "formula": "NOUN: PRE-sent, RE-cord, EX-port, PRO-gress | VERB: pre-SENT, re-CORD, ex-PORT, pro-GRESS",
        "examples": [
          {
            "sentence": "The team will pre-SENT their findings on the PRE-sent economy.",
            "translation": "Tim itu akan mempresentasikan temuan mereka tentang ekonomi saat ini.",
            "note": "Verb menekan suku kata ke-2 (pre-SENT), sedangkan Adjective/Noun menekan suku kata ke-1 (PRE-sent)."
          },
          {
            "sentence": "Indonesia continues to ex-PORT commodities while total EX-ports grow.",
            "translation": "Indonesia terus mengekspor komoditas sementara total ekspor meningkat.",
            "note": "Sufiks -tion dan -ic selalu menarik tekanan tepat satu suku kata sebelumnya (edu-CA-tion, eco-NO-mic)."
          }
        ],
        "commonPitfall": "Memberi tekanan datar yang sama rata pada seluruh suku kata kata panjang seperti 'comfortable' (3 suku kata: /ˈkʌmf.tə.bəl/, bukan 4 suku kata datar)."
      },
      {
        "stepNumber": "03",
        "title": "Schwa (/ə/) & Weak Forms pada Kata Fungsi",
        "explanation": "Bunyi vokal yang paling sering muncul dalam bahasa Inggris bukanlah /a/ atau /i/, melainkan Schwa (/ə/): bunyi netral yang sangat singkat dan rileks (seperti huruf 'e' pada kata Indonesia 'kelas'). Kata-kata penghubung seperti to, for, of, and, can, was hampir selalu direduksi ke schwa dalam percakapan normal.",
        "formula": "to -> /tə/ | for -> /fər/ | of -> /əv/ | can -> /kən/ | a cup of tea -> /ə kʌp əv tiː/",
        "examples": [
          {
            "sentence": "I went to the library for a couple of hours.",
            "translation": "Saya pergi ke perpustakaan selama beberapa jam.",
            "note": "Kata yang ditekan kuat: WENT, LI-brary, COU-ple, HOU-rs; sisanya mengalir cepat dengan /ə/."
          },
          {
            "sentence": "She can (/kən/) finish the task, whereas he can't (/kænt/ atau /kɑːnt/).",
            "translation": "Dia bisa menyelesaikan tugas itu, sedangkan pria itu tidak bisa.",
            "note": "Membedakan 'can' (lemah /kən/) dari 'can't' (tegas bertekanan) sangat penting dalam Listening."
          }
        ],
        "commonPitfall": "Melafalkan kata 'to', 'for', dan 'of' dengan tekanan penuh dan keras sehingga kalimat terdengar patah-patah seperti robot."
      },
      {
        "stepNumber": "04",
        "title": "Connected Speech: Consonant-to-Vowel Linking",
        "explanation": "Penutur asli tidak berhenti di setiap spasi antar kata. Ketika satu kata berakhir dengan konsonan dan kata berikutnya diawali vokal, bunyi konsonan tersebut otomatis menyambung ke awal kata berikutnya (C+V Linking). Inilah sebabnya 'check it out' terdengar seperti 'che-ki-tout'.",
        "formula": "Konsonan Akhir + Vokal Awal -> Menyambung Halus (an apple -> a-napple | turn off -> tur-noff)",
        "examples": [
          {
            "sentence": "Please turn off the light and pick up an umbrella.",
            "translation": "Tolong matikan lampu dan ambil sebuah payung.",
            "note": "Turn off (/tɜːr-nɒf/), pick up (/pɪ-kʌp/), an umbrella (/ə-nʌm-brel-ə/) mengalir tanpa jeda terputus."
          },
          {
            "sentence": "First of all, let us look at an example.",
            "translation": "Pertama-tama, mari kita lihat sebuah contoh.",
            "note": "Frasa penanda wacana seperti 'first of all' dan 'look at' terdengar menyatu di kuliah TOEFL dan IELTS."
          }
        ],
        "commonPitfall": "Menganggap penutur asli 'berbicara terlalu cepat', padahal kuncinya adalah mengenali sambungan C+V linking dan weak forms."
      }
    ],
    "examBridge": {
      "ieltsApplication": "Rubrik IELTS Speaking Band 7.0+ mensyaratkan 'uses a range of pronunciation features with mixed/effective control', yaitu word stress, sentence stress, dan ritme yang alami.",
      "toeflApplication": "TOEFL Listening 2026 penuh dengan weak forms dan connected speech pada pengumuman kampus dan diskusi dosen; memahaminya menaikkan akurasi tangkap ide utama.",
      "scoringImpact": "Mentransformasi ucapan dari kaku per-kata menjadi ritmis, lancar, dan jauh lebih mudah mengikuti audio berkecepatan normal."
    },
    "goldenRules": [
      "Jangan tambahkan suku kata /ɪd/ pada akhiran -ed kecuali kata dasarnya berakhir bunyi /t/ atau /d/ (wanted, needed).",
      "Tekan suku kata pertama untuk Noun dan suku kata kedua untuk Verb pada pasangan dua suku kata (REcord vs reCORD).",
      "Ringankan kata fungsi (to, for, of, can) dengan bunyi schwa /ə/ dan sambungkan konsonan akhir ke vokal awal kata berikutnya."
    ],
    "questions": [
      {
        "id": "q-mb1s-1",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "Pada kata kerja lampau manakah akhiran -ed dilafalkan sebagai suku kata tambahan /ɪd/?",
        "options": [
          "decided",
          "worked",
          "played",
          "washed"
        ],
        "correctAnswer": "decided",
        "explanation": "Kata 'decide' berakhir dengan bunyi /d/, sehingga akhiran -ed dilafalkan sebagai suku kata tambahan /ɪd/ (/dɪˈsaɪ.dɪd/).",
        "ruleReference": "Modul 30: Aturan Akhiran -ed"
      },
      {
        "id": "q-mb1s-2",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "Manakah pelafalan akhiran -ed yang benar untuk kata 'helped' dan 'watched'?",
        "options": [
          "Berakhir bunyi /t/ tanpa tambahan suku kata",
          "Berakhir bunyi /ɪd/ dengan 1 suku kata ekstra",
          "Berakhir bunyi /d/ panjang",
          "Akhiran -ed tidak dibunyikan sama sekali"
        ],
        "correctAnswer": "Berakhir bunyi /t/ tanpa tambahan suku kata",
        "explanation": "Help (/p/) dan watch (/tʃ/) berakhir bunyi tanpa getaran (unvoiced), sehingga -ed melebur menjadi bunyi /t/ (/hɛlpt/, /wɒtʃt/).",
        "ruleReference": "Modul 30: Pelafalan -ed (/t/)"
      },
      {
        "id": "q-mb1s-3",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Pada kalimat 'The institute will record a new record today', letak tekanan suku kata yang tepat adalah:",
        "options": [
          "re-CORD (verb) lalu RE-cord (noun)",
          "RE-cord (verb) lalu re-CORD (noun)",
          "Keduanya menekan suku kata pertama",
          "Keduanya menekan suku kata kedua"
        ],
        "correctAnswer": "re-CORD (verb) lalu RE-cord (noun)",
        "explanation": "Untuk pasangan dua suku kata seperti record/present/export, kata kerja menekan suku kata kedua sedangkan kata benda menekan suku kata pertama.",
        "ruleReference": "Modul 30: Pergeseran Word Stress Noun vs Verb"
      },
      {
        "id": "q-mb1s-4",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Di manakah posisi tekanan utama (primary stress) pada kata berakhiran -tion seperti 'presentation' dan 'application'?",
        "options": [
          "Tepat satu suku kata sebelum -tion (presen-TA-tion)",
          "Pada suku kata terakhir (-TION)",
          "Selalu pada suku kata pertama",
          "Tidak memiliki tekanan khusus"
        ],
        "correctAnswer": "Tepat satu suku kata sebelum -tion (presen-TA-tion)",
        "explanation": "Kata berakhiran -tion, -sion, dan -ic secara konsisten menempatkan tekanan utama tepat satu suku kata sebelum akhiran tersebut.",
        "ruleReference": "Modul 30: Pola Word Stress Akademik"
      },
      {
        "id": "q-mb1s-5",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Mengapa frasa 'turn it off' sering terdengar seperti 'tur-ni-toff' dalam percakapan cepat?",
        "options": [
          "Terjadi Consonant-to-Vowel Linking antar kata",
          "Penutur asli menghilangkan semua konsonan",
          "Karena kata 'it' diucapkan dengan tekanan penuh",
          "Karena pengaruh tata bahasa tidak baku"
        ],
        "correctAnswer": "Terjadi Consonant-to-Vowel Linking antar kata",
        "explanation": "Konsonan akhir /n/ pada 'turn' menyambung ke vokal /ɪ/ pada 'it', dan /t/ menyambung ke /ɒ/ pada 'off'.",
        "ruleReference": "Modul 30: Connected Speech (Linking)"
      },
      {
        "id": "q-mb1s-6",
        "category": "Sentence Architecture",
        "difficulty": "Lanjutan",
        "question": "Dalam kalimat afirmatif normal 'We can finish it today', mengapa 'can' sering terdengar sangat ringan /kən/?",
        "options": [
          "Karena kata bantu modal positif memakai weak form (schwa /ə/) saat tidak diberi penekanan khusus",
          "Karena kata 'can' selalu bersifat silent letter",
          "Karena bentuk negatif dan positif punya bunyi sama persis",
          "Karena bahasa Inggris bersifat syllable-timed"
        ],
        "correctAnswer": "Karena kata bantu modal positif memakai weak form (schwa /ə/) saat tidak diberi penekanan khusus",
        "explanation": "Dalam ritme stress-timed, kata fungsi seperti 'can' direduksi ke /kən/, sementara kata konten seperti 'finish' dan 'today' mendapat tekanan utama.",
        "ruleReference": "Modul 30: Schwa & Weak Forms"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-mb1s-1",
        "flawedSentence": "Pelafalan keliru: 'They worked and lived in Jakarta' diucapkan 'wor-ked' dan 'li-ved' (2 suku kata masing-masing).",
        "flawLocation": "penambahan suku kata -ed",
        "correctedSentence": "Pelafalan baku: worked /wɜːrkt/ (1 suku kata) dan lived /lɪvd/ (1 suku kata).",
        "linguisticExplanation": "Work berakhir /k/ (-> /t/) dan live berakhir /v/ (-> /d/); keduanya tidak berakhir /t/ atau /d/ sehingga tidak boleh menambah suku kata."
      },
      {
        "id": "ec-mb1s-2",
        "flawedSentence": "Pelafalan keliru: 'There was a sharp in-CREASE in global exports' (menekan suku kata kedua pada Noun).",
        "flawLocation": "in-CREASE sebagai Noun",
        "correctedSentence": "Pelafalan baku: 'There was a sharp IN-crease in global EX-ports.'",
        "linguisticExplanation": "Karena 'increase' dan 'exports' di sini berfungsi sebagai kata benda (didahului 'a sharp' dan 'global'), tekanan jatuh pada suku kata pertama."
      }
    ]
  },
  {
    "id": "modul-22-clause-anatomy",
    "stageNumber": 4,
    "stageName": "Fase 4: Upper-Intermediate (CEFR B2)",
    "categoryKey": "Sentence Architecture",
    "moduleNumber": 31,
    "title": "Anatomy of a Clause: Subject, Finite Verb, Complements, and Adjuncts",
    "subtitle": "Membedah rangka konstituen kalimat dan membedakan Finite vs Non-finite Verb",
    "levelBadge": "Fase 4 (B2) · Modul 31",
    "estimatedMinutes": 30,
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
      "ieltsApplication": "Menghindari Sentence Fragments (klausa tanpa finite verb) adalah syarat dasar kelolosan Band 6.0+.",
      "toeflApplication": "TOEFL Structure secara intensif menguji kalimat yang kehilangan finite verb utama.",
      "scoringImpact": "Menjamin keutuhan struktural kalimat."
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
          "The researcher who designed the questionnaire received an academic award.",
          "The committee discovered that the laboratory logs had been falsified.",
          "Where the tectonic plates converge, severe volcanic activity occurs regularly."
        ],
        "correctAnswer": "Even though the sample size was limited, the statistical findings achieved significance.",
        "explanation": "\"Even though the sample size was limited\" adalah Adverbial Clause of Concession (konsesi/pertentangan) yang diawali oleh subordinating conjunction Even though.",
        "ruleReference": "Modul 22: Subordinate Clause Taxonomy"
      },
      {
        "id": "q-m22-2",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Which of the following examples is a grammatically complete Independent Clause?",
        "options": [
          "Although the experimental results contradicted standard statistical models.",
          "The experimental results contradicted standard statistical models.",
          "Because the statistical models had not been calibrated properly.",
          "Which contradicted standard statistical models across all parameters."
        ],
        "correctAnswer": "The experimental results contradicted standard statistical models.",
        "explanation": "Independent Clause wajib memiliki Subject (\"The experimental results\") + Finite Verb (\"contradicted\") dan mampu berdiri sendiri sebagai kalimat lengkap tanpa subordinator pemotong makna seperti Although, Because, atau Which.",
        "ruleReference": "Modul 22: Independent vs Dependent Clause Criteria"
      },
      {
        "id": "q-m22-1",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "Which of the following contains a valid Finite Verb?",
        "options": [
          "The research team conducting the survey.",
          "The research team conducted the survey.",
          "The research team to conduct the survey.",
          "The research team for conducting the survey."
        ],
        "correctAnswer": "The research team conducted the survey.",
        "explanation": "\"Conducted\" adalah Finite Verb bentuk Simple Past yang sah sebagai predikat klausa.",
        "ruleReference": "Modul 22: Finite Verb Identification"
      },
      {
        "id": "q-m22-2b",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Identify the sentence component labelled correctly: \"The renowned physicist [QUICKLY] solved the equation.\"",
        "options": [
          "[QUICKLY] is the Direct Object",
          "[QUICKLY] is a Manner Adjunct modifying the verb",
          "[QUICKLY] is a Subject Complement",
          "[QUICKLY] is an Indirect Object"
        ],
        "correctAnswer": "[QUICKLY] is a Manner Adjunct modifying the verb",
        "explanation": "\"Quickly\" adalah adverbia cara (manner adverb) yang berfungsi sebagai Adjunct, elemen opsional yang menerangkan cara aksi dilakukan.",
        "ruleReference": "Modul 22: Adjuncts in Clause Structure"
      },
      {
        "id": "q-m22-3b",
        "category": "Sentence Architecture",
        "difficulty": "Lanjutan",
        "question": "Which sentence contains a NON-FINITE verb clause that correctly functions as a Subject?",
        "options": [
          "Running experiments repeatedly is essential for scientific validity.",
          "The team ran experiments repeatedly in the controlled environment.",
          "Experiments ran successfully during the third testing phase.",
          "Scientists are running new experiments to validate the hypothesis."
        ],
        "correctAnswer": "Running experiments repeatedly is essential for scientific validity.",
        "explanation": "\"Running experiments repeatedly\" adalah gerund phrase (non-finite verb clause) yang berfungsi sebagai Subject kalimat. Finite verb-nya adalah \"is essential\".",
        "ruleReference": "Modul 22: Non-Finite Verb Clauses as Subjects"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m22-2",
        "flawedSentence": "Although the data was robust. The committee rejected the manuscript.",
        "flawLocation": "Although the data was robust.",
        "correctedSentence": "Although the data was robust, the committee rejected the manuscript.",
        "linguisticExplanation": "\"Although the data was robust\" adalah Dependent Clause (Sentence Fragment) yang tidak boleh diakhiri titik sendirian. Harus digabungkan dengan Independent Clause menggunakan tanda koma.",
        "acceptedVariations": []
      },
      {
        "id": "ec-m22-1",
        "flawedSentence": "The new renewable policy promising significant reductions in emissions.",
        "flawLocation": "promising",
        "correctedSentence": "The new renewable policy promises significant reductions in emissions.",
        "linguisticExplanation": "\"Promising\" adalah non-finite participle yang tidak sah sebagai predikat utama. Ubah menjadi finite verb \"promises\"."
      },
      {
        "id": "ec-m22-2",
        "flawedSentence": "To apply for the research grant, academic qualifications are required to be demonstrated by the applicant.",
        "flawLocation": "academic qualifications are required to be demonstrated by the applicant",
        "correctedSentence": "To apply for the research grant, the applicant is required to demonstrate academic qualifications.",
        "linguisticExplanation": "Dangling Modifier: frasa infinitif \"To apply for the research grant\" harus merujuk ke subjek kalimat utama. Subjek yang logis adalah \"the applicant\", bukan \"academic qualifications\"."
      }
    ],
    "prerequisite": "Modul 30 (Pelafalan B1)"
  },
  {
    "id": "modul-23-five-sentence-patterns",
    "stageNumber": 4,
    "stageName": "Fase 4: Upper-Intermediate (CEFR B2)",
    "categoryKey": "Sentence Architecture",
    "moduleNumber": 32,
    "title": "The 5 Fundamental Sentence Patterns (S-V, S-V-O, S-V-C, S-V-IO-DO, S-V-O-OC)",
    "subtitle": "Arsitektur rangka dasar kalimat bahasa Inggris dari sederhana ke kompleks",
    "levelBadge": "Fase 4 (B2) · Modul 32",
    "estimatedMinutes": 25,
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
      "ieltsApplication": "Variasi 5 pola kalimat menghasilkan skor variasi struktur gramatikal yang tinggi (Band 8.0+).",
      "toeflApplication": "TOEFL Structure menguji susunan kata pada pola ditransitif (IO-DO vs DO + to/for + IO).",
      "scoringImpact": "Meningkatkan keluwesan penulisan akademik."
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
          "The faculty awarded the outstanding graduate a prestigious research fellowship.",
          "The faculty considered the outstanding graduate extremely talented.",
          "The faculty elected the outstanding graduate department representative.",
          "The faculty grew increasingly concerned about graduate employment rates."
        ],
        "correctAnswer": "The faculty awarded the outstanding graduate a prestigious research fellowship.",
        "explanation": "Subject: \"The faculty\", Verb: \"awarded\", Indirect Object (Receiver): \"the outstanding graduate\", Direct Object (Entity): \"a prestigious research fellowship\".",
        "ruleReference": "Modul 23: SVOO Ditransitive Ergonomics"
      },
      {
        "id": "q-m23-2",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Classify the structural pattern of the following sentence: \"The board appointed Dr. Sarah chief scientific officer.\"",
        "options": [
          "SVOC (Subject + Verb + Object + Object Complement)",
          "SVOO (Subject + Verb + Indirect Object + Direct Object)",
          "SVO (Subject + Verb + Object)",
          "SVC (Subject + Verb + Subject Complement)"
        ],
        "correctAnswer": "SVOC (Subject + Verb + Object + Object Complement)",
        "explanation": "Subject: \"The board\", Verb: \"appointed\", Direct Object: \"Dr. Sarah\", Object Complement: \"chief scientific officer\" (menerangkan jabatan/identitas baru dari direct object).",
        "ruleReference": "Modul 23: SVOC Structural Pattern"
      },
      {
        "id": "q-m23-1",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Identify the sentence pattern: \"The committee appointed Dr. Elena Vance principal investigator.\"",
        "options": [
          "S-V-O",
          "S-V-C",
          "S-V-IO-DO",
          "S-V-O-OC"
        ],
        "correctAnswer": "S-V-O-OC",
        "explanation": "Subjek = The committee; Verb = appointed; Object = Dr. Elena Vance; Object Complement = principal investigator.",
        "ruleReference": "Modul 23: S-V-O-OC Sentence Pattern"
      },
      {
        "id": "q-m23-2b",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "The provost appointed Dr. Lee _____ head of the newly established biomedical research centre.",
        "options": [
          "as",
          "for",
          "to be",
          "like"
        ],
        "correctAnswer": "as",
        "explanation": "Pola S-V-O-OC: \"appointed Dr. Lee\" (O) + \"as head\" (OC). Preposisi \"as\" adalah penanda yang benar untuk Object Complement yang menunjukkan peran atau status.",
        "ruleReference": "Modul 23: S-V-O-OC Pattern with Object Complement"
      },
      {
        "id": "q-m23-3b",
        "category": "Sentence Architecture",
        "difficulty": "Lanjutan",
        "question": "Which sentence exemplifies the S-V-IO-DO (Ditransitive) pattern with BOTH indirect and direct objects?",
        "options": [
          "The committee awarded the grant.",
          "The committee awarded the researcher the prestigious international grant.",
          "The committee awarded the grant to the winning research team.",
          "The research team was awarded by the committee."
        ],
        "correctAnswer": "The committee awarded the researcher the prestigious international grant.",
        "explanation": "Pola Ditransitive: S (The committee) + V (awarded) + IO (the researcher) + DO (the prestigious international grant). IO menerima keuntungan dari tindakan, DO adalah benda yang dipindahkan.",
        "ruleReference": "Modul 23: Ditransitive S-V-IO-DO Pattern"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m23-2",
        "flawedSentence": "The board explained him the newly established safety protocol.",
        "flawLocation": "explained him the",
        "correctedSentence": "The board explained the newly established safety protocol to him.",
        "linguisticExplanation": "Verba \"explain\" (serta describe, suggest, introduce) tidak mengikuti pola SVOO (explain someone something ❌). Pola yang wajib digunakan adalah explain something to someone.",
        "acceptedVariations": []
      },
      {
        "id": "ec-m23-1",
        "flawedSentence": "The foundation gave to the laboratory a million-dollar endowment.",
        "flawLocation": "gave to the laboratory a million-dollar endowment",
        "correctedSentence": "The foundation gave the laboratory a million-dollar endowment. / gave a million-dollar endowment to the laboratory.",
        "linguisticExplanation": "Pada pola S-V-IO-DO murni, tidak boleh ada preposisi \"to\" di depan Indirect Object."
      },
      {
        "id": "ec-m23-2",
        "flawedSentence": "The dean named Dr. Hana as the leading principal investigator for the national research project.",
        "flawLocation": "as the leading principal investigator",
        "correctedSentence": "The dean named Dr. Hana the principal investigator for the national research project.",
        "linguisticExplanation": "Dengan kata kerja \"name\" dalam pola S-V-O-OC, Object Complement ditempatkan LANGSUNG setelah objek tanpa kata \"as\". Kata \"leading\" juga redundan dengan \"principal\"."
      }
    ],
    "prerequisite": "Modul 31 (Anatomy of a Clause)"
  },
  {
    "id": "modul-24-subject-verb-agreement-advanced",
    "stageNumber": 4,
    "stageName": "Fase 4: Upper-Intermediate (CEFR B2)",
    "categoryKey": "Sentence Architecture",
    "moduleNumber": 33,
    "title": "Subject-Verb Agreement Lanjutan (Intervening Phrases & Proximity)",
    "subtitle": "Menyelaraskan jumlah subjek dan menembus frasa sisipan panjang",
    "levelBadge": "Fase 4 (B2) · Modul 33",
    "estimatedMinutes": 25,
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
      "ieltsApplication": "Menjaga keselarasan S-V pada kalimat akademik panjang adalah pengujian utama kriteria Grammatical Accuracy.",
      "toeflApplication": "TOEFL Structure paling sering menguji frasa sisipan together with, along with yang menimbulkan kekeliruan.",
      "scoringImpact": "Mencegah pemotongan skor akurasi pada kalimat kompleks."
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
          "She is one of the scholars who have pioneered quantum computing research.",
          "She is one of the scholars who has pioneered quantum computing research.",
          "She is the only one of the scholars who have received the Nobel prize.",
          "He is one of those employees that always arrives late."
        ],
        "correctAnswer": "She is one of the scholars who have pioneered quantum computing research.",
        "explanation": "Dalam pola \"one of the [plural noun] who...\", antecedent dari relative pronoun \"who\" adalah plural noun (\"scholars\"), sehingga verbanya wajib jamak (\"have pioneered\"). Sebaliknya, jika ada kata \"the only one of...\", antecedent-nya adalah singular \"one\" sehingga verbanya tunggal.",
        "ruleReference": "Modul 24: Relative Clause Antecedent Concord Nuances"
      },
      {
        "id": "q-m24-2",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Select the sentence with correct Subject-Verb Agreement involving intervening parenthetical phrases:",
        "options": [
          "The principal investigator, along with five post-doctoral researchers, has published the monograph.",
          "The principal investigator, along with five post-doctoral researchers, have published the monograph.",
          "The principal investigator, together with his team, are conducting the field trials.",
          "The principal investigator, as well as the lab assistants, were present at the conference."
        ],
        "correctAnswer": "The principal investigator, along with five post-doctoral researchers, has published the monograph.",
        "explanation": "Frasa sisipan seperti \"along with\", \"as well as\", dan \"together with\" adalah preposisi parentetikal dan BUKAN konjungsi penambah subjek. Subjek sejati tetaplah \"The principal investigator\" (tunggal), sehingga verba yang tepat adalah has published.",
        "ruleReference": "Modul 24: Intervening Parenthetical Phrases and Concord"
      },
      {
        "id": "q-m24-1",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "The lead epidemiologist, along with three laboratory technicians, _____ publishing the groundbreaking report.",
        "options": [
          "is",
          "are",
          "were",
          "have been"
        ],
        "correctAnswer": "is",
        "explanation": "Frasa \"along with...\" adalah frasa sisipan. Subjek intinya tunggal (\"The lead epidemiologist\"), sehingga kata kerja yang benar adalah \"is\".",
        "ruleReference": "Modul 24: Intervening Additive Phrases Agreement"
      },
      {
        "id": "q-m24-2b",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "The committee, along with all departmental heads, _____ approved the revised budget proposal.",
        "options": [
          "have",
          "has",
          "having",
          "are"
        ],
        "correctAnswer": "has",
        "explanation": "Frasa sisipan \"along with all departmental heads\" bukan bagian dari subjek gramatikal. Subjek sejati tetap \"The committee\" (tunggal). Frasa dengan \"along with / together with\" tidak mengubah number agreement.",
        "ruleReference": "Modul 24: Parenthetical Phrase Does Not Affect Agreement"
      },
      {
        "id": "q-m24-3b",
        "category": "Sentence Architecture",
        "difficulty": "Lanjutan",
        "question": "Not only the doctoral students but also the supervising professor _____ required to submit an ethical clearance form.",
        "options": [
          "are",
          "is",
          "were",
          "have been"
        ],
        "correctAnswer": "is",
        "explanation": "Pada korelasi \"Not only... but also...\", verb agreement mengikuti subjek yang paling dekat (Proximity Rule). Subjek terdekat adalah \"the supervising professor\" (tunggal).",
        "ruleReference": "Modul 24: Not Only...But Also Proximity Agreement"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m24-2",
        "flawedSentence": "Ten kilometers are a formidable distance for novice marathon runners.",
        "flawLocation": "are a formidable distance",
        "correctedSentence": "Ten kilometers is a formidable distance for novice marathon runners.",
        "linguisticExplanation": "Ukuran jarak, waktu, uang, dan berat (e.g. ten kilometers, five years, one million dollars) dipandang sebagai satu unit kesatuan tunggal dan membutuhkan verba singular \"is\".",
        "acceptedVariations": []
      },
      {
        "id": "ec-m24-1",
        "flawedSentence": "The discovery of ancient hominid fossils in the remote caves reveal new migration routes.",
        "flawLocation": "reveal",
        "correctedSentence": "The discovery of ancient hominid fossils in the remote caves reveals new migration routes.",
        "linguisticExplanation": "Subjek sejati kalimat ini adalah \"The discovery\" (tunggal), bukan \"fossils\" atau \"caves\". Kata kerja harus \"reveals\"."
      },
      {
        "id": "ec-m24-2",
        "flawedSentence": "The number of students enrolled in postgraduate programs have increased dramatically this year.",
        "flawLocation": "have increased",
        "correctedSentence": "The number of students enrolled in postgraduate programs has increased dramatically this year.",
        "linguisticExplanation": "\"The number of\" selalu dianggap subjek tunggal, sehingga membutuhkan verba tunggal \"has\". Bandingkan: \"A number of students\" membutuhkan verba jamak."
      }
    ],
    "prerequisite": "Modul 32 (The 5 Fundamental Sentence Patterns (S-V, S-V-O, S-V-C, S-V-IO-DO, S-V-O-OC))"
  },
  {
    "id": "modul-25-sentence-errors-elimination",
    "stageNumber": 4,
    "stageName": "Fase 4: Upper-Intermediate (CEFR B2)",
    "categoryKey": "Sentence Architecture",
    "moduleNumber": 34,
    "title": "Sentence Errors Elimination: Fragments, Run-ons, dan Comma Splices",
    "subtitle": "Mendeteksi dan memperbaiki 3 kesalahan utama penyambungan kalimat",
    "levelBadge": "Fase 4 (B2) · Modul 34",
    "estimatedMinutes": 25,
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
      "ieltsApplication": "Comma Splice dan Fragments langsung membatasi skor Grammatical Range & Accuracy maksimal pada Band 5.0.",
      "toeflApplication": "TOEFL Structure menguji kemampuan mengidentifikasi kalimat yang disambung secara ilegal.",
      "scoringImpact": "Menghilangkan penalti berat pada kriteria tata bahasa."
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
          "The survey sample was representative; consequently, the statistical validity remained unquestioned.",
          "The survey sample was representative, consequently the statistical validity remained unquestioned.",
          "The survey sample was representative, the statistical validity remained unquestioned.",
          "The survey sample was representative; but the statistical validity remained unquestioned."
        ],
        "correctAnswer": "The survey sample was representative; consequently, the statistical validity remained unquestioned.",
        "explanation": "Ketika menghubungkan dua independent clause menggunakan conjunctive adverb seperti \"consequently\" atau \"however\", struktur wajibnya adalah Semicolon + Conjunctive Adverb + Comma (; consequently, ).",
        "ruleReference": "Modul 25: Comma Splice and Conjunctive Adverb Mechanics"
      },
      {
        "id": "q-m25-2",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Identify the sentence that is free from the Dangling Modifier error:",
        "options": [
          "Having reviewed the experimental data thoroughly, the researchers drafted the manuscript.",
          "Having reviewed the experimental data thoroughly, the manuscript was drafted quickly.",
          "Walking into the laboratory, the anomalous smell was noticed immediately.",
          "To improve test accuracy, several recalibrations were conducted by the instrument."
        ],
        "correctAnswer": "Having reviewed the experimental data thoroughly, the researchers drafted the manuscript.",
        "explanation": "Pelaku dari frasa partisipial \"Having reviewed...\" adalah \"the researchers\". Subjek utama kalimat wajib diletakkan tepat setelah tanda koma agar modifier tidak \"menggantung\" (dangling).",
        "ruleReference": "Modul 25: Dangling Modifier Correction"
      },
      {
        "id": "q-m25-1",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Which of the following sentences correctly resolves the comma splice?",
        "options": [
          "The hypothesis was contested, the researchers repeated the trial.",
          "The hypothesis was contested; therefore, the researchers repeated the trial.",
          "The hypothesis was contested the researchers repeated the trial.",
          "The hypothesis was contested, however, the researchers repeated the trial."
        ],
        "correctAnswer": "The hypothesis was contested; therefore, the researchers repeated the trial.",
        "explanation": "Menggunakan titik koma (;) sebelum transitional adverb \"therefore\" dan koma setelahnya adalah solusi baku untuk comma splice.",
        "ruleReference": "Modul 25: Comma Splice Correction with Semicolon"
      },
      {
        "id": "q-m25-2b",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Identify the SENTENCE FRAGMENT in the following options:",
        "options": [
          "The laboratory results confirmed the hypothesis.",
          "Although the data was initially inconclusive.",
          "Researchers analyzed the samples over three weeks.",
          "The committee reviewed all submitted proposals thoroughly."
        ],
        "correctAnswer": "Although the data was initially inconclusive.",
        "explanation": "\"Although the data was initially inconclusive.\" adalah Sentence Fragment berupa Dependent Clause yang berdiri sendiri. Kata \"although\" membuat klausa ini bergantung pada klausa utama yang tidak hadir.",
        "ruleReference": "Modul 25: Dependent Clause Fragment"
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
        "ruleReference": "Modul 25: Comma Splice Correction Methods"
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
        ]
      },
      {
        "id": "ec-m25-1",
        "flawedSentence": "The battery capacity degraded rapidly, the engineers redesigned the cooling module.",
        "flawLocation": "rapidly, the",
        "correctedSentence": "The battery capacity degraded rapidly; therefore, the engineers redesigned the cooling module.",
        "linguisticExplanation": "Dua klausa independen tidak boleh disambung hanya dengan tanda koma (Comma Splice). Gunakan titik koma dan kata transisi."
      },
      {
        "id": "ec-m25-2",
        "flawedSentence": "The laboratory results were accurate, they confirmed the theoretical predictions.",
        "flawLocation": "accurate, they",
        "correctedSentence": "The laboratory results were accurate; they confirmed the theoretical predictions.",
        "linguisticExplanation": "Ini adalah Comma Splice, dua klausa independen digabungkan hanya dengan koma. Perbaikan: ganti koma dengan semicolon (;), atau gunakan coordinating conjunction setelah koma."
      }
    ],
    "prerequisite": "Modul 33 (Subject-Verb Agreement Lanjutan (Intervening Phrases & Proximity))"
  },
  {
    "id": "modul-21-dependent-prepositions",
    "stageNumber": 4,
    "stageName": "Fase 4: Upper-Intermediate (CEFR B2)",
    "categoryKey": "Word Classes",
    "moduleNumber": 35,
    "title": "Dependent Prepositions & Fixed Prepositional Collocations",
    "subtitle": "Pasangan preposisi tetap pada Verbs & Adjectives penentu skor internasional",
    "levelBadge": "Fase 4 (B2) · Modul 35",
    "estimatedMinutes": 25,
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
      "ieltsApplication": "Penggunaan kolokasi preposisi yang presisi adalah syarat mutlak untuk meraih Band 8.5 pada kriteria Lexical Resource.",
      "toeflApplication": "TOEFL Structure menguji dependent prepositions pada kata kerja akademik seperti insist on, prevent from.",
      "scoringImpact": "Meningkatkan akurasi idiomatis dan leksikal."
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
          "The committee discussed about the proposed curriculum reform at great length.",
          "The committee discussed the proposed curriculum reform at great length.",
          "The findings contributed to the existing body of scholarly literature.",
          "The professor elaborated on the underlying thermodynamic principles."
        ],
        "correctAnswer": "The committee discussed about the proposed curriculum reform at great length.",
        "explanation": "Verba \"discuss\" adalah transitive verb murni dan langsung mengambil direct object tanpa preposisi (discuss the issue ✔️, BUKAN discuss about the issue ❌). Kesalahan ini sangat sering dilakukan penutur Indonesia karena pengaruh \"berdiskusi tentang\".",
        "ruleReference": "Modul 21: Pseudo-Preposition Intrusion on Transitive Verbs"
      },
      {
        "id": "q-m21-2",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "Which sentence correctly matches the adjective with its fixed dependent preposition?",
        "options": [
          "The research director was skeptical of the unverified data assertions.",
          "The research director was skeptical with the unverified data assertions.",
          "The research director was skeptical about to the unverified data assertions.",
          "The research director was skeptical at the unverified data assertions."
        ],
        "correctAnswer": "The research director was skeptical of the unverified data assertions.",
        "explanation": "Kolokasi preposisi terikat untuk kata sifat \"skeptical\" adalah skeptical of (atau terkadang skeptical about), bukan skeptical with atau skeptical at.",
        "ruleReference": "Modul 21: Adjective-Preposition Collocation Pairs"
      },
      {
        "id": "q-m21-1",
        "category": "Word Classes",
        "difficulty": "Menengah",
        "question": "All participating laboratories must strictly adhere _____ established bioethics protocols.",
        "options": [
          "with",
          "to",
          "for",
          "in"
        ],
        "correctAnswer": "to",
        "explanation": "Kata kerja \"adhere\" berpasangan secara mutlak dengan preposisi \"to\" -> \"adhere to\".",
        "ruleReference": "Modul 21: Dependent Prepositions (Adhere to)"
      },
      {
        "id": "q-m21-2b",
        "category": "Sentence Architecture",
        "difficulty": "Menengah",
        "question": "The committee was not satisfied _____ the preliminary findings and demanded further investigation.",
        "options": [
          "of",
          "with",
          "by",
          "at"
        ],
        "correctAnswer": "with",
        "explanation": "\"Satisfied with\" adalah dependent preposition collocation yang baku. Adjektiva \"satisfied\" selalu berpasangan dengan preposisi \"with\".",
        "ruleReference": "Modul 21: Dependent Preposition - Adjective + With"
      },
      {
        "id": "q-m21-3b",
        "category": "Sentence Architecture",
        "difficulty": "Lanjutan",
        "question": "The symposium focused _____ the ethical implications _____ gene-editing technology _____ healthcare.",
        "options": [
          "on / of / in",
          "at / for / on",
          "on / for / in",
          "about / of / for"
        ],
        "correctAnswer": "on / of / in",
        "explanation": "\"Focus on\" (verb + preposition), \"implications of\" (noun + of), dan \"in healthcare\" (domain/bidang). Ketiga kolokasi ini adalah fixed dependent prepositions.",
        "ruleReference": "Modul 21: Multiple Dependent Preposition Collocations"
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
        ]
      },
      {
        "id": "ec-m21-1",
        "flawedSentence": "The patient is susceptible for seasonal viral infections.",
        "flawLocation": "susceptible for",
        "correctedSentence": "The patient is susceptible to seasonal viral infections.",
        "linguisticExplanation": "Kata sifat \"susceptible\" berpasangan tetap dengan preposisi \"to\" (bukan \"for\")."
      },
      {
        "id": "ec-m21-2",
        "flawedSentence": "The research team is very enthusiastic for the new interdisciplinary collaboration project.",
        "flawLocation": "enthusiastic for",
        "correctedSentence": "The research team is very enthusiastic about the new interdisciplinary collaboration project.",
        "linguisticExplanation": "\"Enthusiastic about\" adalah dependent preposition collocation yang baku. \"Enthusiastic\" selalu berpasangan dengan \"about\", bukan \"for\"."
      }
    ],
    "prerequisite": "Modul 34 (Sentence Errors Elimination)"
  },
  {
    "id": "modul-29-passive-voice",
    "stageNumber": 4,
    "stageName": "Fase 4: Upper-Intermediate (CEFR B2)",
    "categoryKey": "Sentence Architecture",
    "moduleNumber": 36,
    "title": "Passive Voice Transformation & Stative Passive Structures",
    "subtitle": "Objektivitas penulisan ilmiah, agen tersembunyi, dan impersonal passive",
    "levelBadge": "Fase 4 (B2) · Modul 36",
    "estimatedMinutes": 30,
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
      "ieltsApplication": "Penulisan IELTS Academic Task 1 diagram proses dan metodologi Task 2 mutlak menggunakan Passive Voice.",
      "toeflApplication": "TOEFL Structure menguji keabsahan bentuk Past Participle setelah To Be pada kalimat pasif.",
      "scoringImpact": "Meningkatkan register formal dan objektivitas ilmiah."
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
        "ruleReference": "Modul 29: Non-Passivizable Intransitive Verbs"
      },
      {
        "id": "q-m29-2",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "Convert the active sentence into impersonal academic passive: \"Scholars believe that climate change exacerbates extreme weather events.\"",
        "options": [
          "It is believed that climate change exacerbates extreme weather events.",
          "Climate change was believed to exacerbate extreme weather events.",
          "Extreme weather events are believed to be exacerbated by climate change by scholars.",
          "It was believed that extreme weather events exacerbated climate change."
        ],
        "correctAnswer": "It is believed that climate change exacerbates extreme weather events.",
        "explanation": "Impersonal passive menggunakan struktur It + is + V3 (believed/thought/hypothesized) + that clause untuk menjaga nada objektif tanpa menyebutkan pelaku secara eksplisit.",
        "ruleReference": "Modul 29: Impersonal Reporting Passive in Academic Writing"
      },
      {
        "id": "q-m29-1",
        "category": "Sentence Architecture",
        "difficulty": "Dasar",
        "question": "The clinical specimens _____ in a temperature-controlled cryogenic chamber.",
        "options": [
          "were stored",
          "stored",
          "were storing",
          "have stored"
        ],
        "correctAnswer": "were stored",
        "explanation": "Spesimen tidak menyimpan diri sendiri melainkan disimpan (pasif lampau) -> \"were stored\".",
        "ruleReference": "Modul 29: Passive Voice Construction"
      },
      {
        "id": "q-m29-2b",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "The experimental data _____ by two independent research teams before being published.",
        "options": [
          "verified",
          "was verified",
          "has verified",
          "verifying"
        ],
        "correctAnswer": "was verified",
        "explanation": "Kalimat pasif Simple Past: \"was verified\" (To Be lampau + Past Participle V3). Agen tindakan tidak disebutkan (agent suppression), umum dalam laporan ilmiah.",
        "ruleReference": "Modul 29: Passive Voice Simple Past - Agent Suppression"
      },
      {
        "id": "q-m29-3b",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "Which sentence demonstrates the correct use of STATIVE PASSIVE in academic writing?",
        "options": [
          "The report is being written by the committee at this moment.",
          "The laboratory is located adjacent to the engineering faculty building.",
          "The budget was approved by the board last Tuesday.",
          "The data is currently being analyzed by the statistics department."
        ],
        "correctAnswer": "The laboratory is located adjacent to the engineering faculty building.",
        "explanation": "\"Is located\" adalah Stative Passive, menyatakan kondisi atau posisi hasil tindakan, bukan proses aktif. Stative Passive mendeskripsikan keadaan permanen dan tidak membutuhkan agen.",
        "ruleReference": "Modul 29: Stative Passive vs Dynamic Passive"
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
        ]
      },
      {
        "id": "ec-m29-1",
        "flawedSentence": "The controversial report was publish by the ministry last week.",
        "flawLocation": "was publish",
        "correctedSentence": "The controversial report was published by the ministry last week.",
        "linguisticExplanation": "Setelah To Be \"was\", kata kerja pasif wajib berakhiran Past Participle \"published\" (Verb 3)."
      },
      {
        "id": "ec-m29-2",
        "flawedSentence": "A breakthrough discovery of a new vaccine has been made by scientists yesterday.",
        "flawLocation": "has been made ... yesterday",
        "correctedSentence": "A breakthrough discovery of a new vaccine was made by scientists yesterday.",
        "linguisticExplanation": "\"Yesterday\" adalah penanda waktu lampau spesifik yang tidak kompatibel dengan Present Perfect. Gunakan Simple Past Passive: \"was made by scientists yesterday\"."
      }
    ],
    "prerequisite": "Modul 35 (Dependent Prepositions & Fixed Prepositional Collocations)"
  },
  {
    "id": "modul-b1-reported-speech",
    "stageNumber": 4,
    "stageName": "Fase 4: Upper-Intermediate (CEFR B2)",
    "categoryKey": "Complex Structures",
    "moduleNumber": 37,
    "title": "Reported Speech: Backshift Tenses, Reporting Verbs & Indirect Questions",
    "subtitle": "Mengubah ujaran langsung menjadi laporan tidak langsung secara akurat, variasi reporting verbs akademik, serta pelaporan pertanyaan dan perintah",
    "levelBadge": "Fase 4 (B2) · Modul 37",
    "estimatedMinutes": 24,
    "prerequisite": "Modul 36 (Passive Voice Transformation & Stative Passive Structures)",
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
      "ieltsApplication": "IELTS Writing Task 2 dan Speaking Part 3 sangat menghargai kemampuan memparafrasekan pendapat pihak lain memakai variasi reporting verbs ('Proponents argue that...', 'Opponents warn that...').",
      "toeflApplication": "TOEFL Writing (Academic Discussion) dan Listening secara konstan menuntut Anda melaporkan posisi profesor serta argumen dua mahasiswa secara ringkas tanpa mengutip mentah.",
      "scoringImpact": "Memperkuat kohesi sitasi argumen dan menaikkan nilai Grammatical Range & Accuracy menuju Band 7.5+."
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
          "told",
          "said",
          "spoke",
          "explained"
        ],
        "correctAnswer": "told",
        "explanation": "Karena terdapat objek orang langsung ('us') tanpa preposisi 'to', kata kerja yang tepat adalah 'told'.",
        "ruleReference": "Modul 37: Say vs Tell"
      },
      {
        "id": "q-mb1r-2",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "The interviewer asked me how long ______ in the renewable energy sector.",
        "options": [
          "I had worked",
          "had I worked",
          "did I work",
          "have I worked"
        ],
        "correctAnswer": "I had worked",
        "explanation": "Pertanyaan tidak langsung menggunakan urutan pernyataan (Subject + Verb) dengan tense backshift menjadi Past Perfect ('I had worked').",
        "ruleReference": "Modul 37: Reported Questions"
      },
      {
        "id": "q-mb1r-3",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "The physician advised the patient ______ heavy lifting for six weeks.",
        "options": [
          "not to do",
          "to not do",
          "not doing",
          "do not"
        ],
        "correctAnswer": "not to do",
        "explanation": "Pola larangan tidak langsung dengan advise/tell/warn adalah: Object + not + to + V1 ('not to do').",
        "ruleReference": "Modul 37: Melaporkan Perintah & Nasihat"
      },
      {
        "id": "q-mb1r-4",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "Direct: 'Are you attending the symposium?' -> Reported: She inquired ______ the symposium.",
        "options": [
          "whether I was attending",
          "whether was I attending",
          "that I attended",
          "did I attend"
        ],
        "correctAnswer": "whether I was attending",
        "explanation": "Pertanyaan Yes/No dilaporkan dengan if/whether diikuti urutan pernyataan dan backshift dari Present Continuous ke Past Continuous.",
        "ruleReference": "Modul 37: Yes/No Reported Questions"
      },
      {
        "id": "q-mb1r-5",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "In her latest paper, Dr. Lin ______ that early bilingual exposure strengthens cognitive flexibility.",
        "options": [
          "demonstrates",
          "tells",
          "says us",
          "recommends to"
        ],
        "correctAnswer": "demonstrates",
        "explanation": "Dalam sitasi akademik, reporting verb Present seperti 'demonstrates/argues/shows' diikuti klausa 'that' tanpa objek orang.",
        "ruleReference": "Modul 37: Reporting Verbs Akademik"
      },
      {
        "id": "q-mb1r-6",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "Direct: 'We finished the audit last week.' -> Reported: The accountants confirmed that they ______ the audit the previous week.",
        "options": [
          "had finished",
          "finish",
          "will finish",
          "are finishing"
        ],
        "correctAnswer": "had finished",
        "explanation": "Setelah reporting verb lampau ('confirmed'), Past Simple ('finished') bergeser mundur menjadi Past Perfect ('had finished').",
        "ruleReference": "Modul 37: Tense Backshift"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-mb1r-1",
        "flawedSentence": "He asked me where was the nearest subway station located.",
        "flawLocation": "where was the nearest subway station",
        "correctedSentence": "He asked me where the nearest subway station was located.",
        "linguisticExplanation": "Dalam Reported Questions, subjek ('the nearest subway station') harus mendahului kata kerja bantu ('was')."
      },
      {
        "id": "ec-mb1r-2",
        "flawedSentence": "The manager said us that the quarterly target will be revised.",
        "flawLocation": "said us ... will",
        "correctedSentence": "The manager told us that the quarterly target would be revised.",
        "linguisticExplanation": "Gunakan 'told us' (bukan 'said us') dan terapkan backshift 'will' menjadi 'would' setelah reporting verb lampau."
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
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penggunaan cohesive devices yang bervariasi dan tidak mekanis adalah penentu skor Band 9.0 Coherence & Cohesion.",
      "toeflApplication": "TOEFL Reading & Writing menguji transisi kontras (whereas, despite, nonetheless).",
      "scoringImpact": "Meningkatkan kohesi dan kepadatan wacana argumentatif."
    },
    "goldenRules": [
      "Despite dan In spite of diikuti Noun / Gerund (-ing), BUKAN klausa lengkap (Despite it rained ❌ -> Despite the rain ✔).",
      "Although dan Whereas diikuti klausa lengkap (Subjek + Kata Kerja)."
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
          "Not only the educational reform improved literacy rates, but also fostered critical thinking.",
          "The educational reform improved not only literacy rates, but also fostering critical thinking."
        ],
        "correctAnswer": "The educational reform not only improved literacy rates but also fostered critical analytical thinking.",
        "explanation": "Correlative conjunction menuntut kesejajaran gramatikal (parallelism): \"not only [Past Verb: improved] ... but also [Past Verb: fostered]\".",
        "ruleReference": "Modul 31: Correlative Conjunction Parallelism"
      },
      {
        "id": "q-m31-2",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "Choose the sentence that correctly employs a transitional conjunctive adverb with proper punctuation:",
        "options": [
          "The methodology lacked rigorous sampling; nevertheless, the observational data provided valuable qualitative insights.",
          "The methodology lacked rigorous sampling, nevertheless, the observational data provided valuable qualitative insights.",
          "The methodology lacked rigorous sampling; although the observational data provided valuable qualitative insights.",
          "The methodology lacked rigorous sampling nevertheless the observational data provided valuable qualitative insights."
        ],
        "correctAnswer": "The methodology lacked rigorous sampling; nevertheless, the observational data provided valuable qualitative insights.",
        "explanation": "Conjunctive adverb \"nevertheless\" yang menghubungkan dua kalimat mandiri wajib diawali tanda titik koma (;) dan diakhiri tanda koma (,).",
        "ruleReference": "Modul 31: Conjunctive Adverb Punctuation and Flow"
      },
      {
        "id": "q-m31-1",
        "category": "Complex Structures",
        "difficulty": "Dasar",
        "question": "_____ the severe budget reductions, the laboratory succeeded in meeting all research milestones.",
        "options": [
          "Although",
          "Despite",
          "Even though",
          "Whereas"
        ],
        "correctAnswer": "Despite",
        "explanation": "Frasa \"the severe budget reductions\" adalah Noun Phrase, sehingga memerlukan preposisi \"Despite\" (bukan konjungsi klausa \"Although\").",
        "ruleReference": "Modul 31: Despite vs Although"
      },
      {
        "id": "q-m31-2b",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "The pharmaceutical trial yielded promising results; _____, further longitudinal studies are required before market approval.",
        "options": [
          "however",
          "therefore",
          "moreover",
          "similarly"
        ],
        "correctAnswer": "however",
        "explanation": "\"However\" adalah conjunctive adverb yang mengekspresikan kontras antara dua klausa independen. Konteks kalimat (hasil menjanjikan NAMUN masih butuh studi lanjut) adalah hubungan kontras.",
        "ruleReference": "Modul 31: Conjunctive Adverbs - Contrast (However)"
      },
      {
        "id": "q-m31-3b",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "Which sentence correctly uses a SUBORDINATING CONJUNCTION to create a complex sentence?",
        "options": [
          "The experiment failed, but the team revised their methodology.",
          "Although the initial results were inconclusive, the researchers continued the investigation.",
          "The experiment failed; however, the methodology was revised.",
          "The results were analyzed, and the report was submitted."
        ],
        "correctAnswer": "Although the initial results were inconclusive, the researchers continued the investigation.",
        "explanation": "\"Although\" adalah subordinating conjunction yang menciptakan klausa dependen. Pilihan lain menggunakan coordinating conjunctions atau conjunctive adverbs yang membentuk Compound Sentence.",
        "ruleReference": "Modul 31: Subordinating Conjunction - Complex Sentence"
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
        ]
      },
      {
        "id": "ec-m31-1",
        "flawedSentence": "Despite the empirical data was inconclusive, the team published their preliminary findings.",
        "flawLocation": "Despite the empirical data was inconclusive",
        "correctedSentence": "Although the empirical data was inconclusive, the team published their preliminary findings.",
        "linguisticExplanation": "\"The empirical data was inconclusive\" adalah klausa lengkap (S + V). Gunakan konjungsi \"Although\", bukan preposisi \"Despite\"."
      },
      {
        "id": "ec-m31-2",
        "flawedSentence": "The experiment was successful, moreover, the team decided to publish the results immediately.",
        "flawLocation": "successful, moreover,",
        "correctedSentence": "The experiment was successful; moreover, the team decided to publish the results immediately.",
        "linguisticExplanation": "Conjunctive adverbs seperti \"moreover, however\" tidak dapat menggabungkan dua klausa independen hanya dengan koma. Gunakan semicolon sebelum conjunctive adverb."
      }
    ],
    "prerequisite": "Modul 37 (Reported Speech)"
  },
  {
    "id": "modul-30-conditionals-logic",
    "stageNumber": 5,
    "stageName": "Fase 5: Advanced & Academic Mastery (CEFR C1)",
    "categoryKey": "Complex Structures",
    "moduleNumber": 39,
    "title": "Conditionals Logic: Zero, First, Second, Third, dan Mixed Conditionals",
    "subtitle": "Pengandaian ilmiah, kemungkinan masa depan, hipotesis imajinatif, dan penyesalan lampau",
    "levelBadge": "Fase 5 (C1) · Modul 39",
    "estimatedMinutes": 30,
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
      "ieltsApplication": "Penggunaan Second & Third Conditionals dalam esai argumentatif membuktikan penguasaan grammar Band 8.0+.",
      "toeflApplication": "TOEFL Structure menguji penggunaan \"were\" untuk semua subjek pada Second Conditional (If I were you).",
      "scoringImpact": "Meningkatkan kompleksitas hipotesis dan argumen."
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
          "Were the government to implement this policy, economic expansion would accelerate.",
          "Had the government to implement this policy, economic expansion would accelerate.",
          "Should the government implemented this policy, economic expansion would accelerate.",
          "Was the government to implement this policy, economic expansion would accelerate."
        ],
        "correctAnswer": "Were the government to implement this policy, economic expansion would accelerate.",
        "explanation": "Inversi pada Conditional Type 2 dengan bentuk \"were to\" diubah menjadi: Were + Subject + to + Verb (Were the government to implement...).",
        "ruleReference": "Modul 30: Conditional Inversion with \"Were to\""
      },
      {
        "id": "q-m30-2",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "Select the Mixed Conditional sentence (Past cause leading to a Present result):",
        "options": [
          "If the aviation engineer had detected the micro-fracture yesterday, the aircraft would not be grounded today.",
          "If the aviation engineer had detected the micro-fracture yesterday, the aircraft would not have crashed.",
          "If the aviation engineer detected the micro-fracture today, the aircraft would be grounded tomorrow.",
          "If the aviation engineer will detect the micro-fracture, the aircraft will be repaired."
        ],
        "correctAnswer": "If the aviation engineer had detected the micro-fracture yesterday, the aircraft would not be grounded today.",
        "explanation": "Mixed Conditional (Type 3 + Type 2): If clause menggunakan Past Perfect (had detected) untuk kondisi masa lampau, sedangkan Main clause menggunakan would + bare infinitive (would not be) untuk akibat di masa kini.",
        "ruleReference": "Modul 30: Mixed Conditionals (Past Cause -> Present Effect)"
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
        "ruleReference": "Modul 30: Third Conditional"
      },
      {
        "id": "q-m30-2b",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "If the researchers had secured additional funding, they _____ the scope of the clinical trial.",
        "options": [
          "would expand",
          "would have expanded",
          "will expand",
          "expanded"
        ],
        "correctAnswer": "would have expanded",
        "explanation": "Third Conditional (Type 3) mengekspresikan situasi hipotetis di masa LAMPAU yang tidak terjadi. Struktur: If + Past Perfect (had secured), Main Clause = would have + V3 (would have expanded).",
        "ruleReference": "Modul 30: Third Conditional - Unreal Past Hypothesis"
      },
      {
        "id": "q-m30-3b",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "Select the MIXED CONDITIONAL that correctly expresses an unreal past cause with a present consequence:",
        "options": [
          "If I study harder, I will pass the IELTS exam.",
          "If I had studied medicine, I would be a doctor now.",
          "If I studied medicine, I would become a doctor.",
          "If I had studied medicine, I would have become a doctor then."
        ],
        "correctAnswer": "If I had studied medicine, I would be a doctor now.",
        "explanation": "Mixed Conditional (Type 3+2): If-clause menggunakan Past Perfect (had studied) untuk kondisi masa lalu yang tidak terjadi, Main Clause menggunakan \"would + base verb\" (would be) untuk konsekuensi masa kini.",
        "ruleReference": "Modul 30: Mixed Conditional Type 3+2"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m30-2",
        "flawedSentence": "If the government will subsidize renewable energy, adoption rates will skyrocket.",
        "flawLocation": "will subsidize",
        "correctedSentence": "If the government subsidizes renewable energy, adoption rates will skyrocket.",
        "linguisticExplanation": "Dalam Conditional Type 1, klausa syarat (if-clause) menggunakan Simple Present (subsidizes), bukan modal will. Modal will diletakkan pada klausa akibat (main clause).",
        "acceptedVariations": []
      },
      {
        "id": "ec-m30-1",
        "flawedSentence": "If the administration would have allocated more funds, the research would be completed.",
        "flawLocation": "would have allocated",
        "correctedSentence": "If the administration had allocated more funds, the research would be completed.",
        "linguisticExplanation": "Klausa \"If\" tidak boleh mengandung modal \"would have\". Gunakan Past Perfect \"had allocated\"."
      },
      {
        "id": "ec-m30-2",
        "flawedSentence": "If the government would invest more in renewable energy, the nation will achieve carbon neutrality.",
        "flawLocation": "would invest / will achieve",
        "correctedSentence": "If the government invested more in renewable energy, the nation would achieve carbon neutrality.",
        "linguisticExplanation": "Second Conditional (Type 2): If-clause menggunakan Simple Past (\"invested\"), Main Clause menggunakan \"would + Base Verb\" (\"would achieve\"). Menempatkan \"would\" di If-clause adalah kesalahan utama."
      }
    ],
    "prerequisite": "Modul 38 (Coordinating Conjunctions (FANBOYS), Subordinasi, dan Transisi Antar-Kalimat)"
  },
  {
    "id": "modul-32-relative-clauses",
    "stageNumber": 5,
    "stageName": "Fase 5: Advanced & Academic Mastery (CEFR C1)",
    "categoryKey": "Complex Structures",
    "moduleNumber": 40,
    "title": "Relative Clauses: Defining vs Non-Defining, Punctuation, dan Relative Pronoun Omission",
    "subtitle": "Klausa penjelas esensial vs tambahan, aturan koma, dan reduksi pronoun kontak",
    "levelBadge": "Fase 5 (C1) · Modul 40",
    "estimatedMinutes": 30,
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
            "note": "Kepadatan leksikal sangat tinggi (Band 8.5+ IELTS)."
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
      }
    ],
    "examBridge": {
      "ieltsApplication": "Ketepatan tanda koma pada Non-defining relative clauses sangat diperhatikan pada kriteria Grammatical Accuracy.",
      "toeflApplication": "TOEFL Structure menguji larangan \"that\" setelah koma (, that ❌).",
      "scoringImpact": "Meningkatkan presisi modifikasi nomina kompleks."
    },
    "goldenRules": [
      "Jangan pernah gunakan \"that\" tepat setelah tanda koma pada relative clause.",
      "Gunakan \"whose\" untuk kepemilikan orang maupun benda (a theory whose implications...)."
    ],
    "questions": [
      {
        "id": "q-m32-3",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "Select the sentence featuring a reduced relative clause (participial reduction):",
        "options": [
          "The chemicals synthesized in the laboratory exhibited remarkable thermal stability.",
          "The chemicals which were synthesized in the laboratory exhibited remarkable thermal stability.",
          "The chemicals that being synthesized in the laboratory exhibited remarkable thermal stability.",
          "The chemicals having synthesized in the laboratory exhibited remarkable thermal stability."
        ],
        "correctAnswer": "The chemicals synthesized in the laboratory exhibited remarkable thermal stability.",
        "explanation": "Klausa \"which were synthesized in the laboratory\" dapat direduksi dengan menghapus relative pronoun which dan be-verb were, menyisakan past participle phrase: The chemicals synthesized in the laboratory....",
        "ruleReference": "Modul 32: Reduced Relative Clauses (Participle Reduction)"
      },
      {
        "id": "q-m32-2",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "Identify the Non-Defining (Non-Restrictive) Relative Clause with flawless comma placement:",
        "options": [
          "The James Webb Space Telescope, which was launched in December 2021, has captured unprecedented cosmological imagery.",
          "The James Webb Space Telescope that was launched in December 2021 has captured unprecedented cosmological imagery.",
          "The James Webb Space Telescope, that was launched in December 2021, has captured unprecedented cosmological imagery.",
          "The James Webb Space Telescope which was launched in December 2021 has captured unprecedented cosmological imagery."
        ],
        "correctAnswer": "The James Webb Space Telescope, which was launched in December 2021, has captured unprecedented cosmological imagery.",
        "explanation": "Non-defining relative clause (memberikan informasi tambahan tentang benda yang sudah spesifik) wajib diapit oleh dua tanda koma dan menggunakan which (TIDAK BOLEH menggunakan that).",
        "ruleReference": "Modul 32: Non-Defining Relative Clauses and Punctuation"
      },
      {
        "id": "q-m32-1",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "The James Webb Space Telescope, _____ was launched in 2021, has revolutionized deep-space astrophysics.",
        "options": [
          "that",
          "which",
          "who",
          "whose"
        ],
        "correctAnswer": "which",
        "explanation": "Klausa ini adalah Non-Defining Relative Clause yang diapit koma, sehingga wajib menggunakan \"which\" (bukan \"that\").",
        "ruleReference": "Modul 32: Non-Defining Relative Clauses"
      },
      {
        "id": "q-m32-2b",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "The scientist _____ discovered the cure for the rare tropical disease received international recognition.",
        "options": [
          "which",
          "whom",
          "who",
          "whose"
        ],
        "correctAnswer": "who",
        "explanation": "\"Who\" digunakan sebagai relative pronoun untuk anteseden manusia dalam defining relative clause. Klausa ini tidak diberi koma karena bersifat defining, mengidentifikasi ilmuwan mana yang dimaksud.",
        "ruleReference": "Modul 32: Defining Relative Clause with Who"
      },
      {
        "id": "q-m32-3b",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "Choose the sentence where the relative pronoun can be OMITTED (Contact Clause):",
        "options": [
          "The professor who taught quantum mechanics is retiring next semester.",
          "The grant that was awarded to the laboratory exceeded expectations.",
          "The paper that the committee reviewed was groundbreaking.",
          "The researcher whose work inspired the study is from Indonesia."
        ],
        "correctAnswer": "The paper that the committee reviewed was groundbreaking.",
        "explanation": "Relative pronoun dapat dihilangkan hanya jika berfungsi sebagai OBJEK dalam klausa relatif. Dalam \"the paper [that] the committee reviewed\", \"that\" adalah objek dari \"reviewed\".",
        "ruleReference": "Modul 32: Relative Pronoun Omission - Contact Clause"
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
        ]
      },
      {
        "id": "ec-m32-1",
        "flawedSentence": "The clinical trial, that began last March, yielded remarkable therapeutic results.",
        "flawLocation": "that began",
        "correctedSentence": "The clinical trial, which began last March, yielded remarkable therapeutic results.",
        "linguisticExplanation": "Dilarang menggunakan relative pronoun \"that\" dalam klausa non-defining yang diapit tanda koma. Gunakan \"which\"."
      },
      {
        "id": "ec-m32-2",
        "flawedSentence": "The research paper, which the professor reviewed it thoroughly, was accepted for publication.",
        "flawLocation": "reviewed it",
        "correctedSentence": "The research paper, which the professor reviewed thoroughly, was accepted for publication.",
        "linguisticExplanation": "Setelah relative pronoun \"which\", tidak boleh ada pronoun duplikat (\"it\"). \"Which\" sudah berfungsi sebagai objek dari \"reviewed\", sehingga \"it\" harus dihilangkan."
      }
    ],
    "prerequisite": "Modul 39 (Conditionals Logic)"
  },
  {
    "id": "modul-33-noun-clauses-embedded-questions",
    "stageNumber": 5,
    "stageName": "Fase 5: Advanced & Academic Mastery (CEFR C1)",
    "categoryKey": "Complex Structures",
    "moduleNumber": 41,
    "title": "Noun Clauses & Embedded Questions",
    "subtitle": "Klausa yang bertindak sebagai nomina dan susunan kata pernyataan dalam pertanyaan terselip",
    "levelBadge": "Fase 5 (C1) · Modul 41",
    "estimatedMinutes": 25,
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
            "note": "Retorika argumentasi puncak (Band 9.0)."
          }
        ]
      }
    ],
    "examBridge": {
      "ieltsApplication": "Penggunaan noun clauses (It is evident that... / The study explores how...) memperkaya variasi klausa kompleks.",
      "toeflApplication": "TOEFL Structure paling sering menimbulkan kekeliruan peserta dengan embedded questions yang masih mempertahankan inversi tanya (why is the... ❌).",
      "scoringImpact": "Mencegah kesalahan susunan kata dasar dalam kalimat majemuk bertingkat."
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
          "The primary concern is that the preliminary sample may have been contaminated.",
          "That the preliminary sample was contaminated concerned the lead investigator.",
          "The investigator wondered whether the preliminary sample was contaminated.",
          "The investigator analyzed the sample that was contaminated."
        ],
        "correctAnswer": "The primary concern is that the preliminary sample may have been contaminated.",
        "explanation": "Klausa \"that the preliminary sample may have been contaminated\" terletak setelah linking verb is dan berfungsi menjelaskan identitas dari subjek \"The primary concern\", sehingga berkedudukan sebagai Subject Complement Noun Clause.",
        "ruleReference": "Modul 33: Noun Clause Syntactic Functions"
      },
      {
        "id": "q-m33-2",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "Choose the sentence with a grammatically correct embedded question in formal inquiry:",
        "options": [
          "Could you please clarify what the total projected expenditure will be?",
          "Could you please clarify what will the total projected expenditure be?",
          "Could you please clarify what is the total projected expenditure?",
          "Could you please clarify how much will be the total projected expenditure?"
        ],
        "correctAnswer": "Could you please clarify what the total projected expenditure will be?",
        "explanation": "Dalam Embedded Question (pertanyaan terselubung setelah frasa pembuka), susunan kata kembali ke format kalimat deklaratif: Question Word + Subject + Verb (what the expenditure will be ✔️, BUKAN format tanya what will the expenditure be ❌).",
        "ruleReference": "Modul 33: Embedded Question Word Order"
      },
      {
        "id": "q-m33-1",
        "category": "Complex Structures",
        "difficulty": "Dasar",
        "question": "The committee inquired _____ the clinical trial had been completed ahead of schedule.",
        "options": [
          "why did",
          "why",
          "how did",
          "that why"
        ],
        "correctAnswer": "why",
        "explanation": "Setelah kata tanya \"why\", kalimat terselip mempertahankan urutan normal (Subjek: \"the clinical trial\" + Verb: \"had been completed\") tanpa operator \"did\".",
        "ruleReference": "Modul 33: Embedded Question Word Order"
      },
      {
        "id": "q-m33-2b",
        "category": "Complex Structures",
        "difficulty": "Menengah",
        "question": "The lead researcher explained _____ the new laboratory protocols had significantly improved data accuracy.",
        "options": [
          "that",
          "what",
          "which",
          "whether"
        ],
        "correctAnswer": "that",
        "explanation": "\"That\" adalah complementizer yang memperkenalkan Noun Clause sebagai Direct Object dari \"explained\". Noun Clause \"that the new protocols had significantly improved data accuracy\" menyatakan isi dari penjelasan.",
        "ruleReference": "Modul 33: Noun Clause with That-Complementizer"
      },
      {
        "id": "q-m33-3b",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "Convert to Embedded Question: \"Where did the expedition team discover the fossil remains?\", The archaeologist reported _____.",
        "options": [
          "The archaeologist reported where did the expedition team discover the fossil remains.",
          "The archaeologist reported where the expedition team discovered the fossil remains.",
          "The archaeologist reported that where the expedition team had discovered the fossil.",
          "The archaeologist reported where had the expedition team discovered the fossil."
        ],
        "correctAnswer": "The archaeologist reported where the expedition team discovered the fossil remains.",
        "explanation": "Dalam Embedded Question, urutan kata berubah dari Question Word Order (did Subject Verb) menjadi Statement Word Order (Subject Verb). \"Where did they discover\" menjadi \"where they discovered\".",
        "ruleReference": "Modul 33: Embedded Question Word Order Inversion"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m33-2",
        "flawedSentence": "The survey asks how do respondents evaluate public transportation efficiency.",
        "flawLocation": "how do respondents evaluate",
        "correctedSentence": "The survey asks how respondents evaluate public transportation efficiency.",
        "linguisticExplanation": "Dalam Noun Clause / Embedded Question, hapus auxiliary do-support (do) dan susun kalimat dengan urutan afirmatif: Question Word + Subject + Verb (how respondents evaluate).",
        "acceptedVariations": []
      },
      {
        "id": "ec-m33-1",
        "flawedSentence": "The investigators could not determine what caused the sudden power failure in the lab.",
        "flawLocation": "what did cause",
        "correctedSentence": "The investigators could not determine what caused the sudden power failure in the lab.",
        "linguisticExplanation": "Dalam embedded question subjek, tidak boleh menyisipkan operator \"did cause\". Gunakan \"what caused\"."
      },
      {
        "id": "ec-m33-2",
        "flawedSentence": "The professor asked where did the students submit their final assignment.",
        "flawLocation": "where did the students submit",
        "correctedSentence": "The professor asked where the students had submitted their final assignment.",
        "linguisticExplanation": "Dalam Embedded Question, urutan kata berubah ke Statement Word Order (Subject Verb). Selain itu, Reported Speech membutuhkan backshift: \"did submit\" menjadi \"had submitted\"."
      }
    ],
    "prerequisite": "Modul 40 (Relative Clauses)"
  },
  {
    "id": "modul-c1-causatives-clefts",
    "stageNumber": 5,
    "stageName": "Fase 5: Advanced & Academic Mastery (CEFR C1)",
    "categoryKey": "Exam Readiness",
    "moduleNumber": 42,
    "title": "Causatives, Cleft Sentences & Academic Hedging (C1 Precision)",
    "subtitle": "Menguasai struktur kausatif (have/get something done), kalimat penekanan (It is... that / What... is), dan bahasa kehati-hatian ilmiah",
    "levelBadge": "Fase 5 (C1) · Modul 42",
    "estimatedMinutes": 25,
    "prerequisite": "Modul 41 (Noun Clauses & Embedded Questions)",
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
        "explanation": "Salah satu ciri tulisan B1-B2 adalah klaim mutlak yang mudah dipatahkan ('Technology always harms children', 'This proves that...'). Penulisan akademik C1 dan IELTS Band 8+ selalu mengukur kekuatan klaim sesuai bukti menggunakan perangkat hedging.",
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
      "ieltsApplication": "Kombinasi Cleft Sentences dan Hedging secara langsung memenuhi deskriptor IELTS Writing Band 8.0 ('uses a wide range of structures flexibly' dan 'presents a well-developed, nuanced position').",
      "toeflApplication": "Causatives ('have + V3' vs 'get + to-V1') adalah soal langganan TOEFL Structure, sementara Hedging sangat krusial pada TOEFL Academic Discussion.",
      "scoringImpact": "Meningkatkan kedewasaan retorika dan akurasi sintaksis dari kisaran B2 menuju C1/Band 8.0+."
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
          "calibrate",
          "to calibrate",
          "calibrating"
        ],
        "correctAnswer": "calibrated",
        "explanation": "Pola Causative pasif ('have + benda + V3') menuntut Past Participle 'calibrated' karena instrumen tersebut dikalibrasi oleh teknisi.",
        "ruleReference": "Modul 42: Causative Pasif (Have + Thing + V3)"
      },
      {
        "id": "q-mc1c-2",
        "category": "Exam Readiness",
        "difficulty": "Menengah",
        "question": "After several negotiations, the startup finally got two veteran engineers ______ the architecture.",
        "options": [
          "to review",
          "review",
          "reviewed",
          "reviewing"
        ],
        "correctAnswer": "to review",
        "explanation": "Pola Causative aktif dengan 'get + pelaku (two veteran engineers)' selalu menggunakan To-Infinitive ('to review').",
        "ruleReference": "Modul 42: Causative Aktif (Get + Agent + To-V1)"
      },
      {
        "id": "q-mc1c-3",
        "category": "Exam Readiness",
        "difficulty": "Menengah",
        "question": "It is consistent daily feedback, rather than occasional cramming, ______ produces lasting fluency.",
        "options": [
          "that",
          "what",
          "which is",
          "whom"
        ],
        "correctAnswer": "that",
        "explanation": "Struktur baku It-Cleft memakai penghubung 'that' (atau 'who' untuk orang), bukan 'what'.",
        "ruleReference": "Modul 42: It-Cleft Sentences"
      },
      {
        "id": "q-mc1c-4",
        "category": "Exam Readiness",
        "difficulty": "Lanjutan",
        "question": "______ most urban planners overlook is the last-mile accessibility of commuter stations.",
        "options": [
          "What",
          "That",
          "It is",
          "Which"
        ],
        "correctAnswer": "What",
        "explanation": "Wh-Cleft diawali 'What + Subject + Verb + is + fokus' untuk menyorot gagasan utama di akhir kalimat.",
        "ruleReference": "Modul 42: Wh-Cleft Sentences"
      },
      {
        "id": "q-mc1c-5",
        "category": "Exam Readiness",
        "difficulty": "Lanjutan",
        "question": "Manakah kalimat berikut yang paling tepat menerapkan Academic Hedging untuk esai IELTS Writing Task 2?",
        "options": [
          "Expanding green corridors tends to mitigate urban heat islands over time.",
          "Expanding green corridors always eliminates heat in every city.",
          "Expanding green corridors maybe possibly might somewhat help.",
          "Expanding green corridors proves 100% that climate change stops."
        ],
        "correctAnswer": "Expanding green corridors tends to mitigate urban heat islands over time.",
        "explanation": "Menggunakan satu perangkat hedging yang tepat ('tends to mitigate... over time') menghasilkan klaim ilmiah yang terukur dan meyakinkan.",
        "ruleReference": "Modul 42: Academic Hedging"
      },
      {
        "id": "q-mc1c-6",
        "category": "Exam Readiness",
        "difficulty": "Lanjutan",
        "question": "The new regulation made logistics companies ______ their packaging emissions annually.",
        "options": [
          "disclose",
          "to disclose",
          "disclosed",
          "disclosing"
        ],
        "correctAnswer": "disclose",
        "explanation": "Causative aktif 'make + agent' selalu diikuti Bare Infinitive (V1 murni: 'disclose'), tanpa 'to'.",
        "ruleReference": "Modul 42: Causative Make + Agent + V1"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "ec-mc1c-1",
        "flawedSentence": "It is poor time management what prevents many capable candidates from finishing Task 2.",
        "flawLocation": "what",
        "correctedSentence": "It is poor time management that prevents many capable candidates from finishing Task 2.",
        "linguisticExplanation": "It-Cleft wajib menggunakan 'that' (bukan 'what') untuk menghubungkan unsur fokus dengan sisa klausa."
      },
      {
        "id": "ec-mc1c-2",
        "flawedSentence": "The dean had the committee to revise the scholarship rubric before Friday.",
        "flawLocation": "to revise",
        "correctedSentence": "The dean had the committee revise the scholarship rubric before Friday.",
        "linguisticExplanation": "Causative aktif 'have + pelaku' menggunakan V1 murni ('revise'), bukan To-Infinitive (kecuali jika memakai 'got')."
      }
    ]
  },
  {
    "id": "modul-34-subjunctive-and-inversion",
    "stageNumber": 5,
    "stageName": "Fase 5: Advanced & Academic Mastery (CEFR C1)",
    "categoryKey": "Complex Structures",
    "moduleNumber": 43,
    "title": "Subjunctive Mood & Inversion for Emphasis",
    "subtitle": "Modus mandat formal dan pembalikan subjek-predikat untuk penekanan retorika tingkat tinggi",
    "levelBadge": "Fase 5 (C1) · Modul 43",
    "estimatedMinutes": 30,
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
      "ieltsApplication": "Satu kalimat inversi negatif yang tepat di paragraf pendahuluan atau konklusi IELTS Writing Task 2 langsung menandai status Band 8.5–9.0.",
      "toeflApplication": "TOEFL Structure menguji Subjunctive Bare Infinitive setelah insist that / demand that.",
      "scoringImpact": "Membuktikan penguasaan retorika tingkat ahli (Mastery Level)."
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
          "Not until the peer review was finalized did the editorial board approve the publication.",
          "Not until the peer review was finalized the editorial board approved the publication.",
          "Not until did the peer review finalize the editorial board approved the publication.",
          "Not until the peer review was finalized had the editorial board approve publication."
        ],
        "correctAnswer": "Not until the peer review was finalized did the editorial board approve the publication.",
        "explanation": "Pada struktur \"Not until [time clause], [main clause]\", inversi (Auxiliary + Subject + Main Verb) terjadi pada Main Clause (did the editorial board approve), bukan pada anak kalimat not until.",
        "ruleReference": "Modul 34: Negative Inversion with \"Not Until\""
      },
      {
        "id": "q-m34-1",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "The ethics oversight board recommended that the laboratory director _____ the experiment immediately.",
        "options": [
          "suspends",
          "suspend",
          "suspended",
          "must suspend"
        ],
        "correctAnswer": "suspend",
        "explanation": "Mandative Subjunctive setelah \"recommended that\" mewajibkan kata kerja dasar Bare Infinitive \"suspend\" (tanpa akhiran -s).",
        "ruleReference": "Modul 34: Mandative Subjunctive"
      },
      {
        "id": "q-m34-2",
        "category": "Complex Structures",
        "difficulty": "Lanjutan",
        "question": "Rarely _____ such extreme meteorological anomalies recorded in the temperate zone.",
        "options": [
          "have",
          "have been",
          "are",
          "has been"
        ],
        "correctAnswer": "have",
        "explanation": "Inversi negatif: \"Rarely\" + Auxiliary \"have\" + Subjek jamak (\"such extreme meteorological anomalies\") + V3 \"been recorded\" -> \"Rarely have such anomalies been recorded\".",
        "ruleReference": "Modul 34: Negative Inversion"
      },
      {
        "id": "q-m34-3b",
        "category": "Exam Readiness",
        "difficulty": "Lanjutan",
        "question": "Select the INVERTED sentence that correctly emphasizes negation for formal academic effect:",
        "options": [
          "The committee never had seen such compelling evidence before.",
          "Never had the committee seen such compelling evidence before.",
          "Never the committee had seen such compelling evidence before.",
          "The committee had never seen such compelling evidence before."
        ],
        "correctAnswer": "Never had the committee seen such compelling evidence before.",
        "explanation": "Fronting adverbia negatif \"Never\" ke posisi awal kalimat memicu Subject-Auxiliary Inversion: \"Never + had + Subject + Past Participle\". Ini adalah Negative Inversion untuk penekanan retorika formal.",
        "ruleReference": "Modul 34: Negative Adverb Fronting - Subject-Auxiliary Inversion"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m34-2",
        "flawedSentence": "The dean demanded that the dishonest student is expelled immediately.",
        "flawLocation": "is expelled",
        "correctedSentence": "The dean demanded that the dishonest student be expelled immediately.",
        "linguisticExplanation": "Present Mandative Subjunctive setelah verba tuntutan (demand, require, insist that) mewajibkan penggunaan Bare Infinitive (be) untuk semua subjek tanpa memedulikan subjek tunggal/jamak.",
        "acceptedVariations": []
      },
      {
        "id": "ec-m34-1",
        "flawedSentence": "The dean insisted that the professor publishes the complete dataset.",
        "flawLocation": "publishes",
        "correctedSentence": "The dean insisted that the professor publish the complete dataset.",
        "linguisticExplanation": "Setelah \"insisted that\", kata kerja harus berbentuk Subjunctive Bare Infinitive \"publish\" tanpa akhiran -s."
      },
      {
        "id": "ec-m34-2",
        "flawedSentence": "It is essential that every researcher submits an original contribution to the field of knowledge.",
        "flawLocation": "submits",
        "correctedSentence": "It is essential that every researcher submit an original contribution to the field of knowledge.",
        "linguisticExplanation": "Setelah ekspresi keharusan formal \"It is essential that...\", verb dalam that-clause harus berbentuk Present Subjunctive (Base Form tanpa -s/-es): \"every researcher submit\"."
      }
    ],
    "prerequisite": "Modul 42 (Causatives, Cleft Sentences & Academic Hedging (C1 Precision))"
  },
  {
    "id": "modul-35-participle-clauses-register-mastery",
    "stageNumber": 5,
    "stageName": "Fase 5: Advanced & Academic Mastery (CEFR C1)",
    "categoryKey": "Exam Readiness",
    "moduleNumber": 44,
    "title": "Participle Clauses, Absolute Structures & Academic Register Mastery (IELTS 8.5+ & TOEFL 110+)",
    "subtitle": "Reduksi klausa tingkat tinggi, eliminasi dangling modifiers, dan pemadatan sintaksis puncak",
    "levelBadge": "Fase 5 (C1) · Modul 44",
    "estimatedMinutes": 30,
    "mentalModelIntro": "Bayangkan konduktor orkestra simfoni kelas dunia yang memimpin puluhan instrumen berbeda, gesekan biola, tiupan flute, dan dentum simbal, berpadu harmonis tanpa ada satu nada pun yang sumbang. Modul penutup ini adalah panggung simfoni sintaksis tempat seluruh instrumen tata bahasa tingkat lanjut disatukan menjadi mahakarya prosa ilmiah yang utuh.\n\nDi modul puncak ini, kamu akan menguasai Absolute Structures yang memiliki subjek partisipel mandiri bebas dari Dangling Modifier, memadatkan klausa latar belakang lewat Participle Reduction, serta mengoperasikan Matriks Epistemic Stance & Hedging untuk menyajikan klaim riset berstandar IELTS Band 8.5–9.0 dan TOEFL 110+.",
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
        "title": "Kriteria Mahakarya: Sintesis Sintaksis untuk IELTS 9.0 & TOEFL 120",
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
      "ieltsApplication": "Penggunaan Participle Clauses dan Absolute Structures yang presisi adalah mahkota dari pencapaian IELTS Band 9.0 Grammatical Range & Accuracy.",
      "toeflApplication": "Section Writing TOEFL iBT Integrated & Academic Discussion memberikan skor 5/5 penuh pada esai yang menunjukkan kepadatan sintaksis participle tingkat lanjut.",
      "scoringImpact": "Mencapai batas tertinggi skor kelulusan bahasa Inggris internasional."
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
          "Because cities proliferated rapidly, local wetland ecosystems degraded significantly.",
          "Cities grew very fast, so wetlands in the local area were damaged a lot.",
          "The way cities were developing fast was the reason why wetlands got degraded."
        ],
        "correctAnswer": "The rapid proliferation of urban development caused significant degradation of local wetland ecosystems.",
        "explanation": "Nominalisasi (proliferation dari proliferate, degradation dari degrade) memadatkan klausa verba menjadi frasa nomina yang berbobot (high lexical density), yang merupakan ciri khas penulisan ilmiah Band 8.5+ IELTS dan jurnal internasional.",
        "ruleReference": "Modul 35: Academic Nominalization and Lexical Density"
      },
      {
        "id": "q-m35-1",
        "category": "Exam Readiness",
        "difficulty": "Lanjutan",
        "question": "_____ all empirical verification protocols, the consortium published their findings in Nature.",
        "options": [
          "Having completed",
          "Completed",
          "Completing having",
          "On completing of"
        ],
        "correctAnswer": "Having completed",
        "explanation": "Perfect Participle \"Having completed\" menyatakan aksi penyelesaian seluruh protokol mendahului tindakan publikasi hasil.",
        "ruleReference": "Modul 35: Perfect Participle Clauses"
      },
      {
        "id": "q-m35-2",
        "category": "Exam Readiness",
        "difficulty": "Lanjutan",
        "question": "Which of the following sentences is free from a dangling modifier error?",
        "options": [
          "Examining the telescope data, a new nebula was discovered by the astronomer.",
          "Examining the telescope data, the astronomer discovered a new nebula.",
          "Examining the telescope data, a discovery was made of a new nebula.",
          "Having examined the telescope data, the nebula appeared clearly."
        ],
        "correctAnswer": "Examining the telescope data, the astronomer discovered a new nebula.",
        "explanation": "Subjek induk kalimat \"the astronomer\" adalah pihak yang secara logis melakukan aksi \"Examining the telescope data\".",
        "ruleReference": "Modul 35: Dangling Modifier Resolution"
      },
      {
        "id": "q-m35-3b",
        "category": "Exam Readiness",
        "difficulty": "Lanjutan",
        "question": "Identify the sentence with a DANGLING MODIFIER error:",
        "options": [
          "Having analyzed all the data, the researchers submitted their final report.",
          "Having analyzed all the data, the conclusion was submitted by the researchers.",
          "After analyzing all the data, the researchers submitted their final report.",
          "After the researchers analyzed the data, they submitted their final report."
        ],
        "correctAnswer": "Having analyzed all the data, the conclusion was submitted by the researchers.",
        "explanation": "Dangling Modifier terjadi saat participial phrase \"Having analyzed all the data\" tidak merujuk ke subjek kalimat. Subjek \"the conclusion\" tidak menganalisis data. Yang benar: participial phrase harus merujuk ke \"the researchers\".",
        "ruleReference": "Modul 35: Dangling Modifier Detection and Correction"
      }
    ],
    "errorCorrectionTasks": [
      {
        "id": "err-m35-2",
        "flawedSentence": "Having finished the quantitative analysis, the computer was turned off.",
        "flawLocation": "Having finished the quantitative analysis, the computer",
        "correctedSentence": "Having finished the quantitative analysis, the researcher turned off the computer.",
        "linguisticExplanation": "Komputer tidak bisa melakukan analisis kuantitatif secara mandiri (Dangling Participle). Subjek sejati (\"the researcher\") harus diletakkan tepat setelah frasa partisipial.",
        "acceptedVariations": []
      },
      {
        "id": "ec-m35-1",
        "flawedSentence": "Upon entering the cryogenic facility, the alarm was triggered by the technician.",
        "flawLocation": "the alarm was triggered by the technician",
        "correctedSentence": "Upon entering the cryogenic facility, the technician triggered the alarm.",
        "linguisticExplanation": "Frasa pembuka \"Upon entering...\" menuntut subjek yang melakukan aksi masuk (\"the technician\"), bukan \"the alarm\" (Dangling modifier)."
      },
      {
        "id": "ec-m35-2",
        "flawedSentence": "Written in haste, there were several errors found in the submitted research proposal.",
        "flawLocation": "Written in haste, there were several errors",
        "correctedSentence": "Written in haste, the submitted research proposal contained several errors.",
        "linguisticExplanation": "Dangling Modifier: \"Written in haste\" harus merujuk ke subjek kalimat utama. \"There were several errors\" (Expletive Subject) tidak bisa menjadi agen. Subjek yang logis adalah \"the submitted research proposal\"."
      }
    ],
    "prerequisite": "Modul 43 (Subjunctive Mood & Inversion for Emphasis)"
  }
];
