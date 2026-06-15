import React, { useState, useCallback, useMemo } from 'react';
import { MotionDiv } from '../UI/MotionDiv';
import { ExternalLinkIcon } from '../Icons';
import { useData } from '../../context/DataContext';
import type { PortfolioCategory } from '../../types';
import { PORTFOLIO_CATEGORIES } from '../../types';

const ALL_CATEGORIES: (PortfolioCategory | 'Semua')[] = ['Semua', ...PORTFOLIO_CATEGORIES];

export function Portfolio() {
    const { portfolio } = useData();
    const [activeCategory, setActiveCategory] = useState<PortfolioCategory | 'Semua'>('Semua');

    const filteredPortfolio = useMemo(() => {
        const published = portfolio.filter(p => p.published);
        if (activeCategory === 'Semua') return published;
        return published.filter(p => p.category === activeCategory);
    }, [portfolio, activeCategory]);

    const handlePreview = useCallback((url: string) => {
        window.open(url, '_blank', 'noopener,noreferrer');
    }, []);

    return (
        <section className="portfolio-section" id="portfolio" aria-labelledby="portfolio-title">
            <div className="container">
                <MotionDiv animation="fadeUp" className="section-header">
                    <span className="section-label">Portfolio</span>
                    <h2 className="section-title" id="portfolio-title">
                        Karya Terbaik Kami
                    </h2>
                    <p className="section-subtitle">
                        Beberapa project yang telah kami kerjakan dengan penuh dedikasi dan perhatian terhadap detail.
                    </p>
                </MotionDiv>

                <MotionDiv animation="fadeUp" delay={0.1} className="portfolio-filters">
                    {ALL_CATEGORIES.map(cat => (
                        <button
                            key={cat}
                            className={`portfolio-filter-btn ${activeCategory === cat ? 'portfolio-filter-active' : ''}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </MotionDiv>

                <div className="portfolio-grid">
                    {filteredPortfolio.map((item, i) => (
                        <MotionDiv
                            key={item.id}
                            animation="scaleIn"
                            delay={i * 0.05}
                            className="portfolio-card"
                        >
                            <div className="portfolio-card-img-wrapper">
                                <img
                                    src={item.thumbnail}
                                    alt={item.name}
                                    className="portfolio-card-img"
                                    loading="lazy"
                                />
                                <div className="portfolio-card-overlay">
                                    <button
                                        className="portfolio-card-btn"
                                        onClick={() => handlePreview(item.websiteUrl)}
                                        aria-label={`Lihat ${item.name}`}
                                    >
                                        <ExternalLinkIcon size={18} />
                                        <span>Preview</span>
                                    </button>
                                </div>
                                {item.featured && <span className="portfolio-badge">Featured</span>}
                            </div>
                            <div className="portfolio-card-body">
                                <h3 className="portfolio-card-title">{item.name}</h3>
                                <span className="portfolio-card-category">{item.category}</span>
                                <div className="portfolio-card-tech">
                                    {item.technology.map(t => (
                                        <span key={t} className="portfolio-tech-tag">{t}</span>
                                    ))}
                                </div>
                            </div>
                        </MotionDiv>
                    ))}
                </div>

                {filteredPortfolio.length === 0 && (
                    <div className="portfolio-empty">
                        <p>Belum ada portfolio untuk kategori ini.</p>
                    </div>
                )}
            </div>
        </section>
    );
}