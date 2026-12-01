export type GradedCefrLevel = "Pra-A1" | "A1" | "A2" | "B1" | "B2" | "C1";

export interface GradedComprehensionQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctAnswer: string;
  explanation: string;
}

export interface GradedInputPassage {
  id: string;
  title: string;
  cefr: GradedCefrLevel;
  wordCount: number;
  topicTag: string;
  targetGrammarNote: string;
  text: string;
  keyChunks: Array<{ chunk: string; meaningId: string }>;
  comprehensionQuestions: [GradedComprehensionQuestion, GradedComprehensionQuestion];
  productionCloze: {
    promptWithBlank: string;
    answer: string;
    hintId: string;
  };
}

export const GRADED_INPUT_PASSAGES: GradedInputPassage[] = [
  {
    "id": "gi-01",
    "title": "My Morning Desk and Daily Time",
    "cefr": "Pra-A1",
    "wordCount": 74,
    "topicTag": "Waktu & Benda Harian",
    "targetGrammarNote": "Perhatikan urutan Adjective + Noun (blue notebook, warm tea) dan penyebutan jam (at six thirty).",
    "text": "Hello! My name is Tari. I wake up at six thirty every morning. On my small wooden desk, I have a blue notebook, two black pens, and a white cup of warm tea. My green backpack is next to the chair. At seven fifteen, I check my daily schedule and read three short pages in English. The morning air is cool and quiet. Short daily practice makes a big difference.",
    "keyChunks": [
      {
        "chunk": "wake up at",
        "meaningId": "bangun tidur pada pukul"
      },
      {
        "chunk": "next to",
        "meaningId": "di sebelah"
      },
      {
        "chunk": "daily schedule",
        "meaningId": "jadwal harian"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "gi-01-q1",
        "question": "What time does Tari wake up every morning?",
        "options": [
          "At six thirty",
          "At six o'clock",
          "At seven fifteen",
          "At eight thirty"
        ],
        "correctAnswer": "At six thirty",
        "explanation": "Teks menyebut jelas: 'I wake up at six thirty every morning.'"
      },
      {
        "id": "gi-01-q2",
        "question": "Which object is next to the chair?",
        "options": [
          "Two black pens",
          "Her green backpack",
          "A white cup",
          "A blue notebook"
        ],
        "correctAnswer": "Her green backpack",
        "explanation": "Kalimat keempat menyatakan: 'My green backpack is next to the chair.'"
      }
    ],
    "productionCloze": {
      "promptWithBlank": "On my small wooden desk, I have a ___ notebook.",
      "answer": "blue",
      "hintId": "Kata sifat warna diletakkan sebelum kata benda 'notebook'."
    }
  },
  {
    "id": "gi-02",
    "title": "Meet Raka at the Design Studio",
    "cefr": "A1",
    "wordCount": 84,
    "topicTag": "Perkenalan & To Be",
    "targetGrammarNote": "Perhatikan pemisahan kalimat nominal (I am from Malang, She is friendly) vs kalimat verbal (I work, we drink).",
    "text": "Hi, I am Raka. I come from Malang, and I am a junior graphic designer. My studio is in South Jakarta. It is bright, clean, and very comfortable. My coworker Dina is a project manager. She is patient and always ready to help new staff. Every weekday, I arrive at nine, open my laptop, and check client messages. At lunch, we eat warm soup and talk about our weekend plans. I enjoy my work here.",
    "keyChunks": [
      {
        "chunk": "come from",
        "meaningId": "berasal dari"
      },
      {
        "chunk": "ready to help",
        "meaningId": "siap membantu"
      },
      {
        "chunk": "every weekday",
        "meaningId": "setiap hari kerja"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "gi-02-q1",
        "question": "What is Dina's job at the studio?",
        "options": [
          "Client assistant",
          "English tutor",
          "Project manager",
          "Graphic designer"
        ],
        "correctAnswer": "Project manager",
        "explanation": "Teks menyebutkan: 'My coworker Dina is a project manager.'"
      },
      {
        "id": "gi-02-q2",
        "question": "Where is Raka's studio located?",
        "options": [
          "In Malang",
          "In Central Surabaya",
          "In West Bandung",
          "In South Jakarta"
        ],
        "correctAnswer": "In South Jakarta",
        "explanation": "Kalimat ketiga menyatakan: 'My studio is in South Jakarta.'"
      }
    ],
    "productionCloze": {
      "promptWithBlank": "My coworker Dina ___ a project manager.",
      "answer": "is",
      "hintId": "Kalimat nominal profesi untuk subjek tunggal (Dina) wajib memakai To Be."
    }
  },
  {
    "id": "gi-03",
    "title": "Around My Quiet Neighborhood",
    "cefr": "A1",
    "wordCount": 92,
    "topicTag": "There is/are & Rutinitas",
    "targetGrammarNote": "Amati penggunaan There is (tunggal) vs There are (jamak) serta akhiran -s pada subjek tunggal (opens, walks).",
    "text": "My neighborhood in Yogyakarta is peaceful and green. There is a small public library at the corner of my street, and there are three cozy coffee shops nearby. Every morning, my father's friend Mr. Budi opens his bakery at six. There is always a warm smell of fresh bread outside his shop. My younger sister walks to her campus in ten minutes, and she doesn't need a motorcycle. On Sunday mornings, many neighbors jog in the park together.",
    "keyChunks": [
      {
        "chunk": "at the corner of",
        "meaningId": "di sudut jalan"
      },
      {
        "chunk": "there are three",
        "meaningId": "ada tiga (jamak)"
      },
      {
        "chunk": "fresh bread",
        "meaningId": "roti segar baru panggang"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "gi-03-q1",
        "question": "How many cozy coffee shops are near the writer's street?",
        "options": [
          "Three",
          "Four",
          "Two",
          "One"
        ],
        "correctAnswer": "Three",
        "explanation": "Teks menyatakan: 'there are three cozy coffee shops nearby.'"
      },
      {
        "id": "gi-03-q2",
        "question": "How does the writer's sister go to campus?",
        "options": [
          "She rides a motorcycle",
          "Her father drives her",
          "She walks",
          "She takes a bus"
        ],
        "correctAnswer": "She walks",
        "explanation": "Teks menyebut: 'My younger sister walks to her campus in ten minutes.'"
      }
    ],
    "productionCloze": {
      "promptWithBlank": "___ are three cozy coffee shops nearby.",
      "answer": "There",
      "hintId": "Gunakan pola keberadaan 'There are' untuk benda jamak."
    }
  },
  {
    "id": "gi-04",
    "title": "A Busy Week at the Campus Library",
    "cefr": "A1",
    "wordCount": 112,
    "topicTag": "Pertanyaan 5W1H & Present Continuous",
    "targetGrammarNote": "Bandingkan kebiasaan rutin (usually studies) dengan aksi sementara yang sedang berlangsung (is preparing, are practicing).",
    "text": "This week is very busy at the university library. Normally, Nadia studies at home after dinner, but right now she is preparing for an international exchange interview. She is sitting on the second floor with her friend Arman. They are practicing common interview questions together. 'Where do you see yourself in three years?' Arman asks calmly. Nadia smiles and answers in clear English. Nearby, two other students are recording short voice notes on their phones. Everyone is working hard because the registration closes on Friday afternoon.",
    "keyChunks": [
      {
        "chunk": "right now",
        "meaningId": "sekarang ini juga"
      },
      {
        "chunk": "prepare for",
        "meaningId": "mempersiapkan diri untuk"
      },
      {
        "chunk": "work hard",
        "meaningId": "bekerja keras"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "gi-04-q1",
        "question": "Why is Nadia studying at the library this week?",
        "options": [
          "Her house has no internet",
          "She is preparing for an exchange interview",
          "Her laptop is broken",
          "She works as a librarian"
        ],
        "correctAnswer": "She is preparing for an exchange interview",
        "explanation": "Teks menjelaskan: 'right now she is preparing for an international exchange interview.'"
      },
      {
        "id": "gi-04-q2",
        "question": "When does the registration close?",
        "options": [
          "On Wednesday night",
          "On Monday morning",
          "On Sunday evening",
          "On Friday afternoon"
        ],
        "correctAnswer": "On Friday afternoon",
        "explanation": "Kalimat terakhir menyatakan: 'the registration closes on Friday afternoon.'"
      }
    ],
    "productionCloze": {
      "promptWithBlank": "Right now, Nadia ___ preparing for an international exchange interview.",
      "answer": "is",
      "hintId": "Present Continuous untuk subjek tunggal (Nadia) wajib memakai 'is' sebelum V-ing."
    }
  },
  {
    "id": "gi-05",
    "title": "Our Rainy Weekend Trip to Dieng",
    "cefr": "A2",
    "wordCount": 126,
    "topicTag": "Past Simple & Operator Did",
    "targetGrammarNote": "Perhatikan kata kerja V2 beraturan & tak beraturan (took, woke, saw, drank) serta bentuk negatif didn't + V1.",
    "text": "Last Saturday, three university friends and I took an early train from Semarang to Wonosobo. We wanted to see the sunrise at Dieng Plateau, so we woke up at four in the morning. Unfortunately, heavy fog covered the hills, and we didn't see the bright orange sun. However, we didn't feel disappointed at all. Instead, we walked through the misty tea gardens, drank hot ginger tea at a small stall, and spoke with a local farmer about potato harvests. On the way back, we bought fresh carica fruit for our families. Even without the sunrise, the trip became our favorite memory of the year.",
    "keyChunks": [
      {
        "chunk": "on the way back",
        "meaningId": "dalam perjalanan pulang"
      },
      {
        "chunk": "not ... at all",
        "meaningId": "sama sekali tidak"
      },
      {
        "chunk": "favorite memory",
        "meaningId": "kenangan terfavorit"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "gi-05-q1",
        "question": "Why couldn't the friends see the sunrise clearly?",
        "options": [
          "Heavy fog covered the hills",
          "They missed the train",
          "They woke up too late",
          "The road was closed"
        ],
        "correctAnswer": "Heavy fog covered the hills",
        "explanation": "Teks menyatakan: 'Unfortunately, heavy fog covered the hills, and we didn't see the bright orange sun.'"
      },
      {
        "id": "gi-05-q2",
        "question": "What did they buy on the way back?",
        "options": [
          "Hot coffee",
          "Warm jackets",
          "Potato seeds",
          "Fresh carica fruit"
        ],
        "correctAnswer": "Fresh carica fruit",
        "explanation": "Teks menyebut: 'On the way back, we bought fresh carica fruit for our families.'"
      }
    ],
    "productionCloze": {
      "promptWithBlank": "However, we didn't ___ disappointed at all.",
      "answer": "feel",
      "hintId": "Setelah 'didn't', kata kerja wajib kembali ke bentuk dasar V1 (bukan V2)."
    }
  },
  {
    "id": "gi-06",
    "title": "Planning a Study Budget and Smart Shopping",
    "cefr": "A2",
    "wordCount": 134,
    "topicTag": "Going to / Will, Uncountable & Artikel",
    "targetGrammarNote": "Perhatikan perbedaan rencana (am going to), benda uncountable (advice, information, equipment), dan artikel a/an/the.",
    "text": "Next month, I am going to move to a new boarding room closer to my office. Before moving, I need a little advice from my older brother about setting a realistic monthly budget. He always gives practical information without making things complicated. On Saturday, I am going to buy essential kitchen equipment, including a rice cooker and an electric kettle. I don't need much furniture because the room already has a wooden bed and a desk. If the moving boxes feel too heavy, my cousin says he will help me carry them upstairs. Good planning saves both money and energy.",
    "keyChunks": [
      {
        "chunk": "a little advice",
        "meaningId": "sedikit saran (uncountable)"
      },
      {
        "chunk": "essential equipment",
        "meaningId": "perlengkapan penting (tanpa -s)"
      },
      {
        "chunk": "save both money and energy",
        "meaningId": "menghemat uang sekaligus tenaga"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "gi-06-q1",
        "question": "Why doesn't the writer need to buy much furniture?",
        "options": [
          "Furniture is too expensive",
          "The room already has a bed and a desk",
          "He is staying for only one week",
          "The brother gave him a sofa"
        ],
        "correctAnswer": "The room already has a bed and a desk",
        "explanation": "Teks menyebut: 'the room already has a wooden bed and a desk.'"
      },
      {
        "id": "gi-06-q2",
        "question": "Who offered to help carry heavy boxes?",
        "options": [
          "His landlord",
          "His older brother",
          "His cousin",
          "His coworker"
        ],
        "correctAnswer": "His cousin",
        "explanation": "Teks menyatakan: 'my cousin says he will help me carry them upstairs.'"
      }
    ],
    "productionCloze": {
      "promptWithBlank": "I am going to buy a rice cooker and ___ electric kettle.",
      "answer": "an",
      "hintId": "Kata 'electric' diawali bunyi vokal /ɪ/, jadi pakai artikel indefinit yang tepat."
    }
  },
  {
    "id": "gi-07",
    "title": "Three Years of Building a Reading Habit",
    "cefr": "B1",
    "wordCount": 158,
    "topicTag": "Present Perfect vs Past Simple & Preposisi",
    "targetGrammarNote": "Bedakan durasi berkelanjutan (have practiced for three years, since 2023) dengan kejadian selesai (bought in January 2023).",
    "text": "I have read English articles for twenty minutes every morning for the past three years, and this single habit has transformed my confidence. When I bought my first graded book in January 2023, I had to check a dictionary almost every line. At that stage, I felt frustrated because reading felt painfully slow. Instead of quitting, I switched to easier stories where I already knew at least ninety-five percent of the words. Since then, my reading speed has doubled, and I have learned hundreds of natural phrases in context without memorizing dry word lists. Last month, I finally finished my first full non-fiction book on behavioral psychology. Looking back, consistency on ordinary days mattered far more than rare weekend study marathons.",
    "keyChunks": [
      {
        "chunk": "for the past three years",
        "meaningId": "selama tiga tahun terakhir"
      },
      {
        "chunk": "instead of quitting",
        "meaningId": "alih-alih menyerah"
      },
      {
        "chunk": "in context",
        "meaningId": "di dalam konteks nyata"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "gi-07-q1",
        "question": "What change helped the writer overcome frustration?",
        "options": [
          "Memorizing 100 dictionary words daily",
          "Switching to easier graded stories",
          "Reading only on weekends",
          "Translating every sentence into Indonesian"
        ],
        "correctAnswer": "Switching to easier graded stories",
        "explanation": "Teks menyebut penulis beralih ke cerita bertingkat di mana ia sudah mengenal >= 95% katanya."
      },
      {
        "id": "gi-07-q2",
        "question": "What milestone did the writer achieve last month?",
        "options": [
          "Finished a full non-fiction book",
          "Moved abroad for work",
          "Passed IELTS Band 8.5",
          "Started teaching English"
        ],
        "correctAnswer": "Finished a full non-fiction book",
        "explanation": "Teks menyebut: 'Last month, I finally finished my first full non-fiction book on behavioral psychology.'"
      }
    ],
    "productionCloze": {
      "promptWithBlank": "Since then, my reading speed ___ doubled.",
      "answer": "has",
      "hintId": "Penanda 'Since then' memicu Present Perfect (has + V3) untuk subjek tunggal."
    }
  },
  {
    "id": "gi-08",
    "title": "The Delayed Flight and a Helpful Stranger",
    "cefr": "B1",
    "wordCount": 164,
    "topicTag": "Past Continuous & Modal Deduction",
    "targetGrammarNote": "Perhatikan latar belakang Past Continuous (was charging, were announcing) yang disela aksi Past Simple + modal must have / should have.",
    "text": "Last November, I was waiting at Gate 12 in Singapore while heavy tropical rain was delaying several evening flights. My phone battery was dropping quickly, so I was searching for an empty power outlet when an airport staff member announced a sudden gate change. In the rush, I left my boarding pass holder on the metal bench. Five minutes later, while I was walking toward Gate 24, a friendly traveler tapped my shoulder and handed it back to me. I must have dropped it right when I stood up. I should have checked my seat before leaving, and I felt deeply relieved. That small act of kindness reminded me that calm communication can solve stressful travel surprises much faster than panic.",
    "keyChunks": [
      {
        "chunk": "a sudden gate change",
        "meaningId": "perubahan gerbang mendadak"
      },
      {
        "chunk": "hand something back",
        "meaningId": "mengembalikan sesuatu ke tangan"
      },
      {
        "chunk": "deeply relieved",
        "meaningId": "sangat lega"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "gi-08-q1",
        "question": "What was the writer doing when the gate change was announced?",
        "options": [
          "Calling the airline hotline",
          "Sleeping on the bench",
          "Buying hot coffee",
          "Searching for a power outlet"
        ],
        "correctAnswer": "Searching for a power outlet",
        "explanation": "Teks menyatakan: 'I was searching for an empty power outlet when an airport staff member announced a sudden gate change.'"
      },
      {
        "id": "gi-08-q2",
        "question": "What lesson did the writer take from the incident?",
        "options": [
          "Avoid connecting flights",
          "Never fly in November",
          "Calm communication solves travel stress better than panic",
          "Always print three boarding passes"
        ],
        "correctAnswer": "Calm communication solves travel stress better than panic",
        "explanation": "Kalimat penutup merangkum pelajaran utama pengalaman tersebut."
      }
    ],
    "productionCloze": {
      "promptWithBlank": "I should ___ checked my seat before leaving.",
      "answer": "have",
      "hintId": "Modal perfect untuk penyesalan lampau memakai pola 'should have + V3'."
    }
  },
  {
    "id": "gi-09",
    "title": "From Passive Memorization to Active Recall",
    "cefr": "B1",
    "wordCount": 172,
    "topicTag": "Used to vs Be Used To, Comparative & Gerund",
    "targetGrammarNote": "Amati kontras used to + V1, be used to + V-ing, look forward to + V-ing, dan pola The more..., the more...",
    "text": "Two years ago, I used to highlight entire textbooks and reread my notes five times before an exam. That approach felt comfortable, yet my results were far less reliable than I expected. Then a mentor advised me to avoid rereading passively and to practice retrieving answers from memory instead. At first, testing myself without looking at options felt harder than reading summaries. Within three weeks, however, I got used to writing short recall sentences every night. The more actively I retrieved key structures, the more easily I remembered them under exam pressure. Today, I genuinely look forward to reviewing my mistake bank because every corrected error strengthens long-term retention far better than passive review ever did.",
    "keyChunks": [
      {
        "chunk": "used to highlight",
        "meaningId": "dulu terbiasa menandai"
      },
      {
        "chunk": "get used to writing",
        "meaningId": "mulai terbiasa menulis (+ V-ing)"
      },
      {
        "chunk": "long-term retention",
        "meaningId": "daya ingat jangka panjang"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "gi-09-q1",
        "question": "Why did the writer change study methods?",
        "options": [
          "Classes moved completely offline",
          "Textbooks became unavailable",
          "Passive rereading produced unreliable exam results",
          "Friends stopped sharing notes"
        ],
        "correctAnswer": "Passive rereading produced unreliable exam results",
        "explanation": "Teks menyatakan: 'my results were far less reliable than I expected.'"
      },
      {
        "id": "gi-09-q2",
        "question": "How does the writer view the mistake bank now?",
        "options": [
          "As a helpful tool that strengthens retention",
          "As only useful for beginners",
          "As something boring to avoid",
          "As slower than highlighting textbooks"
        ],
        "correctAnswer": "As a helpful tool that strengthens retention",
        "explanation": "Kalimat terakhir menjelaskan setiap kesalahan yang diperbaiki memperkuat retensi jangka panjang."
      }
    ],
    "productionCloze": {
      "promptWithBlank": "Today, I genuinely look forward to ___ my mistake bank.",
      "answer": "reviewing",
      "hintId": "Kata 'to' pada 'look forward to' adalah preposisi sehingga wajib diikuti Gerund (V-ing)."
    }
  },
  {
    "id": "gi-10",
    "title": "Why Clear Rhythm Beats a Fake Accent",
    "cefr": "B1",
    "wordCount": 179,
    "topicTag": "Participle Adjectives, Clause Boundaries & Pronoun Cases",
    "targetGrammarNote": "Perhatikan -ed vs -ing (frustrated vs frustrating), titik koma '; however,' (anti comma splice), dan pola S-V-O-C.",
    "text": "Many adult English learners feel frustrated when native speakers ask them to repeat a simple sentence. Often, learners assume their grammar is weak; however, the real barrier is usually word stress and vowel length rather than vocabulary size. Listening to flat, unstressed speech can be tiring for international listeners, even when every grammar rule is accurate. Between you and me, you do not need to imitate a Hollywood accent to sound clear and professional. Focusing on stressed syllables, crisp final consonants, and natural pausing makes your spoken English immediately understandable across global teams. When speakers slow down slightly and group words into meaningful chunks, conversations become relaxed and engaging for everyone involved.",
    "keyChunks": [
      {
        "chunk": "rather than",
        "meaningId": "daripada / alih-alih"
      },
      {
        "chunk": "between you and me",
        "meaningId": "di antara kita berdua (object pronoun)"
      },
      {
        "chunk": "meaningful chunks",
        "meaningId": "kelompok frasa yang bermakna"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "gi-10-q1",
        "question": "According to the passage, what is often the main barrier to being understood?",
        "options": [
          "Small vocabulary size",
          "Speaking too slowly",
          "Not having a Hollywood accent",
          "Word stress and vowel length"
        ],
        "correctAnswer": "Word stress and vowel length",
        "explanation": "Teks menjelaskan: 'the real barrier is usually word stress and vowel length rather than vocabulary size.'"
      },
      {
        "id": "gi-10-q2",
        "question": "What makes spoken English immediately understandable in global teams?",
        "options": [
          "Memorizing rare idioms",
          "Stressed syllables, crisp final consonants, and natural pausing",
          "Speaking as fast as possible",
          "Avoiding all contractions"
        ],
        "correctAnswer": "Stressed syllables, crisp final consonants, and natural pausing",
        "explanation": "Kalimat kelima merinci tiga kunci kejelasan bicara internasional."
      }
    ],
    "productionCloze": {
      "promptWithBlank": "Many adult English learners feel ___ when asked to repeat a sentence.",
      "answer": "frustrated",
      "hintId": "Untuk perasaan yang dialami subjek manusia, gunakan participle adjective berakhiran -ed."
    }
  },
  {
    "id": "gi-11",
    "title": "How Bus Rapid Transit Reshapes Growing Cities",
    "cefr": "B2",
    "wordCount": 208,
    "topicTag": "Advanced SVA, Prepositions vs Conjunctions & Past Perfect",
    "targetGrammarNote": "Amati Subjek Inti sebelum frasa 'of' (The efficiency of dedicated lanes is...), despite + Noun vs although + S + V, dan Past Perfect.",
    "text": "Across rapidly expanding Southeast Asian cities, the efficiency of dedicated bus corridors is attracting fresh interest from urban planners. Before Jakarta launched its first bus rapid transit line in 2004, daily commuters had struggled for decades with unpredictable travel times and worsening smog. Although underground rail networks move larger volumes of passengers, they demand enormous capital and take over a decade to build. Despite limited municipal budgets, well-managed surface bus lanes can be deployed within two years and integrated smoothly with pedestrian walkways. A wide range of operational studies indicates that reliable arrival schedules matter more to commuters than luxury seating. When boarding platforms allow level entry and prepaid fares, dwell times at busy stations drop sharply. Consequently, the number of private drivers willing to shift toward public transit grows steadily whenever service frequency stays consistent during peak hours.",
    "keyChunks": [
      {
        "chunk": "a wide range of",
        "meaningId": "beragam / berbagai macam"
      },
      {
        "chunk": "despite limited budgets",
        "meaningId": "meskipun anggaran terbatas (+ Noun)"
      },
      {
        "chunk": "the number of ... grows",
        "meaningId": "jumlah ... meningkat (+ verb tunggal)"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "gi-11-q1",
        "question": "What is a major advantage of dedicated surface bus lanes over underground rail?",
        "options": [
          "They carry more total passengers than subways",
          "They eliminate all traffic within one month",
          "They never require pedestrian walkways",
          "They can be deployed much faster with smaller budgets"
        ],
        "correctAnswer": "They can be deployed much faster with smaller budgets",
        "explanation": "Teks membandingkan biaya besar & durasi >10 tahun subway vs bus lanes dalam 2 tahun dengan anggaran terbatas."
      },
      {
        "id": "gi-11-q2",
        "question": "According to operational studies, what matters most to daily commuters?",
        "options": [
          "Reliable arrival schedules",
          "Luxury leather seating",
          "Free Wi-Fi on board",
          "Double-decker bus designs"
        ],
        "correctAnswer": "Reliable arrival schedules",
        "explanation": "Teks menyebut: 'reliable arrival schedules matter more to commuters than luxury seating.'"
      }
    ],
    "productionCloze": {
      "promptWithBlank": "___ limited municipal budgets, bus lanes can be deployed within two years.",
      "answer": "Despite",
      "hintId": "Sebelum frasa benda (limited municipal budgets) tanpa verb, gunakan preposisi kontras."
    }
  },
  {
    "id": "gi-12",
    "title": "Solar Desalination for Coastal Island Communities",
    "cefr": "B2",
    "wordCount": 215,
    "topicTag": "Passive Voice, Parallelism & Future Perfect",
    "targetGrammarNote": "Perhatikan rangkaian Passive Voice proses ilmiah (is drawn, is filtered, is stored), struktur paralel, dan Future Perfect (will have cut).",
    "text": "Fresh drinking water remains scarce on many remote archipelagic islands, especially during prolonged dry seasons. In traditional diesel-powered desalination plants, seawater is pumped through high-pressure membranes, yet fuel transport costs make clean water expensive and carbon-intensive. Today, modular solar desalination units are being installed across several eastern Indonesian coastal villages. First, raw seawater is drawn through fine intake screens and filtered to remove sand and organic particles. Next, photovoltaic panels power reverse-osmosis pumps that separate dissolved salt while recovering waste pressure to conserve electricity. The purified water is then tested automatically, stored in insulated tanks, and distributed to local clinics and schools. Not only do these compact stations lower household water bills, but they also train local technicians to monitor sensors, replace filters, and maintain batteries independently. By 2030, regional energy analysts project that solar-coupled micro-plants will have cut diesel water-shipping expenses by nearly half across participating islands.",
    "keyChunks": [
      {
        "chunk": "are being installed",
        "meaningId": "sedang dipasang (Present Continuous Passive)"
      },
      {
        "chunk": "not only do ... but also",
        "meaningId": "tidak hanya ... tetapi juga (inversi paralel)"
      },
      {
        "chunk": "will have cut",
        "meaningId": "akan sudah memangkas (Future Perfect)"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "gi-12-q1",
        "question": "Why is diesel-powered desalination problematic on remote islands?",
        "options": [
          "Membranes cannot filter tropical seawater",
          "Villages lack space for storage tanks",
          "Fuel transport makes water expensive and carbon-intensive",
          "Solar panels do not work near coasts"
        ],
        "correctAnswer": "Fuel transport makes water expensive and carbon-intensive",
        "explanation": "Kalimat kedua menyebut biaya transportasi solar membuat air mahal dan beremisi tinggi."
      },
      {
        "id": "gi-12-q2",
        "question": "What additional benefit do modular solar stations bring to villages?",
        "options": [
          "They operate without any filters",
          "They train local technicians in maintenance",
          "They export electricity to mainland cities",
          "They replace all local schools"
        ],
        "correctAnswer": "They train local technicians in maintenance",
        "explanation": "Teks menyebutkan teknisi lokal dilatih memantau sensor, mengganti filter, dan merawat baterai."
      }
    ],
    "productionCloze": {
      "promptWithBlank": "By 2030, solar micro-plants will ___ cut diesel expenses by nearly half.",
      "answer": "have",
      "hintId": "Penanda target selesai 'By 2030' memakai Future Perfect (will have + V3)."
    }
  },
  {
    "id": "gi-13",
    "title": "Campus Fellowship Inquiry and Research Guidelines",
    "cefr": "B2",
    "wordCount": 222,
    "topicTag": "Relative Clauses, Noun Clauses & Formal Email Tone",
    "targetGrammarNote": "Perhatikan Non-Defining Relative Clause (, which...), Embedded Questions tanpa inversi (whether the seminar includes...), dan register email TOEFL 2026.",
    "text": "Dear Dr. Hendra, I am writing to inquire about the Summer Sustainability Fellowship, which was announced on the graduate portal earlier this week. As a final-year environmental engineering student whose thesis investigates urban rainwater harvesting, I am eager to contribute to your field data team. Before submitting my complete portfolio next Monday, I would appreciate it if you could clarify two practical details. First, could you confirm whether international applicants who are awaiting their final transcripts may submit an official interim grade report? Second, I was wondering how many hours per week fellows are expected to spend at the coastal monitoring site, as I also serve as a part-time lab tutor on Tuesday mornings. What drew me most to this fellowship is its focus on publishing open-access guides that local municipalities can apply immediately. Thank you in advance for your time and guidance. I look forward to hearing from you. Sincerely, Bima Pratama.",
    "keyChunks": [
      {
        "chunk": "I am writing to inquire about",
        "meaningId": "saya menulis untuk menanyakan tentang"
      },
      {
        "chunk": "I would appreciate it if you could",
        "meaningId": "saya sangat menghargai bila Anda dapat"
      },
      {
        "chunk": "open-access guides",
        "meaningId": "panduan akses terbuka"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "gi-13-q1",
        "question": "What is the topic of Bima's final-year thesis?",
        "options": [
          "Urban rainwater harvesting",
          "Public bus scheduling",
          "Coastal tourism management",
          "Solar desalination"
        ],
        "correctAnswer": "Urban rainwater harvesting",
        "explanation": "Teks menyebut: 'whose thesis investigates urban rainwater harvesting'."
      },
      {
        "id": "gi-13-q2",
        "question": "Why does Bima ask about weekly hours at the coastal monitoring site?",
        "options": [
          "He has not finished his proposal yet",
          "He works as a part-time lab tutor on Tuesday mornings",
          "He prefers fully online fellowships",
          "He lives in another country"
        ],
        "correctAnswer": "He works as a part-time lab tutor on Tuesday mornings",
        "explanation": "Bima menjelaskan jadwal asisten lab paruh waktunya setiap Selasa pagi."
      }
    ],
    "productionCloze": {
      "promptWithBlank": "Could you confirm ___ applicants may submit an interim grade report?",
      "answer": "whether",
      "hintId": "Gunakan konektor formal Noun Clause untuk pertanyaan ya/tidak (apakah)."
    }
  },
  {
    "id": "gi-14",
    "title": "Mass Timber High-Rises and Carbon Architecture",
    "cefr": "C1",
    "wordCount": 256,
    "topicTag": "Conditionals, Participle Clauses, Subjunctive & Inversion",
    "targetGrammarNote": "Perhatikan Perfect Participle (Having tested...), Conditional Inversion (Were cities to adopt...), Subjunctive (insist that timber come...), dan Not only + Aux.",
    "text": "Traditional steel and concrete construction accounts for roughly fifteen percent of global carbon emissions, compelling architects to rethink structural materials for dense urban skylines. Engineered mass timber, particularly Cross-Laminated Timber (CLT), has emerged as a credible low-carbon alternative for mid- and high-rise buildings. Having tested thick laminated panels under extreme furnace heat, fire engineers demonstrated that the outer charred layer insulates the structural core predictably. Were major cities to replace even a quarter of conventional mid-rise frames with certified timber, lifecycle construction emissions would fall substantially while sequestering carbon for decades. Equally compelling is construction speed: prefabricated timber components arrive precision-milled, reducing neighborhood noise and cutting on-site assembly schedules by up to thirty percent. Nevertheless, forestry ecologists remain rightly cautious. They insist that every timber supply chain undergo independent biodiversity auditing so that urban decarbonization does not inadvertently accelerate boreal deforestation. Not only does responsible forestry protect fragile watersheds, but it also guarantees that renewable timber remains genuinely carbon-negative over a century-long horizon. Had earlier building codes permitted engineered wood sooner, sustainable high-rise districts might already have become mainstream across both Europe and Asia.",
    "keyChunks": [
      {
        "chunk": "account for roughly",
        "meaningId": "menyumbang kurang lebih sebesar"
      },
      {
        "chunk": "were cities to replace",
        "meaningId": "seandainya kota-kota mengganti (inversi Type 2)"
      },
      {
        "chunk": "insist that ... undergo",
        "meaningId": "menuntut agar ... menjalani (subjunctive V1)"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "gi-14-q1",
        "question": "How does thick Cross-Laminated Timber maintain fire resistance?",
        "options": [
          "It is only allowed in one-story buildings",
          "It contains heavy steel cores inside every panel",
          "Its outer charred layer insulates the inner structural core",
          "It is soaked in concrete before assembly"
        ],
        "correctAnswer": "Its outer charred layer insulates the inner structural core",
        "explanation": "Teks menjelaskan lapisan arang luar (outer charred layer) melindungi inti struktural secara terukur."
      },
      {
        "id": "gi-14-q2",
        "question": "What condition do forestry ecologists emphasize before scaling mass timber?",
        "options": [
          "Banning prefabricated timber components",
          "Building exclusively in boreal climates",
          "Eliminating all steel production immediately",
          "Independent biodiversity auditing of timber supply chains"
        ],
        "correctAnswer": "Independent biodiversity auditing of timber supply chains",
        "explanation": "Teks menyebut: 'They insist that every timber supply chain undergo independent biodiversity auditing.'"
      }
    ],
    "productionCloze": {
      "promptWithBlank": "Not only ___ responsible forestry protect fragile watersheds, but it also preserves carbon gains.",
      "answer": "does",
      "hintId": "Ungkapan negatif 'Not only' di awal kalimat memicu inversi Auxiliary + Subject tunggal."
    }
  },
  {
    "id": "gi-15",
    "title": "Why Spaced Retrieval Outperforms Cramming in SLA",
    "cefr": "C1",
    "wordCount": 268,
    "topicTag": "Academic Hedging, Collocations (AWL) & Cohesion",
    "targetGrammarNote": "Perhatikan hedging terukur (appear to indicate, tend to overestimate), kolokasi AWL (yield durable gains, strike a balance), dan kohesi konsesif (Admittedly... nonetheless).",
    "text": "Across four decades of cognitive psychology and second-language acquisition research, empirical trials appear to indicate a counterintuitive truth: study sessions that feel effortless rarely yield durable gains. Learners who block five hours of grammar drills into a single evening tend to overestimate their mastery because short-term familiarity masks fragile memory traces. In contrast, spacing shorter retrieval sessions across expanding intervals forces the brain to reconstruct target forms actively, a phenomenon known as desirable difficulty. Admittedly, typing answers from memory or summarizing spoken passages feels slower and produces more initial errors than clicking multiple-choice options; nonetheless, delayed post-tests consistently reveal far stronger retention weeks later. Equally vital is comprehensible input balanced with meaningful output. Vocabulary researchers note that acquiring a word family typically requires repeated encounters across diverse reading and listening contexts before learners can deploy it accurately in spontaneous writing. Consequently, high-performing language programs strive to strike a balance between explicit form focus, extensive graded reading, and timed fluency drills. Rather than chasing unrealistic thirty-day fluency promises, disciplined learners who pair spaced retrieval with honest diagnostic feedback steadily convert passive recognition into automatic academic command.",
    "keyChunks": [
      {
        "chunk": "yield durable gains",
        "meaningId": "menghasilkan peningkatan yang tahan lama"
      },
      {
        "chunk": "strike a balance between",
        "meaningId": "menjaga keseimbangan antara"
      },
      {
        "chunk": "admittedly ... nonetheless",
        "meaningId": "memang ... namun demikian"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "gi-15-q1",
        "question": "Why do learners who cram in one long session overestimate their mastery?",
        "options": [
          "Multiple-choice tests are always too easy",
          "Short-term familiarity hides fragile long-term memory traces",
          "Spaced practice takes more total hours than cramming",
          "Cognitive studies exclude adult language learners"
        ],
        "correctAnswer": "Short-term familiarity hides fragile long-term memory traces",
        "explanation": "Teks menyatakan: 'short-term familiarity masks fragile memory traces.'"
      },
      {
        "id": "gi-15-q2",
        "question": "What combination do high-performing language programs aim to balance?",
        "options": [
          "Word-for-word translation and passive rereading",
          "Thirty-day marathons without feedback",
          "Only explicit grammar memorization and mock exams",
          "Explicit form focus, extensive graded reading, and timed fluency drills"
        ],
        "correctAnswer": "Explicit form focus, extensive graded reading, and timed fluency drills",
        "explanation": "Paragraf menyimpulkan keseimbangan empat untai SLA: fokus rumus, bacaan bertingkat, dan latihan kelancaran berwaktu."
      }
    ],
    "productionCloze": {
      "promptWithBlank": "High-performing programs strive to ___ a balance between input and output.",
      "answer": "strike",
      "hintId": "Kolokasi AWL baku untuk 'menjaga keseimbangan' adalah '___ a balance'."
    }
  }
];

export function getGradedPassageById(id: string | null | undefined): GradedInputPassage | undefined {
  if (!id) return undefined;
  return GRADED_INPUT_PASSAGES.find((p) => p.id === id);
}
