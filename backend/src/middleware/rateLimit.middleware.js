import rateLimit from 'express-rate-limit';

export const authLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    max: 10,
    message: { error: 'Too many authentication attempts, please try again later.' },
});

export const submitLimiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    max: 5,
    message: { error: 'Too many submissions, please wait a minute.' },
});

export const runLimiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    max: 30,
    message: { error: 'Too many code run requests, please wait a minute.' },
});

export const generalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100, // General limit
});
