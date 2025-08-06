const express = require('express');
const router = express.Router();
const { getUserProfile, updateBio } = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');

// Public: View any user's profile
router.get('/:id', getUserProfile);

// Private: Update own bio
router.put('/me/update-bio', authMiddleware, updateBio);

module.exports = router;
