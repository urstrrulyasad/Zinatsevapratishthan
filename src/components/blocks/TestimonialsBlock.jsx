import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Image as ImageIcon, Star } from 'lucide-react';
import ImageUploadOverlay from '../admin/ImageUploadOverlay';
import ScrollReveal from '../ui/ScrollReveal';
import styles from './Blocks.module.css';

const TestimonialsBlock = ({ data, editMode, onUpdate }) => {
    const [current, setCurrent] = useState(0);
    const [paused, setPaused] = useState(false);
    const [uploadingImage, setUploadingImage] = useState(false);

    const items = data.items || [];

    useEffect(() => {
        if (editMode || paused || items.length <= 1) return;
        const timer = setInterval(() => {
            setCurrent((c) => (c + 1) % items.length);
        }, 6500);
        return () => clearInterval(timer);
    }, [editMode, paused, items.length]);

    const next = () => setCurrent((c) => (c + 1) % items.length);
    const prev = () => setCurrent((c) => (c - 1 + items.length) % items.length);

    const addItem = () => {
        if (!onUpdate) return;
        const newItem = {
            name: 'Name',
            role: 'Role',
            text: 'Review text...',
            rating: 5,
            image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
        };
        onUpdate({ ...data, items: [...items, newItem] });
        setCurrent(items.length);
    };

    const removeItem = (index) => {
        if (!onUpdate) return;
        const updated = items.filter((_, i) => i !== index);
        onUpdate({ ...data, items: updated });
        if (current >= updated.length) setCurrent(Math.max(0, updated.length - 1));
    };

    const updateItem = (index, field, value) => {
        if (!editMode || !onUpdate) return;
        const updated = [...items];
        updated[index] = { ...updated[index], [field]: value };
        onUpdate({ ...data, items: updated });
    };

    const handleImageUpload = (url) => {
        updateItem(current, 'image', url);
        setUploadingImage(false);
    };

    if (items.length === 0) {
        return (
            <section className={styles.testimonialsBlock}>
                <p style={{ textAlign: 'center', padding: '2rem', color: '#94a3b8' }}>No testimonials yet.</p>
                {editMode && <button type="button" className={styles.addItemBtn} onClick={addItem}>+ Add Testimonial</button>}
            </section>
        );
    }

    const t = items[Math.min(current, items.length - 1)];
    const rating = Math.min(Math.max(Number(t.rating) || 5, 1), 5);

    return (
        <section
            className={styles.testimonialsBlock}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
        >
            <ScrollReveal className={styles.sectionHeader}>
                <span
                    className={styles.categoryLabel}
                    contentEditable={editMode}
                    suppressContentEditableWarning
                    onBlur={(e) => editMode && onUpdate && onUpdate({ ...data, label: e.target.innerText })}
                >
                    {data.label || 'Impact'}
                </span>
                <h2
                    className={styles.sectionTitle}
                    contentEditable={editMode}
                    suppressContentEditableWarning
                    onBlur={(e) => editMode && onUpdate && onUpdate({ ...data, title: e.target.innerText })}
                >
                    {data.title || 'Voices of the Community'}
                </h2>
                <div className={styles.decorLine} />
            </ScrollReveal>

            <ScrollReveal delay={100}>
                <div className={styles.testimonialCard}>
                    <div className={styles.stars} aria-label={`${rating} out of 5 stars`}>
                        {Array.from({ length: 5 }).map((_, idx) => (
                            <Star
                                key={idx}
                                size={16}
                                fill={idx < rating ? 'currentColor' : 'none'}
                                style={{ color: idx < rating ? '#d97706' : '#cbd5e1' }}
                            />
                        ))}
                    </div>

                    <blockquote
                        key={editMode ? `edit-${current}` : current}
                        className={styles.testimonialText}
                        contentEditable={editMode}
                        suppressContentEditableWarning
                        onBlur={(e) => updateItem(current, 'text', e.target.innerText)}
                    >
                        {editMode ? t.text : `“${t.text}”`}
                    </blockquote>

                    <div className={styles.testimonialFooter}>
                        <div className={styles.testimonialProfile}>
                            <div style={{ position: 'relative' }}>
                                <img src={t.image} alt={t.name} referrerPolicy="no-referrer" />
                                {editMode && (
                                    <button
                                        type="button"
                                        onClick={() => setUploadingImage(true)}
                                        style={{
                                            position: 'absolute',
                                            inset: 0,
                                            background: 'rgba(15,23,42,0.55)',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            cursor: 'pointer',
                                        }}
                                        aria-label="Change avatar"
                                    >
                                        <ImageIcon size={16} />
                                    </button>
                                )}
                            </div>
                            <div>
                                <h4
                                    contentEditable={editMode}
                                    suppressContentEditableWarning
                                    onBlur={(e) => updateItem(current, 'name', e.target.innerText)}
                                >
                                    {t.name}
                                </h4>
                                <span
                                    contentEditable={editMode}
                                    suppressContentEditableWarning
                                    onBlur={(e) => updateItem(current, 'role', e.target.innerText)}
                                >
                                    {t.role}
                                </span>
                            </div>
                        </div>

                        {items.length > 1 && (
                            <div className={styles.testimonialControls}>
                                <span className={styles.testimonialCounter}>
                                    {String(current + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                                </span>
                                <button type="button" className={styles.carouselNav} onClick={prev} aria-label="Previous testimonial">
                                    <ChevronLeft size={19} />
                                </button>
                                <button type="button" className={styles.carouselNav} onClick={next} aria-label="Next testimonial">
                                    <ChevronRight size={19} />
                                </button>
                            </div>
                        )}
                    </div>

                    {items.length > 1 && (
                        <div className={styles.progressBars} role="tablist" aria-label="Select testimonial">
                            {items.map((item, idx) => (
                                <button
                                    key={idx}
                                    type="button"
                                    role="tab"
                                    aria-selected={idx === current}
                                    aria-label={`View testimonial from ${item.name}`}
                                    className={`${styles.bar} ${idx === current ? styles.barActive : ''}`}
                                    onClick={() => setCurrent(idx)}
                                />
                            ))}
                        </div>
                    )}

                    {editMode && (
                        <button type="button" className={styles.removeItemBtn} onClick={() => removeItem(current)}>
                            Remove This Testimonial
                        </button>
                    )}
                </div>
            </ScrollReveal>

            {editMode && (
                <button type="button" className={styles.addItemBtn} onClick={addItem}>
                    + Add Testimonial
                </button>
            )}

            {uploadingImage && (
                <ImageUploadOverlay
                    currentUrl={t.image}
                    onUpload={handleImageUpload}
                    onCancel={() => setUploadingImage(false)}
                />
            )}
        </section>
    );
};

export default TestimonialsBlock;
