import prisma from '../utils/prisma.js';

export const updateStreak = async (user_id) => {
    const user = await prisma.user.findUnique({ where: { id: user_id } });
    if (!user) return;

    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);

    const lastDate = user.last_ai_reset_date ? new Date(user.last_ai_reset_date) : null;

    let newStreak = user.current_streak;
    const diffDays = lastDate ? (today.getTime() - lastDate.getTime()) / (1000 * 3600 * 24) : -1;

    if (lastDate && diffDays === 0) {
        // already submitted today, do nothing
        return;
    } else if (lastDate && diffDays === 1) {
        // submitted yesterday, increment streak
        newStreak += 1;
    } else {
        // missed a day or first submission, reset to 1
        newStreak = 1;
    }

    await prisma.user.update({
        where: { id: user_id },
        data: {
            current_streak: newStreak,
            longest_streak: Math.max(newStreak, user.longest_streak),
            last_ai_reset_date: today,
            last_submission_date: today
        }
    });
}
