import React, { Suspense, lazy, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import './styles/global.css';

const LandingPage = lazy(() => import('./pages/LandingPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const PortfolioManager = lazy(() => import('./pages/PortfolioManager'));
const OrderManager = lazy(() => import('./pages/OrderManager'));
const InvoiceManager = lazy(() => import('./pages/InvoiceManager'));
const SettingsPage = lazy(() => import('./pages/SettingsPage'));
const AdminLayout = lazy(() => import('./components/Layout/AdminLayout'));
const ContactManager = lazy(() => import('./pages/ContactManager'));

function PageLoader() {
    return (
        <div className="page-loader" role="status" aria-label="Memuat halaman">
            <div className="page-loader-spinner" />
            <span className="page-loader-text">Memuat...</span>
        </div>
    );
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { isAuthenticated } = useAuth();
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }
    return <>{children}</>;
}

function ScrollToTop() {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
}

function AppRoutes() {
    return (
        <>
            <ScrollToTop />
            <Suspense fallback={<PageLoader />}>
                <Routes>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <AdminLayout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<DashboardPage />} />
                        <Route path="portfolio" element={<PortfolioManager />} />
                        <Route path="orders" element={<OrderManager />} />
                        <Route path="invoices" element={<InvoiceManager />} />
                        <Route path="settings" element={<SettingsPage />} />
                        <Route path="messages" element={<ContactManager />} />
                    </Route>
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </Suspense>
        </>
    );
}

export default function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <DataProvider>
                    <ToastProvider>
                        <AppRoutes />
                    </ToastProvider>
                </DataProvider>
            </AuthProvider>
        </BrowserRouter>
    );
}

const rootElement = document.getElementById('root');
if (rootElement) {
    const root = ReactDOM.createRoot(rootElement);
    root.render(<App />);
}