const mongoose = require('mongoose');

const evaluationSchema = new mongoose.Schema({
  evaluator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  evaluatee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  group: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Group',
    required: true
  },
  project: {
    type: String,
    trim: true
  },
  communicationScore: {
    type: Number,
    required: true,
    min: 1,
    max: 10
  },
  qualityScore: {
    type: Number,
    required: true,
    min: 1,
    max: 10
  },
  contributionScore: {
    type: Number,
    required: true,
    min: 1,
    max: 10
  },
  feedback: {
    type: String,
    required: [true, 'Please add constructive feedback comments']
  },
  weekNumber: {
    type: Number,
    required: true
  },
  isCollusionSuspected: {
    type: Boolean,
    default: false // Flagged automatically if scores look like a reciprocal/inflated pact
  },
  collusionReason: {
    type: String // Short note on why this review was flagged
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Anti-Spam Index: Prevent evaluating the same person twice in the same week
evaluationSchema.index({ evaluator: 1, evaluatee: 1, weekNumber: 1 }, { unique: true });

module.exports = mongoose.model('Evaluation', evaluationSchema);