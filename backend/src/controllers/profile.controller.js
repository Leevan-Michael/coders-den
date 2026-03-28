import prisma from '../utils/prisma.js';

export const getProfile = async (req, res) => {
    try {
        const user_id = req.user.id;

        const user = await prisma.user.findUnique({
            where: { id: user_id },
            select: {
                name: true,
                current_streak: true,
                longest_streak: true,
            }
        });

        const patternStats = await prisma.patternStat.findMany({
            where: { user_id }
        });

        // Calculate radar chart maxes
        let totalClarity = 0, totalPattern = 0, totalEdge = 0, totalLogic = 0;
        const submissions = await prisma.submission.findMany({
            where: { user_id },
            select: { clarity_score: true, pattern_score: true, edge_case_score: true, logic_score: true }
        });

        const subCount = submissions.length || 1;
        for (const sub of submissions) {
            totalClarity += sub.clarity_score;
            totalPattern += sub.pattern_score;
            totalEdge += sub.edge_case_score;
            totalLogic += sub.logic_score;
        }

        const radarData = {
            clarity: (totalClarity / subCount).toFixed(1),
            pattern: (totalPattern / subCount).toFixed(1),
            edgeCase: (totalEdge / subCount).toFixed(1),
            logic: (totalLogic / subCount).toFixed(1)
        };

        res.json({
            user,
            patternStats,
            radarData,
            submissionCount: submissions.length
        });

    } catch (error) {
        console.error('Profile Error:', error);
        res.status(500).json({ error: 'Failed to fetch profile' });
    }
};

export const getSubmissionHistory = async (req, res) => {
    try {
        const user_id = req.user.id;
        const submissions = await prisma.submission.findMany({
            where: { user_id },
            include: {
                problem: {
                    select: { title: true }
                }
            },
            orderBy: { created_at: 'desc' }
        });

        res.json(submissions);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch history' });
    }
}
