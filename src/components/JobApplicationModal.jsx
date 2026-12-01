import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Briefcase, Building2, MapPin, DollarSign, Calendar, Link, FileText, CheckCircle2 } from 'lucide-react';

export default function JobApplicationModal({
  isOpen,
  onClose,
  onSave,
  editingJob = null,
  prefillData = null
}) {
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    location: 'Bangalore, India',
    jobType: 'Full-Time',
    package: '₹18,00,000 / yr',
    applicationDate: new Date().toISOString().split('T')[0],
    deadline: '',
    interviewDate: '',
    status: 'Applied',
    jobUrl: '',
    notes: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!isOpen) return;

    if (editingJob) {
      setFormData({
        company: editingJob.company || '',
        role: editingJob.role || '',
        location: editingJob.location || 'Bangalore, India',
        jobType: editingJob.jobType || 'Full-Time',
        package: editingJob.package || editingJob.salary || '₹18,00,000 / yr',
        applicationDate: editingJob.applicationDate || new Date().toISOString().split('T')[0],
        deadline: editingJob.deadline || '',
        interviewDate: editingJob.interviewDate || '',
        status: editingJob.status || 'Applied',
        jobUrl: editingJob.jobUrl || '',
        notes: editingJob.notes || ''
      });
    } else if (prefillData) {
      setFormData({
        company: prefillData.company || '',
        role: prefillData.role || '',
        location: prefillData.location || 'India',
        jobType: 'Full-Time',
        package: prefillData.package || prefillData.salary || '₹20,00,000 / yr',
        applicationDate: new Date().toISOString().split('T')[0],
        deadline: new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0],
        interviewDate: '',
        status: 'Applied',
        jobUrl: '',
        notes: `Applied via Company Matcher recommendations for ${prefillData.company || 'Target Company'}.`
      });
    } else {
      setFormData({
        company: '',
        role: '',
        location: 'Bangalore, India',
        jobType: 'Full-Time',
        package: '₹18,00,000 / yr',
        applicationDate: new Date().toISOString().split('T')[0],
        deadline: '',
        interviewDate: '',
        status: 'Applied',
        jobUrl: '',
        notes: ''
      });
    }
    setErrors({});
  }, [isOpen, editingJob, prefillData]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.company.trim()) newErrors.company = 'Company name is required.';
    if (!formData.role.trim()) newErrors.role = 'Role is required.';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const payload = {
      id: editingJob ? editingJob.id : Date.now(),
      company: formData.company.trim(),
      role: formData.role.trim(),
      location: formData.location.trim(),
      jobType: formData.jobType,
      package: formData.package.trim(),
      applicationDate: formData.applicationDate,
      deadline: formData.deadline,
      interviewDate: formData.interviewDate,
      status: formData.status,
      jobUrl: formData.jobUrl.trim(),
      notes: formData.notes.trim(),
      createdAt: editingJob ? (editingJob.createdAt || new Date().toISOString()) : new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    onSave(payload);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="glass-card w-full max-w-lg bg-[#0b0e14] border-amber-500/40 overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="p-4 border-b border-[#1e2638] flex items-center justify-between bg-[#131822]">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-amber-500" />
              {editingJob ? `Edit Job Application (${editingJob.company})` : 'Add New Job Application'}
            </h3>
            <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1 text-xs">
            {/* Company & Role */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-400 mb-1">Company Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Microsoft"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full bg-[#131822] border border-[#232d42] rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-amber-500/50"
                />
                {errors.company && <p className="text-[10px] text-red-400 mt-0.5">{errors.company}</p>}
              </div>

              <div>
                <label className="block font-bold text-slate-400 mb-1">Role / Designation *</label>
                <input
                  type="text"
                  placeholder="e.g. Software Engineer"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full bg-[#131822] border border-[#232d42] rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-amber-500/50"
                />
                {errors.role && <p className="text-[10px] text-red-400 mt-0.5">{errors.role}</p>}
              </div>
            </div>

            {/* Location & Package */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-400 mb-1">Location</label>
                <input
                  type="text"
                  placeholder="e.g. Bangalore, India"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full bg-[#131822] border border-[#232d42] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500/50"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-400 mb-1">Salary / Package</label>
                <input
                  type="text"
                  placeholder="e.g. ₹18,00,000 / yr"
                  value={formData.package}
                  onChange={(e) => setFormData({ ...formData, package: e.target.value })}
                  className="w-full bg-[#131822] border border-[#232d42] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-500/50"
                />
              </div>
            </div>

            {/* Job Type & Status */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-400 mb-1">Job Type</label>
                <select
                  value={formData.jobType}
                  onChange={(e) => setFormData({ ...formData, jobType: e.target.value })}
                  className="w-full bg-[#131822] border border-[#232d42] text-white text-xs font-semibold rounded-xl px-3 py-2 outline-none focus:border-amber-500/50 cursor-pointer"
                >
                  <option value="Full-Time">Full-Time</option>
                  <option value="Internship">Internship</option>
                  <option value="Contract">Contract</option>
                  <option value="Part-Time">Part-Time</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-400 mb-1">Application Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full bg-[#131822] border border-[#232d42] text-amber-400 text-xs font-bold rounded-xl px-3 py-2 outline-none focus:border-amber-500/50 cursor-pointer"
                >
                  <option value="Saved">Saved (Wishlist)</option>
                  <option value="Applied">Applied</option>
                  <option value="Online Assessment">Online Assessment</option>
                  <option value="Interview">Interview</option>
                  <option value="Offer">Offer Received</option>
                  <option value="Rejected">Rejected</option>
                  <option value="Withdrawn">Withdrawn</option>
                </select>
              </div>
            </div>

            {/* Dates Row: Applied Date, Deadline, Interview Date */}
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block font-bold text-slate-400 mb-1">Applied Date</label>
                <input
                  type="date"
                  value={formData.applicationDate}
                  onChange={(e) => setFormData({ ...formData, applicationDate: e.target.value })}
                  className="w-full bg-[#131822] border border-[#232d42] text-slate-200 text-xs rounded-xl px-2.5 py-2 outline-none focus:border-amber-500/50"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-400 mb-1">Deadline Date</label>
                <input
                  type="date"
                  value={formData.deadline}
                  onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                  className="w-full bg-[#131822] border border-[#232d42] text-slate-200 text-xs rounded-xl px-2.5 py-2 outline-none focus:border-amber-500/50"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-400 mb-1">Interview Date</label>
                <input
                  type="date"
                  value={formData.interviewDate}
                  onChange={(e) => setFormData({ ...formData, interviewDate: e.target.value })}
                  className="w-full bg-[#131822] border border-[#232d42] text-slate-200 text-xs rounded-xl px-2.5 py-2 outline-none focus:border-amber-500/50"
                />
              </div>
            </div>

            {/* Job URL */}
            <div>
              <label className="block font-bold text-slate-400 mb-1">Job Application URL</label>
              <input
                type="text"
                placeholder="e.g. https://careers.microsoft.com/job/12345"
                value={formData.jobUrl}
                onChange={(e) => setFormData({ ...formData, jobUrl: e.target.value })}
                className="w-full bg-[#131822] border border-[#232d42] rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-amber-500/50"
              />
            </div>

            {/* Notes */}
            <div>
              <label className="block font-bold text-slate-400 mb-1">Notes / Preparation Remarks</label>
              <textarea
                rows={3}
                placeholder="Add referral details, test pattern notes, or technical prep focus..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full bg-[#131822] border border-[#232d42] rounded-xl p-3 text-xs text-white placeholder-slate-500 outline-none focus:border-amber-500/50 resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-slate-700 text-slate-300 font-bold text-xs hover:text-white transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
              >
                {editingJob ? 'Save Changes' : 'Save Application'}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
