import { useState, useEffect } from 'react';
import { Settings, Image as ImageIcon } from 'lucide-react';
import ImageUploadOverlay from '../admin/ImageUploadOverlay';
import styles from './Blocks.module.css';

const DEFAULT_FOUNDER = {
    name: 'Dr. Nisar Shaikh',
    role: 'President and Founder',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=900',
};

const HeroBlock = ({ data, editMode, onUpdate, founder }) => {
    const [uploadingBg, setUploadingBg] = useState(false);
    const [uploadingSlide, setUploadingSlide] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [portraitFailed, setPortraitFailed] = useState(false);

    const useCarousel = data.useCarousel || false;
    const slides = data.carouselImages || [];
    const activeFounder = founder || DEFAULT_FOUNDER;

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

    const resolveTarget = (label = '', explicitLink = '', fallbackId = 'services') => {
        if (explicitLink && explicitLink.startsWith('#')) {
            return explicitLink.slice(1);
        }
        const normalized = String(label).toLowerCase();
        if (normalized.includes('contact') || normalized.includes('reach') || normalized.includes('touch')) return 'contact';
        if (normalized.includes('service') || normalized.includes('impact') || normalized.includes('program')) return 'services';
        if (normalized.includes('founder') || normalized.includes('team') || normalized.includes('leader') || normalized.includes('about')) return 'team';
        if (normalized.includes('gallery') || normalized.includes('photo') || normalized.includes('moment')) return 'gallery';
        if (normalized.includes('testimonial') || normalized.includes('story') || normalized.includes('review')) return 'testimonials';
        return fallbackId;
    };

    const scrollToSection = (sectionId) => {
        if (editMode) return;
        const el = document.getElementById(sectionId);
        if (el) {
            const top = el.getBoundingClientRect().top + window.scrollY - 74;
            window.scrollTo({ top, behavior: 'smooth' });
            window.history.pushState(null, '', `#${sectionId}`);
        }
    };

    const primaryLabel = data.ctaText || 'Our Services';
    const secondaryLabel = data.ctaText2 || 'Contact Us';
    const primaryTarget = resolveTarget(primaryLabel, data.ctaLink, 'services');
    const secondaryTarget = resolveTarget(secondaryLabel, data.ctaLink2, 'contact');

    useEffect(() => {
        if (useCarousel && slides.length > 1 && !editMode) {
            const timer = setInterval(() => {
                setCurrentSlide((prev) => (prev + 1) % slides.length);
            }, 5500);
            return () => clearInterval(timer);
        }
    }, [useCarousel, slides.length, editMode]);

    return (
        <section className={styles.heroBlock}>
            <div className={styles.heroBg}>
                {useCarousel && slides.length > 0 ? (
                    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
                        {slides.map((slide, i) => (
                            <img
                                key={i}
                                src={slide}
                                alt={`Hero slide ${i + 1}`}
                                referrerPolicy="no-referrer"
                                className={styles.heroSlideImg}
                                style={{
                                    opacity: i === currentSlide ? 1 : 0,
                                    transform: i === currentSlide ? 'scale(1.05)' : 'scale(1)',
                                    zIndex: 0,
                                }}
                            />
                        ))}
                    </div>
                ) : (
                    <img
                        src={data.bgImage || '/hero.png'}
                        alt={data.title || 'Zinat Janseva Pratisthan'}
                        referrerPolicy="no-referrer"
                        className={styles.heroBgImage}
                    />
                )}
                <div className={styles.heroOverlay} />
            </div>

            {editMode && (
                <div className={styles.heroEditToolbar}>
                    <button type="button" onClick={() => handleEdit('useCarousel', !useCarousel)} className={styles.toolbarBtn}>
                        <Settings size={14} />
                        {useCarousel ? 'Disable Carousel' : 'Enable Carousel Background'}
                    </button>

                    {!useCarousel && (
                        <button type="button" onClick={() => setUploadingBg(true)} className={styles.toolbarBtn}>
                            <ImageIcon size={14} /> Change Background Image
                        </button>
                    )}

                    {useCarousel && (
                        <div className={styles.carouselSlideManager}>
                            {slides.map((url, i) => (
                                <div key={i} className={styles.miniSlideThumb}>
                                    <img src={url} alt="thumb" referrerPolicy="no-referrer" />
                                    <button type="button" onClick={() => removeSlide(i)}>×</button>
                                </div>
                            ))}
                            <button type="button" onClick={() => setUploadingSlide(true)} className={styles.addSlideThumb}>+</button>
                        </div>
                    )}
                </div>
            )}

            <div className={styles.heroInner}>
                <div className={styles.heroGrid}>
                    <div className={styles.heroContent}>
                        <span className={styles.heroEyebrow}>
                            Zinat Janseva Pratisthan, Latur
                        </span>
                        <h1
                            className={styles.heroTitle}
                            contentEditable={editMode}
                            suppressContentEditableWarning
                            onBlur={(e) => handleEdit('title', e.target.innerText)}
                        >
                            {data.title || activeFounder.name}
                        </h1>
                        <p
                            className={styles.heroBadge}
                            contentEditable={editMode}
                            suppressContentEditableWarning
                            onBlur={(e) => handleEdit('badge', e.target.innerText)}
                        >
                            {data.badge || activeFounder.role || 'President and Founder'}
                        </p>
                        <p
                            className={styles.heroSubtitle}
                            contentEditable={editMode}
                            suppressContentEditableWarning
                            onBlur={(e) => handleEdit('subtitle', e.target.innerText)}
                        >
                            {data.subtitle || 'Join us in our mission to serve the Latur community. Discover our impactful healthcare and educational initiatives.'}
                        </p>
                        <div className={styles.heroButtons}>
                            <button
                                type="button"
                                className={styles.heroPrimaryBtn}
                                onClick={() => scrollToSection(primaryTarget)}
                            >
                                <span>{primaryLabel}</span>
                            </button>
                            <button
                                type="button"
                                className={styles.heroOutlineBtn}
                                onClick={() => scrollToSection(secondaryTarget)}
                            >
                                {secondaryLabel}
                            </button>
                        </div>
                        {data.showTaxBadge !== false && (
                            <div className={styles.taxBanner}>
                                <span className={styles.taxBadgeLabel}>80G Certified Trust</span>
                                <span aria-hidden="true">·</span>
                                <p
                                    contentEditable={editMode}
                                    suppressContentEditableWarning
                                    onBlur={(e) => handleEdit('taxText', e.target.innerText)}
                                >
                                    {data.taxText || 'All donations are eligible for tax exemption under section 80G.'}
                                </p>
                            </div>
                        )}
                    </div>

                    {!portraitFailed && activeFounder.image && (
                        <div className={styles.heroPortraitCol}>
                            <div className={styles.heroPortraitFrame}>
                                <img
                                    src={activeFounder.image}
                                    alt={`${activeFounder.name || 'Founder'}, ${activeFounder.role || 'President'}`}
                                    className={styles.heroPortraitImg}
                                    referrerPolicy="no-referrer"
                                    onError={() => setPortraitFailed(true)}
                                />
                                <div className={styles.heroPortraitFade} aria-hidden="true" />
                                <div className={styles.heroPortraitCaption}>
                                    <span className={styles.heroCaptionName}>{activeFounder.name}</span>
                                    <span className={styles.heroCaptionRole}>{activeFounder.role}</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className={styles.heroBottomFade} />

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
