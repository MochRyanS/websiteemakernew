import React, { createContext, useContext, useState, useCallback } from 'react';
import type { ToastItem } from '../types';
import { ToastContainer } from '../components/UI/Toast';

interface ToastContextType {
    addToast: (message: string, type?: ToastItem['type']) => void;
}

const ToastContext = createContext<ToastContextType | null>(null);

export function useToast(): ToastContextType {
    const ctx = useContext(ToastContext);
    if (!ctx) throw new Error('useToast harus digunakan di dalam ToastProvider');
    return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
    const [toasts, setToasts] = useState<ToastItem[]>([]);

    const addToast = useCallback((message: string, type: ToastItem['type'] = 'success') => {
        const id = Date.now().toString(36) + Math.random().toString(36).substring(2);
        setToasts(prev => [...prev, { id, message, type }]);
        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id));
        }, 3500);
    }, []);

    return (
        <ToastContext.Provider value={{ addToast }}>
            {children}
            <ToastContainer toasts={toasts} />
        </ToastContext.Provider>
    );
}