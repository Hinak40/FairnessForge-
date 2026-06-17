const Evaluation = require('../models/Evaluation');
const Group = require('../models/Group');
const { checkCollusion } = require('../utils/collusionDetector');

// @desc    Submit peer evaluation rating (Student Only)
// @route   POST /api/evaluations
// @access  Private (Student/Leader Only)
exports.submitEvaluation = async (req, res) => {
  const { evaluatee, communicationScore, qualityScore, contributionScore, feedback, weekNumber } = req.body;
  try {
    if (req.user._id.toString() === evaluatee.toString()) {
      return res.status(400).json({ message: 'You cannot evaluate/rate yourself' });
    }
    const group = await Group.findOne({ members: req.user._id });
    if (!group) return res.status(404).json({ message: 'You are not assigned to any group' });
    if (!group.members.map(m => m.toString()).includes(evaluatee.toString())) {
      return res.status(400).json({ message: 'Both you and the peer must belong to the same group' });
    }
    const evaluation = await Evaluation.create({
      evaluator: req.user._id,
      evaluatee,
      group: group._id,
      project: group.project || group.projectTitle || group.name,
      communicationScore,
      qualityScore,
      contributionScore,
      feedback,
      weekNumber
    });
    const collusionResult = await checkCollusion(evaluation);
    if (collusionResult.isCollusionSuspected) {
      evaluation.isCollusionSuspected = true;
      evaluation.collusionReason = collusionResult.collusionReason;
      await evaluation.save();
    }
    res.status(201).json({ message: 'Evaluation submitted successfully', evaluation });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: 'You have already evaluated this peer for this week.' });
    }
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get all evaluations for a group (Teacher)
// @route   GET /api/evaluations/group/:groupId
// @access  Private (Teacher Only)
exports.getGroupEvaluations = async (req, res) => {
  try {
    const evaluations = await Evaluation.find({ group: req.params.groupId })
      .populate('evaluator', 'name loginID')
      .populate('evaluatee', 'name loginID');
    res.status(200).json(evaluations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get evaluations received BY the logged-in student (so they can pick one for dispute)
// @route   GET /api/evaluations/my-received
// @access  Private (Student/Leader)
exports.getMyReceivedEvaluations = async (req, res) => {
  try {
    const evaluations = await Evaluation.find({ evaluatee: req.user._id })
      .populate('evaluator', 'name loginID')
      .sort({ createdAt: -1 });
    res.status(200).json(evaluations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get the logged-in student's group members + whether already rated this week
// @route   GET /api/evaluations/my-teammates?week=N
// @access  Private (Student/Leader)
exports.getMyTeammates = async (req, res) => {
  try {
    const weekNumber = parseInt(req.query.week) || 1;
    const group = await Group.findOne({ members: req.user._id })
      .populate('members', 'name loginID role _id');
    if (!group) return res.status(404).json({ message: 'No group found' });

    const teammates = group.members.filter(m => m._id.toString() !== req.user._id.toString());

    // For each teammate check if we already rated them this week
    const rated = await Evaluation.find({
      evaluator: req.user._id,
      weekNumber
    }).select('evaluatee');

    const ratedIds = rated.map(e => e.evaluatee.toString());

    const result = teammates.map(m => ({
      _id: m._id,
      name: m.name,
      loginID: m.loginID,
      role: m.role,
      alreadyRatedThisWeek: ratedIds.includes(m._id.toString())
    }));

    res.status(200).json({ groupId: group._id, groupName: group.name, teammates: result });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
