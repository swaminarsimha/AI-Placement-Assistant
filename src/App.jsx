import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import TreeBackground from './components/TreeBackground';
import AIAssistantWidget from './components/AIAssistantWidget';
import CompanyMatcher from './views/CompanyMatcher';
import ResumeAnalyzer from './views/ResumeAnalyzer';
import SkillGapRoadmap from './views/SkillGapRoadmap';
import ProfileSettings from './views/ProfileSettings';
import AptitudeTests from './views/AptitudeTests';
import Overview from './views/Overview';
import JobHunt from './views/JobHunt';
import Administration from './views/Administration';
import InterviewPrep from './views/InterviewPrep';
import QuizModal from './components/QuizModal';
import ResumeUploadModal from './components/ResumeUploadModal';
import { Plus, Sparkles, Terminal, X, Check } from 'lucide-react';
import { mockJobHuntData, mockUserData } from './data/mockData';

import { storage, EMPTY_PROFILE, SAMPLE_PROFILE } from './utils/storage';
import { parseResumeContent } from './utils/resumeParser';
import { calculatePlacementReadiness } from './utils/readinessCalculator';

export default function App() {
  const [activeTab, setActiveTab] = useState('company-matcher');
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [quizConfig, setQuizConfig] = useState({
    category: "Quantitative",
    topic: "All",
    difficulty: "All",
    questionCount: 10,
    durationMinutes: 10,
    topicTitle: "Quantitative Practice Test"
  });
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [howItWorksModal, setHowItWorksModal] = useState(false);
  const [addJobModal, setAddJobModal] = useState(false);
  const [candidateModal, setCandidateModal] = useState(null);
  
  // Persistent Single Source of Truth Application States
  const [userProfile, setUserProfile] = useState(() => storage.getProfile());
  const [uploadedResumeFile, setUploadedResumeFile] = useState(() => storage.getResume());
  const [jobData, setJobData] = useState(() => storage.getJobData());
  const [aptitudeData, setAptitudeData] = useState(() => storage.getAptitudeData());
  const [adminData, setAdminData] = useState(() => storage.getAdminData());
  const [activityLog, setActivityLog] = useState(() => storage.getActivity());

  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [editProfileForm, setEditProfileForm] = useState(userProfile);
  const [newSkillInput, setNewSkillInput] = useState('');

  // Centralized selected company & role state for Company Matcher & Skill Gap
  const [selectedCompany, setSelectedCompany] = useState('Microsoft');
  const [selectedRole, setSelectedRole] = useState('Software Engineer');
  const [prefillJobData, setPrefillJobData] = useState(null);

  // Sync state changes to storage
  React.useEffect(() => {
    storage.saveProfile(userProfile);
  }, [userProfile]);

  React.useEffect(() => {
    storage.saveResume(uploadedResumeFile);
  }, [uploadedResumeFile]);

  React.useEffect(() => {
    storage.saveJobData(jobData);
  }, [jobData]);

  React.useEffect(() => {
    storage.saveAptitudeData(aptitudeData);
  }, [aptitudeData]);

  React.useEffect(() => {
    storage.saveAdminData(adminData);
  }, [adminData]);

  React.useEffect(() => {
    storage.saveActivity(activityLog);
  }, [activityLog]);

  // Centralized Activity Logger
  const logActivity = (title, subtitle, extra = {}) => {
    const newEntry = {
      id: Date.now(),
      title,
      subtitle,
      time: 'Just now',
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      ...extra
    };
    setActivityLog(prev => [newEntry, ...(Array.isArray(prev) ? prev.slice(0, 19) : [])]);
  };

  // Compute Placement Readiness Score deterministically with single formula
  const [overrideReadinessScore, setOverrideReadinessScore] = useState(null);

  const calculatedReadinessScore = React.useMemo(() => {
    return calculatePlacementReadiness(userProfile, uploadedResumeFile, aptitudeData, jobData);
  }, [userProfile, uploadedResumeFile, aptitudeData, jobData]);

  const readinessScore = overrideReadinessScore ?? calculatedReadinessScore;

  const setReadinessScore = (updater) => {
    setOverrideReadinessScore(prev => {
      const current = prev ?? calculatedReadinessScore;
      return typeof updater === 'function' ? updater(current) : updater;
    });
  };

  const handleResetData = () => {
    storage.resetAll();
    setUserProfile(storage.getProfile());
    setUploadedResumeFile(storage.getResume());
    setJobData(storage.getJobData());
    setAptitudeData(storage.getAptitudeData());
    setAdminData(storage.getAdminData());
    setActivityLog(storage.getActivity());
    setOverrideReadinessScore(null);
  };

  const handleLoadSampleProfile = () => {
    setUserProfile(SAMPLE_PROFILE);
    logActivity('Loaded Sample Demo Profile', `${SAMPLE_PROFILE.name} • ${SAMPLE_PROFILE.cgpa} CGPA • ${SAMPLE_PROFILE.skills.length} skills`, { type: 'profile' });
  };
  
  const [newJobForm, setNewJobForm] = useState({
    company: '',
    role: '',
    status: 'Wishlist',
    salary: '₹12,00,000 / yr',
    location: 'Bangalore, India',
    matchScore: 88
  });

  const handleAddJobApplication = (jobPayload) => {
    if (!jobPayload || !jobPayload.company) return;

    setJobData(prev => {
      const prevList = Array.isArray(prev) ? prev : [];
      return [jobPayload, ...prevList];
    });

    logActivity(`Applied to ${jobPayload.company}`, `${jobPayload.role} (${jobPayload.package || 'Applied'})`, { logo: jobPayload.company, type: 'job' });
  };

  const handleSaveJob = (e) => {
    e.preventDefault();
    if (!newJobForm.company || !newJobForm.role) return;

    const statusMap = {
      wishlist: 'Saved',
      applied: 'Applied',
      interviewing: 'Interview',
      offered: 'Offer'
    };

    const payload = {
      id: Date.now(),
      company: newJobForm.company.trim(),
      role: newJobForm.role.trim(),
      status: statusMap[newJobForm.status?.toLowerCase()] || newJobForm.status || 'Applied',
      package: newJobForm.salary || '₹12,00,000 / yr',
      salary: newJobForm.salary || '₹12,00,000 / yr',
      location: newJobForm.location || 'Bangalore, India',
      applicationDate: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    handleAddJobApplication(payload);
    setNewJobForm({
      company: '',
      role: '',
      status: 'Wishlist',
      salary: '₹12,00,000 / yr',
      location: 'Bangalore, India',
      matchScore: 88
    });
    setAddJobModal(false);
  };

  const handleEditJobApplication = (jobPayload) => {
    if (!jobPayload || !jobPayload.id) return;

    setJobData(prev => {
      const prevList = Array.isArray(prev) ? prev : [];
      return prevList.map(j => j.id === jobPayload.id ? jobPayload : j);
    });

    logActivity(`Updated Application: ${jobPayload.company}`, `${jobPayload.role} — Status: ${jobPayload.status}`, { logo: jobPayload.company, type: 'job' });
  };

  const handleDeleteJobApplication = (jobId) => {
    setJobData(prev => {
      const prevList = Array.isArray(prev) ? prev : [];
      const target = prevList.find(j => j.id === jobId);
      if (target) {
        logActivity(`Deleted Application: ${target.company}`, `${target.role}`, { logo: target.company, type: 'job' });
      }
      return prevList.filter(j => j.id !== jobId);
    });
  };

  const handleJobStatusChange = (jobId, newStatus) => {
    setJobData(prev => {
      const prevList = Array.isArray(prev) ? prev : [];
      const target = prevList.find(j => j.id === jobId);
      if (target) {
        logActivity(`Updated Status: ${target.company}`, `New Status: ${newStatus}`, { logo: target.company, type: 'job' });
      }
      return prevList.map(j => j.id === jobId ? { ...j, status: newStatus, updatedAt: new Date().toISOString() } : j);
    });
  };

  const [profileFormError, setProfileFormError] = useState('');

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setProfileFormError('');

    const tenthStr = String(editProfileForm.tenth || '').replace('%', '').trim();
    const twelfthStr = String(editProfileForm.twelfth || '').replace('%', '').trim();
    const cgpaStr = String(editProfileForm.cgpa || '').trim();
    const backlogsStr = String(editProfileForm.backlogs ?? '').trim();

    if (tenthStr !== '') {
      const tenthVal = parseFloat(tenthStr);
      if (isNaN(tenthVal) || tenthVal < 0 || tenthVal > 100) {
        setProfileFormError('10th Percentage must be a valid number between 0 and 100.');
        return;
      }
    }

    if (twelfthStr !== '') {
      const twelfthVal = parseFloat(twelfthStr);
      if (isNaN(twelfthVal) || twelfthVal < 0 || twelfthVal > 100) {
        setProfileFormError('12th Percentage must be a valid number between 0 and 100.');
        return;
      }
    }

    const cgpaVal = parseFloat(cgpaStr);
    if (isNaN(cgpaVal) || cgpaVal < 0 || cgpaVal > 10) {
      setProfileFormError('B.Tech CGPA must be a valid number between 0.0 and 10.0.');
      return;
    }

    let parsedBacklogs = null;
    if (backlogsStr !== '') {
      const bNum = parseInt(backlogsStr, 10);
      if (isNaN(bNum) || bNum < 0) {
        setProfileFormError('Active backlogs must be 0 or a positive integer.');
        return;
      }
      parsedBacklogs = bNum;
    }

    const formattedTenth = tenthStr ? `${tenthStr}%` : '';
    const formattedTwelfth = twelfthStr ? `${twelfthStr}%` : '';
    const formattedCgpa = cgpaStr;

    const updatedProfile = {
      ...userProfile,
      ...editProfileForm,
      cgpa: formattedCgpa,
      backlogs: parsedBacklogs,
      isSampleProfile: false,
      scores: {
        ...(userProfile?.scores || {}),
        tenth: formattedTenth,
        twelfth: formattedTwelfth
      }
    };

    setUserProfile(updatedProfile);
    setIsEditProfileOpen(false);
    logActivity('Updated Academic Profile', `CGPA: ${formattedCgpa}${formattedTenth ? ` • 10th: ${formattedTenth}` : ''}${formattedTwelfth ? ` • 12th: ${formattedTwelfth}` : ''}`, { type: 'profile' });
  };

  const applyParsedResumeToProfile = (parsedAnalysis, fileName) => {
    const userBoundResume = {
      ...parsedAnalysis,
      ownerName: parsedAnalysis.extractedName !== "Not detected" ? parsedAnalysis.extractedName : "Candidate",
      ownerEmail: parsedAnalysis.extractedEmail !== "Not detected" ? parsedAnalysis.extractedEmail : "",
      uploadedAt: new Date().toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
    };

    setUploadedResumeFile(userBoundResume);
    setUserProfile(prev => ({
      ...EMPTY_PROFILE,
      name: userBoundResume.extractedName !== "Not detected" ? userBoundResume.extractedName : "",
      email: userBoundResume.extractedEmail !== "Not detected" ? userBoundResume.extractedEmail : "",
      phone: userBoundResume.extractedPhone !== "Not detected" ? userBoundResume.extractedPhone : "",
      degree: userBoundResume.extractedDegree !== "Not detected" ? userBoundResume.extractedDegree : "",
      branch: userBoundResume.extractedBranch !== "Not detected" ? userBoundResume.extractedBranch : "",
      cgpa: userBoundResume.extractedCgpa !== "Not detected" ? userBoundResume.extractedCgpa : "",
      gradYear: userBoundResume.extractedGradYear !== "Not detected" ? userBoundResume.extractedGradYear : "",
      college: userBoundResume.extractedCollege !== "Not detected" ? userBoundResume.extractedCollege : "",
      backlogs: userBoundResume.extractedBacklogs ?? null,
      skills: Array.isArray(userBoundResume.extractedSkills) ? userBoundResume.extractedSkills : [],
      role: prev?.role || "Software Engineer",
      targetRole: prev?.targetRole || "Software Engineer",
      isSampleProfile: false,
      scores: { tenth: "", twelfth: "", diploma: "" }
    }));

    return userBoundResume;
  };

  const handleResumeUploaded = (file, extractedText) => {
    if (extractedText) {
      const fileName = file?.name || "Uploaded_Resume.pdf";
      const fileSize = file?.size || extractedText.length;
      const parsedAnalysis = parseResumeContent(extractedText, fileName, fileSize);
      if (parsedAnalysis) {
        const userBoundResume = applyParsedResumeToProfile(parsedAnalysis, fileName);
        logActivity('Resume Scanned & Analyzed', `ATS Score: ${userBoundResume.atsScore}/100 (${userBoundResume.scoreBadge}) • ${userBoundResume.extractedSkills.length} skills extracted`, { type: 'resume' });
      }
    }
    if (activeTab !== 'company-matcher') {
      setActiveTab('resume-analyzer');
    }
  };

  const handleClearResume = () => {
    setUploadedResumeFile(null);
    setUserProfile(EMPTY_PROFILE);
    setOverrideReadinessScore(null);
    logActivity('Removed Active Resume', 'Cleared previous resume analysis and candidate data', { type: 'resume' });
  };

  const handleReanalyzeResume = (rawText, fileName, fileSize) => {
    if (!rawText) return;
    const parsedAnalysis = parseResumeContent(rawText, fileName || "Uploaded_Resume.pdf", fileSize || rawText.length);
    if (parsedAnalysis) {
      const userBoundResume = applyParsedResumeToProfile(parsedAnalysis, fileName);
      logActivity('Resume Re-Analyzed', `ATS Compatibility Score: ${userBoundResume.atsScore}/100`, { type: 'resume' });
    }
  };

  const handleQuizScoreUpdate = (quizResult) => {
    if (!quizResult) return;

    setAptitudeData(prev => {
      const newAttempt = {
        id: quizResult.id || Date.now(),
        topicTitle: quizResult.topicTitle || "Aptitude Assessment",
        category: quizResult.category || "Aptitude",
        topic: quizResult.topic || "General",
        difficulty: quizResult.difficulty || "All",
        questionCount: quizResult.questionCount || 10,
        durationMinutes: quizResult.durationMinutes || 10,
        correct: quizResult.correct || 0,
        wrong: quizResult.wrong || 0,
        unanswered: quizResult.unanswered || 0,
        pct: quizResult.pct || 0,
        percentage: quizResult.pct || 0,
        date: quizResult.date || "Just Now",
        time: quizResult.time || ""
      };

      const attempts = [newAttempt, ...(prev?.testAttempts || [])];
      const testsTaken = attempts.length;
      const totalPct = attempts.reduce((sum, a) => sum + (a.pct || 0), 0);
      const avgScore = Math.round(totalPct / testsTaken);
      const bestScore = Math.max(...attempts.map(a => a.pct || 0));

      const newHistory = [
        ...(prev?.scoreHistory || []),
        { date: quizResult.date || "Now", score: quizResult.pct || 0 }
      ].slice(-6);

      return {
        ...prev,
        testsTaken,
        avgScore,
        bestScore,
        testAttempts: attempts,
        scoreHistory: newHistory
      };
    });

    logActivity(`Completed Quiz: ${quizResult.topicTitle || 'Aptitude'}`, `Score: ${quizResult.pct}% (${quizResult.correct}/${quizResult.questionCount} Correct)`, { type: 'aptitude' });
  };

  const getHeaderMeta = () => {
    switch (activeTab) {
      case 'company-matcher':
        return { title: 'Company Matcher', subtitle: 'Match your profile with target companies and roles' };
      case 'resume-analyzer':
        return { title: 'Resume Analyzer', subtitle: 'Analyze your resume and get AI-powered feedback to improve your chances.' };
      case 'skill-gap':
        return { title: 'Skill Gap & Roadmap', subtitle: 'Discover the gap between your current skills and required skills.' };
      case 'profile':
        return { title: 'Profile & Settings', subtitle: 'Manage your profile information, resumes and account preferences.' };
      case 'aptitude-tests':
        return { title: 'Aptitude Tests', subtitle: 'Practice, improve and track your aptitude skills' };
      case 'overview':
        return { title: 'Dashboard Overview', subtitle: 'Track your overall placement readiness and roadmap progress.' };
      case 'job-hunt':
        return { title: 'Job Hunt', subtitle: 'Track and manage your job applications in one place.' };
      case 'administration':
        return { title: 'Administration (TPO Portal)', subtitle: 'Manage drives, screen resumes and shortlist the best talent.' };
      case 'interview-prep':
        return { title: 'Interview Preparation', subtitle: 'Prepare smart. Practice real. Crack your dream offer.' };
      default:
        return { title: 'Company Matcher', subtitle: 'Match your profile with target companies and roles' };
    }
  };

  const handleStartQuiz = (configOrTitle) => {
    if (typeof configOrTitle === 'object' && configOrTitle !== null) {
      setQuizConfig({
        category: configOrTitle.category || "All",
        topic: configOrTitle.topic || "All",
        difficulty: configOrTitle.difficulty || "All",
        questionCount: configOrTitle.questionCount || 10,
        durationMinutes: configOrTitle.durationMinutes || 10,
        topicTitle: configOrTitle.topicTitle || "Aptitude Assessment"
      });
    } else {
      setQuizConfig({
        category: "Quantitative",
        topic: "All",
        difficulty: "All",
        questionCount: 10,
        durationMinutes: 10,
        topicTitle: configOrTitle || "Quantitative Practice Test"
      });
    }
    setIsQuizOpen(true);
  };

  const headerMeta = getHeaderMeta();

  return (
    <div className="relative min-h-screen bg-[#0b0e14] text-slate-100 selection:bg-amber-500 selection:text-black overflow-x-hidden">
      {/* 1. Global Reusable Tree Background Component Layer */}
      <TreeBackground />

      {/* 2. Main Application Layout Layer */}
      <div className="relative z-10 flex min-h-screen">
        {/* Left Sidebar */}
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab}
          onOpenProfileModal={() => setActiveTab('profile')}
          userProfile={userProfile}
          readinessScore={readinessScore}
          setReadinessScore={setReadinessScore}
        />

        {/* Content View Area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
          {/* Header */}
          <header className="px-8 py-5 border-b border-[#1e2638]/80 bg-[#0b0e14]/80 backdrop-blur-md flex items-center justify-between sticky top-0 z-20">
            <div>
              <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
                {headerMeta.title}
              </h2>
              {headerMeta.subtitle && (
                <p className="text-xs text-slate-400 mt-1 font-normal">
                  {headerMeta.subtitle}
                </p>
              )}
            </div>

            <div className="flex items-center gap-4">
              {/* Candidate Status Badge */}
              <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold shadow-sm">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Candidate: {userProfile?.name || 'Guest Candidate'} • {userProfile?.cgpa ? `${userProfile.cgpa} CGPA` : 'CGPA Not Provided'}</span>
              </div>

              {/* Action for Job Hunt View */}
              {activeTab === 'job-hunt' && (
                <button 
                  onClick={() => setAddJobModal(true)}
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-semibold text-xs transition-all shadow-md shadow-amber-500/20 cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-black" />
                  <span>Add New Application</span>
                </button>
              )}

              {/* Admin TPO Portal Toggle */}
              {activeTab === 'administration' && (
                <div className="flex items-center gap-2 bg-[#131822] p-1 rounded-lg border border-[#232d42] text-xs">
                  <span className="text-slate-400 px-2 py-0.5">Student View</span>
                  <span className="bg-amber-500 text-black font-bold px-2 py-0.5 rounded shadow">TPO Portal</span>
                </div>
              )}

              {/* Default Header component */}
              {activeTab !== 'job-hunt' && activeTab !== 'administration' && (
                <Header 
                  title={headerMeta.title}
                  subtitle={headerMeta.subtitle}
                  activeTab={activeTab}
                  userProfile={userProfile}
                  onOpenUploadModal={() => setIsUploadOpen(true)}
                  onOpenHowItWorks={() => setHowItWorksModal(true)}
                />
              )}
            </div>
          </header>

          <main className="p-8 max-w-7xl w-full mx-auto flex-1 relative z-10 [perspective:1200px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, rotateY: -12, scale: 0.93, x: 40, filter: 'blur(10px)' }}
                animate={{ opacity: 1, rotateY: 0, scale: 1, x: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, rotateY: 12, scale: 0.93, x: -40, filter: 'blur(10px)' }}
                transition={{ type: 'spring', stiffness: 240, damping: 22 }}
                style={{ transformStyle: 'preserve-3d' }}
                className="w-full"
              >
                {activeTab === 'company-matcher' && (
                  <CompanyMatcher 
                    userProfile={userProfile}
                    uploadedResume={uploadedResumeFile}
                    selectedCompany={selectedCompany}
                    selectedRole={selectedRole}
                    setSelectedCompany={setSelectedCompany}
                    setSelectedRole={setSelectedRole}
                    onOpenUploadModal={() => setIsUploadOpen(true)}
                    onLoadSampleProfile={handleLoadSampleProfile}
                    onNavigateToSkillGap={(comp, r) => {
                      if (comp) setSelectedCompany(comp);
                      if (r) setSelectedRole(r);
                      setActiveTab('skill-gap');
                    }} 
                    onAddJob={(jobPrefill) => {
                      setPrefillJobData(jobPrefill);
                      setActiveTab('job-hunt');
                    }}
                  />
                )}

                {activeTab === 'resume-analyzer' && (
                  <ResumeAnalyzer 
                    uploadedResume={uploadedResumeFile}
                    userProfile={userProfile}
                    onOpenUploadModal={() => setIsUploadOpen(true)} 
                    onReanalyze={handleReanalyzeResume}
                    onClearResume={handleClearResume}
                  />
                )}

                {activeTab === 'skill-gap' && (
                  <SkillGapRoadmap 
                    userProfile={userProfile}
                    uploadedResume={uploadedResumeFile}
                    selectedCompany={selectedCompany}
                    selectedRole={selectedRole}
                    setSelectedCompany={setSelectedCompany}
                    setSelectedRole={setSelectedRole}
                  />
                )}

                {activeTab === 'profile' && (
                  <ProfileSettings 
                    userProfile={userProfile}
                    uploadedResume={uploadedResumeFile}
                    onUpdateProfile={(updated) => setUserProfile(updated)}
                    onOpenUploadModal={() => setIsUploadOpen(true)}
                    onNavigateToResumeAnalyzer={() => setActiveTab('resume-analyzer')}
                    onOpenEditProfile={() => {
                      setProfileFormError('');
                      setEditProfileForm({
                        ...userProfile,
                        backlogs: userProfile?.backlogs ?? '',
                        tenth: userProfile?.scores?.tenth ? String(userProfile.scores.tenth).replace('%', '').trim() : '',
                        twelfth: userProfile?.scores?.twelfth ? String(userProfile.scores.twelfth).replace('%', '').trim() : ''
                      });
                      setIsEditProfileOpen(true);
                    }}
                    onResetData={handleResetData}
                  />
                )}

                {activeTab === 'aptitude-tests' && (
                  <AptitudeTests aptitudeData={aptitudeData} onStartQuiz={handleStartQuiz} />
                )}

                {activeTab === 'job-hunt' && (
                  <JobHunt 
                    jobApplications={jobData}
                    onAddJob={handleAddJobApplication}
                    onEditJob={handleEditJobApplication}
                    onDeleteJob={handleDeleteJobApplication}
                    onStatusChange={handleJobStatusChange}
                    prefillData={prefillJobData}
                    clearPrefill={() => setPrefillJobData(null)}
                  />
                )}

                {activeTab === 'administration' && (
                  <Administration 
                    adminData={adminData}
                    setAdminData={setAdminData}
                    userProfile={userProfile}
                    uploadedResume={uploadedResumeFile}
                    jobData={jobData}
                    aptitudeData={aptitudeData}
                    selectedCompany={selectedCompany}
                    selectedRole={selectedRole}
                    onViewCandidate={(candidate) => setCandidateModal(candidate)} 
                  />
                )}

                {activeTab === 'interview-prep' && (
                  <InterviewPrep 
                    selectedCompany={selectedCompany}
                    selectedRole={selectedRole}
                    setSelectedCompany={setSelectedCompany}
                    setSelectedRole={setSelectedRole}
                    userProfile={userProfile}
                    uploadedResume={uploadedResumeFile}
                  />
                )}

                {activeTab === 'overview' && (
                  <Overview 
                    userProfile={userProfile}
                    uploadedResume={uploadedResumeFile}
                    selectedCompany={selectedCompany}
                    selectedRole={selectedRole}
                    jobData={jobData}
                    aptitudeData={aptitudeData}
                    adminData={adminData}
                    activityLog={activityLog}
                    onNavigate={(tab) => setActiveTab(tab)} 
                    readinessScore={readinessScore} 
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>

      {/* Floating Interactive AI Copilot Widget */}
      <AIAssistantWidget 
        userProfile={userProfile}
        uploadedResume={uploadedResumeFile}
        selectedCompany={selectedCompany}
        selectedRole={selectedRole}
        jobData={jobData}
        onNavigate={(tab) => setActiveTab(tab)} 
        onOpenUploadModal={() => setIsUploadOpen(true)}
      />

      {/* Quiz Runner Modal */}
      <QuizModal 
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        category={quizConfig.category}
        topic={quizConfig.topic}
        difficulty={quizConfig.difficulty}
        questionCount={quizConfig.questionCount}
        durationMinutes={quizConfig.durationMinutes}
        topicTitle={quizConfig.topicTitle}
        onScoreUpdate={handleQuizScoreUpdate}
      />

      {/* ATS Resume Scanner Upload Modal */}
      <ResumeUploadModal 
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onUploadComplete={handleResumeUploaded}
      />

      {/* Edit Profile Modal */}
      {isEditProfileOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleSaveProfile} className="glass-card w-full max-w-lg bg-[#0b0e14] border-amber-500/30 p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#1e2638] pb-3">
              <h3 className="font-bold text-white text-sm">Edit Profile & Academic Details</h3>
              <button type="button" onClick={() => setIsEditProfileOpen(false)} className="text-slate-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            {profileFormError && (
              <div className="p-2.5 rounded-lg bg-red-500/15 border border-red-500/30 text-red-400 text-xs font-semibold">
                {profileFormError}
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-bold">Full Name</label>
                <input 
                  type="text" 
                  value={editProfileForm.name || ''} 
                  onChange={(e) => setEditProfileForm({...editProfileForm, name: e.target.value})}
                  className="w-full bg-[#131822] border border-[#232d42] rounded-lg p-2 text-white outline-none focus:border-amber-500/50" 
                  required
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-bold">Email</label>
                <input 
                  type="email" 
                  value={editProfileForm.email || ''} 
                  onChange={(e) => setEditProfileForm({...editProfileForm, email: e.target.value})}
                  className="w-full bg-[#131822] border border-[#232d42] rounded-lg p-2 text-white outline-none focus:border-amber-500/50" 
                  required
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-bold">Phone</label>
                <input 
                  type="text" 
                  value={editProfileForm.phone || ''} 
                  onChange={(e) => setEditProfileForm({...editProfileForm, phone: e.target.value})}
                  className="w-full bg-[#131822] border border-[#232d42] rounded-lg p-2 text-white outline-none focus:border-amber-500/50" 
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-bold">Degree</label>
                <input 
                  type="text" 
                  placeholder="e.g. B.Tech"
                  value={editProfileForm.degree || ''} 
                  onChange={(e) => setEditProfileForm({...editProfileForm, degree: e.target.value})}
                  className="w-full bg-[#131822] border border-[#232d42] rounded-lg p-2 text-white outline-none focus:border-amber-500/50" 
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-bold">Branch</label>
                <input 
                  type="text" 
                  placeholder="e.g. Computer Science Engineering"
                  value={editProfileForm.branch || ''} 
                  onChange={(e) => setEditProfileForm({...editProfileForm, branch: e.target.value})}
                  className="w-full bg-[#131822] border border-[#232d42] rounded-lg p-2 text-white outline-none focus:border-amber-500/50" 
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-bold">10th Percentage (%)</label>
                <input 
                  type="text" 
                  placeholder="e.g. 90.0"
                  value={editProfileForm.tenth || ''} 
                  onChange={(e) => setEditProfileForm({...editProfileForm, tenth: e.target.value})}
                  className="w-full bg-[#131822] border border-[#232d42] rounded-lg p-2 text-white outline-none focus:border-amber-500/50 font-mono font-bold" 
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-bold">12th Percentage (%)</label>
                <input 
                  type="text" 
                  placeholder="e.g. 88.5"
                  value={editProfileForm.twelfth || ''} 
                  onChange={(e) => setEditProfileForm({...editProfileForm, twelfth: e.target.value})}
                  className="w-full bg-[#131822] border border-[#232d42] rounded-lg p-2 text-white outline-none focus:border-amber-500/50 font-mono font-bold" 
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-bold">CGPA (0 - 10)</label>
                <input 
                  type="text" 
                  placeholder="e.g. 8.3"
                  value={editProfileForm.cgpa || ''} 
                  onChange={(e) => setEditProfileForm({...editProfileForm, cgpa: e.target.value})}
                  className="w-full bg-[#131822] border border-[#232d42] rounded-lg p-2 text-amber-400 outline-none focus:border-amber-500/50 font-mono font-bold" 
                  required
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-bold">Active Backlogs</label>
                <input 
                  type="number" 
                  min="0"
                  placeholder="e.g. 0"
                  value={editProfileForm.backlogs ?? ''} 
                  onChange={(e) => setEditProfileForm({...editProfileForm, backlogs: e.target.value})}
                  className="w-full bg-[#131822] border border-[#232d42] rounded-lg p-2 text-white outline-none focus:border-amber-500/50 font-mono font-bold" 
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-bold">Graduation Year</label>
                <input 
                  type="text" 
                  value={editProfileForm.gradYear || ''} 
                  onChange={(e) => setEditProfileForm({...editProfileForm, gradYear: e.target.value})}
                  className="w-full bg-[#131822] border border-[#232d42] rounded-lg p-2 text-white outline-none focus:border-amber-500/50" 
                />
              </div>

              <div className="col-span-2">
                <label className="block text-slate-400 mb-1 font-bold">College / Institution</label>
                <input 
                  type="text" 
                  value={editProfileForm.college || ''} 
                  onChange={(e) => setEditProfileForm({...editProfileForm, college: e.target.value})}
                  className="w-full bg-[#131822] border border-[#232d42] rounded-lg p-2 text-white outline-none focus:border-amber-500/50" 
                />
              </div>

              {/* Profile Skills Editor */}
              <div className="col-span-2 space-y-2 pt-2 border-t border-[#1e2638]">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="block text-slate-300 font-bold text-xs">Profile Skills (Candidate Controlled)</label>
                    <p className="text-[11px] text-slate-400">Skills you manually manage on your placement profile.</p>
                  </div>
                  <span className="text-[10px] text-amber-400 font-bold px-2 py-0.5 bg-amber-500/15 border border-amber-500/30 rounded">
                    {Array.isArray(editProfileForm.skills) ? editProfileForm.skills.length : 0} Skills
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5 p-2.5 rounded-xl bg-[#131822] border border-[#232d42] min-h-[50px] items-center">
                  {Array.isArray(editProfileForm.skills) && editProfileForm.skills.length > 0 ? (
                    editProfileForm.skills.map((skill, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#0b0e14] border border-amber-500/30 text-amber-300 flex items-center gap-1.5 shadow-sm">
                        <span>{skill}</span>
                        <button
                          type="button"
                          onClick={() => {
                            const updated = editProfileForm.skills.filter((_, sIdx) => sIdx !== idx);
                            setEditProfileForm(prev => ({ ...prev, skills: updated }));
                          }}
                          className="text-slate-400 hover:text-red-400 cursor-pointer p-0.5"
                          title="Delete skill"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-400 italic">No profile skills added yet.</span>
                  )}
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="text"
                    placeholder="Type a new skill (e.g. React, Docker, Python) and click Add"
                    value={newSkillInput}
                    onChange={(e) => setNewSkillInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        if (newSkillInput.trim()) {
                          const trimmed = newSkillInput.trim();
                          const existing = Array.isArray(editProfileForm.skills) ? editProfileForm.skills : [];
                          if (!existing.some(s => s.toLowerCase() === trimmed.toLowerCase())) {
                            setEditProfileForm(prev => ({ ...prev, skills: [...existing, trimmed] }));
                          }
                          setNewSkillInput('');
                        }
                      }
                    }}
                    className="flex-1 bg-[#131822] border border-[#232d42] rounded-lg px-3 py-1.5 text-xs text-white outline-none focus:border-amber-500/50"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (newSkillInput.trim()) {
                        const trimmed = newSkillInput.trim();
                        const existing = Array.isArray(editProfileForm.skills) ? editProfileForm.skills : [];
                        if (!existing.some(s => s.toLowerCase() === trimmed.toLowerCase())) {
                          setEditProfileForm(prev => ({ ...prev, skills: [...existing, trimmed] }));
                        }
                        setNewSkillInput('');
                      }
                    }}
                    className="px-3.5 py-1.5 rounded-lg bg-amber-500 text-black font-bold text-xs hover:bg-amber-400 transition-colors cursor-pointer"
                  >
                    Add Skill
                  </button>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-[#1e2638]">
              <button 
                type="button" 
                onClick={() => setIsEditProfileOpen(false)} 
                className="px-4 py-2 rounded-lg border border-slate-700 text-xs text-slate-300 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="px-4 py-2 rounded-lg bg-amber-500 text-black font-bold text-xs hover:bg-amber-400 transition-all cursor-pointer"
              >
                Save Profile Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Add New Application Modal */}
      {addJobModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleSaveJob} className="glass-card w-full max-w-md bg-[#0b0e14] border-amber-500/30 p-6 space-y-4">
            <h3 className="font-bold text-white text-base">Add New Job Application</h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Company Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Microsoft" 
                  value={newJobForm.company}
                  onChange={(e) => setNewJobForm({...newJobForm, company: e.target.value})}
                  className="w-full bg-[#131822] border border-[#232d42] rounded-lg p-2 text-white outline-none focus:border-amber-500/50" 
                  required
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Role Title</label>
                <input 
                  type="text" 
                  placeholder="e.g. Software Engineer" 
                  value={newJobForm.role}
                  onChange={(e) => setNewJobForm({...newJobForm, role: e.target.value})}
                  className="w-full bg-[#131822] border border-[#232d42] rounded-lg p-2 text-white outline-none focus:border-amber-500/50" 
                  required
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Salary / Package</label>
                <input 
                  type="text" 
                  placeholder="e.g. ₹14,00,000 / yr" 
                  value={newJobForm.salary}
                  onChange={(e) => setNewJobForm({...newJobForm, salary: e.target.value})}
                  className="w-full bg-[#131822] border border-[#232d42] rounded-lg p-2 text-white outline-none focus:border-amber-500/50" 
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Status Column</label>
                <select 
                  value={newJobForm.status}
                  onChange={(e) => setNewJobForm({...newJobForm, status: e.target.value})}
                  className="w-full bg-[#131822] border border-[#232d42] rounded-lg p-2 text-white outline-none focus:border-amber-500/50"
                >
                  <option value="wishlist">Wishlist</option>
                  <option value="applied">Applied</option>
                  <option value="interviewing">Interviewing</option>
                  <option value="offered">Offer Received</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-[#1e2638]">
              <button 
                type="button" 
                onClick={() => setAddJobModal(false)} 
                className="px-4 py-2 rounded-lg border border-slate-700 text-xs text-slate-300"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="px-4 py-2 rounded-lg bg-amber-500 text-black font-bold text-xs cursor-pointer hover:bg-amber-400"
              >
                Save Application
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

