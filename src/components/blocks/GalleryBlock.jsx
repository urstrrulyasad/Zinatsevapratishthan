import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import ImageUploadOverlay from '../admin/ImageUploadOverlay';
import ScrollReveal from '../ui/ScrollReveal';
import Lightbox from '../ui/Lightbox';
import styles from './Blocks.module.css';

const GalleryBlock = ({ data, editMode, onUpdate }) => {
    const [uploadingImage, setUploadingImage] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState(null);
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
        <div className={styles.gallerySectionWrap}>
            <section className={styles.galleryBlock}>
                <ScrollReveal className={styles.sectionHeader}>
                    <span
                        className={styles.categoryLabel}
                        contentEditable={editMode}
                        suppressContentEditableWarning
                        onBlur={(e) => editMode && onUpdate && onUpdate({ ...data, label: e.target.innerText })}
                    >
                        {data.label || 'Moments'}
                    </span>
                    <h2
                        className={styles.sectionTitle}
                        contentEditable={editMode}
                        suppressContentEditableWarning
                        onBlur={(e) => editMode && onUpdate && onUpdate({ ...data, title: e.target.innerText })}
                    >
                        {data.title || 'Gallery'}
                    </h2>
                    <div className={styles.decorLine} />
                </ScrollReveal>

                <div className={styles.galleryGrid}>
                    {images.map((img, i) => (
                        <ScrollReveal
                            key={i}
                            delay={editMode ? 0 : (i % 3) * 80}
                            className={`${styles.galleryItemReveal} ${i === 0 && images.length >= 4 ? styles.galleryItemFeatured : ''}`}
                        >
                            {editMode ? (
                                <div className={styles.galleryItem}>
                                    <img src={img.url} alt={img.alt || `Gallery image ${i + 1}`} referrerPolicy="no-referrer" />
                                    <div className={styles.galleryOverlay} style={{ opacity: 1 }}>
                                        <button type="button" className={styles.removeSlideBtn} onClick={() => removeImage(i)}>
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <button
                                    type="button"
                                    className={styles.galleryItem}
                                    onClick={() => setLightboxIndex(i)}
                                    aria-label={`View image: ${img.alt || `Gallery image ${i + 1}`}`}
                                >
                                    <img
                                        src={img.url}
                                        alt={img.alt || `Gallery image ${i + 1}`}
                                        loading="lazy"
                                        referrerPolicy="no-referrer"
                                    />
                                    <div className={styles.galleryOverlay}>
                                        {img.alt && <span className={styles.galleryCaption}>{img.alt}</span>}
                                        <span className={styles.galleryZoomIcon} aria-hidden="true">
                                            <Maximize2 size={17} />
                                        </span>
                                    </div>
                                </button>
                            )}
                        </ScrollReveal>
                    ))}
                </div>

                {editMode && (
                    <button type="button" className={styles.addItemBtn} onClick={() => setUploadingImage(true)}>
                        + Add Image
                    </button>
                )}

                {uploadingImage && (
                    <ImageUploadOverlay
                        onUpload={handleImageUpload}
                        onCancel={() => setUploadingImage(false)}
                    />
                )}

                {!editMode && lightboxIndex !== null && (
                    <Lightbox
                        images={images}
                        currentIndex={lightboxIndex}
                        onClose={() => setLightboxIndex(null)}
                        onNavigate={setLightboxIndex}
                    />
                )}
            </section>
        </div>
    );
};

export default GalleryBlock;
