const sendEmail = require('../utils/emailService');
const User = require('../models/User');
const Group = require('../models/Group');
const jwt = require('jsonwebtoken');

// Helper function to generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'secretkey123', {
    expiresIn: '30d'
  });
};

const generateTeacherID = async () => {
  const teachers = await User.find({
    role: 'teacher',
    loginID: /^T-\d{3}$/
  }).select('loginID');

  const usedNumbers = teachers
    .map((teacher) => Number(teacher.loginID.replace('T-', '')))
    .filter((value) => Number.isInteger(value));

  let nextNumber = 1;
  while (usedNumbers.includes(nextNumber)) {
    nextNumber += 1;
  }

  return `T-${String(nextNumber).padStart(3, '0')}`;
};

// @desc    Register a new Teacher (Pending Approval)
// @route   POST /api/auth/register-teacher
// @access  Public
exports.registerTeacher = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }

    // Teacher register hoga, status 'pending' hoga aur loginID temporarily generate hogi
    const teacher = await User.create({
      name,
      email,
      password,
      role: 'teacher',
      status: 'pending',
      loginID: `PENDING_${Date.now()}` // HOD baad me isko unique ID se replace karega
    });

    res.status(201).json({
      message: 'Registration successful. Waiting for HOD/Admin approval.',
      _id: teacher._id
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Admin/HOD Approve Teacher & Assign ID
// @route   PUT /api/auth/approve-teacher/:id
// @access  Private (Admin Only)
exports.approveTeacher = async (req, res) => {
  try {
    const teacher = await User.findById(req.params.id);

    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }

    const assignedID = await generateTeacherID();

    teacher.loginID = assignedID;
    teacher.status = 'active';
    await teacher.save();

    await sendEmail(
      teacher.email,
      "FairnessForge - Your HOD Teacher ID Assigned",
      `Hello <b>${teacher.name}</b>,<br/><br/>Your registration has been approved by the HOD. Your assigned login ID is: <b style="color: #06b6d4; font-size: 16px;">${assignedID}</b>. Use this ID and your password to access your Supervisor Dashboard.`
    );


    res.status(200).json({
      message: 'Teacher approved and ID assigned successfully',
      teacher
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Login for All Roles (Admin, approved Teacher, Student, Leader)
// @route   POST /api/auth/login
// @access  Public
exports.loginUser = async (req, res) => {
  const { loginID, password } = req.body;

  try {
    // Select password because we set it false in schema
    const user = await User.findOne({ loginID }).select('+password');

    if (!user) {
      return res.status(401).json({ message: 'Invalid Login ID or Password' });
    }

    // Verify Password
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid Login ID or Password' });
    }

    // Check if account status is Active (HOD/Admin check)
    if (user.status === 'pending') {
      return res.status(403).json({ 
        message: 'Your account is pending HOD/Admin approval. Please wait until your ID is assigned.' 
      });
    }

    if (user.status === 'deactivated') {
      return res.status(403).json({ message: 'Your account has been deactivated.' });
    }

    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      loginID: user.loginID,
      token: generateToken(user._id)
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// @desc    Register a new Admin (For Testing Only)
// @route   POST /api/auth/register-admin
// @access  Public
exports.registerAdmin = async (req, res) => {
  const { name, email, loginID, password } = req.body; // <--- email add kiya
  try {
    const adminExists = await User.findOne({ loginID });
    if (adminExists) {
      return res.status(400).json({ message: 'Admin ID already exists' });
    }

    const admin = await User.create({
      name,
      email, // <--- email save karwaya
      loginID,
      password,
      role: 'admin'
    });

    res.status(201).json({ message: 'Admin registered successfully', admin });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// @desc    Get all teachers (Pending and Active)
// @route   GET /api/auth/approve-teacher
// @access  Private (Admin Only)
exports.getTeachers = async (req, res) => {
  try {
    const teachers = await User.find({ role: 'teacher' });
    res.status(200).json(teachers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Admin dashboard summary
// @route   GET /api/auth/admin-summary
// @access  Private (Admin Only)
exports.getAdminSummary = async (req, res) => {
  try {
    const [
      totalTeachers,
      activeTeachers,
      pendingTeachers,
      totalStudents,
      totalGroups,
      activeGroups,
      pendingGroups
    ] = await Promise.all([
      User.countDocuments({ role: 'teacher' }),
      User.countDocuments({ role: 'teacher', status: 'active' }),
      User.countDocuments({ role: 'teacher', status: 'pending' }),
      User.countDocuments({ role: { $in: ['student', 'leader'] } }),
      Group.countDocuments({}),
      Group.countDocuments({ status: 'active' }),
      Group.countDocuments({ status: 'pending' })
    ]);

    res.status(200).json({
      totalTeachers,
      activeTeachers,
      pendingTeachers,
      totalStudents,
      totalGroups,
      activeGroups,
      pendingGroups
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get all groups for admin overview
// @route   GET /api/auth/admin-groups
// @access  Private (Admin Only)
exports.getAllGroups = async (req, res) => {
  try {
    const groups = await Group.find({})
      .populate('members', 'name loginID')
      .populate('teacher', 'name loginID')
      .sort({ createdAt: -1 });
    res.status(200).json(groups);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Update logged-in user's profile name
// @route   PUT /api/auth/update-profile
// @access  Private
exports.updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (req.body.name) user.name = req.body.name.trim();
    await user.save();
    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      loginID: user.loginID,
      status: user.status
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Change logged-in user's password
// @route   PUT /api/auth/change-password
// @access  Private
exports.changePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  try {
    const user = await User.findById(req.user._id).select('+password');
    if (!user) return res.status(404).json({ message: 'User not found' });

    const isMatch = await user.matchPassword(currentPassword);
    if (!isMatch) return res.status(401).json({ message: 'Current password is incorrect' });

    if (!newPassword || newPassword.length < 6) {
      return res.status(400).json({ message: 'New password must be at least 6 characters' });
    }

    user.password = newPassword;
    await user.save();
    res.status(200).json({ message: 'Password changed successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
