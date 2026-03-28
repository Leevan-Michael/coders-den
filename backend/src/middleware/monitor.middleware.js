export const monitorAuth = (req, res, next) => {
    const { key } = req.query;

    if (!key || key !== process.env.MONITOR_SECRET) {
        return res.status(403).json({ error: 'Forbidden' });
    }

    next();
};
