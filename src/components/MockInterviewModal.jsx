import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Bot, CheckCircle2, Award, Star, ArrowRight, RotateCcw, Lightbulb, HelpCircle } from 'lucide-react';

export default function MockInterviewModal({
  isOpen,
  onClose,
  company = "Microsoft",
  role = "Software Engineer",
  interviewType = "Technical Interview",
  difficulty = "Medium",
  questions = [],
  onCompleteMock
}) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [currentText, setCurrentText] = useState('');
  const [ratings, setRatings] = useState({});
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setCurrentIdx(0);
    setUserAnswers({});
    setCurrentText('');
    setRatings({});
    setIsFinished(false);
  }, [isOpen, company, role, interviewType, difficulty]);

  if (!isOpen) return null;

  const currentQ = questions[currentIdx] || questions[0];

  const handleNextQuestion = () => {
    setUserAnswers(prev => ({
      ...prev,
      [currentIdx]: currentText
    }));

    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setCurrentText(userAnswers[currentIdx + 1] || '');
    } else {
      setIsFinished(true);
    }
  };

  const handleSetRating = (qIdx, starValue) => {
    setRatings(prev => ({
      ...prev,
      [qIdx]: starValue
    }));
  };

  const handleSaveAndFinish = () => {
    const totalStars = Object.values(ratings).reduce((sum, r) => sum + r, 0);
    const maxPossibleStars = questions.length * 5;
    const finalScorePct = maxPossibleStars > 0 ? Math.round((totalStars / maxPossibleStars) * 100) : 75;

    const mockAttemptPayload = {
      id: Date.now(),
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      company,
      role,
      interviewType,
      difficulty,
      questionCount: questions.length,
      ratings,
      scorePct: finalScorePct,
      scoreStr: `${finalScorePct}%`
    };

    if (onCompleteMock) {
      onCompleteMock(mockAttemptPayload);
    }
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="glass-card w-full max-w-3xl bg-[#0b0e14] border-amber-500/40 overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="p-4 border-b border-[#1e2638] flex items-center justify-between bg-[#131822]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center font-bold">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">
                  {company} ({role}) • {interviewType}
                </h3>
                <p className="text-[11px] text-slate-400">
                  {isFinished ? "Mock Interview Finished • Self Assessment" : `Question ${currentIdx + 1} of ${questions.length} (${difficulty})`}
                </p>
              </div>
            </div>

            <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 space-y-5 overflow-y-auto flex-1 text-xs">
            {!isFinished ? (
              currentQ ? (
                <>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        {currentQ.category}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-300">
                        Skill: {currentQ.skill || "General"}
                      </span>
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-relaxed">
                      {currentQ.question}
                    </h4>
                  </div>

                  <div className="space-y-2 pt-2">
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      Type Your Answer:
                    </label>
                    <textarea
                      rows={6}
                      value={currentText}
                      onChange={(e) => setCurrentText(e.target.value)}
                      placeholder="Type your response here... (Explain your reasoning, approach, and key points)"
                      className="w-full bg-[#131822] border border-[#232d42] rounded-xl p-3.5 text-xs text-white placeholder-slate-500 outline-none focus:border-amber-500/50 resize-none"
                    />
                  </div>
                </>
              ) : (
                <div className="text-center py-10 text-slate-400">No questions found for mock.</div>
              )
            ) : (
              /* Self Assessment Mode */
              <div className="space-y-6">
                <div className="text-center space-y-2 py-2">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40">
                    <Award className="w-7 h-7" />
                  </div>
                  <h4 className="text-base font-bold text-white">Mock Interview Completed!</h4>
                  <p className="text-xs text-slate-400">Compare your answers with ideal solutions and rate your performance:</p>
                </div>

                <div className="space-y-4">
                  {questions.map((q, idx) => {
                    const ans = userAnswers[idx] || "No response provided.";
                    const rating = ratings[idx] || 0;

                    return (
                      <div key={q.id || idx} className="p-4 rounded-xl bg-[#131822] border border-[#232d42] space-y-3">
                        <p className="font-bold text-white text-xs">Q{idx + 1}. {q.question}</p>

                        <div className="p-3 rounded-lg bg-[#0b0e14] border border-[#1e2638]">
                          <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Your Answer:</p>
                          <p className="text-slate-300 italic">{ans}</p>
                        </div>

                        <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 space-y-1.5">
                          <p className="text-[10px] font-bold text-amber-400 uppercase flex items-center gap-1">
                            <Lightbulb className="w-3.5 h-3.5" /> Ideal Answer & Key Points:
                          </p>
                          <p className="text-slate-200">{q.idealAnswer}</p>
                          {q.keyPoints && (
                            <ul className="list-disc list-inside text-slate-400 text-[11px] pt-1 space-y-0.5">
                              {q.keyPoints.map((kp, kIdx) => (
                                <li key={kIdx}>{kp}</li>
                              ))}
                            </ul>
                          )}
                        </div>

                        {/* Self Rating Stars */}
                        <div className="flex items-center justify-between pt-1">
                          <span className="text-[11px] font-bold text-slate-300">Self Rating:</span>
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => handleSetRating(idx, star)}
                                className="p-1 cursor-pointer"
                              >
                                <Star className={`w-4 h-4 ${star <= rating ? 'text-amber-400 fill-amber-400' : 'text-slate-600'}`} />
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-[#1e2638] bg-[#131822] flex items-center justify-between">
            {!isFinished ? (
              <>
                <button
                  disabled={currentIdx === 0}
                  onClick={() => {
                    setCurrentIdx(prev => prev - 1);
                    setCurrentText(userAnswers[currentIdx - 1] || '');
                  }}
                  className="px-4 py-2 rounded-lg border border-slate-700 text-xs font-medium text-slate-300 disabled:opacity-40 cursor-pointer"
                >
                  Previous
                </button>

                <button
                  onClick={handleNextQuestion}
                  className="flex items-center gap-2 px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs cursor-pointer transition-all"
                >
                  <span>{currentIdx < questions.length - 1 ? 'Submit & Next' : 'Finish Answers & Review'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </>
            ) : (
              <div className="w-full flex justify-end">
                <button
                  onClick={handleSaveAndFinish}
                  className="px-5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs cursor-pointer transition-all"
                >
                  Save & Finish Mock Assessment
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
