import { Lesson } from '@/types/course';
import { Exercise } from '@/types/exercise';

/**
 * Legacy and alternate slug aliases for TOEFL iBT 2026 Adaptive lessons so deep links,
 * Mastery Units, and saved study missions always resolve cleanly.
 */
export const TOEFL_SLUG_ALIASES: Record<string, string> = {
  'academic-discussion-writing-task': 'integrated-writing-synthesis',
  'toefl-reading-complete-words-daily-academic': 'toefl-reading-advanced-strategies',
  'toefl-speaking-listen-repeat-and-interview': 'toefl-speaking-tasks-mastery',
  'toefl-writing-sentence-email-discussion': 'integrated-writing-synthesis',
  'toefl-2026-test-day-pacing-and-adaptive-strategy': 'toefl-ibt-structure-and-scoring',
};

export const toeflLessons: Lesson[] = [
  {
    id: 'toefl-01',
    trackId: 'toefl-prep',
    slug: 'toefl-ibt-structure-and-scoring',
    title: 'Arsitektur Multistage Adaptive TOEFL iBT 2026, Konkordansi Resmi 1.0-6.0, & Strategi Module 1 Routing',
    order: 1,
    summary:
      'Bedah menyeluruh format resmi TOEFL iBT sejak Januari 2026 (~90 menit waktu tes inti): mekanisme penentuan jalur Module 1 -> Module 2 (Upper vs Lower), tabel konkordansi resmi Band 1.0-6.0 ke 0-120 dan CEFR, serta pemisahan tegas dari TOEFL ITP.',
    readTimeMin: 12,
    difficulty: 'TOEFL Band 5.0+',
    objectives: [
      'Memahami urutan, jenis tugas baru, dan durasi 4 seksi TOEFL iBT 2026 (~90 menit) pasca penghapusan esai panjang lama.',
      'Menggunakan tabel konkordansi resmi Band 1.0-6.0, skor transisi 0-120, dan level CEFR untuk memetakan syarat beasiswa global.',
      'Mengamankan jalur Upper Module 2 melalui akurasi tinggi pada Module 1 Reading dan Listening agar tidak terkena batas plafon Band 4.0.',
    ],
    sections: [
      {
        id: 'sec-toefl-1-1',
        title: '1. Blueprint Resmi TOEFL iBT 2026 (~90 Menit Tes Inti)',
        badge: '2026 Blueprint',
        content: `Seluruh materi pada jalur ini disusun orisinal oleh Syntheticae Studio mengacu pada spesifikasi pembaruan TOEFL iBT yang berlaku efektif sejak **21 Januari 2026**. Ujian kini berlangsung sekitar **90 menit** (di luar proses *check-in*), menghapus bacaan 700 kata serta esai panjang 20-30 menit lama, dan menggantinya dengan tugas-tugas akademik serta kampus yang jauh lebih gesit:

| Urutan Seksi | Estimasi Waktu & Sifat | Rincian Tugas Resmi Format 2026 |
|---|---|---|
| **1. Reading** | ~30 menit (Multistage Adaptive: Mod 1 -> Mod 2) | **Complete the Words** (C-Test morfologi kontekstual), **Read in Daily Life** (email, silabus, pengumuman kampus), & **Read an Academic Passage** (~200 kata). |
| **2. Listening** | ~29 menit (Multistage Adaptive: Mod 1 -> Mod 2) | **Listen and Choose a Response** (1 ujaran pragmatis), **Campus Announcements**, **Student Conversations**, & **Academic Talks**. |
| **3. Writing** | ~23 menit (Linear, 3 keluarga tugas) | **Build a Sentence** (susun sintaksis klausa dalam dialog), **Write an Email** (7 menit, 3 tujuan komunikatif), & **Write for an Academic Discussion** (10 menit). |
| **4. Speaking** | ~8 menit (Linear, 2 keluarga tugas) | **Listen and Repeat** (7 kalimat bertingkat) & **Take an Interview** (4 pertanyaan berjenjang x 45 detik tanpa jeda persiapan). |`,
        ruleBox: {
          formula:
            'Skor Utama: Band 1.0 - 6.0 (kelipatan 0.5) | Masa Transisi 2026-2028: Dilengkapi Skor Pembanding 0 - 120 | Desain: Reading & Listening Multistage Adaptive',
          explanation:
            'Skor keseluruhan dihitung dari rata-rata keempat seksi pada skala Band 1.0 hingga 6.0 yang selaras langsung dengan jenjang CEFR A1 hingga C2.',
          pitfall:
            'Berlatih menggunakan buku lama pra-2026 yang masih melatih Independent Essay 300 kata atau Speaking kampus dengan waktu persiapan 15-30 detik.',
        },
      },
      {
        id: 'sec-toefl-1-2',
        title: '2. Tabel Konkordansi Resmi Band 1.0-6.0, Skala Transisi 0-120, & CEFR',
        badge: 'Official Concordance',
        content: `Agar universitas dan lembaga beasiswa mudah mencocokkan ambang batas lama dengan skala baru, laporan nilai menyertakan dua angka secara berdampingan sesuai tabel konkordansi berikut:

| TOEFL iBT Band (1.0 - 6.0) | Rentang Skor Transisi (0 - 120) | Level CEFR | Kesiapan Akademik & Target Beasiswa |
|---|---|---|---|
| **Band 6.0** | 114 - 120 | **C2** | Proficient: Sangat kompetitif untuk program doktoral, hukum, & riset papan atas dunia. |
| **Band 5.5** | 107 - 113 | **C1** | Advanced High: Melampaui syarat mayoritas universitas Ivy League / Russell Group. |
| **Band 5.0** | 95 - 106 | **C1** | Advanced: Standar emas beasiswa pascasarjana internasional & LPDP Luar Negeri. |
| **Band 4.5** | 86 - 94 | **B2** | Upper-Intermediate High: Kuat untuk studi S1/S2 internasional & pertukaran mahasiswa. |
| **Band 4.0** | 72 - 85 | **B2** | Upper-Intermediate: Kompeten untuk sarjana internasional (**plafon maksimal jalur Lower Module 2**). |
| **Band 3.5** | 58 - 71 | **B1** | Intermediate High: Perlu penguatan inferensi akademik & akurasi klausa kompleks. |
| **Band 3.0** | 44 - 57 | **B1** | Intermediate: Perlu penguatan kecepatan baca, kolokasi, dan ide pokok. |
| **Band 2.0 - 2.5** | 24 - 43 | **A2** | Elementary: Fokus pada tata bahasa inti dan kosakata keseharian. |
| **Band 1.0 - 1.5** | 0 - 23 | **A1** | Beginner: Fokus pada fondasi struktur kalimat dasar dan kosakata frekuensi tinggi. |`,
        callout: {
          type: 'warning',
          title: 'Watch Out! Plafon Skor Rute Adaptif Bawah (Lower Module 2 Cap)',
          text: 'Pada Reading dan Listening, jika akurasi Anda di Module 1 rendah sehingga sistem mengarahkan Anda ke Lower Module 2, skor Anda terkunci maksimal di kisaran Band 4.0 (setara 85/120) meskipun Anda menjawab benar hampir semua soal di Module 2!',
        },
      },
      {
        id: 'sec-toefl-1-3',
        title: '3. Strategi Penaklukan Module 1 Router & Perbedaan iBT vs TOEFL ITP',
        badge: 'Routing Strategy',
        content: `**Cara Kerja Multistage Adaptive Testing (MST):**
Setiap seksi Reading dan Listening terbagi menjadi **Module 1 (Routing Stage)** berisi campuran soal mudah-menengah-sulit, diikuti **Module 2** yang tingkat kesulitannya disesuaikan (*Upper Tier* atau *Lower Tier*).

1. **Prioritaskan Ketelitian di Module 1**: Jangan terburu-buru melewati soal *Complete the Words* atau *Listen and Choose a Response* di menit awal. Kehilangan 3-4 poin ceroboh di Module 1 jauh lebih mahal harganya daripada di akhir tes.
2. **Jangan Panik Jika Module 2 Terasa Jauh Lebih Padat**: Jika bacaan dan audio di Module 2 terasa lebih abstrak serta cepat, itu justru **pertanda bagus** bahwa Anda berhasil masuk ke **Upper Module 2** tempat skor Band 4.5 hingga 6.0 diperebutkan!
3. **Pisahkan Persiapan TOEFL iBT 2026 vs TOEFL ITP Level 1**:
- ❌ Mengambil tes **TOEFL ITP (310-677)** untuk melamar kampus luar negeri yang mewajibkan 4-skill iBT, atau belajar Speaking wawancara padahal hanya membutuhkan syarat CPNS/BUMN domestik -> ✅ Gunakan jalur **TOEFL iBT 2026** ini untuk studi global 4-skill, dan gunakan jalur khusus **TOEFL ITP Level 1 Mastery** untuk target 500-600+ domestik (LPDP Dalam Negeri, BUMN, CPNS, wisuda PTN).`,
        examples: [
          {
            sentence:
              'Securing high accuracy across the opening routing module is essential because only the upper adaptive stage unlocks Band 4.5 to 6.0.',
            translation:
              'Mengamankan akurasi tinggi sepanjang modul penentu jalur di awal sangat krusial karena hanya tahap adaptif atas yang membuka akses ke Band 4.5 hingga 6.0.',
            explanation:
              'Menjelaskan konsekuensi langsung mekanisme Multistage Adaptive pada strategi manajemen waktu peserta.',
            isCorrect: true,
          },
        ],
      },
    ],
    keyTakeaways: [
      'TOEFL iBT 2026 berdurasi ~90 menit dengan skala Band 1.0-6.0 dan skor pembanding 0-120.',
      'Band 5.0 setara skor transisi 95-106 (CEFR C1), sedangkan Band 4.0 setara 72-85 (CEFR B2).',
      'Jaga ketelitian maksimal di Module 1 Reading dan Listening agar masuk ke Upper Module 2 dan tidak tertahan di plafon Band 4.0.',
    ],
    nextLessonId: 'toefl-02',
  },
  {
    id: 'toefl-02',
    trackId: 'toefl-prep',
    slug: 'toefl-reading-advanced-strategies',
    title: 'Adaptive Reading I: Complete the Words (C-Test Morfologi & Slot Klausa) & Read in Daily Life',
    order: 2,
    summary:
      'Kuasai dua format pembuka TOEFL Reading 2026 secara cepat dan presisi: menebak huruf hilang pada Complete the Words lewat analisis slot klausa + akhiran kelas kata, serta memindai jebakan syarat pada Read in Daily Life.',
    readTimeMin: 12,
    difficulty: 'TOEFL Band 5.0+',
    objectives: [
      'Menyelesaikan paragraf Complete the Words (C-Test) dengan memadukan konteks kalimat pembuka, posisi sintaksis, dan morfologi akhiran.',
      'Menghindari kehilangan poin akibat lupa akhiran infleksi (-s, -ed, -ing) atau salah menebak kata fungsi penghubung.',
      'Memindai teks Read in Daily Life (email kampus, jadwal, aturan lab) dalam 20 detik per soal tanpa terjebak pengecualian.',
    ],
    sections: [
      {
        id: 'sec-toefl-2-1',
        title: '1. Bedah Mekanisme `Complete the Words` (C-Test Kontekstual)',
        badge: 'C-Test Mechanics',
        content: `Pada tugas **Complete the Words**, Anda diberi paragraf akademik singkat (~70-100 kata). **Kalimat pertama selalu utuh** tanpa kata terpotong, lalu pada kalimat-kalimat berikutnya paruh kedua dari 10 kata dihapus (misalnya \`envir[______]\` untuk *environment*).

**Protokol 3-Langkah Anti-Buntu:**
1. **Kunci Topik & Tense dari Kalimat Pertama**: Apakah paragraf membahas sejarah lampau (**Past Tense**) atau mekanisme ilmiah umum (**Present Simple**)? Ini menentukan apakah kata kerja berakhiran \`-ed\` atau \`-s\`.
2. **Baca Sampai Titik Kalimat Sebelum Mengetik**: Jangan berhenti di tengah celah! Kata sesudah celah sering membocorkan jawabannya (misal \`de[_____] on\` hampir pasti *depends/depended* karena diikuti preposisi *on*).
3. **Hitung Petunjuk Morfologi & Kata Fungsi**: Separuh celah di C-Test bukan kata teknis sulit, melainkan **kata fungsi pengikat klausa** seperti \`how[ever]\`, \`al[though]\`, \`bet[ween]\`, \`wi[thin]\`, \`th[eir]\`, atau \`wh[ich]\`!`,
        ruleBox: {
          formula:
            'Kalimat 1 Utuh (Kunci Topik & Tense) -> Cek Slot Kelas Kata Sebelum/Sesudah -> Tambahkan Akhiran Wajib (-s / -ed / -ing / -tion / -ly)',
          explanation:
            'Menebak akar kata yang benar (misal "measure") tetapi lupa akhiran jamak ("measurements") tetap dinilai salah oleh sistem penilaian otomatis.',
          pitfall:
            'Mengetik ulang seluruh kata utuh jika kotak input di layar hanya meminta huruf sisanya, atau sebaliknya; selalu perhatikan tampilan kotak huruf yang terpotong!',
        },
      },
      {
        id: 'sec-toefl-2-2',
        title: '2. Matriks Slot Klausa & Akhiran Kelas Kata (*POS Endings*)',
        badge: 'Morphology Matrix',
        content: `Gunakan posisi kata di dalam klausa untuk mengunci akhiran kata yang terpotong secara instan:

| Posisi Sintaksis di Kalimat | Kelas Kata Wajib | Akhiran Khas yang Harus Diuji | Contoh Rekonstruksi C-Test |
|---|---|---|---|
| Setelah \`a / the + Adjective + [___]\` | **Noun (Tunggal/Jamak)** | \`-tion, -ment, -ity, -ance, -sis, -s\` | *a gradual red[uction] in noise* |
| Di antara \`the / a\` dan \`Noun\` | **Adjective / Participle** | \`-ive, -al, -ous, -able, -ing, -ed\` | *an eff[ective] cooling method* |
| Setelah \`Subject\` (tanpa verba lain) | **Finite Verb** (cek SVA & Tense!) | \`-s, -ed, -ize, -ify, -ate\` | *Three sensors mon[itored] the reef* |
| Setelah \`have / has / had\` atau \`be\` pasif | **Past Participle (V3)** | \`-ed, -en, -wn, -pt\` | *samples were pres[erved] in ice* |
| Memodifikasi Adjective atau Verb utuh | **Adverb** | \`-ly\` | *temperatures rose sig[nificantly]* |

Perhatikan kontras kesalahan ketik yang paling sering terjadi pada peserta Indonesia:
- ❌ *During the nineteenth century, steamships trans[port] grain...* -> ✅ *trans[**ported**]* (keterangan *nineteenth century* mengunci Past Simple \`-ed\`).
- ❌ *Several independent stud[y] confirm...* -> ✅ *stud[**ies**]* (determiner *Several* + verba jamak *confirm* mengunci jamak \`-ies\`).`,
        callout: {
          type: 'tip',
          title: 'Study Tip: Latih Pasangan Kolokasi Preposisi Tetap',
          text: 'Jika setelah kata terpotong muncul preposisi "to", uji kata seperti contrib[ute] to, rel[ated] to, atau exp[osed] to. Jika muncul "from", uji der[ived] from, prev[ent] from, atau distin[guish] from.',
        },
      },
      {
        id: 'sec-toefl-2-3',
        title: '3. Strategi Cepat `Read in Daily Life` (Email, Pengumuman, & Jadwal Kampus)',
        badge: 'Daily Life Reading',
        content: `Tugas **Read in Daily Life** menampilkan teks fungsional pendek (15 hingga 150 kata) seperti pesan dosen, pengumuman pemeliharaan asrama, kebijakan perpustakaan, atau rincian tagihan kampus (*bursar*).

**3 Tipe Pertanyaan & Cara Menjawab dalam 20 Detik:**
1. **Tujuan Utama (*Main Purpose*)**: Baca baris subjek (*Subject:*) dan kalimat pembuka + kalimat permintaan terakhir. Bedakan apakah pengirim ingin *mengumumkan perubahan jadwal*, *meminta konfirmasi*, atau *menawarkan penggantian*.
2. **Syarat & Pengecualian (*Detail / Condition*)**: Pindai kata pembatas keras: **only, except, unless, waived for, prior to, mandatory, no later than**.
3. **Inferensi Praktis (*What is implied / What should X do next?*)**: Hubungkan profil pembaca dengan aturan di pengumuman (misal: jika loket tutup pukul 16.00 pada hari Jumat dan mahasiswa baru selesai kelas pukul 16.30, maka ia harus menggunakan kotak pengembalian mandiri atau datang Senin pagi).`,
        examples: [
          {
            sentence:
              'Campus Notice: "Lab coats are provided free of charge for introductory chemistry sections, whereas students enrolled in organic synthesis must purchase flame-resistant coats from the bookstore prior to Week 2."',
            translation:
              'Pengumuman Kampus: "Jas lab disediakan gratis untuk kelas kimia pengantar, sedangkan mahasiswa yang mengambil sintesis organik wajib membeli jas tahan api di toko buku sebelum Minggu ke-2."',
            explanation:
              'Kata kontras "whereas" dan batas waktu "prior to Week 2" memisahkan dua kelompok mahasiswa yang sering dipertukarkan di opsi pengecoh.',
            isCorrect: true,
          },
        ],
      },
    ],
    keyTakeaways: [
      'Pada Complete the Words, selalu baca kalimat pertama utuh dan selesaikan membaca hingga titik sebelum melengkapi huruf.',
      'Periksa tiga penanda morfologi di setiap celah C-Test: kelas kata, jumlah tunggal/jamak (-s), dan kesesuaian waktu (-ed).',
      'Pada Read in Daily Life, garis bawahi kata pembatas (unless, waived for, prior to, whereas) untuk menghindari jebakan syarat terbalik.',
    ],
    prevLessonId: 'toefl-01',
    nextLessonId: 'toefl-03',
  },
  {
    id: 'toefl-03',
    trackId: 'toefl-prep',
    slug: 'toefl-reading-academic-question-blueprints',
    title: 'Adaptive Reading II: Academic Passage - Matriks Strategi 3-Langkah',
    order: 3,
    summary:
      'Taklukkan bacaan ilmiah padat TOEFL iBT 2026 (~200 kata) menggunakan matriks 3-langkah untuk seluruh tipe soal frekuensi tinggi: Factual, Negative Factual EXCEPT, Vocabulary, Inference, Rhetorical Purpose, Sentence Insertion [A]-[D], dan Summary.',
    readTimeMin: 13,
    difficulty: 'TOEFL Band 5.0+',
    objectives: [
      'Membedah klausa inti (Subject + Verb) pada kalimat akademik rapat agar tidak terkecoh deretan modifier panjang.',
      'Menerapkan matriks How to Identify -> Where to Find -> How to Answer pada soal Factual, EXCEPT, Inference, dan Rhetorical Purpose.',
      'Mengunci posisi Sentence Insertion [A]-[D] melalui jembatan kata ganti/transisi serta menyaring poin utama pada Summary.',
    ],
    sections: [
      {
        id: 'sec-toefl-3-1',
        title: '1. Membaca Cepat Bacaan Ilmiah Padat (~200 Kata) via Bedah Klausa Inti',
        badge: 'Clause Parsing',
        content: `Meskipun bacaan ilmiah format 2026 jauh lebih ringkas (~200 kata dibanding 700 kata pada format lama), kepadatan informasinya per kalimat sangat tinggi. Penulis soal sering menyembunyikan hubungan sebab-akibat di balik appositif atau klausa partisipel panjang.

**Teknik Kupas Kurung (*Bracket the Modifiers*):**
Saat menghadapi kalimat 35 kata, kurung sementara frasa penjelas untuk melihat tulang punggung **Subject + Verb + Object**:
> *"Alpine marmots, [which hibernate in communal burrows for up to seven months], **conserve** metabolic energy [by lowering their core temperature to just above freezing]."*
Inti kalimat langsung terlihat jernih: **Alpine marmots conserve metabolic energy (how? by lowering temperature)**.`,
        callout: {
          type: 'exam-tip',
          title: 'Test Tip: Hati-Hati pada Distractor "Kolase Kata Asli"',
          text: 'Opsi pengecoh favorit pada Academic Passage mengambil 4-5 kata teknis persis dari paragraf, tetapi mengganti kata kerjanya atau membalik pelaku dan sasarannya. Selalu cocokkan HUBUNGAN ANTAR-KONSEP, bukan kemiripan kosakata!',
        },
      },
      {
        id: 'sec-toefl-3-2',
        title: '2. Matriks Strategi 3-Langkah untuk 5 Tipe Soal Inti',
        badge: 'Strategy Matrix',
        content: `Gunakan peta identifikasi dan langkah eksekusi terstandar berikut pada setiap butir soal:

| Tipe Soal & Frekuensi | Cara Mengenali (*Identify*) | Lokasi & Eksekusi Presisi (*How to Answer*) |
|---|---|---|
| **1. Factual Detail** (*Sangat Tinggi*) | *According to paragraph 2, why / how did X...?* | Pindai kata kunci soal di paragraf terkait; pilih opsi yang **memparafrase sebab/mekanisme** kalimat bukti tanpa kata ekstrem (*always, only*). |
| **2. Negative Factual (\`NOT / EXCEPT\`)** (*Tinggi*) | *All of the following are mentioned EXCEPT... / Which is NOT stated?* | Cocokkan keempat opsi ke paragraf: **3 opsi terbukti benar** (sering tersebar di 2-3 kalimat), pilih **1 opsi yang bertentangan atau tidak disebut**. |
| **3. Vocabulary in Context** (*Sangat Tinggi*) | *The word "X" in the passage is closest in meaning to...* | Jangan langsung pilih arti kamus paling umum! Masukkan kandidat opsi ke kalimat asli dan uji petunjuk kontras/contoh di sekitarnya. |
| **4. Inference** (*Tinggi*) | *What can be inferred / Which is implied about X?* | Cari deduksi **1 langkah logis** yang pasti benar dari gabungan 2 fakta teks (misal: *"Sebelum 1950 hanya memakai kayu"* -> inferensi: *"Logam belum dipakai sebelum 1950"*). |
| **5. Rhetorical Purpose** (*Menengah-Tinggi*) | *Why does the author mention "X"?* | Baca **kalimat tepat SEBELUM** kata X muncul! Contoh spesifik hampir selalu ditulis untuk membuktikan atau mencontohkan klaim umum di kalimat sebelumnya. |`,
        ruleBox: {
          formula:
            'Factual: Parafrase Setara | EXCEPT: Buktikan 3 Benar, Ambil 1 Sisa | Rhetorical Purpose: Baca Klaim 1 Kalimat Sebelumnya | Inference: Deduksi 1 Langkah Tanpa Asumsi Luar',
          explanation:
            'Pada soal Rhetorical Purpose, penulis tidak pernah menyebut suatu contoh sekadar untuk "memberi detail menarik"; fungsinya selalu mendukung argumen struktural paragraf.',
        },
      },
      {
        id: 'sec-toefl-3-3',
        title: '3. Sentence Insertion `[A]-[D]` & Penyaringan Poin Utama Summary',
        badge: 'Cohesion & Summary',
        content: `**A. Sentence Insertion (\`Look at the four squares [A]-[D]...\`):**
Jangan mengandalkan "perasaan enak dibaca"! Periksa **2 Kait Kohesi** pada kalimat sisipan:
1. **Kait ke Belakang (*Backward Hook*)**: Kata ganti atau penunjuk di awal kalimat sisipan (*This adaptation, Such vessels, These findings, Instead, Consequently*) **wajib** memiliki anteseden yang cocok persis di kalimat tepat sebelum kotak!
2. **Kait ke Depan (*Forward Hook*)**: Urutan bergerak dari **Pernyataan Umum -> Penjelasan Spesifik / Contoh**, dan kalimat sesudah kotak tidak boleh terputus rujukan kata gantinya.
- ❌ Menaruh kalimat berawalan *"These coastal barriers..."* sebelum kata benda jamak apa pun disebut -> ✅ Menaruhnya tepat sesudah kalimat yang memperkenalkan *"mangrove belts and coral ridges"*.

**B. Prose Summary / Synthesis Questions:**
Singkirkan 3 jenis opsi jebakan secara tegas: (1) **Minor Detail** (hanya berupa angka/contoh 1 kalimat, bukan gagasan utama paragraf), (2) **Distorted Fact** (bertentangan dengan teks), dan (3) **Unmentioned Speculation**.`,
        examples: [
          {
            sentence:
              '[A] Early glassmakers struggled to remove iron impurities that tinted windowpanes green. [B] Adding manganese oxide neutralized that greenish cast during melting. [C] For this reason, Venetian artisans nicknamed the mineral "glassmaker\'s soap." [D]',
            translation:
              'Frasa rujukan "that greenish cast" di [B] mengait mundur ke "tinted windowpanes green", dan "For this reason... the mineral" di [C] mengait langsung ke "manganese oxide".',
            explanation:
              'Rantai demonstratif dan julukan mineral mengunci urutan kalimat secara tak terbantahkan.',
            isCorrect: true,
          },
        ],
      },
    ],
    keyTakeaways: [
      'Pada soal Rhetorical Purpose ("Why does the author mention X?"), kunci jawaban hampir selalu berada satu kalimat sebelum X disebut.',
      'Pada soal Sentence Insertion [A]-[D], lacak rujukan kata ganti/penunjuk (this, such, these, therefore) sebagai pengunci matematis.',
      'Pada soal Inference, pilih kesimpulan satu langkah yang wajib benar berdasarkan teks, bukan spekulasi jauh.',
    ],
    prevLessonId: 'toefl-02',
    nextLessonId: 'toefl-04',
  },
  {
    id: 'toefl-04',
    trackId: 'toefl-prep',
    slug: 'toefl-listening-response-campus-academic',
    title: 'Adaptive Listening I: Listen & Choose a Response - 17 Jebakan Dialog Pendek & Intonasi Pragmatis',
    order: 4,
    summary:
      'Kuasai tugas cepat Listen and Choose a Response pada TOEFL iBT 2026 dengan memadukan 17 pola jebakan dialog pendek (sinonim, bunyi mirip, negasi berlapis, wish kontrafaktual, idiom) dan kepekaan intonasi pragmatis kampus.',
    readTimeMin: 13,
    difficulty: 'TOEFL Band 5.0+',
    objectives: [
      'Menangkap fungsi komunikatif ujaran singkat (permintaan halus, penolakan tak langsung, saran, keraguan) dalam sekali dengar.',
      'Mengeliminasi pengecoh sound-alike/word-repeat serta membedah 4 lapis negasi dan kalimat pengandaian kontrafaktual.',
      'Membaca makna di balik perubahan intonasi naik (keterkejutan) dan tekanan kata kontras dalam interaksi kampus.',
    ],
    sections: [
      {
        id: 'sec-toefl-4-1',
        title: '1. Hukum Emas Respons Singkat: Sinonim Pragmatis vs Jebakan *Sound-Alike*',
        badge: 'Pragmatic Response',
        content: `Pada **Listen and Choose a Response**, Anda mendengar **satu kalimat atau pertanyaan lisan singkat** tanpa teks di layar, lalu memilih balasan paling alami dan logis dari 4 opsi tertulis. Karena audio berdurasi 3-6 detik saja, pembuat soal memasang tiga perangkap klasik:

1. **Jebakan Bunyi Mirip & Pengulangan Kata (*Sound-Alike / Word-Repeat Trap*)**:
   Jika pembicara mengucapkan *"Did you **reserve** the seminar room?"*, opsi pengecoh akan memuat kata *preserve*, *deserve*, atau kata *room* dalam kalimat yang tidak nyambung (*"There is plenty of room in my backpack"*). Opsi benar justru memakai **sinonim fungsional**: *"Yes, the department secretary booked it for two o'clock."*
2. **Penolakan Tak Langsung (*Indirect Refusal via Obstacle*)**:
   Dalam bahasa Inggris kampus, orang jarang menjawab *"No"* secara kasar; mereka menyebutkan **kendala**:
   - Audio: *"Could you proofread my grant abstract before noon?"*
   - Respons Alami: *"I have back-to-back lab sessions until one, but I'm free right after lunch."*
3. **Saran & Tawaran Sopan**: *"Why not...", "You might want to...", "Have you tried checking with the registrar?"*`,
        ruleBox: {
          formula:
            'Dengar Maksud Komunikatif + Intonasi -> Singkirkan Opsi Bunyi Mirip / Kata Ulang Harfiah -> Pilih Respons Sinonim atau Tindak Lanjut Logis',
          explanation:
            'Semakin banyak kata identik yang diulang mentah-mentah antara audio dan opsi pilihan pada soal dialog pendek, semakin besar kemungkinan opsi tersebut adalah pengecoh!',
        },
      },
      {
        id: 'sec-toefl-4-2',
        title: '2. Empat Lapis Jebakan Negatif, Kalimat Pasif, & *Wish / Untrue If*',
        badge: 'High-Yield Traps',
        content: `Kuasai matriks transformasi makna tersirat berikut agar otak Anda langsung menerjemahkan kalimat jebakan dalam hitungan milidetik:

| Pola Struktur di Audio | Contoh Ujaran Pembicara | Makna Sebenarnya (Kunci Respons) |
|---|---|---|
| **1. Double Negative** | *"Delays on the shuttle route aren't uncommon during snowstorms."* | Keterlambatan **cukup sering terjadi** (*fairly frequent*). |
| **2. Almost Negative** (\`hardly / barely / scarcely / rarely\`) | *"I barely had time to glance at the syllabus."* | Pembicara **hampir tidak sempat** membacanya (BUKAN sudah selesai membaca!). |
| **3. Negative + Comparative** | *"Professor Sato couldn't have been more supportive."* | Profesor Sato **sangat mendukung** (makna superlatif positif tertinggi!). |
| **4. Counterfactual Wish / If** | *"I wish I had registered for the morning statistics lab."* | Faktanya pembicara **TIDAK terdaftar** di kelas lab statistik pagi! |
| **5. Passive Actor Flip** | *"My laptop is still being diagnosed by the IT desk."* | Staf IT sedang memeriksa laptopnya (bukan pembicara yang bekerja di meja IT). |

Perhatikan betapa berbahayanya salah menerjemahkan dua pola ini:
- ❌ Mendengar *"She couldn't be happier with her placement"* lalu mengira ia sedih -> ✅ Artinya ia **luar biasa senang** (*extremely pleased*).
- ❌ Mendengar *"Hardly anyone showed up"* lalu mengira banyak yang hadir -> ✅ Artinya **nyaris tidak ada orang** yang datang.`,
        callout: {
          type: 'warning',
          title: 'Watch Out! Persetujuan Positif vs Persetujuan Negatif',
          text: '"So do I / Me too / I\'ll say! / You can say that again!" berarti SETUJU dengan pernyataan positif. Untuk menyetujui pernyataan negatif ("I haven\'t received the grade yet"), bahasa Inggris wajib memakai "Neither have I" atau "I haven\'t either".',
        },
      },
      {
        id: 'sec-toefl-4-3',
        title: '3. Intonasi Pragmatis Kampus: Nada Kejutan & Tekanan Kontrastif',
        badge: 'Intonation Cues',
        content: `Kalimat dengan susunan kata yang persis sama dapat bermakna **kebalikannya** bergantung pada nada suara dan penekanan kata (*emphatic stress*):

1. **Pernyataan Berintonasi Naik di Akhir (*Rising-Pitch Surprise*)**:
   - *"The library closes at FIVE on Fridays?"* (nada melonjak naik pada *FIVE*) -> Pembicara **terkejut** karena sebelumnya mengira perpustakaan buka hingga malam!
2. **Emphatic Auxiliary Stress (*DO / DID / WAS*)**:
   - *"Wait, Paul **DID** submit the ethics form!"* -> Pembicara tadinya mengira Paul **belum** mengumpulkan formulir tersebut, lalu baru menyadari sebaliknya.
3. **Tag Konfirmasi vs Ketidakpastian**:
   - Nada **turun** pada *"...isn't it?"* meminta persetujuan basa-basi; nada **naik tajam** pada *"...isn't it?"* menandakan pembicara benar-benar ragu dan meminta kepastian informasi.`,
        examples: [
          {
            sentence:
              'Speaker A: "I assumed the housing deposit was non-refundable, yet the bursar credited my account!" -> Best Response: "What a relief - that saves you a considerable sum."',
            translation:
              'Pembicara A mengira uang jaminan asrama hangus, namun ternyata dikembalikan ke akunnya; respons paling alami adalah mengungkapkan kelegaan atas penghematan tersebut.',
            explanation:
              'Menangkap pergeseran antara asumsi awal ("assumed... non-refundable") dan kenyataan akhir ("yet... credited").',
            isCorrect: true,
          },
        ],
      },
    ],
    keyTakeaways: [
      'Hindari opsi yang sekadar mengulang kata bermiripan bunyi; cari respons yang menjawab maksud sosial pembicara.',
      'Hafalkan 4 jebakan makna: barely/hardly = hampir nol, couldn\'t be + adj-er = sangat, dan I wish I had... = kenyataannya tidak.',
      'Perhatikan lonjakan intonasi kejutan karena itu menandakan asumsi awal pembicara berkebalikan dengan fakta yang baru ia dengar.',
    ],
    prevLessonId: 'toefl-03',
    nextLessonId: 'toefl-05',
  },
  {
    id: 'toefl-05',
    trackId: 'toefl-prep',
    slug: 'toefl-listening-academic-lectures',
    title: 'Adaptive Listening II: Campus Announcements, Conversations (Why does the speaker say this?), & Academic Talks',
    order: 5,
    summary:
      'Kuasai tiga format audio wacana TOEFL Listening 2026: menyaring 4 fakta kunci Campus Announcements, membedah fungsi pragmatis "Why does the speaker say this?" pada Conversations, dan mencatat struktur Academic Talks.',
    readTimeMin: 12,
    difficulty: 'TOEFL Band 5.0+',
    objectives: [
      'Menangkap perubahan kebijakan, tenggat, dan tindakan wajib pada Campus Announcements berdurasi 30-60 detik.',
      'Menjawab soal Pragmatic Function ("Why does the student/professor say this?") berdasarkan konteks sebelum dan sesudah ujaran.',
      'Menggunakan catatan dua kolom ringkas untuk memetakan ide utama, mekanisme contoh, dan kontras teori pada Academic Talks.',
    ],
    sections: [
      {
        id: 'sec-toefl-5-1',
        title: '1. `Campus Announcements` (30-60 Detik): Saringan 4 Jangkar Informasi',
        badge: 'Announcements',
        content: `Pengumuman lisan kampus disampaikan satu pembicara (koordinator fasilitas, asisten dekan, ketua klub riset) secara padat tanpa pengulangan. Begitu pengumuman dimulai, segera petakan **4 kotak informasi** berikut:

1. **What Changed & Why?** (Misal: aula seminar dipindahkan dari Gedung C ke Auditorium Utara karena perbaikan pendingin udara).
2. **Who Is Affected vs Exempt?** (Misal: wajib bagi pemakalah poster, tetapi opsional bagi peserta umum).
3. **When / Deadline?** (Tanggal atau batas jam pendaftaran ulang).
4. **Required Next Action?** (Apa yang harus segera dilakukan pendengar setelah pengumuman selesai, seperti mengunduh pas parkir baru).`,
        callout: {
          type: 'exam-tip',
          title: 'Test Tip: Waspadai Informasi Lama vs Informasi Pengganti',
          text: 'Sama seperti pengumuman bandara atau kampus nyata, pembicara sering menyebut jadwal/ruangan LAMA terlebih dahulu ("Originally scheduled in Hall 2...") sebelum menyebut ruangan BARU. Tandai panah Lama -> Baru di catatan Anda!',
        },
      },
      {
        id: 'sec-toefl-5-2',
        title: '2. `Campus Conversations` & Soal Pragmatis *"Why does the speaker say this?"*',
        badge: 'Pragmatic Function',
        content: `Percakapan kampus (mahasiswa dengan profesor di jam konsultasi atau dengan staf layanan akademik) hampir selalu berputar pada alur **Masalah -> Usulan Solusi -> Kendala -> Keputusan Tindak Lanjut**.

Salah satu soal bernilai pembeda tinggi adalah **Pragmatic Function / Attitude**:
- *Why does the professor say: "Well, Rome wasn't built in a single semester"?*
- *What does the advisor imply when she mentions the archive's summer hours?*

**Aturan Emas Menjawab Soal Fungsi Ujaran:**
Jangan memilih arti harfiah kalimatnya! Tanyakan: **Apa tujuan pembicara mengucapkan kalimat itu terhadap lawan bicaranya pada detik tersebut?**
- Untuk **meminta mahasiswa menyempitkan topik riset** yang terlalu luas (*narrow down an overly broad scope*).
- Untuk **mengingatkan syarat prasyarat secara halus** (*gently remind the student of a prerequisite*).
- Untuk **meralat salah paham** yang baru saja ia ucapkan (*correct a previous misstatement*).`,
        ruleBox: {
          formula:
            'Alur Dialog Kampus: Masalah Awal -> Solusi 1 + Kendala -> Solusi 2 -> Aksi Akhir | Soal "Why say X?": Cari Tujuan Komunikatif (Bukan Arti Kata Harfiah!)',
          explanation:
            'Kata kerja di opsi benar soal fungsi pragmatis biasanya berupa: to reassure, to question an assumption, to explain why an option is impractical, to redirect the topic.',
        },
      },
      {
        id: 'sec-toefl-5-3',
        title: '3. `Academic Talks`: Catatan 2-Kolom & 8 Sinyal Retorika Dosen',
        badge: 'Academic Talks',
        content: `Pada mini-kuliah ilmiah (*Academic Talks*, ~150-250 kata), mencatat setiap kata yang diucapkan dosen justru membuat Anda kehilangan alur makna! Gunakan **Sistem Catatan 2-Kolom dengan Simbol Cepat** (\`->\` sebab, \`!=\` kontras, \`ex:\` contoh):

| Kolom Kiri (Konsep / Klaim Inti) | Kolom Kanan (Mekanisme / Contoh Spesifik Dosen) |
|---|---|
| **Hipotesis Lama (\`H1\`)**: Burung navigasi murni pakai medan magnet | **Bukti Sanggahan (\`!=\`)**: Tetap akurat saat badai geomagnetik |
| **Mekanisme Tambahan (\`H2\`)**: Isyarat infrasonik garis pantai | **Contoh (\`ex:\`)**: Albatros memutar rute sebelum menghantam badai laut jauh |

**4 Momen Wajib Catat Saat Dosen Mengajar:**
1. **Definisi Istilah Baru**: *"What behavioral economists call **hyperbolic discounting**..."*
2. **Alasan Penyebutan Contoh**: Mengapa dosen tiba-tiba membahas katak pohon atau kuil Romawi? Catat **prinsip ilmiah** yang diwakilinya!
3. **Pergeseran / Koreksi Teori**: *"For decades textbooks claimed X; however, isotope tracing revealed Y."*
4. **Keraguan Ilmiah Dosen**: *"Now, that sample size was tiny, so take that conclusion with a grain of salt."*`,
        examples: [
          {
            sentence:
              'Professor: "You\'ll see textbooks credit rapid cooling alone for obsidian\'s glassy texture, yet without high silica viscosity, crystals would still form."',
            translation:
              'Profesor mengoreksi penyederhanaan buku teks dengan menekankan bahwa pendinginan cepat saja tidak cukup tanpa viskositas silika yang tinggi.',
            explanation:
              'Sinyal "You\'ll see textbooks credit... yet without..." langsung melahirkan soal Detail maupun Attitude tentang keterbatasan penjelasan populer.',
            isCorrect: true,
          },
        ],
      },
    ],
    keyTakeaways: [
      'Pada Campus Announcements, rekam panah perubahan (Lama -> Baru), siapa yang wajib patuh, dan tindakan lanjutan.',
      'Pada soal "Why does the speaker say this?", fokuskan pilihan pada niat pragmatis (menenangkan, menyanggah halus, menyempitkan topik).',
      'Pada Academic Talks, catat hubungan antara konsep utama di kiri dan tujuan contoh spesifik dosen di kanan.',
    ],
    prevLessonId: 'toefl-04',
    nextLessonId: 'toefl-06',
  },
  {
    id: 'toefl-06',
    trackId: 'toefl-prep',
    slug: 'toefl-writing-build-a-sentence-syntax',
    title: '2026 Writing I: Build a Sentence - Sintaksis Klausa & Jebakan Embedded Question Word Order',
    order: 6,
    summary:
      'Kuasai tugas baru pembuka TOEFL Writing 2026 (Build a Sentence) secara matematis: algoritma merangkai kepingan kata dalam dialog, jebakan maut Embedded Question Word Order vs Direct Question, serta reduksi klausa.',
    readTimeMin: 13,
    difficulty: 'TOEFL Band 5.0+',
    objectives: [
      'Menyusun potongan kata acak menjadi kalimat utuh dalam kurang dari 45 detik per butir menggunakan analisis slot klausa.',
      'Membedakan susunan kata pertanyaan langsung (Aux + S + V) dari embedded noun clause (QW/Whether + S + V tanpa inversi!).',
      'Merangkai klausa relatif tereduksi (participle modifiers), konektor peran ganda (what/whoever), dan pola komplementasi verba.',
    ],
    sections: [
      {
        id: 'sec-toefl-6-1',
        title: '1. Algoritma 4-Langkah `Build a Sentence` dalam Konteks Dialog',
        badge: 'Chunk Assembly',
        content: `Pada **Build a Sentence**, Anda melihat percakapan singkat 2 baris (misalnya antara dua rekan peneliti atau mahasiswa dan staf akademik). Baris kedua memiliki bagian rumpang disertai **kepingan kata/frasa acak** (serta tanda titik \`.\` atau tanda tanya \`?\` di ujung kalimat) yang harus Anda susun secara presisi.

**Algoritma 4-Langkah Cepat & Tepat:**
1. **Periksa Tanda Baca Ujung (\`.\` vs \`?\`) & Kata Tercetak di Luar Kotak**:
   - Jika berakhir dengan \`.\` (misal diawali *"I am not sure [___]."*), kalimat keseluruhan adalah **pernyataan** -> dilarang keras membalik \`Aux + Subject\`!
   - Jika berakhir dengan \`?\` (misal *"Do you happen to know [___]?"*), inversi tanya **SUDAH** terjadi pada *"Do you..."* di awal, sehingga isi di belakangnya tetap wajib berurutan **Pernyataan (\`QW + S + V\`)**!
2. **Hitung Finite Verb vs Konektor**: Jika ada **2 finite verbs**, Anda wajib meletakkan tepat **1 clause connector** (*whether, where, that, although, once*) di titik sambungnya.
3. **Kunci Blok Tak Terpisahkan (*Glue Chunks*)**: Rekahkan pasangan kolokasi terlebih dahulu, seperti \`capable + of + V-ing\`, \`prevent + Object + from + V-ing\`, \`the + comparative..., the + comparative\`.
4. **Cek Keselarasan SVA & Penempatan Modifier**: Pastikan frasa keterangan waktu/tempat tidak membelah \`Verb\` dari \`Direct Object\`-nya!`,
        ruleBox: {
          formula:
            '2 Finite Verbs = Wajib 1 Connector | Tanda Tanya di Induk ("Do you know...?") -> Anak Kalimat TETAP QW + S + V | Jangan Pisahkan Verb dari Direct Object',
          explanation:
            'Mayoritas peserta terjebak karena melihat tanda tanya "?" di ujung kalimat lalu ikut membalik urutan subjek-verba di dalam klausa kedua!',
        },
      },
      {
        id: 'sec-toefl-6-2',
        title: '2. Jebakan Nomor 1: *Embedded Question Word Order* vs Pertanyaan Langsung',
        badge: 'Skill 15 Core Trap',
        content: `Lebih dari separuh butir menantang pada *Build a Sentence* menguji **Noun Clause / Embedded Question** setelah ekspresi sopan atau ketidaktahuan (*Could you tell me, Do you remember, I have no idea, Let's check, Nobody knows*):

| Jenis Kalimat | Rumus Susunan Kata | Contoh Salah vs Contoh Benar 100% |
|---|---|---|
| **Pertanyaan Langsung (1 Klausa)** | \`QW + Aux + Subject + Verb?\` | ✅ *When **does** the financial aid office **release** the stipend?* |
| **Embedded WH-Question ( di dalam \`.\` atau \`?\` )** | \`... + QW + Subject + Finite Verb\` (**TANPA** *do/does/did*!) | ❌ *Do you know when **does** the office **release** it?* -> ✅ *Do you know **when the financial aid office releases** the stipend?* |
| **Embedded Be/Modal Question** | \`... + QW + Subject + is/can/will/has\` (**Jangan balik** *is + S*!) | ❌ *I wonder why **was the lecture** canceled.* -> ✅ *I wonder **why the lecture was** canceled.* |
| **Embedded Yes/No Question** | \`... + whether / if + Subject + Verb\` | ❌ *Can you confirm **did the courier arrive**?* -> ✅ *Can you confirm **whether the courier arrived**?* |
| **QW Sebagai Subjek Sekaligus Konektor** | \`... + who / what + Verb\` | ✅ *She asked **what caused** the power fluctuation.* (*what* adalah subjek dari *caused*). |`,
        callout: {
          type: 'warning',
          title: 'Watch Out! Menghapus "do/does/did" Mengubah Bentuk Kata Kerja Utama',
          text: 'Dalam kepingan Build a Sentence kadang kepingan kata kerja sudah berbentuk "closes" atau "went" tanpa "does/did". Itu petunjuk emas bahwa kalimat tersebut adalah Embedded Question (misal: "where the shuttle stops", bukan "stops the shuttle")!',
        },
      },
      {
        id: 'sec-toefl-6-3',
        title: '3. Reduksi Klausa Relatif (*Participle Phrases*) & Pola Verba Berobjek',
        badge: 'Advanced Syntax',
        content: `Tiga struktur lanjutan lain yang rutin diacak pada *Build a Sentence* untuk membedakan skor Band 4.5 dan Band 6.0:

1. **Reduced Adjective Clauses (\`Noun + V-ing / V3 Phrase\`)**:
   Ketika \`who/which + be\` dihilangkan, frasa partisipel menempel **persis sesudah kata benda yang dijelaskan**:
   - Aktif (\`V-ing\`): *Students **applying for summer housing** must submit the form today.*
   - Pasif (\`V3\`): *The telemetry data **collected during yesterday's dive** revealed a thermal vent.*
2. **Urutan \`Verb + Person/Object + To-Infinitive\`**:
   Verba seperti *advise, remind, encourage, allow, require, expect* mewajibkan pola \`Verb + Object + to V1\`:
   - ❌ *The coordinator reminded to upload the slides all presenters.* -> ✅ *The coordinator **reminded all presenters to upload** the slides.*
3. **Adverbia Tidak Boleh Menyela \`Verb\` dan \`Direct Object\`**:
   - ❌ *Our team reviewed **thoroughly** the budget proposal.* -> ✅ *Our team **thoroughly** reviewed the budget proposal.* (atau *...reviewed the budget proposal **thoroughly**.*)`,
        examples: [
          {
            sentence:
              'Could you let me know whether the equipment requested for Friday\'s demonstration has arrived yet?',
            translation:
              'Bisakah Anda memberi tahu saya apakah peralatan yang diminta untuk demonstrasi hari Jumat sudah tiba?',
            explanation:
              'Menggabungkan dua jebakan sekaligus: embedded Yes/No question ("whether the equipment... has arrived") dan reduced passive clause ("requested for Friday\'s demonstration").',
            isCorrect: true,
          },
        ],
      },
    ],
    keyTakeaways: [
      'Meskipun kalimat diawali "Could you tell me...?", klausa kedua adalah embedded noun clause yang WAJIB berpola QW/whether + Subject + Verb.',
      'Tempelkan frasa partisipel (-ing aktif / -ed pasif) tepat di belakang kata benda yang dimodifikasinya.',
      'Jangan pernah menyelipkan adverbia -ly di antara kata kerja transitif dan objek langsungnya.',
    ],
    prevLessonId: 'toefl-05',
    nextLessonId: 'toefl-07',
  },
  {
    id: 'toefl-07',
    trackId: 'toefl-prep',
    slug: 'integrated-writing-synthesis',
    title: '2026 Writing II: Write an Email (7 Menit, 3 Komunikatif Goal) & Academic Discussion (10 Menit)',
    order: 7,
    summary:
      'Kuasai dua tugas penulisan produktif TOEFL iBT 2026: menyusun email kampus/akademik 3-poin yang sopan dan tuntas dalam 7 menit, serta menulis kontribusi tajam Write for an Academic Discussion dalam 10 menit.',
    readTimeMin: 13,
    difficulty: 'TOEFL Band 5.0+',
    objectives: [
      'Menyelesaikan Write an Email dalam 7 menit (~90-120 kata) dengan menuntaskan ketiga bullet instruksi dan kesantunan pragmatis.',
      'Menulis respons Academic Discussion 10 menit (~115-145 kata) berstruktur Concession + Direct Claim + New Analytical Angle + Example.',
      'Menggunakan matriks Reporting Verbs dan daftar audit 90 detik terakhir untuk mengunci skor Band 5.5-6.0.',
    ],
    sections: [
      {
        id: 'sec-toefl-7-1',
        title: '1. Cetak Biru `Write an Email` (7 Menit · 3 Tujuan Komunikatif Wajib)',
        badge: '7-Minute Email',
        content: `Pada tugas **Write an Email**, Anda diberi skenario kampus atau profesional (misalnya mengabari dosen pembimbing bahwa narasumber tamu terlambat, meminta izin akses arsip, atau mengusulkan perbaikan jadwal lab) beserta **3 bullet tujuan komunikatif** yang wajib dipenuhi seluruhnya.

**Arsitektur 4-Blok Presisi (Target 90 - 125 Kata | 1 mnt baca + 5 mnt ketik + 1 mnt cek):**
1. **Salam & Kalimat Tujuan Langsung**:
   *Dear Professor Lin,* / *Dear Campus Housing Team,*
   *I am writing regarding [topik spesifik skenario]...*
2. **Pemenuhan Bullet 1 & Bullet 2 (Konteks + Alasan/Detail Spesifik)**:
   Jawab dua poin pertama dengan detail konkret yang logis sesuai skenario (jangan menyalin bulat-bulat kalimat soal; parafrasekan!).
3. **Pemenuhan Bullet 3 (Permintaan / Usulan Tindak Lanjut Sopan)**:
   Gunakan *polite indirect framing*:
   - *Would it be possible to reschedule our review session for Wednesday afternoon?*
   - *I would greatly appreciate it if you could confirm whether digital scans are permitted.*
4. **Penutup Profesional**:
   *Thank you very much for your time and guidance. Sincerely, [Nama].*

### Referensi Cepat Register Email & Surat (TOEFL 2026 Write an Email & IELTS GT Letter):
| Elemen Korespondensi | Register Formal (Dosen, Dekan, Editor, Institusi) | Register Semi-Formal (Rekan Kerja, Teman Sekelas, Koordinator Klub) |
|---|---|---|
| **Pembuka (*Opening*)** | *Dear Professor Lin,* / *Dear Sir or Madam,* / *Dear Admissions Committee,* | *Dear Nadia,* / *Hi Alex,* / *Hello Campus Lab Team,* |
| **Kalimat Tujuan** | *I am writing to inquire about...* / *I am writing regarding...* | *I'm writing to let you know about...* / *I wanted to follow up on...* |
| **Permintaan Sopan (*Polite Requests*)** | *I would appreciate it if you could + V1...* / *Would it be possible to + V1...?* | *Could you + V1...?* / *Would you mind + V-ing...?* |
| **Penutup (*Closing*)** | *Sincerely,* / *Kind regards,* / *Yours faithfully,* (bila nama penerima tidak diketahui) | *Best regards,* / *Warm regards,* / *Thanks again,* |
| **Kontras Sapaan Malam (Email/Sesi Daring)** | **Sapaan saat bertemu/membuka:** *Good evening, Professor...* | **Hanya perpisahan malam/sebelum tidur:** *Good night!* (JANGAN dipakai sebagai pembuka email atau sapaan awal!) |`,
        ruleBox: {
          formula:
            'Write an Email (7 Mnt): Salam Formal -> Kalimat Tujuan -> Bullet 1 & 2 (Detail Jelas) -> Bullet 3 (Permintaan Sopan: Could you / Would you mind + V-ing / I would appreciate it if...) -> Penutup',
          explanation:
            'Melewatkan satu saja dari 3 bullet instruksi atau memakai nada memerintah kasar ("Send me the file today") langsung memotong skor Task Completion dan Register.',
        },
      },
      {
        id: 'sec-toefl-7-2',
        title: '2. Formula `Write for an Academic Discussion` (10 Menit · ~115-145 Kata)',
        badge: '10-Minute Discussion',
        content: `Pada **Academic Discussion**, seorang profesor mengajukan pertanyaan kebijakan/keilmuan lalu dua mahasiswa (*Student A* & *Student B*) menuliskan pendapat berbeda. Tugas Anda dalam **10 menit** bukan merangkum perdebatan mereka, melainkan **menyumbang argumen baru yang memajukan diskusi**!

**Cetak Biru 4-Gerak Menuju Band 6.0 (1.5 mnt baca + 7 mnt ketik + 1.5 mnt audit):**
1. **Concession / Engagement + Direct Stance (1 kalimat)**:
   Sebut poin salah satu rekan dengan verba pelaporan presisi lalu nyatakan posisi Anda secara tegas:
   *While Elena **raises a valid concern regarding** upfront installation costs, I **contend that** municipalities should prioritize rooftop solar mandates on new commercial buildings.*
2. **Fresh Analytical Angle (1-2 kalimat - JANGAN mengulang alasan teman!)**:
   Perkenalkan dimensi dampak yang **belum disentuh** kedua mahasiswa (misal jika mereka membahas biaya dan estetika, Anda angkat **stabilitas beban jaringan listrik saat gelombang panas siang hari**).
3. **Concrete Mechanism / Real-World Example (2 kalimat)**:
   Jelaskan rantai sebab-akibat spesifik atau contoh terapan yang terukur.
4. **Crisp Synthesis Line (1 kalimat)**:
   Ikat kembali dampak tersebut ke pertanyaan profesor.`,
        callout: {
          type: 'exam-tip',
          title: 'Test Tip: Matriks Reporting Verbs agar Tidak Patchwriting',
          text: 'Hindari menulis "I agree with Paul because Paul says..." Gunakan verba pelaporan bernuansa: acknowledges, points out, highlights (netral/setuju) atau overlooks, underestimates, assumes (saat mengkritisi kelemahan argumen rekan).',
        },
      },
      {
        id: 'sec-toefl-7-3',
        title: '3. Audit 90 Detik Terakhir: Penjaga Skor `e-rater` & Penilai Manusia',
        badge: '90-Second Audit',
        content: `Mesin penilai sintaksis maupun penilai manusia sangat peka terhadap kesalahan berulang pada kalimat menengah. Gunakan 90 detik terakhir untuk memeriksa 4 titik rawan berikut:

- ❌ *Although mandatory internships build practical skills, **but** unpaid placements disadvantage low-income students.* -> ✅ *Although mandatory internships build practical skills, unpaid placements disadvantage low-income students.*
- ❌ *I look forward to **hear** your thoughts on this proposal.* -> ✅ *I look forward to **hearing** your thoughts on this proposal.* (*look forward to* + Gerund \`V-ing\`).
- ❌ *Each of the participating universities **receive** shared laboratory access.* -> ✅ *Each of the participating universities **receives** shared laboratory access.*
- ❌ Memakai kontraksi santai (*don't, won't, gonna, a lot of*) di diskusi akademik -> ✅ Gunakan register tertulis rapi (*do not, will not, a substantial proportion of*).`,
        examples: [
          {
            sentence:
              'While Marcus rightly highlights the convenience of automated translation tools, he overlooks how sustained language study sharpens cross-cultural judgment in high-stakes negotiations.',
            translation:
              'Meskipun Marcus dengan tepat menyoroti kepraktisan alat penerjemah otomatis, ia melewatkan bagaimana studi bahasa berkelanjutan mempertajam kepekaan lintas budaya dalam negosiasi berisiko tinggi.',
            explanation:
              'Kalimat pembuka Academic Discussion ideal: mengakui argumen rekan ("rightly highlights"), menunjukkan celah ("overlooks"), dan langsung membuka sudut pandang baru.',
            isCorrect: true,
          },
        ],
      },
    ],
    keyTakeaways: [
      'Pada Write an Email, cek ulang ketiga bullet instruksi sebelum menekan lanjut dan gunakan kalimat permohonan sopan.',
      'Pada Academic Discussion, sumbangkan satu dimensi argumen yang benar-benar baru alih-alih memparafrase alasan mahasiswa A/B.',
      'Sisakan 60-90 detik terakhir untuk menyapu bersih double conjunction, salah SVA, kontraksi informal, dan salah ketik.',
    ],
    prevLessonId: 'toefl-06',
    nextLessonId: 'toefl-08',
  },
  {
    id: 'toefl-08',
    trackId: 'toefl-prep',
    slug: 'toefl-speaking-tasks-mastery',
    title: '2026 Speaking: Listen and Repeat (7 Level Chunking) & Take an Interview (4 x 45 Detik Zero-Prep)',
    order: 8,
    summary:
      'Taklukkan seksi tercepat TOEFL iBT 2026 (~8 menit): menguasai 7 tangga kompleksitas Listen and Repeat dengan fonologis chunking serta merespons 4 pertanyaan beruntun Take an Interview secara spontan tanpa jeda persiapan.',
    readTimeMin: 12,
    difficulty: 'TOEFL Band 5.0+',
    objectives: [
      'Menahan kalimat panjang pada Listen and Repeat di memori kerja menggunakan pemenggalan 3-4 thought chunks dan konsonan akhir utuh.',
      'Menjawab 4 pertanyaan berjenjang Take an Interview (45 detik per butir, zero prep) dengan kerangka Direct Claim + Because + 2 Pillars.',
      'Menerapkan daftar periksa mandiri 10-poin (Delivery, Language Use, Topic Development) untuk menembus Band 5.5-6.0.',
    ],
    sections: [
      {
        id: 'sec-toefl-8-1',
        title: '1. `Listen and Repeat` (7 Kalimat Bertingkat): Memori Frasa & Akhiran Gramatikal',
        badge: 'Listen & Repeat',
        content: `Pada tugas **Listen and Repeat**, Anda mendengar **7 kalimat kampus/akademik** yang meningkat bertahap dari pendek (~6-8 kata di nomor 1-2) hingga kompleks multi-klausa (~16-22 kata di nomor 6-7), lalu langsung mengulanginya secara verbatim.

**Mengapa Menghafal Kata Lepas Pasti Gagal di Nomor 5-7?**
Memori kerja manusia hanya menampung sekitar 4 unit informasi sekaligus. Jika Anda menghafal 18 kata satu per satu, awal kalimat akan terhapus sebelum akhir kalimat selesai. Rahasianya adalah mengikatnya menjadi **3 hingga 4 Blok Makna (*Syntactic Chunks*)**:

| Tangga Kesulitan | Contoh Kalimat Audio | Pengikatan 3-4 Blok Memori (*Chunking*) |
|---|---|---|
| **Level Awal (No. 1-2)** | *"Please leave your lab goggles in the storage bin."* | \`[Please leave your lab goggles]\` + \`[in the storage bin]\` |
| **Level Menengah (No. 3-5)** | *"Students presenting posters on Friday should upload their final PDFs by noon."* | \`[Students presenting posters on Friday]\` + \`[should upload their final PDFs]\` + \`[by noon]\` |
| **Level Puncak (No. 6-7)** | *"Had the botany department secured the grant earlier, field sampling would have begun in April."* | \`[Had the botany department]\` + \`[secured the grant earlier,]\` + \`[field sampling would have begun]\` + \`[in April]\` |

**3 Titik Rawan Pengurangan Skor Penutur Indonesia:**
1. **Akhiran \`-s / -es\` dan \`-ed\`**: Jangan menelan bunyi \`/s, z, t, d/\` pada *posters, secured, grants, asked*.
2. **Kata Fungsi Lemah (*Weak Forms*)**: Dengarkan jeli artikel *a/the*, preposisi *of/to/for*, dan kata bantu *have been* yang diucapkan cepat dan lirih.
3. **Tekanan Kata & Irama**: Pertahankan kata kunci yang ditekan pembicara asli tanpa terputus-putus.`,
        ruleBox: {
          formula:
            'Listen & Repeat = Rekonstruksi Makna (3-4 Chunks) + Jaga Kata Fungsi Lemah (a/the/of/have) + Kunci Akhiran Konsonan (-s / -ed)',
          explanation:
            'Memahami arti kalimat saat mendengar secara otomatis mengunci tata bahasanya di memori Anda sehingga kata fungsi kecil tidak tercecer.',
        },
      },
      {
        id: 'sec-toefl-8-2',
        title: '2. `Take an Interview` (4 x 45 Detik *Zero-Prep*): Eskalasi 4 Pertanyaan',
        badge: 'Zero-Prep Interview',
        content: `Pada **Take an Interview**, pewawancara di layar mengajukan **4 pertanyaan berturut-turut pada satu tema yang sama**, masing-masing diberi waktu jawab **45 detik TANPA waktu persiapan terpisah** (*zero prep time*). Keempat pertanyaan bergerak dari konkret ke abstrak:

1. **Q1 (Kebiasaan / Pengalaman Pribadi)**: *"How do you usually stay organized when managing multiple deadlines?"*
2. **Q2 (Preferensi / Perbandingan Praktis)**: *"Do you prefer working on group assignments in person or online, and why?"*
3. **Q3 (Kebijakan Kampus / Organisasi)**: *"Should universities grade students partly on peer collaboration? Explain your view."*
4. **Q4 (Dampak Masyarakat / Masa Depan Luas)**: *"In the coming decade, how might remote collaboration change what employers value most?"*

**Kerangka Cepat 45 Detik ( Sekitar 95 - 115 Kata ):**
- **Detik 0 - 7 (*Direct Opening Claim*)**: Buka tanpa ragu menggunakan jembatan 2 detik alami (*"Well, in my experience, I rely heavily on..."* atau *"Honestly, I believe universities should..."*).
- **Detik 7 - 25 (*Reason 1 + Micro-Detail*)**: Berikan alasan utama dengan *because* diikuti rincian nyata.
- **Detik 25 - 42 (*Reason 2 / Concrete Example + Wrap*)**: Tambahkan sudut kedua (*"Beyond that..." / "For instance, last term..."*) dan tutup kalimat dengan tuntas sebelum detik ke-45.`,
        callout: {
          type: 'tip',
          title: 'Study Tip: Gunakan Natural Verbal Bridges & Quick Self-Repair',
          text: 'Jika butuh 1.5 detik berpikir karena tanpa prep time, JANGAN diam membisu (dead air) dan jangan menggumam "uhhh". Gunakan pembuka alami: "That\'s an interesting question - off the top of my head, I\'d say..." Jika selip tata bahasa, ralat singkat dengan "I mean," lalu terus melaju!',
        },
      },
      {
        id: 'sec-toefl-8-3',
        title: '3. Daftar Periksa Mandiri 10-Poin (*SpeechRater & Human Rater Alignment*)',
        badge: '10-Point Checklist',
        content: `Gunakan 10 indikator resmi berikut setiap kali mengevaluasi rekaman latihan Anda di Speaking Studio:

**A. Delivery (Kejelasan & Aliran Suara):**
1. Kecepatan bicara stabil (~130-155 kata/menit) tanpa keheningan panjang >2 detik.
2. Pemenggalan frasa jatuh di batas klausa yang wajar, bukan di tengah frasa benda.
3. Konsonan akhir dan tekanan suku kata (*aca-DEM-ic* vs *a-CAD-e-my*) terdengar jernih.

**B. Language Use (Tata Bahasa & Kosakata):**
4. Subjek-verba dan tense konsisten saat bercerita pengalaman lampau vs argumen umum.
5. Menggunakan minimal 1-2 kalimat kompleks (*because, although, which, if*) per respons 45 detik.
6. Kosakata spesifik topik, bukan mengulang kata kabur *good, bad, thing, nice*.

**C. Topic Development (Ketuntasan & Koherensi):**
7. Menjawab langsung inti pertanyaan di kalimat pertama.
8. Menyertakan alasan logis yang jelas hubungannya dengan klaim pembuka.
9. Memberikan contoh konkret (untuk Q1-Q2) atau dampak terukur (untuk Q3-Q4).
10. Menutup ide dengan kalimat utuh sebelum mikrofon berhenti merekam.`,
        examples: [
          {
            sentence:
              'Honestly, I strongly favor hybrid workshops over purely recorded lectures because live breakout sessions push students to test their understanding immediately. Last semester, for instance, explaining a statistical model to two lab partners revealed a gap in my own notes right away.',
            translation:
              'Sejujurnya, saya sangat memilih lokakarya hibrida dibanding rekaman kuliah semata karena sesi diskusi langsung mendorong mahasiswa menguji pemahaman seketika. Semester lalu, misalnya, menjelaskan model statistik kepada dua rekan lab langsung menyingkap celah pada catatan saya sendiri.',
            explanation:
              'Respons ~42 kata yang mengunci klaim langsung, kausalitas "because", dan contoh nyata dalam 18 detik pertama dengan kohesi mulus.',
            isCorrect: true,
          },
        ],
      },
    ],
    keyTakeaways: [
      'Pada Listen and Repeat, ikat kalimat panjang menjadi 3-4 blok makna dan jaga bunyi akhir -s/-ed serta kata fungsi pendek.',
      'Pada Take an Interview (4 x 45 detik zero-prep), buka langsung di 5 detik pertama lalu dukung dengan alasan + contoh/mekanisme.',
      'Latih transisi dari pengalaman pribadi (Q1-Q2) menuju analisis kebijakan dan masyarakat luas (Q3-Q4) tanpa jeda hening panjang.',
    ],
    prevLessonId: 'toefl-07',
  },
];

export const toeflExercises: Record<string, Exercise[]> = {
  'toefl-01': [
    {
      id: 'ex-toefl01-1',
      lessonId: 'toefl-01',
      type: 'multiple-choice',
      title: 'Mekanisme Multistage Adaptive & Plafon Skor Module 2',
      instruction: 'Pilih analisis yang paling akurat mengenai dampak performa Module 1 pada TOEFL iBT 2026.',
      question:
        'Apa konsekuensi utama apabila seorang peserta mengerjakan Module 1 Reading secara tergesa-gesa sehingga diarahkan sistem ke Lower Module 2?',
      options: [
        {
          id: 'a',
          text: 'Peserta tetap bisa meraih Band 6.0 asalkan menjawab benar 100% butir soal pada Lower Module 2.',
          explanation: 'Salah: jalur Lower Module 2 memiliki batas plafon skor maksimal sehingga tidak membuka akses ke Band 4.5-6.0.',
        },
        {
          id: 'b',
          text: 'Peserta otomatis diminta mengulang esai independen 30 menit sebagai tugas penyeimbang nilai.',
          explanation: 'Salah: esai independen 30 menit sudah dihapus dari format resmi 2026, dan Writing tidak menambal plafon Reading.',
        },
        {
          id: 'c',
          text: 'Skor seksi tersebut dibatasi maksimal di kisaran Band 4.0 (setara 85 pada skala transisi 0-120), karena butir bernilai Band 4.5-6.0 hanya berada di Upper Module 2.',
          explanation: 'Tepat! Ketelitian pada Module 1 sangat krusial untuk membuka gerbang Upper Module 2 menuju Band 4.5-6.0.',
        },
        {
          id: 'd',
          text: 'Sistem akan mengubah format tes menjadi TOEFL ITP skala 310-677 secara otomatis.',
          explanation: 'Salah: TOEFL ITP adalah ujian institusional terpisah, bukan cabang adaptif dari TOEFL iBT.',
        },
      ],
      correctAnswerId: 'c',
      points: 10,
    },
    {
      id: 'ex-toefl01-2',
      lessonId: 'toefl-01',
      type: 'multiple-choice',
      title: 'Konkordansi Resmi Band 1.0-6.0, Skor 0-120, & CEFR',
      instruction: 'Gunakan pemetaan konkordansi resmi untuk menentukan target skor yang tepat.',
      question:
        'Sebuah program magister luar negeri mensyaratkan minimal level CEFR C1 atau skor transisi minimal 95 pada TOEFL iBT. Berapakah target Band minimal yang harus dicapai pada skala 1.0-6.0?',
      options: [
        {
          id: 'a',
          text: 'Minimal Band 5.0 (setara rentang skor transisi 95-106 pada level CEFR C1).',
          explanation: 'Tepat! Band 5.0 memetakan langsung ke skor transisi 95-106 dan jenjang kemahiran CEFR C1.',
        },
        {
          id: 'b',
          text: 'Cukup Band 4.0 karena Band 4.0 sudah mencakup skor 95 hingga 105.',
          explanation: 'Salah: Band 4.0 berada pada rentang skor transisi 72-85 (level CEFR B2).',
        },
        {
          id: 'c',
          text: 'Minimal Band 3.5 karena skala baru hanya berjalan dari 1.0 sampai 4.0.',
          explanation: 'Salah: skala resmi berjalan hingga Band 6.0, dan Band 3.5 setara 58-71 (CEFR B1).',
        },
        {
          id: 'd',
          text: 'Wajib Band 6.0 penuh karena skor di bawah 114 masih tergolong CEFR B1.',
          explanation: 'Salah: Band 6.0 (114-120) adalah level C2; jenjang C1 dimulai sejak Band 5.0 (95-106) dan Band 5.5 (107-113).',
        },
      ],
      correctAnswerId: 'a',
      points: 10,
    },
    {
      id: 'ex-toefl01-3',
      lessonId: 'toefl-01',
      type: 'matching',
      title: 'Pemetaan Tugas Baru 4 Seksi TOEFL iBT 2026',
      instruction: 'Pasangkan setiap seksi TOEFL iBT 2026 dengan kombinasi tugas resminya.',
      pairs: [
        { id: 'tf1m1', left: 'Reading (~30 mnt, Adaptive)', right: 'Complete the Words, Read in Daily Life, & Academic Passage' },
        { id: 'tf1m2', left: 'Listening (~29 mnt, Adaptive)', right: 'Choose a Response, Announcements, Conversations, & Academic Talks' },
        { id: 'tf1m3', left: 'Writing (~23 mnt)', right: 'Build a Sentence, Write an Email (7 mnt), & Academic Discussion (10 mnt)' },
        { id: 'tf1m4', left: 'Speaking (~8 mnt)', right: 'Listen and Repeat (7 butir) & Take an Interview (4 x 45 detik)' },
      ],
      explanation: 'Mengetahui anatomi persis setiap seksi menghindarkan Anda dari kejutan format di hari ujian.',
      points: 15,
    },
    {
      id: 'ex-toefl01-4',
      lessonId: 'toefl-01',
      type: 'fill-blank',
      title: 'Batas Atas Konkordansi Band 5.5 (C1 High)',
      instruction: 'Lengkapi rentang skor transisi untuk Band 5.5 berdasarkan tabel konkordansi resmi.',
      sentence:
        'Pada laporan skor masa transisi, Band 5.5 (CEFR C1 Advanced High) berkorelasi dengan rentang skor 107 hingga [___] pada skala 0-120.',
      targets: [{ index: 0, correctAnswers: ['113'], hint: 'Satu poin tepat di bawah batas bawah Band 6.0 (114)' }],
      wordBank: ['113', '106', '120', '94'],
      explanation: 'Band 5.0 mencakup 95-106, Band 5.5 mencakup 107-113, dan Band 6.0 mencakup 114-120.',
      points: 10,
    },
  ],
  'toefl-02': [
    {
      id: 'ex-toefl02-1',
      lessonId: 'toefl-02',
      type: 'multiple-choice',
      title: 'Complete the Words: Morfologi Kelas Kata & Tense Lampau',
      instruction: 'Analisis kalimat pembuka utuh dan slot klausa kedua untuk melengkapi kata terpotong secara tepat.',
      contextSnippet:
        'In 1884, international delegates gathered in Washington to standardize global timekeeping. Prior to that agreement, individual railway companies main[______] separate local clocks across neighbouring towns.',
      question: 'Bentuk kata utuh manakah yang paling tepat untuk melengkapi "main[______]"?',
      options: [
        {
          id: 'a',
          text: 'maintenance',
          explanation: 'Salah: subjek "individual railway companies" belum memiliki finite verb, sehingga tidak boleh diisi kata benda.',
        },
        {
          id: 'b',
          text: 'maintaining',
          explanation: 'Salah: V-ing tanpa kata bantu be tidak dapat berfungsi sebagai kata kerja utama klausa.',
        },
        {
          id: 'c',
          text: 'maintains',
          explanation: 'Salah ganda: subjeknya jamak ("companies") dan latar waktunya lampau ("Prior to that agreement" di tahun 1884).',
        },
        {
          id: 'd',
          text: 'maintained',
          explanation: 'Tepat! Berfungsi sebagai finite verb bentuk Past Simple yang selaras dengan penanda lampau 1884 dan "Prior to that agreement".',
        },
      ],
      correctAnswerId: 'd',
      points: 10,
    },
    {
      id: 'ex-toefl02-2',
      lessonId: 'toefl-02',
      type: 'multiple-choice',
      title: 'Read in Daily Life: Memindai Syarat & Pembebasan Biaya',
      instruction: 'Baca email administrasi perpustakaan kampus di bawah ini dan pilih kesimpulan yang didukung teks.',
      contextSnippet:
        'Subject: Interlibrary Loan Pickup Notice - Dear Takeshi, The microfilm reel you requested from Northern State Archive has arrived at Desk 2. Items are held for five business days at no cost; however, fragile archival reels cannot leave the third-floor reading room unless accompanied by a signed faculty release.',
      question: 'Apa yang harus dilakukan Takeshi jika ia hanya ingin membaca mikrofilm tersebut di ruang baca lantai tiga besok siang?',
      options: [
        {
          id: 'a',
          text: 'Membayar biaya penyimpanan harian sebelum mengambil gulungan mikrofilm di Meja 2.',
          explanation: 'Salah: penyimpanan selama 5 hari kerja tidak dikenakan biaya ("at no cost").',
        },
        {
          id: 'b',
          text: 'Cukup mengambilnya di Meja 2 dalam waktu lima hari kerja tanpa perlu surat izin dosen, karena surat izin hanya wajib bila dibawa keluar ruang baca lantai tiga.',
          explanation: 'Tepat! Pengecualian "cannot leave the third-floor reading room unless..." berarti pemakaian di dalam ruang baca tersebut tidak memerlukan surat rilis dosen.',
        },
        {
          id: 'c',
          text: 'Meminta tanda tangan dosen terlebih dahulu bahkan untuk sekadar melihat gulungan di Meja 2.',
          explanation: 'Salah: syarat tanda tangan hanya berlaku jika gulungan dibawa keluar dari ruang baca lantai tiga.',
        },
        {
          id: 'd',
          text: 'Mengembalikan mikrofilm langsung ke Northern State Archive sendiri sebelum lima hari.',
          explanation: 'Salah: lima hari kerja adalah batas waktu penahanan pengambilan (pickup hold) di Meja 2.',
        },
      ],
      correctAnswerId: 'b',
      points: 15,
    },
    {
      id: 'ex-toefl02-3',
      lessonId: 'toefl-02',
      type: 'fill-blank',
      title: 'C-Test Kata Fungsi Pengikat Klausa Kontras',
      instruction: 'Ketik sisa huruf kata penghubung kontras yang terpotong pada paragraf C-Test berikut.',
      sentence:
        'Shallow coral reefs rely heavily on sunlight for photosynthesis; how[___], deep-water cold corals thrive in total darkness by filtering drifting organic particles.',
      targets: [{ index: 0, correctAnswers: ['ever', 'however'], hint: 'Kata penghubung kontras setelah titik koma (; how___,)' }],
      wordBank: ['ever', 'beit', 'soever', 'much'],
      explanation: 'Tanda baca titik koma diikuti koma ("; how[ever],") dan kontras sinar matahari vs kegelapan total mengunci kata penghubung "however".',
      points: 10,
    },
    {
      id: 'ex-toefl02-4',
      lessonId: 'toefl-02',
      type: 'matching',
      title: 'Prediksi Kelas Kata dari Posisi Slot Klausa',
      instruction: 'Pasangkan pola slot kalimat dengan kelas kata yang wajib mengisi bagian rumpang.',
      pairs: [
        { id: 'tf2m1', left: 'produced a dramatic [___] in yield', right: 'Singular Noun (misal: reduction / increase) setelah "a + Adjective"' },
        { id: 'tf2m2', left: 'the samples were [___] sealed', right: 'Adverb (-ly, misal: carefully) di antara "were" dan Past Participle' },
        { id: 'tf2m3', left: 'a highly [___] membrane', right: 'Adjective (misal: permeable / durable) setelah adverbia "highly" sebelum Noun' },
        { id: 'tf2m4', left: 'researchers have [___] three stages', right: 'Past Participle V3 (misal: identified) setelah auxiliary "have"' },
      ],
      explanation: 'Membaca kerangka sintaksis di kiri-kanan kata terpotong memangkas waktu pengerjaan C-Test secara drastis.',
      points: 15,
    },
  ],
  'toefl-03': [
    {
      id: 'ex-toefl03-1',
      lessonId: 'toefl-03',
      type: 'multiple-choice',
      title: 'Rhetorical Purpose: "Why does the author mention X?"',
      instruction: 'Baca kutipan Academic Passage berikut lalu tentukan tujuan retoris penulis menyebutkan "desert beetles".',
      contextSnippet:
        'Engineers designing water-harvesting meshes rarely invent mechanisms from scratch; instead, they frequently adapt micro-structures refined by arid-zone organisms over millennia. Namib desert beetles, for instance, tilt their textured wing covers into morning coastal fog so microscopic hydrophilic bumps condense airborne droplets directly into their mouths.',
      question: 'Why does the author mention "Namib desert beetles" in the passage?',
      options: [
        {
          id: 'a',
          text: 'To illustrate how engineers draw inspiration from biological adaptations evolved in dry environments.',
          explanation: 'Tepat! Penanda "for instance" mengaitkan kumbang gurun langsung ke klaim kalimat sebelumnya ("adapt micro-structures refined by arid-zone organisms").',
        },
        {
          id: 'b',
          text: 'To argue that coastal fog contains more freshwater than underground desert aquifers.',
          explanation: 'Salah: kutipan ini sama sekali tidak membandingkan volume kabut pantai dengan akuifer bawah tanah.',
        },
        {
          id: 'c',
          text: 'To explain why synthetic meshes corrode rapidly in humid coastal climates.',
          explanation: 'Salah: tidak ada pembahasan korosi jaring sintetis di dalam paragraf.',
        },
        {
          id: 'd',
          text: 'To prove that insects are the only animals capable of surviving in the Namib Desert.',
          explanation: 'Salah: jebakan kata ekstrem "the only animals" yang tidak pernah diklaim penulis.',
        },
      ],
      correctAnswerId: 'a',
      points: 15,
    },
    {
      id: 'ex-toefl03-2',
      lessonId: 'toefl-03',
      type: 'multiple-choice',
      title: 'Sentence Insertion [A]-[D] dengan Kait Demonstratif',
      instruction: 'Tentukan kotak [A], [B], [C], atau [D] yang paling tepat untuk menyisipkan kalimat target.',
      contextSnippet:
        '[A] Traditional masonry bridges expand during summer heat and contract sharply in winter frost. [B] Early builders countered thermal cracking by leaving narrow gaps filled with compressible pitch between stone arches. [C] Modern highway viaducts rely on interlocked steel finger joints to absorb similar seasonal movement across much longer spans. [D]',
      question:
        'Kalimat sisipan: "Without such flexible seams, repeated seasonal stress would quickly fracture rigid mortar." Di manakah kalimat ini harus ditempatkan?',
      options: [
        {
          id: 'a',
          text: 'Posisi [A], sebagai kalimat pembuka sebelum jembatan batu diperkenalkan.',
          explanation: 'Salah: frasa rujukan "such flexible seams" belum memiliki anteseden apa pun jika ditaruh di awal paragraf.',
        },
        {
          id: 'b',
          text: 'Posisi [B], tepat sebelum pembangun kuno disebutkan.',
          explanation: 'Salah: kalimat pertama baru menjelaskan pemuaian-penyusutan suhu, belum menyebut "seams / celah lentur".',
        },
        {
          id: 'c',
          text: 'Posisi [D], di paling akhir setelah sambungan baja jembatan raya modern.',
          explanation: 'Salah: kalimat sisipan spesifik membahas hancurnya "rigid mortar" (adukan semen batu kuno), bukan jembatan baja modern.',
        },
        {
          id: 'd',
          text: 'Posisi [C], tepat sesudah kalimat yang memperkenalkan "narrow gaps filled with compressible pitch between stone arches".',
          explanation: 'Tepat! "such flexible seams" merujuk langsung ke "narrow gaps filled with compressible pitch", sekaligus menjelaskan dampak pada "rigid mortar" batu sebelum beralih ke jembatan modern.',
        },
      ],
      correctAnswerId: 'd',
      points: 15,
    },
    {
      id: 'ex-toefl03-3',
      lessonId: 'toefl-03',
      type: 'matching',
      title: 'Matriks Identifikasi & Eksekusi Soal Academic Passage',
      instruction: 'Pasangkan tipe soal Academic Passage dengan langkah penyelesaian intinya.',
      pairs: [
        { id: 'tf3m1', left: 'Negative Factual (EXCEPT / NOT)', right: 'Verifikasi 3 opsi yang terbukti ada di teks, lalu pilih 1 opsi yang kontradiktif/absen' },
        { id: 'tf3m2', left: 'Rhetorical Purpose', right: 'Baca kalimat klaim tepat SEBELUM istilah/contoh yang ditanyakan muncul' },
        { id: 'tf3m3', left: 'Inference Question', right: 'Ambil simpulan 1 langkah logis yang wajib benar dari fakta teks tanpa spekulasi luar' },
        { id: 'tf3m4', left: 'Prose Summary', right: 'Singkirkan contoh mikro 1 kalimat dan pilih gagasan utama tingkat paragraf' },
      ],
      explanation: 'Disiplin mengikuti matriks 3-langkah menjaga kecepatan stabil di bawah 90 detik per butir.',
      points: 15,
    },
    {
      id: 'ex-toefl03-4',
      lessonId: 'toefl-03',
      type: 'fill-blank',
      title: 'Vocabulary in Context: Makna Akademik Kontekstual',
      instruction:
        'Kutipan: "Although early sonar maps depicted the abyssal plain as featureless, autonomous submersibles later revealed rugged volcanic ridges." Pilih sinonim paling tepat:',
      sentence: 'Kata "featureless" dalam konteks kontras dengan "rugged volcanic ridges" paling dekat maknanya dengan [___].',
      targets: [{ index: 0, correctAnswers: ['flat and uniform', 'smooth', 'uniform'], hint: 'Lawan langsung dari bergerigi/berbukit terjal (rugged ridges)' }],
      wordBank: ['flat and uniform', 'unimportant', 'unexplored', 'turbulent'],
      explanation: 'Klausa kontras "Although... featureless, ... later revealed rugged volcanic ridges" menunjukkan "featureless" berarti datar dan seragam tanpa tonjolan bentuk muka bumi.',
      points: 10,
    },
  ],
  'toefl-04': [
    {
      id: 'ex-toefl04-1',
      lessonId: 'toefl-04',
      type: 'multiple-choice',
      title: 'Listen & Choose a Response: Jebakan Negative Comparative & Wish',
      instruction: 'Pilih respons yang paling tepat secara pragmatis terhadap ujaran mahasiswa berikut.',
      contextSnippet:
        'Audio Speaker: "I wish I hadn\'t waited until midterms to join the biochemistry study group - their review sheets couldn\'t be clearer!"',
      question: 'Respons lawan bicara manakah yang paling alami dan selaras dengan makna ucapan di atas?',
      options: [
        {
          id: 'a',
          text: 'Yeah, it is frustrating when review sheets are so confusing to read.',
          explanation: 'Salah fatal: "couldn\'t be clearer" berarti luar biasa jelas (superlatif positif), bukan membingungkan!',
        },
        {
          id: 'b',
          text: 'At least you\'re in it now, so you\'ll have those notes well ahead of the final exam.',
          explanation: 'Tepat! Menangkap penyesalan pembicara karena baru bergabung saat UTS ("wish I hadn\'t waited") sekaligus memvalidasi manfaat besar catatan kelompok tersebut untuk UAS.',
        },
        {
          id: 'c',
          text: 'Congratulations on founding the group back in Week 1!',
          explanation: 'Salah: "I wish I hadn\'t waited until midterms" membuktikan ia baru saja bergabung saat UTS, bukan sejak Minggu ke-1.',
        },
        {
          id: 'd',
          text: 'I can lend you my chemistry lab coat after Tuesday.',
          explanation: 'Salah: pengecoh asosiasi kata "chemistry" yang melenceng dari topik kelompok belajar.',
        },
      ],
      correctAnswerId: 'b',
      points: 15,
    },
    {
      id: 'ex-toefl04-2',
      lessonId: 'toefl-04',
      type: 'multiple-choice',
      title: 'Listen & Choose a Response: Penolakan Halus & Sound-Alike Trap',
      instruction: 'Pilih balasan terbaik untuk ujaran rekan laboratorium berikut.',
      contextSnippet:
        'Audio Speaker: "Do you mind covering my Friday morning shift at the greenhouse? My thesis defense was just moved up."',
      question: 'Manakah respons yang paling wajar dalam interaksi kampus?',
      options: [
        {
          id: 'a',
          text: 'The wooden fence around the garden was painted green last spring.',
          explanation: 'Salah: jebakan bunyi mirip/kata ulang ("greenhouse" -> "fence... painted green").',
        },
        {
          id: 'b',
          text: 'Barely anyone defended that policy during the meeting.',
          explanation: 'Salah: jebakan kata mirip ("thesis defense" -> "defended that policy").',
        },
        {
          id: 'c',
          text: 'Not at all - go focus on your presentation, and I\'ll water the seedlings on Friday.',
          explanation: 'Tepat! Perhatikan idiom sopan "Do you mind...?": jawaban setuju membantu adalah "Not at all / Of course not" diikuti dukungan relevan!',
        },
        {
          id: 'd',
          text: 'Yes, I already shifted the heavy pots onto the top shelf.',
          explanation: 'Salah: menyalahartikan kata "shift" (jadwal jaga) menjadi menggeser barang.',
        },
      ],
      correctAnswerId: 'c',
      points: 10,
    },
    {
      id: 'ex-toefl04-3',
      lessonId: 'toefl-04',
      type: 'matching',
      title: 'Dekode Cepat 4 Pola Makna Tersirat Dialog Pendek',
      instruction: 'Pasangkan ujaran lisan dengan terjemahan fakta sebenarnya.',
      pairs: [
        { id: 'tf4m1', left: '"We scarcely had enough seats for the panel."', right: 'Kursi hampir tidak mencukupi (jumlah hadirin nyaris melebihi kapasitas)' },
        { id: 'tf4m2', left: '"Sudden showers aren\'t unusual here in October."', right: 'Hujan mendadak cukup lazim terjadi pada bulan Oktober (double negative)' },
        { id: 'tf4m3', left: '"Had I seen the email, I would\'ve brought the tripod."', right: 'Pembicara tidak membaca email dan tidak membawa tripod' },
        { id: 'tf4m4', left: '"Wait - Prof. Kim DID approve our budget?" (rising pitch)', right: 'Pembicara terkejut karena sebelumnya mengira anggaran ditolak/belum disetujui' },
      ],
      explanation: 'Keempat pola ini diujikan berulang kali untuk membedakan pendengar harfiah dari pendengar pragmatis.',
      points: 15,
    },
    {
      id: 'ex-toefl04-4',
      lessonId: 'toefl-04',
      type: 'fill-blank',
      title: 'Persetujuan pada Pernyataan Negatif',
      instruction: 'Rekan berkata: "I haven\'t heard back from the internship coordinator yet." Lengkapi respons persetujuan yang baku:',
      sentence: '[___] have I - maybe they are announcing the shortlist next Monday.',
      targets: [{ index: 0, correctAnswers: ['Neither', 'Nor'], hint: 'Kata pembuka inversi persetujuan negatif (... have I)' }],
      wordBank: ['Neither', 'So', 'Either', 'Too'],
      explanation: 'Untuk menyetujui kalimat negatif ("haven\'t heard") dengan inversi "... have I", bahasa Inggris wajib memakai "Neither have I" (bukan "So have I").',
      points: 10,
    },
  ],
  'toefl-05': [
    {
      id: 'ex-toefl05-1',
      lessonId: 'toefl-05',
      type: 'multiple-choice',
      title: 'Pragmatic Function: "Why does the professor say this?"',
      instruction: 'Analisis cuplikan konsultasi tugas akhir berikut dan tentukan maksud pragmatis ucapan profesor.',
      contextSnippet:
        'Student: "For my fifteen-page seminar paper, I plan to trace maritime trade across the entire Indian Ocean from the ninth century to the modern container era." Professor: "Hmm... remember that doctoral dissertations have been written on a single port city over just twenty years!"',
      question: 'Why does the professor mention "doctoral dissertations"?',
      options: [
        {
          id: 'a',
          text: 'To encourage the student to apply directly to the university\'s doctoral history program.',
          explanation: 'Salah: profesor tidak sedang membahas pendaftaran S3, melainkan mengevaluasi cakupan makalah 15 halaman.',
        },
        {
          id: 'b',
          text: 'To recommend a specific doctoral thesis that the student must cite in the bibliography.',
          explanation: 'Salah: profesor tidak menyebutkan judul disertasi tertentu untuk dikutip.',
        },
        {
          id: 'c',
          text: 'To praise the student for choosing a topic that nobody has researched before.',
          explanation: 'Salah: profesor justru menunjukkan betapa banyaknya riset mendalam pada cakupan yang jauh lebih kecil.',
        },
        {
          id: 'd',
          text: 'To suggest that the student\'s proposed topic is far too broad for a fifteen-page paper and needs narrowing.',
          explanation: 'Tepat! Kontras antara makalah 15 halaman selama berabad-abad vs disertasi penuh untuk 1 pelabuhan selama 20 tahun merupakan cara halus meminta mahasiswa menyempitkan topik.',
        },
      ],
      correctAnswerId: 'd',
      points: 15,
    },
    {
      id: 'ex-toefl05-2',
      lessonId: 'toefl-05',
      type: 'multiple-choice',
      title: 'Campus Announcement: Menyaring Siapa yang Wajib Bertindak',
      instruction: 'Baca transkrip pengumuman kampus singkat berikut dan tentukan tindakan yang tepat.',
      contextSnippet:
        'Announcement: "Attention all residents of Maple Hall: municipal technicians will be testing water pressure tomorrow between 8:00 a.m. and 11:00 a.m. Cold tap water will remain available on the ground floor, while second- and third-floor suites will experience a complete shutoff. Residents storing temperature-sensitive lab reagents in shared kitchen fridges do not need to relocate them, as electrical circuits are unaffected."',
      question: 'Apa informasi yang akurat berdasarkan pengumuman tersebut?',
      options: [
        {
          id: 'a',
          text: 'Penghuni kamar lantai dua dan tiga tidak akan mendapat aliran air keran sama sekali antara pukul 08.00 hingga 11.00 besok.',
          explanation: 'Tepat! "second- and third-floor suites will experience a complete shutoff" selama pengujian tekanan air pukul 08.00-11.00.',
        },
        {
          id: 'b',
          text: 'Listrik kulkas dapur bersama akan dipadamkan selama tiga jam penuh.',
          explanation: 'Salah: di akhir pengumuman ditegaskan bahwa "electrical circuits are unaffected".',
        },
        {
          id: 'c',
          text: 'Seluruh lantai termasuk lantai dasar kehilangan akses air dingin sejak pukul 08.00 pagi.',
          explanation: 'Salah: air dingin tetap tersedia di lantai dasar ("remain available on the ground floor").',
        },
        {
          id: 'd',
          text: 'Mahasiswa wajib memindahkan seluruh sampel reagen dari kulkas sebelum besok pagi.',
          explanation: 'Salah: pengumuman menyatakan penghuni TIDAK perlu memindahkannya ("do not need to relocate them").',
        },
      ],
      correctAnswerId: 'a',
      points: 10,
    },
    {
      id: 'ex-toefl05-3',
      lessonId: 'toefl-05',
      type: 'fill-blank',
      title: 'Mendeteksi Sinyal Koreksi Teori pada Academic Talk',
      instruction: 'Lengkapi fungsi wacana saat profesor mengucapkan kontras terhadap anggapan buku teks lama.',
      sentence:
        'Ketika profesor berkata "Early ecologists assumed forest fires were purely destructive; however, cone-bearing pines actually require heat to release seeds," kalimat setelah "however" memperkenalkan [___] baru yang mengoreksi asumsi lama.',
      targets: [{ index: 0, correctAnswers: ['bukti ilmiah', 'temuan', 'mekanisme', 'perspektif'], hint: 'Gagasan korektif utama yang hampir pasti ditanyakan soal' }],
      wordBank: ['mekanisme', 'selingan bercanda', 'jadwal ujian', 'daftar pustaka'],
      explanation: 'Pola "Early X assumed...; however, actually..." adalah cetakan soal favorit pada Academic Talks untuk menguji pemahaman pergeseran teori.',
      points: 10,
    },
    {
      id: 'ex-toefl05-4',
      lessonId: 'toefl-05',
      type: 'matching',
      title: 'Simbol Cepat Catatan 2-Kolom Academic Talks',
      instruction: 'Pasangkan sinyal ucapan dosen dengan struktur pencatatan yang paling efisien.',
      pairs: [
        { id: 'tf5m1', left: '"There are three distinct mechanisms behind..."', right: 'Buat 3 baris bernomor (1, 2, 3) untuk soal klasifikasi/detail' },
        { id: 'tf5m2', left: '"Unlike surface currents, deep thermohaline flows..."', right: 'Tarik garis kontras (!=) membandingkan sifat arus permukaan vs arus dalam' },
        { id: 'tf5m3', left: '"Take the 2018 kelp restoration trial, for instance..."', right: 'Tulis di kolom kanan (ex:) dan hubungkan ke klaim teori di kolom kiri' },
        { id: 'tf5m4', left: '"Wait - let me rephrase that more accurately..."', right: 'Coret istilah sebelumnya dan beri tanda bintang (*) pada rumusan koreksinya' },
      ],
      explanation: 'Catatan terstruktur memetakan hubungan ide tanpa membuat Anda sibuk menyalin kalimat utuh.',
      points: 15,
    },
  ],
  'toefl-06': [
    {
      id: 'ex-toefl06-1',
      lessonId: 'toefl-06',
      type: 'multiple-choice',
      title: 'Build a Sentence: Jebakan Embedded Question di Dalam Kalimat Tanya',
      instruction: 'Pilih susunan kata yang 100% gramatikal untuk melengkapi respons dialog pada tugas Build a Sentence.',
      contextSnippet:
        'Speaker 1: "The keynote auditorium looks locked." Speaker 2: "Do you happen to know [___]?"',
      question: 'Susunan kepingan kata manakah yang membentuk kalimat baku tanpa kesalahan inversi ganda?',
      options: [
        {
          id: 'a',
          text: 'when will the event staff unlock the side entrance',
          explanation: 'Salah: inversi "will the event staff" dilarang karena inversi tanya sudah dilakukan oleh "Do you happen to know...?".',
        },
        {
          id: 'b',
          text: 'when does the side entrance unlock the event staff',
          explanation: 'Salah ganda: memakai operator "does" pada embedded clause sekaligus membalik pelaku dan objek.',
        },
        {
          id: 'c',
          text: 'when the event staff will unlock the side entrance',
          explanation: 'Tepat! Setelah "Do you happen to know", klausa objek wajib mengikuti urutan pernyataan: QW (when) + Subject (the event staff) + Verb (will unlock) + Object.',
        },
        {
          id: 'd',
          text: 'the event staff when will unlock the side entrance',
          explanation: 'Salah: konektor noun clause "when" harus berada tepat di awal anak kalimat.',
        },
      ],
      correctAnswerId: 'c',
      points: 15,
    },
    {
      id: 'ex-toefl06-2',
      lessonId: 'toefl-06',
      type: 'multiple-choice',
      title: 'Build a Sentence: Reduced Relative Clause & Adverb Placement',
      instruction: 'Pilih susunan kalimat yang menempatkan frasa partisipel dan adverbia secara tepat.',
      contextSnippet:
        'Speaker 1: "Have the reviewers finished scoring the fellowship applications?" Speaker 2: "Yes - [___]."',
      question: 'Rangkaian kalimat manakah yang memenuhi seluruh kaidah sintaksis bahasa Inggris formal?',
      options: [
        {
          id: 'a',
          text: 'the committee evaluated carefully all proposals submitted before the deadline',
          explanation: 'Salah: adverbia "carefully" tidak boleh diselipkan di antara verba transitif "evaluated" dan objek langsung "all proposals".',
        },
        {
          id: 'b',
          text: 'the committee carefully evaluated all proposals submitted before the deadline',
          explanation: 'Tepat! Adverbia "carefully" mendahului verba transitif dengan bersih, dan reduced passive clause "submitted before the deadline" menempel persis sesudah "all proposals".',
        },
        {
          id: 'c',
          text: 'all proposals were submitted before the deadline carefully evaluated the committee',
          explanation: 'Salah: menghasilkan dua finite verb bertabrakan ("were submitted... evaluated") tanpa konektor dan membalik makna pelaku.',
        },
        {
          id: 'd',
          text: 'submitted before the deadline the committee carefully evaluated all proposals',
          explanation: 'Salah (Dangling Modifier!): menaruh "submitted before the deadline" di depan membuat seolah-olah panitianya yang dikumpulkan sebelum tenggat!',
        },
      ],
      correctAnswerId: 'b',
      points: 15,
    },
    {
      id: 'ex-toefl06-3',
      lessonId: 'toefl-06',
      type: 'fill-blank',
      title: 'Konektor Embedded Yes/No Question',
      instruction: 'Lengkapi kalimat tidak langsung berikut menggunakan konektor klausa nomina yang tepat untuk ketidakpastian ya/tidak.',
      sentence:
        'Before booking the spectrometer, please verify [___] the calibration certificate is still valid for this semester.',
      targets: [{ index: 0, correctAnswers: ['whether', 'if'], hint: 'Konektor klausa nomina untuk pertanyaan tertutup ya/tidak' }],
      wordBank: ['whether', 'that', 'what', 'which'],
      explanation: 'Verba "verify" (memastikan apakah...) membutuhkan konektor ketidakpastian Yes/No yaitu "whether" (atau "if") diikuti Subject + Verb.',
      points: 10,
    },
    {
      id: 'ex-toefl06-4',
      lessonId: 'toefl-06',
      type: 'matching',
      title: 'Pasangan Blok Tak Terpisahkan pada Build a Sentence',
      instruction: 'Pasangkan kerangka kata kerja/sifat dengan pola komplemen wajibnya.',
      pairs: [
        { id: 'tf6m1', left: 'remind / encourage / require', right: '+ Object + to-infinitive (reminded applicants to attach...)' },
        { id: 'tf6m2', left: 'prevent / discourage / prohibit', right: '+ Object + from + V-ing (prevented sediment from entering...)' },
        { id: 'tf6m3', left: 'I have no idea / Could you tell me', right: '+ QW / whether + Subject + Verb (tanpa inversi bantu!)' },
        { id: 'tf6m4', left: 'Noun + V3 Phrase (tanpa who/which)', right: 'Reduced passive adjective clause (data collected in June)' },
      ],
      explanation: 'Menyatukan blok-blok ini lebih dulu mengurangi jumlah kepingan acak menjadi tinggal 3-4 bagian mudah.',
      points: 15,
    },
  ],
  'toefl-07': [
    {
      id: 'ex-toefl07-1',
      lessonId: 'toefl-07',
      type: 'multiple-choice',
      title: 'Write an Email (7 Menit): Kesantunan Pragmatis & Ketuntasan 3 Poin',
      instruction: 'Pilih kalimat permohonan penutup yang paling tepat untuk email kepada Direktur Laboratorium.',
      contextSnippet:
        'Skenario: Anda harus meminta izin menggunakan mikroskop fluoresensi pada hari Sabtu pagi karena sampel jaringan biologis Anda hanya bertahan 24 jam.',
      question: 'Kalimat permintaan manakah yang memiliki register akademik paling tepat untuk meraih skor penuh?',
      options: [
        {
          id: 'a',
          text: 'Given the 24-hour viability window of these tissue samples, would it be possible for me to access the fluorescence microscope for two hours this Saturday morning?',
          explanation: 'Tepat! Mengikat alasan teknis secara ringkas dengan struktur permintaan sopan tak langsung ("would it be possible for me to...") dan durasi jelas.',
        },
        {
          id: 'b',
          text: 'Open the microscopy lab for me this Saturday morning because my samples are going to die soon.',
          explanation: 'Salah: kalimat perintah langsung ("Open...") terdengar menuntut dan kurang sopan untuk korespondensi akademik.',
        },
        {
          id: 'c',
          text: 'Could you tell me why does the laboratory always close on Saturdays when students need it?',
          explanation: 'Salah ganda: bernada menyalahkan sekaligus melanggar tata bahasa embedded question ("why does... close").',
        },
        {
          id: 'd',
          text: 'I want to use the microscope sometime soon if you don\'t mind, thanks a bunch!',
          explanation: 'Salah: terlalu kabur ("sometime soon" tidak menyebut hari Sabtu pagi) dan register penutupnya terlalu kasual ("thanks a bunch!").',
        },
      ],
      correctAnswerId: 'a',
      points: 10,
    },
    {
      id: 'ex-toefl07-2',
      lessonId: 'toefl-07',
      type: 'multiple-choice',
      title: 'Academic Discussion: Menyumbang Sudut Pandang Baru vs Mengulang Rekan',
      instruction: 'Pilih langkah pengembangan terbaik untuk respons 10 menit Anda.',
      contextSnippet:
        'Topik Profesor: "Apakah kota sebaiknya menghapus tarif bus kota (zero-fare buses)?" - Mahasiswa A mendukung karena membantu warga berpenghasilan rendah. Mahasiswa B menolak karena khawatir anggaran perawatan armada terpotong.',
      question: 'Pendekatan manakah yang paling kuat untuk membawa respons Anda menembus Band 5.5-6.0?',
      options: [
        {
          id: 'a',
          text: 'Menyalin argumen Mahasiswa A tentang warga berpenghasilan rendah lalu mengganti beberapa kata sifatnya saja.',
          explanation: 'Salah: patchwriting atas ide rekan tanpa gagasan orisinal menghasilkan skor Topic Development rendah.',
        },
        {
          id: 'b',
          text: 'Menulis dua paragraf umum tentang sejarah penemuan mesin bus tanpa menyebut tarif gratis sama sekali.',
          explanation: 'Salah: melenceng dari pertanyaan kebijakan spesifik yang diajukan profesor.',
        },
        {
          id: 'c',
          text: 'Menyatakan setuju penuh dengan Mahasiswa A sekaligus setuju penuh dengan Mahasiswa B tanpa mengambil pendirian sendiri.',
          explanation: 'Salah: penilai menuntut posisi yang jernih dan didukung alasan koheren.',
        },
        {
          id: 'd',
          text: 'Mengakui kekhawatiran anggaran Mahasiswa B secara singkat, lalu mengambil posisi mendukung dengan sudut baru: penghapusan proses tap tiket mempercepat waktu naik-turun penumpang di halte hingga memangkas waktu tempuh rute sibuk.',
          explanation: 'Tepat! Mengikat diskusi lewat konsesi tajam lalu menyumbang mekanisme operasional baru (kecepatan dwell time di halte) yang belum dibahas kedua mahasiswa.',
        },
      ],
      correctAnswerId: 'd',
      points: 15,
    },
    {
      id: 'ex-toefl07-3',
      lessonId: 'toefl-07',
      type: 'matching',
      title: 'Nuansa Reporting Verbs dalam Diskusi Akademik',
      instruction: 'Pasangkan kata kerja pelaporan dengan nuansa sikap yang ditunjukkannya terhadap argumen rekan.',
      pairs: [
        { id: 'tf7m1', left: 'rightly highlights / persuasively notes', right: 'Mengakui ketepatan poin yang diangkat rekan sebelum memperluas ide' },
        { id: 'tf7m2', left: 'overlooks / underestimates', right: 'Menunjukkan aspek krusial yang terlewat atau diremehkan oleh argumen lawan' },
        { id: 'tf7m3', left: 'assumes without sufficient evidence', right: 'Mengkritisi asumsi rekan yang belum didukung bukti kuat' },
        { id: 'tf7m4', left: 'I contend / maintain that', right: 'Menyatakan klaim posisi penulis sendiri dengan tegas dan formal' },
      ],
      explanation: 'Variasi reporting verbs menggantikan frasa monoton "I agree with X because X says...".',
      points: 15,
    },
    {
      id: 'ex-toefl07-4',
      lessonId: 'toefl-07',
      type: 'writing-rubric',
      title: 'Simulasi 10 Menit: Write for an Academic Discussion (Band 5.5-6.0)',
      instruction:
        'Tulis kontribusi diskusi sepanjang 115-145 kata menanggapi prompt profesor di bawah ini, lalu evaluasi dengan rubrik 3 komponen resmi.',
      taskType: 'TOEFL-Academic',
      prompt:
        'Professor Alvarez asks: "Many universities are considering replacing traditional final written exams in introductory courses with cumulative portfolio projects assessed throughout the semester. Which approach better prepares undergraduates, and why? Contribute your own distinct perspective to the class discussion."',
      suggestedTimeMin: 10,
      minWordCount: 105,
      maxWordCount: 165,
      criteria: [
        {
          id: 'content',
          name: 'Original Contribution & Support',
          weightPercent: 40,
          descriptors: [
            { score: 6, label: 'Band 5.5-6.0', description: 'Posisi jernih dengan sudut pandang analitis baru serta mekanisme/contoh spesifik yang meyakinkan.' },
            { score: 4, label: 'Band 4.0-5.0', description: 'Relevan menjawab pertanyaan, namun pengembangan contoh masih agak umum.' },
            { score: 2, label: 'Band 2.5-3.5', description: 'Terlalu pendek, mengulang prompt, atau kurang fokus menjawab perbandingan.' },
          ],
        },
        {
          id: 'cohesion',
          name: 'Discourse Cohesion & Register',
          weightPercent: 30,
          descriptors: [
            { score: 6, label: 'Band 5.5-6.0', description: 'Alur konsesi -> klaim -> bukti mengalir rapat dengan register akademik alami bebas kontraksi kasual.' },
            { score: 4, label: 'Band 4.0-5.0', description: 'Organisasi mudah diikuti meskipun transisi antar-kalimat masih cukup mekanis.' },
            { score: 2, label: 'Band 2.5-3.5', description: 'Kalimat melompat-lompat atau memakai gaya obrolan tidak formal.' },
          ],
        },
        {
          id: 'syntax',
          name: 'Syntactic Variety & Lexical Precision',
          weightPercent: 30,
          descriptors: [
            { score: 6, label: 'Band 5.5-6.0', description: 'Klausa kompleks akurat dan nyaris nol kesalahan SVA, artikel, bentuk kata, maupun ejaan.' },
            { score: 4, label: 'Band 4.0-5.0', description: 'Tata bahasa cukup terkontrol dengan beberapa kekeliruan kecil yang tidak mengaburkan makna.' },
            { score: 2, label: 'Band 2.5-3.5', description: 'Sering terjadi kesalahan susunan klausa, tense, atau pengulangan kata dasar.' },
          ],
        },
      ],
      modelAnswer: {
        bandOrScore: 'TOEFL Band 6.0 Syntheticae Model',
        text: `While proponents of traditional final exams rightly note that timed tests discourage unauthorized collaboration, I contend that cumulative portfolio projects prepare first-year undergraduates far more effectively. Beyond reducing the distortion of a single high-anxiety exam day, iterative portfolios train students to incorporate instructor feedback before a course ends. In introductory programming or research writing, for instance, submitting three progressive drafts forces learners to diagnose structural flaws early rather than cramming isolated facts the night before finals and forgetting them a week later. To safeguard academic integrity, departments can pair portfolio milestones with brief five-minute oral check-ins during lab sections. Ultimately, evaluating sustained revision mirrors how professionals solve problems in real workplaces while cultivating deeper long-term retention.`,
        analysis: [
          'Membuka dengan konsesi tajam terhadap kubu ujian akhir (integritas ujian berwaktu) diikuti klaim langsung.',
          'Mengangkat mekanisme kognitif spesifik: umpan balik berulang (iterative feedback) vs lupa cepat pasca sistem kebut semalam.',
          'Menutup celah kelemahan portofolio dengan solusi praktis ("five-minute oral check-ins") dalam 121 kata padat bebas error.',
        ],
      },
      recommendedVocabulary: [
        {
          term: 'iterative feedback',
          definition: 'Umpan balik bertahap yang memungkinkan perbaikan berulang',
          example: 'Iterative feedback helps novice writers refine flawed arguments before final grading.',
        },
        {
          term: 'academic integrity',
          definition: 'Kejujuran dan keaslian karya dalam lingkungan ilmiah',
          example: 'Brief oral defenses protect academic integrity in project-based courses.',
        },
        {
          term: 'long-term retention',
          definition: 'Daya simpan pemahaman dalam ingatan jangka panjang',
          example: 'Spaced project milestones foster stronger long-term retention than last-minute cramming.',
        },
      ],
      points: 20,
    },
  ],
  'toefl-08': [
    {
      id: 'ex-toefl08-1',
      lessonId: 'toefl-08',
      type: 'multiple-choice',
      title: 'Listen and Repeat: Menangkal Kehilangan Kata di Kalimat Level 6-7',
      instruction: 'Pilih teknik pemrosesan yang paling efektif saat mengulang kalimat 18 kata pada Listen and Repeat.',
      question:
        'Mengapa peserta yang mencoba menghafal bunyi kata satu per satu dari awal kalimat sering gagal di butir nomor 6 dan 7?',
      options: [
        {
          id: 'a',
          text: 'Karena mikrofon komputer baru menyala lima menit setelah rekaman audio selesai.',
          explanation: 'Salah: perekaman dimulai segera setelah kalimat audio selesai diputar.',
        },
        {
          id: 'b',
          text: 'Karena kapasitas memori kerja terbatas pada 3-4 unit, sehingga kalimat panjang wajib dikelompokkan ke dalam blok makna sintaksis (thought chunks) sambil menjaga akhiran -s/-ed dan kata fungsi.',
          explanation: 'Tepat! Mengikat 18 kata menjadi 3-4 frasa bermakna memungkinkan otak merekonstruksi tata bahasa utuh tanpa tercecer.',
        },
        {
          id: 'c',
          text: 'Karena peserta diwajibkan memparafrase seluruh kosakata kalimat ke sinonim baru saat mengulang.',
          explanation: 'Salah: tugas Listen and Repeat menuntut pengulangan kalimat secara persis (verbatim), bukan parafrase!',
        },
        {
          id: 'd',
          text: 'Karena sistem hanya menilai kecepatan bicara di atas 220 kata per menit.',
          explanation: 'Salah: berbicara terlalu cepat justru mengaburkan artikulasi konsonan akhir dan menurunkan skor kejelasan.',
        },
      ],
      correctAnswerId: 'b',
      points: 10,
    },
    {
      id: 'ex-toefl08-2',
      lessonId: 'toefl-08',
      type: 'multiple-choice',
      title: 'Take an Interview: Strategi 5 Detik Pertama Tanpa Waktu Persiapan',
      instruction: 'Pewawancara bertanya di Q3: "Should city libraries replace half of their printed book shelves with collaborative digital workspaces?" Pilih pembuka terbaik.',
      question: 'Kalimat pembuka manakah yang paling efektif memulai respons 45 detik zero-prep?',
      options: [
        {
          id: 'a',
          text: 'Uhm... let me think... libraries have books and also computers... uh... both are very good things...',
          explanation: 'Salah: penuh keraguan tanpa pendirian jelas dan membuang 12 detik berharga.',
        },
        {
          id: 'b',
          text: 'Before answering, I would like to define what a library has meant since ancient Mesopotamia.',
          explanation: 'Salah: pengantar berputar-putar yang membuat waktu 45 detik habis sebelum menyentuh argumen inti.',
        },
        {
          id: 'c',
          text: 'Well, I think converting half of the shelves goes too far, though dedicating a smaller section to quiet digital study rooms makes practical sense because...',
          explanation: 'Tepat! Memakai jembatan alami ("Well,"), langsung mengunci posisi terukur di 5 detik pertama, dan siap masuk ke alasan konkret.',
        },
        {
          id: 'd',
          text: 'Yes, I agree. Thank you for the question.',
          explanation: 'Salah: berhenti setelah 1 kalimat pendek tidak memberikan sampel bahasa maupun pengembangan topik.',
        },
      ],
      correctAnswerId: 'c',
      points: 15,
    },
    {
      id: 'ex-toefl08-3',
      lessonId: 'toefl-08',
      type: 'shadowing',
      title: 'Listen & Repeat Level 6: Inversi Kondisional & Konsonan Akhir',
      instruction:
        'Ulangi kalimat akademik berikut dalam 3 blok frasa yang mulus sambil menjaga kejelasan bunyi /d/, /t/, dan /s/ di akhir kata.',
      textToShadow:
        'Had the marine acoustics team deployed backup hydrophones in March, they could have recorded the entire whale migration.',
      ipaPhonetic:
        '/hæd ðə məˈriːn əˈkuːstɪks tiːm // dɪˈplɔɪd ˈbækʌp ˈhaɪdrəfoʊnz ɪn mɑːrtʃ // ðeɪ kʊd həv rɪˈkɔːrdɪd ðɪ ɪnˈtaɪər weɪl maɪˈɡreɪʃən/',
      translation:
        'Seandainya tim akustik kelautan memasang hidrofon cadangan pada bulan Maret, mereka pasti dapat merekam keseluruhan migrasi paus tersebut.',
      audioVoice: 'en-US',
      keyIntonationPoints: [
        'Blok 1: "Had the marine acoustics team" (ucapkan bunyi /s/ pada acoustics dengan bersih).',
        'Blok 2: "deployed backup hydrophones in March," (jaga akhiran /d/ pada deployed dan /z/ pada hydrophones, intonasi sedikit naik di koma).',
        'Blok 3: "they could have recorded the entire whale migration." (ucapkan "could have" secara alami /kʊd həv/ dan akhiri tegas).',
      ],
      tips: 'Tangkap struktur sebab-akibat pengandaian lampau "Had S + V3, S + could have + V3" sebagai dua paruh logis.',
      points: 15,
    },
    {
      id: 'ex-toefl08-4',
      lessonId: 'toefl-08',
      type: 'matching',
      title: 'Eskalasi 4 Pertanyaan Take an Interview (4 x 45 Detik)',
      instruction: 'Pasangkan urutan nomor pertanyaan wawancara dengan fokus pengembangan yang tepat.',
      pairs: [
        { id: 'tf8m1', left: 'Question 1 (Personal Habit)', right: 'Ceritakan rutinitas nyata Anda beserta 1 contoh spesifik keseharian' },
        { id: 'tf8m2', left: 'Question 2 (Preference)', right: 'Pilih satu opsi secara tegas lalu bandingkan keunggulannya atas opsi lain' },
        { id: 'tf8m3', left: 'Question 3 (Institutional Policy)', right: 'Evaluasi dampak aturan bagi mahasiswa/pekerja beserta syarat keberhasilannya' },
        { id: 'tf8m4', left: 'Question 4 (Societal / Future Trend)', right: 'Proyeksikan perubahan jangka panjang menggunakan modal hedging (might, will likely)' },
      ],
      explanation: 'Menyadari tangga abstraksi Q1 -> Q4 membantu Anda menyiapkan kosakata yang tepat di setiap 45 detik.',
      points: 15,
    },
  ],
};
