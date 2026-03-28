import prisma from '../utils/prisma.js';

export const getMonitorData = async (req, res) => {
    try {
        const users = await prisma.user.findMany({
            select: {
                email: true,
                name: true,
                created_at: true,
                current_streak: true,
                last_submission_date: true,
                _count: { select: { submissions: true } }
            },
            orderBy: { created_at: 'desc' },
            take: 50
        });

        const submissions = await prisma.submission.findMany({
            orderBy: { created_at: 'desc' },
            take: 20,
            include: {
                user: { select: { email: true } },
                problem: { select: { title: true } }
            }
        });

        // today's budget
        const today = new Date();
        today.setUTCHours(0, 0, 0, 0);
        const budget = await prisma.apiTokenBudget.findUnique({
            where: { date: today }
        });

        res.json({
            users,
            submissions,
            budget: budget || { calls_made: 0, budget_limit: parseInt(process.env.DAILY_AI_BUDGET) }
        });
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch monitor data' });
    }
}
