import express from 'express';
import { createTicket, getUserTickets } from '../controllers/supportController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, createTicket);
router.get('/', protect, getUserTickets);

export default router;
