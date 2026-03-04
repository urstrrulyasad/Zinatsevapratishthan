import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import ImageUploadOverlay from '../admin/ImageUploadOverlay';
import styles from './Blocks.module.css';

const GalleryBlock = ({ data, editMode, onUpdate }) => {
    const [uploadingImage, setUploadingImage] = useState(false);
    const images = data.images || [];

    const removeImage = (index) => {
        if (!onUpdate) return;
        onUpdate({ ...data, images: images.filter((_, i) => i !== index) });
    };

    const handleImageUpload = (url) => {
        if (onUpdate) {
            onUpdate({ ...data, images: [...images, { url, alt: '' }] });
        }
        setUploadingImage(false);
    };

    return (
        <section className={styles.galleryBlock}>
            <div className={styles.sectionHeader}>
                <span className={styles.categoryLabel}
                    contentEditable={editMode} suppressContentEditableWarning
                    onBlur={(e) => editMode && onUpdate && onUpdate({ ...data, label: e.target.innerText })}
                >{data.label || 'Moments'}</span>
                <h2 className={styles.sectionTitle}
                    contentEditable={editMode} suppressContentEditableWarning
                    onBlur={(e) => editMode && onUpdate && onUpdate({ ...data, title: e.target.innerText })}
                >{data.title || 'GALLERY'}</h2>
                <div className={styles.decorLine}></div>
            </div>
            <div className={styles.galleryGrid}>
                {images.map((img, i) => (
                    <div key={i} className={styles.galleryItem}>
                        <img src={img.url} alt={img.alt} />
                        <div className={styles.galleryOverlay}>
                            {editMode ? (
                                <button className={styles.removeSlideBtn} onClick={() => removeImage(i)}>✕ Remove</button>
                            ) : (
                                <Maximize2 size={24} />
                            )}
                        </div>
                    </div>
                ))}
            </div>
            {editMode && <button className={styles.addItemBtn} onClick={() => setUploadingImage(true)}>+ Add Image</button>}

            {uploadingImage && (
                <ImageUploadOverlay
                    onUpload={handleImageUpload}
                    onCancel={() => setUploadingImage(false)}
                />
            )}
        </section>
    );
};

export default GalleryBlock;
