import React, { useMemo } from 'react';
import { useData } from '../../context/DataContext';
import { MailIcon, PhoneIcon, MapPinIcon, ArrowRightIcon } from '../Icons';

export function Footer() {
    const { settings } = useData();

    const currentYear = useMemo(() => new Date().getFullYear(), []);

    return (
        <footer className="footer" role="contentinfo">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <span className="footer-logo">{settings.agencyName}</span>
                        <p className="footer-desc">
                            Membantu bisnis membangun identitas digital melalui website yang cepat, modern, dan berkualitas tinggi.
                        </p>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-heading">Layanan</h4>
                        <ul className="footer-list">
                            <li><span className="footer-link">Company Profile</span></li>
                            <li><span className="footer-link">Landing Page</span></li>
                            <li><span className="footer-link">E-Commerce</span></li>
                            <li><span className="footer-link">Web Application</span></li>
                            <li><span className="footer-link">UI/UX Design</span></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-heading">Navigasi</h4>
                        <ul className="footer-list">
                            <li><a href="/#about" className="footer-link">About</a></li>
                            <li><a href="/#portfolio" className="footer-link">Portfolio</a></li>
                            <li><a href="/#faq" className="footer-link">FAQ</a></li>
                            <li><a href="/#contact" className="footer-link">Contact</a></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-heading">Kontak</h4>
                        <ul className="footer-contact">
                            <li>
                                <MailIcon size={16} />
                                <span>{settings.email}</span>
                            </li>
                            <li>
                                <PhoneIcon size={16} />
                                <span>{settings.whatsapp}</span>
                            </li>
                            <li>
                                <MapPinIcon size={16} />
                                <span>{settings.address}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {currentYear} {settings.agencyName}. All rights reserved.</p>
                    <button
                        className="footer-top-btn"
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        aria-label="Kembali ke atas"
                    >
                        Kembali ke atas
                        <ArrowRightIcon size={14} />
                    </button>
                </div>
            </div>
        </footer>
    );
}