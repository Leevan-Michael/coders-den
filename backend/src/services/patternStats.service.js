import prisma from '../utils/prisma.js';

export const updatePatternStats = async (user_id, pattern_tag, total_score) => {
    const existing = await prisma.patternStat.findFirst({
        where: { user_id, pattern_tag }
    });

    if (existing) {
        const newTotalScoreSum = existing.total_score_sum + total_score;
        const newTotalAttempts = existing.total_attempts + 1;
        const newAverage = newTotalScoreSum / newTotalAttempts;

        await prisma.patternStat.update({
            where: { id: existing.id },
            data: {
                total_attempts: newTotalAttempts,
                total_score_sum: newTotalScoreSum,
                average_score: newAverage
            }
        });
    } else {
        await prisma.patternStat.create({
            data: {
                user_id,
                pattern_tag,
                total_attempts: 1,
                total_score_sum: total_score,
                average_score: total_score
            }
        });
    }
}
