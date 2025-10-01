const express = require('express');
const {
  register,
  login,
  getProfile,
  updateProfile,
  verifyToken
} = require('../controllers/authController');
const { auth } = require('../middleware/auth');
const { registerValidation, loginValidation } = require('../utils/validation');

const router = express.Router();

// Public routes
router.post('/register', registerValidation, register);
router.post('/login', loginValidation, login);

// Protected routes
router.get('/profile', auth, getProfile);
router.put('/profile', auth, updateProfile);
router.get('/verify', auth, verifyToken);

module.exports = router;