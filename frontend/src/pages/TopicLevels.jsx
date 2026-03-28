import React from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';

const levels = [
    { id: 'easy', name: 'Easy', count: 4, desc: 'Master the fundamentals and basic patterns.', color: 'text-emerald-400', border: 'border-emerald-500', bg: 'bg-emerald-900/20' },
    { id: 'medium', name: 'Medium', count: 3, desc: 'Combine patterns and handle tricky edge cases.', color: 'text-yellow-400', border: 'border-yellow-500', bg: 'bg-yellow-900/20' },
    { id: 'hard', name: 'Hard', count: 3, desc: 'Optimize space/time complexity to the limit.', color: 'text-red-400', border: 'border-red-500', bg: 'bg-red-900/20' },
];

const TopicLevels = () => {
    const { topicId } = useParams();
    const navigate = useNavigate();

    return (
        <div className="min-h-[calc(100vh-64px)] bg-[#131A26] flex items-center justify-center font-sans">
            <div className="w-full max-w-4xl px-8">
                {/* Back button */}
                <button
                    onClick={() => navigate('/topics')}
                    className="text-gray-400 hover:text-[#88cc14] transition-colors flex items-center gap-2 mb-8 font-semibold"
                >
                    ← Back to Topics
                </button>

                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-black text-white capitalize mb-4">
                        {topicId.replace('-', ' ')}
                    </h1>
                    <p className="text-lg text-gray-400 max-w-xl mx-auto">
                        Choose your difficulty. Remember, reasoning is the key to progression.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {levels.map((level, i) => (
                        <motion.div
                            key={level.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4, delay: i * 0.15 }}
                            onClick={() => navigate(`/topics/${topicId}/${level.id}`)}
                            className={`p-8 rounded-xl border-2 ${level.border} ${level.bg} cursor-pointer hover:-translate-y-2 hover:shadow-[0_10px_30px_-10px_rgba(255,255,255,0.1)] transition-all flex flex-col items-center text-center`}
                        >
                            <h2 className={`text-3xl font-extrabold mb-2 ${level.color}`}>
                                {level.name}
                            </h2>
                            <div className="bg-[#182236] text-white px-4 py-1 rounded-full text-sm font-bold mb-4 border border-[#2D3A54]">
                                {level.count} Problems
                            </div>
                            <p className="text-gray-300">
                                {level.desc}
                            </p>

                            <div className={`mt-8 w-full py-3 rounded-lg border ${level.border} ${level.color} font-bold hover:bg-${level.color.split('-')[1]}-900/40 transition-colors uppercase tracking-wider`}>
                                Challenge
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TopicLevels;
