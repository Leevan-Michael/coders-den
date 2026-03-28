import prisma from '../utils/prisma.js';

export const getProblems = async (req, res) => {
    try {
        const problems = await prisma.problem.findMany({
            select: {
                id: true,
                title: true,
                difficulty: true,
                pattern_tag: true,
                // Don't fetch full description if it's returning a list
            },
        });
        res.json(problems);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch problems' });
    }
};

export const getProblemById = async (req, res) => {
    try {
        const { id } = req.params;
        const problem = await prisma.problem.findUnique({
            where: { id },
            select: {
                id: true,
                title: true,
                description: true,
                difficulty: true,
                pattern_tag: true,
                hints: true,
                examples: true,
                constraints: true,
                sample_inputs: true,
                sample_outputs: true,
                // hide expected_approach and hidden_test_cases
            }
        });

        if (!problem) {
            return res.status(404).json({ error: 'Problem not found' });
        }

        const parsedProblem = {
            ...problem,
            hints: typeof problem.hints === 'string' ? JSON.parse(problem.hints) : problem.hints,
            examples: typeof problem.examples === 'string' ? JSON.parse(problem.examples) : problem.examples,
            constraints: typeof problem.constraints === 'string' ? JSON.parse(problem.constraints) : problem.constraints,
            sample_inputs: typeof problem.sample_inputs === 'string' ? JSON.parse(problem.sample_inputs) : problem.sample_inputs,
            sample_outputs: typeof problem.sample_outputs === 'string' ? JSON.parse(problem.sample_outputs) : problem.sample_outputs,
        };

        res.json(parsedProblem);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch problem' });
    }
};
