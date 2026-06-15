import React, { useState, useCallback, useMemo } from 'react';
import { MotionDiv } from '../UI/MotionDiv';
import { ChevronDownIcon } from '../Icons';
import { faqData } from '../../data/defaultData';

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggle = useCallback((index: number) => {
        setOpenIndex(prev => prev === index ? null : index);
    }, []);

    const faqItems = useMemo(() => faqData.map((item, i) => (
        <MotionDiv
            key={i}
            animation="fadeUp"
            delay={i * 0.06}
            className={`faq-item ${openIndex === i ? 'faq-item-open' : ''}`}
        >
            <button
                className="faq-question"
                onClick={() => toggle(i)}
                aria-expanded={openIndex === i}
            >
                <span>{item.question}</span>
                <ChevronDownIcon
                    size={20}
                    className={`faq-chevron ${openIndex === i ? 'faq-chevron-rotated' : ''}`}
                />
            </button>
            <div
                className="faq-answer-wrapper"
                role="region"
                style={{
                    maxHeight: openIndex === i ? '300px' : '0px',
                    opacity: openIndex === i ? 1 : 0,
                }}
            >
                <p className="faq-answer">{item.answer}</p>
            </div>
        </MotionDiv>
    )), [openIndex, toggle]);

    return (
        <section className="faq" id="faq" aria-labelledby="faq-title">
            <div className="container">
                <MotionDiv animation="fadeUp" className="section-header">
                    <span className="section-label">FAQ</span>
                    <h2 className="section-title" id="faq-title">
                        Pertanyaan Umum
                    </h2>
                    <p className="section-subtitle">
                        Jawaban untuk pertanyaan yang sering diajukan tentang layanan kami.
                    </p>
                </MotionDiv>

                <div className="faq-list">
                    {faqItems}
                </div>
            </div>
        </section>
    );
}