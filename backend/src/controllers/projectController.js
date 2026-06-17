// src/controllers/projectController.js
const Project = require('../models/Project');
const asyncHandler = require('express-async-handler');

// @desc    Create a new project
// @route   POST /api/projects
// @access  Private/Admin
const createProject = asyncHandler(async (req, res) => {
  const { title, description } = req.body;

  const projectExists = await Project.findOne({ title });

  if (projectExists) {
    res.status(400);
    throw new Error('Project title already exists');
  }

  const project = await Project.create({
    title,
    description,
    createdBy: req.user._id // Taken from JWT protect middleware
  });

  res.status(201).json(project);
});

// @desc    Get all projects
// @route   GET /api/projects
// @access  Private
const getProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find({}).populate('createdBy', 'name email');
  res.json(projects);
});

module.exports = {
  createProject,
  getProjects
};