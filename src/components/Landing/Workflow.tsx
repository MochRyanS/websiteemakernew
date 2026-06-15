import React, { useMemo } from 'react';
import { MotionDiv } from '../UI/MotionDiv';

const STEPS = [
    { number: '01', title: 'Konsultasi', desc: 'Memahami kebutuhan, tujuan, dan target audiens bisnis Anda secara mendalam.' },
    { number: '02', title: 'Perencanaan', desc: 'Menyusun strategi, sitemap, wireframe, dan timeline project yang jelas.' },
    { number: '03', title: 'Desain', desc: 'Membuat desain visual yang menarik, konsisten, dan sesuai brand identity.' },
    { number: '04', title: 'Pengembangan', desc: 'Mengubah desain menjadi kode yang bersih, responsif, dan performa tinggi.' },
    { number: '05', title: 'Testing', desc: 'Pengujian menyeluruh di berbagai perangkat, browser, dan skenario penggunaan.' },
    { number: '06', title: 'Peluncuran', desc: 'Deploy ke server, konfigurasi domain, dan optimasi final sebelum go live.' },
];

export function Workflow() {
    const stepsList = useMemo(() => STEPS.map((step, i) => (
        <MotionDiv
            key={step.number}
            animation="fadeUp"
            delay={i * 0.1}
            className="workflow-step"
        >
            <div className="workflow-step-number">{step.number}</div>
            <div className="workflow-step-content">
                <h3 className="workflow-step-title">{step.title}</h3>
                <p className="workflow-step-desc">{step.desc}</p>
            </div>
            {i < STEPS.length - 1 && <div className="workflow-connector" aria-hidden="true" />}
        </MotionDiv>
    )), []);

    return (
        <section className="workflow" id="workflow" aria-labelledby="workflow-title">
            <div className="container">
                <MotionDiv animation="fadeUp" className="section-header">
                    <span className="section-label">Proses Kerja</span>
                    <h2 className="section-title" id="workflow-title">
                        Bagaimana Kami Bekerja
                    </h2>
                    <p className="section-subtitle">
                        Proses yang terstruktur dan transparan untuk memastikan setiap project berjalan lancar.
                    </p>
                </MotionDiv>

                <div className="workflow-steps">
                    {stepsList}
                </div>
            </div>
        </section>
    );
}