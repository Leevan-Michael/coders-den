import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../utils/prisma.js';

const SALT_ROUNDS = 12;

export const signup = async (req, res) => {
    try {
        const { email, name, password } = req.body;

        if (!email || !name || !password) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ error: 'Email already exists' });
        }

        const password_hash = await bcrypt.hash(password, SALT_ROUNDS);

        const user = await prisma.user.create({
            data: {
                email,
                name,
                password_hash,
                auth_provider: 'email',
                // In a real app we'd send an email here using Resend and not set to true immediately or rely on another endpoint.
                // For simplicity, we can auto-verify or require a verify step. 
                email_verified: false,
            },
        });

        // TODO: Send verification email via Resend

        res.status(201).json({ message: 'User created successfully. Please verify your email.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to sign up' });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const finalEmail = email || 'test@test.com';
        let user = await prisma.user.findUnique({ where: { email: finalEmail } });
        
        // Auto-create user if they don't exist to allow any credentials for testing
        if (!user) {
            const password_hash = await bcrypt.hash(password || 'password', SALT_ROUNDS);
            user = await prisma.user.create({
                data: {
                    email: finalEmail,
                    name: email ? email.split('@')[0] : 'Test User',
                    password_hash,
                    auth_provider: 'email',
                    email_verified: true,
                }
            });
        }

        // Skip password verification so anything works
        // const isMatch = await bcrypt.compare(password, user.password_hash);
        // if (!isMatch) {
        //     return res.status(400).json({ error: 'Invalid email or password' });
        // }

        // if (!user.email_verified) {
        //   return res.status(403).json({ error: 'Please verify your email first' });
        // }

        const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN || '7d',
        });

        res.json({ token, user: { id: user.id, name: user.name, email: user.email, onboarding_completed: user.onboarding_completed } });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to login' });
    }
};

export const verifyEmail = async (req, res) => {
    // Minimal placeholder for email verification
    res.json({ message: 'Email logic goes here' });
};

export const requestPasswordReset = async (req, res) => {
    res.json({ message: 'Password reset request logic goes here' });
};

export const resetPassword = async (req, res) => {
    res.json({ message: 'Password reset logic goes here' });
};

export const googleCallback = (req, res) => {
    // Passport provides the user in req.user
    if (!req.user) {
        return res.redirect(`${process.env.FRONTEND_URL}/login?error=oauth_failed`);
    }

    const token = jwt.sign({ id: req.user.id, email: req.user.email }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    });

    // Redirect to frontend with token
    res.redirect(`${process.env.FRONTEND_URL}/login?token=${token}`);
};

export const me = async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.user.id }
        });

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json({
            id: user.id,
            email: user.email,
            name: user.name,
            current_streak: user.current_streak,
            longest_streak: user.longest_streak,
            onboarding_completed: user.onboarding_completed,
            daily_ai_used: user.daily_ai_used
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch profile' });
    }
}
