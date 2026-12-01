import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  FileText, 
  Upload, 
  Eye, 
  Download, 
  MoreVertical, 
  Pencil, 
  Settings, 
  Check, 
  Lock,
  Bell,
  Sparkles,
  GraduationCap,
  Award,
  ShieldCheck,
  CheckCircle2,
  Trash2,
  ChevronDown,
  X
} from 'lucide-react';
import { mockUserData, masterResumes } from '../data/mockData';

export default function ProfileSettings({ 
  userProfile: propUserProfile, 
  uploadedResume: propUploadedResume,
  onUpdateProfile, 
  onOpenUploadModal, 
  onNavigateToResumeAnalyzer,
  onOpenEditProfile, 
  onResetData 
}) {
  const userProfile = propUserProfile || {};
  const activeResume = propUploadedResume || {
    name: "No Resume Uploaded",
    uploadedAt: "Not uploaded yet",
    atsScore: 0,
    scoreBadge: "Upload Resume",
    atsGrade: "N/A"
  };

  const [accountForm, setAccountForm] = useState(userProfile);
  const [preferences, setPreferences] = useState({
    emailNotifs: true,
    appAlerts: true,
    interviewReminders: true,
    marketingEmails: false
  });
  const [savedPrefs, setSavedPrefs] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [showAllResumes, setShowAllResumes] = useState(false);
  const [showConfirmReset, setShowConfirmReset] = useState(false);
  const [passwordForm, setPasswordForm] = useState({ current: '', new: '', confirm: '' });
  const [passwordSaved, setPasswordSaved] = useState(false);

  // Sync accountForm if propUserProfile changes
  React.useEffect(() => {
    setAccountForm(userProfile);
  }, [userProfile]);

  const showToast = (msg, type = 'success') => {
    setToastMessage({ msg, type });
    setTimeout(() => setToastMessage(null), 3000);
  };

  const togglePref = (key, label) => {
    setPreferences(prev => {
      const next = !prev[key];
      showToast(`${label} ${next ? 'enabled' : 'disabled'}`, 'info');
      return { ...prev, [key]: next };
    });
  };

  const handleSaveAll = (e) => {
    e?.preventDefault();
    if (onUpdateProfile) {
      onUpdateProfile(accountForm);
    }
    setSavedPrefs(true);
    showToast('Account settings & preferences saved successfully!', 'success');
    setTimeout(() => setSavedPrefs(false), 2000);
  };

  const handleChangePassword = (e) => {
    e?.preventDefault();
    setPasswordSaved(true);
    showToast('Password changed successfully!', 'success');
    setTimeout(() => setPasswordSaved(false), 2000);
  };

  const displayedResumes = showAllResumes ? masterResumes : masterResumes.slice(0, 3);

  // Motion Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05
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

  return (
    <motion.div 
      className="space-y-6 pb-12 relative"
      initial="hidden"
      animate="show"
      variants={containerVariants}
    >
      {/* Dynamic Toast Feedback Overlay */}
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

      {/* Profile Header Greeting & Account Identity Banner */}
      <motion.div 
        variants={cardVariants}
        className="glass-card p-5 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-l-4 border-l-amber-500"
      >
        <div className="flex items-center gap-4">
          <motion.div 
            whileHover={{ rotate: 5, scale: 1.05 }}
            className="relative flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500/20 via-amber-600/10 to-amber-700/30 border border-amber-500/40 shadow-lg shadow-amber-500/10 shrink-0"
          >
            <span className="text-xl font-black text-amber-400">
              {userProfile.name ? userProfile.name.split(' ').map(n => n[0]).join('') : 'GC'}
            </span>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[#0b0e14] pulse-ring-emerald" title="Candidate Account" />
          </motion.div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-white tracking-tight">{userProfile.name || 'Guest Candidate'}</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-[10px] font-bold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" /> {propUploadedResume ? 'Resume Loaded' : 'Profile Setup'}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {userProfile.email || 'Email not provided'} • {userProfile.branch || 'Branch not provided'} • {userProfile.college || 'College not provided'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Placement Verification</span>
            <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Candidate Account Verified
            </span>
          </div>
        </div>
      </motion.div>

      {/* Top Row Grid: Personal & Academic Profile (Left) vs Active Placement Resume (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* CARD 1: PROFILE SETTINGS — STUDENT IDENTITY & ACADEMICS */}
        <motion.div 
          variants={cardVariants}
          whileHover={{ y: -2 }}
          className="glass-card-interactive p-6 space-y-5 flex flex-col justify-between border-l-2 border-l-amber-500/50"
        >
          <div className="space-y-4">
            {/* Header with Explicit Explanation */}
            <div className="flex items-center justify-between flex-wrap gap-2 border-b border-[#1e2638] pb-3">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400">
                    <User className="w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-white text-sm">Profile Settings</h3>
                  <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-amber-500/15 text-amber-400 border border-amber-500/30">
                    Student Identity
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-medium pt-1">
                  Manage your personal, academic and professional information used across your placement profile.
                </p>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onOpenEditProfile}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-500/40 text-amber-400 bg-amber-500/10 hover:bg-amber-500/20 text-xs font-semibold transition-all cursor-pointer shadow-sm shadow-amber-500/10"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Edit Profile</span>
                </motion.button>
              </div>
            </div>

            {/* Profile Information Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-4 text-xs">
              <motion.div whileHover={{ x: 2 }} className="p-2.5 rounded-lg bg-[#0b0e14]/50 border border-[#1b2232] hover:border-amber-500/30 transition-all">
                <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider mb-0.5">Full Name</span>
                <span className="font-bold text-white text-xs">{userProfile.name}</span>
              </motion.div>
              <motion.div whileHover={{ x: 2 }} className="p-2.5 rounded-lg bg-[#0b0e14]/50 border border-[#1b2232] hover:border-amber-500/30 transition-all">
                <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider mb-0.5">Email</span>
                <span className="font-bold text-white text-xs truncate block">{userProfile.email}</span>
              </motion.div>
              <motion.div whileHover={{ x: 2 }} className="p-2.5 rounded-lg bg-[#0b0e14]/50 border border-[#1b2232] hover:border-amber-500/30 transition-all">
                <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider mb-0.5">Phone</span>
                <span className="font-bold text-white text-xs">{userProfile.phone}</span>
              </motion.div>
              <motion.div whileHover={{ x: 2 }} className="p-2.5 rounded-lg bg-[#0b0e14]/50 border border-[#1b2232] hover:border-amber-500/30 transition-all">
                <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider mb-0.5">Branch</span>
                <span className="font-bold text-white text-xs">{userProfile.branch}</span>
              </motion.div>
              <motion.div whileHover={{ x: 2 }} className="p-2.5 rounded-lg bg-[#0b0e14]/50 border border-[#1b2232] hover:border-amber-500/30 transition-all">
                <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider mb-0.5">Graduation Year</span>
                <span className="font-bold text-white text-xs">{userProfile.gradYear}</span>
              </motion.div>
              <motion.div whileHover={{ x: 2 }} className="p-2.5 rounded-lg bg-[#0b0e14]/50 border border-[#1b2232] hover:border-amber-500/30 transition-all">
                <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider mb-0.5">College</span>
                <span className="font-bold text-white text-xs truncate block">{userProfile.college}</span>
              </motion.div>
            </div>

            {/* 1. Profile Skills (Candidate Controlled) */}
            <div className="space-y-2 pt-2 border-t border-[#1e2638]">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">Profile Skills</span>
                    <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase bg-amber-500/15 text-amber-400 border border-amber-500/30">
                      Candidate Controlled
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 font-medium pt-0.5">
                    Skills you have added to your profile.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenEditProfile}
                  className="flex items-center gap-1 text-[11px] font-bold text-amber-400 hover:text-amber-300 transition-colors cursor-pointer"
                >
                  <Pencil className="w-3 h-3 text-amber-400" />
                  <span>Edit Skills</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {Array.isArray(userProfile.skills) && userProfile.skills.length > 0 ? (
                  userProfile.skills.map((skill, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#0b0e14] border border-amber-500/30 text-amber-300 flex items-center gap-1.5 shadow-sm">
                      <span>{skill}</span>
                      <button
                        type="button"
                        onClick={() => {
                          const updatedSkills = userProfile.skills.filter((_, sIdx) => sIdx !== idx);
                          if (onUpdateProfile) {
                            onUpdateProfile({ ...userProfile, skills: updatedSkills });
                            showToast(`Removed ${skill} from Profile Skills`, 'info');
                          }
                        }}
                        className="text-slate-400 hover:text-red-400 cursor-pointer p-0.5"
                        title="Delete skill"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-slate-400 italic">No profile skills added. Click Edit Skills to add skills.</span>
                )}
              </div>
            </div>

            {/* 2. Resume Detected Skills (Resume Derived - Read Only) */}
            <div className="space-y-2 pt-2 border-t border-[#1e2638]">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block">Resume Detected Skills</span>
                    <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                      Resume Derived (Read-Only)
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 font-medium pt-0.5">
                    Skills automatically detected from your active resume.
                  </p>
                </div>
                {onNavigateToResumeAnalyzer && (
                  <button
                    type="button"
                    onClick={onNavigateToResumeAnalyzer}
                    className="text-[11px] font-bold text-cyan-400 hover:underline cursor-pointer"
                  >
                    View Resume
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {Array.isArray(activeResume.extractedSkills) && activeResume.extractedSkills.length > 0 ? (
                  activeResume.extractedSkills.map((skill, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#0b0e14] border border-cyan-500/30 text-cyan-300">
                      {skill}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-slate-400 italic">No technical skills detected in document.</span>
                )}
              </div>
            </div>
          </div>

          {/* Academic Mark Badges Footer */}
          <div className="pt-3.5 border-t border-[#1e2638] space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Academic Performance</span>
              <button 
                type="button"
                onClick={onOpenEditProfile}
                className="flex items-center gap-1 text-[11px] font-bold text-amber-400 hover:text-amber-300 transition-colors cursor-pointer"
              >
                <Pencil className="w-3 h-3 text-amber-400" />
                <span>Edit Academic Details</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <motion.div 
                whileHover={{ y: -3, scale: 1.03 }}
                className="p-3 rounded-xl bg-gradient-to-b from-[#0f141f] to-[#0b0e14] border border-[#1e2638] hover:border-amber-500/40 transition-all shadow-md cursor-pointer"
                onClick={onOpenEditProfile}
              >
                <div className="flex items-center justify-center gap-1 mb-1">
                  <GraduationCap className="w-3.5 h-3.5 text-amber-500" />
                  <span className="text-[10px] text-amber-500 font-bold uppercase tracking-wider">10th</span>
                </div>
                <span className="text-sm font-black text-white">{userProfile.scores?.tenth || '92.4%'}</span>
              </motion.div>

              <motion.div 
                whileHover={{ y: -3, scale: 1.03 }}
                className="p-3 rounded-xl bg-gradient-to-b from-[#0f141f] to-[#0b0e14] border border-[#1e2638] hover:border-amber-500/40 transition-all shadow-md cursor-pointer"
                onClick={onOpenEditProfile}
              >
                <div className="flex items-center justify-center gap-1 mb-1">
                  <GraduationCap className="w-3.5 h-3.5 text-amber-500" />
                  <span className="text-[10px] text-amber-500 font-bold uppercase tracking-wider">12th</span>
                </div>
                <span className="text-sm font-black text-white">{userProfile.scores?.twelfth || '91.6%'}</span>
              </motion.div>

              <motion.div 
                whileHover={{ y: -3, scale: 1.03 }}
                className="p-3 rounded-xl bg-gradient-to-b from-[#0f141f] to-[#0b0e14] border border-amber-500/30 hover:border-amber-500/60 transition-all shadow-md shadow-amber-500/5 cursor-pointer"
                onClick={onOpenEditProfile}
              >
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider">B.Tech CGPA</span>
                </div>
                <span className="text-sm font-black text-amber-400">{userProfile.cgpa || '8.45'}</span>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* CARD 2: UPLOAD RESUME — LOGGED-IN STUDENT RESUME DOCUMENT */}
        <motion.div 
          variants={cardVariants}
          whileHover={{ y: -2 }}
          className="glass-card-interactive p-6 space-y-5 flex flex-col justify-between border-l-2 border-l-cyan-500/50"
        >
          <div className="space-y-4">
            {/* Header with Explicit Explanation */}
            <div className="flex items-center justify-between flex-wrap gap-2 border-b border-[#1e2638] pb-3">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                    <FileText className="w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-white text-sm">Placement Resume Document</h3>
                  <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                    Active Document
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-medium pt-1">
                  Upload the resume you want to use for ATS analysis and placement applications.
                </p>
              </div>

              <motion.button 
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={onOpenUploadModal}
                className="btn-shimmer flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-black font-bold text-xs shadow-md cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 text-black" />
                <span>Replace Resume</span>
              </motion.button>
            </div>

            {/* Currently Active Resume Card Box */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-[#0c1420] via-[#09101a] to-[#070c14] border border-cyan-500/30 space-y-3 shadow-lg">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 shrink-0">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-extrabold text-white text-sm tracking-tight truncate max-w-[200px]">
                        {activeResume.name || `${userProfile.name.replace(/\s+/g, '_')}_Resume.pdf`}
                      </h4>
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                        Current
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-1.5 font-medium">
                      <span>Owner: <strong className="text-slate-200">{userProfile.name || 'Not set'}</strong> {userProfile.email ? `(${userProfile.email})` : ''}</span>
                    </p>
                    <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                      Uploaded: {activeResume.uploadedAt || "Not uploaded yet"}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="px-2.5 py-1 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-black inline-flex items-center gap-1 shadow-sm">
                    <Sparkles className="w-3 h-3 text-emerald-400" />
                    <span>{activeResume.atsScore ?? 0}% ATS Score</span>
                  </div>
                  <span className="text-[9px] font-bold text-slate-400 block mt-1 uppercase tracking-wider">
                    {activeResume.scoreBadge || "Not Uploaded"}
                  </span>
                </div>
              </div>

              {/* Action Buttons for Current Resume */}
              <div className="pt-2 border-t border-[#1e2638]/70 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={onNavigateToResumeAnalyzer}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 font-bold text-xs hover:bg-cyan-500/25 transition-all cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-cyan-400" />
                  <span>View Resume & ATS Report</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenUploadModal}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 font-semibold text-xs hover:text-white hover:border-slate-500 transition-all cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5 text-slate-400" />
                  <span>Upload New Version</span>
                </button>
              </div>
            </div>

            {/* Master Resume Vault Version History */}
            <div className="space-y-2 pt-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Active Resume Record for {userProfile.name || 'Guest Candidate'}
              </span>

              {propUploadedResume ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="text-slate-400 font-medium border-b border-[#1e2638]">
                        <th className="py-2 px-2">Document Name</th>
                        <th className="py-2 px-2">Uploaded</th>
                        <th className="py-2 px-2">ATS Score</th>
                        <th className="py-2 px-2 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1b2232] text-slate-200">
                      <motion.tr 
                        variants={rowVariants}
                        whileHover={{ x: 2, backgroundColor: "rgba(30, 41, 59, 0.4)" }}
                        className="transition-colors cursor-pointer"
                      >
                        <td className="py-2.5 px-2 flex items-center gap-2 font-medium">
                          <FileText className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                          <span className="truncate max-w-[160px] text-white font-semibold">{propUploadedResume.name}</span>
                        </td>
                        <td className="py-2.5 px-2 text-slate-400 text-[11px]">{propUploadedResume.uploadedAt}</td>
                        <td className="py-2.5 px-2">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 inline-flex items-center gap-1">
                            {propUploadedResume.atsScore}%
                          </span>
                        </td>
                        <td className="py-2.5 px-2 text-right">
                          <button 
                            type="button"
                            onClick={onNavigateToResumeAnalyzer}
                            className="text-cyan-400 hover:text-cyan-300 text-[11px] font-bold underline cursor-pointer"
                          >
                            Inspect
                          </button>
                        </td>
                      </motion.tr>
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-xs text-slate-400 italic py-2">
                  No uploaded resume history yet. Upload a PDF, DOCX, or TXT file to analyze your resume.
                </p>
              )}
            </div>
          </div>

          <motion.button 
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => setShowAllResumes(!showAllResumes)}
            className="w-full py-2 rounded-lg border border-slate-700/80 bg-slate-900/60 text-slate-300 text-xs font-semibold hover:text-white hover:border-cyan-500/40 transition-all flex items-center justify-center gap-1.5 cursor-pointer mt-1"
          >
            <span>{showAllResumes ? 'Show Fewer Versions' : 'View All Resume Versions'}</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showAllResumes ? 'rotate-180' : ''}`} />
          </motion.button>
        </motion.div>
      </div>

      {/* Bottom Card: Account Settings & Preferences */}
      <motion.div 
        variants={cardVariants}
        whileHover={{ y: -2 }}
        className="glass-card-interactive p-6 space-y-6"
      >
        <div className="flex items-center gap-2.5 border-b border-[#1e2638] pb-3">
          <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400">
            <Settings className="w-4 h-4" />
          </div>
          <h3 className="font-bold text-white text-sm">Account Settings & Preferences</h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Account Settings Form (Left) */}
          <div className="space-y-4">
            <h4 className="font-bold text-slate-200 text-xs uppercase tracking-wider flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-amber-500" /> Account Settings
            </h4>

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Full Name</label>
                <div className="relative">
                  <input 
                    type="text" 
                    value={accountForm.name || ''}
                    onChange={(e) => setAccountForm(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full bg-[#0b0e14] border border-[#232d42] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30 transition-all pr-8"
                  />
                  <Pencil className="w-3.5 h-3.5 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer hover:text-amber-400 transition-colors" />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Email</label>
                <div className="relative">
                  <input 
                    type="email" 
                    value={accountForm.email || ''}
                    onChange={(e) => setAccountForm(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full bg-[#0b0e14] border border-[#232d42] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30 transition-all pr-8"
                  />
                  <Pencil className="w-3.5 h-3.5 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer hover:text-amber-400 transition-colors" />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Phone Number</label>
                <div className="relative">
                  <input 
                    type="text" 
                    value={accountForm.phone || ''}
                    onChange={(e) => setAccountForm(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full bg-[#0b0e14] border border-[#232d42] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30 transition-all pr-8"
                  />
                  <Pencil className="w-3.5 h-3.5 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer hover:text-amber-400 transition-colors" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">Password</label>
                  <div className="relative">
                    <input 
                      type="password" 
                      value={passwordForm.new || '••••••••'}
                      onChange={(e) => setPasswordForm(prev => ({ ...prev, new: e.target.value }))}
                      className="w-full bg-[#0b0e14] border border-[#232d42] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30 transition-all pr-8"
                    />
                    <Lock className="w-3.5 h-3.5 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">Confirm Password</label>
                  <div className="relative">
                    <input 
                      type="password" 
                      value={passwordForm.confirm || '••••••••'}
                      onChange={(e) => setPasswordForm(prev => ({ ...prev, confirm: e.target.value }))}
                      className="w-full bg-[#0b0e14] border border-[#232d42] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30 transition-all pr-8"
                    />
                    <Lock className="w-3.5 h-3.5 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </div>
            </div>

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleChangePassword}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-amber-500/40 text-amber-400 bg-amber-500/10 hover:bg-amber-500/20 text-xs font-semibold transition-all cursor-pointer"
            >
              {passwordSaved ? <Check className="w-3.5 h-3.5 text-amber-400" /> : <Lock className="w-3.5 h-3.5" />}
              <span>{passwordSaved ? 'Password Updated!' : 'Change Password'}</span>
            </motion.button>
          </div>

          {/* Preferences (Right) */}
          <div className="space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <h4 className="font-bold text-slate-200 text-xs uppercase tracking-wider flex items-center gap-1.5">
                <Bell className="w-3.5 h-3.5 text-amber-500" /> Preferences
              </h4>

              <div className="space-y-3 text-xs">
                {/* Email Notifications Toggle */}
                <motion.div 
                  whileHover={{ scale: 1.01 }}
                  className="flex items-center justify-between p-3 rounded-xl bg-[#0b0e14] border border-[#1e2638] hover:border-amber-500/30 transition-all"
                >
                  <div>
                    <p className="font-bold text-white">Email Notifications</p>
                    <p className="text-[11px] text-slate-400">Receive updates about jobs and activities</p>
                  </div>
                  <button 
                    type="button"
                    onClick={() => togglePref('emailNotifs', 'Email Notifications')}
                    className={`w-12 h-6 rounded-full transition-colors relative p-1 cursor-pointer flex items-center ${preferences.emailNotifs ? 'bg-amber-500' : 'bg-slate-700'}`}
                  >
                    <motion.div 
                      layout
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      className={`w-4 h-4 rounded-full bg-black shadow-md ${preferences.emailNotifs ? 'ml-6' : 'ml-0'}`} 
                    />
                  </button>
                </motion.div>

                {/* Application Alerts Toggle */}
                <motion.div 
                  whileHover={{ scale: 1.01 }}
                  className="flex items-center justify-between p-3 rounded-xl bg-[#0b0e14] border border-[#1e2638] hover:border-amber-500/30 transition-all"
                >
                  <div>
                    <p className="font-bold text-white">Application Alerts</p>
                    <p className="text-[11px] text-slate-400">Get notified about application status changes</p>
                  </div>
                  <button 
                    type="button"
                    onClick={() => togglePref('appAlerts', 'Application Alerts')}
                    className={`w-12 h-6 rounded-full transition-colors relative p-1 cursor-pointer flex items-center ${preferences.appAlerts ? 'bg-amber-500' : 'bg-slate-700'}`}
                  >
                    <motion.div 
                      layout
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      className={`w-4 h-4 rounded-full bg-black shadow-md ${preferences.appAlerts ? 'ml-6' : 'ml-0'}`} 
                    />
                  </button>
                </motion.div>

                {/* Interview Reminders Toggle */}
                <motion.div 
                  whileHover={{ scale: 1.01 }}
                  className="flex items-center justify-between p-3 rounded-xl bg-[#0b0e14] border border-[#1e2638] hover:border-amber-500/30 transition-all"
                >
                  <div>
                    <p className="font-bold text-white">Interview Reminders</p>
                    <p className="text-[11px] text-slate-400">Receive reminders for upcoming interviews</p>
                  </div>
                  <button 
                    type="button"
                    onClick={() => togglePref('interviewReminders', 'Interview Reminders')}
                    className={`w-12 h-6 rounded-full transition-colors relative p-1 cursor-pointer flex items-center ${preferences.interviewReminders ? 'bg-amber-500' : 'bg-slate-700'}`}
                  >
                    <motion.div 
                      layout
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      className={`w-4 h-4 rounded-full bg-black shadow-md ${preferences.interviewReminders ? 'ml-6' : 'ml-0'}`} 
                    />
                  </button>
                </motion.div>

                {/* Marketing Emails Toggle */}
                <motion.div 
                  whileHover={{ scale: 1.01 }}
                  className="flex items-center justify-between p-3 rounded-xl bg-[#0b0e14] border border-[#1e2638] hover:border-amber-500/30 transition-all"
                >
                  <div>
                    <p className="font-bold text-white">Marketing Emails</p>
                    <p className="text-[11px] text-slate-400">Receive tips and offers from Placement AI</p>
                  </div>
                  <button 
                    type="button"
                    onClick={() => togglePref('marketingEmails', 'Marketing Emails')}
                    className={`w-12 h-6 rounded-full transition-colors relative p-1 cursor-pointer flex items-center ${preferences.marketingEmails ? 'bg-amber-500' : 'bg-slate-700'}`}
                  >
                    <motion.div 
                      layout
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      className={`w-4 h-4 rounded-full bg-black shadow-md ${preferences.marketingEmails ? 'ml-6' : 'ml-0'}`} 
                    />
                  </button>
                </motion.div>
              </div>
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-[#1e2638] flex-wrap gap-3">
              {onResetData && (
                <motion.button 
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    if (showConfirmReset) {
                      onResetData();
                      setShowConfirmReset(false);
                      showToast('App Data Reset to Default', 'info');
                    } else {
                      setShowConfirmReset(true);
                    }
                  }}
                  className={`flex items-center gap-1.5 px-4 py-2.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                    showConfirmReset 
                      ? 'border-red-500 text-white bg-red-600 animate-pulse' 
                      : 'border-red-500/30 text-red-400 hover:bg-red-500/10'
                  }`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{showConfirmReset ? 'Click to Confirm Reset' : 'Reset App Data'}</span>
                </motion.button>
              )}

              <motion.button 
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleSaveAll}
                className="btn-shimmer flex items-center gap-2 px-5 py-2.5 rounded-lg text-black font-bold text-xs shadow-md shadow-amber-500/20 transition-all cursor-pointer ml-auto"
              >
                {savedPrefs ? <Check className="w-4 h-4 text-black" /> : null}
                <span>{savedPrefs ? 'Saved Account & Preferences!' : 'Save Account & Preferences'}</span>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

