import { Lesson } from '@/types/course';
import { Exercise } from '@/types/exercise';

export const readingWritingLessons: Lesson[] = [
  {
    id: 'rw-01',
    trackId: 'reading-writing-workshop',
    slug: 'skimming-scanning-inference',
    title: '8 Pola Retorika Akademik, Matriks Kata Sinyal, & Skimming/Scanning',
    order: 1,
    summary:
      'Petakan arsitektur bacaan ilmiah dalam 90 detik menggunakan 8 pola retorika akademik Barron\'s, matriks kata sinyal, protokol Skim-Scan Cambridge, serta disiplin bukti untuk soal Inference.',
    readTimeMin: 10,
    difficulty: 'Intermediate',
    objectives: [
      'Mengenali 8 pola organisasi retorika akademik beserta kata sinyalnya untuk memprediksi alur bacaan dan kuliah.',
      'Menerapkan protokol 4-langkah Skimming (gist) dan Scanning (jangkar fakta) dengan pembacaan frasa periferal.',
      'Menarik kesimpulan tersirat (Inference) secara ketat dari premis teks tanpa terjebak asumsi luar atau kata mutlak.',
    ],
    sections: [
      {
        id: 'sec-rw01-1',
        title: '1. Delapan Pola Retorika Akademik & Matriks Kata Sinyal',
        badge: 'Rhetorical Matrix',
        content: `Teks universitas pada **IELTS Academic Reading** dan **TOEFL iBT** tidak pernah ditulis secara acak. Penulis selalu menyusun paragraf mengikuti salah satu dari **8 pola retorika standar** (Barron's Academic Skills). Mengenali **kata sinyal** di kalimat pertama/kedua membuatmu langsung tahu ke mana arah paragraf bergerak:

| Pola Retorika | Tujuan Utama Penulis | Kata Sinyal Kunci (*Signal Words*) |
|---|---|---|
| **1. Definition** | Membatasi makna istilah teknis baru | *is defined as, refers to, signifies, namely, in other words* |
| **2. Description / Illustration** | Menjabarkan ciri atau contoh konkret fenomena | *for instance, specifically, to illustrate, notable features include* |
| **3. Classification** | Membagi topik besar ke dalam kelas/taksonomi | *can be categorized into, comprises three types, falls into, classes of* |
| **4. Sequence / Process** | Mengurutkan kronologi sejarah atau tahapan mekanisme | *initially, subsequently, prior to, simultaneously, culminates in* |
| **5. Compare & Contrast** | Menimbang persamaan dan perbedaan dua entitas/teori | *likewise, conversely, whereas, in stark contrast, unlike, parallels* |
| **6. Cause & Effect** | Mengurai pemicu dan dampak berantai | *stems from, triggers, consequently, owing to, gives rise to, yields* |
| **7. Problem & Solution** | Mendiagnosis hambatan lalu mengevaluasi intervensi | *poses a dilemma, bottleneck, to mitigate, viable remedy, address* |
| **8. Persuasion / Evaluation** | Menguji klaim, bukti tandingan, dan posisi penulis | *contend that, admittedly, compelling evidence, flawed assumption* |`,
        ruleBox: {
          formula: 'Topic Sentence + Signal Word  ->  Predict Paragraph Blueprint Before Reading Details',
          explanation:
            'Saat kalimat pembuka memuat kata "falls into three distinct regimes", matamu otomatis siap mencari tiga sub-kategori di sisa paragraf dan di soal Classification/Matching.',
          pitfall:
            'Jangan membaca teks akademik dari kata pertama hingga kata terakhir dengan kecepatan seragam; alokasikan 70% perhatian pada kalimat topik dan transisi antar-klausa.',
        },
      },
      {
        id: 'sec-rw01-2',
        title: '2. Protokol Skimming, Scanning, & Phrase-Chunk Reading',
        badge: 'Speed & Precision',
        content: `Pembaca lambat mengeja kata satu per satu di dalam hati (*subvocalization*). Pembaca akademik terlatih menangkap **3-4 kata per lompatan mata (*phrase chunking*)** dan memisahkan tahap **Skimming** dari **Scanning**:

### Perbandingan Operasional Skimming vs Scanning:
| Dimensi | **Skimming** (90-120 Detik Awal) | **Scanning** (15-20 Detik per Soal) |
|---|---|---|
| **Target Baca** | Judul, subjudul, kalimat ke-1 tiap paragraf, dan kalimat penutup teks | Nama tokoh, tahun, angka %, istilah miring, atau sinonim kata kunci soal |
| **Gerak Mata** | Vertikal cepat menangkap kerangka topik (*gist* & *tone*) | Menyapu zig-zag mencari **jangkar visual (*visual anchors*)** |
| **Jenis Soal** | *Matching Headings, Main Idea, Prose Summary, Global Purpose* | *Factual Detail, Short-Answer, Sentence Completion, Matching Features* |

### Alur 4-Langkah Anti-Kehabisan Waktu:
1. **Structural Skim (90 detik):** Petakan topik utama tiap paragraf dalam 2-3 kata di benakmu.
2. **Anchor Extraction:** Garis bawahi nomina inti dan pembatas waktu/tempat pada pertanyaan.
3. **Targeted Scan:** Lompat langsung ke paragraf tempat jangkar atau sinonimnya berada.
4. **Micro-Window Read:** Baca **1 kalimat sebelum hingga 1 kalimat sesudah** jangkar secara saksama untuk menghindari jebakan distraktor.`,
        examples: [
          {
            sentence: 'Anchor di soal: "thermal efficiency in 1998" -> Scan angka "1998" di Paragraf 3 -> Baca penuh kalimat tempat angka itu muncul beserta klausa kontrasnya.',
            translation: 'Gunakan angka tahun dan istilah teknis sebagai koordinat GPS sebelum membaca detail tata bahasanya.',
            isCorrect: true,
          },
        ],
      },
      {
        id: 'sec-rw01-3',
        title: '3. Penalaran Inference vs Over-Inference & Jebakan Kata Mutlak',
        badge: 'Logical Inference',
        content: `Pertanyaan **Inference** (*"What can be inferred..."*, *"The author implies..."*) maupun **True / False / Not Given** menguji deduksi logis satu langkah dari fakta tertulis, **BUKAN opini pribadimu atau spekulasi jauh**.

### Tiga Aturan Emas Menjawab Soal Inference:
- **Deduksi Satu Langkah (*One-Step Entailment*):** Jika teks menulis *"Before 1950, deep-sea vents were unknown to marine biologists"*, maka inferensi yang sah adalah *"Deep-sea vents were discovered in or after 1950"*.
- **Eliminasi Kuantifier Ekstrem:** Opsi yang menyelipkan kata **always, never, solely, exclusively, all, impossible, completely** hampir selalu salah kecuali teks aslinya juga menggunakan pembatas sekuat itu.
- **Waspadai Perbandingan Palsu (*Invented Comparison*):** Jika teks menyebut *"Method A is faster and cheaper"*, tetapi tidak membahas tingkat keamanan (*safety*), pernyataan *"Method A is safer than Method B"* adalah **NOT GIVEN / Unsupported**, bukan False!`,
        callout: {
          type: 'exam-tip',
          title: 'Test Tip: Uji Balik Negasi untuk Membedakan FALSE vs NOT GIVEN',
          text: 'Di IELTS Reading, sebuah pernyataan bernilai FALSE hanya jika kebalikannya dapat DIBUKTIKAN langsung dari kalimat teks. Jika baik pernyataan maupun kebalikannya sama-sama tidak bisa dibuktikan dari teks, pilih NOT GIVEN tanpa ragu!',
        },
      },
    ],
    keyTakeaways: [
      'Gunakan 8 pola retorika dan kata sinyalnya untuk mengantisipasi struktur paragraf sejak kalimat pertama.',
      'Pisahkan Skimming (peta ide pokok paragraf) dari Scanning (pencarian jangkar nama, angka, dan sinonim).',
      'Inference yang benar selalu berupa konsekuensi logis satu langkah dari bukti tertulis, bebas dari kata mutlak tanpa dasar.',
    ],
    nextLessonId: 'rw-02',
  },

  {
    id: 'rw-02',
    trackId: 'reading-writing-workshop',
    slug: 'essay-structure-argumentation',
    title: 'Two-Column Note-Taking (Main Idea | Major Points | Details) & Singkatan Simbolik',
    order: 2,
    summary:
      'Kuasai sistem catatan dua kolom Barron\'s, kamus singkatan simbolik cepat, diagram relasi visual, serta penerapannya langsung sebagai kerangka esai argumentatif PEEL yang tajam.',
    readTimeMin: 10,
    difficulty: 'Intermediate',
    objectives: [
      'Menyusun catatan kuliah dan bacaan panjang ke dalam matriks Two-Column (Main Idea | Major Points | Supporting Details).',
      'Menggunakan simbol dan singkatan kecepatan tinggi sambil menyaring pengulangan/basa-basi lisan.',
      'Mengubah kerangka Two-Column langsung menjadi blueprint esai argumentatif (Thesis + Body PEEL) dalam 5 menit.',
    ],
    sections: [
      {
        id: 'sec-rw02-1',
        title: '1. Arsitektur Catatan Dua Kolom (Barron\'s Two-Column System)',
        badge: 'Note Architecture',
        content: `Mencatat kalimat utuh saat mendengarkan kuliah **TOEFL Academic Talk** atau **IELTS Listening Section 4** membuatmu tertinggal poin berikutnya. Sistem **Two-Column Note-Taking** memisahkan hierarki gagasan secara visual sehingga kamu langsung melihat perbedaan antara **poin utama** (bahan soal *Main Idea / Summary*) dan **rincian pendukung** (bahan soal *Detail / Purpose*):

| **MAIN IDEA / THESIS:** *Urban Heat Islands (UHI) -> causes & 2 mitigation strategies* | |
|---|---|
| **MAJOR POINTS (Kolom Kiri - Lebar 35%)** | **EXAMPLES & DETAILS (Kolom Kanan - Lebar 65%)** |
| **1. Dark Surface Absorption** | - Asphalt & concrete trap solar heat -> night temp +4C vs rural<br>- Waste heat fr. AC units worsens cycle |
| **2. Cool & Green Roofs** | - High-albedo white coatings reflect ~80% sunlight<br>- Rooftop plants = evapotranspiration cooling + storm runoff v |
| **3. Permeable Pavements** | - Porous stone lets rainwater seep -> cools street via evaporation<br>- Limit: costly maintenance in heavy-freight zones |

### Fungsi Ganda untuk Menulis Esai Argumentatif (PEEL):
Kerangka dua kolom di atas sekaligus bekerja sebagai **blueprint 5 menit sebelum menulis esai**! Baris paling atas menjadi **Thesis Statement** (spesifik, *contestable*, dan memetakan arah argumen), tiap baris kiri menjadi **Point (Topic Sentence)** paragraf *Body*, dan kolom kanan menjadi **Explanation + Evidence + Link (PEEL)**.`,
        ruleBox: {
          formula: 'Top Bar: Thesis / Gist  ||  Left Column: Major Claims (1, 2, 3)  |  Right Column: Mechanisms, Data & Examples',
          explanation:
            'Satu baris Major Point di kolom kiri setara dengan tepat SATU ide pokok Body Paragraph dalam esai akademik.',
          pitfall:
            'Jangan pernah mencampur dua Major Points yang berbeda ke dalam satu paragraf Body, dan jangan pernah menyelipkan klaim baru di paragraf Conclusion.',
        },
      },
      {
        id: 'sec-rw02-2',
        title: '2. Singkatan Simbolik Kecepatan Tinggi & Penyaringan Sinyal Lisan',
        badge: 'Shorthand System',
        content: `Hapus kata sandang (*a, an, the*), kopula (*is, are, was*), dan vokal tengah saat mencatat. Gunakan **simbol logika universal** agar tanganmu 3x lebih cepat daripada kecepatan bicara dosen:

| Simbol / Singkatan | Arti Cepat | Contoh Catatan Kilat di Kertas Buram |
|---|---|---|
| **->** dan **<-** | menyebabkan / berasal dari | *deforest. -> soil erosion ^* |
| **^** dan **v** | meningkat / menurun | *solar eff. ^ 22%, batt. cost v* |
| **=** dan **!=** | sama dengan / berbeda dari | *correlation != causation* |
| **w/** · **w/o** · **b/c** | *with · without · because* | *failed b/c tested w/o control grp* |
| **e.g.** · **cf.** · **vs.** | contohnya · bandingkan · lawan | *renewable baseload (e.g. geothermal vs. wind)* |
| **govt · econ · env · pop** | potongan suku pertama (*truncation*) | *govt subsidy -> rural econ growth* |

### Menyaring Isyarat Dosen vs Selingan (*Digressions*):
- **Wajib Catat (Verbal Emphasis Cues):** *"What's crucial to remember here is..."*, *"The key distinction lies in..."*, *"Now, don't confuse X with Y..."*
- **Abaikan (Hesitations & Off-Topic Asides):** Gumaman koreksi ringan atau candaan jadwal sebelum frasa *"Anyway, getting back to our model..."*`,
        examples: [
          {
            sentence: 'Kalimat Dosen (24 kata): "What really surprised marine ecologists was that oyster reefs reduced wave energy by nearly sixty percent without harming tidal circulation." -> Catatan (8 token): "*! Oyster reefs -> wave energy v 60% w/o harming tide*"',
            translation: 'Tanda bintang (*!) menandai poin penekanan dosen yang hampir pasti keluar sebagai soal Detail atau Attitude.',
            isCorrect: true,
          },
        ],
      },
      {
        id: 'sec-rw02-3',
        title: '3. Memilih Diagram Visual Sesuai Pola Wacana & Kekuatan Thesis',
        badge: 'Visual Mapping',
        content: `Sesuaikan bentuk catatan dengan struktur informasi yang sedang dibahas, dan pastikan **Thesis Statement** esaimu memiliki posisi yang jelas:

| Jenis Wacana Kuliah / Esai | Bentuk Catatan Terbaik | Contoh Penerapan |
|---|---|---|
| **Klasifikasi 3 Cabang** | **Tree Diagram** (Pohon bercabang) | Membagi *wetlands* menjadi *marshes, swamps,* dan *bogs* |
| **Proses / Sejarah** | **Vertical Flow Arrows** (\`Step 1 -> Step 2 -> Step 3\`) | Siklus desalinasi membran atau tahapan evolusi kebijakan |
| **Perbandingan 2 Teori** | **Matrix Grid** (Baris fitur x Kolom Teori A/B) | Membandingkan hipotesis migrasi pesisir vs koridor darat |

### Kontras Thesis Statement Lemah vs Kuat:
- ❌ **Fakta Datar / Mengambang:** *"Remote work has pros and cons in modern society."*
- ✅ **Spesifik, Contestable, & Previewing:** *"While remote work can complicate spontaneous mentorship, its net impact on deep-focus productivity and regional talent inclusion is strongly positive when supported by clear asynchronous workflows."*`,
        callout: {
          type: 'tip',
          title: 'Study Tip: Latihan 30 Detik Rekonstruksi Lisan dari Catatan',
          text: 'Cara terbaik menguji kualitas catatan 2 kolommu: tutup teks/audio aslinya, lalu jelaskan kembali isi utamanya secara lisan dalam 45 detik hanya dengan membaca simbol di kolom kiri dan kananmu.',
        },
      },
    ],
    keyTakeaways: [
      'Pisahkan Main Idea, Major Points (kiri), dan Supporting Details (kanan) dalam sistem Two-Column agar struktur gagasan terlihat seketika.',
      'Gunakan simbol cepat (->, <-, ^, v, !=, w/, w/o) dan tangkap frasa penekanan dosen ("The key distinction is...").',
      'Gunakan kerangka yang sama untuk merancang esai: 1 Thesis spesifik + 2-3 Body Paragraphs berstruktur PEEL.',
    ],
    prevLessonId: 'rw-01',
    nextLessonId: 'rw-03',
  },

  {
    id: 'rw-03',
    trackId: 'reading-writing-workshop',
    slug: 'cohesion-coherence-linking',
    title: 'Teknik Paraphrasing Presisi: Leksikal + 7 Transformasi Sintaksis (Unacceptable -> Acceptable -> Excellent)',
    order: 3,
    summary:
      'Kuasai keterampilan nomor satu di seluruh bagian IELTS dan TOEFL: memparafrase kalimat padat melalui tangga kualitas Barron\'s, 7 transformasi tata bahasa alternatif, serta rantai kohesi rujukan alami tanpa over-linking.',
    readTimeMin: 10,
    difficulty: 'Advanced',
    objectives: [
      'Membedakan paraphrase tingkat Unacceptable (patchwriting), Acceptable, dan Excellent.',
      'Menerapkan 7 transformasi sintaksis alternatif untuk menulis ulang kalimat tanpa menggeser nuansa makna.',
      'Membangun kohesi paragraf melalui rujukan This/Such + Summary Noun tanpa menumpuk linking words secara mekanis.',
    ],
    sections: [
      {
        id: 'sec-rw03-1',
        title: '1. Tangga Kualitas Paraphrase: Unacceptable -> Acceptable -> Excellent',
        badge: 'Quality Ladder',
        content: `Baik pada soal **TOEFL Sentence Simplification**, **IELTS Reading Matching**, maupun paragraf pembuka **Writing Task 1 & 2**, sekadar mengganti 2-3 kata dengan sinonim kamus di atas rangka kalimat yang sama persis disebut **patchwriting** (masih tergolong plagiarisme/skor rendah).

### Bedah Tangga Kualitas Paraphrase (Barron's Activities 21-24):
**Kalimat Sumber:** *"Municipalities that underinvest in storm-water drainage inevitably face severe economic losses whenever extreme monsoon rainfall occurs."*

| Tingkat Kualitas | Hasil Paraphrase | Evaluasi Penguji |
|---|---|---|
| **Unacceptable** (*Patchwriting*) | *"Cities that underfund storm-water drainage certainly face serious financial losses when heavy monsoon rain happens."* | ❌ Urutan klausa dan slot kata 100% salinan sumber; hanya menukar sinonim satu per satu. |
| **Acceptable** (*Lexical + Clause Flip*) | *"Whenever intense monsoon downpours hit, cities with inadequate drainage funding suffer heavy financial damage."* | ⚠️ Sudah membalik urutan klausa waktu dan kosakata, tetapi masih cukup dekat dengan pola aktif asli. |
| **Excellent** (*Lexical + Syntactic + Nominalised*) | *"Chronic neglect of urban drainage infrastructure leaves cities financially vulnerable to extreme monsoon flooding."* | ✅ Mengubah klausa relatif menjadi **Nominalisation** (*Chronic neglect of...*), memadatkan klausa menjadi sifat predikatif (*financially vulnerable to*), dan menjaga 100% akurasi makna! |`,
        ruleBox: {
          formula: 'Excellent Paraphrase  =  Lexical Shift  +  Syntactic Restructuring  +  100% Preserved Meaning & Qualifier Scope',
          explanation:
            'Pastikan pembatas makna (seperti "inevitably", "largely", "seldom") tetap terwakili setara; menghapus atau melebih-lebihkan pembatas akan mengubah arti kalimat.',
          pitfall:
            'Hindari "thesaurus syndrome": mengganti istilah teknis baku (seperti "renewable energy" atau "infant mortality") dengan kata aneh yang tidak berkolokasi alami.',
        },
      },
      {
        id: 'sec-rw03-2',
        title: '2. Tujuh Transformasi Sintaksis Alternatif (Barron\'s Activities 25-27)',
        badge: '7 Syntactic Moves',
        content: `Gunakan tujuh jurus tata bahasa ini untuk mengubah arsitektur kalimat secara instan saat memparafrase:

| # | Jenis Transformasi | Pola Kalimat Asli | Pola Hasil Transformasi Setara |
|---|---|---|---|
| **1** | **Chronology Flip** | *Before sensors were installed, leaks went unnoticed.* | **Following** *the installation of sensors, leaks were detected early.* |
| **2** | **Cause <-> Result** | *High salinity **stems from** excessive groundwater pumping.* | *Excessive groundwater pumping **has triggered** elevated salinity.* |
| **3** | **Concession Shift** | **Although** *battery density improved, range anxiety persists.* | **Despite** *gains in battery density, range anxiety remains.* |
| **4** | **Comparison Perspective** | *Rail freight emits **far less** carbon **than** road haulage.* | *Road haulage generates **substantially higher** emissions **than** rail.* |
| **5** | **Double-Negative -> Affirmative** | *It is **not uncommon** for coral reefs **to recover**.* | *Coral reefs **frequently** demonstrate the capacity to recover.* |
| **6** | **Active <-> Passive** | *Independent labs **validated** the vaccine results.* | *The vaccine findings **were corroborated by** independent labs.* |
| **7** | **Verb/Adj -> Nominalisation** | *Because citizens **participated actively**, the trial succeeded.* | **Active civic participation** *drove the success of the trial.* |`,
        examples: [
          {
            sentence: 'Source: "Not until the port was dredged could larger container vessels dock." -> Paraphrase: "Deepening the harbor channel enabled higher-capacity cargo ships to berth."',
            translation: 'Mengubah inversi negatif ("Not until...") menjadi kalimat afirmatif padat dengan subjek gerund ("Deepening... enabled...").',
            isCorrect: true,
          },
        ],
      },
      {
        id: 'sec-rw03-3',
        title: '3. Kohesi Alami: Summary Nouns vs Jebakan Over-Linking',
        badge: 'Cohesion & Reference',
        content: `Dalam *Official Cambridge Guide to IELTS (Writing Unit 7)*, penguji memperingatkan bahwa memulai hampir setiap kalimat dengan konektor mekanis (*"Firstly... Moreover... Furthermore... In addition... Consequently..."*) justru menahan skor **Coherence & Cohesion** di Band 6.0!

### Bangun Kohesi Tingkat C1 dengan 3 Perangkat Halus:
1. **Demonstrative + Summary Noun (*This/These/Such + Kata Benda Perangkum*):**
   - *"Rural clinics struggle to retain specialists and lack diagnostic scanners. **These structural bottlenecks** delay early treatment."*
2. **Lexical Chains & Synonym Weaving:**
   - Merajut benang tematik alami (*urban congestion -> peak-hour gridlock -> commuter delays -> transit reform*).
3. **Functional Transitions Secukupnya (Maksimal 2-3 per Paragraf):**
   - Gunakan konektor hanya saat arah logika benar-benar berbelok: **Kontras** (*Conversely, By contrast, Nevertheless*), **Konsesi** (*Admittedly, Granted*), atau **Konsekuensi** (*Consequently, Thereby*).`,
        callout: {
          type: 'warning',
          title: 'Watch Out! Empat Cacat Paraphrase di Soal TOEFL Reading',
          text: 'Pada soal Sentence Simplification TOEFL ("Which sentence best expresses the essential information..."), langsung coret 3 opsi salah yang mengandung: (1) Altered Cause-Effect (membalik sebab dan akibat), (2) Omitted Crucial Condition, atau (3) Added Unstated Comparison.',
        },
      },
    ],
    keyTakeaways: [
      'Paraphrase level Excellent wajib menggabungkan pergantian kosakata DAN perubahan struktur sintaksis (bukan sekadar sinonim).',
      'Kuasai 7 transformasi sintaksis: Chronology, Cause/Result, Concession, Comparison flip, Double-Negative -> Positif, Active/Passive, dan Nominalisation.',
      'Ganti kebiasaan menumpuk "Moreover / Furthermore" di tiap kalimat dengan pola kohesi C1 "This/Such + Summary Noun".',
    ],
    prevLessonId: 'rw-02',
    nextLessonId: 'rw-04',
  },

  {
    id: 'rw-04',
    trackId: 'reading-writing-workshop',
    slug: 'ielts-task1-data-description',
    title: 'Matriks Reporting Verbs (Doubtful / Neutral / Certain), Bahasa Data, & Academic Hedging',
    order: 4,
    summary:
      'Kuasai matriks sikap 3-kolom Reporting Verbs Barron\'s, protokol penyebutan sumber akademik, presisi pelaporan tren data objektif (Overview & gradasi perubahan), serta tameng Academic Hedging.',
    readTimeMin: 10,
    difficulty: 'Advanced',
    objectives: [
      'Memilih Reporting Verbs secara tepat sesuai spektrum sikap: Doubtful, Neutral, atau Certain (Barron\'s Activities 29-30).',
      'Menerapkan protokol penyebutan sumber 1-2-3 serta struktur Overview dan gradasi tren pada laporan data akademik.',
      'Mengkalibrasi kekuatan klaim dengan Academic Hedging berlapis (modal, verba epistemik, dan pembatas cakupan).',
    ],
    sections: [
      {
        id: 'sec-rw04-1',
        title: '1. Matriks 3-Kolom Reporting Verbs Berdasarkan Sikap Penulis',
        badge: 'Reporting Stance',
        content: `Kata kerja pelapor (*reporting verbs*) tidak bersifat netral seragam! Dalam soal **IELTS Reading Writer's Views (YNNG)**, **TOEFL Integrated Writing**, maupun tinjauan pustaka, kata kerja yang dipilih penulis langsung membocorkan **apakah ia meragukan, bersikap netral, atau mendukung penuh klaim tersebut**:

| **DOUBTFUL / SKEPTICAL** (Meragukan / Belum Terbukti) | **NEUTRAL / OBJECTIVE** (Melaporkan Tanpa Memihak) | **CERTAIN / EVIDENTIARY** (Terbukti Kuat / Tegas) |
|---|---|---|
| **allege** (*menuduh tanpa bukti tuntas*) | **state / report** (*menyatakan / melaporkan*) | **demonstrate** (*membuktikan dengan data*) |
| **claim / purport** (*mengklaim sepihak*) | **note / observe** (*mencatat pengamatan*) | **confirm / verify** (*mengonfirmasi validitas*) |
| **assume / presuppose** (*mengandaikan*) | **describe / outline** (*menguraikan*) | **establish** (*menetapkan secara kokoh*) |
| **speculate / conjecture** (*berspekulasi*) | **explain / mention** (*menjelaskan*) | **conclude / contend** (*menyimpulkan / berargumen kuat*) |
| **imply / suggest** (*menyiratkan secara hati-hati*) | **indicate** (*menunjukkan arah awal data*) | **maintain / assert** (*mempertahankan pendirian tegas*) |

### Protokol Penyebutan Sumber 1-2-3 (Barron's Citation Rule):
1. **Penyebutan ke-1:** Nama Lengkap + Jabatan/Konteks -> *"Marine biologist **Dr. Aris Thorne** contends that..."*
2. **Penyebutan ke-2:** Nama Belakang Saja -> *"**Thorne** further observes that..."* (JANGAN memakai nama depan *"Aris"*!)
3. **Penyebutan ke-3:** Kata Ganti / Peran -> *"**He / The researcher** concludes that..."*`,
        ruleBox: {
          formula: 'Skeptical = allege / claim / assume  |  Objective = report / note / indicate  |  Proven = demonstrate / confirm / establish',
          explanation:
            'Menulis "The lecturer alleges that..." memberi kesan dosen tidak punya bukti, padahal jika dosen memaparkan hasil eksperimen, gunakan "The lecturer demonstrates / confirms that...".',
          pitfall:
            'Perhatikan tata bahasa setelah reporting verb: "suggest / state / contend + THAT + S + V", tetapi "attribute X TO Y" dan "question WHETHER + S + V".',
        },
      },
      {
        id: 'sec-rw04-2',
        title: '2. Pelaporan Data Objektif: Mandatory Overview & Gradasi Tren',
        badge: 'Data Reporting',
        content: `Saat melaporkan grafik, tabel, atau peta pada **IELTS Academic Writing Task 1** maupun laporan riset, terapkan disiplin objektivitas ketat: **nol opini pribadi, nol spekulasi penyebab di luar grafik, dan wajib memuat paragraf Overview**.

### Arsitektur 4-Paragraf Laporan Data & Matriks Tren:
1. **Introduction (1 kalimat):** Parafrase judul visual + unit ukur + rentang tahun.
2. **Overview (2 kalimat - WAJIB untuk Band 6.0 -> 7.5+):** Rangkum **2-3 tren makro atau kontras paling mencolok** TANPA mencantumkan angka mikro.
3. **Body Details A & B (2 paragraf):** Kelompokkan kategori yang searah vs berlawanan dan dukung dengan angka kunci komparatif.

| Arah Perubahan | Verba Moderat | Verba Drastis / Cepat | Adverbia Presisi |
|---|---|---|---|
| **Meningkat (^)** | *rise, climb, grow, expand* | *surge, soar, jump, double* | *steadily, markedly, steeply, substantially* |
| **Menurun (v)** | *decline, fall, dip, shrink* | *plummet, plunge, halve* | *gradually, marginally, abruptly, sharply* |
| **Stabil / Fluktuatif** | *remain stable, level off, plateau* | *fluctuate wildly, oscillate* | *throughout the period, around the 40% mark* |`,
        examples: [
          {
            sentence: 'Overall, solar and wind capacity expanded markedly over the twenty-year span, whereas coal generation declined steadily after peaking in 2010.',
            translation: 'Secara keseluruhan, kapasitas surya dan angin meningkat pesat selama rentang dua puluh tahun, sedangkan pembangkitan batu bara menurun stabil setelah mencapai puncaknya pada 2010.',
            explanation: 'Kalimat Overview ideal: menangkap tren utama dan titik balik tanpa tenggelam dalam daftar angka detail.',
            isCorrect: true,
          },
        ],
      },
      {
        id: 'sec-rw04-3',
        title: '3. Tameng Academic Hedging Berlapis (Menghindari Klaim Absolut)',
        badge: 'Academic Hedging',
        content: `Dalam penulisan ilmiah, klaim mutlak tanpa pagar (*"Congestion charges eliminate traffic jams"*) sangat mudah dipatahkan penguji. Gunakan **3 lapis tameng Hedging** untuk menunjukkan kematangan analitis C1:

| Lapisan Hedging | Perangkat Bahasa | Transformasi Klaim Kaku -> Klaim Akademik Terukur |
|---|---|---|
| **1. Epistemic Modals & Verbs** | *may, might, tend to, appear to, seem to* | *"Subsidies **tend to accelerate** early adoption of heat pumps."* |
| **2. Probability Adjectives/Adverbs** | *plausible, probable, arguably, predominantly, largely* | *"Supply bottlenecks are **largely attributable to** port delays."* |
| **3. Quantifier & Scope Limiters** | *in many metropolitan areas, among a majority of, under certain conditions* | *"**In densely populated districts**, congestion pricing **can substantially curb** peak traffic."* |`,
        callout: {
          type: 'exam-tip',
          title: 'Test Tip: Proyeksi Masa Depan pada Grafik (2030-2050)',
          text: 'Jika grafik menampilkan tahun masa depan, JANGAN gunakan "will" terus-menerus seperti kepastian mutlak. Gunakan struktur proyeksi pasif akademik: "is projected to reach", "is forecast to overtake", atau "is anticipated to plateau".',
        },
      },
    ],
    keyTakeaways: [
      'Bedakan nuansa Reporting Verbs: claim/allege (skeptis), state/observe (netral), demonstrate/confirm (terbukti kuat).',
      'Laporan data akademik wajib memiliki paragraf Overview bebas angka detail dan bebas spekulasi penyebab luar.',
      'Lapisi klaim esai dengan hedging (tends to, largely attributable to, in most cases) agar argumen tahan uji kritis.',
    ],
    prevLessonId: 'rw-03',
    nextLessonId: 'rw-05',
  },

  {
    id: 'rw-05',
    trackId: 'reading-writing-workshop',
    slug: 'introductions-and-conclusions',
    title: 'Objective Proportional Summarizing, Sentence Combining, & Pembuka/Penutup Esai',
    order: 5,
    summary:
      'Saring ide mayor dari detail minor dengan aturan proporsionalitas Barron\'s (Activities 31-40), padatkan kalimat melalui Sentence Combining Toolkit, serta bangun paragraf Introduction dan Conclusion berstandar Band 7.5+.',
    readTimeMin: 9,
    difficulty: 'Advanced',
    objectives: [
      'Memisahkan Major Points dari Minor Details/Examples untuk soal Prose Summary TOEFL dan ringkasan eksekutif.',
      'Memadatkan klausa pendek menjadi kalimat kompleks elegan menggunakan 6 pola Sentence Combining Toolkit.',
      'Menulis Introduction (kontras/konteks + thesis tajam) dan Conclusion (sintesis non-apologetik tanpa ide baru).',
    ],
    sections: [
      {
        id: 'sec-rw05-1',
        title: '1. Objective Proportional Summarizing: Major Points vs Minor Details',
        badge: 'Proportional Summary',
        content: `Pada soal **2-Point Prose Summary TOEFL Reading** (memilih 3 dari 6 kalimat yang mewakili ringkasan teks) maupun penulisan akademik, kandidat sering terjebak memilih kalimat yang **faktanya benar sesuai teks, tetapi hanya merupakan detail contoh kecil (*minor detail*)**!

### Kriteria Pemisah Major Point vs Minor Trap (Barron's Activities 34-39):
| Ciri **MAJOR POINT** (Wajib Masuk Ringkasan) | Ciri **MINOR DETAIL / TRAP** (Wajib Dibuang!) |
|---|---|
| Mencakup gagasan payung satu paragraf penuh atau satu bagian utuh | Hanya menyebut **1 contoh kota, 1 tanggal eksperimen, atau 1 angka anekdot** |
| Menjawab langsung *mengapa* atau *bagaimana* tesis utama teks bekerja | Berupa ilustrasi yang jika dihapus, argumen utama penulis tetap berdiri utuh |
| **Proporsional:** Porsi kata di ringkasan mencerminkan porsi ruang di teks asli (~20-25% panjang asli) | Mengandung **opini subjektif pembaca** (*"cleverly", "unfortunately"*) yang tidak ada di teks sumber |`,
        ruleBox: {
          formula: 'Valid Summary  =  Controlling Topic Sentence  +  All Major Pillar Points  -  (Examples, Statistics & Personal Opinion)',
          explanation:
            'Jika sebuah bacaan menghabiskan 3 paragraf membahas dampak ekologis bendungan dan hanya 2 kalimat menyinggung biaya konstruksi, ringkasan yang baik wajib memusatkan bobotnya pada dampak ekologis.',
          pitfall:
            'Di soal Prose Summary TOEFL, kalimat yang menyalin kata persis dari satu kalimat contoh di tengah paragraf hampir selalu adalah distraktor Minor Detail!',
        },
      },
      {
        id: 'sec-rw05-2',
        title: '2. Enam Perangkat Sentence Combining Toolkit (Memadatkan Kalimat)',
        badge: 'Sentence Combining',
        content: `Tulisan level B1 terasa patah-patah karena menjejerkan banyak kalimat pendek (*choppy sentences*). Gunakan **Sentence Combining Toolkit** (Barron's Activity 32) untuk melebur 2-3 informasi menjadi satu kalimat berdensitas C1:

| Teknik Penggabungan | Dua Kalimat Terpisah (B1 Choppy) | Satu Kalimat Padat Terintegrasi (C1 Academic) |
|---|---|---|
| **1. Participial Result (\`thereby + V-ing\`)** | *Wetlands absorb storm surges. This protects coastal towns.* | *Wetlands absorb storm surges, **thereby protecting** coastal towns.* |
| **2. Past Participial Modifier (\`V3\`)** | *The turbine was designed for low wind speeds. It powers remote grids.* | **Designed for low wind speeds**, *the turbine powers remote grids.* |
| **3. Appositive Compression** | *Lithium iron phosphate is a cobalt-free cathode. It lowers fire risk.* | *Lithium iron phosphate, **a cobalt-free cathode**, lowers fire risk.* |
| **4. Prepositional Nominalisation** | *Crop yields fell. This happened because rainfall was erratic.* | **Owing to erratic rainfall**, *agricultural yields declined.* |
| **5. Relative \`whereby / in which\`** | *Microbes break down organic waste. Methane is captured in this process.* | *Microbes digest organic waste in a sealed chamber, **whereby** methane is captured.* |
| **6. Correlative Parallelism** | *Public libraries lend books. They also serve as digital hubs.* | *Public libraries serve **not only as** book repositories **but also as** digital hubs.* |`,
        examples: [
          {
            sentence: 'Having analyzed twelve years of commuter rail records, the transport authority redesigned peak-hour pricing, thereby cutting platform overcrowding by a third.',
            translation: 'Setelah menganalisis dua belas tahun catatan kereta komuter, otoritas transportasi merancang ulang tarif jam sibuk, sehingga memangkas kepadatan peron sebesar sepertiga.',
            explanation: 'Menggabungkan 3 klausa (urutan waktu + aksi utama + dampak terukur) tanpa satu pun kata penghubung yang kaku.',
            isCorrect: true,
          },
        ],
      },
      {
        id: 'sec-rw05-3',
        title: '3. Membuka & Menutup Esai: Konteks Tajam & Simpulan Non-Apologetik',
        badge: 'Intro & Conclusion',
        content: `Paragraf pembuka (**Introduction**) dan penutup (**Conclusion**) adalah kesan pertama dan terakhir yang mengunci skor penguji:

### 1. Blueprint Introduction 2-3 Kalimat (Hemat Waktu, Maks 45-55 Kata):
- **Kalimat 1 (Contextual Paradox / Paraphrased Issue):** Parafrase ketegangan utama pada soal secara objektif (*"Despite rapid advances in telemedicine, equitable healthcare access in rural archipelagos remains elusive."* - hindari klise *"Nowadays, since the dawn of time..."* atau pertanyaan retoris kekanak-kanakan!).
- **Kalimat 2 (Focused Thesis Statement):** Nyatakan posisi dan 2 pilar alasan utamamu secara tegas.

### 2. Blueprint Conclusion Non-Apologetik (2 Kalimat, Maks 35-45 Kata):
- **Restate Thesis via Syntactic Shift:** Nyatakan kembali kesimpulan utama dengan struktur kelas kata baru (bukan salin-tempel kalimat ke-2 Introduction).
- **Broader Policy Implication:** Tutup dengan implikasi ke depan tanpa membuka argumen ke-3 yang belum dibahas dan tanpa frasa lemah seperti *"In conclusion, that is just my humble opinion."*`,
        callout: {
          type: 'warning',
          title: 'Watch Out! Pastikan Subjek Participial Pembuka Tidak Menggantung (Dangling)!',
          text: 'Saat memakai pembuka "-ing / -ed" ("Designed for humid climates, ..."), kata benda TEPAT SETELAH KOMA wajib merupakan benda yang dirancang tersebut ("...the timber facade resists warping", BUKAN "...architects built the hall").',
        },
      },
    ],
    keyTakeaways: [
      'Ringkasan objektif hanya memuat Controlling Idea + Major Points secara proporsional, membuang contoh mikro dan opini pribadi.',
      'Gunakan Sentence Combining Toolkit (thereby + V-ing, appositives, participial clauses, whereby) untuk memadatkan kalimat pendek.',
      'Buka esai langsung dengan parafrase isu + thesis spesifik, dan tutup dengan sintesis tegas tanpa ide baru.',
    ],
    prevLessonId: 'rw-04',
    nextLessonId: 'rw-06',
  },

  {
    id: 'rw-06',
    trackId: 'reading-writing-workshop',
    slug: 'paraphrasing-and-summarizing',
    title: 'Reading-Listening Synthesis (Metode T-Chart, Verba Agreement vs Refutation, & Kohesi Paragraf)',
    order: 6,
    summary:
      'Kuasai puncak literasi akademik Barron\'s (Activities 41-50): memadukan dua sumber berlawanan atau saling melengkapi melalui matriks verba Agreement vs Refutation, tangga Relationship Sentence, dan metode T-Chart.',
    readTimeMin: 10,
    difficulty: 'Advanced',
    objectives: [
      'Membedakan verba sintesis pendukung (corroborate, substantiate, reinforce) dari verba penyanggah (cast doubt on, refute, undermine).',
      'Menyusun kalimat jembatan sintesis (Relationship Sentence: Basic -> Better -> Best) di awal tulisan terpadu.',
      'Memetakan pasangan argumen lintas sumber dengan metode T-Chart agar setiap paragraf membandingkan ide secara langsung.',
    ],
    sections: [
      {
        id: 'sec-rw06-1',
        title: '1. Matriks Verba Sintesis: Agreement/Extension vs Disagreement/Refutation',
        badge: 'Synthesis Lexicon',
        content: ` **Sintesis (*Synthesis*)** berbeda total dari merangkum dua teks secara terpisah. Sintesis menuntutmu **mempertemukan klaim Sumber A dengan bukti Sumber B** di dalam paragraf yang sama. Langkah pertama adalah memilih verba relasi yang presisi (Barron's Activities 41-43):

| **AGREEMENT & EXTENSION VERBS** (Sumber B Memperkuat / Memperluas Sumber A) | **DISAGREEMENT & REFUTATION VERBS** (Sumber B Membantah / Melemahkan Sumber A) |
|---|---|
| **corroborate / substantiate** (*memperkuat dengan bukti baru*) | **cast doubt on / call into question** (*meragukan validitas*) |
| **validate / confirm** (*mengesahkan kebenaran hipotesis*) | **challenge / contest** (*menantang klaim secara langsung*) |
| **reinforce / bolster** (*memperkokoh argumen*) | **refute / rebut** (*mematahkan argumen dengan bukti lawan*) |
| **echo / parallel** (*menyuarakan kesimpulan senada*) | **contradict / counter** (*menyatakan hal yang bertolak belakang*) |
| **exemplify / illustrate** (*memberi studi kasus nyata atas teori*) | **undermine / discredit** (*meruntuhkan dasar kepercayaan klaim*) |`,
        ruleBox: {
          formula: 'Synthesis Paragraph  =  [Source A Claim]  +  [Contrast/Support Connector]  +  [Source B Counter-Evidence & Mechanism]',
          explanation:
            'Jangan pernah menulis Paragraf 2 khusus isi Bacaan saja lalu Paragraf 3 khusus isi Kuliah saja (Block Trap). Setiap paragraf wajib mempertemukan Poin 1 Bacaan langsung dengan Poin 1 Kuliah!',
          pitfall:
            'Gunakan "refute" dan "rebut" hanya jika pembicara menyajikan bukti konkret pematah argumen; jika pembicara hanya menunjukkan keraguan, gunakan "casts doubt on" atau "questions".',
        },
      },
      {
        id: 'sec-rw06-2',
        title: '2. Tangga Relationship Sentence (Basic -> Better -> Best) & Metode T-Chart',
        badge: 'T-Chart Blueprint',
        content: `Kalimat paling menentukan dalam tulisan sintesis maupun **TOEFL Academic Discussion** (ketika menanggapi dua mahasiswa berbeda) adalah **Relationship Sentence** yang mengikat kedua sudut pandang.

### Tangga Kualitas Relationship Sentence (Barron's Activity 45):
| Level | Contoh Kalimat Jembatan Sintesis | Analisis Kualitas |
|---|---|---|
| **Basic** | *"The lecturer disagrees with the reading passage about wave-energy converters."* | Terlalu generik dan terdengar seperti template hafalan tingkat dasar. |
| **Better** | *"The lecturer challenges the author's claim that offshore wave converters are commercially ready."* | Menyebutkan klaim spesifik yang ditantang, tetapi belum merangkum sudut pandang utamanya. |
| **Best (C1)** | *"While the reading touts offshore wave converters as a reliable coastal power solution, the lecturer contends that severe storm damage and grid-transmission costs render current prototypes economically unviable."* | Menangkap tesis Bacaan sekaligus inti bantahan Kuliah dalam satu kalimat kompleks yang tajam! |

### Matriks Kertas Buram T-Chart (Pasangkan Poin 1-ke-1!):
| **READING PASSAGE (3 Klaim Utama)** | **LECTURE / COUNTER-SOURCE (3 Bantahan Spesifik)** |
|---|---|
| **Poin 1:** Gelombang laut jauh lebih padat energi & mudah diprediksi daripada angin. | **Bantahan 1:** Badai musim dingin kerap menghancurkan engsel turbin -> biaya perbaikan melampaui listrik yang dihasilkan. |
| **Poin 2:** Pelampung bawah permukaan tidak mengganggu pemandangan pesisir. | **Bantahan 2:** Kabel tegangan tinggi bawah laut mengganggu navigasi sonar mamalia laut & kapal nelayan. |
| **Poin 3:** Uji coba di Skotlandia sukses menyuplai listrik ke jaringan lokal. | **Bantahan 3:** Lokasi uji coba dekat gardu pantai; di lokasi terpencil, biaya membangun kabel baru terlalu mahal. |`,
        examples: [
          {
            sentence: 'Whereas the author cites the Scottish pilot project as proof of commercial readiness, the professor points out that most wave-rich coastlines lack nearby grid substations, making transmission prohibitively expensive.',
            translation: 'Sementara penulis mengutip proyek percontohan Skotlandia sebagai bukti kesiapan komersial, sang profesor menunjukkan bahwa sebagian besar garis pantai kaya gelombang tidak memiliki gardu induk terdekat, sehingga transmisi menjadi sangat mahal.',
            explanation: 'Satu kalimat sintesis utuh yang menggabungkan Poin 3 Bacaan dan Bantahan 3 Kuliah secara mulus.',
            isCorrect: true,
          },
        ],
      },
      {
        id: 'sec-rw06-3',
        title: '3. Sintesis Multi-Perspektif di TOEFL 2026 Academic Discussion & Esai Diskursif',
        badge: 'Discussion Synthesis',
        content: `Keterampilan T-Chart dan verba sintesis bekerja langsung pada tugas **TOEFL iBT 2026 *Write for an Academic Discussion*** (10 menit, 100-120+ kata) serta esai **IELTS Discuss Both Views**:

### Rumus 4-Langkah Sintesis Diskusi Kampus (10 Menit):
1. **Acknowledge & Synthesize Peer View (1-2 kalimat):** Akui validitas poin salah satu mahasiswa dengan parafrase (*"While Nadia raises a compelling point regarding..., her argument overlooks..."* atau *"Building on Reza's observation about..., I would contend that..."*).
2. **Advance Your Distinct Angle (1 kalimat):** Ajukan **alasan baru yang belum disebut** kedua mahasiswa di layar.
3. **Substantiate with Mechanism & Example (2-3 kalimat):** Jelaskan rantai sebab-akibat konkretnya.
4. **Cohesive Policy Takeaway (1 kalimat):** Simpulkan posisi akhir tanpa mengulang kata secara mentah.`,
        callout: {
          type: 'exam-tip',
          title: 'Test Tip: Jangan Sekadar Merangkum Pendapat Mahasiswa Lain!',
          text: 'Di TOEFL 2026 Academic Discussion, menghabiskan 60 kata hanya untuk menceritakan ulang apa yang sudah ditulis Mahasiswa A dan B akan memotong skor Topic Development. Cukup rujuk poin mereka dalam 1 klausa konsesi singkat, lalu curahkan 80% ruang tulisanmu untuk kontribusi argumen barumu sendiri!',
        },
      },
    ],
    keyTakeaways: [
      'Gunakan verba sintesis presisi: corroborate/substantiate/reinforce untuk dukungan, dan cast doubt on/refute/undermine untuk bantahan.',
      'Susun T-Chart sejajar (Poin 1 Sumber A <-> Poin 1 Sumber B) agar setiap paragraf melakukan sintesis langsung, bukan dua ringkasan terpisah.',
      'Pada diskusi akademik tertulis, rujuk argumen lawan bicara dalam satu klausa konsesi lalu tambahkan sudut pandang orisinal yang terukur.',
    ],
    prevLessonId: 'rw-05',
  },
];

export const readingWritingExercises: Record<string, Exercise[]> = {
  'rw-01': [
    {
      id: 'ex-rw01-1',
      lessonId: 'rw-01',
      type: 'multiple-choice',
      title: 'Mengidentifikasi Pola Retorika dari Kata Sinyal',
      instruction: 'Tentukan pola organisasi paragraf yang diprediksi oleh kalimat topik berikut.',
      question:
        'Kalimat pertama paragraf: "Although tidal barrages and underwater stream turbines both harness lunar gravitational currents, the two technologies diverge sharply in ecological footprint and capital cost."\n\nPola retorika apakah yang pasti mendominasi sisa paragraf tersebut?',
      options: [
        {
          id: 'a',
          text: 'Chronological Sequence (urutan sejarah dari dekade ke dekade)',
          explanation: 'Tidak ada penanda urutan waktu kronologis (initially, subsequently, by 1990) pada kalimat topik.',
        },
        {
          id: 'b',
          text: 'Definition & Taxonomy (pembagian ke dalam empat sub-spesies)',
          explanation: 'Kalimat topik tidak sedang mendefinisikan taksonomi baru, melainkan menyandingkan dua teknologi spesifik.',
        },
        {
          id: 'c',
          text: 'Compare & Contrast (persamaan fungsi diikuti pembedaan dampak ekologis dan biaya)',
          explanation: 'Benar! Kata sinyal "Although... both..." (persamaan) yang diikuti "diverge sharply in..." (perbedaan) secara eksplisit memetakan struktur Compare & Contrast.',
        },
        {
          id: 'd',
          text: 'Chronicle Biography (riwayat hidup penemu turbin bawah laut)',
          explanation: 'Fokus kalimat sepenuhnya berada pada karakteristik teknis, ekologi, dan biaya modal kedua sistem.',
        },
      ],
      correctAnswerId: 'c',
      grammarTip: 'Kata sinyal seperti "whereas, conversely, diverge in, unlike, both... yet..." adalah penanda langsung pola Compare & Contrast.',
      points: 10,
    },
    {
      id: 'ex-rw01-2',
      lessonId: 'rw-01',
      type: 'multiple-choice',
      title: 'Penalaran Inference Satu Langkah vs Over-Inference',
      instruction: 'Pilih satu-satunya kesimpulan tersirat yang dijamin 100% oleh bukti dalam kutipan.',
      question:
        'Kutipan: "Prior to the introduction of automated buoy networks in 2004, oceanographers relied almost exclusively on commercial shipping lanes for subsurface temperature readings, leaving vast stretches of the Southern Ocean unmonitored."\n\nManakah yang dapat disimpulkan secara sah (valid inference) dari kutipan tersebut?',
      options: [
        {
          id: 'a',
          text: 'Sebelum tahun 2004, rute pelayaran niaga jarang melintasi sebagian besar wilayah Samudra Selatan.',
          explanation: 'Benar! Karena data sebelum 2004 bergantung hampir sepenuhnya pada jalur kapal niaga DAN akibatnya wilayah luas Samudra Selatan tidak terpantau, dapat disimpulkan bahwa jalur pelayaran niaga tidak mencakup wilayah luas tersebut.',
        },
        {
          id: 'b',
          text: 'Pelampung otomatis yang diluncurkan pada 2004 tidak pernah mengalami kegagalan sensor sama sekali.',
          explanation: 'Over-inference + kata mutlak ("tidak pernah"): kutipan sama sekali tidak membahas tingkat kerusakan sensor pelampung.',
        },
        {
          id: 'c',
          text: 'Kapal dagang menolak bekerja sama dengan peneliti oseanografi setelah tahun 2004.',
          explanation: 'Spekulasi tanpa dasar: beralih ke pelampung otomatis tidak berarti kapal dagang menolak bekerja sama.',
        },
        {
          id: 'd',
          text: 'Suhu bawah permukaan Samudra Selatan lebih hangat dibandingkan samudra lainnya.',
          explanation: 'Not Given / tidak disebut: teks membahas cakupan pemantauan data, bukan perbandingan tinggi-rendahnya suhu.',
        },
      ],
      correctAnswerId: 'a',
      grammarTip: 'Valid inference = deduksi logis langsung dari gabungan dua fakta tertulis tanpa menambah asumsi eksternal.',
      points: 10,
    },
    {
      id: 'ex-rw01-3',
      lessonId: 'rw-01',
      type: 'matching',
      title: 'Matriks Pola Retorika & Kata Sinyal',
      instruction: 'Pasangkan pola organisasi akademik di kiri dengan gugus kata sinyalnya di kanan.',
      pairs: [
        { id: 'rh1', left: 'Cause & Effect', right: 'stems from, triggers, consequently, gives rise to' },
        { id: 'rh2', left: 'Classification', right: 'falls into three categories, comprises, can be grouped into' },
        { id: 'rh3', left: 'Problem & Solution', right: 'poses a bottleneck, to mitigate this risk, viable remedy' },
        { id: 'rh4', left: 'Sequence / Process', right: 'initially, prior to, subsequently, culminates in' },
      ],
      explanation: 'Menghafal gugus kata sinyal mempercepat pemetaan paragraf pada IELTS Matching Information dan TOEFL Organization.',
      points: 15,
    },
  ],

  'rw-02': [
    {
      id: 'ex-rw02-1',
      lessonId: 'rw-02',
      type: 'multiple-choice',
      title: 'Two-Column Note-Taking: Memilah Major Point & Isyarat Penekanan',
      instruction: 'Tentukan informasi mana yang wajib masuk ke kolom kiri (Major Point) berdasarkan transkrip kuliah.',
      question:
        'Kutipan Kuliah: "Now, people often mention aesthetic beauty when talking about urban street trees - sure, cherry blossoms in Kyoto look lovely in April. Anyway, getting back to municipal engineering, the critical function you need to grasp is how canopy interception delays peak rainwater runoff during flash storms."\n\nApa yang seharusnya dicatat di kolom Major Point?',
      options: [
        {
          id: 'a',
          text: 'Bunga sakura di Kyoto mekar dengan sangat indah setiap bulan April.',
          explanation: 'Ini hanyalah ilustrasi sampingan sebelum dosen kembali ke topik inti dengan "Anyway, getting back to...".',
        },
        {
          id: 'b',
          text: 'Keindahan estetika adalah fungsi terpenting pohon jalanan bagi insinyur kota.',
          explanation: 'Bertentangan dengan sinyal dosen yang justru mengesampingkan estetika untuk menyoroti fungsi rekayasa.',
        },
        {
          id: 'c',
          text: 'Semua kota di Jepang mengalami banjir bandang setiap musim semi.',
          explanation: 'Distorsi fakta yang sama sekali tidak diucapkan dosen.',
        },
        {
          id: 'd',
          text: 'Canopy interception -> menunda puncak limpasan air hujan (peak runoff) saat badai.',
          explanation: 'Tepat sekali! Frasa verbal emphasis "the critical function you need to grasp is..." langsung menandai Major Point yang wajib masuk kolom kiri.',
        },
      ],
      correctAnswerId: 'd',
      grammarTip: 'Dengarkan penanda balik topik ("Anyway, getting back to...") dan penekanan eksplisit ("the critical function is...") saat mencatat kuliah.',
      points: 10,
    },
    {
      id: 'ex-rw02-2',
      lessonId: 'rw-02',
      type: 'multiple-choice',
      title: 'Evaluasi Kualitas Thesis Statement Esai Argumentatif',
      instruction: 'Pilih thesis statement yang paling memenuhi syarat specific, contestable, dan previewing.',
      question:
        'Topik Esai: "Apakah pemerintah sebaiknya memprioritaskan kereta cepat antarkota atau transportasi komuter dalam kota?"\nManakah Thesis Statement yang paling kokoh untuk menutup paragraf Introduction?',
      options: [
        {
          id: 'a',
          text: 'Trains and buses have existed for over a century in many developing countries.',
          explanation: 'Pernyataan fakta sejarah umum yang tidak bisa diperdebatkan (not contestable) dan tidak menjawab pertanyaan prioritas.',
        },
        {
          id: 'b',
          text: 'Although intercity high-speed rail boosts regional prestige, governments with finite budgets should prioritize intra-city commuter networks because they cut daily emissions more rapidly and benefit a far broader share of working households.',
          explanation: 'Benar! Memuat konsesi terukur, posisi prioritas yang tegas, serta memetakan 2 alasan utama (reduksi emisi harian & pemerataan manfaat pekerja) untuk paragraf Body 1 dan Body 2.',
        },
        {
          id: 'c',
          text: 'In this essay I am going to talk about both types of transport and give my opinion at the end.',
          explanation: 'Kalimat meta-pengumuman kosong tanpa klaim substantif; menahan skor Task Response di Band 6.0.',
        },
        {
          id: 'd',
          text: 'Public transportation is very good for everybody in big cities.',
          explanation: 'Terlalu kabur dan menyederhanakan perbandingan anggaran yang diminta soal.',
        },
      ],
      correctAnswerId: 'b',
      grammarTip: 'Thesis Band 7.5+: [Although + Konsesi Lawan], [Posisi Tegas] + because + [Pilar Body 1] and [Pilar Body 2].',
      points: 10,
    },
    {
      id: 'ex-rw02-3',
      lessonId: 'rw-02',
      type: 'matching',
      title: 'Simbol Catatan Cepat & Komponen PEEL',
      instruction: 'Pasangkan simbol catatan atau elemen paragraf dengan fungsinya yang tepat.',
      pairs: [
        { id: 'nt1', left: 'Simbol "!=" dan "w/o"', right: 'Tidak sama dengan (berbeda dari) dan tanpa (without)' },
        { id: 'nt2', left: 'Simbol "->" dan "^"', right: 'Menyebabkan/mengakibatkan dan mengalami kenaikan' },
        { id: 'nt3', left: 'Point (Topic Sentence)', right: 'Kalimat pembuka paragraf Body yang menyatakan satu klaim inti' },
        { id: 'nt4', left: 'Evidence + Link', right: 'Bukti konkret/data diikuti kalimat pengikat kembali ke Thesis' },
      ],
      explanation: 'Menggabungkan singkatan simbolik dengan kerangka PEEL memangkas waktu perencanaan esai dan pencatatan kuliah secara drastis.',
      points: 15,
    },
  ],

  'rw-03': [
    {
      id: 'ex-rw03-1',
      lessonId: 'rw-03',
      type: 'multiple-choice',
      title: 'Evaluasi Tangga Paraphrase (Unacceptable vs Excellent)',
      instruction: 'Pilih kalimat yang merupakan paraphrase tingkat Excellent tanpa menggeser makna asli.',
      question:
        'Kalimat Asli: "Because antibiotic-resistant bacteria are spreading rapidly across intensive livestock farms, veterinary regulators have restricted routine prophylactic dosing."\n\nManakah paraphrase tingkat Excellent untuk kalimat di atas?',
      options: [
        {
          id: 'a',
          text: 'The rapid proliferation of drug-resistant pathogens in high-density animal agriculture has prompted authorities to curb preventive antibiotic use.',
          explanation: 'Benar! Mengubah klausa sebab "Because... are spreading" menjadi subjek Nominalisation ("The rapid proliferation of..."), mengubah struktur predikat ("has prompted... to curb"), dan mempertahankan 100% makna "prophylactic" (= preventive).',
        },
        {
          id: 'b',
          text: 'Since antibiotic-resistant microbes are spreading quickly across intensive animal farms, veterinary officials have limited regular prophylactic dosing.',
          explanation: 'Patchwriting (Unacceptable/Weak): menyalin kerangka klausa kata demi kata dan hanya menukar sinonim permukaan.',
        },
        {
          id: 'c',
          text: 'Veterinary restrictions on antibiotics accidentally caused drug-resistant bacteria to spread across livestock farms.',
          explanation: 'Altered Meaning (Cacat Fatal): membalik hubungan sebab dan akibat 180 derajat!',
        },
        {
          id: 'd',
          text: 'Regulators have banned all medicines on every farm worldwide to protect human hospitals.',
          explanation: 'Distorsi cakupan ekstrem: mengubah "restricted routine prophylactic dosing" menjadi larangan total semua obat di seluruh dunia.',
        },
      ],
      correctAnswerId: 'a',
      grammarTip: 'Uji 2 syarat Excellent Paraphrase: (1) Rangka sintaksis berubah (mis. klausa -> nominalisation), dan (2) arah sebab-akibat serta pembatas makna tetap utuh.',
      points: 10,
    },
    {
      id: 'ex-rw03-2',
      lessonId: 'rw-03',
      type: 'multiple-choice',
      title: 'Transformasi Sintaksis Negasi Ganda & Perbandingan (Barron\'s)',
      instruction: 'Pilih kalimat afirmatif yang maknanya 100% ekuivalen dengan kalimat sumber.',
      question:
        'Kalimat Sumber: "It is scarcely surprising that desalination plants consume no less energy than deep-aquifer pumping."\n\nTransformasi manakah yang mempertahankan makna logis kalimat tersebut secara akurat?',
      options: [
        {
          id: 'a',
          text: 'Surprisingly, desalination plants require far less electricity than pumping water from deep aquifers.',
          explanation: 'Salah pada kedua klausa: "scarcely surprising" berarti TIDAK mengejutkan (wajar), dan "no less... than" berarti setidaknya sama besarnya.',
        },
        {
          id: 'b',
          text: 'Desalination facilities require almost no electricity compared with deep-aquifer extraction.',
          explanation: 'Salah menafsirkan "no less energy than" menjadi "almost no electricity".',
        },
        {
          id: 'c',
          text: 'Scientists were shocked to discover that deep aquifers contain salty water.',
          explanation: 'Sama sekali melenceng dari perbandingan konsumsi energi pada kalimat sumber.',
        },
        {
          id: 'd',
          text: 'Predictably, desalinating seawater demands at least as much energy as extracting groundwater from deep aquifers.',
          explanation: 'Tepat sekali! "Scarcely surprising" = "Predictably / As expected", dan "no less energy than" = "at least as much energy as".',
        },
      ],
      correctAnswerId: 'd',
      grammarTip: 'Dekode cepat negasi ganda: "scarcely surprising / not uncommon" = wajar/sering; "no less X than Y" = X minimal setara dengan Y.',
      points: 10,
    },
    {
      id: 'ex-rw03-3',
      lessonId: 'rw-03',
      type: 'fill-blank',
      title: 'Kohesi Rujukan C1 (Demonstrative + Summary Noun)',
      instruction: 'Lengkapi penunjuk jamak yang merangkum dua masalah di kalimat sebelumnya tanpa over-linking.',
      sentence: 'Smallholder farmers face unpredictable monsoon onset and rising fertilizer costs. [___] twin pressures threaten seasonal harvest stability.',
      targets: [
        {
          index: 0,
          correctAnswers: ['These', 'Such'],
          hint: 'Kata penunjuk jamak (dimulai huruf T atau S) untuk merujuk kembali ke dua tekanan yang baru disebutkan',
        },
      ],
      wordBank: ['These', 'This', 'Moreover', 'However'],
      explanation: 'Pola "These / Such + summary noun (twin pressures)" mengikat kalimat secara jauh lebih organik daripada konektor mekanis "Moreover".',
      points: 10,
    },
  ],

  'rw-04': [
    {
      id: 'ex-rw04-1',
      lessonId: 'rw-04',
      type: 'multiple-choice',
      title: 'Matriks Sikap Reporting Verbs (Doubtful vs Neutral vs Certain)',
      instruction: 'Pilih verba pelapor yang mencerminkan sikap SKEPTIS / BELUM TERBUKTI.',
      question:
        'Penulis ingin menunjukkan bahwa klaim perusahaan suplemen tersebut baru bersifat pengakuan sepihak dan belum didukung uji klinis independen. Kalimat manakah yang memilih reporting verb paling presisi?',
      options: [
        {
          id: 'a',
          text: 'The manufacturer demonstrates that the herbal extract reverses memory loss within two weeks.',
          explanation: '"Demonstrates" termasuk kolom Certain/Evidentiary: menyiratkan klaim tersebut sudah terbukti benar secara ilmiah!',
        },
        {
          id: 'b',
          text: 'The manufacturer confirms that the herbal extract reverses memory loss within two weeks.',
          explanation: '"Confirms" menyiratkan penulis mengakui kebenaran bukti klaim tersebut.',
        },
        {
          id: 'c',
          text: 'The manufacturer alleges that the herbal extract reverses memory loss within two weeks, though peer-reviewed trials remain absent.',
          explanation: 'Benar! "Alleges" (atau "claims / purports") berada di kolom Doubtful/Skeptical, menandakan klaim tanpa pembuktian terverifikasi.',
        },
        {
          id: 'd',
          text: 'The manufacturer establishes that the herbal extract reverses memory loss within two weeks.',
          explanation: '"Establishes" berarti membuktikan secara kokoh dan tak terbantahkan.',
        },
      ],
      correctAnswerId: 'c',
      grammarTip: 'Jangan salah pilih kolom: gunakan allege/claim/purport untuk klaim meragukan, dan demonstrate/confirm/establish untuk temuan terbukti.',
      points: 10,
    },
    {
      id: 'ex-rw04-2',
      lessonId: 'rw-04',
      type: 'multiple-choice',
      title: 'Mandatory Overview & Academic Hedging pada Data Grafik',
      instruction: 'Pilih kalimat Overview yang mematuhi aturan IELTS Writing Task 1 Band 7.5+.',
      question:
        'Sebuah grafik garis menampilkan pangsa pembangkitan listrik dari batu bara, gas alam, dan tenaga surya antara tahun 2005 hingga proyeksi tahun 2035. Kalimat Overview manakah yang paling tepat?',
      options: [
        {
          id: 'a',
          text: 'In 2005 coal stood at 54.2%, then 51.8% in 2010, 46.1% in 2015, and 39.4% in 2020 because governments hated pollution.',
          explanation: 'Dua kesalahan fatal Task 1: menumpuk daftar angka mikro di Overview dan berspekulasi tentang alasan politik yang tidak ada di grafik.',
        },
        {
          id: 'b',
          text: 'Overall, coal generation declined steadily over the past two decades and is projected to be overtaken by solar power as the primary electricity source before 2035.',
          explanation: 'Sempurna! Menangkap tren makro utama + titik persilangan kunci tanpa angka mikro, serta memakai hedging pasif masa depan ("is projected to be overtaken") untuk data 2035.',
        },
        {
          id: 'c',
          text: 'In my personal opinion, solar energy will definitely save the planet and reach 100% soon.',
          explanation: 'Memasukkan opini pribadi ("In my personal opinion") dan prediksi tak berdasar ke dalam laporan data objektif.',
        },
        {
          id: 'd',
          text: 'The line graph has a horizontal x-axis showing years and a vertical y-axis showing percentages.',
          explanation: 'Mendeskripsikan sumbu fisik grafik secara mekanis tanpa menyampaikan satu pun informasi tren.',
        },
      ],
      correctAnswerId: 'b',
      grammarTip: 'Overview Checklist: (1) Diawali penanda seperti "Overall,", (2) Merangkum tren/kontras terbesar tanpa angka detail, (3) Memakai struktur proyeksi untuk tahun masa depan.',
      points: 10,
    },
    {
      id: 'ex-rw04-3',
      lessonId: 'rw-04',
      type: 'matching',
      title: 'Klasifikasi Polaritas Reporting Verbs & Hedging',
      instruction: 'Pasangkan setiap ekspresi dengan kategori fungsi akademiknya.',
      pairs: [
        { id: 'rv1', left: 'allege / purport / speculate', right: 'Doubtful Stance: menyiratkan keraguan atau kurangnya bukti' },
        { id: 'rv2', left: 'observe / state / report', right: 'Neutral Stance: melaporkan posisi sumber secara objektif' },
        { id: 'rv3', left: 'demonstrate / verify / confirm', right: 'Certain Stance: menegaskan klaim yang didukung bukti kuat' },
        { id: 'rv4', left: 'tend to / largely attributable to', right: 'Academic Hedging: membatasi klaim agar tidak absolut' },
      ],
      explanation: 'Ketepatan memilih reporting verb dan hedging menjaga presisi nada ilmiah di Reading maupun Writing.',
      points: 15,
    },
  ],

  'rw-05': [
    {
      id: 'ex-rw05-1',
      lessonId: 'rw-05',
      type: 'multiple-choice',
      title: 'Objective Proportional Summarizing (Major vs Minor Point)',
      instruction: 'Pilih kalimat yang merupakan MAJOR POINT sah untuk soal Prose Summary.',
      question:
        'Ringkasan Paragraf Bacaan: Paragraf tersebut menjelaskan bagaimana hutan bakau (mangroves) melindungi ekonomi pesisir melalui tiga mekanisme: meredam energi gelombang badai hingga 70%, menjadi tempat pemijahan ikan komersial, dan menyimpan karbon empat kali lebih padat daripada hutan hujan daratan; sebagai contoh singkat, penulis menyebut Desa Pasarbanggi di Jawa Tengah yang menanam 40.000 bibit pada tahun 2018.\n\nKalimat manakah yang layak dipilih sebagai poin ringkasan utama (Major Point)?',
      options: [
        {
          id: 'a',
          text: 'Penduduk Desa Pasarbanggi menanam tepat 40.000 bibit bakau pada tahun 2018.',
          explanation: 'Jebakan Minor Detail! Fakta ini benar ada di teks, tetapi hanya merupakan 1 contoh lokal spesifik, bukan gagasan payung.',
        },
        {
          id: 'b',
          text: 'Hutan hujan daratan tidak lagi memiliki manfaat ekologis dibandingkan hutan bakau.',
          explanation: 'Distorsi fakta: teks hanya membandingkan kepadatan simpanan karbon, bukan meniadakan manfaat hutan hujan.',
        },
        {
          id: 'c',
          text: 'Sungguh mengagumkan melihat betapa murahnya biaya menanam bakau dibandingkan membangun tanggul beton.',
          explanation: 'Melanggar objektivitas ringkasan ("Sungguh mengagumkan") dan menambah perbandingan tanggul beton yang tidak disebut.',
        },
        {
          id: 'd',
          text: 'Ekosistem bakau menopang ketahanan pesisir secara simultan melalui peredaman gelombang, penyediaan habitat perikanan, dan penyerapan karbon berdensitas tinggi.',
          explanation: 'Benar! Merangkum ketiga mekanisme utama secara proporsional, objektif, dan bebas dari detail anekdot kecil.',
        },
      ],
      correctAnswerId: 'd',
      grammarTip: 'Pada soal Prose Summary TOEFL, tolak kalimat yang hanya mengutip 1 contoh nama tempat/angka mikro walaupun faktanya benar.',
      points: 10,
    },
    {
      id: 'ex-rw05-2',
      lessonId: 'rw-05',
      type: 'multiple-choice',
      title: 'Sentence Combining Toolkit & Anti-Dangling Modifier',
      instruction: 'Pilih penggabungan kalimat yang paling padat dan bebas dari kesalahan dangling modifier.',
      question:
        'Gabungkan tiga informasi berikut menjadi satu kalimat akademik C1 yang akurat:\n(1) Panel surya terapung dipasang di atas waduk pembangkit listrik.\n(2) Pemasangan ini mengurangi penguapan air waduk.\n(3) Pada saat yang sama, air dingin di bawahnya menjaga efisiensi suhu panel.',
      options: [
        {
          id: 'a',
          text: 'Installed atop hydroelectric reservoirs, floating solar arrays curb water evaporation while benefiting from natural evaporative cooling beneath the panels.',
          explanation: 'Benar! Past participial phrase pembuka ("Installed atop...") langsung menerangkan subjek yang tepat tepat setelah koma ("floating solar arrays"), memadukan ketiga ide secara mulus.',
        },
        {
          id: 'b',
          text: 'Installed atop hydroelectric reservoirs, water evaporation decreases and engineers get higher panel efficiency.',
          explanation: 'Dangling Modifier! Seolah-olah "water evaporation" yang dipasang di atas waduk.',
        },
        {
          id: 'c',
          text: 'Floating solar arrays are installed on reservoirs, they reduce evaporation, they also stay cool.',
          explanation: 'Comma Splice beruntun: menyambung tiga klausa mandiri hanya dengan tanda koma tanpa konjungsi.',
        },
        {
          id: 'd',
          text: 'Because of floating solar arrays reduce evaporation, so reservoir efficiency is higher.',
          explanation: 'Dua kesalahan struktural: "Because of" diikuti klausa penuh (seharusnya noun phrase atau "Because"), lalu digandakan dengan "so".',
        },
      ],
      correctAnswerId: 'a',
      grammarTip: 'Aturan Emas Participial Pembuka: Kata benda tepat setelah tanda koma WAJIB merupakan pelaku/sasaran dari participial tersebut.',
      points: 10,
    },
    {
      id: 'ex-rw05-3',
      lessonId: 'rw-05',
      type: 'fill-blank',
      title: 'Penggabung Akibat Ringkas (Thereby + V-ing)',
      instruction: 'Lengkapi adverbia penghubung akibat sebelum bentuk V-ing ("reducing").',
      sentence: 'Congestion pricing shifts non-essential car trips to off-peak hours, [___] reducing average bus travel times across the corridor.',
      targets: [
        {
          index: 0,
          correctAnswers: ['thereby', 'thus'],
          hint: 'Adverbia formal 7 huruf yang berarti "dengan demikian / sehingga" diikuti langsung oleh V-ing',
        },
      ],
      wordBank: ['thereby', 'however', 'despite', 'whereas'],
      explanation: 'Pola ", thereby + V-ing" adalah salah satu perangkat Sentence Combining paling efisien untuk menyatakan dampak langsung tanpa membuat kalimat baru.',
      points: 10,
    },
  ],

  'rw-06': [
    {
      id: 'ex-rw06-1',
      lessonId: 'rw-06',
      type: 'multiple-choice',
      title: 'Menyusun Relationship Sentence Sintesis (Basic -> Best)',
      instruction: 'Pilih kalimat pembuka sintesis yang paling akurat memadukan klaim Bacaan dan bantahan Kuliah.',
      question:
        'Konteks Sintesis:\n- Bacaan berargumen bahwa penerapan minggu kerja 4 hari akan menurunkan total output industri manufaktur.\n- Dosen menyajikan data uji coba 60 pabrik yang menunjukkan bahwa penurunan absensi pekerja dan otomatisasi jadwal giliran justru membuat output tetap stabil.\n\nRelationship Sentence manakah yang merepresentasikan level "Best (C1)"?',
      options: [
        {
          id: 'a',
          text: 'Both the author and the lecturer talk about the four-day workweek in manufacturing factories.',
          explanation: 'Terlalu kabur dan menyembunyikan kontradiksi tajam antara kedua sumber.',
        },
        {
          id: 'b',
          text: 'Whereas the reading predicts that a four-day workweek will depress manufacturing output, the lecturer refutes this forecast by demonstrating how lower absenteeism and staggered shift scheduling preserve productivity.',
          explanation: 'Tepat sekali! Mengontraskan prediksi spesifik Bacaan dengan bukti pematah spesifik dari Kuliah menggunakan verba sintesis akurat ("refutes... by demonstrating") dalam satu kalimat kohesif.',
        },
        {
          id: 'c',
          text: 'The lecturer corroborates the reading passage\'s claim that manufacturing output will collapse under a four-day schedule.',
          explanation: 'Salah memilih verba sintesis: "corroborates" berarti memperkuat/setuju, padahal dosen justru membantah prediksi bacaan!',
        },
        {
          id: 'd',
          text: 'I personally prefer working four days a week because factory workers deserve longer weekends.',
          explanation: 'Melanggar objektivitas sintesis dengan memasukkan opini pribadi ("I personally prefer").',
        },
      ],
      correctAnswerId: 'b',
      grammarTip: 'Relationship Sentence terbaik selalu memuat: [Whereas/While + Tesis Sumber A], [Sumber B + Verba Sintesis Presisi + Inti Bukti Lawan].',
      points: 10,
    },
    {
      id: 'ex-rw06-2',
      lessonId: 'rw-06',
      type: 'multiple-choice',
      title: 'Strategi T-Chart vs Jebakan Ringkasan Terpisah & Diskusi Kampus',
      instruction: 'Pilih pendekatan struktur penulisan yang menghasilkan skor sintesis tertinggi.',
      question:
        'Dalam tugas TOEFL iBT 2026 Academic Discussion (10 menit), Profesor meminta pendapat tentang pajak kemasan plastik, lalu Mahasiswa A mendukung pajak tinggi sementara Mahasiswa B mengusulkan subsidi kemasan isi ulang. Bagaimana strategi menyusun respons 110 kata yang paling efektif?',
      options: [
        {
          id: 'a',
          text: 'Gunakan 80 kata pertama untuk merangkum kembali seluruh argumen Mahasiswa A dan Mahasiswa B secara mendetail, lalu tulis "I agree with B" di kalimat terakhir.',
          explanation: 'Jebakan ringkasan pasif: menghabiskan ruang untuk mengulang teks soal membuat kontribusi orisinalmu nyaris nol.',
        },
        {
          id: 'b',
          text: 'Abaikan sama sekali konteks diskusi kelas dan salin template esai 5 paragraf sepanjang 300 kata yang tidak spesifik menjawab topik kemasan.',
          explanation: 'Format Academic Discussion menuntut 1 paragraf diskusi tajam yang kohesif dengan konteks kelas, bukan template generik yang dipaksakan.',
        },
        {
          id: 'c',
          text: 'Rujuk singkat poin salah satu mahasiswa melalui klausa konsesi/pengembangan (1 kalimat), lalu fokuskan sisa paragraf untuk mengajukan sudut pandang atau mekanisme baru beserta contoh konkret.',
          explanation: 'Benar! Mengintegrasikan diskusi secara singkat ("While A highlights consumer deterrence, B\'s refill subsidy is more viable, especially if paired with standardized bottle designs...") lalu mengembangkan argumen baru secara mendalam adalah kunci skor Band 5.5-6.0.',
        },
        {
          id: 'd',
          text: 'Serang kemampuan menulis Mahasiswa A tanpa memberikan alasan kebijakan apa pun.',
          explanation: 'Tidak akademis dan gagal memenuhi kriteria pengembangan topik.',
        },
      ],
      correctAnswerId: 'c',
      grammarTip: 'Proporsi emas Academic Discussion (10 menit): 15-20% jembatan sintesis ke rekan diskusi + 80-85% argumen dan bukti barumu sendiri.',
      points: 10,
    },
    {
      id: 'ex-rw06-3',
      lessonId: 'rw-06',
      type: 'matching',
      title: 'Dekode Verba Sintesis Agreement vs Refutation',
      instruction: 'Pasangkan setiap kelompok verba sintesis dengan hubungan antar-sumber yang tepat.',
      pairs: [
        { id: 'sy1', left: 'corroborate / substantiate', right: 'Memperkuat kebenaran klaim sumber pertama dengan bukti empiris baru' },
        { id: 'sy2', left: 'cast doubt on / call into question', right: 'Menunjukkan kelemahan yang membuat klaim sumber pertama meragukan' },
        { id: 'sy3', left: 'refute / rebut', right: 'Mematahkan klaim lawan secara langsung melalui bukti tandingan' },
        { id: 'sy4', left: 'exemplify / illustrate', right: 'Memberikan studi kasus konkret yang menerapkan konsep dari bacaan' },
      ],
      explanation: 'Memilih verba sintesis yang presisi mengikat hubungan logis antara bacaan dan rekaman kuliah tanpa pengulangan kata.',
      points: 15,
    },
  ],
};
