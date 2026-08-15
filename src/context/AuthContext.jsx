import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('currentUser');
        return savedUser ? JSON.parse(savedUser) : null;
    });

    useEffect(() => {
        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
        } else {
            localStorage.removeItem('currentUser');
        }
    }, [user]);

    const login = (userData) => {
        setUser(userData);
    };

    const logout = () => {
        setUser(null);
    };

    const isLoggedIn = () => !!user;
    const isAdmin = () => user && user.role === 'admin';
    const isRegularUser = () => user && user.role === 'user';

    return (
        <AuthContext.Provider value={{
            user,
            login,
            logout,
            isLoggedIn,
            isAdmin,
            isRegularUser
        }}>
            {children}
        </AuthContext.Provider>
    );
};
