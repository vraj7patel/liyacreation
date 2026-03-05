const express = require('express');
const router = express.Router();
const { register, login, logout, getCurrentUser, updateProfile, changePassword } = require('../controllers/authController');
const { isAuthenticated } = require('../middleware/authMiddleware');

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected routes
router.post('/logout', isAuthenticated, logout);
router.get('/me', isAuthenticated, getCurrentUser);
router.put('/profile', isAuthenticated, updateProfile);
router.put('/change-password', isAuthenticated, changePassword);

module.exports = router;
