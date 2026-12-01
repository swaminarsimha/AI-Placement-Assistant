import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  Bot, 
  Award, 
  CheckCircle2, 
  Star, 
  Code, 
  UserCheck, 
  ChevronRight, 
  Lightbulb, 
  FileQuestion,
  Sparkles,
  PlayCircle,
  X,
  Layers,
  Bookmark,
  Check,
  Building2,
  Briefcase
} from 'lucide-react';
import { getFilteredInterviewQuestions } from '../data/interviewQuestionBank';
import { evaluateCompanyMatch } from '../utils/companyEvaluator';
import { storage } from '../utils/storage';
import MockInterviewModal from '../components/MockInterviewModal';

export default function InterviewPrep({ 
  selectedCompany = "Microsoft",
  selectedRole = "Software Engineer",
  setSelectedCompany,
  setSelectedRole,
  userProfile,
  uploadedResume,
  onStartMock 
}) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [interviewType, setInterviewType] = useState('Technical Interview');
  const [toastMessage, setToastMessage] = useState(null);
  
  // Interactive Question Card State
  const [expandedQuestionId, setExpandedQuestionId] = useState(null);
  const [revealedAnswerIds, setRevealedAnswerIds] = useState({});
  const [isMockModalOpen, setIsMockModalOpen] = useState(false);

  // Load persistent progress namespaced by target company & role
  const [progress, setProgress] = useState(() => 
    storage.getInterviewProgress(selectedCompany, selectedRole)
  );

  // Sync progress when company or role changes
  useEffect(() => {
    setProgress(storage.getInterviewProgress(selectedCompany, selectedRole));
    setExpandedQuestionId(null);
  }, [selectedCompany, selectedRole]);

  const showToast = (msg, type = 'success') => {
    setToastMessage({ msg, type });
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Derive missing skills from profile/resume evaluation vs company requirements using single source of truth
  const matchResult = useMemo(() => {
    return evaluateCompanyMatch(selectedCompany, selectedRole, userProfile, uploadedResume);
  }, [selectedCompany, selectedRole, userProfile, uploadedResume]);

  const missingSkills = useMemo(() => {
    return (matchResult?.missingSkills || []).map(s => s.name);
  }, [matchResult]);

  // Fetch filtered questions dynamically
  const filteredQuestions = useMemo(() => {
    return getFilteredInterviewQuestions({
      company: selectedCompany,
      role: selectedRole,
      category: activeCategory,
      difficulty: selectedDifficulty,
      userProfile,
      uploadedResume,
      missingSkills
    });
  }, [selectedCompany, selectedRole, activeCategory, selectedDifficulty, userProfile, uploadedResume, missingSkills]);

  // Calculate deterministic progress statistics
  const totalQuestions = filteredQuestions.length;
  const completedIds = progress.completedQuestionIds || [];
  const reviewIds = progress.reviewQuestionIds || [];

  const completedCount = filteredQuestions.filter(q => completedIds.includes(q.id)).length;
  const reviewCount = filteredQuestions.filter(q => reviewIds.includes(q.id)).length;
  const completionPct = totalQuestions > 0 ? Math.round((completedCount / totalQuestions) * 100) : 0;

  // Mock attempts metrics
  const mockAttempts = progress.mockAttempts || [];
  const mockCount = mockAttempts.length;
  const avgMockScore = mockCount > 0 ? Math.round(mockAttempts.reduce((sum, m) => sum + m.scorePct, 0) / mockCount) : null;

  // Question action handlers
  const handleToggleCompleted = (qId) => {
    const isCompleted = completedIds.includes(qId);
    const updatedCompleted = isCompleted 
      ? completedIds.filter(id => id !== qId)
      : [...completedIds, qId];

    const updatedProgress = { ...progress, completedQuestionIds: updatedCompleted };
    setProgress(updatedProgress);
    storage.saveInterviewProgress(selectedCompany, selectedRole, updatedProgress);
    showToast(isCompleted ? "Question unmarked" : "Marked question as completed!", "success");
  };

  const handleToggleReview = (qId) => {
    const isReview = reviewIds.includes(qId);
    const updatedReview = isReview
      ? reviewIds.filter(id => id !== qId)
      : [...reviewIds, qId];

    const updatedProgress = { ...progress, reviewQuestionIds: updatedReview };
    setProgress(updatedProgress);
    storage.saveInterviewProgress(selectedCompany, selectedRole, updatedProgress);
    showToast(isReview ? "Removed from review" : "Bookmarked question for review!", "info");
  };

  const handleToggleRevealAnswer = (qId) => {
    setRevealedAnswerIds(prev => ({
      ...prev,
      [qId]: !prev[qId]
    }));
  };

  const handleMockCompleted = (attemptPayload) => {
    const mockQuestionIds = filteredQuestions.slice(0, attemptPayload.questionCount || 5).map(q => q.id);
    const updatedCompletedIds = Array.from(new Set([...completedIds, ...mockQuestionIds]));

    const updatedAttempts = [attemptPayload, ...mockAttempts];
    const updatedProgress = { 
      ...progress, 
      completedQuestionIds: updatedCompletedIds,
      mockAttempts: updatedAttempts 
    };
    setProgress(updatedProgress);
    storage.saveInterviewProgress(selectedCompany, selectedRole, updatedProgress);
    showToast(`Completed Mock Assessment! Score: ${attemptPayload.scoreStr}`, "success");
  };

  // Motion Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.04 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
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

      {/* Sub-Header Target Selector & Progress Bar */}
      <motion.div 
        variants={cardVariants}
        className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-[#131822] border border-[#1e2638] shadow-lg border-l-4 border-l-amber-500"
      >
        {/* Company & Role Selectors */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0b0e14] border border-[#1e2638]">
            <Building2 className="w-4 h-4 text-amber-400" />
            <span className="text-slate-400 font-bold">Company:</span>
            <select
              value={selectedCompany}
              onChange={(e) => setSelectedCompany && setSelectedCompany(e.target.value)}
              className="bg-transparent text-white font-extrabold outline-none cursor-pointer"
            >
              {['Microsoft', 'Google', 'Amazon', 'TCS', 'Infosys', 'Accenture', 'Deloitte', 'Wipro'].map(c => (
                <option key={c} value={c} className="bg-[#0b0e14]">{c}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0b0e14] border border-[#1e2638]">
            <Briefcase className="w-4 h-4 text-blue-400" />
            <span className="text-slate-400 font-bold">Role:</span>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole && setSelectedRole(e.target.value)}
              className="bg-transparent text-white font-extrabold outline-none cursor-pointer"
            >
              {['Software Engineer', 'Frontend Developer', 'Full Stack Engineer', 'Data Analyst'].map(r => (
                <option key={r} value={r} className="bg-[#0b0e14]">{r}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Real Interview Score Badge */}
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-black">
          <Award className="w-4 h-4 text-amber-400" />
          <span>Interview Status: {avgMockScore !== null ? `${avgMockScore}% (Evaluated)` : 'Not assessed yet'}</span>
        </div>
      </motion.div>

      {/* Top 3 Stat Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div variants={cardVariants} className="p-4.5 rounded-2xl bg-[#0b0e14] border border-[#1e2638] flex items-center gap-3.5 shadow-md">
          <div className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-400 flex items-center justify-center font-bold">
            <FileQuestion className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold">Total Target Questions</p>
            <p className="text-2xl font-black text-white">{totalQuestions}</p>
            <p className="text-[10px] text-slate-400">{selectedCompany} • {selectedRole}</p>
          </div>
        </motion.div>

        <motion.div variants={cardVariants} className="p-4.5 rounded-2xl bg-[#0b0e14] border border-[#1e2638] flex items-center gap-3.5 shadow-md">
          <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center font-bold">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold">Completed Questions</p>
            <p className="text-2xl font-black text-white">{completedCount}</p>
            <p className="text-[10px] text-emerald-400 font-bold">{completionPct}% Progress</p>
          </div>
        </motion.div>

        <motion.div variants={cardVariants} className="p-4.5 rounded-2xl bg-[#0b0e14] border border-[#1e2638] flex items-center gap-3.5 shadow-md">
          <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center font-bold">
            <Bookmark className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold">Marked for Review</p>
            <p className="text-2xl font-black text-white">{reviewCount}</p>
            <p className="text-[10px] text-amber-400 font-bold">Revision Bookmarks</p>
          </div>
        </motion.div>
      </div>

      {/* Main Section: Question Bank + Filtering + Interactive Questions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Question Bank Listing */}
        <motion.div variants={cardVariants} className="lg:col-span-2 glass-card-interactive p-6 space-y-5 border-amber-500/20">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1e2638] pb-3">
            <div>
              <h3 className="font-extrabold text-white text-sm flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-amber-400" />
                {selectedCompany} ({selectedRole}) Question Bank
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Click questions to reveal ideal answers & key points</p>
            </div>

            {/* Mock Interview CTA */}
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setIsMockModalOpen(true)}
              className="btn-shimmer flex items-center gap-2 px-4 py-2 rounded-xl text-black font-extrabold text-xs shadow-md cursor-pointer"
            >
              <PlayCircle className="w-4 h-4 fill-black text-amber-400" />
              <span>Start Mock Simulator</span>
            </motion.button>
          </div>

          {/* Category & Difficulty Filter Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            {/* Category Filter Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {['All', 'Technical', 'HR', 'Behavioral', 'Projects', 'Situational'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40 shadow-sm'
                      : 'bg-[#0b0e14] text-slate-400 border border-[#1e2638] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Difficulty Selector */}
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="bg-[#0b0e14] border border-[#232d42] text-white text-xs font-semibold rounded-xl px-3 py-1.5 outline-none focus:border-amber-500/50 cursor-pointer"
            >
              <option value="All">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          {/* Question List Accordion */}
          <div className="space-y-3 pt-1">
            {filteredQuestions.length === 0 ? (
              <div className="text-center py-10 bg-[#0b0e14] rounded-xl border border-[#1e2638] text-slate-400 text-xs">
                No questions found for the selected filters.
              </div>
            ) : (
              filteredQuestions.map((q) => {
                const isExpanded = expandedQuestionId === q.id;
                const isAnswerRevealed = revealedAnswerIds[q.id];
                const isDone = completedIds.includes(q.id);
                const isReview = reviewIds.includes(q.id);

                return (
                  <motion.div 
                    key={q.id}
                    className={`rounded-2xl border transition-all ${
                      isDone 
                        ? 'bg-[#0b0e14]/60 border-emerald-500/30' 
                        : isExpanded 
                        ? 'bg-[#131822] border-amber-500/40 shadow-lg' 
                        : 'bg-[#0b0e14] border-[#1e2638] hover:border-slate-700'
                    }`}
                  >
                    {/* Question Header Row */}
                    <div 
                      onClick={() => setExpandedQuestionId(isExpanded ? null : q.id)}
                      className="p-4 flex items-start justify-between gap-3 cursor-pointer"
                    >
                      <div className="space-y-1.5 flex-1">
                        <div className="flex flex-wrap items-center gap-2 text-[10px]">
                          <span className={`px-2 py-0.5 rounded font-extrabold uppercase ${
                            q.category === 'Technical' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                            q.category === 'HR' ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' :
                            q.category === 'Projects' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                            'bg-slate-800 text-slate-300'
                          }`}>
                            {q.category}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300 font-bold">
                            {q.difficulty}
                          </span>
                          <span className="text-slate-400 font-mono">
                            Skill: {q.skill || 'General'}
                          </span>
                        </div>

                        <h4 className="font-bold text-white text-xs leading-relaxed">
                          {q.question}
                        </h4>
                      </div>

                      {/* Right Action Icons */}
                      <div className="flex items-center gap-2 shrink-0 pt-0.5" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => handleToggleCompleted(q.id)}
                          className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                            isDone ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40' : 'bg-slate-900 border-slate-700 text-slate-500 hover:text-white'
                          }`}
                          title="Mark Completed"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleToggleReview(q.id)}
                          className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                            isReview ? 'bg-amber-500/20 text-amber-400 border-amber-500/40' : 'bg-slate-900 border-slate-700 text-slate-500 hover:text-white'
                          }`}
                          title="Mark for Review"
                        >
                          <Bookmark className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Expanded Detail Body */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="px-4 pb-4 border-t border-[#1e2638] pt-3 space-y-3 text-xs"
                        >
                          <div className="flex items-center justify-between">
                            <button
                              onClick={() => handleToggleRevealAnswer(q.id)}
                              className="flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:underline cursor-pointer"
                            >
                              <Lightbulb className="w-3.5 h-3.5" />
                              <span>{isAnswerRevealed ? "Hide Ideal Answer" : "Reveal Ideal Answer & Key Points"}</span>
                            </button>

                            <span className="text-[10px] text-slate-400">Target Company: {q.company}</span>
                          </div>

                          {isAnswerRevealed && (
                            <motion.div 
                              initial={{ opacity: 0, y: -5 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="p-3.5 rounded-xl bg-[#0b0e14] border border-amber-500/30 space-y-2 text-slate-200"
                            >
                              <p className="font-semibold leading-relaxed">{q.idealAnswer}</p>

                              {q.keyPoints && (
                                <div className="pt-1 space-y-1 text-[11px] border-t border-[#1e2638]">
                                  <p className="font-bold text-amber-400">Key Takeaways & Structuring Points:</p>
                                  <ul className="list-disc list-inside text-slate-400 space-y-0.5">
                                    {q.keyPoints.map((kp, kpIdx) => (
                                      <li key={kpIdx}>{kp}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </motion.div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })
            )}
          </div>
        </motion.div>

        {/* Right 1 Col: Mock Interview History & Skill Recommendations */}
        <div className="space-y-6">
          {/* Mock Interview Launch Card */}
          <motion.div variants={cardVariants} className="glass-card-interactive p-5 space-y-4 border-amber-500/30">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white text-xs uppercase tracking-wider">AI Mock Simulator</h4>
                <p className="text-[10px] text-slate-400">Practice questions with self-assessment rating</p>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsMockModalOpen(true)}
              className="btn-shimmer w-full py-3 rounded-xl text-black font-extrabold text-xs shadow-lg cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Launch Mock Interview</span>
              <PlayCircle className="w-4 h-4 fill-black text-amber-400" />
            </motion.button>
          </motion.div>

          {/* Recent Mock Attempts History */}
          <motion.div variants={cardVariants} className="glass-card-interactive p-5 space-y-3 border-amber-500/20">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider border-b border-[#1e2638] pb-2">
              Recent Mock Attempts ({mockCount})
            </h4>

            {mockCount === 0 ? (
              <p className="text-xs text-slate-400 py-3 text-center">No mock attempts completed yet.</p>
            ) : (
              <div className="space-y-2 text-xs">
                {mockAttempts.map((m) => (
                  <div key={m.id} className="p-3 rounded-xl bg-[#0b0e14] border border-[#1e2638] flex items-center justify-between">
                    <div>
                      <p className="font-bold text-white text-xs">{m.company} ({m.role})</p>
                      <p className="text-[10px] text-slate-400">{m.date} • {m.questionCount} Qs</p>
                    </div>
                    <span className="font-mono font-bold text-emerald-400 text-xs px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                      {m.scoreStr}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Recommended Questions for Skill Gap */}
          {missingSkills.length > 0 && (
            <motion.div variants={cardVariants} className="p-4.5 rounded-2xl bg-gradient-to-r from-amber-500/15 via-[#131822] to-[#131822] border border-amber-500/40 space-y-2 text-xs">
              <p className="font-bold text-amber-400 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" /> Recommended for Skill Gap
              </p>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                Skill Gap identified <strong className="text-white">{missingSkills.slice(0, 2).join(', ')}</strong> as target areas. Technical preparation questions have been added to your bank above!
              </p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Mock Interview Modal Component */}
      <MockInterviewModal
        isOpen={isMockModalOpen}
        onClose={() => setIsMockModalOpen(false)}
        company={selectedCompany}
        role={selectedRole}
        interviewType={interviewType}
        difficulty={selectedDifficulty !== "All" ? selectedDifficulty : "Medium"}
        questions={filteredQuestions}
        onCompleteMock={handleMockCompleted}
      />
    </motion.div>
  );
}
