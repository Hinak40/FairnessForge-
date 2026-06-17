// src/routes/fairnessRoutes.js
const express = require('express');
const { calculateFairnessIndex, getMyFairnessIndex } = require('../controllers/fairnessController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Logged-in student/leader: auto-resolves their own group & fairness index
router.get('/my', protect, getMyFairnessIndex);

// Any authorized, logged-in student, teacher, or admin can query the fairness index
router.get('/student/:studentId/group/:groupId', protect, calculateFairnessIndex);

module.exports = router;