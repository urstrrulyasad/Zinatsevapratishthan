import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ImageUploadOverlay from '../admin/ImageUploadOverlay';
import styles from './Blocks.module.css';

const CarouselBlock = ({ data, editMode, onUpdate }) => {
    const [current, setCurrent] = useState(0);
    const [uploadingImage, setUploadingImage] = useState(false);

    const images = data.images || [];

    const next = () => setCurrent(c => (c + 1) % images.length);
    const prev = () => setCurrent(c => (c - 1 + images.length) % images.length);

    const removeImage = (index) => {
        if (onUpdate) {
            const updated = images.filter((_, i) => i !== index);
            onUpdate({ ...data, images: updated });
            if (current >= updated.length) setCurrent(Math.max(0, updated.length - 1));
        }
    };

    const handleImageUpload = (url) => {
        if (onUpdate) {
            onUpdate({ ...data, images: [...images, url] });
        }
        setUploadingImage(false);
    };

    if (images.length === 0) {
        return (
            <section className={styles.carouselBlock}>
                <div className={styles.carouselEmpty}>
                    <p>No images in this carousel.</p>
                    {editMode && <button onClick={() => setUploadingImage(true)} className={styles.addImageBtn}>+ Add Image</button>}
                </div>
                {uploadingImage && (
                    <ImageUploadOverlay
                        onUpload={handleImageUpload}
                        onCancel={() => setUploadingImage(false)}
                    />
                )}
            </section>
        );
    }

    return (
        <section className={styles.carouselBlock}>
            <h2
                className={styles.carouselTitle}
                contentEditable={editMode}
                suppressContentEditableWarning
                onBlur={(e) => editMode && onUpdate && onUpdate({ ...data, title: e.target.innerText })}
            >{data.title || 'Image Gallery'}</h2>
            <div className={styles.carouselSlider}>
                <button className={styles.carouselNav} onClick={prev}><ChevronLeft size={28} /></button>
                <div className={styles.carouselTrack}>
                    <img src={images[current]} alt={`Slide ${current + 1}`} />
                    {editMode && (
                        <button className={styles.removeSlideBtn} onClick={() => removeImage(current)}>✕</button>
                    )}
                </div>
                <button className={styles.carouselNav} onClick={next}><ChevronRight size={28} /></button>
            </div>
            <div className={styles.carouselDots}>
                {images.map((_, i) => (
                    <span key={i} className={`${styles.dot} ${i === current ? styles.dotActive : ''}`} onClick={() => setCurrent(i)} />
                ))}
            </div>
            {editMode && <button onClick={() => setUploadingImage(true)} className={styles.addImageBtn}>+ Add Image to Carousel</button>}

            {uploadingImage && (
                <ImageUploadOverlay
                    onUpload={handleImageUpload}
                    onCancel={() => setUploadingImage(false)}
                />
            )}
        </section>
    );
};

export default CarouselBlock;
