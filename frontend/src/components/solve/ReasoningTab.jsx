import React from 'react';

const ReasoningTab = ({ text, setText, wordCount }) => {

    // Ghost Prompts disappear on first keystroke
    const showGhosts = text.length === 0;

    return (
        <div className="relative flex-1 p-6 flex flex-col">
            <div className="mb-4">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                    <span>🧠</span> Explain Your Approach
                </h3>
                <p className="text-sm text-gray-400 mt-1">
                    Describe your reasoning, pattern choice, time complexity, and edge cases before coding.
                </p>
            </div>

            <div className="relative flex-1 bg-[#0F1117] rounded-lg border border-[#2C313C] shadow-inner focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all overflow-hidden">
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="w-full h-full p-4 bg-transparent resize-none outline-none text-gray-200 placeholder-transparent z-10 relative"
                    placeholder="Start typing..."
                />

                {showGhosts && (
                    <div className="absolute inset-0 p-4 pointer-events-none text-gray-600 space-y-4 select-none">
                        <p className="animate-pulse">→ The pattern this problem reminds me of is...</p>
                        <p className="animate-pulse" style={{ animationDelay: '0.2s' }}>→ I rejected the brute force approach because...</p>
                        <p className="animate-pulse" style={{ animationDelay: '0.4s' }}>→ The edge case I need to watch out for is...</p>
                    </div>
                )}
            </div>

            <div className="mt-3 flex justify-between items-center text-xs">
                <span className="text-gray-500">Min. 50 words</span>
            </div>
        </div>
    );
}

export default ReasoningTab;
