const express = require('express');
const { auth } = require('../middleware/auth');
const { getLeaveStats } = require('../controllers/leaveController');

const router = express.Router();

// All dashboard routes require authentication
router.use(auth);

// Dashboard stats (reuse leave stats controller)
router.get('/stats', getLeaveStats);

module.exports = router;