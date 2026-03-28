import prisma from '../utils/prisma.js';
import axios from 'axios';

const executeWithPiston = async (code, language_name, standard_input) => {
    try {
        const response = await axios.post("https://emkc.org/api/v2/piston/execute", {
            language: language_name,
            version: "*",
            files: [
                {
                    name: "main",
                    content: code
                }
            ],
            stdin: standard_input
        });

        const runResult = response.data.run;
        const compileResult = response.data.compile; // Might exist for compiled languages

        let statusId = 3; // Accepted
        let statusDescription = "Accepted";

        if (compileResult && compileResult.code !== 0) {
            statusId = 6;
            statusDescription = "Compilation Error";
        } else if (runResult.code !== 0) {
            statusId = 11;
            statusDescription = "Runtime Error";
        }

        return {
            stdout: runResult.stdout || null,
            stderr: runResult.stderr || null,
            compile_output: compileResult?.stderr || null,
            status: {
                id: statusId,
                description: statusDescription
            },
            time: "0.01", // Piston doesn't return time/memory cleanly on public level
            memory: "0.00"
        };
    } catch (err) {
        console.error("Piston API Error:", err.message);
        throw new Error('Code execution failed. Is execution engine running?');
    }
}

export const executeCode = async (code, language, sample_inputs) => {
    // Map language to piston recognizable names
    let languageName = 'python';
    switch (language.toLowerCase()) {
        case 'python': languageName = 'python'; break;
        case 'java': languageName = 'java'; break;
        case 'c++': languageName = 'c++'; break;
        case 'javascript': languageName = 'javascript'; break;
    }

    const inputsString = typeof sample_inputs === 'string' ? sample_inputs : JSON.stringify(sample_inputs);

    return await executeWithPiston(code, languageName, inputsString);
}
