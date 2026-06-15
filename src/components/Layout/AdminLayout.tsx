import React, { useState, useCallback, useMemo } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import {
    DashboardIcon, PortfolioIcon, OrderIcon, InvoiceIcon,
    SettingsIcon, LogoutIcon, MenuIcon, CloseIcon, UserIcon,
    MessageIcon,   // ← TAMBAHKAN
} from '../Icons';

const SIDEBAR_ITEMS = [
    { path: '/dashboard', icon: DashboardIcon, label: 'Dashboard' },
    { path: '/dashboard/messages', icon: MessageIcon, label: 'Messages' },   // ← TAMBAHKAN
    { path: '/dashboard/portfolio', icon: PortfolioIcon, label: 'Portfolio' },
    { path: '/dashboard/orders', icon: OrderIcon, label: 'Orders' },
    { path: '/dashboard/invoices', icon: InvoiceIcon, label: 'Invoices' },
    { path: '/dashboard/settings', icon: SettingsIcon, label: 'Settings' },
];

export default function AdminLayout() {
    const { logout } = useAuth();
    const { settings } = useData();
    const navigate = useNavigate();
    const location = useLocation();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const handleLogout = useCallback(() => {
        logout();
        navigate('/login');
    }, [logout, navigate]);

    const handleNav = useCallback((path: string) => {
        navigate(path);
        setSidebarOpen(false);
    }, [navigate]);

    const isActive = useCallback((path: string) => {
        if (path === '/dashboard') return location.pathname === '/dashboard';
        return location.pathname.startsWith(path);
    }, [location.pathname]);

    const sidebarContent = useMemo(() => (
        <>
            <div className="sidebar-header">
                {settings.logo ? (
                    <img src={settings.logo} alt={settings.agencyName} className="sidebar-logo-img" />
                ) : (
                    <span className="sidebar-logo-text">{settings.agencyName}</span>
                )}
                <button className="sidebar-close" onClick={() => setSidebarOpen(false)} aria-label="Tutup sidebar">
                    <CloseIcon size={20} />
                </button>
            </div>

            <nav className="sidebar-nav" aria-label="Menu admin">
                {SIDEBAR_ITEMS.map(item => {
                    const Icon = item.icon;
                    return (
                        <button
                            key={item.path}
                            className={`sidebar-item ${isActive(item.path) ? 'sidebar-item-active' : ''}`}
                            onClick={() => handleNav(item.path)}
                            aria-current={isActive(item.path) ? 'page' : undefined}
                        >
                            <Icon size={20} />
                            <span>{item.label}</span>
                        </button>
                    );
                })}
            </nav>

            <div className="sidebar-footer">
                <div className="sidebar-user">
                    <div className="sidebar-user-avatar">
                        <UserIcon size={18} />
                    </div>
                    <span className="sidebar-user-name">Admin</span>
                </div>
                <button className="sidebar-item sidebar-logout" onClick={handleLogout} aria-label="Logout">
                    <LogoutIcon size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </>
    ), [settings, isActive, handleNav, handleLogout]);

    return (
        <div className="admin-layout">
            <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`} role="navigation" aria-label="Sidebar admin">
                {sidebarContent}
            </aside>

            {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

            <div className="admin-main">
                <header className="admin-topbar">
                    <button className="admin-topbar-toggle" onClick={() => setSidebarOpen(true)} aria-label="Buka sidebar">
                        <MenuIcon size={22} />
                    </button>
                    <div className="admin-topbar-title">Admin Panel</div>
                </header>

                <main className="admin-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}