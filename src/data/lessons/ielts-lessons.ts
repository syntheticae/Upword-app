import { Lesson } from '@/types/course';
import { Exercise } from '@/types/exercise';

/**
 * Legacy and alternate slug aliases for IELTS Mastery lessons so deep links,
 * Mastery Units, and saved study missions always resolve cleanly.
 */
export const IELTS_SLUG_ALIASES: Record<string, string> = {
  'ielts-writing-task-1-academic-data': 'academic-task-1-data-reporting',
  'ielts-writing-task-2-band-75-blueprints': 'writing-task-2-argumentative-mastery',
  'ielts-reading-question-type-strategies': 'ielts-reading-question-types',
  'ielts-speaking-part-1-2-3-mastery': 'ielts-speaking-parts-1-2-3',
  'ielts-listening-distractors-and-map-labeling': 'ielts-listening-traps-strategies',
};

export const ieltsLessons: Lesson[] = [
  {
    id: 'ielts-01',
    trackId: 'ielts-prep',
    slug: 'ielts-anatomy-and-band-descriptors',
    title: 'Blueprint, Konversi Skor Resmi, & 4 Kriteria Penilaian Band 7.0+',
    order: 1,
    summary:
      'Pahami arsitektur resmi 4 kertas ujian IELTS (Listening, Reading, Writing, Speaking), tabel konversi skor mentah 0-40 ke Band 5.0-9.0, aturan pembulatan Overall Band, serta bedah 4 kriteria penilai Band 7.0+.',
    readTimeMin: 11,
    difficulty: 'IELTS 6.5+',
    objectives: [
      'Memahami alokasi waktu presisi CD-IELTS vs Paper-Based IELTS serta aturan pembulatan skor rata-rata (.25 ke .5 dan .75 ke .0).',
      'Menggunakan tabel konversi skor mentah resmi (0-40) untuk memetakan target Academic Reading, General Training Reading, dan Listening.',
      'Membedakan tuntutan Band 6.0 vs Band 7.0+ pada 4 kriteria resmi Writing dan Speaking dengan fokus keterampilan inti parafrase.',
    ],
    sections: [
      {
        id: 'sec-ielts-1-1',
        title: '1. Arsitektur 4 Modul, Alokasi Waktu CD-IELTS, & Meta-Skill Parafrase',
        badge: 'Exam Blueprint',
        content: `Seluruh materi pada jalur ini disusun orisinal oleh Syntheticae Studio mengacu pada kerangka pengujian resmi IELTS Academic dan General Training. Keterampilan tunggal yang menyatukan keempat modul ujian adalah **pengenalan dan produksi parafrase** (*paraphrase recognition and production*): kemampuan menangkap gagasan yang sama ketika dibungkus dengan kosakata serta struktur kalimat berbeda.

| Modul Ujian | Durasi & Jumlah Butir | Karakteristik Kritis pada Computer-Delivered IELTS (CD-IELTS) |
|---|---|---|
| **Listening** | ~30 menit (40 soal) + 2 menit review | Audio hanya diputar **satu kali**. Di CD-IELTS jawaban diketik langsung di layar (bukan 10 menit transfer kertas). |
| **Reading** | 60 menit penuh (40 soal, 3 teks) | **Nol menit tambahan** untuk memindahkan jawaban; kelola kecepatan 15 + 20 + 25 menit dari Passage 1 ke Passage 3. |
| **Writing** | 60 menit (Task 1 + Task 2) | Task 1 minimal 150 kata (~20 menit, bobot 1/3); Task 2 minimal 250 kata (~40 menit, bobot 2/3). Penghitung kata otomatis aktif di layar. |
| **Speaking** | 11 - 14 menit (3 bagian tatap muka) | Wawancara langsung dengan penguji bersertifikat: Part 1 (4-5 mnt), Part 2 Cue Card (1 mnt catat + 2 mnt monolog), Part 3 (4-5 mnt diskusi abstrak). |

**Aturan Pembulatan Skor Akhir (*Overall Band Rounding*):**
Rata-rata dari keempat komponen dibulatkan ke setengah atau satu band terdekat: desimal **.25 dibulatkan naik ke .5**, dan desimal **.75 dibulatkan naik ke band utuh berikutnya**. Contoh: Listening 7.5 + Reading 7.0 + Writing 6.5 + Speaking 6.5 = rata-rata **6.875 -> Overall Band 7.0**.`,
        ruleBox: {
          formula:
            'Listening: 30 mnt (40 soal, 1x putar) | Reading: 60 mnt (3 teks, 15-20-25 mnt) | Writing: Task 1 (1/3) + Task 2 (2/3) | Pembulatan: .25 -> .5 dan .75 -> .0',
          explanation:
            'Karena Reading dan Listening dinilai objektif per butir benar, mengamankan Band 7.5-8.0 pada dua modul reseptif adalah penyangga paling efektif untuk menembus Overall Band 7.0+.',
          pitfall:
            'Menghabiskan lebih dari 25 menit di Writing Task 1 akan memangkas waktu perencanaan Task 2 yang bobot nilainya dua kali lipat lebih besar.',
        },
        callout: {
          type: 'exam-tip',
          title: 'Test Tip: Konsistensi Ejaan UK/US & Hitungan Kata Berhipen',
          text: 'Ejaan Inggris (colour, analyse, centre) maupun Amerika (color, analyze, center) sama-sama diterima selama akurat. Kata berhipen seperti up-to-date atau well-being dihitung sebagai SATU kata pada soal batas kata.',
        },
      },
      {
        id: 'sec-ielts-1-2',
        title: '2. Tabel Konversi Skor Mentah Resmi (0-40 ke Band 5.0 - 9.0)',
        badge: 'Official Anchor Table',
        content: `Meskipun soal Academic Reading jauh lebih padat secara leksikal dibandingkan General Training Reading, keduanya tetap berisi 40 butir. Akibatnya, General Training menuntut jumlah benar lebih tinggi untuk meraih band yang sama:

| Target Band | Academic Reading (Benar / 40) | General Training Reading (Benar / 40) | Listening - Semua Jalur (Benar / 40) |
|---|---|---|---|
| **Band 9.0** | 39 - 40 | 40 | 39 - 40 |
| **Band 8.5** | 37 - 38 | 39 | 37 - 38 |
| **Band 8.0** | 35 - 36 | 37 - 38 | 35 - 36 |
| **Band 7.5** | 33 - 34 | 36 | 32 - 34 |
| **Band 7.0** | 30 - 32 | 34 - 35 | 30 - 31 |
| **Band 6.5** | 27 - 29 | 32 - 33 | 26 - 29 |
| **Band 6.0** | 23 - 26 | 30 - 31 | 23 - 25 |
| **Band 5.5** | 19 - 22 | 27 - 29 | 18 - 22 |
| **Band 5.0** | 15 - 18 | 23 - 26 | 16 - 17 |

**Strategi Penetapan Kuota Salah:**
Untuk mengunci **Band 7.0** di jalur Academic, Anda hanya boleh meleset maksimal **10 soal** di Reading (target minimal 30/40) dan maksimal **10 soal** di Listening (target minimal 30/40). Untuk **Band 7.5**, kuota meleset menyempit menjadi maksimal 7 soal di Academic Reading (minimal 33/40) dan 8 soal di Listening (minimal 32/40).`,
        callout: {
          type: 'warning',
          title: 'Watch Out! (Learner Corpus): Nol Penalti Tebakan Kosong',
          text: 'IELTS tidak menerapkan pengurangan nilai untuk jawaban salah. Jangan pernah membiarkan satu pun kotak kosong pada menit terakhir; pada soal pilihan atau T/F/NG, isi berdasarkan eliminasi terbaik.',
        },
      },
      {
        id: 'sec-ielts-1-3',
        title: '3. Pembeda Kritis Band 6.0 vs Band 7.0+ pada 4 Kriteria Penilaian',
        badge: 'Band 7.0+ Descriptors',
        content: `Baik Writing maupun Speaking dinilai secara analitis pada **4 kriteria berbobot setara (masing-masing 25%)**:

| Kriteria (25%) | Mengapa Banyak Kandidat Tertahan di Band 6.0 | Standar Lompatan Menuju Band 7.0 - 7.5+ |
|---|---|---|
| **Task Achievement / Response (Writing)** | Menjawab salah satu bagian prompt secara dangkal atau tidak menulis Overview jelas di Task 1. | Menjawab **seluruh bagian prompt** secara proporsional dengan posisi konsisten dan Overview tajam. |
| **Coherence & Cohesion (Writing) / Fluency & Coherence (Speaking)** | Mengandalkan konektor mekanis di setiap awal kalimat (*Moreover, Furthermore, Besides that*). | Mengalirkan argumen satu ide utama per paragraf menggunakan rujukan halus (*this disparity, such measures*). |
| **Lexical Resource (Writing & Speaking)** | Menghafal kata bombastis yang meleset konteks atau salah kolokasi (*do a research, big rain*). | Memakai kolokasi akademis presisi dan kosakata kurang umum (*less common lexis*) secara alami dengan minim salah eja. |
| **Grammatical Range & Accuracy (Writing & Speaking)** | Mencoba kalimat panjang namun penuh comma splice, salah SVA, dan kehilangan artikel. | Menggunakan variasi klausa kompleks secara luwes dengan **mayoritas kalimat (>50%) bebas error sepenuhnya**. |

Perhatikan kontras kalimat kandidat pada esai kebijakan transportasi berikut:
- ❌ *Public transport is good, many workers use train every day, moreover government must build more station.* -> ✅ *Expanding commuter rail networks offers substantial economic benefits, as reliable transit enables urban workers to commute efficiently without adding to road congestion.*`,
        examples: [
          {
            sentence:
              'Although widening metropolitan highways brings temporary relief, long-term mobility depends far more heavily on integrated mass transit.',
            translation:
              'Meskipun pelebaran jalan raya metropolitan membawa kelegaan sementara, mobilitas jangka panjang bergantung jauh lebih besar pada transportasi massal terpadu.',
            explanation:
              'Kalimat kompleks bebas error (klausa konsesi Although + komparasi terukur far more heavily) yang langsung mengangkat skor GRA dan LR ke level Band 7.5.',
            isCorrect: true,
          },
          {
            sentence:
              'Widening highway is temporary solution, commuters still stuck in traffic jam every morning.',
            translation:
              'Pelebaran jalan raya adalah solusi sementara, komuter tetap terjebak kemacetan setiap pagi.',
            explanation:
              'Mengandung 3 kesalahan sekaligus yang menahan skor di Band 5.5: tanpa artikel (a temporary solution), comma splice, dan tanpa kopula were/are stuck.',
            isCorrect: false,
          },
        ],
      },
    ],
    keyTakeaways: [
      'Di jalur Academic, amankan minimal 30/40 benar untuk Band 7.0 dan 33/40 benar untuk Band 7.5 pada Reading.',
      'Rata-rata komponen .25 naik ke .5 dan .75 naik ke band bulat berikutnya (misal 6.75 menjadi Band 7.0).',
      'Band 7.0+ menuntut ketuntasan menjawab seluruh prompt, kohesi rujukan alami, kolokasi tepat, serta >50% kalimat kompleks bebas error.',
    ],
    nextLessonId: 'ielts-02',
  },
  {
    id: 'ielts-02',
    trackId: 'ielts-prep',
    slug: 'ielts-listening-traps-strategies',
    title: 'Listening Section 1 & 2: Distractor Self-Correction, Peta Spatial, & Diagram Proses',
    order: 2,
    summary:
      'Kuasai keterampilan bertahan dan meraih skor penuh di Listening Section 1 dan 2: prediksi 30 detik, ejaan huruf dan angka rawan tertukar, eliminasi distractor koreksi diri, pelabelan peta spasial, dan diagram alir.',
    readTimeMin: 12,
    difficulty: 'IELTS 6.5+',
    objectives: [
      'Memanfaatkan jeda pratinjau 30-45 detik untuk memprediksi kelas kata, satuan angka, dan ejaan kode/nama di Section 1.',
      'Mendeteksi pola self-correction dan eliminasi opsi ketika pembicara meralat tanggal, harga, atau kategori.',
      'Menavigasi soal Map Labelling dan Process/Flowchart Completion di Section 2 menggunakan titik acuan dan preposisi arah.',
    ],
    sections: [
      {
        id: 'sec-ielts-2-1',
        title: '1. Pratinjau 30 Detik, Ejaan Nama/Kode, & Jebakan Angka Section 1',
        badge: 'Section 1 Survival',
        content: `Section 1 menguji percakapan transaksional dua orang (reservasi asrama, pendaftaran klinik, penyewaan loker). Kehilangan poin di Section 1 sangat merugikan karena bagian ini adalah ladang poin paling mudah menuju Band 7.5+.

**Protokol 30 Detik Sebelum Audio Berputar:**
1. **Kunci Batas Kata & Angka**: Lingkari instruksi seperti *ONE WORD AND/OR A NUMBER* agar tidak menulis artikel berlebih.
2. **Tebak Tipe Informasi per Celah**: Apakah celah meminta nama jalan (*Avenue/Lane*), kode pos alfanumerik (*MK4 9RJ*), biaya desimal, atau kata benda jamak?
3. **Siagakan Telinga pada Huruf & Angka Rawan Tertukar Penutur Indonesia**:
   - **Vokal Inggris**: A (/eɪ/), E (/iː/), I (/aɪ/) - kata *B-E-A-T-S* vs *B-I-T-S*.
   - **Konsonan Mirip**: G (/dʒiː/) vs J (/dʒeɪ/), V (/viː/) vs W (/ˈdʌb.əl.juː/).
   - **Belasan vs Puluhan**: **17** (*seven-TEEN*, tekanan akhir) vs **70** (*SEVEN-ty*, tekanan awal); harga **$14.50** vs **$14.15**.
   - **Huruf Ganda**: *"double R"* pada *F-A-R-R-E-L-L* atau *"hyphen"* pada nama majemuk.`,
        ruleBox: {
          formula:
            'Ejaan Vokal: A (/eɪ/) vs E (/iː/) vs I (/aɪ/) | Konsonan: G (/dʒiː/) vs J (/dʒeɪ/) | Tekanan Angka: -TEEN (akhir) vs -TY (awal)',
          explanation:
            'Kesalahan satu huruf pada nama orang atau kehilangan akhiran jamak -s langsung membuat butir soal bernilai 0.',
          pitfall:
            'Menulis simbol mata uang dua kali jika simbol £ atau $ sudah tercetak di depan kotak jawaban.',
        },
        callout: {
          type: 'warning',
          title: 'Watch Out! (Learner Corpus): Akhiran -s dan Tanggal Ordinal',
          text: 'Perhatikan keselarasan tata bahasa di sekitar celah: jika tertulis "includes free [___]" tanpa artikel "a/an", jawaban hampir pasti uncountable noun (misal: parking, insurance) atau plural noun berakhiran -s (misal: towels, meals).',
        },
      },
      {
        id: 'sec-ielts-2-2',
        title: '2. Mengenali Paraphrase Lisan & Mengeliminasi Distractor Koreksi Diri',
        badge: 'Distractor Elimination',
        content: `Di hampir setiap nomor IELTS Listening, pembicara sengaja menyebut **dua hingga tiga kandidat jawaban**, lalu membatalkan kandidat pertama melalui sanggahan atau koreksi diri (*self-correction*):

| Jenis Jebakan Audio | Kalimat Pengecoh di Rekaman | Sinyal Revisi / Pembatalan | Jawaban Sah yang Ditulis |
|---|---|---|---|
| **Koreksi Jadwal** | *"Shall we book the workshop for **14th May**?"* | *"Oh wait, the lab is closed then; let's move it to **21st May**."* | \`21 May\` / \`21st May\` |
| **Batas Anggaran** | *"The deluxe pass is **$85** per term."* | *"That's beyond my budget, so I'll stick with the **$55** student tier."* | \`55\` (jika \`$\` sudah tercetak) |
| **Negasi Halus** | *"We initially packed **blankets** and **torches**."* | *"Thankfully the cabin provides bedding, so only bring **torches**."* | \`torches\` |

Jangan langsung terpaku pada kata pertama yang terdengar cocok. Tunggu 2-3 detik hingga klausa selesai untuk memastikan lawan bicara menyetujuinya, bukan meralatnya:
- ❌ Menulis **Tuesday** saat mendengar *"We usually meet on Tuesday..."* -> ✅ Menulis **Thursday** setelah kalimat utuh *"...though for this week only we've shifted it to Thursday."*`,
        callout: {
          type: 'tip',
          title: 'Study Tip: Latihan Mencoret Kandidat Gagal di Kertas Buram',
          text: 'Saat berlatih soal multiple-select (memilih 2 dari 5 huruf A-E), tulis kelima huruf kecil di catatan lalu coret huruf begitu pembicara berkata "no longer needed", "postponed", atau "too pricey".',
        },
      },
      {
        id: 'sec-ielts-2-3',
        title: '3. Section 2 Monolog: Map Labelling & Process/Flowchart Completion',
        badge: 'Spatial & Process',
        content: `Section 2 menampilkan satu pembicara (pemandu taman nasional, koordinator orientasi kampus, kurator pameran) yang sering memandu pendengar membaca **peta/denah** atau **diagram alir mekanis**.

**3 Langkah Menaklukkan Map Labelling Tanpa Tersesat:**
1. **Temukan Titik Awal & Kompas**: Lingkari label **You are here / Main Entrance** dan tanda panah mata angin (*North/South/East/West*) sebelum rekaman mulai.
2. **Ikuti Jari di Jalur Peta**: Setiap soal baru hampir selalu kembali ke titik jangkar (*"Back at the central fountain, if you take the eastern footpath..."*) atau melanjutkan langkah sebelumnya.
3. **Kuasai Preposisi Lokasi & Gerak**:
   - *directly opposite / facing*: tepat di seberang berhadapan
   - *adjacent to / right beside*: bersebelahan persis
   - *just beyond the footbridge*: tepat melewati jembatan penyeberangan
   - *in the far north-west corner*: di sudut paling barat laut
   - *branching off to your left*: bercabang ke arah kiri Anda

**Untuk Flowchart / Diagram Proses di Section 2:**
Ikuti nomor soal secara berurutan (atas ke bawah atau searah panah) dan dengarkan verba aksi fisik seperti *sorted, compressed, pumped through, cooled, stored in*.`,
        examples: [
          {
            sentence:
              'Once you cross the timber bridge from the visitor lobby, ignore the first turning and look to the glass pavilion directly opposite the lily pond; that houses our botanical archive.',
            translation:
              'Begitu Anda menyeberangi jembatan kayu dari lobi pengunjung, abaikan belokan pertama dan lihat ke paviliun kaca tepat di seberang kolam teratai; bangunan itulah yang menyimpan arsip botani kami.',
            explanation:
              'Pemandu memberi rambu "ignore the first turning" sebagai distractor sebelum mengunci lokasi "directly opposite the lily pond".',
            isCorrect: true,
          },
        ],
      },
    ],
    keyTakeaways: [
      'Gunakan jeda 30 detik murni untuk membaca soal berikutnya dan memprediksi kelas kata atau format angka.',
      'Waspadai sinyal ralat seperti actually, sorry, wait, originally, dan ruled out sebelum mengunci jawaban.',
      'Pada Map Labelling, kunci posisi Main Entrance + arah mata angin, lalu ikuti alur dengan ujung kursor/pensil.',
    ],
    prevLessonId: 'ielts-01',
    nextLessonId: 'ielts-03',
  },
  {
    id: 'ielts-03',
    trackId: 'ielts-prep',
    slug: 'ielts-listening-academic-consensus-and-notes',
    title: 'Listening Section 3 & 4: Sikap Pembicara (Hedging), Konsensus Akademik, & Note Completion',
    order: 3,
    summary:
      'Taklukkan dua bagian tersulit IELTS Listening: melacak sikap dan kesepakatan akhir diskusi riset Section 3 serta menjaga akurasi Note/Table Completion bertarget ONE WORD ONLY sepanjang kuliah tanpa jeda Section 4.',
    readTimeMin: 12,
    difficulty: 'IELTS 6.5+',
    objectives: [
      'Membedakan opini pribadi, keraguan halus (hedging), dan konsensus final antara mahasiswa dan pembimbing di Section 3.',
      'Menggunakan kata sinyal wacana (signposting) dan hierarki catatan untuk mengikuti 10 soal kuliah Section 4 tanpa kehilangan jejak.',
      'Menerapkan disiplin ONE WORD ONLY dengan memeriksa kecocokan tata bahasa dan parafrase sinonim.',
    ],
    sections: [
      {
        id: 'sec-ielts-3-1',
        title: '1. Section 3 Diskusi Riset: Sikap Pembicara, Hedging, & Pelacakan Konsensus',
        badge: 'Attitude & Consensus',
        content: `Section 3 menghadirkan 2 hingga 3 pembicara akademis (misalnya dua mahasiswa membedah proposal lapangan bersama dosen). Soal pilihan ganda dan pencocokan sikap (*What do the students agree to change?*) menguji kemampuan membedakan **usulan awal** dari **keputusan bersama**.

**Kamus Sinyal Sikap & Konsensus di Section 3:**
- **Keraguan Halus (*Reservation / Hedging*)**: *"I see where you're coming from, though wouldn't a postal survey yield a low response rate?"* -> Pembicara **meragukan**, bukan menyetujui!
- **Penolakan Sopan**: *"That might be overly ambitious given our four-week timeframe."* -> Usulan **dibatalkan**.
- **Konsensus Akhir (*Final Agreement*)**: *"Fair point. Let's narrow the interviews to coastal households then." / "Right, that's settled."* -> Inilah **jawaban benar**.

Ketika mengerjakan soal **Matching Classification** (mencocokkan daftar referensi/metode ke kategori *A: Definite / B: Possible / C: Rejected*), perhatikan intonasi turun yang tegas vs intonasi menggantung (*might, perhaps, worth checking first*).`,
        ruleBox: {
          formula:
            'Usulan Pembicara A -> Keberatan/Hedging Pembicara B (though / wouldn\'t that...) -> Konsensus Akhir (Let\'s go with / That makes sense)',
          explanation:
            'Jawaban soal "What do both students agree on?" tidak pernah berasal dari ide yang hanya didukung satu orang lalu disanggah rekannya.',
          pitfall:
            'Memilih opsi hanya karena satu pembicara terdengar sangat antusias di detik awal sebelum dosen menunjukkan kelemahannya.',
        },
      },
      {
        id: 'sec-ielts-3-2',
        title: '2. Section 4 Monolog Kuliah Tanpa Jeda: Signposting & Kontras Gagasan',
        badge: 'Lecture Discourse',
        content: `Berbeda dari Section 1-3 yang terbelah dua oleh jeda tengah, **Section 4 memutar seluruh 10 soal (No. 31-40) dalam satu tarikan kuliah utuh**. Agar tidak tertinggal ketika satu nomor terlewat, gunakan **dua jangkar orientasi sekaligus**: subjudul tercetak di lembar catatan dan kata sinyal (*signposting*) dari dosen.

| Fungsi Wacana Kuliah | Frasa Signposting di Audio | Aksi Kandidat di Lembar Soal |
|---|---|---|
| **Pindah Subtopik Baru** | *"Turning now to marine applications..." / "Let's move on to..."* | Lompat ke **Subjudul Tebal** berikutnya (penyelamat utama jika sempat terlewat 1 nomor!). |
| **Sebab & Pemicu** | *"This decline stemmed largely from..." / "What drove this was..."* | Siapkan jawaban untuk bullet bertuliskan *caused by / due to / result of*. |
| **Kontras Tajam** | *"Unlike early prototypes, modern turbines..." / "Conversely..."* | Perhatikan baris tabel pembanding antara periode lama vs baru. |
| **Penekanan Definisi/Istilah** | *"A phenomenon known as..." / "What ecologists term..."* | Bersiap menyalin satu kata benda teknis yang diucapkan sedikit lebih lambat dan jelas. |`,
        callout: {
          type: 'exam-tip',
          title: 'Test Tip: Jangan Pernah Berhenti Menunggu Satu Soal Terlewat',
          text: 'Selalu tahan pandangan pada DUA nomor sekaligus (soal aktif + kata kunci soal di bawahnya). Jika kata kunci soal berikutnya sudah terdengar, berarti soal aktif sudah lewat; segera ikuti nomor berikutnya!',
        },
      },
      {
        id: 'sec-ielts-3-3',
        title: '3. Disiplin Ketat `ONE WORD ONLY` pada Note & Table Completion',
        badge: 'Precision Gap-Fill',
        content: `Mayoritas Section 4 masa kini memakai format **Complete the notes below. Write ONE WORD ONLY for each answer.** Kalimat di catatan soal selalu merupakan **parafrase ringkas** dari kalimat panjang dosen, tetapi **kata pengisi celah diambil persis tanpa diubah** dari ucapan dosen.

**3 Pemeriksaan Wajib Sebelum Pindah ke Nomor Berikutnya:**
1. **Jangan Tulis Ulang Kata yang Sudah Tercetak Sebelum Celah**:
   Jika soal menulis \`constructed from recycled [___]\` dan audio menyebut *"built out of recycled **timber**"*, tulis \`timber\` saja, bukan \`recycled timber\`!
2. **Uji Kecocokan Artikel & Kata Kerja**:
   - Tertulis \`an [___] layer\` -> Kata wajib berawalan bunyi vokal (misal \`insulating\`, bukan \`protective\`).
   - Tertulis \`reduces soil [___]\` -> Membutuhkan uncountable noun atau plural noun (misal \`erosion\`).
3. **Bandingkan Kesalahan Klasik Kandidat**:
- ❌ Audio: *"relies on **microbial** activity"* | Soal: \`depends on [___] processes\` -> Kandidat menulis \`microbial activity\` (2 kata = SALAH) -> ✅ Tulis \`microbial\` (1 kata sifat yang sudah diikuti kata *processes*).`,
        examples: [
          {
            sentence:
              'Whereas nineteenth-century surveyors attributed marsh shrinkage to seasonal drought, core sediment analysis now points to intensive drainage.',
            translation:
              'Sementara peneliti abad ke-19 mengaitkan penyusutan rawa dengan kekeringan musiman, analisis inti sedimen kini menunjuk pada drainase intensif.',
            explanation:
              'Struktur kontras "Whereas... now points to..." memisahkan teori lama yang keliru (drought = distractor) dari bukti ilmiah terkini (drainage = kunci).',
            isCorrect: true,
          },
        ],
      },
    ],
    keyTakeaways: [
      'Di Section 3, lacak persetujuan akhir kedua pembicara setelah keberatan halus (though, wouldn\'t that...), bukan klaim pembuka.',
      'Di Section 4, jadikan subjudul catatan dan signposting dosen sebagai jangkar agar tidak kehilangan 3-4 soal beruntun.',
      'Pada instruksi ONE WORD ONLY, ambil persis 1 kata dari audio tanpa menyertakan artikel atau kata sifat yang sudah diparafrase soal.',
    ],
    prevLessonId: 'ielts-02',
    nextLessonId: 'ielts-04',
  },
  {
    id: 'ielts-04',
    trackId: 'ielts-prep',
    slug: 'ielts-reading-question-types',
    title: 'Reading Factual & Descriptive: Skimming/Scanning, Gap-Fill Tata Bahasa, & True / False / Not Given',
    order: 4,
    summary:
      'Kuasai fondasi kecepatan dan akurasi Passage 1 IELTS Reading: kombinasi skimming-scanning jangkar faktual, pengisian celah berbasis tata bahasa, serta pembedaan matematis antara False dan Not Given.',
    readTimeMin: 13,
    difficulty: 'IELTS 6.5+',
    objectives: [
      'Menyelesaikan Passage 1 (teks faktual/deskriptif) dalam 15-17 menit dengan teknik skimming struktur dan scanning jangkar keras.',
      'Menjawab soal Short-Answer, Notes, Table, dan Diagram Completion melalui prediksi kelas kata dan batas jumlah kata.',
      'Membedakan TRUE, FALSE, dan NOT GIVEN secara objektif tanpa terjebak asumsi dunia nyata atau komparasi palsu.',
    ],
    sections: [
      {
        id: 'sec-ielts-4-1',
        title: '1. Anatomi Passage 1: Skimming Gambaran Umum vs Scanning Jangkar Faktual',
        badge: 'Speed & Location',
        content: `Passage 1 umumnya memaparkan sejarah teknologi, fenomena alam, atau penemuan arkeologi secara faktual dan kronologis. Target waktu ideal Passage 1 adalah **maksimal 16 menit** agar Anda menyimpan 20 menit untuk Passage 2 dan 24 menit untuk Passage 3 yang jauh lebih abstrak.

**Urutan Kerja Efisien (Jangan Membaca Lambat Kata demi Kata di Awal!):**
1. **Skim Makro (90 Detik)**: Baca judul, subjudul miring (*italicized strapline*), kalimat pembuka tiap paragraf, dan catatan kaki (*glossary*) untuk memetakan alur topik per paragraf.
2. **Kunci Jangkar Keras di Soal (*Scanning Anchors*)**: Lingkari elemen yang tidak bisa diparafrase: **nama tokoh** (*Dr. Halvorsen*), **angka/abad** (*1890s, 42%*), **nama geografis**, atau **istilah teknis bercetak miring**.
3. **Baca Intensif Hanya di Zona Bukti (2-3 Kalimat)**: Begitu jangkar ditemukan di teks, perlambat bacaan dan bedah struktur kalimat pembuktinya secara teliti.`,
        callout: {
          type: 'tip',
          title: 'Study Tip: Kenali Soal Berurutan vs Soal Melompat',
          text: 'True/False/Not Given, Sentence Completion, dan Short-Answer hampir selalu muncul BERURUTAN mengikuti alur teks. Sebaliknya, Diagram/Label Completion kadang terpusat di 1-2 paragraf deskripsi fisik saja.',
        },
      },
      {
        id: 'sec-ielts-4-2',
        title: '2. Notes, Flowchart, & Diagram Completion: Prediksi Slot Tata Bahasa',
        badge: 'Completion Mastery',
        content: `Pada soal melengkapi catatan atau label diagram tanpa kotak pilihan kata, Anda wajib menyalin kata **persis sebagaimana tertulis di bacaan** tanpa mengubah bentuknya:

**Metode 3-Langkah Anti-Salah:**
1. **Cek Batas Kata Eksak**: *ONE WORD ONLY* vs *NO MORE THAN TWO WORDS AND/OR A NUMBER*. Menulis 3 kata saat batasnya 2 kata otomatis bernilai 0.
2. **Prediksi Slot Gramatikal Sebelum Mencari di Teks**:
   - \`a layer of [___] clay\` -> membutuhkan Adjective atau Noun modifier sebelum *clay*.
   - \`water is channeled into [___]\` -> membutuhkan Plural Noun atau Uncountable Noun (karena tanpa *a/an*).
3. **Cocokkan Sinonim Pembungkus**: Temukan kata kerja atau preposisi di teks yang memparafrase kalimat soal:
   - Soal: \`prevented moisture from entering the [___]\`
   - Teks: *"...sealed the **inner vault** against dampness."* -> Jawaban: \`inner vault\` (2 kata, persis dari teks).`,
        ruleBox: {
          formula:
            'Cek Batas Kata -> Prediksi Kelas Kata Celah -> Pindai Jangkar & Parafrase -> Salin Verbatim dari Teks -> Baca Ulang Tata Bahasa',
          explanation:
            'Jika kata yang Anda salin membuat kalimat soal menjadi pincang secara tata bahasa, berarti Anda mengambil potongan frasa yang salah.',
          pitfall:
            'Mengubah kata kerja teks menjadi bentuk -ing sendiri padahal instruksi meminta kata langsung dari bacaan ("from the passage").',
        },
      },
      {
        id: 'sec-ielts-4-3',
        title: '3. Matriks Presisi `True / False / Not Given` pada Teks Faktual',
        badge: 'TFNG Logic',
        content: `Kesalahan terbesar peserta IELTS adalah menyamakan **FALSE** dengan **NOT GIVEN**. Gunakan aturan pembuktian mutlak berikut pada teks faktual:

| Putusan | Definisi Logis | Bukti Teks Contoh | Pernyataan Soal & Analisis |
|---|---|---|---|
| **TRUE** | Fakta di soal 100% terbukti melalui parafrase setara. | *"Only adult female crabs migrate to deeper trenches in autumn."* | *"Male crabs remain outside the deep trenches during the autumn migration."* -> **TRUE** (kata *Only* mengunci pengecualian secara pasti). |
| **FALSE** | Teks memuat fakta yang **mustahil benar bersamaan** (kontradiksi langsung). | *"Initial field trials lasted less than four months."* | *"Researchers monitored the initial trials for over half a year."* -> **FALSE** (<4 bulan bertentangan langsung dengan >6 bulan). |
| **NOT GIVEN** | Teks **tidak memberi informasi pembanding** untuk membenarkan maupun menyangkal. | *"Sensors were installed across twelve geothermal wells in North Sulawesi."* | *"North Sulawesi possesses more geothermal wells than any other province."* -> **NOT GIVEN** (komparasi *more... than* tidak pernah dibahas teks!). |

Waspadai **4 Kata Pemicu Jebakan TFNG**: kata pembatas mutlak (*exclusively, solely, all*), frekuensi (*rarely, predominantly*), komparasi baru (*more effective than*), dan hubungan sebab-akibat palsu (*A happened because of B* padahal teks hanya menyebut A dan B terjadi berdekatan).
- ❌ Mengandalkan logika umum luar teks (*"Pasti mahal jadi TRUE"*) -> ✅ Menguji apakah kalimat teks secara eksplisit membuktikan atau membantah klaim soal.`,
        examples: [
          {
            sentence:
              'Passage: "Although bamboo scaffolding was widely adopted across coastal ports, municipal fire codes restricted its height to four storeys." -> Statement: "Coastal ports prohibited all use of bamboo scaffolding." (Answer: FALSE)',
            translation:
              'Teks menyatakan perancah bambu dipakai luas dengan batas empat lantai; klaim bahwa seluruh penggunaannya dilarang bertentangan langsung (FALSE).',
            explanation:
              'Batas tinggi 4 lantai membuktikan bambu diizinkan hingga batas tersebut, sehingga klaim "prohibited all use" terbukti salah.',
            isCorrect: true,
          },
        ],
      },
    ],
    keyTakeaways: [
      'Selesaikan Passage 1 dalam ~16 menit dengan memindai nama, angka, dan istilah teknis terlebih dahulu.',
      'Pada soal completion dari teks, salin kata verbatim sesuai batas jumlah kata dan pastikan kalimatnya gramatikal.',
      'Pilih FALSE hanya jika ada bukti teks yang bertentangan langsung; jika komparasi atau kausalitasnya tidak disebut, pilih NOT GIVEN.',
    ],
    prevLessonId: 'ielts-03',
    nextLessonId: 'ielts-05',
  },
  {
    id: 'ielts-05',
    trackId: 'ielts-prep',
    slug: 'ielts-reading-discursive-headings-and-ynng',
    title: 'Reading Discursive & Argumentative: Matching Headings/Features, MCQ, & Yes / No / Not Given',
    order: 5,
    summary:
      'Taklukkan Passage 2 dan 3 IELTS Reading yang sarat perdebatan ilmiah: membedakan Matching Headings dari Matching Information, mengatribusikan teori peneliti, mengeliminasi pengecoh MCQ, serta menguasai Yes / No / Not Given.',
    readTimeMin: 13,
    difficulty: 'IELTS 6.5+',
    objectives: [
      'Membedakan strategi pengerjaan Matching Headings (gagasan payung paragraf) dari Matching Information (lokasi detail spesifik).',
      'Melacak klaim multi-peneliti pada Matching Features dan menyingkirkan 3 pola distractor utama pada MCQ panjang.',
      'Menerapkan protokol 3-uji pada Yes / No / Not Given (opini penulis) serta Summary Completion dengan Word Bank.',
    ],
    sections: [
      {
        id: 'sec-ielts-5-1',
        title: '1. Matching Headings vs Matching Information: Gagasan Payung vs Detail Spesifik',
        badge: 'Paragraph Mapping',
        content: `Banyak kandidat kehilangan 15 menit karena menyamakan dua tipe soal pemetaan paragraf yang cara kerjanya **berlawanan 180 derajat**:

| Aspek Taktis | Matching Headings (\`i, ii, iii...\`) | Matching Information (\`Paragraph A - G\`) |
|---|---|---|
| **Apa yang Dicari?** | **Ide utama/payung** keseluruhan satu paragraf. | **Satu potongan detail spesifik** (contoh, alasan, keterbatasan, definisi). |
| **Aturan Pemakaian** | Satu paragraf = maksimal satu heading (heading sisa adalah pengecoh). | Tidak berurutan; satu paragraf bisa dipakai lebih dari sekali jika disebutkan *NB: You may use any letter more than once*. |
| **Urutan Kerja Terbaik** | **Baca paragraf dulu** (fokus kalimat ke-1, kalimat setelah *However/Yet*, dan kalimat penutup), rumuskan intinya sendiri, **baru** cocokkan ke daftar heading! | Garis bawahi jenis informasi (*an example of / a reference to a flaw*) lalu pindai rantai sinonim dan rujukan kata ganti di teks. |

**Jebakan Nomor 1 di Matching Headings (*Word-Match Distractor*):**
Jika sebuah paragraf menyebut contoh singkat *"early steam locomotives"* untuk menjelaskan bagaimana **standarisasi zona waktu lahir**, heading palsu akan berbunyi *"iv. Improvements in steam locomotive speed"*, sedangkan heading benar berbunyi *"vii. Why uniform timekeeping became necessary"*.`,
        callout: {
          type: 'exam-tip',
          title: 'Test Tip: Perhatikan Kalimat Pivot "However / Yet / Nevertheless"',
          text: 'Pada paragraf diskursif Passage 2-3, kalimat pertama sering memaparkan anggapan lama, lalu kalimat kedua yang diawali However/Yet memuat tesis sebenarnya dari paragraf tersebut!',
        },
      },
      {
        id: 'sec-ielts-5-2',
        title: '2. Matching Features (Multi-Peneliti) & Eliminasi Distractor MCQ Passage 3',
        badge: 'Discursive Debate',
        content: `Passage 2 dan 3 sering mempertemukan 3-5 ilmuwan (*Dr. Kwon, Professor Alvarez, Lin & Patel*) yang saling mengkritik metodologi.

**Strategi Matching Features (Peneliti -> Klaim):**
1. Tandai **setiap kemunculan nama peneliti** di seluruh bacaan terlebih dahulu (satu nama sering muncul kembali 2 paragraf kemudian!).
2. Hati-hati terhadap **kutipan sanggahan**: jika teks menulis *"Alvarez dismisses Kwon's assumption that vocal pitch is innate"*, maka klaim *"vocal pitch is innate"* adalah milik **Kwon**, sedangkan sikap membantahnya adalah milik **Alvarez**.

**3 Pola Distractor Klasik pada Multiple Choice (A/B/C/D):**
- **Half-True + Extreme Twist**: Separuh kalimat benar sesuai teks, tetapi diselipi kata mutlak seperti *completely eliminated, the sole factor, impossible*.
- **Reversed Causality**: Teks menyatakan A memicu B; opsi membalik B memicu A.
- **Unrelated Word Collage**: Menggabungkan 3 istilah asli dari paragraf ke dalam hubungan baru yang tidak pernah diklaim penulis.`,
        ruleBox: {
          formula:
            'Matching Features: Tandai Semua Nama -> Pisahkan Pengutip vs Pemilik Klaim | MCQ: Baca Stem Soal -> Cari Bukti di Teks -> Eliminasi Ekstrem/Kausalitas Terbalik',
          explanation:
            'Soal MCQ 4-opsi selalu berurutan mengikuti paragraf teks; baca pertanyaan (stem) terlebih dahulu untuk mengunci paragraf target sebelum membaca opsi A-D.',
        },
      },
      {
        id: 'sec-ielts-5-3',
        title: '3. `Yes / No / Not Given` (Sikap Penulis) & Summary Completion Ber-Word Bank',
        badge: 'Writer Stance',
        content: `Berbeda dari *True/False/Not Given* yang menguji fakta objektif, **Yes / No / Not Given** menguji **opini, evaluasi, dan klaim penulis** di Passage 3. Perhatikan polaritas kata sifat dan adverbia evaluatif penulis (*short-sighted, promising, overstated, unconvincing*).

**Protokol Pembuktian 3-Uji:**
1. **YES**: Anda dapat menunjuk kalimat penulis yang mendukung sikap tersebut (misal penulis menyebut kebijakan itu *ill-conceived* <-> soal menulis *poorly planned*).
2. **NO**: Anda dapat **menulis ulang pernyataan soal menjadi kebalikannya** berdasarkan sikap eksplisit penulis (misal penulis menyebut hasil studi itu *largely inconclusive*, sedangkan soal mengklaim *the findings settled the debate definitively*).
3. **NOT GIVEN**: Topiknya disebut sekilas, tetapi penulis **tidak menyatakan sikap/penilaian** atas perbandingan di soal.

**Summary Completion dengan Word Bank (Huruf A - H):**
Jika disediakan kotak pilihan kata berhuruf, jawaban yang diketik/dipilih adalah **hurufnya (A-H)**, dan kata di dalam kotak hampir selalu merupakan **sinonim atau bentuk kelas kata setara** (Adjective, Noun, Past Participle) dari kata di teks:
- ❌ Memilih kata dari kotak yang maknanya mirip tetapi salah kelas kata (*succeeded* [Verb] setelah kata *a remarkable [___]* yang butuh Noun *breakthrough*) -> ✅ Saring kotak A-H berdasarkan **kelas kata dulu**, baru cocokkan sinonimnya!`,
        examples: [
          {
            sentence:
              'Writer: "Proponents celebrate algorithmic hiring as wholly impartial, yet such optimism overlooks the historical biases encoded within training datasets." -> Claim: "The writer doubts that algorithmic hiring is genuinely free of bias." (Answer: YES)',
            translation:
              'Penulis menyanggah optimisme pendukung ("yet such optimism overlooks..."), yang membuktikan penulis meragukan klaim netralitas tersebut (YES).',
            explanation:
              'Kata kerja evaluatif "overlooks" setelah sinyal kontras "yet" menyingkap sikap kritis penulis secara tegas.',
            isCorrect: true,
          },
        ],
      },
    ],
    keyTakeaways: [
      'Kerjakan Matching Headings dengan membaca paragraf lebih dulu agar tidak terpancing kata tunggal yang sama (word-match trap).',
      'Pada Matching Features, bedakan ilmuwan yang mencetuskan teori dari ilmuwan kedua yang mengutip untuk membantahnya.',
      'Pada Yes/No/Not Given, lacak kata evaluatif penulis (yet, overstated, flawed, convincing) dan jangan menyamakan Y/N dengan T/F di lembar jawaban!',
    ],
    prevLessonId: 'ielts-04',
    nextLessonId: 'ielts-06',
  },
  {
    id: 'ielts-06',
    trackId: 'ielts-prep',
    slug: 'academic-task-1-data-reporting',
    title: 'Academic Writing Task 1: Mandatory Overview, Seleksi Data Kunci, Komparasi Angka, Siklus Proses & Peta',
    order: 6,
    summary:
      'Kuasai laporan visual 150+ kata dalam 20 menit untuk seluruh 6 format Academic Task 1 (grafik garis/batang/pai, tabel, diagram proses, dan peta spasial), lengkap dengan sesi bedah naskah Examiner Doctor.',
    readTimeMin: 14,
    difficulty: 'IELTS 6.5+',
    objectives: [
      'Menulis paragraf Overview wajib yang merangkum 2-3 pola makro tanpa angka mikro maupun spekulasi opini.',
      'Membandingkan proporsi, pecahan, dan proyeksi masa depan secara akurat serta memperbaiki draf Band 5.5 melalui Examiner Doctor.',
      'Menyusun laporan Diagram Proses (linear vs siklus) dan Peta Transformasi dengan pasif serta orientasi kompas presisi.',
    ],
    sections: [
      {
        id: 'sec-ielts-6-1',
        title: '1. Cetak Biru 4 Paragraf, Aturan Mutlak Overview, & Proyeksi Masa Depan',
        badge: 'Task Achievement',
        content: `Academic Task 1 menuntut laporan analitis objektif minimal **150 kata dalam 20 menit** (*Summarize the information by selecting and reporting the main features, and make comparisons where relevant*).

**Struktur 4 Paragraf Band 7.5+:**
1. **Introduction (1 kalimat, ~25 kata)**: Parafrase keterangan grafik (apa + di mana + rentang waktu) tanpa menyalin bulat-bulat kalimat soal.
2. **Overview (2 kalimat, ~40 kata - WAJIB!)**: Rangkum 2-3 pola makro paling mencolok (tren umum naik/turun, kategori tertinggi/terendah sepanjang periode, atau titik persilangan utama) **tanpa mencantumkan angka spesifik** dan **tanpa menebak penyebab di luar data**.
3. **Body 1 (3-4 kalimat)**: Kelompokkan kategori berpola serupa dengan angka kunci awal, puncak, dan akhir.
4. **Body 2 (3-4 kalimat)**: Bahas kelompok kontras atau kategori sisanya sambil membandingkannya langsung terhadap Body 1.

**Kaidah Tense Berdasarkan Tahun Grafik:**
- Tahun lampau murni (*2000 - 2020*): gunakan **Past Simple** (*rose, accounted for*).
- Grafik tanpa keterangan waktu: gunakan **Present Simple**.
- Proyeksi tahun depan (*2035 / 2050*): jangan pakai *will* terus-menerus; gunakan pasif impersonal: *Solar capacity **is projected to** / **is forecast to** / **is expected to** reach 48% by 2040.*`,
        ruleBox: {
          formula:
            'Tanpa Overview Jelas -> Skor TA Tertahan Band 5.0 | Ada Spekulasi Alasan Luar Grafik -> Potong Skor TA | Proyeksi Depan -> is projected / forecast to + V1',
          explanation:
            'Penguji mencari kemampuan memilah Main Feature (titik ekstrem, pembalikan urutan, dominasi) dari detail remeh (menyebutkan 12 angka satu per satu secara mekanis seperti daftar belanja).',
          pitfall:
            'Menulis kalimat penutup berisi opini seperti "In conclusion, governments must subsidize rail" - Task 1 bukan esai opini!',
        },
      },
      {
        id: 'sec-ielts-6-2',
        title: '2. Tata Bahasa Angka Learner Corpus & Bedah Naskah *Examiner Doctor*',
        badge: 'Examiner Doctor',
        content: `Perhatikan ketepatan preposisi dan struktur perbandingan angka yang paling sering menjatuhkan skor GRA kandidat Indonesia di korpus Cambridge:

| Fungsi Perbandingan | Pola Salah (Band 5.5) | Pola Presisi (Band 7.5+) |
|---|---|---|
| **Selisih vs Titik Akhir** | *dropped **to** 12% (maksudnya turun sebesar 12% dari 40% ke 28%)* | *dropped **by** 12 percentage points, **from** 40% **to** 28%* |
| ** Kata Benda "Percent"** | *35 **percents** of households / a **35 percents** rise* | *35 **percent** of households / a **35-percent** increase* |
| **Konversi Pecahan Elegan** | *24%... 49%... 76%... (mengulang simbol % di tiap kalimat)* | *just under **a quarter** (24%), nearly **half** (49%), roughly **three-quarters** (76%)* |
| **Subjek Komparasi Setara** | *The rate of Surabaya was higher than **Semarang**.* | *The ridership rate in Surabaya was higher than **that of** Semarang.* |

### Klinik *Examiner Doctor* (Audit Draf Band 5.5 -> Band 8.0)
- ❌ **Draf Kandidat Band 5.5**: *Overall, bus passengers went down to 18% in 2024 because people bought more motorcycles. Meanwhile, MRT increased from 5 percents to 29 percents.* (3 cacat fatal: memasukkan angka di Overview, berspekulasi alasan *"because people bought..."* yang tidak ada di grafik, dan menulis *"percents"* jamak).
- ✅ **Revisi Examiner Band 8.0**: *Overall, municipal rail ridership expanded substantially over the decade, whereas conventional bus usage experienced a steady decline. Specifically, the share of commuters using the MRT surged almost sixfold from 5% in 2014 to 29% in 2024, overtaking buses (18%) at the end of the period.*`,
        callout: {
          type: 'warning',
          title: 'Watch Out! (Learner Corpus): Number vs Amount & Comprise',
          text: 'Gunakan "the number / proportion of commuters" untuk benda terhitung jamak, dan "the amount of electricity" untuk benda tak terhitung. Selain itu, tulis "comprised 30%" atau "was composed of 30%" (JANGAN pernah menulis "was comprised of").',
        },
      },
      {
        id: 'sec-ielts-6-3',
        title: '3. Diagram Proses (Siklus vs Linear) & Peta Transformasi Spasial',
        badge: 'Processes & Maps',
        content: `**A. Diagram Proses (*Man-Made Linear* vs *Natural Cyclical*):**
- **Overview Proses**: Sebutkan **jumlah total tahapan**, di mana proses dimulai, dan di mana berakhir (atau nyatakan sifat siklus berulangnya).
- **Tata Bahasa**: Proses industri buatan manusia didominasi **Present Simple Passive** (*Raw cocoa beans **are fermented** and **sun-dried** before **being roasted** at 130°C*), sedangkan siklus alam memakai **Present Simple Active** (*Water vapour **condenses** to form dense clouds*).

**B. Peta Komparasi (*Two-Map Transformation*):**
- **Overview Peta**: Rangkum karakter perubahan terbesar (misal pergeseran pulau nelayan pedesaan menjadi kawasan wisata terpadu lengkap dengan infrastruktur dermaga).
- **Orientasi Kompas & Kosakata Spesifik**:
  - Bangunan: *demolished / knocked down to make way for, converted into, relocated to the north-east, expanded.*
  - Pepohonan/Lahan: *cleared / felled, preserved / remained intact.*
  - Jalan/Akses: *pedestrianised (diubah jadi zona pejalan kaki), extended southwards, linked via a roundabout.*
- **Tense Peta**: *1995 vs 2020* -> **Past Simple Passive** (*was demolished*); *1995 vs Present/Now* -> **Present Perfect Passive** (*has been converted into*).`,
        examples: [
          {
            sentence:
              'Over the thirty-year span, the former timber warehouse along the eastern dock has been converted into a maritime museum, while the adjacent car park has been pedestrianised.',
            translation:
              'Sepanjang rentang tiga puluh tahun, bekas gudang kayu di sepanjang dermaga timur telah dialihfungsikan menjadi museum bahari, sementara lahan parkir di sebelahnya telah diubah menjadi area pejalan kaki.',
            explanation:
              'Menggabungkan orientasi spasial (eastern dock, adjacent), Present Perfect Passive untuk peta "hingga kini", dan verba transformasi spesifik.',
            isCorrect: true,
          },
        ],
      },
    ],
    keyTakeaways: [
      'Tulis Overview 2 kalimat yang bersih dari angka mikro dan nol spekulasi penyebab agar pintu Band 7.0+ terbuka.',
      'Bedakan preposisi tren secara tajam: rose BY 15% (selisih) vs rose TO 15% (angka akhir), dan jangan pernah menjamakkan kata percent.',
      'Gunakan Present Simple Passive untuk proses industri, serta kompas + kosakata alih fungsi bangunan untuk soal Peta.',
    ],
    prevLessonId: 'ielts-05',
    nextLessonId: 'ielts-07',
  },
  {
    id: 'ielts-07',
    trackId: 'ielts-prep',
    slug: 'writing-task-2-argumentative-mastery',
    title: 'Writing Task 2: 5 Tipe Prompt, 2-Body Blueprint, Kohesi Alami, & Proofreading Learner Corpus',
    order: 7,
    summary:
      'Kuasai esai argumentatif 250+ kata berbobot 2/3 nilai Writing: membedah 5 arketipe prompt resmi, menyusun 2-Body PEEL yang mendalam, mengganti konektor mekanis dengan kohesi rujukan alami, serta daftar audit 3 menit.',
    readTimeMin: 14,
    difficulty: 'IELTS 6.5+',
    objectives: [
      'Memetakan 5 tipe prompt Task 2 dalam rencana 5 menit awal agar tidak ada bagian pertanyaan yang terlewat.',
      'Membangun kohesi alami (referensi leksikal, konsesi, nominalisasi, dan hedging) tanpa menumpuk konektor hafalan.',
      'Menjalankan audit penyuntingan 3 menit terakhir untuk membasmi kesalahan SVA, artikel, rujukan kata ganti, dan ejaan.',
    ],
    sections: [
      {
        id: 'sec-ielts-7-1',
        title: '1. Membedah 5 Tipe Prompt & Cetak Biru 2-Body Paragraph (40 Menit)',
        badge: '5 Prompt Archetypes',
        content: `Luangkan **5 menit pertama** untuk membedah instruksi prompt dan merancang kerangka 4 paragraf (**Intro -> Body 1 -> Body 2 -> Conclusion**), **32 menit** menulis, dan **3 menit** menyunting:

| Tipe Prompt Resmi | Jebakan Fatal Penurun Skor TR ke Band 5.0-6.0 | Arsitektur 2-Body Blueprint Band 7.5+ |
|---|---|---|
| **1. To what extent do you agree or disagree?** | Duduk di tengah tanpa pendirian jelas (*50%-50% membingungkan*). | Nyatakan posisi tegas sejak tesis (setuju penuh atau setuju bersyarat *largely agree, provided that...*); Body 1 & 2 mengupas 2 alasan terkuat. |
| **2. Discuss both views and give your opinion** | Hanya membahas satu kubu atau baru menyebut opini pribadi di kalimat terakhir. | Body 1 membedah alasan kubu A secara adil; Body 2 membedah kubu B + alasan mengapa Anda berpihak ke B; opini sudah tertulis sejak Intro. |
| **3. Do the advantages outweigh the disadvantages?** | Sekadar mendaftar 1 kelebihan & 1 kekurangan tanpa menimbang mana yang lebih berat! | Akui sisi minor di Body 1 (*Admittedly...*), lalu buktikan di Body 2 mengapa sisi dominan jauh melampauinya (*far outweigh*). |
| **4. Causes / Problems & Solutions** | Menyebutkan **hanya 1 masalah** padahal prompt memakai jamak (*problems and solutions*). | Body 1 mengupas 2 akar masalah/pemicu spesifik; Body 2 menyajikan 2 solusi langsung yang menargetkan kedua masalah tersebut. |
| **5. Two-Part / Direct Questions** | Menjawab panjang pertanyaan ke-1 lalu menyisakan 1 kalimat tipis untuk pertanyaan ke-2. | Dedikasikan Body 1 penuh untuk Pertanyaan 1 dan Body 2 penuh untuk Pertanyaan 2 secara seimbang. |

Setiap Body Paragraph cukup mengembangkan **1 gagasan inti** (atau 2 poin terkait erat pada tipe jamak) dengan alur **Point -> Causal Explanation -> Concrete Example -> Link to Prompt**.`,
        ruleBox: {
          formula:
            '5 Menit Plan + 32 Menit Tulis (265-310 kata) + 3 Menit Audit | Intro (Parafrase + Tesis Jelas) -> Body 1 (PEEL) -> Body 2 (PEEL) -> Conclusion (Sintesis Tanpa Ide Baru)',
          explanation:
            'Penguji menghargai kedalaman kausalitas (menjelaskan MENGAPA dan BAGAIMANA suatu kebijakan berdampak) jauh di atas daftar 4 argumen dangkal tanpa pengembangan.',
        },
      },
      {
        id: 'sec-ielts-7-2',
        title: '2. Kohesi Fungsional, Nominalisasi, & Hedging (Anti Over-Linking)',
        badge: 'Natural Cohesion',
        content: `Salah satu ciri paling mencolok dari esai Band 6.0 adalah **over-linking**: memulai hampir setiap kalimat dengan kata sambung mekanis (*Firstly... Moreover... Furthermore... In addition... Last but not least...*). Deskriptor Band 7.0+ menuntut transisi yang tumbuh dari **rujukan makna di dalam kalimat**.

**3 Teknik Kohesi Alami Band 7.5+:**
1. **Rujukan Demonstratif + Kata Benda Payung (*This + Summary Noun*)**:
   Alih-alih menulis *"Moreover, it reduces stress"*, tulis *"This **scheduling flexibility** substantially reduces commuter fatigue."* (Jelas merujuk ke konsep di kalimat sebelumnya, tidak meninggalkan *it* yang ambigu!).
2. **Konsesi Subordinatif Terpadu**:
   Gabungkan keberatan lawan dan klaim utama dalam satu kalimat kompleks: *"Granted that subsidizing rural broadband entails steep upfront costs, the resulting educational equity justifies the expenditure."*
3. **Academic Hedging (Menghindari Klaim Mutlak Palsu)**:
   Ganti klaim ekstrem yang mudah dipatahkan (*"Remote work destroys teamwork for all employees"*) dengan kehati-hatian ilmiah (*"Fully remote arrangements **can inadvertently erode** informal mentorship among **junior staff**"*).`,
        callout: {
          type: 'exam-tip',
          title: 'Test Tip: Hindari Pembuka Klise Hafalan (Memorized Templates)',
          text: 'Jangan mengawali esai dengan frasa hafalan hampa seperti "Nowadays, this topic has sparked a heated debate since the dawn of globalization." Langsung parafrase isu spesifik pada prompt di kalimat pertama!',
        },
      },
      {
        id: 'sec-ielts-7-3',
        title: '3. Audit 3 Menit Terakhir: Daftar Periksa Cambridge Learner Corpus',
        badge: '3-Minute Proofread',
        content: `Simpan **3 menit terakhir** khusus untuk memindai 5 kesalahan fosil yang paling sering menjatuhkan skor GRA dan LR dari 7.0 ke 6.5:

1. **Rujukan Kata Ganti (*Pronoun Agreement*)**: Jika Anda menyebut *universities* (jamak), jangan merujuknya dengan *it* atau *its* di kalimat berikutnya -> gunakan *they / their*.
2. **Artikel pada Konsep Umum vs Spesifik**: *Education drives social mobility* (tanpa *The*), tetapi *The education provided in vocational colleges...* (spesifik -> wajib *The*).
3. **Larangan Kontraksi & Bahasa Lisan**: Ubah *don't, can't, kids, a lot of stuff* menjadi *do not, cannot, children/adolescents, a wide range of resources*.
4. **Konektor Palsu Indonesia-Inggris**:
- ❌ *Although electric buses are clean, **but** battery disposal remains costly.* -> ✅ *Although electric buses are clean, battery disposal remains costly.*
- ❌ *In the other hand, **beside that**, public awareness is low.* -> ✅ *On the other hand, public awareness remains limited; **furthermore**, municipal enforcement is uneven.*
5. **10 Kata Rawan Salah Eja di Task 2**: *accommodation, environment, government, occurred, undoubtedly, maintenance, necessary, opportunity, beneficial, technological*.`,
        examples: [
          {
            sentence:
              'While stricter packaging taxes may initially raise retail prices, such fiscal measures compel manufacturers to adopt biodegradable alternatives rapidly.',
            translation:
              'Meskipun pajak kemasan yang lebih ketat mungkin awalnya menaikkan harga eceran, kebijakan fiskal semacam itu mendorong produsen mengadopsi alternatif ramah urai secara cepat.',
            explanation:
              'Menampilkan konsesi (While), modal hedging (may initially raise), dan kohesi rujukan leksikal (such fiscal measures) dalam satu kalimat utuh.',
            isCorrect: true,
          },
        ],
      },
    ],
    keyTakeaways: [
      'Pastikan setiap kata jamak dan sub-pertanyaan di prompt terjawab utuh dengan posisi konsisten sejak paragraf pertama.',
      'Ganti tumpukan Moreover/Furthermore dengan rujukan This + kata benda ringkasan (this policy, such constraints).',
      'Sisakan 3 menit terakhir khusus memburu kesalahan SVA, artikel, double conjunction, dan ejaan kata frekuensi tinggi.',
    ],
    prevLessonId: 'ielts-06',
    nextLessonId: 'ielts-08',
  },
  {
    id: 'ielts-08',
    trackId: 'ielts-prep',
    slug: 'ielts-speaking-parts-1-2-3',
    title: 'Speaking Part 1, 2, & 3: Ekspansi Alami, Strategi Cue Card 1 Menit, Chunking //, & Diskursus Abstrak',
    order: 8,
    summary:
      'Kuasai wawancara lisan 11-14 menit secara luwes dan percaya diri: ekspansi jawaban selaras tense di Part 1, catatan 4-pilar Cue Card Part 2, diskusi kemasyarakatan abstrak + self-repair di Part 3, serta chunking prosodi //.',
    readTimeMin: 12,
    difficulty: 'IELTS 6.5+',
    objectives: [
      'Menjawab Part 1 dalam 2-4 kalimat alami yang mencerminkan ketepatan tense pertanyaan penguji tanpa menghafal skrip.',
      'Menyusun catatan kata kunci 1 menit untuk menjaga alur cerita dan variasi tense sepanjang 2 menit penuh di Part 2.',
      'Menggeser register Part 3 ke analisis sosial abstrak dengan teknik circumlocution, self-repair, dan pemenggalan frasa //.',
    ],
    sections: [
      {
        id: 'sec-ielts-8-1',
        title: '1. Part 1 & Part 2: Ekspansi Selaras Tense & Peta Cue Card 60 Detik',
        badge: 'Fluency & Narrative',
        content: `**A. Part 1 (4-5 Menit - Topik Keseharian Akrab):**
Hindari jawaban satu kata maupun pidato hafalan. Dengarkan **pemicu tata bahasa** pada pertanyaan penguji lalu kembangkan menjadi **2-4 kalimat natural** (*Direct Answer + Reason / Contrast / Brief Example*):
- Penguji: *"Did you enjoy art classes when you were at primary school?"* -> Wajib buka dengan **Past Simple / Used to**: *"Not particularly at first, because I **used to struggle** with watercolour, though later on I **grew** quite fond of sketching."*
- Penguji: *"Would you like to live near the coast in the future?"* -> Buka dengan **Conditional**: *"I **would certainly love to**, provided I could still work remotely..."*

**B. Part 2 Cue Card (1 Menit Persiapan -> 1.5 hingga 2 Menit Monolog):**
Jangan pernah menulis kalimat utuh selama 60 detik persiapan! Bagi kertas buram menjadi **4 kuadran kata kunci** (*Background -> Key Details -> Memorable Moment -> Personal Reflection*):
1. \`Context (Past Simple / Past Continuous)\`: kapan, di mana, dan apa yang sedang Anda kerjakan saat itu.
2. \`Core Description (Relative & Participle Clauses)\`: fitur spesifik orang/tempat/keahlian yang dibahas.
3. \`Turning Point\`: satu kejadian konkret yang membuat cerita hidup.
4. \`Impact Now (Present Perfect / Conditional)\`: mengapa hal itu masih bermakna hingga hari ini (penyelamat terbaik jika waktu 2 menit belum dihentikan penguji!).`,
        ruleBox: {
          formula:
            'Part 1: Jawab Lugas + Alasan/Contoh (Selaras Tense Penguji) | Part 2 (1 Mnt Catat): Latar Lampau -> Detail Inti -> Momen Kunci -> Refleksi Kini',
          explanation:
            'Teruslah berbicara dengan tenang di Part 2 hingga penguji mengangkat tangan atau berkata "Thank you" di batas 2 menit.',
          pitfall:
            'Menghafal monolog utuh dari internet: penguji terlatih mengenali intonasi bacaan hafalan dalam 10 detik dan langsung menurunkan skor kefasihan.',
        },
      },
      {
        id: 'sec-ielts-8-2',
        title: '2. Part 3: Diskursus Abstrak, Spekulasi, & Strategi Penyelamatan (*Self-Repair*)',
        badge: 'Abstract Discourse',
        content: `Di Part 3, penguji menarik topik Part 2 ke **skala masyarakat luas, kebijakan, dan masa depan**. Kesalahan paling umum kandidat Band 6.0 adalah tetap bercerita tentang diri sendiri (*"My cousin likes..."*).

**Pergeseran Register Pribadi ke Sosiologis Abstrak:**
- ❌ *In Part 3: "I think people buy electric cars because my uncle bought one to save petrol."* -> ✅ *"From an economic standpoint, urban households are increasingly drawn to electric vehicles once charging infrastructure becomes reliable and running costs drop below conventional fuel."*

**Teknik Penyelamatan Resmi Saat Lupa Kata atau Salah Ucap (Dinilai Positif di Band 7.0+!):**
1. **Circumlocution (Parafrase Deskriptif Saat Lupa Istilah)**: Jika lupa kata *gentrification*, jangan berhenti diam (*uh... um...*); jelaskan fungsinya: *"the process where older working-class neighbourhoods get renovated and become unaffordable for original residents."*
2. **Natural Self-Repair**: *"That policy mainly benefits elders - sorry, what I meant to say is retirees living on fixed pensions."*
3. **Meminta Klarifikasi Elegan**: *"Could you rephrase what you mean by civic incentives?"* (Boleh meminta penguji menjelaskan arti kata/maksud pertanyaan di Part 3!).`,
        callout: {
          type: 'tip',
          title: 'Study Tip: Rekam 90 Detik Tanpa Mengulang Kata "Very" atau "Good"',
          text: 'Latih respons Part 3 dengan membagi pandangan ke dua kelompok sosial (misal: "For fresh graduates..., whereas for seasoned professionals..."). Cara ini otomatis menggandakan kedalaman ide dan variasi struktur kontras.',
        },
      },
      {
        id: 'sec-ielts-8-3',
        title: '3. Kriteria Pronunciation: Thought-Group Chunking `//` & Tekanan Kontrastif',
        badge: 'Prosody & Chunking',
        content: `Kriteria **Pronunciation (25%)** tidak menilai apakah aksen Anda terdengar British atau American, melainkan **kejelasan (*intelligibility*), irama tekanan kata, intonasi, dan pemenggalan kelompok makna (*thought-group chunking*)**.

Penutur asli tidak berbicara seperti robot suku kata demi suku kata, dan tidak pula terburu-buru tanpa napas. Mereka mengelompokkan 3-6 kata menjadi **satu unit makna (\`//\`)** dengan penekanan pada kata isi (*content words*):

> *"Looking ahead // over the next decade, // universities will likely blend // hands-on laboratory training // with flexible online seminars."*

**3 Kebiasaan Pengangkat Skor Pronunciation ke Band 7.5:**
1. **Beri Jeda Mikro di Tanda \`//\`**: Ambil napas tipis setelah frasa pengantar (*Looking ahead*), subjek panjang, atau sebelum kata penghubung (*whereas, because*).
2. **Tekankan Kata Kontras (*Contrastive Stress*)**: Naikkan sedikit nada dan durasi pada kata pembanding seperti **hands-on** vs **online**.
3. **Jaga Konsonan Akhir Kata**: Pastikan bunyi akhir \`/t/\`, \`/d/\`, \`/s/\`, \`/z/\`, dan \`/k/\` pada kata seperti *impacts, developed, brisk* terdengar bersih.`,
        examples: [
          {
            sentence:
              'While digital archives // make historical documents accessible to everyone, // physical museums still offer // an irreplaceable sense of scale.',
            translation:
              'Meskipun arsip digital membuat dokumen sejarah dapat diakses semua orang, museum fisik tetap menghadirkan kepekaan skala ruang yang tak tergantikan.',
            explanation:
              'Pemenggalan 4 chunk bermakna (//) memudahkan pendengar mengikuti kontras argumen Part 3 tanpa jeda keraguan "um/uh".',
            isCorrect: true,
          },
        ],
      },
    ],
    keyTakeaways: [
      'Dengarkan kata bantu di pertanyaan Part 1 (Did you / Have you / Would you) agar kalimat pembuka Anda langsung memamerkan tense yang akurat.',
      'Gunakan 60 detik Part 2 untuk menulis 4 kelompok kata kunci kronologis hingga refleksi masa kini, bukan kalimat utuh.',
      'Di Part 3, bahas kelompok masyarakat secara abstrak, gunakan circumlocution saat lupa istilah, dan penggal ujaran dalam blok makna //.',
    ],
    prevLessonId: 'ielts-07',
  },
];

export const ieltsExercises: Record<string, Exercise[]> = {
  'ielts-01': [
    {
      id: 'ex-ielts01-1',
      lessonId: 'ielts-01',
      type: 'multiple-choice',
      title: 'Aturan Pembulatan Resmi Overall Band IELTS',
      instruction: 'Hitung skor rata-rata dan tentukan Overall Band resmi yang tercetak di sertifikat kandidat berikut.',
      question:
        'Seorang kandidat memperoleh skor komponen: Listening 7.5, Academic Reading 7.0, Writing 6.5, dan Speaking 6.5. Berapakah Overall Band resminya?',
      options: [
        {
          id: 'a',
          text: 'Band 7.0, karena rata-rata 6.875 dibulatkan naik ke band utuh berikutnya sesuai aturan ambang .75.',
          explanation:
            'Tepat! Jumlah keempat komponen adalah 27.5; dibagi 4 menghasilkan 6.875, dan setiap desimal >= .75 dibulatkan naik ke band bulat di atasnya (7.0).',
        },
        {
          id: 'b',
          text: 'Band 6.5, karena dua dari empat komponennya masih berada di angka 6.5.',
          explanation: 'Salah: IELTS menghitung rata-rata aritmetika keempat komponen, bukan mengambil modus nilai yang paling sering muncul.',
        },
        {
          id: 'c',
          text: 'Band 6.5, karena semua nilai desimal selalu dibulatkan turun ke setengah band di bawahnya.',
          explanation: 'Salah: hanya desimal seperti .125 yang turun ke .0 atau .625 turun ke .5; angka .875 naik ke 7.0.',
        },
        {
          id: 'd',
          text: 'Band 7.5, karena skor tertinggi pada Listening menjadi penentu pembulatan akhir.',
          explanation: 'Salah: keempat modul memiliki bobot tepat 25% masing-masing dalam perhitungan Overall Band.',
        },
      ],
      correctAnswerId: 'a',
      points: 10,
    },
    {
      id: 'ex-ielts01-2',
      lessonId: 'ielts-01',
      type: 'matching',
      title: 'Format, Waktu CD-IELTS, & Bobot Modul',
      instruction: 'Pasangkan setiap modul IELTS dengan aturan waktu dan karakteristik resminya.',
      pairs: [
        { id: 'm1', left: 'CD-IELTS Listening', right: '40 soal (~30 menit audio 1x putar + 2 menit pengecekan akhir)' },
        { id: 'm2', left: 'Academic Reading', right: '40 soal dari 3 teks panjang dalam 60 menit tanpa waktu transfer ekstra' },
        { id: 'm3', left: 'Writing Task 2', right: 'Esai minimal 250 kata (~40 menit) dengan bobot 2/3 dari nilai Writing' },
        { id: 'm4', left: 'Speaking', right: 'Wawancara langsung 11-14 menit dinilai pada FC, LR, GRA, dan Pronunciation' },
      ],
      explanation: 'Menguasai aturan main CD-IELTS mencegah salah alokasi waktu di ruang ujian.',
      points: 15,
    },
    {
      id: 'ex-ielts01-3',
      lessonId: 'ielts-01',
      type: 'fill-blank',
      title: 'Target Raw Score Resmi Band 7.5 Academic Reading',
      instruction: 'Lengkapi batas minimal jawaban benar berdasarkan tabel konversi resmi Academic Reading.',
      sentence:
        'Berdasarkan tabel konversi resmi 40 butir, seorang peserta Academic Reading membutuhkan minimal [___] jawaban benar untuk mengamankan Band 7.5.',
      targets: [{ index: 0, correctAnswers: ['33', '33 soal'], hint: 'Rentang 33-34 benar setara Band 7.5 Academic Reading' }],
      wordBank: ['33', '30', '36', '27'],
      explanation: 'Pada Academic Reading, 30-32 benar = Band 7.0, sedangkan 33-34 benar = Band 7.5 (36 benar adalah syarat Band 7.5 untuk General Training).',
      points: 10,
    },
    {
      id: 'ex-ielts01-4',
      lessonId: 'ielts-01',
      type: 'multiple-choice',
      title: 'Pembeda Band 6.0 vs Band 7.0+ pada Kriteria GRA',
      instruction: 'Pilih deskripsi yang paling mencerminkan tuntutan resmi Grammatical Range & Accuracy untuk menembus Band 7.0+.',
      question: 'Apa syarat utama struktur kalimat agar tulisan kandidat naik dari Band 6.0 ke Band 7.0+ pada kriteria GRA?',
      options: [
        {
          id: 'a',
          text: 'Menulis kalimat pendek sederhana saja dari awal sampai akhir agar tidak ada risiko salah tanda baca.',
          explanation: 'Salah: membatasi diri pada kalimat sederhana saja akan menahan komponen Range di kisaran Band 5.0.',
        },
        {
          id: 'b',
          text: 'Membuat setiap kalimat sepanjang minimal 45 kata meskipun mengandung beberapa comma splice.',
          explanation: 'Salah: kalimat panjang yang penuh comma splice justru menjatuhkan akurasi ke Band 5.5-6.0.',
        },
        {
          id: 'c',
          text: 'Menggunakan beragam struktur kalimat kompleks secara luwes dengan mayoritas kalimat bebas dari kesalahan tata bahasa.',
          explanation: 'Tepat! Kombinasi variasi struktur kompleks dan tingginya proporsi kalimat bebas error (>50%) adalah kunci Band 7.0+.',
        },
        {
          id: 'd',
          text: 'Memasukkan minimal lima idiom percakapan informal ke dalam setiap paragraf esai.',
          explanation: 'Salah: idiom kasual berkaitan dengan ketidaktepatan register leksikal, bukan akurasi sintaksis GRA.',
        },
      ],
      correctAnswerId: 'c',
      points: 10,
    },
  ],
  'ielts-02': [
    {
      id: 'ex-ielts02-1',
      lessonId: 'ielts-02',
      type: 'multiple-choice',
      title: 'Eliminasi Distractor & Self-Correction Section 1',
      instruction: 'Baca transkrip dialog pendaftaran lokakarya fotografi kampus berikut dan tentukan jawaban resmi yang sah.',
      contextSnippet:
        'Coordinator: "The Saturday beginner slot costs £45, or £38 with a valid student card." Applicant: "Great, I have my student card right here. Oh, wait - Saturday clashes with my choir rehearsal. Is Thursday evening open?" Coordinator: "Yes, Thursday has two seats left, and the student rate there is £32."',
      question: 'Formulir soal tertulis: "Fee to pay: £ [___]". Angka manakah yang wajib diketik kandidat?',
      options: [
        {
          id: 'a',
          text: '45',
          explanation: 'Salah: £45 adalah tarif umum hari Sabtu sebelum diskon mahasiswa maupun perubahan hari.',
        },
        {
          id: 'b',
          text: '38',
          explanation: 'Salah: £38 adalah tarif mahasiswa untuk kelas Sabtu yang kemudian dibatalkan oleh pendaftar karena bentrok jadwal.',
        },
        {
          id: 'c',
          text: '£32',
          explanation: 'Salah secara teknis penulisan: simbol £ sudah tercetak di depan celah soal sehingga cukup ketik angkanya.',
        },
        {
          id: 'd',
          text: '32',
          explanation: 'Tepat! Pendaftar beralih ke kelas Kamis malam dengan tarif mahasiswa £32, dan simbol mata uang sudah tersedia di soal.',
        },
      ],
      correctAnswerId: 'd',
      points: 10,
    },
    {
      id: 'ex-ielts02-2',
      lessonId: 'ielts-02',
      type: 'multiple-choice',
      title: 'Navigasi Map Labelling Section 2',
      instruction: 'Ikuti petunjuk arah kurator kebun raya berikut untuk menentukan lokasi "Seed Bank".',
      contextSnippet:
        'Guide: "Starting from the South Gate where you are standing now, walk straight past the circular fountain until the path forks. Take the right-hand branch towards the East Meadow; ignore the small tool shed on your left, and the Seed Bank is the brick building immediately beyond the glasshouse."',
      question: 'Berdasarkan deskripsi spasial di atas, posisi manakah yang mengidentifikasi "Seed Bank" dengan benar?',
      options: [
        {
          id: 'a',
          text: 'Bangunan kecil di sebelah kiri tepat sebelum rumah kaca di jalur cabang timur.',
          explanation: 'Salah: bangunan kecil di kiri adalah tool shed (gudang alat) yang diminta untuk diabaikan.',
        },
        {
          id: 'b',
          text: 'Bangunan bata tepat setelah melewati rumah kaca pada cabang jalan sebelah kanan menuju East Meadow.',
          explanation: 'Tepat! "take the right-hand branch... immediately beyond the glasshouse" mengunci posisi tepat setelah rumah kaca di cabang kanan.',
        },
        {
          id: 'c',
          text: 'Paviliun bundar tepat di depan gerbang selatan sebelum air mancur.',
          explanation: 'Salah: pemandu meminta berjalan lurus melewati air mancur terlebih dahulu.',
        },
        {
          id: 'd',
          text: 'Gedung di ujung cabang jalan sebelah kiri di seberang East Meadow.',
          explanation: 'Salah: pemandu secara eksplisit mengarahkan ke cabang jalan sebelah kanan (right-hand branch).',
        },
      ],
      correctAnswerId: 'b',
      points: 15,
    },
    {
      id: 'ex-ielts02-3',
      lessonId: 'ielts-02',
      type: 'matching',
      title: 'Preposisi Lokasi Peta & Sinyal Koreksi Diri',
      instruction: 'Pasangkan frasa audio Section 1-2 dengan fungsi navigasi atau maknanya yang akurat.',
      pairs: [
        { id: 's2p1', left: 'directly opposite the main reception', right: 'Tepat berhadapan di seberang meja resepsionis utama' },
        { id: 's2p2', left: 'adjacent to the lecture theatre', right: 'Bersebelahan persis dengan ruang kuliah besar' },
        { id: 's2p3', left: 'we initially considered..., but ruled it out', right: 'Sinyal bahwa opsi pertama adalah distractor yang dibatalkan' },
        { id: 's2p4', left: 'in the far north-west corner of the site', right: 'Di sudut paling ujung barat laut kawasan denah' },
      ],
      explanation: 'Penguasaan kosakata posisi mempercepat pelacakan label A-H pada soal peta tanpa panik.',
      points: 15,
    },
    {
      id: 'ex-ielts02-4',
      lessonId: 'ielts-02',
      type: 'fill-blank',
      title: 'Akurasi Akhiran Jamak pada Form Completion',
      instruction: 'Audio berbunyi: "All kayak participants must bring spare socks and waterproof gloves." Lengkapi catatan formulir (ONE WORD ONLY):',
      sentence: 'Equipment required from participants: spare socks and waterproof [___].',
      targets: [{ index: 0, correctAnswers: ['gloves'], hint: 'Perhatikan bentuk jamak tanpa artikel a/an' }],
      wordBank: ['gloves', 'glove', 'waterproof gloves', 'jackets'],
      explanation: 'Tanpa artikel "a", kata benda terhitung setelah "waterproof" wajib mempertahankan akhiran jamak -s ("gloves"), dan "waterproof" tidak boleh diulang karena sudah tercetak.',
      points: 10,
    },
  ],
  'ielts-03': [
    {
      id: 'ex-ielts03-1',
      lessonId: 'ielts-03',
      type: 'multiple-choice',
      title: 'Melacak Konsensus Akhir Diskusi Riset Section 3',
      instruction: 'Analisis cuplikan diskusi dua mahasiswa kelautan (Rafi & Clara) dan tentukan keputusan bersama mereka.',
      contextSnippet:
        'Rafi: "Should we include the 1998 harbour sediment figures in our opening slide?" Clara: "Hmm, those readings were taken before the breakwater was rebuilt, so wouldn\'t they mislead the panel?" Rafi: "Good catch. Let\'s drop the 1998 chart altogether and open with the 2019 acoustic map instead." Clara: "Agreed - that sets a much clearer baseline."',
      question: 'What do the students decide to do regarding the opening slide of their presentation?',
      options: [
        {
          id: 'a',
          text: 'Memakai data sedimen 1998 sekaligus peta akustik 2019 sebagai perbandingan.',
          explanation: 'Salah: Rafi mengusulkan menghapus grafik 1998 sepenuhnya ("drop the 1998 chart altogether").',
        },
        {
          id: 'b',
          text: 'Mengganti data sedimen tahun 1998 yang sudah tidak relevan dengan peta akustik tahun 2019.',
          explanation: 'Tepat! Keberatan halus Clara diterima Rafi, dan keduanya bersepakat ("Agreed") membuka presentasi dengan peta akustik 2019.',
        },
        {
          id: 'c',
          text: 'Meminta panel penguji memilihkan grafik pembuka sebelum presentasi dimulai.',
          explanation: 'Salah: kata "panel" hanya disebut Clara sebagai audiens yang bisa salah paham bila diberi data lama.',
        },
        {
          id: 'd',
          text: 'Menunda pembuatan slide pembuka sampai pemecah gelombang selesai dibangun kembali.',
          explanation: 'Salah: pemecah gelombang sudah dibangun ulang setelah tahun 1998.',
        },
      ],
      correctAnswerId: 'b',
      points: 15,
    },
    {
      id: 'ex-ielts03-2',
      lessonId: 'ielts-03',
      type: 'multiple-choice',
      title: 'Mengenali Sikap & Hedging Pembicara di Section 3',
      instruction: 'Tentukan sikap pembimbing terhadap rencana kuesioner daring mahasiswa.',
      contextSnippet:
        'Tutor: "An online questionnaire will certainly gather responses fast, though I\'m not entirely convinced first-year commuters will complete twenty open-ended prompts on their phones."',
      question: 'Bagaimana sikap dosen pembimbing terhadap draf kuesioner mahasiswa tersebut?',
      options: [
        {
          id: 'a',
          text: 'Sepenuhnya menolak penggunaan survei daring dalam bentuk apa pun.',
          explanation: 'Salah: dosen mengakui kecepatan survei daring ("will certainly gather responses fast").',
        },
        {
          id: 'b',
          text: 'Yakin bahwa mahasiswa tahun pertama lebih menyukai pertanyaan esai panjang.',
          explanation: 'Salah: justru hal itulah yang diragukan dosen.',
        },
        {
          id: 'c',
          text: 'Khawatir bahwa aplikasi ponsel kampus sedang mengalami gangguan teknis.',
          explanation: 'Salah: tidak ada pembahasan kerusakan teknis aplikasi.',
        },
        {
          id: 'd',
          text: 'Meragukan kesediaan responden menyelesaikan 20 pertanyaan terbuka melalui layar ponsel.',
          explanation: 'Tepat! Frasa hedging "though I\'m not entirely convinced..." mengungkapkan keraguan spesifik terhadap panjangnya butir terbuka di ponsel.',
        },
      ],
      correctAnswerId: 'd',
      points: 10,
    },
    {
      id: 'ex-ielts03-3',
      lessonId: 'ielts-03',
      type: 'fill-blank',
      title: 'Disiplin ONE WORD ONLY pada Kuliah Section 4',
      instruction:
        'Transkrip kuliah: "Early desert granaries prevented spoilage primarily by stabilizing internal humidity throughout summer." Lengkapi catatan kuliah (Write ONE WORD ONLY):',
      sentence: 'Ancient storage design: stopped grain from spoiling by controlling indoor [___].',
      targets: [{ index: 0, correctAnswers: ['humidity'], hint: 'Satu kata benda tak terhitung yang diparafrase setelah "controlling indoor"' }],
      wordBank: ['humidity', 'internal humidity', 'summer', 'stabilizing'],
      explanation: 'Kata "stabilizing" sudah diparafrase menjadi "controlling" dan "internal" menjadi "indoor", sehingga satu-satunya kata inti yang tepat untuk celah adalah "humidity".',
      points: 10,
    },
    {
      id: 'ex-ielts03-4',
      lessonId: 'ielts-03',
      type: 'matching',
      title: 'Signposting Wacana Kuliah Section 4',
      instruction: 'Pasangkan frasa penanda wacana dosen dengan sinyal struktur catatan yang sesuai.',
      pairs: [
        { id: 's3m1', left: '"Turning now to its ecological drawbacks..."', right: 'Peralihan ke subjudul bagian baru pada lembar catatan' },
        { id: 's3m2', left: '"What triggered this abrupt collapse was..."', right: 'Pengantar penyebab utama (cause) suatu fenomena' },
        { id: 's3m3', left: '"In stark contrast to lowland species..."', right: 'Pembandingan dua kelompok pada baris/kolom kontras' },
        { id: 's3m4', left: '"A process geologists refer to as..."', right: 'Sinyal definisi istilah teknis kunci yang akan diucapkan jelas' },
      ],
      explanation: 'Menjadikan signposting sebagai kompas menjaga fokus tetap terkunci sepanjang 10 soal tanpa jeda.',
      points: 15,
    },
  ],
  'ielts-04': [
    {
      id: 'ex-ielts04-1',
      lessonId: 'ielts-04',
      type: 'multiple-choice',
      title: 'Pembedaan Tegas FALSE vs NOT GIVEN pada Teks Faktual',
      instruction: 'Analisis kutipan Passage 1 dan pilih evaluasi yang paling tepat atas pernyataan soal.',
      contextSnippet:
        'Passage Extract: "Constructed in 1912, the Pelabuhan Lama tidal lock operated continuously for six decades using gravity-fed sluices, requiring mechanical pumps only during extreme monsoon surges."',
      question:
        'Statement: "The Pelabuhan Lama tidal lock cost significantly less to maintain than neighbouring river locks." Putusan dan alasan manakah yang benar?',
      options: [
        {
          id: 'a',
          text: 'TRUE, karena sistem gravitasi tanpa pompa rutin pasti membuat biaya perawatannya lebih murah.',
          explanation: 'Salah: ini adalah jebakan asumsi dunia nyata; teks sama sekali tidak membahas biaya perawatan maupun pintu air tetangga.',
        },
        {
          id: 'b',
          text: 'FALSE, karena penggunaan pompa saat banjir monsun membuat biayanya menjadi sangat mahal.',
          explanation: 'Salah: tidak ada klaim biaya mahal atau murah di dalam teks untuk membantah pernyataan soal.',
        },
        {
          id: 'c',
          text: 'NOT GIVEN, karena bacaan sama sekali tidak memuat informasi biaya pemeliharaan ataupun perbandingan dengan pintu air lain.',
          explanation: 'Tepat! Komparasi biaya ("cost significantly less... than neighbouring river locks") tidak memiliki bukti pembanding di dalam teks.',
        },
        {
          id: 'd',
          text: 'FALSE, karena pintu air tersebut sudah berhenti beroperasi sebelum mencapai enam dekade.',
          explanation: 'Salah: teks justru menyatakan beroperasi terus-menerus selama enam dekade.',
        },
      ],
      correctAnswerId: 'c',
      points: 15,
    },
    {
      id: 'ex-ielts04-2',
      lessonId: 'ielts-04',
      type: 'multiple-choice',
      title: 'Prediksi Tata Bahasa & Batas Kata pada Diagram Completion',
      instruction: 'Pilih pengisi celah yang mematuhi aturan "NO MORE THAN TWO WORDS" sekaligus akurat secara tata bahasa.',
      contextSnippet:
        'Passage Extract: "Once seawater passes through the coarse gravel bed, suspended micro-organisms are trapped by a porous ceramic membrane before the desalinated stream enters the storage cistern."',
      question: 'Label Diagram: "Micro-organisms removed via a [___]". Jawaban manakah yang memperoleh nilai penuh?',
      options: [
        {
          id: 'a',
          text: 'ceramic membrane',
          explanation: 'Tepat! Terdiri atas 2 kata persis dari teks, cocok setelah artikel "a", dan akurat mewakili alat penyaring mikroorganisme.',
        },
        {
          id: 'b',
          text: 'porous ceramic membrane',
          explanation: 'Salah: terdiri atas 3 kata sehingga langsung melanggar instruksi NO MORE THAN TWO WORDS.',
        },
        {
          id: 'c',
          text: 'coarse gravel',
          explanation: 'Salah secara makna: lapisan kerikil dilewati lebih dulu sebelum mikroorganisme ditahan oleh membran keramik.',
        },
        {
          id: 'd',
          text: 'a ceramic',
          explanation: 'Salah: menyalin ulang artikel "a" menghasilkan "via a a ceramic", dan "ceramic" saja di kalimat ini berfungsi sebagai kata pendamping membrane.',
        },
      ],
      correctAnswerId: 'a',
      points: 10,
    },
    {
      id: 'ex-ielts04-3',
      lessonId: 'ielts-04',
      type: 'fill-blank',
      title: 'Short-Answer Scanning Verbatim dari Teks',
      instruction:
        'Kutipan teks: "Botanists discovered that wild nutmeg seedlings thrive beneath the shade of mature canary trees." Jawab dengan NO MORE THAN TWO WORDS:',
      sentence: 'Which specific trees provide protective shade for young wild nutmeg plants? [___]',
      targets: [{ index: 0, correctAnswers: ['canary trees', 'canary'], hint: 'Ambil maksimal 2 kata benda langsung dari akhir kalimat teks' }],
      wordBank: ['canary trees', 'mature canary trees', 'wild nutmeg', 'protective shade'],
      explanation: '"mature canary trees" melanggar batas 2 kata (3 kata), sehingga jawaban 2 kata yang sah langsung dari teks adalah "canary trees".',
      points: 10,
    },
    {
      id: 'ex-ielts04-4',
      lessonId: 'ielts-04',
      type: 'matching',
      title: 'Urutan Kemunculan Bukti per Tipe Soal Passage 1',
      instruction: 'Pasangkan komponen pengerjaan Passage 1 dengan prinsip taktis yang benar.',
      pairs: [
        { id: 'r4m1', left: 'True / False / Not Given', right: 'Urutan nomor soal mengikuti alur bacaan secara berurutan dari atas ke bawah' },
        { id: 'r4m2', left: 'Nama tokoh, tahun, & istilah miring', right: 'Jangkar scanning terbaik karena tidak mudah diubah menjadi sinonim' },
        { id: 'r4m3', left: 'Target durasi Passage 1', right: 'Maksimal 15-17 menit agar tersisa waktu ekstra untuk Passage 3' },
        { id: 'r4m4', left: 'Kata pembatas "exclusively / solely"', right: 'Sinyal kritis penentu kontradiksi langsung pada soal TFNG' },
      ],
      explanation: 'Memahami perilaku tiap jenis soal memangkas waktu bolak-balik membaca ulang seluruh teks.',
      points: 15,
    },
  ],
  'ielts-05': [
    {
      id: 'ex-ielts05-1',
      lessonId: 'ielts-05',
      type: 'multiple-choice',
      title: 'Matching Headings: Menangkal Word-Match Distractor',
      instruction: 'Baca paragraf diskursif berikut lalu pilih Heading payung yang merangkum keseluruhan gagasan utamanya.',
      contextSnippet:
        'Paragraph D: "Early urban planners assumed that adding extra lanes to radial expressways would permanently clear commuter bottlenecks. Yet empirical traffic counts from Melbourne to Seoul repeatedly revealed the opposite: within three years of each expansion, latent demand filled the new capacity, restoring peak-hour speeds to their pre-construction crawl."',
      question: 'Heading manakah yang paling tepat untuk Paragraph D?',
      options: [
        {
          id: 'a',
          text: 'Why highway expansion fails to deliver lasting congestion relief',
          explanation: 'Tepat! Merangkum kontras utuh paragraf: asumsi awal pelebaran jalan vs bukti empiris bahwa kemacetan kembali seperti semula.',
        },
        {
          id: 'b',
          text: 'A comparison of public rail investment in Melbourne and Seoul',
          explanation: 'Salah (Word-Match Trap): Melbourne dan Seoul hanya disebut sekilas sebagai lokasi penghitungan trafik jalan raya, bukan investasi kereta.',
        },
        {
          id: 'c',
          text: 'How engineers reduced expressway construction timelines to three years',
          explanation: 'Salah: angka "within three years" merujuk pada waktu kembalinya kemacetan, bukan durasi pembangunan konstruksi.',
        },
        {
          id: 'd',
          text: 'The financial cost of maintaining radial expressways',
          explanation: 'Salah: paragraf ini membahas volume lalu lintas dan kecepatan jam sibuk, bukan biaya pemeliharaan.',
        },
      ],
      correctAnswerId: 'a',
      points: 15,
    },
    {
      id: 'ex-ielts05-2',
      lessonId: 'ielts-05',
      type: 'multiple-choice',
      title: 'Evaluasi Sikap Penulis: Yes / No / Not Given',
      instruction: 'Analisis klaim penulis di Passage 3 dan tentukan status pernyataan berikut.',
      contextSnippet:
        'Writer\'s Argument: "Corporate pledges to plant millions of fast-growing monoculture saplings make for flattering press releases, yet ecological audits show such single-species plantations store a fraction of the carbon retained by intact native forests and frequently deplete local water tables."',
      question:
        'Statement: "The writer regards corporate single-species tree-planting campaigns as an effective substitute for preserving native forests." Apakah status klaim ini?',
      options: [
        {
          id: 'a',
          text: 'YES, karena penulis menyebut kampanye tersebut berhasil mendapatkan liputan pers yang positif.',
          explanation: 'Salah: frasa "flattering press releases" diikuti "yet..." justru menyindir pencitraan yang tidak sebanding dengan dampak ekologisnya.',
        },
        {
          id: 'b',
          text: 'NOT GIVEN, karena penulis tidak menyebutkan berapa juta pohon yang ditanam setiap perusahaan.',
          explanation: 'Salah: sikap penulis terhadap efektivitas monokultur vs hutan asli sudah dinyatakan secara terang-terangan.',
        },
        {
          id: 'c',
          text: 'YES, karena perkebunan spesies tunggal terbukti menyerap air tanah secara cepat.',
          explanation: 'Salah: "deplete local water tables" (menguras air tanah) adalah kritik negatif penulis, bukan pujian efektivitas.',
        },
        {
          id: 'd',
          text: 'NO, karena penulis mengkritik perkebunan monokultur yang hanya menyimpan sebagian kecil karbon hutan asli dan menguras air tanah.',
          explanation: 'Tepat! Sikap evaluatif penulis secara langsung menolak anggapan bahwa kampanye monokultur sepadan dengan pelestarian hutan alami.',
        },
      ],
      correctAnswerId: 'd',
      points: 15,
    },
    {
      id: 'ex-ielts05-3',
      lessonId: 'ielts-05',
      type: 'fill-blank',
      title: 'Summary Completion dengan Penyaringan Kelas Kata',
      instruction:
        'Kutipan teks: "Historians caution that surviving guild ledgers reflect tax exemptions rather than actual workshop output." Lengkapi ringkasan menggunakan pilihan kata yang sekelas dan semakna:',
      sentence: 'Researchers warn that ancient guild records remain an [___] guide to real production volumes.',
      targets: [{ index: 0, correctAnswers: ['unreliable', 'inaccurate'], hint: 'Kata sifat berawalan vokal (setelah artikel "an") yang memparafrase ketidaktepatan catatan pajak' }],
      wordBank: ['unreliable', 'exemption', 'accurately', 'prosperous'],
      explanation: 'Artikel "an" sebelum kata benda "guide" mengunci kebutuhan Adjective berawalan bunyi vokal; "unreliable" pas secara gramatikal dan merangkum peringatan sejarawan.',
      points: 10,
    },
    {
      id: 'ex-ielts05-4',
      lessonId: 'ielts-05',
      type: 'matching',
      title: 'Strategi Khusus Empat Tipe Soal Passage 2 & 3',
      instruction: 'Pasangkan tipe soal diskursif dengan aturan pengerjaan utamanya.',
      pairs: [
        { id: 'r5m1', left: 'Matching Headings', right: 'Baca paragraf dulu untuk merumuskan ide payung sebelum melihat daftar opsi Romawi' },
        { id: 'r5m2', left: 'Matching Information', right: 'Cari lokasi detail spesifik; tidak berurutan dan satu paragraf bisa berulang' },
        { id: 'r5m3', left: 'Matching Features (Researchers)', right: 'Tandai semua kemunculan nama tokoh dan pisahkan pengutip dari pemilik teori' },
        { id: 'r5m4', left: 'Yes / No / Not Given', right: 'Uji keselarasan terhadap opini/sikap penulis dan tulis YES/NO (bukan TRUE/FALSE)' },
      ],
      explanation: 'Membedakan keempat mekanisme ini menghemat hingga 8 menit di paruh akhir ujian Reading.',
      points: 15,
    },
  ],
  'ielts-06': [
    {
      id: 'ex-ielts06-1',
      lessonId: 'ielts-06',
      type: 'multiple-choice',
      title: 'Examiner Doctor: Menyunting Overview Task 1 yang Cacat',
      instruction: 'Pilih kalimat Overview yang paling layak meraih Band 8.0 untuk grafik konsumsi 3 jenis sumber listrik (2005-2025).',
      question:
        'Draf kandidat berbunyi: "Overall, coal was 61.4% in 2005 and fell to 34.2% because carbon taxes became strict." Revisi manakah yang memperbaiki seluruh cacat penilaiannya?',
      options: [
        {
          id: 'a',
          text: 'Overall, coal started at 61.4% and solar ended at 28.9%, so citizens clearly care more about clean air now.',
          explanation: 'Salah: masih menjejalkan angka detail di Overview dan masih berspekulasi tentang motivasi warga.',
        },
        {
          id: 'b',
          text: 'Overall, electricity generation shifted markedly away from coal towards solar and geothermal sources over the twenty-year period, although coal remained the single largest contributor throughout.',
          explanation: 'Tepat! Menonjolkan 2 pola makro utama (pergeseran tren + dominasi posisi pertama) secara objektif tanpa angka mentah dan tanpa spekulasi luar grafik.',
        },
        {
          id: 'c',
          text: 'In conclusion, the government should phase out the remaining 34.2% of coal plants within the next decade.',
          explanation: 'Salah: rekomendasi kebijakan adalah opini pribadi yang dilarang keras pada Academic Task 1.',
        },
        {
          id: 'd',
          text: 'The line graph shows the percentages of three electricity sources from 2005 to 2025 in one country.',
          explanation: 'Salah: ini adalah kalimat Introduction (parafrase judul), bukan Overview tren data.',
        },
      ],
      correctAnswerId: 'b',
      points: 15,
    },
    {
      id: 'ex-ielts06-2',
      lessonId: 'ielts-06',
      type: 'multiple-choice',
      title: 'Akurasi Tata Bahasa Peta Transformasi (1990 vs Now)',
      instruction: 'Pilih kalimat deskripsi perubahan peta kota antara tahun 1990 dan kondisi sekarang (Present) yang paling akurat.',
      question: 'Manakah kalimat yang memakai tense, pasif, dan kosakata transformasi peta berstandar Band 7.5+?',
      options: [
        {
          id: 'a',
          text: 'Since 1990, the old fish market in the south-west corner was demolish and becoming a ferry terminal.',
          explanation: 'Salah: "was demolish" rusak secara pasif, "becoming" tidak paralel, dan keterangan "Since 1990" menuntut Present Perfect.',
        },
        {
          id: 'b',
          text: 'The old fish market has demolished the city council to build a ferry terminal in the south-west.',
          explanation: 'Salah: kalimat aktif ini membuat "pasar ikan" seolah-olah merobohkan dewan kota!',
        },
        {
          id: 'c',
          text: 'Since 1990, the former fish market in the south-west corner has been demolished to make way for an expanded ferry terminal.',
          explanation: 'Tepat! Memakai Present Perfect Passive ("has been demolished"), orientasi kompas jelas, dan frasa transformasi alami ("to make way for").',
        },
        {
          id: 'd',
          text: 'In 1990, the ferry terminal will replace the fish market beside the southern harbour.',
          explanation: 'Salah: menggabungkan keterangan lampau "In 1990" dengan future "will replace".',
        },
      ],
      correctAnswerId: 'c',
      points: 10,
    },
    {
      id: 'ex-ielts06-3',
      lessonId: 'ielts-06',
      type: 'fill-blank',
      title: 'Preposisi Selisih vs Titik Akhir & Proyeksi Grafik',
      instruction: 'Lengkapi kalimat laporan proyeksi grafik tahun 2040 dengan struktur pasif impersonal yang tepat.',
      sentence:
        'According to the chart, industrial water recycling [___] to climb by 18 percentage points between 2025 and 2040.',
      targets: [{ index: 0, correctAnswers: ['is projected', 'is forecast', 'is expected'], hint: 'Bentuk pasif impersonal untuk prediksi data masa depan (2 kata)' }],
      wordBank: ['is projected', 'will projected', 'is projecting', 'has projected'],
      explanation: 'Prediksi data masa depan di Task 1 memakai struktur pasif impersonal "is projected / is forecast / is expected" + to-infinitive.',
      points: 10,
    },
    {
      id: 'ex-ielts06-4',
      lessonId: 'ielts-06',
      type: 'matching',
      title: 'Kesesuaian Format Visual Task 1 dengan Struktur Bahasa',
      instruction: 'Pasangkan jenis diagram Academic Task 1 dengan struktur tata bahasa yang paling dominan digunakan.',
      pairs: [
        { id: 't6m1', left: 'Diagram Proses Industri Buatan', right: 'Present Simple Passive + penanda urutan tahapan (Subsequently, Once filtered)' },
        { id: 't6m2', left: 'Grafik Garis 2000 - 2020', right: 'Past Simple verba/nomina perubahan tren + perbandingan titik silang' },
        { id: 't6m3', left: 'Peta Kawasan 1995 vs Present', right: 'Present Perfect Passive + arah mata angin + kosakata alih fungsi lahan' },
        { id: 't6m4', left: 'Tabel Statis Satu Tahun', right: 'Komparasi proporsi (accounted for, outnumbered, nearly a third) tanpa verba naik-turun' },
      ],
      explanation: 'Tabel statis satu tahun tidak memiliki perubahan waktu, sehingga dilarang memakai kata naik-turun seperti rose atau plummeted!',
      points: 15,
    },
  ],
  'ielts-07': [
    {
      id: 'ex-ielts07-1',
      lessonId: 'ielts-07',
      type: 'multiple-choice',
      title: 'Learner Corpus Audit: Mengganti Over-Linking Mekanis dengan Kohesi Alami',
      instruction: 'Pilih kelanjutan kalimat yang menunjukkan kohesi rujukan tingkat Band 7.5+ tanpa penumpukan konektor kaku.',
      contextSnippet:
        'Kalimat 1: "Several metropolitan councils now subsidize off-peak commuter passes for shift workers."',
      question: 'Kalimat kedua manakah yang melanjutkan gagasan tersebut dengan kohesi paling alami dan tata bahasa bebas error?',
      options: [
        {
          id: 'a',
          text: 'Moreover, beside that, it is very good because workers don\'t spend a lot of money.',
          explanation: 'Salah: menumpuk "Moreover, beside that" (tidak baku), memakai kata ganti "it" yang kabur, serta kontraksi informal "don\'t".',
        },
        {
          id: 'b',
          text: 'Although this policy helps workers, but the city budget will become empty.',
          explanation: 'Salah: kesalahan double conjunction ("Although..., but...") dan pilihan kata tidak akademis ("become empty").',
        },
        {
          id: 'c',
          text: 'Furthermore, moreover, every commuters receives cheaper ticket every months.',
          explanation: 'Salah: konektor ganda serta pelanggaran mendasar pada "every commuters" dan "every months".',
        },
        {
          id: 'd',
          text: 'This targeted incentive not only eases congestion during rush hours but also lowers transport costs for essential staff.',
          explanation: 'Tepat! Mengikat kalimat pertama secara mulus lewat frasa rujukan "This targeted incentive" dan struktur paralel inversi/korelatif yang bersih.',
        },
      ],
      correctAnswerId: 'd',
      points: 10,
    },
    {
      id: 'ex-ielts07-2',
      lessonId: 'ielts-07',
      type: 'multiple-choice',
      title: 'Ketuntasan Menjawab Prompt Jamak (Task Response Band 7.0+)',
      instruction: 'Baca prompt Task 2 di bawah ini dan pilih rencana kerangka yang menjamin skor Task Response tidak terpotong.',
      contextSnippet:
        'Prompt: "In many cities, young professionals struggle to afford housing near their workplaces. What problems does this cause for individuals and society, and what measures could address them?"',
      question: 'Kerangka esai manakah yang menjawab seluruh tuntutan prompt secara utuh?',
      options: [
        {
          id: 'a',
          text: 'Body 1 membedah dampak bagi individu (kelelahan komuter) sekaligus masyarakat (menurunnya produktivitas & kohesi kota); Body 2 menyajikan 2 kebijakan konkret (zonasi hunian terjangkau & rel kereta cepat pinggiran).',
          explanation: 'Tepat! Menjawab kata jamak "problems", mencakup KEDUA cakupan ("individuals AND society"), dan menawarkan langkah-langkah solusi jamak ("measures").',
        },
        {
          id: 'b',
          text: 'Body 1 menjelaskan sejarah kenaikan harga tanah sejak 1980; Body 2 menyarankan anak muda menabung lebih rajin.',
          explanation: 'Salah: membahas penyebab historis (padahal ditanya dampak masalah/problems) dan hanya memberi 1 saran sempit.',
        },
        {
          id: 'c',
          text: 'Body 1 membahas stres individu akibat perjalanan jauh; Body 2 membahas biaya bensin pribadi tanpa menyentuh dampak sosial maupun solusi.',
          explanation: 'Salah: melupakan bagian "society" dan mengabaikan separuh pertanyaan kedua ("what measures").',
        },
        {
          id: 'd',
          text: 'Body 1 setuju bahwa rumah mahal itu wajar; Body 2 tidak setuju jika pemerintah ikut campur.',
          explanation: 'Salah: memperlakukan soal Problems & Solutions seolah-olah soal Agree/Disagree.',
        },
      ],
      correctAnswerId: 'a',
      points: 15,
    },
    {
      id: 'ex-ielts07-3',
      lessonId: 'ielts-07',
      type: 'matching',
      title: '5 Arketipe Prompt Task 2 & Fokus Tesisnya',
      instruction: 'Pasangkan setiap jenis pertanyaan Task 2 dengan kewajiban utama di paragraf tesis dan body.',
      pairs: [
        { id: 't7m1', left: 'To what extent do you agree or disagree?', right: 'Ambil pendirian tegas sejak Intro dan kembangkan alasan pendukung secara konsisten' },
        { id: 't7m2', left: 'Discuss both views and give your opinion', right: 'Ulas adil kedua kubu di masing-masing body dan tegaskan kubu mana yang Anda dukung' },
        { id: 't7m3', left: 'Do the advantages outweigh the disadvantages?', right: 'Timbang bobot kedua sisi dan buktikan mengapa satu sisi lebih dominan' },
        { id: 't7m4', left: 'Two-part direct questions', right: 'Dedikasikan Body 1 untuk pertanyaan pertama dan Body 2 untuk pertanyaan kedua' },
      ],
      explanation: 'Mengenali arketipe prompt dalam 60 detik pertama menjaga esai tetap tajam di jalur Band 7.0+.',
      points: 15,
    },
    {
      id: 'ex-ielts07-4',
      lessonId: 'ielts-07',
      type: 'writing-rubric',
      title: 'Simulasi Penuh IELTS Writing Task 2 (40 Menit · Band 7.0+ Evaluation)',
      instruction:
        'Tulis esai minimal 250 kata untuk merespons prompt di bawah ini, lalu audit hasil tulisan Anda menggunakan 4 kriteria resmi di panel penilaian.',
      taskType: 'IELTS-Task-2',
      prompt:
        'Some people argue that public funding for scientific research should focus exclusively on practical problems such as healthcare and clean energy, rather than pure theoretical science. To what extent do you agree or disagree?',
      suggestedTimeMin: 40,
      minWordCount: 250,
      maxWordCount: 340,
      criteria: [
        {
          id: 'tr',
          name: 'Task Response',
          weightPercent: 25,
          descriptors: [
            { score: 9, label: 'Band 8.5-9', description: 'Menjawab penuh nuansa kata "exclusively" dengan posisi terukur, argumen berlapis, dan contoh konkret.' },
            { score: 7, label: 'Band 7.0-7.5', description: 'Menyatakan posisi jelas sepanjang esai, mengembangkan ide utama dengan penjelasan kausalitas yang relevan.' },
            { score: 5, label: 'Band 5.0-6.0', description: 'Posisi goyah atau mengabaikan kata kunci "exclusively" sehingga argumen terlalu umum.' },
          ],
        },
        {
          id: 'cc',
          name: 'Coherence and Cohesion',
          weightPercent: 25,
          descriptors: [
            { score: 9, label: 'Band 8.5-9', description: 'Alur paragraf mulus dengan rujukan leksikal alami tanpa ketergantungan konektor kaku.' },
            { score: 7, label: 'Band 7.0-7.5', description: 'Satu topik utama yang jernih di setiap body paragraph dengan transisi variatif dan akurat.' },
            { score: 5, label: 'Band 5.0-6.0', description: 'Penumpukan konektor mekanis di tiap kalimat atau kata ganti rujukan yang membingungkan.' },
          ],
        },
        {
          id: 'lr',
          name: 'Lexical Resource',
          weightPercent: 25,
          descriptors: [
            { score: 9, label: 'Band 8.5-9', description: 'Kontrol kolokasi akademis sangat presisi dan alami; nyaris nol kesalahan bentuk kata maupun ejaan.' },
            { score: 7, label: 'Band 7.0-7.5', description: 'Ragam kosakata memadai dan fleksibel dengan kesadaran kolokasi yang kuat serta minim salah eja.' },
            { score: 5, label: 'Band 5.0-6.0', description: 'Pengulangan kosakata dasar atau kesalahan bentuk kata/kolokasi yang mencolok.' },
          ],
        },
        {
          id: 'gra',
          name: 'Grammatical Range and Accuracy',
          weightPercent: 25,
          descriptors: [
            { score: 9, label: 'Band 8.5-9', description: 'Fleksibilitas penuh struktur kompleks dengan akurasi mendekati sempurna.' },
            { score: 7, label: 'Band 7.0-7.5', description: 'Variasi kalimat kompleks terkontrol baik dengan mayoritas kalimat sepenuhnya bebas error.' },
            { score: 5, label: 'Band 5.0-6.0', description: 'Kalimat kompleks sering menghasilkan comma splice, kesalahan SVA, atau kehilangan artikel.' },
          ],
        },
      ],
      modelAnswer: {
        bandOrScore: 'Band 8.0 Syntheticae Model',
        text: `When allocating finite tax revenues, governments understandably face pressure to prioritize applied fields that deliver immediate societal returns. While I agree that urgent challenges such as epidemic control and renewable energy deserve the lion's share of state grants, I disagree that public funding should exclude pure theoretical inquiry altogether.

Admittedly, channelling substantial public resources into applied research is both ethically and economically justifiable. Taxpayers expect public expenditure to alleviate pressing hardships, whether through affordable vaccines, drought-resistant crops, or grid-scale battery storage. Because private corporations often underinvest in treatments for neglected tropical diseases or rural sanitation where profit margins are thin, state-backed applied laboratories play an indispensable role in safeguarding public welfare.

Nevertheless, defunding curiosity-driven science entirely would be a short-sighted mistake, primarily because today's applied breakthroughs rest upon yesterday's abstract theory. Scientific history repeatedly demonstrates that foundational discoveries rarely announce their commercial utility in advance. Quantum mechanics and number theory, for instance, were initially pursued out of pure intellectual curiosity, yet they later became the indispensable bedrock of modern medical imaging, semiconductor fabrication, and digital encryption. Were governments to restrict grants strictly to projects with predictable short-term outcomes, the pipeline of transformative innovation would eventually run dry.

In conclusion, although applied research into healthcare and clean technology rightly commands priority in national budgets, ring-fencing a steady portion of public funding for foundational science remains vital. A balanced portfolio ensures that society can solve immediate crises without sacrificing the discoveries on which future generations will depend.`,
        analysis: [
          'Langsung menangkap kata pembatas "exclusively" di tesis dengan posisi bernuansa yang konsisten dari awal hingga akhir.',
          'Body 1 mengakui urgensi riset terapan dengan argumen kegagalan pasar (neglected tropical diseases) dan kohesi rujukan alami.',
          'Body 2 mematahkan penghapusan riset murni memakai kausalitas historis dan conditional inversion ("Were governments to restrict...").',
          'Bebas kontraksi informal dengan kolokasi akademis tajam: "finite tax revenues", "curiosity-driven science", "indispensable bedrock", "ring-fencing".',
        ],
      },
      recommendedVocabulary: [
        {
          term: 'curiosity-driven inquiry',
          definition: 'Riset ilmiah murni yang didorong pencarian pemahaman dasar, bukan produk komersial langsung',
          example: 'Curiosity-driven inquiry often yields unexpected technological revolutions decades later.',
        },
        {
          term: 'short-sighted policy',
          definition: 'Kebijakan berpandangan sempit yang mengabaikan konsekuensi jangka panjang',
          example: 'Cutting preventative health budgets is a short-sighted policy that inflates hospital costs.',
        },
        {
          term: 'indispensable bedrock',
          definition: 'Fondasi mutlak yang tidak tergantikan',
          example: 'Fundamental mathematics forms the indispensable bedrock of modern cryptography.',
        },
      ],
      points: 25,
    },
  ],
  'ielts-08': [
    {
      id: 'ex-ielts08-1',
      lessonId: 'ielts-08',
      type: 'multiple-choice',
      title: 'Strategi Self-Repair & Circumlocution di Ruang Wawancara',
      instruction: 'Pilih tindakan terbaik saat kandidat tiba-tiba lupa istilah bahasa Inggris "biodegradable" di tengah diskusi Part 3.',
      question: 'Langkah manakah yang menjaga skor Fluency & Lexical Resource tetap berada di jalur Band 7.0+?',
      options: [
        {
          id: 'a',
          text: 'Berhenti bicara selama 10 detik sambil menggumam "uh... what is the word..." hingga kata itu teringat.',
          explanation: 'Salah: jeda panjang untuk mencari kosakata (language-related hesitation) memotong langsung skor Fluency.',
        },
        {
          id: 'b',
          text: 'Mengucapkan istilah bahasa Indonesia lalu meminta penguji menerjemahkannya ke bahasa Inggris.',
          explanation: 'Salah: penguji dilarang membantu menerjemahkan kosakata kandidat.',
        },
        {
          id: 'c',
          text: 'Menggunakan circumlocution secara lancar, misalnya "packaging materials that break down naturally in soil without leaving toxic residue".',
          explanation: 'Tepat! Kemampuan memparafrase konsep saat lupa satu kata spesifik adalah penanda eksplisit keluwesan leksikal Band 7.0+.',
        },
        {
          id: 'd',
          text: 'Meminta maaf dan segera mengakhiri jawaban pada kalimat yang menggantung.',
          explanation: 'Salah: memutus kalimat di tengah jalan merusak koherensi dan kepercayaan diri penyampaian.',
        },
      ],
      correctAnswerId: 'c',
      points: 10,
    },
    {
      id: 'ex-ielts08-2',
      lessonId: 'ielts-08',
      type: 'multiple-choice',
      title: 'Menggeser Register Part 3 ke Analisis Kemasyarakatan Abstrak',
      instruction: 'Penguji bertanya di Part 3: "Why do many historic neighbourhoods lose their traditional character as cities grow?" Pilih respons terbaik.',
      question: 'Respons manakah yang memenuhi tuntutan abstraksi dan kedalaman analisis IELTS Speaking Part 3?',
      options: [
        {
          id: 'a',
          text: 'My grandmother\'s street used to have a nice bakery, and last year it closed so I felt quite sad.',
          explanation: 'Kurang tepat untuk Part 3: ini terlalu terpaku pada cerita keluarga pribadi seperti jawaban Part 1.',
        },
        {
          id: 'b',
          text: 'Largely because rising commercial rents push out family-run workshops in favour of uniform retail chains, unless city councils actively protect heritage zoning.',
          explanation: 'Tepat! Membahas mekanisme sosial-ekonomi secara abstrak ("commercial rents", "family-run workshops", "heritage zoning") lengkap dengan klausa kondisional.',
        },
        {
          id: 'c',
          text: 'Yes, I agree historic neighbourhoods are changing everywhere nowadays.',
          explanation: 'Salah: terlalu pendek dan hanya mengulang kalimat pertanyaan tanpa memberi alasan analitis.',
        },
        {
          id: 'd',
          text: 'That is a hot topic since the dawn of civilization and there are pros and cons.',
          explanation: 'Salah: klise hafalan kosong yang tidak menjawab pertanyaan "Why".',
        },
      ],
      correctAnswerId: 'b',
      points: 15,
    },
    {
      id: 'ex-ielts08-3',
      lessonId: 'ielts-08',
      type: 'fill-blank',
      title: 'Kesesuaian Tense Pembuka pada Pertanyaan Part 1',
      instruction:
        'Penguji bertanya: "Have you changed the way you manage your study schedule over the past few years?" Lengkapi pembuka respons yang selaras tense:',
      sentence:
        'Definitely - over the last two years I [___] shifted from late-night cramming to short morning review blocks.',
      targets: [{ index: 0, correctAnswers: ['have', 'have gradually'], hint: 'Kata bantu Present Perfect yang selaras dengan "Have you changed... over the past few years?"' }],
      wordBank: ['have', 'did', 'am', 'would'],
      explanation: 'Pertanyaan "Have you changed... over the past few years?" mengundang respons Present Perfect ("I have shifted...") untuk menunjukkan rentang perubahan hingga kini.',
      points: 10,
    },
    {
      id: 'ex-ielts08-4',
      lessonId: 'ielts-08',
      type: 'shadowing',
      title: 'Shadowing Prosodi Band 8.0: Thought-Group Chunking //',
      instruction:
        'Tirukan monolog refleksi di bawah ini dengan memberi jeda mikro alami pada batas kelompok makna dan menekankan kata sifat bermakna tinggi.',
      textToShadow:
        'If I had to single out one public space in my city, the restored riverside library would come to mind straight away. What makes the building so inviting is not merely its sunlit timber reading hall, but the way students and retirees share the same quiet courtyard every afternoon.',
      ipaPhonetic:
        '/ɪf aɪ hæd tə ˈsɪŋɡəl aʊt wʌn ˈpʌblɪk speɪs ɪn maɪ ˈsɪti // ðə rɪˈstɔːd ˈrɪvəsaɪd ˈlaɪbrəri wʊd kʌm tə maɪnd streɪt əˈweɪ/',
      translation:
        'Jika saya harus memilih satu ruang publik di kota saya, perpustakaan tepi sungai yang telah dipugar akan langsung terlintas di benak saya. Hal yang membuat gedung itu begitu nyaman bukan sekadar aula baca kayunya yang bermandikan cahaya matahari, melainkan cara mahasiswa dan pensiunan berbagi halaman tenang yang sama setiap sore.',
      audioVoice: 'en-GB',
      keyIntonationPoints: [
        'Penggal kalimat pertama dengan jeda tipis setelah "in my city" sebelum masuk ke klausa utama.',
        'Gunakan intonasi sedikit naik pada "not merely its sunlit timber reading hall" lalu turun mantap pada klausa "but the way...".',
        'Jaga bunyi akhir konsonan pada "restored", "inviting", dan "courtyard" agar artikulasi terdengar jernih.',
      ],
      tips: 'Kelompokkan kata menjadi blok makna 4-6 kata dan hindari mengeja kata demi kata dengan tempo datar.',
      points: 20,
    },
  ],
};
