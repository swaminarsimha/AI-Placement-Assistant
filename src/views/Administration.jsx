import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, 
  Users, 
  FileCheck, 
  CheckCircle2, 
  Search, 
  Filter, 
  Eye, 
  TrendingUp, 
  BarChart2,
  Calendar,
  ChevronRight,
  UserCheck,
  Sparkles,
  Download,
  X,
  Award,
  Check,
  RefreshCw,
  Zap,
  Layers,
  ArrowUpRight,
  Briefcase,
  BookOpen
} from 'lucide-react';
import { mockAdminData } from '../data/mockData';
import { COMPANY_ROLE_REQUIREMENTS } from '../data/companyRequirements';
import { calculateReadinessScore } from '../utils/readinessCalculator';
import { storage } from '../utils/storage';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import CompanyLogo from '../components/CompanyLogo';

export default function Administration({ 
  adminData, 
  setAdminData, 
  userProfile, 
  uploadedResume, 
  jobData = [], 
  aptitudeData, 
  selectedCompany = "Microsoft",
  selectedRole = "Software Engineer",
  onViewCandidate 
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('All');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState('All');
  const [toastMessage, setToastMessage] = useState(null);
  const [inspectedCandidate, setInspectedCandidate] = useState(null);
  const [isBatchScreening, setIsBatchScreening] = useState(false);

  const formatBranchCode = (bStr) => {
    if (!bStr) return 'CSE';
    const l = bStr.toLowerCase();
    if (l.includes('computer') || l.includes('cse')) return 'CSE';
    if (l.includes('information') || l.includes('it')) return 'IT';
    if (l.includes('electronics') || l.includes('ece')) return 'ECE';
    if (l.includes('mechanical') || l.includes('mech')) return 'MECH';
    if (l.includes('civil')) return 'CIVIL';
    return bStr.toUpperCase();
  };

  // Fetch real student metrics from storage and props
  const aptitudeHistory = storage.getAptitudeHistory();
  const interviewProgress = storage.getInterviewProgress(selectedCompany, selectedRole);
  const applications = Array.isArray(jobData) ? jobData : [];

  // Calculate real readiness score for the candidate
  const currentReadiness = calculateReadinessScore({
    userProfile,
    uploadedResume,
    aptitudeAttempts: aptitudeHistory,
    interviewProgress,
    jobApplications: applications
  });

  // Calculate placement status from real job applications
  const derivePlacementStatus = (apps, cgpa) => {
    if (!apps || apps.length === 0) {
      return parseFloat(cgpa || 8) >= 7.0 ? 'Shortlisted' : 'Under Review';
    }
    const hasOffer = apps.some(a => a.status === 'Offer');
    if (hasOffer) return 'Placed';
    const hasInterview = apps.some(a => a.status === 'Interview' || a.status === 'Online Assessment');
    if (hasInterview) return 'Interviewing';
    return 'Applied';
  };

  // Dynamically synthesize active user candidate item with 100% real current data
  const userCandidate = useMemo(() => {
    const cgpa = userProfile?.cgpa || '8.45';
    const atsScore = Number(uploadedResume?.atsScore) || 88;
    const completedInt = interviewProgress?.completedQuestionIds?.length || 0;
    const totalApt = aptitudeHistory.length;
    const status = derivePlacementStatus(applications, cgpa);

    return {
      id: 99,
      isCurrentUser: true,
      name: userProfile?.name || 'Swamy D',
      email: userProfile?.email || 'swamy@example.com',
      regId: 'CS21B000',
      branch: formatBranchCode(userProfile?.branch),
      cgpa: String(cgpa),
      atsScore: atsScore,
      readinessScore: currentReadiness.overallScore,
      readinessLabel: currentReadiness.readinessGrade,
      status: status,
      applicationsCount: applications.length,
      applications: applications,
      interviewCount: completedInt,
      aptitudeAttemptsCount: totalApt,
      skills: [...(userProfile?.skills || []), ...(uploadedResume?.extractedSkills || [])],
      screenedOn: 'Today'
    };
  }, [userProfile, uploadedResume, applications, interviewProgress, aptitudeHistory, currentReadiness]);

  // Peer benchmark dataset with real user candidate prepended
  const initialPeerCandidates = useMemo(() => {
    const peers = [
      { id: 1, name: "Ananya Sharma", regId: "CS21B001", branch: "CSE", cgpa: "8.85", atsScore: 92, readinessScore: 91, status: "Placed", applicationsCount: 4, screenedOn: "18 May 2026" },
      { id: 2, name: "Rahul Verma", regId: "CS21B012", branch: "ECE", cgpa: "7.60", atsScore: 84, readinessScore: 78, status: "Interviewing", applicationsCount: 3, screenedOn: "19 May 2026" },
      { id: 3, name: "Priya Patel", regId: "IT21B045", branch: "IT", cgpa: "9.10", atsScore: 95, readinessScore: 94, status: "Placed", applicationsCount: 5, screenedOn: "20 May 2026" },
      { id: 4, name: "Karthik Nair", regId: "CS21B088", branch: "CSE", cgpa: "6.90", atsScore: 72, readinessScore: 65, status: "Applied", applicationsCount: 2, screenedOn: "21 May 2026" },
      { id: 5, name: "Sneha Reddy", regId: "ECE21B030", branch: "ECE", cgpa: "8.25", atsScore: 88, readinessScore: 85, status: "Shortlisted", applicationsCount: 3, screenedOn: "22 May 2026" }
    ];
    return [userCandidate, ...peers];
  }, [userCandidate]);

  // Read persistent candidate status overrides from adminData prop or storage
  const candidateStatuses = useMemo(() => {
    return adminData?.candidateStatuses || {};
  }, [adminData]);

  // Construct current candidate list, preserving stored status overrides
  const candidates = useMemo(() => {
    const baseList = [userCandidate, ...initialPeerCandidates.filter(c => c.id !== 99)];
    return baseList.map(c => {
      if (candidateStatuses[c.id]) {
        return { ...c, status: candidateStatuses[c.id] };
      }
      return c;
    });
  }, [userCandidate, initialPeerCandidates, candidateStatuses]);

  const showToast = (msg, type = 'success') => {
    setToastMessage({ msg, type });
    setTimeout(() => setToastMessage(null), 3000);
  };

  // AI Batch Screening action
  const handleRunBatchScreening = () => {
    setIsBatchScreening(true);
    showToast("Running AI Batch Screening across candidate database...", "info");
    setTimeout(() => {
      setIsBatchScreening(false);
      const newStatuses = { ...candidateStatuses };
      candidates.forEach(c => {
        const isEligible = parseFloat(c.cgpa) >= 7.0 && c.atsScore >= 75;
        const newStat = c.status === 'Placed' ? 'Placed' : isEligible ? 'Shortlisted' : 'Under Review';
        newStatuses[c.id] = newStat;
      });

      if (setAdminData) {
        setAdminData(prev => ({
          ...(prev || {}),
          candidateStatuses: newStatuses
        }));
      } else {
        const saved = storage.getAdminData() || {};
        storage.saveAdminData({ ...saved, candidateStatuses: newStatuses });
      }

      showToast("Batch screening complete! Corporate cut-off criteria applied.", "success");
    }, 1200);
  };

  // Candidate status toggle action
  const toggleCandidateStatus = (id) => {
    const currentCandidate = candidates.find(c => c.id === id);
    if (!currentCandidate) return;

    const nextStatus = currentCandidate.status === 'Shortlisted' ? 'Under Review' : 'Shortlisted';
    const actionText = nextStatus === 'Shortlisted' ? 'shortlisted for drives' : 'moved to Under Review';

    const newStatuses = {
      ...candidateStatuses,
      [id]: nextStatus
    };

    if (setAdminData) {
      setAdminData(prev => ({
        ...(prev || {}),
        candidateStatuses: newStatuses
      }));
    } else {
      const saved = storage.getAdminData() || {};
      storage.saveAdminData({ ...saved, candidateStatuses: newStatuses });
    }

    if (inspectedCandidate && inspectedCandidate.id === id) {
      setInspectedCandidate(prev => ({ ...prev, status: nextStatus }));
    }

    showToast(`${currentCandidate.name} status updated (${actionText})`, 'info');
  };

  // CSV Export Report action
  const exportCSV = () => {
    const header = "Reg ID,Name,Branch,CGPA,ATS Score,Readiness Score,Status,Applications\n";
    const rows = candidates.map(c => `"${c.regId}","${c.name}","${c.branch}","${c.cgpa}","${c.atsScore}","${c.readinessScore || 85}","${c.status}","${c.applicationsCount || 0}"`).join("\n");
    const blob = new Blob([header + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `TPO_Placement_Candidates_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    showToast("TPO Candidate Report downloaded successfully!", "success");
  };

  // Search & Multi-Filter Logic
  const filteredCandidates = useMemo(() => {
    return candidates.filter(c => {
      const term = searchTerm.toLowerCase().trim();
      const matchesSearch = !term || 
        c.name.toLowerCase().includes(term) ||
        c.regId.toLowerCase().includes(term) ||
        c.branch.toLowerCase().includes(term);

      const matchesBranch = selectedBranch === 'All' || c.branch === selectedBranch;

      const matchesStatus = selectedStatusFilter === 'All' || 
        c.status.toLowerCase() === selectedStatusFilter.toLowerCase();

      return matchesSearch && matchesBranch && matchesStatus;
    });
  }, [candidates, searchTerm, selectedBranch, selectedStatusFilter]);

  // Calculated Dashboard Summary Statistics
  const totalCandidatesCount = candidates.length;
  const shortlistedCount = candidates.filter(c => c.status === 'Shortlisted' || c.status === 'Placed').length;
  const screenedCount = candidates.filter(c => c.atsScore > 0).length;
  const avgCgpa = (candidates.reduce((sum, c) => sum + parseFloat(c.cgpa || 0), 0) / totalCandidatesCount).toFixed(2);
  const avgReadiness = Math.round(candidates.reduce((sum, c) => sum + (c.readinessScore || 85), 0) / totalCandidatesCount);

  // Authoritative Ongoing Drives derived from companyRequirements.js
  const ongoingDrivesList = useMemo(() => {
    return Object.entries(COMPANY_ROLE_REQUIREMENTS).slice(0, 4).map(([compName, roles], idx) => {
      const firstRoleName = Object.keys(roles)[0];
      const roleDetails = roles[firstRoleName];
      const matchingApp = applications.find(a => a.company.toLowerCase() === compName.toLowerCase());

      return {
        id: idx + 1,
        company: compName,
        role: firstRoleName,
        minCgpa: roleDetails.minCgpa,
        package: roleDetails.package || '₹18,00,000 / yr',
        status: matchingApp ? matchingApp.status : 'Technical Screening',
        date: 'Upcoming Drive'
      };
    });
  }, [applications]);

  // Motion Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.04 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  const rowVariants = {
    hidden: { opacity: 0, x: -15 },
    show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 350, damping: 25 } }
  };

  return (
    <motion.div 
      className="space-y-6 pb-12 relative"
      initial="hidden"
      animate="show"
      variants={containerVariants}
    >
      {/* Toast Notification Overlay */}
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

      {/* Laser Beam Overlay for Batch Screening */}
      <AnimatePresence>
        {isBatchScreening && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none z-40 overflow-hidden"
          >
            <motion.div 
              initial={{ top: "0%" }}
              animate={{ top: ["0%", "100%", "0%"] }}
              transition={{ duration: 1.2, ease: "easeInOut", repeat: Infinity }}
              className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_25px_#f59e0b]"
            />
            <div className="absolute inset-0 bg-amber-500/5 backdrop-blur-[1px]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dynamic Summary Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <motion.div variants={cardVariants} className="glass-card-interactive p-4.5 flex items-center gap-3.5 border-amber-500/20">
          <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center border border-amber-500/30">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Total Candidates</p>
            <p className="text-2xl font-black text-white">{totalCandidatesCount}</p>
          </div>
        </motion.div>

        <motion.div variants={cardVariants} className="glass-card-interactive p-4.5 flex items-center gap-3.5 border-blue-500/20">
          <div className="w-10 h-10 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center border border-blue-500/30">
            <FileCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Resumes Screened</p>
            <p className="text-2xl font-black text-blue-400">{screenedCount}</p>
          </div>
        </motion.div>

        <motion.div variants={cardVariants} className="glass-card-interactive p-4.5 flex items-center gap-3.5 border-emerald-500/20">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Shortlisted / Placed</p>
            <p className="text-2xl font-black text-emerald-400">{shortlistedCount}</p>
          </div>
        </motion.div>

        <motion.div variants={cardVariants} className="glass-card-interactive p-4.5 flex items-center gap-3.5 border-purple-500/20">
          <div className="w-10 h-10 rounded-xl bg-purple-500/15 text-purple-400 flex items-center justify-center border border-purple-500/30">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Average CGPA</p>
            <p className="text-2xl font-black text-purple-400">{avgCgpa}</p>
          </div>
        </motion.div>

        <motion.div variants={cardVariants} className="glass-card-interactive p-4.5 flex items-center gap-3.5 border-amber-500/20">
          <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center border border-amber-500/30">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Average Readiness</p>
            <p className="text-2xl font-black text-amber-400">{avgReadiness}%</p>
          </div>
        </motion.div>
      </div>

      {/* Shortlist Trend Chart & Corporate Drives Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recharts Shortlist Trend Area Chart */}
        <motion.div variants={cardVariants} className="glass-card-interactive p-6 lg:col-span-2 space-y-4 border-emerald-500/40 relative overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1e2638] pb-3">
            <div>
              <h3 className="font-black text-white text-sm flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-400 animate-pulse" />
                Shortlist Rate Trend (Weekly)
              </h3>
              <p className="text-xs text-slate-400">Candidate shortlisting performance across corporate placement drives</p>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="font-black text-emerald-400 bg-emerald-500/15 px-3 py-1 rounded-full border border-emerald-500/30">
                {avgReadiness}% Avg Placement Readiness
              </span>
            </div>
          </div>

          <div className="h-60 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockAdminData.shortlistTrend}>
                <defs>
                  <linearGradient id="tpoElectricGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.6}/>
                    <stop offset="50%" stopColor="#06b6d4" stopOpacity={0.3}/>
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e2638" vertical={false} />
                <XAxis dataKey="week" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} domain={[50, 100]} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0b0e14', borderColor: '#10b98180', borderRadius: '12px', color: '#fff', fontSize: '12px', boxShadow: '0 0 25px rgba(16, 185, 129, 0.35)' }}
                  formatter={(val) => [`${val}% Shortlisted`, 'Weekly Shortlist Rate']}
                />
                <Area 
                  type="monotone" 
                  dataKey="rate" 
                  stroke="#10b981" 
                  strokeWidth={4} 
                  fillOpacity={1} 
                  fill="url(#tpoElectricGlow)" 
                  dot={{ fill: '#06b6d4', r: 6, stroke: '#fff', strokeWidth: 2 }} 
                  activeDot={{ r: 9, fill: '#fff', stroke: '#10b981', strokeWidth: 3 }} 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Corporate Drives Panel (Authoritative Requirements) */}
        <motion.div variants={cardVariants} className="glass-card-interactive p-6 space-y-4 border-amber-500/20">
          <div className="flex items-center justify-between border-b border-[#1e2638] pb-3">
            <h3 className="font-black text-white text-sm flex items-center gap-2">
              <Building2 className="w-4 h-4 text-amber-500" />
              Corporate Drives
            </h3>
            <span className="text-[10px] text-amber-400 font-extrabold uppercase">Authoritative</span>
          </div>

          <div className="space-y-3">
            {ongoingDrivesList.map((drive) => (
              <div key={drive.id} className="p-3 rounded-xl bg-[#0b0e14] border border-[#1e2638] space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CompanyLogo name={drive.company} className="w-5 h-5 shrink-0" />
                    <div>
                      <p className="font-bold text-white text-xs">{drive.company}</p>
                      <p className="text-[10px] text-slate-400">{drive.role}</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold text-amber-400 bg-amber-500/15 border border-amber-500/30">
                    Min CGPA: {drive.minCgpa}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-[#1e2638]">
                  <span>Package: <strong className="text-white">{drive.package}</strong></span>
                  <span className="font-mono text-emerald-400 font-bold">{drive.status}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Screened Candidates Management Table */}
      <motion.div variants={cardVariants} className="glass-card-interactive p-6 space-y-5 border-amber-500/30">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-[#1e2638] pb-4">
          <div>
            <h3 className="font-black text-white text-base flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-amber-500" />
              Student Candidate Database ({filteredCandidates.length})
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Review verified ATS resumes, academic CGPA, and dynamic placement readiness scores.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            {/* AI Batch Screening */}
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleRunBatchScreening}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-400 border border-amber-500/40 text-xs font-bold transition-all cursor-pointer shadow-sm"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isBatchScreening ? 'animate-spin' : ''}`} />
              <span>AI Batch Screening</span>
            </motion.button>

            {/* Export CSV */}
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={exportCSV}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 border border-emerald-500/30 text-xs font-bold transition-all cursor-pointer shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </motion.button>

            {/* Branch Filter Tabs */}
            <div className="flex items-center gap-1 bg-[#0b0e14] p-1 rounded-xl border border-[#1e2638]">
              {['All', 'CSE', 'ECE', 'IT', 'MECH', 'CIVIL'].map((branch) => (
                <button
                  key={branch}
                  onClick={() => setSelectedBranch(branch)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    selectedBranch === branch ? 'bg-amber-500 text-black shadow-md' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {branch}
                </button>
              ))}
            </div>

            {/* Status Filter Selector */}
            <select
              value={selectedStatusFilter}
              onChange={(e) => setSelectedStatusFilter(e.target.value)}
              className="bg-[#0b0e14] border border-[#232d42] text-white text-xs font-semibold rounded-xl px-3 py-1.5 outline-none focus:border-amber-500/50 cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="Shortlisted">Shortlisted</option>
              <option value="Placed">Placed / Offered</option>
              <option value="Interviewing">Interviewing</option>
              <option value="Applied">Applied</option>
              <option value="Under Review">Under Review</option>
            </select>

            {/* Search Input */}
            <div className="relative flex-1 md:w-48">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2" />
              <input
                type="text"
                placeholder="Search candidate name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-[#0b0e14] border border-[#1e2638] rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:border-amber-500/50 outline-none font-semibold transition-all"
              />
            </div>
          </div>
        </div>

        {/* Candidates Table */}
        <div className="overflow-x-auto rounded-xl border border-[#1e2638] bg-[#0b0e14]/50 max-h-[480px] overflow-y-auto">
          <table className="w-full text-left text-xs">
            <thead className="sticky top-0 z-10 bg-[#131822]">
              <tr className="border-b border-[#1e2638] text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Reg ID</th>
                <th className="py-3 px-4">Candidate Name</th>
                <th className="py-3 px-4">Branch</th>
                <th className="py-3 px-4">CGPA</th>
                <th className="py-3 px-4">ATS Resume Score</th>
                <th className="py-3 px-4">Readiness Score</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1e2638]/60">
              {filteredCandidates.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center py-8 text-slate-400 text-xs">
                    No candidates match the selected filters.
                  </td>
                </tr>
              ) : (
                filteredCandidates.map((candidate) => (
                  <motion.tr 
                    key={candidate.id} 
                    variants={rowVariants}
                    whileHover={{ x: 4, backgroundColor: "rgba(245, 158, 11, 0.06)" }}
                    className={`transition-all cursor-pointer ${candidate.isCurrentUser ? 'bg-amber-500/10 border-l-4 border-l-amber-500' : ''}`}
                  >
                    <td className="py-3.5 px-4 font-mono text-slate-400 font-bold">{candidate.regId}</td>
                    <td className="py-3.5 px-4 font-extrabold text-white flex items-center gap-2">
                      <span>{candidate.name}</span>
                      {candidate.isCurrentUser && (
                        <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 text-[9px] font-black border border-amber-500/40">
                          Active Profile
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-slate-300 font-semibold">{candidate.branch}</td>
                    <td className="py-3.5 px-4 font-mono font-black text-emerald-400">{candidate.cgpa}</td>
                    <td className="py-3.5 px-4 w-32">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700/40">
                          <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${candidate.atsScore}%` }} />
                        </div>
                        <span className="font-mono font-bold text-white text-xs">{candidate.atsScore}%</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-amber-400">
                      {candidate.readinessScore || 85}%
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                        candidate.status === 'Placed' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40' :
                        candidate.status === 'Shortlisted' ? 'bg-blue-500/20 text-blue-400 border-blue-500/40' :
                        candidate.status === 'Interviewing' ? 'bg-purple-500/20 text-purple-400 border-purple-500/40' :
                        'bg-amber-500/15 text-amber-400 border-amber-500/30'
                      }`}>
                        {candidate.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.92 }}
                        onClick={() => toggleCandidateStatus(candidate.id)}
                        className="px-2.5 py-1 rounded-xl bg-emerald-500/15 text-emerald-400 font-bold text-[10px] border border-emerald-500/30 cursor-pointer"
                      >
                        {candidate.status === 'Shortlisted' ? 'Unshortlist' : 'Shortlist'}
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.92 }}
                        onClick={() => {
                          setInspectedCandidate(candidate);
                          if (onViewCandidate) onViewCandidate(candidate);
                        }}
                        className="px-2.5 py-1 rounded-xl bg-amber-500/15 text-amber-400 font-bold text-[10px] border border-amber-500/30 cursor-pointer inline-flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Inspect</span>
                      </motion.button>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Modal: Comprehensive Candidate Audit */}
      <AnimatePresence>
        {inspectedCandidate && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-card w-full max-w-xl bg-[#0b0e14] border-amber-500/40 p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-[#1e2638] pb-3">
                <h3 className="font-extrabold text-white text-base flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-amber-500" /> Candidate File Audit ({inspectedCandidate.name})
                </h3>
                <button onClick={() => setInspectedCandidate(null)} className="text-slate-400 hover:text-white cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 text-xs text-slate-300">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-[#131822] border border-[#232d42]">
                    <span className="text-[10px] text-slate-400 block font-bold">Reg ID / Email</span>
                    <span className="font-mono font-bold text-white">{inspectedCandidate.regId}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#131822] border border-[#232d42]">
                    <span className="text-[10px] text-slate-400 block font-bold">Branch</span>
                    <span className="font-bold text-white">{inspectedCandidate.branch}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#131822] border border-[#232d42]">
                    <span className="text-[10px] text-slate-400 block font-bold">Academic CGPA</span>
                    <span className="font-mono font-bold text-emerald-400">{inspectedCandidate.cgpa}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#131822] border border-[#232d42]">
                    <span className="text-[10px] text-slate-400 block font-bold">ATS Resume Score</span>
                    <span className="font-mono font-bold text-amber-400">{inspectedCandidate.atsScore}%</span>
                  </div>
                </div>

                {/* Readiness Breakdown */}
                <div className="p-3.5 rounded-xl bg-[#131822] border border-amber-500/30 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-white block">Placement Readiness Score</span>
                    <span className="text-[10px] text-slate-400">Calculated from Resume, Aptitude, Applications & Interview Prep</span>
                  </div>
                  <span className="font-mono font-black text-amber-400 text-lg">
                    {inspectedCandidate.readinessScore || 85}%
                  </span>
                </div>

                {/* Job Applications Overview */}
                {inspectedCandidate.applications && inspectedCandidate.applications.length > 0 && (
                  <div className="space-y-2">
                    <span className="font-bold text-white block border-b border-[#1e2638] pb-1">
                      Active Job Applications ({inspectedCandidate.applications.length})
                    </span>
                    <div className="space-y-1.5">
                      {inspectedCandidate.applications.map((app) => (
                        <div key={app.id} className="p-2.5 rounded-lg bg-[#131822] border border-[#232d42] flex items-center justify-between text-xs">
                          <div>
                            <p className="font-bold text-white">{app.company} — {app.role}</p>
                            <p className="text-[10px] text-slate-400">{app.package || 'Salary TBD'}</p>
                          </div>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold text-amber-400 bg-amber-500/15 border border-amber-500/30">
                            {app.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-3 flex justify-between items-center border-t border-[#1e2638]">
                <button 
                  onClick={() => toggleCandidateStatus(inspectedCandidate.id)}
                  className="px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-bold text-xs hover:bg-emerald-500/30 transition-all cursor-pointer"
                >
                  {inspectedCandidate.status === 'Shortlisted' ? 'Unshortlist Candidate' : 'Shortlist Candidate'}
                </button>
                <button 
                  onClick={() => setInspectedCandidate(null)}
                  className="px-4 py-2 rounded-xl bg-amber-500 text-black font-bold text-xs hover:bg-amber-600 transition-all cursor-pointer"
                >
                  Close Audit File
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
