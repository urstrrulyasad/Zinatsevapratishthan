import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import ScrollReveal from './ui/ScrollReveal';
import Lightbox from './ui/Lightbox';
import styles from './Gallery.module.css';

const fallbackGallery = [
    { url: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=800', alt: 'Community health camp outreach in Latur' },
    { url: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800', alt: 'Diagnostic imaging and consultation care' },
    { url: 'https://images.unsplash.com/photo-1538108149393-cebb47ac8021?auto=format&fit=crop&q=80&w=800', alt: 'Hospital facility supporting local patients' },
    { url: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800', alt: 'Clinical wing dedicated to affordable scans' },
    { url: 'https://images.unsplash.com/photo-1542884748-2b87b00f3652?auto=format&fit=crop&q=80&w=800', alt: 'Preventive healthcare awareness drive' },
    { url: 'https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&q=80&w=800', alt: 'Medical volunteers serving families' },
];

const Gallery = () => {
    const [lightboxIndex, setLightboxIndex] = useState(null);

    return (
        <section id="gallery" className={`section-padding ${styles.gallerySection}`}>
            <div className="container">
                <ScrollReveal className={styles.header}>
                    <span className={styles.kicker}>Moments · Field Documentation</span>
                    <h2 className={styles.mainTitle}>Inside our work across Latur</h2>
                    <p className={styles.marathiSubtitle}>
                        सामाजिक · सांस्कृतिक · आरोग्य · विज्ञान
                    </p>
                </ScrollReveal>

                <div className={styles.grid}>
                    {fallbackGallery.map((item, index) => (
                        <ScrollReveal
                            key={item.url}
                            delay={(index % 3) * 80}
                            className={`${styles.itemWrap} ${index === 0 ? styles.featured : ''}`}
                        >
                            <button
                                type="button"
                                className={styles.imageContainer}
                                onClick={() => setLightboxIndex(index)}
                                aria-label={`View photo: ${item.alt}`}
                            >
                                <img
                                    src={item.url}
                                    alt={item.alt}
                                    loading="lazy"
                                    referrerPolicy="no-referrer"
                                />
                                <div className={styles.overlay}>
                                    <span className={styles.caption}>{item.alt}</span>
                                    <span className={styles.iconWrapper} aria-hidden="true">
                                        <Maximize2 size={18} />
                                    </span>
                                </div>
                            </button>
                        </ScrollReveal>
                    ))}
                </div>

                <ScrollReveal className={styles.footerAction}>
                    <button
                        type="button"
                        className={styles.viewAllBtn}
                        onClick={() => setLightboxIndex(0)}
                    >
                        Open full gallery ({fallbackGallery.length} photos)
                    </button>
                </ScrollReveal>
            </div>

            {lightboxIndex !== null && (
                <Lightbox
                    images={fallbackGallery}
                    currentIndex={lightboxIndex}
                    onClose={() => setLightboxIndex(null)}
                    onNavigate={setLightboxIndex}
                />
            )}
        </section>
    );
};

export default Gallery;
