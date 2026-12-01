import React, { useState, useEffect } from 'react';
import { 
  Bot, 
  Sparkles, 
  X, 
  Send
} from 'lucide-react';
import { evaluateCompanyMatch } from '../utils/companyEvaluator';
import { getFilteredInterviewQuestions } from '../data/interviewQuestionBank';
import { calculateReadinessScore } from '../utils/readinessCalculator';
import { storage } from '../utils/storage';

export default function AIAssistantWidget({ 
  userProfile, 
  uploadedResume, 
  selectedCompany, 
  selectedRole, 
  jobData = [],
  onNavigate, 
  onOpenUploadModal 
}) {
  const userName = userProfile?.name?.split(' ')[0] || 'Candidate';
  const userCgpa = userProfile?.cgpa || '0.0';
  const atsScore = uploadedResume?.atsScore || 0;

  const currentComp = selectedCompany || 'Microsoft';
  const currentRole = selectedRole || 'Software Engineer';

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Initialize initial greeting dynamically from real profile data
  useEffect(() => {
    const targetEval = evaluateCompanyMatch(currentComp, currentRole, userProfile, uploadedResume);
    setMessages([
      {
        id: 1,
        sender: 'ai',
        text: `Hello ${userName}! 👋 I'm your AI Placement Copilot. I've evaluated your profile (${userCgpa} CGPA, ${atsScore}% ATS resume) for ${targetEval.companyName} ${targetEval.roleName} (${targetEval.matchPercentage}% match, ${targetEval.eligibility.status}). How can I assist your placement preparation today?`,
        time: 'Just now'
      }
    ]);
  }, [userProfile, uploadedResume, currentComp, currentRole, userName, userCgpa, atsScore]);

  const handleSend = (userQuery) => {
    const text = userQuery || inputText;
    if (!text.trim()) return;

    const newMsg = {
      id: Date.now(),
      sender: 'user',
      text: text,
      time: 'Just now'
    };

    setMessages(prev => [...prev, newMsg]);
    if (!userQuery) setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      let replyText = "";
      const lower = text.toLowerCase();

      // Check if user specified a company in query
      let queryComp = currentComp;
      if (lower.includes('microsoft')) queryComp = 'Microsoft';
      else if (lower.includes('google')) queryComp = 'Google';
      else if (lower.includes('amazon')) queryComp = 'Amazon';
      else if (lower.includes('tcs')) queryComp = 'TCS';
      else if (lower.includes('infosys')) queryComp = 'Infosys';
      else if (lower.includes('accenture')) queryComp = 'Accenture';
      else if (lower.includes('deloitte')) queryComp = 'Deloitte';
      else if (lower.includes('wipro')) queryComp = 'Wipro';

      // Check if user specified a role in query
      let queryRole = currentRole;
      if (lower.includes('frontend')) queryRole = 'Frontend Developer';
      else if (lower.includes('full stack')) queryRole = 'Full Stack Engineer';
      else if (lower.includes('data analyst')) queryRole = 'Data Analyst';
      else if (lower.includes('software engineer') || lower.includes('sde')) queryRole = 'Software Engineer';

      const evalRes = evaluateCompanyMatch(queryComp, queryRole, userProfile, uploadedResume);

      // Intent Classification Engine

      // 1. Unknown / Out of Scope Information Intent
      if (lower.includes('father') || lower.includes('mother') || lower.includes('parent') || lower.includes('weather') || lower.includes('movie') || lower.includes('sport')) {
        replyText = "I do not have this information stored in your placement profile.";
      }
      // 2. CGPA & Academic Intent
      else if (lower.includes('cgpa') || lower.includes('gpa') || lower.includes('academic') || lower.includes('marks')) {
        replyText = `Your current academic CGPA is ${userProfile?.cgpa || '0.0'} (${userProfile?.branch || 'Branch Unspecified'}). ${userProfile?.backlogs ? `Backlogs: ${userProfile.backlogs}` : 'Zero active backlogs.'}`;
      }
      // 3. ATS Resume Score Intent
      else if (lower.includes('ats') || lower.includes('resume score') || lower.includes('resume') || lower.includes('cv')) {
        if (uploadedResume) {
          replyText = `Your current resume ATS compatibility score is ${uploadedResume.atsScore || 0}/100 (${uploadedResume.scoreBadge || 'Evaluated'}). File: ${uploadedResume.name || 'ATS Resume'}. Detected ${uploadedResume.extractedSkills?.length || 0} technical skills.`;
        } else {
          replyText = "No resume has been uploaded yet. Upload your resume in the Resume Analyzer tab to get your ATS compatibility score!";
        }
      }
      // 4. Skills Intent
      else if (lower.includes('my skills') || lower.includes('what skills') || lower.includes('skills list') || lower.includes('skills')) {
        const profileSkills = userProfile?.skills || [];
        const resumeSkills = uploadedResume?.extractedSkills || [];
        const allSkills = Array.from(new Set([...profileSkills, ...resumeSkills]));
        replyText = allSkills.length > 0 
          ? `Your current verified skills are: ${allSkills.join(', ')}.` 
          : "No skills recorded yet. Update your skills in Profile Settings!";
      }
      // 5. Skill Gap Intent
      else if (lower.includes('missing') || lower.includes('gap') || (lower.includes('skills') && lower.includes('microsoft')) || (lower.includes('skills') && lower.includes('google'))) {
        const missing = evalRes.missingSkills || [];
        replyText = missing.length > 0
          ? `Missing skills for ${evalRes.companyName} (${evalRes.roleName}): ${missing.map(s => s.name).join(', ')}. Target these in Skill Gap Roadmap!`
          : `You match 100% of all required skills for ${evalRes.companyName} (${evalRes.roleName})!`;
      }
      // 6. Company Match & Cut-off Eligibility Intent
      else if (lower.includes('eligible') || lower.includes('eligibility') || lower.includes('cutoff') || lower.includes('match') || lower.includes('company') || lower.includes('microsoft') || lower.includes('google') || lower.includes('amazon')) {
        replyText = `For ${evalRes.companyName} (${evalRes.roleName}): Status is ${evalRes.eligibility.status}. Your CGPA: ${evalRes.eligibility.userCgpa} vs Min Cut-off: ${evalRes.eligibility.minCgpa}. Skill Match: ${evalRes.matchPercentage}% (${evalRes.skillsMatch.matched}/${evalRes.skillsMatch.total} skills).`;
      }
      // 7. Placement Readiness Intent
      else if (lower.includes('readiness') || lower.includes('placement score') || lower.includes('how am i doing') || lower.includes('status')) {
        const aptitudeHistory = storage.getAptitudeHistory();
        const interviewProg = storage.getInterviewProgress(queryComp, queryRole);
        const appsList = Array.isArray(jobData) ? jobData : [];
        const readinessRes = calculateReadinessScore({
          userProfile,
          uploadedResume,
          aptitudeAttempts: aptitudeHistory,
          interviewProgress: interviewProg,
          jobApplications: appsList
        });
        replyText = `Your calculated Placement Readiness Score is ${readinessRes.overallScore}% (${readinessRes.readinessGrade}). Derived from ATS Resume, Aptitude accuracy, Job Applications, and Interview Preparation.`;
      }
      // 8. Job Application Intent
      else if (lower.includes('application') || lower.includes('applied') || lower.includes('job hunt') || lower.includes('jobs')) {
        const appsList = Array.isArray(jobData) ? jobData : [];
        const appCount = appsList.length;
        if (appCount === 0) {
          replyText = "You have 0 job applications submitted yet. Visit the Job Hunt tab to track your target placement applications!";
        } else {
          const statuses = appsList.map(a => `${a.company} (${a.status})`).slice(0, 3).join(', ');
          replyText = `You have submitted ${appCount} job application${appCount > 1 ? 's' : ''}. Recent tracking: ${statuses}.`;
        }
      }
      // 9. Aptitude Performance Intent
      else if (lower.includes('aptitude') || lower.includes('quiz') || lower.includes('quant') || lower.includes('test score')) {
        const aptitudeHistory = storage.getAptitudeHistory();
        const attemptCount = aptitudeHistory.length;
        if (attemptCount === 0) {
          replyText = "You haven't completed any aptitude tests yet. Head to the Aptitude Tests section to practice quantitative, logical, and verbal assessments!";
        } else {
          const avgPct = Math.round(aptitudeHistory.reduce((s, a) => s + (a.percentage || a.accuracy || a.pct || 0), 0) / attemptCount);
          replyText = `Aptitude Performance: Completed ${attemptCount} test${attemptCount > 1 ? 's' : ''} with an average accuracy of ${avgPct}%.`;
        }
      }
      // 10. Interview Progress Intent
      else if (lower.includes('interview progress') || lower.includes('mock interview') || lower.includes('preparation progress')) {
        const interviewProg = storage.getInterviewProgress(queryComp, queryRole);
        const completedCount = interviewProg.completedQuestionIds?.length || 0;
        const mockCount = interviewProg.mockAttempts?.length || 0;
        replyText = `Interview Preparation for ${queryComp} ${queryRole}: Completed ${completedCount} target questions and ${mockCount} self-assessment mock test${mockCount === 1 ? '' : 's'}.`;
      }
      // 11. Project Recommendation Intent
      else if (lower.includes('project') || lower.includes('explain in interview') || lower.includes('resume project')) {
        const projects = uploadedResume?.extractedProjects || userProfile?.projects || [];
        if (projects.length > 0) {
          const mainProj = projects[0];
          const projTitle = typeof mainProj === 'string' ? mainProj : mainProj.title || mainProj.name || 'AI Placement Assistant';
          replyText = `Recommended Project to explain: "${projTitle}". Highlight key architecture decisions, tech stack, and quantified business outcomes during technical interviews.`;
        } else {
          replyText = "No projects recorded in your resume/profile yet. Add a technical project in Profile Settings or upload a detailed resume to get project-specific interview guidance!";
        }
      }
      // 12. Interview Questions Intent
      else if (lower.includes('interview') || lower.includes('question') || lower.includes('practice')) {
        const intQuestions = getFilteredInterviewQuestions({ company: queryComp, role: queryRole, userProfile, uploadedResume });
        const sampleQ = intQuestions[0] || intQuestions[1];
        if (sampleQ) {
          replyText = `Target interview question for ${queryComp} ${queryRole} (${sampleQ.category}): "${sampleQ.question}" Key Answer Point: ${sampleQ.keyPoints ? sampleQ.keyPoints[0] : sampleQ.idealAnswer.slice(0, 100)}`;
        } else {
          replyText = `Your AI Mock Interview Simulator is active for ${queryComp} ${queryRole}! Check the Interview Prep tab for interactive practice.`;
        }
      }
      // Fallback Default Intent
      else {
        replyText = `Based on your profile (${userCgpa} CGPA) and resume (${atsScore}% ATS score), your evaluated match for ${evalRes.companyName} ${evalRes.roleName} is ${evalRes.matchPercentage}%. Status: ${evalRes.eligibility.status}.`;
      }

      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'ai',
          text: replyText,
          time: 'Just now'
        }
      ]);
      setIsTyping(false);
    }, 500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 select-none">
      {/* Floating AI Action Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="btn-shimmer animate-float-subtle group relative flex items-center gap-3 px-5 py-3 rounded-full text-black font-extrabold text-xs shadow-2xl border border-amber-300/80 cursor-pointer"
        >
          <div className="w-7 h-7 rounded-full bg-black/90 text-amber-400 flex items-center justify-center shadow">
            <Bot className="w-4 h-4 text-amber-400" />
          </div>
          <span className="tracking-wide">Ask Placement AI</span>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
        </button>
      )}

      {/* Floating AI Co-Pilot Chat Modal */}
      {isOpen && (
        <div className="w-96 glass-card bg-[#0b0e14]/95 border-amber-500/40 shadow-2xl shadow-amber-500/20 rounded-2xl overflow-hidden flex flex-col h-[480px] border">
          {/* Modal Header */}
          <div className="p-4 bg-gradient-to-r from-[#131822] to-[#1a2130] border-b border-[#1e2638] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 text-black flex items-center justify-center font-bold shadow-lg shadow-amber-500/30">
                <Bot className="w-5 h-5 text-black" />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm flex items-center gap-1.5">
                  Placement AI Copilot
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                </h3>
                <p className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Online • Real Data Engine
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'ai' && (
                  <div className="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] p-3 rounded-xl leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-amber-500 text-black font-semibold rounded-br-none shadow-md'
                      : 'bg-[#131822] text-slate-100 border border-[#232d42] rounded-bl-none shadow-sm'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-slate-400 text-xs italic">
                <Bot className="w-3.5 h-3.5 text-amber-400 animate-spin" />
                <span>Evaluating query against real candidate database...</span>
              </div>
            )}
          </div>

          {/* Suggested Quick Prompts */}
          <div className="px-4 py-2 bg-[#0b0e14] border-t border-[#1e2638] flex items-center gap-2 overflow-x-auto text-[10px] no-scrollbar">
            <button
              onClick={() => handleSend("What is my CGPA?")}
              className="px-2.5 py-1 rounded-full bg-[#131822] text-amber-300 border border-amber-500/30 hover:border-amber-500 shrink-0 cursor-pointer"
            >
              📊 Check My CGPA
            </button>
            <button
              onClick={() => handleSend("Am I eligible for Microsoft Software Engineer?")}
              className="px-2.5 py-1 rounded-full bg-[#131822] text-blue-300 border border-blue-500/30 hover:border-blue-500 shrink-0 cursor-pointer"
            >
              🎯 Microsoft Match
            </button>
            <button
              onClick={() => handleSend("What is my placement readiness?")}
              className="px-2.5 py-1 rounded-full bg-[#131822] text-emerald-300 border border-emerald-500/30 hover:border-emerald-500 shrink-0 cursor-pointer"
            >
              ⚡ Placement Readiness
            </button>
          </div>

          {/* Input Box */}
          <div className="p-3 bg-[#131822] border-t border-[#1e2638] flex items-center gap-2">
            <input
              type="text"
              placeholder="Ask about CGPA, ATS score, readiness, or jobs..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 bg-[#0b0e14] border border-[#232d42] rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-amber-500/50"
            />
            <button
              onClick={() => handleSend()}
              className="w-8 h-8 rounded-xl bg-amber-500 text-black flex items-center justify-center font-bold hover:bg-amber-400 transition-all cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
