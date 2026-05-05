import { useState, useEffect } from 'react';
import { db } from '../supabase';

// Static fallback components
import Hero from '../components/Hero';
import Services from '../components/Services';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import Team from '../components/Team';
import Contact from '../components/Contact';

// Block-based dynamic renderer
import DynamicPage from './DynamicPage';

const Home = () => {
    const [hasBlocks, setHasBlocks] = useState(null); // null = loading

    useEffect(() => {
        const check = async () => {
            try {
                const { data } = await db.from('pages').select('blocks').eq('id', 'home').single();
                setHasBlocks(data && data.blocks && data.blocks.length > 0);
            } catch {
                setHasBlocks(false);
            }
        };
        check();
    }, []);

    // Still loading — show nothing briefly
    if (hasBlocks === null) return null;

    // If blocks exist in Firestore, render the dynamic page
    if (hasBlocks) return <DynamicPage />;

    // Otherwise, fall back to the static layout
    return (
        <main>
            <Hero />
            <Services />
            <Gallery />
            <Testimonials />
            <Team />
            <Contact />
        </main>
    );
};

export default Home;

