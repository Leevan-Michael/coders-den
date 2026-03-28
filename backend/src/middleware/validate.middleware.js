export const validateSubmission = (req, res, next) => {
    const { reasoning_text, code_text } = req.body;

    if (!reasoning_text || typeof reasoning_text !== 'string') {
        return res.status(400).json({ error: 'reasoning_text is required' });
    }

    // Count words
    const words = reasoning_text.trim().split(/\s+/).filter(w => w.length > 0);
    if (words.length < 50) {
        return res.status(400).json({ error: 'Reasoning must be at least 50 words' });
    }

    if (words.length > 5000) {
        return res.status(400).json({ error: 'Reasoning exceeds 5000 words limit' });
    }

    if (!code_text || typeof code_text !== 'string' || code_text.trim().length === 0) {
        return res.status(400).json({ error: 'code_text is required and cannot be empty' });
    }

    if (code_text.length > 10000) {
        return res.status(400).json({ error: 'code_text exceeds 10000 characters limit' });
    }

    next();
};
