import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, CheckCircle2, AlertCircle, Award, RotateCcw, HelpCircle } from 'lucide-react';
import { getFilteredQuestions, APTITUDE_QUESTION_BANK } from '../data/aptitudeQuestionBank';

export default function QuizModal({ 
  isOpen, 
  onClose, 
  category = "All",
  topic = "All",
  difficulty = "All",
  questionCount = 10,
  durationMinutes = 10,
  topicTitle = "Aptitude Assessment", 
  onScoreUpdate 
}) {
  const [questions, setQuestions] = useState([]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(durationMinutes * 60);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Initialize questions and timer when modal opens or filter props change
  useEffect(() => {
    if (!isOpen) return;

    const filtered = getFilteredQuestions({
      category: category !== "All" ? category : (topicTitle.includes("Quantitative") ? "Quantitative" : topicTitle.includes("Logical") ? "Logical Reasoning" : topicTitle.includes("Verbal") ? "Verbal Ability" : topicTitle.includes("Technical") ? "Technical" : "All"),
      topic: topic !== "All" ? topic : "All",
      difficulty,
      questionCount: parseInt(questionCount, 10) || 10
    });

    // Fallback if filter result is empty
    const finalQuestions = filtered.length > 0 ? filtered : APTITUDE_QUESTION_BANK.slice(0, questionCount);

    setQuestions(finalQuestions);
    setCurrentQIndex(0);
    setSelectedAnswers({});
    setTimeLeft((parseInt(durationMinutes, 10) || 10) * 60);
    setIsSubmitted(false);
  }, [isOpen, category, topic, difficulty, questionCount, durationMinutes, topicTitle]);

  // Active Timer Countdown Effect
  useEffect(() => {
    if (!isOpen || isSubmitted) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          // Auto-submit when time reaches zero!
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, isSubmitted, questions]);

  const handleAutoSubmit = () => {
    if (isSubmitted) return;
    performSubmission();
  };

  const performSubmission = () => {
    setIsSubmitted(true);

    let correctCount = 0;
    let wrongCount = 0;
    let unansweredCount = 0;

    questions.forEach((q, idx) => {
      const ans = selectedAnswers[idx];
      if (ans === undefined || ans === null) {
        unansweredCount++;
      } else if (ans === q.correctAnswer) {
        correctCount++;
      } else {
        wrongCount++;
      }
    });

    const total = questions.length;
    const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    const resultPayload = {
      id: Date.now(),
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      topicTitle: topicTitle || category,
      category: category !== "All" ? category : "Aptitude",
      topic: topic !== "All" ? topic : "General",
      difficulty,
      questionCount: total,
      durationMinutes: parseInt(durationMinutes, 10) || 10,
      score: correctCount,
      correct: correctCount,
      wrong: wrongCount,
      unanswered: unansweredCount,
      totalQuestions: total,
      pct,
      percentage: pct
    };

    if (onScoreUpdate) {
      onScoreUpdate(resultPayload);
    }
  };

  const handleSelectOption = (optIndex) => {
    if (isSubmitted) return;
    setSelectedAnswers(prev => ({
      ...prev,
      [currentQIndex]: optIndex
    }));
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const currentQuestion = questions[currentQIndex];

  // Calculated Results Breakdown
  const totalQuestions = questions.length;
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  questions.forEach((q, idx) => {
    const ans = selectedAnswers[idx];
    if (ans === undefined || ans === null) unansweredCount++;
    else if (ans === q.correctAnswer) correctCount++;
    else wrongCount++;
  });
  const scorePct = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="glass-card w-full max-w-2xl bg-[#0b0e14] border-amber-500/40 overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
          >
            {/* Modal Header */}
            <div className="p-4 border-b border-[#1e2638] flex items-center justify-between bg-[#131822]">
              <div>
                <h3 className="font-bold text-white text-sm flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-500" />
                  {topicTitle}
                </h3>
                <p className="text-[11px] text-slate-400">
                  {isSubmitted ? "Test Submitted • Reviewing Answers" : `Question ${currentQIndex + 1} of ${totalQuestions}`}
                </p>
              </div>

              <div className="flex items-center gap-4">
                {!isSubmitted && (
                  <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-mono font-bold ${
                    timeLeft < 60 
                      ? 'bg-red-500/20 border-red-500/50 text-red-400 animate-pulse' 
                      : 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                  }`}>
                    <Clock className="w-3.5 h-3.5" />
                    <span>{formatTime(timeLeft)}</span>
                  </div>
                )}

                <button 
                  onClick={onClose}
                  className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6 overflow-y-auto flex-1">
              {!currentQuestion && !isSubmitted ? (
                <div className="text-center py-10 space-y-3 text-slate-400">
                  <AlertCircle className="w-10 h-10 text-amber-500 mx-auto" />
                  <p className="text-sm font-semibold text-white">No questions available for the selected filters.</p>
                  <p className="text-xs">Try selecting 'All' for difficulty or category.</p>
                </div>
              ) : !isSubmitted ? (
                <>
                  {/* Question */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-amber-400 uppercase">
                        Question {currentQIndex + 1}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-900 border border-slate-700 text-slate-300">
                        {currentQuestion.category} • {currentQuestion.difficulty}
                      </span>
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-relaxed">
                      {currentQuestion.question}
                    </h4>
                  </div>

                  {/* Options */}
                  <div className="space-y-2.5">
                    {currentQuestion.options.map((opt, idx) => {
                      const isSelected = selectedAnswers[currentQIndex] === idx;
                      return (
                        <button
                          key={idx}
                          onClick={() => handleSelectOption(idx)}
                          className={`w-full text-left p-3.5 rounded-xl border text-xs font-medium transition-all flex items-center justify-between cursor-pointer ${
                            isSelected 
                              ? 'bg-amber-500/15 border-amber-500 text-amber-300 font-semibold shadow-md shadow-amber-500/10' 
                              : 'bg-[#131822] border-[#1e2638] text-slate-300 hover:border-slate-600'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold ${
                              isSelected ? 'bg-amber-500 text-black' : 'bg-slate-800 text-slate-400'
                            }`}>
                              {String.fromCharCode(65 + idx)}
                            </span>
                            <span>{opt}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : (
                /* Post-Submission Results View */
                <div className="space-y-6 py-2">
                  <div className="text-center space-y-3">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40 shadow-lg shadow-emerald-500/20">
                      <Award className="w-8 h-8" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white">Assessment Submitted Successfully!</h4>
                      <p className="text-xs text-slate-400 mt-0.5">Category: {category} • Difficulty: {difficulty}</p>
                    </div>

                    {/* Score Metrics Box */}
                    <div className="p-4 rounded-2xl bg-[#131822] border border-amber-500/30 inline-block px-8 my-2 shadow-xl">
                      <div className="flex items-baseline justify-center gap-2">
                        <span className="text-4xl font-black text-amber-400">{correctCount}</span>
                        <span className="text-sm font-bold text-slate-400">/ {totalQuestions}</span>
                      </div>
                      <span className="block text-xs text-emerald-400 font-extrabold mt-1">
                        Accuracy: {scorePct}%
                      </span>
                    </div>

                    <div className="flex items-center justify-center gap-4 text-xs font-semibold pt-1">
                      <span className="text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">✓ Correct: {correctCount}</span>
                      <span className="text-red-400 bg-red-500/10 px-3 py-1 rounded-full border border-red-500/20">✗ Incorrect: {wrongCount}</span>
                      <span className="text-slate-400 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">? Unanswered: {unansweredCount}</span>
                    </div>
                  </div>

                  {/* Question Solutions & Explanations */}
                  <div className="space-y-4 pt-4 border-t border-[#1e2638]">
                    <h5 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                      <HelpCircle className="w-4 h-4 text-amber-400" />
                      Detailed Solutions & Explanations:
                    </h5>

                    {questions.map((q, idx) => {
                      const userAns = selectedAnswers[idx];
                      const isCorrect = userAns === q.correctAnswer;
                      const isUnanswered = userAns === undefined || userAns === null;

                      return (
                        <div key={q.id || idx} className={`p-4 rounded-xl border space-y-2 text-xs transition-all ${
                          isCorrect 
                            ? 'bg-emerald-500/5 border-emerald-500/30' 
                            : isUnanswered
                            ? 'bg-slate-900 border-slate-800'
                            : 'bg-red-500/5 border-red-500/30'
                        }`}>
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-white">Q{idx + 1}. {q.question}</span>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              isCorrect ? 'bg-emerald-500/20 text-emerald-400' : isUnanswered ? 'bg-slate-800 text-slate-400' : 'bg-red-500/20 text-red-400'
                            }`}>
                              {isCorrect ? 'Correct' : isUnanswered ? 'Skipped' : 'Incorrect'}
                            </span>
                          </div>

                          <div className="space-y-1 pt-1 text-[11px]">
                            <p className="text-slate-300">
                              Your Answer: <strong className={isCorrect ? 'text-emerald-400' : isUnanswered ? 'text-slate-500' : 'text-red-400'}>
                                {isUnanswered ? 'None (Unanswered)' : q.options[userAns]}
                              </strong>
                            </p>
                            <p className="text-emerald-400 font-semibold">
                              Correct Answer: {q.options[q.correctAnswer]}
                            </p>
                          </div>

                          {q.explanation && (
                            <p className="text-slate-400 text-[11px] italic bg-[#0b0e14] p-2.5 rounded-lg border border-[#1e2638] mt-2">
                              💡 <strong>Explanation: </strong>{q.explanation}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-[#1e2638] bg-[#131822] flex items-center justify-between">
              {!isSubmitted ? (
                <>
                  <button
                    disabled={currentQIndex === 0}
                    onClick={() => setCurrentQIndex(prev => prev - 1)}
                    className="px-4 py-2 rounded-lg border border-slate-700 text-xs font-medium text-slate-300 disabled:opacity-40 cursor-pointer"
                  >
                    Previous
                  </button>

                  <span className="text-xs text-slate-400 font-mono">
                    {Object.keys(selectedAnswers).length} of {totalQuestions} Answered
                  </span>

                  {currentQIndex < totalQuestions - 1 ? (
                    <button
                      onClick={() => setCurrentQIndex(prev => prev + 1)}
                      className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs cursor-pointer transition-all"
                    >
                      Next Question
                    </button>
                  ) : (
                    <button
                      onClick={performSubmission}
                      className="px-5 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-black font-bold text-xs shadow-lg shadow-emerald-500/20 cursor-pointer transition-all"
                    >
                      Submit Assessment
                    </button>
                  )}
                </>
              ) : (
                <div className="w-full flex justify-between items-center">
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setCurrentQIndex(0);
                      setSelectedAnswers({});
                      setTimeLeft((parseInt(durationMinutes, 10) || 10) * 60);
                    }}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-amber-500/40 text-amber-400 hover:bg-amber-500/15 text-xs font-bold transition-all cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Retake Test</span>
                  </button>

                  <button
                    onClick={onClose}
                    className="px-5 py-2 rounded-lg bg-amber-500 text-black font-bold text-xs hover:bg-amber-400 transition-all cursor-pointer"
                  >
                    Close & Return
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
