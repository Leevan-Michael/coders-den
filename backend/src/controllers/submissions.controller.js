import prisma from '../utils/prisma.js';
import { executeCode } from '../services/judge0.service.js';
import { checkAndDeductToken } from '../services/tokenBudget.service.js';
import { evaluateSubmission } from '../services/llm.service.js';
import { updateStreak } from '../services/streak.service.js';
import { updatePatternStats } from '../services/patternStats.service.js';

export const evaluateReasoning = async (req, res) => {
    try {
        const { problem_id, reasoning_text } = req.body;

        if (!reasoning_text || reasoning_text.trim().split(/\s+/).length < 50) {
            return res.status(400).json({ error: 'Reasoning must be at least 50 words' });
        }

        // Check Token Budget
        const canUseAI = await checkAndDeductToken();
        if (!canUseAI) {
            return res.status(503).json({ error: 'AI evaluations are busy right now.' });
        }

        // Fetch Problem Details
        const problem = await prisma.problem.findUnique({ where: { id: problem_id } });

        let title = problem ? problem.title : problem_id.replace(/-/g, ' ').toUpperCase();
        let description = problem ? problem.description : "A generic algorithm problem";
        let expected_approach = problem ? problem.expected_approach : "Optimize time and space complexity.";

        const ai_breakdown = await evaluateSubmission(
            title,
            description,
            expected_approach,
            reasoning_text
        );

        res.json({ ai_breakdown });
    } catch (error) {
        console.error('Evaluate Reasoning Error:', error);
        res.status(500).json({ error: 'Failed to evaluate reasoning.' });
    }
};

export const runCode = async (req, res) => {
    try {
        const { code_text, language, sample_inputs } = req.body;

        if (!code_text || !language) {
            return res.status(400).json({ error: 'Code and language are required' });
        }

        // Call Judge0
        const result = await executeCode(code_text, language, sample_inputs || "");

        res.json(result);
    } catch (error) {
        console.error('Run Error:', error);
        res.status(500).json({ error: 'Failed to run code' });
    }
};

export const submitCode = async (req, res) => {
    try {
        const { problem_id, reasoning_text, code_text, language, ai_breakdown: previousBreakdown } = req.body;
        const user_id = req.user.id;

        const user = await prisma.user.findUnique({ where: { id: user_id } });

        // 1. Fetch Problem Details
        let problem = await prisma.problem.findUnique({ where: { id: problem_id } });
        if (!problem) {
            problem = {
                title: problem_id.replace(/-/g, ' ').toUpperCase(),
                description: "A generic algorithm problem",
                expected_approach: "Optimize time and space complexity.",
                sample_inputs: "nums = [1,2,3]\n2",
                pattern_tag: problem_id.split('-')[0] || "arrays"
            };
        }

        // 3. Run Code against hidden test cases
        const judge0_result = await executeCode(code_text, language, problem.sample_inputs || "");

        // 4. Evaluate Reasoning via LLM ONLY if not passed from frontend
        let ai_breakdown = previousBreakdown;
        if (!ai_breakdown) {
            // Check Token Budget
            const canUseAI = await checkAndDeductToken();
            if (!canUseAI) return res.status(503).json({ error: 'AI evaluations busy.' });

            ai_breakdown = await evaluateSubmission(
                problem.title,
                problem.description,
                problem.expected_approach,
                reasoning_text
            );
        }

        // 5. Store Submission
        const submission = await prisma.submission.create({
            data: {
                user_id,
                problem_id,
                reasoning_text,
                code_text,
                language,
                judge0_result: judge0_result,
                ai_breakdown: ai_breakdown,
                clarity_score: ai_breakdown.clarity_score,
                pattern_score: ai_breakdown.pattern_score,
                edge_case_score: ai_breakdown.edge_case_score,
                logic_score: ai_breakdown.logic_score,
                total_score: ai_breakdown.total_score,
            }
        });

        // 6. Update Stats & Streak
        await updatePatternStats(user_id, problem.pattern_tag, ai_breakdown.total_score);
        await updateStreak(user_id);

        if (!user.onboarding_completed) {
            await prisma.user.update({ where: { id: user_id }, data: { onboarding_completed: true } });
        }

        res.json({
            submission,
            ai_breakdown,
            judge0_result
        });

    } catch (error) {
        console.error('Submit Error:', error);
        res.status(500).json({ error: 'Failed to submit solution' });
    }
};
