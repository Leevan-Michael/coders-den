import React from 'react';
import Editor from '@monaco-editor/react';

const CodeTab = ({ code, setCode, language, setLanguage, runResult }) => {

    return (
        <div className="flex-1 flex flex-col h-full bg-[#1E1E1E]">
            {/* Toolbar */}
            <div className="h-12 bg-[#0F1117] border-b border-[#2C313C] flex items-center px-4 gap-4">
                <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="bg-[#1E1E1E] border border-[#2C313C] text-sm text-gray-300 rounded px-3 py-1.5 focus:outline-none focus:border-primary transition"
                >
                    <option value="javascript">JavaScript</option>
                    <option value="python">Python 3</option>
                    <option value="java">Java</option>
                    <option value="cpp">C++</option>
                </select>
            </div>

            {/* Monaco Container */}
            <div className="flex-1 w-full bg-[#1E1E1E]">
                <Editor
                    height="100%"
                    language={language === 'cpp' ? 'cpp' : language}
                    theme="vs-dark"
                    value={code}
                    onChange={(value) => setCode(value || '')}
                    options={{
                        minimap: { enabled: false },
                        fontSize: 14,
                        wordWrap: 'on',
                        scrollBeyondLastLine: false,
                        padding: { top: 16 }
                    }}
                />
            </div>

            {/* Output Console Panel */}
            <div className={`border-t border-[#2C313C] flex flex-col shrink-0 transition-all duration-300`} style={{ height: runResult ? '256px' : '40px' }}>
                <div className="bg-[#0F1117] h-[40px] shrink-0 px-4 flex items-center justify-between border-b border-[#2C313C]">
                    <span className="text-sm font-semibold text-gray-400">Execution Output</span>
                    {runResult && (
                        <span className={`text-xs px-2 py-1 rounded font-bold uppercase
                            ${runResult?.status?.id === 3 ? 'text-emerald-400 bg-emerald-400/10' : 'text-red-400 bg-red-400/10'}`}>
                            {runResult?.status?.description || 'Finished'}
                        </span>
                    )}
                </div>

                {runResult ? (
                    <div className="flex-1 bg-[#161B22] p-4 overflow-y-auto font-mono text-sm leading-relaxed">
                        {runResult.compile_output && (
                            <div className="mb-4">
                                <p className="text-red-400 font-bold mb-1">Compilation Error:</p>
                                <pre className="text-red-300 whitespace-pre-wrap">{runResult.compile_output}</pre>
                            </div>
                        )}

                        {runResult.stderr && (
                            <div className="mb-4">
                                <p className="text-red-400 font-bold mb-1">Standard Error:</p>
                                <pre className="text-red-300 whitespace-pre-wrap">{runResult.stderr}</pre>
                            </div>
                        )}

                        {runResult.stdout && (
                            <div className="mb-4">
                                <p className="text-emerald-400 font-bold mb-1">Output:</p>
                                <pre className="text-gray-300 whitespace-pre-wrap">{runResult.stdout}</pre>
                            </div>
                        )}

                        {!runResult.stdout && !runResult.stderr && !runResult.compile_output && (
                            <div className="text-gray-500 italic">No output produced.</div>
                        )}

                        <div className="mt-4 pt-2 border-t border-[rgba(255,255,255,0.05)] text-xs text-gray-500 flex gap-4">
                            <span>Time: {runResult.time || '0'}s</span>
                            <span>Memory: {runResult.memory || '0'}KB</span>
                        </div>
                    </div>
                ) : (
                    <div className="flex-1 bg-[#161B22] flex items-center justify-center text-gray-600 text-sm">
                        Run your code to see the output here.
                    </div>
                )}
            </div>
        </div>
    );
};

export default CodeTab;
