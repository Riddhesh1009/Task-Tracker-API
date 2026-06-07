const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const protect = require('../middleware/auth');

// Public routes - No middleware here
router.post('/register', authController.register);
router.post('/login', authController.login);

// Private routes - protect middleware applied per-route
router.get('/profile', protect, authController.getProfile);
router.put('/profile', protect, authController.updateProfile);

module.exports = router;