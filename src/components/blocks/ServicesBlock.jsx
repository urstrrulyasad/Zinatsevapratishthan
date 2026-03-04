import { useState } from 'react';
import ImageUploadOverlay from '../admin/ImageUploadOverlay';
import styles from './Blocks.module.css';

const ServicesBlock = ({ data, editMode, onUpdate }) => {
    const [uploadingImageFor, setUploadingImageFor] = useState(null); // stores the index of the item being edited

    const items = data.items || [];

    const updateItem = (index, field, value) => {
        if (!editMode || !onUpdate) return;
        const updated = [...items];
        updated[index] = { ...updated[index], [field]: value };
        onUpdate({ ...data, items: updated });
    };

    const addItem = () => {
        if (!onUpdate) return;
        onUpdate({ ...data, items: [...items, { title: 'New Service', description: 'Description', image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800', price: '₹0' }] });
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
            <div className={styles.sectionHeader}>
                <span className={styles.categoryLabel}
                    contentEditable={editMode} suppressContentEditableWarning
                    onBlur={(e) => editMode && onUpdate && onUpdate({ ...data, label: e.target.innerText })}
                >{data.label || 'Arogyam'}</span>
                <h2 className={styles.sectionTitle}
                    contentEditable={editMode} suppressContentEditableWarning
                    onBlur={(e) => editMode && onUpdate && onUpdate({ ...data, title: e.target.innerText })}
                >{data.title || 'Our Healthcare Initiatives'}</h2>
                <div className={styles.decorLine}></div>
            </div>
            <div className={styles.servicesGrid}>
                {items.map((item, i) => (
                    <div key={i} className={styles.serviceCard}>
                        <div className={styles.serviceImgWrap}>
                            <img src={item.image} alt={item.title} />
                            {editMode && (
                                <div className={styles.imageEditOverlay} onClick={() => setUploadingImageFor(i)}>
                                    <span>📷 Change</span>
                                </div>
                            )}
                        </div>
                        <div className={styles.serviceContent}>
                            <h4 contentEditable={editMode} suppressContentEditableWarning
                                onBlur={(e) => updateItem(i, 'title', e.target.innerText)}
                            >{item.title}</h4>
                            <p contentEditable={editMode} suppressContentEditableWarning
                                onBlur={(e) => updateItem(i, 'description', e.target.innerText)}
                            >{item.description}</p>
                            {editMode && <button className={styles.removeItemBtn} onClick={() => removeItem(i)}>Remove</button>}
                        </div>
                    </div>
                ))}
            </div>
            {editMode && <button className={styles.addItemBtn} onClick={addItem}>+ Add Service</button>}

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
