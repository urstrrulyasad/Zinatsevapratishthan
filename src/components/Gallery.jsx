import { useState, useEffect } from 'react';
import { Maximize2 } from 'lucide-react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import styles from './Gallery.module.css';

const fallbackGallery = [
    { url: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=800", alt: "Gallery Image 1" },
    { url: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800", alt: "Gallery Image 2" },
    { url: "https://images.unsplash.com/photo-1538108149393-cebb47ac8021?auto=format&fit=crop&q=80&w=800", alt: "Gallery Image 3" },
    { url: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800", alt: "Gallery Image 4" },
    { url: "https://images.unsplash.com/photo-1542884748-2b87b00f3652?auto=format&fit=crop&q=80&w=800", alt: "Gallery Image 5" },
    { url: "https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&q=80&w=800", alt: "Gallery Image 6" }
];

const Gallery = () => {
    const [images, setImages] = useState([]);

    useEffect(() => {
        const fetchGallery = async () => {
            try {
                const snapshot = await getDocs(collection(db, 'site_content/gallery/items'));
                if (!snapshot.empty) {
                    setImages(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
                } else {
                    setImages(fallbackGallery);
                }
            } catch (error) {
                console.error("Failed to fetch gallery images", error);
                setImages(fallbackGallery);
            }
        };

        fetchGallery();
    }, []);

    return (
        <section id="gallery" className={`section-padding ${styles.gallerySection}`}>
            <div className="container">
                <div className="text-center mb-12 animate-fade-in-up">
                    <span className={styles.categoryLabel}>Moments</span>
                    <h2 className={styles.mainTitle}>GALLERY</h2>
                    <div className={styles.decorativeLine}></div>
                    <p className={styles.marathiSubtitle}>
                        सामाजिक • सांस्कृतिक • आरोग्य • विज्ञान
                    </p>
                </div>

                <div className={styles.grid}>
                    {images.map((item, index) => (
                        <div key={item.id || index} className={styles.imageContainer}>
                            <img src={item.url} alt={item.alt || `Zinat Pratisthan Gallery ${index + 1}`} loading="lazy" />
                            <div className={styles.overlay}>
                                <div className={styles.iconWrapper}>
                                    <Maximize2 size={24} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <button className="btn-primary">View Full Documentation</button>
                </div>
            </div>
        </section>
    );
};

export default Gallery;
