const WorkLog = require('../models/WorkLog');
const Group = require('../models/Group');

// @desc    Submit a weekly work log (Student Only)
// @route   POST /api/worklogs
// @access  Private (Student/Leader Only)
exports.submitWorkLog = async (req, res) => {
  const { taskTitle, description, evidenceLink, weekNumber, hoursSpent } = req.body;

  try {
    // Find the group where this student is registered
    const group = await Group.findOne({ members: req.user._id });
    if (!group) {
      return res.status(404).json({ message: 'You are not assigned to any group.' });
    }

    const workLog = await WorkLog.create({
      student: req.user._id,
      group: group._id,
      project: group.project || group.projectTitle || group.name,
      taskTitle,
      description,
      evidenceLink,
      weekNumber,
      hoursSpent
    });

    res.status(201).json({
      message: 'Work log submitted successfully and is pending review.',
      workLog
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get work logs for the logged-in student
// @route   GET /api/worklogs/my
// @access  Private (Student/Leader Only)
exports.getMyWorkLogs = async (req, res) => {
  try {
    const logs = await WorkLog.find({ student: req.user._id })
      .populate('student', 'name loginID')
      .populate('group', 'name baseGroupID project projectTitle')
      .sort('-createdAt');

    res.status(200).json(logs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get pending work logs for all groups supervised by the logged-in teacher
// @route   GET /api/worklogs/teacher/pending
// @access  Private (Teacher Only)
exports.getTeacherPendingWorkLogs = async (req, res) => {
  try {
    const groups = await Group.find({ teacher: req.user._id }).select('_id');
    const groupIds = groups.map((group) => group._id);

    const logs = await WorkLog.find({ group: { $in: groupIds }, status: 'pending' })
      .populate('student', 'name loginID')
      .populate('group', 'name baseGroupID')
      .sort('-createdAt');

    res.status(200).json(logs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get all work logs for a specific group (For Teacher review)
// @route   GET /api/worklogs/group/:groupId
// @access  Private (Teacher/Student)
exports.getGroupWorkLogs = async (req, res) => {
  try {
    const logs = await WorkLog.find({ group: req.params.groupId })
      .populate('student', 'name loginID')
      .sort('-createdAt');

    res.status(200).json(logs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Approve or Reject a student work log (Teacher Only)
// @route   PUT /api/worklogs/:id/review
// @access  Private (Teacher Only)
exports.reviewWorkLog = async (req, res) => {
  const { status, feedback } = req.body; // status: 'approved' or 'rejected'

  try {
    const log = await WorkLog.findById(req.params.id);
    if (!log) {
      return res.status(404).json({ message: 'Work log not found' });
    }

    const group = await Group.findById(log.group).select('teacher');
    if (!group || group.teacher.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only review logs for your own groups.' });
    }

    log.status = status;
    if (feedback) log.feedback = feedback;
    await log.save();

    res.status(200).json({
      message: `Work log ${status} successfully.`,
      log
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
