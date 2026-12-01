import React from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Briefcase, 
  TrendingUp, 
  CheckCircle2, 
  ChevronRight, 
  Calendar, 
  Sparkles,
  Award,
  Clock,
  Building2
} from 'lucide-react';
import { mockUserData } from '../data/mockData';
import CompanyLogo from '../components/CompanyLogo';

import { evaluateCompanyMatch } from '../utils/companyEvaluator';

import { storage } from '../utils/storage';
import { calculateReadinessScore } from '../utils/readinessCalculator';

export default function Overview({ 
  userProfile: propUserProfile, 
  uploadedResume, 
  selectedCompany,
  selectedRole,
  jobData, 
  aptitudeData,
  adminData,
  activityLog = [],
  onNavigate
}) {
  const userProfile = (propUserProfile && typeof propUserProfile === 'object') ? propUserProfile : {};
  const safeName = (typeof userProfile?.name === 'string' && userProfile.name.trim()) ? userProfile.name : 'Candidate';
  const firstName = safeName.split(' ')[0] || 'Candidate';

  // Evaluate target company match dynamically if selectedCompany & selectedRole are present
  const targetEval = (selectedCompany && selectedRole) 
    ? evaluateCompanyMatch(selectedCompany, selectedRole, userProfile, uploadedResume)
    : null;

  // Fetch actual interview progress for selected company and role
  const interviewProg = storage.getInterviewProgress(selectedCompany || 'Microsoft', selectedRole || 'Software Engineer');
  const completedInterviewCount = (interviewProg.completedQuestionIds && Array.isArray(interviewProg.completedQuestionIds))
    ? interviewProg.completedQuestionIds.length
    : 0;

  const jobList = Array.isArray(jobData) 
    ? jobData 
    : [
        ...(jobData?.wishlist || []),
        ...(jobData?.applied || []),
        ...(jobData?.interviewing || []),
        ...(jobData?.offered || [])
      ];

  const totalApps = jobList.length;
  const aptitudeHistory = storage.getAptitudeHistory();

  // Single authoritative readiness calculation
  const readinessCalc = calculateReadinessScore({
    userProfile,
    uploadedResume,
    aptitudeAttempts: aptitudeHistory,
    interviewProgress: interviewProg,
    jobApplications: jobList
  });
  const readinessScore = readinessCalc.overallScore;

  const atsScore = Number(uploadedResume?.atsScore) || 0;
  const atsBadge = uploadedResume
    ? (uploadedResume.scoreBadge || (atsScore >= 90 ? "Exceptional" : atsScore >= 80 ? "Great" : "Good"))
    : "Not Uploaded";

  const upcomingDeadlines = jobList
    .filter(j => j.deadline || j.interviewDate)
    .sort((a, b) => new Date(a.deadline || a.interviewDate) - new Date(b.deadline || b.interviewDate));

  const getActivityIcon = (type) => {
    switch (type) {
      case 'resume':
        return { icon: <CheckCircle2 className="w-4 h-4 text-emerald-400" />, bg: 'bg-emerald-500/15' };
      case 'aptitude':
        return { icon: <Award className="w-4 h-4 text-blue-400" />, bg: 'bg-blue-500/15' };
      case 'interview':
        return { icon: <FileText className="w-4 h-4 text-amber-400" />, bg: 'bg-amber-500/15' };
      case 'skill':
        return { icon: <TrendingUp className="w-4 h-4 text-purple-400" />, bg: 'bg-purple-500/15' };
      case 'profile':
        return { icon: <Sparkles className="w-4 h-4 text-cyan-400" />, bg: 'bg-cyan-500/15' };
      default:
        return { icon: <Briefcase className="w-4 h-4 text-amber-400" />, bg: 'bg-amber-500/15' };
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6 pb-12 relative z-10"
    >
      {/* Welcome Greeting */}
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            Good Evening, {firstName}! 👋
          </h2>
          <p className="text-xs text-slate-400 mt-1 font-normal">
            Let's continue your placement journey.
          </p>
        </div>
        {targetEval ? (
          <div className="px-3.5 py-1.5 rounded-xl bg-[#131822] border border-amber-500/30 flex items-center gap-2.5 text-xs text-slate-300">
            <Building2 className="w-4 h-4 text-amber-400" />
            <span>Target: <strong className="text-white">{targetEval.companyName} ({targetEval.roleName})</strong></span>
            <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-extrabold">{targetEval.matchPercentage}% Match</span>
          </div>
        ) : (
          <div className="px-3.5 py-1.5 rounded-xl bg-[#131822] border border-slate-700 text-xs text-slate-400">
            No company selected
          </div>
        )}
      </motion.div>

      {/* Top 3 Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Placement Readiness Score with Cyber Blue Neon Effects */}
        <motion.div 
          variants={itemVariants}
          whileHover={{ y: -8, scale: 1.03 }}
          onClick={() => onNavigate && onNavigate('skill-gap')}
          className="glass-card-interactive p-6 flex flex-col items-center justify-between text-center relative border-blue-500/60 shadow-[0_0_30px_rgba(59,130,246,0.3)] cursor-pointer group overflow-hidden"
        >
          {/* Ambient Blue Neon Backdrop Glow */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/20 via-cyan-500/15 to-transparent blur-2xl animate-pulse pointer-events-none" />

          <div className="w-full flex items-center justify-between relative z-10">
            <span className="text-xs font-black text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" />
              Placement Readiness Score
            </span>
            <span 
              className="w-4 h-4 rounded-full border border-cyan-500/40 text-[10px] text-cyan-300 inline-flex items-center justify-center cursor-help hover:bg-cyan-500/20" 
              title="Calculated from ATS resume rating, Aptitude practice accuracy, and Interview preparation score"
            >
              i
            </span>
          </div>

          {/* Cyber Blue Neon Radar Scanner Gauge */}
          <div className="relative my-3 w-40 h-40 flex items-center justify-center relative z-10">
            {/* Outer Spinning Cyan HUD Ticks */}
            <svg className="absolute inset-0 w-full h-full transform animate-[spin_8s_linear_infinite] text-cyan-400/50" viewBox="0 0 100 100">
              <polygon points="50,2 93,24 93,76 50,98 7,76 7,24" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 8" fill="none" />
            </svg>

            {/* Inner Counter-Spinning Neon Blue Dashed Ring */}
            <svg className="absolute inset-2 w-[calc(100%-16px)] h-[calc(100%-16px)] transform animate-[spin_12s_linear_infinite_reverse] text-blue-400/50" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="1.8" strokeDasharray="6 10" fill="none" />
            </svg>

            {/* Main Cyber Blue Neon Multi-Stop SVG Arc */}
            <svg className="w-full h-full transform -rotate-90 p-2" viewBox="0 0 36 36">
              <defs>
                <linearGradient id="readinessBlueNeonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="50%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#6366f1" />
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
                animate={{ strokeDasharray: `${readinessScore}, 100` }}
                transition={{ duration: 1.8, ease: "easeOut" }}
                stroke="url(#readinessBlueNeonGrad)"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
                className="drop-shadow-[0_0_20px_rgba(59,130,246,0.95)]"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <motion.span 
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 350 }}
                className="text-3xl font-black score-blue-neon animate-score-beat tracking-tight drop-shadow-lg"
              >
                {readinessScore}%
              </motion.span>
              <span className="text-[10px] font-black text-cyan-300 mt-0.5 px-2.5 py-0.5 rounded-full bg-blue-500/20 border border-blue-500/40 pulse-ring-blue">
                {readinessScore >= 90 ? 'Exceptional' : readinessScore >= 75 ? 'Excellent' : 'Good'}
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-300 font-extrabold group-hover:text-cyan-300 transition-colors relative z-10">
            You are placement ready! 🚀 <span className="text-[10px] text-cyan-400 font-semibold block mt-0.5">Click to view Skill Gap Roadmap</span>
          </p>
        </motion.div>

        {/* Card 2: Current Resume Score with Electric Blue Neon Style */}
        <motion.div 
          variants={itemVariants}
          whileHover={{ y: -6, scale: 1.02 }}
          onClick={() => onNavigate && onNavigate('resume-analyzer')}
          className="glass-card-interactive p-6 flex flex-col justify-between space-y-4 border-blue-500/50 shadow-[0_0_25px_rgba(59,130,246,0.25)] cursor-pointer group relative overflow-hidden"
        >
          {/* Ambient Blue Neon Backdrop Glow */}
          <div className="absolute inset-0 rounded-2xl bg-blue-500/10 blur-xl animate-pulse pointer-events-none" />

          <div className="w-full flex items-center justify-between relative z-10">
            <span className="text-xs font-black text-blue-400 uppercase tracking-wider flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-blue-400" />
              Current Resume Score
            </span>
            <span className="text-[10px] font-mono font-bold text-blue-300 bg-blue-500/20 px-2 py-0.5 rounded-full border border-blue-500/40">
              ATS Parsed
            </span>
          </div>

          <div className="my-1 space-y-2 relative z-10">
            <div className="flex items-baseline justify-between">
              <div className="flex items-baseline gap-1.5">
                <span className="text-4xl font-black score-blue-neon animate-score-beat tracking-tight">{atsScore}</span>
                <span className="text-xs font-extrabold text-blue-300/70">/ 100</span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-black text-blue-300 bg-blue-500/20 border border-blue-500/40 pulse-ring-blue">
                {atsBadge}
              </span>
            </div>

            {/* Animated Electric Blue Neon ATS Meter Bar */}
            <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-blue-500/30">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${atsScore}%` }}
                transition={{ duration: 1.6, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-blue-600 via-cyan-400 to-indigo-500 rounded-full shadow-[0_0_16px_rgba(59,130,246,0.9)]" 
              />
            </div>
          </div>

          <motion.button 
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={(e) => {
              e.stopPropagation();
              if (onNavigate) onNavigate('resume-analyzer');
            }}
            className="btn-shimmer w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-black font-extrabold text-xs shadow-lg transition-all cursor-pointer relative z-10"
          >
            <span>View Resume Analysis</span>
            <ChevronRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>

        {/* Card 3: Upcoming Deadlines */}
        <motion.div 
          variants={itemVariants}
          whileHover={{ y: -5, scale: 1.01 }}
          className="glass-card p-6 flex flex-col justify-between space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-amber-500" />
              Upcoming Deadlines
            </span>
            <button className="text-[11px] text-slate-400 hover:text-amber-400">View All</button>
          </div>

          <div className="space-y-2.5 text-xs">
            {upcomingDeadlines.length === 0 ? (
              <div className="p-4 rounded-xl bg-[#0b0e14] border border-[#1e2638] text-center text-slate-400 text-xs">
                No upcoming deadlines.
              </div>
            ) : (
              upcomingDeadlines.slice(0, 3).map((job) => {
                const targetDate = job.deadline || job.interviewDate;
                const diffDays = Math.ceil((new Date(targetDate) - new Date()) / (1000 * 60 * 60 * 24));
                const daysText = diffDays > 0 ? `In ${diffDays} days` : diffDays === 0 ? 'Today' : 'Expired';

                return (
                  <div key={job.id} className="flex items-center justify-between p-2.5 rounded-lg bg-[#0b0e14] border border-[#1e2638]">
                    <div className="flex items-center gap-2.5">
                      <CompanyLogo name={job.company} className="w-5 h-5 shrink-0" />
                      <div>
                        <p className="font-semibold text-white">{job.company} - {job.role}</p>
                        <p className="text-[10px] text-slate-400">{job.status} ({job.deadline ? 'Deadline' : 'Interview'})</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[11px] text-slate-300 font-medium">{targetDate}</p>
                      <p className={`text-[10px] font-bold ${diffDays < 0 ? 'text-red-400' : 'text-amber-400'}`}>{daysText}</p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </motion.div>
      </div>

      {/* Middle Stats Row (4 Metric Cards with Framer Motion) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div 
          variants={itemVariants}
          whileHover={{ y: -6, scale: 1.02 }}
          className="glass-card-interactive p-5 flex items-center gap-4 border-amber-500/30"
        >
          <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/20 shadow-md">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-white shimmer-text-animated">{atsScore}</p>
            <p className="text-xs text-slate-400 font-medium">Current Resume ATS</p>
            <p className="text-[10px] font-bold text-emerald-400 flex items-center gap-1 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              {atsBadge}
            </p>
          </div>
        </motion.div>

        <motion.div 
          variants={itemVariants}
          whileHover={{ y: -6, scale: 1.02 }}
          className="glass-card-interactive p-5 flex items-center gap-4 border-blue-500/30"
        >
          <div className="w-11 h-11 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0 border border-blue-500/20 shadow-md">
            <Briefcase className="w-5 h-5" />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-white">{totalApps}</p>
            <p className="text-xs text-slate-400 font-medium">Job Applications</p>
            <p className="text-[10px] font-bold text-blue-400 flex items-center gap-1 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
              {completedInterviewCount > 0 ? `${completedInterviewCount} Prep Qs Completed` : '0 questions completed'}
            </p>
          </div>
        </motion.div>

        <motion.div 
          variants={itemVariants}
          whileHover={{ y: -6, scale: 1.02 }}
          className="glass-card-interactive p-5 flex items-center gap-4 border-emerald-500/30"
        >
          <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20 shadow-md">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-white">{aptitudeData?.testsTaken === 0 ? 0 : (aptitudeData?.avgScore || 0)}%</p>
            <p className="text-xs text-slate-400 font-medium">Avg. Aptitude Score</p>
            <p className="text-[10px] font-bold text-emerald-400 flex items-center gap-1 mt-0.5">
              <Sparkles className="w-3 h-3 text-emerald-400" />
              Verified Accuracy
            </p>
          </div>
        </motion.div>

        <motion.div 
          variants={itemVariants}
          whileHover={{ y: -6, scale: 1.02 }}
          className="glass-card-interactive p-5 flex items-center gap-4 border-purple-500/30"
        >
          <div className="w-11 h-11 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center shrink-0 border border-purple-500/20 shadow-md">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-white">{aptitudeData?.testsTaken ?? 0}</p>
            <p className="text-xs text-slate-400 font-medium">Aptitude Tests Taken</p>
            <p className="text-[10px] font-bold text-purple-400 flex items-center gap-1 mt-0.5">
              Best: {aptitudeData?.bestScore ?? 0}%
            </p>
          </div>
        </motion.div>
      </div>

      {/* Bottom Grid: Recent Activity Left + Recent Activity Feed Right */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity Card */}
        <motion.div variants={itemVariants} className="glass-card p-6 space-y-4 border-amber-500/20">
          <div className="flex items-center justify-between border-b border-[#1e2638] pb-3">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              Recent Activity
            </h3>
            <button className="text-[11px] text-amber-400 font-bold hover:underline">View All</button>
          </div>

          <div className="space-y-3 text-xs">
            {activityLog.length === 0 ? (
              <p className="text-slate-400 py-4 text-center">No recent activities recorded yet.</p>
            ) : (
              activityLog.slice(0, 5).map((item, idx) => {
                const { icon, bg } = getActivityIcon(item.type);
                return (
                  <motion.div 
                    key={item.id || idx}
                    whileHover={{ x: 6, scale: 1.01 }}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#0b0e14]/70 border border-[#1e2638] hover:border-amber-500/40 transition-all shadow-sm cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      {item.logo ? (
                        <CompanyLogo name={item.logo} className="w-8 h-8 shrink-0" />
                      ) : (
                        <div className={`w-8 h-8 rounded-xl ${bg} flex items-center justify-center shrink-0 border border-slate-700/50`}>
                          {icon}
                        </div>
                      )}
                      <div>
                        <p className="font-bold text-white leading-tight">{item.title}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5">{item.subtitle}</p>
                      </div>
                    </div>
                    <div className="text-right shrink-0 flex items-center gap-2">
                      {item.isLive && <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />}
                      <span className="text-[11px] font-semibold text-slate-400">{item.time || item.date}</span>
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>
        </motion.div>

        {/* Recent Activity Feed Card */}
        <motion.div variants={itemVariants} className="glass-card p-6 space-y-4 border-amber-500/20">
          <div className="flex items-center justify-between border-b border-[#1e2638] pb-3">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-500" />
              Recent Activity Feed
            </h3>
            <button className="text-[11px] text-amber-400 font-bold hover:underline">View All</button>
          </div>

          <div className="space-y-3 text-xs">
            {activityLog.length === 0 ? (
              <p className="text-slate-400 py-4 text-center">No feed items available.</p>
            ) : (
              activityLog.slice(0, 5).map((item, idx) => {
                const { icon, bg } = getActivityIcon(item.type);
                return (
                  <motion.div 
                    key={item.id ? `feed-${item.id}` : `feed-${idx}`}
                    whileHover={{ x: 6, scale: 1.01 }}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#0b0e14]/70 border border-[#1e2638] hover:border-amber-500/40 transition-all shadow-sm cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      {item.logo ? (
                        <CompanyLogo name={item.logo} className="w-8 h-8 shrink-0" />
                      ) : (
                        <div className={`w-8 h-8 rounded-xl ${bg} flex items-center justify-center shrink-0 border border-slate-700/50`}>
                          {icon}
                        </div>
                      )}
                      <div>
                        <p className="font-bold text-white leading-tight">{item.title}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5">{item.subtitle}</p>
                      </div>
                    </div>
                    <div className="text-right shrink-0 flex items-center gap-2">
                      {item.isLive && <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />}
                      <span className="text-[11px] font-semibold text-slate-400">{item.time || item.date}</span>
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
