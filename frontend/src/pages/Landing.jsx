import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Landing = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleAction = async () => {
        try {
            await login('auto', 'auto');
            navigate('/topics');
        } catch (error) {
            console.error('Failed to log in', error);
        }
    };

    return (
        <div
            className="min-h-screen bg-[#131A26] text-gray-200 font-sans overflow-x-hidden"
            onClick={handleAction}
            style={{ cursor: 'pointer' }}
        >
            {/* Header */}
            <header className="px-8 py-6 w-full flex justify-between items-center absolute top-0 z-50">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex items-center gap-2"
                >
                    <div className="w-8 h-8 rounded-md bg-[#88cc14] flex justify-center items-center shadow-[0_0_15px_rgba(136,204,20,0.5)]">
                        <span className="font-bold text-[#131A26] text-lg">C</span>
                    </div>
                    <span className="text-2xl font-bold tracking-tight text-white">Cogni<span className="text-[#88cc14]">Code</span></span>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <button className="px-6 py-2 border-2 border-[#88cc14] text-[#88cc14] rounded-md font-bold hover:bg-[#88cc14] hover:text-[#131A26] transition-all duration-300">
                        Join Now
                    </button>
                </motion.div>
            </header>

            {/* Hero Section */}
            <section className="h-screen flex flex-col justify-center items-center relative text-center px-4">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#88cc14] rounded-full mix-blend-multiply filter blur-[150px] opacity-10 animate-pulse"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-600 rounded-full mix-blend-multiply filter blur-[150px] opacity-10 animate-pulse delay-700"></div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="z-10 max-w-4xl"
                >
                    <h1 className="text-6xl md:text-8xl font-black text-white mb-6 tracking-tight leading-tight">
                        Master DSA <br />
                        <span className="text-[#88cc14]">The Right Way.</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto font-light">
                        CogniCode isn't just about syntax. It's an AI-powered trainer that forces you to <span className="text-white font-medium">reason</span> before you code.
                    </p>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-4 bg-[#88cc14] text-[#131A26] rounded-md font-black text-lg shadow-[0_0_20px_rgba(136,204,20,0.4)] hover:shadow-[0_0_30px_rgba(136,204,20,0.6)] transition-shadow"
                        onClick={(e) => { e.stopPropagation(); handleAction(); }}
                    >
                        Start Coding
                    </motion.button>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="absolute bottom-10 animate-bounce flex flex-col items-center text-gray-500"
                >
                    <span className="text-sm tracking-widest uppercase mb-2">Scroll</span>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
                </motion.div>
            </section>

            {/* About DSA Section */}
            <section className="min-h-screen flex flex-col justify-center bg-[#182236] px-8 py-20 relative">
                <div className="max-w-6xl mx-auto w-full">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="mb-16 text-center"
                    >
                        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Why Data Structures <span className="text-[#88cc14]">&amp;</span> Algorithms?</h2>
                        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                            The tech industry demands solid problem-solving skills. DSA isn't just theory; it's the foundation of scalable systems and passing the hardest technical interviews.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: "Identify Patterns", desc: "Stop memorizing code. Learn the underlying patterns like Sliding Window, Two Pointers, and Fast/Slow.", icon: "🔍" },
                            { title: "Explain First", desc: "Our AI forces you to explain your reasoning before writing a single line of code, just like a real interview.", icon: "🧠" },
                            { title: "Level Up", desc: "Progress through structured paths from Easy to Hard. Track your growth and master every topic.", icon: "📈" }
                        ].map((feature, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.6, delay: idx * 0.2 }}
                                className="bg-[#131A26] p-8 rounded-xl border border-gray-800 hover:border-[#88cc14]/50 transition-colors group"
                            >
                                <div className="text-4xl mb-6 bg-gray-800/50 w-16 h-16 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">{feature.icon}</div>
                                <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Landing;
