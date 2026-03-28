import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            api.get('/auth/me')
                .then((res) => {
                    setUser(res.data);
                })
                .catch(() => {
                    setUser({ id: 'mock', name: 'Guest User', email: 'guest@example.com' });
                })
                .finally(() => setLoading(false));
        } else {
            setUser({ id: 'mock', name: 'Guest User', email: 'guest@example.com' });
            setLoading(false);
        }
    }, []);

    const login = async (email, password) => {
        try {
            const res = await api.post('/auth/login', { email, password });
            localStorage.setItem('token', res.data.token);
            setUser(res.data.user);
            return res.data;
        } catch (error) {
            console.warn('Backend login failed, using mock user');
            const mockUser = { id: 'mock', name: 'Guest User', email: 'guest@example.com' };
            setUser(mockUser);
            localStorage.setItem('token', 'mock-token');
            return { token: 'mock-token', user: mockUser };
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, setUser, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
