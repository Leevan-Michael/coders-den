import express from 'express';
import {
    runCode,
    submitCode,
    evaluateReasoning
} from '../controllers/submissions.controller.js';
import { authenticateToken } from '../middleware/auth.middleware.js';
import { generalLimiter, runLimiter, submitLimiter } from '../middleware/rateLimit.middleware.js';
import { validateSubmission } from '../middleware/validate.middleware.js';

const router = express.Router();

router.post('/run', authenticateToken, runLimiter, runCode);
router.post('/evaluate-reasoning', authenticateToken, submitLimiter, evaluateReasoning);
router.post('/submit', authenticateToken, submitLimiter, validateSubmission, submitCode);

export default router;
