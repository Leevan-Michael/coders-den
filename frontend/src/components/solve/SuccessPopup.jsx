import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const quotes = [
    "“First, solve the problem. Then, write the code.” – John Johnson",
    "“Any fool can write code that a computer can understand. Good programmers write code that humans can understand.” – Martin Fowler",
    "“Give a man a program, frustrate him for a day. Teach a man to program, frustrate him for a lifetime.” – Muhammad Waly",
    "“Truth can only be found in one place: the code.” – Robert C. Martin",
    "“The only way to learn a new programming language is by writing programs in it.” – Dennis Ritchie"
];

const SuccessPopup = ({ onClose, streak }) => {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="w-full max-w-lg bg-[#182236] border border-[#88cc14] rounded-2xl p-8 text-center relative overflow-hidden shadow-[0_0_50px_rgba(136,204,20,0.2)]"
                >
                    {/* Confetti / abstract bg effect */}
                    <div className="absolute -top-20 -left-20 w-40 h-40 bg-[#88cc14] rounded-full blur-[80px] opacity-30"></div>
                    <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-blue-500 rounded-full blur-[80px] opacity-30"></div>

                    <div className="relative z-10">
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            <h2 className="text-4xl font-black text-white mb-2 tracking-tight">Challenge <span className="text-[#88cc14]">Conquered!</span></h2>
                            <p className="text-gray-400 mb-8 font-medium">Your logic was solid and your code optimal.</p>
                        </motion.div>

                        <motion.div
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ type: "spring", delay: 0.4 }}
                            className="flex flex-col items-center justify-center mb-8 border-y border-[#2D3A54] py-6 bg-[#131A26]/50 rounded-xl"
                        >
                            <span className="text-6xl mb-2">🔥</span>
                            <span className="text-5xl font-black text-orange-500 drop-shadow-[0_0_10px_rgba(249,115,22,0.5)]">
                                {streak} <span className="text-xl text-gray-400 font-bold uppercase tracking-widest">Day Streak</span>
                            </span>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                            className="italic text-gray-300 mb-8 text-lg font-serif"
                        >
                            {randomQuote}
                        </motion.div>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full bg-[#88cc14] hover:bg-[#9FFF33] text-[#131A26] font-bold py-4 rounded-xl transition-colors shadow-[0_0_20px_rgba(136,204,20,0.3)] text-lg"
                            onClick={onClose}
                        >
                            Return to Topics
                        </motion.button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default SuccessPopup;
