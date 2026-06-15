import React, { useState, useCallback, useMemo } from 'react';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import { useDebounce } from '../hooks/useDebounce';
import { MotionDiv } from '../components/UI/MotionDiv';
import { Button } from '../components/UI/Button';
import { PlusIcon, SearchIcon, PencilIcon, TrashIcon, InvoiceIcon } from '../components/Icons';
import { formatCurrency, formatDate } from '../utils/image';
import type { Order, OrderStatus } from '../types';
import { ORDER_STATUSES, WEBSITE_TYPES } from '../types';

interface OrderForm {
    customerName: string;
    company: string;
    email: string;
    whatsapp: string;
    websiteType: string;
    price: number;
    status: OrderStatus;
    date: string;
    notes: string;
}

const EMPTY_ORDER: OrderForm = {
    customerName: '',
    company: '',
    email: '',
    whatsapp: '',
    websiteType: 'Company Profile',
    price: 0,
    status: 'Menunggu',
    date: new Date().toISOString().split('T')[0],
    notes: '',
};

export default function OrderManager() {
    const { orders, addOrder, updateOrder, deleteOrder, addInvoice, generateInvoiceNumber } = useData();
    const { addToast } = useToast();

    const [search, setSearch] = useState('');
    const debouncedSearch = useDebounce(search, 300);
    const [filterStatus, setFilterStatus] = useState<OrderStatus | 'Semua'>('Semua');
    const [sortBy, setSortBy] = useState<'name' | 'date' | 'price'>('date');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [form, setForm] = useState<OrderForm>(EMPTY_ORDER);
    const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

    const filteredOrders = useMemo(() => {
        let items = [...orders];
        if (debouncedSearch) {
            const q = debouncedSearch.toLowerCase();
            items = items.filter(o =>
                o.customerName.toLowerCase().includes(q) ||
                o.company.toLowerCase().includes(q) ||
                o.email.toLowerCase().includes(q)
            );
        }
        if (filterStatus !== 'Semua') {
            items = items.filter(o => o.status === filterStatus);
        }
        items.sort((a, b) => {
            const dir = sortDir === 'asc' ? 1 : -1;
            if (sortBy === 'name') return a.customerName.localeCompare(b.customerName) * dir;
            if (sortBy === 'price') return (a.price - b.price) * dir;
            return a.date.localeCompare(b.date) * dir;
        });
        return items;
    }, [orders, debouncedSearch, filterStatus, sortBy, sortDir]);

    const toggleSort = useCallback(() => setSortDir(p => p === 'asc' ? 'desc' : 'asc'), []);

    const openAddModal = useCallback(() => {
        setEditingId(null);
        setForm({ ...EMPTY_ORDER, date: new Date().toISOString().split('T')[0] });
        setShowModal(true);
    }, []);

    const openEditModal = useCallback((order: Order) => {
        setEditingId(order.id);
        setForm({
            customerName: order.customerName,
            company: order.company,
            email: order.email,
            whatsapp: order.whatsapp,
            websiteType: order.websiteType,
            price: order.price,
            status: order.status,
            date: order.date,
            notes: order.notes,
        });
        setShowModal(true);
    }, []);

    const handleGenerateInvoice = useCallback((order: Order) => {
        const invNumber = generateInvoiceNumber();
        addInvoice({
            orderId: order.id,
            invoiceNumber: invNumber,
            date: new Date().toISOString().split('T')[0],
            customerName: order.customerName,
            company: order.company,
            email: order.email,
            service: order.websiteType,
            price: order.price,
            subtotal: order.price,
            total: order.price,
        });
        addToast(`Invoice ${invNumber} berhasil dibuat.`, 'success');
    }, [addInvoice, generateInvoiceNumber, addToast]);

    const handleSubmit = useCallback((e: React.FormEvent) => {
        e.preventDefault();
        if (!form.customerName || !form.email) {
            addToast('Harap isi nama customer dan email.', 'error');
            return;
        }
        if (editingId) {
            updateOrder(editingId, form);
            addToast('Order berhasil diperbarui.', 'success');
        } else {
            addOrder(form);
            addToast('Order berhasil ditambahkan.', 'success');
        }
        setShowModal(false);
    }, [form, editingId, addOrder, updateOrder, addToast]);

    const handleDelete = useCallback((id: string) => {
        deleteOrder(id);
        setDeleteConfirm(null);
        addToast('Order berhasil dihapus.', 'success');
    }, [deleteOrder, addToast]);

    const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        if (type === 'number') {
            setForm(prev => ({ ...prev, [name]: Number(value) }));
        } else {
            setForm(prev => ({ ...prev, [name]: value }));
        }
    }, []);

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
        <div className="page-manager">
            <MotionDiv animation="fadeUp" className="manager-header">
                <div>
                    <h1 className="manager-title">Orders</h1>
                    <p className="manager-subtitle">Kelola pesanan customer.</p>
                </div>
                <Button onClick={openAddModal}>
                    <PlusIcon size={18} />
                    Tambah Order
                </Button>
            </MotionDiv>

            <MotionDiv animation="fadeUp" delay={0.05} className="manager-toolbar">
                <div className="manager-search">
                    <SearchIcon size={18} />
                    <input
                        type="text"
                        className="manager-search-input"
                        placeholder="Cari order..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        aria-label="Cari order"
                    />
                </div>
                <div className="manager-toolbar-actions">
                    <select
                        className="manager-select"
                        value={filterStatus}
                        onChange={e => setFilterStatus(e.target.value as OrderStatus | 'Semua')}
                        aria-label="Filter status"
                    >
                        <option value="Semua">Semua Status</option>
                        {ORDER_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <select
                        className="manager-select"
                        value={sortBy}
                        onChange={e => setSortBy(e.target.value as 'name' | 'date' | 'price')}
                        aria-label="Urutkan"
                    >
                        <option value="date">Tanggal</option>
                        <option value="name">Nama</option>
                        <option value="price">Harga</option>
                    </select>
                    <button className="manager-sort-btn" onClick={toggleSort} aria-label="Ubah arah urutan">
                        {sortDir === 'asc' ? '↑' : '↓'}
                    </button>
                </div>
            </MotionDiv>

            <MotionDiv animation="fadeUp" delay={0.1} className="manager-table-wrapper">
                <table className="manager-table">
                    <thead>
                        <tr>
                            <th>Customer</th>
                            <th>Perusahaan</th>
                            <th>Jenis</th>
                            <th>Harga</th>
                            <th>Status</th>
                            <th>Tanggal</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredOrders.length === 0 && (
                            <tr><td colSpan={7} className="manager-table-empty">Tidak ada data.</td></tr>
                        )}
                        {filteredOrders.map(order => (
                            <tr key={order.id}>
                                <td>
                                    <div className="manager-customer">
                                        <span className="manager-customer-name">{order.customerName}</span>
                                        <span className="manager-customer-email">{order.email}</span>
                                    </div>
                                </td>
                                <td>{order.company || '-'}</td>
                                <td><span className="manager-badge">{order.websiteType}</span></td>
                                <td className="manager-table-price">{formatCurrency(order.price)}</td>
                                <td><span className={`status-badge ${statusColor(order.status)}`}>{order.status}</span></td>
                                <td className="manager-table-date">{formatDate(order.date)}</td>
                                <td>
                                    <div className="manager-actions">
                                        <button onClick={() => handleGenerateInvoice(order)} title="Generate Invoice" aria-label="Generate Invoice">
                                            <InvoiceIcon size={16} />
                                        </button>
                                        <button onClick={() => openEditModal(order)} title="Edit" aria-label="Edit">
                                            <PencilIcon size={16} />
                                        </button>
                                        {deleteConfirm === order.id ? (
                                            <button className="manager-delete-confirm" onClick={() => handleDelete(order.id)} aria-label="Konfirmasi hapus">Ya</button>
                                        ) : (
                                            <button onClick={() => setDeleteConfirm(order.id)} title="Hapus" aria-label="Hapus" className="manager-action-danger">
                                                <TrashIcon size={16} />
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </MotionDiv>

            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2 className="modal-title">{editingId ? 'Edit Order' : 'Tambah Order'}</h2>
                            <button className="modal-close" onClick={() => setShowModal(false)} aria-label="Tutup modal">&times;</button>
                        </div>
                        <form className="modal-form" onSubmit={handleSubmit}>
                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Nama Customer *</label>
                                    <input name="customerName" className="form-input" value={form.customerName} onChange={handleChange} required />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Perusahaan</label>
                                    <input name="company" className="form-input" value={form.company} onChange={handleChange} />
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Email *</label>
                                    <input name="email" type="email" className="form-input" value={form.email} onChange={handleChange} required />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">WhatsApp</label>
                                    <input name="whatsapp" className="form-input" value={form.whatsapp} onChange={handleChange} />
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Jenis Website</label>
                                    <select name="websiteType" className="form-input" value={form.websiteType} onChange={handleChange}>
                                        {WEBSITE_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Harga (IDR)</label>
                                    <input name="price" type="number" className="form-input" value={form.price || ''} onChange={handleChange} min="0" />
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Status</label>
                                    <select name="status" className="form-input" value={form.status} onChange={handleChange}>
                                        {ORDER_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Tanggal</label>
                                    <input name="date" type="date" className="form-input" value={form.date} onChange={handleChange} />
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Catatan</label>
                                <textarea name="notes" className="form-input form-textarea" value={form.notes} onChange={handleChange} rows={3} />
                            </div>
                            <div className="modal-actions">
                                <Button type="button" variant="ghost" onClick={() => setShowModal(false)}>Batal</Button>
                                <Button type="submit">{editingId ? 'Simpan Perubahan' : 'Tambah Order'}</Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}