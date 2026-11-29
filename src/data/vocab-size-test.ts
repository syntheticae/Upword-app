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
  // NGSL-1K (5 items)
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

  // NGSL-2K (5 items)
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

  // NGSL-3K (5 items)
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

  // AWL (5 items)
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

  // MID-6K (5 items)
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

const BAND_WEIGHTS: Record<VocabFreqBand, number> = {
  "NGSL-1K": 200, // 5 * 200 = 1,000 word families
  "NGSL-2K": 200, // + 1,000 = 2,000
  "NGSL-3K": 200, // + 1,000 = 3,000
  AWL: 300,       // + 1,500 = 4,500
  "MID-6K": 500,  // + 2,500 = 7,000
};

export function evaluateVocabSizeTest(answers: Record<string, string>): VocabSizeResult {
  const bands: VocabFreqBand[] = ["NGSL-1K", "NGSL-2K", "NGSL-3K", "AWL", "MID-6K"];
  let rawCorrect = 0;
  let estimatedWordFamilies = 0;

  const bandBreakdown = bands.map((band) => {
    const items = VOCAB_SIZE_ITEMS.filter((i) => i.band === band);
    const correct = items.filter((i) => answers[i.id] === i.correctMeaningId).length;
    rawCorrect += correct;
    estimatedWordFamilies += correct * BAND_WEIGHTS[band];
    return { band, correct, total: items.length };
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
    "Fokus perkuat 1.000-2.000 kata inti NGSL melalui Bacaan Bertingkat A1-A2 dan kartu SRS harian.";
  if (estimatedWordFamilies >= 5500) {
    recommendationId =
      "Kosa kata reseptifmu sudah kuat (setara C1). Fokus pada kolokasi AWL, akurasi pemakaian aktif di Writing/Speaking, dan bacaan ilmiah.";
  } else if (estimatedWordFamilies >= 3800) {
    recommendationId =
      "Fondasi NGSL 3K sudah mantap (B2). Prioritaskan Academic Word List (AWL) & Register Upgrade untuk menembus IELTS Band 7.5+ / TOEFL 2026 Band 5.0+.";
  } else if (estimatedWordFamilies >= 2400) {
    recommendationId =
      "Kamu sudah melewati ambang 2.000 kata inti (B1). Perbanyak Graded Reading B1-B2 dan simpan frasa inti Jalur Inti ke SRS Leitner.";
  }

  return {
    rawCorrect,
    total: VOCAB_SIZE_ITEMS.length,
    estimatedWordFamilies,
    estimatedCefrLexis,
    bandBreakdown,
    recommendationId,
    completedAt: new Date().toISOString(),
  };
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
