import express from 'express';
import { sendInvite, joinGroup, validateInvite } from '../controllers/inviteController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, sendInvite);
router.post('/join', protect, joinGroup);
router.get('/validate', validateInvite);

export default router;
