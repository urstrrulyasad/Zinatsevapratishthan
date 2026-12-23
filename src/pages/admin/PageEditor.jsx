import { useState, useEffect, useCallback } from 'react';
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, arrayMove, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { db, storage } from '../../supabase';
import { GripVertical, Trash2, Copy, Save, Eye, Undo2, Plus, Settings } from 'lucide-react';

// Block Components
import HeroBlock from '../../components/blocks/HeroBlock';
import TextBlock from '../../components/blocks/TextBlock';
import ImageBlock from '../../components/blocks/ImageBlock';
import CarouselBlock from '../../components/blocks/CarouselBlock';
import ServicesBlock from '../../components/blocks/ServicesBlock';
import GalleryBlock from '../../components/blocks/GalleryBlock';
import TestimonialsBlock from '../../components/blocks/TestimonialsBlock';
import TeamBlock from '../../components/blocks/TeamBlock';
import ContactBlock from '../../components/blocks/ContactBlock';
import SpacerBlock from '../../components/blocks/SpacerBlock';
import CustomBlock from '../../components/blocks/CustomBlock';

import styles from './PageEditor.module.css';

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

const BLOCK_PALETTE = [
    { type: 'hero', label: 'Hero Banner', icon: '🏔️' },
    { type: 'text', label: 'Text Section', icon: '📝' },
    { type: 'image', label: 'Single Image', icon: '🖼️' },
    { type: 'imageCarousel', label: 'Image Carousel', icon: '🎠' },
    { type: 'services', label: 'Services Grid', icon: '🩺' },
    { type: 'gallery', label: 'Photo Gallery', icon: '📸' },
    { type: 'testimonials', label: 'Testimonials', icon: '💬' },
    { type: 'team', label: 'Team Members', icon: '👥' },
    { type: 'contact', label: 'Contact Section', icon: '📞' },
    { type: 'spacer', label: 'Spacer', icon: '↕️' },
    { type: 'custom', label: '✨ Custom Section', icon: '🧩' }
];

const DEFAULT_BLOCK_DATA = {
    hero: { badge: 'Sewa Hi Dharm Hai', title: 'Empowering Communities, Saving Lives', subtitle: 'Zinat Janseva Pratisthan, Latur. Dedicated to serving the community through healthcare, education, and cultural enrichment.', bgImage: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1600', ctaText: 'Our Services', ctaText2: 'Contact Us', showTaxBadge: true, taxText: 'All donations are eligible for tax exemption under section 80G.' },
    text: { heading: 'Section Title', body: 'Add your content here. Click to start editing this text directly.' },
    image: { url: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800', caption: 'Image caption' },
    imageCarousel: { title: 'Image Gallery', images: [] },
    services: { label: 'Arogyam', title: 'Our Healthcare Initiatives', items: [{ title: 'MRI Services', description: 'State-of-the-art MRI facilities at 30% less cost.', image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800' }] },
    gallery: { label: 'Moments', title: 'GALLERY', images: [{ url: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=800', alt: 'Gallery 1' }] },
    testimonials: { label: 'Impact', title: 'Voices of the Community', items: [{ name: 'Guest', role: 'Community Member', text: 'Amazing organization!', rating: 5, image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400' }] },
    team: { label: 'Leadership', title: 'Meet Our Dedicated Team', items: [] },
    contact: { title: 'CONTACT US', orgName: 'Zinat Janseva Pratisthan', address: 'Latur, MH, India', phone: '+91 9422071680', email: 'zinatjansevapratisthan@gmail.com', hours: '09:00 AM - 09:00 PM' },
    spacer: { height: 60 },
    custom: { title: 'Custom Section', content: 'Add your content here. Choose a layout from the toolbar above.', bgColor: '#ffffff', textColor: '#334155', image: '', layout: 'text-only' }
};

// Sortable Block Wrapper
const SortableBlock = ({ block, onUpdate, onDelete, onDuplicate }) => {
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: block.id });
    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    const Component = BLOCK_COMPONENTS[block.type];
    if (!Component) return null;

    return (
        <div ref={setNodeRef} style={style} className={styles.blockWrapper}>
            <div className={styles.blockToolbar}>
                <button className={styles.dragHandle} {...attributes} {...listeners}>
                    <GripVertical size={18} />
                </button>
                <span className={styles.blockLabel}>{block.type}</span>
                <div className={styles.blockActions}>
                    <button onClick={() => onDuplicate(block)} title="Duplicate"><Copy size={14} /></button>
                    <button onClick={() => onDelete(block.id)} title="Delete" className={styles.deleteAction}><Trash2 size={14} /></button>
                </div>
            </div>
            <Component data={block.data} editMode={true} onUpdate={(newData) => onUpdate(block.id, newData)} />
        </div>
    );
};

// Helper to deeply sanitize data for Firestore (remove undefined)
const sanitizeData = (obj) => {
    if (Array.isArray(obj)) return obj.map(sanitizeData);
    if (obj !== null && typeof obj === 'object') {
        const result = {};
        Object.keys(obj).forEach(key => {
            if (obj[key] !== undefined) {
                result[key] = sanitizeData(obj[key]);
            }
        });
        return result;
    }
    return obj;
};

// Helper to extract all image URLs from blocks
const extractImages = (blocks) => {
    const urls = new Set();
    const safeAdd = (url) => { if (url && typeof url === 'string') urls.add(url); };
    blocks.forEach(block => {
        const d = block.data || {};
        // Hero
        safeAdd(d.bgImage);
        if (d.carouselImages) d.carouselImages.forEach(u => safeAdd(u));
        // Image block
        safeAdd(d.url);
        // Image Carousel block
        if (d.images) d.images.forEach(img => safeAdd(img?.url));
        // Services / Testimonials / Team
        if (d.items) d.items.forEach(it => safeAdd(it?.image));
        // Custom block
        safeAdd(d.image);
    });
    return urls;
};


const PageEditor = () => {
    const [blocks, setBlocks] = useState([]);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [showPreview, setShowPreview] = useState(false);
    const [showSettingsModal, setShowSettingsModal] = useState(false);
    const [globalSettings, setGlobalSettings] = useState({ donate: { text: 'Donate Now', link: '/donate' } });

    const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }));

    // Load page & settings data from Supabase
    useEffect(() => {
        const loadData = async () => {
            try {
                // Load Page Blocks
                const { data: pageData, error: pageError } = await db
                    .from('pages')
                    .select('blocks')
                    .eq('id', 'home')
                    .single();

                if (pageData && pageData.blocks) {
                    setBlocks(pageData.blocks);
                } else {
                    setBlocks(getDefaultBlocks());
                }

                // Load Global Settings
                const { data: settingsData } = await db
                    .from('settings')
                    .select('data')
                    .eq('id', 'global')
                    .single();

                if (settingsData && settingsData.data) {
                    setGlobalSettings(settingsData.data);
                }
            } catch (err) {
                console.error('Failed to load data:', err);
                setBlocks(getDefaultBlocks());
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    const saveGlobalSettings = async (e) => {
        e.preventDefault();
        try {
            const { data: latest } = await db.from('settings').select('data').eq('id', 'global').single();
            const mergedData = { ...(latest?.data || {}), ...globalSettings };
            const { error } = await db.from('settings').upsert({
                id: 'global',
                data: mergedData,
                updated_at: new Date().toISOString()
            });
            if (error) throw error;
            setShowSettingsModal(false);
            alert('Site settings updated! These will appear instantly on the live site Navbar.');
        } catch (error) {
            console.error('Error saving global settings', error);
            alert('Failed to save settings.');
        }
    };

    const getDefaultBlocks = () => [
        { id: 'hero-1', type: 'hero', data: DEFAULT_BLOCK_DATA.hero },
        {
            id: 'services-1', type: 'services', data: {
                ...DEFAULT_BLOCK_DATA.services, items: [
                    { title: 'MRI SERVICES', description: 'State-of-the-art MRI facilities at 30% less cost for underprivileged patients.', image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800' },
                    { title: 'CT SCAN SERVICES', description: 'Advanced CT Scan facilities offered at 30% reduced rates.', image: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&q=80&w=800' },
                    { title: 'HEALTH PROGRAMS', description: 'Regular workshops, medical camps, and health education sessions.', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800' }
                ]
            }
        },
        {
            id: 'gallery-1', type: 'gallery', data: {
                ...DEFAULT_BLOCK_DATA.gallery, images: [
                    { url: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=800', alt: 'Community' },
                    { url: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800', alt: 'Healthcare' },
                    { url: 'https://images.unsplash.com/photo-1538108149393-cebb47ac8021?auto=format&fit=crop&q=80&w=800', alt: 'Education' },
                    { url: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800', alt: 'Hospital' },
                    { url: 'https://images.unsplash.com/photo-1542884748-2b87b00f3652?auto=format&fit=crop&q=80&w=800', alt: 'Camp' },
                    { url: 'https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&q=80&w=800', alt: 'Awareness' }
                ]
            }
        },
        {
            id: 'testimonials-1', type: 'testimonials', data: {
                ...DEFAULT_BLOCK_DATA.testimonials, items: [
                    { name: 'Dr. Nisar Shaikh', role: 'Beneficiary', text: 'Thanks to this organization, I received the health support I needed during challenging times.', rating: 5, image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400' },
                    { name: 'Aisha Patel', role: 'Community Member', text: 'The health awareness programs have been incredibly beneficial for our entire community.', rating: 5, image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400' }
                ]
            }
        },
        {
            id: 'team-1', type: 'team', data: {
                ...DEFAULT_BLOCK_DATA.team, items: [
                    { name: 'Dr. Nisar Shaikh', role: 'President', description: 'Main Founder President and Director', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400' },
                    { name: 'Mrs. Tanveer Shaikh', role: 'C.E.O.', description: 'Project managing and counselling', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400' },
                    { name: 'Mrs. Mumataz Kazi', role: 'General Secretary', description: 'Overall planning and project management', image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=400' },
                    { name: 'Mr. Ravi Kuril', role: 'Treasurer', description: 'Managing budgets and operational resources', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400' }
                ]
            }
        },
        { id: 'contact-1', type: 'contact', data: DEFAULT_BLOCK_DATA.contact }
    ];

    const pushHistory = useCallback(() => {
        setHistory(prev => [...prev.slice(-20), JSON.parse(JSON.stringify(blocks))]);
    }, [blocks]);

    const handleUndo = () => {
        if (history.length === 0) return;
        const previous = history[history.length - 1];
        setHistory(prev => prev.slice(0, -1));
        setBlocks(previous);
    };

    const handleDragEnd = (event) => {
        const { active, over } = event;
        if (!over || active.id === over.id) return;
        pushHistory();
        setBlocks(prev => {
            const oldIdx = prev.findIndex(b => b.id === active.id);
            const newIdx = prev.findIndex(b => b.id === over.id);
            return arrayMove(prev, oldIdx, newIdx);
        });
    };

    const updateBlock = (id, newData) => {
        pushHistory();
        setBlocks(prev => prev.map(b => b.id === id ? { ...b, data: newData } : b));
    };

    const deleteBlock = (id) => {
        if (!window.confirm('Delete this block?')) return;
        pushHistory();
        setBlocks(prev => prev.filter(b => b.id !== id));
    };

    const duplicateBlock = (block) => {
        pushHistory();
        const newBlock = { ...JSON.parse(JSON.stringify(block)), id: `${block.type}-${Date.now()}` };
        setBlocks(prev => {
            const idx = prev.findIndex(b => b.id === block.id);
            const copy = [...prev];
            copy.splice(idx + 1, 0, newBlock);
            return copy;
        });
    };

    // Block types that should only appear once
    const SINGLETON_TYPES = ['hero', 'services', 'gallery', 'testimonials', 'team', 'contact'];

    const addBlock = (type) => {
        // Guard: prevent adding duplicate singleton blocks
        if (SINGLETON_TYPES.includes(type) && blocks.some(b => b.type === type)) {
            alert(`A "${type}" section already exists. You can only have one. Use "✨ Custom Section" to create additional content.`);
            return;
        }
        pushHistory();
        const newBlock = {
            id: `${type}-${Date.now()}`,
            type,
            data: JSON.parse(JSON.stringify(DEFAULT_BLOCK_DATA[type] || {}))
        };
        // Insert at the bottom
        setBlocks(prev => [...prev, newBlock]);

        // Scroll to bottom to ensure they see it after DOM updates
        setTimeout(() => {
            const canvas = document.querySelector(':global(.canvas), [class*="canvas"]');
            if (canvas) {
                canvas.scrollTo({ top: canvas.scrollHeight, behavior: 'smooth' });
            } else {
                window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
            }
        }, 100);
    };

    const handlePublish = async () => {
        setSaving(true);
        try {
            // 1. Fetch current version to compare images for cleanup
            const { data: snap } = await db.from('pages').select('blocks').eq('id', 'home').single();
            if (snap) {
                const oldBlocks = snap.blocks || [];
                const oldUrls = extractImages(oldBlocks);
                const newUrls = extractImages(blocks);

                // Identify orphaned images (in old but not in new)
                const orphans = [...oldUrls].filter(url => !newUrls.has(url) && url.includes('supabase.co'));

                // Delete orphans from Storage
                for (const url of orphans) {
                    try {
                        const filePath = url.split('/images/')[1];
                        if (filePath) {
                            await storage.from('images').remove([filePath]);
                            console.log('Cleanup: Deleted orphaned image', filePath);
                        }
                    } catch (e) {
                        console.warn('Cleanup failed for URL:', url, e);
                    }
                }
            }

            // 2. Sanitize and Save
            const cleanBlocks = sanitizeData(blocks);
            const { error } = await db.from('pages').upsert({
                id: 'home',
                blocks: cleanBlocks,
                updated_at: new Date().toISOString()
            });

            if (error) throw error;

            alert('✅ Published successfully! Your live website has been updated.');
        } catch (err) {
            console.error('Publish error:', err);
            alert('❌ Failed to publish. ' + (err.message || 'Please try again.'));
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className={styles.loadingState}>Loading page editor...</div>;

    return (
        <div className={styles.editorLayout}>
            {/* Left Sidebar - Block Palette */}
            <aside className={styles.palette}>
                <h3 className={styles.paletteTitle}>
                    <Plus size={16} /> Add Blocks
                </h3>
                <div className={styles.paletteList}>
                    {BLOCK_PALETTE.map(item => (
                        <button key={item.type} className={styles.paletteItem} onClick={() => addBlock(item.type)}>
                            <span className={styles.paletteIcon}>{item.icon}</span>
                            <span>{item.label}</span>
                        </button>
                    ))}
                </div>
            </aside>

            {/* Center - Live Editor */}
            <main className={styles.editorMain}>
                <header className={styles.topBar}>
                    <h2>Page Editor — Home</h2>
                    <div className={styles.topBarActions}>
                        <button onClick={() => setShowSettingsModal(true)} className={styles.topBtn}>
                            <Settings size={16} /> Site Settings
                        </button>
                        <button onClick={handleUndo} disabled={history.length === 0} className={styles.topBtn}>
                            <Undo2 size={16} /> Undo
                        </button>
                        <button onClick={() => { if (window.confirm('Delete all current blocks and load the default template?')) { pushHistory(); setBlocks(getDefaultBlocks()); } }} className={styles.topBtn}>
                            <Copy size={16} /> Load Defaults
                        </button>
                        <button onClick={() => setShowPreview(!showPreview)} className={styles.topBtn}>
                            <Eye size={16} /> {showPreview ? 'Edit' : 'Preview'}
                        </button>
                        <button onClick={handlePublish} disabled={saving} className={styles.publishBtn}>
                            <Save size={16} /> {saving ? 'Publishing...' : 'Publish'}
                        </button>
                    </div>
                </header>

                <div className={styles.canvas}>
                    {showPreview ? (
                        // Preview mode - no edit overlays
                        <div className={styles.previewContainer}>
                            {blocks.map(block => {
                                const Component = BLOCK_COMPONENTS[block.type];
                                return Component ? <Component key={block.id} data={block.data} editMode={false} /> : null;
                            })}
                        </div>
                    ) : (
                        // Edit mode with drag and drop
                        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                            <SortableContext items={blocks.map(b => b.id)} strategy={verticalListSortingStrategy}>
                                {blocks.map(block => (
                                    <SortableBlock
                                        key={block.id}
                                        block={block}
                                        onUpdate={updateBlock}
                                        onDelete={deleteBlock}
                                        onDuplicate={duplicateBlock}
                                    />
                                ))}
                            </SortableContext>
                        </DndContext>
                    )}

                    {blocks.length === 0 && (
                        <div className={styles.emptyCanvas}>
                            <p>Your page is empty. Click a block from the left palette to start building!</p>
                        </div>
                    )}
                </div>

                {showSettingsModal && (
                    <div className={styles.modalOverlay}>
                        <div className={styles.modalContent} style={{ maxHeight: '85vh', overflowY: 'auto' }}>
                            <h3>Global Site Settings</h3>
                            <form onSubmit={saveGlobalSettings}>
                                {/* --- Navbar Donate Button --- */}
                                <h4 style={{ margin: '1rem 0 0.75rem', color: 'var(--color-primary)', fontSize: '0.95rem' }}>🔗 Navbar Donate Button</h4>
                                <div className={styles.formGroup}>
                                    <label>Button Text</label>
                                    <input type="text" value={globalSettings.donate?.text || ''} onChange={e => setGlobalSettings(prev => ({ ...prev, donate: { ...prev.donate, text: e.target.value } }))} />
                                </div>
                                <div className={styles.formGroup}>
                                    <label>Button Link</label>
                                    <input type="text" value={globalSettings.donate?.link || ''} onChange={e => setGlobalSettings(prev => ({ ...prev, donate: { ...prev.donate, link: e.target.value } }))} placeholder="/donate or https://..." />
                                </div>

                                {/* --- Navbar Labels --- */}
                                <h4 style={{ margin: '1.5rem 0 0.75rem', color: 'var(--color-primary)', fontSize: '0.95rem', borderTop: '1px solid var(--color-border)', paddingTop: '1rem' }}>🧭 Navbar Link Labels</h4>
                                {['home', 'services', 'gallery', 'testimonials', 'team', 'contact'].map(key => (
                                    <div className={styles.formGroup} key={key} style={{ marginBottom: '0.75rem' }}>
                                        <label style={{ textTransform: 'capitalize' }}>{key}</label>
                                        <input type="text" value={globalSettings.navLabels?.[key] || ''} onChange={e => setGlobalSettings(prev => ({ ...prev, navLabels: { ...prev.navLabels, [key]: e.target.value } }))} placeholder={key.charAt(0).toUpperCase() + key.slice(1)} />
                                    </div>
                                ))}

                                {/* --- Footer Content --- */}
                                <h4 style={{ margin: '1.5rem 0 0.75rem', color: 'var(--color-primary)', fontSize: '0.95rem', borderTop: '1px solid var(--color-border)', paddingTop: '1rem' }}>📝 Footer Content</h4>
                                <div className={styles.formGroup}>
                                    <label>Organization Name</label>
                                    <input type="text" value={globalSettings.footer?.orgName || ''} onChange={e => setGlobalSettings(prev => ({ ...prev, footer: { ...prev.footer, orgName: e.target.value } }))} placeholder="Zinat Pratisthan" />
                                </div>
                                <div className={styles.formGroup}>
                                    <label>Mission Tagline</label>
                                    <textarea rows="2" style={{ width: '100%', padding: '0.75rem', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '0.9rem', resize: 'vertical' }} value={globalSettings.footer?.tagline || ''} onChange={e => setGlobalSettings(prev => ({ ...prev, footer: { ...prev.footer, tagline: e.target.value } }))} placeholder="Empowering rural communities..." />
                                </div>
                                <div className={styles.formGroup}>
                                    <label>Copyright Text</label>
                                    <input type="text" value={globalSettings.footer?.copyright || ''} onChange={e => setGlobalSettings(prev => ({ ...prev, footer: { ...prev.footer, copyright: e.target.value } }))} placeholder="© 2025 Zinat Janseva Pratisthan..." />
                                </div>

                                <div className={styles.modalActions}>
                                    <button type="button" onClick={() => setShowSettingsModal(false)} className={styles.cancelBtn}>Cancel</button>
                                    <button type="submit" className={styles.saveBtn}>Save All Settings</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default PageEditor;
