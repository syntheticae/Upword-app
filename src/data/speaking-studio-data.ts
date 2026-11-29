export interface SpeakingPromptItem {
  id: string;
  examStyle: "ielts-p1" | "ielts-p2" | "ielts-p3" | "toefl-ind";
  badge: string;
  title: string;
  cefrTarget: string;
  tone: "c-rose" | "c-dune" | "c-mauve" | "c-graphite" | "c-crimson";
  prepSeconds: number;
  speakSeconds: number;
  prompt: string;
  cueBullets: string[];
  c1Boosters: Array<{ phrase: string; meaningId: string }>;
  grammarTargets: string[];
  modelBand85Answer: string;
}

export const SPEAKING_PROMPTS: SpeakingPromptItem[] = [
  {
    id: "spk-ielts-p1-1",
    examStyle: "ielts-p1",
    badge: "IELTS Part 1",
    title: "Hometown & Urban Mobility",
    cefrTarget: "B1 - B2",
    tone: "c-rose",
    prepSeconds: 10,
    speakSeconds: 45,
    prompt: "How has public transportation in your hometown changed over the last few years, and do you prefer commuting by train or motorbike?",
    cueBullets: [
      "Mention one concrete recent improvement (e.g., MRT, electric buses, digital payment).",
      "Compare convenience, travel time, and comfort.",
      "State your clear personal preference with one specific reason.",
    ],
    c1Boosters: [
      { phrase: "undergone a remarkable transformation", meaningId: "mengalami perubahan besar" },
      { phrase: "alleviate traffic congestion", meaningId: "mengurangi kemacetan lalu lintas" },
      { phrase: "far more predictable", meaningId: "jauh lebih terprediksi" },
    ],
    grammarTargets: ["Present Perfect (has changed)", "Comparative (far more reliable than)"],
    modelBand85Answer: "Over the past five years, public transit in my hometown has undergone a remarkable transformation with the expansion of integrated rail and cashless feeder buses. Personally, I strongly prefer commuting by train rather than motorbike because the travel time is far more predictable, and it allows me to read academic articles instead of navigating heavy traffic congestion.",
  },
  {
    id: "spk-ielts-p1-2",
    examStyle: "ielts-p1",
    badge: "IELTS Part 1",
    title: "Daily Reading & Digital Habits",
    cefrTarget: "B1 - B2",
    tone: "c-rose",
    prepSeconds: 10,
    speakSeconds: 45,
    prompt: "Do you prefer reading printed books or digital articles on a screen? Why?",
    cueBullets: [
      "Give a balanced nuance rather than a rigid yes/no.",
      "Contrast deep concentration vs quick portability.",
      "Give an example from your weekly routine.",
    ],
    c1Boosters: [
      { phrase: "depends largely on the context", meaningId: "sangat bergantung pada konteksnya" },
      { phrase: "fosters deeper concentration", meaningId: "menumbuhkan fokus lebih dalam" },
      { phrase: "on the go", meaningId: "saat sedang bepergian" },
    ],
    grammarTargets: ["Prefer A to B", "Whereas (contrast clause)"],
    modelBand85Answer: "Honestly, my preference depends largely on the context. For intensive academic reading or novels before bed, I prefer printed books to screens because paper minimizes eye strain and fosters deeper concentration. On the other hand, when I am commuting or researching current news on the go, digital articles are undeniably more convenient.",
  },
  {
    id: "spk-ielts-p2-1",
    examStyle: "ielts-p2",
    badge: "IELTS Part 2 · Cue Card",
    title: "A Practical Skill You Taught Yourself",
    cefrTarget: "B2 - C1",
    tone: "c-dune",
    prepSeconds: 60,
    speakSeconds: 120,
    prompt: "Describe a practical skill that you taught yourself outside of a traditional classroom.",
    cueBullets: [
      "What the skill was and when you started learning it",
      "What resources or methods you used to practice",
      "What obstacles you encountered along the way",
      "Explain how this skill has benefited your studies or career",
    ],
    c1Boosters: [
      { phrase: "steep learning curve", meaningId: "kurva belajar yang curam/menantang di awal" },
      { phrase: "trial and error", meaningId: "mencoba dan belajar dari kesalahan" },
      { phrase: "paid off tremendously", meaningId: "terbayar lunas secara luar biasa" },
    ],
    grammarTargets: ["Past Perfect (had never tried)", "Participle Clause (Having struggled...)"],
    modelBand85Answer: "One practical skill I taught myself is data visualization using Python, which I started picking up two years ago during a university semester break. At first, I faced a pretty steep learning curve because I had never written analytical scripts before. Instead of passively watching long lectures, I relied on open-source documentation and learned primarily through trial and error by cleaning real public datasets every evening. Whenever my charts broke, I broke the errors down step by step until I understood the underlying logic. Looking back, that disciplined habit paid off tremendously: not only did it help me complete my final thesis ahead of schedule, but it also gave me the confidence to analyze complex evidence independently.",
  },
  {
    id: "spk-ielts-p2-2",
    examStyle: "ielts-p2",
    badge: "IELTS Part 2 · Cue Card",
    title: "An Environmental Initiative in Your City",
    cefrTarget: "B2 - C1",
    tone: "c-dune",
    prepSeconds: 60,
    speakSeconds: 120,
    prompt: "Describe an environmental project or sustainability habit in your community that impressed you.",
    cueBullets: [
      "What the initiative focuses on",
      "Who organized it and how residents participate",
      "What tangible impact it has created so far",
      "Explain why you believe more cities should adopt it",
    ],
    c1Boosters: [
      { phrase: "grassroots initiative", meaningId: "gerakan inisiatif warga akar rumput" },
      { phrase: "tangible impact", meaningId: "dampak nyata yang terasa langsung" },
      { phrase: "foster long-term accountability", meaningId: "menumbuhkan tanggung jawab jangka panjang" },
    ],
    grammarTargets: ["Passive Voice (was launched by)", "Not only ... but also"],
    modelBand85Answer: "An environmental effort that genuinely impressed me is a neighborhood waste-bank and composting program launched by local youth volunteers in my district last year. Residents sort organic kitchen scraps and clean plastics weekly, exchanging recyclables for household credit while organic waste is turned into fertilizer for community gardens. What makes this grassroots initiative stand out is its tangible impact: within six months, local landfill volume dropped noticeably and alleyways stayed much cleaner. I believe more cities should replicate this model because it does not merely rely on municipal trucks; it fosters long-term accountability among everyday citizens.",
  },
  {
    id: "spk-ielts-p2-3",
    examStyle: "ielts-p2",
    badge: "IELTS Part 2 · Cue Card",
    title: "A Mentor Who Changed Your Perspective",
    cefrTarget: "B2 - C1",
    tone: "c-mauve",
    prepSeconds: 60,
    speakSeconds: 120,
    prompt: "Describe a teacher, coach, or mentor who significantly influenced the way you approach challenges.",
    cueBullets: [
      "Who this person is and how you met them",
      "What made their teaching or mentoring style distinct",
      "A specific piece of advice they gave you",
      "Explain how their guidance still shapes your habits today",
    ],
    c1Boosters: [
      { phrase: "shifted my mindset", meaningId: "mengubah pola pikir saya" },
      { phrase: "constructive feedback", meaningId: "umpan balik yang membangun" },
      { phrase: "resonate with me", meaningId: "tetap membekas dalam diri saya" },
    ],
    grammarTargets: ["Used to + V1", "Third Conditional (Had she not...)"],
    modelBand85Answer: "I would like to talk about my former academic writing lecturer, Dr. Sari, whom I met during my second year of university. Unlike instructors who simply circled grammar errors in red ink, she always asked us to diagnose why a sentence failed before rewriting it. I still vividly remember when I used to panic over timed essays; she advised me to treat every mistake as diagnostic data rather than a personal flaw. That single insight shifted my mindset completely. Had she not given me such constructive feedback early on, I would probably still avoid challenging English assessments today.",
  },
  {
    id: "spk-ielts-p3-1",
    examStyle: "ielts-p3",
    badge: "IELTS Part 3 · Abstract",
    title: "Artificial Intelligence in Higher Education",
    cefrTarget: "C1",
    tone: "c-graphite",
    prepSeconds: 15,
    speakSeconds: 60,
    prompt: "Should universities ban generative AI tools for student assignments, or redesign assessments around them? Why?",
    cueBullets: [
      "Acknowledge the risk of over-reliance on automated writing.",
      "Argue why redesigning oral/critical assessments is more sustainable.",
      "Use hedging language (tends to, is likely to, provided that).",
    ],
    c1Boosters: [
      { phrase: "counterproductive in the long run", meaningId: "kontraproduktif dalam jangka panjang" },
      { phrase: "critical reasoning", meaningId: "penalaran kritis" },
      { phrase: "provided that clear guardrails exist", meaningId: "asalkan batasan jelas ditetapkan" },
    ],
    grammarTargets: ["Hedging (tends to / appears to)", "Subjunctive (essential that universities adapt)"],
    modelBand85Answer: "In my view, imposing an outright ban on AI tools is likely to be counterproductive in the long run because graduates will inevitably encounter these technologies in the workplace. While unchecked reliance certainly risks weakening students' independent writing foundations, it is essential that universities adapt their assessment formats instead. For instance, combining written drafts with brief oral defenses ensures that learners genuinely master critical reasoning, provided that clear ethical guardrails exist.",
  },
  {
    id: "spk-toefl-ind-1",
    examStyle: "toefl-ind",
    badge: "TOEFL Independent",
    title: "Hybrid Classes vs In-Person Lectures",
    cefrTarget: "B2 - C1",
    tone: "c-crimson",
    prepSeconds: 15,
    speakSeconds: 45,
    prompt: "Some universities offer hybrid courses combining online lectures with in-person labs, while others require 100% in-person attendance. Which model do you prefer? Give specific reasons.",
    cueBullets: [
      "State your clear position in the first 5 seconds.",
      "Give Reason 1 + concrete micro-example.",
      "Give Reason 2 + brief wrap-up.",
    ],
    c1Boosters: [
      { phrase: "best of both worlds", meaningId: "keunggulan terbaik dari dua metode" },
      { phrase: "review complex concepts at my own pace", meaningId: "mengulang konsep rumit sesuai tempo sendiri" },
      { phrase: "hands-on collaboration", meaningId: "kolaborasi praktik langsung" },
    ],
    grammarTargets: ["First/Second Reason signposts (First of all... Secondly...)"],
    modelBand85Answer: "I strongly favor the hybrid course model because it offers the best of both worlds. First of all, recorded online lectures let me pause and review complex theories at my own pace, which improves retention before exams. Secondly, keeping laboratory sessions in person preserves hands-on collaboration with classmates and direct mentoring from professors. Therefore, blending digital flexibility with physical practice creates the most effective university experience.",
  },
  {
    id: "spk-toefl-ind-2",
    examStyle: "toefl-ind",
    badge: "TOEFL Independent",
    title: "Public Funding: STEM Labs vs Arts & Humanities",
    cefrTarget: "B2 - C1",
    tone: "c-crimson",
    prepSeconds: 15,
    speakSeconds: 45,
    prompt: "Do you agree or disagree that governments should allocate more university funding to science and technology than to the arts and humanities?",
    cueBullets: [
      "Take a clear, defensible stance immediately.",
      "Support with two distinct arguments (economic/societal).",
      "Keep pacing smooth at 120-150 words per minute.",
    ],
    c1Boosters: [
      { phrase: "balanced investment", meaningId: "investasi yang seimbang" },
      { phrase: "ethical judgment", meaningId: "pertimbangan etika" },
      { phrase: "equally indispensable", meaningId: "sama-sama tak tergantikan" },
    ],
    grammarTargets: ["Although / Whereas concession", "Complex cause-effect"],
    modelBand85Answer: "Although science and technology clearly drive medical breakthroughs and economic growth, I disagree with dramatically underfunding the arts and humanities. First, engineers and policymakers need ethical judgment and historical perspective, which humanities disciplines cultivate, to deploy new technologies responsibly. Second, cultural arts sustain creative industries and community identity. Consequently, a balanced investment in both fields is equally indispensable for a healthy society.",
  },
];
