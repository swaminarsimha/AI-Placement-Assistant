import { getCompanyRoleRequirements, COMPANY_ROLE_REQUIREMENTS } from '../data/companyRequirements.js';

const SKILL_ALIASES = {
  "data structures & algorithms": ["data structures & algorithms", "data structures", "algorithms", "dsa"],
  "object oriented programming (java/c++)": ["object oriented programming (java/c++)", "object oriented programming", "object-oriented programming", "oop", "oops"],
  "system design basics": ["system design basics", "system design", "distributed systems"],
  "distributed systems": ["distributed systems", "system design", "microservices"],
  "sql & relational databases": ["sql & relational databases", "sql", "mysql", "postgresql", "postgres", "sqlite", "rdbms", "dbms"],
  "rest apis & web services": ["rest apis & web services", "rest apis", "rest api", "restful api", "web services", "graphql", "express"],
  "git & version control": ["git & version control", "git", "github", "gitlab", "version control"],
  "docker & containerization": ["docker & containerization", "docker", "containerization", "containers"],
  "kubernetes": ["kubernetes", "k8s"],
  "azure / cloud fundamentals": ["azure / cloud fundamentals", "azure", "microsoft azure", "cloud", "cloud fundamentals"],
  "aws / cloud services": ["aws / cloud services", "aws", "amazon web services", "cloud", "cloud fundamentals"],
  "gcp / cloud fundamentals": ["gcp / cloud fundamentals", "gcp", "google cloud", "cloud", "cloud fundamentals"],
  "cloud fundamentals": ["cloud fundamentals", "cloud", "cloud computing", "aws", "azure", "gcp"],
  "aws s3 / cloudfront": ["aws s3 / cloudfront", "aws s3", "s3", "cloudfront", "aws"],
  "aws redshift": ["aws redshift", "redshift", "aws"],
  "javascript": ["javascript", "js", "es6", "ecmascript"],
  "java": ["java", "core java", "java se", "j2ee"],
  "c++": ["c++", "cpp"],
  "go / golang": ["go / golang", "go", "golang"],
  "react": ["react", "react.js", "reactjs"],
  "next.js": ["next.js", "nextjs"],
  "redux": ["redux", "redux toolkit"],
  "angular": ["angular", "angularjs"],
  "typescript": ["typescript", "ts"],
  "html & css": ["html & css", "html", "css", "html5", "css3"],
  "tailwind css": ["tailwind css", "tailwind", "tailwindcss"],
  "bootstrap": ["bootstrap"],
  "node.js": ["node.js", "nodejs", "node"],
  "django / flask": ["django / flask", "django", "flask"],
  "spring boot": ["spring boot", "springboot"],
  "spring basics": ["spring basics", "spring", "spring boot", "spring framework"],
  "python": ["python", "python3"],
  "r": ["r"],
  "pandas & numpy": ["pandas & numpy", "pandas", "numpy"],
  "power bi / data visualization": ["power bi / data visualization", "power bi", "powerbi", "data visualization"],
  "tableau": ["tableau"],
  "looker": ["looker"],
  "quicksight": ["quicksight", "aws quicksight"],
  "bigquery": ["bigquery", "google bigquery"],
  "dynamodb": ["dynamodb", "aws dynamodb"],
  "excel & data manipulation": ["excel & data manipulation", "excel", "ms excel", "microsoft excel", "spreadsheets"],
  "statistics & probability": ["statistics & probability", "statistics", "probability"],
  "operating systems & concurrency": ["operating systems & concurrency", "operating systems", "concurrency", "multithreading"],
  "web performance & optimization": ["web performance & optimization", "web performance", "performance optimization"],
  "web workers": ["web workers", "service workers"]
};

const BRANCH_ALIASES = {
  "computer science engineering": ["computer science engineering", "computer science", "cse", "cs", "computer engineering"],
  "information technology": ["information technology", "it"],
  "electronics & communication engineering": ["electronics & communication engineering", "electronics and communication", "ece"],
  "electrical & electronics engineering": ["electrical & electronics engineering", "electrical and electronics", "eee"],
  "mechanical engineering": ["mechanical engineering", "mechanical", "mech"],
  "civil engineering": ["civil engineering", "civil"]
};

function normalizeToken(str) {
  return String(str || '').toLowerCase().replace(/\s+/g, ' ').trim();
}

function findMatchingUserSkills(reqSkillName, userSkillsList) {
  if (!reqSkillName || !Array.isArray(userSkillsList) || userSkillsList.length === 0) return [];
  const reqLower = normalizeToken(reqSkillName);
  const aliases = SKILL_ALIASES[reqLower] || [reqLower];

  return userSkillsList.filter(us => {
    const uLower = normalizeToken(us);
    if (!uLower) return false;
    // Guard against Java matching JavaScript or vice versa
    if (reqLower === "java" && uLower.includes("javascript")) return false;
    if (reqLower === "javascript" && uLower === "java") return false;
    return aliases.includes(uLower) || uLower === reqLower;
  });
}

function normalizeBranchGroup(branchStr) {
  const bLower = normalizeToken(branchStr);
  if (!bLower || bLower === "not detected" || bLower === "not specified") return null;

  for (const [canonical, aliases] of Object.entries(BRANCH_ALIASES)) {
    if (aliases.some(alias => bLower === alias || (alias.length > 2 && bLower.includes(alias)))) {
      return canonical;
    }
  }
  return bLower;
}

function isBranchInEligibleList(userBranch, eligibleBranches = []) {
  const userGroup = normalizeBranchGroup(userBranch);
  if (!userGroup) return null; // Unknown

  return eligibleBranches.some(eb => {
    const ebGroup = normalizeBranchGroup(eb);
    return ebGroup === userGroup || normalizeToken(eb) === normalizeToken(userBranch);
  });
}

function isDegreeInEligibleList(userDegree, eligibleDegrees = []) {
  const dLower = normalizeToken(userDegree);
  if (!dLower || dLower === "not detected" || dLower === "not specified") return null; // Unknown

  return eligibleDegrees.some(ed => {
    const edLower = normalizeToken(ed);
    return dLower === edLower || dLower.includes(edLower) || edLower.includes(dLower);
  });
}

function cleanField(val) {
  if (val === null || val === undefined) return "";
  const s = String(val).trim();
  if (!s || s === "Not detected" || s === "Not specified" || s === "N/A") return "";
  return s;
}

/**
 * Deterministic, Evidence-Based Placement Match Evaluator
 *
 * Evaluates candidate profile + parsed resume against reference company/role requirements.
 * Never fabricates proficiency percentages or marks missing eligibility criteria as Eligible.
 */
export function evaluateCompanyMatch(companyName = "Microsoft", roleName = "Software Engineer", userProfile = {}, uploadedResume = null) {
  const reqs = getCompanyRoleRequirements(companyName, roleName);

  // 1. Gather candidate skills from uploaded resume + manual profile (no fake default seed)
  const resumeSkills = Array.isArray(uploadedResume?.extractedSkills) ? uploadedResume.extractedSkills : [];
  const profileSkills = Array.isArray(userProfile?.skills) ? userProfile.skills : [];
  const mergedUserSkills = Array.from(new Set([...resumeSkills, ...profileSkills]));
  const resumeEvidenceMap = uploadedResume?.skillEvidence || {};

  // 2. Gather candidate academic fields honestly (do NOT fall back to 0 or assume Eligible)
  const rawCgpa = cleanField(userProfile?.cgpa) || cleanField(uploadedResume?.extractedCgpa);
  const parsedCgpa = rawCgpa !== "" ? parseFloat(rawCgpa) : NaN;
  const hasValidCgpa = !isNaN(parsedCgpa) && parsedCgpa >= 0 && parsedCgpa <= 10;

  const userBranch = cleanField(userProfile?.branch) || cleanField(uploadedResume?.extractedBranch);
  const userDegree = cleanField(userProfile?.degree) || cleanField(uploadedResume?.extractedDegree);

  const rawBacklogs = (userProfile?.backlogs !== null && userProfile?.backlogs !== undefined && userProfile?.backlogs !== '')
    ? userProfile.backlogs
    : uploadedResume?.extractedBacklogs;
  const hasValidBacklogs = rawBacklogs !== null && rawBacklogs !== undefined && rawBacklogs !== '' && !isNaN(parseInt(rawBacklogs, 10));
  const userBacklogsNum = hasValidBacklogs ? parseInt(rawBacklogs, 10) : null;

  // 3. Tri-state Eligibility Evaluation ('Eligible' | 'Not Eligible' | 'Unknown')
  const cgpaCheck = !hasValidCgpa
    ? { status: "Unknown", value: "Not provided", required: reqs.minimumCGPA.toFixed(1), isEligible: false, isUnknown: true }
    : parsedCgpa >= reqs.minimumCGPA
      ? { status: "Eligible", value: parsedCgpa.toFixed(2), required: reqs.minimumCGPA.toFixed(1), isEligible: true, isUnknown: false }
      : { status: "Not Eligible", value: parsedCgpa.toFixed(2), required: reqs.minimumCGPA.toFixed(1), isEligible: false, isUnknown: false };

  const branchResult = isBranchInEligibleList(userBranch, reqs.eligibleBranches);
  const branchCheck = branchResult === null
    ? { status: "Unknown", value: "Not provided", required: reqs.eligibleBranches.join(', '), isEligible: false, isUnknown: true }
    : branchResult
      ? { status: "Eligible", value: userBranch, required: reqs.eligibleBranches.join(', '), isEligible: true, isUnknown: false }
      : { status: "Not Eligible", value: userBranch, required: reqs.eligibleBranches.join(', '), isEligible: false, isUnknown: false };

  const degreeResult = isDegreeInEligibleList(userDegree, reqs.eligibleDegrees);
  const degreeCheck = degreeResult === null
    ? { status: "Unknown", value: "Not provided", required: reqs.eligibleDegrees.join(', '), isEligible: false, isUnknown: true }
    : degreeResult
      ? { status: "Eligible", value: userDegree, required: reqs.eligibleDegrees.join(', '), isEligible: true, isUnknown: false }
      : { status: "Not Eligible", value: userDegree, required: reqs.eligibleDegrees.join(', '), isEligible: false, isUnknown: false };

  const backlogCheck = !hasValidBacklogs
    ? { status: "Unknown", value: "Not provided", required: `Max ${reqs.maximumBacklogs}`, isEligible: false, isUnknown: true }
    : userBacklogsNum <= reqs.maximumBacklogs
      ? { status: "Eligible", value: `${userBacklogsNum}`, required: `Max ${reqs.maximumBacklogs}`, isEligible: true, isUnknown: false }
      : { status: "Not Eligible", value: `${userBacklogsNum}`, required: `Max ${reqs.maximumBacklogs}`, isEligible: false, isUnknown: false };

  const checks = [
    { key: "Degree", ...degreeCheck },
    { key: "Branch", ...branchCheck },
    { key: "CGPA", ...cgpaCheck },
    { key: "Backlogs", ...backlogCheck }
  ];

  const failedChecks = checks.filter(c => c.status === "Not Eligible");
  const unknownChecks = checks.filter(c => c.status === "Unknown");

  let overallStatus = "Eligible";
  let isEligible = true;
  let isUnknown = false;

  if (failedChecks.length > 0) {
    overallStatus = "Not Eligible";
    isEligible = false;
    isUnknown = false;
  } else if (unknownChecks.length > 0) {
    overallStatus = "Unknown";
    isEligible = false;
    isUnknown = true;
  }

  // 4. Evaluate Required Skills Deterministically with Matching Evidence
  const skillDetails = reqs.requiredSkills.map((req, idx) => {
    const matchedResumeKeywords = findMatchingUserSkills(req.name, resumeSkills);
    const matchedProfileKeywords = findMatchingUserSkills(req.name, profileSkills);
    const allMatchedKeywords = Array.from(new Set([...matchedResumeKeywords, ...matchedProfileKeywords]));
    const matched = allMatchedKeywords.length > 0;

    let source = null;
    let evidenceText = "Not detected in uploaded resume or profile";
    let evidenceSnippet = null;
    let evidenceSections = [];

    if (matchedResumeKeywords.length > 0) {
      source = "Uploaded Resume";
      const primaryKw = matchedResumeKeywords[0];
      const ev = resumeEvidenceMap[primaryKw];
      if (ev) {
        evidenceSections = ev.sections || [];
        evidenceSnippet = ev.snippet || primaryKw;
        const secLabel = evidenceSections.length > 0 ? evidenceSections.join(', ') : 'Document Text';
        evidenceText = `Matched "${allMatchedKeywords.join('", "')}" in Resume (${secLabel})`;
      } else {
        evidenceText = `Matched "${allMatchedKeywords.join('", "')}" in Uploaded Resume`;
      }
    } else if (matchedProfileKeywords.length > 0) {
      source = "Candidate Profile";
      evidenceText = `Matched "${allMatchedKeywords.join('", "')}" from Candidate Profile skills`;
    }

    const hasProjectOrExpEvidence = evidenceSections.some(s => s === "Projects" || s === "Experience");
    const proficiencyLabel = !matched
      ? "Not detected"
      : hasProjectOrExpEvidence
        ? "Identified in Projects/Experience — depth not scored"
        : "Skill identified — proficiency not assessed";

    return {
      id: idx + 1,
      name: req.name,
      category: req.category || "Technical",
      importance: req.importance || "High",
      userSkills: matched ? allMatchedKeywords.join(', ') : "-",
      matchedKeywords: allMatchedKeywords,
      source,
      evidence: evidenceText,
      evidenceSnippet,
      evidenceSections,
      status: matched ? "Matched" : "Missing",
      proficiency: null, // Never assign fake percentages
      proficiencyLabel,
      gap: matched ? "-" : "Learn"
    };
  });

  const matchedSkillsList = skillDetails.filter(s => s.status === 'Matched');
  const missingSkillsList = skillDetails.filter(s => s.status === 'Missing');
  const matchedCount = matchedSkillsList.length;
  const totalSkills = skillDetails.length;
  const matchPercentage = totalSkills > 0 ? Math.round((matchedCount / totalSkills) * 100) : 0;

  // Evaluate Preferred Skills too for transparent insight
  const preferredDetails = (reqs.preferredSkills || []).map(pref => {
    const matchedKeywords = findMatchingUserSkills(pref.name, mergedUserSkills);
    return {
      name: pref.name,
      category: pref.category || "Preferred",
      matched: matchedKeywords.length > 0,
      matchedKeywords
    };
  });

  return {
    companyName: reqs.company,
    roleName: reqs.role,
    isReferenceData: reqs.isReferenceData ?? true,
    dataSource: reqs.dataSource || "Sample / Reference Placement Criteria (Indicative)",
    hasCandidateData: Boolean(uploadedResume || mergedUserSkills.length > 0 || hasValidCgpa || userBranch || userDegree),
    hasUploadedResume: Boolean(uploadedResume),
    matchPercentage,
    jdMatchScore: matchPercentage,
    salary: reqs.package,
    location: reqs.location,
    jobDescription: reqs.jobDescription,
    eligibility: {
      status: overallStatus,
      isEligible,
      isUnknown,
      isCgpaEligible: cgpaCheck.isEligible,
      isBranchEligible: branchCheck.isEligible,
      isDegreeEligible: degreeCheck.isEligible,
      isBacklogEligible: backlogCheck.isEligible,
      minCgpa: reqs.minimumCGPA.toFixed(1),
      userCgpa: cgpaCheck.value,
      userBranch: branchCheck.value,
      userDegree: degreeCheck.value,
      eligibleBranches: reqs.eligibleBranches,
      eligibleDegrees: reqs.eligibleDegrees,
      userBacklogs: backlogCheck.value,
      maxBacklogsAllowed: reqs.maximumBacklogs,
      checks,
      failedChecks,
      unknownChecks
    },
    skillsMatch: {
      matched: matchedCount,
      total: totalSkills,
      skills: skillDetails
    },
    preferredSkills: preferredDetails,
    matchedSkills: matchedSkillsList,
    missingSkills: missingSkillsList,
    userAvailableSkills: mergedUserSkills
  };
}

/**
 * Evaluate and dynamically rank all companies for a target role based on actual candidate profile & resume.
 */
export function evaluateAllCompanies(roleName = "Software Engineer", userProfile = {}, uploadedResume = null) {
  const companyNames = Object.keys(COMPANY_ROLE_REQUIREMENTS);
  const evaluations = companyNames.map(name =>
    evaluateCompanyMatch(name, roleName, userProfile, uploadedResume)
  );

  const eligibilityRank = (el) => (el.isEligible ? 2 : el.isUnknown ? 1 : 0);

  return evaluations.sort((a, b) => {
    if (b.matchPercentage !== a.matchPercentage) return b.matchPercentage - a.matchPercentage;
    const rankDiff = eligibilityRank(b.eligibility) - eligibilityRank(a.eligibility);
    if (rankDiff !== 0) return rankDiff;
    return b.skillsMatch.matched - a.skillsMatch.matched;
  });
}

export { COMPANY_ROLE_REQUIREMENTS };
