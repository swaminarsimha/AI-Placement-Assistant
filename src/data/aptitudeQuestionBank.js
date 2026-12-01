/**
 * Authoritative Centralized Aptitude Question Bank
 * 
 * Contains verified questions with Category, Topic, Difficulty, Options, Correct Answer Index, and Explanations.
 */

export const APTITUDE_QUESTION_BANK = [
  // ==========================================
  // QUANTITATIVE APTITUDE
  // ==========================================
  // --- Easy ---
  {
    id: "quant-e-1",
    category: "Quantitative",
    topic: "Time, Speed & Distance",
    difficulty: "Easy",
    question: "A train running at the speed of 60 km/hr crosses a pole in 9 seconds. What is the length of the train?",
    options: ["120 metres", "180 metres", "150 metres", "324 metres"],
    correctAnswer: 2,
    explanation: "Speed in m/s = 60 * (5/18) = 50/3 m/s. Length of train = Speed * Time = (50/3) * 9 = 150 metres."
  },
  {
    id: "quant-e-2",
    category: "Quantitative",
    topic: "Percentages",
    difficulty: "Easy",
    question: "What is 20% of 250?",
    options: ["40", "45", "50", "60"],
    correctAnswer: 2,
    explanation: "20% of 250 = (20 / 100) * 250 = 50."
  },
  {
    id: "quant-e-3",
    category: "Quantitative",
    topic: "Profit & Loss",
    difficulty: "Easy",
    question: "An item purchased for Rs. 500 is sold for Rs. 600. What is the profit percentage?",
    options: ["15%", "20%", "25%", "30%"],
    correctAnswer: 1,
    explanation: "Profit = 600 - 500 = Rs. 100. Profit % = (100 / 500) * 100 = 20%."
  },
  // --- Medium ---
  {
    id: "quant-m-1",
    category: "Quantitative",
    topic: "Time, Speed & Distance",
    difficulty: "Medium",
    question: "If a person walks at 14 km/hr instead of 10 km/hr, he would have walked 20 km more. The actual distance travelled by him is:",
    options: ["50 km", "56 km", "70 km", "80 km"],
    correctAnswer: 0,
    explanation: "Let actual distance be x km. x/10 = (x + 20)/14 => 14x = 10x + 200 => 4x = 200 => x = 50 km."
  },
  {
    id: "quant-m-2",
    category: "Quantitative",
    topic: "Interest & Compound Interest",
    difficulty: "Medium",
    question: "A sum of money at simple interest amounts to Rs. 815 in 3 years and to Rs. 854 in 4 years. The sum is:",
    options: ["Rs. 650", "Rs. 690", "Rs. 698", "Rs. 700"],
    correctAnswer: 2,
    explanation: "S.I. for 1 year = Rs. (854 - 815) = Rs. 39. S.I. for 3 years = Rs. (39 * 3) = Rs. 117. Principal = Rs. (815 - 117) = Rs. 698."
  },
  {
    id: "quant-m-3",
    category: "Quantitative",
    topic: "Averages",
    difficulty: "Medium",
    question: "The average of 5 consecutive odd numbers is 27. What is the highest number?",
    options: ["29", "31", "33", "35"],
    correctAnswer: 1,
    explanation: "Let the consecutive odd numbers be x-4, x-2, x, x+2, x+4. Sum = 5x. Average = x = 27. Highest number = x + 4 = 31."
  },
  // --- Hard ---
  {
    id: "quant-h-1",
    category: "Quantitative",
    topic: "Permutations & Combinations",
    difficulty: "Hard",
    question: "In how many different ways can the letters of the word 'LEADING' be arranged such that vowels always come together?",
    options: ["360", "480", "720", "5040"],
    correctAnswer: 2,
    explanation: "Vowels in LEADING are E, A, I (3 vowels). Treat them as 1 unit. Total units = 4 consonants + 1 unit = 5 units. Arranged in 5! = 120 ways. 3 vowels arranged in 3! = 6 ways. Total = 120 * 6 = 720 ways."
  },
  {
    id: "quant-h-2",
    category: "Quantitative",
    topic: "Probability",
    difficulty: "Hard",
    question: "Two dice are tossed. What is the probability that the total score is a prime number?",
    options: ["1/3", "5/12", "7/12", "1/2"],
    correctAnswer: 1,
    explanation: "Total outcomes = 36. Prime sums possible: 2, 3, 5, 7, 11. Pairs giving these sums = 1 (for 2) + 2 (for 3) + 4 (for 5) + 6 (for 7) + 2 (for 11) = 15 pairs. Probability = 15/36 = 5/12."
  },

  // ==========================================
  // LOGICAL REASONING
  // ==========================================
  // --- Easy ---
  {
    id: "logic-e-1",
    category: "Logical Reasoning",
    topic: "Series & Patterns",
    difficulty: "Easy",
    question: "Look at this series: 2, 1, (1/2), (1/4), ... What number should come next?",
    options: ["1/3", "1/8", "2/8", "1/16"],
    correctAnswer: 1,
    explanation: "This is a simple division series; each number is one-half of the previous number. 1/4 ÷ 2 = 1/8."
  },
  {
    id: "logic-e-2",
    category: "Logical Reasoning",
    topic: "Odd Man Out",
    difficulty: "Easy",
    question: "Find the odd man out: 3, 5, 11, 14, 17, 21",
    options: ["21", "17", "14", "11"],
    correctAnswer: 2,
    explanation: "14 is an even composite number while others are odd prime numbers."
  },
  // --- Medium ---
  {
    id: "logic-m-1",
    category: "Logical Reasoning",
    topic: "Coding-Decoding",
    difficulty: "Medium",
    question: "In a certain code language, 'COMPUTER' is written as 'RFUVQNPC'. How is 'MEDICINE' written in that code?",
    options: ["EOJDEJFM", "EOJDJEFM", "MFEDJCOE", "MFEJDCOE"],
    correctAnswer: 1,
    explanation: "The first and last letters remain at positions, and middle letters are reversed and incremented by 1."
  },
  {
    id: "logic-m-2",
    category: "Logical Reasoning",
    topic: "Blood Relations",
    difficulty: "Medium",
    question: "Pointing to a photograph of a boy Suresh said, 'He is the son of the only son of my mother.' How is Suresh related to that boy?",
    options: ["Brother", "Uncle", "Cousin", "Father"],
    correctAnswer: 3,
    explanation: "The only son of Suresh's mother is Suresh himself. So the boy is Suresh's son."
  },
  // --- Hard ---
  {
    id: "logic-h-1",
    category: "Logical Reasoning",
    topic: "Syllogisms",
    difficulty: "Hard",
    question: "Statements: All bags are handles. All handles are clips. Conclusions: I. All bags are clips. II. All clips are bags.",
    options: ["Only I follows", "Only II follows", "Either I or II follows", "Neither I nor II follows"],
    correctAnswer: 0,
    explanation: "Since Bags ⊂ Handles ⊂ Clips, all Bags are definitely Clips (Conclusion I follows), but not all Clips are necessarily Bags."
  },
  {
    id: "logic-h-2",
    category: "Logical Reasoning",
    topic: "Seating Arrangement",
    difficulty: "Hard",
    question: "Six persons A, B, C, D, E, and F are sitting in a circle facing the center. B is between D and C. A is between E and C. F is to the right of D. Who is sitting to the immediate left of B?",
    options: ["C", "D", "E", "A"],
    correctAnswer: 1,
    explanation: "Tracing the circle clockwise facing center: F, D, B, C, A, E. Immediate left of B facing inside is D."
  },

  // ==========================================
  // VERBAL ABILITY
  // ==========================================
  // --- Easy ---
  {
    id: "verbal-e-1",
    category: "Verbal Ability",
    topic: "Spelling & Grammar",
    difficulty: "Easy",
    question: "Find the correctly spelt word:",
    options: ["Accomodate", "Accommodate", "Acommodate", "Accomodatt"],
    correctAnswer: 1,
    explanation: "'Accommodate' has double 'c' and double 'm'."
  },
  {
    id: "verbal-e-2",
    category: "Verbal Ability",
    topic: "Grammar & Prepositions",
    difficulty: "Easy",
    question: "Fill in the blank: Neither of the answers _____ correct.",
    options: ["is", "are", "were", "have been"],
    correctAnswer: 0,
    explanation: "'Neither' is a singular indefinite pronoun and takes the singular verb 'is'."
  },
  // --- Medium ---
  {
    id: "verbal-m-1",
    category: "Verbal Ability",
    topic: "Synonyms & Vocabulary",
    difficulty: "Medium",
    question: "Choose the synonym for 'EPHEMERAL':",
    options: ["Permanent", "Transient", "Eternal", "Glorious"],
    correctAnswer: 1,
    explanation: "Ephemeral means lasting for a very short time (transient)."
  },
  {
    id: "verbal-m-2",
    category: "Verbal Ability",
    topic: "Antonyms",
    difficulty: "Medium",
    question: "Identify the antonym for 'METICULOUS':",
    options: ["Careless", "Thorough", "Detailed", "Scrupulous"],
    correctAnswer: 0,
    explanation: "Meticulous means taking or showing great care; careless is its antonym."
  },
  // --- Hard ---
  {
    id: "verbal-h-1",
    category: "Verbal Ability",
    topic: "Sentence Correction",
    difficulty: "Hard",
    question: "Select the sentence with correct grammatical structure:",
    options: [
      "Hardly had I arrived when the phone rang.",
      "Hardly I had arrived when the phone rang.",
      "Hardly had I arrived than the phone rang.",
      "Hardly did I arrived when the phone rang."
    ],
    correctAnswer: 0,
    explanation: "'Hardly had... when...' is the correct inverted correlative conjunction structure."
  },

  // ==========================================
  // TECHNICAL KNOWLEDGE
  // ==========================================
  // --- Easy ---
  {
    id: "tech-e-1",
    category: "Technical",
    topic: "Data Structures",
    difficulty: "Easy",
    question: "Which data structure follows the LIFO (Last In First Out) principle?",
    options: ["Queue", "Stack", "Array", "Linked List"],
    correctAnswer: 1,
    explanation: "A Stack operates on Last-In-First-Out (LIFO) principle."
  },
  {
    id: "tech-e-2",
    category: "Technical",
    topic: "Database (SQL)",
    difficulty: "Easy",
    question: "Which SQL clause is used to filter groups created by GROUP BY?",
    options: ["WHERE", "HAVING", "ORDER BY", "FILTER"],
    correctAnswer: 1,
    explanation: "The HAVING clause filters aggregated groups created by GROUP BY."
  },
  // --- Medium ---
  {
    id: "tech-m-1",
    category: "Technical",
    topic: "Data Structures & Algorithms",
    difficulty: "Medium",
    question: "What is the worst-case time complexity of Quick Sort?",
    options: ["O(N log N)", "O(N^2)", "O(N)", "O(log N)"],
    correctAnswer: 1,
    explanation: "Quick Sort worst-case occurs when pivot selection is worst-case (e.g. sorted array with first element as pivot), yielding O(N^2)."
  },
  {
    id: "tech-m-2",
    category: "Technical",
    topic: "Operating Systems",
    difficulty: "Medium",
    question: "What is the key difference between Process and Thread?",
    options: [
      "Processes share memory; threads don't",
      "Threads share memory within the same process; processes have isolated memory space",
      "Threads are heavier than processes",
      "Processes run inside threads"
    ],
    correctAnswer: 1,
    explanation: "Threads share the virtual address space of their parent process, enabling lightweight context switching."
  },
  // --- Hard ---
  {
    id: "tech-h-1",
    category: "Technical",
    topic: "Database (SQL)",
    difficulty: "Hard",
    question: "What is the default isolation level in MySQL InnoDB engine?",
    options: ["READ UNCOMMITTED", "READ COMMITTED", "REPEATABLE READ", "SERIALIZABLE"],
    correctAnswer: 2,
    explanation: "MySQL InnoDB defaults to REPEATABLE READ transaction isolation level."
  },
  {
    id: "tech-h-2",
    category: "Technical",
    topic: "System Architecture",
    difficulty: "Hard",
    question: "Which theorem states that a distributed data store can simultaneously provide at most two out of Consistency, Availability, and Partition Tolerance?",
    options: ["BASE Theorem", "CAP Theorem", "ACID Theorem", "Paxos Theorem"],
    correctAnswer: 1,
    explanation: "The CAP Theorem (Brewer's theorem) states that a distributed system can satisfy at most two of Consistency, Availability, and Partition tolerance."
  }
];

/**
 * Filter questions from question bank based on filter options
 */
export function getFilteredQuestions({
  category = "All",
  topic = "All",
  difficulty = "All",
  questionCount = 10
} = {}) {
  let filtered = [...APTITUDE_QUESTION_BANK];

  if (category && category !== "All") {
    filtered = filtered.filter(q => q.category.toLowerCase() === category.toLowerCase());
  }

  if (topic && topic !== "All") {
    filtered = filtered.filter(q => q.topic.toLowerCase().includes(topic.toLowerCase()) || topic.toLowerCase().includes(q.topic.toLowerCase()));
  }

  if (difficulty && difficulty !== "All") {
    filtered = filtered.filter(q => q.difficulty.toLowerCase() === difficulty.toLowerCase());
  }

  // Limit to requested count
  return filtered.slice(0, questionCount);
}
