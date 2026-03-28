import React from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';

import { problemsData } from '../data/problems';

const TopicProblems = () => {
    const { topicId, levelId } = useParams();
    const navigate = useNavigate();

    const list = problemsData[topicId]?.[levelId] || [];

    // Calculate progression based on localStorage completions
    const problems = list.map((p, i) => {
        // First problem always technically "unlocked" to start
        if (i === 0) return { ...p, isAccessible: true };

        // For subsequent problems, check if the completely previous problem is in localStorage
        const prevId = list[i - 1].id;
        const previousCompleted = localStorage.getItem(`problem_completed_${prevId}`) === 'true';

        return { ...p, isAccessible: previousCompleted };
    });

    // If not found, use a fallback
    if (problems.length === 0) {
        problems.push({ id: `${topicId}-${levelId}-fallback`, title: 'No problems configured yet', status: 'locked', isAccessible: false });
    }

    const levelColors = {
        easy: 'text-emerald-400',
        medium: 'text-yellow-400',
        hard: 'text-red-400'
    };

    return (
        <div className="min-h-[calc(100vh-64px)] bg-[#131A26] flex flex-col font-sans p-8 text-gray-200">
            <div className="max-w-4xl mx-auto w-full">
                {/* Back button */}
                <button
                    onClick={() => navigate(`/topics/${topicId}`)}
                    className="text-gray-400 hover:text-[#88cc14] transition-colors flex items-center gap-2 mb-8 font-semibold"
                >
                    ← Back to Levels
                </button>

                <div className="mb-10">
                    <h1 className="text-4xl font-extrabold text-white capitalize flex items-center gap-4">
                        {topicId.replace('-', ' ')}
                        <span className={`text-xl font-bold uppercase ${levelColors[levelId]} bg-[#182236] px-4 py-1 rounded-md border border-[#2D3A54]`}>
                            {levelId}
                        </span>
                    </h1>
                    <p className="text-gray-400 mt-2">Solve these problems to master this topic level.</p>
                </div>

                <div className="flex flex-col gap-4">
                    {problems.map((prob, i) => (
                        <motion.div
                            key={prob.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: i * 0.1 }}
                            onClick={() => {
                                if (prob.isAccessible) {
                                    navigate(`/solve/${prob.id}`);
                                } else {
                                    alert("You must complete the previous question in this level to unlock this one.");
                                }
                            }}
                            className={`p-6 rounded-xl border flex items-center justify-between transition-all group
                                ${!prob.isAccessible
                                    ? 'bg-[#182236] border-gray-800 opacity-60 cursor-not-allowed grayscale'
                                    : 'bg-[#182236] border-[#2D3A54] hover:border-[#88cc14] cursor-pointer hover:shadow-[0_0_15px_rgba(136,204,20,0.15)]'}`}
                        >
                            <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg
                                    ${prob.status === 'completed' ? 'bg-[#88cc14] text-[#131A26]' : 'bg-[#131A26] text-gray-500 border border-gray-700'}
                                    ${prob.status === 'locked' ? '' : 'group-hover:scale-110 transition-transform'}
                                `}>
                                    {prob.status === 'completed' ? '✓' : i + 1}
                                </div>
                                <div>
                                    <h3 className={`text-xl font-bold ${!prob.isAccessible ? 'text-gray-500' : 'text-white group-hover:text-[#88cc14] transition-colors'} capitalize`}>
                                        {prob.title}
                                    </h3>
                                    {!prob.isAccessible && (
                                        <span className="text-xs text-gray-500 font-semibold tracking-wide uppercase mt-1 inline-block">Locked</span>
                                    )}
                                </div>
                            </div>

                            {prob.isAccessible && (
                                <div className="text-gray-400 group-hover:text-[#88cc14] transition-colors">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                                    </svg>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TopicProblems;
