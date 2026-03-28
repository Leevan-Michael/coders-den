import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// Pages & Components
import Solve from './pages/Solve';
import Profile from './pages/Profile';
import Navbar from './components/layout/Navbar';

// Simple PrivateRoute wrapper
const PrivateRoute = ({ children }) => {
    const { user, loading } = useAuth();

    if (loading) return <div className="p-8 text-white min-h-screen bg-background flex justify-center items-center font-bold text-2xl">Loading...</div>;
    if (!user) return <Navigate to="/" />;

    return children;
};

// Layout wrapper for routes that need navbar
const AppLayout = ({ children }) => (
    <div className="flex flex-col h-screen overflow-hidden">
        <Navbar />
        <main className="flex-1 relative overflow-auto">
            {children}
        </main>
    </div>
);

import Landing from './pages/Landing';
import Topics from './pages/Topics';
import TopicLevels from './pages/TopicLevels';
import TopicProblems from './pages/TopicProblems';

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Landing />} />

            <Route path="/topics" element={
                <PrivateRoute>
                    <AppLayout><Topics /></AppLayout>
                </PrivateRoute>
            } />

            <Route path="/topics/:topicId" element={
                <PrivateRoute>
                    <AppLayout><TopicLevels /></AppLayout>
                </PrivateRoute>
            } />

            <Route path="/topics/:topicId/:levelId" element={
                <PrivateRoute>
                    <AppLayout><TopicProblems /></AppLayout>
                </PrivateRoute>
            } />

            <Route path="/solve/:id" element={
                <PrivateRoute>
                    <AppLayout><Solve /></AppLayout>
                </PrivateRoute>
            } />

            <Route path="/profile" element={
                <PrivateRoute>
                    <AppLayout><Profile /></AppLayout>
                </PrivateRoute>
            } />

            {/* Fallback to landing instead of solve */}
            <Route path="*" element={<Navigate to="/" />} />
        </Routes>
    );
}

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <AppRoutes />
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
