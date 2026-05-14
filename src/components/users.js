const express = require('express');
const router = express.Router();
const auth = require('./authMiddleware');
const { getProfile, updateProfile } = require('./userController');

// @route   GET api/users/profile
// @desc    Get current user's profile
router.get('/profile', auth, getProfile);

// @route   PUT api/users/profile
// @desc    Update user's profile
router.put('/profile', auth, updateProfile);

module.exports = router;