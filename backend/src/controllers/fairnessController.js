// src/controllers/fairnessController.js
const WorkLog = require('../models/WorkLog');
const Evaluation = require('../models/Evaluation');
const Group = require('../models/Group');
const asyncHandler = require('express-async-handler');

// Shared calculation logic, used by both route handlers below.
const computeFairness = async (studentId, groupId) => {
  const group = await Group.findById(groupId);
  if (!group) {
    const err = new Error('Group not found');
    err.statusCode = 404;
    throw err;
  }

  // --- PART A: WORK LOG METRICS (50% WEIGHT) ---
  const studentLogs = await WorkLog.find({ student: studentId, group: groupId, status: 'approved' });
  const studentHours = studentLogs.reduce((acc, log) => acc + log.hoursSpent, 0);

  const allTeamLogs = await WorkLog.find({ group: groupId, status: 'approved' });
  const totalTeamHours = allTeamLogs.reduce((acc, log) => acc + log.hoursSpent, 0);
  const teamAverageHours = totalTeamHours / group.members.length || 0;

  let workLogScore = 0;
  if (teamAverageHours > 0) {
    workLogScore = (studentHours / teamAverageHours) * 100;
    if (workLogScore > 100) workLogScore = 100;
  }

  // --- PART B: PEER EVALUATION METRICS (30% WEIGHT) ---
  // Exclude reviews flagged by the collusion/sentiment detector
  const evaluations = await Evaluation.find({ evaluatee: studentId, group: groupId, isCollusionSuspected: false });

  let peerScoreSum = 0;
  evaluations.forEach((item) => {
    const avgScore = (item.communicationScore + item.qualityScore + item.contributionScore) / 3;
    peerScoreSum += avgScore;
  });

  const averagePeerRating = evaluations.length > 0 ? (peerScoreSum / evaluations.length) : 0;
  const peerRatingScore = averagePeerRating * 10;

  // Count flagged/excluded reviews so the UI can show "X reviews excluded as suspicious"
  const flaggedCount = await Evaluation.countDocuments({ evaluatee: studentId, group: groupId, isCollusionSuspected: true });

  // --- PART C: GITHUB COMMIT BONUS (20% WEIGHT) ---
  const verifiedLogsCount = studentLogs.filter((log) => log.isGithubVerified === true).length;
  const githubVerificationScore = studentLogs.length > 0 ? (verifiedLogsCount / studentLogs.length) * 100 : 0;

  // --- FINAL WEIGHTED FAIRNESS CALCULATION ---
  const finalFairnessIndex = Math.round(
    (workLogScore * 0.50) +
    (peerRatingScore * 0.30) +
    (githubVerificationScore * 0.20)
  );

  // --- AUTOMATED GRADE SUGGESTER ---
  let suggestedGrade = 'F';
  if (finalFairnessIndex >= 85) suggestedGrade = 'A';
  else if (finalFairnessIndex >= 70) suggestedGrade = 'B';
  else if (finalFairnessIndex >= 50) suggestedGrade = 'C';
  else if (finalFairnessIndex >= 40) suggestedGrade = 'D';

  return {
    studentId,
    groupId,
    metrics: {
      studentTotalHours: studentHours,
      teamAverageHours: Math.round(teamAverageHours * 10) / 10,
      averagePeerRating: Math.round(averagePeerRating * 10) / 10,
      totalPeerReviewsAnalyzed: evaluations.length,
      flaggedReviewsExcluded: flaggedCount,
      githubVerifiedLogsRatio: `${verifiedLogsCount}/${studentLogs.length}`
    },
    scores: {
      workLogScore: Math.round(workLogScore),
      peerRatingScore: Math.round(peerRatingScore),
      githubVerificationScore: Math.round(githubVerificationScore)
    },
    finalFairnessIndex,
    finalFairnessIndexLabel: `${finalFairnessIndex}%`,
    suggestedGradeRecommendation: suggestedGrade
  };
};

// @desc    Calculate dynamic Fairness Index & Suggested Grade for a student
// @route   GET /api/fairness/student/:studentId/group/:groupId
// @access  Private
const calculateFairnessIndex = asyncHandler(async (req, res) => {
  const { studentId, groupId } = req.params;
  const group = await Group.findById(groupId);
  if (!group) {
    res.status(404);
    throw new Error('Group not found');
  }
  const result = await computeFairness(studentId, groupId);
  res.json(result);
});

// @desc    Calculate the Fairness Index for the logged-in student's own group
// @route   GET /api/fairness/my
// @access  Private (Student/Leader)
const getMyFairnessIndex = asyncHandler(async (req, res) => {
  const group = await Group.findOne({ members: req.user._id });
  if (!group) {
    res.status(404);
    throw new Error('You are not assigned to any active group yet.');
  }

  const result = await computeFairness(req.user._id, group._id);
  res.json(result);
});

module.exports = {
  calculateFairnessIndex,
  getMyFairnessIndex
};
