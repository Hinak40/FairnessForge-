const express = require('express');
const router = express.Router();
const { 
  submitWorkLog, 
  getMyWorkLogs,
  getTeacherPendingWorkLogs,
  getGroupWorkLogs, 
  reviewWorkLog 
} = require('../controllers/workLogController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);

// Student only route to submit logs
router.post('/', authorize('student', 'leader'), submitWorkLog);
router.get('/my', authorize('student', 'leader'), getMyWorkLogs);
router.get('/teacher/pending', authorize('teacher'), getTeacherPendingWorkLogs);

// Teacher/Student route to view logs of a group
router.get('/group/:groupId', authorize('teacher', 'student', 'leader'), getGroupWorkLogs);

// Teacher only route to approve/reject logs
router.put('/:id/review', authorize('teacher'), reviewWorkLog);

module.exports = router;
