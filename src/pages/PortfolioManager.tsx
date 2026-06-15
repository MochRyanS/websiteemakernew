import React, { useState, useCallback, useMemo } from 'react';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import { useDebounce } from '../hooks/useDebounce';
import { MotionDiv } from '../components/UI/MotionDiv';
import { Button } from '../components/UI/Button';
import {
    PlusIcon, SearchIcon, PencilIcon, TrashIcon, EyeIcon,
    UploadIcon,
} from '../components/Icons';
import { compressImage } from '../utils/image';
import type { Portfolio, PortfolioCategory } from '../types';
import { PORTFOLIO_CATEGORIES } from '../types';

interface PortfolioForm {
    name: string;
    category: PortfolioCategory;
    technology: string[];
    thumbnail: string;
    description: string;
    websiteUrl: string;
    featured: boolean;
    published: boolean;
}

const EMPTY_FORM: PortfolioForm = {
    name: '',
    category: 'Company Profile',
    technology: [],
    thumbnail: '',
    description: '',
    websiteUrl: '',
    featured: false,
    published: true,
};

export default function PortfolioManager() {
    const { portfolio, addPortfolio, updatePortfolio, deletePortfolio } = useData();
    const { addToast } = useToast();

    const [search, setSearch] = useState('');
    const debouncedSearch = useDebounce(search, 300);
    const [sortBy, setSortBy] = useState<'name' | 'date'>('date');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [form, setForm] = useState<PortfolioForm>(EMPTY_FORM);
    const [techInput, setTechInput] = useState('');
    const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

    const filteredPortfolio = useMemo(() => {
        let items = [...portfolio];
        if (debouncedSearch) {
            const q = debouncedSearch.toLowerCase();
            items = items.filter(p =>
                p.name.toLowerCase().includes(q) ||
                p.category.toLowerCase().includes(q) ||
                p.technology.some(t => t.toLowerCase().includes(q))
            );
        }
        items.sort((a, b) => {
            const dir = sortDir === 'asc' ? 1 : -1;
            if (sortBy === 'name') return a.name.localeCompare(b.name) * dir;
            return a.createdAt.localeCompare(b.createdAt) * dir;
        });
        return items;
    }, [portfolio, debouncedSearch, sortBy, sortDir]);

    const toggleSort = useCallback(() => {
        setSortDir(prev => prev === 'asc' ? 'desc' : 'asc');
    }, []);

    const openAddModal = useCallback(() => {
        setEditingId(null);
        setForm(EMPTY_FORM);
        setTechInput('');
        setShowModal(true);
    }, []);

    const openEditModal = useCallback((item: Portfolio) => {
        setEditingId(item.id);
        setForm({
            name: item.name,
            category: item.category,
            technology: [...item.technology],
            thumbnail: item.thumbnail,
            description: item.description,
            websiteUrl: item.websiteUrl,
            featured: item.featured,
            published: item.published,
        });
        setTechInput('');
        setShowModal(true);
    }, []);

    const handleImageUpload = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
            const compressed = await compressImage(file);
            setForm(prev => ({ ...prev, thumbnail: compressed }));
        } catch {
            addToast('Gagal mengunggah gambar.', 'error');
        }
    }, [addToast]);

    const addTech = useCallback(() => {
        const t = techInput.trim();
        if (t && !form.technology.includes(t)) {
            setForm(prev => ({ ...prev, technology: [...prev.technology, t] }));
        }
        setTechInput('');
    }, [techInput, form.technology]);

    const removeTech = useCallback((tech: string) => {
        setForm(prev => ({ ...prev, technology: prev.technology.filter(t => t !== tech) }));
    }, []);

    const handleSubmit = useCallback((e: React.FormEvent) => {
        e.preventDefault();
        if (!form.name || !form.thumbnail || !form.websiteUrl) {
            addToast('Harap isi nama, thumbnail, dan website URL.', 'error');
            return;
        }
        if (editingId) {
            updatePortfolio(editingId, form);
            addToast('Portfolio berhasil diperbarui.', 'success');
        } else {
            addPortfolio(form);
            addToast('Portfolio berhasil ditambahkan.', 'success');
        }
        setShowModal(false);
    }, [form, editingId, addPortfolio, updatePortfolio, addToast]);

    const handleDelete = useCallback((id: string) => {
        deletePortfolio(id);
        setDeleteConfirm(null);
        addToast('Portfolio berhasil dihapus.', 'success');
    }, [deletePortfolio, addToast]);

    const handleFormChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        if (type === 'checkbox') {
            setForm(prev => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }));
        } else {
            setForm(prev => ({ ...prev, [name]: value }));
        }
    }, []);

    return (
        <div className="page-manager">
            <MotionDiv animation="fadeUp" className="manager-header">
                <div>
                    <h1 className="manager-title">Portfolio</h1>
                    <p className="manager-subtitle">Kelola project portfolio Anda.</p>
                </div>
                <Button onClick={openAddModal}>
                    <PlusIcon size={18} />
                    Tambah Portfolio
                </Button>
            </MotionDiv>

            <MotionDiv animation="fadeUp" delay={0.05} className="manager-toolbar">
                <div className="manager-search">
                    <SearchIcon size={18} />
                    <input
                        type="text"
                        className="manager-search-input"
                        placeholder="Cari portfolio..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        aria-label="Cari portfolio"
                    />
                </div>
                <div className="manager-toolbar-actions">
                    <select
                        className="manager-select"
                        value={sortBy}
                        onChange={e => setSortBy(e.target.value as 'name' | 'date')}
                        aria-label="Urutkan berdasarkan"
                    >
                        <option value="date">Tanggal</option>
                        <option value="name">Nama</option>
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
                            <th>Thumbnail</th>
                            <th>Nama</th>
                            <th>Kategori</th>
                            <th>Teknologi</th>
                            <th>Status</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredPortfolio.length === 0 && (
                            <tr><td colSpan={6} className="manager-table-empty">Tidak ada data.</td></tr>
                        )}
                        {filteredPortfolio.map(item => (
                            <tr key={item.id}>
                                <td>
                                    <img src={item.thumbnail} alt={item.name} className="manager-thumb" loading="lazy" />
                                </td>
                                <td className="manager-table-name">{item.name}</td>
                                <td><span className="manager-badge">{item.category}</span></td>
                                <td>
                                    <div className="manager-tech-list">
                                        {item.technology.slice(0, 2).map(t => (
                                            <span key={t} className="manager-tech-tag">{t}</span>
                                        ))}
                                        {item.technology.length > 2 && (
                                            <span className="manager-tech-more">+{item.technology.length - 2}</span>
                                        )}
                                    </div>
                                </td>
                                <td>
                                    <span className={`dashboard-badge ${item.published ? 'badge-published' : 'badge-draft'}`}>
                                        {item.published ? 'Published' : 'Draft'}
                                    </span>
                                </td>
                                <td>
                                    <div className="manager-actions">
                                        <button onClick={() => window.open(item.websiteUrl, '_blank')} title="Preview" aria-label="Preview">
                                            <EyeIcon size={16} />
                                        </button>
                                        <button onClick={() => openEditModal(item)} title="Edit" aria-label="Edit">
                                            <PencilIcon size={16} />
                                        </button>
                                        {deleteConfirm === item.id ? (
                                            <button className="manager-delete-confirm" onClick={() => handleDelete(item.id)} aria-label="Konfirmasi hapus">
                                                Ya
                                            </button>
                                        ) : (
                                            <button onClick={() => setDeleteConfirm(item.id)} title="Hapus" aria-label="Hapus" className="manager-action-danger">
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
                            <h2 className="modal-title">{editingId ? 'Edit Portfolio' : 'Tambah Portfolio'}</h2>
                            <button className="modal-close" onClick={() => setShowModal(false)} aria-label="Tutup modal">&times;</button>
                        </div>
                        <form className="modal-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label className="form-label">Nama Project *</label>
                                <input name="name" className="form-input" value={form.name} onChange={handleFormChange} placeholder="Nama project" required />
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Kategori</label>
                                    <select name="category" className="form-input" value={form.category} onChange={handleFormChange}>
                                        {PORTFOLIO_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Website URL *</label>
                                    <input name="websiteUrl" className="form-input" value={form.websiteUrl} onChange={handleFormChange} placeholder="https://..." required />
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Teknologi</label>
                                <div className="form-tag-input">
                                    {form.technology.map(t => (
                                        <span key={t} className="form-tag">
                                            {t}
                                            <button type="button" onClick={() => removeTech(t)} aria-label={`Hapus ${t}`}>&times;</button>
                                        </span>
                                    ))}
                                    <input
                                        type="text"
                                        className="form-tag-field"
                                        value={techInput}
                                        onChange={e => setTechInput(e.target.value)}
                                        onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addTech(); } }}
                                        placeholder="Ketik lalu Enter..."
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Thumbnail *</label>
                                <div className="form-upload" onClick={() => document.getElementById('portfolio-thumb')?.click()}>
                                    {form.thumbnail ? (
                                        <img src={form.thumbnail} alt="Thumbnail" className="form-upload-preview" />
                                    ) : (
                                        <div className="form-upload-placeholder">
                                            <UploadIcon size={24} />
                                            <span>Klik untuk unggah gambar</span>
                                        </div>
                                    )}
                                    <input id="portfolio-thumb" type="file" accept="image/*" onChange={handleImageUpload} hidden />
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Deskripsi</label>
                                <textarea name="description" className="form-input form-textarea" value={form.description} onChange={handleFormChange} rows={3} placeholder="Deskripsi project..." />
                            </div>
                            <div className="form-row form-row-toggles">
                                <label className="form-checkbox">
                                    <input type="checkbox" name="featured" checked={form.featured} onChange={handleFormChange} />
                                    <span>Featured</span>
                                </label>
                                <label className="form-checkbox">
                                    <input type="checkbox" name="published" checked={form.published} onChange={handleFormChange} />
                                    <span>Published</span>
                                </label>
                            </div>
                            <div className="modal-actions">
                                <Button type="button" variant="ghost" onClick={() => setShowModal(false)}>Batal</Button>
                                <Button type="submit">{editingId ? 'Simpan Perubahan' : 'Tambah Portfolio'}</Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}