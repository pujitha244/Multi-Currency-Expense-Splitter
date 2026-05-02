import express from 'express';
import { createGroup, getGroups, addMember, updateGroup, deleteGroup, removeMember } from '../controllers/groupController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').post(protect, createGroup).get(protect, getGroups);
router.route('/add-member').post(protect, addMember);
router.route('/:id').put(protect, updateGroup).delete(protect, deleteGroup);
router.route('/:id/members').post(protect, addMember).delete(protect, removeMember);

export default router;
