import express from 'express';
import {
    signup,
    login,
    verifyEmail,
    googleCallback,
    requestPasswordReset,
    resetPassword,
    me
} from '../controllers/auth.controller.js';
import { authLimiter } from '../middleware/rateLimit.middleware.js';
import { authenticateToken } from '../middleware/auth.middleware.js';
import passport from 'passport';

const router = express.Router();

router.post('/signup', authLimiter, signup);
router.post('/login', authLimiter, login);
router.post('/verify-email', authLimiter, verifyEmail);

router.post('/request-password-reset', authLimiter, requestPasswordReset);
router.post('/reset-password', authLimiter, resetPassword);

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get('/google/callback', passport.authenticate('google', { session: false }), googleCallback);

router.get('/me', authenticateToken, me);

export default router;
