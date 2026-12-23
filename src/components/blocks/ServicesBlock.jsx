import { useState } from 'react';
import ImageUploadOverlay from '../admin/ImageUploadOverlay';
import ScrollReveal from '../ui/ScrollReveal';
import styles from './Blocks.module.css';

const ServicesBlock = ({ data, editMode, onUpdate }) => {
    const [uploadingImageFor, setUploadingImageFor] = useState(null);
    const items = data.items || [];

    const updateItem = (index, field, value) => {
        if (!editMode || !onUpdate) return;
        const updated = [...items];
        updated[index] = { ...updated[index], [field]: value };
        onUpdate({ ...data, items: updated });
    };

    const addItem = () => {
        if (!onUpdate) return;
        onUpdate({
            ...data,
            items: [
                ...items,
                {
                    title: 'New Service',
                    description: 'Description',
                    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800',
                    price: '₹0',
                },
            ],
        });
    };

    const removeItem = (index) => {
        if (!onUpdate) return;
        onUpdate({ ...data, items: items.filter((_, i) => i !== index) });
    };

    const handleImageUpload = (url) => {
        if (uploadingImageFor !== null) {
            updateItem(uploadingImageFor, 'image', url);
            setUploadingImageFor(null);
        }
    };

    return (
        <section className={styles.servicesBlock}>
            <ScrollReveal className={styles.sectionHeader}>
                <span
                    className={styles.categoryLabel}
                    contentEditable={editMode}
                    suppressContentEditableWarning
                    onBlur={(e) => editMode && onUpdate && onUpdate({ ...data, label: e.target.innerText })}
                >
                    {data.label || 'Arogyam'}
                </span>
                <h2
                    className={styles.sectionTitle}
                    contentEditable={editMode}
                    suppressContentEditableWarning
                    onBlur={(e) => editMode && onUpdate && onUpdate({ ...data, title: e.target.innerText })}
                >
                    {data.title || 'Our Healthcare Initiatives'}
                </h2>
                <div className={styles.decorLine} />
            </ScrollReveal>

            <div className={styles.servicesGrid}>
                {items.map((item, i) => (
                    <ScrollReveal
                        key={i}
                        delay={editMode ? 0 : (i % 3) * 90}
                        className={styles.serviceCardReveal}
                    >
                        <div className={styles.serviceCard}>
                            <div className={styles.serviceImgWrap}>
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    loading="lazy"
                                    referrerPolicy="no-referrer"
                                />
                                <div className={styles.serviceScrim} />
                                <span className={styles.serviceIndex}>
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                                {editMode && (
                                    <div className={styles.imageEditOverlay} onClick={() => setUploadingImageFor(i)}>
                                        <span>Change image</span>
                                    </div>
                                )}
                            </div>
                            <div className={styles.serviceContent}>
                                <h4
                                    contentEditable={editMode}
                                    suppressContentEditableWarning
                                    onBlur={(e) => updateItem(i, 'title', e.target.innerText)}
                                >
                                    {item.title}
                                </h4>
                                <p
                                    contentEditable={editMode}
                                    suppressContentEditableWarning
                                    onBlur={(e) => updateItem(i, 'description', e.target.innerText)}
                                >
                                    {item.description}
                                </p>
                                {item.price && <span className={styles.servicePrice}>{item.price}</span>}
                                {editMode && (
                                    <button type="button" className={styles.removeItemBtn} onClick={() => removeItem(i)}>
                                        Remove
                                    </button>
                                )}
                            </div>
                        </div>
                    </ScrollReveal>
                ))}
            </div>

            {editMode && (
                <button type="button" className={styles.addItemBtn} onClick={addItem}>
                    + Add Service
                </button>
            )}

            {uploadingImageFor !== null && (
                <ImageUploadOverlay
                    currentUrl={items[uploadingImageFor].image}
                    onUpload={handleImageUpload}
                    onCancel={() => setUploadingImageFor(null)}
                />
            )}
        </section>
    );
};

export default ServicesBlock;
