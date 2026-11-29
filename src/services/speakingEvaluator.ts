export interface SpeakingDiagnosticReport {
  wordCount: number;
  durationSeconds: number;
  wpm: number;
  wpmStatus: "too-slow" | "optimal" | "too-fast";
  fillerCount: number;
  detectedFillers: string[];
  lexicalDiversityPct: number;
  connectorHits: string[];
  c1BoosterHits: string[];
  fluencyBand: number;
  lexicalBand: number;
  grammarBand: number;
  overallBand: number;
  coachingTips: string[];
}

const FILLER_REGEX = /\b(um+|uh+|erm+|hmm+|like|you know|basically|actually|sort of|kind of)\b/gi;

const COMPLEX_CONNECTORS = [
  "although",
  "whereas",
  "however",
  "furthermore",
  "moreover",
  "consequently",
  "therefore",
  "because",
  "provided that",
  "not only",
  "on the other hand",
  "for instance",
  "for example",
  "in addition",
  "while",
  "despite",
  "personally",
  "first of all",
  "secondly",
  "in conclusion",
];

function roundHalfBand(val: number): number {
  return Math.max(4.5, Math.min(8.5, Math.round(val * 2) / 2));
}

export function evaluateSpeakingTranscript(
  transcript: string,
  durationSeconds: number,
  c1TargetPhrases: string[] = [],
): SpeakingDiagnosticReport {
  const clean = transcript.trim();
  const words: string[] = clean.match(/[a-zA-Z0-9'-]+/g) ?? [];
  const wordCount = words.length;
  const safeDuration = Math.max(5, durationSeconds);
  const wpm = Math.round((wordCount / safeDuration) * 60);

  const wpmStatus: SpeakingDiagnosticReport["wpmStatus"] =
    wpm < 95 ? "too-slow" : wpm > 168 ? "too-fast" : "optimal";

  const fillerMatches = clean.match(FILLER_REGEX) || [];
  const detectedFillers = Array.from(new Set(fillerMatches.map((m) => m.toLowerCase())));
  const fillerCount = fillerMatches.length;

  const lower = clean.toLowerCase();
  const connectorHits = COMPLEX_CONNECTORS.filter((c) => lower.includes(c));
  const c1BoosterHits = c1TargetPhrases.filter((phrase) => {
    const pLow = phrase.toLowerCase();
    if (lower.includes(pLow)) return true;
    // Also count partial stem hits of key multi-word booster (>= 5 char token)
    const keyTokens = pLow.split(/\s+/).filter((t) => t.length >= 6);
    return keyTokens.some((tok) => lower.includes(tok));
  });

  const uniqueWords = new Set(words.map((w) => w.toLowerCase()).filter((w) => w.length > 2));
  const contentWordCount = words.filter((w) => w.length > 2).length;
  const lexicalDiversityPct =
    contentWordCount > 0 ? Math.round((uniqueWords.size / contentWordCount) * 100) : 0;

  // Fluency & Coherence Band
  let fluency = 5.5;
  if (wordCount >= 45) fluency += 0.5;
  if (wordCount >= 95) fluency += 0.5;
  if (wpmStatus === "optimal") fluency += 1.0;
  else if (wpm >= 80 && wpm <= 185) fluency += 0.5;
  if (connectorHits.length >= 2) fluency += 0.5;
  if (connectorHits.length >= 4) fluency += 0.5;
  if (fillerCount >= 4) fluency -= 0.5;
  if (fillerCount >= 8) fluency -= 0.5;
  if (wordCount < 20) fluency = Math.min(fluency, 5.0);

  // Lexical Resource Band
  const longWords = words.filter((w) => w.length >= 7).length;
  const longRatio = wordCount > 0 ? longWords / wordCount : 0;
  let lexical = 5.5;
  if (lexicalDiversityPct >= 58) lexical += 0.5;
  if (lexicalDiversityPct >= 68) lexical += 0.5;
  if (longRatio >= 0.16) lexical += 0.5;
  if (longRatio >= 0.24) lexical += 0.5;
  if (c1BoosterHits.length >= 1) lexical += 0.5;
  if (c1BoosterHits.length >= 2) lexical += 0.5;
  if (wordCount < 20) lexical = Math.min(lexical, 5.0);

  // Grammatical Range Band
  const sentenceCount = Math.max(1, clean.split(/[.!?]+/).filter((s) => s.trim().length > 0).length);
  const avgLen = wordCount / sentenceCount;
  let grammar = 5.5;
  if (avgLen >= 11 && avgLen <= 28) grammar += 0.5;
  if (connectorHits.length >= 2) grammar += 1.0;
  if (connectorHits.length >= 4) grammar += 0.5;
  if (/\b(had\s+\w+ed|would\s+have|not\s+only|provided\s+that|whereas)\b/i.test(clean)) {
    grammar += 0.5;
  }
  if (wordCount < 20) grammar = Math.min(grammar, 5.0);

  const fluencyBand = roundHalfBand(fluency);
  const lexicalBand = roundHalfBand(lexical);
  const grammarBand = roundHalfBand(grammar);
  const overallBand = roundHalfBand((fluencyBand + lexicalBand + grammarBand) / 3);

  const coachingTips: string[] = [];
  if (wordCount < 35) {
    coachingTips.push(
      "Jawaban masih terlalu singkat. Kembangkan setiap poin menggunakan pola Posisi -> Alasan -> Contoh Nyata (minimal 50-120 kata).",
    );
  }
  if (wpmStatus === "too-slow") {
    coachingTips.push(
      `Kecepatan bicara ${wpm} WPM masih lambat (ideal 110-150 WPM). Latih jeda per frasa tanpa terlalu banyak berhenti di tiap kata.`,
    );
  } else if (wpmStatus === "too-fast") {
    coachingTips.push(
      `Kecepatan bicara ${wpm} WPM terlalu cepat. Perlambat sedikit di kata kunci agar intonasi dan konsonan akhir terdengar jelas.`,
    );
  } else {
    coachingTips.push(`Tempo bicara ${wpm} WPM sudah masuk zona alami IELTS/TOEFL (110-155 WPM).`);
  }

  if (fillerCount >= 3) {
    coachingTips.push(
      `Terdeteksi ${fillerCount} filler (${detectedFillers.slice(0, 3).join(", ")}). Ganti filler dengan jeda hening 0.5 detik atau frasa transisi 'That said,' / 'In fact,'.`,
    );
  }
  if (connectorHits.length < 2) {
    coachingTips.push(
      "Tambahkan minimal 2-3 konektor kompleks seperti 'whereas', 'on the other hand', 'for instance', atau 'consequently' untuk menaikkan Coherence & Grammar.",
    );
  }
  if (c1BoosterHits.length === 0 && c1TargetPhrases.length > 0) {
    coachingTips.push(
      `Coba sisipkan frasa target C1 seperti "${c1TargetPhrases[0]}" pada percobaan berikutnya untuk mendongkrak Lexical Resource.`,
    );
  }

  return {
    wordCount,
    durationSeconds: safeDuration,
    wpm,
    wpmStatus,
    fillerCount,
    detectedFillers,
    lexicalDiversityPct,
    connectorHits,
    c1BoosterHits,
    fluencyBand,
    lexicalBand,
    grammarBand,
    overallBand,
    coachingTips,
  };
}
