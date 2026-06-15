import React, { useCallback, useMemo } from 'react';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import { useDebounce } from '../hooks/useDebounce';
import { MotionDiv } from '../components/UI/MotionDiv';
import { SearchIcon, TrashIcon, WhatsAppIcon, MailIcon, EyeIcon, PhoneIcon } from '../components/Icons';
import { formatDate } from '../utils/image';
import type { ContactSubmission } from '../types';

export default function ContactManager() {
    const { contacts, markContactRead, deleteContact } = useData();
    const { addToast } = useToast();

    const [search, setSearch] = React.useState('');
    const [filterRead, setFilterRead] = React.useState<'all' | 'unread' | 'read'>('all');
    const debouncedSearch = useDebounce(search, 300);

    const filtered = useMemo(() => {
        let items = [...contacts];
        if (debouncedSearch) {
            const q = debouncedSearch.toLowerCase();
            items = items.filter(c =>
                c.name.toLowerCase().includes(q) ||
                c.email.toLowerCase().includes(q) ||
                c.phone.toLowerCase().includes(q) ||
                c.message.toLowerCase().includes(q)
            );
        }
        if (filterRead === 'unread') items = items.filter(c => !c.read);
        if (filterRead === 'read') items = items.filter(c => c.read);
        return items;
    }, [contacts, debouncedSearch, filterRead]);

    const unreadCount = useMemo(() => contacts.filter((c: { read: any; }) => !c.read).length, [contacts]);

    const handleMarkRead = useCallback((id: string) => {
        markContactRead(id);
    }, [markContactRead]);

    const handleDelete = useCallback((id: string) => {
        deleteContact(id);
        addToast('Pesan berhasil dihapus.', 'success');
    }, [deleteContact, addToast]);

    const openWhatsApp = useCallback((phone: string, name: string) => {
        const cleaned = phone.replace(/[^0-9+]/g, '');
        const msg = encodeURIComponent(`Halo ${name}, saya dari Websiteemaker. Saya melihat pesan Anda di website kami tentang kebutuhan website. Bisa kita diskusikan lebih lanjut?`);
        window.open(`https://wa.me/${cleaned.replace('+', '')}?text=${msg}`, '_blank');
    }, []);

    const openEmail = useCallback((email: string, name: string) => {
        const subject = encodeURIComponent(`Tindak Lanjut Pesan dari ${name} - Websiteemaker`);
        const body = encodeURIComponent(`Halo ${name},\n\nTerima kasih telah menghubungi Websiteemaker.\n\nSaya ingin mengikuti pesan Anda yang baru saja dikirim melalui website kami.\n\n`);
        window.open(`mailto:${email}?subject=${subject}&body=${body}`, '_blank');
    }, []);

    return (
        <div className="page-manager">
            <MotionDiv animation="fadeUp" className="manager-header">
                <div>
                    <h1 className="manager-title">
                        Messages
                        {unreadCount > 0 && <span className="manager-unread-badge">{unreadCount}</span>}
                    </h1>
                    <p className="manager-subtitle">Pesan masuk dari form kontak website.</p>
                </div>
            </MotionDiv>

            <MotionDiv animation="fadeUp" delay={0.05} className="manager-toolbar">
                <div className="manager-search">
                    <SearchIcon size={18} />
                    <input
                        type="text"
                        className="manager-search-input"
                        placeholder="Cari nama, email, telepon..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        aria-label="Cari pesan"
                    />
                </div>
                <div className="manager-toolbar-actions">
                    <select
                        className="manager-select"
                        value={filterRead}
                        onChange={e => setFilterRead(e.target.value as 'all' | 'unread' | 'read')}
                        aria-label="Filter status baca"
                    >
                        <option value="all">Semua</option>
                        <option value="unread">Belum Dibaca ({unreadCount})</option>
                        <option value="read">Sudah Dibaca</option>
                    </select>
                </div>
            </MotionDiv>

            {filtered.length === 0 ? (
                <MotionDiv animation="fadeUp" delay={0.1}>
                    <div className="manager-table-wrapper">
                        <div className="contact-empty">
                            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                                <path d="M8 14h32a2 2 0 012 2v16a2 2 0 01-2 2H18l-10 8V16a2 2 0 012-2z" stroke="var(--border)" strokeWidth="2" strokeLinejoin="round" />
                            </svg>
                            <p>Belum ada pesan masuk.</p>
                        </div>
                    </div>
                </MotionDiv>
            ) : (
                <div className="contact-messages-list">
                    {filtered.map(item => (
                        <MotionDiv key={item.id} animation="fadeUp" delay={0.03} className={`contact-message-card ${!item.read ? 'contact-message-unread' : ''}`}>
                            <div className="contact-message-header">
                                <div className="contact-message-sender">
                                    <div className={`contact-message-avatar ${!item.read ? 'contact-avatar-unread' : ''}`}>
                                        {item.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <span className="contact-message-name">
                                            {item.name}
                                            {!item.read && <span className="contact-unread-dot" />}
                                        </span>
                                        <span className="contact-message-date">{formatDate(item.date)}</span>
                                    </div>
                                </div>
                                <div className="contact-message-actions">
                                    {item.phone && (
                                        <button
                                            className="contact-action-btn contact-action-whatsapp"
                                            onClick={() => openWhatsApp(item.phone, item.name)}
                                            title={`WhatsApp ${item.phone}`}
                                            aria-label={`Hubungi ${item.name} via WhatsApp`}
                                        >
                                            <WhatsAppIcon size={16} />
                                            <span>WhatsApp</span>
                                        </button>
                                    )}
                                    <button
                                        className="contact-action-btn contact-action-email"
                                        onClick={() => openEmail(item.email, item.name)}
                                        title={`Email ${item.email}`}
                                        aria-label={`Email ${item.name}`}
                                    >
                                        <MailIcon size={16} />
                                        <span>Email</span>
                                    </button>
                                    {!item.read ? (
                                        <button
                                            className="contact-action-btn"
                                            onClick={() => handleMarkRead(item.id)}
                                            title="Tandai sudah dibaca"
                                            aria-label="Tandai sudah dibaca"
                                        >
                                            <EyeIcon size={16} />
                                            <span>Baca</span>
                                        </button>
                                    ) : (
                                        <button
                                            className="contact-action-btn"
                                            onClick={() => handleMarkRead(item.id)}
                                            title="Tandai belum dibaca"
                                            aria-label="Tandai belum dibaca"
                                            style={{ opacity: 0.5 }}
                                        >
                                            <EyeIcon size={16} />
                                        </button>
                                    )}
                                    <button
                                        className="contact-action-btn contact-action-danger"
                                        onClick={() => handleDelete(item.id)}
                                        title="Hapus pesan"
                                        aria-label="Hapus pesan"
                                    >
                                        <TrashIcon size={16} />
                                    </button>
                                </div>
                            </div>

                            <div className="contact-message-body">
                                <div className="contact-message-info">
                                    {item.email && (
                                        <span className="contact-message-info-item">
                                            <MailIcon size={14} />
                                            {item.email}
                                        </span>
                                    )}
                                    {item.phone && (
                                        <span className="contact-message-info-item">
                                            <PhoneIcon size={14} />
                                            {item.phone}
                                        </span>
                                    )}
                                </div>
                                <p className="contact-message-text">{item.message}</p>
                            </div>
                        </MotionDiv>
                    ))}
                </div>
            )}
        </div>
    );
}