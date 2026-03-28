export const buildPrompt = (title, description, expected_approach, reasoning_text) => {
    return `
You are an expert technical interviewer and software engineer. I am a candidate explaining my thought process before writing code for a Data Structures and Algorithms problem.

Your task is to evaluate my reasoning based on 4 dimensions: Clarity, Pattern Recognition, Edge Cases, and Logic.

PROBLEM: ${title}
DESCRIPTION: ${description}
EXPECTED INTENDED APPROACH: ${expected_approach}

MY REASONING:
"""
${reasoning_text}
"""

---

To help calibrate your scoring, here are two anchor examples:

ANCHOR 1 (Score 3/10):
Reasoning: "I will read the array and look for the target. If I see it, I will return it. Otherwise I will use a loop to check all pairs."
Why 3/10: This is vague, lacks a clear pattern or algorithmic identification, completely misses edge cases, and provides poor logic.

ANCHOR 2 (Score 8/10):
Reasoning: "This reminds me of a Two Pointer pattern because the array is sorted. Instead of a brute force O(N^2) loop, I can place one pointer at the start and one at the end. I'll sum the values. If the sum is greater than the target, I decrement the right pointer. If smaller, I increment the left. I need to handle the edge case where no pair exists gracefully or if the array has fewer than 2 elements."
Why 8/10: Cleary identifies pattern (Two Pointer), justifies rejecting brute force, explains the core logic well, and mentions the exact edge cases.

---

INSTRUCTIONS:
Evaluate my reasoning and return ONLY a valid JSON object matching the exact structure below. Do not include markdown blocks or any other text outside the JSON.

REQUIRED JSON FORMAT:
{
  "clarity_score": number (1.0 to 10.0),
  "pattern_score": number (1.0 to 10.0),
  "edge_case_score": number (1.0 to 10.0),
  "logic_score": number (1.0 to 10.0),
  "total_score": number (average of the previous 4),
  "strengths": ["string", "string"], (Provide 1 to 2 specific positive observations)
  "weaknesses": ["string"], (Provide 1 to 2 specific blind spots or missed concepts)
  "improvement_tip": "string" (One actionable tip to improve the reasoning)
}
`;
}
