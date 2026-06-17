// src/routes/projectRoutes.js
const express = require('express');
const { createProject, getProjects } = require('../controllers/projectController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

// Only logged-in users can view projects, but only ADMINS can create them
router.route('/')
  .post(protect, authorize('admin'), createProject)
  .get(protect, getProjects);

module.exports = router;