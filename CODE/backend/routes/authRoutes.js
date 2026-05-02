import express from 'express';
import { registerUser, loginUser, getProfile, updateProfile, sendTestEmail } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.get('/test-email', protect, sendTestEmail);

export default router;
