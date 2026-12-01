import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  RefreshCw, 
  ExternalLink, 
  CheckCircle2, 
  AlertCircle, 
  XCircle, 
  Calendar, 
  ChevronRight, 
  Lightbulb, 
  Sparkles,
  Zap,
  Check,
  X,
  ListTree,
  LayoutGrid,
  Clock,
  Award,
  BookOpen,
  SlidersHorizontal,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { evaluateCompanyMatch } from '../utils/companyEvaluator';
import { mockCompaniesList } from '../data/mockData';

/**
 * Mapping of skills to authoritative learning resource URLs
 */
const RESOURCE_LINKS = {
  "Data Structures & Algorithms": { name: "LeetCode & GeeksforGeeks", source: "LeetCode", url: "https://leetcode.com/problemset/all/" },
  "Object Oriented Programming (Java/C++)": { name: "Java OOP Documentation", source: "Oracle Docs", url: "https://docs.oracle.com/en/java/" },
  "System Design Basics": { name: "System Design Primer", source: "GitHub Guide", url: "https://github.com/donnemartin/system-design-primer" },
  "SQL & Relational Databases": { name: "SQLBolt Interactive Lessons", source: "SQLBolt", url: "https://sqlbolt.com/" },
  "REST APIs & Web Services": { name: "MDN Web APIs Guide", source: "MDN Docs", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/REST" },
  "Git & Version Control": { name: "Git Official Documentation", source: "Git Docs", url: "https://git-scm.com/doc" },
  "Docker & Containerization": { name: "Docker Get Started Guide", source: "Docker Docs", url: "https://docs.docker.com/get-started/" },
  "Azure / Cloud Fundamentals": { name: "Microsoft Learn Azure", source: "Microsoft Learn", url: "https://learn.microsoft.com/en-us/azure/" },
  "AWS / Cloud Services": { name: "AWS Cloud Practitioner", source: "AWS Docs", url: "https://aws.amazon.com/getting-started/" },
  "JavaScript": { name: "MDN JavaScript Reference", source: "MDN Docs", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  "React": { name: "React Official Documentation", source: "React.dev", url: "https://react.dev/" },
  "HTML & CSS": { name: "MDN HTML & CSS Guide", source: "MDN Docs", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
  "TypeScript": { name: "TypeScript Handbook", source: "TypeScriptLang", url: "https://www.typescriptlang.org/docs/" },
  "Python": { name: "Python Official Tutorial", source: "Python.org", url: "https://docs.python.org/3/tutorial/" },
  "Power BI / Data Visualization": { name: "Power BI Learning Path", source: "Microsoft Learn", url: "https://learn.microsoft.com/en-us/power-bi/" },
  "Statistics & Probability": { name: "Khan Academy Statistics", source: "Khan Academy", url: "https://www.khanacademy.org/math/statistics-probability" },
  "Excel & Data Manipulation": { name: "Excel Functions Guide", source: "Microsoft Support", url: "https://support.microsoft.com/en-us/excel" },
  "C++": { name: "C++ Reference Guide", source: "cppreference", url: "https://en.cppreference.com/" },
  "Java": { name: "Java SE Tutorials", source: "Oracle Docs", url: "https://docs.oracle.com/javase/tutorial/" },
  "Operating Systems & Concurrency": { name: "GeeksforGeeks Operating Systems", source: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/operating-systems/" },
  "Web Performance & Optimization": { name: "Web.dev Performance", source: "Google Web.dev", url: "https://web.dev/performance-landing/" }
};

/**
 * Dynamic Milestone Generator based on Missing Skills
 */
function buildPersonalizedRoadmap(missingSkills, matchedSkills, roleName) {
  const milestones = [];
  let idCounter = 1;

  if (!missingSkills || missingSkills.length === 0) {
    return [
      {
        id: 1,
        title: "Advanced System Design & Scalability",
        duration: "1-2 Weeks",
        items: ["Microservices Architecture", "Distributed Caching & Redis", "Database Sharding & Replication"]
      },
      {
        id: 2,
        title: "Enterprise Mock Interview Polish",
        duration: "1 Week",
        items: ["Mock Technical Code Interviews", "Behavioral & Leadership STAR Prep", "Live Whiteboard Problem Solving"]
      }
    ];
  }

  // Group missing skills into targeted learning milestones
  missingSkills.forEach(skill => {
    const sName = skill.name;
    const sCategory = skill.category || "Technical";

    if (sName.includes("Docker") || sName.includes("Container") || sCategory.includes("DevOps")) {
      milestones.push({
        id: idCounter++,
        title: "Docker & Containerization Mastery",
        duration: "1-2 Weeks",
        items: ["Docker Fundamentals & CLI", "Containerizing Applications", "Docker Compose & Microservices"]
      });
    } else if (sName.includes("Cloud") || sName.includes("Azure") || sName.includes("AWS")) {
      milestones.push({
        id: idCounter++,
        title: "Cloud Infrastructure & Deployment",
        duration: "2 Weeks",
        items: ["Cloud Core Concepts", "Cloud Storage & IAM", "Deploying Microservices to Cloud"]
      });
    } else if (sName.includes("System Design")) {
      milestones.push({
        id: idCounter++,
        title: "System Design & Architecture",
        duration: "2 Weeks",
        items: ["System Architecture Patterns", "Load Balancers & Caching", "API Design & Scalability"]
      });
    } else if (sName.includes("Data Structures") || sName.includes("Algorithms") || sName.includes("DSA")) {
      milestones.push({
        id: idCounter++,
        title: "DSA & Problem Solving Booster",
        duration: "2-3 Weeks",
        items: ["Arrays, HashMaps & Two Pointers", "Trees & Graph Traversal", "Dynamic Programming Essentials"]
      });
    } else if (sName.includes("SQL") || sName.includes("Database")) {
      milestones.push({
        id: idCounter++,
        title: "SQL & Database Query Optimization",
        duration: "1 Week",
        items: ["Complex SQL Joins & Subqueries", "Database Indexing & Query Tuning", "Schema Design & Normalization"]
      });
    } else if (sName.includes("React") || sName.includes("JavaScript") || sName.includes("TypeScript") || sCategory.includes("Frontend")) {
      milestones.push({
        id: idCounter++,
        title: "Modern Web & Frontend Mastery",
        duration: "2 Weeks",
        items: ["JavaScript ES6+ & Async Patterns", "React Component & Hooks Architecture", "State Management & API Integration"]
      });
    } else if (sName.includes("Power BI") || sName.includes("Python") || sName.includes("Statistics") || sCategory.includes("Analytics")) {
      milestones.push({
        id: idCounter++,
        title: "Data Analytics & BI Dashboards",
        duration: "2 Weeks",
        items: ["Python Data Processing (Pandas)", "Power BI Dashboard Building", "Statistical Modeling Essentials"]
      });
    } else {
      milestones.push({
        id: idCounter++,
        title: `${sName} Targeted Skill Module`,
        duration: "1 Week",
        items: [`${sName} Core Fundamentals`, `${sName} Hands-on Exercises`, `${sName} Project Integration`]
      });
    }
  });

  return milestones;
}

export default function SkillGapRoadmap({ 
  userProfile, 
  uploadedResume,
  selectedCompany: propSelectedCompany,
  selectedRole: propSelectedRole,
  setSelectedCompany: propSetSelectedCompany,
  setSelectedRole: propSetSelectedRole
}) {
  const [internalCompany, setInternalCompany] = useState("Microsoft");
  const [internalRole, setInternalRole] = useState("Software Engineer");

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

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [showFullReportModal, setShowFullReportModal] = useState(false);
  const [showDetailedRoadmapModal, setShowDetailedRoadmapModal] = useState(false);
  const [roadmapViewMode, setRoadmapViewMode] = useState('vertical');
  const [activeMilestoneDetail, setActiveMilestoneDetail] = useState(null);

  // Evaluate Company Match against latest profile + resume data
  const evalResult = useMemo(() => {
    return evaluateCompanyMatch(selectedCompany, selectedRole, userProfile, uploadedResume);
  }, [selectedCompany, selectedRole, userProfile, uploadedResume]);

  // Generate dynamic milestones from actual missing skills
  const baseMilestones = useMemo(() => {
    return buildPersonalizedRoadmap(evalResult.missingSkills, evalResult.matchedSkills, selectedRole);
  }, [evalResult.missingSkills, evalResult.matchedSkills, selectedRole]);

  // Namespaced LocalStorage Key for Roadmap Persistence: ai_placement_roadmap_[Company]_[Role]
  const storageKey = `ai_placement_roadmap_${selectedCompany}_${selectedRole}`;

  // State holding array of completed sub-item strings per milestone ID
  const [completedItemsMap, setCompletedItemsMap] = useState({});

  // Load progress from localStorage when company or role changes
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        setCompletedItemsMap(JSON.parse(saved));
      } else {
        setCompletedItemsMap({});
      }
    } catch (e) {
      console.error("Error loading roadmap progress from localStorage:", e);
      setCompletedItemsMap({});
    }
  }, [storageKey]);

  // Save progress to localStorage when completedItemsMap changes
  const toggleSubItem = (milestoneId, itemText) => {
    setCompletedItemsMap(prev => {
      const milestoneCompleted = prev[milestoneId] || [];
      const isAlreadyDone = milestoneCompleted.includes(itemText);
      
      const nextList = isAlreadyDone
        ? milestoneCompleted.filter(i => i !== itemText)
        : [...milestoneCompleted, itemText];

      const updatedMap = {
        ...prev,
        [milestoneId]: nextList
      };

      try {
        localStorage.setItem(storageKey, JSON.stringify(updatedMap));
      } catch (e) {
        console.error("Error saving roadmap progress to localStorage:", e);
      }

      showToast(isAlreadyDone ? `Marked "${itemText}" as pending` : `Completed "${itemText}"!`, isAlreadyDone ? 'info' : 'success');
      return updatedMap;
    });
  };

  const toggleMilestoneStatus = (milestoneId, allItems) => {
    setCompletedItemsMap(prev => {
      const milestoneCompleted = prev[milestoneId] || [];
      const isFullyDone = milestoneCompleted.length === allItems.length;

      const nextList = isFullyDone ? [] : [...allItems];

      const updatedMap = {
        ...prev,
        [milestoneId]: nextList
      };

      try {
        localStorage.setItem(storageKey, JSON.stringify(updatedMap));
      } catch (e) {
        console.error("Error saving roadmap progress:", e);
      }

      showToast(isFullyDone ? `Reset Milestone ${milestoneId}` : `Completed all tasks for Milestone ${milestoneId}!`, isFullyDone ? 'info' : 'success');
      return updatedMap;
    });
  };

  // Compute milestones with current progress
  const milestones = useMemo(() => {
    return baseMilestones.map(m => {
      const doneItems = completedItemsMap[m.id] || [];
      let badgeType = "upcoming";
      let status = "Upcoming";

      if (doneItems.length === m.items.length && m.items.length > 0) {
        badgeType = "completed";
        status = "Completed";
      } else if (doneItems.length > 0) {
        badgeType = "active";
        status = "In Progress";
      }

      return {
        ...m,
        completedItems: doneItems,
        badgeType,
        status
      };
    });
  }, [baseMilestones, completedItemsMap]);

  // Overall Progress Calculations
  const totalSubItems = milestones.reduce((sum, m) => sum + m.items.length, 0);
  const completedSubItems = milestones.reduce((sum, m) => sum + (m.completedItems?.length || 0), 0);
  const completedCount = milestones.filter(m => m.badgeType === 'completed').length;
  const roadmapPct = totalSubItems > 0 ? Math.round((completedSubItems / totalSubItems) * 100) : 100;

  const showToast = (msg, type = 'success') => {
    setToastMessage({ msg, type });
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleReanalyze = () => {
    setIsAnalyzing(true);
    showToast(`Scanning profile & resume for ${selectedCompany} (${selectedRole})...`, "info");
    setTimeout(() => {
      setIsAnalyzing(false);
      showToast(`Skill Gap & Learning Roadmap successfully updated for ${selectedCompany}!`, "success");
    }, 1000);
  };

  const handleOpenResource = (resUrl, resName) => {
    if (resUrl) {
      window.open(resUrl, '_blank', 'noopener,noreferrer');
      showToast(`Opening ${resName}...`, 'info');
    }
  };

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

  return (
    <motion.div 
      className="space-y-6 pb-12 relative"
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

      {/* Dynamic Laser Scanning Beam Overlay when AI Re-analyzing */}
      <AnimatePresence>
        {isAnalyzing && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none z-40 overflow-hidden"
          >
            <motion.div 
              initial={{ top: "0%" }}
              animate={{ top: ["0%", "100%", "0%"] }}
              transition={{ duration: 1.3, ease: "easeInOut", repeat: Infinity }}
              className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_25px_#f59e0b]"
            />
            <div className="absolute inset-0 bg-amber-500/5 backdrop-blur-[1px]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Filter Controls Bar */}
      <motion.div 
        variants={cardVariants}
        className="flex flex-wrap items-center justify-between gap-4 p-4.5 rounded-2xl bg-[#131822] border border-[#1e2638] shadow-lg border-l-4 border-l-amber-500"
      >
        <div className="flex flex-wrap items-center gap-4">
          {/* Target Company */}
          <div>
            <label className="block text-[11px] font-bold text-amber-400 mb-1 uppercase tracking-wider flex items-center gap-1">
              <Zap className="w-3 h-3 text-amber-400 fill-amber-400" /> Target Company
            </label>
            <select
              value={selectedCompany}
              onChange={(e) => {
                handleCompanyChange(e.target.value);
                showToast(`Switched analysis to ${e.target.value}`, "info");
              }}
              className="bg-[#0b0e14] border border-[#232d42] text-white text-xs font-semibold rounded-xl px-3 py-2 w-48 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30 transition-all cursor-pointer"
            >
              {mockCompaniesList.map(c => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* Target Role */}
          <div>
            <label className="block text-[11px] font-bold text-slate-400 mb-1 uppercase tracking-wider">Target Role</label>
            <select
              value={selectedRole}
              onChange={(e) => {
                handleRoleChange(e.target.value);
                showToast(`Role set to ${e.target.value}`, "info");
              }}
              className="bg-[#0b0e14] border border-[#232d42] text-white text-xs font-semibold rounded-xl px-3 py-2 w-52 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30 transition-all cursor-pointer"
            >
              <option value="Software Engineer">Software Engineer</option>
              <option value="Frontend Developer">Frontend Developer</option>
              <option value="Full Stack Engineer">Full Stack Engineer</option>
              <option value="Data Analyst">Data Analyst</option>
            </select>
          </div>

          {/* Match Date Display */}
          <div>
            <label className="block text-[11px] font-bold text-slate-400 mb-1 uppercase tracking-wider">Match Date</label>
            <div className="relative">
              <input
                type="text"
                readOnly
                value={new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                className="bg-[#0b0e14] border border-[#232d42] text-white text-xs rounded-xl pl-8 pr-3 py-2 w-40"
              />
              <Calendar className="w-3.5 h-3.5 text-amber-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>

        {/* Re-analyze Button */}
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={handleReanalyze}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-amber-500/40 text-amber-400 bg-amber-500/10 hover:bg-amber-500/20 font-bold text-xs transition-all cursor-pointer shadow-sm shadow-amber-500/10"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isAnalyzing ? 'animate-spin text-amber-400' : ''}`} />
          <span>Re-analyze</span>
        </motion.button>
      </motion.div>

      {/* Main Content Layout: Table & Resources (Left 2 cols) + Roadmap Timeline (Right 1 col) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Section: Table & Resources */}
        <div className="lg:col-span-2 space-y-6">
          {/* Required Skills vs Detected Skills Table */}
          <motion.div 
            variants={cardVariants}
            className="glass-card-interactive p-5 space-y-4"
          >
            <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-[#1e2638]">
              <h3 className="font-bold text-white text-sm flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-amber-500" />
                Required Skills vs. Detected Resume Skills ({selectedCompany})
              </h3>

              {/* Status Legend */}
              <div className="flex items-center gap-4 text-[11px] text-slate-400 font-medium">
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Matched ({evalResult.matchedSkills.length})</span>
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-500"></span> Missing ({evalResult.missingSkills.length})</span>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto rounded-xl border border-[#1e2638] bg-[#0b0e14]/50 max-h-[460px] overflow-y-auto">
              <table className="w-full text-left text-xs">
                <thead className="sticky top-0 z-10 bg-[#131822]">
                  <tr className="text-slate-400 font-semibold border-b border-[#1e2638] uppercase text-[10px] tracking-wider">
                    <th className="py-3 px-3">#</th>
                    <th className="py-3 px-3">Required Skill (JD)</th>
                    <th className="py-3 px-3">Importance</th>
                    <th className="py-3 px-3">Category</th>
                    <th className="py-3 px-3">Your Proficiency</th>
                    <th className="py-3 px-3">Match Status</th>
                    <th className="py-3 px-3 text-right">Gap Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1e2638]/60">
                  {evalResult.skillsMatch.skills.map((item, idx) => (
                    <motion.tr 
                      key={item.id} 
                      variants={rowVariants}
                      whileHover={{ x: 4, backgroundColor: "rgba(245, 158, 11, 0.06)" }}
                      className="transition-colors cursor-pointer"
                    >
                      <td className="py-3.5 px-3 text-slate-500 font-mono">{idx + 1}</td>
                      <td className="py-3.5 px-3 font-bold text-white">{item.name}</td>
                      <td className="py-3.5 px-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          item.importance === 'High' 
                            ? 'text-red-400 bg-red-500/15 border border-red-500/30' 
                            : 'text-amber-400 bg-amber-500/15 border border-amber-500/30'
                        }`}>
                          {item.importance}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-slate-400 font-medium">{item.category}</td>
                      <td className="py-3.5 px-3 w-36">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700/40">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${item.proficiency}%` }}
                              transition={{ duration: 1, delay: idx * 0.05, ease: "easeOut" }}
                              className={`h-full rounded-full ${
                                item.proficiency >= 80 ? 'bg-emerald-500 shadow-[0_0_6px_#10b98180]' : 'bg-red-500 shadow-[0_0_6px_#ef444480]'
                              }`} 
                            />
                          </div>
                          <span className="text-[10px] font-mono text-slate-400 font-bold w-8">{item.proficiency}%</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-3">
                        {item.status === 'Matched' ? (
                          <span className="inline-flex items-center gap-1 text-emerald-400 font-bold text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 pulse-ring-emerald">
                            <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Matched
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-red-400 font-bold text-[10px] px-2 py-0.5 rounded-full bg-red-500/15 border border-red-500/30">
                            <XCircle className="w-3 h-3 text-red-400" /> Missing
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-3 text-right">
                        {item.gap === '-' ? (
                          <span className="text-slate-600">-</span>
                        ) : (
                          <motion.button 
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => {
                              const resInfo = RESOURCE_LINKS[item.name];
                              if (resInfo?.url) handleOpenResource(resInfo.url, resInfo.name);
                              else showToast(`Focus on learning ${item.name}`, 'info');
                            }}
                            className="px-2.5 py-0.5 rounded-full text-[10px] font-bold cursor-pointer transition-all text-red-400 bg-red-500/15 border border-red-500/30 hover:bg-red-500/25"
                          >
                            Learn
                          </motion.button>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Table Footer */}
            <div className="flex items-center justify-between pt-3 border-t border-[#1e2638] text-xs text-slate-400">
              <span>Showing all {evalResult.skillsMatch.total} skills for {selectedCompany} {selectedRole}</span>
              <motion.button 
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setShowFullReportModal(true)}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-slate-700 bg-slate-900/60 text-slate-300 hover:text-white transition-all font-semibold cursor-pointer hover:border-amber-500/40"
              >
                <span>View Full Skill Audit</span>
                <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
              </motion.button>
            </div>
          </motion.div>

          {/* Recommended Resources & Suggestions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Real Recommended Learning Resources */}
            <motion.div 
              variants={cardVariants}
              whileHover={{ y: -2 }}
              className="glass-card-interactive p-5 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-[#1e2638] pb-2.5">
                  <h4 className="font-bold text-white text-xs flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-amber-500" /> Real Learning Resources
                  </h4>
                </div>

                <div className="space-y-2.5">
                  {evalResult.skillsMatch.skills.map((s, idx) => {
                    const res = RESOURCE_LINKS[s.name] || { name: `${s.name} Guide`, source: "Official Docs", url: "https://google.com" };
                    return (
                      <motion.div 
                        key={idx} 
                        whileHover={{ x: 4, borderColor: "rgba(245, 158, 11, 0.4)" }}
                        onClick={() => handleOpenResource(res.url, res.name)}
                        className="flex items-center justify-between p-2.5 rounded-xl bg-[#0b0e14] border border-[#1e2638] cursor-pointer transition-all shadow-md group"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="p-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400">
                            <BookOpen className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-white group-hover:text-amber-400 transition-colors flex items-center gap-1">
                              {s.name} <ExternalLink className="w-3 h-3 text-slate-400 opacity-70" />
                            </p>
                            <p className="text-[10px] text-slate-400">{res.source}</p>
                          </div>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                          s.status === 'Missing' ? 'text-red-400 bg-red-500/15 border border-red-500/30' : 'text-emerald-400 bg-emerald-500/15'
                        }`}>
                          {s.status === 'Missing' ? 'Action' : 'Matched'}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* Skill Improvement Suggestions */}
            <motion.div 
              variants={cardVariants}
              whileHover={{ y: -2 }}
              className="glass-card-interactive p-5 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-[#1e2638] pb-2.5">
                <h4 className="font-bold text-white text-xs flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-amber-500" /> Tailored Skill Improvement Tips
                </h4>
              </div>

              <div className="space-y-3 text-xs text-slate-300">
                {evalResult.missingSkills.length > 0 ? (
                  evalResult.missingSkills.map((ms, idx) => (
                    <motion.div key={idx} whileHover={{ x: 3 }} className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-slate-800/30 transition-all cursor-pointer">
                      <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5 animate-pulse" />
                      <p className="leading-relaxed">Acquire <strong className="text-white">{ms.name}</strong> to close your gap for <strong className="text-amber-400">{selectedCompany} ({selectedRole})</strong>.</p>
                    </motion.div>
                  ))
                ) : (
                  <motion.div className="flex items-start gap-2.5 p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                    <Award className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">You possess all required skills for {selectedCompany} {selectedRole}! Keep practicing mock interviews and system design polish.</p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Right Section: AI-Generated Learning Roadmap Futuristic Component */}
        <motion.div 
          variants={cardVariants}
          className="glass-card-interactive p-6 space-y-6 flex flex-col justify-between border-cyan-500/40 relative overflow-hidden bg-[#0c1017]/95 backdrop-blur-2xl shadow-2xl rounded-3xl"
        >
          {/* Subtle Ambient Radial Glow Layers */}
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-gradient-to-br from-cyan-500/20 to-blue-600/15 rounded-full blur-3xl pointer-events-none animate-ambient-blob" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-gradient-to-tr from-purple-500/20 to-emerald-500/15 rounded-full blur-3xl pointer-events-none animate-ambient-blob" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-6 relative z-10">
            {/* Enterprise Top Progress Header with Large Animated Circular Ring & Bar */}
            <div className="p-4.5 rounded-2xl bg-[#0b0e14]/90 border border-cyan-500/30 shadow-inner space-y-4">
              <div className="flex items-center justify-between gap-4">
                {/* Left Header Title & Subtitle */}
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-600/30 border border-cyan-500/40 text-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.4)]">
                      <Sparkles className="w-4 h-4 animate-spin text-cyan-300" />
                    </div>
                    <h3 className="font-black text-white text-base tracking-tight">
                      AI Learning Roadmap
                    </h3>
                  </div>
                  <p className="text-xs text-slate-300 font-medium flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{completedCount} of {milestones.length} Milestones Complete</span>
                  </p>
                  <div className="pt-0.5 flex items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                      roadmapPct === 100 
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 pulse-ring-emerald' 
                        : completedCount > 0 
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 pulse-ring-amber' 
                        : 'bg-slate-800 text-slate-400 border border-slate-700'
                    }`}>
                      {roadmapPct === 100 ? '🎉 ROADMAP COMPLETE' : completedCount > 0 ? '⚡ ACTIVE SURGE' : '🎯 INITIATED'}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">Target: {selectedCompany}</span>
                  </div>
                </div>

                {/* Large Animated Circular Progress Gauge */}
                <div className="relative flex items-center justify-center shrink-0">
                  <svg className="w-22 h-22 transform -rotate-90">
                    <defs>
                      <linearGradient id="roadmapCyanNeonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#06b6d4" />
                        <stop offset="50%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#10b981" />
                      </linearGradient>
                    </defs>
                    {/* Background Track */}
                    <circle
                      cx="44"
                      cy="44"
                      r="36"
                      stroke="#1e2638"
                      strokeWidth="7"
                      fill="transparent"
                    />
                    {/* Animated Progress Arc */}
                    <circle
                      cx="44"
                      cy="44"
                      r="36"
                      stroke="url(#roadmapCyanNeonGrad)"
                      strokeWidth="7"
                      strokeLinecap="round"
                      fill="transparent"
                      strokeDasharray="226.2"
                      strokeDashoffset={226.2 - (226.2 * roadmapPct) / 100}
                      className="progress-ring-circle"
                    />
                  </svg>
                  {/* Center Score Label */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                    <motion.span 
                      key={roadmapPct}
                      initial={{ scale: 0.85, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      className="text-base font-black text-white tracking-tight drop-shadow-[0_0_10px_rgba(6,182,212,0.6)]"
                    >
                      {roadmapPct}%
                    </motion.span>
                    <span className="text-[8px] font-extrabold uppercase tracking-widest text-cyan-400">DONE</span>
                  </div>
                </div>
              </div>

              {/* Dynamic Glowing Progress Line */}
              <div className="space-y-1 pt-1">
                <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                  <span>Overall Skill Mastery</span>
                  <span>{completedSubItems} / {totalSubItems} Topics</span>
                </div>
                <div className="w-full h-2.5 bg-[#07090e] rounded-full overflow-hidden p-0.5 border border-[#1e2638]">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${roadmapPct}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-emerald-400 rounded-full shadow-[0_0_14px_rgba(6,182,212,0.7)]"
                  />
                </div>
              </div>

              {/* View Mode Controls */}
              <div className="flex items-center justify-between pt-1 text-[11px] border-t border-[#1e2638]/70">
                <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Layout View:</span>
                <div className="flex items-center gap-1 bg-[#07090e] p-1 rounded-xl border border-[#1e2638]">
                  <button
                    onClick={() => setRoadmapViewMode('vertical')}
                    className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 transition-all cursor-pointer text-xs ${
                      roadmapViewMode === 'vertical' ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-black shadow-lg font-extrabold' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <ListTree className="w-3 h-3" /> Timeline
                  </button>
                  <button
                    onClick={() => setRoadmapViewMode('horizontal')}
                    className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 transition-all cursor-pointer text-xs ${
                      roadmapViewMode === 'horizontal' ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-black shadow-lg font-extrabold' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <SlidersHorizontal className="w-3 h-3" /> Stages
                  </button>
                  <button
                    onClick={() => setRoadmapViewMode('cards')}
                    className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 transition-all cursor-pointer text-xs ${
                      roadmapViewMode === 'cards' ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-black shadow-lg font-extrabold' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <LayoutGrid className="w-3 h-3" /> Grid
                  </button>
                </div>
              </div>
            </div>

            {/* ROADMAP VIEW MODE 1: VERTICAL TIMELINE WITH DYNAMIC CONNECTOR LENGTH */}
            {roadmapViewMode === 'vertical' && (
              <div className="relative pl-7 space-y-7">
                {milestones.map((m, mIndex) => {
                  const isCompleted = m.badgeType === 'completed';
                  const isActive = m.badgeType === 'active';

                  return (
                    <motion.div 
                      key={m.id} 
                      className="relative z-10 group"
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: mIndex * 0.12, type: "spring", stiffness: 280, damping: 22 }}
                    >
                      {/* Segment Connector Line — Rendered ONLY between Milestone i and Milestone i+1 */}
                      {mIndex < milestones.length - 1 && (
                        <div className="absolute left-[-13px] top-10 bottom-[-28px] w-1 z-0 pointer-events-none">
                          {/* Base Track Line */}
                          <div className="w-full h-full bg-[#1e2638] rounded-full" />
                          {/* Glowing Dynamic Progress Line */}
                          <div 
                            className={`absolute top-0 left-0 w-full rounded-full transition-all duration-700 ${
                              isCompleted 
                                ? 'h-full bg-gradient-to-b from-emerald-500 via-cyan-400 to-emerald-400 shadow-[0_0_12px_#10b981]' 
                                : isActive 
                                ? 'h-3/4 bg-gradient-to-b from-cyan-500 via-blue-500 to-transparent shadow-[0_0_12px_#06b6d4] animate-pulse' 
                                : 'h-0'
                            }`} 
                          />
                          {/* Traveling AI Energy Bead */}
                          {(isActive || isCompleted) && (
                            <div className="absolute left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-cyan-300 shadow-[0_0_14px_#38bdf8] animate-bounce" />
                          )}
                        </div>
                      )}

                      {/* Step Connector Node Button */}
                      <button
                        type="button"
                        onClick={() => toggleMilestoneStatus(m.id, m.items)}
                        className={`absolute -left-7 top-4 w-8 h-8 rounded-full flex items-center justify-center text-xs font-black ring-4 ring-[#0b0e14] cursor-pointer transition-all duration-300 z-20 ${
                          isCompleted
                            ? 'bg-gradient-to-r from-emerald-500 to-cyan-400 text-black shadow-[0_0_20px_rgba(16,185,129,0.8)] pulse-ring-emerald scale-105'
                            : isActive
                            ? 'bg-gradient-to-r from-cyan-500 via-sky-400 to-blue-500 text-black shadow-[0_0_24px_rgba(6,182,212,0.9)] pulse-ring-amber scale-110 ring-cyan-500/50'
                            : 'bg-[#131822] text-slate-400 border border-slate-700 hover:border-slate-500'
                        }`}
                        title="Click to toggle entire milestone status"
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="w-5 h-5 text-black stroke-[2.5]" />
                        ) : isActive ? (
                          <Zap className="w-4 h-4 text-black fill-black animate-bounce" />
                        ) : (
                          <span className="font-mono font-black">{m.id}</span>
                        )}
                      </button>

                      {/* Milestone Glass Card Content */}
                      <motion.div 
                        whileHover={{ y: -4, scale: 1.01 }}
                        transition={{ type: "spring", stiffness: 320, damping: 22 }}
                        className={`p-5 rounded-2xl border transition-all duration-300 ${
                          isActive 
                            ? 'bg-gradient-to-br from-[#0e1828]/95 via-[#0b1422]/95 to-[#070d18]/95 border-cyan-500/70 shadow-2xl shadow-cyan-500/20 ring-1 ring-cyan-500/40 roadmap-card-glow-active' 
                            : isCompleted
                            ? 'bg-gradient-to-br from-[#0c1f19]/95 via-[#091713]/95 to-[#06100d]/95 border-emerald-500/60 shadow-xl shadow-emerald-500/15 roadmap-card-glow-completed'
                            : 'bg-[#0b0e14]/80 border-[#1e2638] text-slate-400 hover:border-slate-700/80 hover:bg-[#10141d]/90'
                        }`}
                      >
                        {/* Milestone Top Row Header */}
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <span className={`text-[11px] font-extrabold uppercase tracking-wider flex items-center gap-1.5 ${isCompleted ? 'text-emerald-400' : isActive ? 'text-cyan-400' : 'text-slate-400'}`}>
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Milestone {m.id}</span>
                          </span>
                          <button 
                            type="button"
                            onClick={() => toggleMilestoneStatus(m.id, m.items)}
                            className={`px-3 py-1 rounded-full text-[10px] font-black tracking-wider uppercase cursor-pointer transition-all hover:scale-105 active:scale-95 ${
                              isCompleted 
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-[0_0_10px_rgba(16,185,129,0.3)]' 
                                : isActive
                                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 pulse-ring-amber shadow-[0_0_12px_rgba(6,182,212,0.4)]'
                                : 'bg-slate-800/80 text-slate-400 border border-slate-700 hover:text-white'
                            }`}
                          >
                            {m.status}
                          </button>
                        </div>

                        {/* Title & Estimated Duration */}
                        <h4 className="font-black text-white text-sm mb-3 tracking-tight flex items-center justify-between gap-2">
                          <span className="group-hover:text-cyan-300 transition-colors">{m.title}</span>
                          <span className="text-[10px] font-mono text-slate-400 font-semibold flex items-center gap-1 shrink-0 bg-[#07090e] px-2 py-0.5 rounded-lg border border-[#1e2638]">
                            <Clock className="w-3 h-3 text-cyan-400" /> {m.duration}
                          </span>
                        </h4>

                        {/* Topic Progress Bar inside Card */}
                        <div className="space-y-1 my-3 bg-[#07090e]/60 p-2.5 rounded-xl border border-[#1e2638]">
                          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                            <span>Topic Completion</span>
                            <span className="font-bold text-cyan-400">
                              {m.completedItems?.length || 0} / {m.items.length} ({Math.round(((m.completedItems?.length || 0) / m.items.length) * 100)}%)
                            </span>
                          </div>
                          <div className="w-full h-1.5 bg-[#0b0e14] rounded-full overflow-hidden p-0.5 border border-[#1e2638]">
                            <div 
                              className={`h-full rounded-full transition-all duration-500 ${
                                isCompleted ? 'bg-emerald-400 shadow-[0_0_8px_#10b981]' : isActive ? 'bg-cyan-400 shadow-[0_0_8px_#38bdf8]' : 'bg-slate-700'
                              }`}
                              style={{ width: `${Math.round(((m.completedItems?.length || 0) / m.items.length) * 100)}%` }}
                            />
                          </div>
                        </div>

                        {/* Interactive Topics Checkbox List */}
                        <ul className="space-y-2 text-xs">
                          {m.items.map((itemText, idx) => {
                            const isChecked = m.completedItems?.includes(itemText);
                            const resourceInfo = RESOURCE_LINKS[itemText];
                            return (
                              <motion.li 
                                key={idx}
                                whileTap={{ scale: 0.96 }}
                                onClick={() => toggleSubItem(m.id, itemText)}
                                className={`flex items-center justify-between p-2.5 rounded-xl cursor-pointer transition-all border ${
                                  isChecked 
                                    ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30 font-semibold shadow-sm' 
                                    : 'bg-[#07090e]/70 border-[#1e2638]/80 text-slate-300 hover:border-cyan-500/40 hover:bg-[#0f141f]'
                                }`}
                              >
                                <div className="flex items-center gap-2.5 flex-1 pr-2">
                                  <div className={`w-4.5 h-4.5 rounded-md border flex items-center justify-center shrink-0 transition-all ${
                                    isChecked 
                                      ? 'bg-emerald-500 border-emerald-400 text-black shadow-[0_0_8px_rgba(16,185,129,0.5)] animate-checkmark-pop' 
                                      : 'border-slate-600 bg-slate-900/80 group-hover:border-cyan-400'
                                  }`}>
                                    {isChecked ? <Check className="w-3.5 h-3.5 text-black stroke-[3]" /> : null}
                                  </div>
                                  <span className={`transition-all ${isChecked ? 'line-through text-slate-400 font-medium' : 'font-medium'}`}>
                                    {itemText}
                                  </span>
                                </div>

                                {resourceInfo?.url && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleOpenResource(resourceInfo.url, resourceInfo.name);
                                    }}
                                    className="p-1 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/10 transition-colors shrink-0"
                                    title={`Study ${resourceInfo.name}`}
                                  >
                                    <ExternalLink className="w-3 h-3" />
                                  </button>
                                )}
                              </motion.li>
                            );
                          })}
                        </ul>
                      </motion.div>
                    </motion.div>
                  );
                })}

                {/* Polish Visual Endpoint for the Final Milestone — NO CONNECTOR BELOW THIS */}
                <div className="relative z-10 pl-7 pt-1 flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center -ml-7 border-2 text-xs font-black shadow-lg transition-all ${
                    roadmapPct === 100 
                      ? 'bg-emerald-500 text-black border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.7)] pulse-ring-emerald' 
                      : 'bg-[#0f172a] text-cyan-400 border-cyan-500/60 shadow-[0_0_16px_rgba(6,182,212,0.5)]'
                  }`}>
                    {roadmapPct === 100 ? '✓' : '✦'}
                  </div>
                  <div className="p-3 rounded-xl bg-[#0b0e14]/90 border border-cyan-500/30 text-xs flex items-center gap-2.5 shadow-lg">
                    <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" />
                    <span className="font-extrabold text-white tracking-wide">
                      {roadmapPct === 100 ? 'ROADMAP COMPLETE 🎯' : 'FINAL TARGET STAGE REACHED ✦'}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* ROADMAP VIEW MODE 2: HORIZONTAL STAGE GRAPH */}
            {roadmapViewMode === 'horizontal' && (
              <div className="space-y-4 py-2">
                <p className="text-[11px] text-slate-400 font-semibold flex items-center gap-1.5">
                  <ListTree className="w-3.5 h-3.5 text-cyan-400" />
                  Stage Nodes for {selectedCompany} ({selectedRole}):
                </p>
                <div className="space-y-3">
                  {milestones.map((m) => {
                    const isCompleted = m.badgeType === 'completed';
                    const isActive = m.badgeType === 'active';
                    return (
                      <motion.div 
                        key={m.id}
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setActiveMilestoneDetail(m)}
                        className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all duration-300 ${
                          isActive 
                            ? 'bg-gradient-to-r from-cyan-500/20 via-cyan-500/10 to-transparent border-cyan-500/60 shadow-xl roadmap-card-glow-active' 
                            : isCompleted
                            ? 'bg-gradient-to-r from-emerald-500/15 via-emerald-500/10 to-transparent border-emerald-500/40 shadow-lg roadmap-card-glow-completed'
                            : 'bg-[#0b0e14] border-[#1e2638] hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-9 h-9 rounded-xl font-black text-xs flex items-center justify-center shrink-0 shadow-md ${
                            isCompleted ? 'bg-emerald-500 text-black shadow-emerald-500/30' : isActive ? 'bg-cyan-500 text-black shadow-cyan-500/40 pulse-ring-amber' : 'bg-slate-800 text-slate-400'
                          }`}>
                            {isCompleted ? <Check className="w-5 h-5 text-black stroke-[3]" /> : m.id}
                          </div>
                          <div>
                            <h4 className="font-bold text-white text-xs flex items-center gap-1.5">
                              {m.title}
                            </h4>
                            <p className="text-[10px] text-slate-400 font-medium">
                              {m.completedItems?.length || 0} / {m.items.length} Modules Complete ({m.status})
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-cyan-400 font-mono font-bold bg-[#07090e] px-2 py-1 rounded-lg border border-[#1e2638]">{m.duration}</span>
                          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ROADMAP VIEW MODE 3: INTERACTIVE CARDS GRID */}
            {roadmapViewMode === 'cards' && (
              <div className="grid grid-cols-1 gap-3.5 py-2">
                {milestones.map((m) => {
                  const isCompleted = m.badgeType === 'completed';
                  const isActive = m.badgeType === 'active';
                  return (
                    <motion.div 
                      key={m.id}
                      whileHover={{ y: -3, scale: 1.01 }}
                      className={`p-4.5 rounded-2xl border space-y-3 transition-all duration-300 ${
                        isActive 
                          ? 'bg-gradient-to-br from-[#0e1828] to-[#070d18] border-cyan-500/60 shadow-xl roadmap-card-glow-active' 
                          : isCompleted
                          ? 'bg-gradient-to-br from-[#0c1f19] to-[#081511] border-emerald-500/40 shadow-lg roadmap-card-glow-completed'
                          : 'bg-[#0b0e14] border-[#1e2638] hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-black text-cyan-400 uppercase tracking-wider flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-cyan-400" /> Milestone {m.id}
                        </span>
                        <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                          isCompleted ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : isActive ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 pulse-ring-amber' : 'bg-slate-800 text-slate-400'
                        }`}>{m.status}</span>
                      </div>
                      <h4 className="font-black text-white text-xs">{m.title}</h4>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {m.items.map((it, idx) => {
                          const isDone = m.completedItems?.includes(it);
                          return (
                            <button
                              key={idx}
                              onClick={() => toggleSubItem(m.id, it)}
                              className={`px-2.5 py-1 rounded-xl text-[10px] font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                                isDone 
                                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' 
                                  : 'bg-[#07090e] text-slate-300 border border-[#1e2638] hover:border-cyan-400'
                              }`}
                            >
                              {isDone ? <Check className="w-3 h-3 text-emerald-400" /> : <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
                              <span className={isDone ? 'line-through opacity-80' : ''}>{it}</span>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowDetailedRoadmapModal(true)}
            className="btn-shimmer w-full flex items-center justify-center gap-2 py-3 px-4 rounded-2xl text-black font-black text-xs shadow-xl transition-all cursor-pointer mt-4 relative z-10"
          >
            <Sparkles className="w-4 h-4 text-black" />
            <span>Open Interactive Full Roadmap Practice Workspace</span>
            <ChevronRight className="w-4 h-4 text-black stroke-[3]" />
          </motion.button>
        </motion.div>

      </div>

      {/* Modal: Detailed Interactive AI Roadmap View */}
      <AnimatePresence>
        {showDetailedRoadmapModal && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-card w-full max-w-3xl bg-[#0b0e14] border-amber-500/40 p-6 space-y-5 shadow-2xl max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-[#1e2638] pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
                    <Sparkles className="w-5 h-5 animate-spin" />
                  </div>
                  <div>
                    <h3 className="font-black text-white text-base">Interactive AI Placement Roadmap ({selectedCompany})</h3>
                    <p className="text-xs text-slate-400">Target Role: {selectedRole} • Overall Progress: {roadmapPct}%</p>
                  </div>
                </div>
                <button onClick={() => setShowDetailedRoadmapModal(false)} className="text-slate-400 hover:text-white cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                {milestones.map((m) => (
                  <div key={m.id} className="p-4 rounded-2xl bg-[#131822] border border-[#232d42] space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 text-xs font-black flex items-center justify-center">{m.id}</span>
                        <h4 className="font-bold text-white text-sm">{m.title}</h4>
                      </div>
                      <span className="text-xs font-mono text-amber-400">{m.duration}</span>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {m.items.map((it, idx) => {
                        const isDone = m.completedItems?.includes(it);
                        return (
                          <button
                            key={idx}
                            onClick={() => toggleSubItem(m.id, it)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                              isDone ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-amber-500/40'
                            }`}
                          >
                            {isDone ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <div className="w-2 h-2 rounded-full bg-amber-400" />}
                            <span>{it}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex justify-between items-center border-t border-[#1e2638]">
                <button 
                  onClick={() => setShowDetailedRoadmapModal(false)}
                  className="px-5 py-2 rounded-xl bg-amber-500 text-black font-bold text-xs hover:bg-amber-600 transition-all cursor-pointer ml-auto"
                >
                  Close Roadmap View
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal: Inspection helper for stage node graph */}
      <AnimatePresence>
        {activeMilestoneDetail && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-card w-full max-w-lg bg-[#0b0e14] border-amber-500/40 p-6 space-y-4 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#1e2638] pb-3">
                <h3 className="font-bold text-white text-sm flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500" /> Milestone {activeMilestoneDetail.id}: {activeMilestoneDetail.title}
                </h3>
                <button onClick={() => setActiveMilestoneDetail(null)} className="text-slate-400 hover:text-white cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 text-xs text-slate-300">
                <p className="text-slate-400">Duration: <strong className="text-amber-400">{activeMilestoneDetail.duration}</strong></p>
                <div className="space-y-2">
                  <p className="font-bold text-white">Modules in this stage:</p>
                  {activeMilestoneDetail.items.map((it, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-[#131822] border border-[#232d42] flex items-center justify-between">
                      <span>{it}</span>
                      <span className="text-[10px] text-amber-400 font-bold">Target Module</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button 
                  onClick={() => setActiveMilestoneDetail(null)}
                  className="px-4 py-2 rounded-xl bg-amber-500 text-black font-bold text-xs hover:bg-amber-600 transition-all cursor-pointer"
                >
                  Close Inspection
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal: Full Skill Audit Report */}
      <AnimatePresence>
        {showFullReportModal && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-card w-full max-w-2xl bg-[#0b0e14] border-amber-500/40 p-6 space-y-4 shadow-2xl max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-[#1e2638] pb-3">
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-amber-500" /> Full Verified Skill Audit Report ({selectedCompany})
                </h3>
                <button onClick={() => setShowFullReportModal(false)} className="text-slate-400 hover:text-white cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <p className="text-slate-300">Detailed breakdown of all {evalResult.skillsMatch.total} required skills for {selectedCompany} {selectedRole}:</p>

                <div className="space-y-2">
                  {evalResult.skillsMatch.skills.map((skill) => (
                    <div key={skill.id} className="flex items-center justify-between p-2.5 rounded-lg bg-[#131822] border border-[#232d42]">
                      <div>
                        <p className="font-bold text-white">{skill.name}</p>
                        <p className="text-[10px] text-slate-400">Importance: {skill.importance} • Category: {skill.category}</p>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-amber-400 block">{skill.proficiency}%</span>
                        <span className={`text-[10px] font-bold ${skill.status === 'Matched' ? 'text-emerald-400' : 'text-red-400'}`}>{skill.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button 
                  onClick={() => setShowFullReportModal(false)}
                  className="px-4 py-2 rounded-xl bg-amber-500 text-black font-bold text-xs hover:bg-amber-600 transition-all cursor-pointer"
                >
                  Close Report
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
