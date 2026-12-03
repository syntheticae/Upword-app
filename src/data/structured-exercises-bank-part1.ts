import type { FourLayerExplanation, QuizQuestionItem } from "../types";

export interface RawFourLayerQuestion {
  id: string;
  topicId: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  formula: string;
  forbiddenRule: string;
  sentenceAnatomy: string;
  optionReasons: [string, string, string, string];
  productionSafe?: boolean;
  productionCue?: string;
  acceptedAnswers?: string[];
}

export function hydrateRawQuestion(raw: RawFourLayerQuestion, categoryLabel: string): QuizQuestionItem {
  const correctAnswer = raw.options[raw.correctIndex];
  const fourLayer: FourLayerExplanation = {
    formula: raw.formula,
    forbiddenRule: raw.forbiddenRule,
    sentenceAnatomy: raw.sentenceAnatomy,
    optionBreakdown: raw.options.map((opt, idx) => ({
      option: opt,
      isCorrect: idx === raw.correctIndex,
      reason: raw.optionReasons[idx],
    })),
  };
  return {
    id: raw.id,
    topicId: raw.topicId,
    category: categoryLabel,
    question: raw.question,
    options: [...raw.options],
    correctAnswer,
    explanation: `${raw.formula} ${raw.forbiddenRule}`,
    fourLayer,
    ...(raw.productionSafe !== undefined ? { productionSafe: raw.productionSafe } : {}),
    ...(raw.productionCue ? { productionCue: raw.productionCue } : {}),
    ...(raw.acceptedAnswers?.length ? { acceptedAnswers: [...raw.acceptedAnswers] } : {}),
  };
}

export const STRUCTURED_BANK_PART1: RawFourLayerQuestion[] = [
  {
    "id": "q01-1",
    "topicId": "ex-zero-pronouns-tobe",
    "question": "My younger sister _____ very enthusiastic about learning phonetics.",
    "options": [
      "does",
      "be",
      "are",
      "is"
    ],
    "correctIndex": 3,
    "formula": "Kalimat Nominal Tunggal: Subject (She/It/Tunggal) + is + Adjective (ANA).",
    "forbiddenRule": "Hindari memakai 'does' di depan Adjective ('very enthusiastic') dan hindari menulis 'be' telanjang tanpa modal.",
    "sentenceAnatomy": "[My younger sister] (Subjek tunggal = She) + [is] (To Be) + [very enthusiastic] (Adjective).",
    "optionReasons": [
      "Salah: 'does' adalah auxiliary untuk kata kerja aktif (V1), bukan kata sifat.",
      "Salah: 'be' tidak bisa menjadi verb utama tanpa modal seperti 'will/must'.",
      "Salah: 'are' khusus untuk subjek jamak atau 'You/We/They'.",
      "Tepat: 'is' menghubungkan subjek tunggal 'My younger sister' dengan kata sifat 'enthusiastic'."
    ],
    "productionSafe": true,
    "productionCue": "Kata kerja penghubung (to be) untuk subjek tunggal sekarang"
  },
  {
    "id": "q01-2",
    "topicId": "ex-zero-pronouns-tobe",
    "question": "Choose the grammatically CORRECT sentence.",
    "options": [
      "I am agree with the committee's proposal.",
      "I agree with the committee's proposal.",
      "I agreeing with the committee's proposal.",
      "I am agrees with the committee's proposal."
    ],
    "correctIndex": 1,
    "formula": "Kalimat Verbal Present Simple: Subject (I/You/We/They) + V1 murni (tanpa To Be).",
    "forbiddenRule": "Hindari menaruh To Be (am/is/are) di depan Verb 1 aktif seperti 'agree', 'work', atau 'go'!",
    "sentenceAnatomy": "[I] (Subjek) + [agree] (Verb 1 aktif) + [with the committee's proposal] (Frasa preposisi).",
    "optionReasons": [
      "Tidak tepat: 'am' tidak boleh bertemu Verb 1 'agree'.",
      "Tepat: 'agree' adalah kata kerja aktif, sehingga langsung mengikuti subjek 'I' tanpa 'am'.",
      "Salah: V-ing ('agreeing') tidak bisa menjadi Finite Verb tanpa To Be, dan 'agree' juga stative verb.",
      "Salah: selain terlarang memakai 'am + V1', subjek 'I' juga tidak memakai akhiran -s."
    ]
  },
  {
    "id": "q01-3",
    "topicId": "ex-zero-pronouns-tobe",
    "question": "_____ and I were assigned to prepare the opening presentation.",
    "options": [
      "Herself",
      "Hers",
      "Her",
      "She"
    ],
    "correctIndex": 3,
    "formula": "Posisi Subjek (sebelum Verb 'were') wajib menggunakan Subject Pronoun: I, you, we, they, he, she, it.",
    "forbiddenRule": "Hindari memakai Object Pronoun ('Her/Me/Him') di posisi Subjek depan meskipun digabung dengan 'and'!",
    "sentenceAnatomy": "[She and I] (Compound Subject -> jamak) + [were assigned] (Passive Verb).",
    "optionReasons": [
      "Salah: Reflexive 'Herself' tidak boleh berdiri sebagai subjek kalimat.",
      "Salah: 'Hers' adalah Possessive Pronoun (miliknya), bukan subjek orang.",
      "Salah: 'Her' adalah Object Pronoun atau Possessive Adjective, tidak boleh menjadi Subjek.",
      "Tepat: 'She' adalah Subject Pronoun yang sejajar dengan 'I' di depan kata kerja 'were'."
    ]
  },
  {
    "id": "q01-4",
    "topicId": "ex-zero-pronouns-tobe",
    "question": "Both of the laboratory microscopes _____ calibrated yesterday morning.",
    "options": [
      "were",
      "is",
      "was",
      "are"
    ],
    "correctIndex": 0,
    "formula": "Kalimat Nominal/Pasif Lampau Jamak: Plural Subject + were + Complement/V3 (penanda 'yesterday').",
    "forbiddenRule": "Hindari memakai 'was' untuk subjek jamak ('Both of...') dan hindari memakai 'are' untuk waktu lampau 'yesterday'.",
    "sentenceAnatomy": "[Both of the laboratory microscopes] (Subjek jamak) + [were calibrated] (Past Passive) + [yesterday morning] (Waktu lampau).",
    "optionReasons": [
      "Tepat: 'Both' bermakna dua (jamak) dan 'yesterday' menandakan lampau -> 'were'.",
      "Salah: 'is' untuk tunggal masa sekarang.",
      "Salah: 'was' hanya untuk subjek tunggal (I/He/She/It).",
      "Salah: 'are' untuk masa sekarang, bertabrakan dengan 'yesterday'."
    ]
  },
  {
    "id": "q01-5",
    "topicId": "ex-zero-pronouns-tobe",
    "question": "Why _____ the conference rooms still locked right now?",
    "options": [
      "does",
      "is",
      "are",
      "do"
    ],
    "correctIndex": 2,
    "formula": "Pertanyaan Nominal: Question Word + am/is/are + Subject + Adjective/Participle.",
    "forbiddenRule": "Hindari memakai 'do/does' bila predikatnya adalah kata sifat/keadaan ('locked'), bukan kata kerja aksi V1.",
    "sentenceAnatomy": "[Why] (QW) + [are] (To Be jamak) + [the conference rooms] (Subjek jamak) + [still locked] (Adjective/State).",
    "optionReasons": [
      "Salah: 'does' untuk subjek tunggal verbal, bukan nominal jamak.",
      "Salah: 'is' untuk subjek tunggal, sedangkan 'rooms' jamak.",
      "Tepat: subjek jamak 'rooms' + kondisi 'locked' + waktu 'right now' menuntut 'are'.",
      "Salah: 'do' butuh kata kerja dasar V1, sedangkan 'locked' di sini menyatakan kondisi (terkunci)."
    ]
  },
  {
    "id": "q01-6",
    "topicId": "ex-zero-pronouns-tobe",
    "question": "My colleagues _____ at the Bandung branch every Tuesday.",
    "options": [
      "is",
      "work",
      "works",
      "are work"
    ],
    "correctIndex": 1,
    "formula": "Verbal Present Simple Jamak: Plural Subject (They) + V1 murni (tanpa -s dan tanpa To Be).",
    "forbiddenRule": "Hindari menulis 'are work' (To Be + V1) dan hindari menambah -s pada subjek jamak 'colleagues'.",
    "sentenceAnatomy": "[My colleagues] (Jamak = They) + [work] (V1 aktif) + [every Tuesday] (Rutinitas).",
    "optionReasons": [
      "Salah: 'is' untuk tunggal dan tidak cocok karena kalimat ini ada pilihan kata kerja aksi 'work'.",
      "Tepat: subjek jamak 'My colleagues' langsung memakai V1 murni 'work'.",
      "Salah: akhiran -s ('works') hanya untuk subjek tunggal He/She/It.",
      "Tidak tepat: To Be 'are' dilarang keras bertemu langsung dengan V1 'work'."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: work (Simple Present jamak)"
  },
  {
    "id": "q01-7",
    "topicId": "ex-zero-pronouns-tobe",
    "question": "Neither the train nor the buses _____ late, so we _____ ready on schedule.",
    "options": [
      "are / are",
      "is / am",
      "was / are",
      "were / is"
    ],
    "correctIndex": 0,
    "formula": "Subjek terdekat 'the buses' (jamak) + Adjective 'late' -> 'are'; subjek 'we' + Adjective 'ready' -> 'are'.",
    "forbiddenRule": "Hindari meninggalkan kalimat nominal tanpa To Be atau memakai To Be tunggal untuk subjek jamak 'buses' dan 'we'.",
    "sentenceAnatomy": "[the buses] (Jamak) + [are] + [late], so [we] (Jamak) + [are] + [ready].",
    "optionReasons": [
      "Tepat: 'the buses' jamak -> 'are', dan 'we' jamak -> 'are' dalam konteks sekarang.",
      "Salah: 'is' tidak cocok dengan 'buses' dan 'am' khusus untuk 'I'.",
      "Salah: 'was' tunggal dan lampau, tidak cocok dengan 'the buses' (jamak) maupun 'are' (present).",
      "Salah: 'we' tidak pernah berpasangan dengan 'is'."
    ],
    "productionSafe": false
  },
  {
    "id": "q02-1",
    "topicId": "ex-zero-aux-do-have",
    "question": "The new intern doesn't _____ how to calibrate the audio interface yet.",
    "options": [
      "knows",
      "knowing",
      "knew",
      "know"
    ],
    "correctIndex": 3,
    "formula": "Negatif Present Simple: Subject + doesn't / don't + V1 MURNI (Bare Infinitive).",
    "forbiddenRule": "Hindari menambahkan -s/-es ('knows') atau V2 ('knew') setelah operator 'doesn't'!",
    "sentenceAnatomy": "[The new intern] (Tunggal) + [doesn't] (Operator sudah membawa -s) + [know] (V1 murni).",
    "optionReasons": [
      "Tidak tepat: akhiran -s sudah diserap oleh 'doesn't', sehingga 'knows' membuat double inflection.",
      "Salah: V-ing tidak bisa berdiri langsung setelah 'doesn't'.",
      "Salah: 'knew' adalah bentuk lampau V2, dilarang setelah 'doesn't'.",
      "Tepat: setelah do/does/did selalu kembali ke bentuk dasar V1 'know'."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: know (setelah doesn't -> V1 murni)"
  },
  {
    "id": "q02-2",
    "topicId": "ex-zero-aux-do-have",
    "question": "Did the external auditor _____ every invoice before signing the report?",
    "options": [
      "verified",
      "verify",
      "verifying",
      "verifies"
    ],
    "correctIndex": 1,
    "formula": "Tanya Lampau Verbal: Did + Subject + V1 Murni.",
    "forbiddenRule": "Hindari memakai V2 ('verified') ketika operator lampau 'Did' sudah ada di awal kalimat!",
    "sentenceAnatomy": "[Did] (Penanda Past) + [the external auditor] (Subjek) + [verify] (V1 murni).",
    "optionReasons": [
      "Salah: 'verified' adalah V2; bentuk lampau sudah diwakili oleh 'Did'.",
      "Tepat: setelah 'Did', kata kerja wajib kembali ke V1 dasar 'verify'.",
      "Salah: 'verifying' memerlukan To Be (was/were), bukan 'Did'.",
      "Salah: 'verifies' adalah V1+s untuk kalimat positif tunggal."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: verify (setelah Did -> V1 murni)"
  },
  {
    "id": "q02-3",
    "topicId": "ex-zero-aux-do-have",
    "question": "My supervisor _____ two international conferences to attend this month.",
    "options": [
      "is having",
      "having",
      "has",
      "have"
    ],
    "correctIndex": 2,
    "formula": "Kepemilikan / Kewajiban Tunggal: He/She/It/Tunggal + has + Noun.",
    "forbiddenRule": "Hindari memakai 'have' untuk subjek tunggal orang ketiga dan hindari memakai 'is having' untuk makna kepemilikan tetap.",
    "sentenceAnatomy": "[My supervisor] (Tunggal = He/She) + [has] (Verb kepemilikan) + [two international conferences] (Objek).",
    "optionReasons": [
      "Salah: 'have' bermakna memiliki adalah stative verb, tidak dipakai dalam Continuous.",
      "Salah: 'having' bukan Finite Verb.",
      "Tepat: subjek tunggal 'My supervisor' wajib memakai 'has'.",
      "Salah: 'have' hanya untuk I/You/We/They atau setelah modal/do/does."
    ]
  },
  {
    "id": "q02-8",
    "topicId": "ex-zero-aux-do-have",
    "question": "The campus shuttle bus _____ from the north gate every twenty minutes.",
    "options": [
      "departs",
      "depart",
      "departing",
      "is depart"
    ],
    "correctIndex": 0,
    "formula": "Simple Present Subjek Tunggal (He/She/It/Singular Noun) + V1-s/es untuk jadwal rutin.",
    "forbiddenRule": "Hindari lupa akhiran '-s' pada subjek tunggal ('bus') dan hindari menaruh To Be 'is' sebelum V1 ('is depart').",
    "sentenceAnatomy": "[The campus shuttle bus] (Tunggal = It) + [departs] (V1+s) + [every twenty minutes] (Rutinitas).",
    "optionReasons": [
      "Tepat: subjek tunggal 'The campus shuttle bus' membutuhkan akhiran -s ('departs').",
      "Salah: 'depart' tanpa -s khusus untuk subjek jamak atau I/You/We/They.",
      "Salah: V-ing tanpa To Be bukan Finite Verb utama kalimat.",
      "Tidak tepat: To Be 'is' dilarang bertemu langsung dengan kata kerja dasar V1."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: depart (Simple Present subjek tunggal)"
  },
  {
    "id": "q02-9",
    "topicId": "ex-zero-aux-do-have",
    "question": "My cousin _____ acoustic engineering at a public university in Surabaya.",
    "options": [
      "study",
      "studies",
      "studying",
      "is study"
    ],
    "correctIndex": 1,
    "formula": "Ejaan Simple Present Konsonan + y: study -> studies (untuk subjek tunggal He/She/It).",
    "forbiddenRule": "Hindari membiarkan V1 tanpa -es pada subjek tunggal ('My cousin') atau menggabungkan 'is' dengan V1.",
    "sentenceAnatomy": "[My cousin] (Tunggal = He/She) + [studies] (V1+ies) + [acoustic engineering].",
    "optionReasons": [
      "Salah: subjek tunggal 'My cousin' menuntut bentuk V1+s/es.",
      "Tepat: konsonan 'd' + 'y' berubah menjadi '-ies' -> 'studies'.",
      "Salah: 'studying' tanpa To Be tidak bisa menjadi predikat utama.",
      "Tidak tepat: 'is' dilarang diletakkan langsung di depan V1 'study'."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: study (subjek tunggal, konsonan + y)"
  },
  {
    "id": "q02-10",
    "topicId": "ex-zero-aux-do-have",
    "question": "_____ your classmates usually review flashcards before the morning lecture?",
    "options": [
      "Does",
      "Are",
      "Do",
      "Is"
    ],
    "correctIndex": 2,
    "formula": "Pertanyaan Verbal Present Simple Jamak: Do + Plural Subject ('your classmates') + V1 ('review')?",
    "forbiddenRule": "Hindari memakai 'Does' untuk subjek jamak dan hindari memakai 'Are/Is' di depan kata kerja dasar V1 ('review').",
    "sentenceAnatomy": "[Do] (Operator jamak) + [your classmates] (Subjek jamak) + [usually review] (V1 aktif).",
    "optionReasons": [
      "Salah: 'Does' khusus untuk subjek tunggal He/She/It.",
      "Salah: 'Are' tidak boleh berpasangan dengan V1 aktif 'review'.",
      "Tepat: subjek jamak 'your classmates' + V1 'review' menuntut operator 'Do'.",
      "Salah: 'Is' tunggal dan tidak boleh bertemu V1 'review'."
    ]
  },
  {
    "id": "q02-11",
    "topicId": "ex-zero-aux-do-have",
    "question": "The technician didn't _____ the damaged projector cable yesterday afternoon.",
    "options": [
      "replaces",
      "replaced",
      "replacing",
      "replace"
    ],
    "correctIndex": 3,
    "formula": "Negatif Lampau Verbal: Subject + didn't + V1 Murni (tanpa -ed dan tanpa -s).",
    "forbiddenRule": "Hindari memakai V2 ('replaced') setelah 'didn't' karena tanda lampau sudah dibawa oleh 'didn't'!",
    "sentenceAnatomy": "[The technician] + [didn't] (Past operator) + [replace] (V1 murni) + [yesterday afternoon].",
    "optionReasons": [
      "Salah: akhiran -s tidak pernah muncul setelah 'didn't'.",
      "Tidak tepat: 'didn't replaced' menggandakan tanda lampau; wajib kembali ke V1.",
      "Salah: V-ing tidak sah setelah 'didn't'.",
      "Tepat: setelah 'didn't', kata kerja utama wajib kembali ke V1 polos 'replace'."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: replace (setelah didn't -> V1 murni)"
  },
  {
    "id": "q03-1",
    "topicId": "ex-zero-5w1h-word-order",
    "question": "Excuse me, _____ the nearest shuttle bus stop located?",
    "options": [
      "where is",
      "where do",
      "where",
      "where does"
    ],
    "correctIndex": 0,
    "formula": "Direct Question Nominal: Question Word (Where) + To Be (is/are) + Subject + Adjective/Participle ('located').",
    "forbiddenRule": "Hindari menghilangkan To Be ('where the stop located?') dan hindari memakai 'does' sebelum participle 'located'.",
    "sentenceAnatomy": "[Where] (QW) + [is] (To Be) + [the nearest shuttle bus stop] (Subjek tunggal) + [located] (Complement).",
    "optionReasons": [
      "Tepat: subjek tunggal + 'located' membutuhkan To Be 'is' setelah 'where'.",
      "Salah: 'do' untuk subjek jamak verbal.",
      "Salah: pertanyaan langsung tidak boleh tanpa auxiliary/To Be.",
      "Salah: 'does' hanya dipakai sebelum V1 aktif, bukan kata sifat/pasif 'located'."
    ],
    "productionSafe": false
  },
  {
    "id": "q03-2",
    "topicId": "ex-zero-5w1h-word-order",
    "question": "Could you please tell me _____?",
    "options": [
      "what time is the library close",
      "what time does the library close",
      "what time closes the library",
      "what time the library closes"
    ],
    "correctIndex": 3,
    "formula": "Embedded Question (Tanya Tidak Langsung): Intro ('Could you tell me') + QW + Subject + Verb (urutan kalimat berita!).",
    "forbiddenRule": "Hindari membalik Auxiliary + Subject ('does the library close') di dalam embedded question!",
    "sentenceAnatomy": "[Could you please tell me] (Induk) + [what time] (QW) + [the library] (S) + [closes] (V).",
    "optionReasons": [
      "Salah: 'is' dilarang bertemu V1 'close'.",
      "Salah: membalik 'does + S' hanya sah untuk direct question berdiri sendiri.",
      "Salah: membalik Verb sebelum Subject ('closes the library') tidak gramatikal.",
      "Tepat: setelah frasa pembuka, urutan kembali normal (Subject 'the library' + Verb 'closes')."
    ],
    "productionSafe": false
  },
  {
    "id": "q03-3",
    "topicId": "ex-zero-5w1h-word-order",
    "question": "How often _____ the committee review the scholarship guidelines?",
    "options": [
      "is",
      "do",
      "does",
      "has"
    ],
    "correctIndex": 2,
    "formula": "Direct Question Verbal Tunggal: QW ('How often') + does + Singular Subject + V1 ('review').",
    "forbiddenRule": "Hindari memakai 'is' di depan V1 'review' atau 'has' di depan V1 (has butuh V3).",
    "sentenceAnatomy": "[How often] (QW) + [does] (Aux tunggal) + [the committee] (Subjek tunggal) + [review] (V1).",
    "optionReasons": [
      "Salah: To Be 'is' dilarang bertemu V1 'review'.",
      "Salah: 'do' untuk subjek jamak.",
      "Tepat: 'the committee' adalah satu kesatuan tunggal dan 'review' adalah V1 -> wajib 'does'.",
      "Salah: 'has' membutuhkan V3 ('reviewed'), bukan V1 'review'."
    ]
  },
  {
    "id": "q03-4",
    "topicId": "ex-zero-5w1h-word-order",
    "question": "The architect designed _____ for the riverside campus.",
    "options": [
      "a building modern glass",
      "a modern glass building",
      "a glass modern building",
      "building modern a glass"
    ],
    "correctIndex": 1,
    "formula": "Urutan Frasa Benda Inggris (MD): Determiner ('a') + Age/Opinion ('modern') + Material ('glass') + Noun ('building').",
    "forbiddenRule": "Hindari menaruh Noun di depan Adjective seperti pola bahasa Indonesia ('building modern')!",
    "sentenceAnatomy": "[a] (Article) + [modern] (Age) + [glass] (Material) + [building] (Head Noun).",
    "optionReasons": [
      "Salah: menaruh head noun 'building' di depan kata sifat mengikuti pola DM Indonesia.",
      "Tepat: urutannya tepat: Determiner + Age ('modern') + Material ('glass') + Noun ('building').",
      "Salah: Material ('glass') harus lebih dekat ke Noun daripada Age ('modern').",
      "Salah: posisi article 'a' tidak boleh berada di tengah frasa benda."
    ],
    "productionSafe": false
  },
  {
    "id": "q03-5",
    "topicId": "ex-zero-5w1h-word-order",
    "question": "I have no idea why _____ the final interview invitation.",
    "options": [
      "was Raka decline",
      "Raka declined",
      "declined Raka",
      "did Raka decline"
    ],
    "correctIndex": 1,
    "formula": "Noun Clause / Embedded Question: 'I have no idea' + why + Subject + Verb.",
    "forbiddenRule": "Hindari menggunakan 'did + S + V1' setelah 'I have no idea why' karena ini kalimat berita, bukan pertanyaan langsung.",
    "sentenceAnatomy": "[I have no idea] + [why] (Connector) + [Raka] (Subjek) + [declined] (V2).",
    "optionReasons": [
      "Salah: 'was' tidak boleh bertemu V1 'decline' dan susunannya terbalik.",
      "Tepat: urutan normal Subject ('Raka') + Verb ('declined').",
      "Salah: membalik V + S tidak valid di sini.",
      "Salah: urutan inversi tanya 'did Raka decline' dilarang dalam anak kalimat."
    ],
    "productionSafe": false
  },
  {
    "id": "q03-6",
    "topicId": "ex-zero-5w1h-word-order",
    "question": "_____ designed the solar filtration system for this village?",
    "options": [
      "Who did",
      "Who was",
      "Who",
      "Whom"
    ],
    "correctIndex": 2,
    "formula": "Subject Question: Ketika 'Who/What' menanyakan SUBJEK pelaku, langsung diikuti Verb tanpa do/does/did!",
    "forbiddenRule": "Hindari menyelipkan 'did' tepat sebelum V2 ('Who did designed?') pada pertanyaan subjek!",
    "sentenceAnatomy": "[Who] (Menanyakan Subjek) + [designed] (V2) + [the solar filtration system] (Objek).",
    "optionReasons": [
      "Tidak tepat: 'did' tidak boleh bertemu V2 'designed', dan pertanyaan subjek tidak butuh 'did'.",
      "Salah: 'Who was designed' bermakna pasif ('Siapa yang dirancang?'), maknanya keliru.",
      "Tepat: 'Who' langsung berfungsi sebagai subjek dari kata kerja 'designed'.",
      "Salah: 'Whom' hanya untuk posisi objek, bukan subjek."
    ]
  },
  {
    "id": "q03-7",
    "topicId": "ex-zero-5w1h-word-order",
    "question": "How _____ does it take to travel from Yogyakarta to Semarang by train?",
    "options": [
      "much",
      "many",
      "far",
      "long"
    ],
    "correctIndex": 3,
    "formula": "Durasi Waktu Perjalanan: How long + does it take + to V1?",
    "forbiddenRule": "Hindari memakai 'How much' (harga/kuantitas) atau 'How far' (jarak km) ketika kata kerjanya adalah 'take' (durasi waktu).",
    "sentenceAnatomy": "[How long] (Durasi) + [does it take] + [to travel...].",
    "optionReasons": [
      "Salah: 'How much' menanyakan harga atau jumlah tak terhitung.",
      "Salah: 'How many' wajib diikuti benda jamak yang bisa dihitung.",
      "Salah: 'How far' menanyakan jarak ('How far is it?'), bukan durasi ('take').",
      "Tepat: 'How long does it take' adalah kolokasi baku untuk menanyakan lama waktu."
    ],
    "productionSafe": true,
    "productionCue": "Kolokasi durasi waktu: How ___ does it take?"
  },
  {
    "id": "q04-1",
    "topicId": "ex-pos-noun-countability",
    "question": "The consultant provided _____ valuable advice before we signed the contract.",
    "options": [
      "many",
      "a great deal of",
      "a",
      "several"
    ],
    "correctIndex": 1,
    "formula": "Uncountable Noun (advice, information, research, equipment) hanya boleh dipasangkan dengan much / a little / a great deal of / some.",
    "forbiddenRule": "Hindari memakai 'a/an', 'many', atau 'several' untuk Uncountable Noun seperti 'advice'!",
    "sentenceAnatomy": "[a great deal of] (Quantifier Uncountable) + [valuable advice] (Uncountable Noun).",
    "optionReasons": [
      "Salah: 'many' khusus untuk Countable Plural Noun.",
      "Tepat: 'a great deal of' adalah quantifier resmi untuk Uncountable Noun.",
      "Salah: artikel 'a' hanya untuk Countable Singular Noun ('a piece of advice', bukan 'a advice').",
      "Salah: 'several' hanya untuk benda jamak yang bisa dihitung."
    ],
    "productionSafe": false
  },
  {
    "id": "q04-2",
    "topicId": "ex-pos-noun-countability",
    "question": "Although she waited for _____ hour, she never missed _____ university lecture.",
    "options": [
      "an / a",
      "a / an",
      "an / an",
      "a / a"
    ],
    "correctIndex": 0,
    "formula": "Artikel A vs An ditentukan oleh BUNYI awal: 'hour' (/aʊər/ = bunyi vokal -> an), 'university' (/juːnɪ-/ = bunyi konsonan /j/ -> a).",
    "forbiddenRule": "Hindari menentukan a/an hanya dari huruf tulisan (a,i,u,e,o)! Cek bunyi pengucapannya.",
    "sentenceAnatomy": "[an] + [hour] (silent H -> bunyi vokal) | [a] + [university] (bunyi konsonan /y/).",
    "optionReasons": [
      "Tepat: 'an hour' (bunyi /aʊ/) dan 'a university' (bunyi /j/).",
      "Salah: terbalik secara fonetik.",
      "Salah: 'university' berbunyi konsonan /juː/, sehingga tidak memakai 'an'.",
      "Salah: 'hour' memiliki huruf 'h' bisu sehingga berbunyi vokal."
    ],
    "productionSafe": false
  },
  {
    "id": "q04-3",
    "topicId": "ex-pos-noun-countability",
    "question": "A surprisingly large _____ of applicants passed the written exam this year.",
    "options": [
      "quantity",
      "number",
      "amount",
      "deal"
    ],
    "correctIndex": 1,
    "formula": "A (large) number of + Countable Plural Noun ('applicants') vs A (large) amount of + Uncountable Noun.",
    "forbiddenRule": "Hindari memakai 'amount of' atau 'deal of' untuk orang/benda jamak yang bisa dihitung ('applicants')!",
    "sentenceAnatomy": "[A surprisingly large number of] + [applicants] (Countable Plural).",
    "optionReasons": [
      "Salah: 'quantity of' umumnya untuk benda mati/bahan baku, bukan manusia ('applicants').",
      "Tepat: 'applicants' bisa dihitung (countable plural), sehingga wajib 'number of'.",
      "Salah: 'amount of' khusus untuk Uncountable Noun (seperti water, money, data).",
      "Salah: 'a great deal of' hanya untuk Uncountable Noun."
    ],
    "productionSafe": true,
    "productionCue": "Countable jamak: a large ___ of (number/amount)"
  },
  {
    "id": "q04-4",
    "topicId": "ex-pos-noun-countability",
    "question": "We have very _____ time left before the boarding gate closes, so let's hurry.",
    "options": [
      "little",
      "many",
      "few",
      "several"
    ],
    "correctIndex": 0,
    "formula": "Little (hampir habis/sedikit sekali) + Uncountable Noun ('time') vs Few + Countable Plural.",
    "forbiddenRule": "Hindari memakai 'few' untuk Uncountable Noun ('time', 'money', 'water')!",
    "sentenceAnatomy": "[very little] (Hampir tidak ada + Uncountable) + [time] (Uncountable).",
    "optionReasons": [
      "Tepat: 'time' tak terhitung dan konteks 'hurry' menunjukkan waktu sangat mepet -> 'very little'.",
      "Salah: 'many' untuk benda jamak countable.",
      "Salah: 'few' hanya boleh diikuti benda jamak yang bisa dihitung (few minutes, bukan few time).",
      "Salah: 'several' untuk benda jamak countable."
    ],
    "productionSafe": false
  },
  {
    "id": "q04-5",
    "topicId": "ex-pos-noun-countability",
    "question": "All the laboratory _____ in the new wing _____ imported from Germany.",
    "options": [
      "equipments / were",
      "equipments / was",
      "equipment / was",
      "equipment / were"
    ],
    "correctIndex": 2,
    "formula": "Uncountable Noun (equipment, furniture, luggage, baggage) TIDAK pernah berbentuk jamak (-s) dan SELALU memakai Verb tunggal.",
    "forbiddenRule": "Hindari menambahkan -s pada 'equipment' ('equipments') dan hindari memberinya Verb jamak ('were')!",
    "sentenceAnatomy": "[All the laboratory equipment] (Uncountable -> Tunggal) + [was imported] (Verb tunggal).",
    "optionReasons": [
      "Tidak tepat: 'equipments' bukan kata baku bahasa Inggris dan verb-nya jamak.",
      "Salah: 'equipments' dengan akhiran -s dilarang keras.",
      "Tepat: 'equipment' tanpa -s dan menggunakan verb tunggal 'was'.",
      "Salah: Uncountable noun tidak boleh berpasangan dengan verb jamak 'were'."
    ],
    "productionSafe": false
  },
  {
    "id": "q04-6",
    "topicId": "ex-pos-noun-countability",
    "question": "Each of the _____ in the training cohort receives a personalized workbook.",
    "options": [
      "participating",
      "participate",
      "participants",
      "participant"
    ],
    "correctIndex": 2,
    "formula": "Distributive Pattern: Each of / One of / Neither of + the + PLURAL NOUN + Singular Verb.",
    "forbiddenRule": "Hindari menaruh Noun tunggal setelah 'Each of the...' atau 'One of the...'! Harus jamak ('participants'), tetapi Verb tetap tunggal ('receives').",
    "sentenceAnatomy": "[Each of the participants] (Satu dari sekian banyak) + [receives] (Verb tunggal).",
    "optionReasons": [
      "Salah: bukan kata benda pelaku yang tepat.",
      "Salah: 'participate' adalah kata kerja, bukan kata benda.",
      "Tepat: 'Each of the + Plural Noun (participants)' diikuti verb tunggal 'receives'.",
      "Salah: setelah 'Each of the', benda harus jamak (memilih satu dari banyak peserta)."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: participant (Noun jamak setelah Each of the)"
  },
  {
    "id": "q04-7",
    "topicId": "ex-pos-noun-countability",
    "question": "The latest _____ about the scholarship deadline _____ posted on the portal.",
    "options": [
      "news / are",
      "new / is",
      "newses / are",
      "news / is"
    ],
    "correctIndex": 3,
    "formula": "Kata berakhiran -s yang sebenarnya Uncountable Tunggal: news, economics, physics, mathematics -> SELALU Verb Tunggal.",
    "forbiddenRule": "Hindari tertipu huruf '-s' di akhir kata 'news'! 'News' selalu tunggal ('news is', bukan 'news are').",
    "sentenceAnatomy": "[The latest news] (Uncountable Tunggal) + [is posted] (Verb tunggal).",
    "optionReasons": [
      "Salah: 'news' bukan bentuk jamak sehingga tidak boleh memakai 'are'.",
      "Salah: 'new' adalah kata sifat (baru), bukan kata benda (berita).",
      "Salah: bentuk 'newses' tidak ada dalam bahasa Inggris.",
      "Tepat: 'news' adalah Uncountable Noun yang selalu memakai Verb tunggal 'is'."
    ],
    "productionSafe": false
  },
  {
    "id": "q05-1",
    "topicId": "ex-pos-pronoun-cases",
    "question": "Please keep the revised salary draft confidential between you and _____.",
    "options": [
      "myself",
      "my",
      "me",
      "I"
    ],
    "correctIndex": 2,
    "formula": "Preposition ('between', 'for', 'with', 'to') + Object Pronoun (me, him, her, us, them).",
    "forbiddenRule": "Hindari menulis 'between you and I'! Meskipun sering terdengar sopan, setelah preposisi wajib Object Pronoun 'me'.",
    "sentenceAnatomy": "[between] (Preposisi) + [you and me] (Compound Object of Preposition).",
    "optionReasons": [
      "Salah: 'myself' hanya dipakai bila subjek kalimatnya juga 'I' (di sini subjek perintahnya 'you').",
      "Salah: 'my' adalah Possessive Adjective yang wajib diikuti Noun.",
      "Tepat: 'me' adalah Object Pronoun yang sah sebagai objek preposisi 'between'.",
      "Tidak tepat: 'I' adalah Subject Pronoun, dilarang berada setelah preposisi 'between'."
    ],
    "productionSafe": true,
    "productionCue": "Object pronoun dari I (setelah preposisi between)"
  },
  {
    "id": "q05-2",
    "topicId": "ex-pos-pronoun-cases",
    "question": "Every research institute must protect _____ intellectual property rights.",
    "options": [
      "they're",
      "it's",
      "their",
      "its"
    ],
    "correctIndex": 3,
    "formula": "Pronoun Reference Tunggal: 'Every + Singular Noun' merujuk pada 'its' (tanpa apostrof).",
    "forbiddenRule": "Hindari menulis 'it's' untuk kepemilikan! 'It's' berarti 'it is / it has', sedangkan milik adalah 'its'.",
    "sentenceAnatomy": "[Every research institute] (Tunggal) -> [its] (Possessive Adjective tunggal) + [intellectual property rights].",
    "optionReasons": [
      "Salah: 'they're' berarti 'they are'.",
      "Tidak tepat: 'it's' adalah kontraksi dari 'it is', bukan kata ganti milik.",
      "Salah dalam gramatika akademis/TOEFL: 'Every + Singular' menuntut pronoun tunggal 'its', bukan jamak 'their'.",
      "Tepat: 'its' (tanpa apostrof) adalah Possessive Adjective untuk benda/lembaga tunggal."
    ],
    "productionSafe": true,
    "productionCue": "Possessive adjective benda tunggal (its vs it's)"
  },
  {
    "id": "q05-3",
    "topicId": "ex-pos-pronoun-cases",
    "question": "The director appreciated _____ submitting the financial forecast ahead of schedule.",
    "options": [
      "theirs",
      "their",
      "them",
      "they"
    ],
    "correctIndex": 1,
    "formula": "Formal Possessive before Gerund: Verb + Possessive Adjective (my/your/his/her/their) + V-ing.",
    "forbiddenRule": "Pada standar ujian TOEFL/IELTS formal, hindari memakai Subject Pronoun ('they') atau Possessive Pronoun ('theirs') sebelum Gerund ('submitting').",
    "sentenceAnatomy": "[appreciated] + [their] (Possessive Adj) + [submitting...] (Gerund sebagai Noun).",
    "optionReasons": [
      "Salah: 'theirs' berdiri sendiri tanpa diikuti kata benda/gerund.",
      "Tepat: dalam tata bahasa baku TOEFL/IELTS, Possessive Adjective 'their' mendahului Gerund 'submitting'.",
      "Kurang tepat di standar ujian formal: 'submitting' adalah Gerund (berfungsi seperti Noun), sehingga penentu miliknya 'their'.",
      "Salah: 'they' adalah subjek, tidak boleh menjadi objek dari 'appreciated'."
    ]
  },
  {
    "id": "q05-4",
    "topicId": "ex-pos-pronoun-cases",
    "question": "Our lab's methodology is much more reproducible than _____.",
    "options": [
      "they",
      "them",
      "theirs",
      "their"
    ],
    "correctIndex": 2,
    "formula": "Possessive Pronoun (mine, yours, ours, theirs, hers, his) berdiri sendiri menggantikan 'Possessive Adj + Noun' ('their methodology').",
    "forbiddenRule": "Hindari menaruh Possessive Adjective ('their') di akhir kalimat tanpa diikuti kata benda!",
    "sentenceAnatomy": "[Our lab's methodology] dibandingkan dengan [theirs] (= their methodology).",
    "optionReasons": [
      "Salah: 'they' adalah Subject Pronoun.",
      "Salah: 'them' berarti membandingkan metodologi dengan orangnya (tidak setara).",
      "Tepat: 'theirs' adalah Possessive Pronoun yang menggantikan 'their methodology'.",
      "Salah: 'their' wajib diikuti kata benda (misal 'their methodology'), tidak bisa berdiri sendiri."
    ]
  },
  {
    "id": "q05-5",
    "topicId": "ex-pos-pronoun-cases",
    "question": "The two co-founders blamed _____ for failing to back up the server.",
    "options": [
      "hisself",
      "themselves",
      "they",
      "theirselves"
    ],
    "correctIndex": 1,
    "formula": "Reflexive Pronoun Jamak: Plural Subject ('The two co-founders') -> 'themselves'.",
    "forbiddenRule": "Hindari memakai bentuk tak baku 'hisself' atau 'theirselves'! Bentuk yang benar selalu 'himself' dan 'themselves'.",
    "sentenceAnatomy": "[The two co-founders] (Subjek jamak) + [blamed] + [themselves] (Objek merujuk kembali ke subjek).",
    "optionReasons": [
      "Salah: 'hisself' bukan kata baku bahasa Inggris dan tidak sesuai subjek jamak.",
      "Tepat: 'themselves' adalah bentuk Reflexive Pronoun baku untuk subjek jamak.",
      "Salah: 'they' adalah Subject Pronoun, tidak bisa berada di posisi objek.",
      "Salah: 'theirselves' adalah bentuk non-standar yang selalu salah di ujian."
    ],
    "productionSafe": true,
    "productionCue": "Reflexive pronoun jamak untuk co-founders"
  },
  {
    "id": "q05-6",
    "topicId": "ex-pos-pronoun-cases",
    "question": "Those scholarships were awarded to _____ who demonstrated community impact.",
    "options": [
      "those",
      "theirs",
      "them",
      "they"
    ],
    "correctIndex": 0,
    "formula": "Demonstrative Pronoun sebelum Relative Clause: 'those who + Verb' (= orang-orang yang...).",
    "forbiddenRule": "Hindari memakai 'they who' atau 'them who' dalam bahasa Inggris akademis modern; gunakan 'those who'.",
    "sentenceAnatomy": "[awarded to] + [those] (Demonstrative) + [who demonstrated...] (Adjective Clause).",
    "optionReasons": [
      "Tepat: 'to those who...' adalah struktur standar untuk merujuk sekelompok orang.",
      "Salah: 'theirs' menyatakan milik, bukan orang.",
      "Kurang baku: bahasa akademis memakai 'those who', bukan 'them who'.",
      "Salah: 'they' adalah Subject Pronoun (dilarang setelah preposisi 'to')."
    ],
    "productionSafe": false
  },
  {
    "id": "q05-7",
    "topicId": "ex-pos-pronoun-cases",
    "question": "No one besides _____ knew the exact encryption key.",
    "options": [
      "her",
      "hers",
      "herself",
      "she"
    ],
    "correctIndex": 0,
    "formula": "Preposisi ('besides', 'except', 'but' bermakna kecuali) + Object Pronoun ('her').",
    "forbiddenRule": "Hindari memakai Subject Pronoun ('she') setelah preposisi 'besides' atau 'except'!",
    "sentenceAnatomy": "[No one] (Subjek) + [besides her] (Frasa preposisi) + [knew] (Verb).",
    "optionReasons": [
      "Tepat: 'besides' adalah preposisi sehingga wajib diikuti Object Pronoun 'her'.",
      "Salah: 'hers' adalah Possessive Pronoun (miliknya).",
      "Salah: 'herself' tidak punya subjek 'she' di kalimat ini.",
      "Salah: 'she' adalah Subject Pronoun, tidak boleh mengikuti preposisi 'besides'."
    ]
  },
  {
    "id": "q06-1",
    "topicId": "ex-pos-verb-gerund-infinitive",
    "question": "We are genuinely looking forward to _____ with your engineering team in Jakarta.",
    "options": [
      "collaborating",
      "collaborate",
      "collaborated",
      "collaborates"
    ],
    "correctIndex": 0,
    "formula": "Frasa Preposisi 'to': look forward to / be used to / object to / commit to + V-ing (Gerund).",
    "forbiddenRule": "Hindari menulis 'look forward to + V1'! Kata 'to' di sini adalah PREPOSISI, bukan tanda infinitive.",
    "sentenceAnatomy": "[looking forward to] (Frasa + Preposisi 'to') + [collaborating] (Gerund).",
    "optionReasons": [
      "Tepat: setelah preposisi 'to' dalam 'look forward to', wajib memakai V-ing ('collaborating').",
      "Salah kesalahan umum nomor 1: banyak orang mengira semua 'to' diikuti V1, padahal 'look forward to' menuntut Gerund.",
      "Salah: V2/V3 tidak boleh mengikuti 'look forward to'.",
      "Salah: bentuk V1+s tidak sah setelah preposisi."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: collaborate (setelah look forward to)"
  },
  {
    "id": "q06-2",
    "topicId": "ex-pos-verb-gerund-infinitive",
    "question": "The airline avoided _____ the flight until visibility improved.",
    "options": [
      "cancel",
      "to cancel",
      "canceled",
      "canceling"
    ],
    "correctIndex": 3,
    "formula": "Gerund-Only Verbs (avoid, enjoy, mind, suggest, postpone, admit, deny, risk) + V-ing.",
    "forbiddenRule": "Hindari memakai 'to + V1' setelah 'avoid', 'enjoy', 'mind', atau 'suggest'!",
    "sentenceAnatomy": "[The airline] + [avoided] (Verb wajib Gerund) + [canceling] (Gerund).",
    "optionReasons": [
      "Salah: Bare Infinitive 'cancel' tidak sah setelah 'avoid'.",
      "Salah: 'avoid' tidak pernah boleh diikuti To-Infinitive.",
      "Salah: dua kata kerja lampau berurutan ('avoided canceled') salah struktur.",
      "Tepat: 'avoid' mutlak diikuti Gerund (V-ing -> 'canceling')."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: cancel (setelah avoid -> Gerund)",
    "acceptedAnswers": [
      "cancelling"
    ]
  },
  {
    "id": "q06-3",
    "topicId": "ex-pos-verb-gerund-infinitive",
    "question": "Despite the budget cut, the startup managed _____ the beta release on time.",
    "options": [
      "launching",
      "to launch",
      "launch",
      "launched"
    ],
    "correctIndex": 1,
    "formula": "To-Infinitive Verbs (manage, afford, decide, refuse, agree, promise, fail, expect) + to + V1.",
    "forbiddenRule": "Hindari memakai V-ing ('managed launching') setelah kata kerja 'manage', 'decide', atau 'afford'!",
    "sentenceAnatomy": "[the startup] + [managed] (Verb wajib To-V1) + [to launch] (To-Infinitive).",
    "optionReasons": [
      "Salah: 'manage' selalu menuntut To-Infinitive, bukan Gerund.",
      "Tepat: 'manage to + V1' bermakna berhasil menyelesaikan sesuatu yang sulit.",
      "Salah: hilang partikel 'to' setelah 'manage'.",
      "Salah: V2/V3 tidak bisa langsung mengikuti 'managed'."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: launch (setelah manage -> to-Infinitive)"
  },
  {
    "id": "q06-4",
    "topicId": "ex-pos-verb-gerund-infinitive",
    "question": "Before _____ the final manuscript, double-check all citation formats.",
    "options": [
      "submit",
      "submitted",
      "to submit",
      "submitting"
    ],
    "correctIndex": 3,
    "formula": "Preposisi Waktu/Cara (before, after, without, by, instead of) + V-ing (Gerund).",
    "forbiddenRule": "Hindari menaruh V1 telanjang ('before submit') atau 'to V1' ('before to submit') tepat setelah preposisi!",
    "sentenceAnatomy": "[Before] (Preposisi) + [submitting] (Gerund) + [the final manuscript].",
    "optionReasons": [
      "Tidak tepat: preposisi 'before' tanpa subjek tidak boleh langsung diikuti V1.",
      "Salah: bentuk pasif/lampau 'submitted' tidak cocok dengan pelaku aktif ('you').",
      "Salah: preposisi tidak pernah diikuti 'to + V1'.",
      "Tepat: tanpa subjek baru, preposisi wajib diikuti Gerund ('submitting')."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: submit (setelah preposisi before -> V-ing)"
  },
  {
    "id": "q06-5",
    "topicId": "ex-pos-verb-gerund-infinitive",
    "question": "Choose the sentence that uses Stative Verbs CORRECTLY.",
    "options": [
      "She is owning three bookstores in Bandung.",
      "This vintage camera belongs to my grandfather.",
      "I am knowing the exact formula for that equation.",
      "This vintage camera is belonging to my grandfather."
    ],
    "correctIndex": 1,
    "formula": "Stative Verbs (belong, own, know, believe, consist, prefer, understand) menyatakan keadaan, jadi gunakan Simple Tense (bukan Continuous).",
    "forbiddenRule": "Hindari mengubah Stative Verb kepemilikan/kognisi menjadi bentuk Continuous ('is belonging', 'am knowing', 'is owning')!",
    "sentenceAnatomy": "[This vintage camera] (Tunggal) + [belongs] (Present Simple Stative) + [to my grandfather].",
    "optionReasons": [
      "Salah: 'own' (memiliki) tidak boleh dibentuk Continuous 'is owning'.",
      "Tepat: Present Simple 'belongs' adalah bentuk sah untuk Stative Verb.",
      "Salah: 'know' adalah Stative Verb kognisi, tidak boleh 'am knowing'.",
      "Salah: 'belong' adalah Stative Verb kepemilikan yang tidak boleh dibentuk -ing."
    ]
  },
  {
    "id": "q06-6",
    "topicId": "ex-pos-verb-gerund-infinitive",
    "question": "She stopped _____ coffee last year because it disrupted her sleep.",
    "options": [
      "drinking",
      "to drink",
      "drink",
      "drank"
    ],
    "correctIndex": 0,
    "formula": "Makna Berbeda: stop + V-ing = berhenti melakukan kebiasaan itu | stop + to V1 = berhenti berjalan/beraktivitas demi minum.",
    "forbiddenRule": "Hindari tertukar 'stop + V-ing' (menghentikan aksi) dengan 'stop + to V1' (berhenti sejenak untuk melakukan aksi).",
    "sentenceAnatomy": "[She stopped] + [drinking coffee] (menghentikan kebiasaan minum kopi) + [because it disrupted her sleep].",
    "optionReasons": [
      "Tepat: 'stopped drinking' berarti dia menghentikan kebiasaan minum kopi.",
      "Salah secara makna: 'stopped to drink' berarti dia berhenti sebentar supaya bisa minum kopi.",
      "Salah: 'stop' tidak pernah diikuti Bare Infinitive 'drink'.",
      "Salah: V2 'drank' tidak bisa langsung mengikuti 'stopped'."
    ]
  },
  {
    "id": "q06-7",
    "topicId": "ex-pos-verb-gerund-infinitive",
    "question": "The medical board suggested _____ the clinical trial protocol immediately.",
    "options": [
      "revise",
      "to revise",
      "revising",
      "us to revise"
    ],
    "correctIndex": 2,
    "formula": "Pola 'suggest': suggest + V-ing  ATAU  suggest + (that) + S + V1 murni.",
    "forbiddenRule": "Hindari menulis 'suggest + someone + to V1' ('suggested us to revise')! Itu kesalahan umum terjemahan langsung dari bahasa Indonesia.",
    "sentenceAnatomy": "[The medical board] + [suggested] + [revising...] (Gerund).",
    "optionReasons": [
      "Salah: tanpa subjek ('that we revise'), 'suggest' tidak langsung diikuti V1.",
      "Salah: 'suggest' tidak boleh diikuti To-Infinitive.",
      "Tepat: 'suggest + V-ing' ('suggested revising') adalah pola baku.",
      "Salah kesalahan umum populer: 'suggest + objek + to V1' tidak gramatikal dalam bahasa Inggris."
    ]
  },
  {
    "id": "q17-7",
    "topicId": "ex-pos-verb-gerund-infinitive",
    "question": "Strict copyright laws do not let publishers _____ unverified photographs.",
    "options": [
      "reproducing",
      "reproduce",
      "to reproduce",
      "reproduced"
    ],
    "correctIndex": 1,
    "formula": "Causative LET: let + Object + V1 MURNI (tanpa 'to').",
    "forbiddenRule": "Hindari menulis 'let someone to do'. Gunakan 'let someone do' atau 'allow someone to do'.",
    "sentenceAnatomy": "[do not let] + [publishers] (Orang/pihak) + [reproduce] (Bare Infinitive V1).",
    "optionReasons": [
      "Salah: V-ing tidak sah setelah 'let'.",
      "Tepat: 'let + Object + V1 murni' ('let publishers reproduce').",
      "Salah: 'to V1' dipakai bersama 'allow/permit', bukan 'let'.",
      "Salah: V3 tidak sah untuk pelaku aktif 'publishers'."
    ]
  },
  {
    "id": "q07-1",
    "topicId": "ex-pos-modals-perfective",
    "question": "After completing the intensive course, learners will _____ analyze academic journals independently.",
    "options": [
      "able to",
      "can",
      "could",
      "be able to"
    ],
    "correctIndex": 3,
    "formula": "Anti Double-Modal: will + be able to + V1 (menggantikan 'will can').",
    "forbiddenRule": "Hindari menumpuk dua Modal berurutan ('will can', 'will must', 'might can')!",
    "sentenceAnatomy": "[learners] + [will] (Modal 1) + [be able to] (Semi-modal) + [analyze] (V1).",
    "optionReasons": [
      "Salah: setelah 'will' wajib ada verb dasar 'be' sebelum kata sifat 'able'.",
      "Tidak tepat: 'will can' adalah Double Modal yang dilarang keras.",
      "Tidak tepat: 'will could' juga Double Modal terlarang.",
      "Tepat: 'be able to' adalah padanan 'can' yang sah setelah modal 'will'."
    ],
    "productionSafe": false
  },
  {
    "id": "q07-2",
    "topicId": "ex-pos-modals-perfective",
    "question": "You had better _____ a backup copy of your thesis before updating the OS.",
    "options": [
      "save",
      "saved",
      "saving",
      "to save"
    ],
    "correctIndex": 0,
    "formula": "Semi-Modal Saran Kuat: Subject + had better + V1 MURNI (tanpa 'to').",
    "forbiddenRule": "Hindari menambahkan 'to' setelah 'had better'! ('had better to save' selalu salah).",
    "sentenceAnatomy": "[You] + [had better] + [save] (Bare Infinitive V1).",
    "optionReasons": [
      "Tepat: 'had better + V1 murni' ('had better save').",
      "Salah: meski ada kata 'had', 'had better' bermakna saran sekarang/depan dan wajib V1.",
      "Salah: V-ing tidak sah setelah 'had better'.",
      "Salah: 'had better' berfungsi seperti modal sehingga tidak boleh ada 'to'."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: save (setelah had better -> V1 murni)"
  },
  {
    "id": "q07-3",
    "topicId": "ex-pos-modals-perfective",
    "question": "Every laboratory technician must _____ protective eyewear inside Zone B.",
    "options": [
      "wears",
      "to wear",
      "wear",
      "wearing"
    ],
    "correctIndex": 2,
    "formula": "Modal Murni (must/should/can/may/might/will/would) + V1 MURNI tanpa -s dan tanpa 'to'.",
    "forbiddenRule": "Hindari menambah akhiran -s ('must wears') atau 'to' ('must to wear') setelah Modal!",
    "sentenceAnatomy": "[Every laboratory technician] + [must] (Modal) + [wear] (V1 murni).",
    "optionReasons": [
      "Salah: setelah modal, verb tidak pernah mendapat akhiran -s meski subjek tunggal.",
      "Salah: modal murni 'must' tidak boleh diikuti 'to'.",
      "Tepat: Bare Infinitive 'wear' wajib mengikuti 'must'.",
      "Salah: 'must wearing' kurang 'be' dan maknanya bukan kewajiban umum."
    ]
  },
  {
    "id": "q07-4",
    "topicId": "ex-pos-modals-perfective",
    "question": "The streets are completely flooded this morning; it _____ heavily overnight.",
    "options": [
      "should have rained",
      "must has rained",
      "must have rained",
      "must rain"
    ],
    "correctIndex": 2,
    "formula": "Deduksi Pasti tentang Kejadian Lampau: must + have + V3 (pasti sudah terjadi).",
    "forbiddenRule": "Hindari menulis 'must has V3'. Setelah modal, auxiliary selalu bentuk dasar 'have', bukan 'has/had'.",
    "sentenceAnatomy": "Bukti sekarang ('streets are flooded') -> kesimpulan pasti lampau ('overnight'): [must have rained].",
    "optionReasons": [
      "Salah makna: 'should have rained' berarti 'seharusnya hujan tapi ternyata tidak'.",
      "Tidak tepat: modal 'must' tidak pernah diikuti 'has'.",
      "Tepat: 'must have + V3' menyatakan kesimpulan logis yang sangat kuat tentang masa lalu.",
      "Salah: 'must rain' untuk deduksi sekarang/keharusan, bukan peristiwa semalam ('overnight')."
    ],
    "productionSafe": false
  },
  {
    "id": "q07-5",
    "topicId": "ex-pos-modals-perfective",
    "question": "You _____ the original receipt; without it, the store cannot process a refund.",
    "options": [
      "could keep",
      "should have kept",
      "must keep",
      "should keep"
    ],
    "correctIndex": 1,
    "formula": "Penyesalan / Kritik atas Masa Lalu (yang tidak dilakukan): should have + V3.",
    "forbiddenRule": "Jangan memakai 'should + V1' ketika konteks menunjukkan kesalahan sudah telanjur terjadi ('without it, cannot process').",
    "sentenceAnatomy": "Fakta sekarang: struk sudah tidak ada -> penyesalan lampau: [should have kept] (seharusnya dulu disimpan).",
    "optionReasons": [
      "Salah konteks: tidak menyampaikan makna kritik/penyesalan lampau.",
      "Tepat: 'should have + V3' mengekspresikan hal yang seharusnya dilakukan di masa lalu.",
      "Salah konteks waktu: 'must keep' adalah kewajiban sekarang/depan.",
      "Salah konteks waktu: 'should keep' untuk saran masa depan, sedangkan struknya sudah hilang sekarang."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: keep (Modal Perfect penyesalan: should have + V3)"
  },
  {
    "id": "q07-6",
    "topicId": "ex-pos-modals-perfective",
    "question": "Having lived in London for six years, Nadia is finally used to _____ on the left.",
    "options": [
      "driven",
      "drive",
      "drove",
      "driving"
    ],
    "correctIndex": 3,
    "formula": "Be/Get used to + V-ing/Noun (sudah terbiasa) vs Used to + V1 (kebiasaan dulu yang sudah berhenti).",
    "forbiddenRule": "Hindari menaruh V1 setelah 'is used to' / 'get used to'. Karena ada 'be/get', kata 'to' adalah preposisi -> wajib V-ing.",
    "sentenceAnatomy": "[Nadia] + [is finally used to] (Sudah terbiasa) + [driving] (Gerund).",
    "optionReasons": [
      "Salah: V3 tidak sah di posisi ini.",
      "Salah kesalahan umum: 'used to + V1' hanya jika TIDAK ada 'is/am/are/get' di depannya.",
      "Salah: V2 tidak boleh setelah 'to'.",
      "Tepat: 'is used to + V-ing' berarti Nadia sekarang sudah terbiasa menyetir di kiri."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: drive (setelah is used to -> Gerund)"
  },
  {
    "id": "q07-7",
    "topicId": "ex-pos-modals-perfective",
    "question": "We ought _____ the revised itinerary to all delegates before noon.",
    "options": [
      "send",
      "to send",
      "sending",
      "sent"
    ],
    "correctIndex": 1,
    "formula": "Semi-Modal Wajib 'to': ought to + V1 (setara dengan 'should + V1').",
    "forbiddenRule": "Hindari menghilangkan 'to' pada 'ought to'! Berbeda dari 'should/had better', 'ought' selalu berpasangan dengan 'to'.",
    "sentenceAnatomy": "[We] + [ought to send] (Semi-modal + to + V1).",
    "optionReasons": [
      "Salah: 'ought' tidak boleh langsung diikuti V1 tanpa 'to'.",
      "Tepat: 'ought to + V1' adalah bentuk baku.",
      "Salah: V-ing tidak sah setelah 'ought'.",
      "Salah: V2/V3 tidak bisa langsung mengikuti 'ought'."
    ]
  },
  {
    "id": "q08-1",
    "topicId": "ex-pos-adj-adv-derivative",
    "question": "Despite the unexpected market crash, the startup's leadership remained remarkably _____.",
    "options": [
      "calming",
      "calmly",
      "calmness",
      "calm"
    ],
    "correctIndex": 3,
    "formula": "Linking Verb (remain, seem, appear, feel, look, taste, smell, sound, become) + ADJECTIVE.",
    "forbiddenRule": "Hindari menaruh Adverb (-ly) setelah Linking Verb 'remained'! Adverb 'remarkably' di sini menjelaskan Adjective 'calm'.",
    "sentenceAnatomy": "[leadership] (Subjek) + [remained] (Linking Verb) + [remarkably] (Adv) + [calm] (Adjective).",
    "optionReasons": [
      "Salah makna: 'calming' berarti 'menenangkan pihak lain', bukan kondisi tenang sang pemimpin.",
      "Salah kesalahan umum: 'calmly' adalah Adverb; setelah Linking Verb 'remained' wajib Adjective.",
      "Salah: 'calmness' adalah Noun, tidak pas dengan 'remarkably' (Adverb).",
      "Tepat: 'calm' (Adjective) menerangkan kondisi subjek 'leadership'."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: calm (setelah Linking Verb remained -> Adjective)"
  },
  {
    "id": "q08-2",
    "topicId": "ex-pos-adj-adv-derivative",
    "question": "The data analyst checked every spreadsheet entry _____ to prevent reporting errors.",
    "options": [
      "care",
      "carefulness",
      "carefully",
      "careful"
    ],
    "correctIndex": 2,
    "formula": "Action Verb ('checked') dijelaskan oleh ADVERB of Manner (-ly: 'carefully').",
    "forbiddenRule": "Hindari memakai Adjective ('careful') untuk menjelaskan bagaimana sebuah Action Verb dilakukan!",
    "sentenceAnatomy": "[checked] (Action Verb) + [every spreadsheet entry] (Objek) + [carefully] (Adverb of manner).",
    "optionReasons": [
      "Salah: 'care' adalah Noun/Verb.",
      "Salah: 'carefulness' adalah Noun.",
      "Tepat: 'carefully' (Adverb) menjelaskan cara aksi 'checked' dilakukan.",
      "Salah: 'careful' adalah Adjective, hanya boleh menjelaskan Noun atau mengikuti Linking Verb."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: careful -> Adverb of manner"
  },
  {
    "id": "q08-3",
    "topicId": "ex-pos-adj-adv-derivative",
    "question": "Many first-year students found the statistical modeling workshop deeply _____.",
    "options": [
      "confused",
      "confusing",
      "confuse",
      "confusion"
    ],
    "correctIndex": 1,
    "formula": "Participle Adjective: -ing = sifat benda/acara yang MENYEBABKAN perasaan | -ed = perasaan yang DIALAMI manusia.",
    "forbiddenRule": "Hindari memakai -ed ('confused') untuk benda mati/acara ('workshop')! Workshop memicu kebingungan -> 'confusing'.",
    "sentenceAnatomy": "[found] + [the workshop] (Objek benda/acara) + [deeply confusing] (Object Complement -ing).",
    "optionReasons": [
      "Salah: 'confused' dipakai untuk orang yang merasa bingung ('Students felt confused').",
      "Tepat: 'workshop' adalah penyebab rasa bingung, sehingga wajib memakai '-ing' ('confusing').",
      "Salah: 'confuse' adalah Verb.",
      "Salah: 'confusion' adalah Noun, tidak cocok setelah adverb 'deeply'."
    ]
  },
  {
    "id": "q08-4",
    "topicId": "ex-pos-adj-adv-derivative",
    "question": "Because of the dense fog, the pilots could _____ see the runway lights.",
    "options": [
      "hardly",
      "harder",
      "hardness",
      "hard"
    ],
    "correctIndex": 0,
    "formula": "Beda Arti Kritis: hard = keras/giat (di belakang verb) | hardly = hampir tidak (negatif, sebelum verb utama).",
    "forbiddenRule": "Hindari tertukar 'hard' (giat) dengan 'hardly' (hampir tidak) dan hindari menggabungkan 'hardly' dengan 'not'!",
    "sentenceAnatomy": "[could] + [hardly] (Adverb bermakna hampir tidak) + [see] (Verb).",
    "optionReasons": [
      "Tepat: 'could hardly see' = hampir tidak bisa melihat karena kabut tebal.",
      "Salah: bentuk komparatif 'harder' tidak cocok.",
      "Salah: 'hardness' adalah Noun.",
      "Salah: 'hard' bermakna dengan keras/giat dan biasanya diletakkan setelah objek."
    ]
  },
  {
    "id": "q08-5",
    "topicId": "ex-pos-adj-adv-derivative",
    "question": "The ministry announced a comprehensive _____ strategy to stabilize inflation.",
    "options": [
      "economically",
      "economy",
      "economize",
      "economic"
    ],
    "correctIndex": 3,
    "formula": "Word Form Position: Determiner ('a') + Adj ('comprehensive') + ADJECTIVE ('economic') + Noun ('strategy').",
    "forbiddenRule": "Hindari memakai Noun ('economy') atau Adverb ('economically') langsung untuk memodifikasi Noun ('strategy') bila tersedia Adjective bakunya ('economic').",
    "sentenceAnatomy": "[a comprehensive] + [economic] (Adjective) + [strategy] (Noun).",
    "optionReasons": [
      "Salah: 'economically' adalah Adverb, tidak memodifikasi kata benda 'strategy'.",
      "Salah: 'economy' adalah Noun; untuk menerangkan strategi terkait perekonomian gunakan Adjective 'economic'.",
      "Salah: 'economize' adalah Verb.",
      "Tepat: 'economic' (Adjective) menerangkan 'strategy' (berhubungan dengan ekonomi)."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: economy -> bentuk Adjective"
  },
  {
    "id": "q08-6",
    "topicId": "ex-pos-adj-adv-derivative",
    "question": "The audience appeared genuinely _____ after hearing the keynote speaker's breakthrough findings.",
    "options": [
      "fascinating",
      "fascinated",
      "fascinate",
      "fascination"
    ],
    "correctIndex": 1,
    "formula": "Participle Adjective setelah Linking Verb ('appeared'): -ed menyatakan perasaan yang dialami manusia/audiens; -ing menyatakan sifat pemicu.",
    "forbiddenRule": "Hindari memakai '-ing' ('fascinating') untuk menggambarkan perasaan yang dialami orang ('The audience appeared fascinated').",
    "sentenceAnatomy": "[The audience] (Penerima perasaan) + [appeared] (Linking Verb) + [genuinely] (Adv) + [fascinated] (Participle Adj -ed).",
    "optionReasons": [
      "Salah makna: 'fascinating' berarti audiensnya memikat orang lain, bukan merasa terpukau oleh pembicara.",
      "Tepat: 'fascinated' (-ed) menggambarkan perasaan kagum yang dialami oleh audiens.",
      "Salah kelas kata: 'fascinate' adalah Verb, tidak sah setelah Linking Verb 'appeared'.",
      "Salah kelas kata: 'fascination' adalah Noun, tidak cocok setelah adverb 'genuinely'."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: fascinate (perasaan audiens: -ed/-ing)"
  },
  {
    "id": "q08-7",
    "topicId": "ex-pos-adj-adv-derivative",
    "question": "The new receptionist greeted every international guest in a _____ manner.",
    "options": [
      "friendly",
      "friend",
      "friendliness",
      "befriend"
    ],
    "correctIndex": 0,
    "formula": "Kesalahan umum -ly Adjective: friendly, lively, costly, lovely, lonely adalah ADJECTIVE (bukan Adverb)! Untuk fungsi adverb dipakai frasa 'in a friendly manner'.",
    "forbiddenRule": "Hindari mengira semua kata berakhiran -ly adalah Adverb! 'Friendly' adalah Adjective sehingga sah di antara 'a ... manner'.",
    "sentenceAnatomy": "[in a] + [friendly] (Adjective) + [manner] (Noun).",
    "optionReasons": [
      "Tepat: 'friendly' adalah Adjective yang tepat menerangkan kata benda 'manner'.",
      "Salah: 'friend' adalah Noun, tidak cocok memodifikasi 'manner'.",
      "Salah: 'friendliness' adalah Noun.",
      "Salah: 'befriend' adalah Verb."
    ]
  },
  {
    "id": "q09-1",
    "topicId": "ex-pos-preposition-conjunction",
    "question": "_____ the severe funding shortage, the rural clinic kept operating seven days a week.",
    "options": [
      "Despite of",
      "Although",
      "Despite",
      "Even though"
    ],
    "correctIndex": 2,
    "formula": "PREPOSISI ('Despite' / 'In spite of') + Noun Phrase ('the severe funding shortage', TANPA Verb).",
    "forbiddenRule": "Hindari menulis 'Despite of'! Dan hindari memakai 'Although/Even though' jika di belakangnya hanya frasa benda tanpa Verb.",
    "sentenceAnatomy": "[Despite] (Preposisi) + [the severe funding shortage] (Noun Phrase tanpa S+V), [the rural clinic kept...].",
    "optionReasons": [
      "Tidak tepat: 'Despite of' adalah kesalahan klasik yang selalu salah (yang benar 'Despite' atau 'In spite of').",
      "Salah: 'Although' adalah konjungsi yang mewajibkan Klausa lengkap (Subject + Verb).",
      "Tepat: 'Despite' adalah preposisi yang diikuti langsung oleh Noun Phrase tanpa 'of'.",
      "Salah: 'Even though' mewajibkan Subject + Verb."
    ],
    "productionSafe": false
  },
  {
    "id": "q09-2",
    "topicId": "ex-pos-preposition-conjunction",
    "question": "The outdoor symposium was moved indoors _____ the sudden thunderstorm intensified.",
    "options": [
      "because of",
      "because",
      "owing to",
      "due to"
    ],
    "correctIndex": 1,
    "formula": "KONJUNGSI ('because' / 'since' / 'as') + Klausa Lengkap (Subject 'the sudden thunderstorm' + Verb 'intensified').",
    "forbiddenRule": "Hindari memakai 'because of / due to / owing to' tepat sebelum Subject + Verb!",
    "sentenceAnatomy": "[The outdoor symposium was moved] + [because] (Conjunction) + [the sudden thunderstorm] (S) + [intensified] (V).",
    "optionReasons": [
      "Salah: 'because of' adalah preposisi, hanya boleh diikuti Noun Phrase ('because of the sudden thunderstorm').",
      "Tepat: ada Subjek ('thunderstorm') dan Verb ('intensified'), sehingga wajib konjungsi 'because'.",
      "Salah: 'owing to' juga preposisi yang menuntut Noun Phrase.",
      "Salah: 'due to' hanya diikuti Noun Phrase, bukan S + V."
    ],
    "productionSafe": false
  },
  {
    "id": "q09-3",
    "topicId": "ex-pos-preposition-conjunction",
    "question": "Choose the grammatically CORRECT contrast sentence.",
    "options": [
      "Even though the software is expensive, it saves hours of manual auditing.",
      "Although the software is expensive, but it saves hours of manual auditing.",
      "Despite the software is expensive, it saves hours of manual auditing.",
      "In spite of the software is expensive, yet it saves hours of manual auditing."
    ],
    "correctIndex": 0,
    "formula": "2 Klausa = TEPAT 1 Konjungsi: Even though / Although + S1 + V1, S2 + V2 (tanpa 'but').",
    "forbiddenRule": "Hindari menggabungkan 'Although ... but ...' dalam satu kalimat! Pilih salah satu saja.",
    "sentenceAnatomy": "[Even though] (1 Konjungsi) + [the software is expensive] (Klausa 1), [it saves...] (Klausa 2).",
    "optionReasons": [
      "Tepat: tepat satu konjungsi ('Even though') untuk dua klausa lengkap.",
      "Tidak tepat: double conjunction ('Although' + 'but') untuk dua klausa.",
      "Tidak tepat: 'Despite' tidak boleh diikuti klausa ('the software is expensive').",
      "Salah ganda: 'In spite of' bertemu klausa sekaligus menumpuk 'yet'."
    ]
  },
  {
    "id": "q09-4",
    "topicId": "ex-pos-preposition-conjunction",
    "question": "Several participants took detailed notes _____ the keynote speech.",
    "options": [
      "while",
      "when",
      "during",
      "whereas"
    ],
    "correctIndex": 2,
    "formula": "During + Noun Phrase ('the keynote speech') vs While + Clause (S + V) / V-ing.",
    "forbiddenRule": "Hindari memakai 'while' langsung sebelum frasa benda tanpa Verb ('while the keynote speech')!",
    "sentenceAnatomy": "[Several participants took notes] + [during] (Preposisi) + [the keynote speech] (Noun Phrase).",
    "optionReasons": [
      "Salah: 'while' adalah konjungsi yang menuntut klausa (S+V) atau V-ing.",
      "Salah: 'when' memerlukan Subject + Verb.",
      "Tepat: 'during' adalah preposisi waktu yang tepat sebelum Noun Phrase 'the keynote speech'.",
      "Salah: 'whereas' adalah konjungsi kontras yang memerlukan klausa."
    ]
  },
  {
    "id": "q09-5",
    "topicId": "ex-pos-preposition-conjunction",
    "question": "The committee will _____ the proposed curriculum changes at tomorrow's meeting.",
    "options": [
      "discuss with",
      "discuss on",
      "discuss about",
      "discuss"
    ],
    "correctIndex": 3,
    "formula": "Transitive Verb Tanpa Preposisi: discuss / enter / reach / emphasize / mention / marry + Direct Object langsung.",
    "forbiddenRule": "Hindari menulis 'discuss about' atau 'emphasize on'! 'Discuss' sudah bermakna 'berdiskusi tentang'.",
    "sentenceAnatomy": "[will discuss] (Transitive Verb) + [the proposed curriculum changes] (Direct Object langsung).",
    "optionReasons": [
      "Salah: 'discuss with' hanya untuk lawan bicara ('discuss X with someone'), bukan topiknya.",
      "Salah: 'discuss' tidak memakai preposisi 'on' sebelum topiknya.",
      "Salah kesalahan umum populer: terjemahan langsung 'mendiskusikan tentang' -> 'discuss about' selalu salah.",
      "Tepat: 'discuss' langsung bertemu objek tanpa preposisi perantara."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: discuss (transitif tanpa preposisi about)"
  },
  {
    "id": "q09-6",
    "topicId": "ex-pos-preposition-conjunction",
    "question": "The final scholarship results will be published _____ Monday morning _____ 9:00 AM.",
    "options": [
      "at / on",
      "in / at",
      "on / in",
      "on / at"
    ],
    "correctIndex": 3,
    "formula": "Hierarki Preposisi Waktu: AT (jam tepat: at 9:00 AM) < ON (hari/tanggal: on Monday morning) < IN (bulan/tahun/pagi umum: in May, in the morning).",
    "forbiddenRule": "Hindari memakai 'in' ketika nama hari disebutkan ('in Monday morning' salah -> wajib 'on Monday morning')!",
    "sentenceAnatomy": "[on] + [Monday morning] (Ada nama hari) + [at] + [9:00 AM] (Jam spesifik).",
    "optionReasons": [
      "Salah: terbalik antara hari dan jam.",
      "Salah: jika ada nama hari ('Monday'), selalu pakai 'on', bukan 'in'.",
      "Salah: jam tepat wajib 'at', bukan 'in'.",
      "Tepat: hari menggunakan 'on', jam tepat menggunakan 'at'."
    ],
    "productionSafe": false
  },
  {
    "id": "q09-7",
    "topicId": "ex-pos-preposition-conjunction",
    "question": "The environmental agency is deeply concerned _____ the rising microplastic levels.",
    "options": [
      "about",
      "into",
      "to",
      "for"
    ],
    "correctIndex": 0,
    "formula": "Dependent Preposition: concerned about (khawatir tentang) | keen on | interested in | responsible for | consist of.",
    "forbiddenRule": "Jangan menebak preposisi lewat terjemahan bebas; pasangkan kolokasi baku 'concerned about'.",
    "sentenceAnatomy": "[is deeply concerned] + [about] (Dependent Preposition) + [the rising microplastic levels].",
    "optionReasons": [
      "Tepat: 'concerned about [isu/masalah]' adalah kolokasi baku akademis.",
      "Salah: 'into' bukan pasangan 'concerned'.",
      "Salah: 'concerned to' tidak dipakai sebelum Noun.",
      "Kurang tepat: 'concerned for' umumnya untuk keselamatan orang ('concerned for his safety'); untuk isu/masalah gunakan 'about'."
    ]
  },
  {
    "id": "q10-1",
    "topicId": "ex-sent-svo-patterns",
    "question": "The solar microgrid installed across three remote islands _____ reliable power to 4,000 residents.",
    "options": [
      "supplying",
      "it supplies",
      "supplies",
      "to supply"
    ],
    "correctIndex": 2,
    "formula": "1 Klausa Utama = 1 Subject ('The solar microgrid') + 1 Finite Verb ('supplies'). Abaikan reduksi 'installed across...'.",
    "forbiddenRule": "Hindari memilih V-ing tanpa To Be ('supplying') atau Double Subject ('it supplies')!",
    "sentenceAnatomy": "[The solar microgrid] (S tunggal) + [installed across...] (Modifier) + [supplies] (Finite Verb tunggal).",
    "optionReasons": [
      "Salah: 'supplying' (V-ing tanpa be) bukan Finite Verb, membuat kalimat menjadi Fragment.",
      "Tidak tepat: 'it supplies' menciptakan Double Subject karena 'The solar microgrid' sudah menjadi subjek.",
      "Tepat: 'supplies' adalah Finite Verb tunggal yang melengkapi subjek 'The solar microgrid'.",
      "Salah: 'to supply' (Infinitive) tidak bisa menjadi Verb utama kalimat."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: supply (Finite Verb Present Simple tunggal)"
  },
  {
    "id": "q10-2",
    "topicId": "ex-sent-svo-patterns",
    "question": "Choose the sentence that is FREE from Comma Splice or Run-On errors.",
    "options": [
      "The dataset was incomplete, therefore, the researchers delayed publication.",
      "The dataset was incomplete; therefore, the researchers delayed publication.",
      "The dataset was incomplete therefore the researchers delayed publication.",
      "The dataset was incomplete, the researchers delayed publication."
    ],
    "correctIndex": 1,
    "formula": "Conjunctive Adverb (however, therefore, moreover, nevertheless) menyambung dua kalimat dengan: Klausa 1; therefore, Klausa 2.",
    "forbiddenRule": "Hindari menaruh koma saja sebelum 'however / therefore' di antara dua kalimat lengkap (Comma Splice)!",
    "sentenceAnatomy": "[The dataset was incomplete] (IC 1) + [; therefore,] + [the researchers delayed publication] (IC 2).",
    "optionReasons": [
      "Salah (Comma Splice): 'therefore' bukan FANBOYS, sehingga koma di depannya tidak cukup memisahkan dua klausa.",
      "Tepat: titik koma (;) memisahkan klausa pertama dengan sah sebelum 'therefore,'.",
      "Salah (Run-On / Fused Sentence): tidak ada tanda baca pemisah antar dua klausa lengkap.",
      "Salah (Comma Splice): dua kalimat lengkap tidak boleh dihubungkan dengan koma saja."
    ]
  },
  {
    "id": "q10-3",
    "topicId": "ex-sent-svo-patterns",
    "question": "In the northern corridor of the botanical garden _____ a rare collection of alpine orchids.",
    "options": [
      "grows",
      "grow",
      "it grows",
      "growing"
    ],
    "correctIndex": 0,
    "formula": "Object of Preposition ('In the northern corridor...') BUKAN Subjek! Subjek aslinya di belakang: 'a rare collection' (tunggal) -> Verb 'grows'.",
    "forbiddenRule": "Hindari menjadikan kata setelah preposisi 'In/On/At/Of' sebagai Subjek, dan hindari memakai V-ing telanjang!",
    "sentenceAnatomy": "[In the northern corridor...] (Place Phrase) + [grows] (Finite Verb tunggal) + [a rare collection...] (Subjek tunggal).",
    "optionReasons": [
      "Tepat: subjek sesungguhnya 'a rare collection' (tunggal), sehingga Place Inversion memakai 'grows'.",
      "Salah: 'grow' untuk subjek jamak, sedangkan 'a rare collection' tunggal (inti: collection, bukan orchids).",
      "Salah: 'it' membuat subjek ganda bersama 'a rare collection'.",
      "Salah: 'growing' tanpa To Be tidak bisa menjadi Finite Verb."
    ]
  },
  {
    "id": "q10-4",
    "topicId": "ex-sent-svo-patterns",
    "question": "Clear visual feedback makes complex grammar rules _____ to memorize.",
    "options": [
      "ease",
      "easier",
      "easiness",
      "easily"
    ],
    "correctIndex": 1,
    "formula": "Pola Kalimat 5 (S-V-O-OC): make / consider / find / keep + Object + ADJECTIVE Complement.",
    "forbiddenRule": "Hindari memakai Adverb ('easily') sebagai Object Complement setelah 'make + Object'!",
    "sentenceAnatomy": "[Clear visual feedback] (S) + [makes] (V) + [complex grammar rules] (O) + [easier] (Object Complement: Adj).",
    "optionReasons": [
      "Salah: 'ease' adalah Noun/Verb.",
      "Tepat: 'easier' (Comparative Adjective) menjelaskan sifat 'complex grammar rules'.",
      "Salah: 'easiness' adalah Noun.",
      "Salah: 'easily' adalah Adverb; 'make + Object' membutuhkan Adjective untuk menerangkan kondisi objeknya."
    ]
  },
  {
    "id": "q10-5",
    "topicId": "ex-sent-svo-patterns",
    "question": "Which of the following is a COMPLETE sentence (not a Fragment)?",
    "options": [
      "Although the software prototype that the interns built over the weekend.",
      "Because the coastal highway flooded after three days of torrential rain.",
      "Running out of clean drinking water during the prolonged drought.",
      "The committee approved the revised budget after reviewing all three audits."
    ],
    "correctIndex": 3,
    "formula": "Kalimat Utuh wajib memiliki minimal satu Independent Clause (Subject + Finite Verb tanpa dibelenggu subordinator).",
    "forbiddenRule": "Hindari menganggap klausa berawalan 'Because / Although' tanpa klausa induk sebagai kalimat utuh (Subordinate Fragment)!",
    "sentenceAnatomy": "[The committee] (S) + [approved] (Finite Verb) + [the revised budget] (O) + [after reviewing...] (Adjunct).",
    "optionReasons": [
      "Salah (Fragment): diawali 'Although' dan tidak memiliki Verb untuk 'the software prototype' maupun klausa induk.",
      "Salah (Fragment): diawali 'Because' tetapi tidak ada klausa induk setelahnya.",
      "Salah (Fragment): hanya frasa V-ing tanpa Subjek dan Finite Verb.",
      "Tepat: memiliki Subjek ('The committee') dan Finite Verb ('approved') dalam klausa independen utuh."
    ]
  },
  {
    "id": "q10-6",
    "topicId": "ex-sent-svo-patterns",
    "question": "_____ revolutionized how linguists study spoken dialects across Indonesia.",
    "options": [
      "That digital recording technology",
      "Because digital recording technology",
      "Digital recording technology it",
      "Digital recording technology"
    ],
    "correctIndex": 3,
    "formula": "Kalimat 1 Klausa membutuhkan tepat 1 Subject (tanpa extra connector dan tanpa redundant pronoun 'it').",
    "forbiddenRule": "Hindari menambahkan 'Because' atau 'That' di awal kalimat yang hanya punya 1 Finite Verb utama ('revolutionized')!",
    "sentenceAnatomy": "[Digital recording technology] (Subjek tunggal) + [revolutionized] (Finite Verb) + [how linguists study...] (Noun Clause Object).",
    "optionReasons": [
      "Salah: 'That + S + V' hanya menjadi subjek jika masih ada Finite Verb kedua sesudahnya.",
      "Salah: 'Because' mengubah klausa utama menjadi Fragment tanpa klausa induk.",
      "Tidak tepat: 'technology it' adalah Double Subject.",
      "Tepat: frasa benda utuh langsung menjadi Subjek bagi Verb 'revolutionized'."
    ],
    "productionSafe": false
  },
  {
    "id": "q10-7",
    "topicId": "ex-sent-svo-patterns",
    "question": "The prototype passed every stress test, _____ the manufacturing cost remained too high.",
    "options": [
      "therefore",
      "however",
      "yet",
      "despite"
    ],
    "correctIndex": 2,
    "formula": "Menyambung 2 Independent Clauses dengan koma (,) wajib memakai FANBOYS (for, and, nor, but, or, yet, so).",
    "forbiddenRule": "Hindari memakai 'however' atau 'therefore' setelah tanda koma biasa di antara dua kalimat lengkap!",
    "sentenceAnatomy": "[The prototype passed...] (IC 1), + [yet] (FANBOYS kontras) + [the manufacturing cost remained...] (IC 2).",
    "optionReasons": [
      "Salah tanda baca dan makna: 'therefore' butuh titik koma dan maknanya sebab-akibat, bukan kontras.",
      "Salah (Comma Splice): 'however' butuh titik koma (;) di depannya, bukan koma biasa.",
      "Tepat: 'yet' adalah anggota FANBOYS bermakna kontras ('namun') yang sah setelah koma.",
      "Salah: 'despite' adalah preposisi, tidak boleh diikuti S + V."
    ],
    "productionSafe": false
  },
  {
    "id": "q11-1",
    "topicId": "ex-sent-concordance-sva",
    "question": "The accuracy of the automated translation models _____ improved dramatically since 2024.",
    "options": [
      "are",
      "were",
      "have",
      "has"
    ],
    "correctIndex": 3,
    "formula": "Intervening Prepositional Phrase ('of the automated translation models') DICORET; Verb mengikuti Subjek Inti ('The accuracy' = Tunggal).",
    "forbiddenRule": "Hindari mengikuti kata benda jamak 'models' tepat di sebelah kiri Verb karena 'models' hanyalah objek preposisi 'of'!",
    "sentenceAnatomy": "[The accuracy] (Inti Subjek Tunggal) + (of ... models -> coret) + [has improved] (Present Perfect Tunggal).",
    "optionReasons": [
      "Salah: 'are improved' adalah pasif jamak, tidak cocok dengan 'accuracy' maupun 'since 2024'.",
      "Salah: 'were' jamak dan lampau.",
      "Salah kesalahan umum: terkecoh oleh kata jamak 'models' yang berada di dalam frasa 'of'.",
      "Tepat: subjek intinya 'The accuracy' (tunggal) + 'since 2024' -> 'has improved'."
    ]
  },
  {
    "id": "q11-2",
    "topicId": "ex-sent-concordance-sva",
    "question": "The lead architect, together with three structural engineers, _____ inspecting the bridge today.",
    "options": [
      "are",
      "is",
      "were",
      "have been"
    ],
    "correctIndex": 1,
    "formula": "Frasa penyerta (together with / along with / as well as / accompanied by + Noun) TIDAK mengubah jumlah Subjek pertama!",
    "forbiddenRule": "Hindari menganggap 'together with / as well as' sama dengan 'and'! Verb selalu mengikuti Subjek PERTAMA.",
    "sentenceAnatomy": "[The lead architect] (Subjek 1 = Tunggal) + (, together with ... engineers, -> abaikan) + [is inspecting].",
    "optionReasons": [
      "Salah kesalahan umum: terkecoh mengira 'architect + engineers' dijumlahkan menjadi jamak.",
      "Tepat: Subjek 1 'The lead architect' tunggal -> 'is inspecting'.",
      "Salah: jamak dan lampau (bertabrakan dengan 'today').",
      "Salah: 'have been' untuk subjek jamak."
    ]
  },
  {
    "id": "q11-3",
    "topicId": "ex-sent-concordance-sva",
    "question": "The number of international students enrolled in Indonesian universities _____ risen steadily.",
    "options": [
      "has",
      "were",
      "have",
      "are"
    ],
    "correctIndex": 0,
    "formula": "The number of + Plural Noun + VERB TUNGGAL  |  A number of + Plural Noun + VERB JAMAK.",
    "forbiddenRule": "Hindari tertukar 'The number of' (angka jumlah = tunggal) dengan 'A number of' (sejumlah/banyak = jamak)!",
    "sentenceAnatomy": "[The number] (Inti subjek tunggal) + (of international students...) + [has risen] (Verb tunggal).",
    "optionReasons": [
      "Tepat: 'The number of' selalu merujuk pada satu nilai angka (tunggal) -> 'has'.",
      "Salah: 'were' jamak dan pasif.",
      "Salah: 'have' hanya untuk 'A number of', bukan 'The number of'.",
      "Salah: 'are risen' salah secara voice maupun jumlah."
    ]
  },
  {
    "id": "q11-4",
    "topicId": "ex-sent-concordance-sva",
    "question": "A growing number of coastal cities _____ investing in mangrove restoration.",
    "options": [
      "has",
      "is",
      "are",
      "was"
    ],
    "correctIndex": 2,
    "formula": "A (growing) number of + Plural Noun ('coastal cities') = 'banyak kota' -> VERB JAMAK.",
    "forbiddenRule": "Hindari memakai Verb tunggal ('is') untuk 'A number of + Plural Noun'!",
    "sentenceAnatomy": "[A growing number of coastal cities] (Makna jamak = many cities) + [are investing].",
    "optionReasons": [
      "Salah: 'has investing' salah bentuk dan tunggal.",
      "Salah: 'A number of' bermakna 'banyak/sejumlah' (jamak), bukan tunggal.",
      "Tepat: subjek jamak + V-ing 'investing' membutuhkan 'are'.",
      "Salah: 'was' tunggal."
    ]
  },
  {
    "id": "q11-5",
    "topicId": "ex-sent-concordance-sva",
    "question": "Neither the senior editors nor the chief illustrator _____ satisfied with the cover layout.",
    "options": [
      "was",
      "are",
      "were",
      "have been"
    ],
    "correctIndex": 0,
    "formula": "Aturan Proximity (Terdekat): Neither A nor B / Either A or B -> Verb ikut subjek TERDEKAT dengan Verb (B).",
    "forbiddenRule": "Hindari mengikuti subjek pertama ('editors') pada pola 'Neither A nor B'! Cek subjek yang paling dekat dengan Verb.",
    "sentenceAnatomy": "Neither [the senior editors] nor [the chief illustrator] (Terdekat = Tunggal) + [was] (Tunggal).",
    "optionReasons": [
      "Tepat: subjek terdekat 'the chief illustrator' adalah tunggal -> 'was'.",
      "Salah: 'are' jamak.",
      "Salah: 'were' jamak, mengikuti 'editors' yang jauh dari Verb.",
      "Salah: 'have been' jamak."
    ]
  },
  {
    "id": "q11-6",
    "topicId": "ex-sent-concordance-sva",
    "question": "Every chapter and every practice exercise in this handbook _____ reviewed by linguists.",
    "options": [
      "were",
      "has been",
      "have been",
      "are"
    ],
    "correctIndex": 1,
    "formula": "Each / Every di depan subjek (meski dihubungkan 'and') SELALU mewajibkan VERB TUNGGAL.",
    "forbiddenRule": "Hindari memakai Verb jamak bila subjek diawali 'Each' atau 'Every', bahkan pada pola 'Every A and every B'!",
    "sentenceAnatomy": "[Every chapter and every practice exercise] (Diawali 'Every' -> Tunggal) + [has been reviewed].",
    "optionReasons": [
      "Salah: 'were' untuk jamak.",
      "Tepat: 'Every...' mutlak menuntut Verb tunggal 'has been'.",
      "Salah: terkecoh kata 'and', padahal ada penanda 'Every'.",
      "Salah: 'are' untuk jamak."
    ]
  },
  {
    "id": "q11-7",
    "topicId": "ex-sent-concordance-sva",
    "question": "Analyzing long academic passages without skimming first often _____ unnecessary fatigue.",
    "options": [
      "causing",
      "cause",
      "are causing",
      "causes"
    ],
    "correctIndex": 3,
    "formula": "Gerund Phrase sebagai Subjek ('Analyzing long academic passages...') SELALU dianggap TUNGGAL -> Verb + s/es.",
    "forbiddenRule": "Hindari mengikuti kata jamak 'passages' di dalam frasa Gerund Subject! Inti subjeknya adalah aktivitas 'Analyzing' (tunggal).",
    "sentenceAnatomy": "[Analyzing long academic passages...] (Gerund Subject = Tunggal) + [causes] (V1+s).",
    "optionReasons": [
      "Salah: 'causing' bukan Finite Verb.",
      "Salah: 'cause' untuk subjek jamak.",
      "Salah: 'are' untuk subjek jamak.",
      "Tepat: satu aktivitas Gerund ('Analyzing...') selalu dihitung tunggal -> 'causes'."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: cause (Gerund Subject selalu tunggal)"
  },
  {
    "id": "q12-1",
    "topicId": "ex-sent-comparison-preference",
    "question": "The deeper you understand sentence patterns, _____ you can diagnose grammar traps.",
    "options": [
      "the fastest",
      "more faster",
      "the faster",
      "faster"
    ],
    "correctIndex": 2,
    "formula": "Double / Proportional Comparative: The + Comparative (-er / more) + S + V, the + Comparative (-er / more) + S + V.",
    "forbiddenRule": "Hindari memakai Superlative ('the fastest'), menghilangkan 'the', atau membuat Double Comparative ('more faster')!",
    "sentenceAnatomy": "[The deeper] (The + Comp) + S + V, [the faster] (The + Comp) + S + V.",
    "optionReasons": [
      "Salah: 'the fastest' adalah Superlative, bukan Comparative.",
      "Tidak tepat: 'more faster' adalah Double Comparative terlarang.",
      "Tepat: pola simetris 'The deeper ..., the faster ...'.",
      "Salah: kehilangan kata 'the' yang wajib pada pola proporsional."
    ],
    "productionSafe": false
  },
  {
    "id": "q12-2",
    "topicId": "ex-sent-comparison-preference",
    "question": "The average humidity in Singapore is consistently higher than _____ of Madrid.",
    "options": [
      "what",
      "that",
      "those",
      "it"
    ],
    "correctIndex": 1,
    "formula": "Parallel Comparison: bandingkan benda setara. Gunakan 'that of' untuk Noun tunggal ('humidity') dan 'those of' untuk Noun jamak.",
    "forbiddenRule": "Hindari membandingkan 'humidity' langsung dengan kota 'Madrid' atau memakai 'those of' untuk Noun tunggal!",
    "sentenceAnatomy": "[The average humidity] (Tunggal) compared to [that of Madrid] (= the humidity of Madrid).",
    "optionReasons": [
      "Salah: 'what of Madrid' tidak gramatikal.",
      "Tepat: 'that of Madrid' menggantikan 'the average humidity of Madrid'.",
      "Salah: 'those' hanya menggantikan kata benda jamak, sedangkan 'humidity' tunggal.",
      "Salah: 'it of Madrid' tidak gramatikal dalam bahasa Inggris."
    ]
  },
  {
    "id": "q12-3",
    "topicId": "ex-sent-comparison-preference",
    "question": "Most TOEFL test-takers prefer practicing with timed simulations _____ reading grammar theory alone.",
    "options": [
      "than",
      "to",
      "over than",
      "rather than"
    ],
    "correctIndex": 1,
    "formula": "Preference Wajib: prefer [Noun/V-ing] TO [Noun/V-ing].",
    "forbiddenRule": "Hindari memasangkan 'prefer' dengan 'than' ('prefer A than B')! Pasangan baku 'prefer' selalu 'to'.",
    "sentenceAnatomy": "[prefer] + [practicing...] (V-ing) + [to] + [reading...] (V-ing).",
    "optionReasons": [
      "Tidak tepat: 'prefer ... than' adalah kesalahan klasik; 'than' milik 'would rather'.",
      "Tepat: 'prefer + V-ing + to + V-ing' adalah struktur resmi.",
      "Salah: 'over than' tidak baku.",
      "Kurang tepat di sini: 'rather than' umumnya mengikuti 'prefer to V1' (prefer to practice rather than read)."
    ],
    "productionSafe": true,
    "productionCue": "Preposisi pasangan baku prefer (to/than)"
  },
  {
    "id": "q12-4",
    "topicId": "ex-sent-comparison-preference",
    "question": "Of the two proposed marketing campaigns, the digital one is definitely _____.",
    "options": [
      "the most effective",
      "most effective",
      "the more effective",
      "more effective than"
    ],
    "correctIndex": 2,
    "formula": "Membandingkan TEPAT DUA benda ('Of the two...'): gunakan 'the + Comparative' ('the more effective', BUKAN 'the most').",
    "forbiddenRule": "Hindari memakai Superlative ('the most / -est') jika jumlah yang dibandingkan hanya DUA ('the two')!",
    "sentenceAnatomy": "[Of the two...] (Tepat 2 objek) -> [the more effective] (The + Comparative).",
    "optionReasons": [
      "Salah: Superlative ('most') baru boleh dipakai untuk 3 objek atau lebih.",
      "Salah: selain salah derajat, juga tidak memakai 'the'.",
      "Tepat: struktur baku 'Of the two X, Y is the + Comparative'.",
      "Salah: 'than' tidak perlu karena objek pembanding sudah disebut di awal ('Of the two')."
    ],
    "productionSafe": false
  },
  {
    "id": "q12-5",
    "topicId": "ex-sent-comparison-preference",
    "question": "The new syllabus is completely different _____ the version used five years ago.",
    "options": [
      "than",
      "with",
      "as",
      "from"
    ],
    "correctIndex": 3,
    "formula": "Preposisi Perbandingan Baku: different FROM | similar TO | the same ... AS.",
    "forbiddenRule": "Pada ujian TOEFL/IELTS akademis, hindari menulis 'different with' (pengaruh 'berbeda dengan') atau 'different as'!",
    "sentenceAnatomy": "[different] + [from] (Preposisi baku) + [the version...].",
    "optionReasons": [
      "Kurang baku di TOEFL/IELTS akademis: 'different from' adalah standar utama yang diuji.",
      "Tidak tepat: 'different with' adalah kesalahan umum terjemahan langsung bahasa Indonesia.",
      "Salah: 'as' adalah pasangan 'the same ... as', bukan 'different'.",
      "Tepat: 'different from' adalah pasangan standar internasional."
    ]
  },
  {
    "id": "q12-6",
    "topicId": "ex-sent-comparison-preference",
    "question": "I would rather _____ my essay twice tonight than submit it with avoidable errors.",
    "options": [
      "proofreading",
      "to proofread",
      "proofreaded",
      "proofread"
    ],
    "correctIndex": 3,
    "formula": "Preference dengan Would Rather: Subject + would rather + V1 Murni + than + V1 Murni.",
    "forbiddenRule": "Hindari menambahkan 'to' atau '-ing' setelah 'would rather'!",
    "sentenceAnatomy": "[would rather] + [proofread] (V1 murni) + [than] + [submit] (V1 murni).",
    "optionReasons": [
      "Salah: V-ing dipakai bersama 'prefer', bukan 'would rather'.",
      "Salah: 'would rather' langsung diikuti V1 tanpa 'to'.",
      "Salah: 'proofreaded' bukan kata yang valid (V2/V3 dari proofread tetap proofread).",
      "Tepat: sejajar dengan 'submit' di belakang 'than' -> V1 murni 'proofread'."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: proofread (setelah would rather -> V1 murni)"
  },
  {
    "id": "q12-7",
    "topicId": "ex-sent-comparison-preference",
    "question": "The updated commuter train runs twice as _____ as the previous fleet.",
    "options": [
      "fast",
      "fastest",
      "faster",
      "more fast"
    ],
    "correctIndex": 0,
    "formula": "Multiple Number Comparison: twice / three times / half + as + Positive Adj/Adv ('fast') + as.",
    "forbiddenRule": "Hindari menaruh bentuk Comparative ('faster' / 'more fast') di antara 'as ... as'!",
    "sentenceAnatomy": "[twice] + [as] + [fast] (Bentuk dasar) + [as].",
    "optionReasons": [
      "Tepat: 'twice as fast as' adalah pola kelipatan perbandingan yang benar.",
      "Salah: Superlative dilarang di dalam 'as ... as'.",
      "Tidak tepat: 'as faster as' melanggar aturan equative; di antara 'as...as' wajib bentuk dasar.",
      "Tidak tepat: 'more fast' tidak baku dan salah pola."
    ]
  },
  {
    "id": "q12-8",
    "topicId": "ex-sent-comparison-preference",
    "question": "The structural criteria for IELTS Task 2 are slightly stricter than _____ for Task 1.",
    "options": [
      "those",
      "them",
      "that",
      "this"
    ],
    "correctIndex": 0,
    "formula": "Parallel Comparison Jamak: 'criteria' adalah bentuk jamak dari 'criterion', sehingga penggantinya 'those' (bukan 'that').",
    "forbiddenRule": "Hindari mengira 'criteria / phenomena / data' tunggal dalam TOEFL/IELTS! Bentuk tunggalnya 'criterion', jamaknya 'criteria' -> 'those'.",
    "sentenceAnatomy": "[The structural criteria] (Jamak) compared to [those] (= the criteria) [for Task 1].",
    "optionReasons": [
      "Tepat: 'those' menggantikan kata benda jamak 'criteria'.",
      "Salah: 'them' adalah Object Pronoun, tidak diikuti 'for Task 1' sebagai pengganti noun phrase.",
      "Salah: 'that' untuk benda tunggal, sedangkan 'criteria' jamak (terlihat dari verb 'are').",
      "Salah: 'this' tunggal dan tidak dipakai dalam perbandingan seperti ini."
    ]
  },
  {
    "id": "q13-1",
    "topicId": "ex-sent-parallel-elliptical",
    "question": "An effective academic paragraph should be coherent, well-supported, and _____.",
    "options": [
      "concise",
      "conciseness",
      "concisely",
      "to be concise"
    ],
    "correctIndex": 0,
    "formula": "Parallel Structure: Adjective ('coherent'), Adjective ('well-supported'), and ADJECTIVE ('concise').",
    "forbiddenRule": "Hindari mencampur Adverb ('concisely') atau Noun ('conciseness') ke dalam deretan kata sifat!",
    "sentenceAnatomy": "be + [coherent] (Adj), [well-supported] (Adj), and [concise] (Adj).",
    "optionReasons": [
      "Tepat: 'concise' adalah Adjective yang sejajar sempurna dengan 'coherent' dan 'well-supported'.",
      "Salah: 'conciseness' adalah Noun.",
      "Salah: 'concisely' adalah Adverb, memutus kesejajaran kata sifat.",
      "Salah: menambahkan 'to be' membuat struktur berat dan tidak sejajar."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: concise (Adjective sejajar coherent, well-supported)"
  },
  {
    "id": "q13-2",
    "topicId": "ex-sent-parallel-elliptical",
    "question": "The scholarship committee evaluates applicants not only on their GPA _____ on their leadership record.",
    "options": [
      "but also",
      "or also",
      "and also",
      "as well as"
    ],
    "correctIndex": 0,
    "formula": "Paired Conjunction Mutlak: not only [A] but also [B].",
    "forbiddenRule": "Hindari mengganti pasangan 'not only' menjadi 'and also' atau 'or also'!",
    "sentenceAnatomy": "[not only] + [on their GPA] + [but also] + [on their leadership record] (keduanya 'on + NP').",
    "optionReasons": [
      "Tepat: 'not only ... but also ...' adalah pasangan correlative yang mutlak.",
      "Salah: 'or also' tidak gramatikal.",
      "Salah: 'and also' bukan pasangan resmi dari 'not only'.",
      "Salah: 'as well as' tidak berpasangan dengan 'not only'."
    ]
  },
  {
    "id": "q13-3",
    "topicId": "ex-sent-parallel-elliptical",
    "question": "The new firmware improves battery efficiency, reduces heat output, and _____ startup time.",
    "options": [
      "shortened",
      "shortens",
      "shortening",
      "to shorten"
    ],
    "correctIndex": 1,
    "formula": "Verb Parallelism: V1+s ('improves'), V1+s ('reduces'), and V1+s ('shortens').",
    "forbiddenRule": "Hindari mencampur V-ing ('shortening') atau V2 ('shortened') dalam seri Present Simple Verb!",
    "sentenceAnatomy": "[improves] (V1+s), [reduces] (V1+s), and [shortens] (V1+s).",
    "optionReasons": [
      "Salah: V2 ('shortened') bertabrakan tense dengan dua verb sebelumnya.",
      "Tepat: sama-sama Present Simple tunggal ('shortens').",
      "Salah: V-ing tidak sejajar dengan 'improves' dan 'reduces'.",
      "Salah: To-Infinitive memutus kesejajaran verb."
    ]
  },
  {
    "id": "q13-4",
    "topicId": "ex-sent-parallel-elliptical",
    "question": "Both the keynote lecture _____ the afternoon panel will be recorded in 4K.",
    "options": [
      "nor",
      "or",
      "and",
      "as well as"
    ],
    "correctIndex": 2,
    "formula": "Paired Conjunction Mutlak: Both A AND B (selalu berpasangan dengan 'and').",
    "forbiddenRule": "Hindari menulis 'Both A as well as B' atau 'Both A or B'!",
    "sentenceAnatomy": "[Both] + [the keynote lecture] + [and] + [the afternoon panel].",
    "optionReasons": [
      "Salah: 'nor' adalah pasangan 'neither'.",
      "Salah: 'or' adalah pasangan 'either', bukan 'both'.",
      "Tepat: 'both ... and ...' adalah pasangan tetap.",
      "Salah kesalahan umum: 'both' dan 'as well as' redundan jika dipakai bersama."
    ]
  },
  {
    "id": "q13-5",
    "topicId": "ex-sent-parallel-elliptical",
    "question": "Raka has finished the mock reading test, and _____.",
    "options": [
      "so did Nadia",
      "Nadia does too",
      "neither has Nadia",
      "so has Nadia"
    ],
    "correctIndex": 3,
    "formula": "Elliptical Positif: Induk memakai 'has + V3' -> sambungan wajib mengulang auxiliary yang SAMA: 'and so has Nadia' / 'and Nadia has too'.",
    "forbiddenRule": "Hindari mengganti auxiliary 'has' menjadi 'did/does' atau memakai 'neither' pada kalimat positif!",
    "sentenceAnatomy": "Raka [has] finished (+) -> and [so] + [has] (Aux sama) + [Nadia].",
    "optionReasons": [
      "Salah: induk memakai 'has' (Present Perfect), bukan Simple Past ('did').",
      "Salah: 'does' tidak cocok dengan auxiliary 'has'.",
      "Salah: 'neither' khusus untuk kalimat negatif.",
      "Tepat: 'so + auxiliary sama (has) + Subject' untuk persetujuan kalimat positif."
    ],
    "productionSafe": false
  },
  {
    "id": "q13-6",
    "topicId": "ex-sent-parallel-elliptical",
    "question": "The engineering interns did not receive the memo, and _____.",
    "options": [
      "the designers did either",
      "neither did the designers",
      "so didn't the designers",
      "neither didn't the designers"
    ],
    "correctIndex": 1,
    "formula": "Elliptical Negatif: Induk negatif ('did not') -> 'and neither + Aux POSITIF (did) + Subject' ATAU 'and Subject + Aux NEGATIF (didn't) + either'.",
    "forbiddenRule": "Hindari membuat Double Negative ('neither didn't') dan hindari menulis 'did either' tanpa 'not'!",
    "sentenceAnatomy": "Induk [did not] (-) -> and [neither] (sudah negatif) + [did] (positif) + [the designers].",
    "optionReasons": [
      "Salah: 'either' wajib didahului auxiliary negatif ('didn't either').",
      "Tepat: 'neither + Aux positif (did) + Subject'.",
      "Salah: 'so' tidak dipakai untuk kalimat negatif.",
      "Tidak tepat: 'neither' sudah negatif, bertemu 'didn't' menjadi Double Negative."
    ],
    "productionSafe": false
  },
  {
    "id": "q13-7",
    "topicId": "ex-sent-parallel-elliptical",
    "question": "Participants may submit their portfolio either via the web portal _____ by certified mail.",
    "options": [
      "nor",
      "but",
      "or",
      "and"
    ],
    "correctIndex": 2,
    "formula": "Paired Conjunction Mutlak: Either [prepositional phrase] OR [prepositional phrase].",
    "forbiddenRule": "Hindari memasangkan 'either' dengan 'nor' atau 'and'! Either selalu bertemu 'or'.",
    "sentenceAnatomy": "[either] + [via the web portal] + [or] + [by certified mail].",
    "optionReasons": [
      "Salah: 'nor' khusus untuk 'neither'.",
      "Salah: 'but' bukan pasangan 'either'.",
      "Tepat: 'either ... or ...' dengan dua frasa preposisi yang sejajar.",
      "Salah: 'and' adalah pasangan 'both'."
    ]
  },
  {
    "id": "q13-8",
    "topicId": "ex-sent-parallel-elliptical",
    "question": "Remote work reduced daily commuting across major metropolitan areas. _____ also lowered office electricity consumption by nearly eighteen percent.",
    "options": [
      "This shift",
      "This",
      "These",
      "It shifts"
    ],
    "correctIndex": 0,
    "formula": "Academic Cohesion (This + Summary Noun): gunakan 'This + kata benda ringkas' ('This shift') agar rujukan ke klausa sebelumnya jernih dan tidak ambigu.",
    "forbiddenRule": "Hindari memakai 'This' telanjang di awal kalimat akademik ketika merujuk ke seluruh gagasan kalimat sebelumnya!",
    "sentenceAnatomy": "Klausa 1 (perubahan menuju remote work) -> [This shift] (Theme / Given Info presisi) + [also lowered...].",
    "optionReasons": [
      "Tepat: 'This shift' merangkum ide kalimat sebelumnya secara jernih dan menciptakan alur Theme-Rheme yang kuat.",
      "Kurang presisi secara akademik: 'This' tanpa summary noun terasa kabur dalam standar IELTS Task 2 Band 7.5+.",
      "Salah jumlah dan ambigu: 'These' jamak dan tidak diikuti kata benda.",
      "Salah struktur: menciptakan dua Finite Verb ('shifts' dan 'lowered') tanpa konjungsi."
    ],
    "productionSafe": false
  },
  {
    "id": "q13-9",
    "topicId": "ex-sent-parallel-elliptical",
    "question": "Municipal hospitals were instructed to digitize patient intake forms, and almost every regional clinic agreed to _____ within six months.",
    "options": [
      "make it",
      "do so",
      "doing so",
      "do such"
    ],
    "correctIndex": 1,
    "formula": "Academic Verb Substitution: 'do so' menggantikan frasa kata kerja sebelumnya ('digitize patient intake forms') secara ringkas dan formal.",
    "forbiddenRule": "Hindari memakai V-ing ('doing so') setelah 'agreed to' atau mengganti substitusi formal 'do so' dengan 'do such'!",
    "sentenceAnatomy": "[agreed to] (To-Infinitive) + [do so] (Substitusi formal untuk 'digitize patient intake forms').",
    "optionReasons": [
      "Salah register dan makna: 'make it' bermakna informal 'berhasil datang/selamat', bukan substitusi aksi.",
      "Tepat: 'to do so' adalah substitusi verba akademik baku untuk menghindari pengulangan frasa panjang.",
      "Salah bentuk: setelah 'agreed to', wajib Bare Infinitive 'do', bukan Gerund 'doing'.",
      "Salah kolokasi: 'do such' tidak baku dalam bahasa Inggris."
    ],
    "productionSafe": true,
    "productionCue": "Substitusi frasa verba akademik (2 kata: do + ...)"
  },
  {
    "id": "q13-10",
    "topicId": "ex-sent-parallel-elliptical",
    "question": "The study contrasts solar microgrids with diesel generators; while the former demand higher initial capital, _____ emits far more carbon over its lifespan.",
    "options": [
      "the latest",
      "the last",
      "the latter",
      "another one"
    ],
    "correctIndex": 2,
    "formula": "Pasangan Rujukan 2 Entitas: 'the former' (entitas pertama: solar microgrids) <-> 'the latter' (entitas kedua: diesel generators).",
    "forbiddenRule": "Hindari tertukar 'the latter' (yang kedua dari dua hal) dengan 'the latest' (terbaru) atau 'the last' (terakhir dari banyak hal)!",
    "sentenceAnatomy": "[solar microgrids] (= the former) vs [diesel generators] (= the latter) + [emits...].",
    "optionReasons": [
      "Salah makna: 'the latest' berarti 'yang paling baru', bukan merujuk entitas kedua.",
      "Kurang tepat: untuk pasangan dua hal yang dibandingkan, standar akademik adalah 'the former ... the latter'.",
      "Tepat: 'the latter' merujuk secara presisi ke entitas kedua ('diesel generators').",
      "Salah register: terlalu kasual dan tidak merujuk secara spesifik."
    ]
  },
  {
    "id": "q13-11",
    "topicId": "ex-sent-parallel-elliptical",
    "question": "Cities can widen shaded sidewalks, expand bus-only lanes, and cap downtown parking fees. _____ encourage residents to shift away from private cars.",
    "options": [
      "Such a measure",
      "This measure",
      "That",
      "Such measures"
    ],
    "correctIndex": 3,
    "formula": "Plural Summary Noun + SVA: tiga kebijakan sebelumnya dirangkum dengan frasa jamak 'Such measures' agar cocok dengan verb jamak 'encourage'.",
    "forbiddenRule": "Hindari memakai subjek tunggal ('Such a measure / This measure / That') ketika verb utamanya jamak ('encourage')!",
    "sentenceAnatomy": "3 kebijakan sebelumnya -> [Such measures] (Subjek jamak + Cohesion) + [encourage] (Verb jamak).",
    "optionReasons": [
      "Salah jumlah: 'Such a measure' tunggal, bertabrakan dengan verb jamak 'encourage'.",
      "Salah jumlah: 'This measure' tunggal, tidak cocok dengan tiga kebijakan maupun verb 'encourage'.",
      "Salah ganda: 'That' tunggal dan terlalu kabur tanpa summary noun.",
      "Tepat: 'Such measures' merangkum ketiga langkah tersebut dan selaras dengan verb jamak 'encourage'."
    ],
    "productionSafe": false
  },
  {
    "id": "q09a-1",
    "topicId": "ex-a2-spelling-word-formation",
    "question": "The department _____ two extra review workshops before the final exam last week.",
    "options": [
      "planned",
      "planed",
      "plannes",
      "planing"
    ],
    "correctIndex": 0,
    "formula": "CVC Doubling Rule: kata kerja 1 suku kata berakhiran Konsonan-Vokal-Konsonan ('plan') menggandakan konsonan akhir sebelum '-ed'/'-ing' -> 'planned'.",
    "forbiddenRule": "Hindari menulis 'planed' (itu bentuk lampau dari 'plane' = menyerut kayu) untuk makna merencanakan!",
    "sentenceAnatomy": "[The department] + [planned] (V2 dengan doubling 'n') + [last week].",
    "optionReasons": [
      "Tepat: 'plan' mengikuti pola CVC sehingga konsonan 'n' digandakan menjadi 'planned'.",
      "Salah ejaan: 'planed' tanpa doubling 'n' bermakna berbeda dan salah untuk kata kerja 'plan'.",
      "Salah bentuk: akhiran '-es' tidak berlaku untuk kata 'plan' maupun konteks 'last week'.",
      "Salah ganda: tanpa To Be dan salah ejaan (seharusnya 'planning')."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: plan (Simple Past, aturan CVC doubling)"
  },
  {
    "id": "q09a-2",
    "topicId": "ex-a2-spelling-word-formation",
    "question": "Every regional bus on this route _____ emergency medical kits under the front seat.",
    "options": [
      "carrys",
      "carries",
      "carryed",
      "carring"
    ],
    "correctIndex": 1,
    "formula": "Aturan Konsonan + y: kata kerja berakhiran konsonan + y ('carry') mengubah 'y' menjadi '-ies' pada subjek tunggal ('Every regional bus').",
    "forbiddenRule": "Hindari menulis 'carrys' atau 'carryed'! Cek huruf tepat sebelum 'y': konsonan -> ganti 'y' menjadi 'i'.",
    "sentenceAnatomy": "[Every regional bus] (Tunggal) + [carries] (V1+ies) + [emergency medical kits].",
    "optionReasons": [
      "Salah ejaan: sebelum 'y' adalah konsonan 'r', sehingga 'y' wajib berubah menjadi '-ies'.",
      "Tepat: 'carry' berubah menjadi 'carries' untuk subjek tunggal Present Simple.",
      "Salah ejaan: bentuk lampau baku adalah 'carried', bukan 'carryed'.",
      "Salah ganda: ejaan seharusnya 'carrying' dan tidak memiliki To Be."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: carry (Simple Present tunggal, konsonan + y)"
  },
  {
    "id": "q09a-3",
    "topicId": "ex-a2-spelling-word-formation",
    "question": "[Complete the Words] The municipal council approved funding for the rapid _____ of solar bus shelters.",
    "options": [
      "develop",
      "developing",
      "development",
      "developer"
    ],
    "correctIndex": 2,
    "formula": "Slot Kelas Kata Noun: Determiner ('the') + Adjective ('rapid') + NOUN ('development') + 'of'.",
    "forbiddenRule": "Hindari menaruh Verb ('develop') di antara Adjective dan preposisi 'of'!",
    "sentenceAnatomy": "[for the rapid] (Prep + Det + Adj) + [development] (Abstract Noun '-ment') + [of solar bus shelters].",
    "optionReasons": [
      "Salah kelas kata: 'develop' adalah Verb, tidak bisa ditempatkan setelah 'the rapid'.",
      "Kurang tepat: di depan frasa 'of solar bus shelters', bentuk nominalisasi baku adalah 'development'.",
      "Tepat: sufiks '-ment' membentuk Abstract Noun 'development' (pengembangan) yang pas untuk slot 'the rapid ___ of'.",
      "Salah makna: 'developer' merujuk pada orang/perusahaan pengembang, bukan proses pengembangannya."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: develop -> bentuk Noun (-ment)"
  },
  {
    "id": "q09a-4",
    "topicId": "ex-a2-spelling-word-formation",
    "question": "[Complete the Words] Short daily quizzes are an _____ method for retaining academic vocabulary.",
    "options": [
      "effect",
      "effectively",
      "effectiveness",
      "effective"
    ],
    "correctIndex": 3,
    "formula": "Slot Kelas Kata Adjective: Article ('an') + ADJECTIVE ('effective') + Noun ('method').",
    "forbiddenRule": "Hindari memakai Noun ('effect/effectiveness') atau Adverb ('effectively') untuk menerangkan Noun 'method'!",
    "sentenceAnatomy": "[an] + [effective] (Adjective '-ive') + [method] (Noun).",
    "optionReasons": [
      "Salah kelas kata: 'effect' adalah Noun, tidak tepat memodifikasi 'method'.",
      "Salah kelas kata: 'effectively' adalah Adverb, bukan Adjective.",
      "Salah kelas kata: 'effectiveness' adalah Noun.",
      "Tepat: sufiks '-ive' membentuk Adjective 'effective' yang menerangkan kata benda 'method'."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: effect -> bentuk Adjective (-ive)"
  },
  {
    "id": "q09a-5",
    "topicId": "ex-a2-spelling-word-formation",
    "question": "Before applying, check all four eligibility _____ listed on the official scholarship portal.",
    "options": [
      "criteria",
      "criterions",
      "criterion",
      "criterias"
    ],
    "correctIndex": 0,
    "formula": "Bentuk Jamak Akademik Tak Beraturan: criterion (tunggal) -> criteria (jamak); phenomenon -> phenomena; analysis -> analyses.",
    "forbiddenRule": "Hindari menambahkan akhiran '-s' pada 'criteria' ('criterias') atau memakai bentuk tunggal setelah 'all four'!",
    "sentenceAnatomy": "[all four eligibility] (Penanda jamak: 4) + [criteria] (Irregular Plural Noun).",
    "optionReasons": [
      "Tepat: 'criteria' adalah bentuk jamak baku dari 'criterion'.",
      "Salah bentuk: dalam bahasa Inggris akademik standar, bentuk jamak yang dipakai adalah 'criteria'.",
      "Salah jumlah: 'criterion' adalah bentuk tunggal, bertabrakan dengan angka 'four'.",
      "Tidak tepat: 'criteria' sudah jamak, sehingga 'criterias' adalah double plural yang selalu salah."
    ]
  },
  {
    "id": "q09a-6",
    "topicId": "ex-a2-spelling-word-formation",
    "question": "Because the coastal weather sensor was damaged, its overnight temperature readings became _____.",
    "options": [
      "inreliable",
      "unreliable",
      "disreliable",
      "nonrely"
    ],
    "correctIndex": 1,
    "formula": "Prefiks Negatif Kata Sifat: reliable -> unreliable (prefiks 'un-' adalah lawan kata baku untuk 'reliable').",
    "forbiddenRule": "Hindari menebak prefiks negatif secara acak ('inreliable', 'disreliable'); hafalkan pasangan prefiks baku.",
    "sentenceAnatomy": "[readings] + [became] (Linking Verb) + [unreliable] (Adjective berprefiks negatif).",
    "optionReasons": [
      "Salah prefiks: bentuk baku bahasa Inggris bukan 'inreliable'.",
      "Tepat: 'unreliable' (tidak dapat diandalkan) adalah bentuk Adjective berprefiks yang benar setelah 'became'.",
      "Salah prefiks: 'disreliable' bukan kata yang valid.",
      "Salah kelas kata dan bentuk: 'nonrely' tidak ada dalam bahasa Inggris."
    ]
  },
  {
    "id": "q09a-7",
    "topicId": "ex-a2-spelling-word-formation",
    "question": "Heavy tropical rain suddenly _____ the outdoor robotics demonstration yesterday afternoon.",
    "options": [
      "stoped",
      "stopping",
      "stopped",
      "stop"
    ],
    "correctIndex": 2,
    "formula": "CVC Doubling Lampau: stop (C-V-C 1 suku kata) -> stopped (gandakan 'p' sebelum '-ed') dengan penanda 'yesterday'.",
    "forbiddenRule": "Hindari menulis 'stoped' dengan satu huruf 'p' atau memakai V1 'stop' untuk keterangan 'yesterday'!",
    "sentenceAnatomy": "[Heavy tropical rain] + [stopped] (V2 dengan doubling 'p') + [yesterday afternoon].",
    "optionReasons": [
      "Salah ejaan: konsonan akhir 'p' wajib digandakan -> 'stopped'.",
      "Salah struktur: V-ing tanpa To Be tidak bisa menjadi Finite Verb utama.",
      "Tepat: 'stopped' memenuhi aturan CVC doubling sekaligus waktu lampau 'yesterday'.",
      "Salah tense: 'stop' (V1) bertabrakan dengan keterangan lampau 'yesterday'."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: stop (Simple Past, aturan CVC doubling)"
  },
  {
    "id": "q09a-8",
    "topicId": "ex-a2-spelling-word-formation",
    "question": "Revising long paragraphs improves the overall _____ of your TOEFL email response.",
    "options": [
      "clear",
      "clearly",
      "clarify",
      "clarity"
    ],
    "correctIndex": 3,
    "formula": "Word Formation Noun (-ity): clear (Adj) -> clarity (Noun) untuk mengisi posisi setelah 'the overall ___ of'.",
    "forbiddenRule": "Hindari menaruh Adjective ('clear') atau Verb ('clarify') di posisi Noun setelah 'the overall'!",
    "sentenceAnatomy": "[improves] + [the overall] (Det + Adj) + [clarity] (Noun '-ity') + [of your TOEFL email response].",
    "optionReasons": [
      "Salah kelas kata: 'clear' adalah Adjective, tidak boleh berdiri sebagai Head Noun setelah 'the overall'.",
      "Salah kelas kata: 'clearly' adalah Adverb.",
      "Salah kelas kata: 'clarify' adalah Verb.",
      "Tepat: 'clarity' adalah bentuk Noun baku dari 'clear' (kejelasan)."
    ]
  },
  {
    "id": "q14b-1",
    "topicId": "ex-b1-conditionals-relatives",
    "question": "In physics, water _____ when its temperature drops below zero degrees Celsius.",
    "options": [
      "freezes",
      "will freeze",
      "froze",
      "would freeze"
    ],
    "correctIndex": 0,
    "formula": "Zero Conditional (Fakta Ilmiah / Hukum Alam): If/When + Present Simple, Present Simple ('freezes').",
    "forbiddenRule": "Hindari memakai Past ('froze') atau Conditional Type 2 ('would freeze') untuk hukum fisika yang selalu benar!",
    "sentenceAnatomy": "[water freezes] (Present Simple fakta universal) + [when its temperature drops...] (Present Simple).",
    "optionReasons": [
      "Tepat: kebenaran ilmiah umum memakai Zero Conditional (Present Simple + Present Simple).",
      "Kurang tepat untuk hukum alam umum: Zero Conditional memakai Present Simple, bukan prediksi khusus 'will'.",
      "Salah tense: Simple Past seolah fakta itu hanya berlaku di masa lalu.",
      "Salah makna: 'would freeze' menandakan situasi khayalan, bukan fakta sains."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: freeze (Zero Conditional fakta ilmiah)"
  },
  {
    "id": "q14b-2",
    "topicId": "ex-b1-conditionals-relatives",
    "question": "If the municipal government _____ bike lanes next year, commuter cycling will rise sharply.",
    "options": [
      "will expand",
      "expands",
      "expanded",
      "would expand"
    ],
    "correctIndex": 1,
    "formula": "First Conditional (Prediksi Nyata): If + Present Simple ('expands'), Subject + will + V1 ('will rise').",
    "forbiddenRule": "Hindari menaruh 'will' di dalam klausa 'If' ('If the government will expand')!",
    "sentenceAnatomy": "[If the municipal government expands] (Present Simple di klausa If) -> [commuter cycling will rise] (will + V1).",
    "optionReasons": [
      "Tidak tepat: kata 'will' dilarang berada di dalam klausa syarat 'If' pada First Conditional.",
      "Tepat: subjek tunggal 'the municipal government' + Present Simple 'expands' berpasangan dengan 'will rise'.",
      "Salah pasangan: 'expanded' (V2) adalah Type 2 yang berpasangan dengan 'would', bukan 'will'.",
      "Tidak tepat: 'would' dilarang berada di dalam klausa 'If'."
    ],
    "productionSafe": true,
    "productionCue": "Kata dasar: expand (klausa If First Conditional)"
  },
  {
    "id": "q14b-3",
    "topicId": "ex-b1-conditionals-relatives",
    "question": "If evening shuttle buses ran until midnight, more part-time students _____ campus seminars.",
    "options": [
      "will attend",
      "attend",
      "would attend",
      "attended"
    ],
    "correctIndex": 2,
    "formula": "Second Conditional (Hipotesis Sekarang): If + Past Simple ('ran'), Subject + would/could + V1 ('would attend').",
    "forbiddenRule": "Hindari memasangkan klausa 'If + V2' ('ran') dengan 'will + V1' ('will attend')!",
    "sentenceAnatomy": "[If evening shuttle buses ran] (V2 hipotesis) -> [more part-time students would attend] (would + V1).",
    "optionReasons": [
      "Salah pasangan: 'will attend' berpasangan dengan Present Simple ('run'), bukan V2 ('ran').",
      "Salah: menghilangkan modal hipotesis 'would'.",
      "Tepat: Second Conditional memasangkan 'If + V2 (ran)' dengan 'would + V1 (would attend)'.",
      "Salah struktur: kedua klausa tidak boleh sama-sama Simple Past untuk pengandaian hipotesis."
    ],
    "productionSafe": false
  },
  {
    "id": "q14b-4",
    "topicId": "ex-b1-conditionals-relatives",
    "question": "The laboratory cannot release the test kit _____ every safety trial meets international benchmarks.",
    "options": [
      "if not",
      "without",
      "despite",
      "unless"
    ],
    "correctIndex": 3,
    "formula": "Konjungsi Syarat Negatif: UNLESS (= if ... not) + Klausa Positif Lengkap (Subject + Verb).",
    "forbiddenRule": "Hindari memakai 'without' atau 'despite' di depan Klausa lengkap (Subject + Verb)!",
    "sentenceAnatomy": "[cannot release] + [unless] (= kecuali jika) + [every safety trial meets...] (Klausa positif).",
    "optionReasons": [
      "Salah urutan: 'if not' tidak bisa langsung diikuti subjek 'every safety trial' tanpa mengubah kalimat.",
      "Salah kelas kata: 'without' adalah preposisi yang diikuti Noun/V-ing, bukan klausa S + V.",
      "Salah makna dan kelas kata: 'despite' adalah preposisi kontras, bukan konjungsi syarat.",
      "Tepat: 'unless' berarti 'kecuali jika' dan langsung diikuti klausa positif lengkap."
    ]
  },
  {
    "id": "q14b-5",
    "topicId": "ex-b1-conditionals-relatives",
    "question": "The marine biologist _____ led the coral reef survey received an ASEAN research grant.",
    "options": [
      "who",
      "which",
      "whom",
      "whose"
    ],
    "correctIndex": 0,
    "formula": "Defining Relative Clause (Orang sebagai Subjek): Person ('The marine biologist') + WHO/THAT + Verb ('led').",
    "forbiddenRule": "Hindari memakai 'which' untuk manusia atau 'whom' tepat sebelum kata kerja ('led')!",
    "sentenceAnatomy": "[The marine biologist] (Orang) + [who] (Subjek klausa) + [led...] (Verb) + [received...] (Verb utama).",
    "optionReasons": [
      "Tepat: 'who' merujuk pada manusia dan bertindak sebagai subjek dari kata kerja 'led'.",
      "Salah: 'which' hanya merujuk pada benda/hewan, bukan manusia.",
      "Salah posisi: 'whom' adalah bentuk objek (harus diikuti Subjek baru + Verb), bukan langsung Verb 'led'.",
      "Salah fungsi: 'whose' wajib diikuti kata benda milik langsung."
    ],
    "productionSafe": true,
    "productionCue": "Relative pronoun subjek orang",
    "acceptedAnswers": [
      "that"
    ]
  },
  {
    "id": "q14b-6",
    "topicId": "ex-b1-conditionals-relatives",
    "question": "Applicants _____ transcripts are written in another language must attach a certified translation.",
    "options": [
      "who",
      "whose",
      "which",
      "whom"
    ],
    "correctIndex": 1,
    "formula": "Defining Relative Clause Kepemilikan: Person/Thing + WHOSE + Noun ('transcripts') + Verb.",
    "forbiddenRule": "Hindari memakai 'who' atau 'whom' tepat di depan kata benda milik ('transcripts')!",
    "sentenceAnatomy": "[Applicants] + [whose transcripts] (= transkrip milik mereka) + [are written...] + [must attach...].",
    "optionReasons": [
      "Salah: 'who' tidak menyatakan kepemilikan atas kata benda 'transcripts'.",
      "Tepat: 'whose + Noun' menyatakan 'para pelamar yang transkripnya ditulis dalam bahasa lain'.",
      "Salah: 'which' tidak untuk manusia dan tidak menyatakan kepemilikan.",
      "Salah: 'whom' tidak menyatakan kepemilikan di depan 'transcripts'."
    ]
  },
  {
    "id": "q14b-7",
    "topicId": "ex-b1-conditionals-relatives",
    "question": "Bandung is the university city _____ several Indonesian aerospace startups began their research.",
    "options": [
      "which",
      "who",
      "where",
      "what"
    ],
    "correctIndex": 2,
    "formula": "Relative Adverb Tempat: Place Noun ('the university city') + WHERE + Klausa Lengkap (S + V + O).",
    "forbiddenRule": "Hindari memakai 'which' tanpa preposisi ('in which') bila klausa belakang sudah lengkap memiliki subjek dan objek!",
    "sentenceAnatomy": "[the university city] (Tempat) + [where] (= in which) + [several ... startups] (S) + [began] (V) + [their research] (O).",
    "optionReasons": [
      "Salah: tanpa preposisi 'in', 'which' tidak memiliki peran subjek/objek karena 'began' sudah punya subjek dan objek.",
      "Salah: 'who' hanya untuk manusia.",
      "Tepat: 'where' menggantikan 'in that city' di depan klausa lengkap S + V + O.",
      "Salah: 'what' tidak boleh muncul setelah antecedent 'the university city'."
    ],
    "productionSafe": false
  },
  {
    "id": "q14b-8",
    "topicId": "ex-b1-conditionals-relatives",
    "question": "Choose the Defining Relative Clause that is FREE from redundant object pronoun errors.",
    "options": [
      "The reference handbook that you recommended it helped me organize my essay.",
      "The reference handbook where you recommended helped me organize my essay.",
      "The reference handbook what you recommended helped me organize my essay.",
      "The reference handbook that you recommended helped me organize my essay."
    ],
    "correctIndex": 3,
    "formula": "Eliminasi Pronoun Objek Ganda: 'that' sudah mewakili objek dari 'recommended', sehingga tidak boleh menambah 'it' di belakangnya.",
    "forbiddenRule": "Hindari menulis 'the book that you recommended it' (Double Object Pronoun) atau 'the book what you recommended'!",
    "sentenceAnatomy": "[The reference handbook] + [that you recommended] (Objek 'that' sudah cukup) + [helped me...].",
    "optionReasons": [
      "Salah (Redundant Pronoun): 'it' menggandakan objek yang sudah diwakili oleh 'that'.",
      "Salah konektor: 'handbook' adalah benda objek, bukan tempat ('where').",
      "Salah konektor: 'what' tidak boleh diletakkan setelah kata benda 'handbook'.",
      "Tepat: bebas dari pronoun objek ganda dan menggunakan konektor benda 'that' secara presisi."
    ],
    "productionSafe": false
  }
];
