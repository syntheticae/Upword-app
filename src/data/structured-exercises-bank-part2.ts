import type { RawFourLayerQuestion } from "./structured-exercises-bank-part1";

export const STRUCTURED_BANK_PART2: RawFourLayerQuestion[] = [
  {
    "id": "q14-1",
    "topicId": "ex-tense-present-matrix",
    "question": "Dr. Lestari _____ marine biodiversity in Raja Ampat since 2018.",
    "options": [
      "has researched",
      "researches",
      "researched",
      "is researching"
    ],
    "correctIndex": 0,
    "formula": "Present Perfect: Subject + have/has + V3 ketika ada penanda durasi dari masa lalu hingga kini ('since 2018').",
    "forbiddenRule": "Hindari memakai Present Simple ('researches') atau Present Continuous ('is researching') untuk durasi 'since / for'!",
    "sentenceAnatomy": "[Dr. Lestari] (Tunggal) + [has researched] (Present Perfect) + [since 2018] (Titik awal hingga kini).",
    "optionReasons": [
      "Tepat: 'has researched' menghubungkan awal tahun 2018 sampai sekarang.",
      "Tidak tepat: Present Simple tidak boleh dipasangkan dengan 'since 2018'.",
      "Salah: Simple Past berarti risetnya sudah berhenti total, tidak cocok dengan 'since 2018'.",
      "Salah: Present Continuous hanya untuk aksi sekarang tanpa durasi 'since'."
    ]
  },
  {
    "id": "q14-2",
    "topicId": "ex-tense-present-matrix",
    "question": "Our engineering team _____ three major software patches last quarter.",
    "options": [
      "have released",
      "is releasing",
      "has released",
      "released"
    ],
    "correctIndex": 3,
    "formula": "Simple Past (V2) WAJIB dipakai jika ada keterangan waktu lampau yang sudah selesai tuntas ('last quarter', 'yesterday', 'in 2022', 'ago').",
    "forbiddenRule": "Hindari memakai Present Perfect ('has released') berdampingan dengan waktu lampau spesifik 'last quarter'!",
    "sentenceAnatomy": "[Our engineering team] + [released] (V2) + [last quarter] (Waktu lampau selesai).",
    "optionReasons": [
      "Salah: selain salah tense, 'team' di sini tunggal.",
      "Salah: Present Continuous bertabrakan dengan 'last quarter'.",
      "Tidak tepat: Present Perfect tidak boleh diikuti keterangan waktu lampau selesai ('last quarter').",
      "Tepat: Simple Past 'released' sesuai dengan 'last quarter'."
    ]
  },
  {
    "id": "q14-3",
    "topicId": "ex-tense-present-matrix",
    "question": "They have been negotiating the renewable energy treaty _____ nearly eight months.",
    "options": [
      "from",
      "during",
      "since",
      "for"
    ],
    "correctIndex": 3,
    "formula": "For + DURASI lama waktu (eight months, two hours) | Since + TITIK AWAL (2021, Monday, last July).",
    "forbiddenRule": "Hindari memakai 'since' sebelum satuan durasi ('since eight months')!",
    "sentenceAnatomy": "[have been negotiating] (Present Perfect Continuous) + [for] + [nearly eight months] (Durasi).",
    "optionReasons": [
      "Salah: 'from' butuh pasangan 'to/until', bukan penanda durasi Perfect.",
      "Salah: 'during' tidak digunakan untuk durasi Present Perfect Continuous.",
      "Salah: 'since' wajib diikuti titik awal waktu (misal 'since January'), bukan lama waktu.",
      "Tepat: 'nearly eight months' adalah durasi sehingga wajib memakai 'for'."
    ]
  },
  {
    "id": "q14-4",
    "topicId": "ex-tense-present-matrix",
    "question": "Please lower your voice; the candidates _____ their listening mock test right now.",
    "options": [
      "take",
      "are taking",
      "took",
      "have taken"
    ],
    "correctIndex": 1,
    "formula": "Present Continuous (am/is/are + V-ing) untuk aksi yang sedang berlangsung tepat pada detik bicara ('right now', 'Please lower your voice').",
    "forbiddenRule": "Jangan memakai Present Simple ('take') untuk aksi yang sedang berlangsung saat ini juga!",
    "sentenceAnatomy": "[the candidates] (Jamak) + [are taking] (Present Continuous) + [right now].",
    "optionReasons": [
      "Salah: Present Simple menyatakan kebiasaan berulang, bukan kejadian detik ini.",
      "Tepat: 'are taking' menggambarkan ujian yang sedang berlangsung sekarang.",
      "Salah: Simple Past untuk masa lampau.",
      "Salah: Present Perfect berarti sudah selesai (bertentangan dengan 'lower your voice')."
    ]
  },
  {
    "id": "q14-5",
    "topicId": "ex-tense-present-matrix",
    "question": "So far this semester, the lab assistant _____ over forty essays for Band 8 feedback.",
    "options": [
      "has graded",
      "was grading",
      "graded",
      "grades"
    ],
    "correctIndex": 0,
    "formula": "Penanda Akumulasi Hingga Kini ('so far', 'up to now', 'yet', 'already', 'recently') -> Present Perfect (have/has + V3).",
    "forbiddenRule": "Hindari memakai Simple Past ('graded') ketika ada penanda 'So far this semester' (semester belum selesai)!",
    "sentenceAnatomy": "[So far this semester] (Belum usai) + [the lab assistant] (Tunggal) + [has graded] (Present Perfect).",
    "optionReasons": [
      "Tepat: 'So far' adalah pemicu wajib Present Perfect -> 'has graded'.",
      "Salah: Past Continuous untuk aksi lampau.",
      "Salah: Simple Past untuk periode yang sudah tutup/selesai.",
      "Salah: Present Simple tidak mencerminkan akumulasi hasil hingga kini."
    ]
  },
  {
    "id": "q14-6",
    "topicId": "ex-tense-present-matrix",
    "question": "Water _____ at 100 degrees Celsius at standard atmospheric pressure.",
    "options": [
      "has boiled",
      "boils",
      "is boiling",
      "boiled"
    ],
    "correctIndex": 1,
    "formula": "Fakta Ilmiah & Hukum Alam Abadi -> SELALU Present Simple (V1 / V1+s/es).",
    "forbiddenRule": "Jangan memakai Continuous atau Past untuk fakta ilmiah universal yang selalu berlaku.",
    "sentenceAnatomy": "[Water] (Uncountable Tunggal) + [boils] (Present Simple fakta ilmiah).",
    "optionReasons": [
      "Salah: Present Perfect tidak dipakai untuk hukum fisika umum.",
      "Tepat: kebenaran ilmiah umum wajib Present Simple 'boils'.",
      "Salah: 'is boiling' hanya untuk air yang sedang mendidih di panci detik ini.",
      "Salah: Simple Past seolah-olah hukum fisika itu hanya berlaku di masa lalu."
    ]
  },
  {
    "id": "q14-7",
    "topicId": "ex-tense-present-matrix",
    "question": "My eyes are tired because I _____ journal articles non-stop for three hours.",
    "options": [
      "read",
      "am reading",
      "have been reading",
      "was reading"
    ],
    "correctIndex": 2,
    "formula": "Present Perfect Continuous (have/has + been + V-ing) menekankan durasi aksi aktif ('for three hours') yang efeknya terasa sekarang ('eyes are tired').",
    "forbiddenRule": "Hindari memakai 'am reading' bersama durasi 'for three hours'!",
    "sentenceAnatomy": "Efek sekarang ('are tired') + aksi berkelanjutan [have been reading] + [for three hours].",
    "optionReasons": [
      "Salah: Present Simple tidak cocok dengan durasi 'for three hours'.",
      "Tidak tepat: 'am reading' tidak boleh digabung dengan 'for three hours'.",
      "Tepat: 'have been reading' menekankan aktivitas panjang yang baru/masih berlangsung hingga kini.",
      "Salah: 'was reading' terputus dari konteks 'are tired' sekarang."
    ]
  },
  {
    "id": "q14-8",
    "topicId": "ex-tense-present-matrix",
    "question": "Has the admissions office _____ the interview schedule yet?",
    "options": [
      "announce",
      "announcing",
      "announced",
      "announces"
    ],
    "correctIndex": 2,
    "formula": "Tanya Present Perfect: Has/Have + Subject + V3 + yet?",
    "forbiddenRule": "Hindari memakai V1 ('announce') setelah 'Has'!",
    "sentenceAnatomy": "[Has] + [the admissions office] + [announced] (V3) + [yet].",
    "optionReasons": [
      "Salah: 'announce' adalah V1, hanya dipakai setelah 'Does'.",
      "Salah: 'Has + S + V-ing' kurang 'been'.",
      "Tepat: 'Has + S + V3 (announced) + yet' adalah bentuk tanya Present Perfect yang sah.",
      "Salah: V1+s tidak boleh bertemu 'Has'."
    ]
  },
  {
    "id": "q15-1",
    "topicId": "ex-tense-past-matrix",
    "question": "By the time the firefighters reached the warehouse, the smoke _____ into the upper floor.",
    "options": [
      "was spreading",
      "spread",
      "had already spread",
      "has already spread"
    ],
    "correctIndex": 2,
    "formula": "Urutan 2 Kejadian Lampau: By the time + S + V2 (Kejadian 2), S + HAD + V3 (Kejadian 1 yang lebih dulu selesai).",
    "forbiddenRule": "Hindari memakai Present Perfect ('has spread') bersama klausa lampau 'By the time ... reached'!",
    "sentenceAnatomy": "[By the time ... reached] (Kejadian 2: V2) -> [had already spread] (Kejadian 1: Past Perfect).",
    "optionReasons": [
      "Kurang tepat untuk kata 'already' yang menegaskan kejadian lebih dulu rampung.",
      "Kurang presisi: tidak menegaskan bahwa penyebaran asap sudah terjadi SEBELUM pemadam tiba.",
      "Tepat: 'By the time + V2' berpasangan baku dengan Past Perfect 'had already spread' (V3 dari spread tetap spread).",
      "Tidak tepat: 'has' adalah Present, bertabrakan dengan waktu lampau 'reached'."
    ]
  },
  {
    "id": "q15-2",
    "topicId": "ex-tense-past-matrix",
    "question": "While the students _____ the chemistry experiment, the power suddenly went out.",
    "options": [
      "had conducted",
      "have conducted",
      "conducted",
      "were conducting"
    ],
    "correctIndex": 3,
    "formula": "Interupsi Lampau: While + Past Continuous (was/were + V-ing), Simple Past (V2 'went out').",
    "forbiddenRule": "Hindari memakai Present Perfect bersama 'went out', dan utamakan Past Continuous tepat setelah 'While' untuk aksi latar yang terpotong!",
    "sentenceAnatomy": "[While] + [the students were conducting] (Aksi panjang terinterupsi) + [the power went out] (Aksi penyela V2).",
    "optionReasons": [
      "Salah makna: Past Perfect berarti eksperimen sudah selesai sebelum listrik padam.",
      "Salah: Present Perfect bertabrakan dengan 'went out'.",
      "Kurang tepat: Simple Past tidak menunjukkan eksperimen sedang berlangsung saat listrik padam.",
      "Tepat: 'While + Past Continuous' menggambarkan latar aksi yang terpotong kejadian 'went out'."
    ]
  },
  {
    "id": "q15-3",
    "topicId": "ex-tense-past-matrix",
    "question": "After the panel _____ all twenty proposals, they announced the grant recipients.",
    "options": [
      "reviews",
      "has reviewed",
      "was review",
      "had reviewed"
    ],
    "correctIndex": 3,
    "formula": "After + Past Perfect (had + V3 = Kejadian 1), Simple Past (V2 = Kejadian 2).",
    "forbiddenRule": "Hindari memakai 'has reviewed' (Present) bersama 'announced' (Past) atau menulis 'was + V1' ('was review')!",
    "sentenceAnatomy": "[After] + [the panel had reviewed] (Lebih dulu) -> [they announced] (Belakangan: V2).",
    "optionReasons": [
      "Salah: Present Simple bertabrakan dengan 'announced'.",
      "Salah: Present Perfect tidak boleh dipasangkan dengan 'announced'.",
      "Tidak tepat: 'was' tidak pernah boleh bertemu V1 'review'.",
      "Tepat: meninjau proposal terjadi lebih dulu sebelum pengumuman -> 'had reviewed'."
    ]
  },
  {
    "id": "q15-4",
    "topicId": "ex-tense-past-matrix",
    "question": "Before she moved to Melbourne in 2022, Ayu _____ English in Surabaya for five years.",
    "options": [
      "had been teaching",
      "teaches",
      "is teaching",
      "has taught"
    ],
    "correctIndex": 0,
    "formula": "Durasi sebelum titik waktu lampau ('Before she moved... for five years') -> Past Perfect Continuous (had been + V-ing).",
    "forbiddenRule": "Hindari memakai Present Perfect ('has taught') untuk durasi yang sudah berakhir sebelum peristiwa lampau ('moved in 2022')!",
    "sentenceAnatomy": "[Before she moved] (Titik lampau) + [had been teaching] (Durasi sebelum titik itu) + [for five years].",
    "optionReasons": [
      "Tepat: 'had been teaching ... for five years' sebelum titik lampau 'moved'.",
      "Salah: Present Simple bertabrakan dengan waktu lampau 2022.",
      "Salah: Present Continuous tidak cocok dengan masa lalu.",
      "Tidak tepat: 'has taught' merujuk hingga sekarang, padahal durasi itu berakhir saat dia pindah 2022."
    ]
  },
  {
    "id": "q15-5",
    "topicId": "ex-tense-past-matrix",
    "question": "At 9:30 PM last night, I _____ my presentation slides while my brother was cooking dinner.",
    "options": [
      "had edited",
      "was editing",
      "am editing",
      "edited"
    ],
    "correctIndex": 1,
    "formula": "Dua aksi paralel sedang berlangsung bersamaan di masa lampau ('while ... was cooking') -> Past Continuous + Past Continuous.",
    "forbiddenRule": "Hindari memakai 'am editing' untuk keterangan 'last night'!",
    "sentenceAnatomy": "[At 9:30 PM last night] + [I was editing] (Past Cont) + [while my brother was cooking] (Past Cont).",
    "optionReasons": [
      "Salah makna: 'had edited' berarti sudah selesai sebelum jam 9:30.",
      "Tepat: dua aksi berlangsung serentak di masa lampau -> 'was editing'.",
      "Salah: 'am' adalah Present, bertabrakan dengan 'last night'.",
      "Kurang tepat: titik jam spesifik 'At 9:30 PM' + 'while ... was cooking' menuntut Past Continuous."
    ]
  },
  {
    "id": "q15-6",
    "topicId": "ex-tense-past-matrix",
    "question": "The historians finally _____ the lost manuscript in a private archive in 1994.",
    "options": [
      "discover",
      "discovered",
      "had discovered",
      "have discovered"
    ],
    "correctIndex": 1,
    "formula": "Satu kejadian lampau tunggal dengan tahun spesifik ('in 1994') -> Simple Past (V2) saja, BUKAN Past Perfect!",
    "forbiddenRule": "Hindari memakai Past Perfect ('had discovered') atau Present Perfect ('have discovered') untuk satu kejadian lampau tunggal tanpa kejadian pembanding kedua!",
    "sentenceAnatomy": "[The historians] + [discovered] (Simple Past V2) + [in 1994] (1 titik lampau spesifik).",
    "optionReasons": [
      "Salah: Present Simple bertabrakan dengan 1994.",
      "Tepat: satu peristiwa tuntas di tahun 1994 memakai Simple Past 'discovered'.",
      "Salah: Past Perfect hanya dipakai jika ada kejadian lampau kedua yang terjadi sesudahnya.",
      "Tidak tepat: Present Perfect dilarang bertemu 'in 1994'."
    ]
  },
  {
    "id": "q15-7",
    "topicId": "ex-tense-past-matrix",
    "question": "She realized she _____ her passport on the kitchen counter only after reaching the airport.",
    "options": [
      "had left",
      "was leaving",
      "has left",
      "leaves"
    ],
    "correctIndex": 0,
    "formula": "Menyadari belakangan ('realized' = V2) bahwa paspor tertinggal LEBIH DULU -> Past Perfect ('had left').",
    "forbiddenRule": "Hindari memakai 'has left' setelah induk lampau 'realized'!",
    "sentenceAnatomy": "[She realized] (Kejadian 2: V2) + [she had left her passport] (Kejadian 1: Past Perfect).",
    "optionReasons": [
      "Tepat: paspor tertinggal lebih dulu di rumah sebelum dia sadar di bandara -> 'had left'.",
      "Salah: tidak bermakna sedang meninggalkan saat sadar.",
      "Salah: Present Perfect bertabrakan dengan 'realized'.",
      "Salah: Present Simple tidak cocok dengan 'realized'."
    ]
  },
  {
    "id": "q15-8",
    "topicId": "ex-tense-past-matrix",
    "question": "When the alarm _____, everyone calmly evacuated the building.",
    "options": [
      "had been sounding",
      "was sounding",
      "sounded",
      "has sounded"
    ],
    "correctIndex": 2,
    "formula": "Dua kejadian lampau berurutan cepat (sebab -> reaksi langsung): When + Simple Past (V2), Simple Past (V2).",
    "forbiddenRule": "Jangan memakai Present Perfect ('has sounded') bersama reaksi lampau 'evacuated'.",
    "sentenceAnatomy": "[When the alarm sounded] (Pemicu V2), [everyone evacuated] (Reaksi langsung V2).",
    "optionReasons": [
      "Salah konteks: tidak ada penanda durasi sebelum evakuasi.",
      "Kurang tepat: bunyi pemicu yang langsung diikuti evakuasi memakai Simple Past.",
      "Tepat: urutan sebab-akibat lampau langsung memakai 'sounded' -> 'evacuated'.",
      "Salah: 'has sounded' adalah Present Perfect, bertabrakan dengan 'evacuated'."
    ]
  },
  {
    "id": "q16-1",
    "topicId": "ex-tense-future-matrix",
    "question": "We will email the official score certificate as soon as the verification process _____.",
    "options": [
      "will complete",
      "completes",
      "completed",
      "will be completing"
    ],
    "correctIndex": 1,
    "formula": "Time Clause Future: As soon as / When / Before / After / Until + PRESENT SIMPLE (V1/s), S + will + V1.",
    "forbiddenRule": "Hindari menaruh 'will' tepat di dalam klausa waktu ('as soon as ... will complete')!",
    "sentenceAnatomy": "[We will email...] (Future) + [as soon as] (Time Clause) + [the verification process completes] (Present Simple).",
    "optionReasons": [
      "Tidak tepat: 'will' dilarang keras muncul di dalam klausa waktu setelah 'as soon as'.",
      "Tepat: klausa waktu masa depan wajib memakai Present Simple ('completes').",
      "Salah: Simple Past bertabrakan dengan 'will email'.",
      "Tidak tepat: mengandung 'will' di dalam time clause."
    ]
  },
  {
    "id": "q16-2",
    "topicId": "ex-tense-future-matrix",
    "question": "By December 2028, the consortium _____ the high-speed rail extension.",
    "options": [
      "completes",
      "will have completed",
      "has completed",
      "will complete"
    ],
    "correctIndex": 1,
    "formula": "Future Perfect: By + [Batas Waktu Masa Depan] -> Subject + will have + V3 (akan sudah selesai sebelum batas waktu itu).",
    "forbiddenRule": "Hindari memakai 'will + V1' biasa atau Present Perfect ('has completed') untuk penanda batas waktu depan 'By December 2028'!",
    "sentenceAnatomy": "[By December 2028] (Batas waktu depan) + [the consortium] + [will have completed] (Future Perfect).",
    "optionReasons": [
      "Salah: Present Simple tidak menyatakan target selesai masa depan.",
      "Tepat: 'will have + V3' menyatakan proyek sudah rampung sebelum akhir Desember 2028.",
      "Salah: 'has completed' untuk hasil yang sudah selesai sekarang, bukan 2028.",
      "Kurang tepat: penanda 'By + waktu depan' menuntut aspek selesai (Future Perfect)."
    ]
  },
  {
    "id": "q16-3",
    "topicId": "ex-tense-future-matrix",
    "question": "At 10:00 AM tomorrow, the keynote speaker _____ the plenary session on AI linguistics.",
    "options": [
      "addresses",
      "will address",
      "has addressed",
      "will be addressing"
    ],
    "correctIndex": 3,
    "formula": "Future Continuous: At + [Jam/Titik Spesifik Masa Depan] -> Subject + will be + V-ing (akan sedang berlangsung).",
    "forbiddenRule": "Jangan memakai Present Perfect untuk waktu 'tomorrow'!",
    "sentenceAnatomy": "[At 10:00 AM tomorrow] (Titik waktu spesifik depan) + [will be addressing] (Future Continuous).",
    "optionReasons": [
      "Salah: tidak menonjolkan progres pada jam spesifik tersebut.",
      "Kurang presisi: titik jam tepat besok ('At 10:00 AM tomorrow') menekankan aksi yang sedang berlangsung.",
      "Tidak tepat: Present Perfect dilarang dengan 'tomorrow'.",
      "Tepat: 'will be + V-ing' menggambarkan aksi yang sedang berlangsung pada pukul 10 besok."
    ]
  },
  {
    "id": "q16-4",
    "topicId": "ex-tense-future-matrix",
    "question": "By next October, Professor Wijaya _____ at this university for thirty years.",
    "options": [
      "has been teaching",
      "will teach",
      "will have been teaching",
      "will be teaching"
    ],
    "correctIndex": 2,
    "formula": "Future Perfect Continuous: By + [Waktu Depan] + ... + for [Durasi] -> will have been + V-ing.",
    "forbiddenRule": "Hindari memakai Present Perfect Continuous ('has been teaching') bila tolok ukurnya masa depan ('By next October')!",
    "sentenceAnatomy": "[By next October] (Batas depan) + [will have been teaching] + [for thirty years] (Durasi).",
    "optionReasons": [
      "Salah: 'has been teaching' berhenti di hari ini, bukan Oktober tahun depan.",
      "Salah: tidak mencerminkan durasi 30 tahun hingga Oktober depan.",
      "Tepat: kombinasi 'By + masa depan' + 'for + durasi' mewajibkan Future Perfect Continuous.",
      "Salah: Future Continuous tidak dipakai bersama penanda akumulasi 'By ... for 30 years'."
    ]
  },
  {
    "id": "q16-5",
    "topicId": "ex-tense-future-matrix",
    "question": "Do not submit the form until you _____ every mandatory field.",
    "options": [
      "will verify",
      "would verify",
      "have verified",
      "verified"
    ],
    "correctIndex": 2,
    "formula": "Time Clause 'until': gunakan Present Simple atau Present Perfect ('have verified' = selesai memeriksa) tanpa 'will'.",
    "forbiddenRule": "Hindari menaruh 'will' atau 'would' setelah 'until' dalam perintah/rencana masa depan!",
    "sentenceAnatomy": "[Do not submit] (Imperative) + [until] (Time Clause) + [you have verified] (Present Perfect).",
    "optionReasons": [
      "Tidak tepat: 'will' dilarang di dalam klausa waktu 'until'.",
      "Salah: 'would' tidak sah di dalam time clause perintah sekarang.",
      "Tepat: Present Perfect di dalam 'until' menekankan verifikasi harus rampung dulu sebelum mengirim.",
      "Salah: Simple Past bertabrakan dengan perintah masa kini/depan."
    ]
  },
  {
    "id": "q16-6",
    "topicId": "ex-tense-future-matrix",
    "question": "Look at those dark storm clouds gathering; it _____ within minutes.",
    "options": [
      "is going to rain",
      "rained",
      "will have rained",
      "rains"
    ],
    "correctIndex": 0,
    "formula": "Prediksi Berdasarkan Bukti Fisik Nyata Saat Ini ('Look at those dark clouds') -> be going to + V1.",
    "forbiddenRule": "Jangan memakai Simple Present atau Simple Past untuk prediksi langsung berbasis bukti visual sekarang.",
    "sentenceAnatomy": "Bukti visual ('dark storm clouds') -> prediksi dekat [is going to rain].",
    "optionReasons": [
      "Tepat: 'is going to + V1' adalah bentuk paling akurat untuk prediksi dari bukti nyata di depan mata.",
      "Salah: Simple Past untuk kejadian lampau.",
      "Salah: Future Perfect butuh batas waktu 'by...'.",
      "Salah: Present Simple hanya untuk rutinitas/jadwal resmi."
    ]
  },
  {
    "id": "q16-7",
    "topicId": "ex-tense-future-matrix",
    "question": "By the time the delegates _____ at the auditorium, the opening video will have started.",
    "options": [
      "will arrive",
      "will have arrived",
      "arrived",
      "arrive"
    ],
    "correctIndex": 3,
    "formula": "By the time + PRESENT SIMPLE (tanpa 'will'), S + will have + V3 (Future Perfect).",
    "forbiddenRule": "Hindari menaruh 'will' di dalam klausa 'By the time ...' ketika induknya Future Perfect!",
    "sentenceAnatomy": "[By the time the delegates arrive] (Present Simple) + [will have started] (Future Perfect).",
    "optionReasons": [
      "Tidak tepat: 'will' tidak boleh muncul setelah 'By the time'.",
      "Tidak tepat: tidak boleh ada 'will' dalam klausa waktu.",
      "Salah: 'arrived' (V2) berpasangan dengan 'had started' (Past Perfect), bukan 'will have started'.",
      "Tepat: Present Simple 'arrive' berpasangan baku dengan Future Perfect 'will have started'."
    ]
  },
  {
    "id": "q16-8",
    "topicId": "ex-tense-future-matrix",
    "question": "According to the official timetable, the express ferry to Bali _____ at 06:15 tomorrow.",
    "options": [
      "departs",
      "is going to departing",
      "departed",
      "will have departed"
    ],
    "correctIndex": 0,
    "formula": "Jadwal Resmi Transportasi / Acara Tetap ('official timetable') -> Present Simple ('departs') meski waktunya 'tomorrow'.",
    "forbiddenRule": "Hindari menulis 'is going to + V-ing' ('is going to departing'). Setelah 'going to' wajib V1.",
    "sentenceAnatomy": "[According to the official timetable] -> [the express ferry departs] (Present Simple jadwal tetap).",
    "optionReasons": [
      "Tepat: jadwal resmi kereta, pesawat, feri, dan jadwal kuliah memakai Present Simple.",
      "Tidak tepat: 'going to' tidak pernah diikuti V-ing.",
      "Salah: Simple Past bertabrakan dengan 'tomorrow'.",
      "Salah: Future Perfect tanpa 'by' tidak menyatakan jam keberangkatan."
    ]
  },
  {
    "id": "q17-1",
    "topicId": "ex-adv-passive-causative",
    "question": "The rare manuscripts _____ carefully in a climate-controlled vault right now.",
    "options": [
      "are storing",
      "were store",
      "are being stored",
      "have stored"
    ],
    "correctIndex": 2,
    "formula": "Present Continuous Passive: Subject Benda Jamak + are + being + V3 ('right now').",
    "forbiddenRule": "Hindari memakai bentuk aktif ('are storing') untuk benda mati yang tidak bisa menyimpan dirinya sendiri, dan hindari menulis 'were + V1'!",
    "sentenceAnatomy": "[The rare manuscripts] (Penerima aksi = Pasif, Jamak) + [are being stored] (Cont Passive) + [right now].",
    "optionReasons": [
      "Salah voice: 'are storing' bermakna aktif (naskah sedang menyimpan sesuatu).",
      "Tidak tepat: 'were' tidak boleh diikuti V1 'store'.",
      "Tepat: 'are being + V3' menyatakan sedang disimpan sekarang.",
      "Salah voice: 'have stored' bermakna aktif."
    ]
  },
  {
    "id": "q17-2",
    "topicId": "ex-adv-passive-causative",
    "question": "Choose the sentence that is grammatically CORRECT.",
    "options": [
      "A minor power outage is consisted of three stages.",
      "A minor power outage was occurred during the evening exam.",
      "A minor power outage was happened during the evening exam.",
      "A minor power outage happened during the evening exam."
    ],
    "correctIndex": 3,
    "formula": "Intransitive Verbs (happen, occur, arrive, appear, disappear, exist, consist) TIDAK punya objek -> SELALU AKTIF.",
    "forbiddenRule": "Hindari mempasifkan 'happen', 'occur', 'arrive', atau 'consist'! ('was happened' dan 'was occurred' selalu salah).",
    "sentenceAnatomy": "[A minor power outage] + [happened] (Intransitive Verb aktif).",
    "optionReasons": [
      "Tidak tepat: 'consist of' selalu aktif, tidak pernah 'is consisted of'.",
      "Tidak tepat: 'occur' adalah intransitive verb, tidak bisa menjadi 'was occurred'.",
      "Tidak tepat: 'happen' adalah intransitive verb yang mustahil dipasifkan.",
      "Tepat: bentuk aktif Simple Past 'happened'."
    ]
  },
  {
    "id": "q17-3",
    "topicId": "ex-adv-passive-causative",
    "question": "The chief editor had the journalist _____ every statistical claim before publication.",
    "options": [
      "verify",
      "to verify",
      "verified",
      "verifying"
    ],
    "correctIndex": 0,
    "formula": "Causative Aktif (Have / Make / Let): have + PERSON ('the journalist') + V1 MURNI (tanpa 'to').",
    "forbiddenRule": "Hindari menaruh 'to' setelah 'have/make/let + Person'! ('had the journalist to verify' salah).",
    "sentenceAnatomy": "[had] (Causative) + [the journalist] (Orang pelaku) + [verify] (Bare Infinitive V1).",
    "optionReasons": [
      "Tepat: 'have + Person + V1 murni' berarti menyuruh sang jurnalis memverifikasi.",
      "Salah: 'to V1' adalah milik 'get + Person', bukan 'have + Person'.",
      "Salah: V3 hanya dipakai bila objeknya adalah BENDA ('had the claim verified').",
      "Salah: V-ing bukan bentuk baku Causative perintah ini."
    ]
  },
  {
    "id": "q17-4",
    "topicId": "ex-adv-passive-causative",
    "question": "Before moving into the studio, we need to get the acoustic panels _____.",
    "options": [
      "install",
      "installed",
      "to install",
      "installing"
    ],
    "correctIndex": 1,
    "formula": "Causative Pasif: have / get + THING ('the acoustic panels') + V3 ('installed').",
    "forbiddenRule": "Hindari memakai V1 atau 'to V1' jika objek setelah 'have/get' adalah BENDA yang menerima pekerjaan!",
    "sentenceAnatomy": "[get] (Causative) + [the acoustic panels] (Benda penerima aksi) + [installed] (V3).",
    "optionReasons": [
      "Salah: panel akustik tidak bisa memasang sendiri (bukan pelaku aktif).",
      "Tepat: 'get + Benda + V3' berarti meminta panel akustik dipasang oleh teknisi.",
      "Salah: 'to V1' khusus untuk 'get + Person' (orang pelaku).",
      "Salah: V-ing bermakna aktif."
    ]
  },
  {
    "id": "q17-5",
    "topicId": "ex-adv-passive-causative",
    "question": "The dean finally got the visiting professor _____ an extra seminar on academic writing.",
    "options": [
      "delivered",
      "delivering",
      "deliver",
      "to deliver"
    ],
    "correctIndex": 3,
    "formula": "Causative Aktif dengan GET: get + PERSON ('the visiting professor') + TO + V1.",
    "forbiddenRule": "Bedakan! 'Have/Make + Person + V1' (tanpa to), tetapi 'Get + Person + TO V1' (WAJIB 'to')!",
    "sentenceAnatomy": "[got] (Causative) + [the visiting professor] (Orang pelaku) + [to deliver] (To-Infinitive).",
    "optionReasons": [
      "Salah: V3 dipakai jika objeknya benda ('got the seminar delivered').",
      "Salah: tidak sesuai pola causative 'get + Person'.",
      "Salah: 'deliver' tanpa 'to' adalah pola 'have/make/let', bukan 'get'.",
      "Tepat: 'get + Person + to V1' bermakna berhasil membujuk/meminta seseorang melakukan sesuatu."
    ]
  },
  {
    "id": "q17-6",
    "topicId": "ex-adv-passive-causative",
    "question": "All sensitive participant records must _____ before the dataset is shared publicly.",
    "options": [
      "be anonymizing",
      "been anonymized",
      "be anonymized",
      "anonymize"
    ],
    "correctIndex": 2,
    "formula": "Modal Passive: Modal ('must/should/can/will') + BE + V3.",
    "forbiddenRule": "Hindari menulis 'must + V3' tanpa 'be' atau 'must been V3'!",
    "sentenceAnatomy": "[All sensitive participant records] (Benda -> Pasif) + [must be anonymized] (Modal + be + V3).",
    "optionReasons": [
      "Salah voice: 'be anonymizing' bermakna aktif berlangsung.",
      "Tidak tepat: setelah modal wajib 'be' (bukan 'been' tanpa 'have').",
      "Tepat: 'must + be + V3' adalah rumus Modal Passive baku.",
      "Salah voice: bermakna aktif (data menganonimkan sesuatu)."
    ]
  },
  {
    "id": "q17-7",
    "topicId": "ex-adv-passive-causative",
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
    "id": "q17-8",
    "topicId": "ex-adv-passive-causative",
    "question": "The interns were made _____ the entire safety briefing after missing the first session.",
    "options": [
      "to attend",
      "attending",
      "attended",
      "attend"
    ],
    "correctIndex": 0,
    "formula": "Pengecualian Pasif dari MAKE: Aktif 'made them attend' (tanpa to) -> Pasif 'were made TO attend' (WAJIB 'to')!",
    "forbiddenRule": "Hati-hati! 'Make' aktif tanpa 'to', tetapi saat diubah ke PASIF ('be made ...'), partikel 'to' WAJIB muncul kembali!",
    "sentenceAnatomy": "[The interns] + [were made] (Passive Causative) + [to attend] (To-Infinitive).",
    "optionReasons": [
      "Tepat: dalam bentuk pasif, 'be made' wajib diikuti 'to + V1' ('were made to attend').",
      "Salah: V-ing tidak sah setelah 'be made'.",
      "Salah: V3 tidak tepat di sini.",
      "Salah kesalahan umum C1: 'attend' tanpa 'to' hanya sah pada bentuk aktif ('made the interns attend')."
    ]
  },
  {
    "id": "q18-1",
    "topicId": "ex-adv-clauses-appositive",
    "question": "Lake Toba, _____ is the largest volcanic lake in the world, attracts geologists globally.",
    "options": [
      "what",
      "which",
      "where",
      "that"
    ],
    "correctIndex": 1,
    "formula": "Non-Defining Adjective Clause (diapit koma): gunakan 'which' (benda) atau 'who' (orang) + Verb.",
    "forbiddenRule": "Hindari memakai 'that' setelah tanda koma! Dan hindari memakai 'where' jika langsung diikuti Verb ('is') tanpa Subjek baru.",
    "sentenceAnatomy": "Lake Toba, + [which] (Subjek klausa benda setelah koma) + [is ...], attracts...",
    "optionReasons": [
      "Salah: 'what' tidak boleh merujuk pada kata benda di depannya ('Lake Toba').",
      "Tepat: 'which' sah setelah koma dan berfungsi sebagai subjek dari 'is'.",
      "Salah kesalahan umum: 'where' adalah relative adverb (butuh S + V di belakangnya), bukan subjek dari 'is'.",
      "Tidak tepat: 'that' dilarang keras muncul setelah tanda koma."
    ]
  },
  {
    "id": "q18-2",
    "topicId": "ex-adv-clauses-appositive",
    "question": "The biochemist _____ research revolutionized mRNA vaccines received the highest honor.",
    "options": [
      "whom",
      "which",
      "who",
      "whose"
    ],
    "correctIndex": 3,
    "formula": "Kepemilikan dalam Relative Clause: whose + NOUN ('research') + Verb.",
    "forbiddenRule": "Hindari memakai 'who' atau 'whom' tepat sebelum kata benda milik ('research')!",
    "sentenceAnatomy": "[The biochemist] + [whose research] (riset miliknya) + [revolutionized...].",
    "optionReasons": [
      "Salah: 'whom' diikuti Subject orang + Verb, bukan Noun kepemilikan.",
      "Salah: 'which' untuk benda, bukan kepemilikan orang.",
      "Salah: 'who' langsung diikuti Verb, bukan Noun milik ('research').",
      "Tepat: 'whose + Noun' menyatakan 'yang risetnya merevolusi...'."
    ]
  },
  {
    "id": "q18-3",
    "topicId": "ex-adv-clauses-appositive",
    "question": "_____, a pioneer in computational linguistics, delivered the inaugural lecture.",
    "options": [
      "Who Dr. Karina",
      "Because Dr. Karina",
      "Dr. Karina is",
      "Dr. Karina"
    ],
    "correctIndex": 3,
    "formula": "Appositive Pattern: Subject ('Dr. Karina'), [Noun Phrase tanpa Verb], Verb utama ('delivered').",
    "forbiddenRule": "Hindari menambah Verb kedua ('Dr. Karina is') atau connector ('Because') saat Verb utama 'delivered' sudah ada!",
    "sentenceAnatomy": "[Dr. Karina] (Subjek) + [, a pioneer...,] (Appositive) + [delivered] (Finite Verb).",
    "optionReasons": [
      "Salah: 'Who' tidak gramatikal di awal kalimat berita ini.",
      "Salah: 'Because' membuat kalimat menjadi Fragment tanpa klausa kedua.",
      "Salah: menciptakan dua Finite Verb ('is' dan 'delivered') tanpa penghubung.",
      "Tepat: 'Dr. Karina' menjadi Subjek tunggal yang dijelaskan oleh appositive dan berpredikat 'delivered'."
    ]
  },
  {
    "id": "q18-4",
    "topicId": "ex-adv-clauses-appositive",
    "question": "_____ surprised the economists most was the speed of the rural digital recovery.",
    "options": [
      "It",
      "What",
      "Which",
      "That"
    ],
    "correctIndex": 1,
    "formula": "Noun Clause Subject tanpa Antecedent: What (= The thing that) + Verb ('surprised') + ... + Verb Utama ('was').",
    "forbiddenRule": "Bedakan! 'What' sekaligus menjadi Subjek bagi 'surprised', sedangkan 'That' hanya konjungsi (butuh Subjek baru setelah 'That').",
    "sentenceAnatomy": "[What surprised the economists most] (Noun Clause Subject = Tunggal) + [was] (Verb utama).",
    "optionReasons": [
      "Salah: 'It surprised... was...' menciptakan dua Finite Verb tanpa connector.",
      "Tepat: 'What' bermakna 'Hal yang' dan sah mengisi posisi subjek dari 'surprised'.",
      "Salah: 'Which' tidak memulai Noun Clause bermakna 'hal yang'.",
      "Salah: 'That surprised...' kehilangan subjek di dalam klausa 'that' (harus ada subjek: 'That it surprised...')."
    ]
  },
  {
    "id": "q18-5",
    "topicId": "ex-adv-clauses-appositive",
    "question": "The university _____ she completed her doctorate is renowned for tropical medicine.",
    "options": [
      "at which",
      "that",
      "which",
      "what"
    ],
    "correctIndex": 0,
    "formula": "Preposition + Which = Where: 'at which' (= where) diikuti klausa lengkap (S + V + O: 'she completed her doctorate').",
    "forbiddenRule": "Hindari memakai 'which' atau 'that' tanpa preposisi bila klausa di belakangnya sudah lengkap punya Subjek dan Objek!",
    "sentenceAnatomy": "[The university] + [at which] (= where) + [she] (S) + [completed] (V) + [her doctorate] (O lengkap).",
    "optionReasons": [
      "Tepat: 'at which' (setara 'where') menunjukkan keterangan tempat ('di universitas itu').",
      "Salah: 'that' tanpa preposisi di belakang tidak melengkapi keterangan tempat.",
      "Salah: klausa 'she completed her doctorate' sudah punya objek; tanpa preposisi 'at', 'which' kehilangan fungsi.",
      "Salah: 'what' tidak boleh diletakkan setelah kata benda 'The university'."
    ]
  },
  {
    "id": "q18-6",
    "topicId": "ex-adv-clauses-appositive",
    "question": "The diplomat to _____ the ambassador handed the dossier spoke four languages.",
    "options": [
      "who",
      "that",
      "whom",
      "whose"
    ],
    "correctIndex": 2,
    "formula": "Preposition ('to', 'with', 'for', 'by') + WHOM (orang) atau WHICH (benda).",
    "forbiddenRule": "Hindari menaruh 'who' atau 'that' tepat setelah preposisi ('to who', 'to that')!",
    "sentenceAnatomy": "[The diplomat] + [to whom] (Preposisi + Object Relative) + [the ambassador handed...].",
    "optionReasons": [
      "Tidak tepat: tepat setelah preposisi, 'who' dilarang; wajib 'whom'.",
      "Tidak tepat: 'that' dilarang tepat setelah preposisi.",
      "Tepat: 'to whom' adalah struktur formal baku saat preposisi mendahului relative pronoun orang.",
      "Salah: 'whose' wajib diikuti Noun milik langsung."
    ]
  },
  {
    "id": "q18-7",
    "topicId": "ex-adv-clauses-appositive",
    "question": "Whether the prototype passes the endurance test _____ on the cooling alloy.",
    "options": [
      "depend",
      "depending",
      "depends",
      "are depending"
    ],
    "correctIndex": 2,
    "formula": "Noun Clause sebagai Subjek ('Whether/That/What + S + V') SELALU dihitung TUNGGAL -> Verb tunggal ('depends').",
    "forbiddenRule": "Hindari menjadikan V-ing ('depending') sebagai Verb utama atau memakai Verb jamak untuk Noun Clause Subject!",
    "sentenceAnatomy": "[Whether the prototype passes the endurance test] (Noun Clause Subject = Tunggal) + [depends] (V1+s).",
    "optionReasons": [
      "Salah: 'depend' untuk subjek jamak.",
      "Salah: V-ing tanpa To Be bukan Finite Verb.",
      "Tepat: seluruh klausa 'Whether...' berfungsi sebagai 1 subjek tunggal -> 'depends'.",
      "Salah: selain jamak, 'depend' adalah stative verb."
    ]
  },
  {
    "id": "q19-1",
    "topicId": "ex-adv-participle-reduction",
    "question": "_____ in 1928, the historic observatory still provides clear celestial data today.",
    "options": [
      "Building",
      "To build",
      "Having built",
      "Built"
    ],
    "correctIndex": 3,
    "formula": "Reduksi Pasif di Awal Kalimat: V3 ('Built') ..., + Subjek Penerima Aksi ('the historic observatory').",
    "forbiddenRule": "Hindari memakai V-ing ('Building' / 'Having built') untuk benda mati yang DIBANGUN (makna pasif)!",
    "sentenceAnatomy": "[Built in 1928] (= Which was built in 1928 -> Pasif V3), [the historic observatory] (Subjek cocok).",
    "optionReasons": [
      "Salah voice: 'Building' berarti observatorium itu sedang membangun sesuatu.",
      "Salah makna: 'To build' menyatakan tujuan, bukan sejarah tahun 1928.",
      "Salah voice: 'Having built' bermakna aktif ('Setelah membangun').",
      "Tepat: makna pasif ('Dibangun pada 1928') diringkas menjadi Past Participle 'Built'."
    ]
  },
  {
    "id": "q19-2",
    "topicId": "ex-adv-participle-reduction",
    "question": "Walking along the misty ridge at dawn, _____.",
    "options": [
      "the hikers spotted the volcanic crater below",
      "the volcanic crater came into clear view",
      "a breathtaking panorama greeted the hikers",
      "the camera captured the volcanic crater"
    ],
    "correctIndex": 0,
    "formula": "Anti-Dangling Modifier: Subjek tepat setelah koma WAJIB menjadi pelaku aksi V-ing ('Walking') di awal kalimat!",
    "forbiddenRule": "Hindari menaruh benda mati ('crater', 'panorama', 'camera') sebagai subjek setelah koma dari 'Walking...'!",
    "sentenceAnatomy": "[Walking along the misty ridge] (Pelaku = manusia) -> koma -> [the hikers] (Subjek manusia yang berjalan!).",
    "optionReasons": [
      "Tepat: 'the hikers' adalah pelaku sesungguhnya dari aksi 'Walking'.",
      "Salah (Dangling Modifier): kawah gunung tidak bisa berjalan di punggung bukit!",
      "Salah (Dangling Modifier): panorama tidak bisa berjalan.",
      "Salah (Dangling Modifier): kamera tidak bisa berjalan sendiri."
    ]
  },
  {
    "id": "q19-3",
    "topicId": "ex-adv-participle-reduction",
    "question": "Any candidate _____ after the 5:00 PM cutoff will be placed on the waiting list.",
    "options": [
      "applied",
      "applying",
      "is applying",
      "applies"
    ],
    "correctIndex": 1,
    "formula": "Reduksi Adjective Clause Aktif: 'who applies' -> buang 'who' + ubah jadi V-ing ('applying').",
    "forbiddenRule": "Hindari memakai Finite Verb kedua ('applies' / 'is applying') tanpa relative pronoun 'who' karena sudah ada Verb utama 'will be placed'!",
    "sentenceAnatomy": "[Any candidate] + [applying after 5:00 PM] (= who applies -> Aktif V-ing) + [will be placed] (Verb utama).",
    "optionReasons": [
      "Salah voice: kandidat melamar (aktif), bukan 'dilamar' (pasif).",
      "Tepat: reduksi aktif dari 'who applies' menjadi Present Participle 'applying'.",
      "Salah: 'is applying' juga Finite Verb tanpa connector.",
      "Salah: dua Finite Verb ('applies' dan 'will be placed') tanpa connector 'who'."
    ]
  },
  {
    "id": "q19-4",
    "topicId": "ex-adv-participle-reduction",
    "question": "_____ the clinical data twice, the statistician confidently submitted the peer review.",
    "options": [
      "Verify",
      "Having been verified",
      "Verified",
      "Having verified"
    ],
    "correctIndex": 3,
    "formula": "Perfect Participle Aktif (aksi selesai lebih dulu oleh subjek): Having + V3 ('Having verified'), Subject + V2.",
    "forbiddenRule": "Bedakan: 'Having + V3' (aktif: setelah memeriksa) vs 'Having been + V3' (pasif: setelah diperiksa)!",
    "sentenceAnatomy": "[Having verified the clinical data] (Aktif: sang statistikawan memeriksa data), [the statistician submitted...].",
    "optionReasons": [
      "Salah: V1 murni tidak bisa membuka participial clause.",
      "Salah voice: 'Having been verified' berarti sang statistikawanlah yang diverifikasi.",
      "Salah voice: 'Verified' bermakna pasif dan tidak bisa diikuti objek langsung 'the clinical data'.",
      "Tepat: pelaku aktif ('the statistician') telah memverifikasi data lebih dulu -> 'Having verified'."
    ]
  },
  {
    "id": "q19-5",
    "topicId": "ex-adv-participle-reduction",
    "question": "The policy recommendations _____ in the latest white paper require immediate legislative action.",
    "options": [
      "outline",
      "outlining",
      "outlined",
      "are outlined"
    ],
    "correctIndex": 2,
    "formula": "Reduksi Adjective Clause Pasif: 'which are outlined' -> hilangkan 'which are' -> sisakan V3 ('outlined').",
    "forbiddenRule": "Hindari memasukkan 'are outlined' tanpa 'which' karena kalimat sudah memiliki Finite Verb utama 'require'!",
    "sentenceAnatomy": "[The policy recommendations] + [outlined in the white paper] (Pasif V3) + [require] (Verb utama).",
    "optionReasons": [
      "Salah: menciptakan dua Finite Verb ('outline' dan 'require') tanpa penghubung.",
      "Salah voice: rekomendasi diuraikan (pasif), bukan menguraikan secara aktif.",
      "Tepat: Past Participle 'outlined' meringkas 'which are outlined' tanpa menambah Finite Verb.",
      "Salah: 'are outlined' juga Finite Verb yang menabrak 'require'."
    ]
  },
  {
    "id": "q19-6",
    "topicId": "ex-adv-participle-reduction",
    "question": "_____ from space, the Indonesian archipelago resembles an emerald belt across the equator.",
    "options": [
      "To viewing",
      "Viewed",
      "Having viewed",
      "Viewing"
    ],
    "correctIndex": 1,
    "formula": "Reduksi Adverbial Pasif: 'When it is viewed from space' -> 'Viewed from space, the archipelago...'.",
    "forbiddenRule": "Hindari memakai 'Viewing' karena subjek setelah koma ('the Indonesian archipelago') DILIHAT (pasif), bukan melihat!",
    "sentenceAnatomy": "[Viewed from space] (Pasif V3), [the Indonesian archipelago] (Objek yang dilihat).",
    "optionReasons": [
      "Tidak tepat: 'To' tidak boleh diikuti V-ing di konstruksi ini.",
      "Tepat: 'Viewed from space' cocok sempurna dengan subjek pasif 'the Indonesian archipelago'.",
      "Salah voice: 'Having viewed' bermakna aktif.",
      "Salah (Dangling/Voice): kepulauan tidak memiliki mata untuk melihat dari luar angkasa."
    ]
  },
  {
    "id": "q19-7",
    "topicId": "ex-adv-participle-reduction",
    "question": "The weather _____ unexpectedly mild, the botanical expedition continued for two extra days.",
    "options": [
      "being",
      "is",
      "been",
      "was"
    ],
    "correctIndex": 0,
    "formula": "Absolute Construction (Subjek berbeda tanpa konjungsi): [Noun ('The weather') + Participle ('being' / V-ing / V3)], Independent Clause.",
    "forbiddenRule": "Hindari memakai Finite Verb ('was' / 'is') di depan koma tanpa konjungsi (Comma Splice)!",
    "sentenceAnatomy": "[The weather being unexpectedly mild] (Absolute Phrase), [the expedition continued] (Klausa utama).",
    "optionReasons": [
      "Tepat: 'The weather being...' adalah Nominative Absolute yang sah meringkas 'Because the weather was...'.",
      "Salah: Comma Splice sekaligus salah tense.",
      "Salah: 'been' tanpa 'having' tidak valid pada absolute phrase aktif.",
      "Salah (Comma Splice): dua Finite Verb ('was' dan 'continued') dipisahkan koma saja tanpa konjungsi."
    ]
  },
  {
    "id": "q20-1",
    "topicId": "ex-adv-conditionals-wish",
    "question": "If the laboratory _____ stronger backup generators, the samples would not have spoiled last night.",
    "options": [
      "would have had",
      "have had",
      "had had",
      "has had"
    ],
    "correctIndex": 2,
    "formula": "Conditional Type 3 (Penyesalan Lampau): If + Past Perfect (had + V3 -> 'had had'), S + would have + V3.",
    "forbiddenRule": "Hindari menaruh 'would' di dalam klausa 'If'! ('If ... would have' selalu salah).",
    "sentenceAnatomy": "[If the laboratory had had] (had + V3 dari have) -> [would not have spoiled] (Type 3).",
    "optionReasons": [
      "Tidak tepat: 'would' dilarang keras berada di dalam klausa 'If'.",
      "Salah: 'have had' adalah Present Perfect jamak.",
      "Tepat: 'had' (auxiliary Past Perfect) + 'had' (V3 dari 'have') = 'had had'.",
      "Salah: 'has had' adalah Present Perfect, bukan Past Perfect."
    ]
  },
  {
    "id": "q20-2",
    "topicId": "ex-adv-conditionals-wish",
    "question": "_____ the central bank intervened earlier, the currency volatility would have been minimal.",
    "options": [
      "Were",
      "If had",
      "Should",
      "Had"
    ],
    "correctIndex": 3,
    "formula": "Inversi Conditional Type 3 (Tanpa 'If'): HAD + Subject + V3, S + would have + V3.",
    "forbiddenRule": "Hindari menulis 'If had + S + V3'! Saat menginversi, kata 'If' WAJIB dihapus.",
    "sentenceAnatomy": "[Had] + [the central bank] + [intervened] (V3) -> [would have been] (Type 3).",
    "optionReasons": [
      "Salah: 'Were' adalah inversi Type 2 (berpasangan dengan 'would + V1', bukan 'would have been').",
      "Tidak tepat: tidak boleh menggabungkan 'If' dengan inversi 'Had + S'.",
      "Salah: 'Should' adalah inversi Type 1 (berpasangan dengan 'will + V1').",
      "Tepat: 'Had the central bank intervened' = 'If the central bank had intervened'."
    ]
  },
  {
    "id": "q20-3",
    "topicId": "ex-adv-conditionals-wish",
    "question": "If I _____ in charge of the transit authority, I would expand night shuttle routes immediately.",
    "options": [
      "would be",
      "am",
      "was",
      "were"
    ],
    "correctIndex": 3,
    "formula": "Conditional Type 2 Formal: If + Subject + WERE (untuk SEMUA subjek termasuk I/He/She/It), S + would + V1.",
    "forbiddenRule": "Hindari memakai 'would be' di klausa 'If', dan hindari 'was' pada ujian formal TOEFL/IELTS Type 2!",
    "sentenceAnatomy": "[If I were] (Past Subjunctive Type 2) -> [I would expand] (would + V1).",
    "optionReasons": [
      "Tidak tepat: 'would' tidak boleh muncul di dalam klausa 'If'.",
      "Salah: 'am' adalah Type 1, berpasangan dengan 'will', bukan 'would'.",
      "Tidak baku di ujian TOEFL/IELTS: Conditional Type 2 formal mewajibkan 'were' untuk subjek 'I'.",
      "Tepat: 'If I were' adalah bentuk subjunctive Type 2 yang benar."
    ]
  },
  {
    "id": "q20-4",
    "topicId": "ex-adv-conditionals-wish",
    "question": "_____ you require any clarification regarding the syllabus, please contact the registrar.",
    "options": [
      "Should",
      "Were",
      "Had",
      "Would"
    ],
    "correctIndex": 0,
    "formula": "Inversi Conditional Type 1 Formal: SHOULD + Subject + V1 ('require'), Imperative / S + will + V1.",
    "forbiddenRule": "Cek kata kerja di belakang subjek! V1 murni ('require') hanya cocok dengan inversi 'Should' (bukan 'Had' yang butuh V3).",
    "sentenceAnatomy": "[Should] (= If) + [you] + [require] (V1 murni), [please contact...] (Imperative).",
    "optionReasons": [
      "Tepat: 'Should you require...' adalah bentuk formal dari 'If you should require...'.",
      "Salah: 'Were' wajib diikuti 'to V1' ('Were you to require'), bukan V1 telanjang.",
      "Salah: 'Had' wajib diikuti V3 ('required'), bukan V1 'require'.",
      "Salah: 'Would' tidak dipakai untuk inversi Conditional Type 1."
    ]
  },
  {
    "id": "q20-5",
    "topicId": "ex-adv-conditionals-wish",
    "question": "I wish I _____ more attention to phonetics when I was in high school.",
    "options": [
      "had paid",
      "paid",
      "would pay",
      "have paid"
    ],
    "correctIndex": 0,
    "formula": "Wish untuk Penyesalan Masa Lampau ('when I was in high school'): S + wish + S + HAD + V3.",
    "forbiddenRule": "Hindari memakai Present ('have paid') atau Simple Past ('paid') untuk penyesalan kejadian yang sudah lewat di masa lalu!",
    "sentenceAnatomy": "[I wish] + [I had paid] (Mundur ke Past Perfect) + [when I was in high school] (Lampau).",
    "optionReasons": [
      "Tepat: penyesalan masa lampau setelah 'wish' wajib Past Perfect 'had paid'.",
      "Salah waktu: 'paid' (V2) setelah 'wish' berarti harapan tentang kondisi SEKARANG, bukan saat SMA dulu.",
      "Salah: 'would pay' untuk keluhan/harapan perubahan perilaku di masa depan.",
      "Tidak tepat: Present Perfect tidak pernah dipakai setelah 'wish'."
    ]
  },
  {
    "id": "q20-6",
    "topicId": "ex-adv-conditionals-wish",
    "question": "If she had accepted the fellowship in 2023, she _____ in Zurich right now.",
    "options": [
      "would have worked",
      "would be working",
      "worked",
      "will be working"
    ],
    "correctIndex": 1,
    "formula": "Mixed Conditional (Sebab Lampau -> Akibat SEKARANG): If + had + V3 ('in 2023'), S + would + V1 / would be V-ing ('right now').",
    "forbiddenRule": "Perhatikan penanda waktu 'right now'! Jangan otomatis memakai 'would have + V3' jika akibatnya berlangsung SEKARANG.",
    "sentenceAnatomy": "[If she had accepted in 2023] (Sebab lampau: Type 3) -> [she would be working right now] (Akibat sekarang: Type 2).",
    "optionReasons": [
      "Salah waktu: 'would have worked' hanya jika akibatnya juga sudah selesai di masa lalu.",
      "Tepat: Mixed Conditional menggabungkan sebab lampau (had accepted) dengan akibat saat ini ('right now' -> would be working).",
      "Salah: hilang modal pengandaian 'would'.",
      "Salah: 'will' tidak bisa berpasangan dengan pengandaian mustahil 'had accepted'."
    ]
  },
  {
    "id": "q20-7",
    "topicId": "ex-adv-conditionals-wish",
    "question": "_____ the startup to secure Series B funding this quarter, it would open a Singapore office.",
    "options": [
      "Should",
      "Were",
      "Had",
      "If"
    ],
    "correctIndex": 1,
    "formula": "Inversi Conditional Type 2 dengan Verb: WERE + Subject + TO + V1 ('to secure'), S + would + V1.",
    "forbiddenRule": "Cek kata 'to secure' di belakang subjek! Hanya 'Were + S + to V1' yang cocok dengan 'to + V1' dan 'would open'.",
    "sentenceAnatomy": "[Were] + [the startup] + [to secure] (to V1) -> [it would open] (Type 2).",
    "optionReasons": [
      "Salah: 'Should' diikuti V1 tanpa 'to' dan berpasangan dengan 'will'.",
      "Tepat: 'Were + S + to V1' adalah inversi baku Conditional Type 2.",
      "Salah: 'Had' diikuti V3 dan berpasangan dengan 'would have V3'.",
      "Salah: 'If the startup to secure' tidak memiliki Finite Verb."
    ]
  },
  {
    "id": "q20-8",
    "topicId": "ex-adv-conditionals-wish",
    "question": "The spokesperson spoke calmly, as though nothing unusual _____.",
    "options": [
      "has happened",
      "will happen",
      "had happened",
      "happens"
    ],
    "correctIndex": 2,
    "formula": "As if / As though (seolah-olah tidak nyata di konteks lampau 'spoke'): mundur 1 tense -> Past Perfect ('had happened').",
    "forbiddenRule": "Hindari memakai Present Tense ('has happened' / 'happens') setelah 'spoke ... as though' untuk situasi tak nyata lampau!",
    "sentenceAnatomy": "[spoke] (Past) + [as though] + [nothing unusual had happened] (Past Perfect tak nyata).",
    "optionReasons": [
      "Salah: Present Perfect bertabrakan dengan induk lampau 'spoke'.",
      "Salah: Future tidak logis di sini.",
      "Tepat: 'as though + Past Perfect' menunjukkan seolah-olah tak ada yang terjadi (padahal terjadi).",
      "Salah: Present Simple tidak cocok dengan konteks lampau 'spoke'."
    ]
  },
  {
    "id": "q21-1",
    "topicId": "ex-adv-subjunctive-inversion",
    "question": "The ethics board insisted that every researcher _____ potential conflicts of interest.",
    "options": [
      "disclosed",
      "discloses",
      "is disclosing",
      "disclose"
    ],
    "correctIndex": 3,
    "formula": "Mandative Subjunctive: insist / recommend / suggest / demand / require + that + Subject + V1 MURNI (tanpa -s/-ed).",
    "forbiddenRule": "Hindari menambahkan -s ('discloses') atau V2 ('disclosed') di dalam klausa Subjunctive meskipun subjeknya tunggal ('every researcher')!",
    "sentenceAnatomy": "[insisted that] (Pemicu Subjunctive) + [every researcher] (Tunggal) + [disclose] (Bare Infinitive V1).",
    "optionReasons": [
      "Salah: bentuk lampau 'disclosed' tidak dipakai pada Subjunctive formal.",
      "Salah kesalahan umum: meski 'every researcher' tunggal, Subjunctive melarang akhiran -s.",
      "Salah: 'is disclosing' bukan bentuk Subjunctive.",
      "Tepat: Mandative Subjunctive wajib memakai V1 murni 'disclose'."
    ]
  },
  {
    "id": "q21-2",
    "topicId": "ex-adv-subjunctive-inversion",
    "question": "It is imperative that the backup server _____ tested before Friday's migration.",
    "options": [
      "will be",
      "be",
      "was",
      "is"
    ],
    "correctIndex": 1,
    "formula": "Passive Subjunctive: It is essential / vital / imperative / urgent + that + Subject + BE + V3.",
    "forbiddenRule": "Hindari memakai 'is / are / was' setelah 'It is imperative that...'. Wajib bentuk dasar 'be'.",
    "sentenceAnatomy": "[It is imperative that] (Pemicu Subjunctive) + [the backup server] + [be tested] (be + V3).",
    "optionReasons": [
      "Salah: 'will be' tidak digunakan pada struktur Mandative Subjunctive standar TOEFL.",
      "Tepat: 'be tested' adalah bentuk Passive Subjunctive yang baku.",
      "Salah: 'was' tidak sah dalam Subjunctive.",
      "Salah: 'is' melanggar hukum Subjunctive yang mewajibkan Bare Infinitive 'be'."
    ]
  },
  {
    "id": "q21-3",
    "topicId": "ex-adv-subjunctive-inversion",
    "question": "The legal advisor recommended that the founder _____ the non-compete clause hastily.",
    "options": [
      "doesn't sign",
      "not signs",
      "didn't sign",
      "not sign"
    ],
    "correctIndex": 3,
    "formula": "Negative Subjunctive: recommend / suggest / advise + that + Subject + NOT + V1 Murni (TANPA do/does/did).",
    "forbiddenRule": "Hindari memakai 'doesn't' atau 'didn't' untuk membuat Subjunctive negatif! Cukup 'not + V1'.",
    "sentenceAnatomy": "[recommended that] + [the founder] + [not sign] (Negative Subjunctive).",
    "optionReasons": [
      "Salah: Subjunctive negatif tidak boleh memakai operator 'doesn't'.",
      "Salah: tidak boleh ada akhiran -s pada 'sign'.",
      "Salah: 'didn't' dilarang dalam Subjunctive negatif.",
      "Tepat: 'not + V1 murni' ('not sign') adalah bentuk negatif Subjunctive resmi."
    ]
  },
  {
    "id": "q21-4",
    "topicId": "ex-adv-subjunctive-inversion",
    "question": "Rarely _____ such an extraordinary convergence of linguistic and archaeological evidence.",
    "options": [
      "have scholars witnessed",
      "did scholars witnessed",
      "scholars have witnessed",
      "scholars witnessed"
    ],
    "correctIndex": 0,
    "formula": "Negative Inversion: [Rarely / Never / Seldom / Little / Scarcely] di awal kalimat + AUXILIARY + Subject + Verb.",
    "forbiddenRule": "Hindari mempertahankan urutan normal (S + Aux) saat kata negatif 'Rarely' ditaruh di awal, dan hindari menulis 'did + V2'!",
    "sentenceAnatomy": "[Rarely] (Adverb negatif awal) + [have] (Aux) + [scholars] (S) + [witnessed] (V3).",
    "optionReasons": [
      "Tepat: Auxiliary 'have' mendahului Subject 'scholars' setelah 'Rarely'.",
      "Tidak tepat: 'did' tidak boleh bertemu V2 'witnessed'.",
      "Salah: lupa melakukan inversi Auxiliary di depan Subject.",
      "Salah: tidak ada inversi Auxiliary + Subject."
    ]
  },
  {
    "id": "q21-5",
    "topicId": "ex-adv-subjunctive-inversion",
    "question": "Not only _____ urban air pollution, but the green corridor also lowers street temperatures.",
    "options": [
      "the project reduces",
      "does the project reduce",
      "reduces the project",
      "is the project reduce"
    ],
    "correctIndex": 1,
    "formula": "Inversi 'Not only' di awal kalimat: Not only + do/does/did/Aux + Subject + V1, but S also + V.",
    "forbiddenRule": "Hindari lupa Auxiliary ('does') saat menginversi kata kerja aktif ('reduce'), dan hindari memakai 'is + V1'!",
    "sentenceAnatomy": "[Not only] + [does] (Aux) + [the project] (S) + [reduce] (V1), [but ... also lowers].",
    "optionReasons": [
      "Salah: tidak melakukan inversi padahal 'Not only' berada di awal kalimat.",
      "Tepat: inversi Present Simple memakai 'does + S + V1 murni'.",
      "Salah: kata kerja aktif 'reduces' tidak bisa dibalik langsung tanpa operator 'does'.",
      "Tidak tepat: 'is' dilarang bertemu V1 'reduce'."
    ]
  },
  {
    "id": "q21-6",
    "topicId": "ex-adv-subjunctive-inversion",
    "question": "No sooner had the ferry left the harbor _____ a dense coastal mist rolled in.",
    "options": [
      "when",
      "then",
      "than",
      "that"
    ],
    "correctIndex": 2,
    "formula": "Pasangan Inversi Tetap: No sooner + had + S + V3 + THAN  |  Hardly / Scarcely + had + S + V3 + WHEN.",
    "forbiddenRule": "Hindari memasangkan 'No sooner' dengan 'when' atau 'then'. Karena 'sooner' adalah komparatif, pasangannya wajib 'than'.",
    "sentenceAnatomy": "[No sooner had ... left] + [than] (Pasangan wajib) + [a dense coastal mist rolled in].",
    "optionReasons": [
      "Salah kesalahan umum populer: 'when' adalah pasangan 'Hardly/Scarcely', bukan 'No sooner'.",
      "Salah ejaan/kelas kata: 'then' berarti 'kemudian', bukan pembanding 'than'.",
      "Tepat: 'No sooner ... than ...' adalah pasangan tetap (sooner = comparative -> than).",
      "Salah: 'that' bukan pasangan 'No sooner'."
    ]
  },
  {
    "id": "q21-7",
    "topicId": "ex-adv-subjunctive-inversion",
    "question": "Only after analyzing the third control group _____ the hidden bias in the survey.",
    "options": [
      "did the researchers detect",
      "the researchers detected",
      "detected the researchers",
      "had the researchers detect"
    ],
    "correctIndex": 0,
    "formula": "Delayed Inversion: Only after / Only when / Not until + [Frasa/Klausa] + AUXILIARY + Subject + Verb (inversi terjadi di klausa INDUK!).",
    "forbiddenRule": "Hindari lupa inversi pada klausa induk setelah 'Only after...', dan hindari menulis 'had + V1'!",
    "sentenceAnatomy": "[Only after analyzing...] (Pemicu inversi) + [did] (Aux) + [the researchers] (S) + [detect] (V1).",
    "optionReasons": [
      "Tepat: klausa induk diinversi menjadi 'did + S + V1'.",
      "Salah: urutan normal (S + V) tanpa inversi setelah 'Only after'.",
      "Salah: kata kerja aktif lampau wajib memakai 'did', bukan membalik V2 langsung.",
      "Tidak tepat: 'had' wajib diikuti V3 ('detected'), bukan V1 'detect'."
    ]
  },
  {
    "id": "q21-8",
    "topicId": "ex-adv-subjunctive-inversion",
    "question": "Little _____ that the small pilot program would grow into a national standard.",
    "options": [
      "knew the founders",
      "the founders knew",
      "did the founders know",
      "the founders did know"
    ],
    "correctIndex": 2,
    "formula": "Negative Inversion dengan 'Little' (bermakna 'sama sekali tidak'): Little + did + Subject + know/realize.",
    "forbiddenRule": "Hindari memakai urutan biasa ('Little the founders knew') saat 'Little' bermakna negatif di awal kalimat!",
    "sentenceAnatomy": "[Little] (Negatif awal) + [did] (Aux) + [the founders] (S) + [know] (V1).",
    "optionReasons": [
      "Salah: kata kerja 'know' tidak dibalik langsung tanpa 'did'.",
      "Salah: tidak ada inversi Aux + S.",
      "Tepat: 'Little did the founders know...' adalah kolokasi inversi C1 yang sangat sering diuji.",
      "Salah: 'did' harus mendahului Subject 'the founders'."
    ]
  },
  {
    "id": "q22-1",
    "topicId": "ex-exam-toefl-incomplete",
    "question": "[TOEFL Part A] _____, the Komodo dragon relies on keen olfactory receptors to locate prey kilometers away.",
    "options": [
      "It is the largest living lizard",
      "Being that the largest living lizard",
      "Because the largest living lizard",
      "The largest living lizard"
    ],
    "correctIndex": 3,
    "formula": "5-Second Scan: Sudah ada S ('the Komodo dragon') + V ('relies') -> slot sebelum koma cukup diisi APPOSITIVE (Noun Phrase tanpa Verb).",
    "forbiddenRule": "Hindari memilih opsi dengan Finite Verb ('It is...') tanpa connector (Comma Splice), atau connector tanpa Verb ('Because...')!",
    "sentenceAnatomy": "[The largest living lizard] (Appositive), + [the Komodo dragon] (S) + [relies] (V).",
    "optionReasons": [
      "Salah (Comma Splice): menambahkan Subjek + Verb baru tanpa konjungsi.",
      "Salah: 'Being that' bukan konstruksi akademis baku dan tidak punya verb.",
      "Salah: 'Because' mewajibkan klausa lengkap (S + V), bukan Noun Phrase saja.",
      "Tepat: Appositive berupa Noun Phrase murni menjelaskan subjek 'the Komodo dragon'."
    ]
  },
  {
    "id": "q22-2",
    "topicId": "ex-exam-toefl-incomplete",
    "question": "[TOEFL Part A] The discovery of deep-sea hydrothermal vents in 1977 _____ biologists to rethink the origins of life.",
    "options": [
      "prompted",
      "which prompted",
      "it prompted",
      "prompting"
    ],
    "correctIndex": 0,
    "formula": "5-Second Scan: Subjek utama 'The discovery' (coret 'of ... in 1977') -> BELUM ada Finite Verb utama -> isi tepat 1 Finite Verb ('prompted').",
    "forbiddenRule": "Hindari menambahkan 'which' (membuat kalimat tak punya Verb utama) atau 'it' (Double Subject) atau V-ing telanjang!",
    "sentenceAnatomy": "[The discovery] (S) + (of ... in 1977 -> coret) + [prompted] (Finite Verb V2).",
    "optionReasons": [
      "Tepat: melengkapi kalimat dengan tepat 1 Finite Verb 'prompted' (selaras dengan 'in 1977').",
      "Salah: 'which prompted' hanyalah Adjective Clause sehingga subjek utama kehilangan Verb.",
      "Tidak tepat: 'it' menciptakan Double Subject bersama 'The discovery'.",
      "Salah: V-ing tanpa To Be membuat kalimat jadi Fragment."
    ]
  },
  {
    "id": "q22-3",
    "topicId": "ex-exam-toefl-incomplete",
    "question": "[TOEFL Part A] _____ rapidly urban populations expand, municipal transit systems must scale proportionally.",
    "options": [
      "Despite",
      "Although",
      "Because of",
      "However"
    ],
    "correctIndex": 3,
    "formula": "However + Adverb/Adjective ('rapidly') + Subject + Verb = 'Seberapa cepat pun...'.",
    "forbiddenRule": "Cek kata tepat setelah titik-titik ('rapidly' = Adverb)! 'Despite/Because of' hindari bertemu klausa; 'Although' tidak langsung ditempeli adverb di depan S+V seperti pola 'However + Adv + S + V'.",
    "sentenceAnatomy": "[However rapidly] (No matter how rapidly) + [urban populations] (S) + [expand] (V), [transit systems must scale].",
    "optionReasons": [
      "Salah: 'Despite' adalah preposisi, tidak boleh diikuti S + V ('populations expand').",
      "Salah urutan: 'Although' diikuti langsung oleh S + V ('Although urban populations expand rapidly').",
      "Salah: 'Because of' adalah preposisi, tidak boleh diikuti S + V.",
      "Tepat: 'However + Adv + S + V' adalah konjungsi konsesif akademis bermakna 'Seberapa cepat pun'."
    ]
  },
  {
    "id": "q22-4",
    "topicId": "ex-exam-toefl-incomplete",
    "question": "[TOEFL Part A] Not until the late nineteenth century _____ to standardize global time zones.",
    "options": [
      "nations began",
      "did nations begin",
      "that nations began",
      "when nations began"
    ],
    "correctIndex": 1,
    "formula": "Not until + [Frasa Waktu] di awal kalimat WAJIB diikuti INVERSI (Aux 'did' + Subject 'nations' + V1 'begin').",
    "forbiddenRule": "Hindari memakai urutan biasa ('nations began') atau menambah 'when/that' setelah 'Not until...'!",
    "sentenceAnatomy": "[Not until the late 19th century] (Negatif waktu awal) + [did] (Aux) + [nations] (S) + [begin] (V1).",
    "optionReasons": [
      "Salah: lupa menginversi Auxiliary di depan Subject.",
      "Tepat: pola wajib 'Not until + waktu + did + S + V1'.",
      "Salah: 'that' tidak dipakai pada struktur inversi 'Not until' (kecuali pola 'It was not until... that...').",
      "Salah: menambahkan 'when' membuat kalimat kehilangan klausa induk (Fragment)."
    ]
  },
  {
    "id": "q22-5",
    "topicId": "ex-exam-toefl-incomplete",
    "question": "[TOEFL Part A] Geologists study sedimentary strata not only to date fossils _____ ancient climate shifts.",
    "options": [
      "and to reconstruct",
      "also reconstructing",
      "but also to reconstruct",
      "but also reconstructing"
    ],
    "correctIndex": 2,
    "formula": "Paired Conjunction + Parallelism: not only [to date] + but also [to reconstruct].",
    "forbiddenRule": "Hindari memutus kesejajaran antara 'to date' (To-V1) dengan 'reconstructing' (V-ing) atau menghilangkan 'but'!",
    "sentenceAnatomy": "[not only] + [to date fossils] (To-V1) + [but also] + [to reconstruct...] (To-V1).",
    "optionReasons": [
      "Salah pasangan: 'not only' wajib berpasangan dengan 'but also', bukan 'and'.",
      "Salah pasangan dan paralel.",
      "Tepat: pasangan 'not only ... but also' + sejajar 'to date' dan 'to reconstruct'.",
      "Salah paralel: 'reconstructing' (V-ing) tidak sejajar dengan 'to date' (To-V1)."
    ]
  },
  {
    "id": "q22-6",
    "topicId": "ex-exam-toefl-incomplete",
    "question": "[TOEFL Part A] So intricate _____ that historians spent nearly a decade deciphering a single inscription.",
    "options": [
      "the ancient script",
      "the ancient script was",
      "was the ancient script",
      "did the ancient script"
    ],
    "correctIndex": 2,
    "formula": "So + Adjective ('So intricate') di awal kalimat mewajibkan INVERSI: So + Adj + Be + Subject + that...",
    "forbiddenRule": "Hindari mempertahankan urutan normal ('So intricate the script was') atau memakai 'did' tanpa V1!",
    "sentenceAnatomy": "[So intricate] (So + Adj di awal) + [was] (To Be) + [the ancient script] (S) + [that...].",
    "optionReasons": [
      "Salah: tidak ada Verb sama sekali di klausa pertama.",
      "Salah: lupa menginversi To Be 'was' ke depan Subjek.",
      "Tepat: pola inversi C1 'So + Adjective + Be + Subject + that'.",
      "Salah: 'did' membutuhkan kata kerja dasar V1, sedangkan 'intricate' adalah Adjective."
    ]
  },
  {
    "id": "q22-7",
    "topicId": "ex-exam-toefl-incomplete",
    "question": "[TOEFL Part A] The mangrove forest, _____ roots trap coastal sediment, shields villages from storm surges.",
    "options": [
      "which",
      "whose",
      "its",
      "that its"
    ],
    "correctIndex": 1,
    "formula": "2 Klausa (verb 'trap' + verb 'shields') -> WAJIB 1 Connector kepemilikan benda: 'whose' + Noun ('roots').",
    "forbiddenRule": "Hindari memakai 'its' saja tanpa connector (Comma Splice) atau 'that' setelah koma!",
    "sentenceAnatomy": "[The mangrove forest], + [whose roots] (Connector + milik) + [trap...] (Klausa 2), + [shields...] (Verb 1).",
    "optionReasons": [
      "Salah: 'which roots' tidak menyatakan kepemilikan ('akarnya').",
      "Tepat: 'whose' sah untuk kepemilikan benda maupun orang dan berfungsi sebagai connector.",
      "Salah (Comma Splice): 'its' bukan connector, sehingga dua klausa tidak tersambung sah.",
      "Tidak tepat: 'that' dilarang setelah koma dan 'that its' tidak gramatikal."
    ]
  },
  {
    "id": "q22-8",
    "topicId": "ex-exam-toefl-incomplete",
    "question": "[TOEFL Part A] _____ by wind and tidal currents, floating plastic debris often accumulates in vast ocean gyres.",
    "options": [
      "Carried",
      "To carry",
      "It is carried",
      "Carrying"
    ],
    "correctIndex": 0,
    "formula": "Penanda 'by wind and tidal currents' -> MAKNA PASIF -> reduksi awal kalimat wajib Past Participle V3 ('Carried').",
    "forbiddenRule": "Hindari memakai V-ing ('Carrying') sebelum 'by + pelaku' dan hindari memilih 'It is carried' (Comma Splice)!",
    "sentenceAnatomy": "[Carried by wind...] (Pasif V3), + [floating plastic debris] (Subjek yang terbawa) + [accumulates] (V).",
    "optionReasons": [
      "Tepat: Past Participle 'Carried' meringkas 'Because it is carried by wind...'.",
      "Salah makna: 'To carry' bermakna tujuan aktif.",
      "Salah (Comma Splice): dua kalimat lengkap hanya dipisahkan koma.",
      "Salah voice: 'Carrying' bermakna aktif, bertentangan dengan 'by wind'."
    ]
  },
  {
    "id": "q23-1",
    "topicId": "ex-exam-toefl-error-recognition",
    "question": "[TOEFL Part B - Pilih bagian SALAH] [A] Almost universities in the consortium [B] now require applicants [C] to submit [D] digital transcripts.",
    "options": [
      "[A] Almost universities",
      "[B] now require",
      "[C] to submit",
      "[D] digital transcripts"
    ],
    "correctIndex": 0,
    "formula": "Quantifier Trap: 'Almost' adalah Adverb (tidak boleh langsung mendahului Noun). Wajib 'Most universities' atau 'Almost all universities'.",
    "forbiddenRule": "Hindari menulis 'Almost + Noun' tanpa 'all / every' di tengahnya!",
    "sentenceAnatomy": "[Almost universities] -> SALAH! Perbaikan: [Most universities] atau [Almost all universities].",
    "optionReasons": [
      "Tepat (Ini yang salah!): 'Almost' tidak boleh langsung diikuti Noun; ubah menjadi 'Most' atau 'Almost all'.",
      "Sudah benar: subjek jamak 'universities' cocok dengan 'require'.",
      "Sudah benar: 'require + Object + to V1' adalah pola baku.",
      "Sudah benar: Adjective 'digital' + Plural Noun 'transcripts'."
    ]
  },
  {
    "id": "q23-2",
    "topicId": "ex-exam-toefl-error-recognition",
    "question": "[TOEFL Part B - Pilih bagian SALAH] The delegates [A] stayed at a [B] five-stars hotel [C] located near the [D] international convention center.",
    "options": [
      "[A] stayed at",
      "[B] five-stars hotel",
      "[C] located near",
      "[D] international convention center"
    ],
    "correctIndex": 1,
    "formula": "Hyphenated Compound Adjective (five-star, three-hour, ten-page) TIDAK PERNAH diberi akhiran jamak -s!",
    "forbiddenRule": "Hindari menulis 'five-stars hotel' atau 'two-hours exam'! Kata sifat majemuk selalu tunggal ('five-star hotel').",
    "sentenceAnatomy": "a + [five-star] (Compound Adjective tanpa -s) + [hotel] (Noun).",
    "optionReasons": [
      "Sudah benar: 'stayed at' adalah kolokasi tepat untuk hotel.",
      "Tepat (Ini yang salah!): 'five-stars' wajib diubah menjadi 'five-star' tanpa -s.",
      "Sudah benar: reduksi pasif 'located near' menerangkan hotel.",
      "Sudah benar: frasa benda akademis baku."
    ]
  },
  {
    "id": "q23-3",
    "topicId": "ex-exam-toefl-error-recognition",
    "question": "[TOEFL Part B - Pilih bagian SALAH] Although their academic [A] interests are [B] completely different, both twins [C] still look [D] very alike.",
    "options": [
      "[A] interests are",
      "[B] completely different",
      "[C] still look",
      "[D] very alike"
    ],
    "correctIndex": 3,
    "formula": "Alike vs Much Alike: 'alike' tidak dimodifikasi langsung dengan 'very' dalam TOEFL formal (pakai 'very much alike'), serta 'alike' hanya dipakai di posisi predikatif.",
    "forbiddenRule": "Dalam Written Expression TOEFL, hindari menulis 'very alike'. Gunakan 'very much alike' atau 'quite alike'.",
    "sentenceAnatomy": "[still look] (Linking Verb) + [very much alike] (Bukan 'very alike').",
    "optionReasons": [
      "Sudah benar: subjek jamak 'interests' berpasangan tepat dengan 'are'.",
      "Sudah benar: Adverb 'completely' memodifikasi Adjective 'different'.",
      "Sudah benar: subjek jamak 'both twins' berpasangan dengan Linking Verb 'look'.",
      "Tepat (Ini yang salah!): kata sifat berawalan a- ('alike', 'asleep', 'awake') tidak dimodifikasi langsung dengan 'very'; wajib 'very much alike'."
    ]
  },
  {
    "id": "q23-4",
    "topicId": "ex-exam-toefl-error-recognition",
    "question": "[TOEFL Part B - Pilih bagian SALAH] After reviewing [A] the first draft, the editor asked the author [B] to check [C] another chapters for [D] factual consistency.",
    "options": [
      "[A] the first draft",
      "[B] to check",
      "[C] another chapters",
      "[D] factual consistency"
    ],
    "correctIndex": 2,
    "formula": "Another vs Other: ANOTHER + Singular Noun ('another chapter')  |  OTHER + Plural/Uncountable Noun ('other chapters').",
    "forbiddenRule": "Hindari memasangkan 'another' dengan kata benda jamak ('another chapters')!",
    "sentenceAnatomy": "[another] (= an + other -> tunggal) bertabrakan dengan [chapters] (jamak) -> wajib [other chapters].",
    "optionReasons": [
      "Sudah benar: 'the first draft' adalah objek preposisi/gerund 'reviewing'.",
      "Sudah benar: 'ask + someone + to V1' adalah pola baku.",
      "Tepat (Ini yang salah!): 'another' hanya untuk benda tunggal; ubah ke 'other chapters'.",
      "Sudah benar: Adjective 'factual' + Noun 'consistency'."
    ]
  },
  {
    "id": "q23-5",
    "topicId": "ex-exam-toefl-error-recognition",
    "question": "[TOEFL Part B - Pilih bagian SALAH] The archaeological team [A] has found [B] a large amount of [C] bronze coins [D] beneath the temple.",
    "options": [
      "[A] has found",
      "[B] a large amount of",
      "[C] bronze coins",
      "[D] beneath the temple"
    ],
    "correctIndex": 1,
    "formula": "Countable Plural ('bronze coins') WAJIB memakai 'a large number of', BUKAN 'a large amount of'!",
    "forbiddenRule": "Hindari memakai 'amount of' sebelum kata benda jamak yang dapat dihitung ('coins')!",
    "sentenceAnatomy": "[a large amount of] + [bronze coins] (Countable Plural) -> wajib [a large number of].",
    "optionReasons": [
      "Sudah benar: 'team' tunggal + 'has found'.",
      "Tepat (Ini yang salah!): 'coins' bisa dihitung (countable plural), jadi 'amount' harus diganti 'number'.",
      "Sudah benar: material 'bronze' + Plural Noun 'coins'.",
      "Sudah benar: frasa preposisi tempat."
    ]
  },
  {
    "id": "q23-6",
    "topicId": "ex-exam-toefl-error-recognition",
    "question": "[TOEFL Part B - Pilih bagian SALAH] Neither the [A] laboratory manuals [B] nor the digital guide [C] were updated [D] before the autumn semester.",
    "options": [
      "[A] laboratory manuals",
      "[B] nor the digital guide",
      "[C] were updated",
      "[D] before the autumn semester"
    ],
    "correctIndex": 2,
    "formula": "Proximity SVA: Neither A nor B -> Verb ikut B ('the digital guide' = TUNGGAL -> 'was updated').",
    "forbiddenRule": "Hindari memakai Verb jamak 'were' saat subjek setelah 'nor' adalah tunggal ('the digital guide')!",
    "sentenceAnatomy": "Neither [manuals] nor [the digital guide] (Tunggal) -> wajib [was updated], bukan 'were updated'.",
    "optionReasons": [
      "Sudah benar: frasa benda jamak yang valid.",
      "Sudah benar: pasangan 'neither ... nor' sudah tepat.",
      "Tepat (Ini yang salah!): subjek terdekat 'the digital guide' tunggal, sehingga 'were updated' harus menjadi 'was updated'.",
      "Sudah benar: keterangan waktu lampau yang tepat."
    ]
  },
  {
    "id": "q23-7",
    "topicId": "ex-exam-toefl-error-recognition",
    "question": "[TOEFL Part B - Pilih bagian SALAH] Every participant [A] in the robotics workshop [B] must bring [C] a portable charger for [D] their own laptop.",
    "options": [
      "[A] in the robotics workshop",
      "[B] must bring",
      "[C] a portable charger",
      "[D] their own laptop"
    ],
    "correctIndex": 3,
    "formula": "Strict TOEFL Pronoun Agreement: 'Every participant' (Tunggal) wajib dirujuk dengan pronoun tunggal 'his or her' (bukan 'their').",
    "forbiddenRule": "Dalam standar TOEFL Structure tradisional, hindari merujuk 'Every / Each + Singular Noun' dengan kata ganti jamak 'their'!",
    "sentenceAnatomy": "[Every participant] (Tunggal) -> [their] (Jamak -> konflik rujukan di TOEFL) -> [his or her own laptop].",
    "optionReasons": [
      "Sudah benar: frasa preposisi yang menerangkan 'participant'.",
      "Sudah benar: Modal 'must' + V1 murni 'bring'.",
      "Sudah benar: artikel 'a' + Adjective 'portable' + Singular Noun 'charger'.",
      "Tepat (Ini yang salah!): pada TOEFL Written Expression baku, 'Every participant' tunggal harus dirujuk 'his or her', bukan 'their'."
    ]
  },
  {
    "id": "q23-8",
    "topicId": "ex-exam-toefl-error-recognition",
    "question": "[TOEFL Part B - Pilih bagian SALAH] The new municipal policy focuses on [A] reduce industrial waste, [B] lowering energy costs, and [C] protecting [D] local watersheds.",
    "options": [
      "[A] reduce industrial waste",
      "[B] lowering energy costs",
      "[C] protecting",
      "[D] local watersheds"
    ],
    "correctIndex": 0,
    "formula": "Preposition + Parallel Gerunds: focuses on [reducing], [lowering], and [protecting].",
    "forbiddenRule": "Hindari menaruh V1 murni ('reduce') setelah preposisi 'on' dan di tengah deretan paralel Gerund (V-ing)!",
    "sentenceAnatomy": "focuses on [reduce -> SALAH! harus 'reducing'], [lowering] (V-ing), and [protecting] (V-ing) [local watersheds].",
    "optionReasons": [
      "Tepat (Ini yang salah!): setelah preposisi 'on' dan sejajar dengan 'lowering ... and protecting', 'reduce' wajib diubah menjadi Gerund 'reducing'.",
      "Sudah benar: Gerund 'lowering' mengikuti preposisi 'on' secara paralel.",
      "Sudah benar: Gerund 'protecting' sejajar dengan 'lowering'.",
      "Sudah benar: Adjective 'local' + Plural Noun 'watersheds'."
    ]
  },
  {
    "id": "q24-1",
    "topicId": "ex-exam-ielts-grammar-lexis",
    "question": "[IELTS Task 1] Between 2015 and 2025, solar electricity generation rose from 12% to 27%, representing an increase _____ 15 percentage points.",
    "options": [
      "of",
      "into",
      "to",
      "at"
    ],
    "correctIndex": 0,
    "formula": "Task 1 Trend Prepositions: Verb + rose BY 15% (selisih) / TO 27% (angka akhir)  |  Noun + an increase OF 15% (besar kenaikan) IN [topik].",
    "forbiddenRule": "Hindari menulis 'an increase to 15%' untuk besar selisih. Setelah kata benda 'an increase / a rise', besar selisih memakai 'of'.",
    "sentenceAnatomy": "[an increase] (Noun) + [of] (besar margin) + [15 percentage points] (27 - 12 = 15).",
    "optionReasons": [
      "Tepat: setelah Noun 'an increase', besarnya selisih wajib memakai preposisi 'of'.",
      "Salah: 'into' tidak digunakan untuk angka tren.",
      "Salah: 'to' menunjukkan angka tujuan akhir (27%), bukan selisih 15 poin.",
      "Salah: 'at' dipakai untuk titik tetap ('remained steady at 27%')."
    ]
  },
  {
    "id": "q24-2",
    "topicId": "ex-exam-ielts-grammar-lexis",
    "question": "[IELTS Lexis] The longitudinal study _____ four distinct urban neighborhoods across Southeast Asia.",
    "options": [
      "comprises",
      "comprises of",
      "is consisting of",
      "consists"
    ],
    "correctIndex": 0,
    "formula": "Academic Collocation: COMPRISE + parts (TANPA 'of')  |  CONSIST OF + parts (selalu aktif, bukan continuous).",
    "forbiddenRule": "Hindari menulis 'comprises of' atau 'is consisting of' dalam esai IELTS!",
    "sentenceAnatomy": "[The longitudinal study] + [comprises] (Transitive aktif tanpa 'of') + [four distinct urban neighborhoods].",
    "optionReasons": [
      "Tepat: 'comprises' langsung diikuti bagian-bagiannya tanpa 'of'.",
      "Tidak tepat: bentuk aktif 'comprise' tidak pernah diikuti preposisi 'of'.",
      "Salah: 'consist' adalah stative verb, dilarang berbentuk Continuous.",
      "Salah: 'consist' wajib diikuti preposisi 'of'."
    ]
  },
  {
    "id": "q24-3",
    "topicId": "ex-exam-ielts-grammar-lexis",
    "question": "[IELTS Task 2 Collocation] Universities must allocate more funding to _____ independent research on climate resilience.",
    "options": [
      "make",
      "conduct",
      "do a",
      "perform a"
    ],
    "correctIndex": 1,
    "formula": "Academic Collocation & Uncountable: conduct / carry out / undertake + research (TANPA 'a').",
    "forbiddenRule": "Hindari menulis 'make research' atau 'a research'! 'Research' adalah Uncountable Noun dan kolokasi akademisnya 'conduct research'.",
    "sentenceAnatomy": "[to conduct] (Academic verb) + [independent research] (Uncountable Noun tanpa 'a').",
    "optionReasons": [
      "Salah kolokasi: bahasa Inggris tidak memakai 'make research'.",
      "Tepat: 'conduct independent research' adalah kolokasi IELTS Lexical Resource Band 8+.",
      "Salah ganda: 'do' kurang akademis dan artikel 'a' tidak boleh di depan uncountable 'research'.",
      "Salah: 'a' tidak boleh mendahului uncountable noun 'research'."
    ]
  },
  {
    "id": "q24-4",
    "topicId": "ex-exam-ielts-grammar-lexis",
    "question": "[IELTS Hedging] Prolonged screen exposure before bedtime _____ to disrupt circadian melatonin cycles.",
    "options": [
      "always definitely proves",
      "tends",
      "must completely",
      "is 100% certain"
    ],
    "correctIndex": 1,
    "formula": "Academic Hedging (Band 8 Task 2): gunakan bahasa hati-hati dan objektif ('tends to', 'appears to', 'is likely to') alih-alih klaim absolut.",
    "forbiddenRule": "Hindari overgeneralization ('always definitely', '100% certain') yang menurunkan skor Task Response & Register akademis!",
    "sentenceAnatomy": "[Prolonged screen exposure] (Tunggal) + [tends] (Hedging Verb) + [to disrupt...].",
    "optionReasons": [
      "Salah register: klaim absolut dan berlebihan, tidak objektif secara ilmiah.",
      "Tepat: 'tends to' adalah penanda hedging akademis yang akurat dan natural.",
      "Salah tata bahasa: 'must' tidak boleh diikuti 'to disrupt'.",
      "Salah register dan tata bahasa: terlalu absolut dan tidak ilmiah."
    ]
  },
  {
    "id": "q24-5",
    "topicId": "ex-exam-ielts-grammar-lexis",
    "question": "[IELTS Task 1 Contrast] Coal consumption declined steadily over the decade, _____ wind power capacity tripled.",
    "options": [
      "due to",
      "despite",
      "however",
      "whereas"
    ],
    "correctIndex": 3,
    "formula": "Membandingkan 2 Tren Bertolak Belakang dalam 1 Kalimat Kompleks: Klausa 1, + WHEREAS / WHILE + Klausa 2.",
    "forbiddenRule": "Hindari memakai 'however' setelah koma biasa (Comma Splice) atau 'despite/due to' sebelum Klausa S + V!",
    "sentenceAnatomy": "[Coal consumption declined...], + [whereas] (Subordinator kontras) + [wind power capacity tripled].",
    "optionReasons": [
      "Salah: 'due to' adalah preposisi sebab, bukan konjungsi kontras.",
      "Salah: 'despite' adalah preposisi, tidak boleh diikuti klausa 'wind power capacity tripled'.",
      "Salah (Comma Splice): 'however' butuh titik koma (;) sebelumnya.",
      "Tepat: 'whereas' adalah konjungsi kontras andalan IELTS Task 1 Band 8."
    ]
  },
  {
    "id": "q24-6",
    "topicId": "ex-exam-ielts-grammar-lexis",
    "question": "[IELTS Task 2 Complex Structure] Public transit subsidies are essential, _____ they disproportionately benefit lower-income commuters.",
    "options": [
      "because of",
      "which",
      "despite that",
      "in that"
    ],
    "correctIndex": 3,
    "formula": "C1 Reason Connector: 'in that + S + V' (= dalam hal / karena secara spesifik) sangat dihargai untuk Grammatical Range Band 8+.",
    "forbiddenRule": "Hindari memakai 'because of' atau 'despite that' sebelum klausa penuh, atau 'which' saat klausa sudah memiliki subjek & objek lengkap!",
    "sentenceAnatomy": "[Public transit subsidies are essential], + [in that] (Connector alasan C1) + [they ... benefit commuters].",
    "optionReasons": [
      "Salah: 'because of' tidak boleh diikuti S + V.",
      "Salah: klausa 'they benefit commuters' sudah lengkap subjek & objeknya.",
      "Salah: 'despite that' salah makna (kontras) dan tidak formal di posisi ini.",
      "Tepat: 'in that' menjelaskan alasan spesifik di balik pernyataan utama secara formal C1."
    ]
  },
  {
    "id": "q24-7",
    "topicId": "ex-exam-ielts-grammar-lexis",
    "question": "[IELTS Task 2 Collocation] Early childhood nutrition plays a _____ role in long-term cognitive development.",
    "options": [
      "big",
      "strongest of",
      "pivotal",
      "heavy"
    ],
    "correctIndex": 2,
    "formula": "Academic Collocation Band 8+: play a pivotal / crucial / vital role IN [something].",
    "forbiddenRule": "Hindari diksi informal/kolokasi lemah seperti 'big role' atau 'heavy role' pada tulisan akademis IELTS!",
    "sentenceAnatomy": "[plays] + [a pivotal role] (Academic Collocation) + [in long-term cognitive development].",
    "optionReasons": [
      "Kurang akademis: 'big role' terlalu kasual untuk standar Band 7.5 - 8.5.",
      "Salah tata bahasa: 'a strongest of role' tidak gramatikal.",
      "Tepat: 'play a pivotal role' adalah kolokasi C1 yang alami dan berbobot tinggi.",
      "Salah kolokasi: 'heavy role' tidak natural dalam bahasa Inggris."
    ]
  },
  {
    "id": "q24-8",
    "topicId": "ex-exam-ielts-grammar-lexis",
    "question": "[IELTS Task 1 Proportion] In 2024, renewable sources _____ nearly 38% of Germany's total electricity mix.",
    "options": [
      "accounted to",
      "amounted",
      "accounted for",
      "consisted"
    ],
    "correctIndex": 2,
    "formula": "Pie Chart / Proportion Verbs: account for + % | constitute + % | make up + % | amount to + total.",
    "forbiddenRule": "Hindari menulis 'accounted to 38%' atau 'consisted 38%' tanpa 'of'!",
    "sentenceAnatomy": "[renewable sources] + [accounted for] (Menyumbang proporsi) + [nearly 38%].",
    "optionReasons": [
      "Salah preposisi: 'account' selalu berpasangan dengan 'for', bukan 'to'.",
      "Salah preposisi: 'amount' wajib diikuti 'to' ('amounted to').",
      "Tepat: 'account for + persentase' adalah verba wajib untuk pie chart/tabel IELTS Task 1.",
      "Salah: 'consist' wajib diikuti 'of' dan bermakna 'terdiri atas', bukan 'menyumbang porsi'."
    ]
  }
];
