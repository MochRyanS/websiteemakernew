import React, { useMemo } from 'react';
import { MotionDiv } from '../UI/MotionDiv';
import {
    GlobeIcon, LayersIcon, CodeIcon, ShieldIcon,
    PaletteIcon, WrenchIcon,
} from '../Icons';

const SERVICES = [
    {
        icon: GlobeIcon,
        title: 'Company Profile',
        desc: 'Website perusahaan yang merepresentasikan brand dan nilai bisnis Anda secara profesional.',
    },
    {
        icon: LayersIcon,
        title: 'Landing Page',
        desc: 'Halaman yang dirancang khusus untuk konversi tinggi dengan desain yang memukau.',
    },
    {
        icon: CodeIcon,
        title: 'E-Commerce',
        desc: 'Toko online lengkap dengan sistem pembayaran, manajemen produk, dan tracking order.',
    },
    {
        icon: ShieldIcon,
        title: 'Web Application',
        desc: 'Aplikasi web kustom dengan fitur kompleks, dashboard, dan integrasi sistem.',
    },
    {
        icon: PaletteIcon,
        title: 'UI/UX Design',
        desc: 'Desain antarmuka yang intuitif dan pengalaman pengguna yang menyenangkan.',
    },
    {
        icon: WrenchIcon,
        title: 'Maintenance',
        desc: 'Perawatan rutin, update keamanan, monitoring performa, dan dukungan teknis.',
    },
];

export function Services() {
    const serviceCards = useMemo(() => SERVICES.map((service, i) => {
        const Icon = service.icon;
        return (
            <MotionDiv
                key={service.title}
                animation="fadeUp"
                delay={i * 0.08}
                className="service-card"
            >
                <div className="service-icon-wrapper">
                    <Icon size={28} />
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.desc}</p>
                <div className="service-card-border" />
            </MotionDiv>
        );
    }), []);

    return (
        <section className="services" id="services" aria-labelledby="services-title">
            <div className="container">
                <MotionDiv animation="fadeUp" className="section-header">
                    <span className="section-label">Layanan Kami</span>
                    <h2 className="section-title" id="services-title">
                        Solusi Digital untuk
                        <br />
                        Setiap Kebutuhan
                    </h2>
                    <p className="section-subtitle">
                        Kami menyediakan berbagai layanan pembuatan website yang disesuaikan
                        dengan kebutuhan dan tujuan bisnis Anda.
                    </p>
                </MotionDiv>

                <div className="services-grid">
                    {serviceCards}
                </div>
            </div>
        </section>
    );
}