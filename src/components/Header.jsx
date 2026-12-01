import React from 'react';
import { 
  Bell, 
  HelpCircle, 
  Sun, 
  Moon, 
  Settings, 
  Search, 
  Upload 
} from 'lucide-react';
import { mockUserData } from '../data/mockData';

export default function Header({ 
  title, 
  subtitle, 
  activeTab, 
  userProfile,
  onOpenUploadModal, 
  onOpenHowItWorks 
}) {
  const [darkMode, setDarkMode] = React.useState(true);
  const currentUser = userProfile || { name: 'Guest Candidate', role: 'Candidate' };
  const displayUserName = currentUser.name || 'Guest Candidate';
  const displayUserRole = currentUser.role || 'Candidate';

  return (
    <header className="px-8 py-5 border-b border-[#1e2638] bg-[#0b0e14]/90 backdrop-blur-md flex items-center justify-between sticky top-0 z-20">
      {/* View Title & Subtitle */}
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs text-slate-400 mt-1 font-normal">
            {subtitle}
          </p>
        )}
      </div>

      {/* Right Top Actions Bar */}
      <div className="flex items-center gap-4">
        {/* Profile Search Bar (Screen 4) */}
        {activeTab === 'profile' && (
          <div className="relative w-64 hidden sm:block">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search anything..." 
              className="w-full bg-[#131822] border border-[#232d42] rounded-lg pl-9 pr-4 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500/50"
            />
          </div>
        )}

        {/* Upload New Resume CTA (Screen 2 & Screen 4) */}
        {(activeTab === 'resume-analyzer' || activeTab === 'profile') && (
          <button 
            onClick={onOpenUploadModal}
            className="btn-shimmer flex items-center gap-2 px-4 py-2 rounded-lg text-black font-extrabold text-xs transition-all shadow-md cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-black" />
            <span>Upload New Resume</span>
          </button>
        )}

        {/* "How it works" Outlined Button */}
        {activeTab !== 'profile' && activeTab !== 'resume-analyzer' && (
          <button 
            onClick={onOpenHowItWorks}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-900/60 text-slate-300 hover:text-white hover:border-slate-500 text-xs font-medium transition-all cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
            <span>How it works</span>
          </button>
        )}

        {/* Notification Bell */}
        <div className="relative">
          <button
            type="button"
            aria-label="Notifications"
            className="w-8 h-8 rounded-full bg-[#131822] border border-[#232d42] flex items-center justify-center text-slate-300 hover:text-amber-400 hover:border-amber-500/30 transition-all cursor-pointer"
          >
            <Bell className="w-4 h-4" />
          </button>
        </div>

        {/* Theme Toggle / Settings */}
        {activeTab === 'resume-analyzer' ? (
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="w-8 h-8 rounded-full bg-[#131822] border border-[#232d42] flex items-center justify-center text-slate-300 hover:text-amber-400 transition-all cursor-pointer"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        ) : activeTab === 'profile' ? (
          <button className="w-8 h-8 rounded-full bg-[#131822] border border-[#232d42] flex items-center justify-center text-slate-300 hover:text-amber-400 transition-all cursor-pointer">
            <Settings className="w-4 h-4" />
          </button>
        ) : null}

        {/* User Badge Profile Right Header */}
        <div className="flex items-center gap-2.5 pl-2 border-l border-slate-800">
          <img 
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80" 
            alt={currentUser.name} 
            className="w-8 h-8 rounded-full object-cover ring-2 ring-amber-500/50"
          />
          <div className="hidden md:block">
            <p className="text-xs font-semibold text-white leading-none">{displayUserName}</p>
            <p className="text-[10px] text-slate-400 mt-0.5">{displayUserRole}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
