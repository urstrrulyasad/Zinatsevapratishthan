import { useState } from 'react';
import ImageUploadOverlay from '../admin/ImageUploadOverlay';
import ScrollReveal from '../ui/ScrollReveal';
import styles from './Blocks.module.css';

const TeamBlock = ({ data, editMode, onUpdate }) => {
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
                    name: 'New Member',
                    role: 'Role',
                    description: 'Description',
                    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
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
        <div className={styles.teamSectionWrap}>
            <section className={styles.teamBlock}>
                <ScrollReveal className={styles.sectionHeader}>
                    <span
                        className={styles.categoryLabel}
                        contentEditable={editMode}
                        suppressContentEditableWarning
                        onBlur={(e) => editMode && onUpdate && onUpdate({ ...data, label: e.target.innerText })}
                    >
                        {data.label || 'Leadership'}
                    </span>
                    <h2
                        className={styles.sectionTitle}
                        contentEditable={editMode}
                        suppressContentEditableWarning
                        onBlur={(e) => editMode && onUpdate && onUpdate({ ...data, title: e.target.innerText })}
                    >
                        {data.title || 'Meet Our Dedicated Team'}
                    </h2>
                    <div className={styles.decorLine} />
                </ScrollReveal>

                <div className={styles.teamGrid}>
                    {items.map((member, i) => (
                        <ScrollReveal
                            key={i}
                            delay={editMode ? 0 : (i % 4) * 85}
                            className={styles.teamCardReveal}
                        >
                            <div className={styles.teamCard}>
                                <div className={styles.teamImgWrap}>
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        loading="lazy"
                                        referrerPolicy="no-referrer"
                                    />
                                    {editMode && (
                                        <div className={styles.imageEditOverlay} onClick={() => setUploadingImageFor(i)}>
                                            <span>Change image</span>
                                        </div>
                                    )}
                                </div>
                                <div className={styles.teamContent}>
                                    <h3
                                        contentEditable={editMode}
                                        suppressContentEditableWarning
                                        onBlur={(e) => updateItem(i, 'name', e.target.innerText)}
                                    >
                                        {member.name}
                                    </h3>
                                    <h4
                                        contentEditable={editMode}
                                        suppressContentEditableWarning
                                        onBlur={(e) => updateItem(i, 'role', e.target.innerText)}
                                    >
                                        {member.role}
                                    </h4>
                                    <div className={styles.teamDivider} />
                                    <p
                                        contentEditable={editMode}
                                        suppressContentEditableWarning
                                        onBlur={(e) => updateItem(i, 'description', e.target.innerText)}
                                    >
                                        {member.description}
                                    </p>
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
                        + Add Team Member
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
        </div>
    );
};

export default TeamBlock;
