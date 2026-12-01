export const mockUserData = {
  name: "Swamy D",
  role: "Software Engineer",
  email: "swamy.dev@example.com",
  phone: "+91 98765 43210",
  branch: "Computer Science Engineering",
  cgpa: "8.45 / 10",
  gradYear: "2025",
  college: "ABC Institute of Technology",
  location: "India",
  scores: {
    tenth: "92.4%",
    twelfth: "91.6%",
    diploma: "N/A"
  },
  resumeFile: "Swamy_D_Resume.pdf",
  lastAnalyzed: "18 May 2026, 07:45 PM"
};

export const sampleQuizQuestions = [
  {
    id: 1,
    question: "A train running at the speed of 60 km/hr crosses a pole in 9 seconds. What is the length of the train?",
    options: ["120 metres", "180 metres", "150 metres", "324 metres"],
    correctIndex: 2,
    explanation: "Speed = 60 * (5/18) m/sec = 50/3 m/sec. Length of train = Speed * Time = (50/3) * 9 = 150 metres."
  },
  {
    id: 2,
    question: "If a person walks at 14 km/hr instead of 10 km/hr, he would have walked 20 km more. The actual distance travelled by him is:",
    options: ["50 km", "56 km", "70 km", "80 km"],
    correctIndex: 0,
    explanation: "Let actual distance be x km. x/10 = (x + 20)/14 => 14x = 10x + 200 => 4x = 200 => x = 50 km."
  },
  {
    id: 3,
    question: "Find the odd man out: 3, 5, 11, 14, 17, 21",
    options: ["21", "17", "14", "11"],
    correctIndex: 2,
    explanation: "Each number except 14 is a prime number."
  },
  {
    id: 4,
    question: "A sum of money at simple interest amounts to Rs. 815 in 3 years and to Rs. 854 in 4 years. The sum is:",
    options: ["Rs. 650", "Rs. 690", "Rs. 698", "Rs. 700"],
    correctIndex: 2,
    explanation: "S.I. for 1 year = Rs. (854 - 815) = Rs. 39. S.I. for 3 years = Rs. (39 * 3) = Rs. 117. Principal = Rs. (815 - 117) = Rs. 698."
  },
  {
    id: 5,
    question: "How many times do the hands of a clock coincide in a day?",
    options: ["20", "21", "22", "24"],
    correctIndex: 2,
    explanation: "The hands of a clock coincide 11 times in every 12 hours. Therefore, in 24 hours, they coincide 22 times."
  }
];

export const quizTopicQuestions = {
  "Quantitative Practice Test": sampleQuizQuestions,
  "Logical Reasoning": [
    {
      id: 1,
      question: "Look at this series: 2, 1, (1/2), (1/4), ... What number should come next?",
      options: ["1/3", "1/8", "2/8", "1/16"],
      correctIndex: 1,
      explanation: "This is a simple division series; each number is one-half of the previous number."
    },
    {
      id: 2,
      question: "Suresh is older than Ramesh. Mohan is younger than Suresh. Which statement is logically true?",
      options: ["Mohan is older than Ramesh", "Suresh is the oldest", "Mohan is the youngest", "Ramesh is older than Suresh"],
      correctIndex: 1,
      explanation: "Since Suresh is older than both Ramesh and Mohan, Suresh is definitely the oldest of the three."
    },
    {
      id: 3,
      question: "In a certain code language, 'COMPUTER' is written as 'RFUVQNPC'. How is 'MEDICINE' written in that code?",
      options: ["EOJDEJFM", "EOJDJEFM", "MFEDJCOE", "MFEJDCOE"],
      correctIndex: 1,
      explanation: "Reverse the letters and add +1 to each letter to get the coded pattern."
    },
    {
      id: 4,
      question: "Pointing to a photograph of a boy Suresh said, 'He is the son of the only son of my mother.' How is Suresh related to that boy?",
      options: ["Brother", "Uncle", "Cousin", "Father"],
      correctIndex: 3,
      explanation: "The only son of Suresh's mother is Suresh himself. So the boy is Suresh's son."
    },
    {
      id: 5,
      question: "Statements: All bags are handles. All handles are clips. Conclusion: All clips are bags.",
      options: ["Definitely True", "Definitely False", "Can't be determined", "Partially True"],
      correctIndex: 1,
      explanation: "All bags are clips, but all clips are not necessarily bags."
    }
  ],
  "Verbal Ability": [
    {
      id: 1,
      question: "Choose the synonym for 'EPHEMERAL':",
      options: ["Permanent", "Transient", "Eternal", "Glorious"],
      correctIndex: 1,
      explanation: "Ephemeral means lasting for a very short time (transient)."
    },
    {
      id: 2,
      question: "Identify the antonym for 'METICULOUS':",
      options: ["Careless", "Thorough", "Detailed", "Scrupulous"],
      correctIndex: 0,
      explanation: "Meticulous means taking or showing great care; careless is its antonym."
    },
    {
      id: 3,
      question: "Find the correctly spelt word:",
      options: ["Accomodate", "Accommodate", "Acommodate", "Accomodatt"],
      correctIndex: 1,
      explanation: "'Accommodate' has double 'c' and double 'm'."
    },
    {
      id: 4,
      question: "Fill in the blank: She has an inclination _____ fine arts.",
      options: ["to", "for", "towards", "on"],
      correctIndex: 1,
      explanation: "'Inclination for' is the correct idiomatic usage."
    },
    {
      id: 5,
      question: "Which phrase completes the sentence? Neither of the answers _____ correct.",
      options: ["is", "are", "were", "have been"],
      correctIndex: 0,
      explanation: "'Neither' takes a singular verb 'is'."
    }
  ],
  "Technical Interview": [
    {
      id: 1,
      question: "What is the worst-case time complexity of Quick Sort?",
      options: ["O(N log N)", "O(N^2)", "O(N)", "O(log N)"],
      correctIndex: 1,
      explanation: "Quick Sort worst-case occurs when the pivot selection is poor (e.g. sorted array with first element as pivot), resulting in O(N^2)."
    },
    {
      id: 2,
      question: "Which SQL clause is used to filter groups created by GROUP BY?",
      options: ["WHERE", "HAVING", "ORDER BY", "FILTER"],
      correctIndex: 1,
      explanation: "The HAVING clause filters aggregated rows after GROUP BY."
    },
    {
      id: 3,
      question: "What is the key difference between Process and Thread?",
      options: ["Processes share memory; threads don't", "Threads share memory within the same process; processes have isolated memory space", "Threads are heavier than processes", "Processes run inside threads"],
      correctIndex: 1,
      explanation: "Threads share virtual address space within a process, making context switching faster."
    },
    {
      id: 4,
      question: "In OOP, what is Polymorphism?",
      options: ["Binding code and data together", "Creating multiple instances", "Ability of a method to take on multiple forms (overloading/overriding)", "Hiding internal implementation details"],
      correctIndex: 2,
      explanation: "Polymorphism enables objects to behave differently depending on runtime type or method signature."
    },
    {
      id: 5,
      question: "What is the default isolation level in MySQL InnoDB?",
      options: ["READ UNCOMMITTED", "READ COMMITTED", "REPEATABLE READ", "SERIALIZABLE"],
      correctIndex: 2,
      explanation: "MySQL InnoDB defaults to REPEATABLE READ isolation level."
    }
  ],
  "HR Interview": [
    {
      id: 1,
      question: "How do you handle tight deadlines and conflicting priorities?",
      options: ["Work non-stop without breaks", "Prioritize using urgency-impact matrix & communicate clearly with stakeholders", "Ask manager to reassign all tasks", "Complete easier tasks first regardless of priority"],
      correctIndex: 1,
      explanation: "Effective priority management and proactive communication are key HR evaluation traits."
    },
    {
      id: 2,
      question: "What is the STAR method for behavioral questions?",
      options: ["Situation, Task, Action, Result", "Status, Test, Answer, Review", "Story, Topic, Analysis, Reason", "Solution, Time, Approach, Reaction"],
      correctIndex: 0,
      explanation: "STAR stands for Situation, Task, Action, and Result."
    },
    {
      id: 3,
      question: "Where do you see yourself in 3-5 years?",
      options: ["Starting a competitor company", "Growing into a Senior Technical Role / Tech Lead within this domain", "Unsure", "In a completely different industry"],
      correctIndex: 1,
      explanation: "Demonstrating career alignment and dedication to technical growth shows long-term commitment."
    },
    {
      id: 4,
      question: "How do you respond when receiving critical code review feedback?",
      options: ["Defend original code aggressively", "Take it constructively, discuss tradeoffs, and refine the solution", "Ignore the comments", "Rewrite everything without asking questions"],
      correctIndex: 1,
      explanation: "Constructive feedback acceptance highlights growth mindset and teamwork."
    },
    {
      id: 5,
      question: "Why do you want to join our organization?",
      options: ["For the high compensation package only", "Because of company engineering culture, scale, and personal skill alignment", "Because it is close to my home", "No specific reason"],
      correctIndex: 1,
      explanation: "Aligning personal values with company mission and tech stack demonstrates genuine interest."
    }
  ]
};

export const mockCompaniesList = [
  { id: 1, name: "Microsoft", matchScore: 85, rolesCount: 14 },
  { id: 2, name: "Google", matchScore: 82, rolesCount: 18 },
  { id: 3, name: "Amazon", matchScore: 88, rolesCount: 22 },
  { id: 4, name: "TCS", matchScore: 94, rolesCount: 35 },
  { id: 5, name: "Infosys", matchScore: 92, rolesCount: 28 },
  { id: 6, name: "Accenture", matchScore: 90, rolesCount: 30 },
  { id: 7, name: "Deloitte", matchScore: 86, rolesCount: 16 },
  { id: 8, name: "Wipro", matchScore: 89, rolesCount: 24 }
];

export const mockCompanyMatcherData = {
  Microsoft: {
    jdMatchScore: 85,
    eligibility: { status: "Eligible", minCgpa: "7.0", userCgpa: "8.45", maxBacklogsAllowed: 0 },
    skillsMatch: {
      matched: 17,
      total: 21,
      skills: [
        { name: "Data Structures & Algorithms", category: "Core CS", required: "Advanced", userLevel: "Advanced (90%)", status: "Match" },
        { name: "Object Oriented Programming (Java/C++)", category: "Core CS", required: "Advanced", userLevel: "Advanced (88%)", status: "Match" },
        { name: "Problem Solving & Analytical Thinking", category: "Aptitude", required: "Advanced", userLevel: "Advanced (85%)", status: "Match" },
        { name: "SQL & Relational Databases", category: "Database", required: "Intermediate", userLevel: "Intermediate (70%)", status: "Match" },
        { name: "REST APIs & Web Services", category: "Web Dev", required: "Intermediate", userLevel: "Intermediate (75%)", status: "Match" },
        { name: "System Design Basics", category: "Architecture", required: "Intermediate", userLevel: "Basic (45%)", status: "Gap" },
        { name: "Azure / Cloud Fundamentals", category: "Cloud", required: "Intermediate", userLevel: "Basic (30%)", status: "Gap" },
        { name: "Docker & Containerization", category: "DevOps", required: "Basic", userLevel: "None", status: "Gap" },
        { name: "Git & Version Control", category: "Tools", required: "Intermediate", userLevel: "Intermediate (80%)", status: "Match" }
      ]
    }
  },
  Google: {
    jdMatchScore: 82,
    eligibility: { status: "Eligible", minCgpa: "8.0", userCgpa: "8.45", maxBacklogsAllowed: 0 },
    skillsMatch: {
      matched: 15,
      total: 20,
      skills: [
        { name: "Data Structures & Algorithms", category: "Core CS", required: "Expert", userLevel: "Advanced (90%)", status: "Match" },
        { name: "System Design & Distributed Systems", category: "Architecture", required: "Advanced", userLevel: "Basic (45%)", status: "Gap" },
        { name: "C++ / Python / Java", category: "Core CS", required: "Advanced", userLevel: "Advanced (88%)", status: "Match" },
        { name: "Operating Systems & Concurrency", category: "Core CS", required: "Advanced", userLevel: "Intermediate (70%)", status: "Match" },
        { name: "GCP / Cloud Native Architecture", category: "Cloud", required: "Intermediate", userLevel: "Basic (35%)", status: "Gap" }
      ]
    }
  },
  Amazon: {
    jdMatchScore: 88,
    eligibility: { status: "Eligible", minCgpa: "7.5", userCgpa: "8.45", maxBacklogsAllowed: 0 },
    skillsMatch: {
      matched: 18,
      total: 21,
      skills: [
        { name: "Object Oriented Design & Leadership Principles", category: "Core CS", required: "Advanced", userLevel: "Advanced (90%)", status: "Match" },
        { name: "Data Structures & Problem Solving", category: "Core CS", required: "Advanced", userLevel: "Advanced (88%)", status: "Match" },
        { name: "AWS Fundamentals (EC2, S3, DynamoDB)", category: "Cloud", required: "Basic", userLevel: "Basic (50%)", status: "Match" },
        { name: "Microservices Architecture", category: "Architecture", required: "Intermediate", userLevel: "Basic (40%)", status: "Gap" }
      ]
    }
  },
  TCS: {
    jdMatchScore: 94,
    eligibility: { status: "Eligible", minCgpa: "6.0", userCgpa: "8.45", maxBacklogsAllowed: 1 },
    skillsMatch: {
      matched: 20,
      total: 21,
      skills: [
        { name: "C / C++ / Java Programming", category: "Core CS", required: "Intermediate", userLevel: "Advanced (90%)", status: "Match" },
        { name: "Aptitude & Logical Reasoning", category: "Aptitude", required: "Intermediate", userLevel: "Advanced (88%)", status: "Match" },
        { name: "DBMS & SQL Fundamentals", category: "Database", required: "Intermediate", userLevel: "Intermediate (75%)", status: "Match" }
      ]
    }
  },
  Infosys: {
    jdMatchScore: 92,
    eligibility: { status: "Eligible", minCgpa: "6.5", userCgpa: "8.45", maxBacklogsAllowed: 1 },
    skillsMatch: {
      matched: 19,
      total: 21,
      skills: [
        { name: "Python / Java Development", category: "Core CS", required: "Intermediate", userLevel: "Advanced (88%)", status: "Match" },
        { name: "Web Technologies (HTML, CSS, JS)", category: "Web Dev", required: "Intermediate", userLevel: "Advanced (85%)", status: "Match" }
      ]
    }
  },
  Accenture: {
    jdMatchScore: 90,
    eligibility: { status: "Eligible", minCgpa: "6.5", userCgpa: "8.45", maxBacklogsAllowed: 1 },
    skillsMatch: {
      matched: 19,
      total: 21,
      skills: [
        { name: "Software Engineering Principles", category: "Core CS", required: "Intermediate", userLevel: "Advanced (88%)", status: "Match" },
        { name: "Cloud & Agile Awareness", category: "DevOps", required: "Basic", userLevel: "Intermediate (65%)", status: "Match" }
      ]
    }
  },
  Deloitte: {
    jdMatchScore: 86,
    eligibility: { status: "Eligible", minCgpa: "7.0", userCgpa: "8.45", maxBacklogsAllowed: 0 },
    skillsMatch: {
      matched: 16,
      total: 20,
      skills: [
        { name: "SQL & Analytics", category: "Database", required: "Advanced", userLevel: "Intermediate (75%)", status: "Match" },
        { name: "Business Problem Solving", category: "Aptitude", required: "Advanced", userLevel: "Advanced (85%)", status: "Match" }
      ]
    }
  },
  Wipro: {
    jdMatchScore: 89,
    eligibility: { status: "Eligible", minCgpa: "6.0", userCgpa: "8.45", maxBacklogsAllowed: 1 },
    skillsMatch: {
      matched: 18,
      total: 21,
      skills: [
        { name: "Core Java / C++", category: "Core CS", required: "Intermediate", userLevel: "Advanced (88%)", status: "Match" },
        { name: "Verbal & Quantitative Aptitude", category: "Aptitude", required: "Intermediate", userLevel: "Advanced (86%)", status: "Match" }
      ]
    }
  }
};

export const companyRoleData = {
  Microsoft: {
    "Software Engineer": {
      jdMatch: 85,
      matchGrade: "Great Match",
      matchDesc: "Your profile is highly relevant for Microsoft SDE",
      requiredSkillsMatch: "17 / 21",
      skillsMatchedPct: "81%",
      campusEligibility: "Eligible",
      minCgpa: "7.0",
      expFit: "Fresher",
      expRange: "0 - 1 Yrs",
      lastMatched: "18 May 2026",
      skills: [
        { id: 1, name: "Data Structures & Algorithms", importance: "High", userSkills: "Data Structures, Algorithms", status: "Matched", proficiency: 90, gap: "-" },
        { id: 2, name: "Object Oriented Programming", importance: "High", userSkills: "OOPs (Java)", status: "Matched", proficiency: 85, gap: "-" },
        { id: 3, name: "Problem Solving", importance: "High", userSkills: "Problem Solving", status: "Matched", proficiency: 88, gap: "-" },
        { id: 4, name: "SQL", importance: "High", userSkills: "SQL (Intermediate)", status: "Matched", proficiency: 65, gap: "Improve" },
        { id: 5, name: "System Design", importance: "Medium", userSkills: "Basics of System Design", status: "Partial Match", proficiency: 60, gap: "Improve" },
        { id: 6, name: "Azure / Cloud Services", importance: "Medium", userSkills: "Azure (Basics)", status: "Partial Match", proficiency: 30, gap: "Learn" },
        { id: 7, name: "Git / Version Control", importance: "Medium", userSkills: "Git", status: "Matched", proficiency: 60, gap: "Improve" },
        { id: 8, name: "REST APIs", importance: "Medium", userSkills: "REST API", status: "Matched", proficiency: 55, gap: "Improve" },
        { id: 9, name: "React / Frontend", importance: "Low", userSkills: "-", status: "Missing", proficiency: 25, gap: "Learn" },
        { id: 10, name: "Docker", importance: "Low", userSkills: "-", status: "Missing", proficiency: 20, gap: "Learn" }
      ],
      topMatchedAreas: ["Core Programming", "Data Structures", "Problem Solving", "Database (SQL)"],
      improvements: [
        "Learn System Design in detail",
        "Improve Cloud knowledge (Azure)",
        "Add experience with Docker",
        "Build frontend skills (React)"
      ]
    },
    "Data Analyst": {
      jdMatch: 80,
      matchGrade: "Good Match",
      matchDesc: "Strong database and math skills detected",
      requiredSkillsMatch: "14 / 18",
      skillsMatchedPct: "77%",
      campusEligibility: "Eligible",
      minCgpa: "7.0",
      expFit: "Fresher",
      expRange: "0 - 1 Yrs",
      lastMatched: "18 May 2026",
      skills: [
        { id: 1, name: "SQL & Complex Queries", importance: "High", userSkills: "SQL (Intermediate)", status: "Matched", proficiency: 80, gap: "-" },
        { id: 2, name: "Python / Pandas / NumPy", importance: "High", userSkills: "Python Basics", status: "Partial Match", proficiency: 65, gap: "Improve" },
        { id: 3, name: "PowerBI / Tableau", importance: "Medium", userSkills: "PowerBI Basics", status: "Partial Match", proficiency: 50, gap: "Learn" },
        { id: 4, name: "Statistics & Probability", importance: "High", userSkills: "Math Fundamentals", status: "Matched", proficiency: 85, gap: "-" }
      ],
      topMatchedAreas: ["SQL", "Statistics", "Data Interpretation"],
      improvements: ["Master PowerBI / Tableau dashboarding", "Deepen Python Pandas analysis"]
    }
  },
  Google: {
    "Software Engineer": {
      jdMatch: 82,
      matchGrade: "Good Match",
      matchDesc: "Solid DSA foundation, needs deeper System Design",
      requiredSkillsMatch: "15 / 20",
      skillsMatchedPct: "75%",
      campusEligibility: "Eligible",
      minCgpa: "8.0",
      expFit: "Fresher",
      expRange: "0 - 1 Yrs",
      lastMatched: "18 May 2026",
      skills: [
        { id: 1, name: "Advanced Data Structures & Algorithms", importance: "High", userSkills: "DSA (Advanced)", status: "Matched", proficiency: 90, gap: "-" },
        { id: 2, name: "System Design & Distributed Systems", importance: "High", userSkills: "Basics of System Design", status: "Partial Match", proficiency: 45, gap: "Improve" },
        { id: 3, name: "C++ / Java / Python", importance: "High", userSkills: "Java & C++", status: "Matched", proficiency: 88, gap: "-" }
      ],
      topMatchedAreas: ["Algorithms", "Problem Solving", "Core CS"],
      improvements: ["Practice Graph Algorithms", "Study Distributed System Scaling"]
    }
  }
};

export const mockResumeData = {
  atsScore: 88,
  scoreBadge: "Great Score",
  parsedSkills: 18,
  totalParsed: 22,
  keywordMatch: "82%",
  formattingCheck: "Passed (10/10)",
  topSuggestions: [
    "Add quantifiable metrics to your Microsoft internship bullet points",
    "Include System Design & Docker under technical skills",
    "Highlight competitive programming achievements on LeetCode/CodeChef"
  ],
  contentBreakdown: {
    summary: 90,
    experience: 85,
    education: 95,
    skills: 82,
    projects: 88
  },
  missingKeywords: ["Docker", "Kubernetes", "System Design", "CI/CD Pipelines", "GraphQL"]
};

export const resumeAnalyzerData = {
  atsScore: 88,
  scoreBadge: "Great Score",
  atsGrade: "Great Score",
  atsMessage: "Your profile strongly matches ATS screening filters for Software Engineering roles.",
  parsedSkillsCount: "18 / 22",
  keywordMatchRate: "82%",
  formattingCheck: "Passed (10/10)",
  grammarQuality: "Excellent",
  formattingChecks: [
    { label: "Standard Fonts & Hierarchy", status: "Passed" },
    { label: "Parseable Bullet Points", status: "Passed" },
    { label: "Single-Column Layout", status: "Passed" },
    { label: "No Embedded Tables / Graphics", status: "Passed" },
    { label: "Overall ATS Parsing Check", status: "Passed (10/10)" }
  ],
  contentBreakdown: [
    { label: "Header & Contact Details", pct: 100, color: "#10b981" },
    { label: "Professional Summary", pct: 92, color: "#10b981" },
    { label: "Skills & Keywords Match", pct: 82, color: "#f59e0b" },
    { label: "Work Experience & Metrics", pct: 84, color: "#f59e0b" },
    { label: "Education & Certifications", pct: 95, color: "#10b981" }
  ],
  actionVerbs: ["Architected", "Engineered", "Orchestrated", "Optimized", "Scaled", "Automated"],
  contentBreakdownBoxes: [
    { title: "Quantified Accomplishments", desc: "Includes numerical metrics (e.g., 35% speedup)", status: "Good", badgeColor: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" },
    { title: "Technical Keywords", desc: "Core languages and frameworks matched", status: "Optimized", badgeColor: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" },
    { title: "Cloud & DevOps Terms", desc: "Docker, Kubernetes & System Design missing", status: "Needs Improvement", badgeColor: "bg-amber-500/15 text-amber-400 border-amber-500/30" },
    { title: "Action Verb Frequency", desc: "Strong technical action verbs utilized", status: "Good", badgeColor: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" }
  ],
  sectionsOverview: [
    { section: "Contact & Header Info", status: "Good", statusText: "All required contact fields and LinkedIn URL verified." },
    { section: "Professional Summary", status: "Good", statusText: "Concise 3-line targeted software engineering summary." },
    { section: "Work Experience", status: "Improve", statusText: "Add 2-3 more quantifiable business outcome bullet points." },
    { section: "Skills & Technologies", status: "Good", statusText: "Well structured by languages, frameworks, and databases." },
    { section: "Education & Marks", status: "Good", statusText: "Degree, Branch, and CGPA fully verified by ATS scanner." }
  ],
  topSuggestions: [
    "Quantify impact in your project bullet points (e.g. 'Improved API latency by 35%').",
    "Include System Design, Docker, and CI/CD pipelines under technical skills.",
    "Tailor summary keywords specifically for Target Tech Companies like Microsoft & Google.",
    "Add competitive coding profiles (LeetCode / CodeChef / GitHub) to contact section."
  ]
};

export const mockSkillGapData = {
  overallGapScore: 78,
  skillsCount: 24,
  acquiredCount: 18,
  missingCount: 6,
  skillProficiency: [
    { skill: "Data Structures & Algorithms", level: 90, target: 95, status: "Strong" },
    { skill: "Java / OOPs", level: 85, target: 90, status: "Strong" },
    { skill: "SQL & Databases", level: 70, target: 85, status: "Moderate" },
    { skill: "System Design", level: 45, target: 80, status: "Gap" },
    { skill: "Cloud (Azure/AWS)", level: 35, target: 75, status: "Gap" },
    { skill: "Docker & DevOps", level: 25, target: 70, status: "Gap" }
  ]
};

export const mockMilestones = [
  { id: 1, title: "DSA & Core CS Fundamentals", status: "Completed", badgeType: "completed", duration: "2 Weeks", items: ["Data Structures & Algorithms", "OOP Concepts"] },
  { id: 2, title: "Core Development", status: "In Progress", badgeType: "active", duration: "2-3 Weeks", items: ["Database (SQL)", "REST APIs"] },
  { id: 3, title: "System Design & Architecture", status: "Upcoming", badgeType: "upcoming", duration: "3 Weeks", items: ["System Design Basics", "Scalability Concepts"] },
  { id: 4, title: "Cloud & DevOps", status: "Upcoming", badgeType: "upcoming", duration: "3-4 Weeks", items: ["Azure Fundamentals", "DevOps Tools (CI/CD, Docker)"] },
  { id: 5, title: "Advanced & Practice", status: "Upcoming", badgeType: "upcoming", duration: "2 Weeks", items: ["Agile Methodology", "Mock Interviews & Projects"] }
];

export const roadmapMilestones = mockMilestones;

export const learningResources = [
  { name: "Data Structures & Algorithms", source: "LeetCode, GeeksforGeeks", importance: "High" },
  { name: "System Design Basics", source: "Educative, System Design Primer", importance: "Medium" },
  { name: "Azure Fundamentals", source: "Microsoft Learn, Azure Docs", importance: "High" },
  { name: "DevOps with Docker", source: "Docker Docs, KodeKloud", importance: "High" },
  { name: "SQL Advanced", source: "SQLBolt, Mode Analytics", importance: "Medium" }
];

export const masterResumes = [
  { name: "Software Engineer Resume", role: "Software Engineer", updated: "12 May 2026", score: 88 },
  { name: "Data Analyst Resume", role: "Data Analyst", updated: "10 May 2026", score: 84 },
  { name: "Full Stack Developer Resume", role: "Full Stack Developer", updated: "08 May 2026", score: 82 },
  { name: "Product Manager Resume", role: "Product Manager", updated: "05 May 2026", score: 79 },
  { name: "DevOps Engineer Resume", role: "DevOps Engineer", updated: "03 May 2026", score: 76 }
];

export const aptitudeOverview = {
  accuracy: 78,
  testsTaken: 42,
  avgScore: 72,
  bestScore: 96,
  categories: [
    { title: "Quantitative Aptitude", desc: "Numbers, arithmetic, algebra, geometry and data interpretation.", tests: 32, questions: 860, color: "text-amber-500", bgColor: "bg-amber-500/10 border-amber-500/20" },
    { title: "Logical Reasoning", desc: "Puzzles, seating arrangement, series, coding-decoding and more.", tests: 28, questions: 720, color: "text-blue-500", bgColor: "bg-blue-500/10 border-blue-500/20" },
    { title: "Verbal Ability", desc: "Vocabulary, reading comprehension, grammar and sentence correction.", tests: 26, questions: 650, color: "text-emerald-500", bgColor: "bg-emerald-500/10 border-emerald-500/20" }
  ],
  scoreHistory: [
    { date: "05 May", score: 55 },
    { date: "08 May", score: 75 },
    { date: "11 May", score: 65 },
    { date: "14 May", score: 74 },
    { date: "18 May", score: 86 }
  ],
  topics: [
    { id: 1, topic: "Time, Speed & Distance", category: "Quantitative", totalQuestions: 45, attempted: 40, accuracy: "85%", status: "Strong" },
    { id: 2, topic: "Data Interpretation (DI)", category: "Quantitative", totalQuestions: 50, attempted: 42, accuracy: "78%", status: "Good" },
    { id: 3, topic: "Syllogisms & Logic", category: "Logical", totalQuestions: 35, attempted: 30, accuracy: "90%", status: "Strong" },
    { id: 4, topic: "Reading Comprehension", category: "Verbal", totalQuestions: 40, attempted: 28, accuracy: "68%", status: "Needs Practice" }
  ],
  recentAttempts: [
    { title: "Quantitative Practice Test 04", score: "28/30", date: "18 May 2026", duration: "24 mins" },
    { title: "Logical Reasoning Mock 02", score: "24/25", date: "17 May 2026", duration: "18 mins" },
    { title: "Verbal Ability Sectional", score: "18/20", date: "16 May 2026", duration: "15 mins" }
  ]
};

export const mockJobHuntData = [
  {
    id: 1,
    company: "Microsoft",
    role: "Software Engineer",
    location: "Hyderabad, India",
    jobType: "Full-Time",
    package: "₹45,00,000 / yr",
    applicationDate: "2026-05-10",
    deadline: "2026-05-30",
    interviewDate: "2026-05-28",
    status: "Interview",
    jobUrl: "https://careers.microsoft.com",
    notes: "Prepared Data Structures and System Design topics.",
    createdAt: "2026-05-10T10:00:00.000Z",
    updatedAt: "2026-05-18T10:00:00.000Z"
  },
  {
    id: 2,
    company: "Google",
    role: "Software Engineer",
    location: "Bangalore, India",
    jobType: "Full-Time",
    package: "₹55,00,000 / yr",
    applicationDate: "2026-05-12",
    deadline: "2026-06-05",
    interviewDate: "2026-06-02",
    status: "Applied",
    jobUrl: "https://careers.google.com",
    notes: "Submitted ATS resume version 2.",
    createdAt: "2026-05-12T10:00:00.000Z",
    updatedAt: "2026-05-12T10:00:00.000Z"
  },
  {
    id: 3,
    company: "Amazon",
    role: "Software Engineer",
    location: "Bangalore, India",
    jobType: "Full-Time",
    package: "₹40,00,000 / yr",
    applicationDate: "2026-05-14",
    deadline: "2026-06-10",
    interviewDate: "",
    status: "Online Assessment",
    jobUrl: "https://amazon.jobs",
    notes: "Completed Online Coding Assessment.",
    createdAt: "2026-05-14T10:00:00.000Z",
    updatedAt: "2026-05-16T10:00:00.000Z"
  },
  {
    id: 4,
    company: "TCS",
    role: "Software Engineer",
    location: "Bangalore, India",
    jobType: "Full-Time",
    package: "₹7,00,000 / yr",
    applicationDate: "2026-05-01",
    deadline: "2026-05-15",
    interviewDate: "2026-05-10",
    status: "Offer",
    jobUrl: "https://tcs.com/careers",
    notes: "Received official offer letter.",
    createdAt: "2026-05-01T10:00:00.000Z",
    updatedAt: "2026-05-15T10:00:00.000Z"
  }
];

export const mockAdminData = {
  overview: {
    activeDrives: 14,
    totalCandidates: 340,
    screenedResumes: 285,
    shortlistedTotal: 180
  },
  shortlistTrend: [
    { week: "W1", rate: 68 },
    { week: "W2", rate: 74 },
    { week: "W3", rate: 82 },
    { week: "W4", rate: 88.5 }
  ],
  ongoingDrives: [
    { id: 1, company: "TCS", role: "Specialist Programmer", applicants: 120, screened: 110, status: "Technical Screening", date: "22 May 2026" },
    { id: 2, company: "Infosys", role: "Systems Engineer", applicants: 95, screened: 88, status: "Resume Shortlisting", date: "24 May 2026" },
    { id: 3, company: "Accenture", role: "Application Associate", applicants: 110, screened: 98, status: "Online Test", date: "26 May 2026" },
    { id: 4, company: "Wipro", role: "Project Engineer", applicants: 85, screened: 75, status: "Drive Scheduled", date: "28 May 2026" }
  ],
  screenedCandidates: [
    { id: 1, name: "Ananya Sharma", regId: "CS21B001", branch: "CSE", cgpa: "8.45", atsScore: 92, status: "Shortlisted", screenedOn: "18 May 2026" },
    { id: 2, name: "Rohan Verma", regId: "CS21B002", branch: "CSE", cgpa: "7.83", atsScore: 88, status: "Shortlisted", screenedOn: "18 May 2026" },
    { id: 3, name: "Priya Singh", regId: "CS21B003", branch: "ECE", cgpa: "7.62", atsScore: 84, status: "Under Review", screenedOn: "18 May 2026" },
    { id: 4, name: "Aditya Patel", regId: "CS21B004", branch: "IT", cgpa: "6.48", atsScore: 61, status: "Screened", screenedOn: "18 May 2026" }
  ]
};

export const interviewPrepData = {
  prepScore: 76,
  scoreBadge: "Good",
  totalQuestions: "2,450",
  weeklyIncrement: "+120 this week",
  attemptedQuestions: "1,285",
  attemptedPct: "52%",
  accuracy: "74%",
  accuracyBadge: "Good Job!",
  topics: [
    { name: "Arrays & Strings", accuracy: 82 },
    { name: "Linked List", accuracy: 76 },
    { name: "Dynamic Programming", accuracy: 68 },
    { name: "Operating Systems", accuracy: 71 },
    { name: "Database (SQL)", accuracy: 79 }
  ],
  recentPractice: [
    { title: "Binary Tree - Easy", score: "85%", date: "18 May 2026", color: "text-emerald-400" },
    { title: "SQL Joins - Medium", score: "70%", date: "18 May 2026", color: "text-amber-400" },
    { title: "OOPs Concepts - Easy", score: "90%", date: "17 May 2026", color: "text-emerald-400" },
    { title: "System Design Basics - Hard", score: "60%", date: "17 May 2026", color: "text-amber-400" }
  ],
  mockSimulator: {
    totalInterviews: 24,
    avgScore: "72%",
    bestScore: "92%",
    recentMocks: [
      { title: "Technical Mock - 03", date: "18 May 2026", score: "76%", type: "code" },
      { title: "HR Mock - 02", date: "17 May 2026", score: "68%", type: "user" },
      { title: "Technical Mock - 02", date: "16 May 2026", score: "82%", type: "code" },
      { title: "HR Mock - 01", date: "15 May 2026", score: "70%", type: "user" }
    ]
  },
  answerFeedback: {
    overallScore: 74,
    breakdown: {
      content: 75,
      structure: 72,
      clarity: 76,
      confidence: 70
    },
    evaluations: [
      { question: "Explain the difference between Array and Linked List.", type: "Technical Question", date: "18 May 2026", score: "82%" },
      { question: "Tell me about yourself.", type: "HR Question", date: "17 May 2026", score: "88%" },
      { question: "What is a deadlock in OS?", type: "Technical Question", date: "18 May 2026", score: "78%" },
      { question: "Why should we hire you?", type: "HR Question", date: "15 May 2026", score: "70%" }
    ]
  }
};

export const getCompanyMatcherData = (companyName, roleName = 'Software Engineer') => {
  const companyData = mockCompanyMatcherData[companyName] || mockCompanyMatcherData['Microsoft'];
  const baseSkills = companyData.skillsMatch.skills || [];
  
  let adaptedSkills = baseSkills;
  if (roleName === 'Frontend Developer') {
    adaptedSkills = [
      { name: "JavaScript (ES6+) & TypeScript", category: "Web Dev", required: "Advanced", userLevel: "Advanced (90%)", status: "Match" },
      { name: "React / Next.js Framework", category: "Frontend", required: "Advanced", userLevel: "Advanced (88%)", status: "Match" },
      { name: "HTML5, CSS3 & Tailwind CSS", category: "Styling", required: "Advanced", userLevel: "Advanced (92%)", status: "Match" },
      { name: "REST APIs & GraphQL Integration", category: "Web Dev", required: "Intermediate", userLevel: "Intermediate (75%)", status: "Match" },
      { name: "State Management (Redux/Zustand)", category: "Frontend", required: "Intermediate", userLevel: "Intermediate (70%)", status: "Match" },
      { name: "Performance Optimization & Web Vitals", category: "Frontend", required: "Intermediate", userLevel: "Basic (45%)", status: "Gap" }
    ];
  } else if (roleName === 'Full Stack Engineer') {
    adaptedSkills = [
      { name: "React / Frontend Architecture", category: "Frontend", required: "Advanced", userLevel: "Advanced (88%)", status: "Match" },
      { name: "Node.js / Express / Java Backend", category: "Backend", required: "Advanced", userLevel: "Advanced (85%)", status: "Match" },
      { name: "SQL & NoSQL Databases", category: "Database", required: "Intermediate", userLevel: "Intermediate (75%)", status: "Match" },
      { name: "RESTful API Design & OpenAPI", category: "Backend", required: "Advanced", userLevel: "Advanced (80%)", status: "Match" },
      { name: "Docker & Containerization", category: "DevOps", required: "Basic", userLevel: "Basic (40%)", status: "Gap" }
    ];
  } else if (roleName === 'Data Analyst') {
    adaptedSkills = [
      { name: "SQL & Relational Databases", category: "Database", required: "Advanced", userLevel: "Advanced (88%)", status: "Match" },
      { name: "Python / Pandas / NumPy", category: "Data Science", required: "Intermediate", userLevel: "Intermediate (75%)", status: "Match" },
      { name: "Power BI / Tableau Dashboarding", category: "Analytics", required: "Intermediate", userLevel: "Intermediate (70%)", status: "Match" },
      { name: "Statistics & Probability", category: "Mathematics", required: "Advanced", userLevel: "Advanced (85%)", status: "Match" },
      { name: "Excel Advanced & Macros", category: "Analytics", required: "Intermediate", userLevel: "Advanced (90%)", status: "Match" }
    ];
  }

  return {
    ...companyData,
    skillsMatch: {
      matched: adaptedSkills.filter(s => s.status === 'Match').length,
      total: adaptedSkills.length,
      skills: adaptedSkills
    }
  };
};

export const getCompanyRoleData = (companyName, roleName = 'Software Engineer') => {
  if (companyRoleData[companyName] && companyRoleData[companyName][roleName]) {
    return companyRoleData[companyName][roleName];
  }
  
  return {
    jdMatch: companyName === 'Google' ? 82 : companyName === 'Amazon' ? 88 : 85,
    matchGrade: "Great Match",
    matchDesc: `Your profile aligns well with ${companyName} ${roleName} requirements`,
    requiredSkillsMatch: "16 / 20",
    skillsMatchedPct: "80%",
    campusEligibility: "Eligible",
    minCgpa: "7.0",
    expFit: "Fresher",
    expRange: "0 - 1 Yrs",
    lastMatched: "18 May 2026",
    skills: [
      { id: 1, name: `${roleName} Core Skills`, importance: "High", userSkills: "Advanced Concepts", status: "Matched", proficiency: 88, gap: "-" },
      { id: 2, name: "Problem Solving & Analytical Thinking", importance: "High", userSkills: "Problem Solving", status: "Matched", proficiency: 85, gap: "-" },
      { id: 3, name: "Database & SQL Management", importance: "Medium", userSkills: "SQL / Queries", status: "Matched", proficiency: 75, gap: "Improve" },
      { id: 4, name: "System Design & Architecture Basics", importance: "Medium", userSkills: "Basics", status: "Partial Match", proficiency: 50, gap: "Learn" }
    ],
    topMatchedAreas: ["Core Programming", "Problem Solving", "Domain Skills"],
    improvements: ["Deepen System Architecture knowledge", "Build advanced domain projects"]
  };
};
