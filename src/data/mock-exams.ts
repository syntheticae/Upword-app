import { MockExam, ScoreBandConversion } from "@/types/exam";

export const IELTS_SCORE_TABLE: ScoreBandConversion[] = [
  { rawScoreRange: [39, 40], bandScore: 9.0, cefrLevel: "C2", description: "Expert User - Full operational command of the language." },
  { rawScoreRange: [37, 38], bandScore: 8.5, cefrLevel: "C2", description: "Very Good User (High) - Fully operational command with rare unsystematic inaccuracies." },
  { rawScoreRange: [35, 36], bandScore: 8.0, cefrLevel: "C1", description: "Very Good User - Handles complex detailed argumentation well." },
  { rawScoreRange: [33, 34], bandScore: 7.5, cefrLevel: "C1", description: "Good User (High) - Generally handles complex language well." },
  { rawScoreRange: [30, 32], bandScore: 7.0, cefrLevel: "C1", description: "Good User - Operational command with occasional inaccuracies in unfamiliar contexts." },
  { rawScoreRange: [27, 29], bandScore: 6.5, cefrLevel: "B2", description: "Competent User (High) - Effective command despite some inaccuracies." },
  { rawScoreRange: [23, 26], bandScore: 6.0, cefrLevel: "B2", description: "Competent User - Generally effective command in familiar situations." },
  { rawScoreRange: [19, 22], bandScore: 5.5, cefrLevel: "B2", description: "Modest User (High) - Partial command, copes with overall meaning in most situations." },
  { rawScoreRange: [15, 18], bandScore: 5.0, cefrLevel: "B1", description: "Modest User - Partial command, likely to make frequent mistakes." },
  { rawScoreRange: [0, 14], bandScore: 4.5, cefrLevel: "B1", description: "Limited User - Basic competence is limited to familiar situations." },
];

export function calculateIELTSBand(rawScore: number): ScoreBandConversion {
  const match = IELTS_SCORE_TABLE.find(
    (b) => rawScore >= b.rawScoreRange[0] && rawScore <= b.rawScoreRange[1],
  );
  return match || IELTS_SCORE_TABLE[IELTS_SCORE_TABLE.length - 1];
}

export function calculateTOEFL2026Band(
  rawScore: number,
  totalQuestions: number,
): {
  band1to6: number;
  legacyScore120: number;
  cefr: string;
  evaluation: string;
} {
  const percentage = Math.min(100, Math.max(0, (rawScore / Math.max(1, totalQuestions)) * 100));
  const rawBand = 1 + (percentage / 100) * 5;
  const band1to6 = Math.max(1.0, Math.min(6.0, Math.round(rawBand * 2) / 2));
  const legacyScore120 = Math.round((percentage / 100) * 120);

  let cefr = "A2";
  let evaluation = "Fondasi Awal (Perlu penguatan kosakata dan pemahaman teks dasar)";

  if (band1to6 >= 6.0) {
    cefr = "C2";
    evaluation = "Band 6.0 (Proficient / Transisi 114-120) · Siap program doktoral & kampus papan atas.";
  } else if (band1to6 >= 5.0) {
    cefr = "C1";
    evaluation = "Band 5.0-5.5 (Advanced / Transisi 95-113) · Memenuhi standar pascasarjana & beasiswa global.";
  } else if (band1to6 >= 4.0) {
    cefr = "B2";
    evaluation = "Band 4.0-4.5 (Upper-Intermediate / Transisi 72-94) · Kompeten untuk studi sarjana internasional.";
  } else if (band1to6 >= 3.0) {
    cefr = "B1";
    evaluation = "Band 3.0-3.5 (Intermediate / Transisi 42-71) · Perkuat kecepatan baca, kolokasi & sintaks.";
  }

  return { band1to6, legacyScore120, cefr, evaluation };
}

export function calculateTOEFLScore(
  rawScore: number,
  totalQuestions: number,
): { scoreOutOf120: number; band1to6: number; cefr: string; evaluation: string } {
  const modern = calculateTOEFL2026Band(rawScore, totalQuestions);
  return {
    scoreOutOf120: modern.legacyScore120,
    band1to6: modern.band1to6,
    cefr: modern.cefr,
    evaluation: modern.evaluation,
  };
}

export const SAMPLE_MOCK_EXAMS: MockExam[] = [
  // =========================================================================
  // IELTS PACK 1: SUSTAINABLE MASS TIMBER ARCHITECTURE (8 SOAL)
  // =========================================================================
  {
    id: "ielts-academic-pack-1",
    type: "ielts",
    title: "IELTS Paket 1: Sustainable Mass Timber Architecture",
    subtitle: "TFNG, Inference, Lexical Reference & Main Detail (Band 6.5 - 8.5)",
    difficulty: "Band 6.5 - 8.0",
    totalTimeMinutes: 20,
    totalQuestions: 8,
    description: "Simulasi bacaan akademis IELTS tentang arsitektur kayu rekayasa dan kebijakan karbon kota.",
    sections: [
      {
        id: "ielts-p1-sec1",
        sectionName: "Passage 1: The Evolution of Sustainable Urban Architecture",
        timeLimitMinutes: 20,
        instructions: "Read the passage carefully and answer Questions 1 to 8.",
        passage: {
          title: "The Evolution of Sustainable Urban Architecture",
          wordCount: 440,
          text: `In the early twenty-first century, rapid urbanization spurred unprecedented environmental challenges, compelling civil engineers and architects to re-evaluate conventional construction methodologies. Traditional concrete and steel manufacturing account for approximately fifteen percent of global greenhouse gas emissions. In response to this ecological strain, a resurgence in mass timber construction, principally utilizing Cross-Laminated Timber (CLT), has gained widespread momentum across European and North American metropolitan centers.

Unlike concrete, timber sequesters carbon dioxide throughout its lifecycle, effectively transforming modern high-rises into carbon sinks rather than carbon producers. Proponents emphasize that modern engineered timber achieves fire-resistance ratings comparable to structural steel, as the outer charred layer insulates the internal wooden core during extreme heat exposure. Moreover, because CLT panels are prefabricated with millimeter precision off-site, construction schedules can be shortened by up to thirty percent while minimizing urban noise and dust pollution.

However, critics remain cautious regarding long-term supply chain viability and forestry governance. They argue that unless timber harvesting is strictly audited against deforestation benchmarks, the widespread adoption of mass timber could inadvertently accelerate biodiversity loss in vulnerable boreal ecosystems. Moisture management also presents a technical hurdle: untreated timber exposed to prolonged humidity risks structural warping unless protected by vapor-permeable membranes.

Nonetheless, municipal governments in cities such as Zurich, Vienna, and Vancouver have already reformed building codes to permit timber high-rises exceeding twenty storeys, signaling a profound architectural paradigm shift. Rather than replacing steel and concrete entirely, most structural engineers envision hybrid towers that combine reinforced concrete cores with lightweight timber floor plates to optimize both seismic stability and carbon reduction.`,
        },
        questions: [
          {
            id: "ip1-q1",
            section: "reading",
            type: "true-false-not-given",
            questionNumber: 1,
            prompt: "Concrete and steel manufacturing contribute roughly 15% of worldwide greenhouse gas emissions.",
            options: [
              { id: "TRUE", text: "TRUE (Sesuai dengan informasi dalam teks)" },
              { id: "FALSE", text: "FALSE (Bertentangan dengan informasi dalam teks)" },
              { id: "NOT GIVEN", text: "NOT GIVEN (Tidak disebutkan dalam teks)" },
            ],
            correctAnswer: "TRUE",
            explanation: "Paragraf 1 menyatakan secara eksplisit: 'Traditional concrete and steel manufacturing account for approximately fifteen percent of global greenhouse gas emissions.'",
            skillTested: "Factual Scanning",
          },
          {
            id: "ip1-q2",
            section: "reading",
            type: "true-false-not-given",
            questionNumber: 2,
            prompt: "Engineered timber is significantly more susceptible to fire damage than traditional structural steel.",
            options: [
              { id: "TRUE", text: "TRUE" },
              { id: "FALSE", text: "FALSE" },
              { id: "NOT GIVEN", text: "NOT GIVEN" },
            ],
            correctAnswer: "FALSE",
            explanation: "Paragraf 2 menyatakan engineered timber 'achieves fire-resistance ratings comparable to structural steel', sehingga klaim jauh lebih rentan terbakar adalah FALSE.",
            skillTested: "Contrast & Comparison",
          },
          {
            id: "ip1-q3",
            section: "reading",
            type: "true-false-not-given",
            questionNumber: 3,
            prompt: "The government of Tokyo has mandated that all new residential skyscrapers use mass timber by 2030.",
            options: [
              { id: "TRUE", text: "TRUE" },
              { id: "FALSE", text: "FALSE" },
              { id: "NOT GIVEN", text: "NOT GIVEN" },
            ],
            correctAnswer: "NOT GIVEN",
            explanation: "Teks hanya menyebut Zurich, Vienna, dan Vancouver; kebijakan kota Tokyo tidak disebutkan sama sekali.",
            skillTested: "Unstated Information",
          },
          {
            id: "ip1-q4",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 4,
            prompt: "Why does off-site prefabrication of CLT panels appeal to urban developers?",
            options: [
              { id: "a", text: "It eliminates the need for municipal building permits." },
              { id: "b", text: "It accelerates build timelines while lowering noise and dust." },
              { id: "c", text: "It guarantees immunity from moisture without membranes." },
              { id: "d", text: "It reduces the required height of residential towers." },
            ],
            correctAnswer: "b",
            explanation: "Paragraf 2: 'construction schedules can be shortened by up to thirty percent while minimizing urban noise and dust pollution.'",
            skillTested: "Main Detail Extraction",
          },
          {
            id: "ip1-q5",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 5,
            prompt: "The word 'resurgence' in paragraph 1 is closest in meaning to:",
            options: [
              { id: "a", text: "temporary hesitation" },
              { id: "b", text: "complete abandonment" },
              { id: "c", text: "revival or renewed popularity" },
              { id: "d", text: "strict governmental ban" },
            ],
            correctAnswer: "c",
            explanation: "Resurgence berarti kebangkitan kembali atau gelombang popularitas baru setelah periode sepi.",
            skillTested: "Vocabulary in Context",
          },
          {
            id: "ip1-q6",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 6,
            prompt: "What primary ecological concern do critics raise in paragraph 3?",
            options: [
              { id: "a", text: "CLT panels release toxic fumes during rainfall." },
              { id: "b", text: "Unchecked timber demand could harm biodiversity in boreal forests." },
              { id: "c", text: "Timber buildings consume more electricity than steel towers." },
              { id: "d", text: "Concrete factories will face immediate bankruptcy." },
            ],
            correctAnswer: "b",
            explanation: "Paragraf 3 menekankan bahwa tanpa audit penebangan ketat, adopsi mass timber bisa mempercepat hilangnya keanekaragaman hayati di ekosistem boreal.",
            skillTested: "Critical Evaluation",
          },
          {
            id: "ip1-q7",
            section: "reading",
            type: "matching-headings",
            questionNumber: 7,
            prompt: "Which heading best summarizes Paragraph 3?",
            options: [
              { id: "a", text: "Historical origins of European wooden bridges" },
              { id: "b", text: "Ecological risks and technical vulnerabilities of mass timber" },
              { id: "c", text: "Why concrete has been outlawed in North America" },
              { id: "d", text: "Financial incentives for small-scale loggers" },
            ],
            correctAnswer: "b",
            explanation: "Paragraf 3 membahas dua tantangan utama: risiko deforestasi/keanekaragaman hayati dan kendala teknis kelembapan (moisture warping).",
            skillTested: "Matching Headings",
          },
          {
            id: "ip1-q8",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 8,
            prompt: "According to the final paragraph, what future construction model do most engineers anticipate?",
            options: [
              { id: "a", text: "A complete ban on concrete in seismic zones" },
              { id: "b", text: "Hybrid structures pairing concrete cores with timber floor plates" },
              { id: "c", text: "Low-rise wooden cottages replacing metropolitan high-rises" },
              { id: "d", text: "All-steel buildings wrapped in decorative wood veneer" },
            ],
            correctAnswer: "b",
            explanation: "Paragraf 4: 'most structural engineers envision hybrid towers that combine reinforced concrete cores with lightweight timber floor plates.'",
            skillTested: "Author Conclusion",
          },
        ],
      },
    ],
  },

  // =========================================================================
  // IELTS PACK 2: CIRCADIAN NEUROBIOLOGY & URBAN ARTIFICIAL LIGHT (8 SOAL)
  // =========================================================================
  {
    id: "ielts-academic-pack-2",
    type: "ielts",
    title: "IELTS Paket 2: Circadian Biology & Urban Light Pollution",
    subtitle: "Matching Headings, TFNG & Scientific Cause-Effect (Band 7.0 - 8.5)",
    difficulty: "Band 7.0 - 8.5",
    totalTimeMinutes: 20,
    totalQuestions: 8,
    description: "Teks neurobiologi tentang pengaruh cahaya biru malam perkotaan terhadap melatonin dan ekosistem.",
    sections: [
      {
        id: "ielts-p2-sec1",
        sectionName: "Passage 2: Artificial Light at Night and the Biological Clock",
        timeLimitMinutes: 20,
        instructions: "Read the text below and answer Questions 1 to 8.",
        passage: {
          title: "Artificial Light at Night and the Biological Clock",
          wordCount: 425,
          text: `For nearly all of evolutionary history, terrestrial organisms synchronized their physiology to a predictable alternation between solar daylight and nocturnal darkness. In mammals, this internal circadian rhythm is orchestrated by a tiny cluster of neurons in the hypothalamus known as the suprachiasmatic nucleus (SCN). Specialized retinal cells detect ambient blue-wavelength light and relay timing signals directly to the SCN, which in turn governs body temperature, hormone release, and cellular repair.

Over the past two decades, the rapid municipal transition from warm sodium-vapor streetlamps to energy-efficient white light-emitting diodes (LEDs) has dramatically altered urban nightscapes. Although white LEDs lower electricity expenditure by up to fifty percent, many early installations emit intense short-wavelength blue light. Clinical trials confirm that exposure to blue-rich illumination after sunset suppresses nocturnal melatonin secretion far more potently than amber lighting, delaying sleep onset and impairing next-day cognitive vigilance.

The disruption extends well beyond human bedrooms. Entomologists monitoring nocturnal pollinators in illuminated meadows observed a sixty percent decline in nighttime flower visits compared with unlit control plots. Because nocturnal moths also cross-pollinate crops that diurnal bees overlook, light pollution can indirectly diminish daytime plant reproduction. Similarly, migratory songbirds navigating by starlight frequently become disoriented around brightly lit glass skyscrapers, leading to fatal collisions during spring and autumn migrations.

Encouragingly, lighting engineers note that curbing light pollution does not require sacrificing public safety. Shielded fixtures that direct illumination strictly downward eliminate wasted skyglow, while adaptive motion sensors dim empty streets after midnight. By shifting municipal specifications toward warm-spectrum LEDs below 2,700 Kelvin, cities can preserve energy savings while restoring biological darkness for residents and wildlife alike.`,
        },
        questions: [
          {
            id: "ip2-q1",
            section: "reading",
            type: "true-false-not-given",
            questionNumber: 1,
            prompt: "The suprachiasmatic nucleus (SCN) receives light timing cues through specialized cells in the retina.",
            options: [
              { id: "TRUE", text: "TRUE" },
              { id: "FALSE", text: "FALSE" },
              { id: "NOT GIVEN", text: "NOT GIVEN" },
            ],
            correctAnswer: "TRUE",
            explanation: "Paragraf 1: 'Specialized retinal cells detect ambient blue-wavelength light and relay timing signals directly to the SCN.'",
            skillTested: "Factual Accuracy",
          },
          {
            id: "ip2-q2",
            section: "reading",
            type: "true-false-not-given",
            questionNumber: 2,
            prompt: "White LED streetlamps consume more electricity than older sodium-vapor lamps.",
            options: [
              { id: "TRUE", text: "TRUE" },
              { id: "FALSE", text: "FALSE" },
              { id: "NOT GIVEN", text: "NOT GIVEN" },
            ],
            correctAnswer: "FALSE",
            explanation: "Paragraf 2 justru menyatakan white LEDs menurunkan biaya listrik hingga 50% ('lower electricity expenditure by up to fifty percent').",
            skillTested: "Contradiction Detection",
          },
          {
            id: "ip2-q3",
            section: "reading",
            type: "true-false-not-given",
            questionNumber: 3,
            prompt: "European Union law currently prohibits the installation of streetlamps exceeding 2,700 Kelvin.",
            options: [
              { id: "TRUE", text: "TRUE" },
              { id: "FALSE", text: "FALSE" },
              { id: "NOT GIVEN", text: "NOT GIVEN" },
            ],
            correctAnswer: "NOT GIVEN",
            explanation: "Paragraf 4 hanya merekomendasikan spesifikasi < 2,700 Kelvin bagi kota-kota, tanpa menyebut undang-undang Uni Eropa.",
            skillTested: "Unstated Information",
          },
          {
            id: "ip2-q4",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 4,
            prompt: "How does nighttime light pollution indirectly affect daytime ecosystems in paragraph 3?",
            options: [
              { id: "a", text: "It causes diurnal bees to migrate toward glass skyscrapers." },
              { id: "b", text: "Reduced nocturnal moth pollination lowers overall plant reproduction." },
              { id: "c", text: "Bright LEDs overheat meadow soil during the afternoon." },
              { id: "d", text: "It increases the population of predatory nocturnal birds." },
            ],
            correctAnswer: "b",
            explanation: "Ngengat nokturnal menyerbuki tanaman yang dilewati lebah siang hari; turunnya kunjungan ngengat secara tak langsung menurunkan reproduksi tanaman.",
            skillTested: "Cause and Effect",
          },
          {
            id: "ip2-q5",
            section: "reading",
            type: "matching-headings",
            questionNumber: 5,
            prompt: "Which heading best fits Paragraph 4?",
            options: [
              { id: "a", text: "Why dark streets inevitably raise urban crime rates" },
              { id: "b", text: "Practical engineering solutions balancing safety and darkness" },
              { id: "c", text: "The high cost of returning to nineteenth-century gas lamps" },
              { id: "d", text: "How melatonin supplements replace natural sleep cycles" },
            ],
            correctAnswer: "b",
            explanation: "Paragraf 4 memaparkan solusi teknis praktis: kap lampu mengarah ke bawah, sensor gerak adaptif, dan LED spektrum hangat.",
            skillTested: "Matching Headings",
          },
          {
            id: "ip2-q6",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 6,
            prompt: "In paragraph 2, the verb 'suppresses' is closest in meaning to:",
            options: [
              { id: "a", text: "accelerates" },
              { id: "b", text: "inhibits or reduces" },
              { id: "c", text: "measures precisely" },
              { id: "d", text: "permanently replaces" },
            ],
            correctAnswer: "b",
            explanation: "Suppresses melatonin secretion berarti menghambat/menekan produksi hormon melatonin.",
            skillTested: "Vocabulary in Context",
          },
          {
            id: "ip2-q7",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 7,
            prompt: "Why are migratory songbirds particularly vulnerable in brightly lit cities?",
            options: [
              { id: "a", text: "They rely on starlight for navigation and become disoriented near illuminated glass towers." },
              { id: "b", text: "They lose their hearing due to high-frequency LED humming." },
              { id: "c", text: "They only migrate during mid-winter snowstorms." },
              { id: "d", text: "They build nests exclusively inside streetlamp fixtures." },
            ],
            correctAnswer: "a",
            explanation: "Paragraf 3: burung penyanyi bermigrasi mengandalkan cahaya bintang sehingga terdisorientasi oleh gedung kaca terang.",
            skillTested: "Specific Detail",
          },
          {
            id: "ip2-q8",
            section: "reading",
            type: "sentence-completion",
            questionNumber: 8,
            prompt: "Engineers recommend choosing warm-spectrum LEDs below _____ to keep energy savings while protecting circadian health.",
            options: [
              { id: "a", text: "1,000 lumens" },
              { id: "b", text: "2,700 Kelvin" },
              { id: "c", text: "50 megawatts" },
              { id: "d", text: "60 percent brightness" },
            ],
            correctAnswer: "b",
            explanation: "Kalimat terakhir paragraf 4: 'warm-spectrum LEDs below 2,700 Kelvin'.",
            skillTested: "Sentence Completion",
          },
        ],
      },
    ],
  },

  // =========================================================================
  // IELTS PACK 3: DEEP-SEA HYDROTHERMAL ECOSYSTEMS (8 SOAL)
  // =========================================================================
  {
    id: "ielts-academic-pack-3",
    type: "ielts",
    title: "IELTS Paket 3: Deep-Sea Hydrothermal Vents & Astrobiology",
    subtitle: "Yes/No/Not Given, Inference & Academic Synthesis (Band 7.0 - 9.0)",
    difficulty: "Band 7.0 - 9.0",
    totalTimeMinutes: 20,
    totalQuestions: 8,
    description: "Wacana biologi laut dalam dan astrobiologi tentang ekosistem kemosintesis tanpa sinar matahari.",
    sections: [
      {
        id: "ielts-p3-sec1",
        sectionName: "Passage 3: Life Without Sunlight at the Ocean Floor",
        timeLimitMinutes: 20,
        instructions: "Read the passage and answer Questions 1 to 8.",
        passage: {
          title: "Life Without Sunlight at the Ocean Floor",
          wordCount: 415,
          text: `Until 1977, marine biologists almost universally assumed that all complex food webs on Earth ultimately depended on solar photosynthesis. That paradigm shattered when the research submersible Alvin descended two and a half kilometers along the Galapagos Rift and uncovered towering mineral chimneys discharging superheated, mineral-rich fluid into near-freezing abyssal water. Surrounding these hydrothermal vents thrived dense colonies of giant tube worms, blind shrimp, and clams in perpetual darkness.

Rather than relying on sunlight, primary production at hydrothermal vents is powered by chemosynthesis. Specialized bacteria oxidize hydrogen sulfide and methane emerging from Earth's crust to convert dissolved carbon dioxide into organic nutrients. Giant tube worms lack both a mouth and a digestive tract; instead, they house billions of symbiotic chemosynthetic bacteria inside an internal organ called the trophosome, supplying the microbes with oxygen and sulfide via hemoglobin-rich plumes.

Beyond transforming marine ecology, hydrothermal vents reshaped astrobiology. Alkaline vents, which emit cooler, hydrogen-rich alkaline fluids into slightly acidic ocean water, generate natural proton gradients across porous mineral walls. Several geochemists contend that these natural electrochemical gradients resemble the energy-harvesting membranes of primitive cells, offering a compelling model for how early metabolism may have originated before the evolution of photosynthesis.

This hypothesis has guided planetary missions targeting icy moons such as Jupiter's Europa and Saturn's Enceladus. Spacecraft flybys have already detected plumes of water vapor, organic salts, and molecular hydrogen erupting from cracks in Enceladus's frozen crust, strongly implying active hydrothermal reactions on its hidden seafloor. Consequently, the search for extraterrestrial life no longer confines itself to sun-warmed planetary surfaces.`,
        },
        questions: [
          {
            id: "ip3-q1",
            section: "reading",
            type: "true-false-not-given",
            questionNumber: 1,
            prompt: "Prior to 1977, most marine scientists believed complex ecosystems required energy from sunlight.",
            options: [
              { id: "TRUE", text: "YES (Sesuai pandangan dalam teks)" },
              { id: "FALSE", text: "NO (Bertentangan dengan teks)" },
              { id: "NOT GIVEN", text: "NOT GIVEN (Tidak disebutkan)" },
            ],
            correctAnswer: "TRUE",
            explanation: "Kalimat pertama paragraf 1 menegaskan konsensus sebelum 1977 bahwa semua jaring makanan kompleks bergantung pada fotosintesis matahari.",
            skillTested: "Yes / No / Not Given",
          },
          {
            id: "ip3-q2",
            section: "reading",
            type: "true-false-not-given",
            questionNumber: 2,
            prompt: "Giant tube worms hunt microscopic shrimp using a specialized mouth and stomach.",
            options: [
              { id: "TRUE", text: "YES" },
              { id: "FALSE", text: "NO" },
              { id: "NOT GIVEN", text: "NOT GIVEN" },
            ],
            correctAnswer: "FALSE",
            explanation: "Paragraf 2 menyatakan: 'Giant tube worms lack both a mouth and a digestive tract'.",
            skillTested: "Detail Verification",
          },
          {
            id: "ip3-q3",
            section: "reading",
            type: "true-false-not-given",
            questionNumber: 3,
            prompt: "Spacecraft have already collected living bacterial specimens from Enceladus's subsurface ocean.",
            options: [
              { id: "TRUE", text: "YES" },
              { id: "FALSE", text: "NO" },
              { id: "NOT GIVEN", text: "NOT GIVEN" },
            ],
            correctAnswer: "NOT GIVEN",
            explanation: "Teks hanya menyatakan wahana mendeteksi uap air, garam organik, dan hidrogen molekuler (tanda reaksi hidrotermal), bukan spesimen bakteri hidup.",
            skillTested: "Inference Discipline",
          },
          {
            id: "ip3-q4",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 4,
            prompt: "What role does the trophosome play inside a giant tube worm?",
            options: [
              { id: "a", text: "It filters sunlight down to the abyssal floor." },
              { id: "b", text: "It shelters symbiotic bacteria that synthesize nutrients chemically." },
              { id: "c", text: "It acts as a rigid mineral shell against superheated water." },
              { id: "d", text: "It emits bioluminescent light to attract mates." },
            ],
            correctAnswer: "b",
            explanation: "Paragraf 2: cacing tabung menampung miliaran bakteri kemosintetik simbiotik di dalam organ bernama trophosome.",
            skillTested: "Functional Detail",
          },
          {
            id: "ip3-q5",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 5,
            prompt: "Why do geochemists find alkaline hydrothermal vents particularly significant for origin-of-life theories?",
            options: [
              { id: "a", text: "Their boiling temperatures instantly fuse DNA strands." },
              { id: "b", text: "They create natural proton gradients similar to early cellular membranes." },
              { id: "c", text: "They contain fossilized leaves from ancient continents." },
              { id: "d", text: "They release pure oxygen directly into the atmosphere." },
            ],
            correctAnswer: "b",
            explanation: "Paragraf 3 menjelaskan gradien proton alami di pori mineral menyerupai membran penghasil energi pada sel purba.",
            skillTested: "Scientific Reasoning",
          },
          {
            id: "ip3-q6",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 6,
            prompt: "What evidence suggests hydrothermal activity beneath Enceladus's ice shell?",
            options: [
              { id: "a", text: "Thermal satellite photos of tropical forests" },
              { id: "b", text: "Plumes containing water vapor, organic salts, and molecular hydrogen" },
              { id: "c", text: "Radio transmissions detected by deep-space antennas" },
              { id: "d", text: "Giant tube worm shells photographed on the moon's surface" },
            ],
            correctAnswer: "b",
            explanation: "Paragraf 4: semburan (plumes) uap air, garam organik, dan hidrogen molekuler mengindikasikan reaksi hidrotermal dasar laut.",
            skillTested: "Evidence Extraction",
          },
          {
            id: "ip3-q7",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 7,
            prompt: "The word 'perpetual' in paragraph 1 is closest in meaning to:",
            options: [
              { id: "a", text: "occasional" },
              { id: "b", text: "unending or continuous" },
              { id: "c", text: "artificial" },
              { id: "d", text: "gradually fading" },
            ],
            correctAnswer: "b",
            explanation: "Perpetual darkness berarti kegelapan abadi/terus-menerus tanpa henti.",
            skillTested: "Vocabulary in Context",
          },
          {
            id: "ip3-q8",
            section: "reading",
            type: "integrated-summary",
            questionNumber: 8,
            prompt: "Which statement best captures the main thesis of the entire passage?",
            options: [
              { id: "a", text: "Submersibles are too expensive to explore icy moons." },
              { id: "b", text: "Chemosynthetic vent ecosystems redefined life's energy limits on Earth and broadened astrobiology." },
              { id: "c", text: "Photosynthesis is no longer important for terrestrial plants." },
              { id: "d", text: "Hydrogen sulfide is harmless to all ocean mammals." },
            ],
            correctAnswer: "b",
            explanation: "Teks berprogresi dari penemuan ekosistem kemosintesis 1977 -> mekanisme biologis -> asal-usul metabolisme -> dampaknya pada pencarian kehidupan luar angkasa.",
            skillTested: "Global Summary",
          },
        ],
      },
    ],
  },

  // =========================================================================
  // TOEFL PACK 1: PRINTING PRESS & SCIENTIFIC REVOLUTION (8 SOAL)
  // =========================================================================
  {
    id: "toefl-ibt-pack-1",
    type: "toefl",
    title: "TOEFL Paket 1: Movable Type & The Scientific Revolution",
    subtitle: "Factual, Rhetorical Purpose, Negative Factual & Paraphrase",
    difficulty: "Skor 85 - 115",
    totalTimeMinutes: 18,
    totalQuestions: 8,
    description: "Simulasi Reading TOEFL iBT bertema sejarah sains tentang percetakan huruf lepas dan standar pengetahuan.",
    sections: [
      {
        id: "toefl-p1-sec1",
        sectionName: "Academic Reading: Printing Technology and Scientific Standardization",
        timeLimitMinutes: 18,
        instructions: "Read the university-level passage and answer Questions 1 to 8.",
        passage: {
          title: "Printing Technology and Early Modern Science",
          wordCount: 410,
          text: `Before the introduction of mechanical movable-type printing in fifteenth-century Europe, scholarly knowledge circulated primarily through hand-copied manuscripts. Although medieval scribes worked diligently, every manual transcription inevitably introduced copying errors, distorted anatomical diagrams, and altered numerical tables. As a result, astronomers and physicians working in separate cities rarely consulted identical versions of the same foundational treatise, hampering cumulative verification.

Johannes Gutenberg's metallurgical innovation, combining durable alloy type, oil-based ink, and a modified screw press, transformed not merely the speed of book production but the very reliability of scientific communication. Once a single edition could be printed in hundreds of uniform copies, scholars across Padua, Krakow, and London could examine the exact same star charts and botanical woodcuts simultaneously. Discrepancies in earlier classical authorities, such as Ptolemy's astronomy or Galen's anatomy, became unmistakably visible when laid side by side, encouraging empirical observation over uncritical deference to ancient texts.

Printing also accelerated the rise of vernacular scientific writing. Earlier manuscript culture operated almost exclusively in Latin, restricting access to university-trained clerics. Printers, however, were commercial entrepreneurs seeking broader readerships. By publishing manuals on navigation, metallurgy, and optics in local languages such as Italian, German, and English, they bridged the longstanding divide between theoretical philosophers and practical artisans, whose instrument-making skills proved vital to experimental physics.

Nevertheless, historians caution against viewing print as an automatic guarantor of accuracy. Competitive printers occasionally rushed pirated editions to market with sloppy proofreading, spreading geographic myths just as rapidly as verified discoveries. Only with the later emergence of peer-reviewed scientific societies in the seventeenth century did print's capacity for rapid dissemination become systematically paired with collective error correction.`,
        },
        questions: [
          {
            id: "tp1-q1",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 1,
            prompt: "According to paragraph 1, why was cumulative scientific verification difficult before mechanical printing?",
            options: [
              { id: "a", text: "Medieval universities prohibited the study of astronomy." },
              { id: "b", text: "Hand-copied manuscripts introduced errors and altered diagrams across copies." },
              { id: "c", text: "Paper could not be manufactured in European cities." },
              { id: "d", text: "Scholars refused to translate books into Latin." },
            ],
            correctAnswer: "b",
            explanation: "Paragraf 1 menjelaskan penyalinan manual selalu memicu kesalahan transkripsi dan merusak tabel/diagram sehingga ilmuwan membaca versi berbeda.",
            skillTested: "Factual Information",
          },
          {
            id: "tp1-q2",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 2,
            prompt: "Why does the author mention Ptolemy and Galen in paragraph 2?",
            options: [
              { id: "a", text: "To argue that Gutenberg stole their metallurgical formulas" },
              { id: "b", text: "To illustrate classical authorities whose errors became easier to detect via uniform print copies" },
              { id: "c", text: "To show that ancient scholars used oil-based inks" },
              { id: "d", text: "To prove that printing eliminated the study of anatomy" },
            ],
            correctAnswer: "b",
            explanation: "Rhetorical Purpose: Ptolemy dan Galen disebut sebagai contoh otoritas klasik yang kesalahannya mulai terlihat jelas saat cetakan seragam dibandingkan.",
            skillTested: "Rhetorical Purpose",
          },
          {
            id: "tp1-q3",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 3,
            prompt: "The word 'vernacular' in paragraph 3 is closest in meaning to:",
            options: [
              { id: "a", text: "secretive" },
              { id: "b", text: "native or everyday local language" },
              { id: "c", text: "exclusively mathematical" },
              { id: "d", text: "foreign diplomatic" },
            ],
            correctAnswer: "b",
            explanation: "Paragraf 3 mengontraskan Latin dengan 'local languages such as Italian, German, and English' -> bahasa lokal sehari-hari.",
            skillTested: "Vocabulary in Context",
          },
          {
            id: "tp1-q4",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 4,
            prompt: "What motivated early printers to publish technical manuals in local languages?",
            options: [
              { id: "a", text: "Commercial desire to reach wider markets beyond Latin-reading clerics" },
              { id: "b", text: "Royal decrees banning Latin books across Europe" },
              { id: "c", text: "Shortages of Latin metal type blocks" },
              { id: "d", text: "Orders from seventeenth-century scientific societies" },
            ],
            correctAnswer: "a",
            explanation: "Paragraf 3: 'Printers, however, were commercial entrepreneurs seeking broader readerships.'",
            skillTested: "Cause & Motivation",
          },
          {
            id: "tp1-q5",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 5,
            prompt: "According to paragraph 3, what benefit arose from connecting philosophers with practical artisans?",
            options: [
              { id: "a", text: "Artisans contributed vital instrument-making expertise to experimental physics." },
              { id: "b", text: "Philosophers abandoned theoretical mathematics completely." },
              { id: "c", text: "Artisans replaced clerics as university presidents." },
              { id: "d", text: "Printing costs dropped to zero across Italy." },
            ],
            correctAnswer: "a",
            explanation: "Kalimat terakhir paragraf 3: keahlian pembuat instrumen para perajin terbukti vital bagi fisika eksperimental.",
            skillTested: "Detail Extraction",
          },
          {
            id: "tp1-q6",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 6,
            prompt: "Which of the following is NOT mentioned as a component of Gutenberg's innovation in paragraph 2?",
            options: [
              { id: "a", text: "Durable alloy movable type" },
              { id: "b", text: "Oil-based ink" },
              { id: "c", text: "A modified screw press" },
              { id: "d", text: "Steam-powered rotating cylinders" },
            ],
            correctAnswer: "d",
            explanation: "Negative Factual: alloy type, oil-based ink, dan modified screw press semua disebut; mesin uap (steam-powered) tidak ada.",
            skillTested: "Negative Factual",
          },
          {
            id: "tp1-q7",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 7,
            prompt: "What limitation of early printing do historians emphasize in paragraph 4?",
            options: [
              { id: "a", text: "Printed books dissolved rapidly in humid climates." },
              { id: "b", text: "Commercial haste and pirated editions could spread misinformation as fast as truth." },
              { id: "c", text: "Scientific societies banned printed journals in the 1600s." },
              { id: "d", text: "Only wealthy monarchs were allowed to buy printed maps." },
            ],
            correctAnswer: "b",
            explanation: "Paragraf 4: percetakan bajakan yang terburu-buru menyebarkan mitos secepat temuan terverifikasi sebelum hadirnya peer review.",
            skillTested: "Nuanced Argument",
          },
          {
            id: "tp1-q8",
            section: "reading",
            type: "integrated-summary",
            questionNumber: 8,
            prompt: "Which sentence best expresses the essential information of the final sentence in paragraph 4?",
            options: [
              { id: "a", text: "Print achieved reliable scientific authority only after seventeenth-century societies combined fast distribution with peer correction." },
              { id: "b", text: "Scientific societies stopped using printed books in the seventeenth century due to piracy." },
              { id: "c", text: "Collective error correction existed long before movable-type printing was invented." },
              { id: "d", text: "Rapid dissemination automatically eliminated all geographic myths in the 1500s." },
            ],
            correctAnswer: "a",
            explanation: "Sentence Simplification: gagasan inti kalimat terakhir adalah kecepatan distribusi cetak baru benar-benar akurat saat dipadukan dengan peer review abad ke-17.",
            skillTested: "Sentence Simplification",
          },
        ],
      },
    ],
  },

  // =========================================================================
  // TOEFL PACK 2: PLEISTOCENE MEGAFAUNA EXTINCTION (8 SOAL)
  // =========================================================================
  {
    id: "toefl-ibt-pack-2",
    type: "toefl",
    title: "TOEFL Paket 2: Pleistocene Megafauna Extinction Hypotheses",
    subtitle: "Inference, Reference, Vocabulary & Scientific Debate",
    difficulty: "Skor 90 - 118",
    totalTimeMinutes: 18,
    totalQuestions: 8,
    description: "Wacana paleontologi TOEFL iBT membahas perdebatan kepunahan mamalia raksasa zaman es.",
    sections: [
      {
        id: "toefl-p2-sec1",
        sectionName: "Academic Reading: Climate vs Human Overkill in the Late Pleistocene",
        timeLimitMinutes: 18,
        instructions: "Read the passage carefully and answer Questions 1 to 8.",
        passage: {
          title: "The Mystery of Late Pleistocene Megafauna Extinctions",
          wordCount: 405,
          text: `Between 50,000 and 10,000 years ago, Earth experienced a dramatic wave of extinctions targeting large-bodied mammals, collectively termed megafauna. Woolly mammoths, giant ground sloths, saber-toothed cats, and marsupial lions vanished across Australia, the Americas, and Eurasia, whereas smaller rodents and birds largely persisted. For over half a century, paleoecologists have debated whether abrupt climatic warming or expanding human hunting pressures triggered this selective collapse.

Proponents of the climate hypothesis point out that the end of the last Ice Age brought swift shifts in temperature and precipitation. Vast steppe-tundra grasslands, which sustained massive herds of grazing mammoths, shrank rapidly as dense boreal forests and peatlands expanded northward. Because large herbivores reproduce slowly and require extensive territories, sudden habitat fragmentation could have pushed their populations below viable recovery thresholds.

Critics of a purely climatic explanation, however, emphasize an intriguing chronological pattern. Earlier interglacial warming cycles over the previous million years had repeatedly shrunk grasslands without triggering mass megafaunal die-offs. In contrast, radiocarbon dating indicates that extinction pulses closely tracked the staggered arrival of anatomically modern humans on each landmass: roughly 45,000 years ago in Australia, 13,000 years ago in North America, and under 1,000 years ago on isolated islands like New Zealand and Madagascar. Animals that had evolved without human predators were behaviorally naive, making them easy targets for coordinated hunters.

Recent ancient-DNA sediment studies increasingly favor a synergistic model rather than a single culprit. Climate-driven habitat contraction concentrated surviving herds into isolated refugia, where even moderate anthropogenic hunting delivered the final blow. Notably, Africa retained much of its megafauna precisely because elephants and rhinoceroses co-evolved alongside hominins for millions of years, developing wariness long before modern hunting weapons appeared.`,
        },
        questions: [
          {
            id: "tp2-q1",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 1,
            prompt: "What made the Late Pleistocene extinctions notably selective according to paragraph 1?",
            options: [
              { id: "a", text: "Only marine reptiles disappeared." },
              { id: "b", text: "Large-bodied mammals vanished while smaller rodents and birds mostly survived." },
              { id: "c", text: "Extinctions occurred exclusively in tropical Africa." },
              { id: "d", text: "All plant species went extinct simultaneously." },
            ],
            correctAnswer: "b",
            explanation: "Paragraf 1 mengontraskan punahnya mamalia bertubuh besar (megafauna) sementara hewan pengerat kecil dan burung umumnya bertahan.",
            skillTested: "Factual Detail",
          },
          {
            id: "tp2-q2",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 2,
            prompt: "Why were large herbivores especially vulnerable to rapid habitat fragmentation in paragraph 2?",
            options: [
              { id: "a", text: "They have slow reproductive rates and need vast foraging territories." },
              { id: "b", text: "They could not tolerate cold temperatures." },
              { id: "c", text: "They fed exclusively on dense boreal pine needles." },
              { id: "d", text: "They migrated annually to New Zealand." },
            ],
            correctAnswer: "a",
            explanation: "Paragraf 2: 'Because large herbivores reproduce slowly and require extensive territories...'",
            skillTested: "Cause & Effect",
          },
          {
            id: "tp2-q3",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 3,
            prompt: "What strongest counterargument do critics raise against a purely climatic cause in paragraph 3?",
            options: [
              { id: "a", text: "The Ice Age never actually ended in Eurasia." },
              { id: "b", text: "Previous warming cycles did not cause mass extinctions, whereas die-offs matched human arrival timelines." },
              { id: "c", text: "Radiocarbon dating cannot measure bones older than 5,000 years." },
              { id: "d", text: "Australia lacked grasslands throughout the Pleistocene." },
            ],
            correctAnswer: "b",
            explanation: "Siklus pemanasan interglasial sebelumnya tidak memusnahkan megafauna, sementara waktu kepunahan selalu sejajar dengan kedatangan manusia di tiap benua/pulau.",
            skillTested: "Evaluating Evidence",
          },
          {
            id: "tp2-q4",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 4,
            prompt: "The phrase 'behaviorally naive' in paragraph 3 implies that newly encountered animals:",
            options: [
              { id: "a", text: "were unusually aggressive toward small rodents" },
              { id: "b", text: "had no instinctive fear of human hunters" },
              { id: "c", text: "migrated away before hunters arrived" },
              { id: "d", text: "lived exclusively inside deep caves" },
            ],
            correctAnswer: "b",
            explanation: "Karena berevolusi tanpa predator manusia, hewan-hewan tersebut tidak punya rasa takut instingtif terhadap pemburu manusia.",
            skillTested: "Inference",
          },
          {
            id: "tp2-q5",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 5,
            prompt: "In paragraph 4, the word 'anthropogenic' is closest in meaning to:",
            options: [
              { id: "a", text: "volcanic" },
              { id: "b", text: "human-caused" },
              { id: "c", text: "seasonal" },
              { id: "d", text: "genetic" },
            ],
            correctAnswer: "b",
            explanation: "Anthropogenic berasal dari akar kata anthropos (manusia) + genic (berasal dari) = disebabkan oleh aktivitas manusia.",
            skillTested: "Vocabulary in Context",
          },
          {
            id: "tp2-q6",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 6,
            prompt: "What does the synergistic model in paragraph 4 propose?",
            options: [
              { id: "a", text: "Climate shrinkage isolated herds, making them unable to survive added human hunting." },
              { id: "b", text: "Climate change and hunting operated independently in completely different eras." },
              { id: "c", text: "Ancient DNA proves humans never hunted mammoths." },
              { id: "d", text: "Boreal forests completely prevented humans from entering America." },
            ],
            correctAnswer: "a",
            explanation: "Model sinergis menggabungkan keduanya: penyusutan habitat akibat iklim menyudutkan kawanan ke kantong terisolasi lalu perburuan manusia menuntaskan kepunahan.",
            skillTested: "Synthesis",
          },
          {
            id: "tp2-q7",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 7,
            prompt: "Why does the author mention African elephants and rhinoceroses at the end of paragraph 4?",
            options: [
              { id: "a", text: "To explain why Africa preserved more megafauna due to long co-evolution with hominins" },
              { id: "b", text: "To prove that Africa had no climatic shifts during the Ice Age" },
              { id: "c", text: "To argue that modern weapons originated in Madagascar" },
              { id: "d", text: "To show that elephants are smaller than Pleistocene rodents" },
            ],
            correctAnswer: "a",
            explanation: "Rhetorical Purpose: contoh gajah dan badak Afrika membuktikan bahwa ko-evolusi panjang bersama hominin menumbuhkan kewaspadaan bertahan hidup.",
            skillTested: "Rhetorical Purpose",
          },
          {
            id: "tp2-q8",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 8,
            prompt: "In paragraph 2, the pronoun 'their' in 'pushed their populations below viable recovery thresholds' refers to:",
            options: [
              { id: "a", text: "peatlands" },
              { id: "b", text: "large herbivores" },
              { id: "c", text: "proponents" },
              { id: "d", text: "boreal forests" },
            ],
            correctAnswer: "b",
            explanation: "Pronoun Reference: 'Because large herbivores reproduce slowly... pushed their populations...' -> 'their' merujuk pada 'large herbivores'.",
            skillTested: "Pronoun Reference",
          },
        ],
      },
    ],
  },

  // =========================================================================
  // TOEFL PACK 3: BEHAVIORAL ECONOMICS & CHOICE ARCHITECTURE (8 SOAL)
  // =========================================================================
  {
    id: "toefl-ibt-pack-3",
    type: "toefl",
    title: "TOEFL Paket 3: Behavioral Economics & Public Policy Nudges",
    subtitle: "Author Purpose, Inference, Vocabulary & Policy Critique",
    difficulty: "Skor 90 - 120",
    totalTimeMinutes: 18,
    totalQuestions: 8,
    description: "Wacana ekonomi perilaku TOEFL iBT tentang Prospect Theory, loss aversion, dan desain kebijakan publik.",
    sections: [
      {
        id: "toefl-p3-sec1",
        sectionName: "Academic Reading: Heuristics, Loss Aversion, and Choice Architecture",
        timeLimitMinutes: 18,
        instructions: "Read the passage and answer Questions 1 to 8.",
        passage: {
          title: "Behavioral Economics and Choice Architecture",
          wordCount: 400,
          text: `Classical economic theory historically modeled citizens as rational agents who systematically weigh costs and benefits to maximize long-term utility. Yet decades of laboratory experiments pioneered by psychologists Daniel Kahneman and Amos Tversky revealed that everyday judgment departs predictably from textbook rationality. Because human attention is finite, decision-makers rely on cognitive shortcuts called heuristics, which save mental effort but expose individuals to systematic biases.

One of the most influential findings of Prospect Theory is loss aversion: the psychological asymmetry in which losing a given sum of money hurts roughly twice as much as gaining the identical amount feels rewarding. Consequently, people frequently cling to underperforming investments or outdated routines simply to avoid crystallizing a perceived loss. Status-quo bias reinforces this tendency, causing consumers and employees to stay with default options even when switching would clearly improve their financial welfare.

Drawing on these insights, policymakers began applying choice architecture, often termed nudging, to improve social outcomes without imposing coercive bans or hefty taxes. A classic example involves workplace retirement plans. When employees must actively fill out enrollment paperwork (opt-in), participation rates often hover around fifty percent. Merely changing the default to automatic enrollment, while preserving every worker's full freedom to opt out, routinely lifts savings participation above eighty-five percent.

Despite impressive field results, behavioral interventions face thoughtful scrutiny. Critics warn that default nudges address friction rather than root structural inequities: automatic enrollment cannot help low-wage workers who lack disposable income to save in the first place. Furthermore, analysts stress that transparent public oversight is essential so that choice architecture serves citizens' declared welfare rather than quietly advancing commercial interests.`,
        },
        questions: [
          {
            id: "tp3-q1",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 1,
            prompt: "How does behavioral economics challenge classical economic theory in paragraph 1?",
            options: [
              { id: "a", text: "It argues that money has no psychological value." },
              { id: "b", text: "It shows human choices rely on mental shortcuts prone to predictable biases rather than pure calculation." },
              { id: "c", text: "It claims laboratory experiments cannot study human attention." },
              { id: "d", text: "It proves consumers never care about long-term costs." },
            ],
            correctAnswer: "b",
            explanation: "Paragraf 1 mengontraskan model agen rasional klasik dengan temuan bahwa manusia memakai heuristik yang rentan bias sistematis.",
            skillTested: "Contrast Analysis",
          },
          {
            id: "tp3-q2",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 2,
            prompt: "According to paragraph 2, what does 'loss aversion' describe?",
            options: [
              { id: "a", text: "The tendency to feel losses roughly twice as intensely as equivalent gains" },
              { id: "b", text: "A government policy that reimburses stock market investors" },
              { id: "c", text: "The refusal to accept salary raises at work" },
              { id: "d", text: "A mathematical error made only by untrained students" },
            ],
            correctAnswer: "a",
            explanation: "Paragraf 2 mendefinisikan loss aversion sebagai asimetri psikologis di mana rasa sakit kehilangan sekitar 2x lebih kuat daripada kesenangan memperoleh jumlah sama.",
            skillTested: "Definition Extraction",
          },
          {
            id: "tp3-q3",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 3,
            prompt: "Why does the author present the workplace retirement enrollment example in paragraph 3?",
            options: [
              { id: "a", text: "To argue that governments should ban opt-out clauses" },
              { id: "b", text: "To demonstrate how altering a default option can dramatically raise participation without removing freedom" },
              { id: "c", text: "To show that employees dislike filling out tax forms" },
              { id: "d", text: "To prove that fifty percent of workers do not want to retire" },
            ],
            correctAnswer: "b",
            explanation: "Contoh pensiun otomatis (opt-out) membuktikan efektivitas nudging tanpa larangan paksa atau pajak tinggi.",
            skillTested: "Rhetorical Purpose",
          },
          {
            id: "tp3-q4",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 4,
            prompt: "The word 'coercive' in paragraph 3 is closest in meaning to:",
            options: [
              { id: "a", text: "voluntary" },
              { id: "b", text: "forceful or compulsory" },
              { id: "c", text: "experimental" },
              { id: "d", text: "inexpensive" },
            ],
            correctAnswer: "b",
            explanation: "Coercive bans berarti larangan yang bersifat memaksa (dikontraskan dengan kebebasan memilih opt-out).",
            skillTested: "Vocabulary in Context",
          },
          {
            id: "tp3-q5",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 5,
            prompt: "Which of the following is NOT true about nudging according to the passage?",
            options: [
              { id: "a", text: "It draws upon insights about status-quo bias." },
              { id: "b", text: "It preserves the option for individuals to opt out." },
              { id: "c", text: "It completely solves root income inequality for low-wage workers." },
              { id: "d", text: "It requires public transparency to prevent commercial misuse." },
            ],
            correctAnswer: "c",
            explanation: "Paragraf 4 menegaskan kritik bahwa nudging hanya mengatasi hambatan administratif, bukan akar ketimpangan pendapatan.",
            skillTested: "Negative Factual",
          },
          {
            id: "tp3-q6",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 6,
            prompt: "What ethical safeguard do analysts emphasize at the end of paragraph 4?",
            options: [
              { id: "a", text: "Keeping default settings secret from the public" },
              { id: "b", text: "Ensuring transparent public oversight so nudges serve citizen welfare" },
              { id: "c", text: "Transferring all policy design to private advertisers" },
              { id: "d", text: "Eliminating all default options from digital forms" },
            ],
            correctAnswer: "b",
            explanation: "Kalimat terakhir paragraf 4: pengawasan publik yang transparan sangat penting agar desain pilihan berpihak pada kesejahteraan warga.",
            skillTested: "Specific Detail",
          },
          {
            id: "tp3-q7",
            section: "reading",
            type: "multiple-choice",
            questionNumber: 7,
            prompt: "What can be inferred about status-quo bias from paragraph 2?",
            options: [
              { id: "a", text: "People may remain in inferior plans purely because switching demands active effort." },
              { id: "b", text: "Consumers always research every alternative option weekly." },
              { id: "c", text: "Status-quo bias disappears completely when salaries increase." },
              { id: "d", text: "It only affects financial traders in laboratory settings." },
            ],
            correctAnswer: "a",
            explanation: "Paragraf 2: status-quo bias membuat orang bertahan pada opsi default bahkan ketika berpindah jelas menguntungkan secara finansial.",
            skillTested: "Inference",
          },
          {
            id: "tp3-q8",
            section: "reading",
            type: "integrated-summary",
            questionNumber: 8,
            prompt: "Which statement best summarizes the overall tone and conclusion of the passage?",
            options: [
              { id: "a", text: "Nudging is completely ineffective and should be abandoned immediately." },
              { id: "b", text: "Choice architecture is a powerful behavioral tool, but it must complement structural policy and remain transparent." },
              { id: "c", text: "Classical economics was entirely right about human rationality." },
              { id: "d", text: "Retirement plans should replace all government taxation." },
            ],
            correctAnswer: "b",
            explanation: "Nada penulis seimbang: mengakui hasil lapangan choice architecture yang kuat namun menekankan batas struktural dan perlunya transparansi.",
            skillTested: "Tone & Summary",
          },
        ],
      },
    ],
  },
];

export function getMockExamsByType(type: "ielts" | "toefl"): MockExam[] {
  return SAMPLE_MOCK_EXAMS.filter((e) => e.type === type);
}
