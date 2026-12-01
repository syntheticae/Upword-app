import { Lesson } from '@/types/course';
import { Exercise } from '@/types/exercise';

export const toeflItpLessons: Lesson[] = [
  {
    id: 'itp-01',
    trackId: 'toefl-itp-prep',
    slug: 'toefl-itp-blueprint-and-scoring-strategy',
    title: 'Peta Skor TOEFL ITP Level 1 (310-677), Target LPDP/CPNS/BUMN, & Strategi Pacing Tanpa Penalti',
    order: 1,
    summary:
      'Pahami arsitektur resmi 140 soal pilihan ganda TOEFL ITP Level 1 (~115 menit), rumus konversi skor terskala 310-677, ambang batas kelulusan LPDP/CPNS/BUMN/PTN, serta mengapa Section 2 SWE adalah pengungkit skor tercepat.',
    readTimeMin: 11,
    difficulty: 'TOEFL ITP 550+',
    objectives: [
      'Menghitung target skor per seksi (Listening 31-68, SWE 31-68, Reading 31-67) memakai rumus resmi ((L + S + R) x 10) / 3.',
      'Memetakan target ambang skor untuk CPNS/BUMN (450+), LPDP S2 DN/Wisuda (500+), LPDP S3 DN (530+), dan jenjang CEFR (B1/B2/C1).',
      'Menerapkan manajemen kecepatan 37.5 detik per butir di Section 2 dan disiplin nol jawaban kosong tanpa penalti.',
    ],
    sections: [
      {
        id: 'sec-itp-1-1',
        title: '1. Anatomi 3 Seksi & Rumus Skor Resmi `310 - 677`',
        badge: 'ITP Level 1 Blueprint',
        content: `Seluruh materi pada jalur ini disusun orisinal oleh Syntheticae Studio mengacu pada spesifikasi pengujian resmi **TOEFL ITP Level 1** (100% pilihan ganda 4 opsi A-D dalam ~115 menit, baik format kertas maupun *Digital Remote Proctoring*).

| Seksi Ujian | Jumlah Soal & Batas Waktu | Rentang Skor Terskala | Karakteristik & Fokus Kecepatan |
|---|---|---|---|
| **Section 1: Listening Comprehension** | **50 soal** (~35 menit) | **31 - 68** | Part A: 30 dialog pendek; Part B: 2 percakapan panjang (7-8 soal); Part C: 3 kuliah pendek (12-13 soal). Audio diputar 1x. |
| **Section 2: Structure & Written Expression (SWE)** | **40 soal** (**25 menit ketat**) | **31 - 68** | Part A (No. 1-15): melengkapi klausa rumpang; Part B (No. 16-40): mencari 1 dari 4 bagian bergaris bawah \`[A]-[D]\` yang salah tata bahasa. |
| **Section 3: Reading Comprehension** | **50 soal** (**55 menit**) | **31 - 67** | 5 teks akademik (~250-350 kata per teks, rata-rata 10 soal per bacaan; target maksimal **11 menit per bacaan**). |

**Rumus Konversi Total Resmi:**
Jumlahkan ketiga *scaled score*, kalikan 10, lalu bagi 3 dan bulatkan ke bilangan bulat terdekat:
> **Total Skor = Pembulatan( ((Listening + SWE + Reading) x 10) / 3 )**
Contoh: Listening \`54\` + SWE \`58\` + Reading \`55\` = \`167 x 10 / 3\` = **557**.`,
        ruleBox: {
          formula:
            'Total ITP (310-677) = ((Listening + SWE + Reading) x 10) / 3 | Listening & SWE: 31-68 | Reading: 31-67 | Penalti Salah: NOL (Wajib Isi 140/140)',
          explanation:
            'Setiap kenaikan +3 poin pada scaled score SWE (misal dari 50 ke 53) langsung mendongkrak skor total Anda sebesar +10 poin penuh!',
          pitfall:
            'Membiarkan 5-8 nomor terakhir kosong saat waktu habis padahal menebak satu huruf konsisten memberi peluang 25% poin gratis tanpa pengurangan.',
        },
      },
      {
        id: 'sec-itp-1-2',
        title: '2. Peta Target Skor Indonesia (CPNS, BUMN, PTN, LPDP) & Ekuivalensi CEFR',
        badge: 'Target Calibration',
        content: `Gunakan tabel kalibrasi resmi berikut untuk menetapkan kombinasi skor seksi yang paling realistis bagi tujuan karier atau studi Anda:

| Ambang Skor Total | Level CEFR Resmi | Kategori Kebutuhan Utama di Indonesia | Kombinasi Aman (L / SWE / R) |
|---|---|---|---|
| **627 - 677** | **C1** (Effective Operational) | Beasiswa internasional terpilih, dosen/instruktur bahasa, & fellowship riset. | \`63 / 64 / 62\` (= 630) |
| **550 - 626** | **B2** (Vantage - Atas) | S3 unggulan, beasiswa kementerian/internasional Asia, & rekrutmen MT korporasi multinasional. | \`54 / 58 / 55\` (= 557) |
| **543 - 549** | **B2** (Batas Bawah Resmi CEFR B2) | Standar minimal sertifikasi kemahiran B2 institusional. | \`53 / 56 / 54\` (= 543) |
| **530 - 542** | **B1+** | **LPDP Program Doktor (S3) Dalam Negeri** & magister kampus riset papan atas. | \`52 / 55 / 53\` (= 533) |
| **500 - 529** | **B1** | **LPDP Program Magister (S2) Dalam Negeri**, syarat sidang S2/S3 PTN, & jalur reguler BUMN. | \`49 / 53 / 49\` (= 503) |
| **450 - 499** | **A2+ / B1** (B1 mulai 460+) | Seleksi administrasi **CPNS**, rekrutmen bersama **BUMN**, & syarat kelulusan S1 mayoritas kampus. | \`45 / 47 / 45\` (= 457) |`,
        callout: {
          type: 'exam-tip',
          title: 'Test Tip: Mengapa Section 2 (SWE) Adalah Mesin Pengungkit Skor Tercepat',
          text: 'Menaikkan skor Listening atau Reading 50 poin membutuhkan ratusan jam paparan kosakata, tetapi Section 2 SWE menguji pola struktur berulang yang terbatas! Menguasai pola klausa dan audit garis bawah [A]-[D] dapat melesatkan skor SWE dari 46 ke 60+ (+47 poin total!) hanya dalam hitungan minggu.',
        },
      },
      {
        id: 'sec-itp-1-3',
        title: '3. Disiplin Pacing per Seksi & Protokol Menit Terakhir',
        badge: 'Pacing Discipline',
        content: `Kegagalan mencapai skor 550+ paling sering disebabkan oleh kehabisan waktu di Section 2 dan Section 3, bukan kurangnya kemampuan bahasa:

1. **Section 1 Listening (12 Detik Antar-Nomor)**: Jangan pernah merenungi soal nomor 8 saat rekaman nomor 9 mulai berputar. Begitu narator menyebut nomor baru, kunci satu jawaban dan langsung baca 4 opsi nomor di depannya.
2. **Section 2 SWE (25 Menit untuk 40 Soal)**:
   - **No. 1-15 (Structure)**: Maksimal **8-9 menit** (~35 detik/soal). Jangan menerjemahkan arti kalimat; hitung Subjek, Finite Verb, dan Konektor!
   - **No. 16-40 (Written Expression \`[A]-[D]\`)**: **15 menit** (~36 detik/soal) + **1 menit cadangan**. Begitu menemukan 1 garis bawah yang jelas melanggar kaidah tata bahasa (misal \`many equipment\`), langsung pilih tanpa perlu menerjemahkan sisa kalimat!
3. **Section 3 Reading (55 Menit untuk 5 Teks = Ketat 11 Menit/Teks)**:
- ❌ Membaca seluruh artikel 350 kata dari awal sampai akhir selama 5 menit sebelum menyentuh soal nomor 1 -> ✅ Baca **kalimat pertama tiap paragraf** selama 45 detik, lalu langsung kerjakan soal sambil memindai baris bukti!`,
        examples: [
          {
            sentence:
              'Because TOEFL ITP carries zero guessing penalty, selecting one consistent letter for any remaining unworked items in the final thirty seconds statistically secures extra scaled points.',
            translation:
              'Karena TOEFL ITP tidak menerapkan penalti tebakan salah, memilih satu huruf yang konsisten untuk sisa soal yang belum sempat dikerjakan pada tiga puluh detik terakhir secara statistik mengamankan tambahan poin terskala.',
            explanation:
              'Memilih huruf yang sama (misal semua C) pada 4 nomor tersisa jauh lebih konsisten peluangnya daripada menebak zig-zag acak.',
            isCorrect: true,
          },
        ],
      },
    ],
    keyTakeaways: [
      'Skor total TOEFL ITP Level 1 dihitung dengan rumus ((Listening + SWE + Reading) x 10) / 3 pada rentang 310-677.',
      'Target kunci Indonesia: 450+ (CPNS/BUMN), 460+ (CEFR B1), 500+ (LPDP S2 DN), 530+ (LPDP S3 DN), 543+ (CEFR B2), dan 627+ (CEFR C1).',
      'Jaga ritme ketat 9 menit untuk Structure (No. 1-15), 16 menit untuk Written Expression (No. 16-40), dan 11 menit per bacaan Reading.',
    ],
    nextLessonId: 'itp-02',
  },
  {
    id: 'itp-02',
    trackId: 'toefl-itp-prep',
    slug: 'itp-listening-part-a-core-and-negative-traps',
    title: 'Listening Part A I: Fokus Baris Kedua, Sinonim, Sound-Alike, Pasif, & 4 Level Jebakan Negatif',
    order: 2,
    summary:
      'Taklukkan fondasi 30 dialog pendek Listening Part A: mengunci baris pembicara kedua, memburu parafrase sinonim, menghindari jebakan kemiripan bunyi, membalik pelaku aktif-pasif, dan membedah 4 tingkatan negasi.',
    readTimeMin: 13,
    difficulty: 'TOEFL ITP 550+',
    objectives: [
      'Menjawab soal Part A dengan memusatkan konsentrasi pada kalimat pembicara kedua dan mencari padanan sinonim di opsi A-D.',
      'Menghindari perangkap kata berbunyi mirip (similar sounds), melacak pelaku sebenarnya pada kalimat pasif, dan mengurai multi-pelaku.',
      'Membedah 4 lapis negasi: negasi tunggal, negasi ganda, almost-negative (hardly/barely/rarely), dan negasi komparatif.',
    ],
    sections: [
      {
        id: 'sec-itp-2-1',
        title: '1. Tiga Hukum Dasar Part A: Baris Kedua, Sinonim, & Anti *Sound-Alike*',
        badge: 'Core Part A Rules',
        content: `Pada Part A (No. 1-30), Anda mendengar Pembicara 1, diikuti Pembicara 2, lalu Narator bertanya (*"What does the woman/man mean?"*). Lebih dari 85% jawaban berada pada **kalimat Pembicara Kedua**.

| Hukum Emas Part A | Cara Kerja Pembuat Soal | Strategi Eksekusi Cepat |
|---|---|---|
| **1. Focus on the Second Line** | Pembicara 1 memberi umpan konteks; Pembicara 2 memberi jawaban/sikap inti. | Jika kehilangan fokus di baris pertama, jangan panik; kunci **kata kerja & kata sifat utama di baris kedua**! |
| **2. Choose Synonyms (Restatement)** | Jawaban benar hampir selalu **memparafrase** kata kunci baris kedua dengan sinonim. | Audio: *"The inspection was **postponed**"* -> Cari opsi berisi *"delayed / rescheduled / put off"*. |
| **3. Avoid Similar Sounds** | Opsi salah sengaja memakai kata berfonem mirip namun berbeda arti total! | Audio: *"He **lacked** the **funds**"* -> Coret opsi berisi *"locked"*, *"lake"*, *"found"*, atau *"fans"*! |

- ❌ Memilih opsi karena mendengar kata *apartment* di audio dan melihat kata *department* di layar -> ✅ Mencoret kata berbunyi mirip dan memilih sinonim makna utuhnya.`,
        ruleBox: {
          formula:
            'Kunci Baris Ke-2 -> Terjemahkan ke Sinonim Makna -> Coret Opsi Berbunyi Mirip (Sound-Alike)!',
          explanation:
            'Bahkan ketika Anda hanya menangkap 60% isi percakapan, mencoret opsi yang mendaur ulang bunyi serupa sudah menyingkirkan 2 pengecoh berbahaya.',
        },
      },
      {
        id: 'sec-itp-2-2',
        title: '2. Simpulan *Who/What/Where*, Pembalikan Pasif, & Pelacakan Banyak Pelaku',
        badge: 'Passives & Actors',
        content: `**A. Simpulan Profesi, Aktivitas, & Lokasi (*Who, What, Where*):**
Petunjuk kosakata seperti *teller, deposit, checking account, endorsement* langsung mengunci lokasi **di bank** tanpa pernah menyebut kata *bank*.

**B. Hukum Balik Aktif <-> Pasif (*Who & What in Passives*):**
- Jika pembicara kedua memakai kalimat **PASIF**, jawaban benar di opsi sering diubah menjadi **AKTIF** (dan sebaliknya!). Pelaku dan objek tidak boleh tertukar:
  - Audio (Pasif): *"The scholarship roster **was posted by the dean's office** this morning."*
  - Opsi Benar (Aktif): *"The dean's office announced the scholarship recipients today."*

**C. Pelacakan Banyak Pelaku (*Multiple Nouns*):**
Ketika dua nama disebut dalam satu kalimat kausalitas, tanyakan dengan jernih **siapa yang melakukan aksi akhir**:
- Audio: *"Do you know why **kevlar** was replaced? - **Elena** convinced **Marcus** to switch to carbon fiber."* -> Yang mengganti material adalah **Marcus** (atas bujukan Elena).`,
        callout: {
          type: 'warning',
          title: 'Watch Out! Jebakan Urutan Nama pada "Used to" & Kausatif',
          text: 'Waspadai kalimat seperti "Sarah had Thomas calibrate the scale" (yang mengkalibrasi adalah Thomas, bukan Sarah!) atau "Ken took over the lab section that Nina used to teach" (sekarang yang mengajar adalah Ken, sedangkan Nina sudah tidak lagi).',
        },
      },
      {
        id: 'sec-itp-2-3',
        title: '3. Empat Level Jebakan Negatif (*Single, Double, Barely, & Comparative*)',
        badge: '4 Negative Levels',
        content: `Soal negasi menyumbang 5 hingga 7 butir tetap di setiap tes TOEFL ITP Part A. Hafalkan keempat konversinya:

| Level Negasi | Pola di Baris Kedua Audio | Konversi Tepat di Opsi Jawaban |
|---|---|---|
| **Level 1: Regular Negative** | *"The museum wasn't crowded today."* / *"The hinge is **in**secure."* | Dinyatakan dengan **kata sifat positif lawan katanya**: *"The museum was **quiet / fairly empty**."* |
| **Level 2: Double Negative** | *"It isn't **im**possible to recover the file."* / *"He **didn't** dislike the draft."* | Negatif + negatif = **positif hati-hati**: *"The file **can possibly** be recovered."* |
| **Level 3: Almost Negative** | \`hardly, barely, scarcely, only\` (jumlah) / \`rarely, seldom\` (frekuensi) | *"There is **barely** any toner left"* = **Hampir habis sama sekali** (*almost none*). |
| **Level 4: Negative + Comparative** | \`No one is more + Adj\` / \`couldn't be + Adj-er\` | *"She **couldn't be more qualified**"* = **Sangat amat berkualifikasi** (makna superlatif puncak!). |

- ❌ Audio: *"Nobody scored higher than Bima on the placement test"* -> Dikira Bima gagal -> ✅ Artinya **Bima meraih skor tertinggi**!`,
        examples: [
          {
            sentence:
              'Speaker 2: "We scarcely made it onto the ferry before they raised the ramp." -> Meaning: "They boarded the ferry just in time with almost no seconds to spare."',
            translation:
              'Kata almost-negative "scarcely" menunjukkan mereka nyaris terlambat tetapi masih sempat naik tepat sebelum pintu kapal diangkat.',
            explanation:
              'Membedakan "scarcely made it" (berhasil tipis!) dari "didn\'t make it" (gagal naik) adalah pembeda klasik skor Listening 60+.',
            isCorrect: true,
          },
        ],
      },
    ],
    keyTakeaways: [
      'Kunci baris pembicara kedua, pilih parafrase sinonim, dan jauhi kata berbunyi mirip (sound-alike distractors).',
      'Jika audio memakai kalimat pasif, cari opsi kalimat aktif yang menjaga pelaku sebenarnya tetap akurat (dan sebaliknya).',
      'Waspadai 4 negasi: un-/in- + not = positif, barely/scarcely = nyaris nol, dan couldn\'t be + -er = luar biasa (superlatif).',
    ],
    prevLessonId: 'itp-01',
    nextLessonId: 'itp-03',
  },
  {
    id: 'itp-03',
    trackId: 'toefl-itp-prep',
    slug: 'itp-listening-functions-wishes-and-extended-talks',
    title: 'Listening Part A II & Parts B-C: Agreement/Surprise Stress, Wish & Untrue If, Idiom, & Antisipasi Opsi',
    order: 3,
    summary:
      'Tuntaskan sisa keterampilan Listening ITP: menangkap ekspresi persetujuan, tekanan kejutan (emphatic surprise), makna kontrafaktual wish/if, phrasal verbs/idiom figuratif, serta teknik mengintip opsi berurutan untuk Parts B dan C.',
    readTimeMin: 13,
    difficulty: 'TOEFL ITP 550+',
    objectives: [
      'Membedakan ekspresi persetujuan (I\'ll say!, Neither do I) dari intonasi kejutan yang menyiratkan asumsi awal sebaliknya.',
      'Membalik polaritas kalimat Wish dan Untrue If secara instan ke fakta kenyataan yang berlawanan.',
      'Memakai strategi pratinjau opsi vertikal dan pelacakan berurutan pada percakapan panjang Part B serta kuliah Part C.',
    ],
    sections: [
      {
        id: 'sec-itp-3-1',
        title: '1. Fungsi Persetujuan, Saran, & Tekanan Kejutan (*Emphatic Surprise*)',
        badge: 'Functions & Stress',
        content: `**A. Ekspresi Persetujuan Positif vs Negatif:**
- **Setuju dengan Kalimat Positif**: *"So do I." / "Me too." / "**I'll say!**" / "**Isn't it!**" / "**You can say that again!**"*
  (Hati-hati: *"I'll say!"* dan *"You can say that again!"* bukan menyuruh mengulang ucapan, melainkan **sangat setuju**!).
- **Setuju dengan Kalimat Negatif**: *"Neither do I." / "I don't either."*

**B. Emphatic Surprise (Tekanan Kuat pada Auxiliary / Verb = Asumsi Sebaliknya!):**
Ketika pembicara kedua memberi tekanan keras pada kata bantu (*is, did, can, has*) atau *then*:
- Pembicara 1: *"Just saw Tari heading into the violin audition."*
- Pembicara 2: *"Then she **DID** decide to try out for the orchestra!"*
- **Makna Pasti**: Pembicara 2 tadinya **mengira Tari TIDAK akan ikut audisi** (*He had assumed she wouldn't audition*).`,
        ruleBox: {
          formula:
            '"I\'ll say! / You can say that again!" -> Sangat Setuju | Tekanan Kejutan ("Then he IS coming!") -> Sebelumnya Mengira Sebaliknya (He wouldn\'t come)',
          explanation:
            'Setiap kali mendengar kata "Then..." disertai lonjakan tekanan pada kata bantu, pilih opsi yang diawali "He/She assumed / thought / didn\'t expect...".',
        },
      },
      {
        id: 'sec-itp-3-2',
        title: '2. Makna Berlawanan pada *Wishes & Untrue Conditions* + Idiom Figuratif',
        badge: 'Wishes & Idioms',
        content: `**Aturan Balik Polaritas untuk *Wish* & *Untrue Conditional*:**
Kalimat *wish* dan pengandaian tak nyata (*past / past perfect conditional*) **selalu menyatakan kebalikan 180 derajat dari kenyataan**:
- **Wish Positif -> Fakta Negatif**: *"I wish the cafeteria **served** hot soup at night"* -> Faktanya kafetaria **TIDAK menyajikan** sup hangat malam hari.
- **Wish Negatif -> Fakta Positif**: *"I wish I **hadn't taken** three lab courses at once"* -> Faktanya ia **SUDAH mengambil** tiga kelas lab sekaligus dan menyesal.
- **Inversi Omitted-If (\`Had / Were\`)**: *"Had the printer worked, I would have handed in the report"* -> Faktanya printer **rusak** sehingga laporan **belum dikumpulkan**.

**Jebakan Nomor 30 Part A: Phrasal Verbs & Figurative Idioms:**
Jangan pernah memilih opsi yang mengartikan kata idiom secara harfiah!
- ❌ Audio: *"Let's **put our heads together** on this budget"* -> Memilih opsi tentang *membenturkan kepala* -> ✅ Pilih *"work collaboratively to solve the budget issue"*.
- Idiom kampus berfrekuensi tinggi: *call off* (membatalkan), *put off* (menunda), *brush up on* (mengulas kembali materi lama), *burn the midnight oil* (begadang belajar), *by heart* (hafal di luar kepala), *a piece of cake* (sangat mudah).`,
        callout: {
          type: 'warning',
          title: 'Watch Out! Aturan Anti-Harfiah pada Soal Idiom',
          text: 'Jika pembicara menyebut kata benda konkret aneh di luar konteks kampus (seperti "spill the beans", "hit the nail on the head", atau "out of the woods"), coret semua opsi yang memuat kacang, paku, atau hutan!',
        },
      },
      {
        id: 'sec-itp-3-3',
        title: '3. Strategi Part B (Percakapan Panjang) & Part C (Mini-Talks Kuliah)',
        badge: 'Parts B & C',
        content: `Pada Part B (No. 31-38) dan Part C (No. 39-50), pertanyaan **tidak tertulis** di buku soal; hanya 4 opsi jawaban A-D yang tercetak. Kunci meraih skor penuh terletak pada apa yang Anda lakukan **sebelum** dan **selama** audio diputar:

1. **Before Listening (Pindai Vertikal 4 Opsi untuk Menebak Pertanyaan)**:
   - Opsi: *(A) In a geology lab / (B) At the registrar's window / (C) In a bookstore / (D) At a bus depot* -> Pasti bertanya **"Where does the conversation take place?"**
   - Opsi diawali *To + Verb* -> Pasti bertanya **"Why does the student visit / What is the purpose?"**
2. **2 Kalimat Pertama = Jawaban Soal Pertama (*Main Topic*)**:
   Soal pertama di setiap set Part B/C hampir selalu menanyakan topik utama yang langsung disebut pada 10 detik pembuka!
3. **While Listening: Jawab Secara Berurutan (*Strictly In-Order*)**:
   Urutan soal (misal No. 39, 40, 41, 42) **100% mengikuti urutan penjelasan pembicara** dari awal ke akhir, dan berbeda dari Part A, di Part B/C opsi yang memuat **kata kunci persis yang Anda dengar** justru sering merupakan jawaban benar!`,
        examples: [
          {
            sentence:
              'Speaker 2: "I wish the archive allowed flash photography, because sketching these inscriptions by hand takes hours." -> Reality: "Flash photography is prohibited in the archive, so she must copy the inscriptions manually."',
            translation:
              'Kalimat "I wish the archive allowed..." membuktikan bahwa fotografi lampu kilat dilarang di ruang arsip.',
            explanation:
              'Klausa wish positif selalu berbalik menjadi fakta negatif di dunia nyata.',
            isCorrect: true,
          },
        ],
      },
    ],
    keyTakeaways: [
      'Tekanan kejutan pada kata bantu ("He DID pass?!") berarti pembicara tadinya mengasumsikan hal sebaliknya.',
      'Kalimat wish dan pengandaian lampau selalu bermakna kebalikan dari fakta nyata; idiom tidak pernah diartikan harfiah.',
      'Di Part B dan Part C, baca sekilas opsi 4 nomor ke depan saat instruksi dibacakan, kunci topik di 2 baris awal, dan jawab berurutan.',
    ],
    prevLessonId: 'itp-02',
    nextLessonId: 'itp-04',
  },
  {
    id: 'itp-04',
    trackId: 'toefl-itp-prep',
    slug: 'itp-structure-one-clause-participles-connectors',
    title: 'Structure Q1-15 I: Inti S + V, Objek Preposisi, Appositif, Jebakan Partisipel -ing/-ed, & Konektor',
    order: 4,
    summary:
      'Kuasai paruh pertama Structure Part A (No. 1-15): membedah inti Subject + Finite Verb, menyingkirkan pengecoh frasa preposisi dan appositif, membedakan partisipel verba vs sifat, serta rumus konektor koordinatif/adverbia.',
    readTimeMin: 14,
    difficulty: 'TOEFL ITP 550+',
    objectives: [
      'Menemukan Subject dan Finite Verb sejati dalam 10 detik dengan mengurung frasa preposisi dan appositif bertanda koma.',
      'Membedakan Present Participle (-ing) dan Past Participle (-ed/V3) yang berfungsi sebagai kata sifat murni vs kata kerja ber-auxiliary.',
      'Menerapkan hukum N Klausa = N - 1 Konektor pada kalimat berkonjungsi koordinatif dan klausa adverbia.',
    ],
    sections: [
      {
        id: 'sec-itp-4-1',
        title: '1. Hukum Besi Satu Klausa, Objek Preposisi != Subjek, & Jebakan Appositif',
        badge: 'One-Clause Core',
        content: `Setiap klausa bahasa Inggris wajib memiliki **tepat 1 Subject dan 1 Finite Verb** (tidak boleh kurang, tidak boleh ganda!). Pembuat soal TOEFL ITP menyamarkan ketiadaan Subjek atau Verba menggunakan dua penyamar utama:

**A. Objek Preposisi TIDAK PERNAH Menjadi Subjek:**
Kata benda apa pun yang muncul sesudah preposisi (\`in, on, at, of, to, by, for, from, with, during, despite, throughout, among\`) berstatus **Object of Preposition**, bukan Subjek kalimat!
- ❌ *With the completion of the new geothermal turbines [___] expected to lower regional tariffs.* -> Memilih *are* atau *will* tanpa subjek -> ✅ Pilih **it is** (karena *With the completion* dan *of the... turbines* keduanya frasa preposisi, sehingga kalimat belum punya Subjek maupun Verba!).

**B. Appositif (Frasa Kata Benda Penjelas Berapit Koma):**
Perhatikan letak tanda koma secara matematis:
1. **Pola Tengah (\`Subject, Appositive, Verb\`)**: Jika ada **dua koma** mengapit frasa benda sebelum kata kerja, elemen pertama adalah Subjek dan elemen di dalam koma adalah Appositif.
2. **Pola Depan (\`Appositive, Subject + Verb\`)**: Jika hanya ada **satu koma** sebelum \`Subject + Verb\` utuh, bagian rumpang di depan koma hanya boleh diisi **Frasa Benda Appositif** (TANPA kata kerja finite dan TANPA kata ganti subjek berdiri sendiri!):
- ❌ ***It is a** dense metallic element, tungsten has the highest melting point of all pure metals.* (Comma splice!) -> ✅ ***A** dense metallic element, tungsten has...*`,
        ruleBox: {
          formula:
            '1 Klausa = 1 Subject + 1 Finite Verb | [Prep + Noun] != Subject | Pola 2 Koma: S, [App], V | Pola 1 Koma Depan: [App], S + V',
          explanation:
            'Selalu coret semua frasa preposisi di pikiran Anda terlebih dahulu sebelum memutuskan apa yang hilang dari kalimat!',
        },
      },
      {
        id: 'sec-itp-4-2',
        title: '2. Jebakan Paling Mematikan No. 1-8: Partisipel `-ing` & `-ed` (Verba vs Sifat)',
        badge: 'Participle Traps',
        content: `Bentuk **\`V-ing\`** (*developing, containing*) dan **\`V3 / -ed\`** (*constructed, known, painted*) memiliki **identitas ganda** yang sengaja dieksploitasi pembuat soal:

| Bentuk Kata | Kapan Menjadi **FINITE VERB** (Predikat Klausa)? | Kapan Menjadi **ADJECTIVE MURNI** (Bukan Predikat!)? |
|---|---|---|
| **Present Participle (\`V-ing\`)** | **Hanya jika** didahului \`am/is/are/was/were\` (*The glacier **is retreating***). | Jika berdiri **TANPA** \`be\` sesudah kata benda (*The glacier **retreating** up the valley **melts** fast* -> *melts* adalah verba utama!). |
| **Past Participle (\`V3 / -ed\`)** | Jika didahului \`have/has/had\` atau \`be\` (*The pottery **was glazed** in cobalt*). | Jika berdiri **TANPA** \`be/have\` (*The pottery **glazed** in cobalt **dates** from 1350* -> Hati-hati: *glazed* di sini sifat pasif, BUKAN Past Simple aktif!). |

**Cara Membedakan \`-ed\` Past Simple Aktif vs \`-ed\` Sifat Pasif dalam 5 Detik:**
Tanyakan apakah subjek **melakukan** aksi tersebut dan memiliki objek!
- *"The mural **painted** by local artisans **attracted** visitors."* -> Mural tidak bisa mengecat! Jadi *painted* adalah **Adjective Pasif** (*yang dilukis*), dan verba utamanya adalah **attracted**. Jika opsi memasukkan *was painted*, kalimat akan rusak memiliki 2 finite verbs tanpa konektor (*was painted... attracted*)!`,
        callout: {
          type: 'warning',
          title: 'Watch Out! Jangan Tertipu "-ed" Tanpa Objek Sesudahnya',
          text: 'Kata kerja transitif seperti build, produce, name, locate, dan discover membutuhkan objek bila dipakai aktif. Jika sesudah kata tersebut langsung muncul preposisi ("discovered in 1924", "located near the coast") tanpa kata bantu "was", bentuk -ed itu 100% adalah ADJECTIVE, sehingga kalimat masih wajib memiliki kata kerja utama di belakangnya!',
        },
      },
      {
        id: 'sec-itp-4-3',
        title: '3. Matematika Multi-Klausa: Konektor Koordinatif & Konektor Adverbia',
        badge: 'Clause Connectors',
        content: `Begitu sebuah kalimat memiliki **2 Finite Verbs**, kalimat itu wajib memiliki **tepat 1 Konektor** (atau untuk **3 Finite Verbs**, wajib **2 Konektor**).

**A. Konektor Koordinatif (\`and, but, or, so, yet\`):**
Hanya boleh berada **di TENGAH** di antara dua klausa mandiri didahului koma: \`S + V, [and/but/so/yet] + S + V\`.
Ingat: **\`however, therefore, moreover, nevertheless\`** adalah *conjunctive adverbs*, **BUKAN** konektor penyambung koma! (\`, however,\` di antara dua klausa tanpa titik koma adalah SALAH mutlak di TOEFL!).

**B. Konektor Klausa Adverbia (Boleh di Depan \`Conn S+V, S+V\` atau di Tengah \`S+V Conn S+V\`):**
- **Waktu**: *after, as, as long as, as soon as, before, by the time, once, since, until, when, whenever, while*
- **Sebab**: *as, because, inasmuch as, now that, since*
- **Syarat**: *if, in case, provided (that), providing, unless, whether*
- **Kontras**: *although, even though, though, whereas, while*
- **Cara / Dasar Penjelasan Khusus**: ***in that*** (= *karena dalam hal bahwa*, misal: *Dolphins differ from fish **in that** they breathe air* - favorit TOEFL ITP!)

Perhatikan kontras preposisi vs konektor klausa:
- ❌ *Despite sea surface temperatures rose sharply, coral bleaching remained localized.* -> ✅ ***Although** sea surface temperatures rose sharply...* (karena diikuti \`S + V\` *temperatures rose*, wajib konektor *Although*, bukan preposisi *Despite*!).`,
        examples: [
          {
            sentence:
              'Ambergris, a waxy substance formed in the digestive tract of sperm whales, was prized for centuries as a perfume fixative.',
            translation:
              'Ambergris, zat berlilin yang terbentuk di saluran pencernaan paus sperma, dihargai selama berabad-abad sebagai pengikat aroma parfum.',
            explanation:
              'Memamerkan ketiganya sekaligus: "Ambergris" (Subjek), ", a waxy substance formed...," (Appositif yang di dalamnya memuat partisipel sifat pasif "formed"), dan "was prized" (Finite Verb utama).',
            isCorrect: true,
          },
        ],
      },
    ],
    keyTakeaways: [
      'Kurung semua frasa preposisi dan appositif lebih dulu; benda sesudah preposisi tidak pernah menjadi Subjek kalimat.',
      'Bentuk V-ing tanpa be adalah sifat aktif, dan V3 transitif diikuti "by/in" tanpa be adalah sifat pasif; keduanya BUKAN kata kerja utama.',
      'Hitung rasio klausa: 2 finite verbs wajib diikat tepat 1 konektor sah (bukan preposisi seperti despite/during dan bukan ", however,").',
    ],
    prevLessonId: 'itp-03',
    nextLessonId: 'itp-05',
  },
  {
    id: 'itp-05',
    trackId: 'toefl-itp-prep',
    slug: 'itp-structure-clauses-reduction-and-inversions',
    title: 'Structure Q1-15 II: Noun & Adjective Clauses, Reduced Clauses, & 5 Pemicu Inversi Wajib',
    order: 5,
    summary:
      'Taklukkan soal-soal tersulit No. 9-15 Structure Part A: membedakan konektor murni vs konektor-subjek pada Noun dan Adjective Clauses, mereduksi klausa tanpa subjek gantung, serta menguasai 5 pemicu wajib pembalikan Aux + Subject.',
    readTimeMin: 14,
    difficulty: 'TOEFL ITP 550+',
    objectives: [
      'Memilih konektor Noun Clause (what/that/whether) dan Adjective Clause (which/whose/in which) termasuk konektor peran ganda.',
      'Menerapkan aturan reduksi klausa sifat dan adverbia secara sah tanpa menciptakan dangling modifier.',
      'Mengenali seketika 5 pemicu inversi wajib (Negatif, Only, Place, Omitted-If Had/Were/Should, Comparison) vs larangan inversi di Noun Clause.',
    ],
    sections: [
      {
        id: 'sec-itp-5-1',
        title: '1. Noun Clauses vs Adjective Clauses & Konektor Peran Ganda',
        badge: 'Nested Clauses',
        content: `Perbedaan mendasar antara **Noun Clause** dan **Adjective Clause** ditentukan oleh **posisi slotnya** di kalimat induk:

| Jenis Anak Kalimat | Posisi di Kalimat Induk | Konektor Murni (+ \`S + V\`) | Konektor Sekaligus Subjek (+ \`Verb\` langsung!) |
|---|---|---|---|
| **Noun Clause** (Berfungsi sebagai **Kata Benda**: Subjek, Objek Verba, atau Objek Preposisi) | Di awal sebelum verba utama, sesudah verba (*explain, prove*), atau sesudah preposisi (*about, on*). | \`that, whether, if, when, where, why, how\` | \`what, whatever, who, whoever, whichever\` |
| **Adjective Clause** (Menjelaskan **Kata Benda** tepat di depannya) | Persis di belakang \`Noun\` (*the canyon [___]*). | \`whom, which, that, where (= in which), when (= on which), whose + Noun\` | \`who, which, that\` |

**Jebakan Klasik *That* vs *What* di Awal Kalimat:**
- \`That + S + V\` (klausa di dalamnya **sudah utuh**): ***That** tectonic plates drift slowly **is** now indisputable.*
- \`What + V\` atau \`What + S + V transitif tanpa objek\` (*What* = *the thing that*, mengisi dua peran sekaligus!): ***What** triggers deep-focus earthquakes **remains** debated.*
- ❌ ***That** triggers earthquakes remains debated.* (Kurang subjek untuk *triggers*!) -> ✅ ***What** triggers earthquakes remains debated.*`,
        ruleBox: {
          formula:
            'Sesudah Noun -> Adjective Clause (which / whose / in which) | Sebagai Subjek/Objek Kalimat -> Noun Clause (That + S + V utuh vs What + V)',
          explanation:
            'Ingat pula bahwa "where" pada Adjective Clause setara dengan "in which / at which" (wajib diikuti S + V utuh tanpa preposisi sisa di ujung!).',
        },
      },
      {
        id: 'sec-itp-5-2',
        title: '2. Reduksi Klausa Relatif & Klausa Adverbia (*Reduced Clauses*)',
        badge: 'Clause Reduction',
        content: `**A. Reduced Adjective Clause:**
Hapus \`who / which / that + be\`:
- *The manuscripts ~~which are~~ **housed** in the vault require low light.* (Pasif -> sisa \`V3\`).
- *Currents ~~that~~ **carry** warm water poleward moderate coastal winters.* (Aktif tanpa *be* -> verba berubah menjadi \`V-ing\`: *Currents **carrying** warm water...*).

**B. Reduced Adverb Clause (Wajib Mempertahankan Konektor & Subjek Kedua Klausa Wajib Sama!):**
Setelah konektor seperti \`although, though, while, when, whenever, if, unless, once, until\`, kita boleh menghapus \`Subject + be\` **HANYA JIKA subjek klausa adverbia sama persis dengan subjek klausa utama**:
- Aktif: ***While orbiting** Jupiter, the probe measured magnetic anomalies.* (= *While the probe was orbiting...*).
- Pasif / Sifat: ***Although skeptical** at first, reviewers replicated the result.* / ***Once cooled**, the glass resists thermal shock.*
- ❌ ***When heated** above 800°C, **technicians** pour the molten bronze.* (Salah: yang dipanaskan 800°C bukan teknisi!) -> ✅ ***When heated** above 800°C, **the bronze** is poured into molds.*
- Catatan penting: Konektor sebab ***because*** **TIDAK BOLEH** dipakai langsung dengan reduksi \`because + V-ing/V3\`; hilangkan *because* menjadi participial phrase murni (*Lacking natural predators, the beetles multiplied*).`,
        callout: {
          type: 'exam-tip',
          title: 'Test Tip: Cek Cepat Subjek Setelah Koma pada Kalimat Pembuka "-ing / -ed"',
          text: 'Setiap kali soal nomor 11-15 dibuka dengan "Surrounded by...", "First synthesized in...", atau "Operating at high pressure, [___]", langsung periksa kata pertama di opsi A-D: kata itu WAJIB merupakan benda yang dikelilingi, disintesis, atau beroperasi tersebut!',
        },
      },
      {
        id: 'sec-itp-5-3',
        title: '3. Lima Pemicu Inversi Wajib (`Aux + Subject + Verb`)',
        badge: '5 Inversion Triggers',
        content: `Soal nomor 13-15 hampir selalu menyertakan minimal satu soal **Inversi** (membalik kata bantu ke depan Subjek: \`does/did/has/can/was + Subject + Verb\`, persis susunan pertanyaan tanpa tanda tanya):

| Pemicu Inversi di Awal Klausa | Contoh Bentuk Terinversi yang Baku | Jebakan yang Harus Dihindari |
|---|---|---|
| **1. Kata Negatif / Hampir Negatif** (\`Never, Rarely, Seldom, Hardly, Scarcely, Nowhere, Not once, Nor\`) | *Rarely **do desert wildflowers bloom** twice in a single year.* | Membiarkan urutan normal (*Rarely desert wildflowers bloom*). |
| **2. \`Only / Not until\` + Frasa/Klausa Waktu** | *Not until the ice receded **did geologists uncover** the crater.* | Membalik klausa pertama (*Not until did the ice recede* = SALAH! Inversi wajib di **klausa utama kedua**!). |
| **3. Frasa Tempat Tanpa Objek (*Place Expression*)** | *Along the canyon rim **stand three ancient watchtowers**.* | Jangan menginversi jika frasa tempat hanya keterangan tambahan bagi kalimat transitif (*In the lab, chemists tested the ore*). |
| **4. Pengandaian Tanpa \`If\` (\`Had / Were / Should\`)** | ***Were** the dam **to fail**, downstream valleys would flood.* / ***Had** they **known**, they would have waited.* | Menulis *If were...* bersamaan. |
| **5. Pembanding Opsional Sesudah \`than / as\`** | *Deep vents host more biomass **than do surrounding abyssal plains**.* | Memakai kata bantu yang tidak selaras dengan verba klausa pertama. |`,
        examples: [
          {
            sentence:
              'Only by analyzing trapped air bubbles in Antarctic ice cores can paleoclimatologists reconstruct ancient atmospheric carbon levels.',
            translation:
              'Hanya dengan menganalisis gelembung udara yang terperangkap di inti es Antarktika para ahli paleoklimatologi dapat merekonstruksi kadar karbon atmosfer purba.',
            explanation:
              'Frasa pembuka "Only by analyzing..." memicu inversi modal + subjek + verba ("can paleoclimatologists reconstruct") tepat di klausa utama.',
            isCorrect: true,
          },
        ],
      },
    ],
    keyTakeaways: [
      'Bedakan That + S + V utuh dari What + V (konektor sekaligus subjek/objek pada Noun Clause).',
      'Pada Reduced Clause di awal kalimat, subjek tepat setelah tanda koma wajib sama dengan pelaku/sasaran partisipel pembuka.',
      'Hafalkan 5 pemicu inversi (Negatif, Only/Not until di klausa kedua, Lokasi, Had/Were/Should tanpa if, dan than) serta larangan inversi di Embedded Question.',
    ],
    prevLessonId: 'itp-04',
    nextLessonId: 'itp-06',
  },
  {
    id: 'itp-06',
    trackId: 'toefl-itp-prep',
    slug: 'itp-written-expression-agreement-parallel-verbs',
    title: 'Written Expression Q16-40 I: 4 Jebakan S-V Agreement, Struktur Paralel, Komparatif, & Bentuk Verba',
    order: 6,
    summary:
      'Kuasai paruh pertama audit garis bawah [A]-[D] Written Expression (No. 16-40): melacak 4 perangkap Subject-Verb Agreement, keseimbangan struktur paralel korelatif, komparatif The -er..., the -er..., serta audit bentuk verba dan pasif.',
    readTimeMin: 14,
    difficulty: 'TOEFL ITP 550+',
    objectives: [
      'Menemukan ketidakselarasan verba tunggal/jamak di balik frasa penyela panjang, ekspresi kuantitas, inversi, dan indefinite pronouns.',
      'Mendeteksi cacat struktur paralel pada konjungsi koordinatif, konjungsi berpasangan (both...and / not only...but also), dan komparasi.',
      'Mengaudit kesalahan bentuk verba setelah have/be/modal, jangkar waktu (by / in / since), serta arah makna aktif vs pasif.',
    ],
    sections: [
      {
        id: 'sec-itp-6-1',
        title: '1. Empat Perangkap Utama Subject-Verb Agreement pada Garis Bawah `[A]-[D]`',
        badge: 'SVA Error Audit',
        content: `Pada soal nomor 16-40, setiap kali Anda melihat kata kerja bergaris bawah (\`is, are, has, have, was, were, V-s, V1\`), periksa langsung **4 perangkap SVA** berikut sebelum memeriksa hal lain:

| Perangkap SVA | Aturan Penentu Tunggal / Jamak | Contoh Salah \`[Error]\` vs Perbaikan Baku |
|---|---|---|
| **1. Frasa Preposisi Penyela** | Abaikan kata benda jamak di dalam \`of / in / along with / together with / as well as\`; cocokkan ke **Head Noun** di depan! | ❌ *The **density** of deep ocean brines **[vary]**.* -> ✅ **varies** (subjeknya *density* tunggal, bukan *brines*). |
| **2. Ekspresi Kuantitas Paruh** (\`all / most / some / half / part of\`) | Kata kerja mengikuti benda **SESUDAH \`of\`** (tunggal jika tak terhitung/tunggal, jamak jika jamak). | ❌ *Half of the **sediment** **[have]** settled.* -> ✅ **has** (*sediment* tunggal) vs *Half of the **samples** **have**...* |
| **3. Verba Terinversi** | Setelah frasa tempat/negatif/tanya, **Subjek berada di BELAKANG verba**! | ❌ *Among the coral branches **[hides]** colorful **shrimps**.* -> ✅ **hide** (subjeknya *shrimps* jamak!). |
| **4. Indefinite Pronouns & \`Each / Every\`** | \`each, every, everyone, everybody, anyone, nobody, nothing, something\` **100% SELALU TUNGGAL**! | ❌ *Every **bolt** and **rivet** on the wings **[are]** inspected.* -> ✅ **is** (*Every* mengunci verba tunggal!). |

Tambahan wajib hafal: **\`The number of + Plural Noun\` -> Verba TUNGGAL** (*The number of errors **is** small*), sedangkan **\`A number of + Plural Noun\` -> Verba JAMAK** (*A number of errors **were** found*).`,
        ruleBox: {
          formula:
            'Head Noun [of ...] -> Ikut Head Noun | Most/Half of [X] -> Ikut X | Prep Lokasi + V + [S] -> Ikut S di Belakang | Each/Every/Everyone/The number of -> TUNGGAL',
          explanation:
            'Sekitar 5 dari 25 soal Written Expression dapat diselesaikan dalam 8 detik hanya dengan menarik panah dari kata kerja bergaris bawah kembali ke Head Noun sejatinya.',
        },
      },
      {
        id: 'sec-itp-6-2',
        title: '2. Struktur Paralel, Konjungsi Berpasangan, & Komparatif Proporsional',
        badge: 'Parallelism & Comparison',
        content: `**A. Keseimbangan Struktur Paralel (\`Noun-Noun\`, \`V-ing - V-ing\`, \`Adj - Adj\`):**
- **Deret Koordinatif (\`A, B, and/or C\`)**: Ketiga anggota deret wajib sekelas kata!
  - ❌ *Pioneers valued timber for its strength, durability, and **[easy to carve]**.* -> ✅ **ease of carving** (tiga kata benda abstrak).
- **Konjungsi Berpasangan Ketat (*Paired Conjunctions*)**:
  - \`both X **and** Y\` (jangan dipasangkan dengan *as well as*!)
  - \`either X **or** Y\`
  - \`neither X **nor** Y\` (jangan dipasangkan dengan *or*!)
  - \`not only X **but also** Y\`
  Elemen tepat sesudah kata pertama **wajib sejajar persis** dengan elemen tepat sesudah kata kedua!

**B. Komparatif, Superlatif, & Pola \`The -er..., the -er...\`:**
1. Jangan pernah menggandakan penanda (*more faster, most sharpest*).
2. **Kesetaraan Benda yang Dibandingkan (\`that of\` vs \`those of\`)**:
   - ❌ *The plumage of male peacocks is brighter than **[female peacocks]**.* (Membandingkan *bulu* dengan *burung*!) -> ✅ *...brighter than **that of** female peacocks* (pakai **those of** jika bendanya jamak, misal *The wings of albatrosses are longer than **those of** gulls*).
3. **Komparatif Proporsional Ganda**: \`The + comparative (+ S + V), the + comparative (+ S + V)\`:
   - ✅ ***The deeper** the trench, **the higher** the hydrostatic pressure.*`,
        callout: {
          type: 'warning',
          title: 'Watch Out! Jebakan Pasangan Palsu "Both... as well as" dan "Neither... or"',
          text: 'Di Written Expression, garis bawah sering ditaruh pada kata "or" jauh di ujung kalimat yang diawali "neither", atau pada "as well as" di kalimat berawalan "both". Selalu pindai pasangan kembarnya!',
        },
      },
      {
        id: 'sec-itp-6-3',
        title: '3. Audit Bentuk Verba, Jangkar Waktu (`by / in / since`), & Pasif',
        badge: 'Verb Form & Tense',
        content: `Periksa tiga kombinasi kata kerja yang paling sering dirusak secara halus di opsi garis bawah:

1. **Kombinasi Wajib Setelah Kata Bantu**:
   - \`have / has / had\` + **V3** (waspadai bentuk V2 tak beraturan yang menyamar: *had **went** -> gone, has **broke** -> broken, have **wrote** -> written, has **rang** -> rung, had **began** -> begun*!).
   - \`modal (will/would/can/could/may/might/must/should)\` + **V1 murni** (*must **be**, could **achieve***).
   - \`be\` + **V-ing** (aktif) atau **V3** (pasif) - tidak pernah \`be + V1/V2\` (*was **happened*** adalah ganda salah karena *happen / occur / exist / consist* adalah verba **intransitif yang TIDAK BISA dipasifkan**!).
2. **Tiga Jangkar Waktu Penentu Tense**:
   - **\`in 1914 / during the 1920s / ago\`** -> mengunci **Past Simple** (*founded*, bukan *has founded*).
   - **\`since 1914\`** -> mengunci **Present Perfect** (*has operated*).
   - **\`by 1914\`** (sebelum titik lampau) -> mengunci **Past Perfect** (*had already expanded*).`,
        examples: [
          {
            sentence:
              'By the time transcontinental telegraph lines were completed in 1861, pony express riders had already carried mail across the frontier for eighteen months.',
            translation:
              'Pada saat jalur telegraf lintas benua rampung pada tahun 1861, para penunggang pos kilat sudah mengantarkan surat melintasi perbatasan selama delapan belas bulan.',
            explanation:
              'Menunjukkan keselarasan jangkar waktu "By the time... in 1861" (Past Passive: were completed) dengan aksi sebelumnya (Past Perfect: had carried).',
            isCorrect: true,
          },
        ],
      },
    ],
    keyTakeaways: [
      'Saat melihat kata kerja bergaris bawah, periksa SVA terhadap Head Noun sejati (hati-hati inversi, each/every, dan the number of).',
      'Pastikan keseimbangan paralel pada deret kata, pasangan both...and / neither...nor, dan komparasi that of / those of.',
      'Waspadai V2 palsu sesudah have/had (has began -> begun), jangkar waktu in vs since vs by, serta verba intransitif yang dilarang pasif (occur, consist).',
    ],
    prevLessonId: 'itp-05',
    nextLessonId: 'itp-07',
  },
  {
    id: 'itp-07',
    trackId: 'toefl-itp-prep',
    slug: 'itp-written-expression-nouns-modifiers-usage',
    title: 'Written Expression Q16-40 II: Count/Uncount, Pronoun, Linking Verb, Alike/Alive, Artikel, & Make/Do + Other',
    order: 7,
    summary:
      'Tuntaskan seluruh 60 keterampilan tata bahasa Longman untuk Written Expression: audit kuantifier Count/Uncount, benda orang vs bidang ilmu, keselarasan kata ganti, Linking Verb + Adjective, sifat predikat alike/alive, serta matriks make/do dan other/another.',
    readTimeMin: 14,
    difficulty: 'TOEFL ITP 550+',
    objectives: [
      'Mendeteksi ketidaksesuaian penentu jumlah (many/fewer vs much/less), jamak tak beraturan ilmiah, person vs thing noun, dan pronoun agreement.',
      'Membedakan pemakaian Adjective setelah Linking Verb, posisi adverbia, kata sifat -ly, serta sifat predikat berawalan a- (alike/alive/alone).',
      'Mengaudit kesalahan artikel, preposisi tetap, serta pasangan rawan tertukar make/do, like/alike/unlike, dan another/other/others.',
    ],
    sections: [
      {
        id: 'sec-itp-7-1',
        title: '1. Audit Nomina & Pronomina: Count/Uncount, Person-Thing, & Kasus Kata Ganti',
        badge: 'Nouns & Pronouns',
        content: `Hampir sepertiga soal nomor 26-40 menargetkan kesalahan halus pada kata benda dan kata ganti:

| Kategori Jebakan | Pasangan Salah \`[Error]\` | Perbaikan Baku & Kaidah Inti |
|---|---|---|
| **Countable vs Uncountable Quantifiers** | *\`[much]\` species / \`[less]\` calories / \`[amount]\` of comets* | Pakai **many / fewer / number of / a few** untuk benda terhitung jamak; pakai **much / less / amount of / a little** untuk benda tak terhitung (*research, equipment, traffic, sunshine*). |
| **Determiner Tunggal vs Jamak** | *each \`[samples]\` / one of the \`[mineral]\` / several \`[phenomenon]\`* | \`each / every / single / a\` + **Singular**; \`one of the / both / several / various\` + **Plural** (*phenomena, criteria, fungi, stimuli, hypotheses*). |
| **Person Noun vs Field/Thing Noun** | *Early \`[astronomy]\` mapped the stars using sextants.* | Subjek yang memetakan bintang adalah **orangnya** -> **astronomers** (*critic vs criticism, historian vs history, philosopher vs philosophy*)! |
| **Pronoun Case & Number Agreement** | *When **a starfish** loses an arm, \`[they]\` can regenerate \`[them]\`.* | Anteseden tunggal *a starfish* + objek tunggal *an arm* -> wajib **it** can regenerate **it**! (Dan bedakan kepemilikan **its** tanpa apostrof vs **it's** = *it is*!). |`,
        ruleBox: {
          formula:
            'Many / Fewer / Number of + Plural | Much / Less / Amount of + Uncountable | One of the + Plural Noun | Cek Anteseden Tunggal/Jamak pada its vs their',
          explanation:
            'Setiap kali kata ganti "it, its, they, their, them" diberi garis bawah di Written Expression, mundurlah mencari kata benda yang diwakilinya: 90% kesalahannya adalah tunggal bertemu jamak!',
        },
      },
      {
        id: 'sec-itp-7-2',
        title: '2. Adjektiva vs Adverbia, Linking Verbs, & Sifat Predikat `Alike / Alive / Alone`',
        badge: 'Modifiers Audit',
        content: `**A. Aksi Biasa + Adverb (\`-ly\`) vs Linking Verb + Adjective:**
- Kata kerja aksi dimodifikasi oleh Adverbia, dan **Adverbia memodifikasi Adjective/Participle**:
  - ❌ *a \`[remarkable]\` durable alloy* -> ✅ *a **remarkably** durable alloy* (\`Adv + Adj + Noun\`).
- Sebaliknya, **Linking Verbs** (\`be, become, remain, stay, appear, seem, look, feel, smell, sound, taste, prove\`) wajib diikuti **Adjective**, bukan Adverbia \`-ly\`:
  - ❌ *The newly synthesized polymer proved \`[fragilely]\` under tension.* -> ✅ *The newly synthesized polymer proved **fragile** under tension.* (Adjective *fragile* sesudah linking verb *proved*).

**B. Kata Sifat Asli Berakhiran \`-ly\` (Bukan Adverbia!):**
\`costly, likely, daily, weekly, monthly, yearly, early, friendly, lonely, lively, northerly\` adalah **Adjective** (*a **costly** mistake*, *a **quarterly** journal*).

**C. Sifat Predikat Berawalan \`a-\` ( pantang ditaruh di depan kata benda! ):**
| Hanya Sesudah Verba (*Predicate Only*) | Wajib Dipakai Jika di Depan \`Noun\` |
|---|---|
| \`alike\` (*The twin craters look **alike***) | \`similar\` (***similar** craters*, BUKAN *alike craters*!) |
| \`alive\` (*The specimen remained **alive***) | \`live / living\` (***live** bacteria / **living** organisms*) |
| \`alone\` (*The peak stands **alone***) | \`lone / solitary\` (*a **lone** wolf*) |
| \`afraid / asleep / afloat\` | \`frightened / sleeping / floating\` |`,
        callout: {
          type: 'exam-tip',
          title: 'Test Tip: Garis Bawah pada "live / alive" atau "like / alike" Hampir Pasti Jebakan Posisi!',
          text: 'Lihat kata tepat sesudahnya: jika sesudahnya masih ada Kata Benda yang dijelaskan (misal "[alive] coral polyps"), pasti SALAH dan harus diganti "live/living". Jika berada di ujung setelah verba penghubung tanpa kata benda sesudahnya, gunakan "alive / alike"!',
        },
      },
      {
        id: 'sec-itp-7-3',
        title: '3. Tiga Matriks Diksi Wajib: `Make/Do`, `Like/Unlike/Alike`, & `Other/Another`',
        badge: 'Usage Matrices',
        content: `Tiga kelompok kata terakhir pada daftar 60 keterampilan Longman (Skills 58-60) sangat sering muncul di nomor 35-40:

**1. \`Make\` (Menciptakan / Menghasilkan / Memutuskan) vs \`Do\` (Melaksanakan Tugas / Riset):**
- **Make**: *make a discovery, make a decision, make an effort, make progress, make a mistake, make a profit, make a comparison.*
- **Do**: *do research, do an experiment, do work, do one's duty, do harm / damage, do a favor.*

**2. Preposisi \`Like / Unlike\` (+ Noun) vs Sifat \`Alike\` (Tanpa Noun di Belakang):**
- ✅ ***Like** Venus, Mercury lacks moons.* / ✅ *Venus and Mercury are **alike** in lacking moons.*
- ❌ ***Alike** Venus, Mercury lacks moons.*

**3. Matriks 2x2 \`Another / Other / The Other / Others\`:**

| Fungsi & Jumlah | Dengan Kata Benda Sesudahnya (+ \`Noun\`) | Berdiri Sendiri Tanpa Kata Benda (Pronoun) |
|---|---|---|
| **1 Tambahan Tak Spesifik (Tunggal)** | **another** + Singular Noun (*another sample*) | **another** (*one cracked, so we tested another*) |
| **1 Sisa Spesifik (Tunggal)** | **the other** + Singular Noun (*the other wing*) | **the other** (*one wing is intact; the other is torn*) |
| **Jamak** | **other** / **the other** + Plural Noun (*other planets* - **TANPA \`-s\`** pada *other*!) | **others** / **the others** (*some migrate; **others** hibernate*) |`,
        examples: [
          {
            sentence:
              'Unlike terrestrial orchids that root in soil, epiphytic species anchor themselves harmlessly to the bark of other tropical trees.',
            translation:
              'Tidak seperti anggrek tanah yang berakar di tanah, spesies epifit menambatkan dirinya tanpa merusak pada kulit pohon tropis lainnya.',
            explanation:
              'Memakai preposisi "Unlike + Noun" di awal, kata ganti refleksif jamak "themselves" selaras dengan "species" jamak, dan determiner "other" tanpa -s sebelum jamak "tropical trees".',
            isCorrect: true,
          },
        ],
      },
    ],
    keyTakeaways: [
      'Periksa kecocokan Countable vs Uncountable (many/fewer vs much/less), benda orang vs ilmu (astronomer vs astronomy), dan kata ganti its vs their.',
      'Urutan modifier bertingkat adalah Adverb + Adjective + Noun ("remarkably stable climate"), sedangkan Linking Verb diikuti Adjective.',
      'Jangan pernah menaruh alike/alive/alone di depan kata benda, dan jangan pernah menambahkan -s pada "other" jika masih diikuti kata benda jamak ("other studies").',
    ],
    prevLessonId: 'itp-06',
    nextLessonId: 'itp-08',
  },
  {
    id: 'itp-08',
    trackId: 'toefl-itp-prep',
    slug: 'itp-reading-comprehension-13-skills-mastery',
    title: 'ITP Reading 50 Soal / 55 Menit: Main Idea, Stated/EXCEPT, Referent, Inference, & Makna Akademik Sekunder',
    order: 8,
    summary:
      'Kuasai strategi menuntaskan 5 bacaan (50 soal dalam 55 menit) pada Section 3 TOEFL ITP: menjawab soal Main Idea dari kalimat topik, melacak Pronoun Referent, menebak paragraf transisi, dan menghindari jebakan makna sekunder kata sederhana.',
    readTimeMin: 13,
    difficulty: 'TOEFL ITP 550+',
    objectives: [
      'Menjawab soal Main Idea dan Organization dalam 35 detik hanya dengan memetakan kalimat pertama setiap paragraf.',
      'Menyelesaikan soal Stated Detail, Unstated EXCEPT, Pronoun Referent, Inference, serta Preceding/Following Paragraph secara presisi.',
      'Menaklukkan soal kosakata sulit menggunakan petunjuk struktur/akar kata serta jebakan makna akademik sekunder kata sehari-hari.',
    ],
    sections: [
      {
        id: 'sec-itp-8-1',
        title: '1. Strategi 11 Menit/Teks: Main Idea, Stated/`EXCEPT`, & Pronoun Referents',
        badge: 'Skills 1 - 5',
        content: `Dengan 50 soal dalam 55 menit, Anda memiliki waktu tepat **11 menit per teks (sekitar 60 detik per soal)**. Jangan menghabiskan 5 menit membaca habis seluruh teks sebelum melihat soal!

| Tipe Pertanyaan | Cara Mengenali Cepat | Lokasi Bukti & Langkah Menjawab |
|---|---|---|
| **1. Main Idea / Best Title** | *What is the passage mainly about?* | Baca **kalimat pertama dari setiap paragraf**. Pilih opsi yang merangkum **seluruh** paragraf (tidak terlalu sempit pada Paragraf 1 saja, dan tidak terlalu luas). |
| **2. Organization of Ideas** | *How is the information organized?* | Bandingkan hubungan antar-kalimat pertama tiap paragraf (*urutan kronologis, sebab-dampak, dua teori kontras, atau klasifikasi*). |
| **3. Stated Detail** | *According to the passage, X occurred because...* | Pindai kata kunci soal (urutan soal mengikuti urutan baris bacaan!), baca 1-2 kalimat di sekitarnya, dan pilih **parafrase sinonim**. |
| **4. Unstated Detail (\`NOT / EXCEPT\`)** | *Which of the following is NOT true / All are mentioned EXCEPT...* | Cari 3 opsi yang disebut di teks lalu coret; pilih **1 opsi yang tidak disebut atau diputarbalikkan**. |
| **5. Pronoun Referent** | *The word "it / they / those" in line 14 refers to...* | Jangan menebak ke kata benda *sesudah* kata ganti! Berjalanlah **MUNDUR** di kalimat yang sama atau kalimat sebelumnya, periksa tunggal/jamaknya, lalu substitusi ke posisi kata ganti. |`,
        ruleBox: {
          formula:
            'Main Idea = Gabungan Kalimat Pertama Tiap Paragraf | Detail & Inference = Berurutan Mengikuti Baris | Pronoun Referent = Mundur + Cek Tunggal/Jamak + Uji Substitusi',
          explanation:
            'Pada soal Pronoun Referent, kata benda yang paling dekat tepat di sebelah kiri kata ganti sering merupakan objek preposisi pengecoh; subjek klausa sebelumnya justru sangat sering menjadi jawabannya!',
        },
      },
      {
        id: 'sec-itp-8-2',
        title: '2. Inference, Paragraf Transisi (*Preceding/Following*), & Tone/Course',
        badge: 'Skills 6-7 & 12-13',
        content: `**A. Preceding vs Following Paragraph Questions (Poin Cepat 15 Detik!):**
- *"The paragraph **preceding** this passage most probably discussed..."* -> Baca **kalimat PALING PERTAMA** dari bacaan! Cari jembatan transisi seperti *"Beyond these **terrestrial telescopes**, astronomers also..."* -> berarti paragraf sebelumnya pasti membahas **terrestrial telescopes**!
- *"The paragraph **following** this passage most likely discusses..."* -> Baca **kalimat PALING TERAKHIR** dari bacaan!

**B. Tone, Purpose, & Academic Course:**
- Teks TOEFL ITP diambil dari buku ajar universitas pengantar (*astronomy, geology, American art history, marine biology, anthropology*).
- Karena berasal dari buku teks ilmiah, **Tone (nada penulis)** hampir selalu bersifat **informational, explanatory, objective, atau analytical** (coret opsi emosional ekstrem seperti *outraged, sarcastic, bitter, nostalgic*!).`,
        callout: {
          type: 'exam-tip',
          title: 'Test Tip: Jangan Terpancing Kata Kunci Soal Pertama untuk Preceding Paragraph',
          text: 'Pada soal Preceding Paragraph, topik utama bacaan saat ini justru BUKAN jawabannya! Jika kalimat pembuka berbunyi "Another milestone in glassblowing...", paragraf saat ini membahas tonggak kedua, sedangkan paragraf sebelumnya membahas tonggak PERTAMA.',
        },
      },
      {
        id: 'sec-itp-8-3',
        title: '3. Kosakata Kontekstual & Jebakan Makna Akademik Sekunder Kata Sederhana',
        badge: 'Skills 8 - 11',
        content: `Sekitar **12 hingga 15 dari 50 soal** Reading TOEFL ITP adalah soal kosakata (*"The word X in line N is closest in meaning to..."*). Kuasai dua kategori utamanya:

**A. Kata Sulit: Petunjuk Tanda Baca & Akar Kata Latin/Yunani:**
1. **Petunjuk Struktur Eksplisit**: Perhatikan definisi yang langsung diberikan penulis lewat kata \`or\`, koma appositif, tanda kurung, \`that is / i.e.\`, atau contoh \`such as\`:
   *...nocturnal **foragers**, **or** animals that search for food at night...* -> *foragers* = pencari makan.
2. **Akar Kata Pembantu**: \`chron\` (waktu), \`terra\` (tanah/bumi), \`aqua/hydr\` (air), \`spec/vis\` (melihat), \`rupt\` (pecah/meletus), \`port\` (membawa), \`scrib/script\` (menulis), \`bene/eu\` (baik), \`mal/dys\` (buruk).

**B. Jebakan Khas TOEFL ITP (Skill 11): Kata Sederhana Bermakna Akademik Sekunder!**
Ketika soal menanyakan arti kata sehari-hari yang anak SD pun tahu (*school, chair, steps, crop, stores, sound, fine*), **arti sehari-hari yang paling umum di opsi A hampir 100% adalah JEBAKAN SALAH!** Pembuat soal pasti menguji makna akademik sekundernya di kalimat tersebut:

| Kata Sederhana di Teks | Arti Umum Pengecoh (JANGAN PILIH!) | Makna Akademik Sekunder di Teks TOEFL ITP |
|---|---|---|
| *a **school** of porpoises / painters* | gedung sekolah (*educational institution*) | **group** (kawanan hewan laut atau aliran seniman) |
| *took **steps** to curb inflation* | anak tangga (*stairs / footprints*) | **measures / actions** (langkah kebijakan/tindakan) |
| *new problems **cropped** up* | tanaman panen pertanian (*harvested grain*) | **appeared / arose** (muncul tanpa diduga) |
| *winter **stores** of starch* | toko perbelanjaan (*retail shops*) | **supplies / reserves** (cadangan persediaan) |
| *methodologically **sound*** | bunyi suara (*audible noise*) | **valid / reliable / logical** (kokoh dan masuk akal) |`,
        examples: [
          {
            sentence:
              'Passage: "Although impressionist painters never formed a rigid institution, the French school revolutionized outdoor light rendering." -> "school" here means "artistic movement or group", NOT "classroom building".',
            translation:
              'Dalam konteks sejarah seni, kata "school" bermakna aliran atau kelompok seniman, bukan gedung sekolah.',
            explanation:
              'Selalu substitusi opsi pilihan kembali ke kalimat asli untuk membuktikan keselarasan maknanya.',
            isCorrect: true,
          },
        ],
      },
    ],
    keyTakeaways: [
      'Jawab Main Idea dengan merangkum kalimat pembuka tiap paragraf, dan jaga waktu ketat maksimal 11 menit per bacaan.',
      'Untuk Preceding Paragraph baca kalimat pertama teks; untuk Following Paragraph baca kalimat terakhir teks.',
      'Jika soal kosakata menanyakan kata sangat sederhana (school, steps, stores, sound, fine), singkirkan arti harfiah keseharian dan uji makna sekunder akademiknya!',
    ],
    prevLessonId: 'itp-07',
  },
];

export const toeflItpExercises: Record<string, Exercise[]> = {
  'itp-01': [
    {
      id: 'ex-itp01-1',
      lessonId: 'itp-01',
      type: 'multiple-choice',
      title: 'Perhitungan Rumus Resmi Skor Total TOEFL ITP (310-677)',
      instruction: 'Hitung total skor resmi dan kategori capaian peserta menggunakan rumus konversi standar.',
      question:
        'Seorang pendaftar beasiswa memperoleh scaled score: Listening 54, Structure & Written Expression 59, dan Reading 55. Berapakah skor total TOEFL ITP resminya?',
      options: [
        {
          id: 'a',
          text: '560 (dari penjumlahan 168 dikali 10 lalu dibagi 3, memenuhi level CEFR B2 dan target 550+).',
          explanation: 'Tepat! (54 + 59 + 55) = 168; (168 x 10) / 3 = 1680 / 3 = 560, yang melampaui batas CEFR B2 (543+) serta target 550+.',
        },
        {
          id: 'b',
          text: '168, karena skor akhir TOEFL ITP merupakan jumlah langsung ketiga seksi.',
          explanation: 'Salah: jumlah 168 masih harus dikalikan 10 lalu dibagi 3 agar berada pada skala 310-677.',
        },
        {
          id: 'c',
          text: '504, karena jumlah ketiga seksi hanya perlu dikalikan tiga.',
          explanation: 'Salah: pengali resminya adalah 10/3 (3.333...), bukan 3.',
        },
        {
          id: 'd',
          text: '627, karena nilai SWE di atas 58 otomatis mengangkat total ke level C1.',
          explanation: 'Salah: batas CEFR C1 (627+) membutuhkan rata-rata komponen sekitar 63 di ketiga seksi.',
        },
      ],
      correctAnswerId: 'a',
      points: 10,
    },
    {
      id: 'ex-itp01-2',
      lessonId: 'itp-01',
      type: 'multiple-choice',
      title: 'Manajemen Waktu Ketat Section 2 (40 Soal dalam 25 Menit)',
      instruction: 'Pilih pembagian waktu paling optimal untuk menyelesaikan seluruh 40 butir SWE tepat waktu.',
      question:
        'Mengapa peserta berstrategi tinggi menargetkan No. 1-15 (Structure) selesai dalam 8-9 menit dan menyisakan 15-16 menit untuk No. 16-40 (Written Expression)?',
      options: [
        {
          id: 'a',
          text: 'Karena butir nomor 16-40 bernilai poin tiga kali lipat lebih besar per nomor dibanding nomor 1-15.',
          explanation: 'Salah: setiap butir benar di dalam seksi yang sama dihitung setara ke dalam raw score 0-40.',
        },
        {
          id: 'b',
          text: 'Karena peserta diizinkan kembali mengerjakan sisa soal Listening selama waktu Section 2.',
          explanation: 'Salah keras: membuka kembali seksi sebelumnya saat waktu Section 2 berjalan adalah pelanggaran tata tertib ujian.',
        },
        {
          id: 'c',
          text: 'Karena jumlah soal Written Expression lebih banyak (25 butir vs 15 butir), dan keduanya dapat dipindai sekitar 35 detik per soal lewat pola sintaksis tanpa menerjemahkan kalimat kata demi kata.',
          explanation: 'Tepat! Menjaga kecepatan ~35 detik per soal memastikan seluruh 40 butir teraudit utuh dengan sisa 1 menit untuk memastikan nol jawaban kosong.',
        },
        {
          id: 'd',
          text: 'Karena jawaban salah pada Written Expression mengurangi skor sebesar minus satu poin.',
          explanation: 'Salah: TOEFL ITP tidak memiliki pengurangan nilai (nol penalti) di seluruh ketiga seksinya.',
        },
      ],
      correctAnswerId: 'c',
      points: 10,
    },
    {
      id: 'ex-itp01-3',
      lessonId: 'itp-01',
      type: 'multiple-choice',
      title: 'Ambang Resmi CEFR & Kebutuhan Beasiswa Domestik',
      instruction: 'Pilih pernyataan pemetaan skor yang 100% selaras dengan standar resmi.',
      question: 'Berapakah batas minimal resmi untuk mencapai level CEFR B2 dan CEFR C1 pada TOEFL ITP Level 1?',
      options: [
        {
          id: 'a',
          text: 'CEFR B2 mulai dari 450 dan CEFR C1 mulai dari 500.',
          explanation: 'Salah: 450 berada di ambang A2+/pra-B1, sedangkan 500 masih berada di rentang CEFR B1 (460-542).',
        },
        {
          id: 'b',
          text: 'CEFR B2 mulai dari 500 dan CEFR C1 mulai dari 550.',
          explanation: 'Salah: 500 adalah syarat populer LPDP S2 Dalam Negeri, namun cutoff resmi CEFR B2 adalah 543.',
        },
        {
          id: 'c',
          text: 'CEFR B2 mulai dari 460 dan CEFR C1 mulai dari 677.',
          explanation: 'Salah: 460 adalah batas bawah CEFR B1, sedangkan 677 adalah skor maksimum absolut tes.',
        },
        {
          id: 'd',
          text: 'CEFR B2 mulai dari skor 543 dan CEFR C1 mulai dari skor 627.',
          explanation: 'Tepat! Standar pemetaan resmi TOEFL ITP menetapkan A2 = 337+, B1 = 460+, B2 = 543+, dan C1 = 627+.',
        },
      ],
      correctAnswerId: 'd',
      points: 10,
    },
    {
      id: 'ex-itp01-4',
      lessonId: 'itp-01',
      type: 'matching',
      title: 'Rincian Struktur & Pacing 3 Seksi TOEFL ITP',
      instruction: 'Pasangkan komponen ujian TOEFL ITP Level 1 dengan parameter resminya.',
      pairs: [
        { id: 'itp1m1', left: 'Section 1: Listening Comprehension', right: '50 soal (~35 menit) · Rentang scaled score 31 - 68' },
        { id: 'itp1m2', left: 'Section 2: Structure & Written Expression', right: '40 soal (25 menit) · 15 Structure + 25 Error Identification [A]-[D]' },
        { id: 'itp1m3', left: 'Section 3: Reading Comprehension', right: '50 soal (55 menit) · 5 bacaan (~11 menit per bacaan, skala 31 - 67)' },
        { id: 'itp1m4', left: 'Protokol 30 Detik Terakhir', right: 'Isi semua nomor tersisa dengan satu huruf konsisten karena nol penalti' },
      ],
      explanation: 'Penguasaan struktur dan disiplin waktu adalah fondasi utama penembus skor 550+.',
      points: 15,
    },
  ],
  'itp-02': [
    {
      id: 'ex-itp02-1',
      lessonId: 'itp-02',
      type: 'multiple-choice',
      title: 'Part A: Pembalikan Pelaku pada Kalimat Pasif & Sound-Alike Trap',
      instruction: 'Baca transkrip dialog pendek berikut lalu pilih simpulan yang tepat atas maksud pembicara kedua.',
      contextSnippet:
        'Woman: "Did your research assistant type up the interview transcripts?" Man: "Actually, the audio files were transcribed by a professional agency." - Narrator: "What does the man mean?"',
      question: 'Manakah opsi yang memparafrase kalimat pembicara kedua secara akurat?',
      options: [
        {
          id: 'a',
          text: 'His assistant recently joined a professional travel agency.',
          explanation: 'Salah: jebakan kata ulang "professional agency" yang membelokkan konteks ke agen perjalanan.',
        },
        {
          id: 'b',
          text: 'An outside company converted the recorded interviews into written text.',
          explanation: 'Tepat! Mengubah pasif "were transcribed by a professional agency" menjadi kalimat aktif bersinonim ("converted... into written text") tanpa menukar pelakunya.',
        },
        {
          id: 'c',
          text: 'The professional agency interviewed his research assistant.',
          explanation: 'Salah: membalik objek dan jenis tindakan.',
        },
        {
          id: 'd',
          text: 'He inscribed his name on the audio files himself.',
          explanation: 'Salah: jebakan kemiripan bunyi ("transcribed" vs "inscribed").',
        },
      ],
      correctAnswerId: 'b',
      points: 10,
    },
    {
      id: 'ex-itp02-2',
      lessonId: 'itp-02',
      type: 'multiple-choice',
      title: 'Part A: Jebakan Negative with Comparatives (Level 4)',
      instruction: 'Tentukan makna sebenarnya dari kombinasi negasi dan bentuk komparatif pada baris kedua.',
      contextSnippet:
        'Man: "How did Dr. Wibowo react when she saw your revised hydrology model?" Woman: "She couldn\'t have been more impressed with the calibration accuracy!" - Narrator: "What does the woman say about Dr. Wibowo?"',
      question: 'Apa arti dari ucapan pembicara wanita tersebut?',
      options: [
        {
          id: 'a',
          text: 'Dr. Wibowo was unimpressed because the model lacked calibration.',
          explanation: 'Salah fatal: terjebak kata negatif "couldn\'t" sehingga membalik pujian tertinggi menjadi kritik.',
        },
        {
          id: 'b',
          text: 'Dr. Wibowo could not understand how the pressure press worked.',
          explanation: 'Salah: jebakan bunyi mirip ("impressed" vs "press").',
        },
        {
          id: 'c',
          text: 'Dr. Wibowo asked her to make the model even more accurate next time.',
          explanation: 'Salah: tidak ada permintaan revisi ulang di dalam ujaran.',
        },
        {
          id: 'd',
          text: 'Dr. Wibowo thought the accuracy of the model was outstanding.',
          explanation: 'Tepat! Konstruksi "couldn\'t have been more impressed" bermakna superlatif positif: sangat amat terkesan ("outstanding").',
        },
      ],
      correctAnswerId: 'd',
      points: 15,
    },
    {
      id: 'ex-itp02-3',
      lessonId: 'itp-02',
      type: 'multiple-choice',
      title: 'Part A: Almost-Negative Expressions (Barely / Scarcely)',
      instruction: 'Analisis makna kata "hardly" pada kalimat pembicara kedua.',
      contextSnippet:
        'Woman: "Were you able to get tickets for Saturday\'s symphony concert?" Man: "There were hardly any seats left by the time the box office opened at nine." - Narrator: "What does the man imply?"',
      question: 'Simpulan manakah yang paling tepat?',
      options: [
        {
          id: 'a',
          text: 'Almost all of the concert tickets had already been sold.',
          explanation: 'Tepat! "hardly any seats left" berarti kursi yang tersisa nyaris nol karena hampir semua tiket sudah terjual.',
        },
        {
          id: 'b',
          text: 'The wooden seats in the concert hall are very hard and uncomfortable.',
          explanation: 'Salah: jebakan kata mirip ("hardly" yang berarti hampir tidak vs "hard" yang berarti keras!).',
        },
        {
          id: 'c',
          text: 'Plenty of tickets remained available after nine o\'clock.',
          explanation: 'Salah: kebalikan langsung dari makna almost-negative "hardly any".',
        },
        {
          id: 'd',
          text: 'He worked hard at the box office all morning.',
          explanation: 'Salah: lagi-lagi pengecoh "worked hard" untuk menjebak pendengar yang menyamakan "hardly" dengan "hard".',
        },
      ],
      correctAnswerId: 'a',
      points: 10,
    },
    {
      id: 'ex-itp02-4',
      lessonId: 'itp-02',
      type: 'matching',
      title: 'Konversi Cepat 4 Pola Jebakan Part A',
      instruction: 'Pasangkan pola ujaran baris kedua dengan padanan makna yang benar.',
      pairs: [
        { id: 'itp2m1', left: '"Seldom does the shuttle run behind schedule."', right: 'Bus kampus hampir selalu datang tepat waktu (jarang sekali terlambat)' },
        { id: 'itp2m2', left: '"His explanation wasn\'t entirely illogical."', right: 'Penjelasannya cukup masuk akal (double negative -> positif moderat)' },
        { id: 'itp2m3', left: '"No one in the seminar is better prepared than Nadia."', right: 'Nadia adalah peserta yang paling siap di seluruh seminar' },
        { id: 'itp2m4', left: '"Maya had Leo proofread the lab manual."', right: 'Leo yang memeriksa ejaan manual lab (atas permintaan Maya)' },
      ],
      explanation: 'Keempat pola ini wajib terdekode otomatis dalam 3 detik sebelum narator selesai membaca pertanyaan.',
      points: 15,
    },
  ],
  'itp-03': [
    {
      id: 'ex-itp03-1',
      lessonId: 'itp-03',
      type: 'multiple-choice',
      title: 'Part A: Emphatic Surprise Stress (Asumsi Awal Sebaliknya)',
      instruction: 'Perhatikan penekanan keras pada kata bantu "IS" di baris kedua dan tentukan asumsi awal pembicara.',
      contextSnippet:
        'Woman: "Professor Halim just emailed us the reading list for Advanced Econometrics." Man: "Then he IS teaching the course this semester!" - Narrator: "What had the man assumed?"',
      question: 'Apa yang sebelumnya diasumsikan oleh pembicara pria?',
      options: [
        {
          id: 'a',
          text: 'That Professor Halim always sends reading lists weeks early.',
          explanation: 'Salah: tekanan kejutan bukan membahas kebiasaan mengirim daftar bacaan.',
        },
        {
          id: 'b',
          text: 'That Advanced Econometrics had no required textbooks.',
          explanation: 'Salah: kejutannya terletak pada "he IS teaching", bukan pada ada tidaknya buku.',
        },
        {
          id: 'c',
          text: 'That Professor Halim would not be teaching the econometrics course this term.',
          explanation: 'Tepat! Kalimat "Then he IS teaching..." dengan tekanan pada IS menandakan ia tadinya mengira sang profesor TIDAK mengajar kelas tersebut semester ini.',
        },
        {
          id: 'd',
          text: 'That the woman had already dropped the econometrics seminar.',
          explanation: 'Salah: tidak ada indikasi pembicara wanita membatalkan mata kuliah.',
        },
      ],
      correctAnswerId: 'c',
      points: 15,
    },
    {
      id: 'ex-itp03-2',
      lessonId: 'itp-03',
      type: 'multiple-choice',
      title: 'Part A: Wish Kontrafaktual & Idiom Persetujuan',
      instruction: 'Tentukan kenyataan faktual di balik kalimat pengandaian/wish berikut.',
      contextSnippet:
        'Man: "This microfilm scanner is painfully slow." Woman: "You can say that again! I wish the library had upgraded these machines over the summer." - Narrator: "What does the woman mean?"',
      question: 'Manakah pernyataan yang mencerminkan maksud pembicara wanita?',
      options: [
        {
          id: 'a',
          text: 'She wants the man to repeat his sentence because she could not hear him.',
          explanation: 'Salah klasik: idiom "You can say that again!" berarti "Saya sangat setuju!", bukan meminta pengulangan kalimat.',
        },
        {
          id: 'b',
          text: 'She agrees the scanner is slow and regrets that the library did not replace the old machines during the summer.',
          explanation: 'Tepat! Menggabungkan arti idiom persetujuan penuh ("You can say that again!") dan fakta kebalikan dari "wish... had upgraded" (= tidak diperbarui).',
        },
        {
          id: 'c',
          text: 'The library installed fast new scanners during the summer break.',
          explanation: 'Salah: klausa wish lampau "had upgraded" membuktikan pembaruan mesin TIDAK terjadi.',
        },
        {
          id: 'd',
          text: 'She prefers using slow microfilm scanners rather than digital databases.',
          explanation: 'Salah: ia justru mengeluhkan lambatnya mesin pemindai tersebut.',
        },
      ],
      correctAnswerId: 'b',
      points: 10,
    },
    {
      id: 'ex-itp03-3',
      lessonId: 'itp-03',
      type: 'multiple-choice',
      title: 'Part B & C: Teknik Antisipasi Pertanyaan dari Opsi Vertikal',
      instruction: 'Terapkan strategi Before Listening dengan memindai keempat opsi yang tercetak di buku soal.',
      contextSnippet:
        'Opsi tercetak untuk Soal No. 39:\n(A) Two centuries of lighthouse architecture\n(B) Why coastal foghorns are being retired\n(C) How Fresnel lenses revolutionized maritime safety\n(D) Training requirements for modern harbor pilots',
      question:
        'Berdasarkan keempat opsi di atas, pertanyaan apa yang hampir pasti diajukan untuk No. 39 dan di bagian mana jawabannya muncul di rekaman?',
      options: [
        {
          id: 'a',
          text: 'Menanyakan tahun kelahiran penemu lensa, dan baru disebutkan pada kalimat paling terakhir kuliah.',
          explanation: 'Salah: tidak ada angka tahun di opsi, dan soal pertama suatu set tidak berada di kalimat penutup.',
        },
        {
          id: 'b',
          text: 'Menanyakan arti idiom kiasan, dan harus ditebak tanpa mendengarkan awal kuliah.',
          explanation: 'Salah: keempat opsi adalah frasa topik kuliah ilmiah, bukan idiom.',
        },
        {
          id: 'c',
          text: 'Menanyakan informasi yang TIDAK dibahas pembicara di sepanjang rekaman.',
          explanation: 'Salah: soal nomor pertama setiap kuliah Part C menanyakan topik utama (Main Topic), bukan EXCEPT.',
        },
        {
          id: 'd',
          text: 'Menanyakan topik utama kuliah ("What is the main topic of the talk?"), yang jawabannya langsung terdengar pada 1-2 kalimat pembuka pembicara.',
          explanation: 'Tepat! Pola frasa benda/klausa umum di nomor pembuka set Part C selalu menanyakan topik utama yang diumumkan di baris pertama-kedua.',
        },
      ],
      correctAnswerId: 'd',
      points: 10,
    },
    {
      id: 'ex-itp03-4',
      lessonId: 'itp-03',
      type: 'fill-blank',
      title: 'Phrasal Verb Akademik Frekuensi Tinggi di Part A',
      instruction: 'Lengkapi terjemahan makna phrasal verb dalam kalimat: "Because of the storm warning, the astronomy club had to call off tonight\'s stargazing session."',
      sentence: 'Frasa kerja "call off" dalam konteks pengumuman kampus memiliki arti yang sama dengan [___] (membatalkan sepenuhnya, bukan menelpon).',
      targets: [{ index: 0, correctAnswers: ['cancel', 'batalkan', 'membatalkan'], hint: 'Satu kata kerja bahasa Inggris yang berarti membatalkan' }],
      wordBank: ['cancel', 'postpone', 'telephone', 'attend'],
      explanation: 'Bedakan pasangan phrasal verb favorit TOEFL: "call off" = cancel (membatalkan), sedangkan "put off" = postpone / delay (menunda).',
      points: 10,
    },
  ],
  'itp-04': [
    {
      id: 'ex-itp04-1',
      lessonId: 'itp-04',
      type: 'multiple-choice',
      title: 'Structure Part A: Jebakan Appositif 1 Koma di Awal Kalimat',
      instruction: 'Pilih kepingan yang melengkapi kalimat Structure (No. 1-15) secara utuh tanpa menciptakan double verb atau comma splice.',
      contextSnippet:
        '[___], the Komodo dragon relies on serrated teeth and venom glands to subdue large prey.',
      question: 'Pilihan manakah yang melengkapi bagian rumpang di depan koma secara gramatikal?',
      options: [
        {
          id: 'a',
          text: 'The world\'s heaviest living lizard',
          explanation: 'Tepat! Sesudah koma sudah terdapat klausa mandiri utuh ("the Komodo dragon [S] relies [V]..."), sehingga bagian sebelum 1 koma hanya boleh diisi frasa benda appositif tanpa kata kerja finite.',
        },
        {
          id: 'b',
          text: 'It is the world\'s heaviest living lizard',
          explanation: 'Salah (Comma Splice!): menyambung klausa "It is..." dan "the Komodo dragon relies..." hanya dengan koma tanpa konektor.',
        },
        {
          id: 'c',
          text: 'The world\'s heaviest living lizard is',
          explanation: 'Salah: menyisakan kata kerja "is" menggantung tanpa pelengkap dan tanpa konektor.',
        },
        {
          id: 'd',
          text: 'Because the world\'s heaviest living lizard',
          explanation: 'Salah: konektor klausa "Because" wajib diikuti Subject + Finite Verb, bukan frasa benda saja.',
        },
      ],
      correctAnswerId: 'a',
      points: 15,
    },
    {
      id: 'ex-itp04-2',
      lessonId: 'itp-04',
      type: 'multiple-choice',
      title: 'Structure Part A: Membedakan Past Participle Sifat vs Finite Verb',
      instruction: 'Analisis status kata "carved" pada kalimat berikut sebelum memilih jawaban.',
      contextSnippet:
        'The basalt stelae [___] along the river terrace in 1974 record a series of ninth-century agricultural decrees.',
      question: 'Bentuk kata manakah yang tepat mengisi celah tersebut?',
      options: [
        {
          id: 'a',
          text: 'were unearthed',
          explanation: 'Salah fatal: kalimat SUDAH memiliki finite verb utama yaitu "record"! Menaruh "were unearthed" tanpa konektor menciptakan bentrokan dua kata kerja utama.',
        },
        {
          id: 'b',
          text: 'they unearthed',
          explanation: 'Salah: menciptakan klausa baru tanpa konektor relatif ("which/that").',
        },
        {
          id: 'c',
          text: 'unearthing',
          explanation: 'Salah secara makna aktif/pasif: prasasti batu (stelae) tidak menggali dirinya sendiri, melainkan digali (pasif).',
        },
        {
          id: 'd',
          text: 'unearthed',
          explanation: 'Tepat! Past participle murni "unearthed" berfungsi sebagai adjective pasif ("yang digali/ditemukan pada 1974"), membiarkan "record" tetap menjadi satu-satunya finite verb kalimat!',
        },
      ],
      correctAnswerId: 'd',
      points: 15,
    },
    {
      id: 'ex-itp04-3',
      lessonId: 'itp-04',
      type: 'multiple-choice',
      title: 'Structure Part A: Konektor Klausa vs Preposisi',
      instruction: 'Hitung jumlah finite verb pada kalimat di bawah ini untuk memilih pengikat yang sah.',
      contextSnippet:
        '[___] glass fibers transmit data as pulses of light rather than electricity, fiber-optic cables are immune to electromagnetic interference.',
      question: 'Manakah pilihan pembuka yang benar?',
      options: [
        {
          id: 'a',
          text: 'Due to',
          explanation: 'Salah: "Due to" adalah preposisi untuk frasa benda, tidak boleh diikuti klausa utuh "glass fibers transmit...".',
        },
        {
          id: 'b',
          text: 'Because',
          explanation: 'Tepat! Terdapat 2 klausa penuh ("glass fibers transmit..." dan "fiber-optic cables are..."), sehingga wajib diikat 1 konektor klausa adverbia sebab yaitu "Because".',
        },
        {
          id: 'c',
          text: 'Despite of',
          explanation: 'Salah ganda: bentuk "despite of" tidak pernah ada dalam bahasa Inggris baku, dan "despite" adalah preposisi + bermakna kontras.',
        },
        {
          id: 'd',
          text: 'Therefore',
          explanation: 'Salah: "Therefore" adalah adverbia transisi, bukan subordinating conjunction pembuka anak kalimat ber-koma ke klausa induk.',
        },
      ],
      correctAnswerId: 'b',
      points: 10,
    },
    {
      id: 'ex-itp04-4',
      lessonId: 'itp-04',
      type: 'matching',
      title: 'Audit Cepat Rumus Struktur Skills 1 - 8',
      instruction: 'Pasangkan pola struktur kalimat dengan diagnosis gramatikal yang tepat.',
      pairs: [
        { id: 'itp4m1', left: 'Throughout the archipelago [grow] hundreds of orchid species', right: 'Valid: "Throughout the archipelago" frasa lokasi, Subjek jamaknya di belakang ("hundreds")' },
        { id: 'itp4m2', left: 'The bronze vessels [cast] in Shang workshops [survive] today', right: 'Valid: "cast" adalah sifat pasif V3, sedangkan "survive" adalah finite verb utama' },
        { id: 'itp4m3', left: 'Fungi differ from plants [in that] they lack chlorophyll', right: 'Valid: "in that" adalah konektor klausa bermakna "karena dalam hal bahwa"' },
        { id: 'itp4m4', left: 'Solar cells are quiet, [however] wind turbines hum', right: 'SALAH (Comma Splice): "however" tidak boleh menyambung 2 klausa hanya dengan koma' },
      ],
      explanation: 'Kepekaan memisahkan modifier dari kerangka S + V mencegah 90% kesalahan di nomor 1-10.',
      points: 15,
    },
  ],
  'itp-05': [
    {
      id: 'ex-itp05-1',
      lessonId: 'itp-05',
      type: 'multiple-choice',
      title: 'Structure Part A: Pemicu Inversi Wajib Setelah "Not until"',
      instruction: 'Perhatikan di klausa mana pembalikan Aux + Subject wajib terjadi setelah ungkapan "Not until".',
      contextSnippet:
        'Not until the late nineteenth century [___] that mosquitoes transmitted yellow fever.',
      question: 'Susunan manakah yang memenuhi kaidah inversi bahasa Inggris baku?',
      options: [
        {
          id: 'a',
          text: 'physicians demonstrated',
          explanation: 'Salah: ungkapan negatif waktu "Not until..." di awal kalimat mewajibkan inversi pada klausa utama.',
        },
        {
          id: 'b',
          text: 'that physicians demonstrated',
          explanation: 'Salah: menaruh "that" menghilangkan kata kerja utama kalimat secara keseluruhan.',
        },
        {
          id: 'c',
          text: 'did physicians demonstrate',
          explanation: 'Tepat! Frasa pembuka "Not until the late nineteenth century" memicu inversi wajib Aux + Subject + V1 ("did physicians demonstrate") di klausa utama!',
        },
        {
          id: 'd',
          text: 'demonstrated physicians',
          explanation: 'Salah: kata kerja aksi penuh ("demonstrated") tidak boleh langsung dibalik ke depan subjek tanpa operator bantu did.',
        },
      ],
      correctAnswerId: 'c',
      points: 15,
    },
    {
      id: 'ex-itp05-2',
      lessonId: 'itp-05',
      type: 'multiple-choice',
      title: 'Structure Part A: Noun Clause Connector/Subject ("What" vs "That")',
      instruction: 'Analisis kelengkapan subjek di dalam anak kalimat pembuka sebelum memilih jawaban.',
      contextSnippet:
        '[___] enables desert succulents to survive prolonged drought is their capacity to store water in fleshy stems.',
      question: 'Pilihan manakah yang melengkapi kalimat secara sempurna?',
      options: [
        {
          id: 'a',
          text: 'What',
          explanation: 'Tepat! "What" memegang peran ganda sekaligus: menjadi subjek bagi kata kerja "enables", sekaligus membuat seluruh klausa "What enables... drought" menjadi Subjek tunggal bagi kata kerja utama "is"!',
        },
        {
          id: 'b',
          text: 'That',
          explanation: 'Salah: konektor "That" tidak bisa menjadi subjek bagi kata kerja "enables" yang langsung mengikutinya.',
        },
        {
          id: 'c',
          text: 'Because it',
          explanation: 'Salah: klausa "Because it enables..." merupakan keterangan sebab, sehingga kata kerja utama "is" kehilangan Subjek!',
        },
        {
          id: 'd',
          text: 'Which',
          explanation: 'Salah: "Which" sebagai relative pronoun membutuhkan kata benda di depannya, dan di sini tidak ada kata benda pendahulu.',
        },
      ],
      correctAnswerId: 'a',
      points: 15,
    },
    {
      id: 'ex-itp05-3',
      lessonId: 'itp-05',
      type: 'multiple-choice',
      title: 'Structure Part A: Kesamaan Subjek pada Reduced Adverb Clause',
      instruction: 'Pastikan subjek klausa utama sesudah koma cocok dengan frasa partisipel pembuka!',
      contextSnippet:
        'Although originally designed to insulate spacecraft wiring, [___].',
      question: 'Kelanjutan klausa utama manakah yang bebas dari kesalahan dangling modifier?',
      options: [
        {
          id: 'a',
          text: 'engineers soon adapted the heat-resistant polymer for firefighter suits',
          explanation: 'Salah (Dangling Modifier!): menaruh "engineers" setelah koma membuat kalimat bermakna "para insinyur dirancang untuk mengisolasi kabel pesawat ruang angkasa"!',
        },
        {
          id: 'b',
          text: 'the heat-resistant polymer was soon adapted for firefighter suits',
          explanation: 'Tepat! Yang "dirancang untuk mengisolasi kabel pesawat ruang angkasa" adalah "the heat-resistant polymer", sehingga wajib berdiri tepat sebagai Subjek setelah koma.',
        },
        {
          id: 'c',
          text: 'firefighter suits soon made use of the engineers\' polymer',
          explanation: 'Salah: bukan baju pemadam kebakaran yang awalnya dirancang untuk mengisolasi kabel pesawat ruang angkasa, melainkan polimernya.',
        },
        {
          id: 'd',
          text: 'adapting the polymer for firefighter suits became widespread',
          explanation: 'Salah: gerund "adapting" tidak cocok sebagai benda yang dirancang mengisolasi kabel.',
        },
      ],
      correctAnswerId: 'b',
      points: 10,
    },
    {
      id: 'ex-itp05-4',
      lessonId: 'itp-05',
      type: 'fill-blank',
      title: 'Omitted-If Conditional Inversion (Had / Were / Should)',
      instruction: 'Ubah klausa "If the permafrost were to thaw rapidly..." menjadi bentuk inversi formal tanpa kata "If".',
      sentence: '[___] the permafrost to thaw rapidly, trapped methane reserves would escape into the atmosphere.',
      targets: [{ index: 0, correctAnswers: ['Were', 'were'], hint: 'Kata kerja bantu pengandaian yang maju menggantikan "If"' }],
      wordBank: ['Were', 'Had', 'Did', 'Was'],
      explanation: 'Pada pengandaian "... were to + V1", penghapusan "If" memindahkan "Were" tepat ke awal kalimat: "Were the permafrost to thaw...".',
      points: 10,
    },
  ],
  'itp-06': [
    {
      id: 'ex-itp06-1',
      lessonId: 'itp-06',
      type: 'multiple-choice',
      title: 'Written Expression [A]-[D]: Audit SVA pada Frasa Penyela Panjang',
      instruction: 'Pilih satu bagian bergaris bawah [A], [B], [C], atau [D] yang mengandung kesalahan tata bahasa dan harus diperbaiki.',
      contextSnippet:
        'The seasonal [A] migration of monarch butterflies across thousands of [B] kilometers [C] remain one of the most [D] studied phenomena in entomology.',
      question: 'Bagian bergaris bawah manakah yang TIDAK baku pada kalimat di atas?',
      options: [
        {
          id: 'a',
          text: '[A] migration',
          explanation: 'Sudah benar: Head Noun tunggal sesudah determiner dan kata sifat "The seasonal".',
        },
        {
          id: 'b',
          text: '[B] kilometers',
          explanation: 'Sudah benar: kata benda jamak sesudah ungkapan "thousands of".',
        },
        {
          id: 'c',
          text: '[C] remain',
          explanation: 'Tepat! Bagian [C] SALAH: Head Noun subjek sejatinya adalah tunggal ("migration"), bukan objek preposisi jamak ("butterflies" / "kilometers"), sehingga kata kerjanya wajib berbentuk tunggal "remains"!',
        },
        {
          id: 'd',
          text: '[D] studied',
          explanation: 'Sudah benar: past participle sifat pada frasa superlatif "most studied phenomena".',
        },
      ],
      correctAnswerId: 'c',
      points: 15,
    },
    {
      id: 'ex-itp06-2',
      lessonId: 'itp-06',
      type: 'multiple-choice',
      title: 'Written Expression [A]-[D]: Audit Bentuk Partisipel Pembuka vs Finite Verb',
      instruction: 'Identifikasi satu bagian bergaris bawah [A], [B], [C], atau [D] yang melanggar aturan bentuk kata kerja.',
      contextSnippet:
        '[A] Have been [B] warmed by geothermal vents, subglacial lakes in Antarctica [C] support microbial ecosystems completely [D] isolated from sunlight.',
      question: 'Bagian bergaris bawah manakah yang SALAH pada kalimat di atas?',
      options: [
        {
          id: 'a',
          text: '[A] Have been',
          explanation: 'Tepat! Bagian [A] SALAH: klausa pembuka ber-koma sebelum klausa utama ("subglacial lakes... support...") adalah frasa partisipel tereduksi, sehingga tidak boleh memakai kata kerja finite "Have been"; wajib diubah menjadi "Having been" (atau cukup "Warmed")!',
        },
        {
          id: 'b',
          text: '[B] warmed',
          explanation: 'Sudah benar: past participle pasif sebelum frasa pelaku "by geothermal vents".',
        },
        {
          id: 'c',
          text: '[C] support',
          explanation: 'Sudah benar: finite verb utama berbentuk jamak yang selaras dengan subjek jamak "subglacial lakes".',
        },
        {
          id: 'd',
          text: '[D] isolated',
          explanation: 'Sudah benar: reduced passive participle yang memodifikasi "microbial ecosystems".',
        },
      ],
      correctAnswerId: 'a',
      points: 15,
    },
    {
      id: 'ex-itp06-3',
      lessonId: 'itp-06',
      type: 'multiple-choice',
      title: 'Written Expression [A]-[D]: Audit Keseimbangan Struktur Paralel di Ujung Kalimat',
      instruction: 'Temukan satu bagian bergaris bawah [A], [B], [C], atau [D] yang merusak keseimbangan struktur paralel.',
      contextSnippet:
        'Acoustic telemetry allows marine biologists [A] to track shark movements, [B] measure [C] diving depths, and [D] the estimation of metabolic rates.',
      question: 'Bagian bergaris bawah manakah yang SALAH dan harus diubah agar paralel?',
      options: [
        {
          id: 'a',
          text: '[A] to track',
          explanation: 'Sudah benar: to-infinitive pertama sesudah pola "allows + Object + to V1".',
        },
        {
          id: 'b',
          text: '[B] measure',
          explanation: 'Sudah benar: bare infinitive kedua yang berbagi partikel "to" dari "to track".',
        },
        {
          id: 'c',
          text: '[C] diving depths',
          explanation: 'Sudah benar: frasa kata benda objek langsung dari kata kerja "measure".',
        },
        {
          id: 'd',
          text: '[D] the estimation of',
          explanation: 'Tepat! Bagian [D] SALAH: deret paralel "to track..., measure..., and [___]" menuntut kata kerja dasar ketiga yaitu "estimate" ("and estimate metabolic rates"), bukan frasa benda "the estimation of"!',
        },
      ],
      correctAnswerId: 'd',
      points: 15,
    },
    {
      id: 'ex-itp06-4',
      lessonId: 'itp-06',
      type: 'matching',
      title: 'Jangkar Waktu & Pasangan Paralel Skills 20 - 38',
      instruction: 'Pasangkan pemicu struktur di kiri dengan bentuk wajibnya di kanan.',
      pairs: [
        { id: 'itp6m1', left: 'The number of glacial lakes...', right: '+ Verba TUNGGAL (is / has risen), berbeda dari "A number of..."' },
        { id: 'itp6m2', left: 'not only [gerund V-ing]...', right: '+ but also [gerund V-ing] (kelas kata wajib kembar identik)' },
        { id: 'itp6m3', left: 'By 1930, engineers...', right: '+ Past Perfect (had + V3) untuk aksi tuntas sebelum batas lampau' },
        { id: 'itp6m4', left: 'The boiling point of mercury is higher than...', right: '+ that of water ("that of" wajib mewakili "the boiling point")' },
      ],
      explanation: 'Keempat aturan ini adalah pola tetap yang muncul di hampir setiap lembar ujian Section 2.',
      points: 15,
    },
  ],
  'itp-07': [
    {
      id: 'ex-itp07-1',
      lessonId: 'itp-07',
      type: 'multiple-choice',
      title: 'Written Expression [A]-[D]: Audit Sifat Predikat "Alike / Alive" di Depan Kata Benda',
      instruction: 'Pilih satu bagian bergaris bawah [A], [B], [C], atau [D] yang melanggar aturan posisi kata sifat predikat.',
      contextSnippet:
        'Microbiologists [A] studying hydrothermal vents must transport [B] alive bacteria in pressurized chambers [C] to keep their cell walls [D] intact.',
      question: 'Bagian bergaris bawah manakah yang SALAH secara tata bahasa?',
      options: [
        {
          id: 'a',
          text: '[A] studying',
          explanation: 'Sudah benar: reduced active participle yang menjelaskan "Microbiologists".',
        },
        {
          id: 'b',
          text: '[B] alive',
          explanation: 'Tepat! Kata sifat berawalan a- ("alive, alike, alone, afraid, asleep") HANYA boleh dipakai sebagai predikat sesudah kata kerja; di depan kata benda "bacteria" wajib diganti menjadi "live" atau "living"!',
        },
        {
          id: 'c',
          text: '[C] to keep',
          explanation: 'Sudah benar: to-infinitive penunjuk tujuan ("untuk menjaga").',
        },
        {
          id: 'd',
          text: '[D] intact',
          explanation: 'Sudah benar: object complement adjective sesudah "keep their cell walls".',
        },
      ],
      correctAnswerId: 'b',
      points: 15,
    },
    {
      id: 'ex-itp07-2',
      lessonId: 'itp-07',
      type: 'multiple-choice',
      title: 'Written Expression [A]-[D]: Audit Determiner Other vs Others',
      instruction: 'Pilih satu bagian bergaris bawah [A], [B], [C], atau [D] yang mengandung kesalahan pemakaian determiner.',
      contextSnippet:
        'Unlike [A] many terrestrial mammals, sea otters [B] rely on dense fur rather than blubber to insulate themselves better than [C] others marine carnivores in [D] frigid waters.',
      question: 'Bagian bergaris bawah manakah yang SALAH pada kalimat di atas?',
      options: [
        {
          id: 'a',
          text: '[A] many',
          explanation: 'Sudah benar: "many" memodifikasi kata benda jamak terhitung ("terrestrial mammals").',
        },
        {
          id: 'b',
          text: '[B] rely on',
          explanation: 'Sudah benar: verba jamak + preposisi tetap "rely on" yang selaras dengan subjek jamak "sea otters".',
        },
        {
          id: 'c',
          text: '[C] others',
          explanation: 'Tepat! Bagian [C] SALAH: kata "others" adalah kata ganti berdiri sendiri dan TIDAK BOLEH diikuti kata benda ("marine carnivores"); di depan kata benda jamak wajib memakai determiner tanpa -s yaitu "other" ("other marine carnivores")!',
        },
        {
          id: 'd',
          text: '[D] frigid',
          explanation: 'Sudah benar: kata sifat yang menjelaskan kata benda "waters".',
        },
      ],
      correctAnswerId: 'c',
      points: 15,
    },
    {
      id: 'ex-itp07-3',
      lessonId: 'itp-07',
      type: 'multiple-choice',
      title: 'Matriks Diksi Make vs Do & Person vs Thing Noun',
      instruction: 'Pilih kalimat yang 100% bebas dari kesalahan kolokasi make/do, kata benda pelaku, dan kata ganti.',
      question: 'Manakah dari keempat kalimat berikut yang sepenuhnya baku menurut standar TOEFL ITP?',
      options: [
        {
          id: 'a',
          text: 'Several climatologists have done extensive research on how volcanic aerosols make temporary shifts in global rainfall.',
          explanation: 'Tepat! Memakai kata benda pelaku orang ("climatologists"), kolokasi "done extensive research" (do + research), dan "make... shifts" secara akurat.',
        },
        {
          id: 'b',
          text: 'Several climatology have made extensive researches on volcanic aerosols.',
          explanation: 'Salah tiga lapis: "climatology" adalah nama ilmu (bukan orangnya), "make research" salah kolokasi, dan "researches" tak bisa dijamakkan.',
        },
        {
          id: 'c',
          text: 'Alike meteorologists, climatologists do predictions using satellite data.',
          explanation: 'Salah dua lapis: di depan kata benda wajib preposisi "Like" (bukan "Alike"), dan kolokasinya "make predictions" (bukan "do predictions").',
        },
        {
          id: 'd',
          text: 'When a volcano erupts, their ash cloud can reduce fewer sunlight for months.',
          explanation: 'Salah dua lapis: anteseden tunggal "a volcano" wajib memakai "its" (bukan "their"), dan "sunlight" tak terhitung wajib memakai "less" (bukan "fewer").',
        },
      ],
      correctAnswerId: 'a',
      points: 10,
    },
    {
      id: 'ex-itp07-4',
      lessonId: 'itp-07',
      type: 'fill-blank',
      title: 'Urutan Modifier Adverb + Adjective + Noun',
      instruction: 'Ubah kata di dalam kurung agar tepat memodifikasi kata sifat "accurate" sebelum kata benda "chronometers".',
      sentence:
        'Eighteenth-century marine navigators depended on [___] accurate chronometers to calculate longitude at sea.',
      targets: [{ index: 0, correctAnswers: ['remarkably', 'highly', 'exceptionally'], hint: 'Bentuk adverbia berakhiran -ly untuk menjelaskan kata sifat "accurate"' }],
      wordBank: ['remarkably', 'remarkable', 'remark', 'remarkableness'],
      explanation: 'Untuk memodifikasi kata sifat "accurate", bahasa Inggris mewajibkan Adverbia (-ly): "remarkably accurate chronometers" (Adv + Adj + Noun).',
      points: 10,
    },
  ],
  'itp-08': [
    {
      id: 'ex-itp08-1',
      lessonId: 'itp-08',
      type: 'multiple-choice',
      title: 'Skill 11 Jebakan Khas ITP: Makna Akademik Sekunder Kata Sederhana',
      instruction: 'Baca kutipan bacaan berikut dan tentukan makna kontekstual kata "stores" tanpa terjebak arti toko.',
      contextSnippet:
        'Passage Extract: "Because Arctic tundra summers last barely eight weeks, perennial sedges must accumulate sufficient underground stores of carbohydrates in their roots to fuel rapid shoot growth as soon as snowmelt begins."',
      question: 'The word "stores" in the passage is closest in meaning to...',
      options: [
        {
          id: 'a',
          text: 'commercial markets',
          explanation: 'Salah (Jebakan Arti Harfiah!): tanaman tundra tidak memiliki pasar atau toko perbelanjaan di bawah tanah.',
        },
        {
          id: 'b',
          text: 'reserves',
          explanation: 'Tepat! Dalam konteks biologi/akademik ("underground stores of carbohydrates"), kata "stores" bermakna cadangan persediaan ("reserves / supplies").',
        },
        {
          id: 'c',
          text: 'layers of rock',
          explanation: 'Salah: diikuti "of carbohydrates in their roots", sehingga merujuk pada simpanan nutrisi di akar, bukan lapisan batu.',
        },
        {
          id: 'd',
          text: 'tall buildings',
          explanation: 'Salah: pengecoh kemiripan kata dengan "stories / storeys" (lantai bangunan).',
        },
      ],
      correctAnswerId: 'b',
      points: 15,
    },
    {
      id: 'ex-itp08-2',
      lessonId: 'itp-08',
      type: 'multiple-choice',
      title: 'Preceding Paragraph Transition Question (15-Second Solve)',
      instruction: 'Baca kalimat pembuka dari sebuah bacaan TOEFL ITP untuk menebak isi paragraf tepat SEBELUMNYA.',
      contextSnippet:
        'Opening Sentence of Passage: "While mechanical pendulum clocks solved timekeeping inside stable observatories, pitching wooden ships at sea demanded a wholly different mechanism immune to gravity and waves."',
      question: 'The paragraph preceding this passage most probably discussed...',
      options: [
        {
          id: 'a',
          text: 'how modern GPS satellites guide container ships across the Pacific',
          explanation: 'Salah: melompat jauh ke teknologi modern yang belum dibahas di pembuka abad pelayaran kayu.',
        },
        {
          id: 'b',
          text: 'why wooden ships were replaced by ironclad steamships',
          explanation: 'Salah: fokus kalimat adalah alat penunjuk waktu (timekeeping), bukan pergantian bahan lambung kapal.',
        },
        {
          id: 'c',
          text: 'the development and use of mechanical pendulum clocks on land',
          explanation: 'Tepat! Klausa jembatan "While mechanical pendulum clocks solved timekeeping inside stable observatories..." mengikat balik ke topik paragraf sebelumnya (jam bandul di darat) sebelum beralih ke tantangan baru di laut!',
        },
        {
          id: 'd',
          text: 'the spring-driven marine chronometer that replaced pendulums at sea',
          explanation: 'Salah: itu adalah topik bacaan SAAT INI (dan paragraf sesudahnya), bukan paragraf yang mendahuluinya!',
        },
      ],
      correctAnswerId: 'c',
      points: 15,
    },
    {
      id: 'ex-itp08-3',
      lessonId: 'itp-08',
      type: 'multiple-choice',
      title: 'Pronoun Referent: Melacak Anteseden Mundur & Substitusi',
      instruction: 'Tentukan kata benda yang dirujuk oleh kata ganti "those" pada kutipan berikut.',
      contextSnippet:
        'Passage Extract: "Early ceramic glazes derived from lead flux melted at relatively low kiln temperatures, whereas those formulated from feldspathic rock required intense heat exceeding 1,250 degrees Celsius."',
      question: 'The word "those" in the passage refers to...',
      options: [
        {
          id: 'a',
          text: 'kiln temperatures',
          explanation: 'Salah: meskipun "kiln temperatures" berada paling dekat di sebelah kiri, suhu tidak "dirumuskan dari batuan felspar"!',
        },
        {
          id: 'b',
          text: 'degrees Celsius',
          explanation: 'Salah: kata benda sesudah kata ganti hampir tidak pernah menjadi antesedennya.',
        },
        {
          id: 'c',
          text: 'lead fluxes',
          explanation: 'Salah: "lead flux" di kalimat tersebut berbentuk tunggal dan sedang dikontraskan dengan bahan batuan felspar.',
        },
        {
          id: 'd',
          text: 'ceramic glazes',
          explanation: 'Tepat! Uji substitusi membuktikan: "...whereas [ceramic glazes] formulated from feldspathic rock required intense heat..." sejajar 100% dengan subjek jamak klausa pertama.',
        },
      ],
      correctAnswerId: 'd',
      points: 10,
    },
    {
      id: 'ex-itp08-4',
      lessonId: 'itp-08',
      type: 'matching',
      title: 'Peta Cepat 4 Jenis Pertanyaan Reading Section 3',
      instruction: 'Pasangkan tipe pertanyaan Reading ITP dengan lokasi bukti paling efisien di bacaan.',
      pairs: [
        { id: 'itp8m1', left: 'Main Idea / Primary Purpose', right: 'Rangkum gabungan kalimat pertama dari setiap paragraf bacaan' },
        { id: 'itp8m2', left: 'Paragraph Preceding the Passage', right: 'Baca kalimat paling pertama bacaan dan lacak jembatan transisinya' },
        { id: 'itp8m3', left: 'Paragraph Following the Passage', right: 'Baca kalimat paling terakhir bacaan untuk melihat proyeksi topik berikutnya' },
        { id: 'itp8m4', left: 'Author\'s Tone in Textbook Passages', right: 'Pilih bernada objektif/analitis/informatif; coret emosi ekstrem' },
      ],
      explanation: 'Mengetahui lokasi pasti jawaban menghemat 8-10 menit berharga pada 50 soal Section 3.',
      points: 15,
    },
  ],
};
