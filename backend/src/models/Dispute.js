const mongoose = require('mongoose');

const disputeSchema = new mongoose.Schema({
  raisedBy: {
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
  targetEvaluation: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Evaluation'
    // Optional: student may file a general dispute without linking a specific evaluation
  },
  reason: {
    type: String,
    required: [true, 'Please provide a clear reason for raising this dispute']
  },
  evidenceLinks: {
    type: String, // e.g., git commits logs or screenshots proof
    required: [true, 'Please provide evidence links to support your claim']
  },
  status: {
    type: String,
    enum: ['open', 'under_review', 'resolved'],
    default: 'open'
  },
  resolutionComments: {
    type: String // Teacher comments after reviewing
  },
  resolvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User' // The Teacher who resolves this dispute
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Dispute', disputeSchema);