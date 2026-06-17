const express = require('express');
const router = express.Router();
const {
  raiseDispute,
  getMyDisputes,
  getGroupDisputes,
  getAllDisputes,
  resolveDispute
} = require('../controllers/disputeController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);

router.post('/', authorize('student', 'leader'), raiseDispute);
router.get('/my', authorize('student', 'leader'), getMyDisputes);
router.get('/group/:groupId', authorize('teacher'), getGroupDisputes);
router.get('/', authorize('admin'), getAllDisputes);
router.put('/:id/resolve', authorize('teacher', 'admin'), resolveDispute);

module.exports = router;
