import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Share2, Award, Activity, CalendarDays, Code, Grid, Shield, Target } from 'lucide-react';
import {
    Chart as ChartJS,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
} from 'chart.js';
import { Radar } from 'react-chartjs-2';

ChartJS.register(
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend
);

const Profile = () => {
    const { user } = useAuth();

    const [radarData, setRadarData] = useState(null);
    const [stats, setStats] = useState([]);
    const [activeTab, setActiveTab] = useState('Dna');
    const [solvedCount, setSolvedCount] = useState(0);

    const username = user?.name || "Student";
    const initial = username.charAt(0).toUpperCase();

    useEffect(() => {
        // Calculate total problems solved from localStorage
        let count = 0;
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key?.startsWith('problem_completed_') && localStorage.getItem(key) === 'true') {
                count++;
            }
        }
        setSolvedCount(count);

        // Fetch real data in production. Using our mock stats:
        setRadarData({
            clarity: 7.2,
            pattern: 6.8,
            edgeCase: 4.1,
            logic: 7.5
        });

        setStats([
            { id: 1, pattern_tag: 'Arrays & Hashing', total_attempts: 4, average_score: 8.2 },
            { id: 2, pattern_tag: 'Two Pointers', total_attempts: 1, average_score: 6.0 },
            { id: 3, pattern_tag: 'Sliding Window', total_attempts: 2, average_score: 4.5 },
        ]);
    }, []);

    if (!user || !radarData) return <div className="p-8 text-white min-h-screen bg-[#131A26] grid place-items-center">Loading Data...</div>;

    const data = {
        labels: ['Clarity', 'Pattern Recognition', 'Logic', 'Edge Cases'],
        datasets: [
            {
                label: 'Average Score',
                data: [radarData.clarity, radarData.pattern, radarData.logic, radarData.edgeCase],
                backgroundColor: 'rgba(16, 185, 129, 0.2)', // primary green
                borderColor: '#10b981',
                borderWidth: 2,
                pointBackgroundColor: '#10b981',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: '#10b981',
            }
        ],
    };

    const options = {
        scales: {
            r: {
                angleLines: { color: 'rgba(255, 255, 255, 0.05)' },
                grid: { color: 'rgba(255, 255, 255, 0.1)' },
                pointLabels: { color: '#ccc', font: { size: 14, family: 'sans-serif', weight: 'bold' } },
                ticks: { display: false, max: 10, min: 0 }
            }
        },
        plugins: {
            legend: { display: false }
        }
    };

    return (
        <div className="min-h-[calc(100vh-64px)] bg-[#131A26] font-sans text-gray-200">
            {/* Main Container */}
            <div className="max-w-7xl mx-auto px-6 py-10 w-full overflow-y-auto">

                {/* Header Profile Section */}
                <div className="flex flex-col lg:flex-row justify-between gap-8 mb-12">

                    {/* Left: Avatar & Info */}
                    <div className="flex flex-col sm:flex-row gap-8 items-start">
                        {/* Avatar */}
                        <div className="w-40 h-40 shrink-0 rounded-full border-[6px] border-[#182236] flex items-center justify-center text-7xl font-bold bg-[#00a8a8] text-white shadow-[0_0_20px_rgba(0,168,168,0.2)] relative">
                            {initial}
                        </div>

                        {/* Info details */}
                        <div className="flex flex-col pt-2">
                            <div className="flex items-center gap-4 flex-wrap mb-4">
                                <h1 className="text-4xl font-extrabold text-white tracking-wide">{username}</h1>
                                <span className="text-gray-400 text-lg font-mono">[0x8][ENGINEER] <span className="text-gray-500 ml-1">IN</span></span>
                                <span className="bg-[#2a3854] text-blue-200 px-3 py-1 text-sm font-semibold rounded-full border border-[#3b4b6c]">Premium</span>
                            </div>

                            <div className="flex items-center gap-6 mb-8 text-sm text-gray-400">
                                <span className="flex items-center gap-2">
                                    <div className="w-5 h-5 rounded-full bg-red-900/40 border border-red-500/50 flex items-center justify-center text-[10px]">🔴</div>
                                    <span className="font-bold text-white mr-1">0</span> Following
                                </span>
                                <span>
                                    <span className="font-bold text-white mr-1">0</span> Followers
                                </span>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-wrap gap-3 mt-auto">
                                <button className="px-4 py-2 text-sm font-semibold text-gray-300 border border-[#2D3A54] rounded bg-[#182236] hover:bg-[#1f2c41] hover:text-white transition-colors flex items-center gap-2">
                                    Add Socials
                                </button>
                                <button className="px-4 py-2 text-sm font-semibold text-gray-300 border border-[#2D3A54] rounded bg-[#182236] hover:bg-[#1f2c41] hover:text-white transition-colors flex items-center gap-2">
                                    <Award size={16} className="text-gray-400" />
                                    Get certificate ID
                                </button>
                                <button className="px-4 py-2 text-sm font-semibold text-gray-300 border border-[#2D3A54] rounded bg-transparent hover:bg-[#182236] transition-colors flex items-center gap-2">
                                    <Share2 size={16} className="text-gray-400" />
                                    Share profile
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Right: Stats Grid */}
                    <div className="grid grid-cols-2 gap-4 lg:w-[450px] shrink-0">
                        {/* Rank */}
                        <div className="bg-[#182236] rounded p-5 relative border border-[#2D3A54] hover:border-[#88cc14] transition flex flex-col justify-center">
                            <span className="text-amber-400 text-xs font-bold absolute top-3 right-4">top 2%</span>
                            <div className="text-gray-400 text-sm mb-2 font-medium">Global Rank</div>
                            <div className="flex items-center gap-3">
                                <Award className="text-amber-500" size={26} />
                                <span className="text-3xl font-extrabold text-white">42069</span>
                            </div>
                        </div>

                        {/* Average Score */}
                        <div className="bg-[#182236] rounded p-5 flex flex-col justify-center border border-[#2D3A54] hover:border-[#88cc14] transition">
                            <div className="text-gray-400 text-sm mb-2 font-medium">Avg Evaluation</div>
                            <div className="flex items-center gap-3">
                                <Target className="text-purple-400 fill-purple-900/30" size={26} />
                                <span className="text-3xl font-extrabold text-white">6.4</span>
                            </div>
                        </div>

                        {/* Streak */}
                        <div className="bg-[#182236] rounded p-5 flex flex-col justify-center border border-[#2D3A54] hover:border-[#88cc14] transition">
                            <div className="text-gray-400 text-sm mb-2 font-medium">Current Streak</div>
                            <div className="flex items-center gap-3">
                                <span className="text-amber-500 text-2xl">🔥</span>
                                <span className="text-3xl font-extrabold text-white">{user?.current_streak || 0}</span>
                            </div>
                        </div>

                        {/* Completed rooms */}
                        <div className="bg-[#182236] rounded p-5 flex flex-col justify-center border border-[#2D3A54] hover:border-[#88cc14] transition">
                            <div className="text-gray-400 text-sm mb-2 font-medium">Problems Solved</div>
                            <div className="flex items-center gap-3">
                                <div className="w-5 h-6 bg-blue-500 rounded-sm flex items-center justify-center shadow-[0_0_10px_rgba(59,130,246,0.5)]">
                                    <div className="w-1.5 h-1.5 bg-white rounded-full self-start mt-1 mr-1 relative right-[-2px]"></div>
                                </div>
                                <span className="text-3xl font-extrabold text-white">{solvedCount}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Navigation Tabs */}
                <div className="border-b border-[#2D3A54] mt-16 flex gap-6 overflow-x-auto no-scrollbar">
                    <button
                        onClick={() => setActiveTab('Dna')}
                        className={`flex items-center gap-2 pb-4 border-b-2 font-medium whitespace-nowrap transition-colors
                        ${activeTab === 'Dna' ? 'border-[#88cc14] text-white font-bold' : 'border-transparent text-gray-400 hover:text-gray-300'}`}>
                        <Activity size={18} /> Cognitive DNA
                    </button>
                    <button
                        onClick={() => setActiveTab('Mastery')}
                        className={`flex items-center gap-2 pb-4 border-b-2 font-medium whitespace-nowrap transition-colors
                        ${activeTab === 'Mastery' ? 'border-[#88cc14] text-white font-bold' : 'border-transparent text-gray-400 hover:text-gray-300'}`}>
                        <Code size={18} /> Pattern Mastery
                    </button>
                    <button
                        onClick={() => setActiveTab('Certificates')}
                        className={`flex items-center gap-2 pb-4 border-b-2 font-medium whitespace-nowrap transition-colors
                        ${activeTab === 'Certificates' ? 'border-[#88cc14] text-white font-bold' : 'border-transparent text-gray-400 hover:text-gray-300'}`}>
                        <Award size={18} /> Certificates
                    </button>
                    <button
                        onClick={() => setActiveTab('Badges')}
                        className={`flex items-center gap-2 pb-4 border-b-2 font-medium whitespace-nowrap transition-colors
                        ${activeTab === 'Badges' ? 'border-[#88cc14] text-white font-bold' : 'border-transparent text-gray-400 hover:text-gray-300'}`}>
                        <Shield size={18} /> Badges
                    </button>
                </div>

                {/* Tab Content */}
                <div className="py-8">
                    {activeTab === 'Dna' && (
                        <div className="bg-[#182236] border border-[#2D3A54] rounded-xl p-8 flex flex-col lg:flex-row items-center justify-around gap-12 min-h-[300px]">
                            {/* Chart */}
                            <div className="relative w-full max-w-md aspect-square">
                                <Radar data={data} options={options} />
                            </div>

                            {/* Blind Spot Widget */}
                            <div className="bg-[rgba(245,158,11,0.05)] p-8 max-w-sm rounded border border-[rgba(245,158,11,0.3)]">
                                <h3 className="text-amber-500 font-bold uppercase text-lg mb-4 flex items-center gap-2">⚠️ Blind Spot Detected</h3>
                                <p className="text-gray-300 text-lg leading-relaxed">
                                    Your average logic score on <span className="font-bold text-white bg-black/30 px-2 py-0.5 rounded">Sliding Window</span> problems is exceptionally low (<span className="text-red-400 font-bold">4.5</span>).
                                    We recommend re-practicing easy patterns.
                                </p>
                            </div>
                        </div>
                    )}

                    {activeTab === 'Mastery' && (
                        <div className="bg-[#182236] rounded-xl border border-[#2D3A54] overflow-hidden">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-[#0F1117] border-b border-[#2D3A54] text-gray-400 uppercase font-mono text-xs">
                                    <tr>
                                        <th className="px-6 py-4 font-semibold">DSA Pattern Tag</th>
                                        <th className="px-6 py-4 font-semibold text-center">Total Attempts</th>
                                        <th className="px-6 py-4 font-semibold text-right">Avg Evaluate Score</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#2D3A54]">
                                    {stats.map(s => (
                                        <tr key={s.id} className="hover:bg-[rgba(255,255,255,0.02)] transition">
                                            <td className="px-6 py-5 font-bold text-white text-base">{s.pattern_tag}</td>
                                            <td className="px-6 py-5 text-center text-gray-300 text-base">{s.total_attempts}</td>
                                            <td className="px-6 py-5 text-right">
                                                <span className={`px-3 py-1.5 rounded font-extrabold text-sm
                                                        ${s.average_score >= 8 ? 'bg-[rgba(16,185,129,0.2)] text-[#10b981]' :
                                                        s.average_score >= 6 ? 'bg-[rgba(245,158,11,0.2)] text-amber-500' :
                                                            'bg-[rgba(239,68,68,0.2)] text-red-500'
                                                    }
                                                    `}>
                                                    {s.average_score.toFixed(1)} / 10
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {(activeTab === 'Certificates' || activeTab === 'Badges') && (
                        <div className="bg-[#182236] border border-[#2D3A54] rounded-xl p-8 flex items-center justify-center min-h-[300px]">
                            <p className="text-gray-500 font-medium">No data available for this section yet.</p>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default Profile;
