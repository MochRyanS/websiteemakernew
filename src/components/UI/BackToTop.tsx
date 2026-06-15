import React, { useEffect, useState } from 'react';
import { useScroll } from '../../hooks/useScroll';

export function BackToTop() {
    const { isScrolled } = useScroll();
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        setVisible(isScrolled);
    }, [isScrolled]);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (!visible) return null;

    return (
        <button
            className="back-to-top"
            onClick={scrollToTop}
            aria-label="Kembali ke atas"
        >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M10 16V4M4 10l6-6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </button>
    );
}