import React from 'react';
import type { ToastItem } from '../../types';

interface ToastContainerProps {
    toasts: ToastItem[];
}

export function ToastContainer({ toasts }: ToastContainerProps) {
    if (toasts.length === 0) return null;

    return (
        <div className="toast-container" role="status" aria-live="polite">
            {toasts.map(toast => (
                <div key={toast.id} className={`toast toast-${toast.type}`}>
                    <svg className="toast-icon" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                        {toast.type === 'success' && (
                            <path d="M3 9l4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        )}
                        {toast.type === 'error' && (
                            <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        )}
                        {toast.type === 'info' && (
                            <>
                                <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="2" />
                                <path d="M9 5v4M9 11v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            </>
                        )}
                    </svg>
                    <span className="toast-message">{toast.message}</span>
                </div>
            ))}
        </div>
    );
}