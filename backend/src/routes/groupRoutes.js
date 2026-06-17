// src/routes/groupRoutes.js me ye updates hone chahiye:
const express = require('express');
const router = express.Router();
const { 
  createGroup, 
  assignTeamLeader, 
  getMySupervisedGroups,
  getMyStudentGroup,
  requestGroupRegistration, // <-- Import naya function
  approveGroupRequest // <-- Import naya function
} = require('../controllers/groupController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Public route: Students can submit group request without logging in
router.post('/request', requestGroupRegistration);

// Protected routes (Teacher Only)
router.use(protect);

router.route('/my-student').get(authorize('student', 'leader'), getMyStudentGroup);

router.route('/').post(authorize('teacher'), createGroup);
router.route('/my-supervised').get(authorize('teacher'), getMySupervisedGroups);
router.route('/:id/leader').put(authorize('teacher'), assignTeamLeader);
router.route('/:id/approve').put(authorize('teacher'), approveGroupRequest); // <-- Onboarding Approval Route

module.exports = router;
