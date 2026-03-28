import React, { useState, useEffect } from 'react';
import ProblemPanel from '../components/solve/ProblemPanel';
import ReasoningTab from '../components/solve/ReasoningTab';
import CodeTab from '../components/solve/CodeTab';
import ResultScreen from '../components/solve/ResultScreen';
import SuccessPopup from '../components/solve/SuccessPopup';
import { useParams, useNavigate } from 'react-router-dom';
import { getProblemByInfo } from '../data/problems';
import api from '../services/api';

const Solve = () => {
    const [activeTab, setActiveTab] = useState('reasoning'); // reasoning | code
    const [reasoningText, setReasoningText] = useState('');
    const [codeText, setCodeText] = useState('// Write your code here');
    const [language, setLanguage] = useState('javascript');
    const [resultData, setResultData] = useState(null);
    const [aiBreakdown, setAiBreakdown] = useState(null);
    const [isReasoningPassed, setIsReasoningPassed] = useState(false);
    const [isEvaluating, setIsEvaluating] = useState(false);
    const [runResult, setRunResult] = useState(null);

    const { id } = useParams();
    const navigate = useNavigate();

    // Look up real problem or hit fallback
    const problem = getProblemByInfo(id);

    const [showSuccess, setShowSuccess] = useState(false);

    const handleEvaluateReasoning = async () => {
        setIsEvaluating(true);
        try {
            const resp = await api.post('/submissions/evaluate-reasoning', {
                problem_id: id,
                reasoning_text: reasoningText
            });
            const breakdown = resp.data.ai_breakdown;

            // Set result to show the AI breakdown card
            setResultData({ ai_breakdown: breakdown });
            setAiBreakdown(breakdown);

            // If score is 7 or higher, they pass
            if (breakdown.total_score >= 7.0) {
                setIsReasoningPassed(true);
            }
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.error || "Failed to evaluate reasoning");
        }
        setIsEvaluating(false);
    }

    const handleRun = async () => {
        setIsEvaluating(true);
        setRunResult(null);
        try {
            const resp = await api.post('/submissions/run', {
                code_text: codeText,
                language: language
            });
            // Show run result output optionally or in console
            console.log(resp.data);
            setRunResult(resp.data);
        } catch (error) {
            console.error(error);
            setRunResult({ compile_output: "Compile or Run Error - Could not execute script." });
        }
        setIsEvaluating(false);
    }

    const handleSubmitCode = async () => {
        setIsEvaluating(true);
        try {
            const resp = await api.post('/submissions/submit', {
                problem_id: id,
                reasoning_text: reasoningText,
                code_text: codeText,
                language: language,
                ai_breakdown: aiBreakdown
            });

            setResultData({
                ai_breakdown: resp.data.ai_breakdown,
                judge0_result: resp.data.judge0_result
            });
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.error || "Failed to submit code");
        }
        setIsEvaluating(false);
    }

    const handleCloseResult = () => {
        // If they passed reasoning but haven't written code yet, just close and switch to code tab
        if (isReasoningPassed && activeTab === 'reasoning') {
            setResultData(null);
            setActiveTab('code');
            return;
        }

        // If judge0_result exists and is Accepted, show success popup
        if (resultData?.judge0_result?.status?.description?.toLowerCase().includes('accepted')) {
            // Unlock next module globally if arrays
            if (id?.startsWith('arrays-')) {
                localStorage.setItem('topic_arrays_completed', 'true');
            }
            // Unlock specific sequential question globally
            if (id) {
                localStorage.setItem(`problem_completed_${id}`, 'true');
            }
            setResultData(null);
            setShowSuccess(true);
        } else {
            setResultData(null);
        }
    };

    const wordCount = reasoningText.trim().split(/\s+/).filter(w => w.length > 0).length;

    return (
        <React.Fragment>
            <div className="flex flex-col md:flex-row h-full bg-[#0F1117] overflow-hidden text-gray-200">
                {/* LEFT PANEL */}
                <div className="w-full md:w-[45%] h-full flex flex-col border-r border-[#2C313C] bg-[#0F1117] overflow-y-auto">
                    <ProblemPanel problem={problem} />
                </div>

                {/* RIGHT PANEL */}
                <div className="w-full md:w-[55%] h-full flex flex-col bg-[#1E1E1E]">
                    {/* Tabs Header */}
                    <div className="flex bg-[#0F1117] pt-2 px-2 gap-1 border-b border-[#2C313C]">
                        <button
                            onClick={() => setActiveTab('reasoning')}
                            className={`px-4 py-2 rounded-t-lg transition-colors font-medium text-sm
                                ${activeTab === 'reasoning' ? 'bg-[#1E1E1E] text-primary' : 'bg-transparent text-gray-500 hover:text-gray-300'}`}
                        >
                            Reasoning
                        </button>
                        <button
                            onClick={() => setActiveTab('code')}
                            className={`px-4 py-2 rounded-t-lg transition-colors font-medium text-sm flex items-center gap-2
                                ${activeTab === 'code' ? 'bg-[#1E1E1E] text-primary' : 'bg-transparent text-gray-500 hover:text-gray-300'}`}
                        >
                            Code
                        </button>
                    </div>

                    {/* Tab Content Area */}
                    <div className="flex-1 relative overflow-hidden flex flex-col">
                        <div className={`absolute inset-0 flex flex-col opacity-100 transition-opacity ${activeTab === 'reasoning' ? 'z-10 bg-[#1E1E1E]' : 'z-0 invisible'}`}>
                            <ReasoningTab
                                text={reasoningText}
                                setText={setReasoningText}
                                wordCount={wordCount}
                            />
                        </div>
                        <div className={`absolute inset-0 flex flex-col opacity-100 transition-opacity ${activeTab === 'code' ? 'z-10 bg-[#1E1E1E]' : 'z-0 invisible'}`}>
                            <CodeTab
                                code={codeText}
                                setCode={setCodeText}
                                language={language}
                                setLanguage={setLanguage}
                                runResult={runResult}
                            />
                        </div>
                    </div>

                    {/* Bottom Actions */}
                    <div className="h-16 flex items-center justify-between px-6 bg-[#0F1117] border-t border-[#2C313C]">
                        <div className="text-sm font-medium">
                            {activeTab === 'code' && (
                                <span className={`${isReasoningPassed ? 'text-primary' : 'text-gray-400'}`}>
                                    {isReasoningPassed ? 'Reasoning Passed ✓' : ''}
                                </span>
                            )}
                            {activeTab === 'reasoning' && (
                                <span className={`${wordCount >= 50 ? 'text-primary' : 'text-gray-400'}`}>
                                    {wordCount} / 50 words
                                </span>
                            )}
                        </div>
                        <div className="flex gap-3">
                            {activeTab === 'reasoning' ? (
                                <button
                                    onClick={handleEvaluateReasoning}
                                    disabled={wordCount < 50 || isEvaluating}
                                    className={`px-4 py-1.5 rounded-md transition text-sm font-medium 
                                        ${wordCount >= 50 && !isEvaluating
                                            ? 'bg-primary text-white shadow-[0_0_15px_rgba(16,185,129,0.4)] hover:shadow-[0_0_20px_rgba(16,185,129,0.6)]'
                                            : 'bg-gray-700 text-gray-400 cursor-not-allowed'}`}
                                >
                                    {isEvaluating ? "Evaluating..." : "Evaluate Reasoning"}
                                </button>
                            ) : (
                                <>
                                    <button
                                        onClick={handleRun}
                                        className="px-4 py-1.5 rounded-md bg-secondary text-white hover:bg-gray-700 transition text-sm font-medium"
                                    >
                                        Run
                                    </button>
                                    <button
                                        onClick={handleSubmitCode}
                                        disabled={!codeText.trim() || isEvaluating}
                                        className={`px-4 py-1.5 rounded-md transition text-sm font-medium 
                                            ${codeText.trim() && !isEvaluating
                                                ? 'bg-primary text-white shadow-[0_0_15px_rgba(16,185,129,0.4)] hover:shadow-[0_0_20px_rgba(16,185,129,0.6)]'
                                                : 'bg-gray-700 text-gray-400 cursor-not-allowed'}`}
                                    >
                                        {isEvaluating ? "Submitting..." : "Submit Code"}
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                </div>

            </div>
            {resultData && <ResultScreen result={resultData} onClose={handleCloseResult} />}
            {showSuccess && <SuccessPopup streak={4} onClose={() => navigate('/topics')} />}
        </React.Fragment>
    );
};

export default Solve;
