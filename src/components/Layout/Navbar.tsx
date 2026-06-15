import React, { useState, useCallback, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useScroll } from '../../hooks/useScroll';
import { useData } from '../../context/DataContext';
import { MenuIcon, CloseIcon, ArrowRightIcon } from '../Icons';

const NAV_LINKS = [
    { to: '/', label: 'Home' },
    { to: '/#about', label: 'About' },
    { to: '/#services', label: 'Services' },
    { to: '/#portfolio', label: 'Portfolio' },
    { to: '/#faq', label: 'FAQ' },
    { to: '/#contact', label: 'Contact' },
];

export function Navbar() {
    const { isScrolled } = useScroll();
    const location = useLocation();
    const { settings } = useData();
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleNavClick = useCallback((to: string) => {
        setMobileOpen(false);
        if (to.includes('#')) {
            const id = to.split('#')[1];
            if (location.pathname !== '/') {
                window.location.href = `/#${id}`;
                return;
            }
            const el = document.getElementById(id);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }, [location.pathname]);

    const handleKonsultasi = useCallback(() => {
        setMobileOpen(false);
        if (location.pathname !== '/') {
            window.location.href = '/#contact';
            return;
        }
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, [location.pathname]);

    const navbarClass = useMemo(() => {
        return `navbar ${isScrolled ? 'navbar-solid' : 'navbar-transparent'} ${mobileOpen ? 'navbar-open' : ''}`;
    }, [isScrolled, mobileOpen]);

    return (
        <header className={navbarClass} role="banner">
            <nav className="navbar-inner" aria-label="Navigasi utama">
                <Link to="/" className="navbar-logo" aria-label="Websiteemaker - Beranda">
                    {settings.logo ? (
                        <img src={settings.logo} alt={settings.agencyName} className="navbar-logo-img" />
                    ) : (
                        <span className="navbar-logo-text">{settings.agencyName}</span>
                    )}
                </Link>

                <ul className={`navbar-links ${mobileOpen ? 'navbar-links-open' : ''}`} role="menubar">
                    {NAV_LINKS.map(link => (
                        <li key={link.to} role="none">
                            <button
                                className="navbar-link"
                                role="menuitem"
                                onClick={() => handleNavClick(link.to)}
                            >
                                {link.label}
                            </button>
                        </li>
                    ))}
                </ul>

                <div className="navbar-actions">
                    <button className="btn btn-primary btn-sm navbar-cta" onClick={handleKonsultasi}>
                        Konsultasi
                        <ArrowRightIcon size={16} />
                    </button>
                </div>

                <button
                    className="navbar-toggle"
                    onClick={() => setMobileOpen(prev => !prev)}
                    aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
                    aria-expanded={mobileOpen}
                >
                    {mobileOpen ? <CloseIcon /> : <MenuIcon />}
                </button>
            </nav>
        </header>
    );
}