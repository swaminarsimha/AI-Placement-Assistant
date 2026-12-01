import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, UploadCloud, CheckCircle2, FileText, Loader2 } from 'lucide-react';

import { extractDocumentText } from '../utils/documentParser';
import { parseResumeContent } from '../utils/resumeParser';

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;

function validateSelectedFile(candidateFile) {
  if (!candidateFile) return 'Please select a file.';
  const name = (candidateFile.name || '').toLowerCase();
  const isSupportedExt = name.endsWith('.pdf') || name.endsWith('.docx') || name.endsWith('.txt');
  const isSupportedMime =
    candidateFile.type === 'application/pdf' ||
    candidateFile.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    candidateFile.type === 'text/plain';

  if (!isSupportedExt && !isSupportedMime) {
    return 'Unsupported file format. Please upload a PDF, DOCX, or TXT file.';
  }
  if (candidateFile.size === 0) {
    return 'Selected file is empty (0 bytes).';
  }
  if (candidateFile.size > MAX_FILE_SIZE_BYTES) {
    return 'File exceeds 5MB size limit. Please upload a smaller document.';
  }
  return null;
}

export default function ResumeUploadModal({ isOpen, onClose, onUploadComplete }) {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    if (!isOpen) {
      setIsDragging(false);
      setFile(null);
      setIsAnalyzing(false);
      setAnalyzed(false);
      setErrorMessage(null);
    }
  }, [isOpen]);

  const handlePickedFile = (picked) => {
    if (!picked) return;
    const validationErr = validateSelectedFile(picked);
    if (validationErr) {
      setFile(null);
      setErrorMessage(validationErr);
      return;
    }
    setErrorMessage(null);
    setAnalyzed(false);
    setFile(picked);
  };

  const handleFileDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer?.files?.[0]) {
      handlePickedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e) => {
    if (e.target.files?.[0]) {
      handlePickedFile(e.target.files[0]);
    }
    e.target.value = '';
  };

  const handleStartAnalysis = async () => {
    if (!file || isAnalyzing) return;

    const validationErr = validateSelectedFile(file);
    if (validationErr) {
      setErrorMessage(validationErr);
      return;
    }

    setIsAnalyzing(true);
    setErrorMessage(null);

    try {
      const result = await extractDocumentText(file);

      if (!result.success || !result.text) {
        setIsAnalyzing(false);
        setAnalyzed(false);
        setErrorMessage(result.error || "Could not extract text from this document.");
        return;
      }

      const parsedPreview = parseResumeContent(result.text, file.name, file.size);
      if (!parsedPreview) {
        setIsAnalyzing(false);
        setAnalyzed(false);
        setErrorMessage("Document contains too little readable text to analyze as a resume.");
        return;
      }

      setIsAnalyzing(false);
      setAnalyzed(true);
      setTimeout(() => {
        if (onUploadComplete) {
          onUploadComplete(file, result.text);
        }
        onClose();
      }, 600);
    } catch (err) {
      console.error('Error during document analysis:', err);
      setIsAnalyzing(false);
      setAnalyzed(false);
      setErrorMessage("Failed to process document file.");
    }
  };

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
            className="glass-card w-full max-w-md bg-[#0b0e14] border-amber-500/40 overflow-hidden shadow-2xl p-6 space-y-6"
          >
            <div className="flex items-center justify-between border-b border-[#1e2638] pb-3">
              <h3 className="font-bold text-white text-sm">Upload Resume for ATS & Skill Analysis</h3>
              <button
                type="button"
                onClick={onClose}
                disabled={isAnalyzing}
                className="text-slate-400 hover:text-white disabled:opacity-40 cursor-pointer"
                aria-label="Close upload modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {!analyzed ? (
              <div className="space-y-4">
                <div
                  onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleFileDrop}
                  className={`border-2 border-dashed rounded-xl p-8 text-center space-y-3 transition-all ${
                    isDragging ? 'border-amber-500 bg-amber-500/10' : 'border-[#232d42] bg-[#131822] hover:border-amber-500/40'
                  }`}
                >
                  <UploadCloud className="w-10 h-10 text-amber-500 mx-auto" />
                  <div>
                    <p className="text-xs font-semibold text-white">Drag and drop your resume file here</p>
                    <p className="text-[11px] text-slate-400 mt-1">Supports PDF, DOCX, TXT (Max size: 5MB)</p>
                  </div>

                  <label className="inline-block px-4 py-2 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-400 font-bold text-xs cursor-pointer hover:bg-amber-500/25">
                    Browse File
                    <input type="file" accept=".pdf,.docx,.txt" onChange={handleFileSelect} className="hidden" />
                  </label>
                </div>

                {errorMessage && (
                  <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold">
                    {errorMessage}
                  </div>
                )}

                {file && (
                  <div className="p-3 rounded-lg bg-[#131822] border border-[#1e2638] flex items-center justify-between text-xs gap-2">
                    <div className="flex items-center gap-2 text-white min-w-0">
                      <FileText className="w-4 h-4 text-amber-500 shrink-0" />
                      <span className="font-semibold truncate">{file.name}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 shrink-0">
                      {file.size >= 1024 ? `${(file.size / 1024).toFixed(1)} KB` : `${file.size} bytes`}
                    </span>
                  </div>
                )}

                <button
                  type="button"
                  disabled={!file || isAnalyzing}
                  onClick={handleStartAnalysis}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-bold text-xs shadow-lg shadow-amber-500/20 transition-all disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-black" />
                      <span>Extracting Text & Analyzing Resume...</span>
                    </>
                  ) : (
                    <span>Analyze Resume Now</span>
                  )}
                </button>
              </div>
            ) : (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="font-bold text-white text-base">Analysis Complete!</h4>
                <p className="text-xs text-slate-400">Updating dashboard with results from {file?.name}...</p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
