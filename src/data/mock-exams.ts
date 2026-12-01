import type {
  CTestBlank,
  ExamQuestion,
  ExamQuestionOption,
  ExamType,
  MockExam,
  MockExamSection,
  MockItemFormat,
  MockQuestion,
  MockSection,
  ScoreBandConversion,
  ToeflModuleStage,
} from "@/types/exam";
import {
  calculateOfficialIeltsOverall,
  calculateToeflItpTotal,
  convertIeltsRawToBand,
  convertToefl2026ToDualScore,
  convertToeflItpSection,
  gradeIeltsGapFill,
} from "../lib/examScoring";

export type {
  CTestBlank,
  ExamQuestion,
  ExamQuestionOption,
  ExamType,
  MockExam,
  MockExamSection,
  MockItemFormat,
  MockQuestion,
  MockSection,
  ScoreBandConversion,
  ToeflModuleStage,
};

export {
  calculateOfficialIeltsOverall,
  calculateToeflItpTotal,
  convertIeltsRawToBand,
  convertToefl2026ToDualScore,
  convertToeflItpSection,
  gradeIeltsGapFill,
};

function countWords(text: string): number {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

function makePassage(title: string, text: string): { title: string; text: string; wordCount: number } {
  return {
    title,
    text,
    wordCount: countWords(text),
  };
}

export const IELTS_SCORE_TABLE: ScoreBandConversion[] = [
  { rawScoreRange: [39, 40], bandScore: 9.0, cefrLevel: "C2", description: "Expert User - Full operational command of the language." },
  { rawScoreRange: [37, 38], bandScore: 8.5, cefrLevel: "C2", description: "Very Good User (High) - Fully operational command with rare unsystematic inaccuracies." },
  { rawScoreRange: [35, 36], bandScore: 8.0, cefrLevel: "C1", description: "Very Good User - Handles complex detailed argumentation well." },
  { rawScoreRange: [32, 34], bandScore: 7.5, cefrLevel: "C1", description: "Good User (High) - Generally handles complex language well." },
  { rawScoreRange: [30, 31], bandScore: 7.0, cefrLevel: "C1", description: "Good User - Operational command with occasional inaccuracies in unfamiliar contexts." },
  { rawScoreRange: [26, 29], bandScore: 6.5, cefrLevel: "B2", description: "Competent User (High) - Effective command despite some inaccuracies." },
  { rawScoreRange: [23, 25], bandScore: 6.0, cefrLevel: "B2", description: "Competent User - Generally effective command in familiar situations." },
  { rawScoreRange: [18, 22], bandScore: 5.5, cefrLevel: "B2", description: "Modest User (High) - Partial command, copes with overall meaning in most situations." },
  { rawScoreRange: [16, 17], bandScore: 5.0, cefrLevel: "B1", description: "Modest User - Partial command, likely to make frequent mistakes." },
  { rawScoreRange: [13, 15], bandScore: 4.5, cefrLevel: "B1", description: "Limited User (High) - Basic competence is limited to familiar situations." },
  { rawScoreRange: [10, 12], bandScore: 4.0, cefrLevel: "B1", description: "Limited User - Frequent problems in understanding and expression." },
  { rawScoreRange: [6, 9], bandScore: 3.5, cefrLevel: "A2", description: "Extremely Limited User - Conveys and understands only general meaning in very familiar situations." },
  { rawScoreRange: [4, 5], bandScore: 3.0, cefrLevel: "A2", description: "Extremely Limited User - Severe breakdown in academic comprehension." },
  { rawScoreRange: [1, 3], bandScore: 2.0, cefrLevel: "A1", description: "Intermittent User - Isolated word recognition only." },
  { rawScoreRange: [0, 0], bandScore: 0.0, cefrLevel: "A1", description: "No Assessable Response - Zero correct items recorded." },
];

export function calculateIELTSBand(rawScore: number, totalQuestions = 40): ScoreBandConversion {
  const band = convertIeltsRawToBand(rawScore, totalQuestions, "academic-reading");
  const exact = IELTS_SCORE_TABLE.find((entry) => entry.bandScore === band);
  if (exact) return exact;
  if (band <= 0) return IELTS_SCORE_TABLE[IELTS_SCORE_TABLE.length - 1];
  const closest = IELTS_SCORE_TABLE.reduce((best, entry) =>
    Math.abs(entry.bandScore - band) < Math.abs(best.bandScore - band) ? entry : best,
  );
  return { ...closest, bandScore: band };
}

export function calculateTOEFL2026Band(
  rawScore: number,
  totalQuestions: number,
  adaptiveTier?: "lower" | "upper",
): {
  band1to6: number;
  legacyScore120: number;
  cefr: string;
  evaluation: string;
} {
  const res = convertToefl2026ToDualScore(rawScore, totalQuestions, adaptiveTier);
  return {
    band1to6: res.band1to6,
    legacyScore120: res.legacyScore120,
    cefr: res.cefr,
    evaluation: res.description,
  };
}

export function calculateTOEFLScore(
  rawScore: number,
  totalQuestions: number,
  adaptiveTier?: "lower" | "upper",
): { scoreOutOf120: number; band1to6: number; cefr: string; evaluation: string } {
  const modern = calculateTOEFL2026Band(rawScore, totalQuestions, adaptiveTier);
  return {
    scoreOutOf120: modern.legacyScore120,
    band1to6: modern.band1to6,
    cefr: modern.cefr,
    evaluation: modern.evaluation,
  };
}

export const SAMPLE_MOCK_EXAMS: MockExam[] = [
  // =========================================================================
  // IELTS ACADEMIC PACK 1: SUSTAINABLE URBAN SYSTEMS & THERMAL ARCHITECTURE (18 SOAL)
  // =========================================================================
  {
    id: "ielts-academic-pack-1",
    type: "ielts",
    title: "IELTS Academic Paket 1: Sustainable Timber & Passive Cooling",
    subtitle: "2 Passages: TFNG, YNNG, Matching Headings/Features, Gap-Fill & Choose TWO",
    difficulty: "Band 6.5 - 8.5",
    totalTimeMinutes: 35,
    totalQuestions: 18,
    description:
      "Simulasi bacaan akademis 2 seksi bergaya komputer: arsitektur kayu rekayasa (CLT) dan menara angin pendingin pasif di kota gurun.",
    sections: [
      {
        id: "ielts-p1-sec1",
        sectionName: "Passage 1: Cross-Laminated Timber and Carbon Architecture",
        timeLimitMinutes: 18,
        instructions:
          "Read Passage 1 carefully and answer Questions 1 to 9. Observe word limits strictly on completion items.",
        passage: makePassage(
          "Cross-Laminated Timber and the Carbon Architecture of Modern Cities",
          `A. In the early twenty-first century, rapid urbanization intensified environmental pressure on metropolitan skylines, compelling structural engineers and municipal planners to re-evaluate conventional building materials. Traditional concrete and steel manufacturing account for approximately fifteen percent of global greenhouse gas emissions. In response to this ecological strain, a resurgence in mass timber construction, principally utilizing Cross-Laminated Timber (CLT), has gained momentum across European and North American cities. By bonding kiln-dried softwood planks in alternating perpendicular grain layers under hydraulic pressure, manufacturers create structural panels whose strength-to-weight ratio rivals reinforced concrete while remaining far lighter to transport and hoist into dense urban cores.

B. Unlike Portland cement, which releases carbon dioxide during limestone calcination, sustainably harvested timber sequesters atmospheric carbon throughout its lifecycle, effectively transforming modern high-rises into long-term carbon sinks rather than emission sources. Fire-safety tests further demonstrate that modern engineered timber achieves fire-resistance ratings comparable to structural steel, as the outer charred layer insulates the internal wooden core during extreme heat exposure. Moreover, because CLT panels are prefabricated with millimeter precision off-site, construction schedules can be shortened by up to thirty percent while minimizing urban noise and dust pollution. Smaller crane footprints and fewer concrete mixer deliveries also ease traffic bottlenecks around tight downtown construction lots.

C. However, environmental analysts remain cautious regarding supply chain governance and long-term material durability. Critics argue that unless timber harvesting is strictly audited against deforestation benchmarks, the widespread adoption of mass timber could inadvertently accelerate biodiversity loss in vulnerable boreal ecosystems. Moisture management presents an equally pressing technical hurdle: untreated timber exposed to prolonged humidity risks structural warping unless protected by vapor-permeable membranes. Consequently, construction insurers often require real-time wireless moisture sensors embedded inside load-bearing joints before underwriting multi-storey wooden projects, alongside strict on-site weatherproofing schedules during wet seasons.

D. Beyond forestry and moisture, building tall structures out of lightweight wood introduces subtle acoustic and aerodynamic trade-offs. Because timber floor assemblies weigh roughly one-fifth as much as poured concrete slabs, low-frequency footsteps between apartments and wind-induced swaying on upper floors transmit more readily through the frame. To preserve residential comfort without forfeiting weight savings, engineers counteract these effects by installing floating screed layers and tuned mass dampers inside upper storeys. These additions raise upfront design complexity, yet field evaluations in completed towers report occupant satisfaction matching conventional concrete residences.

E. Regulatory frameworks have gradually caught up with these engineering advances. Municipal governments in cities such as Zurich, Vienna, and Vancouver have already reformed building codes to permit timber high-rises exceeding twenty storeys, signaling a decisive architectural paradigm shift. Even so, few industry leaders predict the total disappearance of mineral materials. Instead, most structural engineers envision hybrid towers that combine reinforced concrete cores with lightweight timber floor plates to optimize both seismic stability and carbon reduction.`,
        ),
        questions: [
          {
            id: "ip1-q1",
            section: "reading",
            type: "true-false-not-given",
            itemFormat: "tfng",
            questionTypeLabel: "True/False/Not Given",
            questionNumber: 1,
            prompt:
              "Concrete and steel production together generate roughly fifteen percent of worldwide greenhouse gas emissions.",
            options: [
              { id: "TRUE", text: "TRUE" },
              { id: "FALSE", text: "FALSE" },
              { id: "NOT GIVEN", text: "NOT GIVEN" },
            ],
            correctAnswer: "TRUE",
            evidenceQuote:
              "Traditional concrete and steel manufacturing account for approximately fifteen percent of global greenhouse gas emissions.",
            explanation:
              "Paragraf A menyatakan secara langsung bahwa produksi beton dan baja menyumbang sekitar 15% emisi gas rumah kaca global.",
            skillTested: "Factual Verification",
          },
          {
            id: "ip1-q2",
            section: "reading",
            type: "true-false-not-given",
            itemFormat: "tfng",
            questionTypeLabel: "True/False/Not Given",
            questionNumber: 2,
            prompt:
              "Engineered mass timber offers noticeably weaker fire resistance than conventional structural steel.",
            options: [
              { id: "TRUE", text: "TRUE" },
              { id: "FALSE", text: "FALSE" },
              { id: "NOT GIVEN", text: "NOT GIVEN" },
            ],
            correctAnswer: "FALSE",
            evidenceQuote:
              "modern engineered timber achieves fire-resistance ratings comparable to structural steel, as the outer charred layer insulates the internal wooden core during extreme heat exposure.",
            explanation:
              "Paragraf B membantah klaim tersebut: ketahanan api kayu rekayasa sebanding dengan baja struktural berkat lapisan arang pelindung di bagian luar.",
            skillTested: "Contradiction Detection",
          },
          {
            id: "ip1-q3",
            section: "reading",
            type: "true-false-not-given",
            itemFormat: "tfng",
            questionTypeLabel: "True/False/Not Given",
            questionNumber: 3,
            prompt:
              "City authorities in Tokyo have mandated that all new towers taller than twenty storeys use CLT by 2030.",
            options: [
              { id: "TRUE", text: "TRUE" },
              { id: "FALSE", text: "FALSE" },
              { id: "NOT GIVEN", text: "NOT GIVEN" },
            ],
            correctAnswer: "NOT GIVEN",
            evidenceQuote:
              "Municipal governments in cities such as Zurich, Vienna, and Vancouver have already reformed building codes to permit timber high-rises exceeding twenty storeys",
            explanation:
              "Paragraf E hanya menyebut reformasi aturan di Zurich, Vienna, dan Vancouver; mandat kota Tokyo tidak pernah disebutkan dalam teks.",
            skillTested: "Unstated Information",
          },
          {
            id: "ip1-q4",
            section: "reading",
            type: "matching-headings",
            itemFormat: "matching",
            questionTypeLabel: "Matching Headings",
            questionNumber: 4,
            prompt: "Choose the heading that best summarizes Paragraph C.",
            options: [
              { id: "i", text: "i. How cement kilns release carbon dioxide" },
              { id: "ii", text: "ii. Forestry oversight concerns and humidity vulnerabilities" },
              { id: "iii", text: "iii. Why European cities outlawed steel frames" },
              { id: "iv", text: "iv. Acoustic performance of lightweight wooden floors" },
            ],
            correctAnswer: "ii",
            evidenceQuote:
              "unless timber harvesting is strictly audited against deforestation benchmarks, the widespread adoption of mass timber could inadvertently accelerate biodiversity loss in vulnerable boreal ecosystems.",
            explanation:
              "Paragraf C berfokus pada dua risiko utama: perlunya audit tata kelola hutan boreal serta kendala teknis kelembapan (moisture management).",
            skillTested: "Matching Headings",
          },
          {
            id: "ip1-q5",
            section: "reading",
            type: "matching-headings",
            itemFormat: "matching",
            questionTypeLabel: "Matching Headings",
            questionNumber: 5,
            prompt: "Choose the heading that best summarizes Paragraph D.",
            options: [
              { id: "i", text: "i. Counteracting sound transmission and wind movement in timber towers" },
              { id: "ii", text: "ii. Insurance requirements for subterranean wooden foundations" },
              { id: "iii", text: "iii. Historical timber bridges across North America" },
              { id: "iv", text: "iv. Why occupants reject concrete apartment buildings" },
            ],
            correctAnswer: "i",
            evidenceQuote:
              "engineers counteract these effects by installing floating screed layers and tuned mass dampers inside upper storeys.",
            explanation:
              "Paragraf D menjelaskan dampak bobot ringan kayu terhadap rambatan suara langkah dan goyangan angin serta solusinya (floating screed & tuned mass dampers).",
            skillTested: "Matching Headings",
          },
          {
            id: "ip1-q6",
            section: "reading",
            type: "sentence-completion",
            itemFormat: "gap-fill",
            questionTypeLabel: "Gap-Fill",
            questionNumber: 6,
            prompt:
              "Complete the sentence using NO MORE THAN TWO WORDS from the passage: Untreated timber exposed to extended humidity can warp structurally unless shielded by ____________.",
            correctAnswer: "vapor-permeable membranes",
            acceptedAnswers: ["vapor-permeable membranes", "vapour-permeable membranes"],
            maxWords: 2,
            evidenceQuote:
              "untreated timber exposed to prolonged humidity risks structural warping unless protected by vapor-permeable membranes.",
            explanation:
              "Paragraf C menyebut 'vapor-permeable membranes'. Kata majemuk bertanda hubung ('vapor-permeable') dihitung 1 kata dalam IELTS, sehingga total 2 kata.",
            skillTested: "Sentence Completion",
          },
          {
            id: "ip1-q7",
            section: "reading",
            type: "sentence-completion",
            itemFormat: "gap-fill",
            questionTypeLabel: "Gap-Fill",
            questionNumber: 7,
            prompt:
              "Complete the sentence using NO MORE THAN THREE WORDS from the passage: To reduce upper-floor sway and vibration, designers install floating screed layers together with ____________.",
            correctAnswer: "tuned mass dampers",
            acceptedAnswers: ["tuned mass dampers"],
            maxWords: 3,
            evidenceQuote:
              "engineers counteract these effects by installing floating screed layers and tuned mass dampers inside upper storeys.",
            explanation:
              "Paragraf D secara persis menyebutkan 'tuned mass dampers' (3 kata) sebagai peredam goyangan pada lantai atas.",
            skillTested: "Sentence Completion",
          },
          {
            id: "ip1-q8",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-multi",
            questionTypeLabel: "Multiple Choice (Choose TWO)",
            questionNumber: 8,
            prompt:
              "Choose TWO letters (A-E). Which TWO benefits of off-site CLT prefabrication are mentioned in Paragraph B?",
            options: [
              { id: "a", text: "A. It eliminates the need for municipal building permits." },
              { id: "b", text: "B. It can cut construction timelines by up to thirty percent." },
              { id: "c", text: "C. It removes the need for moisture membranes in humid regions." },
              { id: "d", text: "D. It lowers urban noise and airborne dust at building sites." },
              { id: "e", text: "E. It guarantees zero wind vibration in buildings above twenty storeys." },
            ],
            correctAnswer: ["b", "d"],
            multiCorrectIndices: [1, 3],
            evidenceQuote:
              "because CLT panels are prefabricated with millimeter precision off-site, construction schedules can be shortened by up to thirty percent while minimizing urban noise and dust pollution.",
            explanation:
              "Paragraf B menyebut dua keunggulan langsung prefabrikasi CLT: mempercepat jadwal konstruksi hingga 30% (B) dan menekan polusi suara serta debu kota (D).",
            skillTested: "Multi-Detail Selection",
          },
          {
            id: "ip1-q9",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Multiple Choice",
            questionNumber: 9,
            prompt:
              "According to Paragraph E, what long-term structural model do most engineers anticipate for tall urban buildings?",
            options: [
              { id: "a", text: "Low-rise wooden estates replacing metropolitan office districts" },
              { id: "b", text: "All-timber skyscrapers replacing steel and concrete in every seismic zone" },
              { id: "c", text: "Pure steel frames clad in decorative wooden panels" },
              { id: "d", text: "Hybrid towers pairing reinforced concrete cores with lightweight timber floor plates" },
            ],
            correctAnswer: "d",
            evidenceQuote:
              "most structural engineers envision hybrid towers that combine reinforced concrete cores with lightweight timber floor plates to optimize both seismic stability and carbon reduction.",
            explanation:
              "Kalimat penutup Paragraf E menegaskan mayoritas insinyur memilih menara hibrida (inti beton bertulang + pelat lantai kayu ringan).",
            skillTested: "Author Conclusion",
          },
        ],
      },
      {
        id: "ielts-p1-sec2",
        sectionName: "Passage 2: Passive Cooling and Vernacular Windcatchers",
        timeLimitMinutes: 17,
        instructions:
          "Read Passage 2 carefully and answer Questions 10 to 18. Distinguish between the writer's views and unstated assumptions.",
        passage: makePassage(
          "Passive Cooling and Vernacular Windcatchers in Arid Metropolises",
          `A. Across the rapidly expanding desert cities of the Middle East and South Asia, mechanical air conditioning accounts for more than half of peak summer electricity consumption, straining municipal grids during prolonged heatwaves. Yet architectural historian Dr. Leila Haddad argues that pre-industrial builders achieved remarkable indoor comfort through spatial geometry rather than energy-intensive machinery. Nowhere is this legacy clearer than in the silhouette of the Persian badgir, or windcatcher: tall masonry towers rising above traditional rooftops in historic Yazd and coastal Dubai to harvest prevailing breezes without a single moving mechanical part.

B. A windcatcher exploits basic pressure differentials and buoyancy. Openings near the top of the tower face the dominant wind direction, directing cooler elevated breezes downward across shaded subterranean water basins to generate evaporative cooling. By the time this conditioned airflow enters living quarters below, indoor temperatures can drop by eight to twelve degrees Celsius relative to sunlit streets. When prevailing breezes subside after dark, the tall shaft reverses into a solar chimney, drawing warm stagnant air upward and exhausting it into the cool night sky, thereby flushing accumulated daytime warmth from interior rooms.

C. Windcatchers rarely operated in isolation; they worked in concert with high-mass building envelopes and microclimatic courtyards. In a two-year monitoring study across historic earthen districts, field measurements led by architect Henrik Lindholm demonstrated that thick earthen walls delay peak daytime heat transfer by up to ten hours, while shaded central courtyards act as reservoirs that retain denser cool air settled overnight. Because outer surfaces radiate stored heat away after midnight, interior rooms remain habitable well into the following afternoon without mechanical refrigeration, even when outdoor shade temperatures climb past forty-five degrees Celsius.

D. Rather than treating these principles as museum curiosities, contemporary engineers are adapting them for twenty-first-century civic architecture. Over the past decade, engineer Priya Nair has led hybrid architectural retrofits across university campuses in Abu Dhabi and Rajasthan. Her designs retain the vertical pressure shaft of classical towers while pairing automated louvers with low-energy exhaust fans so ventilation channels close automatically during dust storms and boost airflow during stagnant afternoons. Post-occupancy audits indicate that these hybrid halls cut annual cooling energy demand by nearly forty percent compared with sealed glass annexes.

E. Nevertheless, researchers caution against romanticizing vernacular techniques as a universal substitute for modern HVAC systems. Urban climatologist Dr. Tomas Vega cautions that tightly clustered glass skyscrapers obstruct prevailing airflow and discharge waste heat from mechanical chillers, severely reducing the pressure gradients that passive towers depend upon. In addition, evaporative shafts lose efficiency in muggy coastal climates where ambient air is already saturated with moisture. Vega concludes that vernacular windtowers perform best as part of integrated district planning rather than isolated replacements for mechanical refrigeration in humid coastal zones.`,
        ),
        questions: [
          {
            id: "ip1-q10",
            section: "reading",
            type: "yes-no-not-given",
            itemFormat: "ynng",
            questionTypeLabel: "Yes/No/Not Given",
            questionNumber: 10,
            prompt:
              "Dr. Leila Haddad believes pre-industrial desert architects achieved indoor comfort primarily through building geometry rather than mechanical power.",
            options: [
              { id: "YES", text: "YES" },
              { id: "NO", text: "NO" },
              { id: "NOT GIVEN", text: "NOT GIVEN" },
            ],
            correctAnswer: "YES",
            evidenceQuote:
              "architectural historian Dr. Leila Haddad argues that pre-industrial builders achieved remarkable indoor comfort through spatial geometry rather than energy-intensive machinery.",
            explanation:
              "Paragraf A secara tegas menyatakan pandangan Dr. Leila Haddad bahwa arsitek pra-industri mengandalkan geometri ruang, bukan mesin boros energi.",
            skillTested: "Writer & Expert Claims",
          },
          {
            id: "ip1-q11",
            section: "reading",
            type: "yes-no-not-given",
            itemFormat: "ynng",
            questionTypeLabel: "Yes/No/Not Given",
            questionNumber: 11,
            prompt:
              "Windcatchers become completely useless once nighttime breezes stop blowing.",
            options: [
              { id: "YES", text: "YES" },
              { id: "NO", text: "NO" },
              { id: "NOT GIVEN", text: "NOT GIVEN" },
            ],
            correctAnswer: "NO",
            evidenceQuote:
              "When prevailing breezes subside after dark, the tall shaft reverses into a solar chimney, drawing warm stagnant air upward and exhausting it into the cool night sky",
            explanation:
              "Paragraf B membantah klaim tersebut: saat angin mereda pada malam hari, poros menara berbalik fungsi menjadi cerobong surya yang membuang udara hangat ke langit malam.",
            skillTested: "Functional Contrast",
          },
          {
            id: "ip1-q12",
            section: "reading",
            type: "yes-no-not-given",
            itemFormat: "ynng",
            questionTypeLabel: "Yes/No/Not Given",
            questionNumber: 12,
            prompt:
              "Priya Nair's hybrid university halls cost less to construct than standard glass annexes.",
            options: [
              { id: "YES", text: "YES" },
              { id: "NO", text: "NO" },
              { id: "NOT GIVEN", text: "NOT GIVEN" },
            ],
            correctAnswer: "NOT GIVEN",
            evidenceQuote:
              "Post-occupancy audits indicate that these hybrid halls cut annual cooling energy demand by nearly forty percent compared with sealed glass annexes.",
            explanation:
              "Paragraf D hanya melaporkan penghematan energi pendinginan tahunan sebesar hampir 40%, tanpa membandingkan biaya konstruksi awal bangunan.",
            skillTested: "Inference Discipline",
          },
          {
            id: "ip1-q13",
            section: "reading",
            type: "matching-headings",
            itemFormat: "matching",
            questionTypeLabel: "Matching Features",
            questionNumber: 13,
            prompt:
              "Match this finding to the correct specialist: Documented a ten-hour lag in daytime heat passing through thick earthen walls.",
            options: [
              { id: "a", text: "A. Dr. Leila Haddad" },
              { id: "b", text: "B. Henrik Lindholm" },
              { id: "c", text: "C. Priya Nair" },
              { id: "d", text: "D. Dr. Tomas Vega" },
            ],
            correctAnswer: "b",
            evidenceQuote:
              "field measurements led by architect Henrik Lindholm demonstrated that thick earthen walls delay peak daytime heat transfer by up to ten hours",
            explanation:
              "Paragraf C mengaitkan pengukuran lapangan penundaan panas 10 jam pada dinding tanah liat tebal secara langsung dengan Henrik Lindholm.",
            skillTested: "Matching Features",
          },
          {
            id: "ip1-q14",
            section: "reading",
            type: "matching-headings",
            itemFormat: "matching",
            questionTypeLabel: "Matching Features",
            questionNumber: 14,
            prompt:
              "Match this viewpoint to the correct specialist: Noted that high-rise glass clusters block airflow and weaken passive pressure gradients.",
            options: [
              { id: "a", text: "A. Dr. Leila Haddad" },
              { id: "b", text: "B. Henrik Lindholm" },
              { id: "c", text: "C. Priya Nair" },
              { id: "d", text: "D. Dr. Tomas Vega" },
            ],
            correctAnswer: "d",
            evidenceQuote:
              "Urban climatologist Dr. Tomas Vega cautions that tightly clustered glass skyscrapers obstruct prevailing airflow and discharge waste heat from mechanical chillers",
            explanation:
              "Paragraf E menyajikan peringatan Dr. Tomas Vega mengenai hambatan angin dan panas buangan pencakar langit kaca.",
            skillTested: "Matching Features",
          },
          {
            id: "ip1-q15",
            section: "reading",
            type: "sentence-completion",
            itemFormat: "gap-fill",
            questionTypeLabel: "Gap-Fill",
            questionNumber: 15,
            prompt:
              "Complete the sentence using NO MORE THAN TWO WORDS from Passage 2: Channeling elevated breezes over shaded underground water pools creates ____________.",
            correctAnswer: "evaporative cooling",
            acceptedAnswers: ["evaporative cooling"],
            maxWords: 2,
            evidenceQuote:
              "directing cooler elevated breezes downward across shaded subterranean water basins to generate evaporative cooling.",
            explanation:
              "Paragraf B menyebutkan persis frasa 2 kata 'evaporative cooling' sebagai efek pendinginan melalui kolam air bawah tanah.",
            skillTested: "Sentence Completion",
          },
          {
            id: "ip1-q16",
            section: "reading",
            type: "sentence-completion",
            itemFormat: "gap-fill",
            questionTypeLabel: "Gap-Fill",
            questionNumber: 16,
            prompt:
              "Complete the sentence using NO MORE THAN TWO WORDS from Passage 2: Hybrid campus towers combine low-energy exhaust fans with ____________ that shut automatically during dust storms.",
            correctAnswer: "automated louvers",
            acceptedAnswers: ["automated louvers", "automated louvres"],
            maxWords: 2,
            evidenceQuote:
              "pairing automated louvers with low-energy exhaust fans so ventilation channels close automatically during dust storms",
            explanation:
              "Paragraf D menyebut 'automated louvers' (2 kata) yang menutup otomatis saat badai debu melanda.",
            skillTested: "Sentence Completion",
          },
          {
            id: "ip1-q17",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-multi",
            questionTypeLabel: "Multiple Choice (Choose TWO)",
            questionNumber: 17,
            prompt:
              "Choose TWO letters (A-E). Which TWO limitations of passive windcatchers are highlighted in Paragraph E?",
            options: [
              { id: "a", text: "A. Dense skyscrapers disrupt wind flow and release chiller exhaust." },
              { id: "b", text: "B. Masonry towers collapse rapidly in dry inland deserts." },
              { id: "c", text: "C. Evaporative shafts lose cooling efficiency in humid coastal air." },
              { id: "d", text: "D. Automated louvers consume more power than full HVAC chillers." },
              { id: "e", text: "E. City ordinances ban subterranean water basins across Asia." },
            ],
            correctAnswer: ["a", "c"],
            multiCorrectIndices: [0, 2],
            evidenceQuote:
              "tightly clustered glass skyscrapers obstruct prevailing airflow and discharge waste heat from mechanical chillers, severely reducing the pressure gradients that passive towers depend upon. In addition, evaporative shafts lose efficiency in muggy coastal climates",
            explanation:
              "Paragraf E menyebut dua hambatan spesifik: pencakar langit padat menghalangi angin & membuang panas chiller (A), serta udara pantai yang lembap menurunkan efisiensi evaporasi (C).",
            skillTested: "Multi-Detail Selection",
          },
          {
            id: "ip1-q18",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Multiple Choice",
            questionNumber: 18,
            prompt:
              "What overall conclusion does Dr. Tomas Vega reach at the end of Passage 2?",
            options: [
              { id: "a", text: "Passive windtowers should immediately replace all refrigeration in coastal ports." },
              { id: "b", text: "Vernacular towers work best inside coordinated district planning rather than as lone humid-zone replacements." },
              { id: "c", text: "Glass towers should always be built without exhaust fans." },
              { id: "d", text: "Windcatchers are only useful as historical tourist attractions." },
            ],
            correctAnswer: "b",
            evidenceQuote:
              "vernacular windtowers perform best as part of integrated district planning rather than isolated replacements for mechanical refrigeration in humid coastal zones.",
            explanation:
              "Kalimat terakhir Paragraf E menekankan bahwa menara angin paling efektif bila terintegrasi dalam tata ruang distrik, bukan sebagai pengganti tunggal AC di pesisir lembap.",
            skillTested: "Global Conclusion",
          },
        ],
      },
    ],
  },

  // =========================================================================
  // IELTS ACADEMIC PACK 2: CHRONOBIOLOGY & OCEANIC BIOACOUSTICS (18 SOAL)
  // =========================================================================
  {
    id: "ielts-academic-pack-2",
    type: "ielts",
    title: "IELTS Academic Paket 2: Circadian Biology & Marine Bioacoustics",
    subtitle: "2 Passages: TFNG, YNNG, Matching Headings/Features, Gap-Fill & Choose TWO",
    difficulty: "Band 7.0 - 8.5",
    totalTimeMinutes: 35,
    totalQuestions: 18,
    description:
      "Teks ilmiah 2 seksi: pengaruh cahaya biru perkotaan terhadap jam biologis serta dampak polusi suara kapal terhadap komunikasi biota laut.",
    sections: [
      {
        id: "ielts-p2-sec1",
        sectionName: "Passage 1: Artificial Light at Night and the Biological Clock",
        timeLimitMinutes: 18,
        instructions:
          "Read Passage 1 carefully and answer Questions 1 to 9. Observe word limits strictly on gap-fill items.",
        passage: makePassage(
          "Artificial Light at Night and the Disrupted Biological Clock",
          `A. For nearly all of evolutionary history, terrestrial organisms synchronized their physiology to a predictable alternation between solar daylight and nocturnal darkness. In mammals, this internal circadian rhythm is orchestrated by a tiny cluster of roughly twenty thousand neurons in the hypothalamus known as the suprachiasmatic nucleus (SCN). Specialized retinal ganglion cells containing a light-sensitive pigment called melanopsin detect ambient blue-wavelength light and relay timing signals directly to the SCN, which in turn governs core body temperature, hormone release, and nocturnal cellular repair. Because this neural pacemaker evolved beneath natural skies, even modest artificial illumination at night can trick the brain into behaving as though dawn has arrived hours prematurely.

B. Over the past two decades, the rapid municipal transition from warm sodium-vapor streetlamps to energy-efficient white light-emitting diodes (LEDs) has dramatically altered urban nightscapes across every continent. Although white LEDs lower electricity expenditure by up to fifty percent, many early installations emit intense short-wavelength blue light peaking around 460 nanometers. Clinical trials confirm that exposure to blue-rich illumination after sunset suppresses nocturnal melatonin secretion far more potently than amber lighting, delaying sleep onset and impairing next-day cognitive vigilance. Indoor evening habits compound this street-level glare, as backlit tablets and smartphones deliver concentrated blue spectra directly into the eyes minutes before bedtime.

C. Epidemiological cohorts suggest that chronic circadian misalignment carries broader public-health costs beyond momentary fatigue. Longitudinal studies tracking hospital nurses and night-shift logistics workers reveal higher incidence of insulin resistance, hypertension, and mood disorders when internal biological clocks remain persistently out of phase with sleeping schedules. While laboratory lighting is not the sole factor driving these outcomes, occupational health researchers note that architectural blue-light exposure compounds metabolic strain and raises long-term municipal healthcare outlays. Several European hospitals have consequently begun installing circadian-tuned ward lighting that shifts gradually from crisp daylight tones at noon to dim amber hues after sunset.

D. The ecological disruption extends well beyond human bedrooms. Entomologists monitoring nocturnal pollinators in illuminated European meadows observed a sixty percent decline in nighttime flower visits compared with unlit control plots. Because nocturnal moths also cross-pollinate wild flora and agricultural crops that diurnal bees overlook, light pollution indirectly diminishes daytime fruit and seed yields. Similarly, migratory songbirds navigating by starlight frequently become disoriented around brightly lit glass skyscrapers, leading to fatal window collisions during spring and autumn migrations. Coastal light spill also misleads newly hatched sea turtles, drawing them inland toward roadside headlights rather than the moonlit horizon of the ocean.

E. Encouragingly, lighting engineers stress that curbing artificial skyglow does not require sacrificing pedestrian visibility or street safety. Full-cutoff shielded fixtures that direct illumination strictly downward eliminate wasted upward glare, while adaptive motion sensors dim empty corridors after midnight. By shifting municipal procurement standards toward warm-spectrum LEDs below 2,700 Kelvin, cities can preserve substantial energy savings while restoring biological darkness for residents and wildlife alike.`,
        ),
        questions: [
          {
            id: "ip2-q1",
            section: "reading",
            type: "true-false-not-given",
            itemFormat: "tfng",
            questionTypeLabel: "True/False/Not Given",
            questionNumber: 1,
            prompt:
              "Specialized cells in the retina use melanopsin to detect blue-wavelength light and send timing cues to the SCN.",
            options: [
              { id: "TRUE", text: "TRUE" },
              { id: "FALSE", text: "FALSE" },
              { id: "NOT GIVEN", text: "NOT GIVEN" },
            ],
            correctAnswer: "TRUE",
            evidenceQuote:
              "Specialized retinal ganglion cells containing a light-sensitive pigment called melanopsin detect ambient blue-wavelength light and relay timing signals directly to the SCN",
            explanation:
              "Paragraf A menjelaskan secara eksplisit peran sel ganglion retina bermelanopsin dalam mendeteksi cahaya biru dan mengirim sinyal ke SCN.",
            skillTested: "Factual Accuracy",
          },
          {
            id: "ip2-q2",
            section: "reading",
            type: "true-false-not-given",
            itemFormat: "tfng",
            questionTypeLabel: "True/False/Not Given",
            questionNumber: 2,
            prompt:
              "Municipal white LED streetlamps typically consume more electricity than older sodium-vapor lamps.",
            options: [
              { id: "TRUE", text: "TRUE" },
              { id: "FALSE", text: "FALSE" },
              { id: "NOT GIVEN", text: "NOT GIVEN" },
            ],
            correctAnswer: "FALSE",
            evidenceQuote:
              "Although white LEDs lower electricity expenditure by up to fifty percent, many early installations emit intense short-wavelength blue light",
            explanation:
              "Paragraf B justru menyatakan LED putih memangkas belanja listrik hingga 50%, sehingga pernyataan konsumsi listrik lebih tinggi adalah FALSE.",
            skillTested: "Contradiction Detection",
          },
          {
            id: "ip2-q3",
            section: "reading",
            type: "true-false-not-given",
            itemFormat: "tfng",
            questionTypeLabel: "True/False/Not Given",
            questionNumber: 3,
            prompt:
              "European Union directives already ban every streetlamp exceeding 2,700 Kelvin across member states.",
            options: [
              { id: "TRUE", text: "TRUE" },
              { id: "FALSE", text: "FALSE" },
              { id: "NOT GIVEN", text: "NOT GIVEN" },
            ],
            correctAnswer: "NOT GIVEN",
            evidenceQuote:
              "By shifting municipal procurement standards toward warm-spectrum LEDs below 2,700 Kelvin, cities can preserve substantial energy savings",
            explanation:
              "Paragraf E hanya menyarankan standar pengadaan kota di bawah 2,700 Kelvin tanpa menyebut adanya larangan hukum Uni Eropa.",
            skillTested: "Unstated Information",
          },
          {
            id: "ip2-q4",
            section: "reading",
            type: "matching-headings",
            itemFormat: "matching",
            questionTypeLabel: "Matching Headings",
            questionNumber: 4,
            prompt: "Choose the heading that best matches Paragraph C.",
            options: [
              { id: "i", text: "i. Chronic health risks tied to persistent circadian misalignment" },
              { id: "ii", text: "ii. How retinal pigments evolved in nocturnal mammals" },
              { id: "iii", text: "iii. Cost comparison of amber versus blue LED bulbs" },
              { id: "iv", text: "iv. Why hospital nurses prefer daytime shifts" },
            ],
            correctAnswer: "i",
            evidenceQuote:
              "Longitudinal studies tracking hospital nurses and night-shift logistics workers reveal higher incidence of insulin resistance, hypertension, and mood disorders",
            explanation:
              "Paragraf C membahas dampak kesehatan jangka panjang (resistensi insulin, hipertensi, gangguan suasana hati) akibat pergeseran jam biologis kronis.",
            skillTested: "Matching Headings",
          },
          {
            id: "ip2-q5",
            section: "reading",
            type: "matching-headings",
            itemFormat: "matching",
            questionTypeLabel: "Matching Headings",
            questionNumber: 5,
            prompt: "Choose the heading that best matches Paragraph E.",
            options: [
              { id: "i", text: "i. Why darker neighborhoods inevitably increase traffic accidents" },
              { id: "ii", text: "ii. Practical lighting engineering balancing safety with dark skies" },
              { id: "iii", text: "iii. Returning metropolitan centers to nineteenth-century gas lamps" },
              { id: "iv", text: "iv. Replacing street lighting with personal melatonin supplements" },
            ],
            correctAnswer: "ii",
            evidenceQuote:
              "lighting engineers stress that curbing artificial skyglow does not require sacrificing pedestrian visibility or street safety.",
            explanation:
              "Paragraf E memaparkan solusi teknis praktis: kap lampu penuh mengarah ke bawah, sensor gerak adaptif, dan LED hangat < 2,700 Kelvin.",
            skillTested: "Matching Headings",
          },
          {
            id: "ip2-q6",
            section: "reading",
            type: "sentence-completion",
            itemFormat: "gap-fill",
            questionTypeLabel: "Gap-Fill",
            questionNumber: 6,
            prompt:
              "Complete the sentence using ONE WORD from Passage 1: Specialized retinal ganglion cells rely on a pigment named ____________ to sense ambient blue light.",
            correctAnswer: "melanopsin",
            acceptedAnswers: ["melanopsin"],
            maxWords: 1,
            evidenceQuote:
              "Specialized retinal ganglion cells containing a light-sensitive pigment called melanopsin detect ambient blue-wavelength light",
            explanation:
              "Paragraf A secara langsung menamai pigmen peka cahaya tersebut 'melanopsin' (1 kata).",
            skillTested: "Sentence Completion",
          },
          {
            id: "ip2-q7",
            section: "reading",
            type: "sentence-completion",
            itemFormat: "gap-fill",
            questionTypeLabel: "Gap-Fill",
            questionNumber: 7,
            prompt:
              "Complete the sentence using NO MORE THAN THREE WORDS from Passage 1: Cities can reduce unnecessary nighttime brightness on empty streets after midnight by installing ____________.",
            correctAnswer: "adaptive motion sensors",
            acceptedAnswers: ["adaptive motion sensors", "motion sensors"],
            maxWords: 3,
            evidenceQuote:
              "while adaptive motion sensors dim empty corridors after midnight.",
            explanation:
              "Paragraf E menyebut 'adaptive motion sensors' (3 kata) untuk meredupkan jalanan kosong lewat tengah malam tanpa mengurangi keselamatan.",
            skillTested: "Sentence Completion",
          },
          {
            id: "ip2-q8",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-multi",
            questionTypeLabel: "Multiple Choice (Choose TWO)",
            questionNumber: 8,
            prompt:
              "Choose TWO letters (A-E). Which TWO ecological impacts of nighttime urban lighting are described in Paragraph D?",
            options: [
              { id: "a", text: "A. A sharp drop in nocturnal pollinator visits that indirectly reduces daytime plant yields." },
              { id: "b", text: "B. Soil overheating that kills meadow grass roots within days." },
              { id: "c", text: "C. Migratory songbirds losing starlight orientation and striking illuminated glass buildings." },
              { id: "d", text: "D. Diurnal bees switching entirely to midnight foraging." },
              { id: "e", text: "E. Rapid expansion of predatory owl colonies inside streetlamps." },
            ],
            correctAnswer: ["a", "c"],
            multiCorrectIndices: [0, 2],
            evidenceQuote:
              "observed a sixty percent decline in nighttime flower visits compared with unlit control plots. Because nocturnal moths also cross-pollinate wild flora and agricultural crops that diurnal bees overlook, light pollution indirectly diminishes daytime fruit and seed yields. Similarly, migratory songbirds navigating by starlight frequently become disoriented around brightly lit glass skyscrapers",
            explanation:
              "Paragraf D memaparkan dua dampak ekologis: turunnya penyerbukan ngengat malam yang ikut mengurangi hasil panen siang (A) dan tabrakan burung migrasi pada gedung kaca terang (C).",
            skillTested: "Multi-Detail Selection",
          },
          {
            id: "ip2-q9",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Multiple Choice",
            questionNumber: 9,
            prompt:
              "According to Paragraph B, what immediate biological effect follows exposure to blue-rich light after sunset?",
            options: [
              { id: "a", text: "Permanent blindness in retinal ganglion cells" },
              { id: "b", text: "Accelerated nocturnal melatonin release" },
              { id: "c", text: "Potent suppression of melatonin, delaying sleep onset and next-day alertness" },
              { id: "d", text: "Higher electricity consumption in residential homes" },
            ],
            correctAnswer: "c",
            evidenceQuote:
              "exposure to blue-rich illumination after sunset suppresses nocturnal melatonin secretion far more potently than amber lighting, delaying sleep onset and impairing next-day cognitive vigilance.",
            explanation:
              "Paragraf B menegaskan cahaya kaya gelombang biru menekan sekresi melatonin, menunda tidur, dan menurunkan kewaspadaan kognitif keesokan harinya.",
            skillTested: "Cause and Effect",
          },
        ],
      },
      {
        id: "ielts-p2-sec2",
        sectionName: "Passage 2: Oceanic Bioacoustics and Marine Communication",
        timeLimitMinutes: 17,
        instructions:
          "Read Passage 2 carefully and answer Questions 10 to 18.",
        passage: makePassage(
          "Oceanic Bioacoustics and the Masking of Marine Communication",
          `A. Because sunlight penetrates only a few hundred meters into open seawater, vision is a secondary sense across most of the world's oceans. Sound, by contrast, travels more than four times faster in water than in air and propagates across entire ocean basins with remarkably little attenuation. Over millions of years, marine organisms evolved intricate acoustic networks to locate prey, coordinate migration, defend territories, and attract mates across vast dark expanses. Even before human vessels entered the water, natural ocean soundscapes already pulsed with crashing surf, shifting polar sea ice, undersea earthquakes, and biological choruses.

B. During the industrial era, however, commercial shipping has transformed the underwater soundscape. Deep-sea hydrophone arrays maintained by marine acoustician Dr. Mei-Ling Zhou reveal that ambient low-frequency noise along major container routes has roughly doubled in acoustic intensity every decade since the 1960s. Because cargo vessel propeller cavitation overlaps directly with the low-frequency bands used by blue and fin whales, Zhou calculates that chronic shipping traffic can shrink a whale's effective communication radius by up to eighty percent, a phenomenon known as acoustic masking. Seismic airgun surveys conducted for offshore energy exploration add intense impulsive booms that echo across hundreds of kilometers of continental shelf.

C. Noise pollution affects far smaller coastal inhabitants as well. Coral reef ecologist Dr. Samuel Osei demonstrated through underwater playback experiments that microscopic fish and crab larvae rely on the crackling chorus of snapping shrimp and reef fishes to locate healthy nursery habitats from kilometers offshore. When small motorboats pass overhead, high-frequency engine noise drowns out these subtle biological guideposts, causing drifting larvae to swim past suitable reefs and lowering juvenile settlement rates. Over multiple breeding seasons, chronically noisy bays therefore struggle to replenish degraded coral communities even when water quality improves.

D. Marine mammals display some short-term flexibility when confronted with noisy corridors, yet adaptation carries hidden energetic costs. Cetacean behaviorist Dr. Clara Novak documented right whales and humpbacks raising the volume and pitch of their calls in busy shipping lanes, a vocal adjustment analogous to the human Lombard effect in crowded restaurants. Even so, Novak's hormone analyses of floating fecal samples showed persistently elevated stress glucocorticoids whenever vessel density peaked inside seasonal calving bays, proving that vocal shifts alone do not shield animals from chronic physiological strain. Mother-calf pairs are especially vulnerable because quiet low-amplitude contact calls used to avoid predators are easily buried beneath distant engine rumble.

E. Unlike persistent chemical pollutants or seabed plastic debris, underwater noise vanishes the instant its source quiets down, making policy intervention unusually rewarding. Maritime trials off western Canada confirm that voluntary ship slowdowns from fourteen to eleven knots cut underwater acoustic energy by nearly half while simultaneously lowering bunker fuel burn and carbon emissions. Combined with redesigned low-cavitation propellers and seasonal lane realignments around whale nurseries, quieter ocean transit offers a rare win-win for both shipping economics and marine conservation.`,
        ),
        questions: [
          {
            id: "ip2-q10",
            section: "reading",
            type: "yes-no-not-given",
            itemFormat: "ynng",
            questionTypeLabel: "Yes/No/Not Given",
            questionNumber: 10,
            prompt:
              "Dr. Clara Novak's findings indicate that changing vocal volume and pitch fully protects whales from shipping stress.",
            options: [
              { id: "YES", text: "YES" },
              { id: "NO", text: "NO" },
              { id: "NOT GIVEN", text: "NOT GIVEN" },
            ],
            correctAnswer: "NO",
            evidenceQuote:
              "proving that vocal shifts alone do not shield animals from chronic physiological strain.",
            explanation:
              "Paragraf D menegaskan analisis hormon stres tetap meningkat saat lalu lintas padat, membuktikan perubahan vokal saja tidak melindungi paus dari stres fisiologis.",
            skillTested: "Claim Contradiction",
          },
          {
            id: "ip2-q11",
            section: "reading",
            type: "yes-no-not-given",
            itemFormat: "ynng",
            questionTypeLabel: "Yes/No/Not Given",
            questionNumber: 11,
            prompt:
              "The writer considers ocean noise mitigation unusually promising because acoustic pollution disappears immediately once noise sources are reduced.",
            options: [
              { id: "YES", text: "YES" },
              { id: "NO", text: "NO" },
              { id: "NOT GIVEN", text: "NOT GIVEN" },
            ],
            correctAnswer: "YES",
            evidenceQuote:
              "Unlike persistent chemical pollutants or seabed plastic debris, underwater noise vanishes the instant its source quiets down, making policy intervention unusually rewarding.",
            explanation:
              "Paragraf E menyatakan secara langsung bahwa tidak seperti plastik atau polutan kimia, kebisingan bawah air langsung hilang begitu sumbernya diredam.",
            skillTested: "Writer Attitude",
          },
          {
            id: "ip2-q12",
            section: "reading",
            type: "yes-no-not-given",
            itemFormat: "ynng",
            questionTypeLabel: "Yes/No/Not Given",
            questionNumber: 12,
            prompt:
              "International maritime treaties currently impose heavy financial fines on container ships exceeding eleven knots.",
            options: [
              { id: "YES", text: "YES" },
              { id: "NO", text: "NO" },
              { id: "NOT GIVEN", text: "NOT GIVEN" },
            ],
            correctAnswer: "NOT GIVEN",
            evidenceQuote:
              "Maritime trials off western Canada confirm that voluntary ship slowdowns from fourteen to eleven knots cut underwater acoustic energy by nearly half",
            explanation:
              "Paragraf E hanya membahas uji coba perlambatan sukarela di Kanada Barat; perjanjian internasional berisi denda finansial tidak disebutkan.",
            skillTested: "Inference Discipline",
          },
          {
            id: "ip2-q13",
            section: "reading",
            type: "matching-headings",
            itemFormat: "matching",
            questionTypeLabel: "Matching Features",
            questionNumber: 13,
            prompt:
              "Match this finding to the correct researcher: Calculated that shipping traffic can reduce a baleen whale's communication range by up to 80 percent.",
            options: [
              { id: "a", text: "A. Dr. Mei-Ling Zhou" },
              { id: "b", text: "B. Dr. Samuel Osei" },
              { id: "c", text: "C. Dr. Clara Novak" },
            ],
            correctAnswer: "a",
            evidenceQuote:
              "Zhou calculates that chronic shipping traffic can shrink a whale's effective communication radius by up to eighty percent, a phenomenon known as acoustic masking.",
            explanation:
              "Paragraf B mengaitkan perhitungan penyusutan radius komunikasi paus hingga 80% dengan Dr. Mei-Ling Zhou.",
            skillTested: "Matching Features",
          },
          {
            id: "ip2-q14",
            section: "reading",
            type: "matching-headings",
            itemFormat: "matching",
            questionTypeLabel: "Matching Features",
            questionNumber: 14,
            prompt:
              "Match this finding to the correct researcher: Showed that motorboat noise disrupts tiny reef larvae homing in on snapping shrimp sounds.",
            options: [
              { id: "a", text: "A. Dr. Mei-Ling Zhou" },
              { id: "b", text: "B. Dr. Samuel Osei" },
              { id: "c", text: "C. Dr. Clara Novak" },
            ],
            correctAnswer: "b",
            evidenceQuote:
              "Coral reef ecologist Dr. Samuel Osei demonstrated through underwater playback experiments that microscopic fish and crab larvae rely on the crackling chorus of snapping shrimp",
            explanation:
              "Paragraf C melaporkan eksperimen Dr. Samuel Osei tentang larva ikan dan kepiting terumbu karang yang terganggu suara kapal motor.",
            skillTested: "Matching Features",
          },
          {
            id: "ip2-q15",
            section: "reading",
            type: "sentence-completion",
            itemFormat: "gap-fill",
            questionTypeLabel: "Gap-Fill",
            questionNumber: 15,
            prompt:
              "Complete the sentence using NO MORE THAN TWO WORDS from Passage 2: The shrinking of a whale's communication range by overlapping vessel noise is called ____________.",
            correctAnswer: "acoustic masking",
            acceptedAnswers: ["acoustic masking"],
            maxWords: 2,
            evidenceQuote:
              "shrink a whale's effective communication radius by up to eighty percent, a phenomenon known as acoustic masking.",
            explanation:
              "Paragraf B mendefinisikan fenomena tersebut tepat dengan istilah 2 kata 'acoustic masking'.",
            skillTested: "Sentence Completion",
          },
          {
            id: "ip2-q16",
            section: "reading",
            type: "sentence-completion",
            itemFormat: "gap-fill",
            questionTypeLabel: "Gap-Fill",
            questionNumber: 16,
            prompt:
              "Complete the sentence using NO MORE THAN TWO WORDS from Passage 2: Raising call loudness and pitch in noisy shipping lanes parallels the human ____________.",
            correctAnswer: "Lombard effect",
            acceptedAnswers: ["Lombard effect"],
            maxWords: 2,
            evidenceQuote:
              "a vocal adjustment analogous to the human Lombard effect in crowded restaurants.",
            explanation:
              "Paragraf D menyebut penyesuaian suara paus itu sejajar dengan 'Lombard effect' pada manusia.",
            skillTested: "Sentence Completion",
          },
          {
            id: "ip2-q17",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-multi",
            questionTypeLabel: "Multiple Choice (Choose TWO)",
            questionNumber: 17,
            prompt:
              "Choose TWO letters (A-E). Which TWO benefits resulted from voluntary vessel slowdowns off western Canada in Paragraph E?",
            options: [
              { id: "a", text: "A. Underwater acoustic energy dropped by nearly half." },
              { id: "b", text: "B. Container ships doubled their cargo weight capacity." },
              { id: "c", text: "C. Bunker fuel consumption and carbon emissions fell simultaneously." },
              { id: "d", text: "D. Snapping shrimp colonies stopped producing reef crackle." },
              { id: "e", text: "E. Sunlight penetrated twice as deep into open ocean waters." },
            ],
            correctAnswer: ["a", "c"],
            multiCorrectIndices: [0, 2],
            evidenceQuote:
              "voluntary ship slowdowns from fourteen to eleven knots cut underwater acoustic energy by nearly half while simultaneously lowering bunker fuel burn and carbon emissions.",
            explanation:
              "Paragraf E menyebut dua manfaat sekaligus dari perlambatan kapal: energi suara bawah laut turun hampir setengah (A) serta konsumsi bahan bakar & emisi karbon menurun (C).",
            skillTested: "Multi-Detail Selection",
          },
          {
            id: "ip2-q18",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Multiple Choice",
            questionNumber: 18,
            prompt:
              "Why is sound the primary long-distance sensory channel in the open ocean according to Paragraph A?",
            options: [
              { id: "a", text: "Sound moves over four times faster in water than in air and travels vast distances with minimal loss." },
              { id: "b", text: "Seawater blocks sound waves while amplifying sunlight." },
              { id: "c", text: "Marine animals lack eyes below twenty meters depth." },
              { id: "d", text: "Commercial shipping echoes help fish navigate open basins." },
            ],
            correctAnswer: "a",
            evidenceQuote:
              "Sound, by contrast, travels more than four times faster in water than in air and propagates across entire ocean basins with remarkably little attenuation.",
            explanation:
              "Paragraf A mengontraskan penetrasi cahaya yang dangkal dengan kecepatan rambat suara (> 4x udara) dan minimnya pelemahan (attenuation) di air laut.",
            skillTested: "Main Detail Extraction",
          },
        ],
      },
    ],
  },

  // =========================================================================
  // IELTS ACADEMIC PACK 3: HYDROTHERMAL ASTROBIOLOGY & ICE CORE ARCHIVES (18 SOAL)
  // =========================================================================
  {
    id: "ielts-academic-pack-3",
    type: "ielts",
    title: "IELTS Academic Paket 3: Hydrothermal Vents & Polar Ice Cores",
    subtitle: "2 Passages: YNNG, TFNG, Matching Headings/Features, Gap-Fill & Choose TWO",
    difficulty: "Band 7.0 - 9.0",
    totalTimeMinutes: 35,
    totalQuestions: 18,
    description:
      "Wacana sains tingkat lanjut 2 seksi: ekosistem kemosintesis dasar laut dalam serta arsip iklim purba dari inti es Antartika.",
    sections: [
      {
        id: "ielts-p3-sec1",
        sectionName: "Passage 1: Hydrothermal Chemosynthesis and Habitability",
        timeLimitMinutes: 18,
        instructions:
          "Read Passage 1 carefully and answer Questions 1 to 9.",
        passage: makePassage(
          "Hydrothermal Chemosynthesis and the Redefinition of Habitability",
          `A. Until 1977, marine biologists almost universally assumed that every complex food web on Earth ultimately depended on solar photosynthesis. That paradigm shattered when the research submersible Alvin descended two and a half kilometers along the Galapagos Rift and uncovered towering mineral chimneys discharging superheated, mineral-rich fluid into near-freezing abyssal water. Surrounding these hydrothermal vents thrived dense colonies of giant tube worms, blind shrimp, and clams flourishing in perpetual darkness without a trace of sunlight. Subsequent deep-ocean expeditions along the Mid-Atlantic Ridge and the Indian Ocean triple junction quickly confirmed that vent communities were not isolated freaks of nature, but a global subterranean biosphere.

B. Rather than harvesting photons, primary production around hydrothermal vents is powered by chemosynthesis. Specialized bacteria oxidize hydrogen sulfide and methane emerging from Earth's crust to convert dissolved carbon dioxide into organic nutrients. Giant tube worms lack both a mouth and a digestive tract; instead, they house billions of symbiotic chemosynthetic bacteria inside an internal organ called the trophosome, supplying the microbes with oxygen and sulfide via crimson hemoglobin-rich plumes. Even more remarkably, vent shrimp and crabs graze directly on thick microbial mats coating chimney exteriors, sustaining multi-layered abyssal food webs miles beneath the sunlit ocean surface.

C. Beyond transforming deep-sea ecology, hydrothermal vents reshaped theories regarding the origin of life. Alkaline vents, which release cooler, hydrogen-rich alkaline fluids into slightly acidic ocean water, generate natural proton gradients across porous mineral walls. Several geochemists contend that these natural electrochemical gradients resemble the energy-harvesting membranes of primitive cells, offering a plausible blueprint for how early cellular metabolism emerged long before photosynthesis evolved. Because catalytic iron-sulfur minerals inside chimney pores also mimic active sites found in ancient metabolic enzymes, researchers increasingly view alkaline vent chambers as natural prebiotic reactors.

D. This geochemical model has reshaped planetary missions targeting icy moons in the outer solar system, notably Jupiter's Europa and Saturn's Enceladus. Spacecraft flybys have already detected plumes of water vapor, organic salts, and molecular hydrogen erupting from fractures in Enceladus's frozen shell, strongly implying active hydrothermal reactions on its concealed seafloor. Consequently, astrobiologists no longer restrict the habitable zone exclusively to sun-warmed planetary surfaces. Future robotic orbiters carrying sensitive mass spectrometers aim to sample these cryovolcanic jets directly without needing to drill through kilometers of solid ice.

E. Back on Earth, however, the same mineral chimneys that fascinate scientists have attracted commercial deep-sea mining proposals due to their rich polymetallic sulfide deposits of copper, zinc, and cobalt. Marine conservationists warn that dredging active or recently dormant vent fields could wipe out slow-reproducing endemic species before taxonomists have even catalogued them, while suspended sediment plumes might suffocate filter-feeding organisms kilometers downstream. Balancing critical-mineral supply chains against fragile abyssal biodiversity has therefore become one of international maritime law's most contested frontiers.`,
        ),
        questions: [
          {
            id: "ip3-q1",
            section: "reading",
            type: "yes-no-not-given",
            itemFormat: "ynng",
            questionTypeLabel: "Yes/No/Not Given",
            questionNumber: 1,
            prompt:
              "Before 1977, marine biologists widely assumed that complex food webs relied ultimately on solar energy.",
            options: [
              { id: "YES", text: "YES" },
              { id: "NO", text: "NO" },
              { id: "NOT GIVEN", text: "NOT GIVEN" },
            ],
            correctAnswer: "YES",
            evidenceQuote:
              "Until 1977, marine biologists almost universally assumed that every complex food web on Earth ultimately depended on solar photosynthesis.",
            explanation:
              "Kalimat pembuka Paragraf A menegaskan konsensus pra-1977 bahwa seluruh jaring makanan kompleks bergantung pada fotosintesis matahari.",
            skillTested: "Historical Consensus",
          },
          {
            id: "ip3-q2",
            section: "reading",
            type: "yes-no-not-given",
            itemFormat: "ynng",
            questionTypeLabel: "Yes/No/Not Given",
            questionNumber: 2,
            prompt:
              "Giant tube worms ingest abyssal shrimp directly through an elongated mouth and digestive tract.",
            options: [
              { id: "YES", text: "YES" },
              { id: "NO", text: "NO" },
              { id: "NOT GIVEN", text: "NOT GIVEN" },
            ],
            correctAnswer: "NO",
            evidenceQuote:
              "Giant tube worms lack both a mouth and a digestive tract; instead, they house billions of symbiotic chemosynthetic bacteria inside an internal organ called the trophosome",
            explanation:
              "Paragraf B membantah klaim tersebut secara langsung: cacing tabung raksasa tidak memiliki mulut maupun saluran pencernaan.",
            skillTested: "Detail Verification",
          },
          {
            id: "ip3-q3",
            section: "reading",
            type: "yes-no-not-given",
            itemFormat: "ynng",
            questionTypeLabel: "Yes/No/Not Given",
            questionNumber: 3,
            prompt:
              "Planetary probes have already returned living microbial specimens from beneath Enceladus's ice crust.",
            options: [
              { id: "YES", text: "YES" },
              { id: "NO", text: "NO" },
              { id: "NOT GIVEN", text: "NOT GIVEN" },
            ],
            correctAnswer: "NOT GIVEN",
            evidenceQuote:
              "Spacecraft flybys have already detected plumes of water vapor, organic salts, and molecular hydrogen erupting from fractures in Enceladus's frozen shell",
            explanation:
              "Paragraf D hanya menyebut deteksi uap air, garam organik, dan hidrogen molekuler; pengambilan sampel mikroba hidup tidak disebutkan.",
            skillTested: "Inference Discipline",
          },
          {
            id: "ip3-q4",
            section: "reading",
            type: "matching-headings",
            itemFormat: "matching",
            questionTypeLabel: "Matching Headings",
            questionNumber: 4,
            prompt: "Choose the heading that best summarizes Paragraph C.",
            options: [
              { id: "i", text: "i. How alkaline vents may model the emergence of early cellular metabolism" },
              { id: "ii", text: "ii. Why acidic oceans prevent mineral chimneys from forming" },
              { id: "iii", text: "iii. Collecting sulfide ores from the Galapagos Rift" },
              { id: "iv", text: "iv. The evolution of photosynthetic algae on icy moons" },
            ],
            correctAnswer: "i",
            evidenceQuote:
              "Several geochemists contend that these natural electrochemical gradients resemble the energy-harvesting membranes of primitive cells, offering a plausible blueprint for how early cellular metabolism emerged",
            explanation:
              "Paragraf C berfokus pada bagaimana gradien proton alami di ventilasi alkali memodelkan membran sel purba dan asal metabolisme awal.",
            skillTested: "Matching Headings",
          },
          {
            id: "ip3-q5",
            section: "reading",
            type: "matching-headings",
            itemFormat: "matching",
            questionTypeLabel: "Matching Headings",
            questionNumber: 5,
            prompt: "Choose the heading that best summarizes Paragraph E.",
            options: [
              { id: "i", text: "i. Spacecraft propulsion systems for outer-planet exploration" },
              { id: "ii", text: "ii. Commercial seabed mining pressures versus fragile vent biodiversity" },
              { id: "iii", text: "iii. Why deep-sea clams reproduce faster than shallow-water fish" },
              { id: "iv", text: "iv. Complete prohibition of copper extraction on land" },
            ],
            correctAnswer: "ii",
            evidenceQuote:
              "Balancing critical-mineral supply chains against fragile abyssal biodiversity has therefore become one of international maritime law's most contested frontiers.",
            explanation:
              "Paragraf E membahas tarik-menarik antara rencana penambangan sulfida dasar laut dan ancaman kepunahan spesies endemik ventilasi.",
            skillTested: "Matching Headings",
          },
          {
            id: "ip3-q6",
            section: "reading",
            type: "sentence-completion",
            itemFormat: "gap-fill",
            questionTypeLabel: "Gap-Fill",
            questionNumber: 6,
            prompt:
              "Complete the sentence using ONE WORD from Passage 1: Symbiotic bacteria live inside a specialized organ of the giant tube worm known as the ____________.",
            correctAnswer: "trophosome",
            acceptedAnswers: ["trophosome"],
            maxWords: 1,
            evidenceQuote:
              "they house billions of symbiotic chemosynthetic bacteria inside an internal organ called the trophosome",
            explanation:
              "Paragraf B menamai organ internal tempat bakteri simbiotik hidup sebagai 'trophosome' (1 kata).",
            skillTested: "Sentence Completion",
          },
          {
            id: "ip3-q7",
            section: "reading",
            type: "sentence-completion",
            itemFormat: "gap-fill",
            questionTypeLabel: "Gap-Fill",
            questionNumber: 7,
            prompt:
              "Complete the sentence using NO MORE THAN TWO WORDS from Passage 1: Alkaline hydrothermal chimneys create natural ____________ across porous mineral walls.",
            correctAnswer: "proton gradients",
            acceptedAnswers: ["proton gradients", "electrochemical gradients"],
            maxWords: 2,
            evidenceQuote:
              "Alkaline vents, which release cooler, hydrogen-rich alkaline fluids into slightly acidic ocean water, generate natural proton gradients across porous mineral walls.",
            explanation:
              "Paragraf C secara langsung menyatakan 'generate natural proton gradients' (2 kata).",
            skillTested: "Sentence Completion",
          },
          {
            id: "ip3-q8",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-multi",
            questionTypeLabel: "Multiple Choice (Choose TWO)",
            questionNumber: 8,
            prompt:
              "Choose TWO letters (A-E). Which TWO substances detected in Enceladus's erupting plumes are listed in Paragraph D?",
            options: [
              { id: "a", text: "A. Liquid iron lava" },
              { id: "b", text: "B. Organic salts" },
              { id: "c", text: "C. Molecular hydrogen" },
              { id: "d", text: "D. Fossilized tube worm shells" },
              { id: "e", text: "E. Atmospheric ozone gas" },
            ],
            correctAnswer: ["b", "c"],
            multiCorrectIndices: [1, 2],
            evidenceQuote:
              "Spacecraft flybys have already detected plumes of water vapor, organic salts, and molecular hydrogen erupting from fractures in Enceladus's frozen shell",
            explanation:
              "Paragraf D menyebut uap air, organic salts (B), dan molecular hydrogen (C) sebagai indikator reaksi hidrotermal dasar laut Enceladus.",
            skillTested: "Multi-Detail Selection",
          },
          {
            id: "ip3-q9",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Multiple Choice",
            questionNumber: 9,
            prompt:
              "Which statement best summarizes the overall thesis of Passage 1?",
            options: [
              { id: "a", text: "Photosynthesis no longer supports shallow ocean food webs." },
              { id: "b", text: "Polymetallic mining improves growth rates of blind abyssal shrimp." },
              { id: "c", text: "Submersibles are too costly to investigate icy moons." },
              { id: "d", text: "Chemosynthetic vent ecosystems overturned solar-only biology, expanded astrobiology, and now face seabed mining dilemmas." },
            ],
            correctAnswer: "d",
            evidenceQuote:
              "Consequently, astrobiologists no longer restrict the habitable zone exclusively to sun-warmed planetary surfaces.",
            explanation:
              "Teks berkembang dari penemuan kemosintesis 1977 -> mekanisme biologis & asal sel -> misi astrobiologi Europa/Enceladus -> dilema konservasi penambangan dasar laut.",
            skillTested: "Global Summary",
          },
        ],
      },
      {
        id: "ielts-p3-sec2",
        sectionName: "Passage 2: Subglacial Ice Cores as Climate Archives",
        timeLimitMinutes: 17,
        instructions:
          "Read Passage 2 carefully and answer Questions 10 to 18.",
        passage: makePassage(
          "Subglacial Ice Cores as Planetary Climate Archives",
          `A. High atop the East Antarctic Plateau, temperatures rarely rise above freezing, allowing each winter's snowfall to accumulate atop the previous year's layer without melting. Over decades of burial, the growing weight compresses loose snow into a permeable granular transition stage known as firn. Roughly sixty to one hundred meters beneath the surface, interconnecting pores finally pinch shut, sealing tiny bubbles of ancient air permanently inside dense glacial ice. Because atmospheric gases continue diffusing down through open firn pores before closure, glaciologists carefully distinguish between the age of the frozen water and the slightly younger age of the gas trapped within it.

B. To paleoclimatologists, these cylindrical cores extracted from kilometers below the surface act as direct time capsules of Earth's past atmosphere. Geochemist Dr. Kenji Watanabe explains that crushing ice samples in a vacuum releases trapped air bubbles whose carbon dioxide and methane concentrations can be measured directly rather than inferred indirectly from fossils. Simultaneously, subtle ratios of heavy to light oxygen isotopes inside the frozen water molecules themselves function as reliable paleothermometers, recording local condensation temperatures at the exact time the snow fell. Microscopic dust grains swept off distant continents further reveal shifts in prehistoric wind intensity and desert expansion.

C. Establishing an accurate chronology across hundreds of millennia requires cross-checking multiple independent markers. Glaciologist Dr. Astrid Lindqvist aligns Greenland and Antarctic ice records by identifying microscopic volcanic ash horizons called tephra, which settle globally within months of major eruptions. Where ash is absent, scientists track spikes in cosmogenic beryllium isotopes produced during solar storms, locking distant polar cores onto a synchronized planetary timeline with decade-scale precision. This bipolar alignment allows climate modelers to test whether abrupt warming pulses originated in the Northern Hemisphere or spread northward from the Southern Ocean.

D. The longest continuous climate record recovered so far, drilled at Antarctica's Dome C site, spans eight hundred thousand years and vividly documents rhythmic transitions between glacial ice ages and warm interglacial intervals every hundred thousand years. However, marine sediment cores indicate that prior to one million years ago, ice ages pulsed on a faster forty-one-thousand-year cycle. To solve this puzzle, known as the Mid-Pleistocene Transition, international drilling teams are currently targeting undisturbed basal ice older than one and a half million years using airborne ice-penetrating radar to map hidden bedrock topography.

E. Retrieving such ancient strata pushes polar engineering to its physical limits. Deep near the bedrock, faint geothermal heat rising from Earth's crust can melt the bottommost layers, erasing the very oldest records before a drill ever arrives. Even where ice remains frozen to the bed, immense overburden pressure thins a ten-thousand-year climatic interval into a mere vertical meter, demanding laser-based optical analyzers and sterile electromechanical drills capable of operating reliably at minus fifty degrees Celsius.`,
        ),
        questions: [
          {
            id: "ip3-q10",
            section: "reading",
            type: "true-false-not-given",
            itemFormat: "tfng",
            questionTypeLabel: "True/False/Not Given",
            questionNumber: 10,
            prompt:
              "Air bubbles become permanently sealed in glacial ice only after snow is compressed sixty to one hundred meters below the surface.",
            options: [
              { id: "TRUE", text: "TRUE" },
              { id: "FALSE", text: "FALSE" },
              { id: "NOT GIVEN", text: "NOT GIVEN" },
            ],
            correctAnswer: "TRUE",
            evidenceQuote:
              "Roughly sixty to one hundred meters beneath the surface, interconnecting pores finally pinch shut, sealing tiny bubbles of ancient air permanently inside dense glacial ice.",
            explanation:
              "Paragraf A menyatakan pori-pori menutup rapat dan menyegel gelembung udara purba pada kedalaman sekitar 60 hingga 100 meter.",
            skillTested: "Factual Accuracy",
          },
          {
            id: "ip3-q11",
            section: "reading",
            type: "true-false-not-given",
            itemFormat: "tfng",
            questionTypeLabel: "True/False/Not Given",
            questionNumber: 11,
            prompt:
              "The Dome C ice core already provides a continuous atmospheric archive stretching back more than 1.5 million years.",
            options: [
              { id: "TRUE", text: "TRUE" },
              { id: "FALSE", text: "FALSE" },
              { id: "NOT GIVEN", text: "NOT GIVEN" },
            ],
            correctAnswer: "FALSE",
            evidenceQuote:
              "The longest continuous climate record recovered so far, drilled at Antarctica's Dome C site, spans eight hundred thousand years",
            explanation:
              "Paragraf D menegaskan rekaman berkelanjutan terpanjang dari Dome C baru mencapai 800.000 tahun; inti es > 1,5 juta tahun masih dalam pencarian.",
            skillTested: "Numerical Verification",
          },
          {
            id: "ip3-q12",
            section: "reading",
            type: "true-false-not-given",
            itemFormat: "tfng",
            questionTypeLabel: "True/False/Not Given",
            questionNumber: 12,
            prompt:
              "Greenland ice cores are cheaper to transport by aircraft than Antarctic ice cores.",
            options: [
              { id: "TRUE", text: "TRUE" },
              { id: "FALSE", text: "FALSE" },
              { id: "NOT GIVEN", text: "NOT GIVEN" },
            ],
            correctAnswer: "NOT GIVEN",
            evidenceQuote:
              "Glaciologist Dr. Astrid Lindqvist aligns Greenland and Antarctic ice records by identifying microscopic volcanic ash horizons called tephra",
            explanation:
              "Teks menyebut penyelarasan catatan Greenland dan Antartika lewat abu vulkanik, tetapi tidak pernah membahas biaya transportasi pesawat.",
            skillTested: "Unstated Information",
          },
          {
            id: "ip3-q13",
            section: "reading",
            type: "matching-headings",
            itemFormat: "matching",
            questionTypeLabel: "Matching Features",
            questionNumber: 13,
            prompt:
              "Match this method to the correct scientist: Emphasizes direct measurement of ancient carbon dioxide and methane released from crushed ice in a vacuum.",
            options: [
              { id: "a", text: "A. Dr. Kenji Watanabe" },
              { id: "b", text: "B. Dr. Astrid Lindqvist" },
            ],
            correctAnswer: "a",
            evidenceQuote:
              "Geochemist Dr. Kenji Watanabe explains that crushing ice samples in a vacuum releases trapped air bubbles whose carbon dioxide and methane concentrations can be measured directly",
            explanation:
              "Paragraf B mengaitkan metode penghancuran sampel es dalam ruang vakum untuk mengukur CO2 dan metana secara langsung dengan Dr. Kenji Watanabe.",
            skillTested: "Matching Features",
          },
          {
            id: "ip3-q14",
            section: "reading",
            type: "matching-headings",
            itemFormat: "matching",
            questionTypeLabel: "Matching Features",
            questionNumber: 14,
            prompt:
              "Match this method to the correct scientist: Synchronizes polar cores across hemispheres using microscopic volcanic ash layers.",
            options: [
              { id: "a", text: "A. Dr. Kenji Watanabe" },
              { id: "b", text: "B. Dr. Astrid Lindqvist" },
            ],
            correctAnswer: "b",
            evidenceQuote:
              "Glaciologist Dr. Astrid Lindqvist aligns Greenland and Antarctic ice records by identifying microscopic volcanic ash horizons called tephra",
            explanation:
              "Paragraf C mengaitkan sinkronisasi rekaman Greenland dan Antartika memakai lapisan abu vulkanik (tephra) dengan Dr. Astrid Lindqvist.",
            skillTested: "Matching Features",
          },
          {
            id: "ip3-q15",
            section: "reading",
            type: "sentence-completion",
            itemFormat: "gap-fill",
            questionTypeLabel: "Gap-Fill",
            questionNumber: 15,
            prompt:
              "Complete the sentence using ONE WORD from Passage 2: Before turning into solid glacial ice, buried snow passes through a permeable granular stage called ____________.",
            correctAnswer: "firn",
            acceptedAnswers: ["firn"],
            maxWords: 1,
            evidenceQuote:
              "the growing weight compresses loose snow into a permeable granular transition stage known as firn.",
            explanation:
              "Paragraf A secara eksplisit menyebut tahap transisi granular tersebut 'firn' (1 kata).",
            skillTested: "Sentence Completion",
          },
          {
            id: "ip3-q16",
            section: "reading",
            type: "sentence-completion",
            itemFormat: "gap-fill",
            questionTypeLabel: "Gap-Fill",
            questionNumber: 16,
            prompt:
              "Complete the sentence using NO MORE THAN TWO WORDS from Passage 2: At the bottom of deep ice sheets, faint ____________ from bedrock can melt and destroy the oldest climate strata.",
            correctAnswer: "geothermal heat",
            acceptedAnswers: ["geothermal heat"],
            maxWords: 2,
            evidenceQuote:
              "Deep near the bedrock, faint geothermal heat rising from Earth's crust can melt the bottommost layers, erasing the very oldest records",
            explanation:
              "Paragraf E menyebut 'geothermal heat' (2 kata) sebagai penyebab pencairan lapisan dasar inti es.",
            skillTested: "Sentence Completion",
          },
          {
            id: "ip3-q17",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-multi",
            questionTypeLabel: "Multiple Choice (Choose TWO)",
            questionNumber: 17,
            prompt:
              "Choose TWO letters (A-E). Which TWO synchronization markers are used in Paragraph C to align Greenland and Antarctic ice timelines?",
            options: [
              { id: "a", text: "A. Fossilized marine coral shells" },
              { id: "b", text: "B. Microscopic volcanic ash layers (tephra)" },
              { id: "c", text: "C. Cosmogenic beryllium isotope spikes from solar storms" },
              { id: "d", text: "D. Annual tree-ring bands preserved in snow" },
              { id: "e", text: "E. Salt crystals blown from equatorial deserts" },
            ],
            correctAnswer: ["b", "c"],
            multiCorrectIndices: [1, 2],
            evidenceQuote:
              "identifying microscopic volcanic ash horizons called tephra, which settle globally within months of major eruptions. Where ash is absent, scientists track spikes in cosmogenic beryllium isotopes produced during solar storms",
            explanation:
              "Paragraf C menyebutkan dua penanda kronologi global: lapisan abu vulkanik tephra (B) dan lonjakan isotop berilium kosmogenik akibat badai matahari (C).",
            skillTested: "Multi-Detail Selection",
          },
          {
            id: "ip3-q18",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Multiple Choice",
            questionNumber: 18,
            prompt:
              "Why are international teams currently searching for Antarctic ice older than 1.5 million years in Paragraph D?",
            options: [
              { id: "a", text: "To prove that Dome C melted completely during the last ice age" },
              { id: "b", text: "To verify whether Greenland had active volcanoes last century" },
              { id: "c", text: "To replace laser optical analyzers with manual saws" },
              { id: "d", text: "To explain why ice-age cycles shifted from 41,000-year intervals to 100,000-year intervals" },
            ],
            correctAnswer: "d",
            evidenceQuote:
              "prior to one million years ago, ice ages pulsed on a faster forty-one-thousand-year cycle. To solve this puzzle, known as the Mid-Pleistocene Transition, international drilling teams are currently targeting undisturbed basal ice older than one and a half million years",
            explanation:
              "Paragraf D menjelaskan tujuan pencarian es > 1,5 juta tahun adalah memecahkan teka-teki Mid-Pleistocene Transition (perubahan siklus zaman es dari 41.000 menjadi 100.000 tahun).",
            skillTested: "Scientific Purpose",
          },
        ],
      },
    ],
  },

  // =========================================================================
  // TOEFL iBT 2026 PACK 1: ADAPTIVE READING + BUILD A SENTENCE (19 ACTIVE / 25 STORED)
  // =========================================================================
  {
    id: "toefl-ibt-pack-1",
    type: "toefl",
    title: "TOEFL iBT 2026 Paket 1: Print Culture & Scientific Verification",
    subtitle: "Adaptive M1 (C-Test + Daily Life + Academic) -> M2 Lower/Upper + Build a Sentence",
    difficulty: "Band 4.0 - 6.0 (Transisi 72 - 120)",
    totalTimeMinutes: 30,
    totalQuestions: 19,
    description:
      "Simulasi adaptif format 2026: Module 1 (Complete the Words, Read in Daily Life, Academic Passage), cabang adaptif Module 2 Lower/Upper, serta Writing Build a Sentence.",
    sections: [
      {
        id: "toefl-p1-m1",
        sectionName: "Reading Module 1 - Routing (C-Test, Daily Life & Academic)",
        timeLimitMinutes: 12,
        instructions:
          "Complete Question 1 (Complete the Words), then use Part A (Campus Notice) for Questions 2-4 and Part B (Academic Passage) for Questions 5-8. Your accuracy here determines your Module 2 branch.",
        moduleStage: "m1",
        passage: makePassage(
          "Module 1 Texts: Campus Archives Notice & Early Print Standardization",
          `PART A - CAMPUS NOTICE (READ IN DAILY LIFE)
To: All Undergraduate and Graduate Researchers
From: Special Collections Office, North Library
Subject: Updated Rare-Book Reading Room Access (Fall Semester)

Beginning Monday, September 14, the Rare-Book Reading Room on Floor 3 will operate from 09:30 to 16:30, Monday through Friday. Researchers wishing to inspect pre-1800 printed volumes must submit an online call slip at least twenty-four hours in advance so archivists can acclimatize fragile bindings from cold storage. Pencils, laptops without sleeves, and smartphone cameras without flash are welcome inside the room; however, ink pens, bottled drinks, and padded backpacks must remain in the free ground-floor lockers. Graduate students requesting high-resolution overhead scans for thesis citations receive up to twenty complimentary pages per semester, while additional pages cost $0.50 each.

PART B - ACADEMIC PASSAGE
Before mechanical movable-type printing spread across fifteenth-century Europe, scholarly knowledge circulated primarily through hand-copied manuscripts. Although medieval scribes worked diligently, every manual transcription inevitably introduced copying errors, distorted anatomical diagrams, and altered numerical tables. As a result, astronomers and physicians working in separate cities rarely consulted identical versions of the same foundational treatise, hampering cumulative verification.

Johannes Gutenberg's metallurgical innovation, combining durable alloy type, oil-based ink, and a modified screw press, transformed not merely the speed of book production but the reliability of scientific communication. Once a single edition could be printed in hundreds of uniform copies, scholars across Padua, Krakow, and London could examine identical star charts and botanical woodcuts simultaneously. Discrepancies in earlier classical authorities, such as Ptolemy's astronomy or Galen's anatomy, became unmistakably visible when laid side by side, encouraging empirical observation over uncritical deference to ancient texts.

Printing also accelerated vernacular scientific writing. Earlier manuscript culture operated almost exclusively in Latin, restricting access to university-trained clerics. Commercial printers seeking broader readerships published manuals on navigation, metallurgy, and optics in Italian, German, and English, bridging the divide between theoretical philosophers and skilled artisans whose instrument-making expertise proved vital to experimental physics.`,
        ),
        questions: [
          {
            id: "tp1-m1-q1",
            section: "reading",
            type: "complete-words",
            itemFormat: "complete-words",
            questionTypeLabel: "Complete the Words",
            moduleStage: "m1",
            questionNumber: 1,
            prompt:
              "Complete the missing letters for each half-masked academic word in the paragraph below.",
            cTestParagraph:
              "Early seventeenth-century lensmakers refined glass grinding techniques that reshaped observational astronomy. By polishing curved {{b1}} with unprecedented smoothness, craftsmen built refracting instruments capable of magnifying distant celestial {{b2}}. These improvements {{b3}} scholars to document lunar craters and Jupiter's moons directly. Published star {{b4}} soon circulated across European workshops, enabling independent {{b5}} to replicate measurements with greater {{b6}} than naked-eye charts ever permitted.",
            cTestBlanks: [
              { id: "b1", prefix: "surf", answers: ["aces"] },
              { id: "b2", prefix: "bod", answers: ["ies"] },
              { id: "b3", prefix: "all", answers: ["owed"] },
              { id: "b4", prefix: "atl", answers: ["ases"] },
              { id: "b5", prefix: "obser", answers: ["vers"] },
              { id: "b6", prefix: "accu", answers: ["racy"] },
            ],
            correctAnswer: ["aces", "ies", "owed", "ases", "vers", "racy"],
            explanation:
              "Perhatikan kelas kata dan akhiran jamak/tenses: curved surfaces (Noun jamak), celestial bodies (Noun jamak), allowed (Past verb), star atlases (Noun jamak), independent observers (Noun jamak), greater accuracy (Noun abstrak).",
            skillTested: "C-Test Lexical & Morphological Precision",
          },
          {
            id: "tp1-m1-q2",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read in Daily Life",
            moduleStage: "m1",
            questionNumber: 2,
            prompt:
              "According to Part A, why must researchers submit an online call slip 24 hours before viewing pre-1800 books?",
            options: [
              { id: "a", text: "Because the reading room closes at noon on Mondays" },
              { id: "b", text: "To waive the $0.50 scanning fee for undergraduates" },
              { id: "c", text: "So archivists have time to acclimatize fragile bindings from cold storage" },
              { id: "d", text: "To reserve one of the free ground-floor lockers" },
            ],
            correctAnswer: "c",
            evidenceQuote:
              "Researchers wishing to inspect pre-1800 printed volumes must submit an online call slip at least twenty-four hours in advance so archivists can acclimatize fragile bindings from cold storage.",
            explanation:
              "Pengumuman menyatakan slip permintaan 24 jam dibutuhkan agar arsiparis dapat menyesuaikan suhu jilid rapuh dari ruang penyimpanan dingin.",
            skillTested: "Daily Life Notice Scanning",
          },
          {
            id: "tp1-m1-q3",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read in Daily Life",
            moduleStage: "m1",
            questionNumber: 3,
            prompt:
              "Which item is researchers ALLOWED to bring inside the Rare-Book Reading Room?",
            options: [
              { id: "a", text: "Ballpoint ink pens" },
              { id: "b", text: "Padded laptop sleeves" },
              { id: "c", text: "Bottled water" },
              { id: "d", text: "Smartphone cameras with the flash turned off" },
            ],
            correctAnswer: "d",
            evidenceQuote:
              "Pencils, laptops without sleeves, and smartphone cameras without flash are welcome inside the room; however, ink pens, bottled drinks, and padded backpacks must remain in the free ground-floor lockers.",
            explanation:
              "Kamera ponsel tanpa lampu kilat (without flash) diizinkan, sedangkan pena tinta, minuman botol, sarung laptop, dan ransel dilarang masuk.",
            skillTested: "Rules & Exceptions",
          },
          {
            id: "tp1-m1-q4",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read in Daily Life",
            moduleStage: "m1",
            questionNumber: 4,
            prompt:
              "How much would a graduate student pay for 30 high-resolution overhead scan pages in one semester?",
            options: [
              { id: "a", text: "$20.00" },
              { id: "b", text: "$0.00" },
              { id: "c", text: "$15.00" },
              { id: "d", text: "$5.00" },
            ],
            correctAnswer: "d",
            evidenceQuote:
              "Graduate students requesting high-resolution overhead scans for thesis citations receive up to twenty complimentary pages per semester, while additional pages cost $0.50 each.",
            explanation:
              "20 halaman pertama gratis ('complimentary'), sehingga 10 halaman tambahan x $0.50 = $5.00.",
            skillTested: "Practical Calculation",
          },
          {
            id: "tp1-m1-q5",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m1",
            questionNumber: 5,
            prompt:
              "According to Part B, why was cumulative scientific verification difficult prior to mechanical printing?",
            options: [
              { id: "a", text: "European universities banned botanical woodcuts." },
              { id: "b", text: "Medieval scribes refused to copy astronomical treatises." },
              { id: "c", text: "Manual copying introduced transcription errors and distorted diagrams across copies." },
              { id: "d", text: "Oil-based ink faded completely within weeks." },
            ],
            correctAnswer: "c",
            evidenceQuote:
              "every manual transcription inevitably introduced copying errors, distorted anatomical diagrams, and altered numerical tables.",
            explanation:
              "Paragraf 1 Part B menjelaskan penyalinan tangan selalu membawa kesalahan transkripsi dan merusak diagram sehingga versi antar kota berbeda.",
            skillTested: "Factual Information",
          },
          {
            id: "tp1-m1-q6",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m1",
            questionNumber: 6,
            prompt:
              "Why does the author mention Ptolemy and Galen in Part B?",
            options: [
              { id: "a", text: "To argue that Latin disappeared from European universities overnight" },
              { id: "b", text: "To show that ancient manuscripts contained zero numerical errors" },
              { id: "c", text: "To exemplify classical authorities whose discrepancies became apparent through uniform printed editions" },
              { id: "d", text: "To credit them with inventing the modified screw press" },
            ],
            correctAnswer: "c",
            evidenceQuote:
              "Discrepancies in earlier classical authorities, such as Ptolemy's astronomy or Galen's anatomy, became unmistakably visible when laid side by side",
            explanation:
              "Rhetorical Purpose: Ptolemy dan Galen dipakai sebagai contoh teks klasik yang kejanggalannya terlihat jelas saat dibandingkan lewat edisi cetak seragam.",
            skillTested: "Rhetorical Purpose",
          },
          {
            id: "tp1-m1-q7",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m1",
            questionNumber: 7,
            prompt:
              "The word 'vernacular' in the final paragraph of Part B is closest in meaning to:",
            options: [
              { id: "a", text: "local everyday language" },
              { id: "b", text: "ancient ceremonial Latin" },
              { id: "c", text: "strictly unpublished" },
              { id: "d", text: "encrypted mathematical code" },
            ],
            correctAnswer: "a",
            evidenceQuote:
              "Printing also accelerated vernacular scientific writing. Earlier manuscript culture operated almost exclusively in Latin",
            explanation:
              "Teks mengontraskan Latin dengan bahasa lokal seperti Italia, Jerman, dan Inggris ('vernacular' = bahasa lokal/sehari-hari).",
            skillTested: "Vocabulary in Context",
          },
          {
            id: "tp1-m1-q8",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m1",
            questionNumber: 8,
            prompt:
              "According to Part B, what important outcome followed the publication of technical manuals in local languages?",
            options: [
              { id: "a", text: "Artisans contributed crucial instrument-making skills to experimental physics." },
              { id: "b", text: "Commercial printers abandoned navigation guides entirely." },
              { id: "c", text: "Book prices rose tenfold across London and Padua." },
              { id: "d", text: "Clerics replaced artisans as lens manufacturers." },
            ],
            correctAnswer: "a",
            evidenceQuote:
              "bridging the divide between theoretical philosophers and skilled artisans whose instrument-making expertise proved vital to experimental physics.",
            explanation:
              "Kalimat terakhir Part B menekankan bahwa manual bahasa lokal menghubungkan filsuf teoretis dengan perajin pembuat instrumen yang penting bagi fisika eksperimental.",
            skillTested: "Cause & Outcome",
          },
        ],
      },
      {
        id: "toefl-p1-m2-lower",
        sectionName: "Reading Module 2 - Core Branch: Medieval Paper & Book Guilds",
        timeLimitMinutes: 10,
        instructions:
          "Read the passage and answer Questions 1 to 6 focusing on factual accuracy, vocabulary, and main ideas.",
        moduleStage: "m2-lower",
        passage: makePassage(
          "Rag Paper Mills and the Economics of Early European Printing",
          `Long before metal type revolutionized bookmaking, an equally essential material transformation had quietly reshaped European workshops: the arrival of water-powered rag papermaking. Throughout much of the Middle Ages, European manuscripts were written on parchment, prepared by scraping and stretching animal skins. Although parchment was remarkably durable, producing a single large Bible could require the hides of more than two hundred sheep or calves, keeping books scarce and costly.

Paper technology, originally developed in Han Dynasty China and carried westward through Samarkand, Baghdad, and Islamic Spain, reached Italian craft centers like Fabriano by the thirteenth century. Unlike modern wood-pulp paper, early European paper was manufactured from recycled linen and hemp rags soaked in water and beaten into fibrous pulp by waterwheel-driven stamping hammers. Mill workers dipped wire mesh molds into vats of suspended fibers, pressed out excess moisture with felt sheets, and hung the resulting pages to dry in ventilated lofts.

By the 1450s, a thriving network of paper mills supplied sheets at roughly one-sixth the cost of parchment. Without this abundant and affordable substrate, Gutenberg's press would have remained an expensive novelty unable to serve commercial markets. Ironically, paper production also depended on urban clothing habits: as European towns grew and linen undergarments replaced coarse wool, rag collectors gathered steady supplies of worn cloth, linking everyday textile consumption directly to the expansion of literacy.`,
        ),
        questions: [
          {
            id: "tp1-m2l-q1",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-lower",
            questionNumber: 1,
            prompt:
              "Why were parchment books so expensive during the Middle Ages according to paragraph 1?",
            options: [
              { id: "a", text: "Waterwheels could not process parchment strips." },
              { id: "b", text: "Parchment dissolved rapidly in cool rooms." },
              { id: "c", text: "Italian guilds prohibited the sale of sheep skins." },
              { id: "d", text: "Producing a single large book could require hides from over two hundred animals." },
            ],
            correctAnswer: "d",
            evidenceQuote:
              "producing a single large Bible could require the hides of more than two hundred sheep or calves, keeping books scarce and costly.",
            explanation:
              "Paragraf 1 menjelaskan pembuatan satu kitab besar membutuhkan kulit dari lebih dari 200 domba atau anak sapi sehingga buku langka dan mahal.",
            skillTested: "Factual Information",
          },
          {
            id: "tp1-m2l-q2",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-lower",
            questionNumber: 2,
            prompt:
              "What raw materials were used to make early European paper in paragraph 2?",
            options: [
              { id: "a", text: "Crushed river limestone" },
              { id: "b", text: "Fresh pine wood pulp" },
              { id: "c", text: "Recycled linen and hemp rags" },
              { id: "d", text: "Dried calf hides" },
            ],
            correctAnswer: "c",
            evidenceQuote:
              "Unlike modern wood-pulp paper, early European paper was manufactured from recycled linen and hemp rags soaked in water",
            explanation:
              "Paragraf 2 mengontraskan pulp kayu modern dengan kertas Eropa awal yang dibuat dari kain bekas linen dan rami (hemp).",
            skillTested: "Detail Extraction",
          },
          {
            id: "tp1-m2l-q3",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-lower",
            questionNumber: 3,
            prompt:
              "According to paragraph 2, how did papermaking technology reach thirteenth-century Italy?",
            options: [
              { id: "a", text: "It was invented independently in Fabriano without external influence." },
              { id: "b", text: "It originated in Han Dynasty China and traveled westward through Samarkand, Baghdad, and Islamic Spain." },
              { id: "c", text: "It arrived directly from North American mills." },
              { id: "d", text: "It was introduced by Gutenberg in the 1450s." },
            ],
            correctAnswer: "b",
            evidenceQuote:
              "Paper technology, originally developed in Han Dynasty China and carried westward through Samarkand, Baghdad, and Islamic Spain, reached Italian craft centers like Fabriano by the thirteenth century.",
            explanation:
              "Paragraf 2 melacak jalur penyebaran kertas dari Tiongkok Dinasti Han lewat Samarkand, Baghdad, dan Spanyol Islam ke Italia.",
            skillTested: "Historical Sequence",
          },
          {
            id: "tp1-m2l-q4",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-lower",
            questionNumber: 4,
            prompt:
              "The word 'substrate' in paragraph 3 refers to:",
            options: [
              { id: "a", text: "the surface material (paper) on which text is printed" },
              { id: "b", text: "a tax paid by urban cloth merchants" },
              { id: "c", text: "an iron hammer inside a watermill" },
              { id: "d", text: "the ink applied to copper plates" },
            ],
            correctAnswer: "a",
            evidenceQuote:
              "a thriving network of paper mills supplied sheets at roughly one-sixth the cost of parchment. Without this abundant and affordable substrate, Gutenberg's press would have remained an expensive novelty",
            explanation:
              "'This abundant and affordable substrate' merujuk langsung pada lembaran kertas sebagai media dasar pencetakan.",
            skillTested: "Vocabulary in Context",
          },
          {
            id: "tp1-m2l-q5",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-lower",
            questionNumber: 5,
            prompt:
              "How much less expensive was rag paper compared to parchment by the 1450s?",
            options: [
              { id: "a", text: "It was distributed completely free of charge." },
              { id: "b", text: "It cost twice as much as parchment." },
              { id: "c", text: "It cost roughly one-sixth as much as parchment." },
              { id: "d", text: "It matched parchment prices exactly." },
            ],
            correctAnswer: "c",
            evidenceQuote:
              "By the 1450s, a thriving network of paper mills supplied sheets at roughly one-sixth the cost of parchment.",
            explanation:
              "Paragraf 3 menyebut biaya kertas sekitar seperenam ('one-sixth') harga perkamen kulit.",
            skillTested: "Specific Detail",
          },
          {
            id: "tp1-m2l-q6",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-lower",
            questionNumber: 6,
            prompt:
              "Why did urban clothing habits boost European paper supplies in paragraph 3?",
            options: [
              { id: "a", text: "Wool coats were easily pressed into thin books." },
              { id: "b", text: "Wider adoption of linen garments provided steady quantities of worn rags for paper mills." },
              { id: "c", text: "Cities banned cotton garments to save water." },
              { id: "d", text: "Tailors stopped buying woven textiles." },
            ],
            correctAnswer: "b",
            evidenceQuote:
              "as European towns grew and linen undergarments replaced coarse wool, rag collectors gathered steady supplies of worn cloth, linking everyday textile consumption directly to the expansion of literacy.",
            explanation:
              "Peralihan ke pakaian dalam berbahan linen memasok kain perca stabil bagi pabrik kertas, yang turut mendorong literasi.",
            skillTested: "Cause and Effect",
          },
        ],
      },
      {
        id: "toefl-p1-m2-upper",
        sectionName: "Reading Module 2 - Upper Branch: Print Piracy & Peer Review",
        timeLimitMinutes: 10,
        instructions:
          "Advanced Branch (Upper Tier). Answer Questions 1 to 6 focusing on inference, negative factual precision, rhetorical purpose, and sentence simplification.",
        moduleStage: "m2-upper",
        passage: makePassage(
          "Print Piracy, Credibility Crises, and the Invention of Peer Review",
          `Although popular narratives celebrate mechanical printing as an instantaneous engine of scientific truth, early modern book markets were notoriously chaotic. Because copyright enforcement rarely extended across political borders, ambitious printers routinely pirated bestselling medical manuals and travelogues within months of their initial release. Rushing to undercut rival shops, unscrupulous publishers skipped careful proofreading, substituted generic woodblocks for accurate anatomical plates, and fabricated sensational endorsements from prominent scholars who had never seen the manuscript.

Consequently, sixteenth-century readers confronted an unprecedented crisis of textual authority: printed typography lent an aura of permanence and legitimacy equally to verified celestial tables and outright geographical fabrications. Historians of science note that print initially amplified misinformation just as efficiently as empirical breakthroughs. A renowned astronomer could spend a decade refining planetary ephemerides, only to watch unauthorized editions circulate riddled with transposed digits that rendered navigational calculations hazardous at sea.

Resolving this epistemic instability required institutional innovations rather than purely mechanical ones. When the Royal Society of London began publishing Philosophical Transactions in 1665, its secretary, Henry Oldenburg, instituted a systematic registry that stamped submissions with receipt dates, solicited confidential critiques from recognized domain specialists, and published errata notices whenever errors surfaced. By binding rapid print dissemination to collective scrutiny and public attribution, seventeenth-century academies forged the prototype of modern peer review.

Yet scholars emphasize that this transition remained gradual and uneven. Early editorial boards occasionally rejected unconventional hypotheses that later proved foundational, while personal rivalries colored anonymous assessments. Even so, shifting verification from solitary patronage to repeatable communal inspection transformed print from an indiscriminate megaphone into an indispensable self-correcting instrument of modern science.`,
        ),
        questions: [
          {
            id: "tp1-m2u-q1",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-upper",
            questionNumber: 1,
            prompt:
              "Which of the following is NOT mentioned in paragraph 1 as a tactic used by unscrupulous early printers?",
            options: [
              { id: "a", text: "Bribing municipal guilds to burn competing paper mills" },
              { id: "b", text: "Inventing false endorsements attributed to famous scholars" },
              { id: "c", text: "Replacing accurate anatomical plates with generic woodblocks" },
              { id: "d", text: "Omitting thorough proofreading to beat rivals to market" },
            ],
            correctAnswer: "a",
            evidenceQuote:
              "unscrupulous publishers skipped careful proofreading, substituted generic woodblocks for accurate anatomical plates, and fabricated sensational endorsements from prominent scholars",
            explanation:
              "Negative Factual: pengabaian koreksi naskah (proofreading), penggantian pelat anatomi dengan balok kayu generik, dan pemalsuan rekomendasi ilmuwan ternama semuanya disebut eksplisit di Paragraf 1; penyuapan gilda kota untuk membakar pabrik kertas pesaing tidak pernah disebutkan.",
            skillTested: "Negative Factual",
          },
          {
            id: "tp1-m2u-q2",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-upper",
            questionNumber: 2,
            prompt:
              "What can be inferred from paragraph 2 about the visual appearance of printed books in the sixteenth century?",
            options: [
              { id: "a", text: "Geographical fabrications were printed exclusively in Latin." },
              { id: "b", text: "Mariners refused to carry any printed tables aboard ships." },
              { id: "c", text: "Readers could immediately recognize pirated editions by their faded ink." },
              { id: "d", text: "Uniform typography made unreliable claims look just as authoritative as verified data." },
            ],
            correctAnswer: "d",
            evidenceQuote:
              "printed typography lent an aura of permanence and legitimacy equally to verified celestial tables and outright geographical fabrications.",
            explanation:
              "Inferensi langsung: tipografi cetak memberi kesan mapan dan sah secara setara pada tabel valid maupun karangan fiktif.",
            skillTested: "Inference",
          },
          {
            id: "tp1-m2u-q3",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-upper",
            questionNumber: 3,
            prompt:
              "Why does the author describe an astronomer's planetary ephemerides in paragraph 2?",
            options: [
              { id: "a", text: "To show that astronomers earned higher profits from pirated books" },
              { id: "b", text: "To prove that the Royal Society invented maritime compasses" },
              { id: "c", text: "To provide a concrete example of how careless typographical piracy created real-world navigational danger" },
              { id: "d", text: "To argue that handwritten star tables had zero numerical mistakes" },
            ],
            correctAnswer: "c",
            evidenceQuote:
              "A renowned astronomer could spend a decade refining planetary ephemerides, only to watch unauthorized editions circulate riddled with transposed digits that rendered navigational calculations hazardous at sea.",
            explanation:
              "Rhetorical Purpose: contoh tabel planet membuktikan angka yang tertukar pada cetakan bajakan menimbulkan bahaya nyata bagi navigasi laut.",
            skillTested: "Rhetorical Purpose",
          },
          {
            id: "tp1-m2u-q4",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-upper",
            questionNumber: 4,
            prompt:
              "The word 'epistemic' in paragraph 3 is closest in meaning to:",
            options: [
              { id: "a", text: "pertaining to metal alloy durability" },
              { id: "b", text: "relating to knowledge and how truth is validated" },
              { id: "c", text: "restricted to private royal libraries" },
              { id: "d", text: "concerning maritime shipping tariffs" },
            ],
            correctAnswer: "b",
            evidenceQuote:
              "Resolving this epistemic instability required institutional innovations rather than purely mechanical ones.",
            explanation:
              "Konteks sebelumnya membahas krisis otoritas teks dan kebenaran ilmiah; 'epistemic' berarti berkaitan dengan pengetahuan dan validitas kebenaran.",
            skillTested: "Academic Vocabulary",
          },
          {
            id: "tp1-m2u-q5",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-upper",
            questionNumber: 5,
            prompt:
              "Which sentence best expresses the essential information of the final sentence in paragraph 4?",
            options: [
              { id: "a", text: "Early editorial boards never made mistakes once peer review began." },
              { id: "b", text: "Moving verification from private patrons to open communal review turned print into a self-correcting scientific tool." },
              { id: "c", text: "Anonymous rivalries forced seventeenth-century academies to abandon printed journals." },
              { id: "d", text: "Solitary patronage proved far more reliable than communal inspection for scientific accuracy." },
            ],
            correctAnswer: "b",
            evidenceQuote:
              "Even so, shifting verification from solitary patronage to repeatable communal inspection transformed print from an indiscriminate megaphone into an indispensable self-correcting instrument of modern science.",
            explanation:
              "Sentence Simplification: gagasan inti kalimat penutup adalah peralihan validasi dari patronase tunggal ke pemeriksaan komunal mengubah cetak menjadi alat sains yang bisa mengoreksi diri.",
            skillTested: "Sentence Simplification",
          },
          {
            id: "tp1-m2u-q6",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-upper",
            questionNumber: 6,
            prompt:
              "According to paragraph 4, why do historians describe the rise of peer review as 'gradual and uneven'?",
            options: [
              { id: "a", text: "Scientists stopped submitting manuscripts after 1665." },
              { id: "b", text: "Printing presses broke down frequently in London." },
              { id: "c", text: "Henry Oldenburg refused to publish errata notices." },
              { id: "d", text: "Early boards sometimes dismissed valuable unconventional ideas and faced bias from personal rivalries." },
            ],
            correctAnswer: "d",
            evidenceQuote:
              "Early editorial boards occasionally rejected unconventional hypotheses that later proved foundational, while personal rivalries colored anonymous assessments.",
            explanation:
              "Paragraf 4 menyebut dua bukti ketidaksempurnaan awal: penolakan hipotesis tidak lazim yang ternyata penting serta bias rivalitas pribadi.",
            skillTested: "Nuanced Argument",
          },
        ],
      },
      {
        id: "toefl-p1-writing-build",
        sectionName: "Writing 2026: Build a Sentence",
        timeLimitMinutes: 8,
        instructions:
          "Arrange ALL word tiles in the exact grammatical order to form a natural academic or campus sentence.",
        questions: [
          {
            id: "tp1-bs-q1",
            section: "writing",
            type: "build-sentence",
            itemFormat: "build-sentence",
            questionTypeLabel: "Build a Sentence",
            questionNumber: 1,
            prompt:
              'Context: A student asks a librarian about the Rare-Book Room hours. Build the polite embedded question:',
            wordTiles: ["room", "you", "tell", "when", "Could", "closes?", "reading", "me", "the"],
            acceptedSentence: "Could you tell me when the reading room closes?",
            correctAnswer: "Could you tell me when the reading room closes?",
            explanation:
              "Embedded question setelah 'Could you tell me' memakai urutan pernyataan QW + S + V ('when the reading room closes?'), bukan inversi 'does'.",
            skillTested: "Embedded Question Word Order",
          },
          {
            id: "tp1-bs-q2",
            section: "writing",
            type: "build-sentence",
            itemFormat: "build-sentence",
            questionTypeLabel: "Build a Sentence",
            questionNumber: 2,
            prompt:
              'Context: Explaining why early scholars struggled to compare hand-copied texts. Build the sentence:',
            wordTiles: ["rarely", "identical", "Astronomers", "cities", "consulted", "in", "separate", "manuscripts."],
            acceptedSentence: "Astronomers in separate cities rarely consulted identical manuscripts.",
            correctAnswer: "Astronomers in separate cities rarely consulted identical manuscripts.",
            explanation:
              "Struktur Subjek + Modifikator Preposisi ('Astronomers in separate cities') + Adverb of Frequency ('rarely') + Verb + Object.",
            skillTested: "Adverb Placement & Subject Phrase",
          },
          {
            id: "tp1-bs-q3",
            section: "writing",
            type: "build-sentence",
            itemFormat: "build-sentence",
            questionTypeLabel: "Build a Sentence",
            questionNumber: 3,
            prompt:
              'Context: A graduate researcher closes a formal email to an archivist. Build the sentence:',
            wordTiles: ["forward", "receiving", "I", "your", "look", "to", "response", "soon."],
            acceptedSentence: "I look forward to receiving your response soon.",
            correctAnswer: "I look forward to receiving your response soon.",
            explanation:
              "Kolokasi baku 'look forward to' diikuti gerund ('receiving'), bukan infinitive.",
            skillTested: "Prepositional Gerund Collocation",
          },
          {
            id: "tp1-bs-q4",
            section: "writing",
            type: "build-sentence",
            itemFormat: "build-sentence",
            questionTypeLabel: "Build a Sentence",
            questionNumber: 4,
            prompt:
              'Context: Summarizing a requirement for archive requests. Build the passive sentence:',
            wordTiles: ["be", "must", "Call", "advance.", "slips", "submitted", "in"],
            acceptedSentence: "Call slips must be submitted in advance.",
            correctAnswer: "Call slips must be submitted in advance.",
            explanation:
              "Modal passive voice: Subject ('Call slips') + modal ('must') + 'be' + V3 ('submitted') + adverbial phrase ('in advance.').",
            skillTested: "Modal Passive Syntax",
          },
          {
            id: "tp1-bs-q5",
            section: "writing",
            type: "build-sentence",
            itemFormat: "build-sentence",
            questionTypeLabel: "Build a Sentence",
            questionNumber: 5,
            prompt:
              'Context: Reporting what the seminar instructor recommended. Build the subjunctive sentence:',
            wordTiles: ["every", "verify", "recommended", "that", "The", "professor", "source.", "student", "each"],
            acceptedSentence: "The professor recommended that every student verify each source.",
            correctAnswer: "The professor recommended that every student verify each source.",
            explanation:
              "Mandative subjunctive setelah 'recommended that' memakai bare infinitive ('verify'), tanpa akhiran -s.",
            skillTested: "Subjunctive Clause Order",
          },
        ],
      },
    ],
  },

  // =========================================================================
  // TOEFL iBT 2026 PACK 2: PLEISTOCENE PALEOECOLOGY & ADAPTIVE ROUTING (19 ACTIVE / 25 STORED)
  // =========================================================================
  {
    id: "toefl-ibt-pack-2",
    type: "toefl",
    title: "TOEFL iBT 2026 Paket 2: Paleoecology & Ancient DNA",
    subtitle: "Adaptive M1 (C-Test + Daily Life + Academic) -> M2 Lower/Upper + Build a Sentence",
    difficulty: "Band 4.5 - 6.0 (Transisi 82 - 120)",
    totalTimeMinutes: 30,
    totalQuestions: 19,
    description:
      "Simulasi adaptif 2026 bertema paleontologi dan arkeologi lingkungan: C-Test serbuk sari fosil, email izin lapangan, bacaan kepunahan megafauna, serta Build a Sentence.",
    sections: [
      {
        id: "toefl-p2-m1",
        sectionName: "Reading Module 1 - Routing (C-Test, Daily Life & Academic)",
        timeLimitMinutes: 12,
        instructions:
          "Complete Question 1 (Complete the Words), then use Part A (Department Email) for Questions 2-4 and Part B (Academic Passage) for Questions 5-8.",
        moduleStage: "m1",
        passage: makePassage(
          "Module 1 Texts: Field Excavation Email & Late Pleistocene Extinctions",
          `PART A - CAMPUS EMAIL (READ IN DAILY LIFE)
From: Dr. Hannah Morales, Department of Earth Sciences
To: Summer Field-School Roster
Subject: Mandatory Gear Check & Permit Briefing - Basin Ridge Site

Dear Field Team,
Our departure van leaves Science Hall West promptly at 06:15 on Saturday, June 6. Because the provincial forestry office recently tightened wilderness access rules, every participant must carry a printed copy of our group excavation permit; digital screenshots will not be accepted at the ranger checkpoint due to zero cellular reception. Please bring sturdy ankle-support boots, two liters of water, and a wide-brimmed hat. Soil coring augers, GPS transponders, and first-aid kits will be issued by the teaching assistants at Friday's 14:00 safety briefing in Room 210. Students who miss Friday's briefing cannot board Saturday's van without written clearance from the department chair.

PART B - ACADEMIC PASSAGE
Between 50,000 and 10,000 years ago, Earth experienced a dramatic wave of extinctions targeting large-bodied mammals, collectively termed megafauna. Woolly mammoths, giant ground sloths, saber-toothed cats, and marsupial lions vanished across Australia, the Americas, and Eurasia, whereas smaller rodents and birds largely persisted. For over half a century, paleoecologists have debated whether abrupt climatic warming or expanding human hunting pressures triggered this selective collapse.

Proponents of the climate hypothesis point out that the end of the last Ice Age brought swift shifts in temperature and precipitation. Vast steppe-tundra grasslands, which sustained massive herds of grazing mammoths, shrank rapidly as dense boreal forests and peatlands expanded northward. Because large herbivores reproduce slowly and require extensive territories, sudden habitat fragmentation could have pushed their populations below viable recovery thresholds.

Critics of a purely climatic explanation emphasize a striking chronological pattern. Earlier interglacial warming cycles over the previous million years repeatedly shrunk grasslands without triggering mass megafaunal die-offs. Radiocarbon dating indicates instead that extinction pulses closely tracked the staggered arrival of anatomically modern humans on each landmass: roughly 45,000 years ago in Australia, 13,000 years ago in North America, and under 1,000 years ago on isolated islands such as New Zealand and Madagascar. Animals that evolved without human predators were behaviorally naive, making them vulnerable to coordinated hunters.`,
        ),
        questions: [
          {
            id: "tp2-m1-q1",
            section: "reading",
            type: "complete-words",
            itemFormat: "complete-words",
            questionTypeLabel: "Complete the Words",
            moduleStage: "m1",
            questionNumber: 1,
            prompt:
              "Complete the missing letters for each half-masked academic word in the paragraph below.",
            cTestParagraph:
              "Ancient lake beds accumulate thin layers of mud that preserve microscopic pollen grains for thousands of years. By drilling vertical sediment cores, paleoecologists {{b1}} exact proportions of tree and grass species across distant {{b2}}. Because pollen coats resist chemical {{b3}} in oxygen-poor mud, researchers can reconstruct {{b4}} vegetation maps long after forests vanish. Comparing multiple basins reveals how ancient {{b5}} responded to abrupt warming {{b6}}.",
            cTestBlanks: [
              { id: "b1", prefix: "mea", answers: ["sure"] },
              { id: "b2", prefix: "mill", answers: ["ennia"] },
              { id: "b3", prefix: "de", answers: ["cay"] },
              { id: "b4", prefix: "reg", answers: ["ional"] },
              { id: "b5", prefix: "eco", answers: ["systems"] },
              { id: "b6", prefix: "ev", answers: ["ents"] },
            ],
            correctAnswer: ["sure", "ennia", "cay", "ional", "systems", "ents"],
            explanation:
              "Analisis konteks & kelas kata: paleoecologists measure (Verb), distant millennia (Noun jamak), chemical decay (Noun), regional vegetation (Adj), ancient ecosystems (Noun jamak), warming events (Noun jamak).",
            skillTested: "C-Test Lexical & Morphological Precision",
          },
          {
            id: "tp2-m1-q2",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read in Daily Life",
            moduleStage: "m1",
            questionNumber: 2,
            prompt:
              "According to Part A, why are digital screenshots of the excavation permit NOT accepted at the ranger checkpoint?",
            options: [
              { id: "a", text: "Teaching assistants collect all smartphones on Friday afternoon." },
              { id: "b", text: "There is no cellular reception at the checkpoint and rangers require printed copies." },
              { id: "c", text: "Phones are prohibited inside the departure van." },
              { id: "d", text: "The provincial forestry office only accepts handwritten letters." },
            ],
            correctAnswer: "b",
            evidenceQuote:
              "every participant must carry a printed copy of our group excavation permit; digital screenshots will not be accepted at the ranger checkpoint due to zero cellular reception.",
            explanation:
              "Email menegaskan tangkapan layar digital ditolak di pos penjaga hutan karena ketiadaan sinyal seluler, sehingga wajib membawa cetakan fisik.",
            skillTested: "Daily Life Reason Scanning",
          },
          {
            id: "tp2-m1-q3",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read in Daily Life",
            moduleStage: "m1",
            questionNumber: 3,
            prompt:
              "Which item will be provided by the teaching assistants rather than brought personally by students?",
            options: [
              { id: "a", text: "Two liters of drinking water" },
              { id: "b", text: "Soil coring augers and GPS transponders" },
              { id: "c", text: "A wide-brimmed sun hat" },
              { id: "d", text: "Ankle-support hiking boots" },
            ],
            correctAnswer: "b",
            evidenceQuote:
              "Soil coring augers, GPS transponders, and first-aid kits will be issued by the teaching assistants at Friday's 14:00 safety briefing in Room 210.",
            explanation:
              "Sepatu, air, dan topi dibawa peserta sendiri, sementara bor sampel tanah (soil coring augers), GPS, dan kotak P3K dibagikan asisten pengajar.",
            skillTested: "Detail Categorization",
          },
          {
            id: "tp2-m1-q4",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read in Daily Life",
            moduleStage: "m1",
            questionNumber: 4,
            prompt:
              "What must a student do to join Saturday's van if they miss Friday's 14:00 safety briefing?",
            options: [
              { id: "a", text: "Arrive thirty minutes early at Science Hall West" },
              { id: "b", text: "Borrow another student's GPS transponder" },
              { id: "c", text: "Obtain written clearance from the department chair" },
              { id: "d", text: "Pay an extra wilderness permit fee" },
            ],
            correctAnswer: "c",
            evidenceQuote:
              "Students who miss Friday's briefing cannot board Saturday's van without written clearance from the department chair.",
            explanation:
              "Kalimat terakhir email mensyaratkan izin tertulis dari ketua jurusan ('written clearance from the department chair').",
            skillTested: "Conditional Rule Scanning",
          },
          {
            id: "tp2-m1-q5",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m1",
            questionNumber: 5,
            prompt:
              "What made the Late Pleistocene extinctions notably selective according to Part B?",
            options: [
              { id: "a", text: "Large-bodied mammals disappeared while smaller rodents and birds largely survived." },
              { id: "b", text: "All grazing grasses vanished from Eurasia permanently." },
              { id: "c", text: "Only deep-ocean mammals went extinct." },
              { id: "d", text: "Extinctions took place solely on tropical islands." },
            ],
            correctAnswer: "a",
            evidenceQuote:
              "Woolly mammoths, giant ground sloths, saber-toothed cats, and marsupial lions vanished across Australia, the Americas, and Eurasia, whereas smaller rodents and birds largely persisted.",
            explanation:
              "Paragraf 1 Part B mengontraskan lenyapnya mamalia bertubuh besar dengan bertahannya hewan pengerat kecil dan burung.",
            skillTested: "Factual Detail",
          },
          {
            id: "tp2-m1-q6",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m1",
            questionNumber: 6,
            prompt:
              "Why were large herbivores particularly vulnerable to habitat fragmentation according to paragraph 2 of Part B?",
            options: [
              { id: "a", text: "They lacked natural fur coats." },
              { id: "b", text: "They fed strictly on boreal peat moss." },
              { id: "c", text: "They could not tolerate seasonal snowfall." },
              { id: "d", text: "They reproduce slowly and need extensive grazing territories." },
            ],
            correctAnswer: "d",
            evidenceQuote:
              "Because large herbivores reproduce slowly and require extensive territories, sudden habitat fragmentation could have pushed their populations below viable recovery thresholds.",
            explanation:
              "Laju reproduksi yang lambat dan kebutuhan wilayah jelajah luas membuat herbivora besar rentan terhadap fragmentasi habitat.",
            skillTested: "Cause & Effect",
          },
          {
            id: "tp2-m1-q7",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m1",
            questionNumber: 7,
            prompt:
              "What strongest counterargument do critics raise against a purely climatic cause in paragraph 3 of Part B?",
            options: [
              { id: "a", text: "Humans arrived in Madagascar before Australia." },
              { id: "b", text: "Radiocarbon dating cannot measure bones older than 5,000 years." },
              { id: "c", text: "Earlier interglacial warming cycles did not cause mass die-offs, whereas extinction waves matched human arrival times." },
              { id: "d", text: "Australia never possessed steppe grasslands." },
            ],
            correctAnswer: "c",
            evidenceQuote:
              "Earlier interglacial warming cycles over the previous million years repeatedly shrunk grasslands without triggering mass megafaunal die-offs. Radiocarbon dating indicates instead that extinction pulses closely tracked the staggered arrival of anatomically modern humans",
            explanation:
              "Pola kronologis penanggalan radiokarbon menunjukkan gelombang kepunahan mengikuti waktu kedatangan manusia di tiap daratan, bukan sekadar siklus pemanasan.",
            skillTested: "Evaluating Evidence",
          },
          {
            id: "tp2-m1-q8",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m1",
            questionNumber: 8,
            prompt:
              "The phrase 'behaviorally naive' in Part B implies that newly encountered animals:",
            options: [
              { id: "a", text: "lived underground to escape winter cold" },
              { id: "b", text: "preyed actively on saber-toothed cats" },
              { id: "c", text: "lacked instinctive fear of human hunters" },
              { id: "d", text: "migrated swiftly away from coastal camps" },
            ],
            correctAnswer: "c",
            evidenceQuote:
              "Animals that evolved without human predators were behaviorally naive, making them vulnerable to coordinated hunters.",
            explanation:
              "Karena berevolusi tanpa predator manusia, satwa tersebut tidak memiliki kewaspadaan instingtif terhadap pemburu manusia.",
            skillTested: "Inference",
          },
        ],
      },
      {
        id: "toefl-p2-m2-lower",
        sectionName: "Reading Module 2 - Core Branch: Amber Fossils & Insect Ecology",
        timeLimitMinutes: 10,
        instructions:
          "Read the passage and answer Questions 1 to 6.",
        moduleStage: "m2-lower",
        passage: makePassage(
          "Fossilized Tree Resin as a Window into Prehistoric Forests",
          `Unlike mineral fossils formed when bones slowly turn to stone underground, amber preserves ancient organisms in three-dimensional clarity inside hardened tree resin. Millions of years ago, conifers and tropical legumes exuded sticky resin to seal bark wounds against wood-boring beetles and fungal infections. Occasionally, tiny ants, spiders, winged termites, and even delicate flower petals became trapped on the resin's surface before subsequent flows sealed them completely from oxygen and decay bacteria.

Over geologic time, buried resin loses volatile oils and undergoes polymerization under gentle heat and sediment pressure, transforming first into brittle copal and eventually into durable amber. Famous deposits along the Baltic Sea coast and in northern Myanmar have yielded remarkably detailed specimens from forty to one hundred million years ago. Using high-resolution X-ray microtomography, modern paleontologists can inspect the internal mouthparts and wing veins of enclosed insects without ever cutting open the precious gemstone.

Because sticky bark traps small forest dwellers selectively, amber records ecological interactions rarely visible in rock strata. Scientists have discovered preserved ants carrying fungal spores, parasitic mites clinging to beetle legs, and pollen grains dusted across prehistoric bee hairs. Together, these miniature snapshots confirm that specialized pollination partnerships between flowering plants and insects were already flourishing during the late Cretaceous period.`,
        ),
        questions: [
          {
            id: "tp2-m2l-q1",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-lower",
            questionNumber: 1,
            prompt:
              "Why did prehistoric conifers and tropical legumes originally secrete sticky resin?",
            options: [
              { id: "a", text: "To dissolve underground stone minerals" },
              { id: "b", text: "To seal bark injuries against beetles and fungal infections" },
              { id: "c", text: "To attract flowering bees for pollination" },
              { id: "d", text: "To fertilize surrounding forest soil" },
            ],
            correctAnswer: "b",
            evidenceQuote:
              "conifers and tropical legumes exuded sticky resin to seal bark wounds against wood-boring beetles and fungal infections.",
            explanation:
              "Paragraf 1 menjelaskan fungsi biologis getah pohon adalah menutup luka kulit kayu dari kumbang penggerek dan jamur.",
            skillTested: "Factual Detail",
          },
          {
            id: "tp2-m2l-q2",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-lower",
            questionNumber: 2,
            prompt:
              "How do later flows of tree resin help preserve trapped insects?",
            options: [
              { id: "a", text: "By boiling away internal insect organs" },
              { id: "b", text: "By sealing organisms away from oxygen and decay bacteria" },
              { id: "c", text: "By replacing insect wings with solid granite" },
              { id: "d", text: "By keeping insects alive underground" },
            ],
            correctAnswer: "b",
            evidenceQuote:
              "subsequent flows sealed them completely from oxygen and decay bacteria.",
            explanation:
              "Aliran getah berikutnya menutup organisme dari oksigen dan bakteri pembusuk sehingga bentuk 3D tetap utuh.",
            skillTested: "Process Detail",
          },
          {
            id: "tp2-m2l-q3",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-lower",
            questionNumber: 3,
            prompt:
              "What advantage does X-ray microtomography offer paleontologists in paragraph 2?",
            options: [
              { id: "a", text: "It lets scientists examine internal anatomy without cutting open the amber." },
              { id: "b", text: "It locates dinosaur skeletons buried below rivers." },
              { id: "c", text: "It speeds up resin polymerization in laboratories." },
              { id: "d", text: "It turns brittle copal into Baltic gemstones." },
            ],
            correctAnswer: "a",
            evidenceQuote:
              "modern paleontologists can inspect the internal mouthparts and wing veins of enclosed insects without ever cutting open the precious gemstone.",
            explanation:
              "Paragraf 2 menekankan mikrotomografi sinar-X memungkinkan pemeriksaan bagian dalam serangga tanpa merusak batu ambar.",
            skillTested: "Scientific Method",
          },
          {
            id: "tp2-m2l-q4",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-lower",
            questionNumber: 4,
            prompt:
              "The word 'exuded' in paragraph 1 is closest in meaning to:",
            options: [
              { id: "a", text: "absorbed rapidly" },
              { id: "b", text: "frozen instantly" },
              { id: "c", text: "released slowly" },
              { id: "d", text: "shattered loudly" },
            ],
            correctAnswer: "c",
            evidenceQuote:
              "conifers and tropical legumes exuded sticky resin to seal bark wounds",
            explanation:
              "'Exuded sticky resin' berarti mengeluarkan/merembeskan getah lengket secara perlahan dari kulit batang.",
            skillTested: "Vocabulary in Context",
          },
          {
            id: "tp2-m2l-q5",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-lower",
            questionNumber: 5,
            prompt:
              "What ecological evidence do amber inclusions reveal in paragraph 3?",
            options: [
              { id: "a", text: "Prehistoric ants avoided fungal spores completely." },
              { id: "b", text: "Specialized plant-insect pollination partnerships were already active in the late Cretaceous." },
              { id: "c", text: "Rock strata preserve insect hairs better than amber." },
              { id: "d", text: "Flowering plants evolved only after the Baltic deposits formed." },
            ],
            correctAnswer: "b",
            evidenceQuote:
              "these miniature snapshots confirm that specialized pollination partnerships between flowering plants and insects were already flourishing during the late Cretaceous period.",
            explanation:
              "Butiran serbuk sari pada rambut lebah purba memastikan kemitraan penyerbukan tumbuhan berbunga-serangga telah berkembang pada akhir periode Kapur.",
            skillTested: "Main Finding",
          },
          {
            id: "tp2-m2l-q6",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-lower",
            questionNumber: 6,
            prompt:
              "Which transitional material forms before buried resin hardens into true amber?",
            options: [
              { id: "a", text: "Bark" },
              { id: "b", text: "Granite" },
              { id: "c", text: "Copal" },
              { id: "d", text: "Pollen" },
            ],
            correctAnswer: "c",
            evidenceQuote:
              "transforming first into brittle copal and eventually into durable amber.",
            explanation:
              "Paragraf 2 menyatakan getah yang terkubur terlebih dahulu menjadi 'copal' sebelum mengeras menjadi ambar sejati.",
            skillTested: "Sequence Detail",
          },
        ],
      },
      {
        id: "toefl-p2-m2-upper",
        sectionName: "Reading Module 2 - Upper Branch: Sedimentary DNA & Synergistic Collapse",
        timeLimitMinutes: 10,
        instructions:
          "Advanced Branch (Upper Tier). Answer Questions 1 to 6 focusing on synthesis, rhetorical purpose, reference, and inference.",
        moduleStage: "m2-upper",
        passage: makePassage(
          "Ancient Sedimentary DNA and the Synergistic Extinction Model",
          `For decades, archaeologists trying to settle the Late Pleistocene extinction debate relied almost exclusively on visible skeletal remains. Yet bones preserve unevenly across landscapes: acidic forest soils dissolve skeletons quickly, creating misleading gaps known as the Signor-Lipps effect, in which a species appears to vanish millennia before its last surviving individual actually died. That blind spot narrowed dramatically with the rise of environmental DNA (sedaDNA), a technique that extracts microscopic genetic fragments shed in urine, skin, and dung directly from frozen permafrost and cave mud.

Recent sedaDNA studies across Siberia and the Yukon overturned earlier assumptions about woolly mammoth survival. Although skeletal finds suggested mammoths disappeared from the Arctic mainland roughly 11,000 years ago, permafrost cores still yield mammoth genetic traces as recently as 4,000 years ago on isolated tundra pockets. Critically, those same sediment layers document a simultaneous botanical turnover: dry, nutrient-dense forb steppes gave way to soggy moss wetlands as post-glacial rainfall climbed, starving grazing herds of winter forage long before local bands of hunters arrived.

Rather than exonerating human hunting, however, paleoecologists increasingly combine both records into a synergistic extinction model. Climate-driven habitat contraction squeezed once-continuous populations into isolated ecological refugia, eroding genetic diversity and magnifying local vulnerability. Once herds were fragmented into tiny pockets, even modest anthropogenic hunting pressure proved sufficient to prevent demographic recovery and deliver the final blow.

Significantly, sub-Saharan Africa provides a natural control case supporting this dual mechanism. Elephants, hippopotamuses, and rhinoceroses endured equally severe Quaternary climate fluctuations yet largely escaped mass megafaunal collapse. Because African mammals co-evolved alongside tool-using hominins for over two million years, they gradually acquired defensive wariness toward human hunters, whereas naive Australian and American fauna encountered fully modern projectile technologies overnight.`,
        ),
        questions: [
          {
            id: "tp2-m2u-q1",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-upper",
            questionNumber: 1,
            prompt:
              "What problem does the 'Signor-Lipps effect' describe in paragraph 1?",
            options: [
              { id: "a", text: "Incomplete fossil preservation makes species appear extinct earlier than they truly died out." },
              { id: "b", text: "Hunters carried mammoth bones into acidic caves." },
              { id: "c", text: "Frozen tundra preserves only large skulls rather than small rodents." },
              { id: "d", text: "Permafrost cores contaminate ancient dung with modern bacteria." },
            ],
            correctAnswer: "a",
            evidenceQuote:
              "creating misleading gaps known as the Signor-Lipps effect, in which a species appears to vanish millennia before its last surviving individual actually died.",
            explanation:
              "Efek Signor-Lipps adalah bias kelangkaan fosil yang membuat suatu spesies tampak punah ribuan tahun lebih awal dari kematian individu terakhirnya.",
            skillTested: "Technical Definition",
          },
          {
            id: "tp2-m2u-q2",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-upper",
            questionNumber: 2,
            prompt:
              "How did permafrost sedaDNA evidence revise earlier views on mainland woolly mammoths in paragraph 2?",
            options: [
              { id: "a", text: "It demonstrated that moss wetlands provided richer winter nutrition than dry steppes." },
              { id: "b", text: "It showed mammoth populations lingered in isolated tundra pockets thousands of years after skeletal fossils stopped appearing." },
              { id: "c", text: "It confirmed that mammoths migrated to sub-Saharan Africa." },
              { id: "d", text: "It proved mammoths died out 50,000 years ago across Siberia." },
            ],
            correctAnswer: "b",
            evidenceQuote:
              "Although skeletal finds suggested mammoths disappeared from the Arctic mainland roughly 11,000 years ago, permafrost cores still yield mammoth genetic traces as recently as 4,000 years ago on isolated tundra pockets.",
            explanation:
              "Jejak genetik sedaDNA membuktikan mamut bertahan hingga ~4.000 tahun lalu di kantong tundra terpencil, jauh melampaui batas catatan fosil tulang 11.000 tahun lalu.",
            skillTested: "Revision of Evidence",
          },
          {
            id: "tp2-m2u-q3",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-upper",
            questionNumber: 3,
            prompt:
              "In paragraph 3, the word 'anthropogenic' is closest in meaning to:",
            options: [
              { id: "a", text: "human-driven" },
              { id: "b", text: "botanical" },
              { id: "c", text: "accidental" },
              { id: "d", text: "glacial" },
            ],
            correctAnswer: "a",
            evidenceQuote:
              "even modest anthropogenic hunting pressure proved sufficient to prevent demographic recovery and deliver the final blow.",
            explanation:
              "'Anthropogenic' berarti disebabkan oleh aktivitas manusia (berasal dari anthropos = manusia).",
            skillTested: "Vocabulary in Context",
          },
          {
            id: "tp2-m2u-q4",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-upper",
            questionNumber: 4,
            prompt:
              "According to paragraph 3, how do climate change and hunting interact in the synergistic model?",
            options: [
              { id: "a", text: "Refugia permanently increased genetic diversity among herbivores." },
              { id: "b", text: "Hunting increased rainfall and directly created moss wetlands." },
              { id: "c", text: "Climate shrinkage isolated herds into small pockets where even moderate hunting prevented recovery." },
              { id: "d", text: "Climate warming alone killed all megafauna before humans entered the Yukon." },
            ],
            correctAnswer: "c",
            evidenceQuote:
              "Climate-driven habitat contraction squeezed once-continuous populations into isolated ecological refugia, eroding genetic diversity and magnifying local vulnerability. Once herds were fragmented into tiny pockets, even modest anthropogenic hunting pressure proved sufficient to prevent demographic recovery",
            explanation:
              "Model sinergis menggabungkan penyusutan habitat akibat iklim (yang mengisolasi populasi) dengan tekanan perburuan manusia yang menuntaskan kepunahan.",
            skillTested: "Synthesis",
          },
          {
            id: "tp2-m2u-q5",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-upper",
            questionNumber: 5,
            prompt:
              "Why does the author introduce sub-Saharan Africa in paragraph 4?",
            options: [
              { id: "a", text: "To prove that projectile weapons were never invented in Africa" },
              { id: "b", text: "To demonstrate that acidic soils exist only in North America" },
              { id: "c", text: "To show a comparison case where long co-evolution with hominins helped large mammals survive" },
              { id: "d", text: "To argue that Africa experienced zero climate fluctuations during the Quaternary" },
            ],
            correctAnswer: "c",
            evidenceQuote:
              "Because African mammals co-evolved alongside tool-using hominins for over two million years, they gradually acquired defensive wariness toward human hunters",
            explanation:
              "Rhetorical Purpose: Afrika dijadikan kasus pembanding alami karena satwa besarnya berevolusi jutaan tahun bersama hominin sehingga punya kewaspadaan defensif.",
            skillTested: "Rhetorical Purpose",
          },
          {
            id: "tp2-m2u-q6",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-upper",
            questionNumber: 6,
            prompt:
              "In paragraph 4, the pronoun 'they' in 'they gradually acquired defensive wariness' refers to:",
            options: [
              { id: "a", text: "tool-using hominins" },
              { id: "b", text: "projectile technologies" },
              { id: "c", text: "Quaternary climate fluctuations" },
              { id: "d", text: "African mammals" },
            ],
            correctAnswer: "d",
            evidenceQuote:
              "Because African mammals co-evolved alongside tool-using hominins for over two million years, they gradually acquired defensive wariness toward human hunters",
            explanation:
              "Subjek klausa 'African mammals' adalah acuan langsung kata ganti 'they' yang mengembangkan kewaspadaan terhadap pemburu manusia.",
            skillTested: "Pronoun Reference",
          },
        ],
      },
      {
        id: "toefl-p2-writing-build",
        sectionName: "Writing 2026: Build a Sentence",
        timeLimitMinutes: 8,
        instructions:
          "Arrange ALL word tiles in exact grammatical order to form a clear academic or campus sentence.",
        questions: [
          {
            id: "tp2-bs-q1",
            section: "writing",
            type: "build-sentence",
            itemFormat: "build-sentence",
            questionTypeLabel: "Build a Sentence",
            questionNumber: 1,
            prompt:
              'Context: Checking whether a classmate attended Friday\'s lab briefing. Build the indirect question:',
            wordTiles: ["attended", "wonder", "if", "I", "briefing.", "safety", "Friday's", "Maya"],
            acceptedSentence: "I wonder if Maya attended Friday's safety briefing.",
            correctAnswer: "I wonder if Maya attended Friday's safety briefing.",
            explanation:
              "Klausa 'I wonder if + S + V' menggunakan susunan afirmatif tanpa auxiliary 'did'.",
            skillTested: "Indirect Yes/No Clause",
          },
          {
            id: "tp2-bs-q2",
            section: "writing",
            type: "build-sentence",
            itemFormat: "build-sentence",
            questionTypeLabel: "Build a Sentence",
            questionNumber: 2,
            prompt:
              'Context: Describing what ancient permafrost samples revealed. Build the sentence:',
            wordTiles: ["cores", "Frozen", "genetic", "preserved", "mammoth", "traces.", "sediment"],
            acceptedSentence: "Frozen sediment cores preserved mammoth genetic traces.",
            correctAnswer: "Frozen sediment cores preserved mammoth genetic traces.",
            explanation:
              "Susunan frasa nomina subjek ('Frozen sediment cores') + Verb ('preserved') + frasa nomina objek ('mammoth genetic traces.').",
            skillTested: "Noun Phrase Modifier Order",
          },
          {
            id: "tp2-bs-q3",
            section: "writing",
            type: "build-sentence",
            itemFormat: "build-sentence",
            questionTypeLabel: "Build a Sentence",
            questionNumber: 3,
            prompt:
              'Context: Warning students about the forestry permit rule. Build the sentence:',
            wordTiles: ["permit.", "must", "a", "carry", "printed", "participant", "Every"],
            acceptedSentence: "Every participant must carry a printed permit.",
            correctAnswer: "Every participant must carry a printed permit.",
            explanation:
              "Quantifier tunggal 'Every participant' + modal 'must' + bare infinitive 'carry' + objek 'a printed permit.'.",
            skillTested: "Modal Verb Syntax",
          },
          {
            id: "tp2-bs-q4",
            section: "writing",
            type: "build-sentence",
            itemFormat: "build-sentence",
            questionTypeLabel: "Build a Sentence",
            questionNumber: 4,
            prompt:
              'Context: Emphasizing why African elephants survived early hunting. Build the causal sentence:',
            wordTiles: ["developed", "African", "caution", "over", "mammals", "millennia.", "defensive"],
            acceptedSentence: "African mammals developed defensive caution over millennia.",
            correctAnswer: "African mammals developed defensive caution over millennia.",
            explanation:
              "Pola kalimat S-V-O-Adverbial yang rapi: 'African mammals' + 'developed' + 'defensive caution' + 'over millennia.'.",
            skillTested: "Academic Clause Structure",
          },
          {
            id: "tp2-bs-q5",
            section: "writing",
            type: "build-sentence",
            itemFormat: "build-sentence",
            questionTypeLabel: "Build a Sentence",
            questionNumber: 5,
            prompt:
              'Context: Explaining how X-ray scans protect fossil gemstones. Build the sentence:',
            wordTiles: ["damaged.", "Scanners", "insects", "without", "inspect", "getting", "amber"],
            acceptedSentence: "Scanners inspect insects without amber getting damaged.",
            correctAnswer: "Scanners inspect insects without amber getting damaged.",
            explanation:
              "Preposisi 'without' diikuti objek + gerund pasif ('without amber getting damaged.').",
            skillTested: "Prepositional Gerund Clause",
          },
        ],
      },
    ],
  },

  // =========================================================================
  // TOEFL iBT 2026 PACK 3: BEHAVIORAL ECONOMICS & POLICY NUDGES (19 ACTIVE / 25 STORED)
  // =========================================================================
  {
    id: "toefl-ibt-pack-3",
    type: "toefl",
    title: "TOEFL iBT 2026 Paket 3: Behavioral Economics & Choice Design",
    subtitle: "Adaptive M1 (C-Test + Daily Life + Academic) -> M2 Lower/Upper + Build a Sentence",
    difficulty: "Band 4.5 - 6.0 (Transisi 85 - 120)",
    totalTimeMinutes: 30,
    totalQuestions: 19,
    description:
      "Simulasi adaptif 2026 bertema ekonomi perilaku: C-Test kelelahan keputusan, pengumuman laboratorium eksperimen, Prospect Theory & kebijakan nudging, serta Build a Sentence.",
    sections: [
      {
        id: "toefl-p3-m1",
        sectionName: "Reading Module 1 - Routing (C-Test, Daily Life & Academic)",
        timeLimitMinutes: 12,
        instructions:
          "Complete Question 1 (Complete the Words), then use Part A (Lab Notice) for Questions 2-4 and Part B (Academic Passage) for Questions 5-8.",
        moduleStage: "m1",
        passage: makePassage(
          "Module 1 Texts: Decision Lab Notice & Behavioral Choice Architecture",
          `PART A - CAMPUS NOTICE (READ IN DAILY LIFE)
Decision Science Lab - Paid Study Volunteers Needed (Study #DS-412)
Location: Behavioral Economics Wing, Room 108

Researchers are recruiting 60 university students aged 18 or older for a 45-minute computer-based experiment on financial decision-making. Sessions run every Tuesday and Thursday between 13:00 and 17:00 during October. Every participant receives a guaranteed $12 attendance stipend plus a performance bonus ranging from $3 to $10 depending on choices made during the simulation. Students who completed Study #DS-390 earlier this term are ineligible because the tasks share overlapping prompts. Walk-ins cannot be seated; please reserve a time slot on the lab portal at least 12 hours ahead and bring a valid student ID card.

PART B - ACADEMIC PASSAGE
Classical economic theory historically modeled citizens as rational agents who systematically weigh costs and benefits to maximize long-term utility. Yet decades of laboratory experiments pioneered by psychologists Daniel Kahneman and Amos Tversky revealed that everyday judgment departs predictably from textbook rationality. Because human attention is finite, decision-makers rely on cognitive shortcuts called heuristics, which conserve mental effort but expose individuals to systematic biases.

One of the most influential findings of Prospect Theory is loss aversion: the psychological asymmetry in which losing a given sum of money hurts roughly twice as much as gaining the identical amount feels rewarding. Consequently, people frequently cling to underperforming investments or outdated routines simply to avoid crystallizing a perceived loss. Status-quo bias reinforces this tendency, causing consumers and employees to remain with default options even when switching would clearly improve their financial welfare.

Drawing on these insights, policymakers began applying choice architecture, often termed nudging, to improve social outcomes without imposing coercive bans or hefty taxes. A classic example involves workplace retirement plans. When employees must actively fill out enrollment paperwork (opt-in), participation rates often hover around fifty percent. Merely changing the default to automatic enrollment, while preserving every worker's full freedom to opt out, routinely lifts savings participation above eighty-five percent.`,
        ),
        questions: [
          {
            id: "tp3-m1-q1",
            section: "reading",
            type: "complete-words",
            itemFormat: "complete-words",
            questionTypeLabel: "Complete the Words",
            moduleStage: "m1",
            questionNumber: 1,
            prompt:
              "Complete the missing letters for each half-masked academic word in the paragraph below.",
            cTestParagraph:
              "Shoppers confronted with dozens of nearly identical insurance plans often experience choice overload. Making {{b1}} complex trade-offs in rapid succession {{b2}} depletes mental stamina, a pattern psychologists call decision fatigue. When {{b3}} resources run low, consumers either postpone enrolling altogether or accept {{b4}} pre-selected {{b5}} without reading fine print. Simplifying comparison tables helps buyers evaluate core {{b6}} more accurately.",
            cTestBlanks: [
              { id: "b1", prefix: "num", answers: ["erous"] },
              { id: "b2", prefix: "grad", answers: ["ually"] },
              { id: "b3", prefix: "cog", answers: ["nitive"] },
              { id: "b4", prefix: "simp", answers: ["ler"] },
              { id: "b5", prefix: "defa", answers: ["ults"] },
              { id: "b6", prefix: "feat", answers: ["ures"] },
            ],
            correctAnswer: ["erous", "ually", "nitive", "ler", "ults", "ures"],
            explanation:
              "Cek kelas kata & konteks: numerous trade-offs (Adj), gradually depletes (Adv), cognitive resources (Adj), simpler pre-selected defaults (Adj + Noun jamak), core features (Noun jamak).",
            skillTested: "C-Test Lexical & Morphological Precision",
          },
          {
            id: "tp3-m1-q2",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read in Daily Life",
            moduleStage: "m1",
            questionNumber: 2,
            prompt:
              "According to Part A, what is the MAXIMUM total payment a participant can earn in Study #DS-412?",
            options: [
              { id: "a", text: "$12" },
              { id: "b", text: "$22" },
              { id: "c", text: "$30" },
              { id: "d", text: "$15" },
            ],
            correctAnswer: "b",
            evidenceQuote:
              "Every participant receives a guaranteed $12 attendance stipend plus a performance bonus ranging from $3 to $10 depending on choices made during the simulation.",
            explanation:
              "Uang hadir pasti $12 ditambah bonus performa maksimal $10 = total maksimum $22.",
            skillTested: "Practical Calculation",
          },
          {
            id: "tp3-m1-q3",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read in Daily Life",
            moduleStage: "m1",
            questionNumber: 3,
            prompt:
              "Why are participants from Study #DS-390 ineligible for Study #DS-412?",
            options: [
              { id: "a", text: "Room 108 only accepts walk-in freshmen." },
              { id: "b", text: "The two experiments share overlapping prompts." },
              { id: "c", text: "They already received the maximum annual lab budget." },
              { id: "d", text: "They are under 18 years old." },
            ],
            correctAnswer: "b",
            evidenceQuote:
              "Students who completed Study #DS-390 earlier this term are ineligible because the tasks share overlapping prompts.",
            explanation:
              "Pengumuman menyatakan peserta #DS-390 tidak memenuhi syarat karena kedua studi memakai prompt tugas yang saling tumpang tindih.",
            skillTested: "Eligibility Scanning",
          },
          {
            id: "tp3-m1-q4",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read in Daily Life",
            moduleStage: "m1",
            questionNumber: 4,
            prompt:
              "What must interested students do BEFORE arriving at Room 108?",
            options: [
              { id: "a", text: "Show up as a walk-in on Monday morning" },
              { id: "b", text: "Complete Study #DS-390 first" },
              { id: "c", text: "Bring their own personal desktop computer" },
              { id: "d", text: "Reserve a slot online at least 12 hours ahead and bring a valid student ID" },
            ],
            correctAnswer: "d",
            evidenceQuote:
              "Walk-ins cannot be seated; please reserve a time slot on the lab portal at least 12 hours ahead and bring a valid student ID card.",
            explanation:
              "Peserta langsung tanpa daftar (walk-ins) ditolak; wajib mendaftar di portal lab minimal 12 jam sebelumnya dan membawa kartu mahasiswa aktif.",
            skillTested: "Procedure Scanning",
          },
          {
            id: "tp3-m1-q5",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m1",
            questionNumber: 5,
            prompt:
              "How does behavioral economics challenge classical economic models in Part B?",
            options: [
              { id: "a", text: "It claims laboratory experiments cannot measure financial judgment." },
              { id: "b", text: "It argues that taxes are the only effective policy tool." },
              { id: "c", text: "It proves individuals never care about long-term savings." },
              { id: "d", text: "It shows human decision-makers rely on mental shortcuts prone to predictable biases rather than pure calculation." },
            ],
            correctAnswer: "d",
            evidenceQuote:
              "Because human attention is finite, decision-makers rely on cognitive shortcuts called heuristics, which conserve mental effort but expose individuals to systematic biases.",
            explanation:
              "Ekonomi perilaku mengontraskan agen rasional sempurna dengan manusia nyata yang memakai heuristik dan rentan bias sistematis.",
            skillTested: "Contrast Analysis",
          },
          {
            id: "tp3-m1-q6",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m1",
            questionNumber: 6,
            prompt:
              "According to paragraph 2 of Part B, what does 'loss aversion' describe?",
            options: [
              { id: "a", text: "The psychological asymmetry in which losing a sum hurts about twice as much as gaining the same amount pleases" },
              { id: "b", text: "A government program reimbursing investors for market downturns" },
              { id: "c", text: "Refusing automatic retirement deductions at work" },
              { id: "d", text: "A statistical mistake restricted to stock analysts" },
            ],
            correctAnswer: "a",
            evidenceQuote:
              "loss aversion: the psychological asymmetry in which losing a given sum of money hurts roughly twice as much as gaining the identical amount feels rewarding.",
            explanation:
              "Paragraf 2 mendefinisikan loss aversion sebagai ketimpangan psikologis saat rasa sakit kehilangan sekitar 2x lebih kuat daripada rasa senang memperoleh jumlah sama.",
            skillTested: "Definition Extraction",
          },
          {
            id: "tp3-m1-q7",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m1",
            questionNumber: 7,
            prompt:
              "The word 'coercive' in paragraph 3 of Part B is closest in meaning to:",
            options: [
              { id: "a", text: "affordable" },
              { id: "b", text: "compulsory or forceful" },
              { id: "c", text: "voluntary" },
              { id: "d", text: "experimental" },
            ],
            correctAnswer: "b",
            evidenceQuote:
              "improve social outcomes without imposing coercive bans or hefty taxes.",
            explanation:
              "'Coercive bans' berarti larangan yang memaksa, dikontraskan dengan kebebasan pekerja untuk keluar (opt out) dari skema default.",
            skillTested: "Vocabulary in Context",
          },
          {
            id: "tp3-m1-q8",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m1",
            questionNumber: 8,
            prompt:
              "Why does the author cite workplace retirement enrollment in Part B?",
            options: [
              { id: "a", text: "To recommend banning opt-out clauses for employees" },
              { id: "b", text: "To illustrate how switching a default setting can lift participation sharply while preserving freedom of choice" },
              { id: "c", text: "To prove that half of all employees dislike retirement benefits" },
              { id: "d", text: "To show that paperwork costs employers more than salaries" },
            ],
            correctAnswer: "b",
            evidenceQuote:
              "Merely changing the default to automatic enrollment, while preserving every worker's full freedom to opt out, routinely lifts savings participation above eighty-five percent.",
            explanation:
              "Rhetorical Purpose: contoh tabungan pensiun otomatis memperlihatkan efektivitas perubahan default tanpa mencabut kebebasan memilih.",
            skillTested: "Rhetorical Purpose",
          },
        ],
      },
      {
        id: "toefl-p3-m2-lower",
        sectionName: "Reading Module 2 - Core Branch: Anchoring Bias in Pricing",
        timeLimitMinutes: 10,
        instructions:
          "Read the passage and answer Questions 1 to 6.",
        moduleStage: "m2-lower",
        passage: makePassage(
          "Anchoring Effects in Everyday Pricing and Negotiation",
          `When consumers evaluate an unfamiliar product, they rarely calculate its fair price from scratch. Instead, they latch onto the very first number presented to them, known in behavioral psychology as an anchor, and adjust their estimate only partway from that starting point. In classic classroom demonstrations, students asked to write down the last two digits of their phone numbers before bidding on a bottle of olive oil consistently offer higher bids if their random phone digits happen to be large.

Retailers and software companies apply anchoring deliberately across storefronts and subscription pages. Displaying a crossed-out "original price" of $120 next to a sale price of $75 makes $75 feel like an immediate bargain, even when the jacket rarely sold for $120 in the first place. Similarly, restaurant menus sometimes place one unusually expensive steak near the top of the list. Few diners actually order that luxury dish, yet its presence makes mid-priced entrees below it appear far more reasonable by comparison.

Consumer advocates note that anchoring persists even among trained negotiators and real estate agents who claim to rely strictly on objective market comparables. The most practical defense against misleading anchors is gathering independent benchmark data before entering a showroom or contract negotiation, thereby replacing a seller's arbitrary figure with an informed reference point of one's own.`,
        ),
        questions: [
          {
            id: "tp3-m2l-q1",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-lower",
            questionNumber: 1,
            prompt:
              "What is an 'anchor' in behavioral psychology according to paragraph 1?",
            options: [
              { id: "a", text: "A legal ceiling imposed by government trade regulators" },
              { id: "b", text: "A receipt confirming an online subscription" },
              { id: "c", text: "An average of ten independent market prices" },
              { id: "d", text: "An initial reference number that disproportionately shapes subsequent estimates" },
            ],
            correctAnswer: "d",
            evidenceQuote:
              "they latch onto the very first number presented to them, known in behavioral psychology as an anchor, and adjust their estimate only partway from that starting point.",
            explanation:
              "Paragraf 1 mendefinisikan anchor sebagai angka pertama yang disajikan dan menjadi patokan estimasi berikutnya.",
            skillTested: "Definition Extraction",
          },
          {
            id: "tp3-m2l-q2",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-lower",
            questionNumber: 2,
            prompt:
              "What did the classroom olive-oil bidding demonstration reveal?",
            options: [
              { id: "a", text: "Anchoring disappears when bids take place in classrooms." },
              { id: "b", text: "Students refused to bid on cooking oils without tasting them." },
              { id: "c", text: "Phone numbers accurately predict a shopper's annual income." },
              { id: "d", text: "Even completely unrelated random numbers influenced how much students offered to pay." },
            ],
            correctAnswer: "d",
            evidenceQuote:
              "students asked to write down the last two digits of their phone numbers before bidding on a bottle of olive oil consistently offer higher bids if their random phone digits happen to be large.",
            explanation:
              "Dua digit terakhir nomor telepon yang acak dan tak relevan tetap memengaruhi tingginya penawaran mahasiswa.",
            skillTested: "Experimental Evidence",
          },
          {
            id: "tp3-m2l-q3",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-lower",
            questionNumber: 3,
            prompt:
              "Why do some restaurants place an unusually expensive steak near the top of a menu?",
            options: [
              { id: "a", text: "To make moderately priced main courses below it seem more reasonable" },
              { id: "b", text: "Because most guests order only the priciest item on the page" },
              { id: "c", text: "To comply with culinary labeling regulations" },
              { id: "d", text: "Because steaks are cheaper to store than vegetables" },
            ],
            correctAnswer: "a",
            evidenceQuote:
              "Few diners actually order that luxury dish, yet its presence makes mid-priced entrees below it appear far more reasonable by comparison.",
            explanation:
              "Hidangan mewah berperan sebagai jangkar tinggi sehingga menu kelas menengah di bawahnya terasa lebih terjangkau.",
            skillTested: "Applied Example",
          },
          {
            id: "tp3-m2l-q4",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-lower",
            questionNumber: 4,
            prompt:
              "The word 'arbitrary' in paragraph 3 is closest in meaning to:",
            options: [
              { id: "a", text: "verified by independent laboratories" },
              { id: "b", text: "chosen without objective basis" },
              { id: "c", text: "mandated by tax law" },
              { id: "d", text: "permanently discounted" },
            ],
            correctAnswer: "b",
            evidenceQuote:
              "replacing a seller's arbitrary figure with an informed reference point of one's own.",
            explanation:
              "Kalimat mengontraskan 'arbitrary figure' penjual dengan 'informed reference point' pembeli; arbitrary = dipilih sesuka hati/tanpa dasar objektif.",
            skillTested: "Vocabulary in Context",
          },
          {
            id: "tp3-m2l-q5",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-lower",
            questionNumber: 5,
            prompt:
              "According to paragraph 3, who can still be influenced by anchoring?",
            options: [
              { id: "a", text: "Only inexperienced teenage shoppers" },
              { id: "b", text: "Nobody who knows what anchoring means" },
              { id: "c", text: "Even trained negotiators and real estate agents" },
              { id: "d", text: "Strictly software designers" },
            ],
            correctAnswer: "c",
            evidenceQuote:
              "anchoring persists even among trained negotiators and real estate agents who claim to rely strictly on objective market comparables.",
            explanation:
              "Paragraf 3 menegaskan efek jangkar tetap memengaruhi negosiator terlatih dan agen properti.",
            skillTested: "Specific Detail",
          },
          {
            id: "tp3-m2l-q6",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-lower",
            questionNumber: 6,
            prompt:
              "What defense against misleading anchors do consumer advocates recommend?",
            options: [
              { id: "a", text: "Refusing to inspect crossed-out prices forever" },
              { id: "b", text: "Ordering only items listed at the top of a menu" },
              { id: "c", text: "Memorizing random telephone digits before entering a shop" },
              { id: "d", text: "Researching independent benchmark prices before negotiating" },
            ],
            correctAnswer: "d",
            evidenceQuote:
              "The most practical defense against misleading anchors is gathering independent benchmark data before entering a showroom or contract negotiation",
            explanation:
              "Langkah praktis paling efektif adalah mengumpulkan data pembanding independen sebelum bernegosiasi.",
            skillTested: "Recommended Action",
          },
        ],
      },
      {
        id: "toefl-p3-m2-upper",
        sectionName: "Reading Module 2 - Upper Branch: Limits & Ethics of Nudging",
        timeLimitMinutes: 10,
        instructions:
          "Advanced Branch (Upper Tier). Answer Questions 1 to 6 focusing on critique, negative factual precision, inference, and author tone.",
        moduleStage: "m2-upper",
        passage: makePassage(
          "Beyond Default Nudges: Structural Limits and Dark Patterns",
          `Following early field successes in organ donation registries and workplace pension enrollment, governments worldwide rushed to establish dedicated behavioral insights units. Low-cost framing tweaks, reminder text messages, and redesigned tax forms promised measurable compliance gains without provoking the political backlash associated with direct regulation or price subsidies. Within a decade, choice architecture had moved from academic journals into the center of public administration.

Yet a wave of large-scale meta-analyses has prompted sharper scrutiny of what behavioral interventions can realistically achieve. Critics point out that default nudges primarily remove administrative friction rather than repairing root material inequities: automatic enrollment cannot help gig-economy workers who lack surplus wages to set aside in the first place, nor can calorie labels alone offset food deserts where fresh produce is unaffordable. Worse still, some policy scholars warn that celebrating lightweight nudges can inadvertently crowd out political momentum for harder structural reforms, such as minimum-wage updates or direct carbon pricing.

A parallel ethical debate surrounds the asymmetric commercial adoption of the exact same cognitive principles. While public agencies debate transparent disclosure rules, digital platforms routinely deploy manipulative "dark patterns" or "sludge": pre-checked add-on insurance boxes, labyrinthine cancellation menus, and artificial countdown timers engineered to exploit loss aversion for corporate revenue rather than user welfare.

Consequently, contemporary behavioral economists increasingly advocate pairing ethical nudges with two safeguards: rigorous public auditing of choice environments and complementary structural policy. In this mature synthesis, behavioral design serves neither as a magic wand nor as a discarded fad, but as a precision last-mile tool that works best once underlying economic barriers have been addressed.`,
        ),
        questions: [
          {
            id: "tp3-m2u-q1",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-upper",
            questionNumber: 1,
            prompt:
              "Why did governments rapidly adopt behavioral insights units according to paragraph 1?",
            options: [
              { id: "a", text: "Direct subsidies became unconstitutional in most nations." },
              { id: "b", text: "Low-cost framing adjustments improved compliance without triggering the backlash of direct regulations or taxes." },
              { id: "c", text: "Meta-analyses proved nudges eliminate poverty within a decade." },
              { id: "d", text: "Commercial platforms funded all municipal tax forms." },
            ],
            correctAnswer: "b",
            evidenceQuote:
              "Low-cost framing tweaks, reminder text messages, and redesigned tax forms promised measurable compliance gains without provoking the political backlash associated with direct regulation or price subsidies.",
            explanation:
              "Paragraf 1 menjelaskan daya tarik politis nudging: biaya rendah dan hasil terukur tanpa memicu resistensi politik seperti regulasi langsung atau subsidi mahal.",
            skillTested: "Motivation Analysis",
          },
          {
            id: "tp3-m2u-q2",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-upper",
            questionNumber: 2,
            prompt:
              "What unintended political risk do some policy scholars warn about in paragraph 2?",
            options: [
              { id: "a", text: "Over-relying on lightweight nudges may weaken political support for deeper structural reforms." },
              { id: "b", text: "Gig workers prefer complicated pension paperwork." },
              { id: "c", text: "Carbon pricing eliminates administrative friction automatically." },
              { id: "d", text: "Calorie labels increase grocery store prices immediately." },
            ],
            correctAnswer: "a",
            evidenceQuote:
              "celebrating lightweight nudges can inadvertently crowd out political momentum for harder structural reforms, such as minimum-wage updates or direct carbon pricing.",
            explanation:
              "Frasa 'crowd out political momentum' berarti terlalu fokus pada solusi ringan bisa menyisihkan dorongan politik bagi reformasi struktural yang lebih mendasar.",
            skillTested: "Critical Evaluation",
          },
          {
            id: "tp3-m2u-q3",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-upper",
            questionNumber: 3,
            prompt:
              "Which of the following is NOT listed as a commercial 'dark pattern' in paragraph 3?",
            options: [
              { id: "a", text: "Complicated cancellation menus" },
              { id: "b", text: "Transparent public organ donation registries" },
              { id: "c", text: "Artificial countdown timers" },
              { id: "d", text: "Pre-checked add-on insurance boxes" },
            ],
            correctAnswer: "b",
            evidenceQuote:
              'digital platforms routinely deploy manipulative "dark patterns" or "sludge": pre-checked add-on insurance boxes, labyrinthine cancellation menus, and artificial countdown timers',
            explanation:
              "Negative Factual: kotak asuransi tercentang otomatis, menu pembatalan berbelit, dan timer palsu disebut sebagai dark patterns; daftar donor organ publik bukan dark pattern.",
            skillTested: "Negative Factual",
          },
          {
            id: "tp3-m2u-q4",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-upper",
            questionNumber: 4,
            prompt:
              "The word 'labyrinthine' in paragraph 3 is closest in meaning to:",
            options: [
              { id: "a", text: "transparent and one-click" },
              { id: "b", text: "temporarily offline" },
              { id: "c", text: "legally audited" },
              { id: "d", text: "intricately confusing and hard to navigate" },
            ],
            correctAnswer: "d",
            evidenceQuote:
              "labyrinthine cancellation menus, and artificial countdown timers engineered to exploit loss aversion",
            explanation:
              "'Labyrinthine' (seperti labirin) menggambarkan menu pembatalan yang sengaja dibuat berbelit dan sulit dinavigasi.",
            skillTested: "Vocabulary in Context",
          },
          {
            id: "tp3-m2u-q5",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-upper",
            questionNumber: 5,
            prompt:
              "What can be inferred from paragraph 2 about why automatic enrollment fails some gig-economy workers?",
            options: [
              { id: "a", text: "They have no access to digital banking portals." },
              { id: "b", text: "They do not understand how text message reminders work." },
              { id: "c", text: "They are legally excluded from opt-out plans." },
              { id: "d", text: "Behavioral friction is not their primary barrier; insufficient disposable income is." },
            ],
            correctAnswer: "d",
            evidenceQuote:
              "automatic enrollment cannot help gig-economy workers who lack surplus wages to set aside in the first place",
            explanation:
              "Inferensi: pekerja lepas tanpa kelebihan upah tidak tertolong oleh perubahan default karena kendala utamanya adalah pendapatan, bukan friksi administratif.",
            skillTested: "Inference",
          },
          {
            id: "tp3-m2u-q6",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Read an Academic Passage",
            moduleStage: "m2-upper",
            questionNumber: 6,
            prompt:
              "Which statement best reflects the author's overall tone and conclusion in paragraph 4?",
            options: [
              { id: "a", text: "Public auditing eliminates the need for minimum-wage reforms." },
              { id: "b", text: "Dark patterns prove that citizens cannot handle free market choices." },
              { id: "c", text: "Behavioral design works best as a transparent last-mile complement to structural economic policy." },
              { id: "d", text: "Choice architecture is completely obsolete and should be dismantled." },
            ],
            correctAnswer: "c",
            evidenceQuote:
              "behavioral design serves neither as a magic wand nor as a discarded fad, but as a precision last-mile tool that works best once underlying economic barriers have been addressed.",
            explanation:
              "Nada penulis seimbang dan sintetis: nudging bukan tongkat ajaib maupun tren usang, melainkan pelengkap presisi setelah hambatan struktural ditangani.",
            skillTested: "Tone & Global Summary",
          },
        ],
      },
      {
        id: "toefl-p3-writing-build",
        sectionName: "Writing 2026: Build a Sentence",
        timeLimitMinutes: 8,
        instructions:
          "Arrange ALL word tiles in exact grammatical order to build a natural sentence.",
        questions: [
          {
            id: "tp3-bs-q1",
            section: "writing",
            type: "build-sentence",
            itemFormat: "build-sentence",
            questionTypeLabel: "Build a Sentence",
            questionNumber: 1,
            prompt:
              'Context: A student asks the lab coordinator about bonus eligibility. Build the embedded question:',
            wordTiles: ["know", "qualify", "you", "for", "whether", "Do", "bonuses?", "participants"],
            acceptedSentence: "Do you know whether participants qualify for bonuses?",
            correctAnswer: "Do you know whether participants qualify for bonuses?",
            explanation:
              "Embedded yes/no question: 'Do you know whether + S + V' ('whether participants qualify for bonuses?').",
            skillTested: "Embedded Question Syntax",
          },
          {
            id: "tp3-bs-q2",
            section: "writing",
            type: "build-sentence",
            itemFormat: "build-sentence",
            questionTypeLabel: "Build a Sentence",
            questionNumber: 2,
            prompt:
              'Context: Summarizing the effect of automatic retirement enrollment. Build the sentence:',
            wordTiles: ["enrollment", "dramatically", "lifts", "Automatic", "participation", "savings", "rates."],
            acceptedSentence: "Automatic enrollment dramatically lifts savings participation rates.",
            correctAnswer: "Automatic enrollment dramatically lifts savings participation rates.",
            explanation:
              "Urutan baku S + Adverb + Verb + Compound Noun Object ('savings participation rates.').",
            skillTested: "Adverb & Compound Noun Order",
          },
          {
            id: "tp3-bs-q3",
            section: "writing",
            type: "build-sentence",
            itemFormat: "build-sentence",
            questionTypeLabel: "Build a Sentence",
            questionNumber: 3,
            prompt:
              'Context: Explaining how shoppers can resist pricing anchors. Build the sentence:',
            wordTiles: ["buyers", "data", "Independent", "helps", "avoid", "benchmark", "anchors.", "misleading"],
            acceptedSentence: "Independent benchmark data helps buyers avoid misleading anchors.",
            correctAnswer: "Independent benchmark data helps buyers avoid misleading anchors.",
            explanation:
              "Struktur 'help + object + bare infinitive' ('helps buyers avoid misleading anchors.').",
            skillTested: "Causative Help Structure",
          },
          {
            id: "tp3-bs-q4",
            section: "writing",
            type: "build-sentence",
            itemFormat: "build-sentence",
            questionTypeLabel: "Build a Sentence",
            questionNumber: 4,
            prompt:
              'Context: Stating a reservation rule for the Decision Science Lab. Build the sentence:',
            wordTiles: ["ahead.", "reserve", "hours", "Volunteers", "twelve", "must", "slots", "at", "least"],
            acceptedSentence: "Volunteers must reserve slots at least twelve hours ahead.",
            correctAnswer: "Volunteers must reserve slots at least twelve hours ahead.",
            explanation:
              "Modal aktif + adverbial waktu presisi ('at least twelve hours ahead.').",
            skillTested: "Time Expression Order",
          },
          {
            id: "tp3-bs-q5",
            section: "writing",
            type: "build-sentence",
            itemFormat: "build-sentence",
            questionTypeLabel: "Build a Sentence",
            questionNumber: 5,
            prompt:
              'Context: Highlighting the ethical requirement for public nudges. Build the sentence:',
            wordTiles: ["requires", "oversight.", "architecture", "transparent", "Ethical", "choice", "public"],
            acceptedSentence: "Ethical choice architecture requires transparent public oversight.",
            correctAnswer: "Ethical choice architecture requires transparent public oversight.",
            explanation:
              "Urutan adjektiva + nomina akademis: 'Ethical choice architecture' + 'requires' + 'transparent public oversight.'.",
            skillTested: "Academic Noun Phrase Order",
          },
        ],
      },
    ],
  },

  // =========================================================================
  // TOEFL ITP LEVEL 1 PACK 1: STRUCTURE & WRITTEN EXPRESSION + 2 READING PASSAGES (32 SOAL)
  // =========================================================================
  {
    id: "toefl-itp-pack-1",
    type: "toefl-itp",
    title: "TOEFL ITP Level 1 Paket 1: SWE (CARCEP Traps) & Academic Reading",
    subtitle: "Skala 310-677 · 20 Soal Structure & Written Expression + 12 Soal Reading Comprehension",
    difficulty: "Target ITP 500 - 650",
    totalTimeMinutes: 35,
    totalQuestions: 32,
    description:
      "Simulasi TOEFL ITP Level 1 jalur beasiswa domestik, LPDP DN, CPNS, dan wisuda: 20 soal SWE (Part A Structure & Part B Written Expression mencakup jebakan gramatika CARCEP) serta 2 bacaan akademis.",
    sections: [
      {
        id: "itp-p1-swe",
        sectionName: "Section 1: Structure & Written Expression (Part A & Part B)",
        timeLimitMinutes: 15,
        instructions:
          "Questions 1-8 (Structure): choose the best word or phrase to complete each sentence. Questions 9-20 (Written Expression): identify the ONE underlined bracketed segment [A]-[D] that must be changed to make the sentence correct.",
        questions: [
          {
            id: "itp1-swe-q1",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Structure",
            questionNumber: 1,
            prompt:
              "The safety committee strongly recommended that every laboratory assistant ______ the calibration log before Friday afternoon.",
            options: [
              { id: "a", text: "submitted" },
              { id: "b", text: "submits" },
              { id: "c", text: "to submit" },
              { id: "d", text: "submit" },
            ],
            correctAnswer: "d",
            explanation:
              "CARCEP Trap #1 (Mandative Subjunctive): Setelah kata kerja 'recommend/insist/suggest that', klausa bawahan wajib memakai bare infinitive ('submit') tanpa akhiran -s meski subjeknya tunggal ('every laboratory assistant').",
            skillTested: "Subjunctive Mood",
          },
          {
            id: "itp1-swe-q2",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Structure",
            questionNumber: 2,
            prompt:
              "______ the unusual tidal surge earlier, coastal engineers would have reinforced the harbor seawall before monsoon season.",
            options: [
              { id: "a", text: "They had anticipated" },
              { id: "b", text: "Anticipating they had" },
              { id: "c", text: "Had they anticipated" },
              { id: "d", text: "If had they anticipated" },
            ],
            correctAnswer: "c",
            explanation:
              "CARCEP Trap #3 (Inverted Conditional Tipe 3): Tanpa 'if', bentuk kondisional tipe 3 dibalik menjadi 'Had + S + V3' ('Had they anticipated').",
            skillTested: "Inverted Conditionals",
          },
          {
            id: "itp1-swe-q3",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Structure",
            questionNumber: 3,
            prompt:
              "Rarely ______ commercial aviation routes across two continents simultaneously within a single week.",
            options: [
              { id: "a", text: "volcanic ash plumes have disrupted" },
              { id: "b", text: "have volcanic ash plumes disrupted" },
              { id: "c", text: "disrupted volcanic ash plumes have" },
              { id: "d", text: "volcanic ash plumes disrupting" },
            ],
            correctAnswer: "b",
            explanation:
              "CARCEP Trap #4 (Negative Inversion): Adverbia negatif di awal kalimat ('Rarely, Seldom, Never, Hardly') mewajibkan inversi Auxiliary + Subject + Main Verb ('have volcanic ash plumes disrupted').",
            skillTested: "Negative Inversion",
          },
          {
            id: "itp1-swe-q4",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Structure",
            questionNumber: 4,
            prompt:
              "Banda Neira, ______, became a focal point of maritime spice diplomacy throughout the sixteenth century.",
            options: [
              { id: "a", text: "an eastern archipelago famed for nutmeg" },
              { id: "b", text: "was an eastern archipelago famed for nutmeg" },
              { id: "c", text: "it is an eastern archipelago famed for nutmeg" },
              { id: "d", text: "which an eastern archipelago famed for nutmeg" },
            ],
            correctAnswer: "a",
            explanation:
              "CARCEP Trap #6 (Appositive): Frasa apositif di antara dua koma menerangkan subjek tanpa mengulang subjek ('it') maupun finite verb ('was').",
            skillTested: "Appositives",
          },
          {
            id: "itp1-swe-q5",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Structure",
            questionNumber: 5,
            prompt:
              "______ from interlocking volcanic stone blocks without mortar, the ninth-century sanctuary withstood centuries of seismic tremors.",
            options: [
              { id: "a", text: "Constructed" },
              { id: "b", text: "Constructing" },
              { id: "c", text: "It was constructed" },
              { id: "d", text: "To construct" },
            ],
            correctAnswer: "a",
            explanation:
              "CARCEP Trap #7 (Passive Participial Reduction): Subjek 'the ninth-century sanctuary' bermakna pasif ('dibangun'), sehingga memakai past participle V3 ('Constructed').",
            skillTested: "Participial Reduction",
          },
          {
            id: "itp1-swe-q6",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Structure",
            questionNumber: 6,
            prompt:
              "Geophysicists could not immediately determine ______ so abruptly following the minor earthquake.",
            options: [
              { id: "a", text: "why did the subterranean spring cool" },
              { id: "b", text: "why had the subterranean spring cooled" },
              { id: "c", text: "why the subterranean spring had cooled" },
              { id: "d", text: "the subterranean spring why had cooled" },
            ],
            correctAnswer: "c",
            explanation:
              "CARCEP Trap #10 (Noun Clause Statement Order): Klausa nomina sebagai objek 'determine' wajib berurutan QW + S + V ('why the subterranean spring had cooled'), bukan urutan kalimat tanya.",
            skillTested: "Noun Clause Word Order",
          },
          {
            id: "itp1-swe-q7",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Structure",
            questionNumber: 7,
            prompt:
              "The deeper an unmanned sensor descends into a marine trench, ______.",
            options: [
              { id: "a", text: "the greater the hydrostatic pressure becomes" },
              { id: "b", text: "more great becomes the hydrostatic pressure" },
              { id: "c", text: "the hydrostatic pressure becomes more greater" },
              { id: "d", text: "greater the hydrostatic pressure becomes" },
            ],
            correctAnswer: "a",
            explanation:
              "CARCEP Trap #13 (Double Comparatives): Pola simetris wajib 'The + comparative..., the + comparative + S + V' ('the greater the hydrostatic pressure becomes').",
            skillTested: "Double Comparatives",
          },
          {
            id: "itp1-swe-q8",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Structure",
            questionNumber: 8,
            prompt:
              "At the center of the historic terraced basin ______ dating back more than eight hundred years.",
            options: [
              { id: "a", text: "is stood a carved stone weir" },
              { id: "b", text: "stands a carved stone weir" },
              { id: "c", text: "a carved stone weir stands" },
              { id: "d", text: "standing a carved stone weir" },
            ],
            correctAnswer: "b",
            explanation:
              "CARCEP Trap #5 (Locative / Prepositional Inversion): Saat frasa tempat ('At the center of...') mengawali kalimat diikuti verba intransitif, urutan yang lazim adalah Verb + Subject ('stands a carved stone weir').",
            skillTested: "Locative Inversion",
          },
          {
            id: "itp1-swe-q9",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Written Expression",
            questionNumber: 9,
            prompt:
              "Identify the error: [A] The collection of seventeenth-century maritime charts [B] housed in the archive [C] are scheduled [D] for digital restoration next quarter.",
            options: [
              { id: "a", text: "[A] The collection" },
              { id: "b", text: "[B] housed in" },
              { id: "c", text: "[C] are scheduled" },
              { id: "d", text: "[D] for digital restoration" },
            ],
            correctAnswer: "c",
            explanation:
              "CARCEP Trap #8 (Intervening Prepositional Phrase Concordance): Subjek inti adalah 'The collection' (tunggal), bukan 'charts', sehingga [C] 'are scheduled' harus diubah menjadi 'is scheduled'.",
            skillTested: "Subject-Verb Concordance",
          },
          {
            id: "itp1-swe-q10",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Written Expression",
            questionNumber: 10,
            prompt:
              "Identify the error: Before submitting her dissertation, the biologist had the statistical appendix [A] thoroughly [B] review [C] by an [D] independent methodologist.",
            options: [
              { id: "a", text: "[A] thoroughly" },
              { id: "b", text: "[B] review" },
              { id: "c", text: "[C] by an" },
              { id: "d", text: "[D] independent methodologist" },
            ],
            correctAnswer: "b",
            explanation:
              "CARCEP Trap #2 (Passive Causative): Pola 'have + benda (the statistical appendix) + V3' mewajibkan [B] 'review' diubah menjadi 'reviewed'.",
            skillTested: "Causative Verbs",
          },
          {
            id: "itp1-swe-q11",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Written Expression",
            questionNumber: 11,
            prompt:
              "Identify the error: Postgraduate scholarship applicants [A] eagerly look forward [B] to receive [C] official interview invitations from [D] the selection board.",
            options: [
              { id: "a", text: "[A] eagerly look forward" },
              { id: "b", text: "[B] to receive" },
              { id: "c", text: "[C] official interview invitations" },
              { id: "d", text: "[D] the selection board" },
            ],
            correctAnswer: "b",
            explanation:
              "CARCEP Trap #14 (Prepositional Gerund): Kata 'to' pada 'look forward to' adalah preposisi sehingga harus diikuti gerund V-ing: [B] 'to receive' -> 'to receiving'.",
            skillTested: "Prepositional Gerunds",
          },
          {
            id: "itp1-swe-q12",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Written Expression",
            questionNumber: 12,
            prompt:
              "Identify the error: Modern desalination plants aim [A] not only to lower [B] electricity usage [C] but also [D] minimizing salty brine discharge.",
            options: [
              { id: "a", text: "[A] not only to lower" },
              { id: "b", text: "[B] electricity usage" },
              { id: "c", text: "[C] but also" },
              { id: "d", text: "[D] minimizing" },
            ],
            correctAnswer: "d",
            explanation:
              "CARCEP Trap #11 (Correlative Parallelism): Karena setelah 'not only' berupa to-infinitive ('to lower'), maka setelah 'but also' wajib sejajar: [D] 'minimizing' -> 'to minimize'.",
            skillTested: "Parallelism",
          },
          {
            id: "itp1-swe-q13",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Written Expression",
            questionNumber: 13,
            prompt:
              "Identify the error: Recent breakthroughs in photovoltaic cell [A] efficient have [B] enabled rural clinics [C] to refrigerate vaccines [D] reliably.",
            options: [
              { id: "a", text: "[A] efficient" },
              { id: "b", text: "[B] enabled" },
              { id: "c", text: "[C] to refrigerate" },
              { id: "d", text: "[D] reliably" },
            ],
            correctAnswer: "a",
            explanation:
              "CARCEP Trap #12 (Word-Form Derivatives): Setelah frasa benda 'photovoltaic cell' dibutuhkan kata benda (Noun), bukan kata sifat: [A] 'efficient' -> 'efficiency'.",
            skillTested: "Word-Form Derivatives",
          },
          {
            id: "itp1-swe-q14",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Written Expression",
            questionNumber: 14,
            prompt:
              "Identify the error: [A] Despite the geothermal turbine [B] required frequent descaling, [C] it supplied steady power [D] throughout the dry season.",
            options: [
              { id: "a", text: "[A] Despite" },
              { id: "b", text: "[B] required" },
              { id: "c", text: "[C] supplied" },
              { id: "d", text: "[D] throughout" },
            ],
            correctAnswer: "a",
            explanation:
              "CARCEP Trap #15 (Preposition vs Conjunction): 'Despite' adalah preposisi yang hanya diikuti frasa nomina, bukan klausa lengkap S+V ('the geothermal turbine required...'). Ubah [A] 'Despite' menjadi 'Although' atau 'Even though'.",
            skillTested: "Conjunction vs Preposition",
          },
          {
            id: "itp1-swe-q15",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Written Expression",
            questionNumber: 15,
            prompt:
              "Identify the error: [A] The number of Indonesian fellows [B] studying marine genomics abroad [C] have doubled [D] since 2021.",
            options: [
              { id: "a", text: "[A] The number of" },
              { id: "b", text: "[B] studying" },
              { id: "c", text: "[C] have doubled" },
              { id: "d", text: "[D] since 2021" },
            ],
            correctAnswer: "c",
            explanation:
              "CARCEP Trap #9 (Quantifier Concordance): 'The number of + plural noun' selalu memakai verb tunggal (berbeda dari 'A number of' yang jamak). Ubah [C] 'have doubled' menjadi 'has doubled'.",
            skillTested: "Quantifier Concordance",
          },
          {
            id: "itp1-swe-q16",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Written Expression",
            questionNumber: 16,
            prompt:
              "Identify the error: Field technicians must [A] inspect [B] a large number of [C] sensitive seismic equipment [D] before launching the monitoring buoy.",
            options: [
              { id: "a", text: "[A] inspect" },
              { id: "b", text: "[B] a large number of" },
              { id: "c", text: "[C] sensitive seismic equipment" },
              { id: "d", text: "[D] before launching" },
            ],
            correctAnswer: "b",
            explanation:
              "CARCEP Trap #16 (Uncountable Determiner): 'Equipment' adalah uncountable noun, sehingga tidak boleh dipasangkan dengan 'a large number of'. Ubah [B] menjadi 'a large amount of'.",
            skillTested: "Countable vs Uncountable",
          },
          {
            id: "itp1-swe-q17",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Written Expression",
            questionNumber: 17,
            prompt:
              "Identify the error: The cartographer, [A] that published [B] the earliest nautical chart [C] of the strait, relied heavily on [D] Arab navigational logs.",
            options: [
              { id: "a", text: "[A] that" },
              { id: "b", text: "[B] the earliest" },
              { id: "c", text: "[C] of the strait" },
              { id: "d", text: "[D] Arab navigational logs" },
            ],
            correctAnswer: "a",
            explanation:
              "CARCEP Trap #17 (Non-Restrictive Relative Clause): Setelah tanda koma pada klausa relatif non-restriktif untuk orang, 'that' dilarang; ubah [A] 'that' menjadi 'who'.",
            skillTested: "Adjective Clauses",
          },
          {
            id: "itp1-swe-q18",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Written Expression",
            questionNumber: 18,
            prompt:
              "Identify the error: [A] The thermal conductivity [B] of porous volcanic basalt is [C] noticeably lower [D] than solid granite.",
            options: [
              { id: "a", text: "[A] The thermal conductivity" },
              { id: "b", text: "[B] of porous volcanic basalt" },
              { id: "c", text: "[C] noticeably lower" },
              { id: "d", text: "[D] than solid granite" },
            ],
            correctAnswer: "d",
            explanation:
              "CARCEP Trap #18 (Illogical Comparison): Perbandingan harus setara (konduktivitas vs konduktivitas, bukan konduktivitas vs batu granit). Ubah [D] 'than solid granite' menjadi 'than that of solid granite'.",
            skillTested: "Comparison Symmetry",
          },
          {
            id: "itp1-swe-q19",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Written Expression",
            questionNumber: 19,
            prompt:
              "Identify the error: Warm humid air masses [A] steadily [B] raise [C] above the equatorial ocean [D] during peak monsoon months.",
            options: [
              { id: "a", text: "[A] steadily" },
              { id: "b", text: "[B] raise" },
              { id: "c", text: "[C] above" },
              { id: "d", text: "[D] during peak" },
            ],
            correctAnswer: "b",
            explanation:
              "CARCEP Trap #19 (Confusing Paired Verbs - rise vs raise): 'Raise' bersifat transitif (butuh objek), sedangkan tanpa objek untuk arti 'naik' wajib memakai intransitif [B] 'rise'.",
            skillTested: "Confusing Word Pairs",
          },
          {
            id: "itp1-swe-q20",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Written Expression",
            questionNumber: 20,
            prompt:
              "Identify the error: The mineral samples [A] collecting along [B] the volcanic ridge [C] contained unusually high [D] concentrations of sulfur.",
            options: [
              { id: "a", text: "[A] collecting" },
              { id: "b", text: "[B] along" },
              { id: "c", text: "[C] contained" },
              { id: "d", text: "[D] concentrations" },
            ],
            correctAnswer: "a",
            explanation:
              "CARCEP Trap #7 (Reduced Relative Clause Passive): Sampel mineral 'dikumpulkan' (pasif), bukan mengumpulkan sendiri. Ubah [A] 'collecting' menjadi 'collected'.",
            skillTested: "Participial Reduction",
          },
        ],
      },
      {
        id: "itp-p1-read1",
        sectionName: "Section 2: Reading Comprehension - Passage 1 (Spice Routes)",
        timeLimitMinutes: 10,
        instructions:
          "Read the passage carefully and answer Questions 21 to 26.",
        passage: makePassage(
          "Indonesian Maritime Spice Routes and Monsoon Navigation",
          `Long before European caravels rounded the Cape of Good Hope, the waters of the Indonesian archipelago formed the bustling hinge of an intercontinental spice network linking China, India, Arabia, and East Africa. At the heart of this trade lay two botanical rarities native exclusively to the eastern Maluku islands: cloves, cultivated on volcanic slopes such as Ternate and Tidore, and nutmeg, grown in the tiny Banda archipelago. Because both aromatics commanded extraordinary prices across Eurasia for culinary preservation and medieval pharmacology, control over their maritime transit shaped coastal kingdoms for over a millennium.

Navigation across this sprawling sea lattice depended not on brute rowing power, but on intimate mastery of reversing monsoon winds. Between May and September, steady southeasterly winds carried outrigger vessels and plank-built trading ships westward from Maluku toward entrepot ports along Java, Sumatra, and the Strait of Malacca. Between November and March, the wind pattern reversed cleanly to the northwest, propelling merchants loaded with textiles, porcelain, and iron tools back toward the eastern islands. Because vessels had to wait months for the seasonal wind shift, major relay harbors evolved into cosmopolitan trading towns where Malay emerged as the shared diplomatic and commercial lingua franca.

Indigenous shipbuilders engineered specialized craft suited to reef-studded archipelagic waters. Traditional Nusantara vessels were assembled edge-to-edge with wooden dowels rather than iron nails, creating flexible hulls capable of absorbing heavy ocean swells without splitting. Guided by wave refraction patterns, star bearings, and seabird flight lines, archipelagic mariners completed long-distance crossings with remarkable reliability centuries before magnetic compasses became universal.

When Portuguese and later Dutch trading companies entered Maluku in the sixteenth and seventeenth centuries, they initially plugged into these preexisting monsoon corridors rather than inventing new sea lanes. Yet their subsequent efforts to enforce rigid trade monopolies through fortified trading posts disrupted centuries of open regional exchange, illustrating how geography and botanical scarcity repeatedly drew distant empires into Southeast Asian seas.`,
        ),
        questions: [
          {
            id: "itp1-r1-q1",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Reading Comprehension",
            questionNumber: 21,
            prompt:
              "What is the primary topic of the passage?",
            options: [
              { id: "a", text: "How monsoon wind systems, indigenous shipbuilding, and eastern Maluku spices anchored ancient maritime trade" },
              { id: "b", text: "Why cloves and nutmeg failed to grow on volcanic slopes" },
              { id: "c", text: "The decline of Malay as a spoken language in Sumatra" },
              { id: "d", text: "How iron nails transformed nineteenth-century European warships" },
            ],
            correctAnswer: "a",
            evidenceQuote:
              "the waters of the Indonesian archipelago formed the bustling hinge of an intercontinental spice network linking China, India, Arabia, and East Africa.",
            explanation:
              "Ide utama teks merangkai posisi kepulauan Indonesia dalam jaringan rempah global, sistem angin muson, teknologi perahu Nusantara, dan masuknya monopoli Eropa.",
            skillTested: "Main Idea",
          },
          {
            id: "itp1-r1-q2",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Reading Comprehension",
            questionNumber: 22,
            prompt:
              "According to paragraph 2, when did steady southeasterly winds carry ships westward from Maluku toward Malacca?",
            options: [
              { id: "a", text: "Between November and March" },
              { id: "b", text: "Only once every ten years" },
              { id: "c", text: "Exclusively during April" },
              { id: "d", text: "Between May and September" },
            ],
            correctAnswer: "d",
            evidenceQuote:
              "Between May and September, steady southeasterly winds carried outrigger vessels and plank-built trading ships westward from Maluku toward entrepot ports along Java, Sumatra, and the Strait of Malacca.",
            explanation:
              "Paragraf 2 menyebutkan angin tenggara stabil bertiup ke barat antara bulan Mei hingga September.",
            skillTested: "Factual Detail",
          },
          {
            id: "itp1-r1-q3",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Reading Comprehension",
            questionNumber: 23,
            prompt:
              "Why did relay ports along the Strait of Malacca develop into cosmopolitan towns according to paragraph 2?",
            options: [
              { id: "a", text: "Merchants waited months between voyages for the seasonal monsoon winds to reverse." },
              { id: "b", text: "Iron nails could only be forged in Java." },
              { id: "c", text: "Nutmeg trees grew exclusively along the Malacca shoreline." },
              { id: "d", text: "Portuguese governors required traders to reside there permanently." },
            ],
            correctAnswer: "a",
            evidenceQuote:
              "Because vessels had to wait months for the seasonal wind shift, major relay harbors evolved into cosmopolitan trading towns where Malay emerged as the shared diplomatic and commercial lingua franca.",
            explanation:
              "Waktu tunggu berbulan-bulan menanti pergantian arah angin muson menjadikan pelabuhan transit pusat pertemuan kosmopolitan.",
            skillTested: "Cause and Effect",
          },
          {
            id: "itp1-r1-q4",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Reading Comprehension",
            questionNumber: 24,
            prompt:
              "What structural benefit did wooden dowels give traditional Nusantara ships in paragraph 3?",
            options: [
              { id: "a", text: "They guided ships automatically toward seabird colonies." },
              { id: "b", text: "They made hulls rigid enough to crush coral reefs." },
              { id: "c", text: "They created flexible hulls able to absorb heavy ocean swells without splitting." },
              { id: "d", text: "They eliminated the need for wooden sails." },
            ],
            correctAnswer: "c",
            evidenceQuote:
              "Traditional Nusantara vessels were assembled edge-to-edge with wooden dowels rather than iron nails, creating flexible hulls capable of absorbing heavy ocean swells without splitting.",
            explanation:
              "Paragraf 3 menjelaskan teknik pasak kayu menciptakan lambung lentur yang meredam gelombang laut berat tanpa pecah.",
            skillTested: "Engineering Detail",
          },
          {
            id: "itp1-r1-q5",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Reading Comprehension",
            questionNumber: 25,
            prompt:
              "The word 'entrepot' in paragraph 2 is closest in meaning to:",
            options: [
              { id: "a", text: "a major transshipment and trading port" },
              { id: "b", text: "an ancient wooden dowel" },
              { id: "c", text: "a deep volcanic crater" },
              { id: "d", text: "a seasonal rainstorm" },
            ],
            correctAnswer: "a",
            evidenceQuote:
              "toward entrepot ports along Java, Sumatra, and the Strait of Malacca.",
            explanation:
              "'Entrepot' merujuk pada pelabuhan dagang transit tempat barang dari berbagai wilayah dikumpulkan dan dikirim kembali.",
            skillTested: "Vocabulary in Context",
          },
          {
            id: "itp1-r1-q6",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Reading Comprehension",
            questionNumber: 26,
            prompt:
              "In paragraph 4, the pronoun 'their' in 'their subsequent efforts to enforce rigid trade monopolies' refers to:",
            options: [
              { id: "a", text: "Arab star navigators" },
              { id: "b", text: "ancient volcanic slopes" },
              { id: "c", text: "indigenous Nusantara shipbuilders" },
              { id: "d", text: "Portuguese and Dutch trading companies" },
            ],
            correctAnswer: "d",
            evidenceQuote:
              "When Portuguese and later Dutch trading companies entered Maluku in the sixteenth and seventeenth centuries, they initially plugged into these preexisting monsoon corridors rather than inventing new sea lanes. Yet their subsequent efforts to enforce rigid trade monopolies",
            explanation:
              "Pronoun Reference: 'their' mengacu pada subjek kalimat sebelumnya, yaitu 'Portuguese and later Dutch trading companies'.",
            skillTested: "Pronoun Reference",
          },
        ],
      },
      {
        id: "itp-p1-read2",
        sectionName: "Section 3: Reading Comprehension - Passage 2 (Sunda Arc Volcanism)",
        timeLimitMinutes: 10,
        instructions:
          "Read the passage carefully and answer Questions 27 to 32.",
        passage: makePassage(
          "Geothermal Volcanism and Mineral Soils of the Sunda Arc",
          `Stretching more than three thousand kilometers from northern Sumatra across Java to the Lesser Sunda Islands, the Sunda Arc represents one of Earth's most active tectonic subduction zones. Here, the dense Indo-Australian oceanic plate plunges steadily beneath the Eurasian continental margin at roughly six centimeters per year. As hydrated ocean crust descends into the hotter mantle, released water lowers the melting point of overlying rock, generating buoyant magma chambers that feed over a hundred active volcanoes along the island chain.

Although explosive eruptions pose undeniable hazards to nearby settlements, volcanism also explains why Java sustains some of the highest rural population densities on Earth. Unlike ancient weathered tropical rainforest soils elsewhere in the equatorial belt, which tend to lose nutrients rapidly under relentless rainfall, Javanese highlands receive periodic dustings of basaltic and andesitic volcanic ash. As this glassy ash weathers chemically in warm humid air, it forms fertile soils known as andosols, rich in phosphorus, potassium, and porous clay minerals that retain both moisture and plant nutrients.

Beneath the same volcanic chain lies an enormous renewable energy reserve. Rainwater percolating down through fractured volcanic bedrock encounters superheated intrusive rock kilometers underground, forming pressurized hydrothermal reservoirs exceeding two hundred and fifty degrees Celsius. By drilling production wells into these natural steam pockets, geothermal power stations generate baseload electricity day and night regardless of cloud cover or wind speed, then reinject cooled condensate back underground to sustain reservoir pressure.

Geologists nonetheless highlight delicate engineering trade-offs in developing volcanic energy fields. Geothermal fluids along active subduction zones frequently carry dissolved silica and corrosive hydrogen sulfide, demanding specialized alloy piping and careful environmental monitoring around protected highland forests. Managed responsibly, however, the tectonic forces shaping the Sunda Arc simultaneously fertilize its valleys and illuminate its modern cities.`,
        ),
        questions: [
          {
            id: "itp1-r2-q1",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Reading Comprehension",
            questionNumber: 27,
            prompt:
              "According to paragraph 1, what triggers magma formation beneath the Sunda Arc?",
            options: [
              { id: "a", text: "Geothermal power plants drilling into shallow lakes" },
              { id: "b", text: "Rainwater freezing inside highland caves" },
              { id: "c", text: "Water released from the subducting oceanic plate lowering the melting point of overlying mantle rock" },
              { id: "d", text: "Wind erosion stripping away basaltic topsoil" },
            ],
            correctAnswer: "c",
            evidenceQuote:
              "As hydrated ocean crust descends into the hotter mantle, released water lowers the melting point of overlying rock, generating buoyant magma chambers",
            explanation:
              "Paragraf 1 menjelaskan air dari kerak samudra yang menunjam menurunkan titik leleh batuan mantel di atasnya sehingga membentuk magma.",
            skillTested: "Geological Process",
          },
          {
            id: "itp1-r2-q2",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Reading Comprehension",
            questionNumber: 28,
            prompt:
              "Why are Javanese volcanic soils more fertile than many other equatorial rainforest soils in paragraph 2?",
            options: [
              { id: "a", text: "Java receives zero annual rainfall." },
              { id: "b", text: "Farmers import synthetic clay from the Indo-Australian plate." },
              { id: "c", text: "Volcanic heat eliminates all soil clay minerals." },
              { id: "d", text: "Periodic basaltic and andesitic ash weathers into nutrient-rich, moisture-retaining andosols." },
            ],
            correctAnswer: "d",
            evidenceQuote:
              "Javanese highlands receive periodic dustings of basaltic and andesitic volcanic ash. As this glassy ash weathers chemically in warm humid air, it forms fertile soils known as andosols, rich in phosphorus, potassium, and porous clay minerals",
            explanation:
              "Abu vulkanik berkala melapuk menjadi tanah andosol subur yang kaya fosfor, kalium, dan mineral lempung berpori penahan air.",
            skillTested: "Comparison Detail",
          },
          {
            id: "itp1-r2-q3",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Reading Comprehension",
            questionNumber: 29,
            prompt:
              "What key advantage of geothermal electricity over solar or wind power is stated in paragraph 3?",
            options: [
              { id: "a", text: "It operates only during tropical rainstorms." },
              { id: "b", text: "It requires zero underground drilling." },
              { id: "c", text: "It produces pure drinking water instead of steam." },
              { id: "d", text: "It produces steady baseload electricity day and night regardless of weather." },
            ],
            correctAnswer: "d",
            evidenceQuote:
              "geothermal power stations generate baseload electricity day and night regardless of cloud cover or wind speed",
            explanation:
              "Paragraf 3 menyoroti keunggulan pembangkit panas bumi sebagai listrik beban dasar (baseload) 24 jam tanpa bergantung awan atau angin.",
            skillTested: "Factual Information",
          },
          {
            id: "itp1-r2-q4",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Reading Comprehension",
            questionNumber: 30,
            prompt:
              "The word 'percolating' in paragraph 3 is closest in meaning to:",
            options: [
              { id: "a", text: "erupting violently from volcanoes" },
              { id: "b", text: "freezing instantaneously into sheets" },
              { id: "c", text: "filtering slowly downward through porous rock" },
              { id: "d", text: "evaporating upward into clouds" },
            ],
            correctAnswer: "c",
            evidenceQuote:
              "Rainwater percolating down through fractured volcanic bedrock encounters superheated intrusive rock",
            explanation:
              "'Percolating down' berarti meresap/menyaring perlahan ke bawah melalui celah batuan berpori.",
            skillTested: "Vocabulary in Context",
          },
          {
            id: "itp1-r2-q5",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Reading Comprehension",
            questionNumber: 31,
            prompt:
              "Why do geothermal stations reinject cooled condensate back into the ground according to paragraph 3?",
            options: [
              { id: "a", text: "To slow down the Indo-Australian tectonic plate" },
              { id: "b", text: "To trigger new volcanic ash deposits" },
              { id: "c", text: "To dissolve corrosive hydrogen sulfide into river water" },
              { id: "d", text: "To maintain underground reservoir pressure" },
            ],
            correctAnswer: "d",
            evidenceQuote:
              "then reinject cooled condensate back underground to sustain reservoir pressure.",
            explanation:
              "Injeksi ulang kondensat dingin bertujuan menjaga tekanan reservoir hidrotermal bawah tanah agar berkelanjutan.",
            skillTested: "Purpose Detail",
          },
          {
            id: "itp1-r2-q6",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Reading Comprehension",
            questionNumber: 32,
            prompt:
              "Which technical challenge in geothermal development is mentioned in paragraph 4?",
            options: [
              { id: "a", text: "Dissolved silica and corrosive hydrogen sulfide requiring specialized alloy piping" },
              { id: "b", text: "Insufficient underground temperature beneath Java" },
              { id: "c", text: "Inability to drill deeper than twenty meters" },
              { id: "d", text: "Complete absence of rainfall along the Sunda Arc" },
            ],
            correctAnswer: "a",
            evidenceQuote:
              "Geothermal fluids along active subduction zones frequently carry dissolved silica and corrosive hydrogen sulfide, demanding specialized alloy piping",
            explanation:
              "Paragraf 4 menyebut kandungan silika terlarut dan hidrogen sulfida korosif yang menuntut pipa paduan logam khusus.",
            skillTested: "Problem Identification",
          },
        ],
      },
    ],
  },

  // =========================================================================
  // TOEFL ITP LEVEL 1 PACK 2: STRUCTURE & WRITTEN EXPRESSION + 2 READING PASSAGES (32 SOAL)
  // =========================================================================
  {
    id: "toefl-itp-pack-2",
    type: "toefl-itp",
    title: "TOEFL ITP Level 1 Paket 2: SWE Mastery & Ecological Reading",
    subtitle: "Skala 310-677 · 20 Soal Structure & Written Expression + 12 Soal Reading Comprehension",
    difficulty: "Target ITP 530 - 677",
    totalTimeMinutes: 35,
    totalQuestions: 32,
    description:
      "Simulasi TOEFL ITP Level 1 lanjutan untuk target LPDP S2/S3 dan beasiswa kompetitif: 20 soal SWE (19 pola CARCEP lengkap) dan 2 teks akademis tentang tata kelola Subak dan ekosistem mangrove.",
    sections: [
      {
        id: "itp-p2-swe",
        sectionName: "Section 1: Structure & Written Expression (Part A & Part B)",
        timeLimitMinutes: 15,
        instructions:
          "Questions 1-8 (Structure): select the best completion. Questions 9-20 (Written Expression): select the ONE underlined segment [A]-[D] that contains a grammatical error.",
        questions: [
          {
            id: "itp2-swe-q1",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Structure",
            questionNumber: 1,
            prompt:
              "Conservation guidelines insist that fragile nitrate film reels ______ in humidity-controlled cold vaults.",
            options: [
              { id: "a", text: "being stored" },
              { id: "b", text: "be stored" },
              { id: "c", text: "are stored" },
              { id: "d", text: "were stored" },
            ],
            correctAnswer: "b",
            explanation:
              "CARCEP Trap #1 (Passive Subjunctive): Setelah 'insist that', bentuk subjunctive pasif wajib memakai 'be + V3' ('be stored').",
            skillTested: "Passive Subjunctive",
          },
          {
            id: "itp2-swe-q2",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Structure",
            questionNumber: 2,
            prompt:
              "Before submitting the dam proposal, the chief hydrologist had the junior engineers ______ the seasonal flood projections.",
            options: [
              { id: "a", text: "recalculating" },
              { id: "b", text: "to recalculate" },
              { id: "c", text: "recalculated" },
              { id: "d", text: "recalculate" },
            ],
            correctAnswer: "d",
            explanation:
              "CARCEP Trap #2 (Active Causative): Pola aktif 'have + orang (the junior engineers) + V1 bare infinitive' ('recalculate'), berbeda dari 'get + orang + to V1'.",
            skillTested: "Active Causative",
          },
          {
            id: "itp2-swe-q3",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Structure",
            questionNumber: 3,
            prompt:
              "______ coastal mangrove belts along low-lying deltas, storm-surge erosion would drop substantially.",
            options: [
              { id: "a", text: "Municipalities were to restore" },
              { id: "b", text: "Were municipalities to restore" },
              { id: "c", text: "If were municipalities to restore" },
              { id: "d", text: "Restoring were municipalities" },
            ],
            correctAnswer: "b",
            explanation:
              "CARCEP Trap #3 (Inverted Conditional Tipe 2): Tanpa 'if', bentuk inversi kondisional tipe 2 adalah 'Were + Subject + to V1' ('Were municipalities to restore').",
            skillTested: "Inverted Conditionals",
          },
          {
            id: "itp2-swe-q4",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Structure",
            questionNumber: 4,
            prompt:
              "Not only ______ monsoon runoff across terraced valleys, but they also synchronize fallow periods to suppress crop pests.",
            options: [
              { id: "a", text: "do traditional irrigation guilds distribute" },
              { id: "b", text: "traditional irrigation guilds distribute" },
              { id: "c", text: "traditional irrigation guilds do distribute" },
              { id: "d", text: "distributing traditional irrigation guilds" },
            ],
            correctAnswer: "a",
            explanation:
              "CARCEP Trap #4 (Negative Inversion): 'Not only' di awal kalimat mewajibkan inversi Auxiliary + Subject + Verb ('do traditional irrigation guilds distribute').",
            skillTested: "Negative Inversion",
          },
          {
            id: "itp2-swe-q5",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Structure",
            questionNumber: 5,
            prompt:
              "Beneath the submerged limestone karst shelf ______ fed steadily by upland mountain rainfall.",
            options: [
              { id: "a", text: "lies extensive freshwater aquifers" },
              { id: "b", text: "laying extensive freshwater aquifers" },
              { id: "c", text: "extensive freshwater aquifers lie" },
              { id: "d", text: "lie extensive freshwater aquifers" },
            ],
            correctAnswer: "d",
            explanation:
              "CARCEP Trap #5 (Locative Inversion + Concordance): Subjek setelah verba adalah jamak ('extensive freshwater aquifers'), sehingga verba inversinya wajib jamak 'lie', bukan 'lies'.",
            skillTested: "Locative Inversion",
          },
          {
            id: "itp2-swe-q6",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Structure",
            questionNumber: 6,
            prompt:
              "______ solely through gravity-fed bamboo and stone channels, the terraced fields required no mechanical pumps.",
            options: [
              { id: "a", text: "Operate" },
              { id: "b", text: "Operating" },
              { id: "c", text: "Was operating" },
              { id: "d", text: "Operated it" },
            ],
            correctAnswer: "b",
            explanation:
              "CARCEP Trap #7 (Active Participial Reduction): Klausa reduksi aktif 'Operating solely through...' menerangkan subjek 'the terraced fields' yang berfungsi secara mandiri.",
            skillTested: "Active Participle Clause",
          },
          {
            id: "itp2-swe-q7",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Structure",
            questionNumber: 7,
            prompt:
              "______ from inland rainforest trees is their specialized membrane capacity to exclude dissolved sea salt.",
            options: [
              { id: "a", text: "What distinguishes coastal mangroves" },
              { id: "b", text: "Distinguishing coastal mangroves" },
              { id: "c", text: "Which distinguishes coastal mangroves" },
              { id: "d", text: "That distinguishes coastal mangroves" },
            ],
            correctAnswer: "a",
            explanation:
              "CARCEP Trap #10 (Nominal 'What' Clause as Subject): 'What distinguishes...' ('Hal yang membedakan...') bertindak sebagai subjek tunggal yang dipasangkan dengan verb 'is'.",
            skillTested: "Noun Clause Subject",
          },
          {
            id: "itp2-swe-q8",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Structure",
            questionNumber: 8,
            prompt:
              "The more transparent a peer-review archive becomes, ______.",
            options: [
              { id: "a", text: "more credible the published results appear" },
              { id: "b", text: "the more credible the published results appear" },
              { id: "c", text: "the published results appear more credibly" },
              { id: "d", text: "the most credible the published results appear" },
            ],
            correctAnswer: "b",
            explanation:
              "CARCEP Trap #13 (Double Comparatives): Kedua klausa wajib memakai 'the + comparative' ('the more credible the published results appear').",
            skillTested: "Double Comparatives",
          },
          {
            id: "itp2-swe-q9",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Written Expression",
            questionNumber: 9,
            prompt:
              "Identify the error: Mount Tambora, [A] an active stratovolcano [B] on Sumbawa Island, [C] it produced [D] the largest recorded eruption of 1815.",
            options: [
              { id: "a", text: "[A] an active stratovolcano" },
              { id: "b", text: "[B] on Sumbawa Island" },
              { id: "c", text: "[C] it produced" },
              { id: "d", text: "[D] the largest recorded" },
            ],
            correctAnswer: "c",
            explanation:
              "CARCEP Trap #6 (Double Subject after Appositive): Setelah subjek 'Mount Tambora' + apositifnya, kata ganti 'it' pada [C] mubazir (double subject). Hapus 'it' menjadi 'produced'.",
            skillTested: "Appositive Redundancy",
          },
          {
            id: "itp2-swe-q10",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Written Expression",
            questionNumber: 10,
            prompt:
              "Identify the error: The lead oceanographer, [A] along with [B] three postdoctoral fellows, [C] are boarding [D] the survey vessel at dawn.",
            options: [
              { id: "a", text: "[A] along with" },
              { id: "b", text: "[B] three postdoctoral fellows" },
              { id: "c", text: "[C] are boarding" },
              { id: "d", text: "[D] at dawn" },
            ],
            correctAnswer: "c",
            explanation:
              "CARCEP Trap #8 (Parenthetical 'along with' Concordance): Frasa 'along with / as well as / accompanied by' tidak menjadikan subjek jamak. Subjek inti 'The lead oceanographer' tunggal -> [C] 'is boarding'.",
            skillTested: "Subject-Verb Concordance",
          },
          {
            id: "itp2-swe-q11",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Written Expression",
            questionNumber: 11,
            prompt:
              "Identify the error: Highland rice farmers [A] have long been [B] accustomed to [C] coordinate [D] seasonal irrigation schedules collectively.",
            options: [
              { id: "a", text: "[A] have long been" },
              { id: "b", text: "[B] accustomed to" },
              { id: "c", text: "[C] coordinate" },
              { id: "d", text: "[D] collectively" },
            ],
            correctAnswer: "c",
            explanation:
              "CARCEP Trap #14 (Prepositional Gerund): Setelah 'be accustomed to' / 'be used to', kata 'to' adalah preposisi sehingga wajib diikuti V-ing: [C] 'coordinate' -> 'coordinating'.",
            skillTested: "Prepositional Gerunds",
          },
          {
            id: "itp2-swe-q12",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Written Expression",
            questionNumber: 12,
            prompt:
              "Identify the error: Persuasive scholarship proposals demand [A] sharp research questions, [B] realistic field budgets, and [C] to cite [D] current academic literature.",
            options: [
              { id: "a", text: "[A] sharp research questions" },
              { id: "b", text: "[B] realistic field budgets" },
              { id: "c", text: "[C] to cite" },
              { id: "d", text: "[D] current academic literature" },
            ],
            correctAnswer: "c",
            explanation:
              "CARCEP Trap #11 (Series Parallelism): Unsur 1 & 2 berupa frasa benda ('sharp research questions', 'realistic field budgets'), sehingga [C] 'to cite' merusak kesejajaran (seharusnya noun phrase seperti 'thorough citations of').",
            skillTested: "Parallel Structure",
          },
          {
            id: "itp2-swe-q13",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Written Expression",
            questionNumber: 13,
            prompt:
              "Identify the error: The central bank published an [A] economical outlook [B] projecting steady [C] manufacturing output [D] through the fourth quarter.",
            options: [
              { id: "a", text: "[A] economical" },
              { id: "b", text: "[B] projecting" },
              { id: "c", text: "[C] manufacturing output" },
              { id: "d", text: "[D] through" },
            ],
            correctAnswer: "a",
            explanation:
              "CARCEP Trap #12 (Derivative Nuance - economic vs economical): 'Economical' berarti hemat biaya, sedangkan 'berkaitan dengan perekonomian' wajib memakai [A] 'economic'.",
            skillTested: "Word-Form Derivatives",
          },
          {
            id: "itp2-swe-q14",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Written Expression",
            questionNumber: 14,
            prompt:
              "Identify the error: [A] Because of [B] the coastal shipping channel [C] had silted up rapidly, [D] cargo barges shifted to deeper ports.",
            options: [
              { id: "a", text: "[A] Because of" },
              { id: "b", text: "[B] the coastal shipping channel" },
              { id: "c", text: "[C] had silted up" },
              { id: "d", text: "[D] shifted" },
            ],
            correctAnswer: "a",
            explanation:
              "CARCEP Trap #15 (Preposition vs Conjunction): Diikuti klausa penuh S+V ('the coastal shipping channel had silted up'), sehingga [A] 'Because of' salah dan wajib diganti 'Because'.",
            skillTested: "Conjunction vs Preposition",
          },
          {
            id: "itp2-swe-q15",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Written Expression",
            questionNumber: 15,
            prompt:
              "Identify the error: [A] Each of the [B] thirty coral monitoring buoys [C] transmit [D] hourly water-temperature logs via satellite.",
            options: [
              { id: "a", text: "[A] Each of the" },
              { id: "b", text: "[B] thirty coral monitoring buoys" },
              { id: "c", text: "[C] transmit" },
              { id: "d", text: "[D] via satellite" },
            ],
            correctAnswer: "c",
            explanation:
              "CARCEP Trap #9 (Distributive Quantifier): 'Each of + plural noun' selalu mensyaratkan verb tunggal, sehingga [C] 'transmit' harus diubah menjadi 'transmits'.",
            skillTested: "Quantifier Concordance",
          },
          {
            id: "itp2-swe-q16",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Written Expression",
            questionNumber: 16,
            prompt:
              "Identify the error: Modern optical tide sensors [A] require far [B] fewer maintenance [C] than older mechanical [D] pressure gauges.",
            options: [
              { id: "a", text: "[A] require" },
              { id: "b", text: "[B] fewer" },
              { id: "c", text: "[C] than older mechanical" },
              { id: "d", text: "[D] pressure gauges" },
            ],
            correctAnswer: "b",
            explanation:
              "CARCEP Trap #16 (fewer vs less): 'Maintenance' tidak dapat dihitung (uncountable), sehingga wajib memakai [B] 'less', bukan 'fewer'.",
            skillTested: "Countable vs Uncountable",
          },
          {
            id: "itp2-swe-q17",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Written Expression",
            questionNumber: 17,
            prompt:
              "Identify the error: The hydrologist [A] whom [B] watershed model guided [C] the regional canal upgrade [D] received an international award.",
            options: [
              { id: "a", text: "[A] whom" },
              { id: "b", text: "[B] watershed model" },
              { id: "c", text: "[C] the regional canal upgrade" },
              { id: "d", text: "[D] received" },
            ],
            correctAnswer: "a",
            explanation:
              "CARCEP Trap #17 (Possessive Relative Pronoun): 'Watershed model' milik sang ahli hidrologi, sehingga membutuhkan kata ganti posesif [A] 'whose', bukan 'whom'.",
            skillTested: "Adjective Clauses",
          },
          {
            id: "itp2-swe-q18",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Written Expression",
            questionNumber: 18,
            prompt:
              "Identify the error: Carbon-fiber wind turbine blades [A] are substantially [B] more lighter [C] than conventional [D] fiberglass equivalents.",
            options: [
              { id: "a", text: "[A] are substantially" },
              { id: "b", text: "[B] more lighter" },
              { id: "c", text: "[C] than conventional" },
              { id: "d", text: "[D] equivalents" },
            ],
            correctAnswer: "b",
            explanation:
              "CARCEP Trap #18 (Redundant Comparative): Kata sifat satu suku kata 'lighter' sudah berbentuk komparatif; [B] 'more lighter' adalah double comparative yang salah -> cukup 'lighter'.",
            skillTested: "Comparative Precision",
          },
          {
            id: "itp2-swe-q19",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Written Expression",
            questionNumber: 19,
            prompt:
              "Identify the error: The coastal excavation uncovered [A] so remarkable artifacts [B] that the museum [C] expanded its permanent [D] maritime wing.",
            options: [
              { id: "a", text: "[A] so remarkable artifacts" },
              { id: "b", text: "[B] that the museum" },
              { id: "c", text: "[C] expanded" },
              { id: "d", text: "[D] maritime wing" },
            ],
            correctAnswer: "a",
            explanation:
              "CARCEP Trap #19 (so...that vs such...that): Diikuti Adjective + Noun ('remarkable artifacts'), pola yang benar adalah [A] 'such remarkable artifacts', bukan 'so'.",
            skillTested: "So vs Such Clauses",
          },
          {
            id: "itp2-swe-q20",
            section: "structure",
            type: "structure-written-expression",
            itemFormat: "mcq-single",
            questionTypeLabel: "Written Expression",
            questionNumber: 20,
            prompt:
              "Identify the error: Although [A] the two volcanic [B] calderas appear [C] like from satellite orbit, [D] their mineral profiles differ sharply.",
            options: [
              { id: "a", text: "[A] the two volcanic" },
              { id: "b", text: "[B] calderas appear" },
              { id: "c", text: "[C] like" },
              { id: "d", text: "[D] differ sharply" },
            ],
            correctAnswer: "c",
            explanation:
              "CARCEP Trap #19 (alike vs like): Sebagai predikat setelah linking verb 'appear' tanpa objek di belakangnya, wajib memakai [C] 'alike', bukan 'like'.",
            skillTested: "Confusing Word Pairs",
          },
        ],
      },
      {
        id: "itp-p2-read1",
        sectionName: "Section 2: Reading Comprehension - Passage 1 (Subak Governance)",
        timeLimitMinutes: 10,
        instructions:
          "Read the passage carefully and answer Questions 21 to 26.",
        passage: makePassage(
          "Traditional Subak Water Governance in Highland Bali",
          `Carved into steep volcanic watersheds across central Bali, terraced rice paddies owe their millennial productivity to the subak, a democratic farmer-managed irrigation cooperative documented in royal inscriptions as early as the eleventh century. Rather than relying on centralized state bureaucrats to ration scarce mountain streams, neighboring subaks coordinate water flows through a nested network of weirs, tunnels, and water temples anchored by the supreme temple at Lake Batur.

Hydrologists and systems ecologists studying the subak discovered a subtle ecological trade-off between water scarcity and pest outbreaks. If every farmer along a river valley planted rice simultaneously, upstream fields might drain the stream dry before water reached downstream paddies. Conversely, if individual households planted whenever they pleased in an uncoordinated patchwork, rice pests such as brown planthoppers and field rats could migrate effortlessly from harvested terraces to newly sprouted plots next door, devastating yields across the entire watershed.

Water-temple assemblies resolved this dilemma through synchronized regional cropping calendars. By staggering planting schedules among clusters of subaks while keeping all terraces inside each cluster on an identical cycle, communities ensured that large contiguous blocks of fields flooded and went fallow together, starving pest populations of continuous food supplies without exhausting dry-season river flow. Computer simulations published in ecological journals confirmed that this bottom-up temple coordination achieves near-optimal harvests closely matching advanced mathematical optimization models.

During the late twentieth century, externally designed agricultural modernization programs briefly encouraged farmers to abandon coordinated fallow periods in favor of continuous year-round planting with synthetic fertilizers. Within just a few seasons, severe pest explosions and acute downstream water shortages erupted across participating basins. Only after planners restored authority to water-temple scheduling did rice harvests stabilize, demonstrating the enduring scientific sophistication embedded in indigenous resource institutions.`,
        ),
        questions: [
          {
            id: "itp2-r1-q1",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Reading Comprehension",
            questionNumber: 21,
            prompt:
              "What core problem do Balinese water-temple assemblies balance according to paragraphs 2 and 3?",
            options: [
              { id: "a", text: "Preventing volcanic landslides while mining mountain limestone" },
              { id: "b", text: "Balancing fair downstream water sharing against synchronized pest suppression" },
              { id: "c", text: "Eliminating all natural fallow periods year-round" },
              { id: "d", text: "Exporting surplus river water to neighboring islands" },
            ],
            correctAnswer: "b",
            evidenceQuote:
              "communities ensured that large contiguous blocks of fields flooded and went fallow together, starving pest populations of continuous food supplies without exhausting dry-season river flow.",
            explanation:
              "Paragraf 2-3 memaparkan keseimbangan krusial antara pembagian air hulu-hilir yang adil dan pengosongan serentak (fallow) untuk memutus siklus hama.",
            skillTested: "Main Idea & Trade-Off",
          },
          {
            id: "itp2-r1-q2",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Reading Comprehension",
            questionNumber: 22,
            prompt:
              "According to paragraph 2, what happens if individual households plant rice on uncoordinated schedules?",
            options: [
              { id: "a", text: "Pests migrate easily from harvested fields to newly planted neighboring plots." },
              { id: "b", text: "Mountain streams stop flowing completely in winter." },
              { id: "c", text: "Lake Batur loses its volcanic mineral content." },
              { id: "d", text: "Water tunnels collapse under excessive fertilizer weight." },
            ],
            correctAnswer: "a",
            evidenceQuote:
              "if individual households planted whenever they pleased in an uncoordinated patchwork, rice pests such as brown planthoppers and field rats could migrate effortlessly from harvested terraces to newly sprouted plots next door",
            explanation:
              "Pola tanam tak serempak menyediakan makanan terus-menerus sehingga wereng cokelat dan tikus mudah berpindah ke petak baru di sebelahnya.",
            skillTested: "Cause and Effect",
          },
          {
            id: "itp2-r1-q3",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Reading Comprehension",
            questionNumber: 23,
            prompt:
              "What did ecological computer simulations confirm in paragraph 3?",
            options: [
              { id: "a", text: "Flooding fields simultaneously worsens brown planthopper outbreaks." },
              { id: "b", text: "Bottom-up water-temple scheduling produces near-optimal harvests comparable to mathematical optimization models." },
              { id: "c", text: "Centralized state bureaucrats manage mountain canals faster than subaks." },
              { id: "d", text: "Subak inscriptions began only in the late twentieth century." },
            ],
            correctAnswer: "b",
            evidenceQuote:
              "Computer simulations published in ecological journals confirmed that this bottom-up temple coordination achieves near-optimal harvests closely matching advanced mathematical optimization models.",
            explanation:
              "Simulasi komputer membuktikan koordinasi bawah-ke-atas pura air menghasilkan panen mendekati titik optimum matematis.",
            skillTested: "Scientific Evidence",
          },
          {
            id: "itp2-r1-q4",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Reading Comprehension",
            questionNumber: 24,
            prompt:
              "The word 'contiguous' in paragraph 3 is closest in meaning to:",
            options: [
              { id: "a", text: "chemically treated with pesticides" },
              { id: "b", text: "widely scattered across islands" },
              { id: "c", text: "abandoned permanently" },
              { id: "d", text: "adjacent and touching in an unbroken block" },
            ],
            correctAnswer: "d",
            evidenceQuote:
              "large contiguous blocks of fields flooded and went fallow together, starving pest populations",
            explanation:
              "'Contiguous blocks of fields' berarti hamparan petak sawah yang saling berbatasan/menyambung tanpa putus.",
            skillTested: "Vocabulary in Context",
          },
          {
            id: "itp2-r1-q5",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Reading Comprehension",
            questionNumber: 25,
            prompt:
              "What resulted when late twentieth-century programs encouraged continuous year-round planting without coordinated fallow periods?",
            options: [
              { id: "a", text: "Downstream harvests doubled permanently without pests." },
              { id: "b", text: "Farmers abandoned rice cultivation entirely." },
              { id: "c", text: "Water tunnels stopped carrying mountain rainfall." },
              { id: "d", text: "Severe pest outbreaks and downstream water shortages occurred rapidly." },
            ],
            correctAnswer: "d",
            evidenceQuote:
              "Within just a few seasons, severe pest explosions and acute downstream water shortages erupted across participating basins.",
            explanation:
              "Paragraf 4 melaporkan ledakan hama berat dan krisis air hilir muncul hanya dalam beberapa musim setelah jadwal pura air ditinggalkan.",
            skillTested: "Historical Consequence",
          },
          {
            id: "itp2-r1-q6",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Reading Comprehension",
            questionNumber: 26,
            prompt:
              "What can be inferred from the final sentence of the passage?",
            options: [
              { id: "a", text: "Synthetic fertilizers should replace irrigation tunnels everywhere in Asia." },
              { id: "b", text: "Subak temples were originally designed by twentieth-century mathematicians." },
              { id: "c", text: "Indigenous ecological governance can embed complex systemic wisdom that top-down reforms overlook." },
              { id: "d", text: "Centralized agencies always outperform local farmer cooperatives." },
            ],
            correctAnswer: "c",
            evidenceQuote:
              "Only after planners restored authority to water-temple scheduling did rice harvests stabilize, demonstrating the enduring scientific sophistication embedded in indigenous resource institutions.",
            explanation:
              "Kalimat penutup menyiratkan kearifan kelembagaan lokal menyimpan kecanggihan ekologis sistemik yang sering terlewatkan oleh intervensi top-down.",
            skillTested: "Inference",
          },
        ],
      },
      {
        id: "itp-p2-read2",
        sectionName: "Section 3: Reading Comprehension - Passage 2 (Coastal Mangroves)",
        timeLimitMinutes: 10,
        instructions:
          "Read the passage carefully and answer Questions 27 to 32.",
        passage: makePassage(
          "Estuarine Mangrove Forests as Natural Coastal Barriers",
          `Where tropical rivers meet tidal seawater, dense belts of mangrove trees thrive in salty, oxygen-poor mud that would swiftly kill ordinary terrestrial vegetation. To survive these extreme estuarine margins, mangroves evolved remarkable physiological adaptations. Red mangroves elevate their trunks on tangled stilt-like prop roots that filter out up to ninety percent of dissolved ocean salt before water enters internal vessels, whereas black mangroves project vertical breathing roots called pneumatophores upward through waterlogged silt to draw oxygen directly from the air at low tide.

Beyond their botanical resilience, intact mangrove corridors function as living hydraulic breakwaters. Field wave-gauge studies across Southeast Asian deltas demonstrate that a healthy hundred-meter-wide mangrove belt can dissipate between fifty and eighty percent of incoming storm-wave energy through friction across dense root labyrinths and leafy canopies. Unlike rigid concrete seawalls that eventually crack, settle, or require costly reconstruction as sea levels rise, thriving mangrove stands continuously trap riverine sediment around their roots, gradually building shoreline elevation upward in pace with moderate sea-level rise.

Mangroves also rank among the planet's most potent carbon sinks, a property marine ecologists term blue carbon. Because tidal mud stays perpetually saturated and low in oxygen, fallen mangrove leaves and woody roots decay at a tiny fraction of the rate seen in dry inland forests. Consequently, coastal mangrove peat can store three to five times more organic carbon per hectare than mature upland tropical rainforests, locking greenhouse gases underground for millennia unless cleared or drained.

Despite these extraordinary ecological and protective services, coastal aquaculture expansion and port dredging eliminated vast expanses of tropical mangroves during the late twentieth century. Encouraged by recent engineering valuations showing that restoring natural mangrove buffers costs a fraction of pouring concrete levees, several coastal nations now integrate community-led mangrove rehabilitation directly into national flood-defense budgets, recognizing that hydrology and habitat restoration are mutually reinforcing investments.`,
        ),
        questions: [
          {
            id: "itp2-r2-q1",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Reading Comprehension",
            questionNumber: 27,
            prompt:
              "How do black mangroves obtain oxygen in waterlogged coastal silt according to paragraph 1?",
            options: [
              { id: "a", text: "By extending vertical breathing roots called pneumatophores upward into the air" },
              { id: "b", text: "By absorbing oxygen bubbles dissolved inside river mud" },
              { id: "c", text: "By growing exclusively atop dry concrete seawalls" },
              { id: "d", text: "By shedding their leaves throughout every high tide" },
            ],
            correctAnswer: "a",
            evidenceQuote:
              "black mangroves project vertical breathing roots called pneumatophores upward through waterlogged silt to draw oxygen directly from the air at low tide.",
            explanation:
              "Paragraf 1 menjelaskan mangrove hitam menumbuhkan akar napas vertikal (pneumatophores) ke udara saat air surut.",
            skillTested: "Biological Adaptation",
          },
          {
            id: "itp2-r2-q2",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Reading Comprehension",
            questionNumber: 28,
            prompt:
              "What key advantage do living mangrove belts have over rigid concrete seawalls as sea levels rise in paragraph 2?",
            options: [
              { id: "a", text: "Mangroves never require water or sunlight to expand." },
              { id: "b", text: "Concrete seawalls absorb more carbon than estuarine peat." },
              { id: "c", text: "Mangroves trap sediment around their roots and gradually raise shoreline elevation." },
              { id: "d", text: "Mangroves block one hundred percent of river sediment from reaching coasts." },
            ],
            correctAnswer: "c",
            evidenceQuote:
              "thriving mangrove stands continuously trap riverine sediment around their roots, gradually building shoreline elevation upward in pace with moderate sea-level rise.",
            explanation:
              "Tidak seperti tembok beton kaku yang retak, akar mangrove memerangkap sedimen sungai sehingga elevasi pantai ikut naik mengimbangi kenaikan muka laut moderat.",
            skillTested: "Contrast Analysis",
          },
          {
            id: "itp2-r2-q3",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Reading Comprehension",
            questionNumber: 29,
            prompt:
              "Why can mangrove peat store three to five times more carbon per hectare than dry upland rainforests in paragraph 3?",
            options: [
              { id: "a", text: "Upland rainforests grow twice as slowly as coastal estuaries." },
              { id: "b", text: "Port dredging injects carbon dioxide directly beneath mangrove roots." },
              { id: "c", text: "Waterlogged, oxygen-poor tidal mud dramatically slows the decay of buried organic matter." },
              { id: "d", text: "Mangrove leaves contain pure volcanic basalt." },
            ],
            correctAnswer: "c",
            evidenceQuote:
              "Because tidal mud stays perpetually saturated and low in oxygen, fallen mangrove leaves and woody roots decay at a tiny fraction of the rate seen in dry inland forests.",
            explanation:
              "Lumpur pasang surut yang selalu jenuh air dan miskin oksigen memperlambat pembusukan daun dan akar sehingga karbon tersimpan ribuan tahun.",
            skillTested: "Cause and Effect",
          },
          {
            id: "itp2-r2-q4",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Reading Comprehension",
            questionNumber: 30,
            prompt:
              "The word 'dissipate' in paragraph 2 is closest in meaning to:",
            options: [
              { id: "a", text: "scatter and weaken" },
              { id: "b", text: "measure and record" },
              { id: "c", text: "amplify and double" },
              { id: "d", text: "freeze and solidify" },
            ],
            correctAnswer: "a",
            evidenceQuote:
              "a healthy hundred-meter-wide mangrove belt can dissipate between fifty and eighty percent of incoming storm-wave energy through friction",
            explanation:
              "'Dissipate storm-wave energy' berarti memecah dan melemahkan energi gelombang badai melalui gesekan akar dan tajuk.",
            skillTested: "Vocabulary in Context",
          },
          {
            id: "itp2-r2-q5",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Reading Comprehension",
            questionNumber: 31,
            prompt:
              "According to paragraph 4, what major human activities reduced tropical mangrove cover during the late twentieth century?",
            options: [
              { id: "a", text: "Community-led rehabilitation and wave-gauge monitoring" },
              { id: "b", text: "Highland rice terracing and geothermal piping" },
              { id: "c", text: "Natural salt filtration by red mangroves" },
              { id: "d", text: "Coastal aquaculture expansion and port dredging" },
            ],
            correctAnswer: "d",
            evidenceQuote:
              "coastal aquaculture expansion and port dredging eliminated vast expanses of tropical mangroves during the late twentieth century.",
            explanation:
              "Paragraf 4 secara langsung menyebut ekspansi tambak pesisir (coastal aquaculture) dan pengerukan pelabuhan (port dredging).",
            skillTested: "Specific Detail",
          },
          {
            id: "itp2-r2-q6",
            section: "reading",
            type: "multiple-choice",
            itemFormat: "mcq-single",
            questionTypeLabel: "Reading Comprehension",
            questionNumber: 32,
            prompt:
              "Why are several coastal nations now funding mangrove rehabilitation within national flood-defense budgets?",
            options: [
              { id: "a", text: "Aquaculture ponds produce more blue carbon than peat." },
              { id: "b", text: "Concrete levees have been banned worldwide by maritime courts." },
              { id: "c", text: "Mangroves grow overnight without community involvement." },
              { id: "d", text: "Restoring mangrove buffers costs far less than building concrete levees while delivering dual flood and habitat benefits." },
            ],
            correctAnswer: "d",
            evidenceQuote:
              "restoring natural mangrove buffers costs a fraction of pouring concrete levees, several coastal nations now integrate community-led mangrove rehabilitation directly into national flood-defense budgets",
            explanation:
              "Valuasi rekayasa membuktikan pemulihan sabuk mangrove jauh lebih hemat daripada tanggul beton sekaligus memperkuat hidrologi dan habitat.",
            skillTested: "Policy Rationale",
          },
        ],
      },
    ],
  },
];

export const MOCK_EXAMS: MockExam[] = SAMPLE_MOCK_EXAMS;

export function getMockExamsByType(type: ExamType): MockExam[] {
  return SAMPLE_MOCK_EXAMS.filter((e) => e.type === type);
}
