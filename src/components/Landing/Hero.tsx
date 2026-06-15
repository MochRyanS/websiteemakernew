import React, { useCallback } from 'react';
import { ArrowRightIcon } from '../Icons';
import { Button } from '../UI/Button';

export function Hero() {
    const scrollToPortfolio = useCallback(() => {
        const el = document.getElementById('portfolio');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, []);

    const scrollToContact = useCallback(() => {
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, []);

    return (
        <section className="hero" id="hero" aria-label="Hero section">
            <div className="hero-bg">
                <div className="hero-gradient" />
                <div className="hero-shape hero-shape-1" />
                <div className="hero-shape hero-shape-2" />
                <div className="hero-shape hero-shape-3" />
                <div className="hero-grid-pattern" />
            </div>

            <div className="container hero-content">
                <div className="hero-text">
                    <div className="hero-badge">
                        <span className="hero-badge-dot" />
                        Digital Agency Terpercaya
                    </div>
                    <h1 className="hero-title">
                        Website Profesional
                        <br />
                        Untuk Bisnis{' '}
                        <span className="hero-title-accent">Modern</span>
                    </h1>
                    <p className="hero-subtitle">
                        Websiteemaker membantu bisnis membangun identitas digital melalui website
                        yang cepat, modern, responsif dan berkualitas tinggi.
                    </p>
                    <div className="hero-actions">
                        <Button variant="primary" size="lg" onClick={scrollToPortfolio}>
                            Lihat Portfolio
                            <ArrowRightIcon size={18} />
                        </Button>
                        <Button variant="outline" size="lg" onClick={scrollToContact}>
                            Hubungi Kami
                        </Button>
                    </div>
                    <div className="hero-stats">
                        <div className="hero-stat">
                            <span className="hero-stat-number">15+</span>
                            <span className="hero-stat-label">Project Selesai</span>
                        </div>
                        <div className="hero-stat-divider" />
                        <div className="hero-stat">
                            <span className="hero-stat-number">15+</span>
                            <span className="hero-stat-label">Klien Puas</span>
                        </div>
                        <div className="hero-stat-divider" />
                        <div className="hero-stat">
                            <span className="hero-stat-number">1+</span>
                            <span className="hero-stat-label">Tahun Pengalaman</span>
                        </div>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="hero-mockup">
                        <div className="hero-mockup-bar">
                            <span className="hero-mockup-dot" />
                            <span className="hero-mockup-dot" />
                            <span className="hero-mockup-dot" />
                        </div>
                        <div className="hero-mockup-content">
                            <div className="hero-mockup-line hero-mockup-line-lg" />
                            <div className="hero-mockup-line" />
                            <div className="hero-mockup-line" />
                            <div className="hero-mockup-grid">
                                <div className="hero-mockup-card" />
                                <div className="hero-mockup-card" />
                                <div className="hero-mockup-card" />
                            </div>
                            <div className="hero-mockup-line" />
                            <div className="hero-mockup-line hero-mockup-line-sm" />
                        </div>
                    </div>
                    <div className="hero-float-card hero-float-card-1">
                        <span className="hero-float-icon">+</span>
                        <span className="hero-float-text">Performance 98</span>
                    </div>
                    <div className="hero-float-card hero-float-card-2">
                        <span className="hero-float-icon">&#9733;</span>
                        <span className="hero-float-text">Mobile Friendly</span>
                    </div>
                </div>
            </div>

            <div className="hero-scroll-hint" aria-hidden="true">
                <div className="hero-scroll-line" />
            </div>
        </section>
    );
}