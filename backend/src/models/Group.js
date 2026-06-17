// src/models/Group.js (Complete Clean Schema)
const mongoose = require('mongoose');

const groupSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add group name']
  },
  studentName: {
    type: String
  },
  registrationNumber: {
    type: String
  },
  email: {
    type: String
  },
  department: {
    type: String
  },
  section: {
    type: String
  },
  semester: {
    type: String
  },
  projectTitle: {
    type: String
  },
  project: {
    type: String
  },
  supervisorName: {
    type: String,
    required: [true, 'Please add supervisor name']
  },
  coSupervisor: {
    type: String // Optional
  },
  projectDescription: {
    type: String,
    required: [true, 'Please add project description']
  },
  baseGroupID: {
    type: String,
    trim: true,
    unique: true,
    sparse: true,
    default: undefined  // Never store null - sparse index only indexes actual values
  },
  teacher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Please assign a supervising teacher']
  },
  teamLeader: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  status: {
    type: String,
    enum: ['pending', 'active'],
    default: 'pending'
  },
  members: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  ],
  pendingMembers: [
    {
      name: { type: String, required: true },
      email: { type: String, required: true },
      regNumber: { type: String, required: true }
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Group', groupSchema);
