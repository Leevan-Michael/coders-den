import prisma from '../utils/prisma.js';

export const checkAndDeductToken = async () => {
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);

    let budget = await prisma.apiTokenBudget.findUnique({
        where: { date: today }
    });

    if (!budget) {
        budget = await prisma.apiTokenBudget.create({
            data: {
                date: today,
                budget_limit: parseInt(process.env.DAILY_AI_BUDGET) || 200
            }
        });
    }

    if (budget.calls_made >= budget.budget_limit) {
        return false;
    }

    await prisma.apiTokenBudget.update({
        where: { id: budget.id },
        data: {
            calls_made: { increment: 1 }
        }
    });

    return true;
}
