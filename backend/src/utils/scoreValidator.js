export const validateScore = (data) => {
    try {
        const requiredNumberFields = ['clarity_score', 'pattern_score', 'edge_case_score', 'logic_score', 'total_score'];
        for (const field of requiredNumberFields) {
            if (typeof data[field] !== 'number' || data[field] < 0 || data[field] > 10) {
                throw new Error(`Invalid or missing ${field}`);
            }
        }

        if (!Array.isArray(data.strengths) || data.strengths.length === 0) {
            data.strengths = ["Solid attempt at reasoning."];
        }

        if (!Array.isArray(data.weaknesses) || data.weaknesses.length === 0) {
            data.weaknesses = ["Could be more specific."];
        }

        if (typeof data.improvement_tip !== 'string' || data.improvement_tip.trim() === '') {
            data.improvement_tip = "Keep practicing structured reasoning.";
        }

        return {
            clarity_score: Number(data.clarity_score.toFixed(1)),
            pattern_score: Number(data.pattern_score.toFixed(1)),
            edge_case_score: Number(data.edge_case_score.toFixed(1)),
            logic_score: Number(data.logic_score.toFixed(1)),
            total_score: Number(data.total_score.toFixed(1)),
            strengths: data.strengths,
            weaknesses: data.weaknesses,
            improvement_tip: data.improvement_tip
        };
    } catch (err) {
        console.error("Score validation error:", err.message);
        return null; // Signals llm service to retry
    }
}
