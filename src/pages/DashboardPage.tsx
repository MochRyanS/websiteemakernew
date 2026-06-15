import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { MotionDiv } from '../components/UI/MotionDiv';
import {
    ClockIcon,
    ArrowRightIcon,
    PortfolioIcon,
    OrderIcon,
    InvoiceIcon,
    MessageIcon,
    WhatsAppIcon,
} from '../components/Icons';
import { formatCurrency, formatDate } from '../utils/image';

export default function DashboardPage() {
    const { portfolio, orders, invoices, contacts } = useData();
    const navigate = useNavigate();

    const recentPortfolio = useMemo(() => portfolio.slice(0, 5), [portfolio]);
    const recentOrders = useMemo(() => orders.slice(0, 5), [orders]);
    const recentInvoices = useMemo(() => invoices.slice(0, 5), [invoices]);
    const recentContacts = useMemo(() => contacts.slice(0, 5), [contacts]);
    const unreadCount = useMemo(() => contacts.filter(c => !c.read).length, [contacts]);

    const goTo = (path: string) => {
        navigate(path);
    };

    const statusColor = (status: string) => {
        switch (status) {
            case 'Menunggu': return 'status-pending';
            case 'Diproses': return 'status-progress';
            case 'Selesai': return 'status-done';
            case 'Dibatalkan': return 'status-cancelled';
            default: return '';
        }
    };

    return (
        <div className="page-dashboard-home">
            <MotionDiv animation="fadeUp" className="dashboard-welcome">
                <div>
                    <h1 className="dashboard-title">Selamat Datang, Admin</h1>
                    <p className="dashboard-subtitle">Berikut ringkasan aktivitas terbaru Anda.</p>
                </div>
                <div className="dashboard-welcome-time">
                    <ClockIcon size={18} />
                    <span>{new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
                </div>
            </MotionDiv>

            <div className="dashboard-sections">

                {/* Pesan Masuk */}
                <MotionDiv animation="fadeUp" delay={0.08} className="dashboard-section">
                    <div className="dashboard-section-header">
                        <h2 className="dashboard-section-title">
                            <MessageIcon size={20} />
                            Pesan Masuk
                            {unreadCount > 0 && <span className="manager-unread-badge-small">{unreadCount}</span>}
                        </h2>
                        <button
                            className="dashboard-section-link"
                            onClick={() => goTo('/dashboard/messages')}
                            type="button"
                        >
                            Lihat Semua <ArrowRightIcon size={14} />
                        </button>
                    </div>
                    <div className="dashboard-list">
                        {recentContacts.length === 0 && <p className="dashboard-empty">Belum ada pesan.</p>}
                        {recentContacts.map(c => (
                            <div key={c.id} className="dashboard-list-item">
                                <div className={`contact-message-avatar dashboard-avatar ${!c.read ? 'contact-avatar-unread' : ''}`}>
                                    {c.name.charAt(0).toUpperCase()}
                                </div>
                                <div className="dashboard-list-info">
                                    <span className="dashboard-list-name">
                                        {c.name}
                                        {!c.read && <span className="contact-unread-dot" />}
                                    </span>
                                    <span className="dashboard-list-meta">{c.phone || c.email}</span>
                                </div>
                                {c.phone ? (
                                    <a
                                        href={`https://wa.me/${c.phone.replace(/[^0-9+]/g, '').replace('+', '')}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="contact-mini-wa"
                                        title={`WhatsApp ${c.phone}`}
                                        aria-label={`Hubungi ${c.name} via WhatsApp`}
                                    >
                                        <WhatsAppIcon size={12} />
                                        WA
                                    </a>
                                ) : (
                                    <span className="dashboard-list-meta">{formatDate(c.date)}</span>
                                )}
                            </div>
                        ))}
                    </div>
                </MotionDiv>

                {/* Portfolio Terbaru */}
                <MotionDiv animation="fadeUp" delay={0.12} className="dashboard-section">
                    <div className="dashboard-section-header">
                        <h2 className="dashboard-section-title">
                            <PortfolioIcon size={20} />
                            Portfolio Terbaru
                        </h2>
                        <button
                            className="dashboard-section-link"
                            onClick={() => goTo('/dashboard/portfolio')}
                            type="button"
                        >
                            Lihat Semua <ArrowRightIcon size={14} />
                        </button>
                    </div>
                    <div className="dashboard-list">
                        {recentPortfolio.length === 0 && <p className="dashboard-empty">Belum ada portfolio.</p>}
                        {recentPortfolio.map(item => (
                            <div key={item.id} className="dashboard-list-item">
                                <img src={item.thumbnail} alt={item.name} className="dashboard-list-thumb" loading="lazy" />
                                <div className="dashboard-list-info">
                                    <span className="dashboard-list-name">{item.name}</span>
                                    <span className="dashboard-list-meta">{item.category}</span>
                                </div>
                                <span className={`dashboard-badge ${item.published ? 'badge-published' : 'badge-draft'}`}>
                                    {item.published ? 'Published' : 'Draft'}
                                </span>
                            </div>
                        ))}
                    </div>
                </MotionDiv>

                {/* Order Terbaru */}
                <MotionDiv animation="fadeUp" delay={0.16} className="dashboard-section">
                    <div className="dashboard-section-header">
                        <h2 className="dashboard-section-title">
                            <OrderIcon size={20} />
                            Order Terbaru
                        </h2>
                        <button
                            className="dashboard-section-link"
                            onClick={() => goTo('/dashboard/orders')}
                            type="button"
                        >
                            Lihat Semua <ArrowRightIcon size={14} />
                        </button>
                    </div>
                    <div className="dashboard-list">
                        {recentOrders.length === 0 && <p className="dashboard-empty">Belum ada order.</p>}
                        {recentOrders.map(order => (
                            <div key={order.id} className="dashboard-list-item">
                                <div className="dashboard-list-info">
                                    <span className="dashboard-list-name">{order.customerName}</span>
                                    <span className="dashboard-list-meta">{order.company} &middot; {formatDate(order.date)}</span>
                                </div>
                                <div className="dashboard-list-right">
                                    <span className="dashboard-list-price">{formatCurrency(order.price)}</span>
                                    <span className={`status-badge ${statusColor(order.status)}`}>{order.status}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </MotionDiv>

                {/* Invoice Terbaru */}
                <MotionDiv animation="fadeUp" delay={0.2} className="dashboard-section">
                    <div className="dashboard-section-header">
                        <h2 className="dashboard-section-title">
                            <InvoiceIcon size={20} />
                            Invoice Terbaru
                        </h2>
                        <button
                            className="dashboard-section-link"
                            onClick={() => goTo('/dashboard/invoices')}
                            type="button"
                        >
                            Lihat Semua <ArrowRightIcon size={14} />
                        </button>
                    </div>
                    <div className="dashboard-list">
                        {recentInvoices.length === 0 && <p className="dashboard-empty">Belum ada invoice.</p>}
                        {recentInvoices.map(inv => (
                            <div key={inv.id} className="dashboard-list-item">
                                <div className="dashboard-list-info">
                                    <span className="dashboard-list-name">{inv.invoiceNumber}</span>
                                    <span className="dashboard-list-meta">{inv.customerName} &middot; {formatDate(inv.date)}</span>
                                </div>
                                <span className="dashboard-list-price">{formatCurrency(inv.total)}</span>
                            </div>
                        ))}
                    </div>
                </MotionDiv>

            </div>
        </div>
    );
}