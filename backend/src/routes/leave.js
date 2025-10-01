const express = require('express');
const {
  getAllLeaves,
  getUserLeaves,
  createLeave,
  updateLeave,
  deleteLeave,
  getLeaveStats
} = require('../controllers/leaveController');
const { auth } = require('../middleware/auth');
const { leaveValidation, updateLeaveValidation } = require('../utils/validation');

const router = express.Router();

// All routes require authentication
router.use(auth);

// Leave statistics
router.get('/stats', getLeaveStats);

// CRUD operations
router.get('/', getAllLeaves);
router.get('/user/:userId', getUserLeaves);
router.post('/', leaveValidation, createLeave);
router.put('/:leaveId', updateLeaveValidation, updateLeave);
router.delete('/:leaveId', deleteLeave);

module.exports = router;