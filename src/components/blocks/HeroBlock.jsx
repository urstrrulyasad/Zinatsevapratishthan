import { useState, useEffect } from 'react';
import { Settings, Image as ImageIcon } from 'lucide-react';
import ImageUploadOverlay from '../admin/ImageUploadOverlay';
import styles from './Blocks.module.css';

const HeroBlock = ({ data, editMode, onUpdate }) => {
    const [uploadingBg, setUploadingBg] = useState(false);
    const [uploadingSlide, setUploadingSlide] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);

    const useCarousel = data.useCarousel || false;
    const slides = data.carouselImages || [];

    const handleEdit = (field, value) => {
        if (editMode && onUpdate) onUpdate({ ...data, [field]: value });
    };

    const handleBgUpload = (url) => {
        handleEdit('bgImage', url);
        setUploadingBg(false);
    };

    const handleSlideUpload = (url) => {
        handleEdit('carouselImages', [...slides, url]);
        setUploadingSlide(false);
    };

    const removeSlide = (index) => {
        handleEdit('carouselImages', slides.filter((_, i) => i !== index));
        if (currentSlide >= slides.length - 1) setCurrentSlide(Math.max(0, slides.length - 2));
    };

    // Auto-advance carousel for preview
    useEffect(() => {
        if (useCarousel && slides.length > 1 && !editMode) {
            const timer = setInterval(() => {
                setCurrentSlide((prev) => (prev + 1) % slides.length);
            }, 5000);
            return () => clearInterval(timer);
        }
    }, [useCarousel, slides.length, editMode]);

    return (
        <section className={styles.heroBlock}>
            {/* Background Layer */}
            <div className={styles.heroBg}>
                {useCarousel && slides.length > 0 ? (
                    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
                        {slides.map((slide, i) => (
                            <img
                                key={i}
                                src={slide}
                                alt={`Hero Slide ${i}`}
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    opacity: i === currentSlide ? 1 : 0,
                                    transition: 'opacity 1s ease-in-out',
                                    zIndex: 0
                                }}
                            />
                        ))}
                    </div>
                ) : (
                    <img src={data.bgImage || 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1600'} alt="Hero Background" />
                )}
                <div className={styles.heroOverlay}></div>
            </div>

            {/* Edit Mode Top Toolbar */}
            {editMode && (
                <div className={styles.heroEditToolbar}>
                    <button onClick={() => handleEdit('useCarousel', !useCarousel)} className={styles.toolbarBtn}>
                        <Settings size={14} />
                        {useCarousel ? 'Disable Carousel' : 'Enable Carousel Background'}
                    </button>

                    {!useCarousel && (
                        <button onClick={() => setUploadingBg(true)} className={styles.toolbarBtn}>
                            <ImageIcon size={14} /> Change Background Image
                        </button>
                    )}

                    {useCarousel && (
                        <div className={styles.carouselSlideManager}>
                            {slides.map((url, i) => (
                                <div key={i} className={styles.miniSlideThumb}>
                                    <img src={url} alt="thumb" />
                                    <button onClick={() => removeSlide(i)}>✕</button>
                                </div>
                            ))}
                            <button onClick={() => setUploadingSlide(true)} className={styles.addSlideThumb}>+</button>
                        </div>
                    )}
                </div>
            )}

            {/* Content Layer */}
            <div className={styles.heroContent}>
                <span
                    className={styles.heroBadge}
                    contentEditable={editMode}
                    suppressContentEditableWarning
                    onBlur={(e) => handleEdit('badge', e.target.innerText)}
                >{data.badge || 'Sewa Hi Dharm Hai'}</span>
                <h1
                    className={styles.heroTitle}
                    contentEditable={editMode}
                    suppressContentEditableWarning
                    onBlur={(e) => handleEdit('title', e.target.innerText)}
                >{data.title || 'Empowering Communities, Saving Lives'}</h1>
                <p
                    className={styles.heroSubtitle}
                    contentEditable={editMode}
                    suppressContentEditableWarning
                    onBlur={(e) => handleEdit('subtitle', e.target.innerText)}
                >{data.subtitle || 'Zinat Janseva Pratisthan, Latur.'}</p>
                <div className={styles.heroButtons}>
                    <button className={styles.heroPrimaryBtn}>{data.ctaText || 'Our Services'}</button>
                    <button className={styles.heroOutlineBtn}>{data.ctaText2 || 'Contact Us'}</button>
                </div>
                {data.showTaxBadge !== false && (
                    <div className={styles.taxBanner}>
                        <span className={styles.taxBadgeLabel}>80G Certified</span>
                        <p
                            contentEditable={editMode}
                            suppressContentEditableWarning
                            onBlur={(e) => handleEdit('taxText', e.target.innerText)}
                        >{data.taxText || 'All donations are eligible for tax exemption under section 80G.'}</p>
                    </div>
                )}
            </div>

            {/* Modals */}
            {uploadingBg && (
                <ImageUploadOverlay
                    currentUrl={data.bgImage}
                    onUpload={handleBgUpload}
                    onCancel={() => setUploadingBg(false)}
                />
            )}
            {uploadingSlide && (
                <ImageUploadOverlay
                    onUpload={handleSlideUpload}
                    onCancel={() => setUploadingSlide(false)}
                />
            )}
        </section>
    );
};

export default HeroBlock;
