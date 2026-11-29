import { Lesson } from '@/types/course';
import { Exercise } from '@/types/exercise';

export const toeflLessons: Lesson[] = [
  {
    id: 'toefl-01',
    trackId: 'toefl-prep',
    slug: 'toefl-ibt-structure-and-scoring',
    title: 'TOEFL iBT Format Baru 2026 (~90 Menit Adaptive) & Skala Band 1-6',
    order: 1,
    summary:
      'Bedah tuntas pembaruan resmi ETS 21 Januari 2026: skala baru Band 1.0-6.0 (dengan skor pembanding 0-120 hingga 2028), desain adaptif Reading & Listening, urutan tes baru, serta bedanya dengan TOEFL ITP (310-677).',
    readTimeMin: 11,
    difficulty: 'TOEFL Band 5.0+',
    objectives: [
      'Memahami struktur resmi TOEFL iBT 2026 (~90 menit waktu tes inti, multistage adaptive).',
      'Memahami skala penilaian baru 1.0-6.0 (kelipatan 0.5) yang selaras langsung dengan CEFR dan skor transisi 0-120.',
      'Membedakan tujuan TOEFL iBT 2026 (studi internasional) dengan TOEFL ITP (syarat kampus, CPNS, BUMN, & LPDP domestik).',
    ],
    sections: [
      {
        id: 'sec-toefl-1-1',
        title: '1. Struktur Resmi TOEFL iBT Januari 2026 (~90 Menit)',
        badge: 'ETS 2026 Overhaul',
        content: `Sejak **21 Januari 2026**, ETS memperbarui TOEFL iBT secara menyeluruh menjadi lebih ringkas (~90 menit waktu tes inti, ~2 jam termasuk check-in), **multistage adaptive** pada Reading & Listening, dan dengan urutan tetap:

1. **Reading (~30 menit | ~50 butir adaptif)**:
   - *Complete the Words* (melengkapi huruf yang hilang dalam paragraf kontekstual / C-Test)
   - *Read in Daily Life* (email, pengumuman kampus, jadwal, pemberitahuan praktis)
   - *Read an Academic Passage* (bacaan ilmiah ringkas dengan pertanyaan terfokus)
2. **Listening (~29 menit | ~47 butir adaptif)**:
   - *Listen and Choose a Response* (respons komunikatif singkat)
   - Percakapan kampus pendek, pengumuman kampus, dan kuliah akademis (*Academic Talks*)
3. **Writing (~23 menit | ~12 butir)**:
   - *Build a Sentence* (menyusun potongan kata menjadi kalimat gramatikal presisi)
   - *Write an Email* (menulis email akademik/kampus sesuai tujuan)
   - *Write for an Academic Discussion* (10 menit, satu-satunya tugas diskusi lama yang dipertahankan; esai independen panjang telah dihapus)
4. **Speaking (~8 menit | ~11 butir)**:
   - *Listen and Repeat* (mengulang kalimat dengan ketepatan bunyi, tekanan kata & intonasi)
   - *Take an Interview* (wawancara simulasi interaktif bertahap)`,
        ruleBox: {
          formula: 'Skor TOEFL iBT 2026 = Rata-rata 4 Seksi (Skala Band 1.0 - 6.0, kelipatan 0.5)',
          explanation:
            'Selama masa transisi Januari 2026 - Januari 2028, laporan skor resmi ETS juga menyertakan skor pembanding skala lama 0-120 agar universitas mudah mencocokkan syarat masuk.',
        },
      },
      {
        id: 'sec-toefl-1-2',
        title: '2. Ekuivalensi Skala Band 1-6 (2026), CEFR, 0-120 & IELTS',
        badge: 'Band 1-6 Alignment',
        content: `Skala baru TOEFL iBT 1.0-6.0 diselaraskan langsung ke 6 level CEFR:

| TOEFL iBT 2026 (Band 1-6) | Pembanding Lama (0-120) | Level CEFR | Setara IELTS Band |
|---|---|---|---|
| **Band 6.0** | 114 - 120 | C2 (Proficient) | Band 8.5 - 9.0 |
| **Band 5.5** | 105 - 113 | C1+ (High Advanced) | Band 7.5 - 8.0 |
| **Band 5.0** | 94 - 104 | C1 (Advanced) | Band 7.0 |
| **Band 4.5** | 82 - 93 | B2+ (Upper Vantage) | Band 6.5 |
| **Band 4.0** | 72 - 81 | B2 (Upper Intermediate) | Band 6.0 |
| **Band 3.0 - 3.5** | 42 - 71 | B1 (Intermediate) | Band 5.0 - 5.5 |`,
      },
      {
        id: 'sec-toefl-1-3',
        title: '3. Jangan Tertukar: TOEFL iBT 2026 vs TOEFL ITP',
        badge: 'iBT vs ITP',
        content: `Banyak peserta di Indonesia masih mencampurkan materi **TOEFL iBT** dengan **TOEFL ITP**:

- **TOEFL iBT (2026 · Skala 1.0 - 6.0)**: Menguji 4 keterampilan penuh (Reading, Listening, Writing, Speaking) secara adaptif berbasis komputer. Dipakai untuk pendaftaran kuliah luar negeri dan beasiswa global.
- **TOEFL ITP (Institutional · Skala 310 - 677)**: Menguji 3 seksi pilihan ganda: *Listening Comprehension*, *Structure & Written Expression (SWE 31-68)*, dan *Reading Comprehension*. Sangat umum dipakai untuk syarat wisuda kampus Indonesia, CPNS, BUMN, dan beasiswa domestik.

Di Upword, keduanya sudah dipisahkan secara tegas: latih **TOEFL-SWE (ITP)** di menu Assessment PG untuk akurasi gramatika Part A & B, dan latih **Reading, Listening, Writing & Speaking 2026** untuk persiapan iBT.`,
        examples: [
          {
            sentence:
              'Because the 2026 TOEFL iBT Reading and Listening sections are multistage adaptive, strong accuracy in the opening module unlocks higher-band items.',
            translation:
              'Karena seksi Reading dan Listening TOEFL iBT 2026 bersifat adaptif bertingkat, akurasi tinggi pada modul pembuka akan membuka soal berlevel band lebih tinggi.',
            isCorrect: true,
          },
        ],
      },
    ],
    keyTakeaways: [
      'TOEFL iBT sejak 21 Januari 2026 memakai skala Band 1.0-6.0 (dengan skor pembanding 0-120 hingga 2028).',
      'Total waktu tes inti ~90 menit dengan Reading & Listening adaptif bertingkat.',
      'TOEFL ITP (310-677, Structure & Written Expression) adalah jalur terpisah untuk kebutuhan domestik & institusional.',
    ],
    prevLessonId: 'ielts-06',
    nextLessonId: 'toefl-02',
  },
  {
    id: 'toefl-02',
    trackId: 'toefl-prep',
    slug: 'academic-discussion-writing-task',
    title: 'TOEFL Writing 2026: Write for an Academic Discussion (10-Min Sprint)',
    order: 2,
    summary:
      'Satu-satunya tugas esai diskusi yang dipertahankan pada TOEFL iBT 2026: menanggapi pertanyaan profesor dan dua rekan mahasiswa secara tajam dalam 10 menit.',
    readTimeMin: 10,
    difficulty: 'TOEFL Band 5.0+',
    objectives: [
      'Membaca pertanyaan profesor dan dua respons rekan dalam kurang dari 90 detik.',
      'Menyumbang argumen orisinal beserta contoh spesifik tanpa sekadar mengulang pendapat teman.',
      'Menjaga akurasi sintaksis, kohesi, dan diksi formal menuju Band 5.5-6.0.',
    ],
    sections: [
      {
        id: 'sec-toefl-2-1',
        title: '1. Cetak Biru 3 Langkah Respons 10 Menit',
        badge: '10-Minute Formula',
        content: `Dalam waktu 10 menit, gunakan kerangka 3 langkah yang konsisten:

1. **Acknowledge & Clear Stance (1-2 kalimat)**:
   Tanggapi salah satu argumen rekan secara sopan, lalu nyatakan posisimu secara langsung.
   *Contoh: While Maya raises a reasonable concern about municipal costs, I agree with Liam that investing in electric transit brings stronger long-term returns.*
2. **Unique Angle + Concrete Evidence (3-4 kalimat)**:
   Tambahkan SATU sudut pandang baru yang belum dibahas rekan, diikuti contoh konkret.
   *Contoh: Specifically, reliable electrified rail lowers daily commute volatility and reduces respiratory healthcare expenses. In many dense Asian capitals, for example, expanding rail corridors immediately decreased peak-hour congestion.*
3. **Concise Wrap-Up (1 kalimat)**:
   Tutup dengan implikasi praktis yang kembali menjawab pertanyaan profesor.`,
        ruleBox: {
          formula: 'Target Panjang = 115 - 145 kata | 1.5 mnt baca + 7 mnt tulis + 1.5 mnt proofreading',
          explanation:
            'Penilai ETS menilai relevansi kontribusi baru, keragaman kalimat kompleks, serta ketepatan kosakata dan ejaan.',
        },
      },
      {
        id: 'sec-toefl-2-2',
        title: '2. Checklist Anti-Turun Skor di Menit Terakhir',
        badge: 'Proofreading Guard',
        content: `Gunakan 90 detik terakhir khusus memeriksa 4 jebakan paling mahal:
- **Subject-Verb Agreement**: Pastikan subjek tunggal/jamak cocok dengan verb (*each city invests*, bukan *invest*).
- **Kontraksi Informal**: Ubah *don't, can't, it's* menjadi *do not, cannot, it is*.
- **Double Conjunction**: Jangan tulis *Although ..., but ...* dalam satu kalimat.
- **Variasi Diksi**: Hindari mengulang kata yang sama lebih dari 3 kali (*important -> pivotal / indispensable*).`,
      },
    ],
    keyTakeaways: [
      'Academic Discussion adalah tugas argumentatif inti yang tetap dipertahankan di TOEFL iBT 2026.',
      'Kualitas kontribusi ide baru dan kejelasan contoh lebih menentukan daripada panjang teks berlebihan.',
      'Sisakan minimal 90 detik untuk memeriksa SVA, artikel, dan ejaan.',
    ],
    prevLessonId: 'toefl-01',
    nextLessonId: 'toefl-03',
  },
  {
    id: 'toefl-03',
    trackId: 'toefl-prep',
    slug: 'integrated-writing-synthesis',
    title: 'TOEFL Writing 2026: Build a Sentence & Write an Email',
    order: 3,
    summary:
      'Kuasai dua tugas baru Writing TOEFL iBT 2026 yang menggantikan esai lama: menyusun potongan kata menjadi kalimat akademis presisi (Build a Sentence) dan menulis email praktis/akademik (Write an Email).',
    readTimeMin: 10,
    difficulty: 'TOEFL Band 4.5 - 5.5',
    objectives: [
      'Menyusun kalimat utuh secara cepat dan akurat pada format Build a Sentence.',
      'Menulis email akademik/kampus yang memenuhi seluruh poin instruksi dengan register sopan dalam 7 menit.',
      'Menguasai struktur kalimat tidak langsung, permintaan formal, dan alur email 3 bagian.',
    ],
    sections: [
      {
        id: 'sec-toefl-3-1',
        title: '1. Strategi Build a Sentence (Susun Kalimat Cepat)',
        badge: 'New 2026 Task',
        content: `Pada tugas **Build a Sentence**, kamu diberi konteks percakapan singkat dan potongan kata acak untuk dirangkai menjadi satu kalimat yang utuh secara gramatikal.

**Metode 3 Detik Menyusun Kalimat:**
1. **Cari Subjek + Finite Verb dulu**: Tentukan siapa pelakunya dan kata kerja utamanya.
2. **Waspadai Embedded Questions (Pertanyaan Terselip)**: Setelah *Do you know / Could you tell me / I wonder*, susunan kata WAJIB **QW + S + V** (bukan inversi tanya!).
   - Salah: *Could you tell me where is the library?*
   - Benar: *Could you tell me where the library is?*
3. **Pasangkan Kolokasi & Preposisi**: Satukan pasangan tetap (*interested in*, *look forward to + V-ing*, *ask someone to V1*) sebagai satu blok sebelum menyusun seluruh kalimat.`,
        ruleBox: {
          formula: 'Blok Inti: [Subject + Aux/Verb + Object] + [Prepositional / Clause Modifier]',
          explanation:
            'Kuasai topik Exercises 03 (Word Order), 10 (5 Sentence Patterns), dan 18 (Noun Clauses) untuk menaklukkan Build a Sentence.',
        },
      },
      {
        id: 'sec-toefl-3-2',
        title: '2. Cetak Biru Write an Email (7 Menit · 80-120 Kata)',
        badge: 'New 2026 Task',
        content: `Pada tugas **Write an Email**, kamu diminta menulis email kepada profesor, staf perpustakaan, penyelenggara seminar, atau rekan proyek dengan 3 tujuan spesifik.

**Struktur Email 4 Bagian yang Rapi:**
1. **Salam & Pembuka Jelas**: *Dear Professor Miller, I am writing regarding the upcoming research seminar...*
2. **Jawab Poin 1 & 2 (Detail Spesifik)**: Jelaskan situasi/masalah atau pertanyaanmu secara ringkas dan runtut.
3. **Permintaan / Usulan Solusi (Poin 3)**: Gunakan bahasa sopan (*Would it be possible to... / I would appreciate it if you could...*).
4. **Penutup Profesional**: *Thank you for your time and assistance. Best regards, [Name].*

Kamu bisa langsung melatih format **Write an Email** di tab *Fondasi Paragraf & Email* pada **Academic Writing Pad** Upword.`,
      },
    ],
    keyTakeaways: [
      'Writing TOEFL iBT 2026 terdiri dari 3 tugas: Build a Sentence, Write an Email, dan Write for an Academic Discussion.',
      'Pada Build a Sentence, perhatikan jebakan embedded question (QW + S + V) dan pasangan preposisi.',
      'Pada Write an Email, pastikan seluruh 3 poin instruksi terjawab dengan register sopan dan ringkas.',
    ],
    prevLessonId: 'toefl-02',
    nextLessonId: 'toefl-04',
  },
  {
    id: 'toefl-04',
    trackId: 'toefl-prep',
    slug: 'toefl-speaking-tasks-mastery',
    title: 'TOEFL Speaking 2026 (~8 Menit): Listen and Repeat & Take an Interview',
    order: 4,
    summary:
      'Kuasai dua format baru Speaking TOEFL iBT 2026: pengulangan kalimat presisi (Listen and Repeat) dan wawancara interaktif bertahap (Take an Interview).',
    readTimeMin: 11,
    difficulty: 'TOEFL Band 5.0+',
    objectives: [
      'Menjaga akurasi bunyi akhir, tekanan kata, dan irama frasa pada tugas Listen and Repeat.',
      'Menjawab rangkaian pertanyaan wawancara (Take an Interview) secara spontan, runtut, dan tanpa jeda filler berlebihan.',
      'Menggunakan latihan Prioritas Bunyi Indonesia & 4/3/2 Fluency di studio Upword.',
    ],
    sections: [
      {
        id: 'sec-toefl-4-1',
        title: '1. Tugas 1: Listen and Repeat (Akurasi Prosodi & Memori Kerja)',
        badge: 'New 2026 Task',
        content: `Pada **Listen and Repeat**, kamu mendengar kalimat bahasa Inggris alami (dari pendek ke lebih panjang) dan langsung mengulanginya persis ke mikrofon.

**3 Kunci Nilai Tinggi untuk Penutur Indonesia:**
- **Tangkap sebagai Chunk (Frasa), bukan kata per kata**: Otak hanya sanggup menahan 4-5 unit memori kerja; kelompokkan *at the campus library* sebagai 1 blok.
- **Jangan hilangkan akhiran '-s', '-ed', dan konsonan akhir**: Kata seperti *worked, guests, results* sering kehilangan bunyi terakhir bagi penutur Indonesia.
- **Tiru Word Stress & Intonasi**: Tekanan suku kata yang tepat (*RE-cord* vs *re-CORD*) jauh lebih menentukan skor kejelasan daripada meniru aksen tertentu.`,
        ruleBox: {
          formula: 'Chunking + Konsonan Akhir Jelas + Word Stress = Skor Delivery Band 5.5+',
          explanation:
            'Latih langsung di Studio Speaking tab "TOEFL 2026: Listen & Repeat" dan Studio Fonetik tab "Prioritas ID & Prosodi".',
        },
      },
      {
        id: 'sec-toefl-4-2',
        title: '2. Tugas 2: Take an Interview (Wawancara Interaktif)',
        badge: 'New 2026 Task',
        content: `Pada **Take an Interview**, pewawancara virtual mengajukan rangkaian pertanyaan lanjutan yang makin spesifik tentang topik keseharian, studi, atau keputusan sosial.

**Formula Jawaban 30-45 Detik (P-R-E):**
1. **Position (5 detik)**: Jawab langsung tanpa berputar-putar (*Actually, I strongly prefer studying in quiet libraries rather than cafes.*).
2. **Reason (15 detik)**: Berikan 1-2 alasan logis dengan konektor alami (*Mainly because... Plus, it helps me...*).
3. **Example (15 detik)**: Beri satu ilustrasi konkret dari pengalaman nyata (*Last semester, for instance, I finished my research paper two days early by working in the reading room.*).`,
      },
    ],
    keyTakeaways: [
      'Speaking TOEFL iBT 2026 hanya ~8 menit dengan dua format: Listen and Repeat dan Take an Interview.',
      'Listen and Repeat menguji memori kerja frasa, konsonan akhir, dan tekanan kata (prosodi).',
      'Take an Interview menguji kelancaran spontan; hindari filler (um/uh) dan gunakan pola Posisi-Alasan-Contoh.',
    ],
    prevLessonId: 'toefl-03',
    nextLessonId: 'toefl-05',
  },
  {
    id: 'toefl-05',
    trackId: 'toefl-prep',
    slug: 'toefl-listening-academic-lectures',
    title: 'TOEFL Listening Adaptive 2026: Choose a Response, Announcements & Talks',
    order: 5,
    summary:
      'Kuasai keempat jenis audio TOEFL Listening 2026 (~29 menit adaptif): respons singkat, percakapan kampus, pengumuman kampus, dan kuliah ilmiah.',
    readTimeMin: 11,
    difficulty: 'TOEFL Band 5.0+',
    objectives: [
      'Menangkap maksud implisit dan intonasi pada tugas baru Listen and Choose a Response.',
      'Mencatat informasi inti pada Campus Announcements dan Academic Talks tanpa kehilangan alur pembicara.',
      'Memahami mekanisme multistage adaptive agar akurasi awal membuka modul band tinggi.',
    ],
    sections: [
      {
        id: 'sec-toefl-5-1',
        title: '1. Empat Format Audio TOEFL Listening 2026',
        badge: 'Adaptive Listening',
        content: `Seksi Listening (~29 menit, ~47 soal adaptif) kini mencakup variasi situasi nyata dan akademik:

1. **Listen and Choose a Response**: Kamu mendengar satu ujaran singkat dan memilih respons paling natural dan logis secara pragmatis (waspadai nada sopan, penolakan halus, dan pertanyaan tersirat).
2. **Short Campus Conversations**: Dialog cepat antara mahasiswa dan staf/dosen tentang jadwal, tugas, atau layanan kampus.
3. **Campus Announcements**: Pemberitahuan singkat 30-60 detik (perubahan lokasi, tenggat waktu, syarat pendaftaran) -> catat **Siapa, Perubahan Apa, Kapan, dan Tindakan Wajib**.
4. **Academic Talks / Lectures**: Mini-kuliah sains, sejarah, psikologi, atau ekonomi -> catat **Ide Utama, Kontras Teori, Contoh Profesor, dan Alasan Penyebutan Detail**.`,
      },
      {
        id: 'sec-toefl-5-2',
        title: '2. Mendengar Connected Speech agar Tidak Ketinggalan Kata',
        badge: 'Connected Speech',
        content: `Dalam kecepatan bicara alami (140-165 WPM), penutur asli sering menyambungkan bunyi antar kata:
- **Linking**: *turn it off* terdengar seperti *tur-ni-toff*.
- **Weak Forms**: kata fungsi (*to, for, of, can*) melemah menjadi bunyi schwa '/ə/'.
- **Signpost Perubahan Arah**: Saat pembicara berkata *"Wait, actually..."*, *"However, recent findings suggest..."*, atau *"Keep in mind that..."*, hampir pasti pertanyaan berikutnya muncul di kalimat itu.`,
      },
    ],
    keyTakeaways: [
      'Akurasi tinggi di modul awal sangat krusial karena TOEFL Listening 2026 bersifat multistage adaptive.',
      'Latih kepekaan pada pragmatic response (maksud tersirat), pengumuman detail, dan struktur mini-kuliah.',
      'Gunakan Listening CBT Studio Upword dengan mode 1x putar untuk membiasakan pencatatan aktif.',
    ],
    prevLessonId: 'toefl-04',
    nextLessonId: 'toefl-06',
  },
  {
    id: 'toefl-06',
    trackId: 'toefl-prep',
    slug: 'toefl-reading-advanced-strategies',
    title: 'TOEFL Reading Adaptive 2026: Complete the Words, Daily Life & Academic',
    order: 6,
    summary:
      'Kuasai tiga format tugas TOEFL Reading 2026 (~30 menit adaptif): melengkapi kata terpotong (Complete the Words), teks keseharian kampus (Read in Daily Life), dan bacaan ilmiah ringkas.',
    readTimeMin: 11,
    difficulty: 'TOEFL Band 5.0+',
    objectives: [
      'Menaklukkan format baru Complete the Words (C-Test) menggunakan analisis konteks, kelas kata, dan prefiks/sufiks.',
      'Memindai teks Read in Daily Life (email, jadwal, brosur) dalam hitungan detik.',
      'Menjawab soal bacaan ilmiah pendek secara presisi tanpa terjebak distraktor ekstrem.',
    ],
    sections: [
      {
        id: 'sec-toefl-6-1',
        title: '1. Strategi Complete the Words (C-Test Kontekstual)',
        badge: 'New 2026 Task',
        content: `Pada **Complete the Words**, setengah akhir beberapa kata dalam sebuah paragraf dihilangkan dan kamu harus mengetik huruf pelengkapnya.

**Langkah Analisis Cepat:**
1. **Baca kalimat pertama utuh** untuk menangkap topik utama paragraf.
2. **Tentukan kelas kata (Part of Speech)** di posisi kosong: setelah *the/a/an + adj* wajib **Noun**; sebelum Noun wajib **Adjective**; setelah subjek wajib **Finite Verb** yang sesuai tenses paragraf!
3. **Cek akhiran wajib (-s, -ed, -ing, -ly, -tion)**: Kesalahan satu huruf jamak atau past tense langsung membuat jawaban salah. Inilah mengapa latihan produksi ketik aktif di Upword sangat membantu.`,
        ruleBox: {
          formula: 'Konteks Topik + Kelas Kata (N/V/Adj/Adv) + Tenses/Concord (-s/-ed) = Akurasi C-Test',
          explanation:
            'Kuasai kosakata NGSL + AWL agar otak langsung mengenali akar kata begitu melihat 2-4 huruf awalnya.',
        },
      },
      {
        id: 'sec-toefl-6-2',
        title: '2. Read in Daily Life & Read an Academic Passage',
        badge: 'Adaptive Reading',
        content: `- **Read in Daily Life**: Berupa email kampus, jadwal acara, pengumuman fasilitas, atau pesan pendek. Jangan baca pelan dari awal sampai akhir; baca soal dulu lalu lakukan **scanning** tanggal, syarat, pengecualian (*except / must bring*), dan tujuan pengirim.
- **Read an Academic Passage**: Teks ilmiah lebih ringkas dibandingkan format lama namun padat informasi. Fokus pada **klausa utama**, **hubungan sebab-akibat**, **parafrase sinonim**, dan **inferensi berbasis bukti langsung** (hindari opsi yang memakai kata ekstrem seperti *always, exclusively, never* bila tidak dinyatakan teks).`,
      },
    ],
    keyTakeaways: [
      'Reading TOEFL iBT 2026 terdiri dari Complete the Words, Read in Daily Life, dan Academic Passage adaptif.',
      'Complete the Words menguji kombinasi kosakata aktif, morfologi kelas kata, dan ketepatan ejaan.',
      'Gunakan fitur Klik Kata -> Kamus Instan & Stabilo di Reading Mock dan Pustaka Bacaan Bertingkat Upword.',
    ],
    prevLessonId: 'toefl-05',
  },
];

export const toeflExercises: Record<string, Exercise[]> = {};
