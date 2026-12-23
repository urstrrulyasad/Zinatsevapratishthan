import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { db } from '../supabase';

// Static fallback components
import Hero from '../components/Hero';
import Services from '../components/Services';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import Team from '../components/Team';
import Contact from '../components/Contact';
import ImpactStrip from '../components/ui/ImpactStrip';

// Block-based dynamic renderer
import DynamicPage from './DynamicPage';

const Home = () => {
    const [blocks, setBlocks] = useState(null); // null = loading, [] = fallback
    const location = useLocation();

    useEffect(() => {
        let active = true;
        const load = async () => {
            try {
                const { data } = await db.from('pages').select('blocks').eq('id', 'home').single();
                if (!active) return;
                if (data && Array.isArray(data.blocks) && data.blocks.length > 0) {
                    setBlocks(data.blocks);
                } else {
                    setBlocks([]);
                }
            } catch {
                if (active) setBlocks([]);
            }
        };
        load();
        return () => { active = false; };
    }, []);

    useEffect(() => {
        if (blocks === null || !location.hash) return;
        const targetId = location.hash.slice(1);
        const timer = window.setTimeout(() => {
            const el = document.getElementById(targetId);
            if (el) {
                const top = el.getBoundingClientRect().top + window.scrollY - 74;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        }, 60);
        return () => window.clearTimeout(timer);
    }, [blocks, location.hash]);

    // Smooth loading skeleton while Supabase responds
    if (blocks === null) {
        return (
            <div className="page-skeleton" aria-busy="true" aria-label="Loading page">
                <div className="skeleton-hero" />
                <div className="skeleton-band">
                    <div className="skeleton-card" />
                    <div className="skeleton-card" />
                    <div className="skeleton-card" />
                </div>
            </div>
        );
    }

    // Pass loaded blocks directly so DynamicPage doesn't fetch Supabase twice
    if (blocks.length > 0) return <DynamicPage initialBlocks={blocks} />;

    // Fallback static layout
    return (
        <main>
            <Hero />
            <ImpactStrip />
            <Services />
            <Gallery />
            <Testimonials />
            <Team />
            <Contact />
        </main>
    );
};

export default Home;
