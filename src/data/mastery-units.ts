import type { ExerciseCardTone } from "./structured-exercises-meta";

export type MasteryStageId =
  | "stage-0"
  | "stage-1"
  | "stage-2"
  | "stage-3"
  | "stage-4"
  | "stage-5";

export interface MasteryStageMeta {
  id: MasteryStageId;
  order: number;
  title: string;
  subtitle: string;
  cefrRange: string;
  cambridgeHoursLabel: string;
  gateBatteryId: string;
  alignedBatteryIds: string[];
  tone: ExerciseCardTone;
  unitStart: number;
  unitEnd: number;
}

export interface MasteryLexicalChunk {
  id: string;
  chunk: string;
  meaningId: string;
  example: string;
  band: "NGSL-1K" | "NGSL-2K" | "NGSL-3K" | "NAWL" | "EXAM";
}

export interface MasteryUnit {
  id: string;
  unitNumber: number;
  stageId: MasteryStageId;
  cefr: "Pra-A1" | "A1" | "A2" | "B1" | "B2" | "C1";
  title: string;
  canDo: string;
  estimatedMinutes: number;
  gradedInputId: string;
  formFocus: {
    formula: string;
    l1Contrast: string;
    forbiddenTrap: string;
    examples: [string, string];
  };
  lexicalChunks: MasteryLexicalChunk[];
  exerciseTopicId: string;
  referenceModuleId: string;
  referenceTrackSlug?: string;
  referenceLessonSlug?: string;
  outputTask: {
    mode: "writing" | "speaking" | "phonetics" | "listening";
    prompt: string;
    ctaLabel: string;
  };
}

export const MASTERY_STAGES: MasteryStageMeta[] = [
  {
    id: "stage-0",
    order: 0,
    title: "Tahap 0: Fondasi Dasar (Pra-A1 ke A1)",
    subtitle: "Pelafalan bunyi inti, perkenalan, pemisahan kalimat nominal dan verbal, There is/are, serta Present Simple.",
    cefrRange: "Pra-A1 ke A1",
    cambridgeHoursLabel: "Ref. CEFR A1 (~90 jam paparan)",
    gateBatteryId: "assess-foundation-a1-a2",
    alignedBatteryIds: ["assess-foundation-a1-a2"],
    tone: "c-rose",
    unitStart: 1,
    unitEnd: 6,
  },
  {
    id: "stage-1",
    order: 1,
    title: "Tahap 1: Komunikasi Harian & Tiga Kala Inti",
    subtitle: "Kalimat tanya 5W1H, Present Continuous, Past Simple dan kata kerja tak beraturan, Going to/Will, serta nomina dan artikel.",
    cefrRange: "A1 ke A2",
    cambridgeHoursLabel: "Ref. CEFR A2 (~190 jam paparan)",
    gateBatteryId: "assess-foundation-a1-a2",
    alignedBatteryIds: ["assess-foundation-a1-a2"],
    tone: "c-dune",
    unitStart: 7,
    unitEnd: 14,
  },
  {
    id: "stage-2",
    order: 2,
    title: "Tahap 2: Pengalaman, Modal & Struktur Mandiri",
    subtitle: "Present Perfect, Past Continuous, kata kerja modal, perbandingan, Gerund vs To-Infinitive, dan lima pola kalimat dasar.",
    cefrRange: "A2 ke B1",
    cambridgeHoursLabel: "Ref. CEFR B1 (~375 jam paparan)",
    gateBatteryId: "assess-concordance-b1",
    alignedBatteryIds: ["assess-concordance-b1"],
    tone: "c-mauve",
    unitStart: 15,
    unitEnd: 22,
  },
  {
    id: "stage-3",
    order: 3,
    title: "Tahap 3: Akurasi Sintaksis & Paragraf Akademik",
    subtitle: "Penghindaran fragment dan comma splice, Subject-Verb Agreement lanjutan, preposisi tetap, kalimat pasif, dan paragraf PEEL.",
    cefrRange: "B1 ke B2",
    cambridgeHoursLabel: "Ref. CEFR B2 (~550 jam paparan)",
    gateBatteryId: "assess-tenses-b2",
    alignedBatteryIds: ["assess-tenses-b2"],
    tone: "c-graphite",
    unitStart: 23,
    unitEnd: 30,
  },
  {
    id: "stage-4",
    order: 4,
    title: "Tahap 4: Struktur Kompleks & Kosakata Akademik",
    subtitle: "Relative dan Noun Clauses, Conditionals, Participle Reduction, Subjunctive, Inversi, serta kolokasi Academic Word List.",
    cefrRange: "B2 ke C1",
    cambridgeHoursLabel: "Ref. CEFR C1 (~750 jam paparan)",
    gateBatteryId: "assess-advanced-c1",
    alignedBatteryIds: ["assess-advanced-c1"],
    tone: "c-crimson",
    unitStart: 31,
    unitEnd: 38,
  },
  {
    id: "stage-5",
    order: 5,
    title: "Tahap 5: Spesialisasi IELTS, TOEFL iBT 2026 & ITP",
    subtitle: "Strategi empat keterampilan IELTS Academic, format adaptif TOEFL iBT 2026 (Band 1-6), dan TOEFL ITP Structure (SWE).",
    cefrRange: "B2+ ke C1+",
    cambridgeHoursLabel: "Ref. CEFR C1+ (750+ jam paparan)",
    gateBatteryId: "assess-ielts-gra-lexis",
    alignedBatteryIds: ["assess-toefl-swe", "assess-ielts-gra-lexis"],
    tone: "c-dune",
    unitStart: 39,
    unitEnd: 46,
  },
];

type RawUnitTuple = [
  number,
  MasteryStageId,
  MasteryUnit["cefr"],
  string, // title
  string, // canDo
  string, // gradedInputId
  string, // formula
  string, // l1Contrast
  string, // forbiddenTrap
  [string, string], // examples
  Array<[string, string, string, MasteryLexicalChunk["band"]]>, // chunks
  string, // exerciseTopicId
  string, // referenceModuleId
  MasteryUnit["outputTask"]["mode"],
  string, // output prompt
  string, // output cta
  string?, // trackSlug
  string?, // lessonSlug
];

const RAW_MASTERY_UNITS: RawUnitTuple[] = [
  // STAGE 0 (Units 1-6)
  [
    1, "stage-0", "Pra-A1",
    "Bunyi Kunci & Prioritas Pelafalan Indonesia",
    "Membedakan bunyi vokal panjang-pendek (ship vs sheep) dan konsonan /f/-/v/, /θ/-/ð/ agar langsung dipahami lawan bicara.",
    "gi-01",
    "Vokal tegang /iː/ vs rileks /ɪ/; konsonan letup /p, t, k/ punya hembusan udara (aspiration) di awal kata.",
    "Bahasa Indonesia tidak membedakan panjang vokal dan sering mengganti /f/ atau /v/ dengan /p/ serta /θ/ dengan /t/.",
    "Hindari menyamakan pelafalan 'live' (/lɪv/) dengan 'leave' (/liːv/) atau 'think' (/θɪŋk/) dengan 'tink'.",
    ["Please leave the key on the desk.", "I think this sheep is very fast."],
    [
      ["nice to meet you", "senang bertemu denganmu", "Hello, I am Raka. Nice to meet you.", "NGSL-1K"],
      ["excuse me", "permisi / maaf mengganggu", "Excuse me, could you repeat that slowly?", "NGSL-1K"],
      ["how do you spell", "bagaimana mengeja...", "How do you spell your last name?", "NGSL-1K"],
      ["could you repeat that", "bisakah Anda mengulangnya", "Sorry, could you repeat that word?", "NGSL-1K"],
    ],
    "ex-zero-pronouns-tobe", "modul-01-subject-pronouns",
    "phonetics", "Latih 5 pasangan minimal Indonesia (/iː/ vs /ɪ/ dan /θ/ vs /t/) di Studio Fonetik.", "Buka Lab Fonetik",
    "pronunciation-speaking", "indonesian-critical-phonemes-minimal-pairs",
  ],
  [
    2, "stage-0", "Pra-A1",
    "Angka, Waktu, Tanggal & Hukum Adjective + Noun",
    "Menyebutkan jam, harga, jadwal harian, dan mendeskripsikan benda dengan urutan sifat yang benar.",
    "gi-01",
    "Urutan benda Inggris (Hukum MD): Determiner + Adjective + Noun (a red bag, two new phones).",
    "Bahasa Indonesia menaruh sifat di belakang ('tas merah'), sedangkan Inggris wajib di depan ('red bag').",
    "Hindari menulis 'car black' atau 'student smart' karena menyalahi urutan frasa benda Inggris.",
    ["My meeting starts at nine thirty.", "She bought a small blue notebook."],
    [
      ["on time", "tepat waktu", "The morning bus always arrives on time.", "NGSL-1K"],
      ["in the morning", "di pagi hari", "I drink warm water in the morning.", "NGSL-1K"],
      ["every day", "setiap hari", "We study English for twenty minutes every day.", "NGSL-1K"],
      ["right now", "sekarang juga", "I am ready to begin right now.", "NGSL-1K"],
    ],
    "ex-zero-5w1h-word-order", "modul-00b-numbers-colors-time",
    "writing", "Tulis 4 kalimat tentang jadwal harian dan 3 benda di mejamu dengan urutan Adj + Noun.", "Tulis di Writing Pad",
    "pronunciation-speaking", "spelling-numbers-dictation-survival",
  ],
  [
    3, "stage-0", "A1",
    "Perkenalan Diri, Sapaan & Subject Pronouns",
    "Memperkenalkan nama, asal, pekerjaan, dan menggunakan 7 subjek inti (I, You, We, They, He, She, It) secara tepat.",
    "gi-02",
    "Subject Pronoun (I, You, We, They, He, She, It) menempati posisi pelaku sebelum kata kerja.",
    "Bahasa Indonesia sering menghilangkan subjek ('Dari Bandung'), sedangkan kalimat Inggris wajib punya subjek eksplisit.",
    "Hindari memakai Object Pronoun 'Me' di awal kalimat ('Me am a student' -> salah; wajib 'I am a student').",
    ["I am from Surabaya and I work in finance.", "She is an engineer at a local clinic."],
    [
      ["come from", "berasal dari", "My parents come from Yogyakarta.", "NGSL-1K"],
      ["work as a", "bekerja sebagai...", "He works as a software tester.", "NGSL-1K"],
      ["how is it going", "apa kabar (natural)", "Hi Dina, how is it going today?", "NGSL-1K"],
      ["see you tomorrow", "sampai jumpa besok", "Thanks for your help. See you tomorrow!", "NGSL-1K"],
    ],
    "ex-zero-pronouns-tobe", "modul-00c-greetings-social-expressions",
    "speaking", "Rekam perkenalan diri 30 detik berisi nama, kota asal, pekerjaan, dan target belajarmu.", "Latih di Speaking Studio",
    "pronunciation-speaking", "spoken-pragmatics-repair-and-circumlocution",
  ],
  [
    4, "stage-0", "A1",
    "To Be (Am/Is/Are) vs Kalimat Verbal",
    "Memisahkan kalimat nominal (profesi, sifat, lokasi) dari kalimat aksi agar tidak lagi salah menyelipkan 'is' di depan V1.",
    "gi-02",
    "Nominal: Subject + am/is/are + Adjective/Noun/Adverb (ANA). Verbal: Subject + Verb 1 (tanpa To Be).",
    "Kalimat Indonesia 'Saya setuju' atau 'Dia pintar' tidak memakai kopula, sehingga pemula sering lupa 'is' atau justru menulis 'I am agree'.",
    "Hindari menaruh am/is/are langsung di depan kata kerja dasar V1 ('She is work' -> salah).",
    ["The office is quiet this morning.", "I agree with your suggestion."],
    [
      ["be ready for", "siap untuk", "We are ready for the morning class.", "NGSL-1K"],
      ["be interested in", "tertarik pada", "She is interested in public health.", "NGSL-1K"],
      ["be late for", "terlambat untuk", "He is never late for work.", "NGSL-1K"],
      ["feel tired", "merasa lelah", "I feel tired after a long trip.", "NGSL-1K"],
    ],
    "ex-zero-pronouns-tobe", "modul-02-to-be-foundations",
    "writing", "Tulis 3 kalimat nominal (To Be + ANA) dan 3 kalimat verbal (V1 tanpa To Be) tentang dirimu.", "Praktik di Writing Pad",
    "vocabulary-mastery", "collocations-academic",
  ],
  [
    5, "stage-0", "A1",
    "There is / There are, Demonstratives & Possessive 's",
    "Menyebutkan keberadaan benda/tempat di sekitar dan menyatakan kepemilikan dengan apostrof 's serta my/your/their.",
    "gi-03",
    "Tunggal/Uncountable: There is + a/an/Noun. Jamak: There are + Plural Noun. Kepemilikan orang: Owner's + Noun.",
    "Pemula Indonesia sering menerjemahkan 'Ada banyak buku' menjadi 'Have many books' alih-alih 'There are many books'.",
    "Hindari memakai 'Have' untuk menyatakan keberadaan ('In my city have a park' -> wajib 'There is a park in my city').",
    ["There are three cafes near my apartment.", "Nadia's laptop is on the wooden table."],
    [
      ["there is a", "ada sebuah...", "There is a pharmacy across the street.", "NGSL-1K"],
      ["there are several", "ada beberapa...", "There are several quiet rooms upstairs.", "NGSL-1K"],
      ["next to", "di sebelah", "The library is next to the student center.", "NGSL-1K"],
      ["a lot of", "banyak (bisa/tak bisa dihitung)", "There is a lot of fresh air here.", "NGSL-1K"],
    ],
    "ex-pos-pronoun-cases", "modul-01c-dummy-it-there",
    "speaking", "Deskripsikan kamarmu atau ruang kerjamu selama 45 detik memakai minimal 4 kalimat There is/are.", "Latih di Speaking Studio",
  ],
  [
    6, "stage-0", "A1",
    "Present Simple Rutin, Akhiran -s/-es & Do/Does",
    "Menceritakan kebiasaan harian, jadwal tetap, dan fakta umum dengan kesesuaian -s/-es untuk subjek tunggal.",
    "gi-03",
    "I/You/We/They + V1 | He/She/It + V1-s/es. Negatif: don't / doesn't + V1 murni.",
    "Kata kerja bahasa Indonesia tidak berubah bentuk menurut subjek, sehingga akhiran -s pada He/She/It sangat sering terlupa.",
    "Hindari menyisakan akhiran -s setelah 'doesn't' ('He doesn't likes coffee' -> wajib 'He doesn't like coffee').",
    ["My sister teaches biology at a high school.", "He doesn't drink coffee after five."],
    [
      ["wake up early", "bangun pagi-pagi", "I usually wake up early on weekdays.", "NGSL-1K"],
      ["take the train", "naik kereta", "She takes the train to Jakarta every Monday.", "NGSL-1K"],
      ["spend time with", "menghabiskan waktu bersama", "We spend time with family on Sundays.", "NGSL-1K"],
      ["go to bed", "pergi tidur", "He goes to bed before eleven.", "NGSL-1K"],
    ],
    "ex-zero-aux-do-have", "modul-05-subject-verb-agreement-fundamental",
    "writing", "Tulis paragraf pendek (60 kata) tentang rutinitas harimu dan rutinitas satu anggota keluargamu.", "Tulis di Writing Pad",
  ],

  // STAGE 1 (Units 7-14)
  [
    7, "stage-1", "A1",
    "Pertanyaan 5W1H & Kalimat Tanya Do/Does/Is/Are",
    "Mengajukan pertanyaan informasi dan Yes/No dengan urutan Auxiliary + Subjek + Kata Kerja yang natural.",
    "gi-04",
    "Verbal: WH-word + do/does + Subject + V1? Nominal: WH-word + am/is/are + Subject?",
    "Penutur Indonesia sering menerjemahkan lurus 'Di mana kamu tinggal?' menjadi 'Where you live?' tanpa operator 'do'.",
    "Hindari menghilangkan auxiliary do/does pada pertanyaan langsung kata kerja aktif ('What you want?' -> salah).",
    ["Where do you usually study in the evening?", "Why is the train delayed today?"],
    [
      ["how long does it take", "berapa lama waktu yang dibutuhkan", "How long does it take to reach the airport?", "NGSL-1K"],
      ["what time does", "jam berapa...", "What time does the clinic open?", "NGSL-1K"],
      ["where can I find", "di mana saya bisa menemukan", "Where can I find the registration desk?", "NGSL-1K"],
      ["how much does it cost", "berapa harganya", "How much does a monthly pass cost?", "NGSL-1K"],
    ],
    "ex-zero-5w1h-word-order", "modul-00d-5w1h-basic-questions",
    "listening", "Latih menangkap detail tanya-jawab kampus di Studio Listening.", "Buka Studio Listening",
    "pronunciation-speaking", "thought-group-chunking-and-pragmatic-intonation",
  ],
  [
    8, "stage-1", "A1",
    "Present Continuous: Sedang Berlangsung vs Kebiasaan",
    "Membedakan aksi yang sedang terjadi saat ini atau sementara (am/is/are + V-ing) dengan rutinitas tetap (Present Simple).",
    "gi-04",
    "Subject + am/is/are + V-ing (now, at the moment, this week, currently).",
    "Kata 'sedang' di Indonesia sering hilang saat diterjemahkan atau malah ditulis 'I working' tanpa 'am'.",
    "Hindari menulis V-ing sebagai predikat utama tanpa To Be ('They preparing the room' -> wajib 'They are preparing').",
    ["I am preparing for my scholarship interview this month.", "She usually drives, but today she is taking the bus."],
    [
      ["at the moment", "pada saat ini", "Our team is testing a new design at the moment.", "NGSL-1K"],
      ["currently working on", "saat ini sedang mengerjakan", "I am currently working on my final project.", "NGSL-2K"],
      ["look for", "mencari", "They are looking for a quiet coworking space.", "NGSL-1K"],
      ["get better at", "semakin mahir dalam", "You are getting better at speaking clearly.", "NGSL-1K"],
    ],
    "ex-tense-present-matrix", "modul-26-present-dimensions",
    "speaking", "Ceritakan proyek atau keterampilan yang sedang kamu pelajari minggu ini selama 45 detik.", "Latih di Speaking Studio",
  ],
  [
    9, "stage-1", "A2",
    "Past Simple: Was/Were, Regular -ed & 50 Irregular Verbs Inti",
    "Menceritakan kejadian selesai di masa lalu secara lancar tanpa salah bentuk V2 pada kata kerja tak beraturan.",
    "gi-05",
    "Verbal Lampau: Subject + V2 (worked, went, saw, took, made, wrote). Nominal Lampau: was/were + ANA.",
    "Bahasa Indonesia cukup memakai 'kemarin' tanpa mengubah kata kerja, sehingga pemula sering membiarkan V1 di kalimat lampau.",
    "Hindari memakai V1 untuk kejadian lampau spesifik ('Yesterday I go to Bandung' -> wajib 'Yesterday I went').",
    ["We visited the museum and took dozens of photos yesterday.", "The workshop was practical and well organized."],
    [
      ["last weekend", "akhir pekan lalu", "I met my college mentor last weekend.", "NGSL-1K"],
      ["a few days ago", "beberapa hari yang lalu", "She submitted her application a few days ago.", "NGSL-1K"],
      ["make a decision", "mengambil keputusan", "They made a clear decision after the meeting.", "NGSL-1K"],
      ["take place", "berlangsung / diadakan", "The conference took place in October.", "NGSL-2K"],
    ],
    "ex-tense-past-matrix", "modul-27-past-dimensions",
    "writing", "Tulis cerita pendek (80 kata) tentang pengalaman akhir pekan atau perjalanan berkesan memakai V2.", "Tulis di Writing Pad",
  ],
  [
    10, "stage-1", "A2",
    "Operator Did: Negatif & Pertanyaan Lampau",
    "Membentuk kalimat sangkalan dan pertanyaan masa lalu secara presisi tanpa menggandakan bentuk V2.",
    "gi-05",
    "Negatif: Subject + didn't + V1 murni. Tanya: Did + Subject + V1 murni? (Nominal tetap was/were).",
    "Penutur Indonesia sering menggandakan lampau ('Did you went?', 'I didn't knew') atau memakai 'wasn't' di depan verb aktif.",
    "Hindari memakai V2 setelah Did/Didn't ('She didn't finished' -> wajib 'She didn't finish').",
    ["Did you receive the confirmation email last night?", "I didn't expect the exam to be so fast."],
    [
      ["change my mind", "berubah pikiran", "I didn't change my mind about the program.", "NGSL-1K"],
      ["miss the deadline", "melewati tenggat waktu", "Fortunately, we didn't miss the deadline.", "NGSL-2K"],
      ["find out", "mengetahui / mencari tahu", "How did you find out about this scholarship?", "NGSL-1K"],
      ["turn out", "ternyata hasilnya...", "The interview turned out better than I thought.", "NGSL-2K"],
    ],
    "ex-zero-aux-do-have", "modul-04-do-does-did-operator",
    "speaking", "Jawab 3 pertanyaan tentang pengalaman belajarmu bulan lalu dengan Did/Didn't + V1.", "Latih di Speaking Studio",
  ],
  [
    11, "stage-1", "A2",
    "Rencana & Prediksi Masa Depan: Be Going To vs Will",
    "Membedakan niat/rencana yang sudah diputuskan (be going to) dari keputusan spontan, janji, dan prediksi (will).",
    "gi-06",
    "Rencana matang: am/is/are + going to + V1. Keputusan spontan/janji: will + V1 murni.",
    "Bahasa Indonesia hanya memakai satu kata 'akan', sehingga pemula sering memakai 'will' untuk semua situasi atau lupa 'to be' di 'going to'.",
    "Hindari menulis 'I going to study' tanpa 'am' atau 'I will to call you' dengan sisipan 'to'.",
    ["I am going to take the IELTS exam next March.", "Don't worry, I will send the notes tonight."],
    [
      ["plan to", "berencana untuk", "We plan to finish the first draft by Friday.", "NGSL-1K"],
      ["be going to", "akan (sudah direncanakan)", "She is going to apply for a master's degree.", "NGSL-1K"],
      ["in the near future", "dalam waktu dekat", "Remote work will stay common in the near future.", "NGSL-2K"],
      ["as soon as", "segera setelah", "I will call you as soon as the train arrives.", "NGSL-1K"],
    ],
    "ex-tense-future-matrix", "modul-28-future-dimensions",
    "writing", "Tulis rencana studi atau kariermu 6 bulan ke depan memakai Be Going To dan Will.", "Tulis di Writing Pad",
  ],
  [
    12, "stage-1", "A2",
    "Countable vs Uncountable Nouns & Partitif",
    "Menggunakan kata benda tak terhitung yang paling sering jebak (information, advice, equipment, research) secara akurat.",
    "gi-06",
    "Uncountable selalu tunggal tanpa -s dan tanpa a/an; pakai takaran partitif (a piece of advice, two items of equipment).",
    "Kata 'informasi' dan 'saran' di Indonesia bisa dihitung ('banyak saran-saran'), tetapi di Inggris wajib uncountable.",
    "Hindari menulis 'an information', 'many advices', 'equipments', atau 'researches' dalam kalimat standar.",
    ["My supervisor gave me useful advice before the presentation.", "The lab needs new equipment for data analysis."],
    [
      ["a piece of advice", "sebuah nasihat/saran", "Let me share a piece of advice from my coach.", "NGSL-2K"],
      ["useful information", "informasi yang berguna", "This website provides useful information for applicants.", "NGSL-1K"],
      ["make progress", "membuat kemajuan", "Daily review helps you make steady progress.", "NGSL-1K"],
      ["do research", "melakukan riset", "Students do research before writing a report.", "NGSL-2K"],
    ],
    "ex-pos-noun-countability", "modul-07-countable-uncountable",
    "writing", "Buat 5 kalimat memakai information, advice, progress, research, dan equipment tanpa akhiran -s.", "Tulis di Writing Pad",
  ],
  [
    13, "stage-1", "A2",
    "Artikel A, An, The vs Zero Article",
    "Menentukan kapan benda butuh a/an (berdasarkan bunyi), the (spesifik/unik), atau tanpa artikel (jamak/konsep umum).",
    "gi-06",
    "A + bunyi konsonan (a university); An + bunyi vokal (an hour); The + benda spesifik/sudah dikenal; Zero + konsep umum/jamak.",
    "Bahasa Indonesia tidak memiliki sistem artikel wajib, sehingga 'a/an/the' adalah sumber error nomor satu di esai pelajar Indonesia.",
    "Hindari membiarkan benda tunggal bisa dihitung tanpa determiner ('I bought book' -> wajib 'a book' atau 'the book').",
    ["She waited for an hour outside a university library.", "Education plays an essential role in social mobility."],
    [
      ["for the first time", "untuk pertama kalinya", "He traveled abroad for the first time last year.", "NGSL-1K"],
      ["at the same time", "pada saat yang sama", "You can read and listen at the same time.", "NGSL-1K"],
      ["in general", "secara umum", "In general, shorter sentences are clearer.", "NGSL-1K"],
      ["on the other hand", "di sisi lain", "Online classes save time; on the other hand, focus is harder.", "NGSL-2K"],
    ],
    "ex-pos-noun-countability", "modul-08-articles-system",
    "writing", "Tulis paragraf 70 kata tentang kota asalmu dan cek semua artikel a/an/the di Writing Pad.", "Tulis di Writing Pad",
    "toefl-itp-prep", "itp-written-expression-nouns-modifiers-usage",
  ],
  [
    14, "stage-1", "A2",
    "Quantifiers (Much/Many/Few/Little) & Preposisi In/On/At",
    "Mengukur jumlah secara tepat dan memakai piramida koordinat waktu-ruang (at jam/titik, on hari/permukaan, in bulan/ruang).",
    "gi-07",
    "Many/Few/A number of + Plural | Much/Little/Amount of + Uncountable | At (titik) < On (hari/garis) < In (bulan/kota).",
    "Preposisi 'di' dan 'pada' di Indonesia menerjemahkan in, on, dan at sekaligus sehingga sering tertukar ('in Monday', 'at Jakarta').",
    "Hindari menulis 'much students' atau 'in Monday morning' (wajib 'many students' dan 'on Monday morning').",
    ["A few students stayed at the library on Sunday afternoon.", "We don't have much time left before the session."],
    [
      ["a large number of", "sejumlah besar (+ jamak)", "A large number of candidates passed the test.", "NGSL-2K"],
      ["a great deal of", "sangat banyak (+ uncountable)", "Good writing requires a great deal of practice.", "NGSL-2K"],
      ["at the end of", "di akhir...", "Submit your summary at the end of the week.", "NGSL-1K"],
      ["in charge of", "bertanggung jawab atas", "Rani is in charge of event logistics.", "NGSL-2K"],
    ],
    "ex-pos-noun-countability", "modul-10-quantifiers-distributives",
    "listening", "Latih menangkap detail tanggal, lokasi, dan kuantitas di Studio Listening.", "Buka Studio Listening",
  ],

  // STAGE 2 (Units 15-22)
  [
    15, "stage-2", "B1",
    "Present Perfect (Have/Has + V3) vs Past Simple",
    "Menghubungkan pengalaman dan aksi yang mulai di masa lalu hingga kini (since/for/already/yet) tanpa tertukar Past Simple.",
    "gi-07",
    "Present Perfect: have/has + V3 (pengalaman/dampak kini/for+durasi/since+titik awal). Past Simple: V2 (waktu lampau selesai).",
    "Bahasa Indonesia memakai kata 'sudah' untuk keduanya ('Saya sudah ke Bali tahun 2022' tidak boleh pakai Present Perfect di Inggris).",
    "Hindari menggabungkan Present Perfect dengan keterangan waktu lampau spesifik ('I have graduated in 2023' -> wajib 'I graduated in 2023').",
    ["I have lived in Bandung since 2021.", "She visited Tokyo in 2022 and learned basic Japanese."],
    [
      ["so far", "sejauh ini", "We have completed twelve units so far.", "NGSL-1K"],
      ["for the past few years", "selama beberapa tahun terakhir", "Solar energy has grown rapidly for the past few years.", "NGSL-2K"],
      ["have yet to", "belum juga...", "The committee has yet to announce the final date.", "NAWL"],
      ["ever since", "sejak saat itu", "He has practiced daily ever since he moved abroad.", "NGSL-2K"],
    ],
    "ex-tense-present-matrix", "modul-a2-past-simple-vs-present-perfect",
    "speaking", "Ceritakan 3 pencapaian belajarmu sejauh ini (Present Perfect) dan kapan persisnya terjadi (Past Simple).", "Latih di Speaking Studio",
  ],
  [
    16, "stage-2", "B1",
    "Past Continuous & Cerita Berinterupsi (When / While)",
    "Menggambarkan latar belakang kejadian lampau yang sedang berjalan saat disela aksi singkat.",
    "gi-08",
    "Latar panjang: was/were + V-ing (While + Past Continuous). Aksi penyela singkat: V2 (When + Past Simple).",
    "Pelajar Indonesia sering memakai V2 untuk kedua klausa sehingga kehilangan nuansa kejadian bersamaan.",
    "Hindari menulis 'While I was walk home' (setelah was/were untuk makna aktif wajib V-ing: 'was walking').",
    ["While I was reviewing my notes, the power suddenly went out.", "They were discussing the budget when the director arrived."],
    [
      ["all of a sudden", "tiba-tiba saja", "All of a sudden, the rain started pouring down.", "NGSL-2K"],
      ["at that time", "pada waktu itu", "At that time, I was still working in Surabaya.", "NGSL-1K"],
      ["in the middle of", "di tengah-tengah", "My laptop restarted in the middle of the presentation.", "NGSL-1K"],
      ["run out of", "kehabisan", "We ran out of time during the second section.", "NGSL-1K"],
    ],
    "ex-tense-past-matrix", "modul-27-past-dimensions",
    "writing", "Tulis paragraf cerita singkat (90 kata) yang memakai minimal 2 pola While/When + Past Continuous.", "Tulis di Writing Pad",
  ],
  [
    17, "stage-2", "B1",
    "Modal Auxiliaries: Can, Could, Must, Should & Bare Infinitive",
    "Menyatakan kemampuan, saran sopan, izin, kewajiban, dan tingkat kemungkinan dengan presisi tinggi.",
    "gi-08",
    "Subject + Modal (can/could/may/might/must/should/would) + V1 Murni. Lampau deduksi: Modal + have + V3.",
    "Pelajar Indonesia sering menambahkan 'to' setelah modal ('must to go') atau memakai 'can' ganda ('will can').",
    "Hindari menaruh 'to' atau akhiran -s/-ed/-ing setelah modal ('She should studies' -> wajib 'She should study').",
    ["Applicants must submit their transcripts before Friday.", "She didn't answer; she might have left her phone at home."],
    [
      ["be able to", "mampu / dapat (pengganti can setelah modal)", "You will be able to read academic articles comfortably.", "NGSL-1K"],
      ["be supposed to", "seharusnya / dijadwalkan", "The seminar is supposed to start at two.", "NGSL-2K"],
      ["should have done", "seharusnya dulu melakukan", "I should have backed up the file earlier.", "NGSL-2K"],
      ["must have been", "pasti tadinya...", "That flight must have been exhausting.", "NGSL-2K"],
    ],
    "ex-pos-modals-perfective", "modul-14-modals-auxiliaries",
    "speaking", "Berikan 3 saran untuk mahasiswa baru memakai should, ought to, dan must.", "Latih di Speaking Studio",
    "vocabulary-mastery", "academic-phrasal-verbs",
  ],
  [
    18, "stage-2", "B1",
    "Semi-Modals: Had Better, Ought To & Used To vs Be Used To",
    "Membedakan kebiasaan masa lalu yang sudah berhenti (used to + V1) dari kondisi sudah terbiasa (be used to + V-ing).",
    "gi-09",
    "Used to + V1 (dulu terbiasa, kini tidak) vs Be/Get used to + V-ing/Noun (terbiasa menghadapi sesuatu). Had better + V1 (tanpa to).",
    "Kemiripan bentuk 'used to' dan 'be used to' sering menimbulkan kekeliruan soal grammar dan email kerja.",
    "Hindari menulis 'I am used to wake up early' (setelah 'be used to', kata 'to' adalah preposisi sehingga wajib 'waking up').",
    ["I used to translate every sentence word by word.", "Now I am used to reading English articles every morning."],
    [
      ["get used to", "mulai terbiasa dengan (+ V-ing)", "It took a month to get used to the cold weather.", "NGSL-2K"],
      ["had better", "sebaiknya (peringatan kuat + V1)", "You had better check the visa rules today.", "NGSL-2K"],
      ["would rather", "lebih memilih (+ V1)", "I would rather study in the morning than at night.", "NGSL-2K"],
      ["end up", "akhirnya berujung (+ V-ing)", "We ended up redesigning the whole slide deck.", "NGSL-2K"],
    ],
    "ex-pos-modals-perfective", "modul-15-semi-modals-phrasals",
    "writing", "Tulis 4 kalimat membandingkan kebiasaan belajarmu dulu (used to) dan kebiasaan barumu sekarang (be used to).", "Tulis di Writing Pad",
  ],
  [
    19, "stage-2", "B1",
    "Comparative, Superlative & Pola Proporsional",
    "Membandingkan data, produk, dan argumen secara presisi tanpa terjebak double comparative.",
    "gi-09",
    "1 suku kata: -er / the -est. >=2 suku kata: more / the most. Proporsional: The + comparative..., the + comparative...",
    "Pemula sering menggabungkan 'more' dengan '-er' ('more faster') atau memakai 'than' setelah 'prefer'.",
    "Hindari menulis 'more better', 'most cheapest', atau 'prefer coffee than tea' (wajib 'prefer coffee to tea').",
    ["Public transit is far more reliable than private cars in dense cities.", "The more consistently you read, the faster your vocabulary grows."],
    [
      ["compared to", "dibandingkan dengan", "Compared to last year, energy costs fell slightly.", "NGSL-2K"],
      ["far more effective", "jauh lebih efektif", "Active recall is far more effective than passive rereading.", "NGSL-2K"],
      ["as ... as possible", "se... mungkin", "Keep your email as concise as possible.", "NGSL-1K"],
      ["prefer A to B", "lebih menyukai A daripada B", "Most learners prefer short daily sessions to marathon cramming.", "NGSL-2K"],
    ],
    "ex-sent-comparison-preference", "modul-18-comparative-superlative",
    "speaking", "Bandingkan belajar mandiri vs ikut kursus selama 60 detik memakai comparative dan 'The more..., the more...'.", "Latih di Speaking Studio",
  ],
  [
    20, "stage-2", "B1",
    "Gerund (V-ing) vs To-Infinitive & Stative Verbs",
    "Memilih V-ing atau To-V1 secara otomatis setelah kata kerja dan preposisi utama (termasuk look forward to + V-ing).",
    "gi-09",
    "Preposisi + V-ing | avoid/enjoy/mind/suggest/finish + V-ing | decide/afford/manage/refuse + to V1 | Stative tidak memakai -ing.",
    "Kata 'to' pada 'look forward to' dan 'object to' sering dikira infinitive sehingga diikuti V1 padahal preposisi wajib V-ing.",
    "Hindari menulis 'I look forward to hear from you' atau 'She avoids to speak' atau 'I am knowing him'.",
    ["I look forward to meeting the research team next week.", "She suggested reviewing our weak topics before the mock test."],
    [
      ["look forward to", "menantikan (+ V-ing)", "We look forward to hearing your feedback.", "NGSL-2K"],
      ["be worth doing", "layak dilakukan (+ V-ing)", "This graded story is worth reading twice.", "NGSL-2K"],
      ["manage to", "berhasil (+ V1)", "He managed to finish the essay two minutes early.", "NGSL-2K"],
      ["avoid making", "menghindari membuat (+ V-ing)", "Reviewing checklists helps you avoid making careless errors.", "NGSL-2K"],
    ],
    "ex-pos-verb-gerund-infinitive", "modul-b1-gerunds-infinitives",
    "writing", "Tulis email singkat (90 kata) yang menggunakan look forward to + V-ing, suggest + V-ing, dan manage to + V1.", "Tulis di Writing Pad",
    "vocabulary-mastery", "word-formation-prefixes-suffixes",
  ],
  [
    21, "stage-2", "B1",
    "Linking Verbs, Participle Adjectives (-ed/-ing) & Adverbs",
    "Membedakan perasaan (-ed: bored/interested) dari sifat penyebab (-ing: boring/interesting) serta posisi adverb alami.",
    "gi-10",
    "Linking Verb (seem, feel, sound, become, remain) + Adjective. Action Verb + Adverb (-ly). -ed = mengalami; -ing = menyebabkan.",
    "Pelajar Indonesia sering berkata 'I am boring' (artinya saya membosankan!) padahal maksudnya 'I am bored'.",
    "Hindari memisahkan Verb dan Direct Object dengan Adverb ('She speaks fluently English' -> wajib 'She speaks English fluently').",
    ["The lecture was surprisingly engaging, so nobody felt bored.", "She explains complex grammar clearly and patiently."],
    [
      ["feel overwhelmed", "merasa kewalahan", "Beginners often feel overwhelmed by too many rules.", "NGSL-3K"],
      ["remain stable", "tetap stabil", "Housing prices remained stable throughout the quarter.", "NAWL"],
      ["significantly improve", "meningkat secara signifikan", "Shadowing can significantly improve spoken rhythm.", "NAWL"],
      ["sound natural", "terdengar alami", "Using lexical chunks makes your English sound natural.", "NGSL-2K"],
    ],
    "ex-pos-adj-adv-derivative", "modul-17-participle-adjectives",
    "speaking", "Ceritakan buku atau film yang menarik bagimu memakai pasangan -ed/-ing dan linking verbs.", "Latih di Speaking Studio",
  ],
  [
    22, "stage-2", "B1",
    "Pronoun Cases & 5 Pola Kalimat Dasar S-V-O-C",
    "Mengunci rangka utama kalimat Inggris (SV, SVO, SVC, SVOO, SVOC) dan akurasi pronoun setelah preposisi.",
    "gi-10",
    "Preposisi + Object Pronoun (between you and me). 5 Pola: S-V, S-V-O, S-V-C, S-V-IO-DO, S-V-O-OC.",
    "Hiperkoreksi membuat banyak orang menulis 'between you and I', atau membalik objek langsung dan tak langsung tanpa 'to/for'.",
    "Hindari menaruh Subject Pronoun setelah preposisi atau memakai 'it's' untuk kepemilikan ('its').",
    ["Keep this draft between you and me until Friday.", "Consistent practice makes your spoken English clearer."],
    [
      ["between you and me", "di antara kita berdua", "Between you and me, the second draft is much stronger.", "NGSL-1K"],
      ["make it easier", "membuatnya lebih mudah (SVOC)", "Clear examples make it easier to remember grammar rules.", "NGSL-1K"],
      ["provide someone with", "menyediakan seseorang dengan", "The course provides learners with weekly feedback.", "NGSL-2K"],
      ["rely on", "mengandalkan", "Don't rely solely on passive translation.", "NGSL-2K"],
    ],
    "ex-sent-svo-patterns", "modul-23-five-sentence-patterns",
    "writing", "Tulis 5 kalimat (masing-masing mewakili 1 dari 5 pola dasar S-V-O-C) di Writing Pad.", "Tulis di Writing Pad",
    "toefl-itp-prep", "itp-structure-one-clause-participles-connectors",
  ],

  // STAGE 3 (Units 23-30)
  [
    23, "stage-3", "B1",
    "Anatomi Klausa & Eliminasi Fragment, Run-On, Comma Splice",
    "Menulis kalimat majemuk dan kompleks bebas dari tiga error struktural paling mematikan di IELTS & TOEFL Writing.",
    "gi-10",
    "Setiap klausa wajib 1 Subject + 1 Finite Verb. Sambung 2 klausa mandiri dengan titik (.), titik koma (;), atau koma + FANBOYS.",
    "Bahasa Indonesia toleran menyambung dua kalimat lengkap cukup dengan koma, tetapi di Inggris itu disebut Comma Splice (fatal).",
    "Hindari menyambung 2 kalimat lengkap hanya dengan koma atau 'however' tanpa titik koma (', however,' -> salah; '; however,' -> benar).",
    ["The dataset was incomplete; however, the main trend stayed clear.", "Because traffic was heavy, we arrived ten minutes late."],
    [
      ["as a result", "akibatnya / hasilnya", "Funding increased; as a result, lab capacity doubled.", "NGSL-2K"],
      ["even though", "meskipun (+ S + V)", "Even though the text was dense, I grasped the main idea.", "NGSL-1K"],
      ["in contrast", "sebaliknya / berkebalikan", "Urban growth accelerated; in contrast, rural populations declined.", "NAWL"],
      ["that is why", "itulah sebabnya", "Pronunciation carries meaning; that is why stress matters.", "NGSL-1K"],
    ],
    "ex-sent-svo-patterns", "modul-25-sentence-errors-elimination",
    "writing", "Perbaiki 3 kalimat panjangmu di Writing Pad dan pastikan nol comma splice dengan pemeriksa L1.", "Cek di Writing Pad",
  ],
  [
    24, "stage-3", "B2",
    "Subject-Verb Agreement Lanjutan (Intervening Phrases)",
    "Menemukan Head Noun subjek di tengah frasa preposisi panjang, indefinite pronouns, dan pola either/neither.",
    "gi-11",
    "Abaikan frasa preposisi pengapit (of/in/with/along with/as well as). Each/Every/Everyone/The number of -> Tunggal. A number of -> Jamak.",
    "Pemula selalu mencocokkan kata kerja dengan kata benda yang paling dekat di depannya, bukan subjek inti di depan frasa 'of'.",
    "Hindari membuat verb jamak setelah 'The number of...' atau 'Each of the students...' (keduanya wajib verb tunggal).",
    ["The quality of these audio recordings is remarkably high.", "Neither the manager nor the assistants were informed."],
    [
      ["the number of", "jumlah dari (+ verb tunggal)", "The number of remote workers has risen sharply.", "NGSL-2K"],
      ["as well as", "serta (tidak mengubah subjek tunggal)", "The professor, as well as her students, attends the seminar.", "NGSL-2K"],
      ["each of the", "masing-masing dari (+ verb tunggal)", "Each of the participants receives a detailed scorecard.", "NGSL-2K"],
      ["a wide range of", "beragam / berbagai macam", "The library offers a wide range of graded readers.", "NGSL-2K"],
    ],
    "ex-sent-concordance-sva", "modul-24-subject-verb-agreement-advanced",
    "writing", "Tulis 4 kalimat akademis dengan frasa pengapit 'of/along with' dan verifikasi kesesuaian subjek-verb.", "Tulis di Writing Pad",
    "toefl-itp-prep", "itp-written-expression-agreement-parallel-verbs",
  ],
  [
    25, "stage-3", "B2",
    "Dependent Prepositions vs Subordinating Conjunctions",
    "Membedakan pasangan kata yang maknanya sama tetapi konstruksinya beda (despite vs although, because of vs because, during vs while).",
    "gi-11",
    "Preposisi (despite, in spite of, because of, due to, during) + Noun/V-ing. Konjungsi (although, because, while) + Subject + Verb.",
    "Karena terjemahan Indonesia sama ('meskipun', 'karena'), 'despite' sering salah diikuti klausa atau ditulis 'despite of'.",
    "Hindari menulis 'despite of' atau 'despite he was tired' (wajib 'despite his tiredness' atau 'although he was tired').",
    ["Despite the strict deadline, the team delivered an accurate report.", "Because the policy changed, applicants must update their forms."],
    [
      ["due to the fact that", "karena fakta bahwa (+ S + V)", "Enrollment grew due to the fact that tuition remained affordable.", "NAWL"],
      ["in spite of", "meskipun (+ Noun/V-ing)", "In spite of heavy rain, attendance remained above ninety percent.", "NGSL-2K"],
      ["contribute to", "berkontribusi pada (+ Noun/V-ing)", "Daily reading contributes to building effortless comprehension.", "NAWL"],
      ["be responsible for", "bertanggung jawab atas (+ Noun/V-ing)", "Local councils are responsible for maintaining public parks.", "NGSL-2K"],
    ],
    "ex-pos-preposition-conjunction", "modul-21-dependent-prepositions",
    "writing", "Tulis 3 pasangan kalimat menggunakan despite vs although dan because of vs because.", "Tulis di Writing Pad",
  ],
  [
    26, "stage-3", "B2",
    "Past Perfect & Perfect Continuous (Kronologi Lapis Ganda)",
    "Menunjukkan urutan dua peristiwa lampau (had + V3) dan durasi proses yang menekankan lamanya aksi (have/had been + V-ing).",
    "gi-11",
    "Past Perfect (had + V3) = terjadi lebih dulu sebelum aksi Past Simple (V2). Present Perfect Continuous (have/has been + V-ing) = durasi berlanjut.",
    "Tanpa Past Perfect, kronologi dua kejadian masa lalu dalam cerita atau esai sejarah menjadi rancu.",
    "Hindari memakai Past Perfect untuk satu kejadian lampau berdiri sendiri tanpa titik pembanding lampau kedua.",
    ["By the time we reached the hall, the keynote had already begun.", "She has been preparing for her doctoral defense for six months."],
    [
      ["by the time", "pada saat (pemicu Past/Future Perfect)", "By the time the bus arrived, I had finished two chapters.", "NGSL-2K"],
      ["prior to", "sebelum (+ Noun/V-ing, formal)", "Prior to launching the app, engineers ran stress tests.", "NAWL"],
      ["over the past decade", "selama dekade terakhir", "Renewable energy has been expanding rapidly over the past decade.", "NAWL"],
      ["up until now", "hingga saat ini", "Up until now, most studies have focused on urban schools.", "NGSL-2K"],
    ],
    "ex-tense-past-matrix", "modul-b2-perfect-continuous-future-perfect",
    "listening", "Latih mengenali penanda kronologi lampau dalam kuliah akademik di Studio Listening.", "Buka Studio Listening",
  ],
  [
    27, "stage-3", "B2",
    "Future Continuous, Future Perfect & Sequence of Tenses",
    "Memproyeksikan target selesai sebelum tenggat waktu (will have + V3) dan aturan klausa waktu (when/before/until + Present).",
    "gi-12",
    "Future Perfect: by + waktu depan -> will have + V3. Klausa waktu (when/if/as soon as/until) TIDAK boleh pakai 'will' -> pakai Present Simple.",
    "Penutur Indonesia sering menerjemahkan 'Ketika saya akan tiba' menjadi 'When I will arrive', padahal Inggris melarang 'will' di klausa waktu.",
    "Hindari menulis 'When he will come' atau 'Before she will leave' (wajib 'When he comes', 'Before she leaves').",
    ["By December, we will have mastered all core grammar units.", "I will email you as soon as the committee releases the results."],
    [
      ["by the end of", "menjelang akhir...", "By the end of the quarter, sales will have recovered.", "NGSL-2K"],
      ["in the long run", "dalam jangka panjang", "Consistent habits pay off in the long run.", "NGSL-2K"],
      ["be likely to", "kemungkinan besar akan", "Digital textbooks are likely to replace heavy print manuals.", "NGSL-2K"],
      ["as long as", "selama / asalkan (+ Present)", "You will pass as long as you review your mistakes weekly.", "NGSL-2K"],
    ],
    "ex-tense-future-matrix", "modul-b2-perfect-continuous-future-perfect",
    "writing", "Tulis 4 kalimat target studi menggunakan 'By [bulan]..., I will have...' dan 'As soon as...'.", "Tulis di Writing Pad",
  ],
  [
    28, "stage-3", "B2",
    "Passive Voice Akademis & Causative (Have/Get Something Done)",
    "Mengubah fokus kalimat ke proses/hasil ilmiah dengan Passive Voice dan memakai struktur Causative untuk jasa pihak lain.",
    "gi-12",
    "Passive: Subject + To Be (sesuai tense) + V3. Causative Pasif: have/get + Object + V3. Causative Aktif: have/make/let + Person + V1.",
    "Banyak pelajar lupa 'be' saat membentuk pasif ('The data analyzed' -> salah, wajib 'was analyzed') atau memasifkan kata kerja intransitif ('was happened').",
    "Hindari memasifkan intransitive verbs seperti happen, occur, arrive, exist, consist ('The accident was happened' -> tidak baku).",
    ["Water samples are tested twice a week in the central lab.", "I need to have my passport renewed before next month."],
    [
      ["be widely regarded as", "dianggap secara luas sebagai", "Peer review is widely regarded as essential in science.", "NAWL"],
      ["be carried out", "dilaksanakan / dijalankan", "The survey was carried out across twelve universities.", "NAWL"],
      ["be associated with", "dikaitkan dengan", "Poor sleep is strongly associated with lower memory retention.", "NAWL"],
      ["have something checked", "meminta sesuatu diperiksa", "Always have your application reviewed by a mentor.", "NGSL-2K"],
    ],
    "ex-adv-passive-causative", "modul-29-passive-voice",
    "writing", "Deskripsikan alur sebuah proses (mis. pengolahan kopi atau pendaftaran beasiswa) dalam 80 kata memakai Passive Voice.", "Tulis di Writing Pad",
    "reading-writing-workshop", "ielts-task1-data-description",
  ],
  [
    29, "stage-3", "B2",
    "Parallel Structure, Correlative Conjunctions & Ellipsis",
    "Menjaga kesetaraan bentuk gramatikal dalam daftar, perbandingan, dan pasangan konjungsi (not only... but also, both... and).",
    "gi-12",
    "Item sebelum dan sesudah and/or/but serta pasangan both...and, either...or, neither...nor, not only...but also WAJIB setara kelas katanya.",
    "Dalam tulisan panjang, pelajar sering mencampur Noun, V-ing, dan To-V1 dalam satu deret ('reading, to write, and grammar').",
    "Hindari memasangkan 'both... or' atau 'neither... or' (wajib both...and, either...or, neither...nor).",
    ["Effective leaders listen carefully, communicate clearly, and act decisively.", "The course builds not only grammatical accuracy but also spoken fluency."],
    [
      ["not only ... but also", "tidak hanya ... tetapi juga", "Reading improves not only vocabulary but also writing style.", "NGSL-2K"],
      ["neither ... nor", "baik ... maupun ... tidak", "Neither the budget nor the schedule allows extra delays.", "NGSL-2K"],
      ["in addition to", "selain (+ Noun/V-ing)", "In addition to reading daily, practice speaking aloud.", "NAWL"],
      ["rather than", "daripada (+ bentuk setara)", "Focus on natural phrases rather than isolated words.", "NGSL-2K"],
    ],
    "ex-sent-parallel-elliptical", "modul-31-conjunctions-transitions",
    "writing", "Tulis 3 kalimat argumen akademis menggunakan pasangan parallel 'not only... but also' dan 'rather than'.", "Tulis di Writing Pad",
  ],
  [
    30, "stage-3", "B2",
    "Paragraf Terstruktur PEEL & Email Profesional/Kampus",
    "Menulis 1 paragraf argumen utuh (Point-Evidence-Explanation-Link) dan email formal yang ringkas, sopan, dan bebas terjemahan kaku.",
    "gi-13",
    "Paragraf PEEL: 1 Topic Sentence (Point) + Data/Contoh (Evidence) + Analisis (Explanation) + Simpulan (Link). Email: Salam -> Tujuan -> Detail -> Penutup.",
    "Paragraf pelajar Indonesia sering berputar-putar di pembukaan tanpa kalimat topik yang tegas di kalimat pertama.",
    "Hindari menulis paragraf hanya 1 kalimat panjang penuh koma atau mencampur dua ide utama berbeda dalam satu paragraf.",
    ["Expanding urban bike lanes reduces commute times and lowers emissions.", "I am writing to inquire about the upcoming summer research fellowship."],
    [
      ["I am writing to inquire about", "saya menulis untuk menanyakan tentang", "I am writing to inquire about the scholarship deadline.", "NGSL-2K"],
      ["for instance", "sebagai contoh", "For instance, cities with reliable rail report less congestion.", "NAWL"],
      ["this demonstrates that", "hal ini menunjukkan bahwa", "This demonstrates that early intervention lowers dropout rates.", "NAWL"],
      ["thank you in advance for", "terima kasih sebelumnya atas", "Thank you in advance for your time and assistance.", "NGSL-2K"],
    ],
    "ex-pos-preposition-conjunction", "modul-31-conjunctions-transitions",
    "writing", "Tulis 1 paragraf PEEL atau Email Kampus di Writing Pad mode Fondasi A1-B1.", "Buka Writing Pad",
    "reading-writing-workshop", "essay-structure-argumentation",
  ],

  // STAGE 4 (Units 31-38)
  [
    31, "stage-4", "B2",
    "Relative Clauses (Defining vs Non-Defining) & Appositives",
    "Menggabungkan informasi rincian secara elegan menggunakan who, whom, whose, which, that, dan frasa appositive.",
    "gi-13",
    "Defining (tanpa koma, boleh pakai 'that'). Non-Defining (diapit koma, Hindari pakai 'that', wajib which/who). Whose + Noun.",
    "Kesalahan paling umum adalah memakai 'that' setelah koma atau menggandakan objek ('the book that I bought it').",
    "Hindari menulis ', that...' pada non-defining clause atau mengulang pronoun objek ('the city which I visited it').",
    ["The researcher whose paper won the award teaches in Bandung.", "Jakarta, which has over ten million residents, is expanding its rail network."],
    [
      ["in which", "di mana / di dalamnya (formal)", "We studied the process in which carbon is stored underground.", "NAWL"],
      ["a factor that", "faktor yang...", "Sleep quality is a factor that directly affects recall.", "NAWL"],
      ["of which", "yang di antaranya...", "The archive holds 500 maps, many of which are rare.", "NAWL"],
      ["those who", "orang-orang yang...", "Those who practice retrieval daily retain more vocabulary.", "NGSL-2K"],
    ],
    "ex-adv-clauses-appositive", "modul-32-relative-clauses",
    "writing", "Gabungkan 3 pasang kalimat pendek menjadi kalimat kompleks dengan Relative Clause & Appositive.", "Tulis di Writing Pad",
    "toefl-itp-prep", "itp-structure-clauses-reduction-and-inversions",
  ],
  [
    32, "stage-4", "B2",
    "Noun Clauses & Embedded Questions (That / Whether / What)",
    "Menggunakan klausa penuh sebagai subjek atau objek dan menyusun pertanyaan sopan tidak langsung tanpa inversi.",
    "gi-13",
    "Embedded Question: Intro (Could you tell me / I wonder) + WH/if/whether + Subject + Verb (urutan pernyataan normal).",
    "Penutur Indonesia sering tetap membalik Aux + S di dalam kalimat tanya sopan ('Could you tell me where is the station?').",
    "Hindari membalik verb di dalam embedded question ('I don't know what does it mean' -> wajib 'what it means').",
    ["Could you tell me whether the lab remains open on Saturdays?", "What surprised the reviewers was the speed of the recovery."],
    [
      ["whether or not", "apakah ... atau tidak", "The study examines whether or not subsidies raise productivity.", "NAWL"],
      ["it is clear that", "jelas bahwa...", "It is clear that early feedback prevents fossilized errors.", "NGSL-2K"],
      ["what matters most is", "yang paling penting adalah", "What matters most is consistent daily output.", "NGSL-2K"],
      ["depend on how", "bergantung pada bagaimana", "Success depends on how effectively you review mistakes.", "NGSL-2K"],
    ],
    "ex-adv-clauses-appositive", "modul-33-noun-clauses-embedded-questions",
    "speaking", "Latih 4 pertanyaan sopan kampus/kantor dengan 'Could you tell me...' dan 'I was wondering whether...'.", "Latih di Speaking Studio",
  ],
  [
    33, "stage-4", "B2",
    "Conditionals 0-3, Mixed Conditionals & Wish / If Only",
    "Mengekspresikan hipotesis masa depan, situasi imajinatif saat ini, penyesalan masa lalu, dan dampak lintas waktu.",
    "gi-14",
    "Type 1: If + V1, will V1 | Type 2: If + V2/were, would V1 | Type 3: If + had V3, would have V3 | Mixed: If + had V3, would V1 (now).",
    "Pelajar sering menaruh 'would' langsung di dalam klausa 'If' ('If I would have time') atau lupa 'were' pada pengandaian formal.",
    "Hindari menaruh 'will' atau 'would' di dalam klausa If standar ('If I would know' -> wajib 'If I knew').",
    ["If governments invested more in rail, air pollution would drop noticeably.", "If she had accepted that offer in 2020, she would live in Zurich now."],
    [
      ["provided that", "asalkan / dengan syarat", "You may borrow the device provided that you return it by Friday.", "NAWL"],
      ["unless", "kecuali jika (= if not)", "Emissions will keep rising unless clean grids scale faster.", "NGSL-2K"],
      ["in the event of", "apabila terjadi (+ Noun)", "In the event of heavy storms, classes move online.", "NAWL"],
      ["even if", "bahkan jika sekalipun", "Even if funding shrinks, core services must continue.", "NGSL-2K"],
    ],
    "ex-adv-conditionals-wish", "modul-30-conditionals-logic",
    "writing", "Tulis 1 paragraf kebijakan publik memakai Conditional Type 2 dan Type 3/Mixed.", "Tulis di Writing Pad",
    "toefl-itp-prep", "itp-structure-clauses-reduction-and-inversions",
  ],
  [
    34, "stage-4", "C1",
    "Participle Clauses, Reduced Clauses & Anti-Dangling Modifier",
    "Memadatkan kalimat akademis dengan Present/Past/Perfect Participle tanpa membuat subjek pembuka menggantung (dangling).",
    "gi-14",
    "Aktif: V-ing / Having + V3, Subject... | Pasif: V3 (Built in 1990), Subject... Subjek setelah koma WAJIB pelaku dari participle.",
    "Dangling modifier sangat sering muncul di tulisan akademis ('Walking to class, the rain started' -> seolah hujan yang berjalan!).",
    "Hindari mencocokkan participle pembuka dengan subjek benda mati yang bukan pelakunya.",
    ["Having analyzed three years of data, the team revised its forecast.", "Designed for humid climates, the timber façade resists warping."],
    [
      ["having considered", "setelah mempertimbangkan", "Having considered all costs, the board approved phase two.", "NAWL"],
      ["based on the evidence", "berdasarkan bukti", "Based on the evidence, spaced practice beats cramming.", "NAWL"],
      ["compared with", "dibandingkan dengan", "Compared with earlier models, the new battery charges twice as fast.", "NAWL"],
      ["resulting in", "yang mengakibatkan (+ Noun/V-ing)", "Poor insulation wastes heat, resulting in higher bills.", "NAWL"],
    ],
    "ex-adv-participle-reduction", "modul-35-participle-clauses-register-mastery",
    "writing", "Tulis 3 kalimat akademis padat memakai Present, Past, dan Perfect Participle pembuka.", "Tulis di Writing Pad",
    "reading-writing-workshop", "paraphrasing-and-summarizing",
  ],
  [
    35, "stage-4", "C1",
    "Subjunctive Mood & Negative/Conditional Inversion",
    "Menguasai sintaksis retoris presisi akademik C1 dan pola uji TOEFL: mandative subjunctive (suggest that S + V1) serta inversi formal.",
    "gi-14",
    "Subjunctive: recommend/insist/essential that + Subject + V1 murni (be, attend, not delay). Inversi: Not only / Rarely / Seldom / Had / Were + Aux + S + V.",
    "Pelajar hampir selalu menambahkan -s atau 'is' pada subjunctive ('recommended that he attends' -> formal wajib 'attend').",
    "Hindari memakai urutan normal S + V setelah ungkapan negatif di awal kalimat ('Not only he speaks...' -> wajib 'Not only does he speak...').",
    ["The board recommended that every applicant submit a writing sample.", "Not only does daily reading build fluency, but it also sharpens syntax."],
    [
      ["it is imperative that", "sangat penting bahwa (+ S + V1)", "It is imperative that cities modernize drainage systems.", "NAWL"],
      ["not only does", "tidak hanya... (inversi)", "Not only does sleep consolidate memory, but it also restores focus.", "NAWL"],
      ["rarely have", "jarang sekali... (inversi)", "Rarely have renewable costs fallen so rapidly.", "NAWL"],
      ["had it not been for", "seandainya bukan karena", "Had it not been for quick testing, the outage would have spread.", "NAWL"],
    ],
    "ex-adv-subjunctive-inversion", "modul-34-subjunctive-and-inversion",
    "writing", "Tulis 2 kalimat Subjunctive dan 2 kalimat Inversi yang bisa langsung dipakai di IELTS Task 2.", "Tulis di Writing Pad",
  ],
  [
    36, "stage-4", "C1",
    "Reported Speech, Academic Hedging & Paraphrasing",
    "Melaporkan sumber, meredam klaim berlebihan (hedging: tend to, appear to, suggest), dan memparafrase teks tanpa plagiat.",
    "gi-15",
    "Backshift: Present -> Past, Past -> Past Perfect, will -> would. Hedging: tend to / appear to / may indicate / arguably.",
    "Tulisan pemula sering terlalu absolut ('Technology always destroys focus'), padahal standar akademis menilai tinggi nuansa terukur.",
    "Hindari mengubah kata hanya dengan sinonim kamus tanpa memeriksa kolokasi alami ('make a crime' -> wajib 'commit a crime').",
    ["The authors argued that early bilingual exposure appears to aid attention control.", "Urban noise tends to elevate stress levels among night-shift workers."],
    [
      ["appear to suggest", "tampaknya menunjukkan", "Recent trials appear to suggest a modest benefit.", "NAWL"],
      ["tend to overlook", "cenderung mengabaikan", "Short-term studies tend to overlook maintenance costs.", "NAWL"],
      ["according to recent findings", "menurut temuan terbaru", "According to recent findings, retrieval strengthens long-term recall.", "NAWL"],
      ["to a large extent", "sebagian besar", "Outcomes depend to a large extent on teacher feedback.", "NAWL"],
    ],
    "ex-exam-ielts-grammar-lexis", "modul-33-noun-clauses-embedded-questions",
    "writing", "Parafrase 1 paragraf bacaan C1 dengan hedging alami di Writing Pad.", "Buka Writing Pad",
    "reading-writing-workshop", "paraphrasing-and-summarizing",
  ],
  [
    37, "stage-4", "C1",
    "Academic Word List (AWL), Kolokasi & Word Formation",
    "Meningkatkan Lexical Resource melalui keluarga kata (analyze/analysis/analytical), prefiks-sufiks, dan kolokasi natural.",
    "gi-15",
    "Suffix mengubah kelas kata: -tion/-ment (Noun), -al/-ive/-ous (Adj), -ize/-ify (Verb), -ly (Adv). Hafal pasangan Verb+Noun & Adj+Noun.",
    "Salah kelas kata (word form error) seperti 'economical growth' alih-alih 'economic growth' langsung memotong skor TOEFL & IELTS.",
    "Hindari memakai kolokasi terjemahan literal Indonesia ('do a mistake' -> wajib 'make a mistake'; 'strong rain' -> 'heavy rain').",
    ["Economic growth requires sustained investment in vocational education.", "Policy makers must address the underlying causes of congestion."],
    [
      ["address an issue", "menangani suatu masalah", "Cities must address housing affordability before it worsens.", "NAWL"],
      ["play a pivotal role in", "memainkan peran penting dalam", "Mentorship plays a pivotal role in graduate retention.", "NAWL"],
      ["pose a threat to", "menimbulkan ancaman bagi", "Coastal erosion poses a threat to port infrastructure.", "NAWL"],
      ["yield significant results", "menghasilkan temuan signifikan", "The six-month pilot yielded significant results.", "NAWL"],
    ],
    "ex-pos-adj-adv-derivative", "modul-16-royal-order-adjectives",
    "writing", "Sisipkan 4 kolokasi AWL di atas ke dalam 1 paragraf opini akademis 120 kata.", "Tulis di Writing Pad",
    "vocabulary-mastery", "academic-word-list",
  ],
  [
    38, "stage-4", "C1",
    "Kohesi Esai, Argumen Bernuansa & Diskusi Seminar",
    "Merangkai argumen multi-paragraf dengan referensi kata ganti yang jernih, rantai leksikal, dan konsesi (admittedly/nonetheless).",
    "gi-15",
    "Kohesi tingkat C1 memakai rujukan halus (this trend, such measures, the former) dan konsesi seimbang, bukan menumpuk 'Moreover/Furthermore' tiap kalimat.",
    "Over-linking (menaruh konektor mekanis di awal setiap kalimat) justru menandai esai berhenti di Band 6.0.",
    "Hindari memakai 'Besides that,' atau 'In the other hand,' (yang baku 'On the other hand,' dan 'Furthermore,').",
    ["Admittedly, subway construction is costly; nonetheless, its lifecycle return is unmatched.", "Such measures alleviate peak traffic without penalizing low-income commuters."],
    [
      ["admittedly ... nonetheless", "memang ... namun demikian", "Admittedly, automation displaces routine roles; nonetheless, it creates new niches.", "NAWL"],
      ["a compelling argument", "argumen yang meyakinkan", "She presented a compelling argument for open-access journals.", "NAWL"],
      ["strike a balance between", "menjaga keseimbangan antara", "Regulators must strike a balance between privacy and innovation.", "NAWL"],
      ["far outweigh", "jauh melampaui", "Long-term health gains far outweigh the initial transition cost.", "NAWL"],
    ],
    "ex-exam-ielts-grammar-lexis", "modul-35-participle-clauses-register-mastery",
    "speaking", "Latih menyampaikan argumen pro-kontra bernuansa selama 90 detik memakai 'Admittedly... nonetheless'.", "Latih di Speaking Studio",
    "reading-writing-workshop", "cohesion-coherence-linking",
  ],

  // STAGE 5 (Units 39-46: Exam Specialization)
  [
    39, "stage-5", "C1",
    "IELTS Reading: T/F/NG, Matching Headings & Paraphrase",
    "Membedakan FALSE (bertentangan eksplisit) dari NOT GIVEN (tidak disebut) dan memetakan ide pokok paragraf di bawah tekanan waktu.",
    "gi-14",
    "TRUE = parafrase setara; FALSE = kontradiksi nyata dengan teks; NOT GIVEN = info tidak terkonfirmasi (jangan berasumsi dari pengetahuan luar).",
    "Kandidat sering memilih FALSE hanya karena pernyataan terdengar tidak logis, padahal teks sama sekali tidak membahasnya (NOT GIVEN).",
    "Hindari membaca seluruh bacaan kata per kata dari awal sebelum menandai kata kunci (nama, angka, istilah) pada soal.",
    ["Skim topic sentences for Matching Headings before scanning details.", "Watch qualifiers like 'solely', 'rarely', and 'predominantly' in T/F/NG."],
    [
      ["be attributed to", "disebabkan oleh / dikaitkan dengan", "The sharp decline was attributed to prolonged drought.", "EXAM"],
      ["contrary to popular belief", "berlawanan dengan anggapan umum", "Contrary to popular belief, timber resists fire via charring.", "EXAM"],
      ["account for", "menyumbang porsi sebesar", "Transport accounts for roughly a quarter of urban emissions.", "EXAM"],
      ["remain inconclusive", "masih belum konklusif", "Evidence regarding long-term dietary impact remains inconclusive.", "EXAM"],
    ],
    "ex-exam-ielts-grammar-lexis", "modul-35-participle-clauses-register-mastery",
    "writing", "Kerjakan simulasi IELTS Academic Reading di Hub Ujian dan audit soal T/F/NG yang keliru.", "Buka Writing Pad",
    "ielts-prep", "ielts-reading-question-types",
  ],
  [
    40, "stage-5", "C1",
    "IELTS Listening: Distractor, Self-Correction & Signposting",
    "Menangkap koreksi diri pembicara ('Oh wait, actually it's...') dan menjaga ketepatan ejaan serta batas kata (NO MORE THAN TWO WORDS).",
    "gi-13",
    "Gunakan 30 detik jeda untuk memprediksi kelas kata (Noun/Angka/Nama); dengarkan kata koreksi (actually, sorry, instead, originally).",
    "Kandidat sering berhenti menyimak setelah mendengar jawaban pertama, padahal 3 detik kemudian pembicara meralatnya.",
    "Hindari melanggar batas kata soal atau lupa akhiran -s jamak yang diucapkan samar pada akhir kata benda.",
    ["The tour was originally set for Tuesday, actually they moved it to Thursday.", "Always check plural -s and number spelling before transferring answers."],
    [
      ["originally scheduled for", "semula dijadwalkan untuk", "The briefing was originally scheduled for Room 204.", "EXAM"],
      ["as opposed to", "berbeda dengan / bukan", "Please register online, as opposed to submitting paper forms.", "EXAM"],
      ["turn out to be", "ternyata menjadi", "The main obstacle turned out to be soil drainage.", "EXAM"],
      ["on behalf of", "atas nama", "I am calling on behalf of the student housing office.", "EXAM"],
    ],
    "ex-exam-ielts-grammar-lexis", "modul-20-prepositions-hierarchy",
    "listening", "Selesaikan 1 sesi penuh IELTS Listening 4-Section di Studio Listening.", "Buka Studio Listening",
    "ielts-prep", "ielts-listening-traps-strategies",
  ],
  [
    41, "stage-5", "C1",
    "IELTS Writing: Task 1 Overview & Task 2 Essay Blueprint",
    "Menyusun Overview tren utama Task 1 (150+ kata) dan esai argumentatif Task 2 (250+ kata) berstruktur 4 paragraf presisi.",
    "gi-15",
    "Task 1: Intro (parafrase) + Overview (WAJIB, tanpa angka detail) + 2 Body (kelompokkan data). Task 2: Intro + 2 Body PEEL + Conclusion.",
    "Tanpa paragraf Overview yang jelas di Task 1, skor Task Achievement terkunci maksimal di Band 5.0.",
    "Hindari menulis esai Task 2 di bawah 250 kata atau memasukkan opini pribadi ke laporan grafik objektif Task 1.",
    ["Overall, wind and solar generation surged while coal output declined steadily.", "While remote work enhances flexibility, unchecked isolation can erode mentorship."],
    [
      ["witness a sharp surge", "mengalami lonjakan tajam", "Solar adoption witnessed a sharp surge between 2018 and 2024.", "EXAM"],
      ["level off", "mendatar / stabil setelah naik-turun", "Enrollment rose quickly before leveling off in 2022.", "EXAM"],
      ["a compelling case for", "alasan kuat yang mendukung", "Public health data presents a compelling case for green corridors.", "EXAM"],
      ["mitigate the adverse effects", "mengurangi dampak buruk", "Targeted subsidies can mitigate the adverse effects of fuel hikes.", "EXAM"],
    ],
    "ex-exam-ielts-grammar-lexis", "modul-31-conjunctions-transitions",
    "writing", "Tulis esai 250 kata IELTS Task 2 di Writing Pad dan cek estimasi heuristik 4 kriteria.", "Buka Writing Pad",
    "ielts-prep", "writing-task-2-argumentative-mastery",
  ],
  [
    42, "stage-5", "C1",
    "IELTS Speaking Part 1-3: AREA, Cue Card & Diskusi Analitis",
    "Menjawab lancar dengan formula AREA (Part 1), monolog 2 menit terstruktur (Part 2), dan diskusi abstrak (Part 3).",
    "gi-14",
    "Part 1: Answer -> Reason -> Example -> Alternative (3-4 kalimat). Part 2: 1 menit catatan 4 poin -> 2 menit bicara. Part 3: Perspektif sosial + masa depan.",
    "Jawaban 1 kalimat pendek ('Yes, I like coffee') membatasi bukti gramatika dan kosakata yang dibutuhkan penguji.",
    "Hindari menghafal skrip kaku kata per kata karena intonasi datar dan tidak nyambung dengan pertanyaan susulan.",
    ["Personally, I find podcasts invaluable because I can listen during my commute.", "Looking ahead, universities will likely blend in-person labs with online seminars."],
    [
      ["from my perspective", "dari sudut pandang saya", "From my perspective, practical internships bridge theory and work.", "EXAM"],
      ["what strikes me most is", "yang paling berkesan bagi saya adalah", "What strikes me most is how quiet the library remains.", "EXAM"],
      ["looking ahead", "melihat ke depan", "Looking ahead, lifelong upskilling will become routine.", "EXAM"],
      ["a double-edged sword", "pedang bermata dua (ada pro & kontra)", "Generative tools are a double-edged sword for new writers.", "EXAM"],
    ],
    "ex-exam-ielts-grammar-lexis", "modul-34-subjunctive-and-inversion",
    "speaking", "Rekam 1 sesi IELTS Speaking Cue Card + Part 3 di Speaking Studio.", "Buka Speaking Studio",
    "ielts-prep", "ielts-speaking-parts-1-2-3",
  ],
  [
    43, "stage-5", "C1",
    "TOEFL iBT 2026 Reading & Listening Adaptive (Band 1-6)",
    "Menguasai format resmi ETS 21 Januari 2026: Complete the Words, Read in Daily Life, Listen & Choose a Response, dan kuliah adaptif.",
    "gi-15",
    "TOEFL iBT 2026 (~90 mnt): Modul 1 menentukan jalur adaptif Modul 2 (Higher vs Lower). Skala Band 1.0-6.0 (0.5 step).",
    "Banyak materi lama masih melatih format 3 jam / 2019; format 2026 menuntut ketepatan awal di Modul 1 dan kecepatan kosakata kontekstual.",
    "Hindari mengabaikan petunjuk morfologi (akhiran kata benda/kerja/sifat) saat mengerjakan tugas baru Complete the Words.",
    ["Focus on high accuracy in Routing Module 1 to unlock the upper Band 5.0-6.0 path.", "In Listen & Choose a Response, focus on pragmatic intent, not literal word matching."],
    [
      ["infer from the context", "menyimpulkan dari konteks", "Readers must infer technical terms from the surrounding context.", "EXAM"],
      ["pragmatic intent", "maksud pragmatis pembicara", "Identify the speaker's pragmatic intent before choosing a reply.", "EXAM"],
      ["in light of", "mengingat / berdasarkan", "In light of the schedule change, lab hours were extended.", "EXAM"],
      ["corroborate a claim", "memperkuat suatu klaim", "Additional field samples corroborate the team's primary claim.", "EXAM"],
    ],
    "ex-exam-toefl-incomplete", "modul-22-clause-anatomy",
    "listening", "Latih respons singkat & kuliah kampus di Studio Listening untuk rute adaptif TOEFL 2026.", "Buka Studio Listening",
    "toefl-prep", "toefl-reading-advanced-strategies",
  ],
  [
    44, "stage-5", "C1",
    "TOEFL iBT 2026 Writing: Build a Sentence, Email & Academic Discussion",
    "Menguasai 3 tugas resmi Writing TOEFL iBT 2026: susun kalimat akurat, email kampus ringkas, dan diskusi akademik 10 menit.",
    "gi-14",
    "Build a Sentence (urutan sintaksis & klausa) + Write an Email (tujuan + 3 poin diminta + nada tepat) + Academic Discussion (100+ kata tajam).",
    "Format lama 30-menit Independent Essay dan Integrated Essay sudah dihapus sejak 21 Januari 2026; fokus kini ke presisi cepat.",
    "Hindari lupa menjawab salah satu dari 3 instruksi dalam Write an Email atau sekadar mengulang pendapat mahasiswa lain di Discussion.",
    ["While Maya raises a valid concern about cost, targeted grants can resolve that barrier.", "Could you confirm whether the lab extension applies to graduate assistants as well?"],
    [
      ["raise a valid point", "mengangkat poin yang valid", "While Alex raises a valid point, long-term data tells another story.", "EXAM"],
      ["I would appreciate it if you could", "saya sangat menghargai jika Anda dapat", "I would appreciate it if you could clarify the submission format.", "EXAM"],
      ["build upon this idea", "mengembangkan gagasan ini", "To build upon this idea, schools could pilot hybrid tutoring.", "EXAM"],
      ["with regard to", "berkenaan dengan", "I am writing with regard to next week's registration deadline.", "EXAM"],
    ],
    "ex-exam-toefl-incomplete", "modul-25-sentence-errors-elimination",
    "writing", "Praktik tugas Write an Email TOEFL 2026 di Writing Pad (tab Fondasi & Email).", "Buka Writing Pad",
    "toefl-prep", "integrated-writing-synthesis",
  ],
  [
    45, "stage-5", "C1",
    "TOEFL iBT 2026 Speaking: Listen & Repeat + Take an Interview",
    "Melatih memori kerja fonologis untuk pengulangan kalimat persis (Listen & Repeat) dan jawaban wawancara spontan (Take an Interview).",
    "gi-13",
    "Listen & Repeat: ulangi kalimat tanpa memotong akhiran -s/-ed dan jaga ritme stress. Take an Interview: jawab langsung + 1 alasan + 1 contoh konkret.",
    "Pelajar sering gagal di Listen & Repeat karena memproses kata satu per satu alih-alih mengelompokkan menjadi 2-3 frasa bermakna (chunking).",
    "Hindari berhenti diam terlalu lama di Take an Interview; mulai dengan kerangka singkat sambil menyusun contoh.",
    ["Group long sentences into meaningful thought chunks before repeating.", "Start interview answers with a clear stance, then anchor it with one concrete example."],
    [
      ["off the top of my head", "secara spontan yang langsung terlintas", "Off the top of my head, flexible schedules help commuters most.", "EXAM"],
      ["a concrete example", "contoh yang konkret", "To give a concrete example, our campus clinic cut wait times in half.", "EXAM"],
      ["it boils down to", "intinya bermuara pada", "Ultimately, it boils down to consistent daily habits.", "EXAM"],
      ["that being said", "meskipun begitu", "That being said, face-to-face teamwork still matters for complex projects.", "EXAM"],
    ],
    "ex-exam-toefl-incomplete", "modul-33-noun-clauses-embedded-questions",
    "speaking", "Latih tab TOEFL 2026 (Listen & Repeat + Interview) di Speaking Studio.", "Buka Speaking Studio",
    "toefl-prep", "toefl-speaking-tasks-mastery",
  ],
  [
    46, "stage-5", "C1",
    "TOEFL ITP: Structure & Written Expression (SWE Part A & B)",
    "Memindai 40 soal SWE TOEFL ITP (skor 31-68 / total 310-677) untuk syarat beasiswa LPDP, CPNS, dan kelulusan kampus Indonesia.",
    "gi-15",
    "Part A (15 soal Incomplete): cek Subject + Finite Verb + Connector dulu. Part B (25 soal Error [A]-[D]): cek SVA, Parallel, Word Form, Article, Preposition.",
    "TOEFL ITP adalah tes kertas/CBT domestik yang berbeda total dengan TOEFL iBT 2026, namun tetap wajib di banyak kampus & BUMN Indonesia.",
    "Hindari menerjemahkan seluruh kalimat panjang TOEFL ITP sebelum memetakan struktur Subjek-Predikat-Konektor.",
    ["Count clauses first: two clauses always require exactly one connector.", "In Part B Error Recognition, inspect word form (-tion vs -tive) and subject-verb agreement."],
    [
      ["be composed of", "terdiri atas", "The committee is composed of seven independent scholars.", "EXAM"],
      ["distinguish A from B", "membedakan A dari B", "Fossil records help scientists distinguish early species from modern ones.", "EXAM"],
      ["not until", "baru setelah... (pemicu inversi)", "Not until 1928 did Fleming publish his findings on penicillin.", "EXAM"],
      ["so ... that", "begitu ... sehingga", "The signal was so faint that early receivers missed it.", "EXAM"],
    ],
    "ex-exam-toefl-error-recognition", "modul-24-subject-verb-agreement-advanced",
    "writing", "Uji kemampuanmu di Baterai TOEFL ITP SWE (40 Soal) di Hub Ujian.", "Buka Writing Pad",
    "toefl-itp-prep", "toefl-itp-blueprint-and-scoring-strategy",
  ],
];

export const MASTERY_UNITS: MasteryUnit[] = RAW_MASTERY_UNITS.map((row) => {
  const [
    unitNumber,
    stageId,
    cefr,
    title,
    canDo,
    gradedInputId,
    formula,
    l1Contrast,
    forbiddenTrap,
    examples,
    chunks,
    exerciseTopicId,
    referenceModuleId,
    outputMode,
    outputPrompt,
    outputCta,
    referenceTrackSlug,
    referenceLessonSlug,
  ] = row;

  const id = `u${String(unitNumber).padStart(2, "0")}`;
  return {
    id,
    unitNumber,
    stageId,
    cefr,
    title,
    canDo,
    estimatedMinutes: 25,
    gradedInputId,
    formFocus: {
      formula,
      l1Contrast,
      forbiddenTrap,
      examples,
    },
    lexicalChunks: chunks.map(([chunk, meaningId, example, band], idx) => ({
      id: `chunk-${id}-${idx + 1}`,
      chunk,
      meaningId,
      example,
      band,
    })),
    exerciseTopicId,
    referenceModuleId,
    referenceTrackSlug,
    referenceLessonSlug,
    outputTask: {
      mode: outputMode,
      prompt: outputPrompt,
      ctaLabel: outputCta,
    },
  };
});

export function getMasteryUnitById(id: string | null | undefined): MasteryUnit | undefined {
  if (!id) return undefined;
  return MASTERY_UNITS.find((u) => u.id === id);
}

export function getMasteryStageById(id: MasteryStageId): MasteryStageMeta | undefined {
  return MASTERY_STAGES.find((s) => s.id === id);
}

export function getUnitsForStage(stageId: MasteryStageId): MasteryUnit[] {
  return MASTERY_UNITS.filter((u) => u.stageId === stageId);
}

/**
 * Returns the unique list of Exercise topic IDs aligned with a curriculum stage's units.
 */
export function getAlignedExerciseTopicIdsForStage(stageId: MasteryStageId): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const unit of getUnitsForStage(stageId)) {
    if (!seen.has(unit.exerciseTopicId)) {
      seen.add(unit.exerciseTopicId);
      out.push(unit.exerciseTopicId);
    }
  }
  return out;
}

/**
 * Returns all curriculum Mastery Units aligned to a specific Exercise topic.
 */
export function getMasteryUnitsForExerciseTopic(topicId: string): MasteryUnit[] {
  return MASTERY_UNITS.filter((u) => u.exerciseTopicId === topicId);
}

/**
 * Returns the curriculum stages evaluated by a specific Assessment battery.
 */
export function getStagesForAssessmentBattery(batteryId: string): MasteryStageMeta[] {
  return MASTERY_STAGES.filter(
    (s) => s.gateBatteryId === batteryId || s.alignedBatteryIds.includes(batteryId),
  );
}
