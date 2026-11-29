export interface IndonesianPrioritySound {
  id: string;
  contrastLabel: string;
  priorityTag: "Tinggi" | "Kritis";
  whyHardForIndonesian: string;
  mouthTip: string;
  minimalPairs: Array<[string, string]>;
  practiceSentence: string;
}

export interface WordStressRule {
  id: string;
  title: string;
  rule: string;
  examples: Array<{ word: string; stressGuide: string; noteId: string }>;
}

export interface ConnectedSpeechPattern {
  id: string;
  category: string;
  writtenForm: string;
  naturalSound: string;
  explanationId: string;
  sampleSentence: string;
}

export interface Fluency432Topic {
  id: string;
  cefr: "A2" | "B1" | "B2";
  title: string;
  promptId: string;
  bullets: [string, string, string];
}

export const INDONESIAN_PRIORITY_SOUNDS: IndonesianPrioritySound[] = [
  {
    id: "id-vowel-length",
    contrastLabel: "/iː/ (panjang tegang) vs /ɪ/ (pendek rileks)",
    priorityTag: "Kritis",
    whyHardForIndonesian: "Bahasa Indonesia hanya punya satu bunyi 'i'. Menyamakan panjang vokal membuat 'live' terdengar seperti 'leave' dan 'sheet' seperti kata kasar.",
    mouthTip: "Untuk /iː/, tarik sudut bibir seperti tersenyum lebar dan tahan sedikit lebih lama. Untuk /ɪ/, lemaskan rahang dan ucapkan singkat mendekati 'e' samar.",
    minimalPairs: [
      ["sheep", "ship"],
      ["leave", "live"],
      ["seat", "sit"],
      ["feel", "fill"],
    ],
    practiceSentence: "Please leave your green seat before the big ship leaves.",
  },
  {
    id: "id-ae-e",
    contrastLabel: "/æ/ (mulut lebar) vs /e/ (tengah)",
    priorityTag: "Kritis",
    whyHardForIndonesian: "Bahasa Indonesia tidak memiliki bunyi /æ/, sehingga 'bad/bed' dan 'man/men' sering terucap identik.",
    mouthTip: "Untuk /æ/, turunkan rahang lebih rendah seperti mau mengucapkan 'a' sambil menarik lidah ke depan.",
    minimalPairs: [
      ["bad", "bed"],
      ["man", "men"],
      ["pan", "pen"],
      ["sad", "said"],
    ],
    practiceSentence: "The sad man left his black bag on the red bed.",
  },
  {
    id: "id-f-v-p",
    contrastLabel: "/f/ & /v/ (gigi-bibir) vs /p/ (dua bibir)",
    priorityTag: "Kritis",
    whyHardForIndonesian: "Sebagian penutur Indonesia mengganti /f/ dan /v/ dengan /p/ sehingga 'very' terdengar 'peri' dan 'fan' terdengar 'pan'.",
    mouthTip: "Sentuhkan gigi atas ke bibir bawah dengan lembut. Untuk /f/, hembuskan napas tanpa getar tenggorokan; untuk /v/, getarkan pita suara.",
    minimalPairs: [
      ["fan", "pan"],
      ["very", "berry"],
      ["fast", "past"],
      ["save", "safe"],
    ],
    practiceSentence: "Five very fast vans drove past the fresh coffee shop.",
  },
  {
    id: "id-th-td",
    contrastLabel: "/θ/ & /ð/ (ujung lidah di gigi) vs /t/ & /d/",
    priorityTag: "Tinggi",
    whyHardForIndonesian: "Karena bunyi 'th' tidak ada di bahasa Indonesia, 'think' sering terucap 'tink' dan 'they' menjadi 'dey'.",
    mouthTip: "Jepit ujung lidah dengan sangat ringan di antara gigi atas dan bawah lalu hembuskan udara (/θ/ tanpa getar, /ð/ dengan getar).",
    minimalPairs: [
      ["think", "tink"],
      ["three", "tree"],
      ["they", "day"],
      ["thank", "tank"],
    ],
    practiceSentence: "They think that these three theories matter this Thursday.",
  },
  {
    id: "id-sh-s",
    contrastLabel: "/ʃ/ (bulat ke depan) vs /s/ (tipis tajam)",
    priorityTag: "Tinggi",
    whyHardForIndonesian: "Bunyi 'sh' sering mendatar menjadi 's', membuat 'she' terdengar seperti 'see' dan 'short' seperti 'sort'.",
    mouthTip: "Majukan bibir membentuk corong bulat kecil (seperti memberi isyarat diam 'ssshh') dan naikkan bagian tengah lidah.",
    minimalPairs: [
      ["she", "see"],
      ["short", "sort"],
      ["wash", "was"],
      ["cash", "cass"],
    ],
    practiceSentence: "She should show the fresh shoes inside the small shop.",
  },
  {
    id: "id-aspiration",
    contrastLabel: "Aspirasi Awal /pʰ, tʰ, kʰ/ vs /b, d, g/",
    priorityTag: "Tinggi",
    whyHardForIndonesian: "Konsonan /p, t, k/ di bahasa Indonesia diucapkan tanpa hembusan udara, sehingga 'pin' sering terdengar seperti 'bin' di telinga penutur asli.",
    mouthTip: "Taruh selembar tisu di depan mulut saat mengucapkan 'paper, time, coffee', lalu pastikan tisu sedikit bergerak oleh letupan udara.",
    minimalPairs: [
      ["pin", "bin"],
      ["time", "dime"],
      ["coat", "goat"],
      ["pack", "back"],
    ],
    practiceSentence: "Take ten clean cups and put two cold coffees on the table.",
  },
  {
    id: "id-final-clusters",
    contrastLabel: "Gugus Konsonan Akhir (-st, -kt, -nd, -s, -ed)",
    priorityTag: "Kritis",
    whyHardForIndonesian: "Suku kata Indonesia jarang berakhir dengan 2-3 konsonan, sehingga akhiran jamak -s dan lampau -ed sering terpotong ('work' alih-alih 'worked').",
    mouthTip: "Jangan hilangkan konsonan terakhir; lepaskan ujung lidah dengan cepat dan ringan tanpa menambah bunyi 'e' tambahan di belakangnya.",
    minimalPairs: [
      ["work", "worked"],
      ["test", "tests"],
      ["ask", "asked"],
      ["fact", "facts"],
    ],
    practiceSentence: "She checked the latest facts and asked three sharp questions.",
  },
];

export const WORD_STRESS_RULES: WordStressRule[] = [
  {
    id: "stress-noun-verb",
    title: "Kata 2 Suku Kata: Noun (Awal) vs Verb (Akhir)",
    rule: "Banyak pasangan kata 2 suku kata berubah fungsi hanya dari tekanan suku kata: Kata Benda ditekan di suku kata PERTAMA, Kata Kerja di suku kata KEDUA.",
    examples: [
      { word: "REcord (n) vs reCORD (v)", stressGuide: "RE-cord / re-CORD", noteId: "catatan/rekaman vs merekam" },
      { word: "PREsent (n) vs preSENT (v)", stressGuide: "PRE-sent / pre-SENT", noteId: "hadiah vs mempresentasikan" },
      { word: "PROgress (n) vs proGRESS (v)", stressGuide: "PRO-gress / pro-GRESS", noteId: "kemajuan vs berkembang" },
    ],
  },
  {
    id: "stress-tion-ic",
    title: "Akhiran -tion, -sion, -ic: Tekan 1 Suku Kata Sebelumnya",
    rule: "Hampir selalu tanpa pengecualian, tekanan jatuh tepat pada suku kata sebelum akhiran -tion, -sion, atau -ic.",
    examples: [
      { word: "in-for-MA-tion", stressGuide: "MA ditekan", noteId: "bukan IN-formation" },
      { word: "e-co-NO-mic", stressGuide: "NO ditekan", noteId: "bukan E-co-no-mic" },
      { word: "de-CI-sion", stressGuide: "CI ditekan", noteId: "bukan DE-ci-sion" },
    ],
  },
  {
    id: "stress-ity-logy",
    title: "Akhiran -ity, -logy, -graphy: Tekan 2 Suku Kata Sebelumnya",
    rule: "Kata akademis berakhiran -ity, -logy, -graphy menarik tekanan ke suku kata ketiga dari belakang.",
    examples: [
      { word: "u-ni-VER-si-ty", stressGuide: "VER ditekan", noteId: "vokal lain menjadi cepat & ringan" },
      { word: "tech-NO-lo-gy", stressGuide: "NO ditekan", noteId: "irama khas bahasa akademis" },
      { word: "pho-TO-gra-phy", stressGuide: "TO ditekan", noteId: "bandingkan dengan PHO-to-graph" },
    ],
  },
  {
    id: "stress-compound",
    title: "Kata Benda Majemuk (Compound Nouns)",
    rule: "Pada gabungan dua kata benda, tekanan utama jatuh pada kata PERTAMA agar tidak tertukar dengan frasa sifat biasa.",
    examples: [
      { word: "GREENhouse vs green HOUSE", stressGuide: "GREEN-house", noteId: "rumah kaca vs rumah berwarna hijau" },
      { word: "NOTEbook / AIRport", stressGuide: "NOTE-book / AIR-port", noteId: "kata pertama lebih tinggi dan panjang" },
    ],
  },
  {
    id: "stress-sentence-rhythm",
    title: "Irama Kalimat: Content Words vs Function Words",
    rule: "Bahasa Inggris berirama stress-timed: tekankan kata bermakna (Noun, Main Verb, Adj, Adv) dan perpendek kata fungsi (to, of, for, the, can) menjadi bunyi schwa /ə/.",
    examples: [
      { word: "I WANT to GO to the LI-bra-ry.", stressGuide: "WANT / GO / LI", noteId: "to & the diucapkan singkat 'tə / ðə'" },
      { word: "SHE has WORKED HERE for FIVE YEARS.", stressGuide: "WORKED / FIVE / YEARS", noteId: "has & for menjadi sangat ringan" },
    ],
  },
  {
    id: "stress-intonation",
    title: "Intonasi Pertanyaan: Naik (Yes/No) vs Turun (5W1H)",
    rule: "Pertanyaan Yes/No biasanya naik di akhir, sedangkan pertanyaan informasi 5W1H turun di akhir agar terdengar mantap dan alami.",
    examples: [
      { word: "Are you READY? (naik)", stressGuide: "Nada naik di REA-dy", noteId: "meminta konfirmasi ya/tidak" },
      { word: "Where do you LIVE? (turun)", stressGuide: "Nada turun di LIVE", noteId: "meminta informasi spesifik" },
    ],
  },
];

export const CONNECTED_SPEECH_PATTERNS: ConnectedSpeechPattern[] = [
  {
    id: "cs-linking",
    category: "Consonant-to-Vowel Linking",
    writtenForm: "pick it up / check it out",
    naturalSound: "pi-ki-tup / che-ki-tout",
    explanationId: "Konsonan akhir kata pertama langsung menyambung mulus ke vokal awal kata berikutnya tanpa jeda putus.",
    sampleSentence: "Could you pick it up and check it out before noon?",
  },
  {
    id: "cs-weak-forms",
    category: "Weak Forms (Schwa /ə/)",
    writtenForm: "cup of tea / good for you / want to go",
    naturalSound: "cup-əv tea / good fər you / wan-tə go",
    explanationId: "Preposisi dan auxiliary (of, for, to, can, at) melemah di percakapan cepat. Memahami ini krusial untuk Listening IELTS & TOEFL.",
    sampleSentence: "A cup of warm tea is good for you at the end of the day.",
  },
  {
    id: "cs-assimilation",
    category: "Assimilation (Penggabungan Bunyi)",
    writtenForm: "did you / would you / don't you",
    naturalSound: "did-ja / woud-ja / don-cha",
    explanationId: "Bunyi /d/ atau /t/ bertemu /j/ (you) menyatu menjadi bunyi /dʒ/ atau /tʃ/ di audio kuliah maupun percakapan kampus.",
    sampleSentence: "Did you finish the draft, or would you like an extra day?",
  },
  {
    id: "cs-elision",
    category: "Elision (Peleburan /t/ & /d/)",
    writtenForm: "next day / last night / must be",
    naturalSound: "nex day / las night / mus be",
    explanationId: "Di antara dua konsonan dalam ucapan cepat, /t/ atau /d/ sering sangat samar; otak pendengar mengenalinya dari konteks tata bahasa.",
    sampleSentence: "The next day must be calmer than last night.",
  },
  {
    id: "cs-flapping",
    category: "American Flap T (/ɾ/)",
    writtenForm: "water / better / city / get it",
    naturalSound: "wa-der / be-der / ci-dy / ge-dit",
    explanationId: "Dalam aksen Amerika (TOEFL), huruf 't' di antara dua vokal tanpa tekanan terdengar seperti ketukan 'd' ringan cepat.",
    sampleSentence: "Better water filtration makes a big difference in every city.",
  },
  {
    id: "cs-chunking",
    category: "Thought-Group Chunking",
    writtenForm: "Pause between meaning phrases, not every word",
    naturalSound: "[In my opinion,] / [daily reading] / [builds natural fluency.]",
    explanationId: "Berhenti sejenak di batas frasa makna membuat bicara jauh lebih jelas dan berwibawa daripada bicara cepat tanpa jeda.",
    sampleSentence: "In my opinion, reading twenty minutes daily builds natural fluency.",
  },
];

export const FLUENCY_432_TOPICS: Fluency432Topic[] = [
  {
    id: "f432-morning",
    cefr: "A2",
    title: "My Typical Weekday Morning",
    promptId: "Ceritakan rutinitas pagimu dari bangun tidur hingga mulai belajar atau bekerja.",
    bullets: [
      "Jam berapa bangun dan apa kebiasaan pertama yang dilakukan?",
      "Bagaimana kamu berangkat atau menyiapkan ruang kerjamu?",
      "Satu hal kecil yang membuat pagimu lebih produktif.",
    ],
  },
  {
    id: "f432-trip",
    cefr: "A2",
    title: "A Memorable Short Trip",
    promptId: "Ceritakan perjalanan singkat atau liburan berkesan menggunakan Past Simple.",
    bullets: [
      "Ke mana kamu pergi dan bersama siapa?",
      "Kejadian menarik atau tak terduga apa yang terjadi di sana?",
      "Mengapa pengalaman itu masih kamu ingat sampai sekarang?",
    ],
  },
  {
    id: "f432-skill",
    cefr: "B1",
    title: "A Skill I Want to Master This Year",
    promptId: "Jelaskan satu keterampilan yang sedang kamu pelajari dan rencanamu 6 bulan ke depan.",
    bullets: [
      "Keterampilan apa yang kamu pilih dan kenapa penting?",
      "Bagaimana caramu berlatih setiap minggu saat ini?",
      "Dampak apa yang kamu harapkan setelah menguasainya?",
    ],
  },
  {
    id: "f432-tech",
    cefr: "B1",
    title: "How Technology Changed the Way I Study",
    promptId: "Bandingkan cara belajarmu dulu (used to) dan sekarang dengan perangkat digital.",
    bullets: [
      "Alat belajar apa yang paling membantumu hari ini?",
      "Apa tantangan terbesar (misalnya distraksi) dan cara mengatasinya?",
      "Apakah belajar daring lebih efektif daripada kelas tatap muka menurutmu?",
    ],
  },
  {
    id: "f432-city",
    cefr: "B2",
    title: "Making Public Transport Better in My City",
    promptId: "Berikan pandangan terstruktur tentang transportasi umum di kotamu saat ini.",
    bullets: [
      "Apa masalah utama mobilitas harian di kotamu?",
      "Satu perbaikan konkret apa yang paling cepat terasa manfaatnya?",
      "Bagaimana dampaknya terhadap lingkungan dan ekonomi warga?",
    ],
  },
  {
    id: "f432-work",
    cefr: "B2",
    title: "Remote Work vs Office Collaboration",
    promptId: "Diskusikan kelebihan dan kelemahan kerja jarak jauh bagi profesional muda.",
    bullets: [
      "Mengapa banyak karyawan menyukai jadwal kerja fleksibel?",
      "Apa risiko kerja jarak jauh terhadap bimbingan dan kerja tim?",
      "Model kerja hibrida seperti apa yang paling seimbang menurutmu?",
    ],
  },
];
