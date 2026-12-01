import { 
  mockJobHuntData, 
  mockAdminData
} from '../data/mockData.js';

const KEYS = {
  PROFILE: 'ai_placement_userProfile',
  RESUME: 'ai_placement_resumeFile',
  JOB_HUNT: 'ai_placement_jobData',
  APTITUDE: 'ai_placement_aptitudeData',
  INTERVIEW: 'ai_placement_interviewData',
  ADMIN: 'ai_placement_adminData',
  ACTIVITY: 'ai_placement_activityLog',
  SCHEMA_VER: 'ai_placement_schema_v2'
};

const getItem = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    if (!saved || saved === 'undefined' || saved === 'null') return fallback;
    const parsed = JSON.parse(saved);
    return (parsed !== null && parsed !== undefined) ? parsed : fallback;
  } catch (e) {
    console.error(`Error loading key ${key}:`, e);
    return fallback;
  }
};

const setItem = (key, val) => {
  try {
    if (val === null || val === undefined) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, JSON.stringify(val));
    }
  } catch (e) {
    console.error(`Error saving key ${key}:`, e);
  }
};

// Empty neutral candidate state (never pre-fills personal sample data as real results)
export const EMPTY_PROFILE = {
  name: "",
  role: "",
  email: "",
  phone: "",
  degree: "",
  branch: "",
  cgpa: "",
  gradYear: "",
  college: "",
  location: "",
  skills: [],
  targetRole: "Software Engineer",
  backlogs: null,
  isSampleProfile: false,
  scores: {
    tenth: "",
    twelfth: "",
    diploma: ""
  }
};

// Optional Demo Preset (only loaded if the user explicitly clicks "Load Sample Profile")
export const SAMPLE_PROFILE = {
  name: "Sample Candidate",
  role: "Software Engineer",
  email: "sample.candidate@example.com",
  phone: "+91 90000 00000",
  degree: "B.Tech",
  branch: "Computer Science Engineering",
  cgpa: "8.2",
  gradYear: "2025",
  college: "Sample Institute of Technology",
  location: "Bangalore, India",
  skills: ["Python", "Java", "React", "SQL", "Data Structures", "Algorithms", "Git", "REST APIs"],
  targetRole: "Software Engineer",
  backlogs: 0,
  isSampleProfile: true,
  scores: {
    tenth: "90.0%",
    twelfth: "89.5%",
    diploma: "N/A"
  }
};

const initialAptitude = {
  testsTaken: 0,
  avgScore: 0,
  bestScore: 0,
  scoreHistory: [],
  testAttempts: []
};

const initialAdmin = {
  activeDrives: mockAdminData.ongoingDrives || [],
  candidates: mockAdminData.screenedCandidates || []
};

const initialActivity = [];

// Clear legacy hardcoded Swamy D default seed once if user hasn't uploaded a real resume
function migrateLegacyDefaultsIfNeeded() {
  try {
    if (typeof localStorage === 'undefined') return;
    if (localStorage.getItem(KEYS.SCHEMA_VER)) return;

    const existingResume = getItem(KEYS.RESUME, null);
    if (existingResume && existingResume.name === "Swamy_D_Software_Engineer_Resume.pdf" && !existingResume.rawText) {
      localStorage.removeItem(KEYS.RESUME);
    }

    const existingProfile = getItem(KEYS.PROFILE, null);
    if (existingProfile && existingProfile.name === "Swamy D" && existingProfile.email === "swamy.dev@example.com") {
      localStorage.removeItem(KEYS.PROFILE);
    }

    localStorage.setItem(KEYS.SCHEMA_VER, '1');
  } catch (e) {
    console.error('Migration check failed:', e);
  }
}

migrateLegacyDefaultsIfNeeded();

// Storage Service Interface
export const storage = {
  getProfile: () => getItem(KEYS.PROFILE, EMPTY_PROFILE),
  saveProfile: (profile) => setItem(KEYS.PROFILE, profile),

  getResume: () => getItem(KEYS.RESUME, null),
  saveResume: (resume) => setItem(KEYS.RESUME, resume),

  getJobData: () => getItem(KEYS.JOB_HUNT, mockJobHuntData || []),
  saveJobData: (jobData) => setItem(KEYS.JOB_HUNT, jobData),

  getAptitudeData: () => getItem(KEYS.APTITUDE, initialAptitude),
  saveAptitudeData: (aptData) => setItem(KEYS.APTITUDE, aptData),
  getAptitudeHistory: () => {
    const data = getItem(KEYS.APTITUDE, initialAptitude);
    return (data && Array.isArray(data.testAttempts)) ? data.testAttempts : [];
  },

  getAdminData: () => getItem(KEYS.ADMIN, initialAdmin),
  saveAdminData: (adminData) => setItem(KEYS.ADMIN, adminData),

  getActivity: () => getItem(KEYS.ACTIVITY, initialActivity),
  saveActivity: (actLog) => setItem(KEYS.ACTIVITY, actLog),

  getInterviewProgress: (company = 'Microsoft', role = 'Software Engineer') => {
    const key = `ai_placement_interview_${company}_${role}`;
    return getItem(key, { completedQuestionIds: [], reviewQuestionIds: [], mockAttempts: [] });
  },
  saveInterviewProgress: (company = 'Microsoft', role = 'Software Engineer', progressData) => {
    const key = `ai_placement_interview_${company}_${role}`;
    setItem(key, progressData);
  },

  resetAll: () => {
    Object.values(KEYS).forEach(k => {
      if (k !== KEYS.SCHEMA_VER) localStorage.removeItem(k);
    });
  }
};
