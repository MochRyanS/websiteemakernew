import React from 'react';
import { MotionDiv } from '../UI/MotionDiv';

export function About() {
    return (
        <section className="about" id="about" aria-labelledby="about-title">
            <div className="container">
                <div className="about-grid">
                    <MotionDiv animation="slideLeft" className="about-visual">
                        <div className="about-image-wrapper">
                            <img
                                src="/Websiteemaker.jpg"
                                alt="Websiteemaker - Digital Agency"
                                className="about-image"
                                loading="lazy"
                            />
                            <div className="about-image-glow" />
                        </div>
                    </MotionDiv>

                    <MotionDiv animation="slideRight" delay={0.15} className="about-content">
                        <span className="section-label">Tentang Kami</span>
                        <h2 className="section-title" id="about-title">
                            Membangun Solusi Digital
                            <br />
                            yang Bermakna
                        </h2>
                        <p className="about-text">
                            Websiteemaker adalah digital agency yang berfokus pada pembuatan website berkualitas tinggi.
                            Kami percaya bahwa setiap bisnis layak memiliki kehadiran digital yang profesional dan efektif.
                        </p>
                        <p className="about-text">
                            Dengan pendekatan yang human-centric, kami tidak hanya membangun website — kami membangun
                            pengalaman yang menghubungkan bisnis Anda dengan audiens yang tepat. Setiap project dikerjakan
                            dengan perhatian mendetail terhadap desain, performa, dan usability.
                        </p>
                        <div className="about-features">
                            <div className="about-feature">
                                <div className="about-feature-icon">
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                                        <path d="M4 10l4 4 8-8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <span>Desain yang Dirancang Khusus</span>
                            </div>
                            <div className="about-feature">
                                <div className="about-feature-icon">
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                                        <path d="M4 10l4 4 8-8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <span>Kode Bersih & Terstruktur</span>
                            </div>
                            <div className="about-feature">
                                <div className="about-feature-icon">
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                                        <path d="M4 10l4 4 8-8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <span>Performa & SEO Optimized</span>
                            </div>
                            <div className="about-feature">
                                <div className="about-feature-icon">
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                                        <path d="M4 10l4 4 8-8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <span>Support & Maintenance</span>
                            </div>
                        </div>
                    </MotionDiv>
                </div>
            </div>
        </section>
    );
}