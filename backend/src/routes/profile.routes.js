import express from 'express';
import { getProfile, getSubmissionHistory } from '../controllers/profile.controller.js';
import { authenticateToken } from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/', authenticateToken, getProfile);
router.get('/history', authenticateToken, getSubmissionHistory);

export default router;
