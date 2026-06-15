import React, { useState, useCallback } from 'react';
import { MotionDiv } from '../UI/MotionDiv';
import { Button } from '../UI/Button';
import { MailIcon, PhoneIcon, MapPinIcon } from '../Icons';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';

export function Contact() {
    const { settings, addContact } = useData();
    const { addToast } = useToast();
    const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
    const [sending, setSending] = useState(false);

    const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    }, []);

    const handleSubmit = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.name || !form.email || !form.message) {
            addToast('Harap isi semua field yang wajib.', 'error');
            return;
        }
        setSending(true);
        // Simulasi delay pengiriman
        await new Promise(r => setTimeout(r, 1000));

        // Simpan ke DataContext → LocalStorage
        addContact({
            name: form.name,
            email: form.email,
            phone: form.phone,
            message: form.message,
        });

        addToast('Pesan berhasil dikirim! Kami akan segera menghubungi Anda.', 'success');
        setForm({ name: '', email: '', phone: '', message: '' });
        setSending(false);
    }, [form, addContact, addToast]);

    return (
        <section className="contact" id="contact" aria-labelledby="contact-title">
            <div className="container">
                <div className="contact-grid">
                    <MotionDiv animation="slideLeft" className="contact-info">
                        <span className="section-label">Hubungi Kami</span>
                        <h2 className="section-title" id="contact-title">
                            Mari Wujudkan
                            <br />
                            Ide Anda
                        </h2>
                        <p className="contact-desc">
                            Ceritakan kebutuhan Anda dan kami akan memberikan solusi terbaik.
                            Konsultasi pertama gratis tanpa komitmen.
                        </p>

                        <div className="contact-details">
                            <div className="contact-detail">
                                <div className="contact-detail-icon">
                                    <MailIcon size={22} />
                                </div>
                                <div>
                                    <span className="contact-detail-label">Email</span>
                                    <span className="contact-detail-value">{settings.email}</span>
                                </div>
                            </div>
                            <div className="contact-detail">
                                <div className="contact-detail-icon">
                                    <PhoneIcon size={22} />
                                </div>
                                <div>
                                    <span className="contact-detail-label">WhatsApp</span>
                                    <span className="contact-detail-value">{settings.whatsapp}</span>
                                </div>
                            </div>
                            <div className="contact-detail">
                                <div className="contact-detail-icon">
                                    <MapPinIcon size={22} />
                                </div>
                                <div>
                                    <span className="contact-detail-label">Alamat</span>
                                    <span className="contact-detail-value">{settings.address}</span>
                                </div>
                            </div>
                        </div>
                    </MotionDiv>

                    <MotionDiv animation="slideRight" delay={0.15}>
                        <form className="contact-form" onSubmit={handleSubmit} noValidate>
                            <div className="form-group">
                                <label htmlFor="contact-name" className="form-label">Nama Lengkap *</label>
                                <input
                                    id="contact-name"
                                    name="name"
                                    type="text"
                                    className="form-input"
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder="Masukkan nama lengkap"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="contact-email" className="form-label">Email *</label>
                                <input
                                    id="contact-email"
                                    name="email"
                                    type="email"
                                    className="form-input"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="nama@email.com"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="contact-phone" className="form-label">No. WhatsApp</label>
                                <input
                                    id="contact-phone"
                                    name="phone"
                                    type="tel"
                                    className="form-input"
                                    value={form.phone}
                                    onChange={handleChange}
                                    placeholder="+62 895 3644 87481"
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="contact-message" className="form-label">Pesan *</label>
                                <textarea
                                    id="contact-message"
                                    name="message"
                                    className="form-input form-textarea"
                                    value={form.message}
                                    onChange={handleChange}
                                    placeholder="Ceritakan kebutuhan website Anda..."
                                    rows={5}
                                    required
                                />
                            </div>
                            <Button type="submit" variant="primary" fullWidth disabled={sending}>
                                {sending ? 'Mengirim...' : 'Kirim Pesan'}
                            </Button>
                        </form>
                    </MotionDiv>
                </div>
            </div>
        </section>
    );
}