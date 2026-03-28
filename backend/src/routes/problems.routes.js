import express from 'express';
import {
    getProblems,
    getProblemById
} from '../controllers/problems.controller.js';
import { authenticateToken } from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/', authenticateToken, getProblems);
router.get('/:id', authenticateToken, getProblemById);

export default router;
