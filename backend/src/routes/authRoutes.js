// src/routes/authRoutes.js (Complete Routes)
const express = require('express');
const router = express.Router();
const { 
  registerTeacher, 
  approveTeacher, 
  loginUser, 
  registerAdmin,
  getTeachers,
  getAdminSummary,
  getAllGroups,
  updateProfile,
  changePassword
} = require('../controllers/authController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Public routes
router.post('/register-teacher', registerTeacher);
router.post('/login', loginUser);
router.post('/register-admin', registerAdmin);

// Protected Admin-only Routes (HOD Panel)
router.get('/approve-teacher', protect, authorize('admin'), getTeachers);
router.put('/approve-teacher/:id', protect, authorize('admin'), approveTeacher);
router.get('/admin-summary', protect, authorize('admin'), getAdminSummary);
router.get('/admin-groups', protect, authorize('admin'), getAllGroups);

// Protected routes for all logged-in users (profile CRUD)
router.put('/update-profile', protect, updateProfile);
router.put('/change-password', protect, changePassword);

module.exports = router;
