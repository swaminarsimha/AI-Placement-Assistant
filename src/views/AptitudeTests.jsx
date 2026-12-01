import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calculator, 
  Puzzle, 
  BookOpen, 
  PlayCircle, 
  FileText, 
  Clock, 
  Target, 
  BarChart2, 
  Award, 
  ChevronRight, 
  Lightbulb,
  Sparkles,
  Check,
  X,
  History,
  TrendingUp,
  SlidersHorizontal,
  Code
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

export default function AptitudeTests({ aptitudeData, onStartQuiz }) {
  const [activeCategoryTab, setActiveCategoryTab] = useState('Quantitative');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedQuestionCount, setSelectedQuestionCount] = useState(10);
  const [selectedDuration, setSelectedDuration] = useState(10); // minutes
  const [selectedTestType, setSelectedTestType] = useState('Full Aptitude Test');
  const [toastMessage, setToastMessage] = useState(null);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [scoreChartType, setScoreChartType] = useState('area'); // 'area' | 'bar'

  // Extract actual completed attempt history from persistent application state
  const testAttempts = useMemo(() => {
    return Array.isArray(aptitudeData?.testAttempts) ? aptitudeData.testAttempts : [];
  }, [aptitudeData]);

  // Calculate dynamic dashboard stats from actual attempts
  const testsTaken = testAttempts.length;
  const avgScore = testsTaken > 0 ? Math.round(testAttempts.reduce((sum, a) => sum + (a.pct || 0), 0) / testsTaken) : 0;
  const bestScore = testsTaken > 0 ? Math.max(...testAttempts.map(a => a.pct || 0)) : 0;

  // Build dynamic score history chart data from actual attempts
  const scoreHistory = useMemo(() => {
    if (testAttempts.length === 0) {
      return [{ date: "No Data", score: 0 }];
    }
    return testAttempts.slice(-6).map(a => ({
      date: a.date || "Attempt",
      score: a.pct || 0
    }));
  }, [testAttempts]);

  const showToast = (msg, type = 'success') => {
    setToastMessage({ msg, type });
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleLaunchTest = ({
    cat = activeCategoryTab,
    top = "All",
    diff = selectedDifficulty,
    qCount = selectedQuestionCount,
    dur = selectedDuration,
    title
  } = {}) => {
    const config = {
      category: cat,
      topic: top,
      difficulty: diff,
      questionCount: parseInt(qCount, 10) || 10,
      durationMinutes: parseInt(dur, 10) || 10,
      topicTitle: title || (cat !== "All" ? `${cat} Assessment` : "Full Aptitude Assessment")
    };

    showToast(`Launching ${config.topicTitle} (${config.difficulty} • ${config.questionCount} Qs)`, 'info');
    if (onStartQuiz) {
      setTimeout(() => onStartQuiz(config), 300);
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

      {/* Top 4 Category Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Quantitative Aptitude */}
        <motion.div 
          variants={cardVariants}
          whileHover={{ y: -4, scale: 1.02 }}
          className="glass-card-interactive p-5 space-y-4 flex flex-col justify-between border-amber-500/20 group"
        >
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center shadow-lg shadow-amber-500/10 group-hover:scale-110 transition-transform">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-sm group-hover:text-amber-400 transition-colors">Quantitative Aptitude</h3>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                Numbers, arithmetic, algebra, geometry and data interpretation.
              </p>
            </div>
          </div>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleLaunchTest({ cat: 'Quantitative', title: 'Quantitative Practice Test' })}
            className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-amber-500/40 text-amber-400 bg-amber-500/10 hover:bg-amber-500/20 text-xs font-bold transition-all cursor-pointer shadow-sm shadow-amber-500/10"
          >
            <span>Start Quantitative</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </motion.button>
        </motion.div>

        {/* Logical Reasoning */}
        <motion.div 
          variants={cardVariants}
          whileHover={{ y: -4, scale: 1.02 }}
          className="glass-card-interactive p-5 space-y-4 flex flex-col justify-between border-blue-500/20 group"
        >
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-400 flex items-center justify-center shadow-lg shadow-blue-500/10 group-hover:scale-110 transition-transform">
              <Puzzle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-sm group-hover:text-blue-400 transition-colors">Logical Reasoning</h3>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                Puzzles, seating arrangement, series, coding-decoding and more.
              </p>
            </div>
          </div>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleLaunchTest({ cat: 'Logical Reasoning', title: 'Logical Reasoning Practice' })}
            className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-blue-500/40 text-blue-400 bg-blue-500/10 hover:bg-blue-500/20 text-xs font-bold transition-all cursor-pointer shadow-sm shadow-blue-500/10"
          >
            <span>Start Logical</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </motion.button>
        </motion.div>

        {/* Verbal Ability */}
        <motion.div 
          variants={cardVariants}
          whileHover={{ y: -4, scale: 1.02 }}
          className="glass-card-interactive p-5 space-y-4 flex flex-col justify-between border-emerald-500/20 group"
        >
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/10 group-hover:scale-110 transition-transform">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-sm group-hover:text-emerald-400 transition-colors">Verbal Ability</h3>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                Vocabulary, reading comprehension, grammar and sentence correction.
              </p>
            </div>
          </div>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleLaunchTest({ cat: 'Verbal Ability', title: 'Verbal Ability Practice' })}
            className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-emerald-500/40 text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 text-xs font-bold transition-all cursor-pointer shadow-sm shadow-emerald-500/10"
          >
            <span>Start Verbal</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </motion.button>
        </motion.div>

        {/* Performance Overview Donut Card */}
        <motion.div 
          variants={cardVariants}
          whileHover={{ y: -6, scale: 1.02 }}
          className="glass-card-interactive p-5 flex flex-col justify-between text-center relative border-blue-500/60 shadow-[0_0_30px_rgba(59,130,246,0.3)] overflow-hidden group"
        >
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/20 via-cyan-500/15 to-transparent blur-2xl animate-pulse pointer-events-none" />

          <span className="text-xs font-black text-cyan-400 self-start uppercase tracking-wider relative z-10 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
            Performance Overview
          </span>

          {/* Donut Gauge */}
          <div className="relative my-2 w-32 h-32 self-center flex items-center justify-center relative z-10">
            <svg className="absolute inset-0 w-full h-full transform animate-conic-spin text-cyan-400/50" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="47" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 10" fill="none" />
            </svg>

            <svg className="w-full h-full transform -rotate-90 p-1" viewBox="0 0 36 36">
              <defs>
                <linearGradient id="aptitudeBlueNeonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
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
                animate={{ strokeDasharray: `${avgScore}, 100` }}
                transition={{ duration: 1.6, ease: "easeOut" }}
                stroke="url(#aptitudeBlueNeonGrad)"
                strokeWidth="3.8"
                strokeLinecap="round"
                fill="none"
                className="drop-shadow-[0_0_18px_rgba(59,130,246,0.95)]"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <motion.span 
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, type: "spring" }}
                className="text-2xl font-black score-blue-neon animate-score-beat"
              >
                {avgScore}%
              </motion.span>
              <span className="text-[9px] text-cyan-300 font-black uppercase tracking-wider">Accuracy</span>
            </div>
          </div>

          <div className="space-y-2 relative z-10">
            <div className="grid grid-cols-3 gap-1 pt-2 border-t border-[#1e2638] text-[10px]">
              <div>
                <span className="text-slate-400 block font-semibold">Tests Taken</span>
                <span className="font-mono font-bold text-white text-xs">{testsTaken}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-semibold">Avg. Score</span>
                <span className="font-mono font-bold text-cyan-400 text-xs">{avgScore}%</span>
              </div>
              <div>
                <span className="text-slate-400 block font-semibold">Best Score</span>
                <span className="font-mono font-bold text-blue-400 text-xs">{bestScore}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Middle Grid: Custom Timed Assessment Config Panel + Score History */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Interactive Custom Test Configuration Panel (2 Cols) */}
        <motion.div 
          variants={cardVariants}
          className="lg:col-span-2 glass-card-interactive p-6 space-y-5 flex flex-col justify-between border-amber-500/30"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1e2638] pb-4">
              <div>
                <h3 className="font-bold text-white text-sm flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-500 animate-pulse" /> Timed Assessment Setup
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">Configure category, difficulty, question count, and timer duration</p>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleLaunchTest({ title: `${activeCategoryTab} Custom Test` })}
                className="btn-shimmer flex items-center gap-2 px-5 py-2.5 rounded-xl text-black font-extrabold text-xs shadow-lg shadow-amber-500/20 cursor-pointer"
              >
                <span>Start Configured Test</span>
                <PlayCircle className="w-4 h-4 fill-black text-amber-500" />
              </motion.button>
            </div>

            {/* Config Selectors Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase tracking-wider">Category</label>
                <select
                  value={activeCategoryTab}
                  onChange={(e) => setActiveCategoryTab(e.target.value)}
                  className="w-full bg-[#0b0e14] border border-[#232d42] text-white text-xs font-semibold rounded-xl px-3 py-2 outline-none focus:border-amber-500/50 cursor-pointer"
                >
                  <option value="Quantitative">Quantitative</option>
                  <option value="Logical Reasoning">Logical Reasoning</option>
                  <option value="Verbal Ability">Verbal Ability</option>
                  <option value="Technical">Technical</option>
                  <option value="All">All Categories</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase tracking-wider">Difficulty</label>
                <select
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                  className="w-full bg-[#0b0e14] border border-[#232d42] text-white text-xs font-semibold rounded-xl px-3 py-2 outline-none focus:border-amber-500/50 cursor-pointer"
                >
                  <option value="All">All Difficulties</option>
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase tracking-wider">Questions</label>
                <select
                  value={selectedQuestionCount}
                  onChange={(e) => setSelectedQuestionCount(parseInt(e.target.value, 10))}
                  className="w-full bg-[#0b0e14] border border-[#232d42] text-white text-xs font-semibold rounded-xl px-3 py-2 outline-none focus:border-amber-500/50 cursor-pointer"
                >
                  <option value={5}>5 Questions</option>
                  <option value={10}>10 Questions</option>
                  <option value={15}>15 Questions</option>
                  <option value={20}>20 Questions</option>
                  <option value={30}>30 Questions</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase tracking-wider">Timer Duration</label>
                <select
                  value={selectedDuration}
                  onChange={(e) => setSelectedDuration(parseInt(e.target.value, 10))}
                  className="w-full bg-[#0b0e14] border border-[#232d42] text-white text-xs font-semibold rounded-xl px-3 py-2 outline-none focus:border-amber-500/50 cursor-pointer"
                >
                  <option value={5}>5 Minutes</option>
                  <option value={10}>10 Minutes</option>
                  <option value={15}>15 Minutes</option>
                  <option value={30}>30 Minutes</option>
                  <option value={60}>60 Minutes</option>
                  <option value={90}>90 Minutes</option>
                </select>
              </div>
            </div>

            {/* Setup Feature Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-[#0b0e14] border border-[#1e2638] text-center space-y-1">
                <FileText className="w-4 h-4 text-amber-400 mx-auto" />
                <p className="font-extrabold text-white text-xs">{selectedQuestionCount} Qs</p>
                <p className="text-[10px] text-slate-400">Target Count</p>
              </div>
              <div className="p-3 rounded-xl bg-[#0b0e14] border border-[#1e2638] text-center space-y-1">
                <Clock className="w-4 h-4 text-amber-400 mx-auto" />
                <p className="font-extrabold text-white text-xs">{selectedDuration} min</p>
                <p className="text-[10px] text-slate-400">Active Timer</p>
              </div>
              <div className="p-3 rounded-xl bg-[#0b0e14] border border-[#1e2638] text-center space-y-1">
                <Target className="w-4 h-4 text-amber-400 mx-auto" />
                <p className="font-extrabold text-white text-xs">{selectedDifficulty}</p>
                <p className="text-[10px] text-slate-400">Difficulty Filter</p>
              </div>
              <div className="p-3 rounded-xl bg-[#0b0e14] border border-[#1e2638] text-center space-y-1">
                <BarChart2 className="w-4 h-4 text-amber-400 mx-auto" />
                <p className="font-extrabold text-white text-xs">Auto-Submit</p>
                <p className="text-[10px] text-slate-400">On Timeout</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Score History Chart Panel (1 Col) */}
        <motion.div 
          variants={cardVariants}
          className="glass-card-interactive p-5 space-y-3 flex flex-col justify-between border-amber-500/40 relative overflow-hidden"
        >
          <div className="flex items-center justify-between border-b border-[#1e2638] pb-2.5">
            <div className="flex items-center gap-2">
              <div className="p-1 rounded-lg bg-amber-500/15 text-amber-400 border border-amber-500/30">
                <TrendingUp className="w-4 h-4 animate-pulse" />
              </div>
              <div>
                <h3 className="font-black text-white text-xs tracking-tight">Score History</h3>
                <p className="text-[9px] text-slate-400">Actual Accuracy Trend</p>
              </div>
            </div>

            <div className="flex items-center gap-1 bg-[#0b0e14] p-0.5 rounded-lg border border-[#1e2638]">
              <button
                type="button"
                onClick={() => setScoreChartType('area')}
                className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all cursor-pointer ${
                  scoreChartType === 'area' ? 'bg-amber-500 text-black shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
              >
                Trend
              </button>
              <button
                type="button"
                onClick={() => setScoreChartType('bar')}
                className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all cursor-pointer ${
                  scoreChartType === 'bar' ? 'bg-amber-500 text-black shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
              >
                Bars
              </button>
            </div>
          </div>

          <div className="h-44 w-full pt-1 relative">
            <ResponsiveContainer width="100%" height="100%">
              {scoreChartType === 'area' ? (
                <AreaChart data={scoreHistory}>
                  <defs>
                    <linearGradient id="scoreGlowGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.5}/>
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" stroke="#64748b" fontSize={10} tickLine={false} />
                  <YAxis domain={[0, 100]} stroke="#64748b" fontSize={10} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#0b0e14', 
                      borderColor: '#f59e0b90', 
                      borderRadius: '12px', 
                      fontSize: '11px', 
                      color: '#fff'
                    }} 
                    formatter={(val) => [`${val}% Accuracy`, 'Score']}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="score" 
                    stroke="#f59e0b" 
                    strokeWidth={3} 
                    fillOpacity={1} 
                    fill="url(#scoreGlowGradient)" 
                    dot={{ fill: '#f59e0b', r: 4, stroke: '#fff', strokeWidth: 1.5 }}
                  />
                </AreaChart>
              ) : (
                <BarChart data={scoreHistory}>
                  <XAxis dataKey="date" stroke="#64748b" fontSize={10} tickLine={false} />
                  <YAxis domain={[0, 100]} stroke="#64748b" fontSize={10} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#0b0e14', 
                      borderColor: '#f59e0b90', 
                      borderRadius: '12px', 
                      fontSize: '11px', 
                      color: '#fff' 
                    }} 
                    formatter={(val) => [`${val}% Accuracy`, 'Score']}
                  />
                  <Bar dataKey="score" fill="#f59e0b" radius={[6, 6, 0, 0]} />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Bottom Grid: Recent Test Attempts */}
      <motion.div 
        variants={cardVariants}
        className="glass-card-interactive p-6 space-y-4 border-amber-500/20"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-white text-sm flex items-center gap-1.5">
            <History className="w-4 h-4 text-amber-400" /> Recent Attempt History
          </h3>
          <button 
            onClick={() => setShowHistoryModal(true)}
            className="text-xs text-amber-400 font-bold hover:underline cursor-pointer"
          >
            View Full History ({testAttempts.length})
          </button>
        </div>

        {testAttempts.length === 0 ? (
          <div className="text-center py-8 bg-[#0b0e14] rounded-xl border border-[#1e2638] text-slate-400 text-xs">
            <Award className="w-8 h-8 text-amber-500/50 mx-auto mb-2" />
            <p className="font-bold text-white">No tests completed yet.</p>
            <p className="text-[11px] mt-0.5">Click 'Start Configured Test' above to take your first test.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {testAttempts.slice(0, 3).map((attempt) => (
              <motion.div 
                key={attempt.id} 
                whileHover={{ x: 4, borderColor: "rgba(245, 158, 11, 0.4)" }}
                className="p-3.5 rounded-xl bg-[#0b0e14] border border-[#1e2638] flex items-center justify-between cursor-pointer transition-all shadow-sm"
              >
                <div>
                  <p className="font-bold text-white text-xs">{attempt.topicTitle || attempt.category}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {attempt.correct}/{attempt.questionCount} Correct • {attempt.durationMinutes || 10} min
                  </p>
                  <p className="text-[9px] text-slate-500">{attempt.date} {attempt.time ? `• ${attempt.time}` : ''}</p>
                </div>
                <div className="text-right">
                  <span className="font-mono font-bold text-emerald-400 text-sm block">{attempt.pct}%</span>
                  <span className="text-[9px] font-bold text-amber-400 uppercase">{attempt.difficulty || 'All'}</span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Modal: Full Test Attempt History */}
      <AnimatePresence>
        {showHistoryModal && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-card w-full max-w-xl bg-[#0b0e14] border-amber-500/40 p-6 space-y-4 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#1e2638] pb-3">
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <History className="w-5 h-5 text-amber-500" /> Complete Test Attempt History
                </h3>
                <button onClick={() => setShowHistoryModal(false)} className="text-slate-400 hover:text-white cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {testAttempts.length === 0 ? (
                <p className="text-xs text-slate-400 py-6 text-center">No tests completed yet.</p>
              ) : (
                <div className="space-y-2.5 max-h-[60vh] overflow-y-auto pr-1">
                  {testAttempts.map((attempt) => (
                    <div key={attempt.id} className="p-3 rounded-xl bg-[#131822] border border-[#232d42] flex items-center justify-between text-xs">
                      <div>
                        <p className="font-bold text-white">{attempt.topicTitle || attempt.category}</p>
                        <p className="text-[10px] text-slate-400">
                          {attempt.date} {attempt.time ? `at ${attempt.time}` : ''} • {attempt.correct}/{attempt.questionCount} Correct • {attempt.difficulty || 'All'}
                        </p>
                      </div>
                      <span className="font-mono font-bold text-emerald-400 text-xs px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                        {attempt.pct}%
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="pt-2 flex justify-end">
                <button 
                  onClick={() => setShowHistoryModal(false)}
                  className="px-4 py-2 rounded-xl bg-amber-500 text-black font-bold text-xs hover:bg-amber-600 transition-all cursor-pointer"
                >
                  Close History
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
