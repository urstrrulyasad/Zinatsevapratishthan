import { useState, useEffect } from 'react';
import { db } from '../supabase';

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
import ImpactStrip from '../components/ui/ImpactStrip';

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

const SECTION_ID_MAP = {
    hero: 'home',
    services: 'services',
    gallery: 'gallery',
    testimonials: 'testimonials',
    team: 'team',
    contact: 'contact',
};

const DynamicPage = ({ initialBlocks = null }) => {
    const [fetchedBlocks, setFetchedBlocks] = useState(null);
    const [loading, setLoading] = useState(initialBlocks === null);

    useEffect(() => {
        if (initialBlocks !== null) return;

        let active = true;
        const loadPage = async () => {
            try {
                const { data } = await db.from('pages').select('blocks').eq('id', 'home').single();
                if (active && data && data.blocks) {
                    setFetchedBlocks(data.blocks);
                }
            } catch (err) {
                console.error('Failed to load dynamic page:', err);
            } finally {
                if (active) setLoading(false);
            }
        };
        loadPage();
        return () => { active = false; };
    }, [initialBlocks]);

    const blocks = initialBlocks !== null ? initialBlocks : fetchedBlocks;

    if ((initialBlocks === null && loading) || !blocks) return null;

    const teamBlock = blocks.find((b) => b.type === 'team');
    const servicesBlock = blocks.find((b) => b.type === 'services');
    const galleryBlock = blocks.find((b) => b.type === 'gallery');
    const contactBlock = blocks.find((b) => b.type === 'contact');

    const founder = teamBlock?.data?.items?.[0] || null;
    const serviceItems = servicesBlock?.data?.items || [];
    const galleryItems = galleryBlock?.data?.images || [];
    const contactInfo = contactBlock?.data || null;

    return (
        <main>
            {blocks.map(block => {
                const Component = BLOCK_COMPONENTS[block.type];
                if (!Component) return null;
                const sectionId = SECTION_ID_MAP[block.type];
                return (
                    <div key={block.id} id={sectionId || undefined}>
                        <Component
                            data={block.data}
                            editMode={false}
                            {...(block.type === 'hero' ? { founder } : {})}
                        />
                        {block.type === 'hero' && (
                            <ImpactStrip
                                serviceItems={serviceItems}
                                galleryItems={galleryItems}
                                contactInfo={contactInfo}
                            />
                        )}
                    </div>
                );
            })}
        </main>
    );
};

export default DynamicPage;
