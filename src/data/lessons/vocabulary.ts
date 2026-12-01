import { Lesson } from '@/types/course';
import { Exercise } from '@/types/exercise';

export interface VocabularyCard {
  id: string;
  word: string;
  partOfSpeech: string;
  ipa: string;
  definitionId: string;
  definitionEn: string;
  exampleSentence: string;
  collocations: string[];
  level: 'Basic' | 'Intermediate' | 'Academic/IELTS';
  category: string;
}

export const vocabularyCards: VocabularyCard[] = [
  {
    id: 'vc-1',
    word: 'analyze',
    partOfSpeech: 'verb',
    ipa: '/ˈænəlaɪz/',
    definitionId: 'Memeriksa sesuatu secara metodis dan terperinci.',
    definitionEn: 'To examine something systematically and in detail.',
    exampleSentence: 'The researchers analyzed the data using statistical software.',
    collocations: ['analyze data', 'analyze results', 'critically analyze', 'statistically analyze'],
    level: 'Academic/IELTS',
    category: 'Research',
  },
  {
    id: 'vc-2',
    word: 'significant',
    partOfSpeech: 'adjective',
    ipa: '/sɪɡˈnɪfɪkənt/',
    definitionId: 'Cukup besar atau penting untuk diperhatikan.',
    definitionEn: 'Large or important enough to be noticed or have an effect.',
    exampleSentence: 'The study found a significant correlation between diet and cognitive function.',
    collocations: ['statistically significant', 'significant difference', 'significant impact', 'significant improvement'],
    level: 'Academic/IELTS',
    category: 'Academic',
  },
  {
    id: 'vc-3',
    word: 'establish',
    partOfSpeech: 'verb',
    ipa: '/ɪˈstæblɪʃ/',
    definitionId: 'Mendirikan atau membangun sesuatu secara permanen.',
    definitionEn: 'To set up or create something on a firm or permanent basis.',
    exampleSentence: 'The findings help establish a causal relationship between the variables.',
    collocations: ['establish a connection', 'establish rapport', 'establish guidelines', 'firmly establish'],
    level: 'Academic/IELTS',
    category: 'Academic',
  },
  {
    id: 'vc-4',
    word: 'subsequently',
    partOfSpeech: 'adverb',
    ipa: '/ˈsʌbsɪkwəntli/',
    definitionId: 'Setelah peristiwa atau waktu tertentu; kemudian.',
    definitionEn: 'After a particular thing happened; afterwards.',
    exampleSentence: 'The hypothesis was proposed in 2015; it was subsequently validated by three independent studies.',
    collocations: ['subsequently found', 'subsequently published', 'subsequently confirmed'],
    level: 'Academic/IELTS',
    category: 'Time/Sequence',
  },
  {
    id: 'vc-5',
    word: 'comprehensive',
    partOfSpeech: 'adjective',
    ipa: '/ˌkɒmprɪˈhensɪv/',
    definitionId: 'Mencakup atau menangani semua aspek secara menyeluruh.',
    definitionEn: 'Including or dealing with all aspects of something.',
    exampleSentence: 'A comprehensive review of the literature revealed several research gaps.',
    collocations: ['comprehensive study', 'comprehensive review', 'comprehensive analysis', 'comprehensive approach'],
    level: 'Academic/IELTS',
    category: 'Academic',
  },
  {
    id: 'vc-6',
    word: 'mitigate',
    partOfSpeech: 'verb',
    ipa: '/ˈmɪtɪɡeɪt/',
    definitionId: 'Membuat sesuatu menjadi kurang parah, serius, atau menyakitkan.',
    definitionEn: 'To make something less severe, serious, or painful.',
    exampleSentence: 'Policy interventions can help mitigate the effects of economic inequality.',
    collocations: ['mitigate risks', 'mitigate effects', 'mitigate damage', 'help mitigate'],
    level: 'Academic/IELTS',
    category: 'Problem-Solution',
  },
  {
    id: 'vc-7',
    word: 'detrimental',
    partOfSpeech: 'adjective',
    ipa: '/ˌdetrɪˈmentl/',
    definitionId: 'Cenderung menimbulkan bahaya atau dampak merugikan.',
    definitionEn: 'Tending to cause harm or damage.',
    exampleSentence: 'Prolonged exposure to air pollution is detrimental to respiratory health.',
    collocations: ['detrimental effect', 'detrimental impact', 'prove detrimental', 'potentially detrimental'],
    level: 'Academic/IELTS',
    category: 'Impact',
  },
  {
    id: 'vc-8',
    word: 'elucidate',
    partOfSpeech: 'verb',
    ipa: '/ɪˈluːsɪdeɪt/',
    definitionId: 'Menjelaskan sesuatu yang kompleks dengan cara yang mudah dipahami.',
    definitionEn: 'To make something clear or explain it fully.',
    exampleSentence: 'The author elucidates the mechanism by which the treatment reduces inflammation.',
    collocations: ['elucidate the mechanism', 'elucidate the relationship', 'further elucidate', 'help elucidate'],
    level: 'Academic/IELTS',
    category: 'Research',
  },
  {
    id: 'vc-9',
    word: 'pragmatic',
    partOfSpeech: 'adjective',
    ipa: '/præɡˈmætɪk/',
    definitionId: 'Berkaitan dengan pendekatan praktis dalam menghadapi masalah.',
    definitionEn: 'Dealing with things sensibly and realistically.',
    exampleSentence: 'A pragmatic approach to policymaking considers both ideal outcomes and practical constraints.',
    collocations: ['pragmatic approach', 'pragmatic solution', 'highly pragmatic', 'be pragmatic about'],
    level: 'Academic/IELTS',
    category: 'Approach',
  },
  {
    id: 'vc-10',
    word: 'inherent',
    partOfSpeech: 'adjective',
    ipa: '/ɪnˈhɪərənt/',
    definitionId: 'Merupakan bagian alami atau permanen dari sesuatu.',
    definitionEn: 'Existing as a natural or permanent part of something.',
    exampleSentence: 'There are inherent limitations in any self-reported data collection method.',
    collocations: ['inherent limitations', 'inherent risk', 'inherent weakness', 'inherent in the nature'],
    level: 'Academic/IELTS',
    category: 'Academic',
  },
  {
    id: 'vc-11',
    word: 'exacerbate',
    partOfSpeech: 'verb',
    ipa: '/ɪɡˈzæsəbeɪt/',
    definitionId: 'Memperburuk kondisi atau perasaan yang sudah buruk.',
    definitionEn: 'To make a problem, bad situation, or negative feeling worse.',
    exampleSentence: 'Climate change may exacerbate existing social inequalities.',
    collocations: ['exacerbate the problem', 'exacerbate tensions', 'further exacerbate', 'likely to exacerbate'],
    level: 'Academic/IELTS',
    category: 'Impact',
  },
  {
    id: 'vc-12',
    word: 'paradigm',
    partOfSpeech: 'noun',
    ipa: '/ˈpærədaɪm/',
    definitionId: 'Model, pola, atau kerangka berpikir yang menjadi dasar pemahaman.',
    definitionEn: 'A typical example, pattern, or model of something.',
    exampleSentence: 'The discovery represented a paradigm shift in how scientists understand the human genome.',
    collocations: ['paradigm shift', 'dominant paradigm', 'challenge the paradigm', 'within this paradigm'],
    level: 'Academic/IELTS',
    category: 'Academic',
  },
  {
    id: 'vc-13',
    word: 'nuanced',
    partOfSpeech: 'adjective',
    ipa: '/ˈnjuːɑːnst/',
    definitionId: 'Memperhatikan perbedaan-perbedaan halus yang kompleks.',
    definitionEn: 'Characterized by subtle shades of meaning or expression.',
    exampleSentence: 'A nuanced understanding of the data reveals patterns that surface-level analysis would miss.',
    collocations: ['nuanced understanding', 'nuanced analysis', 'more nuanced', 'highly nuanced'],
    level: 'Academic/IELTS',
    category: 'Academic',
  },
  {
    id: 'vc-14',
    word: 'corroborate',
    partOfSpeech: 'verb',
    ipa: '/kəˈrɒbəreɪt/',
    definitionId: 'Memperkuat atau mengkonfirmasi pernyataan dengan bukti baru.',
    definitionEn: 'To confirm or give support to a statement or theory.',
    exampleSentence: 'Multiple independent datasets corroborate the hypothesis.',
    collocations: ['corroborate evidence', 'corroborate findings', 'corroborate the claim', 'help corroborate'],
    level: 'Academic/IELTS',
    category: 'Research',
  },
  {
    id: 'vc-15',
    word: 'pervasive',
    partOfSpeech: 'adjective',
    ipa: '/pəˈveɪsɪv/',
    definitionId: 'Tersebar luas, hadir di berbagai tempat atau situasi.',
    definitionEn: 'Spreading widely throughout an area or group of people.',
    exampleSentence: 'The pervasive influence of social media on political discourse cannot be overstated.',
    collocations: ['pervasive influence', 'pervasive problem', 'increasingly pervasive', 'become pervasive'],
    level: 'Academic/IELTS',
    category: 'Scope',
  },
  {
    id: 'vc-16',
    word: 'polarize',
    partOfSpeech: 'verb',
    ipa: '/ˈpoʊləraɪz/',
    definitionId: 'Membagi menjadi dua kelompok dengan pandangan yang berlawanan.',
    definitionEn: 'To divide into two sharply contrasting groups.',
    exampleSentence: 'The debate over climate policy has polarized public opinion.',
    collocations: ['polarize opinion', 'sharply polarized', 'polarize society', 'increasingly polarized'],
    level: 'Academic/IELTS',
    category: 'Society',
  },
  {
    id: 'vc-17',
    word: 'leverage',
    partOfSpeech: 'verb/noun',
    ipa: '/ˈlevərɪdʒ/',
    definitionId: 'Menggunakan sesuatu untuk keuntungan maksimal.',
    definitionEn: 'To use something to maximum advantage.',
    exampleSentence: 'Researchers can leverage big data analytics to identify hidden trends.',
    collocations: ['leverage technology', 'leverage expertise', 'leverage data', 'leverage existing resources'],
    level: 'Academic/IELTS',
    category: 'Strategy',
  },
  {
    id: 'vc-18',
    word: 'synthesize',
    partOfSpeech: 'verb',
    ipa: '/ˈsɪnθəsaɪz/',
    definitionId: 'Menggabungkan elemen-elemen berbeda untuk membentuk kesatuan yang koheren.',
    definitionEn: 'To combine different ideas or information to form a coherent whole.',
    exampleSentence: 'The literature review synthesizes findings from over 50 peer-reviewed studies.',
    collocations: ['synthesize information', 'synthesize findings', 'synthesize literature', 'synthesize ideas'],
    level: 'Academic/IELTS',
    category: 'Academic',
  },
  {
    id: 'vc-19',
    word: 'alleviate',
    partOfSpeech: 'verb',
    ipa: '/əˈliːvieɪt/',
    definitionId: 'Meringankan atau meredakan penderitaan, beban, atau masalah.',
    definitionEn: 'To make suffering, deficiency, or a problem less severe.',
    exampleSentence: 'Targeted cash transfers can alleviate poverty in rural communities.',
    collocations: ['alleviate poverty', 'alleviate congestion', 'alleviate pressure', 'help alleviate'],
    level: 'Academic/IELTS',
    category: 'Problem-Solution',
  },
  {
    id: 'vc-20',
    word: 'bolster',
    partOfSpeech: 'verb',
    ipa: '/ˈboʊlstər/',
    definitionId: 'Memperkuat atau menopang argumen, kepercayaan, atau ekonomi.',
    definitionEn: 'To support, strengthen, or prop up an argument or system.',
    exampleSentence: 'Additional longitudinal data helped bolster the central research claim.',
    collocations: ['bolster an argument', 'bolster confidence', 'bolster the economy', 'bolster support'],
    level: 'Academic/IELTS',
    category: 'Argumentation',
  },
  {
    id: 'vc-21',
    word: 'substantiate',
    partOfSpeech: 'verb',
    ipa: '/səbˈstænʃieɪt/',
    definitionId: 'Membuktikan kebenaran suatu klaim dengan bukti nyata.',
    definitionEn: 'To provide evidence to prove the truth of a claim.',
    exampleSentence: 'The report failed to substantiate its allegations with verifiable data.',
    collocations: ['substantiate a claim', 'substantiate allegations', 'fail to substantiate', 'fully substantiate'],
    level: 'Academic/IELTS',
    category: 'Research',
  },
  {
    id: 'vc-22',
    word: 'undermine',
    partOfSpeech: 'verb',
    ipa: '/ˌʌndərˈmaɪn/',
    definitionId: 'Melemahkan atau merusak fondasi, kepercayaan, atau efektivitas secara perlahan.',
    definitionEn: 'To weaken or gradually damage authority, trust, or effectiveness.',
    exampleSentence: 'Widespread misinformation can seriously undermine public trust in science.',
    collocations: ['undermine trust', 'undermine credibility', 'undermine efforts', 'severely undermine'],
    level: 'Academic/IELTS',
    category: 'Impact',
  },
  {
    id: 'vc-23',
    word: 'proliferate',
    partOfSpeech: 'verb',
    ipa: '/prəˈlɪfəreɪt/',
    definitionId: 'Berkembang biak atau bertambah banyak secara sangat cepat.',
    definitionEn: 'To increase rapidly in numbers or multiply quickly.',
    exampleSentence: 'Online learning platforms have proliferated rapidly over the past decade.',
    collocations: ['proliferate rapidly', 'continue to proliferate', 'proliferate across regions'],
    level: 'Academic/IELTS',
    category: 'Society',
  },
  {
    id: 'vc-24',
    word: 'scrutinize',
    partOfSpeech: 'verb',
    ipa: '/ˈskruːtənaɪz/',
    definitionId: 'Memeriksa atau meneliti sesuatu secara sangat cermat dan kritis.',
    definitionEn: 'To examine or inspect closely and thoroughly.',
    exampleSentence: 'Independent auditors must scrutinize municipal budgets every fiscal year.',
    collocations: ['scrutinize data', 'closely scrutinize', 'scrutinize policies', 'publicly scrutinize'],
    level: 'Academic/IELTS',
    category: 'Research',
  },
  {
    id: 'vc-25',
    word: 'foster',
    partOfSpeech: 'verb',
    ipa: '/ˈfɒstər/',
    definitionId: 'Mendorong tumbuhnya atau memupuk perkembangan hal positif.',
    definitionEn: 'To encourage the development of something desirable.',
    exampleSentence: 'Collaborative classrooms foster critical thinking and mutual respect.',
    collocations: ['foster innovation', 'foster collaboration', 'foster growth', 'foster a sense of'],
    level: 'Academic/IELTS',
    category: 'Strategy',
  },
  {
    id: 'vc-26',
    word: 'curtail',
    partOfSpeech: 'verb',
    ipa: '/kɜːrˈteɪl/',
    definitionId: 'Membatasi atau memangkas pengeluaran, aktivitas, atau kebebasan.',
    definitionEn: 'To reduce in extent or quantity; to impose a restriction on.',
    exampleSentence: 'Governments introduced strict emission caps to curtail industrial pollution.',
    collocations: ['curtail spending', 'curtail emissions', 'curtail activities', 'severely curtail'],
    level: 'Academic/IELTS',
    category: 'Problem-Solution',
  },
  {
    id: 'vc-27',
    word: 'disseminate',
    partOfSpeech: 'verb',
    ipa: '/dɪˈsemɪneɪt/',
    definitionId: 'Menyebarluaskan informasi atau pengetahuan secara luas.',
    definitionEn: 'To spread information, knowledge, or ideas widely.',
    exampleSentence: 'Open-access journals disseminate scientific findings to readers worldwide.',
    collocations: ['disseminate information', 'disseminate knowledge', 'widely disseminate', 'disseminate findings'],
    level: 'Academic/IELTS',
    category: 'Research',
  },
  {
    id: 'vc-28',
    word: 'advocate',
    partOfSpeech: 'verb',
    ipa: '/ˈædvəkeɪt/',
    definitionId: 'Menyokong atau merekomendasikan suatu kebijakan secara terbuka.',
    definitionEn: 'To publicly recommend or support a particular policy or cause.',
    exampleSentence: 'Many urban planners advocate investing heavily in affordable rail transit.',
    collocations: ['strongly advocate', 'advocate reform', 'advocate policies', 'advocate for change'],
    level: 'Academic/IELTS',
    category: 'Argumentation',
  },
  {
    id: 'vc-29',
    word: 'reconcile',
    partOfSpeech: 'verb',
    ipa: '/ˈrekənsaɪl/',
    definitionId: 'Menyelaraskan dua hal yang tampak bertentangan agar bisa berjalan bersama.',
    definitionEn: 'To find a way in which two seemingly incompatible views or goals can coexist.',
    exampleSentence: 'Policymakers struggle to reconcile rapid economic growth with ecological preservation.',
    collocations: ['reconcile differences', 'reconcile competing goals', 'difficult to reconcile'],
    level: 'Academic/IELTS',
    category: 'Problem-Solution',
  },
  {
    id: 'vc-30',
    word: 'jeopardize',
    partOfSpeech: 'verb',
    ipa: '/ˈdʒepərdaɪz/',
    definitionId: 'Membahayakan atau menempatkan sesuatu dalam risiko kegagalan/kerusakan.',
    definitionEn: 'To put someone or something into a situation of danger, loss, or failure.',
    exampleSentence: 'Cutting preventive healthcare funding could jeopardize long-term national productivity.',
    collocations: ['jeopardize stability', 'jeopardize safety', 'seriously jeopardize', 'jeopardize future prospects'],
    level: 'Academic/IELTS',
    category: 'Impact',
  },
  {
    id: 'vc-31',
    word: 'transcend',
    partOfSpeech: 'verb',
    ipa: '/trænˈsend/',
    definitionId: 'Melampaui batas-batas geografis, budaya, atau kategori konvensional.',
    definitionEn: 'To go beyond the usual limits of something.',
    exampleSentence: 'Climate challenges transcend national borders and demand coordinated action.',
    collocations: ['transcend borders', 'transcend cultural barriers', 'transcend traditional boundaries'],
    level: 'Academic/IELTS',
    category: 'Scope',
  },
  {
    id: 'vc-32',
    word: 'stipulate',
    partOfSpeech: 'verb',
    ipa: '/ˈstɪpjuleɪt/',
    definitionId: 'Menetapkan atau mensyaratkan secara tegas dalam kontrak atau aturan.',
    definitionEn: 'To demand or specify a requirement as part of an agreement or law.',
    exampleSentence: 'The new regulations stipulate that all packaged foods must display sugar content clearly.',
    collocations: ['clearly stipulate', 'stipulate requirements', 'stipulate conditions', 'regulations stipulate'],
    level: 'Academic/IELTS',
    category: 'Strategy',
  },
  {
    id: 'vc-33',
    word: 'ubiquitous',
    partOfSpeech: 'adjective',
    ipa: '/juːˈbɪkwɪtəs/',
    definitionId: 'Ada di mana-mana dan sangat lumrah ditemui dalam kehidupan modern.',
    definitionEn: 'Present, appearing, or found everywhere.',
    exampleSentence: 'Contactless digital payments have become ubiquitous across major Asian cities.',
    collocations: ['become ubiquitous', 'ubiquitous presence', 'ubiquitous technology', 'almost ubiquitous'],
    level: 'Academic/IELTS',
    category: 'Scope',
  },
  {
    id: 'vc-34',
    word: 'unprecedented',
    partOfSpeech: 'adjective',
    ipa: '/ʌnˈpresɪdentɪd/',
    definitionId: 'Belum pernah terjadi atau dialami sebelumnya dalam sejarah.',
    definitionEn: 'Never done, known, or experienced before.',
    exampleSentence: 'Global coastal cities are experiencing unprecedented heatwaves this decade.',
    collocations: ['unprecedented scale', 'unprecedented growth', 'unprecedented challenge', 'at an unprecedented rate'],
    level: 'Academic/IELTS',
    category: 'Time/Sequence',
  },
  {
    id: 'vc-35',
    word: 'stringent',
    partOfSpeech: 'adjective',
    ipa: '/ˈstrɪndʒənt/',
    definitionId: 'Sangat ketat, tegas, dan tidak kompromi (aturan atau standar).',
    definitionEn: 'Strict, precise, and exacting regarding rules or standards.',
    exampleSentence: 'Aviation authorities enforce stringent safety inspections before every commercial flight.',
    collocations: ['stringent regulations', 'stringent criteria', 'stringent standards', 'impose stringent controls'],
    level: 'Academic/IELTS',
    category: 'Strategy',
  },
  {
    id: 'vc-36',
    word: 'viable',
    partOfSpeech: 'adjective',
    ipa: '/ˈvaɪəbl/',
    definitionId: 'Layak dijalankan dan memiliki peluang realistis untuk berhasil.',
    definitionEn: 'Capable of working successfully; feasible in practice.',
    exampleSentence: 'Solar microgrids offer a viable alternative for remote island communities.',
    collocations: ['viable alternative', 'economically viable', 'viable solution', 'long-term viable option'],
    level: 'Academic/IELTS',
    category: 'Problem-Solution',
  },
  {
    id: 'vc-37',
    word: 'ambiguous',
    partOfSpeech: 'adjective',
    ipa: '/æmˈbɪɡjuəs/',
    definitionId: 'Bermakna ganda, samar, atau terbuka terhadap lebih dari satu tafsiran.',
    definitionEn: 'Open to more than one interpretation; not having one obvious meaning.',
    exampleSentence: 'Ambiguous wording in the contract led to a prolonged legal dispute.',
    collocations: ['ambiguous language', 'remain ambiguous', 'ambiguous results', 'deliberately ambiguous'],
    level: 'Academic/IELTS',
    category: 'Argumentation',
  },
  {
    id: 'vc-38',
    word: 'imperative',
    partOfSpeech: 'adjective',
    ipa: '/ɪmˈperətɪv/',
    definitionId: 'Sangat mendesak dan mutlak harus dilakukan.',
    definitionEn: 'Of vital importance; crucial and urgently necessary.',
    exampleSentence: 'It is imperative that universities equip graduates with digital literacy skills.',
    collocations: ['it is imperative that', 'morally imperative', 'imperative need', 'urgent imperative'],
    level: 'Academic/IELTS',
    category: 'Argumentation',
  },
  {
    id: 'vc-39',
    word: 'tangible',
    partOfSpeech: 'adjective',
    ipa: '/ˈtændʒəbl/',
    definitionId: 'Nyata, terukur, dan dapat dirasakan manfaat atau wujudnya.',
    definitionEn: 'Clear, definite, and real; capable of being measured or perceived.',
    exampleSentence: 'Early childhood literacy programs deliver tangible benefits for future earnings.',
    collocations: ['tangible benefits', 'tangible evidence', 'tangible results', 'tangible progress'],
    level: 'Academic/IELTS',
    category: 'Impact',
  },
  {
    id: 'vc-40',
    word: 'obsolete',
    partOfSpeech: 'adjective',
    ipa: '/ˌɒbsəˈliːt/',
    definitionId: 'Usang, ketinggalan zaman, dan sudah tergantikan oleh teknologi baru.',
    definitionEn: 'No longer produced or used; out of date.',
    exampleSentence: 'Rapid automation has rendered several routine clerical roles obsolete.',
    collocations: ['become obsolete', 'render obsolete', 'obsolete technology', 'rapidly obsolete'],
    level: 'Academic/IELTS',
    category: 'Time/Sequence',
  },
  {
    id: 'vc-41',
    word: 'resilient',
    partOfSpeech: 'adjective',
    ipa: '/rɪˈzɪliənt/',
    definitionId: 'Tangguh dan mampu pulih cepat dari krisis atau tekanan.',
    definitionEn: 'Able to withstand or recover quickly from difficult conditions.',
    exampleSentence: 'Diversified supply chains make local economies far more resilient to global shocks.',
    collocations: ['resilient economy', 'resilient infrastructure', 'highly resilient', 'build resilient communities'],
    level: 'Academic/IELTS',
    category: 'Society',
  },
  {
    id: 'vc-42',
    word: 'plausible',
    partOfSpeech: 'adjective',
    ipa: '/ˈplɔːzəbl/',
    definitionId: 'Masuk akal dan dapat dipercaya secara logis.',
    definitionEn: 'Seeming reasonable, credible, or probable.',
    exampleSentence: 'The historian offered a plausible explanation for the abrupt decline of trade.',
    collocations: ['plausible explanation', 'plausible hypothesis', 'sound plausible', 'highly plausible'],
    level: 'Academic/IELTS',
    category: 'Argumentation',
  },
  {
    id: 'vc-43',
    word: 'disproportionate',
    partOfSpeech: 'adjective',
    ipa: '/ˌdɪsprəˈpɔːrʃənət/',
    definitionId: 'Tidak seimbang atau terlampau besar/kecil dibandingkan porsinya.',
    definitionEn: 'Too large or too small in comparison with something else.',
    exampleSentence: 'Rising food prices place a disproportionate burden on low-income households.',
    collocations: ['disproportionate impact', 'disproportionate burden', 'disproportionate share'],
    level: 'Academic/IELTS',
    category: 'Impact',
  },
  {
    id: 'vc-44',
    word: 'empirical',
    partOfSpeech: 'adjective',
    ipa: '/ɪmˈpɪrɪkl/',
    definitionId: 'Berdasarkan pengamatan, eksperimen, dan data lapangan nyata, bukan sekadar teori.',
    definitionEn: 'Based on observation or experience rather than pure theory or logic.',
    exampleSentence: 'Strong policy proposals should rest on solid empirical evidence.',
    collocations: ['empirical evidence', 'empirical research', 'empirical data', 'empirical study'],
    level: 'Academic/IELTS',
    category: 'Research',
  },
  {
    id: 'vc-45',
    word: 'contentious',
    partOfSpeech: 'adjective',
    ipa: '/kənˈtenʃəs/',
    definitionId: 'Kontroversial dan memicu perdebatan sengit di masyarakat.',
    definitionEn: 'Causing or likely to cause heated argument or disagreement.',
    exampleSentence: 'Congestion pricing remains a contentious issue among urban commuters.',
    collocations: ['contentious issue', 'highly contentious', 'contentious debate', 'contentious policy'],
    level: 'Academic/IELTS',
    category: 'Society',
  },
  {
    id: 'vc-46',
    word: 'feasible',
    partOfSpeech: 'adjective',
    ipa: '/ˈfiːzəbl/',
    definitionId: 'Memungkinkan dan realistis untuk dikerjakan secara teknis maupun anggaran.',
    definitionEn: 'Possible and practical to do easily or conveniently.',
    exampleSentence: 'A phased rollout is the most financially feasible plan for the city council.',
    collocations: ['technically feasible', 'economically feasible', 'feasible plan', 'prove feasible'],
    level: 'Academic/IELTS',
    category: 'Approach',
  },
  {
    id: 'vc-47',
    word: 'ramification',
    partOfSpeech: 'noun',
    ipa: '/ˌræmɪfɪˈkeɪʃn/',
    definitionId: 'Konsekuensi atau dampak lanjutan yang kompleks dan sering tak terduga.',
    definitionEn: 'A complex or unwelcome consequence of an action or event.',
    exampleSentence: 'Deforestation carries severe ecological ramifications for regional rainfall patterns.',
    collocations: ['far-reaching ramifications', 'serious ramifications', 'economic ramifications', 'legal ramifications'],
    level: 'Academic/IELTS',
    category: 'Impact',
  },
  {
    id: 'vc-48',
    word: 'disparity',
    partOfSpeech: 'noun',
    ipa: '/dɪˈspærəti/',
    definitionId: 'Kesenjangan atau ketimpangan yang mencolok antar kelompok.',
    definitionEn: 'A great or noticeable difference, especially one linked to unfairness.',
    exampleSentence: 'Broadband subsidies aim to narrow the digital disparity between urban and rural schools.',
    collocations: ['income disparity', 'growing disparity', 'regional disparity', 'reduce disparity'],
    level: 'Academic/IELTS',
    category: 'Society',
  },
  {
    id: 'vc-49',
    word: 'catalyst',
    partOfSpeech: 'noun',
    ipa: '/ˈkætəlɪst/',
    definitionId: 'Pemicu utama yang mempercepat terjadinya perubahan besar.',
    definitionEn: 'A person or event that precipitates rapid change.',
    exampleSentence: 'High-speed rail served as a catalyst for tourism across neighboring towns.',
    collocations: ['act as a catalyst', 'catalyst for change', 'catalyst for growth', 'major catalyst'],
    level: 'Academic/IELTS',
    category: 'Impact',
  },
  {
    id: 'vc-50',
    word: 'consensus',
    partOfSpeech: 'noun',
    ipa: '/kənˈsensəs/',
    definitionId: 'Kesepakatan umum di antara mayoritas pakar atau pihak terkait.',
    definitionEn: 'General agreement among a group of people.',
    exampleSentence: 'There is broad scientific consensus regarding the primary drivers of global warming.',
    collocations: ['reach a consensus', 'broad consensus', 'scientific consensus', 'general consensus'],
    level: 'Academic/IELTS',
    category: 'Argumentation',
  },
  {
    id: 'vc-51',
    word: 'incentive',
    partOfSpeech: 'noun',
    ipa: '/ɪnˈsentɪv/',
    definitionId: 'Dorongan atau imbalan (finansial/kebijakan) untuk memotivasi tindakan tertentu.',
    definitionEn: 'A thing that motivates or encourages someone to take a particular action.',
    exampleSentence: 'Tax credits provide a strong financial incentive for firms to adopt clean energy.',
    collocations: ['financial incentive', 'strong incentive', 'provide an incentive', 'tax incentive'],
    level: 'Academic/IELTS',
    category: 'Strategy',
  },
  {
    id: 'vc-52',
    word: 'trajectory',
    partOfSpeech: 'noun',
    ipa: '/trəˈdʒektəri/',
    definitionId: 'Lintasan atau arah perkembangan sesuatu dari waktu ke waktu.',
    definitionEn: 'The path or course followed by a developing process or trend.',
    exampleSentence: 'Early investment in vocational training altered the national economic trajectory.',
    collocations: ['upward trajectory', 'growth trajectory', 'career trajectory', 'alter the trajectory'],
    level: 'Academic/IELTS',
    category: 'Time/Sequence',
  },
  {
    id: 'vc-53',
    word: 'precedent',
    partOfSpeech: 'noun',
    ipa: '/ˈpresɪdənt/',
    definitionId: 'Contoh kasus atau keputusan terdahulu yang dijadikan rujukan.',
    definitionEn: 'An earlier event or decision regarded as a guide for subsequent similar cases.',
    exampleSentence: 'The court ruling set an important legal precedent for digital privacy cases.',
    collocations: ['set a precedent', 'historical precedent', 'without precedent', 'legal precedent'],
    level: 'Academic/IELTS',
    category: 'Time/Sequence',
  },
  {
    id: 'vc-54',
    word: 'methodology',
    partOfSpeech: 'noun',
    ipa: '/ˌmeθəˈdɒlədʒi/',
    definitionId: 'Sistem metode dan prosedur ilmiah yang digunakan dalam penelitian.',
    definitionEn: 'A system of methods used in a particular area of study or research.',
    exampleSentence: 'Reviewers praised the study for its rigorous experimental methodology.',
    collocations: ['research methodology', 'rigorous methodology', 'flawed methodology', 'adopt a methodology'],
    level: 'Academic/IELTS',
    category: 'Research',
  },
  {
    id: 'vc-55',
    word: 'inadvertently',
    partOfSpeech: 'adverb',
    ipa: '/ˌɪnədˈvɜːrtəntli/',
    definitionId: 'Secara tidak sengaja atau tanpa disadari.',
    definitionEn: 'Without intention; accidentally.',
    exampleSentence: 'Overly complex forms can inadvertently discourage eligible citizens from applying.',
    collocations: ['inadvertently cause', 'inadvertently create', 'inadvertently reveal', 'inadvertently exclude'],
    level: 'Academic/IELTS',
    category: 'Impact',
  },
  {
    id: 'vc-56',
    word: 'predominantly',
    partOfSpeech: 'adverb',
    ipa: '/prɪˈdɒmɪnəntli/',
    definitionId: 'Sebagian besar atau secara dominan.',
    definitionEn: 'Mainly; for the most part.',
    exampleSentence: 'The workforce in that coastal district is predominantly employed in marine logistics.',
    collocations: ['predominantly rural', 'predominantly composed of', 'predominantly driven by'],
    level: 'Academic/IELTS',
    category: 'Scope',
  },
  {
    id: 'vc-57',
    word: 'consequently',
    partOfSpeech: 'adverb',
    ipa: '/ˈkɒnsɪkwəntli/',
    definitionId: 'Sebagai akibatnya; oleh karena itu.',
    definitionEn: 'As a result; therefore.',
    exampleSentence: 'Housing supply lagged behind demand; consequently, urban rents rose sharply.',
    collocations: ['consequently led to', 'consequently increased', 'and consequently'],
    level: 'Academic/IELTS',
    category: 'Time/Sequence',
  },
  {
    id: 'vc-58',
    word: 'exponentially',
    partOfSpeech: 'adverb',
    ipa: '/ˌekspəˈnenʃəli/',
    definitionId: 'Secara eksponensial atau berlipat ganda sangat cepat.',
    definitionEn: 'More and more rapidly; at an accelerating rate.',
    exampleSentence: 'Global demand for cloud computing capacity has grown exponentially since 2020.',
    collocations: ['grow exponentially', 'increase exponentially', 'rise exponentially'],
    level: 'Academic/IELTS',
    category: 'Impact',
  },
  {
    id: 'vc-59',
    word: 'fundamentally',
    partOfSpeech: 'adverb',
    ipa: '/ˌfʌndəˈmentəli/',
    definitionId: 'Secara mendasar atau menyentuh akar prinsip utamanya.',
    definitionEn: 'In central or primary respects; at the most basic level.',
    exampleSentence: 'Remote work has fundamentally reshaped how companies design office spaces.',
    collocations: ['fundamentally different', 'fundamentally flawed', 'fundamentally change', 'fundamentally alter'],
    level: 'Academic/IELTS',
    category: 'Academic',
  },
  {
    id: 'vc-60',
    word: 'ostensibly',
    partOfSpeech: 'adverb',
    ipa: '/ɒˈstensəbli/',
    definitionId: 'Secara kasat mata atau menurut pengakuan luarnya (padahal mungkin berbeda).',
    definitionEn: 'As appears or is stated to be true, though not necessarily so.',
    exampleSentence: 'The fee was ostensibly introduced to reduce waste, though revenue was a major factor.',
    collocations: ['ostensibly designed to', 'ostensibly aimed at', 'ostensibly for'],
    level: 'Academic/IELTS',
    category: 'Argumentation',
  },
];

export const vocabularyLessons: Lesson[] = [
  {
    id: 'vocab-01',
    trackId: 'vocabulary-mastery',
    slug: 'collocations-academic',
    title: 'Collocations & Usage Matrices: Make/Do, Like/Alike, & Other/Another',
    order: 1,
    summary:
      'Kuasai pasangan kata alami penutur asli (Verb+Noun, Adj+Noun, Adv+Adj) serta tiga matriks jebakan penggunaan berfrekuensi tertinggi dari sistem Longman Skills 58-60: make vs do, like/alike/unlike, dan matriks 2x2 other/another/others.',
    readTimeMin: 10,
    difficulty: 'Intermediate',
    objectives: [
      'Membedakan kolokasi alami Verb+Noun, Adjective+Noun, dan Adverb+Adjective untuk skor Lexical Resource Band 7.0+.',
      'Menghindari terjemahan harfiah Bahasa Indonesia pada pasangan make vs do (Longman Skill 58).',
      'Membedakan posisi sintaksis preposisi like/unlike vs predikat sifat alike (Longman Skill 59).',
      'Menggunakan matriks 2x2 other / another / others / the other secara presisi (Longman Skill 60).',
    ],
    sections: [
      {
        id: 'sec-v01-1',
        title: '1. Kolokasi Akademik & Matriks Make vs Do (Longman Skill 58)',
        badge: 'Collocation Core',
        content: `**Kolokasi** adalah pasangan kata yang secara alami terikat erat di telinga penutur asli. Menerjemahkan kata satu per satu dari Bahasa Indonesia sering melahirkan kombinasi yang gramatikal secara kasat mata, tetapi terdengar ganjil di esai IELTS maupun soal TOEFL.

### Kontras Kesalahan Kolokasi Penutur Indonesia:
- ❌ *make homework / make research* -> ✅ **do** homework / **do** (atau **conduct**) research
- ❌ *do a mistake / do progress* -> ✅ **make** a mistake / **make** progress
- ❌ *strong rain / big traffic* -> ✅ **heavy** rain / **heavy** traffic

### Matriks Kaidah *Make* vs *Do* & Verba Akademik Utama:
Secara semantis, **make** berfokus pada *menciptakan, menghasilkan, atau merumuskan sesuatu yang baru*, sedangkan **do** berfokus pada *menyelesaikan tugas, rutinitas, atau tindakan umum*.

| Kata Kerja Inti | Pasangan Nomina Baku (*Collocates*) | Fungsi Semantis |
|---|---|---|
| **make** | *a decision, a mistake, progress, an effort, a forecast, a distinction, a contribution, an assumption* | Menghasilkan keputusan, hasil, atau perubahan baru |
| **do** | *research, coursework, assignments, harm, damage, business, one's best, justice to* | Menjalankan aktivitas, kewajiban, atau dampak umum |
| **conduct / carry out** | *a survey, an investigation, a longitudinal study, an experiment, an audit* | Melaksanakan prosedur riset terstruktur |
| **draw / reach** | *draw a conclusion / comparison / inference* · *reach a consensus / milestone* | Menarik penalaran atau mencapai titik temu |
| **raise / pose** | *raise awareness / questions / standards* · *pose a threat / challenge / dilemma* | Memunculkan isu atau tantangan |`,
        ruleBox: {
          formula: 'MAKE = Create / Produce / Decide  |  DO = Perform / Complete Tasks  |  CONDUCT = Formal Study / Survey',
          explanation:
            'Menulis "conduct empirical research" dan "draw a nuanced distinction" langsung menaikkan presisi leksikal di atas kosakata generik level B1.',
          pitfall:
            'Kata "progress" dan "research" keduanya uncountable: tulis "make substantial progress" (TANPA "a") dan "do extensive research" (TANPA "-es").',
        },
      },
      {
        id: 'sec-v01-2',
        title: '2. Pasangan Modifier Akademik & Like / Alike / Unlike (Longman Skill 59)',
        badge: 'Modifier & Syntax',
        content: `Selain kata kerja, ketepatan memilih penguat (*Adjective + Noun* dan *Adverb + Adjective*) serta membedakan **like** vs **alike** adalah kunci menghindari penalti *Written Expression*.

### 1. Kolokasi Modifier Bernilai Tinggi:
- **Adjective + Noun:** *rigorous methodology, compelling evidence, profound impact, inherent limitations, viable alternative, stringent regulations*
- **Adverb + Adjective:** *widely accepted, deeply rooted, closely correlated, fundamentally flawed, prohibitively expensive*

### 2. Jebakan Sintaksis *Like / Unlike* vs *Alike* (Skill 59):
Banyak kandidat tertukar karena ketiganya berarti "mirip/berbeda", padahal posisi kalimatnya dikunci ketat oleh kelas kata:

| Kata | Kelas Kata | Posisi Wajib dalam Kalimat | Contoh Baku |
|---|---|---|---|
| **like** | Preposisi (+ Noun) | **Di depan kata benda** (*A is like B* atau *Like A, B...*) | *"**Like** solar panels, wind turbines generate zero operational emissions."* |
| **unlike** | Preposisi (+ Noun) | **Di depan kata benda** (*Unlike A, B...*) | *"**Unlike** coal plants, geothermal stations run continuously."* |
| **alike** | Predicate Adjective | **HANYA di belakang Linking Verb** (*A and B are alike* - tanpa objek di belakangnya!) | *"The two statistical models **are remarkably alike**."* |

- ❌ *"**Alike** its predecessor, the new sensor uses optical fibers."* -> ✅ *"**Like** its predecessor, the new sensor uses optical fibers."*`,
        examples: [
          {
            sentence: 'Unlike conventional desalination methods, the membrane process proves economically viable for small islands.',
            translation: 'Berbeda dengan metode desalinasi konvensional, proses membran tersebut terbukti layak secara ekonomi untuk pulau-pulau kecil.',
            explanation: 'Unlike + Noun Phrase di awal kalimat, dipadukan dengan kolokasi "economically viable".',
            isCorrect: true,
          },
        ],
      },
      {
        id: 'sec-v01-3',
        title: '3. Matriks 2x2 Other / Another / Others / The Other (Longman Skill 60)',
        badge: 'Determiner Matrix',
        content: `Salah satu jebakan paling legendaris di **TOEFL Structure & Written Expression** maupun **IELTS Editing** adalah keluarga kata *other*. Periksa dua hal sebelum memilih: **(1) Apakah bendanya Spesifik (*Definite*) atau Belum Spesifik (*Indefinite*)?** dan **(2) Apakah diikuti Kata Benda Tunggal, Jamak, atau berdiri sendiri sebagai Pronoun?**

| Fungsi & Jumlah | **Indefinite** (Satu lagi / Yang lain secara umum) | **Definite** (Sisanya yang sudah spesifik) |
|---|---|---|
| **+ Singular Countable Noun** | **another** + Noun tunggal (*another hypothesis*) | **the other** + Noun tunggal (*the other hypothesis* - sisa 1 dari 2) |
| **+ Plural / Uncountable Noun** | **other** + Noun jamak (*other hypotheses* - TANPA -s pada *other*!) | **the other** + Noun jamak (*the other hypotheses* - semua sisanya) |
| **Pronoun Mandiri (Tanpa Noun)** | **another** (1 lagi) · **others** (beberapa yang lain) | **the other** (1 sisanya) · **the others** (semua sisanya) |

### Kontras Kesalahan Learner Corpus:
- ❌ *"Researchers tested **another** three variables..."* (hati-hati: *another* hanya diikuti tunggal, kecuali ukuran kuantitas utuh; untuk benda jamak umum pakai *other variables*)
- ❌ *"We need to explore **others** alternatives."* -> ✅ *"We need to explore **other** alternatives."* (Karena diikuti kata benda *alternatives*, kata *other* berfungsi sebagai adjective dan **dilarang** memakai *-s*!)`,
        callout: {
          type: 'exam-tip',
          title: 'Test Tip: Hukum Besi "Others" vs "Other"',
          text: 'Akhiran "-s" pada "others" HANYA muncul jika TIDAK ada kata benda sesudahnya ("Some scholars agree, while others disagree"). Begitu ada kata benda jamak di belakangnya, wajib kembali ke "other" ("while other scholars disagree").',
        },
      },
    ],
    keyTakeaways: [
      'Gunakan make untuk menciptakan/memutuskan (make progress, make a mistake) dan do/conduct untuk tugas/riset (do coursework, conduct a survey).',
      'Like dan unlike adalah preposisi yang wajib diikuti kata benda; alike adalah kata sifat predikat yang hanya muncul setelah linking verb.',
      'Another selalu diikuti kata benda tunggal bisa dihitung (another factor), sedangkan other diikuti kata benda jamak (other factors).',
      'Jangan pernah menaruh kata benda setelah "others" karena "others" sudah berfungsi sebagai kata ganti jamak mandiri.',
    ],
    nextLessonId: 'vocab-02',
  },

  {
    id: 'vocab-02',
    trackId: 'vocabulary-mastery',
    slug: 'academic-word-list',
    title: 'Academic Word List (AWL) & Konversi Verba Formal Barron\'s',
    order: 2,
    summary:
      'Kuasai sistem keluarga kata Academic Word List (Coxhead 570), matriks konversi verba frasal kasual menjadi verba tunggal formal ala Barron\'s, serta presisi register untuk IELTS Writing dan TOEFL Academic Discussion.',
    readTimeMin: 10,
    difficulty: 'Intermediate',
    objectives: [
      'Menggandakan penguasaan kosakata melalui matriks derivasi Word Family (Noun, Verb, Adjective, Adverb).',
      'Mengonversi kata kerja sehari-hari/frasal menjadi verba tunggal akademik formal (carry out -> conduct, bring about -> generate).',
      'Menggunakan kata kunci AWL Sub-list 1-2 secara presisi tanpa terjebak kesalahan uncountable atau kolokasi paksa.',
    ],
    sections: [
      {
        id: 'sec-v02-1',
        title: '1. Strategi Word Family pada Academic Word List (AWL)',
        badge: 'Word Families',
        content: `**Academic Word List (AWL)** yang disusun Averil Coxhead memetakan **570 keluarga kata** yang menyumbang sekitar **10% seluruh kata dalam jurnal ilmiah, buku teks universitas, dan naskah ujian IELTS/TOEFL** lintas disiplin ilmu.

Cara paling efisien menguasainya bukanlah menghafal daftar lepas, melainkan memetakan **4 kelas kata dalam satu keluarga (*Word Family Matrix*)**:

| Akar Makna | Noun (Kata Benda) | Verb (Kata Kerja) | Adjective (Kata Sifat) | Adverb (Keterangan) |
|---|---|---|---|---|
| **Analisis** | *analysis / analyst* | *analyze* | *analytical* | *analytically* |
| **Konsep** | *concept / conception* | *conceptualize* | *conceptual* | *conceptually* |
| **Signifikansi** | *significance* | *signify* | *significant* | *significantly* |
| **Penetapan** | *establishment* | *establish* | *established* | *- (tidak lazim)* |
| **Penilaian** | *assessment / assessor* | *assess* | *assessable / assessed* | *- (tidak lazim)* |
| **Turunan/Asal** | *derivation / derivative* | *derive* | *derivative* | *- (tidak lazim)* |
| **Wewenang/Otoritas** | *authority / authorization* | *authorize* | *authoritative* | *authoritatively* |`,
        ruleBox: {
          formula: '1 AWL Headword  ->  4 Syntactic Slots (Noun / Verb / Adjective / Adverb)',
          explanation:
            'Fleksibilitas mengubah kelas kata (misalnya mengubah verb "analyze" menjadi noun "An analysis of...") adalah kunci utama teknik Nominalisation untuk esai Band 7.5+.',
          pitfall:
            'Tidak semua kata memiliki bentuk adverb "-ly" yang alami (hindari memaksakan "establishedly"). Jika slot adverb kosong, gunakan frasa preposisi seperti "in an established manner".',
        },
      },
      {
        id: 'sec-v02-2',
        title: '2. Matriks Konversi Phrasal Verb ke Verba Tunggal Formal (Barron\'s Ch. 3)',
        badge: 'Register Upgrade',
        content: `Dalam percakapan kampus, penutur asli sering memakai *phrasal verbs* (*find out, put off, bring about*). Namun saat menulis **IELTS Writing Task 2**, **TOEFL Academic Discussion**, atau memparafrase bacaan di soal **Reading Synonym**, kamu perlu menguasai padanan **verba tunggal berakar Latin (*Latinate single verbs*)**:

| Ekspresi Kasual / Frasal | Verba Tunggal Akademik (AWL/Formal) | Contoh Kalimat Setara Ujian |
|---|---|---|
| *carry out / do* | **conduct / execute** | *"Researchers **conducted** a double-blind clinical trial."* |
| *look into* | **investigate / examine** | *"The commission **investigated** the causes of grid failure."* |
| *bring about* | **generate / induce / trigger** | *"Rapid urbanization **generates** new infrastructural demands."* |
| *find out* | **ascertain / determine** | *"Sensors **determine** soil moisture levels in real time."* |
| *point out* | **indicate / highlight** | *"Several economists **highlight** the risk of wage stagnation."* |
| *make up* | **constitute / comprise** | *"Renewable sources now **constitute** 38% of total capacity."* |
| *put off* | **postpone / defer** | *"The municipality **deferred** highway expansion until next fiscal year."* |
| *cut down on* | **curtail / reduce** | *"Carbon pricing aims to **curtail** industrial emissions."* |
| *get rid of* | **eliminate / eradicate** | *"Clean water access **eradicated** waterborne illnesses in the district."* |
| *go before / stick out* | **precede / protrude** | *"A mild tremor **preceded** the main volcanic eruption."* |`,
        examples: [
          {
            sentence: 'Informal: "Subsidies brought about a big drop in coal use, which makes up half of the region\'s power." -> Academic: "Targeted subsidies generated a substantial decline in coal consumption, which constitutes half of regional power generation."',
            translation: 'Transformasi dari register percakapan ke register akademik formal dengan presisi AWL.',
            isCorrect: true,
          },
        ],
      },
      {
        id: 'sec-v02-3',
        title: '3. Presisi AWL Berdasarkan Fungsi Paragraf & Jebakan Learner Corpus',
        badge: 'Corpus Accuracy',
        content: `Gunakan kelompok AWL sesuai peran retoris kalimatmu, dan hindari kesalahan tata bahasa yang paling sering dicatat pada **Cambridge Learner Corpus**:

### Peta AWL per Tahap Argumen:
- **Membuka & Merumuskan Masalah:** *identify, examine, assess, establish, context, framework, factor, issue*
- **Menyajikan Bukti & Korelasi:** *demonstrate, indicate, reveal, corroborate, empirical, consistent with, correspond to*
- **Menimbang Dampak & Solusi:** *mitigate, alleviate, exacerbate, undermine, allocate, implement, viable, sustainable*

### Tiga Kesalahan AWL Paling Sering di Esai Kandidat:
- ❌ *"The research **are** showing many **evidences**."* -> ✅ *"Empirical **research indicates** substantial **evidence**."* (*Research* dan *evidence* selalu uncountable tunggal!)
- ❌ *"This policy **consists from** three phases."* -> ✅ *"This policy **consists of** (atau **comprises**) three phases."* (*Comprise* aktif TIDAK memakai *of*: *comprises three phases* = *is composed of three phases*.)
- ❌ *"The results are **consistent to** earlier studies."* -> ✅ *"The results are **consistent with** earlier studies."*`,
        callout: {
          type: 'warning',
          title: 'Watch Out! Jangan Menjebak Diri dengan "Comprise of"',
          text: 'Dalam bahasa Inggris standar ujian, tulis "The committee comprises eight scholars" ATAU "The committee consists of / is composed of eight scholars". Hindari menulis "comprises of" di bagian aktif.',
        },
      },
    ],
    keyTakeaways: [
      'Kuasai setiap kata AWL beserta keluarga kelas katanya (analyze, analysis, analytical, analytically).',
      'Gunakan matriks konversi Barron\'s (look into -> investigate, make up -> constitute, cut down on -> curtail) untuk menaikkan register tulisan sekaligus mengenali sinonim Reading.',
      'Jaga preposisi tetap AWL: consistent WITH, correspond TO, consist OF, dan atribut uncountable pada research serta evidence.',
    ],
    prevLessonId: 'vocab-01',
    nextLessonId: 'vocab-03',
  },

  {
    id: 'vocab-03',
    trackId: 'vocabulary-mastery',
    slug: 'confusing-word-pairs',
    title: 'Confusing Word Pairs & Makna Akademik Sekunder Kata Sederhana',
    order: 3,
    summary:
      'Bedakan tuntas pasangan kata mirip yang mematikan skor (affect/effect, imply/infer, economic/economical, person vs thing noun) serta kuasai Longman Reading Skill 11: kata sehari-hari yang berubah arti drastis dalam teks ilmiah.',
    readTimeMin: 10,
    difficulty: 'Intermediate',
    objectives: [
      'Membedakan pasangan leksikal rawan tertukar (affect/effect, imply/infer, principal/principle, discrete/discreet).',
      'Memilih bentuk sifat dan nomina yang tepat (economic vs economical, historic vs historical, accountant vs accounting).',
      'Menafsirkan makna akademik sekunder dari kata sederhana seperti chair, steps, crop, school, harbor, stores, dan sound (Longman Reading Skill 11).',
    ],
    sections: [
      {
        id: 'sec-v03-1',
        title: '1. Pasangan Kata Mirip Bunyi & Kelas Kata (High-Risk Confusables)',
        badge: 'Lexical Precision',
        content: `Satu huruf yang meleset pada pasangan berikut langsung mengubah kelas kata atau membalik arah logika kalimatmu:

| Pasangan Kata | Perbedaan Inti & Kelas Kata | Contoh Kontras yang Tepat |
|---|---|---|
| **affect** (V) vs **effect** (N / V formal) | **Affect** = memengaruhi (*verb*); **Effect** = dampak (*noun*, + *on*). (*To effect change* = mewujudkan perubahan) | *"Sleep deprivation **affects** recall and has a lasting **effect on** mood."* |
| **imply** (V) vs **infer** (V) | **Imply** = pembicara/data *menyiratkan*; **Infer** = pembaca/pendengar *menyimpulkan* (+ *from*) | *"The author **implies** that subsidies failed, so readers can **infer** a policy shift."* |
| **principal** (Adj/N) vs **principle** (N) | **Principal** = paling utama / kepala sekolah; **Principle** = asas / hukum dasar | *"The **principal** obstacle violates core scientific **principles**."* |
| **complement** vs **compliment** | **Complement** (*-e-* = *complete*) = melengkapi; **Compliment** (*-i-*) = memuji | *"Qualitative interviews **complement** statistical surveys."* |
| **discrete** vs **discreet** | **Discrete** = terpisah satu sama lain; **Discreet** = bijaksana/rahasia | *"The process occurs in four **discrete** stages."* |
| **fewer / number** vs **less / amount** | **Fewer / a number of** + Jamak Terhitung; **Less / an amount of** + Tak Terhitung | *"**Fewer** participants experienced **less** fatigue."* |`,
        ruleBox: {
          formula: 'Speaker IMPLIES -> Listener INFERS  |  AFFECT (Action Verb) -> produces an EFFECT (End Noun)',
          explanation:
            'Pada soal Reading bertipe Inference ("What can be inferred from paragraph 2?"), subjek soal adalah kamu (pembaca yang menarik simpulan), sedangkan "What does the author imply?" merujuk pada isyarat penulis.',
          pitfall:
            'Jangan tertukar Person Noun vs Field/Thing Noun (Longman SWE Skill 42): "an investigator / accountant / critic" (orangnya) vs "investigation / accounting / criticism" (bidang/tindakannya).',
        },
      },
      {
        id: 'sec-v03-2',
        title: '2. Pasangan Kata Sifat Kembar (-ic vs -ical) & Person-Thing Traps',
        badge: 'Adjective Twins',
        content: `Banyak kata sifat berakar sama memiliki dua akhiran berbeda yang artinya **sama sekali tidak identik**:

| Pasangan Kata | Makna Spesifik | Contoh Penggunaan Baku |
|---|---|---|
| **economic** vs **economical** | **Economic** = berkaitan dengan ilmu/sistem ekonomi; **Economical** = hemat biaya/bahan bakar | *"The ministry launched **economic** reforms and promoted **economical** electric buses."* |
| **historic** vs **historical** | **Historic** = bersejarah/monumental penting; **Historical** = berkaitan dengan masa lalu/catatan sejarah | *"Signing the treaty was a **historic** milestone supported by **historical** archives."* |
| **sensible** vs **sensitive** | **Sensible** = masuk akal & praktis; **Sensitive** = peka / mudah bereaksi | *"Installing surge protectors is a **sensible** step for **sensitive** lab instruments."* |
| **continual** vs **continuous** | **Continual** = berulang-ulang dengan jeda; **Continuous** = tanpa henti sedetik pun | *"**Continual** software interruptions disrupted **continuous** heart-rate monitoring."* |

### Kontras Person vs Thing Noun (Longman Skill 42):
- ❌ *"She works as a senior **statistics** at the institute."* -> ✅ *"She works as a senior **statistician** at the institute."*`,
        examples: [
          {
            sentence: 'Historical temperature records confirm that the 2024 coral bleaching event was truly historic in scale.',
            translation: 'Catatan suhu masa lalu mengonfirmasi bahwa peristiwa pemutihan karang tahun 2024 benar-benar bersejarah dari segi skala.',
            explanation: 'Historical = berdasarkan rekaman sejarah; historic = sangat penting/monumental.',
            isCorrect: true,
          },
        ],
      },
      {
        id: 'sec-v03-3',
        title: '3. Kata Sederhana Bermakna Akademik Sekunder (Longman Reading Skill 11)',
        badge: 'Secondary Meanings',
        content: `Salah satu jebakan kosakata paling cerdas di **TOEFL Reading** dan **IELTS Passage 2-3** adalah menanyakan arti kata level A1 (*chair, school, crop, harbor, steps, sound, stores, fine*). Pembuat soal tahu kamu hafal arti dasarnya di kamus SD, lalu meletakkan arti dasar itu sebagai **opsi jebakan A**!

### Matriks Makna Sehari-hari vs Makna Akademik Sekunder:
| Kata Sederhana | Arti Dasar (Jebakan Distraktor!) | Makna Akademik Sekunder yang Diuji | Contoh Kalimat Ujian |
|---|---|---|---|
| **school** | Gedung sekolah | **1) Aliran pemikiran ilmiah** (*school of thought*) · **2) Kawanan ikan/mamalia laut** | *"A rival **school** of economists challenged the theory."* |
| **chair** | Kursi duduk | **Memimpin rapat/komite (Verb)** atau **Jabatan profesor/ketua (Noun)** | *"Dr. Patel was appointed to **chair** the ethics panel."* |
| **harbor** | Pelabuhan kapal | **Memendam pikiran/keraguan** atau **menjadi inang patogen (Verb)** | *"Many researchers still **harbor** doubts about the sample size."* |
| **steps** | Anak tangga / langkah kaki | **Tindakan / tahapan kebijakan (*measures*)** | *"Regulators took immediate **steps** to stabilize the currency."* |
| **crop** | Tanaman pertanian | **Muncul tiba-tiba (*crop up*)** atau **angkatan/kumpulan baru** | *"Unexpected calibration errors **cropped up** during phase two."* |
| **stores** | Toko perbelanjaan | **Cadangan / persediaan tersimpan (*reserves*)** | *"Migratory birds rely on internal fat **stores** across oceans."* |
| **sound** | Suara / bunyi | **Kokoh, valid, dan sehat secara logika (*valid / solid*)** | *"The conclusion rests on **sound** empirical methodology."* |
| **fine** | Baik-baik saja | **1) Partikel sangat halus** · **2) Denda uang** · **3) Perbedaan tipis (*fine line*)** | *"Windblown **fine** dust settled across the glacier."* |`,
        callout: {
          type: 'exam-tip',
          title: 'Test Tip: Aturan Emas Soal Kosakata Kata Mudah!',
          text: 'Jika soal Reading menanyakan arti kata yang kelihatannya terlalu mudah (seperti "stores", "sound", atau "school"), arti sehari-hari yang pertama muncul di kepalamu HAMPIR PASTI SALAH. Masukkan pilihan jawaban ke dalam kalimat bacaan dan uji kecocokan logikanya!',
        },
      },
    ],
    keyTakeaways: [
      'Affect adalah kata kerja (memengaruhi), sedangkan effect adalah kata benda (dampak); penulis implies, pembaca infers.',
      'Bedakan kata sifat kembar: economic (sistem ekonomi) vs economical (hemat), historic (monumental) vs historical (catatan masa lalu).',
      'Waspadai kata sederhana bermakna akademik sekunder (Longman Skill 11): harbor doubts, methodologically sound, fat stores, dan school of thought.',
    ],
    prevLessonId: 'vocab-02',
    nextLessonId: 'vocab-04',
  },

  {
    id: 'vocab-04',
    trackId: 'vocabulary-mastery',
    slug: 'academic-phrasal-verbs',
    title: 'Academic Phrasal Verbs: Sintaksis Separable & Wacana Riset',
    order: 4,
    summary:
      'Kuasai phrasal verbs dua dan tiga kata yang sah dipakai dalam jurnal, kuliah kampus, dan IELTS/TOEFL, beserta aturan ketat posisi pronoun pada separable vs inseparable verbs.',
    readTimeMin: 8,
    difficulty: 'Intermediate',
    objectives: [
      'Menggunakan phrasal verbs akademik (account for, stem from, rule out, build on, narrow down, boil down to) secara tepat.',
      'Membedakan sintaksis separable phrasal verbs (wajib sisip pronoun: rule it out) dari inseparable verbs (look into it).',
      'Mengenali bentuk pasif preposisional (was carried out, cannot be ruled out) dalam teks ilmiah.',
    ],
    sections: [
      {
        id: 'sec-v04-1',
        title: '1. Phrasal Verbs Berfrekuensi Tinggi dalam Riset & Kuliah Kampus',
        badge: 'Research Lexicon',
        content: `Tidak semua *phrasal verbs* bersifat kasual. Kelompok di bawah ini berfrekuensi sangat tinggi dalam artikel jurnal, laporan data **IELTS Task 1**, dan kuliah **TOEFL Listening**:

| Phrasal Verb | Makna Akademik Presisi | Contoh dalam Konteks Riset & Data |
|---|---|---|
| **account for** | 1) Menyumbang porsi data (%) · 2) Menjelaskan sebab fenomena | *"Transport **accounts for** 27% of municipal carbon output."* |
| **stem from** | Berakar / berasal dari penyebab tertentu | *"Much of the discrepancy **stems from** sampling bias."* |
| **rule out** | Menyingkirkan suatu hipotesis/kemungkinan | *"Blood tests **ruled out** bacterial infection."* |
| **build on / draw on** | Mengembangkan dari / memanfaatkan data terdahulu | *"Our framework **builds on** longitudinal census data."* |
| **set out to (+ V1)** | Memulai riset dengan tujuan spesifik | *"The inquiry **set out to** measure coastal subsidence."* |
| **narrow down** | Mempersempit pilihan/variabel kandidat | *"Engineers **narrowed down** the fault to two relay valves."* |
| **phase out** | Menghapus penggunaan secara bertahap | *"Single-use plastics are being **phased out** nationwide."* |
| **boil down to** | Bermuara pada satu faktor inti (kuliah/seminar) | *"Ultimately, the debate **boils down to** long-term maintenance funding."* |`,
        examples: [
          {
            sentence: 'Electric passenger vehicles now account for over half of new registrations, as older diesel fleets are steadily phased out.',
            translation: 'Kendaraan penumpang listrik kini menyumbang lebih dari separuh registrasi baru, seiring armada diesel lama dihapus secara bertahap.',
            explanation: 'Kombinasi "account for" (proporsi data Task 1) dan "phased out" (kebijakan publik Task 2).',
            isCorrect: true,
          },
        ],
      },
      {
        id: 'sec-v04-2',
        title: '2. Hukum Sintaksis Separable vs Inseparable & Pasif Preposisional',
        badge: 'Syntactic Rules',
        content: `Kesalahan penempatan objek kata ganti (*pronoun*: *it, them, this*) pada *phrasal verbs* adalah jebakan klasik di **TOEFL Build a Sentence** dan **Written Expression**:

### 1. Transitive Separable (*Verb + Particle*):
Kata benda biasa boleh ditaruh di tengah atau di belakang, TETAPI **Object Pronoun (*it / them*) WAJIB disisipkan di tengah**:
- ✅ *"The team **carried out** the survey."* = ✅ *"The team **carried** the survey **out**."*
- ✅ *"The team **carried it out**."* vs ❌ *"The team **carried out it**."*
- Contoh separable utama: *carry out, point out, rule out, narrow down, phase out, back up, turn down, put off*.

### 2. Inseparable (*Verb + Preposition* & *3-Word Phrasal-Prepositional Verbs*):
Objek (baik kata benda maupun *pronoun*) **DILARANG membelah** kata kerja dan preposisinya:
- ✅ *"Auditors **looked into** the discrepancy."* = ✅ *"Auditors **looked into it**."*
- ❌ *"Auditors **looked** the discrepancy **into**."*
- Contoh inseparable utama: *account for, stem from, build on, draw on, rely on, consist of, come up with, follow up on, put up with*.

### 3. Bentuk Pasif dalam Tulisan Ilmiah:
Ketika dipasifkan, partikel/preposisi **wajib tetap menempel** di belakang *Past Participle (V3)*:
- ❌ *"Alternative causes cannot be **ruled**."* -> ✅ *"Alternative causes cannot be **ruled out**."*`,
        ruleBox: {
          formula: 'Separable + Pronoun: Verb + IT/THEM + Particle (rule it out)  |  Inseparable: Verb + Prep + IT/THEM (account for it)',
          explanation:
            'Semua phrasal verb 3-kata (come up with, look forward to, boil down to, catch up with) bersifat 100% inseparable.',
          pitfall:
            'Jangan pernah meninggalkan partikel saat membalik kalimat menjadi pasif ("The experiment was carried out", bukan "was carried").',
        },
      },
    ],
    keyTakeaways: [
      'Gunakan "account for" untuk proporsi grafik Task 1 dan "stem from / rule out / phase out" untuk analisis kausal Task 2.',
      'Pada separable phrasal verbs, pronoun it/them wajib berada di tengah (carry it out, rule them out).',
      'Pada inseparable dan 3-word phrasal verbs, objek selalu berada setelah preposisi terakhir (account for it, come up with them).',
    ],
    prevLessonId: 'vocab-03',
    nextLessonId: 'vocab-05',
  },

  {
    id: 'vocab-05',
    trackId: 'vocabulary-mastery',
    slug: 'word-formation-prefixes-suffixes',
    title: 'Morfologi Akademik: Prefiks, Sufiks Kelas Kata, Akar Yunani/Latin, & Strategi C-Test',
    order: 5,
    summary:
      'Bongkar ribuan kosakata ilmiah baru dan taklukkan tugas baru TOEFL iBT 2026 Complete the Words (C-Test) serta IELTS Summary Completion melalui sistem Prefiks, Akhiran POS (Longman Appendix E), dan Akar Kata Yunani/Latin (Skill 9 & Appendix I).',
    readTimeMin: 10,
    difficulty: 'Intermediate',
    objectives: [
      'Menentukan arah makna (negasi, derajat, relasi ruang-waktu) dari 14 prefiks akademik utama.',
      'Mengidentifikasi kelas kata secara instan dari sufiks (Longman Appendix E) sekaligus menghindari jebakan kata sifat berakhiran -ly (costly, likely).',
      'Menebak arti kosakata langka melalui 14 akar kata Yunani dan Latin berdaya ungkit tertinggi (Longman Skill 9 & Appendix I).',
      'Menerapkan analisis slot morfologi pada soal TOEFL iBT 2026 Complete the Words dan IELTS Gap-Fill.',
    ],
    sections: [
      {
        id: 'sec-v05-1',
        title: '1. Matriks Prefiks Pengubah Polaritas, Derajat, & Relasi',
        badge: 'Prefix Engine',
        content: `**Prefiks** (awalan) mengubah **makna dan arah logika kata**, namun hampir tidak pernah mengubah kelas katanya. Memahami prefiks mencegahmu salah memilih *True/False* ketika teks menggunakan negasi morfologis:

| Kategori Fungsi | Prefiks Utama | Makna Inti | Contoh Kosakata Akademik |
|---|---|---|---|
| **Negasi / Kebalikan** | **un-, in-/im-/il-/ir-, dis-, non-** | tidak / kebalikan dari | *unprecedented, irreversible, disproportionate, non-renewable* |
| **Kesalahan / Buruk** | **mis-, mal-** | keliru / gagal fungsi | *misinterpret, misallocate, malnutrition, malfunction* |
| **Perlawanan** | **counter-, anti-, contra-** | melawan / berbalikan arah | *counterintuitive, counterproductive, contradict* |
| **Derajat / Takaran** | **over-, under-, out-, sur-** | berlebihan / kurang / melampaui | *overestimate, underfunded, outweigh, outpace, surplus* |
| **Ruang & Jaringan** | **inter-, intra-, trans-, sub-** | antar / di dalam / lintas / bawah | *interdisciplinary, intravenous, transnational, suboptimal* |
| **Kronologi Waktu** | **pre-, post-, fore-, re-** | sebelum / sesudah / kembali | *prerequisite, post-industrial, foresee, replicate* |`,
        examples: [
          {
            sentence: 'Long-term productivity gains from preventive healthcare far outweigh the initial fiscal outlay.',
            translation: 'Keuntungan produktivitas jangka panjang dari layanan kesehatan preventif jauh melampaui pengeluaran fiskal awal.',
            explanation: 'Prefiks "pre-" (sebelum sakit) dan "out-" pada "outweigh" (melampaui bobot lawan).',
            isCorrect: true,
          },
        ],
      },
      {
        id: 'sec-v05-2',
        title: '2. Sufiks Penanda Kelas Kata (Longman Appendix E) & Jebakan Adjective -ly',
        badge: 'POS Suffixes',
        content: `**Sufiks** (akhiran) adalah kompas tata bahasa utama untuk menentukan apakah sebuah kata boleh menempati slot *Subject, Verb, Object,* atau *Modifier*:

| Kelas Kata (*POS*) | Akhiran Produktif | Contoh Baku (Ejaan Tepat) |
|---|---|---|
| **Noun (Konsep/Proses)** | *-tion/-sion, -ity, -ment, -ance/-ence, -cy, -ism* | *investigation, validity, assessment, prevalence, efficacy, empiricism* |
| **Noun (Pelaku/Orang)** | *-er/-or, -ist, -ian, -ant/-ent* | *researcher, theorist, statistician, participant, respondent* |
| **Adjective** | *-al/-ial, -ive, -ous, -able/-ible, -ic, -ent/-ant* | *empirical, comprehensive, cumulative, rigorous, viable, stringent* |
| **Verb** | *-ize/-ise, -ify, -ate, -en* | *prioritize, quantify, corroborate, broaden, strengthen* |
| **Adverb** | *-ly* (ditambahkan pada Adjective), *-ward(s), -wise* | *systematically, predominantly, exponentially, upward, likewise* |

### Jebakan Kritis Longman SWE Skill 49: Kata Berakhiran *-ly* yang Merupakan ADJECTIVE!
Jangan mengira semua kata berakhiran *-ly* adalah *Adverb*! Kata yang dibentuk dari **Noun + -ly** adalah **Adjective** (menerangkan kata benda, bukan kata kerja):
- **Adjectives berakhiran -ly:** *costly* (mahal), *likely* (mungkin), *daily / weekly / quarterly*, *elderly*, *lonely*, *friendly*, *timely* (tepat waktu).
- ✅ *"Building underground rail is a **costly** undertaking, requiring **timely** oversight."*`,
        callout: {
          type: 'exam-tip',
          title: 'Test Tip: Strategi 3 Detik TOEFL 2026 "Complete the Words" (C-Test)',
          text: 'Pada tugas C-Test di mana separuh huruf kanan kata dihapus (mis. "The new reg_______ require man_______ inspections"), jangan menebak acak! Baca slot gramatikalnya dulu: setelah "The new" + plural verb "require" pasti Plural Noun ("regulations"); sebelum noun "inspections" pasti Adjective ("mandatory").',
        },
      },
      {
        id: 'sec-v05-3',
        title: '3. Matriks 12 Akar Kata Yunani & Latin Berdaya Ungkit Tinggi (Longman Skill 9)',
        badge: 'Classical Roots',
        content: `Menguasai selusin akar kata klasik dari *Longman Reading Skill 9 & Appendix I* memberimu kemampuan membedah arti ratusan istilah ilmiah yang belum pernah kamu lihat sebelumnya:

| Akar Kata | Makna Dasar | Keluarga Kata Turunan di Teks Ujian |
|---|---|---|
| **spect / spec / vis** | melihat / mengamati | *inspect, perspective, retrospect, spectrum, evident, visual* |
| **dict / voc** | mengatakan / memanggil | *predict, contradict, verdict, advocate, provoke, irrevocable* |
| **scrib / script / graph** | menulis / mencatat | *manuscript, prescribe, transcribe, demography, topography* |
| **port / fer** | membawa / memindahkan | *export, portable, confer, proliferous, infer, transfer* |
| **cred / fid** | percaya / yakin | *credible, credentials, discredit, fidelity, confident* |
| **chron / temp** | waktu | *chronological, synchronize, chronic, contemporary, temporal* |
| **duc / duct** | memimpin / menyalurkan | *conduct, induce, deduce, aqueduct, conducive* |
| **mit / miss** | mengirim / melepas | *transmit, emit, omit, intermittent, commission* |
| **cede / cess / grad** | bergerak / melangkah | *precede, recede, unprecedented, gradual, degrade* |
| **rupt / fract** | pecah / memutus | *disrupt, abrupt, erupt, fracture, fraction* |
| **morph / form** | bentuk / wujud | *metamorphosis, amorphous, anthropomorphic, conform, transform* |
| **equ / par** | setara / seimbang | *equitable, equilibrium, unequivocal, disparity, parity* |`,
        ruleBox: {
          formula: '[Prefix: Arah/Negasi]  +  [Classical Root: Makna Inti]  +  [Suffix: Kelas Kata]',
          explanation:
            'Contoh bedah instan: un- (tidak) + preced- (melangkah mendahului) + -ent- + -ed (Adj) = unprecedented ("belum pernah didahului/terjadi sebelumnya").',
          pitfall:
            'Selalu kombinasikan analisis akar kata dengan konteks kalimat di sekitarnya agar tidak terjebak pergeseran makna idiomatis.',
        },
      },
    ],
    keyTakeaways: [
      'Prefiks menentukan polaritas dan arah makna (un-/dis-/counter-/over-/inter-), sedangkan sufiks mengunci kelas kata (Noun/Verb/Adj/Adv).',
      'Waspadai kata sifat berakhiran -ly (costly, likely, timely, daily, elderly) yang menerangkan kata benda, bukan kata kerja.',
      'Padukan 12 akar kata Yunani/Latin (dict, spect, port, cred, chron, cede, rupt) dengan analisis slot klausa untuk menaklukkan C-Test dan Reading.',
    ],
    prevLessonId: 'vocab-04',
  },
];

export const vocabularyExercises: Record<string, Exercise[]> = {
  'vocab-01': [
    {
      id: 'ex-v01-1',
      lessonId: 'vocab-01',
      type: 'multiple-choice',
      title: 'Kolokasi Verb + Noun dalam Konteks Riset',
      instruction: 'Pilih kata kerja yang membentuk kolokasi akademik paling tepat.',
      question:
        'Before proposing new zoning laws, the municipal council decided to ________ a comprehensive investigation into coastal flood risks.',
      options: [
        { id: 'a', text: 'make', explanation: '"Make an investigation" adalah terjemahan harfiah yang tidak alami dalam bahasa Inggris.' },
        { id: 'b', text: 'reach', explanation: '"Reach" berpasangan dengan "a conclusion / a consensus", bukan "an investigation".' },
        { id: 'c', text: 'conduct', explanation: 'Benar! "Conduct an investigation / study / survey" adalah kolokasi baku dalam penulisan akademik.' },
        { id: 'd', text: 'draw', explanation: '"Draw" berpasangan dengan "a conclusion / a distinction / attention", bukan "an investigation".' },
      ],
      correctAnswerId: 'c',
      grammarTip: 'Kolokasi riset inti: conduct a study/investigation, make progress/a decision, draw a conclusion, reach a consensus.',
      points: 10,
    },
    {
      id: 'ex-v01-2',
      lessonId: 'vocab-01',
      type: 'matching',
      title: 'Pasangkan Verb + Noun Collocations',
      instruction: 'Pasangkan setiap kata kerja dengan objek nomina yang membentuk kolokasi baku.',
      pairs: [
        { id: 'co1', left: 'draw', right: 'a clear distinction / conclusion' },
        { id: 'co2', left: 'pose', right: 'a serious threat / dilemma' },
        { id: 'co3', left: 'reach', right: 'a scientific consensus' },
        { id: 'co4', left: 'make', right: 'substantial progress' },
      ],
      explanation: 'Draw a distinction, pose a threat, reach a consensus, dan make progress adalah empat kolokasi esensial Band 7.0+.',
      points: 15,
    },
    {
      id: 'ex-v01-3',
      lessonId: 'vocab-01',
      type: 'fill-blank',
      title: 'Adjective + Noun Collocations',
      instruction: 'Lengkapi kalimat berikut dengan kata sifat akademik yang berkolokasi alami dengan "evidence".',
      sentence: 'The longitudinal study provided [___] evidence linking green urban corridors to lower summer street temperatures.',
      targets: [
        {
          index: 0,
          correctAnswers: ['compelling', 'empirical', 'substantial', 'strong', 'significant'],
          hint: 'Adjective akademik kuat yang lazim mendampingi kata "evidence"',
        },
      ],
      wordBank: ['compelling', 'tall', 'heavy', 'loud'],
      explanation: '"Compelling evidence" atau "empirical evidence" adalah kolokasi standar; hindari sifat ukuran fisik seperti "tall/big evidence".',
      points: 10,
    },
    {
      id: 'ex-v01-4',
      lessonId: 'vocab-01',
      type: 'multiple-choice',
      title: 'Jebakan Sintaksis Like/Alike & Other/Another (Longman Skills 59-60)',
      instruction: 'Pilih kalimat yang 100% bebas dari kesalahan tata bahasa leksikal.',
      question: 'Manakah dari keempat kalimat berikut yang menggunakan "like / alike" dan "other / another / others" secara benar?',
      options: [
        {
          id: 'a',
          text: 'Alike conventional solar cells, perovskite panels convert sunlight directly into electricity.',
          explanation: 'Salah: "Alike" adalah predicate adjective (hanya boleh setelah linking verb). Di depan kata benda wajib memakai preposisi "Like".',
        },
        {
          id: 'b',
          text: 'One prototype was tested in Bandung, while others prototypes were evaluated in Surabaya.',
          explanation: 'Salah: karena diikuti kata benda jamak "prototypes", kata sifat penjelas tidak boleh berakhiran -s (wajib "other prototypes" atau "the other prototypes").',
        },
        {
          id: 'c',
          text: 'The research team needs to examine another alternative variables before publishing.',
          explanation: 'Salah: "another" hanya boleh mendampingi kata benda tunggal (another variable), sedangkan "variables" berbentuk jamak.',
        },
        {
          id: 'd',
          text: 'Like earlier trials, one group received mentoring while the other group studied independently.',
          explanation: 'Benar! "Like + noun phrase" di awal kalimat, dan "the other + singular noun" merujuk tepat pada satu kelompok sisanya dari dua kelompok.',
        },
      ],
      correctAnswerId: 'd',
      grammarTip: 'Ingat: Like + Noun (di awal/tengah); A and B are alike (di akhir); other + Plural Noun; others berdiri sendiri tanpa Noun.',
      points: 10,
    },
  ],

  'vocab-02': [
    {
      id: 'ex-v02-1',
      lessonId: 'vocab-02',
      type: 'multiple-choice',
      title: 'Slot Sintaksis Keluarga Kata AWL',
      instruction: 'Pilih bentuk derivasi AWL yang tepat untuk melengkapi subjek kalimat.',
      question: 'A rigorous ________ of the satellite imagery revealed three previously unmapped fault lines.',
      options: [
        { id: 'a', text: 'analysis', explanation: 'Benar! Setelah "A rigorous" dan sebelum preposisi "of", slot kalimat membutuhkan Singular Noun ("analysis").' },
        { id: 'b', text: 'analyze', explanation: '"Analyze" adalah Verb, sehingga tidak dapat menempati posisi kata benda setelah artikel dan kata sifat.' },
        { id: 'c', text: 'analytical', explanation: '"Analytical" adalah Adjective; tanpa kata benda sesudahnya, subjek kalimat menjadi menggantung.' },
        { id: 'd', text: 'analytically', explanation: '"Analytically" adalah Adverb yang menerangkan verba atau adjektiva, bukan objek artikel "A".' },
      ],
      correctAnswerId: 'a',
      grammarTip: 'Pola slot nomina: [Article: A/The] + [Adjective: rigorous] + [NOUN: analysis] + [of...].',
      points: 10,
    },
    {
      id: 'ex-v02-2',
      lessonId: 'vocab-02',
      type: 'multiple-choice',
      title: 'Konversi Phrasal Verb ke Verba Tunggal Akademik (Barron\'s)',
      instruction: 'Pilih pasangan verba formal yang paling presisi untuk menggantikan frasa bercetak tebal.',
      question:
        'Kalimat draf: "Independent auditors were asked to **look into** the budget gap and **cut down on** administrative waste."\nManakah padanan verba tunggal akademik yang mempertahankan makna kalimat secara utuh?',
      options: [
        { id: 'a', text: 'postpone / constitute', explanation: '"Postpone" = put off (menunda); "constitute" = make up (membentuk).' },
        { id: 'b', text: 'precede / proliferate', explanation: '"Precede" = go before (mendahului); "proliferate" = berkembang biak cepat.' },
        { id: 'c', text: 'investigate / curtail', explanation: 'Tepat sekali! "Look into" = investigate (menyelidiki), dan "cut down on" = curtail / reduce (memangkas).' },
        { id: 'd', text: 'corroborate / disseminate', explanation: '"Corroborate" = memperkuat bukti; "disseminate" = menyebarluaskan informasi.' },
      ],
      correctAnswerId: 'c',
      grammarTip: 'Kuasai konversi Barron\'s untuk Reading Synonym & Writing: look into -> investigate, cut down on -> curtail, make up -> constitute.',
      points: 10,
    },
    {
      id: 'ex-v02-3',
      lessonId: 'vocab-02',
      type: 'fill-blank',
      title: 'AWL Verb dalam Konteks Metodologi',
      instruction: 'Isi bagian kosong dengan verba AWL yang tepat.',
      sentence: 'At the outset of the study, the authors [___] clear criteria for selecting rural health clinics.',
      targets: [
        {
          index: 0,
          correctAnswers: ['established', 'defined', 'identified', 'stipulated'],
          hint: 'Verba AWL lampau yang berarti "menetapkan" kriteria atau pedoman',
        },
      ],
      wordBank: ['established', 'did', 'behaved', 'happened'],
      explanation: '"Established criteria / guidelines" adalah kolokasi AWL baku dalam bagian metodologi penelitian.',
      points: 10,
    },
    {
      id: 'ex-v02-4',
      lessonId: 'vocab-02',
      type: 'matching',
      title: 'AWL Word Family & Preposisi Baku',
      instruction: 'Pasangkan ekspresi AWL di kiri dengan fungsi atau kelanjutan gramatikalnya di kanan.',
      pairs: [
        { id: 'wf1', left: 'consistent with', right: 'Selaras atau sejalan dengan temuan sebelumnya' },
        { id: 'wf2', left: 'comprise (aktif)', right: 'Mencakup bagian-bagian langsung TANPA preposisi "of"' },
        { id: 'wf3', left: 'conceptualize', right: 'Verb: merumuskan gagasan menjadi kerangka konsep' },
        { id: 'wf4', left: 'empirical evidence', right: 'Uncountable noun phrase: bukti berbasis pengamatan nyata' },
      ],
      explanation: 'Ketepatan preposisi dan sifat countable/uncountable pada kata AWL membedakan penulis Band 6.5 dari Band 7.5+.',
      points: 15,
    },
  ],

  'vocab-03': [
    {
      id: 'ex-v03-1',
      lessonId: 'vocab-03',
      type: 'multiple-choice',
      title: 'Affect vs Effect dalam Kalimat Kausal',
      instruction: 'Pilih kombinasi kata yang mengisi kedua celah secara gramatikal.',
      question:
        'Prolonged ocean warming directly ________ coral calcification and produces a cascading ________ on reef fish populations.',
      options: [
        { id: 'a', text: 'effects / affect', explanation: 'Terbalik: celah pertama membutuhkan verb "affects" (memengaruhi), dan celah kedua membutuhkan noun "effect".' },
        { id: 'b', text: 'affect / effects', explanation: 'Subjek "Prolonged ocean warming" berbentuk tunggal (uncountable gerund), sehingga verb wajib "affects" (-s), dan setelah "a cascading" wajib tunggal "effect".' },
        { id: 'c', text: 'affection / effective', explanation: '"Affection" berarti rasa kasih sayang, bukan pengaruh ilmiah.' },
        { id: 'd', text: 'affects / effect', explanation: 'Benar! Singular verb "affects" untuk subjek tunggal, diikuti singular noun "effect" (+ preposisi "on").' },
      ],
      correctAnswerId: 'd',
      grammarTip: 'Cek dua hal sekaligus: kelas kata (affect = V, effect = N) dan kesesuaian tunggal/jamak dengan subjek serta artikel "a".',
      points: 10,
    },
    {
      id: 'ex-v03-2',
      lessonId: 'vocab-03',
      type: 'multiple-choice',
      title: 'Kuantitas Countable vs Uncountable (Fewer vs Less)',
      instruction: 'Pilih penentu kuantitas yang tepat untuk melengkapi kalimat akademik.',
      question:
        'Compared with metropolitan hospitals, remote island clinics often operate with ________ specialized equipment and ________ diagnostic staff.',
      options: [
        { id: 'a', text: 'fewer / less', explanation: '"Equipment" adalah uncountable noun sehingga tidak boleh memakai "fewer".' },
        { id: 'b', text: 'less / fewer', explanation: 'Benar! "Equipment" bersifat uncountable (-> less equipment), sedangkan "diagnostic staff / members" dalam kontras jumlah personel terhitung memakai "fewer" (atau less untuk uncountable, fewer untuk unit terhitung).' },
        { id: 'c', text: 'many / much', explanation: 'Konteks kalimat menyoroti keterbatasan klinik terpencil, dan "many equipment" melanggar aturan uncountable.' },
        { id: 'd', text: 'a number of / an amount of', explanation: '"A number of equipment" salah karena equipment tidak dapat dihitung satuan.' },
      ],
      correctAnswerId: 'b',
      grammarTip: 'Less + uncountable noun (less equipment, less research, less time) | Fewer + plural countable units.',
      points: 10,
    },
    {
      id: 'ex-v03-3',
      lessonId: 'vocab-03',
      type: 'multiple-choice',
      title: 'Economic vs Economical',
      instruction: 'Pilih pasangan kata sifat yang tepat sesuai konteks kebijakan dan efisiensi.',
      question:
        'The ministry introduced ________ incentives to accelerate grid modernization while promoting more ________ cooling systems for public buildings.',
      options: [
        { id: 'a', text: 'economic / economical', explanation: 'Benar! "Economic incentives" = insentif di bidang kebijakan ekonomi; "economical cooling systems" = sistem pendingin yang hemat biaya dan energi.' },
        { id: 'b', text: 'economical / economic', explanation: 'Terbalik: sistem pendingin yang hemat energi adalah "economical", bukan "economic".' },
        { id: 'c', text: 'economical / economical', explanation: 'Insentif kebijakan negara berkaitan dengan sistem ekonomi ("economic incentives").' },
        { id: 'd', text: 'economics / economy', explanation: '"Economics" adalah nama ilmu (noun), bukan kata sifat penjelas "incentives".' },
      ],
      correctAnswerId: 'a',
      grammarTip: 'Economic = berkaitan dengan ekonomi makro/kebijakan | Economical = hemat, efisien, tidak boros.',
      points: 10,
    },
    {
      id: 'ex-v03-4',
      lessonId: 'vocab-03',
      type: 'multiple-choice',
      title: 'Makna Akademik Sekunder Kata Sederhana (Longman Reading Skill 11)',
      instruction: 'Tentukan arti kata bercetak tebal berdasarkan konteks ilmiah kalimat, bukan arti kamus dasar.',
      question:
        'Kutipan bacaan: "Although initial trial outcomes appeared promising, several independent epidemiologists still **harbor** reservations regarding the vaccine\'s durability, noting that methodology must remain **sound** across diverse age groups."\n\nApa makna kata **harbor** dan **sound** dalam kutipan di atas?',
      options: [
        { id: 'a', text: 'berlabuh di pelabuhan / mengeluarkan bunyi keras', explanation: 'Jebakan makna harfiah sehari-hari yang sama sekali tidak masuk akal dalam konteks epidemiologi.' },
        { id: 'b', text: 'menyembunyikan kapal / terdengar merdu', explanation: 'Masih terjebak pada arti dasar fisik dari kata harbor dan sound.' },
        { id: 'c', text: 'memendam atau menyimpan (keraguan) / kokoh dan valid secara ilmiah', explanation: 'Tepat sekali! Dalam wacana akademik, "harbor reservations/doubts" berarti menyimpan keraguan, dan "methodologically sound" berarti valid/kokoh secara logika ilmiah.' },
        { id: 'd', text: 'membangun gedung / cukup sehat untuk berlayar', explanation: 'Tidak sesuai dengan kolokasi "reservations" dan "methodology".' },
      ],
      correctAnswerId: 'c',
      grammarTip: 'Selalu uji substitusi makna ke dalam kalimat bacaan ketika soal kosakata menanyakan kata sehari-hari seperti harbor, sound, school, crop, atau stores.',
      points: 10,
    },
    {
      id: 'ex-v03-5',
      lessonId: 'vocab-03',
      type: 'matching',
      title: 'Pasangkan Kata Rawan Tertukar & Makna Sekunder',
      instruction: 'Cocokkan setiap kata atau frasa dengan definisi akademiknya yang presisi.',
      pairs: [
        { id: 'cwp1', left: 'imply vs infer', right: 'Penulis menyiratkan isyarat vs pembaca menarik kesimpulan' },
        { id: 'cwp2', left: 'discrete stages', right: 'Tahapan-tahapan yang terpisah jelas satu sama lain' },
        { id: 'cwp3', left: 'a school of thought', right: 'Aliran atau mazhab pemikiran di kalangan ilmuwan' },
        { id: 'cwp4', left: 'internal fat stores', right: 'Cadangan lemak yang tersimpan di dalam tubuh organisme' },
      ],
      explanation: 'Membedakan confusables dan makna sekunder kata sederhana mencegah kehilangan poin sia-sia di IELTS & TOEFL Reading.',
      points: 15,
    },
  ],

  'vocab-04': [
    {
      id: 'ex-v04-1',
      lessonId: 'vocab-04',
      type: 'multiple-choice',
      title: 'Posisi Pronoun pada Separable vs Inseparable Phrasal Verbs',
      instruction: 'Pilih kalimat yang mematuhi kaidah penempatan kata ganti (pronoun) secara baku.',
      question: 'Manakah kalimat berikut yang 100% benar secara sintaksis untuk laporan penelitian formal?',
      options: [
        {
          id: 'a',
          text: 'Once confounding variables are identified, researchers must rule out them systematically.',
          explanation: 'Salah: "rule out" adalah separable phrasal verb; pronoun "them" wajib diletakkan di tengah ("rule them out").',
        },
        {
          id: 'b',
          text: 'Once confounding variables are identified, researchers must rule them out before looking into the primary hypothesis.',
          explanation: 'Benar! Pronoun "them" disisipkan dengan tepat pada separable verb ("rule them out"), dan objek ditempatkan setelah preposisi pada inseparable verb ("looking into the primary hypothesis").',
        },
        {
          id: 'c',
          text: 'The audit committee promised to look the discrepancy into before Friday.',
          explanation: 'Salah: "look into" bersifat inseparable; objek tidak boleh membelah verb dan preposisi.',
        },
        {
          id: 'd',
          text: 'Contamination could not be ruled by the laboratory technicians.',
          explanation: 'Salah: dalam kalimat pasif, partikel "out" pada "ruled out" tidak boleh dihilangkan.',
        },
      ],
      correctAnswerId: 'b',
      grammarTip: 'Hukum Pronoun: Separable wajib di tengah ("carry it out", "rule them out"); Inseparable wajib di belakang ("look into it", "account for them").',
      points: 10,
    },
    {
      id: 'ex-v04-2',
      lessonId: 'vocab-04',
      type: 'multiple-choice',
      title: 'Memilih Phrasal Verb untuk Proporsi & Kausalitas Data',
      instruction: 'Pilih phrasal verb yang paling tepat untuk melengkapi analisis grafik dan penyebabnya.',
      question:
        'Geothermal and hydro stations ________ nearly 60% of the island\'s clean electricity, a success that largely ________ decades of consistent public investment.',
      options: [
        { id: 'a', text: 'phase out / rules out', explanation: '"Phase out" = menghapus bertahap; "rules out" = menyingkirkan kemungkinan (berlawanan dengan makna kalimat).' },
        { id: 'b', text: 'narrow down / puts off', explanation: '"Narrow down" = mempersempit pilihan; "puts off" = menunda.' },
        { id: 'c', text: 'turn down / boils down', explanation: '"Turn down" = menolak/mengecilkan; "boils down" wajib diikuti preposisi "to".' },
        { id: 'd', text: 'account for / stems from', explanation: 'Tepat sekali! "Account for" menyatakan porsi persentase (60%), dan "stems from" menyatakan akar penyebab keberhasilan tersebut.' },
      ],
      correctAnswerId: 'd',
      grammarTip: '"Account for + [persentase]" adalah frasa emas IELTS Writing Task 1; "stem from + [akar sebab]" adalah frasa emas Task 2.',
      points: 10,
    },
    {
      id: 'ex-v04-3',
      lessonId: 'vocab-04',
      type: 'matching',
      title: 'Phrasal Verbs dalam Konteks Akademik',
      instruction: 'Pasangkan setiap phrasal verb dengan definisi fungsionalnya.',
      pairs: [
        { id: 'pv1', left: 'account for', right: 'Menyumbang porsi data tertentu atau menjelaskan penyebab' },
        { id: 'pv2', left: 'rule out', right: 'Menyingkirkan suatu kemungkinan atau hipotesis' },
        { id: 'pv3', left: 'phase out', right: 'Menghentikan penggunaan sistem lama secara bertahap' },
        { id: 'pv4', left: 'boil down to', right: 'Bermuara pada satu faktor penentu paling mendasar' },
      ],
      explanation: 'Keempat phrasal verbs ini muncul sangat rutin dalam kuliah kampus TOEFL dan bacaan analitis IELTS.',
      points: 15,
    },
    {
      id: 'ex-v04-4',
      lessonId: 'vocab-04',
      type: 'fill-blank',
      title: 'Melanjutkan Riset Terdahulu',
      instruction: 'Lengkapi kalimat pembuka jurnal berikut dengan phrasal verb yang tepat.',
      sentence: 'This longitudinal inquiry [___] the foundational fieldwork of Kusuma (2021) by expanding the sample to twelve coastal cities.',
      targets: [
        {
          index: 0,
          correctAnswers: ['builds on', 'draws on', 'expands on'],
          hint: 'Phrasal verb dengan preposisi "on" yang berarti mengembangkan karya sebelumnya',
        },
      ],
      wordBank: ['builds on', 'makes on', 'puts off', 'rules out'],
      explanation: '"Builds on" (mengembangkan di atas fondasi sebelumnya) dan "draws on" (memanfaatkan) adalah ekspresi standar tinjauan pustaka.',
      points: 10,
    },
  ],

  'vocab-05': [
    {
      id: 'ex-v05-1',
      lessonId: 'vocab-05',
      type: 'multiple-choice',
      title: 'Prefiks Polaritas & Jebakan Adjective Berakhiran -ly (Longman Skill 49)',
      instruction: 'Pilih analisis makna dan kelas kata yang 100% akurat.',
      question:
        'Dalam kalimat "Subsidizing private highways proved counterproductive and costly", apakah makna "counterproductive" dan apakah kelas kata "costly"?',
      options: [
        {
          id: 'a',
          text: 'Menghasilkan dampak yang berlawanan dari tujuan semula; "costly" adalah Adjective (kata sifat).',
          explanation: 'Benar! Prefiks "counter-" berarti berlawanan arah, dan "costly" (cost + -ly, Noun + -ly) adalah Adjective yang setara secara paralel dengan "counterproductive" setelah linking verb "proved".',
        },
        {
          id: 'b',
          text: 'Sangat produktif melebihi target; "costly" adalah Adverb (kata keterangan).',
          explanation: 'Salah pada kedua poin: "counter-" berarti berlawanan (bukan sangat), dan "costly" adalah Adjective, bukan Adverb.',
        },
        {
          id: 'c',
          text: 'Kurang produktif karena kekurangan dana; "costly" adalah Verb.',
          explanation: 'Makna "kurang" diwakili prefiks "under-", dan "costly" bukan kata kerja.',
        },
        {
          id: 'd',
          text: 'Produktif kembali setelah diulang; "costly" adalah Noun.',
          explanation: 'Makna "kembali" diwakili prefiks "re-", dan "costly" berfungsi sebagai Adjective.',
        },
      ],
      correctAnswerId: 'a',
      grammarTip: 'Hafalkan kata sifat berakhiran -ly (Noun + -ly = Adjective): costly, likely, timely, daily, elderly, lonely, friendly.',
      points: 10,
    },
    {
      id: 'ex-v05-2',
      lessonId: 'vocab-05',
      type: 'multiple-choice',
      title: 'Akar Kata Klasik & Slot C-Test (TOEFL 2026 Complete the Words)',
      instruction: 'Gunakan analisis akar kata Latin dan slot tata bahasa untuk melengkapi kalimat.',
      question:
        'Perhatikan kalimat rumpang bergaya C-Test: "New archaeological findings directly contra_____ the traditional chronology and undermine the cred_______ of earlier colonial records."\nPasangan kata utuh manakah yang tepat mengisi kedua slot tersebut?',
      options: [
        {
          id: 'a',
          text: 'contradiction (Noun) dan credible (Adjective)',
          explanation: 'Salah kelas kata: setelah subjek jamak "findings" dibutuhkan plural verb ("contradict"), dan setelah artikel "the ... of" dibutuhkan Noun ("credibility").',
        },
        {
          id: 'b',
          text: 'contradict (Verb: mengatakan hal berlawanan) dan credibility (Noun: tingkat keterpercayaan)',
          explanation: 'Tepat sekali! Subjek jamak "findings" membutuhkan base/plural verb "contradict" (contra + dict), sedangkan slot "the [___] of" membutuhkan kata benda abstrak "credibility" (cred + -ibility).',
        },
        {
          id: 'c',
          text: 'contradictory (Adjective) dan credulous (Adjective)',
          explanation: 'Tanpa kata kerja utama, klausa pertama kehilangan finite verb; "credulous" juga bukan kata benda.',
        },
        {
          id: 'd',
          text: 'contradicted (Past) dan credibly (Adverb)',
          explanation: 'Paralelisme dengan present verb "and undermine" menuntut present plural "contradict", dan "the ... of" menuntut Noun, bukan Adverb "-ly".',
        },
      ],
      correctAnswerId: 'b',
      grammarTip: 'Strategi C-Test: kunci dulu kelas katanya dari kata sekitar (subjek jamak + paralelisme "and undermine" -> Verb; "the ___ of" -> Noun), lalu lengkapi akar katanya.',
      points: 10,
    },
    {
      id: 'ex-v05-3',
      lessonId: 'vocab-05',
      type: 'matching',
      title: 'Dekode Akar Kata & Sufiks Kelas Kata',
      instruction: 'Pasangkan setiap kata akademik dengan bedah morfologi dan kelas katanya.',
      pairs: [
        { id: 'sf1', left: 'unprecedented (Adj)', right: 'un- (tidak) + preced (mendahului) -> belum pernah terjadi sebelumnya' },
        { id: 'sf2', left: 'cumulative (Adj)', right: 'Bertambah secara bertumpuk/akumulatif dari waktu ke waktu (-ive)' },
        { id: 'sf3', left: 'quantify (Verb)', right: 'Mengukur atau menyatakan sesuatu ke dalam angka (-ify)' },
        { id: 'sf4', left: 'demography (Noun)', right: 'demos (penduduk) + graph (mencatat) -> studi statistik populasi' },
      ],
      explanation: 'Memadukan pengenalan akar kata Yunani/Latin dengan sufiks kelas kata mempercepat pemahaman bacaan padat.',
      points: 15,
    },
  ],
};

