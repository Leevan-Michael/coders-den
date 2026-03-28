import { GoogleGenAI } from '@google/genai';
import { buildPrompt } from '../utils/promptBuilder.js';
import { validateScore } from '../utils/scoreValidator.js';

let ai;
if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
}

export const evaluateSubmission = async (title, description, expected_approach, reasoning_text) => {
    const prompt = buildPrompt(title, description, expected_approach, reasoning_text);

    let retryCount = 0;

    while (retryCount < 2) {
        try {
            if (ai) {
                const completion = await ai.models.generateContent({
                    model: 'gemini-2.5-flash',
                    contents: prompt,
                    config: {
                        responseMimeType: "application/json",
                    }
                });

                const rawText = completion.text || "{}";

                // Cleanup potentially markdown wrapped json
                let cleanContent = rawText.trim();
                if (cleanContent.startsWith('```json')) {
                    cleanContent = cleanContent.slice(7, -3).trim();
                } else if (cleanContent.startsWith('```')) {
                    cleanContent = cleanContent.slice(3, -3).trim();
                }

                const data = JSON.parse(cleanContent);
                const validatedData = validateScore(data);

                if (validatedData) return validatedData;
            } else {
                throw new Error("GEMINI_API_KEY not configured.");
            }

            throw new Error("Invalid response format from LLM");
        } catch (error) {
            console.error(`LLM Evaluation Error (Attempt ${retryCount + 1}):`, error.message);
            retryCount++;

            if (retryCount >= 2) {
                return {
                    clarity_score: 5.0,
                    pattern_score: 5.0,
                    edge_case_score: 5.0,
                    logic_score: 5.0,
                    total_score: 5.0,
                    strengths: ["Attempted to reason through the problem."],
                    weaknesses: ["The AI could not properly evaluate your response at this time."],
                    improvement_tip: "Our systems are busy. But keep coding!"
                };
            }
        }
    }
}
