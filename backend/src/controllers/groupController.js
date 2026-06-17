// src/controllers/groupController.js (Complete Unified Code)
const sendEmail = require('../utils/emailService');
const Group = require('../models/Group');
const User = require('../models/User');

// Helper function to generate a unique Base Group ID (e.g., G04)
const generateBaseGroupID = async () => {
  let isUnique = false;
  let baseID = '';
  while (!isUnique) {
    const randomNum = Math.floor(100 + Math.random() * 900); // 3-digit random number
    baseID = `G${randomNum}`;
    const exists = await Group.findOne({ baseGroupID: baseID });
    if (!exists) isUnique = true;
  }
  return baseID;
};

// @desc    Create a new project group & auto-register students (Direct Creation by Teacher)
// @route   POST /api/groups
// @access  Private (Teacher Only)
exports.createGroup = async (req, res) => {
  const { name, project, students } = req.body; 

  try {
    const groupCount = await Group.countDocuments({ teacher: req.user._id, status: 'active' });
    if (groupCount >= 5) {
      return res.status(400).json({ message: 'Limit reached. A teacher can manage a maximum of 5 groups.' });
    }

    if (!students || students.length > 3) {
      return res.status(400).json({ message: 'A group can have a maximum of 3 student members.' });
    }

    const baseGroupID = await generateBaseGroupID();
    const studentIds = [];
    const registeredCredentials = [];

    for (let student of students) {
      const loginID = `${baseGroupID}-${student.regNumber}`;

      const userExists = await User.findOne({ 
        $or: [{ email: student.email }, { loginID: loginID }] 
      });

      if (userExists) {
        return res.status(400).json({ 
          message: `Student with email [${student.email}] or ID [${loginID}] is already registered.` 
        });
      }

      const newUser = await User.create({
        name: student.name,
        email: student.email,
        loginID: loginID,
        password: student.password,
        role: 'student',
        status: 'active'
      });

      await sendEmail(
        newUser.email,
        "FairnessForge - Your Student Login Credentials",
        `Hello <b>${newUser.name}</b>,<br/><br/>Your supervisor has registered you in <b>${name}</b>. Your unique login ID is: <b style="color: #06b6d4; font-size: 16px;">${loginID}</b>. Use this ID and your password to log in.`
      );

      studentIds.push(newUser._id);
      registeredCredentials.push({
        name: newUser.name,
        loginID: newUser.loginID,
        role: newUser.role
      });
    }

    const newGroup = await Group.create({
      name,
      baseGroupID,
      project,
      projectTitle: project,
      projectDescription: project,
      supervisorName: req.user.name,
      teacher: req.user._id,
      members: studentIds,
      status: 'active'
    });

    res.status(201).json({
      message: 'Group created and students registered successfully.',
      group: newGroup,
      credentialsToShare: registeredCredentials
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Request a new group registration (Public Route for Students using your form)
// @route   POST /api/groups/request
// @access  Public
exports.requestGroupRegistration = async (req, res) => {
  const { 
    name, department, section, projectTitle, supervisorName, 
    coSupervisor, projectDescription, studentName, registrationNumber, email, semester
  } = req.body; 

  try {
    // 1. Look up the supervisor by Name in our database
    const supervisor = await User.findOne({ name: supervisorName, role: 'teacher' });
    if (!supervisor) {
      return res.status(404).json({ 
        message: `Supervisor "${supervisorName}" is not registered on the platform. Please check the spelling.` 
      });
    }

    // 2. Map the single student details into the pendingMembers array
    const pendingGroup = await Group.create({
      name: name || projectTitle,
      department,
      section,
      semester,
      projectTitle,
      supervisorName,
      coSupervisor,
      projectDescription,
      studentName,
      registrationNumber,
      email,
      teacher: supervisor._id,
      status: 'pending',
      // baseGroupID NOT set here — assigned only on teacher approval to avoid E11000 null unique error
      pendingMembers: [
        {
          name: studentName,
          email: email,
          regNumber: registrationNumber
        }
      ]
    });

    await sendEmail(
      supervisor.email,
      "FairnessForge - New FYP Group Request",
      `Hello <b>${supervisor.name}</b>,<br/><br/>A new FYP request has been submitted for your approval.<br/><br/><b>Student:</b> ${studentName}<br/><b>Registration:</b> ${registrationNumber}<br/><b>Project:</b> ${projectTitle}<br/><br/>Please open your Supervisor Dashboard and approve the request to generate student login credentials.`
    );

    res.status(201).json({
      message: 'Group registration request submitted successfully. Waiting for your supervisor approval.',
      group: pendingGroup
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Approve student group request & auto-register accounts (Teacher Only)
// @route   PUT /api/groups/:id/approve
// @access  Private (Teacher Only)
exports.approveGroupRequest = async (req, res) => {
  try {
    const group = await Group.findById(req.params.id);
    if (!group) {
      return res.status(404).json({ message: 'Group request not found.' });
    }

    if (group.status === 'active') {
      return res.status(400).json({ message: 'This group is already active.' });
    }

    const groupCount = await Group.countDocuments({ teacher: req.user._id, status: 'active' });
    if (groupCount >= 5) {
      return res.status(400).json({ message: 'You have reached the maximum limit of 5 supervised groups.' });
    }

    // AUTOMATIC ID GENERATION
    const baseGroupID = await generateBaseGroupID();
    const studentIds = [];
    const registeredCredentials = [];

    for (let student of group.pendingMembers) {
      const loginID = `${baseGroupID}-${student.regNumber}`;
      const defaultPassword = "password123";

      const userExists = await User.findOne({ $or: [{ email: student.email }, { loginID }] });
      if (userExists) {
        return res.status(400).json({ 
          message: `Student with email [${student.email}] or ID [${loginID}] is already registered.` 
        });
      }

      const newUser = await User.create({
        name: student.name,
        email: student.email,
        loginID: loginID,
        password: defaultPassword,
        role: 'student',
        status: 'active'
      });

      // Send automated onboarding email to student's Gmail
      await sendEmail(
        newUser.email,
        "FairnessForge - Your Student Login Credentials",
        `Hello <b>${newUser.name}</b>,<br/><br/>Your supervisor has approved your group <b>${group.name}</b>. Your unique login ID is: <b style="color: #06b6d4; font-size: 16px;">${loginID}</b>. Use this ID and your temporary password <b>${defaultPassword}</b> to log in.`
      );

      studentIds.push(newUser._id);
      registeredCredentials.push({ name: newUser.name, loginID: newUser.loginID });
    }

    group.baseGroupID = baseGroupID;
    group.members = studentIds;
    group.status = 'active';
    group.pendingMembers = []; // Clear temporary array
    await group.save();

    res.status(200).json({
      message: 'Group approved and student accounts onboarded successfully.',
      group,
      credentials: registeredCredentials
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Change Team Leader
exports.assignTeamLeader = async (req, res) => {
  const { studentId } = req.body;
  try {
    const group = await Group.findById(req.params.id);
    if (!group) return res.status(404).json({ message: 'Group not found' });
    if (group.teacher.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Unauthorized' });
    if (!group.members.includes(studentId)) return res.status(400).json({ message: 'Student is not a member' });

    if (group.teamLeader) await User.findByIdAndUpdate(group.teamLeader, { role: 'student' });
    await User.findByIdAndUpdate(studentId, { role: 'leader' });
    group.teamLeader = studentId;
    await group.save();
    res.status(200).json({ message: 'Team leader assigned.', group });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// Get supervised groups
exports.getMySupervisedGroups = async (req, res) => {
  try {
    const groups = await Group.find({ teacher: req.user._id })
      .populate('members', 'name email loginID role')
      .populate('teamLeader', 'name email loginID');
    res.status(200).json(groups);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// Get the logged-in student's active group
exports.getMyStudentGroup = async (req, res) => {
  try {
    const group = await Group.findOne({ members: req.user._id })
      .populate('members', 'name email loginID role')
      .populate('teamLeader', 'name email loginID')
      .populate('teacher', 'name email loginID');

    if (!group) {
      return res.status(404).json({ message: 'No active group found for this student.' });
    }

    res.status(200).json(group);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
