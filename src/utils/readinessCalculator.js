/**
 * Centralized Placement Readiness Calculation Engine
 * 
 * Deterministically computes Placement Readiness Score (10% - 99%) based on:
 * 1. ATS Resume Score (30%)
 * 2. Aptitude Practice Average Accuracy (25%)
 * 3. Job Hunt Applications & Engagement (20%)
 * 4. Profile Completeness (15%)
 * 5. Interview Preparation Progress (10%)
 */

export function calculateReadinessScore(params = {}) {
  // Support positional or object destructuring parameters
  let userProfile, uploadedResume, aptitudeAttempts, interviewProgress, jobApplications;

  if (arguments.length > 1 || (params && !params.userProfile && !params.uploadedResume)) {
    userProfile = arguments[0];
    uploadedResume = arguments[1];
    const aptArg = arguments[2];
    const jobArg = arguments[3];
    aptitudeAttempts = Array.isArray(aptArg?.testAttempts) ? aptArg.testAttempts : Array.isArray(aptArg) ? aptArg : [];
    jobApplications = Array.isArray(jobArg) ? jobArg : [];
  } else {
    userProfile = params.userProfile;
    uploadedResume = params.uploadedResume;
    aptitudeAttempts = Array.isArray(params.aptitudeAttempts) ? params.aptitudeAttempts : Array.isArray(params.aptitudeData?.testAttempts) ? params.aptitudeData.testAttempts : [];
    interviewProgress = params.interviewProgress;
    jobApplications = Array.isArray(params.jobApplications) ? params.jobApplications : Array.isArray(params.jobData) ? params.jobData : [];
  }

  // 1. ATS Resume Rating (30%) — 0 if no resume uploaded
  const atsScore = Number(uploadedResume?.atsScore) || 0;
  const atsPart = atsScore * 0.30;

  // 2. Aptitude Average Score (25%)
  const aptCount = aptitudeAttempts.length;
  const aptAvg = aptCount > 0 
    ? (aptitudeAttempts.reduce((s, a) => s + (a.percentage || a.accuracy || a.pct || 0), 0) / aptCount)
    : 0;
  const aptPart = aptAvg * 0.25;

  // 3. Job Hunt Activity (20%)
  const appCount = jobApplications.length;
  const appScore = Math.min(100, appCount * 25);
  const appPart = appScore * 0.20;

  // 4. Profile Completeness (15%)
  let profilePoints = 0;
  if (userProfile?.name) profilePoints += 20;
  if (userProfile?.cgpa && parseFloat(userProfile.cgpa) > 0) profilePoints += 20;
  if (userProfile?.branch) profilePoints += 20;
  if (userProfile?.skills && Array.isArray(userProfile.skills) && userProfile.skills.length > 0) profilePoints += 20;
  if (userProfile?.email && userProfile?.phone) profilePoints += 20;
  const profilePart = profilePoints * 0.15;

  // 5. Interview Preparedness (10%)
  const completedInt = interviewProgress?.completedQuestionIds?.length || 0;
  const interviewPart = Math.min(100, completedInt * 20) * 0.10;

  const total = Math.round(atsPart + aptPart + appPart + profilePart + interviewPart);
  const overallScore = Math.min(99, Math.max(10, total));
  const readinessGrade = overallScore >= 90 ? 'Exceptional' : overallScore >= 75 ? 'Great Readiness' : 'Moderate Readiness';

  return { overallScore, readinessGrade, score: overallScore };
}

// Backward-compatible export returning numeric readiness score
export function calculatePlacementReadiness(userProfile, uploadedResume, aptitudeData, jobData) {
  const result = calculateReadinessScore({
    userProfile,
    uploadedResume,
    aptitudeData,
    jobData
  });
  return result.overallScore;
}
