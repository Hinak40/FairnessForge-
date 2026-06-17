const Dispute = require('../models/Dispute');
const Group = require('../models/Group');

// @desc    Raise a new dispute appeal (Student Only)
// @route   POST /api/disputes
// @access  Private (Student/Leader Only)
exports.raiseDispute = async (req, res) => {
  const { targetEvaluation, reason, evidenceLinks } = req.body;
  try {
    const group = await Group.findOne({ members: req.user._id });
    if (!group) return res.status(404).json({ message: 'Group assignment missing' });

    const dispute = await Dispute.create({
      raisedBy: req.user._id,
      group: group._id,
      project: group.project || group.projectTitle || group.name,
      targetEvaluation: targetEvaluation || undefined,
      reason,
      evidenceLinks
    });

    res.status(201).json({
      message: 'Dispute filed successfully and assigned to your supervisor.',
      dispute
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get logged-in student's own disputes
// @route   GET /api/disputes/my
// @access  Private (Student/Leader)
exports.getMyDisputes = async (req, res) => {
  try {
    const disputes = await Dispute.find({ raisedBy: req.user._id })
      .populate('resolvedBy', 'name loginID')
      .sort({ createdAt: -1 });
    res.status(200).json(disputes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get all disputes for a group (Teacher)
// @route   GET /api/disputes/group/:groupId
// @access  Private (Teacher Only)
exports.getGroupDisputes = async (req, res) => {
  try {
    const disputes = await Dispute.find({ group: req.params.groupId })
      .populate('raisedBy', 'name loginID')
      .populate('targetEvaluation')
      .sort({ createdAt: -1 });
    res.status(200).json(disputes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get ALL disputes (Admin/HOD)
// @route   GET /api/disputes
// @access  Private (Admin Only)
exports.getAllDisputes = async (req, res) => {
  try {
    const disputes = await Dispute.find({})
      .populate('raisedBy', 'name loginID')
      .populate('group', 'name baseGroupID')
      .populate('resolvedBy', 'name loginID')
      .sort({ createdAt: -1 });
    res.status(200).json(disputes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Resolve or update dispute status (Teacher or Admin)
// @route   PUT /api/disputes/:id/resolve
// @access  Private (Teacher or Admin)
exports.resolveDispute = async (req, res) => {
  const { status, resolutionComments } = req.body;
  try {
    const dispute = await Dispute.findById(req.params.id);
    if (!dispute) return res.status(404).json({ message: 'Dispute record not found' });

    dispute.status = status;
    dispute.resolutionComments = resolutionComments;
    dispute.resolvedBy = req.user._id;
    await dispute.save();

    res.status(200).json({ message: 'Dispute status updated successfully.', dispute });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
