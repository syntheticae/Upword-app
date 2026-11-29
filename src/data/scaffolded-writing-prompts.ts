export interface ScaffoldedChecklistRule {
  label: string;
  regexPattern: string;
}

export interface ScaffoldedWritingPrompt {
  id: string;
  cefr: "A1" | "A2" | "B1" | "B2";
  category: string;
  title: string;
  scenario: string;
  minWords: number;
  maxWords: number;
  recommendedMinutes: number;
  sentenceStarters: string[];
  requiredChecklist: ScaffoldedChecklistRule[];
  modelAnswer: string;
}

export const SCAFFOLDED_WRITING_PROMPTS: ScaffoldedWritingPrompt[] = [
  {
    id: "sw-a1-routine",
    cefr: "A1",
    category: "Kalimat Dasar",
    title: "5 Kalimat Rutinitas & To Be vs Verb",
    scenario:
      "Perkenalkan diri singkat dan ceritakan rutinitas harianmu (minimal 2 kalimat nominal memakai am/is/are dan 2 kalimat aksi memakai V1 tanpa To Be).",
    minWords: 40,
    maxWords: 75,
    recommendedMinutes: 6,
    sentenceStarters: [
      "My name is ..., and I am from ...",
      "Every morning, I wake up at ...",
      "My workplace / campus is ...",
      "In the evening, I usually ...",
    ],
    requiredChecklist: [
      { label: "Memakai minimal 1 kalimat nominal (am/is/are)", regexPattern: "\\b(am|is|are)\\b" },
      { label: "Memakai penanda rutinitas (every / usually / always)", regexPattern: "\\b(every|usually|always|often)\\b" },
      { label: "Minimal 4 kalimat lengkap bertanda titik", regexPattern: "(\\.\\s*\\S+){3,}" },
    ],
    modelAnswer:
      "My name is Dira, and I am from Bandung. I am a university student in public health. Every morning, I wake up at six and drink warm water. At seven thirty, I walk to campus because my boarding house is nearby. In the evening, I usually read short English stories for twenty minutes before bed.",
  },
  {
    id: "sw-a2-past-story",
    cefr: "A2",
    category: "Paragraf Lampau",
    title: "Pengalaman Akhir Pekan Berkesan (Past Simple)",
    scenario:
      "Tulis 1 paragraf tentang perjalanan singkat atau aktivitas akhir pekan lalu. Gunakan kata kerja V2 (went, visited, saw, enjoyed) dan penanda waktu lampau.",
    minWords: 60,
    maxWords: 100,
    recommendedMinutes: 8,
    sentenceStarters: [
      "Last weekend, I went to ...",
      "First, we visited ...",
      "Although ..., we didn't ...",
      "Overall, the trip was ...",
    ],
    requiredChecklist: [
      { label: "Penanda waktu lampau (yesterday / last / ago)", regexPattern: "\\b(yesterday|last|ago)\\b" },
      { label: "Kata kerja lampau V2 atau was/were", regexPattern: "\\b(was|were|went|visited|saw|took|made|enjoyed|stayed|ate|bought|worked|studied|had|did)\\b" },
      { label: "Penghubung urutan atau kontras (first / then / however / although / but)", regexPattern: "\\b(first|then|after|however|although|but|finally)\\b" },
    ],
    modelAnswer:
      "Last Sunday, my cousin and I took an early train to Bogor to visit the botanical garden. When we arrived at eight, the air was cool and fresh. First, we walked along the tall palm trees and took dozens of photos near the lotus pond. Around noon, heavy rain started suddenly, so we didn't finish the eastern trail. Instead, we sat at a small cafe and drank hot tea while watching the rain. Overall, it was a refreshing weekend away from city traffic.",
  },
  {
    id: "sw-a2-future-plan",
    cefr: "A2",
    category: "Paragraf Rencana",
    title: "Rencana Studi & Karier 6 Bulan (Going to & Will)",
    scenario:
      "Tulis 1 paragraf tentang target bahasa Inggris atau kariermu 6 bulan ke depan. Bedakan rencana konkret (going to / plan to) dengan keyakinan hasil (will).",
    minWords: 70,
    maxWords: 110,
    recommendedMinutes: 8,
    sentenceStarters: [
      "Over the next six months, I am going to ...",
      "To reach this goal, I plan to ...",
      "I believe consistent practice will help me ...",
      "By the end of the year, ...",
    ],
    requiredChecklist: [
      { label: "Memakai rencana 'going to' atau 'plan to'", regexPattern: "\\b(going to|plan to|intend to)\\b" },
      { label: "Memakai proyeksi 'will'", regexPattern: "\\bwill\\b" },
      { label: "Menyebut langkah konkret harian/mingguan (daily / every / weekly / minutes)", regexPattern: "\\b(daily|every|weekly|minutes|hours|week)\\b" },
    ],
    modelAnswer:
      "Over the next six months, I am going to prepare seriously for my graduate scholarship application. Because I need a strong academic score, I plan to read one graded article every morning and practice active recall exercises for twenty minutes daily. On weekends, I am going to record short speaking summaries to improve my pronunciation and rhythm. I know the process takes patience, yet consistent daily habits will gradually build my confidence and help me reach my target band.",
  },
  {
    id: "sw-b1-peel-single",
    cefr: "B1",
    category: "Paragraf Opini PEEL",
    title: "1 Paragraf Argumen Utuh (Point-Evidence-Explain-Link)",
    scenario:
      "Jawab topik: 'Haruskah universitas mewajibkan kelas literasi data untuk semua jurusan?' Tulis 1 paragraf padat dengan 1 kalimat topik tegas, 1 contoh nyata, penjelasan, dan simpulan.",
    minWords: 90,
    maxWords: 135,
    recommendedMinutes: 10,
    sentenceStarters: [
      "Universities should require basic data literacy across all majors because ...",
      "For instance, graduates in ... regularly need to ...",
      "This demonstrates that ...",
      "Therefore, equipping every student with ...",
    ],
    requiredChecklist: [
      { label: "Penanda contoh (for example / for instance / such as)", regexPattern: "\\b(for example|for instance|such as)\\b" },
      { label: "Penanda sebab-akibat (because / since / therefore / consequently / as a result)", regexPattern: "\\b(because|since|therefore|consequently|as a result|thus)\\b" },
      { label: "Minimal 90 kata dengan kohesi jelas", regexPattern: "(?:\\b\\w+\\b\\W+){85,}" },
    ],
    modelAnswer:
      "Universities should require foundational data literacy across every academic major because modern professions increasingly rely on evidence-based decisions. For instance, graduates in healthcare, journalism, and education regularly need to interpret survey percentages, evaluate research charts, and spot misleading statistics before advising the public. Without basic analytical training, even talented specialists risk repeating flawed claims or misreading policy reports. Building a single introductory course on reading data does not turn humanities students into programmers; rather, it strengthens their critical judgment. Therefore, equipping all undergraduates with practical data literacy directly improves both career readiness and civic responsibility.",
  },
  {
    id: "sw-b1-toefl2026-email",
    cefr: "B1",
    category: "TOEFL iBT 2026",
    title: "TOEFL 2026: Write an Email (7 Menit)",
    scenario:
      "Kamu harus menghadiri konferensi ilmiah sehingga berhalangan hadir pada sesi presentasi lab Selasa depan. Tulis email sopan ke Dr. Lin yang mencakup 3 hal: (1) alasan ketidakhadiran, (2) usulan jadwal ganti atau rekan pengganti, (3) pertanyaan soal materi tugas minggu itu.",
    minWords: 80,
    maxWords: 130,
    recommendedMinutes: 7,
    sentenceStarters: [
      "Dear Dr. Lin,",
      "I am writing to inform you that ...",
      "Would it be possible to ...?",
      "Could you please let me know whether ...?",
      "Thank you in advance for your understanding. Sincerely,",
    ],
    requiredChecklist: [
      { label: "Salam pembuka formal (Dear ...)", regexPattern: "\\bdear\\b" },
      { label: "Menjelaskan tujuan & alasan (writing to / conference / unable / attend)", regexPattern: "\\b(writing|inform|conference|unable|attend|miss)\\b" },
      { label: "Permintaan/pertanyaan sopan (would / could / possible / whether)", regexPattern: "\\b(would|could|possible|whether)\\b" },
      { label: "Penutup profesional (sincerely / regards / thank you)", regexPattern: "\\b(sincerely|regards|thank you|best)\\b" },
    ],
    modelAnswer:
      "Dear Dr. Lin,\n\nI am writing to inform you that I will be unable to attend next Tuesday's laboratory presentation session because I have been invited to present my poster at the regional student conference in Surabaya.\n\nTo ensure our group stays on schedule, I have already shared my slides with my lab partner, Maya, who can cover my findings during the session. Alternatively, would it be possible for me to present a brief summary during your Thursday office hours? Additionally, could you please let me know whether any extra readings will be assigned for next week's quiz so I can complete them in advance?\n\nThank you in advance for your time and understanding.\n\nSincerely,\nRaka Pratama",
  },
  {
    id: "sw-b2-academic-discussion",
    cefr: "B2",
    category: "TOEFL iBT 2026",
    title: "TOEFL 2026: Write for an Academic Discussion (10 Menit)",
    scenario:
      "Profesor bertanya: 'Apakah kota besar sebaiknya membatasi kendaraan pribadi di pusat kota pada hari kerja?' Maya setuju demi kualitas udara; Alex khawatir pekerja pinggiran kota kesulitan. Tambahkan perspektif barumu sambil menanggapi salah satu rekan.",
    minWords: 100,
    maxWords: 155,
    recommendedMinutes: 10,
    sentenceStarters: [
      "While Alex raises a valid concern about ..., I believe ...",
      "Building on Maya's point, ...",
      "Specifically, city planners should first ...",
      "Consequently, phasing in restrictions alongside ...",
    ],
    requiredChecklist: [
      { label: "Merujuk rekan kelas (Maya / Alex)", regexPattern: "\\b(maya|alex)\\b" },
      { label: "Konsesi bernuansa (while / although / admittedly / however)", regexPattern: "\\b(while|although|admittedly|however|whereas)\\b" },
      { label: "Panjang target minimal 100 kata", regexPattern: "(?:\\b\\w+\\b\\W+){95,}" },
    ],
    modelAnswer:
      "While Alex raises a valid concern about commuters who live in outer suburbs, I agree with Maya that restricting private cars in dense city centers is necessary, provided that cities expand reliable transit first. Rather than imposing an overnight ban that penalizes suburban workers, municipalities can introduce phased congestion charges during weekday peak hours and reinvest every rupiah directly into electric feeder buses and park-and-ride rail hubs. For example, cities that paired central traffic fees with higher bus frequencies saw both faster commute times and noticeable drops in respiratory illness. Consequently, a sequenced restriction policy protects public health while still giving outer-ring commuters affordable, predictable alternatives.",
  },
];

export interface L1WritingWarning {
  rule: string;
  excerpt: string;
  fixHint: string;
}

/**
 * Lightweight deterministic Indonesian-L1 error scanner for scaffolded A1-B2 writing.
 */
export function scanIndonesianL1Warnings(text: string): L1WritingWarning[] {
  const warnings: L1WritingWarning[] = [];
  if (!text.trim()) return warnings;

  const toBeVerbMatch = text.match(
    /\b(am|is|are|was|were)\s+(go|work|study|eat|agree|think|like|want|need|live|play|come|have)\b/i,
  );
  if (toBeVerbMatch) {
    warnings.push({
      rule: "To Be + Verb 1 Murni",
      excerpt: toBeVerbMatch[0],
      fixHint: "Hapus To Be sebelum V1 ('I agree', 'She works'), atau ubah menjadi V-ing jika sedang berlangsung.",
    });
  }

  const despiteOfMatch = text.match(/\bdespite\s+of\b/i);
  if (despiteOfMatch) {
    warnings.push({
      rule: "Despite of (Terlarang)",
      excerpt: despiteOfMatch[0],
      fixHint: "Gunakan 'despite + Noun' (tanpa 'of') atau 'in spite of + Noun'.",
    });
  }

  const uncountablePluralMatch = text.match(
    /\b(informations|advices|equipments|furnitures|researches|homeworks)\b/i,
  );
  if (uncountablePluralMatch) {
    warnings.push({
      rule: "Uncountable Noun Berakhiran -s",
      excerpt: uncountablePluralMatch[0],
      fixHint: "Hapus akhiran -s; kata benda ini tak terhitung (information, advice, equipment, research).",
    });
  }

  const lowerIMatch = text.match(/(?:^|\s)i(?:\s|')/);
  if (lowerIMatch) {
    warnings.push({
      rule: "Huruf Kapital Pronoun 'I'",
      excerpt: "i",
      fixHint: "Pronoun 'I' (saya) dalam bahasa Inggris selalu ditulis huruf kapital 'I' di mana pun posisinya.",
    });
  }

  const didV2Match = text.match(
    /\b(did|didn't|does|doesn't)\s+(went|saw|ate|took|made|worked|studied|visited|liked|goes|works)\b/i,
  );
  if (didV2Match) {
    warnings.push({
      rule: "Verb Setelah Do/Does/Did Wajib V1 Murni",
      excerpt: didV2Match[0],
      fixHint: "Setelah do/does/did/didn't/doesn't, kembalikan kata kerja ke V1 dasar tanpa -s/-ed/V2.",
    });
  }

  return warnings;
}
