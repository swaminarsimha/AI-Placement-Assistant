import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RefreshCw,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  Lightbulb,
  Layers,
  FileCheck2,
  Target,
  SlidersHorizontal,
  FileText,
  UploadCloud,
  Sparkles,
  Copy,
  Check,
  Info,
  Zap,
  ShieldCheck,
  Trash2,
  X
} from 'lucide-react';

export default function ResumeAnalyzer({
  uploadedResume,
  userProfile,
  onOpenUploadModal,
  onReanalyze,
  onClearResume
}) {
  const [isReanalyzing, setIsReanalyzing] = useState(false);
  const [copiedVerb, setCopiedVerb] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const [selectedExampleModal, setSelectedExampleModal] = useState(false);
  const [activeSuggestionModal, setActiveSuggestionModal] = useState(null);

  const hasResume = Boolean(uploadedResume && uploadedResume.rawText);
  const candidateLabel = (userProfile?.name && userProfile.name.trim()) ? userProfile.name : 'Guest Candidate';
  const data = hasResume ? uploadedResume : null;

  const showToast = (msg, type = 'success') => {
    setToastMessage({ msg, type });
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleReanalyze = () => {
    if (!hasResume || !uploadedResume?.rawText) {
      showToast("Upload a resume before running analysis.", "info");
      return;
    }
    setIsReanalyzing(true);
    showToast("Re-analyzing extracted resume document text...", "info");
    setTimeout(() => {
      if (onReanalyze) {
        onReanalyze(uploadedResume.rawText, uploadedResume.name, uploadedResume.size);
      }
      setIsReanalyzing(false);
      showToast("ATS Analysis Complete! Score & attributes updated.", "success");
    }, 600);
  };

  const handleCopyVerb = (verb) => {
    navigator.clipboard?.writeText(verb);
    setCopiedVerb(verb);
    showToast(`Copied "${verb}" to clipboard!`, "success");
    setTimeout(() => setCopiedVerb(null), 2000);
  };

  const formattedSize = data?.size
    ? (data.size >= 1024 ? `${(data.size / 1024).toFixed(1)} KB` : `${data.size} bytes`)
    : 'Not uploaded';

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.03
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 300, damping: 24 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    show: { opacity: 1, x: 0 }
  };

  const rowVariants = {
    hidden: { opacity: 0, x: -12 },
    show: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 350, damping: 25 }
    }
  };

  const formattingPassed = hasResume && data.formattingSummary?.startsWith('Passed');

  return (
    <motion.div
      className="space-y-6 pb-20 relative"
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
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>{toastMessage.msg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Laser Scanning Effect Overlay during Re-analyze */}
      <AnimatePresence>
        {isReanalyzing && (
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
              className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_20px_#f59e0b]"
            />
            <div className="absolute inset-0 bg-amber-500/5 backdrop-blur-[1px]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Resume Header Banner */}
      <motion.div
        variants={cardVariants}
        className="glass-card p-5 border-l-4 border-l-amber-500 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 relative overflow-hidden"
      >
        <div className="flex items-center gap-4 w-full lg:w-auto">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500/20 via-amber-600/10 to-amber-700/30 border border-amber-500/40 text-amber-400 flex items-center justify-center shrink-0 shadow-lg shadow-amber-500/10">
            <FileText className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider flex items-center gap-1">
                <Zap className="w-3 h-3 text-amber-400 fill-amber-400" /> {candidateLabel}
              </span>
              {hasResume ? (
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 font-bold text-[10px] border border-emerald-500/30 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> Parsed from File
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-bold text-[10px] border border-slate-700 flex items-center gap-1">
                  <Info className="w-3 h-3 text-amber-400" /> No Resume Uploaded
                </span>
              )}
            </div>
            <h3 className="text-base font-bold text-white tracking-tight truncate mt-0.5">
              {hasResume ? data.name : 'No Resume Uploaded'}
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">
              {hasResume
                ? `Size: ${formattedSize} • Words: ${data.wordCount || 0} • Last Scanned: ${data.uploadedAt}`
                : 'Upload a PDF, DOCX, or TXT resume to extract skills, sections, and ATS feedback.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto shrink-0">
          {hasResume && (
            <>
              <button
                type="button"
                onClick={handleReanalyze}
                className="flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-900/60 hover:text-white text-slate-300 text-xs font-semibold transition-all cursor-pointer hover:border-amber-500/40"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isReanalyzing ? 'animate-spin text-amber-400' : ''}`} />
                <span>Re-analyze</span>
              </button>

              {onClearResume && (
                <button
                  type="button"
                  onClick={() => {
                    onClearResume();
                    showToast("Cleared active resume analysis.", "info");
                  }}
                  className="flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 text-red-300 text-xs font-semibold transition-all cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
              )}
            </>
          )}

          <button
            type="button"
            onClick={onOpenUploadModal}
            className="btn-shimmer flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-black text-xs font-bold transition-all shadow-md shadow-amber-500/20 cursor-pointer"
          >
            <UploadCloud className="w-4 h-4 text-black" />
            <span>{hasResume ? 'Upload New Resume' : 'Upload Resume'}</span>
          </button>
        </div>
      </motion.div>

      {/* Top Cards Grid (3 Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: ATS Compatibility Score */}
        <motion.div
          variants={cardVariants}
          className="glass-card-interactive p-6 flex flex-col items-center justify-between text-center relative overflow-hidden"
        >
          <div className="w-full flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              ATS Compatibility Score
              <span
                className="w-4 h-4 rounded-full border border-slate-600 text-[10px] text-slate-400 inline-flex items-center justify-center cursor-help"
                title="Calculated from contact header, education, technical skills, projects/experience, and action verbs/metrics"
              >
                i
              </span>
            </span>
            <Sparkles className="w-4 h-4 text-amber-400 opacity-60" />
          </div>

          <div className="relative my-5 w-36 h-36 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-cyan-500/10 blur-xl" />

            <svg className="w-full h-full transform -rotate-90 p-1" viewBox="0 0 36 36">
              <path
                className="text-slate-800"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <motion.path
                className="text-cyan-400 drop-shadow-[0_0_14px_rgba(6,182,212,0.8)]"
                initial={{ strokeDasharray: "0, 100" }}
                animate={{ strokeDasharray: `${hasResume ? data.atsScore : 0}, 100` }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                strokeWidth="3.8"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center px-2">
              {hasResume ? (
                <>
                  <span className="text-3xl font-black score-cyber-neon tracking-tight">
                    {data.atsScore}%
                  </span>
                  <span className="px-2.5 py-0.5 mt-1 rounded-full bg-cyan-500/20 text-[10px] font-black text-cyan-300 uppercase tracking-wider border border-cyan-500/40">
                    {data.scoreBadge}
                  </span>
                </>
              ) : (
                <>
                  <span className="text-sm font-extrabold text-slate-200 leading-tight">
                    Not Available
                  </span>
                  <span className="px-2 py-0.5 mt-1.5 rounded-full bg-slate-800 text-[10px] font-bold text-slate-400 uppercase tracking-wider border border-slate-700">
                    Not Analyzed
                  </span>
                </>
              )}
            </div>
          </div>

          {hasResume ? (
            <div className="w-full space-y-2 text-left">
              <p className="text-xs text-slate-300 text-center leading-relaxed">{data.atsMessage}</p>
              <div className="pt-2 border-t border-[#1e2638] space-y-1 text-[11px]">
                {(data.atsFactors || []).map((factor, idx) => (
                  <div key={idx} className="flex items-center justify-between text-slate-400">
                    <span>{factor.label}</span>
                    <span className="font-mono font-bold text-cyan-300">{factor.points}/{factor.maxPoints}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
              Upload a PDF, DOCX, or TXT resume to calculate your ATS compatibility score from actual document content.
            </p>
          )}
        </motion.div>

        {/* Card 2: Formatting Check */}
        <motion.div
          variants={cardVariants}
          className="glass-card-interactive p-6 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between border-b border-[#1e2638] pb-3 gap-2">
            <span className="text-xs font-semibold text-slate-300 flex items-center gap-2">
              {hasResume ? (
                formattingPassed ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <AlertTriangle className="w-4 h-4 text-amber-400" />
              ) : (
                <Info className="w-4 h-4 text-slate-400" />
              )}
              Formatting Check
            </span>
            <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
              !hasResume
                ? 'text-slate-400 bg-slate-800 border-slate-700'
                : formattingPassed
                  ? 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30'
                  : 'text-amber-300 bg-amber-500/15 border-amber-500/30'
            }`}>
              {hasResume ? data.formattingSummary : 'Not Analyzed'}
            </span>
          </div>

          {hasResume ? (
            <div className="my-3 space-y-2 text-xs">
              {(data.formattingChecks || []).map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="flex items-center justify-between gap-2 p-2 rounded-lg bg-[#0b0e14]/60 border border-[#1e2638]"
                >
                  <span className="text-slate-300 font-medium">{item.label}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold flex items-center gap-1 shrink-0 ${
                      item.passed
                        ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                        : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                    }`}
                  >
                    {item.passed ? <Check className="w-3 h-3 text-emerald-400" /> : <AlertTriangle className="w-3 h-3 text-amber-400" />}
                    <span>{item.status}</span>
                  </span>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center py-8 text-center space-y-2">
              <p className="text-xs font-semibold text-slate-300">Not Analyzed</p>
              <p className="text-[11px] text-slate-400 max-w-xs leading-relaxed">
                Upload a resume to audit section headings, contact header, bullet formatting, word count, and line structure.
              </p>
            </div>
          )}
        </motion.div>

        {/* Card 3: Content Breakdown */}
        <motion.div
          variants={cardVariants}
          className="glass-card-interactive p-6 flex flex-col justify-between space-y-3"
        >
          <div className="flex items-center justify-between border-b border-[#1e2638] pb-3">
            <span className="text-xs font-semibold text-slate-300 flex items-center gap-2">
              <Layers className="w-4 h-4 text-amber-500" /> Content Breakdown
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border border-slate-700 bg-slate-800/80 text-slate-300">
              {hasResume ? `${data.contentBreakdown?.length || 7} Categories` : 'Not Analyzed'}
            </span>
          </div>

          {hasResume ? (
            <>
              <div className="space-y-2.5 text-xs">
                {(data.contentBreakdown || []).map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-300 font-medium">{item.label}</span>
                      <span className="text-amber-400 font-bold">{item.pct}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800/80 rounded-full overflow-hidden border border-slate-700/50">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.pct}%` }}
                        transition={{ duration: 0.7, delay: 0.05 * idx, ease: "easeOut" }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-[#1e2638] text-[11px] space-y-1">
                <p className="text-slate-300">
                  <span className="text-emerald-400 font-bold">Detected: </span>
                  {data.detectedSections?.length > 0 ? data.detectedSections.join(', ') : 'None'}
                </p>
                <p className="text-slate-400">
                  <span className="text-amber-400 font-bold">Missing: </span>
                  {data.missingSections?.length > 0 ? data.missingSections.join(', ') : 'None'}
                </p>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center py-8 text-center space-y-2">
              <p className="text-xs font-semibold text-slate-300">Not Analyzed</p>
              <p className="text-[11px] text-slate-400 max-w-xs leading-relaxed">
                Upload a resume to evaluate Contact Info, Summary, Education, Skills, Projects, Experience, and Certifications.
              </p>
            </div>
          )}
        </motion.div>
      </div>

      {/* Factual Document Parsing Breakdown */}
      <motion.div variants={cardVariants} className="glass-card p-6 space-y-4 border-amber-500/30">
        <div className="flex items-center justify-between border-b border-[#1e2638] pb-3 flex-wrap gap-2">
          <h3 className="font-bold text-white text-sm flex items-center gap-2">
            <FileText className="w-4 h-4 text-amber-500" />
            Factual Document Parsing Breakdown
          </h3>
          <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${
            hasResume
              ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30'
              : 'text-slate-400 bg-slate-800 border-slate-700'
          }`}>
            {hasResume ? 'Extracted Directly from Uploaded File' : 'Awaiting Resume'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-[#0b0e14] border border-[#1e2638]">
            <span className="text-slate-400 block text-[10px]">Name</span>
            <span className="font-bold text-white truncate block" title={hasResume ? data.extractedName : 'Not Detected'}>
              {hasResume ? data.extractedName : 'Not Detected'}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-[#0b0e14] border border-[#1e2638]">
            <span className="text-slate-400 block text-[10px]">Email</span>
            <span className="font-bold text-amber-400 truncate block" title={hasResume ? data.extractedEmail : 'Not Detected'}>
              {hasResume ? data.extractedEmail : 'Not Detected'}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-[#0b0e14] border border-[#1e2638]">
            <span className="text-slate-400 block text-[10px]">Phone</span>
            <span className="font-bold text-white truncate block" title={hasResume ? data.extractedPhone : 'Not Detected'}>
              {hasResume ? data.extractedPhone : 'Not Detected'}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-[#0b0e14] border border-[#1e2638]">
            <span className="text-slate-400 block text-[10px]">CGPA</span>
            <span className="font-bold text-emerald-400 truncate block">
              {hasResume ? data.extractedCgpa : 'Not Detected'}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-[#0b0e14] border border-[#1e2638]">
            <span className="text-slate-400 block text-[10px]">Degree & Branch</span>
            <span className="font-bold text-cyan-400 truncate block" title={hasResume ? (data.extractedEducation || data.extractedDegree) : 'Not Detected'}>
              {hasResume ? (data.extractedEducation || data.extractedDegree || 'Not Detected') : 'Not Detected'}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-[#0b0e14] border border-[#1e2638]">
            <span className="text-slate-400 block text-[10px]">College / University</span>
            <span className="font-bold text-white truncate block" title={hasResume ? data.extractedCollege : 'Not Detected'}>
              {hasResume ? data.extractedCollege : 'Not Detected'}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-[#0b0e14] border border-[#1e2638]">
            <span className="text-slate-400 block text-[10px]">Graduation Year</span>
            <span className="font-bold text-amber-300 truncate block">
              {hasResume ? (data.extractedGradYear || 'Not Detected') : 'Not Detected'}
            </span>
          </div>
        </div>

        {/* Resume-Detected Skills */}
        <div className="pt-3 border-t border-[#1e2638] space-y-2">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block">Resume-Detected Skills</span>
              <p className="text-[11px] text-slate-400 font-medium">
                {hasResume
                  ? 'Technical skills detected strictly from your uploaded resume document.'
                  : 'Upload a resume to extract technical skills from the document text.'}
              </p>
            </div>
            <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
              {hasResume ? `${data.extractedSkills?.length || 0} Detected` : 'No Resume'}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {!hasResume || !data.extractedSkills || data.extractedSkills.length === 0 ? (
              <span className="text-xs text-slate-400 italic">No skills detected</span>
            ) : (
              data.extractedSkills.map((skill, sIdx) => (
                <span key={sIdx} className="px-3 py-1 rounded-xl text-xs font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 shadow-sm">
                  {skill}
                </span>
              ))
            )}
          </div>
        </div>
      </motion.div>

      {/* Middle Row Grid: Missing Action Verbs & Content Signals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Missing Action Verbs & Weak Bullet Audit */}
        <motion.div
          variants={cardVariants}
          className="glass-card-interactive p-6 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-[#1e2638] pb-3">
            <span className="text-xs font-semibold text-slate-300 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" /> Missing Action Verbs
            </span>
            <span className="text-[10px] font-semibold text-amber-400">
              {hasResume ? 'Click to copy' : 'Not Analyzed'}
            </span>
          </div>

          {hasResume ? (
            <div className="space-y-4">
              <p className="text-xs text-slate-400">
                Recommended strong verbs not yet present in your resume. Click any verb to copy:
              </p>

              <div className="flex flex-wrap gap-2">
                {(data.missingActionVerbs || []).length === 0 ? (
                  <span className="text-xs text-emerald-400 font-semibold">
                    Great coverage — all tracked action verbs are already represented!
                  </span>
                ) : (
                  data.missingActionVerbs.map((verb, idx) => (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => handleCopyVerb(verb)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm ${
                        copiedVerb === verb
                          ? 'bg-emerald-500 text-black border border-emerald-400'
                          : 'bg-[#0b0e14] border border-amber-500/30 text-amber-400 hover:border-amber-400 hover:bg-amber-500/10'
                      }`}
                    >
                      {copiedVerb === verb ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3 h-3 opacity-60" />}
                      <span>{verb}</span>
                    </button>
                  ))
                )}
              </div>

              {data.actionVerbs && data.actionVerbs.length > 0 && (
                <div className="pt-2 border-t border-[#1e2638] text-[11px] text-slate-400">
                  <span className="text-emerald-400 font-bold">Detected in Resume: </span>
                  {data.actionVerbs.join(', ')}
                </div>
              )}

              {data.weakBullets && data.weakBullets.length > 0 && (
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 space-y-1.5 text-[11px]">
                  <p className="font-bold text-amber-300">Weak Bullet Phrasing Found ({data.weakBullets.length}):</p>
                  {data.weakBullets.slice(0, 3).map((wb, wIdx) => (
                    <div key={wIdx} className="text-slate-300">
                      <span className="text-slate-400">"{wb.original}"</span> → Try <strong className="text-amber-300">{wb.suggestedVerb}</strong>
                    </div>
                  ))}
                </div>
              )}

              <div className="pt-1 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedExampleModal(true)}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-700 bg-slate-900/60 text-slate-300 hover:text-white text-xs font-semibold transition-all cursor-pointer hover:border-amber-500/40"
                >
                  <span>View Examples</span>
                  <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
                </button>
              </div>
            </div>
          ) : (
            <div className="py-8 text-center space-y-2">
              <p className="text-xs font-semibold text-slate-300">Not Analyzed</p>
              <p className="text-[11px] text-slate-400">
                Upload a resume to inspect bullet points for weak verbs and get clickable replacement verbs.
              </p>
            </div>
          )}
        </motion.div>

        {/* Content Signals / Action Parts */}
        <motion.div
          variants={cardVariants}
          className="glass-card-interactive p-6 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-[#1e2638] pb-3">
            <span className="text-xs font-semibold text-slate-300 flex items-center gap-2">
              <FileCheck2 className="w-4 h-4 text-amber-500" /> Content Quality Signals
            </span>
            <span className="text-[10px] text-slate-400 font-semibold">
              {hasResume ? 'Document Audit' : 'Not Analyzed'}
            </span>
          </div>

          {hasResume ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(data.contentBreakdownBoxes || []).map((box, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-[#0b0e14] border border-[#1e2638] flex flex-col justify-between space-y-2.5"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-amber-400">
                      <FileCheck2 className="w-4 h-4 shrink-0" />
                      <span className="text-xs font-bold text-white">{box.title}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">{box.desc}</p>
                  </div>
                  <span className={`self-start px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${box.badgeColor}`}>
                    {box.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-8 text-center space-y-2">
              <p className="text-xs font-semibold text-slate-300">Not Analyzed</p>
              <p className="text-[11px] text-slate-400">
                Upload a resume to evaluate quantified metrics, technical keywords, action verbs, and bullet strength.
              </p>
            </div>
          )}
        </motion.div>
      </div>

      {/* Bottom Row Grid: Sections Overview & Top Suggestions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Resume Sections Overview Table */}
        <motion.div
          variants={cardVariants}
          className="glass-card-interactive p-6 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-[#1e2638] pb-3">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-amber-500" /> Resume Sections Overview
            </h3>
            <span className="text-[10px] text-slate-400">
              {hasResume ? `${data.sectionsOverview?.length || 0} Sections Audited` : 'Not Analyzed'}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="text-slate-400 font-medium border-b border-[#1e2638]">
                  <th className="py-2.5 px-2">Section</th>
                  <th className="py-2.5 px-2">Status</th>
                  <th className="py-2.5 px-2">Suggestions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1b2232] text-slate-200">
                {!hasResume ? (
                  <tr>
                    <td colSpan={3} className="py-8 text-center text-slate-400 italic">
                      Upload Resume to begin
                    </td>
                  </tr>
                ) : (
                  (data.sectionsOverview || []).map((item, idx) => (
                    <motion.tr
                      key={idx}
                      variants={rowVariants}
                      className="transition-colors"
                    >
                      <td className="py-3 px-2 font-semibold text-white whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <SlidersHorizontal className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          <span>{item.section}</span>
                        </div>
                      </td>
                      <td className="py-3 px-2">
                        {item.status === 'Good' ? (
                          <span className="inline-flex items-center gap-1 text-emerald-400 font-bold text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30">
                            <CheckCircle2 className="w-3 h-3" /> Good
                          </span>
                        ) : item.status === 'Improve' ? (
                          <span className="inline-flex items-center gap-1 text-amber-400 font-bold text-[10px] px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30">
                            <AlertTriangle className="w-3 h-3" /> Improve
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-red-400 font-bold text-[10px] px-2 py-0.5 rounded-full bg-red-500/15 border border-red-500/30">
                            <AlertTriangle className="w-3 h-3" /> Missing
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-2 text-slate-400 leading-snug">{item.statusText}</td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Top Suggestions to Improve */}
        <motion.div
          variants={cardVariants}
          className="glass-card-interactive p-6 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-[#1e2638] pb-3">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <Target className="w-4 h-4 text-amber-500" /> Top Suggestions to Improve
            </h3>
            <span className="text-[10px] text-amber-400 font-semibold">
              {hasResume ? `${data.topSuggestions?.length || 0} Recommendations` : '0 Recommendations'}
            </span>
          </div>

          {hasResume ? (
            <div className="space-y-3">
              {(data.topSuggestions || []).map((suggestion, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => {
                    setActiveSuggestionModal(suggestion);
                    showToast(`Tip #${idx + 1} expanded`, "info");
                  }}
                  className="w-full text-left p-3.5 rounded-xl bg-[#0b0e14] border border-[#1e2638] hover:border-amber-500/45 flex items-center justify-between gap-3 transition-all cursor-pointer group shadow-md"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                      <Target className="w-3.5 h-3.5" />
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed group-hover:text-white transition-colors">
                      {suggestion}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 transition-all shrink-0" />
                </button>
              ))}
            </div>
          ) : (
            <div className="py-10 text-center space-y-3">
              <p className="text-xs font-semibold text-slate-300">Upload a resume to receive feedback</p>
              <button
                type="button"
                onClick={onOpenUploadModal}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 font-bold text-xs hover:bg-amber-500/25 cursor-pointer"
              >
                <UploadCloud className="w-3.5 h-3.5" />
                <span>Upload Resume Now</span>
              </button>
            </div>
          )}
        </motion.div>
      </div>

      {/* Sticky Bottom Bar */}
      <motion.div
        variants={cardVariants}
        className="glass-card p-4 flex flex-wrap items-center justify-between gap-4 sticky bottom-4 z-20 shadow-2xl border-amber-500/30 backdrop-blur-xl"
      >
        <div className="flex items-center gap-4 text-xs text-slate-300 flex-wrap">
          <span className="flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-amber-500" />
            Resume File: <strong className="text-white">{hasResume ? data.name : 'No Resume Uploaded'}</strong>
          </span>
          <span className="text-slate-600 hidden sm:inline">|</span>
          <span className="text-slate-400">
            Last Analyzed: <span className="text-amber-400 font-semibold">{hasResume ? data.uploadedAt : 'Not uploaded yet'}</span>
          </span>
        </div>

        {hasResume ? (
          <button
            type="button"
            onClick={handleReanalyze}
            className="btn-shimmer flex items-center gap-2 px-5 py-2.5 rounded-xl text-black font-bold text-xs shadow-lg shadow-amber-500/20 cursor-pointer ml-auto"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-black ${isReanalyzing ? 'animate-spin' : ''}`} />
            <span>Re-analyze Resume</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onOpenUploadModal}
            className="btn-shimmer flex items-center gap-2 px-5 py-2.5 rounded-xl text-black font-bold text-xs shadow-lg shadow-amber-500/20 cursor-pointer ml-auto"
          >
            <UploadCloud className="w-3.5 h-3.5 text-black" />
            <span>Upload Resume</span>
          </button>
        )}
      </motion.div>

      {/* Modal: View Action Verb Examples */}
      <AnimatePresence>
        {selectedExampleModal && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-card w-full max-w-lg bg-[#0b0e14] border-amber-500/40 p-6 space-y-4 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#1e2638] pb-3">
                <h3 className="font-bold text-white text-sm flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500" /> Action Verb Examples in Action
                </h3>
                <button type="button" onClick={() => setSelectedExampleModal(false)} className="text-slate-400 hover:text-white cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-lg bg-[#131822] border border-[#232d42] space-y-1">
                  <span className="font-bold text-amber-400">Architected & Engineered:</span>
                  <p className="text-slate-300">"<strong>Architected</strong> distributed microservices using Node.js & React, improving API response times by 35%."</p>
                </div>

                <div className="p-3 rounded-lg bg-[#131822] border border-[#232d42] space-y-1">
                  <span className="font-bold text-amber-400">Orchestrated & Scaled:</span>
                  <p className="text-slate-300">"<strong>Orchestrated</strong> Docker containers on AWS ECS and <strong>scaled</strong> pipeline throughput to handle 50,000 requests/sec."</p>
                </div>

                <div className="p-3 rounded-lg bg-[#131822] border border-[#232d42] space-y-1">
                  <span className="font-bold text-amber-400">Optimized & Automated:</span>
                  <p className="text-slate-300">"<strong>Automated</strong> CI/CD workflows using GitHub Actions and <strong>optimized</strong> PostgreSQL query execution plans."</p>
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedExampleModal(false)}
                  className="px-4 py-2 rounded-lg bg-amber-500 text-black font-bold text-xs hover:bg-amber-600 transition-all cursor-pointer"
                >
                  Close Examples
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal: Interactive Suggestion Helper */}
      <AnimatePresence>
        {activeSuggestionModal && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-card w-full max-w-lg bg-[#0b0e14] border-amber-500/40 p-6 space-y-4 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#1e2638] pb-3">
                <h3 className="font-bold text-white text-sm flex items-center gap-2">
                  <Target className="w-4 h-4 text-amber-500" /> Optimization Guidance
                </h3>
                <button type="button" onClick={() => setActiveSuggestionModal(null)} className="text-slate-400 hover:text-white cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-3.5 rounded-xl bg-[#131822] border border-amber-500/30 text-xs text-slate-200 leading-relaxed">
                <strong className="text-amber-400 block mb-1">Recommended Action:</strong>
                {activeSuggestionModal}
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed">
                This recommendation was generated directly from your uploaded resume's detected sections, skills, metrics, and verb usage.
              </p>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveSuggestionModal(null)}
                  className="px-4 py-2 rounded-lg bg-amber-500 text-black font-bold text-xs hover:bg-amber-600 transition-all cursor-pointer"
                >
                  Got It!
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
