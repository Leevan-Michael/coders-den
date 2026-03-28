import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Onboarding = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [step, setStep] = useState(1); // 1 = mirror screen

    if (!user) return null;

    if (step === 1) {
        return (
            <div className="min-h-screen bg-background text-white p-8 overflow-y-auto font-sans flex flex-col justify-center items-center">
                <div className="max-w-6xl w-full">
                    <h1 className="text-3xl font-bold text-center mb-4 text-white">The Mirror</h1>
                    <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
                        Before you write code, you must explain your thinking. Here are three candidates attempting the "Two Sum" problem.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                        {/* Sample A */}
                        <div className="bg-[#161B22] border text-sm border-[#30363D] p-6 rounded-xl flex flex-col justify-between">
                            <div className="mb-4">
                                <span className="bg-red-500/20 text-red-500 font-bold px-3 py-1 rounded text-xs mb-4 inline-block">Score: 3/10</span>
                                <p className="text-gray-300 italic mb-4">"I will read the array and look for the target. If I see it, I will return it. Otherwise I will use a loop to check all pairs."</p>
                            </div>
                            <div className="text-gray-500 text-xs mt-auto">
                                <strong>AI Feedback:</strong> Vague, no pattern identified, no edge cases considered, brute force.
                            </div>
                        </div>

                        {/* Sample B */}
                        <div className="bg-[#161B22] border text-sm border-[#30363D] p-6 rounded-xl flex flex-col justify-between transform md:-translate-y-4">
                            <div className="mb-4">
                                <span className="bg-amber-500/20 text-amber-500 font-bold px-3 py-1 rounded text-xs mb-4 inline-block">Score: 6/10</span>
                                <p className="text-gray-300 italic mb-4">"I can use a hashmap to store the elements. I will iterate through the array and check if the target minus the current element is in the hashmap. If so, return."</p>
                            </div>
                            <div className="text-gray-500 text-xs mt-auto">
                                <strong>AI Feedback:</strong> Good approach, identifies correct data structure, but lacks time/space complexity analysis and edge cases.
                            </div>
                        </div>

                        {/* Sample C */}
                        <div className="bg-[#161B22] border text-sm border-primary/50 shadow-[0_0_15px_rgba(16,185,129,0.1)] p-6 rounded-xl flex flex-col justify-between">
                            <div className="mb-4">
                                <span className="bg-primary/20 text-primary font-bold px-3 py-1 rounded text-xs mb-4 inline-block">Score: 9/10</span>
                                <p className="text-gray-300 italic mb-4">"The brute force O(N^2) approach is too slow. Instead, I'll use the Hash Map pattern to achieve O(N) time. I'll store each seen number and its index. For each number, I check if target-number exists in map. An edge case is an array with fewer than 2 elements, which I'll handle."</p>
                            </div>
                            <div className="text-gray-500 text-xs mt-auto">
                                <strong>AI Feedback:</strong> Clear pattern ID, rejects brute force with reason, optimal complexity, covers null case.
                            </div>
                        </div>
                    </div>

                    <div className="text-center">
                        <button
                            onClick={() => navigate('/solve/seed-problem')}
                            className="px-8 py-4 bg-primary hover:bg-emerald-600 text-white font-bold rounded-lg transition-transform hover:scale-105 shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                        >
                            Which thinker are you right now? Let's find out.
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return null;
};

export default Onboarding;
