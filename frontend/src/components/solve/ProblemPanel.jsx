import React, { useState } from 'react';
import { Copy, ChevronDown, ChevronRight } from 'lucide-react';

const ProblemPanel = ({ problem }) => {
    const [hintsExpanded, setHintsExpanded] = useState({});

    if (!problem) return <div className="p-6">Loading...</div>;

    const toggleHint = (index) => {
        setHintsExpanded(prev => ({ ...prev, [index]: !prev[index] }));
    }

    const { title, difficulty, description, examples, constraints, hints } = problem;

    const diffLower = difficulty.toLowerCase();
    const diffColor = diffLower.includes('easy') ? 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20' :
        diffLower.includes('medium') ? 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20' :
            'text-red-400 bg-red-400/10 border-red-400/20';

    return (
        <div className="p-6 pb-20 max-w-3xl mx-auto w-full">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">{title}</h1>
                <span className={`text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full border ${diffColor}`}>
                    {difficulty}
                </span>
            </div>

            <div className="prose prose-invert max-w-none text-gray-300 mb-8 whitespace-pre-wrap leading-relaxed text-[15px]">
                {description}
            </div>

            {examples && examples.length > 0 && (
                <div className="mb-8 space-y-4">
                    <h3 className="text-lg font-semibold text-white">Examples</h3>
                    {examples.map((ex, i) => (
                        <div key={i} className="bg-[#1E293B] bg-opacity-40 p-4 rounded-md border border-[rgba(255,255,255,0.05)]">
                            <p className="mb-2"><span className="text-gray-400 font-mono text-sm">Input:</span> <span className="font-mono text-sm">{ex.input}</span></p>
                            <p><span className="text-gray-400 font-mono text-sm">Output:</span> <span className="font-mono text-sm">{ex.output}</span></p>
                        </div>
                    ))}
                </div>
            )}

            {constraints && constraints.length > 0 && (
                <div className="mb-8">
                    <h3 className="text-lg font-semibold text-white mb-3">Constraints</h3>
                    <ul className="list-disc pl-5 space-y-1 text-sm text-gray-400 font-mono">
                        {constraints.map((c, i) => <li key={i}>{c}</li>)}
                    </ul>
                </div>
            )}

            {hints && hints.length > 0 && (
                <div className="mb-8 border-t border-[#2C313C] pt-6 space-y-2">
                    {hints.map((hint, i) => (
                        <div key={i} className="border border-[rgba(255,255,255,0.05)] rounded-md overflow-hidden bg-[#161B22]">
                            <button
                                onClick={() => toggleHint(i)}
                                className="w-full flex items-center justify-between p-3 text-left hover:bg-[rgba(255,255,255,0.02)] transition"
                            >
                                <span className="text-sm font-medium text-gray-300 flex items-center gap-2">
                                    💡 Hint {i + 1}
                                </span>
                                {hintsExpanded[i] ? <ChevronDown size={16} className="text-gray-500" /> : <ChevronRight size={16} className="text-gray-500" />}
                            </button>
                            {hintsExpanded[i] && (
                                <div className="p-4 pt-0 text-sm text-gray-400 whitespace-pre-wrap">
                                    {hint}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {/* TODO: Add copy button toast feedback */}
            <button className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition group">
                <Copy size={16} className="group-hover:text-primary transition-colors" />
                Copy Problem Text
            </button>
        </div>
    );
};

export default ProblemPanel;
