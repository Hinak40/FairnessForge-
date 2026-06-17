const mongoose = require('mongoose');

const workLogSchema = new mongoose.Schema({
  student: {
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
  taskTitle: {
    type: String,
    required: [true, 'Please add a task title'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  evidenceLink: {
    type: String, // e.g., GitHub Commit Link or Document URL
    required: [true, 'Please add an evidence link (e.g., GitHub, drive)']
  },
  weekNumber: {
    type: Number,
    required: [true, 'Please specify the project week']
  },
  hoursSpent: {
    type: Number,
    required: [true, 'Please specify hours spent']
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  isGithubVerified: {
    type: Boolean,
    default: false // Auto-set true when evidenceLink is a valid GitHub commit/repo URL
  },
  feedback: {
    type: String // Teacher's feedback during approval/rejection
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Auto-verify: mark as GitHub-verified if the evidence link points to github.com
workLogSchema.pre('save', function(next) {
  if (this.isModified('evidenceLink') || this.isNew) {
    this.isGithubVerified = /^https?:\/\/(www\.)?github\.com\//i.test(this.evidenceLink || '');
  }
  next();
});

module.exports = mongoose.model('WorkLog', workLogSchema);
