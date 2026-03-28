import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const ResultScreen = ({ result, onClose }) => {
    // result has: ai_breakdown (scores in 1-10 range), judge0_result (could be error)
    if (!result) return null;

    const { ai_breakdown, judge0_result } = result;

    const [scores, setScores] = useState({
        total: 0,
        clarity: 0,
        pattern: 0,
        edge: 0,
        logic: 0
    });

    useEffect(() => {
        // Animate scores
        const duration = 1500;
        const steps = 30;
        const interval = duration / steps;

        let step = 0;
        const timer = setInterval(() => {
            step++;
            const progress = step / steps;

            setScores({
                total: ai_breakdown.total_score * progress,
                clarity: ai_breakdown.clarity_score * progress,
                pattern: ai_breakdown.pattern_score * progress,
                edge: ai_breakdown.edge_case_score * progress,
                logic: ai_breakdown.logic_score * progress
            });

            if (step >= steps) {
                clearInterval(timer);
                setScores({
                    total: ai_breakdown.total_score,
                    clarity: ai_breakdown.clarity_score,
                    pattern: ai_breakdown.pattern_score,
                    edge: ai_breakdown.edge_case_score,
                    logic: ai_breakdown.logic_score
                });
            }
        }, interval);
        return () => clearInterval(timer);
    }, [ai_breakdown]);

    return (
        <div className="absolute inset-0 z-50 bg-[#0F1117]/95 backdrop-blur-sm flex justify-center p-6 overflow-y-auto">
            <div className="max-w-2xl w-full h-max bg-[#161B22] border border-[#30363D] rounded-xl shadow-2xl p-8 relative mt-16 mb-16">

                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white text-xl">
                    &times;
                </button>

                {judge0_result ? (
                    <div className="mb-8 p-4 rounded-xl border border-[rgba(255,255,255,0.05)] bg-[#0F1117]">
                        <h3 className="text-xl font-bold text-white mb-2 tracking-wide uppercase">
                            Execution Result
                        </h3>
                        <div className={`p-3 rounded-md border font-mono text-sm mb-3 
                            ${judge0_result.status?.description?.toLowerCase().includes('accepted')
                                ? 'bg-emerald-900/20 border-emerald-500/50 text-emerald-400'
                                : 'bg-red-900/20 border-red-500/50 text-red-400'}`}>
                            {judge0_result.status?.description || 'Unknown Error'}
                        </div>

                        {judge0_result.compile_output && (
                            <div className="mb-2">
                                <p className="text-red-400 font-bold mb-1 text-xs uppercase">Compilation Error:</p>
                                <pre className="text-red-300 whitespace-pre-wrap text-xs bg-black/30 p-2 rounded">{judge0_result.compile_output}</pre>
                            </div>
                        )}
                        {judge0_result.stderr && (
                            <div className="mb-2">
                                <p className="text-red-400 font-bold mb-1 text-xs uppercase">Standard Error:</p>
                                <pre className="text-red-300 whitespace-pre-wrap text-xs bg-black/30 p-2 rounded">{judge0_result.stderr}</pre>
                            </div>
                        )}
                        {judge0_result.stdout && (
                            <div className="mb-2">
                                <p className="text-gray-400 font-bold mb-1 text-xs uppercase">Standard Output:</p>
                                <pre className="text-gray-300 whitespace-pre-wrap text-xs bg-black/30 p-2 rounded">{judge0_result.stdout}</pre>
                            </div>
                        )}
                    </div>
                ) : null}

                <h2 className="text-xl font-bold text-center text-white mb-6 tracking-wide">
                    COGNITIVE EVALUATION
                </h2>

                <div className="flex justify-center mb-8">
                    {/* Circle Score */}
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-32 h-32 rounded-full border-4 border-primary flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                    >
                        <span className="text-4xl font-bold text-white">{scores.total.toFixed(1)}</span>
                    </motion.div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8">
                    {[
                        { label: 'Clarity', val: scores.clarity },
                        { label: 'Pattern', val: scores.pattern },
                        { label: 'Edge Cases', val: scores.edge },
                        { label: 'Logic', val: scores.logic },
                    ].map(s => (
                        <div key={s.label} className="bg-[#0F1117] p-3 rounded-md border border-[rgba(255,255,255,0.05)] flex justify-between items-center">
                            <span className="text-gray-400 font-mono text-sm uppercase">{s.label}</span>
                            <span className="text-white font-bold">{s.val.toFixed(1)}</span>
                        </div>
                    ))}
                </div>

                <div className="space-y-4 mb-8">
                    {/* Strengths */}
                    {ai_breakdown.strengths.map((str, i) => (
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 + (i * 0.2) }}
                            key={i}
                            className="bg-[rgba(16,185,129,0.1)] border-l-4 border-primary p-4 rounded-r-md"
                        >
                            <p className="text-primary text-sm font-bold uppercase mb-1">Strength</p>
                            <p className="text-gray-300 text-sm">{str}</p>
                        </motion.div>
                    ))}

                    {/* Weaknesses */}
                    {ai_breakdown.weaknesses.map((weak, i) => (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1 + (i * 0.2) }}
                            key={i}
                            className="bg-[rgba(245,158,11,0.1)] border-l-4 border-amber-500 p-4 rounded-r-md"
                        >
                            <p className="text-amber-500 text-sm font-bold uppercase mb-1">Blind Spot</p>
                            <p className="text-gray-300 text-sm">{weak}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Improvement */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5 }}
                    className="bg-[#21262D] p-5 rounded-lg border border-[#30363D]"
                >
                    <p className="text-gray-400 font-mono text-xs uppercase mb-2">AI Optimization Protocol</p>
                    <p className="text-gray-200 text-sm italic">"{ai_breakdown.improvement_tip}"</p>
                </motion.div>

                <div className="mt-8 text-center flex justify-between items-center px-4">
                    <span className="text-sm font-mono text-primary font-bold">STREAK: 1 🔥</span>
                    <button onClick={onClose} className="px-6 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-md transition font-medium">
                        Continue Training
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ResultScreen;
