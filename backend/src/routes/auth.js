const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.js');
const { register, login, forgotPassword, getProfile, googleLogin } = require('../controllers/authController.js');

router.post('/register', register);
router.post('/login', login);
router.post('/google', googleLogin);
router.post('/forgot-password', forgotPassword);
router.get('/profile', auth, getProfile);

module.exports = router;
