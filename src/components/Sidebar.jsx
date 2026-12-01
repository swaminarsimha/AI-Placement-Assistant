import React, { useState } from 'react';
import { 
  Rocket, 
  LayoutGrid, 
  User, 
  FileText, 
  BookOpen, 
  Shield, 
  Briefcase, 
  ChevronDown, 
  ChevronRight, 
  Headphones, 
  Plus, 
  Minus,
  Sparkles
} from 'lucide-react';
import { mockUserData } from '../data/mockData';

export default function Sidebar({ 
  activeTab, 
  setActiveTab, 
  onOpenProfileModal,
  userProfile,
  readinessScore = 90,
  setReadinessScore
}) {
  const [openMenus, setOpenMenus] = useState({
    resumeIntel: true,
    prepHub: true,
    admin: true,
    jobHunt: true
  });

  const displayName = userProfile?.name || 'Guest Candidate';
  const displayRole = userProfile?.role || 'Upload Resume / Profile';

  const toggleMenu = (key) => {
    setOpenMenus(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const isSelected = (tabId) => activeTab === tabId;

  const handleScoreIncrease = () => {
    if (setReadinessScore) {
      setReadinessScore(prev => Math.min(100, prev + 5));
    }
  };

  const handleScoreDecrease = () => {
    if (setReadinessScore) {
      setReadinessScore(prev => Math.max(10, prev - 5));
    }
  };

  return (
    <aside className="relative w-64 bg-[#0b0e14]/25 border-r border-[#1e2638]/40 flex flex-col justify-between select-none min-h-screen shrink-0 overflow-hidden z-10">
      {/* Main Sidebar Header & Navigation */}
      <div className="relative z-10 p-3.5 space-y-5">
        {/* Brand Header */}
        <div className="flex items-center gap-2.5 px-2 pt-1">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/40 ring-1 ring-amber-400/50 shrink-0">
            <Rocket className="w-4.5 h-4.5 text-black fill-black" />
          </div>
          <div>
            <h1 className="font-extrabold text-base text-white leading-tight tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] shimmer-text-animated">
              Placement AI
            </h1>
            <p className="text-[10px] text-amber-400 font-bold tracking-wider uppercase drop-shadow">
              AI Placement Assistant
            </p>
          </div>
        </div>

        {/* Navigation Section (Small Transparent Menu Buttons) */}
        <nav className="space-y-1 text-xs font-semibold">
          {/* Overview */}
          <button
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all transform active:scale-95 cursor-pointer ${
              isSelected('overview') 
                ? 'nav-tab-active text-amber-300 font-bold' 
                : 'text-slate-200 hover:text-white bg-[#131822]/30 hover:bg-[#131822]/70 border border-slate-700/30 hover:border-amber-500/30'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="drop-shadow">Overview</span>
          </button>

          {/* Profile */}
          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all transform active:scale-95 cursor-pointer ${
              isSelected('profile') 
                ? 'nav-tab-active text-amber-300 font-bold' 
                : 'text-slate-200 hover:text-white bg-[#131822]/30 hover:bg-[#131822]/70 border border-slate-700/30 hover:border-amber-500/30'
            }`}
          >
            <User className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="drop-shadow">Profile</span>
          </button>

          {/* Resume Intelligence Accordion */}
          <div className="space-y-1">
            <button
              onClick={() => toggleMenu('resumeIntel')}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-slate-100 bg-[#131822]/30 hover:bg-[#131822]/60 border border-slate-700/30 transition-all"
            >
              <div className="flex items-center gap-2.5">
                <FileText className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="font-bold">Resume Intelligence</span>
              </div>
              {openMenus.resumeIntel ? <ChevronDown className="w-3.5 h-3.5 text-slate-300" /> : <ChevronRight className="w-3.5 h-3.5 text-slate-300" />}
            </button>

            {openMenus.resumeIntel && (
              <div className="pl-7 pr-1 pt-1 pb-1 space-y-1 border-l-2 border-amber-500/40 ml-4 my-1 bg-[#0b0e14]/30 rounded-r-lg">
                <button
                  onClick={() => setActiveTab('resume-analyzer')}
                  className={`w-full text-left px-2.5 py-1.5 rounded-md text-[11px] transition-all ${
                    isSelected('resume-analyzer')
                      ? 'bg-amber-500/30 text-amber-300 font-bold border border-amber-500/50 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/40 font-semibold'
                  }`}
                >
                  Resume Analyzer
                </button>
                <button
                  onClick={() => setActiveTab('company-matcher')}
                  className={`w-full text-left px-2.5 py-1.5 rounded-md text-[11px] transition-all ${
                    isSelected('company-matcher')
                      ? 'bg-amber-500/30 text-amber-300 font-bold border border-amber-500/50 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/40 font-semibold'
                  }`}
                >
                  Company Matcher
                </button>
                <button
                  onClick={() => setActiveTab('skill-gap')}
                  className={`w-full text-left px-2.5 py-1.5 rounded-md text-[11px] transition-all ${
                    isSelected('skill-gap')
                      ? 'bg-amber-500/30 text-amber-300 font-bold border border-amber-500/50 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/40 font-semibold'
                  }`}
                >
                  Skill Gap & Roadmap
                </button>
              </div>
            )}
          </div>

          {/* Preparation Hub Accordion */}
          <div className="space-y-1">
            <button
              onClick={() => toggleMenu('prepHub')}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-slate-100 bg-[#131822]/30 hover:bg-[#131822]/60 border border-slate-700/30 transition-all"
            >
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="font-bold">Preparation Hub</span>
              </div>
              {openMenus.prepHub ? <ChevronDown className="w-3.5 h-3.5 text-slate-300" /> : <ChevronRight className="w-3.5 h-3.5 text-slate-300" />}
            </button>

            {openMenus.prepHub && (
              <div className="pl-7 pr-1 pt-1 pb-1 space-y-1 border-l-2 border-amber-500/40 ml-4 my-1 bg-[#0b0e14]/30 rounded-r-lg">
                <button
                  onClick={() => setActiveTab('aptitude-tests')}
                  className={`w-full text-left px-2.5 py-1.5 rounded-md text-[11px] transition-all ${
                    isSelected('aptitude-tests')
                      ? 'bg-amber-500/30 text-amber-300 font-bold border border-amber-500/50 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/40 font-semibold'
                  }`}
                >
                  Aptitude Tests
                </button>
                <button
                  onClick={() => setActiveTab('interview-prep')}
                  className={`w-full text-left px-2.5 py-1.5 rounded-md text-[11px] transition-all ${
                    isSelected('interview-prep')
                      ? 'bg-amber-500/30 text-amber-300 font-bold border border-amber-500/50 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/40 font-semibold'
                  }`}
                >
                  Interview Prep
                </button>
              </div>
            )}
          </div>

          {/* Administration */}
          <button
            onClick={() => setActiveTab('administration')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all transform active:scale-95 cursor-pointer ${
              isSelected('administration') 
                ? 'nav-tab-active text-amber-300 font-bold' 
                : 'text-slate-200 hover:text-white bg-[#131822]/30 hover:bg-[#131822]/70 border border-slate-700/30 hover:border-amber-500/30'
            }`}
          >
            <Shield className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="drop-shadow">Administration</span>
          </button>

          {/* Job Hunt */}
          <button
            onClick={() => setActiveTab('job-hunt')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all transform active:scale-95 cursor-pointer ${
              isSelected('job-hunt') 
                ? 'nav-tab-active text-amber-300 font-bold' 
                : 'text-slate-200 hover:text-white bg-[#131822]/30 hover:bg-[#131822]/70 border border-slate-700/30 hover:border-amber-500/30'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="drop-shadow">Job Hunt</span>
          </button>
        </nav>
      </div>

      {/* Dynamic Placement Readiness Score Tree Widget */}
      <div className="relative z-10 p-3 border-t border-[#1e2638]/60 space-y-2.5 bg-[#0b0e14]/40">
        {/* Readiness Score Card */}
        <div className="p-2.5 rounded-lg bg-[#131822]/50 border border-[#232d42]/60 space-y-1.5 text-center shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-[9px] uppercase font-bold text-slate-300 tracking-wider">Placement Readiness</span>
            <span className="flex items-center gap-1 text-[9px] font-bold text-amber-400">
              <Sparkles className="w-2.5 h-2.5" /> Glow Tree
            </span>
          </div>

          <div className="flex items-center justify-between px-1">
            <button 
              onClick={handleScoreDecrease}
              className="w-5.5 h-5.5 rounded bg-slate-800/80 hover:bg-slate-700 text-amber-400 flex items-center justify-center font-bold text-[11px] cursor-pointer transition-all border border-slate-700/50"
              title="Decrease Score"
            >
              <Minus className="w-3 h-3" />
            </button>

            <div className="text-center">
              <span className="text-lg font-extrabold text-white tracking-tight drop-shadow">{readinessScore}%</span>
              <span className={`block text-[9px] font-bold ${
                readinessScore >= 80 ? 'text-emerald-400' : readinessScore >= 60 ? 'text-amber-400' : 'text-red-400'
              }`}>
                {readinessScore >= 80 ? 'Excellent' : readinessScore >= 60 ? 'Good' : 'Needs Practice'}
              </span>
            </div>

            <button 
              onClick={handleScoreIncrease}
              className="w-5.5 h-5.5 rounded bg-slate-800/80 hover:bg-slate-700 text-amber-400 flex items-center justify-center font-bold text-[11px] cursor-pointer transition-all border border-slate-700/50"
              title="Increase Score"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Support Help Button */}
        <button className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-[#131822]/40 border border-[#232d42]/50 text-slate-200 text-[11px] hover:border-amber-500/40 transition-all">
          <div className="flex items-center gap-2">
            <Headphones className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <div className="text-left">
              <p className="font-bold text-white">Need Help?</p>
              <p className="text-[9px] text-slate-400">Contact Support</p>
            </div>
          </div>
          <ChevronDown className="w-3 h-3 text-slate-400" />
        </button>

        {/* User Mini Profile Card */}
        <div 
          onClick={onOpenProfileModal}
          className="flex items-center justify-between p-1.5 rounded-lg bg-[#141923]/50 border border-[#232d42]/60 cursor-pointer hover:border-amber-500/40 transition-all shadow-sm"
        >
          <div className="flex items-center gap-2">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80" 
              alt={displayName} 
              className="w-7 h-7 rounded-full object-cover ring-2 ring-amber-500/50"
            />
            <div>
              <p className="text-[11px] font-bold text-white leading-none">{displayName}</p>
              <p className="text-[9px] text-slate-400 mt-0.5 font-medium">{displayRole}</p>
            </div>
          </div>
          <ChevronDown className="w-3 h-3 text-slate-400" />
        </div>
      </div>
    </aside>
  );
}
