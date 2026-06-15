import React, { useState, useCallback, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import { MotionDiv } from '../components/UI/MotionDiv';
import { Button } from '../components/UI/Button';
import { UploadIcon } from '../components/Icons';
import { compressImage } from '../utils/image';
import type { AgencySettings } from '../types';

export default function SettingsPage() {
    const { settings, updateSettings } = useData();
    const { addToast } = useToast();
    const [form, setForm] = useState<AgencySettings>(settings);

    useEffect(() => {
        setForm(settings);
    }, [settings]);

    const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    }, []);

    const handleLogoUpload = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
            const compressed = await compressImage(file, 400, 0.8);
            setForm(prev => ({ ...prev, logo: compressed }));
        } catch {
            addToast('Gagal mengunggah logo.', 'error');
        }
    }, [addToast]);

    const handleSubmit = useCallback((e: React.FormEvent) => {
        e.preventDefault();
        updateSettings(form);
        addToast('Pengaturan berhasil disimpan.', 'success');
    }, [form, updateSettings, addToast]);

    return (
        <div className="page-manager">
            <MotionDiv animation="fadeUp" className="manager-header">
                <div>
                    <h1 className="manager-title">Settings</h1>
                    <p className="manager-subtitle">Konfigurasi informasi agency.</p>
                </div>
            </MotionDiv>

            <MotionDiv animation="fadeUp" delay={0.05}>
                <form className="settings-form" onSubmit={handleSubmit}>
                    <div className="settings-section">
                        <h3 className="settings-section-title">Brand</h3>
                        <div className="form-group">
                            <label className="form-label">Logo</label>
                            <div className="form-upload form-upload-logo" onClick={() => document.getElementById('settings-logo')?.click()}>
                                {form.logo ? (
                                    <img src={form.logo} alt="Logo" className="form-upload-preview form-upload-logo-preview" />
                                ) : (
                                    <div className="form-upload-placeholder">
                                        <UploadIcon size={24} />
                                        <span>Unggah Logo</span>
                                    </div>
                                )}
                                <input id="settings-logo" type="file" accept="image/*" onChange={handleLogoUpload} hidden />
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Nama Agency</label>
                            <input name="agencyName" className="form-input" value={form.agencyName} onChange={handleChange} />
                        </div>
                    </div>

                    <div className="settings-section">
                        <h3 className="settings-section-title">Kontak</h3>
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Email</label>
                                <input name="email" type="email" className="form-input" value={form.email} onChange={handleChange} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">WhatsApp</label>
                                <input name="whatsapp" className="form-input" value={form.whatsapp} onChange={handleChange} />
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Instagram</label>
                                <input name="instagram" className="form-input" value={form.instagram} onChange={handleChange} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">TikTok</label>
                                <input name="tiktok" className="form-input" value={form.tiktok} onChange={handleChange} />
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Alamat</label>
                            <textarea name="address" className="form-input form-textarea" value={form.address} onChange={handleChange} rows={2} />
                        </div>
                    </div>

                    <div className="settings-section">
                        <h3 className="settings-section-title">Invoice</h3>
                        <div className="form-group">
                            <label className="form-label">Nomor Rekening</label>
                            <input name="bankAccount" className="form-input" value={form.bankAccount} onChange={handleChange} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Footer Invoice</label>
                            <textarea name="invoiceFooter" className="form-input form-textarea" value={form.invoiceFooter} onChange={handleChange} rows={2} />
                        </div>
                    </div>

                    <div className="settings-actions">
                        <Button type="submit">Simpan Pengaturan</Button>
                    </div>
                </form>
            </MotionDiv>
        </div>
    );
}