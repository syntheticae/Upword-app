import type { DialogueSegment } from "../services/speech";
import { convertIeltsRawToBand, convertToefl2026ToDualScore } from "../lib/examScoring";

export interface ListeningQuestion {
  id: string;
  questionNumber: number;
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  skillTag: string;
  transcriptSegmentIndex: number;
}

export interface ListeningTrack {
  id: string;
  examStyle: "ielts" | "toefl";
  sectionBadge: string;
  title: string;
  subtitle: string;
  cefrLevel: string;
  tone: "c-rose" | "c-dune" | "c-mauve" | "c-graphite" | "c-crimson";
  estimatedMinutes: number;
  formatLabel: string;
  segments: DialogueSegment[];
  keyVocabulary: Array<{ term: string; meaningId: string }>;
  questions: ListeningQuestion[];
}

export const LISTENING_TRACKS: ListeningTrack[] = [
  {
    "id": "listen-ielts-sec1",
    "examStyle": "ielts",
    "sectionBadge": "IELTS Section 1",
    "title": "Campus Accommodation & Shuttle Registration",
    "subtitle": "Dialog registrasi asrama mahasiswa: jebakan koreksi angka, jadwal shuttle, dan biaya deposit.",
    "cefrLevel": "A2 - B1",
    "tone": "c-rose",
    "estimatedMinutes": 5,
    "formatLabel": "Dialog 2 Pembicara",
    "segments": [
      {
        "speaker": "Housing Officer (UK)",
        "role": "A",
        "lang": "en-GB",
        "pitch": 0.94,
        "rate": 0.95,
        "text": "Good morning, University Housing Office. How can I help you today?"
      },
      {
        "speaker": "Nadia (Student)",
        "role": "B",
        "lang": "en-US",
        "pitch": 1.1,
        "rate": 0.97,
        "text": "Hi! I am a new postgraduate student arriving on September fourteenth, and I would like to confirm my room booking at Maple Hall."
      },
      {
        "speaker": "Housing Officer (UK)",
        "role": "A",
        "lang": "en-GB",
        "pitch": 0.94,
        "rate": 0.95,
        "text": "Let me check our system. Maple Hall is currently undergoing roof renovations until October, so we upgraded all postgraduate bookings to Cedar Wing at no extra charge."
      },
      {
        "speaker": "Nadia (Student)",
        "role": "B",
        "lang": "en-US",
        "pitch": 1.1,
        "rate": 0.97,
        "text": "Oh, Cedar Wing sounds great! What is the weekly rent? I read online it was one hundred and sixty pounds."
      },
      {
        "speaker": "Housing Officer (UK)",
        "role": "A",
        "lang": "en-GB",
        "pitch": 0.94,
        "rate": 0.94,
        "text": "That was last semester's rate. This autumn, a standard studio is one hundred and seventy-five pounds per week, and that includes high-speed fiber internet and heating, though laundry tokens cost three pounds per wash."
      },
      {
        "speaker": "Nadia (Student)",
        "role": "B",
        "lang": "en-US",
        "pitch": 1.1,
        "rate": 0.97,
        "text": "Understood. And how do I get to the Science Faculty in the mornings? Is there a campus shuttle?"
      },
      {
        "speaker": "Housing Officer (UK)",
        "role": "A",
        "lang": "en-GB",
        "pitch": 0.94,
        "rate": 0.94,
        "text": "Yes, Shuttle Route B leaves right outside Cedar Wing every fifteen minutes starting at seven thirty AM. Just remember to collect your smart ID card at Building Four before Thursday afternoon, because the card desk closes on Fridays."
      }
    ],
    "keyVocabulary": [
      {
        "term": "undergoing renovations",
        "meaningId": "sedang menjalani perbaikan/renovasi"
      },
      {
        "term": "at no extra charge",
        "meaningId": "tanpa biaya tambahan"
      },
      {
        "term": "postgraduate student",
        "meaningId": "mahasiswa pascasarjana (S2/S3)"
      }
    ],
    "questions": [
      {
        "id": "ls1-q1",
        "questionNumber": 1,
        "prompt": "Which residence building will Nadia actually stay in this semester?",
        "options": [
          "Cedar Wing",
          "Maple Hall",
          "Building Four",
          "Science Faculty Annex"
        ],
        "correctAnswer": "Cedar Wing",
        "explanation": "Jebakan distractor klasik Section 1: Nadia awalnya memesan Maple Hall, tetapi petugas mengoreksi bahwa Maple Hall sedang renovasi atap sehingga dipindahkan ke Cedar Wing.",
        "skillTag": "Distractor & Self-Correction",
        "transcriptSegmentIndex": 2
      },
      {
        "id": "ls1-q2",
        "questionNumber": 2,
        "prompt": "How much is the current weekly rent for Nadia's room?",
        "options": [
          "£178 per week",
          "£175 per week",
          "£165 per week",
          "£160 per week"
        ],
        "correctAnswer": "£175 per week",
        "explanation": "£160 adalah tarif semester lalu ('last semester's rate'). Tarif musim gugur ini adalah £175 per minggu.",
        "skillTag": "Numbers & Rate Correction",
        "transcriptSegmentIndex": 4
      },
      {
        "id": "ls1-q3",
        "questionNumber": 3,
        "prompt": "Which amenity is NOT included in the weekly rent?",
        "options": [
          "Laundry washes",
          "High-speed fiber internet",
          "Room heating",
          "Upgraded studio access"
        ],
        "correctAnswer": "Laundry washes",
        "explanation": "Petugas menyatakan internet dan pemanas sudah termasuk, namun 'laundry tokens cost three pounds per wash'.",
        "skillTag": "Negative Detail",
        "transcriptSegmentIndex": 4
      },
      {
        "id": "ls1-q4",
        "questionNumber": 4,
        "prompt": "How frequently does Shuttle Route B depart from Cedar Wing?",
        "options": [
          "Once per hour",
          "Every 30 minutes",
          "Every 15 minutes",
          "Every 10 minutes"
        ],
        "correctAnswer": "Every 15 minutes",
        "explanation": "Petugas menyebutkan: 'Shuttle Route B leaves right outside Cedar Wing every fifteen minutes starting at seven thirty AM.'",
        "skillTag": "Schedule Scanning",
        "transcriptSegmentIndex": 6
      },
      {
        "id": "ls1-q5",
        "questionNumber": 5,
        "prompt": "Why must Nadia pick up her smart ID card before Thursday afternoon?",
        "options": [
          "Cedar Wing locks its main gate on Thursday.",
          "Postgraduate registration expires on Wednesday.",
          "The shuttle stops running on Fridays.",
          "The card desk is closed on Fridays."
        ],
        "correctAnswer": "The card desk is closed on Fridays.",
        "explanation": "Kalimat terakhir menjelaskan alasan batas waktu Kamis sore: 'because the card desk closes on Fridays.'",
        "skillTag": "Reason & Deadline",
        "transcriptSegmentIndex": 6
      }
    ]
  },
  {
    "id": "listen-ielts-sec2",
    "examStyle": "ielts",
    "sectionBadge": "IELTS Section 2",
    "title": "Orientation Tour: Botanical Conservatory & Seed Vault",
    "subtitle": "Monolog pemandu wisata kampus: tata letak ruangan, aturan suhu, dan tur arsip benih.",
    "cefrLevel": "B1",
    "tone": "c-dune",
    "estimatedMinutes": 5,
    "formatLabel": "Monolog Informasi",
    "segments": [
      {
        "speaker": "Conservatory Guide (UK)",
        "role": "A",
        "lang": "en-GB",
        "pitch": 0.96,
        "rate": 0.94,
        "text": "Welcome everyone to the National Botanical Conservatory! Before you explore our glasshouses, I would like to highlight three key zones and a few updated visitor guidelines."
      },
      {
        "speaker": "Conservatory Guide (UK)",
        "role": "A",
        "lang": "en-GB",
        "pitch": 0.96,
        "rate": 0.94,
        "text": "Directly behind the reception desk is the Cloud Forest Dome, which houses rare montane orchids collected from Sumatra and Borneo. Because we mist the air every twenty minutes, please keep camera lenses covered when the silver bell chimes."
      },
      {
        "speaker": "Conservatory Guide (UK)",
        "role": "A",
        "lang": "en-GB",
        "pitch": 0.96,
        "rate": 0.94,
        "text": "To the east of the main courtyard lies the Heritage Seed Vault. Previously, visitors could enter the cold storage gallery on weekends, but starting this month, public tours run exclusively on Tuesday and Thursday mornings at ten o'clock, capped at twelve guests per group."
      },
      {
        "speaker": "Conservatory Guide (UK)",
        "role": "A",
        "lang": "en-GB",
        "pitch": 0.96,
        "rate": 0.94,
        "text": "Finally, if you are looking for refreshments, our Glasshouse Cafe overlooks the lotus pond on the west terrace. Bottled water is permitted inside the domes, yet outside food and tripods must be stored in the complimentary lockers near the entrance."
      }
    ],
    "keyVocabulary": [
      {
        "term": "capped at twelve guests",
        "meaningId": "dibatasi maksimal dua belas pengunjung"
      },
      {
        "term": "complimentary lockers",
        "meaningId": "loker penitipan gratis"
      },
      {
        "term": "montane orchids",
        "meaningId": "anggrek pegunungan"
      }
    ],
    "questions": [
      {
        "id": "ls2-q1",
        "questionNumber": 1,
        "prompt": "Where is the Cloud Forest Dome located?",
        "options": [
          "Next to the outdoor car park",
          "On the west terrace near the pond",
          "Directly behind the reception desk",
          "To the east of the main courtyard"
        ],
        "correctAnswer": "Directly behind the reception desk",
        "explanation": "Pemandu menyatakan lokasi Cloud Forest Dome berada tepat di belakang meja resepsionis ('Directly behind the reception desk').",
        "skillTag": "Spatial Location",
        "transcriptSegmentIndex": 1
      },
      {
        "id": "ls2-q2",
        "questionNumber": 2,
        "prompt": "What does the silver bell chime warn visitors about?",
        "options": [
          "Lunch service has started at the cafe.",
          "The conservatory is closing in ten minutes.",
          "Automatic misting is about to spray water inside the dome.",
          "A guided seed vault tour is departing."
        ],
        "correctAnswer": "Automatic misting is about to spray water inside the dome.",
        "explanation": "Bunyi bel perak menandakan penyemprotan kabut tiap 20 menit sehingga lensa kamera sebaiknya ditutup.",
        "skillTag": "Cause & Instruction",
        "transcriptSegmentIndex": 1
      },
      {
        "id": "ls2-q3",
        "questionNumber": 3,
        "prompt": "When are public tours of the Heritage Seed Vault currently held?",
        "options": [
          "Tuesday and Thursday mornings at 10:00",
          "Only on the first Friday of each month",
          "Daily at noon without booking",
          "Every Saturday and Sunday afternoon"
        ],
        "correctAnswer": "Tuesday and Thursday mornings at 10:00",
        "explanation": "Akhir pekan adalah jadwal lama ('Previously...'). Mulai bulan ini tur publik hanya hari Selasa dan Kamis pukul 10 pagi.",
        "skillTag": "Policy Update Trap",
        "transcriptSegmentIndex": 2
      },
      {
        "id": "ls2-q4",
        "questionNumber": 4,
        "prompt": "What is the maximum group size for a Seed Vault tour?",
        "options": [
          "20 guests",
          "25 guests",
          "8 guests",
          "12 guests"
        ],
        "correctAnswer": "12 guests",
        "explanation": "Ungkapan 'capped at twelve guests per group' berarti batas maksimal 12 peserta.",
        "skillTag": "Numerical Limit",
        "transcriptSegmentIndex": 2
      },
      {
        "id": "ls2-q5",
        "questionNumber": 5,
        "prompt": "Which item are visitors ALLOWED to bring inside the glass domes?",
        "options": [
          "Large backpacks",
          "Bottled water",
          "Outside sandwiches",
          "Camera tripods"
        ],
        "correctAnswer": "Bottled water",
        "explanation": "Segmen terakhir: 'Bottled water is permitted inside the domes, yet outside food and tripods must be stored in the complimentary lockers.'",
        "skillTag": "Permitted vs Prohibited",
        "transcriptSegmentIndex": 3
      }
    ]
  },
  {
    "id": "listen-ielts-sec3",
    "examStyle": "ielts",
    "sectionBadge": "IELTS Section 3",
    "title": "Academic Discussion: Coastal Microplastics Fieldwork",
    "subtitle": "Diskusi mahasiswa dan dosen pembimbing: evaluasi metodologi sampel pantai dan revisi laporan.",
    "cefrLevel": "B2",
    "tone": "c-mauve",
    "estimatedMinutes": 6,
    "formatLabel": "Diskusi Akademis",
    "segments": [
      {
        "speaker": "Dr. Patel (Supervisor)",
        "role": "A",
        "lang": "en-GB",
        "pitch": 0.92,
        "rate": 0.95,
        "text": "Raka, thanks for sending over your draft methodology on coastal microplastic density. Your literature review on textile fibers is remarkably thorough, though I have two concerns about the sampling sites."
      },
      {
        "speaker": "Raka (Student)",
        "role": "B",
        "lang": "en-US",
        "pitch": 1.06,
        "rate": 0.97,
        "text": "Thanks, Dr. Patel. I originally planned to collect sand from six beaches, but because of the monsoon tide, I thought three sheltered bays would give cleaner data."
      },
      {
        "speaker": "Dr. Patel (Supervisor)",
        "role": "A",
        "lang": "en-GB",
        "pitch": 0.92,
        "rate": 0.95,
        "text": "Selecting only sheltered bays introduces a serious sampling bias. Sheltered coves trap lighter plastic fragments differently from exposed beaches. You need at least two exposed shorelines for a balanced comparison."
      },
      {
        "speaker": "Raka (Student)",
        "role": "B",
        "lang": "en-US",
        "pitch": 1.06,
        "rate": 0.97,
        "text": "That makes sense. Should I also switch from visual microscope counting to infrared spectroscopy to identify the polymer types?"
      },
      {
        "speaker": "Dr. Patel (Supervisor)",
        "role": "A",
        "lang": "en-GB",
        "pitch": 0.92,
        "rate": 0.95,
        "text": "Infrared spectroscopy is ideal, yes, but the chemistry lab's machine is fully booked for three weeks. Keep visual counting for the full batch, and run spectroscopy only on a ten-percent subsample to validate your accuracy."
      },
      {
        "speaker": "Raka (Student)",
        "role": "B",
        "lang": "en-US",
        "pitch": 1.06,
        "rate": 0.97,
        "text": "Brilliant compromise! That keeps me on track for the mid-November submission deadline."
      }
    ],
    "keyVocabulary": [
      {
        "term": "sampling bias",
        "meaningId": "bias pengambilan sampel penelitian"
      },
      {
        "term": "validate your accuracy",
        "meaningId": "memvalidasi tingkat akurasi data"
      },
      {
        "term": "ten-percent subsample",
        "meaningId": "subsampel sepuluh persen"
      }
    ],
    "questions": [
      {
        "id": "ls3-q1",
        "questionNumber": 1,
        "prompt": "What part of Raka's draft does Dr. Patel praise initially?",
        "options": [
          "The selection of sheltered bays",
          "The infrared spectroscopy charts",
          "The statistical software code",
          "The literature review on textile fibers"
        ],
        "correctAnswer": "The literature review on textile fibers",
        "explanation": "Dr. Patel memuji: 'Your literature review on textile fibers is remarkably thorough.'",
        "skillTag": "Speaker Attitude",
        "transcriptSegmentIndex": 0
      },
      {
        "id": "ls3-q2",
        "questionNumber": 2,
        "prompt": "Why does Dr. Patel object to sampling ONLY sheltered bays?",
        "options": [
          "Sand in sheltered bays damages microscopes.",
          "It creates sampling bias because sheltered coves trap plastic differently than exposed beaches.",
          "Sheltered bays are legally closed during monsoon season.",
          "Three bays are too expensive to reach by boat."
        ],
        "correctAnswer": "It creates sampling bias because sheltered coves trap plastic differently than exposed beaches.",
        "explanation": "Teluk terlindung memerangkap fragmen plastik ringan secara berbeda dari pantai terbuka sehingga menimbulkan sampling bias.",
        "skillTag": "Methodological Critique",
        "transcriptSegmentIndex": 2
      },
      {
        "id": "ls3-q3",
        "questionNumber": 3,
        "prompt": "What prevents Raka from running infrared spectroscopy on ALL of his samples?",
        "options": [
          "The chemistry lab's spectroscopy machine is fully booked for three weeks.",
          "Spectroscopy cannot detect synthetic polymers.",
          "He does not know how to operate the software.",
          "Dr. Patel believes spectroscopy is less reliable than eye counting."
        ],
        "correctAnswer": "The chemistry lab's spectroscopy machine is fully booked for three weeks.",
        "explanation": "Alat spektroskopi di lab kimia sudah penuh dipesan selama tiga minggu ke depan.",
        "skillTag": "Constraint Identification",
        "transcriptSegmentIndex": 4
      },
      {
        "id": "ls3-q4",
        "questionNumber": 4,
        "prompt": "What final strategy do Dr. Patel and Raka agree on for polymer identification?",
        "options": [
          "Skip polymer identification in the final report",
          "Ask another university to process all six beaches",
          "Use visual counting for all samples plus spectroscopy on a 10% subsample",
          "Abandon visual counting completely and delay graduation"
        ],
        "correctAnswer": "Use visual counting for all samples plus spectroscopy on a 10% subsample",
        "explanation": "Kompromi yang disepakati: visual counting untuk seluruh batch dan spektroskopi pada subsampel 10% untuk validasi.",
        "skillTag": "Decision & Agreement",
        "transcriptSegmentIndex": 4
      },
      {
        "id": "ls3-q5",
        "questionNumber": 5,
        "prompt": "When is Raka's project submission deadline?",
        "options": [
          "Early October",
          "Mid-November",
          "Late December",
          "Next January"
        ],
        "correctAnswer": "Mid-November",
        "explanation": "Raka menutup diskusi dengan menyebut: 'keeps me on track for the mid-November submission deadline.'",
        "skillTag": "Timeline Detail",
        "transcriptSegmentIndex": 5
      }
    ]
  },
  {
    "id": "listen-ielts-sec4",
    "examStyle": "ielts",
    "sectionBadge": "IELTS Section 4",
    "title": "University Lecture: Maritime Trade Pidgins & Creoles",
    "subtitle": "Kuliah linguistik akademis C1: evolusi bahasa dagang pelabuhan menjadi bahasa kreol lengkap.",
    "cefrLevel": "C1",
    "tone": "c-graphite",
    "estimatedMinutes": 6,
    "formatLabel": "Kuliah Akademis",
    "segments": [
      {
        "speaker": "Prof. Henderson (UK)",
        "role": "A",
        "lang": "en-GB",
        "pitch": 0.9,
        "rate": 0.93,
        "text": "Today's sociolinguistics lecture examines how maritime trade networks historically gave rise to entirely new grammatical systems, specifically pidgins and creoles."
      },
      {
        "speaker": "Prof. Henderson (UK)",
        "role": "A",
        "lang": "en-GB",
        "pitch": 0.9,
        "rate": 0.93,
        "text": "A pidgin emerges when two or more linguistic groups with no shared tongue interact repeatedly for practical trade. Crucially, a pidgin is nobody's native language. It streamlines morphology by stripping away irregular verb conjugations and relies on a compact vocabulary drawn mainly from the economically dominant language, known as the lexifier."
      },
      {
        "speaker": "Prof. Henderson (UK)",
        "role": "A",
        "lang": "en-GB",
        "pitch": 0.9,
        "rate": 0.93,
        "text": "A dramatic transformation occurs when children grow up hearing a pidgin as their primary community language. Within a single generation, those children expand its vocabulary and invent systematic tense, aspect, and relative-clause markers. Linguists call this fully nativized language a creole."
      },
      {
        "speaker": "Prof. Henderson (UK)",
        "role": "A",
        "lang": "en-GB",
        "pitch": 0.9,
        "rate": 0.93,
        "text": "For decades, misconceptions dismissed creoles as broken dialects. However, modern syntactic research proves the exact opposite: creole grammars exhibit strict internal regularity and reveal universal cognitive blueprints for how the human brain organizes complex clauses."
      }
    ],
    "keyVocabulary": [
      {
        "term": "lexifier",
        "meaningId": "bahasa sumber utama kosakata pada pidgin"
      },
      {
        "term": "streamlines morphology",
        "meaningId": "menyederhanakan bentuk imbuhan/konjugasi kata"
      },
      {
        "term": "nativized language",
        "meaningId": "bahasa yang telah menjadi bahasa ibu generasi baru"
      }
    ],
    "questions": [
      {
        "id": "ls4-q1",
        "questionNumber": 1,
        "prompt": "What defining characteristic separates a pidgin from a creole?",
        "options": [
          "A creole is only used in written shipping contracts.",
          "A pidgin is invented intentionally by university professors.",
          "A pidgin has far more irregular verb tenses than a creole.",
          "A pidgin is never spoken as anyone's native first language."
        ],
        "correctAnswer": "A pidgin is never spoken as anyone's native first language.",
        "explanation": "Dosen menegaskan: 'Crucially, a pidgin is nobody's native language', sedangkan kreol memiliki penutur asli (anak-anak).",
        "skillTag": "Core Distinction",
        "transcriptSegmentIndex": 1
      },
      {
        "id": "ls4-q2",
        "questionNumber": 2,
        "prompt": "In linguistics, what does the term 'lexifier' refer to?",
        "options": [
          "The economically dominant language supplying most of a pidgin's vocabulary",
          "A dictionary printed in colonial ports",
          "A grammatical rule removing all adjectives",
          "The child who invents new relative clauses"
        ],
        "correctAnswer": "The economically dominant language supplying most of a pidgin's vocabulary",
        "explanation": "Segmen 2: 'a compact vocabulary drawn mainly from the economically dominant language, known as the lexifier.'",
        "skillTag": "Academic Terminology",
        "transcriptSegmentIndex": 1
      },
      {
        "id": "ls4-q3",
        "questionNumber": 3,
        "prompt": "How quickly can a pidgin evolve into a fully structured creole?",
        "options": [
          "Only after government schooling mandates it",
          "Over five hundred years",
          "Within two trading voyages",
          "Within a single generation of children"
        ],
        "correctAnswer": "Within a single generation of children",
        "explanation": "Segmen 3: 'Within a single generation, those children expand its vocabulary and invent systematic tense, aspect, and relative-clause markers.'",
        "skillTag": "Process & Timeline",
        "transcriptSegmentIndex": 2
      },
      {
        "id": "ls4-q4",
        "questionNumber": 4,
        "prompt": "How do pidgins typically handle irregular verb conjugations?",
        "options": [
          "They borrow Latin conjugations.",
          "They strip them away to streamline morphology.",
          "They replace verbs entirely with hand gestures.",
          "They multiply them to show social status."
        ],
        "correctAnswer": "They strip them away to streamline morphology.",
        "explanation": "Pidgin menyederhanakan morfologi dengan membuang konjugasi kata kerja tidak beraturan.",
        "skillTag": "Linguistic Mechanism",
        "transcriptSegmentIndex": 1
      },
      {
        "id": "ls4-q5",
        "questionNumber": 5,
        "prompt": "Why do modern linguists study creole syntax according to the lecturer?",
        "options": [
          "Because creoles contain zero grammatical rules",
          "To replace standardized English in international trade",
          "Because they reveal universal cognitive patterns of how human brains build grammar",
          "To prove they are broken historical dialects"
        ],
        "correctAnswer": "Because they reveal universal cognitive patterns of how human brains build grammar",
        "explanation": "Segmen 4 menolak mitos lama dan menyebut tata bahasa kreol menyingkap cetak biru kognitif universal otak manusia.",
        "skillTag": "Lecturer Conclusion",
        "transcriptSegmentIndex": 3
      }
    ]
  },
  {
    "id": "listen-toefl-conv",
    "examStyle": "toefl",
    "sectionBadge": "TOEFL Conversation",
    "title": "Campus Office: Lab Schedule Conflict & Grant Extension",
    "subtitle": "Percakapan kampus khas TOEFL iBT: masalah bentrok jadwal praktikum dan syarat perpanjangan hibah.",
    "cefrLevel": "B2",
    "tone": "c-crimson",
    "estimatedMinutes": 5,
    "formatLabel": "TOEFL Campus Dialogue",
    "segments": [
      {
        "speaker": "Student (US)",
        "role": "B",
        "lang": "en-US",
        "pitch": 1.08,
        "rate": 0.96,
        "text": "Excuse me, Ms. Alvarez? I am hoping you can help me resolve a scheduling conflict before registration closes at five."
      },
      {
        "speaker": "Department Coordinator (US)",
        "role": "A",
        "lang": "en-US",
        "pitch": 0.95,
        "rate": 0.95,
        "text": "Sure, Daniel. Let me pull up your transcript. Ah, I see you are trying to enroll in Advanced Robotics Lab, which overlaps with your required Statistics seminar on Wednesdays."
      },
      {
        "speaker": "Student (US)",
        "role": "B",
        "lang": "en-US",
        "pitch": 1.08,
        "rate": 0.96,
        "text": "Exactly. And I really need the robotics lab this term because my undergraduate research grant requires me to test a prototype sensor before April."
      },
      {
        "speaker": "Department Coordinator (US)",
        "role": "A",
        "lang": "en-US",
        "pitch": 0.95,
        "rate": 0.95,
        "text": "Well, the Wednesday robotics section is full anyway, but Professor Kim just opened a Friday morning lab section that has not appeared on the online portal yet. Wait... have you completed the circuit safety workshop?"
      },
      {
        "speaker": "Student (US)",
        "role": "B",
        "lang": "en-US",
        "pitch": 1.08,
        "rate": 0.96,
        "text": "Not yet, I signed up for next Monday's session."
      },
      {
        "speaker": "Department Coordinator (US)",
        "role": "A",
        "lang": "en-US",
        "pitch": 0.95,
        "rate": 0.95,
        "text": "Good thing I asked! I can reserve a provisional seat in Friday's lab for you right now, provided you email me your signed safety certificate by Tuesday noon. Otherwise the system automatically drops your spot."
      }
    ],
    "keyVocabulary": [
      {
        "term": "provisional seat",
        "meaningId": "kursi cadangan sementara (bersyarat)"
      },
      {
        "term": "scheduling conflict",
        "meaningId": "bentrok jadwal kelas"
      },
      {
        "term": "provided you email me",
        "meaningId": "dengan syarat kamu mengirim email kepadaku"
      }
    ],
    "questions": [
      {
        "id": "ls5-q1",
        "questionNumber": 1,
        "prompt": "Why does Daniel visit Ms. Alvarez's office?",
        "options": [
          "To request extra funding for a new laptop",
          "To drop out of the undergraduate robotics program",
          "To fix a class schedule overlap affecting his research grant timeline",
          "To complain about his Statistics grade"
        ],
        "correctAnswer": "To fix a class schedule overlap affecting his research grant timeline",
        "explanation": "Main Problem TOEFL: Daniel punya bentrok jadwal antara Robotics Lab dan Statistics padahal hibahnya menuntut uji prototipe sebelum April.",
        "skillTag": "Gist / Main Purpose",
        "transcriptSegmentIndex": 1
      },
      {
        "id": "ls5-q2",
        "questionNumber": 2,
        "prompt": "Why wasn't Daniel aware of the Friday morning robotics lab section?",
        "options": [
          "It was just opened and has not yet appeared on the online portal.",
          "It takes place off campus.",
          "It is restricted to PhD students only.",
          "It was cancelled due to low enrollment."
        ],
        "correctAnswer": "It was just opened and has not yet appeared on the online portal.",
        "explanation": "Koordinator menjelaskan sesi Jumat pagi baru dibuka Prof. Kim dan belum tayang di portal daring.",
        "skillTag": "Specific Detail",
        "transcriptSegmentIndex": 3
      },
      {
        "id": "ls5-q3",
        "questionNumber": 3,
        "prompt": "What does Ms. Alvarez imply when she says, 'Good thing I asked!'?",
        "options": [
          "She forgot to attend the safety workshop herself.",
          "Daniel already completed the workshop last year.",
          "The safety workshop is no longer required this semester.",
          "Daniel might have lost his lab seat without realizing the safety workshop was mandatory."
        ],
        "correctAnswer": "Daniel might have lost his lab seat without realizing the safety workshop was mandatory.",
        "explanation": "Pragmatic Understanding: jika koordinator tidak bertanya, kursi Daniel akan otomatis dihapus sistem karena sertifikat keselamatan wajib.",
        "skillTag": "Pragmatic Inference",
        "transcriptSegmentIndex": 5
      },
      {
        "id": "ls5-q4",
        "questionNumber": 4,
        "prompt": "What must Daniel do by Tuesday noon to keep his Friday lab seat?",
        "options": [
          "Pay an extra registration fee online",
          "Email his signed safety workshop certificate to Ms. Alvarez",
          "Drop the Wednesday Statistics seminar",
          "Submit his finished prototype sensor"
        ],
        "correctAnswer": "Email his signed safety workshop certificate to Ms. Alvarez",
        "explanation": "Syarat mutlak ('provided you email me your signed safety certificate by Tuesday noon').",
        "skillTag": "Required Action",
        "transcriptSegmentIndex": 5
      },
      {
        "id": "ls5-q5",
        "questionNumber": 5,
        "prompt": "What happens if Daniel misses the Tuesday noon deadline?",
        "options": [
          "The registration system automatically drops his provisional spot.",
          "Professor Kim extends the deadline to April.",
          "He gets a warning email with no penalty.",
          "He is moved back to the Wednesday lab."
        ],
        "correctAnswer": "The registration system automatically drops his provisional spot.",
        "explanation": "Kalimat terakhir: 'Otherwise the system automatically drops your spot.'",
        "skillTag": "Consequence",
        "transcriptSegmentIndex": 5
      }
    ]
  },
  {
    "id": "listen-toefl-lect",
    "examStyle": "toefl",
    "sectionBadge": "TOEFL Lecture",
    "title": "Earth Science Lecture: Direct Lithium Extraction from Geothermal Brine",
    "subtitle": "Kuliah geokimia TOEFL iBT: perbandingan tambang litium konvensional vs ekstraksi brine panas bumi.",
    "cefrLevel": "C1",
    "tone": "c-dune",
    "estimatedMinutes": 6,
    "formatLabel": "TOEFL Academic Lecture",
    "segments": [
      {
        "speaker": "Prof. Miller (US)",
        "role": "A",
        "lang": "en-US",
        "pitch": 0.91,
        "rate": 0.94,
        "text": "As global demand for electric vehicle batteries skyrockets, geologists are re-examining how we source lithium. Conventionally, lithium comes either from hard-rock mining, which consumes vast fossil energy, or from arid salt flats, where mineral brine sits in enormous open evaporation ponds for up to eighteen months."
      },
      {
        "speaker": "Prof. Miller (US)",
        "role": "A",
        "lang": "en-US",
        "pitch": 0.91,
        "rate": 0.94,
        "text": "While evaporation ponds are inexpensive, they deplete scarce desert groundwater and take over a year to yield marketable metal. That is why engineers are turning toward Direct Lithium Extraction, or DLE, paired with existing geothermal power plants."
      },
      {
        "speaker": "Prof. Miller (US)",
        "role": "A",
        "lang": "en-US",
        "pitch": 0.91,
        "rate": 0.94,
        "text": "Here is how the closed-loop process works: superheated, mineral-rich brine is pumped from deep underground to spin electricity turbines. Before the cooled water is reinjected back into the reservoir, it passes through selective sorbent beads that capture lithium ions in a matter of hours rather than months."
      },
      {
        "speaker": "Prof. Miller (US)",
        "role": "A",
        "lang": "en-US",
        "pitch": 0.91,
        "rate": 0.94,
        "text": "Now, before you assume DLE is a miracle cure, consider the engineering bottleneck: geothermal brine is loaded with corrosive silica and heavy metals that rapidly clog those sorbent beads. Scaling DLE economically depends on designing affordable pre-filtration membranes that withstand extreme subterranean chemistry."
      }
    ],
    "keyVocabulary": [
      {
        "term": "closed-loop process",
        "meaningId": "proses siklus tertutup (air dikembalikan ke bawah tanah)"
      },
      {
        "term": "selective sorbent beads",
        "meaningId": "butiran penyerap selektif khusus ion litium"
      },
      {
        "term": "engineering bottleneck",
        "meaningId": "hambatan teknis utama dalam skala industri"
      }
    ],
    "questions": [
      {
        "id": "ls6-q1",
        "questionNumber": 1,
        "prompt": "What is the main topic of the professor's lecture?",
        "options": [
          "Advantages and technical challenges of extracting lithium from geothermal brine",
          "The history of desert agriculture in South America",
          "How to repair electric vehicle battery chargers",
          "Why geothermal power plants should be shut down"
        ],
        "correctAnswer": "Advantages and technical challenges of extracting lithium from geothermal brine",
        "explanation": "Gist-Content TOEFL: kuliah membandingkan metode lama lalu menjelaskan cara kerja DLE panas bumi beserta hambatan teknis utamanya.",
        "skillTag": "Main Idea",
        "transcriptSegmentIndex": 1
      },
      {
        "id": "ls6-q2",
        "questionNumber": 2,
        "prompt": "What TWO drawbacks of traditional open evaporation ponds does the professor mention?",
        "options": [
          "They require burning coal and produce loud noise.",
          "They only operate in freezing climates and produce zero lithium.",
          "They explode frequently and require deep-sea submersibles.",
          "They take up to 18 months and deplete scarce desert groundwater."
        ],
        "correctAnswer": "They take up to 18 months and deplete scarce desert groundwater.",
        "explanation": "Segmen 1 & 2 menyebut proses penguapan memakan waktu hingga 18 bulan dan menguras air tanah gurun yang langka.",
        "skillTag": "Comparison Detail",
        "transcriptSegmentIndex": 1
      },
      {
        "id": "ls6-q3",
        "questionNumber": 3,
        "prompt": "In the closed-loop geothermal DLE process, what happens to the brine AFTER lithium ions are captured?",
        "options": [
          "It is dumped into open evaporation ponds.",
          "It is shipped to hard-rock mines.",
          "It is reinjected back into the underground reservoir.",
          "It is bottled as commercial mineral water."
        ],
        "correctAnswer": "It is reinjected back into the underground reservoir.",
        "explanation": "Segmen 3: air brine melewati butiran penyerap litium sebelum diinjeksikan kembali ke reservoir bawah tanah.",
        "skillTag": "Process Sequence",
        "transcriptSegmentIndex": 2
      },
      {
        "id": "ls6-q4",
        "questionNumber": 4,
        "prompt": "What technical obstacle currently slows down large-scale adoption of geothermal DLE?",
        "options": [
          "Absence of lithium ions in underground brine",
          "Corrosive silica and heavy metals clogging the selective sorbent beads",
          "Lack of global demand for lithium batteries",
          "Inability of geothermal steam to spin turbines"
        ],
        "correctAnswer": "Corrosive silica and heavy metals clogging the selective sorbent beads",
        "explanation": "Segmen 4 menyebut 'engineering bottleneck': silika korosif dan logam berat menyumbat butiran penyerap (sorbent beads).",
        "skillTag": "Problem Identification",
        "transcriptSegmentIndex": 3
      },
      {
        "id": "ls6-q5",
        "questionNumber": 5,
        "prompt": "What is the professor's attitude toward Direct Lithium Extraction?",
        "options": [
          "Uninterested in its environmental benefits",
          "Completely dismissive and pessimistic",
          "Cautiously optimistic, recognizing both its speed and filtration hurdles",
          "Convinced it has zero engineering obstacles left"
        ],
        "correctAnswer": "Cautiously optimistic, recognizing both its speed and filtration hurdles",
        "explanation": "Speaker Attitude: profesor menyoroti keunggulan kecepatan & ramah air, lalu mengingatkan secara realistis bahwa itu bukan 'miracle cure' tanpa pre-filtrasi.",
        "skillTag": "Speaker Attitude",
        "transcriptSegmentIndex": 3
      }
    ]
  }
];

// shortcut: Current listening studio tracks ship 6 short offline Neural MP3 clips; full 30-minute
// multi-accent audio packs belong on Cloudflare R2 with commercially licensed neural TTS once ready.
export function estimateListeningBand(
  correct: number,
  total: number,
  style: "ielts" | "toefl",
): string {
  if (style === "toefl") {
    const dual = convertToefl2026ToDualScore(correct, total);
    return `TOEFL Listening Band ${dual.band1to6.toFixed(1)} / Transisi ${dual.legacyScore120}/120`;
  }
  const band = convertIeltsRawToBand(correct, total, "listening");
  return `IELTS Listening Band ${band.toFixed(1)}`;
}
