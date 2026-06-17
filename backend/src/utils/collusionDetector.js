// src/utils/collusionDetector.js
// Lightweight heuristic-based "AI" check for biased / colluding peer reviews.
// Two checks are performed:
//   1. Reciprocal inflation: if A rated B and B rated A this same week,
//      and BOTH gave near-perfect scores (>= 9 avg) with very short/generic
//      feedback, it's flagged as suspected collusion (a "you rate me high,
//      I rate you high" pact).
//   2. Low-effort / templated feedback: very short feedback (<10 words) paired
//      with a perfect score is flagged as suspicious (rubber-stamping).

const Evaluation = require('../models/Evaluation');

const GENERIC_PHRASES = [
  'good job', 'good work', 'well done', 'great job', 'nice work',
  'keep it up', 'no issues', 'all good', 'great teammate', 'best teammate'
];

const wordCount = (text = '') => text.trim().split(/\s+/).filter(Boolean).length;

const isGenericFeedback = (text = '') => {
  const lower = text.toLowerCase().trim();
  if (wordCount(lower) <= 4) return true;
  return GENERIC_PHRASES.some((phrase) => lower === phrase || lower === `${phrase}.`);
};

/**
 * Runs collusion checks for a freshly created evaluation.
 * Returns { isCollusionSuspected, collusionReason }
 */
async function checkCollusion(evaluation) {
  const avgScore = (evaluation.communicationScore + evaluation.qualityScore + evaluation.contributionScore) / 3;
  const isNearPerfect = avgScore >= 9;
  const genericText = isGenericFeedback(evaluation.feedback);

  // Check 1: Rubber-stamped perfect score with no substantive feedback
  if (isNearPerfect && genericText) {
    return {
      isCollusionSuspected: true,
      collusionReason: 'Near-perfect score with generic/low-effort feedback (possible rubber-stamping).'
    };
  }

  // Check 2: Reciprocal inflation - the evaluatee already rated this evaluator
  // this week with a near-perfect, generic review too.
  const reciprocal = await Evaluation.findOne({
    evaluator: evaluation.evaluatee,
    evaluatee: evaluation.evaluator,
    weekNumber: evaluation.weekNumber
  });

  if (reciprocal) {
    const reciprocalAvg = (reciprocal.communicationScore + reciprocal.qualityScore + reciprocal.contributionScore) / 3;
    if (isNearPerfect && reciprocalAvg >= 9) {
      // Flag both this evaluation and the reciprocal one
      reciprocal.isCollusionSuspected = true;
      reciprocal.collusionReason = 'Reciprocal near-perfect ratings exchanged in the same week (possible vote-trading pact).';
      await reciprocal.save();

      return {
        isCollusionSuspected: true,
        collusionReason: 'Reciprocal near-perfect ratings exchanged in the same week (possible vote-trading pact).'
      };
    }
  }

  return { isCollusionSuspected: false, collusionReason: null };
}

module.exports = { checkCollusion };
