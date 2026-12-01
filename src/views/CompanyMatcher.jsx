import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2,
  Sparkles,
  Briefcase,
  Award,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  ChevronRight,
  ChevronDown,
  Search,
  ShieldCheck,
  Zap,
  Check,
  Upload,
  FileText,
  Info
} from 'lucide-react';
import { evaluateCompanyMatch, evaluateAllCompanies } from '../utils/companyEvaluator';
import { mockCompaniesList } from '../data/mockData';
import CompanyLogo from '../components/CompanyLogo';

export default function CompanyMatcher({
  userProfile,
  uploadedResume,
  selectedCompany: propSelectedCompany,
  selectedRole: propSelectedRole,
  setSelectedCompany: propSetSelectedCompany,
  setSelectedRole: propSetSelectedRole,
  onNavigateToSkillGap,
  onAddJob,
  onOpenUploadModal,
  onLoadSampleProfile
}) {
  const [internalCompany, setInternalCompany] = useState('Microsoft');
  const [internalRole, setInternalRole] = useState('Software Engineer');

  const selectedCompany = propSelectedCompany || internalCompany;
  const selectedRole = propSelectedRole || internalRole;

  const handleCompanyChange = (c) => {
    if (propSetSelectedCompany) propSetSelectedCompany(c);
    else setInternalCompany(c);
  };

  const handleRoleChange = (r) => {
    if (propSetSelectedRole) propSetSelectedRole(r);
    else setInternalRole(r);
  };

  const [skillSearchTerm, setSkillSearchTerm] = useState('');
  const [skillFilter, setSkillFilter] = useState('All');
  const [isApplied, setIsApplied] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Evaluate current company match dynamically using real user profile + parsed resume
  const currentCompanyData = useMemo(
    () => evaluateCompanyMatch(selectedCompany, selectedRole, userProfile, uploadedResume),
    [selectedCompany, selectedRole, userProfile, uploadedResume]
  );

  // Dynamically rank all companies for the selected role
  const rankedCompanies = useMemo(
    () => evaluateAllCompanies(selectedRole, userProfile, uploadedResume),
    [selectedRole, userProfile, uploadedResume]
  );

  const eligibility = currentCompanyData.eligibility;
  const isEligible = eligibility.isEligible;
  const isUnknownEligibility = eligibility.isUnknown;

  const allSkills = currentCompanyData.skillsMatch.skills || [];

  const filteredSkills = allSkills.filter(skill => {
    const matchesSearch = (skill.name || '').toLowerCase().includes(skillSearchTerm.toLowerCase()) ||
                          (skill.category || '').toLowerCase().includes(skillSearchTerm.toLowerCase()) ||
                          (skill.evidence || '').toLowerCase().includes(skillSearchTerm.toLowerCase());
    const isMatched = skill.status === 'Match' || skill.status === 'Matched';
    const matchesFilter = skillFilter === 'All' ||
                          (skillFilter === 'Matched' && isMatched) ||
                          (skillFilter === 'Gap' && !isMatched);
    return matchesSearch && matchesFilter;
  });

  const showToast = (msg, type = 'success') => {
    setToastMessage({ msg, type });
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleApplyToJob = () => {
    if (onAddJob) {
      onAddJob({
        company: selectedCompany,
        role: selectedRole,
        salary: currentCompanyData.salary || 'Not specified',
        location: currentCompanyData.location || 'India',
        matchScore: currentCompanyData.jdMatchScore ?? 0
      });
    }
    setIsApplied(true);
    showToast(`Added ${selectedCompany} (${selectedRole}) to Job Hunt!`, "success");
    setTimeout(() => setIsApplied(false), 2000);
  };

  const handleSelectCompany = (companyName) => {
    handleCompanyChange(companyName);
    showToast(`Selected ${companyName} for Placement Match evaluation`, "info");
  };

  const handleNavigateToGap = () => {
    if (onNavigateToSkillGap) {
      onNavigateToSkillGap(selectedCompany, selectedRole);
    }
  };

  const getEligibilityBadgeClass = (status) => {
    if (status === 'Eligible') return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
    if (status === 'Unknown') return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
    return 'bg-red-500/15 text-red-400 border-red-500/30';
  };

  // Candidate summary derived from real uploaded resume / profile
  const candidateName = userProfile?.name || (uploadedResume?.extractedName !== "Not detected" ? uploadedResume?.extractedName : "") || "No Candidate Loaded";
  const candidateSourceLabel = uploadedResume
    ? `Resume: ${uploadedResume.name} (${uploadedResume.extractedSkills?.length || 0} skills extracted)`
    : userProfile?.isSampleProfile
      ? `Sample Demo Profile (${userProfile.skills?.length || 0} skills)`
      : (userProfile?.skills?.length > 0 ? `Manual Profile (${userProfile.skills.length} skills)` : 'No resume uploaded yet');

  // Motion Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.04
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 300, damping: 24 }
    }
  };

  const rowVariants = {
    hidden: { opacity: 0, x: -15 },
    show: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 350, damping: 25 }
    }
  };

  const missingCriteriaNames = (eligibility.unknownChecks || []).map(c => c.key).join(', ');
  const failedCriteriaSummary = (eligibility.failedChecks || [])
    .map(c => `${c.key}: ${c.value} (Required: ${c.required})`)
    .join(' • ');

  return (
    <motion.div
      className="space-y-6 pb-12 relative z-10"
      initial="hidden"
      animate="show"
      variants={containerVariants}
    >
      {/* Toast Notification Banner */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-900/95 border border-amber-500/40 text-amber-300 shadow-2xl backdrop-blur-md text-xs font-semibold"
          >
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
            <span>{toastMessage.msg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Candidate Resume / Profile Status Banner */}
      <motion.div
        variants={cardVariants}
        className="glass-card px-5 py-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border border-[#1e2638] bg-[#0b0e14]/80"
      >
        <div className="flex items-center gap-3 text-xs">
          <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0">
            <FileText className="w-4 h-4 text-amber-400" />
          </div>
          <div>
            <p className="font-bold text-white flex flex-wrap items-center gap-2">
              <span>Evaluating: {candidateName}</span>
              <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                {candidateSourceLabel}
              </span>
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Degree: <span className="text-slate-200">{eligibility.userDegree}</span> • Branch: <span className="text-slate-200">{eligibility.userBranch}</span> • CGPA: <span className="text-slate-200">{eligibility.userCgpa}</span> • Backlogs: <span className="text-slate-200">{eligibility.userBacklogs}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {onOpenUploadModal && (
            <button
              onClick={onOpenUploadModal}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs transition-all cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>{uploadedResume ? 'Upload Different Resume' : 'Upload Resume'}</span>
            </button>
          )}
          {!uploadedResume && !userProfile?.isSampleProfile && onLoadSampleProfile && (
            <button
              onClick={() => {
                onLoadSampleProfile();
                showToast('Loaded sample demo profile for testing', 'info');
              }}
              className="px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-900/60 text-slate-300 hover:text-white hover:border-amber-500/40 text-xs font-semibold transition-all cursor-pointer"
            >
              Try Sample Profile
            </button>
          )}
        </div>
      </motion.div>

      {/* Target Role & Company Selector Header Card */}
      <motion.div
        variants={cardVariants}
        className="glass-card p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border-l-4 border-l-amber-500 relative overflow-hidden"
      >
        <div className="flex items-start gap-4 w-full lg:w-auto">
          <motion.div
            whileHover={{ rotate: 10, scale: 1.08 }}
            className="w-14 h-14 rounded-2xl bg-[#0b0e14] border border-amber-500/40 flex items-center justify-center p-3 shadow-lg shadow-amber-500/10 shrink-0"
          >
            <CompanyLogo name={selectedCompany} className="w-8 h-8" />
          </motion.div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> Target Company Evaluation
              </span>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border flex items-center gap-1 ${getEligibilityBadgeClass(eligibility.status)}`}>
                <ShieldCheck className="w-3 h-3" />
                {eligibility.status === 'Unknown' ? 'Eligibility: Unknown' : eligibility.status}
              </span>
            </div>
            <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2 mt-0.5">
              {selectedCompany} — <span className="text-amber-400">{selectedRole}</span>
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Reference Package: <span className="text-white font-bold">{currentCompanyData.salary}</span> • Location: <span className="text-slate-300">{currentCompanyData.location}</span>
            </p>
            {currentCompanyData.jobDescription && (
              <p className="text-xs text-slate-300 mt-2 max-w-2xl leading-relaxed">
                {currentCompanyData.jobDescription}
              </p>
            )}
            <p className="text-[10px] text-slate-400 mt-1.5 flex items-center gap-1">
              <Info className="w-3 h-3 text-amber-400 shrink-0" />
              <span>{currentCompanyData.dataSource}</span>
            </p>
          </div>
        </div>

        {/* Dropdown Selectors & Single Apply Button */}
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto shrink-0">
          <div className="relative flex-1 sm:w-44">
            <select
              value={selectedCompany}
              onChange={(e) => handleSelectCompany(e.target.value)}
              className="w-full bg-[#0b0e14] border border-[#1e2638] rounded-xl px-3.5 py-2.5 text-xs text-white appearance-none cursor-pointer focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30 outline-none pr-8 transition-all"
            >
              {mockCompaniesList.map(c => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
          </div>

          <div className="relative flex-1 sm:w-48">
            <select
              value={selectedRole}
              onChange={(e) => {
                handleRoleChange(e.target.value);
                showToast(`Role set to ${e.target.value}`, 'info');
              }}
              className="w-full bg-[#0b0e14] border border-[#1e2638] rounded-xl px-3.5 py-2.5 text-xs text-white appearance-none cursor-pointer focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30 outline-none pr-8 transition-all"
            >
              <option value="Software Engineer">Software Engineer</option>
              <option value="Frontend Developer">Frontend Developer</option>
              <option value="Full Stack Engineer">Full Stack Engineer</option>
              <option value="Data Analyst">Data Analyst</option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
          </div>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleApplyToJob}
            className="btn-shimmer flex items-center gap-2 px-5 py-2.5 rounded-xl text-black font-extrabold text-xs shadow-lg transition-all cursor-pointer"
          >
            {isApplied ? <Check className="w-4 h-4 text-black" /> : <Briefcase className="w-4 h-4 text-black" />}
            <span>{isApplied ? 'Added to Job Hunt!' : 'Add to Job Hunt'}</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Top 3 Analytical Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Job Match Score Gauge */}
        <motion.div
          variants={cardVariants}
          whileHover={{ y: -6, scale: 1.02 }}
          onClick={() => showToast(`Matched ${currentCompanyData.skillsMatch.matched} of ${currentCompanyData.skillsMatch.total} required skills (${currentCompanyData.jdMatchScore}%)`, 'info')}
          className="glass-card-interactive p-6 flex flex-col items-center justify-between text-center relative border-amber-500/40 overflow-hidden cursor-pointer group"
        >
          <div className="w-full flex items-center justify-between">
            <span className="text-xs font-black text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
              Skill Match Score
            </span>
            <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-900/60 px-2 py-0.5 rounded-full border border-slate-700">
              {currentCompanyData.skillsMatch.matched}/{currentCompanyData.skillsMatch.total} Skills
            </span>
          </div>

          {/* 3-Layer Concentric Target Scanner */}
          <div className="relative my-4 w-40 h-40 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-amber-500/20 via-pink-500/20 to-purple-500/20 blur-2xl animate-pulse" />

            <svg className="absolute inset-0 w-full h-full transform animate-[spin_10s_linear_infinite] text-amber-400/40" viewBox="0 0 100 100">
              <polygon points="50,2 93,24 93,76 50,98 7,76 7,24" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 8" fill="none" />
            </svg>

            <svg className="absolute inset-2 w-[calc(100%-16px)] h-[calc(100%-16px)] transform animate-[spin_14s_linear_infinite_reverse] text-pink-500/45" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="1.8" strokeDasharray="8 12" fill="none" />
            </svg>

            <svg className="w-full h-full transform -rotate-90 p-2" viewBox="0 0 36 36">
              <defs>
                <linearGradient id="jdMatchHoloGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="50%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
              <path
                className="text-slate-800/80"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <motion.path
                initial={{ strokeDasharray: "0, 100" }}
                animate={{ strokeDasharray: `${currentCompanyData.jdMatchScore}, 100` }}
                transition={{ duration: 1.0, ease: "easeOut" }}
                stroke="url(#jdMatchHoloGrad)"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
                className="drop-shadow-[0_0_18px_rgba(236,72,153,0.85)]"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <motion.span
                key={currentCompanyData.jdMatchScore}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 350 }}
                className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-pink-400 to-purple-400 tracking-tight drop-shadow-md"
              >
                {currentCompanyData.jdMatchScore}%
              </motion.span>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border shadow-md mt-1 ${
                currentCompanyData.jdMatchScore >= 80
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  : currentCompanyData.jdMatchScore >= 50
                  ? 'bg-pink-500/20 text-pink-300 border-pink-500/40'
                  : 'bg-purple-500/20 text-purple-300 border-purple-500/40'
              }`}>
                {!currentCompanyData.hasCandidateData
                  ? 'No Data Yet'
                  : currentCompanyData.jdMatchScore >= 80
                    ? 'High Match'
                    : currentCompanyData.jdMatchScore >= 50
                      ? 'Moderate Match'
                      : 'Gap Identified'}
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed font-medium">
            {currentCompanyData.hasCandidateData
              ? <>Calculated strictly from <strong className="text-white">{currentCompanyData.skillsMatch.matched} / {currentCompanyData.skillsMatch.total}</strong> required skills matched for {selectedCompany}.</>
              : <>Upload a resume or add skills to your profile to evaluate <strong className="text-white">{selectedCompany} ({selectedRole})</strong>.</>}
          </p>
        </motion.div>

        {/* Card 2: Skill Match Breakdown Summary */}
        <motion.div
          variants={cardVariants}
          whileHover={{ y: -5, scale: 1.01 }}
          className="glass-card-interactive p-6 flex flex-col justify-between space-y-4"
        >
          <div className="flex items-center justify-between border-b border-[#1e2638] pb-3">
            <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-500" />
              Skill Match Breakdown
            </span>
            <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
              {currentCompanyData.skillsMatch.matched} / {currentCompanyData.skillsMatch.total} Required
            </span>
          </div>

          <div className="space-y-3.5 my-1 text-xs">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-medium">Required Skill Match Rate</span>
                <span className="text-emerald-400 font-bold">{currentCompanyData.jdMatchScore}%</span>
              </div>
              <div className="w-full h-2 bg-slate-800/80 rounded-full overflow-hidden p-0.5 border border-slate-700/50">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${currentCompanyData.jdMatchScore}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="h-full bg-emerald-500 rounded-full shadow-[0_0_8px_#10b98180]"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-medium">Matched Skills Count</span>
                <span className="text-amber-400 font-bold">{currentCompanyData.skillsMatch.matched} Skills</span>
              </div>
              <div className="w-full h-2 bg-slate-800/80 rounded-full overflow-hidden p-0.5 border border-slate-700/50">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(currentCompanyData.skillsMatch.matched / Math.max(1, currentCompanyData.skillsMatch.total)) * 100}%` }}
                  transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                  className="h-full bg-amber-500 rounded-full shadow-[0_0_8px_#f59e0b80]"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-medium">Missing Skills Gap</span>
                <span className="text-red-400 font-bold">{currentCompanyData.missingSkills.length} Skills Missing</span>
              </div>
              <div className="w-full h-2 bg-slate-800/80 rounded-full overflow-hidden p-0.5 border border-slate-700/50">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(currentCompanyData.missingSkills.length / Math.max(1, currentCompanyData.skillsMatch.total)) * 100}%` }}
                  transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                  className="h-full bg-red-500 rounded-full shadow-[0_0_8px_#ef444480]"
                />
              </div>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleNavigateToGap}
            className="w-full py-2.5 rounded-xl border border-amber-500/30 text-amber-400 bg-amber-500/10 hover:bg-amber-500/20 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm shadow-amber-500/5"
          >
            <span>View Skill Gap & Roadmap</span>
            <ChevronRight className="w-4 h-4 text-amber-400" />
          </motion.button>
        </motion.div>

        {/* Card 3: Tri-State Eligibility Check (Degree, Branch, CGPA, Backlogs) */}
        <motion.div
          variants={cardVariants}
          whileHover={{ y: -5, scale: 1.01 }}
          className="glass-card-interactive p-6 flex flex-col justify-between space-y-4"
        >
          <div className="flex items-center justify-between border-b border-[#1e2638] pb-3">
            <span className="text-xs font-semibold text-slate-300 flex items-center gap-2">
              {isEligible ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ) : isUnknownEligibility ? (
                <HelpCircle className="w-4 h-4 text-amber-400" />
              ) : (
                <AlertCircle className="w-4 h-4 text-red-400" />
              )}
              Eligibility Check
            </span>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getEligibilityBadgeClass(eligibility.status)}`}>
              {eligibility.status}
            </span>
          </div>

          <div className="space-y-2 text-xs my-1">
            {(eligibility.checks || []).map((chk) => {
              const colorClass = chk.status === 'Eligible'
                ? 'text-emerald-400'
                : chk.status === 'Unknown'
                  ? 'text-amber-300'
                  : 'text-red-400';

              const IconComp = chk.status === 'Eligible'
                ? CheckCircle2
                : chk.status === 'Unknown'
                  ? HelpCircle
                  : AlertCircle;

              return (
                <motion.div
                  key={chk.key}
                  whileHover={{ x: 2 }}
                  className="flex items-center justify-between gap-2 p-2 rounded-xl bg-[#0b0e14] border border-[#1e2638] hover:border-amber-500/30 transition-all"
                >
                  <span className="text-slate-400 shrink-0">
                    {chk.key} {chk.key === 'CGPA' ? `(Min ${chk.required})` : chk.key === 'Backlogs' ? `(${chk.required})` : ''}
                  </span>
                  <span className={`font-bold flex items-center gap-1 text-right truncate ${colorClass}`}>
                    <IconComp className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">
                      {chk.status === 'Unknown' ? 'Unknown (Not provided)' : `${chk.status} (${chk.value})`}
                    </span>
                  </span>
                </motion.div>
              );
            })}
          </div>

          <div className={`p-2.5 rounded-xl text-xs font-bold text-center border ${
            isEligible
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
              : isUnknownEligibility
                ? 'bg-amber-500/10 border-amber-500/20 text-amber-300'
                : 'bg-red-500/10 border-red-500/20 text-red-400'
          }`}>
            {isEligible
              ? `Meets reference criteria for ${selectedCompany} (${selectedRole}).`
              : failedCriteriaSummary
                ? failedCriteriaSummary
                : `Cannot verify eligibility — missing: ${missingCriteriaNames}.`}
          </div>
        </motion.div>
      </div>

      {/* Main Required Skills Table Section */}
      <motion.div
        variants={cardVariants}
        className="glass-card-interactive p-6 space-y-5 border-amber-500/30"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#1e2638] pb-4">
          <div>
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <CompanyLogo name={selectedCompany} className="w-5 h-5" />
              Required Skills Matrix for {selectedCompany} — {selectedRole}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Evidence-based comparison against your uploaded resume & profile (proficiency is not guessed when absent).
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
              {filteredSkills.length} of {allSkills.length} Required Skills
            </span>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="relative w-full sm:w-72">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search skill, category, or evidence..."
              value={skillSearchTerm}
              onChange={(e) => setSkillSearchTerm(e.target.value)}
              className="w-full bg-[#0b0e14] border border-[#1e2638] focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30 rounded-xl pl-9 pr-3 py-2 text-xs text-white outline-none transition-all"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1 bg-[#0b0e14] p-1 rounded-xl border border-[#1e2638] w-full sm:w-auto">
            {['All', 'Matched', 'Gap'].map((tab) => (
              <button
                key={tab}
                onClick={() => setSkillFilter(tab)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer relative ${
                  skillFilter === tab
                    ? 'bg-amber-500 text-black shadow-md shadow-amber-500/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Matrix Table */}
        <div className="overflow-x-auto rounded-xl border border-[#1e2638] bg-[#0b0e14]/50 max-h-[500px] overflow-y-auto">
          <table className="w-full text-left text-xs">
            <thead className="sticky top-0 z-10 bg-[#131822]">
              <tr className="border-b border-[#1e2638] text-slate-400 font-semibold uppercase tracking-wider text-[11px]">
                <th className="py-3 px-4">Skill Name</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Required Priority</th>
                <th className="py-3 px-4">Matching Evidence & Proficiency</th>
                <th className="py-3 px-4">Match Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1e2638]/60">
              {filteredSkills.map((skill, index) => {
                const isMatched = skill.status === 'Match' || skill.status === 'Matched';
                return (
                  <motion.tr
                    key={skill.id || index}
                    variants={rowVariants}
                    whileHover={{ x: 4, backgroundColor: "rgba(245, 158, 11, 0.06)" }}
                    className="transition-all"
                  >
                    <td className="py-3.5 px-4 font-bold text-white">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full shrink-0 ${isMatched ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                        <span>{skill.name}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-400 font-medium">
                      <span className="px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800">
                        {skill.category || 'Technical'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-1 rounded-md font-bold text-[11px] border ${
                        skill.importance === 'High'
                          ? 'bg-amber-500/15 border-amber-500/30 text-amber-300'
                          : 'bg-slate-800 border-slate-700 text-slate-300'
                      }`}>
                        {skill.importance} Priority
                      </span>
                    </td>
                    <td className="py-3.5 px-4 max-w-xs">
                      <p className={`font-semibold text-[11px] ${isMatched ? 'text-emerald-400' : 'text-slate-400'}`}>
                        {skill.proficiencyLabel}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5 truncate" title={skill.evidence}>
                        {skill.evidence}
                      </p>
                    </td>
                    <td className="py-3.5 px-4">
                      {isMatched ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Matched
                        </span>
                      ) : (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={handleNavigateToGap}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-amber-300 bg-amber-500/15 border border-amber-500/30 font-bold hover:bg-amber-500/25 transition-all cursor-pointer shadow-sm"
                        >
                          <AlertCircle className="w-3.5 h-3.5 text-amber-400" /> Missing Skill (Learn)
                        </motion.button>
                      )}
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Dynamically Ranked Company Recommendations Grid */}
      <motion.div variants={cardVariants} className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <Building2 className="w-4 h-4 text-amber-500" /> Top Matched Companies for {selectedRole} (Ranked by Your Resume)
          </h3>
          <span className="text-xs text-slate-400">Sorted dynamically by match % & eligibility • Click to inspect</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {rankedCompanies.map((compEval) => (
            <motion.div
              key={compEval.companyName}
              whileHover={{ y: -4, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleSelectCompany(compEval.companyName)}
              className={`glass-card p-4 flex items-center gap-3.5 cursor-pointer transition-all ${
                selectedCompany === compEval.companyName
                  ? 'border-amber-500 bg-amber-500/15 shadow-xl shadow-amber-500/10 ring-1 ring-amber-500/40'
                  : 'hover:border-slate-600 hover:bg-slate-800/40'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-[#0b0e14] border border-[#232d42] flex items-center justify-center p-2 shrink-0">
                <CompanyLogo name={compEval.companyName} className="w-6 h-6" />
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="font-bold text-white text-xs truncate">{compEval.companyName}</h4>
                <p className="text-[11px] text-amber-400 font-bold">
                  {compEval.matchPercentage}% Match ({compEval.skillsMatch.matched}/{compEval.skillsMatch.total})
                </p>
                <p className={`text-[10px] truncate font-semibold ${
                  compEval.eligibility.status === 'Eligible'
                    ? 'text-emerald-400'
                    : compEval.eligibility.status === 'Unknown'
                      ? 'text-amber-300'
                      : 'text-red-400'
                }`}>
                  {compEval.eligibility.status === 'Unknown' ? 'Eligibility: Unknown' : compEval.eligibility.status}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
