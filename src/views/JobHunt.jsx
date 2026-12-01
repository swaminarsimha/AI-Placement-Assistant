import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Search, 
  MapPin, 
  Clock, 
  ExternalLink, 
  Calendar, 
  CheckCircle2, 
  AlertCircle, 
  Trash2, 
  Sparkles, 
  Award, 
  Briefcase, 
  X, 
  Edit3, 
  ArrowUpDown,
  Filter,
  HelpCircle,
  Building2
} from 'lucide-react';
import CompanyLogo from '../components/CompanyLogo';
import JobApplicationModal from '../components/JobApplicationModal';

export default function JobHunt({ 
  jobApplications = [], 
  onAddJob, 
  onEditJob, 
  onDeleteJob, 
  onStatusChange,
  prefillData = null,
  clearPrefill = null
}) {
  const [activeStatusTab, setActiveStatusTab] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState('Newest');
  const [toastMessage, setToastMessage] = useState(null);

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [deletingJobId, setDeletingJobId] = useState(null);

  // Automatically open Add Modal if prefillData exists
  React.useEffect(() => {
    if (prefillData) {
      setEditingJob(null);
      setIsModalOpen(true);
    }
  }, [prefillData]);

  const showToast = (msg, type = 'success') => {
    setToastMessage({ msg, type });
    setTimeout(() => setToastMessage(null), 3000);
  };

  const applications = Array.isArray(jobApplications) ? jobApplications : [];

  // Filter & Search Logic
  const filteredJobs = useMemo(() => {
    let result = [...applications];

    // Filter by Status Tab
    if (activeStatusTab !== 'All') {
      result = result.filter(j => (j.status || '').toLowerCase() === activeStatusTab.toLowerCase());
    }

    // Filter by Search Term
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      result = result.filter(j => 
        (j.company || '').toLowerCase().includes(term) ||
        (j.role || '').toLowerCase().includes(term) ||
        (j.location || '').toLowerCase().includes(term)
      );
    }

    // Sorting
    result.sort((a, b) => {
      if (sortOption === 'Newest') {
        return new Date(b.createdAt || b.applicationDate || 0) - new Date(a.createdAt || a.applicationDate || 0);
      }
      if (sortOption === 'Oldest') {
        return new Date(a.createdAt || a.applicationDate || 0) - new Date(b.createdAt || b.applicationDate || 0);
      }
      if (sortOption === 'Company A-Z') {
        return (a.company || '').localeCompare(b.company || '');
      }
      if (sortOption === 'Deadline') {
        if (!a.deadline) return 1;
        if (!b.deadline) return -1;
        return new Date(a.deadline) - new Date(b.deadline);
      }
      return 0;
    });

    return result;
  }, [applications, activeStatusTab, searchTerm, sortOption]);

  // Dynamic Statistics Calculations
  const totalApps = applications.length;
  const appliedCount = applications.filter(j => j.status === 'Applied').length;
  const assessmentCount = applications.filter(j => j.status === 'Online Assessment').length;
  const interviewCount = applications.filter(j => j.status === 'Interview').length;
  const offerCount = applications.filter(j => j.status === 'Offer').length;
  const rejectedCount = applications.filter(j => j.status === 'Rejected').length;

  const handleSaveModal = (jobPayload) => {
    if (editingJob) {
      if (onEditJob) onEditJob(jobPayload);
      showToast(`Updated application for ${jobPayload.company}`, 'success');
    } else {
      if (onAddJob) onAddJob(jobPayload);
      showToast(`Added application for ${jobPayload.company}`, 'success');
    }
    if (clearPrefill) clearPrefill();
  };

  const handleConfirmDelete = () => {
    if (deletingJobId && onDeleteJob) {
      onDeleteJob(deletingJobId);
      showToast('Application deleted successfully.', 'info');
    }
    setDeletingJobId(null);
  };

  const handleOpenJobUrl = (url) => {
    if (url && url.startsWith('http')) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      showToast('No job link provided.', 'info');
    }
  };

  // Motion Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.04 } }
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

      {/* Metrics Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
        <motion.div variants={cardVariants} className="p-3.5 rounded-2xl bg-[#0b0e14] border border-[#1e2638] space-y-1">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total</span>
          <p className="text-2xl font-black text-white">{totalApps}</p>
        </motion.div>

        <motion.div variants={cardVariants} className="p-3.5 rounded-2xl bg-[#0b0e14] border border-[#1e2638] space-y-1">
          <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider">Applied</span>
          <p className="text-2xl font-black text-amber-400">{appliedCount}</p>
        </motion.div>

        <motion.div variants={cardVariants} className="p-3.5 rounded-2xl bg-[#0b0e14] border border-[#1e2638] space-y-1">
          <span className="text-[10px] text-purple-400 font-bold uppercase tracking-wider">Assessment</span>
          <p className="text-2xl font-black text-purple-400">{assessmentCount}</p>
        </motion.div>

        <motion.div variants={cardVariants} className="p-3.5 rounded-2xl bg-[#0b0e14] border border-[#1e2638] space-y-1">
          <span className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">Interview</span>
          <p className="text-2xl font-black text-blue-400">{interviewCount}</p>
        </motion.div>

        <motion.div variants={cardVariants} className="p-3.5 rounded-2xl bg-[#0b0e14] border border-[#1e2638] space-y-1">
          <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Offers</span>
          <p className="text-2xl font-black text-emerald-400">{offerCount}</p>
        </motion.div>

        <motion.div variants={cardVariants} className="p-3.5 rounded-2xl bg-[#0b0e14] border border-[#1e2638] space-y-1">
          <span className="text-[10px] text-red-400 font-bold uppercase tracking-wider">Rejected</span>
          <p className="text-2xl font-black text-red-400">{rejectedCount}</p>
        </motion.div>
      </div>

      {/* Controls & Action Bar */}
      <motion.div 
        variants={cardVariants}
        className="glass-card-interactive p-4 flex flex-col md:flex-row items-center justify-between gap-4 border-amber-500/20"
      >
        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search company, role, or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#0b0e14] border border-[#1e2638] rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-amber-500/50"
          />
        </div>

        {/* Sorting Dropdown */}
        <div className="flex items-center gap-2 text-xs w-full md:w-auto">
          <ArrowUpDown className="w-4 h-4 text-amber-400" />
          <span className="text-slate-400 font-bold">Sort:</span>
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="bg-[#0b0e14] border border-[#232d42] text-white text-xs font-semibold rounded-xl px-3 py-2 outline-none focus:border-amber-500/50 cursor-pointer"
          >
            <option value="Newest">Newest First</option>
            <option value="Oldest">Oldest First</option>
            <option value="Deadline">Deadline Date</option>
            <option value="Company A-Z">Company (A-Z)</option>
          </select>
        </div>

        {/* Add Application CTA */}
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            setEditingJob(null);
            setIsModalOpen(true);
          }}
          className="btn-shimmer w-full md:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-black font-extrabold text-xs shadow-lg shadow-amber-500/20 cursor-pointer"
        >
          <Plus className="w-4 h-4 text-black stroke-[3]" />
          <span>Add Application</span>
        </motion.button>
      </motion.div>

      {/* Status Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 text-xs">
        {['All', 'Saved', 'Applied', 'Online Assessment', 'Interview', 'Offer', 'Rejected', 'Withdrawn'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveStatusTab(tab)}
            className={`px-3.5 py-1.5 rounded-xl font-bold transition-all shrink-0 cursor-pointer ${
              activeStatusTab === tab
                ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40 shadow-sm'
                : 'bg-[#0b0e14] text-slate-400 border border-[#1e2638] hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Main Applications Grid */}
      <div className="space-y-4">
        {filteredJobs.length === 0 ? (
          <motion.div 
            variants={cardVariants}
            className="text-center py-12 bg-[#0b0e14] rounded-2xl border border-[#1e2638] space-y-3 text-slate-400"
          >
            <Briefcase className="w-10 h-10 text-amber-500/60 mx-auto" />
            <div>
              <h4 className="font-bold text-white text-sm">No applications found.</h4>
              <p className="text-xs text-slate-400 mt-1">
                {totalApps === 0 ? "You haven't tracked any job applications yet." : "No applications match your active search and status filter."}
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setEditingJob(null);
                setIsModalOpen(true);
              }}
              className="px-5 py-2 rounded-xl bg-amber-500 text-black font-extrabold text-xs shadow-md cursor-pointer inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Add Your First Application</span>
            </motion.button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence>
              {filteredJobs.map((job) => (
                <motion.div
                  key={job.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ y: -4, borderColor: "rgba(245, 158, 11, 0.4)" }}
                  className="glass-card-interactive p-5 space-y-3 flex flex-col justify-between border-amber-500/20 shadow-md group transition-all"
                >
                  <div className="space-y-3">
                    {/* Header: Company & Role */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <CompanyLogo name={job.company} className="w-9 h-9 shrink-0 group-hover:scale-110 transition-transform" />
                        <div>
                          <h4 className="font-bold text-white text-sm group-hover:text-amber-400 transition-colors">{job.role}</h4>
                          <p className="text-xs text-slate-400 font-semibold">{job.company}</p>
                        </div>
                      </div>

                      {/* Status Dropdown */}
                      <select
                        value={job.status}
                        onChange={(e) => {
                          if (onStatusChange) onStatusChange(job.id, e.target.value);
                          showToast(`Updated ${job.company} status to ${e.target.value}`, 'info');
                        }}
                        className={`text-[10px] font-black rounded-lg px-2 py-1 border outline-none cursor-pointer ${
                          job.status === 'Offer' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40' :
                          job.status === 'Interview' ? 'bg-blue-500/20 text-blue-400 border-blue-500/40' :
                          job.status === 'Online Assessment' ? 'bg-purple-500/20 text-purple-400 border-purple-500/40' :
                          job.status === 'Rejected' ? 'bg-red-500/20 text-red-400 border-red-500/40' :
                          'bg-amber-500/15 text-amber-400 border-amber-500/30'
                        }`}
                      >
                        <option value="Saved" className="bg-[#0b0e14]">Saved</option>
                        <option value="Applied" className="bg-[#0b0e14]">Applied</option>
                        <option value="Online Assessment" className="bg-[#0b0e14]">Assessment</option>
                        <option value="Interview" className="bg-[#0b0e14]">Interview</option>
                        <option value="Offer" className="bg-[#0b0e14]">Offer</option>
                        <option value="Rejected" className="bg-[#0b0e14]">Rejected</option>
                        <option value="Withdrawn" className="bg-[#0b0e14]">Withdrawn</option>
                      </select>
                    </div>

                    {/* Metadata Specs */}
                    <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-300 pt-1">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span className="truncate">{job.location || 'India'}</span>
                      </div>
                      <div className="font-mono font-bold text-slate-200 text-right">
                        {job.package || job.salary || 'Package Unspecified'}
                      </div>
                    </div>

                    {/* Dates Display */}
                    <div className="p-2.5 rounded-xl bg-[#0b0e14] border border-[#1e2638] text-[10px] space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">Applied Date:</span>
                        <span className="font-semibold text-slate-200">{job.applicationDate || 'Recent'}</span>
                      </div>
                      {job.deadline && (
                        <div className="flex items-center justify-between">
                          <span className="text-amber-400 font-bold">Deadline:</span>
                          <span className="font-bold text-amber-300">{job.deadline}</span>
                        </div>
                      )}
                      {job.interviewDate && (
                        <div className="flex items-center justify-between">
                          <span className="text-blue-400 font-bold">Interview Date:</span>
                          <span className="font-bold text-blue-300">{job.interviewDate}</span>
                        </div>
                      )}
                    </div>

                    {/* Notes Preview */}
                    {job.notes && (
                      <p className="text-[10px] text-slate-400 italic line-clamp-2 bg-[#0b0e14]/50 p-2 rounded-lg border border-[#1e2638]">
                        "{job.notes}"
                      </p>
                    )}
                  </div>

                  {/* Card Action Bar */}
                  <div className="flex items-center justify-between pt-3 border-t border-[#1e2638]">
                    <button
                      onClick={() => handleOpenJobUrl(job.jobUrl)}
                      className="flex items-center gap-1 text-[11px] font-bold text-amber-400 hover:underline cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>{job.jobUrl ? 'View Job' : 'No job link'}</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setEditingJob(job);
                          setIsModalOpen(true);
                        }}
                        className="p-1.5 rounded-lg border border-slate-700 text-slate-300 hover:text-white hover:border-amber-500/40 transition-colors cursor-pointer"
                        title="Edit Application"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setDeletingJobId(job.id)}
                        className="p-1.5 rounded-lg border border-slate-700 text-slate-400 hover:text-red-400 hover:border-red-500/40 transition-colors cursor-pointer"
                        title="Delete Application"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Add / Edit Form Modal */}
      <JobApplicationModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingJob(null);
          if (clearPrefill) clearPrefill();
        }}
        onSave={handleSaveModal}
        editingJob={editingJob}
        prefillData={prefillData}
      />

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deletingJobId && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-card w-full max-w-sm bg-[#0b0e14] border-red-500/40 p-6 space-y-4 shadow-2xl text-center"
            >
              <div className="w-12 h-12 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center mx-auto border border-red-500/40">
                <Trash2 className="w-6 h-6" />
              </div>

              <div>
                <h3 className="font-bold text-white text-sm">Delete Job Application?</h3>
                <p className="text-xs text-slate-400 mt-1">This action cannot be undone. Are you sure you want to delete this application?</p>
              </div>

              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => setDeletingJobId(null)}
                  className="px-4 py-2 rounded-xl border border-slate-700 text-slate-300 font-bold text-xs hover:text-white transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmDelete}
                  className="px-4 py-2 rounded-xl bg-red-500 hover:bg-red-600 text-white font-extrabold text-xs shadow-lg shadow-red-500/20 transition-all cursor-pointer"
                >
                  Confirm Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
