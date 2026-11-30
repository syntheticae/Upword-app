import { emitStudyVaultDirty, UPWORD_STORAGE_KEYS } from "../lib/storageKeys";

export type VocabFreqBand = "NGSL-1K" | "NGSL-2K" | "NGSL-3K" | "AWL" | "MID-6K";

export interface VocabSizeItem {
  id: string;
  band: VocabFreqBand;
  word: string;
  contextSentence: string;
  options: [string, string, string, string];
  correctMeaningId: string;
}

export interface VocabSizeResult {
  rawCorrect: number;
  total: number;
  estimatedWordFamilies: number;
  estimatedCefrLexis: "A1" | "A2" | "B1" | "B2" | "C1";
  bandBreakdown: Array<{ band: VocabFreqBand; correct: number; total: number }>;
  recommendationId: string;
  completedAt: string;
}

export const VOCAB_SIZE_ITEMS: VocabSizeItem[] = [
  // NGSL-1K (5 canonical items)
  {
    id: "vs-1k-1",
    band: "NGSL-1K",
    word: "improve",
    contextSentence: "Daily reading helps you improve your writing speed.",
    options: ["memperbaiki / meningkatkan", "menghapus", "menunda", "meminjam"],
    correctMeaningId: "memperbaiki / meningkatkan",
  },
  {
    id: "vs-1k-2",
    band: "NGSL-1K",
    word: "decide",
    contextSentence: "We need to decide the meeting schedule before noon.",
    options: ["mengingat", "memutuskan", "menyembunyikan", "membayar"],
    correctMeaningId: "memutuskan",
  },
  {
    id: "vs-1k-3",
    band: "NGSL-1K",
    word: "available",
    contextSentence: "Are any quiet study rooms available on the second floor?",
    options: ["terlambat", "tersedia", "berbahaya", "kosong melompong"],
    correctMeaningId: "tersedia",
  },
  {
    id: "vs-1k-4",
    band: "NGSL-1K",
    word: "require",
    contextSentence: "Most scholarships require an official English score.",
    options: ["menolak", "mensyaratkan / memerlukan", "mempercepat", "menjelaskan"],
    correctMeaningId: "mensyaratkan / memerlukan",
  },
  {
    id: "vs-1k-5",
    band: "NGSL-1K",
    word: "avoid",
    contextSentence: "Drivers try to avoid main avenues during peak rain.",
    options: ["menghindari", "mengunjungi", "merayakan", "memperbaiki"],
    correctMeaningId: "menghindari",
  },

  // NGSL-2K (5 canonical items)
  {
    id: "vs-2k-1",
    band: "NGSL-2K",
    word: "reliable",
    contextSentence: "Commuters prefer reliable train schedules over cheap fares.",
    options: ["dapat diandalkan", "mudah rusak", "sangat mahal", "tidak pasti"],
    correctMeaningId: "dapat diandalkan",
  },
  {
    id: "vs-2k-2",
    band: "NGSL-2K",
    word: "maintain",
    contextSentence: "It takes effort to maintain a daily vocabulary habit.",
    options: ["mempertahankan / merawat", "menghancurkan", "mengabaikan", "menggandakan"],
    correctMeaningId: "mempertahankan / merawat",
  },
  {
    id: "vs-2k-3",
    band: "NGSL-2K",
    word: "gradually",
    contextSentence: "Her spoken fluency improved gradually over six months.",
    options: ["secara tiba-tiba", "secara bertahap", "secara rahasia", "secara kebetulan"],
    correctMeaningId: "secara bertahap",
  },
  {
    id: "vs-2k-4",
    band: "NGSL-2K",
    word: "obstacle",
    contextSentence: "Unclear pronunciation can be a major obstacle in meetings.",
    options: ["hadiah", "hambatan / rintangan", "kesempatan", "panduan"],
    correctMeaningId: "hambatan / rintangan",
  },
  {
    id: "vs-2k-5",
    band: "NGSL-2K",
    word: "purchase",
    contextSentence: "Students can purchase discounted transit passes online.",
    options: ["membeli", "menjual kembali", "meminjamkan", "memperbaiki"],
    correctMeaningId: "membeli",
  },

  // NGSL-3K (5 canonical items)
  {
    id: "vs-3k-1",
    band: "NGSL-3K",
    word: "scarce",
    contextSentence: "Clean drinking water becomes scarce during long droughts.",
    options: ["melimpah ruah", "langka / terbatas", "sangat murah", "mudah ditemukan"],
    correctMeaningId: "langka / terbatas",
  },
  {
    id: "vs-3k-2",
    band: "NGSL-3K",
    word: "prolonged",
    contextSentence: "Prolonged exposure to loud noise can harm hearing.",
    options: ["berkepanjangan / berlarut-larut", "sangat singkat", "terjadwal rapi", "tidak terasa"],
    correctMeaningId: "berkepanjangan / berlarut-larut",
  },
  {
    id: "vs-3k-3",
    band: "NGSL-3K",
    word: "reluctant",
    contextSentence: "Many shoppers were reluctant to share personal phone numbers.",
    options: ["sangat antusias", "enggan / ragu-ragu", "terpaksa setuju", "tidak peduli"],
    correctMeaningId: "enggan / ragu-ragu",
  },
  {
    id: "vs-3k-4",
    band: "NGSL-3K",
    word: "consequence",
    contextSentence: "Skipping sleep before an exam has a clear consequence on recall.",
    options: ["persiapan awal", "akibat / konsekuensi", "keuntungan tambahan", "pengecualian"],
    correctMeaningId: "akibat / konsekuensi",
  },
  {
    id: "vs-3k-5",
    band: "NGSL-3K",
    word: "adequate",
    contextSentence: "Make sure the classroom has adequate lighting for reading.",
    options: ["berlebihan", "memadai / cukup", "sangat minim", "ketinggalan zaman"],
    correctMeaningId: "memadai / cukup",
  },

  // AWL (5 canonical items)
  {
    id: "vs-awl-1",
    band: "AWL",
    word: "coherent",
    contextSentence: "A band 8 essay presents a coherent line of reasoning.",
    options: ["runtut dan logis", "terpotong-potong", "terlalu singkat", "bersifat emosional"],
    correctMeaningId: "runtut dan logis",
  },
  {
    id: "vs-awl-2",
    band: "AWL",
    word: "allocate",
    contextSentence: "Universities must allocate funds between labs and libraries.",
    options: ["mengalokasikan / membagi", "membekukan", "meminjam", "menghapuskan"],
    correctMeaningId: "mengalokasikan / membagi",
  },
  {
    id: "vs-awl-3",
    band: "AWL",
    word: "empirical",
    contextSentence: "The report rests on empirical data from twelve clinics.",
    options: ["berdasarkan pengamatan/bukti nyata", "sekadar khayalan", "bersifat turun-temurun", "tanpa pengujian"],
    correctMeaningId: "berdasarkan pengamatan/bukti nyata",
  },
  {
    id: "vs-awl-4",
    band: "AWL",
    word: "fluctuate",
    contextSentence: "Fuel prices tend to fluctuate sharply across global markets.",
    options: ["naik-turun tidak tetap", "diam sepenuhnya", "selalu turun", "menghilang"],
    correctMeaningId: "naik-turun tidak tetap",
  },
  {
    id: "vs-awl-5",
    band: "AWL",
    word: "underlying",
    contextSentence: "Policies should address the underlying causes of urban traffic.",
    options: ["yang mendasari / tersembunyi di akar", "yang tampak di permukaan", "yang paling baru", "yang tidak relevan"],
    correctMeaningId: "yang mendasari / tersembunyi di akar",
  },

  // MID-6K (5 canonical items)
  {
    id: "vs-6k-1",
    band: "MID-6K",
    word: "mitigate",
    contextSentence: "Mangrove restoration helps mitigate coastal flooding risks.",
    options: ["memperparah", "mengurangi dampak buruk / memitigasi", "memindahkan lokasi", "menunda keputusan"],
    correctMeaningId: "mengurangi dampak buruk / memitigasi",
  },
  {
    id: "vs-6k-2",
    band: "MID-6K",
    word: "ubiquitous",
    contextSentence: "QR code payments have become ubiquitous across Indonesian cities.",
    options: ["sangat langka", "ada di mana-mana / lumrah", "dilarang keras", "hanya untuk ahli"],
    correctMeaningId: "ada di mana-mana / lumrah",
  },
  {
    id: "vs-6k-3",
    band: "MID-6K",
    word: "corroborate",
    contextSentence: "Independent soil tests corroborate the geologist's early findings.",
    options: ["membantah keras", "memperkuat / mengonfirmasi bukti", "menyalin ulang", "mengabaikan"],
    correctMeaningId: "memperkuat / mengonfirmasi bukti",
  },
  {
    id: "vs-6k-4",
    band: "MID-6K",
    word: "alleviate",
    contextSentence: "Expanded bus lanes can alleviate peak-hour stress for commuters.",
    options: ["meringankan / meredakan", "memicu konflik", "mengukur ulang", "memperpanjang"],
    correctMeaningId: "meringankan / meredakan",
  },
  {
    id: "vs-6k-5",
    band: "MID-6K",
    word: "inadvertently",
    contextSentence: "Rushing the draft may inadvertently introduce factual errors.",
    options: ["dengan sengaja", "secara tidak sengaja", "dengan sangat teliti", "secara resmi"],
    correctMeaningId: "secara tidak sengaja",
  },
];

// Extended curated pool (+35 items = 60 total, 12 per band) so repeat tests stay fresh
export const VOCAB_SIZE_EXTRA_ITEMS: VocabSizeItem[] = [
  // NGSL-1K (+7)
  {
    id: "vs-1k-6",
    band: "NGSL-1K",
    word: "encourage",
    contextSentence: "Mentors encourage learners to speak without fearing small mistakes.",
    options: ["mendorong / menyemangati", "melarang keras", "menghentikan", "memaksa diam"],
    correctMeaningId: "mendorong / menyemangati",
  },
  {
    id: "vs-1k-7",
    band: "NGSL-1K",
    word: "compare",
    contextSentence: "Always compare two sources before citing a statistic.",
    options: ["membandingkan", "menggabungkan", "menyembunyikan", "memindahkan"],
    correctMeaningId: "membandingkan",
  },
  {
    id: "vs-1k-8",
    band: "NGSL-1K",
    word: "reduce",
    contextSentence: "Turning off idle lights can reduce monthly electricity costs.",
    options: ["mengurangi / menurunkan", "melipatgandakan", "menyimpan", "mengganti"],
    correctMeaningId: "mengurangi / menurunkan",
  },
  {
    id: "vs-1k-9",
    band: "NGSL-1K",
    word: "achieve",
    contextSentence: "Consistent daily practice helps you achieve a higher IELTS band.",
    options: ["mencapai / meraih", "melepaskan", "mengeluh", "meminjam"],
    correctMeaningId: "mencapai / meraih",
  },
  {
    id: "vs-1k-10",
    band: "NGSL-1K",
    word: "provide",
    contextSentence: "The syllabus will provide sample essays for every writing task.",
    options: ["menyediakan / memberikan", "menarik kembali", "menghitung", "memotong"],
    correctMeaningId: "menyediakan / memberikan",
  },
  {
    id: "vs-1k-11",
    band: "NGSL-1K",
    word: "prepare",
    contextSentence: "Candidates should prepare their speaking notes two weeks ahead.",
    options: ["mempersiapkan", "membatalkan", "melupakan", "mengkritik"],
    correctMeaningId: "mempersiapkan",
  },
  {
    id: "vs-1k-12",
    band: "NGSL-1K",
    word: "contain",
    contextSentence: "Each chapter contains ten short grammar checkpoints.",
    options: ["berisi / mengandung", "menghapus", "memecahkan", "menolak"],
    correctMeaningId: "berisi / mengandung",
  },

  // NGSL-2K (+7)
  {
    id: "vs-2k-6",
    band: "NGSL-2K",
    word: "essential",
    contextSentence: "Clear topic sentences are essential for high essay coherence.",
    options: ["sangat penting / esensial", "tidak perlu", "bersifat sementara", "sulit diakses"],
    correctMeaningId: "sangat penting / esensial",
  },
  {
    id: "vs-2k-7",
    band: "NGSL-2K",
    word: "persuade",
    contextSentence: "Strong evidence helps persuade readers to accept your argument.",
    options: ["meyakinkan / membujuk", "membingungkan", "menghindari", "menunda"],
    correctMeaningId: "meyakinkan / membujuk",
  },
  {
    id: "vs-2k-8",
    band: "NGSL-2K",
    word: "temporary",
    contextSentence: "The library closed one wing for temporary roof repairs.",
    options: ["sementara", "permanen selamanya", "sangat kuno", "berbahaya"],
    correctMeaningId: "sementara",
  },
  {
    id: "vs-2k-9",
    band: "NGSL-2K",
    word: "accurate",
    contextSentence: "Translators strive for accurate wording rather than literal copies.",
    options: ["akurat / tepat", "asal-asalan", "terlalu panjang", "samar-samar"],
    correctMeaningId: "akurat / tepat",
  },
  {
    id: "vs-2k-10",
    band: "NGSL-2K",
    word: "contribute",
    contextSentence: "Small daily study blocks contribute significantly to long-term fluency.",
    options: ["berkontribusi / menyumbang", "menghalangi", "mengurangi nilai", "mengakhiri"],
    correctMeaningId: "berkontribusi / menyumbang",
  },
  {
    id: "vs-2k-11",
    band: "NGSL-2K",
    word: "estimate",
    contextSentence: "Engineers estimate the bridge project will finish in eighteen months.",
    options: ["memperkirakan / menaksir", "memastikan mutlak", "menolak keras", "menyembunyikan"],
    correctMeaningId: "memperkirakan / menaksir",
  },
  {
    id: "vs-2k-12",
    band: "NGSL-2K",
    word: "flexible",
    contextSentence: "Remote classes offer a flexible schedule for working students.",
    options: ["fleksibel / luwes", "kaku dan ketat", "sangat lambat", "terlalu sempit"],
    correctMeaningId: "fleksibel / luwes",
  },

  // NGSL-3K (+7)
  {
    id: "vs-3k-6",
    band: "NGSL-3K",
    word: "inevitable",
    contextSentence: "Some accent variation is inevitable when learning a second language.",
    options: ["tak terelakkan / pasti terjadi", "mustahil terjadi", "mudah dihindari", "sangat jarang"],
    correctMeaningId: "tak terelakkan / pasti terjadi",
  },
  {
    id: "vs-3k-7",
    band: "NGSL-3K",
    word: "comprehensive",
    contextSentence: "The handbook offers a comprehensive guide to all sixteen tenses.",
    options: ["menyeluruh / komprehensif", "terlalu singkat", "tidak lengkap", "membingungkan"],
    correctMeaningId: "menyeluruh / komprehensif",
  },
  {
    id: "vs-3k-8",
    band: "NGSL-3K",
    word: "vulnerable",
    contextSentence: "Coastal farms remain vulnerable to sudden saltwater intrusion.",
    options: ["rentan / mudah terdampak", "kebal sepenuhnya", "sangat subur", "terisolasi aman"],
    correctMeaningId: "rentan / mudah terdampak",
  },
  {
    id: "vs-3k-9",
    band: "NGSL-3K",
    word: "sustain",
    contextSentence: "Regular breaks help learners sustain focus across long mock exams.",
    options: ["mempertahankan / menopang", "memutus cepat", "mengabaikan", "menghabiskan"],
    correctMeaningId: "mempertahankan / menopang",
  },
  {
    id: "vs-3k-10",
    band: "NGSL-3K",
    word: "ambiguous",
    contextSentence: "Avoid ambiguous pronouns that leave the reader guessing who acted.",
    options: ["bermakna ganda / samar", "sangat jelas", "terlalu formal", "singkat padat"],
    correctMeaningId: "bermakna ganda / samar",
  },
  {
    id: "vs-3k-11",
    band: "NGSL-3K",
    word: "deteriorate",
    contextSentence: "Air quality can deteriorate rapidly during dry-season haze.",
    options: ["memburuk / merosot", "membaik drastis", "tetap stabil", "meningkat pesat"],
    correctMeaningId: "memburuk / merosot",
  },
  {
    id: "vs-3k-12",
    band: "NGSL-3K",
    word: "feasible",
    contextSentence: "Switching to solar streetlamps proved financially feasible for the town.",
    options: ["layak / dapat dijalankan", "tidak masuk akal", "terlalu berisiko", "sudah usang"],
    correctMeaningId: "layak / dapat dijalankan",
  },

  // AWL (+7)
  {
    id: "vs-awl-6",
    band: "AWL",
    word: "implement",
    contextSentence: "Schools will implement the updated reading rubric next semester.",
    options: ["menerapkan / melaksanakan", "menunda rencana", "membatalkan aturan", "memperdebatkan"],
    correctMeaningId: "menerapkan / melaksanakan",
  },
  {
    id: "vs-awl-7",
    band: "AWL",
    word: "hypothesis",
    contextSentence: "The lab designed three experiments to test the central hypothesis.",
    options: ["dugaan ilmiah / hipotesis", "kesimpulan akhir", "kesalahan hitung", "daftar pustaka"],
    correctMeaningId: "dugaan ilmiah / hipotesis",
  },
  {
    id: "vs-awl-8",
    band: "AWL",
    word: "criteria",
    contextSentence: "Examiners score speaking fluency against four official criteria.",
    options: ["tolok ukur / kriteria", "hukuman denda", "perkiraan kasar", "peringatan awal"],
    correctMeaningId: "tolok ukur / kriteria",
  },
  {
    id: "vs-awl-9",
    band: "AWL",
    word: "subsequent",
    contextSentence: "Initial trials failed, yet subsequent versions doubled battery life.",
    options: ["berikutnya / menyusul kemudian", "sebelumnya", "bersamaan persis", "yang paling awal"],
    correctMeaningId: "berikutnya / menyusul kemudian",
  },
  {
    id: "vs-awl-10",
    band: "AWL",
    word: "discrepancy",
    contextSentence: "Auditors spotted a minor discrepancy between the two budget tables.",
    options: ["ketidaksesuaian / selisih", "persamaan persis", "keuntungan bersih", "kesepakatan resmi"],
    correctMeaningId: "ketidaksesuaian / selisih",
  },
  {
    id: "vs-awl-11",
    band: "AWL",
    word: "predominantly",
    contextSentence: "Academic journals rely predominantly on formal passive constructions.",
    options: ["sebagian besar / utamanya", "hampir tidak pernah", "secara rahasia", "hanya sedikit"],
    correctMeaningId: "sebagian besar / utamanya",
  },
  {
    id: "vs-awl-12",
    band: "AWL",
    word: "constraint",
    contextSentence: "Time is the tightest constraint during IELTS Writing Task 2.",
    options: ["kendala / batasan", "kebebasan penuh", "bonus tambahan", "tujuan akhir"],
    correctMeaningId: "kendala / batasan",
  },

  // MID-6K (+7)
  {
    id: "vs-6k-6",
    band: "MID-6K",
    word: "exacerbate",
    contextSentence: "Unplanned urban sprawl can exacerbate seasonal traffic congestion.",
    options: ["memperburuk / memperparah", "menyembuhkan total", "mencegah sejak awal", "menyederhanakan"],
    correctMeaningId: "memperburuk / memperparah",
  },
  {
    id: "vs-6k-7",
    band: "MID-6K",
    word: "pragmatic",
    contextSentence: "The committee chose a pragmatic plan that fits the current budget.",
    options: ["praktis dan realistis", "terlalu utopis", "penuh emosi", "tidak terarah"],
    correctMeaningId: "praktis dan realistis",
  },
  {
    id: "vs-6k-8",
    band: "MID-6K",
    word: "ephemeral",
    contextSentence: "Viral social media trends are often ephemeral compared with classic literature.",
    options: ["berumur pendek / sementara", "abadi selamanya", "sangat berpengaruh", "berulang tiap abad"],
    correctMeaningId: "berumur pendek / sementara",
  },
  {
    id: "vs-6k-9",
    band: "MID-6K",
    word: "meticulous",
    contextSentence: "Her meticulous editing caught every subtle subject-verb error.",
    options: ["sangat teliti dan cermat", "terburu-buru", "ceroboh", "asal selesai"],
    correctMeaningId: "sangat teliti dan cermat",
  },
  {
    id: "vs-6k-10",
    band: "MID-6K",
    word: "resilient",
    contextSentence: "Diversified supply chains make local businesses more resilient to shocks.",
    options: ["tangguh / cepat pulih", "rapuh dan lemah", "bergantung penuh", "mudah menyerah"],
    correctMeaningId: "tangguh / cepat pulih",
  },
  {
    id: "vs-6k-11",
    band: "MID-6K",
    word: "substantiate",
    contextSentence: "You must substantiate bold essay claims with concrete examples.",
    options: ["membuktikan dengan bukti kuat", "menghapus argumen", "melebih-lebihkan", "mengabaikan data"],
    correctMeaningId: "membuktikan dengan bukti kuat",
  },
  {
    id: "vs-6k-12",
    band: "MID-6K",
    word: "nuanced",
    contextSentence: "A band 8.5 response offers a nuanced view instead of black-and-white claims.",
    options: ["kaya nuansa / mendalam & berimbang", "kasar dan sepihak", "terlalu dangkal", "penuh pengulangan"],
    correctMeaningId: "kaya nuansa / mendalam & berimbang",
  },
];

export const VOCAB_SIZE_ALL_ITEMS: VocabSizeItem[] = [
  ...VOCAB_SIZE_ITEMS,
  ...VOCAB_SIZE_EXTRA_ITEMS,
];

const BANDS: VocabFreqBand[] = ["NGSL-1K", "NGSL-2K", "NGSL-3K", "AWL", "MID-6K"];

const BAND_MAX_FAMILIES: Record<VocabFreqBand, number> = {
  "NGSL-1K": 1000,
  "NGSL-2K": 1000,
  "NGSL-3K": 1000,
  AWL: 1500,
  "MID-6K": 2500,
};

function shuffleList<T>(list: readonly T[]): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Samples a fresh balanced Vocabulary Level Test session from the 60-item curated pool.
 * - "standard": 25 items (5 per band, ~3 min)
 * - "extended": 50 items (10 per band, ~6 min)
 */
export function sampleVocabSizeSession(mode: "standard" | "extended" = "standard"): VocabSizeItem[] {
  const perBand = mode === "extended" ? 10 : 5;
  const picked: VocabSizeItem[] = [];
  for (const band of BANDS) {
    const pool = shuffleList(VOCAB_SIZE_ALL_ITEMS.filter((item) => item.band === band));
    for (const item of pool.slice(0, perBand)) {
      const shuffledOpts = shuffleList(item.options) as [string, string, string, string];
      picked.push({ ...item, options: shuffledOpts });
    }
  }
  return picked;
}

export function evaluateVocabSizeSession(
  items: VocabSizeItem[],
  answers: Record<string, string>,
): VocabSizeResult {
  let rawCorrect = 0;
  let estimatedWordFamilies = 0;

  const bandBreakdown = BANDS.map((band) => {
    const bandItems = items.filter((i) => i.band === band);
    const correct = bandItems.filter((i) => answers[i.id] === i.correctMeaningId).length;
    rawCorrect += correct;
    if (bandItems.length > 0) {
      estimatedWordFamilies += Math.round((correct / bandItems.length) * BAND_MAX_FAMILIES[band]);
    }
    return { band, correct, total: bandItems.length };
  });

  const estimatedCefrLexis: VocabSizeResult["estimatedCefrLexis"] =
    estimatedWordFamilies >= 5500
      ? "C1"
      : estimatedWordFamilies >= 3800
        ? "B2"
        : estimatedWordFamilies >= 2400
          ? "B1"
          : estimatedWordFamilies >= 1200
            ? "A2"
            : "A1";

  let recommendationId =
    "Fokus perkuat 1.000-2.000 kata inti NGSL melalui Kuis 3000 (A1-A2) dan kartu SRS harian.";
  if (estimatedWordFamilies >= 5500) {
    recommendationId =
      "Kosakata reseptifmu sudah kuat (setara C1). Fokus pada kolokasi AWL, akurasi pemakaian aktif di Writing/Speaking, dan bacaan ilmiah.";
  } else if (estimatedWordFamilies >= 3800) {
    recommendationId =
      "Fondasi NGSL 3K sudah mantap (B2). Prioritaskan Academic Word List (AWL) & Kuis 3000 level B2 untuk menembus IELTS Band 7.5+ / TOEFL 2026 Band 5.0+.";
  } else if (estimatedWordFamilies >= 2400) {
    recommendationId =
      "Kamu sudah melewati ambang 2.000 kata inti (B1). Perbanyak Kuis 3000 level B1-B2 dan simpan frasa penting ke SRS Leitner.";
  }

  return {
    rawCorrect,
    total: items.length,
    estimatedWordFamilies,
    estimatedCefrLexis,
    bandBreakdown,
    recommendationId,
    completedAt: new Date().toISOString(),
  };
}

export function evaluateVocabSizeTest(answers: Record<string, string>): VocabSizeResult {
  return evaluateVocabSizeSession(VOCAB_SIZE_ITEMS, answers);
}

export function readSavedVocabSize(): VocabSizeResult | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(UPWORD_STORAGE_KEYS.vocabSize);
    return raw ? (JSON.parse(raw) as VocabSizeResult) : null;
  } catch {
    return null;
  }
}

export function saveVocabSizeResult(result: VocabSizeResult): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(UPWORD_STORAGE_KEYS.vocabSize, JSON.stringify(result));
    emitStudyVaultDirty();
  } catch {
    // ignore storage errors
  }
}
