import express from 'express';
import { generateGroupReport } from '../controllers/reportController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/:groupId', protect, generateGroupReport);

export default router;
