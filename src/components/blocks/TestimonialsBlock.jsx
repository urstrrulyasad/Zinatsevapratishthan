import { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import ImageUploadOverlay from '../admin/ImageUploadOverlay';
import styles from './Blocks.module.css';

const TestimonialsBlock = ({ data, editMode, onUpdate }) => {
    const [current, setCurrent] = useState(0);
    const [uploadingImage, setUploadingImage] = useState(false);

    const items = data.items || [];

    const next = () => setCurrent(c => (c + 1) % items.length);
    const prev = () => setCurrent(c => (c - 1 + items.length) % items.length);

    const addItem = () => {
        if (!onUpdate) return;
        const newItem = { name: 'Name', role: 'Role', text: 'Review text...', rating: 5, image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400' };
        onUpdate({ ...data, items: [...items, newItem] });
        // Instantly jump to the newly added item at the end of the array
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
                {editMode && <button className={styles.addItemBtn} onClick={addItem}>+ Add Testimonial</button>}
            </section>
        );
    }

    const t = items[current];

    return (
        <section className={styles.testimonialsBlock}>
            <div className={styles.sectionHeader}>
                <span className={styles.categoryLabel}
                    contentEditable={editMode} suppressContentEditableWarning
                    onBlur={(e) => editMode && onUpdate && onUpdate({ ...data, label: e.target.innerText })}
                >{data.label || 'Impact'}</span>
                <h2 className={styles.sectionTitle}
                    contentEditable={editMode} suppressContentEditableWarning
                    onBlur={(e) => editMode && onUpdate && onUpdate({ ...data, title: e.target.innerText })}
                >{data.title || 'Voices of the Community'}</h2>
                <div className={styles.decorLine}></div>
            </div>
            <div className={styles.testimonialSlider}>
                <button className={styles.carouselNav} onClick={prev}><ChevronLeft size={28} /></button>
                <div className={styles.testimonialCard}>
                    <Quote size={32} className={styles.quoteIcon} />
                    <p className={styles.testimonialText}
                        contentEditable={editMode} suppressContentEditableWarning
                        onBlur={(e) => updateItem(current, 'text', e.target.innerText)}
                    >"{t.text}"</p>
                    <div className={styles.testimonialProfile}>
                        <div style={{ position: 'relative' }}>
                            <img src={t.image} alt={t.name} />
                            {editMode && (
                                <button
                                    onClick={() => setUploadingImage(true)}
                                    style={{
                                        position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)',
                                        color: 'white', border: 'none', borderRadius: '50%',
                                        display: 'flex', alignItems: 'center', justify: 'center',
                                        cursor: 'pointer'
                                    }}
                                >
                                    <ImageIcon size={16} style={{ margin: '0 auto' }} />
                                </button>
                            )}
                        </div>
                        <div>
                            <h4 contentEditable={editMode} suppressContentEditableWarning
                                onBlur={(e) => updateItem(current, 'name', e.target.innerText)}
                            >{t.name}</h4>
                            <span contentEditable={editMode} suppressContentEditableWarning
                                onBlur={(e) => updateItem(current, 'role', e.target.innerText)}
                            >{t.role}</span>
                            <div className={styles.stars}>{'★'.repeat(Number(t.rating) || 5)}</div>
                        </div>
                    </div>
                    {editMode && <button className={styles.removeItemBtn} onClick={() => removeItem(current)}>Remove This Testimonial</button>}
                </div>
                <button className={styles.carouselNav} onClick={next}><ChevronRight size={28} /></button>
            </div>
            {editMode && <button className={styles.addItemBtn} onClick={addItem}>+ Add Testimonial</button>}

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
