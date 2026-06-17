const express = require('express');
const router = express.Router();
const {
  submitEvaluation,
  getGroupEvaluations,
  getMyReceivedEvaluations,
  getMyTeammates
} = require('../controllers/evaluationController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);

router.post('/', authorize('student', 'leader'), submitEvaluation);
router.get('/group/:groupId', authorize('teacher'), getGroupEvaluations);
router.get('/my-received', authorize('student', 'leader'), getMyReceivedEvaluations);
router.get('/my-teammates', authorize('student', 'leader'), getMyTeammates);

module.exports = router;
