import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './Lightbox.module.css';

const Lightbox = ({ images, currentIndex, onClose, onNavigate }) => {
    useEffect(() => {
        const handleKey = (e) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowRight' && images.length > 1) {
                onNavigate((currentIndex + 1) % images.length);
            }
            if (e.key === 'ArrowLeft' && images.length > 1) {
                onNavigate((currentIndex - 1 + images.length) % images.length);
            }
        };

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKey);

        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener('keydown', handleKey);
        };
    }, [currentIndex, images.length, onClose, onNavigate]);

    if (currentIndex === null || !images[currentIndex]) return null;
    const item = images[currentIndex];
    const url = typeof item === 'string' ? item : item.url;
    const alt = typeof item === 'string' ? `Gallery image ${currentIndex + 1}` : (item.alt || `Gallery image ${currentIndex + 1}`);

    return (
        <div
            className={styles.backdrop}
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label="Image preview"
        >
            <button
                type="button"
                className={styles.closeBtn}
                onClick={onClose}
                aria-label="Close image preview"
            >
                <X size={22} />
            </button>

            {images.length > 1 && (
                <button
                    type="button"
                    className={`${styles.navBtn} ${styles.prevBtn}`}
                    onClick={(e) => {
                        e.stopPropagation();
                        onNavigate((currentIndex - 1 + images.length) % images.length);
                    }}
                    aria-label="Previous image"
                >
                    <ChevronLeft size={26} />
                </button>
            )}

            <div className={styles.stage} onClick={(e) => e.stopPropagation()}>
                <img
                    key={url}
                    src={url}
                    alt={alt}
                    referrerPolicy="no-referrer"
                    className={styles.image}
                />
                <div className={styles.captionBar}>
                    <span className={styles.caption}>{alt}</span>
                    <span className={styles.counter}>
                        {String(currentIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
                    </span>
                </div>
            </div>

            {images.length > 1 && (
                <button
                    type="button"
                    className={`${styles.navBtn} ${styles.nextBtn}`}
                    onClick={(e) => {
                        e.stopPropagation();
                        onNavigate((currentIndex + 1) % images.length);
                    }}
                    aria-label="Next image"
                >
                    <ChevronRight size={26} />
                </button>
            )}
        </div>
    );
};

export default Lightbox;
