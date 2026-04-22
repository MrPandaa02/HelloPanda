// Listening Lab Quizzes — v8 interactive format
// Japanese prototype: anime clips with comprehension questions
// Each quiz = embedded YouTube clip + 3-5 MCQ questions
// Option order is randomized at render time for replayability
(function(){

HP.listeningQuizzes = HP.listeningQuizzes || {jp: [], kr: []};

// ─── JAPANESE QUIZZES ───
HP.listeningQuizzes.jp = [
  {
    id: 'jp-anime-casual-1',
    title: 'Anime Casual Speech',
    theme: '🎌 Anime Japanese',
    level: 'Intermediate',
    description: 'Learn how anime characters drop formal endings',
    video_url: 'https://www.youtube.com/embed/FKad3zNPy4U?rel=0&modestbranding=1',
    questions: [
      {
        id: 'q1',
        question: 'What is the casual form of です (desu) that anime characters often use?',
        options: ['だ (da)', 'でした (deshita)', 'ます (masu)', 'ください (kudasai)'],
        correct_answer: 'だ (da)',
        hint: 'It\'s the plain/dictionary form used with friends and family.'
      },
      {
        id: 'q2',
        question: 'Which sentence ender adds a masculine, rough tone common in shounen anime?',
        options: ['ぜ (ze)', 'わ (wa)', 'の (no)', 'かしら (kashira)'],
        correct_answer: 'ぜ (ze)',
        hint: 'Think of hot-blooded protagonists shouting encouragement.'
      },
      {
        id: 'q3',
        question: 'What does お前 (omae) mean, and when is it used?',
        options: [
          '"You" — casual/rough, between close friends or as a challenge',
          '"I" — formal first-person pronoun',
          '"He/she" — respectful third-person',
          '"We" — inclusive group reference'
        ],
        correct_answer: '"You" — casual/rough, between close friends or as a challenge',
        hint: 'It\'s a second-person pronoun that carries attitude.'
      },
      {
        id: 'q4',
        question: 'In anime, what does dropping the を (wo) particle usually signal?',
        options: [
          'Casual, fast speech — common in everyday conversation',
          'Formal business language',
          'Ancient or classical Japanese',
          'A grammatical error that sounds wrong'
        ],
        correct_answer: 'Casual, fast speech — common in everyday conversation',
        hint: 'Native speakers drop particles constantly in relaxed contexts.'
      }
    ]
  },
  {
    id: 'jp-anime-vs-real',
    title: 'Anime vs Real Japanese',
    theme: '🎭 Reality Check',
    level: 'Intermediate',
    description: 'Spot the difference between anime speech and real-life Japanese',
    video_url: 'https://www.youtube.com/embed/1kqPBaiwmLY?rel=0&modestbranding=1',
    questions: [
      {
        id: 'q1',
        question: 'Which phrase from anime would sound strange if you used it in real life?',
        options: [
          '貴様! (kisama!) — "You scoundrel!"',
          'おはよう (ohayou) — "Good morning"',
          'ありがとう (arigatou) — "Thank you"',
          'すみません (sumimasen) — "Excuse me"'
        ],
        correct_answer: '貴様! (kisama!) — "You scoundrel!"',
        hint: 'It\'s extremely confrontational and basically only exists in fiction now.'
      },
      {
        id: 'q2',
        question: 'What\'s a major difference between anime dialogue and everyday Japanese?',
        options: [
          'Anime uses exaggerated emotions and pronouns rarely heard in real life',
          'Anime uses only polite keigo at all times',
          'Anime avoids particles to save time',
          'Anime uses English words constantly'
        ],
        correct_answer: 'Anime uses exaggerated emotions and pronouns rarely heard in real life',
        hint: 'Think about how characters scream attack names or use dramatic phrases.'
      },
      {
        id: 'q3',
        question: 'Which first-person pronoun is safe for a male learner to use in real conversations?',
        options: ['僕 (boku) or 私 (watashi)', '俺様 (oresama)', 'わし (washi)', '某 (soregashi)'],
        correct_answer: '僕 (boku) or 私 (watashi)',
        hint: '僕 is casual-friendly, 私 is neutral-formal — both work in daily life.'
      }
    ]
  },
  {
    id: 'jp-anime-onomatopoeia',
    title: 'Anime Sound Effects',
    theme: '💥 Onomatopoeia',
    level: 'Beginner-Intermediate',
    description: 'Decode the giant SFX that appear across anime panels',
    video_url: 'https://www.youtube.com/embed/B9bVEW7AMXY?rel=0&modestbranding=1',
    questions: [
      {
        id: 'q1',
        question: 'What does ドキドキ (doki doki) represent?',
        options: [
          'A pounding heartbeat — nervousness or excitement',
          'Heavy rain falling',
          'Someone knocking on a door',
          'Loud thunder in the distance'
        ],
        correct_answer: 'A pounding heartbeat — nervousness or excitement',
        hint: 'You\'ll see it during romantic or tense scenes.'
      },
      {
        id: 'q2',
        question: 'What does キラキラ (kira kira) describe?',
        options: [
          'Something sparkling or shining brightly',
          'A character crying loudly',
          'A door slamming shut',
          'Fast running footsteps'
        ],
        correct_answer: 'Something sparkling or shining brightly',
        hint: 'Stars, jewelry, sparkly eyes — anything that glitters.'
      },
      {
        id: 'q3',
        question: 'Japanese onomatopoeia is split into two main categories. What are they?',
        options: [
          '擬音語 (giongo) — actual sounds, and 擬態語 (gitaigo) — states/feelings',
          'Nouns and verbs',
          'Past and present',
          'Polite and casual'
        ],
        correct_answer: '擬音語 (giongo) — actual sounds, and 擬態語 (gitaigo) — states/feelings',
        hint: 'One captures sounds you can hear, the other captures things you can\'t.'
      },
      {
        id: 'q4',
        question: 'What does ペコペコ (peko peko) mean?',
        options: [
          'Very hungry (or bowing repeatedly)',
          'Very sleepy',
          'Very angry',
          'Very cold'
        ],
        correct_answer: 'Very hungry (or bowing repeatedly)',
        hint: 'Your stomach is empty and maybe making noise.'
      }
    ]
  },
  {
    id: 'jp-ghibli-gentle',
    title: 'Ghibli Gentle Speech',
    theme: '🍃 Soft Japanese',
    level: 'Beginner-Intermediate',
    description: 'The soft, natural Japanese of Ghibli films',
    video_url: 'https://www.youtube.com/embed/dq1gJVdxjEw?rel=0&modestbranding=1',
    questions: [
      {
        id: 'q1',
        question: 'Ghibli films often use which speech style?',
        options: [
          'Natural, everyday Japanese that sounds close to real life',
          'Extreme keigo business speech',
          'Old samurai-era Japanese only',
          'English mixed with Japanese'
        ],
        correct_answer: 'Natural, everyday Japanese that sounds close to real life',
        hint: 'Miyazaki is famous for grounding even fantasy in realistic dialogue.'
      },
      {
        id: 'q2',
        question: 'What does ね (ne) at the end of a sentence do?',
        options: [
          'Seeks agreement or softens the statement — like "right?" or "you know?"',
          'Makes the sentence a strict command',
          'Makes the sentence past tense',
          'Makes the sentence a question only'
        ],
        correct_answer: 'Seeks agreement or softens the statement — like "right?" or "you know?"',
        hint: 'It\'s a sentence-ending particle that builds connection.'
      },
      {
        id: 'q3',
        question: 'Which Ghibli phrase is a common gentle greeting?',
        options: [
          'こんにちは (konnichiwa) — "Hello / Good afternoon"',
          '死ね (shine) — "Die!"',
          'ふざけるな (fuzakeruna) — "Don\'t mess with me!"',
          'やかましい (yakamashii) — "Shut up!"'
        ],
        correct_answer: 'こんにちは (konnichiwa) — "Hello / Good afternoon"',
        hint: 'The one everyone learns on day 1.'
      }
    ]
  },
  {
    id: 'jp-reallife-cafe',
    title: 'Café Conversations',
    theme: '☕ Real Life',
    level: 'Beginner',
    description: 'Practice ordering and chatting in a real Japanese café',
    video_url: 'https://www.youtube.com/embed/R0vC-0XoB2E?rel=0&modestbranding=1',
    questions: [
      {
        id: 'q1',
        question: 'How do you politely ask for something at a café?',
        options: [
          '〜をお願いします (~ wo onegai shimasu) — "~ please"',
          '〜をくれ (~ wo kure) — commanding form',
          '〜だ (~ da) — casual declarative',
          '〜かよ (~ ka yo) — rough question'
        ],
        correct_answer: '〜をお願いします (~ wo onegai shimasu) — "~ please"',
        hint: 'Onegai shimasu is the go-to polite request phrase.'
      },
      {
        id: 'q2',
        question: 'What does いらっしゃいませ (irasshaimase) mean?',
        options: [
          '"Welcome!" — said by staff when you enter a shop',
          '"Goodbye" — said when leaving',
          '"Thank you" — said after payment',
          '"Please wait" — said when busy'
        ],
        correct_answer: '"Welcome!" — said by staff when you enter a shop',
        hint: 'You hear it the moment you walk through the door.'
      },
      {
        id: 'q3',
        question: 'How do you say "I\'ll have the coffee, please"?',
        options: [
          'コーヒーをお願いします (koohii wo onegai shimasu)',
          'コーヒーでした (koohii deshita)',
          'コーヒーがいる (koohii ga iru)',
          'コーヒーじゃない (koohii janai)'
        ],
        correct_answer: 'コーヒーをお願いします (koohii wo onegai shimasu)',
        hint: 'Use the polite request pattern from question 1.'
      }
    ]
  }
];

// ─── KOREAN QUIZZES (placeholder — will be built next session) ───
HP.listeningQuizzes.kr = [];

})();
