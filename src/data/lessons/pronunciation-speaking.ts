import { Lesson } from '@/types/course';
import { Exercise } from '@/types/exercise';

export const LEGACY_CONVERSATION_SLUG_MAP: Record<string, string> = {
  'everyday-introductions-and-small-talk': 'spoken-pragmatics-repair-and-circumlocution',
  'asking-for-help-and-clarification': 'spoken-pragmatics-repair-and-circumlocution',
  'workplace-communication': 'spoken-pragmatics-repair-and-circumlocution',
  'academic-discussions-and-seminars': 'structured-spoken-argumentation-interview',
  'practical-daily-situations': 'spoken-pragmatics-repair-and-circumlocution',
  'conv-01': 'spoken-pragmatics-repair-and-circumlocution',
  'conv-02': 'spoken-pragmatics-repair-and-circumlocution',
  'conv-03': 'spoken-pragmatics-repair-and-circumlocution',
  'conv-04': 'structured-spoken-argumentation-interview',
  'conv-05': 'spoken-pragmatics-repair-and-circumlocution',
};

export const pronunciationSpeakingLessons: Lesson[] = [
  {
    id: 'pron-01',
    trackId: 'pronunciation-speaking',
    slug: 'spelling-numbers-dictation-survival',
    title: 'IELTS & TOEFL Dictation Survival: Ejaan Nama, Kode & Angka Jebakan',
    order: 1,
    summary:
      'Kuasai sistem 7 rima alfabet, pasangan huruf rawan tertukar penutur Indonesia (E/I/Y, G/J, A/R, V/W), kode pos, URL, kontras tekanan angka 17 vs 70, serta distraktor koreksi diri pada dikte sekali putar.',
    readTimeMin: 9,
    difficulty: 'Beginner',
    objectives: [
      'Membedakan pelafalan huruf rawan tertukar (A/E/I/Y, G/J, A/R, V/W) di bawah tekanan audio sekali putar.',
      'Mencatat dan mendiktekan nama jalan, kode pos alfanumerik, serta alamat email/URL dengan konvensi double, dot, at, dan hyphen.',
      'Membedakan angka belasan vs puluhan (17 vs 70) dari letak tekanan suku kata dan durasi vokal.',
      'Mengantisipasi distraktor koreksi diri (self-correction) pada harga, tanggal, dan nomor referensi.',
    ],
    sections: [
      {
        id: 'sec-p01-1',
        title: '1. Peta 7 Rima Alfabet & Huruf Jebakan Penutur Indonesia',
        badge: 'Dictation Core',
        content: `Dalam **IELTS Listening Section 1** maupun registrasi akademik internasional, kesalahan satu huruf pada ejaan nama belakang atau kode reservasi langsung menggugurkan poin. Karena Bahasa Indonesia bersifat fonemis (huruf dibaca sesuai tulisannya), telinga kita sering terjebak saat penutur asli mengeja cepat.

### Matriks 7 Keluarga Rima Alfabet:
| Kelompok Bunyi | Daftar Huruf | Catatan Kritis Penutur Indonesia |
|---|---|---|
| **/eɪ/** (rima *day*) | **A, H, J, K** | **A** = /eɪ/ (bukan /a/); **H** = /eɪtʃ/ (bukan *ha*); **J** = /dʒeɪ/ |
| **/iː/** (rima *tree*) | **B, C, D, E, G, P, T, V, Z (US)** | **E** = /iː/ (sering salah ditulis I); **G** = /dʒiː/; **V** = /viː/ (getar bibir-gigi) |
| **/e/** (rima *ten*) | **F, L, M, N, S, X, Z (UK)** | **Z** Britania dibaca **/zed/** (sangat sering keluar di kode pos UK/Aus) |
| **/aɪ/** (rima *sky*) | **I, Y** | **I** = /aɪ/ (bukan /i/); **Y** = /waɪ/ (jangan tertukar dengan *why/W*) |
| **/uː/** (rima *blue*) | **Q, U, W** | **Q** = /kjuː/; **U** = /juː/; **W** = /ˈdʌb.əl.juː/ |
| **/oʊ/** (mandiri) | **O** | Dibaca sebagai diftong membulat /oʊ/ |
| **/ɑːr/** (mandiri) | **R** | Dibaca /ɑːr/ tanpa getaran lidah *trill* Indonesia; sering terdengar mirip **A** pada aksen Inggris Britania (/ɑː/) |

### Kontras Kesalahan Dikte (Watch Out!):
- ❌ Mendengar **/dʒiː/ - /aɪ/ - /ɛn/ - /eɪ/** lalu menulis **JENA** -> ✅ Tulis **GINA** (/dʒiː/ = G, /aɪ/ = I)
- ❌ Mendengar **/eɪ/ - /ɑːr/ - /keɪ/** (aksen UK) lalu menulis **AAK** -> ✅ Tulis **ARK** (/ɑː/ panjang membuka tenggorokan = R di UK)`,
        ruleBox: {
          formula: 'A = /eɪ/  |  E = /iː/  |  I = /aɪ/  |  G = /dʒiː/  |  J = /dʒeɪ/',
          explanation:
            'Kunci tercepat membedakan G dan J adalah rimanya: G (/dʒiː/) satu keluarga dengan B-C-D-E, sedangkan J (/dʒeɪ/) satu keluarga dengan A-H-K.',
          pitfall:
            'Saat mendengar /iː/, tangan penutur Indonesia refleks menulis huruf I. Hentikan refleks tersebut: /iː/ dalam ejaan bahasa Inggris SELALU huruf E.',
        },
      },
      {
        id: 'sec-p01-2',
        title: '2. Protokol Ejaan Nama, Kode Pos, Alamat & URL',
        badge: 'Orthography Protocol',
        content: `Formulir pendaftaran kampus, asrama, atau klinik pada ujian selalu memakai format baku untuk huruf kembar, kode alfanumerik, dan tanda baca digital:

| Elemen Dikte | Cara Diucapkan di Audio | Bentuk Tertulis di Lembar Jawab |
|---|---|---|
| Huruf kembar | *"C - O - **double N** - E - **double L**"* | **CONNELL** |
| Kode Pos UK / Kanada | *"B - R - 7, **space**, 4 - J - Z"* (/zed/) | **BR7 4JZ** |
| Simbol Email | *"nadia **underscore** halim **at** campus **dot** ac **dot** uk"* | **nadia_halim@campus.ac.uk** |
| URL & Tanda Hubung | *"health **hyphen** hub **dot** org **slash** register"* | **health-hub.org/register** |
| Angka Nol di Nomor Telepon | *"oh seven double nine, three zero four"* | **0799 304** (*oh* = 0) |

### Konsistensi Ejaan US vs UK:
Baik ejaan British (*colour, centre, programme, travelling, organise*) maupun American (*color, center, program, traveling, organize*) diterima penuh di IELTS dan TOEFL, asalkan dieja dengan benar dan tidak dicampur sembarangan dalam satu dokumen.`,
        examples: [
          {
            sentence: 'The courier reference is K-Y-8-double-3-G, and the street name is spelled M-A-C-A-U-L-A-Y Avenue.',
            translation: 'Nomor referensi kurirnya adalah KY833G, dan nama jalannya dieja Macaulay Avenue.',
            explanation: 'Catat huruf kapital dan angka langsung tanpa spasi tambahan kecuali pada kode pos resmi.',
            isCorrect: true,
          },
        ],
        callout: {
          type: 'exam-tip',
          title: 'Test Tip: Nama Umum Tidak Akan Diejakan!',
          text: 'Dalam IELTS Listening Section 1, nama yang tidak lazim (seperti Featherstone) pasti diejakan huruf demi huruf. Namun nama jalan atau kota populer (seperti Park Road, Bridge Street, West Avenue, North Lane) TIDAK diejakan dan wajib kamu tulis benar dari hafalan.',
        },
      },
      {
        id: 'sec-p01-3',
        title: '3. Angka Rawan Tertukar (17 vs 70) & Distraktor Koreksi Diri',
        badge: 'Number Traps',
        content: `Dua jebakan angka paling mematikan dalam ujian menyimak adalah **pasangan belasan vs puluhan (*-teen* vs *-ty*)** serta **ralat informasi di tengah dialog (*self-correction distractor*)**.

### 1. Membedakan *-teen* (13-19) vs *-ty* (30-90):
Jangan hanya mengandalkan bunyi /n/ di ujung kata karena dalam bicara cepat bunyi /n/ sering terdengar tipis. Dengarkan **letak tekanan suku kata (stress)** dan **panjang vokal**:

| Angka Belasan (*-teen*) | Pola Tekanan & Vokal | Angka Puluhan (*-ty*) | Pola Tekanan & Vokal |
|---|---|---|---|
| **14** (*fourTEEN*) | Tekanan di suku ke-2: /ˌfɔːrˈtiːn/ (vokal /iː/ panjang) | **40** (*FORty*) | Tekanan di suku ke-1: /ˈfɔːr.ti/ (ujung pendek, *t* lembut) |
| **15** (*fifTEEN*) | Tekanan di suku ke-2: /ˌfɪfˈtiːn/ | **50** (*FIFty*) | Tekanan di suku ke-1: /ˈfɪf.ti/ |
| **17** (*sevenTEEN*) | Tekanan di suku ke-3: /ˌsev.ənˈtiːn/ | **70** (*SEventy*) | Tekanan di suku ke-1: /ˈsev.ən.ti/ |
| **$10.15** | *"ten dollars fif**TEEN**"* | **$10.50** | *"ten **FIF**ty"* |

### 2. Anatomi Distraktor Koreksi Diri (Self-Correction):
Pembuat soal sengaja memancing kandidat terburu-buru menulis angka pertama yang terdengar, lalu pembicara meralatnya dengan kata sinyal **actually, wait, sorry, no, originally, my mistake**:

- **Transkrip Jebakan:** *"The workshop fee is $45 for external guests... oh, I see you have a graduate ID, so that brings it down to $30, or $15 if you only attend the morning lab."* (Jika soal menanyakan **full-day graduate fee**, jawabannya **$30**, bukan $45 atau $15!)`,
        examples: [
          {
            sentence: 'A: "So the seminar is on October 13th in Room 270?" - B: "Actually, they moved the date to the 30th, though it is still in Room 270."',
            translation: 'A: "Jadi seminarnya tanggal 13 Oktober di Ruang 270?" - B: "Sebenarnya, mereka menggeser tanggalnya ke tanggal 30, meskipun tetap di Ruang 270."',
            explanation: 'Tanggal berubah dari 13th ke 30th (dikoreksi oleh kata "Actually"), sedangkan nomor ruang tetap 270.',
            isCorrect: true,
          },
        ],
        callout: {
          type: 'tip',
          title: 'Study Tip: Latih Telinga di Studio Fonetik & Ear Training',
          text: 'Setelah menyelesaikan unit ini, buka menu Listening & Speaking -> Lab Fonetik dan Ear Training untuk melatih kecepatan menangkap minimal pairs serta dikte angka secara interaktif.',
        },
      },
    ],
    keyTakeaways: [
      'Kunci rima ejaan: A=/eɪ/, E=/iː/, I=/aɪ/, G=/dʒiː/, J=/dʒeɪ/, dan Z Britania=/zed/.',
      'Gunakan istilah baku: double (huruf kembar), dot (.), at (@), hyphen (-), dan oh/zero untuk angka 0.',
      'Bedakan 17 vs 70 dari jatuh tekanan: seven-TEEN (ujung panjang) vs SE-venty (awal kuat).',
      'Jangan berhenti menyimak setelah menulis angka pertama; waspadai kata ralat seperti "actually", "sorry", atau "wait".',
    ],
    nextLessonId: 'pron-02',
  },

  {
    id: 'pron-02',
    trackId: 'pronunciation-speaking',
    slug: 'indonesian-critical-phonemes-minimal-pairs',
    title: 'Vokal & Konsonan Kritis Penutur Indonesia (Minimal Pairs & Silent Letters)',
    order: 2,
    summary:
      'Tuntaskan interferensi fonologi L1 Bahasa Indonesia: kontras vokal /ɪ/ vs /iː/ dan /æ/ vs /e/, kaidah Magic E, konsonan /θ-ð/ serta /f-v-p/, gugus konsonan akhir, dan silent letters akademik.',
    readTimeMin: 10,
    difficulty: 'Beginner',
    objectives: [
      'Membedakan pasangan minimal vokal kritis (/ɪ/ vs /iː/, /æ/ vs /e/, /ʊ/ vs /uː/) agar makna kata tidak berubah.',
      'Menerapkan kaidah ortografi Magic E (CVC -> CVCe) saat membaca kosakata baru.',
      'Melafalkan konsonan frikatif (/θ, ð, f, v, ʃ/) dan gugus konsonan akhir (-sts, -kts, -sks) secara utuh.',
      'Mengidentifikasi huruf bisu produktif (kn-, wr-, -mb, -bt, -lk) dalam kata frekuensi tinggi.',
    ],
    sections: [
      {
        id: 'sec-p02-1',
        title: '1. Kontras Vokal Kritis: Durasi & Bukaan Rahang (Minimal Pairs)',
        badge: 'Vowel Contrast',
        content: `Bahasa Indonesia memiliki 5 vokal dasar yang stabil, sedangkan Bahasa Inggris memiliki sekitar 20 bunyi vokal dan diftong. Jika kamu menyamakan vokal rileks pendek dengan vokal tegang panjang, lawan bicara akan menangkap kata yang sama sekali berbeda.

### Empat Pasangan Minimal Vokal Prioritas Indonesia:
| Kontras IPA | Mekanika Mulut & Lidah | Pasangan Minimal (*Minimal Pairs*) | Jebakan Kalimat Nyata |
|---|---|---|---|
| **/ɪ/** vs **/iː/** | **/ɪ/** singkat & rileks; **/iː/** panjang & bibir melebar | *ship / sheep, live / leave, bit / beat, slip / sleep* | *"Don't **slip** on the deck"* vs *"Don't **sleep** on the deck"* |
| **/e/** vs **/æ/** | **/e/** rahang sedang; **/æ/** rahang turun lebar + lidah depan rendah | *pen / pan, men / man, bed / bad, send / sand* | *"The **men** left"* (jamak) vs *"The **man** left"* (tunggal) |
| **/ʌ/** vs **/ɑː/** | **/ʌ/** pendek netral di tengah; **/ɑː/** dalam & terbuka | *cut / cart, luck / lark, hut / heart* | *"A painful **cut**"* vs *"A wooden **cart**"* |
| **/ʊ/** vs **/uː/** | **/ʊ/** bibir santai; **/uː/** bibir maju membulat penuh | *full / fool, pull / pool, look / Luke* | *"The tank is **full**"* (/fʊl/, bukan /fuːl/) |`,
        examples: [
          {
            sentence: 'The urban researchers live near the harbor and leave for the island at six.',
            translation: 'Para peneliti perkotaan itu tinggal di dekat pelabuhan dan berangkat ke pulau pukul enam.',
            explanation: 'Live (/lɪv/) pendek dan rileks; leave (/liːv/) ditarik sedikit lebih panjang dengan otot lidah tegang.',
            isCorrect: true,
          },
        ],
      },
      {
        id: 'sec-p02-2',
        title: '2. Hukum Ortografi Magic E (CVC -> CVCe)',
        badge: 'Decoding Rule',
        content: `Meskipun ejaan bahasa Inggris tidak selalu fonetis, pola **Magic E** bekerja sangat konsisten pada ribuan kata dasar. Huruf **-e** di akhir suku kata tertutup (**CVCe**) **tidak pernah dibunyikan**, tetapi mengubah vokal pendek sebelumnya menjadi vokal panjang/diftong sesuai nama hurufnya di alfabet:

| Pola CVC (Vokal Pendek) | Pola CVCe + Magic E (Vokal Panjang) | Perubahan Bunyi Vokal |
|---|---|---|
| **mat** /mæt/ · **plan** /plæn/ | **mate** /meɪt/ · **plane** /pleɪn/ | /æ/ -> **/eɪ/** (nama huruf A) |
| **kit** /kɪt/ · **fin** /fɪn/ | **kite** /kaɪt/ · **fine** /faɪn/ | /ɪ/ -> **/aɪ/** (nama huruf I) |
| **not** /nɒt/ · **cod** /kɒd/ | **note** /noʊt/ · **code** /koʊd/ | /ɒ/ -> **/oʊ/** (nama huruf O) |
| **cub** /kʌb/ · **us** /ʌs/ | **cube** /kjuːb/ · **use** /juːz/ | /ʌ/ -> **/juː/** (nama huruf U) |

- ❌ Membaca *rate* dan *rat* dengan vokal /e/ yang sama -> ✅ *rat* **/ræt/** vs *rate* **/reɪt/**`,
        ruleBox: {
          formula: 'CVC (Closed Syllable = Short Vowel)  ->  CVC + Silent E (Long Alphabet Vowel)',
          explanation:
            'Aturan ini tetap berlaku saat kata ditambah imbuhan seperti -ing atau -ed: hope (/hoʊp/) -> hoping (/ˈhoʊ.pɪŋ/), sedangkan hop (/hɒp/) menggandakan konsonan -> hopping (/ˈhɒp.ɪŋ/).',
          pitfall:
            'Pengecualian frekuensi tinggi yang wajib dihafal: have (/hæv/), give (/ɡɪv/), live (verb /lɪv/), come (/kʌm/), dan done (/dʌn/) tetap bervokal pendek.',
        },
      },
      {
        id: 'sec-p02-3',
        title: '3. Konsonan Kritis (/θ-ð/, /f-v-p/) & Gugus Konsonan Akhir',
        badge: 'Consonant Precision',
        content: `Dalam rubrik **IELTS Speaking Pronunciation** dan **TOEFL SpeechRater**, kejelasan konsonan pembeda makna serta keutuhan konsonan di ujung kata jauh lebih penting daripada meniru aksen lokal tertentu.

### Konsonan Asing bagi Lidah Indonesia:
1. **Dental Fricatives /θ/ (tak bersuara) vs /ð/ (bersuara):** Sentuhkan ujung lidah ringan di tepi bawah gigi seri atas lalu alirkan udara.
   - **/θ/** (tanpa getar pita suara): *think, method, theory, author, growth, beneath* (jangan diganti /t/ *tink* atau /s/ *sink*).
   - **/ð/** (bergetar di tenggorokan): *this, these, although, further, breathe, smooth* (jangan diganti /d/ keras *dis*).
2. **Labiodental /f/ vs /v/ vs Bilabial /p/:**
   - **/p/** menutup kedua bibir + letupan udara (*pan, copy*); **/f/** gigi atas menyentuh bibir bawah tanpa getar (*fan, safe*); **/v/** gigi atas menyentuh bibir bawah **dengan getaran suara** (*van, save, prove, very*).
   - ❌ *"It was **ferry** efektif"* -> ✅ *"It was **very** (/ˈver.i/) effective (/ɪˈfek.tɪv/)"*
3. **Gugus Konsonan Akhir (*Final Consonant Clusters*):**
   - Bahasa Indonesia jarang menumpuk 2-3 konsonan di akhir kata, sehingga pembelajar sering menelan ujung kata seperti *facts* (/fækts/ -> dibaca *fak*), *tests* (/tests/), *asks* (/æsks/), atau *months* (/mʌnθs/). Menghilangkan bunyi ujung ini membuat penguji mengira kamu lupa grammar *plural -s* atau *past -ed*!`,
        examples: [
          {
            sentence: 'Three authors analyzed the fifth method and proved that five variables remained stable.',
            translation: 'Tiga penulis menganalisis metode kelima dan membuktikan bahwa lima variabel tetap stabil.',
            explanation: 'Latih transisi bersih antara /θ/ (three, authors, fifth, method) dan /v/ (proved, five, variables).',
            isCorrect: true,
          },
        ],
      },
      {
        id: 'sec-p02-4',
        title: '4. Peta Huruf Bisu Produktif (Silent Letters)',
        badge: 'Silent Letters',
        content: `Jangan melafalkan huruf yang secara historis sudah menjadi bisu dalam ejaan bahasa Inggris modern:

| Pola Huruf Bisu | Contoh Kata Akademik & Umum | Pelafalan Baku (IPA) |
|---|---|---|
| **Silent K** (\`kn-\` di awal) | *know, knowledge, knee, knife, knock* | *knowledge* = **/ˈnɒl.ɪdʒ/** (tanpa /k/) |
| **Silent W** (\`wr-\` di awal & *who-*) | *write, wrong, wrist, wrap, whole* | *wrong* = **/rɒŋ/**; *whole* = **/hoʊl/** |
| **Silent B** (\`-mb\` akhir & \`-bt\`) | *climb, thumb, plumber, debt, doubt, subtle* | *subtle* = **/ˈsʌt.əl/**; *debt* = **/det/** |
| **Silent L** (\`-lk\`, \`-lm\`, *could/would*) | *walk, talk, folk, calm, half, should* | *calm* = **/kɑːm/**; *walk* = **/wɔːk/** |
| **Silent P / H / T** (kata serapan) | *psychology, receipt, honest, vehicle, castle, fasten* | *receipt* = **/rɪˈsiːt/**; *fasten* = **/ˈfɑː.sən/** |`,
        callout: {
          type: 'warning',
          title: 'Watch Out! Jebakan Kata "Subtle", "Debt", dan "Receipt"',
          text: 'Tiga kata ini sangat sering muncul di bacaan dan diskusi akademik. Huruf B pada "subtle" (/ˈsʌt.əl/) dan "debt" (/det/) serta huruf P pada "receipt" (/rɪˈsiːt/) 100% bisu.',
        },
      },
    ],
    keyTakeaways: [
      'Jaga perbedaan durasi dan bukaan rahang pada /ɪ/ vs /iː/ (live/leave) serta /e/ vs /æ/ (pen/pan).',
      'Gunakan pola Magic E (CVC -> CVCe) untuk mengenali perubahan vokal pendek ke vokal panjang.',
      'Jangan menelan gugus konsonan akhir (-kts, -sts) agar penanda jamak dan tenses terdengar jelas oleh penguji.',
      'Hafalkan kelompok silent letters utama: kn-, wr-, -mb, serta kata kunci subtle, debt, doubt, dan receipt.',
    ],
    prevLessonId: 'pron-01',
    nextLessonId: 'pron-03',
  },

  {
    id: 'pron-03',
    trackId: 'pronunciation-speaking',
    slug: 'word-stress-endings-and-weak-forms',
    title: 'Word Stress Akademik, Akhiran -ed / -s, & Weak Forms (Schwa /ə/)',
    order: 3,
    summary:
      'Kuasi penempatan tekanan suku kata akademik (Noun vs Verb 2 suku kata dan sufiks -tion/-ic/-ity), 3 kaidah bunyi akhiran -ed serta -s, dan reduksi schwa /ə/ untuk kelancaran mendengar maupun berbicara.',
    readTimeMin: 10,
    difficulty: 'Intermediate',
    objectives: [
      'Membedakan tekanan kata benda vs kata kerja dua suku kata (*REcord vs re*CORD, *EXport vs ex*PORT).',
      'Menempatkan tekanan suku kata otomatis pada kosakata berakhiran -tion, -ic, -ity, dan -graphy.',
      'Melafalkan akhiran -ed (/t, d, ɪd/) dan -s/-es (/s, z, ɪz/) tanpa menambah suku kata keliru.',
      'Mengenali reduksi schwa (/ə/) pada kata fungsi serta kontras tegas can (/kən/) vs can\'t (/kænt/).',
    ],
    sections: [
      {
        id: 'sec-p03-1',
        title: '1. Pergeseran Word Stress (Noun vs Verb) & Aturan Sufiks Akademik',
        badge: 'Lexical Stress',
        content: `Penutur asli mengenali kosakata panjang dari **pola tekanan suku katanya (*word stress*)**. Jika kamu menekan suku kata yang salah (misalnya *ho-TEL* dibaca *HO-tel*, atau *de-VE-lop* dibaca *DE-ve-lop*), pendengar membutuhkan waktu ekstra untuk mencerna maksudmu.

### A. Pasangan Dua Suku Kata: Noun (Suku ke-1) vs Verb (Suku ke-2)
| Kata | Sebagai Noun / Adjective (Tekan Suku 1) | Sebagai Verb (Tekan Suku 2) |
|---|---|---|
| **record** | *"a historical **RE**-cord"* /ˈrek.ɔːrd/ | *"to **re-CORD** the lecture"* /rɪˈkɔːrd/ |
| **present** | *"at the **PRE**-sent stage"* /ˈprez.ənt/ | *"to **pre-SENT** new data"* /prɪˈzent/ |
| **increase** | *"a sharp **IN**-crease in cost"* /ˈɪŋ.kriːs/ | *"costs **in-CREASE** rapidly"* /ɪŋˈkriːs/ |
| **export** | *"agricultural **EX**-ports"* /ˈek.spɔːrt/ | *"to **ex-PORT** raw materials"* /ɪkˈspɔːrt/ |
| **contract** | *"sign a binding **CON**-tract"* /ˈkɒn.trækt/ | *"metals **con-TRACT** when cooled"* /kənˈtrækt/ |

### B. Hukum Penarik Stress pada Sufiks Akademik:
- **Tepat 1 suku kata sebelum sufiks (*Penultimate*):** akhiran **-tion / -sion** dan **-ic / -ical**
  - *appli-**CA**-tion, con-**CLU**-sion, eco-**NO**-mic, sta-**TIS**-tical*
- **Tepat 2 suku kata sebelum sufiks (*Antepenultimate*):** akhiran **-ity**, **-graphy**, **-logy**, **-cracy**
  - *relia-**BI**-lity, u-ni-**VER**-sity, de-**MO**-graphy, me-tho-**DO**-logy*
- **Pengecualian Kompresi Suku Kata (*Elision*):**
  - ❌ *com-for-ta-ble* (4 suku kata) -> ✅ **COMF-ta-ble** /ˈkʌmf.tə.bəl/ (3 suku kata)
  - ❌ *ve-ge-ta-ble* (4 suku kata) -> ✅ **VEJ-ta-ble** /ˈvedʒ.tə.bəl/ (3 suku kata)`,
        ruleBox: {
          formula: '2-Syllable Noun = O o (*REcord)  |  2-Syllable Verb = o O (re*CORD)  |  -tion / -ic = Stress 1 Syllable Before',
          explanation:
            'Perhatikan pergeseran stress dalam satu keluarga kata: PHO-to-graph -> pho-TO-gra-phy -> pho-to-GRA-phic. Suku kata yang tidak ditekan otomatis menyusut menjadi bunyi lemah /ə/.',
          pitfall:
            'Jangan memberi tekanan yang sama rata pada setiap suku kata (syllable-timed habit dari Bahasa Indonesia). Pilih SATU puncak suku kata utama.',
        },
      },
      {
        id: 'sec-p03-2',
        title: '2. Tiga Hukum Fonologis Akhiran -ed (/t, d, ɪd/) & -s (/s, z, ɪz/)',
        badge: 'Morphophonemics',
        content: `Kesalahan paling mencolok saat berbicara maupun mengerjakan **TOEFL iBT 2026 *Listen and Repeat*** adalah menambahkan suku kata *-ed* yang tidak perlu (*"wor-ked"*, *"wat-ched"*) atau menghilangkan akhiran *-s/-ed* sama sekali.

### Matriks Pelafalan Akhiran *-ed* dan *-s/-es*:
| Bunyi Akhir Kata Dasar | Bunyi Akhiran **-ed** | Contoh **-ed** | Bunyi Akhiran **-s/-es** | Contoh **-s/-es** |
|---|---|---|---|---|
| **Unvoiced** (tak bergetar: /p, k, f, θ/) | **/t/** (tanpa tambah suku kata) | *helped* /helpt/, *worked* /wɜːrkt/, *laughed* /lɑːft/ | **/s/** (tanpa tambah suku kata) | *stops* /stɒps/, *books* /bʊks/, *graphs* /ɡrɑːfs/ |
| **Voiced** (bergetar & semua vokal) | **/d/** (tanpa tambah suku kata) | *played* /pleɪd/, *lived* /lɪvd/, *planned* /plænd/ | **/z/** (tanpa tambah suku kata) | *trends* /trendz/, *goes* /ɡoʊz/, *views* /vjuːz/ |
| **Pemicu Suku Kata Ekstra** | **/ɪd/** (khusus akhir **/t, d/**) | *wanted* /ˈwɒn.tɪd/, *decided* /dɪˈsaɪ.dɪd/ | **/ɪz/** (khusus desis **/s, z, ʃ, ʒ, tʃ, dʒ/**) | *changes* /ˈtʃeɪn.dʒɪz/, *watches* /ˈwɒtʃ.ɪz/ |

- ❌ Melafalkan *developed* sebagai 4 suku kata (/dɪ-ve-lə-pɪd/) -> ✅ Lafalkan 3 suku kata **/dɪˈvel.əpt/** (akhir /p/ + /t/)`,
        examples: [
          {
            sentence: 'The researchers analyzed two hundred responses and published their findings.',
            translation: 'Para peneliti menganalisis dua ratus tanggapan dan mempublikasikan temuan mereka.',
            explanation: 'Analyzed (/d/), responses (/ɪz/), published (/t/), findings (/z/): keempat akhiran terdengar bersih dan gramatikal.',
            isCorrect: true,
          },
        ],
      },
      {
        id: 'sec-p03-3',
        title: '3. Ritme Stress-Timed, Schwa (/ə/), & Kontras Can vs Can\'t',
        badge: 'Weak Forms',
        content: `Bahasa Inggris adalah bahasa **stress-timed**: durasi ketukan ditentukan oleh jarak antar **kata konten yang ditekan** (*Nouns, Main Verbs, Adjectives, Adverbs, Negatives*), sedangkan **kata fungsi** (*prepositions, articles, auxiliary verbs, conjunctions*) dipadatkan menjadi bunyi vokal paling ringan: **Schwa /ə/** (mirip huruf *e* singkat pada kata Indonesia *"kelas"*).

### Reduksi Kata Fungsi dalam Audio Kecepatan Normal:
| Kata Fungsi | Bentuk Kuat (Kamus) | Bentuk Lemah (*Weak Form* di Kalimat) | Contoh Aliran Nyata |
|---|---|---|---|
| **to / for** | /tuː/ · /fɔːr/ | **/tə/** · **/fər/** | *"went **to** work **for** two hours"* -> /went **tə** wɜːrk **fər** tuː ˈaʊərz/ |
| **of / and** | /ɒv/ · /ænd/ | **/əv/** · **/ən/** | *"pros **and** cons **of** the plan"* -> /prəʊz **ən** kɒnz **əv** ðə plæn/ |
| **have (aux)** | /hæv/ | **/əv/** | *"must **have** missed"* -> /mʌst **əv** mɪst/ (jangan salah tulis *must of*!) |
| **can vs can't** | /kæn/ vs /kænt/ | **/kən/** (lemah) vs **/kænt/ atau /kɑːnt/** (kuat!) | *"We **can** (/kən/) wait"* vs *"We **can't** (/kænt/) wait"* |`,
        callout: {
          type: 'exam-tip',
          title: 'Test Tip: Cara Membedakan "Can" vs "Can\'t" di Listening!',
          text: 'Jangan hanya mencari bunyi /t/ di akhir "can\'t" karena penutur Amerika sering menahannya (glottal stop). Dengarkan TEKANAN dan VOKALNYA: "She kən swim" (pendek, cepat, yang ditekan SWIM) = positif CAN; "She KÆNT swim" (vokal lebar ditekan keras) = negatif CAN\'T.',
        },
      },
    ],
    keyTakeaways: [
      'Pasangan Noun vs Verb dua suku kata: Noun menekan suku pertama (*REcord), Verb menekan suku kedua (re*CORD).',
      'Sufiks -tion/-sion dan -ic menarik stress tepat satu suku kata di depannya (eco-NO-mic, edu-CA-tion).',
      'Tambahkan suku kata /ɪd/ pada -ed HANYA jika kata dasar berakhir bunyi /t/ atau /d/ (wanted, needed).',
      'Tekan kata konten dan reduksi kata fungsi ke schwa (/ə/) agar ritme bicara mengalir dan telinga peka terhadap audio asli.',
    ],
    prevLessonId: 'pron-02',
    nextLessonId: 'pron-04',
  },

  {
    id: 'pron-04',
    trackId: 'pronunciation-speaking',
    slug: 'thought-group-chunking-and-pragmatic-intonation',
    title: 'Thought-Group Chunking (//), Connected Speech, & Intonasi Pragmatis',
    order: 4,
    summary:
      'Hapus gaya bicara patah-patah dengan teknik Thought-Group Chunking (//) Cambridge, C+V Linking, serta kuasai intonasi pragmatis Barron\'s dan tekanan kejut Longman untuk Listening & Speaking.',
    readTimeMin: 10,
    difficulty: 'Intermediate',
    objectives: [
      'Memenggal kalimat panjang menjadi kelompok makna (thought groups //) dengan satu puncak penekanan (nuclear stress).',
      'Menyambungkan konsonan akhir ke vokal awal (C+V linking) tanpa jeda kaku antar kata.',
      'Menafsirkan makna tersembunyi di balik intonasi naik (surprise), "You mean...?", dan question tags.',
      'Mengenali Emphatic Auxiliary Stress (DO/DID/HAVE/WAS) sebagai penanda asumsi berlawanan di TOEFL & IELTS.',
    ],
    sections: [
      {
        id: 'sec-p04-1',
        title: '1. Thought-Group Chunking (//) & Connected Speech',
        badge: 'Cambridge Chunking',
        content: `Dalam *Official Cambridge Guide to IELTS*, kunci menaikkan skor Pronunciation dari Band 5.5 ke Band 7.0+ bukanlah berbicara secepat mungkin, melainkan **memenggal kalimat menjadi kelompok pikiran logis (*thought groups*, ditandai ` + '`//`' + `)** lalu menyambung kata-kata di dalam satu kelompok secara mulus.

### Aturan Pemenggalan Thought Group (` + '`//`' + `):
Berikan jeda napas sepersekian detik (` + '`//`' + `) tepat setelah **frasa pembuka**, **subjek panjang**, atau **sebelum konjungsi klausa**, lalu beri **tekanan fokus (*nuclear stress*)** pada kata informasi baru terakhir di tiap kelompok:

- ❌ **Jeda Kacau (Memutus Frasa):** *"In my // opinion public // transport should be // subsidized by the // local government."*
- ✅ **Chunking Alami:** *"In my **OPI**nion, // public **TRANS**port // should be **SUB**sidized // by the local **GO**vernment."*

### Tiga Pola Sambungan Bunyi (*Connected Speech*) di Dalam Satu Chunk:
1. **Consonant-to-Vowel (C+V) Linking:** Konsonan akhir menyambung ke vokal awal kata berikutnya.
   - *"turn it off"* -> **/tɜːr-nɪ-tɒf/** · *"an opportunity"* -> **/ə-nɒp.əˈtjuː.nə.ti/**
2. **Same-Consonant Blending (*Gemination*):** Dua konsonan identik melebur menjadi satu tahanan bunyi tanpa lepas dua kali.
   - *"public_clinics"* · *"short_term"* · *"need_data"*
3. **Vowel-to-Vowel Glide (/w/ atau /j/):** Sisipan halus saat vokal bertemu vokal.
   - *"go_(w)_out"* · *"three_(j)_options"* · *"rely_(j)_on"*`,
        ruleBox: {
          formula: '[Intro Phrase] // [Subject Group] // [Verb + Core Object] // [Modifier Clause]',
          explanation:
            'Pada tugas TOEFL iBT 2026 Listen and Repeat, otak manusia hanya mampu menahan 5-7 kata lepas, tetapi mampu menahan 16-18 kata jika dikelompokkan menjadi 3 thought groups bermakna.',
          pitfall:
            'Jangan pernah berhenti di tengah-tengah frasa preposisi ("in // the lab") atau memisahkan artikel dari kata bendanya ("the // results").',
        },
      },
      {
        id: 'sec-p04-2',
        title: '2. Intonasi Pragmatis Kampus (Surprise, Clarification & Advice)',
        badge: 'Pragmatic Pitch',
        content: `Dalam soal **TOEFL iBT *Listen & Choose a Response***, *Replay Attitude Questions* (*"Why does the speaker say this?"*), maupun **IELTS Listening Section 3**, kalimat yang tertulis identik di transkrip bisa bermakna 180 derajat berbeda tergantung arah nada ujungnya (**↘ turun** vs **↗ naik**):

| Pola Kalimat & Arah Intonasi | Makna Pragmatis Sebenarnya | Contoh Konteks Kampus |
|---|---|---|
| **Kalimat Pernyataan + Nada Naik (↗)** | **Terkejut / Tidak Percaya** (*Surprise / Disbelief*), meminta konfirmasi ulang | *"Dr. Lin extended the lab deadline? ↗"* (= Pembicara tidak menyangka tenggat diperpanjang!) |
| **"You mean...?" + Nada Naik (↗)** | **Klarifikasi Implikasi** (*Checking hidden meaning*) | *"You mean we have to recalibrate all forty sensors? ↗"* |
| **Question Tag + Nada Turun (↘)** | **Yakin & Mencari Persetujuan** (*Certainty*) | *"The registrar closes at four, doesn't it? ↘"* (= Pembicara sudah yakin tutup jam 4) |
| **Question Tag + Nada Naik (↗)** | **Benar-Benar Ragu / Bertanya** (*Genuine Uncertainty*) | *"The registrar closes at four, doesn't it? ↗"* (= Pembicara belum tahu pasti) |
| **Tangga Modal Saran (*Advice Gradient*)** | **Had better** (peringatan mendesak) > **Should / Ought to** (saran kuat) > **Could / Might** (opsi halus) | *"You **had better** back up that dataset tonight"* (= Kalau tidak, ada konsekuensi buruk!) |`,
        examples: [
          {
            sentence: 'Student A: "Prof. Malik waived the prerequisite for the seminar." - Student B: "Wait, first-year students can enroll now? ↗"',
            translation: 'Mahasiswa A: "Prof. Malik membebaskan prasyarat untuk seminar itu." - Mahasiswa B: "Tunggu, mahasiswa tahun pertama bisa mendaftar sekarang? ↗"',
            explanation: 'Walaupun susunan katanya berupa pernyataan (S + can enroll), nada naik (↗) menunjukkan keterkejutan dan permintaan konfirmasi.',
            isCorrect: true,
          },
        ],
      },
      {
        id: 'sec-p04-3',
        title: '3. Emphatic Auxiliary Stress & Tekanan Kontrastif',
        badge: 'Emphatic Stress',
        content: `Prinsip emas dari sistem **Longman Listening (Emphatic Surprise)** yang wajib kamu kuasai: ketika pembicara menyelipkan atau menekan keras kata kerja bantu (**DO, DOES, DID, IS, WAS, HAVE, CAN**) pada kalimat positif, artinya **pembicara sebelumnya mengira kebalikannya!**

### Dekode Cepat Emphatic Stress:
| Ucapan dengan Tekanan Auxiliary | Asumsi Awal Pembicara (Jebakan Soal!) | Fakta Baru Saat Ini |
|---|---|---|
| *"Oh, so Tariq **DID** get the research grant!"* | Mengira Tariq **TIDAK** lolos hibah riset | Tariq ternyata lolos |
| *"Wait, the library **IS** open on public holidays!"* | Mengira perpustakaan **TUTUP** saat hari libur | Perpustakaan buka |
| *"Then you **HAVE** read the new syllabus!"* | Mengira lawan bicara **BELUM** membaca silabus | Lawan bicara sudah membacanya |

### Pergeseran Contrastive Stress dalam Satu Kalimat:
Menggeser kata yang ditekan mengubah fokus kontras kalimat:
- *"**MAYA** wrote the code yesterday."* (Bukan orang lain yang menulisnya)
- *"Maya wrote the **CODE** yesterday."* (Dia menulis kodenya, bukan laporannya)
- *"Maya wrote the code **YES**terday."* (Kemarin selesai, bukan hari ini)`,
        callout: {
          type: 'exam-tip',
          title: 'Test Tip: Rumus 2 Detik Soal "What had the speaker assumed?"',
          text: 'Begitu kamu mendengar penekanan kuat pada DID / WAS / DOES / HAVE dalam dialog pendek TOEFL ITP maupun TOEFL iBT, langsung pilih opsi jawaban yang menyatakan KEBALIKAN (bentuk negatif) dari kalimat tersebut!',
        },
      },
    ],
    keyTakeaways: [
      'Gunakan chunking (//) per frasa bermakna dan sambungkan kata di dalamnya dengan C+V linking agar bicara mengalir alami.',
      'Kalimat pernyataan dengan intonasi naik (↗) menyatakan keterkejutan atau ketidakpercayaan, bukan sekadar fakta datar.',
      'Tag question bernada turun (↘) menunjukkan kepastian, sedangkan bernada naik (↗) menunjukkan keraguan.',
      'Tekanan keras pada auxiliary positif (DID / IS / HAVE) menandakan pembicara semula berasumsi sebaliknya.',
    ],
    prevLessonId: 'pron-03',
    nextLessonId: 'pron-05',
  },

  {
    id: 'pron-05',
    trackId: 'pronunciation-speaking',
    slug: 'spoken-pragmatics-repair-and-circumlocution',
    title: 'Pragmatik Percakapan, Strategi Self-Repair, & Circumlocution',
    order: 5,
    summary:
      'Kuasai keterampilan komunikasi spontan dunia nyata dan ruang ujian: natural fillers pengganti jeda hening, self-repair saat selip lidah, circumlocution ketika lupa kosakata, serta tangga kesopanan profesional.',
    readTimeMin: 9,
    difficulty: 'Intermediate',
    objectives: [
      'Mengganti jeda hening (dead air) dan gumaman "umm/eee" dengan natural discourse fillers yang menjaga skor Fluency.',
      'Melakukan koreksi diri (self-repair) dan meminta klarifikasi penguji/rekan kerja secara elegan.',
      'Menerapkan teknik circumlocution (kategori + fungsi + antonim) saat lupa satu istilah spesifik di tengah bicara.',
      'Menggunakan tangga kesopanan (Would you mind -ing, softening) dalam interaksi kampus dan rapat kerja.',
    ],
    sections: [
      {
        id: 'sec-p05-1',
        title: '1. Natural Verbal Fillers vs Dead Air & Aturan Ping-Pong',
        badge: 'Fluency Control',
        content: `Dalam penilaian **IELTS Fluency & Coherence** maupun **TOEFL Speaking**, penguji membedakan antara **keraguan terkait bahasa** (*language-related hesitation*: berhenti mencari grammar/kata) dan **keraguan terkait ide** (*content-related hesitation*: berpikir sejenak untuk pertanyaan sulit). Penutur fasih menjembatani waktu berpikir 2-3 detik dengan *natural verbal fillers*, bukan diam membeku (*dead air*):

| Situasi Berbicara | Hindari (Merusak Skor) | Gunakan Frasa Alami (*Natural Fillers*) |
|---|---|---|
| Butuh 2 detik memikirkan jawaban sulit | Diam membeku / *"Eeee... Ummm..."* | *"Well, that's an interesting question. Let me think for a second..."* |
| Mencari contoh spontan | *"Wait, wait, what example..."* | *"Off the top of my head, a clear example would be..."* |
| Menjawab pertanyaan yang belum pernah terpikirkan | *"I don't know."* (berhenti) | *"I haven't really thought about that before, but I suppose..."* |
| Menjaga obrolan harian/profesional (*Ping-Pong*) | *"I'm fine."* (1 kata memutus arus) | **Answer + Detail + Return Question:** *"Pretty productive so far, just wrapping up a lab report! How are things on your end?"* |`,
        examples: [
          {
            sentence: 'Well, I have never considered banning cars from the entire district before, but off the top of my head, it would certainly cut noise pollution.',
            translation: 'Hmm, saya belum pernah mempertimbangkan pelarangan mobil di seluruh distrik sebelumnya, tetapi yang langsung terlintas di benak saya, langkah itu jelas akan memangkas polusi suara.',
            explanation: 'Pembuka ini memberi otak waktu menyusun klausa utama sambil terdengar 100% idiomatis di telinga penguji.',
            isCorrect: true,
          },
        ],
      },
      {
        id: 'sec-p05-2',
        title: '2. Strategi Self-Repair & Meminta Klarifikasi secara Elegan',
        badge: 'Repair & Clarify',
        content: `Banyak kandidat panik ketika sadar baru saja salah memakai *tense* atau kata di tengah kalimat. Menurut pedoman resmi *Cambridge IELTS Speaking Unit 4*, melakukan **self-repair yang cepat dan mulus** justru menunjukkan kendali bahasa yang aktif:

### 1. Frasa Self-Repair (Meralat Selip Ucapan Sendiri):
- **Ralat fakta/kata:** *"Public transit ridership fell in 2021 - **sorry, I mean** in early 2020..."*
- **Mempertajam istilah:** *"The city needs cheaper houses - **or rather**, more affordable high-density apartments."*
- **Meluruskan maksud kalimat:** *"What I'm trying to say is that subsidies alone won't solve congestion."*

### 2. Meminta Klarifikasi (Di Ruang Ujian IELTS vs Tempat Kerja):
- ❌ *"Repeat please!"* / *"What?"* -> ✅ *"Sorry, I didn't quite catch that last part. Could you repeat the question, please?"*
- **Saat tidak tahu satu kata di pertanyaan penguji IELTS Part 3:** *"Sorry, could you explain what you mean by 'gentrification'?"* (Di Part 3 kamu BOLEH meminta penguji menjelaskan arti istilah atau memparafrase pertanyaan!)
- **Di rapat kerja internasional:** *"Just to make sure we're on the same page, are we targeting Friday for the beta release?"*`,
        callout: {
          type: 'tip',
          title: 'Study Tip: Jangan Mengulang Kalimat dari Awal Saat Selip Grammar!',
          text: 'Jika kamu terlanjur berkata "Yesterday she go...", cukup ralat singkat "...went to the clinic" lalu teruskan ide kalimatmu. Mengulang kalimat yang sama tiga kali dari awal akan memotong skor Fluency.',
        },
      },
      {
        id: 'sec-p05-3',
        title: '3. Compensatory Circumlocution & Tangga Kesopanan Profesional',
        badge: 'Pragmatics & Register',
        content: `Apa yang harus dilakukan jika di tengah wawancara kamu lupa bahasa Inggrisnya *"stetoskop"*, *"inflasi"*, atau *"tahan air"*? Jangan pernah menyelipkan kata Bahasa Indonesia atau berhenti bicara. Gunakan teknik **Circumlocution** (Barron's Ch. 3): jelaskan **kategori umum + fungsi/cara kerjanya**, atau gunakan **not + antonim**:

| Kata yang Terlupa | Rumus Circumlocution | Kalimat Penyelamat yang Tetap Bernilai Tinggi |
|---|---|---|
| *waterproof* (Adj) | **not + antonym / verb clause** | *"material that **does not let water pass through**"* |
| *pedestrian zone* (Noun) | **category + relative clause fungsi** | *"a designated **area in the city center where cars are not allowed** and people walk freely"* |
| *thermostat* (Noun) | **device + that regulates...** | *"the small **wall device that automatically controls room temperature**"* |

### Tangga Kesopanan Permintaan & Sanggahan Diplomatis:
1. **Permintaan Sopan (*Would you mind + V-ing*):**
   - *"Would you mind sending over the revised slides?"* -> Jika **BERSEDIA**, jawab **"Not at all! / Sure, happy to!"** (JANGAN jawab *"Yes"*, karena *"Yes, I mind"* berarti *"Ya, saya keberatan"*!).
2. **Sanggahan Profesional (*Agree in Part + Softened Pivot*):**
   - ❌ *"Your timeline won't work."* -> ✅ *"I see the value in launching early, **though I'm slightly hesitant about** skipping the security audit."*

### Jebakan Sapaan L1 Indonesia: *Good evening* vs *Good night*
Di bahasa Indonesia, *"Selamat malam"* dipakai sekaligus saat bertemu maupun saat berpisah. Dalam bahasa Inggris, keduanya dipisahkan tegas berdasarkan **momen pertemuan vs perpisahan**:

| Situasi Komunikasi | Ungkapan yang Tepat | Contoh Alami | Kesalahan L1 yang Harus Dihindari |
|---|---|---|---|
| **Sapaan Malam (Saat Bertemu / Memulai Sesi)** | **Good evening** (sekitar 18.00 ke atas) | *"Good evening, everyone. Thank you for joining tonight's panel."* | ❌ Menyapa penguji/tamu saat baru bertemu dengan *"Good night!"* |
| **Perpisahan Malam / Sebelum Tidur** | **Good night** (HANYA saat menutup percakapan malam / mau tidur) | *"Thank you for the session. Have a safe trip home, and good night!"* | ❌ Memakai *"Good evening"* saat berpamitan pulang tengah malam |`,
        ruleBox: {
          formula: 'Circumlocution: [General Category Noun] + that / which + [Function / Purpose]  |  Would you mind + V-ing -> "Not at all!"',
          explanation:
            'Circumlocution mengubah momen lupa kata menjadi bukti penguasaan Relative Clause (Band 7+ Grammatical Range)!',
          pitfall:
            'Hindari berkata "What is the English word for..." kepada penguji ujian karena penguji dilarang membantu kosakata kandidat.',
        },
        callout: {
          type: 'warning',
          title: 'Watch Out! Good evening (Saat Bertemu) vs Good night (Hanya Perpisahan/Tidur)',
          text: 'Bila wawancara daring atau acara makan malam berlangsung pukul 19.00-22.00, buka sapaan dengan "Good evening, Professor / everyone", bukan "Good night". "Good night" hanya dipakai saat mengakhiri pertemuan malam atau sebelum tidur.',
        },
      },
    ],
    keyTakeaways: [
      'Gunakan natural fillers ("Well, let me think...", "Off the top of my head...") untuk menghindari jeda hening.',
      'Ralat selip ucapan dengan tenang memakai "Sorry, I mean..." atau "Or rather..." tanpa mengulang seluruh kalimat.',
      'Saat lupa satu kata spesifik, terapkan circumlocution: sebutkan kategori bendanya + klausa relative fungsinya.',
      'Ingat jebakan pragmatis "Would you mind + V-ing?": jawab "Not at all!" untuk menyatakan kesediaan membantu.',
    ],
    prevLessonId: 'pron-04',
    nextLessonId: 'pron-06',
  },

  {
    id: 'pron-06',
    trackId: 'pronunciation-speaking',
    slug: 'structured-spoken-argumentation-interview',
    title: 'Kerangka Argumen Lisan: Direct Claim, Because + 2 Alasan, & Diskursus Abstrak',
    order: 6,
    summary:
      'Bangun argumen lisan tingkat B2-C1 untuk IELTS Speaking Part 2-3, TOEFL iBT 2026 Take an Interview, dan wawancara beasiswa: blueprint catatan 1 menit, klaim langsung + 2 alasan, serta pergeseran ke register masyarakat abstrak.',
    readTimeMin: 10,
    difficulty: 'Advanced',
    objectives: [
      'Menyusun catatan 1 menit (4 kuadran kata kunci) untuk berbicara lancar 2 menit penuh pada IELTS Part 2 Cue Card.',
      'Menjawab wawancara tanpa waktu persiapan (TOEFL 2026 Take an Interview) dengan rumus Direct Claim + Because + Concrete Example.',
      'Menggeser subjek personal ("I / my family") menjadi register sosial abstrak pada diskusi analitis IELTS Part 3.',
      'Menggabungkan konsesi (Admittedly / While) dan bahasa berpagar (hedging) dalam debat akademik lisan.',
    ],
    sections: [
      {
        id: 'sec-p06-1',
        title: '1. Blueprint Catatan 1 Menit untuk Monolog 2 Menit (IELTS Part 2)',
        badge: 'Cue Card Mastery',
        content: `Kesalahan terbesar kandidat pada **IELTS Speaking Part 2** adalah menulis kalimat utuh selama waktu persiapan 1 menit, lalu kehabisan bahan bicara di detik ke-60. Ikuti metode **4-Quadrant Keyword Grid** dari *Cambridge Speaking Unit 2*: tulis maksimal **2-3 kata kunci per kuadran** dan gunakan **pergeseran 3 waktu (*Past -> Present -> Future/Reflection*)** agar cerita otomatis bertahan 2 menit penuh:

| Kuadran Catatan (Maks 15 Detik/Kotak) | Fokus Pertanyaan Cue Card | Kata Kunci Contoh (*Topik: A Useful Skill Learned*) | Tense Utama |
|---|---|---|---|
| **1. Anchor & Context** | *What + When/Where* | *data visualization · 2023 internship · messy spreadsheets* | **Past Simple & Past Continuous** (*I first picked it up while I was interning...*) |
| **2. Process & Challenge** | *How you learned it* | *online bootcamp · trial-and-error · mentor feedback* | **Past Simple & Past Perfect** (*Before my mentor stepped in, I had struggled with...*) |
| **3. Concrete Impact** | *How you use it now* | *weekly client decks · cuts meeting time in half* | **Present Perfect & Present Simple** (*Since then, it has transformed how I present...*) |
| **4. Evaluation / Why** | *Why it matters* | *turns raw numbers into decisions · career edge* | **Conditionals / Modals** (*Without this skill, complex findings would get ignored.*) |`,
        examples: [
          {
            sentence: 'I would like to talk about data storytelling, a skill I picked up two years ago while I was interning at a logistics startup in Surabaya.',
            translation: 'Saya ingin menceritakan tentang penyajian cerita berbasis data, sebuah keterampilan yang saya pelajari dua tahun lalu saat sedang magang di perusahaan rintisan logistik di Surabaya.',
            explanation: 'Kalimat pembuka langsung memuat Appositive + Past Simple + Past Continuous dalam satu tarikan napas alami.',
            isCorrect: true,
          },
        ],
      },
      {
        id: 'sec-p06-2',
        title: '2. Kerangka Zero-Prep 45 Detik: Direct Claim + Because + Contoh (TOEFL 2026)',
        badge: 'Take an Interview',
        content: `Pada format **TOEFL iBT 2026 *Take an Interview***, kamu menjawab **4 pertanyaan beruntun masing-masing 45 detik TANPA waktu persiapan (0 detik prep)** menghadapi pewawancara di layar. Pertanyaan bergerak dari pengalaman pribadi (Q1) menuju preferensi (Q2), kebijakan institusi (Q3), hingga dampak masyarakat luas (Q4).

### Rumus Anti-Blank 45 Detik (Barron's Direct-Claim Scaffold):
1. **Detik 0-8 - Direct Claim + *Because*:** Nyatakan posisi tegas di kalimat pertama tanpa basa-basi berputar.
2. **Detik 8-22 - Reason 1 + Mechanism:** Jelaskan *mengapa* atau *bagaimana* mekanisme utamanya bekerja.
3. **Detik 22-38 - Reason 2 atau Micro-Example:** Jangkar dengan **1 contoh konkret spesifik** (*"For instance, at my university..."*) agar argumen tidak mengambang.
4. **Detik 38-45 - Crisp Wrap-Up:** Tutup 1 kalimat tegas yang mengikat kembali ke klaim awal (*"That is why..."*).

| Langkah | Contoh Jawaban Utuh (45 Detik / ~95 Kata - Pertanyaan: *Should universities require internships?*) |
|---|---|
| **1. Direct Claim** | *"I firmly believe universities **should** require at least one short internship before graduation **because** classroom theory rarely prepares students for real workplace ambiguity."* |
| **2. Mechanism** | *"First, working in an actual team teaches students how to communicate under tight deadlines and adapt when initial plans fail."* |
| **3. Micro-Example** | *"To give a concrete example, during my own semester placement at a public clinic, I learned more about scheduling constraints in three weeks than in two semesters of lectures."* |
| **4. Wrap-Up** | *"Ultimately, provided universities help place students fairly, mandatory internships bridge the gap between degrees and employability."* |`,
        ruleBox: {
          formula: 'Direct Stance + BECAUSE [Core Mechanism] -> Concrete Micro-Example -> 1-Line Wrap-Up',
          explanation:
            'Menaruh kata "because" tepat di kalimat pertama memaksa struktur kalimatmu menjadi kompleks (main clause + adverbial reason clause) sejak detik pertama.',
          pitfall:
            'Jangan menghabiskan 15 detik pertama hanya untuk mengulang kalimat soal ("Today you are asking me whether universities should..."). Langsung jawab!',
        },
      },
      {
        id: 'sec-p06-3',
        title: '3. Pergeseran Personal ke Abstrak, Konsesi, & Hedging (IELTS Part 3)',
        badge: 'Abstract Discourse',
        content: `Dalam **IELTS Speaking Part 3** dan seminar pascasarjana, penguji menilai apakah kamu mampu keluar dari cerita diri sendiri (*"I, my brother, my friend"*) menuju **analisis tingkat masyarakat (*abstract societal register*)**.

### Transformasi Register Band 6.0 vs Band 7.5+:
| Pertanyaan Part 3 | Jawaban Personal Sempit (Tertahan di Band 6.0) | Jawaban Abstrak + Hedging + Konsesi (Band 7.5+) |
|---|---|---|
| *"Why do people prefer shopping online nowadays?"* | *"Because I am very busy, so I always buy clothes on my phone at night. My sister also likes free delivery."* | *"From a practical standpoint, **time-poor urban consumers tend to favor** e-commerce because it eliminates commuting and allows instant price comparison."* |
| *"Should governments tax sugary drinks heavily?"* | *"Yes, sugar is bad for everyone and makes people sick, so governments must tax it."* | *"**Admittedly**, a sugar tax can place an extra burden on low-income households; **nonetheless**, empirical public-health data **suggests that** fiscal disincentives effectively curb childhood obesity."* |

### Tiga Perangkat Wacana Abstrak Wajib:
1. **Disciplinary Framing:** *"From an economic standpoint..."*, *"Looking at this through an educational lens..."*
2. **Concession + Counter-Claim:** *"While there is some merit to the view that..., we cannot overlook..."* / *"Admittedly..., nonetheless..."*
3. **Spoken Hedging:** *"tends to"*, *"appears to"*, *"is largely driven by"*, *"in the vast majority of cases"*`,
        callout: {
          type: 'exam-tip',
          title: 'Test Tip: Aturan Larangan "I / My" di Kalimat Pertama IELTS Part 3',
          text: 'Latih disiplin sederhana ini: di IELTS Speaking Part 3, jawab 2 kalimat pertama menggunakan subjek kelompok sosial ("Young professionals", "Local municipalities", "Consumers"), baru tambahkan contoh singkat di kalimat ke-3 bila perlu.',
        },
      },
    ],
    keyTakeaways: [
      'Gunakan 4-Quadrant Keyword Grid dan variasi Past -> Present Perfect -> Conditional untuk menjaga kelancaran 2 menit penuh di IELTS Part 2.',
      'Mulai wawancara zero-prep (TOEFL 2026) langsung dengan Direct Claim + Because + 1 contoh nyata spesifik.',
      'Geser subjek "I / my friends" menjadi kelompok sosial abstrak ("urban commuters", "policymakers") saat menjawab diskusi Part 3.',
      'Padukan konsesi ("Admittedly... nonetheless...") dengan hedging ("tends to", "suggests that") untuk bobot analitis C1.',
    ],
    prevLessonId: 'pron-05',
  },
];

export const pronunciationSpeakingExercises: Record<string, Exercise[]> = {
  'pron-01': [
    {
      id: 'ex-pron01-1',
      lessonId: 'pron-01',
      type: 'multiple-choice',
      title: 'Dekode Dikte Nama & Huruf Rawan Tertukar',
      instruction: 'Pilih penulisan nama yang tepat sesuai ejaan fonetik yang diucapkan pembicara.',
      points: 10,
      question:
        'Dalam rekaman registrasi konferensi, pembicara mengeja nama belakangnya sebagai: "/dʒeɪ/ - /eɪ/ - /ɑːr/ - /viː/ - /aɪ/ - /es/". Nama manakah yang harus ditulis di formulir?',
      options: [
        {
          id: 'a',
          text: 'GARVES',
          explanation: '/dʒeɪ/ adalah huruf J (bukan G = /dʒiː/), dan /aɪ/ adalah huruf I (bukan E = /iː/).',
        },
        {
          id: 'b',
          text: 'JERVIS',
          explanation: 'Huruf kedua diucapkan /eɪ/ yang merupakan huruf A, bukan E (/iː/).',
        },
        {
          id: 'c',
          text: 'JARVIS',
          explanation: 'Tepat! /dʒeɪ/=J, /eɪ/=A, /ɑːr/=R, /viː/=V, /aɪ/=I, /es/=S -> JARVIS.',
        },
        {
          id: 'd',
          text: 'JARWES',
          explanation: '/viː/ adalah huruf V (bukan W), dan /aɪ/ adalah huruf I (bukan E).',
        },
      ],
      correctAnswerId: 'c',
      grammarTip: 'Ingat pasangan rima: J = /dʒeɪ/ (keluarga A-H-J-K), G = /dʒiː/ (keluarga B-C-D-E-G), E = /iː/, I = /aɪ/.',
    },
    {
      id: 'ex-pron01-2',
      lessonId: 'pron-01',
      type: 'multiple-choice',
      title: 'Menangkap Distraktor Koreksi Diri & Angka Teen/Ty',
      instruction: 'Baca kutipan transkrip audio berikut dan tentukan angka akhir yang benar.',
      points: 10,
      question:
        'Transkrip: "A: Is the annual locker rental still $17? - B: That was last semester\'s student rate. They raised it to $70 for external visitors, oh wait, I\'m looking at the wrong column: for enrolled students it\'s now $19."\n\nBerapakah biaya sewa loker tahunan untuk mahasiswa terdaftar (enrolled students) saat ini?',
      options: [
        {
          id: 'a',
          text: '$19',
          explanation: 'Benar! $17 adalah tarif semester lalu, $70 adalah tarif tamu luar (kolom yang salah dilihat), dan ralat akhir "oh wait... for enrolled students it\'s now $19" mengunci jawaban yang tepat.',
        },
        {
          id: 'b',
          text: '$17',
          explanation: 'Distraktor waktu lampau: $17 adalah tarif semester sebelumnya ("last semester\'s student rate").',
        },
        {
          id: 'c',
          text: '$70',
          explanation: 'Distraktor kategori & salah kolom: $70 berlaku untuk pengunjung eksternal sebelum diralat dengan "oh wait".',
        },
        {
          id: 'd',
          text: '$90',
          explanation: 'Jebakan bunyi -teen vs -ty: pembicara menyebut $19 (nineTEEN), bukan $90 (NINEty).',
        },
      ],
      correctAnswerId: 'a',
      grammarTip: 'Waspadai kata sinyal ralat ("oh wait", "actually", "sorry") dan cocokkan kategori subjek yang ditanyakan soal.',
    },
    {
      id: 'ex-pron01-3',
      lessonId: 'pron-01',
      type: 'fill-blank',
      title: 'Konvensi Ejaan Alamat Email & Huruf Kembar',
      instruction: 'Lengkapi istilah lisan standar saat mendiktekan simbol titik pada alamat email atau URL.',
      points: 10,
      sentence: 'Please send your abstract to admissions at global hyphen institute [___] org before Friday.',
      targets: [
        {
          index: 0,
          correctAnswers: ['dot'],
          hint: 'Istilah baku bahasa Inggris untuk tanda titik (.) dalam email dan alamat situs web',
        },
      ],
      wordBank: ['dot', 'point', 'period', 'stop'],
      explanation: 'Dalam alamat email dan URL web, tanda "." selalu diucapkan "dot" (sedangkan "point" digunakan untuk angka desimal seperti 4.5).',
    },
  ],

  'pron-02': [
    {
      id: 'ex-pron02-1',
      lessonId: 'pron-02',
      type: 'multiple-choice',
      title: 'Minimal Pairs Vokal & Konsonan Kritis',
      instruction: 'Pilih analisis fonetik yang paling akurat untuk mencegah salah paham makna.',
      points: 10,
      question:
        'Manakah pasangan kata berikut yang dibedakan oleh kontras konsonan dental bersuara /ð/ vs frikatif labiodental bersuara /v/ atau alveolar /z/?',
      options: [
        {
          id: 'a',
          text: 'ship (/ʃɪp/) vs sheep (/ʃiːp/)',
          explanation: 'Pasangan ini membedakan vokal pendek /ɪ/ vs vokal panjang /iː/, bukan konsonan /ð/.',
        },
        {
          id: 'b',
          text: 'pan (/pæn/) vs fan (/fæn/)',
          explanation: 'Pasangan ini membedakan konsonan letup tak bersuara /p/ vs frikatif tak bersuara /f/.',
        },
        {
          id: 'c',
          text: 'plan (/plæn/) vs plane (/pleɪn/)',
          explanation: 'Pasangan ini membedakan vokal pendek /æ/ vs diftong /eɪ/ melalui pola Magic E.',
        },
        {
          id: 'd',
          text: 'breathe (/briːð/) vs breeze (/briːz/)',
          explanation: 'Benar! Kata kerja "breathe" berakhir dengan bunyi dental bersuara /ð/ (lidah di tepi gigi), sedangkan "breeze" berakhir dengan desis alveolar /z/.',
        },
      ],
      correctAnswerId: 'd',
      grammarTip: 'Perhatikan perbedaan noun "breath" (/breθ/, tak bersuara) vs verb "breathe" (/briːð/, bersuara) vs "breeze" (/briːz/).',
    },
    {
      id: 'ex-pron02-2',
      lessonId: 'pron-02',
      type: 'multiple-choice',
      title: 'Identifikasi Silent Letters Akademik',
      instruction: 'Pilih deret kata yang SELURUHNYA mengandung huruf bisu (silent letter).',
      points: 10,
      question: 'Kelompok kata manakah yang keempat-empatnya memiliki minimal satu huruf tertulis yang TIDAK boleh dilafalkan?',
      options: [
        {
          id: 'a',
          text: 'public, habit, member, table',
          explanation: 'Huruf b pada public, habit, member, dan table semuanya dilafalkan secara jelas.',
        },
        {
          id: 'b',
          text: 'subtle, knowledge, receipt, wrist',
          explanation: 'Tepat sekali! Huruf B bisu pada subtle (/ˈsʌt.əl/), K bisu pada knowledge (/ˈnɒl.ɪdʒ/), P bisu pada receipt (/rɪˈsiːt/), dan W bisu pada wrist (/rɪst/).',
        },
        {
          id: 'c',
          text: 'obtain, subtract, recognize, brisk',
          explanation: 'Seluruh konsonan kluster pada obtain, subtract, recognize, dan brisk wajib dibunyikan.',
        },
        {
          id: 'd',
          text: 'climate, problem, hospitable, draft',
          explanation: 'Tidak ada silent consonant pada climate, problem, hospitable, maupun draft.',
        },
      ],
      correctAnswerId: 'b',
      grammarTip: 'Hafalkan kata jebakan ejaan akademik: subtle (/ˈsʌt.əl/), debt (/det/), doubt (/daʊt/), dan receipt (/rɪˈsiːt/).',
    },
    {
      id: 'ex-pron02-3',
      lessonId: 'pron-02',
      type: 'matching',
      title: 'Pasangkan Pola Fonetik dengan Contohnya',
      instruction: 'Cocokkan kaidah pelafalan bahasa Inggris di kiri dengan pasangan kata yang mewakilinya di kanan.',
      points: 15,
      pairs: [
        { id: 'mp1', left: 'Kontras vokal pendek /ɪ/ vs panjang /iː/', right: 'live (/lɪv/) vs leave (/liːv/)' },
        { id: 'mp2', left: 'Transformasi vokal karena Magic E (CVC -> CVCe)', right: 'not (/nɒt/) -> note (/noʊt/)' },
        { id: 'mp3', left: 'Kontras konsonan /f/ tak bersuara vs /v/ bersuara', right: 'ferry (/ˈfer.i/) vs very (/ˈver.i/)' },
        { id: 'mp4', left: 'Gugus konsonan akhir yang wajib utuh untuk penanda jamak', right: 'tests (/tests/) & facts (/fækts/)' },
      ],
      explanation: 'Menguasai kontras vokal, Magic E, frikatif bersuara, dan gugus konsonan akhir menjaga kejelasan makna ucapan secara instan.',
    },
  ],

  'pron-03': [
    {
      id: 'ex-pron03-1',
      lessonId: 'pron-03',
      type: 'multiple-choice',
      title: 'Pergeseran Word Stress Noun vs Verb & Sufiks Akademik',
      instruction: 'Pilih pola penekanan suku kata (HURUF KAPITAL) yang 100% baku.',
      points: 10,
      question:
        'Manakah penempatan tekanan suku kata yang tepat untuk kalimat: "The sudden increase in fuel prices forced the airline to revise its economic strategy"?',
      options: [
        {
          id: 'a',
          text: 'IN-crease (noun) dan eco-NO-mic (adjective)',
          explanation: 'Benar! "Increase" di sini berfungsi sebagai kata benda ("The sudden increase") sehingga menekan suku pertama (IN-crease), dan akhiran "-ic" menarik tekanan tepat satu suku kata sebelumnya (eco-NO-mic).',
        },
        {
          id: 'b',
          text: 'in-CREASE (noun) dan E-co-no-mic (adjective)',
          explanation: 'in-CREASE adalah pola tekanan untuk kata kerja (verb), dan akhiran -ic tidak mengizinkan tekanan di suku pertama pada kata 4 suku kata ini.',
        },
        {
          id: 'c',
          text: 'IN-crease (noun) dan e-CO-no-mic (adjective)',
          explanation: 'e-CO-no-my menekan suku kata CO, tetapi ketika berubah menjadi "economic" (-ic), tekanan bergeser maju ke NO (eco-NO-mic).',
        },
        {
          id: 'd',
          text: 'in-CREASE (noun) dan eco-no-MIC (adjective)',
          explanation: 'Akhiran -ic sendiri tidak ditekan; yang ditekan adalah suku kata tepat sebelum -ic.',
        },
      ],
      correctAnswerId: 'a',
      grammarTip: 'Perhatikan pergeseran keluarga kata: e-CO-no-my -> eco-NO-mic; PHO-to-graph -> pho-TO-gra-phy -> pho-to-GRA-phic.',
    },
    {
      id: 'ex-pron03-2',
      lessonId: 'pron-03',
      type: 'multiple-choice',
      title: 'Aturan Pelafalan Akhiran -ed',
      instruction: 'Pilih kelompok kata kerja lampau yang akhiran -ed-nya dibaca /t/ TANPA menambah suku kata.',
      points: 10,
      question:
        'Pada deret kata kerja manakah seluruh akhiran "-ed" melebur menjadi bunyi konsonan /t/ tanpa tambahan suku kata /ɪd/?',
      options: [
        {
          id: 'a',
          text: 'wanted, needed, decided',
          explanation: 'Ketiganya berakhir dengan bunyi /t/ atau /d/, sehingga wajib menambah suku kata /ɪd/.',
        },
        {
          id: 'b',
          text: 'played, cleaned, arrived',
          explanation: 'Ketiganya berakhir dengan vokal atau konsonan bergetar (/n/, /v/), sehingga -ed dilafalkan /d/.',
        },
        {
          id: 'c',
          text: 'developed, researched, laughed',
          explanation: 'Tepat! Develop berakhir /p/, research berakhir /tʃ/, dan laugh berakhir /f/ (semuanya tak bergetar/unvoiced), sehingga -ed dilafalkan /t/ (/dɪˈvel.əpt/, /rɪˈsɜːrtʃt/, /lɑːft/).',
        },
        {
          id: 'd',
          text: 'started, helped, lived',
          explanation: 'Campuran tiga bunyi berbeda: started (/ɪd/), helped (/t/), dan lived (/d/).',
        },
      ],
      correctAnswerId: 'c',
      grammarTip: 'Hanya kata dasar berakhiran bunyi /t/ atau /d/ yang menambah suku kata /ɪd/. Konsonan tak bergetar (/p, k, f, s, ʃ, tʃ/) menghasilkan /t/.',
    },
    {
      id: 'ex-pron03-3',
      lessonId: 'pron-03',
      type: 'multiple-choice',
      title: 'Membedakan Weak Form "Can" vs "Can\'t" di Audio Cepat',
      instruction: 'Pilih petunjuk akustik paling andal yang membedakan modal positif dan negatif dalam percakapan asli.',
      points: 10,
      question:
        'Dalam pengumuman kampus berkecepatan normal, penutur Amerika sering menahan bunyi /t/ di ujung kata. Bagaimana cara paling akurat membedakan "Students can park here" dari "Students can\'t park here"?',
      options: [
        {
          id: 'a',
          text: 'Kata positif "can" selalu diucapkan paling keras dan paling panjang di dalam kalimat.',
          explanation: 'Sebaliknya: kecuali untuk penekanan khusus, "can" positif justru direduksi menjadi bunyi lemah /kən/.',
        },
        {
          id: 'b',
          text: 'Tidak ada perbedaan bunyi sama sekali; keduanya 100% identik secara akustik.',
          explanation: 'Salah: perbedaan tekanan kalimat dan kualitas vokal (/ə/ vs /æ/) terdengar sangat kontras.',
        },
        {
          id: 'c',
          text: 'Kata kerja utama "park" direduksi menjadi schwa pada kalimat positif.',
          explanation: 'Kata kerja utama ("park") adalah kata konten sehingga tetap ditekan jelas di kedua kalimat.',
        },
        {
          id: 'd',
          text: '"Can" positif direduksi ringan menjadi /kən/ (tekanan jatuh pada "park"), sedangkan "can\'t" negatif ditekan kuat dengan vokal penuh /kænt/.',
          explanation: 'Benar! Kata negatif selalu membawa informasi krusial sehingga ditekan kuat dengan vokal penuh /æ/ (US) atau /ɑː/ (UK), sedangkan "can" positif menyusut ke /kən/.',
        },
      ],
      correctAnswerId: 'd',
      grammarTip: 'Positif normal = weak form /kən/ + STRESSED VERB. Negatif = STRESSED /kænt/ + STRESSED VERB.',
    },
    {
      id: 'ex-pron03-4',
      lessonId: 'pron-03',
      type: 'matching',
      title: 'Klasifikasi Bunyi Akhiran -ed dan -s/-es',
      instruction: 'Pasangkan setiap kata dengan realisasi bunyi akhirannya yang tepat.',
      points: 15,
      pairs: [
        { id: 'ed1', left: 'published', right: 'Akhiran -ed berbunyi /t/ (setelah /ʃ/ tak bergetar)' },
        { id: 'ed2', left: 'measured', right: 'Akhiran -ed berbunyi /d/ (setelah bunyi bergetar)' },
        { id: 'ed3', left: 'investigated', right: 'Akhiran -ed menambah suku kata /ɪd/ (setelah /t/)' },
        { id: 'ed4', left: 'hypotheses / analyses (atau watches)', right: 'Akhiran desis menghasilkan suku kata /ɪz/ atau /iːz/' },
      ],
      explanation: 'Ketepatan melafalkan akhiran morfologis -ed dan -s/-es menjaga akurasi tata bahasa lisan sekaligus skor pelafalan.',
    },
  ],

  'pron-04': [
    {
      id: 'ex-pron04-1',
      lessonId: 'pron-04',
      type: 'multiple-choice',
      title: 'Intonasi Pragmatis Kampus (Barron\'s Rising Pitch)',
      instruction: 'Tentukan maksud tersirat pembicara kedua berdasarkan pola kalimat dan arah intonasinya.',
      points: 10,
      question:
        'Dialog Kampus:\nWoman: "I just came from the bursar\'s office, and they cleared my late registration fee."\nMan: "They waived the penalty without a petition? ↗" (intonasi naik tajam di akhir)\n\nApa maksud ucapan pria tersebut?',
      options: [
        {
          id: 'a',
          text: 'Ia memberi tahu wanita itu bahwa formulir petisi tidak lagi tersedia.',
          explanation: 'Pria itu tidak sedang memberi informasi prosedur, melainkan bereaksi terhadap kabar wanita itu.',
        },
        {
          id: 'b',
          text: 'Ia terkejut karena sebelumnya mengira denda tidak mungkin dihapus tanpa mengajukan petisi resmi.',
          explanation: 'Benar! Susunan kalimat pernyataan/pertanyaan gema dengan intonasi naik tajam (↗) mengekspresikan keterkejutan atas sesuatu yang berlawanan dengan ekspektasi.',
        },
        {
          id: 'c',
          text: 'Ia menyarankan wanita itu untuk segera membayar biaya keterlambatan.',
          explanation: 'Denda tersebut justru sudah dihapuskan ("cleared/waived").',
        },
        {
          id: 'd',
          text: 'Ia yakin bahwa kantor keuangan selalu membebaskan semua denda mahasiswa.',
          explanation: 'Jika ia sudah yakin hal itu biasa terjadi, ia tidak akan merespons dengan nada naik terkejut.',
        },
      ],
      correctAnswerId: 'b',
      grammarTip: 'Pernyataan atau echo question bernada naik (↗) dalam Listening selalu menandakan surprise / disbelief.',
    },
    {
      id: 'ex-pron04-2',
      lessonId: 'pron-04',
      type: 'multiple-choice',
      title: 'Emphatic Auxiliary Stress (Longman Skill 13)',
      instruction: 'Tentukan asumsi awal pembicara berdasarkan penekanan kata bantu modal/auxiliary.',
      points: 10,
      question:
        'Dialog Pendek:\nMan: "Raka just emailed our group the cleaned survey dataset."\nWoman: "Oh, so he DID manage to recover the corrupted file!" (penekanan kuat pada kata DID)\n\nApa yang semula diasumsikan oleh wanita tersebut?',
      options: [
        {
          id: 'a',
          text: 'Raka sejak awal tidak pernah mengalami kerusakan file.',
          explanation: 'Bertentangan dengan frasa "recover the corrupted file".',
        },
        {
          id: 'b',
          text: 'Raka akan mengirim data tersebut minggu depan.',
          explanation: 'Tidak ada rujukan jadwal minggu depan dalam penekanan kata DID.',
        },
        {
          id: 'c',
          text: 'Wanita itu sendiri yang telah memperbaiki file survei Raka.',
          explanation: 'Subjek kalimat wanita itu jelas merujuk pada keberhasilan Raka ("he DID manage").',
        },
        {
          id: 'd',
          text: 'Raka tidak akan berhasil memulihkan file yang rusak tersebut.',
          explanation: 'Tepat sekali! Penekanan kuat pada auxiliary positif "DID" membuktikan pembicara semula berasumsi sebaliknya (bahwa Raka gagal memulihkan filenya).',
        },
      ],
      correctAnswerId: 'd',
      grammarTip: 'Rumus Emphatic Stress: Stressed DO/DOES/DID/IS/HAVE positif = pembicara tadinya mengira NEGATIF.',
    },
    {
      id: 'ex-pron04-3',
      lessonId: 'pron-04',
      type: 'multiple-choice',
      title: 'Pemenggalan Thought-Group Chunking (//)',
      instruction: 'Pilih penempatan jeda mikro (//) yang paling alami untuk kefasihan berbicara.',
      points: 10,
      question:
        'Manakah pemenggalan thought-group (//) yang paling tepat menurut prinsip batas klausa dan frasa bahasa Inggris?',
      options: [
        {
          id: 'a',
          text: 'Although initial costs are high, // expanding commuter rail // significantly reduces urban emissions.',
          explanation: 'Benar! Jeda ditempatkan tepat setelah klausa konsesi pembuka dan setelah subjek gerund phrase, menjaga setiap kelompok makna tetap utuh.',
        },
        {
          id: 'b',
          text: 'Although // initial costs are // high, expanding commuter // rail significantly reduces // urban emissions.',
          explanation: 'Memutus konjungsi dari klausanya dan membelah noun phrase "commuter // rail" secara tidak alami.',
        },
        {
          id: 'c',
          text: 'Although initial // costs are high, expanding // commuter rail significantly // reduces urban // emissions.',
          explanation: 'Memisahkan adjective dari kata bendanya ("initial // costs" dan "urban // emissions"), sehingga terdengar seperti robot.',
        },
        {
          id: 'd',
          text: 'Although initial costs // are high, expanding commuter rail significantly reduces // urban // emissions.',
          explanation: 'Jeda di akhir memotong objek "urban // emissions" per kata.',
        },
      ],
      correctAnswerId: 'a',
      grammarTip: 'Jeda chunking (//) diletakkan di batas frasa/klausa, TIDAK PERNAH memisahkan artikel/adjective dari noun utamanya.',
    },
    {
      id: 'ex-pron04-4',
      lessonId: 'pron-04',
      type: 'shadowing',
      title: 'Shadowing Lab: Thought-Group Chunking & Nuclear Stress',
      instruction:
        'Dengarkan model suara, perhatikan batas jeda frasa dan kata yang ditekan, lalu rekam suaramu dengan aliran C+V linking yang mulus.',
      points: 15,
      textToShadow:
        'From an economic standpoint, investing in public transit not only eases daily congestion, but also lowers household transport costs.',
      ipaPhonetic:
        '/frəm ə-nɪ.kəˈnɒm.ɪk ˈstænd.pɔɪnt // ɪnˈves.tɪŋ ɪn ˈpʌb.lɪk ˈtræn.zɪt // nɒt ˈoʊn.li ˈiː.zɪz ˈdeɪ.li kənˈdʒes.tʃən // bət ˈɔːl.soʊ ˈloʊ.ərz ˈhaʊs.hoʊld ˈtræn.spɔːrt kɒsts/',
      translation:
        'Dari sudut pandang ekonomi, berinvestasi pada transportasi umum tidak hanya mengurai kemacetan harian, tetapi juga menekan biaya transportasi rumah tangga.',
      audioVoice: 'en-US',
      keyIntonationPoints: [
        'Sambungkan C+V pada "From_an_economic" (/frəm ə-nɪ.kəˈnɒm.ɪk/) lalu jeda tipis setelah "standpoint".',
        'Naikkan sedikit intonasi di akhir klausa pertama ("congestion ↗") sebagai sinyal kalimat belum selesai.',
        'Turunkan intonasi secara mantap di kata terakhir ("costs ↘") untuk menutup argumen dengan berwibawa.',
      ],
      tips: 'Jangan membaca kata demi kata. Bidik 4 kelompok makna utuh sesuai tanda // pada panduan IPA.',
    },
  ],

  'pron-05': [
    {
      id: 'ex-pron05-1',
      lessonId: 'pron-05',
      type: 'multiple-choice',
      title: 'Logika Pragmatis "Would You Mind + V-ing?"',
      instruction: 'Pilih respons yang sopan dan gramatikal untuk menyatakan KESEDIAAN membantu.',
      points: 10,
      question:
        'Dalam rapat proyek, rekan setimmu bertanya: "Would you mind sharing your screen while I walk everyone through the budget table?"\nJika kamu BERSEDIA membagikan layarmu sekarang juga, respons manakah yang tepat?',
      options: [
        {
          id: 'a',
          text: 'Yes, I really mind doing that.',
          explanation: 'Ini berarti "Ya, saya sangat keberatan", yang menolak permintaan tersebut.',
        },
        {
          id: 'b',
          text: 'Yes, please share it.',
          explanation: 'Tidak nyambung karena rekanmu meminta KAMU yang membagikan layar, dan "Yes" setelah "Would you mind" bermakna keberatan.',
        },
        {
          id: 'c',
          text: 'Not at all! Give me one second to pull up the file.',
          explanation: 'Sempurna! "Would you mind...?" berarti "Apakah kamu keberatan...?", sehingga jawaban positif yang menyatakan tidak keberatan adalah "Not at all!" atau "Of course not, happy to!".',
        },
        {
          id: 'd',
          text: 'Repeat please, what screen?',
          explanation: 'Kaku dan kurang santun untuk komunikasi profesional.',
        },
      ],
      correctAnswerId: 'c',
      grammarTip: '"Would you mind + V-ing?" = "Apakah Anda keberatan?". Bersedia = "Not at all!" / "No, go right ahead!".',
    },
    {
      id: 'ex-pron05-2',
      lessonId: 'pron-05',
      type: 'multiple-choice',
      title: 'Strategi Circumlocution Saat Lupa Kosakata Spesifik',
      instruction: 'Pilih tindakan terbaik saat berbicara di ruang ujian IELTS atau wawancara kerja.',
      points: 10,
      question:
        'Di tengah IELTS Speaking Part 2, kamu ingin menyebut kata "solar panels", tetapi tiba-tiba lupa kata "panels". Strategi manakah yang menjaga skor Lexical Resource dan Fluency tetap di level Band 7.0+?',
      options: [
        {
          id: 'a',
          text: 'Tetap mengalir menggunakan circumlocution: "...those flat glass plates installed on rooftops that capture sunlight and convert it into electricity."',
          explanation: 'Benar! Menjelaskan kategori benda + fungsi menggunakan relative clause ("plates that capture sunlight...") membuktikan fleksibilitas kosakata dan tata bahasa kompleks tanpa merusak kelancaran.',
        },
        {
          id: 'b',
          text: 'Berhenti diam selama 8 detik sampai kata "panels" teringat kembali.',
          explanation: 'Jeda hening panjang (language-related hesitation) langsung menurunkan skor Fluency & Coherence.',
        },
        {
          id: 'c',
          text: 'Bertanya kepada penguji: "Excuse me, what is the English word for panel surya?"',
          explanation: 'Penguji dilarang memberi tahu terjemahan kosakata kepada kandidat selama tes berlangsung.',
        },
        {
          id: 'd',
          text: 'Mengganti seluruh topik cerita dari awal agar tidak perlu menyebut benda tersebut.',
          explanation: 'Mengulang atau membatalkan alur cerita di tengah waktu membuat struktur monolog berantakan.',
        },
      ],
      correctAnswerId: 'a',
      grammarTip: 'Circumlocution formula: General Noun (device / material / policy) + relative clause (that / which + fungsi).',
    },
    {
      id: 'ex-pron05-3',
      lessonId: 'pron-05',
      type: 'multiple-choice',
      title: 'Sanggahan Diplomatis di Lingkungan Akademik & Kerja',
      instruction: 'Pilih kalimat sanggahan yang menerapkan pola "Agree in part + Softened pivot".',
      points: 10,
      question:
        'Dalam diskusi proyek, seorang anggota tim mengusulkan memangkas tahap uji pengguna (user testing) demi mengejar tanggal rilis. Bagaimana cara menyanggah usulan tersebut secara profesional?',
      options: [
        {
          id: 'a',
          text: 'Skipping user testing is reckless and will ruin our product launch.',
          explanation: 'Terlalu konfrontatif dan menyerang secara emosional.',
        },
        {
          id: 'b',
          text: 'I see the advantage of hitting our target date, though I\'m slightly hesitant about launching before we validate the checkout flow with real users.',
          explanation: 'Tepat! Mengapresiasi tujuan lawan bicara terlebih dahulu, lalu menyampaikan risiko spesifik dengan pelembut diplomatis ("slightly hesitant about").',
        },
        {
          id: 'c',
          text: 'Sorry, sorry, maybe I am wrong, I don\'t know.',
          explanation: 'Terlalu merendahkan diri dan gagal menyampaikan substansi keberatan teknis.',
        },
        {
          id: 'd',
          text: 'No, we will never agree to that plan.',
          explanation: 'Menutup ruang kolaborasi tanpa argumen objektif.',
        },
      ],
      correctAnswerId: 'b',
      grammarTip: 'Gunakan pola: "I see your point / the value in X, though I\'m slightly concerned / hesitant about Y."',
    },
    {
      id: 'ex-pron05-4',
      lessonId: 'pron-05',
      type: 'fill-blank',
      title: 'Meminta Klarifikasi Ketika Audio/Ucapan Kurang Terdengar',
      instruction: 'Lengkapi ungkapan klarifikasi alami pengganti "Repeat please".',
      points: 10,
      sentence: 'Sorry, I didn\'t quite [___] the second part of your question. Could you rephrase that for me?',
      targets: [
        {
          index: 0,
          correctAnswers: ['catch', 'hear', 'get'],
          hint: 'Kata kerja idiomatis 5 huruf untuk "menangkap ucapan"',
        },
      ],
      wordBank: ['catch', 'take', 'watch', 'hold'],
      explanation: '"I didn\'t quite catch that" adalah ungkapan paling sopan dan alami ketika kamu kurang jelas mendengar ucapan lawan bicara.',
    },
  ],

  'pron-06': [
    {
      id: 'ex-pron06-1',
      lessonId: 'pron-06',
      type: 'multiple-choice',
      title: 'Pergeseran Register Personal ke Masyarakat Abstrak (IELTS Part 3)',
      instruction: 'Pilih respons yang paling memenuhi kriteria Band 7.5+ untuk pertanyaan diskusi abstrak.',
      points: 10,
      question:
        'Penguji IELTS Speaking Part 3 bertanya: "Why do many young professionals today change jobs more frequently than their parents\' generation?"\nRespons pembuka manakah yang menunjukkan register analitis dan hedging tingkat lanjut?',
      options: [
        {
          id: 'a',
          text: 'Because I changed my job twice last year when my boss gave me too much overtime, and my cousin did the same thing.',
          explanation: 'Terjebak pada anekdot pribadi ("I, my cousin") alih-alih menganalisis fenomena generasi secara luas.',
        },
        {
          id: 'b',
          text: 'Every young person hates loyalty nowadays and only cares about getting rich fast.',
          explanation: 'Overgeneralisasi mutlak ("Every", "only") tanpa kehati-hatian ilmiah (hedging).',
        },
        {
          id: 'c',
          text: 'Yes, I agree that young people change jobs very often today.',
          explanation: 'Hanya membeo kalimat pertanyaan (1 kalimat pendek) tanpa menjelaskan alasan ("Why").',
        },
        {
          id: 'd',
          text: 'From an economic standpoint, this shift appears to be driven largely by slower internal wage growth and the disappearance of traditional lifetime pension schemes.',
          explanation: 'Benar! Memakai disciplinary framing ("From an economic standpoint"), subjek abstrak, hedging ("appears to be driven largely by"), dan dua alasan struktural yang tajam.',
        },
      ],
      correctAnswerId: 'd',
      grammarTip: 'Di IELTS Part 3, buka jawaban dengan subjek kelompok sosial + hedging verb ("tends to", "appears to") + mekanisme sebab-akibat.',
    },
    {
      id: 'ex-pron06-2',
      lessonId: 'pron-06',
      type: 'multiple-choice',
      title: 'Struktur Pembuka Zero-Prep 45 Detik (TOEFL 2026 Take an Interview)',
      instruction: 'Pilih kalimat pembuka terbaik untuk wawancara tanpa waktu persiapan.',
      points: 10,
      question:
        'Dalam tugas TOEFL iBT 2026 Take an Interview, pewawancara bertanya: "Do you think city libraries are still worth funding in the digital era?" (Waktu jawab: 45 detik, 0 detik persiapan). Pembuka manakah yang paling efektif?',
      options: [
        {
          id: 'a',
          text: 'Thank you for asking me this very interesting question about whether city libraries in the digital era are still worth funding or not.',
          explanation: 'Membuang 10 detik berharga hanya untuk mengulang kata-kata dari pertanyaan soal tanpa menyampaikan klaim apa pun.',
        },
        {
          id: 'b',
          text: 'Well, libraries have books, and the internet also has many e-books, so both of them are quite useful in different ways.',
          explanation: 'Mengambang tanpa posisi tegas (no clear claim) sehingga sulit dikembangkan dalam sisa 35 detik.',
        },
        {
          id: 'c',
          text: 'I strongly believe public libraries remain essential investments because they provide free study infrastructure and digital access that low-income residents cannot afford at home.',
          explanation: 'Tepat sekali! Langsung mengunci Direct Claim + "because" + 2 alasan inti dalam 8 detik pertama, siap diikuti 1 contoh konkret.',
        },
        {
          id: 'd',
          text: 'When I was seven years old, my mother took me to a small wooden library near my elementary school every Sunday morning.',
          explanation: 'Membuka dengan narasi masa kecil yang panjang berisiko kehabisan waktu sebelum menjawab inti kebijakan pendanaan di era digital.',
        },
      ],
      correctAnswerId: 'c',
      grammarTip: 'Zero-Prep Interview Rule: Kalimat pertama wajib memuat [Clear Stance] + because + [Core Reason].',
    },
    {
      id: 'ex-pron06-3',
      lessonId: 'pron-06',
      type: 'multiple-choice',
      title: 'Menyusun Konsesi & Sanggahan Lisan (Concession + Counter-Point)',
      instruction: 'Pilih kalimat yang menggabungkan pengakuan sisi lawan dan argumen utama secara koheren.',
      points: 10,
      question:
        'Manakah kalimat lisan yang menggunakan struktur konsesi (concession) dengan tata bahasa dan kohesi yang akurat?',
      options: [
        {
          id: 'a',
          text: 'Despite remote work saves commuting time, but it can weaken informal mentorship.',
          explanation: 'Dua kesalahan struktural: "Despite" diikuti klausa penuh tanpa "the fact that", dan digandakan dengan "but".',
        },
        {
          id: 'b',
          text: 'Admittedly, remote schedules save hours of daily commuting; nonetheless, early-career employees still benefit immensely from in-person mentorship.',
          explanation: 'Benar! Pasangan "Admittedly..., nonetheless..." mengakui keunggulan kerja jarak jauh secara adil sebelum menegaskan argumen utama.',
        },
        {
          id: 'c',
          text: 'Although remote work saves commuting time, however employees need mentorship.',
          explanation: 'Kesalahan klasik bahasa Indonesia ("Walaupun... tetapi..."): "Although" tidak boleh dipasangkan dengan "however" atau "but" pada induk kalimat yang sama.',
        },
        {
          id: 'd',
          text: 'On the other hand remote work is flexible, on the other hand offices build teamwork.',
          explanation: 'Pasangan yang baku adalah "On the one hand... On the other hand...", bukan mengulang "On the other hand" dua kali.',
        },
      ],
      correctAnswerId: 'b',
      grammarTip: 'Jangan pernah menggabungkan "Although/Even though" dengan "but/however" dalam satu kalimat. Gunakan "Although X, Y" atau "Admittedly, X; nonetheless, Y."',
    },
    {
      id: 'ex-pron06-4',
      lessonId: 'pron-06',
      type: 'shadowing',
      title: 'Shadowing Lab: Konsesi Akademik & Hedging Lisan C1',
      instruction:
        'Latih intonasi berwibawa untuk diskusi IELTS Part 3 & TOEFL Interview: tekan kata kontras "Admittedly" dan "nonetheless" dengan jeda terukur.',
      points: 15,
      textToShadow:
        'Admittedly, automating routine tasks can displace entry-level roles in the short term; nonetheless, historical evidence suggests that technological shifts ultimately generate higher-skilled employment.',
      ipaPhonetic:
        '/ədˈmɪt.ɪd.li // ˈɔː.tə.meɪ.tɪŋ ruːˈtiːn tɑːsks // kən dɪsˈpleɪs ˈen.tri ˈlev.əl roʊlz ɪn ðə ʃɔːrt tɜːrm // ˌnʌn.ðəˈles // hɪˈstɒr.ɪ.kəl ˈev.ɪ.dəns səˈdʒests // ðət ˌtek.nəˈlɒdʒ.ɪ.kəl ʃɪfts // ˈʌl.tɪ.mət.li ˈdʒen.ə.reɪt ˈhaɪ.ər skɪld ɪmˈplɔɪ.mənt/',
      translation:
        'Memang, mengotomatisasi tugas-tugas rutin dapat menggeser peran tingkat pemula dalam jangka pendek; namun demikian, bukti historis menunjukkan bahwa pergeseran teknologi pada akhirnya menciptakan lapangan kerja berketerampilan lebih tinggi.',
      audioVoice: 'en-GB',
      keyIntonationPoints: [
        'Beri nada turun-naik reflektif pada "Admittedly" diikuti jeda koma singkat.',
        'Tekan kontras waktu "SHORT term" sebelum beralih ke "NONEtheless".',
        'Reduksi kata bantu "can" menjadi /kən/ dan konjungsi "that" menjadi /ðət/ agar klausa panjang terdengar cair.',
      ],
      tips: 'Rasakan kontras antara konsesi yang tenang di paruh pertama dan simpulan berbasis bukti yang mantap di paruh kedua.',
    },
  ],
};
