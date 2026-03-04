import { useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';

import HeroBlock from '../components/blocks/HeroBlock';
import TextBlock from '../components/blocks/TextBlock';
import ImageBlock from '../components/blocks/ImageBlock';
import CarouselBlock from '../components/blocks/CarouselBlock';
import ServicesBlock from '../components/blocks/ServicesBlock';
import GalleryBlock from '../components/blocks/GalleryBlock';
import TestimonialsBlock from '../components/blocks/TestimonialsBlock';
import TeamBlock from '../components/blocks/TeamBlock';
import ContactBlock from '../components/blocks/ContactBlock';
import SpacerBlock from '../components/blocks/SpacerBlock';
import CustomBlock from '../components/blocks/CustomBlock';

const BLOCK_COMPONENTS = {
    hero: HeroBlock,
    text: TextBlock,
    image: ImageBlock,
    imageCarousel: CarouselBlock,
    services: ServicesBlock,
    gallery: GalleryBlock,
    testimonials: TestimonialsBlock,
    team: TeamBlock,
    contact: ContactBlock,
    spacer: SpacerBlock,
    custom: CustomBlock
};

const DynamicPage = () => {
    const [blocks, setBlocks] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPage = async () => {
            try {
                const snap = await getDoc(doc(db, 'pages', 'home'));
                if (snap.exists() && snap.data().blocks) {
                    setBlocks(snap.data().blocks);
                }
            } catch (err) {
                console.error('Failed to load dynamic page:', err);
            } finally {
                setLoading(false);
            }
        };
        loadPage();
    }, []);

    // If no blocks in Firestore, return null so Home.jsx (static fallback) renders
    if (loading) return null;
    if (!blocks) return null;

    // Map block types to section IDs for navbar anchor links
    const SECTION_ID_MAP = {
        hero: 'home',
        services: 'services',
        gallery: 'gallery',
        testimonials: 'testimonials',
        team: 'team',
        contact: 'contact',
    };

    return (
        <div>
            {blocks.map(block => {
                const Component = BLOCK_COMPONENTS[block.type];
                if (!Component) return null;
                const sectionId = SECTION_ID_MAP[block.type];
                return (
                    <div key={block.id} id={sectionId || undefined}>
                        <Component data={block.data} editMode={false} />
                    </div>
                );
            })}
        </div>
    );
};

export default DynamicPage;
