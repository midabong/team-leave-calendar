const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const asyncHandler = require('../utils/asyncHandler');
const supabase = require('../models/supabase');

const toCamelUser = (user) => {
  if (!user) return null;
  return {
    email: user.email,
    firstName: user.first_name,
    team: user.team,
    role: user.role,
    createdAt: user.created_at || user.createdAt,
    updatedAt: user.updated_at || user.updatedAt
  };
};

// Generate JWT token
const generateToken = (user) => {
  return jwt.sign(
    {
      userId: user.email,
      email: user.email,
      firstName: user.firstName || user.first_name,
      team: user.team,
      role: user.role
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRY || '7d'
    }
  );
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const register = asyncHandler(async (req, res) => {
  const { email, password, firstName, team } = req.body;

  // Check if user already exists
  const existingUser = await supabase.getUserByEmail(email);
  if (existingUser) {
    return res.status(400).json({
      success: false,
      error: 'Email already registered. Please use a different email or try logging in.'
    });
  }

  // Hash password
  const saltRounds = 12;
  const hashedPassword = await bcrypt.hash(password, saltRounds);

  // Create user object
  const userData = {
    email,
    password: hashedPassword,
    first_name: firstName,
    team,
    role: 'member' // Default role
  };

  try {
    // Save user to database
    const newUser = await supabase.createUser(userData);

    // Remove password from response and normalize field names
    const { password: _, ...userResponseRaw } = newUser;
    const userResponse = toCamelUser(userResponseRaw);

    // Generate JWT token
    const token = generateToken(userResponse);

    res.status(201).json({
      success: true,
      message: 'Registration successful',
      data: {
        user: userResponse,
        token
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create account. Please try again.'
    });
  }
});

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // Find user by email
  const user = await supabase.getUserByEmail(email);
  if (!user) {
    return res.status(401).json({
      success: false,
      error: 'Email not found, please register first'
    });
  }

  // Check password
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(401).json({
      success: false,
      error: 'Incorrect password'
    });
  }

  // Remove password from response
  const { password: _, ...userResponseRaw } = user;
  const userResponse = toCamelUser(userResponseRaw);

  // Generate JWT token
  const token = generateToken(userResponse);

  res.json({
    success: true,
    message: 'Login successful',
    data: {
      user: userResponse,
      token
    }
  });
});

// @desc    Get current user profile
// @route   GET /api/auth/profile
// @access  Private
const getProfile = asyncHandler(async (req, res) => {
  const user = await supabase.getUserByEmail(req.user.email);

  if (!user) {
    return res.status(404).json({
      success: false,
      error: 'User not found'
    });
  }

  // Remove password from response
  const { password: _, ...userResponseRaw } = user;
  const userResponse = toCamelUser(userResponseRaw);

  res.json({
    success: true,
    data: {
      user: userResponse
    }
  });
});

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
const updateProfile = asyncHandler(async (req, res) => {
  const { firstName, team } = req.body;
  const allowedUpdates = { firstName, team };

  // Filter out undefined values
  const updateData = {};
  Object.keys(allowedUpdates).forEach(key => {
    if (allowedUpdates[key] !== undefined) {
      if (key === 'firstName') {
        updateData.first_name = allowedUpdates[key];
      } else if (key === 'team') {
        updateData.team = allowedUpdates[key];
      }
    }
  });

  if (Object.keys(updateData).length === 0) {
    return res.status(400).json({
      success: false,
      error: 'No valid fields to update'
    });
  }

  try {
    const updatedUser = await supabase.updateUser(req.user.email, updateData);

    // Remove password from response
    const { password: _, ...userResponseRaw } = updatedUser;
    const userResponse = toCamelUser(userResponseRaw);

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        user: userResponse
      }
    });
  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update profile'
    });
  }
});

// @desc    Verify token
// @route   GET /api/auth/verify
// @access  Private
const verifyToken = asyncHandler(async (req, res) => {
  // If we reach here, the token is valid (checked by auth middleware)
  res.json({
    success: true,
    message: 'Token is valid',
    data: {
      user: req.user
    }
  });
});

module.exports = {
  register,
  login,
  getProfile,
  updateProfile,
  verifyToken
};