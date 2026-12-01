const CONTROLLED_SKILLS = [
  "Python", "Java", "C++", "C", "C#", "Go", "Golang", "R",
  "JavaScript", "TypeScript", "React", "Next.js", "Redux", "Vue", "Angular",
  "Node.js", "Express", "Flask", "Django", "Spring Boot", "Spring",
  "SQL", "MySQL", "PostgreSQL", "MongoDB", "Redis", "DynamoDB", "BigQuery", "AWS Redshift",
  "Docker", "Kubernetes", "AWS", "Azure", "GCP", "Cloud", "Git", "GitHub", "CI/CD",
  "Data Structures", "Algorithms", "DSA", "System Design", "Distributed Systems",
  "REST APIs", "GraphQL", "Linux", "HTML", "CSS", "Tailwind CSS", "Bootstrap",
  "Power BI", "Tableau", "Excel", "Looker", "QuickSight", "Statistics", "Probability",
  "Machine Learning", "Pandas", "NumPy", "TensorFlow", "PyTorch",
  "Object Oriented Programming", "OOP", "DBMS", "Operating Systems", "Computer Networks",
  "Web Performance", "Web Workers"
];

const ACTION_VERBS = [
  "Architected", "Engineered", "Developed", "Built", "Designed", "Implemented",
  "Optimized", "Created", "Scaled", "Automated", "Orchestrated", "Led",
  "Formulated", "Managed", "Integrated", "Delivered", "Reduced", "Streamlined"
];

const WEAK_BULLET_PHRASES = [
  { regex: /^(?:[•\-*]\s*)?worked\s+on\b/i, suggested: "Engineered / Developed", reason: 'Replace passive "Worked on" with a specific delivery verb.' },
  { regex: /^(?:[•\-*]\s*)?helped\s+(?:with|in|to)?\b/i, suggested: "Collaborated / Implemented", reason: 'Replace vague "Helped" with your direct technical contribution.' },
  { regex: /^(?:[•\-*]\s*)?responsible\s+for\b/i, suggested: "Managed / Led", reason: 'Replace "Responsible for" with an outcome-driven ownership verb.' },
  { regex: /^(?:[•\-*]\s*)?assisted\s+(?:with|in)?\b/i, suggested: "Supported / Built", reason: 'Replace "Assisted" with the concrete system or feature you built.' },
  { regex: /^(?:[•\-*]\s*)?(?:made|did)\b/i, suggested: "Created / Built", reason: 'Replace informal "Made/Did" with a stronger engineering verb.' },
  { regex: /^(?:[•\-*]\s*)?handled\b/i, suggested: "Orchestrated / Managed", reason: 'Replace "Handled" with an explicit action verb.' }
];

const SECTION_PATTERNS = [
  { name: "Skills", regex: /^(?:technical\s+)?skills|technologies|tech\s*stack/i },
  { name: "Projects", regex: /^(?:key\s+|academic\s+|personal\s+)?projects/i },
  { name: "Experience", regex: /^(?:work\s+|professional\s+)?experience|internships?/i },
  { name: "Education", regex: /^education|academic/i },
  { name: "Certifications", regex: /^certifications?|achievements|awards/i },
  { name: "Summary", regex: /^(?:professional\s+|career\s+)?summary|objective|profile/i }
];

function buildSkillRegex(keyword) {
  const escaped = keyword.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
  if (keyword === "C") {
    return /(?:^|[\s,;|/(\[])C(?=[\s,;|/)\]]|$)/;
  }
  if (keyword === "R") {
    return /(?:^|[\s,;|/(\[])R(?=[\s,;|/)\]]|$)/;
  }
  if (keyword === "Java") {
    return /(?:^|[^a-zA-Z0-9#+])Java(?![sS]cript)(?:$|[^a-zA-Z0-9#+])/i;
  }
  if (keyword === "Spring") {
    return /(?:^|[^a-zA-Z0-9#+])Spring(?:\s+(?:Boot|Framework|MVC))?(?:$|[^a-zA-Z0-9#+])/i;
  }
  if (keyword === "Cloud") {
    return /(?:^|[^a-zA-Z0-9#+])Cloud(?:\s+(?:Computing|Fundamentals|Services))?(?:$|[^a-zA-Z0-9#+])/i;
  }
  return new RegExp(`(?:^|[^a-zA-Z0-9#+])${escaped}(?:$|[^a-zA-Z0-9#+])`, 'i');
}

function extractBranchFromText(text) {
  const lower = text.toLowerCase();
  if (lower.includes('computer science') || /\bcse\b/i.test(text)) {
    return 'Computer Science Engineering';
  }
  if (lower.includes('information technology') || /\bb\.?\s*tech\s+it\b/i.test(text) || /\bbranch\s*[:=-]\s*it\b/i.test(text)) {
    return 'Information Technology';
  }
  if (lower.includes('electronics & communication') || lower.includes('electronics and communication') || /\bece\b/i.test(text)) {
    return 'Electronics & Communication Engineering';
  }
  if (lower.includes('electrical & electronics') || lower.includes('electrical and electronics') || /\beee\b/i.test(text)) {
    return 'Electrical & Electronics Engineering';
  }
  if (lower.includes('mechanical engineering') || /\bmech\b/i.test(text)) {
    return 'Mechanical Engineering';
  }
  if (lower.includes('civil engineering')) {
    return 'Civil Engineering';
  }
  if (lower.includes('data science') || lower.includes('artificial intelligence')) {
    return 'Computer Science (AI & Data Science)';
  }
  return null;
}

function extractDegreeFromText(text) {
  if (/\bb\.?\s*tech\b|bachelor of technology/i.test(text)) return 'B.Tech';
  if (/\bb\.?\s*e\b|bachelor of engineering/i.test(text)) return 'B.E';
  if (/\bm\.?\s*tech\b|master of technology/i.test(text)) return 'M.Tech';
  if (/\bmca\b|master of computer applications/i.test(text)) return 'MCA';
  if (/\bbca\b|bachelor of computer applications/i.test(text)) return 'BCA';
  if (/\bb\.?\s*sc\b|bachelor of science/i.test(text)) return 'B.Sc';
  if (/\bbachelor/i.test(text)) return 'Bachelor';
  return null;
}

function extractGradYearFromText(text, educationLines = []) {
  const labeled = text.match(/(?:graduation(?:\s+year)?|graduating|class\s+of|batch(?:\s+of)?|passout|expected)\s*[:=-]?\s*(?:[A-Za-z]+\s+)?(20[1-3]\d)/i);
  if (labeled && labeled[1]) return labeled[1];

  const rangeMatch = text.match(/20[1-2]\d\s*[-–—to]+\s*(20[2-3]\d)/i);
  if (rangeMatch && rangeMatch[1]) return rangeMatch[1];

  const nearDegree = text.match(/(?:b\.?\s*tech|b\.?\s*e|m\.?\s*tech|mca|bca|b\.?\s*sc|bachelor)[^\r\n]{0,80}\b(20[1-3]\d)\b/i);
  if (nearDegree && nearDegree[1]) return nearDegree[1];

  for (const line of educationLines) {
    const yr = line.match(/\b(20[1-3]\d)\b/);
    if (yr && yr[1]) return yr[1];
  }

  return null;
}

export function parseResumeContent(text, fileName = "Resume.pdf", fileSize = 0) {
  if (!text || typeof text !== 'string' || text.trim().length < 10) {
    return null;
  }

  const cleanText = text.trim();
  const lowerText = cleanText.toLowerCase();
  const lines = cleanText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const words = cleanText.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  // 1. Extract Name
  let name = null;
  const nameLabelMatch = cleanText.match(/Name\s*[:=-]\s*([^\r\n]+)/i);
  if (nameLabelMatch && nameLabelMatch[1]) {
    name = nameLabelMatch[1].trim();
  } else {
    for (let i = 0; i < Math.min(5, lines.length); i++) {
      const line = lines[i];
      if (
        line.length >= 2 &&
        line.length < 40 &&
        !line.includes('@') &&
        !line.includes('http') &&
        !/\d/.test(line) &&
        !line.toLowerCase().includes('resume') &&
        !line.toLowerCase().includes('curriculum') &&
        !SECTION_PATTERNS.some(s => s.regex.test(line)) &&
        /^[A-Za-z.\s-]+$/.test(line)
      ) {
        name = line;
        break;
      }
    }
  }

  // 2. Extract Email & Phone
  const emailMatch = cleanText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/i);
  const email = emailMatch ? emailMatch[0].trim() : null;

  const phoneMatch = cleanText.match(/(?:\+?\d{1,3}[-.\s]?)?(?:\(?\d{3,5}\)?[-.\s]?){1,2}\d{4,5}/);
  const phone = phoneMatch && phoneMatch[0].replace(/\D/g, '').length >= 10 && phoneMatch[0].replace(/\D/g, '').length <= 15
    ? phoneMatch[0].trim()
    : null;

  // 3. Extract CGPA (0.0 - 10.0)
  let cgpa = null;
  const cgpaLabelMatch = cleanText.match(/(?:cgpa|gpa|pointer)\s*[:=-]?\s*(\d+(?:\.\d+)?)(?:\s*\/\s*10)?/i);
  if (cgpaLabelMatch && cgpaLabelMatch[1]) {
    const val = parseFloat(cgpaLabelMatch[1]);
    if (!isNaN(val) && val >= 0 && val <= 10) {
      cgpa = cgpaLabelMatch[1];
    }
  } else {
    const ratioMatch = cleanText.match(/(\d(?:\.\d+)?)\s*\/\s*10\b/);
    if (ratioMatch) {
      const val = parseFloat(ratioMatch[1]);
      if (!isNaN(val) && val >= 0 && val <= 10) {
        cgpa = ratioMatch[1];
      }
    }
  }

  // 4. Scan lines by section
  let currentSection = "General";
  const detectedSectionSet = new Set();
  const sectionLines = {};
  const extractedProjects = [];
  const extractedExperience = [];
  const bulletLines = [];

  for (const line of lines) {
    const matchedSection = SECTION_PATTERNS.find(s => s.regex.test(line) && line.length < 45);
    if (matchedSection) {
      currentSection = matchedSection.name;
      detectedSectionSet.add(matchedSection.name);
      continue;
    }

    if (!sectionLines[currentSection]) sectionLines[currentSection] = [];
    sectionLines[currentSection].push(line);

    if (/^[•\-*]\s+/.test(line)) {
      bulletLines.push(line);
    }

    if (currentSection === "Projects" && line.length > 8) {
      extractedProjects.push(line.replace(/^[•\-*]\s*/, ''));
    } else if (currentSection === "Experience" && line.length > 8) {
      extractedExperience.push(line.replace(/^[•\-*]\s*/, ''));
    }
  }

  // 5. Extract Degree, Branch, College & Graduation Year
  const degree = extractDegreeFromText(cleanText);
  const branch = extractBranchFromText(cleanText);
  const combinedEducation = degree && branch ? `${degree} — ${branch}` : (degree || branch || null);
  const gradYear = extractGradYearFromText(cleanText, sectionLines.Education || []);

  let college = null;
  for (const line of lines) {
    if (/(?:university|institute|college|school|academy)/i.test(line) && line.length < 80) {
      college = line.replace(/college\s*[:=]?/i, '').trim();
      break;
    }
  }

  // 6. Backlogs only if explicitly stated
  let backlogs = null;
  const noBacklogMatch = /\b(?:no|zero|0)\s+(?:active\s+)?backlogs?\b|\bbacklogs?\s*[:=-]\s*(?:none|nil|0|no)\b/i.test(cleanText);
  if (noBacklogMatch) {
    backlogs = 0;
  } else {
    const backlogNumMatch = cleanText.match(/(?:active\s+)?backlogs?\s*[:=-]?\s*(\d+)/i);
    if (backlogNumMatch && backlogNumMatch[1]) {
      backlogs = parseInt(backlogNumMatch[1], 10);
    }
  }

  // 7. Extract Tech Skills & Real Evidence
  const extractedSkills = [];
  const skillEvidence = {};

  for (const keyword of CONTROLLED_SKILLS) {
    const regex = buildSkillRegex(keyword);
    if (!regex.test(cleanText)) continue;

    extractedSkills.push(keyword);

    const matchedSections = new Set();
    let bestSnippet = null;
    let mentions = 0;

    let activeSec = "General";
    for (const line of lines) {
      const secHeader = SECTION_PATTERNS.find(s => s.regex.test(line) && line.length < 45);
      if (secHeader) {
        activeSec = secHeader.name;
        continue;
      }
      if (regex.test(line)) {
        mentions += 1;
        matchedSections.add(activeSec);
        if (!bestSnippet || activeSec === "Projects" || activeSec === "Experience") {
          bestSnippet = line.length > 110 ? `${line.slice(0, 107)}...` : line;
        }
      }
    }

    skillEvidence[keyword] = {
      mentions,
      sections: Array.from(matchedSections),
      snippet: bestSnippet || keyword
    };
  }

  // 8. Action Verbs & Weak Bullet Detection
  const detectedActionVerbs = ACTION_VERBS.filter(verb => new RegExp(`\\b${verb}\\b`, 'i').test(cleanText));
  const missingActionVerbs = ACTION_VERBS.filter(verb => !detectedActionVerbs.includes(verb)).slice(0, 10);

  const weakBullets = [];
  for (const line of lines) {
    for (const rule of WEAK_BULLET_PHRASES) {
      if (rule.regex.test(line)) {
        weakBullets.push({
          original: line.length > 110 ? `${line.slice(0, 107)}...` : line,
          suggestedVerb: rule.suggested,
          reason: rule.reason
        });
        break;
      }
    }
  }

  // 9. Real Section Presence Flags
  const contactCount = [name, email, phone].filter(Boolean).length;
  const hasContact = contactCount >= 2;
  const hasSummary = (sectionLines.Summary && sectionLines.Summary.length > 0) || /\b(?:objective|summary)\b/i.test(cleanText);
  const hasEducation = Boolean(degree || branch || college || cgpa || detectedSectionSet.has("Education"));
  const hasSkillsSection = detectedSectionSet.has("Skills") || extractedSkills.length > 0;
  const hasProjects = extractedProjects.length > 0 || detectedSectionSet.has("Projects") || /\bprojects?\b/i.test(cleanText);
  const hasExperience = extractedExperience.length > 0 || detectedSectionSet.has("Experience") || /\b(?:experience|internship|intern)\b/i.test(cleanText);
  const hasCertifications = detectedSectionSet.has("Certifications") || /\b(?:certifications?|certified)\b/i.test(cleanText);
  const hasMetrics = /\d+%/.test(cleanText) || /\d+x\b/i.test(cleanText) || /\$\d+/.test(cleanText) || /\b\d+\s*(?:ms|sec|users|requests|projects|clients)\b/i.test(cleanText);

  const expectedSections = ["Summary", "Education", "Skills", "Projects", "Experience", "Certifications"];
  const detectedSections = expectedSections.filter(s => {
    if (s === "Summary") return hasSummary;
    if (s === "Education") return hasEducation;
    if (s === "Skills") return hasSkillsSection;
    if (s === "Projects") return hasProjects;
    if (s === "Experience") return hasExperience;
    if (s === "Certifications") return hasCertifications;
    return false;
  });
  const missingSections = expectedSections.filter(s => !detectedSections.includes(s));

  // 10. Real Measurable ATS Compatibility Score (0 - 100)
  const contactPts = (name ? 7 : 0) + (email ? 7 : 0) + (phone ? 6 : 0);
  const eduPts = (degree ? 5 : 0) + (branch ? 5 : 0) + (college ? 5 : 0) + (cgpa ? 5 : 0);
  const skillsPts = Math.min(25, extractedSkills.length * 3);
  const projExpPts = (hasProjects ? 10 : 0) + (hasExperience ? 10 : 0);
  const impactPts = (detectedActionVerbs.length >= 2 ? 7 : detectedActionVerbs.length * 3) + (hasMetrics ? 8 : 0);

  const finalScore = Math.min(100, Math.max(0, contactPts + eduPts + skillsPts + projExpPts + impactPts));

  const atsFactors = [
    { label: "Contact Header", points: contactPts, maxPoints: 20, detail: `${contactCount}/3 contact fields detected` },
    { label: "Education Details", points: eduPts, maxPoints: 20, detail: `${[degree, branch, college, cgpa].filter(Boolean).length}/4 academic fields detected` },
    { label: "Technical Skills", points: skillsPts, maxPoints: 25, detail: `${extractedSkills.length} recognized technical skills` },
    { label: "Projects & Experience", points: projExpPts, maxPoints: 20, detail: `${hasProjects ? 'Projects' : 'No Projects'} • ${hasExperience ? 'Experience' : 'No Experience'}` },
    { label: "Action Verbs & Metrics", points: impactPts, maxPoints: 15, detail: `${detectedActionVerbs.length} strong verbs • ${hasMetrics ? 'Metrics present' : 'No metrics detected'}` }
  ];

  let scoreBadge = "Needs Optimization";
  let atsGrade = "C Tier";
  if (finalScore >= 85) {
    scoreBadge = "Strong Score";
    atsGrade = "A+ Tier";
  } else if (finalScore >= 70) {
    scoreBadge = "Good Score";
    atsGrade = "A Tier";
  } else if (finalScore >= 50) {
    scoreBadge = "Fair Score";
    atsGrade = "B Tier";
  }

  // 11. Real Formatting & Structure Checks (NO fake 10/10)
  const headingCount = detectedSectionSet.size;
  const bulletCount = bulletLines.length;
  const avgLineLen = lines.length > 0 ? Math.round(cleanText.length / lines.length) : 0;

  const formattingChecks = [
    {
      label: "Section Headings Structure",
      status: headingCount >= 3 ? `Passed (${headingCount} headings)` : `Needs Review (${headingCount} headings)`,
      passed: headingCount >= 3
    },
    {
      label: "Contact Information Header",
      status: contactCount >= 2 ? `Passed (${contactCount}/3 fields)` : `Incomplete (${contactCount}/3 fields)`,
      passed: contactCount >= 2
    },
    {
      label: "Parseable Bullet Points",
      status: bulletCount >= 2 ? `Passed (${bulletCount} bullets)` : `Needs Improvement (${bulletCount} found)`,
      passed: bulletCount >= 2
    },
    {
      label: "Readability & Document Length",
      status: wordCount >= 120 && wordCount <= 900
        ? `Passed (${wordCount} words)`
        : wordCount < 120
          ? `Too Short (${wordCount} words)`
          : `Dense (${wordCount} words)`,
      passed: wordCount >= 120 && wordCount <= 900
    },
    {
      label: "Line Separation & Layout",
      status: lines.length >= 6 && avgLineLen <= 140 ? "Passed" : "Needs Review",
      passed: lines.length >= 6 && avgLineLen <= 140
    }
  ];

  const passedFormattingCount = formattingChecks.filter(c => c.passed).length;
  const formattingSummary = `${passedFormattingCount === 5 ? 'Passed' : 'Needs Review'} (${passedFormattingCount}/5)`;

  // 12. 7-Category Content Breakdown
  const contentBreakdown = [
    { label: "Contact Information", pct: Math.round((contactCount / 3) * 100), color: contactCount >= 2 ? "#10b981" : "#ef4444" },
    { label: "Career Summary / Objective", pct: hasSummary ? 100 : 0, color: hasSummary ? "#10b981" : "#ef4444" },
    { label: "Education", pct: Math.round(([degree, branch, college, cgpa].filter(Boolean).length / 4) * 100), color: hasEducation ? "#10b981" : "#ef4444" },
    { label: "Technical Skills", pct: Math.min(100, extractedSkills.length * 12), color: extractedSkills.length >= 5 ? "#10b981" : "#f59e0b" },
    { label: "Projects", pct: hasProjects ? (hasMetrics ? 100 : 75) : 0, color: hasProjects ? "#10b981" : "#ef4444" },
    { label: "Experience", pct: hasExperience ? (hasMetrics ? 100 : 75) : 0, color: hasExperience ? "#10b981" : "#f59e0b" },
    { label: "Certifications", pct: hasCertifications ? 100 : 0, color: hasCertifications ? "#10b981" : "#64748b" }
  ];

  // 13. Sections Overview Audit Table
  const sectionsOverview = [
    {
      section: "Contact Information",
      status: contactCount === 3 ? "Good" : contactCount > 0 ? "Improve" : "Missing",
      statusText: contactCount === 3
        ? `Detected Name (${name}), Email (${email}), and Phone (${phone}).`
        : contactCount > 0
          ? `Detected ${[name && 'Name', email && 'Email', phone && 'Phone'].filter(Boolean).join(', ')}; missing ${[!name && 'Name', !email && 'Email', !phone && 'Phone'].filter(Boolean).join(', ')}.`
          : "No name, email, or phone detected in document."
    },
    {
      section: "Career Summary / Objective",
      status: hasSummary ? "Good" : "Missing",
      statusText: hasSummary ? "Summary / Objective section detected." : "Add a concise 2-3 line career summary tailored to your target role."
    },
    {
      section: "Education",
      status: (degree && branch && cgpa) ? "Good" : hasEducation ? "Improve" : "Missing",
      statusText: hasEducation
        ? `Detected: ${[degree, branch, college, cgpa && `CGPA ${cgpa}`, gradYear && `Class of ${gradYear}`].filter(Boolean).join(' • ')}.`
        : "Add degree, branch, institution name, CGPA, and graduation year."
    },
    {
      section: "Technical Skills",
      status: extractedSkills.length >= 5 ? "Good" : extractedSkills.length > 0 ? "Improve" : "Missing",
      statusText: extractedSkills.length > 0
        ? `${extractedSkills.length} technical skill(s) detected from document text.`
        : "No recognized technical skills detected. Add an explicit Skills section."
    },
    {
      section: "Projects",
      status: hasProjects ? (hasMetrics ? "Good" : "Improve") : "Missing",
      statusText: hasProjects
        ? (hasMetrics ? `Projects detected with measurable metrics (${extractedProjects.length} project line(s)).` : "Projects detected, but add quantified outcomes (e.g., %, latency, users).")
        : "No Projects section detected. Include 2-3 technical projects with outcomes."
    },
    {
      section: "Experience",
      status: hasExperience ? "Good" : "Missing",
      statusText: hasExperience
        ? `${extractedExperience.length || 1} experience/internship line(s) detected.`
        : "No Experience / Internship section detected (optional for freshers, add internships if applicable)."
    },
    {
      section: "Certifications",
      status: hasCertifications ? "Good" : "Missing",
      statusText: hasCertifications ? "Certifications / Achievements section detected." : "No certifications detected (optional — add relevant verified credentials if you hold any)."
    }
  ];

  // 14. Content Breakdown Boxes
  const contentBreakdownBoxes = [
    {
      title: "Quantified Accomplishments",
      desc: hasMetrics ? "Numerical metrics (%, x, $, or volume) found in document." : "No measurable metrics detected in project or experience bullets.",
      status: hasMetrics ? "Good" : "Needs Review",
      badgeColor: hasMetrics ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" : "bg-amber-500/15 text-amber-400 border-amber-500/30"
    },
    {
      title: "Technical Keywords",
      desc: `${extractedSkills.length} recognized technical skills found in text.`,
      status: extractedSkills.length >= 6 ? "Strong" : extractedSkills.length >= 3 ? "Basic" : "Low",
      badgeColor: extractedSkills.length >= 6 ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" : "bg-amber-500/15 text-amber-400 border-amber-500/30"
    },
    {
      title: "Action Verbs Used",
      desc: detectedActionVerbs.length > 0 ? `${detectedActionVerbs.length} strong verb(s) found (${detectedActionVerbs.slice(0, 4).join(', ')}).` : "No strong technical action verbs detected.",
      status: detectedActionVerbs.length >= 3 ? "Good" : detectedActionVerbs.length > 0 ? "Fair" : "Low",
      badgeColor: detectedActionVerbs.length >= 3 ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" : "bg-amber-500/15 text-amber-400 border-amber-500/30"
    },
    {
      title: "Weak Bullet Phrasing",
      desc: weakBullets.length > 0 ? `${weakBullets.length} passive bullet line(s) detected (e.g., "Worked on").` : "No passive bullet starters detected.",
      status: weakBullets.length === 0 ? "Good" : "Improve",
      badgeColor: weakBullets.length === 0 ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" : "bg-amber-500/15 text-amber-400 border-amber-500/30"
    }
  ];

  // 15. Real Document-Driven Top Suggestions
  const suggestions = [];
  if (contactCount < 3) {
    const missingContact = [!name && 'Full Name', !email && 'Email', !phone && 'Phone'].filter(Boolean).join(', ');
    suggestions.push(`Add missing contact details (${missingContact}) at the top of your resume.`);
  }
  if (!hasSummary) {
    suggestions.push("Add a concise 2-3 line Career Summary highlighting your target role and core stack.");
  }
  if (!hasEducation || !cgpa) {
    suggestions.push("Include complete Education details (Degree, Branch, Institution, CGPA, and Graduation Year).");
  }
  if (extractedSkills.length < 5) {
    suggestions.push(`Only ${extractedSkills.length} technical skill(s) detected. List explicit languages, frameworks, and tools in a dedicated Skills section.`);
  }
  if (!hasProjects) {
    suggestions.push("Add a Projects section detailing 2-3 technical builds and the technologies used.");
  }
  if (!hasMetrics) {
    suggestions.push("Quantify project or internship impact with numbers (e.g., 'Reduced query time by 40%' or 'Served 500+ users').");
  }
  if (weakBullets.length > 0) {
    suggestions.push(`Strengthen ${weakBullets.length} passive bullet(s) using action verbs like ${missingActionVerbs.slice(0, 3).join(', ')}.`);
  } else if (detectedActionVerbs.length < 3) {
    suggestions.push(`Start bullet points with strong action verbs such as ${missingActionVerbs.slice(0, 4).join(', ')}.`);
  }
  if (bulletCount < 2) {
    suggestions.push("Format project and experience details as concise bullet points rather than dense paragraphs.");
  }
  if (suggestions.length === 0) {
    suggestions.push("Core resume sections, action verbs, and metrics look solid—tailor keywords directly to each target job description.");
  }

  return {
    name: fileName,
    size: fileSize,
    wordCount,
    uploadedAt: new Date().toLocaleString('en-US', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
    rawText: cleanText,
    atsScore: finalScore,
    atsFactors,
    scoreBadge,
    atsGrade,
    atsMessage: `Scored ${finalScore}% across ${wordCount} words in "${fileName}" (${extractedSkills.length} skills, ${detectedSections.length}/${expectedSections.length} sections).`,
    keywordMatchRate: `${Math.min(100, Math.round((extractedSkills.length / 10) * 100))}%`,
    parsedSkillsCount: `${extractedSkills.length} / ${CONTROLLED_SKILLS.length}`,
    extractedSkills,
    skillEvidence,
    extractedName: name || "Not detected",
    extractedCgpa: cgpa || "Not detected",
    extractedEmail: email || "Not detected",
    extractedPhone: phone || "Not detected",
    extractedDegree: degree || "Not detected",
    extractedBranch: branch || "Not detected",
    extractedEducation: combinedEducation || "Not detected",
    extractedCollege: college || "Not detected",
    extractedGradYear: gradYear || "Not detected",
    extractedBacklogs: backlogs,
    extractedProjects: extractedProjects.slice(0, 6),
    extractedExperience: extractedExperience.slice(0, 6),
    detectedSections,
    missingSections,
    formattingSummary,
    formattingChecks,
    contentBreakdown,
    actionVerbs: detectedActionVerbs,
    missingActionVerbs,
    weakBullets,
    contentBreakdownBoxes,
    sectionsOverview,
    topSuggestions: suggestions
  };
}
