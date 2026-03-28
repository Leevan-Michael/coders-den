import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Flame, User, LogOut } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const location = useLocation();

    if (!user || location.pathname === '/login') {
        return null;
    }

    return (
        <nav className="h-14 border-b border-[#2C313C] bg-[#0F1117] flex items-center justify-between px-6 z-50">
            <div className="flex items-center gap-6">
                <Link to="/topics" className="text-xl font-bold tracking-tight text-white hover:text-primary transition">
                    Cogni<span className="text-primary">Code</span>
                </Link>

                <div className="flex gap-4 border-l border-[#2C313C] pl-6 text-sm font-medium">
                    {/* We won't build a full problem list for this demo, just Solve and Profile */}
                    <Link to="/topics" className={`${location.pathname.includes('/topics') ? 'text-white' : 'text-gray-400 hover:text-gray-200'} transition`}>
                        Topics
                    </Link>
                </div>
            </div>

            <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 text-sm font-bold font-mono">
                    <Flame size={18} className="text-orange-500" />
                    <span className="text-gray-200">{user.current_streak || 0}</span>
                </div>

                <div className="flex items-center gap-6 text-sm font-medium text-gray-300">

                    {/* User Avatar Circle */}
                    <Link to="/profile" className="flex items-center hover:scale-105 transition-transform" title="Profile Dashboard">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold bg-[#00a8a8] text-white shadow-md border-2 border-transparent hover:border-[#88cc14] transition-colors">
                            {(user.name && user.name.charAt(0).toUpperCase()) || 'U'}
                        </div>
                    </Link>

                    <button onClick={logout} className="text-gray-500 hover:text-red-400 transition ml-2" title="Logout">
                        <LogOut size={20} />
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
