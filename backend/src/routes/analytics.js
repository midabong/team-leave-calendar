const express = require('express');
const { getFunMatrix } = require('../controllers/analyticsController');
const { auth } = require('../middleware/auth');
const RedshiftService = require('../models/redshift');

const router = express.Router();

// All routes require authentication
router.use(auth);

// Test endpoint to check data
router.get('/test', async (req, res) => {
  try {
    const users = await RedshiftService.getAllUsers();
    const leaves = await RedshiftService.getLeavesByYear(new Date().getFullYear());
    
    res.json({
      success: true,
      data: {
        users: users.slice(0, 3), // First 3 users for testing
        leaves: leaves.slice(0, 3), // First 3 leaves for testing
        userCount: users.length,
        leaveCount: leaves.length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Analytics routes
router.get('/fun-matrix', getFunMatrix);

module.exports = router;
