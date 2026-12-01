/**
 * Authoritative Centralized Interview Question Bank
 * 
 * Contains verified interview questions categorized by Company, Role, Category, Difficulty, Skill tag,
 * with question-specific Ideal Answers and Key Points.
 */

export const INTERVIEW_QUESTION_BANK = [
  // ==========================================
  // TECHNICAL QUESTIONS — SOFTWARE ENGINEER
  // ==========================================
  {
    id: "int-tech-se-1",
    company: "Microsoft",
    role: "Software Engineer",
    category: "Technical",
    difficulty: "Medium",
    skill: "Data Structures",
    question: "How would you detect a cycle in a linked list, and how do you find the node where the cycle begins?",
    idealAnswer: "Use Floyd's Cycle-Finding Algorithm (Tortoise and Hare). Maintain two pointers: slow moving 1 step and fast moving 2 steps. If fast equals slow, a cycle exists. To find the start node, reset slow to the head and move both slow and fast 1 step at a time; the node where they meet is the cycle start point.",
    keyPoints: [
      "Floyd's algorithm uses two pointers (slow at 1x, fast at 2x)",
      "Time complexity is O(N) and Space complexity is O(1)",
      "Resetting slow to head and moving both at 1x speed finds the cycle entry point"
    ]
  },
  {
    id: "int-tech-se-2",
    company: "Google",
    role: "Software Engineer",
    category: "Technical",
    difficulty: "Hard",
    skill: "System Design",
    question: "Design a distributed LRU (Least Recently Used) cache system capable of handling millions of requests per second.",
    idealAnswer: "Combine a doubly linked list with a hash map for O(1) get and put operations locally. For distribution, partition keys across multiple cache nodes using Consistent Hashing. Implement read-through/write-through cache strategy, write-ahead logging for durability, and use Redis or Memcached clusters with gossip protocol for node discovery.",
    keyPoints: [
      "Local LRU cache uses Hash Map + Doubly Linked List for O(1) operations",
      "Consistent Hashing partitions keys across distributed cache nodes without massive re-sharding",
      "Eviction policy handles memory limits and TTL handles stale data"
    ]
  },
  {
    id: "int-tech-se-3",
    company: "Amazon",
    role: "Software Engineer",
    category: "Technical",
    difficulty: "Medium",
    skill: "SQL",
    question: "What is the difference between INNER JOIN, LEFT JOIN, and FULL OUTER JOIN in SQL? Give an example.",
    idealAnswer: "INNER JOIN returns only rows that have matching values in both tables. LEFT JOIN returns all rows from the left table and matched rows from the right table (filling NULL for non-matches). FULL OUTER JOIN returns all rows when there is a match in either left or right table.",
    keyPoints: [
      "INNER JOIN: Intersection of both tables",
      "LEFT JOIN: All left table records + matching right table records",
      "FULL OUTER JOIN: Union of all records from both tables"
    ]
  },

  // ==========================================
  // TECHNICAL QUESTIONS — FRONTEND DEVELOPER
  // ==========================================
  {
    id: "int-tech-fe-1",
    company: "Microsoft",
    role: "Frontend Developer",
    category: "Technical",
    difficulty: "Medium",
    skill: "JavaScript",
    question: "Explain Event Delegation in JavaScript and why it is useful for web applications.",
    idealAnswer: "Event delegation is a pattern where a single event listener is attached to a parent container element to handle events happening on its child elements, leveraging Event Bubbling. It reduces memory usage by preventing binding listeners to dozens or hundreds of individual child nodes and dynamically handles newly added DOM elements.",
    keyPoints: [
      "Leverages Event Bubbling (events propagate up the DOM tree)",
      "Attaches one listener to a parent node instead of many children",
      "Improves memory efficiency and supports dynamically added elements"
    ]
  },
  {
    id: "int-tech-fe-2",
    company: "Google",
    role: "Frontend Developer",
    category: "Technical",
    difficulty: "Medium",
    skill: "React",
    question: "How does React's Virtual DOM diffing algorithm work, and what role do 'keys' play?",
    idealAnswer: "React maintains a Virtual DOM tree representation in memory. When state updates occur, it creates a new Virtual DOM tree and runs a heuristics-based Reconciliation algorithm (O(N) complexity) to compute minimal required DOM mutations. 'Keys' give elements a stable identity across renders, allowing React to quickly identify inserted, moved, or deleted list items.",
    keyPoints: [
      "Virtual DOM diffing uses O(N) heuristic reconciliation",
      "Keys provide stable element identity across list re-renders",
      "Prevents unnecessary DOM element re-creations and preserves local state"
    ]
  },

  // ==========================================
  // TECHNICAL QUESTIONS — DATA ANALYST
  // ==========================================
  {
    id: "int-tech-da-1",
    company: "Amazon",
    role: "Data Analyst",
    category: "Technical",
    difficulty: "Easy",
    skill: "SQL",
    question: "Explain the difference between WHERE and HAVING clauses in SQL aggregation queries.",
    idealAnswer: "WHERE clause filters individual row records before any aggregations take place. HAVING clause filters aggregated groups after the GROUP BY clause has been evaluated. You cannot use aggregate functions (like SUM, COUNT, AVG) inside a WHERE clause, but you can inside a HAVING clause.",
    keyPoints: [
      "WHERE filters individual rows before grouping",
      "HAVING filters aggregated summary groups after GROUP BY",
      "Aggregate functions (COUNT, SUM, AVG) are supported in HAVING, not WHERE"
    ]
  },
  {
    id: "int-tech-da-2",
    company: "Deloitte",
    role: "Data Analyst",
    category: "Technical",
    difficulty: "Medium",
    skill: "Python",
    question: "How do Pandas loc and iloc indexing methods differ when querying a Dataframe?",
    idealAnswer: "loc is label-based indexing, selecting rows and columns using explicit index labels or boolean conditions. iloc is integer position-based indexing, selecting rows and columns using zero-based numerical positions regardless of index labels.",
    keyPoints: [
      "loc uses label names and inclusive range slicing",
      "iloc uses integer position indices and exclusive endpoint slicing",
      "loc accepts boolean conditional filters; iloc accepts integer offsets"
    ]
  },

  // ==========================================
  // HR & BEHAVIORAL QUESTIONS
  // ==========================================
  {
    id: "int-hr-1",
    company: "General",
    role: "All",
    category: "HR",
    difficulty: "Easy",
    skill: "Communication",
    question: "Tell me about yourself and why you are interested in joining our company.",
    idealAnswer: "Structure your response in three parts: Past (your background and education), Present (your current projects, skills, and technical domain), and Future (why this specific company aligns with your career goals). Focus on relevant achievements and state how your skills will add immediate value to their team.",
    keyPoints: [
      "Follow Present -> Past -> Future outline",
      "Highlight top relevant technical skills and project accomplishments",
      "Connect your goals explicitly to company values and products"
    ]
  },
  {
    id: "int-beh-1",
    company: "Amazon",
    role: "All",
    category: "Behavioral",
    difficulty: "Medium",
    skill: "Leadership",
    question: "Describe a situation where you had a tight deadline and conflicting priorities. How did you handle it?",
    idealAnswer: "Use the STAR method (Situation, Task, Action, Result). State the tight deadline context, explain how you prioritized tasks using an impact vs effort matrix or stakeholder communication, detail the specific technical or organizational actions you took to unblock progress, and highlight the successful quantifiable result delivered on time.",
    keyPoints: [
      "Structure answer using STAR (Situation, Task, Action, Result)",
      "Demonstrate structured prioritization and transparent communication",
      "Quantify outcome (e.g. delivered feature 2 days early with 100% test coverage)"
    ]
  },

  // ==========================================
  // SITUATIONAL QUESTIONS
  // ==========================================
  {
    id: "int-sit-1",
    company: "Google",
    role: "Software Engineer",
    category: "Situational",
    difficulty: "Hard",
    skill: "Problem Solving",
    question: "What would you do if a critical production service crashes during off-peak hours and you are the on-call engineer?",
    idealAnswer: "First, acknowledge the incident and assess user impact. Roll back recent deployments or switch to standby fallback servers to restore immediate availability. Communicate status clearly to stakeholders via incident channels. Then analyze logs, metrics, and core dumps to isolate the root cause, write a regression fix, and publish a blameless post-mortem report.",
    keyPoints: [
      "Prioritize service restoration (mitigation/rollback) before deep debugging",
      "Maintain active stakeholder communication via incident channels",
      "Conduct post-mortem analysis to prevent recurring failures"
    ]
  }
];

/**
 * Filter questions and dynamically generate candidate project and missing skill questions
 */
export function getFilteredInterviewQuestions({
  company = "Microsoft",
  role = "Software Engineer",
  category = "All",
  difficulty = "All",
  userProfile = null,
  uploadedResume = null,
  missingSkills = []
} = {}) {
  let questions = [...INTERVIEW_QUESTION_BANK];

  // 1. Filter by Company (include company-specific + General)
  if (company && company !== "All") {
    questions = questions.filter(q => q.company.toLowerCase() === company.toLowerCase() || q.company === "General");
  }

  // 2. Filter by Role (include role-specific + All)
  if (role && role !== "All") {
    questions = questions.filter(q => q.role.toLowerCase() === role.toLowerCase() || q.role === "All");
  }

  // 3. Filter by Category
  if (category && category !== "All") {
    questions = questions.filter(q => q.category.toLowerCase() === category.toLowerCase());
  }

  // 4. Filter by Difficulty
  if (difficulty && difficulty !== "All") {
    questions = questions.filter(q => q.difficulty.toLowerCase() === difficulty.toLowerCase());
  }

  // 5. Dynamic Project Questions Synthesis (using actual resume/profile projects)
  const candidateProjects = uploadedResume?.extractedProjects || userProfile?.projects || [];
  if (candidateProjects.length > 0 && (category === "All" || category === "Projects")) {
    candidateProjects.forEach((proj, idx) => {
      const projName = typeof proj === 'string' ? proj : proj.name || `Project ${idx + 1}`;
      const projDesc = typeof proj === 'object' ? proj.description : '';
      
      questions.unshift({
        id: `dynamic-proj-${idx}`,
        company: company || "General",
        role: role || "All",
        category: "Projects",
        difficulty: "Medium",
        skill: "System Architecture & Projects",
        question: `Can you walk me through your architectural design and challenges for the '${projName}' project?`,
        idealAnswer: `Explain your '${projName}' project using the STAR model: Explain the problem statement, why you chose your tech stack, your key contribution (${projDesc || 'core modules'}), technical challenges faced (e.g., API integration, latency optimization), and measurable outcomes achieved.`,
        keyPoints: [
          `Detail the business or technical problem solved by ${projName}`,
          `Explain tech stack choices and system component architecture`,
          `Quantify your specific individual contributions and performance results`
        ]
      });
    });
  }

  // 6. Dynamic Missing Skill Questions Synthesis (using Skill Gap missing skills)
  if (Array.isArray(missingSkills) && missingSkills.length > 0 && (category === "All" || category === "Technical")) {
    missingSkills.slice(0, 2).forEach((ms, idx) => {
      const skillName = typeof ms === 'string' ? ms : ms.name;
      if (!skillName) return;

      questions.push({
        id: `dynamic-missing-skill-${idx}`,
        company: company || "General",
        role: role || "All",
        category: "Technical",
        difficulty: "Medium",
        skill: skillName,
        question: `How would you utilize ${skillName} in a target ${role} role at ${company}?`,
        idealAnswer: `${skillName} is a core requirement for ${company} ${role} positions. Explain fundamental concepts of ${skillName}, practical use cases, and how integrating ${skillName} optimizes application development and deployment pipelines.`,
        keyPoints: [
          `Demonstrate understanding of core ${skillName} principles`,
          `Highlight real-world integration scenarios for ${role}`,
          `Connect ${skillName} to target role technical productivity`
        ]
      });
    });
  }

  return questions;
}
