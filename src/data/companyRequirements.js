/**
 * Authoritative Single Source of Truth for Company & Role Requirements
 * 
 * Used across Company Matcher, Skill Gap Roadmap, Dashboard Overview, and AI Copilot.
 */

export const COMPANY_ROLE_REQUIREMENTS = {
  Microsoft: {
    "Software Engineer": {
      company: "Microsoft",
      role: "Software Engineer",
      minimumCGPA: 7.0,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "Electronics & Communication Engineering", "CSE", "IT", "ECE"],
      maximumBacklogs: 0,
      package: "₹18,00,000 / yr",
      location: "Bangalore, India",
      jobDescription: "Architect scalable backend services, optimize data structures, and build high-performance cloud microservices.",
      requiredSkills: [
        { name: "Data Structures & Algorithms", category: "Core CS", importance: "High" },
        { name: "Object Oriented Programming (Java/C++)", category: "Core CS", importance: "High" },
        { name: "System Design Basics", category: "Architecture", importance: "High" },
        { name: "SQL & Relational Databases", category: "Database", importance: "High" },
        { name: "REST APIs & Web Services", category: "Web Dev", importance: "Medium" },
        { name: "Git & Version Control", category: "Tools", importance: "Medium" },
        { name: "Docker & Containerization", category: "DevOps", importance: "Medium" },
        { name: "Azure / Cloud Fundamentals", category: "Cloud", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "C++", category: "Core CS" },
        { name: "Kubernetes", category: "DevOps" }
      ]
    },
    "Frontend Developer": {
      company: "Microsoft",
      role: "Frontend Developer",
      minimumCGPA: 7.0,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "Electronics & Communication Engineering", "CSE", "IT", "ECE"],
      maximumBacklogs: 0,
      package: "₹16,50,000 / yr",
      location: "Bangalore, India",
      jobDescription: "Build accessible, pixel-perfect user interfaces and web applications using modern JavaScript frameworks.",
      requiredSkills: [
        { name: "JavaScript", category: "Frontend", importance: "High" },
        { name: "React", category: "Frontend", importance: "High" },
        { name: "HTML & CSS", category: "Styling", importance: "High" },
        { name: "TypeScript", category: "Frontend", importance: "Medium" },
        { name: "REST APIs & Web Services", category: "Web Dev", importance: "Medium" },
        { name: "Git & Version Control", category: "Tools", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "Next.js", category: "Frontend" },
        { name: "Tailwind CSS", category: "Styling" }
      ]
    },
    "Full Stack Engineer": {
      company: "Microsoft",
      role: "Full Stack Engineer",
      minimumCGPA: 7.5,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "CSE", "IT"],
      maximumBacklogs: 0,
      package: "₹19,00,000 / yr",
      location: "Hyderabad, India",
      jobDescription: "Develop end-to-end features spanning React frontend interfaces, Node/Java microservices, and database layers.",
      requiredSkills: [
        { name: "JavaScript", category: "Frontend", importance: "High" },
        { name: "React", category: "Frontend", importance: "High" },
        { name: "Java", category: "Core CS", importance: "High" },
        { name: "SQL & Relational Databases", category: "Database", importance: "High" },
        { name: "REST APIs & Web Services", category: "Web Dev", importance: "High" },
        { name: "System Design Basics", category: "Architecture", importance: "Medium" },
        { name: "Docker & Containerization", category: "DevOps", importance: "Medium" },
        { name: "Git & Version Control", category: "Tools", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "Node.js", category: "Backend" },
        { name: "Azure / Cloud Fundamentals", category: "Cloud" }
      ]
    },
    "Data Analyst": {
      company: "Microsoft",
      role: "Data Analyst",
      minimumCGPA: 7.0,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "Electronics & Communication Engineering", "CSE", "IT", "ECE"],
      maximumBacklogs: 0,
      package: "₹14,00,000 / yr",
      location: "Bangalore, India",
      jobDescription: "Extract insights from complex telemetry data using SQL queries, statistical models, and interactive BI dashboards.",
      requiredSkills: [
        { name: "SQL & Relational Databases", category: "Database", importance: "High" },
        { name: "Python", category: "Data Science", importance: "High" },
        { name: "Power BI / Data Visualization", category: "Analytics", importance: "High" },
        { name: "Statistics & Probability", category: "Mathematics", importance: "Medium" },
        { name: "Excel & Data Manipulation", category: "Analytics", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "Pandas & NumPy", category: "Data Science" },
        { name: "R", category: "Analytics" }
      ]
    }
  },
  Google: {
    "Software Engineer": {
      company: "Google",
      role: "Software Engineer",
      minimumCGPA: 8.0,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "CSE", "IT"],
      maximumBacklogs: 0,
      package: "₹24,00,000 / yr",
      location: "Bangalore, India",
      jobDescription: "Solve algorithmic challenges, optimize distributed infrastructure, and write highly efficient enterprise code.",
      requiredSkills: [
        { name: "Data Structures & Algorithms", category: "Core CS", importance: "High" },
        { name: "C++", category: "Core CS", importance: "High" },
        { name: "Java", category: "Core CS", importance: "High" },
        { name: "System Design Basics", category: "Architecture", importance: "High" },
        { name: "Operating Systems & Concurrency", category: "Core CS", importance: "High" },
        { name: "Python", category: "Core CS", importance: "Medium" },
        { name: "SQL & Relational Databases", category: "Database", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "GCP / Cloud Fundamentals", category: "Cloud" },
        { name: "Distributed Systems", category: "Architecture" }
      ]
    },
    "Frontend Developer": {
      company: "Google",
      role: "Frontend Developer",
      minimumCGPA: 7.5,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "CSE", "IT"],
      maximumBacklogs: 0,
      package: "₹20,00,000 / yr",
      location: "Bangalore, India",
      jobDescription: "Engineer responsive, high-performance user experiences for Google web products.",
      requiredSkills: [
        { name: "JavaScript", category: "Frontend", importance: "High" },
        { name: "TypeScript", category: "Frontend", importance: "High" },
        { name: "React", category: "Frontend", importance: "High" },
        { name: "HTML & CSS", category: "Styling", importance: "High" },
        { name: "Web Performance & Optimization", category: "Frontend", importance: "Medium" },
        { name: "Git & Version Control", category: "Tools", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "Angular", category: "Frontend" },
        { name: "Web Workers", category: "Frontend" }
      ]
    },
    "Full Stack Engineer": {
      company: "Google",
      role: "Full Stack Engineer",
      minimumCGPA: 8.0,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "CSE", "IT"],
      maximumBacklogs: 0,
      package: "₹25,00,000 / yr",
      location: "Hyderabad, India",
      jobDescription: "Design, build, and deploy robust end-to-end applications across web clients and cloud backends.",
      requiredSkills: [
        { name: "Data Structures & Algorithms", category: "Core CS", importance: "High" },
        { name: "JavaScript", category: "Frontend", importance: "High" },
        { name: "Python", category: "Core CS", importance: "High" },
        { name: "React", category: "Frontend", importance: "High" },
        { name: "System Design Basics", category: "Architecture", importance: "High" },
        { name: "SQL & Relational Databases", category: "Database", importance: "Medium" },
        { name: "REST APIs & Web Services", category: "Web Dev", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "Go / Golang", category: "Backend" },
        { name: "Docker & Containerization", category: "DevOps" }
      ]
    },
    "Data Analyst": {
      company: "Google",
      role: "Data Analyst",
      minimumCGPA: 7.5,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "CSE", "IT"],
      maximumBacklogs: 0,
      package: "₹18,00,000 / yr",
      location: "Bangalore, India",
      jobDescription: "Derive key metrics and automated reporting tools to optimize search, ad, and cloud business decisions.",
      requiredSkills: [
        { name: "SQL & Relational Databases", category: "Database", importance: "High" },
        { name: "Python", category: "Data Science", importance: "High" },
        { name: "Statistics & Probability", category: "Mathematics", importance: "High" },
        { name: "Power BI / Data Visualization", category: "Analytics", importance: "Medium" },
        { name: "Excel & Data Manipulation", category: "Analytics", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "BigQuery", category: "Database" },
        { name: "Looker", category: "Analytics" }
      ]
    }
  },
  Amazon: {
    "Software Engineer": {
      company: "Amazon",
      role: "Software Engineer",
      minimumCGPA: 7.5,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "Electronics & Communication Engineering", "CSE", "IT", "ECE"],
      maximumBacklogs: 0,
      package: "₹20,00,000 / yr",
      location: "Hyderabad, India",
      jobDescription: "Build resilient, distributed microservices supporting high-concurrency retail and AWS systems.",
      requiredSkills: [
        { name: "Data Structures & Algorithms", category: "Core CS", importance: "High" },
        { name: "Java", category: "Core CS", importance: "High" },
        { name: "Object Oriented Programming (Java/C++)", category: "Core CS", importance: "High" },
        { name: "System Design Basics", category: "Architecture", importance: "High" },
        { name: "SQL & Relational Databases", category: "Database", importance: "Medium" },
        { name: "AWS / Cloud Services", category: "Cloud", importance: "Medium" },
        { name: "REST APIs & Web Services", category: "Web Dev", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "DynamoDB", category: "Database" },
        { name: "Docker & Containerization", category: "DevOps" }
      ]
    },
    "Frontend Developer": {
      company: "Amazon",
      role: "Frontend Developer",
      minimumCGPA: 7.0,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "Electronics & Communication Engineering", "CSE", "IT", "ECE"],
      maximumBacklogs: 0,
      package: "₹16,00,000 / yr",
      location: "Bangalore, India",
      jobDescription: "Create fast, responsive customer-facing shopping and console workflows.",
      requiredSkills: [
        { name: "JavaScript", category: "Frontend", importance: "High" },
        { name: "React", category: "Frontend", importance: "High" },
        { name: "HTML & CSS", category: "Styling", importance: "High" },
        { name: "TypeScript", category: "Frontend", importance: "Medium" },
        { name: "REST APIs & Web Services", category: "Web Dev", importance: "Medium" },
        { name: "Git & Version Control", category: "Tools", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "Redux", category: "Frontend" },
        { name: "AWS S3 / CloudFront", category: "Cloud" }
      ]
    },
    "Full Stack Engineer": {
      company: "Amazon",
      role: "Full Stack Engineer",
      minimumCGPA: 7.5,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "CSE", "IT"],
      maximumBacklogs: 0,
      package: "₹21,00,000 / yr",
      location: "Hyderabad, India",
      jobDescription: "Develop full stack cloud services with Java backends and React frontends.",
      requiredSkills: [
        { name: "Java", category: "Core CS", importance: "High" },
        { name: "JavaScript", category: "Frontend", importance: "High" },
        { name: "React", category: "Frontend", importance: "High" },
        { name: "SQL & Relational Databases", category: "Database", importance: "High" },
        { name: "AWS / Cloud Services", category: "Cloud", importance: "Medium" },
        { name: "REST APIs & Web Services", category: "Web Dev", importance: "Medium" },
        { name: "System Design Basics", category: "Architecture", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "Spring Boot", category: "Backend" },
        { name: "Docker & Containerization", category: "DevOps" }
      ]
    },
    "Data Analyst": {
      company: "Amazon",
      role: "Data Analyst",
      minimumCGPA: 7.0,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "Electronics & Communication Engineering", "CSE", "IT", "ECE"],
      maximumBacklogs: 0,
      package: "₹15,00,000 / yr",
      location: "Hyderabad, India",
      jobDescription: "Analyze supply chain metrics and customer behavior patterns to optimize fulfillment operations.",
      requiredSkills: [
        { name: "SQL & Relational Databases", category: "Database", importance: "High" },
        { name: "Python", category: "Data Science", importance: "High" },
        { name: "Excel & Data Manipulation", category: "Analytics", importance: "High" },
        { name: "Power BI / Data Visualization", category: "Analytics", importance: "Medium" },
        { name: "Statistics & Probability", category: "Mathematics", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "AWS Redshift", category: "Database" },
        { name: "QuickSight", category: "Analytics" }
      ]
    }
  },
  TCS: {
    "Software Engineer": {
      company: "TCS",
      role: "Software Engineer",
      minimumCGPA: 6.0,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "Electronics & Communication Engineering", "Mechanical Engineering", "Civil Engineering", "CSE", "IT", "ECE", "EEE", "MECH"],
      maximumBacklogs: 1,
      package: "₹7,00,000 / yr",
      location: "Bangalore, India",
      jobDescription: "Develop enterprise software solutions, maintain customer databases, and support core digital transformations.",
      requiredSkills: [
        { name: "Java", category: "Core CS", importance: "High" },
        { name: "C++", category: "Core CS", importance: "High" },
        { name: "Data Structures & Algorithms", category: "Core CS", importance: "High" },
        { name: "SQL & Relational Databases", category: "Database", importance: "High" },
        { name: "HTML & CSS", category: "Styling", importance: "Medium" },
        { name: "Git & Version Control", category: "Tools", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "Python", category: "Core CS" },
        { name: "Spring Basics", category: "Backend" }
      ]
    },
    "Frontend Developer": {
      company: "TCS",
      role: "Frontend Developer",
      minimumCGPA: 6.0,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "Electronics & Communication Engineering", "CSE", "IT", "ECE"],
      maximumBacklogs: 1,
      package: "₹6,50,000 / yr",
      location: "Chennai, India",
      jobDescription: "Develop web portals using standard HTML, CSS, JavaScript, and modern UI libraries.",
      requiredSkills: [
        { name: "HTML & CSS", category: "Styling", importance: "High" },
        { name: "JavaScript", category: "Frontend", importance: "High" },
        { name: "React", category: "Frontend", importance: "Medium" },
        { name: "Git & Version Control", category: "Tools", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "Bootstrap", category: "Styling" },
        { name: "REST APIs & Web Services", category: "Web Dev" }
      ]
    },
    "Full Stack Engineer": {
      company: "TCS",
      role: "Full Stack Engineer",
      minimumCGPA: 6.5,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "Electronics & Communication Engineering", "CSE", "IT", "ECE"],
      maximumBacklogs: 1,
      package: "₹8,00,000 / yr",
      location: "Bangalore, India",
      jobDescription: "Build web applications connecting HTML/React frontends with Java/SQL backend APIs.",
      requiredSkills: [
        { name: "Java", category: "Core CS", importance: "High" },
        { name: "JavaScript", category: "Frontend", importance: "High" },
        { name: "React", category: "Frontend", importance: "Medium" },
        { name: "SQL & Relational Databases", category: "Database", importance: "High" },
        { name: "REST APIs & Web Services", category: "Web Dev", importance: "Medium" },
        { name: "Git & Version Control", category: "Tools", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "Node.js", category: "Backend" }
      ]
    },
    "Data Analyst": {
      company: "TCS",
      role: "Data Analyst",
      minimumCGPA: 6.0,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "Electronics & Communication Engineering", "Mechanical Engineering", "Civil Engineering", "CSE", "IT", "ECE", "EEE"],
      maximumBacklogs: 1,
      package: "₹6,50,000 / yr",
      location: "Pune, India",
      jobDescription: "Perform SQL database queries, generate business analytics reports, and maintain data hygiene.",
      requiredSkills: [
        { name: "SQL & Relational Databases", category: "Database", importance: "High" },
        { name: "Excel & Data Manipulation", category: "Analytics", importance: "High" },
        { name: "Python", category: "Data Science", importance: "Medium" },
        { name: "Statistics & Probability", category: "Mathematics", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "Power BI / Data Visualization", category: "Analytics" }
      ]
    }
  },
  Infosys: {
    "Software Engineer": {
      company: "Infosys",
      role: "Software Engineer",
      minimumCGPA: 6.5,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "Electronics & Communication Engineering", "CSE", "IT", "ECE"],
      maximumBacklogs: 1,
      package: "₹6,50,000 / yr",
      location: "Mysore, India",
      jobDescription: "Deliver high quality application software across global enterprise client engagements.",
      requiredSkills: [
        { name: "Python", category: "Core CS", importance: "High" },
        { name: "Java", category: "Core CS", importance: "High" },
        { name: "SQL & Relational Databases", category: "Database", importance: "High" },
        { name: "HTML & CSS", category: "Styling", importance: "Medium" },
        { name: "Git & Version Control", category: "Tools", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "C++", category: "Core CS" },
        { name: "REST APIs & Web Services", category: "Web Dev" }
      ]
    },
    "Frontend Developer": {
      company: "Infosys",
      role: "Frontend Developer",
      minimumCGPA: 6.5,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "Electronics & Communication Engineering", "CSE", "IT", "ECE"],
      maximumBacklogs: 1,
      package: "₹6,50,000 / yr",
      location: "Bangalore, India",
      jobDescription: "Create interactive user interfaces using HTML, CSS, JavaScript, and React.",
      requiredSkills: [
        { name: "JavaScript", category: "Frontend", importance: "High" },
        { name: "HTML & CSS", category: "Styling", importance: "High" },
        { name: "React", category: "Frontend", importance: "Medium" },
        { name: "Git & Version Control", category: "Tools", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "TypeScript", category: "Frontend" }
      ]
    },
    "Full Stack Engineer": {
      company: "Infosys",
      role: "Full Stack Engineer",
      minimumCGPA: 6.5,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "CSE", "IT"],
      maximumBacklogs: 1,
      package: "₹7,50,000 / yr",
      location: "Mysore, India",
      jobDescription: "Develop full stack solutions with Python/Java backends and modern web frontends.",
      requiredSkills: [
        { name: "Python", category: "Core CS", importance: "High" },
        { name: "JavaScript", category: "Frontend", importance: "High" },
        { name: "React", category: "Frontend", importance: "Medium" },
        { name: "SQL & Relational Databases", category: "Database", importance: "High" },
        { name: "REST APIs & Web Services", category: "Web Dev", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "Django / Flask", category: "Backend" }
      ]
    },
    "Data Analyst": {
      company: "Infosys",
      role: "Data Analyst",
      minimumCGPA: 6.5,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "CSE", "IT", "ECE"],
      maximumBacklogs: 1,
      package: "₹6,50,000 / yr",
      location: "Bangalore, India",
      jobDescription: "Clean, transform, and analyze enterprise datasets to build management reporting dashboards.",
      requiredSkills: [
        { name: "SQL & Relational Databases", category: "Database", importance: "High" },
        { name: "Python", category: "Data Science", importance: "High" },
        { name: "Excel & Data Manipulation", category: "Analytics", importance: "Medium" },
        { name: "Power BI / Data Visualization", category: "Analytics", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "Tableau", category: "Analytics" }
      ]
    }
  },
  Accenture: {
    "Software Engineer": {
      company: "Accenture",
      role: "Software Engineer",
      minimumCGPA: 6.5,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "Electronics & Communication Engineering", "CSE", "IT", "ECE"],
      maximumBacklogs: 1,
      package: "₹8,00,000 / yr",
      location: "Bangalore, India",
      jobDescription: "Engineer scalable software architectures and cloud-native solutions for Fortune 500 clients.",
      requiredSkills: [
        { name: "Java", category: "Core CS", importance: "High" },
        { name: "C++", category: "Core CS", importance: "High" },
        { name: "SQL & Relational Databases", category: "Database", importance: "High" },
        { name: "Git & Version Control", category: "Tools", importance: "Medium" },
        { name: "REST APIs & Web Services", category: "Web Dev", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "Cloud Fundamentals", category: "Cloud" }
      ]
    },
    "Frontend Developer": {
      company: "Accenture",
      role: "Frontend Developer",
      minimumCGPA: 6.5,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "CSE", "IT", "ECE"],
      maximumBacklogs: 1,
      package: "₹7,50,000 / yr",
      location: "Gurgaon, India",
      jobDescription: "Build modern web user experiences for global brand applications.",
      requiredSkills: [
        { name: "JavaScript", category: "Frontend", importance: "High" },
        { name: "React", category: "Frontend", importance: "High" },
        { name: "HTML & CSS", category: "Styling", importance: "High" },
        { name: "Git & Version Control", category: "Tools", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "TypeScript", category: "Frontend" }
      ]
    },
    "Full Stack Engineer": {
      company: "Accenture",
      role: "Full Stack Engineer",
      minimumCGPA: 6.5,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "CSE", "IT"],
      maximumBacklogs: 1,
      package: "₹8,50,000 / yr",
      location: "Bangalore, India",
      jobDescription: "Deliver end-to-end full stack web platforms integrated with cloud APIs.",
      requiredSkills: [
        { name: "Java", category: "Core CS", importance: "High" },
        { name: "JavaScript", category: "Frontend", importance: "High" },
        { name: "React", category: "Frontend", importance: "High" },
        { name: "SQL & Relational Databases", category: "Database", importance: "High" },
        { name: "REST APIs & Web Services", category: "Web Dev", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "Docker & Containerization", category: "DevOps" }
      ]
    },
    "Data Analyst": {
      company: "Accenture",
      role: "Data Analyst",
      minimumCGPA: 6.5,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "CSE", "IT"],
      maximumBacklogs: 1,
      package: "₹7,50,000 / yr",
      location: "Bangalore, India",
      jobDescription: "Analyze operational data pipelines and publish business intelligence executive summaries.",
      requiredSkills: [
        { name: "SQL & Relational Databases", category: "Database", importance: "High" },
        { name: "Python", category: "Data Science", importance: "High" },
        { name: "Power BI / Data Visualization", category: "Analytics", importance: "High" },
        { name: "Excel & Data Manipulation", category: "Analytics", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "Statistics & Probability", category: "Mathematics" }
      ]
    }
  },
  Deloitte: {
    "Software Engineer": {
      company: "Deloitte",
      role: "Software Engineer",
      minimumCGPA: 7.0,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "CSE", "IT"],
      maximumBacklogs: 0,
      package: "₹10,00,000 / yr",
      location: "Hyderabad, India",
      jobDescription: "Design custom software solutions and enterprise database integrations for global financial systems.",
      requiredSkills: [
        { name: "SQL & Relational Databases", category: "Database", importance: "High" },
        { name: "Python", category: "Core CS", importance: "High" },
        { name: "Java", category: "Core CS", importance: "High" },
        { name: "Object Oriented Programming (Java/C++)", category: "Core CS", importance: "Medium" },
        { name: "Git & Version Control", category: "Tools", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "REST APIs & Web Services", category: "Web Dev" }
      ]
    },
    "Frontend Developer": {
      company: "Deloitte",
      role: "Frontend Developer",
      minimumCGPA: 7.0,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "CSE", "IT"],
      maximumBacklogs: 0,
      package: "₹9,50,000 / yr",
      location: "Hyderabad, India",
      jobDescription: "Create intuitive corporate dashboards and client-facing web portals.",
      requiredSkills: [
        { name: "JavaScript", category: "Frontend", importance: "High" },
        { name: "React", category: "Frontend", importance: "High" },
        { name: "HTML & CSS", category: "Styling", importance: "High" },
        { name: "Git & Version Control", category: "Tools", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "TypeScript", category: "Frontend" }
      ]
    },
    "Full Stack Engineer": {
      company: "Deloitte",
      role: "Full Stack Engineer",
      minimumCGPA: 7.0,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "CSE", "IT"],
      maximumBacklogs: 0,
      package: "₹11,00,000 / yr",
      location: "Bengaluru, India",
      jobDescription: "Build modern web and backend service integrations for enterprise digital consulting.",
      requiredSkills: [
        { name: "Python", category: "Core CS", importance: "High" },
        { name: "JavaScript", category: "Frontend", importance: "High" },
        { name: "React", category: "Frontend", importance: "High" },
        { name: "SQL & Relational Databases", category: "Database", importance: "High" },
        { name: "REST APIs & Web Services", category: "Web Dev", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "Docker & Containerization", category: "DevOps" }
      ]
    },
    "Data Analyst": {
      company: "Deloitte",
      role: "Data Analyst",
      minimumCGPA: 7.0,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "CSE", "IT"],
      maximumBacklogs: 0,
      package: "₹10,00,000 / yr",
      location: "Hyderabad, India",
      jobDescription: "Perform financial and operational data analytics, constructing interactive Tableau/PowerBI models.",
      requiredSkills: [
        { name: "SQL & Relational Databases", category: "Database", importance: "High" },
        { name: "Python", category: "Data Science", importance: "High" },
        { name: "Power BI / Data Visualization", category: "Analytics", importance: "High" },
        { name: "Statistics & Probability", category: "Mathematics", importance: "Medium" },
        { name: "Excel & Data Manipulation", category: "Analytics", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "Tableau", category: "Analytics" }
      ]
    }
  },
  Wipro: {
    "Software Engineer": {
      company: "Wipro",
      role: "Software Engineer",
      minimumCGPA: 6.0,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "Electronics & Communication Engineering", "CSE", "IT", "ECE"],
      maximumBacklogs: 1,
      package: "₹6,50,000 / yr",
      location: "Bangalore, India",
      jobDescription: "Develop, test, and support business software applications for international clients.",
      requiredSkills: [
        { name: "Java", category: "Core CS", importance: "High" },
        { name: "C++", category: "Core CS", importance: "High" },
        { name: "SQL & Relational Databases", category: "Database", importance: "High" },
        { name: "Git & Version Control", category: "Tools", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "HTML & CSS", category: "Styling" }
      ]
    },
    "Frontend Developer": {
      company: "Wipro",
      role: "Frontend Developer",
      minimumCGPA: 6.0,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "Electronics & Communication Engineering", "CSE", "IT", "ECE"],
      maximumBacklogs: 1,
      package: "₹6,50,000 / yr",
      location: "Kochi, India",
      jobDescription: "Build user-friendly web interfaces using HTML, CSS, JavaScript and React.",
      requiredSkills: [
        { name: "HTML & CSS", category: "Styling", importance: "High" },
        { name: "JavaScript", category: "Frontend", importance: "High" },
        { name: "React", category: "Frontend", importance: "Medium" },
        { name: "Git & Version Control", category: "Tools", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "Bootstrap", category: "Styling" }
      ]
    },
    "Full Stack Engineer": {
      company: "Wipro",
      role: "Full Stack Engineer",
      minimumCGPA: 6.5,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "CSE", "IT"],
      maximumBacklogs: 1,
      package: "₹7,50,000 / yr",
      location: "Bangalore, India",
      jobDescription: "Deliver responsive frontend apps backed by Java / Node RESTful backend microservices.",
      requiredSkills: [
        { name: "Java", category: "Core CS", importance: "High" },
        { name: "JavaScript", category: "Frontend", importance: "High" },
        { name: "React", category: "Frontend", importance: "Medium" },
        { name: "SQL & Relational Databases", category: "Database", importance: "High" },
        { name: "REST APIs & Web Services", category: "Web Dev", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "Node.js", category: "Backend" }
      ]
    },
    "Data Analyst": {
      company: "Wipro",
      role: "Data Analyst",
      minimumCGPA: 6.0,
      eligibleBranches: ["Computer Science Engineering", "Information Technology", "Electronics & Communication Engineering", "CSE", "IT", "ECE"],
      maximumBacklogs: 1,
      package: "₹6,50,000 / yr",
      location: "Bangalore, India",
      jobDescription: "Execute database query routines, clean raw datasets, and build Excel and SQL reporting solutions.",
      requiredSkills: [
        { name: "SQL & Relational Databases", category: "Database", importance: "High" },
        { name: "Excel & Data Manipulation", category: "Analytics", importance: "High" },
        { name: "Python", category: "Data Science", importance: "Medium" }
      ],
      preferredSkills: [
        { name: "Power BI / Data Visualization", category: "Analytics" }
      ]
    }
  }
};

/**
 * Get reference requirements for a company and role combination.
 * Clearly tagged as indicative sample/reference data rather than official live job postings.
 */
export function getCompanyRoleRequirements(companyName = "Microsoft", roleName = "Software Engineer") {
  const companyReqs = COMPANY_ROLE_REQUIREMENTS[companyName] || COMPANY_ROLE_REQUIREMENTS.Microsoft;
  const roleReqs = companyReqs[roleName] || companyReqs["Software Engineer"] || COMPANY_ROLE_REQUIREMENTS.Microsoft["Software Engineer"];
  return {
    ...roleReqs,
    eligibleDegrees: roleReqs.eligibleDegrees || ["B.Tech", "B.E", "M.Tech", "MCA", "B.Sc", "Bachelor"],
    isReferenceData: true,
    dataSource: "Sample / Reference Placement Criteria (Indicative — verify official job posting)"
  };
}

export const ALL_COMPANY_NAMES = Object.keys(COMPANY_ROLE_REQUIREMENTS);
