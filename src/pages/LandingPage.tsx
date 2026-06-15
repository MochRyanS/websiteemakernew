import React from 'react';
import { Navbar } from '../components/Layout/Navbar';
import { Footer } from '../components/Layout/Footer';
import { Hero } from '../components/Landing/Hero';
import { About } from '../components/Landing/About';
import { Services } from '../components/Landing/Services';
import { Portfolio } from '../components/Landing/Portfolio';
import { Workflow } from '../components/Landing/Workflow';
import { FAQ } from '../components/Landing/FAQ';
import { Contact } from '../components/Landing/Contact';
import { BackToTop } from '../components/UI/BackToTop';

export default function LandingPage() {
    return (
        <div className="page-landing">
            <Navbar />
            <main>
                <Hero />
                <About />
                <Services />
                <Portfolio />
                <Workflow />
                <FAQ />
                <Contact />
            </main>
            <Footer />
            <BackToTop />
        </div>
    );
}