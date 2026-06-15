import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { Admin, Session } from '../types';
import { storage } from '../utils/storage';
import { sha256 } from '../utils/hash';

interface AuthContextType {
    isAuthenticated: boolean;
    login: (loginId: string, password: string) => Promise<boolean>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth(): AuthContextType {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth harus digunakan di dalam AuthProvider');
    return ctx;
}

const SESSION_DURATION = 12 * 60 * 60 * 1000;
const CORRECT_LOGIN_ID = 'ryanwebsiteemaker';
const CORRECT_PASSWORD = '@Capcop123';

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        sha256(CORRECT_PASSWORD).then(hash => {
            const admin: Admin = { loginId: CORRECT_LOGIN_ID, passwordHash: hash };
            storage.setAdmin(admin);
            setReady(true);
        });
    }, []);

    useEffect(() => {
        if (!ready) return;
        const session = storage.getSession();
        if (session && session.expiresAt > Date.now()) {
            setIsAuthenticated(true);
        } else {
            storage.clearSession();
        }
    }, [ready]);

    const login = useCallback(async (loginId: string, password: string): Promise<boolean> => {
        if (!ready) return false;
        const admin = storage.getAdmin();
        if (!admin) return false;

        const hash = await sha256(password);
        if (admin.loginId === loginId && admin.passwordHash === hash) {
            const session: Session = {
                loginId: admin.loginId,
                expiresAt: Date.now() + SESSION_DURATION,
            };
            storage.setSession(session);
            setIsAuthenticated(true);
            return true;
        }
        return false;
    }, [ready]);

    const logout = useCallback(() => {
        storage.clearSession();
        setIsAuthenticated(false);
    }, []);

    return (
        <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}